/* Werkstatt, fourth round – pure rules of five more challenges (ES module, no DOM, tested in Node).
   A check returns { ok, wert (score, smaller is better), grund, … }. Model values are rounded. */
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, PI = Math.PI;

/* ---------- 16 mobile: figures (g, radius cm) at places p0…, rods with arms l, r (cm); level 1: rods weigh 0.5 g per cm ---------- */
export const MOBILE = {
  fig: [[{ m: 12, r: 3 }, { m: 18, r: 3.5 }, { m: 30, r: 4 }, { m: 48, r: 5 }], [{ m: 10, r: 3 }, { m: 16, r: 3.5 }, { m: 24, r: 4 }, { m: 40, r: 4.5 }, { m: 60, r: 5 }]],
  /* rods from top to bottom: [left, right], number = place, 'S2' = rod 2 */
  stab: [[[0, 'S1'], [1, 'S2'], [2, 3]], [['S1', 'S2'], [0, 1], [2, 'S3'], [3, 4]]], stange: [0, 0.5], luft: 1, tol: 0.02
};
/** grund: '' | 'schief' (rod st hangs askew, seite = heavier side) | 'stoss' (parts at rod st touch when turning) */
export function pruefeMobile(d, lv = 0) {
  const M = MOBILE, F = M.fig[lv], st = M.stab[lv], w = M.stange[lv], S = [];
  const teil = x => { if (typeof x === 'number') { const f = F[d['p' + x]]; return { m: f.m, r: f.r }; } const i = +x[1], l = d['l' + i], r = d['r' + i], a = teil(st[i][0]), b = teil(st[i][1]), L = a.m * l + w * l * l / 2, R = b.m * r + w * r * r / 2, aus = (R - L) / Math.max(L, R), rad = Math.max(l + a.r, r + b.r), m = a.m + b.m + w * (l + r); S[i] = { L, R, aus, m, ma: a.m, mb: b.m, rad, frei: l + r - a.r - b.r, l, r }; return { m, r: rad }; };
  const g = teil('S0'); let i = -1, grund = ''; for (let j = S.length - 1; j >= 0 && !grund; j--) if (Math.abs(S[j].aus) > M.tol) { grund = 'schief'; i = j; } for (let j = S.length - 1; j >= 0 && !grund; j--) if (S[j].frei < M.luft - 1e-9) { grund = 'stoss'; i = j; }
  return { ok: !grund, wert: r1(2 * g.r), grund, nr: i, S, m: g.m };
}

/* ---------- 17 garden lamps: six lamps every 5 m on a two-wire cable, cross-section a0…a5 (mm², index), level 1: supply at place q, unequal lamps ---------- */
export const GARTEN = { A: [0.75, 1, 1.5, 2.5, 4, 6, 10, 16], U: 12, P: [[20, 20, 20, 20, 20, 20], [10, 10, 50, 10, 10, 50]], weg: 5, rho: 0.0178, dichte: 8.96, hell: [0.8, 0.8], dicht: 8 };
/** voltages of all lamps. Places 1…6 = lamps, level 0: supply at place 0, level 1: at place q (1…6); section i joins place i and i + 1 (level 1: a0 unused) */
export function pruefeGarten(d, lv = 0) {
  const G = GARTEN, R = G.P[lv].map(p => G.U * G.U / p), q = lv ? d.q : 0, a = [0, 1, 2, 3, 4, 5].map(i => G.A[d['a' + i]]), W = a.map(x => 2 * G.weg * G.rho / x), U = Array(7).fill(G.U), I = Array(6).fill(0);
  const zweig = (von, dir) => { // solve the ladder outwards from place von: resistance seen behind every section
    const ks = []; for (let k = von + dir; k >= 1 && k <= 6; k += dir) ks.push(k); let Z = Infinity; const ein = []; for (let j = ks.length - 1; j >= 0; j--) { const k = ks[j], sec = dir > 0 ? k - 1 : k; const p = 1 / (1 / R[k - 1] + 1 / Z); Z = W[sec] + p; ein[j] = { k, sec, p, Z }; } let u = G.U; ein.forEach(({ k, sec, p, Z }) => { I[sec] = u / Z; u = u * p / Z; U[k] = u; }); };
  if (q > 0) zweig(q, -1); zweig(q, 1);
  const hell = U.slice(1).map(u => (u / G.U) ** 3.4), von = lv ? 1 : 0, dun = hell.indexOf(Math.min(...hell)) + 1, j = a.map((x, i) => (i >= von ? I[i] / x : 0)), heiss = j.findIndex(x => x > G.dicht), g = a.reduce((s, x, i) => s + (i >= von ? x * 2 * G.weg * G.dichte : 0), 0), min = Math.min(...hell);
  const grund = heiss >= 0 ? 'heiss' : min < G.hell[lv] ? 'dunkel' : ''; return { ok: !grund, wert: Math.round(g), grund, U: U.slice(1), hell, I, dun, heiss, min, verlust: I.reduce((s, x, i) => s + x * x * W[i], 0), von };
}

/* ---------- 18 insulated bottle for 0.5 l: inner diameter d cm; level 0: foam s (side), b (lid and bottom) cm;
   level 1: steel vacuum flask: neck width n, neck length h (cm), gap g mm, vacuum v (index), mirror m (0–2) ---------- */
export const KANNE = { V: 500, T0: 95, Tu: 20, ziel: 60, std: [6, 12], k: 0.035, aussen: 8, C: 2093, druck: [1e5, 100, 1, 0.1], pv: [0, 4, 8, 14], eps: [0.3, 0.05], pm: 3, budget: 24 };
/** heat flow per kelvin (W/K) by way: seite, enden / hals, strahl, gas. grund: '' | 'teuer' | 'kalt' */
export function pruefeKanne(d, lv = 0) {
  const K = KANNE, r = d.d / 200; let H, W, vol, hoch, breit, preis = 0;
  if (lv === 0) {
    H = K.V * 1e-6 / (PI * r * r); const s = d.s / 100, b = d.b / 100, ra = r + s, seite = 2 * PI * H / (Math.log(ra / r) / K.k + 1 / (K.aussen * ra)), rm = r + s / 2, enden = 2 * PI * rm * rm / (b / K.k + 1 / K.aussen); W = { seite, enden }; hoch = H + 2 * b; breit = 2 * ra; vol = PI * ra * ra * hoch;
  } else {
    const n = d.n / 200, h = d.h / 100, g = d.g / 1000, wand = 0.001; H = K.V * 1e-6 / (PI * r * r); const A = 2 * PI * r * H + 2 * PI * r * r + 2 * PI * n * h, Tm = 325, e = [0, 1].map(i => K.eps[i < d.m ? 1 : 0]), eps = 1 / (1 / e[0] + 1 / e[1] - 1), p = K.druck[d.v];
    W = { strahl: A * 4 * 5.67e-8 * Tm ** 3 * eps, gas: A / (g / 0.027 + 1 / (1.2 * p)), hals: 15 * 2 * PI * n * 0.00025 / h + 0.035 * PI * n * n / h }; const ra = r + g + wand; hoch = H + h + g + wand; breit = 2 * ra; vol = PI * ra * ra * hoch; preis = 5 + K.pv[d.v] + K.pm * d.m + 20 * A;   // model price in €
  }
  const G = Object.values(W).reduce((a, b) => a + b, 0), T = t => K.Tu + (K.T0 - K.Tu) * Math.exp(-G * t * 3600 / K.C), ende = T(K.std[lv]); const grund = lv && preis > K.budget ? 'teuer' : ende < K.ziel ? 'kalt' : '';
  return { ok: !grund, wert: Math.round(vol * 1e6), grund, W, G, T, ende, H: H * 100, hoch: hoch * 100, breit: breit * 100, preis };
}

/* ---------- 19 Mars lander 900 kg: parachute D m, opens at h km (only below 400 m/s, about twice the speed of sound there); rockets from r m, thrust F kN. Level 1: high plain, density uncertain ±15 % ---------- */
export const MARS = { m: 900, g: 3.71, schild: 12, start: [{ h: 18, v: 600, boden: 0 }, { h: 18, v: 600, boden: 2 }], rho0: 0.02, H: 11, auf: 400, vmax: 2, ve: 2150, dichte: [[1], [0.85, 1.15]] };
const fall = (d, lv, f) => {
  const M = MARS, S = PI * d.D * d.D / 4 * 0.6, s = M.start[lv], bo = s.boden; let h = (s.h - bo) * 1000, v = s.v, t = 0, vo = 0, qo = 0, auf = -1; const dt = 0.02, weg = [[0, h, v]], rho = h => M.rho0 * f * Math.exp(-(h / 1000 + bo) / M.H);
  while (h > d.r && t < 600) { const q = 0.5 * rho(h) * v * v; let A = M.schild; if (h <= d.h * 1000) { if (auf < 0) { auf = t; qo = q; vo = v; } A += S * Math.min(1, (t - auf) / 1); } v += (M.g - q * A / M.m) * dt; h -= v * dt; t += dt; if (weg.length < t / 0.4) weg.push([t, h, v]); }
  const a = v * v / (2 * d.r), n = a + M.g, tb = v / a, F = M.m * n / 1000; return { weg, v, vo, qo, auf, F, tb, t, dv: n * tb };
};
/** constant braking from height r to rest at the ground. grund: '' | 'spaet' (opens below the rocket height) | 'riss' | 'hart' (thrust too small; v = speed left at the ground) */
export function pruefeMars(d, lv = 0) {
  const M = MARS, L = M.dichte[lv].map(f => fall(d, lv, f)), vo = Math.max(...L.map(x => x.vo)), F = Math.max(...L.map(x => x.F)), x = L.find(y => y.F === F), S = PI * d.D * d.D / 4, q = Math.max(...L.map(y => y.qo)); const schirm = 0.06 * S * (1 + q / 250), motor = 7 * d.F, sprit = (M.m + schirm) * (1 - Math.exp(-Math.max(...L.map(y => y.dv)) / M.ve)) * 1.15;
  const grund = d.h * 1000 <= d.r + 50 ? 'spaet' : vo > M.auf ? 'riss' : F > d.F ? 'hart' : '', rest = grund === 'hart' ? Math.sqrt(Math.max(0, x.v * x.v - 2 * (d.F * 1000 / M.m - M.g) * d.r)) : 0;
  return { ok: !grund, wert: r1(schirm + motor + sprit), grund, vo, F, v: x.v, rest, schirm, motor, sprit, lauf: x, h0: (M.start[lv].h - M.start[lv].boden) * 1000 };
}

/* ---------- 20 water clock. Level 0: water runs out of a vessel, radius r0…r4 (cm) at heights 4, 9, 14, 19, 24 cm, hole o mm, marks evenly spaced for 30 min.
   Level 1: round tanks A → B → measuring glass; radius a, b (cm), filling ha, hb (cm), holes oa, ob (mm), 60 min ---------- */
export const TROPF = { h: [4, 9, 14, 19, 24], min: [30, 60], mu: 0.6, grenze: 300, glas: 20 };
const aus = (o, h) => (h <= 0 ? 0 : TROPF.mu * PI * (o / 20) ** 2 * Math.sqrt(2 * 981 * h));   // cm³ per second
/** kurve: [[time s, error s]], grund: '' | 'leer' | 'falsch' (error above 5 min); wert = largest error in s */
export function pruefeTropf(d, lv = 0) {
  const T = TROPF, E = T.min[lv] * 60, K = []; let max = 0, wo = 0, grund = ''; const neu = (t, f) => { K.push([t, f]); if (Math.abs(f) > Math.abs(max)) { max = f; wo = t; } };
  if (lv === 0) {
    const R = [0, 1, 2, 3, 4].map(i => d['r' + i]), rad = h => { const i = Math.min(3, Math.floor((h - 4) / 5)), u = (h - T.h[i]) / 5; return R[i] + (R[i + 1] - R[i]) * u; }; let t = 0; const dh = 0.05; for (let i = 0; i < 400; i++) { const h = 24 - (i + 0.5) * dh; t += PI * rad(h) ** 2 * dh / aus(d.o, h); if (i % 10 === 9) neu(t, t - E * (i + 1) / 400); } let V = 0; for (let h = 4; h < 24; h += 0.1) V += PI * rad(h + 0.05) ** 2 * 0.1; if (Math.abs(max) > T.grenze) grund = 'falsch'; return { ok: !grund, wert: Math.max(1, Math.round(Math.abs(max))), grund, max, wo, K, dauer: t, V, rad };
  }
  let a = d.ha, b = d.hb, V = 0, leer = -1; const Aa = PI * d.a ** 2, Ab = PI * d.b ** 2, dt = 2, P = [[0, 0]], H = [[a, b]]; for (let t = 0; t < E; t += dt) { const qa = Math.min(aus(d.oa, a) * dt, Aa * a), qb = Math.min(aus(d.ob, b) * dt, Ab * b + qa); a -= qa / Aa; b += (qa - qb) / Ab; V += qb; P.push([t + dt, V]); H.push([a, b]); if (b < 0.3 && leer < 0) leer = t; if (b > 30) { grund = 'ueber'; leer = t; break; } }
  if (!grund && leer >= 0) grund = 'leer'; P.forEach(([t, v], i) => { if (i % 30 === 0) neu(t, v / V * E - t); }); const Vn = Aa * d.ha + Ab * d.hb; if (!grund && V < 2000) grund = 'wenig'; if (!grund && Vn > 8000) grund = 'viel'; if (!grund && Math.abs(max) > T.grenze) grund = 'falsch';
  return { ok: !grund, wert: Math.max(1, Math.round(Math.abs(max))), grund, max, wo, K, V, Vn, H, leer, dauer: E };
}
