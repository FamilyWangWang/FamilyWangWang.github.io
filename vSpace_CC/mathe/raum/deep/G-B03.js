/* G-B03 · Wissen: Symmetrieebenen von Körpern / 立体的对称面 / Planes of symmetry of solids */
Lab.deep({
  id: 'G-B03',
  lead: {
    de: 'Eine [[symmetrieebene]] wirkt wie ein Spiegel mitten durch den [[koerper|Körper]]: Die eine Hälfte ist das Spiegelbild der anderen. Beim Quader gilt: Je mehr seiner drei Kantenlängen gleich sind, desto mehr solche Ebenen gibt es.',
    zh: '[[symmetrieebene]]就像一面穿过[[koerper]]中间的镜子：一半是另一半的镜像。对长方体来说，长、宽、高这三个长度里相等的越多，这样的平面就越多。',
    en: 'A [[symmetrieebene]] works like a mirror right through a [[koerper|solid]]: one half is the mirror image of the other. For a cuboid: the more of its three edge lengths are equal, the more such planes there are.'
  },
  seen: {
    de: `Im Labor waren die Kanten des Körpers **blau**, die Ebene **grün** und das Spiegelbild des Körpers **orange**. Passte das orange Bild genau auf das blaue, war es eine Symmetrieebene. Lag etwas Oranges daneben, war es keine.

Zuerst hast du am [[wuerfel_k|Würfel]] alle neun Ebenen geprüft: Jede passte. Bei der quadratischen Säule (doppelt so hoch wie breit) waren es nur die Ebenen 1 bis 5. Danach kamen der [[quader]] mit drei verschiedenen Kantenlängen und die quadratische [[pyramide]].

<table><tr><th>Körper</th><th>Passende Ebenen (Nr.)</th><th>Anzahl</th></tr><tr><td>Würfel</td><td>1 bis 9</td><td>9</td></tr><tr><td>quadratische Säule</td><td>1 bis 5</td><td>5</td></tr><tr><td>Quader</td><td>1, 2, 3</td><td>3</td></tr><tr><td>quadratische Pyramide</td><td>1, 3, 4, 5</td><td>4</td></tr></table>

Die Ebenen 1 bis 3 liegen parallel zu den Flächen des Würfels, die Ebenen 4 bis 9 liegen schräg dazu (diagonal).`,
    zh: `实验里立体的棱是**蓝色**的，平面是**绿色**的，立体的镜像是**橙色**的。如果橙色图形正好盖在蓝色图形上，这个平面就是对称面；如果有橙色线条露在外面，它就不是。

你先在[[wuerfel_k]]上检查了全部九个平面：每一个都重合。在正四棱柱（高是宽的两倍）上，只有平面 1 到 5 重合。接着是三条棱长都不同的[[quader]]和正四[[pyramide]]。

<table><tr><th>立体</th><th>重合的平面（编号）</th><th>个数</th></tr><tr><td>正方体</td><td>1 到 9</td><td>9</td></tr><tr><td>正四棱柱</td><td>1 到 5</td><td>5</td></tr><tr><td>长方体</td><td>1、2、3</td><td>3</td></tr><tr><td>正四棱锥</td><td>1、3、4、5</td><td>4</td></tr></table>

平面 1 到 3 平行于正方体的面，平面 4 到 9 则是斜的（对角方向）。`,
    en: `In the lab the edges of the solid were **blue**, the plane **green** and the mirror image of the solid **orange**. If the orange picture lay exactly on the blue one, it was a plane of symmetry. If some orange stuck out, it was not.

First you checked all nine planes on the [[wuerfel_k|cube]]: every one fitted. On the square prism (twice as tall as wide) only planes 1 to 5 did. Then came the [[quader]] with three different edge lengths and the square [[pyramide]].

<table><tr><th>Solid</th><th>Planes that fit (no.)</th><th>Count</th></tr><tr><td>cube</td><td>1 to 9</td><td>9</td></tr><tr><td>square prism</td><td>1 to 5</td><td>5</td></tr><tr><td>cuboid</td><td>1, 2, 3</td><td>3</td></tr><tr><td>square pyramid</td><td>1, 3, 4, 5</td><td>4</td></tr></table>

Planes 1 to 3 are parallel to the faces of the cube, planes 4 to 9 are slanted (diagonal).`
  },
  why: {
    de: `**Spiegeln heißt:** Von jedem Punkt gehst du senkrecht zur Ebene und auf der anderen Seite genauso weit weiter. Dort liegt sein Spiegelpunkt. Wie bei einem Spiegel im Bad: Was 30 cm davor steht, erscheint 30 cm dahinter. Bei unseren Körpern genügt es, die [[ecke|Ecken]] zu prüfen: Landet jede Ecke wieder auf einer Ecke, dann passen auch [[kante|Kanten]] und Flächen.

**Warum 3, 5 und 9?** Stell dir den Quader vor. Die drei Ebenen parallel zu den Flächen halbieren jeweils die Kanten einer Richtung. Sie passen immer, egal wie lang die Kanten sind.

Eine diagonale Ebene vertauscht dagegen zwei Kantenrichtungen, zum Beispiel Länge und Breite. Das kann nur gut gehen, wenn beide **gleich lang** sind. Jedes solche Paar bringt zwei diagonale Ebenen dazu:

<ul><li>Quader: kein gleiches Paar, also 3 Ebenen.</li><li>Quadratische Säule: ein gleiches Paar (Länge und Breite), also 3 + 2 = 5.</li><li>Würfel: drei gleiche Paare, also 3 + 6 = 9.</li></ul>

**Warum hat die Pyramide 4?** An der Spitze treffen sich vier Kanten, an jeder Ecke unten nur drei. Beim Spiegeln bleibt die Zahl der Kanten an einer Ecke gleich. Deshalb muss die Spitze auf sich selbst landen: Die Ebene geht durch die Spitze. Außerdem muss das Quadrat unten auf sich selbst passen. Ein Quadrat hat genau vier Symmetrieachsen: zwei durch die Seitenmitten und zwei durch die Ecken. Jede dieser Achsen ergibt zusammen mit der Spitze eine Symmetrieebene.`,
    zh: `**作镜像就是：** 从每个点出发，垂直走到平面，再在另一侧走同样远，那里就是它的对称点。就像浴室里的镜子：镜前 30 cm 的东西，看起来在镜后 30 cm。对我们这几个立体，只要检查[[ecke]]就够了：如果每个顶点都落到某个顶点上，[[kante]]和面也就重合了。

**为什么是 3、5、9？** 想象一个长方体。平行于面的三个平面各把一个方向的棱从中间平分。不管棱多长，它们总是重合。

斜的对角平面则把两个棱的方向互换，比如长和宽。只有当这两个方向**一样长**时才可能重合。每有这样一对，就多出两个对角对称面：

<ul><li>长方体：没有相等的一对，所以是 3 个。</li><li>正四棱柱：一对相等（长和宽），所以是 3 + 2 = 5 个。</li><li>正方体：三对相等，所以是 3 + 6 = 9 个。</li></ul>

**为什么四棱锥有 4 个？** 尖顶处有四条棱相交，底面的每个顶点处只有三条。作镜像时，一个顶点处的棱数不变。所以尖顶必须落回自己：对称面要经过尖顶。另外，底下的正方形也必须与自身重合。正方形恰好有四条对称轴：两条过对边中点，两条过对角顶点。每条轴和尖顶一起确定一个对称面。`,
    en: `**Mirroring means:** from each point you go at right angles to the plane and then just as far again on the other side. There lies its mirror point. It is like the bathroom mirror: what is 30 cm in front appears 30 cm behind. For our solids it is enough to check the [[ecke|vertices]]: if every vertex lands on a vertex again, the [[kante|edges]] and faces fit too.

**Why 3, 5 and 9?** Picture the cuboid. Each of the three planes parallel to the faces halves the edges that run in one direction. They always fit, however long the edges are.

A diagonal plane, however, swaps two edge directions, for example length and width. That can only work if both are **equally long**. Each such pair adds two diagonal planes:

<ul><li>Cuboid: no equal pair, so 3 planes.</li><li>Square prism: one equal pair (length and width), so 3 + 2 = 5.</li><li>Cube: three equal pairs, so 3 + 6 = 9.</li></ul>

**Why does the pyramid have 4?** Four edges meet at the apex, but only three at each corner of the base. Mirroring keeps the number of edges at a vertex. So the apex must land on itself: the plane passes through the apex. The square at the bottom must also fit onto itself. A square has exactly four lines of symmetry: two through the midpoints of the sides and two through the corners. Each of these lines, together with the apex, gives one plane of symmetry.`
  },
  mistakes: [
    {
      claim: { de: '„Wenn eine Ebene den Körper in zwei gleiche Hälften teilt, ist sie eine Symmetrieebene.“', zh: '“只要平面把立体分成两个一样的部分，它就是对称面。”', en: '"If a plane splits a solid into two equal halves, it is a plane of symmetry."' },
      fix: {
        de: 'Gleich große und sogar deckungsgleiche Hälften reichen nicht: Sie müssen **Spiegelbilder** an dieser Ebene sein. Falte ein längliches Blatt entlang der Diagonale: Die zwei Dreiecke sind deckungsgleich, liegen aber nicht aufeinander. Genauso ist es bei einem Quader mit drei verschiedenen Kantenlängen, wenn du ihn schräg durch zwei gegenüberliegende Kanten teilst.',
        zh: '两部分一样大，甚至全等，还不够：它们必须关于这个平面互为**镜像**。把一张长方形的纸沿对角线对折：两个三角形全等，却不能重合。把三条棱长都不同的长方体沿两条相对的棱斜着切开，情况也一样。',
        en: 'Halves of equal size, even congruent ones, are not enough: they must be **mirror images** in this plane. Fold an oblong sheet along its diagonal: the two triangles are congruent but do not lie on each other. It is the same when you cut a cuboid with three different edge lengths at a slant through two opposite edges.'
      }
    },
    {
      claim: { de: '„Ein Würfel hat 3 Symmetrieebenen, für jede Richtung eine.“', zh: '“正方体有 3 个对称面，每个方向一个。”', en: '"A cube has 3 planes of symmetry, one for each direction."' },
      fix: {
        de: 'Das sind nur die Ebenen parallel zu den Flächen. Dazu kommen 6 diagonale Ebenen durch gegenüberliegende Kanten. Zusammen sind es 9.',
        zh: '那只是平行于面的平面。还有 6 个穿过相对棱的对角平面。一共是 9 个。',
        en: 'Those are only the planes parallel to the faces. There are also 6 diagonal planes through opposite edges. That makes 9.'
      }
    },
    {
      claim: { de: '„Auch bei der Pyramide ist die waagrechte Ebene durch die Mitte eine Symmetrieebene.“', zh: '“四棱锥中间的水平平面也是对称面。”', en: '"In the pyramid too, the horizontal plane through the middle is a plane of symmetry."' },
      fix: {
        de: 'Unten ist ein großes Quadrat, oben nur eine Spitze. Beim Spiegeln an der waagrechten Ebene käme die Spitze nach unten. Das orange Bild steht dann kopfüber und passt nicht.',
        zh: '下面是一个大正方形，上面只是一个尖顶。关于水平平面作镜像，尖顶就会跑到下面。橙色图形倒过来了，不会重合。',
        en: 'At the bottom is a large square, at the top only a point. Mirroring in the horizontal plane would put the apex at the bottom. The orange picture is upside down and does not fit.'
      }
    }
  ],
  life: {
    de: `**Lebewesen:** Ein Schmetterling oder dein Körper von außen sind ungefähr spiegelgleich, mit einer Symmetrieebene zwischen links und rechts. Ganz genau stimmt das nie.

**Dinge:** Ein glatter Ziegelstein mit drei verschiedenen Kantenlängen hat wie jeder solche Quader 3 Symmetrieebenen.

**Basteln:** Bei einer symmetrischen Figur musst du nur eine Hälfte entwerfen, die andere ist ihr Spiegelbild.

Man kann einen Körper nicht nur spiegeln, sondern auch drehen. Darum geht es in der nächsten Lektion, „Drehsymmetrie von Körpern“.`,
    zh: `**生物：** 蝴蝶，或者从外表看你的身体，大致是左右对称的，左右之间有一个对称面。但绝不会丝毫不差。

**物品：** 一块表面平整、没有孔洞、三条棱长都不同的砖，和所有这样的长方体一样，有 3 个对称面。

**手工：** 做对称的图案时，只要设计一半，另一半就是它的镜像。

立体不仅可以作镜像，还可以旋转。这就是下一课“立体的旋转对称”要讲的内容。`,
    en: `**Living things:** a butterfly, or your body seen from outside, is roughly mirror-symmetric, with a plane of symmetry between left and right. It is never exact.

**Objects:** a smooth solid brick with three different edge lengths has 3 planes of symmetry, like every such cuboid.

**Crafts:** for a symmetrical shape you only need to design one half; the other is its mirror image.

You can not only mirror a solid but also turn it. That is the topic of the next lesson, "Rotational symmetry of solids".`
  },
  quiz: [
    {
      q: { de: 'Ein Quader ist 4 cm lang, 4 cm breit und 7 cm hoch. Wie viele Symmetrieebenen hat er?', zh: '一个长方体长 4 cm、宽 4 cm、高 7 cm。它有几个对称面？', en: 'A cuboid is 4 cm long, 4 cm wide and 7 cm high. How many planes of symmetry does it have?' },
      options: [
        { de: '5', zh: '5', en: '5' },
        { de: '3', zh: '3', en: '3' },
        { de: '9', zh: '9', en: '9' },
        { de: '4', zh: '4', en: '4' }
      ],
      answer: 0,
      explain: { de: 'Länge und Breite sind gleich, die Höhe ist anders: eine quadratische Säule. 3 Ebenen parallel zu den Flächen und 2 diagonale, zusammen 5.', zh: '长和宽相等，高不同：这是正四棱柱。3 个平行于面的平面，加 2 个对角面，共 5 个。', en: 'Length and width are equal, the height differs: a square prism. 3 planes parallel to the faces and 2 diagonal ones, 5 in total.' }
    },
    {
      q: { de: 'Ein Punkt liegt 3 cm vor einer Spiegelebene. Wie weit ist er von seinem Spiegelpunkt entfernt?', zh: '一个点在对称面前 3 cm 处。它与它的对称点相距多远？', en: 'A point is 3 cm in front of a mirror plane. How far is it from its mirror point?' },
      options: [
        { de: '6 cm', zh: '6 cm', en: '6 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '9 cm', zh: '9 cm', en: '9 cm' }
      ],
      answer: 0,
      explain: { de: 'Der Spiegelpunkt liegt 3 cm hinter der Ebene, senkrecht gegenüber: 3 cm + 3 cm = 6 cm.', zh: '对称点在平面后面 3 cm 处，正对着原来的点：3 cm + 3 cm = 6 cm。', en: 'The mirror point is 3 cm behind the plane, directly opposite: 3 cm + 3 cm = 6 cm.' }
    },
    {
      q: { de: 'Warum muss jede Symmetrieebene der quadratischen Pyramide durch die Spitze gehen?', zh: '为什么正四棱锥的每个对称面都必须经过尖顶？', en: 'Why must every plane of symmetry of the square pyramid pass through the apex?' },
      options: [
        { de: 'Nur an der Spitze treffen sich vier Kanten, also muss sie auf sich selbst gespiegelt werden.', zh: '只有尖顶处有四条棱相交，所以它只能映到自己。', en: 'Four edges meet only at the apex, so it must be mirrored onto itself.' },
        { de: 'Weil die Spitze der höchste Punkt ist und jede Ebene durch den höchsten Punkt geht.', zh: '因为尖顶是最高点，而每个平面都经过最高点。', en: 'Because the apex is the highest point and every plane goes through the highest point.' },
        { de: 'Weil alle Ebenen waagrecht liegen.', zh: '因为所有平面都是水平的。', en: 'Because all the planes are horizontal.' }
      ],
      answer: 0,
      explain: { de: 'Spiegeln bildet Ecken mit drei Kanten auf Ecken mit drei Kanten ab. Die Spitze hat als einzige vier, sie bleibt an ihrem Platz. Nur Punkte auf der Ebene bleiben beim Spiegeln liegen.', zh: '作镜像时，有三条棱的顶点只能映到有三条棱的顶点。只有尖顶有四条棱，所以它原地不动。作镜像时只有平面上的点保持不动。', en: 'Mirroring sends vertices with three edges to vertices with three edges. Only the apex has four, so it stays where it is. Only points on the plane stay put when mirrored.' }
    }
  ],
  ledger: [
    { v: 9, calc: () => 3 + 2 * 3, note: 'cube: 3 parallel + 2 per equal pair (3 pairs)' },
    { v: 5, calc: () => 3 + 2 * 1, note: 'square prism: one equal pair' },
    { v: 3, calc: () => 3 + 2 * 0, note: 'cuboid: no equal pair' },
    { v: 4, calc: () => 2 + 2, note: 'square pyramid: symmetry axes of the square' },
    { v: 6, calc: () => 2 * 3, note: 'diagonal planes of the cube' },
    { v: 6, calc: () => 3 + 3, note: 'quiz 2: point to mirror point in cm' }
  ]
});
