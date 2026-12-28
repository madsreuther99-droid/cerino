// How high the buildings stand around a place, in 72 directions, seen from the street outside its door.
// With that one line of numbers the phone knows if there is sun there at any minute of any day. Buildings are from OpenStreetMap through OpenFreeMap
const TW = 40075016.686, R = Math.PI / 180;
export const tileAt = (la, lo, z = 14) => { const n = 2 ** z, s = Math.sin(la * R); return [(lo + 180) / 360 * n, (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n]; };
// Reads only the building layer of a vector tile. Gives rings in tile units and their height in metres
export const houses = buf => {
  const b = new Uint8Array(buf), dv = new DataView(b.buffer, b.byteOffset, b.byteLength), td = new TextDecoder(); let p = 0;
  const vi = () => { let r = 0, m = 1, x; do { x = b[p++]; r += (x & 127) * m; m *= 128; } while (x > 127); return r; }, skip = t => { if (t === 0) vi(); else if (t === 1) p += 8; else if (t === 2) { const n = vi(); p += n; } else p += 4; };
  const out = [];
  while (p < b.length) { const h = vi(); if (h >> 3 !== 3) { skip(h & 7); continue; } const end = vi() + p, from = p; let name = '';
    while (p < end) { const k = vi(); if (k >> 3 === 1) { const n = vi(); name = td.decode(b.subarray(p, p + n)); break; } skip(k & 7); }
    if (name !== 'building') { p = end; continue; } p = from; const F = [], K = [], V = []; let ext = 4096;
    while (p < end) { const k = vi(), f = k >> 3; if (f === 2) { const n = vi(); F.push([p, p + n]); p += n; } else if (f === 3) { const n = vi(); K.push(td.decode(b.subarray(p, p + n))); p += n; } else if (f === 4) { const e = vi() + p; let v = null; while (p < e) { const q = vi(), g = q >> 3; if (g === 2) { v = dv.getFloat32(p, true); p += 4; } else if (g === 3) { v = dv.getFloat64(p, true); p += 8; } else if (g === 4 || g === 5) v = vi(); else if (g === 6) { const n = vi(); v = n % 2 ? -(n + 1) / 2 : n / 2; } else skip(q & 7); } V.push(v); } else if (f === 5) ext = vi(); else skip(k & 7); }
    const kh = K.indexOf('render_height');
    for (const [s, e] of F) { p = s; let hgt = 8, geo = null; while (p < e) { const k = vi(), f = k >> 3; if (f === 2) { const q = vi() + p; while (p < q) { const a = vi(), v = vi(); if (a === kh && V[v] > 0) hgt = V[v]; } } else if (f === 4) { const n = vi(); geo = [p, p + n]; p += n; } else skip(k & 7); }
      if (!geo) continue; p = geo[0]; let x = 0, y = 0, ring = null; const zz = () => { const n = vi(); return n % 2 ? -(n + 1) / 2 : n / 2; };
      while (p < geo[1]) { const c = vi(), op = c & 7; let n = c >> 3; if (op === 7) { ring = null; continue; } while (n--) { x += zz(); y += zz(); if (op === 1) out.push({ h: hgt, r: ring = [[x / ext, y / ext]] }); else ring?.push([x / ext, y / ext]); } } }
    p = end; }
  return out; };
const inside = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
// H holds buildings in metres around the place, x east and y north, and the place itself is 0,0
export const horizon = H => {
  const N = H.filter(o => { let a = 1e9; for (const q of o.r) a = Math.min(a, Math.abs(q[0]) + Math.abs(q[1])); return a < 340 || inside(o.r, 0, 0); }), out = (x, y) => !N.some(o => inside(o.r, x, y));
  // The nearest open ground around the point is the street or the yard by the door. Three spots there, and the middle answer counts
  const S = []; for (let k = 0; k < 24; k++) { const a = k * 15 * R, dx = Math.sin(a), dy = Math.cos(a); for (let d = 0; d <= 45; d += 1.5) if (out(dx * d, dy * d)) { S.push([d, dx * (d + 3), dy * (d + 3)]); break; } }
  const P = S.sort((a, b) => a[0] - b[0]).filter(s => out(s[1], s[2])).slice(0, 3); if (!P.length) return null;
  const E = P.map(([, x, y]) => { const m = new Float64Array(72); for (const o of N) for (let i = 0; i < o.r.length; i++) { const a = o.r[i], b = o.r[(i + 1) % o.r.length], ax = a[0] - x, ay = a[1] - y, ex = b[0] - a[0], ey = b[1] - a[1]; let t0 = Math.atan2(ax, ay) / R, dt = ((Math.atan2(ax + ex, ay + ey) / R - t0 + 540) % 360) - 180; if (dt < 0) { t0 += dt; dt = -dt; }
      for (let q = Math.ceil(t0 / 5); q <= (t0 + dt) / 5; q++) { const g = q * 5 * R, dx = Math.sin(g), dy = Math.cos(g), z = dx * ey - dy * ex; if (Math.abs(z) < 1e-9) continue; const s = (ax * ey - ay * ex) / z; if (s > .3) { const v = Math.atan((o.h - 1.2) / s) / R, i72 = ((q % 72) + 72) % 72; if (v > m[i72]) m[i72] = v; } } } return m; });
  let s = ''; for (let i = 0; i < 72; i++) { const v = E.map(m => m[i]).sort((a, b) => a - b)[E.length >> 1]; s += String.fromCharCode(48 + Math.max(0, Math.min(45, Math.round(v / 2)))); } return s; };
// T is a list of [tile x, tile y, houses]. Answers for one place
export const around = (T, la, lo) => { const [X, Y] = tileAt(la, lo), m = TW * Math.cos(la * R) / 2 ** 14, H = []; for (const [tx, ty, L] of T) for (const o of L) { const q = o.r[0], a = (tx + q[0] - X) * m, b = (Y - ty - q[1]) * m; if (Math.abs(a) > 420 || Math.abs(b) > 420) continue; H.push({ h: o.h, r: o.r.map(z => [(tx + z[0] - X) * m, (Y - ty - z[1]) * m]) }); } return horizon(H); };
