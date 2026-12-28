/* Jet engine – lesson TM-C06, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'weg' (ort 0…5: station along the engine) | 'start' (starter, sprit toggles; an = runs by itself) | 'strahl' (m 100 | 200 | 400 | 800 kg/s, always 120 kN)
   seen 'o:<ort>' · 'f:nur' (fuel without turning) · 'f:dreht' (starter only) · 'f:an' (runs without starter) · 'l:<m>'      numbers from technik/shared/mechanik.js
   Registers window.Sims.trieb3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { STATION, strahl } from '../../shared/mechanik.js';
import { gruppe, hinein, pfeil } from '../../shared/teile.js';
const Y = 0.52, dreh = { n: 0 }, num = v => nz(v, 1), XO = [-0.86, -0.5, -0.02, 0.24, 0.52, 0.86], RO = [0.17, 0.19, 0.09, 0.11, 0.11, 0.07];
const ORT = [L3('Einlauf', '进气口', 'inlet'), L3('hinter dem Fan', '风扇后', 'behind the fan'), L3('hinter dem Verdichter', '压气机后', 'behind the compressor'), L3('hinter der Brennkammer', '燃烧室后', 'behind the combustion chamber'), L3('hinter der Turbine', '涡轮后', 'behind the turbine'), L3('Düse', '喷口', 'nozzle')];
const lauf = s => (s.an ? 100 : s.starter ? 25 : 0);
/** shell of revolution about the x axis, front part cut away; P = [[x, r], …] */
const schale = (k, P, m, auf = 1.15) => { const g = new THREE.LatheGeometry(P.map(([x, r]) => new THREE.Vector2(r, x)), 48, auf, 2 * Math.PI - 2 * auf); g.rotateZ(-Math.PI / 2); return k.add(g, new THREE.MeshStandardMaterial({ color: m, side: THREE.DoubleSide, roughness: 0.5 }), 0, Y, 0); };
const kranz = (k, x, ri, ra, n, m, b = 0.03, w = 0.55) => [...Array(n)].map((_, i) => { const q = gruppe(k, x, 0, 0), o = k.box(b, ra - ri, 0.006, m, 0, (ra + ri) / 2, 0); o.rotation.y = w; hinein(q, o); q.rotation.x = 2 * Math.PI * i / n; return q; });
const modell = {
  cam: [V(0.35, 0.9, 2.15), V(0, 0.48, 0)], schem: L3('Messwerte', '测量值', 'Readings'),
  init: { teil: 'weg', ort: 0, starter: false, sprit: false, an: false, m: 100 },
  ctl: {
    ort: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => T(ORT[v]), label: L3('Messstelle', '测量位置', 'Measuring point'), vis: s => s.teil === 'weg' },
    starter: { t: 'tog', label: L3('Anlasser', '启动机', 'Starter'), vis: s => s.teil === 'start', on: s => { if (s.starter && s.sprit) s.an = true; } },
    sprit: { t: 'tog', label: L3('Kerosin und Zündung', '煤油和点火', 'Fuel and ignition'), vis: s => s.teil === 'start', on: s => { s.an = s.sprit && (s.an || s.starter); } },
    m: { t: 'seg', label: L3('Luft pro Sekunde', '每秒空气量', 'Air per second'), opts: [[100, '100 kg'], [200, '200 kg'], [400, '400 kg'], [800, '800 kg']], vis: s => s.teil === 'strahl' }
  },
  see: s => (s.hide ? [] : s.teil === 'weg' ? ['o:' + s.ort] : s.teil === 'strahl' ? ['l:' + s.m] : s.an ? (s.starter ? [] : ['f:an']) : s.sprit ? ['f:nur'] : s.starter ? ['f:dreht'] : []),
  ro(s) {
    if (s.teil === 'weg') return fill(L3('{o}: {p} bar, {t} °C', '{o}：{p} bar，{t} °C', '{o}: {p} bar, {t} °C'), { o: T(ORT[s.ort]), p: num(STATION[s.ort][0]), t: nz(STATION[s.ort][1], 0) });
    if (s.teil === 'strahl') { const q = strahl(s.m); return fill(L3('Schub 120 kN · Strahl {v} m/s · Leistung im Strahl {p} MW', '推力 120 kN · 喷流 {v} m/s · 喷流功率 {p} MW', 'Thrust 120 kN · jet {v} m/s · power in the jet {p} MW'), { v: nz(q.v, 0), p: nz(q.P, 0) }); }
    return T(s.an ? (s.starter ? L3('Es brennt und dreht. Schalte jetzt den Anlasser ab.', '燃烧了，也转起来了。现在关掉启动机。', 'It burns and turns. Now switch off the starter.') : L3('Das Triebwerk läuft von allein!', '发动机自己运转了！', 'The engine runs by itself!')) : s.sprit ? L3('Eine Stichflamme, aber nichts dreht sich.', '一股火焰，可什么都没转。', 'A burst of flame, but nothing turns.') : s.starter ? L3('Der Anlasser dreht die Welle, noch ohne Feuer.', '启动机带着轴转，还没有点火。', 'The starter turns the shaft, still without fire.') : L3('Das Triebwerk steht.', '发动机停着。', 'The engine stands still.'));
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'weg') { [[L3('Druck in bar', '压力（bar）', 'pressure in bar'), 0, 30, COL.blue, 78], [L3('Temperatur in °C', '温度（°C）', 'temperature in °C'), 1, 1500, COL.red, 160]].forEach(([n, j, mx, c, b]) => { g.tx(16, b - 58, T(n), 9, 'start', 'var(--text)', 700); for (let i = 0; i < 6; i++) { const x = 24 + i * 51, an = i === s.ort || s.seen.includes('o:' + i), h = STATION[i][j] / mx * 40; g.line(x, b, x + 36, b, 'stroke:var(--line)'); if (an) { g.rect(x, b - h, 36, h, `fill:${c};opacity:${i === s.ort ? 1 : 0.45}`); g.tx(x + 18, b - h - 3, num(STATION[i][j]), 9, 'middle', 'var(--text)', 700); } } }); return; }
    if (s.teil === 'strahl') { [[L3('Geschwindigkeit des Strahls', '喷流速度', 'speed of the jet'), strahl(s.m).v, 1200, 'm/s', COL.blue], [L3('Leistung, die im Strahl steckt', '喷流带走的功率', 'power that goes into the jet'), strahl(s.m).P, 72, 'MW', COL.red]].forEach(([n, v, mx, e, c], i) => { const y = 42 + i * 62; g.tx(20, y, T(n), 11, 'start', 'var(--text)', 700); g.rect(20, y + 8, v / mx * 220, 20, `fill:${c}`); g.tx(28 + v / mx * 220, y + 23, `${nz(v, 0)} ${e}`, 11, 'start', 'var(--text)', 700); }); g.tx(20, 162, T(L3('Der Schub ist immer 120 kN.', '推力总是 120 kN。', 'The thrust is always 120 kN.')), 10, 'start', 'var(--muted)', 700); return; }
    const n = lauf(s); g.tx(170, 40, T(L3('Drehzahl der Welle', '轴的转速', 'speed of the shaft')), 11, 'middle', 'var(--muted)', 700); g.rect(50, 56, 240, 24, 'fill:none;stroke:var(--line)'); g.rect(50, 56, 2.4 * n, 24, `fill:${s.an ? COL.green : COL.gold}`); g.tx(170, 104, `${n} %`, 16, 'middle', 'var(--text)', 700); g.tx(170, 138, T(s.sprit ? L3('Feuer: an', '火：有', 'fire: on') : L3('Feuer: aus', '火：无', 'fire: off')), 12, 'middle', s.sprit ? COL.red : 'var(--muted)', 700);
  },
  build(s, k) {
    k.box(2.1, 0.02, 0.8, 0x8b9198, 0, 0.01, 0); const st = s.teil === 'strahl' && !s.hide, rf = st ? [0.13, 0.17, 0.235, 0.33][[100, 200, 400, 800].indexOf(s.m)] : 0.3, kern = st ? Math.min(1, rf / 0.3 + 0.12) * 0.86 : 1, r = x => x * kern;
    k.box(0.1, 0.5 - rf + 0.04, 0.12, 0x565e66, -0.28, (0.5 - rf) / 2 + 0.01, -0.0); schale(k, [[-0.74, rf + 0.06], [-0.8, rf + 0.035], [-0.74, rf + 0.012], [-0.3, rf + 0.012], [0.1, rf * 0.93], [0.1, rf * 0.93 + 0.012], [-0.3, rf + 0.06], [-0.74, rf + 0.06]], 0xd5dade);
    const Rk = [[-0.5, r(0.175)], [-0.05, r(0.125)], [0.0, r(0.15)], [0.22, r(0.15)], [0.28, r(0.12)], [0.52, r(0.15)], [0.72, r(0.11)]]; schale(k, Rk, 0x9aa4ae);
    const W = gruppe(k, 0, Y, 0); hinein(W, k.rod(V(-0.7, 0, 0), V(0.55, 0, 0), r(0.024), 0x4a525a), (() => { const c = k.add(new THREE.ConeGeometry(r(0.07), 0.13, 28), 0x3f464d, -0.74, 0, 0); c.rotation.z = Math.PI / 2; return c; })(), k.rod(V(-0.68, 0, 0), V(-0.62, 0, 0), r(0.07), 0x3f464d), kranz(k, -0.65, r(0.06), rf, 18, 0x59626b, 0.07), k.box(0.07, rf - r(0.07), 0.02, 0xd23b2a, -0.65, (rf + r(0.07)) / 2, 0));
    for (let i = 0; i < 7; i++) { const x = -0.45 + i * 0.06, a = r(0.168 - i * 0.0068), b = r(0.05 + i * 0.008); hinein(W, k.rod(V(x - 0.02, 0, 0), V(x + 0.02, 0, 0), b, 0x3a6ea0), kranz(k, x, b, a, 20, 0x5b8fc0, 0.022)); }
    for (let i = 0; i < 3; i++) { const x = 0.32 + i * 0.075, a = r(0.12 + i * 0.011), b = r(0.07); hinein(W, k.rod(V(x - 0.022, 0, 0), V(x + 0.022, 0, 0), b, 0xa0552a), kranz(k, x, b, a, 20, 0xc97a3c, 0.028, -0.6)); }
    const f = !s.hide && (s.teil !== 'start' || s.sprit); for (let i = 0; i < 12; i++) { const w = i * Math.PI / 6; if (Math.sin(w) * 0 + Math.cos(w) > 0.75 && i !== 0) continue; const o = k.ball(r(0.032), f ? new THREE.MeshStandardMaterial({ color: 0xff8a1e, emissive: 0xff5a00, emissiveIntensity: 0.9 }) : 0x6d757d, 0.11, Y + r(0.1) * Math.sin(w), r(0.1) * Math.cos(w)); o.scale.set(2.4, 1, 1); }
    { const c = k.add(new THREE.ConeGeometry(r(0.065), 0.2, 28), 0x6b5648, 0.62, Y, 0); c.rotation.z = -Math.PI / 2; }
    if (s.teil === 'weg' && !s.hide) { const x = XO[s.ort], y = Y - 0.02, z = RO[s.ort]; k.ball(0.024, 0x1fd08a, x, y, z); k.label(V(x, Y + 0.42, 0), T(ORT[s.ort])); XO.slice(0, s.ort).forEach((q, i) => k.arrow(V(q + 0.03, y, RO[i]), V(XO[i + 1] - 0.03, y, RO[i + 1]), 0.007, i > 2 ? 0xd2452f : 0x2f6fbe)); }
    const strahlen = []; if (st) { const v = strahl(s.m).v, L = 0.1 + v / 1200 * 0.42; [[rf * 0.8, 0], [-rf * 0.8, 0], [0, rf * 0.8], [0, 0]].forEach(([a, z]) => strahlen.push(pfeil(k, V(a || z ? 0.2 : 0.78, Y + a, z), V((a || z ? 0.2 : 0.78) + L, Y + a, z), 0.011, 0xd2452f))); k.label(V(0.55, Y + 0.44, 0), `${nz(v, 0)} m/s`); }
    if (s.teil === 'start' && !s.hide) { if (s.starter) { k.box(0.12, 0.09, 0.09, 0x2e8a6e, -0.35, 0.1, 0.2); k.label(V(-0.35, 0.14, 0.2), T(L3('Anlasser', '启动机', 'starter'))); } if (s.an) { const n = 0.5; k.arrow(V(0.76, Y, 0), V(0.76 + n * 0.6, Y, 0), 0.018, 0xd2452f); } if (s.sprit && !s.an) { const c = k.add(new THREE.ConeGeometry(0.06, 0.34, 20), new THREE.MeshStandardMaterial({ color: 0xffa11e, emissive: 0xff6a00, emissiveIntensity: 0.9, transparent: true, opacity: 0.75 }), 0.93, Y, 0); c.rotation.z = -Math.PI / 2; } }
    if (s.hide) k.label(V(0, Y + 0.46, 0), '?'); return { W };
  },
  frame(s, dt, r) { const z = s.hide ? 0 : s.teil === 'start' ? lauf(s) / 100 : 1, d = Math.min(dt, 0.05); dreh.n += (z - dreh.n) * Math.min(1, d * 1.6); r.W.rotation.x -= dreh.n * d * 5; }
};
window.Sims = window.Sims || {};
window.Sims.trieb3d = makeSim({ modell });
