/* 3D printer – lesson TM-B02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'figur' (pawn: schicht 0.1 | 0.2 | 0.4 mm, gr 1 | 2 size, fuell 100 | 20 % infill) | 't' (letter T: lage 'steht' | 'liegt' | 'kopf', stuetze); fort 0…100 % printed
   seen at 100 %: 'f:<schicht>:<gr>:<fuell>' · 't:<lage>:<s|o>'      numbers from technik/shared/mechanik.js; window: printing time and plastic, or the layers
   Registers window.Sims.druck3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { DRUCK, bauer, druck } from '../../shared/mechanik.js';
const zeit = s => { const m = Math.round(s / 60); return m < 100 ? `${m} min` : fill(L3('{h} h {m} min', '{h} 小时 {m} 分', '{h} h {m} min'), { h: Math.floor(m / 60), m: m % 60 }); };
const dd = s => druck(s.schicht, s.gr, s.fuell / 100), haengt = s => s.lage === 'steht' && !s.stuetze, neu = s => { s.fort = 0; };
const modell = {
  cam: [V(0.5, 0.75, 1.75), V(0, 0.3, 0)], schem: L3('Druckzeit und Material', '打印时间与材料', 'Printing time and material'),
  init: { teil: 'figur', schicht: 0.2, gr: 1, fuell: 100, lage: 'steht', stuetze: false, fort: 0 },
  ctl: {
    schicht: { t: 'seg', label: L3('Schichtdicke', '层厚', 'Layer height'), opts: [[0.1, L3('0,1 mm', '0.1 mm', '0.1 mm')], [0.2, L3('0,2 mm', '0.2 mm', '0.2 mm')], [0.4, L3('0,4 mm', '0.4 mm', '0.4 mm')]], vis: s => s.teil === 'figur', on: neu },
    gr: { t: 'seg', label: L3('Höhe der Figur', '棋子高度', 'Height of the piece'), opts: [[1, '3 cm'], [2, '6 cm']], vis: s => s.teil === 'figur', on: neu },
    fuell: { t: 'seg', label: L3('Innen gefüllt', '内部填充', 'Filled inside'), opts: [[100, L3('ganz', '全满', 'solid')], [20, L3('zu 20 %', '20 %', '20 %')]], vis: s => s.teil === 'figur', on: neu },
    lage: { t: 'seg', label: L3('Das T', '字母 T', 'The T'), opts: [['steht', L3('steht aufrecht', '正立', 'stands upright')], ['liegt', L3('liegt flach', '平躺', 'lies flat')], ['kopf', L3('steht auf dem Kopf', '倒立', 'stands on its head')]], many: true, vis: s => s.teil === 't', on: neu },
    stuetze: { t: 'tog', label: L3('Stützen mitdrucken', '同时打印支撑', 'Print supports too'), vis: s => s.teil === 't', on: neu },
    fort: { t: 'sl', min: 0, max: 100, step: 5, fmt: v => `${v} %`, label: L3('Drucken', '打印进度', 'Print') }
  },
  see: s => (s.hide || s.fort < 100 ? [] : [s.teil === 'figur' ? `f:${s.schicht}:${s.gr}:${s.fuell}` : `t:${s.lage}:${s.stuetze ? 's' : 'o'}`]),
  ro(s) {
    if (s.teil === 't') return s.fort < 100 ? T(L3('Der Drucker legt Schicht auf Schicht.', '打印机一层一层地往上铺。', 'The printer puts layer upon layer.')) : T(haengt(s) ? L3('Die Arme hängen herunter: Unter ihnen war nichts.', '两臂垂了下来：它们下面什么都没有。', 'The arms sag: there was nothing under them.') : s.stuetze && s.lage === 'steht' ? L3('Gelungen. Die Stützen muss man noch abbrechen.', '成功了，支撑还得掰掉。', 'Done. The supports still have to be broken off.') : L3('Gelungen, ganz ohne Hilfe.', '成功了，完全不需要帮助。', 'Done, without any help.'));
    const d = dd(s); return fill(L3('{n} Schichten · {t} · {g} g Kunststoff', '{n} 层 · {t} · {g} g 塑料', '{n} layers · {t} · {g} g of plastic'), { n: d.n, t: zeit(d.s), g: nz(d.g, 1) });
  },
  draw(s, g) {
    if (s.teil === 't') {
      const c = haengt(s) ? COL.red : '#2f6fae'; g.tx(170, 20, T(L3('Von der Seite gesehen', '从侧面看', 'Seen from the side')), 10, 'middle', 'var(--text)', 700); g.line(50, 160, 290, 160, 'stroke:var(--text);stroke-width:2'); if (s.hide) { g.tx(170, 100, '?', 28, 'middle', COL.red, 700); return; }
      const n = Math.round(20 * s.fort / 100), h = 6; for (let i = 0; i < n; i++) { const y = 160 - (i + 1) * h; if (s.lage === 'liegt') { if (i < 5) g.rect(90, y, 160, h - 1, `fill:${c}`); } else { const breit = s.lage === 'steht' ? i >= 15 : i < 5; if (breit) { if (haengt(s)) { g.rect(152, y, 36, h - 1, `fill:${c}`); for (const e of [-1, 1]) g.path([[170 + e * 18, y + 3], [170 + e * 42, y + 6 + (19 - i) * 4], [170 + e * 62, y + 26 + (19 - i) * 7]], `stroke:${c};stroke-width:2.4`); } else g.rect(105, y, 130, h - 1, `fill:${c}`); } else { g.rect(152, y, 36, h - 1, `fill:${c}`); if (s.stuetze && s.lage === 'steht') for (const x of [110, 122, 134, 200, 212, 224]) g.rect(x, y, 3, h - 1, 'fill:var(--muted)'); } } } return;
    }
    const row = [[1, 0.2, 1, 100], [0, s.schicht, s.gr, s.fuell]], mx = Math.max(60, dd(s).s / 60, 13) * 1.05;
    row.forEach(([ref, a, b, f], i) => { const d = druck(a, b, f / 100), y = 26 + i * 72, m = d.s / 60; g.tx(14, y, ref ? T(L3('zum Vergleich: 3 cm, 0,2 mm, ganz gefüllt', '对比：3 cm，0.2 mm，全满', 'for comparison: 3 cm, 0.2 mm, solid')) : T(L3('deine Einstellung', '你的设置', 'your setting')), 10, 'start', 'var(--text)', 700); if (s.hide && !ref) { g.tx(20, y + 28, '?', 20, 'start', COL.red, 700); return; } g.rect(14, y + 8, Math.max(2, m / mx * 220), 16, `fill:${ref ? COL.blue : COL.gold}`); g.tx(20 + m / mx * 220, y + 20, zeit(d.s), 10, 'start', 'var(--text)', 700); g.tx(14, y + 40, fill(L3('{n} Schichten, {g} g', '{n} 层，{g} g', '{n} layers, {g} g'), { n: d.n, g: nz(d.g, 1) }), 9.5, 'start', 'var(--muted)', 600); });
  },
  build(s, k) {
    const y0 = 0.05; k.box(1.0, 0.04, 0.8, 0x38424c, 0, 0.02, 0); const g2 = new THREE.GridHelper(0.72, 12, 0x6c7a88, 0x55626f); g2.position.set(0, 0.042, 0); k.dyn.add(g2); const fort = s.hide ? 0 : s.fort / 100; let top = y0, nx = 0, nz2 = 0;
    if (s.teil === 'figur') {
      const u = 0.0125, H = DRUCK.h * s.gr, n = Math.round(H / s.schicht), m = Math.round(n * fort), p = [V(0, 0, 0)]; for (let i = 0; i < m; i++) { const r = Math.max(0.3, bauer((i + 0.5) * s.schicht / s.gr) * s.gr) * u, a = i * s.schicht * u, w = Math.min(0.0022, s.schicht * u * 0.3); p.push(V(r - w, a, 0), V(r, a + s.schicht * u * 0.2, 0), V(r, a + s.schicht * u * 0.8, 0), V(r - w, a + s.schicht * u, 0)); }
      top = y0 + m * s.schicht * u; if (m) { if (fort < 1) p.push(V(0, m * s.schicht * u, 0)); const l = new THREE.LatheGeometry(p.map(q => new THREE.Vector2(q.x, q.y)), 48); k.add(l, k.mat(0xe08a2c, { side: THREE.DoubleSide, flatShading: true }), 0, y0 - 0.008, 0); nx = fort < 1 ? bauer(H * fort / s.gr) * s.gr * u * 0.7 : 0; if (fort < 1 && s.fuell < 100) { const r = bauer(H * fort / s.gr) * s.gr * u - 0.012; for (let i = -3; i <= 3; i++) { const x = i * r / 3.6, z = Math.sqrt(Math.max(0, r * r - x * x)); k.rod(V(x, top - 0.006, -z), V(x, top - 0.006, z), 0.002, 0x5a3208); k.rod(V(-z, top - 0.006, x), V(z, top - 0.006, x), 0.002, 0x5a3208); } } }
      if (m && fort < 1 && s.fuell < 100) { k.box(0.001, 0.001, 0.001, 0x5a3208, 0, 0, 0); }
    } else {
      const n = 20, m = Math.round((s.lage === 'liegt' ? 5 : n) * fort), h = 0.026, c = 0xe08a2c; top = y0 + m * h;
      for (let i = 0; i < m; i++) {
        const y = y0 + (i + 0.5) * h - 0.008; if (s.lage === 'liegt') { k.box(0.13, h * 0.9, 0.39, c, 0, y, 0.065); k.box(0.52, h * 0.9, 0.13, c, 0, y, -0.195); continue; }
        const breit = s.lage === 'steht' ? i >= 15 : i < 5; k.box(breit && !haengt(s) ? 0.52 : 0.13, h * 0.9, 0.13, c, 0, y, 0);
        if (breit && haengt(s)) [-1, 1].forEach(e => [-0.045, -0.015, 0.015, 0.045].forEach((z, j) => { const w = Math.sin(i * 7 + j * 3) * 0.03; k.tube([V(e * 0.06, y, z), V(e * 0.14, y - 0.03 - (19 - i) * 0.008, z), V(e * (0.2 + w), y - 0.14 + w, z + w * 0.4), V(e * (0.22 + w), y - 0.24 - (19 - i) * 0.012, z + w)], 0.008, c); }));
        if (!breit && s.stuetze && s.lage === 'steht') [-1, 1].forEach(e => [0.11, 0.17, 0.23].forEach(x => k.box(0.008, h * 0.9, 0.12, 0xb9c2ca, e * x, y, 0)));
      }
    }
    const d = V(nx, top + 0.012, nz2), kon = k.add(new THREE.ConeGeometry(0.035, 0.06, 20), 0xc9a24a, d.x, d.y + 0.03, d.z); kon.rotation.x = Math.PI; k.box(0.12, 0.1, 0.1, 0x20262c, d.x, d.y + 0.11, d.z); k.rod(V(-0.48, d.y + 0.12, -0.06), V(0.48, d.y + 0.12, -0.06), 0.01, 0xaeb7bf); [-1, 1].forEach(e => k.rod(V(e * 0.48, 0.04, -0.06), V(e * 0.48, 1.05, -0.06), 0.014, 0x59646e)); if (s.hide) k.label(V(0, 0.6, 0.1), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.druck3d = makeSim({ modell });
