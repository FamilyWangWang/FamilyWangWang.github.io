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

// ---------- excavation ----------
/* layers from the top: thickness in m; coins of the Roman layer in the order they are found (year of minting) */
export const GRAB = { dicke: [0.3, 0.35, 0.3, 0.4, 0.35], muenzen: [98, 141, 117] };
export const tiefe = n => GRAB.dicke.slice(0, n).reduce((a, b) => a + b, 0);
/** the layer was closed in the year of its youngest coin or later */
export const fruehestens = n => Math.max(...GRAB.muenzen.slice(0, n));

// ---------- tree rings ----------
/* Model tree felled in 2020 (ring width in mm) and a model master curve; the sample ends in 1378 like the timber of the Bremen cog. */
export const BAUM = { ende: 2020, mm: [3.6, 4.1, 1.6, 2.9, 3.4, 3.1, 4.2, 3.7, 3.3, 3.9, 3.0, 3.8, 3.5, 4.0, 2.4, 3.2, 3.6, 1.3, 1.8, 2.2] };
const zufall = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const kurve = jahr => 1 + 1.4 * zufall(jahr) + 0.3 * Math.sin(jahr / 9);
export const PROBE = { n: 40, ende: 1378 };
/** ring width of the sample, i = 0 oldest … 39 youngest: same weather, but another tree in another place */
export const probe = i => 0.75 * kurve(PROBE.ende - PROBE.n + 1 + i) + 0.35 * zufall(i + 5000) - 0.004 * i;
/** share of years in which both curves go up or both go down (in %), sample shifted so that its last ring lies in the year ende */
export function gleich(ende) { let k = 0; for (let i = 1; i < PROBE.n; i++) { const j = ende - PROBE.n + 1 + i; if ((kurve(j) - kurve(j - 1)) * (probe(i) - probe(i - 1)) > 0) k++; } return k / (PROBE.n - 1) * 100; }
/* what is left of the beam: last ring kept, sapwood rings left; oaks have about 10 to 30 sapwood rings */
export const RAND = { rinde: { last: 1378, splint: 25 }, splint: { last: 1365, splint: 12 }, kern: { last: 1340, splint: 0 } };
export const faellung = r => (r === 'rinde' ? [1378, 1378] : r === 'splint' ? [1365, 1365 + 30 - 12] : [1340 + 10, null]);

// ---------- hypocaust ----------
export const HYPO = { kalt: 12, heiss: 35, tau: 50, raum: 22, kwK: 0.2, holz: 4, eta: 1 / 3 };
/** floor surface in °C after h hours of fire, d = thickness of the floor in m */
export const anheizen = (d, h) => HYPO.heiss - (HYPO.heiss - HYPO.kalt) * Math.exp(-h / (HYPO.tau * d));
export const auskuehlen = (d, h) => HYPO.kalt + (HYPO.heiss - HYPO.kalt) * Math.exp(-h / (HYPO.tau * d));
/** kg of beech wood per day for one room at the outside temperature a */
export const holzTag = a => (HYPO.raum - a) * HYPO.kwK * 24 / (HYPO.holz * HYPO.eta);

// ---------- treadwheel crane ----------
/* one person of 70 kg, drum radius 0.2 m, no friction; walking means standing about 30° up the wheel all the time */
export const KRAN = { m: 70, r: 0.2, grad: 30, v: 0.5 };
export const haltLast = (R, grad, n = 1) => n * KRAN.m * R * Math.sin(grad * RAD) / KRAN.r;
export const laufweg = (R, h) => h * R / KRAN.r;
export const laufzeit = (R, h) => laufweg(R, h) / KRAN.v / 60;          // minutes

// ---------- cog ----------
/* model close to the Bremen cog of 1380: 23.3 m long, 7.6 m wide, about 80 t of cargo */
export const KOGGE = { l: 23.3, b: 7.6, leer: 1.25, proT: 0.01, bord: 3.1, rand: 1, mann: 10 };
export const tiefgang = t => KOGGE.leer + KOGGE.proT * t;
export const freibord = t => KOGGE.bord - tiefgang(t);
/** heel in degrees with 80 t: cargo in the hold or on deck, light or strong wind */
export const neigung = (ort, wind) => Math.asin((wind === 'stark' ? 0.15 : 0.05) / (ort === 'unten' ? 0.9 : 0.3)) / RAD;
export const bordwinkel = () => Math.atan(freibord(80) / (KOGGE.b / 2)) / RAD;

// ---------- south-pointing chariot ----------
export const WAGEN = { spur: 2 };
export const wegAussen = (R, grad) => (R + WAGEN.spur / 2) * grad * RAD;
export const wegInnen = (R, grad) => (R - WAGEN.spur / 2) * grad * RAD;
/** error of the figure in degrees after s metres straight on if one wheel is larger by p per cent */
export const drift = (s, p) => s * p / 100 / WAGEN.spur / RAD;
