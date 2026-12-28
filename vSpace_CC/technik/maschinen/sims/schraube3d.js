/* Screw – lesson TM-B04, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'wickel' (paper ramp round a cylinder, w 0…100 %) | 'heben' (screw jack, load 5000 N, lever 20 cm, mean radius 10 mm: p pitch 2…20 mm, u turns, los = let go)
   seen 'w' when wrapped · 'h:<p>' when lifted 40 mm · 'r:<p>' slips back / 'f:<p>' stays after letting go      numbers from technik/shared/mechanik.js (friction 0.15)
   Registers window.Sims.schraube3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { schraube } from '../../shared/mechanik.js';
import { gruppe, hinein } from '../../shared/teile.js';
const hub = s => Math.min(40, s.p * s.u), uhr = { t: 0 }, weg = s => s.los && hub(s) > 0 && !schraube(s.p).haelt;
const modell = {
  cam: [V(0.55, 1.05, 2.45), V(0, 0.6, 0)], schem: L3('Kraft am Hebel und Weg', '手柄上的力和路程', 'Force on the lever and distance'),
  init: { teil: 'wickel', w: 0, p: 4, u: 0, los: false },
  ctl: {
    w: { t: 'sl', min: 0, max: 100, step: 5, fmt: v => `${v} %`, label: L3('Papier aufwickeln', '把纸卷上去', 'Wrap the paper'), vis: s => s.teil === 'wickel' },
    p: { t: 'sl', min: 2, max: 20, step: 2, fmt: v => `${v} mm`, label: L3('Ganghöhe', '螺距', 'Pitch'), vis: s => s.teil === 'heben', on: s => { s.los = false; s.u = 0; } },
    u: { t: 'sl', min: 0, max: 20, step: 0.5, fmt: v => nz(v, 1), label: L3('Umdrehungen am Hebel', '手柄转的圈数', 'Turns of the lever'), vis: s => s.teil === 'heben', on: s => { s.los = false; } },
    los: { t: 'tog', label: L3('Hebel loslassen', '松开手柄', 'Let go of the lever'), vis: s => s.teil === 'heben' }
  },
  see: s => (s.hide ? [] : s.teil === 'wickel' ? (s.w === 100 ? ['w'] : []) : [...(hub(s) >= 40 ? ['h:' + s.p] : []), ...(s.los && hub(s) > 0 ? [(schraube(s.p).haelt ? 'f:' : 'r:') + s.p] : [])]),
  ro(s) {
    if (s.teil === 'wickel') return T(s.w === 100 ? L3('Aus der Rampe ist eine Schraube geworden.', '斜坡变成了螺旋。', 'The ramp has become a screw.') : L3('Ein Papierdreieck: eine lange, flache Rampe.', '一个纸三角形：一段又长又缓的斜坡。', 'A paper triangle: a long, gentle ramp.'));
    if (s.los && hub(s) > 0) return T(schraube(s.p).haelt ? L3('Nichts bewegt sich: Die Reibung hält die Last.', '纹丝不动：摩擦力撑住了重物。', 'Nothing moves: friction holds the load.') : L3('Die Schraube dreht sich zurück, die Last sinkt.', '螺杆倒转，重物下沉。', 'The screw turns back, the load sinks.'));
    return fill(L3('Gehoben: {h} mm mit {u} Umdrehungen', '升高 {h} mm，转了 {u} 圈', 'Lifted: {h} mm with {u} turns'), { h: nz(hub(s), 0), u: nz(hub(s) / s.p, 1) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'wickel') { g.poly([[40, 140], [300, 140], [40, 40]], 'fill:color-mix(in srgb, var(--accent, #b8862b) 18%, transparent);stroke:none'); g.line(40, 40, 300, 140, `stroke:${COL.red};stroke-width:3`); g.line(40, 40, 40, 140, 'stroke:var(--text);stroke-width:1.6'); g.line(40, 140, 300, 140, 'stroke:var(--text);stroke-width:1.6'); [1, 2].forEach(i => g.line(40 + i * 86.7, 140, 40 + i * 86.7, 140 - 100 * (1 - i / 3), 'stroke:var(--muted);stroke-dasharray:3 3')); g.tx(170, 158, T(L3('drei Umfänge des Zylinders', '圆柱周长的三倍', 'three times round the cylinder')), 10, 'middle', 'var(--text)'); return; }
    const w = schraube(s.p), R = [[L3('Handkraft ohne Reibung', '没有摩擦时手的力', 'force of the hand without friction'), w.ideal, COL.blue], [L3('Handkraft mit Reibung', '有摩擦时手的力', 'force of the hand with friction'), w.echt, COL.red]]; R.forEach(([n, v, c], i) => { const y = 26 + i * 44; g.tx(14, y, T(n), 10, 'start', 'var(--text)', 700); g.rect(14, y + 7, v / 125 * 240, 14, `fill:${c}`); g.tx(20 + v / 125 * 240, y + 18, `${nz(v, 0)} N`, 10, 'start', 'var(--text)', 700); });
    g.tx(14, 122, fill(L3('Weg der Hand: {m} m', '手走的路：{m} m', 'Path of the hand: {m} m'), { m: nz(hub(s) / s.p * 2 * Math.PI * 0.2, 1) }), 10, 'start', 'var(--text)', 700); g.tx(14, 140, fill(L3('Last: 5000 N, gehoben um {h} mm', '重物：5000 N，升高 {h} mm', 'Load: 5000 N, lifted by {h} mm'), { h: nz(hub(s), 0) }), 10, 'start', 'var(--text)', 700); g.tx(14, 158, fill(L3('Steigung des Gewindes: {w}°', '螺纹的倾角：{w}°', 'Slope of the thread: {w}°'), { w: nz(w.winkel, 1) }), 10, 'start', 'var(--muted)', 700);
  },
  build(s, k) {
    uhr.t = 0; k.box(1.5, 0.03, 0.8, 0x5b6670, 0, 0.015, 0);
    if (s.teil === 'wickel') {
      const R = 0.13, H = 0.72, L = 3 * 2 * Math.PI * R, zu = (s.hide ? 0 : s.w / 100) * L, x0 = -0.35, y0 = 0.04, N = 180, P = (u, v) => { if (u <= zu) { const a = (zu - u) / R; return V(x0 - R * Math.sin(a) * 1.02, y0 + v, R * 1.02 * Math.cos(a) + 0.0008 * (zu - u) / R); } return V(x0 + u - zu, y0 + v, R * 1.02); };
      k.cyl(R, 0.85, 0xc9ccd0, x0, y0 + 0.425, 0, 48); const pos = [], id = [], ho = u => H * (1 - u / L); for (let i = 0; i <= N; i++) { const u = L * i / N; [0, Math.max(0.0005, ho(u))].forEach(v => { const p = P(u, v); pos.push(p.x, p.y, p.z); }); if (i) { const a = 2 * i - 2; id.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(id); g.computeVertexNormals(); k.add(g, new THREE.MeshStandardMaterial({ color: 0xf2e3b6, side: THREE.DoubleSide, roughness: 0.8 }), 0, 0, 0);
      k.tube([...Array(N + 1)].map((_, i) => P(L * i / N, ho(L * i / N)).add(V(0, 0, 0.002))), 0.008, 0xd23b2a); if (s.hide) k.label(V(0.2, 1.0, 0), '?'); return null;
    }
    const m = 0.011, h = s.hide ? 0 : hub(s) * m, r = 0.12, len = 0.62, g = gruppe(k, 0, 0.42 + h, 0), kern = k.cyl(r * 0.86, len, 0x9ba4ad, 0, -len / 2 + 0.1, 0); const st = s.p * m, n = Math.min(400, Math.ceil(len / st * 24)), pts = [...Array(n + 1)].map((_, i) => { const y = -len + 0.1 + len * i / n, a = y / st * 2 * Math.PI; return V(r * 0.93 * Math.sin(a), y, r * 0.93 * Math.cos(a)); });
    const ge = k.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, Math.min(0.022, st * 0.3), 6, false), 0x7b8590, 0, 0, 0); hinein(g, kern, ge, k.cyl(0.15, 0.05, 0x6b7178, 0, 0.12, 0), k.rod(V(0.1, 0.12, 0), V(0.72, 0.12, 0), 0.016, 0xb8372a), k.ball(0.035, 0x222222, 0.72, 0.12, 0)); g.rotation.y = 0.5;
    k.add(new THREE.CylinderGeometry(0.2, 0.3, 0.33, 40, 1, false, 0.9, 4.9), new THREE.MeshStandardMaterial({ color: 0x3f7fc8, side: THREE.DoubleSide, roughness: 0.5 }), 0, 0.195, 0);
    const la = gruppe(k, 0, 0.42 + h, 0); hinein(la, k.cyl(0.07, 0.03, 0x444444, 0, 0.16, 0), k.box(0.46, 0.24, 0.34, 0x7a5a3c, 0, 0.295, 0)); k.label(V(0, 0.98 + h, 0), '5000 N'); if (s.hide) k.label(V(-0.5, 0.95, 0), '?'); return { g, la, h, st, dreh: 0.5 + h / st * 2 * Math.PI };
  },
  frame(s, dt, r) {
    if (!r.g) return; uhr.t += Math.min(dt, 0.05); let h = r.h; if (weg(s) && !s.hide) h = Math.max(0, r.h - 0.14 * uhr.t ** 2); r.g.position.y = 0.42 + h; r.la.position.y = 0.42 + h; r.g.rotation.y = 0.5 - h / r.st * 2 * Math.PI;
  }
};
window.Sims = window.Sims || {};
window.Sims.schraube3d = makeSim({ modell });
