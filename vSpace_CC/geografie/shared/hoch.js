/* Geography – numbers for D-C11 … D-C14, D-D01, X-D01 (ES module, no DOM, tested in Node). */
/* ---- glacial series: grain size in mm, d km from the edge of the ice ---- */
export const korn = d => 50 * 10 ** (-d / 5);
/* ---- soils: horizons [thickness in cm, colour, key]; nutrient store in cmol/kg; rain: mm per hour that soaks in, usable water in mm per metre ---- */
export const PROFIL = { schwarz: [[60, 0x2a211b, 'A'], [30, 0x7a5d3c, 'AC'], [60, 0xd9c08a, 'C']], podsol: [[8, 0x2e2822, 'O'], [22, 0xc9c4ba, 'E'], [12, 0x4a2c1c, 'Bh'], [28, 0xb5642e, 'Bs'], [80, 0xdcc99c, 'C']], latosol: [[6, 0x4a2a1c, 'A'], [144, 0xa8381f, 'B']] };
export const NAEHR = { schwarz: 30, podsol: 5, latosol: 4 };
export const HUMUS = { schwarz: 60, podsol: 8, latosol: 6 };
export const TIEFE = { 0: 0, 100: 2, 1000: 15, 10000: 80 };
export const KORN = { sand: { rein: 100, nutz: 60 }, lehm: { rein: 15, nutz: 200 }, ton: { rein: 2, nutz: 140 } };
/** rain of R mm in one hour: what soaks in and what runs off */
export const lauf = (b, r) => Math.max(0, r - KORN[b].rein);
/* ---- delta: change of the land surface in mm per year ---- */
export const netto = (damm, pumpen) => (damm ? 2 : 8) - 3 - 4 - (pumpen ? 10 : 0);
export const vorbau = j => 60 * j / 1000;
/* ---- groundwater: drawdown in m at distance r m from a well pumping q m³/h (Thiem, reach 200 m, constant 0.05) ---- */
export const absenk = (q, r) => (r >= 200 ? 0 : 0.05 * q * Math.log(200 / Math.max(0.3, r)));
export const linse = h => 40 * h;
/* ---- jet stream: speed in km/h; Rossby wave at 50° N with a mean wind of 15 m/s ---- */
export const jet = K => 4 * K;
export const BETA = 1.47e-11, RK = 6.371e6 * Math.cos(50 * Math.PI / 180);
export const rossby = n => 15 - BETA * (RK / n) ** 2;
export const gradTag = n => rossby(n) * 86400 / RK * 180 / Math.PI;
/** wave at a place (degrees relative to it), day t: +1 ridge (warm), −1 trough (cold) */
export const wetter = (n, t, lon = 0) => Math.cos(n * (lon - gradTag(n) * t) * Math.PI / 180);
/* ---- ice-age rhythm: mean sunshine on 21 June at 65° N in W/m²; e eccentricity, eps tilt in degrees, nah: June at the nearest point ---- */
export function sommer(e, eps, nah) { const f = 65 * Math.PI / 180, d = eps * Math.PI / 180, H = Math.acos(-Math.tan(f) * Math.tan(d)), r = nah ? 1 - e : 1 + e; return 1361 / Math.PI / r ** 2 * (H * Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.sin(H)); }
/** simplified Antarctic ice-core curve: thousand years before today, difference of temperature to today in °C */
export const KERN = [[430, -8], [423, 1], [400, 1], [385, -3], [350, -8], [340, -9], [333, 2], [325, -1], [300, -5], [270, -8], [250, -7], [243, 1], [235, -3], [215, -2], [200, -5], [165, -7], [140, -9], [129, 3], [120, 0], [110, -4], [85, -4], [65, -8], [50, -5], [22, -9], [11, 0], [0, 0]];
export const kern = t => { for (let i = 1; i < KERN.length; i++) { const [a, x] = KERN[i - 1], [b, y] = KERN[i]; if (t <= a && t >= b) return x + (y - x) * (a - t) / (a - b); } return 0; };
