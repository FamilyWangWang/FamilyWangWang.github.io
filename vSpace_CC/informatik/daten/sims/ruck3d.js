/* Knapsack – lesson IN-C09, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'pack' (toggles d0…d3 put four things into a rucksack for 10 kg; button gier packs by value per kilogram) | 'alle' (all 16 selections one after the other, m 0…15)
   things: 6 kg 30 €, 5 kg 24 €, 5 kg 23 €, 3 kg 9 €; greedy 39 €, best 47 €      seen 'w:<euros>' if not too heavy, 'gier', 'm:<m>'
   Registers window.Sims.ruck3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { DINGE, MAXKG, pack, packGierig, packBest } from '../../shared/algo.js';
const w = x => s => s.teil === x, NM = [L3('Kamera', '相机', 'camera'), L3('Laptop', '笔记本电脑', 'laptop'), L3('Werkzeug', '工具', 'tools'), L3('Buch', '书', 'book')], F = [0xd64f3a, 0x2f6fae, 0x2e9a6e, 0xe0a030], maske = s => (s.teil === 'alle' ? s.m : DINGE.reduce((a, _, i) => a | (s['d' + i] ? 1 << i : 0), 0)), setz = (s, m) => DINGE.forEach((_, i) => { s['d' + i] = !!((m >> i) & 1); }), tog = {};
DINGE.forEach(([g, e], i) => { tog['d' + i] = { t: 'tog', label: L3(`${NM[i].de}: ${g} kg, ${e} €`, `${NM[i].zh}：${g} kg，${e} 欧元`, `${NM[i].en}: ${g} kg, €${e}`), vis: w('pack'), on: s => { s.auto = false; } }; });
const modell = {
  cam: [V(0.1, 0.95, 1.8), V(0, 0.24, 0)], schem: L3('Gewicht und Wert', '重量与价值', 'Weight and value'),
  init: { teil: 'pack', d0: false, d1: false, d2: false, d3: false, m: 0, auto: false }, reset: s => { setz(s, 0); s.auto = false; }, act: { gier: s => { setz(s, packGierig()); s.auto = true; } },
  ctl: { ...tog, gier: { t: 'btn', label: L3('gierig packen', '贪心装包', 'pack greedily'), vis: w('pack') }, m: { t: 'sl', min: 0, max: 15, step: 1, fmt: v => `${v + 1} / 16`, label: L3('Auswahl', '组合', 'Selection'), vis: w('alle') } },
  see: s => { if (s.hide) return []; const m = maske(s), [g, e] = pack(m); return [...(g <= MAXKG ? ['w:' + e] : []), ...(s.auto ? ['gier'] : []), ...(s.teil === 'alle' ? ['m:' + m] : [])]; },
  ro: s => { const [g, e] = pack(maske(s)); return fill(g > MAXKG ? L3('{g} kg: zu schwer!', '{g} kg：太重了！', '{g} kg: too heavy!') : L3('{g} kg, Wert {e} €', '{g} kg，价值 {e} 欧元', '{g} kg, value €{e}'), { g, e }); },
  draw(s, g) {
    if (s.teil === 'alle') { const a = g.axes({ x0: 0, x1: 16.2, y0: 0, y1: 52, xs: [], ys: [0, 10, 20, 30, 40, 50], xl: '', yl: '€', l: 30, t: 16, b: 158 }); for (let m = 0; m < 16; m++) { if (s.hide || !s.seen.includes('m:' + m)) continue; const [kg, e] = pack(m); a.seg(m + 0.6, 0, m + 0.6, Math.min(52, e), `stroke:${kg > MAXKG ? 'var(--line)' : m === packBest() ? COL.gold : COL.green};stroke-width:13`); if (kg > MAXKG) g.tx(a.X(m + 0.6), 152, '✕', 9, 'middle', COL.red, 700); } return; }
    g.tx(20, 20, T(L3('Ding', '物品', 'thing')), 10, 'start', 'var(--text)', 700); [L3('kg', 'kg', 'kg'), L3('Wert', '价值', 'value'), L3('€ pro kg', '每 kg 欧元', '€ per kg')].forEach((t, i) => g.tx([140, 205, 285][i], 20, T(t), 10, 'middle', 'var(--text)', 700)); g.line(14, 27, 326, 27, 'stroke:var(--text);stroke-width:1'); DINGE.forEach(([kg, e], i) => { const y = 46 + i * 24; if (!s.hide && s['d' + i]) g.rect(14, y - 16, 312, 22, 'rx:4;fill:' + COL.gold + ';opacity:.25'); g.tx(20, y, T(NM[i]), 11, 'start', 'var(--text)', 600); g.tx(140, y, kg, 12); g.tx(205, y, `${e} €`, 12); g.tx(285, y, nz(e / kg, 1), 12, 'middle', COL.blue, 700); }); const [kg, e] = pack(maske(s)); g.rect(14, 146, 200, 16, 'rx:4;fill:none;stroke:var(--text)'); if (!s.hide) g.rect(14, 146, Math.min(200, kg * 20), 16, `rx:4;fill:${kg > MAXKG ? COL.red : COL.green}`); g.tx(224, 159, s.hide ? '?' : `${kg} / 10 kg · ${e} €`, 11.5, 'start', s.hide || kg > MAXKG ? COL.red : 'var(--text)', 700);
  },
  build(s, k) {
    const m = s.hide ? 0 : maske(s), [kg] = pack(m), h = 0.055; k.box(1.86, 0.03, 0.8, 0x7d8890, 0, 0.015, 0); const wand = (a, b, c, x, y, z) => k.box(a, b, c, k.glass(0x8a6a3a, 0.4), x, y, z); k.box(0.44, 0.03, 0.34, 0x6d5230, 0.5, 0.045, 0); wand(0.02, MAXKG * h, 0.34, 0.29, 0.06 + MAXKG * h / 2, 0); wand(0.02, MAXKG * h, 0.34, 0.71, 0.06 + MAXKG * h / 2, 0); wand(0.44, MAXKG * h, 0.02, 0.5, 0.06 + MAXKG * h / 2, -0.17); k.label(V(0.5, 0.0, 0.28), s.hide ? '?' : `${kg} / 10 kg`); if (kg > MAXKG) k.box(0.5, 0.012, 0.4, 0xd23b2a, 0.5, 0.06 + MAXKG * h, 0); let y = 0.06; DINGE.forEach(([g, e], i) => { if ((m >> i) & 1) { k.box(0.36, g * h - 0.006, 0.28, F[i], 0.5, y + g * h / 2, 0); k.label(V(0.5, y + g * h / 2 - 0.03, 0.15), `${g} kg · ${e} €`); y += g * h; } else { const x = -0.78 + i * 0.27; k.box(0.2, g * h, 0.24, F[i], x, 0.03 + g * h / 2, 0); k.label(V(x, 0.03 + g * h, 0), T(NM[i])); k.label(V(x, -0.02, 0.24), `${g} kg · ${e} €`); } }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.ruck3d = makeSim({ modell });
