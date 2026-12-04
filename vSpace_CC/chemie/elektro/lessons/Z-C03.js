/* Z-C03 · Die galvanische Zelle: das Daniell-Element / 原电池：丹尼尔电池 / The galvanic cell: the Daniell cell */
Lab.lesson({
  id: 'Z-C03',
  requires: [{ src: 'sims/cell3d.js', module: true }],
  sim: () => Sims.cell3d({ left: 'Zn', right: 'Cu' }),
  steps: [
    {
      type: 'explain',
      sim: { left: 'Zn', right: 'Cu', bridge: true, mode: 'volt', hidePol: true, reset: true, showE: false, locked: ['left', 'right', 'bridge', 'mode'] },
      text: {
        de: 'Stellt man Zink direkt in Kupfersulfatlösung, gehen die Elektronen vom Zink unmittelbar auf die Cu²⁺-Ionen über. Die Energie wird nur als Wärme frei.\n\nTrennt man die beiden Teilreaktionen räumlich, müssen die Elektronen einen Umweg nehmen – durch einen Draht. So entsteht elektrischer Strom. Das ist das **Daniell-Element**: links ein Zinkblech in Zinksulfatlösung, rechts ein Kupferblech in Kupfersulfatlösung. Jede Seite ist eine [[halbzelle]]. Verbunden sind sie durch einen Draht über ein Messgerät und durch eine [[salzbruecke]].',
        zh: '把锌直接放入硫酸铜溶液中，电子会从锌直接转移到 Cu²⁺ 离子上。能量只以热的形式放出。\n\n如果把两个半反应在空间上分开，电子就必须绕道——通过导线。这样就产生了电流。这就是**丹尼尔电池**：左边是插在硫酸锌溶液中的锌片，右边是插在硫酸铜溶液中的铜片。每一边都是一个[[halbzelle]]。它们通过一根接有电压表的导线和一个[[salzbruecke]]相连。',
        en: 'If zinc is put straight into copper sulfate solution, the electrons pass directly from the zinc to the Cu²⁺ ions. The energy is released only as heat.\n\nIf the two half-reactions are separated in space, the electrons have to take a detour – through a wire. This makes an electric current. That is the **Daniell cell**: on the left a zinc plate in zinc sulfate solution, on the right a copper plate in copper sulfate solution. Each side is a [[halbzelle]]. They are joined by a wire over a voltmeter and by a [[salzbruecke]].'
      }
    },
    {
      type: 'predict',
      sim: { left: 'Zn', right: 'Cu', bridge: true, mode: 'volt', hidePol: true, showE: false, locked: ['left', 'right', 'bridge', 'mode'] },
      text: {
        de: 'Das Messgerät zeigt 1,10 V. Welches Blech ist der Minuspol – also die Seite, von der die Elektronen in den Draht fließen?',
        zh: '电压表显示 1.10 V。哪一块金属片是负极——也就是电子从哪一边流入导线？',
        en: 'The voltmeter shows 1.10 V. Which plate is the negative pole – the side from which the electrons flow into the wire?'
      },
      options: [
        { de: 'das Zinkblech', zh: '锌片', en: 'the zinc plate' },
        { de: 'das Kupferblech', zh: '铜片', en: 'the copper plate' },
        { de: 'keines – die Elektronen fließen abwechselnd in beide Richtungen', zh: '都不是——电子交替地朝两个方向流动', en: 'neither – the electrons flow back and forth in both directions' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { left: 'Zn', right: 'Cu', bridge: true, mode: 'volt', hidePol: false, showE: false, locked: ['left', 'right', 'bridge'] },
      text: {
        de: 'Ersetze das Messgerät durch einen kleinen Motor und beobachte, wohin die Elektronen (gelb) fließen.',
        zh: '用一个小电动机代替电压表，观察电子（黄色）往哪里流动。',
        en: 'Replace the voltmeter by a small motor and watch where the electrons (yellow) flow.'
      },
      goal: s => s.mode === 'motor' && s.bridge && s.left === 'Zn' && s.right === 'Cu',
      done: {
        de: 'Der Motor dreht sich. Die Elektronen fließen vom Zink durch den Draht zum Kupfer:\n\n<ul><li>Zink ist unedler und gibt Elektronen ab: Zn → Zn²⁺ + 2 e⁻. Das Zinkblech ist der **Minuspol**; hier findet die Oxidation statt – diese Elektrode heißt [[anode]].</li><li>Am Kupferblech nehmen Cu²⁺-Ionen die Elektronen auf: Cu²⁺ + 2 e⁻ → Cu. Das Kupferblech ist der **Pluspol**; hier findet die Reduktion statt – diese Elektrode heißt [[kathode]].</li></ul>Das Zinkblech wird mit der Zeit dünner, auf dem Kupferblech wächst Kupfer.',
        zh: '电动机转起来了。电子从锌通过导线流向铜：\n\n<ul><li>锌更活泼，失去电子：Zn → Zn²⁺ + 2 e⁻。锌片是**负极**；这里发生氧化反应——这个电极叫做[[anode]]。</li><li>在铜片上，Cu²⁺ 离子得到电子：Cu²⁺ + 2 e⁻ → Cu。铜片是**正极**；这里发生还原反应——这个电极叫做[[kathode]]。</li></ul>随着时间推移，锌片变薄，铜片上长出了铜。',
        en: 'The motor turns. The electrons flow from the zinc through the wire to the copper:\n\n<ul><li>Zinc is less noble and gives up electrons: Zn → Zn²⁺ + 2 e⁻. The zinc plate is the **negative pole**; oxidation takes place here – this electrode is called the [[anode]].</li><li>At the copper plate Cu²⁺ ions take up the electrons: Cu²⁺ + 2 e⁻ → Cu. The copper plate is the **positive pole**; reduction takes place here – this electrode is called the [[kathode]].</li></ul>Over time the zinc plate gets thinner and copper grows on the copper plate.'
      }
    },
    {
      type: 'predict',
      sim: { left: 'Zn', right: 'Cu', bridge: true, mode: 'motor', hidePol: false, showE: false, locked: ['left', 'right', 'bridge', 'mode'] },
      text: {
        de: 'Was passiert, wenn man die Salzbrücke herausnimmt?',
        zh: '如果把盐桥拿走，会发生什么？',
        en: 'What happens if the salt bridge is taken out?'
      },
      options: [
        { de: 'Nichts – die Elektronen fließen ja durch den Draht.', zh: '什么也不变——电子本来就是通过导线流动的。', en: 'Nothing – the electrons flow through the wire anyway.' },
        { de: 'Der Motor bleibt stehen.', zh: '电动机停止转动。', en: 'The motor stops.' },
        { de: 'Der Motor dreht sich schneller.', zh: '电动机转得更快。', en: 'The motor turns faster.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { left: 'Zn', right: 'Cu', bridge: true, mode: 'motor', hidePol: false, showE: false, locked: ['left', 'right', 'mode'] },
      text: {
        de: 'Nimm die Salzbrücke heraus.',
        zh: '把盐桥拿走。',
        en: 'Take the salt bridge out.'
      },
      goal: s => !s.bridge && s.mode === 'motor',
      done: {
        de: 'Der Motor bleibt stehen. Ohne Salzbrücke ist der Stromkreis nicht geschlossen: Links würden immer mehr Zn²⁺-Ionen entstehen, rechts immer mehr Cu²⁺-Ionen verschwinden – die Lösungen würden sich sofort elektrisch aufladen und den Elektronenfluss stoppen.\n\nIn der Salzbrücke (z. B. mit Kaliumnitrat KNO₃) wandern Ionen und gleichen die Ladungen aus: NO₃⁻-Ionen zur Zinkseite, K⁺-Ionen zur Kupferseite. Im Draht fließen Elektronen, in der Lösung wandern Ionen – zusammen ein geschlossener Stromkreis.',
        zh: '电动机停止转动了。没有盐桥，电路就不是闭合的：左边会产生越来越多的 Zn²⁺ 离子，右边的 Cu²⁺ 离子会越来越少——两边的溶液会立刻带上电荷，阻止电子继续流动。\n\n在盐桥中（例如装有硝酸钾 KNO₃），离子移动并平衡电荷：NO₃⁻ 离子移向锌那一边，K⁺ 离子移向铜那一边。导线中电子流动，溶液中离子移动——合起来形成一个闭合电路。',
        en: 'The motor stops. Without the salt bridge the circuit is not closed: more and more Zn²⁺ ions would form on the left and more and more Cu²⁺ ions would disappear on the right – the solutions would charge up at once and stop the flow of electrons.\n\nIn the salt bridge (e.g. with potassium nitrate KNO₃) ions move and balance the charges: NO₃⁻ ions towards the zinc side, K⁺ ions towards the copper side. Electrons flow in the wire, ions move in the solution – together a closed circuit.'
      }
    },
    {
      type: 'task',
      sim: { left: 'Zn', right: 'Cu', bridge: true, mode: 'volt', hidePol: false, showE: false, locked: ['bridge', 'mode'] },
      text: {
        de: 'Kombiniere andere Halbzellen. Finde die Kombination mit der **größten** Spannung.',
        zh: '组合其他的半电池。找出电压**最大**的组合。',
        en: 'Combine other half-cells. Find the combination with the **largest** voltage.'
      },
      goal: s => s.bridge && s.mode === 'volt' && [s.left, s.right].sort().join() === 'Ag,Zn',
      done: {
        de: 'Zink und Silber liefern 1,56 V – die beiden Metalle, die in der Redoxreihe am weitesten auseinanderliegen. Je größer der Abstand in der Redoxreihe, desto größer die Spannung.',
        zh: '锌和银产生 1.56 V——它们是在氧化还原顺序中相距最远的两种金属。在氧化还原顺序中相距越远，电压就越大。',
        en: 'Zinc and silver give 1.56 V – the two metals furthest apart in the redox series. The further apart in the redox series, the larger the voltage.'
      }
    },
    {
      type: 'explain',
      sim: { left: 'Zn', right: 'Cu', bridge: true, mode: 'volt', showE: true, hidePol: false, locked: ['bridge', 'mode'] },
      text: {
        de: 'Man kann jeder Halbzelle eine Zahl geben, das [[standardpotential]] E⁰ (gemessen gegen eine Wasserstoff-Halbzelle als Nullpunkt): Zn −0,76 V, Fe −0,44 V, Cu +0,34 V, Ag +0,80 V. Die Redoxreihe ist damit eine Zahlenachse.\n\nDie Spannung einer galvanischen Zelle ist die Differenz:\n\n**U = E⁰(Kathode) − E⁰(Anode)**\n\nDaniell-Element: 0,34 V − (−0,76 V) = 1,10 V. Die Halbzelle mit dem kleineren E⁰ ist immer der Minuspol.\n\nKurzschreibweise: Zn | Zn²⁺ ‖ Cu²⁺ | Cu – links die Anode, ‖ steht für die Salzbrücke.',
        zh: '可以给每个半电池一个数值，即[[standardpotential]] E⁰（以氢半电池作为零点测得）：Zn −0.76 V，Fe −0.44 V，Cu +0.34 V，Ag +0.80 V。这样，氧化还原顺序就变成了一条数轴。\n\n原电池的电压就是二者之差：\n\n**U = E⁰（阴极）− E⁰（阳极）**\n\n丹尼尔电池：0.34 V − (−0.76 V) = 1.10 V。E⁰ 较小的半电池总是负极。\n\n简写方式：Zn | Zn²⁺ ‖ Cu²⁺ | Cu——左边是阳极，‖ 表示盐桥。',
        en: 'Each half-cell can be given a number, the [[standardpotential]] E⁰ (measured against a hydrogen half-cell as zero): Zn −0.76 V, Fe −0.44 V, Cu +0.34 V, Ag +0.80 V. The redox series thus becomes a number line.\n\nThe voltage of a galvanic cell is the difference:\n\n**U = E⁰(cathode) − E⁰(anode)**\n\nDaniell cell: 0.34 V − (−0.76 V) = 1.10 V. The half-cell with the smaller E⁰ is always the negative pole.\n\nShort notation: Zn | Zn²⁺ ‖ Cu²⁺ | Cu – the anode on the left, ‖ stands for the salt bridge.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Blech ist in einer Zelle aus Kupfer/Kupfersulfat und Silber/Silbernitrat der Minuspol?', zh: '在由铜/硫酸铜和银/硝酸银组成的电池中，哪一块金属片是负极？', en: 'In a cell made of copper/copper sulfate and silver/silver nitrate, which plate is the negative pole?' },
          options: [{ de: 'Kupfer', zh: '铜', en: 'copper' }, { de: 'Silber', zh: '银', en: 'silver' }, { de: 'keines von beiden', zh: '都不是', en: 'neither' }],
          answer: 0,
          explain: { de: 'Kupfer ist unedler als Silber (E⁰ = +0,34 V gegenüber +0,80 V) und gibt die Elektronen ab. Kupfer kann also auch Minuspol sein – es kommt auf den Partner an.', zh: '铜比银活泼（E⁰ = +0.34 V，银为 +0.80 V），由铜失去电子。所以铜也可以作负极——这取决于和谁搭配。', en: 'Copper is less noble than silver (E⁰ = +0.34 V against +0.80 V) and gives up the electrons. So copper can be the negative pole too – it depends on the partner.' }
        },
        {
          q: { de: 'Welche Spannung liefert eine Zelle aus Eisen- und Kupfer-Halbzelle?', zh: '由铁半电池和铜半电池组成的电池电压是多少？', en: 'What voltage does a cell made of an iron and a copper half-cell deliver?' },
          options: [{ de: '0,10 V', zh: '0.10 V', en: '0.10 V' }, { de: '0,78 V', zh: '0.78 V', en: '0.78 V' }, { de: '1,10 V', zh: '1.10 V', en: '1.10 V' }],
          answer: 1,
          explain: { de: 'U = 0,34 V − (−0,44 V) = 0,78 V.', zh: 'U = 0.34 V − (−0.44 V) = 0.78 V。', en: 'U = 0.34 V − (−0.44 V) = 0.78 V.' }
        },
        {
          q: { de: 'Wozu dient die Salzbrücke?', zh: '盐桥有什么作用？', en: 'What is the salt bridge for?' },
          options: [{ de: 'Durch sie fließen die Elektronen von einer Lösung zur anderen.', zh: '电子通过它从一种溶液流到另一种溶液。', en: 'The electrons flow through it from one solution to the other.' }, { de: 'In ihr wandern Ionen und gleichen die Ladungen in den Lösungen aus.', zh: '离子在其中移动，平衡溶液中的电荷。', en: 'Ions move in it and balance the charges in the solutions.' }, { de: 'Sie liefert die Metall-Ionen für die Kathode.', zh: '它为阴极提供金属离子。', en: 'It supplies the metal ions for the cathode.' }],
          answer: 1,
          explain: { de: 'Elektronen fließen nur durch den Draht. In der Salzbrücke wandern Ionen (z. B. K⁺ und NO₃⁻) und schließen so den Stromkreis.', zh: '电子只通过导线流动。在盐桥中移动的是离子（例如 K⁺ 和 NO₃⁻），从而使电路闭合。', en: 'Electrons flow only through the wire. In the salt bridge ions (e.g. K⁺ and NO₃⁻) move and so close the circuit.' }
        },
        {
          q: { de: 'An welcher Elektrode einer galvanischen Zelle findet die Oxidation statt?', zh: '原电池中氧化反应发生在哪个电极上？', en: 'At which electrode of a galvanic cell does oxidation take place?' },
          options: [{ de: 'an der Anode, dem Minuspol', zh: '在阳极，也就是负极', en: 'at the anode, the negative pole' }, { de: 'an der Kathode, dem Minuspol', zh: '在阴极，也就是负极', en: 'at the cathode, the negative pole' }, { de: 'an der Kathode, dem Pluspol', zh: '在阴极，也就是正极', en: 'at the cathode, the positive pole' }],
          answer: 0,
          explain: { de: 'Anode = Ort der Oxidation. In der galvanischen Zelle gibt das unedlere Metall dort Elektronen ab – deshalb ist sie der Minuspol.', zh: '阳极 = 发生氧化的地方。在原电池中，较活泼的金属在那里失去电子——所以它是负极。', en: 'Anode = where oxidation happens. In a galvanic cell the less noble metal gives up electrons there – which is why it is the negative pole.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { left: 'Zn', right: 'Cu', bridge: true, mode: 'motor', showE: true, hidePol: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine [[galvanische_zelle]] trennt Oxidation und Reduktion auf zwei [[halbzelle]]n auf; die Elektronen fließen durch den Draht und liefern Strom.</li><li>[[anode]] (Minuspol): Oxidation des unedleren Metalls. [[kathode]] (Pluspol): Reduktion der Ionen des edleren Metalls.</li><li>Die [[salzbruecke]] schließt den Stromkreis durch wandernde Ionen.</li><li>Spannung U = E⁰(Kathode) − E⁰(Anode); Daniell-Element Zn | Zn²⁺ ‖ Cu²⁺ | Cu: 1,10 V.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[galvanische_zelle]]把氧化和还原分开在两个[[halbzelle]]中进行；电子通过导线流动，提供电流。</li><li>[[anode]]（负极）：较活泼金属被氧化。[[kathode]]（正极）：较不活泼金属的离子被还原。</li><li>[[salzbruecke]]通过移动的离子使电路闭合。</li><li>电压 U = E⁰（阴极）− E⁰（阳极）；丹尼尔电池 Zn | Zn²⁺ ‖ Cu²⁺ | Cu：1.10 V。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[galvanische_zelle]] splits oxidation and reduction between two [[halbzelle]]s; the electrons flow through the wire and deliver a current.</li><li>[[anode]] (negative pole): oxidation of the less noble metal. [[kathode]] (positive pole): reduction of the ions of the more noble metal.</li><li>The [[salzbruecke]] closes the circuit by moving ions.</li><li>Voltage U = E⁰(cathode) − E⁰(anode); Daniell cell Zn | Zn²⁺ ‖ Cu²⁺ | Cu: 1.10 V.</li></ul>'
      }
    }
  ]
});
