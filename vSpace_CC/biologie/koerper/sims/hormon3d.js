/* Hormones – lesson Y-C08, built on mathe/idee/sims/kit3d.js (ES module). Insulin is lesson Y-C05.
   key teil: 'schreck' (adrenaline after a fright) | 'regel' (thyroid control loop, with or without iodine)
   schreck: zeit 0…4 = before, 1, 5, 15, 30 minutes; adrenaline 5, 100, 60, 20, 5 %; pulse 70, 130, 110, 85, 70      seen 's:<zeit>'
   regel:   jod 'g' enough | 'm' lack; wochen 0…12 step 4; lack: thyroxine 100, 80, 65, 60, TSH 100, 150, 220, 280, gland 100, 120, 150, 180 %; enough: 100      seen 'r:<jod>:<wochen>'
   Registers window.Sims.hormon3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, MIN = [0, 1, 5, 15, 30];
export const ADR = [5, 100, 60, 20, 5], PULS = [70, 130, 110, 85, 70], schild = (j, n) => { const i = n / 4; return j === 'g' ? { t: 100, h: 100, d: 100 } : { t: [100, 80, 65, 60][i], h: [100, 150, 220, 280][i], d: [100, 120, 150, 180][i] }; };
const ZT = [L3('vorher', '之前', 'before'), ...MIN.slice(1).map(m => L3(m === 1 ? 'nach 1 Minute' : `nach ${m} Minuten`, `${m} 分钟后`, m === 1 ? 'after 1 minute' : `after ${m} minutes`))]; let uhr = 0;
const modell = {
  cam: [V(0.35, 0.8, 1.85), V(0, 0.56, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'schreck', zeit: 0, jod: 'g', wochen: 0 },
  ctl: {
    zeit: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(ZT[v]), label: L3('Schreck', '受惊', 'Fright'), vis: w('schreck') },
    jod: { t: 'seg', label: L3('Jod im Essen', '食物中的碘', 'Iodine in the food'), opts: [['g', L3('genug', '充足', 'enough')], ['m', L3('zu wenig', '不足', 'too little')]], vis: w('regel') },
    wochen: { t: 'sl', min: 0, max: 12, step: 4, fmt: v => fill(L3('{v} Wochen', '{v} 周', '{v} weeks'), { v }), label: L3('Zeit', '时间', 'Time'), vis: w('regel') }
  },
  see: s => (s.hide ? [] : s.teil === 'schreck' ? ['s:' + s.zeit] : [`r:${s.jod}:${s.wochen}`]),
  ro: s => { if (s.teil === 'schreck') return fill(L3('Adrenalin im Blut: {a} % · Puls {p}', '血中肾上腺素：{a} % · 脉搏 {p}', 'Adrenaline in the blood: {a} % · pulse {p}'), { a: ADR[s.zeit], p: PULS[s.zeit] }); const q = schild(s.jod, s.wochen); return fill(L3('Schilddrüsenhormon {t} % · Befehlshormon TSH {h} % · Größe der Schilddrüse {d} %', '甲状腺激素 {t} % · 指令激素 TSH {h} % · 甲状腺大小 {d} %', 'thyroid hormone {t} % · command hormone TSH {h} % · size of the thyroid {d} %'), q); },
  draw(s, g) {
    if (s.teil === 'schreck') { const A = g.axes({ x0: 0, x1: 30, y0: 0, y1: 140, xs: [5, 10, 15, 20, 25, 30], ys: [0, 35, 70, 105, 140], xl: '', l: 36, t: 28, b: 144 }); g.tx(110, 14, T(L3('Adrenalin in %', '肾上腺素（%）', 'adrenaline in %')), 9.5, 'middle', COL.gold, 700); g.tx(240, 14, T(L3('Puls je Minute', '每分钟脉搏', 'pulse per minute')), 9.5, 'middle', COL.red, 700); g.tx(326, 170, T(L3('Minuten', '分钟', 'minutes')), 9, 'end'); if (!s.hide) s.seen.filter(x => x[0] === 's').forEach(x => { const i = +x.slice(2); A.dot(MIN[i], ADR[i], COL.gold, 4); A.dot(MIN[i], PULS[i], COL.red, 4); }); return; }
    const q = schild(s.jod, s.wochen); g.tx(170, 16, T(L3('Im Vergleich zum Normalwert', '与正常值相比', 'Compared with normal')), 9.5, 'middle', 'var(--text)', 700); [[L3('Schilddrüsenhormon', '甲状腺激素', 'thyroid hormone'), q.t, COL.gold], [L3('TSH', 'TSH', 'TSH'), q.h, COL.violet], [L3('Drüsengröße', '腺体大小', 'size of gland'), q.d, COL.red]].forEach(([n, v, c], i) => { const y = 34 + i * 38; g.tx(16, y + 14, T(n), 9.5, 'start', 'var(--text)', 600); if (s.hide) return g.tx(134, y + 14, '?', 12, 'start', COL.red, 700); g.rect(128, y, v * 0.56, 20, 'fill:' + c); g.tx(134 + v * 0.56, y + 14, v + ' %', 9.5, 'start', 'var(--text)', 700); }); g.line(184, 28, 184, 138, 'stroke:var(--text);stroke-dasharray:4 3'); g.tx(184, 152, '100 %', 9);
  },
  build(s, k) {
    const h = s.hide, hm = k.glass(0xe3b79a, 0.32), te = [], kopf = k.ball(0.15, hm, 0, 1.0, 0); kopf.scale.set(0.85, 1.05, 0.9); k.cyl(0.055, 0.12, hm, 0, 0.83, 0); const ru = k.add(new THREE.CapsuleGeometry(0.17, 0.32, 8, 24), hm, 0, 0.5, 0); ru.scale.set(1.15, 1, 0.7);
    [-1, 1].forEach(q => { k.rod(V(q * 0.2, 0.7, 0), V(q * 0.31, 0.32, 0.03), 0.045, hm); k.rod(V(q * 0.09, 0.24, 0), V(q * 0.1, 0.03, 0), 0.06, hm); }); k.ball(0.09, 0xe6b3a6, 0, 1.03, 0); k.ball(0.022, 0x8e5fb0, 0, 0.945, 0.035);
    const bahn = [V(0, 0.93, 0.05), V(0.035, 0.82, 0.05), V(0.03, 0.66, 0.08), V(0.07, 0.5, 0.06), V(0.06, 0.34, 0.04), V(-0.05, 0.34, 0.04), V(-0.06, 0.5, 0.06), V(-0.03, 0.66, 0.08), V(-0.03, 0.82, 0.05)], cu = new THREE.CatmullRomCurve3(bahn, true); k.add(new THREE.TubeGeometry(cu, 90, 0.009, 8, true), k.mat(0xc0392b), 0, 0, 0);
    const p = h ? 70 : s.teil === 'schreck' ? PULS[s.zeit] : 70, hz = k.ball(0.055, 0xb5302a, 0.03, 0.62, 0.09); hz.scale.y = 1.2;
    if (s.teil === 'schreck') { [-1, 1].forEach(q => { const n = k.ball(0.045, 0x9a4a3a, q * 0.1, 0.42, 0.03); n.scale.y = 1.4; const m = k.add(new THREE.ConeGeometry(0.036, 0.04, 14), k.mat(0xe0b040), q * 0.1, 0.495, 0.03); m.castShadow = false; }); k.label(V(0.17, 0.5, 0.05), T(L3('Nebenniere', '肾上腺', 'adrenal gland'))); k.label(V(0.12, 0.64, 0.1), T(L3('Herz', '心脏', 'heart'))); const n = h ? 1 : Math.round(ADR[s.zeit] / 3); for (let i = 0; i < n; i++) te.push([k.ball(0.011, 0xf2c02e, 0, 0, 0), i / n]); if (!h && s.zeit > 0 && s.zeit < 4) { const t = [L3('Pupillen weit', '瞳孔放大', 'pupils wide'), L3('Zucker ins Blut', '糖进入血液', 'sugar into the blood'), L3('Muskeln gut durchblutet', '肌肉供血充足', 'muscles well supplied')]; [[-0.2, 1.03], [-0.36, 0.52], [-0.34, 0.24]].forEach(([x, y], i) => k.label(V(x, y, 0.1), T(t[i]))); } return { te, cu, hz, p }; }
    const q = schild(s.jod, h ? 0 : s.wochen), d = Math.cbrt(q.d / 100) * 1.0 * (q.d > 100 ? 1 + (q.d - 100) / 260 : 1); [-1, 1].forEach(z => { const b = k.ball(0.025 * d, 0xc2563a, z * 0.026 * d, 0.81, 0.07); b.scale.y = 1.5; }); k.box(0.05 * d, 0.02, 0.02, 0xc2563a, 0, 0.79, 0.09); k.label(V(0.12, 0.79, 0.08), T(L3('Schilddrüse', '甲状腺', 'thyroid'))); k.label(V(-0.2, 0.95, 0.06), T(L3('Hirnanhangsdrüse', '垂体', 'pituitary gland')));
    const nT = Math.round(q.t / 8), nH = Math.round(q.h / 14); for (let i = 0; i < nT; i++) te.push([k.ball(0.011, 0xf2c02e, 0, 0, 0), i / nT]); for (let i = 0; i < nH; i++) te.push([k.ball(0.011, 0x8e5fb0, 0, 0, 0), i / nH + 0.03]); k.tube([V(0.03, 0.94, 0.12), V(0.1, 0.89, 0.13), V(0.06, 0.84, 0.12)], 0.0045, 0x8e5fb0); k.tube([V(-0.06, 0.83, 0.12), V(-0.12, 0.89, 0.13), V(-0.03, 0.94, 0.12)], 0.0045, 0xe0a820); return { te, cu, hz, p };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); o.te.forEach(([b, r]) => { const v = o.cu.getPointAt((r + uhr * 0.05 * o.p / 70) % 1); b.position.set(v.x, v.y, v.z + 0.014); }); const q = 1 + 0.09 * Math.max(0, Math.sin(uhr * 2 * Math.PI * o.p / 60)); o.hz.scale.set(q, 1.2 * q, q); }
};
window.Sims = window.Sims || {};
window.Sims.hormon3d = makeSim({ modell });
