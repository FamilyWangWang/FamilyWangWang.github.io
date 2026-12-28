/* Computing – pure algorithms shared by the sims (no 3D, no language), so that they can be tested in Node. */

/* ---- searching: 31 ascending numbers, the wanted one is number 23 ---- */
export const WERTE = (() => { const w = []; let v = 4; for (let i = 0; i < 31; i++) { w.push(v); v += [2, 5, 3, 1, 4][i % 5]; } return w; })();
export const ZIEL = 23;
/** halving: list of { lo, hi, m } (numbers 1…n) until the box z is found */
export function halbieren(n, z) { const r = []; let lo = 1, hi = n; while (lo <= hi) { const m = (lo + hi) >> 1; r.push({ lo, hi, m }); if (m === z) break; if (m < z) lo = m + 1; else hi = m - 1; } return r; }
export const maxFragen = n => Math.floor(Math.log2(n)) + 1;

/* ---- parity ---- */
export const REIHE = [1, 0, 0, 1, 1, 0, 1, 0], KIPP = [2, 5, 0, 6];          // seven data cards + one check card: four black ones
export const reihe = n => REIHE.map((b, i) => (KIPP.slice(0, n).includes(i) ? 1 - b : b));
export const GITTER = (() => { const d = [[1, 0, 1, 1, 0], [0, 1, 1, 0, 0], [1, 1, 0, 1, 0], [0, 0, 1, 0, 1], [1, 0, 0, 1, 1]], g = d.map(r => [...r, r.reduce((a, b) => a ^ b)]); g.push([0, 1, 2, 3, 4, 5].map(c => g.reduce((a, r) => a ^ r[c], 0))); return g; })();
export const FEHLER = [3, 1];                                                // row, column (from 0)
export const gitter = () => GITTER.map((r, i) => r.map((b, j) => (i === FEHLER[0] && j === FEHLER[1] ? 1 - b : b)));

/* ---- towers of Hanoi: state 'abc' = peg of disc 1 (small) … n ---- */
export function hanoi(n, a = 0, b = 2, c = 1) { return n ? [...hanoi(n - 1, a, c, b), [a, b], ...hanoi(n - 1, c, b, a)] : []; }
/** three pegs, each a string of disc numbers from bottom to top; returns the new pegs or null if the move is not allowed */
export function zug(t, a, b) { const p = t.split('|'), s = p[a].slice(-1); if (!s || (p[b] && +p[b].slice(-1) < +s)) return null; p[a] = p[a].slice(0, -1); p[b] += s; return p.join('|'); }

/* ---- shortest way: minutes on the roads ---- */
export const KANTEN = [['S', 'A', 2], ['S', 'B', 4], ['S', 'Z', 13], ['A', 'C', 3], ['A', 'D', 6], ['C', 'E', 2], ['C', 'Z', 9], ['B', 'D', 3], ['D', 'Z', 4], ['E', 'Z', 8]];
export const kanten = stau => KANTEN.map(([a, b, w]) => [a, b, w + (stau && a === 'B' && b === 'D' ? 4 : 0)]);
export function zeiten(stau) { const K = kanten(stau), d = { S: 0 }, von = {}, fertig = new Set(); for (;;) { const u = Object.keys(d).filter(x => !fertig.has(x)).sort((a, b) => d[a] - d[b])[0]; if (!u) return { d, von }; fertig.add(u); K.forEach(([a, b, w]) => [[a, b], [b, a]].forEach(([p, q]) => { if (p === u && !(d[q] <= d[u] + w)) { d[q] = d[u] + w; von[q] = u; } })); } }
export function bester(stau) { const { von } = zeiten(stau), r = ['Z']; while (r[0] !== 'S') r.unshift(von[r[0]]); return r; }
export function gierig(stau) { const r = ['S'], K = kanten(stau); while (r.at(-1) !== 'Z') { const u = r.at(-1), n = K.flatMap(([a, b, w]) => (a === u ? [[b, w]] : b === u ? [[a, w]] : [])).filter(([x]) => !r.includes(x)).sort((x, y) => x[1] - y[1])[0]; r.push(n[0]); } return r; }
export const dauer = (r, stau) => { let s = 0; for (let i = 1; i < r.length; i++) s += kanten(stau).find(([a, b]) => (a === r[i - 1] && b === r[i]) || (b === r[i - 1] && a === r[i]))[2]; return s; };

/* ---- robot on 6 × 6 squares: v forward, l left, r right; direction 0 north, 1 east, 2 south, 3 west ---- */
export const KISTEN = ['0,3', '1,3', '3,3', '3,2', '1,1', '4,4'], FAHNE = [3, 1], START = [0, 5];
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
export const frei = (x, y, k) => x >= 0 && x < 6 && y >= 0 && y < 6 && !k.includes(x + ',' + y);
/** states after every command: [x, y, direction, bumped] */
export function laufe(prog, k = []) { let [x, y] = START, r = 0; const o = [[x, y, r, false]]; for (const c of prog) { let b = false; if (c === 'l') r = (r + 3) % 4; else if (c === 'r') r = (r + 1) % 4; else if (frei(x + DX[r], y + DY[r], k)) { x += DX[r]; y += DY[r]; } else b = true; o.push([x, y, r, b]); } return o; }
/** rule: is the square ahead blocked? turn right, otherwise go forward */
export function waechter(n, k = []) { let p = ''; for (let i = 0; i < n; i++) { const [x, y, r] = laufe(p, k).at(-1); p += frei(x + DX[r], y + DY[r], k) ? 'v' : 'r'; } return p; }

/* ---- Huffman tree for the word ANANASBANANE: A 5, N 4, S 1, B 1, E 1 (12 letters) ---- */
export const WORT = 'ANANASBANANE';
/** joins the two rarest each time; leaves { z, n }, nodes { n, l, r }; list of all states of the forest */
export function huffman(wort = WORT) { const c = {}; [...wort].forEach(x => { c[x] = (c[x] || 0) + 1; }); let W = Object.keys(c).map(z => ({ z, n: c[z] })).sort((a, b) => b.n - a.n || a.z.localeCompare(b.z)); const S = [W]; while (W.length > 1) { const r = W.at(-1), l = W.at(-2), k = { n: l.n + r.n, l, r }; W = [...W.slice(0, -2)]; const i = W.findIndex(x => x.n < k.n); W.splice(i < 0 ? W.length : i, 0, k); S.push(W); } return S; }
export function codes(k = huffman().at(-1)[0], p = '', o = {}) { if (k.z) o[k.z] = p; else { codes(k.l, p + '0', o); codes(k.r, p + '1', o); } return o; }

/* ---- maze: '#' wall, S start, Z goal; search with a queue (breadth) or a stack (depth) ---- */
export const LABY = ['###########', '#S..#.....#', '#.#.#.###.#', '#.#...#...#', '#.#####.#.#', '#.......#.#', '#.#####.###', '#.#...#...#', '#.#.#.###.#', '#...#....Z#', '###########'];
const suche = c => { for (let y = 0; y < LABY.length; y++) { const x = LABY[y].indexOf(c); if (x >= 0) return [x, y]; } return null; };
export const LS = suche('S'), LZ = suche('Z'), TUER = ['8,9', '9,8'];       // the two cells next to the goal, closed if zu
/** art 'b' breadth first (queue) | 't' depth first (stack): order of visited cells until the goal, and the way found */
export function labyrinth(art, zu = false) { const K = p => p.join(), offen = [[LS, null]], von = {}, folge = []; while (offen.length) { const [p, v] = art === 'b' ? offen.shift() : offen.pop(); if (K(p) in von) continue; von[K(p)] = v; folge.push(p); if (K(p) === K(LZ)) break; for (const [dx, dy] of art === 'b' ? [[1, 0], [0, 1], [-1, 0], [0, -1]] : [[0, -1], [-1, 0], [0, 1], [1, 0]]) { const q = [p[0] + dx, p[1] + dy]; if (LABY[q[1]][q[0]] !== '#' && !(zu && TUER.includes(K(q))) && !(K(q) in von)) offen.push([q, p]); } } const weg = [LZ]; while (weg[0] && von[K(weg[0])]) weg.unshift(von[K(weg[0])]); return { folge, weg: K(weg[0]) === K(LS) ? weg : null }; }

/* ---- Game of Life on an endless plane: cells as 'x,y' ---- */
export const MUSTER = { block: [[0, 0], [1, 0], [0, 1], [1, 1]], blinker: [[-1, 0], [0, 0], [1, 0]], gleiter: [[0, -1], [1, 0], [-1, 1], [0, 1], [1, 1]], paar: [[0, 0], [1, 0]], winkel: [[0, 0], [1, 0], [0, 1]] };
export function leben(Z) { const S = new Set(Z.map(p => p.join())), n = {}; Z.forEach(([x, y]) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (a || b) { const k = x + a + ',' + (y + b); n[k] = (n[k] || 0) + 1; } }); return Object.keys(n).filter(k => n[k] === 3 || (n[k] === 2 && S.has(k))).map(k => k.split(',').map(Number)); }
export const generation = (m, g) => { let Z = MUSTER[m]; for (let i = 0; i < g; i++) Z = leben(Z); return Z; };

/* ---- tiny processor: memory cells; program adds cells 6 and 7 into 8 and stops ---- */
export const PROG = [['L', 6], ['A', 7], ['S', 8], ['H', 0]], WERTE_M = { 6: 12, 7: 30, 8: 0 };
/** the same with a jump: cell 6 grows by 5 in every lap of 12 beats */
export const PROG2 = [['L', 6], ['A', 7], ['S', 6], ['J', 0]], WERTE_M2 = { 6: 0, 7: 5, 8: 0 };
/** state after n phases; three phases (fetch, decode, execute) for every command */
export function prozessor(n, prog = PROG, mem = WERTE_M) { const s = { pc: 0, ir: null, akku: 0, mem: { ...mem }, halt: false, phase: 0, takt: 0 }; for (let i = 0; i < n && !s.halt; i++) { s.takt++; s.phase = i % 3 + 1; if (s.phase === 1) { s.ir = prog[s.pc]; s.pc++; } else if (s.phase === 3) { const [o, a] = s.ir; if (o === 'L') s.akku = s.mem[a]; else if (o === 'A') s.akku += s.mem[a]; else if (o === 'S') s.mem[a] = s.akku; else if (o === 'J') s.pc = a; else s.halt = true; } } return s; }

/* ---- reinforcement learning: 4 × 5 field, start bottom left, cheese top right, two traps ---- */
export const FB = 5, FH = 4, FALLEN = ['2,1', '2,2'], KAESE = '4,0', KNEU = '4,3', LSTART = [0, 3];
const ZUFALL = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
/** Q-learning: cheese +10, trap −10, every step −0.1…; returns the table and the steps of each attempt */
export function lerne(versuche, seed = 3, kaese = KAESE, Q = {}) { Q = JSON.parse(JSON.stringify(Q)); const q = k => (Q[k] = Q[k] || [0, 0, 0, 0]), r = ZUFALL(seed), len = []; for (let v = 0; v < versuche; v++) { let [x, y] = LSTART, n = 0; const eps = Math.max(0, 0.5 - v / 100); while (n < 200) { const k = x + ',' + y, a = r() < eps ? Math.floor(r() * 4) : (w => { const m = Math.max(...w), c = [0, 1, 2, 3].filter(i => w[i] === m); return c[Math.floor(r() * c.length)]; })(q(k)); let nx = x + DX[a], ny = y + DY[a]; if (nx < 0 || nx >= FB || ny < 0 || ny >= FH) { nx = x; ny = y; } const z = nx + ',' + ny, ziel = z === kaese, tot = FALLEN.includes(z), lohn = ziel ? 10 : tot ? -10 : -0.1; q(k)[a] += 0.5 * (lohn + (ziel || tot ? 0 : 0.9 * Math.max(...q(z))) - q(k)[a]); n++; x = nx; y = ny; if (ziel || tot) { len.push(ziel ? n : -n); break; } } if (len.length <= v) len.push(0); } return { Q, len }; }
/** the way the learned table takes, without trying anything out (at most 12 steps) */
export function gelernterWeg(Q, kaese = KAESE) { let [x, y] = LSTART; const w = [[x, y]]; for (let i = 0; i < 12; i++) { const v = Q[x + ',' + y]; if (!v || Math.max(...v) === Math.min(...v)) break; const a = v.indexOf(Math.max(...v)), nx = x + DX[a], ny = y + DY[a]; if (nx < 0 || nx >= FB || ny < 0 || ny >= FH) break; x = nx; y = ny; w.push([x, y]); if (x + ',' + y === kaese || FALLEN.includes(x + ',' + y)) break; } return w; }

/* ---- sampling: a tone of 800 Hz; the slowest tone through all samples taken fs times per second ---- */
export const TON = 800;
export const gehoert = fs => { const k = Math.round(TON / fs); return fs === 2 * TON ? 0 : TON - k * fs; };       // signed; 0 = silence
export const stufe = (y, b) => { const n = 2 ** b - 1; return Math.round((y + 1) / 2 * n) / n * 2 - 1; };           // y −1…1 on 2^b levels

/* ---- four-bit numbers with a sign: pattern 0…15 → −8…7 ---- */
export const mitVz = z => (z > 7 ? z - 16 : z);

/* ---- colouring: neighbours as pairs; first free colour in the given order ---- */
export const KARTEN = { sechs: { n: 7, k: [0, 1, 2, 3, 4, 5].flatMap(i => [[i, (i + 1) % 6], [i, 6]]) }, fuenf: { n: 6, k: [0, 1, 2, 3, 4].flatMap(i => [[i, (i + 1) % 5], [i, 5]]) }, reihe: { n: 4, k: [[0, 1], [1, 2], [2, 3]] } };
export const konflikte = (K, f) => K.k.filter(([a, b]) => f[a] >= 0 && f[a] === f[b]);
export function gierigFarben(K, folge) { const f = Array(K.n).fill(-1); folge.forEach(i => { const v = K.k.filter(p => p.includes(i)).map(([a, b]) => f[a === i ? b : a]); let c = 0; while (v.includes(c)) c++; f[i] = c; }); return f; }
/** smallest number of colours, by trying everything */
export function minFarben(K) { for (let m = 1; ; m++) { const f = Array(K.n).fill(-1), los = i => { if (i === K.n) return true; for (let c = 0; c < m; c++) { f[i] = c; if (!konflikte(K, f).length && los(i + 1)) return true; } f[i] = -1; return false; }; if (los(0)) return m; } }

/* ---- fingerprint of 16 bits (a toy) and a chain of blocks ---- */
export function abdruck(t) { let h = 0x811c9dc5; for (let r = 0; r < 2; r++) for (const c of t) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; h ^= h >>> 13; } h = Math.imul(h ^ (h >>> 15), 0x85ebca6b) >>> 0; return ((h >>> 16) ^ h) & 0xffff; }
export const hex4 = x => x.toString(16).toUpperCase().padStart(4, '0');
/** t = texts; alt = stored fingerprints of the previous block; returns own fingerprint of every block and whether the link to it is intact */
export const kette = (t, alt) => { const e = t.map((x, i) => abdruck(x + '|' + hex4(alt[i]))); return e.map((x, i) => ({ alt: alt[i], eigen: x, ok: i === 0 || alt[i] === e[i - 1] })); };
export const verkette = t => { const a = [0]; t.forEach((x, i) => a.push(abdruck(x + '|' + hex4(a[i])))); return a.slice(0, t.length); };

/* ---- search tree ---- */
export const MISCH = [4, 2, 6, 1, 3, 5, 7], SORT = [1, 2, 3, 4, 5, 6, 7];
/** nodes { v, d (level from 1), l, r, p } in the order of insertion */
export function suchbaum(L) { const N = []; L.forEach(v => { const k = { v, d: 1, l: null, r: null, p: null }; let q = N[0]; while (q) { const s = v < q.v ? 'l' : 'r'; k.d = q.d + 1; if (!q[s]) { q[s] = k; k.p = q; q = null; } else q = q[s]; } N.push(k); }); return N; }
export const suchweg = (N, v) => { const w = []; let q = N[0]; while (q) { w.push(q.v); q = v === q.v ? null : v < q.v ? q.l : q.r; } return w; };
export const lesen = q => (q ? [...lesen(q.l), q.v, ...lesen(q.r)] : []);

/* ---- knapsack: 10 kg; [kg, euros] ---- */
export const DINGE = [[6, 30], [5, 24], [5, 23], [3, 9]], MAXKG = 10;
export const pack = m => DINGE.reduce((a, [g, w], i) => ((m >> i) & 1 ? [a[0] + g, a[1] + w] : a), [0, 0]);
export function packGierig() { let m = 0; DINGE.map(([g, w], i) => [w / g, i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (pack(m | 1 << i)[0] <= MAXKG) m |= 1 << i; }); return m; }
export const packBest = () => [...Array(2 ** DINGE.length).keys()].filter(m => pack(m)[0] <= MAXKG).sort((a, b) => pack(b)[1] - pack(a)[1])[0];

/* ---- round trip through seven towns (units of 10 km) ---- */
export const ORTE = [[0, 0], [2, 3], [5, 4], [8, 3], [9, 0], [6, 1], [3, 1]];
export const strecke = r => r.reduce((s, a, i) => { const p = ORTE[a], q = ORTE[r[(i + 1) % r.length]]; return s + Math.hypot(p[0] - q[0], p[1] - q[1]); }, 0);
export function naechster() { const r = [0], o = new Set([1, 2, 3, 4, 5, 6]); while (o.size) { const p = ORTE[r.at(-1)], n = [...o].sort((a, b) => Math.hypot(ORTE[a][0] - p[0], ORTE[a][1] - p[1]) - Math.hypot(ORTE[b][0] - p[0], ORTE[b][1] - p[1]))[0]; r.push(n); o.delete(n); } return r; }
export function rundBest() { let b = null, l = 1e9; const los = (r, o) => { if (!o.length) { const s = strecke(r); if (s < l - 1e-9) { l = s; b = r; } return; } o.forEach(x => los([...r, x], o.filter(y => y !== x))); }; los([0], [1, 2, 3, 4, 5, 6]); return b; }
const krz = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < -1e-9 && o(c, d, a) * o(c, d, b) < -1e-9; };
/** pairs of legs i < j that cross */
export function kreuzungen(r) { const n = r.length, o = []; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1) && krz(ORTE[r[i]], ORTE[r[i + 1]], ORTE[r[j]], ORTE[r[(j + 1) % n]])) o.push([i, j]); return o; }
/** untangle the first crossing: turn the part in between round */
export const entwirre = r => { const k = kreuzungen(r)[0]; if (!k) return r; const [i, j] = k; return [...r.slice(0, i + 1), ...r.slice(i + 1, j + 1).reverse(), ...r.slice(j + 1)]; };
export const reisen = n => { let f = 1; for (let i = 2; i < n; i++) f *= i; return f / 2; };                       // (n − 1)! / 2

/* ---- cheapest cable network: seven villages, possible cables [a, b, cost in 1000 euros] ---- */
export const DORF = [[1, 1], [4, 0], [8, 1], [0, 4], [4.4, 3.4], [8.4, 5], [3.4, 6.4]];
export const KABEL = [[0, 1, 32], [0, 3, 31], [0, 4, 45], [1, 2, 43], [1, 4, 35], [2, 4, 47], [2, 5, 41], [3, 4, 46], [3, 6, 42], [4, 5, 44], [4, 6, 33]];
const wurzel = (P, i) => { while (P[i] !== i) i = P[i]; return i; };
/** all cables by price with 'ja' (built) or 'nein' (both ends already connected), sum so far and number of separate parts */
export function kruskal() { const P = DORF.map((_, i) => i); let s = 0, t = DORF.length; return [...KABEL].sort((a, b) => a[2] - b[2]).map(k => { const a = wurzel(P, k[0]), b = wurzel(P, k[1]), ja = a !== b; if (ja) { P[a] = b; s += k[2]; t--; } return { k, ja, summe: s, teile: t }; }); }
/** costs of all networks that connect everything with six cables */
export function alleNetze() { const o = [], n = KABEL.length; for (let m = 0; m < 1 << n; m++) { let c = 0, s = 0; const P = DORF.map((_, i) => i); let ok = true; for (let i = 0; i < n && ok; i++) if ((m >> i) & 1) { c++; s += KABEL[i][2]; const a = wurzel(P, KABEL[i][0]), b = wurzel(P, KABEL[i][1]); if (a === b) ok = false; else P[a] = b; } if (ok && c === DORF.length - 1) o.push(s); } return o.sort((a, b) => a - b); }

/* ---- line follower: line y = spur(x); rule 'blind' | 'hart' | 'weich', reaction delay in steps of 0.02 s; positions [x, y, heading] ---- */
export const spur = x => 0.55 * Math.sin(1.25 * x) + 0.2 * Math.sin(2.6 * x);
const steig = x => 0.6875 * Math.cos(1.25 * x) + 0.52 * Math.cos(2.6 * x), kru = x => { const d2 = -0.859375 * Math.sin(1.25 * x) - 1.352 * Math.sin(2.6 * x), s = steig(x); return d2 / (1 + s * s) ** 1.5; };
export function linie(regel, traege, n = 420) { const dt = 0.02, v = 0.7, W = 3.2, o = [[0, 0, Math.atan(steig(0))]], M = []; let bx = 0; for (let i = 0; i < n; i++) { let [x, y, h] = o[i]; const fx = x + 0.1 * Math.cos(h), fy = y + 0.1 * Math.sin(h), e = (fy - spur(fx)) / Math.sqrt(1 + steig(fx) ** 2); M.push(e); const m = M[Math.max(0, i - traege)]; let w; if (regel === 'blind') { w = v * kru(bx) - 0.045; bx += v * dt * Math.cos(Math.atan(steig(bx))); } else w = (regel === 'hart' ? (m > 0 ? -W : W) : Math.max(-W, Math.min(W, -22 * m))) - (regel === 'blind' ? 0 : 0.045); h += w * dt; o.push([x + v * dt * Math.cos(h), y + v * dt * Math.sin(h), h]); } return o; }
export const abstand = ([x, y]) => { let b = 9; for (let u = x - 1; u < x + 1; u += 0.02) b = Math.min(b, Math.hypot(u - x, spur(u) - y)); return b; };

/* ---- one core: three programs [ms]; slices of q ms; returns pieces [program, from, to] and the finishing times ---- */
export const AUFG = [80, 20, 10];
export function planen(q) { const r = [...AUFG], S = [], f = []; let t = 0; while (r.some(x => x > 0)) for (let i = 0; i < 3; i++) if (r[i] > 0) { const d = Math.min(q, r[i]); S.push([i, t, t + d]); t += d; r[i] -= d; if (!r[i]) f[i] = t; } return { S, f }; }
/** five at a table; fork i lies left of person i, fork i + 1 right; state per step: owner of each fork (−1 free), who eats, who is finished */
export function tisch(anders) { const G = Array(5).fill(-1), satt = new Set(), o = [{ G: [...G], isst: [], satt: [] }], erst = i => (anders && i === 4 ? 0 : i), zweit = i => (anders && i === 4 ? 4 : (i + 1) % 5); for (let i = 0; i < 5; i++) if (G[erst(i)] < 0) G[erst(i)] = i; o.push({ G: [...G], isst: [], satt: [] }); for (let n = 0; n < 5; n++) { let e = -1; for (let i = 4; i >= 0 && e < 0; i--) if (!satt.has(i)) { const a = G[erst(i)] === i || G[erst(i)] < 0, b = G[zweit(i)] < 0; if (a && b) e = i; } if (e < 0) { o.push({ G: [...G], isst: [], satt: [...satt] }); continue; } G[erst(e)] = G[zweit(e)] = e; o.push({ G: [...G], isst: [e], satt: [...satt] }); G[erst(e)] = G[zweit(e)] = -1; satt.add(e); } o.push({ G: [...G], isst: [], satt: [...satt] }); return o; }

/* ---- cache: table 8 × 8 stored row by row, blocks of 4 numbers, room for g blocks, the longest unused one goes ---- */
export function cache(spalten, g) { const L = []; let f = 0; return [...Array(64).keys()].map(i => { const z = spalten ? i % 8 : i >> 3, s = spalten ? i >> 3 : i % 8, b = (z * 8 + s) >> 2, j = L.indexOf(b), da = j >= 0; if (da) L.splice(j, 1); else { f++; if (L.length >= g) L.shift(); } L.push(b); return { z, s, b, da, fehl: f, inhalt: [...L] }; }); }

const zuf = seed => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/* ---- groups without a teacher (k-means): 24 songs [speed, loudness] 0…10 ---- */
export const LIEDER = (() => { const r = zuf(7), P = []; [[2.2, 2.6], [7.6, 2.9], [5.2, 8]].forEach(([x, y]) => { for (let i = 0; i < 8; i++) { const a = 2 * Math.PI * r(), d = 1.5 * Math.sqrt(r()); P.push([x + d * Math.cos(a), y + d * Math.sin(a)]); } }); return P; })();
const naeher = (C, p) => C.map((c, i) => [Math.hypot(c[0] - p[0], c[1] - p[1]), i]).sort((a, b) => a[0] - b[0])[0];
/** list of states { C centres, z group of every song, s sum of squared distances }: assign, move, assign, … until nothing changes */
export function gruppen(C0) { let C = C0.map(c => [...c]); const o = []; for (let n = 0; n < 40; n++) { const N = LIEDER.map(p => naeher(C, p)), z = N.map(x => x[1]); o.push({ C: C.map(c => [...c]), z, s: N.reduce((a, x) => a + x[0] ** 2, 0) }); const D = C.map((c, i) => { const m = LIEDER.filter((_, j) => z[j] === i); return m.length ? [0, 1].map(d => m.reduce((a, p) => a + p[d], 0) / m.length) : c; }); if (D.every((d, i) => Math.hypot(d[0] - C[i][0], d[1] - C[i][1]) < 1e-9)) break; C = D; } return o; }
export function besteGruppen(k) { const r = zuf(3); let b = null; for (let n = 0; n < 150; n++) { const S = new Set(); while (S.size < k) S.add(Math.floor(r() * LIEDER.length)); const e = gruppen([...S].map(i => LIEDER[i])).at(-1); if (!b || e.s < b.s - 1e-9) b = e; } return b; }

/* ---- picture filters on a 12 × 12 picture, brightness 0…9 ---- */
export const BILD = Array.from({ length: 12 }, (_, z) => Array.from({ length: 12 }, (_, s) => (z >= 3 && z <= 8 && s >= 3 && s <= 8 ? 8 : 1)));
export const STOER = BILD.map((r, z) => r.map((v, s) => ((z === 1 && s === 9) || (z === 10 && s === 2) ? 9 : z === 6 && s === 5 ? 0 : v)));
export const fenster = (B, z, s) => [-1, 0, 1].flatMap(a => [-1, 0, 1].map(b => B[Math.max(0, Math.min(11, z + a))][Math.max(0, Math.min(11, s + b))]));
export const rechne = { nichts: F => F[4], weich: F => F.reduce((a, b) => a + b, 0) / 9, kante: F => Math.min(9, Math.abs(9 * F[4] - F.reduce((a, b) => a + b, 0)) / 3), mitte: F => [...F].sort((a, b) => a - b)[4] };
export const filtern = (B, art) => B.map((r, z) => r.map((_, s) => rechne[art](fenster(B, z, s))));

/* ---- next word: K cat, M mouse, E duck, j chases, s sees, l sleeps, u and, . ---- */
export const TEXT = 'K j M . M s K u E l . K j M u M s K . E s K . K l . M s E . K j E .'.split(' ');
export const folgt = w => { const c = {}; TEXT.forEach((x, i) => { if (x === w && i + 1 < TEXT.length) c[TEXT[i + 1]] = (c[TEXT[i + 1]] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1]); };
export function schreibe(start, n, seed) { const r = seed ? zuf(seed) : null, o = [start]; while (o.length < n) { const f = folgt(o.at(-1)), S = f.reduce((a, x) => a + x[1], 0); let u = r ? r() * S : 0, w = f[0][0]; if (r) for (const [x, c] of f) { if (u < c) { w = x; break; } u -= c; } o.push(w); } return o; }
