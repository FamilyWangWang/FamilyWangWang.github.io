/* Computing – a tiny neural network, trained in the browser (ES module, no imports).  Used by rechner/sims/neuron3d.js.
   FRUECHTE  [width, height, isPear] in cm;  fehler(w, s) = wrong answers of the rule "pear if height − w · width > s"
   einNeuron(rounds) → { p(x, y), err }   one neuron learning the fruits by gradient descent, starting from a bad guess
   PUNKTE    [x, y, inside] with x, y in −1…1: class 1 in the middle, class 0 around it
   netz(hidden, rounds) → { p(x, y), err }  hidden tanh neurons and one output neuron, full-batch Adam, fixed start values
   Everything is deterministic and cached. */
const zufall = seed => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const sig = z => 1 / (1 + Math.exp(-Math.max(-40, Math.min(40, z))));
export const FRUECHTE = (() => { const r = zufall(5), F = []; for (let i = 0; i < 14; i++) { const b = 6 + 4 * (i + 0.5) / 14; F.push([b, b * 0.9 + (r() - 0.5) * 0.9, 0]); } for (let i = 0; i < 14; i++) { const b = 5 + 3 * (i + 0.5) / 14; F.push([b, b * 1.4 + 0.2 + (r() - 0.5) * 0.9, 1]); } return F; })();
export const fehler = (w, s) => FRUECHTE.filter(([b, h, k]) => (h - w * b > s ? 1 : 0) !== k).length;
const cache = new Map(), merke = (key, f) => { if (!cache.has(key)) cache.set(key, f()); return cache.get(key); };
export const einNeuron = runden => merke('e' + runden, () => {
  let a = 1.2, b = 0.2, c = 0; const n = FRUECHTE.length, X = FRUECHTE.map(([x, y, k]) => [(x - 7.5) / 2, (y - 8.5) / 2, k]);
  for (let t = 0; t < runden; t++) { let da = 0, db = 0, dc = 0; for (const [x, y, k] of X) { const d = sig(a * x + b * y + c) - k; da += d * x; db += d * y; dc += d; } a -= 0.9 * da / n; b -= 0.9 * db / n; c -= 0.9 * dc / n; }
  const p = (x, y) => sig(a * (x - 7.5) / 2 + b * (y - 8.5) / 2 + c); return { p, err: FRUECHTE.filter(([x, y, k]) => (p(x, y) > 0.5 ? 1 : 0) !== k).length };
});
export const PUNKTE = (() => { const P = []; for (let i = 0; i < 16; i++) { const a = i * 2.39996, r = 0.36 * Math.sqrt((i + 0.5) / 16); P.push([r * Math.cos(a), r * Math.sin(a), 1]); } for (let i = 0; i < 28; i++) { const a = i * 2 * Math.PI / 28, r = 0.74 + 0.12 * Math.sin(i * 5.1); P.push([r * Math.cos(a), r * Math.sin(a), 0]); } return P; })();
export const netz = (H, runden) => merke(H + ':' + runden, () => {
  const r = zufall(11 + H), n = 4 * H + 1, W = Array.from({ length: n }, () => (r() - 0.5) * 1.6), m = new Array(n).fill(0), v = new Array(n).fill(0);
  const lauf = (x, y) => { const h = []; let z = W[4 * H]; for (let i = 0; i < H; i++) { h[i] = Math.tanh(W[4 * i] * x + W[4 * i + 1] * y + W[4 * i + 2]); z += W[4 * i + 3] * h[i]; } return [sig(z), h]; };
  for (let t = 1; t <= runden; t++) { const g = new Array(n).fill(0); for (const [x, y, k] of PUNKTE) { const [p, h] = lauf(x, y), d = (p - k) / PUNKTE.length; g[4 * H] += d; for (let i = 0; i < H; i++) { const e = d * W[4 * i + 3] * (1 - h[i] * h[i]); g[4 * i] += e * x; g[4 * i + 1] += e * y; g[4 * i + 2] += e; g[4 * i + 3] += d * h[i]; } } for (let j = 0; j < n; j++) { m[j] = 0.9 * m[j] + 0.1 * g[j]; v[j] = 0.999 * v[j] + 0.001 * g[j] * g[j]; W[j] -= 0.03 * (m[j] / (1 - 0.9 ** t)) / (Math.sqrt(v[j] / (1 - 0.999 ** t)) + 1e-8); } }
  const p = (x, y) => lauf(x, y)[0]; return { p, err: PUNKTE.filter(([x, y, k]) => (p(x, y) > 0.5 ? 1 : 0) !== k).length };
});
