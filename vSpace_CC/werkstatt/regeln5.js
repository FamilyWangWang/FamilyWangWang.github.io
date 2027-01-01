/* Werkstatt, fifth round – pure rules of five more challenges (ES module, no DOM, tested in Node).
   A check returns { ok, wert (score, smaller is better), grund, … }. Model values are rounded. */
const r1 = x => Math.round(x * 10) / 10, G = 9.81, PI = Math.PI;

/* ---------- 21 tower crane: load 6 t at 30 m. counterweight g t at c m, base width b m, base ballast z t, lattice height j m of both arms, mast width w m ---------- */
export const KRAN = { H: 40, L: 30, last: [6, 6], sicher: 1.4, c: [20, 9], b: [12, 4.5], wind: [0, 0.8], sig: 12 };
/** masses in t, moments in t·m. Arms and mast are made just strong enough by the computer. grund: '' | 'vorn' | 'hinten' | 'platz' (base too wide) | 'schmal' (base narrower than the mast) | 'haus' (rear arm too long) */
export function pruefeKran(d, lv = 0) {
  const K = KRAN, last = K.last[lv];
  /* lattice arm of length L with tip load P (t): chords from the bending moment at the root, bracing grows with the height */
  const arm = (L, P) => { let m = 1; for (let i = 0; i < 40; i++) { const M = P * L * 1.2 + m * L / 2; m = L * (2 * M / d.j * 10 / K.sig * 7.85e-4 * 0.6 + 0.08 + 0.04 * d.j * d.j); } return m; };
  const mv = arm(K.L, last), mh = arm(d.c, d.g), Mv = last * K.L, Ma = mv * K.L / 2, Mh = d.g * d.c + mh * d.c / 2, wm = K.wind[lv] * K.H / G * ((0.6 + 0.4 * d.w) * K.H / 2 + 6 * d.j);
  const voll = Mv * 1 + Ma - Mh, leerM = Mh - Ma, Mm = Math.max(Math.abs(Mv + Ma - Mh) + wm, Math.abs(leerM) + wm), N = last + mv + mh + d.g + 3;
  const mast = K.H * (4 * (Mm / (2 * d.w) + N / 4) * 10 / K.sig * 7.85e-4 + 0.08 + 0.08 * d.w * d.w), fuss = d.b * d.b * 0.06 + d.b * 0.35, W = mv + mh + d.g + 3 + mast + fuss + d.z;
  const halt = W * d.b / 2, kv = K.sicher * Mv + Ma - Mh + wm, kh = Mh - Ma + wm, sv = (halt + last * d.b / 2) / Math.max(1, kv), sh = halt / Math.max(1, kh * 1.1);
  const grund = d.b > K.b[lv] ? 'platz' : d.b < d.w + 0.5 ? 'schmal' : d.c > K.c[lv] ? 'haus' : sh < 1 ? 'hinten' : sv < 1 ? 'vorn' : '';
  return { ok: !grund, wert: r1(W), grund, mv, mh, mast, fuss, W, sv: kv <= 0 ? 9 : sv, sh: kh <= 0 ? 9 : sh, Mv: Mv + Ma, Mh, Mm, wm, voll, leerM };
}

/* ---------- 22 hill car 1.2 kg: gear ratios i1 ≥ i2 (≥ i3), wheel diameter D cm, battery at x (0 rear … 1 front); drives the rear wheels. Score: time to the top ---------- */
export const BERG = { m: 1.2, M0: 0.055, n0: 4000, eta: 0.85, mu: [0.9, 0.9], rad: 0.14, hs: 0.3, schalt: 0.15, ruhe: 0.8, cr: 0.03, cw: 0.02, bahn: [[[14, 0], [10, 12], [6, 35], [14, 5]], [[16, 0], [6, 30], [12, 8], [5, 55], [16, 3]]] };
/** x position of the centre of mass in front of the rear axle as a part of the wheelbase */
const schw = d => 0.25 + 0.5 * d.x;
/** pull of the wheels in N in gear ratio i at speed v (m/s), wheel radius r */
export const zugkraft = (i, v, r) => { const n = v / r * i * 60 / (2 * PI); return Math.max(-0.2, BERG.M0 * (1 - n / BERG.n0)) * i * BERG.eta / r; };
export function pruefeBerg(d, lv = 0) {
  const B = BERG, gg = lv ? [d.i1, d.i2, d.i3] : [d.i1, d.i2], r = d.D / 200, W = B.bahn[lv], h = 0.035 + r * 0.7, L = 0.18, s = schw(d);
  let t = 0, v = 0, x = 0, gang = gg.indexOf(Math.max(...gg)), wart = 0, ruhe = 0, seg = 0, rest = W[0][0]; const spur = [[0, 0, 0, gang]], dt = 0.01; let grund = '', slip = false, vmax = 0, steht = 0;
  const zug = (i, v) => zugkraft(i, v, r);
  for (let k = 0; k < 30000; k++) {
    const a = Math.atan(W[seg][1] / 100), ca = Math.cos(a), sa = Math.sin(a), frei = gg.map(i => zug(i, v)), best = frei.indexOf(Math.max(...frei)); ruhe -= dt; if (wart > 0) wart -= dt; else if (best !== gang && ruhe <= 0 && frei[best] > frei[gang] * 1.08 + 0.05) { gang = best; wart = B.schalt; ruhe = B.ruhe; }
    let F = wart > 0 ? 0 : zug(gg[gang], v); const mu = B.mu[lv], Fm = mu * B.m * G * (1 - s) * ca / Math.max(0.1, 1 - mu * h / L); slip = F > Fm; if (slip) F = Fm * 0.8; if (h / L * F > s * ca * B.m * G) { grund = 'kippt'; break; } const acc = (F - B.m * G * (sa + B.cr * ca * Math.min(1, v * 20)) - B.cw * v * v) / (B.m * 1.1); v = v + acc * dt; if (v < 0) { v = 0; steht += dt; } else if (v > 0.03) steht = 0; if (steht > 0.8) { grund = slip ? 'rutscht' : 'steht'; break; }
    x += v * dt; rest -= v * dt; t += dt; vmax = Math.max(vmax, v); if (k % 10 === 9) spur.push([t, x, v, gang, slip]); if (rest <= 0) { seg++; if (seg === W.length) break; rest += W[seg][0]; } if (t > 90) { grund = 'steht'; break; }
  }
  spur.push([t, x, v, gang, slip]); return { ok: !grund, wert: Math.round(t * 100) / 100, grund, steil: W[Math.min(seg, W.length - 1)][1], spur, x, v, vmax, t, ges: W.reduce((a, b) => a + b[0], 0), straf: 3 + W.reduce((a, b) => a + b[0], 0) - x };
}

/* ---------- 23 cargo ship: containers on 3 bays × 3 rows × 2 layers. place = bay * 6 + row * 2 + layer. Score: ballast water needed ---------- */
export const SCHIFF = {
  kisten: [[28, 26, 24, 20, 18, 16, 14, 12, 10, 8], [30, 28, 26, 24, 22, 20, 18, 16, 14, 12, 10, 8]], /* level 1: the first port gets these (index) */ erst: [[], [1, 3, 4, 8]],
  platz: 18, bay: [-22, 2, 24], reihe: [-6, 0, 6], lage: [3, 7.5], eigen: 620, ks: 2, seit: 7, lang: 28, km: [5.05, 4.95], kgE: 4.4, gm: 0.55, tank: 1
};
/** d.k[place] = container index or −1. → tonnes of ballast for heel, trim and stability. grund: '' | 'rest' (containers left) | 'luft' (nothing below) | 'oben' (first port's container is covered) */
export function pruefeSchiff(d, lv = 0) {
  const S = SCHIFF, K = S.kisten[lv], da = d.k, pos = p => [S.bay[Math.floor(p / 6)], S.reihe[Math.floor(p % 6 / 2)], S.lage[p % 2]]; let Mx = 0, My = 0, Mz = S.eigen * S.kgE, m = S.eigen, n = 0, grund = '', wo = -1;
  da.forEach((q, p) => { if (q < 0) return; const [x, y, z] = pos(p); n++; Mx += K[q] * x; My += K[q] * y; Mz += K[q] * z; m += K[q]; if (p % 2 === 1 && da[p - 1] < 0 && !grund) { grund = 'luft'; wo = q; } if (p % 2 === 1 && S.erst[lv].includes(da[p - 1]) && !S.erst[lv].includes(q) && !grund) { grund = 'oben'; wo = da[p - 1]; } });
  if (n < K.length) grund = 'rest'; const seite = Math.abs(My) / S.seit, trimm = Math.abs(Mx) / S.lang; let tief = 0; const KG = Mz / m; for (; tief < 400; tief++) { const M = m + seite + trimm + tief, kg = (Mz + (seite + trimm) * 2 + tief * S.tank) / M; if (S.km[lv] - kg >= S.gm) break; }
  return { ok: !grund, wert: r1(seite + trimm + tief), grund, wo, seite, trimm, tief, KG, gm: S.km[lv] - KG, Mx, My, m, n, offen: K.map((_, i) => i).filter(i => !da.includes(i)) };
}

/* ---------- 24 xylophone. Level 0: five bars, same thickness t mm, lengths l0…l4 mm. Level 1: one marimba bar 20 mm thick, length L mm, hollow depth a mm, hollow length w mm ---------- */
export const XYLO = { ton: [523.25, 587.33, 659.26, 783.99, 1046.5], name: ['c″', 'd″', 'e″', 'g″', 'c‴'], c: 4200, dick: 20, ziel: [261.63, 1046.5], viertel: 50 };
export const cent = (f, z) => 1200 * Math.log2(f / z);
/** first two bending frequencies of a free bar with thickness profile h(x): Rayleigh–Ritz with polynomials */
export function toene(L, h, n = 8) {
  const N = 200, K = [], M = []; const P = (k, x) => { let p0 = 1, p1 = x, d0 = 0, d1 = 1, e0 = 0, e1 = 0; if (k === 0) return [1, 0]; for (let i = 1; i < k; i++) { const p2 = ((2 * i + 1) * x * p1 - i * p0) / (i + 1), d2 = d0 + (2 * i + 1) * p1, e2 = e0 + (2 * i + 1) * d1; p0 = p1; p1 = p2; d0 = d1; d1 = d2; e0 = e1; e1 = e2; } return [p1, e1]; };
  const ord = []; for (let k = 0; k < n * 2; k += 1) ord.push(k); const res = [];
  for (const par of [0, 1]) { const o = ord.filter(k => k % 2 === par), m = o.length, A = Array.from({ length: m }, () => Array(m).fill(0)), B = Array.from({ length: m }, () => Array(m).fill(0)); for (let i = 0; i < N; i++) { const x = (i + 0.5) / N, hh = h(x * L / 2), q = o.map(k => P(k, x)); for (let a = 0; a < m; a++) for (let b = a; b < m; b++) { A[a][b] += q[a][1] * q[b][1] * hh ** 3 / N; B[a][b] += q[a][0] * q[b][0] * hh / N; } } for (let a = 0; a < m; a++) for (let b = 0; b < a; b++) { A[a][b] = A[b][a]; B[a][b] = B[b][a]; } res.push(eig(A, B)[1]); }
  const f = la => Math.sqrt(la / 12) * (2 / L) ** 2 / (2 * PI); return [f(res[0]), f(res[1])];   // times sqrt(E / rho) = sound speed in the bar
}
/** eigenvalues of A x = la B x, sorted (Cholesky + Jacobi) */
function eig(A, B) {
  const n = A.length, L = B.map(r => r.map(() => 0)); for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = B[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(s) : s / L[j][j]; }
  const loes = X => X.map((_, c) => { const y = Array(n); for (let i = 0; i < n; i++) { let s = X[i][c]; for (let k = 0; k < i; k++) s -= L[i][k] * y[k]; y[i] = s / L[i][i]; } return y; }), C = loes(loes(A)); for (let u = 0; u < 60; u++) { let off = 0; for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { off += C[p][q] ** 2; if (Math.abs(C[p][q]) < 1e-14) continue; const th = (C[q][q] - C[p][p]) / (2 * C[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c; for (let k = 0; k < n; k++) { const a = C[k][p], b = C[k][q]; C[k][p] = c * a - s * b; C[k][q] = s * a + c * b; } for (let k = 0; k < n; k++) { const a = C[p][k], b = C[q][k]; C[p][k] = c * a - s * b; C[q][k] = s * a + c * b; } } if (off < 1e-20) break; }
  return C.map((r, i) => r[i]).sort((a, b) => a - b);
}
const merk = new Map();
/** grund: '' | 'schief' (a tone is off by more than a quarter tone, i = bar / partial) | 'duenn' */
export function pruefeXylo(d, lv = 0) {
  const X = XYLO; let f, z; if (lv === 0) { f = [0, 1, 2, 3, 4].map(i => 1.0279 * d.t / 1000 / (d['l' + i] / 1000) ** 2 * X.c); z = X.ton; } else { const key = [d.L, d.a, d.w].join(); f = merk.get(key); if (!f) { const L = d.L / 1000, a = d.a / 1000, w = d.w / 2000, H = X.dick / 1000; f = toene(L, x => (x >= w ? H : H - a * (1 - (x / w) ** 2))).map(q => q * X.c); if (merk.size > 3000) merk.clear(); merk.set(key, f); } z = X.ziel; }
  const c = f.map((q, i) => cent(q, z[i])), i = c.map(Math.abs).indexOf(Math.max(...c.map(Math.abs))), grund = Math.abs(c[i]) > X.viertel ? 'schief' : ''; return { ok: !grund, wert: Math.max(0.1, r1(Math.abs(c[i]))), grund, f, z, c, i, holz: lv ? d.L : 0 };
}

/* ---------- 25 lifting magnet (pot magnet): core diameter D cm, turns n, wire d mm, coil height h cm. Level 1: heavier load with an air gap of 4 mm (rust, dents) ---------- */
export const MAGNET = { last: [1000, 1500], spalt: [1, 4], U: 24, Imax: [20, 40], heiss: [3500, 3500], sat: 1.7, rho: 0.0175, pack: 0.68 };
/** force in kg that can be held, twice the load is needed. grund: '' | 'batterie' | 'heiss' | 'schwach' */
export function pruefeMagnet(d, lv = 0) {
  const M = MAGNET, D = d.D / 100, A = PI * D * D / 4, h = d.h / 100, Aw = PI * d.d * d.d / 4, dicke = d.n * Aw / M.pack / 1e6 / h, aussen = D + 2 * dicke, l = PI * (D + dicke) * d.n, Rw = M.rho * l / Aw, I = M.U / Rw, P = M.U * I, AW = d.n * I, g = M.spalt[lv] / 1000, H = 4e-7 * PI * AW / (2 * g), B = H / Math.sqrt(1 + (H / M.sat) ** 2), kraft = B * B * A / (4e-7 * PI) / G;
  const Da = Math.sqrt(aussen * aussen + D * D), fl = PI * Da * (h + D / 4) + PI * Da * Da / 4, waerme = P / fl, kupfer = l * Aw * 1e-6 * 8960, platte = D / 4, eisen = 7870 * (A * h + PI / 4 * (Da * Da - aussen * aussen) * h + PI / 4 * Da * Da * platte);
  const grund = I > M.Imax[lv] ? 'batterie' : waerme > M.heiss[lv] ? 'heiss' : kraft < 2 * M.last[lv] ? 'schwach' : ''; return { ok: !grund, wert: r1(kupfer + eisen), grund, I, P, AW, B, kraft, waerme, kupfer, eisen, aussen: aussen * 100, Da: Da * 100, l, dicke: dicke * 100 };
}
/** ranges for the search program _deep/tmp/opt4.mjs */
export const SUCHE = lv => ({
  kran: () => [pruefeKran, { g: [0, 40, 0.5], c: [4, KRAN.c[lv], 0.5], b: [2, KRAN.b[lv], 0.25], z: [0, 120, 1], j: [0.5, 4, 0.1], w: [0.8, 4, 0.1] }],
  berg: () => [pruefeBerg, { i1: [2, 40, 0.5], i2: [2, 40, 0.5], ...(lv ? { i3: [2, 40, 0.5] } : {}), D: [4, 12, 0.5], x: [0, 1, 0.05] }],
  xylo: () => [pruefeXylo, lv ? { L: [250, 500, 1], a: [0, 18, 0.1], w: [50, 400, 2] } : { t: [10, 24, 1], ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ['l' + i, [150, 450, 1]])) }],
  magnet: () => [pruefeMagnet, { D: [4, 30, 0.5], n: [50, 3000, 10], d: [0.5, 5, 0.1], h: [2, 20, 0.5] }]
});
