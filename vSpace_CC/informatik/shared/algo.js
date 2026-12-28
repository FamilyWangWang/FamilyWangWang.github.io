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
