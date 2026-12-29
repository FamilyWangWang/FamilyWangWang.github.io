/* Technik – numbers for TM-B07, TM-B08, TB-B04, TB-C05, TM-C08, TM-C09, TM-C10 (ES module, no DOM, tested in Node). */
const G2R = Math.PI / 180;

/* ---- excavator arm (TM-B07): boom 5 m, stick 2.5 m, bucket 1.2 m; hinge 1.5 m above the ground; angles in degrees ---- */
export const BAGGER = { boom: 5, stiel: 2.5, loeffel: 1.2, fuss: [0, 1.5], ziel: { grube: [5, -2], wagen: [6, 3.5] } };
/** a: boom above the horizontal; b: stick, bent down against the boom; c: bucket, bent against the stick → points [x, y] in m */
export function bagger(a, b, c) {
  const P = [BAGGER.fuss], w = [a, a - b, a - b - c], L = [BAGGER.boom, BAGGER.stiel, BAGGER.loeffel];
  w.forEach((g, i) => { const [x, y] = P[i]; P.push([x + L[i] * Math.cos(g * G2R), y + L[i] * Math.sin(g * G2R)]); }); return P;
}
export const trifft = (p, z) => Math.hypot(p[0] - z[0], p[1] - z[1]) <= 0.4;
/** one cylinder: 200 kN, hinge distance q (m), bucket 5 m from the hinge; stroke 10 cm */
export const zylinder = q => ({ kraft: 200 * q / 5, weg: 10 * 5 / q });

/* ---- sailing (TM-B08): speed in knots for 10 knots of wind; w = angle between bow and the direction the wind comes from ---- */
const POLAR = [[0, 0], [30, 0], [40, 3.4], [45, 4.8], [50, 5.1], [60, 5.8], [75, 6.3], [90, 6.5], [120, 6.2], [150, 5], [180, 4.2]];
export const fahrt = w => { for (let i = 1; i < POLAR.length; i++) if (w <= POLAR[i][0]) { const [a, x] = POLAR[i - 1], [b, y] = POLAR[i]; return x + (y - x) * (w - a) / (b - a); } return 4.2; };
export const hoehe = w => fahrt(w) * Math.cos(w * G2R);                              // progress against the wind
export const kreuzweg = (w, D = 1) => D / Math.cos(w * G2R);                         // nautical miles, whatever the number of turns
export const dauer = (w, D = 1) => 60 * D / hoehe(w);                               // minutes

/* ---- tunnel boring machine (TB-B04): ground pushes with 0.15 bar per metre of depth ---- */
export const TBM = { d: 10, ring: 2, teile: 7 };
export const erddruck = h => 0.15 * h;                                               // bar
/** 'sinkt' | 'gut' | 'hebt' */
export const boden = (h, p) => (p < erddruck(h) * 0.9 - 1e-9 ? 'sinkt' : p > erddruck(h) * 1.15 + 1e-9 ? 'hebt' : 'gut');

/* ---- dome (TB-C05): thin half sphere under its own weight; ph = angle from the top; stress in MPa, + = pull ---- */
export const KUPPEL = { a: 21.7, rho: 24 };
export const ringspannung = (ph, a = KUPPEL.a) => KUPPEL.rho * a * (1 / (1 + Math.cos(ph * G2R)) - Math.cos(ph * G2R)) / 1000;
export const bogenspannung = (ph, a = KUPPEL.a) => -KUPPEL.rho * a / (1 + Math.cos(ph * G2R)) / 1000;

/* ---- helicopter (TM-C08): blade tip 220 m/s; lift ∝ angle · v² ; 5° carry the machine (30 kN) ---- */
export const HELI = { spitze: 220, winkel: 5, gewicht: 30 };
export const auftrieb = w => HELI.gewicht * w / HELI.winkel;
/** blade angle at rotor position psi (0 = right side, 90 = front, seen from above, turning to the left) */
export const blatt = (psi, koll, kipp) => koll - kipp * Math.sin(psi * G2R);
export const seiten = kmh => { const v = kmh / 3.6; return { vor: HELI.spitze + v, zurueck: HELI.spitze - v, verh: ((HELI.spitze + v) / (HELI.spitze - v)) ** 2 }; };

/* ---- robot arm (TM-C09): two links of 0.5 m ---- */
export const LANG = 0.5, ZIEL = [Math.cos(30 * G2R) * Math.cos(50 * G2R), Math.cos(30 * G2R) * Math.sin(50 * G2R)];
export const hand = (a, b) => { const e = [LANG * Math.cos(a * G2R), LANG * Math.sin(a * G2R)]; return { e, h: [e[0] + LANG * Math.cos((a + b) * G2R), e[1] + LANG * Math.sin((a + b) * G2R)] }; };
export const greift = (a, b) => { const { h } = hand(a, b); return Math.hypot(h[0] - ZIEL[0], h[1] - ZIEL[1]) < 0.02; };
export const WAND = { x: 0.52, r: 0.1, y: 0.16 };                                    // a round post next to the arm
const abst = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
export const stoesst = (a, b) => { const { e, h } = hand(a, b), p = [WAND.x, WAND.y]; return Math.min(abst(p, [0, 0], e), abst(p, e, h)) < WAND.r; };
export const weite = b => 2 * LANG * Math.cos(b * G2R / 2);
export const fehler = (grad, r) => grad * G2R * r * 1000;                             // mm

/* ---- manual gearbox (TM-C10): engine 3000 rpm, 150 N·m ---- */
export const GANG = { 1: [14, 48], 2: [20, 42], 3: [26, 36], 4: [31, 31], 5: [35, 27] };
export const uebersetzung = g => (g === 'r' ? -3.6 : GANG[g][1] / GANG[g][0]);
export const drehzahl = (g, n = 3000) => n / uebersetzung(g);
