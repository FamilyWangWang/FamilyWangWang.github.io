/* Biology – numbers for J-B15, J-B16, Y-B09, J-C09, J-C10, Y-C13, Y-C14, Y-C15 (ES module, no DOM, tested in Node). */
/* ---- frog (J-B15): f = development in %, model: 1200 degree-days above 5 °C ---- */
export const froschStufe = f => (f < 10 ? 0 : f < 25 ? 1 : f < 50 ? 2 : f < 75 ? 3 : f < 90 ? 4 : f < 100 ? 5 : 6);
export const froschTage = T => 1200 / (T - 5);
export const TROCKEN = 90;
export const LAICH = [2000, 1400, 300, 50, 4];
/* ---- ants (J-B16): 20 ants per minute choose between a short way and one twice as long; scent decides ---- */
export function ameisen(min, { neu = false, verdunst = true } = {}) {
  let S = 0, L = 0; const p = () => 0.05 + 0.9 * (20 + S) ** 2 / ((20 + S) ** 2 + (20 + L) ** 2), auf = i => !neu || i >= 20, k = verdunst ? 0.7 : 1;
  for (let i = 0; i < min; i++) { const q = auf(i) ? p() : 0; S = S * k + 40 * q; L = L * k + 20 * (1 - q); }
  return auf(min) ? p() : 0;
}
/** an ant carries 20 times its weight; enlarged s times: muscle area s², weight s³ */
export const tragen = s => 20 / s;
/* ---- stomach (Y-B09): hours until empty ---- */
export const MAHL = { wasser: 0.5, brot: 3, braten: 6 };
export const magenRest = (m, h) => Math.max(0, 1 - h / MAHL[m]);
/* ---- diving (J-C09): bar, share of the air volume, oxygen in ml per kg (rounded model values) ---- */
export const druck = t => 1 + t / 10;
export const O2 = { mensch: { lunge: 10, blut: 12, muskel: 3, brauch: 3.5 }, wal: { lunge: 4, blut: 40, muskel: 36, brauch: 1.6 } };
export const vorrat = w => O2[w].lunge + O2[w].blut + O2[w].muskel;
export const o2rest = (w, min) => Math.max(0, vorrat(w) - O2[w].brauch * min);
/* ---- malaria (J-C10) ---- */
export const befallen = tag => 10 ** Math.floor(tag / 2);
export const fieber = tag => (tag >= 2 && tag % 2 === 0 ? 40 : 37);
export const R = (netz, wasser, medi) => 4 * (netz ? 0.4 : 1) * (wasser ? 0.6 : 1) * (medi ? 0.5 : 1);
/* ---- allergy (Y-C13): histamine and swelling in % ---- */
export const MITTEL = { ohne: [100, 100], tablette: [100, 25], meiden: [0, 0] };
/* ---- lymph (Y-C14): litres per day ---- */
export const stau = (ab, tage) => (2 - ab) * tage;
/* ---- bone (Y-C15): q = inner : outer radius of a tube with the same mass as a solid rod ---- */
export const aussen = q => 1 / Math.sqrt(1 - q * q);
export const biege = q => (1 + q * q) / Math.sqrt(1 - q * q);
export const HEIL = { 0: 0, 2: 8, 4: 30, 6: 55, 8: 75, 10: 88, 12: 95 };
export const dichte = (art, m) => 100 + { all: -1.5, sofa: -0.2, sport: 0.3 }[art] * m;
