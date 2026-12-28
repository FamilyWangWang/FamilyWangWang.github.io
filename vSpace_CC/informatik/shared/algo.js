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
