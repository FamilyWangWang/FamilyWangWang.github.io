/* Skin – lesson Y-B07, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'schnitt' (parts of the skin in a cut block) | 'waerme' (how the skin controls body temperature)
   schnitt: ort 'o' epidermis | 'h' hair | 's' sweat gland | 'b' blood vessels | 't' touch receptor | 'f' fat      seen 's:<ort>'
   waerme:  luft 10…40 °C step 10, sport; sweat in litres per hour: rest 0, 0, 0.1, 0.5; sport 0.3, 0.6, 1.0, 1.5; vessels narrow at 10 °C at rest, wide with sport or from 30 °C      seen 'w:<luft>:<0|1>'
   Registers window.Sims.haut3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x;
export const schweiss = (l, sp) => (sp ? [0.3, 0.6, 1, 1.5] : [0, 0, 0.1, 0.5])[l / 10 - 1], weit = (l, sp) => (sp || l >= 30 ? 2 : l >= 20 ? 1 : 0);
const ORT = { o: L3('Oberhaut', '表皮', 'Epidermis'), h: L3('Haar', '毛发', 'Hair'), s: L3('Schweißdrüse', '汗腺', 'Sweat gland'), b: L3('Blutgefäße', '血管', 'Blood vessels'), t: L3('Tastkörperchen', '触觉小体', 'Touch receptor'), f: L3('Fettgewebe', '脂肪组织', 'Fatty tissue') };
const TUT = { o: L3('Schützt vor Schmutz, Keimen und Austrocknen. Oben liegen tote Zellen.', '阻挡污垢、病菌，防止干燥。最上面是死细胞。', 'Protects against dirt, germs and drying out. Dead cells lie on top.'), h: L3('Wächst aus einer Wurzel tief in der Haut. Ein kleiner Muskel kann es aufrichten.', '从皮肤深处的毛根长出，一块小肌肉能让它竖起来。', 'Grows from a root deep in the skin. A small muscle can make it stand up.'), s: L3('Gibt Schweiß an die Oberfläche ab. Beim Verdunsten kühlt er.', '把汗送到表面，汗蒸发时带走热量。', 'Releases sweat to the surface. It cools as it evaporates.'), b: L3('Bringen Nährstoffe und Wärme. Sie können weit oder eng werden.', '送来养分和热量，可以变宽或变窄。', 'Bring nutrients and heat. They can become wide or narrow.'), t: L3('Meldet leichte Berührungen an das Gehirn.', '把轻微的触碰报告给大脑。', 'Reports light touches to the brain.'), f: L3('Polstert, speichert Energie und hält warm.', '起缓冲作用，储存能量，还能保暖。', 'Cushions, stores energy and keeps you warm.') };
let uhr = 0;
const modell = {
  cam: [V(0.45, 0.95, 1.95), V(0, 0.36, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'schnitt', ort: 'o', luft: 20, sport: false },
  ctl: {
    ort: { t: 'seg', many: true, label: L3('Zeige', '显示', 'Show'), opts: ['o', 'h', 's', 'b', 't', 'f'].map(o => [o, ORT[o]]), vis: w('schnitt') },
    luft: { t: 'sl', min: 10, max: 40, step: 10, fmt: v => v + ' °C', label: L3('Lufttemperatur', '气温', 'Air temperature'), vis: w('waerme') },
    sport: { t: 'tog', label: L3('Rennen', '跑步', 'Running'), vis: w('waerme') }
  },
  see: s => (s.hide ? [] : s.teil === 'schnitt' ? ['s:' + s.ort] : [`w:${s.luft}:${s.sport ? 1 : 0}`]),
  ro: s => (s.teil === 'schnitt' ? T(ORT[s.ort]) + ': ' + T(TUT[s.ort]) : fill(L3('Schweiß: {l} Liter pro Stunde · Blutgefäße {g}', '出汗：每小时 {l} 升 · 血管{g}', 'Sweat: {l} litres per hour · blood vessels {g}'), { l: nz(schweiss(s.luft, s.sport), 1), g: T([L3('eng', '变窄', 'narrow'), L3('normal', '正常', 'normal'), L3('weit', '变宽', 'wide')][weit(s.luft, s.sport)]) })),
  draw(s, g) {
    if (s.teil === 'schnitt') { g.tx(170, 16, T(L3('Dicke der Hautschichten (ungefähr)', '皮肤各层的厚度（大约）', 'Thickness of the skin layers (roughly)')), 9.5, 'middle', 'var(--text)', 700); [[L3('Oberhaut', '表皮', 'epidermis'), '0,1 mm', 6, '#e8b48f'], [L3('Lederhaut', '真皮', 'dermis'), '2 mm', 46, '#e39a8c'], [L3('Unterhaut mit Fett', '皮下脂肪层', 'fatty layer below'), '5 mm +', 70, '#f0d27a']].reduce((y, [n, d, h, c]) => { g.rect(40, y, 110, h, 'fill:' + c); g.tx(162, y + Math.max(9, h / 2 + 3), T(n) + ': ' + (window.CC.I18N.lang === 'de' ? d : d.replace(',', '.')), 9.5, 'start', 'var(--text)', 600); return y + h + (h < 10 ? 6 : 2); }, 34); return; }
    const A = g.axes({ x0: 5, x1: 45, y0: 0, y1: 1.6, xs: [10, 20, 30, 40], ys: [0, 0.5, 1, 1.5], xl: '', l: 36, t: 30, b: 146 }); g.tx(180, 14, T(L3('Schweiß in Litern pro Stunde', '出汗量（升/小时）', 'Sweat in litres per hour')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Luft in °C', '气温（°C）', 'air in °C')), 9, 'end'); g.tx(110, 172, T(L3('in Ruhe', '休息', 'at rest')), 9, 'middle', COL.blue, 700); g.tx(180, 172, T(L3('Rennen', '跑步', 'running')), 9, 'middle', COL.red, 700); if (s.hide) return; s.seen.filter(x => x[0] === 'w').forEach(x => { const [, l, p] = x.split(':'); A.dot(+l, schweiss(+l, p === '1'), p === '1' ? COL.red : COL.blue, 4.5); });
  },
  build(s, k) {
    const Z = 0.34, F0 = 0.05, F1 = 0.26, D1 = 0.6, E1 = 0.68, sc = s.teil === 'schnitt', h = s.hide, on = o => sc && s.ort === o && !h, dim = (o, c) => (sc && !on(o) && !h ? new THREE.Color(c).lerp(new THREE.Color(0xe9d5c8), 0.45) : c), g = !sc && !h ? weit(s.luft, s.sport) : 1, sw = !sc && !h ? schweiss(s.luft, s.sport) : 0;
    k.box(1.5, F1 - F0, 2 * Z, k.mat(on('f') ? 0xf4c430 : 0xf0d99a, { roughness: 0.8 }), 0, (F0 + F1) / 2, 0); k.box(1.5, D1 - F1, 2 * Z, k.mat(!sc && !h && g === 2 ? 0xe98d80 : 0xeab3a4, { roughness: 0.8 }), 0, (F1 + D1) / 2, 0); k.box(1.5, E1 - D1, 2 * Z, k.mat(on('o') ? 0xd98a54 : 0xe9bf9c, { roughness: 0.85 }), 0, (D1 + E1) / 2, 0);
    for (let i = 0; i < 26; i++) { const f = k.ball(0.04, k.mat(on('f') ? 0xffd84f : 0xf7e6b0), -0.7 + 0.056 * i, 0.1 + 0.1 * (i % 2), Z); f.scale.z = 0.25; }
    const zf = Z + 0.012, fest = !sc && !h && g === 0, kipp = fest ? 0 : 0.45;
    [-0.52, 0.42].forEach((x, i) => { const a = V(x, 0.3, zf), b = V(x + 0.13 * (kipp ? 1 : 0.1), E1 + 0.0, zf), d = b.clone().sub(a).normalize(), e = b.clone().addScaledVector(d, 0.22); k.rod(a, e, 0.009, dim('h', 0x4a3020)); const w1 = k.ball(0.034, dim('h', 0xc98a6a), x, 0.3, zf); w1.scale.z = 0.5; k.rod(V(x + 0.03, 0.36, zf), V(x + 0.17, 0.58, zf), 0.012, dim('h', fest ? 0xc0392b : 0xb5665a)); if (!i) k.label(e.clone(), T(ORT.h)); });
    const P = []; for (let i = 0; i <= 60; i++) { const a = i * 0.6; P.push(V(-0.1 + 0.035 * Math.cos(a), 0.3 + 0.05 * Math.sin(a * 0.7) + 0.0006 * i, zf + 0.012 * Math.sin(a))); } P.push(V(-0.1, 0.42, zf)); for (let i = 0; i <= 10; i++) P.push(V(-0.1 + 0.012 * Math.sin(i * 1.4), 0.42 + (E1 - 0.42) * i / 10, zf)); k.tube(P, 0.009, dim('s', 0x4d9ec4)); k.label(V(-0.1, 0.24, zf), T(ORT.s));
    const r = [0.007, 0.014, 0.024][g], ad = (y, c, o) => { const Q = []; for (let i = 0; i <= 30; i++) Q.push(V(-0.74 + 1.48 * i / 30, y + 0.012 * Math.sin(i * 0.9 + o), zf - 0.004)); k.tube(Q, r, c); }; ad(0.285, dim('b', 0xc0392b), 0); ad(0.325, dim('b', 0x3f6fb5), 1); for (let i = 0; i < 7; i++) { const x = -0.66 + i * 0.21; k.tube([V(x, 0.29, zf), V(x + 0.02, 0.46, zf), V(x + 0.05, 0.565, zf), V(x + 0.08, 0.46, zf), V(x + 0.09, 0.325, zf)], r * 0.5, dim('b', 0xc85a5a)); }
    const tk = k.ball(0.028, dim('t', 0x8e5fb0), 0.14, 0.565, zf + 0.006); tk.scale.set(0.8, 1.2, 0.6); k.tube([V(0.14, 0.54, zf + 0.006), V(0.16, 0.42, zf + 0.006), V(0.13, 0.27, zf + 0.006), V(0.17, 0.08, zf + 0.006)], 0.005, dim('t', 0x8e5fb0));
    if (sc) { if (!h) { const L = { o: V(0.6, 0.64, zf), b: V(0.6, 0.31, zf), t: V(0.2, 0.55, zf), f: V(-0.45, 0.12, zf) }; Object.keys(L).forEach(o => { if (on(o)) k.label(L[o], T(ORT[o])); }); } return null; }
    const tr = []; const n = Math.round(sw * 40); for (let i = 0; i < n; i++) { const x = -0.7 + 1.4 * ((i * 37) % 61) / 60, z = -Z + 0.05 + (2 * Z - 0.1) * ((i * 23) % 31) / 30, b = k.ball(0.013, k.glass(0x4aa3dc, 0.8), x, E1 + 0.006, z); b.scale.y = 0.6; if (i % 3 === 0) tr.push([k.ball(0.008, k.glass(0x9fd0ee, 0.55), x, E1, z), i * 0.13]); }
    if (g === 2 && !h) [-0.3, 0.1, 0.6].forEach(x => k.arrow(V(x, E1 + 0.02, 0.1), V(x, E1 + 0.2, 0.1), 0.01, 0xe0532c)); if (!h) k.label(V(0.62, E1 + (g === 2 ? 0.2 : 0.02), 0.1), T(g === 2 ? L3('viel Wärme geht hinaus', '散出大量热量', 'a lot of heat goes out') : g === 0 ? L3('Wärme bleibt drinnen', '热量留在体内', 'heat stays inside') : L3('ausgeglichen', '保持平衡', 'balanced'))); return { tr };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (o.tr) o.tr.forEach(([b, r]) => { const u = (uhr * 0.35 + r) % 1; b.position.y = 0.69 + 0.26 * u; b.scale.setScalar(1 - 0.7 * u); }); }
};
window.Sims = window.Sims || {};
window.Sims.haut3d = makeSim({ modell });
