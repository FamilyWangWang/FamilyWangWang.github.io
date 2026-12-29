/* Astronomy – shared scenery (ES module): black space with stars round the whole scene, and the Earth with its continents. */
import { THREE } from '../../../mathe/idee/sims/kit3d.js';
import { karte, kugel, ort3 } from '../../../geografie/shared/welt.js';
/** black sky with stars; boden: height of a dark floor that hides the table (null = leave the table) */
export function weltall(k, boden = 0.012) {
  const h = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 20), new THREE.MeshBasicMaterial({ color: 0x070b14, side: THREE.BackSide, fog: false })); k.dyn.add(h);
  if (boden !== null) { const b = new THREE.Mesh(new THREE.CircleGeometry(20.2, 90), new THREE.MeshBasicMaterial({ color: 0x0a101c, fog: false })); b.rotation.x = -Math.PI / 2; b.position.y = boden; k.dyn.add(b); }
  const n = 500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const z = 1 - 2 * ((i * 0.7548776 + 0.3) % 1), a = i * 2.39996, q = Math.sqrt(1 - z * z); p.set([15 * q * Math.cos(a), 15 * z, 15 * q * Math.sin(a)], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); k.dyn.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.8, sizeAttenuation: false, fog: false })));
}
/** the Earth, centre (0, y, 0); lon0 = longitude that looks to the camera */
export function erde(k, r, y, lon0 = 15) { const o = kugel(k, r, lon0, karte(null, { land: '#84a95c' }), y); o.castShadow = false; return o; }
export { ort3 };
