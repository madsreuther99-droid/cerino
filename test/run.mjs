import { gzipSync } from 'node:zlib';
// Runs the server locally against imitated sources. Uses no keys and no money.
import http from 'node:http'; import { spawn } from 'node:child_process'; import assert from 'node:assert'; import zlib from 'node:zlib';
const csv = Buffer.from('Title,Note,URL,Comment\n"Bar, ""Nord""",god,https://www.google.com/maps/place/a,\nArtikel,,https://example.com/x,\n'), zipf = (() => { const d = zlib.deflateRawSync(csv), n = Buffer.from('Takeout/Saved/Favoritter.csv'), L = Buffer.alloc(30), C = Buffer.alloc(46), X = Buffer.alloc(22); L.writeUInt32LE(0x04034b50); L.writeUInt16LE(8, 8); L.writeUInt32LE(d.length, 18); L.writeUInt32LE(csv.length, 22); L.writeUInt16LE(n.length, 26); C.writeUInt32LE(0x02014b50); C.writeUInt16LE(8, 10); C.writeUInt32LE(d.length, 20); C.writeUInt32LE(csv.length, 24); C.writeUInt16LE(n.length, 28); X.writeUInt32LE(0x06054b50); X.writeUInt16LE(1, 8); X.writeUInt16LE(1, 10); X.writeUInt32LE(46 + n.length, 12); X.writeUInt32LE(30 + n.length + d.length, 16); return Buffer.concat([L, n, d, C, n, X]); })();
const run = Date.now().toString(36); let pushed = [], asked = 0, seen = 0, sent = [], polls = 0, revoked = 0, tries = [];
const mock = http.createServer(async (q, s) => {
  let b = ''; for await (const c of q) b += c; const u = new URL(q.url, 'http://x'), j = o => { s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(o)); };
  if (u.pathname === '/search.json') { const e = u.searchParams.get('engine');
    if (e === 'google_maps') seen++; if (e === 'google_maps') return j({ place_results: { title: 'Test', data_id: '0x1', operating_hours: { monday: 'Closed', tuesday: '12–3 PM, 5–11 PM', friday: 'Open 24 hours', saturday: '6 PM–1 AM' }, address: 'Gade 1', gps_coordinates: { latitude: 1, longitude: 2 }, serpapi_google_maps_table_reservation_link: 'https://serpapi.com/search.json?engine=x&reservation_token=abc' } });
    if (e === 'google_maps_photos') return j({ photos: [{ image: 'https://lh3.googleusercontent.com/p/a=w9' }] });
    return j({ reservation_options: [{ time_slots: [{ time_iso8601: '2027-01-05T19:30:00+01:00', available: true, booking_options: [{ link: 'https://book.example/1' }] }, { time_iso8601: '2027-01-05T19:00:00+01:00', available: false }] }] }); }
  if (u.pathname === '/v1/places:searchText') return j({ places: [{ id: 'ChIJtest12345' }] });
  if (u.pathname === '/v1/places/ChIJtest12345') return j({ id: 'ChIJtest12345', photos: Array.from({ length: 7 }, (_, i) => ({ name: `places/ChIJtest12345/photos/p${i}`, authorAttributions: [{ displayName: 'Anna B', uri: '//maps.google.com/maps/contrib/1' }] })) });
  if (u.pathname.endsWith('/media')) return j({ photoUri: 'https://lh3.googleusercontent.com/places/' + u.pathname.split('/')[5] });
  if (u.pathname === '/site') return s.end('<html><meta property="og:image" content="/food.jpg?a=1&amp;b=2"><a href="https://www.sevenrooms.com/reservations/fri">Book</a></html>');
  if (u.pathname === '/token') return j({ access_token: 't', refresh_token: 'r' }); if (u.pathname === '/revoke') { revoked++; return j({}); }
  if (u.pathname === '/v1/portabilityArchive:initiate') return j({ archiveJobId: 'job1', accessType: 'ACCESS_TYPE_TIME_BASED' });
  if (u.pathname.startsWith('/maps/preview/entitylist/getlist')) { const n = +u.search.match(/!4i(\d+)/)[1]; tries.push(n); if (n > 500 && tries.length < 3) return s.end(''); s.setHeader('content-type', 'application/json'); return s.end(")]}'\n" + JSON.stringify([[null, null, null, null, 'Restaurant', null, null, null, Array.from({ length: Math.min(n, 1426) }, (_, i) => [null, [null, null, null, null, `Frederiksgade ${i}, 1265 København K, Denmark`, [null, null, 55 + i / 1e4, 12.5], [String(i), '9']], 'Place ' + i, i ? '' : 'my note']), null, null, null, 1426]])); }
  if (u.pathname === '/abc') { s.statusCode = 302; s.setHeader('location', 'https://www.google.com/maps/@/data=!3m1!4b1!4m3!11m2!2sAbCdEfGhIjKlMnOpQrStUvWx1234!3e3'); return s.end(); }
  if (u.pathname.startsWith('/v1/archiveJobs/')) return j(polls++ ? { state: 'COMPLETE', urls: ['http://127.0.0.1:8799/z.zip'] } : { state: 'IN_PROGRESS' });
  if (u.pathname === '/z.zip') return s.end(zipf);
  if (u.pathname === '/v1/messages') return j({ content: [{ type: 'text', text: b.includes('critics have said') ? (asked++, '{"c":[{"who":"A"}]}') : b.includes('Mover') ? '{"found":true,"place":"New House","city":"Paris","left":true,"src":"https://example.com/n"}' : '{"found":false}' }], stop_reason: 'end_turn' });
  if (u.pathname.startsWith('/dir/')) { const ok = u.pathname === '/dir/206/-1.gz'; s.writeHead(ok ? 200 : 404); return s.end(ok ? gzipSync('Fri\t51.5101\t-0.1201\tfri.example/\t+44 1\t1 Street\trestaurant\nOther\t51.51\t-0.12\t\t\t\tbar') : ''); }
  if (u.pathname.includes('/widget/range')) return j({ status: 200, data: { availability: { '2027-01-05': [{ is_closed: false, times: [{ type: 'request', time_iso: '2027-01-05 18:00:00' }, { type: 'book', time_iso: '2027-01-05 19:15:00' }, { type: 'book', time_iso: '2027-01-05 23:00:00' }] }] } } });
  if (u.pathname.startsWith('/push/')) { pushed.push([u.pathname, q.headers.authorization]); s.statusCode = 201; return s.end(); }
  s.statusCode = 404; s.end();
}).listen(8799);
const B = 'http://127.0.0.1:8798', v = { DIR_BASE: 'http://127.0.0.1:8799/dir/', BOOK_BASE: 'http://127.0.0.1:8799', OWNER_KEY: 'k', PHOTO_EACH: '5', SERPAPI_KEY: 's', ANTHROPIC_API_KEY: 'a', GOOGLE_CLIENT_ID: 'g', GOOGLE_CLIENT_SECRET: 'h', SERP_BASE: 'http://127.0.0.1:8799', AI_BASE: 'http://127.0.0.1:8799', PUSH_BASE: 'http://127.0.0.1:8799', GOOGLE_BASE: 'http://127.0.0.1:8799', GOOGLE_PLACES_KEY: 'p', PLACES_BASE: 'http://127.0.0.1:8799', SITE_BASE: 'http://127.0.0.1:8799/site', LIST_BASE: 'http://127.0.0.1:8799', CHEF_FAST: '5000' };
const w = spawn('npx', ['wrangler', 'dev', '-c', 'test/wrangler.jsonc', '--port', '8798', '--ip', '127.0.0.1', ...Object.entries(v).flatMap(([a, b]) => ['--var', a + ':' + b])], { detached: true, env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' } }); let log = ''; w.stdout.on('data', d => log += d); w.stderr.on('data', d => log += d);
const S = c => c.repeat(40), A = 'a'.repeat(20), C = 'c'.repeat(20), D = 'd'.repeat(20);
const pf = async (p, m, b, sec) => { const r = await fetch(B + '/api/profile/' + p, { method: m, headers: { 'x-secret': sec || '' }, body: b && JSON.stringify(b) }); return [r.status, await r.json()]; };
const f = async (p, b, h = { 'x-key': 'k' }) => { const r = await fetch(B + '/api/' + p, { method: b ? 'POST' : 'GET', headers: h, body: b && JSON.stringify(b), redirect: 'manual' }); return [r.status, (r.headers.get('content-type') || '').includes('json') ? await r.json() : r, r]; };
let code = 0;
try {
  for (let i = 0; i < 60; i++) { try { await fetch(B); break; } catch { await new Promise(r => setTimeout(r, 1000)); } }
  assert.equal((await f('slots?q=a', null, {}))[0], 400); assert.equal((await f('caps', null, {}))[1].agent, true);
  const [, sl] = await f('slots?q=Test&date=2027-01-05&time=19:00&pax=2'); assert.deepEqual(sl.slots, [{ time: '19:30', link: 'https://book.example/1' }]); assert.equal(sl.token, 'abc');
  const [, tb0] = await f('tables', { pax: 2, l: [{ name: 'Fri', city: 'London', web: 'https://fri.example/', date: '2027-01-05', time: '19:00' }] }); assert.ok(tb0.l[0].k === 'soon' || tb0.l[0].s); await f('book?site=fri.example');
  const [, dr] = await f('dir', { l: [['Fri', 51.51, -0.12, 0], ['The Fri Restaurant', 51.52, -0.12, 1], ['Nowhere', 51.51, -0.12, 0]] }); assert.equal(dr.l[0].w, 'https://fri.example/'); assert.equal(dr.l[1].t, '+44 1'); assert.equal(dr.l[2], null);
  const [, tb] = await f('tables', { pax: 2, l: [{ name: 'Fri', city: 'London', web: 'https://fri.example/', date: '2027-01-05', time: '19:00' }, { name: 'X', date: 'x' }] }); assert.deepEqual(tb.l[0].s.map(x => x.time), ['19:15']); assert.match(tb.l[0].s[0].link, /reservations\/fri\?date=2027-01-05&party_size=2/); assert.equal(tb.l[1], null);
  assert.deepEqual([sl.place.hours.mon, sl.place.hours.tue, sl.place.hours.fri, sl.place.hours.sat], [[], [['12:00', '15:00'], ['17:00', '23:00']], [['00:00', '00:00']], [['18:00', '01:00']]]);
  const [, li] = await f('list?url=' + encodeURIComponent('https://maps.app.goo.gl/abc'), null, {}); assert.equal(li.title, 'Restaurant'); assert.equal(li.l.length, 1426); assert.equal(li.l[7].city, 'København'); assert.equal(li.l[0].note, 'my note'); assert.equal((await f('list?url=' + encodeURIComponent('https://evil.example/x'), null, {}))[0], 502);
  const [, im] = await f('img?q=Test&n=5'); assert.equal(im.l.length, 5); assert.equal(im.pid, 'ChIJtest12345'); assert.deepEqual(im.l[0], { g: 1, url: 'https://lh3.googleusercontent.com/places/p0', g: 1, by: 'Anna B', at: 'https://maps.google.com/maps/contrib/1' });
  const [, og] = await f('img?q=Test&site=' + encodeURIComponent('https://rest.example/menu'), null, {}); assert.deepEqual(og.l.slice(0, 1), [{ url: 'https://rest.example/food.jpg?a=1&b=2', s: 4, by: 'rest.example', at: 'https://rest.example' }]);
  // 30 people ask about the same place at once. The source is asked once
  const ks = await Promise.all(Array.from({ length: 30 }, () => f('know', { kind: 'critics', name: 'Fallow ' + run, city: 'London' }, {}))); assert.ok(ks.every(x => x[1].j.c.length === 1)); assert.equal(asked, 1);
  seen = 0; await Promise.all(Array.from({ length: 30 }, () => f('slots?q=Busy+' + run + '&date=2027-01-05&time=19:00&pax=2', null, {}))); assert.equal(seen, 1);
  // One lookout per chef, 95 followers, everyone is told
  const T = i => 'bord-follower' + String(i).padStart(4, '0'); assert.equal((await f('push', { topic: T(0), endpoint: 'https://evil.example/x' }, {}))[0], 400);
  for (let i = 0; i < 95; i += 19) await Promise.all(Array.from({ length: 19 }, async (_, k) => { await f('push', { topic: T(i + k), endpoint: 'http://127.0.0.1:8799/push/' + (i + k) }, {}); { const c = await f('chef', { name: 'Mover ' + run, place: 'Old House', topic: T(i + k) }, {}); assert.equal(c[1].state, 'watching', JSON.stringify(c.slice(0, 2))); }; }));
  for (let i = 0; i < 70 && pushed.length < 95; i++) await new Promise(r => setTimeout(r, 200)); assert.equal(new Set(pushed.map(x => x[0])).size, 95); assert.match(pushed[0][1], /^vapid t=[\w-]+\.[\w-]+\.[\w-]{86}, k=[\w-]{87}$/);
  const nb = (await f('inbox?t=' + T(3), null, {}))[1].l; assert.equal(nb[0].title, 'Mover ' + run + ' has moved'); assert.equal((await f('inbox?t=' + T(3), null, {}))[1].l.length, 0);
  assert.equal((await f('photos?dataId=0x1'))[1].photos.length, 1);
  const [, { id }] = await f('plan', { from: 'Alex', date: '2027-01-05', time: '19:00', pax: 4, places: [{ name: 'A' }, { name: 'B' }] });
  await Promise.all(['Anna', 'Bo', 'Cille'].map((name, i) => f(`plan/${id}/vote`, { name, voter: 'v'.repeat(16) + i, yes: [i % 2, 9] }, {})));
  await f(`plan/${id}/vote`, { name: 'Anna', voter: 'v'.repeat(16) + 0, yes: [] }, {});
  const [, p] = await f('plan/' + id, null, {}); assert.equal(p.votes.length, 3); assert.deepEqual(p.votes.find(x => x.name === 'Bo').yes, [1]); assert.deepEqual(p.votes.find(x => x.name === 'Anna').yes, []);
  assert.equal((await f('plan/aaaaaaaaaaaaaaaa', null, {}))[0], 404);
  assert.equal((await f('watch', { name: 'Test', q: 'Test', date: '2027-01-05', time: '19:00', pax: 2, topic: 'bord-123456789012' }))[1].state, 'fundet'); assert.match((await f('inbox?t=bord-123456789012', null, {}))[1].l[0].body, /19:30/);
  assert.equal((await f('watch', { name: 'Test', q: 'Test', date: '2027-01-05', time: '12:00', pax: 2, topic: 'bord-123456789012' }))[1].state, 'venter');
  assert.equal((await f('ai', { messages: [{ role: 'user', content: 'x' }], web: true }))[1].content[0].type, 'text'); assert.equal((await f('ai', { messages: [] }, {}))[0], 401);
  const [, , g] = await f('google/start', null, {}), ck = g.headers.get('set-cookie').split(';')[0], st = new URL(g.headers.get('location')).searchParams.get('state');
  assert.match((await f(`google/callback?code=c&state=forkert`, null, { cookie: ck }))[2].headers.get('location'), /google-nej/);
  assert.equal((await f(`google/callback?code=c&state=${st}`, null, { cookie: ck }))[2].headers.get('location'), '/#google');
  assert.equal((await f('google/status', null, { cookie: ck }))[1].state, 'waiting'); const z = (await f('google/status', null, { cookie: ck }))[2]; assert.equal((await z.arrayBuffer()).byteLength, zipf.length); assert.equal(revoked, 0); assert.equal((await f('google/status', null, { cookie: ck }))[1].state, 'idle');
  const again = await fetch(B + '/api/google/again', { method: 'POST', headers: { cookie: ck } }); assert.equal((await again.json()).state, 'fresh');
  assert.equal((await f('slots?q=Test&date=2027-01-05&time=19:00&pax=2', null, { cookie: ck }))[0], 200); assert.equal((await f('top/' + 'a'.repeat(20), {}, { cookie: ck }))[0], 403);
  assert.equal((await fetch(B + '/api/google/out', { method: 'POST', headers: { cookie: ck } })).status, 204); assert.equal(revoked, 1); assert.equal((await f('google/status', null, { cookie: ck }))[0], 401);
  const L = [{ name: 'Colbert', city: 'London' }, { name: 'Noma', city: 'København' }], top = async () => (await f('top', null, {}))[1].l;
  assert.equal((await pf(A, 'PUT', { name: 'Ida', pub: true, places: L }, S('1')))[0], 200); assert.equal((await pf(A, 'PUT', { name: 'Hack', places: [] }, S('2')))[0], 403);
  assert.equal((await pf(C, 'PUT', { name: 'Bo', pub: false, places: L }, S('3')))[0], 200); assert.deepEqual((await top()).map(x => x.name), ['Ida']);
  for (let i = 0; i < 2; i++) assert.equal((await pf(A + '/follow', 'POST', { name: 'Bo', code: C, reveal: true }, S('3')))[1].followers, 1);
  assert.equal((await pf(A + '/follow', 'POST', { name: 'Falsk', code: C }, S('9')))[0], 403); assert.equal((await pf(A + '/follow', 'POST', { code: A }, S('1')))[0], 400);
  assert.equal((await pf(A + '/follow', 'POST', { name: 'Dorte', code: D, reveal: false }, S('4')))[1].followers, 2);
  assert.equal((await top())[0].followers, 2); assert.equal((await pf(A + '/followers', 'GET', null, S('3')))[0], 403);
  const fo = (await pf(A + '/followers', 'GET', null, S('1')))[1]; assert.equal(fo.n, 2); assert.equal(fo.l.find(x => x.name === 'Dorte').code, null); assert.equal(fo.l.find(x => x.name === 'Bo').code, C);
  assert.equal((await pf(A + '/follow', 'DELETE', { code: D }, S('4')))[1].followers, 1); await pf(A, 'PUT', { name: 'Ida', pub: true, role: 'Chef', work: 'Colbert', places: L }, S('1')); assert.equal((await fetch(B + '/api/top/' + A, { method: 'PUT', headers: { 'x-key': 'k' } })).status, 200); assert.equal((await top())[0].ok, 1); await pf(A, 'PUT', { name: 'Ida', pub: true, role: 'Chef', work: 'Noma', places: L }, S('1')); assert.equal((await top())[0].ok, 0);
  await pf(A, 'DELETE', null, S('1')); assert.equal((await top()).length, 0); assert.equal((await pf(A, 'GET'))[0], 404);
  console.log('All server tests passed'); if (process.argv[2]) { console.log('PLAN', id, zipf.toString('base64')); await new Promise(r => setTimeout(r, +process.argv[2])); }
} catch (e) { code = 1; console.error(e, log.slice(-1500)); }
try { process.kill(-w.pid); } catch {} mock.close(); process.exit(code);
