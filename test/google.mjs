// Google login without a secret, against a stand-in for Google
import http from 'node:http'; import { spawn } from 'node:child_process'; import assert from 'node:assert/strict';
let revoked = 0, asks = 0, auth = '';
const g = http.createServer((q, s) => { const u = new URL(q.url, 'http://x'), j = o => { s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(o)); };
  if (u.pathname.endsWith(':initiate')) { auth = q.headers.authorization; return j(auth.includes('bad') ? { error: { message: 'no' } } : { archiveJobId: 'job1', accessType: 'ACCESS_TYPE_TIME_BASED' }); }
  if (u.pathname.endsWith('/portabilityArchiveState')) return j(asks++ ? { state: 'COMPLETE', urls: ['http://127.0.0.1:8795/zip'] } : { state: 'IN_PROGRESS' });
  if (u.pathname === '/v1/places:searchText') { s.statusCode = q.headers['x-goog-api-key'] === 'AIza' + 'g'.repeat(35) ? 200 : 403; return j({ places: [{ id: 'x' }] }); }
  if (u.pathname === '/tokeninfo') { const t = u.searchParams.get('access_token'); return j(t.includes('fremmed') ? { aud: 'another-app', sub: '111' } : { aud: 'g', sub: t.includes('to') ? '222' : '111', email: t.includes('to') ? 'Jo.Se+x@gmail.com' : 'mads@gmail.com', email_verified: 'true' }); }
  if (u.pathname === '/revoke') { revoked++; return j({}); } s.end('zipzip'); }).listen(8795);
const w = spawn('npx', ['wrangler', 'dev', '-c', 'test/wrangler.jsonc', '--port', '8794', '--ip', '127.0.0.1', '--persist-to', '/tmp/cerino-g' + Date.now(), '--var', 'GOOGLE_CLIENT_ID:g', '--var', 'PLACES_BASE:http://127.0.0.1:8795', '--var', 'SETUP_HASH:7d9a5429059daa4c3c9e261ee280b045c31ca36c82a415dba9eb233b4a410d26', '--var', 'LIST_BASE:http://127.0.0.1:1', '--var', 'GOOGLE_BASE:http://127.0.0.1:8795'], { stdio: 'ignore', detached: true });
const B = 'http://127.0.0.1:8794/api/google/', f = (p, o = {}) => fetch(B + p, { redirect: 'manual', ...o }), post = (p, b, c) => f(p, { method: 'POST', headers: { 'content-type': 'application/json', cookie: c }, body: JSON.stringify(b || {}) });
try {
  for (let i = 0; i < 60; i++) try { await fetch('http://127.0.0.1:8794/api/caps'); break; } catch { await new Promise(r => setTimeout(r, 500)); }
  const lg = async t => { const a = await f('start'), to = new URL(a.headers.get('location')).searchParams, ck = a.headers.get('set-cookie').split(';')[0]; assert.equal(to.get('scope'), 'openid email'); return [ck, (await post('who', { token: 'ya29.' + t + 'a'.repeat(40), state: to.get('state') }, ck)).status]; };
  const M1 = 'http://127.0.0.1:8794/api/me', [k1, s1w] = await lg('en'), [k2] = await lg('en'), [c3] = await lg('to'), [, s4] = await lg('fremmed'); assert.equal(s1w, 200); assert.equal(s4, 401);
  assert.equal((await fetch(M1)).status, 401); assert.equal((await fetch(M1, { method: 'POST', headers: { cookie: k1 }, body: JSON.stringify({ l: [{ name: 'ø'.repeat(9) }] }) })).status, 200); assert.equal((await fetch(M1, { method: 'POST', headers: { cookie: k2 }, body: JSON.stringify({ l: [{ name: 'x' }], at: 5 }) })).status, 409);
  assert.equal((await (await fetch(M1, { headers: { cookie: k2 } })).json()).l[0].name, 'ø'.repeat(9)); assert.equal((await (await fetch(M1, { headers: { cookie: c3 } })).json()).l.length, 0);
  const su = async (code, key, c) => (await fetch('http://127.0.0.1:8794/api/setup', { method: 'POST', headers: { cookie: c || '' }, body: JSON.stringify({ code, key }) })).status, GK = 'AIza' + 'g'.repeat(35), CD = 'testkode-1234567890', caps = async () => (await (await fetch('http://127.0.0.1:8794/api/caps')).json()).photos;
  assert.equal(await su(CD, GK), 401); assert.equal(await su('forkert-kode-12345', GK, k1), 403); assert.equal(await su(CD, 'nej', k1), 400); assert.equal(await su(CD, 'AIza' + 'x'.repeat(35), k1), 400); assert.equal(await caps(), false); assert.equal(await su(CD, GK, k1), 200); assert.equal(await caps(), true); assert.equal(await su(CD, GK, c3), 403); assert.equal(await su(CD, GK, k2), 200);
  assert.equal((await post('who', { token: 'ya29.' + 'a'.repeat(40), state: 'x.w' }, k1)).status, 401); assert.equal((await post('out?all=1', {}, k1)).status, 204); assert.equal((await (await fetch(M1, { headers: { cookie: k2 } })).json()).l.length, 0); revoked = 0;
  const a = await f('start?places=1', { headers: { cookie: c3 } }), to = new URL(a.headers.get('location')), ck = a.headers.get('set-cookie').split(';')[0], st = to.searchParams.get('state'), T = 'ya29.' + 'a'.repeat(40);
  assert.equal(to.searchParams.get('response_type'), 'token'); assert.equal(to.searchParams.get('redirect_uri'), B + 'callback');
  assert.match(await (await f('callback')).text(), /google\/token/);
  assert.equal((await post('token', { token: T, state: 'wrong' }, ck)).status, 401); assert.equal((await post('token', { token: T, state: st }, 'gi=')).status, 401);
  assert.equal((await post('token', { token: 'bad' + T, state: st }, ck)).status, 502);
  assert.equal((await post('token', { token: T, state: st }, ck)).status, 200); assert.equal(auth, 'Bearer ' + T);
  assert.equal((await (await f('status', { headers: { cookie: ck } })).json()).state, 'waiting');
  assert.equal(await (await f('status', { headers: { cookie: ck } })).text(), 'zipzip'); assert.equal(revoked, 0);
  assert.equal((await (await post('again', {}, ck)).json()).state, 'fresh'); assert.equal((await (await post('again', {}, c3)).json()).state, 'fresh');
  const q = await f('start?quiet=1', { headers: { cookie: ck } }), qs = new URL(q.headers.get('location')).searchParams; assert.equal(qs.get('prompt'), 'none'); assert.equal(qs.get('state'), st + '.q');
  assert.equal((await post('token', { token: T, state: st + '.q' }, ck)).status, 200);
  const M = 'http://127.0.0.1:8794/api/move', big = { l: Array.from({ length: 5000 }, (_, i) => ({ name: 'Plads ø ' + i, address: 'x'.repeat(150) })), g: '1' }, mv = (p, o) => fetch(M + p, { method: 'POST', headers: { cookie: ck }, ...o });
  const { code } = await (await mv('', { body: JSON.stringify(big) })).json(), got = await fetch(M + '/' + code, { method: 'POST' }); assert.deepEqual(await got.json(), big); assert.match(got.headers.get('set-cookie'), new RegExp(ck)); assert.equal((await fetch(M + '/' + code, { method: 'POST' })).status, 404); assert.equal((await mv('', { body: '{"l":[]}' })).status, 400);
  const H = 'http://127.0.0.1:8794/api/', pj = (p, b, h = {}) => fetch(H + p, { method: 'POST', headers: h, body: typeof b === 'string' || b instanceof Uint8Array ? b : JSON.stringify(b) }), id = 'AbCdEfGhIjKlMnOpQrStUvWx1234', L0 = Array.from({ length: 1426 }, (_, i) => ({ name: 'Sted ' + i, address: 'Gade ' + i, city: 'Paris', lat: 48.8, lon: 2.3, cid: '12:' + i, note: 'privat' }));
  assert.equal((await pj('shelf', { id, title: 'Restaurant', l: L0 })).status, 200); const sh = await (await fetch(H + 'list?id=' + id)).json(); assert.equal(sh.l.length, 1426); assert.equal(sh.title, 'Restaurant'); assert.equal(sh.l[0].note, undefined);
  assert.equal((await pj('shelf', { id, title: 'x', l: [{ name: 'Spam' }] })).status, 409); assert.equal((await pj('shelf', { id, title: 'Restaurant', l: [...L0, { name: 'Ny' }] })).status, 200); assert.equal((await (await fetch(H + 'list?id=' + id)).json()).l.length, 1427);
  const im = new Uint8Array(5000).fill(7); im[0] = 255; im[1] = 216; const cu = 'cover?name=Bar+Mut&city=Barcelona', s1 = { 'x-secret': 'a'.repeat(20) }, s2 = { 'x-secret': 'b'.repeat(20) };
  const c1 = await (await pj(cu, im, s1)).json(); assert.match(c1.url, /cover\?k=bar%20mut/); assert.equal((await pj(cu, im, s2)).status, 409); assert.equal((await pj(cu, 'x'.repeat(3000), s1)).status, 400); const g1 = await fetch(c1.url); assert.equal(g1.headers.get('content-type'), 'image/jpeg'); assert.equal((await g1.arrayBuffer()).byteLength, 5000);
  const mm = await (await pj('imgs', { l: [{ name: 'Bar Mut', city: 'Barcelona' }] })).json(); assert.equal(mm.l[0].url, c1.url); assert.equal((await pj('cover/report?k=bar%20mut%7Cbarcelona', {})).status, 200);
  assert.equal((await post('out', {}, ck)).status, 204); assert.equal(revoked, 1);
  console.log('Google login without a secret passed');
} catch (e) { console.error(e); process.exitCode = 1; } finally { try { process.kill(-w.pid); } catch {} g.close(); g.closeAllConnections(); }
