/* Astronomy – numbers for U-B06 … U-B09 and U-C06 … U-C09 (ES module, no DOM, tested in Node). */
const G2R = Math.PI / 180;
/* ---- space station (U-B06) ---- */
export const ERDE = { R: 6371, mu: 398600 };                                          // km, km³/s²
export const schwere = h => 9.81 * (ERDE.R / (ERDE.R + h)) ** 2;                       // m/s² at height h (km)
/** shot sideways from 400 km height with v (km/s), no air → 'faellt' | 'kreis' | 'ellipse' | 'weg', orbit numbers in km, h */
export function schuss(v, h = 400) {
  const r = ERDE.R + h, e = v * v / 2 - ERDE.mu / r;
  if (e >= 0) return { art: 'weg', a: Infinity };
  const a = -ERDE.mu / 2 / e, p = 2 * a - r, T = 2 * Math.PI * Math.sqrt(a ** 3 / ERDE.mu) / 3600;
  return { art: p < ERDE.R && v < 7.6 ? 'faellt' : Math.abs(p - r) < 460 ? 'kreis' : 'ellipse', a, gegen: p, T };
}
/** parabolic flight: t (s) 0…70 → height (m), load in g */
export const parabel = t => (t < 24 ? { h: 6000 + 1500 * (t / 24) ** 2, g: 1.8 } : t < 46 ? { h: 7500 + 107.9 * (t - 24) - 4.905 * (t - 24) ** 2, g: 0 } : { h: 7500 - 1500 * (1 - ((70 - Math.min(70, t)) / 24) ** 2), g: 1.8 });
/* ---- Moon landing (U-B07): start at rest in 1500 m, g = 1.62 m/s², engine 3 × lunar gravity → full braking from exactly 500 m ---- */
export const MOND = { H: 1500, g: 1.62, schub: 3 };
/** engine on at height z (m) → { art: 'weich' | 'hart' | 'frueh', v: touch-down speed m/s, rest: height where it stops } */
export function landung(z) {
  const v0 = Math.sqrt(2 * MOND.g * (MOND.H - z)), b = (MOND.schub - 1) * MOND.g, s = v0 * v0 / 2 / b, rest = z - s;
  if (rest > 15) return { art: 'frueh', rest, v0, v: 0 };
  const v = Math.sqrt(Math.max(0, v0 * v0 - 2 * b * z)); return { art: v <= 3 ? 'weich' : 'hart', v, v0, rest: 0 };
}
/* ---- comets (U-B08): Halley; r in astronomical units ---- */
export const HALLEY = { a: 17.8, e: 0.967, T: 76 };
export const tempo = r => Math.sqrt(887.1 * (2 / r - 1 / HALLEY.a));                    // km/s
export const schweif = r => (r >= 3 ? 0 : Math.min(1, (3 - r) / 2.2));                  // 0…1, shown length
/* ---- sunspots (U-B09) ---- */
export const umlauf = b => 360 / (14.71 - 2.39 * Math.sin(b * G2R) ** 2 - 1.79 * Math.sin(b * G2R) ** 4); // days for one turn at latitude b
export const FLECKEN = { 2000: 174, 2002: 164, 2004: 65, 2006: 25, 2008: 4, 2010: 25, 2012: 85, 2014: 113, 2016: 40, 2018: 7, 2020: 9, 2022: 83, 2024: 155 }; // yearly sunspot number, rounded
/* ---- black hole (U-C06): masses in suns ---- */
export const horizont = M => 2.95 * M;                                                  // km
export const flucht = x => 1 / Math.sqrt(x);                                            // escape speed in units of c at x horizon radii
export const zerren = M => 2 * 1.327e20 * M * 2 / (horizont(M) * 1000) ** 3;             // m/s² between head and feet (2 m) at the horizon
/* ---- life of the stars (U-C07): mass → years, end ---- */
export const STERNE = { 0.3: { jahre: 2e11, hell: 0.012, ende: 'weiss' }, 1: { jahre: 1e10, hell: 1, ende: 'weiss' }, 10: { jahre: 2.5e7, hell: 6000, ende: 'neutron' }, 25: { jahre: 7e6, hell: 80000, ende: 'loch' } };
/* ---- Milky Way (U-C08): disc 100 000 ly wide, 1000 ly thick, Sun 26 000 ly from the centre ---- */
export const MILCH = { R: 50000, d: 1000, r: 26000 };
/** length of the line of sight inside the disc (ly); b = angle above the disc, zentrum = looking towards the centre? */
export const blick = (b, zentrum) => Math.min(b ? MILCH.d / 2 / Math.sin(b * G2R) : Infinity, (zentrum ? MILCH.R + MILCH.r : MILCH.R - MILCH.r) / Math.cos(b * G2R));
/* ---- telescopes (U-C09): light gathered compared with an eye (pupil 6 mm); D in m ---- */
export const licht = D => (D / 0.006) ** 2;
/** fuel left (0…1) after t years */
export const vorrat = (m, t) => Math.max(0, 1 - t / STERNE[m].jahre);
export const ZEITEN = [0, 5e6, 1e7, 2.5e7, 1e8, 1e9, 5e9, 1e10];
/** model: orbit of Neptune (60 astronomical units across) = 2 cm; ly → metres in the model */
export const modellmass = lj => lj * 63241 / 60 * 0.02;
/** width (m) of the 18-segment mirror with the wings turned back by a degrees; it must fit into 4.6 m */
export const breite = a => Math.max(3.81, 2 * (1.71 + 1.33 * Math.cos(a * G2R)));
