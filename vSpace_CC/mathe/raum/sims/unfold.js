/* Raumgeometrie – Wege auf der Oberfläche eines Quaders, durch Abwickeln (pure ES module, no DOM).
   Box [0, D0] × [0, D1] × [0, D2]. A face is { a: axis, s: 0 | 1 } (the plane x_a = s · D_a).
   unfold(D, faces) puts every face of the sequence into the plane of the first one (each one rolled over the
   shared edge of its predecessor). geodesic(D, faces, A, B) is the straight line from A to B in that net, checked to
   really cross every shared edge in order; it returns its 3D polyline on the box and its length (or null). */
const sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
const add = (p, q) => [p[0] + q[0], p[1] + q[1], p[2] + q[2]];
const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
const len = p => Math.sqrt(dot(p, p));
const mul = (m, p) => [m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2], m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2], m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2]];
const mm = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
export const normal = f => { const n = [0, 0, 0]; n[f.a] = f.s ? 1 : -1; return n; };
/** rotation by ±90° about axis c, the sign chosen so that it takes normal nG to nF */
function rot90(c, nG, nF) {
  for (const sg of [1, -1]) {
    const R = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], i = (c + 1) % 3, j = (c + 2) % 3;
    R[i][i] = 0; R[j][j] = 0; R[j][i] = sg; R[i][j] = -sg; // e_i → sg·e_j, e_j → −sg·e_i
    const v = mul(R, nG);
    if (Math.abs(v[0] - nF[0]) + Math.abs(v[1] - nF[1]) + Math.abs(v[2] - nF[2]) < 1e-9) return R;
  }
  throw new Error('faces not adjacent');
}
/** affine maps (p → R·p + t) of each face into the plane of faces[0] */
export function unfold(D, faces) {
  const maps = [{ R: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], t: [0, 0, 0] }];
  for (let k = 1; k < faces.length; k++) {
    const F = faces[k - 1], G = faces[k];
    if (F.a === G.a) throw new Error('faces not adjacent');
    const c = 3 - F.a - G.a, P = [0, 0, 0]; P[F.a] = F.s * D[F.a]; P[G.a] = G.s * D[G.a];
    const Rr = rot90(c, normal(G), normal(F)); // p → Rr·(p − P) + P
    const prev = maps[k - 1], R = mm(prev.R, Rr);
    const t = add(mul(prev.R, sub(P, mul(Rr, P))), prev.t);
    maps.push({ R, t });
  }
  return maps;
}
export const apply = (m, p) => add(mul(m.R, p), m.t);
/** the shared edge of two adjacent faces: two end points */
export function edgeOf(D, F, G) {
  const c = 3 - F.a - G.a, P = [0, 0, 0]; P[F.a] = F.s * D[F.a]; P[G.a] = G.s * D[G.a];
  const Q = P.slice(); Q[c] = D[c];
  return [P, Q];
}
export function onFace(D, f, p, eps = 1e-9) {
  if (Math.abs(p[f.a] - f.s * D[f.a]) > eps) return false;
  for (let i = 0; i < 3; i++) if (p[i] < -eps || p[i] > D[i] + eps) return false;
  return true;
}
/** straight line in the net from A (on faces[0]) to B (on the last face) */
export function geodesic(D, faces, A, B) {
  const maps = unfold(D, faces), Bn = apply(maps[maps.length - 1], B), d = sub(Bn, A), L = len(d);
  if (L < 1e-12) return null;
  const pts = [A];
  let tPrev = -1e-9;
  for (let k = 1; k < faces.length; k++) {
    const [P, Q] = edgeOf(D, faces[k - 1], faces[k]), Pn = apply(maps[k], P), Qn = apply(maps[k], Q), e = sub(Qn, Pn);
    // solve A + t·d = Pn + u·e (in the plane): least squares on the 3 coordinates
    const w = sub(Pn, A), dd = dot(d, d), ee = dot(e, e), de = dot(d, e);
    const det = dd * ee - de * de; if (Math.abs(det) < 1e-12) return null;
    const t = (dot(w, d) * ee - dot(w, e) * de) / det, u = (dot(w, d) * de - dot(w, e) * dd) / det;
    const miss = len(sub(add(A, d.map(x => x * t)), add(Pn, e.map(x => x * u))));
    if (miss > 1e-7 || u < -1e-9 || u > 1 + 1e-9 || t < tPrev || t > 1 + 1e-9) return null;
    tPrev = t;
    pts.push(add(P, sub(Q, P).map(x => x * u)));
  }
  pts.push(B);
  return { pts, L, maps };
}
const FACES = [0, 1, 2].flatMap(a => [{ a, s: 0 }, { a, s: 1 }]);
/** every valid straight net path from A to B over at most maxF faces (no face twice), shortest first */
export function allGeodesics(D, A, B, maxF = 6) {
  const out = [], starts = FACES.filter(f => onFace(D, f, A)), ends = FACES.filter(f => onFace(D, f, B));
  const isEnd = f => ends.some(g => g.a === f.a && g.s === f.s);
  const rec = seq => {
    const last = seq[seq.length - 1];
    if (isEnd(last)) { const g = geodesic(D, seq, A, B); if (g) out.push({ faces: seq.slice(), L: g.L }); }
    if (seq.length >= maxF) return;
    FACES.forEach(f => { if (f.a !== last.a && !seq.some(g => g.a === f.a && g.s === f.s)) { seq.push(f); rec(seq); seq.pop(); } });
  };
  starts.forEach(f => rec([f]));
  return out.sort((x, y) => x.L - y.L);
}
