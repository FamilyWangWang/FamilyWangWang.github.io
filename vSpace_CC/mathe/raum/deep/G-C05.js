/* G-C05 · Wissen: Würfelschnitte / 正方体的截面 / Cross-sections of a cube */
Lab.deep({
  id: 'G-C05',
  lead: {
    de: 'Schneidet eine [[ebene]] einen [[wuerfel_k|Würfel]], entsteht ein Vieleck. Jede seiner Seiten liegt in einer anderen Würfelfläche. Deshalb hat es höchstens **6 Ecken**, und Seiten in gegenüberliegenden Flächen sind **parallel**.',
    zh: '用一个[[ebene]]去截[[wuerfel_k]]，得到一个多边形。它的每条边落在正方体的不同的面上。所以它最多有 **6 个顶点**，落在相对两面上的边互相**平行**。',
    en: 'When a [[ebene]] cuts a [[wuerfel_k]], you get a polygon. Each of its sides lies in a different face of the cube. So it has at most **6 corners**, and sides in opposite faces are **parallel**.'
  },
  seen: {
    de: `Im Labor stand ein durchsichtiger Würfel mit einer Schnittebene. Die Schnittfläche war orange. Unten zeigte ein zweites Bild ihre Form von vorn. Sein Maßstab ist nicht immer derselbe: Große Figuren werden so weit verkleinert, dass sie ins Feld passen. Größen vergleichst du deshalb besser im 3D-Bild.

**Parallel zu einer Fläche:** Du konntest die Ebene verschieben. Die Schnittfläche blieb immer ein Quadrat.

**Senkrecht zur [[raumdiagonale|Raumdiagonale]]:** Du hast zuerst die Form in der Mitte geschätzt. Dann hast du den Regler **Lage der Schnittebene** von einer Ecke zur gegenüberliegenden geschoben. Nahe der Ecke entstand ein kleines gleichseitiges Dreieck, das wuchs. Kurz darauf wurden seine Ecken abgeschnitten, und bei der Lage 0 % lag ein regelmäßiges Sechseck im Würfel.

<table><tr><th>Lage der Schnittebene</th><th>Schnittfläche</th><th>Ecken</th></tr><tr><td>−90 %</td><td>gleichseitiges Dreieck</td><td>3</td></tr><tr><td>−34 %</td><td>gleichseitiges Dreieck (fast am größten)</td><td>3</td></tr><tr><td>−32 %</td><td>Sechseck</td><td>6</td></tr><tr><td>0 %</td><td>regelmäßiges Sechseck</td><td>6</td></tr><tr><td>+90 %</td><td>gleichseitiges Dreieck</td><td>3</td></tr></table>

**Frei kippen:** Jetzt hattest du auch die Regler **Neigung** und **Drehung**. Du solltest ein Fünfeck und ein Trapez finden. Bei Neigung 40° und Drehung 25° zeigt zum Beispiel die Lage −20 % ein Fünfeck, die Lage 0 % ein Sechseck und die Lage +40 % ein Trapez.`,
    zh: `实验室里有一个透明的正方体和一个截面所在的平面。截面是橙色的。下面的第二幅图从正面显示它的形状。这幅图的比例并不总是相同：较大的图形会缩小到能放进画框。所以比较大小时，最好看三维图。

**平行于一个面：** 你可以移动平面。截面始终是正方形。

**垂直于[[raumdiagonale]]：** 你先猜了中间位置的形状。然后把滑块**截面的位置**从一个顶点推向相对的顶点。靠近顶点时出现一个小的等边三角形，它不断变大。随后它的三个角被切掉，位置为 0 % 时，正方体里是一个正六边形。

<table><tr><th>截面的位置</th><th>截面</th><th>顶点数</th></tr><tr><td>−90 %</td><td>等边三角形</td><td>3</td></tr><tr><td>−34 %</td><td>等边三角形（接近最大）</td><td>3</td></tr><tr><td>−32 %</td><td>六边形</td><td>6</td></tr><tr><td>0 %</td><td>正六边形</td><td>6</td></tr><tr><td>+90 %</td><td>等边三角形</td><td>3</td></tr></table>

**自由倾斜：** 这时还多了**倾斜角**和**转角**两个滑块。任务是找出一个五边形和一个梯形。例如倾斜角 40°、转角 25° 时，位置 −20 % 是五边形，0 % 是六边形，+40 % 是梯形。`,
    en: `In the lab there was a see-through cube with a cutting plane. The cross-section was orange. A second picture below showed its shape from the front. Its scale is not always the same: large figures are shrunk until they fit into the box. So it is better to compare sizes in the 3D picture.

**Parallel to a face:** you could move the plane. The cross-section always stayed a square.

**Perpendicular to the [[raumdiagonale]]:** first you guessed the shape in the middle. Then you pushed the slider **Position of the cutting plane** from one corner to the opposite one. Near the corner a small equilateral triangle appeared and grew. A little later its corners were cut off, and at position 0 % there was a regular hexagon in the cube.

<table><tr><th>position of the plane</th><th>cross-section</th><th>corners</th></tr><tr><td>−90 %</td><td>equilateral triangle</td><td>3</td></tr><tr><td>−34 %</td><td>equilateral triangle (almost the largest)</td><td>3</td></tr><tr><td>−32 %</td><td>hexagon</td><td>6</td></tr><tr><td>0 %</td><td>regular hexagon</td><td>6</td></tr><tr><td>+90 %</td><td>equilateral triangle</td><td>3</td></tr></table>

**Tilt freely:** now you also had the sliders **Tilt** and **Turn**. Your task was to find a pentagon and a trapezium. With tilt 40° and turn 25°, for example, position −20 % gives a pentagon, position 0 % a hexagon and position +40 % a trapezium.`
  },
  why: {
    de: `**Höchstens sechs Ecken.** Eine Ebene und eine Würfelfläche, die nicht in dieser Ebene liegt, haben höchstens eine Strecke gemeinsam. Jede Seite der Schnittfläche ist eine solche Strecke. Der Würfel hat 6 Flächen, also gibt es höchstens 6 Seiten und damit höchstens 6 Ecken.

**Parallele Seiten.** Die 6 Flächen bilden 3 Paare gegenüberliegender, paralleler Flächen. Liegen zwei Schnittseiten in einem solchen Paar, dann liegen beide in der Schnittebene. Sie können sich aber nie treffen, weil sich ihre Würfelflächen nicht treffen. Zwei Geraden in einer Ebene, die sich nicht treffen, sind parallel.

Jetzt kannst du zählen. Ein Viereck braucht 4 der 6 Flächen. Aus 3 Paaren kann man nicht 4 Flächen wählen, ohne ein Paar vollständig zu nehmen. Also hat es mindestens ein Paar paralleler Seiten. Ein Fünfeck braucht 5 Flächen und enthält damit 2 Paare, ein Sechseck alle 3.

**Das Dreieck.** Steht die Ebene senkrecht zur Raumdiagonale, sieht sie von der Anfangsecke aus in alle drei Richtungen gleich aus: Dreht man den Würfel um die Diagonale um 120°, passt er wieder auf sich, und die Ebene auch. Sie schneidet die drei Kanten an der Ecke deshalb im gleichen Abstand t. Jede Dreiecksseite ist dann die längste Seite eines rechtwinkligen Dreiecks mit zwei Seiten t. Alle drei sind gleich lang. Das geht bis t = a, der Kantenlänge. Danach ragt das Dreieck über die Flächen hinaus, und der Würfel schneidet die Spitzen ab.

**Das regelmäßige Sechseck.** Nenne die Enden der Diagonale P und Q und die Mitte M. Sechs der zwölf Kanten berühren weder P noch Q. Die Mitte jeder solchen Kante ist von P und von Q gleich weit entfernt: Beide Abstände sind die längste Seite eines rechtwinkligen Dreiecks in einer Würfelfläche mit den Seiten a und a / 2. Die Mitte liegt also in der Ebene durch M senkrecht zur Diagonale. Die sechs Kantenmitten sind die Ecken des Schnitts. Zwei benachbarte liegen auf derselben Würfelfläche, ihr Abstand ist a · √2 / 2. Genauso weit ist jede Kantenmitte von M entfernt: Von M geht man a / 2 zur Mitte einer Würfelfläche und dann rechtwinklig dazu a / 2 zur Kantenmitte. Das Sechseck besteht also aus sechs gleichseitigen Dreiecken: alle Seiten gleich lang, alle Winkel 120°.`,
    zh: `**最多六个顶点。** 一个平面与一个不在该平面内的正方体表面，最多只有一条公共线段。截面的每条边就是这样一条线段。正方体有 6 个面，所以最多有 6 条边，也就最多 6 个顶点。

**平行的边。** 6 个面组成 3 对相对的、互相平行的面。如果截面的两条边落在这样一对面上，它们都在截面所在的平面内，却永远不会相交，因为它们所在的两个面不相交。同一平面内不相交的两条直线互相平行。

现在可以数一数了。四边形要用掉 6 个面中的 4 个。从 3 对面里选 4 个，不可能不把某一对完整选上。所以它至少有一组对边平行。五边形用 5 个面，因而包含 2 对；六边形则包含全部 3 对。

**三角形。** 当平面垂直于体对角线时，从起始顶点看，三个方向的情况完全一样：把正方体绕这条对角线旋转 120°，它与自身重合，平面也是如此。所以平面在该顶点处的三条棱上截得相同的长度 t。三角形的每条边都是两直角边为 t 的直角三角形的斜边，三条边一样长。这一直持续到 t = a（棱长）。之后三角形伸出了表面之外，三个角就被正方体切掉了。

**正六边形。** 把对角线的两端记作 P 和 Q，中点记作 M。十二条棱中有六条既不过 P 也不过 Q。这样每条棱的中点到 P 和到 Q 的距离相等：两段距离都是某个面内直角边为 a 和 a / 2 的直角三角形的斜边。因此该中点在过 M 且垂直于对角线的平面内。这六个棱中点就是截面的顶点。相邻的两个中点在同一个面上，距离是 a · √2 / 2。每个棱中点到 M 的距离也正好是这么多：从 M 走 a / 2 到一个面的中心，再沿垂直方向走 a / 2 就到棱中点。所以这个六边形由六个等边三角形拼成：所有边相等，所有内角都是 120°。`,
    en: `**At most six corners.** A plane and a face of the cube that does not lie in that plane have at most one segment in common. Each side of the cross-section is such a segment. The cube has 6 faces, so there are at most 6 sides and therefore at most 6 corners.

**Parallel sides.** The 6 faces form 3 pairs of opposite, parallel faces. If two sides of the section lie in such a pair, both lie in the cutting plane. Yet they can never meet, because their faces do not meet. Two lines in one plane that do not meet are parallel.

Now you can count. A quadrilateral needs 4 of the 6 faces. You cannot choose 4 faces from 3 pairs without taking one pair completely. So it has at least one pair of parallel sides. A pentagon needs 5 faces and so contains 2 pairs, a hexagon all 3.

**The triangle.** When the plane is perpendicular to the space diagonal, it looks the same in all three directions from the starting corner: turn the cube by 120° about the diagonal and it fits onto itself, and so does the plane. So it cuts the three edges at that corner at the same distance t. Each side of the triangle is then the longest side of a right-angled triangle with two sides t. All three are equally long. This goes on up to t = a, the edge length. After that the triangle would stick out beyond the faces, and the cube cuts off its tips.

**The regular hexagon.** Call the ends of the diagonal P and Q and its midpoint M. Six of the twelve edges touch neither P nor Q. The midpoint of each such edge is equally far from P and from Q: both distances are the longest side of a right-angled triangle in a face with sides a and a / 2. So the midpoint lies in the plane through M perpendicular to the diagonal. These six edge midpoints are the corners of the section. Two neighbouring ones lie on the same face, and their distance is a · √2 / 2. Every edge midpoint is exactly this far from M too: from M you go a / 2 to the centre of a face and then, at a right angle, a / 2 to the edge midpoint. So the hexagon is made of six equilateral triangles: all sides equal, all angles 120°.`
  },
  formula: {
    intro: {
      de: 'Für die beiden besonderen Schnitte senkrecht zur Raumdiagonale liefert der [[satz_des_pythagoras|Satz des Pythagoras]] die Seitenlängen:',
      zh: '对垂直于体对角线的两种特殊截面，用[[satz_des_pythagoras]]可以算出边长：',
      en: 'For the two special sections perpendicular to the space diagonal, [[satz_des_pythagoras]] gives the side lengths:'
    },
    eq: 's₃ = t · √2    s₆ = a · √2 / 2',
    read: {
      de: 's drei ist t mal Wurzel zwei. s sechs ist a mal Wurzel zwei durch zwei.',
      zh: 's₃ 等于 t 乘以根号二。s₆ 等于 a 乘以根号二再除以二。',
      en: 's three equals t times root two. s six equals a times root two divided by two.'
    },
    symbols: [
      ['s₃', { de: 'Seite des gleichseitigen Dreiecks (cm)', zh: '等边三角形的边长（cm）', en: 'side of the equilateral triangle (cm)' }],
      ['t', { de: 'Abstand der Schnittpunkte von der Ecke, entlang der Kanten, t ≤ a (cm)', zh: '沿棱量，交点到顶点的距离，t ≤ a（cm）', en: 'distance of the cut points from the corner along the edges, t ≤ a (cm)' }],
      ['s₆', { de: 'Seite des regelmäßigen Sechsecks (cm)', zh: '正六边形的边长（cm）', en: 'side of the regular hexagon (cm)' }],
      ['a', { de: 'Kantenlänge des Würfels (cm)', zh: '正方体的棱长（cm）', en: 'edge length of the cube (cm)' }]
    ],
    example: {
      de: `Würfel mit a = 10 cm.

**Größtes Dreieck** (t = a): s₃ = 10 cm · √2 ≈ 14,1 cm. Jede Seite ist eine [[flaechendiagonale|Flächendiagonale]].

**Sechseck in der Mitte:** s₆ = 10 cm · √2 / 2 ≈ 7,1 cm, also genau halb so lang.`,
      zh: `棱长 a = 10 cm 的正方体。

**最大的三角形**（t = a）：s₃ = 10 cm · √2 ≈ 14.1 cm。每条边都是一条[[flaechendiagonale]]。

**中间的六边形：** s₆ = 10 cm · √2 / 2 ≈ 7.1 cm，正好是前者的一半。`,
      en: `A cube with a = 10 cm.

**Largest triangle** (t = a): s₃ = 10 cm · √2 ≈ 14.1 cm. Each side is a [[flaechendiagonale]].

**Hexagon in the middle:** s₆ = 10 cm · √2 / 2 ≈ 7.1 cm, exactly half as long.`
    },
    deeper: {
      de: 'Ist das Sechseck größer als eine Würfelfläche? Es besteht aus sechs gleichseitigen Dreiecken mit der Seite s. Jedes hat den Inhalt √3 / 4 · s². Mit s² = 50 cm² ergibt das zusammen 6 · √3 / 4 · 50 cm² ≈ 129,9 cm². Eine Würfelfläche hat nur 100 cm².',
      zh: '这个六边形比正方体的一个面大吗？它由六个边长为 s 的等边三角形组成，每个面积是 √3 / 4 · s²。代入 s² = 50 cm²，总面积为 6 · √3 / 4 · 50 cm² ≈ 129.9 cm²。而正方体的一个面只有 100 cm²。',
      en: 'Is the hexagon larger than a face of the cube? It consists of six equilateral triangles with side s. Each has area √3 / 4 · s². With s² = 50 cm² this gives 6 · √3 / 4 · 50 cm² ≈ 129.9 cm² in total. A face of the cube has only 100 cm².'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Schnitt durch die Mitte des Würfels ist immer ein Quadrat.“', zh: '“经过正方体中心的截面一定是正方形。”', en: '"A cut through the centre of the cube is always a square."' },
      fix: {
        de: 'Das hängt von der Richtung ab. Durch die Mitte und parallel zu einer Fläche ist es ein Quadrat. Senkrecht zur Raumdiagonale ist es ein regelmäßiges Sechseck.',
        zh: '这取决于方向。过中心且平行于一个面，是正方形；过中心且垂直于体对角线，是正六边形。',
        en: 'It depends on the direction. Through the centre and parallel to a face it is a square. Perpendicular to the space diagonal it is a regular hexagon.'
      }
    },
    {
      claim: { de: '„Wenn man schräg genug schneidet, gibt es auch ein Siebeneck oder Achteck.“', zh: '“只要切得够斜，也能得到七边形或八边形。”', en: '"If you cut at enough of a slant, you can also get a heptagon or an octagon."' },
      fix: {
        de: 'Jede Seite braucht ihre eigene Würfelfläche, und davon gibt es nur 6. Die 8 Ecken des Würfels ändern daran nichts.',
        zh: '每条边都要占一个自己的面，而面只有 6 个。正方体有 8 个顶点也改变不了这一点。',
        en: 'Each side needs its own face of the cube, and there are only 6. The 8 corners of the cube do not change this.'
      }
    },
    {
      claim: { de: '„Es gibt auch ein regelmäßiges Fünfeck als Würfelschnitt.“', zh: '“正方体也能截出正五边形。”', en: '"A cube can also be cut in a regular pentagon."' },
      fix: {
        de: 'Ein Fünfeck als Schnitt hat immer zwei Paare paralleler Seiten. Ein regelmäßiges Fünfeck hat überhaupt keine parallelen Seiten. Also geht es nicht.',
        zh: '截出的五边形总有两组平行的边，而正五边形没有任何平行的边。所以不可能。',
        en: 'A pentagonal section always has two pairs of parallel sides. A regular pentagon has no parallel sides at all. So it is impossible.'
      }
    },
    {
      claim: { de: '„Jedes Sechseck als Würfelschnitt ist regelmäßig.“', zh: '“正方体截出的六边形都是正六边形。”', en: '"Every hexagonal section of a cube is regular."' },
      fix: {
        de: 'Schon bei der Lage −32 % ist es ein Sechseck, aber seine Seiten sind abwechselnd lang und kurz. Regelmäßig wird es in dieser Richtung nur in der Mitte.',
        zh: '位置 −32 % 时已经是六边形，但它的边一长一短交替出现。沿这个方向，只有在正中间才是正六边形。',
        en: 'At position −32 % it is already a hexagon, but its sides are alternately long and short. In this direction it is regular only in the middle.'
      }
    }
  ],
  life: {
    de: `**Käse und Brot:** Wer einen Käsewürfel schräg anschneidet, sieht Dreiecke, Vierecke oder sogar ein Sechseck.

**Bauzeichnungen:** Ein Grundriss ist ein waagerechter Schnitt durch ein Haus. Er zeigt Wände, Türen und Fenster so, wie man sie von außen nie sieht.

**Medizin:** Ein Computertomograf liefert Schnittbilder des Körpers. Viele Schnitte hintereinander ergeben zusammen ein räumliches Bild.

**3D-Druck:** Ein Programm zerlegt das Modell in viele waagerechte Schnitte, und der Drucker baut sie Schicht für Schicht auf.

In der nächsten Lektion **Strahlensätze: Schatten unter der Laterne** geht es um Streckenlängen, wenn parallele Geraden zwei Strahlen schneiden. Mit dem [[strahlensatz|Strahlensatz]] berechnet man, wie lang ein Schatten wird.`,
    zh: `**奶酪和面包：** 把一块方形奶酪斜着切，可以看到三角形、四边形，甚至六边形。

**建筑图纸：** 平面图就是房子的一个水平截面。它显示的墙、门和窗，从外面是看不到的。

**医学：** CT（计算机断层扫描）给出人体的截面图像。把许多层截面叠起来，就得到立体图像。

**3D 打印：** 软件把模型分成许多水平的薄层，打印机一层一层地把它堆出来。

下一课**截线定理：路灯下的影子**研究两条射线被平行线所截时各线段的长度。用[[strahlensatz]]可以算出影子有多长。`,
    en: `**Cheese and bread:** if you cut a cube of cheese at a slant, you see triangles, quadrilaterals or even a hexagon.

**Building plans:** a floor plan is a horizontal section through a house. It shows walls, doors and windows as you never see them from outside.

**Medicine:** a CT scanner delivers cross-sectional images of the body. Many sections one behind the other together give a three-dimensional picture.

**3D printing:** a program slices the model into many horizontal sections, and the printer builds them up layer by layer.

The next lesson, **Intercept theorems: shadows under a street lamp**, is about the lengths you get when parallel lines cross two rays. With the [[strahlensatz]] you work out how long a shadow gets.`
  },
  quiz: [
    {
      q: { de: 'Ein Würfel hat die Kantenlänge 10 cm. Eine Ebene schneidet die drei Kanten an einer Ecke jeweils 4 cm von dieser Ecke entfernt. Wie lang ist eine Seite der Schnittfläche?', zh: '正方体棱长 10 cm。一个平面在同一顶点的三条棱上，都在距该顶点 4 cm 处截过。截面的一条边有多长？', en: 'A cube has edge 10 cm. A plane cuts the three edges at one corner, each 4 cm from that corner. How long is a side of the cross-section?' },
      options: [
        { de: 'etwa 5,7 cm', zh: '约 5.7 cm', en: 'about 5.7 cm' },
        { de: '4 cm', zh: '4 cm', en: '4 cm' },
        { de: '8 cm', zh: '8 cm', en: '8 cm' }
      ],
      answer: 0,
      explain: { de: 'Die Seite liegt in einem rechtwinkligen Dreieck mit zwei Seiten von 4 cm: √(4² + 4²) cm = 4 · √2 cm ≈ 5,7 cm.', zh: '这条边是两直角边都为 4 cm 的直角三角形的斜边：√(4² + 4²) cm = 4 · √2 cm ≈ 5.7 cm。', en: 'The side belongs to a right-angled triangle with two sides of 4 cm: √(4² + 4²) cm = 4 · √2 cm ≈ 5.7 cm.' }
    },
    {
      q: { de: 'Eine Schnittfläche eines Würfels ist ein Fünfeck. Wie viele Paare paralleler Seiten hat es?', zh: '正方体的一个截面是五边形。它有几组平行的边？', en: 'A cross-section of a cube is a pentagon. How many pairs of parallel sides does it have?' },
      options: [
        { de: 'zwei', zh: '两组', en: 'two' },
        { de: 'eines', zh: '一组', en: 'one' },
        { de: 'keines', zh: '没有', en: 'none' }
      ],
      answer: 0,
      explain: { de: 'Die fünf Seiten liegen in fünf Flächen. Darunter sind zwei vollständige Paare gegenüberliegender Flächen. Die fünfte Seite hat keinen parallelen Partner.', zh: '五条边落在五个面上，其中有两对完整的相对面。第五条边没有与之平行的边。', en: 'The five sides lie in five faces. Among these are two complete pairs of opposite faces. The fifth side has no parallel partner.' }
    },
    {
      q: { de: 'Ein Würfel hat die Kantenlänge 6 cm. Wie lang ist eine Seite des regelmäßigen Sechsecks, das durch sechs Kantenmitten geht?', zh: '正方体棱长 6 cm。经过六个棱中点的正六边形，边长是多少？', en: 'A cube has edge 6 cm. How long is a side of the regular hexagon through six edge midpoints?' },
      options: [
        { de: 'etwa 4,2 cm', zh: '约 4.2 cm', en: 'about 4.2 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: 'etwa 8,5 cm', zh: '约 8.5 cm', en: 'about 8.5 cm' }
      ],
      answer: 0,
      explain: { de: 'Zwei benachbarte Kantenmitten bilden mit einer Würfelecke ein rechtwinkliges Dreieck mit zwei Seiten von 3 cm: 3 · √2 cm ≈ 4,2 cm.', zh: '相邻的两个棱中点与一个顶点构成直角边都为 3 cm 的直角三角形：3 · √2 cm ≈ 4.2 cm。', en: 'Two neighbouring edge midpoints form with a corner of the cube a right-angled triangle with two sides of 3 cm: 3 · √2 cm ≈ 4.2 cm.' }
    }
  ],
  ledger: [
    { v: 14.1, calc: () => 10 * Math.SQRT2, note: 'largest triangle side, a = 10' },
    { v: 7.1, calc: () => 10 * Math.SQRT2 / 2, note: 'hexagon side, a = 10' },
    { v: 50, calc: () => (10 * Math.SQRT2 / 2) ** 2, note: 's squared' },
    { v: 129.9, calc: () => 6 * Math.sqrt(3) / 4 * 50, note: 'hexagon area' },
    { v: 100, calc: () => 10 * 10, note: 'face area' },
    { v: 120, calc: () => 180 - 360 / 6, note: 'interior angle' },
    { v: 5.7, calc: () => 4 * Math.SQRT2, note: 'quiz 1' },
    { v: 4.2, calc: () => 3 * Math.SQRT2, note: 'quiz 3' },
    { v: 8.5, calc: () => 6 * Math.SQRT2, note: 'quiz 3 wrong option' }
  ]
});
