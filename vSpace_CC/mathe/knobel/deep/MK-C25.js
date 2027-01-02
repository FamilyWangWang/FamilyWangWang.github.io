/* MK-C25 · Wissen: Neun Punkte, ein Kreis, eine Gerade */
Lab.deep({
  id: 'MK-C25',
  lead: {
    de: 'Seitenmitten, Höhenfüße und die Mitten zwischen Ecken und Höhenschnittpunkt haben scheinbar nichts miteinander zu tun. Trotzdem liegen alle neun auf einem Kreis. Der Beweis braucht nur Mittellinien und Thales.',
    zh: '边的中点、垂足、顶点与垂心连线的中点，看上去互不相干，却九点共圆。证明只需要中位线和泰勒斯定理。',
    en: 'Midpoints of sides, feet of altitudes and the midpoints between corners and the orthocentre seem to have nothing to do with each other. Yet all nine lie on one circle. The proof needs only midlines and Thales.'
  },
  seen: {
    de: '<table><tr><th>C bei A = (0 | 0), B = (10 | 0)</th><th>verschiedene Punkte</th><th>Umkreisradius</th><th>kleiner Radius</th></tr><tr><td>(3 | 7)</td><td>9</td><td>5,39</td><td>2,69</td></tr><tr><td>(6 | 8)</td><td>9</td><td>5,59</td><td>2,80</td></tr><tr><td>(5 | 7), gleichschenklig</td><td>8</td><td>5,29</td><td>2,64</td></tr><tr><td>(2 | 4), rechtwinklig</td><td>5</td><td>5</td><td>2,5</td></tr></table>',
    zh: '<table><tr><th>A = (0, 0)、B = (10, 0) 时的 C</th><th>不同的点</th><th>外接圆半径</th><th>小圆半径</th></tr><tr><td>(3, 7)</td><td>9</td><td>5.39</td><td>2.69</td></tr><tr><td>(6, 8)</td><td>9</td><td>5.59</td><td>2.80</td></tr><tr><td>(5, 7)，等腰</td><td>8</td><td>5.29</td><td>2.64</td></tr><tr><td>(2, 4)，直角</td><td>5</td><td>5</td><td>2.5</td></tr></table>',
    en: '<table><tr><th>C for A = (0, 0), B = (10, 0)</th><th>different points</th><th>circumradius</th><th>small radius</th></tr><tr><td>(3, 7)</td><td>9</td><td>5.39</td><td>2.69</td></tr><tr><td>(6, 8)</td><td>9</td><td>5.59</td><td>2.80</td></tr><tr><td>(5, 7), isosceles</td><td>8</td><td>5.29</td><td>2.64</td></tr><tr><td>(2, 4), right-angled</td><td>5</td><td>5</td><td>2.5</td></tr></table>'
  },
  why: {
    de: '**Warum entsteht ein Rechteck?** Nimm die Mitten von AC und BC und die Mitten von HA und HB. Im Dreieck ABC verbindet eine Mittellinie die Mitten von AC und BC, sie ist parallel zu AB und halb so lang. Im Dreieck ABH gilt dasselbe für die Mitten von HA und HB. Die beiden anderen Seiten des Vierecks sind Mittellinien in den Dreiecken AHC und BHC, also parallel zu CH. Nun steht CH als Teil einer Höhe senkrecht auf AB. Damit sind alle vier Winkel rechte.\n\n**Warum haben drei Rechtecke denselben Kreis?** Jedes Rechteck besitzt einen Umkreis, und seine beiden Diagonalen sind Durchmesser. Eine Diagonale verbindet immer eine Seitenmitte mit dem gegenüberliegenden grünen Punkt. Es gibt nur drei solche Strecken, und je zwei Rechtecke teilen sich eine davon. Ein gemeinsamer Durchmesser bedeutet: derselbe Kreis. So liegen sechs Punkte auf einem Kreis.\n\n**Wie kommen die Höhenfüße dazu?** Der Fußpunkt der Höhe von C liegt auf AB, ebenso die Mitte von AB. Der grüne Punkt auf HC liegt auf der Höhe. Von diesem Fußpunkt aus sieht man also den Durchmesser unter 90°. Nach der Umkehrung des Thales liegt er auf dem Kreis. Für die beiden anderen geht es genauso. Fällt er mit der Seitenmitte zusammen, ist nichts zu zeigen.\n\n**Warum sind es manchmal weniger als neun?** Bei CA = CB ist die Höhe von C zugleich die Seitenhalbierende, also fallen zwei Punkte zusammen: 9 − 1 = 8. Im gleichseitigen Dreieck passiert das dreimal: 9 − 3 = 6. Im rechtwinkligen Dreieck ist H die Ecke C selbst. Dort liegen zwei Höhenfüße und ein grüner Punkt aufeinander, und die beiden übrigen grünen Punkte sind Seitenmitten. Es bleiben 5, und wenn das Dreieck auch noch gleichschenklig ist, nur 4. Der Satz gilt weiter, man zählt nur doppelte Punkte einmal.\n\n**Warum ist der kleine Radius die Hälfte?** Das Dreieck der drei Seitenmitten hat genau halb so lange Seiten wie ABC und dieselben Winkel. Sein Umkreis ist darum halb so groß. Dieser Umkreis ist unser Kreis, denn durch drei Punkte geht nur einer.\n\n**Warum liegen U, S und H auf einer Geraden?** Strecke das Dreieck vom Schwerpunkt S aus mit dem Faktor −½. Dann fällt jede Ecke auf die Mitte der Gegenseite. Aus einer Höhe wird eine Senkrechte durch eine Seitenmitte, also eine Mittelsenkrechte. Somit wandert der Höhenschnittpunkt H auf den Umkreismittelpunkt U. Bei einer Streckung liegen Punkt, Bild und Zentrum auf einer Geraden, und hier ist SH doppelt so lang wie SU. Dieselbe Streckung macht aus dem Umkreis den kleinen Kreis und aus U dessen Mittelpunkt N. Deshalb liegt auch N auf der Geraden, genau in der Mitte zwischen U und H.\n\n**Was sagt das Beispiel mit C = (3 | 7)?** Hier ist U = (5 | 2) und H = (3 | 3). Die Mitte ist N = (4 | 2,5). Der Abstand von N zur Mitte von AB, also zu (5 | 0), ist √(1 + 6,25) = 2,69. Der Abstand von N zum Höhenfuß (3 | 0) ist ebenso √(1 + 6,25). Man kann den Satz also an jedem Beispiel nachrechnen, bewiesen ist er damit aber nicht.\n\n**Musterlösung: H an einer Seite spiegeln.** „ABC ist spitzwinklig, H der Höhenschnittpunkt. Zeige: Spiegelt man H an AB, liegt das Bild H′ auf dem Umkreis. Der Winkel bei B heißt β. Die Höhe von A steht senkrecht auf BC, also ist der Winkel BAH = 90° − β. Durch die Spiegelung ist auch der Winkel BAH′ = 90° − β. Die Höhe von C steht senkrecht auf AB, und H′ liegt auf ihrer Verlängerung. Also ist der Winkel BCH′ = 90° − β. Von A und von C aus sieht man die Strecke BH′ unter demselben Winkel, und beide liegen auf derselben Seite der Geraden BH′. Nach der Umkehrung des Umfangswinkelsatzes liegen A, C, B und H′ auf einem Kreis.“\n\nDaraus folgt sogar ein zweiter Beweis. Verkleinert man den Umkreis von H aus auf die Hälfte, wandert H′ auf den Höhenfuß, und die Ecken wandern auf die grünen Punkte.',
    zh: '**为什么会出现长方形？** 取 AC、BC 的中点，以及 HA、HB 的中点。在三角形 ABC 中，连接 AC、BC 中点的是中位线，平行于 AB，长度是它的一半。在三角形 ABH 中，HA、HB 的中点也一样。这个四边形的另外两条边是三角形 AHC 和 BHC 的中位线，所以平行于 CH。而 CH 是高的一部分，垂直于 AB。因此四个角都是直角。\n\n**为什么三个长方形在同一个圆上？** 每个长方形都有外接圆，两条对角线都是直径。每条对角线总是连接一边的中点和对面的绿点。这样的线段只有三条，每两个长方形共用一条。公共的直径意味着同一个圆。于是六个点在一个圆上。\n\n**垂足怎么也在圆上？** C 处高的垂足在 AB 上，AB 的中点也在 AB 上，而 HC 上的绿点在高上。所以从垂足看这条直径，张角是 90°。由泰勒斯定理的逆定理，它在圆上。另外两个同理。如果垂足与中点重合，就不用证明了。\n\n**为什么有时不到九个？** CA = CB 时，C 处的高同时是中线，两个点重合：9 − 1 = 8。等边三角形中这种情况发生三次：9 − 3 = 6。直角三角形中，H 就是顶点 C，两个垂足和一个绿点在那里重合，其余两个绿点就是边的中点，只剩 5 个；如果同时还等腰，就只有 4 个。定理仍然成立，只是重合的点只算一次。\n\n**为什么小圆半径是一半？** 三个中点构成的三角形，边长正好是 ABC 的一半，角相同，所以它的外接圆也小一半。这个外接圆就是我们的圆，因为过三点只有一个圆。\n\n**为什么 U、S、H 在一条直线上？** 以重心 S 为中心，用比 −½ 作位似变换。每个顶点落到对边的中点。高变成过边中点的垂线，也就是垂直平分线。所以垂心 H 落到外心 U。位似变换中，点、像和中心共线，这里 SH 是 SU 的两倍。同一个变换把外接圆变成小圆，把 U 变成小圆的圆心 N。所以 N 也在这条直线上，正好是 U 和 H 的中点。\n\n**C = (3, 7) 的例子说明什么？** 这时 U = (5, 2)，H = (3, 3)，中点 N = (4, 2.5)。N 到 AB 中点 (5, 0) 的距离是 √(1 + 6.25) = 2.69，到垂足 (3, 0) 的距离也是 √(1 + 6.25)。每个例子都可以这样验算，但这并不等于证明。\n\n**标准解答：把 H 对一条边作对称。** “ABC 是锐角三角形，H 是垂心。证明：H 关于 AB 的对称点 H′ 在外接圆上。设 B 处的角为 β。A 处的高垂直于 BC，所以角 BAH = 90° − β。由对称，角 BAH′ 也是 90° − β。C 处的高垂直于 AB，H′ 在它的延长线上，所以角 BCH′ = 90° − β。从 A 和从 C 看线段 BH′，张角相同，而且两点在直线 BH′ 的同一侧。由圆周角定理的逆定理，A、C、B、H′ 共圆。”\n\n由此还能得到第二个证明：以 H 为中心把外接圆缩小一半，H′ 落到垂足，顶点落到绿点。',
    en: '**Why does a rectangle arise?** Take the midpoints of AC and BC and the midpoints of HA and HB. In the triangle ABC a midline connects the midpoints of AC and BC, it is parallel to AB and half as long. In the triangle ABH the same holds for the midpoints of HA and HB. The two other sides of the quadrilateral are midlines in the triangles AHC and BHC, so parallel to CH. Now CH, as part of an altitude, is perpendicular to AB. Hence all four angles are right angles.\n\n**Why do three rectangles have the same circle?** Every rectangle has a circumcircle, and its two diagonals are diameters. A diagonal always connects the midpoint of a side with the green point opposite. There are only three such segments, and any two rectangles share one of them. A common diameter means: the same circle. So six points lie on one circle.\n\n**How do the feet of the altitudes join in?** The foot of the altitude from C lies on AB, and so does the midpoint of AB. The green point on HC lies on the altitude. So from this foot the diameter is seen at 90°. By the converse of Thales it lies on the circle. For the two others it works in the same way. If it coincides with the midpoint of the side, there is nothing to show.\n\n**Why are there sometimes fewer than nine?** For CA = CB the altitude from C is also the median, so two points coincide: 9 − 1 = 8. In the equilateral triangle this happens three times: 9 − 3 = 6. In the right-angled triangle H is the corner C itself. There two feet and one green point lie on top of each other, and the two remaining green points are midpoints of sides. 5 remain, and if the triangle is isosceles as well, only 4. The theorem still holds, you just count coinciding points once.\n\n**Why is the small radius one half?** The triangle of the three midpoints has sides exactly half as long as ABC and the same angles. So its circumcircle is half as large. This circumcircle is our circle, because only one passes through three points.\n\n**Why do U, S and H lie on one line?** Enlarge the triangle from the centroid S with the factor −½. Then every corner falls on the midpoint of the opposite side. An altitude becomes a perpendicular through the midpoint of a side, so a perpendicular bisector. Hence the orthocentre H moves to the circumcentre U. In an enlargement point, image and centre lie on one line, and here SH is twice as long as SU. The same enlargement turns the circumcircle into the small circle and U into its centre N. That is why N lies on the line too, exactly in the middle between U and H.\n\n**What does the example with C = (3, 7) say?** Here U = (5, 2) and H = (3, 3). The midpoint is N = (4, 2.5). The distance from N to the midpoint of AB, so to (5, 0), is √(1 + 6.25) = 2.69. The distance from N to the foot (3, 0) is √(1 + 6.25) as well. So you can check the theorem for every example, but that does not prove it.\n\n**Model solution: reflecting H in a side.** “ABC is acute, H the orthocentre. Show: if H is reflected in AB, the image H′ lies on the circumcircle. The angle at B is called β. The altitude from A is perpendicular to BC, so the angle BAH = 90° − β. By the reflection the angle BAH′ = 90° − β too. The altitude from C is perpendicular to AB, and H′ lies on its extension. So the angle BCH′ = 90° − β. From A and from C the segment BH′ is seen at the same angle, and both lie on the same side of the line BH′. By the converse of the inscribed angle theorem A, C, B and H′ lie on one circle.”\n\nFrom this even a second proof follows. If you shrink the circumcircle from H to one half, H′ moves to the foot of the altitude, and the corners move to the green points.'
  },
  formula: {
    intro: { de: 'In jedem nicht gleichseitigen Dreieck gilt auf der Euler-Geraden:', zh: '在每个非等边三角形的欧拉线上：', en: 'In every non-equilateral triangle, on the Euler line:' },
    eq: { de: 'SH = 2 · US,   UN = NH,   r = R / 2', zh: 'SH = 2 × US，UN = NH，r = R / 2', en: 'SH = 2 · US,   UN = NH,   r = R / 2' },
    read: { de: 'S teilt UH im Verhältnis 1 : 2, N halbiert UH.', zh: 'S 把 UH 分成 1 : 2，N 平分 UH。', en: 'S divides UH in the ratio 1 : 2, N bisects UH.' },
    symbols: [
      ['U, S, H', { de: 'Umkreismittelpunkt, Schwerpunkt, Höhenschnittpunkt', zh: '外心、重心、垂心', en: 'circumcentre, centroid, orthocentre' }],
      ['N', { de: 'Mittelpunkt des Neunpunktekreises', zh: '九点圆的圆心', en: 'centre of the nine-point circle' }],
      ['R, r', { de: 'Umkreisradius und kleiner Radius', zh: '外接圆半径和小圆半径', en: 'circumradius and small radius' }]
    ],
    example: {
      de: 'C = (3 | 7): US = 0,75, SH = 1,49, UH = √5 = 2,24.',
      zh: 'C = (3, 7)：US = 0.75，SH = 1.49，UH = √5 = 2.24。',
      en: 'C = (3, 7): US = 0.75, SH = 1.49, UH = √5 = 2.24.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Neunpunktekreis ist der Inkreis.“', zh: '“九点圆就是内切圆。”', en: '“The nine-point circle is the inscribed circle.”' },
      fix: {
        de: 'Nur im gleichseitigen Dreieck. Sonst schneidet er mindestens eine Seite in zwei verschiedenen Punkten.',
        zh: '只有等边三角形才是。否则它至少与一条边有两个不同的交点。',
        en: 'Only in the equilateral triangle. Otherwise it cuts at least one side in two different points.'
      }
    },
    {
      claim: { de: '„H liegt immer im Dreieck.“', zh: '“H 总在三角形内。”', en: '“H always lies inside the triangle.”' },
      fix: {
        de: 'Nur beim spitzwinkligen Dreieck. Beim stumpfen liegt H außerhalb, der Satz gilt trotzdem.',
        zh: '只有锐角三角形才是。钝角三角形的 H 在外面，定理仍然成立。',
        en: 'Only in the acute triangle. In an obtuse one H lies outside, and the theorem still holds.'
      }
    },
    {
      claim: { de: '„Ich habe es an zehn Dreiecken geprüft, also stimmt es.“', zh: '“我检验了十个三角形，所以成立。”', en: '“I checked it for ten triangles, so it is true.”' },
      fix: {
        de: 'Beispiele zeigen, dass sich ein Beweis lohnt. Er selbst muss für jedes Dreieck gelten.',
        zh: '例子只说明值得去证明，证明必须对每个三角形都成立。',
        en: 'Examples show that a proof is worthwhile. The proof itself must hold for every triangle.'
      }
    }
  ],
  life: {
    de: '**Konstruieren:** Kennt man drei der neun Punkte, kann man den ganzen Kreis zeichnen und die übrigen sechs zur Kontrolle benutzen.\n\n**Programme für Geometrie:** In einem dynamischen Zeichenprogramm bleibt der Kreis beim Ziehen an den neun Punkten hängen. So findet man Vermutungen, die man dann beweist.\n\n**Weitere Berührungen:** Der Kreis berührt außerdem den Inkreis von innen und die drei Ankreise von außen. Das ist der Satz von Feuerbach, sein Beweis ist deutlich schwerer.\n\n**Aufgabe zum Weiterdenken:** Die vier Punkte A, B, C und H sind gleichberechtigt: Wähle drei davon als Dreieck, und der vierte ist dessen Höhenschnittpunkt. Warum? Und was bedeutet das für die Neunpunktekreise dieser vier Dreiecke?',
    zh: '**作图：** 知道九点中的三点，就能画出整个圆，再用其余六点来检验。\n\n**几何软件：** 在动态几何软件里拖动三角形，这个圆始终经过九个点。这样可以发现猜想，再去证明。\n\n**更多的相切：** 这个圆还与内切圆内切，与三个旁切圆外切。这就是费尔巴哈定理，证明要难得多。\n\n**思考题：** A、B、C、H 四点地位平等：任取三点作三角形，第四点就是它的垂心。为什么？这对这四个三角形的九点圆意味着什么？',
    en: '**Constructing:** if you know three of the nine points, you can draw the whole circle and use the other six as a check.\n\n**Geometry programs:** in a dynamic drawing program the circle stays attached to the nine points while you drag. In this way you find conjectures, which you then prove.\n\n**More touching:** the circle also touches the inscribed circle from inside and the three excircles from outside. This is the theorem of Feuerbach, and its proof is much harder.\n\n**A problem to think about:** the four points A, B, C and H have equal rights: choose three of them as a triangle, and the fourth is its orthocentre. Why? And what does this mean for the nine-point circles of these four triangles?'
  },
  quiz: [
    {
      q: {
        de: 'U = (4 | 1) und H = (10 | 7). Wo liegt der Schwerpunkt S?',
        zh: 'U = (4, 1)，H = (10, 7)。重心 S 在哪里？',
        en: 'U = (4, 1) and H = (10, 7). Where is the centroid S?'
      },
      options: [{ de: '(7 | 4)', zh: '(7, 4)', en: '(7, 4)' }, { de: '(6 | 3)', zh: '(6, 3)', en: '(6, 3)' }, { de: '(8 | 5)', zh: '(8, 5)', en: '(8, 5)' }],
      answer: 1,
      explain: { de: 'Ein Drittel des Weges von U nach H. (7 | 4) ist N.', zh: '从 U 到 H 的三分之一处。(7, 4) 是 N。', en: 'One third of the way from U to H. (7, 4) is N.' }
    },
    {
      q: {
        de: 'Ein rechtwinkliges Dreieck hat die Hypotenuse 20. Wie groß ist der Radius seines Neunpunktekreises?',
        zh: '直角三角形的斜边是 20。它的九点圆半径是多少？',
        en: 'A right-angled triangle has the hypotenuse 20. What is the radius of its nine-point circle?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '10', zh: '10', en: '10' }, { de: '20', zh: '20', en: '20' }],
      answer: 0,
      explain: { de: 'Der Umkreisradius ist 10, die Hälfte davon 5.', zh: '外接圆半径是 10，一半是 5。', en: 'The circumradius is 10, half of it is 5.' }
    },
    {
      q: {
        de: 'Warum genügt ein gemeinsamer Durchmesser, damit zwei Rechtecke denselben Umkreis haben?',
        zh: '为什么两个长方形有一条公共直径，就有同一个外接圆？',
        en: 'Why is a common diameter enough for two rectangles to have the same circumcircle?'
      },
      options: [
        { de: 'Weil die Rechtecke dann gleich groß sind.', zh: '因为这时两个长方形一样大。', en: 'Because the rectangles are then equally large.' },
        { de: 'Weil alle Kreise ähnlich sind.', zh: '因为所有的圆都相似。', en: 'Because all circles are similar.' },
        { de: 'Weil ein Durchmesser Mittelpunkt und Radius festlegt.', zh: '因为一条直径确定了圆心和半径。', en: 'Because a diameter fixes the centre and the radius.' }
      ],
      answer: 2,
      explain: { de: 'Seine Mitte ist der Mittelpunkt, seine Hälfte der Radius.', zh: '它的中点是圆心，一半是半径。', en: 'Its midpoint is the centre, half of it the radius.' }
    }
  ],
  ledger: [
    { v: 5.39, calc: () => Math.hypot(5, 2), note: '' },
    { v: 2.69, calc: () => Math.hypot(5, 2) / 2, note: '' },
    { v: 5.59, calc: () => Math.hypot(5, 2.5), note: '' },
    { v: 2.8, calc: () => Math.hypot(5, 2.5) / 2, note: '' },
    { v: 5.29, calc: () => Math.hypot(5, 24 / 14), note: '' },
    { v: 2.64, calc: () => Math.hypot(5, 24 / 14) / 2, note: '' },
    { v: 2.5, calc: () => 5 / 2, note: '' },
    { v: 8, calc: () => 9 - 1, note: '' },
    { v: 6, calc: () => 9 - 3, note: '' },
    { v: 6.25, calc: () => 2.5 ** 2, note: '' },
    { v: 0.75, calc: () => Math.sqrt(5) / 3, note: '' },
    { v: 1.49, calc: () => 2 * Math.sqrt(5) / 3, note: '' },
    { v: 2.24, calc: () => Math.sqrt(5), note: '' }
  ]
});
