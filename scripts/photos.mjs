// Collects one picture link per restaurant from the restaurant's own page. Saves links only, never pictures.
import fs from 'node:fs';
const CITIES = { Copenhagen: [55.60, 12.45, 55.75, 12.68], Aarhus: [56.12, 10.13, 56.20, 10.26], London: [51.42, -0.28, 51.58, 0.06], Paris: [48.81, 2.25, 48.91, 2.42], Madrid: [40.37, -3.76, 40.49, -3.62], Barcelona: [41.35, 2.09, 41.45, 2.23], Malaga: [36.68, -4.50, 36.75, -4.33], Oslo: [59.88, 10.64, 59.95, 10.82], Stockholm: [59.29, 17.97, 59.36, 18.13], Lisbon: [38.69, -9.21, 38.77, -9.09], Rome: [41.85, 12.42, 41.94, 12.55], Milan: [45.43, 9.12, 45.51, 9.25], Berlin: [52.45, 13.28, 52.57, 13.50], NewYork: [40.68, -74.02, 40.80, -73.92], Bangkok: [13.70, 100.48, 13.80, 100.62], Tokyo: [35.62, 139.66, 35.72, 139.80] };
const only = (process.argv[2] || '').split(',').filter(Boolean), dir = process.argv[3] || 'photos', wait = ms => new Promise(r => setTimeout(r, ms)), UA = 'Cerino link preview (+https://github.com/madsreuther99-droid/cerino)';
const pub = u => { try { const x = new URL(/^https?:/.test(u) ? u : 'https://' + u); x.protocol = 'https:'; return /\.[a-z]{2,}$/i.test(x.hostname) && !/(^|\.)(google|facebook|instagram|tripadvisor)\./.test(x.hostname) ? x : null; } catch { return null; } };
const og = async u => {
  try {
    const r = await fetch(u, { headers: { accept: 'text/html', 'user-agent': UA }, signal: AbortSignal.timeout(9000) }); if (!r.ok || !/html/.test(r.headers.get('content-type') || '')) return null;
    const rd = r.body.getReader(), d = new TextDecoder(); let t = ''; while (t.length < 250000) { const { done, value } = await rd.read(); if (done) break; t += d.decode(value, { stream: true }); if (/<\/head>/i.test(t)) break; } rd.cancel().catch(() => {});
    const m = t.match(/<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image)["'][^>]*>/i)?.[0].match(/content=["']([^"']+)/i)?.[1]; if (!m) return null;
    const x = new URL(m.replace(/&amp;/g, '&'), r.url); return x.protocol === 'https:' && x.href.length < 500 && !/logo|favicon|icon\b/i.test(x.pathname) ? x.href : null;
  } catch { return null; }
};
fs.mkdirSync(dir, { recursive: true });
for (const [city, b] of Object.entries(CITIES)) {
  if (only.length && !only.includes(city)) continue;
  let E = null; for (let i = 0; !E && i < 4; i++) { try { const r = await fetch(['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter', 'https://overpass-api.de/api/interpreter'][i], { method: 'POST', headers: { 'user-agent': UA, 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ data: `[out:json][timeout:120];nwr[amenity~"^(restaurant|bar|pub|cafe|biergarten)$"][name][~"^(website|contact:website)$"~"."](${b.join(',')});out tags center;` }) }); if (r.ok) E = (await r.json()).elements; else await wait(20000 * (i + 1)); } catch { await wait(20000 * (i + 1)); } }
  if (!E) { console.log(city, 'skipped, the map source did not answer'); continue; }
  const T = new Map(), Q = E.map(e => ({ n: e.tags.name, lat: e.lat ?? e.center?.lat, lon: e.lon ?? e.center?.lon, u: pub(e.tags.website || e.tags['contact:website']) })).filter(x => x.u && x.lat != null), all = Q.length; let hit = 0;
  await Promise.all(Array.from({ length: 50 }, async () => { for (let x; (x = Q.pop());) { const p = await og(x.u); if (p) hit++; const k = Math.floor(x.lat * 10) + '_' + Math.floor(x.lon * 10); if (!T.has(k)) T.set(k, []); T.get(k).push([x.n, +x.lat.toFixed(5), +x.lon.toFixed(5), p || '', x.u.href]); } }));
  for (const [k, l] of T) { const f = `${dir}/${k}.json`; let old = []; try { old = JSON.parse(fs.readFileSync(f)); } catch {} const key = x => x[0] + x[1], m = new Map(old.map(x => [key(x), x])); for (const x of l) m.set(key(x), x[3] ? x : [...x.slice(0, 3), m.get(key(x))?.[3] || '', x[4]]); fs.writeFileSync(f, JSON.stringify([...m.values()].sort((a, b2) => a[0].localeCompare(b2[0])))); }
  console.log(city, all, 'places,', hit, 'pictures'); await wait(5000);
}
