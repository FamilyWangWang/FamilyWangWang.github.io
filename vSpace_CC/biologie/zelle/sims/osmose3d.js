/* Osmosis – lesson L-C01, built on mathe/idee/sims/kit3d.js (ES module).
   keys: zelle 'zwiebel'|'blut' · c salt solution outside in % (0 | 0.9 | 1.8 | 3.6); hide
   Model: salt cannot pass the membrane, water can; inside = 0.9 % at the start for both cells. Final state: inside as
   concentrated as outside, so the volume inside is V = V0 · 0.9 / c (onion: at most V0, the wall holds). For the blood
   cell only words are shown. seen '<zelle>:<c>'; 'zurueck' = onion refilled after it had shrunk.
   Registers window.Sims.osmose3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const vol = c => (c <= 0.9 ? 1 : 0.9 / c);
const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const FEST = { aus: L3('Wasser strömt hinaus, bis es innen so salzig ist wie außen', '水往外流，直到里外一样咸', 'water flows out until it is as salty inside as outside'), gleich: L3('innen und außen gleich konzentriert: Es strömt gleich viel Wasser hinein wie hinaus', '里外浓度相同：流进和流出的水一样多', 'same concentration inside and outside: as much water flows in as out') };
let gezeigt = 1; // size shown at the moment (animated towards the target)
const inst = (k, geo, m, pos) => { const o = new THREE.InstancedMesh(geo, m, Math.max(1, pos.length)), M = new THREE.Matrix4(); pos.forEach((p, i) => { M.makeTranslation(p[0], p[1], p[2]); o.setMatrixAt(i, M); }); o.count = pos.length; o.frustumCulled = false; return o; };

function draw(s, g) {
  const v = vol(s.c), X0 = 22, W = 190;
  g.rect(8, 12, 218, 152, 'fill:#f3f1e6;stroke:var(--line);stroke-width:1');
  if (s.hide) { if (s.zelle === 'zwiebel') [0, 1, 2].forEach(i => { g.rect(X0, 20 + i * 47, W, 42, 'fill:#8e3f86;stroke:#8b8f63;stroke-width:3'); }); else for (let i = 0; i < 6; i++) blutz(g, 50 + (i % 3) * 66, 52 + Math.floor(i / 3) * 68, 0.9); }
  else if (s.zelle === 'zwiebel') {
    const f = Math.cbrt(v), op = 0.55 + 0.45 * (1 - v);
    [0, 1, 2].forEach(i => { const y = 20 + i * 47, w = (W - 6) * f, h = 36 * f; g.rect(X0, y, W, 42, 'fill:#fbfaf2;stroke:#8b8f63;stroke-width:3'); g.s.el('rect', { x: X0 + 3 + (W - 6 - w) * [0.5, 0.3, 0.7][i], y: y + 3 + (36 - h) / 2, width: w, height: h, rx: v < 1 ? 12 * f : 2, style: `fill:#8e3f86;opacity:${op}` }); });
  } else for (let i = 0; i < 6; i++) blutz(g, 50 + (i % 3) * 66, 52 + Math.floor(i / 3) * 68, s.c);
  const z = (y, t, size = 9, col = 'var(--text)', w = 500) => g.tx(236, y, t, size, 'start', col, w);
  z(24, T(L3('Mikroskop', '显微镜', 'microscope')), 10, 'var(--text)', 700);
  if (s.hide) return;
  if (s.zelle === 'zwiebel') { z(50, T(L3('Zellinhalt', '细胞内容物', 'cell content')), 9, 'var(--muted)'); z(68, nz(100 * v, 0) + ' %', 16, 'var(--text)', 700); z(82, T(L3('der Anfangsgröße', '（与开始相比）', 'of its first size')), 8.5, 'var(--muted)'); }
  z(112, T(L3('Salz außen', '外面的盐', 'salt outside')), 9, 'var(--muted)'); z(128, nz(s.c, 1) + ' %', 13, COL.blue, 700);
}
function blutz(g, x, y, c) {
  if (c === 0) { g.s.el('circle', { cx: x, cy: y, r: 24, style: 'fill:none;stroke:#d9a29a;stroke-width:1.2;stroke-dasharray:14 5' }); for (let i = 0; i < 9; i++) g.dot(x + 32 * Math.cos(i * 2.4) * (i % 3 + 1) / 3, y + 28 * Math.sin(i * 2.4) * (i % 3 + 1) / 3, '#d98a80', 1.6); return; }
  const r = c === 0.9 ? 24 : c === 1.8 ? 20 : 17, zk = c === 0.9 ? 0 : 0.13, p = []; for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283, q = r * (1 + zk * Math.sin(a * 11)); p.push([x + q * Math.cos(a), y + q * Math.sin(a)]); }
  g.poly(p, 'fill:#c44832;opacity:.85'); if (!zk) g.s.el('circle', { cx: x, cy: y, r: 9, style: 'fill:#e08e7e' });
}
const LX = 1.05, HY = 0.42, DZ = 0.42, Y = 0.36;
function build(s, k) {
  const c = s.hide ? 0.9 : s.c, r = rnd(991), zw = s.zelle === 'zwiebel', v = vol(c), f = zw ? Math.cbrt(v) : c === 0 ? 1.12 : c === 0.9 ? 1 : c === 1.8 ? 0.88 : 0.78;
  const B = [1.7, 0.72, 0.86];
  k.box(B[0] + 0.03, 0.02, B[2] + 0.03, 0x59636b, 0, 0.01, 0);
  const tank = k.box(B[0], B[1], B[2], k.glass(0xa9d3ea, 0.16), 0, 0.02 + B[1] / 2, 0); tank.renderOrder = 3;
  const grp = new THREE.Group(); grp.position.set(0, Y, 0); k.dyn.add(grp);
  const put = (geo, m) => { const o = new THREE.Mesh(geo, m); grp.add(o); return o; };
  const salz = k.mat(0xf2f2ee, { roughness: 0.3, emissive: 0x777770, emissiveIntensity: 0.4 }), innen = k.mat(0xf2f2ee, { roughness: 0.3, emissive: 0x777770, emissiveIntensity: 0.4 }), pg = () => new THREE.BoxGeometry(0.018, 0.018, 0.018);
  let inside;
  if (zw) {
    // wall frame: transparent plates with firm edges
    const wa = k.glass(0xb7ab62, 0.2), e = k.mat(0x9a8f5a), hx = LX / 2, hy = HY / 2, hz = DZ / 2;
    k.box(LX, HY, DZ, wa, 0, Y, 0).renderOrder = 2;
    [-1, 1].forEach(a => [-1, 1].forEach(b => { k.rod(V(-hx, Y + a * hy, b * hz), V(hx, Y + a * hy, b * hz), 0.013, e.clone()); k.rod(V(a * hx, Y - hy, b * hz), V(a * hx, Y + hy, b * hz), 0.013, e.clone()); k.rod(V(a * hx, Y + b * hy, -hz), V(a * hx, Y + b * hy, hz), 0.013, e.clone()); }));
    const geo = new THREE.SphereGeometry(1, 48, 32), P = geo.attributes.position, n = 7; // rounded box as superellipsoid
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = Math.pow(Math.abs(x) ** n + Math.abs(y) ** n + Math.abs(z) ** n, -1 / n); P.setXYZ(i, x * q * (LX / 2 - 0.012), y * q * (HY / 2 - 0.012), z * q * (DZ / 2 - 0.012)); } geo.computeVertexNormals();
    put(geo, new THREE.MeshStandardMaterial({ color: 0x8e3f86, transparent: true, opacity: 0.42 + 0.25 * (1 - v), roughness: 0.4, depthWrite: false })).renderOrder = 1;
    const kern = put(new THREE.SphereGeometry(0.06, 24, 16), k.mat(0x4b2a6b)); kern.position.set(-0.3, 0.02, 0.06);
    inside = (x, y, z, q) => Math.abs(x) < LX / 2 * q && Math.abs(y - Y) < HY / 2 * q && Math.abs(z) < DZ / 2 * q;
    const p = []; while (p.length < 26) p.push([(r() - 0.5) * LX * 0.88, (r() - 0.5) * HY * 0.8, (r() - 0.5) * DZ * 0.8]); grp.add(inst(k, pg(), innen, p));
  } else {
    const R = 0.27, burst = c === 0, zk = c > 0.9, pts = []; for (let i = 0; i <= 30; i++) { const x = i / 30, h = Math.sqrt(1 - x * x) * (0.13 + 0.42 * x * x) * 0.8; pts.push(new THREE.Vector2(x * R, h * R)); } for (let i = 29; i >= 0; i--) pts.push(new THREE.Vector2(pts[i].x, -pts[i].y));
    let geo;
    if (burst) geo = new THREE.SphereGeometry(R, 48, 30, 0, Math.PI * 1.55); else if (!zk) geo = new THREE.LatheGeometry(pts, 60);
    else { geo = new THREE.SphereGeometry(R * 0.8, 72, 48); const P = geo.attributes.position, N = 46, d = []; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + 0.5) / N, q = Math.sqrt(1 - y * y), a = i * 2.39996; d.push(V(q * Math.cos(a), y, q * Math.sin(a))); } for (let i = 0; i < P.count; i++) { const u = V(P.getX(i), P.getY(i), P.getZ(i)).normalize(); let b = 0; d.forEach(e => { b = Math.max(b, e.dot(u)); }); const q = R * 0.78 * (1 + 0.3 * Math.exp(-(1 - b) * 90)); P.setXYZ(i, u.x * q, u.y * q * 0.8, u.z * q); } }
    geo.computeVertexNormals();
    const o = put(geo, k.mat(burst ? 0xe6a79d : 0xc0392b, { side: THREE.DoubleSide, roughness: 0.45, transparent: burst, opacity: burst ? 0.5 : 1 })); if (!zk) o.rotation.set(0.75, 0.3, 0);
    inside = (x, y, z, q) => Math.hypot(x, y - Y, z) < R * 1.1 * q;
    if (burst) { const p = []; for (let i = 0; i < 90; i++) { const a = r() * 6.283, q = 0.1 + 0.5 * r(); p.push([q * Math.cos(a) * 1.25, Y + (r() - 0.5) * 0.5, q * Math.sin(a) * 0.65]); } k.dyn.add(inst(k, new THREE.SphereGeometry(0.014, 10, 8), k.mat(0xc0392b), p)); }
  }
  const p = [], N = Math.round(26 / (LX * HY * DZ) * B[0] * B[1] * B[2] * c / 0.9); for (let i = 0; i < N; i++) { const x = (r() - 0.5) * B[0] * 0.97, y = 0.03 + r() * B[1] * 0.95, z = (r() - 0.5) * B[2] * 0.97; if (!inside(x, y, z, f)) p.push([x, y, z]); } k.dyn.add(inst(k, pg(), salz, p));
  if (s.hide) gezeigt = 1;
  grp.scale.setScalar(gezeigt);
  const pf = [], out = c > 0.9, m = () => k.mat(0x2f7fc4, { transparent: true, opacity: 0.9 });
  if (!s.hide && c !== 0.9 && !(c === 0 && !zw)) [[-1, 0], [1, 0], [0, 1]].forEach(([x, y]) => { const rx = zw ? LX / 2 : 0.27, ry = zw ? HY / 2 : 0.24, a = V(x * (rx * f - 0.05), Y + y * (ry * f - 0.05), 0.02), b = V(x * (rx + 0.17), Y + y * (ry + 0.13), 0.02); pf.push(k.arrow(out ? a : b, out ? b : a, 0.011, m())); });
  if (!s.hide) { if (zw) { k.label(V(LX / 2, Y + HY / 2, DZ / 2), T(L3('Zellwand', '细胞壁', 'cell wall'))); k.label(V(-0.2, Y + HY / 2 * f - 0.03, DZ / 2 * f), T(L3('Zellinhalt mit Membran', '细胞内容物（带细胞膜）', 'cell content with membrane'))); } else if (c === 0) k.label(V(0, Y + 0.3, 0), T(L3('geplatzt', '破裂', 'burst'))); }
  return { grp, ziel: f };
}
const modell = {
  cam: [V(0.55, 0.95, 1.75), V(0, 0.33, 0)], schem: L3('Blick durchs Mikroskop', '显微镜视野', 'View through the microscope'),
  init: { zelle: 'zwiebel', c: 0.9 },
  ctl: {
    zelle: { t: 'seg', label: L3('Zelle', '细胞', 'Cell'), opts: [['zwiebel', L3('rote Zwiebel', '红洋葱', 'red onion')], ['blut', L3('rotes Blutkörperchen', '红细胞', 'red blood cell')]] },
    c: { t: 'seg', many: true, label: L3('Flüssigkeit außen', '外面的液体', 'Liquid outside'), opts: [[0, L3('reines Wasser', '纯水', 'pure water')], [0.9, L3('0,9 % Salz', '0.9 % 盐', '0.9 % salt')], [1.8, L3('1,8 % Salz', '1.8 % 盐', '1.8 % salt')], [3.6, L3('3,6 % Salz', '3.6 % 盐', '3.6 % salt')]] }
  },
  see: s => { if (s.hide) return []; const o = [s.zelle + ':' + s.c]; if (s.zelle === 'zwiebel' && s.c <= 0.9 && (s.seen.includes('zwiebel:1.8') || s.seen.includes('zwiebel:3.6'))) o.push('zurueck'); return o; },
  ro: s => {
    const zw = s.zelle === 'zwiebel'; if (s.c === 0.9) return T(FEST.gleich);
    if (s.c > 0.9) return T(FEST.aus) + ' · ' + (zw ? fill(L3('Zellinhalt noch {p} %', '细胞内容物只剩 {p} %', 'cell content only {p} %'), { p: nz(100 * vol(s.c), 0) }) : T(L3('die Zelle schrumpft und wird zackig', '细胞皱缩，表面带刺', 'the cell shrinks and becomes spiky')));
    return zw ? T(L3('Wasser drängt hinein, aber die feste Zellwand hält dagegen: Die Zelle ist prall', '水往里挤，但坚固的细胞壁顶住了：细胞饱满', 'water pushes in, but the firm cell wall holds: the cell is taut')) : T(L3('Wasser strömt hinein, die Zelle schwillt an und platzt: Sie hat keine Zellwand', '水流入，细胞胀大并破裂：它没有细胞壁', 'water flows in, the cell swells and bursts: it has no cell wall'));
  },
  draw, build,
  frame(s, dt, o) { const d = o.ziel - gezeigt; if (Math.abs(d) < 0.001) gezeigt = o.ziel; else gezeigt += d * Math.min(1, dt * 1.6); o.grp.scale.setScalar(gezeigt); }
};
window.Sims = window.Sims || {};
window.Sims.osmose3d = makeSim({ modell });
