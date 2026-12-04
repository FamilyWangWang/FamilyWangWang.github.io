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
