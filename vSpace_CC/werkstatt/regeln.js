/* Werkstatt – pure rules and calculations of the open challenges (ES module, no DOM, tested in Node).
   Every challenge has levels; a check returns { ok, wert (score, smaller is better), … }. */

/* ---------- 1 bridge: 12 m gap, road nodes R0…R4, upper nodes O0…O4, lower nodes U0…U4 (U0, U4 in the rock) ---------- */
export const ORT = {}; [0, 1, 2, 3, 4].forEach(i => { ORT['O' + i] = [i * 3, 3]; ORT['R' + i] = [i * 3, 0]; ORT['U' + i] = [i * 3, -3]; });
export const FELS = ['R0', 'R4', 'U0', 'U4'], STRASSE = ['R0-R1', 'R1-R2', 'R2-R3', 'R3-R4'];
/** steel tubes: area m², second moment m⁴, kg per metre */
export const ROHR = { 1: { A: 537e-6, I: 2.18e-7, kg: 4.2 }, 2: { A: 1068e-6, I: 9.67e-7, kg: 8.4 }, 3: { A: 2116e-6, I: 4.81e-6, kg: 16.6 } };
const E = 210e9, SIG = 235e6 / 1.5;
export const BRUECKE = { F: 100, eurKg: 3, knoten: 60, maxL: 7 };                  // truck 100 kN, euro per kg steel, euro per joint
export const stabName = (a, b) => (a < b ? a + '-' + b : b + '-' + a);
const vek = n => { const [p, q] = n.split('-'), a = ORT[p], b = ORT[q]; return { p, q, dx: b[0] - a[0], dy: b[1] - a[1], L: Math.hypot(b[0] - a[0], b[1] - a[1]) }; };
/** may this bar be built? not twice, not along the road, not through another joint, at most 7 m */
export function erlaubt(n, lv = 0) {
  if (STRASSE.includes(n)) return false; const v = vek(n); if (!v.L || v.L > BRUECKE.maxL) return false; if (lv === 1 && /U/.test(n)) return false;
  if (FELS.includes(v.p) && FELS.includes(v.q)) return false; const a = ORT[v.p];
  return !Object.keys(ORT).some(k => { if (k === v.p || k === v.q) return false; const [x, y] = ORT[k], c = v.dx * (y - a[1]) - v.dy * (x - a[0]), t = ((x - a[0]) * v.dx + (y - a[1]) * v.dy) / v.L ** 2; return Math.abs(c) < 1e-9 && t > 0 && t < 1; });
}
/** largest pull and push a tube can take, kN (push: also limited by buckling) */
export const traegt = (d, L) => { const r = ROHR[d], z = SIG * r.A / 1000; return { zug: z, druck: Math.min(z, Math.PI ** 2 * E * r.I / L ** 2 / 1.5 / 1000) }; };
/** bars { name: 1|2|3 } → { ok, wert €, grund: ''|'wackelt'|'bricht', wo (road joint), stab, last: { name: worst share of the limit, + pull, − push }, N: forces with the truck at wo } */
export function pruefeBruecke(bau) {
  const S = [...STRASSE.map(n => [n, 0]), ...Object.entries(bau).map(([n, d]) => [n, +d])].map(([n, d]) => Object.assign({ n, d }, vek(n)));
  const knoten = [...new Set(S.flatMap(s => [s.p, s.q]))], frei = knoten.filter(k => !FELS.includes(k)), nr = {}; frei.forEach((k, i) => { nr[k] = 2 * i; });
  const n = 2 * frei.length, K = [...Array(n)].map(() => Array(n + 3).fill(0)); let wert = 0;
  for (const s of S) {
    const c = s.dx / s.L, q = s.dy / s.L, k = E * (s.d ? ROHR[s.d].A : 3e-3) / s.L / 1000; if (s.d) wert += ROHR[s.d].kg * s.L * BRUECKE.eurKg;
    const g = [[s.p, -c, -q], [s.q, c, q]]; for (const [a, ax, ay] of g) if (a in nr) for (const [b, bx, by] of g) if (b in nr) { const i = nr[a], j = nr[b]; K[i][j] += k * ax * bx; K[i][j + 1] += k * ax * by; K[i + 1][j] += k * ay * bx; K[i + 1][j + 1] += k * ay * by; }
  }
  wert = Math.round(wert + BRUECKE.knoten * frei.filter(k => k[0] !== 'R').length); [1, 2, 3].forEach(i => { K[nr['R' + i] + 1][n + i - 1] = -BRUECKE.F; });
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(K[r][c]) > Math.abs(K[p][c])) p = r; if (Math.abs(K[p][c]) < 1e-3) return { ok: false, wert, grund: 'wackelt', last: {}, N: {}, wo: 2 }; [K[c], K[p]] = [K[p], K[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = K[r][c] / K[c][c]; if (f) for (let k = c; k < n + 3; k++) K[r][k] -= f * K[c][k]; } }
  const last = {}, NN = [{}, {}, {}]; let arg = null;
  for (let l = 0; l < 3; l++) for (const s of S) {
    const u = k => (k in nr ? [K[nr[k]][n + l] / K[nr[k]][nr[k]], K[nr[k] + 1][n + l] / K[nr[k] + 1][nr[k] + 1]] : [0, 0]), a = u(s.p), b = u(s.q), k = E * (s.d ? ROHR[s.d].A : 3e-3) / s.L / 1000, N = k * ((b[0] - a[0]) * s.dx + (b[1] - a[1]) * s.dy) / s.L;
    NN[l][s.n] = N; if (!s.d) continue; const t = traegt(s.d, s.L), an = N > 0 ? N / t.zug : N / t.druck; if (!(s.n in last) || Math.abs(an) > Math.abs(last[s.n])) last[s.n] = an; if (Math.abs(an) > 1 && (!arg || (arg.l === l && Math.abs(an) > Math.abs(arg.an)))) arg = { l, an, n: s.n };
  }
  return arg ? { ok: false, wert, grund: 'bricht', wo: arg.l + 1, stab: arg.n, druck: arg.an < 0, last, NN } : { ok: true, wert, grund: '', last, NN };
}

/* ---------- 2 marble run: rail from (0, 1 m) to (3 m, 0), five handles; ball rolls without friction losses ---------- */
export const BAHN = { x: [0.2, 0.7, 1.3, 2.0, 2.6], min: -0.6, max: 0.95, start: 1, L: 3, berg: { a: 1.2, b: 1.8, h: 0.6 } };
export function bahn(y, n = 240) {
  const X = [0, ...BAHN.x, BAHN.L], Y = [BAHN.start, ...y, 0], m = X.length, d = []; for (let i = 0; i < m - 1; i++) d.push((Y[i + 1] - Y[i]) / (X[i + 1] - X[i]));
  const s = X.map((_, i) => { if (!i) { const h = X[1], q = X[2] - X[1]; return Math.min(d[0], d[0] + (d[0] - d[1]) * h / (h + q)); } if (i === m - 1) return d[m - 2]; const a = X[i] - X[i - 1], b = X[i + 1] - X[i]; return (d[i - 1] * b + d[i] * a) / (a + b); });
  const P = []; for (let k = 0; k <= n; k++) { const x = BAHN.L * (k / n) ** 1.5; let i = 0; while (i < m - 2 && x > X[i + 1]) i++; const h = X[i + 1] - X[i], t = (x - X[i]) / h, a = 2 * t ** 3 - 3 * t * t + 1, b = t ** 3 - 2 * t * t + t, c = -2 * t ** 3 + 3 * t * t, e = t ** 3 - t * t; P.push([x, a * Y[i] + b * h * s[i] + c * Y[i + 1] + e * h * s[i + 1]]); } return P;
}
/** → { ok, wert (s), grund: ''|'steckt'|'berg'|'boden', P, zeit: arrival time at every point, L } */
export function pruefeBahn(y, lv = 0) {
  const P = bahn(y), g = 9.81 * 10 / 7, zeit = [0]; let t = 0, v = 0, L = 0, grund = '';
  for (let i = 1; i < P.length; i++) { const ds = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), q = g * (1 - P[i][1]); if (q <= 1e-6) { grund = 'steckt'; break; } const w = Math.sqrt(q); t += 2 * ds / (v + w); v = w; L += ds; zeit.push(t); }
  if (!grund && P.some(p => p[1] < BAHN.min - 0.02)) grund = 'boden';
  if (!grund && lv === 1 && P.some(p => p[0] >= BAHN.berg.a && p[0] <= BAHN.berg.b && p[1] < BAHN.berg.h - 1e-9)) grund = 'berg';
  return { ok: !grund, wert: Math.round(t * 1000) / 1000, grund, P, zeit, L };
}

/* ---------- 3 gears: stages [[driving, driven], …]; the shaft turns slower by the product of driven / driving ---------- */
export const RAD = { min: 8, max: 80, ziel: [12, 60], stufen: [[2, 2], [2, 4]] };
const ggt = (a, b) => (b ? ggt(b, a % b) : a);
/** → { ok, wert (teeth together), i (ratio), z, n (as a fraction), grund: ''|'verhaeltnis'|'richtung'|'achse' } */
export function pruefeRad(st, lv = 0) {
  let z = 1, n = 1, wert = 0; st.forEach(([a, b]) => { z *= b; n *= a; wert += a + b; const g = ggt(z, n); z /= g; n /= g; });
  const grund = z !== RAD.ziel[lv] * n ? 'verhaeltnis' : st.length % 2 ? 'richtung' : lv === 0 && st[0][0] + st[0][1] !== st[1][0] + st[1][1] ? 'achse' : '';
  return { ok: !grund, wert, i: z / n, z, n, grund };
}

/* ---------- 4 rocket: stages from bottom to top { t: fuel 'k'|'h', m: fuel in t, e: engine 1|2|3 } ---------- */
export const STUFE = { k: { ve: 3.2, tank: 0.06, schub: 1 }, h: { ve: 4.3, tank: 0.13, schub: 0.6 } }, MOTOR = { 1: { F: 100, m: 0.2 }, 2: { F: 400, m: 0.6 }, 3: { F: 1200, m: 1.6 } };
export const RAK = [{ last: 1, dv: 9.4, max: [90, 30, 12], schritt: [1, 0.5, 0.25] }, { last: 1, dv: 12.5, max: [90, 30, 12], schritt: [1, 0.5, 0.25] }];
/** → { ok, wert (t at launch), v (km/s), grund: ''|'schub'|'tempo', wo (stage), st: [{ dv, voll, leer, a (thrust / weight) }] } */
export function pruefeRakete(S, lv = 0) {
  const R = RAK[lv]; let oben = R.last, v = 0, grund = '', wo = 0; const st = [];
  for (let i = S.length - 1; i >= 0; i--) { const s = S[i], f = STUFE[s.t], e = MOTOR[s.e], leer = s.m * f.tank + e.m, m0 = oben + leer + s.m, dv = f.ve * Math.log(m0 / (m0 - s.m)), a = e.F * f.schub / (m0 * 9.81); st.unshift({ dv, voll: leer + s.m, leer, a }); v += dv; oben = m0; }
  st.forEach((q, i) => { if (!grund && q.a < (i ? 0.6 : 1.2)) { grund = 'schub'; wo = i + 1; } }); if (!grund && v < R.dv) grund = 'tempo';
  return { ok: !grund, wert: Math.round(oben * 100) / 100, v, grund, wo, st };
}

/* ---------- 5 robot: main program and a building block B that may call itself; v forward, l / r turn, B block ---------- */
/** map from a path: start going east, walk the commands, everything else is wall */
const pfad = (w, n = 1) => { let x = 0, y = 0, r = 1; const P = [[0, 0]]; for (const c of w.repeat(n)) { if (c === 'l') r = (r + 3) % 4; else if (c === 'r') r = (r + 1) % 4; else { x += [0, 1, 0, -1][r]; y += [-1, 0, 1, 0][r]; P.push([x, y]); } }
  const X = P.map(p => p[0]), Y = P.map(p => p[1]), x0 = Math.min(...X), y0 = Math.min(...Y), F = [...Array(Math.max(...Y) - y0 + 1)].map(() => Array(Math.max(...X) - x0 + 1).fill('#')); P.forEach(([a, b], i) => { F[b - y0][a - x0] = i === 0 ? 'S' : i === P.length - 1 ? 'F' : '.'; }); return F.map(z => z.join('')); };
export const FELD = [pfad('vvvvvlvvvvv'), pfad('vlvr', 5), pfad('vvvvlvvlvvvvrvvrvvvv'), pfad('vvlvvrvvrvvl', 3)];
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], suche = (f, c) => { for (let y = 0; y < f.length; y++) { const x = f[y].indexOf(c); if (x >= 0) return [x, y]; } };
/** → { ok, wert (blocks used), L: states [x, y, dir (0 north, 1 east, 2 south, 3 west), crashed, which 'h'|'b', index], grund: ''|'rums' (ran into a wall)|'ziel' (ended too early)|'lang' } */
export function pruefeRobot(haupt, b, lv = 0, max = 200) {
  const f = FELD[lv], Z = suche(f, 'F'); let [x, y] = suche(f, 'S'), r = 1; const L = [[x, y, r, false, '', -1]], K = [['h', 0]]; let n = 0, ok = false, rums = false;
  while (K.length && n < max && !ok && !rums) {
    const o = K[K.length - 1], P = o[0] === 'h' ? haupt : b; if (o[1] >= P.length) { K.pop(); continue; } const i = o[1]++, c = P[i]; if (o[1] >= P.length) K.pop(); n++;
    if (c === 'B') { if (b.length) K.push(['b', 0]); continue; }     if (c === 'l') r = (r + 3) % 4; else if (c === 'r') r = (r + 1) % 4; else { const X = x + DX[r], Y = y + DY[r]; if (f[Y] && f[Y][X] && f[Y][X] !== '#') { x = X; y = Y; } else rums = true; }
    L.push([x, y, r, rums, o[0], i]); ok = x === Z[0] && y === Z[1];
  }
  return { ok, wert: haupt.length + (haupt.includes('B') ? b.length : 0), L, grund: ok ? '' : rums ? 'rums' : n >= max ? 'lang' : 'ziel' };
}
