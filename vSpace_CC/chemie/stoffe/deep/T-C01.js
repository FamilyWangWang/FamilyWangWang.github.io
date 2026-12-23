/* T-C01 · Wissen: Chromatographie / 色谱法 / Chromatography */
Lab.deep({
  id: 'T-C01',
  lead: {
    de: 'Die [[chromatographie|Chromatographie]] trennt ein [[gemisch|Gemisch]], weil die Stoffe unterschiedlich schnell mitwandern. Wie weit ein Stoff im Vergleich zum Laufmittel kommt, beschreibt der [[rf_wert]].',
    zh: '[[chromatographie]]能分离[[gemisch]]，因为各种物质随展开剂移动的快慢不同。一种物质相对于展开剂走了多远，用[[rf_wert]]来描述。',
    en: '[[chromatographie|Chromatography]] separates a [[gemisch|mixture]] because its substances travel along at different speeds. How far a substance gets compared with the solvent is described by the [[rf_wert]].'
  },
  seen: {
    de: `Eine beschichtete Platte steht in einem Glasgefäß mit wenig [[laufmittel|Laufmittel]]. An der Startlinie liegen vier Flecken: die Probe und die Vergleichsfarbstoffe Y (gelb), R (rot) und B (blau). Mit dem Regler „Laufzeit“ lässt du die Front steigen. Bei 100 % ist sie 8,0 cm über der Startlinie. Sichtbar werden die Flecken erst getrennt, wenn die Front ein Stück gestiegen ist.

**Schwarze Tinte in Wasser:** Aus einem Fleck werden drei. **Grüne Tinte:** Es erscheinen nur der gelbe und der blaue. **Probe X:** Es erscheinen der rote und der blaue. **Schwarze Tinte in Ethanol:** Wieder drei Flecken, aber in umgekehrter Reihenfolge.

Unter den Reglern liest du für die Probe die Strecke jedes Flecks und den Rf-Wert ab. Am Ende des Laufs sind das:

<table><tr><th>Farbstoff</th><th>in Wasser</th><th>in Ethanol</th></tr><tr><td>Y</td><td>6,4 cm (Rf 0,80)</td><td>1,6 cm (Rf 0,20)</td></tr><tr><td>R</td><td>4,0 cm (Rf 0,50)</td><td>4,4 cm (Rf 0,55)</td></tr><tr><td>B</td><td>1,6 cm (Rf 0,20)</td><td>6,8 cm (Rf 0,85)</td></tr></table>

Die Farbstoffe sind Modellfarbstoffe mit fest vorgegebenen Werten. In einem echten Labor streuen die Messwerte etwas.`,
    zh: `一块有涂层的板立在装有少量[[laufmittel]]的玻璃缸里。起点线上有四个斑点：样品，以及对照染料 Y（黄）、R（红）、B（蓝）。用滑块“展开时间”让前沿上升。到 100 % 时，前沿在起点线上方 8.0 cm。要等前沿上升一段距离后，斑点才能看出分开。

**黑墨水用水展开：** 一个斑点变成三个。**绿墨水：** 只出现黄色和蓝色斑点。**样品 X：** 出现红色和蓝色斑点。**黑墨水用乙醇展开：** 又是三个斑点，但顺序反过来。

在滑块下面可以读出样品中每个斑点的移动距离和 Rf 值。展开结束时的数值是：

<table><tr><th>染料</th><th>在水中</th><th>在乙醇中</th></tr><tr><td>Y</td><td>6.4 cm（Rf 0.80）</td><td>1.6 cm（Rf 0.20）</td></tr><tr><td>R</td><td>4.0 cm（Rf 0.50）</td><td>4.4 cm（Rf 0.55）</td></tr><tr><td>B</td><td>1.6 cm（Rf 0.20）</td><td>6.8 cm（Rf 0.85）</td></tr></table>

这些是数值固定的模型染料。在真实的实验室里，测量值会有一些波动。`,
    en: `A coated plate stands in a glass tank with a little [[laufmittel|solvent]]. There are four spots on the start line: the sample and the reference dyes Y (yellow), R (red) and B (blue). With the slider "Running time" you let the front rise. At 100 % it is 8.0 cm above the start line. The spots can only be told apart once the front has risen some way.

**Black ink in water:** one spot turns into three. **Green ink:** only the yellow and the blue one appear. **Sample X:** the red and the blue one appear. **Black ink in ethanol:** three spots again, but in reverse order.

Below the sliders you read the distance of each spot of the sample and its Rf value. At the end of the run they are:

<table><tr><th>Dye</th><th>in water</th><th>in ethanol</th></tr><tr><td>Y</td><td>6.4 cm (Rf 0.80)</td><td>1.6 cm (Rf 0.20)</td></tr><tr><td>R</td><td>4.0 cm (Rf 0.50)</td><td>4.4 cm (Rf 0.55)</td></tr><tr><td>B</td><td>1.6 cm (Rf 0.20)</td><td>6.8 cm (Rf 0.85)</td></tr></table>

These are model dyes with fixed values. In a real lab the measured values scatter a little.`
  },
  why: {
    de: `Jede Chromatographie hat zwei Phasen. Die **stationäre Phase** bleibt an ihrem Platz: hier die Schicht auf der Platte. Die **mobile Phase** bewegt sich: hier das Laufmittel. Es steigt in den feinen Zwischenräumen der Schicht nach oben, so wie Wasser in einem Küchentuch hochzieht.

Ein Farbstoffteilchen wechselt ständig zwischen beiden. Haftet es an der Schicht, bleibt es stehen. Ist es im Laufmittel gelöst, wandert es mit. Entscheidend ist, welchen Anteil der Zeit es unterwegs ist. Wie groß dieser Anteil ist, hängt von zwei Dingen ab: wie gut sich der Stoff im Laufmittel löst ([[loeslichkeit|Löslichkeit]]) und wie stark er an der Schicht haftet ([[adsorption|Adsorption]]).

**Vergleich:** Zwei Leute gehen durch dieselbe Einkaufsstraße. Wer an jedem Schaufenster stehen bleibt, kommt in derselben Zeit viel weniger weit als jemand, der nur selten anhält.

**Warum das Verhältnis gleich bleibt:** Ist der Anteil während des ganzen Laufs gleich, so kommt der Fleck immer um denselben Bruchteil so weit wie die Front. Der rote Farbstoff in Wasser schafft stets die Hälfte: 2,0 cm bei 4,0 cm Front und 4,0 cm bei 8,0 cm. Die Strecken wachsen also mit der Laufzeit, der Rf-Wert aber nicht.

**Warum das Laufmittel so wichtig ist:** In Ethanol löst sich der blaue Modellfarbstoff gut, der gelbe schlecht. In Wasser ist es umgekehrt. Deshalb tauschen Gelb und Blau ihre Plätze. Ein Rf-Wert gehört also nicht zum Farbstoff allein, sondern zum Farbstoff zusammen mit Laufmittel und Schicht. Auch die Temperatur kann ihn etwas verändern.

**Startlinie und Gefäß:** Die Flecken müssen beim Start oberhalb des Flüssigkeitsspiegels liegen. Sonst lösen sich die Farbstoffe in der Flüssigkeit am Boden, statt in der Schicht hochzuwandern. Der Deckel sorgt dafür, dass wenig Laufmittel verdunstet.

**Stoffe erkennen:** Die Vergleichsfarbstoffe laufen auf derselben Platte, gleichzeitig und im selben Laufmittel. Liegt ein Fleck der Probe auf gleicher Höhe wie ein Vergleichsfleck, spricht das für denselben Stoff. Ganz sicher ist es noch nicht: Stimmen die Höhen auch mit einem zweiten Laufmittel überein, wird die Zuordnung viel verlässlicher. Ein Fleck ohne passenden Vergleich zeigt, dass ein weiterer Stoff in der Probe steckt, sagt aber nicht, welcher.`,
    zh: `每一种色谱法都有两个相。**固定相**留在原处：这里是板上的涂层。**流动相**在移动：这里是展开剂。它沿着涂层里细小的空隙向上爬，就像水顺着厨房纸往上渗。

染料粒子不断在两者之间切换。附着在涂层上时，它停着不动；溶解在展开剂里时，它跟着前进。关键是它有多大比例的时间在路上。这个比例取决于两点：物质在展开剂中溶解得多好（[[loeslichkeit]]），以及它在涂层上附着得多牢（[[adsorption]]）。

**比方：** 两个人走过同一条商业街。每个橱窗前都停下来的人，在相同时间里走的路远远少于很少停步的人。

**比值为什么不变：** 如果这个比例在整个展开过程中保持不变，斑点走过的距离就总是前沿距离的同一个分数。红色染料在水中总是走一半：前沿在 4.0 cm 时它在 2.0 cm 处，前沿在 8.0 cm 时它在 4.0 cm 处。所以移动距离随展开时间增大，Rf 值却不变。

**展开剂为什么这么重要：** 蓝色模型染料易溶于乙醇，黄色染料则难溶；在水中正好相反。所以黄和蓝交换了位置。因此，Rf 值不只属于染料本身，而是属于染料、展开剂和涂层这一组合。温度也会使它略有变化。

**起点线和展开缸：** 开始时斑点必须在液面之上。否则染料会溶进缸底的液体里，而不是沿涂层向上移动。盖子可以减少展开剂挥发。

**鉴定物质：** 对照染料和样品在同一块板上、同一时间、用同一种展开剂展开。如果样品的某个斑点和某个对照斑点高度相同，就说明它们很可能是同一种物质。但这还不能完全确定：如果换第二种展开剂后高度仍然一致，判断就可靠得多。没有匹配对照的斑点说明样品中还有别的物质，但无法说明是哪一种。`,
    en: `Every kind of chromatography has two phases. The **stationary phase** stays where it is: here the layer on the plate. The **mobile phase** moves: here the solvent. It creeps up through the fine gaps in the layer, just as water soaks up a kitchen towel.

A dye particle keeps switching between the two. While it sticks to the layer, it stays put. While it is dissolved in the solvent, it travels along. What matters is the share of the time it is on the move. That share depends on two things: how well the substance dissolves in the solvent ([[loeslichkeit|solubility]]) and how strongly it sticks to the layer ([[adsorption|adsorption]]).

**Comparison:** two people walk along the same shopping street. The one who stops at every shop window gets much less far in the same time than the one who rarely stops.

**Why the ratio stays the same:** if that share is the same throughout the run, the spot always gets the same fraction as far as the front. The red dye in water always covers half: 2.0 cm with the front at 4.0 cm and 4.0 cm with the front at 8.0 cm. So the distances grow with the running time, but the Rf value does not.

**Why the solvent matters so much:** the blue model dye dissolves well in ethanol, the yellow one poorly. In water it is the other way round. That is why yellow and blue swap places. So an Rf value does not belong to the dye alone, but to the dye together with solvent and layer. Temperature can also change it a little.

**Start line and tank:** at the start the spots must lie above the liquid surface. Otherwise the dyes dissolve into the liquid at the bottom instead of travelling up the layer. The lid keeps the solvent from evaporating much.

**Identifying substances:** the reference dyes run on the same plate, at the same time and in the same solvent. If a spot of the sample is at the same height as a reference spot, this suggests the same substance. It is not yet quite certain: if the heights also agree with a second solvent, the identification becomes much more reliable. A spot without a matching reference shows that a further substance is in the sample, but does not say which one.`
  },
  formula: {
    intro: { de: 'So berechnet man den Rf-Wert:', zh: 'Rf 值这样计算：', en: 'This is how the Rf value is calculated:' },
    eq: 'Rf = s / f',
    read: { de: 'Rf gleich Strecke des Flecks durch Strecke der Front.', zh: 'Rf 等于斑点移动距离除以前沿移动距离。', en: 'Rf equals the distance of the spot divided by the distance of the front.' },
    symbols: [
      ['Rf', { de: 'Rf-Wert, ohne Einheit, von 0 bis 1', zh: 'Rf 值，无单位，在 0 到 1 之间', en: 'Rf value, no unit, from 0 to 1' }],
      ['s', { de: 'Strecke vom Start bis zur Mitte des Flecks in cm', zh: '从起点到斑点中心的距离，单位 cm', en: 'distance from the start to the centre of the spot in cm' }],
      ['f', { de: 'Strecke vom Start bis zur Laufmittelfront in cm', zh: '从起点到溶剂前沿的距离，单位 cm', en: 'distance from the start to the solvent front in cm' }]
    ],
    example: {
      de: 'Gelb in Wasser am Ende: Rf = 6,4 cm / 8,0 cm = 0,80. Bei halber Laufzeit steht die Front bei 4,0 cm und Gelb bei 3,2 cm: wieder 0,80. Umgekehrt findet man die Strecke: Bei f = 6,0 cm liegt Rot (Rf 0,50) bei s = 0,50 · 6,0 cm = 3,0 cm.',
      zh: '黄色染料在水中展开结束时：Rf = 6.4 cm / 8.0 cm = 0.80。展开时间过半时，前沿在 4.0 cm，黄色斑点在 3.2 cm：比值还是 0.80。也可以反过来求距离：f = 6.0 cm 时，红色（Rf 0.50）在 s = 0.50 · 6.0 cm = 3.0 cm 处。',
      en: 'Yellow in water at the end: Rf = 6.4 cm / 8.0 cm = 0.80. At half the running time the front is at 4.0 cm and yellow at 3.2 cm: 0.80 again. The other way round you find the distance: at f = 6.0 cm red (Rf 0.50) is at s = 0.50 · 6.0 cm = 3.0 cm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Fleck bedeutet: Es ist ein Reinstoff.“', zh: '“只有一个斑点，就说明是纯净物。”', en: '"One spot means it is a pure substance."' },
      fix: {
        de: 'Zwei Stoffe können in einem Laufmittel zufällig gleich weit wandern. Ein [[reinstoff|Reinstoff]] ergibt einen Fleck, aber ein Fleck beweist noch keinen Reinstoff. Man prüft mit weiteren Laufmitteln.',
        zh: '两种物质在某种展开剂里可能碰巧走得一样远。[[reinstoff]]只给出一个斑点，但一个斑点并不能证明是纯净物。要换别的展开剂再检验。',
        en: 'Two substances may happen to travel equally far in one solvent. A [[reinstoff|pure substance]] gives one spot, but one spot does not yet prove a pure substance. You check with further solvents.'
      }
    },
    {
      claim: { de: '„Die schwersten Farbstoffe bleiben unten.“', zh: '“最重的染料留在下面。”', en: '"The heaviest dyes stay at the bottom."' },
      fix: {
        de: 'Die Platte sortiert nicht nach Gewicht. Es kommt darauf an, wie gut sich ein Stoff löst und wie stark er haftet. Im Labor liegt Blau in Wasser unten und in Ethanol oben, obwohl es derselbe Farbstoff ist.',
        zh: '色谱板不是按重量排序的。起作用的是物质溶解得多好、附着得多牢。实验中同一种蓝色染料，用水时在下面，用乙醇时在上面。',
        en: 'The plate does not sort by weight. What counts is how well a substance dissolves and how strongly it sticks. In the lab the same blue dye is at the bottom in water and at the top in ethanol.'
      }
    },
    {
      claim: { de: '„Wer länger laufen lässt, bekommt größere Rf-Werte.“', zh: '“展开得越久，Rf 值越大。”', en: '"Running longer gives larger Rf values."' },
      fix: {
        de: 'Die Flecken wandern dann zwar weiter, die Front aber auch. Unter gleichen Bedingungen bleibt das Verhältnis gleich.',
        zh: '斑点确实走得更远，但前沿也走得更远。在相同条件下，两者的比值不变。',
        en: 'The spots do travel further, but so does the front. Under the same conditions the ratio stays the same.'
      }
    }
  ],
  life: {
    de: `**Küchenversuch:** Ein Punkt mit einem wasserlöslichen Filzstift auf einem Kaffeefilter, das untere Ende ins Wasser (der Punkt bleibt darüber): Bei vielen dunklen Farben erscheinen mehrere Farbstoffe. Wasserfeste Stifte bleiben dagegen am Start.

**Blattfarbstoffe:** Mit Chromatographie zeigt man, dass grüne Blätter außer Chlorophyll auch gelbe Farbstoffe enthalten.

**Prüflabore:** Verfeinerte Formen der Chromatographie werden bei Dopingkontrollen und in der Lebensmittelprüfung eingesetzt. Dort trennt man oft in dünnen Säulen oder Kapillaren statt auf einer Platte.

**Wie geht es weiter?** Hier hast du Stoffe durch Trennen und Vergleichen erkannt. Im nächsten Experiment verraten sich Stoffe durch ihr Licht: „Flammenfärbung und Linienspektren“.`,
    zh: `**厨房小实验：** 用水溶性水彩笔在咖啡滤纸上点一个点，把滤纸下端浸入水中（点要在水面之上）：很多深色墨水会显出几种染料。防水记号笔的墨点则留在起点不动。

**叶片色素：** 用色谱法可以证明，绿叶除了叶绿素还含有黄色色素。

**检测实验室：** 兴奋剂检查和食品检验会使用更精细的色谱法。那里常常不用平板，而是在细柱或毛细管里进行分离。

**接下来：** 这里你通过分离和对比认出了物质。下一个实验里，物质用自己发出的光暴露身份：“焰色反应与线状光谱”。`,
    en: `**Kitchen experiment:** make a dot with a water-soluble felt pen on a coffee filter and dip the lower end into water (the dot stays above it): many dark colours split into several dyes. Waterproof pens, however, stay at the start.

**Leaf pigments:** chromatography shows that green leaves contain yellow pigments besides chlorophyll.

**Testing labs:** refined forms of chromatography are used in doping controls and food testing. There the separation often happens in thin columns or capillaries instead of on a plate.

**What next?** Here you identified substances by separating and comparing them. In the next experiment substances give themselves away by their light: "Flame tests and line spectra".`
  },
  quiz: [
    {
      q: { de: 'Ein Farbstoff hat Rf = 0,60 (gleiches Laufmittel, gleiche Schicht). Die Front steht bei 5,0 cm. Wo liegt der Fleck?', zh: '某染料的 Rf = 0.60（展开剂和涂层相同）。前沿在 5.0 cm 处。斑点在哪里？', en: 'A dye has Rf = 0.60 (same solvent, same layer). The front is at 5.0 cm. Where is the spot?' },
      options: [
        { de: '3,0 cm über dem Start', zh: '起点上方 3.0 cm', en: '3.0 cm above the start' },
        { de: '5,6 cm über dem Start', zh: '起点上方 5.6 cm', en: '5.6 cm above the start' },
        { de: '8,3 cm über dem Start', zh: '起点上方 8.3 cm', en: '8.3 cm above the start' }
      ],
      answer: 0,
      explain: { de: 's = Rf · f = 0,60 · 5,0 cm = 3,0 cm. Weiter als die Front kommt ein Fleck nicht.', zh: 's = Rf · f = 0.60 · 5.0 cm = 3.0 cm。斑点不可能超过前沿。', en: 's = Rf · f = 0.60 · 5.0 cm = 3.0 cm. A spot cannot get beyond the front.' }
    },
    {
      q: { de: 'In Wasser zeigt eine unbekannte Tinte (nur aus den Modellfarbstoffen Y, R, B) genau zwei Flecken: Rf 0,80 und 0,50. Was enthält sie?', zh: '某未知墨水（只由模型染料 Y、R、B 配成）用水展开时恰好出现两个斑点：Rf 0.80 和 0.50。它含有什么？', en: 'In water an unknown ink (made only of the model dyes Y, R, B) shows exactly two spots: Rf 0.80 and 0.50. What does it contain?' },
      options: [
        { de: 'Y und R', zh: 'Y 和 R', en: 'Y and R' },
        { de: 'R und B', zh: 'R 和 B', en: 'R and B' },
        { de: 'Y und B', zh: 'Y 和 B', en: 'Y and B' }
      ],
      answer: 0,
      explain: { de: 'In Wasser gehört Rf 0,80 zu Y und Rf 0,50 zu R.', zh: '在水中，Rf 0.80 是 Y，Rf 0.50 是 R。', en: 'In water Rf 0.80 belongs to Y and Rf 0.50 to R.' }
    },
    {
      q: { de: 'Die Startlinie liegt beim Start unter dem Spiegel des Laufmittels. Was passiert vor allem?', zh: '开始时起点线位于展开剂液面以下。主要会发生什么？', en: 'At the start the start line lies below the surface of the solvent. What mainly happens?' },
      options: [
        { de: 'Die Farbstoffe lösen sich in der Flüssigkeit am Boden.', zh: '染料溶进缸底的液体里。', en: 'The dyes dissolve into the liquid at the bottom.' },
        { de: 'Die Flecken trennen sich besonders gut.', zh: '斑点分离得特别好。', en: 'The spots separate especially well.' },
        { de: 'Alle Rf-Werte werden gleich 1.', zh: '所有 Rf 值都变成 1。', en: 'All Rf values become 1.' }
      ],
      answer: 0,
      explain: { de: 'Die Farbstoffe gehen in den großen Flüssigkeitsvorrat über, statt als kleine Flecken in der Schicht hochzuwandern.', zh: '染料进入缸底大量的液体中，而不是作为小斑点沿涂层向上移动。', en: 'The dyes pass into the large supply of liquid instead of travelling up the layer as small spots.' }
    }
  ],
  ledger: [
    { v: 8.0, calc: () => 8, note: 'front distance at t = 1 (cm)' },
    { v: 6.4, calc: () => 0.8 * 8, note: 'Y water' },
    { v: 4.0, calc: () => 0.5 * 8, note: 'R water; front at half time' },
    { v: 1.6, calc: () => 0.2 * 8, note: 'B water, Y ethanol' },
    { v: 4.4, calc: () => 0.55 * 8, note: 'R ethanol' },
    { v: 6.8, calc: () => 0.85 * 8, note: 'B ethanol' },
    { v: 0.8, calc: () => 6.4 / 8, note: 'Rf Y water' },
    { v: 0.5, calc: () => 4 / 8, note: 'Rf R water' },
    { v: 0.2, calc: () => 1.6 / 8, note: 'Rf B water' },
    { v: 0.55, calc: () => 4.4 / 8, note: 'Rf R ethanol' },
    { v: 0.85, calc: () => 6.8 / 8, note: 'Rf B ethanol' },
    { v: 2.0, calc: () => 0.5 * 4, note: 'R water at half time' },
    { v: 3.2, calc: () => 0.8 * 4, note: 'Y at half time' },
    { v: 3.0, calc: () => 0.5 * 6, note: 'R at f = 6 cm; quiz spot 0.6·5' },
    { v: 6.0, calc: () => 6, note: 'given front' },
    { v: 0.6, calc: () => 0.6, note: 'quiz Rf' },
    { v: 5.0, calc: () => 5, note: 'quiz front' },
    { v: 5.6, calc: () => 5.6, note: 'quiz distractor' },
    { v: 8.3, calc: () => 5 / 0.6, approx: true, note: 'quiz distractor f/Rf' },
    { v: 100, calc: () => 100, note: 'slider end in %' }
  ]
});
