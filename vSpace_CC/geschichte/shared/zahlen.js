/* History: the numbers behind the models (pure functions, no 3D). Rounded model values; sources and doubts are named in the knowledge pages. */
export const RAD = Math.PI / 180, G = 9.81;

// ---------- castle ----------
/* Ground plan in metres. The wall runs along x (outer face y = 0), a tower in the middle sticks out by T = 8. Two defenders stand on the wall at x = ±20.
   Nobody can lean out far enough to see the strip of 1.5 m at the foot below them. That strip is safe for an attacker unless a defender sees it from the side. */
export const BURG = { D: 20, T: 8, R: 4, fuss: 1.5 };
const { D, T, R, fuss } = BURG;
const innen = (form, x, y) => (form === 'eckig' ? Math.abs(x) < R && y > 0 && y < T : form === 'rund' ? (Math.abs(x) < R && y > 0 && y < T - R) || Math.hypot(x, y - (T - R)) < R : false);
/** distance of a point outside to the wall or the tower */
const abstand = (form, x, y) => Math.min(y, form === 'ohne' ? 99 : form === 'eckig' ? Math.hypot(Math.max(0, Math.abs(x) - R), Math.max(0, y - T)) : y < T - R ? Math.max(0, Math.abs(x) - R) : Math.hypot(x, y - (T - R)) - R);
const verstellt = (form, sx, x, y) => { for (let i = 1; i < 80; i++) { const t = i / 80; if (innen(form, sx + (x - sx) * t, y * t)) return true; } return false; };
/** is an attacker at (x, y) seen by nobody? With a tower the foot of the wall is seen from the sides of the tower. */
export function verdeckt(form, x, y) {
  if (y <= 0 || innen(form, x, y) || abstand(form, x, y) >= fuss) return false;
  if (form === 'ohne') return true; if (y < T - R) return false;
  return verstellt(form, -D, x, y) && verstellt(form, D, x, y);
}
/** hidden ground in m² within 14 m of the wall and 20 m to each side */
export function totesFeld(form) { let n = 0; const d = 0.25; for (let x = -20 + d / 2; x < 20; x += d) for (let y = d / 2; y < 14; y += d) if (verdeckt(form, x, y)) n++; return n * d * d; }
export const leiter = h => h / Math.sin(70 * RAD);
/** days a store lasts: 1 kg of grain per person and day */
export const tage = (menschen, kg) => kg / menschen;

// ---------- aqueduct ----------
export const NIMES = { km: 50, fall: 12.6, brueckeH: 48 };
/** mean speed of the water in m/s (Manning, channel 1.2 m wide, water 0.8 m deep, plaster with lime n = 0.017); i in cm per km */
export const kanalV = i => (0.96 / 2.8) ** (2 / 3) * Math.sqrt(i / 1e5) / 0.017;
export const kanalQ = i => kanalV(i) * 0.96 * 86400;                    // m³ per day
/** 0 too flat (mud settles), 1 good, 2 too fast (wears the channel) */
export const kanalUrteil = i => { const v = kanalV(i); return v < 0.35 ? 0 : v > 1.5 ? 2 : 1; };

// ---------- pyramid ----------
export const PYR = { h: 147, a: 230, bloecke: 2.3e6, t: 2.5, mu: 0.3, zug: 300 };
export const zugkraft = grad => PYR.t * 1000 * G * (Math.sin(grad * RAD) + PYR.mu * Math.cos(grad * RAD));   // N for one block
export const leute = grad => Math.ceil(zugkraft(grad) / PYR.zug);
export const rampeL = (grad, h) => h / Math.tan(grad * RAD);
/** straight ramp of width 10 m up to the height h, in per cent of the volume of the pyramid */
export const rampeV = (grad, h) => 0.5 * h * rampeL(grad, h) * 10 / (PYR.a ** 2 * PYR.h / 3) * 100;
export const anteil = x => 1 - (1 - x) ** 3;
/** seconds per block with 10 hours a day on 300 days a year */
export const takt = jahre => jahre * 300 * 10 * 3600 / PYR.bloecke;

// ---------- Limes ----------
export const LIMES = { km: 550, tuerme: 900 };
/** height above the straight line between two towers that a hill in the middle may have: towers of height t on level ground, 2 m clearance for trees is not counted */
export const frei = (turm, huegel) => huegel < turm;
/** minutes for a signal over s km with towers every d m and w seconds per tower */
export const signal = (s, d, w) => Math.ceil(s * 1000 / d) * w / 60;
export const reiter = (s, v = 20) => s / v * 60;

// ---------- printing ----------
/* a booklet of 16 pages: a scribe writes 4 pages a day; the printer sets 2 pages a day, then prints 100 booklets a day; all counted in working days of one person */
export const HEFT = { seiten: 16, schreiben: 4, setzen: 2, druck: 100 };
export const handTage = n => n * HEFT.seiten / HEFT.schreiben;
export const druckTage = n => HEFT.seiten / HEFT.setzen + n / HEFT.druck;
export const HAEUFIG = { e: 17.4, n: 9.8, i: 7.6, s: 7.3, r: 7.0, a: 6.5, t: 6.2, d: 5.1, h: 4.8, u: 4.4, x: 0.03, q: 0.02 };

// ---------- trireme ----------
export const TRI = { ruderer: 170, abstand: 0.89, m: 45, vmax: 4.6 };
/** length of the rowing part in m if the rowers sit in k rows on each side */
export const rumpf = k => TRI.ruderer / 2 / k * TRI.abstand;
export const tempo = n => TRI.vmax * Math.cbrt(n / TRI.ruderer);      // m/s
export const stoss = (v, grad) => 0.5 * TRI.m * (v * Math.sin(grad * RAD)) ** 2;   // kJ, the part across the enemy's side
