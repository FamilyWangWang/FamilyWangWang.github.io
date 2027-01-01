/* Zip fastener – lesson TM-B10, built on mathe/idee/sims/kit3d.js (ES module).
   model: coarse zip, one tooth every 5 mm on each side, teeth 4 mm long, head 3.2 mm thick; tips of a row bent with radius R (at the tape) stand 5 · (1 + 4 / R) mm apart, gap = that − 3.2 mm.
   slider as a wedge without friction: pull F = 10 N, 10 mm wide, l mm long → sideways force F · l / 10 mm on each side.
   keys teil 'zu' (p 0 … 20 cm closed) | 'platz' (R 0 = straight | 40 | 30 | 20 | 14 | 10 mm) | 'keil' (l 10 | 20 | 30 mm)
   seen 'p:<p>' · 'r:<R>' · 'k:<l>'. Registers window.Sims.reiss3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../../shared/teile.js';
const w = x => s => s.teil === x, KOPF = 3.2, luecke = R => 5 * (R ? 1 + 4 / R : 1) - KOPF, passt = R => luecke(R) >= KOPF - 1e-9;
const modell = {
  cam: [V(0.15, 1.75, 2.0), V(0, 0.15, 0)], schem: s => ({ zu: L3('Zähne, die ineinandergreifen', '互相咬合的链牙', 'Teeth that interlock'), platz: L3('Lücke und Zahnkopf', '间隙与牙头', 'Gap and tooth head'), keil: L3('Kraft zur Seite', '向两侧的力', 'Force to the side') })[s.teil], init: { teil: 'zu', p: 10, R: 0, l: 10 },
  ctl: {
    p: { t: 'sl', min: 0, max: 20, step: 1, fmt: v => nz(v) + ' cm', label: L3('Geschlossen bis', '已拉合', 'Closed up to'), vis: w('zu') },
    R: { t: 'seg', many: true, label: L3('Biegeradius der Zahnreihe', '牙列的弯曲半径', 'Bending radius of the row'), opts: [0, 40, 30, 20, 14, 10].map(x => [x, x ? x + ' mm' : L3('gerade', '直的', 'straight')]), vis: w('platz') },
    l: { t: 'seg', label: L3('Länge des Keils', '楔子的长度', 'Length of the wedge'), opts: [10, 20, 30].map(x => [x, x + ' mm']), vis: w('keil') }
  },
  see: s => (s.hide ? [] : [s.teil === 'zu' ? 'p:' + s.p : s.teil === 'platz' ? 'r:' + s.R : 'k:' + s.l]),
  ro: s => (s.teil === 'zu' ? fill(L3('{n} Zähne greifen ineinander, {h} auf jeder Seite.', '{n} 个链牙互相咬合，每边 {h} 个。', '{n} teeth interlock, {h} on each side.'), { n: nz(s.p * 4), h: nz(s.p * 2) }) : s.teil === 'platz' ? fill(passt(s.R) ? L3('Lücke {g} mm: Der Kopf passt hinein.', '间隙 {g} mm：牙头放得进去。', 'Gap {g} mm: the head fits in.') : L3('Lücke {g} mm: Der Kopf passt nicht hindurch.', '间隙 {g} mm：牙头过不去。', 'Gap {g} mm: the head does not fit through.'), { g: nz(luecke(s.R), 1) }) : fill(L3('10 N am Griff werden zu {n} N auf jede Zahnreihe.', '拉手上的 10 N 变成作用在每排链牙上的 {n} N。', '10 N at the tab become {n} N on each row of teeth.'), { n: nz(s.l) })),
  draw(s, g) {
    if (s.teil === 'zu') { const X = c => 30 + c * 14; g.rect(X(0), 60, 280, 34, 'fill:var(--line);opacity:.6'); g.rect(X(0), 60, s.p * 14, 34, 'fill:' + COL.blue); [0, 5, 10, 15, 20].forEach(c => { g.line(X(c), 94, X(c), 100, 'stroke:var(--text)'); g.tx(X(c), 113, nz(c) + ' cm', 10); }); g.tx(170, 42, s.hide ? '?' : nz(s.p * 4) + ' ' + T(L3('Zähne', '个链牙', 'teeth')), s.hide ? 24 : 15, 'middle', s.hide ? COL.red : COL.blue, 700); return; }
    if (s.teil === 'platz') { const k = 34, x0 = 96; [[L3('Zahnkopf', '牙头', 'tooth head'), KOPF, COL.red, 44], [L3('Lücke', '间隙', 'gap'), luecke(s.R), COL.blue, 94]].forEach(([t, v, c, y], i) => { const weg = s.hide && i; g.tx(x0 - 8, y + 16, T(t), 11, 'end', 'var(--text)', 700); if (weg) { g.tx(x0 + 20, y + 20, '?', 24, 'middle', COL.red, 700); return; } g.rect(x0, y, v * k, 24, 'fill:' + c); g.tx(x0 + v * k + 6, y + 16, nz(v, 1) + ' mm', 11, 'start', c, 700); }); g.line(x0 + KOPF * k, 30, x0 + KOPF * k, 134, `stroke:${COL.red};stroke-width:1.4;stroke-dasharray:4 3`); return; }
    const b = [10, 20, 30]; g.line(40, 146, 320, 146, 'stroke:var(--text);stroke-width:1.2'); b.forEach((l, i) => { const x = 70 + i * 90, da = l === s.l; g.tx(x + 22, 160, l + ' mm', 10, 'middle', 'var(--text)', da ? 700 : 500); if (da && s.hide) { g.tx(x + 22, 120, '?', 24, 'middle', COL.red, 700); return; } if (!da && !s.seen.includes('k:' + l) && !(s.hide && l === 10)) return; g.rect(x, 146 - l * 4, 44, l * 4, `fill:${da ? COL.red : COL.grey};opacity:${da ? 1 : 0.5}`); g.tx(x + 22, 140 - l * 4, l + ' N', 11, 'middle', da ? COL.red : 'var(--muted)', 700); });
  },
  build(s, k) {
    k.box(2.6, 0.04, 1.7, 0xd8c7a6, 0, 0, 0); const M = [0x2f6fae, 0xc9a03c];
    if (s.teil === 'zu') {
      const c = 0.1, X0 = -1, q = x => { const d = x - s.p * c; return d < 0 ? 0 : 0.5 * d * d / (d + 0.25); };
      [-1, 1].forEach((v, r) => { const P = [...Array(61)].map((_, i) => { const x = i / 30; return V(X0 + x, 0.05, v * (0.03 + q(x) + 0.07)); }); k.tube(P, 0.03, 0x6d4f8f); for (let i = 0; i < 40; i++) { const x = (i + 0.25 + r * 0.5) * 0.05, z = v * (q(x) + 0.018), a = Math.atan2(q(x + 0.01) - q(x), 0.01) * v; const o = k.box(0.02, 0.035, 0.085, M[r], X0 + x, 0.06, z); o.rotation.y = -a; } });
      const sx = X0 + s.p * c + 0.06; k.box(0.16, 0.035, 0.19, 0x8b9198, sx, 0.12, 0); k.box(0.2, 0.015, 0.05, 0xc0c8ce, sx - 0.13, 0.145, 0); if (s.hide) k.label(V(X0 + 0.5, 0.15, 0), '?'); else if (s.p) k.label(V(X0 + s.p * c / 2, 0.12, -0.14), nz(s.p * 4)); return null;
    }
    if (s.teil === 'platz') {
      const u = 0.075, R = s.R, ok = passt(R), G = gruppe(k, -0.35, 0.1, 0), zahn = (m, v) => { const g = new THREE.Group(), a = k.box(2.8 * u, 0.1, 1.8 * u, m, v * 1.4 * u, 0, 0), b = k.box(1.2 * u, 0.1, KOPF * u, m, v * 3.4 * u, 0, 0); g.add(a, b); return g; }; const pos = t => (R ? [R * (Math.cos(t / R) - 1), R * Math.sin(t / R), t / R] : [0, t, 0]);
      for (let i = -3; i < 3; i++) { const [x, z, f] = pos((i + 0.5) * 5), o = zahn(M[0], 1); o.position.set(x * u, 0, z * u); o.rotation.y = -f; G.add(o); } hinein(G, k.tube([...Array(41)].map((_, i) => { const [x, z] = pos(-16 + i * 0.8); return V((x - 0.5) * u, 0, z * u); }), 0.045, 0x6d4f8f));
      const E = gruppe(k, 0.5, 0.1, 0); E.add(zahn(M[1], -1)); hinein(E, k.box(0.09, 0.07, 0.4, 0x6d4f8f, 0.03, 0, 0)); k.label(V(-0.9, 0.2, 0.55), T(L3('Band', '布带', 'tape'))); if (s.hide) { k.label(V(0.05, 0.3, 0), '?'); return null; } k.label(V(-0.05, 0.3, -0.62), nz(luecke(R), 1) + ' mm'); return { E, ok, t: 0, u };
    }
    const l = s.l * 0.035, b = 0.35, sh = new THREE.Shape(); sh.moveTo(-l / 2, 0); sh.lineTo(l / 2, b / 2); sh.lineTo(l / 2, -b / 2); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: false }); g.rotateX(-Math.PI / 2); k.add(g, 0x8b9198, 0, 0.05, 0);
    [-1, 1].forEach((v, r) => { for (let i = 0; i < 17; i++) { const x = -1 + i * 0.1 + r * 0.05, f = x < -l / 2 ? 0 : x > l / 2 ? 1 : (x + l / 2) / l, o = k.box(0.05, 0.09, 0.16, M[r], x, 0.1, v * (0.045 + f * (b / 2 + 0.05))); o.rotation.y = x > -l / 2 && x < l / 2 ? -v * Math.atan2(b / 2, l) : 0; }
      if (!s.hide) k.arrow(V(0, 0.28, v * 0.2), V(0, 0.28, v * (0.28 + 0.014 * s.l)), 0.014, 0xc44832); });
    k.arrow(V(-l / 2 - 0.05, 0.3, 0), V(-l / 2 - 0.33, 0.3, 0), 0.014, 0xe0a020); k.label(V(-l / 2 - 0.35, 0.36, 0), '10 N'); k.label(V(0.12, 0.34, 0.45), s.hide ? '?' : s.l + ' N'); return null;
  },
  frame(s, dt, r) { if (s.teil !== 'platz') return; r.t += Math.min(dt, 0.1); const f = 0.5 - 0.5 * Math.cos(Math.min(1, (r.t * 0.5) % 1.5) * Math.PI), a = 0.5; r.E.position.x = a - f * (r.ok ? 0.55 : 0.2); }
};
window.Sims = window.Sims || {};
window.Sims.reiss3d = makeSim({ modell });
