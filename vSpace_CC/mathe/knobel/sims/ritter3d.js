/* Knights and knaves – lesson MK-B08, built on mathe/idee/sims/kit3d.js (ES module). Knights always tell the truth, knaves always lie.
   keys p 1 | 2 | 3 (riddle), v = assumption, one letter per person (R knight, S knave)
   riddle 1: A "We are both knaves." → SR · riddle 2: A "At least one of us is a knave." → RS · riddle 3: A "B is a knave." B "C is a knave." C "A and B are both knaves." → SRS
   seen 'v:<p>:<assumption>' · 'loes:<p>' (everything fits). Registers window.Sims.ritter3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
import { gruppe, hinein } from '../../../technik/shared/teile.js';
const RA = {
  1: [[L3('„Wir sind beide Schurken.“', '“我们俩都是无赖。”', '“We are both knaves.”'), x => !x[0] && !x[1]], null],
  2: [[L3('„Mindestens einer von uns ist ein Schurke.“', '“我们俩至少有一个是无赖。”', '“At least one of us is a knave.”'), x => !(x[0] && x[1])], null],
  3: [[L3('„B ist ein Schurke.“', '“B 是无赖。”', '“B is a knave.”'), x => !x[1]], [L3('„C ist ein Schurke.“', '“C 是无赖。”', '“C is a knave.”'), x => !x[2]], [L3('„A und B sind beide Schurken.“', '“A 和 B 都是无赖。”', '“A and B are both knaves.”'), x => !x[0] && !x[1]]]
};
const N = s => RA[s.p].length, W = s => s.v.padEnd(N(s), 'R').slice(0, N(s)), B = s => [...W(s)].map(x => x === 'R'), pass = (s, i) => { const r = RA[s.p][i]; return !r || r[1](B(s)) === B(s)[i]; }, alle = s => RA[s.p].every((_, i) => pass(s, i));
const dreh = i => s => { const a = [...W(s)]; a[i] = a[i] === 'R' ? 'S' : 'R'; s.v = a.join(''); }, TYP = { R: L3('Ritter', '骑士', 'knight'), S: L3('Schurke', '无赖', 'knave') };
const modell = {
  cam: [V(0.1, 0.95, 2.35), V(0, 0.38, 0)], schem: L3('Annahme prüfen', '检验假设', 'Testing the assumption'), hint: L3('Ziehen: drehen · Figuren: antippen', '拖动：旋转 · 人物：点击', 'Drag: rotate · figures: tap'), init: { p: 1, v: 'RR' }, act: { t0: dreh(0), t1: dreh(1), t2: dreh(2) }, reset: s => { s.v = ''; },
  ctl: { p: { t: 'seg', label: L3('Rätsel', '谜题', 'Riddle'), opts: [[1, '1'], [2, '2'], [3, '3']], on: s => { s.v = ''; } }, ...Object.fromEntries([0, 1, 2].map(i => ['t' + i, { t: 'btn', label: L3(`${'ABC'[i]} wechseln`, `改变 ${'ABC'[i]}`, `switch ${'ABC'[i]}`), vis: s => i < N(s) }])) },
  see: s => (s.hide ? [] : [`v:${s.p}:${W(s)}`, alle(s) && 'loes:' + s.p].filter(Boolean)),
  ro(s) { const f = RA[s.p].findIndex((_, i) => !pass(s, i)); return f < 0 ? T(L3('Alles passt zusammen: Diese Annahme ist möglich.', '全都说得通：这个假设成立。', 'Everything fits: this assumption is possible.')) : fill(B(s)[f] ? L3('Widerspruch: {a} wäre ein Ritter, aber der Satz wäre falsch.', '矛盾：假设 {a} 是骑士，可这句话却是假的。', 'Contradiction: {a} would be a knight, but the statement would be false.') : L3('Widerspruch: {a} wäre ein Schurke, aber der Satz wäre wahr.', '矛盾：假设 {a} 是无赖，可这句话却是真的。', 'Contradiction: {a} would be a knave, but the statement would be true.'), { a: 'ABC'[f] }); },
  draw(s, g) { const v = W(s); RA[s.p].forEach((r, i) => { const y = 14 + i * 56, ok = pass(s, i), c = v[i] === 'R' ? COL.blue : COL.red; const q = g.rect(14, y, 74, 42, `rx:6;fill:${c}`); g.tap(q, dreh(i), 'ABC'[i]); g.tx(51, y + 18, 'ABC'[i], 14, 'middle', '#fff', 700).style.pointerEvents = 'none'; g.tx(51, y + 34, T(TYP[v[i]]), 11, 'middle', '#fff', 600).style.pointerEvents = 'none'; g.tx(98, y + 18, r ? T(r[0]) : T(L3('sagt nichts', '没有说话', 'says nothing')), 10.5, 'start', 'var(--text)', 600); if (r && !s.hide) { const wahr = r[1](B(s)); g.tx(98, y + 36, T(wahr ? L3('Satz wäre wahr', '这句话为真', 'statement would be true') : L3('Satz wäre falsch', '这句话为假', 'statement would be false')), 10.5, 'start', 'var(--muted)', 500); g.tx(318, y + 38, ok ? '✓' : '✗', 19, 'middle', ok ? COL.green : COL.red, 700); } }); },
  build(s, k) {
    k.box(2.4, 0.05, 1.3, 0xb9c69a, 0, 0, 0); k.box(2.4, 0.5, 0.06, 0xa9a49a, 0, 0.27, -0.6); for (let i = 0; i < 9; i++) k.box(0.15, 0.1, 0.06, 0xa9a49a, -1.1 + i * 0.275, 0.57, -0.6);
    const v = W(s), n = N(s); RA[s.p].forEach((r, i) => { const R = v[i] === 'R', x = (i - (n - 1) / 2) * 0.72, g = gruppe(k, x, 0.03, 0), c = R ? 0x2f6fae : 0xa03a2e, haut = 0xe8bf98;
      const k1 = k.add(new THREE.CylinderGeometry(0.095, 0.17, 0.36, 20), c, 0, 0.19, 0), kopf = k.ball(0.082, haut, 0, 0.46, 0), T1 = [k1, kopf, k.ball(0.011, 0x1c1f22, -0.03, 0.475, 0.076), k.ball(0.011, 0x1c1f22, 0.03, 0.475, 0.076), k.box(0.045, 0.3, 0.05, c, -0.15, 0.26, 0.02), k.box(0.045, 0.3, 0.05, c, 0.15, 0.26, 0.02)];
      if (R) { const h = k.add(new THREE.SphereGeometry(0.095, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), 0xb9bec4, 0, 0.475, 0), f = k.box(0.02, 0.09, 0.1, 0xd64f3a, 0, 0.6, -0.01), sch = k.cyl(0.11, 0.025, 0xd9dde1, -0.17, 0.24, 0.07, 6); sch.rotation.x = Math.PI / 2; T1.push(h, f, sch, k.box(0.018, 0.12, 0.012, 0x2f6fae, -0.17, 0.24, 0.086), k.box(0.1, 0.018, 0.012, 0x2f6fae, -0.17, 0.25, 0.086)); } else { const h = k.add(new THREE.ConeGeometry(0.11, 0.2, 18), 0x4b2f2a, 0, 0.6, -0.02); h.rotation.x = -0.25; T1.push(h, k.box(0.1, 0.02, 0.02, 0x3a2420, 0, 0.44, 0.078)); }
      hinein(g, T1); k.tap(g, dreh(i)); k.label(V(x, 0.74, 0), 'ABC'[i] + ': ' + T(TYP[v[i]])); if (r && !s.hide) k.label(V(x, 0.05, 0.35), pass(s, i) ? '✓' : '✗'); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.ritter3d = makeSim({ modell });
