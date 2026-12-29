/* Experimentieren – numbers for the sims of the field EX (pure ES module, no DOM, tested in Node).
   All "random" values come from fixed seeds, so every pupil sees the same measurements and the texts can name them. */
/** list of n normally distributed numbers (mean 0, spread 1) */
export function normal(seed, n) { let a = seed >>> 0; const r = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, o = []; while (o.length < n) { const u = Math.sqrt(-2 * Math.log(1 - r())), v = 2 * Math.PI * r(); o.push(u * Math.cos(v), u * Math.sin(v)); } return o.slice(0, n); }
export const mittel = a => a.reduce((s, x) => s + x, 0) / a.length;
/** straight line of best fit → { m, b } */
export function gerade(x, y) { const X = mittel(x), Y = mittel(y), q = x.reduce((s, v) => s + (v - X) ** 2, 0), m = x.reduce((s, v, i) => s + (v - X) * (y[i] - Y), 0) / q; return { m, b: Y - m * X }; }

/* EX-B01: a car starts at height h (cm) on a ramp and rolls out on the floor → way on the floor in cm; the mass does not matter */
export const ROLL = { holz: 0.1, teppich: 0.25 };
export const weite = (h, belag) => h / ROLL[belag];

/* EX-B02: gas in the balloon after 30 minutes in mL. Warm bath: 300 mL of damp air go from 20 °C to 40 °C and need 38 mL more, rounded 40 */
export const luft = warm => (warm ? 40 : 0);
export const gas = (hefe, zucker, warm) => luft(warm) + (hefe ? (zucker ? (warm ? 300 : 60) : warm ? 10 : 0) : 0);
/** height of plants in cm: two groups of n, planting number q; "fertiliser" is coloured water, so both groups follow the same rule */
export const pflanzen = (n, q) => { const z = normal(40 + q * 7 + n, 2 * n).map(v => Math.round((20 + 3 * v) * 10) / 10); return { ohne: z.slice(0, n), mit: z.slice(n) }; };

/* EX-B03: hits on a target in cm from the centre */
export const SCH = { klein: 1.2, gross: 5, versatz: [6, 4] };
export const treffer = (streu, versatz, n) => { const z = normal(streu === 'klein' ? 21 : 34, 2 * n), s = SCH[streu], v = versatz ? SCH.versatz : [0, 0]; return Array.from({ length: n }, (_, i) => [v[0] + s * z[2 * i], v[1] + s * z[2 * i + 1]]); };
/** what a scale shows (g) for the true mass m */
export const anzeige = (art, m) => (art === 'null' ? m + 12 : Math.round(m * 1.05));

/* EX-B04 */
export const BALL = [57, 60, 62];
export const TEE = { raum: 20, start: 80, tau: 30, zeiten: [0, 5, 10, 20, 30] };
export const tee = t => TEE.raum + (TEE.start - TEE.raum) * Math.exp(-t / TEE.tau);
export const lineal = t => tee(0) + (tee(5) - tee(0)) / 5 * t;

/* EX-B05: ten labs repeat "Miss, wie warm der Tee nach 20 Minuten ist". What the record does not say, every lab chooses for itself */
export const LAB = { menge: [250, 120, 100, 180, 220, 280, 150, 300, 200, 160], start: [68, 92, 62, 85, 80, 70, 75, 95, 88, 90], deckel: [0, 0, 0, 0, 0, 1, 0, 1, 1, 1], raum: [20, 23, 18, 19, 22, 20, 19, 24, 21, 21], fest: { menge: 200, start: 80, deckel: 0, raum: 20 } };
export const labore = s => LAB.menge.map((_, i) => { const w = k => (s[k] ? LAB.fest[k] : LAB[k][i]), tau = 30 * (w('menge') / 200) ** 0.7 * (w('deckel') ? 1.6 : 1); return Math.round(w('raum') + (w('start') - w('raum')) * Math.exp(-20 / tau)); });

/* EX-C01: metal plate 80 × 40 × 5 mm, 43.2 g; uncertainties as limits of error, relative ones are added */
export const PL = { a: 80, b: 40, c: 5, m: 43.2, grob: { a: 1, b: 1, c: 1, m: 1 }, fein: { a: 0.1, b: 0.1, c: 0.1, m: 0.1 } };
export const anteile = s => Object.fromEntries(['a', 'b', 'c', 'm'].map(k => [k, (s[k] ? PL.fein : PL.grob)[k] / PL[k] * 100]));
export const summe = s => Object.values(anteile(s)).reduce((x, y) => x + y, 0);
export const RHO = PL.m / (PL.a * PL.b * PL.c / 1000);
export const TIER = { hund: 12, katze: 4, hamster: 0.1 }, PERSON = 52.3;

/* EX-C02: x values, measured y values (true law with small deviations), unit factor */
const st = (seed, n, f) => normal(seed, n).map(v => 1 + f * Math.max(-1.6, Math.min(1.6, v)));
export const REIHE = {
  fall: { x: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6], y: null, f: t => 4.905 * t * t, seed: 5, r: 0.012, d: 3 },
  pendel: { x: [0.1, 0.25, 0.5, 0.75, 1, 1.5], y: null, f: l => 2.006 * Math.sqrt(l), seed: 12, r: 0.008, d: 2 },
  druck: { x: [10, 15, 20, 30, 40, 60], y: null, f: v => 2000 / v, seed: 31, r: 0.012, d: 0 }
};
for (const r of Object.values(REIHE)) { const s = st(r.seed, r.x.length, r.r); r.y = r.x.map((x, i) => Math.round(r.f(x) * s[i] * 10 ** r.d) / 10 ** r.d); }
/** x axis with exponent p: straight line and mean distance of the points from it in % of the largest value */
export function fit(teil, p) { const r = REIHE[teil], X = r.x.map(x => x ** p), g = gerade(X, r.y), abw = mittel(X.map((x, i) => Math.abs(r.y[i] - g.m * x - g.b))) / Math.max(...r.y) * 100; return { X, y: r.y, ...g, abw }; }

/* EX-C03: six measurements of a spring (0.5 N per cm) or a rubber band, reading uncertain by about 0.05 N; 20 repetitions */
export const PLAN = { eng: [4, 4.4, 4.8, 5.2, 5.6, 6], weit: [0, 2, 4, 6, 8, 10], enden: [0, 0, 0, 10, 10, 10] };
export const kraft = (art, x) => (art === 'feder' ? 0.5 * x : 2.5 * ((x / 10) ** 0.5 + (x / 10) ** 3));
export const lauf = (art, plan, i) => { const z = normal(900 + i, 6), x = PLAN[plan], y = x.map((v, j) => kraft(art, v) + 0.05 * z[j]); return { x, y, ...gerade(x, y) }; };
export const faecher = (art, plan) => Array.from({ length: 20 }, (_, i) => lauf(art, plan, i));
