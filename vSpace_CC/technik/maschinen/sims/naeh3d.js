/* Sewing machine (lockstitch) – lesson TM-B05, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'stich' (p 0…100 % of one stitch; spule 'voll' | 'leer') | 'spann' (t −2…2 tension of the upper thread, cut through the seam)
   seen 'p:<p>' · 'q:<spule>' at p = 100 · 't:<t>'
   Registers window.Sims.naeh3d(init). */
import { T, L3, V, COL, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../../shared/teile.js';
const ROT = 0xd2382a, BLAU = 0x2f6fbe, YS = 0.62, D = 0.13, C = [0, 0.27], RH = 0.185, cl = x => Math.max(0, Math.min(1, x)), gl = x => { const u = cl(x); return u * u * (3 - 2 * u); };
const PH = [[0, L3('Die Nadel sticht durch den Stoff.', '针刺穿布料。', 'The needle pierces the fabric.')], [25, L3('Sie hebt sich ein wenig: Der Faden wirft eine Schlinge.', '针稍稍抬起：线鼓出一个线圈。', 'It lifts a little: the thread throws a loop.')], [35, L3('Der Greifer fängt die Schlinge und führt sie um die Spule.', '摆梭钩住线圈，带着它绕过梭芯。', 'The hook catches the loop and leads it round the bobbin.')], [70, L3('Der Fadenhebel zieht die Schlinge nach oben fest.', '挑线杆把线圈往上拉紧。', 'The take-up lever pulls the loop tight upwards.')], [90, L3('Der Transporteur schiebt den Stoff weiter.', '送布牙把布往前推。', 'The feed dog moves the fabric on.')]];
const phase = p => PH.reduce((a, [q], i) => (p >= q && p > 0 ? i : a), 0);
const SP = { '-2': L3('viel zu locker', '太松了', 'much too loose'), '-1': L3('zu locker', '偏松', 'too loose'), 0: L3('richtig', '正好', 'right'), 1: L3('zu fest', '偏紧', 'too tight'), 2: L3('viel zu fest', '太紧了', 'much too tight') };
const modell = {
  cam: [V(0.42, 0.86, 1.42), V(-0.04, 0.52, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'stich', p: 0, spule: 'voll', t: 0 },
  ctl: {
    spule: { t: 'seg', label: L3('Unterfaden-Spule', '底线梭芯', 'Lower thread bobbin'), opts: [['voll', L3('voll', '有线', 'full')], ['leer', L3('leer', '空的', 'empty')]], vis: s => s.teil === 'stich', on: s => { s.p = 0; } },
    p: { t: 'sl', min: 0, max: 100, step: 5, fmt: v => `${v} %`, label: L3('Ein Stich', '一个针脚', 'One stitch'), vis: s => s.teil === 'stich' },
    t: { t: 'sl', min: -2, max: 2, step: 1, fmt: v => T(SP[v]), label: L3('Oberfaden gespannt', '面线张力', 'Tension of the upper thread'), vis: s => s.teil === 'spann' }
  },
  see: s => (s.hide ? [] : s.teil === 'stich' ? ['p:' + s.p, ...(s.p === 100 ? ['q:' + s.spule] : [])] : ['t:' + s.t]),
  ro(s) {
    if (s.teil === 'stich') return T(s.p === 100 ? (s.spule === 'voll' ? L3('Fertig: Beide Fäden halten einander fest.', '完成：两根线互相扣住。', 'Done: the two threads hold each other.') : L3('Kein Stich: Der Oberfaden rutscht wieder heraus.', '没有针脚：面线又滑了出来。', 'No stitch: the upper thread slips out again.')) : PH[phase(s.p)][1]);
    return T(s.t === 0 ? L3('Die Fäden kreuzen sich mitten im Stoff.', '两根线在布的中间交叉。', 'The threads cross in the middle of the fabric.') : s.t > 0 ? L3('Die Kreuzung wandert nach oben.', '交叉点移到上面。', 'The crossing moves to the top.') : L3('Die Kreuzung wandert nach unten.', '交叉点移到下面。', 'The crossing moves to the bottom.'));
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'stich') { const j = phase(s.p), N = [L3('Einstich', '刺入', 'pierce'), L3('Schlinge', '线圈', 'loop'), L3('Greifer', '摆梭', 'hook'), L3('Festziehen', '拉紧', 'tighten'), L3('Transport', '送布', 'feed')]; N.forEach((n, i) => { const x = 36 + i * 67; if (i) g.line(x - 52, 72, x - 15, 72, 'stroke:var(--line);stroke-width:2'); g.dot(x, 72, i === j ? COL.red : 'var(--line)', 15); g.tx(x, 77, String(i + 1), 13, 'middle', i === j ? '#ffffff' : 'var(--muted)', 700); g.tx(x, 106, T(n), 10, 'middle', i === j ? 'var(--text)' : 'var(--muted)', i === j ? 700 : 500); }); return; }
    [[L3('von oben gesehen', '从上面看', 'seen from above'), 46, COL.red, COL.blue, s.t > 0 ? s.t : 0], [L3('von unten gesehen', '从下面看', 'seen from below'), 120, COL.blue, COL.red, s.t < 0 ? -s.t : 0]].forEach(([n, y, c, d, q]) => { g.tx(20, y - 18, T(n), 10, 'start', 'var(--muted)', 700); g.rect(20, y - 10, 300, 30, 'fill:#d9cfb8'); for (let i = 0; i < 6; i++) g.line(30 + i * 48, y + 5, 70 + i * 48, y + 5, `stroke:${c};stroke-width:4;stroke-linecap:round`); if (q) for (let i = 0; i < 7; i++) g.dot(26 + i * 48, y + 5, d, 1.5 + q * 1.6); });
  },
  build(s, k) {
    if (s.teil === 'spann') {
      const u = 0.36, o = 0.6, d = 0.3, yc = s.hide ? null : (u + o) / 2 + s.t * 0.068, r = 0.017; k.box(1.7, 0.02, 0.6, 0x5b6670, 0, 0.01, 0); [[-0.01, 0xd8c69a], [0.01, 0xc7d0c2]].forEach(([q, c], i) => k.box(1.6, 0.115, 0.3, c, 0, i ? u + 0.18 : u + 0.06, -0.17)); k.box(0.1, u - 0.02, 0.28, 0x7d858c, -0.72, (u - 0.02) / 2 + 0.01, -0.17); k.box(0.1, u - 0.02, 0.28, 0x7d858c, 0.72, (u - 0.02) / 2 + 0.01, -0.17);
      if (s.hide) { k.label(V(0, 0.86, 0), '?'); return null; }
      const R = [], B = [], oy = o + r, uy = u - r; for (let i = -3; i <= 2; i++) { const x = (i + 0.5) * d - 0.0; if (Math.abs(x) > 0.76) continue; const f = Math.abs(oy - yc) < 0.02, h = Math.abs(yc - uy) < 0.02; if (f) R.push(V(x, oy, 0)); else R.push(V(x - 0.035, oy, 0), V(x - 0.02, (oy + yc) / 2, 0), V(x, yc - r * 0.5, 0.012), V(x + 0.02, (oy + yc) / 2, 0), V(x + 0.035, oy, 0)); if (h) B.push(V(x, uy, 0)); else B.push(V(x - 0.035, uy, 0), V(x - 0.02, (uy + yc) / 2, 0), V(x, yc + r * 0.9, -0.004), V(x + 0.02, (uy + yc) / 2, 0), V(x + 0.035, uy, 0)); }
      [[R, oy, ROT], [B, uy, BLAU]].forEach(([P, y, c]) => { P.unshift(V(-0.82, y, 0)); P.push(V(0.82, y, 0)); const cu = new THREE.CatmullRomCurve3(P, false, 'catmullrom', 0.25); k.add(new THREE.TubeGeometry(cu, 260, r, 10, false), c, 0, 0, 0); });
      k.label(V(-0.82, oy, 0), T(L3('Oberfaden', '面线', 'upper thread'))); k.label(V(0.82, uy - 0.11, 0), T(L3('Unterfaden', '底线', 'lower thread'))); return null;
    }
    const p = s.hide ? 0 : s.p, voll = s.spule === 'voll', fx = -D * gl((p - 90) / 10), holz = 0x5b6670, oben = YS + 0.012, unten = YS - 0.03;
    k.box(1.3, 0.02, 0.6, holz, -0.05, 0.01, 0); k.box(1.15, 0.018, 0.34, 0xe3d8bf, -0.2 + fx, YS, -0.1); k.box(1.15, 0.018, 0.34, 0xc9d3c6, -0.2 + fx, YS - 0.019, -0.1);
    // needle: y of its eye
    const ye = p <= 25 ? 0.98 - gl(p / 25) * 0.56 : p <= 35 ? 0.42 + 0.05 * cl((p - 25) / 10) : 0.47 + gl((p - 35) / 30) * 0.51; const nadel = k.rod(V(0, ye - 0.045, 0.02), V(0, ye + 0.42, 0.02), 0.011, 0xc6ccd2); k.ball(0.007, 0x222222, 0, ye, 0.031); k.box(0.07, 0.1, 0.07, 0x3d444b, 0, ye + 0.44, 0.02); void nadel;
    // bobbin and hook
    [-0.045, 0.045].forEach(z => { const c = k.cyl(0.13, 0.008, 0x9aa4ae, C[0], C[1], z, 40); c.rotation.x = Math.PI / 2; }); const kern = k.cyl(voll ? 0.112 : 0.03, 0.08, voll ? BLAU : 0x9aa4ae, C[0], C[1], 0, 36); kern.rotation.x = Math.PI / 2;
    const th = Math.PI / 2 + 0.5 - gl((p - 24) / 48) * 5.0 - gl((p - 72) / 28) * 1.7832, hk = gruppe(k, C[0], C[1], 0); const bog = new THREE.TorusGeometry(RH, 0.013, 8, 50, 3.4), hm = k.add(bog, 0x6f5a2a, 0, 0, 0); hinein(hk, hm, (() => { const c = k.add(new THREE.ConeGeometry(0.016, 0.07, 10), 0x6f5a2a, RH, -0.03, 0); c.rotation.z = Math.PI; return c; })()); hk.rotation.z = th; k.box(0.05, 0.05, 0.12, 0x4a525a, 0, 0.045, -0.05); k.rod(V(0, C[1], -0.06), V(0, C[1], -0.25), 0.02, 0x4a525a);
    // upper thread
    const H = V(fx, YS, 0), prev = V(-D + fx, YS, 0), hebel = 1.2 - 0.2 * gl(p / 60) + 0.2 * gl((p - 70) / 20), tr = (P, c, r = 0.0075) => k.tube(P, r, c), LV = V(0.14, hebel, 0.02); k.add(new THREE.TorusGeometry(0.02, 0.006, 8, 20), 0x4a525a, 0.14, hebel, 0.02); k.rod(V(0.16, hebel, 0.02), V(0.42, hebel - 0.06, 0.02), 0.008, 0x4a525a); tr([V(0.5, 1.32, 0.02), V(0.3, 1.3, 0.02), LV], ROT); const cone = k.cyl(0.05, 0.12, ROT, 0.5, 1.36, 0.02); void cone;
    const A = V(0, ye, 0.034), durch = ye < YS;
    let Q = null; if (p >= 25 && p < 90) { const a = Math.PI / 2 + 0.12 - gl((p - 33) / 39) * 4.5; if (p < 35) Q = V(-0.03 * cl((p - 25) / 10), ye - 0.03, 0); else if (p <= 70) Q = V(C[0] + RH * 1.04 * Math.cos(a), C[1] + RH * 1.04 * Math.sin(a), 0); else { const e = V(C[0] + RH * 1.04 * Math.cos(Math.PI / 2 - 4.2), C[1] + RH * 1.04 * Math.sin(Math.PI / 2 - 4.2), 0), f = gl((p - 70) / 20); Q = e.lerp(V(0, YS - 0.005, 0), f); } }
    if (p < 25) tr(durch ? [LV, V(0.02, 0.9, 0.034), A, V(-0.012, YS, 0.0), prev.clone().setY(oben)] : [LV, A, prev.clone().setY(oben)], ROT);
    else if (p < 90) { const weit = p < 35 ? 0.03 : p <= 70 ? 0.075 : 0.075 * (1 - gl((p - 70) / 16)), mi = z => { const m = H.clone().lerp(Q, 0.5); m.z = z; return m; }; if (durch) { tr([LV, V(0.012, 0.85, 0.034), A], ROT); tr([A, V(0.01, YS - 0.06, 0.03), mi(weit), Q], ROT); } else { tr([LV, A, V(0.008, YS + 0.01, 0.01)], ROT); tr([V(0.006, YS, 0.004), mi(weit), Q], ROT); } tr([Q, mi(-weit), V(-0.008, YS, 0)], ROT); tr([V(-0.008, YS, 0), V(-0.02, oben, 0), prev.clone().setY(oben)], ROT); }
    else { tr(voll ? [LV, A, H.clone().setY(oben)] : [LV, A, V(-0.05, oben + 0.03, 0.03), V(-0.3 + fx, oben + 0.01, 0.05), V(-0.62 + fx, oben, 0.02)], ROT); if (voll) tr([H.clone().setY(oben), prev.clone().setY(oben)], ROT); }
    // finished stitches
    for (let i = 1; i <= 5; i++) { const x = -D * i + fx; k.cyl(0.008, 0.045, 0x3a3227, x, YS - 0.008, 0, 10); if (voll && i < 5) { tr([V(x, YS - 0.012, 0), V(x - 0.02, oben, 0), V(x - D + 0.02, oben, 0), V(x - D, YS - 0.012, 0)], ROT); tr([V(x, YS - 0.008, 0), V(x - 0.02, unten, 0), V(x - D + 0.02, unten, 0), V(x - D, YS - 0.008, 0)], BLAU); } } if (p >= 90) k.cyl(0.008, 0.045, 0x3a3227, fx, YS - 0.008, 0, 10); if (!voll && p < 90) tr([prev.clone().setY(oben), V(-0.4, oben, 0.03), V(-0.7, oben, 0)], ROT);
    if (voll) { const S = V(0.03, C[1] + 0.12, 0), am = V(-D + fx, unten, 0); tr(p < 70 ? [S, V(-0.03, YS - 0.1, 0), am] : p < 90 ? [S, V(0.004, (C[1] + 0.12 + Q.y) / 2, 0), Q.clone().setX(Q.x * 0.6), V(-0.03, unten - 0.01, 0), am] : [S, V(0.01 + fx, YS - 0.1, 0), H.clone().setY(YS - 0.008), V(fx - 0.02, unten, 0), am], BLAU); }
    if (s.hide) k.label(V(-0.45, 0.95, 0), '?'); else { k.label(V(-0.62 + fx, YS + 0.02, 0.1), T(L3('Oberfaden', '面线', 'upper thread'))); k.label(V(0.24, 0.14, 0), T(L3('Greifer', '摆梭', 'hook'))); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.naeh3d = makeSim({ modell });
