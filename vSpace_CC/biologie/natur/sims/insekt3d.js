/* Insects and metamorphosis – lesson J-B03, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bau' (butterfly in three parts) | 'leben' (from egg to adult)
   bau:   was 'kopf' | 'brust' | 'hinterleib'                              seen 'b:<was>'
   leben: art 'falter' | 'schrecke', tag 0…60 step 2 (model times)        seen 'l:<art>' at tag = 60
          falter: egg 0–8, five larval stages of 6 days each 8–38, pupa 38–52, adult from 52
          schrecke: egg 0–8, five larval stages of 9 days each 8–53, adult from 53
          width of the head: 0.4 mm × 1.5 with every moult; adult like the last stage (2 mm)
   Registers window.Sims.insekt3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const TEIL = { kopf: [L3('Kopf', '头', 'head'), L3('Augen, Fühler, Rüssel', '眼睛、触角、口器', 'eyes, feelers, tongue')], brust: [L3('Brust', '胸', 'thorax'), L3('6 Beine und 4 Flügel', '6 条腿和 4 个翅膀', '6 legs and 4 wings')], hinterleib: [L3('Hinterleib', '腹', 'abdomen'), L3('Darm, Herz, Atemlöcher', '肠、心脏、气孔', 'gut, heart, breathing holes')] };
const bau = s => s.teil === 'bau'; export const phase = (art, t) => { const f = art === 'falter'; if (t < 8) return ['ei', 0]; if (f) return t < 38 ? ['larve', Math.floor((t - 8) / 6)] : t < 52 ? ['puppe', 4] : ['fertig', 4]; return t < 53 ? ['larve', Math.floor((t - 8) / 9)] : ['fertig', 4]; }, breite = (art, t) => { const [p, n] = phase(art, t); return p === 'ei' || p === 'puppe' ? null : 0.4 * 1.5 ** n; };
const NAME = { falter: { ei: L3('Ei', '卵', 'egg'), larve: L3('Raupe', '毛虫', 'caterpillar'), puppe: L3('Puppe', '蛹', 'pupa'), fertig: L3('Schmetterling', '蝴蝶', 'butterfly') }, schrecke: { ei: L3('Ei', '卵', 'egg'), larve: L3('Larve', '若虫', 'nymph'), fertig: L3('erwachsene Heuschrecke', '成年蝗虫', 'adult grasshopper') } };
const ell = (k, m, x, y, z, a, b, c) => { const o = k.add(new THREE.SphereGeometry(1, 30, 20), m, x, y, z); o.scale.set(a, b, c); return o; };
function falter(k, C, S, M) { // butterfly, body along x, head at +x; M(part, colour)
  const P = (x, y, z) => V(C.x + x * S, C.y + y * S, C.z + z * S), e = (p, c, x, y, z, a, b, d) => { const q = P(x, y, z); return ell(k, M(p, c), q.x, q.y, q.z, a * S, b * S, d * S); };
  e('kopf', 0x3a2f2a, 0.27, 0.02, 0, 0.065, 0.062, 0.062); [-1, 1].forEach(q => { e('kopf', 0x7a2f1f, 0.29, 0.03, q * 0.045, 0.034, 0.038, 0.03); k.tube([P(0.3, 0.06, q * 0.02), P(0.42, 0.16, q * 0.09), P(0.52, 0.23, q * 0.15)], 0.006 * S, M('kopf', 0x3a2f2a)); e('kopf', 0xe0a23a, 0.525, 0.235, q * 0.153, 0.02, 0.014, 0.014); });
  const ru = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * 9, r = 0.05 * (1 - i / 34); ru.push(P(0.35 + r * Math.sin(a) * 0.9, -0.045 - 0.0 + r * Math.cos(a) * 0.9 - 0.01, 0)); } k.tube(ru, 0.005 * S, M('kopf', 0x6b5a3a));
  e('brust', 0x5a4636, 0.11, 0.02, 0, 0.12, 0.085, 0.08); e('hinterleib', 0x7a6048, -0.2, -0.005, 0, 0.21, 0.066, 0.066); for (let i = 0; i < 6; i++) { const q = P(-0.33 + i * 0.052, -0.005, 0), r = 0.066 * Math.sqrt(1 - ((-0.13 + i * 0.052) / 0.21) ** 2); const t = k.add(new THREE.TorusGeometry(r * S, 0.005 * S, 8, 30), M('hinterleib', 0x3a2f2a), q.x, q.y, q.z); t.rotation.y = Math.PI / 2; }
  [-1, 1].forEach(q => [0.19, 0.11, 0.03].forEach((x, i) => { const a = [0.08, 0.0, -0.1][i]; k.tube([P(x, -0.04, q * 0.05), P(x + a * 0.7, -0.05, q * 0.16), P(x + a * 1.2, -0.2, q * 0.21), P(x + a * 1.9, -0.215, q * 0.25)].reduce((o, p, j, A) => (j ? o.concat([A[j - 1].clone().lerp(p, 0.5), p]) : [p]), []), 0.009 * S, M('brust', 0x3a2f2a)); }));
  const wing = (pts, c, rand) => { const s = new THREE.Shape(); s.moveTo(pts[0][0] * S, pts[0][1] * S); s.splineThru(pts.slice(1).map(p => new THREE.Vector2(p[0] * S, p[1] * S))); return new THREE.ExtrudeGeometry(s, { depth: 0.006 * S, bevelEnabled: false, curveSegments: 20 }); };
  const V1 = [[0.16, 0], [0.36, 0.36], [0.4, 0.6], [0.24, 0.6], [0.06, 0.42], [0.09, 0]], V2 = [[0.1, 0], [0.06, 0.34], [-0.1, 0.5], [-0.26, 0.4], [-0.2, 0.18], [0.02, 0]];
  [-1, 1].forEach(q => [[V1, 0xd9702a], [V2, 0xc9581f]].forEach(([v, c], i) => { const g = wing(v), o = k.add(g, M('brust', c), C.x, C.y + (0.075 - i * 0.012) * S, C.z + q * 0.03 * S); o.rotation.x = q > 0 ? Math.PI / 2 - 0.42 : -Math.PI / 2 + 0.42; const F = i ? [[-0.05, 0.36, 0.045]] : [[0.27, 0.33, 0.04], [0.24, 0.48, 0.036], [0.15, 0.3, 0.03]]; F.forEach(([x, y, r]) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(r * S, r * S, 0.012 * S, 20), M('brust', 0x2b2420)); d.rotation.x = Math.PI / 2; d.position.set(x * S, y * S, 0.003 * S); o.add(d); }); }));
}
function schrecke(k, C, S, fl) { // grasshopper, fl 0…1 length of the wings
  const g = k.mat(0x6f9a3c), d = k.mat(0x4c6e28), P = (x, y, z) => V(C.x + x * S, C.y + y * S, C.z + z * S), e = (m, x, y, z, a, b, c) => { const q = P(x, y, z); return ell(k, m, q.x, q.y, q.z, a * S, b * S, c * S); };
  e(g, 0.3, 0.05, 0, 0.07, 0.095, 0.065); [-1, 1].forEach(q => { e(k.mat(0x3a2f2a), 0.325, 0.09, q * 0.05, 0.026, 0.034, 0.02); k.tube([P(0.35, 0.12, q * 0.02), P(0.46, 0.22, q * 0.06), P(0.56, 0.26, q * 0.1)], 0.006 * S, d); }); e(d, 0.17, 0.05, 0, 0.11, 0.09, 0.075); e(g, -0.15, 0.02, 0, 0.28, 0.07, 0.062);
  [-1, 1].forEach(q => { [0.22, 0.12].forEach((x, i) => { k.rod(P(x, 0, q * 0.06), P(x + 0.05 - i * 0.06, -0.02, q * 0.17), 0.011 * S, d); k.rod(P(x + 0.05 - i * 0.06, -0.02, q * 0.17), P(x + 0.09 - i * 0.12, -0.19, q * 0.2), 0.009 * S, d); }); k.rod(P(0.04, 0, q * 0.06), P(-0.16, 0.24, q * 0.13), 0.03 * S, g); k.rod(P(-0.16, 0.24, q * 0.13), P(-0.26, -0.19, q * 0.16), 0.01 * S, d); if (fl > 0) { const w = e(k.mat(0x9a8a4a), 0.1 - 0.23 * fl, 0.1, q * 0.045, 0.25 * fl + 0.02, 0.05, 0.012); w.rotation.z = 0.05; } });
}
const modell = {
  cam: [V(0.75, 1.6, 1.55), V(0, 0.48, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bau', was: 'kopf', art: 'falter', tag: 0 },
  ctl: {
    was: { t: 'seg', label: L3('Körperteil', '身体部分', 'Part of the body'), opts: Object.keys(TEIL).map(x => [x, TEIL[x][0]]), vis: bau },
    art: { t: 'seg', label: L3('Insekt', '昆虫', 'Insect'), opts: [['falter', L3('Schmetterling', '蝴蝶', 'butterfly')], ['schrecke', L3('Heuschrecke', '蝗虫', 'grasshopper')]], vis: s => !bau(s), on: s => { s.tag = 0; } },
    tag: { t: 'sl', min: 0, max: 60, step: 2, label: L3('Tag', '第几天', 'Day'), vis: s => !bau(s) }
  },
  see: s => (s.hide ? [] : bau(s) ? ['b:' + s.was] : s.tag === 60 ? ['l:' + s.art] : []),
  ro: s => { if (bau(s)) return T(TEIL[s.was][0]) + ': ' + T(TEIL[s.was][1]); const [p, n] = phase(s.art, s.tag), b = breite(s.art, s.tag); return fill(L3('Tag {t}: {n}', '第 {t} 天：{n}', 'day {t}: {n}'), { t: s.tag, n: T(NAME[s.art][p]) }) + (p === 'larve' && n ? fill(L3(', {n}-mal gehäutet', '，蜕皮 {n} 次', ', moulted {n} time(s)'), { n }) : '') + (b ? fill(L3(', Kopf {b} mm breit', '，头宽 {b} mm', ', head {b} mm wide'), { b: nz(b, 1) }) : ''); },
  draw(s, g) {
    if (bau(s)) { Object.keys(TEIL).forEach((x, i) => { const y = 44 + i * 46, k = !s.hide && s.seen.includes('b:' + x); if (x === s.was) g.rect(8, y - 22, 324, 38, 'fill:var(--line);opacity:.5'); g.tx(18, y + 2, T(TEIL[x][0]), 10.5, 'start', 'var(--text)', 700); g.tx(120, y + 2, k ? T(TEIL[x][1]) : '?', 10, 'start', k ? 'var(--text)' : 'var(--muted)'); }); return; }
    const A = g.axes({ x0: 0, x1: 60, y0: 0, y1: 2.5, xs: [0, 10, 20, 30, 40, 50, 60], ys: [0, 0.5, 1, 1.5, 2, 2.5], xl: '', yl: '', t: 24, b: 138 }); g.tx(180, 14, T(L3('Breite des Kopfes in mm', '头的宽度（mm）', 'width of the head in mm')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 160, T(L3('Tag', '天', 'day')), 9, 'end'); if (s.hide) return;
    const e = s.seen.includes('l:' + s.art) ? 60 : s.tag, C = { ei: COL.grey, larve: COL.green, puppe: COL.violet, fertig: COL.gold }; let a = 0, P = phase(s.art, 0)[0]; const zu = (x, p) => { g.rect(A.X(a), 163, A.X(x) - A.X(a), 13, 'fill:' + C[p] + ';opacity:.85'); if (x - a > 7) g.tx((A.X(a) + A.X(x)) / 2, 173, T(p === 'fertig' && s.art === 'schrecke' ? L3('fertig', '成虫', 'adult') : p === 'fertig' ? L3('Falter', '蝴蝶', 'adult') : NAME[s.art][p]), 8.5, 'middle', '#fff', 700); a = x; };
    for (let t = 0; t <= e; t++) { const q = phase(s.art, t)[0]; if (q !== P) { zu(t, P); P = q; } } if (e > a) zu(e, P); for (let t = 0; t < e; t += 0.25) { const b = breite(s.art, t); if (b) g.dot(A.X(t), A.Y(b), COL.green, 1.5); } const b = breite(s.art, s.tag); if (b) A.dot(s.tag, b, COL.red, 5);
  },
  build(s, k) {
    k.cyl(0.62, 0.03, 0x59636b, 0, 0.015, 0, 64);
    if (bau(s)) { k.rod(V(0.05, 0.03, 0), V(0.05, 0.42, 0), 0.012, k.mat(0x59636b)); falter(k, V(-0.02, 0.48, 0), 1.15, (p, c) => (s.hide || s.was === p ? k.mat(c) : k.mat(0xc9c5ba, { transparent: true, opacity: 0.45, depthWrite: false }))); if (!s.hide) k.label({ kopf: V(0.34, 0.6, 0), brust: V(0.12, 0.62, 0), hinterleib: V(-0.3, 0.58, 0) }[s.was], T(TEIL[s.was][0])); return null; }
    /* twig with a leaf */
    const ho = k.mat(0x7a5a3a); k.tube([V(-0.6, 0.2, 0), V(-0.2, 0.26, 0), V(0.25, 0.24, 0), V(0.62, 0.3, 0)], 0.022, ho); k.rod(V(-0.45, 0.03, 0), V(-0.45, 0.23, 0), 0.02, ho); k.rod(V(0.45, 0.03, 0), V(0.45, 0.27, 0), 0.02, ho); const [p, n] = s.hide ? ['ei', 0] : phase(s.art, s.tag);
    const bl = ell(k, k.mat(0x4d8a3f), 0.1, 0.285, 0.14, 0.24, 0.012, 0.13); bl.rotation.z = 0.05; let L = V(0, 0.5, 0);
    if (p === 'ei') { for (let i = 0; i < 9; i++) { const o = ell(k, k.mat(0xd9d38a), 0.0 + (i % 3) * 0.05, 0.31, 0.1 + Math.floor(i / 3) * 0.045, 0.019, 0.026, 0.019); o.position.y += 0.004; } L = V(0.05, 0.38, 0.14); }
    else if (p === 'larve' && s.art === 'falter') { const S = 0.32 * 1.32 ** n, m = k.mat(0x2f3a2a), y = k.mat(0xd9c23a); for (let i = 0; i < 12; i++) { const u = i / 11, x = -0.45 * S + 0.9 * S * u, yy = 0.262 + 0.06 * S + 0.035 * S * Math.abs(Math.sin(u * 7)); k.ball((i === 11 ? 0.062 : 0.068) * S, i === 11 ? k.mat(0x1f1a18) : m, x, yy, 0); [-1, 1].forEach(q => { if (i < 11) k.ball(0.018 * S, y, x, yy + 0.035 * S, q * 0.05 * S); if (i > 7 && i < 11) k.rod(V(x, yy - 0.04 * S, q * 0.03 * S), V(x, 0.265, q * 0.05 * S), 0.009 * S, k.mat(0x1f1a18)); if (i > 1 && i < 6) k.ball(0.02 * S, m, x, yy - 0.055 * S, q * 0.035 * S); }); if (i < 11) for (let j = 0; j < 4; j++) { const a = -0.9 + j * 0.6; k.rod(V(x, yy + 0.05 * S * Math.cos(a), 0.05 * S * Math.sin(a)), V(x - 0.01, yy + 0.12 * S * Math.cos(a), 0.12 * S * Math.sin(a)), 0.003 * S, k.mat(0x1f1a18)); } } L = V(0, 0.36 + 0.12 * S, 0); }
    else if (p === 'puppe') { const c = k.mat(0x9a7a4a, { roughness: 0.35 }); k.rod(V(0, 0.77, 0), V(0, 0.7, 0), 0.006, c); k.tube([V(-0.55, 0.23, 0), V(-0.5, 0.6, 0), V(-0.2, 0.78, 0), V(0.12, 0.77, 0)], 0.018, ho); const a = ell(k, c, 0, 0.56, 0, 0.07, 0.15, 0.065); [0, 1, 2, 3].forEach(i => { const t = k.add(new THREE.TorusGeometry(0.066 - i * 0.012, 0.006, 8, 26), c, 0, 0.6 + i * 0.03, 0); t.rotation.x = Math.PI / 2; }); [-1, 1].forEach(q => { const h = k.add(new THREE.ConeGeometry(0.016, 0.05, 10), c, q * 0.03, 0.41, 0); h.rotation.x = Math.PI; }); L = V(0.12, 0.6, 0); }
    else if (p === 'fertig' && s.art === 'falter') { falter(k, V(0, 0.53, 0), 0.95, (q, c) => k.mat(c)); L = V(0.2, 0.76, 0); }
    else { const S = p === 'fertig' ? 1.0 : 0.26 * 1.32 ** n, fl = p === 'fertig' ? 1 : n >= 3 ? 0.25 * (n - 2) : 0; schrecke(k, V(0, 0.262 + 0.2 * S, 0), S, fl); L = V(0, 0.36 + 0.42 * S, 0); }
    if (!s.hide) k.label(L, T(NAME[s.art][p])); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.insekt3d = makeSim({ modell });
