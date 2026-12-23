/* B-B01 · Atombau: Kern und Schalen / 原子结构：原子核和电子层 / Atomic structure: nucleus and shells */
Lab.lesson({
  id: 'B-B01',
  requires: ['../shared/elements.js', 'sims/atom.js', { src: 'sims/atom3d.js', module: true }],
  sim: () => Sims.atom3d({ z: 6 }),
  steps: [
    {
      type: 'explain',
      sim: { z: 6, reset: true, locked: ['z'] },
      text: {
        de: 'Ein [[atom]] besteht aus dem [[atomkern]] und der [[atomhuelle]]. Im Kern sitzen positiv geladene [[proton]]en und ungeladene [[neutron]]en, in der Hülle bewegen sich negativ geladene [[elektron_chem]]en.\n\nKohlenstoff hat 6 Protonen – das macht ihn zu Kohlenstoff. Diese Zahl heißt [[ordnungszahl]] Z. Ein ungeladenes Atom hat genauso viele Elektronen wie Protonen.\n\nDas Modell ist nicht maßstabsgetreu: Wäre der Kern ein 1 mm großes Sandkorn, dann wäre das ganze Atom einige zehn Meter groß.',
        zh: '[[atom]]由[[atomkern]]和[[atomhuelle]]组成。原子核里有带正电的[[proton]]和不带电的[[neutron]]，外面是带负电的[[elektron_chem]]在运动。\n\n碳有 6 个质子——正是这一点使它成为碳。这个数叫[[ordnungszahl]] Z。不带电的原子里，电子数和质子数一样多。\n\n这个模型不是按比例画的：如果原子核是一粒 1 mm 大的沙子，整个原子就有几十米大。',
        en: 'An [[atom]] consists of the [[atomkern]] and the [[atomhuelle]]. The nucleus holds positively charged [[proton]]s and uncharged [[neutron]]s; negatively charged [[elektron_chem]]s move in the shell region.\n\nCarbon has 6 protons – that is what makes it carbon. This number is the [[ordnungszahl]] Z. An uncharged atom has as many electrons as protons.\n\nThe model is not to scale: if the nucleus were a 1 mm grain of sand, the whole atom would be some tens of metres across.'
      }
    },
    {
      type: 'explain',
      text: {
        de: 'Im [[schalenmodell]] sitzen die Elektronen auf Schalen, von innen nach außen K, L, M, N. Die innerste Schale K fasst höchstens 2 Elektronen. Für die ersten 20 Elemente gilt außerdem: L und M nehmen je bis zu 8 auf, dann beginnt die nächste Schale.',
        zh: '在[[schalenmodell]]中，电子分布在一层层的电子层上，从里到外依次是 K、L、M、N。最里面的 K 层最多容纳 2 个电子。对前 20 种元素还有：L 层和 M 层各最多 8 个，然后开始下一层。',
        en: 'In the [[schalenmodell]] the electrons sit on shells, from the inside out K, L, M, N. The innermost shell K holds at most 2 electrons. For the first 20 elements also: L and M take up to 8 each, then the next shell begins.'
      }
    },
    {
      type: 'task',
      sim: { z: 1, reset: true, locked: [] },
      text: {
        de: 'Fang beim Wasserstoff an und erhöhe Z Schritt für Schritt bis zum Natrium (Z = 11). Achte darauf, wann eine neue Schale dazukommt.',
        zh: '从氢开始，把 Z 一步一步增加到钠（Z = 11）。注意什么时候多出一层新的电子层。',
        en: 'Start with hydrogen and raise Z step by step up to sodium (Z = 11). Watch when a new shell appears.'
      },
      goal: s => [2, 3, 10, 11].every(z => s.seen.includes('el|' + z)),
      done: {
        de: 'Helium (2) füllt die K-Schale, mit Lithium (3) beginnt die L-Schale. Neon (10) füllt sie mit 8 Elektronen, mit Natrium (11) beginnt die M-Schale. Jede neue Schale ist eine neue Zeile im [[periodensystem]] – eine neue **Periode**.',
        zh: '氦（2）把 K 层填满，从锂（3）开始有了 L 层。氖（10）用 8 个电子把 L 层填满，从钠（11）开始有了 M 层。每多一层，就是[[periodensystem]]里新的一行——新的**周期**。',
        en: 'Helium (2) fills the K shell, with lithium (3) the L shell begins. Neon (10) fills it with 8 electrons, with sodium (11) the M shell begins. Every new shell is a new row of the [[periodensystem]] – a new **period**.'
      }
    },
    {
      type: 'predict',
      sim: { z: 11, reset: true, locked: ['z'] },
      text: {
        de: 'Chlor hat Z = 17. Wie viele Elektronen sitzen auf seiner äußersten Schale?',
        zh: '氯的 Z = 17。它最外层有几个电子？',
        en: 'Chlorine has Z = 17. How many electrons are on its outermost shell?'
      },
      options: [
        { de: '7', zh: '7 个', en: '7' },
        { de: '1', zh: '1 个', en: '1' },
        { de: '17', zh: '17 个', en: '17' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Stelle Chlor ein (Z = 17) – mit dem Zähler oder durch Klick ins Periodensystem.',
        zh: '调到氯（Z = 17）——用计数器，或者点周期表。',
        en: 'Set chlorine (Z = 17) – with the counter or by clicking the periodic table.'
      },
      goal: s => s.seen.includes('el|17'),
      done: {
        de: 'K2 L8 M7: Chlor hat 7 Außenelektronen ([[valenzelektron]]en) und steht in der **Hauptgruppe VII**. Für die Hauptgruppen gilt: Spalte = Zahl der Außenelektronen (Ausnahme Helium: 2), Zeile = Zahl der Schalen.',
        zh: 'K2 L8 M7：氯最外层有 7 个电子（[[valenzelektron]]），位于**第 VII 主族**。对主族元素来说：列数 = 最外层电子数（氦例外：2 个），行数 = 电子层数。',
        en: 'K2 L8 M7: chlorine has 7 outer electrons ([[valenzelektron]]s) and is in **main group VII**. For the main groups: column = number of outer electrons (except helium: 2), row = number of shells.'
      }
    },
    {
      type: 'task',
      sim: { reset: true, locked: [] },
      text: {
        de: 'Ganz rechts stehen die [[edelgas]]e. Suche alle Elemente bis Z = 20, deren äußerste Schale voll ist: 2 Elektronen auf K, wenn es nur K gibt, sonst 8.',
        zh: '最右边是[[edelgas]]。找出 Z ≤ 20 中最外层已经满了的所有元素：只有 K 层时是 2 个电子，否则是 8 个。',
        en: 'On the far right are the [[edelgas]]es. Find all elements up to Z = 20 whose outermost shell is full: 2 electrons on K if there is only K, otherwise 8.'
      },
      goal: s => [2, 10, 18].every(z => s.seen.includes('el|' + z)),
      done: {
        de: 'Helium, Neon und Argon. Edelgase gehen kaum Verbindungen ein – eine volle Außenschale ist besonders stabil. Man nennt sie [[edelgaskonfiguration]]. Andere Atome erreichen sie, indem sie Elektronen abgeben, aufnehmen oder teilen: Darum geht es in den nächsten Lektionen.',
        zh: '氦、氖和氩。稀有气体几乎不和别的物质化合——满的最外层特别稳定，这叫[[edelgaskonfiguration]]。其他原子要通过失去、得到或共用电子来达到它：这就是接下来几课的内容。',
        en: 'Helium, neon and argon. Noble gases hardly form compounds – a full outer shell is especially stable. It is called the [[edelgaskonfiguration]]. Other atoms reach it by giving away, taking up or sharing electrons: that is what the next lessons are about.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Magnesium hat Z = 12. Wie sind seine Elektronen auf die Schalen verteilt?', zh: '镁的 Z = 12。它的电子在各层上怎样分布？', en: 'Magnesium has Z = 12. How are its electrons distributed over the shells?' },
          options: [{ de: 'K2 L8 M2', zh: 'K2 L8 M2', en: 'K2 L8 M2' }, { de: 'K2 L10', zh: 'K2 L10', en: 'K2 L10' }, { de: 'K8 L4', zh: 'K8 L4', en: 'K8 L4' }],
          answer: 0,
          explain: { de: 'K fasst 2, L 8, die restlichen 2 kommen auf M. Mg steht deshalb in Periode 3, Hauptgruppe II.', zh: 'K 层放 2 个，L 层 8 个，剩下 2 个在 M 层。所以 Mg 位于第 3 周期、第 II 主族。', en: 'K holds 2, L 8, the remaining 2 go to M. So Mg is in period 3, main group II.' }
        },
        {
          q: { de: 'Ein Atom hat 3 Schalen und 5 Außenelektronen. Welches Element ist es?', zh: '一个原子有 3 个电子层，最外层有 5 个电子。它是哪种元素？', en: 'An atom has 3 shells and 5 outer electrons. Which element is it?' },
          options: [{ de: 'Stickstoff (Z = 7)', zh: '氮（Z = 7）', en: 'nitrogen (Z = 7)' }, { de: 'Phosphor (Z = 15)', zh: '磷（Z = 15）', en: 'phosphorus (Z = 15)' }, { de: 'Chlor (Z = 17)', zh: '氯（Z = 17）', en: 'chlorine (Z = 17)' }],
          answer: 1,
          explain: { de: '2 + 8 + 5 = 15: Phosphor, Periode 3, Hauptgruppe V. Stickstoff hat auch 5 Außenelektronen, aber nur 2 Schalen.', zh: '2 + 8 + 5 = 15：磷，第 3 周期、第 V 主族。氮最外层也是 5 个电子，但只有 2 个电子层。', en: '2 + 8 + 5 = 15: phosphorus, period 3, main group V. Nitrogen also has 5 outer electrons but only 2 shells.' }
        },
        {
          q: { de: 'Ein Fluoratom (Z = 9) hat 10 Neutronen. Wie viele Protonen und Elektronen hat es?', zh: '一个氟原子（Z = 9）有 10 个中子。它有多少个质子和电子？', en: 'A fluorine atom (Z = 9) has 10 neutrons. How many protons and electrons does it have?' },
          options: [{ de: '10 Protonen, 9 Elektronen', zh: '10 个质子，9 个电子', en: '10 protons, 9 electrons' }, { de: '9 Protonen, 10 Elektronen', zh: '9 个质子，10 个电子', en: '9 protons, 10 electrons' }, { de: '9 Protonen, 9 Elektronen', zh: '9 个质子，9 个电子', en: '9 protons, 9 electrons' }],
          answer: 2,
          explain: { de: 'Die Ordnungszahl ist die Zahl der Protonen: 9. Ein ungeladenes Atom hat ebenso viele Elektronen. Die Neutronenzahl spielt dafür keine Rolle.', zh: '原子序数就是质子数：9。不带电的原子电子数也一样多。中子数与此无关。', en: 'The atomic number is the number of protons: 9. An uncharged atom has the same number of electrons. The number of neutrons does not matter for this.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { z: 11, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Atom = Kern (Protonen +, Neutronen) + Hülle (Elektronen −); der Kern ist winzig im Vergleich zur Hülle.</li><li>[[ordnungszahl]] Z = Zahl der Protonen = Zahl der Elektronen im ungeladenen Atom.</li><li>Schalen K (bis 2), L, M (bis 8 für Z ≤ 20).</li><li>Periodensystem: Periode = Zahl der Schalen, Hauptgruppe = Zahl der [[valenzelektron]]en.</li><li>[[edelgas]]e haben eine volle Außenschale ([[edelgaskonfiguration]]).</li></ul>',
        zh: '**小结**\n\n<ul><li>原子 = 原子核（质子 +、中子）+ 核外电子（电子 −）；原子核和整个原子比起来非常小。</li><li>[[ordnungszahl]] Z = 质子数 = 不带电原子中的电子数。</li><li>电子层 K（最多 2 个）、L、M（Z ≤ 20 时最多 8 个）。</li><li>元素周期表：周期 = 电子层数，主族 = [[valenzelektron]]数。</li><li>[[edelgas]]的最外层是满的（[[edelgaskonfiguration]]）。</li></ul>',
        en: '**Summary**\n\n<ul><li>Atom = nucleus (protons +, neutrons) + shell region (electrons −); the nucleus is tiny compared with the atom.</li><li>[[ordnungszahl]] Z = number of protons = number of electrons in the uncharged atom.</li><li>Shells K (up to 2), L, M (up to 8 for Z ≤ 20).</li><li>Periodic table: period = number of shells, main group = number of [[valenzelektron]]s.</li><li>[[edelgas]]es have a full outer shell ([[edelgaskonfiguration]]).</li></ul>'
      }
    }
  ]
});
