/* Werkstatt, third round – pure rules of five more challenges (ES module, no DOM, tested in Node).
   A check returns { ok, wert (score, smaller is better), grund, … }. Model values are rounded. */
const G = 9.81, RAD = Math.PI / 180, r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, klemm = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- 11 trebuchet: counterweight M kg fixed on the short arm l, long arm L, sling S (m), hook angle e ° (sling against beam at release) ---------- */
export const BLIDE = { h: 4, stein: 20, k: 0.0136, ziel: 150, mauer: { x: 90, h: 35 }, hof: [110, 130] };
/** mass of the beam in kg per metre: it must carry the counterweight */
export const balken = d => 6 + 0.012 * d.M * d.l;
/** motion of beam (a from hanging straight down) and sling (b likewise); stone slides on the ground until the sling lifts it.
    → { weg: [{ t, a, b }], x, y, vx, vy at release } or { fehl } */
export function schwung(d) {
  const { h, stein: m } = BLIDE, { M, L, l, S } = d, la = balken(d), I = M * l * l + la * (L ** 3 + l ** 3) / 3, D = M * G * l + la * G * (l * l - L * L) / 2, a0 = Math.acos(Math.min(1, h / L)), weg = [{ t: 0, a: a0, b: Math.PI / 2 }];
  if (D <= 0) return { fehl: 'schwach', weg }; let a = a0 + 0.002, t = 0, v0 = 0, av = 0, b = Math.PI / 2, bv = 0, boden = true;
  for (let i = 0; i < 2000 && boden; i++) {                                                 // on the ground: one degree of freedom, energy
    const Y = h - L * Math.cos(a); if (Y >= S * 0.999) { boden = false; break; } b = Math.acos(Y / S); const q = -L * (Math.cos(a) + Math.sin(a) / Math.tan(b)), w = Math.sqrt(2 * D * (Math.cos(a0) - Math.cos(a)) / (I + m * q * q)), v = q * w, dt = 0.004 / Math.max(0.05, w + av) * 1;
    const F = i ? -m * (v - v0) / dt / Math.sin(b) : 0; t += dt; av = w; v0 = v; bv = -L * Math.sin(a) * w / (S * Math.sin(b)); if (i % 5 === 0) weg.push({ t, a, b }); if (F * Math.cos(b) >= m * G) boden = false; else a += 0.002; if (a > 3) return { fehl: 'schleift', weg };
  }
  const acc = (a, b, av, bv) => { const c = Math.cos(a + b), s = Math.sin(a + b), A = I + m * L * L, B = -m * L * S * c, C = m * S * S, p = (D - m * G * L) * Math.sin(a) - m * L * S * s * bv * bv, q = -m * G * S * Math.sin(b) - m * L * S * s * av * av, n = A * C - B * B; return [(p * C - B * q) / n, (A * q - B * p) / n]; };
  const dt = 0.001; for (let i = 0; i < 6000; i++) {
    if (a + b <= d.e * RAD) { const x = -L * Math.sin(a) + S * Math.sin(b), y = h - L * Math.cos(a) - S * Math.cos(b); weg.push({ t, a, b }); return { weg, x, y, vx: -L * Math.cos(a) * av + S * Math.cos(b) * bv, vy: L * Math.sin(a) * av + S * Math.sin(b) * bv, a, b, t }; }
    const [p1, q1] = acc(a, b, av, bv), am = a + av * dt / 2, bm = b + bv * dt / 2, [p2, q2] = acc(am, bm, av + p1 * dt / 2, bv + q1 * dt / 2); a += (av + p1 * dt / 2) * dt; b += (bv + q1 * dt / 2) * dt; av += p2 * dt; bv += q2 * dt; t += dt; if (i % 12 === 0) weg.push({ t, a, b });
    if (h - L * Math.cos(a) - S * Math.cos(b) < -0.05) return { fehl: 'schleift', weg }; if (av < 0 && a < 2) return { fehl: 'schwach', weg };
  }
  return { fehl: 'schwach', weg };
}
/** grund: '' | 'schwach' (never lets go) | 'schleift' (stone hits the ground) | 'hinten' | 'kurz' | 'mauer' | 'weit' */
export function pruefeBlide(d, lv = 0) {
  const s = schwung(d), B = BLIDE; let grund = s.fehl || '', X = 0, hm = null; const flug = [];
  if (!grund) { let { x, y, vx, vy } = s, t = 0; const dt = 0.01; flug.push([x, y]); while (y > 0 && t < 30) { const v = Math.hypot(vx, vy), k = B.k * v / B.stein, x0 = x, y0 = y; vx -= k * vx * dt; vy -= (G + k * vy) * dt; x += vx * dt; y += vy * dt; t += dt; if (x0 < B.mauer.x && x >= B.mauer.x) hm = y0 + (y - y0) * (B.mauer.x - x0) / (x - x0); flug.push([x, y]); } X = x; if (vx <= 0 || X < 0) grund = 'hinten'; }
  if (!grund) { if (lv === 0) grund = X < B.ziel ? 'kurz' : ''; else grund = hm === null ? 'kurz' : hm < B.mauer.h ? 'mauer' : X < B.hof[0] ? 'kurz' : X > B.hof[1] ? 'weit' : ''; }
  return { ok: !grund, wert: Math.round(d.M + balken(d) * (d.L + d.l)), grund, X, hm, flug, s, tempo: s.fehl ? 0 : Math.hypot(s.vx, s.vy), winkel: s.fehl ? 0 : Math.atan2(s.vy, s.vx) / RAD };
}

/* ---------- 12 wind turbine: rotor radius r, hub height h (m), generator p MW, blades n, tip speed ratio u ---------- */
export const WIND = { ort: [{ v: 8.5, a: 0.12, max: 0, soll: 10 }, { v: 6.2, a: 0.28, max: 180, soll: 9 }], spitze: 80, rho: 1.2, stunden: 8760 };
/** power coefficient of a rotor with n blades (Wilson's fit), lift : drag = 55 */
export const cp = (u, n) => u < 1 ? 0 : Math.max(0, 16 / 27 * u / (u + (1.32 + ((u - 8) / 20) ** 2) / n ** (2 / 3)) - 0.57 * u * u / (55 * (u + 1 / (2 * n))));
export function leistung(v, d) { if (v < 3 || v > 25) return 0; const u = Math.min(d.u, WIND.spitze / v); return Math.min(d.p, 0.92 * cp(u, d.n) * 0.5 * WIND.rho * Math.PI * d.r * d.r * v ** 3 / 1e6); }
/** grund: '' | 'boden' (blades too near the ground) | 'hoch' | 'wenig' */
export function pruefeWind(d, lv = 0) {
  const o = WIND.ort[lv], vm = o.v * (d.h / 100) ** o.a, c = vm / 0.8862; let E = 0; const Pv = []; for (let v = 0.25; v < 30; v += 0.5) { const f = 2 * v / c / c * Math.exp(-((v / c) ** 2)) * 0.5, P = leistung(v, d); E += P * f * WIND.stunden; Pv.push([v, P, f]); } E /= 1000;   // GWh
  const x = d.r / 50, preis = { rotor: 0.9 * x ** 2.7 * [0, 0.78, 0.82, 1, 1.2, 1.4][d.n] * (0.88 + 0.8 / d.u), turm: 0.95 * x * x * (d.h / 100) ** 1.4, gen: 0.42 * d.p, rest: 0.7 + 0.25 * x * x }, geld = Object.values(preis).reduce((a, b) => a + b, 0), wert = r2(geld * 0.09 / Math.max(0.01, E) * 100 + 1);
  const grund = d.h - d.r < 20 ? 'boden' : o.max && d.h + d.r > o.max ? 'hoch' : E < o.soll ? 'wenig' : ''; return { ok: !grund, wert, grund, E, vm, Pv, preis, geld, cp: cp(d.u, d.n), voll: E * 1000 / d.p };
}

/* ---------- 13 telescope: opening D mm, focal length f cm, eyepiece o mm; level 0 one lens, level 1 hollow mirror (sphere) ---------- */
export const ROHR = { ziel: [8, 1.4], auge: 240, abbe: 59, pupille: [0.6, 7], fang: 0.3 };
/** blur in arc seconds. grund: '' | 'unscharf' | 'klein' (magnification too low for the eye) | 'dunkel' | 'fang' (small mirror covers too much) */
export function pruefeRohr(d, lv = 0) {
  const R = ROHR, as = 206265, D = d.D, f = d.f * 10, beug = 138 / D, fehler = (lv === 0 ? D / f / R.abbe / 7 : (D / f) ** 3 / 128) * as, blur = Math.hypot(beug, fehler), M = f / d.o, pup = D / M, fang = lv === 1 ? (D / 2 + 80) / f   : 0;
  const grund = blur > R.ziel[lv] ? 'unscharf' : fang > R.fang ? 'fang' : pup < R.pupille[0] ? 'dunkel' : M * R.ziel[lv] < R.auge ? 'klein' : '';
  return { ok: !grund, wert: Math.round(lv === 0 ? d.f + d.o / 10 : d.f), grund, beug, fehler, blur, M, pup, fang, mehr: beug > fehler ? 'beug' : 'fehler' };
}

/* ---------- 14 water channel through a landscape of 10 x 6 km: side position y at five places, spring 100 m, town 92 m high ---------- */
export const RINNE = { von: [0, -0.5, 100], nach: [10, 0.5, 92], xs: [1.7, 3.4, 5, 6.6, 8.3], breit: 3, bmax: [90, 30], wald: [3.4, -2.4, 1.3] };
/** height of the ground in m */
export function boden(x, y) {
  const g = (u, m, s) => Math.exp(-(((u - m) / s) ** 2)), tal = 3.4 + 0.25 * y, tief = 38 + 13 * y, berg = 6.9 - 0.15 * y;
  return 97 - 0.6 * x - klemm(tief, 6, 90) * g(x, tal, 0.55 + 0.1 * (y + 3) / 2) + (30 - 26 * g(y, 1.7, 0.9)) * g(x, berg, 0.75) - 14 * g(x, 8.8, 0.5) * g(y, -0.6, 1.1) + 9 * g(x, 1.4, 0.6) * g(y, -1.6, 0.8);
}
/** cost of 1 km with the water d m above the ground (bridge, wall) or below it (ditch, tunnel) */
export const kmPreis = d => (d >= 0 ? 1 + 0.12 * d + 0.012 * d * d : d > -5 ? 1 + 0.16 * -d : 6);
export function pruefeRinne(d, lv = 0) {
  const R = RINNE, ys = [R.von[1], d.a, d.b, d.c, d.d, d.e, R.nach[1]], X = [0, ...R.xs, 10], P = []; let s = 0; for (let i = 0; i < X.length - 1; i++) { const n = Math.round((X[i + 1] - X[i]) / 0.05), dx = (X[i + 1] - X[i]) / n, dy = (ys[i + 1] - ys[i]) / n; for (let j = 0; j < n; j++) { P.push([X[i] + dx * j, ys[i] + dy * j, s]); s += Math.hypot(dx, dy); } } P.push([10, ys[6], s]);
  let geld = 0, hoch = 0, wo = 0, tunnel = 0, br = 0; const Z = P.map(([x, y, q]) => R.von[2] - (R.von[2] - R.nach[2]) * q / s), H = P.map(([x, y]) => boden(x, y)); P.forEach((p, i) => { if (!i) return; const l = p[2] - P[i - 1][2], h = (Z[i] + Z[i - 1] - H[i] - H[i - 1]) / 2; geld += l * kmPreis(h); if (h > hoch) { hoch = h; wo = i; } if (h <= -5) tunnel += l; if (h > 2) br += l; });
  const [wx, wy, wr] = R.wald, grund = lv === 1 && P.some(([x, y]) => Math.hypot(x - wx, y - wy) < wr) ? 'wald' : hoch > R.bmax[lv] ? 'hoch' : ''; return { ok: !grund, wert: r1(geld), grund, P, Z, H, L: s, hoch, wo, tunnel, br, gef: (R.von[2] - R.nach[2]) / s };
}

/* ---------- 15 tower of six storeys in an earthquake: strength a, b, c (cm) of the frames of storeys 1–2, 3–4, 5–6; level 1 also a pendulum p t with period q s ---------- */
export const TURM = { m: 1e5, k50: 1.5e8, stahl: 0.55, grenze: 1.5, wind: 6e4, wmax: 0.4, pend: 0.25, dick: 46, dt: 0.004, dauer: 16, d0: 0.03 };
/** acceleration of the ground in m/s²: rock shakes fast, soft ground slowly */
export function erde(t, lv) { const W = lv === 0 ? [[2.6, 1.7, 0], [4.1, 1.5, 1], [1.7, 0.9, 2], [6.5, 1.1, 4]] : [[1.15, 0.5, 0], [1.3, 0.3, 1.4], [0.95, 0.2, 3], [2.6, 0.3, 2]], e = t < 2 ? t / 2 : t < 9 ? 1 : Math.exp(-(t - 9) / 2); return e * W.reduce((s, [f, a, p]) => s + a * Math.sin(2 * Math.PI * f * t + p), 0); }
const mem = new Map();
/** grund: '' | 'dick' | 'wind' (sways too much in the wind) | 'bruch' (a storey shifts too much); stock = storey 1–6 */
export function pruefeTurm(d, lv = 0) {
  const key = [d.a, d.b, d.c, lv ? d.p : 0, lv ? d.q : 0, lv].join(); if (mem.has(key)) return mem.get(key); const T = TURM, w = [d.a, d.a, d.b, d.b, d.c, d.c], k = w.map(x => T.k50 * (x / 50) ** 3), n = 6, pm = lv ? d.p * 1000 : 0, pk = pm * (2 * Math.PI / (d.q || 1)) ** 2, pc = 2 * 0.12 * Math.sqrt(pk * pm);
  // period of the first mode by inverse iteration
  let u = [1, 2, 3, 4, 5, 6], om = 1; for (let i = 0; i < 30; i++) { const F = u.map(x => x * T.m); let sum = F.reduce((a, b) => a + b, 0), x = 0; const v = []; for (let j = 0; j < n; j++) { x += sum / k[j]; v.push(x); sum -= F[j]; } om = Math.sqrt(u[5] / v[5]); const q = v[5]; u = v.map(z => z / q); }
  const bt = 2 * T.d0 / om, x = Array(7).fill(0), v = Array(7).fill(0), max = Array(6).fill(0), spur = []; let pmax = 0;
  for (let i = 0, t = 0; t < T.dauer; i++, t += T.dt) {
    const ag = erde(t, lv), f = []; for (let j = 0; j < n; j++) { const e = x[j] - (j ? x[j - 1] : 0), ev = v[j] - (j ? v[j - 1] : 0); f.push(k[j] * (e + bt * ev)); max[j] = Math.max(max[j], Math.abs(e)); } const fp = pm ? pk * (x[6] - x[5]) + pc * (v[6] - v[5]) : 0;
    for (let j = 0; j < n; j++) v[j] += T.dt * ((-f[j] + (j < 5 ? f[j + 1] : fp)) / T.m - ag); if (pm) v[6] += T.dt * (-fp / pm - ag); else v[6] = v[5]; for (let j = 0; j < 7; j++) x[j] += T.dt * v[j]; pmax = Math.max(pmax, Math.abs(x[6] - x[5])); if (i % 5 === 0) spur.push([...x]);
  }
  const cm = max.map(q => q * 100), stock = cm.indexOf(Math.max(...cm)) + 1, wcm = k.map((q, j) => T.wind * (6 - j) / q * 100), grund = lv && Math.max(d.a, d.b, d.c) > T.dick ? 'dick' : Math.max(...wcm) > T.wmax ? 'wind' : cm[stock - 1] > T.grenze ? 'bruch' : '', R = { ok: !grund, wert: r1(w.reduce((a, b) => a + b, 0) * T.stahl + (lv ? d.p * T.pend : 0)), grund, cm, wcm, stock, spur, per: 2 * Math.PI / om, pmax }; if (mem.size > 400) mem.clear(); mem.set(key, R); return R;
}
