/* B-C02 · Elektronenpaarbindung / 共价键 / Covalent bonding */
const LOCK_ALL = ['d', 'mol', 'octet'];
Lab.lesson({
  id: 'B-C02',
  requires: ['sims/covalent.js', { src: 'sims/covalent3d.js', module: true }],
  sim: () => Sims.covalent3d({ mode: 'approach', d: 250 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'approach', d: 250, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Zwei Wasserstoffatome, jedes mit einem Elektron. Keines hat die [[edelgaskonfiguration]] von Helium (2 Elektronen). Abgeben und aufnehmen wie beim Kochsalz hilft hier nicht: Beide Atome sind gleich, keines gibt sein Elektron her.\n\nUnten siehst du die Energie der beiden Atome in Abhängigkeit von ihrem Abstand (eine Modellkurve). Je weiter sie auseinander sind, desto näher liegt sie bei null.',
        zh: '两个氢原子，各有一个电子。它们都没有氦的[[edelgaskonfiguration]]（2 个电子）。像食盐那样失去和得到电子在这里行不通：两个原子完全一样，谁也不会把电子交出去。\n\n下面是这两个原子的能量随距离变化的情况（一条模型曲线）。离得越远，能量越接近零。',
        en: 'Two hydrogen atoms, each with one electron. Neither has the [[edelgaskonfiguration]] of helium (2 electrons). Giving away and taking up as with table salt does not help here: both atoms are the same, neither hands over its electron.\n\nBelow you see the energy of the two atoms depending on their distance (a model curve). The farther apart they are, the closer it is to zero.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mol', 'octet'] },
      text: {
        de: 'Schiebe die Atome näher zusammen und suche den Abstand, bei dem die Energie am niedrigsten ist.',
        zh: '把两个原子推近，找出能量最低时的距离。',
        en: 'Push the atoms closer together and find the distance at which the energy is lowest.'
      },
      goal: s => s.seen.includes('min'),
      done: {
        de: 'Bei 74 pm liegt das Minimum: −436 kJ/mol. Die beiden Elektronen halten sich jetzt bevorzugt zwischen den Kernen auf und werden von beiden Kernen angezogen – ein gemeinsames Elektronenpaar. Das ist die [[elektronenpaarbindung]]. 74 pm ist die [[bindungslaenge]], 436 kJ/mol ist die [[bindungsenergie_chem]]: So viel Energie braucht man, um 1 mol H₂-Moleküle wieder in Atome zu spalten.',
        zh: '最低点在 74 pm：−436 kJ/mol。两个电子现在主要待在两个原子核之间，同时被两个原子核吸引——形成了共用电子对。这就是[[elektronenpaarbindung]]。74 pm 是[[bindungslaenge]]，436 kJ/mol 是[[bindungsenergie_chem]]：要把 1 mol H₂ 分子重新拆成原子，就需要这么多能量。',
        en: 'The minimum is at 74 pm: −436 kJ/mol. The two electrons now stay mostly between the nuclei and are attracted by both – a shared electron pair. That is the [[elektronenpaarbindung]]. 74 pm is the [[bindungslaenge]], 436 kJ/mol the [[bindungsenergie_chem]]: that much energy is needed to split 1 mol of H₂ molecules back into atoms.'
      }
    },
    {
      type: 'predict',
      sim: { d: 74, locked: LOCK_ALL },
      text: {
        de: 'Was passiert mit der Energie, wenn man die Kerne noch näher als 74 pm zusammendrückt?',
        zh: '如果把两个原子核挤得比 74 pm 还近，能量会怎样？',
        en: 'What happens to the energy if you push the nuclei even closer than 74 pm?'
      },
      options: [
        { de: 'Sie sinkt weiter – die Bindung wird immer stärker.', zh: '继续下降——键越来越强。', en: 'It keeps falling – the bond gets ever stronger.' },
        { de: 'Sie steigt steil an.', zh: '急剧上升。', en: 'It rises steeply.' },
        { de: 'Sie bleibt bei −436 kJ/mol.', zh: '保持在 −436 kJ/mol。', en: 'It stays at −436 kJ/mol.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mol', 'octet'] },
      text: {
        de: 'Probiere es aus: Drücke die Kerne auf 35 pm oder weniger zusammen.',
        zh: '试一试：把两个原子核挤到 35 pm 或更近。',
        en: 'Try it: push the nuclei to 35 pm or less.'
      },
      goal: s => s.seen.includes('close'),
      done: {
        de: 'Die Energie steigt steil und wird sogar positiv: Die beiden positiven Kerne stoßen sich ab. Die Bindungslänge ist der Abstand, bei dem Anziehung (Kerne ↔ Elektronenpaar) und Abstoßung (Kern ↔ Kern) im Gleichgewicht sind.',
        zh: '能量急剧上升，甚至变成正的：两个带正电的原子核互相排斥。键长就是吸引（原子核 ↔ 电子对）和排斥（原子核 ↔ 原子核）达到平衡时的距离。',
        en: 'The energy rises steeply and even becomes positive: the two positive nuclei repel each other. The bond length is the distance at which attraction (nuclei ↔ electron pair) and repulsion (nucleus ↔ nucleus) balance.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'octet', mol: 'H2', mols: ['H2'], octet: true, locked: LOCK_ALL },
      text: {
        de: 'In der [[lewis_formel]] ist das gemeinsame Elektronenpaar ein Strich: H–H. Das Paar zählt für **beide** Atome – jedes H hat damit 2 Elektronen wie Helium.\n\nAndere Nichtmetallatome binden sich so lange, bis jedes von 8 Elektronen umgeben ist, wie die übrigen Edelgase: die [[oktettregel]]. Freie Elektronenpaare zählen dabei mit.',
        zh: '在[[lewis_formel]]中，共用电子对画成一条短线：H–H。这对电子**两个**原子都算——每个 H 原子因此都有 2 个电子，和氦一样。\n\n其他非金属原子会一直成键，直到每个原子周围都有 8 个电子，和其他稀有气体一样：这就是[[oktettregel]]。孤电子对也要算进去。',
        en: 'In the [[lewis_formel]] the shared pair is a dash: H–H. The pair counts for **both** atoms – so each H has 2 electrons like helium.\n\nOther non-metal atoms bond until each is surrounded by 8 electrons, like the other noble gases: the [[oktettregel]]. Lone pairs count too.'
      }
    },
    {
      type: 'task',
      sim: { mol: 'Cl2', mols: ['H2', 'Cl2', 'HCl', 'H2O'], octet: false, reset: true, locked: ['d'] },
      text: {
        de: 'Chlor hat 7 Außenelektronen. Schau dir Cl₂ an und lass die Elektronen um jedes Atom zählen.',
        zh: '氯最外层有 7 个电子。看看 Cl₂，让程序数一数每个原子周围的电子。',
        en: 'Chlorine has 7 outer electrons. Look at Cl₂ and let the electrons around each atom be counted.'
      },
      goal: s => s.seen.includes('oct|Cl2'),
      done: {
        de: 'Jedes Cl teilt ein Elektron mit dem Partner: 1 bindendes Paar + 3 freie Paare = 8 Elektronen. Beim Zählen gehört das bindende Paar zu beiden Kreisen. Probiere auch HCl und H₂O.',
        zh: '每个 Cl 都拿出一个电子和另一个共用：1 对成键电子对 + 3 对孤电子对 = 8 个电子。数的时候，成键电子对同时属于两个圆圈。也试试 HCl 和 H₂O。',
        en: 'Each Cl shares one electron with its partner: 1 bonding pair + 3 lone pairs = 8 electrons. When counting, the bonding pair belongs to both circles. Try HCl and H₂O too.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'N2', mols: ['N2'], octet: false, locked: LOCK_ALL },
      text: {
        de: 'Ein Stickstoffatom hat 5 Außenelektronen. Wie viele gemeinsame Elektronenpaare braucht N₂, damit beide Atome ein Oktett haben?',
        zh: '一个氮原子最外层有 5 个电子。N₂ 需要几对共用电子对，两个原子才都能达到八隅体？',
        en: 'A nitrogen atom has 5 outer electrons. How many shared pairs does N₂ need so that both atoms have an octet?'
      },
      options: [
        { de: '1', zh: '1 对', en: '1' },
        { de: '2', zh: '2 对', en: '2' },
        { de: '3', zh: '3 对', en: '3' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { mols: ['H2', 'Cl2', 'HCl', 'H2O', 'O2', 'N2'], locked: ['d'] },
      text: {
        de: 'Zähle jetzt die Elektronen bei N₂ (und gern auch bei O₂).',
        zh: '现在数一数 N₂ 的电子（也可以看看 O₂）。',
        en: 'Now count the electrons in N₂ (and in O₂ if you like).'
      },
      goal: s => s.seen.includes('oct|N2'),
      done: {
        de: 'N≡N: eine [[dreifachbindung]] (3 Paare = 6 Elektronen) plus ein freies Paar = 8. Jedem N fehlen 3 Elektronen bis zum Oktett, also teilt es 3. Bei O₂ (je 6 Außenelektronen, es fehlen 2) ist es eine [[doppelbindung]] O=O.',
        zh: 'N≡N：一个[[dreifachbindung]]（3 对 = 6 个电子）加上一对孤电子对 = 8。每个 N 离八隅体还差 3 个电子，所以共用 3 个。O₂ 中每个 O 最外层 6 个电子，还差 2 个，所以是[[doppelbindung]] O=O。',
        en: 'N≡N: a [[dreifachbindung]] (3 pairs = 6 electrons) plus one lone pair = 8. Each N lacks 3 electrons for an octet, so it shares 3. In O₂ (6 outer electrons each, 2 missing) it is a [[doppelbindung]] O=O.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele bindende Elektronenpaare hat das Wassermolekül H₂O?', zh: '水分子 H₂O 有几对成键电子对？', en: 'How many bonding pairs does the water molecule H₂O have?' },
          options: [{ de: '1', zh: '1 对', en: '1' }, { de: '2', zh: '2 对', en: '2' }, { de: '4', zh: '4 对', en: '4' }],
          answer: 1,
          explain: { de: 'Zwei O–H-Bindungen, dazu zwei freie Paare am O: zusammen 8 Elektronen um das O-Atom.', zh: '两个 O–H 键，再加上 O 上的两对孤电子对：O 原子周围一共 8 个电子。', en: 'Two O–H bonds plus two lone pairs on O: 8 electrons around the O atom in total.' }
        },
        {
          q: { de: 'Wie viele freie Elektronenpaare hat das Chloratom im HCl-Molekül?', zh: 'HCl 分子中的氯原子有几对孤电子对？', en: 'How many lone pairs does the chlorine atom in the HCl molecule have?' },
          options: [{ de: '1', zh: '1 对', en: '1' }, { de: '3', zh: '3 对', en: '3' }, { de: '4', zh: '4 对', en: '4' }],
          answer: 1,
          explain: { de: 'Cl hat 7 Außenelektronen: 1 davon in der Bindung zum H, die anderen 6 bilden 3 freie Paare. 1 bindendes + 3 freie Paare = Oktett.', zh: 'Cl 最外层有 7 个电子：1 个用于和 H 成键，另外 6 个组成 3 对孤电子对。1 对成键 + 3 对孤电子对 = 八隅体。', en: 'Cl has 7 outer electrons: 1 goes into the bond to H, the other 6 form 3 lone pairs. 1 bonding + 3 lone pairs = octet.' }
        },
        {
          q: { de: 'Warum bilden zwei Heliumatome kein He₂-Molekül?', zh: '为什么两个氦原子不形成 He₂ 分子？', en: 'Why do two helium atoms not form an He₂ molecule?' },
          options: [{ de: 'Helium hat schon eine volle Schale – durch Teilen gewinnt es nichts.', zh: '氦的电子层已经满了——共用电子对它没有好处。', en: 'Helium already has a full shell – it gains nothing by sharing.' }, { de: 'Heliumatome sind zu schwer.', zh: '氦原子太重了。', en: 'Helium atoms are too heavy.' }, { de: 'Helium hat keine Elektronen.', zh: '氦没有电子。', en: 'Helium has no electrons.' }],
          answer: 0,
          explain: { de: 'Mit 2 Elektronen ist die K-Schale voll. Ein Edelgas hat schon die stabile Konfiguration, die andere Atome erst durch Bindungen erreichen.', zh: 'K 层有 2 个电子就满了。稀有气体本来就有其他原子要通过成键才能达到的稳定构型。', en: 'With 2 electrons the K shell is full. A noble gas already has the stable configuration that other atoms only reach by bonding.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'octet', mol: 'N2', mols: ['H2', 'Cl2', 'HCl', 'H2O', 'O2', 'N2'], octet: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Nichtmetallatome erreichen die [[edelgaskonfiguration]], indem sie Elektronen teilen: [[elektronenpaarbindung]].</li><li>Das gemeinsame Paar zieht beide Kerne an; die [[bindungslaenge]] ist der Abstand mit der niedrigsten Energie (H₂: 74 pm, 436 kJ/mol).</li><li>[[oktettregel]]: um jedes Atom 8 Elektronen (H: 2); bindende Paare zählen für beide Atome.</li><li>Einfach-, [[doppelbindung]] und [[dreifachbindung]]: H–H, O=O, N≡N.</li></ul>',
        zh: '**小结**\n\n<ul><li>非金属原子通过共用电子达到[[edelgaskonfiguration]]：[[elektronenpaarbindung]]。</li><li>共用电子对同时吸引两个原子核；[[bindungslaenge]]是能量最低时的距离（H₂：74 pm，436 kJ/mol）。</li><li>[[oktettregel]]：每个原子周围 8 个电子（H：2 个）；成键电子对两个原子都算。</li><li>单键、[[doppelbindung]]和[[dreifachbindung]]：H–H、O=O、N≡N。</li></ul>',
        en: '**Summary**\n\n<ul><li>Non-metal atoms reach the [[edelgaskonfiguration]] by sharing electrons: [[elektronenpaarbindung]].</li><li>The shared pair attracts both nuclei; the [[bindungslaenge]] is the distance of lowest energy (H₂: 74 pm, 436 kJ/mol).</li><li>[[oktettregel]]: 8 electrons around each atom (H: 2); bonding pairs count for both atoms.</li><li>Single, [[doppelbindung]] and [[dreifachbindung]]: H–H, O=O, N≡N.</li></ul>'
      }
    }
  ]
});
