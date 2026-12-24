/* G-D02 · Wissen: Archimedische Körper: Ecken abschneiden / 阿基米德立体 / Archimedean solids */
Lab.deep({
  id: 'G-D02',
  lead: {
    de: 'Schneidet man alle Ecken eines [[platonisch|platonischen Körpers]] gleich weit ab, entsteht eine ganze Reihe neuer Körper. Bei bestimmten Schnitttiefen sind alle Flächen regelmäßig und alle Ecken gleich: Dann hat man einen [[archimedisch|archimedischen Körper]] (oder wieder einen platonischen).',
    zh: '把[[platonisch]]的所有顶点截去同样深度，就会得到一连串新的立体。在某些特定的截取深度，所有面都是正多边形、所有顶点都相同：这时得到的就是[[archimedisch]]（或者又是一个正多面体）。',
    en: 'If you cut off all corners of a [[platonisch|Platonic solid]] equally far, you get a whole series of new solids. At certain depths of cut all faces are regular and all vertices alike: then you have an [[archimedisch|Archimedean solid]] (or a Platonic one again).'
  },
  seen: {
    de: `Du hast mit dem Regler **Ecken abschneiden** (Wert t von 0 bis 2) zuerst den Würfel bearbeitet. Bis t = 1 wird von jedem Kantenende der Anteil t : 2 der Kante abgetrennt. Ab t = 1 wandern die blauen Flächen nach außen.

Die Anzeige hat an den besonderen Stellen Folgendes gezählt:

<table><tr><th>t</th><th>Körper</th><th>Flächen</th><th>Kanten</th><th>Ecken</th></tr><tr><td>0</td><td>Würfel</td><td>6 Quadrate</td><td>12</td><td>8</td></tr><tr><td>0,59</td><td>Hexaederstumpf</td><td>8 Dreiecke, 6 Achtecke</td><td>36</td><td>24</td></tr><tr><td>1</td><td>Kuboktaeder</td><td>8 Dreiecke, 6 Quadrate</td><td>24</td><td>12</td></tr><tr><td>1,33</td><td>Oktaederstumpf</td><td>6 Quadrate, 8 Sechsecke</td><td>36</td><td>24</td></tr><tr><td>2</td><td>Oktaeder</td><td>8 Dreiecke</td><td>12</td><td>6</td></tr></table>

Beim Dodekaeder hast du den **Ikosaederstumpf** gefunden (t = 1,33): 12 Fünfecke und 20 Sechsecke, 90 Kanten, 60 Ecken. Beim Tetraeder entsteht durch regelmäßiges Abschneiden der **Tetraederstumpf** mit 4 Dreiecken und 4 Sechsecken.`,
    zh: `你用**截去顶点**滑块（t 从 0 到 2）先处理了正方体。在 t = 1 之前，从每条棱的两端各截去棱长的 t ÷ 2 那么大的一段。从 t = 1 起，蓝色的面向外移动。

在几个特殊位置，显示区数出的结果是：

<table><tr><th>t</th><th>立体</th><th>面</th><th>棱</th><th>顶点</th></tr><tr><td>0</td><td>正方体</td><td>6 个正方形</td><td>12</td><td>8</td></tr><tr><td>0.59</td><td>截角立方体</td><td>8 个三角形、6 个八边形</td><td>36</td><td>24</td></tr><tr><td>1</td><td>立方八面体</td><td>8 个三角形、6 个正方形</td><td>24</td><td>12</td></tr><tr><td>1.33</td><td>截角八面体</td><td>6 个正方形、8 个六边形</td><td>36</td><td>24</td></tr><tr><td>2</td><td>正八面体</td><td>8 个三角形</td><td>12</td><td>6</td></tr></table>

从正十二面体出发，你找到了**截角二十面体**（t = 1.33）：12 个五边形和 20 个六边形，90 条棱，60 个顶点。把正四面体的顶点均匀截去，得到**截角四面体**：4 个三角形和 4 个六边形。`,
    en: `With the slider **Cut off the corners** (value t from 0 to 2) you first worked on the cube. Up to t = 1 the fraction t ÷ 2 of the edge is cut away from each end of every edge. From t = 1 on the blue faces move outwards.

At the special positions the display counted:

<table><tr><th>t</th><th>Solid</th><th>Faces</th><th>Edges</th><th>Vertices</th></tr><tr><td>0</td><td>cube</td><td>6 squares</td><td>12</td><td>8</td></tr><tr><td>0.59</td><td>truncated cube</td><td>8 triangles, 6 octagons</td><td>36</td><td>24</td></tr><tr><td>1</td><td>cuboctahedron</td><td>8 triangles, 6 squares</td><td>24</td><td>12</td></tr><tr><td>1.33</td><td>truncated octahedron</td><td>6 squares, 8 hexagons</td><td>36</td><td>24</td></tr><tr><td>2</td><td>octahedron</td><td>8 triangles</td><td>12</td><td>6</td></tr></table>

Starting from the dodecahedron you found the **truncated icosahedron** (t = 1.33): 12 pentagons and 20 hexagons, 90 edges, 60 vertices. Cutting the corners of the tetrahedron evenly gives the **truncated tetrahedron** with 4 triangles and 4 hexagons.`
  },
  why: {
    de: `**Was entsteht beim Schnitt?** An jeder Würfelecke treffen 3 Kanten zusammen. Der ebene Schnitt trifft alle drei im gleichen Abstand von der Ecke, also entsteht ein gleichseitiges Dreieck. Jede quadratische Fläche verliert ihre 4 Ecken und bekommt dafür 4 neue Seiten: Aus dem Quadrat wird ein Achteck.

**Warum sind alle Ecken gleich?** Du kannst den Würfel so drehen, dass jede Ecke auf jede andere kommt und jede Kante an einer Ecke auf jede andere dort. Weil überall gleich geschnitten wird, übertragen diese Drehungen auch jede neue Ecke auf jede andere.

**Warum gibt es nur eine Tiefe für regelmäßige Achtecke?** Die Seiten des Achtecks sind abwechselnd Reste der alten Kanten und Schnittlinien. Schneidet man tiefer, werden die Reste kürzer und die Schnittlinien länger. Nur an einer Stelle sind beide gleich lang. Dort ist das Achteck regelmäßig, denn auch seine Innenwinkel sind alle gleich: Jede Schnittlinie bildet mit den Würfelkanten 45°, also misst jeder Winkel 180° − 45° = 135°.

**Die Kantenmitten.** Bei t = 1 sind die Reste der alten Kanten verschwunden. Von jedem Quadrat bleibt das Quadrat, das die vier Kantenmitten verbindet, um 45° gedreht.

**Warum am Ende das Oktaeder erscheint.** Rückwärts gelesen, von t = 2 nach t = 1, schneiden die blauen Flächen die 6 Ecken eines Oktaeders ab. Die Reihe ist also von beiden Seiten ein Abschneiden. Die 8 Flächen des Oktaeders stammen von den 8 Würfelecken, seine 6 Ecken liegen über den 6 Würfelflächen. Genau dieser Tausch heißt [[dual|Dualität]].

**Probe durch Zählen.** Beim Hexaederstumpf hat jede der 8 Würfelecken ein Dreieck mit 3 Ecken geliefert: 8 · 3 = 24 Ecken. Zu den 12 alten Kanten (jetzt kürzer) kommen 8 · 3 neue Kanten: zusammen 36. Beim Kuboktaeder verschmelzen je zwei dieser Ecken in einer Kantenmitte, darum sind es nur noch 12 Ecken, so viele wie der Würfel Kanten hat. Die alten Kantenreste fallen weg, es bleiben die 24 Schnittlinien. So kannst du jede Zeile der Tabelle nachprüfen, ohne am Körper zählen zu müssen.

**Warum E − K + F = 2 erhalten bleibt.** Schneidet man eine Ecke ab, an der q Kanten liegen, verschwindet 1 Ecke und q neue kommen: E wächst um q − 1. Dazu kommen q neue Kanten und 1 neue Fläche. Die Änderung ist (q − 1) − q + 1 = 0. Das gilt für jede Ecke, solange sich die Schnitte nicht berühren.`,
    zh: `**截口处产生什么？** 正方体的每个顶点处有 3 条棱相交。平面截口在离顶点同样远的地方截到这三条棱，所以截出一个等边三角形。每个正方形面失去 4 个角，换来 4 条新边：正方形变成了八边形。

**为什么所有顶点都相同？** 正方体可以转动，使任一顶点转到任一其他顶点，并使该顶点处的任一条棱转到任一条棱。由于各处截法相同，这些旋转也把任一新顶点变到任一其他新顶点。

**为什么只有一个深度能得到正八边形？** 八边形的边交替地是原棱剩下的部分和截口线。截得越深，剩下的部分越短，截口线越长。只有在一个位置两者相等。此时八边形是正八边形，因为它的内角也全都相等：每条截口线与正方体的棱成 45°，所以每个内角都是 180° − 45° = 135°。

**棱的中点。** 在 t = 1 时，原棱剩下的部分消失了。每个正方形只剩下连接四个棱中点的正方形，转了 45°。

**为什么最后出现正八面体。** 倒过来看，从 t = 2 到 t = 1，蓝色的面正在截去正八面体的 6 个顶点。所以这个系列从两端看都是在截顶。正八面体的 8 个面来自正方体的 8 个顶点，它的 6 个顶点位于正方体 6 个面的上方。这种互换正是[[dual|对偶关系]]。

**用计数来检验。** 在截角立方体中，正方体的 8 个顶点各给出一个有 3 个顶点的三角形：8 × 3 = 24 个顶点。12 条原棱（现在变短了）加上 8 × 3 条新棱，共 36 条。在立方八面体中，这些顶点两两在棱的中点合并，所以只剩 12 个顶点，正好等于正方体的棱数。原棱的剩余部分消失，只剩 24 条截口线。这样，不用在立体上一个个数，就能核对表中的每一行。

**为什么 E − K + F = 2 保持不变。** 截去一个连着 q 条棱的顶点：原来的 1 个顶点消失，出现 q 个新顶点，E 增加 q − 1。同时多了 q 条新棱和 1 个新面。变化量为 (q − 1) − q + 1 = 0。只要各个截口互不接触，对每个顶点都成立。`,
    en: `**What appears at a cut?** At every corner of the cube 3 edges meet. The flat cut meets all three at the same distance from the corner, so it makes an equilateral triangle. Every square face loses its 4 corners and gets 4 new sides instead: the square becomes an octagon.

**Why are all vertices alike?** You can turn the cube so that any corner lands on any other, and any edge at a corner on any other there. Since the cut is the same everywhere, these rotations also carry any new vertex to any other.

**Why is there only one depth for regular octagons?** The sides of the octagon are alternately remainders of the old edges and cut lines. Cut deeper and the remainders get shorter while the cut lines get longer. Only at one place are the two equally long. There the octagon is regular, because its interior angles are all equal as well: every cut line makes 45° with the edges of the cube, so each angle measures 180° − 45° = 135°.

**The edge midpoints.** At t = 1 the remainders of the old edges have vanished. Of each square there remains the square joining the four edge midpoints, turned by 45°.

**Why the octahedron appears at the end.** Read backwards, from t = 2 to t = 1, the blue faces cut off the 6 corners of an octahedron. So the series is a cutting of corners from both ends. The 8 faces of the octahedron come from the 8 corners of the cube, and its 6 corners lie above the 6 faces of the cube. Exactly this swap is called [[dual|duality]].

**A check by counting.** For the truncated cube each of the 8 corners of the cube has supplied a triangle with 3 vertices: 8 · 3 = 24 vertices. To the 12 old edges (now shorter) 8 · 3 new edges are added: 36 in all. For the cuboctahedron these vertices merge in pairs at the edge midpoints, so only 12 vertices remain, as many as the cube has edges. The remainders of the old edges drop out, leaving the 24 cut lines. In this way you can check every row of the table without counting on the solid.

**Why V − E + F = 2 is preserved.** Cut off a corner where q edges meet: 1 vertex disappears and q new ones arrive, so V grows by q − 1. There are also q new edges and 1 new face. The change is (q − 1) − q + 1 = 0. This holds for every corner as long as the cuts do not touch one another.`
  },
  formula: {
    intro: {
      de: 'Wie tief muss man schneiden? Die Flächen des Ausgangskörpers sind regelmäßige Vielecke mit Kantenlänge a und Innenwinkel α. Von jedem Kantenende wird die Länge x abgetrennt. Der Rest der alten Kante ist a − 2x. Die Schnittlinie ist die Grundseite eines gleichschenkligen Dreiecks mit Schenkeln x und Spitzenwinkel α, also 2x · sin(α/2) lang. Regelmäßig heißt: a − 2x = 2x · sin(α/2).',
      zh: '要截多深？原立体的面是棱长为 a、内角为 α 的正多边形。从每条棱的两端各截去长度 x。原棱剩下的部分长 a − 2x。截口线是一个腰长为 x、顶角为 α 的等腰三角形的底边，长 2x · sin(α/2)。要成为正多边形，须有 a − 2x = 2x · sin(α/2)。',
      en: 'How deep must the cut be? The faces of the starting solid are regular polygons with side a and interior angle α. A length x is cut from each end of every edge. The remainder of the old edge is a − 2x. The cut line is the base of an isosceles triangle with legs x and apex angle α, so it is 2x · sin(α/2) long. Regular means: a − 2x = 2x · sin(α/2).'
    },
    eq: 'x = a / (2 + 2·sin(α/2))    t = 2x / a = 1 / (1 + sin(α/2))',
    read: {
      de: 'x gleich a durch zwei plus zwei Sinus von Alpha halbe. t gleich eins durch eins plus Sinus von Alpha halbe.',
      zh: 'x 等于 a 除以二加二倍的正弦二分之阿尔法。t 等于一除以一加正弦二分之阿尔法。',
      en: 'x equals a over two plus two sine of alpha over two. t equals one over one plus sine of alpha over two.'
    },
    symbols: [
      ['x', { de: 'abgeschnittene Länge an jedem Kantenende', zh: '每条棱两端各截去的长度', en: 'length cut off at each end of an edge' }],
      ['a', { de: 'Kantenlänge des Ausgangskörpers', zh: '原立体的棱长', en: 'edge length of the starting solid' }],
      ['α', { de: 'Innenwinkel einer Fläche (60°, 90° oder 108°)', zh: '面的内角（60°、90° 或 108°）', en: 'interior angle of a face (60°, 90° or 108°)' }],
      ['t', { de: 'Reglerwert: t = 2x / a', zh: '滑块数值：t = 2x / a', en: 'slider value: t = 2x / a' }]
    ],
    example: {
      de: `**Würfel**, α = 90°, sin 45° = √2 / 2: t = 1 / (1 + 0,707) ≈ **0,59**. Jedes Ende verliert x = a / (2 + √2) ≈ 0,29 a.

**Dodekaeder**, α = 108°: t = 1 / (1 + sin 54°) ≈ **0,55**.

**Tetraeder**, α = 60°: t = 1 / (1 + 0,5) ≈ **0,67**, also x = a / 3.`,
      zh: `**正方体**，α = 90°，sin 45° = √2 / 2：t = 1 / (1 + 0.707) ≈ **0.59**。每端截去 x = a / (2 + √2) ≈ 0.29 a。

**正十二面体**，α = 108°：t = 1 / (1 + sin 54°) ≈ **0.55**。

**正四面体**，α = 60°：t = 1 / (1 + 0.5) ≈ **0.67**，即 x = a / 3。`,
      en: `**Cube**, α = 90°, sin 45° = √2 / 2: t = 1 / (1 + 0.707) ≈ **0.59**. Each end loses x = a / (2 + √2) ≈ 0.29 a.

**Dodecahedron**, α = 108°: t = 1 / (1 + sin 54°) ≈ **0.55**.

**Tetrahedron**, α = 60°: t = 1 / (1 + 0.5) ≈ **0.67**, so x = a / 3.`
    },
    deeper: {
      de: 'Die Regel „regelmäßige Flächen, alle Ecken gleich“ erfüllen auch alle Prismen mit quadratischen Seitenflächen und alle entsprechenden Antiprismen. Diese unendlichen Familien zählt man nicht zu den archimedischen Körpern. Ohne sie und ohne die platonischen Körper bleiben genau 13 archimedische Körper. „Gleich“ heißt dabei streng: Eine Symmetrie des ganzen Körpers führt jede Ecke in jede andere über.',
      zh: '“面是正多边形、所有顶点相同”这一规则，侧面为正方形的棱柱和相应的反棱柱也都满足。这两个无穷系列不算作阿基米德立体。去掉它们和正多面体之后，恰好有 13 种阿基米德立体。这里的“相同”要严格理解：整个立体的某个对称变换能把任一顶点变到任一其他顶点。',
      en: 'The rule "regular faces, all vertices alike" is also met by all prisms with square sides and all corresponding antiprisms. These infinite families are not counted as Archimedean solids. Without them and without the Platonic solids there are exactly 13 Archimedean solids. "Alike" is meant strictly: a symmetry of the whole solid carries any vertex to any other.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Für regelmäßige Achtecke schneidet man an jedem Ende ein Drittel der Würfelkante ab.“', zh: '“要得到正八边形，就从棱的每端截去三分之一。”', en: '"For regular octagons you cut a third of the cube’s edge off at each end."' },
      fix: {
        de: 'Dann bliebe a / 3 als Rest, die Schnittlinie wäre aber √2 · a / 3 lang: ungleich. Richtig ist x = a / (2 + √2), etwa 0,29 a. Ein Drittel passt nur bei Dreiecksflächen.',
        zh: '那样原棱剩下 a / 3，而截口线长 √2 · a / 3，两者不相等。正确的是 x = a / (2 + √2)，约 0.29 a。三分之一只适用于三角形面。',
        en: 'Then a / 3 would remain, but the cut line would be √2 · a / 3 long: not equal. Correct is x = a / (2 + √2), about 0.29 a. A third works only for triangular faces.'
      }
    },
    {
      claim: { de: '„t = 0,59 heißt, dass an jedem Ende 59 % der Kante fehlen.“', zh: '“t = 0.59 表示棱的每端截去了 59%。”', en: '"t = 0.59 means 59 % of the edge is missing at each end."' },
      fix: {
        de: 'Von jedem Ende fehlt nur t : 2 der Kante, also etwa 29 %. Bei t = 1 sind es 50 % von beiden Seiten: Die Schnitte treffen sich in der Kantenmitte.',
        zh: '每端截去的只是棱长的 t ÷ 2，约 29%。t = 1 时两端各截去 50%：两个截口在棱的中点相遇。',
        en: 'Only t ÷ 2 of the edge is missing at each end, about 29 %. At t = 1 it is 50 % from both sides: the cuts meet at the midpoint of the edge.'
      }
    },
    {
      claim: { de: '„Jeder abgeschnittene Würfel ist ein archimedischer Körper.“', zh: '“任何截去顶点的正方体都是阿基米德立体。”', en: '"Every cube with its corners cut off is an Archimedean solid."' },
      fix: {
        de: 'Alle Flächen müssen regelmäßig sein. Bei t = 0,3 etwa hat das Achteck abwechselnd lange und kurze Seiten. Die Anzeige meldet dann „nicht alle Flächen regelmäßig“.',
        zh: '所有面都必须是正多边形。比如 t = 0.3 时，八边形的边长一长一短交替。显示区会提示“并非所有面都是正多边形”。',
        en: 'All faces must be regular. At t = 0.3, say, the octagon has alternately long and short sides. The display then says "not all faces regular".'
      }
    },
    {
      claim: { de: '„Beim Abschneiden kommen Flächen dazu, also ändert sich E − K + F.“', zh: '“截角后面增多了，所以 E − K + F 会改变。”', en: '"Cutting adds faces, so V − E + F changes."' },
      fix: {
        de: 'Ecken und Kanten ändern sich mit. Beim Hexaederstumpf ist 24 − 36 + 14 = 2, beim Ausgangswürfel 8 − 12 + 6 = 2.',
        zh: '顶点数和棱数也跟着改变。截角立方体：24 − 36 + 14 = 2；原来的正方体：8 − 12 + 6 = 2。',
        en: 'Vertices and edges change too. For the truncated cube 24 − 36 + 14 = 2, for the original cube 8 − 12 + 6 = 2.'
      }
    }
  ],
  life: {
    de: `**Fußball:** Das klassische Muster aus 12 schwarzen Fünfecken und 20 weißen Sechsecken ist ein Ikosaederstumpf, aufgeblasen zur Kugelform.

**Chemie:** Im Molekül C₆₀ sitzen 60 Kohlenstoffatome auf den Ecken dieses Körpers.

**Kugelpackung:** Stapelt man gleich große Kugeln dicht wie Orangen auf dem Markt, hat jede Kugel im Inneren 12 Nachbarn. Bei der kubisch dichtesten Packung bilden deren Mittelpunkte ein Kuboktaeder.

Die Partnerschaft von Würfel und Oktaeder untersuchst du als Nächstes in der Lektion **Duale Polyeder**.`,
    zh: `**足球：** 经典的 12 块黑色五边形和 20 块白色六边形图案，就是充气鼓成球形的截角二十面体。

**化学：** C₆₀ 分子中，60 个碳原子位于这个立体的顶点上。

**球的堆积：** 把同样大小的球像集市上的橙子那样紧密堆放，内部的每个球有 12 个邻居。在立方最密堆积中，这些邻居的球心构成一个立方八面体。

下一课**对偶多面体**，你将研究正方体和正八面体这对伙伴关系。`,
    en: `**Football:** the classic pattern of 12 black pentagons and 20 white hexagons is a truncated icosahedron, inflated into a ball.

**Chemistry:** in the molecule C₆₀, 60 carbon atoms sit at the vertices of this solid.

**Sphere packing:** stack equal spheres tightly, like oranges at a market, and every sphere inside has 12 neighbours. In cubic close packing their centres form a cuboctahedron.

You will explore the partnership of cube and octahedron next, in the lesson **Dual polyhedra**.`
  },
  quiz: [
    {
      q: { de: 'Von einem Oktaeder mit Kantenlänge a werden alle Ecken gleich abgeschnitten. Welche Länge x an jedem Kantenende ergibt regelmäßige Sechsecke?', zh: '把棱长为 a 的正八面体的所有顶点同样地截去。每条棱两端各截去多长的 x，才能得到正六边形？', en: 'All corners of an octahedron with edge a are cut off equally. Which length x at each end of an edge gives regular hexagons?' },
      options: [
        { de: 'x = a / 3', zh: 'x = a / 3', en: 'x = a / 3' },
        { de: 'x = a / 2', zh: 'x = a / 2', en: 'x = a / 2' },
        { de: 'x = a / 4', zh: 'x = a / 4', en: 'x = a / 4' },
        { de: 'x = a / (2 + √2)', zh: 'x = a / (2 + √2)', en: 'x = a / (2 + √2)' }
      ],
      answer: 0,
      explain: { de: 'Die Flächen sind Dreiecke, α = 60°: x = a / (2 + 2 · sin 30°) = a / 3. Es zählt der Winkel der Fläche, nicht die Zahl der Kanten an der Ecke.', zh: '面是三角形，α = 60°：x = a / (2 + 2 · sin 30°) = a / 3。起决定作用的是面的内角，而不是顶点处的棱数。', en: 'The faces are triangles, α = 60°: x = a / (2 + 2 · sin 30°) = a / 3. What counts is the angle of the face, not the number of edges at the corner.' }
    },
    {
      q: { de: 'Ein Dodekaeder hat 20 Ecken, 30 Kanten und 12 Flächen; an jeder Ecke liegen 3 Kanten. Wie viele Ecken, Kanten und Flächen hat der Dodekaederstumpf?', zh: '正十二面体有 20 个顶点、30 条棱、12 个面，每个顶点处有 3 条棱。截角十二面体有多少个顶点、棱和面？', en: 'A dodecahedron has 20 vertices, 30 edges and 12 faces; 3 edges meet at each vertex. How many vertices, edges and faces has the truncated dodecahedron?' },
      options: [
        { de: '60 Ecken, 90 Kanten, 32 Flächen', zh: '60 个顶点，90 条棱，32 个面', en: '60 vertices, 90 edges, 32 faces' },
        { de: '60 Ecken, 60 Kanten, 32 Flächen', zh: '60 个顶点，60 条棱，32 个面', en: '60 vertices, 60 edges, 32 faces' },
        { de: '40 Ecken, 60 Kanten, 22 Flächen', zh: '40 个顶点，60 条棱，22 个面', en: '40 vertices, 60 edges, 22 faces' }
      ],
      answer: 0,
      explain: { de: 'Jede Ecke wird zu 3 Ecken: 20 · 3 = 60. Dazu kommen 20 · 3 = 60 neue Kanten (30 + 60 = 90) und 20 neue Dreiecke (12 + 20 = 32).', zh: '每个顶点变成 3 个顶点：20 × 3 = 60。同时增加 20 × 3 = 60 条新棱（30 + 60 = 90）和 20 个新三角形（12 + 20 = 32）。', en: 'Each vertex becomes 3: 20 · 3 = 60. There are also 20 · 3 = 60 new edges (30 + 60 = 90) and 20 new triangles (12 + 20 = 32).' }
    },
    {
      q: { de: 'Ein Würfel mit Kantenlänge a wird bis zu den Kantenmitten abgeschnitten. Wie lang ist eine Kante des Kuboktaeders?', zh: '棱长为 a 的正方体一直截到棱的中点。所得立方八面体的棱长是多少？', en: 'A cube with edge a is cut as far as the edge midpoints. How long is an edge of the cuboctahedron?' },
      options: [
        { de: 'a · √2 / 2', zh: 'a · √2 / 2', en: 'a · √2 / 2' },
        { de: 'a / 2', zh: 'a / 2', en: 'a / 2' },
        { de: 'a · √2', zh: 'a · √2', en: 'a · √2' }
      ],
      answer: 0,
      explain: { de: 'Eine Kante verbindet zwei benachbarte Kantenmitten einer Fläche: Sie ist die Hypotenuse mit zwei Katheten a / 2, also a · √2 / 2.', zh: '这条棱连接同一面上两个相邻的棱中点：它是两直角边均为 a / 2 的直角三角形的斜边，即 a · √2 / 2。', en: 'An edge joins two neighbouring edge midpoints of a face: it is the hypotenuse with two legs a / 2, so a · √2 / 2.' }
    }
  ],
  ledger: [
    { v: 0.59, calc: () => 1 / (1 + Math.sin(Math.PI / 4)), approx: true, note: 't of truncated cube' },
    { v: 1.33, calc: () => 2 - 1 / (1 + Math.sin(Math.PI / 6)), approx: true, note: 't of truncated dual' },
    { v: 0.707, calc: () => Math.sin(Math.PI / 4), approx: true, note: 'sin 45°' },
    { v: 0.29, calc: () => 1 / (2 + Math.SQRT2), approx: true, note: 'x/a for cube' },
    { v: 0.55, calc: () => 1 / (1 + Math.sin(54 * Math.PI / 180)), approx: true, note: 't of truncated dodecahedron' },
    { v: 0.67, calc: () => 1 / 1.5, approx: true, note: 't of truncated tetrahedron' },
    { v: 45, calc: () => (180 - 90) / 2, note: 'angle between cut line and cube edge' },
    { v: 54, calc: () => 108 / 2, note: 'half interior angle of pentagon' },
    { v: 14, calc: () => 6 + 8, note: 'faces of truncated cube' },
    { v: 135, calc: () => 180 - 360 / 8, note: 'octagon angle' },
    { v: 36, calc: () => 12 + 8 * 3, note: 'edges of truncated cube and octahedron' },
    { v: 24, calc: () => 8 * 3, note: 'vertices' },
    { v: 90, calc: () => 30 + 12 * 5, note: 'edges of truncated icosahedron' },
    { v: 60, calc: () => 12 * 5, note: 'vertices of truncated icosahedron' },
    { v: 29, calc: () => 100 / (2 + Math.SQRT2), approx: true, note: 'percent cut at t = 0.59' },
    { v: 32, calc: () => 12 + 20, note: 'quiz 2 faces' },
    { v: 59, calc: () => 100 / (1 + Math.sin(Math.PI / 4)), approx: true, note: 'wrong claim: t read as percent' },
    { v: 50, calc: () => 100 / 2, note: 'percent cut from each end at t = 1' },
    { v: 40, calc: () => 2 * 20, note: 'quiz 2 wrong option' },
    { v: 22, calc: () => 12 + 10, note: 'quiz 2 wrong option' }
  ]
});
