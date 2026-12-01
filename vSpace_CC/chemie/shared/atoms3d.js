/* Chemie – Schalenmodell in 3D (ES module) / 原子的电子层模型 / shell-model atoms.
   buildAtom(z, { electrons, scale }) → { group, nucleus, rings: [Mesh], shells: [[Mesh]], spin(t), radius(i) }
   Nucleus: z protons (red) + neutrons (grey, from window.CHEM) packed in a ball. Shells K, L, M, N as thin rings in
   the x–y plane (the model faces +z), electrons (blue) evenly spaced on them; spin(t) turns them (outer shells slower).
   NOT to scale: a real nucleus is about 100 000 times smaller than the atom. */
import { THREE } from '../../shared/bench3d.js';

const MAT = {
  p: new THREE.MeshStandardMaterial({ color: 0xd8392c, roughness: 0.4 }),
  n: new THREE.MeshStandardMaterial({ color: 0x9aa3ab, roughness: 0.45 }),
  e: new THREE.MeshStandardMaterial({ color: 0x2f6fd6, roughness: 0.3, emissive: 0x0b2a6e, emissiveIntensity: 0.35 }),
  ring: new THREE.MeshStandardMaterial({ color: 0x55615c, roughness: 0.6, transparent: true, opacity: 0.55 })
};
const ball = new THREE.SphereGeometry(1, 18, 12);
export const RING_R = [0.3, 0.5, 0.7, 0.9];

export function nucleusMesh(z, n, s) {
  const g = new THREE.Group(), A = z + n, r = 0.032 * s, R = r * 1.15 * Math.cbrt(A);
  const golden = Math.PI * (3 - Math.sqrt(5));
  // alternate protons and neutrons so both colours show
  const kinds = []; let p = z, q = n;
  for (let i = 0; i < A; i++) { if ((i % 2 === 0 && p) || !q) { kinds.push('p'); p--; } else { kinds.push('n'); q--; } }
  for (let i = 0; i < A; i++) {
    const rr = A === 1 ? 0 : R * Math.cbrt((i + 0.5) / A), y = 1 - 2 * (i + 0.5) / A, rad = Math.sqrt(1 - y * y), th = golden * i;
    const m = new THREE.Mesh(ball, MAT[kinds[i]]);
    m.scale.setScalar(r); m.position.set(Math.cos(th) * rad * rr, y * rr, Math.sin(th) * rad * rr);
    m.castShadow = true; g.add(m);
  }
  return g;
}

export function buildAtom(z, { electrons = z, scale = 1, neutrons } = {}) {
  const el = window.CHEM.E[z], group = new THREE.Group();
  const nucleus = nucleusMesh(z, neutrons ?? el.n, scale); group.add(nucleus);
  const conf = window.CHEM.shells(electrons), rings = [], shells = [];
  conf.forEach((k, i) => {
    const R = RING_R[i] * scale;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.004 * scale, 6, 96), MAT.ring);
    group.add(ring); rings.push(ring);
    const es = [];
    for (let j = 0; j < k; j++) { const e = new THREE.Mesh(ball, MAT.e); e.scale.setScalar(0.026 * scale); e.userData = { shell: i, phase: 2 * Math.PI * j / k }; group.add(e); es.push(e); }
    shells.push(es);
  });
  function spin(t) {
    shells.forEach((es, i) => es.forEach(e => {
      if (e.userData.free) return;
      const a = e.userData.phase + t * 0.6 / (i + 1), R = RING_R[i] * scale;
      e.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    }));
  }
  spin(0);
  return { group, nucleus, rings, shells, spin, radius: i => RING_R[i] * scale };
}
