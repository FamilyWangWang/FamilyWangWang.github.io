/* C-D16 · Die Sekundärstruktur der Proteine / 蛋白质的二级结构 / The secondary structure of proteins */
Lab.lesson({
  id: 'C-D16',
  requires: [{ src: 'sims/bio3d.js', module: true }],
  sim: () => Sims.bio3d({ mode: 'prot', str: 'alpha' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'prot', str: 'alpha', hb: false, reset: true, locked: ['str', 'hb'] },
      text: {
        de: 'Die Reihenfolge der Aminosäuren in einem Protein heißt **Primärstruktur**. Die Kette liegt aber nicht ungeordnet da: Abschnitte falten sich zu regelmäßigen Formen, der **Sekundärstruktur**.\n\nIm Modell siehst du eine **α-Helix**: Das Rückgrat (blau, mit den Cα-Atomen) windet sich zu einer rechtsgängigen Schraube, die Seitenketten (grün) zeigen nach außen.',
        zh: '蛋白质中氨基酸的排列顺序叫做**一级结构**。但肽链并不是杂乱无章的：一些片段会折叠成规则的形状，即**二级结构**。\n\n模型中是一个 **α 螺旋**：骨架（蓝色，带 Cα 原子）盘绕成右手螺旋，侧链（绿色）朝向外侧。',
        en: 'The sequence of amino acids in a protein is called the **primary structure**. But the chain does not lie about at random: sections fold into regular shapes, the **secondary structure**.\n\nThe model shows an **α-helix**: the backbone (blue, with the Cα atoms) winds into a right-handed screw, and the side chains (green) point outwards.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'prot', str: 'alpha', hb: false, locked: ['str'] },
      text: {
        de: 'Blende die Wasserstoffbrücken ein. Zwischen welchen Atomen bilden sie sich?',
        zh: '显示氢键。它们在哪些原子之间形成？',
        en: 'Show the hydrogen bonds. Between which atoms do they form?'
      },
      goal: s => s.seen.includes('hb:alpha'),
      done: {
        de: 'Die C=O-Gruppe (rot) der Aminosäure i bildet eine Wasserstoffbrücke zur N–H-Gruppe (blau) der Aminosäure i + 4. Alle Brücken verlaufen etwa parallel zur Achse und halten die Schraube zusammen.\n\nEine Windung umfasst 3,6 Aminosäuren und ist 0,54 nm hoch. Die Wasserstoffbrücken bilden sich nur zwischen Atomen des **Rückgrats** – die Seitenketten sind nicht beteiligt.',
        zh: '第 i 个氨基酸的 C=O 基团（红）与第 i + 4 个氨基酸的 N–H 基团（蓝）形成氢键。所有氢键大致平行于螺旋轴，把螺旋固定在一起。\n\n每圈包含 3.6 个氨基酸，高 0.54 nm。氢键只在**骨架**原子之间形成——侧链不参与。',
        en: 'The C=O group (red) of amino acid i forms a hydrogen bond to the N–H group (blue) of amino acid i + 4. All the bonds run roughly parallel to the axis and hold the screw together.\n\nOne turn contains 3.6 amino acids and is 0.54 nm high. The hydrogen bonds form only between atoms of the **backbone** – the side chains are not involved.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'prot', str: 'beta', hb: false, locked: ['str', 'hb'] },
      text: {
        de: 'Die zweite häufige Sekundärstruktur ist das **β-Faltblatt**: gestreckte Kettenabschnitte, die nebeneinander liegen. Wo bilden sich hier die Wasserstoffbrücken?',
        zh: '第二种常见的二级结构是 **β 折叠**：伸展的肽链片段并排排列。这里的氢键在哪里形成？',
        en: 'The second common secondary structure is the **β-sheet**: stretched sections of chain lying side by side. Where do the hydrogen bonds form here?'
      },
      options: [
        { de: 'zwischen C=O und N–H benachbarter Stränge', zh: '相邻链的 C=O 与 N–H 之间', en: 'between C=O and N–H of neighbouring strands' },
        { de: 'innerhalb eines Strangs von i nach i + 4', zh: '同一条链内从 i 到 i + 4', en: 'within one strand from i to i + 4' },
        { de: 'nur zwischen den Seitenketten', zh: '只在侧链之间', en: 'only between the side chains' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'prot', str: 'beta', hb: false, locked: ['str'] },
      text: {
        de: 'Blende im β-Faltblatt die Wasserstoffbrücken ein.',
        zh: '在 β 折叠中显示氢键。',
        en: 'Show the hydrogen bonds in the β-sheet.'
      },
      goal: s => s.seen.includes('hb:beta'),
      done: {
        de: 'Die Wasserstoffbrücken verbinden die Rückgrate **benachbarter Stränge** quer zur Kettenrichtung. Hier laufen die Stränge **antiparallel** (Pfeile von N nach C). Die Seitenketten zeigen abwechselnd nach oben und unten, das Blatt ist leicht gefaltet wie ein Fächer. Seide besteht großenteils aus β-Faltblättern.',
        zh: '氢键垂直于肽链方向，连接**相邻链**的骨架。这里各条链是**反向平行**的（箭头从 N 端指向 C 端）。侧链交替朝上和朝下，整个片层像折扇一样略有褶皱。蚕丝主要由 β 折叠构成。',
        en: 'The hydrogen bonds link the backbones of **neighbouring strands** across the chain direction. Here the strands run **antiparallel** (arrows from N to C). The side chains point alternately up and down, and the sheet is slightly pleated like a fan. Silk consists largely of β-sheets.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'prot', str: 'alpha', hb: true, locked: [] },
      text: {
        de: '**Die vier Strukturebenen eines Proteins:**\n\n1. **Primärstruktur:** Aminosäure-Sequenz (Peptidbindungen).\n2. **Sekundärstruktur:** α-Helix und β-Faltblatt (Wasserstoffbrücken im Rückgrat).\n3. **Tertiärstruktur:** die räumliche Faltung der ganzen Kette – gehalten durch Wechselwirkungen der Seitenketten: Disulfidbrücken, Ionenbindungen, Wasserstoffbrücken, Van-der-Waals-Kräfte.\n4. **Quartärstruktur:** mehrere Ketten lagern sich zusammen (Hämoglobin: vier Ketten).\n\nBeim Kochen eines Eis werden die Ebenen 2–4 zerstört (**Denaturierung**), die Primärstruktur bleibt erhalten.',
        zh: '**蛋白质的四级结构层次：**\n\n1. **一级结构：**氨基酸序列（肽键）。\n2. **二级结构：**α 螺旋和 β 折叠（骨架中的氢键）。\n3. **三级结构：**整条肽链的空间折叠——由侧链之间的相互作用维持：二硫键、离子键、氢键、范德华力。\n4. **四级结构：**多条肽链聚集在一起（血红蛋白：四条链）。\n\n煮鸡蛋时第 2–4 级结构被破坏（**变性**），一级结构保持不变。',
        en: '**The four structural levels of a protein:**\n\n1. **Primary structure:** amino-acid sequence (peptide bonds).\n2. **Secondary structure:** α-helix and β-sheet (hydrogen bonds in the backbone).\n3. **Tertiary structure:** the three-dimensional folding of the whole chain – held by interactions of the side chains: disulfide bridges, ionic bonds, hydrogen bonds, van der Waals forces.\n4. **Quaternary structure:** several chains associate (haemoglobin: four chains).\n\nWhen an egg is boiled, levels 2–4 are destroyed (**denaturation**); the primary structure is kept.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Aminosäuren umfasst eine Windung der α-Helix?', zh: 'α 螺旋每圈包含多少个氨基酸？', en: 'How many amino acids make up one turn of the α-helix?' },
          options: [{ de: '3,6', zh: '3.6', en: '3.6' }, { de: '4', zh: '4', en: '4' }, { de: '10', zh: '10', en: '10' }],
          answer: 0,
          explain: { de: '3,6 Aminosäuren pro Windung, 0,54 nm Ganghöhe. Die Wasserstoffbrücke reicht von i nach i + 4, also etwas mehr als eine Windung weiter.', zh: '每圈 3.6 个氨基酸，螺距 0.54 nm。氢键从 i 连到 i + 4，即略多于一圈之后。', en: '3.6 amino acids per turn, pitch 0.54 nm. The hydrogen bond reaches from i to i + 4, a little more than one turn further on.' }
        },
        {
          q: { de: 'Welche Bindungen bestimmen die Sekundärstruktur?', zh: '决定二级结构的是哪种键？', en: 'Which bonds determine the secondary structure?' },
          options: [{ de: 'Wasserstoffbrücken zwischen C=O- und N–H-Gruppen des Rückgrats', zh: '骨架中 C=O 与 N–H 基团之间的氢键', en: 'hydrogen bonds between C=O and N–H groups of the backbone' }, { de: 'Disulfidbrücken zwischen Cystein-Seitenketten', zh: '半胱氨酸侧链之间的二硫键', en: 'disulfide bridges between cysteine side chains' }, { de: 'Peptidbindungen', zh: '肽键', en: 'peptide bonds' }],
          answer: 0,
          explain: { de: 'Peptidbindungen legen die Primärstruktur fest, Disulfidbrücken gehören zur Tertiärstruktur.', zh: '肽键决定一级结构，二硫键属于三级结构。', en: 'Peptide bonds fix the primary structure; disulfide bridges belong to the tertiary structure.' }
        },
        {
          q: { de: 'Was bleibt beim Denaturieren eines Proteins durch Hitze erhalten?', zh: '蛋白质受热变性时，什么保持不变？', en: 'What is kept when a protein is denatured by heat?' },
          options: [{ de: 'die Primärstruktur', zh: '一级结构', en: 'the primary structure' }, { de: 'die α-Helices', zh: 'α 螺旋', en: 'the α-helices' }, { de: 'die Form des aktiven Zentrums', zh: '活性中心的形状', en: 'the shape of the active site' }],
          answer: 0,
          explain: { de: 'Hitze bricht die schwachen Wechselwirkungen; die Peptidbindungen (Elektronenpaarbindungen) bleiben bestehen.', zh: '热量破坏的是弱相互作用；肽键（共价键）保持不变。', en: 'Heat breaks the weak interactions; the peptide bonds (covalent bonds) remain.' }
        }
      ]
    }
  ]
});
