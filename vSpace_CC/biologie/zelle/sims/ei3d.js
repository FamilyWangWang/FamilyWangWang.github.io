/* Egg without a shell – lesson L-C09, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'essig' (te hours in vinegar 0…24) | 'bad' (c sugar in % 0 | 5 | 10 | 20 | 40 | 60 or x = unknown syrup of 20 %, t hours 0…24), tipp
   seen 'essig:<te>' · 'b:<c>' (after 24 h). Naked egg 70.0 g; final change ENDE in %, time constant 8 h. */
import { T, L3, V, COL, THREE, fill, nz, sg, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, becher } from '../../../shared/labor3.js';
const ENDE = { 0: 19, 5: 8, 10: 0, 20: -15, 40: -33, 60: -45 }, w = x => s => s.teil === x, C = s => (s.x ? 20 : s.c), f24 = 1 - Math.exp(-3), pro = (c, t) => ENDE[c] / f24 * (1 - Math.exp(-t / 8)), masse = s => 70 * (1 + pro(C(s), s.t) / 100), schale = te => Math.max(0, 1 - te / 20);
const modell = {
  cam: [V(0.35, 0.75, 1.55), V(0, 0.27, 0)], schem: s => (s.teil === 'essig' ? L3('Schale und Gas', '蛋壳与气体', 'Shell and gas') : L3('Änderung der Masse nach 24 Stunden in %', '24 小时后质量的变化（%）', 'Change of mass after 24 hours in %')),
  init: { teil: 'bad', te: 0, c: 0, t: 0, x: false, tipp: 0 },
  ctl: {
    te: { t: 'sl', min: 0, max: 24, step: 2, fmt: v => nz(v) + ' h', label: L3('Stunden im Essig', '在醋里的小时数', 'Hours in vinegar'), vis: w('essig') },
    c: { t: 'seg', label: L3('Zucker im Wasser', '水中的含糖量', 'Sugar in the water'), opts: [0, 5, 10, 20, 40, 60].map(c => [c, c + ' %']), vis: s => s.teil === 'bad' && !s.x, on: s => { s.t = 0; } },
    t: { t: 'sl', min: 0, max: 24, step: 4, fmt: v => nz(v) + ' h', label: L3('Stunden im Bad', '浸泡的小时数', 'Hours in the bath'), vis: w('bad') },
    tipp: { t: 'seg', label: L3('Der Sirup enthält', '糖浆含糖', 'The syrup contains'), opts: [[5, '5 %'], [20, '20 %'], [40, '40 %']], vis: s => s.x }
  },
  see: s => (s.hide ? [] : s.teil === 'essig' ? ['essig:' + s.te] : s.t === 24 ? [s.x ? 'x' : 'b:' + s.c] : []),
  ro: s => (s.teil === 'essig' ? (schale(s.te) ? fill(L3('Noch {p} % der Schale', '蛋壳还剩 {p} %', '{p} % of the shell left'), { p: nz(schale(s.te) * 100, 0) }) : T(L3('Die Schale ist weg. Nur die Haut hält das Ei zusammen.', '蛋壳没了，只有薄膜包着鸡蛋。', 'The shell is gone. Only the skin holds the egg together.'))) : fill(L3('Masse {m} g · Änderung {d} %', '质量 {m} g · 变化 {d} %', 'Mass {m} g · change {d} %'), { m: nz(masse(s), 1), d: (pro(C(s), s.t) > 0.5 ? '+' : '') + sg(pro(C(s), s.t), 0) })),
  draw(s, g) {
    if (s.teil === 'essig') { const q = s.hide ? 1 : schale(s.te); g.tx(30, 40, T(L3('Schale (Kalk)', '蛋壳（碳酸钙）', 'Shell (lime)')), 11, 'start', 'var(--text)', 600); g.rect(30, 48, 250, 22, 'fill:none;stroke:var(--muted)'); g.rect(30, 48, 250 * q, 22, 'fill:' + COL.gold); g.tx(30, 100, T(L3('Kohlendioxid entwichen', '已放出的二氧化碳', 'Carbon dioxide released')), 11, 'start', 'var(--text)', 600); g.rect(30, 108, 250, 22, 'fill:none;stroke:var(--muted)'); g.rect(30, 108, 250 * (1 - q), 22, 'fill:' + COL.blue); return; }
    const a = g.axes({ x0: 0, x1: 65, y0: -50, y1: 25, xs: [0, 10, 20, 40, 60], ys: [-40, -20, 0, 20], xl: T(L3('Zucker in %', '含糖 %', 'sugar in %')), yl: '%', b: 158 }); if (s.hide) return; const q = [0, 5, 10, 20, 40, 60].filter(c => s.seen.includes('b:' + c)); if (q.length > 1) g.path(q.map(c => [a.X(c), a.Y(ENDE[c])]), 'stroke:' + COL.blue + ';stroke-width:1.4;stroke-dasharray:4 3'); q.forEach(c => a.dot(c, ENDE[c], COL.blue, 4)); if (s.x && s.t) { const v = pro(20, s.t); a.seg(0, v, 65, v, 'stroke:' + COL.red + ';stroke-width:2'); a.txt(65, v, T(L3('Sirup', '糖浆', 'syrup')), COL.red, 10, 'end', 0, 12); } else if (s.t) a.dot(s.c, pro(s.c, s.t), COL.red, 4.5);
  },
  build(s, k) {
    tisch(k, 1.5, 0.9); const e = s.teil === 'essig', c = C(s); becher(k, 0, 0, 0, 0.3, 0.56, 0.82, e ? 0xe6e2c2 : s.x ? 0xd9b98a : [0xb9dcea, 0xbddbe2, 0xc2d9d8, 0xcdd5c6, 0xd8cda8, 0xe0c48c][[0, 5, 10, 20, 40, 60].indexOf(c)], 0.42); const m = e ? 1 : 1 + (s.hide ? 0 : pro(c, s.t)) / 100, R = 0.155 * Math.pow(m, 0.75), y = R * 0.95 + 0.02, q = e ? (s.hide ? 1 : schale(s.te)) : 0;
    const dot = k.ball(R * 0.45, 0xe39a1f, 0, y, 0); dot.renderOrder = 1; const hm = k.glass(0xf3ddb0, 0.42 + 0.58 * q); hm.side = THREE.FrontSide; const h = k.ball(R, hm, 0, y, 0); h.scale.set(1.25 + (m < 0.95 ? (0.95 - m) * 0.25 : 0), m < 0.95 ? 1 - (0.95 - m) * 0.35 : 1, 1); h.renderOrder = 2; if (q > 0.02) { const sm = new THREE.MeshStandardMaterial({ color: 0xc98f5c, roughness: 0.75, transparent: true, opacity: Math.min(1, 0.15 + q) }); const o = k.ball(R * 1.02, sm, 0, y, 0); o.scale.x = 1.25; o.renderOrder = 3; }
    k.label(V(0, 0.62, 0), e ? T(L3('Essig', '醋', 'vinegar')) : s.x ? T(L3('Sirup', '糖浆', 'syrup')) : c === 0 ? T(L3('reines Wasser', '纯水', 'pure water')) : fill(L3('{c} % Zucker', '含糖 {c} %', '{c} % sugar'), { c })); if (!e) { k.box(0.24, 0.05, 0.2, 0x33414a, 0.56, 0.025, 0.18); k.box(0.2, 0.008, 0.16, 0xc9d2d6, 0.56, 0.055, 0.18); k.label(V(0.56, 0.08, 0.18), s.hide ? '? g' : nz(masse(s), 1) + ' g'); }
    const bl = []; for (let i = 0; i < 22; i++) bl.push([k.ball(0.006 + (i % 3) * 0.003, k.glass(0xffffff, 0.85), 0, 0, 0), i]); const pf = []; if (!e && !s.hide && s.t && s.t < 24 && Math.abs(ENDE[c]) > 1) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const o = k.ball(0.012, 0x2f6fae, 0, 0, 0); pf.push([o, a, i]); } return { bl, pf, R, y, t: 0, rein: ENDE[c] > 0 };
  },
  frame(s, dt, f) { f.t += Math.min(dt, 0.05); const an = s.teil === 'essig' && !s.hide && s.te < 20; f.bl.forEach(([b, i]) => { b.visible = an; if (!an) return; const q = (f.t * 0.35 + i * 0.137) % 1, a = i * 2.4; b.position.set(Math.cos(a) * f.R * 1.15, f.y + q * 0.26, Math.sin(a) * f.R * 0.95); }); f.pf.forEach(([o, a, i]) => { const q0 = (f.t * 0.5 + i * 0.13) % 1, q = f.rein ? 1 - q0 : q0, r = f.R * (0.75 + 0.75 * q); o.position.set(Math.cos(a) * r * 1.2, f.y + Math.sin(i * 2) * 0.05, Math.sin(a) * r); }); }
};
window.Sims = window.Sims || {};
window.Sims.ei3d = makeSim({ modell });
