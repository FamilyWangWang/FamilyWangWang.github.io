/* Werkstatt – 3D models and editors of the first five open challenges, built on mathe/idee/sims/kit3d.js (ES module).
   Every mode keeps the design in the sim state; lv = level (0, 1 …), lauf = number of the test run (0: editing).
   The 2D view is the editor (tap joints, drag handles, tap blocks). werkstatt.js calls verbinde(sim, neu) after mounting. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../mathe/idee/sims/kit3d.js';
import { gruppe, hinein, zahnrad } from '../technik/shared/teile.js';
import * as R from './regeln.js';
import { MODI2, MODELL2 } from './sims2.js';
import { MODI3, MODELL3 } from './sims3.js';
const H = { sim: null, fertig: false, neu() {} }, uhr = { t: 0 };
export function verbinde(sim, neu) { H.sim = sim; H.neu = neu; }
/** the test run is over (or a new one starts): only then the plan shows the loads */
export function fertig(b) { H.fertig = b; if (b) H.sim.flat.relabel(); }
/** change the design from inside the 2D view; keeps the keyboard focus on the same spot */
function setze(patch, k) { H.sim.apply(Object.assign({ lauf: 0 }, patch)); H.neu(); if (k) { const e = H.sim.flat.svg.querySelector(`[data-k="${k}"]`); if (e) e.focus({ preventScroll: true }); } }
const taste = (e, k, name, fn) => { e.setAttribute('data-k', k); e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button'); e.setAttribute('aria-label', name); e.classList.add('sim-hit'); e.addEventListener('click', fn); e.addEventListener('keydown', x => { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); fn(); } }); return e; };
const halt = s => { s.lauf = 0; };
const ZUG = '#c93f2c', DRUCK = '#3f7fc8', GRAU = '#8a8f94', PI = Math.PI;

/* ================= bridge ================= */
const DICKE = { 1: 0.006, 2: 0.0095, 3: 0.014 }, spiegel = n => R.stabName(...n.split('-').map(k => k[0] + (4 - +k[1])));
const orte = lv => Object.keys(R.ORT).filter(k => !(lv === 1 && k[0] === 'U'));
function stabWahl(s, a, b) {
  const n = R.stabName(a, b); if (s.dicke === 0 || !R.erlaubt(n, s.lv)) return setze({ aus: '', meld: s.dicke === 0 ? '' : 'nein' }, a); const bau = Object.assign({}, s.bau); (s.sym ? [n, spiegel(n)] : [n]).forEach(q => { bau[q] = s.dicke; }); setze({ bau, aus: '', meld: '' }, b);
}
const bruecke = {
  cam: [V(0.35, 0.85, 1.75), V(0, 0.38, 0)], schem: L3('Bauplan: zwei Gelenke antippen = Rohr einsetzen', '图纸：点两个节点就装上一根钢管', 'Plan: tap two joints to add a tube'),
  init: { bau: {}, dicke: 2, sym: true, aus: '', meld: '', lv: 0, lauf: 0 },
  ctl: {
    dicke: { t: 'seg', many: true, label: L3('Rohr', '钢管', 'Tube'), opts: [[1, L3('dünn', '细', 'thin')], [2, L3('mittel', '中', 'medium')], [3, L3('dick', '粗', 'thick')], [0, L3('entfernen', '拆掉', 'remove')]], on: s => { s.aus = ''; } },
    sym: { t: 'tog', label: L3('Links und rechts gleich bauen', '左右对称地造', 'Build left and right the same') },
    leer: { t: 'btn', label: L3('Alles abbauen', '全部拆掉', 'Take everything down') }
  },
  act: { leer(s) { s.bau = {}; s.aus = ''; halt(s); } },
  ro: s => { const p = R.pruefeBruecke(s.bau); return (s.meld ? T(L3('Dieses Rohr geht nicht: höchstens 7 m lang, nicht durch andere Gelenke und nicht auf der Straße. ', '这根管子不行：最长 7 米，不能穿过别的节点，也不能和路面重合。', 'That tube is not possible: 7 m at most, not through other joints and not along the road. ')) : '') + fill(L3('Rohre: {n} · Preis: {p} €', '钢管：{n} 根 · 造价：{p} 欧元', 'Tubes: {n} · price: €{p}'), { n: Object.keys(s.bau).length, p: p.wert }); },
  draw(s, g) {
    const X = k => 50 + R.ORT[k][0] * 20, Y = k => 90 - R.ORT[k][1] * 21, p = s.lauf && H.fertig ? R.pruefeBruecke(s.bau) : null;
    g.poly([[4, 90], [50, 90], [50, 178], [4, 178]], 'fill:var(--line)'); g.poly([[290, 90], [336, 90], [336, 178], [290, 178]], 'fill:var(--line)');
    if (s.lv === 1) { g.poly([[130, 150], [210, 150], [198, 166], [142, 166]], 'fill:var(--muted)'); g.rect(158, 128, 26, 22, 'fill:var(--muted)'); g.line(50, 168, 290, 168, `stroke:${DRUCK};stroke-width:1.5`); }
    R.STRASSE.forEach(n => { const [a, b] = n.split('-'); g.line(X(a), Y(a), X(b), Y(b), 'stroke:var(--text);stroke-width:5'); });
    Object.entries(s.bau).forEach(([n, d]) => {
      const [a, b] = n.split('-'), q = p && p.last[n], c = q === undefined || q === null || Math.abs(q) < 0.005 ? GRAU : q > 0 ? ZUG : DRUCK; g.line(X(a), Y(a), X(b), Y(b), `stroke:${c};stroke-width:${[0, 2, 3.6, 6][d]}` + (p && p.stab === n ? ';stroke-dasharray:6 4' : ''));
      const h = g.s.el('line', { x1: X(a) * 0.82 + X(b) * 0.18, y1: Y(a) * 0.82 + Y(b) * 0.18, x2: X(a) * 0.18 + X(b) * 0.82, y2: Y(a) * 0.18 + Y(b) * 0.82, style: 'stroke:transparent;stroke-width:13' });
      taste(h, n, `${n} ${T(bruecke.ctl.dicke.opts[d - 1][1])}`, () => { const bau = Object.assign({}, s.bau); (s.sym ? [n, spiegel(n)] : [n]).forEach(q => { if (s.dicke) { if (q === n || bau[q]) bau[q] = s.dicke; } else delete bau[q]; }); setze({ bau, aus: '', meld: '' }); });
      if (q) { const mx = (X(a) + X(b)) / 2, my = (Y(a) + Y(b)) / 2; g.rect(mx - 13, my - 7, 26, 13, 'rx:3;fill:var(--surface);opacity:.88;pointer-events:none'); const t = g.tx(mx, my + 3.5, Math.round(Math.abs(q) * 100) + ' %', 9, 'middle', c, 700); if (t) t.style.pointerEvents = 'none'; }
    });
    orte(s.lv).forEach(k => { const fest = R.FELS.includes(k), an = s.aus === k; if (fest) g.rect(X(k) - 5, Y(k) - 5, 10, 10, `fill:${an ? COL.gold : 'var(--text)'}`); else g.s.el('circle', { cx: X(k), cy: Y(k), r: an ? 7 : 5, style: `fill:${an ? COL.gold : 'var(--surface)'};stroke:var(--text);stroke-width:1.6` }); taste(g.s.el('circle', { cx: X(k), cy: Y(k), r: 12, style: 'fill:transparent' }), k, k, () => (s.dicke === 0 ? null : !s.aus ? setze({ aus: k, meld: '' }, k) : s.aus === k ? setze({ aus: '', meld: '' }, k) : stabWahl(s, s.aus, k))); });
  },
  build(s, k) {
    uhr.t = 0; const m = 0.1, y0 = 0.42, P = (n, z) => V((R.ORT[n][0] - 6) * m, y0 + R.ORT[n][1] * m, z), z = 0.11, p = s.lauf ? R.pruefeBruecke(s.bau) : null;
    k.box(1.3, 0.02, 0.9, 0x3f7fb0, 0, 0.01, 0); [-1, 1].forEach(i => { k.box(0.42, y0 - 0.012, 0.9, 0x9a8f80, i * 0.81, (y0 - 0.012) / 2, 0); k.box(0.42, 0.014, 0.9, 0x7f9a5e, i * 0.81, y0 - 0.006, 0); k.box(0.42, 0.006, 0.2, 0x55595d, i * 0.81, y0 + 0.004, 0); });
    if (s.lv === 1) { k.box(0.34, 0.07, 0.13, 0xb8442f, 0, 0.045, 0.28); k.box(0.12, 0.09, 0.09, 0xf0ece2, -0.06, 0.12, 0.28); k.cyl(0.018, 0.07, 0x333333, 0.03, 0.11, 0.28); }
    const bahn = R.STRASSE.map(n => { const [a, b] = n.split('-'), A = P(a, 0), B = P(b, 0), g = gruppe(k, (A.x + B.x) / 2, y0, 0); hinein(g, k.box(0.296, 0.014, 0.2, 0x55595d, 0, 0, 0), k.box(0.12, 0.002, 0.008, 0xffffff, 0, 0.008, 0)); return g; });
    const staebe = Object.entries(s.bau).map(([n, d]) => { const [a, b] = n.split('-'); return { n, m: [-z, z].map(q => k.rod(P(a, q), P(b, q), DICKE[d], k.mat(0x9aa3aa, { roughness: 0.4, metalness: 0.35 }))) }; });
    const da = new Set([...Object.keys(s.bau).flatMap(n => n.split('-')), ...orte(s.lv).filter(n => n[0] === 'R')]); orte(s.lv).forEach(n => { const g = da.has(n); if (g) k.rod(P(n, -z - 0.012), P(n, z + 0.012), 0.011, s.aus === n ? 0xe0a020 : 0x333a40); else [-z, z].forEach(q => k.ball(0.009, k.glass(0x667788, 0.45), P(n, q).x, P(n, q).y, q)); if (s.aus === n) k.ball(0.022, 0xe0a020, P(n, z).x, P(n, z).y, z); });
    const w = gruppe(k, -0.85, y0 + 0.012, 0); hinein(w, k.box(0.15, 0.075, 0.09, 0xe9e4d8, -0.02, 0.072, 0), k.box(0.05, 0.065, 0.086, 0x2f6fae, 0.085, 0.062, 0), k.box(0.004, 0.028, 0.07, 0x1f2a33, 0.111, 0.074, 0), ...[-0.06, 0.0, 0.085].flatMap(x => [-0.04, 0.04].map(q => { const r = k.cyl(0.02, 0.016, 0x222222, x, 0.02, q); r.rotation.x = PI / 2; return r; })));
    return { w, bahn, staebe, p, y0 };
  },
  frame(s, dt, r) {
    if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const t = uhr.t, p = r.p, x0 = -0.85, x1 = p.ok ? 0.85 : p.grund === 'wackelt' ? -0.45 : (p.wo - 2) * 0.3, T1 = (x1 - x0) / 0.38, f = Math.min(1, t / T1), x = x0 + (x1 - x0) * f; r.w.position.x = x;
    const q = (x + 0.6) / 0.3, i = Math.floor(q), u = q - i, N = (l, n) => (l >= 1 && l <= 3 && p.NN ? p.NN[l - 1][n] : 0);
    r.staebe.forEach(o => { const v = q <= 0 || q >= 4 || !p.NN ? 0 : N(i, o.n) * (1 - u) + N(i + 1, o.n) * u, d = s.bau[o.n], [a, b] = o.n.split('-'), L = Math.hypot(R.ORT[a][0] - R.ORT[b][0], R.ORT[a][1] - R.ORT[b][1]), tr = R.traegt(d, L), an = Math.min(1, Math.abs(v) / (v > 0 ? tr.zug : tr.druck)); o.m.forEach(m => m && m.material.color.set(0x9aa3aa).lerp(new THREE.Color(v > 0 ? 0xd02a14 : 0x1560c8), Math.min(1, an * 1.4))); });
    const e = t - T1; if (!p.ok && e > 0) { const h = Math.min(r.y0 - 0.06, 1.6 * e * e); r.w.position.y = r.y0 + 0.012 - h; r.w.rotation.z = -0.5 * Math.min(1, e); r.bahn.forEach((b, j) => { const nah = p.grund === 'wackelt' || Math.abs(j - (p.wo - 0.5)) < 1; if (nah) { b.position.y = r.y0 - h * 0.95; b.rotation.z = (j < 2 ? -0.5 : 0.5) * Math.min(1, e); } }); r.staebe.forEach((o, j) => { if (p.grund === 'bricht' ? o.n === p.stab || o.n.includes('R' + p.wo) : true) o.m.forEach(m => { if (m) { m.position.y -= 1.2 * e * Math.min(dt, 0.05) * 2; m.rotation.z += (j % 2 ? 1 : -1) * Math.min(dt, 0.05) * 0.8; if (m.position.y < 0.03) m.position.y = 0.03; } }); }); }
  }
};
const dauerBruecke = s => { const p = R.pruefeBruecke(s.bau); return ((p.ok ? 0.85 : p.grund === 'wackelt' ? -0.45 : (p.wo - 2) * 0.3) + 0.85) / 0.38 + (p.ok ? 0.2 : 0.9); };

/* ================= marble run ================= */
const TEMPO = 0.4, GERADE = R.pruefeBahn(R.BAHN.x.map(x => 1 - x / 3)), bx = x => 20 + x * 100, by = y => 20 + (1 - y) * 94;
const orten = (p, t) => { const Z = p.zeit; let i = 1; while (i < Z.length - 1 && Z[i] < t) i++; const u = Math.min(1, Math.max(0, (t - Z[i - 1]) / (Z[i] - Z[i - 1] || 1))), a = p.P[i - 1], b = p.P[i]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };
const kugel = {
  cam: [V(0.2, 0.95, 2.1), V(0, 0.42, 0)], schem: L3('Bahn: die Punkte nach oben oder unten ziehen', '轨道：上下拖动圆点', 'Track: drag the dots up or down'),
  init: { y: R.BAHN.x.map(x => Math.round((1 - x / 3) * 100) / 100), lv: 0, lauf: 0 }, ctl: { gerade: { t: 'btn', label: L3('Zurück zur geraden Bahn', '恢复成直线', 'Back to the straight track') } }, act: { gerade(s) { s.y = R.BAHN.x.map(x => Math.round((1 - x / 3) * 100) / 100); halt(s); } },
  ro: s => { const p = R.pruefeBahn(s.y, s.lv); return p.grund === 'steckt' ? T(L3('Die Bahn steigt wieder bis zur Starthöhe: So weit kommt die Kugel nicht.', '轨道又升到了起点的高度：球到不了那里。', 'The track rises back to the starting height: the ball will not get that far.')) : fill(L3('Länge der Bahn: {l} m · tiefster Punkt: {h} m', '轨道长：{l} 米 · 最低点：{h} 米', 'Track length: {l} m · lowest point: {h} m'), { l: nz(p.L, 2), h: nz(Math.min(...p.P.map(q => q[1])), 2) }); },
  draw(s, g) {
    const svg = g.s.el('g', {}).ownerSVGElement, pp = R.pruefeBahn(s.y, s.lv), P = pp.P;
    if (!svg.__da) { svg.__da = true; const y = e => { const m = svg.getScreenCTM(); return Math.round(Math.max(R.BAHN.min, Math.min(R.BAHN.max, 1 - ((e.clientY - m.f) / m.d - 20) / 94)) * 100) / 100; };
      svg.addEventListener('pointerdown', e => { const k = e.target.getAttribute && e.target.getAttribute('data-k'); if (!k || k[0] !== 'p') return; svg.__zieh = +k.slice(1); svg.setPointerCapture(e.pointerId); e.preventDefault(); });
      svg.addEventListener('pointermove', e => { if (svg.__zieh === undefined) return; const st = H.sim.state, q = st.y.slice(); q[svg.__zieh] = y(e); if (q[svg.__zieh] !== st.y[svg.__zieh]) setze({ y: q }); });
      ['pointerup', 'pointercancel'].forEach(t => svg.addEventListener(t, () => { svg.__zieh = undefined; })); }
    g.line(20, by(R.BAHN.min), 320, by(R.BAHN.min), 'stroke:var(--line);stroke-width:2'); g.line(bx(0), by(1), bx(3), by(0), `stroke:${GRAU};stroke-width:1.4;stroke-dasharray:5 4`);
    if (s.lv === 1) { const B = R.BAHN.berg; g.poly([[bx(B.a) - 8, by(R.BAHN.min)], [bx(B.a), by(B.h)], [bx(B.b), by(B.h)], [bx(B.b) + 8, by(R.BAHN.min)]], 'fill:var(--line)'); }
    g.path(P.map(p => [bx(p[0]), by(p[1])]), `stroke:${COL.red};stroke-width:3`); g.dot(bx(0), by(1), 'var(--text)', 4); g.dot(bx(3), by(0), 'var(--text)', 4); g.tx(bx(0) + 8, 14, T(L3('Start', '起点', 'Start')), 9, 'start', 'var(--text)', 700); g.tx(bx(3), by(0) - 8, T(L3('Ziel', '终点', 'Finish')), 9, 'end', 'var(--text)', 700);
    s.y.forEach((y, i) => { const x = bx(R.BAHN.x[i]), e = g.s.el('circle', { cx: x, cy: by(y), r: 8, style: `fill:var(--surface);stroke:${COL.red};stroke-width:2.6;cursor:ns-resize;touch-action:none` }); e.setAttribute('data-k', 'p' + i); e.setAttribute('tabindex', '0'); e.setAttribute('role', 'slider'); e.setAttribute('aria-label', T(L3('Höhe', '高度', 'Height')) + ' ' + (i + 1)); e.setAttribute('aria-valuenow', y); e.setAttribute('aria-valuemin', R.BAHN.min); e.setAttribute('aria-valuemax', R.BAHN.max);
      e.addEventListener('keydown', k => { const d = { ArrowUp: 0.01, ArrowDown: -0.01, PageUp: 0.1, PageDown: -0.1 }[k.key]; if (!d) return; k.preventDefault(); const q = s.y.slice(); q[i] = Math.round(Math.max(R.BAHN.min, Math.min(R.BAHN.max, y + d)) * 100) / 100; setze({ y: q }, 'p' + i); }); });
  },
  build(s, k) {
    uhr.t = 0; const m = 0.5, y0 = 0.36, P = (p, z) => V((p[0] - 1.5) * m, y0 + p[1] * m, z), p = R.pruefeBahn(s.y, s.lv), r = 0.024; k.box(1.75, 0.02, 0.62, 0xb99a6b, 0, 0.01, 0.02);
    const bahn = (Q, z, c) => { [-0.014, 0.014].forEach(d => k.tube(Q.filter((_, i) => i % 4 === 0).map(q => P(q, z + d)), 0.0045, c)); for (let i = 0; i < Q.length; i += 40) { const a = P(Q[i], z); if (a.y > 0.05) k.rod(V(a.x, 0.02, z), a.clone().add(V(0, -0.006, 0)), 0.005, 0x6d757d); } }; bahn(p.P, 0.12, 0xc44832); bahn(GERADE.P, -0.12, 0x8a8f94);
    if (s.lv === 1) { const B = R.BAHN.berg; k.box((B.b - B.a) * m, y0 + B.h * m - 0.045, 0.16, 0x7f8a6a, ((B.a + B.b) / 2 - 1.5) * m, (y0 + B.h * m - 0.045) / 2 + 0.01, 0.12); }
    const K = (z, c) => k.ball(r, k.mat(c, { roughness: 0.25, metalness: 0.4 }), 0, 0, z), o = { a: K(0.12, 0xd23b2a), b: K(-0.12, 0x9aa3aa), p, P, r }; o.a.position.copy(P([0, 1], 0.12)).add(V(0, r, 0)); o.b.position.copy(P([0, 1], -0.12)).add(V(0, r, 0));
    k.rod(V(-0.75, y0 + 0.5, -0.2), V(-0.75, y0 + 0.5, 0.2), 0.008, 0x333333); [-0.2, 0.2].forEach(z => k.rod(V(0.77, 0.02, z), V(0.77, y0 + 0.16, z), 0.006, 0x333333)); k.box(0.012, 0.05, 0.4, 0xf0ece2, 0.77, y0 + 0.17, 0); return o;
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05) * TEMPO; const t = uhr.t, Z = r.p.zeit.at(-1), A = r.p.grund === 'steckt' ? orten(r.p, t < Z ? t : Math.max(0, 2 * Z - t)) : orten(r.p, Math.min(t, Z)), B = orten(GERADE, Math.min(t, GERADE.wert)); r.a.position.copy(r.P(A, 0.12)).add(V(0, r.r, 0)); r.b.position.copy(r.P(B, -0.12)).add(V(0, r.r, 0)); }
};
const dauerKugel = s => { const p = R.pruefeBahn(s.y, s.lv); return Math.max(p.zeit.at(-1), p.ok ? p.zeit.at(-1) : 0) / TEMPO + 0.3; };

/* ================= gears ================= */
export const stufen = s => [...Array(s.lv === 0 ? 2 : s.n)].map((_, i) => [s['a' + i], s['b' + i]]);
const zctl = {}; [0, 1, 2, 3].forEach(i => { const vis = s => i < (s.lv === 0 ? 2 : s.n), sl = (de, zh, en) => ({ t: 'sl', min: R.RAD.min, max: R.RAD.max, step: 1, fmt: v => String(v), label: L3(de, zh, en), vis, on: halt }), k = i + 1; zctl['a' + i] = sl(`Paar ${k}: treibendes Rad, Zähne`, `第 ${k} 对：主动轮齿数`, `Pair ${k}: driving wheel, teeth`); zctl['b' + i] = sl(`Paar ${k}: getriebenes Rad, Zähne`, `第 ${k} 对：从动轮齿数`, `Pair ${k}: driven wheel, teeth`); });
const RF = [0xc99a3b, 0x5f8fb8, 0x8f6fb0, 0x5fa07a], RC = ['#b8862b', '#2f6fae', '#7a4fa3', '#2e8a6e'];
const wellen = st => { const x = [0]; st.forEach(([a, b], i) => x.push(x[i] + (i % 2 ? -1 : 1) * (a + b))); return x; };
const rad = {
  cam: [V(0.45, 0.75, 1.75), V(0, 0.42, 0)], schem: L3('Übersetzung', '传动比', 'Gear ratio'),
  init: { n: 2, a0: 20, b0: 40, a1: 20, b1: 40, a2: 20, b2: 40, a3: 20, b3: 40, lv: 0, lauf: 0 },
  ctl: Object.assign({ n: { t: 'seg', label: L3('Räderpaare', '齿轮对数', 'Pairs of gears'), opts: [[2, '2'], [3, '3'], [4, '4']], vis: s => s.lv === 1, on: halt } }, zctl),
  ro: s => { const p = R.pruefeRad(stufen(s), s.lv); return fill(L3('1 Umdrehung am Ende braucht {i} am Anfang · Zähne zusammen: {w}', '末轴转 1 圈，首轴要转 {i} 圈 · 总齿数：{w}', '1 turn at the end needs {i} at the start · teeth in total: {w}'), { i: nz(p.i, 2), w: p.wert }); },
  draw(s, g) {
    const st = stufen(s), x = wellen(st), lo = Math.min(...x.map((v, i) => v - Math.max(i ? st[i - 1][1] : 0, i < st.length ? st[i][0] : 0))), hi = Math.max(...x.map((v, i) => v + Math.max(i ? st[i - 1][1] : 0, i < st.length ? st[i][0] : 0))), f = Math.min(300 / (hi - lo), 1.25), X = v => 170 + (v - (lo + hi) / 2) * f, Y = 66;
    st.forEach(([a, b], i) => { [[x[i], a], [x[i + 1], b]].forEach(([c, r]) => g.s.el('circle', { cx: X(c), cy: Y, r: Math.min(60, r * f), style: `fill:${RC[i]};fill-opacity:.16;stroke:${RC[i]};stroke-width:2` })); }); x.forEach((v, i) => g.dot(X(v), Y, i === 0 ? COL.red : i === x.length - 1 ? 'var(--text)' : GRAU, i === 0 || i === x.length - 1 ? 4 : 2.6));
    const p = R.pruefeRad(st, s.lv); g.tx(170, 150, st.map(([a, b]) => `${b} : ${a}`).join('   ×   ') + `   =   ${p.n === 1 ? p.z : nz(p.i, 3)}`, 12, 'middle', 'var(--text)', 700); g.tx(170, 170, fill(L3('Ziel: {z}', '目标：{z}', 'Goal: {z}'), { z: R.RAD.ziel[s.lv] }), 10, 'middle', p.z === R.RAD.ziel[s.lv] * p.n ? COL.green : 'var(--muted)', 700);
  },
  build(s, k) {
    uhr.t = 0; const st = stufen(s), x = wellen(st), ext = x.map((v, i) => Math.max(i ? st[i - 1][1] : 0, i < st.length ? st[i][0] : 0)), lo = Math.min(...x.map((v, i) => v - ext[i])), hi = Math.max(...x.map((v, i) => v + ext[i])), big = Math.max(...ext), f = Math.min(1.5 / (hi - lo), 0.36 / big, 0.0085), X = v => (v - (lo + hi) / 2) * f, y = 0.44, n = st.length, dz = 0.085, z = i => (i - (n - 1) / 2) * dz * -1;
    k.box(1.7, 0.02, 0.6, 0x5b6670, 0, 0.01, 0); const W = [], za = i => (i === 0 ? z(0) + 0.2 : z(i - 1)), ze = i => z(Math.min(i, n - 1));
    x.forEach((v, i) => { const g = gruppe(k, X(v), y, 0), A = za(i), B = i === n ? z(n - 1) - 0.2 : ze(i); hinein(g, k.rod(V(0, 0, A + 0.03), V(0, 0, B - 0.03), 0.011, 0xb8bec4)); if (i < n) hinein(g, zahnrad(k, { r: st[i][0] * f, z: st[i][0], b: 0.05, m: k.mat(RF[i], { metalness: 0.35, roughness: 0.4 }), tz: z(i), loch: 0.008, h: 2.4 * f })); if (i) hinein(g, zahnrad(k, { r: st[i - 1][1] * f, z: st[i - 1][1], b: 0.05, m: k.mat(RF[i - 1], { metalness: 0.35, roughness: 0.4 }), tz: z(i - 1), loch: 0.008, h: 2.4 * f, speichen: st[i - 1][1] > 24 ? 5 : 0 })); W.push(g); });
    const zeiger = (g, zz, L, c) => hinein(g, k.box(0.016, L, 0.008, c, 0, L / 2 - 0.02, zz), k.ball(0.016, c, 0, 0, zz)); zeiger(W[0], z(0) + 0.215, 0.24, 0xd23b2a); zeiger(W[n], z(n - 1) - 0.21, 0.17, 0x222222);
    k.label(V(X(x[0]), y + 0.27, z(0) + 0.2), T(L3('Anfang', '首轴', 'start'))); k.label(V(X(x[n]), y - 0.25, z(n - 1) - 0.2), T(L3('Ende', '末轴', 'end')));
    /* tooth meets gap: angle of every shaft from the one before */
    return { W, st, phase: x.map((_, i) => { let w = 0; for (let j = 0; j < i; j++) { const [a, b] = st[j], ka = j % 2 ? PI : 0, kb = ka + PI; w = kb - PI / b + (a / b) * (ka - w); } return w; }) };
  },
  frame(s, dt, r) { if (s.lauf) uhr.t += Math.min(dt, 0.05); const u = s.lauf ? 2 * PI * R.RAD.ziel[s.lv] * Math.min(1, uhr.t / 6) : 0; let w = -u; r.W.forEach((g, i) => { g.rotation.z = r.phase[i] + w; if (i < r.st.length) w = -w * r.st[i][0] / r.st[i][1]; }); }
};

/* ================= rocket ================= */
export const rstufen = s => [...Array(s.n)].map((_, i) => ({ t: s['t' + i], m: s['m' + i], e: s['e' + i] }));
const rctl = {}; [0, 1, 2].forEach(i => { const vis = s => i < s.n, k = i + 1; rctl['m' + i] = { t: 'sl', min: R.RAK[0].schritt[i], max: R.RAK[0].max[i], step: R.RAK[0].schritt[i], fmt: v => nz(v, 2) + ' t', label: L3(`Stufe ${k}: Treibstoff`, `第 ${k} 级：燃料`, `Stage ${k}: fuel`), vis, on: halt }; rctl['t' + i] = { t: 'seg', label: L3('Art', '种类', 'Type'), opts: [['k', L3('Kerosin', '煤油', 'kerosene')], ['h', L3('Wasserstoff', '液氢', 'hydrogen')]], vis, on: halt }; rctl['e' + i] = { t: 'seg', label: L3('Triebwerk', '发动机', 'Engine'), opts: [[1, L3('klein', '小', 'small')], [2, L3('mittel', '中', 'medium')], [3, L3('groß', '大', 'large')]], vis, on: halt }; });
const rakete = {
  cam: [V(0.7, 0.85, 2.3), V(0, 0.62, 0)], schem: L3('Was jede Stufe bringt', '各级的贡献', 'What each stage gives'),
  init: { n: 2, m0: 30, t0: 'k', e0: 3, m1: 8, t1: 'k', e1: 2, m2: 3, t2: 'k', e2: 1, lv: 0, lauf: 0 },
  ctl: Object.assign({ n: { t: 'seg', label: L3('Stufen', '级数', 'Stages'), opts: [[1, '1'], [2, '2'], [3, '3']], on: halt } }, rctl),
  ro: s => { const p = R.pruefeRakete(rstufen(s), s.lv); return fill(L3('Startmasse: {m} t · Geschwindigkeit bei leeren Tanks: {v} km/s (nötig: {z})', '起飞质量：{m} t · 燃料烧完时的速度：{v} km/s（需要 {z}）', 'Launch mass: {m} t · speed when the tanks are empty: {v} km/s (needed: {z})'), { m: nz(p.wert, 2), v: nz(p.v, 1), z: nz(R.RAK[s.lv].dv, 1) }); },
  draw(s, g) {
    const p = R.pruefeRakete(rstufen(s), s.lv), Z = R.RAK[s.lv].dv, X = v => 20 + v / 15 * 300, F = [COL.gold, COL.blue, COL.violet]; let v = 0; g.line(20, 58, 320, 58, 'stroke:var(--line)');
    p.st.forEach((q, i) => { const a = Math.min(15, v), b = Math.min(15, v + q.dv); g.rect(X(a) + (i ? 1 : 0), 32, X(b) - X(a) - 1, 26, 'fill:' + F[i]); if (b - a > 1.4) g.tx((X(a) + X(b)) / 2, 49, '+' + nz(q.dv, 1), 10, 'middle', '#fff', 700); v += q.dv; });
    g.line(X(Z), 20, X(Z), 68, `stroke:${COL.green};stroke-width:2.4;stroke-dasharray:5 3`); g.tx(X(Z), 14, fill(L3('nötig: {z} km/s', '需要：{z} km/s', 'needed: {z} km/s'), { z: nz(Z, 1) }), 10, 'middle', COL.green, 700);
    g.tx(20, 88, T(L3('Schub geteilt durch Gewicht beim Zünden:', '点火时推力 ÷ 重力：', 'Thrust divided by weight at ignition:')), 10, 'start', 'var(--muted)', 700);
    p.st.forEach((q, i) => { const y = 106 + i * 24, min = i ? 0.6 : 1.2, ok = q.a >= min; g.dot(26, y - 4, F[i], 5); g.tx(38, y, fill(L3('Stufe {k}: {a}', '第 {k} 级：{a}', 'Stage {k}: {a}'), { k: i + 1, a: nz(q.a, 2) }), 11, 'start', ok ? 'var(--text)' : COL.red, 700); g.tx(150, y, fill(L3('mindestens {m}', '至少 {m}', 'at least {m}'), { m: nz(min, 1) }), 10, 'start', 'var(--muted)', 600); g.tx(318, y, ok ? '✓' : '✗', 12, 'end', ok ? COL.green : COL.red, 700); });
  },
  build(s, k) {
    uhr.t = 0; const S = rstufen(s), p = R.pruefeRakete(S, s.lv), g = 0.13; k.box(1.5, 0.02, 0.8, 0x9aa0a4, 0, 0.01, 0); k.box(0.36, 0.05, 0.36, 0x6d757d, 0, 0.045, 0); k.box(0.05, 1.05, 0.05, 0xb0533a, -0.3, 0.54, -0.05); [0.3, 0.6, 0.9].forEach(y => k.box(0.12, 0.012, 0.02, 0xb0533a, -0.22, y, -0.05));
    const vol = S.map(x => x.m * (x.t === 'h' ? 2.6 : 1)), G = gruppe(k, 0, g, 0), st = []; let y = 0, rr = 0.1; const ges = vol.reduce((a, b) => a + b ** 0.42, 0), kk = Math.min(0.3, 0.86 / ges);
    S.forEach((x, i) => { const h = Math.max(0.09, vol[i] ** 0.42 * kk), r = (rr = Math.min(rr, Math.max(0.035, 0.03 + 0.075 * (vol[i] / 90) ** 0.33 + 0.012))), q = gruppe(k, 0, y, 0), c = [0xb8862b, 0x2f6fae, 0x7a4fa3][i], d = k.add(new THREE.CylinderGeometry(r * (0.2 + 0.12 * x.e), r * (0.4 + 0.18 * x.e), 0.04, 24), 0x4a525a, 0, -0.008, 0); hinein(q, k.cyl(r, h - 0.02, x.t === 'h' ? 0xdfe8ee : 0xe9e2d2, 0, h / 2 + 0.01, 0, 36), k.cyl(r * 1.012, 0.018, c, 0, h - 0.014, 0, 36), k.cyl(r * 1.012, 0.018, c, 0, 0.026, 0, 36), d);
      const fl = k.add(new THREE.ConeGeometry(r * (0.35 + 0.16 * x.e), 0.12 + 0.06 * x.e, 20), new THREE.MeshStandardMaterial({ color: x.t === 'h' ? 0x9fd0ff : 0xffa11e, emissive: x.t === 'h' ? 0x3f8fff : 0xff6a00, emissiveIntensity: 1, transparent: true, opacity: 0.85 }), 0, -0.03 - (0.12 + 0.06 * x.e) / 2, 0, false); fl.rotation.x = PI; fl.visible = false; hinein(q, fl); hinein(G, q); st.push({ q, fl, y, h }); y += h; });
    const sp = gruppe(k, 0, y, 0); hinein(sp, k.cyl(rr, 0.04, 0xc44832, 0, 0.02, 0, 30), k.add(new THREE.ConeGeometry(rr, 0.09, 30), 0xc44832, 0, 0.085, 0)); hinein(G, sp); if (!s.lauf) k.label(V(0.02, g + y + 0.14, 0), fill(L3('{m} t Nutzlast', '有效载荷 {m} t', '{m} t payload'), { m: R.RAK[s.lv].last })); return { G, st, sp, p, g, y, n: s.n };
  },
  frame(s, dt, r) {
    if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const t = uhr.t, p = r.p, TS = 1.6, fest = p.grund === 'schub' && p.wo === 1;
    if (fest) { r.st[0].fl.visible = true; r.G.position.x = 0.003 * Math.sin(t * 60); return; }
    const letzte = p.grund === 'schub' ? p.wo - 1 : r.n, ende = TS * letzte; r.G.position.y = r.g + 0.12 * Math.min(1, t / 1.4) ** 2;
    r.st.forEach((o, i) => { const an = t >= i * TS && t < (i + 1) * TS && i < letzte; o.fl.visible = an; if (an) o.fl.scale.y = 0.9 + 0.2 * Math.sin(t * 40); const d = t - (i + 1) * TS; if (d > 0 && i < letzte) { o.q.position.set(0.18 * d * (i % 2 ? -1 : 1), o.y - 0.1 * d - 0.45 * d * d, 0.1 * d); o.q.rotation.z = -0.6 * d * (i % 2 ? -1 : 1); o.q.visible = d < 1.6; } });
    const e = t - ende; if (e > 0) { const u = Math.min(1, e / 1.6), sink = p.ok ? 0 : 0.6 * u * u; for (let i = letzte; i < r.n; i++) r.st[i].q.position.y = r.st[i].y - sink; r.sp.position.set(p.ok ? 0.32 * u : 0.1 * u, r.y + (p.ok ? 0.06 * u : -sink), 0); r.sp.rotation.z = p.ok ? -1.2 * u : -2.4 * u; }
  }
};
const dauerRakete = s => { const p = R.pruefeRakete(rstufen(s), s.lv); return p.grund === 'schub' ? 1.6 * (p.wo - 1) + 1.4 : 1.6 * s.n + 1.6; };

/* ================= robot ================= */
const BF = { v: '#2f6fae', l: '#7a4fa3', r: '#2e8a6e', B: '#b8862b' }, BZ = { v: '↑', l: '↰', r: '↱', B: 'B' }, MAX = { h: 24, b: 18 };
const BN = { v: L3('vor', '前进', 'forward'), l: L3('links drehen', '左转', 'turn left'), r: L3('rechts drehen', '右转', 'turn right'), B: L3('Baustein B', '积木 B', 'block B') };
const dazu = c => s => { if (s[s.reihe].length < MAX[s.reihe]) s[s.reihe] += c; halt(s); };
const takt = s => Math.min(0.38, 14 / Math.max(1, R.pruefeRobot(s.h, s.b, s.lv).L.length));
const robot = {
  cam: [V(0.2, 1.25, 1.15), V(0, 0.02, 0.04)], schem: L3('Programm (Block antippen = löschen)', '程序（点一下积木就删除）', 'Program (tap a block to delete it)'),
  init: { h: '', b: '', reihe: 'h', lv: 0, lauf: 0 },
  ctl: { reihe: { t: 'seg', label: L3('Schreiben in', '写到', 'Write into'), opts: [['h', L3('Programm', '主程序', 'program')], ['b', L3('Baustein B', '积木 B', 'block B')]] }, v: { t: 'btn', label: L3('↑ vor', '↑ 前进', '↑ forward') }, l: { t: 'btn', label: L3('↰ links drehen', '↰ 左转', '↰ turn left') }, r: { t: 'btn', label: L3('↱ rechts drehen', '↱ 右转', '↱ turn right') }, B: { t: 'btn', label: L3('Baustein B', '积木 B', 'block B') }, weg: { t: 'btn', label: L3('letzten löschen', '删除最后一个', 'delete last') }, neu: { t: 'btn', label: L3('alles löschen', '全部删除', 'delete all') } },
  act: { v: dazu('v'), l: dazu('l'), r: dazu('r'), B: dazu('B'), weg(s) { s[s.reihe] = s[s.reihe].slice(0, -1); halt(s); }, neu(s) { s.h = s.b = ''; s.reihe = 'h'; halt(s); } },
  ro: s => { const p = R.pruefeRobot(s.h, s.b, s.lv); return fill(L3('Blöcke: {n}', '积木数：{n}', 'Blocks: {n}'), { n: p.wert }) + (s.h.includes('B') || !s.b ? '' : ' · ' + T(L3('Baustein B wird im Programm noch nicht benutzt.', '主程序里还没有用到积木 B。', 'Block B is not used in the program yet.'))); },
  draw(s, g) {
    [['h', 12, L3('Programm', '主程序', 'Program')], ['b', 100, L3('Baustein B', '积木 B', 'Block B')]].forEach(([q, y, t]) => {
      const an = s.reihe === q; taste(g.s.el('rect', { x: 6, y: y - 8, width: 328, height: 82, rx: 7, style: `fill:${an ? 'var(--surface)' : 'transparent'};stroke:${an ? COL.gold : 'var(--line)'};stroke-width:${an ? 2 : 1}` }), 'reihe' + q, T(t), () => setze({ reihe: q }, 'reihe' + q)); const z = g.tx(14, y + 6, T(t), 10, 'start', an ? 'var(--text)' : 'var(--muted)', 700); if (z) z.style.pointerEvents = 'none'; const N = MAX[q] / 2;
      s[q].split('').forEach((c, i) => { const w = 310 / N, x = 14 + (i % N) * w, yy = y + 13 + Math.floor(i / N) * 28; taste(g.s.el('rect', { x, y: yy, width: w - 3, height: 25, rx: 4, style: `fill:${BF[c]}` }), q + i, T(BN[c]), () => setze({ [q]: s[q].slice(0, i) + s[q].slice(i + 1), reihe: q }, 'reihe' + q)); const e = g.tx(x + (w - 3) / 2, yy + 17, BZ[c], 13, 'middle', '#fff', 700); if (e) e.style.pointerEvents = 'none'; });
    });
  },
  build(s, k) {
    uhr.t = 0; const F = R.FELD[s.lv], h = F.length, w = F[0].length, A = Math.min(0.19, 1.45 / w, 1.05 / h), X = i => (i - (w - 1) / 2) * A, Z = j => (j - (h - 1) / 2) * A, p = R.pruefeRobot(s.h, s.b, s.lv); k.box(w * A + 0.08, 0.03, h * A + 0.08, 0x5a4636, 0, 0.015, 0); let S = null;
    F.forEach((z, j) => [...z].forEach((c, i) => { if (c === '#') k.box(A - 0.004, 0.075, A - 0.004, 0x8b7a5e, X(i), 0.067, Z(j)); else k.box(A - 0.008, 0.012, A - 0.008, (i + j) % 2 ? 0xe9e2cf : 0xcfdcd2, X(i), 0.036, Z(j)); if (c === 'S') S = [i, j]; if (c === 'F') { k.rod(V(X(i) + A * 0.28, 0.04, Z(j) - A * 0.28), V(X(i) + A * 0.28, 0.3, Z(j) - A * 0.28), 0.006, 0x333333); k.box(0.1, 0.065, 0.006, 0xd23b2a, X(i) + A * 0.28 - 0.052, 0.265, Z(j) - A * 0.28); } }));
    const f = A / 0.19, g = gruppe(k, X(S[0]), 0.042, Z(S[1])); g.scale.setScalar(f); hinein(g, k.box(0.12, 0.07, 0.13, 0x3a7fc4, 0, 0.063, 0), k.box(0.09, 0.05, 0.07, 0xdfe6ea, 0, 0.125, -0.01), k.box(0.03, 0.012, 0.05, 0xf2c14a, 0, 0.053, -0.085), ...[-1, 1].flatMap(e => { const r = k.cyl(0.028, 0.016, 0x222222, 0.067 * e, 0.033, 0); r.rotation.z = PI / 2; return [k.ball(0.013, 0x111111, 0.022 * e, 0.129, -0.046), r]; })); g.rotation.y = -PI / 2; return { g, p, X, Z };
  },
  frame(s, dt, r, svg) {
    if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const L = r.p.L, d = takt(s), i = Math.min(L.length - 1, Math.floor(uhr.t / d)), u = i === L.length - 1 ? 0 : Math.min(1, (uhr.t / d - i) * 1.25), a = L[i], b = L[Math.min(i + 1, L.length - 1)]; let w = b[2] - a[2]; if (w === 3) w = -1; if (w === -3) w = 1; const X = q => r.X(q[0]), Z = q => r.Z(q[1]), DX = [0, 1, 0, -1][a[2]], DZ = [-1, 0, 1, 0][a[2]], st = b[3] ? Math.sin(u * PI) * 0.03 : 0;
    r.g.position.x = X(a) + (X(b) - X(a)) * u + DX * st; r.g.position.z = Z(a) + (Z(b) - Z(a)) * u + DZ * st; r.g.rotation.y = -(a[2] + w * u) * PI / 2; if (r.p.ok && i === L.length - 1) r.g.position.y = 0.042 + 0.03 * Math.abs(Math.sin(uhr.t * 7));
    const k = b[4] + b[5]; if (r.k !== k && svg) { r.k = k; svg.querySelectorAll('[data-k]').forEach(e => { if (/^[hb]\d/.test(e.getAttribute('data-k'))) e.style.stroke = e.getAttribute('data-k') === k ? 'var(--text)' : ''; e.style.strokeWidth = e.getAttribute('data-k') === k ? 3 : ''; }); }
  }
};
export const MODELL = {
  bruecke: { pruefe: s => R.pruefeBruecke(s.bau), dauer: dauerBruecke, keys: ['bau'] },
  kugel: { pruefe: s => R.pruefeBahn(s.y, s.lv), dauer: dauerKugel, keys: ['y'] },
  rad: { pruefe: s => R.pruefeRad(stufen(s), s.lv), dauer: () => 6, keys: ['n', 'a0', 'b0', 'a1', 'b1', 'a2', 'b2', 'a3', 'b3'] },
  rakete: { pruefe: s => R.pruefeRakete(rstufen(s), s.lv), dauer: dauerRakete, keys: ['n', 'm0', 't0', 'e0', 'm1', 't1', 'e1', 'm2', 't2', 'e2'] },
  robot: { pruefe: s => R.pruefeRobot(s.h, s.b, s.lv), dauer: s => takt(s) * R.pruefeRobot(s.h, s.b, s.lv).L.length + 0.2, keys: ['h', 'b'] },
  ...MODELL2,
  ...MODELL3
};
export const baue = makeSim({ bruecke, kugel, rad, rakete, robot, ...MODI2, ...MODI3 });
