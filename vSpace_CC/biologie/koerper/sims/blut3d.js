/* ABO blood groups – lesson Y-C01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'test' (a drop of blood in anti-A and in anti-B serum) | 'spende' (donor red cells in the recipient's plasma)
   test: probe 'A'|'B'|'AB'|'0'|'x' (x = unknown sample, group B) · seen 't:<probe>'
   spende: sp donor group · em recipient group · seen 's:<sp>:<em>'
   hide hides reactions, readout and labels of the result. Registers window.Sims.blut3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const GR = ['A', 'B', 'AB', '0'], echt = g => (g === 'x' ? 'B' : g);
export const ag = g => ['A', 'B'].filter(x => echt(g).includes(x)), ak = g => ['A', 'B'].filter(x => !echt(g).includes(x));
export const klumpt = (zelle, serum) => ag(zelle).some(x => serum.includes(x));
const FA = { A: 0xd9a01e, B: 0x2f6fae }, css = x => (x === 'A' ? '#b8862b' : '#2f6fae');
const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const PLATZ = { weit: [[-0.17, 0.13, 0.02], [0.18, 0.13, 0.0], [0.0, 0.0, 0.04], [-0.17, -0.14, 0.0], [0.17, -0.14, 0.03], [0.0, 0.23, 0.0]], eng: [[-0.095, 0.075, 0.0], [0.09, 0.09, 0.0], [0.0, -0.06, 0.05], [-0.15, -0.085, -0.03], [0.14, -0.075, -0.02], [0.0, 0.19, -0.03]] };

function zellen(s, k, cx, cy, zelle, serum, zeig) { // magnified view: six red cells with antigens, antibodies of the serum
  const kl = zeig && klumpt(zelle, serum), P = kl ? PLATZ.eng : PLATZ.weit, r = rnd(zelle.length * 97 + serum.length * 31 + 5), R = 0.078, pts = [];
  for (let i = 0; i <= 20; i++) { const x = i / 20; pts.push(new THREE.Vector2(x * R, Math.sqrt(1 - x * x) * (0.13 + 0.42 * x * x) * R)); } for (let i = 19; i >= 0; i--) pts.push(new THREE.Vector2(pts[i].x, -pts[i].y));
  const ring = k.add(new THREE.TorusGeometry(0.33, 0.01, 10, 72), k.mat(0x59636b), cx, cy, -0.12), sch = k.add(new THREE.CircleGeometry(0.33, 64), k.mat(0xfaf3dc), cx, cy, -0.13); void ring; void sch;
  const A = ag(zelle);
  P.forEach(([x, y, z], j) => {
    const g = new THREE.Group(); g.position.set(cx + x, cy + y, z); g.rotation.set(1.25 + (r() - 0.5) * 0.7, 0, (r() - 0.5) * 0.9); k.dyn.add(g);
    const c = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), k.mat(0xc0392b, { roughness: 0.45 })); c.castShadow = true; g.add(c);
    if (zelle !== 'x') for (let i = 0; i < 12; i++) { if (!A.length) break; const t = A[i % A.length], w = i / 12 * 6.283, geo = t === 'A' ? new THREE.ConeGeometry(0.0125, 0.026, 4) : new THREE.SphereGeometry(0.0115, 12, 10), o = new THREE.Mesh(geo, k.mat(FA[t], { roughness: 0.35 })); o.position.set((R + 0.008) * Math.cos(w), 0, (R + 0.008) * Math.sin(w)); if (t === 'A') { o.rotation.order = 'YXZ'; o.rotation.set(0, -w, -Math.PI / 2); } g.add(o); }
    void j;
  });
  // antibodies: Y shapes; between the cells if they bind
  const Y = (x, y, z, a, t) => { const o = new THREE.Group(), m = k.mat(FA[t], { roughness: 0.4 }), st = (l, px, py, rot) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(0.0062, 0.0062, l, 8), m); q.position.set(px, py, 0); q.rotation.z = rot; o.add(q); }; st(0.04, 0, -0.02, 0); st(0.036, 0.0125, 0.0125, -0.78); st(0.036, -0.0125, 0.0125, 0.78); if (t === 'B') [-1, 1].forEach(q => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 10, 8), m); e.position.set(q * 0.027, 0.027, 0); o.add(e); }); o.position.set(x, y, z); o.rotation.z = a; k.dyn.add(o); };
  if (!zeig && s.teil === 'spende') return;
  serum.forEach((t, si) => {
    const bind = kl && A.includes(t), pl = bind ? [[0.0, 0.085, 0.07, 0.2], [-0.075, -0.005, 0.09, 1.7], [0.085, 0.005, 0.09, -1.5], [-0.05, 0.145, 0.06, 2.4], [0.055, 0.15, 0.06, -2.2], [-0.085, -0.09, 0.08, 0.6], [0.075, -0.085, 0.08, -0.8]] : [[-0.02, 0.1, 0.03, 0.4], [-0.25, 0.02, 0.0, 1.9], [0.25, 0.03, 0.02, -0.6], [0.09, -0.21, 0.04, 2.8], [-0.07, -0.2, 0.04, 0.1], [0.13, 0.27, 0.0, 1.2], [-0.13, 0.24, 0.0, 2.2]];
    pl.filter((_, i) => serum.length < 2 || i % 2 === si).forEach(([x, y, z, a]) => Y(cx + x + (serum.length > 1 ? 0.012 * si : 0), cy + y, z + 0.03, a, t));
  });
}
function napf(s, k, x, z, kl, zeig, col) { // well with a drop
  k.cyl(0.115, 0.012, 0xffffff, x, 0.046, z, 48); const t = k.add(new THREE.TorusGeometry(0.115, 0.008, 10, 48), k.mat(col), x, 0.053, z); t.rotation.x = Math.PI / 2;
  if (!zeig || !kl) { const d = k.cyl(0.092, 0.006, k.mat(0xb52a22, { roughness: 0.25 }), x, 0.055, z, 40); void d; return; }
  k.cyl(0.094, 0.004, k.mat(0xf0cfc4, { roughness: 0.25 }), x, 0.054, z, 40); const r = rnd(33); for (let i = 0; i < 34; i++) { const a = r() * 6.283, q = 0.082 * Math.sqrt(r()), o = k.ball(0.006 + 0.008 * r(), k.mat(0x9c1f19), x + q * Math.cos(a), 0.058, z + q * Math.sin(a)); o.scale.y = 0.5; }
}
const test = s => s.teil === 'test';
const PN = g => (g === 'x' ? T(L3('unbekannte Probe', '未知样品', 'unknown sample')) : T(L3('Blutgruppe ', '血型 ', 'blood group ')) + g);
function build(s, k) {
  const zeig = !s.hide;
  if (test(s)) {
    k.box(0.86, 0.04, 0.34, 0xe9e6dc, 0, 0.02, 0.3);
    [['A', -0.37], ['B', 0.37]].forEach(([t, x]) => { const kl = klumpt(s.probe, [t]); napf(s, k, x * 0.55, 0.3, kl, zeig, FA[t]); zellen(s, k, x, 0.6, s.probe, [t], zeig); k.label(V(x, 0.93, -0.12), 'Anti-' + t); });
    return;
  }
  k.box(0.9, 0.04, 0.34, 0xe9e6dc, 0, 0.02, 0.3); const kl = klumpt(s.sp, ak(s.em)); napf(s, k, 0, 0.3, kl, zeig, 0x59636b); zellen(s, k, 0, 0.6, s.sp, ak(s.em), zeig);
  if (zeig) k.label(V(0, 0.93, -0.12), T(kl ? L3('verklumpt', '凝集', 'clumped') : L3('verträgt sich', '相容', 'compatible')));
}
function draw(s, g) {
  const tri = (x, y, t) => (t === 'A' ? g.poly([[x - 5, y + 4], [x + 5, y + 4], [x, y - 5]], 'fill:' + css('A')) : g.dot(x, y, css('B'), 4.6));
  if (test(s)) {
    g.tx(94, 20, T(L3('Probe', '样品', 'sample')), 9.5, 'middle', 'var(--text)', 700); ['A', 'B'].forEach((t, i) => g.tx(186 + i * 84, 20, 'Anti-' + t, 10, 'middle', css(t), 700));
    [...GR, 'x'].forEach((p, i) => { const y = 42 + i * 27; g.line(40, y - 14, 320, y - 14, 'stroke:var(--line);stroke-width:.7'); if (p === s.probe) g.rect(40, y - 13, 280, 25, 'fill:var(--surface-2)'); g.tx(94, y + 4, p === 'x' ? T(L3('unbekannt', '未知', 'unknown')) : p, p === 'x' ? 10 : 12, 'middle', 'var(--text)', 700); if (!s.seen.includes('t:' + p) || (s.hide && p === s.probe)) { [0, 1].forEach(j => g.tx(186 + j * 84, y + 4, '?', 11)); return; }
      ['A', 'B'].forEach((t, j) => { const x = 186 + j * 84, kl = klumpt(p, [t]); g.s.el('circle', { cx: x, cy: y, r: 10, style: `fill:${kl ? '#f5ddd5' : '#b52a22'};stroke:var(--muted);stroke-width:.8` }); if (kl) for (let q = 0; q < 9; q++) g.dot(x + 6.5 * Math.cos(q * 2.4) * Math.sqrt(q / 9), y + 6.5 * Math.sin(q * 2.4) * Math.sqrt(q / 9), '#9c1f19', 1.9); }); });
    return;
  }
  g.tx(200, 14, T(L3('Empfänger', '受血者', 'recipient')), 9.5, 'middle', 'var(--text)', 700); g.tx(10, 100, T(L3('Spender', '供血者', 'donor')), 9.5, 'start', 'var(--text)', 700);
  GR.forEach((e, j) => { g.tx(112 + j * 58, 32, e, 12, 'middle', 'var(--text)', 700); g.tx(76, 58 + j * 32, e, 12, 'middle', 'var(--text)', 700); });
  GR.forEach((sp, i) => GR.forEach((e, j) => { const x = 112 + j * 58, y = 54 + i * 32, on = sp === s.sp && e === s.em, ges = s.seen.includes(`s:${sp}:${e}`) && !(s.hide && on), kl = klumpt(sp, ak(e)); g.s.el('rect', { x: x - 26, y: y - 14, width: 52, height: 28, rx: 4, style: `fill:${!ges ? 'none' : kl ? '#f2cfca' : '#cfe6d6'};stroke:${on ? 'var(--text)' : 'var(--line)'};stroke-width:${on ? 2 : 1}` }); g.tx(x, y + 5, ges ? (kl ? '✗' : '✓') : '?', 13, 'middle', ges ? (kl ? '#a92a1f' : '#1f7a4a') : 'var(--muted)', 700); })); void tri;
}
const liste = (a, w) => (a.length ? a.map(x => (w ? w + x : x)).join(T(L3(' und ', ' 和 ', ' and '))) : '');
const opt = GR.map(x => [x, x]);
const modell = {
  cam: [V(0.0, 0.92, 1.65), V(0, 0.47, 0)], schem: L3('Ergebnisse', '结果', 'Results'),
  init: { teil: 'test', probe: 'A', sp: 'A', em: 'A' },
  ctl: {
    probe: { t: 'seg', label: L3('Blutprobe', '血液样品', 'Blood sample'), opts: [...opt, ['x', L3('unbekannt', '未知', 'unknown')]], vis: test },
    sp: { t: 'seg', label: L3('Spender (rote Blutkörperchen)', '供血者（红细胞）', 'Donor (red cells)'), opts: opt, vis: s => !test(s) },
    em: { t: 'seg', label: L3('Empfänger (Plasma)', '受血者（血浆）', 'Recipient (plasma)'), opts: opt, vis: s => !test(s) }
  },
  see: s => (s.hide ? [] : [test(s) ? 't:' + s.probe : `s:${s.sp}:${s.em}`]),
  ro: s => {
    const ja = L3('verklumpt', '凝集', 'clumps'), ne = L3('bleibt glatt', '不凝集', 'stays smooth');
    if (test(s)) return PN(s.probe) + ' · Anti-A: ' + T(klumpt(s.probe, ['A']) ? ja : ne) + ' · Anti-B: ' + T(klumpt(s.probe, ['B']) ? ja : ne);
    const a = ag(s.sp), b = ak(s.em); return fill(L3('Spenderzellen {sp}: {a} · Plasma {em}: {b} · ', '供血者红细胞 {sp}：{a} · 血浆 {em}：{b} · ', 'donor cells {sp}: {a} · plasma {em}: {b} · '), { sp: s.sp, em: s.em, a: a.length ? T(L3('Antigen ', '抗原 ', 'antigen ')) + liste(a) : T(L3('kein Antigen', '无抗原', 'no antigen')), b: b.length ? liste(b, 'Anti-') : T(L3('keine Antikörper', '无抗体', 'no antibodies')) }) + T(klumpt(s.sp, b) ? L3('verklumpt', '凝集', 'clumped') : L3('verträgt sich', '相容', 'compatible'));
  },
  draw, build
};
window.Sims = window.Sims || {};
window.Sims.blut3d = makeSim({ modell });
