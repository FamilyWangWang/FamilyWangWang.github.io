/* G-B10 · Wissen: Die Mittelsenkrechte / 垂直平分线 / The perpendicular bisector */
Lab.deep({
  id: 'G-B10',
  lead: {
    de: 'Alle Punkte, die von A und B **gleich weit** entfernt sind, liegen auf der **Mittelsenkrechten** von AB. Bei einem Dreieck treffen sich die drei Mittelsenkrechten in einem Punkt, der von allen drei Ecken gleich weit entfernt ist.',
    zh: '所有到 A 和 B **距离相等**的点都在 AB 的**垂直平分线**上。在三角形中，三条垂直平分线交于一点，这个点到三个顶点的距离相等。',
    en: 'All points that are **equally far** from A and B lie on the **perpendicular bisector** of AB. In a triangle, the three perpendicular bisectors meet in one point, which is equally far from all three corners.'
  },
  seen: {
    de: `Im Lageplan stehen drei Häuser A, B und C. A und B liegen auf gleicher Höhe, 80 m voneinander entfernt. Den Spielplatz P hast du mit „Spielplatz: Ost–West“ und „Spielplatz: Süd–Nord“ verschoben. Darunter standen die drei Abstände.

Zuerst hast du vorhergesagt, wo alle Punkte mit gleichem Abstand zu A und B liegen: auf der Senkrechten durch die Mitte von AB. Dann hast du P auf dieser Linie so weit nach Norden gesetzt wie möglich. Zum Schluss hast du den Punkt gesucht, der von allen drei Häusern gleich weit entfernt ist.

<table><tr><th>Lage von P</th><th>zu A</th><th>zu B</th><th>zu C</th></tr><tr><td>Start: 20 m Ost, 20 m Nord</td><td>72,1 m</td><td>44,7 m</td><td>20 m</td></tr><tr><td>Mitte, 40 m Nord</td><td>72,1 m</td><td>72,1 m</td><td>20 m</td></tr><tr><td>Mitte (0 | 0)</td><td>44,7 m</td><td>44,7 m</td><td>44,7 m</td></tr></table>

In der zweiten Zeile ist es für A und B gerecht, für C aber nicht. Erst bei (0 | 0) müssen alle drei Familien gleich weit laufen (Luftlinie). Danach zeigte das Labor in Grün die Mittelsenkrechten und einen Kreis um (0 | 0), der durch A, B und C geht.`,
    zh: `位置图上有三栋房子 A、B、C。A 和 B 在同一水平线上，相距 80 m。你用“游乐场：东西”和“游乐场：南北”移动游乐场 P，下面显示三个距离。

你先预测了到 A 和 B 距离相等的点在哪里：在经过 AB 中点的垂线上。然后你把 P 沿这条线尽量往北放。最后你找出了到三栋房子距离都相等的点。

<table><tr><th>P 的位置</th><th>到 A</th><th>到 B</th><th>到 C</th></tr><tr><td>起点：东 20 m，北 20 m</td><td>72.1 m</td><td>44.7 m</td><td>20 m</td></tr><tr><td>正中，北 40 m</td><td>72.1 m</td><td>72.1 m</td><td>20 m</td></tr><tr><td>中心 (0 | 0)</td><td>44.7 m</td><td>44.7 m</td><td>44.7 m</td></tr></table>

第二行的位置对 A 和 B 公平，对 C 却不公平。只有在 (0 | 0) 处，三家走的路才一样远（按直线距离）。之后实验室用绿色显示了垂直平分线，以及一个以 (0 | 0) 为圆心、经过 A、B、C 的圆。`,
    en: `The site plan shows three houses A, B and C. A and B are level with each other, 80 m apart. You moved the playground P with "Playground: east–west" and "Playground: south–north". The three distances were shown below.

First you predicted where all points with equal distance to A and B are: on the perpendicular through the midpoint of AB. Then you put P as far north on this line as possible. Finally you looked for the point that is equally far from all three houses.

<table><tr><th>Position of P</th><th>to A</th><th>to B</th><th>to C</th></tr><tr><td>start: 20 m east, 20 m north</td><td>72.1 m</td><td>44.7 m</td><td>20 m</td></tr><tr><td>middle, 40 m north</td><td>72.1 m</td><td>72.1 m</td><td>20 m</td></tr><tr><td>centre (0 | 0)</td><td>44.7 m</td><td>44.7 m</td><td>44.7 m</td></tr></table>

In the second row it is fair for A and B, but not for C. Only at (0 | 0) do all three families walk equally far (as the crow flies). After that the lab showed in green the perpendicular bisectors and a circle around (0 | 0) through A, B and C.`
  },
  why: {
    de: `Die **Mittelsenkrechte** von AB geht durch die Mitte M der Strecke und steht senkrecht auf ihr.

**Warum sind ihre Punkte gerecht?** Nimm einen Punkt P auf ihr. Falte das Blatt entlang der Mittelsenkrechten. Weil die Linie senkrecht auf AB steht, fällt die eine Hälfte der Strecke auf die andere. Weil M in der Mitte liegt, landet A genau auf B. P liegt auf der Faltlinie und bleibt liegen. Also passt die Strecke PA genau auf PB: **PA = PB**.

**Gibt es noch andere solche Punkte?** Nein. Ist PA = PB und P nicht gerade M, dann verbinde P mit M. Die Dreiecke PMA und PMB haben drei gleich lange Seiten, sie sind also deckungsgleich (SSS). Darum sind die beiden Winkel bei M gleich groß. Zusammen ergeben sie 180°, jeder ist also 90°. P liegt damit auf der Mittelsenkrechten.

**Warum treffen sich alle drei in einem Punkt?** Die Mittelsenkrechten von AB und BC schneiden sich in einem Punkt S, denn A, B und C liegen nicht auf einer Geraden. Dort gilt SA = SB und SB = SC. Also ist auch SA = SC. Dann muss S auch auf der Mittelsenkrechten von AC liegen. Ein Kreis um S mit dem Radius SA geht durch alle drei Ecken: der **Umkreis**.

**Mit Zirkel und Lineal:** Zeichne um A und um B Kreise mit demselben Radius, größer als die halbe Strecke AB. Die Gerade durch die beiden Schnittpunkte ist die Mittelsenkrechte.`,
    zh: `AB 的**垂直平分线**经过线段的中点 M，并且垂直于线段。

**为什么它上面的点是公平的？** 在线上取一点 P。沿垂直平分线把纸对折。因为这条线垂直于 AB，线段的一半会落在另一半上。因为 M 是中点，A 正好落在 B 上。P 在折痕上，位置不动。所以线段 PA 与 PB 完全重合：**PA = PB**。

**还有别的这样的点吗？** 没有。如果 PA = PB，而且 P 不是 M，就连接 P 和 M。三角形 PMA 与 PMB 的三条边分别相等，所以它们全等（SSS）。因此 M 处的两个角相等。两角合起来是 180°，所以各是 90°。于是 P 在垂直平分线上。

**为什么三条线交于一点？** AB 和 BC 的垂直平分线相交于一点 S，因为 A、B、C 不在同一直线上。在 S 处有 SA = SB，SB = SC，所以 SA = SC。那么 S 一定也在 AC 的垂直平分线上。以 S 为圆心、SA 为半径的圆经过三个顶点，这就是**外接圆**。

**用圆规和直尺：** 分别以 A、B 为圆心画半径相同的圆，半径要大于 AB 的一半。经过两个交点的直线就是垂直平分线。`,
    en: `The **perpendicular bisector** of AB passes through the midpoint M of the segment and is perpendicular to it.

**Why are its points fair?** Take a point P on it. Fold the sheet along the perpendicular bisector. Because the line is perpendicular to AB, one half of the segment falls onto the other. Because M is in the middle, A lands exactly on B. P lies on the fold and stays put. So the segment PA fits exactly onto PB: **PA = PB**.

**Are there other such points?** No. If PA = PB and P is not M itself, join P to M. The triangles PMA and PMB have three pairs of equal sides, so they are congruent (SSS). Therefore the two angles at M are equal. Together they make 180°, so each is 90°. So P lies on the perpendicular bisector.

**Why do all three meet in one point?** The perpendicular bisectors of AB and BC cross in a point S, because A, B and C do not lie on one straight line. There SA = SB and SB = SC. So SA = SC too. Then S must also lie on the perpendicular bisector of AC. A circle around S with radius SA passes through all three corners: the **circumcircle**.

**With compass and ruler:** draw circles of the same radius around A and around B, larger than half of AB. The straight line through the two crossing points is the perpendicular bisector.`
  },
  mistakes: [
    {
      claim: { de: '„Nur die Mitte von AB ist von A und B gleich weit entfernt.“', zh: '“只有 AB 的中点到 A 和 B 距离相等。”', en: '"Only the midpoint of AB is equally far from A and B."' },
      fix: {
        de: 'Die Mitte ist nur einer von unendlich vielen solchen Punkten. Auch (0 | 40 m) ist von A und B je 72,1 m entfernt, obwohl der Punkt weit von AB weg liegt.',
        zh: '中点只是无数个这样的点中的一个。(0 | 40 m) 离 AB 很远，它到 A 和 B 也都是 72.1 m。',
        en: 'The midpoint is only one of infinitely many such points. (0 | 40 m) is also 72.1 m from both A and B, although it is far from AB.'
      }
    },
    {
      claim: { de: '„Die Mittelsenkrechte von AB geht immer durch die Ecke C.“', zh: '“AB 的垂直平分线总是经过顶点 C。”', en: '"The perpendicular bisector of AB always passes through corner C."' },
      fix: {
        de: 'Nur wenn C von A und B gleich weit entfernt ist. Im Labor liegt C 20 m östlich der Mittelsenkrechten von AB.',
        zh: '只有当 C 到 A 和 B 距离相等时才会经过。实验室里的 C 位于 AB 垂直平分线以东 20 m。',
        en: 'Only if C is equally far from A and B. In the lab, C is 20 m east of the perpendicular bisector of AB.'
      }
    },
    {
      claim: { de: '„Der gerechte Punkt hat auch den kürzesten Gesamtweg.“', zh: '“公平点的总路程也最短。”', en: '"The fair point also has the shortest total distance."' },
      fix: {
        de: 'Bei (0 | 0) sind es zusammen etwa 134 m. Stellst du P 10 m nach Osten, sind es nur etwa 131 m, aber dann ist es nicht mehr gerecht.',
        zh: '在 (0 | 0) 处，三段路合计约 134 m。把 P 向东移 10 m，合计只有约 131 m，但这样就不公平了。',
        en: 'At (0 | 0) the three distances add up to about 134 m. Move P 10 m east and they add up to only about 131 m, but then it is no longer fair.'
      }
    },
    {
      claim: { de: '„Der Umkreismittelpunkt liegt immer im Dreieck.“', zh: '“外接圆圆心总在三角形内部。”', en: '"The circumcentre always lies inside the triangle."' },
      fix: {
        de: 'Bei spitzwinkligen Dreiecken wie im Labor liegt er innen. Bei einem rechtwinkligen Dreieck liegt er in der Mitte der längsten Seite, bei einem stumpfwinkligen außerhalb.',
        zh: '像实验室里这样的锐角三角形，圆心在内部。直角三角形的圆心在最长边的中点，钝角三角形的圆心在外部。',
        en: 'For acute triangles like the one in the lab it is inside. For a right-angled triangle it lies at the midpoint of the longest side, for an obtuse one outside.'
      }
    }
  ],
  life: {
    de: `**Grenze zwischen zwei Orten:** Zwei Feuerwachen stehen in A und B. Welche ist in Luftlinie näher? Die Mittelsenkrechte von AB ist die Grenze: Auf der Seite von A ist A näher, auf der anderen Seite B.

**Falten:** Markiere zwei Punkte auf einem Blatt und falte einen genau auf den anderen. Die Faltkante ist die Mittelsenkrechte.

**Mittelpunkt wiederfinden:** Von einem runden Teller ist nur eine Scherbe mit einem Stück Rand übrig? Markiere drei Punkte auf dem Rand, verbinde sie durch zwei Strecken und zeichne zu beiden die Mittelsenkrechte. Sie treffen sich im Mittelpunkt, und du kennst den Radius.

Als Nächstes folgt **Der Inkreis: der größte Pool im Dreiecksgarten**.`,
    zh: `**两地之间的分界线：** 两个消防站位于 A 和 B。按直线距离，哪一个更近？AB 的垂直平分线就是分界线：在 A 这一侧 A 更近，在另一侧 B 更近。

**折纸：** 在纸上标两个点，把一个点正好折到另一个点上，折痕就是垂直平分线。

**找回圆心：** 一个圆盘子只剩下带一段边缘的碎片？在边缘上标三个点，连成两条线段，分别画出它们的垂直平分线。它们交于圆心，你就知道半径了。

下一课是**内切圆：三角形花园里最大的水池**。`,
    en: `**Border between two places:** two fire stations are at A and B. Which one is closer as the crow flies? The perpendicular bisector of AB is the border: on A's side A is closer, on the other side B.

**Folding:** mark two points on a sheet and fold one exactly onto the other. The crease is the perpendicular bisector.

**Finding a lost centre:** only a shard with a piece of the rim is left of a round plate? Mark three points on the rim, join them with two segments and draw the perpendicular bisector of each. They meet at the centre, and you know the radius.

Next comes **The incircle: the largest pool in a triangular garden**.`
  },
  quiz: [
    {
      q: { de: 'Ein Punkt P ist von A 50 m und von B 50 m entfernt. Was weißt du sicher?', zh: '点 P 到 A 是 50 m，到 B 也是 50 m。可以肯定什么？', en: 'A point P is 50 m from A and 50 m from B. What do you know for sure?' },
      options: [
        { de: 'P liegt auf der Mittelsenkrechten von AB.', zh: 'P 在 AB 的垂直平分线上。', en: 'P lies on the perpendicular bisector of AB.' },
        { de: 'P ist die Mitte von AB.', zh: 'P 是 AB 的中点。', en: 'P is the midpoint of AB.' },
        { de: 'P liegt auf der Strecke AB.', zh: 'P 在线段 AB 上。', en: 'P lies on the segment AB.' }
      ],
      answer: 0,
      explain: { de: 'Gleicher Abstand zu A und B heißt: P liegt auf der Mittelsenkrechten. Ob P auch auf AB liegt, hängt von der Länge von AB ab.', zh: '到 A、B 距离相等，说明 P 在垂直平分线上。P 是否在 AB 上，取决于 AB 的长度。', en: 'Equal distance to A and B means P is on the perpendicular bisector. Whether it is also on AB depends on the length of AB.' }
    },
    {
      q: { de: 'P ist 60 m von A und 40 m von B entfernt. Wo liegt P?', zh: 'P 到 A 是 60 m，到 B 是 40 m。P 在哪里？', en: 'P is 60 m from A and 40 m from B. Where is P?' },
      options: [
        { de: 'auf der Seite der Mittelsenkrechten, auf der B liegt', zh: '在垂直平分线靠 B 的一侧', en: 'on the side of the perpendicular bisector where B is' },
        { de: 'auf der Seite der Mittelsenkrechten, auf der A liegt', zh: '在垂直平分线靠 A 的一侧', en: 'on the side of the perpendicular bisector where A is' },
        { de: 'genau auf der Mittelsenkrechten', zh: '正好在垂直平分线上', en: 'exactly on the perpendicular bisector' }
      ],
      answer: 0,
      explain: { de: 'P ist näher an B. Näher an B sind genau die Punkte auf der Seite von B.', zh: 'P 离 B 更近。离 B 更近的点正是 B 那一侧的点。', en: 'P is closer to B. The points closer to B are exactly those on B\'s side.' }
    },
    {
      q: { de: 'Die Mittelsenkrechten von AB und BC eines Dreiecks schneiden sich in S. SA ist 25 m lang. Wie lang ist SC?', zh: '三角形中 AB 和 BC 的垂直平分线交于 S。SA 长 25 m。SC 长多少？', en: 'The perpendicular bisectors of AB and BC of a triangle meet in S. SA is 25 m long. How long is SC?' },
      options: [
        { de: '25 m', zh: '25 m', en: '25 m' },
        { de: '50 m', zh: '50 m', en: '50 m' },
        { de: '12,5 m', zh: '12.5 m', en: '12.5 m' }
      ],
      answer: 0,
      explain: { de: 'SA = SB und SB = SC, also SA = SC = 25 m.', zh: 'SA = SB 且 SB = SC，所以 SA = SC = 25 m。', en: 'SA = SB and SB = SC, so SA = SC = 25 m.' }
    }
  ],
  ledger: [
    { v: 72.1, calc: () => Math.round(Math.hypot(4, 6) * 100) / 10, note: 'PA at (0|40 m) and at start' },
    { v: 44.7, calc: () => Math.round(Math.hypot(4, 2) * 100) / 10, note: 'circumradius; PB at start' },
    { v: 20, calc: () => Math.hypot(2, 0) * 10, note: 'PC at (0|40 m); C east of bisector' },
    { v: 80, calc: () => (4 - -4) * 10, note: 'AB' },
    { v: 40, calc: () => 4 * 10, note: 'P north' },
    { v: 134, calc: () => Math.round(3 * Math.hypot(4, 2) * 10), note: 'total at (0|0)' },
    { v: 131, calc: () => Math.round((Math.hypot(5, 2) + Math.hypot(3, 2) + Math.hypot(1, 4)) * 10), note: 'total at (10 m|0)' },
    { v: 180, calc: () => 90 + 90, note: 'angles at M' }
  ]
});
