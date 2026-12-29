/* The seismoscope of Zhang Heng – lesson HT-B07, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'ruck' (ri direction of the jerk of the ground '0' N | '2' E | '4' S | '6' W) | 'schwelle' (e 1…6) | 'ort' (n number of stations 1…2)
   seen 'r:<ri>' · 'e:<e>' · 'o:<n>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.beben3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch } from '../../shared/figuren.js';
const w = x => s => s.teil === x, BRONZE = 0x8f7a45, GRUEN = 0x4f7d5c, HR = { 0: L3('Norden', '北', 'north'), 2: L3('Osten', '东', 'east'), 4: L3('Süden', '南', 'south'), 6: L3('Westen', '西', 'west') }, vek = (i, r, y = 0) => V(r * Math.sin(i * Math.PI / 4), y, -r * Math.cos(i * Math.PI / 4));
const EREIG = [['tuer', L3('Tür schlägt zu', '关门', 'door slams')], ['karren', L3('Karren fährt vorbei', '马车经过', 'cart passes')], ['beben', L3('fernes Erdbeben', '远处地震', 'distant earthquake')]], an = (s, e) => Z.STOSS[e] >= s.e;
const modell = {
  cam: [V(0.35, 1.25, 1.95), V(0, 0.34, 0)], schem: s => (s.teil === 'ruck' ? L3('Von oben: Boden und Pendel', '俯视：地面与摆', 'From above: ground and pendulum') : s.teil === 'schwelle' ? L3('Welche Stöße lösen aus?', '哪些震动会触发？', 'Which jerks set it off?') : L3('Karte mit Stationen', '观测站地图', 'Map with stations')),
  init: { teil: 'ruck', ri: '0', e: 1, n: 1 },
  ctl: { ri: { t: 'seg', label: L3('Der Boden ruckt nach', '地面突然移向', 'The ground jerks to the'), opts: ['0', '2', '4', '6'].map(v => [v, HR[v]]), vis: w('ruck') }, e: { t: 'sl', min: 1, max: 6, step: 1, label: L3('Nötige Stärke zum Auslösen', '触发所需的强度', 'Strength needed to set it off'), vis: w('schwelle') }, n: { t: 'sl', min: 1, max: 2, step: 1, label: L3('Zahl der Stationen', '观测站数量', 'Number of stations'), vis: w('ort') } },
  see: s => (s.hide ? [] : s.teil === 'ruck' ? ['r:' + s.ri] : s.teil === 'schwelle' ? ['e:' + s.e] : ['o:' + s.n]),
  ro(s) {
    if (s.teil === 'ruck') return fill(L3('Der Boden ruckt nach {a}. Das Pendel bleibt zurück und schlägt gegen die Seite im {b}.', '地面移向{a}，摆留在原处，撞向{b}边。', 'The ground jerks to the {a}. The pendulum stays behind and hits the {b} side.'), { a: T(HR[s.ri]), b: T(HR[(+s.ri + 4) % 8]) });
    if (s.teil === 'schwelle') { const l = EREIG.filter(([e]) => an(s, e)).map(([, n]) => T(n)); return l.length ? fill(L3('Kugel fällt bei: {l}.', '铜球落下：{l}。', 'The ball falls for: {l}.'), { l: l.join(', ') }) : T(L3('Nichts löst aus, auch das Erdbeben nicht.', '什么都不触发，地震也不行。', 'Nothing sets it off, not even the earthquake.')); }
    return T(s.n === 1 ? L3('Eine Station kennt nur die Richtung: Das Beben liegt irgendwo auf der Linie.', '一个站只知道方向：震中在这条线上的某处。', 'One station knows only the direction: the earthquake lies somewhere on the line.') : L3('Zwei Linien schneiden sich in einem Punkt.', '两条线交于一点。', 'Two lines meet in one point.'));
  },
  draw(s, g) {
    if (s.teil === 'ort') { g.rect(20, 14, 300, 152, 'fill:none;stroke:var(--line)'); const Q = [250, 48], P = [[70, 138], [270, 146]]; if (!s.hide) P.slice(0, s.n).forEach(([x, y]) => { const f = 1.22; g.line(x, y, x + (Q[0] - x) * f, y + (Q[1] - y) * f, `stroke:${COL.red};stroke-width:1.6;stroke-dasharray:5 3`); }); P.forEach(([x, y], i) => { g.dot(x, y, COL.blue, 6); g.tx(x, y + 17, 'AB'[i], 11, 'middle', 'var(--text)', 700); }); if (s.hide) g.tx(170, 90, '?', 30, 'middle', COL.red, 700); else if (s.n === 2) g.dot(...Q, COL.red, 7); return; }
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'ruck') { const d = vek(+s.ri, 1), c = [170 + d.x * 26, 90 + d.z * 26]; g.s.el('circle', { cx: 170, cy: 90, r: 52, style: 'fill:none;stroke:var(--line);stroke-width:2;stroke-dasharray:4 4' }); g.s.el('circle', { cx: c[0], cy: c[1], r: 52, style: 'fill:none;stroke:#8f7a45;stroke-width:5' }); g.dot(170, 90, COL.red, 12); g.line(170 + d.x * 90, 90 + d.z * 74, 170 + d.x * 112, 90 + d.z * 88, `stroke:${COL.blue};stroke-width:5`); g.tx(20, 168, T(L3('rot: Pendel, bleibt fast stehen', '红：摆，几乎不动', 'red: pendulum, almost stays in place')), 9, 'start'); return; }
    EREIG.forEach(([e, n], i) => { const y = 38 + i * 42, v = Z.STOSS[e] * 38, o = an(s, e); g.tx(20, y - 7, T(n), 10, 'start', 'var(--text)', 600); g.rect(20, y, v, 14, 'fill:' + (o ? COL.red : COL.grey)); }); const x = 20 + s.e * 38 - 2; g.line(x, 22, x, 150, 'stroke:var(--text);stroke-width:2;stroke-dasharray:5 3'); g.tx(Math.min(x, 280), 166, T(L3('Schwelle', '阈值', 'threshold')), 10, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    if (s.teil === 'ort') { k.box(2.0, 0.03, 1.3, 0xb8b487, 0, 0.0, 0); const Q = V(0.55, 0.02, -0.42), P = [V(-0.7, 0.02, 0.4), V(0.7, 0.02, 0.48)]; P.forEach((p, i) => { k.cyl(0.07, 0.12, BRONZE, p.x, 0.08, p.z); const o = k.ball(0.07, BRONZE, p.x, 0.14, p.z); o.scale.y = 0.6; k.label(V(p.x, 0.22, p.z), 'AB'[i]); }); if (s.hide) { k.label(V(0, 0.2, -0.2), '?'); return; } P.slice(0, s.n).forEach(p => { const e = p.clone().lerp(Q, 1.25); k.rod(V(p.x, 0.03, p.z), V(e.x, 0.03, e.z), 0.007, 0xc44832); }); if (s.n === 2) [0.07, 0.13, 0.19].forEach(r => { const o = k.add(new THREE.TorusGeometry(r, 0.006, 6, 40), 0xc44832, Q.x, 0.03, Q.z); o.rotation.x = Math.PI / 2; }); return; }
    k.box(2.0, 0.02, 1.5, 0xb7ab8a, 0, -0.01, 0); const ri = s.teil === 'ruck' ? +s.ri : 6, d = s.hide ? V(0, 0, 0) : s.teil === 'ruck' ? vek(ri, 0.07) : V(0, 0, 0), aus = s.hide ? null : s.teil === 'ruck' ? (ri + 4) % 8 : s.e <= 4 ? 2 : null;
    const pr = [[0.2, 0.04], [0.25, 0.14], [0.3, 0.3], [0.28, 0.46], [0.18, 0.58], [0.14, 0.66], [0.16, 0.7]].map(p => new THREE.Vector2(...p)), gef = k.add(new THREE.LatheGeometry(pr, 48), k.glass(BRONZE, 0.42), d.x, 0, d.z); gef.castShadow = false; k.cyl(0.21, 0.04, BRONZE, d.x, 0.02, d.z, 40);
    k.rod(V(d.x, 0.7, d.z), V(0, 0.2, 0), 0.008, 0x3a3326); k.ball(0.055, 0xc44832, 0, 0.18, 0); k.rod(V(d.x - 0.16, 0.7, d.z), V(d.x + 0.16, 0.7, d.z), 0.01, 0x3a3326);
    for (let i = 0; i < 8; i++) { const a = vek(i, 0.28, 0.44).add(d), b = vek(i, 0.4, 0.4).add(d); k.rod(a, b, 0.022, GRUEN); k.ball(0.034, GRUEN, b.x, b.y, b.z); const t = vek(i, 0.46, 0.035).add(d), f = k.ball(0.045, 0x6a7a48, t.x, t.y, t.z); f.scale.y = 0.75; const z = i === aus ? vek(i, 0.455, 0.085).add(d) : vek(i, 0.435, 0.395).add(d); k.ball(i === aus ? 0.026 : 0.018, 0xe0b040, z.x, z.y, z.z); }
    if (s.teil === 'ruck') { if (!s.hide) { const a = vek(ri, 0.62, 0.03), b = vek(ri, 0.88, 0.03); k.arrow(a, b, 0.014, 0x2f6fae); } k.label(vek(0, 0.72, 0.06), 'N'); }
    else { k.box(0.26, 0.1, 0.16, 0x8f6238, -0.78, 0.12, 0.35); [-1, 1].forEach(q => { const r = k.cyl(0.07, 0.02, 0x4d3a2a, -0.78, 0.07, 0.35 + q * 0.09, 16); r.rotation.x = Math.PI / 2; }); mensch(k, -0.55, 0, 0.4, 0.22); }
  }
};
window.Sims = window.Sims || {};
window.Sims.beben3d = makeSim({ modell });
