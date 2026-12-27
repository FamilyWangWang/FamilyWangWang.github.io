/* The tooth and how decay starts – lesson Y-B06, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bau' | 'saeure'
   bau:    was 'schmelz' | 'bein' | 'mark' | 'halt'                              seen 'b:<was>'
   saeure: n sweets a day 1…8, art 'verteilt' | 'zusammen'; pH in the plaque from 8 to 20 o'clock
           model: each time the pH drops from 7 to 4.5 within 5 min and climbs back to 7 within 70 min (straight lines) → 2 + 28 = 30 min below 5.5; all at once counts as one time
           seen 's:<n>:<art>'
   Registers window.Sims.zahn3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const TEIL = { schmelz: [L3('Zahnschmelz', '牙釉质', 'enamel'), L3('härtester Stoff im Körper', '身体里最硬的物质', 'hardest material in the body')], bein: [L3('Zahnbein', '牙本质', 'dentine'), L3('knochenähnlich, spürt heiß und kalt', '像骨头，能感到冷热', 'bone-like, feels hot and cold')], mark: [L3('Zahnmark', '牙髓', 'pulp'), L3('Nerven und Blutgefäße', '神经和血管', 'nerves and blood vessels')], halt: [L3('Wurzelhaut', '牙周膜', 'root membrane'), L3('hält den Zahn federnd im Kiefer', '有弹性地把牙固定在颌骨里', 'holds the tooth springily in the jaw')] };
const bau = s => s.teil === 'bau', mal = s => (s.art === 'zusammen' ? 1 : s.n);
export const ZEIT = 30, minuten = s => mal(s) * ZEIT, zeitpunkte = s => { const n = mal(s); return Array.from({ length: n }, (_, i) => (n === 1 ? 14 : 8.5 + i * 10.5 / (n - 1))); };
const ph = (s, t) => { let p = 7; zeitpunkte(s).forEach(a => { const d = (t - a) * 60; if (d > 0 && d < 75) p = Math.min(p, d < 5 ? 7 - 0.5 * d : 4.5 + (d - 5) / 28); }); return p; };
/* cross-section of a molar, half profile (x ≥ 0) as list [x, y]; mirrored */
const KRONE = [[0, 0.93], [0.09, 0.96], [0.2, 1.02], [0.3, 0.97], [0.345, 0.84], [0.33, 0.68], [0.285, 0.55]], BEIN = [[0, 0.84], [0.1, 0.87], [0.19, 0.91], [0.245, 0.86], [0.27, 0.76], [0.265, 0.64], [0.265, 0.54], [0.27, 0.4], [0.25, 0.22], [0.19, 0.07], [0.15, 0.06], [0.13, 0.2], [0.09, 0.34], [0, 0.39]], MARK = [[0, 0.68], [0.08, 0.71], [0.15, 0.74], [0.16, 0.62], [0.17, 0.42], [0.19, 0.22], [0.178, 0.12], [0.165, 0.12], [0.145, 0.24], [0.11, 0.42], [0, 0.49]];
const form = h => { const s = new THREE.Shape(), a = h.map(p => new THREE.Vector2(p[0], p[1])), b = h.slice().reverse().map(p => new THREE.Vector2(-p[0], p[1])); s.moveTo(a[0].x, a[0].y); s.splineThru(a.slice(1)); s.lineTo(b[0].x, b[0].y); s.splineThru(b.slice(1)); return s; };
const modell = {
  cam: [V(0.55, 0.95, 1.95), V(0, 0.56, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bau', was: 'schmelz', n: 2, art: 'verteilt' },
  ctl: {
    was: { t: 'seg', many: true, label: L3('Schicht', '层', 'Layer'), opts: Object.keys(TEIL).map(x => [x, TEIL[x][0]]), vis: bau },
    n: { t: 'sl', min: 1, max: 8, step: 1, label: L3('Bonbons am Tag', '每天吃几颗糖', 'Sweets a day'), vis: s => !bau(s) },
    art: { t: 'seg', label: L3('Gegessen', '吃法', 'Eaten'), opts: [['verteilt', L3('über den Tag verteilt', '分散在一天里', 'spread over the day')], ['zusammen', L3('alle auf einmal', '一次吃完', 'all at once')]], vis: s => !bau(s) }
  },
  see: s => (s.hide ? [] : [bau(s) ? 'b:' + s.was : `s:${s.n}:${s.art}`]),
  ro: s => (bau(s) ? T(TEIL[s.was][0]) + ': ' + T(TEIL[s.was][1]) : fill(L3('{m} Säureangriff(e) zu je {z} min → {g} min am Tag unter pH 5,5', '{m} 次酸侵蚀，每次 {z} min → 每天 pH 低于 5.5 共 {g} min', '{m} acid attack(s) of {z} min each → {g} min a day below pH 5.5'), { m: mal(s), z: ZEIT, g: minuten(s) })),
  draw(s, g) {
    if (bau(s)) { Object.keys(TEIL).forEach((x, i) => { const y = 38 + i * 36, k = !s.hide && s.seen.includes('b:' + x); if (x === s.was) g.rect(8, y - 19, 324, 32, 'fill:var(--line);opacity:.5'); g.tx(18, y + 2, T(TEIL[x][0]), 10, 'start', 'var(--text)', 700); g.tx(118, y + 2, k ? T(TEIL[x][1]) : '?', 9, 'start', k ? 'var(--text)' : 'var(--muted)'); }); return; }
    const A = g.axes({ x0: 8, x1: 20, y0: 4, y1: 7.5, xs: [8, 10, 12, 14, 16, 18, 20], ys: [4, 5, 6, 7], xl: '', yl: 'pH', t: 14, b: 150 }); g.tx(326, 174, T(L3('Uhrzeit', '时刻', 'time of day')), 9, 'end');
    g.rect(34, A.Y(5.5), 292, A.Y(4) - A.Y(5.5), 'fill:' + COL.red + ';opacity:.14'); g.line(34, A.Y(5.5), 326, A.Y(5.5), `stroke:${COL.red};stroke-width:1.2;stroke-dasharray:4 3`); g.tx(40, A.Y(4) - 5, T(L3('unter 5,5: Schmelz löst sich', '低于 5.5：釉质被溶解', 'below 5.5: enamel dissolves')), 8.5, 'start', COL.red, 600);
    if (s.hide) return; const P = []; for (let i = 0; i <= 720; i++) { const t = 8 + i / 60; P.push([A.X(t), A.Y(ph(s, t))]); } g.path(P, 'stroke:' + COL.blue + ';stroke-width:1.8');
  },
  build(s, k) {
    const B = bau(s), an = x => !B || s.hide || s.was === x, D = 0.3, ex = (sh, d, m, z) => { const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 14 }), m, 0, 0.06, z); return o; }, M = (x, c, o = {}) => (an(x) ? k.mat(c, Object.assign({ roughness: 0.45 }, o)) : k.mat(c, { transparent: true, opacity: 0.28, depthWrite: false }));
    k.box(1.5, 0.03, 0.62, 0x59636b, 0, 0.015, 0);
    /* jaw bone and gum with a hole for the root */
    const kie = new THREE.Shape(); kie.moveTo(-0.62, 0); kie.lineTo(0.62, 0); kie.lineTo(0.62, 0.45); kie.lineTo(0.305, 0.48); kie.lineTo(0.31, 0.38); kie.lineTo(0.285, 0.2); kie.lineTo(0.21, 0.02); kie.lineTo(0.13, 0.02); kie.lineTo(0.1, 0.18); kie.lineTo(0.05, 0.3); kie.lineTo(-0.05, 0.3); kie.lineTo(-0.1, 0.18); kie.lineTo(-0.13, 0.02); kie.lineTo(-0.21, 0.02); kie.lineTo(-0.285, 0.2); kie.lineTo(-0.31, 0.38); kie.lineTo(-0.305, 0.48); kie.lineTo(-0.62, 0.45); kie.closePath(); ex(kie, D, k.mat(0xe2cfa6, { roughness: 0.9 }), -D / 2);
    [-1, 1].forEach(q => { const z = new THREE.Shape(); z.moveTo(q * 0.62, 0.45); z.lineTo(q * 0.305, 0.48); z.quadraticCurveTo(q * 0.29, 0.62, q * 0.34, 0.62); z.quadraticCurveTo(q * 0.42, 0.6, q * 0.62, 0.57); z.closePath(); ex(z, D, k.mat(0xd97f7f, { roughness: 0.6 }), -D / 2); });
    const wh = BEIN.slice(6).map(p => [p[0] * 1.1, p[1] - 0.012]); ex(form([[0, 0.5], [0.2, 0.52], ...wh.slice(0, -1), [0, 0.35]]), D * 0.96, M('halt', 0xb7556b), -D / 2);
    const bl = B || s.hide ? 0 : Math.min(1, Math.max(0, (minuten(s) - 60) / 200)), sc = new THREE.Color(0xf7f5ee).lerp(new THREE.Color(0xc7a86a), bl); ex(form([...KRONE, [0.26, 0.52], [0, 0.52]]), D * 1.02, M('schmelz', sc.getHex(), { roughness: 0.2 }), -D * 0.51); ex(form(BEIN), D * 1.05, M('bein', 0xe6c98a), -D * 0.525); ex(form(MARK), D * 1.08, M('mark', 0xc4534a), -D * 0.54);
    if (an('mark')) [-1, 1].forEach(q => { [[0xb02a26, 0], [0x2f5fc4, 0.018], [0xe3c34a, -0.018]].forEach(([c, d]) => k.tube([V(q * 0.172 + d * 0.5, 0.05, D * 0.55), V(q * 0.18 + d, 0.26, D * 0.55), V(q * 0.145 + d, 0.52, D * 0.55), V(q * 0.1 + d, 0.73, D * 0.55)], 0.006, k.mat(c))); });
    if (!B) { const n = s.hide ? 0 : mal(s) * 5; for (let i = 0; i < n; i++) { const a = -0.28 + ((i * 0.618) % 1) * 0.56, y = 1.01 + 0.05 * Math.abs(Math.sin(i * 2.3)); const c = k.ball(0.014, k.mat(0x7a4fa3), a, y + 0.04, -0.1 + 0.2 * ((i * 0.37) % 1)); c.scale.x = 1.7; } for (let i = 0; i < s.n; i++) { const c = k.ball(0.04, k.mat([0xc44832, 0x2e8a6e, 0xe0a92e, 0x2f6fae][i % 4], { roughness: 0.2 }), -0.6 + (i % 4) * 0.095, 0.6 + 0.0, 0.0); c.position.set(0.52 + 0.0, 0.66 + 0.075 * i, 0); c.scale.y = 0.75; } if (n) k.label(V(-0.2, 1.17, 0), T(L3('Bakterien im Zahnbelag', '牙菌斑里的细菌', 'bacteria in the plaque'))); }
    else if (!s.hide) k.label({ schmelz: V(-0.42, 0.95, 0.1), bein: V(0.0, 0.88, 0.2), mark: V(0, 0.68, 0.2), halt: V(-0.3, 0.3, 0.2) }[s.was], T(TEIL[s.was][0]));
    return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.zahn3d = makeSim({ modell });
