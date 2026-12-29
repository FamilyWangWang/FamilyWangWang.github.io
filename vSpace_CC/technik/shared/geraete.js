/* Technik – numbers for the field Geräte (ES module, no DOM, tested in Node). */

/* ---- touchscreen (TG-B01): 9 lines, 5 mm apart (x = 0 … 40 mm); signal of a finger at x on every line, 0…100 ---- */
export const LINIEN = [...Array(9)].map((_, i) => i * 5), BREITE = 4.2;
export const DING = { finger: 1, wolle: 0.04, stift: 0, leit: 0.9 };
export const signal = (x, ding) => LINIEN.map(l => Math.round(100 * DING[ding] * Math.exp(-(((l - x) / BREITE) ** 2))));
/** position from the weighted mean of all lines above the threshold 10; null = nothing noticed */
export const schwerpunkt = S => { let a = 0, b = 0; S.forEach((v, i) => { if (v >= 10) { a += v * LINIEN[i]; b += v; } }); return Math.max(...S) < 30 ? null : a / b; };

/* ---- cyclone (TG-B02): grain that is caught half of the time d50 ∝ √(D / v) ---- */
export const ZYKLON = { gross: 14, klein: 2, langsam: 10, schnell: 20 };              // diameter cm, air speed m/s
export const d50 = (D, v) => 10 * Math.sqrt(D / 14 * 10 / v);                         // µm
export const gefangen = (d, D, v) => 1 / (1 + (d50(D, v) / d) ** 2);
export const fliehkraft = (D, v) => v * v / (D / 200) / 9.81;                         // in multiples of the weight

/* ---- cistern (TG-B03): valve gives 0.1 L/s, closes step by step over the last litre; optional leak 0.02 L/s ---- */
export const KASTEN = { zu: 0.1, band: 1, leck: 0.02 };
export const ventil = (V, soll) => Math.max(0, Math.min(1, (soll - V) / KASTEN.band));
export function stand(t, soll, leck) { let V = 0; const dt = 0.25; for (let i = 0; i < t / dt; i++) V = Math.max(0, V + dt * (KASTEN.zu * ventil(V, soll) - (leck ? KASTEN.leck : 0))); return V; }

/* ---- LCD (TG-C01): share of light that passes the crossed filters with the crystals at voltage U ---- */
export const lcd = (U, kristall = true) => (kristall ? 1 / (1 + Math.exp((U - 2.5) * 3.6)) * 1.0001 : 0);
export const brille = w => Math.cos(w * Math.PI / 180) ** 2;
export const BILD = { lcd: { schwarz: 2, weiss: 2 }, oled: { schwarz: 0.3, weiss: 2.6 } };   // W for a phone display

/* ---- GPS (TG-C02) ---- */
export const LICHT = 299792.458, UHRFEHLER = 7;                                       // km/s; clock of the receiver is 7 µs fast
export const strecke = us => us * LICHT / 1e6;                                        // km for a time in µs

/* ---- noise cancelling (TG-C03) ---- */
export const VERZUG = 1e-4;                                                           // s, delay of the electronics
/** what is left (amplitude, 1 = without anti-sound) for amplitude a and phase error in degrees */
export const rest = (a, phi) => Math.sqrt(1 + a * a - 2 * a * Math.cos(phi * Math.PI / 180));
export const phase = f => 360 * f * VERZUG;
export const dB = x => 20 * Math.log10(Math.max(x, 0.01));
export const POLSTER = { 100: -3, 1000: -20, 4000: -35 };

/* ---- induction hob (TG-C04): pot base, coil 25 kHz ---- */
export const TOPF = { eisen: { rho: 6e-7, mu: 200 }, alu: { rho: 2.8e-8, mu: 1 }, glas: null };
export const eindring = m => Math.sqrt(TOPF[m].rho / (Math.PI * 25000 * 4e-7 * Math.PI * TOPF[m].mu)) * 1000;   // mm
export const flaechenR = m => TOPF[m].rho / (eindring(m) / 1000) * 1000;              // mΩ
export const HERD = { gas: { eta: 0.45, platte: 0 }, ceran: { eta: 0.7, platte: 400 }, induktion: { eta: 0.85, platte: 90 } };
export const kochzeit = (h, liter = 1, P = 2000) => 4190 * liter * 80 / (P * HERD[h].eta);
