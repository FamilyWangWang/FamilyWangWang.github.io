/* K-D02 · Massendefekt und Bindungsenergie / 质量亏损与结合能 / Mass defect and binding energy */
Lab.lesson({
  id: 'K-D02',
  requires: ['sims/fission.js', { src: 'sims/fission3d.js', module: true }],
  sim: () => Sims.fission3d({ mode: 'defect', modes: ['defect'], nuc: 'He-4' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'defect', modes: ['defect'], nuc: 'He-4', nucs: ['He-4'], records: [], locked: ['nuc', 'record'] },
      text: {
        de: 'Atomkerne bestehen aus Protonen und Neutronen – zusammen heißen sie Nukleonen ([[nukleon]]). Ihre Massen kann man mit Massenspektrometern sehr genau messen, in der [[atomare_masseneinheit|atomaren Masseneinheit]] u (ein Zwölftel der Masse eines C-12-Atoms, 1 u = 1,66 · 10⁻²⁷ kg).\n\nEin Wasserstoffatom (Proton + Elektron) hat 1,007825 u, ein Neutron 1,008665 u. Ein Heliumatom He-4 besteht aus 2 Protonen, 2 Neutronen und 2 Elektronen.',
        zh: '原子核由质子和中子组成——它们统称为[[nukleon]]。用质谱仪可以非常精确地测出它们的质量，单位是[[atomare_masseneinheit]] u（C-12 原子质量的十二分之一，1 u = 1.66 × 10⁻²⁷ kg）。\n\n一个氢原子（质子 + 电子）的质量是 1.007825 u，一个中子是 1.008665 u。一个氦原子 He-4 由 2 个质子、2 个中子和 2 个电子组成。',
        en: 'Atomic nuclei consist of protons and neutrons – together they are called nucleons ([[nukleon]]). Their masses can be measured very precisely with mass spectrometers, in the [[atomare_masseneinheit]] u (one twelfth of the mass of a C-12 atom, 1 u = 1.66 × 10⁻²⁷ kg).\n\nA hydrogen atom (proton + electron) has 1.007825 u, a neutron 1.008665 u. A helium atom He-4 consists of 2 protons, 2 neutrons and 2 electrons.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['nuc', 'record'] },
      text: {
        de: 'Vergleiche: zwei Wasserstoffatome und zwei Neutronen (zusammen 4,032980 u) – und ein fertiges Heliumatom He-4. Wie groß ist die Masse des Heliumatoms?',
        zh: '比较：两个氢原子加两个中子（共 4.032980 u）——和一个组成好的氦原子 He-4。氦原子的质量是多少？',
        en: 'Compare: two hydrogen atoms and two neutrons (together 4.032980 u) – and a finished helium atom He-4. What is the mass of the helium atom?'
      },
      options: [
        { de: 'etwas kleiner als 4,032980 u', zh: '比 4.032980 u 稍小', en: 'a little less than 4.032980 u' },
        { de: 'genau 4,032980 u', zh: '正好 4.032980 u', en: 'exactly 4.032980 u' },
        { de: 'etwas größer als 4,032980 u', zh: '比 4.032980 u 稍大', en: 'a little more than 4.032980 u' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['nuc', 'dm', 'B', 'BA'], locked: ['nuc'] },
      text: {
        de: 'Sieh dir die Waage an und trage die Werte für He-4 ein.',
        zh: '看看天平，记录 He-4 的数值。',
        en: 'Look at the balance and record the values for He-4.'
      },
      goal: s => s.records.some(r => r.nuc === 'He-4'),
      done: {
        de: 'Das Heliumatom (4,002603 u) ist um Δm = 0,0304 u **leichter** als seine Bausteine – das ist der [[massendefekt]]. Nach Einstein entspricht jeder Masse eine Energie:\n\n<span class="formula">E = m · c²     1 u ↔ 931,5 MeV</span>\n\nΔm · c² = 28,3 MeV ist die [[bindungsenergie]] des Heliumkerns. So viel Energie wurde frei, als sich die Nukleonen zum Kern zusammengeschlossen haben – und so viel müsste man aufwenden, um ihn wieder in seine Bausteine zu zerlegen.',
        zh: '氦原子（4.002603 u）比它的组成部分**轻** Δm = 0.0304 u——这就是[[massendefekt]]。根据爱因斯坦的理论，任何质量都对应着能量：\n\n<span class="formula">E = m · c²     1 u ↔ 931.5 MeV</span>\n\nΔm · c² = 28.3 MeV 就是氦核的[[bindungsenergie]]。核子结合成原子核时放出了这么多的能量——要把它再拆成组成部分，也必须提供这么多的能量。',
        en: 'The helium atom (4.002603 u) is **lighter** than its building blocks by Δm = 0.0304 u – this is the [[massendefekt]]. According to Einstein every mass corresponds to an energy:\n\n<span class="formula">E = m · c²     1 u ↔ 931.5 MeV</span>\n\nΔm · c² = 28.3 MeV is the [[bindungsenergie]] of the helium nucleus. This much energy was released when the nucleons joined to form the nucleus – and this much would have to be supplied to take it apart into its building blocks again.'
      }
    },
    {
      type: 'task',
      sim: { nucs: ['He-4', 'C-12', 'O-16', 'Fe-56', 'U-235'], cols: ['nuc', 'dm', 'B', 'BA'], locked: [] },
      text: {
        de: 'Trage auch die Werte für **C-12, Fe-56 und U-235** ein. Vergleiche besonders die letzte Zeile: die Bindungsenergie pro Nukleon.',
        zh: '再记录 **C-12、Fe-56 和 U-235** 的数值。特别比较最后一行：每个核子的结合能。',
        en: 'Also record the values for **C-12, Fe-56 and U-235**. Compare especially the last row: the binding energy per nucleon.'
      },
      goal: s => ['C-12', 'Fe-56', 'U-235'].every(n => s.records.some(r => r.nuc === n)),
      done: {
        de: 'He-4: 7,07 MeV · C-12: 7,68 MeV · Fe-56: 8,79 MeV · U-235: 7,59 MeV pro Nukleon. Die gesamte Bindungsenergie wächst mit der Größe des Kerns, aber **pro Nukleon** sind die mittelschweren Kerne am festesten gebunden.',
        zh: 'He-4：7.07 MeV · C-12：7.68 MeV · Fe-56：8.79 MeV · U-235：7.59 MeV（每个核子）。总结合能随原子核增大而增大，但**按每个核子计算**，中等质量的原子核结合得最紧。',
        en: 'He-4: 7.07 MeV · C-12: 7.68 MeV · Fe-56: 8.79 MeV · U-235: 7.59 MeV per nucleon. The total binding energy grows with the size of the nucleus, but **per nucleon** the medium-sized nuclei are bound most tightly.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'curve', modes: ['curve'], nucs: ['H-2', 'He-4', 'Li-6', 'C-12', 'O-16', 'Ne-20', 'Fe-56', 'Ni-62', 'Kr-92', 'Xe-140', 'Pb-208', 'U-238'], nuc: 'C-12', rx: 'none', records: [], cols: ['nuc', 'A', 'BA'], locked: ['rx'] },
      text: {
        de: 'Hier sind noch mehr Kerne. Suche den Kern mit der **größten** Bindungsenergie pro Nukleon und trage ihn ein.',
        zh: '这里有更多的原子核。找出比结合能**最大**的原子核，并记录下来。',
        en: 'Here are more nuclei. Find the nucleus with the **largest** binding energy per nucleon and record it.'
      },
      goal: s => s.records.some(r => r.nuc === 'Ni-62'),
      done: {
        de: 'Ni-62 mit 8,795 MeV – ganz knapp vor Fe-56 (8,790 MeV). Rechts davon (schwere Kerne) und links davon (leichte Kerne) sind die Nukleonen weniger fest gebunden. Deshalb wird bei der Spaltung schwerer und bei der Fusion leichter Kerne Energie frei: Die Produkte haben eine größere Bindungsenergie, also einen größeren Massendefekt – die Masse der Produkte ist kleiner als die der Ausgangsstoffe, und die Differenz Δm · c² wird frei.',
        zh: 'Ni-62，8.795 MeV——以极小的差距领先于 Fe-56（8.790 MeV）。在它右边（重核）和左边（轻核），核子结合得都不那么紧。所以重核裂变和轻核聚变都会释放能量：产物的结合能更大，也就是质量亏损更大——产物的质量比反应物小，差值 Δm · c² 被释放出来。',
        en: 'Ni-62 with 8.795 MeV – just ahead of Fe-56 (8.790 MeV). To its right (heavy nuclei) and to its left (light nuclei) the nucleons are less tightly bound. That is why energy is released by the fission of heavy and the fusion of light nuclei: the products have a larger binding energy, i.e. a larger mass defect – the mass of the products is smaller than that of the starting materials, and the difference Δm · c² is released.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[massendefekt]]: Ein Kern ist leichter als die Summe seiner Nukleonen.</li><li>[[bindungsenergie]] E_B = Δm · c² (1 u ↔ 931,5 MeV) – so viel Energie wird beim Zusammenbau frei bzw. zum Zerlegen gebraucht.</li><li>Die Bindungsenergie pro Nukleon ist bei Fe-56 / Ni-62 am größten (≈ 8,8 MeV).</li><li>Kernspaltung schwerer und Kernfusion leichter Kerne setzen Energie frei; die Produkte sind etwas leichter als die Ausgangskerne.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[massendefekt]]：原子核比组成它的所有核子的质量之和要轻。</li><li>[[bindungsenergie]] E_B = Δm · c²（1 u ↔ 931.5 MeV）——这是核子结合时放出的能量，也是拆开原子核所需的能量。</li><li>比结合能在 Fe-56 / Ni-62 处最大（≈ 8.8 MeV）。</li><li>重核裂变和轻核聚变都释放能量；产物比原来的原子核稍轻一些。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[massendefekt]]: a nucleus is lighter than the sum of its nucleons.</li><li>[[bindungsenergie]] E_B = Δm · c² (1 u ↔ 931.5 MeV) – the energy released when the nucleus is put together, or needed to take it apart.</li><li>The binding energy per nucleon is largest at Fe-56 / Ni-62 (≈ 8.8 MeV).</li><li>Fission of heavy nuclei and fusion of light nuclei release energy; the products are slightly lighter than the starting nuclei.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Beim Deuteriumatom H-2 beträgt der Massendefekt 0,00239 u. Wie groß ist die Bindungsenergie des Deuteriumkerns?', zh: '氘原子 H-2 的质量亏损为 0.00239 u。氘核的结合能是多少？', en: 'For the deuterium atom H-2 the mass defect is 0.00239 u. What is the binding energy of the deuterium nucleus?' },
          options: [{ de: 'etwa 2,2 MeV', zh: '约 2.2 MeV', en: 'about 2.2 MeV' }, { de: 'etwa 22 MeV', zh: '约 22 MeV', en: 'about 22 MeV' }, { de: 'etwa 0,22 MeV', zh: '约 0.22 MeV', en: 'about 0.22 MeV' }],
          answer: 0,
          explain: { de: '0,00239 u · 931,5 MeV/u ≈ 2,2 MeV.', zh: '0.00239 u × 931.5 MeV/u ≈ 2.2 MeV。', en: '0.00239 u × 931.5 MeV/u ≈ 2.2 MeV.' }
        },
        {
          q: { de: 'Warum ist ein Atomkern leichter als die Summe seiner Protonen und Neutronen?', zh: '为什么原子核比组成它的质子和中子的质量之和要轻？', en: 'Why is a nucleus lighter than the sum of its protons and neutrons?' },
          options: [{ de: 'Beim Zusammenbau wurde die Bindungsenergie abgegeben, und mit ihr die Masse Δm = E_B / c².', zh: '结合时放出了结合能，同时也带走了质量 Δm = E_B / c²。', en: 'When it was put together, the binding energy was given off, and with it the mass Δm = E_B / c².' }, { de: 'Im Kern gehen einige Nukleonen verloren.', zh: '原子核中丢失了一些核子。', en: 'Some nucleons get lost in the nucleus.' }, { de: 'Die Waage misst Kerne ungenau.', zh: '天平称原子核时不准确。', en: 'The balance weighs nuclei inaccurately.' }],
          answer: 0,
          explain: { de: 'Wenn sich die Nukleonen zu einem Kern verbinden, wird die Bindungsenergie E_B frei. Nach E = m · c² nimmt sie die Masse Δm = E_B / c² mit. Alle Nukleonen sind noch da.', zh: '核子结合成原子核时会放出结合能 E_B。根据 E = m · c²，这部分能量带走了质量 Δm = E_B / c²。所有核子都还在。', en: 'When the nucleons join to form a nucleus, the binding energy E_B is released. By E = m · c² it carries away the mass Δm = E_B / c². All the nucleons are still there.' }
        },
        {
          q: { de: 'Welcher dieser Kerne hat die größte Bindungsenergie pro Nukleon?', zh: '下列原子核中，哪一个的比结合能最大？', en: 'Which of these nuclei has the largest binding energy per nucleon?' },
          options: [{ de: 'Fe-56', zh: 'Fe-56', en: 'Fe-56' }, { de: 'U-235', zh: 'U-235', en: 'U-235' }, { de: 'He-4', zh: 'He-4', en: 'He-4' }],
          answer: 0,
          explain: { de: 'Fe-56: 8,79 MeV, U-235: 7,59 MeV, He-4: 7,07 MeV pro Nukleon. Mittelschwere Kerne sind am festesten gebunden.', zh: 'Fe-56：每个核子 8.79 MeV，U-235：7.59 MeV，He-4：7.07 MeV。中等质量的原子核结合得最牢固。', en: 'Fe-56: 8.79 MeV, U-235: 7.59 MeV, He-4: 7.07 MeV per nucleon. Medium-heavy nuclei are the most tightly bound.' }
        }
      ]
    }
  ]
});
