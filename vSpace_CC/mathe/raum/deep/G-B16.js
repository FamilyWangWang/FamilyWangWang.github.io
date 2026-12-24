/* G-B16 · Wissen: Inkreis / 内切圆 / Incircle */
Lab.deep({
  id: 'G-B16',
  lead: {
    de: 'Der größte Kreis, der in ein Dreieck passt, heißt **Inkreis**. Er berührt alle drei Seiten. Sein Mittelpunkt ist der Schnittpunkt der **Winkelhalbierenden** und hat zu allen drei Seiten denselben Abstand r.',
    zh: '能放进三角形的最大的圆叫做**内切圆**。它与三条边都相切。圆心是**角平分线**的交点，到三条边的距离都等于 r。',
    en: 'The largest circle that fits into a triangle is called the **incircle**. It touches all three sides. Its centre is the intersection of the **angle bisectors** and has the same distance r from all three sides.'
  },
  seen: {
    de: `Du hast von oben auf einen Garten geschaut: ein rechtwinkliges Dreieck mit der 8 m langen Südmauer, der 6 m langen Westmauer und der 10 m langen schrägen Mauer. Den Mittelpunkt des Pools hast du auf Gitterpunkte gesetzt. (4 | 2) heißt: 4 m von der Westmauer und 2 m von der Südmauer. Von dort sind es nur 0,8 m bis zur langen Mauer. Deshalb kann der Radius dort höchstens 0,8 m sein. Der **kleinste** der drei Abstände entscheidet:

<table><tr><th>Mittelpunkt</th><th>Westmauer</th><th>Südmauer</th><th>lange Mauer</th><th>r</th></tr><tr><td>(4 | 2)</td><td>4 m</td><td>2 m</td><td>0,8 m</td><td>0,8 m</td></tr><tr><td>(4 | 1)</td><td>4 m</td><td>1 m</td><td>1,6 m</td><td>1 m</td></tr><tr><td>(1 | 1)</td><td>1 m</td><td>1 m</td><td>3,4 m</td><td>1 m</td></tr><tr><td>(2 | 2)</td><td>2 m</td><td>2 m</td><td>2 m</td><td>2 m</td></tr><tr><td>(3 | 3)</td><td>3 m</td><td>3 m</td><td>0,6 m</td><td>0,6 m</td></tr></table>

Auf der Winkelhalbierenden an der Ecke von West- und Südmauer waren die ersten beiden Abstände immer gleich. Bei (2 | 2) war auch der dritte genauso groß, und der Pool berührte alle drei Mauern.`,
    zh: `你从上方观察一个花园：它是直角三角形，南墙长 8 m，西墙长 6 m，斜墙长 10 m。你把水池的圆心放在格点上。(4 | 2) 表示距西墙 4 m、距南墙 2 m。从那里到长墙只有 0.8 m，所以半径最多是 0.8 m。起决定作用的是三个距离中**最小**的那个：

<table><tr><th>圆心</th><th>西墙</th><th>南墙</th><th>长墙</th><th>r</th></tr><tr><td>(4 | 2)</td><td>4 m</td><td>2 m</td><td>0.8 m</td><td>0.8 m</td></tr><tr><td>(4 | 1)</td><td>4 m</td><td>1 m</td><td>1.6 m</td><td>1 m</td></tr><tr><td>(1 | 1)</td><td>1 m</td><td>1 m</td><td>3.4 m</td><td>1 m</td></tr><tr><td>(2 | 2)</td><td>2 m</td><td>2 m</td><td>2 m</td><td>2 m</td></tr><tr><td>(3 | 3)</td><td>3 m</td><td>3 m</td><td>0.6 m</td><td>0.6 m</td></tr></table>

在西墙与南墙夹角的平分线上，前两个距离总是相等。在 (2 | 2) 处，第三个距离也一样大，水池同时碰到三面墙。`,
    en: `You looked down on a garden: a right triangle with the south wall 8 m long, the west wall 6 m long and the slanted wall 10 m long. You placed the centre of the pool on grid points. (4 | 2) means 4 m from the west wall and 2 m from the south wall. From there it is only 0.8 m to the long wall. So the radius there can be at most 0.8 m. The **smallest** of the three distances decides:

<table><tr><th>Centre</th><th>West wall</th><th>South wall</th><th>Long wall</th><th>r</th></tr><tr><td>(4 | 2)</td><td>4 m</td><td>2 m</td><td>0.8 m</td><td>0.8 m</td></tr><tr><td>(4 | 1)</td><td>4 m</td><td>1 m</td><td>1.6 m</td><td>1 m</td></tr><tr><td>(1 | 1)</td><td>1 m</td><td>1 m</td><td>3.4 m</td><td>1 m</td></tr><tr><td>(2 | 2)</td><td>2 m</td><td>2 m</td><td>2 m</td><td>2 m</td></tr><tr><td>(3 | 3)</td><td>3 m</td><td>3 m</td><td>0.6 m</td><td>0.6 m</td></tr></table>

On the bisector of the corner between the west and south walls, the first two distances were always equal. At (2 | 2) the third one was just as large too, and the pool touched all three walls.`
  },
  why: {
    de: `**Warum die Winkelhalbierende?** Nimm einen Punkt P auf der Winkelhalbierenden und fälle von ihm die Lote auf die beiden Schenkel. Es entstehen zwei rechtwinklige Dreiecke. Sie haben die Strecke vom Scheitel zu P gemeinsam und an der Ecke gleich große Winkel. Also sind sie deckungsgleich, und die beiden Lote sind gleich lang.

**Warum treffen sich alle drei?** Schneide zwei Winkelhalbierende im Punkt M. M ist von Seite 1 und Seite 2 gleich weit entfernt und auch von Seite 2 und Seite 3. Dann ist M auch von Seite 1 und Seite 3 gleich weit entfernt. Es gilt nämlich auch die Umkehrung: Ist ein Punkt im Winkel gleich weit von beiden Schenkeln entfernt, so sind die beiden Dreiecke wieder deckungsgleich, und er liegt auf der Winkelhalbierenden. Also liegt M auf der dritten Winkelhalbierenden.

**Warum geht es nicht größer?** Verbinde einen Mittelpunkt im Garten mit den drei Ecken. So wird der Garten in drei Dreiecke zerlegt. Ihre Höhen sind die Abstände zu den Mauern. Der Garten ist 8 · 6 : 2 = 24 m² groß. Wären alle drei Abstände größer als 2 m, dann wären die drei Teile zusammen größer als (8 + 6 + 10) · 2 : 2 = 24 m². Das ist unmöglich. Bei jedem Mittelpunkt ist also ein Abstand höchstens 2 m. Für r = 2 m müssen alle drei Abstände genau 2 m sein, und das ist nur bei (2 | 2) so.`,
    zh: `**为什么是角平分线？**在角平分线上任取一点 P，从它向角的两边作垂线，得到两个直角三角形。它们有公共边（顶点到 P 的线段），在顶点处的角也相等。所以两个三角形全等，两条垂线段一样长。

**为什么三条线交于一点？**设两条角平分线交于 M。M 到边 1 和边 2 的距离相等，到边 2 和边 3 的距离也相等。于是 M 到边 1 和边 3 的距离也相等。反过来的结论也成立：角内部的一点如果到两边距离相等，那两个直角三角形同样全等，所以它在角平分线上。因此 M 也在第三条角平分线上。

**为什么不能更大？**把花园里的一个圆心与三个顶点连起来，花园就分成三个小三角形。它们的高就是圆心到各面墙的距离。花园面积是 8 · 6 ÷ 2 = 24 m²。如果三个距离都大于 2 m，三部分加起来就会大于 (8 + 6 + 10) · 2 ÷ 2 = 24 m²。这是不可能的。所以不管圆心在哪里，总有一个距离不超过 2 m。要达到 r = 2 m，三个距离必须都正好是 2 m，这只有在 (2 | 2) 处才成立。`,
    en: `**Why the angle bisector?** Take a point P on the angle bisector and drop perpendiculars from it onto the two sides of the angle. You get two right triangles. They share the segment from the vertex to P and have equal angles at the corner. So they are congruent, and the two perpendiculars are equally long.

**Why do all three meet?** Let two angle bisectors meet at M. M is equally far from side 1 and side 2, and also from side 2 and side 3. Then M is equally far from side 1 and side 3 too. The converse holds as well: if a point inside an angle is equally far from both sides, the two triangles are again congruent, so the point is on the bisector. Therefore M lies on the third bisector too.

**Why is nothing larger possible?** Join a centre in the garden to the three corners. This cuts the garden into three triangles. Their heights are the distances to the walls. The garden has an area of 8 · 6 ÷ 2 = 24 m². If all three distances were larger than 2 m, the three parts together would be larger than (8 + 6 + 10) · 2 ÷ 2 = 24 m². That is impossible. So for every centre at least one distance is at most 2 m. For r = 2 m all three distances must be exactly 2 m, and that happens only at (2 | 2).`
  },
  formula: {
    intro: {
      de: 'Für ein **rechtwinkliges** Dreieck mit den Katheten a und b und der Hypotenuse c gibt es eine kurze Formel für den Inkreisradius.',
      zh: '对于直角边为 a、b，斜边为 c 的**直角**三角形，内切圆半径有一个简短的公式。',
      en: 'For a **right** triangle with legs a and b and hypotenuse c there is a short formula for the inradius.'
    },
    eq: { de: 'r = (a + b − c) : 2', zh: 'r = (a + b − c) ÷ 2', en: 'r = (a + b − c) ÷ 2' },
    read: {
      de: 'r ist gleich: a plus b minus c, das Ganze durch zwei.',
      zh: 'r 等于：a 加 b 减 c，再除以二。',
      en: 'r equals: a plus b minus c, all divided by two.'
    },
    symbols: [
      ['r', { de: 'Radius des Inkreises in m', zh: '内切圆半径，单位 m', en: 'radius of the incircle in m' }],
      ['a, b', { de: 'Katheten (die Seiten am rechten Winkel) in m', zh: '直角边（夹直角的两条边），单位 m', en: 'legs (the sides at the right angle) in m' }],
      ['c', { de: 'Hypotenuse (die längste Seite) in m', zh: '斜边（最长的边），单位 m', en: 'hypotenuse (the longest side) in m' }]
    ],
    example: {
      de: 'Im Garten: r = (8 m + 6 m − 10 m) : 2 = **2 m**.',
      zh: '花园中：r = (8 m + 6 m − 10 m) ÷ 2 = **2 m**。',
      en: 'In the garden: r = (8 m + 6 m − 10 m) ÷ 2 = **2 m**.'
    },
    deeper: {
      de: `**Woher kommt das?** Von jeder Ecke sind die zwei Strecken bis zu den Berührpunkten gleich lang. An der Ecke mit dem rechten Winkel bilden sie mit zwei Radien ein Quadrat, sind also r lang. Von den Katheten bleiben a − r und b − r. Diese beiden Stücke findest du an der Hypotenuse wieder: (a − r) + (b − r) = c. Daraus folgt r = (a + b − c) : 2.`,
      zh: `**公式从哪里来？**从每个顶点到两个切点的线段一样长。在直角顶点处，这两段与两条半径围成一个正方形，所以长度为 r。两条直角边上剩下 a − r 和 b − r。这两段在斜边上又出现一次：(a − r) + (b − r) = c。由此得 r = (a + b − c) ÷ 2。`,
      en: `**Where does it come from?** From each corner, the two segments to the points of contact are equally long. At the right-angle corner they form a square with two radii, so they are r long. Of the legs, a − r and b − r remain. You find these two pieces again on the hypotenuse: (a − r) + (b − r) = c. Hence r = (a + b − c) ÷ 2.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Mittelpunkt liegt 4 m von der Westmauer, also ist viel Platz für den Pool.“', zh: '“圆心距西墙 4 m，所以水池有很大的空间。”', en: '"The centre is 4 m from the west wall, so there is lots of room for the pool."' },
      fix: {
        de: 'Ein großer Abstand nützt nichts, wenn ein anderer klein ist. Bei (4 | 2) ist die lange Mauer nur 0,8 m entfernt, also ist r höchstens 0,8 m.',
        zh: '光有一个距离大没有用，只要另一个距离小，水池就大不了。在 (4 | 2) 处长墙只有 0.8 m，所以 r 最多 0.8 m。',
        en: 'One large distance does not help if another one is small. At (4 | 2) the long wall is only 0.8 m away, so r is at most 0.8 m.'
      }
    },
    {
      claim: { de: '„Jeder Punkt auf einer Winkelhalbierenden ist der Inkreismittelpunkt.“', zh: '“角平分线上的每一点都是内切圆圆心。”', en: '"Every point on an angle bisector is the centre of the incircle."' },
      fix: {
        de: 'Dort sind nur die Abstände zu zwei Seiten gleich. Bei (3 | 3) sind es 3 m und 3 m, zur langen Mauer aber nur 0,6 m.',
        zh: '那里只有到两条边的距离相等。在 (3 | 3) 处是 3 m 和 3 m，到长墙却只有 0.6 m。',
        en: 'Only the distances to two sides are equal there. At (3 | 3) they are 3 m and 3 m, but to the long wall only 0.6 m.'
      }
    },
    {
      claim: { de: '„Den Mittelpunkt findet man mit den Mittelsenkrechten.“', zh: '“圆心要用垂直平分线来找。”', en: '"You find the centre with the perpendicular bisectors."' },
      fix: {
        de: 'Die Mittelsenkrechten liefern den Umkreis durch die drei Ecken. Im Garten ist das der Punkt (4 | 3) mitten auf der langen Mauer. Dort passt gar kein Pool hin.',
        zh: '垂直平分线给出的是过三个顶点的外接圆。在花园里那个点是长墙中点 (4 | 3)，那里根本放不下水池。',
        en: 'The perpendicular bisectors give the circumcircle through the three corners. In the garden that is the point (4 | 3), in the middle of the long wall. No pool fits there at all.'
      }
    },
    {
      claim: { de: '„r = (a + b − c) : 2 gilt für jedes Dreieck.“', zh: '“r = (a + b − c) ÷ 2 对任何三角形都成立。”', en: '"r = (a + b − c) ÷ 2 holds for every triangle."' },
      fix: {
        de: 'Sie gilt nur mit rechtem Winkel. Beim gleichseitigen Dreieck mit der Seite 6 cm käme 3 cm heraus. Der Kreis wäre 6 cm breit, das Dreieck ist aber nur etwa 5,2 cm hoch.',
        zh: '它只适用于直角三角形。对边长 6 cm 的等边三角形会算出 3 cm。那样圆的直径是 6 cm，而三角形的高只有约 5.2 cm。',
        en: 'It only holds with a right angle. For an equilateral triangle with side 6 cm it would give 3 cm. The circle would be 6 cm wide, but the triangle is only about 5.2 cm high.'
      }
    }
  ],
  life: {
    de: `**Zuschneiden:** Soll aus einem dreieckigen Brett oder Stoffrest eine möglichst große runde Scheibe werden, ist das der Inkreis. Zeichne zwei Winkelhalbierende, zum Beispiel durch Falten beim Stoff, und du hast den Mittelpunkt.

**Planen:** Auch für ein rundes Beet oder einen Brunnen auf einem dreieckigen Platz zeigt der Inkreis, wie groß der Kreis höchstens werden kann.

In der nächsten Lektion suchst du einen anderen besonderen Punkt im Dreieck: **Der Schwerpunkt: eine Dreiecksplatte auf der Nadelspitze**.`,
    zh: `**下料：**要从一块三角形的木板或布料上裁出尽可能大的圆片，裁的就是内切圆。画出两条角平分线（布料可以用对折的办法），就找到了圆心。

**规划：**在三角形场地上建圆形花坛或喷泉时，内切圆也告诉我们圆最大能有多大。

下一课你要找三角形中另一个特殊的点：**重心：针尖上的三角板**。`,
    en: `**Cutting out:** if a round disc as large as possible is to be cut from a triangular board or piece of cloth, that is the incircle. Draw two angle bisectors, for cloth for example by folding, and you have the centre.

**Planning:** for a round flower bed or a fountain on a triangular plot, too, the incircle shows how large the circle can be at most.

In the next lesson you look for another special point in the triangle: **The centroid: a triangular plate on a needle point**.`
  },
  quiz: [
    {
      q: { de: 'Ein Punkt im Dreiecksgarten ist 3 m, 2 m und 1,4 m von den drei Mauern entfernt. Wie groß ist der Radius des größten Pools mit diesem Mittelpunkt?', zh: '三角形花园里有一点，到三面墙的距离是 3 m、2 m 和 1.4 m。以它为圆心的最大水池半径是多少？', en: 'A point in the triangular garden is 3 m, 2 m and 1.4 m from the three walls. What is the radius of the largest pool with this centre?' },
      options: [
        { de: '1,4 m', zh: '1.4 m', en: '1.4 m' },
        { de: '2 m', zh: '2 m', en: '2 m' },
        { de: '3 m', zh: '3 m', en: '3 m' }
      ],
      answer: 0,
      explain: { de: 'Bei einem größeren Radius würde der Pool die 1,4 m entfernte Mauer schneiden.', zh: '半径再大，水池就会越过相距 1.4 m 的那面墙。', en: 'With a larger radius the pool would cross the wall that is 1.4 m away.' }
    },
    {
      q: { de: 'Ein rechtwinkliges Dreieck hat die Seiten 5 cm, 12 cm und 13 cm. Wie groß ist der Inkreisradius?', zh: '一个直角三角形的边长为 5 cm、12 cm、13 cm。内切圆半径是多少？', en: 'A right triangle has sides 5 cm, 12 cm and 13 cm. What is the inradius?' },
      options: [
        { de: '2 cm', zh: '2 cm', en: '2 cm' },
        { de: '4 cm', zh: '4 cm', en: '4 cm' },
        { de: '6,5 cm', zh: '6.5 cm', en: '6.5 cm' }
      ],
      answer: 0,
      explain: { de: 'r = (5 cm + 12 cm − 13 cm) : 2 = 2 cm. 4 cm hat das Teilen durch 2 vergessen, und 6,5 cm ist die halbe Hypotenuse, der Umkreisradius.', zh: 'r = (5 cm + 12 cm − 13 cm) ÷ 2 = 2 cm。4 cm 是忘了除以 2；6.5 cm 是斜边的一半，即外接圆半径。', en: 'r = (5 cm + 12 cm − 13 cm) ÷ 2 = 2 cm. 4 cm forgets to divide by 2, and 6.5 cm is half the hypotenuse, the circumradius.' }
    },
    {
      q: { de: 'Ein Kreis im Inneren eines Winkels berührt beide Schenkel. Wo liegt sein Mittelpunkt?', zh: '一个角内部的圆与角的两边都相切。圆心在哪里？', en: 'A circle inside an angle touches both of its sides. Where is its centre?' },
      options: [
        { de: 'auf der Winkelhalbierenden', zh: '在角平分线上', en: 'on the angle bisector' },
        { de: 'auf einem der Schenkel', zh: '在角的某一条边上', en: 'on one of the sides of the angle' },
        { de: 'im Scheitel', zh: '在角的顶点上', en: 'at the vertex' }
      ],
      answer: 0,
      explain: { de: 'Er ist von beiden Schenkeln r entfernt. Punkte im Winkel mit gleichem Abstand zu beiden Schenkeln liegen auf der Winkelhalbierenden.', zh: '它到两边的距离都是 r。角内部到两边距离相等的点都在角平分线上。', en: 'It is r away from both sides. Points inside the angle with equal distance to both sides lie on the angle bisector.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => Math.hypot(8, 6), note: 'long wall' },
    { v: 0.8, calc: () => (48 - 6 * 4 - 8 * 2) / 10, note: 'long wall distance at (4|2)' },
    { v: 1.6, calc: () => (48 - 6 * 4 - 8 * 1) / 10, note: 'long wall distance at (4|1)' },
    { v: 3.4, calc: () => (48 - 6 - 8) / 10, note: 'long wall distance at (1|1)' },
    { v: 2, calc: () => (8 + 6 - 10) / 2, note: 'inradius' },
    { v: 0.6, calc: () => (48 - 18 - 24) / 10, note: 'long wall distance at (3|3)' },
    { v: 24, calc: () => 8 * 6 / 2, note: 'garden area' },
    { v: 3, calc: () => (6 + 6 - 6) / 2, note: 'wrong formula, equilateral' },
    { v: 5.2, calc: () => 6 * Math.sqrt(3) / 2, note: 'height of equilateral triangle' },
    { v: 1.4, calc: () => (48 - 6 * 3 - 8 * 2) / 10, note: 'quiz 1' },
    { v: 6.5, calc: () => 13 / 2, note: 'quiz 2 circumradius' }
  ]
});
