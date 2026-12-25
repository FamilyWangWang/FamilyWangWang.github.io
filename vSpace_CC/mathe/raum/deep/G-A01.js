/* G-A01 · Wissen: Körper: Ecken, Kanten, Flächen / 立体：顶点、棱和面 / Solids: vertices, edges, faces */
Lab.deep({
  id: 'G-A01',
  lead: {
    de: 'Viele [[koerper]] haben flache Seiten. Diese Seiten heißen [[seitenflaeche]]n. Wo zwei zusammenstoßen, ist eine [[kante]]. Wo Kanten sich treffen, ist eine [[ecke]].',
    zh: '很多[[koerper]]由平的[[seitenflaeche]]围成。两个面相交的地方是一条[[kante]]。几条棱相交的地方是一个[[ecke]]。',
    en: 'Many [[koerper]]s have flat sides. These sides are called [[seitenflaeche]]s. Where two of them meet there is an [[kante]]. Where edges meet there is a [[ecke]].'
  },
  seen: {
    de: `Zuerst stand ein durchsichtiger Würfel auf dem Tisch. Du konntest ihn drehen und auch die hinteren Kanten sehen.

Dann hast du alle Ecken und danach alle Kanten angeklickt. Markierte Stellen wurden rot.

Bei der Pyramide hast du zuerst geschätzt, wie viele Kanten sie hat, und dann nachgezählt. Beim Dreiecksprisma hast du Ecken, Kanten und Flächen selbst gezählt. Zum Schluss zeigte die Tabelle auch den Quader:

<table><tr><th>Körper</th><th>Ecken</th><th>Kanten</th><th>Flächen</th></tr><tr><td>Würfel</td><td>8</td><td>12</td><td>6</td></tr><tr><td>Quader</td><td>8</td><td>12</td><td>6</td></tr><tr><td>Dreiecksprisma</td><td>6</td><td>9</td><td>5</td></tr><tr><td>Quadratische Pyramide</td><td>5</td><td>8</td><td>5</td></tr></table>

Außerdem hast du [[zylinder]], [[kegel]] und Kugel angesehen. Sie haben gekrümmte Flächen.`,
    zh: `一开始，桌上放着一个透明的正方体。你可以转动它，后面的棱也看得见。

然后你先点了所有的顶点，再点了所有的棱。标出的地方变成了红色。

对于棱锥，你先猜它有几条棱，再动手数。对于三棱柱，你自己数了顶点、棱和面。最后表格里还列出了长方体：

<table><tr><th>立体</th><th>顶点</th><th>棱</th><th>面</th></tr><tr><td>正方体</td><td>8</td><td>12</td><td>6</td></tr><tr><td>长方体</td><td>8</td><td>12</td><td>6</td></tr><tr><td>三棱柱</td><td>6</td><td>9</td><td>5</td></tr><tr><td>正四棱锥</td><td>5</td><td>8</td><td>5</td></tr></table>

你还看了[[zylinder]]、[[kegel]]和球。它们有曲面。`,
    en: `First a see-through cube stood on the table. You could turn it and see the edges at the back, too.

Then you clicked all the vertices and after that all the edges. Marked places turned red.

For the pyramid you first guessed how many edges it has and then counted them. For the triangular prism you counted vertices, edges and faces yourself. At the end the table showed the cuboid, too:

<table><tr><th>Solid</th><th>Vertices</th><th>Edges</th><th>Faces</th></tr><tr><td>Cube</td><td>8</td><td>12</td><td>6</td></tr><tr><td>Cuboid</td><td>8</td><td>12</td><td>6</td></tr><tr><td>Triangular prism</td><td>6</td><td>9</td><td>5</td></tr><tr><td>Square pyramid</td><td>5</td><td>8</td><td>5</td></tr></table>

You also looked at the [[zylinder]], the [[kegel]] and the sphere. They have curved surfaces.`
  },
  why: {
    de: `**Warum hat ein Würfel 12 Kanten?** Er hat 6 Quadrate. Jedes Quadrat hat 4 Seiten. Das sind zusammen 24 Seiten. An jeder Kante stoßen aber **zwei** Quadrate zusammen. So wurde jede Kante doppelt gezählt. Also sind es 24 : 2 = 12 Kanten.

**Warum hat er 8 Ecken?** Die 6 Quadrate haben zusammen 24 Ecken. An jeder Würfelecke treffen sich **drei** Quadrate. Also sind es 24 : 3 = 8 Ecken.

**Und die Pyramide?** Unten liegt ein Quadrat mit 4 Kanten. Von jeder seiner 4 Ecken läuft eine Kante zur Spitze. Das sind 4 + 4 = 8 Kanten.

**Warum bleibt die 2 beim Umbauen gleich?** Rechne Ecken − Kanten + Flächen. Beim Würfel ist das 8 − 12 + 6 = 2. Stell dir nun vor, du klebst oben ein niedriges, spitzes Dach darauf: eine Pyramide, deren Quadrat genau auf den Würfel passt.

<ul><li>Es kommt 1 Ecke dazu: die Spitze.</li><li>Es kommen 4 Kanten dazu.</li><li>1 Quadrat verschwindet, 4 Dreiecke kommen dazu. Das sind 3 Flächen mehr.</li></ul>Zusammen ändert sich nichts: 1 − 4 + 3 = 0. Der neue Körper hat 9 Ecken, 16 Kanten und 9 Flächen, und 9 − 16 + 9 = 2.

Das ist noch kein Beweis für alle Körper. Es zeigt aber, **warum** die Zahl beim Umbauen gleich bleiben kann.`,
    zh: `**正方体为什么有 12 条棱？**它有 6 个正方形。每个正方形有 4 条边，一共 24 条边。可是每条棱上有**两个**正方形相接，所以每条棱都数了两次。因此是 24 ÷ 2 = 12 条棱。

**为什么有 8 个顶点？**6 个正方形一共有 24 个角。正方体的每个顶点处有**三个**正方形相遇，所以是 24 ÷ 3 = 8 个顶点。

**那么棱锥呢？**底面是一个正方形，有 4 条棱。它的 4 个顶点各有一条棱通向锥顶。一共 4 + 4 = 8 条棱。

**为什么改造之后还是 2？**算一算：顶点数 − 棱数 + 面数。正方体是 8 − 12 + 6 = 2。现在想象在上面粘一个矮矮的尖屋顶：一个棱锥，它的正方形底面正好盖住正方体的顶面。

<ul><li>多了 1 个顶点：屋顶的尖。</li><li>多了 4 条棱。</li><li>1 个正方形不见了，多了 4 个三角形，也就是多 3 个面。</li></ul>合起来没有变化：1 − 4 + 3 = 0。新立体有 9 个顶点、16 条棱、9 个面，而 9 − 16 + 9 = 2。

这还不是对所有立体的证明。但它说明了**为什么**改造立体时这个数可以保持不变。`,
    en: `**Why does a cube have 12 edges?** It has 6 squares. Each square has 4 sides. That is 24 sides altogether. But at every edge **two** squares meet. So every edge was counted twice. That gives 24 : 2 = 12 edges.

**Why does it have 8 vertices?** The 6 squares have 24 corners altogether. At every vertex of the cube **three** squares meet. So there are 24 : 3 = 8 vertices.

**And the pyramid?** At the bottom is a square with 4 edges. From each of its 4 vertices one edge runs up to the apex. That is 4 + 4 = 8 edges.

**Why does the 2 stay when you rebuild?** Work out vertices − edges + faces. For the cube this is 8 − 12 + 6 = 2. Now imagine gluing a low, pointed roof on top: a pyramid whose square fits the top of the cube exactly.

<ul><li>1 vertex is added: the tip.</li><li>4 edges are added.</li><li>1 square disappears and 4 triangles appear. That is 3 faces more.</li></ul>Altogether nothing changes: 1 − 4 + 3 = 0. The new solid has 9 vertices, 16 edges and 9 faces, and 9 − 16 + 9 = 2.

This is not yet a proof for all solids. But it shows **why** the number can stay the same when you rebuild a solid.`
  },
  formula: {
    intro: {
      de: 'Diesen Zusammenhang hat Leonhard Euler entdeckt. Er gilt für Körper aus flachen Vielecken ohne Löcher.',
      zh: '这个关系是莱昂哈德·欧拉发现的。它适用于由平面多边形围成、没有洞的立体。',
      en: 'Leonhard Euler discovered this connection. It holds for solids made of flat polygons without holes.'
    },
    eq: { de: 'E − K + F = 2', zh: '顶点数 − 棱数 + 面数 = 2', en: 'V − E + F = 2' },
    read: {
      de: 'Ecken minus Kanten plus Flächen ist gleich zwei.',
      zh: '顶点数减棱数加面数等于二。',
      en: 'Vertices minus edges plus faces equals two.'
    },
    symbols: [
      [{ de: 'E', zh: '顶点数', en: 'V' }, { de: 'Anzahl der Ecken', zh: '顶点的个数', en: 'number of vertices' }],
      [{ de: 'K', zh: '棱数', en: 'E' }, { de: 'Anzahl der Kanten', zh: '棱的条数', en: 'number of edges' }],
      [{ de: 'F', zh: '面数', en: 'F' }, { de: 'Anzahl der Flächen', zh: '面的个数', en: 'number of faces' }]
    ],
    example: {
      de: 'Dreiecksprisma: 6 − 9 + 5 = 2. Quadratische Pyramide: 5 − 8 + 5 = 2.',
      zh: '三棱柱：6 − 9 + 5 = 2。正四棱锥：5 − 8 + 5 = 2。',
      en: 'Triangular prism: 6 − 9 + 5 = 2. Square pyramid: 5 − 8 + 5 = 2.'
    }
  },
  mistakes: [
    {
      claim: { de: '„6 Quadrate mit je 4 Seiten, also hat der Würfel 24 Kanten.“', zh: '“6 个正方形，每个 4 条边，所以正方体有 24 条棱。”', en: '"6 squares with 4 sides each, so a cube has 24 edges."' },
      fix: {
        de: 'Zwei Seiten liegen immer aneinander und bilden **eine** Kante. Darum sind es nur 12.',
        zh: '每两条边合在一起，是**一条**棱。所以只有 12 条。',
        en: 'Two sides always lie together and form **one** edge. So there are only 12.'
      }
    },
    {
      claim: { de: '„Was hinten liegt und was ich schlecht sehe, zählt nicht.“', zh: '“后面看不清楚的部分不用数。”', en: '"What is at the back and hard to see does not count."' },
      fix: {
        de: 'Ein Körper hat auch eine Rückseite und eine Unterseite. Drehe ihn, oder zähle geordnet: erst unten, dann oben, dann die Verbindungen dazwischen.',
        zh: '立体还有背面和底面。把它转过来，或者按顺序数：先数下面，再数上面，最后数中间连接的部分。',
        en: 'A solid also has a back and a bottom. Turn it, or count in order: first the bottom, then the top, then what joins them.'
      }
    },
    {
      claim: { de: '„E − K + F = 2 gilt für jeden Körper.“', zh: '“顶点数 − 棱数 + 面数 = 2 对任何立体都成立。”', en: '"V − E + F = 2 holds for every solid."' },
      fix: {
        de: 'Die Formel ist nicht für Körper mit gekrümmten Flächen gemacht. Der Zylinder hat 0 Ecken, 2 Kanten und 3 Flächen: 0 − 2 + 3 = 1.',
        zh: '这个公式不适用于有曲面的立体。圆柱有 0 个顶点、2 条棱、3 个面：0 − 2 + 3 = 1。',
        en: 'The formula is not made for solids with curved surfaces. The cylinder has 0 vertices, 2 edges and 3 faces: 0 − 2 + 3 = 1.'
      }
    }
  ],
  life: {
    de: `Viele Pakete sind Quader. Ein Spielwürfel ist ein Würfel, oft mit abgerundeten Ecken. Konservendosen sehen fast wie Zylinder aus, Tennisbälle fast wie Kugeln. Manche Zelte haben die Form eines Dreiecksprismas, das auf einem Rechteck liegt.

In der nächsten Lektion geht es um „Würfelnetze“: Welche flachen Figuren aus 6 Quadraten lassen sich zu einem Würfel falten?`,
    zh: `很多包裹是长方体。玩游戏用的骰子是正方体，角常常是磨圆的。罐头盒的形状差不多是圆柱，网球差不多是球。有些帐篷的形状像三棱柱，以一个长方形的面着地。

下一课是“正方体的展开图”：哪些由 6 个正方形组成的平面图形能折成正方体？`,
    en: `Many parcels are cuboids. A playing die is a cube, often with rounded corners. Food tins look almost like cylinders, tennis balls almost like spheres. Some tents have the shape of a triangular prism lying on a rectangle.

The next lesson is "Nets of a cube": which flat shapes made of 6 squares can be folded into a cube?`
  },
  quiz: [
    {
      q: { de: 'Wie viele Kanten treffen sich an jeder Ecke eines Würfels?', zh: '正方体的每个顶点处有几条棱相交？', en: 'How many edges meet at each vertex of a cube?' },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '2', zh: '2', en: '2' }],
      answer: 0,
      explain: { de: 'An einer Ecke laufen zwei Kanten am Boden oder Deckel zusammen und eine senkrechte.', zh: '每个顶点处有底面（或顶面）的两条棱和一条竖直的棱。', en: 'At a vertex two edges of the bottom or top meet, plus one upright edge.' }
    },
    {
      q: { de: 'Du baust das Kantengerüst eines Würfels aus Stäbchen und Knetkugeln. In jeder Ecke sitzt eine Kugel, jede Kante ist ein Stäbchen. Was brauchst du?', zh: '你用小棒和橡皮泥球搭一个正方体框架：每个顶点放一个球，每条棱用一根小棒。需要多少材料？', en: 'You build the frame of a cube from sticks and clay balls: one ball at each vertex, one stick for each edge. What do you need?' },
      options: [
        { de: '8 Kugeln und 12 Stäbchen', zh: '8 个球和 12 根小棒', en: '8 balls and 12 sticks' },
        { de: '12 Kugeln und 8 Stäbchen', zh: '12 个球和 8 根小棒', en: '12 balls and 8 sticks' },
        { de: '8 Kugeln und 24 Stäbchen', zh: '8 个球和 24 根小棒', en: '8 balls and 24 sticks' }
      ],
      answer: 0,
      explain: { de: 'Ein Würfel hat 8 Ecken und 12 Kanten.', zh: '正方体有 8 个顶点和 12 条棱。', en: 'A cube has 8 vertices and 12 edges.' }
    },
    {
      q: { de: 'Ein Körper aus flachen Vielecken ohne Löcher hat 7 Ecken und 12 Kanten. Wie viele Flächen hat er?', zh: '一个由平面多边形围成、没有洞的立体有 7 个顶点和 12 条棱。它有几个面？', en: 'A solid made of flat polygons without holes has 7 vertices and 12 edges. How many faces does it have?' },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '5', zh: '5', en: '5' }, { de: '19', zh: '19', en: '19' }],
      answer: 0,
      explain: { de: '7 − 12 + F = 2. Weil 7 − 12 um 5 unter 0 liegt, muss F = 7 sein. So ein Körper ist die Pyramide mit sechseckiger Grundfläche.', zh: '7 − 12 + 面数 = 2。7 − 12 比 0 少 5，所以面数是 7。底面是六边形的棱锥就是这样的立体。', en: '7 − 12 + F = 2. Since 7 − 12 is 5 below 0, F must be 7. A pyramid with a hexagonal base is such a solid.' }
    }
  ],
  ledger: [
    { v: 24, calc: () => 6 * 4, note: 'sides/corners of 6 squares' },
    { v: 12, calc: () => 6 * 4 / 2, note: 'cube edges' },
    { v: 8, calc: () => 6 * 4 / 3, note: 'cube vertices' },
    { v: 9, calc: () => 8 + 1, note: 'vertices with roof; also faces 6 - 1 + 4' },
    { v: 16, calc: () => 12 + 4, note: 'edges with roof' },
    { v: 1, calc: () => 0 - 2 + 3, note: 'cylinder V-E+F' },
    { v: 7, calc: () => 2 - 7 + 12, note: 'quiz 3 faces' }
  ]
});
