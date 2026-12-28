// Cerino's agent. A free open model (Gemma) looks at a restaurant's own booking page in a real browser and picks date and guests like any guest would.
// It says who it is, it never writes personal details, never holds or books a table, and it leaves at once when a site asks for a human or does not want machines
export const NOGO = /(^|\.)(zenchef|formitable|thefork|lafourchette|eltenedor|opentable|covermanager|easytable|easytablebooking|dinnerbooking|superbexperience|dinesuperb|resy|exploretock|elyrasystems|facebook|instagram|tripadvisor|google|whatsapp|wa)\.[a-z.]{2,8}$/i;
const WALL = /verify (that )?you are (a )?human|are you a robot|i'?m not a robot|checking your browser|unusual traffic|access denied|attention required|just a moment|enable javascript and cookies|complete the security check/i;
const NEVER = /\b(confirm|complete|submit|finish|pay|payment|checkout|log ?in|sign ?(in|up)|create account|bekr[æa]ft|gennemf[øo]r|betal|bekräfta|slutför|bekreft|fullf[øo]r|confirmer|valider|payer|conferma|paga|confirmar|pagar|bestätigen|absenden|bezahlen|vahvista|maksa)\b/i;
const NONEED = /^(reject( all)?|decline( all)?|refuse( all)?|only necessary|necessary only|continue without.*|afvis( alle)?|kun nødvendige|avvisa( alla)?|endast nödvändiga|avslå( alle)?|kun nødvendige|tout refuser|refuser( tout)?|rifiuta( tutt[oi])?|rechazar( todo| todas)?|rebutjar.*|alle ablehnen|ablehnen|nur notwendige|hylkää( kaikki)?)$/i;
// Runs inside the page. Gives every visible thing a guest could press a short number
const SCAN = f => { const T = e => (e.innerText || e.value || e.getAttribute('aria-label') || e.title || e.placeholder || '').replace(/\s+/g, ' ').trim(), seen = e => { const b = e.getBoundingClientRect(), s = getComputedStyle(e); return b.width > 3 && b.height > 3 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > .05; };
  const out = []; let n = 0; const Q = 'a[href],button,select,input,textarea,[role=button],[role=option],[role=gridcell],[role=tab],[role=radio],[role=combobox],[onclick],[ng-click],[data-date],[data-time],td,li';
  for (const e of document.querySelectorAll(Q)) { if (n >= 140 || !seen(e)) continue; const tag = e.tagName.toLowerCase(); if (/^(td|li)$/.test(tag) && !(e.onclick || e.hasAttribute('ng-click') || e.dataset.date || e.dataset.time || getComputedStyle(e).cursor === 'pointer')) continue; if (tag !== 'select' && tag !== 'input' && e.querySelector('a[href],button,[role=button],select,input')) continue;
    const t = T(e).slice(0, 60), type = tag === 'input' ? (e.type || 'text') : tag; if (type === 'hidden' || !t && !/select|input|date|number|text/.test(type)) continue; const id = f + '_' + n++; e.setAttribute('data-cz', id);
    out.push({ id, k: tag === 'input' ? 'input ' + type : tag === 'select' ? 'select' : '', t, off: !!(e.disabled || e.getAttribute('aria-disabled') === 'true' || /\b(disabled|unavailable|not-available|is-disabled|sold-?out|fully-?booked)\b/i.test(e.className?.baseVal ?? e.className ?? '')), on: !!(e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-pressed') === 'true' || e.checked || /\b(selected|active|is-selected)\b/i.test(e.className?.baseVal ?? e.className ?? '')), ...(e.dataset.date ? { d: e.dataset.date.slice(0, 20) } : {}), ...(tag === 'select' ? { o: [...e.options].slice(0, 40).map(o => o.text.trim().slice(0, 24)), v: e.selectedOptions[0]?.text.trim().slice(0, 24) } : {}), ...(e.name || e.id ? { n: (e.name || e.id).slice(0, 24) } : {}) }); }
  return { t: (document.body?.innerText || '').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').slice(0, 2600), out, box: !!document.querySelector('iframe[src*="challenges.cloudflare"],iframe[src*="hcaptcha.com/captcha"],iframe[src*="recaptcha/api2/bframe"]')?.getBoundingClientRect().height }; };
const DO = ([id, how, val]) => { const e = document.querySelector('[data-cz="' + id + '"]'); if (!e) return false; e.scrollIntoView({ block: 'center' });
  if (how === 'select') { const v = String(val).toLowerCase().trim(), L = [...e.options], o = L.find(o => o.text.trim().toLowerCase() === v || o.value.toLowerCase() === v) || L.find(o => new RegExp('(^|\\D)' + v.replace(/\D/g, '') + '(\\D|$)').test(o.text) && /\d/.test(v)); if (!o) return false; e.value = o.value; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return true; }
  if (how === 'type') { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set; e.focus(); set ? set.call(e, val) : e.value = val; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); e.blur(); return true; }
  for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) e.dispatchEvent(new (t.startsWith('p') ? PointerEvent : MouseEvent)(t, { bubbles: true, cancelable: true, view: window })); e.click(); return true; };
const host = u => { try { return new URL(u).hostname; } catch { return ''; } }, wait = ms => new Promise(r => setTimeout(r, ms)), clock = t => { const m = String(t).match(/\b([01]?\d|2[0-3])[:.h]([0-5]\d)\s*(am|pm)?/i) || String(t).match(/\b(1[0-2]|[1-9])()\s*(am|pm)\b/i); if (!m) return ''; let h = +m[1]; if (/pm/i.test(m[3] || '') && h < 12) h += 12; if (/am/i.test(m[3] || '') && h === 12) h = 0; return String(h).padStart(2, '0') + ':' + (m[2] || '00'); };
const HOW = `You operate a restaurant booking page to find out which times are free. You never book.
Answer with ONE JSON object and nothing else:
{"do":"click","id":"0_12"} press something: a "book a table" button, the number of guests, the month arrow, the day, "search" or "next"
{"do":"select","id":"0_3","value":"2"} choose in a dropdown (select)
{"do":"type","id":"0_4","value":"2027-01-08"} only for date fields or number of guests
{"do":"done","date":"the date as the page writes it","times":["18:30","19:00"]} when the page shows the free times for the right date and guests
{"do":"done","date":"the date as the page writes it","times":[]} when the page says that day is full or closed
{"do":"stop"} when the page has no online booking or asks for something else
Rules: first make sure guests and date are right, then read the times. Do not press a time. Things marked OFF cannot be chosen. If the right day is OFF, the day is full: answer done with no times. Never press confirm, pay or log in. Do not repeat a step that changed nothing.`;
export const look = async ({ page, ask, url, date, time, pax, ms = 38000, log = () => {} }) => {
  const end = Date.now() + ms, D = new Date(date + 'T12:00:00Z'), day = D.getUTCDate(), said = D.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), done = [];
  if (NOGO.test(host(url))) return { k: 'no' };
  const r = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 14000 }); if (r && [401, 403, 429].includes(r.status())) return { k: 'no' };
  // Many booking pages build themselves after they open, so it waits until there is something to press
  for (let i = 0; i < 9; i++) { await wait(i ? 700 : 1200); let n = 0; for (const f of page.frames().slice(0, 8)) n += await f.evaluate(() => [...document.querySelectorAll('button,select,input,[role=button],[role=gridcell],[data-date]')].filter(e => e.getBoundingClientRect().height > 3).length).catch(() => 0); if (n > 3) break; }
  let last = '', gave = 0;
  for (let step = 0; step < 9 && Date.now() < end; step++) {
    const F = page.frames().slice(0, 8), S = []; for (let i = 0; i < F.length; i++) { const h = host(F[i].url()); if (h && NOGO.test(h) && !/google|facebook|instagram/i.test(h)) { const big = i ? await F[i].evaluate(() => innerHeight > 150 && innerWidth > 200).catch(() => false) : true; if (big) return { k: 'no' }; continue; } const s = await F[i].evaluate(SCAN, i).catch(() => null); if (s) S.push([F[i], s]); }
    if (!S.length) return { k: 'none' }; const text = S.map(x => x[1].t).join('\n---\n').slice(0, 4200); if (S.some(x => x[1].box) || WALL.test(text.slice(0, 900))) return { k: 'no' };
    const all = S.flatMap(([f, s]) => s.out.map(o => ({ ...o, f }))), byId = id => all.find(o => o.id === String(id));
    const cookie = step < 3 && all.find(o => NONEED.test(o.t)); if (cookie) { await cookie.f.evaluate(DO, [cookie.id, 'click']).catch(() => {}); await wait(500); step--; if (done.push('closed the cookie box') > 3) step++; continue; }
    const list = all.filter(o => !NEVER.test(o.t)).slice(0, 170).map(o => `${o.id} ${o.k ? '[' + o.k + '] ' : ''}${o.t || o.n || ''}${o.d ? ' {' + o.d + '}' : ''}${o.o ? ' options: ' + o.o.join(' | ') + ' chosen: ' + o.v : ''}${o.on ? ' CHOSEN' : ''}${o.off ? ' OFF' : ''}`).join('\n');
    const now = list + text, same = now === last; last = now;
    let a, raw = ''; try { raw = await ask([{ role: 'system', content: HOW }, { role: 'user', content: `Wanted: ${pax} guests on ${said} (${date}), around ${time}.\nDone so far: ${done.join('; ') || 'nothing'}${same ? '. The last step changed nothing, try something else.' : ''}\n\nPAGE TEXT\n${text}\n\nTHINGS YOU CAN USE\n${list}\n` }]); } catch (e) { return { k: 'late', why: 'model ' + String(e.message).slice(0, 160) }; }
    try { a = JSON.parse(String(raw).replace(/<think>[\s\S]*?<\/think>/g, '').match(/\{[\s\S]*?\}/)[0]); } catch { a = { do: 'none' }; log(step, 'raw ' + String(raw).slice(0, 140)); done.push('the answer was not valid JSON'); }
    log(step, JSON.stringify(a));
    if (a.do === 'stop') { if (gave++ < 2 && step < 4) { log(step, all.length + ' things, ' + text.slice(0, 90).replace(/\s+/g, ' ')); done.push('waited for the page to finish loading'); await wait(2200); continue; } return { k: 'none' }; }
    if (a.do === 'done') {
      // The model's word is not enough. The date and every time must stand on the page
      const ds = String(a.date || ''), okDay = new RegExp('(^|\\D)0?' + day + '(\\D|$)').test(ds) && (text.includes(ds) || all.some(o => (o.on || o.v) && new RegExp('(^|\\D)0?' + day + '(\\D|$)').test(o.t + ' ' + (o.v || '') + ' ' + (o.d || '')))) || all.some(o => o.k.startsWith('input') && o.t.includes(date));
      const open = new Set(all.filter(o => !o.off).flatMap(o => [o.t, ...(o.o || [])]).map(clock).filter(Boolean)), times = [...new Set((a.times || []).map(clock).filter(t => open.has(t)))].sort();
      if (times.length && okDay) return { k: 'ok', times }; if (!(a.times || []).length && (okDay || all.some(o => o.off && (o.d?.startsWith(date) || o.t === String(day))))) return { k: 'ok', times: [] };
      done.push('said done, but the date or the times were not on the page'); continue; }
    const o = byId(a.id); if (!o) { done.push('chose something that is not there'); continue; } if (NEVER.test(o.t)) return { k: 'none' };
    if (a.do === 'type' && (!/date|number|text|tel/.test(o.k) || /mail|name|phone|tel|comment|message/i.test((o.n || '') + o.t) || !/^[\d\s./-]{1,12}$/.test(String(a.value || '')))) { done.push('may not write there'); continue; }
    if (a.do === 'click' && o.k === '' && clock(o.t) && o.t.length < 9) { done.push('a time was visible, times must be read and not pressed'); continue; }
    const ok = await o.f.evaluate(DO, [o.id, a.do, a.value ?? '']).catch(() => true); done.push(`${a.do} "${o.t || o.n || ''}"${a.value ? ' = ' + a.value : ''}${ok ? '' : ' failed'}`); await wait(1300);
  }
  return { k: 'late' };
};
