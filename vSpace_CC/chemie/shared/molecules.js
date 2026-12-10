/* Chemie – Molekülmodelle (ES module) / 分子模型 / molecule models.
   Ball-and-stick geometry in ångström (real bond lengths and angles), CPK colours:
   H white, C dark grey, N blue, O red, Cl green, Br brown-red. Each molecule: atoms [el, x, y, z], bonds [i, j, order],
   central (index of the central atom, if any) and lone pairs of the central atom as unit directions.
   Orientation: the first H of CH4 and the lone pair of NH3 point up (+y), so the three molecules can be compared.
     CH4  C–H 1.09 Å, tetrahedral 109.5°
     NH3  N–H 1.01 Å, H–N–H 107°  (bond angle to the axis β with cos α = (3 cos²β − 1)/2 → β ≈ 68.2°)
     H2O  O–H 0.96 Å, H–O–H 104.5°
     CO2  C=O 1.16 Å, linear 180°
   buildModel(mol, scale) returns { group, atoms: [Mesh], bonds: [Group], lps: [Mesh] } in model units × scale. */
import { THREE } from '../../shared/bench3d.js';

export const ELEM = {
  H:  { color: 0xf4f4f0, r: 0.30 },
  C:  { color: 0x3a3d42, r: 0.42 },
  N:  { color: 0x3558d6, r: 0.40 },
  O:  { color: 0xd8392c, r: 0.40 },
  Cl: { color: 0x3fae4a, r: 0.52 },
  Br: { color: 0x9b3a22, r: 0.57 },
  F:  { color: 0x8fd35a, r: 0.36 },
  Fe: { color: 0xc7772e, r: 0.55 }
};

const tetra = (() => {
  const s = Math.sqrt(8 / 9) * 1.09, y = -1.09 / 3;
  return [0, 1, 2].map(k => [Math.cos(k * 2 * Math.PI / 3) * s, y, Math.sin(k * 2 * Math.PI / 3) * s]);
})();
const nh = (() => {
  const b = Math.acos(Math.sqrt((1 + 2 * Math.cos(107 * Math.PI / 180)) / 3)), r = 1.01;
  return [0, 1, 2].map(k => [r * Math.sin(b) * Math.cos(k * 2 * Math.PI / 3), -r * Math.cos(b), r * Math.sin(b) * Math.sin(k * 2 * Math.PI / 3)]);
})();
const oh = 0.96 * Math.sin(104.5 / 2 * Math.PI / 180), ov = -0.96 * Math.cos(104.5 / 2 * Math.PI / 180);

export const MOL = {
  H2:  { atoms: [['H', -0.37, 0, 0], ['H', 0.37, 0, 0]], bonds: [[0, 1, 1]] },
  O2:  { atoms: [['O', -0.60, 0, 0], ['O', 0.60, 0, 0]], bonds: [[0, 1, 2]] },
  N2:  { atoms: [['N', -0.55, 0, 0], ['N', 0.55, 0, 0]], bonds: [[0, 1, 3]] },
  Cl2: { atoms: [['Cl', -0.995, 0, 0], ['Cl', 0.995, 0, 0]], bonds: [[0, 1, 1]] },
  HCl: { atoms: [['H', -0.635, 0, 0], ['Cl', 0.635, 0, 0]], bonds: [[0, 1, 1]] },
  H2O: { atoms: [['O', 0, 0.2, 0], ['H', -oh, ov + 0.2, 0], ['H', oh, ov + 0.2, 0]], bonds: [[0, 1, 1], [0, 2, 1]], central: 0,
         lps: [[0, 0.545, 0.839], [0, 0.545, -0.839]], angle: 104.5 },
  NH3: { atoms: [['N', 0, 0.15, 0], ...nh.map(p => ['H', p[0], p[1] + 0.15, p[2]])], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], central: 0,
         lps: [[0, 1, 0]], angle: 107 },
  CH4: { atoms: [['C', 0, 0, 0], ['H', 0, 1.09, 0], ...tetra.map(p => ['H', ...p])], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], central: 0,
         lps: [], angle: 109.5 },
  CO2: { atoms: [['C', 0, 0, 0], ['O', -1.16, 0, 0], ['O', 1.16, 0, 0]], bonds: [[0, 1, 2], [0, 2, 2]], central: 0, lps: [], angle: 180 }
};

const MATS = {};
const mat = el => MATS[el] || (MATS[el] = new THREE.MeshStandardMaterial({ color: ELEM[el].color, roughness: 0.35, metalness: 0.05 }));
const stickMat = new THREE.MeshStandardMaterial({ color: 0xb9b2a4, roughness: 0.5 });
const lpMat = new THREE.MeshStandardMaterial({ color: 0x9fb7ff, transparent: true, opacity: 0.35, roughness: 0.3, depthWrite: false });
const sphere = new THREE.SphereGeometry(1, 28, 20);
const stick = new THREE.CylinderGeometry(1, 1, 1, 14);

/** one bond (single, double, triple) between two points (Vector3), as a Group of cylinders */
export function bondMesh(a, b, order, r) {
  const g = new THREE.Group();
  const d = b.clone().sub(a), len = d.length(), mid = a.clone().add(b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const side = new THREE.Vector3(0, 0, 1).cross(d).normalize();
  if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
  const offs = order === 1 ? [0] : order === 2 ? [-1, 1] : [-1.6, 0, 1.6];
  const rr = order === 1 ? r : r * 0.62;
  offs.forEach(o => {
    const m = new THREE.Mesh(stick, stickMat);
    m.scale.set(rr, len, rr); m.quaternion.copy(q);
    m.position.copy(mid).addScaledVector(side, o * rr * 2.3);
    m.castShadow = true; g.add(m);
  });
  return g;
}

export function buildModel(mol, scale = 1) {
  const group = new THREE.Group();
  const pos = mol.atoms.map(([, x, y, z]) => new THREE.Vector3(x, y, z).multiplyScalar(scale));
  const atoms = mol.atoms.map(([el], i) => {
    const m = new THREE.Mesh(sphere, mat(el));
    m.scale.setScalar(ELEM[el].r * 0.55 * scale); m.position.copy(pos[i]);
    m.castShadow = true; m.userData.el = el; group.add(m); return m;
  });
  const bonds = mol.bonds.map(([i, j, o]) => { const b = bondMesh(pos[i], pos[j], o, 0.07 * scale); group.add(b); return b; });
  const lps = (mol.lps || []).map(d => {
    const dir = new THREE.Vector3(...d).normalize();
    const m = new THREE.Mesh(sphere, lpMat);
    m.scale.set(0.2 * scale, 0.42 * scale, 0.2 * scale);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    m.position.copy(pos[mol.central]).addScaledVector(dir, 0.62 * scale);
    group.add(m); return m;
  });
  return { group, atoms, bonds, lps, pos };
}

/** 'H2O' → 'H₂O' */
export const pretty = f => f.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
