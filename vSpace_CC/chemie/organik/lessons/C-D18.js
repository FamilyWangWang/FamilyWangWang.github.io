/* C-D18 · Nukleophile Addition an die Carbonylgruppe / 羰基的亲核加成 / Nucleophilic addition to the carbonyl group */
Lab.lesson({
  id: 'C-D18',
  requires: [{ src: 'sims/mech3d.js', module: true }],
  sim: () => Sims.mech3d({ scheme: 'an', schemes: ['an'] }),
  steps: [
    {
      type: 'explain',
      sim: { scheme: 'an', f: 0, reset: true, noArrows: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'Aldehyde und Ketone enthalten die **Carbonylgruppe** C=O. Sauerstoff ist deutlich elektronegativer als Kohlenstoff: Die Doppelbindung ist stark polar, das C-Atom trägt eine positive Teilladung (δ+), das O-Atom eine negative (δ−).\n\nDie Carbonylgruppe ist eben (sp², 120°). Ober- und unterhalb der Ebene ist das δ+-C-Atom frei zugänglich.\n\nIm Modell: **Ethanal** (Acetaldehyd) CH₃–CHO und ein **Cyanid-Ion** ⁻C≡N (links) mit einem freien Elektronenpaar am C-Atom.',
        zh: '醛和酮含有**羰基** C=O。氧的电负性明显大于碳：这个双键极性很强，C 原子带部分正电荷（δ+），O 原子带部分负电荷（δ−）。\n\n羰基是平面的（sp²，120°）。δ+ 的 C 原子从平面的上方和下方都很容易接近。\n\n模型中：**乙醛** CH₃–CHO 和一个**氰根离子** ⁻C≡N（左边），其 C 原子上有一对孤对电子。',
        en: 'Aldehydes and ketones contain the **carbonyl group** C=O. Oxygen is much more electronegative than carbon: the double bond is strongly polar, the C atom carries a partial positive charge (δ+), the O atom a partial negative charge (δ−).\n\nThe carbonyl group is flat (sp², 120°). Above and below the plane the δ+ C atom is freely accessible.\n\nIn the model: **ethanal** (acetaldehyde) CH₃–CHO and a **cyanide ion** ⁻C≡N (left) with a lone pair on its C atom.'
      }
    },
    {
      type: 'predict',
      sim: { scheme: 'an', f: 0, noArrows: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'Das Cyanid-Ion ist ein **Nukleophil**: Es sucht ein Atom mit Elektronenmangel. Welches Atom der Carbonylgruppe greift es an?',
        zh: '氰根离子是一种**亲核试剂**：它寻找缺电子的原子。它会进攻羰基中的哪个原子？',
        en: 'The cyanide ion is a **nucleophile**: it seeks an atom that is short of electrons. Which atom of the carbonyl group does it attack?'
      },
      options: [
        { de: 'das Carbonyl-C-Atom (δ+)', zh: '羰基 C 原子（δ+）', en: 'the carbonyl C atom (δ+)' },
        { de: 'das O-Atom (δ−)', zh: 'O 原子（δ−）', en: 'the O atom (δ−)' },
        { de: 'das C-Atom der Methylgruppe', zh: '甲基上的 C 原子', en: 'the C atom of the methyl group' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { scheme: 'an', f: 0, noArrows: false, locked: ['scheme'] },
      text: {
        de: 'Verfolge den Mechanismus Schritt für Schritt bis zum Produkt.',
        zh: '一步一步跟踪反应机理，直到生成产物。',
        en: 'Follow the mechanism step by step to the product.'
      },
      goal: s => s.seen.includes('an:2'),
      done: {
        de: '**1. Nukleophiler Angriff:** Das freie Elektronenpaar des Cyanid-Ions bildet eine Bindung zum Carbonyl-C-Atom. Gleichzeitig klappt das π-Elektronenpaar der C=O-Bindung zum Sauerstoff. Es entsteht ein **Alkoholat-Ion**; das C-Atom ist jetzt tetraedrisch (sp³).\n\n**2. Protonierung:** Das negativ geladene O-Atom nimmt ein Proton von einem HCN-Molekül auf. Produkt: **2-Hydroxypropannitril** (ein Cyanhydrin); das Cyanid-Ion wird zurückgebildet.\n\nInsgesamt wird HCN an die C=O-Doppelbindung **addiert** – eingeleitet durch ein Nukleophil: **nukleophile Addition (A_N)**.',
        zh: '**1. 亲核进攻：**氰根离子的孤对电子与羰基 C 原子成键。同时 C=O 键的 π 电子对转移到氧上。生成**烷氧负离子**；C 原子现在是四面体构型（sp³）。\n\n**2. 质子化：**带负电荷的 O 原子从 HCN 分子夺取一个质子。产物：**2-羟基丙腈**（一种氰醇）；氰根离子重新生成。\n\n总的来说，HCN **加成**到 C=O 双键上——由亲核试剂引发：**亲核加成（A_N）**。',
        en: '**1. Nucleophilic attack:** the lone pair of the cyanide ion forms a bond to the carbonyl C atom. At the same time the π electron pair of the C=O bond flips onto the oxygen. An **alkoxide ion** forms; the C atom is now tetrahedral (sp³).\n\n**2. Protonation:** the negatively charged O atom takes a proton from an HCN molecule. Product: **2-hydroxypropanenitrile** (a cyanohydrin); the cyanide ion is regenerated.\n\nOverall HCN is **added** across the C=O double bond – started by a nucleophile: **nucleophilic addition (A_N)**.'
      }
    },
    {
      type: 'explain',
      sim: { scheme: 'an', f: 2, noArrows: false, locked: [] },
      text: {
        de: '**Vergleich mit den Alkenen:** Die C=C-Doppelbindung ist unpolar und elektronenreich – sie wird von **Elektrophilen** angegriffen (Brom: elektrophile Addition). Die C=O-Doppelbindung ist polar, ihr C-Atom ist elektronenarm – sie wird von **Nukleophilen** angegriffen.\n\nWeitere nukleophile Additionen:\n• **Alkohol + Aldehyd → Halbacetal.** So schließt sich der Glucose-Ring: Die OH-Gruppe am C5 greift innerhalb desselben Moleküls das Carbonyl-C-Atom C1 an.\n• Wasser + Methanal → Methandiol (in Formalin-Lösung).\n\nKetone reagieren meist langsamer als Aldehyde: Zwei Alkylgruppen schirmen das C-Atom ab und schwächen seine positive Teilladung.',
        zh: '**与烯烃比较：**C=C 双键是非极性的、富电子的——它受到**亲电试剂**进攻（溴：亲电加成）。C=O 双键是极性的，其 C 原子缺电子——它受到**亲核试剂**进攻。\n\n其他亲核加成反应：\n• **醇 + 醛 → 半缩醛。**葡萄糖的环就是这样闭合的：C5 上的 OH 基团在同一分子内进攻羰基 C 原子 C1。\n• 水 + 甲醛 → 甲二醇（存在于福尔马林溶液中）。\n\n酮的反应通常比醛慢：两个烷基屏蔽了 C 原子，并削弱了它的部分正电荷。',
        en: '**Compared with alkenes:** the C=C double bond is non-polar and electron-rich – it is attacked by **electrophiles** (bromine: electrophilic addition). The C=O double bond is polar and its C atom is electron-poor – it is attacked by **nucleophiles**.\n\nMore nucleophilic additions:\n• **Alcohol + aldehyde → hemiacetal.** This is how the glucose ring closes: the OH group on C5 attacks the carbonyl C atom C1 within the same molecule.\n• Water + methanal → methanediol (in formalin solution).\n\nKetones usually react more slowly than aldehydes: two alkyl groups shield the C atom and weaken its partial positive charge.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum wird die C=O-Bindung von Nukleophilen angegriffen, die C=C-Bindung des Ethens aber nicht?', zh: '为什么 C=O 键会受到亲核试剂进攻，而乙烯的 C=C 键不会？', en: 'Why is the C=O bond attacked by nucleophiles but the C=C bond of ethene is not?' },
          options: [{ de: 'Die C=O-Bindung ist polar; das C-Atom trägt eine positive Teilladung.', zh: 'C=O 键是极性的；C 原子带部分正电荷。', en: 'The C=O bond is polar; the C atom carries a partial positive charge.' }, { de: 'Die C=O-Bindung ist eine Dreifachbindung.', zh: 'C=O 键是三键。', en: 'The C=O bond is a triple bond.' }, { de: 'Das O-Atom ist positiv geladen.', zh: 'O 原子带正电荷。', en: 'The O atom is positively charged.' }],
          answer: 0,
          explain: { de: 'Nukleophile bringen ein Elektronenpaar mit und suchen ein Atom mit Elektronenmangel – das ist das δ+-C-Atom der Carbonylgruppe.', zh: '亲核试剂带着一对电子，寻找缺电子的原子——也就是羰基中带 δ+ 的 C 原子。', en: 'Nucleophiles bring an electron pair and look for an atom short of electrons – that is the δ+ C atom of the carbonyl group.' }
        },
        {
          q: { de: 'Wie ändert sich die Gestalt am Carbonyl-C-Atom beim nukleophilen Angriff?', zh: '亲核进攻时，羰基 C 原子周围的构型如何变化？', en: 'How does the shape at the carbonyl C atom change in the nucleophilic attack?' },
          options: [{ de: 'von eben (120°) zu tetraedrisch (109,5°)', zh: '从平面（120°）变为四面体（109.5°）', en: 'from flat (120°) to tetrahedral (109.5°)' }, { de: 'von tetraedrisch zu eben', zh: '从四面体变为平面', en: 'from tetrahedral to flat' }, { de: 'von eben zu linear (180°)', zh: '从平面变为直线（180°）', en: 'from flat to linear (180°)' }],
          answer: 0,
          explain: { de: 'Das C-Atom bekommt einen vierten Bindungspartner und geht von sp² nach sp³ über.', zh: 'C 原子得到第四个成键原子，从 sp² 变为 sp³。', en: 'The C atom gains a fourth bonding partner and changes from sp² to sp³.' }
        },
        {
          q: { de: 'Was entsteht bei der nukleophilen Addition eines Alkohols an einen Aldehyd?', zh: '醇与醛发生亲核加成生成什么？', en: 'What forms in the nucleophilic addition of an alcohol to an aldehyde?' },
          options: [{ de: 'ein Halbacetal', zh: '半缩醛', en: 'a hemiacetal' }, { de: 'ein Ester', zh: '酯', en: 'an ester' }, { de: 'eine Carbonsäure', zh: '羧酸', en: 'a carboxylic acid' }],
          answer: 0,
          explain: { de: 'Das O-Atom des Alkohols greift das Carbonyl-C an; nach der Protonierung trägt dieses C-Atom eine OH- und eine OR-Gruppe: ein Halbacetal (wie im Glucose-Ring).', zh: '醇的 O 原子进攻羰基 C；质子化后，这个 C 原子上连有一个 OH 和一个 OR：即半缩醛（如葡萄糖环中）。', en: 'The alcohol’s O atom attacks the carbonyl C; after protonation this C atom carries an OH and an OR group: a hemiacetal (as in the glucose ring).' }
        }
      ]
    }
  ]
});
