/* Food tests for starch, sugar, protein and fat – lesson Y-B10, built on mathe/idee/sims/kit3d.js (ES module).
   keys probe (water, potato, grape, egg white, milk, walnut, x), test 'iod' | 'zucker' | 'biuret' | 'fett', warm (sugar test in the hot bath), trocken (grease spot after drying), tipp
   seen '<probe>:<test>' – the sugar test only counts when heated, the grease spot only when dried. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, rohr, gestell, GLAS } from '../../../shared/labor3.js';
const P = { wasser: ['', L3('Wasser', '水', 'water'), 0xdfeaee], kartoffel: ['i', L3('Kartoffel', '土豆', 'potato'), 0xf0e3b4], traube: ['z', L3('Traube', '葡萄', 'grape'), 0xd8e6a4], eiklar: ['b', L3('Eiklar', '蛋清', 'egg white'), 0xf0eedc], milch: ['zbf', L3('Milch', '牛奶', 'milk'), 0xfbfaf2], nuss: ['bf', L3('Walnuss', '核桃', 'walnut'), 0xd9c09a], x: ['ib', L3('Probe X', '样品 X', 'sample X'), 0xf5f2e8] };
const TE = { iod: ['i', L3('Iodlösung', '碘液', 'iodine solution'), L3('Stärke', '淀粉', 'starch')], zucker: ['z', L3('Fehling-Probe', '斐林试剂', 'Fehling’s test'), L3('Zucker', '还原糖', 'sugar')], biuret: ['b', L3('Biuret-Probe', '双缩脲试剂', 'biuret test'), L3('Eiweiß', '蛋白质', 'protein')], fett: ['f', L3('Fettfleckprobe', '油斑实验', 'grease spot test'), L3('Fett', '脂肪', 'fat')] };
const hat = (p, t) => P[p][0].includes(TE[t][0]), fertig = s => (s.test === 'zucker' ? s.warm : s.test === 'fett' ? s.trocken : true);
const FARBE = { iod: [0xd9a441, 0x1c2140], zucker: [0x2f79c9, 0xb8492a], biuret: [0x7db4dd, 0x7a4aa8] };
const TEXT = { iod: [L3('bleibt gelbbraun', '仍是黄褐色', 'stays yellow-brown'), L3('blauschwarz', '蓝黑色', 'blue-black')], zucker: [L3('bleibt blau', '仍是蓝色', 'stays blue'), L3('ziegelrot', '砖红色', 'brick-red')], biuret: [L3('bleibt hellblau', '仍是浅蓝色', 'stays light blue'), L3('violett', '紫色', 'violet')], fett: [L3('kein Fleck bleibt', '没有留下斑点', 'no spot remains'), L3('durchscheinender Fleck bleibt', '留下透光的斑点', 'a translucent spot remains')] };
const modell = {
  cam: [V(0.3, 0.75, 1.75), V(0, 0.22, 0)], schem: L3('Dein Protokoll', '你的实验记录', 'Your record'),
  init: { probe: 'wasser', test: 'iod', warm: false, trocken: false, tipp: '' },
  ctl: {
    probe: { t: 'seg', many: true, label: L3('Probe', '样品', 'Sample'), opts: ['wasser', 'kartoffel', 'traube', 'eiklar', 'milch', 'nuss'].map(p => [p, P[p][1]]) },
    test: { t: 'seg', many: true, label: L3('Nachweis', '检验方法', 'Test'), opts: Object.keys(TE).map(p => [p, TE[p][1]]) },
    warm: { t: 'tog', label: L3('Im heißen Wasserbad erhitzen', '放进热水浴加热', 'Heat in the hot water bath'), vis: s => s.test === 'zucker' },
    trocken: { t: 'tog', label: L3('Papier trocknen lassen', '让纸晾干', 'Let the paper dry'), vis: s => s.test === 'fett' },
    tipp: { t: 'seg', many: true, label: L3('Was steckt in Probe X?', '样品 X 里有什么？', 'What is in sample X?'), opts: [['a', L3('Stärke und Eiweiß', '淀粉和蛋白质', 'starch and protein')], ['b', L3('Zucker und Fett', '糖和脂肪', 'sugar and fat')], ['c', L3('nur Stärke', '只有淀粉', 'only starch')]], vis: s => s.probe === 'x' }
  },
  see: s => (!s.hide && fertig(s) ? [s.probe + ':' + s.test] : []),
  ro: s => T(P[s.probe][1]) + ' + ' + T(TE[s.test][1]) + ': ' + (s.test === 'zucker' && !s.warm ? T(L3('kalt, noch blau', '没加热，仍是蓝色', 'cold, still blue')) : s.test === 'fett' && !s.trocken ? T(L3('Papier noch feucht', '纸还是湿的', 'paper still wet')) : T(TEXT[s.test][Number(hat(s.probe, s.test))])),
  draw(s, g) {
    const ps = s.probe === 'x' ? ['wasser', 'x'] : ['wasser', 'kartoffel', 'traube', 'eiklar', 'milch', 'nuss'], x0 = 98, w = 58, h = 23; Object.keys(TE).forEach((t, j) => { g.tx(x0 + w * (j + 0.5), 18, T(TE[t][2]), 11, 'middle', t === s.test ? COL.red : 'var(--text)', 700); });
    ps.forEach((p, i) => { const y = 26 + i * h; if (p === s.probe) g.rect(6, y, 326, h, 'fill:' + COL.gold + ';opacity:.14'); g.tx(12, y + 15.5, T(P[p][1]), 11, 'start', 'var(--text)', 600); g.line(6, y, 332, y, 'stroke:var(--line)'); Object.keys(TE).forEach((t, j) => { if (s.hide || !s.seen.includes(p + ':' + t)) return; const q = hat(p, t); g.tx(x0 + w * (j + 0.5), y + 17, q ? '+' : '−', 16, 'middle', q ? COL.green : 'var(--muted)', 700); }); });
  },
  build(s, k) {
    tisch(k, 1.8, 0.9); const q = hat(s.probe, s.test), ps = ['wasser', s.probe]; const teller = k.cyl(0.17, 0.015, 0xf4f4f0, -0.62, 0.008, 0.12, 48); teller.receiveShadow = true;
    if (s.probe === 'kartoffel') { const o = k.ball(0.1, 0xb98d4e, -0.66, 0.09, 0.1); o.scale.set(1.25, 0.85, 0.9); const c = k.cyl(0.06, 0.02, 0xf3e6b0, -0.55, 0.026, 0.2, 32); c.castShadow = true; } else if (s.probe === 'traube') for (let i = 0; i < 9; i++) k.ball(0.036, 0x8fae3c, -0.66 + (i % 3) * 0.055 + (i > 5 ? 0.02 : 0), 0.05 + (i > 5 ? 0.05 : 0), 0.06 + (Math.floor(i / 3) % 2) * 0.06); else if (s.probe === 'eiklar') { const o = k.ball(0.075, 0xe9d3b4, -0.68, 0.07, 0.08); o.scale.y = 1.25; const f = k.ball(0.075, k.glass(0xf6f4e4, 0.75), -0.56, 0.02, 0.18); f.scale.y = 0.14; } else if (s.probe === 'milch') { k.cyl(0.055, 0.14, 0xfcfcf6, -0.62, 0.09, 0.12, 32); k.add(new THREE.CylinderGeometry(0.062, 0.062, 0.2, 32, 1, true), k.glass(GLAS, 0.35), -0.62, 0.115, 0.12); } else if (s.probe === 'nuss') [[-0.67, 0.08], [-0.57, 0.16]].forEach(([x, z]) => { for (let i = 0; i < 9; i++) { const a = i * 2.4; k.ball(0.03, i % 2 ? 0xb98a55 : 0xc79a63, x + Math.cos(a) * 0.035, 0.05 + (i % 3) * 0.014, z + Math.sin(a) * 0.03); } }); else if (s.probe === 'x') { const o = k.add(new THREE.ConeGeometry(0.11, 0.08, 32), 0xf7f3e6, -0.62, 0.055, 0.12); o.castShadow = true; } else { k.cyl(0.055, 0.12, k.glass(0xa9d0e0, 0.6), -0.62, 0.08, 0.12, 32); k.add(new THREE.CylinderGeometry(0.062, 0.062, 0.2, 32, 1, true), k.glass(GLAS, 0.35), -0.62, 0.115, 0.12); }
    k.label(V(-0.62, 0.24, 0.12), T(P[s.probe][1]));
    if (s.test === 'fett') { [0, 1].forEach(i => { const x = 0.05 + i * 0.55, p = i ? s.probe : 'wasser', fl = hat(p, 'fett'), da = !s.hide && (!s.trocken || fl); k.box(0.42, 0.5, 0.008, 0xf7f3e8, x, 0.29, 0); [-0.19, 0.19].forEach(d => k.box(0.02, 0.06, 0.06, 0x59626a, x + d, 0.03, 0)); const f = k.cyl(0.09, 0.01, da ? new THREE.MeshBasicMaterial({ color: 0xffe9a6 }) : 0xf7f3e8, x, 0.32, 0, 40); f.rotation.x = Math.PI / 2; k.label(V(x, 0.55, 0), T(P[p][1])); }); k.ball(0.05, new THREE.MeshBasicMaterial({ color: 0xfff2b0 }), 0.32, 0.3, -0.3); k.rod(V(0.32, 0, -0.3), V(0.32, 0.26, -0.3), 0.012, 0x59626a); return; }
    const xs = [0.1, 0.5], bad = s.test === 'zucker' && s.warm; if (bad) { k.cyl(0.4, 0.2, k.glass(0xf0b58c, 0.35), 0.3, 0.12, 0, 48); k.add(new THREE.CylinderGeometry(0.41, 0.41, 0.26, 48, 1, true), k.glass(GLAS, 0.25), 0.3, 0.14, 0).renderOrder = 4; k.cyl(0.42, 0.02, 0x59626a, 0.3, 0.005, 0, 48); } else gestell(k, xs, 0, 0.16);
    xs.forEach((x, i) => { const p = ps[i], j = fertig(s) && !s.hide ? Number(hat(p, s.test)) : 0; rohr(k, x, 0.025, 0, 0.065, 0.42, 0.45, s.hide ? P[p][2] : FARBE[s.test][j], 0.9); k.label(V(x, 0.48, 0), T(P[p][1])); });
    k.cyl(0.05, 0.16, s.test === 'iod' ? 0x8a4a1c : s.test === 'zucker' ? 0x2f79c9 : 0x7db4dd, -0.25, 0.08, -0.18, 24); k.cyl(0.022, 0.06, 0x26303a, -0.25, 0.19, -0.18, 16); k.label(V(-0.25, 0.22, -0.18), T(TE[s.test][1]));
  }
};
window.Sims = window.Sims || {};
window.Sims.nachweis3d = makeSim({ modell });
