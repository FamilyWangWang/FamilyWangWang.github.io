/* Werkstatt, second round – pure rules of five more challenges (ES module, no DOM, tested in Node).
   A check returns { ok, wert (score, smaller is better), grund, o: { formatted values for the messages }, … }. Model values are rounded. */
const G = 9.81, RAD = Math.PI / 180, r1 = x => Math.round(x * 10) / 10;

/* ---------- 6 roller coaster: drop of 60°, valley (radius Rv), loop of a lower (R1) and an upper (R2) arc, level 1 also a floating hill ---------- */
export const ACHT = { loop: 15, nMax: 5, nTop: 0.5, reib: 0.02, schweb: 1.5, minR2: 3, meter: 0.3, stuetz: 0.004 };
/** track: points [x, y, slope angle, curvature (+ = bends upwards)] after the crest, evenly 0.25 m apart */
export function strecke(d, lv = 0) {
  const P = [], ds = 0.25; let x = 0, y = d.H, a = -60 * RAD; const push = k => P.push([x, y, a, k]), gerade = L => { for (let s = 0; s < L; s += ds) { x += Math.cos(a) * ds; y += Math.sin(a) * ds; push(0); } }, bogen = (R, w) => { const n = Math.max(2, Math.round(R * Math.abs(w) / ds)), da = w / n, l = R * Math.abs(w) / n; for (let i = 0; i < n; i++) { x += Math.cos(a + da / 2) * l; y += Math.sin(a + da / 2) * l; a += da; push(Math.sign(w) / R); } };
  push(0); gerade(Math.max(0, (d.H - d.Rv * 0.5) / Math.sin(60 * RAD))); bogen(d.Rv, 60 * RAD); y = 0; gerade(4); const l0 = P.length; bogen(d.R1, Math.PI / 2); bogen(d.R2, Math.PI); bogen(d.R1, Math.PI / 2); const l1 = P.length; a = 0; y = 0; gerade(4); let h0 = P.length;
  if (lv === 1) {
    const f = p => { const t = Math.tan(p); return d.w * d.w * t * t / (2 * G) + d.Rv * (1 - Math.cos(p)) - d.hb; }; let lo = 0, hi = 75 * RAD; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } const psi = lo; bogen(d.Rv, psi);
    const X = d.w * d.w * Math.tan(psi) / G, xs = x + X, top = d.hb; h0 = P.length; const n = Math.max(4, Math.round(2 * X / ds)); for (let i = 1; i <= n; i++) { const u = -X + 2 * X * i / n; x = xs + u; y = top - G * u * u / (2 * d.w * d.w); const t = -G * u / (d.w * d.w); a = Math.atan(t); push(-(G / (d.w * d.w)) * Math.cos(a) ** 3); } bogen(d.Rv, psi); a = 0; y = 0;
  }
  gerade(8); return { P, l0, l1, h0 };
}
/** loads along the track; grund: '' | 'loop' (too low) | 'steckt' | 'faellt' (not pressed on at the top) | 'schwer' (more than 5 g) | 'wirft' | 'schwebt' */
export function pruefeAcht(d, lv = 0) {
  const S = strecke(d, lv), P = S.P, hoch = d.R1 + d.R2; let s = 0, grund = '', wo = 0, nMax = 0, schweb = 0, zeit = [0], stahl = d.H / Math.sin(35 * RAD) * ACHT.meter + d.H ** 3 / Math.tan(35 * RAD) / 3 * ACHT.stuetz, nTop = 9; const N = [0.5], v = [0.5];
  if (hoch < ACHT.loop) grund = 'loop'; let stop = false;
  for (let i = 1; i < P.length; i++) {
    const [x, y, a, k] = P[i], l = Math.hypot(x - P[i - 1][0], y - P[i - 1][1]); s += l; stahl += l * ACHT.meter + Math.abs(x - P[i - 1][0]) * Math.max(0, y) ** 2 * ACHT.stuetz; const q = 2 * G * (d.H - y - ACHT.reib * s) + 0.25; if (stop) continue;
    if (q < 0.2) { stop = true; if (!grund) { grund = 'steckt'; } wo = i; continue; } const w = Math.sqrt(q), n = q * k / G + Math.cos(a); v.push(w); N.push(n); zeit.push(zeit[i - 1] + 2 * l / (w + v[i - 1])); if (n > nMax) { nMax = n; }
    if (i > S.l0 && i <= S.l1 && Math.cos(a) < 0) { nTop = Math.min(nTop, n); if (n < ACHT.nTop && !grund) { grund = 'faellt'; wo = i; } } if (n > ACHT.nMax + 1e-6 && !grund) { grund = 'schwer'; wo = i; }
    if (lv === 1 && i > S.h0) { if (Math.abs(n) <= 0.15) schweb += zeit[i] - zeit[i - 1]; if (n < -0.5 && !grund) { grund = 'wirft'; wo = i; } }
  }
  if (!grund && lv === 1 && schweb < ACHT.schweb) grund = 'schwebt';
  return { ok: !grund, wert: r1(stahl), grund, wo, P, l0: S.l0, l1: S.l1, h0: S.h0, N, tempo: v, zeit, nMax, nTop, schweb, hoch };
}

/* ---------- 7 fairy lights: strings of LEDs with one resistor each on a 12 V battery ---------- */
export const E12 = [47, 56, 68, 82, 100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680, 820, 1000];
export const LICHT = { rot: 2, blau: 3, u: [11.5, 12, 12.5], i: [10, 20], ziel: [[12, 0], [8, 6]], max: 6 };
export const strom = (V, R, U = 12) => Math.max(0, (U - V) / R * 1000);
/** strings [{ r, b, w: index in E12 }]; empty strings do not count. grund: '' | 'zahl' | 'hell' | 'dunkel' */
export function pruefeLicht(st, lv = 0) {
  const da = st.map((s, i) => ({ ...s, i, V: s.r * LICHT.rot + s.b * LICHT.blau, R: E12[s.w] })).filter(s => s.r + s.b > 0), r = da.reduce((a, s) => a + s.r, 0), b = da.reduce((a, s) => a + s.b, 0), [zr, zb] = LICHT.ziel[lv]; let grund = '', wo = -1;
  da.forEach(s => { s.lo = strom(s.V, s.R, 11.5); s.I = strom(s.V, s.R); s.hi = strom(s.V, s.R, 12.5); s.f = s.hi > 20 + 1e-9 ? 'hell' : s.lo < 10 - 1e-9 ? 'dunkel' : ''; if (s.f && !grund) { grund = s.f; wo = s.i; } }); if (r !== zr || b !== zb) { grund = 'zahl'; wo = -1; }
  return { ok: !grund, wert: r1(da.reduce((a, s) => a + s.I, 0)), grund, strang: wo, da, rot: r, blau: b, zr, zb };
}

/* ---------- 8 glider of balsa wood: span b cm, chord c cm, angle of attack a °, tail area v % of the wing, nose weight g ---------- */
export const GLEIT = { arm: 0.55, rumpf: 0.018, nase: -0.22, rho: 1.2, nu: 1.5e-5, bMax: [150, 60], aMax: 9, fest: 1.2, stab: [0.05, 0.3] };
/** → height in m for 100 m of glide. grund: '' | 'kiste' (span too large) | 'abriss' | 'schwanz' (tail-heavy) | 'nase' (nose-heavy) | 'fluegel' */
export function pruefeGleiter(d, lv = 0) {
  const b = d.b / 100, c = d.c / 100, S = b * c, St = S * d.v / 100, AR = b / c, dick = 0.07 * c, mW = 140 * S * dick * 0.7 + 0.004, mT = 140 * St * 0.002 + 0.001, mN = d.g / 1000, m = mW + mT + mN + GLEIT.rumpf, W = m * G;
  const CL = 2 * Math.PI * d.a * RAD / (1 + 2 / AR), V = Math.sqrt(2 * W / (GLEIT.rho * S * Math.max(CL, 0.02))), Re = V * c / GLEIT.nu, Cf = 1.328 / Math.sqrt(Re), CD0 = 2 * Cf * 1.35 + 0.006 + 0.03 * CL * CL, CDi = CL * CL / (Math.PI * AR * 0.85), CD = CD0 + CDi + (St * 2 * 1.328 / Math.sqrt(V * 0.05 / GLEIT.nu) * 1.3 + 0.0009) / S;
  const l = GLEIT.arm, xs = (mW * 0.42 * c + mT * l + mN * GLEIT.nase + GLEIT.rumpf * 0.1) / m / c, xn = 0.25 + 0.55 * St * l / (S * c), rand = xn - xs, biege = 4 * W * b / 8 / (c * dick * dick / 9) / 1e6;
  const grund = d.b > GLEIT.bMax[lv] ? 'kiste' : d.a > GLEIT.aMax ? 'abriss' : biege > GLEIT.fest ? 'fluegel' : rand < GLEIT.stab[0] ? 'schwanz' : rand > GLEIT.stab[1] ? 'nase' : '';
  return { ok: !grund, wert: Math.round(CD / CL * 10000) / 100, grund, V, sink: V * CD / Math.hypot(CL, CD), m: m * 1000, CL, CD0: CD - CDi, CDi, rand, xs, xn, biege, zahl: CL / CD };
}

/* ---------- 9 gravity dam: crown k, base a to the valley side, u to the water side (m); 40 m of water, 42 m high, per metre of length ---------- */
export const DAMM = { H: 42, W: 40, beton: 23.5, wasser: 9.81, reib: 0.75, sicher: 1.4, drain: 45 };
/** x from the heel (water side). grund: '' | 'rutscht' | 'kippt' | 'riss' (tension at the heel) */
export function pruefeDamm(d, lv = 0) {
  const { H, W, beton: gb, wasser: gw } = DAMM, B = d.u + d.k + d.a, V = H * (d.k + (d.a + d.u) / 2), P = 0.5 * gw * W * W, uw = d.u * W / H;
  const T = [[0.5 * d.u * H * gb, d.u * 2 / 3], [d.k * H * gb, d.u + d.k / 2], [0.5 * d.a * H * gb, d.u + d.k + d.a / 3]], g = T.reduce((s, t) => s + t[0], 0), gx = T.reduce((s, t) => s + t[0] * t[1], 0) / g, wl = 0.5 * uw * W * gw, wx = uw / 3;
  const f = lv === 1 ? (d.dr ? 1 / 3 : 1) : 0, A = 0.5 * gw * W * B * f, ax = B / 3, N = g + wl - A, x = (g * gx + wl * wx - A * ax + P * W / 3) / N;       // resultant hits the base at x
  const halt = N * DAMM.reib / P, grund = N <= 0 || x > B ? 'kippt' : halt < DAMM.sicher ? 'rutscht' : x > B * 2 / 3 + 1e-9 ? 'riss' : '';   // with an empty lake the weight always meets the middle third in this shape
  return { ok: !grund, wert: Math.round(V + (lv === 1 && d.dr ? DAMM.drain : 0)), grund, B, x, gx, halt, P, g, wl, A, N, V };
}

/* ---------- 10 house: insulation in cm (wall, roof, floor), windows of 2 or 3 panes, south windows in m²; heat for one winter ---------- */
export const HAUS = { wand: 190, dach: 85, boden: 80, nord: 8, lam: 0.035, U0: { w: 1.4, d: 1.8, b: 1.0 }, U: { 2: 1.3, 3: 0.8 }, g: { 2: 0.62, 3: 0.5 }, eur: { w: 5, d: 2.5, b: 4, f2: 220, f3: 300 }, geld: [28000, 16000], grad: [82, 100], sonne: [330, 90], max: [9000, 17000] };
const uw = (U0, cm) => 1 / (1 / U0 + cm / 100 / HAUS.lam);
/** → { wert kWh, preis €, verlust: { w, d, b, f, l }, sonne }; grund: '' | 'geld' | 'kalt' */
export function pruefeHaus(d, lv = 0) {
  const h = HAUS, k = h.grad[lv], wand = h.wand - h.nord - d.s, F = h.nord + d.s, verlust = { w: uw(h.U0.w, d.w) * wand * k, d: uw(h.U0.d, d.d) * h.dach * k, b: uw(h.U0.b, d.b) * h.boden * k * 0.6, f: h.U[d.f] * F * k, l: 45 * k };
  const Q = Object.values(verlust).reduce((a, b) => a + b, 0), gew = d.s * h.g[d.f] * 0.75 * h.sonne[lv] + 2500, nutz = Q * (1 - Math.exp(-gew / Q)), preis = Math.round(d.w * h.eur.w * wand + d.d * h.eur.d * h.dach + d.b * h.eur.b * h.boden + h.eur['f' + d.f] * F), wert = Math.round((Q - nutz) / 10) * 10;
  return { ok: preis <= h.geld[lv] && wert <= h.max[lv], wert, preis, verlust, Q, nutz, grund: preis > h.geld[lv] ? 'geld' : wert > h.max[lv] ? 'kalt' : '', U: { w: uw(h.U0.w, d.w), d: uw(h.U0.d, d.d), b: uw(h.U0.b, d.b) } };
}
