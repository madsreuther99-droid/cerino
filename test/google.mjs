// Google login without a secret, against a stand-in for Google
import http from 'node:http'; import { spawn } from 'node:child_process'; import assert from 'node:assert/strict';
let revoked = 0, asks = 0, auth = '';
const g = http.createServer((q, s) => { const u = new URL(q.url, 'http://x'), j = o => { s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(o)); };
  if (u.pathname.endsWith(':initiate')) { auth = q.headers.authorization; return j(auth.includes('bad') ? { error: { message: 'no' } } : { archiveJobId: 'job1', accessType: 'ACCESS_TYPE_TIME_BASED' }); }
  if (u.pathname.endsWith('/portabilityArchiveState')) return j(asks++ ? { state: 'COMPLETE', urls: ['http://127.0.0.1:8795/zip'] } : { state: 'IN_PROGRESS' });
  if (u.pathname === '/revoke') { revoked++; return j({}); } s.end('zipzip'); }).listen(8795);
const w = spawn('npx', ['wrangler', 'dev', '--port', '8794', '--ip', '127.0.0.1', '--persist-to', '/tmp/cerino-g' + Date.now(), '--var', 'GOOGLE_CLIENT_ID:g', '--var', 'GOOGLE_BASE:http://127.0.0.1:8795'], { stdio: 'ignore', detached: true });
const B = 'http://127.0.0.1:8794/api/google/', f = (p, o = {}) => fetch(B + p, { redirect: 'manual', ...o }), post = (p, b, c) => f(p, { method: 'POST', headers: { 'content-type': 'application/json', cookie: c }, body: JSON.stringify(b || {}) });
try {
  for (let i = 0; i < 60; i++) try { await fetch('http://127.0.0.1:8794/api/caps'); break; } catch { await new Promise(r => setTimeout(r, 500)); }
  const a = await f('start'), to = new URL(a.headers.get('location')), ck = a.headers.get('set-cookie').split(';')[0], st = to.searchParams.get('state'), T = 'ya29.' + 'a'.repeat(40);
  assert.equal(to.searchParams.get('response_type'), 'token'); assert.equal(to.searchParams.get('redirect_uri'), B + 'callback');
  assert.match(await (await f('callback')).text(), /google\/token/);
  assert.equal((await post('token', { token: T, state: 'wrong' }, ck)).status, 401); assert.equal((await post('token', { token: T, state: st }, 'gi=')).status, 401);
  assert.equal((await post('token', { token: 'bad' + T, state: st }, ck)).status, 502);
  assert.equal((await post('token', { token: T, state: st }, ck)).status, 200); assert.equal(auth, 'Bearer ' + T);
  assert.equal((await (await f('status', { headers: { cookie: ck } })).json()).state, 'waiting');
  assert.equal(await (await f('status', { headers: { cookie: ck } })).text(), 'zipzip'); assert.equal(revoked, 0);
  assert.equal((await (await post('again', {}, ck)).json()).state, 'fresh');
  const q = await f('start?quiet=1', { headers: { cookie: ck } }), qs = new URL(q.headers.get('location')).searchParams; assert.equal(qs.get('prompt'), 'none'); assert.equal(qs.get('state'), st + '.q');
  assert.equal((await post('token', { token: T, state: st + '.q' }, ck)).status, 200);
  const M = 'http://127.0.0.1:8794/api/move', big = { l: Array.from({ length: 5000 }, (_, i) => ({ name: 'Plads ø ' + i, address: 'x'.repeat(150) })), g: '1' }, mv = (p, o) => fetch(M + p, { method: 'POST', headers: { cookie: ck }, ...o });
  const { code } = await (await mv('', { body: JSON.stringify(big) })).json(), got = await fetch(M + '/' + code, { method: 'POST' }); assert.deepEqual(await got.json(), big); assert.match(got.headers.get('set-cookie'), new RegExp(ck)); assert.equal((await fetch(M + '/' + code, { method: 'POST' })).status, 404); assert.equal((await mv('', { body: '{"l":[]}' })).status, 400);
  assert.equal((await post('out', {}, ck)).status, 204); assert.equal(revoked, 1);
  console.log('Google login without a secret passed');
} catch (e) { console.error(e); process.exitCode = 1; } finally { try { process.kill(-w.pid); } catch {} g.close(); g.closeAllConnections(); }
