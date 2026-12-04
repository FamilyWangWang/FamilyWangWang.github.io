/* C-C01 · Drehen um die Einfachbindung: Konformationen / 绕单键旋转：构象 / Turning about a single bond: conformations */
Lab.lesson({
  id: 'C-C01',
  requires: [{ src: 'sims/conform3d.js', module: true }],
  sim: () => Sims.conform3d({ mol: 'ethan', theta: 60 }),
  steps: [
    {
      type: 'explain',
      sim: { mol: 'ethan', theta: 60, axis: false, hide: false, reset: true, locked: ['mol', 'theta', 'axis'] },
      text: {
        de: 'Im Ethan C₂H₆ sind zwei C-Atome durch eine Einfachbindung verbunden. Diese Bindung wirkt wie eine **Achse**: Die beiden CH₃-Hälften können sich gegeneinander drehen, ohne dass eine Bindung bricht.\n\nDie verschiedenen räumlichen Anordnungen, die so entstehen, heißen [[konformation]]en. Man zeichnet sie gern in der **Newman-Projektion**: Man blickt genau entlang der C–C-Bindung. Das vordere C-Atom ist der Mittelpunkt, das hintere der Kreis. Zwei H-Atome sind farbig markiert – der Winkel θ zwischen ihnen beschreibt die Drehung.',
        zh: '乙烷 C₂H₆ 中，两个碳原子由一个单键相连。这个键就像一根**轴**：两半 CH₃ 可以相对转动，而不会断开任何化学键。\n\n这样转出来的不同空间排列叫作[[konformation]]。人们常用**纽曼投影**来画它：沿着 C–C 键的方向看过去，前面的碳原子是中心点，后面的碳原子是圆圈。图中有两个 H 原子被标上了颜色——它们之间的夹角 θ 描述了转动的程度。',
        en: 'In ethane C₂H₆ two C atoms are joined by a single bond. This bond acts like an **axle**: the two CH₃ halves can turn against each other without breaking a bond.\n\nThe different spatial arrangements that result are called [[konformation]]s. They are often drawn as a **Newman projection**: you look exactly along the C–C bond. The front C atom is the centre, the back one is the circle. Two H atoms are coloured – the angle θ between them describes the turn.'
      }
    },
    {
      type: 'task',
      sim: { mol: 'ethan', theta: 30, reset: true, locked: ['mol'] },
      text: {
        de: 'Drehe die hintere Hälfte einmal ganz herum. Schalte auch „Blick entlang der Bindung“ ein. Finde eine Stellung mit der höchsten und eine mit der niedrigsten Energie.',
        zh: '把后面的一半转一整圈。也打开“沿着键的方向看”。找出一个能量最高的位置和一个能量最低的位置。',
        en: 'Turn the back half once all the way round. Also switch on “Look along the bond”. Find a position with the highest and one with the lowest energy.'
      },
      goal: s => s.seen.includes('ethan:ecl') && s.seen.includes('ethan:stag'),
      done: {
        de: 'Am niedrigsten ist die Energie in der **gestaffelten** Form (θ = 60°, 180°, 300°): Die hinteren H-Atome stehen genau in den Lücken zwischen den vorderen. Am höchsten ist sie in der **ekliptischen** (verdeckten) Form (θ = 0°, 120°, 240°): Die H-Atome stehen hintereinander, ihre Elektronenpaare stoßen sich ab. Der Unterschied beträgt nur etwa **12 kJ/mol**.',
        zh: '**交叉式**（θ = 60°、180°、300°）能量最低：后面的 H 原子正好位于前面 H 原子之间的空隙里。**重叠式**（θ = 0°、120°、240°）能量最高：H 原子前后重叠，它们的成键电子对相互排斥。两者只相差约 **12 kJ/mol**。',
        en: 'The energy is lowest in the **staggered** form (θ = 60°, 180°, 300°): the back H atoms sit exactly in the gaps between the front ones. It is highest in the **eclipsed** form (θ = 0°, 120°, 240°): the H atoms are behind each other and their electron pairs repel. The difference is only about **12 kJ/mol**.'
      }
    },
    {
      type: 'explain',
      sim: { mol: 'ethan', theta: 0, axis: true, locked: ['mol', 'theta', 'axis'] },
      text: {
        de: '12 kJ/mol ist wenig: Bei Zimmertemperatur stoßen die Moleküle so heftig zusammen, dass jedes Ethanmolekül diese Hürde **milliardenfach pro Sekunde** überwindet. Die Hälften drehen sich ständig.\n\nDeshalb sind Konformationen **keine** verschiedenen Stoffe. Man kann „gestaffeltes Ethan“ nicht in eine Flasche füllen. Ganz anders [[isomer]]e wie Butan und 2-Methylpropan: Um eines in das andere zu verwandeln, müsste man Bindungen lösen und neu knüpfen.',
        zh: '12 kJ/mol 很小：在室温下，分子之间碰撞得非常剧烈，每个乙烷分子每秒都能越过这个能垒**数十亿次**。两半一直在不停地转动。\n\n所以构象**不是**不同的物质。你没法把“交叉式乙烷”单独装进一个瓶子里。[[isomer]]就完全不同了，比如丁烷和 2-甲基丙烷：要把一种变成另一种，必须断开化学键再重新连接。',
        en: '12 kJ/mol is little: at room temperature the molecules collide so hard that every ethane molecule gets over this hurdle **billions of times per second**. The halves keep turning.\n\nThat is why conformations are **not** different substances. You cannot fill “staggered ethane” into a bottle. [[isomer]]s such as butane and 2-methylpropane are quite different: to turn one into the other you would have to break bonds and form new ones.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'butan', theta: 60, axis: false, hide: true, locked: ['mol', 'theta', 'axis'] },
      text: {
        de: 'Jetzt Butan: Wir drehen um die **mittlere** C–C-Bindung. Vorne und hinten sitzt dort je eine große CH₃-Gruppe. Bei welcher Stellung der beiden CH₃-Gruppen ist die Energie am niedrigsten?',
        zh: '现在看丁烷：我们绕**中间**的 C–C 键旋转。前后两个碳原子上各有一个较大的 CH₃ 基团。两个 CH₃ 基团处在什么位置时能量最低？',
        en: 'Now butane: we turn about the **middle** C–C bond. The front and the back carbon each carry a large CH₃ group. In which position of the two CH₃ groups is the energy lowest?'
      },
      options: [
        { de: 'genau hintereinander (θ = 0°)', zh: '正好前后重叠（θ = 0°）', en: 'exactly behind each other (θ = 0°)' },
        { de: 'schräg nebeneinander (θ = 60°)', zh: '斜着相邻（θ = 60°）', en: 'diagonally next to each other (θ = 60°)' },
        { de: 'einander genau gegenüber (θ = 180°)', zh: '正好相对（θ = 180°）', en: 'exactly opposite each other (θ = 180°)' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { mol: 'butan', hide: false, locked: ['mol'] },
      text: {
        de: 'Drehe das Butan und finde die stabilste und die ungünstigste Stellung. Achte auf die rote Wolke, wenn sich die CH₃-Gruppen zu nahe kommen.',
        zh: '转动丁烷，找出最稳定和最不利的位置。注意两个 CH₃ 基团靠得太近时出现的红色云团。',
        en: 'Turn the butane and find the most stable and the least favourable position. Watch the red cloud when the CH₃ groups come too close.'
      },
      goal: s => s.seen.includes('butan:180') && s.seen.includes('butan:0'),
      done: {
        de: '<ul><li>**anti** (180°): CH₃ gegenüber – am stabilsten.</li><li>**gauche** (60°, 300°): auch gestaffelt, aber die CH₃-Gruppen sind Nachbarn – etwa 3,8 kJ/mol höher.</li><li>**ekliptisch** (120°, 240°): etwa 16 kJ/mol.</li><li>**syn** (0°): CH₃ genau hintereinander, die Gruppen „stoßen“ zusammen – etwa 19 kJ/mol, die höchste Hürde.</li></ul>Große Gruppen brauchen Platz: Man nennt das **sterische Hinderung**.',
        zh: '<ul><li>**对位交叉式**（180°）：CH₃ 相对——最稳定。</li><li>**邻位交叉式**（60°、300°）：也是交叉式，但两个 CH₃ 相邻——能量高约 3.8 kJ/mol。</li><li>**重叠式**（120°、240°）：约 16 kJ/mol。</li><li>**顺叠式**（0°）：两个 CH₃ 正好前后重叠，基团“撞”在一起——约 19 kJ/mol，是最高的能垒。</li></ul>大的基团需要空间：这叫作**位阻**。',
        en: '<ul><li>**anti** (180°): CH₃ opposite – most stable.</li><li>**gauche** (60°, 300°): also staggered, but the CH₃ groups are neighbours – about 3.8 kJ/mol higher.</li><li>**eclipsed** (120°, 240°): about 16 kJ/mol.</li><li>**syn** (0°): CH₃ exactly behind each other, the groups “bump” into each other – about 19 kJ/mol, the highest hurdle.</li></ul>Large groups need room: this is called **steric hindrance**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ethan ist gestaffelt. Um welchen Winkel muss man die hintere Hälfte drehen, bis es zum ersten Mal ekliptisch ist?', zh: '乙烷处于交叉式。后面的一半要转多少度，才第一次变成重叠式？', en: 'Ethane is staggered. By which angle must the back half be turned until it is eclipsed for the first time?' },
          options: [{ de: '60°', zh: '60°', en: '60°' }, { de: '120°', zh: '120°', en: '120°' }, { de: '180°', zh: '180°', en: '180°' }],
          answer: 0,
          explain: { de: 'Die drei H-Atome einer Hälfte liegen je 120° auseinander. Gestaffelt und ekliptisch wechseln sich alle 60° ab.', zh: '每一半上的三个 H 原子彼此相隔 120°。交叉式和重叠式每隔 60° 交替出现一次。', en: 'The three H atoms of one half are 120° apart. Staggered and eclipsed alternate every 60°.' }
        },
        {
          q: { de: 'Sind anti-Butan und gauche-Butan zwei verschiedene Stoffe?', zh: '对位交叉式丁烷和邻位交叉式丁烷是两种不同的物质吗？', en: 'Are anti-butane and gauche-butane two different substances?' },
          options: [{ de: 'Ja, es sind Isomere.', zh: '是的，它们是同分异构体。', en: 'Yes, they are isomers.' }, { de: 'Nein – es sind Konformationen desselben Moleküls, die sich ständig ineinander umwandeln.', zh: '不是——它们是同一个分子的不同构象，彼此不停地相互转换。', en: 'No – they are conformations of the same molecule that keep changing into each other.' }, { de: 'Nur bei sehr hohen Temperaturen.', zh: '只在很高的温度下才是。', en: 'Only at very high temperatures.' }],
          answer: 1,
          explain: { de: 'Für die Umwandlung genügt eine Drehung um die Einfachbindung – keine Bindung bricht. Die Hürden von höchstens 19 kJ/mol werden bei Zimmertemperatur ständig überwunden.', zh: '只要绕单键转动就能相互转换——没有化学键断开。最高 19 kJ/mol 的能垒在室温下一直在被越过。', en: 'A turn about the single bond is enough – no bond breaks. Hurdles of at most 19 kJ/mol are overcome all the time at room temperature.' }
        },
        {
          q: { de: 'Warum ist die syn-Stellung des Butans energiereicher als die ekliptische Stellung des Ethans?', zh: '为什么丁烷的顺叠式比乙烷的重叠式能量更高？', en: 'Why is the syn position of butane higher in energy than the eclipsed position of ethane?' },
          options: [{ de: 'Weil die großen CH₃-Gruppen mehr Platz brauchen als H-Atome.', zh: '因为大的 CH₃ 基团比 H 原子需要更多空间。', en: 'Because the large CH₃ groups need more room than H atoms.' }, { de: 'Weil Butan eine Doppelbindung hat.', zh: '因为丁烷有双键。', en: 'Because butane has a double bond.' }, { de: 'Weil Butan leichter ist.', zh: '因为丁烷更轻。', en: 'Because butane is lighter.' }],
          answer: 0,
          explain: { de: 'Butan hat nur Einfachbindungen. In der syn-Stellung stehen zwei große Gruppen hintereinander und kommen sich zu nahe (sterische Hinderung): etwa 19 statt 12 kJ/mol.', zh: '丁烷只有单键。在顺叠式中，两个大基团前后重叠，靠得太近（位阻）：约 19 kJ/mol，而不是 12 kJ/mol。', en: 'Butane has only single bonds. In the syn position two large groups are behind each other and come too close (steric hindrance): about 19 instead of 12 kJ/mol.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Um Einfachbindungen können sich Molekülteile drehen; die Anordnungen heißen [[konformation]]en.</li><li>Gestaffelt ist günstiger als ekliptisch; bei Butan ist anti am stabilsten.</li><li>Die Energiehürden sind klein, die Konformationen wandeln sich bei Zimmertemperatur ständig um – sie sind keine verschiedenen Stoffe.</li><li>[[isomer]]e dagegen unterscheiden sich in der Verknüpfung der Atome.</li></ul>',
        zh: '**小结**\n\n<ul><li>分子的各部分可以绕单键转动；这些排列叫作[[konformation]]。</li><li>交叉式比重叠式有利；丁烷的对位交叉式最稳定。</li><li>能垒很小，室温下构象不断相互转换——它们不是不同的物质。</li><li>[[isomer]]则不同，它们的原子连接方式不一样。</li></ul>',
        en: '**Summary**\n\n<ul><li>Parts of a molecule can turn about single bonds; the arrangements are called [[konformation]]s.</li><li>Staggered is better than eclipsed; for butane anti is the most stable.</li><li>The energy hurdles are small, conformations keep changing into each other at room temperature – they are not different substances.</li><li>[[isomer]]s, by contrast, differ in how the atoms are connected.</li></ul>'
      }
    }
  ]
});
