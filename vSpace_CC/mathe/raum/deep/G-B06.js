/* G-B06 · Wissen: Drehsymmetrie von Körpern / 立体的旋转对称 / Rotational symmetry of solids */
Lab.deep({
  id: 'G-B06',
  lead: {
    de: 'Ein Körper ist **drehsymmetrisch** zu einer [[drehachse|Achse]], wenn er nach einer Drehung um mehr als 0° und weniger als 360° wieder genau so im Raum liegt wie vorher. Man sagt dann: Er ist **deckungsgleich** mit seiner Ausgangslage.',
    zh: '如果一个立体绕某条[[drehachse]]转过大于 0° 且小于 360° 的角后，在空间中所占的位置和原来完全一样，它就关于这条轴**旋转对称**。这时我们说：它与初始位置**重合**。',
    en: 'A solid is **rotationally symmetric** about an [[drehachse|axis]] if, after a turn by more than 0° and less than 360°, it lies in space exactly as it did before. We then say that it **coincides** with its starting position.'
  },
  seen: {
    de: `In allen Versuchen drehte sich der Körper um seine senkrechte Mittelachse (die gestrichelte Linie). Das grüne Gitter blieb als Ausgangslage stehen, und der rote Punkt an einer Ecke zeigte, wie weit gedreht wurde.

Zuerst stand die quadratische [[pyramide|Pyramide]] bei 45°: nicht deckungsgleich, ihre Ecken ragten zwischen den Ecken des Gitters heraus. Beim [[quader|Quader]] mit rechteckiger Grundfläche solltest du vorhersagen, was nach 90° passiert: Er liegt quer zum Gitter, passt also nicht.

Dann hast du beim Dreiecks[[prisma_k|prisma]] den Winkel in Schritten von 15° verändert. Erst bei 120° (nach 0°) meldet die Anzeige: „Der Körper ist mit sich selbst deckungsgleich.“ Beim Sechseckprisma passiert das schon bei 60°.

Diese Werte liefert das Modell:

<table><tr><th>Körper</th><th>kleinster Drehwinkel</th><th>deckungsgleiche Lagen in einer vollen Umdrehung</th></tr><tr><td>Quader (Rechteck, kein Quadrat)</td><td>180°</td><td>2</td></tr><tr><td>Dreiecksprisma (gleichseitig)</td><td>120°</td><td>3</td></tr><tr><td>quadratische Pyramide</td><td>90°</td><td>4</td></tr><tr><td>Sechseckprisma (regelmäßig)</td><td>60°</td><td>6</td></tr></table>`,
    zh: `所有实验中，立体都绕竖直的中轴（虚线）旋转。绿色线框留在原地表示初始位置，一个顶点上的红点显示转过了多少。

一开始，[[pyramide|正四棱锥]]停在 45°：不重合，它的顶点从线框的顶点之间伸了出来。对于底面是长方形的[[quader]]，你要预测转 90° 后会怎样：它和线框横竖交错，所以对不上。

接着你以 15° 为一步改变三[[prisma_k|棱柱]]的旋转角。从 0° 往后，直到 120° 读数才显示：“立体与自身重合。”六棱柱在 60° 时就重合了。

模型给出的数值如下：

<table><tr><th>立体</th><th>最小旋转角</th><th>转一整圈的重合位置个数</th></tr><tr><td>长方体（长方形底面，非正方形）</td><td>180°</td><td>2</td></tr><tr><td>正三棱柱</td><td>120°</td><td>3</td></tr><tr><td>正四棱锥</td><td>90°</td><td>4</td></tr><tr><td>正六棱柱</td><td>60°</td><td>6</td></tr></table>`,
    en: `In all the experiments the solid turned about its vertical central axis (the dashed line). The green outline stayed behind as the starting position, and the red dot on one corner showed how far it had been turned.

First the square [[pyramide|pyramid]] stood at 45°: it did not coincide, its corners stuck out between the corners of the outline. For the [[quader|cuboid]] with a rectangular base you were asked to predict what happens after 90°: it lies crosswise to the outline, so it does not fit.

Then you changed the angle of the triangular [[prisma_k|prism]] in steps of 15°. After 0°, it is not until 120° that the readout says: “The solid coincides with itself.” For the hexagonal prism this already happens at 60°.

The model gives these values:

<table><tr><th>Solid</th><th>smallest angle</th><th>coinciding positions in a full turn</th></tr><tr><td>cuboid (rectangle, not a square)</td><td>180°</td><td>2</td></tr><tr><td>triangular prism (equilateral)</td><td>120°</td><td>3</td></tr><tr><td>square pyramid</td><td>90°</td><td>4</td></tr><tr><td>hexagonal prism (regular)</td><td>60°</td><td>6</td></tr></table>`
  },
  why: {
    de: `Schau von oben auf das Prisma. Du siehst ein regelmäßiges Vieleck, und die Achse geht durch seine Mitte. Alle Ecken sind gleich weit von der Mitte entfernt und gleichmäßig auf einem Kreis verteilt. Bei n Ecken teilen sie den Vollwinkel von 360° in **n gleiche Teile**.

Dreht man um genau einen solchen Teil, rückt jede Ecke auf den Platz der nächsten. Seiten und Flächen wandern mit, und alles passt wieder. Dreht man um weniger, landet eine Ecke zwischen zwei alten Ecken. Darum gibt es keinen kleineren Drehwinkel (größer als 0°). Bei der quadratischen Pyramide ist es genauso: Ihre Spitze liegt auf der Achse und bleibt an ihrem Platz, nur die vier Ecken der Grundfläche wandern. Wie bei einem Stuhlkreis: Rücken alle um einen Platz weiter, sind wieder genau dieselben Plätze besetzt.

Passt der Körper nach dem Winkel α, dann auch nach 2α, 3α und so weiter, denn man wiederholt nur denselben Schritt. Nach n Schritten ist eine volle Umdrehung erreicht. So entstehen **n deckungsgleiche Lagen**.

Beim Rechteck ist das anders: Nach 90° liegt eine lange Seite dort, wo vorher eine kurze war. Erst nach 180° liegen wieder lang auf lang und kurz auf kurz.`,
    zh: `从上面看棱柱，你看到一个正多边形，轴穿过它的中心。所有顶点到中心的距离相等，并且均匀分布在一个圆上。有 n 个顶点时，它们把 360° 的周角分成 **n 等份**。

正好转过这样的一份，每个顶点就移到下一个顶点的位置。边和面也跟着移动，一切又对上了。如果转得比这少，某个顶点就会落在两个原顶点之间。所以没有更小的（大于 0° 的）旋转角。正四棱锥也是一样：它的顶尖在轴上，位置不变，只有底面的四个顶点在移动。这就像围成一圈的椅子：大家都挪一个座位，被坐着的还是原来那些位置。

如果立体转过角 α 后重合，那么转过 2α、3α 等也重合，因为只是重复同一步。走 n 步正好转满一圈。于是得到 **n 个重合位置**。

长方形就不同了：转 90° 后，长边跑到了原来短边的地方。要到 180°，长边才又对长边，短边对短边。`,
    en: `Look at the prism from above. You see a regular polygon, and the axis goes through its centre. All corners are the same distance from the centre and spread evenly on a circle. With n corners they divide the full angle of 360° into **n equal parts**.

If you turn by exactly one such part, each corner moves to the place of the next one. Sides and faces move along, and everything fits again. If you turn by less, a corner lands between two old corners. That is why there is no smaller angle of rotation (greater than 0°). The square pyramid works the same way: its apex lies on the axis and stays where it is, only the four corners of the base move. It is like a circle of chairs: if everyone moves on by one seat, exactly the same seats are taken again.

If the solid fits after the angle α, it also fits after 2α, 3α and so on, because you only repeat the same step. After n steps a full turn is reached. This gives **n coinciding positions**.

A rectangle is different: after 90° a long side lies where a short one was before. Only after 180° does long lie on long again and short on short.`
  },
  formula: {
    intro: {
      de: 'Für ein regelmäßiges n-Eck-Prisma oder eine regelmäßige n-Eck-Pyramide, gedreht um die Mittelachse:',
      zh: '对于绕中轴旋转的正 n 棱柱或正 n 棱锥：',
      en: 'For a regular n-gon prism or a regular n-gon pyramid turned about its central axis:'
    },
    eq: { de: 'α = 360° : n', zh: 'α = 360° ÷ n', en: 'α = 360° ÷ n' },
    read: { de: 'Alpha gleich 360 Grad geteilt durch n.', zh: '阿尔法等于 360 度除以 n。', en: 'Alpha equals 360 degrees divided by n.' },
    symbols: [
      ['α', { de: 'kleinster Drehwinkel (größer als 0°), in Grad', zh: '最小旋转角（大于 0°），单位：度', en: 'smallest angle of rotation (greater than 0°), in degrees' }],
      ['n', { de: 'Zahl der Ecken der Grundfläche; so viele deckungsgleiche Lagen gibt es', zh: '底面的顶点数；重合位置也有这么多个', en: 'number of corners of the base; this is also the number of coinciding positions' }]
    ],
    example: {
      de: 'Dreiecksprisma: α = 360° : 3 = **120°**. Sechseckprisma: α = 360° : 6 = **60°**. Quadratische Pyramide: α = 360° : 4 = **90°**.',
      zh: '三棱柱：α = 360° ÷ 3 = **120°**。六棱柱：α = 360° ÷ 6 = **60°**。正四棱锥：α = 360° ÷ 4 = **90°**。',
      en: 'Triangular prism: α = 360° ÷ 3 = **120°**. Hexagonal prism: α = 360° ÷ 6 = **60°**. Square pyramid: α = 360° ÷ 4 = **90°**.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Jeder Körper ist drehsymmetrisch, weil er nach 360° wieder passt.“', zh: '“每个立体都旋转对称，因为转 360° 后又对上了。”', en: '"Every solid is rotationally symmetric because it fits again after 360°."' },
      fix: { de: 'Eine volle Umdrehung bringt jeden Körper zurück, das sagt nichts über seine Form. Es zählt nur, ob es schon **vorher** eine passende Stellung gibt.', zh: '转满一圈任何立体都会回到原处，这并不能说明它的形状。关键是在**此之前**是否已经有重合的位置。', en: 'A full turn brings every solid back, so it says nothing about its shape. What counts is whether there is a fitting position **before** that.' }
    },
    {
      claim: { de: '„Ein Dreieck hat 60°-Winkel, also passt das Dreiecksprisma nach 60°.“', zh: '“三角形的角是 60°，所以三棱柱转 60° 就重合。”', en: '"A triangle has 60° angles, so the triangular prism fits after 60°."' },
      fix: { de: 'Der Innenwinkel an einer Ecke ist nicht der Drehwinkel. Gedreht wird um die Mitte, und dort teilen drei Ecken die 360° in Teile von je 120°. Bei 60° zeigen die Ecken genau zwischen die alten Ecken.', zh: '顶点处的内角并不是旋转角。旋转是绕中心进行的，在中心处三个顶点把 360° 分成每份 120°。转 60° 时，顶点正好指向原顶点之间。', en: 'The interior angle at a corner is not the angle of rotation. The turn is about the centre, and there three corners divide the 360° into parts of 120° each. At 60° the corners point exactly between the old corners.' }
    },
    {
      claim: { de: '„Ein Quader hat vier Ecken oben, also passt er nach 90°.“', zh: '“长方体上面有四个顶点，所以转 90° 就重合。”', en: '"A cuboid has four corners on top, so it fits after 90°."' },
      fix: { de: 'Die Zahl der Ecken allein genügt nicht. Die Regel 360° : n gilt für ein regelmäßiges Vieleck, hier also für ein Quadrat. Ein Rechteck mit verschieden langen Seiten passt erst nach 180°.', zh: '只看顶点个数是不够的。360° ÷ n 这条规则适用于正多边形，在这里就是正方形。邻边不等长的长方形要到 180° 才重合。', en: 'The number of corners alone is not enough. The rule 360° ÷ n is for a regular polygon, so here for a square. A rectangle with sides of different lengths only fits after 180°.' }
    },
    {
      claim: { de: '„Drehsymmetrie und [[symmetrieebene|Symmetrieebene]] sind dasselbe.“', zh: '“旋转对称和[[symmetrieebene]]是一回事。”', en: '"Rotational symmetry and a [[symmetrieebene|plane of symmetry]] are the same thing."' },
      fix: { de: 'Beim Drehen bewegst du den Körper um eine Achse. Eine Symmetrieebene teilt ihn dagegen in zwei spiegelbildliche Hälften. Die Anzahlen können verschieden sein: Ein Quader mit drei verschiedenen Kantenlängen hat 3 Symmetrieebenen, aber um die senkrechte Achse nur 2 deckungsgleiche Lagen.', zh: '旋转是让立体绕一条轴运动，而对称面是把立体分成互为镜像的两半。两者的个数可以不同：三条棱长各不相同的长方体有 3 个对称面，但绕竖直轴只有 2 个重合位置。', en: 'Turning means moving the solid about an axis. A plane of symmetry, however, divides it into two mirror-image halves. The numbers can differ: a cuboid with three different edge lengths has 3 planes of symmetry, but only 2 coinciding positions about the vertical axis.' }
    }
  ],
  life: {
    de: `Der Kopf einer Sechskantschraube ist im Umriss ein Sechseckprisma. Nach jeweils 60° sieht der Sechskant wieder gleich aus. Deshalb kann man den Schraubenschlüssel in engen Ecken nach einer Sechsteldrehung neu ansetzen.

Ein schlichter rechteckiger Schachteldeckel passt auf seine Schachtel richtig herum oder um 180° gedreht, aber nicht quer. Ein quadratischer Deckel passt dagegen in vier Drehlagen.

In der nächsten Lektion geht es um Winkel: „Winkel an Parallelen: Straße über zwei Gleise“.`,
    zh: `六角头螺栓的头部，轮廓就是一个六棱柱。每转 60°，这个六角形看起来又和原来一样。所以在狭窄的地方，扳手转六分之一圈后就能重新卡上去。

一个简单的长方形盒盖，正着放或转 180° 后都能盖上盒子，横过来就不行。正方形盒盖则有四种转法都能盖上。

下一课讲角：“平行线中的角：穿过两条铁轨的道路”。`,
    en: `The head of a hex bolt has the outline of a hexagonal prism. After every 60° the hexagon looks the same again. That is why, in a tight corner, you can put the spanner on again after a sixth of a turn.

A plain rectangular box lid fits its box either the right way round or turned by 180°, but not crosswise. A square lid, on the other hand, fits in four turned positions.

The next lesson is about angles: "Angles at parallel lines: a road across two tracks".`
  },
  quiz: [
    {
      q: { de: 'Wie groß ist der kleinste Drehwinkel eines regelmäßigen Achteckprismas um seine Mittelachse?', zh: '正八棱柱绕中轴的最小旋转角是多少？', en: 'What is the smallest angle of rotation of a regular octagonal prism about its central axis?' },
      options: [{ de: '45°', zh: '45°', en: '45°' }, { de: '60°', zh: '60°', en: '60°' }, { de: '90°', zh: '90°', en: '90°' }, { de: '135°', zh: '135°', en: '135°' }],
      answer: 0,
      explain: { de: '360° : 8 = 45°. Auch nach 90° passt es, aber das ist nicht der kleinste Winkel. 135° ist der Innenwinkel des Achtecks.', zh: '360° ÷ 8 = 45°。转 90° 也重合，但那不是最小的角。135° 是正八边形的内角。', en: '360° ÷ 8 = 45°. It also fits after 90°, but that is not the smallest angle. 135° is the interior angle of the octagon.' }
    },
    {
      q: { de: 'Bei welchem Drehwinkel ist eine quadratische Pyramide, um ihre Mittelachse gedreht, deckungsgleich?', zh: '正四棱锥绕中轴旋转多少度时与初始位置重合？', en: 'At which angle does a square pyramid, turned about its central axis, coincide with its starting position?' },
      options: [{ de: '270°', zh: '270°', en: '270°' }, { de: '45°', zh: '45°', en: '45°' }, { de: '135°', zh: '135°', en: '135°' }, { de: '60°', zh: '60°', en: '60°' }],
      answer: 0,
      explain: { de: 'Passend sind die Vielfachen von 90°. 270° = 3 · 90°.', zh: '90° 的倍数都重合。270° = 3 × 90°。', en: 'The multiples of 90° fit. 270° = 3 × 90°.' }
    },
    {
      q: { de: 'Ein Prisma mit regelmäßiger Grundfläche hat den kleinsten Drehwinkel 40°. Wie viele Ecken hat seine Grundfläche?', zh: '一个底面为正多边形的棱柱，最小旋转角是 40°。它的底面有几个顶点？', en: 'A prism with a regular base has a smallest angle of rotation of 40°. How many corners does its base have?' },
      options: [{ de: '9', zh: '9', en: '9' }, { de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }, { de: '40', zh: '40', en: '40' }],
      answer: 0,
      explain: { de: 'n · 40° = 360°, also n = 360 : 40 = 9.', zh: 'n × 40° = 360°，所以 n = 360 ÷ 40 = 9。', en: 'n × 40° = 360°, so n = 360 ÷ 40 = 9.' }
    }
  ],
  ledger: [
    { v: 180, calc: () => 360 / 2, note: 'smallest angle cuboid' },
    { v: 120, calc: () => 360 / 3, note: 'smallest angle triangular prism' },
    { v: 90, calc: () => 360 / 4, note: 'smallest angle square pyramid' },
    { v: 60, calc: () => 360 / 6, note: 'smallest angle hexagonal prism' },
    { v: 45, calc: () => 360 / 8, note: 'quiz: octagonal prism' },
    { v: 135, calc: () => 180 - 360 / 8, note: 'interior angle of the regular octagon' },
    { v: 270, calc: () => 3 * 90, note: 'quiz: multiple of 90' },
    { v: 9, calc: () => 360 / 40, note: 'quiz: corners' }
  ]
});
