/* B-C04 · Polare Bindungen und Wasserstoffbrücken / 极性键和氢键 / Polar bonds and hydrogen bonds */
const LOCK_ALL = ['mol', 'liquid', 'd', 'pick'];
Lab.lesson({
  id: 'B-C04',
  requires: ['../shared/elements.js', 'sims/polar.js', { src: 'sims/polar3d.js', module: true }],
  sim: () => Sims.polar3d({ mode: 'mol', mol: 'HCl', mols: ['HCl'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'mol', mol: 'HCl', mols: ['HCl'], reset: true, locked: LOCK_ALL },
      text: {
        de: 'Im Chlorwasserstoff HCl teilen sich H und Cl ein Elektronenpaar – aber nicht gerecht. Chlor ist elektronegativer (EN 3,16) als Wasserstoff (2,20) und zieht das Paar zu sich. Das Cl-Atom bekommt eine negative [[teilladung]] δ−, das H-Atom eine positive δ+. So eine Bindung heißt [[polare_bindung]].\n\nFaustregel: ΔEN unter etwa 0,4 – praktisch unpolar; ab etwa 1,7 – eher Ionen.',
        zh: '在氯化氢 HCl 中，H 和 Cl 共用一对电子——但不是平均共用。氯的电负性（3.16）比氢（2.20）大，把电子对拉向自己。Cl 原子带部分负电荷 δ−（[[teilladung]]），H 原子带部分正电荷 δ+。这样的键叫[[polare_bindung]]。\n\n经验规则：ΔEN 小于约 0.4——基本是非极性的；大于约 1.7——更像离子。',
        en: 'In hydrogen chloride HCl, H and Cl share an electron pair – but not fairly. Chlorine is more electronegative (EN 3.16) than hydrogen (2.20) and pulls the pair towards itself. The Cl atom gets a negative [[teilladung]] δ−, the H atom a positive one δ+. Such a bond is a [[polare_bindung]].\n\nRule of thumb: ΔEN below about 0.4 – practically non-polar; from about 1.7 – rather ions.'
      }
    },
    {
      type: 'task',
      sim: { mols: ['HCl', 'H2O', 'NH3', 'CH4', 'CO2'], locked: ['liquid', 'd', 'pick'] },
      text: {
        de: 'Sieh dir H₂O und CO₂ an. Beide haben polare Bindungen. Achte auf die Ladungsschwerpunkte: die blaue und die rote Raute.',
        zh: '看看 H₂O 和 CO₂。两者都有极性键。注意正负电荷中心：蓝色和红色的小菱形。',
        en: 'Look at H₂O and CO₂. Both have polar bonds. Watch the centres of charge: the blue and the red diamond.'
      },
      goal: s => s.seen.includes('mol|H2O') && s.seen.includes('mol|CO2'),
      done: {
        de: 'Im gewinkelten H₂O liegt der positive Schwerpunkt zwischen den H-Atomen, der negative am O: Das Molekül hat zwei Enden, es ist ein [[dipol]]. Im linearen CO₂ heben sich die beiden polaren Bindungen auf – beide Schwerpunkte fallen auf das C-Atom, kein Dipol. Ebenso CH₄: symmetrisch und kaum polar.',
        zh: '在 V 形的 H₂O 中，正电荷中心在两个 H 原子之间，负电荷中心在 O 上：分子有两个“端”，它是[[dipol]]。在直线形的 CO₂ 中，两个极性键互相抵消——正负电荷中心都落在 C 原子上，不是极性分子。CH₄ 也一样：对称，而且键几乎没有极性。',
        en: 'In the bent H₂O the positive centre lies between the H atoms, the negative one at O: the molecule has two ends, it is a [[dipol]]. In the linear CO₂ the two polar bonds cancel – both centres fall on the C atom, no dipole. The same for CH₄: symmetric and hardly polar.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'stream', liquid: 'water', d: 10, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Ein Kunststoffstab wird mit einem Fell gerieben und dadurch elektrisch geladen. Man hält ihn neben einen dünnen Wasserstrahl. Was passiert?',
        zh: '用毛皮摩擦一根塑料棒，使它带电。把它靠近一股细细的水流。会发生什么？',
        en: 'A plastic rod is rubbed with fur and becomes electrically charged. It is held next to a thin stream of water. What happens?'
      },
      options: [
        { de: 'Der Strahl wird zum Stab hin abgelenkt.', zh: '水流被吸向棒。', en: 'The stream bends towards the rod.' },
        { de: 'Der Strahl wird vom Stab weggedrückt.', zh: '水流被推离棒。', en: 'The stream is pushed away from the rod.' },
        { de: 'Nichts – Wasser ist ja nicht geladen.', zh: '什么也不发生——水又不带电。', en: 'Nothing – water is not charged.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mol', 'liquid', 'pick'] },
      text: {
        de: 'Bring den Stab näher an den Wasserstrahl – auf 3 cm oder weniger.',
        zh: '把棒移近水流——到 3 cm 或更近。',
        en: 'Bring the rod closer to the water stream – to 3 cm or less.'
      },
      goal: s => s.seen.includes('bend|water'),
      done: {
        de: 'Der Strahl biegt sich zum Stab. Die Wassermoleküle sind Dipole: Ihr eines Ende wird vom geladenen Stab angezogen. (Ein Teil des Effekts kommt auch daher, dass sich im Wasser Ladungen verschieben können – auch das hängt mit der Polarität des Wassers zusammen.)',
        zh: '水流向棒弯曲。水分子是极性分子：它的一端被带电的棒吸引。（这个现象有一部分也是因为水里的电荷能够移动——这同样和水的极性有关。）',
        en: 'The stream bends towards the rod. Water molecules are dipoles: one of their ends is attracted by the charged rod. (Part of the effect also comes from charges being able to shift in water – which is also connected with the polarity of water.)'
      }
    },
    {
      type: 'task',
      sim: { liquid: 'hexane', d: 10, locked: ['mol', 'liquid', 'pick'] },
      text: {
        de: 'Jetzt fließt Hexan (C₆H₁₄, ein Bestandteil von Benzin) aus der Bürette. Bring den Stab wieder auf 3 cm oder näher.',
        zh: '现在从滴定管里流出的是己烷（C₆H₁₄，汽油的一种成分）。再把棒移到 3 cm 或更近。',
        en: 'Now hexane (C₆H₁₄, a component of petrol) flows from the burette. Bring the rod to 3 cm or closer again.'
      },
      goal: s => s.seen.includes('near|hexane'),
      done: {
        de: 'Der Hexanstrahl bewegt sich kaum. Hexan besteht nur aus C–H- und C–C-Bindungen (ΔEN höchstens 0,35) – seine Moleküle sind keine Dipole.',
        zh: '己烷液流几乎不动。己烷只含 C–H 键和 C–C 键（ΔEN 最多 0.35）——它的分子不是极性分子。',
        en: 'The hexane stream hardly moves. Hexane contains only C–H and C–C bonds (ΔEN at most 0.35) – its molecules are no dipoles.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'hbond', center: false, locked: ['mol', 'liquid', 'd', 'pick'] },
      text: {
        de: 'Ein H-Atom, das an ein sehr elektronegatives Atom (N, O oder F) gebunden ist, ist stark positiv. Es wird vom freien Elektronenpaar eines Nachbarmoleküls angezogen. Diese Anziehung heißt [[wasserstoffbruecke]] (gestrichelt). Sie ist viel schwächer als eine Elektronenpaarbindung, aber stärker als die Anziehung zwischen unpolaren Molekülen.',
        zh: '与电负性很大的原子（N、O 或 F）相连的 H 原子带有较强的正电。它会被相邻分子的孤电子对吸引。这种吸引叫[[wasserstoffbruecke]]（虚线）。它比共价键弱得多，但比非极性分子之间的吸引强。',
        en: 'An H atom bound to a very electronegative atom (N, O or F) is strongly positive. It is attracted by a lone pair of a neighbouring molecule. This attraction is called a [[wasserstoffbruecke]] (dashed). It is much weaker than a covalent bond, but stronger than the attraction between non-polar molecules.'
      }
    },
    {
      type: 'task',
      sim: { reset: true, locked: ['mol', 'liquid', 'd'] },
      text: {
        de: 'Klicke das mittlere Wassermolekül an. Wie viele Wasserstoffbrücken kann es bilden?',
        zh: '点击中间的水分子。它能形成几个氢键？',
        en: 'Click the middle water molecule. How many hydrogen bonds can it form?'
      },
      goal: s => s.seen.includes('center'),
      done: {
        de: 'Vier: zwei über seine beiden H-Atome, zwei über seine beiden freien Elektronenpaare. Darum siedet Wasser bei 100 °C, obwohl das schwerere H₂S schon bei −60 °C siedet: Beim Verdampfen müssen die Wasserstoffbrücken gelöst werden. Im Eis ist jedes Molekül so mit vier Nachbarn verbunden; das ergibt ein lockeres Gitter – deshalb schwimmt Eis auf Wasser.',
        zh: '四个：两个通过它的两个 H 原子，两个通过它的两对孤电子对。所以水在 100 °C 才沸腾，而更重的 H₂S 在 −60 °C 就沸腾了：蒸发时必须拆开氢键。在冰中，每个分子都这样和四个邻居相连，形成疏松的晶格——所以冰浮在水面上。',
        en: 'Four: two through its two H atoms, two through its two lone pairs. That is why water boils at 100 °C although the heavier H₂S boils at −60 °C: evaporating means breaking the hydrogen bonds. In ice every molecule is linked like this to four neighbours; that gives an open lattice – which is why ice floats on water.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches dieser Moleküle ist ein Dipol?', zh: '下面哪个分子是极性分子？', en: 'Which of these molecules is a dipole?' },
          options: [{ de: 'CO₂', zh: 'CO₂', en: 'CO₂' }, { de: 'NH₃', zh: 'NH₃', en: 'NH₃' }, { de: 'CH₄', zh: 'CH₄', en: 'CH₄' }],
          answer: 1,
          explain: { de: 'NH₃ ist eine Pyramide mit polaren N–H-Bindungen: Die Ladungsschwerpunkte fallen nicht zusammen. CO₂ (linear) und CH₄ (Tetraeder) sind symmetrisch.', zh: 'NH₃ 是三角锥形，N–H 键有极性：正负电荷中心不重合。CO₂（直线形）和 CH₄（正四面体）都是对称的。', en: 'NH₃ is a pyramid with polar N–H bonds: the centres of charge do not coincide. CO₂ (linear) and CH₄ (tetrahedral) are symmetric.' }
        },
        {
          q: { de: 'Welches Atom trägt im HCl-Molekül die negative Teilladung?', zh: 'HCl 分子中哪个原子带部分负电荷？', en: 'Which atom carries the negative partial charge in the HCl molecule?' },
          options: [{ de: 'das H-Atom', zh: 'H 原子', en: 'the H atom' }, { de: 'das Cl-Atom', zh: 'Cl 原子', en: 'the Cl atom' }, { de: 'keines – die Bindung ist unpolar', zh: '都不带——这个键没有极性', en: 'neither – the bond is non-polar' }],
          answer: 1,
          explain: { de: 'Cl hat die höhere Elektronegativität (3,16 gegen 2,20) und zieht das Bindungselektronenpaar zu sich: Cl δ−, H δ+.', zh: 'Cl 的电负性更大（3.16 对 2.20），把成键电子对拉向自己：Cl 带 δ−，H 带 δ+。', en: 'Cl has the higher electronegativity (3.16 vs 2.20) and pulls the bonding pair towards itself: Cl δ−, H δ+.' }
        },
        {
          q: { de: 'Warum siedet Wasser (100 °C) viel höher als Schwefelwasserstoff H₂S (−60 °C)?', zh: '为什么水（100 °C）的沸点比硫化氢 H₂S（−60 °C）高得多？', en: 'Why does water (100 °C) boil much higher than hydrogen sulfide H₂S (−60 °C)?' },
          options: [{ de: 'Wassermoleküle sind schwerer.', zh: '水分子更重。', en: 'Water molecules are heavier.' }, { de: 'Zwischen Wassermolekülen gibt es Wasserstoffbrücken.', zh: '水分子之间有氢键。', en: 'There are hydrogen bonds between water molecules.' }, { de: 'Wasser ist ein Ionengitter.', zh: '水是离子晶格。', en: 'Water is an ionic lattice.' }],
          answer: 1,
          explain: { de: 'H₂O (18 u) ist sogar leichter als H₂S (34 u). Schwefel ist viel weniger elektronegativ als Sauerstoff (2,58 gegen 3,44), darum bildet H₂S kaum Wasserstoffbrücken.', zh: 'H₂O（18 u）甚至比 H₂S（34 u）轻。硫的电负性比氧小得多（2.58 对 3.44），所以 H₂S 几乎不形成氢键。', en: 'H₂O (18 u) is even lighter than H₂S (34 u). Sulfur is much less electronegative than oxygen (2.58 vs 3.44), so H₂S hardly forms hydrogen bonds.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'mol', mol: 'H2O', mols: ['H2', 'HCl', 'H2O', 'NH3', 'CH4', 'CO2'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Unterschiedliche Elektronegativität → [[polare_bindung]] mit [[teilladung]]en δ+ und δ−.</li><li>Ein Molekül ist ein [[dipol]], wenn die Ladungsschwerpunkte nicht zusammenfallen (H₂O, NH₃, HCl); symmetrische Moleküle (CO₂, CH₄) sind keine Dipole.</li><li>Polare Flüssigkeiten wie Wasser werden von geladenen Körpern angezogen, unpolare wie Hexan kaum.</li><li>H an N, O, F + freies Elektronenpaar eines Nachbarn → [[wasserstoffbruecke]]; sie erklärt den hohen Siedepunkt von Wasser und warum Eis schwimmt.</li></ul>',
        zh: '**小结**\n\n<ul><li>电负性不同 → [[polare_bindung]]，带部分电荷 δ+ 和 δ−（[[teilladung]]）。</li><li>正负电荷中心不重合的分子是[[dipol]]（H₂O、NH₃、HCl）；对称的分子（CO₂、CH₄）不是。</li><li>像水这样的极性液体会被带电物体吸引，像己烷这样的非极性液体几乎不会。</li><li>连在 N、O、F 上的 H + 相邻分子的孤电子对 → [[wasserstoffbruecke]]；它解释了水的高沸点以及冰为什么会浮起来。</li></ul>',
        en: '**Summary**\n\n<ul><li>Different electronegativity → [[polare_bindung]] with [[teilladung]]s δ+ and δ−.</li><li>A molecule is a [[dipol]] if its centres of charge do not coincide (H₂O, NH₃, HCl); symmetric molecules (CO₂, CH₄) are not.</li><li>Polar liquids like water are attracted by charged objects, non-polar ones like hexane hardly.</li><li>H on N, O, F + a lone pair of a neighbour → [[wasserstoffbruecke]]; it explains the high boiling point of water and why ice floats.</li></ul>'
      }
    }
  ]
});
