/* Geografie – small things for models with people (ES module), used with the k of mathe/idee/sims/kit3d.js.
   haus(k, x, y, z, s, wand, dach)  little house, base at y, s = size (1 ≈ 0.07 wide);  baum(k, x, y, z, s)  round tree
   regen(k, n, x0, x1, y0, y1, z)   falling drops → { step(t) }  (call in frame with a running time) */
import { THREE } from '../../mathe/idee/sims/kit3d.js';
import { wuerfel as W } from './relief.js';
export function haus(k, x, y, z, s = 1, wand = 0xe8d9bc, dach = 0xa8492c) { k.box(0.07 * s, 0.05 * s, 0.06 * s, wand, x, y + 0.025 * s, z); const d = k.add(new THREE.ConeGeometry(0.058 * s, 0.038 * s, 4), k.mat(dach, { roughness: 0.85 }), x, y + 0.069 * s, z); d.rotation.y = Math.PI / 4; return d; }
export function baum(k, x, y, z, s = 1, c = 0x4c8a42) { k.cyl(0.006 * s, 0.04 * s, 0x6b4a2c, x, y + 0.02 * s, z); return k.ball(0.03 * s, c, x, y + 0.062 * s, z); }
export function regen(k, n, x0, x1, y0, y1, z) {
  const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.035, 5), k.mat(0x2f78bd), n), O = new THREE.Object3D(); im.frustumCulled = false; im.castShadow = false; k.dyn.add(im);
  const step = t => { for (let i = 0; i < n; i++) { O.position.set(x0 + (x1 - x0) * W(i), y1 - ((t * 0.7 + W(i + 300)) % 1) * (y1 - y0), (W(i + 600) - 0.5) * 2 * z); O.updateMatrix(); im.setMatrixAt(i, O.matrix); } im.instanceMatrix.needsUpdate = true; }; step(0); return { step };
}
