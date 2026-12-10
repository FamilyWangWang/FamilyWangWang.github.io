/* C-D19 · Isomerie im Überblick / 同分异构现象概览 / Isomerism: an overview */
Lab.lesson({
  id: 'C-D19',
  requires: [{ src: 'sims/iso3d.js', module: true }],
  sim: () => Sims.iso3d({ pair: 'chain' }),
  steps: [
    {
      type: 'explain',
      sim: { pair: 'chain', guess: null, reset: true, hideCat: true, locked: ['pair', 'guess'] },
      text: {
        de: '**Isomere** sind Verbindungen mit gleicher Summenformel, aber verschiedener Struktur. Es sind verschiedene Stoffe mit eigenen Eigenschaften.\n\nBeispiel C₄H₁₀: Im **Butan** bilden die vier C-Atome eine unverzweigte Kette, im **2-Methylpropan** ist die Kette verzweigt. Butan siedet bei −0,5 °C, 2-Methylpropan schon bei −11,7 °C: Das kugeligere Molekül hat eine kleinere Oberfläche und schwächere Van-der-Waals-Kräfte.',
        zh: '**同分异构体**是分子式相同但结构不同的化合物。它们是不同的物质，各有自己的性质。\n\n例如 C₄H₁₀：在**丁烷**中，四个 C 原子形成一条无支链的碳链；在 **2-甲基丙烷**中，碳链是有支链的。丁烷的沸点为 −0.5 °C，2-甲基丙烷的沸点为 −11.7 °C：更接近球形的分子表面积更小，范德华力更弱。',
        en: '**Isomers** are compounds with the same molecular formula but a different structure. They are different substances with their own properties.\n\nExample C₄H₁₀: in **butane** the four C atoms form an unbranched chain, in **2-methylpropane** the chain is branched. Butane boils at −0.5 °C, 2-methylpropane at −11.7 °C: the more ball-shaped molecule has a smaller surface and weaker van der Waals forces.'
      }
    },
    {
      type: 'task',
      sim: { pair: 'chain', guess: null, locked: [] },
      text: {
        de: 'Sieh dir die drei Paare C₄H₁₀, C₃H₈O und C₂H₆O an. In allen dreien sind die Atome **unterschiedlich verknüpft** (Konstitutionsisomere). Ordne jedes Paar der richtigen Unterart zu: Gerüst, Stellung der funktionellen Gruppe oder andere funktionelle Gruppe.',
        zh: '观察 C₄H₁₀、C₃H₈O 和 C₂H₆O 这三对分子。三对中原子的**连接方式都不同**（构造异构体）。把每一对归入正确的子类：碳链异构、官能团位置异构或官能团异构。',
        en: 'Look at the three pairs C₄H₁₀, C₃H₈O and C₂H₆O. In all three the atoms are **linked differently** (constitutional isomers). Sort each pair into the right sub-type: skeleton, position of the functional group, or a different functional group.'
      },
      goal: s => ['chain', 'pos', 'func'].every(p => s.seen.includes('ok:' + p)),
      done: {
        de: '• **Gerüstisomere** (Kettenisomere): Butan / 2-Methylpropan – das Kohlenstoffgerüst ist verschieden.\n• **Stellungsisomere:** Propan-1-ol / Propan-2-ol – gleiche funktionelle Gruppe an verschiedener Stelle.\n• **Funktionsisomere:** Ethanol / Dimethylether – verschiedene funktionelle Gruppen (Alkohol, Ether). Ethanol bildet Wasserstoffbrücken und siedet bei 78 °C, Dimethylether bei −25 °C.',
        zh: '• **碳链异构体**：丁烷 / 2-甲基丙烷——碳骨架不同。\n• **位置异构体：**1-丙醇 / 2-丙醇——相同的官能团位于不同位置。\n• **官能团异构体：**乙醇 / 二甲醚——官能团不同（醇、醚）。乙醇能形成氢键，沸点 78 °C，二甲醚的沸点为 −25 °C。',
        en: '• **Skeletal isomers** (chain isomers): butane / 2-methylpropane – the carbon skeleton differs.\n• **Position isomers:** propan-1-ol / propan-2-ol – the same functional group in a different position.\n• **Functional-group isomers:** ethanol / dimethyl ether – different functional groups (alcohol, ether). Ethanol forms hydrogen bonds and boils at 78 °C, dimethyl ether at −25 °C.'
      }
    },
    {
      type: 'predict',
      sim: { pair: 'ez', guess: null, hideCat: true, locked: ['pair', 'guess'] },
      text: {
        de: 'cis- und trans-But-2-en: In beiden Molekülen ist jedes Atom mit denselben Nachbarn verbunden. Die Methylgruppen stehen aber auf derselben bzw. auf entgegengesetzten Seiten der starren Doppelbindung. Welche Art von Isomerie ist das?',
        zh: '顺-2-丁烯和反-2-丁烯：两个分子中每个原子都与相同的原子相连。但甲基分别位于刚性双键的同一侧或两侧。这属于哪种异构？',
        en: 'cis- and trans-but-2-ene: in both molecules every atom is joined to the same neighbours. But the methyl groups are on the same side or on opposite sides of the rigid double bond. What kind of isomerism is this?'
      },
      options: [
        { de: 'Stereoisomerie', zh: '立体异构', en: 'stereoisomerism' },
        { de: 'Konstitutionsisomerie', zh: '构造异构', en: 'constitutional isomerism' },
        { de: 'keine Isomerie – es ist derselbe Stoff', zh: '不是异构——它们是同一种物质', en: 'no isomerism – it is the same substance' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { pair: 'ez', guess: null, locked: [] },
      text: {
        de: 'Ordne die beiden Stereoisomeren-Paare zu: But-2-en sowie Butan-2-ol und sein Spiegelbild.',
        zh: '为两对立体异构体分类：2-丁烯，以及 2-丁醇和它的镜像。',
        en: 'Classify the two pairs of stereoisomers: but-2-ene, and butan-2-ol with its mirror image.'
      },
      goal: s => s.seen.includes('ok:ez') && s.seen.includes('ok:enant'),
      done: {
        de: '• **cis-trans-Isomere** (E/Z-Isomere): Die Doppelbindung ist nicht drehbar, deshalb lassen sich die beiden Formen nicht ineinander umwandeln. Sie haben verschiedene Siedepunkte (3,7 °C und 0,9 °C).\n• **Enantiomere:** Butan-2-ol hat ein C-Atom mit vier verschiedenen Substituenten (Stereozentrum). Bild und Spiegelbild lassen sich nicht zur Deckung bringen. Enantiomere haben **gleiche** Siedepunkte (beide 99,5 °C) und gleiche Dichte; sie unterscheiden sich nur gegenüber anderen chiralen Dingen: in der Drehung von polarisiertem Licht und in der Wirkung auf Enzyme und Rezeptoren.',
        zh: '• **顺反异构体**（E/Z 异构体）：双键不能旋转，所以两种形式不能相互转化。它们的沸点不同（3.7 °C 和 0.9 °C）。\n• **对映异构体：**2-丁醇有一个连接四个不同取代基的 C 原子（手性中心）。实物与镜像不能重合。对映体的沸点**相同**（都是 99.5 °C），密度也相同；它们只在与其他手性事物作用时表现出差别：对偏振光的旋转方向，以及对酶和受体的作用。',
        en: '• **cis–trans isomers** (E/Z isomers): the double bond cannot rotate, so the two forms cannot turn into each other. They have different boiling points (3.7 °C and 0.9 °C).\n• **Enantiomers:** butan-2-ol has a C atom with four different substituents (stereocentre). Object and mirror image cannot be superimposed. Enantiomers have the **same** boiling points (both 99.5 °C) and the same density; they differ only towards other chiral things: in rotating polarised light and in their effect on enzymes and receptors.'
      }
    },
    {
      type: 'explain',
      sim: { pair: 'enant', guess: 'enant', spin: true, locked: [] },
      text: {
        de: '**Vorgehen beim Einordnen zweier Moleküle gleicher Summenformel:**\n\n1. Sind die Atome **gleich verknüpft**? Nein → Konstitutionsisomere (Gerüst, Stellung oder funktionelle Gruppe).\n2. Ja → Lassen sich die Moleküle durch **Drehen um Einfachbindungen** ineinander überführen? Ja → dasselbe Molekül (nur andere Konformation).\n3. Nein → Stereoisomere: Unterschied an einer Doppelbindung → cis-trans; Bild und Spiegelbild → Enantiomere.\n\nDie Zahl möglicher Isomere wächst schnell: C₄H₁₀ hat 2 Isomere, C₈H₁₈ schon 18 Konstitutionsisomere.',
        zh: '**判断两个分子式相同的分子的步骤：**\n\n1. 原子的**连接方式相同**吗？不同 → 构造异构体（碳链、位置或官能团）。\n2. 相同 → 能否通过**绕单键旋转**使两个分子互相转化？能 → 是同一个分子（只是构象不同）。\n3. 不能 → 立体异构体：差别在双键上 → 顺反异构；实物与镜像 → 对映异构。\n\n可能的异构体数目增长很快：C₄H₁₀ 有 2 种异构体，C₈H₁₈ 已有 18 种构造异构体。',
        en: '**How to classify two molecules with the same molecular formula:**\n\n1. Are the atoms **linked in the same way**? No → constitutional isomers (skeleton, position or functional group).\n2. Yes → can the molecules be turned into each other by **rotating about single bonds**? Yes → the same molecule (just another conformation).\n3. No → stereoisomers: difference at a double bond → cis–trans; object and mirror image → enantiomers.\n\nThe number of possible isomers grows fast: C₄H₁₀ has 2 isomers, C₈H₁₈ already 18 constitutional isomers.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Butan-1-ol und Diethylether (C₂H₅–O–C₂H₅) haben beide die Summenformel C₄H₁₀O. Welche Isomerie liegt vor?', zh: '1-丁醇和乙醚（C₂H₅–O–C₂H₅）的分子式都是 C₄H₁₀O。它们属于哪种异构？', en: 'Butan-1-ol and diethyl ether (C₂H₅–O–C₂H₅) both have the formula C₄H₁₀O. What kind of isomerism is this?' },
          options: [{ de: 'Funktionsisomerie', zh: '官能团异构', en: 'functional-group isomerism' }, { de: 'Stellungsisomerie', zh: '位置异构', en: 'position isomerism' }, { de: 'Enantiomerie', zh: '对映异构', en: 'enantiomerism' }],
          answer: 0,
          explain: { de: 'Alkohol (–OH) und Ether (C–O–C) sind verschiedene funktionelle Gruppen.', zh: '醇（–OH）和醚（C–O–C）是不同的官能团。', en: 'Alcohol (–OH) and ether (C–O–C) are different functional groups.' }
        },
        {
          q: { de: 'Welches Paar hat gleiche Siedepunkte?', zh: '哪一对的沸点相同？', en: 'Which pair has the same boiling points?' },
          options: [{ de: 'zwei Enantiomere', zh: '两个对映体', en: 'two enantiomers' }, { de: 'cis- und trans-But-2-en', zh: '顺-2-丁烯和反-2-丁烯', en: 'cis- and trans-but-2-ene' }, { de: 'Ethanol und Dimethylether', zh: '乙醇和二甲醚', en: 'ethanol and dimethyl ether' }],
          answer: 0,
          explain: { de: 'Enantiomere sind Spiegelbilder: Alle Abstände und Winkel sind gleich, daher auch die zwischenmolekularen Kräfte.', zh: '对映体互为镜像：所有键长和键角都相同，因此分子间作用力也相同。', en: 'Enantiomers are mirror images: all distances and angles are the same, and so are the intermolecular forces.' }
        },
        {
          q: { de: 'Warum gibt es bei But-1-en (CH₂=CH–CH₂–CH₃) keine cis-trans-Isomerie?', zh: '为什么 1-丁烯（CH₂=CH–CH₂–CH₃）没有顺反异构？', en: 'Why does but-1-ene (CH₂=CH–CH₂–CH₃) show no cis–trans isomerism?' },
          options: [{ de: 'Ein C-Atom der Doppelbindung trägt zwei gleiche Substituenten (zwei H).', zh: '双键的一个 C 原子连有两个相同的取代基（两个 H）。', en: 'One C atom of the double bond carries two identical substituents (two H).' }, { de: 'Die Doppelbindung ist frei drehbar.', zh: '双键可以自由旋转。', en: 'The double bond can rotate freely.' }, { de: 'But-1-en hat kein Stereozentrum.', zh: '1-丁烯没有手性中心。', en: 'But-1-ene has no stereocentre.' }],
          answer: 0,
          explain: { de: 'Vertauscht man die beiden H-Atome am CH₂, entsteht wieder dasselbe Molekül. cis-trans-Isomerie braucht an beiden C-Atomen der Doppelbindung zwei verschiedene Substituenten.', zh: '交换 CH₂ 上的两个 H 原子，得到的还是同一个分子。顺反异构要求双键两端的 C 原子上各连有两个不同的取代基。', en: 'Swapping the two H atoms on the CH₂ gives the same molecule again. cis–trans isomerism needs two different substituents on each C atom of the double bond.' }
        }
      ]
    }
  ]
});
