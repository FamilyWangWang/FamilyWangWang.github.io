/* Technik – pure calculations for the engineering sims (ES module, no DOM, tested in Node). */

/* ---------- truss bridge (TB-B01): 4 panels, height = panel width; lower nodes L0…L4, upper nodes U1…U3 ---------- */
export const KNOTEN = { L0: [0, 0], L1: [1, 0], L2: [2, 0], L3: [3, 0], L4: [4, 0], U1: [1, 1], U2: [2, 1], U3: [3, 1] };
const FEST = ['L0-L1', 'L1-L2', 'L2-L3', 'L3-L4', 'U1-U2', 'U2-U3', 'L0-U1', 'U3-L4', 'L1-U1', 'L2-U2', 'L3-U3'];
/** Gauss elimination with pivoting; null if singular */
export function loese(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-9) return null; [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
/** member forces (N, + = pull) for a load F at lower node ort (1…3) with the two inner diagonals d1, d2 */
function kraefte(diag, ort, F) {
  const S = [...FEST, ...diag], N = Object.keys(KNOTEN), n = N.length * 2, A = [...Array(n)].map(() => Array(n).fill(0)), b = Array(n).fill(0);
  S.forEach((s, j) => { const [p, q] = s.split('-'), [x1, y1] = KNOTEN[p], [x2, y2] = KNOTEN[q], L = Math.hypot(x2 - x1, y2 - y1), i = N.indexOf(p) * 2, k = N.indexOf(q) * 2; A[i][j] = (x2 - x1) / L; A[i + 1][j] = (y2 - y1) / L; A[k][j] = (x1 - x2) / L; A[k + 1][j] = (y1 - y2) / L; });
  A[N.indexOf('L0') * 2][13] = 1; A[N.indexOf('L0') * 2 + 1][14] = 1; A[N.indexOf('L4') * 2 + 1][15] = 1;
  b[N.indexOf('L' + ort) * 2 + 1] = F;
  const x = loese(A, b), o = {}; S.forEach((s, j) => { o[s] = Math.abs(x[j]) < 1e-6 ? 0 : x[j]; }); return o;
}
const D = { innen: ['U1-L2', 'L2-U3'], aussen: ['L1-U2', 'U2-L3'] };
/** bridge with diagonals 'innen' (falling towards the middle), 'aussen' (rising towards the middle) or 'kreuz' (crossed ropes);
    seil: inner diagonals are ropes. → { S: forces, schlaff: slack ropes, faellt } */
export function bruecke(art, seil, ort, F = 100) {
  if (art !== 'kreuz') { const S = kraefte(D[art], ort, F), schlaff = seil ? D[art].filter(d => S[d] < -1e-6) : []; return { S, schlaff, faellt: schlaff.length > 0 }; }
  for (const a of [0, 1]) for (const b of [0, 1]) {   // in every panel exactly one of the two ropes is tight
    const d = [a ? D.aussen[0] : D.innen[0], b ? D.aussen[1] : D.innen[1]], S = kraefte(d, ort, F);
    if (d.every(x => S[x] >= -1e-6)) { const schlaff = [a ? D.innen[0] : D.aussen[0], b ? D.innen[1] : D.aussen[1]]; schlaff.forEach(x => { S[x] = 0; }); return { S, schlaff, faellt: false }; }
  }
}

/* ---------- stone arch (TB-C01): span 10 m, 1 m deep, 11 stones, 25 kN/m³ ---------- */
export const BOGEN = { a: 5, n: 11, rho: 25, mu: 0.6, f: { rund: 5, flach: 2 } };
const memo = {};
/** best line of thrust: → { R, be, W (half weight, kN), H (kN), pts [[th, r]…], ab (largest distance from the middle line, m), passt } */
export function bogen(form, t) {
  const key = form + t; if (memo[key]) return memo[key];
  const { a, n, rho, f } = BOGEN, h = f[form], R = (a * a + h * h) / (2 * h), be = Math.asin(Math.min(1, a / R)), ri = R - t / 2, ra = R + t / 2;
  const w = th => rho * (ra * ra - ri * ri) / 2 * th;                                  // weight from the crown to th
  const mx = th => rho * (ra ** 3 - ri ** 3) / 3 * (1 - Math.cos(th));                 // its moment about the axis x = 0
  const J = [0]; for (let i = 0; i < (n - 1) / 2 + 1; i++) J.push((i + 0.5) * 2 * be / n);
  const rr = (H, y0, th) => (H * y0 + mx(th)) / (H * Math.cos(th) + w(th) * Math.sin(th));
  let best = null; const Hm = w(be) * a / h;
  const probe = (H, y0) => { let m = 0; for (const th of J) { const d = Math.abs(rr(H, y0, th) - R); if (d > m) m = d; if (best && m >= best.ab) return; } best = { H, y0, ab: m }; };
  for (let i = 1; i <= 200; i++) for (let j = -40; j <= 40; j++) probe(Hm * i / 200, R + j * R / 200);
  for (let s = 1; s <= 5; s++) { const b = best; for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) probe(b.H + Hm / 200 * i / 6 ** s * 1.5, b.y0 + R / 200 * j / 6 ** s * 1.5); }
  const pts = [...Array(41).keys()].map(i => { const th = be * i / 40; return [th, rr(best.H, best.y0, th)]; });
  return (memo[key] = { R, be, W: w(be), H: best.H, ab: best.ab, pts, passt: best.ab <= t / 2 });
}
/** result without scaffold: 'steht' | 'bricht' (line leaves the stones) | 'rutscht' (abutments of G kN are pushed apart) */
export function bogenfall(form, t, G) { const b = bogen(form, t); return !b.passt ? 'bricht' : b.H > BOGEN.mu * (G + b.W) ? 'rutscht' : 'steht'; }

/* ---------- pin tumbler lock (TM-B01): key heights 1…6 ---------- */
export const SCHLUESSEL = [3, 5, 2, 4, 1], HAUPT = [0, 2, 0, 2, 0];
/** per pin: height difference to the shear line (0 = fits; with a master disc a second height fits, HAUPT[i] steps lower) */
export const stifte = (k, haupt) => k.map((h, i) => { const d = h - SCHLUESSEL[i]; return haupt && HAUPT[i] && d === -HAUPT[i] ? 0 : d; });
export const oeffnet = (k, haupt) => stifte(k, haupt).every(d => d === 0);

/* ---------- 3D printer (TM-B02): pawn, 30 mm high, line 0.4 mm wide, 50 mm/s ---------- */
export const DRUCK = { h: 30, linie: 0.4, v: 50, dichte: 1.24, wand: 0.8 };
/** radius (mm) of the pawn at height z (mm) */
export const bauer = z => z < 3 ? 9 : z < 6 ? 9 - (z - 3) : z < 17 ? 6 - 2.4 * Math.sin((z - 6) / 11 * Math.PI / 2) : z < 19 ? 5.4 : Math.sqrt(Math.max(0, 36 - (z - 24) ** 2));
/** → { V (mm³ of plastic), s (seconds), g (gram), n (layers) } for layer s0, scale k, infill 0…1 */
export function druck(s0, k = 1, fuell = 1) {
  let V = 0; const N = 600, dz = DRUCK.h * k / N, w = DRUCK.wand;
  for (let i = 0; i < N; i++) { const z = (i + 0.5) * dz, r = bauer(z / k) * k, deckel = z < w || z > DRUCK.h * k - w, ri = deckel ? 0 : Math.max(0, r - w); V += Math.PI * (r * r - ri * ri * (1 - fuell)) * dz; }
  return { V, s: V / (s0 * DRUCK.linie * DRUCK.v), g: V * DRUCK.dichte / 1000, n: Math.round(DRUCK.h * k / s0) };
}

/* ---------- differential (TM-C01) ---------- */
export const SPUR = 1.5;                                  // m between the wheels
export const rechts = (links, korb = 10) => 2 * korb - links;
/** wheel path lengths (m) after turning by grad degrees on a curve of radius r (middle of the axle) */
export const kurve = (r, grad) => ({ innen: (r - SPUR / 2) * grad * Math.PI / 180, aussen: (r + SPUR / 2) * grad * Math.PI / 180 });
export const EIS = { eis: 100, strasse: 1500, noetig: 600 };   // N·m
export const antrieb = (gas, sperre) => { const M = gas * 20, e = Math.min(M / 2, EIS.eis), s = sperre ? Math.min(M - e, EIS.strasse) : e; return { eis: e, strasse: s, faehrt: e + s >= EIS.noetig, dreht: !sperre && M / 2 > EIS.eis }; };

/* ---------- pendulum clock (TM-C02) ---------- */
export const periode = cm => 2 * Math.PI * Math.sqrt(cm / 100 / 9.81);
export const umlauf = cm => 30 * periode(cm);             // s per turn of the 30-tooth escape wheel
export const minutenrad = z => z / 8 * 60 / 8;            // minutes per turn of the minute hand if the escape wheel needs 1 min

/* ---------- steam engine (TM-C03): crank r = 1, rod 3; 8 bar, no back pressure ---------- */
export const DAMPF = { r: 1, l: 3, p: 8 };
/** piston distance from its far-left position (0…2) */
export const kolben = g => { const w = g * Math.PI / 180, { r, l } = DAMPF; return l + r - (r * Math.cos(w) + Math.sqrt(l * l - (r * Math.sin(w)) ** 2)); };
/** turning effect in % of force · crank length, for full pressure pushing the piston along */
export const moment = g => { const w = g * Math.PI / 180, { r, l } = DAMPF; return 100 * Math.abs(Math.sin(w) * (1 + r * Math.cos(w) / Math.sqrt(l * l - (r * Math.sin(w)) ** 2))); };
export const druckbei = (x, e) => x <= e ? DAMPF.p : DAMPF.p * e / x;      // x, e = share of the stroke
export const arbeit = e => 100 * e * (1 + Math.log(1 / e));                // % of the work with steam all the way

/* ---------- beam (TB-B02): two supports, load F (N) in the middle, span L (m); I in m⁴, E in Pa → deflection in m ---------- */
export const durchbiegung = (F, L, E, I) => F * L ** 3 / (48 * E * I);
/** board 18 cm × 3 cm, spruce; lage 'flach' | 'hoch' → { b, h, I } in m */
export const brett = lage => { const [b, h] = lage === 'flach' ? [0.18, 0.03] : [0.03, 0.18]; return { b, h, I: b * h ** 3 / 12 }; };
export const HOLZ = 11e9, STAHL = 210e9;
/** four steel sections with the same area of 30 cm² → I in m⁴ */
export const PROFIL = { voll: 75e-8, rohr: Math.PI / 64 * (12 ** 4 - 10.28 ** 4) * 1e-8, I: (2 * (9 * 9.55 ** 2 + 10 * 0.9 ** 3 / 12) + 0.66 * 18.2 ** 3 / 12) * 1e-8, H: (2 * 0.9 * 10 ** 3 / 12 + 18.2 * 0.66 ** 3 / 12) * 1e-8 };

/* ---------- suspension bridge (TB-C02): span 200 m, deck 10 000 kN evenly spread, sag f (m) → forces in kN ---------- */
export const seilkraft = (f, L = 200, G = 10000) => { const H = G * L / (8 * f); return { H, T: Math.hypot(H, G / 2) }; };

/* ---------- earthquake (TB-C03): movement of the roof compared with the ground, sinusoidal shaking with period Tb (s) ---------- */
export const verstaerkung = (T0, Tb, D = 0.05) => { const r = T0 / Tb, q = 2 * D * r; return Math.sqrt((1 + q * q) / ((1 - r * r) ** 2 + q * q)); };
/** the same with a tuned mass damper (mass ratio mu) on the roof */
export function mitPendel(T0, Tb, D = 0.05, mu = 0.05) {
  const w = T0 / Tb, f = 1 / (1 + mu), z = Math.sqrt(3 * mu / (8 * (1 + mu))), S = [1, 2 * D * w], Q = [mu * f * f, 2 * z * f * mu * w];
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], div = (a, b) => { const n = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; };
  const R = div(mul(Q, Q), [Q[0] - w * w * mu, Q[1]]), N = [S[0] - w * w + Q[0] - R[0], S[1] + Q[1] - R[1]], x = div(S, N); return Math.hypot(...x);
}
/** ten-storey house (1 s) with schutz 'ohne' | 'lager' (rubber bearings: 3 s, damping 15 %) | 'pendel' */
export const haus = (schutz, Tb = 1) => (schutz === 'lager' ? verstaerkung(3, Tb, 0.15) : schutz === 'pendel' ? mitPendel(1, Tb) : verstaerkung(1, Tb));

/* ---------- rolling (TM-B03): crate of 100 kg, g = 10 ---------- */
export const ZIEHEN = { gleiten: 400, rollen: 20, kugeln: 2 };
/** speed of the balls' cage for an inner ring with radius ri turning n times, outer ring ro fixed */
export const kaefig = (n, ri, ro) => n * ri / (ri + ro);

/* ---------- screw (TM-B04): mean radius 10 mm, load 5000 N, lever 20 cm, friction 0.15; pitch p in mm ---------- */
const RHO = Math.atan(0.15), PHI = p => Math.atan(p / (2 * Math.PI * 10));
export const schraube = p => ({ winkel: PHI(p) * 180 / Math.PI, ideal: 5000 * p / 1000 / (2 * Math.PI * 0.2), echt: 5000 * 0.01 * Math.tan(PHI(p) + RHO) / 0.2, haelt: PHI(p) < RHO });

/* ---------- planetary gear (TM-C04): sun 24, planets 18, ring 60 teeth; a = turns of the driving part → turns of { sonne, ring, traeger, planet } ---------- */
export function planeten(fest, a) {
  const S = 24, P = 18, R = 60, q = fest === 'ring' ? { sonne: a, ring: 0, traeger: a * S / (S + R) } : fest === 'traeger' ? { sonne: a, ring: -a * S / R, traeger: 0 } : fest === 'sonne' ? { sonne: 0, ring: a, traeger: a * R / (S + R) } : { sonne: a, ring: a, traeger: a };
  q.planet = q.traeger - (q.sonne - q.traeger) * S / P; return q;
}

/* ---------- quadcopter (TM-C05): 1 kg, hovers at 6000 turns per minute; lift grows with the square of the speed ---------- */
export const auftrieb = n => 9.81 * (n / 6000) ** 2;

/* ---------- tower crane (TB-B03): jib 50 m with a dead moment of 100 t·m, counterweight 15 m behind the mast, base 4 m × 4 m ---------- */
export const KRAN = { grenze: 100, ausleger: 100, gegen: 15, basis: 2, eigen: 45 };
/** moment of the load (t·m) and whether the limiter allows it */
export const lastmoment = (t, r) => ({ M: t * r, ok: t * r <= KRAN.grenze + 1e-9 });
/** crane with counterweight G (t); voll: 4 t at 25 m → { M (t·m, + = forwards), halt (t·m the base can take), kippt: 0 | 1 | −1 } */
export const kran = (G, voll) => { const M = KRAN.ausleger + (voll ? KRAN.grenze : 0) - KRAN.gegen * G, halt = KRAN.basis * (KRAN.eigen + G + (voll ? 4 : 0)); return { M, halt, kippt: Math.abs(M) > halt ? Math.sign(M) : 0 }; };

/* ---------- reinforced concrete beam (TB-C04): span 4 m, 20 cm × 30 cm, three bars of 12 mm; own weight left out ---------- */
export const BETON = { L: 4, b: 0.2, h: 0.3, zug: 3, druck: 30, As: 3 * Math.PI * 0.006 ** 2, fy: 500, d: 0.26, P: 300, e: 0.05 };
const WB = BETON.b * BETON.h ** 2 / 6, AB = BETON.b * BETON.h;
/** stress at the lower edge in N/mm² (+ = pull) for a load F in kN as long as nothing has cracked */
export const randzug = (F, art) => F * BETON.L / 4 / WB / 1000 - (art === 'gespannt' ? BETON.P / AB / 1000 + BETON.P * BETON.e / WB / 1000 : 0);
export const risslast = art => (BETON.zug + (art === 'gespannt' ? BETON.P / AB / 1000 + BETON.P * BETON.e / WB / 1000 : 0)) * WB * 1000 * 4 / BETON.L;
/** load in kN at which the beam fails */
export const bruchlast = art => (art === 'ohne' || art === 'oben' ? risslast('ohne') : art === 'unten' ? BETON.As * BETON.fy * 1000 * 0.9 * BETON.d * 4 / BETON.L : 82);

/* ---------- lift (TM-B06): cabin 1000 kg, up to 10 persons of 80 kg, counterweight 1400 kg ---------- */
export const AUFZUG = { kabine: 1000, person: 80, gegen: 1400 };
/** force of the motor in N to move the cabin upwards evenly (negative: it has to brake) */
export const motorkraft = (n, mit) => (AUFZUG.kabine + AUFZUG.person * n - (mit ? AUFZUG.gegen : 0)) * 10;
/** all ropes cut while the cabin goes down with 1 m/s: way in m; mit = safety gear triggers at 1.5 m/s and brakes with 6 m/s² */
export const fall = (mit, h = 20) => { const a = (1.5 ** 2 - 1) / (2 * 9.81), b = 1.5 ** 2 / 12; return mit ? { frei: a, brems: b, weg: a + b, v: 0 } : { frei: h, brems: 0, weg: h, v: Math.sqrt(1 + 2 * 9.81 * h) }; };

/* ---------- jet engine (TM-C06) ---------- */
/** stations: in front, behind the fan, behind the compressor, behind the combustion chamber, behind the turbine, nozzle: [bar, °C] */
export const STATION = [[1, 15], [1.6, 60], [30, 570], [29, 1500], [3, 800], [1, 550]];
/** thrust F (kN) from m kg of air per second, at rest → speed of the jet in m/s and power in the jet in MW */
export const strahl = (m, F = 120) => { const v = F * 1000 / m; return { v, P: F * v / 2 / 1000 }; };

/* ---------- rocket stages (TM-C07): 100 t at launch, jet 3.3 km/s, empty stage = 10 % of a full one ---------- */
export const RAKETE = { M: 100, w: 3.3, leer: 0.1, orbit: 9.4 };
/** n equal steps with payload m (t) → { v (km/s in the end), st: [{ voll, treib, leer }], dv per stage } */
export function rakete(n, m) {
  const { M, w, leer } = RAKETE, q = m > 0 ? (m / M) ** (1 / n) : 0, st = []; let oben = M, v = 0;
  if (!m) return { v: n === 1 ? w * Math.log(1 / leer) : null, st: [{ voll: M, treib: M * (1 - leer), leer: M * leer }], dv: w * Math.log(1 / leer) };
  for (let i = 0; i < n; i++) { const rest = oben * q, voll = oben - rest, l = voll * leer; v += w * Math.log(oben / (rest + l)); st.push({ voll, treib: voll - l, leer: l }); oben = rest; }
  return { v, st, dv: v / n };
}
