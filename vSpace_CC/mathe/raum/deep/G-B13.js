/* G-B13 · Wissen: Das Gelenkviereck / 活动四边形 / The hinged quadrilateral */
Lab.deep({
  id: 'G-B13',
  lead: {
    de: 'Vier Seitenlängen legen ein Viereck noch nicht fest: Mit Gelenken an den Ecken lässt es sich schief drücken. Die Seiten bleiben gleich lang, die Winkel und die **Diagonalen** ändern sich. Manche Eigenschaften der Diagonalen bleiben aber erhalten.',
    zh: '只给出四条边长，还不能确定一个四边形：顶点是铰链时，可以把它压斜。边长保持不变，角和**对角线**却会改变。不过，对角线的某些性质始终保持不变。',
    en: 'Four side lengths do not yet fix a quadrilateral: with hinges at the corners you can push it askew. The sides stay equally long, while the angles and the **diagonals** change. Some properties of the diagonals, however, are kept.'
  },
  seen: {
    de: `Zuerst waren alle vier Stäbe 4 cm lang und der Winkel bei A war 60°: eine **Raute**. Die Diagonalen e = AC und f = BD standen senkrecht aufeinander, mit e = 6,9 cm und f = 4 cm. Sie waren also verschieden lang.

Beim Suchen und im Quiz sind dir weitere Vierecke begegnet:

<table><tr><th>Viereck</th><th>e</th><th>f</th><th>senkrecht</th></tr><tr><td>Rechteck (6 cm und 4 cm, 90°)</td><td>7,2 cm</td><td>7,2 cm</td><td>nein</td></tr><tr><td>Parallelogramm (6 cm und 4 cm, 60°)</td><td>8,7 cm</td><td>5,3 cm</td><td>nein</td></tr><tr><td>Quadrat (4 cm, 90°)</td><td>5,7 cm</td><td>5,7 cm</td><td>ja</td></tr><tr><td>Drachenviereck (3 cm und 6 cm, 80°)</td><td>8 cm</td><td>3,9 cm</td><td>ja</td></tr></table>`,
    zh: `一开始四根木条都是 4 cm，A 处的角是 60°：这是一个**菱形**。对角线 e = AC 和 f = BD 互相垂直，e = 6.9 cm，f = 4 cm，所以它们并不等长。

在探索和小测验中，你还遇到了其他四边形：

<table><tr><th>四边形</th><th>e</th><th>f</th><th>是否垂直</th></tr><tr><td>长方形（6 cm 和 4 cm，90°）</td><td>7.2 cm</td><td>7.2 cm</td><td>否</td></tr><tr><td>平行四边形（6 cm 和 4 cm，60°）</td><td>8.7 cm</td><td>5.3 cm</td><td>否</td></tr><tr><td>正方形（4 cm，90°）</td><td>5.7 cm</td><td>5.7 cm</td><td>是</td></tr><tr><td>筝形（3 cm 和 6 cm，80°）</td><td>8 cm</td><td>3.9 cm</td><td>是</td></tr></table>`,
    en: `At first all four rods were 4 cm long and the angle at A was 60°: a **rhombus**. The diagonals e = AC and f = BD were perpendicular, with e = 6.9 cm and f = 4 cm. So they were not equally long.

While searching and in the quiz you met more quadrilaterals:

<table><tr><th>Quadrilateral</th><th>e</th><th>f</th><th>perpendicular</th></tr><tr><td>rectangle (6 cm and 4 cm, 90°)</td><td>7.2 cm</td><td>7.2 cm</td><td>no</td></tr><tr><td>parallelogram (6 cm and 4 cm, 60°)</td><td>8.7 cm</td><td>5.3 cm</td><td>no</td></tr><tr><td>square (4 cm, 90°)</td><td>5.7 cm</td><td>5.7 cm</td><td>yes</td></tr><tr><td>kite (3 cm and 6 cm, 80°)</td><td>8 cm</td><td>3.9 cm</td><td>yes</td></tr></table>`
  },
  why: {
    de: `**Raute: Warum stehen die Diagonalen senkrecht?** B ist von A und von C gleich weit entfernt, denn alle Seiten sind gleich lang. Also liegt B auf der Mittelsenkrechten der Strecke AC. Für D gilt dasselbe. Die Gerade BD ist deshalb die Mittelsenkrechte von AC, und zwar bei jedem Winkel.

**Drachenviereck:** Hier ist AB = AD und CB = CD. A und C sind also jeweils von B und D gleich weit entfernt. Nun ist AC die Mittelsenkrechte von BD. Auch hier stehen die Diagonalen senkrecht aufeinander.

**Parallelogramm: Warum halbieren sich die Diagonalen?** S sei ihr Schnittpunkt. Weil AB und CD parallel sind, haben die Dreiecke ABS und CDS gleiche Wechselwinkel an AB und CD. Außerdem ist AB = CD. Nach dem Kongruenzsatz WSW sind sie deckungsgleich, also ist AS = CS und BS = DS. Das gilt auch für Raute, Rechteck und Quadrat, denn sie sind besondere Parallelogramme.

**Rechteck: Warum sind die Diagonalen gleich lang?** Die Dreiecke ABC und BAD haben die Seite AB gemeinsam, außerdem ist BC = AD, und dazwischen liegt jeweils ein rechter Winkel. Nach dem Kongruenzsatz SWS sind sie deckungsgleich, also ist AC = BD.

Ein **Quadrat** ist Raute und Rechteck zugleich. Darum gelten beide Begründungen: Die Diagonalen sind gleich lang und senkrecht.

**Warum ist das Viereck beweglich?** Drei Seiten legen ein Dreieck eindeutig fest (SSS). Bei vier Seiten ist der Winkel bei A noch frei. Erst eine feste Diagonale teilt das Viereck in zwei starre Dreiecke.`,
    zh: `**菱形：对角线为什么互相垂直？** 各边相等，所以 B 到 A 和到 C 的距离相等。因此 B 在线段 AC 的垂直平分线上。D 也一样。所以直线 BD 就是 AC 的垂直平分线，无论角是多少都成立。

**筝形：** 这里 AB = AD，CB = CD。也就是说，A 和 C 各自到 B、D 的距离相等。这时 AC 是 BD 的垂直平分线。所以这里的对角线同样互相垂直。

**平行四边形：对角线为什么互相平分？** 设两条对角线交于 S。因为 AB 与 CD 平行，三角形 ABS 和 CDS 在 AB、CD 两端的内错角分别相等。又有 AB = CD。根据全等判定“角边角”（ASA），它们全等，所以 AS = CS，BS = DS。菱形、长方形和正方形是特殊的平行四边形，因此也有这个性质。

**长方形：对角线为什么等长？** 三角形 ABC 和 BAD 有公共边 AB，又有 BC = AD，两组边的夹角都是直角。根据全等判定“边角边”（SAS），它们全等，所以 AC = BD。

**正方形**既是菱形又是长方形，因此两种理由都适用：对角线等长且互相垂直。

**四边形为什么能活动？** 三条边唯一确定一个三角形（边边边，SSS）。有了四条边，A 处的角仍然可以变化。固定一条对角线，才能把四边形分成两个稳定的三角形。`,
    en: `**Rhombus: why are the diagonals perpendicular?** B is equally far from A and from C, because all sides are equally long. So B lies on the perpendicular bisector of segment AC. The same holds for D. Therefore line BD is the perpendicular bisector of AC, at every angle.

**Kite:** Here AB = AD and CB = CD. So A and C are each equally far from B and D. Now AC is the perpendicular bisector of BD. Here too the diagonals are perpendicular.

**Parallelogram: why do the diagonals bisect each other?** Let S be their intersection point. Since AB and CD are parallel, the triangles ABS and CDS have equal alternate angles at AB and CD. Also AB = CD. By the congruence rule ASA they are congruent, so AS = CS and BS = DS. This also holds for the rhombus, rectangle and square, because they are special parallelograms.

**Rectangle: why are the diagonals equally long?** The triangles ABC and BAD share the side AB, also BC = AD, and in both the angle between these sides is a right angle. By the congruence rule SAS they are congruent, so AC = BD.

A **square** is a rhombus and a rectangle at the same time. So both arguments apply: the diagonals are equally long and perpendicular.

**Why can the quadrilateral move?** Three sides fix a triangle uniquely (SSS). With four sides, the angle at A is still free. Only a fixed diagonal splits the quadrilateral into two rigid triangles.`
  },
  mistakes: [
    {
      claim: { de: '„Sind die Diagonalen senkrecht, ist das Viereck eine Raute.“', zh: '“对角线互相垂直的四边形就是菱形。”', en: '"If the diagonals are perpendicular, the quadrilateral is a rhombus."' },
      fix: { de: 'Auch beim Drachenviereck mit 3 cm und 6 cm langen Stäben stehen sie senkrecht. Seine Seiten sind aber nicht alle gleich lang. Der Satz gilt nur in einer Richtung: Raute → senkrechte Diagonalen.', zh: '用 3 cm 和 6 cm 木条搭成的筝形，对角线也互相垂直，但它的四边并不都相等。这个结论只能单向使用：菱形 → 对角线垂直。', en: 'They are also perpendicular in the kite with rods of 3 cm and 6 cm, yet its sides are not all equal. The statement only works one way: rhombus → perpendicular diagonals.' }
    },
    {
      claim: { de: '„Ein Rechteck ist kein Parallelogramm.“', zh: '“长方形不是平行四边形。”', en: '"A rectangle is not a parallelogram."' },
      fix: { de: 'Doch: Seine gegenüberliegenden Seiten sind gleich lang und parallel. Es ist ein besonderes Parallelogramm, nämlich eines mit rechten Winkeln.', zh: '是的，它是：长方形的对边相等且平行。它是一种特殊的平行四边形，即有直角的平行四边形。', en: 'It is: its opposite sides are equal and parallel. It is a special parallelogram, namely one with right angles.' }
    },
    {
      claim: { de: '„Beim Schiefdrücken bleibt der Flächeninhalt gleich, weil die Seiten gleich bleiben.“', zh: '“把四边形压斜时，边长不变，所以面积也不变。”', en: '"Pushing it askew keeps the area, because the sides stay the same."' },
      fix: { de: 'Drückst du ein Quadrat zur Raute, bleibt die Grundseite 4 cm lang, aber die Höhe wird kleiner. Also wird auch die Fläche kleiner.', zh: '把正方形压成菱形时，底边仍是 4 cm，但高变小了，所以面积也变小了。', en: 'When you push a square into a rhombus, the base stays 4 cm, but the height gets smaller. So the area gets smaller too.' }
    }
  ],
  life: {
    de: `Ein Gartentor aus Latten bekommt oft eine schräge Strebe: Sie macht aus dem beweglichen Viereck zwei Dreiecke, und das Tor kann nicht mehr schief werden. Ein Scherengitter dagegen soll sich bewegen: Seine Rauten lassen sich zusammenschieben. Beim klassischen Papierdrachen kreuzen sich die beiden Leisten rechtwinklig; sie sind die Diagonalen.

In der nächsten Lektion, „Scherung: Kartenstapel, Parallelogramm und Dreieck“, verschiebst du Figuren so, dass Grundseite und Höhe gleich bleiben.`,
    zh: `木条做的院门常常加一根斜撑：它把能活动的四边形分成两个三角形，门就不会歪斜了。伸缩栅栏则正需要活动：它的一个个菱形可以收拢起来。传统的菱形风筝上，两根骨架垂直交叉，它们就是对角线。

下一课《错切：卡片叠、平行四边形和三角形》中，你将保持底和高不变，让图形发生错位。`,
    en: `A garden gate made of slats often gets a slanting brace: it turns the movable quadrilateral into two triangles, so the gate can no longer sag askew. A folding lattice gate, on the other hand, is meant to move: its rhombuses can be pushed together. In a classic paper kite the two sticks cross at right angles; they are the diagonals.

In the next lesson, "Shearing: a stack of cards, parallelogram and triangle", you shift figures while base and height stay the same.`
  },
  quiz: [
    {
      q: { de: 'Ein Gelenkviereck hat vier gleich lange Stäbe. Du änderst den Winkel bei A von 90° auf 60°. Was bleibt gleich?', zh: '一个活动四边形的四根木条一样长。把 A 处的角从 90° 改为 60°，什么保持不变？', en: 'A hinged quadrilateral has four equally long rods. You change the angle at A from 90° to 60°. What stays the same?' },
      options: [
        { de: 'Die Diagonalen stehen senkrecht aufeinander.', zh: '对角线互相垂直。', en: 'The diagonals are perpendicular.' },
        { de: 'Die Diagonalen sind gleich lang.', zh: '对角线等长。', en: 'The diagonals are equally long.' },
        { de: 'Der Flächeninhalt.', zh: '面积。', en: 'The area.' }
      ],
      answer: 0,
      explain: { de: 'Das Viereck bleibt eine Raute. Die Diagonalen werden verschieden lang, und die Höhe und damit die Fläche werden kleiner.', zh: '它仍然是菱形。两条对角线变得不一样长，高和面积则变小。', en: 'It remains a rhombus. The diagonals become different in length, and the height and therefore the area get smaller.' }
    },
    {
      q: { de: 'Ein Parallelogramm, das kein Rechteck ist: Was weißt du über seine Diagonalen, wenn die Seiten 6 cm und 4 cm lang sind?', zh: '一个边长为 6 cm 和 4 cm、但不是长方形的平行四边形，它的对角线有什么特点？', en: 'A parallelogram with sides 6 cm and 4 cm that is not a rectangle: what do you know about its diagonals?' },
      options: [
        { de: 'Sie sind verschieden lang.', zh: '它们不一样长。', en: 'They have different lengths.' },
        { de: 'Sie sind gleich lang.', zh: '它们一样长。', en: 'They are equally long.' },
        { de: 'Sie stehen senkrecht aufeinander.', zh: '它们互相垂直。', en: 'They are perpendicular.' }
      ],
      answer: 0,
      explain: { de: 'Jede Diagonale bildet mit einer 6-cm- und einer 4-cm-Seite ein Dreieck. Ohne rechten Winkel liegt die eine einem stumpfen, die andere einem spitzen Winkel gegenüber. Die erste ist länger. Senkrecht wären sie nur bei vier gleich langen Seiten.', zh: '每条对角线都与一条 6 cm 边和一条 4 cm 边组成三角形。没有直角时，一条对角线对着钝角，另一条对着锐角，前者更长。只有四边都相等时，对角线才会垂直。', en: 'Each diagonal forms a triangle with a 6 cm side and a 4 cm side. Without a right angle, one diagonal lies opposite an obtuse angle and the other opposite an acute one. The first is longer. They would be perpendicular only with four equal sides.' }
    },
    {
      q: { de: 'An einem Viereckrahmen aus vier Latten mit Gelenken soll nichts mehr wackeln (alles in einer Ebene). Was genügt?', zh: '四根木条用铰链连成一个框架，只在一个平面内活动。怎样做就能让它不再晃动？', en: 'A frame of four slats with hinges, moving only in one plane, should no longer wobble. What is enough?' },
      options: [
        { de: 'Eine Strebe entlang einer Diagonalen.', zh: '沿一条对角线加一根斜撑。', en: 'A brace along one diagonal.' },
        { de: 'Alle vier Latten gleich lang machen.', zh: '让四根木条一样长。', en: 'Making all four slats equally long.' },
        { de: 'Gegenüberliegende Latten gleich lang machen.', zh: '让对边的木条一样长。', en: 'Making opposite slats equally long.' }
      ],
      answer: 0,
      explain: { de: 'Die Strebe teilt den Rahmen in zwei Dreiecke, und jedes ist durch seine drei Seiten festgelegt. Gleich lange Latten lassen die Winkel weiter frei.', zh: '斜撑把框架分成两个三角形，每个三角形都由三条边确定。仅仅让木条相等，角仍然可以变化。', en: 'The brace splits the frame into two triangles, each fixed by its three sides. Equal slats still leave the angles free.' }
    }
  ],
  ledger: [
    { v: 6.9, calc: () => 8 * Math.cos(Math.PI / 6), note: 'rhombus 60°: e' },
    { v: 4, calc: () => 8 * Math.sin(Math.PI / 6), note: 'rhombus 60°: f' },
    { v: 7.2, calc: () => Math.hypot(6, 4), note: 'rectangle diagonals' },
    { v: 8.7, calc: () => Math.sqrt(52 + 48 * Math.cos(Math.PI / 3)), note: 'parallelogram 60°: e' },
    { v: 5.3, calc: () => Math.sqrt(52 - 48 * Math.cos(Math.PI / 3)), note: 'parallelogram 60°: f' },
    { v: 5.7, calc: () => Math.hypot(4, 4), note: 'square diagonal' },
    { v: 8, calc: () => 3 * Math.cos(2 * Math.PI / 9) + Math.sqrt(36 - Math.pow(3 * Math.sin(2 * Math.PI / 9), 2)), note: 'kite 80°: e (one decimal: 8.0)' },
    { v: 3.9, calc: () => 6 * Math.sin(2 * Math.PI / 9), note: 'kite 80°: f' }
  ]
});
