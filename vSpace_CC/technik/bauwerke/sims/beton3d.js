/* Reinforced concrete – lesson TB-C04, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'lage' (art 'ohne' | 'oben' | 'unten') | 'spann' (art2 'unten' | 'gespannt'); F 0…60 kN
   seen 'x:<art>' once the beam has failed · 'c:<art>:<F>' while it holds      numbers from technik/shared/mechanik.js; the bending is exaggerated
   Registers window.Sims.beton3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { randzug, risslast, bruchlast } from '../../shared/mechanik.js';
import { gruppe, hinein, balken } from '../../shared/teile.js';
const LEN = 1.6, HH = 0.1, BB = 0.07, Y0 = 0.44;
const art = s => (s.teil === 'lage' ? s.art : s.art2), kaputt = s => s.F >= bruchlast(art(s)) - 0.4, gerissen = s => s.F >= risslast(art(s));
const N = { ohne: L3('ohne Stahl', '不放钢筋', 'no steel'), oben: L3('Stahl oben', '钢筋在上', 'steel at the top'), unten: L3('Stahl unten', '钢筋在下', 'steel at the bottom') }, N2 = { unten: L3('Stahl einfach eingelegt', '钢筋直接放入', 'steel simply put in'), gespannt: L3('Stahl vorgespannt', '钢筋预先张拉', 'steel prestressed') };
const biege = x => { const u = Math.min(1, Math.max(0, 0.5 - Math.abs(x) / LEN)); return 3 * u - 4 * u ** 3; };
const modell = {
  cam: [V(0.55, 0.72, 1.95), V(0, 0.38, 0)], schem: L3('Spannung am unteren Rand · Durchbiegung übertrieben gezeichnet', '下边缘的应力 · 弯曲画得夸张了', 'Stress at the lower edge · bending exaggerated'),
  init: { teil: 'lage', art: 'ohne', art2: 'unten', F: 0 },
  ctl: {
    art: { t: 'seg', many: true, label: L3('Balken', '梁', 'Beam'), opts: Object.entries(N), vis: s => s.teil === 'lage', on: s => { s.F = 0; } },
    art2: { t: 'seg', many: true, label: L3('Balken', '梁', 'Beam'), opts: Object.entries(N2), vis: s => s.teil === 'spann' },
    F: { t: 'sl', min: 0, max: 60, step: 5, fmt: v => `${v} kN`, label: L3('Last in der Mitte', '中间的负载', 'Load in the middle') }
  },
  see: s => (s.hide ? [] : kaputt(s) ? ['x:' + art(s)] : [`c:${art(s)}:${s.F}`]),
  ro: s => fill(kaputt(s) ? L3('{f} kN: Der Balken bricht!', '{f} kN：梁断了！', '{f} kN: the beam breaks!') : gerissen(s) ? L3('{f} kN: feine Risse, aber der Balken trägt', '{f} kN：有细裂纹，但梁撑得住', '{f} kN: fine cracks, but the beam carries') : L3('{f} kN: keine Risse', '{f} kN：没有裂纹', '{f} kN: no cracks'), { f: s.F }),
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    const a = art(s), z = randzug(s.F, a), X = v => 170 + Math.max(-11, Math.min(11, v)) * 12.5; g.tx(24, 26, T(L3('gedrückt', '受压', 'pushed')), 10, 'start', COL.blue, 700); g.tx(316, 26, T(L3('gezogen', '受拉', 'pulled')), 10, 'end', COL.red, 700);
    g.rect(Math.min(170, X(z)), 40, Math.abs(X(z) - 170), 26, `fill:${z > 0 ? COL.red : COL.blue}`); g.line(170, 32, 170, 76, 'stroke:var(--text);stroke-width:1.6'); g.line(X(3), 32, X(3), 76, `stroke:${COL.gold};stroke-width:2;stroke-dasharray:4 3`); g.tx(X(3), 90, T(L3('ab hier reißt Beton', '超过这里混凝土就开裂', 'concrete cracks from here')), 9, 'middle', COL.gold, 700);
    const t = kaputt(s) ? L3('gebrochen', '断裂', 'broken') : gerissen(s) ? (L3('gerissen: Der Stahl hält den Zug.', '开裂了：拉力由钢筋承受。', 'cracked: the steel holds the pull.')) : null;
    g.tx(170, 122, t ? T(t) : fill(L3('{v} N/mm²', '{v} N/mm²', '{v} N/mm²'), { v: (z > 0 ? '+' : '') + nz(z, 1) }), 13, 'middle', t && kaputt(s) ? COL.red : 'var(--text)', 700);
    g.tx(170, 148, T(L3('Beton hält auf Druck rund zehnmal so viel aus wie auf Zug.', '混凝土能承受的压力大约是拉力的十倍。', 'Concrete withstands about ten times as much push as pull.')), 9, 'middle', 'var(--muted)');
  },
  build(s, k) {
    const a = art(s), F = s.hide ? 0 : s.F, x = !s.hide && kaputt(s), r = !s.hide && gerissen(s), stahl = 0xb5502c; k.box(2.1, 0.02, 0.7, 0x9aa0a4, 0, 0.01, 0); [-1, 1].forEach(i => { k.box(0.14, Y0 - HH - 0.03, 0.3, 0x7d858c, i * LEN / 2, (Y0 - HH - 0.03) / 2 + 0.01, 0); k.rod(V(i * LEN / 2, Y0 - HH - 0.012, -0.09), V(i * LEN / 2, Y0 - HH - 0.012, 0.09), 0.012, 0x333333); });
    const w = x ? 0 : F / 60 * (r ? 0.05 : 0.012) - (a === 'gespannt' && !s.hide ? 0.012 : 0), ys = a === 'oben' ? HH * 0.72 : -HH * 0.72, zs = [-0.045, 0, 0.045];
    const beton = o => { o.material.transparent = true; o.material.opacity = 0.72; o.castShadow = true; o.renderOrder = 2; return o; }, L = LEN + 0.16, Q = [[-BB, -HH], [BB, -HH], [BB, HH], [-BB, HH]];
    if (x) {
      const f = a === 'ohne' ? 0.36 : a === 'oben' ? 0.3 : 0.2; [-1, 1].forEach(i => { const g = gruppe(k, i * LEN / 2, Y0 - HH, 0); g.rotation.z = i * f; hinein(g, beton(k.box(LEN / 2 + 0.05, 2 * HH, 2 * BB, 0x8d8c84, -i * (LEN / 4 - 0.045), HH, 0)), a === 'ohne' ? [] : zs.map(z => k.rod(V(i * 0.06, HH + ys, z), V(-i * (LEN / 2 - 0.01), HH + ys, z), 0.007, stahl))); });
    } else {
      const sp = Math.max(-1, Math.min(1, F / 40)); beton(balken(k, { ring: Q, L, y0: Y0, w: q => (Math.abs(q) > LEN / 2 ? -(Math.abs(q) - LEN / 2) * 3 / LEN * w : biege(q) * w), spann: (q, v) => { const m = -v / HH * sp * Math.max(0, 1 - 2 * Math.abs(q) / LEN); return a === 'gespannt' && !s.hide ? (m * 0.9 - 0.22 + v / HH * 0.22) : m; }, farbe: 0x8d8c84 }));
      if (a !== 'ohne') zs.forEach(z => k.tube([...Array(25)].map((_, i) => { const q = -L / 2 + L * i / 24; return V(q, Y0 + ys - (Math.abs(q) > LEN / 2 ? 0 : biege(q) * w), z); }), 0.008, stahl));
      if (a === 'gespannt') [-1, 1].forEach(i => { zs.forEach(z => k.cyl(0.016, 0.02, 0x333333, i * (L / 2 + 0.01), Y0 + ys, z).rotateZ(Math.PI / 2)); if (!s.hide) k.arrow(V(i * (L / 2 + 0.2), Y0 + ys, 0), V(i * (L / 2 + 0.03), Y0 + ys, 0), 0.01, 0x2458a0); });
      if (r) { const n = 3 + Math.round((F - 10) / 5) * 1; for (let j = 0; j < n; j++) { const q = (j - (n - 1) / 2) * 0.105, h = HH * (1.25 - Math.abs(q) * 1.1) * Math.min(1, 0.6 + F / 100), y = Y0 - HH - biege(q) * w; if (h > 0.02) for (const z of [BB + 0.002, -BB - 0.002]) { const P = [0, 0.35, 0.7, 1].map((t, i) => V(q + (i % 2 ? 0.006 : -0.004) - q * t * 0.12, y + h * t, z)); k.tube(P, 0.0028, 0x1c1c1c); } } }
    }
    const oben = x ? Y0 - (a === 'unten' ? 0.05 : 0.12) : Y0 + HH - w, hy = Math.max(oben, 0.3); if (!s.hide) { k.rod(V(0, hy + (x ? 0.1 : 0), 0), V(0, hy + 0.3, 0), 0.03, 0x4a525a); k.label(V(0, hy + 0.34, 0), `${F} kN`); } else k.label(V(0, 0.85, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.beton3d = makeSim({ modell });
