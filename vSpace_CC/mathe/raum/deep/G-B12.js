/* G-B12 · Wissen: Die Winkelsumme im Vieleck / 多边形的内角和 / The angle sum in a polygon */
Lab.deep({
  id: 'G-B12',
  lead: {
    de: 'Jedes Vieleck lässt sich in Dreiecke zerschneiden. Ein n-Eck ergibt dabei **n − 2 Dreiecke**, und jedes bringt 180° mit. Darum ist die [[winkelsumme]] im n-Eck **(n − 2) · 180°**.',
    zh: '任何多边形都能剪成三角形。n 边形可以分成 **n − 2 个三角形**，每个三角形带来 180°。所以 n 边形的[[winkelsumme]]是 **(n − 2) · 180°**。',
    en: 'Every polygon can be cut into triangles. An n-gon gives **n − 2 triangles**, and each one brings 180°. So the [[winkelsumme]] of an n-gon is **(n − 2) · 180°**.'
  },
  seen: {
    de: `Zuerst lag ein **Quadrat** auf dem Tisch. Eine Diagonale hat es in 2 verschieden gefärbte Dreiecke geteilt: 2 · 180° = 360°.

Dann kam ein **Sechseck**, und du solltest seine Winkelsumme vorhersagen. Zerlegt man es von einer Ecke aus, entstehen 4 Dreiecke, also 4 · 180° = **720°**.

Danach hast du mit dem Regler **Anzahl der Ecken n** selbst gesucht. Alle Vielecke im Labor sind **regelmäßig**: Alle Seiten sind gleich lang und alle Innenwinkel gleich groß. Der orange Punkt markiert die Ecke, von der die Zerlegung ausgeht. Unter dem Bild konntest du ablesen:

<table><tr><th>n</th><th>Dreiecke</th><th>Winkelsumme</th><th>jeder Innenwinkel</th></tr><tr><td>3</td><td>1</td><td>180°</td><td>60°</td></tr><tr><td>4</td><td>2</td><td>360°</td><td>90°</td></tr><tr><td>6</td><td>4</td><td>720°</td><td>120°</td></tr><tr><td>10</td><td>8</td><td>1440°</td><td>144°</td></tr></table>

Den Innenwinkel 120° hat das Sechseck, die Winkelsumme 1440° das Zehneck. Mit jeder neuen Ecke kommt genau ein Dreieck dazu, die Winkelsumme wächst also um 180°.`,
    zh: `一开始桌上是一个**正方形**。一条对角线把它分成了颜色不同的 2 个三角形：2 · 180° = 360°。

接着是一个**六边形**，你要先猜它的内角和。从一个顶点出发分割，得到 4 个三角形，所以是 4 · 180° = **720°**。

然后你用滑块**边数 n** 自己寻找。实验室里的多边形都是**正多边形**：各边一样长，各内角一样大。橙色的点标出分割出发的那个顶点。在图下面可以读到：

<table><tr><th>n</th><th>三角形个数</th><th>内角和</th><th>每个内角</th></tr><tr><td>3</td><td>1</td><td>180°</td><td>60°</td></tr><tr><td>4</td><td>2</td><td>360°</td><td>90°</td></tr><tr><td>6</td><td>4</td><td>720°</td><td>120°</td></tr><tr><td>10</td><td>8</td><td>1440°</td><td>144°</td></tr></table>

内角为 120° 的是六边形，内角和为 1440° 的是十边形。每多一个顶点，就正好多一个三角形，内角和就增加 180°。`,
    en: `First a **square** lay on the table. One diagonal split it into 2 triangles in different colours: 2 · 180° = 360°.

Then came a **hexagon**, and you had to predict its angle sum. Splitting it from one corner gives 4 triangles, so 4 · 180° = **720°**.

After that you searched yourself with the slider **Number of corners n**. All polygons in the lab are **regular**: all sides are equally long and all interior angles equally large. The orange dot marks the corner the splitting starts from. Below the picture you could read:

<table><tr><th>n</th><th>triangles</th><th>angle sum</th><th>each interior angle</th></tr><tr><td>3</td><td>1</td><td>180°</td><td>60°</td></tr><tr><td>4</td><td>2</td><td>360°</td><td>90°</td></tr><tr><td>6</td><td>4</td><td>720°</td><td>120°</td></tr><tr><td>10</td><td>8</td><td>1440°</td><td>144°</td></tr></table>

The hexagon has the interior angle 120°, the decagon the angle sum 1440°. Each new corner adds exactly one triangle, so the angle sum grows by 180°.`
  },
  why: {
    de: `**Warum hat ein Dreieck 180°?** Zeichne durch eine Ecke die Parallele zur gegenüberliegenden Seite. Links und rechts vom Winkel an dieser Ecke entstehen zwei neue Winkel. Als Wechselwinkel an Parallelen sind sie genauso groß wie die beiden anderen Dreieckswinkel. Alle drei liegen nebeneinander und bilden einen gestreckten Winkel: 180°.

**Warum sind es n − 2 Dreiecke?** Nimm ein Vieleck ohne nach innen gedrückte Ecke und wähle eine Ecke. Zwei Seiten des Vielecks beginnen direkt an ihr. Jede der übrigen n − 2 Seiten bildet zusammen mit der gewählten Ecke genau ein Dreieck. Also gibt es n − 2 Dreiecke, wie ein aufgeklappter Fächer.

**Warum darf man die Winkel einfach addieren?** Die Dreiecke füllen das Vieleck ganz aus und überlappen nicht. Jeder Winkel eines Dreiecks liegt an einer Ecke des Vielecks, und an jeder Ecke ergeben die Teilstücke zusammen den Innenwinkel. Nichts fehlt, nichts wird doppelt gezählt.

Eine nach innen gedrückte Ecke heißt **einspringende Ecke**. Hat ein Vieleck eine solche, kann eine Diagonale außerhalb verlaufen. Dann wählt man die Diagonalen anders, zum Beispiel von der einspringenden Ecke eines pfeilförmigen Vierecks aus. Auch dort entstehen 2 Dreiecke. Man kann zeigen: Jedes Vieleck, dessen Seiten sich nicht kreuzen, lässt sich in n − 2 Dreiecke zerlegen.`,
    zh: `**三角形为什么是 180°？** 过一个顶点作对边的平行线。在这个顶点的内角左右两边会出现两个新的角。它们与三角形另外两个角是平行线的内错角，所以分别相等。这三个角挨在一起，正好组成一个平角：180°。

**为什么是 n − 2 个三角形？** 取一个没有凹进去顶点的多边形，选一个顶点。多边形有两条边直接从它出发。其余 n − 2 条边，每一条都和选定的顶点组成一个三角形。所以有 n − 2 个三角形，就像打开的扇子。

**为什么可以直接把角加起来？** 这些三角形把多边形完全填满，而且互不重叠。三角形的每个角都位于多边形的某个顶点上，每个顶点处的几部分合起来就是那个内角。没有遗漏，也没有重复。

如果多边形有凹进去的顶点，从**一个**顶点出发的某条对角线可能跑到图形外面。这时要换一种画对角线的方法，例如箭头形的四边形可以从凹进去的顶点出发画，同样得到 2 个三角形。可以证明：任何边不交叉的多边形都能分成 n − 2 个三角形。`,
    en: `**Why does a triangle have 180°?** Draw the line through one corner parallel to the opposite side. Left and right of the angle at this corner two new angles appear. As alternate angles at parallel lines they are as large as the two other angles of the triangle. All three lie side by side and form a straight angle: 180°.

**Why are there n − 2 triangles?** Take a polygon with no corner pushed inwards and choose one corner. Two sides of the polygon start right there. Each of the other n − 2 sides makes exactly one triangle together with the chosen corner. So there are n − 2 triangles, like an open fan.

**Why may you simply add the angles?** The triangles fill the polygon completely and do not overlap. Every angle of a triangle sits at a corner of the polygon, and at each corner the pieces add up to the interior angle. Nothing is missing, nothing is counted twice.

If a polygon does have a corner pushed inwards, a diagonal from **one** corner can run outside. Then you choose the diagonals differently, for example from the inward corner of an arrow-shaped quadrilateral. There too you get 2 triangles. One can show that every polygon whose sides do not cross can be split into n − 2 triangles.`
  },
  formula: {
    intro: {
      de: 'Aus der Zerlegung folgt die Formel für die Winkelsumme. Im regelmäßigen Vieleck teilt man sie noch gerecht auf die n Ecken auf.',
      zh: '由分割方法就得到内角和公式。对正多边形，再把内角和平均分给 n 个角。',
      en: 'The splitting gives the formula for the angle sum. In a regular polygon you then share it equally among the n corners.'
    },
    eq: 'W = (n − 2) · 180°    α = W : n',
    read: {
      de: 'Winkelsumme gleich n minus 2, mal 180 Grad. Ein Innenwinkel im regelmäßigen Vieleck ist die Winkelsumme geteilt durch n.',
      zh: '内角和等于 n 减 2 的差乘以 180 度。正多边形的一个内角等于内角和除以 n。',
      en: 'The angle sum equals n minus 2, times 180 degrees. One interior angle of a regular polygon is the angle sum divided by n.'
    },
    symbols: [
      ['n', { de: 'Anzahl der Ecken (mindestens 3)', zh: '边数（也就是顶点数，至少为 3）', en: 'number of corners (at least 3)' }],
      ['W', { de: 'Winkelsumme: alle Innenwinkel zusammen, in Grad', zh: '内角和：所有内角之和，单位为度', en: 'angle sum: all interior angles together, in degrees' }],
      ['α', { de: 'ein Innenwinkel im **regelmäßigen** Vieleck, in Grad', zh: '**正**多边形的一个内角，单位为度', en: 'one interior angle of a **regular** polygon, in degrees' }]
    ],
    example: {
      de: `Sechseck: W = (6 − 2) · 180° = **720°** und α = 720° : 6 = **120°**.

Rückwärts: Welches Vieleck hat die Winkelsumme 1440°? Es sind 1440° : 180° = 8 Dreiecke. Also n − 2 = 8 und **n = 10**.`,
      zh: `六边形：W = (6 − 2) · 180° = **720°**，α = 720° ÷ 6 = **120°**。

反过来：哪个多边形的内角和是 1440°？三角形有 1440° ÷ 180° = 8 个。所以 n − 2 = 8，**n = 10**。`,
      en: `Hexagon: W = (6 − 2) · 180° = **720°** and α = 720° ÷ 6 = **120°**.

Backwards: which polygon has the angle sum 1440°? There are 1440° ÷ 180° = 8 triangles. So n − 2 = 8 and **n = 10**.`
    },
    deeper: {
      de: 'Ein zweiter Weg: Setze einen Punkt in die Mitte eines regelmäßigen Vielecks und verbinde ihn mit allen Ecken. Das ergibt n Dreiecke mit zusammen n · 180°. Die Winkel rund um den Mittelpunkt, zusammen 360°, gehören aber nicht zu den Innenwinkeln. Also W = n · 180° − 360° = (n − 2) · 180°.',
      zh: '另一种方法：在正多边形中间取一点，把它和所有顶点连起来。得到 n 个三角形，一共 n · 180°。但中心点周围的角（合起来 360°）不属于内角。所以 W = n · 180° − 360° = (n − 2) · 180°。',
      en: 'A second way: put a point in the middle of a regular polygon and join it to all corners. That gives n triangles with n · 180° altogether. But the angles around the centre, 360° together, are not part of the interior angles. So W = n · 180° − 360° = (n − 2) · 180°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Sechseck hat 6 · 180° Winkelsumme.“', zh: '“六边形的内角和是 6 · 180°。”', en: '"A hexagon has an angle sum of 6 · 180°."' },
      fix: {
        de: 'Entscheidend ist die Zahl der Dreiecke, nicht der Ecken. Von einer Ecke aus entstehen nur 4 Dreiecke: 4 · 180° = 720°.',
        zh: '关键是三角形的个数，而不是顶点数。从一个顶点出发只能分出 4 个三角形：4 · 180° = 720°。',
        en: 'What counts is the number of triangles, not of corners. From one corner you get only 4 triangles: 4 · 180° = 720°.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Ecken, doppelt so große Winkelsumme.“', zh: '“边数加倍，内角和也加倍。”', en: '"Twice as many corners, twice the angle sum."' },
      fix: {
        de: 'Ein Viereck hat 360°, ein Achteck aber 6 · 180° = 1080°, also das Dreifache. Mit jeder Ecke kommen 180° dazu, die Summe ist aber nicht proportional zu n.',
        zh: '四边形是 360°，而八边形是 6 · 180° = 1080°，是它的三倍。每多一个顶点就加 180°，但内角和与 n 不成正比。',
        en: 'A quadrilateral has 360°, but an octagon has 6 · 180° = 1080°, three times as much. Each corner adds 180°, but the sum is not proportional to n.'
      }
    },
    {
      claim: { de: '„Ein größeres Sechseck hat eine größere Winkelsumme.“', zh: '“六边形越大，内角和越大。”', en: '"A bigger hexagon has a bigger angle sum."' },
      fix: {
        de: 'Beim Vergrößern werden die Seiten länger, die Winkel bleiben gleich. Ein winziges und ein riesiges ebenes Sechseck haben beide 720°.',
        zh: '放大时边变长，角却不变。很小的和很大的平面六边形，内角和都是 720°。',
        en: 'When you enlarge it, the sides get longer but the angles stay. A tiny and a huge flat hexagon both have 720°.'
      }
    },
    {
      claim: { de: '„In jedem Sechseck ist jeder Winkel 120°.“', zh: '“任何六边形的每个内角都是 120°。”', en: '"In every hexagon each angle is 120°."' },
      fix: {
        de: 'Im **regelmäßigen** Sechseck stimmt das, aber nicht in jedem. In einem schiefen Sechseck können die Winkel verschieden sein, nur ihre Summe bleibt 720°.',
        zh: '**正**六边形确实如此，但并不是任何六边形都这样。不规则六边形的各角可以不同，只有它们的和一定是 720°。',
        en: 'It is true in the **regular** hexagon, but not in every one. In an irregular hexagon the angles can differ; only their sum stays 720°.'
      }
    }
  ],
  life: {
    de: `**Fliesen:** Lückenlos aneinander passen Vielecke nur, wenn sich an jedem Punkt, an dem nur Ecken zusammenstoßen, genau 360° ergeben. Drei regelmäßige Sechsecke schaffen das (3 · 120°), ebenso vier Quadrate (4 · 90°). Darum kann das Sechseckmuster der Bienenwaben lückenlos sein.

**Fußball:** Beim klassischen Ball aus Fünf- und Sechsecken treffen sich an jeder Ecke ein Fünfeck und zwei Sechsecke: 108° + 120° + 120° = 348°. Es fehlen 12°, darum liegt das nicht flach, sondern wölbt sich.

In der nächsten Lektion geht es um „Die Dreiecksungleichung: wann Stäbe ein Dreieck bilden“.`,
    zh: `**铺地砖：** 只有当每个仅由顶点相接的点处，各角正好合成 360° 时，多边形才能无缝拼接。三个正六边形可以做到（3 · 120°），四个正方形也可以（4 · 90°）。因此蜂巢的六边形图案可以没有缝隙。

**足球：** 由五边形和六边形缝成的经典足球，每个顶点处有一个五边形和两个六边形：108° + 120° + 120° = 348°。还差 12°，所以它铺不平，而是向外鼓起。

下一课是“三角形不等式：木棍何时能围成三角形”。`,
    en: `**Tiling:** polygons fit together without gaps only if the angles at every point where only corners meet add up to exactly 360°. Three regular hexagons do that (3 · 120°), and so do four squares (4 · 90°). That is why the hexagon pattern of a honeycomb can have no gaps.

**Football:** on the classic ball made of pentagons and hexagons, one pentagon and two hexagons meet at each corner: 108° + 120° + 120° = 348°. 12° are missing, so this does not lie flat but curves.

The next lesson is "The triangle inequality: when sticks make a triangle".`
  },
  quiz: [
    {
      q: { de: 'Wie groß ist die Winkelsumme in einem 12-Eck?', zh: '12 边形的内角和是多少？', en: 'What is the angle sum of a 12-gon?' },
      options: [
        { de: '1800°', zh: '1800°', en: '1800°' },
        { de: '2160°', zh: '2160°', en: '2160°' },
        { de: '1440°', zh: '1440°', en: '1440°' }
      ],
      answer: 0,
      explain: { de: '12 − 2 = 10 Dreiecke, also 10 · 180° = 1800°.', zh: '12 − 2 = 10 个三角形，所以 10 · 180° = 1800°。', en: '12 − 2 = 10 triangles, so 10 · 180° = 1800°.' }
    },
    {
      q: { de: 'Wie groß ist jeder Innenwinkel eines regelmäßigen Achtecks?', zh: '正八边形的每个内角是多少？', en: 'How large is each interior angle of a regular octagon?' },
      options: [
        { de: '135°', zh: '135°', en: '135°' },
        { de: '45°', zh: '45°', en: '45°' },
        { de: '180°', zh: '180°', en: '180°' },
        { de: '144°', zh: '144°', en: '144°' }
      ],
      answer: 0,
      explain: { de: 'Winkelsumme 6 · 180° = 1080°, geteilt durch 8: 135°.', zh: '内角和 6 · 180° = 1080°，除以 8 得 135°。', en: 'Angle sum 6 · 180° = 1080°, divided by 8: 135°.' }
    },
    {
      q: { de: 'Drei Winkel eines Vierecks sind 80°, 90° und 110°. Wie groß ist der vierte?', zh: '一个四边形的三个内角是 80°、90° 和 110°。第四个内角是多少？', en: 'Three angles of a quadrilateral are 80°, 90° and 110°. How large is the fourth?' },
      options: [
        { de: '80°', zh: '80°', en: '80°' },
        { de: '100°', zh: '100°', en: '100°' },
        { de: '280°', zh: '280°', en: '280°' }
      ],
      answer: 0,
      explain: { de: 'Im Viereck sind es 360°. 360° − 80° − 90° − 110° = 80°.', zh: '四边形内角和是 360°。360° − 80° − 90° − 110° = 80°。', en: 'A quadrilateral has 360°. 360° − 80° − 90° − 110° = 80°.' }
    }
  ],
  ledger: [
    { v: 360, calc: () => (4 - 2) * 180, note: 'angle sum, n = 4' },
    { v: 720, calc: () => (6 - 2) * 180, note: 'angle sum, n = 6' },
    { v: 1440, calc: () => (10 - 2) * 180, note: 'angle sum, n = 10' },
    { v: 60, calc: () => 180 / 3, note: 'interior angle, n = 3' },
    { v: 90, calc: () => 360 / 4, note: 'interior angle, n = 4' },
    { v: 120, calc: () => 720 / 6, note: 'interior angle, n = 6' },
    { v: 144, calc: () => 1440 / 10, note: 'interior angle, n = 10' },
    { v: 8, calc: () => 1440 / 180, note: 'triangles for 1440°' },
    { v: 1080, calc: () => (8 - 2) * 180, note: 'octagon' },
    { v: 108, calc: () => (5 - 2) * 180 / 5, note: 'pentagon interior angle' },
    { v: 348, calc: () => 108 + 2 * 120, note: 'football corner' },
    { v: 12, calc: () => 360 - 348, note: 'missing angle' },
    { v: 1800, calc: () => (12 - 2) * 180, note: 'quiz 1' },
    { v: 180, calc: () => (3 - 2) * 180, note: 'triangle' },
    { v: 2160, calc: () => 12 * 180, note: 'quiz 1 wrong option' },
    { v: 45, calc: () => 360 / 8, note: 'quiz 2 wrong option' },
    { v: 110, calc: () => 110, note: 'quiz 3 given' },
    { v: 100, calc: () => 100, note: 'quiz 3 wrong option' },
    { v: 280, calc: () => 80 + 90 + 110, note: 'quiz 3 wrong option' },
    { v: 135, calc: () => 1080 / 8, note: 'quiz 2' },
    { v: 80, calc: () => 360 - 80 - 90 - 110, note: 'quiz 3' }
  ]
});
