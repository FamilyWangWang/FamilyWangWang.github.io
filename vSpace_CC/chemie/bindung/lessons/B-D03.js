/* B-D03 · Orbitalmodell und Hybridisierung / 轨道模型与杂化 / Orbital model and hybridisation */
Lab.lesson({
  id: 'B-D03',
  requires: [{ src: 'sims/orb3d.js', module: true }],
  sim: () => Sims.orb3d({ mode: 'atom', orb: '2s' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'atom', orb: 'all', hyb: 'sp3', mol: 'ch4', twist: 0, hideAngle: false, reset: true, locked: ['mode', 'orb', 'hyb', 'mol', 'twist'] },
      text: {
        de: 'Im Schalenmodell sitzen die Elektronen auf Schalen um den Kern. Wo genau ein Elektron ist, lässt sich aber nicht angeben – die Quantenmechanik zeigt: Man kann nur sagen, **wo sich ein Elektron mit hoher Wahrscheinlichkeit aufhält**. Diesen Raum nennt man [[orbital]] – gezeichnet wird meist der Bereich, in dem das Elektron mit etwa 90 % Wahrscheinlichkeit anzutreffen ist. Jedes Orbital fasst höchstens **2 Elektronen**.\n\nKohlenstoff (1s² 2s² 2p²) hat auf der zweiten Schale ein kugelförmiges **2s-Orbital** und drei hantelförmige **2p-Orbitale** entlang der x-, y- und z-Achse.',
        zh: '在电子层模型中，电子分布在原子核周围的电子层上。但电子究竟在哪里，是无法确定的——量子力学表明：我们只能说出**电子很可能出现在什么地方**。这个空间叫做[[orbital]]——通常画出的是电子出现概率约为 90% 的区域。每个轨道最多容纳 **2 个电子**。\n\n碳原子（1s² 2s² 2p²）的第二电子层有一个球形的 **2s 轨道**和三个沿 x、y、z 轴的哑铃形 **2p 轨道**。',
        en: 'In the shell model the electrons sit on shells round the nucleus. Exactly where an electron is cannot be stated, though – quantum mechanics shows: we can only say **where an electron is likely to be found**. This region is called an [[orbital]] – usually the region drawn is where the electron is found with about 90 % probability. Each orbital holds at most **2 electrons**.\n\nCarbon (1s² 2s² 2p²) has, in its second shell, a spherical **2s orbital** and three dumbbell-shaped **2p orbitals** along the x, y and z axes.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'atom', orb: '2s', hyb: 'sp3', mol: 'ch4', twist: 0, hideAngle: false, locked: ['mode', 'hyb', 'mol', 'twist'] },
      text: {
        de: 'Sieh dir das 2s-Orbital und jedes der drei 2p-Orbitale einzeln an. Drehe das Modell.',
        zh: '分别看一看 2s 轨道和三个 2p 轨道中的每一个。转动模型。',
        en: 'Look at the 2s orbital and at each of the three 2p orbitals on its own. Turn the model.'
      },
      goal: s => ['2s', '2px', '2py', '2pz'].every(o => s.seen.includes('orb:' + o)),
      done: {
        de: 'Die drei 2p-Orbitale sind gleich geformt und haben gleiche Energie; sie stehen im Winkel von **90°** zueinander.\n\nDas ist ein Problem: Im Grundzustand hat Kohlenstoff nur **2 ungepaarte Elektronen** (in zwei p-Orbitalen). Danach könnte er nur 2 Bindungen im Winkel von 90° bilden. Im Methan CH₄ bildet er aber **4 gleiche Bindungen** im Tetraederwinkel von 109,5°.',
        zh: '三个 2p 轨道形状相同、能量相同，彼此成 **90°**。\n\n问题来了：基态的碳原子只有 **2 个未成对电子**（在两个 p 轨道中）。照这样，它只能形成 2 个成 90° 的键。但在甲烷 CH₄ 中，碳形成了 **4 个完全相同的键**，键角为四面体角 109.5°。',
        en: 'The three 2p orbitals have the same shape and the same energy; they are at **90°** to each other.\n\nThat is a problem: in its ground state carbon has only **2 unpaired electrons** (in two p orbitals). So it could only form 2 bonds at 90°. In methane CH₄, however, it forms **4 identical bonds** at the tetrahedral angle of 109.5°.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'hyb', orb: 'all', hyb: 'sp3', mol: 'ch4', twist: 0, hideAngle: true, locked: ['mode', 'orb', 'hyb', 'mol', 'twist'] },
      text: {
        de: 'Die Lösung im Orbitalmodell hat zwei Schritte (siehe Kästchenschema):\n\n1. **Anregung:** Ein Elektron wechselt aus dem 2s- in das leere 2p-Orbital. Jetzt gibt es 4 ungepaarte Elektronen. Die Energie dafür wird durch die zwei zusätzlichen Bindungen mehr als zurückgewonnen.\n2. **[[hybridisierung]]:** Das 2s-Orbital und die drei 2p-Orbitale „mischen“ sich zu **vier gleichen sp³-Hybridorbitalen**. Jedes hat einen großen und einen kleinen Lappen und enthält ein Elektron.\n\nDie Hybridorbitale richten sich so aus, dass sie möglichst weit voneinander entfernt sind.',
        zh: '轨道模型用两步来解决这个问题（见方框图）：\n\n1. **激发：**一个电子从 2s 轨道跃迁到空的 2p 轨道。现在有了 4 个未成对电子。为此所需的能量会因多形成两个键而得到加倍的补偿。\n2. **[[hybridisierung]]：** 2s 轨道和三个 2p 轨道“混合”成**四个完全相同的 sp³ 杂化轨道**。每个杂化轨道有一大一小两瓣，各含一个电子。\n\n杂化轨道的取向使它们彼此相距尽可能远。',
        en: 'The orbital model solves this in two steps (see the box diagram):\n\n1. **Excitation:** one electron moves from the 2s into the empty 2p orbital. Now there are 4 unpaired electrons. The energy needed is more than paid back by the two extra bonds.\n2. **[[hybridisierung]]:** the 2s orbital and the three 2p orbitals “mix” to give **four identical sp³ hybrid orbitals**. Each has one large and one small lobe and holds one electron.\n\nThe hybrid orbitals point so that they are as far apart from each other as possible.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'hyb', orb: 'all', hyb: 'sp3', mol: 'ch4', twist: 0, hideAngle: true, locked: ['mode', 'orb', 'hyb', 'mol', 'twist'] },
      text: {
        de: 'Welchen Winkel schließen zwei der vier sp³-Hybridorbitale miteinander ein?',
        zh: '四个 sp³ 杂化轨道中，任意两个之间的夹角是多少？',
        en: 'What angle do two of the four sp³ hybrid orbitals make with each other?'
      },
      options: [
        { de: '90°', zh: '90°', en: '90°' },
        { de: '109,5°', zh: '109.5°', en: '109.5°' },
        { de: '120°', zh: '120°', en: '120°' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'hyb', orb: 'all', hyb: 'sp3', mol: 'ch4', twist: 0, hideAngle: false, locked: ['mode', 'orb', 'mol', 'twist'] },
      text: {
        de: 'Vier Hybridorbitale zeigen in die Ecken eines [[tetraeder]]s – 109,5°. Kohlenstoff kann aber auch nur das 2s- mit **zwei** oder mit **einem** 2p-Orbital mischen. Sieh dir sp² und sp an.',
        zh: '四个杂化轨道指向[[tetraeder]]的四个顶点——109.5°。但碳原子也可以只让 2s 轨道与**两个**或**一个** 2p 轨道混合。看一看 sp² 和 sp。',
        en: 'Four hybrid orbitals point to the corners of a [[tetraeder]] – 109.5°. But carbon can also mix the 2s with only **two** or only **one** 2p orbital. Look at sp² and sp.'
      },
      goal: s => s.seen.includes('hyb:sp2') && s.seen.includes('hyb:sp'),
      done: {
        de: '**sp²:** 2s + 2 p → 3 Hybridorbitale in einer Ebene, Winkel 120°. Ein p-Orbital bleibt übrig und steht senkrecht auf dieser Ebene.\n\n**sp:** 2s + 1 p → 2 Hybridorbitale, Winkel 180° (linear). Zwei p-Orbitale bleiben übrig, senkrecht zueinander und zur Achse.\n\nDie Zahl der Orbitale bleibt immer gleich: aus 4 Atomorbitalen werden 4 Orbitale.',
        zh: '**sp²：** 2s + 2 个 p → 3 个杂化轨道位于同一平面内，夹角 120°。剩下一个 p 轨道，垂直于这个平面。\n\n**sp：** 2s + 1 个 p → 2 个杂化轨道，夹角 180°（直线形）。剩下两个 p 轨道，彼此垂直，也都垂直于轴线。\n\n轨道的总数始终不变：4 个原子轨道变成 4 个轨道。',
        en: '**sp²:** 2s + 2 p → 3 hybrid orbitals in one plane, angle 120°. One p orbital is left over and stands perpendicular to this plane.\n\n**sp:** 2s + 1 p → 2 hybrid orbitals, angle 180° (linear). Two p orbitals are left over, perpendicular to each other and to the axis.\n\nThe number of orbitals always stays the same: 4 atomic orbitals become 4 orbitals.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'hyb', orb: 'all', hyb: 'sp2', mol: 'ch4', twist: 0, hideAngle: false, locked: ['mode', 'orb', 'hyb', 'mol', 'twist'] },
      text: {
        de: 'Im Ethen H₂C=CH₂ sind beide C-Atome sp²-hybridisiert. Eine Bindung zwischen den C-Atomen entsteht, indem sich zwei sp²-Orbitale auf der Verbindungsachse überlappen. Wie entsteht die **zweite** Bindung der Doppelbindung?',
        zh: '在乙烯 H₂C=CH₂ 中，两个碳原子都是 sp² 杂化。两个 sp² 轨道沿碳碳连线重叠，形成两个碳原子之间的一个键。双键中的**第二个**键是怎样形成的？',
        en: 'In ethene H₂C=CH₂ both C atoms are sp² hybridised. One bond between the C atoms forms when two sp² orbitals overlap on the line joining them. How does the **second** bond of the double bond form?'
      },
      options: [
        { de: 'Zwei weitere sp²-Orbitale überlappen ebenfalls auf der Verbindungsachse.', zh: '另外两个 sp² 轨道也在碳碳连线上重叠。', en: 'Two more sp² orbitals also overlap on the line joining the atoms.' },
        { de: 'Die beiden übrigen p-Orbitale überlappen seitlich, oberhalb und unterhalb der Achse.', zh: '剩下的两个 p 轨道在连线的上方和下方侧面重叠。', en: 'The two left-over p orbitals overlap side by side, above and below the axis.' },
        { de: 'Ein H-Atom stellt sein Elektron beiden C-Atomen zur Verfügung.', zh: '一个氢原子把它的电子同时提供给两个碳原子。', en: 'An H atom provides its electron to both C atoms.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'mol', orb: 'all', hyb: 'sp3', mol: 'ch4', twist: 0, hideAngle: false, locked: ['mode', 'orb', 'hyb', 'twist'] },
      text: {
        de: 'Sieh dir Methan, Ethen und Ethin im Orbitalmodell an. Achte darauf, wo sich die Orbitale überlappen.',
        zh: '用轨道模型看一看甲烷、乙烯和乙炔。注意轨道在哪里重叠。',
        en: 'Look at methane, ethene and ethyne in the orbital model. Pay attention to where the orbitals overlap.'
      },
      goal: s => ['ch4', 'c2h4', 'c2h2'].every(m => s.seen.includes('mol:' + m)),
      done: {
        de: 'Es gibt zwei Arten von Überlappung:\n\n<ul><li>[[sigma_bindung]]: Überlappung **auf** der Verbindungsachse (sp³ + 1s, sp² + sp², sp + sp …). Jede Einfachbindung ist eine σ-Bindung.</li><li>[[pi_bindung]]: **seitliche** Überlappung zweier p-Orbitale, Elektronendichte ober- und unterhalb der Achse.</li></ul>[[doppelbindung]] = 1 σ + 1 π, [[dreifachbindung]] = 1 σ + 2 π. Deshalb ist Ethen eben (Winkel etwa 120°) und Ethin linear (180°). Die π-Bindung überlappt schwächer als die σ-Bindung: C=C (614 kJ/mol) ist nicht doppelt so stark wie C–C (348 kJ/mol).',
        zh: '重叠有两种方式：\n\n<ul><li>[[sigma_bindung]]：在连线**上**重叠（sp³ + 1s、sp² + sp²、sp + sp……）。每个单键都是 σ 键。</li><li>[[pi_bindung]]：两个 p 轨道**侧面**重叠，电子密度位于连线的上方和下方。</li></ul>[[doppelbindung]] = 1 σ + 1 π，[[dreifachbindung]] = 1 σ + 2 π。所以乙烯是平面形（键角约 120°），乙炔是直线形（180°）。π 键的重叠比 σ 键弱：C=C（614 kJ/mol）并没有 C–C（348 kJ/mol）的两倍那么强。',
        en: 'There are two kinds of overlap:\n\n<ul><li>[[sigma_bindung]]: overlap **on** the line joining the atoms (sp³ + 1s, sp² + sp², sp + sp …). Every single bond is a σ bond.</li><li>[[pi_bindung]]: **side-by-side** overlap of two p orbitals, electron density above and below the axis.</li></ul>[[doppelbindung]] = 1 σ + 1 π, [[dreifachbindung]] = 1 σ + 2 π. That is why ethene is planar (angles about 120°) and ethyne is linear (180°). The π overlap is weaker than the σ overlap: C=C (614 kJ/mol) is not twice as strong as C–C (348 kJ/mol).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'mol', orb: 'all', hyb: 'sp3', mol: 'c2h4', twist: 0, hideAngle: false, locked: ['mode', 'orb', 'hyb', 'mol'] },
      text: {
        de: 'Verdrehe im Ethen die rechte CH₂-Gruppe um die C=C-Achse, bis 90°. Beobachte die p-Orbitale und die π-Wolke.',
        zh: '把乙烯右边的 CH₂ 基团绕 C=C 轴扭转，一直转到 90°。观察 p 轨道和 π 电子云。',
        en: 'In ethene, twist the right CH₂ group about the C=C axis up to 90°. Watch the p orbitals and the π cloud.'
      },
      goal: s => s.seen.includes('twist:90'),
      done: {
        de: 'Bei 90° stehen die beiden p-Orbitale senkrecht zueinander – sie überlappen nicht mehr, die π-Bindung ist **gebrochen**. Dafür braucht man rund 270 kJ/mol; bei Raumtemperatur geschieht das praktisch nie.\n\nDeshalb ist die C=C-Doppelbindung **nicht frei drehbar** und es gibt cis- und trans-Isomere. Eine σ-Bindung dagegen bleibt beim Drehen gleich stark: um C–C-Einfachbindungen können sich Molekülteile frei drehen.',
        zh: '转到 90° 时，两个 p 轨道互相垂直——不再重叠，π 键**断开**了。这需要约 270 kJ/mol 的能量；在室温下几乎不会发生。\n\n所以 C=C 双键**不能自由旋转**，因此存在顺式和反式异构体。σ 键则不同，旋转时强度不变：分子的各部分可以绕 C–C 单键自由转动。',
        en: 'At 90° the two p orbitals are perpendicular to each other – they no longer overlap, the π bond is **broken**. That takes about 270 kJ/mol; at room temperature it practically never happens.\n\nThat is why the C=C double bond **cannot rotate freely** and there are cis and trans isomers. A σ bond, on the other hand, stays equally strong when turned: parts of a molecule can rotate freely about C–C single bonds.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie sind die C-Atome im Ethen H₂C=CH₂ hybridisiert?', zh: '乙烯 H₂C=CH₂ 中的碳原子是哪种杂化？', en: 'How are the C atoms in ethene H₂C=CH₂ hybridised?' },
          options: [{ de: 'sp³', zh: 'sp³', en: 'sp³' }, { de: 'sp²', zh: 'sp²', en: 'sp²' }, { de: 'sp', zh: 'sp', en: 'sp' }],
          answer: 1,
          explain: { de: 'Jedes C bildet 3 σ-Bindungen (2 × C–H, 1 × C–C) im Winkel von etwa 120°; das übrige p-Orbital bildet die π-Bindung.', zh: '每个碳原子形成 3 个 σ 键（2 个 C–H，1 个 C–C），键角约 120°；剩下的 p 轨道形成 π 键。', en: 'Each C forms 3 σ bonds (2 × C–H, 1 × C–C) at about 120°; the remaining p orbital forms the π bond.' }
        },
        {
          q: { de: 'Welchen Winkel schließen die beiden Hybridorbitale eines sp-hybridisierten C-Atoms ein?', zh: 'sp 杂化碳原子的两个杂化轨道之间的夹角是多少？', en: 'What angle do the two hybrid orbitals of an sp-hybridised C atom make?' },
          options: [{ de: '109,5°', zh: '109.5°', en: '109.5°' }, { de: '120°', zh: '120°', en: '120°' }, { de: '180°', zh: '180°', en: '180°' }],
          answer: 2,
          explain: { de: 'Zwei Orbitale sind am weitesten voneinander entfernt, wenn sie in entgegengesetzte Richtungen zeigen – das Molekül ist linear, z. B. Ethin.', zh: '两个轨道指向相反方向时彼此相距最远——分子是直线形的，例如乙炔。', en: 'Two orbitals are farthest apart when they point in opposite directions – the molecule is linear, e.g. ethyne.' }
        },
        {
          q: { de: 'Woraus besteht die Dreifachbindung im Ethin?', zh: '乙炔中的三键由什么组成？', en: 'What does the triple bond in ethyne consist of?' },
          options: [{ de: '3 σ-Bindungen', zh: '3 个 σ 键', en: '3 σ bonds' }, { de: '1 σ- und 2 π-Bindungen', zh: '1 个 σ 键和 2 个 π 键', en: '1 σ and 2 π bonds' }, { de: '2 σ- und 1 π-Bindung', zh: '2 个 σ 键和 1 个 π 键', en: '2 σ and 1 π bond' }],
          answer: 1,
          explain: { de: 'Auf der Achse ist nur Platz für eine Überlappung (σ). Die beiden übrigen p-Orbitale jedes C-Atoms überlappen seitlich zu zwei π-Bindungen.', zh: '连线上只能容纳一次重叠（σ）。每个碳原子剩下的两个 p 轨道在侧面重叠，形成两个 π 键。', en: 'There is room for only one overlap on the axis (σ). The two left-over p orbitals of each C atom overlap side by side to give two π bonds.' }
        },
        {
          q: { de: 'Durch welche Überlappung entsteht eine C–H-Bindung im Methan?', zh: '甲烷中的 C–H 键是由哪两个轨道重叠形成的？', en: 'Which overlap forms a C–H bond in methane?' },
          options: [{ de: 'sp³-Orbital des C mit 1s-Orbital des H', zh: '碳的 sp³ 轨道与氢的 1s 轨道', en: 'sp³ orbital of C with 1s orbital of H' }, { de: '2p-Orbital des C mit 1s-Orbital des H', zh: '碳的 2p 轨道与氢的 1s 轨道', en: '2p orbital of C with 1s orbital of H' }, { de: 'zwei p-Orbitale seitlich nebeneinander', zh: '两个 p 轨道侧面重叠', en: 'two p orbitals side by side' }],
          answer: 0,
          explain: { de: 'Im Methan ist C sp³-hybridisiert; jedes der vier sp³-Orbitale überlappt auf der Achse mit dem 1s-Orbital eines H-Atoms (σ-Bindung).', zh: '甲烷中的碳是 sp³ 杂化；四个 sp³ 轨道各自与一个氢原子的 1s 轨道沿连线重叠（σ 键）。', en: 'In methane C is sp³ hybridised; each of the four sp³ orbitals overlaps on the axis with the 1s orbital of an H atom (σ bond).' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'mol', orb: 'all', hyb: 'sp3', mol: 'c2h2', twist: 0, hideAngle: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[orbital]] ist der Raum, in dem sich ein Elektron mit hoher Wahrscheinlichkeit aufhält; es fasst höchstens 2 Elektronen. s-Orbitale sind kugelförmig, p-Orbitale hantelförmig.</li><li>[[hybridisierung]]: sp³ (4 Orbitale, 109,5°), sp² (3 Orbitale, 120°, 1 p übrig), sp (2 Orbitale, 180°, 2 p übrig).</li><li>[[sigma_bindung]]: Überlappung auf der Achse, frei drehbar. [[pi_bindung]]: seitliche Überlappung von p-Orbitalen, nicht drehbar.</li><li>Einfachbindung = σ, Doppelbindung = σ + π, Dreifachbindung = σ + 2 π.</li></ul>Das Orbitalmodell ist ein **Modell**: Es erklärt Bindungswinkel und die starre Doppelbindung, die das Schalenmodell nicht erklären kann.',
        zh: '**小结**\n\n<ul><li>[[orbital]]是电子很可能出现的空间；每个轨道最多容纳 2 个电子。s 轨道是球形，p 轨道是哑铃形。</li><li>[[hybridisierung]]：sp³（4 个轨道，109.5°），sp²（3 个轨道，120°，剩 1 个 p），sp（2 个轨道，180°，剩 2 个 p）。</li><li>[[sigma_bindung]]：在连线上重叠，可以自由旋转。[[pi_bindung]]：p 轨道侧面重叠，不能旋转。</li><li>单键 = σ，双键 = σ + π，三键 = σ + 2 π。</li></ul>轨道模型是一种**模型**：它能解释键角和不能转动的双键，而电子层模型解释不了这些。',
        en: '**Summary**\n\n<ul><li>An [[orbital]] is the region where an electron is likely to be found; it holds at most 2 electrons. s orbitals are spherical, p orbitals dumbbell-shaped.</li><li>[[hybridisierung]]: sp³ (4 orbitals, 109.5°), sp² (3 orbitals, 120°, 1 p left), sp (2 orbitals, 180°, 2 p left).</li><li>[[sigma_bindung]]: overlap on the axis, free rotation. [[pi_bindung]]: side-by-side overlap of p orbitals, no rotation.</li><li>Single bond = σ, double bond = σ + π, triple bond = σ + 2 π.</li></ul>The orbital model is a **model**: it explains bond angles and the rigid double bond, which the shell model cannot.'
      }
    }
  ]
});
