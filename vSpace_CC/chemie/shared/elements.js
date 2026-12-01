/* Chemie – die ersten 20 Elemente / 前 20 种元素 / the first 20 elements (classic script → window.CHEM).
   Per element: symbol, names, neutrons of the most common isotope, main group (I…VIII, old German numbering;
   noble gases VIII), period. Shell model for Z ≤ 20 as taught at school: K up to 2, then L up to 8, M up to 8,
   the rest (K, Ca) on N. Valence electrons = electrons on the outermost shell (= main group number, except He: 2).
   Ionic radii (pm, coordination 6) and atomic radii for the few ions used in the lessons. */
(function () {
  'use strict';
  const E = [null,
    ['H',  'Wasserstoff', '氢', 'hydrogen',   0, 1, 1],
    ['He', 'Helium',      '氦', 'helium',     2, 8, 1],
    ['Li', 'Lithium',     '锂', 'lithium',    4, 1, 2],
    ['Be', 'Beryllium',   '铍', 'beryllium',  5, 2, 2],
    ['B',  'Bor',         '硼', 'boron',      6, 3, 2],
    ['C',  'Kohlenstoff', '碳', 'carbon',     6, 4, 2],
    ['N',  'Stickstoff',  '氮', 'nitrogen',   7, 5, 2],
    ['O',  'Sauerstoff',  '氧', 'oxygen',     8, 6, 2],
    ['F',  'Fluor',       '氟', 'fluorine',  10, 7, 2],
    ['Ne', 'Neon',        '氖', 'neon',      10, 8, 2],
    ['Na', 'Natrium',     '钠', 'sodium',    12, 1, 3],
    ['Mg', 'Magnesium',   '镁', 'magnesium', 12, 2, 3],
    ['Al', 'Aluminium',   '铝', 'aluminium', 14, 3, 3],
    ['Si', 'Silicium',    '硅', 'silicon',   14, 4, 3],
    ['P',  'Phosphor',    '磷', 'phosphorus', 16, 5, 3],
    ['S',  'Schwefel',    '硫', 'sulfur',    16, 6, 3],
    ['Cl', 'Chlor',       '氯', 'chlorine',  18, 7, 3],
    ['Ar', 'Argon',       '氩', 'argon',     22, 8, 3],
    ['K',  'Kalium',      '钾', 'potassium', 20, 1, 4],
    ['Ca', 'Calcium',     '钙', 'calcium',   20, 2, 4]
  ].map((r, z) => r && { z, sym: r[0], name: { de: r[1], zh: r[2], en: r[3] }, n: r[4], group: r[5], period: r[6] });

  /** electrons per shell for a given number of electrons (school model, ≤ 20) */
  function shells(e) {
    const out = [], cap = [2, 8, 8, 8];
    for (let i = 0; e > 0; i++) { const k = Math.min(cap[i], e); out.push(k); e -= k; }
    return out;
  }
  const SHELL = ['K', 'L', 'M', 'N'];
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  // radii in pm: atoms (covalent / metallic) and ions (Shannon, coordination 6)
  const RADII = { Na: 186, 'Na+': 102, Cl: 99, 'Cl-': 181, Mg: 160, 'Mg2+': 72, O: 66, 'O2-': 140 };
  // periodic trends for Z = 1…20 (index = Z):
  //   rcov: covalent radius in pm (Cordero et al. 2008; noble gases included for comparison)
  //   ie:   first ionisation energy in kJ/mol
  //   en:   electronegativity (Pauling); null for He, Ne, Ar (no common compounds)
  //   kind: 'm' metal, 'h' semimetal, 'n' non-metal, 'g' noble gas
  const PROPS = {
    rcov: [null, 31, 28, 128, 96, 84, 76, 71, 66, 57, 58, 166, 141, 121, 111, 107, 105, 102, 106, 203, 176],
    ie:   [null, 1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251, 1521, 419, 590],
    en:   [null, 2.20, null, 0.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, null, 0.93, 1.31, 1.61, 1.90, 2.19, 2.58, 3.16, null, 0.82, 1.00],
    kind: [null, 'n', 'g', 'm', 'm', 'h', 'n', 'n', 'n', 'n', 'g', 'm', 'm', 'm', 'h', 'n', 'n', 'n', 'g', 'm', 'm']
  };
  window.CHEM = { E, shells, SHELL, ROMAN, RADII, PROPS, find: s => E.find(x => x && x.sym === s) };
})();
