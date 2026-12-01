/* R-C01 · Stoffmenge und Mol / 物质的量和摩尔 / Amount of substance and the mole */
Lab.lesson({
  id: 'R-C01',
  requires: ['sims/mole.js', { src: 'sims/mole3d.js', module: true }],
  sim: () => Sims.mole3d({ sub: 'C', subs: ['C'], n: 0.5 }),
  steps: [
    {
      type: 'explain',
      sim: { sub: 'C', subs: ['C'], n: 0.5, reset: true, locked: ['sub', 'n'] },
      text: {
        de: 'Reaktionsgleichungen zählen Teilchen: Fe + S → FeS heißt „ein Eisenatom auf ein Schwefelatom“. Atome sind aber viel zu klein und zu zahlreich zum Abzählen. Chemiker zählen deshalb mit der Waage.\n\nDie Einheit dafür ist das **Mol**: 1 mol sind 6,022 · 10²³ Teilchen (die [[avogadro]]-Konstante). Die Zahl ist so gewählt, dass 1 mol eines Stoffes genau so viele Gramm wiegt, wie ein Teilchen in u (atomaren Masseneinheiten): Ein C-Atom hat 12,01 u, also wiegt 1 mol Kohlenstoff 12,01 g. Diese Masse pro Mol heißt [[molare_masse]] M.',
        zh: '化学方程式数的是粒子：Fe + S → FeS 的意思是“一个铁原子对一个硫原子”。可是原子太小、太多，根本没法一个个数。所以化学家用天平来“数”。\n\n这里用的单位是**摩尔**：1 mol 是 6.022 × 10²³ 个粒子（[[avogadro]]常数）。这个数是特意选的，使 1 mol 某种物质的质量（以克为单位）正好等于一个粒子的质量（以 u，即原子质量单位计）：一个 C 原子是 12.01 u，所以 1 mol 碳的质量是 12.01 g。每摩尔的质量叫[[molare_masse]] M。',
        en: 'Chemical equations count particles: Fe + S → FeS means “one iron atom to one sulfur atom”. But atoms are far too small and too numerous to count. So chemists count with a balance.\n\nThe unit for this is the **mole**: 1 mol is 6.022 · 10²³ particles (the [[avogadro]] constant). The number is chosen so that 1 mol of a substance weighs exactly as many grams as one particle has u (atomic mass units): a C atom has 12.01 u, so 1 mol of carbon weighs 12.01 g. This mass per mole is the [[molare_masse]] M.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['sub'] },
      text: {
        de: 'Wiege 1 mol Kohlenstoff ab: Stelle n = 1,0 mol ein.',
        zh: '称出 1 mol 碳：把 n 调到 1.0 mol。',
        en: 'Weigh out 1 mol of carbon: set n = 1.0 mol.'
      },
      goal: s => s.seen.includes('n|C|1.0'),
      done: {
        de: '12,01 g – ein kleines Häufchen Graphit (gut 5 cm³), und darin sind 6,022 · 10²³ Kohlenstoffatome.',
        zh: '12.01 g——一小堆石墨（5 cm³ 多一点），里面有 6.022 × 10²³ 个碳原子。',
        en: '12.01 g – a small heap of graphite (just over 5 cm³), and it holds 6.022 · 10²³ carbon atoms.'
      }
    },
    {
      type: 'predict',
      sim: { n: 1, reset: true, locked: ['sub', 'n'] },
      text: {
        de: 'Was ist schwerer: 1 mol Eisen oder 1 mol Kohlenstoff?',
        zh: '哪个更重：1 mol 铁还是 1 mol 碳？',
        en: 'Which is heavier: 1 mol of iron or 1 mol of carbon?'
      },
      options: [
        { de: '1 mol Eisen', zh: '1 mol 铁', en: '1 mol of iron' },
        { de: '1 mol Kohlenstoff', zh: '1 mol 碳', en: '1 mol of carbon' },
        { de: 'Beide gleich – es sind ja gleich viele Atome.', zh: '一样重——原子个数一样多嘛。', en: 'Both the same – it is the same number of atoms.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { subs: ['C', 'Fe', 'S', 'Cu'], locked: ['n'] },
      text: {
        de: 'Wechsle zu Eisen (n bleibt 1,0 mol) und vergleiche Masse und Größe des Haufens.',
        zh: '换成铁（n 仍为 1.0 mol），比较质量和物质堆的大小。',
        en: 'Switch to iron (n stays 1.0 mol) and compare the mass and the size of the heap.'
      },
      goal: s => s.seen.includes('n|Fe|1.0'),
      done: {
        de: '55,85 g. Gleich viele Atome, aber jedes Eisenatom ist 55,85 : 12,01 ≈ 4,7-mal so schwer wie ein Kohlenstoffatom. Der Haufen ist trotzdem kleiner (gut 7 cm³), weil Eisen viel dichter ist.',
        zh: '55.85 g。原子个数一样，但每个铁原子的质量是碳原子的 55.85 ÷ 12.01 ≈ 4.7 倍。不过这堆铁反而更小（7 cm³ 多一点），因为铁的密度大得多。',
        en: '55.85 g. The same number of atoms, but each iron atom is 55.85 ÷ 12.01 ≈ 4.7 times as heavy as a carbon atom. The heap is still smaller (just over 7 cm³) because iron is much denser.'
      }
    },
    {
      type: 'task',
      sim: { subs: ['C', 'Fe', 'S', 'Cu', 'NaCl', 'H2O', 'C12H22O11'], locked: ['n'] },
      text: {
        de: 'Auch Verbindungen haben eine molare Masse: die Summe der Atommassen. Sieh dir 1 mol Wasser und 1 mol Zucker an.',
        zh: '化合物也有摩尔质量：就是各原子质量之和。看看 1 mol 水和 1 mol 蔗糖。',
        en: 'Compounds have a molar mass too: the sum of the atomic masses. Look at 1 mol of water and 1 mol of sugar.'
      },
      goal: s => s.seen.includes('n|H2O|1.0') && s.seen.includes('n|C12H22O11|1.0'),
      done: {
        de: 'Wasser H₂O: 2 · 1,01 + 16,00 = 18,02 g/mol – ein einziger Schluck (18 mL). Zucker C₁₂H₂₂O₁₁: 12 · 12,01 + 22 · 1,01 + 11 · 16,00 ≈ 342,3 g/mol – ein großer Haufen. Beide Male sind es 6,022 · 10²³ Moleküle.',
        zh: '水 H₂O：2 × 1.01 + 16.00 = 18.02 g/mol——只有一口（18 mL）。蔗糖 C₁₂H₂₂O₁₁：12 × 12.01 + 22 × 1.01 + 11 × 16.00 ≈ 342.3 g/mol——一大堆。两种情况都是 6.022 × 10²³ 个分子。',
        en: 'Water H₂O: 2 · 1.01 + 16.00 = 18.02 g/mol – a single sip (18 mL). Sugar C₁₂H₂₂O₁₁: 12 · 12.01 + 22 · 1.01 + 11 · 16.00 ≈ 342.3 g/mol – a big heap. Both times it is 6.022 · 10²³ molecules.'
      }
    },
    {
      type: 'task',
      sim: { sub: 'NaCl', locked: [] },
      text: {
        de: 'Für eine Rechnung gilt:\n\n<span class="formula">m = n · M  bzw.  n = m : M</span>\n\nWie viel Gramm sind 0,5 mol Kochsalz (M = 58,44 g/mol)? Rechne erst, dann stelle es ein.',
        zh: '计算时用：\n\n<span class="formula">m = n · M  或  n = m ÷ M</span>\n\n0.5 mol 食盐（M = 58.44 g/mol）是多少克？先算一算，再调出来。',
        en: 'For calculations:\n\n<span class="formula">m = n · M  or  n = m ÷ M</span>\n\nHow many grams are 0.5 mol of table salt (M = 58.44 g/mol)? Calculate first, then set it.'
      },
      goal: s => s.seen.includes('n|NaCl|0.5'),
      done: {
        de: 'm = 0,5 mol · 58,44 g/mol = 29,22 g.',
        zh: 'm = 0.5 mol × 58.44 g/mol = 29.22 g。',
        en: 'm = 0.5 mol · 58.44 g/mol = 29.22 g.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Masse haben 2 mol Wasser (M = 18,02 g/mol)?', zh: '2 mol 水（M = 18.02 g/mol）的质量是多少？', en: 'What is the mass of 2 mol of water (M = 18.02 g/mol)?' },
          options: [{ de: '9,01 g', zh: '9.01 g', en: '9.01 g' }, { de: '18,02 g', zh: '18.02 g', en: '18.02 g' }, { de: '36,04 g', zh: '36.04 g', en: '36.04 g' }],
          answer: 2,
          explain: { de: 'm = n · M = 2 mol · 18,02 g/mol = 36,04 g.', zh: 'm = n · M = 2 mol × 18.02 g/mol = 36.04 g。', en: 'm = n · M = 2 mol · 18.02 g/mol = 36.04 g.' }
        },
        {
          q: { de: 'Wie viel Mol Eisen sind 111,7 g Eisen (M = 55,85 g/mol)?', zh: '111.7 g 铁（M = 55.85 g/mol）是多少摩尔？', en: 'How many moles of iron are 111.7 g of iron (M = 55.85 g/mol)?' },
          options: [{ de: '0,5 mol', zh: '0.5 mol', en: '0.5 mol' }, { de: '2,0 mol', zh: '2.0 mol', en: '2.0 mol' }, { de: '111,7 mol', zh: '111.7 mol', en: '111.7 mol' }],
          answer: 1,
          explain: { de: 'n = m : M = 111,7 g : 55,85 g/mol = 2,0 mol.', zh: 'n = m ÷ M = 111.7 g ÷ 55.85 g/mol = 2.0 mol。', en: 'n = m ÷ M = 111.7 g ÷ 55.85 g/mol = 2.0 mol.' }
        },
        {
          q: { de: 'Fe + S → FeS: Ein Eisenatom reagiert mit einem Schwefelatom. Wie viel Schwefel braucht man für 55,85 g Eisen (1 mol)?', zh: 'Fe + S → FeS：一个铁原子和一个硫原子反应。55.85 g 铁（1 mol）需要多少硫？', en: 'Fe + S → FeS: one iron atom reacts with one sulfur atom. How much sulfur do you need for 55.85 g of iron (1 mol)?' },
          options: [{ de: '55,85 g', zh: '55.85 g', en: '55.85 g' }, { de: '32,06 g', zh: '32.06 g', en: '32.06 g' }, { de: '16,03 g', zh: '16.03 g', en: '16.03 g' }],
          answer: 1,
          explain: { de: 'Gleich viele Atome heißt gleiche Stoffmenge: 1 mol Schwefel = 32,06 g. Gleiche Massen wären falsch – Schwefelatome sind leichter. (Deshalb das Verhältnis 7 g : 4 g in der Lektion über Reaktionskennzeichen: 55,85 : 32,06 ≈ 7 : 4.)', zh: '原子个数相同就是物质的量相同：1 mol 硫 = 32.06 g。取相同的质量是错的——硫原子更轻。（所以“化学反应的特征”一课中用 7 g : 4 g 的比例：55.85 : 32.06 ≈ 7 : 4。）', en: 'The same number of atoms means the same amount: 1 mol of sulfur = 32.06 g. Equal masses would be wrong – sulfur atoms are lighter. (That is why the lesson on signs of a reaction used 7 g : 4 g: 55.85 : 32.06 ≈ 7 : 4.)' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { subs: ['C', 'Fe', 'S', 'Cu', 'NaCl', 'H2O', 'C12H22O11'], sub: 'C12H22O11', n: 1, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[stoffmenge]] n zählt Teilchen; Einheit: Mol. 1 mol = 6,022 · 10²³ Teilchen ([[avogadro]]-Konstante).</li><li>[[molare_masse]] M in g/mol = Teilchenmasse in u; bei Verbindungen die Summe der Atommassen.</li><li>m = n · M, n = m : M.</li><li>Gleiche Stoffmengen enthalten gleich viele Teilchen, haben aber verschiedene Massen und Volumen.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[stoffmenge]] n 用来数粒子；单位：摩尔。1 mol = 6.022 × 10²³ 个粒子（[[avogadro]]常数）。</li><li>[[molare_masse]] M（g/mol）= 粒子的质量（u）；化合物的摩尔质量是各原子质量之和。</li><li>m = n · M，n = m ÷ M。</li><li>物质的量相同，粒子数就相同，但质量和体积不同。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[stoffmenge]] n counts particles; unit: mole. 1 mol = 6.022 · 10²³ particles ([[avogadro]] constant).</li><li>[[molare_masse]] M in g/mol = particle mass in u; for compounds the sum of the atomic masses.</li><li>m = n · M, n = m ÷ M.</li><li>Equal amounts contain equal numbers of particles but have different masses and volumes.</li></ul>'
      }
    }
  ]
});
