/* C-D23 · ¹H-NMR-Spektroskopie / 核磁共振氢谱 / ¹H NMR spectroscopy */
Lab.lesson({
  id: 'C-D23',
  requires: [{ src: 'sims/nmr3d.js', module: true }],
  sim: () => Sims.nmr3d({ mol: 'ethanol', colour: false, split: false }),
  steps: [
    {
      type: 'explain',
      sim: { mol: 'ethanol', colour: false, split: false, locked: ['mol', 'colour', 'split'] },
      text: {
        de: 'Wasserstoffkerne verhalten sich wie winzige Magnete. In einem starken Magnetfeld können sie Radiowellen einer ganz bestimmten Frequenz aufnehmen. Diese Frequenz hängt ein wenig von der **chemischen Umgebung** des H-Atoms ab: Elektronegative Nachbarn wie O „entblößen“ den Kern, sein Signal rückt nach links.\n\nDas ist die [[nmr|¹H-NMR-Spektroskopie]]. Man gibt die Lage eines Signals als chemische Verschiebung δ in ppm relativ zum Standard TMS (δ = 0) an.',
        zh: '氢原子核就像微小的磁铁。在强磁场中，它们能吸收某一特定频率的无线电波。这个频率与 H 原子的**化学环境**略有关系：像 O 这样电负性大的邻近原子会使原子核“去屏蔽”，信号向左移动。\n\n这就是[[nmr|核磁共振氢谱]]（¹H-NMR）。信号的位置用相对于标准物 TMS（δ = 0）的化学位移 δ 表示，单位为 ppm。',
        en: 'Hydrogen nuclei behave like tiny magnets. In a strong magnetic field they can absorb radio waves of one particular frequency. This frequency depends slightly on the **chemical environment** of the H atom: electronegative neighbours such as O "deshield" the nucleus and its signal moves to the left.\n\nThis is [[nmr|¹H NMR spectroscopy]]. The position of a signal is given as the chemical shift δ in ppm relative to the standard TMS (δ = 0).'
      }
    },
    {
      type: 'task',
      sim: { mol: 'ethanol', colour: false, split: false, reset: true, locked: ['mol', 'split'] },
      text: {
        de: 'Färbe die H-Atome des Ethanols nach ihrer Umgebung.',
        zh: '按化学环境给乙醇的 H 原子着色。',
        en: 'Colour the H atoms of ethanol by their environment.'
      },
      goal: s => s.seen.includes('col:ethanol'),
      done: {
        de: 'Ethanol hat drei Sorten von H-Atomen: die 3 H der CH₃-Gruppe, die 2 H der CH₂-Gruppe und das H der OH-Gruppe. Gleichwertige H-Atome geben ein gemeinsames Signal: drei Sorten, drei Signale. Die CH₂-Gruppe sitzt direkt am O, ihr Signal liegt bei 3,7 ppm, weiter links als CH₃ (1,2 ppm).',
        zh: '乙醇有三种 H 原子：CH₃ 的 3 个 H、CH₂ 的 2 个 H，以及 OH 的 1 个 H。化学环境相同的 H 原子给出同一组信号：三种 H，三组信号。CH₂ 直接连在 O 上，它的信号在 3.7 ppm，比 CH₃（1.2 ppm）更靠左。',
        en: 'Ethanol has three kinds of H atoms: the 3 H of the CH₃ group, the 2 H of the CH₂ group and the H of the OH group. Equivalent H atoms give one common signal: three kinds, three signals. The CH₂ group sits directly on the O, its signal is at 3.7 ppm, further left than CH₃ (1.2 ppm).'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'dme', colour: false, split: false, hide: true, locked: ['mol', 'colour', 'split'] },
      text: {
        de: 'Dimethylether CH₃–O–CH₃ hat dieselbe Summenformel C₂H₆O wie Ethanol. Wie viele Signale zeigt sein ¹H-NMR-Spektrum?',
        zh: '二甲醚 CH₃–O–CH₃ 与乙醇的分子式相同，都是 C₂H₆O。它的核磁共振氢谱有几组信号？',
        en: 'Dimethyl ether CH₃–O–CH₃ has the same molecular formula C₂H₆O as ethanol. How many signals does its ¹H NMR spectrum show?'
      },
      options: [
        { de: 'Eins', zh: '一组', en: 'One' },
        { de: 'Zwei', zh: '两组', en: 'Two' },
        { de: 'Drei, wie beim Ethanol', zh: '三组，和乙醇一样', en: 'Three, as for ethanol' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mol: 'ethanol', colour: true, split: false, reset: true, locked: ['split'] },
      text: {
        de: 'Überprüfe: Wähle Dimethylether.',
        zh: '检验一下：选择二甲醚。',
        en: 'Check: choose dimethyl ether.'
      },
      goal: s => s.seen.includes('n:dme'),
      done: {
        de: 'Das Molekül ist symmetrisch: Alle 6 H-Atome sind gleichwertig und geben ein einziges Signal bei 3,3 ppm. So unterscheidet NMR die beiden Isomere sofort, obwohl sie dieselbe Masse haben.',
        zh: '这个分子是对称的：全部 6 个 H 原子都等价，只给出位于 3.3 ppm 的一组信号。这样，尽管两种同分异构体质量相同，核磁共振也能立即把它们区分开。',
        en: 'The molecule is symmetrical: all 6 H atoms are equivalent and give a single signal at 3.3 ppm. In this way NMR tells the two isomers apart at once, although they have the same mass.'
      }
    },
    {
      type: 'explain',
      sim: { mol: 'ethanol', colour: true, split: false, locked: ['mol', 'colour', 'split'] },
      text: {
        de: 'Die Fläche unter einem Signal, das **Integral**, ist proportional zur Zahl der H-Atome, die es erzeugen. Beim Ethanol verhalten sich die Integrale wie 3 : 2 : 1.\n\nAus Zahl, Lage und Integral der Signale kann man also ablesen, welche Gruppen ein Molekül enthält und wie viele H-Atome sie tragen.',
        zh: '信号下方的面积，即**积分**，与产生该信号的 H 原子数成正比。乙醇的积分比为 3 : 2 : 1。\n\n因此，从信号的数目、位置和积分就能读出分子含有哪些基团，以及它们各带几个 H 原子。',
        en: 'The area under a signal, the **integral**, is proportional to the number of H atoms producing it. For ethanol the integrals are in the ratio 3 : 2 : 1.\n\nFrom the number, position and integral of the signals you can therefore read off which groups a molecule contains and how many H atoms they carry.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'ethanol', colour: true, split: false, hide: true, locked: ['mol', 'colour', 'split'] },
      text: {
        de: 'Bei genauem Hinsehen sind die Signale aufgespalten: Die H-Atome spüren die Kernmagnete der H-Atome am **Nachbar-C-Atom**. Regel: n benachbarte H-Atome spalten ein Signal in n + 1 Linien. In wie viele Linien spaltet das CH₃-Signal des Ethanols auf?',
        zh: '仔细观察会发现信号发生了裂分：H 原子能感受到**相邻 C 原子**上 H 原子核的磁性。规则：n 个相邻的 H 原子使信号裂分为 n + 1 条谱线。乙醇的 CH₃ 信号裂分为几条谱线？',
        en: 'On closer inspection the signals are split: the H atoms feel the nuclear magnets of the H atoms on the **neighbouring C atom**. Rule: n neighbouring H atoms split a signal into n + 1 lines. Into how many lines does the CH₃ signal of ethanol split?'
      },
      options: [
        { de: '3 (Triplett)', zh: '3 条（三重峰）', en: '3 (triplet)' },
        { de: '4 (Quartett)', zh: '4 条（四重峰）', en: '4 (quartet)' },
        { de: '2 (Dublett)', zh: '2 条（二重峰）', en: '2 (doublet)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mol: 'ethanol', colour: true, split: false, reset: true, locked: ['mol', 'colour'] },
      text: {
        de: 'Überprüfe: Schalte die Aufspaltung ein.',
        zh: '检验一下：打开裂分显示。',
        en: 'Check: switch on the splitting.'
      },
      goal: s => s.seen.includes('sp:ethanol'),
      done: {
        de: 'CH₃ hat 2 Nachbar-H am CH₂: Triplett (1 : 2 : 1). CH₂ hat 3 Nachbar-H am CH₃: Quartett (1 : 3 : 3 : 1). Das OH-Signal bleibt ein Singulett: Das H der OH-Gruppe springt sehr schnell zwischen den Molekülen hin und her, die Kopplung mittelt sich heraus.',
        zh: 'CH₃ 的相邻 CH₂ 上有 2 个 H：三重峰（1 : 2 : 1）。CH₂ 的相邻 CH₃ 上有 3 个 H：四重峰（1 : 3 : 3 : 1）。OH 信号仍是单峰：OH 上的 H 在分子之间极快地交换，耦合被平均掉了。',
        en: 'CH₃ has 2 neighbouring H on CH₂: triplet (1 : 2 : 1). CH₂ has 3 neighbouring H on CH₃: quartet (1 : 3 : 3 : 1). The OH signal stays a singlet: the H of the OH group jumps between molecules very fast and the coupling averages out.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'prop2', colour: true, split: false, hide: true, locked: ['mol', 'colour', 'split'] },
      text: {
        de: 'Propan-2-ol (CH₃)₂CH–OH: Das H am mittleren C-Atom hat zwei CH₃-Gruppen als Nachbarn. In wie viele Linien spaltet sein Signal auf?',
        zh: '2-丙醇 (CH₃)₂CH–OH：中间 C 原子上的 H 与两个 CH₃ 相邻。它的信号裂分为几条谱线？',
        en: 'Propan-2-ol (CH₃)₂CH–OH: the H on the middle C atom has two CH₃ groups as neighbours. Into how many lines does its signal split?'
      },
      options: [
        { de: '7 (Septett)', zh: '7 条（七重峰）', en: '7 (septet)' },
        { de: '4 (Quartett)', zh: '4 条（四重峰）', en: '4 (quartet)' },
        { de: '3 (Triplett)', zh: '3 条（三重峰）', en: '3 (triplet)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mol: 'ethanol', colour: true, split: true, reset: true, locked: ['colour'] },
      text: {
        de: 'Überprüfe: Wähle Propan-2-ol, mit eingeschalteter Aufspaltung.',
        zh: '检验一下：在打开裂分显示的情况下选择 2-丙醇。',
        en: 'Check: choose propan-2-ol, with the splitting switched on.'
      },
      goal: s => s.seen.includes('sp:prop2'),
      done: {
        de: '6 Nachbar-H ⇒ 6 + 1 = 7 Linien. Umgekehrt sehen die 6 gleichwertigen CH₃-H nur das eine H am mittleren C: Dublett mit dem Integral 6. Das Muster „Dublett 6H + Septett 1H“ ist typisch für eine Isopropylgruppe.',
        zh: '6 个相邻 H ⇒ 6 + 1 = 7 条谱线。反过来，6 个等价的 CH₃ 氢只“看到”中间 C 上的一个 H：二重峰，积分为 6。“6H 二重峰 + 1H 七重峰”是异丙基的典型特征。',
        en: '6 neighbouring H ⇒ 6 + 1 = 7 lines. Conversely the 6 equivalent CH₃ H see only the one H on the middle C: a doublet with integral 6. The pattern "doublet 6H + septet 1H" is typical of an isopropyl group.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Signale zeigt Ethylethanoat CH₃–CO–O–CH₂–CH₃?', zh: '乙酸乙酯 CH₃–CO–O–CH₂–CH₃ 有几组信号？', en: 'How many signals does ethyl ethanoate CH₃–CO–O–CH₂–CH₃ show?' },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: 'Drei Sorten H: CH₃ am C=O (Singulett), OCH₂ (Quartett), CH₃ der Ethylgruppe (Triplett).', zh: '三种 H：C=O 旁的 CH₃（单峰）、OCH₂（四重峰）、乙基上的 CH₃（三重峰）。', en: 'Three kinds of H: CH₃ on the C=O (singlet), OCH₂ (quartet), CH₃ of the ethyl group (triplet).' }
        },
        {
          q: { de: 'Was gibt das Integral eines Signals an?', zh: '信号的积分表示什么？', en: 'What does the integral of a signal state?' },
          options: [{ de: 'Die relative Zahl der H-Atome, die es erzeugen', zh: '产生该信号的 H 原子的相对数目', en: 'The relative number of H atoms producing it' }, { de: 'Die Zahl der Nachbar-H-Atome', zh: '相邻 H 原子的数目', en: 'The number of neighbouring H atoms' }, { de: 'Die Masse des Moleküls', zh: '分子的质量', en: 'The mass of the molecule' }],
          answer: 0,
          explain: { de: 'Die Nachbarn bestimmen die Aufspaltung, nicht das Integral.', zh: '相邻 H 决定裂分，而不是积分。', en: 'The neighbours determine the splitting, not the integral.' }
        },
        {
          q: { de: 'Ein Signal ist ein Quartett. Wie viele H-Atome sitzen an den benachbarten C-Atomen?', zh: '某信号是四重峰。相邻 C 原子上共有几个 H 原子？', en: 'A signal is a quartet. How many H atoms sit on the neighbouring C atoms?' },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }],
          answer: 0,
          explain: { de: 'n + 1 = 4 ⇒ n = 3, meist eine benachbarte CH₃-Gruppe.', zh: 'n + 1 = 4 ⇒ n = 3，通常是相邻的 CH₃ 基团。', en: 'n + 1 = 4 ⇒ n = 3, usually a neighbouring CH₃ group.' }
        },
        {
          q: { de: 'Warum liegt das Signal des Aldehyd-H von Ethanal (9,8 ppm) so weit links?', zh: '为什么乙醛中醛基 H 的信号（9.8 ppm）这么靠左？', en: 'Why does the signal of the aldehyde H of ethanal (9.8 ppm) lie so far left?' },
          options: [{ de: 'Es sitzt direkt am C der C=O-Gruppe und ist stark entschirmt.', zh: '它直接连在 C=O 的 C 上，去屏蔽作用很强。', en: 'It sits directly on the C of the C=O group and is strongly deshielded.' }, { de: 'Weil Ethanal viele H-Atome hat', zh: '因为乙醛有很多 H 原子', en: 'Because ethanal has many H atoms' }, { de: 'Weil es ein Singulett ist', zh: '因为它是单峰', en: 'Because it is a singlet' }],
          answer: 0,
          explain: { de: 'Die elektronenziehende C=O-Gruppe verschiebt das Signal stark nach links (zu großem δ).', zh: '吸电子的 C=O 基团使信号大幅左移（δ 增大）。', en: 'The electron-withdrawing C=O group shifts the signal far to the left (to large δ).' }
        }
      ]
    }
  ]
});
