/* Tower crane – lesson TB-B03, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'grenze' (last 2 | 4 | 8 t; r 5…50 m) | 'gegen' (G 0…20 t counterweight; voll toggle: 4 t at 25 m)
   seen 'm:<t>:<r>' (allowed) · 'x:<t>' (limiter has stopped it) · 'g:<G>:<leer|voll>'      numbers from technik/shared/mechanik.js
   Registers window.Sims.kran3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { KRAN, lastmoment, kran } from '../../shared/mechanik.js';
import { gruppe, hinein } from '../../shared/teile.js';
const M = 0.024, X0 = -0.36, H = 0.86, uhr = { t: 0 }, GELB = 0xe0a21c;
const gitter = (k, a, b, w, n) => { const o = [], d = b.clone().sub(a), q = Math.abs(d.y) > Math.abs(d.x), E = q ? [[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1]] : [[0, -1, -1], [0, 1, -1], [0, 1, 1], [0, -1, 1]], e = E.map(p => V(...p).multiplyScalar(w / 2));
  e.forEach((p, i) => { o.push(k.rod(a.clone().add(p), b.clone().add(p), 0.006, GELB)); const r = e[(i + 1) % 4]; for (let j = 0; j < n; j++) { const s = a.clone().addScaledVector(d, j / n), t = a.clone().addScaledVector(d, (j + 1) / n); o.push(k.rod(s.add(j % 2 ? p : r), t.add(j % 2 ? r : p), 0.0035, GELB)); } }); return o; };
const lage = s => (s.teil === 'gegen' ? kran(s.G, s.voll) : { M: 0, kippt: 0 });
const modell = {
  cam: [V(0.5, 0.95, 2.5), V(0.08, 0.5, 0)], schem: L3('Drehwirkung am Kran', '塔吊上的力矩', 'Turning effect on the crane'),
  init: { teil: 'grenze', last: 8, r: 5, G: 0, voll: false },
  ctl: {
    last: { t: 'seg', label: L3('Last am Haken', '吊钩上的重物', 'Load on the hook'), opts: [[8, '8 t'], [4, '4 t'], [2, '2 t']], vis: s => s.teil === 'grenze', on: s => { s.r = 5; } },
    r: { t: 'sl', min: 5, max: 50, step: 2.5, fmt: v => `${nz(v, 1)} m`, label: L3('Abstand vom Turm', '离塔身的距离', 'Distance from the mast'), vis: s => s.teil === 'grenze' },
    G: { t: 'sl', min: 0, max: 20, step: 5, fmt: v => `${v} t`, label: L3('Gegengewicht', '平衡重', 'Counterweight'), vis: s => s.teil === 'gegen' },
    voll: { t: 'tog', label: L3('Last anhängen (4 t bei 25 m)', '挂上重物（25 m 处 4 t）', 'Hang on the load (4 t at 25 m)'), vis: s => s.teil === 'gegen' }
  },
  see: s => (s.hide ? [] : s.teil === 'grenze' ? [lastmoment(s.last, s.r).ok ? `m:${s.last}:${s.r}` : 'x:' + s.last] : [`g:${s.G}:${s.voll ? 'voll' : 'leer'}`]),
  ro(s) {
    if (s.teil === 'grenze') { const { M: m, ok } = lastmoment(s.last, s.r); return fill(ok ? L3('{t} t · {r} m = {m} t·m: erlaubt', '{t} t · {r} m = {m} t·m：允许', '{t} t · {r} m = {m} t·m: allowed') : L3('{t} t · {r} m = {m} t·m: Der Begrenzer stoppt den Kran!', '{t} t · {r} m = {m} t·m：限制器让塔吊停下！', '{t} t · {r} m = {m} t·m: the limiter stops the crane!'), { t: s.last, r: nz(s.r, 1), m: nz(m, 1) }); }
    const k = lage(s); return T(k.kippt > 0 ? L3('Der Kran kippt nach vorn!', '塔吊向前倒！', 'The crane tips forwards!') : k.kippt < 0 ? L3('Der Kran kippt nach hinten!', '塔吊向后倒！', 'The crane tips backwards!') : L3('Der Kran steht.', '塔吊站得住。', 'The crane stands.'));
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'grenze') { const m = s.last * s.r, w = v => Math.min(290, v / 200 * 290); g.tx(20, 40, `${s.last} t · ${nz(s.r, 1)} m = ${nz(m, 1)} t·m`, 13, 'start', 'var(--text)', 700); g.rect(20, 62, w(m), 26, `fill:${m > 100 ? COL.red : COL.green}`); g.line(20 + w(100), 52, 20 + w(100), 98, 'stroke:var(--text);stroke-width:2'); g.tx(20 + w(100), 114, T(L3('Grenze: 100 t·m', '极限：100 t·m', 'limit: 100 t·m')), 10, 'middle', 'var(--text)', 700); return; }
    const vorn = 100 + (s.voll ? 100 : 0), hint = KRAN.gegen * s.G, k = lage(s), f = 0.42; g.line(170, 24, 170, 116, 'stroke:var(--text);stroke-width:2');
    g.tx(182, 34, T(L3('nach vorn', '向前', 'forwards')), 10, 'start', 'var(--muted)', 700); g.tx(158, 34, T(L3('nach hinten', '向后', 'backwards')), 10, 'end', 'var(--muted)', 700);
    g.rect(170, 44, 100 * f, 22, `fill:${COL.gold}`); if (s.voll) g.rect(170 + 100 * f, 44, 100 * f, 22, `fill:${COL.blue}`); g.rect(170 - hint * f, 80, hint * f, 22, 'fill:#7b838b'); g.tx(176 + vorn * f, 59, `${vorn} t·m`, 9, 'start', 'var(--text)', 700); if (hint) g.tx(164 - hint * f, 95, `${hint}`, 9, 'end', 'var(--text)', 700); else g.tx(162, 95, '0', 9, 'end', 'var(--text)', 700);
    g.tx(170, 138, fill(L3('Rest: {a} t·m · der Fuß hält {b} t·m', '剩余：{a} t·m · 底座能承受 {b} t·m', 'left over: {a} t·m · the base holds {b} t·m'), { a: Math.abs(k.M), b: k.halt }), 11, 'middle', k.kippt ? COL.red : 'var(--text)', 700); g.tx(170, 158, T(L3('gelb: Ausleger · blau: Last · grau: Gegengewicht', '黄：吊臂 · 蓝：重物 · 灰：平衡重', 'yellow: jib · blue: load · grey: counterweight')), 9, 'middle', 'var(--muted)');
  },
  build(s, k) {
    uhr.t = 0; k.box(2.4, 0.02, 0.9, 0xb9a988, 0, 0.01, 0); const K = lage(s), b = 0.11, g = gruppe(k, X0 + (K.kippt < 0 ? -b : b), 0.02, 0), x = K.kippt < 0 ? b : -b;   // origin at the tipping edge
    const D = s.teil === 'gegen' ? s.voll ? 4 : 0 : s.last, r = s.teil === 'gegen' ? 25 : s.r, G = s.teil === 'gegen' ? s.G : 10;
    hinein(g, k.box(2 * b, 0.05, 2 * b, 0x8b9198, x, 0.025, 0), gitter(k, V(x, 0.05, 0), V(x, H, 0), 0.07, 11), gitter(k, V(x, H + 0.03, 0), V(x + 52 * M, H + 0.03, 0), 0.045, 20), gitter(k, V(x, H + 0.03, 0), V(x - 16.5 * M, H + 0.03, 0), 0.045, 6), k.box(0.08, 0.09, 0.08, 0xd9d4c8, x + 0.075, H - 0.05, 0.06), k.rod(V(x, H, 0), V(x, H + 0.24, 0), 0.012, GELB), k.rod(V(x, H + 0.24, 0), V(x + 33 * M, H + 0.055, 0), 0.004, 0x333333), k.rod(V(x, H + 0.24, 0), V(x - 15 * M, H + 0.055, 0), 0.004, 0x333333));
    if (G) hinein(g, k.box(0.07, G * 0.011, 0.09, 0x6d757d, x - 15 * M, H - G * 0.0055, 0));
    const hx = x + r * M, hy = s.teil === 'gegen' ? 0.42 : 0.4; hinein(g, k.box(0.04, 0.025, 0.05, 0x333333, hx, H - 0.005, 0)); const zu = s.teil === 'grenze' && !lastmoment(s.last, s.r).ok, e = 0.05 * Math.cbrt(D || 0.4) * 1.1;
    if (!s.hide || s.teil === 'grenze') hinein(g, k.rod(V(hx, H, 0), V(hx, hy, 0), 0.003, 0x222222), D ? k.box(e, e, e, zu ? 0xc83a28 : 0x3f78a8, hx, hy - e / 2, 0) : k.ball(0.014, 0x333333, hx, hy, 0));
    if (D && !s.hide) { if (s.teil === 'gegen' && K.kippt) k.label(V(X0, 1.24, 0), T(L3('kippt!', '要倒了！', 'tips!'))); else k.label(V(g.position.x + hx, hy + 0.03, 0), zu ? T(L3('STOPP', '停！', 'STOP')) : `${D} t`); }
    if (s.teil === 'grenze') [10, 20, 30, 40, 50].forEach(m => { k.box(0.006, 0.004, 0.14, 0x7a6f58, X0 + m * M, 0.022, 0.2); k.label(V(X0 + m * M, -0.01, 0.3), `${m} m`); });
    if (s.hide) k.label(V(0.2, 1.08, 0), '?'); return { g, d: s.hide ? 0 : K.kippt };
  },
  frame(s, dt, r) { uhr.t += Math.min(dt, 0.05); if (r.d) r.g.rotation.z = -r.d * Math.min(0.42, 0.06 * (Math.exp(uhr.t * 1.6) - 1)); }
};
window.Sims = window.Sims || {};
window.Sims.kran3d = makeSim({ modell });
