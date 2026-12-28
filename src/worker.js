// The small server behind Cerino. Runs on Cloudflare Workers. Guests need no account.
import { textOf, linksOf, plain, gist, ASK, check } from './facts.js';
import { tileAt, around, houses as skyHouses } from './sun.js';
import { DurableObject } from 'cloudflare:workers';
import TOWNS from './towns.js';
import '../public/prompts.js';
import { look as lookAt, NOGO } from './agent.js';
const J = (x, s = 200) => Response.json(x, { status: s, headers: { 'cache-control': 'no-store' } });
const cut = (s, n) => String(s ?? '').slice(0, n);
const DATE = /^\d{4}-\d\d-\d\d$/, TIME = /^\d\d:\d\d$/;

// Provider of free tables and photos. Swap it by keeping the same three functions.
const serp = async (env, params) => {
  if (!env.SERPAPI_KEY) throw new Error('The table service is not set up yet');
  if (env.SERP_MINE && !await at1(env, 'owner').serpLeft()) throw new Error('This month\'s table lookups are used up');
  const r = await fetch((env.SERP_BASE || 'https://serpapi.com') + '/search.json?' + new URLSearchParams({ ...params, api_key: env.SERPAPI_KEY }));
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(cut(j.error || 'The table service answered ' + r.status, 200));
  return j;
};
// Opening hours from Google Maps as text, e.g. "12–3 PM, 5–11 PM"
const hours = h => {
  if (Array.isArray(h)) h = Object.assign({}, ...h); if (!h || typeof h !== 'object') return null;
  const out = {}, D = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']; let any = false;
  const one = (t, ap) => { const m = t.trim().match(/^(\d{1,2})(?::(\d\d))?\s*([AP]M)?$/i); if (!m) return null; let n = +m[1]; const a = (m[3] || ap || '').toUpperCase(); if (a) n = n % 12 + (a === 'PM' ? 12 : 0); return n > 24 ? null : String(n % 24).padStart(2, '0') + ':' + (m[2] || '00'); };
  for (const d of D) { const t = h[d]; if (typeof t !== 'string') continue; any = true; const s = t.replace(/[\u202f\u2009\u00a0]/g, ' ');
    out[d.slice(0, 3)] = /24 hours/i.test(s) ? [['00:00', '00:00']] : /closed/i.test(s) ? [] : s.split(',').map(x => { const [a, b] = x.split(/[–—-]|\bto\b/), e = (b || '').match(/[AP]M/i)?.[0]; return a && b ? [one(a, e), one(b)] : [null]; }).filter(x => x[0] && x[1]); }
  return any ? out : null;
};
const find = async (env, q) => {
  const j = await serp(env, { engine: 'google_maps', type: 'search', hl: 'en', q }), p = j.place_results || j.local_results?.[0];
  if (!p) return null;
  const t = (p.serpapi_google_maps_table_reservation_link || '').match(/reservation_token=([^&]+)/)?.[1];
  return { name: p.title, address: p.address, dataId: p.data_id, token: t ? decodeURIComponent(t) : null, lat: p.gps_coordinates?.latitude, lon: p.gps_coordinates?.longitude,
    hours: hours(p.operating_hours || p.hours), price: typeof p.price === 'string' ? p.price : null, type: Array.isArray(p.type) ? p.type[0] : p.type || null, website: p.website || null, phone: p.phone || null };
};
// Free tables straight from the booking system on the restaurant's own site, the same open answer any guest gets there. No key, no account. If a system says no, we stop and show its link
const mm = t => +t.slice(0, 2) * 60 + +t.slice(3, 5), getJ = async (env, u) => { const r = await fetch(env.BOOK_BASE ? env.BOOK_BASE + '/' + new URL(u).hostname + new URL(u).pathname + new URL(u).search : u, { headers: { accept: 'application/json', 'user-agent': 'Cerino (+https://github.com/madsreuther99-droid/cerino)' }, signal: AbortSignal.timeout(9000) }); if (!r.ok) throw new Error('The booking system answered ' + r.status); return r.json(); };
const FREE = {
  sevenrooms: async (env, id, o) => { const [y, m, d] = o.date.split('-'), j = await getJ(env, 'https://www.sevenrooms.com/api-yoa/availability/widget/range?' + new URLSearchParams({ venue: id, time_slot: o.time, party_size: o.pax, halo_size_interval: 16, start_date: `${m}-${d}-${y}`, num_days: 1, channel: 'SEVENROOMS_WIDGET' })); if (!j.data?.availability) throw new Error('No answer');
    return (j.data.availability[o.date] || []).filter(s => !s.is_closed).flatMap(s => s.times || []).filter(t => t.type === 'book').map(t => t.time_iso.slice(11, 16)); },
  zenchef: async (env, id, o) => { const j = await getJ(env, 'https://bookings-middleware.zenchef.com/getAvailabilities?' + new URLSearchParams({ restaurantId: id, date_begin: o.date, date_end: o.date })); if (!Array.isArray(j)) throw new Error('No answer'); const now = new Date(Date.now() + 36e5).toISOString().slice(0, 19).replace('T', ' ');
    return j.filter(d => d.date === o.date).flatMap(d => d.shifts || []).filter(s => !s.closed && !s.marked_as_full).flatMap(s => s.shift_slots || []).filter(t => !t.closed && !t.marked_as_full && t.possible_guests?.includes(o.pax) && !(t.bookable_to < now)).map(t => t.name); },
  resdiary: async (env, id, o) => { const j = await getJ(env, 'https://booking.resdiary.com/api/Restaurant/' + encodeURIComponent(id) + '/AvailabilitySearch?' + new URLSearchParams({ date: o.date, covers: o.pax, channelCode: 'ONLINE', areaId: 0, availabilityType: 'Reservation' })); if (!Array.isArray(j.TimeSlots)) throw new Error('No answer'); return j.TimeSlots.filter(t => String(t.TimeSlot).startsWith(o.date) && (t.HasStandardAvailability || t.AvailablePromotions?.length)).map(t => t.TimeSlot.slice(11, 16)); },
  tablecheck: async (env, id, o) => { const j = await getJ(env, 'https://www.tablecheck.com/en/shops/' + encodeURIComponent(id) + '/available/timetable?' + new URLSearchParams({ 'reservation[start_date]': o.date, 'reservation[num_people_adult]': o.pax })), d = j.data?.slots?.[o.date]; if (!d) throw new Error('No answer'); return Object.values(d).filter(t => t.available === true).map(t => String(Math.floor(t.seconds / 3600)).padStart(2, '0') + ':' + String(Math.floor(t.seconds % 3600 / 60)).padStart(2, '0')); } };
// The systems that answer everyone. The rest want to be asked in person, so their own page is shown instead
const OPEN = ['sevenrooms', 'resdiary', 'tablecheck'];
const bookUrl = (b, o) => b.p === 'sevenrooms' ? `https://www.sevenrooms.com/reservations/${b.id}?` + new URLSearchParams({ date: o.date, party_size: o.pax, start_time: o.time }) : b.p === 'zenchef' ? 'https://bookings.zenchef.com/results?' + new URLSearchParams({ rid: b.id, pax: o.pax, day: o.date }) : b.p === 'tablecheck' ? `https://www.tablecheck.com/en/${b.id}/reserve/message` : /^https:/.test(b.u || b.id || '') ? b.u || b.id : b.p ? o.web2 || '' : '';
const siteFree = async (env, o) => { let web = /^https:\/\//.test(o.web || '') ? cut(o.web, 600) : ''; if (!web) return { p: '', k: 'nosite' };
  const b = mine(await at1(env, 'book|' + web).book(web), o.name || '', (o.city || '') + ' ' + (o.ar || '')); if (!FREE[b.p]) return { p: b.p || '', k: b.k || '', web, u: b.k === 'unread' ? web : bookUrl(b, { ...o, web2: web }) };
  let F; try { F = await at1(env, 'free|' + b.p + '|' + b.id).evening(b.p, b.id, o.date, +o.pax, mm(o.time) < 930 ? '12:30' : '19:00'); } catch (e) { return { p: b.p, web, u: bookUrl(b, o), err: cut(e.message, 80) }; } const t = [...new Set(F)].filter(x => /^\d\d:\d\d$/.test(x) && Math.abs(mm(x) - mm(o.time)) <= 120).sort(); return { p: b.p, web, slots: t.map(time => ({ time, link: bookUrl(b, { ...o, time }) })) }; };
const slots = async (env, o) => {
  const own = await siteFree(env, o).catch(e => ({ p: '', err: cut(e.message, 80) })); if (own?.slots || o.own || !env.SERPAPI_KEY) return { place: null, slots: own?.slots || null, p: own?.p || '', ...(own?.err ? { err: own.err } : {}), ...(own?.u ? { u: own.u } : {}), ...(own?.k ? { k: own.k } : {}), ...(own?.web && !o.web ? { web: own.web } : {}) };
  let place = null, token = o.token;
  if (!token) { place = await find(env, o.q); token = place?.token; }
  if (!token) return { place, slots: null };
  const j = await serp(env, { engine: 'google_maps_table_reservation', ...(o.share ? {} : { no_cache: 'true' }), reservation_token: token, party_size: o.pax, date: o.date, time: o.time });
  const list = (j.reservation_options || []).flatMap(x => x.time_slots || []).filter(x => x.available)
    .map(x => ({ time: x.time_iso8601.slice(11, 16), link: x.booking_options?.find(b => b.link)?.link || null }));
  const by = [...new Set((j.booking_providers || []).map(x => cut(x.source, 40)))];
  return { place, token, by, slots: [...new Map(list.map(x => [x.time, x])).values()].sort((a, b) => a.time.localeCompare(b.time)) };
};
// One object per restaurant, shared by everyone. A question is asked once and the answer serves all, so cost follows the number of restaurants and not the number of people
const key = (...a) => a.map(x => String(x || '').toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()).join('|');
let GRID; const town = (lat, lon) => { if (!GRID) { GRID = new Map; for (const x of TOWNS.split('\n')) { const [n, c, a, o, p] = x.split('|'), k = Math.floor(a) + '_' + Math.floor(o); GRID.get(k)?.push([n, c, +a, +o, +p]) || GRID.set(k, [[n, c, +a, +o, +p]]); } }
  let best = null, top = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const t of GRID.get((Math.floor(lat) + i) + '_' + (Math.floor(lon) + j)) || []) { const d = Math.hypot((t[2] - lat) * 111, (t[3] - lon) * 111 * Math.cos(lat * Math.PI / 180)), s = t[4] / (d + 2) ** 2; if (d < 45 && s > top) { top = s; best = t; } } return best && [best[0], best[1]]; };
// The big city a place belongs to, so Chelsea and Camberwell are both London
const area = (lat, lon) => { town(0, 0); let best = '', top = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const t of GRID.get((Math.floor(lat) + i) + '_' + (Math.floor(lon) + j)) || []) { const d = Math.hypot((t[2] - lat) * 111, (t[3] - lon) * 111 * Math.cos(lat * Math.PI / 180)), s = t[4] / (d + 6) ** 1.5; if (d < 40 && s > top) { top = s; best = t[0]; } } return best; };
const mailKey = async m => { let [a, d] = String(m).trim().toLowerCase().split('@'); if (/^(gmail|googlemail)\.com$/.test(d)) { a = a.replace(/\./g, '').replace(/\+.*$/, ''); d = 'gmail.com'; } return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('cerino-mail|' + a + '@' + d)))].slice(0, 20).map(x => x.toString(16).padStart(2, '0')).join(''); };
const at1 = (env, k) => env.PLACE.get(env.PLACE.idFromName(k));
// Two names for the same place: equal once accents, spaces and words like restaurant are gone, or one inside the other
const nk = s => flat(s).replace(/\s*[|/(–•].*$/, '').replace(/&/g, ' and ').replace(/\b(the|restaurant|restaurante|ristorante|resto)\b/g, ' ').replace(/[^\p{L}\p{N}]+/gu, '') || flat(s).replace(/[^\p{L}\p{N}]+/gu, '');
const same = (a, b) => a === b ? 1 : a.length > 3 && b.length > 3 && Math.min(a.length, b.length) / Math.max(a.length, b.length) > .35 && (a.startsWith(b) || b.startsWith(a) || a.length > 7 && b.includes(a) || b.length > 7 && a.includes(b)) ? .8 : 0;
let CONF = null; const SETUP = '308014b323da2f3b88b30409f0e3d92f1e33cdd15e87d493eb95263889fa0426'; // only a fingerprint of the one-time setup code
const KEEP = { critics: 30, team: 14, look: 14 }; // days
let tilesAt = 0, tilesIs = ''; const tilesUrl = async () => { if (!tilesIs || Date.now() - tilesAt > 36e5) { const j = await fetch('https://tiles.openfreemap.org/planet', { signal: AbortSignal.timeout(8000) }).then(r => r.json()); if (!/^https:\/\/tiles\.openfreemap\.org\//.test(j.tiles?.[0] || '')) throw Error('No tiles'); tilesIs = j.tiles[0]; tilesAt = Date.now(); } return tilesIs; };
export class Place extends DurableObject {
  constructor(c, e) { super(c, e); this.fly = new Map(); }
  // Many people asking at once share one request
  once(k, f) { if (!this.fly.has(k)) this.fly.set(k, f().finally(() => this.fly.delete(k))); return this.fly.get(k); }
  async kept(k, ms, f) { const o = await this.ctx.storage.get(k); if (o && Date.now() < o.end) return o.v; return this.once(k, async () => { const v = await f(), life = typeof ms === 'function' ? ms(v) : ms; await this.ctx.storage.put(k, { v, end: Date.now() + life }); return v; }); }
  async skyline(k, L, url) { const [tx, ty] = k.split('/').map(Number), key = p => 'hz:' + p[0].toFixed(4) + ',' + p[1].toFixed(4), out = await Promise.all(L.map(p => this.ctx.storage.get(key(p)))); if (out.every(x => x !== undefined)) return out;
    const need = new Set([tx + '/' + ty]); L.forEach((p, i) => { if (out[i] !== undefined) return; const [x, y] = tileAt(p[0], p[1]), a = x - tx, b = y - ty, X = a < .15 ? -1 : a > .85 ? 1 : 0, Y = b < .15 ? -1 : b > .85 ? 1 : 0; if (X) need.add((tx + X) + '/' + ty); if (Y) need.add(tx + '/' + (ty + Y)); if (X && Y) need.add((tx + X) + '/' + (ty + Y)); });
    const T = (await Promise.all([...need].map(async n => { const [x, y] = n.split('/').map(Number), r = await fetch(url.replace('{z}', 14).replace('{x}', x).replace('{y}', y), { signal: AbortSignal.timeout(9000) }); if (!r.ok && r.status !== 404) throw Error('Tile ' + r.status); return [x, y, r.ok ? skyHouses(await r.arrayBuffer()) : []]; })));
    for (let i = 0; i < L.length; i++) if (out[i] === undefined) { out[i] = around(T, L[i][0], L[i][1]) || ''; await this.ctx.storage.put(key(L[i]), out[i]); } return out; }
  async know(kind, r) {
    return this.kept('k:' + kind, v => (Object.values(v).some(x => Array.isArray(x) ? x.length : x) ? KEEP[kind] : 2) * 864e5, async () => {
      let m = [{ role: 'user', content: globalThis.PROMPTS[kind](r) }];
      for (let i = 0; i < 4; i++) { const a = await ask(this.env, { messages: m, tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 8 }] }), j = await a.json(); if (!a.ok) throw new Error(cut(j.error?.message || 'The agent did not answer', 200)); if (j.stop_reason === 'pause_turn') { m = [...m, { role: 'assistant', content: j.content }]; continue; }
        const t = j.content.filter(c => c.type === 'text').map(c => c.text).join(''), b = t.lastIndexOf('```json'), c = b >= 0 ? t.slice(b + 7) : t; return JSON.parse(c.slice(c.indexOf('{'), c.lastIndexOf('}') + 1)); }
      throw new Error('The agent took too long. Try again.');
    });
  }
  // One restaurant's website is read once for everyone, in the background. Nobody waits for it: an old answer is used while a new one is fetched
  async book(site, wait) { let o = await this.ctx.storage.get('book9'); if (!o) { const x = (await this.ctx.storage.get('book8')) || await this.ctx.storage.get('book7'); if (['zenchef', 'sevenrooms', 'resdiary', 'thefork', 'easytable', 'dinnerbooking', 'superb', 'covermanager', 'opentable', 'resy'].includes(x?.v?.p)) o = x; } const run = () => this.once('book9', async () => { const v = await bookOf(this.env, site).catch(e => ({ p: '', k: 'unread', why: cut(e.message, 60) })); await this.ctx.storage.put('book9', { v, end: Date.now() + (v.p ? 40 : v.k === 'none' ? 20 : 5) * 864e5 }); return v; });
    if (o) { if (Date.now() > o.end) this.ctx.waitUntil(run()); return o.v; } if (wait) return run(); this.ctx.waitUntil(run()); return { p: '', k: 'soon' }; }
  // The free agent reads a booking page for one evening. The answer serves everyone for half an hour
  async agent(url, o) { if (!await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(Date.now() + 36e5); return this.kept(`a:q ${o.date} ${o.pax} ${mm(o.time) < 930 ? 1 : 2}`, v => v.k === 'ok' ? 18e5 : v.k === 'none' || v.k === 'no' ? 36e5 : 1e3, async () => {
      // A helper on any computer with an open model has no daily limit, so it is asked first
      const known = (await this.ctx.storage.get('way')) || [], h = await at1(this.env, 'helpdesk').errand({ url, ...o, path: known }).catch(() => null); if (h) { if (h.way?.length) await this.ctx.storage.put('way', h.way); return h; } if (!this.env.BROWSER || !this.env.AI) return { k: 'off' };
      const day = at1(this.env, 'agent|' + new Date().toISOString().slice(0, 10)); if (!await day.seconds(45, 560)) return { k: 'busy' }; const t0 = Date.now(); let b, v, steps = []; const path = (await this.ctx.storage.get('way')) || [];
      try { const { default: P } = await import('@cloudflare/puppeteer'); for (let i = 0; !b; i++) try { b = await P.launch(this.env.BROWSER); } catch (e) { if (i > 2 || !/rate limit/i.test(e.message)) throw e; await new Promise(r => setTimeout(r, 8000)); } const page = await b.newPage(); await page.setViewport({ width: 900, height: 1100 }); v = await lookAt({ page, url, ...o, path, log: (i, s) => steps.push(s.slice(0, 160)), ask: async m => { return openAsk(this.env, m); } }); }
      catch (e) { v = { k: /429|limit/i.test(e.message) ? 'busy' : 'late', why: cut(e.message, 120) }; } finally { await b?.close().catch(() => {}); }
      if (v.way?.length) await this.ctx.storage.put('way', v.way); const s = Math.ceil((Date.now() - t0) / 1000); await day.seconds(s - 45, 1e9); return { ...v, s, steps }; }); }
  async known(o) { const e = await this.ctx.storage.get(`a:q ${o.date} ${o.pax} ${mm(o.time) < 930 ? 1 : 2}`); const nb = await this.ctx.storage.get('nobook'); return { v: e && Date.now() < e.end && e.v.k !== 'busy' && e.v.k !== 'off' ? e.v : nb > Date.now() ? { k: 'none' } : null, way: (await this.ctx.storage.get('way')) || [] }; }
  // Google's reserve link for every saved place, fetched once through Apify in batches of a hundred. The key inside it is what a table lookup needs, so later lookups cost one search and places Google cannot book cost none
  async fill(o) { const g = await this.ctx.storage.get('gf'); if (o === undefined) return g ? { ...g, l: undefined, B: undefined, of: g.l.length } : null; if (g && !g.done && Date.now() - g.at < 36e5) return { ...g, l: undefined, of: g.l.length }; await this.ctx.storage.put('gf', { l: o.l, at: Date.now(), n: 0, got: 0, done: 0 }); await this.ctx.storage.setAlarm(Date.now() + 20); return { of: o.l.length, n: 0 }; }
  async fillGo(g) { if (g.done) return; const K = (await at1(this.env, 'owner').aiGet()).APIFY_KEY || this.env.APIFY_KEY, A = 'https://api.apify.com/v2/', save = async (x, ms) => { await this.ctx.storage.put('gf', x); if (ms) await this.ctx.storage.setAlarm(Date.now() + ms); }; if (!K) return save({ ...g, done: Date.now(), err: 'no key' });
    try { if (!g.run) { let B = [], n = g.n; for (; n < g.l.length && B.length < 100; n++) { const x = g.l[n]; if (!await at1(this.env, 'gtok|' + key(x.name + ' ' + x.city)).gtok()) B.push(x.name + ' ' + x.city); } if (!B.length) return save({ ...g, n, done: Date.now() }); const r = await fetch(A + 'acts/compass~crawler-google-places/runs?token=' + K, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ searchStringsArray: B, maxCrawledPlacesPerSearch: 1, language: 'en', skipClosedPlaces: false }) }), j = await r.json().catch(() => ({})); if (!r.ok || !j.data?.id) return save({ ...g, done: Date.now(), err: cut(j.error?.message || 'Apify answered ' + r.status, 160) }); return save({ ...g, n, B, run: j.data.id, ds: j.data.defaultDatasetId, tries: 0 }, 30000); }
      const s = (await (await fetch(A + 'actor-runs/' + g.run + '?token=' + K)).json()).data?.status; if (s === 'READY' || s === 'RUNNING') return (g.tries || 0) > 60 ? save({ ...g, done: Date.now(), err: 'run took too long' }) : save({ ...g, tries: (g.tries || 0) + 1 }, 30000); if (s !== 'SUCCEEDED') return save({ ...g, done: Date.now(), err: 'run ' + s });
      const I = await (await fetch(A + 'datasets/' + g.ds + '/items?clean=1&fields=searchString,reserveTableUrl&token=' + K)).json(), M = new Map((Array.isArray(I) ? I : []).map(x => [x.searchString, x.reserveTableUrl || ''])); let got = g.got; for (const q of g.B) { const t = (M.get(q) || '').match(/\/maps\/reserve\/v\/dine\/c\/([\w-]+)/)?.[1]; if (t) got++; await at1(this.env, 'gtok|' + key(q)).gtok(t || '-'); }
      return save({ ...g, got, run: '', B: undefined, ds: '' }, 500); } catch (e) { return (g.fail || 0) > 4 ? save({ ...g, done: Date.now(), err: cut(e.message, 160) }) : save({ ...g, fail: (g.fail || 0) + 1 }, 20000); } }
  // Calls out to the world are counted per object, fifty a turn on the free plan. So each page asks through its own object
  async askU(b) { return askUrl(this.env, b); }
  async think(m) { return openAsk(this.env, m); }
  // One lookup serves everyone who asks about the same evening within the hour
  // One queue for all pages, so a model's minute is shared out fairly instead of everybody knocking at once
  async turn(m) { const w = this.bq || 0; if (w >= 14) throw new Error('queue full'); this.bq = w + 1; try { while ((this.br || 0) >= 3) await new Promise(r => setTimeout(r, 250)); this.br = (this.br || 0) + 1; try { return await openAsk(this.env, m); } finally { this.br--; } } finally { this.bq--; } }
  async gl(o, gk) { const tk = await this.gtok(); if (tk === '-') return { skip: 1 }; const gs = ((await this.ctx.storage.get('gs')) || []).filter(x => x.end > Date.now()), hit = gs.find(x => x.d === o.date && x.p === o.pax && Math.abs(mm(x.t) - mm(o.time)) <= 45); if (hit && hit.by) return { slots: hit.s, free: 1, by: hit.by }; const s = await slots({ ...this.env, SERPAPI_KEY: gk, SERP_MINE: '1' }, { ...o, share: 1, token: tk || '' }); if (!tk) await this.gtok(s.token || '-'); const l = s.slots ? s.slots.map(y => ({ time: y.time, link: y.link })) : null; const rid = l?.map(y => (y.link || '').match(/zenchef\.com\/[^\s]*?[?&](?:rid|restaurantId)=(\d+)/i)?.[1]).find(Boolean); if (rid) await this.ctx.storage.put('dir', rid); if (l) await this.ctx.storage.put('gs', [...gs, { by: s.by || [], d: o.date, p: o.pax, t: o.time, s: l, end: Date.now() + 36e5 }].slice(-12)); return { slots: l, by: s.by || [] }; }
  // Google itself gets its times from a booking system. Where that system can be read directly, the place never costs a lookup again
  async dir() { return (await this.ctx.storage.get('dir')) || ''; }
  // A page without any booking is left alone for a week, so the free time goes to pages that can answer
  async learn(o, v) { if (v.k === 'none') await this.ctx.storage.put('nobook', Date.now() + 7 * 864e5); if (v.way?.length) await this.ctx.storage.put('way', v.way); if (['ok', 'no', 'none'].includes(v.k)) { await this.ctx.storage.put(`a:q ${o.date} ${o.pax} ${mm(o.time) < 930 ? 1 : 2}`, { v, end: Date.now() + (v.k === 'ok' ? 18e5 : 36e5) }); if (!await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(Date.now() + 36e5); } }
  // One round through every booking page a person has saved in a town. One browser with many tabs, a message when it is done, and two hours later it is all forgotten
  async round(o) { const j = await this.ctx.storage.get('rj'); if (o === undefined || j && !j.done && Date.now() - j.at < 9e5) return j ? { ...j, l: undefined, topic: undefined, of: j.l.length, r: this.rr || (await this.ctx.storage.get('rr')) || {} } : null; this.rr = {}; await this.ctx.storage.put({ rj: { ...o, at: Date.now(), done: 0 }, rr: {} }); await this.ctx.storage.setAlarm(Date.now() + 20); return { of: o.l.length, at: Date.now(), done: 0, r: {} }; }
  async roundGo(j) { if (j.done || j.tries > 14) return this.ctx.storage.deleteAll(); await this.ctx.storage.put('rj', { ...j, tries: (j.tries || 0) + 1 }); const R = this.rr = (await this.ctx.storage.get('rr')) || {}, Q = j.l.filter(x => !R[x.id]), o = { date: j.date, time: j.time, pax: j.pax }, help = await at1(this.env, 'helpdesk').helpers().catch(() => 0), day = at1(this.env, 'agent|' + new Date().toISOString().slice(0, 10)), t0 = Date.now(), bl = help ? '' : this.env.BROWSERLESS_KEY || (await aiKeys(this.env)).BROWSERLESS_KEY || '', via = j.via || { cf: 0, bl: 0 }; if (j.phase === 'g') Q.length = 0; let b, had = 0, out = false, saved = 0, blOut = false, np = 0, zcOut = false;
    // The second browser allows two windows at a time and a minute each. So each window gets five tabs, and a fresh one takes over after half a minute
    const BL = [], blGet = async () => { for (let n = 0; n < 400 && !blOut; n++) { let s = BL.find(x => x.b && x.n < 8 && Date.now() - x.at < 30000); if (!s && BL.length < 2) { s = { n: 0, at: Date.now(), b: null }; BL.push(s); try { const { default: P } = await import('@cloudflare/puppeteer'); s.b = await P.connect({ browserWSEndpoint: 'wss://production-sfo.browserless.io?token=' + bl }); s.at = Date.now(); via.ses = (via.ses || 0) + 1; } catch (x) { BL.splice(BL.indexOf(s), 1); via.err = cut(String(x.message || x).replace(bl, ''), 140); if (/40[13]|limit|quota/i.test(via.err) || (via.fail = (via.fail || 0) + 1) > 6) blOut = true; s = null; await new Promise(r => setTimeout(r, 1500)); } } if (s?.b) { s.n++; return s; } await new Promise(r => setTimeout(r, 300)); } return null; }, blPut = async s => { s.n--; if (s.n <= 0 && Date.now() - s.at >= 30000) { BL.splice(BL.indexOf(s), 1); await s.b.close().catch(() => {}); } };
    const room = async () => { if (help) return true; const need = (Date.now() - t0) / 1000 + 40; while (had < need) { if (!await day.seconds(30, 560)) return false; had += 30; } return true; }, keep = async (id, v) => { R[id] = v; if (Date.now() - saved > 2500) { saved = Date.now(); await this.ctx.storage.put('rr', R); } };
    // Google is asked at the same time as the agents work, so nobody waits for the slower of the two
    let gk = '', gmax = 0, gstop = false; const goog = async x => { if (!gk || gstop || (via.g || 0) >= gmax || x.g) return null; x.g = 1; via.g = (via.g || 0) + 1; try { const s = await at1(this.env, 'gtok|' + key(x.name + ' ' + x.city)).gl({ q: x.name + ' ' + x.city, date: j.date, time: j.time, pax: j.pax, name: x.name, city: x.city, web: '' }, gk); if (s.skip || s.free) via.g--; if (s.free) via.gfree = (via.gfree || 0) + 1; for (const y of s.by || []) { via.by ||= {}; via.by[y] = (via.by[y] || 0) + 1; } if (s.slots) { via.gok = (via.gok || 0) + 1; return { k: 'ok', sure: 1, times: s.slots.map(y => y.time), u: s.slots[0]?.link || x.web }; } } catch (e) { via.gerr = cut(e.message, 100); if (/used up|not set up|Invalid API|run out|401|429/i.test(via.gerr)) gstop = true; } return null; };
    if (!j.nog) try { gk = this.env.SERPAPI_KEY || (await at1(this.env, 'owner').ownKeys().catch(() => ({}))).s || ''; if (gk) via.left = await at1(this.env, 'owner').serpSync(gk).catch(() => null); gmax = gk ? await at1(this.env, 'owner').serpCap() > 300 ? 250 : 60 : 0; } catch {}
    try { if (Q.length && !help && this.env.BROWSER && this.env.AI) { if (!await room()) { out = true; via.cfout = 1; } else try { const { default: P } = await import('@cloudflare/puppeteer'); for (let i = 0; !b; i++) try { b = await P.launch(this.env.BROWSER); } catch (e) { if (i > (bl ? 0 : 3)) throw e; await new Promise(r => setTimeout(r, 9000)); } } catch (e) { via.cferr = cut(e.message, 120); if (!bl) throw e; } }
      await Promise.all(Array.from({ length: help ? Math.min(12, help * 4) : bl ? 20 : 6 }, async () => { for (let x; np < 70 && (x = Q.shift());) { np++; let v = { k: 'busy' }, url = ''; try { url = await at1(this.env, 'ask|' + key(x.web)).askU({ ...x, ...o }); if (url === '!') v = { k: 'skip' }; else if (!url) { v = { k: 'no' }; const s = await goog(x); if (s) v = s; } else { const L = at1(this.env, 'look|' + url), e = await L.known(o); if (!e.v && !isZc(url) && !x.wait) { x.wait = 1; np--; Q.push(x); continue; } if (e.v) v = e.v; else if (help) v = await L.agent(url, o); else { let did = false; if (b && !out) { if (!await room()) out = true; else { did = true; via.cf++; const page = await b.newPage(); try { await page.setViewport({ width: 900, height: 1100 }); v = isZc(url) ? zcOut ? { k: 'no' } : await zcRead(page, url, o) : await lookAt({ page, url, ...o, path: e.way, ms: 30000, ask: m => at1(this.env, 'brain').turn(m) }); if (v.stop) zcOut = true; if (isZc(url)) { via.zc = (via.zc || 0) + 1; if (v.k === 'ok') via.zcok = (via.zcok || 0) + 1; } if (v.why && /neuron|quota|4006/i.test(v.why)) { out = true; v = { k: 'busy' }; did = false; } } finally { await page.close().catch(() => {}); } if (did) await L.learn(o, v); } }
          // A second free browser takes over when Cloudflare's minutes for the day are spent. Two at a time, one short visit per page
          if (!did && bl && !blOut) { const s = await blGet(); if (s) { let page; try { page = await s.b.newPage(); await Promise.all([page.setViewport({ width: 900, height: 1100 }), light(page)]); v = isZc(url) ? zcOut ? { k: 'no' } : await zcRead(page, url, o) : await lookAt({ page, url, ...o, path: e.way, ms: 45000, ask: m => at1(this.env, 'brain').turn(m) }); if (v.stop) { zcOut = true; via.zcno = v.why; } if (isZc(url)) { via.zc = (via.zc || 0) + 1; if (v.k === 'ok') { via.zcok = (via.zcok || 0) + 1; if (v.by) { via.zcdom = (via.zcdom || 0) + 1; if (v.dbg && (via.zcdbg || '').length < 900) via.zcdbg = (via.zcdbg || '') + ' ## ' + v.dbg; } if (v.times.length) via.zcfree = (via.zcfree || 0) + 1; } else if (v.why) via.zcwhy = cut(v.why, 500); } via.bl++; await L.learn(o, v); } catch (x) { via.err = cut(String(x.message || x).replace(bl, ''), 140); v = /net::ERR_(NAME|CERT|CONNECTION|SSL|ADDRESS)/.test(via.err) ? { k: 'none', dead: 1, why: 'page ' + via.err } : { k: 'late', why: 'page ' + via.err }; } finally { await page?.close().catch(() => {}); await blPut(s); } } } } if (v.k === 'ok' && !v.sure && !v.times.some(t => (mm(t) < 930) === (mm(o.time) < 930))) v = { k: 'late', why: 'unsure ' + v.times.length }; } } catch (e) { v = { k: 'late', why: 'own ' + cut(e.message, 80) }; } await keep(x.id, { k: v.k, ...(v.k === 'ok' ? { t: v.times, u: v.u || url } : { ...(v.dead ? { dead: 1 } : {}), w: cut(v.why || '', 120), h: url && url !== '!' ? cut(new URL(url).hostname, 60) : '' }) }); } })); } catch (e) { console.log('round', e.message); } finally { for (const s of BL) await s.b?.close().catch(() => {}); await b?.close().catch(() => {}); if (had) await day.seconds(Math.ceil((Date.now() - t0) / 1000) - had, 1e9).catch(() => {}); }
    if (j.phase !== 'g' && Q.length && np >= 70 && (j.tries || 0) < 12) { await this.ctx.storage.put({ rr: R, rj: { ...j, tries: (j.tries || 0) + 1, via, secs: (j.secs || 0) + Math.round((Date.now() - t0) / 1000) } }); await this.ctx.storage.setAlarm(Date.now() + 50); return; }
    if (j.phase !== 'g') { await this.ctx.storage.put({ rr: R, rj: { ...j, phase: 'g', via, secs: (j.secs || 0) + Math.round((Date.now() - t0) / 1000) } }); await this.ctx.storage.setAlarm(Date.now() + 50); return; }
    // Google's own table times for the places nothing else could answer, favourites first. Each one costs lookups from the month's 240, so a round takes forty at most
    const G = j.l.filter(x => !R[x.id] || ['late', 'busy', 'no'].includes(R[x.id].k) && R[x.id].h || R[x.id].dead || R[x.id].k === 'busy').sort((a, b) => (b.fav || 0) - (a.fav || 0)); await Promise.all(Array.from({ length: 10 }, async () => { for (let x; !gstop && (x = G.shift());) { const v = await goog(x); if (v) R[x.id] = { k: 'ok', t: v.times, u: v.u }; } }));
    for (const x of j.l) R[x.id] ||= { k: 'busy' }; const F = j.l.filter(x => R[x.id].t?.some(t => Math.abs(mm(t) - mm(j.time)) <= 120)), when = new Date(j.date + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }) + ' at ' + j.time; await this.ctx.storage.put({ rr: R, rj: { ...j, done: Date.now(), secs: (j.secs || 0) + Math.round((Date.now() - t0) / 1000), via } }); await this.ctx.storage.setAlarm(Date.now() + 72e5);
    if (j.topic) await tell(this.env, j.topic, { title: `${j.city}, ${when}`, body: F.length ? `Free tables at ${F.slice(0, 3).map(x => x.name).join(', ')}${F.length > 3 ? ` and ${F.length - 3} more` : ''}` : 'The agents are done. They found no more free tables', url: '/' }).catch(() => {}); }
  // The helpers wait on an open line that costs nothing while it is quiet
  async fetch() { const p = new WebSocketPair(); this.ctx.acceptWebSocket(p[1]); this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); return new Response(null, { status: 101, webSocket: p[0] }); }
  async errand(o) { const L = this.ctx.getWebSockets(); if (!L.length) return null; this.open ??= new Map; this.turn = (this.turn || 0) + 1; const ws = L[this.turn % L.length], id = crypto.randomUUID(); return new Promise(ok => { const t = setTimeout(() => { this.open.delete(id); ok(null); }, 55e3); this.open.set(id, v => { clearTimeout(t); this.open.delete(id); ok(v); }); try { ws.send(JSON.stringify({ id, ...o })); } catch { clearTimeout(t); this.open.delete(id); ok(null); } }); }
  webSocketMessage(ws, m) { try { const { id, v } = JSON.parse(m), k = ['ok', 'no', 'none', 'late'].includes(v?.k) ? v.k : null, f = this.open?.get(id); if (f) f(k ? { k, helper: 1, ...(k === 'ok' ? { times: (Array.isArray(v.times) ? v.times : []).filter(t => /^\d\d:\d\d$/.test(t)).slice(0, 90) } : {}), ...(Array.isArray(v.way) ? { way: v.way.slice(0, 9) } : {}) } : null); } catch {} }
  webSocketClose(ws) { try { ws.close(); } catch {} }
  async helpers() { return this.ctx.getWebSockets().length; }
  // Keys to free open models, typed in by the owner on /keys.html. They are kept here and never sent back out
  async aiSet(who, k, v) { if (await this.ctx.storage.get('own') !== who) return false; const o = (await this.ctx.storage.get('ai')) || {}; if (v) o[k] = v; else delete o[k]; await this.ctx.storage.put('ai', o); return true; }
  // Google's key to one place's table times is kept, so the next look costs one lookup and a place Google cannot book costs none for a month
  async gtok(v) { if (v === undefined) { const o = await this.ctx.storage.get('gt'); return o && Date.now() < o.end ? o.v : ''; } await this.ctx.storage.put('gt', { v, end: Date.now() + (v === '-' ? 30 : 180) * 864e5 }); }
  async aiGet() { return (await this.ctx.storage.get('ai')) || {}; }
  async isOwn(who) { return await this.ctx.storage.get('own') === who; }
  async helpKey(who) { if (await this.ctx.storage.get('own') !== who) return null; let k = await this.ctx.storage.get('hkey'); if (!k) { k = [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, '0')).join(''); await this.ctx.storage.put('hkey', k); } return k; }
  async helpOk(k) { const h = await this.ctx.storage.get('hkey'); return !!h && h === k; }
  async seconds(n, max) { const x = (await this.ctx.storage.get('sec')) || 0; if (x + n > max) return false; await this.ctx.storage.put('sec', Math.max(0, x + n)); return true; }
  // A whole evening is asked for once, and serves everyone who looks at that restaurant for the next two minutes
  async evening(p, id, date, pax, mid) { if (!await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(Date.now() + 36e5); return this.kept(`a:${date} ${pax} ${mid}`, Date.parse(date) - Date.now() > 1728e5 ? 9e5 : 15e4, () => FREE[p](this.env, id, { date, pax, time: mid })); }
  // One square of the open directory. Names and distance decide which entry is the saved place
  async square(sq, L) { let t = this.sq; if (!t) { const o = await this.ctx.storage.get('sqn'); if (o && Date.now() < o.end) { t = ''; for (let i = 0; i < o.n; i++) t += await this.ctx.storage.get('sq' + i); } else { const r = await fetch((this.env.DIR_BASE || 'https://raw.githubusercontent.com/madsreuther99-droid/cerino/places/') + sq + '.gz', { signal: AbortSignal.timeout(15000) }); if (!r.ok && r.status !== 404) throw new Error('The directory answered ' + r.status);
      t = r.ok ? await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text() : ''; const n = Math.ceil(t.length / 4e5); for (let i = 0; i < n; i++) await this.ctx.storage.put('sq' + i, t.slice(i * 4e5, (i + 1) * 4e5)); await this.ctx.storage.put('sqn', { n, end: Date.now() + 40 * 864e5 }); } this.sq = t; }
    const W = this.sqw ||= t.split('\n').map(x => { const i = x.indexOf('\t'), j = x.indexOf('\t', i + 1), k = x.indexOf('\t', j + 1); return [x, +x.slice(i + 1, j), +x.slice(j + 1, k)]; }); if (!this.ix) { this.ix = new Map; for (const e of W) { const z = e[3] = nk(e[0].slice(0, e[0].indexOf('\t'))); this.ix.get(z)?.push(e) || this.ix.set(z, [e]); } }
    // Google hides where a saved place is by up to ten kilometres. The same name inside that circle is the place, a longer or shorter name only when it is alone
    return L.map(([n, la, lo, rough]) => { const q = nk(n); if (q.length < 2) return null; const far = rough ? 12 : .6, cs = Math.cos(la * Math.PI / 180), dist = e => Math.hypot((e[1] - la) * 111, (e[2] - lo) * 111 * cs), hit = (this.ix.get(q) || []).map(e => [e, dist(e)]).filter(x => x[1] <= far).sort((a, b) => a[1] - b[1]); let best = hit[0]?.[0][0] || null;
      if (!best && q.length > 3) { const F = []; for (const e of W) if (Math.abs(e[1] - la) * 111 <= far && (rough ? q.length > 4 && e[3].length > 4 && (e[3].startsWith(q) || q.startsWith(e[3])) && Math.min(q.length, e[3].length) / Math.max(q.length, e[3].length) > .4 : same(q, e[3])) && dist(e) <= (rough ? 10 : .3)) F.push(e); const U = new Set(F.map(e => e[3])); if (F.length && (!rough || U.size === 1 && F.length < 3)) best = F.sort((a, b) => dist(a) - dist(b))[0][0]; }
      if (!best) return null; const f = best.split('\t'); return { lat: +f[1], lon: +f[2], w: f[3] ? 'https://' + f[3] : '', t: f[4], a: f[5], k: f[6] }; }); }
  async note(o) { if (!o) return ((await this.ctx.storage.get('seen')) || []).filter(x => Date.now() - x.at < 18e5); const L = (await this.note()).filter(x => x.n !== o.n || x.d !== o.d || x.p !== o.p); await this.ctx.storage.put('seen', [...L, o].slice(-300)); }
  // What guests saw themselves on a booking page that machines cannot read. It helps everyone for a short while
  async saw(o) { await this.ctx.storage.put('t:' + o.date + ' ' + o.pax, { ok: o.ok, time: o.time, at: Date.now() }); }
  async slots(o) { if (!o.own) await this.ctx.storage.setAlarm(Date.now() + 9e5); const t = await this.ctx.storage.get('t:' + o.date + ' ' + o.pax), r = await this.look(o); return !r.slots && t && Date.now() - t.at < 18e5 && Math.abs(mm(t.time) - mm(o.time)) <= 90 ? { ...r, seen: t } : r; }
  async look(o) { return o.own ? slots(this.env, o) : this.kept(`s:${o.date} ${o.time} ${o.pax}`, 18e4, () => slots(this.env, o)); }
  // A shared list, kept so that one person's visit to Google serves everyone who follows it
  async shelve(o) { const old = await this.rawShelf(); if (old && old.l.length > 9) { const h = new Set(o.l.map(x => x.name)); if (old.l.filter(x => h.has(x.name)).length < old.l.length * .5) return false; }
    for (const r of o.l) if (r.lat != null) { const t = town(r.lat, r.lon); if (t) { r.city ||= t[0]; r.cc = t[1]; } }
    const t = JSON.stringify({ ...o, at: Date.now() }), n = Math.ceil(t.length / 4e5); for (let i = 0; i < n; i++) await this.ctx.storage.put('q' + i, t.slice(i * 4e5, (i + 1) * 4e5)); await this.ctx.storage.put('qn', n); if (!await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(Date.now() + 500); return true; }
  async has() { return !!(await this.ctx.storage.get('qn')); }
  async rawShelf() { const n = await this.ctx.storage.get('qn'); if (!n) return null; let t = ''; for (let i = 0; i < n; i++) t += await this.ctx.storage.get('q' + i); return JSON.parse(t); }
  async shelf() { const o = await this.rawShelf(); if (!o) return null; const P = (await this.ctx.storage.get('pics')) || {}; for (const r of o.l) { const p = P[r.cid || r.name]; if (p?.s) r.web ||= p.s; if (p?.u) r.pic = { url: p.u, s: p.p, by: p.b, at: p.a }; } return o; }
  // The pictures for a whole list are found here, in the background and only once. Everyone who opens the list gets them with it
  async paint() { const o = await this.rawShelf(), P = (await this.ctx.storage.get('pics')) || {}, todo = o.l.filter(r => { const p = P[r.cid || r.name]; return r.city && (!p || !p.u && r.web && !p.w); }), L = todo.slice(0, 24); if (!L.length) return;
    await this.ctx.storage.setAlarm(Date.now() + 3e4); await Promise.all(L.map(async r => { let v = { w: r.web ? 1 : 0 }; try { const x = await imgs({ ...this.env, GOOGLE_PLACES_KEY: '' }, { n: 1, site: r.web || '', name: r.name, city: r.city, cc: r.cc || '' }), g = x.l[0]; v = { ...v, ...(x.site ? { s: x.site } : {}), ...(g ? { u: g.url, p: g.s, b: g.by, a: g.at } : {}) }; } catch {} P[r.cid || r.name] = v; }));
    await this.ctx.storage.put('pics', P); if (todo.length > L.length) await this.ctx.storage.setAlarm(Date.now() + 50); else await this.ctx.storage.deleteAlarm(); }
  // One Google account, one collection. It is kept under a scrambled account number, so the same places are there on every device
  async saveMe(t, since) { const m = (await this.ctx.storage.get('mat')) || 0; if (m > since) return 0; const now = Math.max(Date.now(), m + 1); await this.ctx.storage.put('mat', now); const old = (await this.ctx.storage.get('mn')) || 0, n = Math.ceil(t.length / 4e5); for (let i = 0; i < n; i++) await this.ctx.storage.put('m' + i, t.slice(i * 4e5, (i + 1) * 4e5)); await this.ctx.storage.put('mn', n); for (let i = n; i < old; i++) await this.ctx.storage.delete('m' + i); return now; }
  async loadMe() { const n = await this.ctx.storage.get('mn'); if (!n) return null; let t = ''; for (let i = 0; i < n; i++) t += await this.ctx.storage.get('m' + i); return { t, at: (await this.ctx.storage.get('mat')) || 1 }; }
  // Lists that others have shared with this address. The address itself is never stored, only a scrambled form of it
  async gift(g) { const L = ((await this.ctx.storage.get('gifts')) || []).filter(x => x.id !== g.id); if (L.length >= 60) L.shift(); await this.ctx.storage.put('gifts', [...L, g]); }
  async gifts() { return (await this.ctx.storage.get('gifts')) || []; }
  // An export that Google is still packing belongs to the account, so it is not lost when the page is closed
  async job(o) { if (o === undefined) { const j = await this.ctx.storage.get('job'); return j && Date.now() - j.last < 33e5 ? j : null; } if (o) await this.ctx.storage.put('job', o); else await this.ctx.storage.delete('job'); }
  async ownKey() { return (await this.ctx.storage.get('gkey')) || ''; }
  async ownKeys() { return { g: (await this.ctx.storage.get('gkey')) || '', s: (await this.ctx.storage.get('skey')) || '' }; }
  // The free plan has 250 lookups a month for everyone together. This stops just before
  async serpUsed() { return (await this.ctx.storage.get('serp' + new Date().toISOString().slice(0, 7))) || 0; }
  async serpCap() { return +((await this.ctx.storage.get('ai')) || {}).SERP_CAP || (await this.ctx.storage.get('acap')) || 240; }
  // The table service says itself what is left on the plan, free of charge. Answers it had in store cost nothing, so its own count is the true one, and a bigger plan works at once
  async serpSync(k) { const a = await fetch((this.env.SERP_BASE || 'https://serpapi.com') + '/account.json?api_key=' + k).then(r => r.ok ? r.json() : null).catch(() => null); if (!a || !(a.total_searches_left >= 0)) return null; const u = a.this_month_usage || 0; await this.ctx.storage.put({ ['serp' + new Date().toISOString().slice(0, 7)]: u, acap: u + a.total_searches_left }); return a.total_searches_left; }
  async serpLeft() { const m = 'serp' + new Date().toISOString().slice(0, 7), n = (await this.ctx.storage.get(m)) || 0; if (n >= (+((await this.ctx.storage.get('ai')) || {}).SERP_CAP || 240)) return false; await this.ctx.storage.put(m, n + 1); return true; }
  // The first person with the setup code becomes the owner. After that only the same Google account can change the key
  async setKey(who, k, n = 'gkey') { const o = await this.ctx.storage.get('own'); if (o && o !== who) return false; await this.ctx.storage.put({ own: who, [n]: k }); return true; }
  async dropMe() { await this.ctx.storage.deleteAll(); }
  async packed(set) { if (set) await this.ctx.storage.put('lp', set); return (await this.ctx.storage.get('lp')) || 0; }
  // Google gives 1,000 pictures a month for free. This stops before that, so they never cost anything
  async spend(max) { const n = (await this.ctx.storage.get('n')) || 0; if (n >= max) return false; await this.ctx.storage.put('n', n + 1); return true; }
  // One guest photo per restaurant, shown to everyone. The first one stays, and three reports take it down
  async cover(b, by) { const o = await this.ctx.storage.get('cov'); if (o?.b && o.by !== by) return false; if (o?.off) return false; await this.ctx.storage.put('cov', { b, by, rep: [] }); return true; }
  async hasCover() { const o = await this.ctx.storage.get('cov'); return !!o?.b; }
  async getCover() { return (await this.ctx.storage.get('cov'))?.b || null; }
  async report(who) { const o = await this.ctx.storage.get('cov'); if (!o?.b || o.rep.includes(who)) return; o.rep.push(who); await this.ctx.storage.put('cov', o.rep.length > 2 ? { off: 1 } : o); }
  async link(site, name) { const o = await this.ctx.storage.get('og'); if (o?.v?.url && Date.now() < o.end) return o.v; return this.kept('og8', v => (v ? 30 : 3) * 864e5, () => ogOf(this.env, site, name)); }
  // A phone found the link that works. It must be one of our own suggestions, and then everyone gets it straight away
  async pick(u) { const o = await this.ctx.storage.get('og8'); if (o?.v && !u) { const n = (o.no || 0) + 1; return this.ctx.storage.put('og8', n > 1 ? { v: null, end: Date.now() + 30 * 864e5 } : { ...o, no: n }); } if (!o?.v || ![o.v.url, ...(o.v.alt || [])].includes(u)) return; const { alt, ...v } = o.v; await this.ctx.storage.put('og8', { v: { ...v, url: u }, end: Date.now() + 40 * 864e5 }); }
  async guess(n, c, cc) { return this.kept('gs', v => (v ? 60 : 14) * 864e5, () => siteOf(this.env, n, c, cc)); }
  // Cerino's night shift. Sites wait in one shared line, and what is found about a place serves everyone who saved it
  async line(L) { const out = {}, now = Date.now(); for (let i = 0; i < L.length; i += 100) { const g = await this.ctx.storage.get(L.slice(i, i + 100).map(x => 'f:' + x)); for (const [k, v] of g) out[k.slice(2)] = v; } const add = {}; let n = 0; for (const x of L) { const v = out[x]; if (v === undefined || v.t < now - (v.v ? 60 : 12) * 864e5) { add['w:' + x] = 1; n++; } } const K = Object.keys(add); for (let i = 0; i < K.length; i += 100) await this.ctx.storage.put(Object.fromEntries(K.slice(i, i + 100).map(k => [k, 1]))); if (n) await this.ctx.storage.put('feed', 1); if (n && !await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(Date.now() + 1000); return { f: Object.fromEntries(Object.entries(out).filter(([, v]) => v.v).map(([k, v]) => [k, { ...v.v, ...(v.b ? { b: 1 } : {}) }])), wait: n }; }
  async feed() { const day = 'n:' + new Date().toISOString().slice(0, 10); let used = await this.ctx.storage.get(day) || 0; const L = [...(await this.ctx.storage.list({ prefix: 'w:', limit: 5 })).keys()].map(k => k.slice(2)); if (!L.length) { await this.ctx.storage.delete('feed'); return; }
    const poor = used > 3000; if (poor) { await this.ctx.storage.setAlarm(new Date(new Date().setUTCHours(24, 4, 0, 0)).getTime()); return; } await this.ctx.storage.setAlarm(Date.now() + 9e4);
    await Promise.all(L.map(async web => { let v = null, why = ''; try { const p0 = await page(this.env, web, 9000); if (p0) { const base = String(p0.u), more = (await Promise.all(linksOf(p0.t, base).map(u => page(this.env, u, 8000).catch(() => null)))).filter(Boolean), P = [p0, ...more].map(x => ({ u: String(x.u), t: textOf(x.t) })), g = gist(P), o = Object.assign({}, ...[p0, ...more].reverse().map(x => plain(x.t))); if (g.length > 200) { const use = {}, raw = await openAsk(this.env, [{ role: 'system', content: ASK }, { role: 'user', content: g }], use); used += use.n || 25; let a = null; try { a = JSON.parse(String(raw).replace(/<think>[\s\S]*?<\/think>/g, '').match(/\{[\s\S]*\}/)[0]); } catch { why = 'json'; } Object.assign(o, { ...check(a, P.filter(x => g.includes(' ' + x.u + '\n')), P.map(x => x.t).join('\n')), ...o }); } if (Object.keys(o).length) v = { ...o, u: base }; } else why = 'no page'; } catch (e) { why = cut(e.message, 90); } if (/neuron|quota|4006|limit/i.test(why)) { used = 9999; return; } await this.ctx.storage.put('f:' + web, { v, t: Date.now(), ...(why ? { why } : {}) }); await this.ctx.storage.delete('w:' + web); }));
    await this.ctx.storage.put(day, used); await this.ctx.storage.setAlarm(Date.now() + 1500); }
  // The day shift. GitHub's free machines read the sites once with a real browser and an open model, hand the facts over, and they stay here for everyone.
  // A site that turned Cerino away is never handed out
  async shift(n) { const now = Date.now(), all = await this.ctx.storage.list({ prefix: 'f:' }), T = []; let left = 0; for (const [k, x] of all) { if (x.b || x.no) continue; left++; if (now - (x.l || 0) < 9e5) continue; const v = x.v || {}; T.push([(v.dishes ? 2 : 0) + (v.chef ? 1 : 0) + (x.why ? .5 : 0), k, x]); } T.sort((a, b) => a[0] - b[0]); const out = []; for (const [, k, x] of T.slice(0, n)) { await this.ctx.storage.put(k, { ...x, l: now }); if (x.why === 'no page') { const s = await fetch(k.slice(2), { headers: { accept: 'text/html', 'user-agent': 'Cerino (link preview; +https://github.com/madsreuther99-droid/cerino)' }, signal: AbortSignal.timeout(6000) }).then(r => r.status, () => 0); if ([401, 403, 429, 451].includes(s)) { await this.ctx.storage.put(k, { ...x, no: 1 }); continue; } } out.push(k.slice(2)); } return { l: out, left }; }
  async shiftIn(web, v, no) { const k = 'f:' + web, x = await this.ctx.storage.get(k); if (!x) return; const o = { ...(v || {}) }, old = x.v || {}; for (const f in old) if (old[f] != null && !(f === 'dishes' && (o.dishes?.length || 0) > old.dishes.length)) o[f] = old[f]; const { l, why, ...rest } = x; await this.ctx.storage.put(k, { ...rest, v: Object.keys(o).length ? o : null, t: Date.now(), b: 1, ...(no ? { no: 1 } : {}) }); }
  async feedState() { const day = 'n:' + new Date().toISOString().slice(0, 10), f = await this.ctx.storage.list({ prefix: 'f:' }), V = [...f.values()]; const W = {}; for (const v of V) if (v.why) W[v.why] = (W[v.why] || 0) + 1; const c = k => V.filter(v => v.v?.[k]).length; return { wait: (await this.ctx.storage.list({ prefix: 'w:' })).size, done: V.length, neurons: await this.ctx.storage.get(day) || 0, byBrowser: V.filter(v => v.b).length, refused: V.filter(v => v.no).length, chef: c('chef'), dishes: c('dishes'), price: c('price'), press: c('press'), terrace: c('terrace'), priv: c('priv'), hours: c('hours'), why: W,   }; }
  async alarm() { const gf = await this.ctx.storage.get('gf'); if (gf) return this.fillGo(gf); const rj = await this.ctx.storage.get('rj'); if (rj) return this.roundGo(rj); if (await this.ctx.storage.get('feed')) return this.feed(); if (await this.ctx.storage.get('qn')) return this.paint(); const l = new Map([...await this.ctx.storage.list({ prefix: 's:' }), ...await this.ctx.storage.list({ prefix: 'a:' })]), old = [...l].filter(([, v]) => v.end < Date.now()).map(([k]) => k); for (let i = 0; i < old.length; i += 100) await this.ctx.storage.delete(old.slice(i, i + 100)); if (old.length < l.size) await this.ctx.storage.setAlarm(Date.now() + 9e5); }
}
// Zenchef's own booking page asks Zenchef for the day's tables as soon as it opens. The agent opens the page like a guest and reads that one answer, with no model and no clicking. A refusal is a refusal, and then every Zenchef page is left alone for the rest of the round
// The times as the guest sees them: open the page's own time list and read the buttons that can be pressed
const zcDom = async (page, o, have) => { const f = open => page.evaluate((open, day) => { const T = /^(\d{1,2})[:.h](\d{2})\s*([ap])?\.?m?\.?$/i, all = [...document.querySelectorAll('button')], b = all.filter(x => x.children.length > 1 && !x.disabled && !x.closest('[role=grid]') && !T.test(x.textContent.trim())).pop(); if (!b) return null;
    if (open) { b.click(); return 0; } const sel = document.querySelector('[role=gridcell][aria-selected=true],[role=gridcell][selected]'); if (!sel || +sel.textContent.trim() !== day) return null;
    const t = all.filter(x => !x.disabled && x.getAttribute('aria-disabled') !== 'true').map(x => T.exec(x.textContent.trim())).filter(Boolean).map(m => String(m[3] ? +m[1] % 12 + (/p/i.test(m[3]) ? 12 : 0) : +m[1]).padStart(2, '0') + ':' + m[2]); return { t, dbg: t.length ? '' : all.slice(0, 14).map(x => (x.disabled ? '!' : '') + x.children.length + x.textContent.trim().slice(0, 12)).join('|') }; }, open, +o.date.slice(8));
  try { for (let i = 0; i < 40 && (await f(1)) === null; i++) { if (have()) return null; await new Promise(r => setTimeout(r, 200)); } let v = null; for (let i = 0; i < 18; i++) { await new Promise(r => setTimeout(r, 250)); if (have()) return null; v = await f(0); if (v?.t.length) return v; } return v; } catch { return null; } };
const zcRead = async (page, url, o) => { let got = null, st = 0, shape = '', dom = null; const seen = []; const on = async r => { try { if (/getAvailabilit/.test(r.url())) { seen.push(r.url().replace(/^https?:\/\/[^/]+/, '').slice(0, 90) + ' ' + r.status()); if (/getAvailabilities(\?|$)/.test(r.url())) { st = r.status(); if (r.ok()) { const j = await r.json(); if (Array.isArray(j) && j.some(d => d.date === o.date && (d.shifts || []).some(s => Array.isArray(s.shift_slots)))) got = j; else shape = JSON.stringify(j).slice(0, 300); } } } } catch {} }; page.on('response', on); try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 14000 }); if (!got && st < 400) dom = await zcDom(page, o, () => got); } finally { page.off('response', on); }
  if ([401, 403, 429].includes(st)) return { k: 'no', why: 'zenchef ' + st, stop: 1 }; if (!got && dom) return { k: 'ok', sure: 1, by: 'dom', dbg: dom.dbg, times: [...new Set(dom.t)].sort() }; if (!got) return { k: 'late', why: 'zc ' + seen.slice(0, 4).join(' | ') + ' ' + shape }; const now = new Date(Date.now() + 36e5).toISOString().slice(0, 19).replace('T', ' ');
  return { k: 'ok', sure: 1, times: [...new Set(got.filter(d => d.date === o.date).flatMap(d => d.shifts || []).filter(s => !s.closed && !s.marked_as_full).flatMap(s => s.shift_slots || []).filter(t => !t.closed && !t.marked_as_full && t.possible_guests?.includes(o.pax) && !(t.bookable_to < now)).map(t => t.name))].sort() }; };
const light = async page => { try { const c = await page.createCDPSession(); await c.send('Network.enable'); await c.send('Network.setBlockedURLs', { urls: ['*.png*', '*.jpg*', '*.jpeg*', '*.webp*', '*.avif*', '*.gif*', '*.mp4*', '*.webm*', '*.woff*', '*.ttf*', '*google-analytics*', '*googletagmanager*', '*facebook.net*', '*hotjar*', '*doubleclick*'] }); } catch {} };
const isZc = u => /^https:\/\/bookings\.zenchef\.com\//.test(u);
// The page where one place takes bookings, or nothing if the agent has no business there. A site that turned Cerino away is left alone
const askUrl = async (env, b) => { const rid = b.name && await at1(env, 'gtok|' + key(b.name + ' ' + b.city)).dir().catch(() => ''); if (rid) return bookUrl({ p: 'zenchef', id: rid }, b); const g = mine(await at1(env, 'book|' + b.web).book(b.web, 1), cut(b.name, 120), cut(b.city, 80) + ' ' + cut(b.ar, 60)), url = (g.k === 'none' ? '' : bookUrl(g, { web2: b.web, date: b.date, time: b.time, pax: b.pax }) || b.web).replace(/(&quot;|%22|").*$/, ''); if (OPEN.includes(g.p) && g.id) return '!'; if (!url || !/^https:/.test(url) || NOGO.test(new URL(url).hostname)) return '';
  if (g.k === 'unread') { const s = await fetch(b.web, { headers: { accept: 'text/html', 'user-agent': 'Cerino (link preview; +https://github.com/madsreuther99-droid/cerino)' }, signal: AbortSignal.timeout(6000) }).then(r => r.status, () => 0); if ([401, 403, 429, 451].includes(s)) return ''; } return url; };
// Messages straight to the phone. The push only wakes the phone, which then fetches the text here
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
const PUSH = /^https:\/\/(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([\w-]+\.)*push\.apple\.com|([\w-]+\.)*notify\.windows\.com)\//;
export class Inbox extends DurableObject {
  async on(endpoint) { await this.ctx.storage.put('e', endpoint); }
  async send(m) {
    const l = (await this.ctx.storage.get('l')) || []; l.push(m); await this.ctx.storage.put('l', l.slice(-10)); const e = await this.ctx.storage.get('e'); if (!e) return false;
    const { jwk, pub } = await this.env.DIRECTORY.get(this.env.DIRECTORY.idFromName('top')).keys(), j = o => b64(new TextEncoder().encode(JSON.stringify(o))), head = j({ typ: 'JWT', alg: 'ES256' }) + '.' + j({ aud: new URL(e).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: 'https://github.com' });
    const k = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']), sig = b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, new TextEncoder().encode(head)));
    const r = await fetch(e, { method: 'POST', headers: { ttl: '86400', urgency: 'high', authorization: `vapid t=${head}.${sig}, k=${pub}` } }); if (r.status === 404 || r.status === 410) await this.ctx.storage.delete('e'); return r.ok;
  }
  async take() { const l = (await this.ctx.storage.get('l')) || []; await this.ctx.storage.delete('l'); return l; }
}
const tell = (env, topic, m) => env.INBOX.get(env.INBOX.idFromName(topic)).send(m);
const min = t => +t.slice(0, 2) * 60 + +t.slice(3);

// One invitation is one object, so two friends can answer at once without overwriting each other
export class Plan extends DurableObject {
  async make(p) { await this.ctx.storage.put('p', p); await this.ctx.storage.setAlarm(Date.now() + 60 * 864e5); }
  async read() {
    const p = await this.ctx.storage.get('p'); if (!p) return null;
    const v = await this.ctx.storage.list({ prefix: 'v:' });
    return { ...p, votes: [...v.values()] };
  }
  async vote(id, name, yes) {
    const p = await this.ctx.storage.get('p'); if (!p) return null;
    const v = await this.ctx.storage.list({ prefix: 'v:' }), k = 'v:' + id;
    if (!v.has(k) && v.size >= 40) return null;
    await this.ctx.storage.put(k, { name, yes: yes.filter(i => i < p.places.length) });
    return this.read();
  }
  async alarm() { await this.ctx.storage.deleteAll(); }
}
// The table lookout checks every half hour and sends one message to the phone
export class Watch extends DurableObject {
  async start(o) { await this.ctx.storage.put('o', o); return this.alarm(); }
  async stop() { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); }
  async alarm() {
    const o = await this.ctx.storage.get('o'); if (!o) return 'stop';
    if (Date.now() > o.until ) { await this.ctx.storage.deleteAll(); return 'over'; }
    try {
      const r = await at1(this.env, key(o.q)).slots(o); if (r.token) o.token = r.token;
      const hit = (r.slots || []).find(x => Math.abs(min(x.time) - min(o.time)) <= 60);
      if (hit) { await tell(this.env, o.topic, { title: 'Free table', body: `${o.name} has a table for ${o.pax} at ${hit.time}`, url: hit.link || '/' }); await this.ctx.storage.deleteAll(); return 'fundet'; }
    } catch (e) { console.log('watch', e.message); }
    o.n = (o.n || 0) + 1; await this.ctx.storage.put('o', o);
    await this.ctx.storage.setAlarm(Date.now() + 30 * 6e4); return 'venter';
  }
}
// Google login. We ask only for saved places. With 30 or 180 days of access the server can fetch them again without a new login
const G = 'https://www.googleapis.com/auth/dataportability.saved.collections', DP = 'https://dataportability.googleapis.com/v1/', DAY = 864e5;
const sidOf = req => (req.headers.get('cookie') || '').match(/(?:^|; )gi=([\w-]{36})/)?.[1], acc = (env, i) => env.IMPORT.get(env.IMPORT.idFromName(i));
export class Import extends DurableObject {
  async put(o) { await this.ctx.storage.put('o', { ...(await this.read()), ...o }); await this.ctx.storage.setAlarm(Date.now() + 400 * DAY); }
  async read() { return this.ctx.storage.get('o'); }
  // One login lasts for as long as Cerino is used. Every visit moves the end date
  async touch() { const o = await this.read(); if (!o?.who) return false; const a = await this.ctx.storage.getAlarm(); if (!a || a < Date.now() + 398 * DAY) await this.ctx.storage.setAlarm(Date.now() + 400 * DAY); return true; }
  async drop() { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); }
  async pack(t, sid) { const n = Math.ceil(t.length / 4e5); for (let i = 0; i < n; i++) await this.ctx.storage.put('p' + i, t.slice(i * 4e5, (i + 1) * 4e5)); await this.ctx.storage.put('m', { n, sid, until: Date.now() + 36e5 }); await this.ctx.storage.setAlarm(Date.now() + 36e5); }
  async unpack() { const m = await this.ctx.storage.get('m'); if (!m || Date.now() > m.until) return null; let t = ''; for (let i = 0; i < m.n; i++) t += await this.ctx.storage.get('p' + i); await this.drop(); return { t, sid: m.sid }; }
  async alarm() { await this.ctx.storage.deleteAll(); }
}
const google = async (req, env, u, at) => {
  if (!env.GOOGLE_CLIENT_ID) return J({ error: 'Google login is not set up on this server yet' }, 503);
  const open = !env.GOOGLE_CLIENT_SECRET; // without a secret Google hands the token to the browser, and a new one is fetched when the app opens
  const back = u.origin + '/api/google/callback', sid = sidOf(req), base = env.GOOGLE_BASE; // GOOGLE_BASE is only for tests
  const go = (to, c) => new Response(null, { status: 302, headers: { location: to, ...(c !== undefined ? { 'set-cookie': `gi=${c}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=${c ? 400 * 86400 : 0}${u.protocol === 'https:' ? '; Secure' : ''}` } : {}) } });
  const token = b => fetch((base || 'https://oauth2.googleapis.com') + '/token', { method: 'POST', body: new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, ...b }) }).then(r => r.json());
  const pack = async t => (await fetch((base ? base + '/v1/' : DP) + 'portabilityArchive:initiate', { method: 'POST', headers: { authorization: 'Bearer ' + t, 'content-type': 'application/json' }, body: JSON.stringify({ resources: ['saved.collections'] }) })).json();
  if (at === 'google/start') {
    const quiet = open && sid && u.searchParams.has('quiet'), places = open && sid && u.searchParams.has('places'), id = quiet || places ? sid : crypto.randomUUID();
    // Already logged in on this device, so Google is not asked again
    if (open && sid && !quiet && !places && await acc(env, sid).touch().catch(() => false)) return go('/#google-in', sid);
    // Google does not let the login and the export share one question, so the login comes first and is enough on a new device
    if (open && !quiet && !places) return go('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, redirect_uri: back, scope: 'openid email', state: id + '.w', response_type: 'token' }), id);
    return go('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, redirect_uri: back, scope: G, state: id + (quiet ? '.q' : ''), ...(open ? { response_type: 'token', ...(quiet ? { prompt: 'none' } : {}) } : { response_type: 'code', access_type: 'offline', prompt: 'consent' }) }), id);
  }
  if (at === 'google/callback' && open) return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Cerino</title><script>
const h = new URLSearchParams(location.hash.slice(1)), s = h.get('state') || '', q = s.endsWith('.q'), w = s.endsWith('.w'), no = q ? '/#google-later' : '/#google-nej';
history.replaceState(null, '', location.pathname);
if (!h.get('access_token')) location.replace(no); else if (w) fetch('/api/google/who', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: h.get('access_token'), state: s }) }).then(r => location.replace(r.ok ? '/#google-in' : no), () => location.replace(no)); else fetch('/api/google/token', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: h.get('access_token'), state: s }) }).then(r => location.replace(r.ok ? (q ? '/#google-quiet' : '/#google') : r.status === 429 && !q ? '/#google-day' : no), () => location.replace(no));
</script>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
  if (at === 'google/who' && open && req.method === 'POST') {
    const b = await req.json(); if (!sid || b.state !== sid + '.w' || !/^[\w.~+/=-]{20,3000}$/.test(b.token || '')) return J({ error: 'Continue with Google again' }, 401);
    const i = await (await fetch((base || 'https://oauth2.googleapis.com') + '/tokeninfo?access_token=' + encodeURIComponent(b.token))).json().catch(() => ({})); if (i.aud !== env.GOOGLE_CLIENT_ID) return J({ error: 'Continue with Google again' }, 401); // only a token made for Cerino counts
    let sub = i.sub; if (!sub) sub = (await (await fetch(base ? base + '/userinfo' : 'https://openidconnect.googleapis.com/v1/userinfo', { headers: { authorization: 'Bearer ' + b.token } })).json().catch(() => ({}))).sub; if (!/^\w{3,60}$/.test(sub || '')) return J({ error: 'Continue with Google again' }, 401);
    const who = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('cerino|' + sub))).replace(/\W/g, '').slice(0, 40); const jb = await at1(env, 'me|' + who).job(); const mh = i.email && String(i.email_verified) === 'true' ? await mailKey(i.email) : ''; await acc(env, sid).put({ who, ...(mh ? { mh } : {}), ...(jb || {}) }); return J({ ok: 1 });
  }
  if (at === 'google/token' && open && req.method === 'POST') {
    const b = await req.json(); if (!sid || cut(b.state, 60).replace(/\.q$/, '') !== sid || !/^[\w.~+/=-]{20,3000}$/.test(b.token || '')) return J({ error: 'Continue with Google again' }, 401);
    const j = await pack(b.token); if (!j.archiveJobId) { console.log('google', j.error?.status, j.error?.message); return J({ error: 'Google did not start the export' }, j.error?.code === 429 || /EXHAUSTED|ALREADY|PRECONDITION/.test(j.error?.status || '') ? 429 : 502); }
    const w = (await acc(env, sid).read())?.who; if (w) await at1(env, 'me|' + w).packed(Date.now());
    const jb = { token: b.token, refresh: null, timed: j.accessType === 'ACCESS_TYPE_TIME_BASED', job: j.archiveJobId, last: Date.now() }; await acc(env, sid).put(jb); if (w) await at1(env, 'me|' + w).job(jb); return J({ ok: 1 });
  }
  if (at === 'google/callback') {
    if (!sid || u.searchParams.get('state') !== sid || !u.searchParams.get('code')) return go('/#google-nej', '');
    const t = await token({ code: u.searchParams.get('code'), redirect_uri: back, grant_type: 'authorization_code' }); if (!t.access_token) return go('/#google-nej', '');
    const j = await pack(t.access_token); if (!j.archiveJobId) { console.log('google', j.error?.message); return go('/#google-nej', ''); }
    await acc(env, sid).put({ token: t.access_token, refresh: j.accessType === 'ACCESS_TYPE_TIME_BASED' ? t.refresh_token || null : null, job: j.archiveJobId, last: Date.now() });
    return go('/#google');
  }
  const box = sid && acc(env, sid), o = box && await box.read(); if (!o) return J({ error: 'Continue with Google again' }, 401);
  if (at === 'google/out' && req.method === 'POST') { await fetch((base || 'https://oauth2.googleapis.com') + '/revoke', { method: 'POST', body: new URLSearchParams({ token: o.refresh || o.token }) }).catch(() => {}); if (o.who && u.searchParams.has('all')) await at1(env, 'me|' + o.who).dropMe(); await box.drop(); return new Response(null, { status: 204, headers: { 'set-cookie': 'gi=; Path=/api; Max-Age=0' } }); }
  if (at === 'google/again' && req.method === 'POST') {
    if (o.job) return J({ state: 'waiting' }); if (o.who && open) return J({ state: Date.now() - await at1(env, 'me|' + o.who).packed() < DAY ? 'fresh' : 'login' }); if (!o.refresh && !o.timed) return J({ state: 'once' }); if (Date.now() - o.last < DAY) return J({ state: 'fresh' }); if (!o.refresh) return J({ state: 'login' }); // Google allows one export a day
    const t = await token({ refresh_token: o.refresh, grant_type: 'refresh_token' }); if (!t.access_token) { await box.put({ refresh: null }); return J({ state: 'once' }); }
    const j = await pack(t.access_token); await box.put({ last: Date.now(), ...(j.archiveJobId ? { token: t.access_token, job: j.archiveJobId } : {}) }); return J({ state: j.archiveJobId ? 'waiting' : 'fresh' });
  }
  if (at === 'google/status') {
    if (!o.job) return J({ state: 'idle' });
    const j = await (await fetch(`${base ? base + '/v1/' : DP}archiveJobs/${encodeURIComponent(o.job)}/portabilityArchiveState`, { headers: { authorization: 'Bearer ' + o.token } })).json();
    if (j.state === 'IN_PROGRESS') return J({ state: 'waiting' });
    if (j.state !== 'COMPLETE' || !j.urls?.length) { await box.put({ job: null }); return J({ error: 'Google could not pack your places. Try again.' }, 502); }
    const z = await fetch(j.urls[0]); if (!z.ok) return J({ error: 'The file from Google could not be fetched' }, 502);
    const body = await z.arrayBuffer(); await box.put({ job: null, token: o.timed ? o.token : null }); if (o.who) await at1(env, 'me|' + o.who).job(null);
    if (!o.refresh && !o.timed) await fetch((base || 'https://oauth2.googleapis.com') + '/revoke', { method: 'POST', body: new URLSearchParams({ token: o.token }) }).catch(() => {});
    return new Response(body, { headers: { 'content-type': 'application/zip', 'cache-control': 'no-store' } });
  }
  return J({ error: 'Not found' }, 404);
};
// Photos as web links. Nothing is copied or stored, the phone loads the picture straight from Google Maps or the restaurant's own site.
// Finding the place and its photo names is free at Google. Each picture counts, and the first 1,000 a month are free
const gp = (env, path, mask, body) => fetch((env.PLACES_BASE || 'https://places.googleapis.com') + '/v1/' + path, { method: body ? 'POST' : 'GET', headers: { 'x-goog-api-key': env.GOOGLE_PLACES_KEY, ...(mask ? { 'x-goog-fieldmask': mask } : {}), ...(body ? { 'content-type': 'application/json' } : {}) }, body: body && JSON.stringify(body) }).then(async r => r.ok ? r.json() : Promise.reject(new Error('Google photos answered ' + r.status)));
// First the picture the restaurant itself shows when its page is shared. That link is found once and serves everyone. Google Maps fills in the rest
const flat = t => String(t || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ß/g, 'ss');
// GitHub signs a pass for a job that runs in this very repository, so no secret has to be stored anywhere
let JWK = null; const fromRepo = async (env, req) => { try { const [h, p, s] = (req.headers.get('authorization') || '').replace(/^Bearer /, '').split('.'), b = x => Uint8Array.from(atob(x.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), H = JSON.parse(new TextDecoder().decode(b(h))), P = JSON.parse(new TextDecoder().decode(b(p)));
  if (H.alg !== 'RS256' || P.iss !== 'https://token.actions.githubusercontent.com' || P.aud !== 'cerino' || P.repository !== (env.REPO || 'madsreuther99-droid/cerino') || P.ref !== 'refs/heads/main' || !['schedule', 'workflow_dispatch', 'push'].includes(P.event_name) || !(P.exp * 1000 > Date.now())) return false;
  if (!JWK || Date.now() - JWK.t > 36e5 || !JWK.k.some(x => x.kid === H.kid)) JWK = { t: Date.now(), k: (await (await fetch(env.OIDC_JWKS || 'https://token.actions.githubusercontent.com/.well-known/jwks')).json()).keys }; const k = JWK.k.find(x => x.kid === H.kid); if (!k) return false;
  const key = await crypto.subtle.importKey('jwk', { kty: 'RSA', n: k.n, e: k.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']); return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b(s), new TextEncoder().encode(h + '.' + p)); } catch { return false; } };
const page = async (env, href, ms = 6000, max = 700000) => { const u = new URL(href); if (u.protocol !== 'https:' || !/\.[a-z]{2,}$/i.test(u.hostname) || /^(www\.)?(google|facebook|instagram|tripadvisor)\./.test(u.hostname)) return null;
  const r = await fetch(env.SITE_BASE || u.href, { headers: { accept: 'text/html', 'user-agent': 'Cerino (link preview; +https://github.com/madsreuther99-droid/cerino)' }, signal: AbortSignal.timeout(ms) }); if (!r.ok || !/html/.test(r.headers.get('content-type') || 'html')) return null; return { u: env.SITE_BASE ? u : new URL(r.url || u.href), t: (await r.text()).slice(0, max) }; };
// Every page gives several pictures. They get points for food and rooms, size and shape, and logos, banners and small ones lose
const BADP = /logo|favicon|icon|sprite|badge|award|placeholder|avatar|flag|payment|\.svg|\.gif|pixel|captcha|loader|qr-?code|gift|voucher|gavekort|map[-_.]/i, GOODP = /food|dish|plate|menu|cuisine|kitchen|chef|cook|dining|interior|restaurant|table|bar\b|cocktail|wine|dessert|pasta|pizza|meat|fish|oyster|steak|burger|sushi|taco|bread|coffee|terrace|mad\b|ret(ter)?\b|plato|comida|sala|cocina|plat|cuisine|salle|piatt|sala|gericht/i;
const cands = ({ u, t }) => { const L = [], add = (c, w, alt) => { try { const x = new URL(String(c).trim().replace(/&amp;/g, '&').replace(/&quot;/g, '').replace(/\\\//g, '/'), u.href); if (x.protocol === 'http:') x.protocol = 'https:'; if (x.hostname === 'static.wixstatic.com') { const w = x.pathname.match(/^\/media\/[^/]+/); if (w) x.pathname = w[0]; x.search = ''; } const p = decodeURIComponent(x.pathname) + ' ' + (alt || ''); if (x.protocol !== 'https:' || x.href.length > 700 || BADP.test(p) || L.some(y => y.url === x.href)) return; L.push({ url: x.href, s: w + (GOODP.test(p) ? 2 : 0) + (/team|staff|portrait|press|event|people|job|banner|header-bg|pattern|texture|background/i.test(p) ? -1.5 : 0) }); } catch {} };
  for (const m of t.matchAll(/<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image)["'][^>]*>/gi)) add(m[0].match(/content=["']([^"']+)/i)?.[1], 2);
  const ld = t.match(/"image"\s*:\s*(?:\[\s*)?(?:\{[^}]{0,200}"url"\s*:\s*)?"((?:https:)?[^"]{8,500})"/); if (ld) add(ld[1], 1.5);
  const big = v => { const S = v.split(/,\s+/).map(x => x.trim().split(/\s+/)).filter(x => /^\d+w$/.test(x[1] || '')); return S.length ? (S.filter(x => parseInt(x[1]) <= 1500).sort((a, b) => parseInt(b[1]) - parseInt(a[1]))[0] || S[0])[0] : v.trim().split(/\s/)[0]; };
  let n = 0; for (const m of t.matchAll(/<(?:img|source)\b[^>]{8,3000}>/gi)) { if (++n > 40) break; const g = k => m[0].match(new RegExp('\\s' + k + '=["\']([^"\']+)', 'i'))?.[1], v = g('data-srcset') || g('srcset') || g('data-src') || g('src'); if (v && !/^data:/.test(v) && !(+g('width') && +g('width') < 300)) add(big(v), n < 6 ? 1 : .5, g('alt')); }
  n = 0; for (const m of t.matchAll(/url\((?:&quot;|["'])?([^)"']{6,400}?\.(?:jpe?g|webp|avif)[^)"']*)/gi)) { if (++n > 10) break; add(m[1], .8); }
  // Slideshows keep their pictures in settings and scripts, so look for picture addresses anywhere
  n = 0; for (const m of t.replace(/\\u002F/gi, '/').replace(/\\\//g, '/').replace(/&quot;/g, '"').matchAll(/["'(]((?:https?:)?\/\/[^"'()\s<>\\]{8,400}?\.(?:jpe?g|webp|avif)(?:[/?][^"'()\s<>\\]{0,240})?)/gi)) { if (++n > 160) break; if (!/-\d{2,3}x\d{2,3}\.\w+$/.test(m[1])) add(m[1], .4); }
  // Picture services whose addresses carry no file type
  n = 0; for (const m of t.replace(/\\u002F/gi, '/').replace(/\\\//g, '/').matchAll(/https:\/\/(?:cdn\.sanity\.io\/images|images\.ctfassets\.net|images\.prismic\.io|res\.cloudinary\.com|framerusercontent\.com\/images|www\.datocms-assets\.com|images\.unsplash\.com|static\.wixstatic\.com\/media|images\.squarespace-cdn\.com\/content|cdn\.prod\.website-files\.com|images\.getbento\.com|lh3\.googleusercontent\.com)\/[^"'()\s<>\\]{8,300}/gi)) { if (++n > 40) break; if (!/unsplash/.test(m[0])) add(m[0], .4); }
  return L.sort((a, b) => b.s - a.s).slice(0, 12); };
const sizeOf = b => { const d = new DataView(b.buffer, b.byteOffset, b.byteLength), n = b.length; if (n < 32) return null;
  if (d.getUint16(0) === 0xffd8) { for (let i = 2; i + 9 < n;) { if (b[i] !== 255) { i++; continue; } const m = b[i + 1]; if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [d.getUint16(i + 7), d.getUint16(i + 5), .035]; if (m === 255) { i++; continue; } i += 2 + d.getUint16(i + 2); } return null; }
  if (d.getUint32(0) === 0x89504e47) return [d.getUint32(16), d.getUint32(20), .5]; // a photo saved as PNG is heavy, a logo is light
  if (d.getUint32(0) === 0x52494646 && d.getUint32(8) === 0x57454250) { const k = String.fromCharCode(...b.slice(12, 16)); if (k === 'VP8X') return [1 + (b[24] | b[25] << 8 | b[26] << 16), 1 + (b[27] | b[28] << 8 | b[29] << 16), .018]; if (k === 'VP8 ') return [d.getUint16(26, true) & 16383, d.getUint16(28, true) & 16383, .018]; const x = d.getUint32(21, true); return [(x & 16383) + 1, (x >> 14 & 16383) + 1, .018]; }
  for (let i = 4; i + 16 < Math.min(n, 2000); i++) if (d.getUint32(i) === 0x69737065) return [d.getUint32(i + 8), d.getUint32(i + 12), .01]; return null; };
const look = async c => { try { const r = await fetch(c.url, { headers: { range: 'bytes=0-262143', accept: 'image/webp,image/*' }, signal: AbortSignal.timeout(5000) }); if (!r.ok) return null; const all = +(r.headers.get('content-range') || '').split('/')[1] || (r.status === 200 ? +r.headers.get('content-length') : 0) || 0, rd = r.body.getReader(), P = []; let n = 0; while (n < 262144) { const { done, value } = await rd.read(); if (done) break; P.push(value); n += value.length; if (n >= 32768 && n < 262144) { const q = new Uint8Array(n); let k = 0; for (const p of P) { q.set(p, k); k += p.length; } let z0 = null; try { z0 = sizeOf(q); } catch {} if (z0) break; } } rd.cancel().catch(() => {});
  const b = new Uint8Array(n); let o = 0; for (const p of P) { b.set(p, o); o += p.length; } const z = sizeOf(b); if (!z) return null; const [w, h, min] = z, a = w / h; if (w < 400 || h < 260) return null;
  return { ...c, s: +(c.s + Math.min(2.5, w / 600) + (a > .6 && a < 2 ? 1 : a > 2.6 ? -3 : 0) + (all && all / (w * h) < min ? -5 : 1)).toFixed(1) }; } catch { return null; } };
// Only links are collected here. The phone opens them, keeps the first real photo and tells the server which one it was
const picIn = (env, p) => cands(p);
// A front page without a usable picture often just points on, to a language or to the menu. Then try those pages too
const NEXTP = /galer|galler|foto|photo|image|menu|carta|food|mad\b|spise|cuisine|cocina|cucina|kitchen|about|nosotros|chi-siamo|om-os|restaurant|ristorante|local|space|\/(en|es|fr|it|da|home|inicio)\/?$/i;
const picSite = async (env, p) => { const x = picIn(env, p); if (x.filter(c => c.s >= 1).length > 2 || env.SITE_BASE) return x.length ? x : null; const S = new Map, put = (h, w) => { try { const u = new URL(String(h).replace(/&amp;/g, '&'), p.u.href); u.hash = ''; if (u.protocol === 'http:') u.protocol = 'https:'; if (host2(u.hostname) !== host2(p.u.hostname) || u.href === p.u.href || /\.(pdf|jpe?g|png|zip|css|js|svg|ico)$/i.test(u.pathname)) return; S.set(u.href, Math.max(w, S.get(u.href) || 0)); } catch {} };
  const mr = p.t.match(/<meta[^>]+http-equiv=["']?refresh[^>]+url=([^"'>\s]+)/i); if (mr) put(mr[1], 5); for (const m of p.t.matchAll(/location(?:\.href)?\s*(?:=|\.(?:replace|assign)\()\s*["'`]([^"'`$]{1,200})["'`]/g)) put(m[1], 4); for (const m of p.t.matchAll(/<link[^>]+hreflang=[^>]*>/gi)) put(m[0].match(/href=["']([^"']+)/i)?.[1] || '#', 3);
  let n = 0; for (const m of p.t.matchAll(/<a\b[^>]*?href=["']([^"'#]+)["'][^>]*>([^<]{0,60})/gi)) { if (++n > 150) break; const k = m[1] + ' ' + m[2]; if (NEXTP.test(m[1]) || NEXTP.test(m[2])) put(m[1], /galer|galler|foto|photo/i.test(k) ? 3.5 : 2); }
  const Q = [...S].sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]), R = await Promise.all(Q.map(async h => { try { const y = await page(env, h, 5000); return y && picIn(env, y); } catch { return null; } })), U = new Set, A = [...x, ...R.filter(Boolean).flat()].sort((a, b) => b.s - a.s).filter(c => !U.has(c.url) && U.add(c.url)); return A.length ? A.slice(0, 10) : null; };
const cred = (p, L) => ({ url: L[0].url, s: 4, ...(L.length > 1 ? { alt: L.slice(1, 9).map(x => x.url) } : {}), by: p.u.hostname.replace(/^www\./, ''), at: p.u.origin });
// Old web addresses get taken over by others. A page that moved to another domain must still carry the name of the place
const JUNK = /casino|slot gacor|togel|judi|sbobet|betting|poker online|porn|viagra|domain (is )?for sale|buy this domain|parked/i, host2 = h => h.replace(/^www\./, '').split('.').slice(-3).join('.');
const own = (p, site, name) => !JUNK.test((p.t.match(/<title[^>]*>[^<]*/i) || [''])[0] + p.t.slice(0, 3000)) && (host2(p.u.hostname) === host2(new URL(site).hostname) || flat(p.t).replace(/[^a-z0-9]/g, '').includes(flat(name).replace(/\b(the|restaurant|ristorante|trattoria|bar|cafe)\b/g, '').replace(/[^a-z0-9]/g, '') || '?'));
const ogOf = async (env, site, name) => { try { let p = await page(env, site, 7000, 3e6).catch(() => null); if (!p && new URL(site).pathname.length > 1) p = await page(env, new URL(site).origin + '/', 7000, 3e6); if (p && !env.SITE_BASE && !own(p, site, name || '')) p = null; const x = p && await picSite(env, p); return x ? cred(p, x) : null; } catch { return null; } };
// No website on file: try the addresses a restaurant would pick, and only trust a page that carries both its name and its city
const TOWN = [['rome', 'roma'], ['lisbon', 'lisboa'], ['milan', 'milano'], ['florence', 'firenze'], ['venice', 'venezia'], ['naples', 'napoli'], ['turin', 'torino'], ['copenhagen', 'kobenhavn', 'kbenhavn'], ['munich', 'munchen'], ['vienna', 'wien'], ['seville', 'sevilla'], ['cologne', 'koln'], ['brussels', 'bruxelles', 'brussel'], ['antwerp', 'antwerpen'], ['geneva', 'geneve'], ['prague', 'praha'], ['gothenburg', 'goteborg'], ['palma', 'palmademallorca', 'mallorca']];
const siteOf = async (env, name, city, cc) => {
  city = String(city || '').split(/\s*[/,(]/)[0].replace(/^(greater|city of|comune di|municipality of)\s+/i, '').replace(/\s+(kommune|municipality)$/i, '');
  const w = flat(name).replace(/\s*[|/(–•].*$/, '').replace(/&/g, ' and ').replace(/['’`.]/g, '').split(/[^a-z0-9]+/).filter(Boolean); if (!w.length || !city || w.join('').length < 3) return null;
  const a = w.join(''), h = w.join('-'), c = flat(city).replace(/[^a-z]/g, ''), tl = { gb: ['co.uk', 'com'], us: ['com'], dk: ['dk', 'com'], es: ['com', 'es', 'cat'], fr: ['fr', 'com'], it: ['it', 'com'], de: ['de', 'com'], se: ['se', 'com'], no: ['no', 'com'], pt: ['pt', 'com'], nl: ['nl', 'com'] }[cc] || ['com', ...(/^[a-z]{2}$/.test(cc) ? [cc] : [])];
  const H = [...new Set([...tl.map(t => a + '.' + t), ...tl.map(t => 'restaurant' + a + '.' + t), ...(h !== a ? tl.map(t => h + '.' + t) : []), a + c + '.com', a + 'restaurant.com', a + 'bar.com', ...tl.slice(0, 1).map(t => 'www.' + a + '.' + t)])].slice(0, 12);
  const R = await Promise.all(H.map(x => page(env, 'https://' + x + '/', 5000).catch(() => null))), ok = R.find(p => { if (!p) return false; const f = flat(p.t), ti0 = flat((p.t.match(/<title[^>]*>([^<]*)/i) || [])[1] + ' ' + ((p.t.match(/og:(?:title|site_name)["'][^>]*content=["']([^"']+)/i) || [])[1] || '')).replace(/[^a-z0-9]/g, ''); const z = f.replace(/[^a-z]/g, ''); return ti0.includes(a) && (TOWN.find(x => x.includes(c)) || [c]).some(y => z.includes(y)) && /menu|restaur|reserv|book|bar|caf|food|wine|vin|carta|spise|kitchen|cocina|cuisine/.test(f) && !/domain (is )?for sale|buy this domain/.test(f); });
  if (!ok) return null; const x = await picSite(env, ok); return { site: ok.u.origin, ...(x ? cred(ok, x) : {}) }; };
// Which booking system a restaurant uses, read from its own website
const BOOKS = [
  ['sevenrooms', /sevenrooms\.com\/(?:[a-z]{2}\/)?(?:reservations|explore|landing)\/([\w-]+)/i], ['sevenrooms', /venueId["']?\s*[:=]\s*["']([\w-]+)["'][\s\S]{0,400}sevenrooms|sevenrooms[\s\S]{0,900}?venueId["']?\s*[:=]\s*["']([\w-]+)["']/i],
  ['zenchef', /zenchef\.com\/[^"'\s<>]*?[?&;]rid=(\d+)/i], ['zenchef', /data-restaurant=["'](\d{5,7})["']/i], ['formitable', /formitable\.com\/[^"'\s<>]*?\/([0-9a-f]{8})\b/i], ['formitable', /data-restaurant=["']([0-9a-f]{8})["']/i],
  ['dinnerbooking', /dinnerbooking\.com\/[^"'\s<>]*?\/(\d{2,6})\b/i], ['easytable', /(?:easytable\.com|easytablebooking\.com)\/[^"'\s<>]*?[?&;]id=(\w+)/i], ['superb', /(https?:\/\/[^"'\s<>]*superb(?:experience|\.community)[^"'\s<>]*)/i],
  ['covermanager', /covermanager\.com\/(?:reserve|reservation)\/module_restaurant\/([\w-]+)/i], ['resdiary', /resdiary\.com\/(?:widget|restaurant|w)\/(?:Standard\/)?([\w-]+)/i], ['tock', /exploretock\.com\/([\w-]+)/i], ['resy', /resy\.com\/cities\/([\w-]+\/(?:venues\/)?[\w-]+)/i],
  ...[['bokabord', '(?:app|beta)\\.(?:waiteraid\\.com|bokabord\\.se)\\/(?:reservation|booking-widget)\\/?\\?[^"\'\\s<>]*?hash=[0-9a-f]{20,}'], ['elyra', 'widget\\.elyrasystems\\.com\\/(?!assets|embed)[\\w-]+'], ['gastroplanner', 'booking\\.gastroplanner\\.no\\/[\\w-]+'], ['myrestoo', '[\\w-]+\\.myrestoo\\.net[^"\'\\s<>]*'], ['plateform', '[\\w-]+\\.plateform\\.app[^"\'\\s<>]*'], ['tebi', 'live\\.tebi\\.co\\/ecom\\/reservations\\/\\w+'], ['dish', 'reservation\\.dish\\.co\\/widget\\/[\\w-]+'], ['tableonline', 'tableonline\\.fi\\/instabook\\/bookings\\/\\w+'], ['quire', 'book\\.quireserve\\.com\\/book\\/restaurant\\/\\d+'], ['ihost', 'i-host\\.gr\\/reservations\\/new\\?[^"\'\\s<>]*restaurant=\\d+'], ['bistrochat', 'book\\.bistrochat\\.com\\/[\\w-]+'], ['aleno', 'mytools\\.aleno\\.me\\/reservations\\/[^"\'\\s<>]+'], ['gastronaut', 'reservation\\.gastronaut\\.ai\\/[\\w-]+']].map(([p, x]) => [p, new RegExp('(https?:\\/\\/(?:[\\w-]+\\.)*' + x + ')', 'i')]),
  ['opentable', /opentable\.[a-z.]+\/(?:r\/|restref\/client\/?\?[^"']*?rid=|widget\/reservation\/[^"']*?rid=)([\w-]+)/i], ['thefork', /(?:thefork|lafourchette|eltenedor)\.[a-z.]+\/([^"'\s<>]+)/i], ['tablein', /tablein\.com\/([^"'\s<>]+)/i], ['quandoo', /quandoo\.[a-z.]+\/([^"'\s<>]+)/i], ['guestplan', /guestplan\.com\/([^"'\s<>]*)/i], ['guestonline', /guestonline\.[a-z]+\/([^"'\s<>]+)/i], ['designmynight', /designmynight\.com\/([^"'\s<>]+)/i], ['tablecheck', /tablecheck\.com\/(?:[a-z]{2}\/)?(?:shops\/)?([\w-]{3,})/i], ['bookatable', /bookatable\.[a-z.]+\/([^"'\s<>]+)/i], ['resos', /resos\.com\/([^"'\s<>]+)/i], ['octotable', /octotable\.com\/([^"'\s<>]+)/i], ['overfull', /overfull\.[a-z]+\/([^"'\s<>]+)/i], ['tableo', /tableo\.com\/([^"'\s<>]+)/i], ['mozrest', /mozrest\.com\/([^"'\s<>]+)/i], ['tablepath', /tablepath\.com\/([^"'\s<>]+)/i], ['collins', /collinsbookings\.com\/([^"'\s<>]+)/i]];
const BOOKW = /reserv|r[ée]serv|prenot|book|boka|bokning|bestil|bestel|varaa|buch(en|ung)|bord\b|table|mesa|taula|tisch/i, BOOKT = /book (a |your |now|online)|\breservations?\b|\breserve\b|r[ée]server|prenota|reservar|reservas?\b|bestil bord|bestill bord|boka bord|bordsbokning|bordbooking|reservieren|reservierung|varaa p/i;
// Free open models, best first. Cloudflare retires a model now and then, so the next one takes over by itself
const OPEN_MODELS = ['@cf/google/gemma-4-26b-a4b-it', '@cf/zai-org/glm-4.7-flash', '@cf/openai/gpt-oss-20b']; let openAt = 0;
// Free open models with far larger daily room than Cloudflare's own. Each is used only if its key is set as a secret, and the next one takes over when a day's room is spent
const FREEAI = [['CEREBRAS_KEY', 'https://api.cerebras.ai/v1/chat/completions', 'gpt-oss-120b'], ['GROQ_KEY', 'https://api.groq.com/openai/v1/chat/completions', 'openai/gpt-oss-120b']], freeOut = {};
let aiK = null, aiT = 0; const aiKeys = async env => { if (!aiK || Date.now() - aiT > 6e4) { aiK = await at1(env, 'owner').aiGet().catch(() => ({})); aiT = Date.now(); } return aiK; };
const freeTry = async (u, key, model, m) => { const r = await fetch(u, { method: 'POST', headers: { authorization: 'Bearer ' + key, 'content-type': 'application/json' }, body: JSON.stringify({ model, messages: m, max_tokens: 400, temperature: 0, ...(/gpt-oss/.test(model) ? { reasoning_effort: 'low' } : {}) }), signal: AbortSignal.timeout(25000) }); return r.ok ? { t: (await r.json()).choices?.[0]?.message?.content } : { s: r.status, w: +r.headers.get('retry-after') || 0 }; };
// Each model has its own room per minute, so they take turns. A full one rests as long as it asks for, and a short rest is waited out
const FREEM = { GROQ_KEY: ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b'] };
const freeAsk = async (K, env, m) => { for (let go = 0; go < 4; go++) { let soon = 1 / 0; for (const [k, u, model] of FREEAI) { const key = env[k] || K[k]; if (!key) continue; const L = [...new Set([env[k.replace('KEY', 'MODEL')] || K[k + ':m'] || model, ...(FREEM[k] || [])])]; for (const x of L) { const id = k + x; if (freeOut[id] > Date.now()) { soon = Math.min(soon, freeOut[id]); continue; } try { const r = await freeTry(u, key, x, m); if (r.t) return r.t; freeWhy = x.split('/').pop() + ' ' + r.s + ' ' + r.w; freeOut[id] = Date.now() + (r.s === 429 ? Math.min(6e5, (r.w || 20) * 1000 + 300) : r.s ? 6e5 : 5000); } catch { freeOut[id] = Date.now() + 3e4; } soon = Math.min(soon, freeOut[id]); } } const ms = soon - Date.now(); if (!(ms < 15000)) return ''; await new Promise(r => setTimeout(r, Math.max(200, ms) + Math.random() * 900)); } return ''; };
let freeWhy = ''; const openAsk = async (env, m, use = {}) => { const t0 = await freeAsk(await aiKeys(env), env, m); if (t0) { use.n = 0; return t0; }
  const L = env.OPEN_MODEL ? [env.OPEN_MODEL, ...OPEN_MODELS] : OPEN_MODELS; let err; for (let i = openAt; i < L.length; i++) try { const r = await env.AI.run(L[i], { messages: m, max_tokens: 900, temperature: 0, chat_template_kwargs: { enable_thinking: false } }), t = r.response ?? r.choices?.[0]?.message?.content; openAt = i; const [a, b] = [[9091, 27273], [5500, 36400], [18182, 27273]][OPEN_MODELS.indexOf(L[i])] || [2e4, 6e4]; use.n = r.usage ? (r.usage.prompt_tokens * a + r.usage.completion_tokens * b) / 1e6 : 25; return typeof t === 'object' && t ? JSON.stringify(t) : t || JSON.stringify(r).slice(0, 300); } catch (e) { err = e; if (!/5028|5007|deprecat|no such model|not found/i.test(e.message)) throw new Error(freeWhy + ' / ' + e.message); } throw err; };
const bookIn = t => { const x = t.replace(/\\\//g, '/').replace(/&(quot|#0?34);/g, '"').replace(/&(amp|#0?38);/g, '&').replace(/%2F/gi, '/'); for (const [p, re] of BOOKS) { const m = x.match(re); if (m) { const i = m.index, a = x.lastIndexOf('http', i + 8), u = a >= 0 && i - a < 200 ? x.slice(a).match(/^https?:\/\/[^"'\s<>\\)]+/)?.[0] : ''; return { p, id: cut(m[1] || m[2], 300), u: /\.(js|css|png|svg)(\?|$)/.test(u || '') || !(u || '').includes(m[0].slice(0, 12)) ? '' : cut(u.replace(/^http:/, 'https:'), 500) }; } } const v = /sevenrooms\.com/i.test(x) && x.match(/(?:venue_?id|venue|data-venue(?:-id)?)["']?\s*[:=]\s*["']([a-z][\w-]{2,60})["']/i)?.[1]; return v ? { p: 'sevenrooms', id: v, u: '' } : null; };
// A group's website lists every restaurant it owns. All their numbers are kept, and the one with the right name is used later
const idsIn = (t, p) => { const x = t.replace(/\\\//g, '/').replace(/%2F/gi, '/'), S = new Set; for (const m of p === 'sevenrooms' ? x.matchAll(/sevenrooms\.com\/(?:[a-z]{2}\/)?(?:reservations|explore|landing)\/([\w-]+)/gi) : x.matchAll(/zenchef\.com\/[^"'\s<>]*?[?&;]rid=(\d+)/gi)) S.add(m[1].toLowerCase()); return [...S].slice(0, 60); };
const CITYID = /(london|paris|madrid|berlin|hamburg|munich|munchen|milano?|roma|barcelona|lille|marseille|bordeaux|monaco|dubai|ibiza|newyork|nyc|miami|vegas|copenhagen|lyon|brussels|amsterdam|stockholm|oslo|lisbo[an]|singapore|hongkong|tokyo|riyadh|doha|edinburgh|manchester|birmingham|bristol|bath|dublin|mallorca|marbella)/;
const mine = (b, name, city) => { if (b.self || b.p !== 'sevenrooms' && b.p !== 'zenchef') return b; const I = b.ids?.length ? b.ids : [String(b.id).toLowerCase()], z = s => flat(s).replace(/[^a-z0-9]/g, ''), n = z(name), k = z(flat(name).replace(/\b(the|restaurant|ristorante|trattoria|bar|cafe|bistro)\b/g, '')), c = z(city), H = I.filter(i => { const j = i.replace(/[^a-z0-9]/g, ''); return k.length > 2 && j.includes(k) || j.length > 3 && n.includes(j); }), at = i => { const m = i.replace(/[^a-z0-9]/g, '').replace(k.length > 2 ? k : '\n', '').match(CITYID)?.[0]; return !m || !c || c.includes(m) || TOWN.some(T => T.some(t => m.startsWith(t)) && T.some(t => c.includes(t))); };
  if (I.length < 2) return at(I[0]) ? b : { p: 'own', id: '' };
  const one = H.length === 1 ? H[0] : H.find(i => [n, k, n + c, k + c].includes(i.replace(/[^a-z0-9]/g, ''))); return one && at(one) ? { ...b, id: one, u: '' } : { p: 'own', id: '' }; };
const NOB = /blog|news|event|gift|career|privacy|terms|legal|policy|voucher|shop\b|collections/i;
const bookOf = async (env, site) => { const self = bookIn(site); if (self) return { ...self, u: self.u || site, ...(FREE[self.p] ? { ids: [String(self.id)], self: 1 } : {}) }; const p = await page(env, site, 7000, 3e6); if (!p) return { p: '', k: 'unread' }; const all = (b, t) => b && FREE[b.p] ? { ...b, ids: idsIn(t, b.p) } : b; let b = all(bookIn(p.t), p.t); if (b) return b; const S = new Set, X = new Set, OKP = new Set;
  for (const m of p.t.matchAll(/<a\b[^>]*?href=["']([^"'#]+)["'][^>]*>([\s\S]{0,120}?)<\/a>/gi)) { if (!BOOKW.test(m[1] + ' ' + m[2].replace(/<[^>]*>/g, ''))) continue; try { const u = new URL(m[1].replace(/&amp;/g, '&'), p.u.href); if (!/^https?:$/.test(u.protocol)) continue; if (host2(u.hostname) === host2(p.u.hostname)) S.add(u.href.replace(/^http:/, 'https:')); else X.add(u.href); } catch {} }
  for (const h of [...S].filter(h => h !== p.u.href).slice(0, 4)) { const y = await page(env, h, 5000, 3e6).catch(() => null); if (y) OKP.add(h); b = y && all(bookIn(y.t), y.t); if (b) return b; }
  const o = [...X].find(h => /^https?:\/\/[^/]+\.[a-z]{2,}(\/|$)/i.test(h) && !NOB.test(h) && !/facebook|instagram|google|tripadvisor|booking\.com|linktr\.ee|book-?of-?ra|casino/.test(h)); if (o) return { p: 'other', id: cut(o, 300) };
  // Their own booking form, or a button that only a browser can open. A page is only called without booking when it can be read and never mentions it
  const own = [...OKP].find(h => h !== p.u.href && !NOB.test(h) && /reserv|r%C3%A9serv|prenot|book(?!s|let)|boka|bestil|varaa|buch|bord|table/i.test(new URL(h).pathname)); if (own) return { p: 'own', id: cut(own, 300) };
  const tx = p.t.replace(/<style[\s\S]*?<\/style>/gi, ''); if (BOOKT.test(tx)) return { p: 'own', id: p.u.href };
  return { p: '', k: (p.t.match(/<a\b/gi) || []).length < 4 ? 'unread' : 'none' }; };
const coverKey = (n, c) => 'cover|' + flat(n).replace(/[^a-z0-9]+/g, ' ').trim() + '|' + flat(c).replace(/[^a-z0-9]+/g, ' ').trim();
const imgs = async (env, q) => {
  const n = Math.min(5, Math.max(1, +q.n || 1)), out = []; let pid = /^[\w-]{10,300}$/.test(q.pid || '') ? q.pid : null;
  if (!q.g && /^https:\/\//.test(q.site || '')) { const o = await at1(env, 'site7|' + cut(q.site, 600)).link(cut(q.site, 600), cut(q.name || q.q, 120)); if (o) out.push(o); }
  let site; if (!q.g && !q.site && q.name && q.city) { const o = await at1(env, 'guess2|' + flat(q.name) + '|' + flat(q.city)).guess(cut(q.name, 120), cut(q.city, 80), cut(q.cc, 2)); if (o) { site = o.site; if (o.url) out.push({ url: o.url, s: o.s, by: o.by, at: o.at, ...(o.alt ? { alt: o.alt } : {}) }); } }
  if (out.length < n && env.GOOGLE_PLACES_KEY && q.q) try {
    const lat = +q.lat, lon = +q.lon;
    if (!pid) pid = (await gp(env, 'places:searchText', 'places.id', { textQuery: cut(q.q, 200), pageSize: 1, ...(q.lat && Number.isFinite(lat) && Number.isFinite(lon) ? { locationBias: { circle: { center: { latitude: lat, longitude: lon }, radius: 300 } } } : {}) })).places?.[0]?.id || null;
    const P = pid ? (await gp(env, 'places/' + pid, 'id,photos')).photos || [] : [];
    for (const p of P.slice(0, Math.min(+env.PHOTO_EACH || 1, n - out.length))) { if (!await at1(env, 'gphotos|' + new Date(Date.now() - 288e5).toISOString().slice(0, 7)).spend(+env.PHOTO_CAP || 950)) break; const j = await gp(env, p.name + '/media?maxWidthPx=640&skipHttpRedirect=true'), a = p.authorAttributions?.[0]; if (/^https:/.test(j.photoUri || '')) out.push({ url: j.photoUri, g: 1, by: cut(a?.displayName, 60), at: /^(https:)?\/\//.test(a?.uri || '') ? a.uri.replace(/^\/\//, 'https://') : '' }); }
  } catch (e) { console.log('photo', e.message); }
  if (!out.length && q.name && q.o) { const k = coverKey(q.name, q.city); if (await at1(env, k).hasCover()) out.push({ url: q.o + '/api/cover?k=' + encodeURIComponent(k.slice(6)), s: 3, by: 'Guest photo', at: '' }); }
  return { pid, l: out, ...(site ? { site } : {}) };
};
// A shared Google Maps list, read fresh each time. Google has not documented the format, so this can break if they change it
// The same place can come with a signed or an unsigned number, so both become unsigned
const cidN = c => { try { return String(c || '').split(':').map(x => BigInt.asUintN(64, BigInt(x))).join(':'); } catch { return ''; } };
const listOf = async (env, q) => {
  const b = env.LIST_BASE || 'https://www.google.com', idIn = t => decodeURIComponent(t).match(/(?:!2s|placelists\/list\/)(?:l_)?([\w-]{20,60})/)?.[1]; let id = /^[\w-]{20,60}$/.test(q.id || '') ? q.id : null, at = q.url || '';
  if (!id) id = idIn(at);
  for (let i = 0; !id && i < 5; i++) {
    let v; try { v = new URL(at); } catch { break; } if (v.protocol !== 'https:' || !/^(maps\.app\.goo\.gl|goo\.gl|(www\.|maps\.|consent\.)?google\.[a-z.]{2,6})$/.test(v.hostname)) break;
    const r = await fetch(env.LIST_BASE ? env.LIST_BASE + v.pathname : v, { redirect: 'manual' }), l = r.headers.get('location'); if (!l) break; at = new URL(l, v).href; id = idIn(at);
  }
  if (!id) throw new Error('That is not a link to a shared Google Maps list');
  let why = ''; const read = async n => { const r = await fetch(`${b}/maps/preview/entitylist/getlist?authuser=0&hl=en&gl=dk&pb=!1m4!1s${id}!2e1!3m1!1e1!2e2!3e2!4i${n}!16b1`, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; Cerino/1.0; +https://github.com/madsreuther99-droid/cerino)', accept: '*/*', 'accept-language': 'en' } }); const t = await r.text(); if (r.ok) try { return JSON.parse(t.replace(/^\)\]\}'/, ''))[0]; } catch {} why = `${r.status} ${new URL(r.url || b).hostname} ${(r.headers.get('content-type') || '').split(';')[0]} ${(t.match(/<title>([^<]{0,60})/i) || [])[1] || t.length}`; return null; };
  let d = await read(500); if (!Array.isArray(d)) throw Object.assign(new Error('Google turned the server away (' + why.slice(0, 3) + '). Get the list as a file instead.'), { list: id });
  const total = Number.isFinite(d[12]) ? d[12] : (d[8] || []).length; let L = d[8] || [];
  for (let i = 0; i < 4 && L.length < total; i++) { const e = await read(Math.min(12000, total + 1)); if (Array.isArray(e?.[8]) && e[8].length > L.length) L = e[8]; else await new Promise(f => setTimeout(f, 400 * (i + 1))); }
  const N = (v, m) => Number.isFinite(v) && Math.abs(v) <= m ? v : null;
  return { id, title: cut(d[4] || 'Google Maps list', 80), total, l: L.map(p => { const i = p?.[1] || [], a = typeof i[4] === 'string' ? cut(i[4], 200) : ''; return { name: cut(p?.[2], 120), address: a, city: cityOf(a), lat: N(i[5]?.[2], 90), lon: N(i[5]?.[3], 180), cid: Array.isArray(i[6]) ? cidN(i[6].join(':')) : '', ...(typeof p?.[3] === 'string' && p[3] ? { note: cut(p[3], 300) } : {}) }; }).filter(p => p.name) };
};
const cityOf = a => { const p = a.split(',').map(x => x.trim()).filter(Boolean); if (p.length < 2) return ''; let i = p.length - 1; if (!/\d/.test(p[i])) i--; for (; i >= 0; i--) { const c = p[i].replace(/\b[A-Z]{1,2}\d[\dA-Z]?\s*\d[A-Z]{2}\b/, '').replace(/\b[A-Z]{2}\b(?=\s*\d)/, '').replace(/[\d-]{3,}/g, '').replace(/\s[ØVNSK]{1,2}$/, '').replace(/\s+/g, ' ').trim(); if (c.length > 2 && !/^\d/.test(c)) return cut(c, 60); } return cut(p.at(-1), 60); };
const ask = (env, b) => fetch((env.AI_BASE || 'https://api.anthropic.com') + '/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' }, body: JSON.stringify({ model: env.AI_MODEL || 'claude-haiku-5-5', max_tokens: 8000, ...b }) });
// The chef lookout. One lookout per chef, however many follow. It looks once a week and only writes when a source says the chef has a new kitchen
export class Chef extends DurableObject {
  async start(o, topic) { await this.ctx.storage.put('f:' + topic, 1); if (await this.ctx.storage.get('o')) return 'watching'; await this.ctx.storage.put('o', o); await this.ctx.storage.setAlarm(Date.now() + (+this.env.CHEF_FAST || 7 * DAY)); return 'watching'; }
  async stop(topic) { await this.ctx.storage.delete('f:' + topic); if (!(await this.ctx.storage.list({ prefix: 'f:', limit: 1 })).size) { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); } return 'off'; }
  // Followers are told in rounds of 40, so a chef with a million followers works like one with ten
  async round(o) { const l = [...(await this.ctx.storage.list({ prefix: 'f:', limit: 41, ...(o.after ? { startAfter: o.after } : {}) })).keys()], now = l.slice(0, 40); await Promise.all(now.map(k => tell(this.env, k.slice(2), o.msg).catch(() => {}))); if (l.length > 40) o.after = now.at(-1); else { delete o.msg; delete o.after; } await this.ctx.storage.put('o', o); await this.ctx.storage.setAlarm(Date.now() + (o.msg ? 500 : 7 * DAY)); }
  async alarm() {
    const o = await this.ctx.storage.get('o'); if (!o) return; if (o.msg) return this.round(o); if (this.env.CHEF_FAST) o.fast = (o.fast || 0) + 1;
    try {
      const r = await ask(this.env, { max_tokens: 2000, tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 4 }], messages: [{ role: 'user', content: `Search the web. Where does the chef ${o.name} work now?${o.place ? ` Last known at ${o.place}${o.city ? ', ' + o.city : ''}.` : ''} Only answer with a source from the press, a guide or the restaurant itself. Never guess. Reply with JSON only: {"found":bool,"place":str,"city":str,"left":true only if a source says they left the last known place,"src":"https link"}` }] }), j = await r.json();
      const t = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join(''), x = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)), a = cut(x.place, 80), l = v => (v || '').toLowerCase();
      if (x.found && a && /^https:\/\//.test(x.src || '')) { const same = !o.place || l(o.place).includes(l(a)) || l(a).includes(l(o.place)); if (!same && x.left) { o.msg = { title: `${o.name} has moved`, body: `From ${o.place} to ${a}${x.city ? ' in ' + cut(x.city, 40) : ''}`, url: x.src }; o.place = a; o.city = cut(x.city, 40); } else if (!o.place) { o.place = a; o.city = cut(x.city, 40); } }
    } catch (e) { console.log('chef', e.message); }
    if (o.msg) return this.round(o); await this.ctx.storage.put('o', o); if (!(o.fast >= 1)) await this.ctx.storage.setAlarm(Date.now() + 7 * DAY);
  }
}
// A profile. Read with the code, changed only with the secret from the phone that made it
const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
export class Profile extends DurableObject {
  async count() { return (await this.ctx.storage.get('n')) || 0; }
  async read() { const p = await this.ctx.storage.get('p'); return p ? { ...p, followers: await this.count() } : null; }
  // The first time a code is used it is locked to the secret
  async own(sec) { if (!sec || sec.length < 32) return false; const s = await this.ctx.storage.get('s'); if (!s) { await this.ctx.storage.put('s', sec); return true; } return s === sec; }
  async write(sec, p) { if (!(await this.own(sec))) return null; const was = await this.ctx.storage.get('p'); if (was?.ok && was.name === p.name && was.role === p.role && was.work === p.work) p.ok = 1; /* a new name, role or workplace needs a new check */ await this.ctx.storage.put('p', p); return this.read(); }
  async verify() { const p = await this.ctx.storage.get('p'); if (!p) return null; await this.ctx.storage.put('p', { ...p, ok: 1 }); return this.read(); }
  async wipe(sec) { if (!(await this.own(sec))) return false; await this.ctx.storage.delete('p'); return true; }
  async follow(id, x) {
    if (!(await this.ctx.storage.get('p'))) return null;
    const had = await this.ctx.storage.get('f:' + id); await this.ctx.storage.put('f:' + id, x);
    if (!had) await this.ctx.storage.put('n', (await this.count()) + 1); return this.read();
  }
  async unfollow(id) { if (await this.ctx.storage.delete('f:' + id)) await this.ctx.storage.put('n', Math.max(0, (await this.count()) - 1)); return this.read(); }
  async followers(sec) { if (!(await this.own(sec))) return null; const l = [...(await this.ctx.storage.list({ prefix: 'f:', limit: 500 })).values()]; return { n: await this.count(), l: l.sort((a, b) => b.at - a.at).slice(0, 100) }; }
}
// Top tastebuds. Only people who turned it on themselves
export class Directory extends DurableObject {
  constructor(c, e) { super(c, e); c.storage.sql.exec('CREATE TABLE IF NOT EXISTS t(code TEXT PRIMARY KEY, n INTEGER, j TEXT); CREATE TABLE IF NOT EXISTS b(code TEXT PRIMARY KEY)'); }
  set(code, p) {
    const q = this.ctx.storage.sql;
    if (!p?.pub || !p.places.length && !p.role || q.exec('SELECT 1 FROM b WHERE code=?', code).toArray().length) { q.exec('DELETE FROM t WHERE code=?', code); return; }
    const c = {}; for (const x of p.places) if (x.city) c[x.city] = (c[x.city] || 0) + 1;
    const j = { code, name: p.name, role: p.role || '', work: p.work || '', ok: p.ok || 0, count: p.places.length, cities: Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 6), show: p.places.slice(0, 3).map(x => ({ name: x.name, city: x.city, cuisine: x.cuisine })) };
    q.exec('INSERT OR REPLACE INTO t VALUES(?,?,?)', code, p.followers || 0, JSON.stringify(j));
  }
  // Made once, by itself, so there is nothing to set up for messages
  async keys() { let k = await this.ctx.storage.get('vapid'); if (!k) { const p = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']); k = { pub: b64(await crypto.subtle.exportKey('raw', p.publicKey)), jwk: await crypto.subtle.exportKey('jwk', p.privateKey) }; await this.ctx.storage.put('vapid', k); } return k; }
  top() { return this.ctx.storage.sql.exec('SELECT n,j FROM t ORDER BY n DESC LIMIT 100').toArray().map(x => ({ ...JSON.parse(x.j), followers: x.n })); }
  block(code) { this.ctx.storage.sql.exec('INSERT OR IGNORE INTO b VALUES(?)', code); this.ctx.storage.sql.exec('DELETE FROM t WHERE code=?', code); }
}
const ROLE = ['Chef', 'Sommelier', 'Waiter', 'Bartender', 'Restaurant manager', 'Restaurant owner', 'Critic', 'Creator'];
const place = p => ({ name: cut(p.name, 90), city: cut(p.city, 80), address: cut(p.address, 160), cuisine: cut(p.cuisine, 40), tz: cut(p.tz, 40), url: cut(p.url, 600), phone: cut(p.phone, 40), booking: cut(p.booking, 600),
  lat: Number.isFinite(p.lat) ? p.lat : null, lon: Number.isFinite(p.lon) ? p.lon : null, face: Number.isFinite(p.face) ? p.face : null, flo: Number.isFinite(p.flo) ? p.flo : 4, wid: Number.isFinite(p.wid) ? p.wid : 18, outdoor: !!p.outdoor });

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url), q = Object.fromEntries(u.searchParams), at = u.pathname.replace('/api/', '');
    // The owner can give Cerino its Google key from inside the app. It is kept on the server and never sent out again
    if (u.pathname.startsWith('/api/') && !(env.GOOGLE_PLACES_KEY && env.SERPAPI_KEY)) { if (!CONF || Date.now() - CONF.at > 6e4) CONF = { at: Date.now(), k: await at1(env, 'owner').ownKeys().catch(() => ({})) }; if (CONF.k.g && !env.GOOGLE_PLACES_KEY) env = { ...env, GOOGLE_PLACES_KEY: CONF.k.g }; if (CONF.k.s && !env.SERPAPI_KEY) env = { ...env, SERPAPI_KEY: CONF.k.s, SERP_MINE: '1' }; }
    if (!u.pathname.startsWith('/api/')) { if (env.ASSETS) return env.ASSETS.fetch(req); // without its own files the server shows the GitHub Pages copy
      const r = await fetch((env.SITE || 'https://madsreuther99-droid.github.io/cerino') + u.pathname, { method: req.method === 'HEAD' ? 'HEAD' : 'GET', cf: { cacheTtl: 60 } }), h = new Headers(r.headers); h.delete('set-cookie'); if (u.pathname === '/sw.js') h.set('cache-control', 'no-cache'); return new Response(r.body, { status: r.status, headers: h }); }
    if (+req.headers.get('content-length') > (at === 'move' || at === 'shelf' || at === 'me' ? 6e6 : 900000)) return J({ error: 'Too large' }, 413);
    try {
      if (at.startsWith('google/')) return await google(req, env, u, at);
      const dir = env.DIRECTORY.get(env.DIRECTORY.idFromName('top')), prof = c => env.PROFILE.get(env.PROFILE.idFromName(c));
      if (req.method !== 'GET' && env.LIMIT && !env.CHEF_FAST && !(await env.LIMIT.limit({ key: req.headers.get('cf-connecting-ip') || 'x' })).success) return J({ error: 'Too many tries. Wait a minute.' }, 429);
      if (at === 'top') return J({ l: await dir.top() });
      if (at === 'list' && q.n && /^[\w-]{20,60}$/.test(q.id || '')) return J({ n: (await at1(env, 'shelf|' + q.id).rawShelf())?.l.length || 0 });
      if (at === 'list') { if (env.LIMIT && !(await env.LIMIT.limit({ key: 'l' + (req.headers.get('cf-connecting-ip') || 'x') })).success) return J({ error: 'Too many tries. Wait a minute.' }, 429); 
        try { const r = await listOf(env, q); ctx.waitUntil(at1(env, 'shelf|' + r.id).shelve(r).catch(() => {})); return J(r); } catch (e) { const id = e.list || (/^[\w-]{20,60}$/.test(q.id || '') ? q.id : ''), k = id && await at1(env, 'shelf|' + id).shelf(); if (k) return J({ ...k, kept: k.at }); throw e; } }
      if (at === 'shelf' && req.method === 'POST') { const b = await req.json(); if (!/^[\w-]{20,60}$/.test(b.id || '') || !Array.isArray(b.l) || !b.l.length || b.l.length > 12000) return J({ error: 'Invalid' }, 400); const N = (v, m) => Number.isFinite(v) && Math.abs(v) <= m ? v : null;
        const ok = await at1(env, 'shelf|' + b.id).shelve({ id: b.id, title: cut(b.title, 80) || 'Google Maps list', total: b.l.length, l: b.l.map(p => ({ name: cut(p?.name, 120), address: cut(p?.address, 200), city: cut(p?.city, 60), lat: N(p?.lat, 90), lon: N(p?.lon, 180), cid: /^[\d:-]{3,60}$/.test(p?.cid || '') ? cidN(p.cid) : '', ...(p?.ap === 1 || p?.ap === 2 ? { ap: p.ap } : {}), ...(/^https:\/\/[^\s"<>]{4,300}$/.test(p?.web || '') ? { web: p.web } : {}) })).filter(p => p.name) }); return ok ? J({ ok: 1 }) : J({ error: 'That is not the same list' }, 409); }
      if (at === 'cover' && req.method === 'GET') { const b = await at1(env, 'cover|' + cut(q.k, 250)).getCover(); return b ? new Response(b, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=86400', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'" } }) : new Response(null, { status: 404 }); }
      if (at === 'cover' && req.method === 'POST') { const name = cut(q.name, 120), city = cut(q.city, 80), by = req.headers.get('x-secret') || ''; if (!name.trim() || !city.trim() || !/^[\w-]{16,60}$/.test(by)) return J({ error: 'Invalid' }, 400); const b = new Uint8Array(await req.arrayBuffer()); if (b.length < 2000 || b.length > 120000 || b[0] !== 255 || b[1] !== 216) return J({ error: 'That is not a small JPEG' }, 400);
        const k = coverKey(name, city); return await at1(env, k).cover(b, by) ? J({ url: u.origin + '/api/cover?k=' + encodeURIComponent(k.slice(6)) }) : J({ error: 'This place already has a shared cover' }, 409); }
      if (at === 'cover/report' && req.method === 'POST') { const h = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('r' + (req.headers.get('cf-connecting-ip') || 'x')))).slice(0, 16); await at1(env, 'cover|' + cut(q.k, 250)).report(h); return J({ ok: 1 }); }
      if (at === 'shift') { if (!await fromRepo(env, req)) return J({ error: 'Only this project itself' }, 401); const F = at1(env, 'filler'); if (req.method === 'GET') return J(await F.shift(Math.min(6, +q.n || 3))); const b = await req.json(), t = JSON.stringify(b.v || null); if (typeof b.web !== 'string' || b.web.length > 400 || t.length > 9000) return J({ error: 'Invalid' }, 400); await F.shiftIn(b.web, b.v && typeof b.v === 'object' && !Array.isArray(b.v) ? b.v : null, !!b.no); return J({ ok: 1 }); }
      // What the restaurants' own sites say. The phone sends its sites, gets what is known, and the rest is read quietly
      if (at === 'facts') { const F = at1(env, 'filler'); if (req.method === 'GET') return J(q.web ? await F.line([cut(q.web, 300)]).catch(e => ({ error: String(e?.stack || e).slice(0, 500) })) : await F.feedState()); const s = sidOf(req); if (!s || !(await acc(env, s).read())?.who) return J({ error: 'Continue with Google' }, 401); const b = await req.json(); if (!Array.isArray(b.l) || b.l.length > 400 || !env.AI) return J({ error: 'Invalid' }, 400); return J(await F.line([...new Set(b.l.filter(x => typeof x === 'string' && x.length < 400 && /^https:\/\/[^/]+\.[a-z]{2,}(\/|$)/i.test(x)))])); }
      // The skyline around each place, so the phone knows when the sun reaches the street outside
      if (at === 'sun') { const b = req.method === 'POST' ? await req.json() : { l: [[+q.lat, +q.lon]] }; if (!Array.isArray(b.l) || b.l.length > 40) return J({ error: 'Invalid' }, 400); const G = new Map, out = b.l.map(() => null); b.l.forEach((x, i) => { if (!(Math.abs(x?.[0]) <= 84) || !(Math.abs(x?.[1]) <= 180)) return; const k = tileAt(x[0], x[1]).map(Math.floor).join('/'); G.get(k)?.push(i) || G.set(k, [i]); }); const url = await tilesUrl(); await Promise.all([...G].slice(0, 12).map(async ([k, I]) => { const r = await at1(env, 'sun|' + k).skyline(k, I.map(i => [b.l[i][0], b.l[i][1]]), url).catch(() => null); I.forEach((i, n) => { out[i] = r?.[n] ?? null; }); })); if (out.every(x => x === null) && out.length) return J({ error: 'Busy' }, 503); return J({ l: out }); }
      if (at === 'where' && req.method === 'POST') { const b = await req.json(); if (!Array.isArray(b.l) || b.l.length > 6000) return J({ error: 'Invalid' }, 400); return J({ l: b.l.map(x => Number.isFinite(x?.[0]) && Number.isFinite(x?.[1]) ? [...(town(x[0], x[1]) || ['', '']), area(x[0], x[1])] : null) }); }
      if (at === 'imgs' && req.method === 'POST') { const b = await req.json(); if (!Array.isArray(b.l) || b.l.length > 20) return J({ error: 'Invalid' }, 400); return J({ l: await Promise.all(b.l.map(async x => { try { const r = await imgs({ ...env, GOOGLE_PLACES_KEY: '' }, { n: 1, o: u.origin, site: cut(x?.site, 600), name: cut(x?.name, 120), city: cut(x?.city, 80), cc: cut(x?.cc, 2) }); return { ...(r.l[0] || {}), ...(r.site ? { site: r.site } : {}) }; } catch { return null; } })) }); }
      if (at === 'img') return J(await imgs(env, { ...q, o: u.origin }));
      const v = at.match(/^profile\/(\w{16,32})(\/follow|\/followers)?$/);
      if (v) {
        const o = prof(v[1]), sec = req.headers.get('x-secret') || '', no = () => J({ error: 'Only the owner can change this profile' }, 403);
        if (v[2] === '/followers') { const l = await o.followers(sec); return l ? J(l) : no(); }
        if (v[2] === '/follow') {
          const b = await req.json(); if (!/^\w{16,32}$/.test(b.code) || b.code === v[1]) return J({ error: 'Invalid' }, 400);
          if (!(await prof(b.code).own(sec))) return no();
          const id = await sha(b.code), p = req.method === 'DELETE' ? await o.unfollow(id) : await o.follow(id, { name: cut(b.name, 40), code: b.reveal ? b.code : null, at: Date.now() });
          if (!p && req.method !== 'DELETE') return J({ error: 'This list is not shared right now' }, 404);
          if (p) await dir.set(v[1], p); return J({ followers: p?.followers || 0 });
        }
        if (req.method === 'DELETE') { if (!(await o.wipe(sec))) return no(); await dir.set(v[1], null); return J({ ok: 1 }); }
        if (req.method === 'PUT') {
          const t = await req.text(); if (t.length > 400000) return J({ error: 'The list is too large' }, 413); const b = JSON.parse(t); if (!Array.isArray(b.places)) return no();
          const p = await o.write(sec, { name: cut(b.name, 40), pub: !!b.pub && !!cut(b.name, 40).trim(), role: ROLE.includes(b.role) ? b.role : '', work: cut(b.work, 80), cv: (Array.isArray(b.cv) ? b.cv : []).slice(0, 12).map(x => cut(x, 100)), places: b.places.slice(0, 800).map(x => ({ ...place(x), saved: Number.isFinite(x.saved) ? x.saved : null })) });
          if (!p) return no(); await dir.set(v[1], p); return J({ ok: 1, followers: p.followers });
        }
        const p = await o.read(); return p ? J(p) : J({ error: 'This list is not shared right now' }, 404);
      }
      const m = at.match(/^plan\/([\w-]{12,24})(\/vote)?$/);
      if (m) { // open to anyone with the link
        const o = env.PLAN.get(env.PLAN.idFromName(m[1])); let p;
        if (m[2] && req.method === 'POST') {
          const b = await req.json();
          if (!cut(b.name, 40).trim() || !/^[\w-]{16,40}$/.test(b.voter) || !Array.isArray(b.yes)) return J({ error: 'Add your name' }, 400);
          p = await o.vote(b.voter, cut(b.name, 40).trim(), [...new Set(b.yes)].filter(Number.isInteger).filter(i => i >= 0 && i < 3));
        } else p = await o.read();
        return p ? J(p) : J({ error: 'This invitation no longer exists' }, 404);
      }
      const boss = !!env.OWNER_KEY && env.OWNER_KEY !== 'choose-a-long-code' && req.headers.get('x-key') === env.OWNER_KEY; // the sample code never counts
      const bl = at.match(/^top\/(\w{16,32})$/); if (bl && !boss) return J({ error: 'Not allowed' }, 403);
      if (bl && req.method === 'PUT') { const p = await prof(bl[1]).verify(); if (!p) return J({ error: 'Not found' }, 404); await dir.set(bl[1], p); return J({ ok: 1 }); }
      if (bl && req.method === 'DELETE') { await dir.block(bl[1]); return J({ ok: 1 }); }
      if (at === 'setup' && req.method === 'POST') { if (env.LIMIT && !(await env.LIMIT.limit({ key: 'setup' + (req.headers.get('cf-connecting-ip') || 'x') })).success) return J({ error: 'Too many tries. Wait a minute.' }, 429); const b = await req.json(), s = sidOf(req), who = s && (await acc(env, s).read())?.who; if (!who) return J({ error: 'Log in with Google first. This page comes back by itself.' }, 401);
        const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(b.code || ''))))].map(x => x.toString(16).padStart(2, '0')).join(''), k = String(b.key || '').trim(); if (h !== (env.SETUP_HASH || SETUP)) return J({ error: 'This link does not work.' }, 403); if (/^[0-9a-f]{64}$/i.test(k)) { const r = await fetch((env.SERP_BASE || 'https://serpapi.com') + '/account.json?' + new URLSearchParams({ api_key: k }), { signal: AbortSignal.timeout(9000) }).catch(() => null); if (!r?.ok) return J({ error: 'SerpApi does not accept the key.' }, 400); if (!await at1(env, 'owner').setKey(who, k, 'skey')) return J({ error: 'Only the owner can change this.' }, 403); CONF = null; return J({ ok: 1, s: 1 }); } if (!/^AIza[\w-]{30,45}$/.test(k)) return J({ error: 'That does not look like a key from Google or SerpApi.' }, 400);
        try { await gp({ ...env, GOOGLE_PLACES_KEY: k }, 'places:searchText', 'places.id', { textQuery: 'Restaurant Copenhagen', pageSize: 1 }); } catch (e) { return J({ error: 'Google does not accept the key yet. ' + e.message + '.' }, 400); }
        if (!await at1(env, 'owner').setKey(who, k)) return J({ error: 'Only the owner can change this.' }, 403); CONF = null; return J({ ok: 1 }); }
      if (at === 'caps') { const s = sidOf(req), me = !!s && await acc(env, s).touch().catch(() => false), r = J({ me, look: !!(env.BROWSER && env.AI), tables: true, gtables: !!env.SERPAPI_KEY, agent: !!env.ANTHROPIC_API_KEY, google: !!env.GOOGLE_CLIENT_ID, photos: !!env.GOOGLE_PLACES_KEY }); if (me) r.headers.append('set-cookie', `gi=${s}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=${400 * 86400}${u.protocol === 'https:' ? '; Secure' : ''}`); return r; }
      // Moves a collection and its Google login to another phone. The link works once and for one hour
      if (at === 'me') {
        const s = sidOf(req), who = s && (await acc(env, s).read())?.who; if (!who) return J({ error: 'Continue with Google' }, 401); const me = at1(env, 'me|' + who);
        if (req.method === 'GET') { const o = await me.loadMe(); if (u.searchParams.has('n')) return J({ n: o ? JSON.parse(o.t).l.length : 0 }); return o ? new Response(o.t, { headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-at': String(o.at) } }) : J({ l: [] }); }
        const t = await req.text(); if (t.length > 6e6) return J({ error: 'Too large' }, 413); const b = JSON.parse(t); if (!Array.isArray(b.l) || b.l.length > 12000) return J({ error: 'Invalid' }, 400); const at = await me.saveMe(t, +b.at || 0); return at ? J({ at }) : J({ error: 'Another device was first' }, 409);
      }
      // How many of the places in a login's collection can be checked, and through which system
      if (at === 'books') {
        const d = sidOf(req), who = d && (await acc(env, d).read())?.who, o = who && await at1(env, 'me|' + who).loadMe(); if (!o) return J({ error: 'Continue with Google' }, 401);
        const L = JSON.parse(o.t).l, W = L.filter(r => /^https:/.test(r.web || r.booking || '')), n = +q.n || 0; return J({ all: L.length, web: W.length, l: (await Promise.all(W.slice(n, n + 40).map(async r => { const b = await at1(env, 'book|' + cut(r.booking || r.web, 600)).book(cut(r.booking || r.web, 600)); return [r.name, r.city, b.p || '-', cut(b.id || b.why, 120)].join(' | '); }))) });
      }
      // Free tables among your own places as plain text, for shortcuts and assistants: /api/free?where=London&date=2027-01-05&time=19:00&pax=2
      if (at === 'free') {
        const d = sidOf(req), who = d && (await acc(env, d).read())?.who, o = who && await at1(env, 'me|' + who).loadMe(); if (!o) return J({ error: 'Continue with Google' }, 401); if (!DATE.test(q.date) || !TIME.test(q.time)) return J({ error: 'Invalid' }, 400);
        const w = flat(q.where || ''), n = +q.n || 0, A = JSON.parse(o.t).l.filter(r => !w || [r.ar, r.city, r.cc].some(x => flat(x || '') === w)), t0 = Date.now();
        // Which booking systems the collection uses, counted, so the next one to connect is the one that helps most
        if (q.systems) { const W = A.filter(r => r.web || r.booking), C = {}, X = {}; await Promise.all(W.slice(n, n + 450).map(async r => { const web = cut(r.web || r.booking, 600), b = await at1(env, 'book|' + web).book(web).catch(() => ({ k: 'fail' })), k = b.p || b.k || '?'; C[k] = (C[k] || 0) + 1; if (q.systems === k) (X[k] ||= []).push(r.name + ' | ' + web + ' | ' + cut(b.id || b.u || b.why, 120)); })); return J({ of: W.length, n: C, l: (X[q.systems] || []).slice(0, 120) }); }
        const R = await Promise.all(A.slice(n, n + 40).map(async r => { const s = await at1(env, key(cut(r.name, 120) + ' ' + cut(r.city, 80))).slots({ own: 1, name: cut(r.name, 120), city: cut(r.city, 80), ar: cut(r.ar, 60), cc: cut(r.cc, 2), web: cut(r.web || r.booking, 600), date: q.date, time: q.time, pax: Math.min(20, Math.max(1, +q.pax || 2)) }).catch(() => ({})); return [r.name, s.slots ? s.slots.length ? 'free ' + s.slots.map(x => x.time).join(' ') : 'full' : s.u ? 'check ' + s.u : (s.k || 'unknown') + (q.why ? ' ' + [r.lat, r.lon, r.ap, r.dr, r.lid ? 'shared' : ''].join(' ') : '')]; }));
        const im = q.why ? JSON.parse(o.t).img || {} : 0; if (q.nopic) return J(A.filter(r => !im[r.id]?.u && r.web).slice(n, n + 60).map(r => r.name + ' | ' + r.web)); return J({ places: A.length, ...(im ? { pictures: A.filter(r => im[r.id]?.u).length, websites: A.filter(r => r.web).length, waiting: A.filter(r => !im[r.id]?.u && r.web && !im[r.id]?.w).length } : {}), ms: Date.now() - t0, l: R.map(x => x.join(' | ')) });
      }
      // Share a list with someone's Google address. It waits there until they log in
      if (at === 'gift') {
        const s = sidOf(req), o = s && await acc(env, s).read(); if (!o?.who) return J({ error: 'Continue with Google first' }, 401);
        if (req.method === 'GET') return J({ mail: !!o.mh, l: o.mh ? await at1(env, 'mail|' + o.mh).gifts() : [] });
        if (env.LIMIT && !(await env.LIMIT.limit({ key: 'g' + o.who })).success) return J({ error: 'Too many tries. Wait a minute.' }, 429);
        const b = await req.json(); if (!/^[^\s@]{1,64}@[^\s@]+\.[a-z]{2,}$/i.test(b.to || '')) return J({ error: 'That does not look like a Google address' }, 400); if (!/^[\w-]{20,60}$/.test(b.id || '') || !await at1(env, 'shelf|' + b.id).has()) return J({ error: 'Pick the list again' }, 400);
        await at1(env, 'mail|' + await mailKey(b.to)).gift({ id: b.id, title: cut(b.title, 80), by: cut(b.by, 40), at: Date.now() }); return J({ ok: 1 });
      }
      if (at === 'move' && req.method === 'POST') {
        const t = await req.text(); if (t.length > 6e6) return J({ error: 'The collection is too big to move' }, 413); const b = JSON.parse(t); if (!Array.isArray(b.l) || !b.l.length) return J({ error: 'There is nothing to move' }, 400);
        const c = crypto.randomUUID(); await acc(env, 'move-' + c).pack(t, sidOf(req) || ''); return J({ code: c });
      }
      if (at.startsWith('move/') && req.method === 'POST') {
        const c = at.slice(5); if (!/^[\w-]{36}$/.test(c)) return J({ error: 'Not found' }, 404); const o = await acc(env, 'move-' + c).unpack(); if (!o) return J({ error: 'This link has been used or is too old' }, 404);
        return new Response(o.t, { headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...(o.sid ? { 'set-cookie': `gi=${o.sid}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=${400 * 86400}${u.protocol === 'https:' ? '; Secure' : ''}` } : {}) } });
      }
      if (at === 'inbox') return /^[\w-]{12,60}$/.test(q.t || '') ? J({ l: await env.INBOX.get(env.INBOX.idFromName(q.t)).take() }) : J({ error: 'Invalid' }, 400);
      if (at === 'push' && req.method === 'GET') return J({ key: (await dir.keys()).pub });
      if (at === 'slots') {
        const pax = Math.min(20, Math.max(1, +q.pax || 2));
        if (!DATE.test(q.date) || !TIME.test(q.time)) return J({ error: 'Invalid time' }, 400);
        if (!cut(q.q, 200).trim()) return J({ error: 'Invalid' }, 400);
        return J(await at1(env, key(q.q)).slots({ q: cut(q.q, 200), token: '', date: q.date, time: q.time, pax, web: cut(q.web, 600), name: cut(q.name, 120), city: cut(q.city, 80), cc: cut(q.cc, 2) }));
      }
      if (at === 'saw' && req.method === 'POST') { const b = await req.json(); if (env.LIMIT && !(await env.LIMIT.limit({ key: 's' + (req.headers.get('cf-connecting-ip') || 'x') })).success) return J({ error: 'Too many tries. Wait a minute.' }, 429); if (!b.name || !DATE.test(b.date) || !TIME.test(b.time)) return J({ error: 'Invalid' }, 400); await at1(env, key(cut(b.name, 120) + ' ' + cut(b.city, 80))).saw({ ok: !!b.ok, date: b.date, time: b.time, pax: Math.min(20, Math.max(1, +b.pax || 2)) }); await at1(env, 'seenlog').note({ n: key(cut(b.name, 120), cut(b.city, 80)), ok: !!b.ok, d: b.date, h: b.time, p: Math.min(20, Math.max(1, +b.pax || 2)), at: Date.now() }); return J({ ok: 1 }); }
      if (at === 'gfill') { const s = sidOf(req), who = s && (await acc(env, s).read())?.who; if (!who || !await at1(env, 'owner').isOwn(who)) return J({ error: 'Only the owner' }, 401); const D = at1(env, 'gfill'); if (!q.go) return J(await D.fill() || {}); const o = await at1(env, 'me|' + who).loadMe(), w = flat(q.go), l = (o ? JSON.parse(o.t).l : []).filter(r => (w === 'all' || [r.ar, r.city, r.cc].some(x => flat(x || '') === w)) && r.name && (r.web || r.booking)).map(r => ({ name: cut(r.name, 120), city: cut(r.city || '', 80) })); return J(await D.fill({ l })); }
      if (at === 'aikey') { const s = sidOf(req), who = s && (await acc(env, s).read())?.who, O = at1(env, 'owner'); if (!who || !await O.isOwn(who)) return J({ error: 'Only the owner of this Cerino can do this. Continue with Google first.' }, 401); const have = async () => { const K = await O.aiGet(); return Object.fromEntries([...FREEAI.map(x => x[0]), 'BROWSERLESS_KEY', 'APIFY_KEY'].map(k => [k, !!(env[k] || K[k])])); }; if (req.method === 'GET') return J({ ...(await have()), cap: await O.serpCap(), used: await O.serpUsed() });
        const b = await req.json(); if (b.k === 'SERP_CAP') { const n = Math.round(+b.v); if (!(n >= 0 && n <= 5e6)) return J({ error: 'Write a number of lookups a month.' }, 400); await O.aiSet(who, 'SERP_CAP', n ? String(n) : ''); return J({ ...(await have()), cap: await O.serpCap(), used: await O.serpUsed() }); } if (b.k === 'APIFY_KEY') { const v = cut(String(b.v || '').trim(), 300); if (v) { const t = await fetch('https://api.apify.com/v2/users/me?token=' + encodeURIComponent(v)).then(r => r.status, () => 0); if (t !== 200) return J({ error: t === 401 ? 'That token was not accepted. Copy it again.' : 'The token could not be tried just now (' + t + ').' }, 400); } await O.aiSet(who, b.k, v); aiK = null; return J(await have()); } if (b.k === 'BROWSERLESS_KEY') { const v = cut(String(b.v || '').trim(), 300); if (v && !/^[\w-]{16,}$/.test(v)) return J({ error: 'That does not look like a Browserless token. Copy it again.' }, 400); await O.aiSet(who, b.k, v); aiK = null; return J(await have()); } const F = FREEAI.find(x => x[0] === b.k); if (!F) return J({ error: 'Invalid' }, 400); const v = cut(String(b.v || '').trim(), 300); let mod = ''; if (v) { const ids = await fetch(F[1].replace('chat/completions', 'models'), { headers: { authorization: 'Bearer ' + v }, signal: AbortSignal.timeout(9000) }).then(r => r.ok ? r.json() : null).then(j => (j?.data || []).map(x => x.id)).catch(() => []); mod = [/gpt-oss-120/, /qwen/, /llama.*70/, /gpt-oss/, /./].map(re => ids.find(i => re.test(i) && !/whisper|guard|embed|tts/i.test(i))).find(Boolean) || F[2]; const t = await freeTry(F[1], v, mod, [{ role: 'user', content: 'Answer with the one word ok' }]).catch(() => ({ s: 0 })); if (t.s !== undefined) return J({ error: t.s === 401 || t.s === 403 ? 'That key was not accepted. Copy it again.' : 'The key could not be tried just now (' + t.s + '). Try again in a minute.' }, 400); } await O.aiSet(who, F[0], v); await O.aiSet(who, F[0] + ':m', v ? mod : ''); aiK = null; delete freeOut[F[0]]; return J(await have()); }
      if (at === 'helper') { const k = (req.headers.get('sec-websocket-protocol') || '').replace(/^key\./, ''); if (req.headers.get('upgrade') === 'websocket') return await at1(env, 'owner').helpOk(k) ? (async () => { const r = await at1(env, 'helpdesk').fetch(req); return new Response(null, { status: 101, webSocket: r.webSocket, headers: { 'sec-websocket-protocol': 'key.' + k } }); })() : J({ error: 'Wrong key' }, 401);
        const s = sidOf(req), who = s && (await acc(env, s).read())?.who, key = who && await at1(env, 'owner').helpKey(who); return key ? J({ key, online: await at1(env, 'helpdesk').helpers() }) : J({ error: 'Only the owner can see this.' }, 403); }
      // Cerino's agent looks at one booking page. Only for people who are logged in, and a few times a day each
      if (at === 'look') { const s = sidOf(req), who = s && (await acc(env, s).read())?.who; if (!who) return J({ error: 'Continue with Google' }, 401); const b = req.method === 'POST' ? await req.json() : q, web = /^https:\/\//.test(b.web || '') ? cut(b.web, 600) : ''; if (!web || !DATE.test(b.date) || !TIME.test(b.time)) return J({ error: 'Invalid' }, 400);
        const url = await askUrl(env, { ...b, web }); if (!url || url === '!') return J({ k: 'no' });
        if (!await at1(env, 'agentme|' + who + new Date().toISOString().slice(0, 10)).spend(await at1(env, 'helpdesk').helpers() ? 400 : 25)) return J({ k: 'busy' });
        const v = await at1(env, 'look|' + url).agent(url, { date: b.date, time: b.time, pax: Math.min(20, Math.max(1, +b.pax || 2)) }); const { way, ...o } = v; return J({ ...o, u: url }); }
      if (at === 'round') { const s = sidOf(req), who = s && (await acc(env, s).read())?.who; if (!who) return J({ error: 'Continue with Google' }, 401); const D = at1(env, 'round|' + who); if (req.method === 'GET' && !q.go) { const x = await D.round() || {}; if (!q.sum) return J(x); const n = {}; let free = 0; for (const v of Object.values(x.r || {})) { n[v.k] = (n[v.k] || 0) + 1; if (v.t?.some(t => Math.abs(mm(t) - mm(x.time)) <= 120)) free++; } return J({ of: x.of, done: x.done, secs: x.secs, phase: x.phase, via: x.via, n, free, serp: await at1(env, 'owner').serpUsed(), ...(q.why ? { via: undefined, hosts: Object.values(x.r || {}).filter(v => v.k === 'ok').reduce((m, v) => { let h = ''; try { h = new URL(v.u).hostname; } catch {} m[h] = (m[h] || 0) + 1; return m; }, {}), late: Object.values(x.r || {}).filter(v => v.k === q.why).map(v => (v.h || '') + ' ' + (v.w || '')) } : {}) }); }
        // The owner's assistant can start a round for a town with one address, from the saved collection
        const b = req.method === 'GET' ? await (async () => { const o = await at1(env, 'me|' + who).loadMe(), w = flat(q.go); return { city: q.go, date: q.date, time: q.time, pax: q.pax, nog: q.nog ? 1 : 0, l: (o ? JSON.parse(o.t).l : []).filter(r => [r.ar, r.city, r.cc].some(x => flat(x || '') === w) && /^https:/.test(r.web || r.booking || '')).slice(0, 250).map(r => ({ id: r.id, name: r.name, city: r.city || '', ar: r.ar || '', web: r.web || r.booking, fav: r.fav ? 1 : 0 })) }; })() : await req.json(); if (!DATE.test(b.date) || !TIME.test(b.time) || !Array.isArray(b.l) || !b.l.length || b.l.length > 250) return J({ error: 'Invalid' }, 400); if (!await at1(env, 'roundme|' + who + new Date().toISOString().slice(0, 10)).spend(await at1(env, 'helpdesk').helpers() || await at1(env, 'owner').isOwn(who) ? 200 : 6)) return J({ error: 'The agents have done six rounds for you today. They are back tomorrow.' }, 429);
        const l = b.l.filter(x => /^https:\/\//.test(x?.web || '') && x.id).map(x => ({ id: cut(x.id, 60), name: cut(x.name, 120), city: cut(x.city, 80), ar: cut(x.ar, 60), web: cut(x.web, 600), ...(x.fav ? { fav: 1 } : {}) })); return J(await D.round({ l, city: cut(b.city, 60) || 'Your places', date: b.date, time: b.time, pax: Math.min(20, Math.max(1, +b.pax || 2)), ...(b.nog ? { nog: 1 } : {}), topic: /^bord-[\w-]{36}$/.test(b.topic || '') ? b.topic : '' })); }
      if (at === 'seen') return J({ l: await at1(env, 'seenlog').note() });
      // How each place takes bookings. This never depends on the date, so the phone keeps the answer
      if (at === 'sys' && req.method === 'POST') { const b = await req.json(); if (!Array.isArray(b.l) || b.l.length > 40) return J({ error: 'Invalid' }, 400); return J({ l: await Promise.all(b.l.map(async x => { const web = /^https:\/\//.test(x?.web || '') ? cut(x.web, 600) : ''; if (!web) return { k: 'nosite' }; try { const g = mine(await at1(env, 'book|' + web).book(web), cut(x.name, 120), cut(x.city, 80) + ' ' + cut(x.ar, 60)); if (OPEN.includes(g.p) && g.id) return { p: g.p, i: g.id, u: g.p === 'sevenrooms' ? '' : bookUrl(g, { web2: web }) }; return { p: g.p || '', k: g.k || '', u: g.k === 'soon' ? '' : g.p === 'zenchef' ? 'https://bookings.zenchef.com/results?rid=' + g.id : g.k === 'unread' ? web : bookUrl(g, { web2: web }) }; } catch { return { k: 'soon' }; } })) }); }
      // One evening for many places. Each answer is sent the moment it is there, so nobody waits for the slowest
      if (at === 'evening' && req.method === 'POST') { const b = await req.json(), pax = Math.min(20, Math.max(1, +b.pax || 2)); if (!Array.isArray(b.l) || b.l.length > 40) return J({ error: 'Invalid' }, 400); const { readable, writable } = new TransformStream(), w = writable.getWriter(), en = new TextEncoder(), out = o => w.write(en.encode(JSON.stringify(o) + '\n')).catch(() => {});
        ctx.waitUntil(Promise.all(b.l.map(async (x, n) => { let t = null; try { if (/^[\w-]{1,80}$/.test(x?.[0] || '') && DATE.test(x[1]) && /^(12:30|19:00)$/.test(x[2]) && OPEN.includes(x[3] || 'sevenrooms')) t = [...new Set(await at1(env, 'free|' + (x[3] || 'sevenrooms') + '|' + x[0]).evening(x[3] || 'sevenrooms', x[0], x[1], pax, x[2]))].filter(h => /^\d\d:\d\d$/.test(h)).sort(); } catch {} await out([n, t]); })).finally(() => w.close().catch(() => {})));
        return new Response(readable, { headers: { 'content-type': 'application/x-ndjson', 'cache-control': 'no-store', 'content-encoding': 'identity' } }); }
      // Looks up which booking system each site uses, ahead of time, so a check later is one quick question
      // Website, phone and address for up to 400 saved places in one question, straight from the shared directory
      if (at === 'dir' && req.method === 'GET') { const t0 = Date.now(), la = +q.lat, lo = +q.lon, k = Math.floor(la * 4) + '/' + Math.floor(lo * 4); if (!q.name || !(Math.abs(la) <= 90) || !(Math.abs(lo) <= 180)) return J({ error: 'Invalid' }, 400); const l = await at1(env, 'square|' + k).square(k, [[cut(q.name, 120), la, lo, 1]]).catch(e => cut(String(e), 200)); return J({ l, square: k, ms: Date.now() - t0 }); }
      if (at === 'dir' && req.method === 'POST') { const b = await req.json(); if (!Array.isArray(b.l) || b.l.length > 400) return J({ error: 'Invalid' }, 400); const G = new Map, out = b.l.map(() => null); b.l.forEach((x, i) => { if (!Array.isArray(x) || !(Math.abs(x[1]) <= 90) || !(Math.abs(x[2]) <= 180)) return; const k = Math.floor(x[1] * 4) + '/' + Math.floor(x[2] * 4); G.get(k)?.push(i) || G.set(k, [i]); });
        await Promise.all([...G].slice(0, 45).map(async ([k, I]) => { const R = await at1(env, 'square|' + k).square(k, I.map(i => [cut(b.l[i][0], 120), +b.l[i][1], +b.l[i][2], b.l[i][3] ? 1 : 0])).catch(() => 0); I.forEach((i, j) => { out[i] = R ? R[j] || null : 0; }); }));
        // Saved positions can be a little off, so what was not found near an edge is looked for in the next square too
        const N = new Map; b.l.forEach((x, i) => { if (out[i] !== null || !Array.isArray(x)) return; const d = x[3] ? .11 : .006, e = d / Math.max(.2, Math.cos(x[1] * Math.PI / 180)), me = Math.floor(x[1] * 4) + '/' + Math.floor(x[2] * 4); for (const k of new Set([[d, 0], [-d, 0], [0, e], [0, -e], [d, e], [-d, -e], [d, -e], [-d, e]].map(([p, q]) => Math.floor((x[1] + p) * 4) + '/' + Math.floor((x[2] + q) * 4)))) if (k !== me) N.get(k)?.push(i) || N.set(k, [i]); });
        await Promise.all([...N].sort((p, q) => q[1].length - p[1].length).slice(0, Math.max(0, 46 - Math.min(45, G.size))).map(async ([k, I]) => { const R = await at1(env, 'square|' + k).square(k, I.map(i => [cut(b.l[i][0], 120), +b.l[i][1], +b.l[i][2], b.l[i][3] ? 1 : 0])).catch(() => []); I.forEach((i, j) => { out[i] ||= R[j] || null; }); }));
        return J({ l: out }); }
      // What Cerino can read about booking on a website, for anyone who wants to see why a place gets the status it gets
      if (at === 'pick' && req.method === 'POST') { const b = await req.json(); if (!Array.isArray(b.l) || b.l.length > 40) return J({ error: 'Invalid' }, 400); await Promise.all(b.l.filter(x => /^https:\/\//.test(x?.[0] || '') && (!x[1] || /^https:\/\//.test(x[1]))).map(x => at1(env, 'site7|' + cut(x[0], 600)).pick(cut(x[1], 700)).catch(() => 0))); return J({ ok: 1 }); }
      // Why a website gave no picture, step by step
      if (at === 'pic') { if (env.LIMIT && !(await env.LIMIT.limit({ key: 'p' + (req.headers.get('cf-connecting-ip') || 'x') })).success) return J({ error: 'Too many tries. Wait a minute.' }, 429); const L = (q.site || '').split(',').filter(x => /^[a-z0-9.-]+\.[a-z]{2,}(\/[\w/.-]*)?$/i.test(x)).slice(0, 6); return J(await Promise.all(L.map(async h => { let st = ''; try { const r = await fetch('https://' + h, { headers: { accept: 'text/html', 'user-agent': 'Cerino (link preview; +https://github.com/madsreuther99-droid/cerino)' }, signal: AbortSignal.timeout(7000) }); st = r.status + ' ' + (r.headers.get('content-type') || ''); const t = await r.text(), p = { u: new URL(r.url), t: t.slice(0, 3e6) }, C = cands(p), S = await Promise.all(C.slice(0, 7).map(look)); return h + ' | ' + st + ' | ' + t.length + ' tegn | own ' + own(p, 'https://' + h, '') + ' | ' + C.length + ' | ' + C.slice(0, 4).map((c, i) => c.url.slice(-60) + '=' + (S[i]?.s ?? '-')).join(' ; '); } catch (e) { return h + ' | ' + st + ' ' + cut(String(e), 120); } }))); }
      if (at === 'book') { if (env.LIMIT && !(await env.LIMIT.limit({ key: 'b' + (req.headers.get('cf-connecting-ip') || 'x') })).success) return J({ error: 'Too many tries. Wait a minute.' }, 429); const L = (q.site || '').split(',').filter(x => /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(x)).slice(0, 12); return J(await Promise.all(L.map(async h => { const x = 'https://' + h + '/', b = await at1(env, 'book|' + x).book(x, 1).catch(() => ({})); const g = q.hosts ? await page(env, x, 7000, 3e6).catch(() => null) : 0; return [h, b.p, b.k || '', b.u || b.id || '', (b.ids || []).join(' ') || b.why || '', ...(g ? [g.t.length + ' ' + [...new Set([...g.t.matchAll(/(?:src|href|data-[\w-]+)=["'](?:https?:)?\/\/([\w.-]+)/gi)].map(m => m[1]))].filter(z => !/google|gstatic|facebook|instagram|wp\.|jquery|jsdelivr|typekit|schema|w3\.org/.test(z)).slice(0, 25).join(' ')] : [])].join(' | '); }))); }
      if (at === 'warm' && req.method === 'POST') { const b = await req.json(); if (!Array.isArray(b.l) || b.l.length > 30) return J({ error: 'Invalid' }, 400); await Promise.all(b.l.filter(x => /^https:\/\//.test(x || '')).map(x => at1(env, 'book|' + cut(x, 600)).book(cut(x, 600)).catch(() => 0))); return J({ ok: 1 }); }
      // Many places at one time, each asked at its own booking system
      if (at === 'tables' && req.method === 'POST') {
        const b = await req.json(), pax = Math.min(20, Math.max(1, +b.pax || 2)); if (!Array.isArray(b.l) || b.l.length > 30) return J({ error: 'Invalid' }, 400);
        return J({ l: await Promise.all(b.l.map(async x => { if (!x?.name || !DATE.test(x.date) || !TIME.test(x.time)) return null; try { const r = await at1(env, key(cut(x.name, 120) + ' ' + cut(x.city, 80))).slots({ own: 1, name: cut(x.name, 120), city: cut(x.city, 80), ar: cut(x.ar, 60), cc: cut(x.cc, 2), web: cut(x.web, 600), date: x.date, time: x.time, pax }); return { s: r.slots, p: r.p, ...(r.seen ? { seen: r.seen } : {}), ...(r.u ? { u: r.u } : {}), ...(r.k ? { k: r.k } : {}), ...(r.web ? { web: r.web } : {}) }; } catch { return null; } })) });
      }
      if (at === 'photos') {
        if (env.SERP_MINE) return J({ photos: [] }); const j = await serp(env, { engine: 'google_maps_photos', category_id: 'CgIYIA', data_id: q.dataId || '' });
        return J({ photos: (j.photos || []).slice(0, 10).map(x => x.image || x.thumbnail) });
      }
      if (req.method !== 'POST') return J({ error: 'Not found' }, 404);
      const b = await req.json();
      if (at === 'push') { if (!/^[\w-]{12,60}$/.test(b.topic || '') || !(PUSH.test(b.endpoint || '') || env.PUSH_BASE && b.endpoint.startsWith(env.PUSH_BASE))) return J({ error: 'Invalid' }, 400); await env.INBOX.get(env.INBOX.idFromName(b.topic)).on(b.endpoint); return J({ ok: 1 }); }
      if (at === 'know') {
        if (!env.ANTHROPIC_API_KEY) return J({ error: 'The agent is not set up yet' }, 503); if (!KEEP[b.kind] || !cut(b.name, 120).trim()) return J({ error: 'Invalid' }, 400);
        const r = { name: cut(b.name, 120), city: cut(b.city, 60), address: cut(b.address, 160) }; return J({ j: await at1(env, key(r.name, r.address || r.city)).know(b.kind, r) });
      }
      if (at === 'plan') {
        if (!DATE.test(b.date) || !TIME.test(b.time) || !Array.isArray(b.places) || !b.places.length) return J({ error: 'Invalid invitation' }, 400);
        const id = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
        await env.PLAN.get(env.PLAN.idFromName(id)).make({ from: cut(b.from, 40), date: b.date, time: b.time, pax: Math.min(20, +b.pax || 2), places: b.places.slice(0, 3).map(place) });
        return J({ id });
      }
      if (at === 'watch') {
        if (!DATE.test(b.date) || !TIME.test(b.time) || !/^[\w-]{12,60}$/.test(b.topic)) return J({ error: 'Invalid lookout' }, 400);
        const state = await env.WATCH.get(env.WATCH.idFromName([b.topic, b.q, b.date, b.time, b.pax].join('|'))).start({ name: cut(b.name, 90), q: cut(b.q, 200), token: b.token || null, date: b.date, time: b.time, pax: Math.min(20, +b.pax || 2), topic: b.topic, until: Number.isFinite(b.at) ? b.at : Date.parse(b.date + 'T' + b.time + ':00Z') });
        return J({ state });
      }
      if (at === 'chef') {
        if (!cut(b.name, 80).trim() || !/^[\w-]{12,60}$/.test(b.topic)) return J({ error: 'Invalid lookout' }, 400);
        const c = env.CHEF.get(env.CHEF.idFromName(key(b.name))); return J({ state: b.off ? await c.stop(b.topic) : await c.start({ name: cut(b.name, 80), place: cut(b.place, 80), city: cut(b.city, 40) }, b.topic) });
      }
      if (at === 'ai') {
        if (!env.ANTHROPIC_API_KEY) return J({ error: 'The agent is not set up yet' }, 503);
        const sid = sidOf(req); if (!boss && !(sid && await acc(env, sid).read())) return J({ error: 'Continue with Google first' }, 401); // free questions belong to one person, so they need a login
        const r = await ask(env, { messages: b.messages, ...(b.web ? { tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 8 }] } : b.tools ? { tools: b.tools } : {}) });
        const j = await r.json(); return r.ok ? J({ content: j.content, stop: j.stop_reason }) : J({ error: cut(j.error?.message, 200) }, 502);
      }
      return J({ error: 'Not found' }, 404);
    } catch (e) { return J({ error: cut(e.message, 200), ...(e.list ? { list: e.list } : {}) }, 502); }
  }
};
