/* Organische Chemie – small geometry helpers shared by the organic sims (ES module).
   All coordinates in ångström. sp3 carbons: tetrahedral (109.5°), C–C 1.54 Å, C–H 1.09 Å.
   tetraFrom(p, a) → the three other tetrahedral directions at p when one bond points along the unit vector a
   (spin turns them about a, in radians). sp3Two(a, b) → the two remaining directions when two bonds a, b are given. */
import { THREE } from '../../../shared/bench3d.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const CC = 1.54, CH = 1.09, CO = 1.43, OH = 0.96, CdC = 1.34;
const TET = (() => { const s = Math.sqrt(8 / 9), y = -1 / 3; return [V(0, 1, 0), ...[0, 1, 2].map(k => V(Math.cos(k * 2 * Math.PI / 3) * s, y, Math.sin(k * 2 * Math.PI / 3) * s))]; })();

export function tetraFrom(a, spin = 0) {
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), a.clone().normalize());
  const r = new THREE.Quaternion().setFromAxisAngle(a.clone().normalize(), spin);
  return TET.slice(1).map(d => d.clone().applyQuaternion(q).applyQuaternion(r));
}
export function sp3Two(a, b) {
  const half = 54.75 * Math.PI / 180, m = a.clone().add(b).negate().normalize(), w = a.clone().cross(b).normalize();
  return [1, -1].map(s => m.clone().multiplyScalar(Math.cos(half)).addScaledVector(w, s * Math.sin(half)));
}
/** rotate the point p about the line through o with unit direction axis by the angle phi */
export function rotAbout(p, o, axis, phi) {
  return p.clone().sub(o).applyAxisAngle(axis, phi).add(o);
}

/* ---------- grow(spec): molecules from a tree ----------
   spec node: { k: key, e: element, h: 2 | 3 (sp2 / sp3, default 3), o: bond order to the parent (default 1),
                c: [children], spin (sp3: turns the free directions about the parent bond, radians),
                zig: ±1 (sp3: the first child goes into the x–y plane, to that side – planar zigzag chains),
                ghost: true (no atom: only its free direction is returned in ghosts[k] = { at, dir }, e.g. a radical),
                rz (deg: place this node by turning the parent's back-direction about z – for in-plane O–H) }
   The root sits at the origin; its first child points along root.first (default +y), the sp2 plane is the x–y plane.
   Returns { atoms: [[el, Vector3]], bonds: [[i, j, order]], keys: { key: index } } in ångström. */
const Z_ = V(0, 0, 1);
export function bondLen(a, b, o) {
  const p = [a.e, b.e].sort().join(''), sp2 = (a.h || 3) === 2 || (b.h || 3) === 2;
  if (p === 'CH') return 1.09;
  if (p === 'HO') return 0.96;
  if (p === 'HN') return 1.01;
  if (p === 'CC') return o === 2 ? 1.34 : o === 1.5 ? 1.39 : sp2 ? 1.50 : 1.54;
  if (p === 'CO') return o === 2 ? 1.21 : sp2 ? 1.34 : 1.43;
  if (p === 'CN') return 1.47;
  if (p === 'CCl') return 1.77;
  if (p === 'BrC') return 1.94;
  if (p === 'CF') return 1.35;
  return 1.5;
}
/** spin for tetraFrom(back, spin) so that its first direction lies in the x–y plane, turned from back to the given side
    (sign of the z component of back × d): chains of nodes with alternating zig = ±1 form a planar zigzag */
function zigSpin(back, side) {
  let best = 0, bv = 1e9;
  for (let a = 0; a < 360; a += 0.5) {
    const d = tetraFrom(back, a * Math.PI / 180)[0];
    if (Math.sign(back.x * d.y - back.y * d.x) !== side) continue;
    if (Math.abs(d.z) < bv) { bv = Math.abs(d.z); best = a; }
  }
  return best * Math.PI / 180;
}
export function grow(spec) {
  const atoms = [], bonds = [], keys = {}, ghosts = {};
  function put(node, pos, back, parent, order) {
    const i = atoms.length; atoms.push([node.e, pos]); if (node.k) keys[node.k] = i;
    if (parent != null) bonds.push([parent.i, i, order]);
    node.i = i;
    const ch = node.c || []; if (!ch.length) return;
    const sp2 = (node.h || 3) === 2;
    let dirs;
    if (!back) {
      const f = (node.first || V(0, 1, 0)).clone().normalize();
      dirs = [f, ...(sp2 ? [120, -120].map(a => f.clone().applyAxisAngle(Z_, a * Math.PI / 180)) : tetraFrom(f, node.spin ?? Math.PI))];
    } else dirs = sp2 ? [120, -120].map(a => back.clone().applyAxisAngle(Z_, a * Math.PI / 180)) : tetraFrom(back, node.zig ? zigSpin(back, node.zig) : node.spin || 0);
    ch.forEach((c, j) => {
      const d = c.rz != null && back ? back.clone().applyAxisAngle(Z_, c.rz * Math.PI / 180) : dirs[j];
      if (c.ghost) { ghosts[c.k] = { at: pos.clone(), dir: d.clone() }; return; }
      const o = c.o || 1;
      put(c, pos.clone().addScaledVector(d, bondLen(node, c, o)), d.clone().negate(), node, o);
    });
  }
  put(spec, V(0, 0, 0), null, null, 1);
  return { atoms, bonds, keys, ghosts };
}
const keyOf = m => { const r = []; for (const k in m.keys) r[m.keys[k]] = k; return r; };
/** blend two grown molecules (same keys = same atom) at t in 0…1: shared atoms move, atoms only in A shrink while
    flying towards sink (Vector3, Å), atoms only in B grow; bonds of A until t = 0.5, then those of B.
    Returns { atoms: [[el, x, y, z]], bonds, scale: [factor per atom] } for buildModel. */
export function blend(A, B, t, sink) {
  const kA = keyOf(A), kB = keyOf(B), out = [], scale = [], idxA = {}, idxB = {};
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  A.atoms.forEach(([e, p], i) => {
    const k = kA[i], j = k != null ? B.keys[k] : undefined;
    let q, f = 1;
    if (j != null) { q = p.clone().lerp(B.atoms[j][1], ease(t)); idxB[j] = out.length; }
    else { const u = ease(t / 0.6); q = p.clone().lerp(sink || p, u); f = 1 - u; }
    idxA[i] = out.length; out.push([e, q.x, q.y, q.z]); scale.push(f);
  });
  B.atoms.forEach(([e, p], j) => {
    if (idxB[j] != null) return;
    idxB[j] = out.length; out.push([e, p.x, p.y, p.z]); scale.push(ease((t - 0.45) / 0.55));
  });
  const bonds = t < 0.5
    ? A.bonds.filter(([i, j]) => scale[idxA[i]] > 0.6 && scale[idxA[j]] > 0.6).map(([i, j, o]) => [idxA[i], idxA[j], o])
    : B.bonds.filter(([i, j]) => scale[idxB[i]] > 0.3 && scale[idxB[j]] > 0.3).map(([i, j, o]) => [idxB[i], idxB[j], o]);
  return { atoms: out, bonds, scale };
}
