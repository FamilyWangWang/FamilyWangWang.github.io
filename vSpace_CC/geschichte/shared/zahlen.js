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

// ---------- flying buttress ----------
/* One bay of a nave: span 12 m, bay length 5 m, vault 100 t, springing 20 m above the floor; masonry simplified to 2 t per m³.
   Horizontal thrust of an arch with evenly spread load W, span w, rise f: W·w/(8f). Wind and the weight of the flyer are left out. */
export const DOM = { w: 12, W: 100, h: 20, pfeiler: 210, tief: 3, f: { flach: 3, rund: 6, spitz: 9 } };
export const schub = form => DOM.W * DOM.w / (8 * DOM.f[form]);
/** where the line of force meets the ground, metres outside the middle of the wall / of the pier */
export const wandGewicht = (d, fenster) => 10 * d * DOM.h * (fenster ? 0.5 : 1);
export const linieWand = (d, fenster) => schub('spitz') * DOM.h / (wandGewicht(d, fenster) + DOM.W / 2);
export const wandHaelt = (d, fenster) => linieWand(d, fenster) < d / 2;
export const linieStrebe = (form, fiale) => schub(form) * DOM.h / (DOM.pfeiler + fiale);
export const strebeHaelt = (form, fiale) => linieStrebe(form, fiale) < DOM.tief / 2;

// ---------- circular enclosure of Goseck ----------
/* flat horizon, no refraction; the axis of the Earth was tilted by about 24.2° in 4900 BC; the year is taken as a circle */
export const GOSECK = { breite: 51.2, neigung: 24.2, d: 75 };
export const dekl = tag => -GOSECK.neigung * Math.cos(2 * Math.PI * tag / 365);        // tag = days after the winter solstice
/** direction of sunrise in degrees from north over east */
export const aufgang = (tag, breite = GOSECK.breite) => Math.acos(Math.sin(dekl(tag) * RAD) / Math.cos(breite * RAD)) / RAD;

// ---------- Eratosthenes ----------
export const ERATO = { winkel: 7.2, stadien: 5000, um: 40000 };
export const mittagswinkel = km => km / ERATO.um * 360;                                 // sun overhead at Syene, round Earth
export const umfangStadien = grad => 360 / grad * ERATO.stadien;
export const umfangKm = (grad, stadion) => umfangStadien(grad) * stadion / 1000;

// ---------- Antikythera mechanism ----------
/* gear train of the Moon pointer: three pairs, driver : driven; all other wheels are left out */
export const ANTI = { paare: [[64, 38], [48, 24], [127, 32]], saros: 223, monat: 29.530588 };
export const stufe = n => ANTI.paare.slice(0, n).reduce((a, [x, y]) => a * x / y, 1);
export const sarosTage = () => ANTI.saros * ANTI.monat;

// ---------- bloomery ----------
/* 100 kg of dry ore: q per cent sand (SiO2), the rest iron oxide Fe2O3. 1 kg of sand takes 1.86 kg of iron into the slag (fayalite). */
export const RENN = { fe: 0.699, bindet: 1.86, kohle: 10, holz: 5, baum: 1000 };
export const eisen = q => Math.max(0, (100 - q) * RENN.fe - q * RENN.bindet);
export const zustand = t => (t < 1200 ? 'fest' : t < 1400 ? 'gut' : 'guss');
export const holz = kg => kg * RENN.kohle * RENN.holz;                                  // kg of wood for kg of finished iron
export const baeume = kg => holz(kg) / RENN.baum;

// ---------- Jacquard loom ----------
export const HERZ = ['0000000000000000', '0001110001110000', '0011111011111000', '0111111111111100', '0111111111111100', '0111111111111100', '0011111111111000', '0001111111110000', '0000111111100000', '0000011111000000', '0000001110000000', '0000000100000000', '0000000000000000', '0000000000000000', '0000000000000000', '0000000000000000'];
/** is warp thread i lifted in weft row r? */
export const hebt = (art, r, i) => (art === 'leinwand' ? (r + i) % 2 === 0 : art === 'koeper' ? (((i - r) % 4) + 4) % 4 < 2 : HERZ[r % 16][i % 16] === '1');
export const kartenZahl = art => ({ leinwand: 2, koeper: 4, herz: 16 })[art];
export const LOCH = { a: '10101010', b: '01010101', c: '11001100', d: '11110000', e: '00000000' };

// ---------- timber-frame house ----------
/* model values: stone wall 60 cm of 2.4 t/m³; timber frame 16 cm, a quarter wood (0.7 t/m³), three quarters clay with straw (1.4 t/m³) */
export const steinWand = m2 => m2 * 0.6 * 2.4;
export const fachWand = m2 => m2 * 0.16 * (0.25 * 0.7 + 0.75 * 1.4);

// ---------- seismoscope ----------
/* model: size of the jerk at the device in arbitrary units */
export const STOSS = { tuer: 1, karren: 2, beben: 4 };

// ---------- longitude ----------
export const laenge = h => h * 15;                                                       // degrees for h hours
export const gangFehler = (s, tage = 42) => s * tage;                                    // seconds
export const gradFehler = s => s / 240;                                                  // 4 minutes = 1 degree
export const kmProGrad = b => 40000 / 360 * Math.cos(b * RAD);

// ---------- telegraph ----------
export const MORSE = { e: '.', t: '-', a: '.-', q: '--.-', s: '...', o: '---' };
/** length in units: dot 1, dash 3, gap 1 */
export const einheiten = c => [...MORSE[c]].reduce((a, x) => a + (x === '.' ? 1 : 3), 0) + MORSE[c].length - 1;
export const TEL = { u: 40, spule: 200, km: 10, braucht: 20, weit: 600 };
export const strom = (km, u = TEL.u) => u / (TEL.spule + TEL.km * km) * 1000;            // mA

// ---------- Enigma ----------
/* three-rotor machine as built: rotors I, II, III from the left, reflector B, rings A, no plugboard, start AAA */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', WALZE = ['EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'AJDKSIRUXBLHWTMCQGZNPYFVOE', 'BDFHJLCPRTXVZNYEIWGAKMUSQO'], KERBE = ['Q', 'E', 'V'], UKW = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';
/** encodes the text; returns { aus, wege: for every letter the 9 contact numbers of its way, stand } */
export function enigma(text, start = 'AAA') {
  const p = [...start].map(c => ABC.indexOf(c)), wege = []; let aus = '';
  const hin = (w, x) => (ABC.indexOf(WALZE[w][(x + p[w]) % 26]) - p[w] + 26) % 26, her = (w, x) => (WALZE[w].indexOf(ABC[(x + p[w]) % 26]) - p[w] + 26) % 26;
  for (const c of text) {
    if (ABC[p[1]] === KERBE[1]) { p[0] = (p[0] + 1) % 26; p[1] = (p[1] + 1) % 26; } else if (ABC[p[2]] === KERBE[2]) p[1] = (p[1] + 1) % 26; p[2] = (p[2] + 1) % 26;
    const w = [ABC.indexOf(c)]; w.push(hin(2, w[0])); w.push(hin(1, w[1])); w.push(hin(0, w[2])); w.push(ABC.indexOf(UKW[w[3]])); w.push(her(0, w[4])); w.push(her(1, w[5])); w.push(her(2, w[6])); wege.push(w); aus += ABC[w[7]];
  }
  return { aus, wege, stand: p.map(x => ABC[x]).join('') };
}
/* with the start NXI the guessed word fits without a clash at one single place */
export const FUNK = { klar: 'HEUTEWETTERBERICHTNORD', wort: 'WETTERBERICHT', start: 'NXI' };
export const geheim = () => enigma(FUNK.klar, FUNK.start).aus;
/** letters of the guessed word that would stand below themselves if it starts at place v */
export const stoesse = v => [...FUNK.wort].map((c, i) => geheim()[v + i] === c);

// ---------- Su Song's clock ----------
/* model values: 36 scoops, one full scoop every 24 s, so 100 turns of the wheel a day */
export const SUSONG = { schoepfer: 36, s: 24 };
export const uhrzeit = n => n * SUSONG.s;                                                 // seconds
export const tempoPegel = p => Math.sqrt(p / 100);                                       // speed of the clock for a water level of p per cent
export const vorsprung = tage => tage * 360 / 365.2422;                                  // degrees the stars are ahead of the Sun

// ---------- Stonehenge ----------
/* model values: friction numbers, one person pulls or pushes with 400 N, 1 t weighs 10 kN */
export const HENGE = { stein: { blau: 3, sarsen: 25 }, mu: { gras: 0.5, holz: 0.25, fett: 0.15 }, mensch: 400, sturz: 7, kurz: 0.25 };
export const reibZug = (t, mu) => t * 10000 * mu;                                        // N
export const helfer = n => Math.ceil(n / HENGE.mensch - 1e-9);
export const kippkraft = w => HENGE.stein.sarsen * 10000 / 2 * Math.cos(w * RAD);        // N, pull at the top at right angles to the stone, stone tilted by w degrees
export const hebelkraft = arm => HENGE.sturz * 10000 / 2 * HENGE.kurz / arm;             // N, for one end of the lintel

// ---------- Dujiangyan ----------
/* model: two channels side by side, the inner bed lies 2 m deeper, the outer one is wider; h = depth in the outer channel */
export const innenTeil = h => { const a = 0.366 * (h + 2) ** (5 / 3), b = h ** (5 / 3); return a / (a + b); };
export const SAND = { aussen: 20, gerade: 50, innen: 80 };                                // per cent of the sand that gets into the intake
/** inflow q (m³/s): level H above the bed at the weir, flow through the narrow gate, over the weir (crest 2.15 m) */
export const engstelle = (q, wehr) => { let lo = 0, hi = 40; const tor = H => 34 * (H + 3) ** 1.5, ueb = H => (wehr && H > 2.15 ? 408 * (H - 2.15) ** 1.5 : 0); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (tor(m) + ueb(m) < q) lo = m; else hi = m; } return { H: lo, tor: q < tor(0) ? q : tor(lo), ueb: ueb(lo) }; };

// ---------- tunnel of Eupalinos ----------
export const SAMOS = { l: 1036, ost: 960, nord: 390, breite: 1.8, haken: 30, stationen: 64 };
export const samosWinkel = Math.atan(SAMOS.nord / SAMOS.ost) / RAD;                       // 22.1 degrees
export const vorbei = e => SAMOS.l * Math.tan(e * RAD);                                   // m, both teams off by e degrees to opposite sides, half the length each
export const hoehenFehler = (mm, art) => (art === 'immer' ? SAMOS.stationen : Math.sqrt(SAMOS.stationen)) * mm;   // mm

// ---------- dragon kiln ----------
/* 40 m long, mean gas temperature 1000 °C, air outside 20 °C */
export const ofenHoehe = a => 40 * Math.sin(a * RAD);
export const ofenZug = a => 1.2 * 9.81 * ofenHoehe(a) * (1 - 293 / 1273);                 // Pa
export const ofenUrteil = a => (ofenZug(a) < 50 ? 0 : ofenZug(a) > 110 ? 2 : 1);
/** model temperature in section i (1…10) while section n is being stoked */
export const ofenT = (i, n) => Math.round((i === n ? 1280 : i < n ? Math.max(300, 1280 - 120 * (n - i)) : 20 + 1260 * Math.exp(-(i - n) / 3)) / 10) * 10;

// ---------- sun compass ----------
export const sonnenBreite = 61;
/** sun at latitude 61° at the hour h (local solar time), declination d: azimuth from north and altitude in degrees */
export const sonneAn = (h, d, b = sonnenBreite) => { const H = (h - 12) * 15 * RAD, f = b * RAD, e = d * RAD, s = Math.sin(f) * Math.sin(e) + Math.cos(f) * Math.cos(e) * Math.cos(H), x = -Math.cos(e) * Math.sin(H), y = Math.cos(f) * Math.sin(e) - Math.sin(f) * Math.cos(e) * Math.cos(H); return { az: (Math.atan2(x, y) / RAD + 360) % 360, h: Math.asin(s) / RAD }; };
/** tip of the shadow of a pin of length 1: [east, north] */
export const schatten = (h, d, b) => { const { az, h: a } = sonneAn(h, d, b), r = 1 / Math.tan(a * RAD); return [-r * Math.sin(az * RAD), -r * Math.cos(az * RAD)]; };
export const deklTage = n => 23.44 * Math.sin(2 * Math.PI * n / 365.25);                  // n days after the March equinox
/** error in degrees if a disc with the line of the equinox is used n days later, at 9 o'clock (positive: the marked north points too far east) */
export const kompassFehler = n => { const [x, y] = schatten(9, deklTage(n)), r = Math.hypot(x, y), c = Math.tan(sonnenBreite * RAD), a = Math.atan2(x, y); if (r < c) return NaN; return (a + Math.acos(c / r)) / RAD; };

// ---------- sky disc of Nebra ----------
export const NEBRA = { breite: 51.3, winkel: 82, monat: 29.53, jahr: 365.24 };
export const sonnenWinkel = b => 2 * Math.asin(Math.sin(23.9 * RAD) / Math.cos(b * RAD)) / RAD;   // degrees between the sunsets of midwinter and midsummer, tilt 23.9 degrees around 1700 BC
/** days by which 12-month years have fallen behind after n years; with leap months as soon as a whole month is missing */
export const mondRest = (n, schalt) => { const r = n * (NEBRA.jahr - 12 * NEBRA.monat); return schalt ? r - NEBRA.monat * Math.floor(r / NEBRA.monat) : r; };

// ---------- post mill (all model values except the gearing of the Britz mill) ----------
export const MUEHLE = { kaemme: 72, fluegel: 15, spann: 20, reib: 2400, cp: 0.1, voll: { voll: 1, halb: 0.5, leer: 0.15 }, min: 2, max: 8 };
export const windAnteil = d => (Math.abs(d) >= 90 ? 0 : Math.cos(d * RAD) ** 3);         // share of the power when the sails are turned away by d degrees (simple model: cos cubed)
export const steertKraft = r => MUEHLE.reib / r;                                          // N at the distance r metres from the post
export const steinDreh = n => MUEHLE.fluegel * MUEHLE.kaemme / n;                         // turns of the stone per minute, pinion with n bars
export const muehleP = (v, tuch) => 0.5 * 1.2 * Math.PI * (MUEHLE.spann / 2) ** 2 * v ** 3 * MUEHLE.cp * MUEHLE.voll[tuch] / 1000;   // kW
export const muehleUrteil = p => (p < MUEHLE.min ? 0 : p <= MUEHLE.max ? 1 : 2);

// ---------- suanpan ----------
export const perlWert = (o, u) => 5 * o + u;                                              // beads at the beam: o above (5 each), u below (1 each)
/** adding p (1…9) to the digit e (0…9) on one rod: { regel: 'direkt' | 'fuenf' | 'zehn', neu: new digit, uebertrag: 0 | 1 } */
export const perlPlus = (e, p) => { const s = e + p; return { regel: s >= 10 ? 'zehn' : (e % 5) + (p % 5) < 5 ? 'direkt' : 'fuenf', neu: s % 10, uebertrag: s >= 10 ? 1 : 0 }; };

// ---------- Rosetta stone ----------
export const ROSETTA = { h: 112.3, b: 75.7, d: 28.4, zeilen: { hiero: 14, demo: 32, grie: 54 }, woerter: 486, zeichen: 1419 };   // cm, lines that are left, Greek words and hieroglyphs as counted by Champollion
export const NAMEN = { pto: ['p', 't', 'o', 'l', 'm', 'ee', 's'], kle: ['k', 'l', 'e', 'o', 'p', 'a', 'd', 'r', 'a'] };                 // signs of the two names one after the other (simplified); ee = doubled reed, d = the second sign for t
export const inBeiden = z => NAMEN.pto.some(x => x[0] === z) && NAMEN.kle.includes(z);

// ---------- Oetzi and radiocarbon ----------
export const OETZI = { roh: 4550, fehler: 19, band: 45, anteil: 57, t12: 5730 };          // raw age in years BP (combined value of Zurich and Oxford), band: about two standard deviations of measurement and curve
export const c14Anteil = a => 100 * 0.5 ** (a / OETZI.t12);                                // per cent of the C-14 left after a years
// calibration curve IntCal20 (Reimer et al. 2020), raw age for the calendar years 3500 … 3000 BC in steps of 10
export const INTCAL = [4684, 4653, 4628, 4639, 4660, 4672, 4670, 4685, 4705, 4701, 4691, 4706, 4690, 4629, 4577, 4549, 4531, 4506, 4487, 4478, 4475, 4484, 4473, 4480, 4464, 4464, 4478, 4495, 4499, 4518, 4529, 4514, 4495, 4482, 4486, 4507, 4514, 4506, 4503, 4499, 4470, 4436, 4421, 4409, 4421, 4439, 4439, 4429, 4402, 4384, 4364];
export const eichWert = j => INTCAL[Math.round((3500 - j) / 10)];                          // j = year BC
export const eichPasst = j => Math.abs(eichWert(j) - OETZI.roh) <= OETZI.band;

// ---------- longship (model values, sizes near Skuldelev 2 and the Gokstad ship) ----------
export const LANG = { bogen: 270, lap: 3, rand: 10 };                                      // cm: girth of one side, overlap of two planks, heart and sapwood that are cut away
export const plankenBreite = d => d / 2 - LANG.rand;                                       // usable width in cm of a split plank from a trunk of diameter d cm
export const plankenGaenge = d => Math.ceil(LANG.bogen / (plankenBreite(d) - LANG.lap) - 1e-9);   // rows of planks per side
const stuetz = [[60, 2.5], [90, 6], [130, 9], [180, 7.5]];
/** speed in knots; b = angle between course and the direction the wind comes from (0 head wind, 180 wind from behind) */
export const langKn = (art, b) => { if (art === 'riemen') return 3 + b / 180; if (b < 60) return 0; for (let i = 1; i < stuetz.length; i++) if (b <= stuetz[i][0]) { const [x, y] = stuetz[i - 1], [u, v] = stuetz[i]; return y + (v - y) * (b - x) / (u - x); } return 7.5; };

// ---------- paper (model values) ----------
export const PAPIER = { schicht: 10, fest: [0.008, 0.15, 0.4, 0.94] };                      // litres of pulp per m² of sieve; share of fibres after: vat, sieve, press, drying
export const blattGewicht = c => PAPIER.schicht * c;                                       // g/m² for c grams of fibre per litre
export const blattUrteil = g => (g < 40 ? 0 : g <= 120 ? 1 : 2);
export const wasserImBlatt = i => 80 * (1 - PAPIER.fest[i]) / PAPIER.fest[i];              // g of water per m² with 80 g of fibre
export const blattFest = (r, zug) => ({ gar: [8, 2], laengs: [9, 2], kreuz: [6, 5] })[r][zug === 'laengs' ? 0 : 1];   // breaking force of a strip in N (model)
