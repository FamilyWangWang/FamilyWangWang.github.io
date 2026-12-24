/* C-D15 · Die DNA-Doppelhelix / DNA 双螺旋 / The DNA double helix */
Lab.lesson({
  id: 'C-D15',
  requires: [{ src: 'sims/bio3d.js', module: true }],
  sim: () => Sims.bio3d({ mode: 'dna', twist: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'dna', twist: 1, hb: false, pair: 'none', reset: true, locked: ['twist', 'hb', 'pair'] },
      text: {
        de: 'Die **DNA** (Desoxyribonukleinsäure) speichert die Erbinformation. Sie besteht aus zwei Strängen, die sich umeinander winden: der **Doppelhelix**.\n\n• Das **Rückgrat** jedes Strangs (grau, mit orangen Phosphatgruppen) besteht abwechselnd aus dem Zucker Desoxyribose und Phosphat.\n• An jedem Zucker hängt eine von vier **Basen**: Adenin (A, grün), Thymin (T, rot), Guanin (G, gelb), Cytosin (C, blau).\n\nDie Basen zeigen nach innen und verbinden die beiden Stränge.',
        zh: '**DNA**（脱氧核糖核酸）储存着遗传信息。它由两条相互缠绕的链组成：**双螺旋**。\n\n• 每条链的**骨架**（灰色，带橙色的磷酸基团）由脱氧核糖和磷酸交替连接而成。\n• 每个糖上连着四种**碱基**之一：腺嘌呤（A，绿）、胸腺嘧啶（T，红）、鸟嘌呤（G，黄）、胞嘧啶（C，蓝）。\n\n碱基朝向内侧，把两条链连接起来。',
        en: '**DNA** (deoxyribonucleic acid) stores genetic information. It consists of two strands wound round each other: the **double helix**.\n\n• The **backbone** of each strand (grey, with orange phosphate groups) consists alternately of the sugar deoxyribose and phosphate.\n• On each sugar sits one of four **bases**: adenine (A, green), thymine (T, red), guanine (G, yellow), cytosine (C, blue).\n\nThe bases point inwards and link the two strands.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'dna', twist: 1, hb: false, pair: 'none', locked: ['hb', 'pair'] },
      text: {
        de: 'Drehe die Helix auf: Stelle die Verdrillung auf 0 %.',
        zh: '把螺旋解开：把扭转调到 0%。',
        en: 'Untwist the helix: set the twist to 0 %.'
      },
      goal: s => s.seen.includes('flat'),
      done: {
        de: 'Ohne Verdrillung sieht die DNA aus wie eine **Strickleiter**: Die Holme sind die Zucker-Phosphat-Rückgrate, die Sprossen die **Basenpaare**. In der echten B-DNA ist die Leiter verdreht: Etwa zehn Basenpaare bilden eine Windung von 3,4 nm Höhe, der Durchmesser beträgt 2 nm.',
        zh: '不扭转时，DNA 看起来像一架**绳梯**：两侧的扶手是糖-磷酸骨架，横档是**碱基对**。真实的 B 型 DNA 中梯子是扭转的：约十个碱基对构成高 3.4 nm 的一圈，直径为 2 nm。',
        en: 'Without the twist the DNA looks like a **rope ladder**: the side rails are the sugar–phosphate backbones, the rungs are the **base pairs**. In real B-DNA the ladder is twisted: about ten base pairs make one turn 3.4 nm high, and the diameter is 2 nm.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'dna', twist: 0, hb: false, pair: 'none', locked: ['twist', 'hb', 'pair'] },
      text: {
        de: 'In der Leiter liegt A immer gegenüber T und G immer gegenüber C. Die Basen halten über Wasserstoffbrücken zusammen. Welches Paar hat mehr Wasserstoffbrücken?',
        zh: '梯子中 A 总是与 T 相对，G 总是与 C 相对。碱基之间通过氢键结合。哪一对的氢键更多？',
        en: 'In the ladder A always lies opposite T and G always opposite C. The bases are held together by hydrogen bonds. Which pair has more hydrogen bonds?'
      },
      options: [
        { de: 'G–C', zh: 'G–C', en: 'G–C' },
        { de: 'A–T', zh: 'A–T', en: 'A–T' },
        { de: 'beide gleich viele', zh: '两者一样多', en: 'both the same number' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'dna', twist: 0, hb: false, pair: 'none', locked: ['twist'] },
      text: {
        de: 'Blende die Wasserstoffbrücken ein und hebe die G–C-Paare hervor.',
        zh: '显示氢键，并突出显示 G–C 碱基对。',
        en: 'Show the hydrogen bonds and highlight the G–C pairs.'
      },
      goal: s => s.seen.includes('hb') && s.seen.includes('pair:GC'),
      done: {
        de: 'A–T-Paare halten mit **zwei**, G–C-Paare mit **drei** Wasserstoffbrücken zusammen. Die Paarung ist **komplementär**: Nur diese beiden Paare passen geometrisch genau zwischen die Rückgrate.\n\nIm Abschnitt hier: 5 A–T- und 5 G–C-Paare → 5 · 2 + 5 · 3 = 25 Wasserstoffbrücken. DNA mit viel G und C muss man stärker erhitzen, um die Stränge zu trennen.',
        zh: 'A–T 对之间有**两个**氢键，G–C 对之间有**三个**氢键。碱基配对是**互补的**：只有这两种碱基对在几何上恰好能嵌在两条骨架之间。\n\n这里的片段中有 5 个 A–T 对和 5 个 G–C 对 → 5 · 2 + 5 · 3 = 25 个氢键。G 和 C 含量高的 DNA 需要加热到更高温度才能使双链分开。',
        en: 'A–T pairs are held by **two**, G–C pairs by **three** hydrogen bonds. The pairing is **complementary**: only these two pairs fit exactly between the backbones.\n\nIn this section: 5 A–T and 5 G–C pairs → 5 · 2 + 5 · 3 = 25 hydrogen bonds. DNA rich in G and C must be heated more strongly to separate the strands.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'dna', twist: 1, hb: true, pair: 'none', locked: [] },
      text: {
        de: 'Die beiden Stränge laufen **antiparallel**: Der eine von 5\' nach 3\', der andere von 3\' nach 5\' (die Zahlen bezeichnen Kohlenstoff-Atome der Desoxyribose).\n\nWeil jede Base ihren Partner festlegt, enthält jeder Strang die vollständige Information. Bei der **Replikation** werden die Wasserstoffbrücken gelöst, und an jeden Einzelstrang wird ein neuer komplementärer Strang angebaut. Jede Tochter-DNA besteht aus einem alten und einem neuen Strang (**semikonservativ**).',
        zh: '两条链是**反向平行**的：一条从 5\' 到 3\'，另一条从 3\' 到 5\'（数字表示脱氧核糖中的碳原子编号）。\n\n由于每个碱基都决定了它的配对碱基，每条链都包含完整的信息。**复制**时氢键断开，每条单链上都合成一条新的互补链。每个子代 DNA 由一条旧链和一条新链组成（**半保留复制**）。',
        en: 'The two strands run **antiparallel**: one from 5\' to 3\', the other from 3\' to 5\' (the numbers refer to carbon atoms of the deoxyribose).\n\nBecause each base determines its partner, each strand contains the complete information. In **replication** the hydrogen bonds are broken and a new complementary strand is built onto each single strand. Each daughter DNA consists of one old and one new strand (**semi-conservative**).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein DNA-Strang lautet 5\'-ATTGC-3\'. Wie lautet der Gegenstrang?', zh: '一条 DNA 链为 5\'-ATTGC-3\'。它的互补链是什么？', en: 'A DNA strand reads 5\'-ATTGC-3\'. What is the complementary strand?' },
          options: [{ de: '3\'-TAACG-5\'', zh: '3\'-TAACG-5\'', en: '3\'-TAACG-5\'' }, { de: '3\'-ATTGC-5\'', zh: '3\'-ATTGC-5\'', en: '3\'-ATTGC-5\'' }, { de: '3\'-GCCAT-5\'', zh: '3\'-GCCAT-5\'', en: '3\'-GCCAT-5\'' }],
          answer: 0,
          explain: { de: 'A ↔ T, G ↔ C, und der Gegenstrang läuft antiparallel.', zh: 'A ↔ T，G ↔ C，并且互补链反向平行。', en: 'A ↔ T, G ↔ C, and the complementary strand runs antiparallel.' }
        },
        {
          q: { de: 'In einer doppelsträngigen DNA sind 30 % der Basen Adenin. Wie viel Prozent sind Guanin?', zh: '某双链 DNA 中 30% 的碱基是腺嘌呤。鸟嘌呤占百分之几？', en: 'In a double-stranded DNA 30 % of the bases are adenine. What percentage is guanine?' },
          options: [{ de: '20 %', zh: '20%', en: '20 %' }, { de: '30 %', zh: '30%', en: '30 %' }, { de: '70 %', zh: '70%', en: '70 %' }],
          answer: 0,
          explain: { de: 'A = T = 30 %, zusammen 60 %. Für G + C bleiben 40 %, also G = C = 20 % (Chargaff-Regel).', zh: 'A = T = 30%，共 60%。G + C 占剩下的 40%，所以 G = C = 20%（查加夫法则）。', en: 'A = T = 30 %, together 60 %. G + C make up the remaining 40 %, so G = C = 20 % (Chargaff’s rule).' }
        },
        {
          q: { de: 'Welche Bindungen werden beim Trennen der beiden DNA-Stränge gelöst?', zh: '两条 DNA 链分开时断开的是哪种键？', en: 'Which bonds are broken when the two DNA strands are separated?' },
          options: [{ de: 'Wasserstoffbrücken zwischen den Basen', zh: '碱基之间的氢键', en: 'hydrogen bonds between the bases' }, { de: 'Elektronenpaarbindungen im Rückgrat', zh: '骨架中的共价键', en: 'covalent bonds in the backbone' }, { de: 'Ionenbindungen zwischen den Phosphatgruppen', zh: '磷酸基团之间的离子键', en: 'ionic bonds between the phosphate groups' }],
          answer: 0,
          explain: { de: 'Die Stränge selbst bleiben intakt; nur die vergleichsweise schwachen Wasserstoffbrücken zwischen den Basenpaaren werden gelöst.', zh: '每条链本身保持完整；只有碱基对之间相对较弱的氢键被断开。', en: 'The strands themselves stay intact; only the comparatively weak hydrogen bonds between the base pairs are broken.' }
        }
      ]
    }
  ]
});
