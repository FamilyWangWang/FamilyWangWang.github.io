/* G-B17 · Wissen: Schwerpunkt / 重心 / Centroid */
Lab.deep({
  id: 'G-B17',
  lead: {
    de: 'Verbindest du jede Ecke eines Dreiecks mit der Mitte der gegenüberliegenden Seite, erhältst du die drei **Seitenhalbierenden**. Sie treffen sich in einem einzigen Punkt, dem [[schwerpunkt|Schwerpunkt]] S. Genau dort kannst du eine gleichmäßig dicke Dreiecksplatte auf einer Nadelspitze balancieren.',
    zh: '把三角形的每个顶点与对边中点连起来，就得到三条**中线**。它们相交于同一个点，即[[schwerpunkt|重心]] S。一块厚薄均匀的三角板正好能在这一点上用针尖托平。',
    en: 'Join each vertex of a triangle to the midpoint of the opposite side and you get the three **medians**. They meet in one single point, the [[schwerpunkt|centroid]] S. Exactly there you can balance a triangular plate of even thickness on a needle point.'
  },
  seen: {
    de: `Im Labor lag eine Dreiecksplatte mit den Ecken A(0 | 0), B(6 | 0) und C auf einer Nadel. Mit den Reglern „Nadel: x“ und „Nadel: y“ hast du die Spitze der Nadel verschoben. Die Anzeige sagte dir, ob die Platte balanciert oder kippt.

Zuerst war C(3 | 6). In der ersten Aufgabe startete die Nadel bei (1 | 1), und die Platte kippte. Mit „Seitenhalbierende zeigen“ siehst du drei Linien, die sich bei (3 | 2) kreuzen. Dort bleibt die Platte liegen. Danach hast du die Ecke C nach (9 | 6) gelegt. Solche Ergebnisse zeigt die Anzeige:

<table><tr><th>Spitze C</th><th>Nadel</th><th>Ergebnis</th></tr><tr><td>(3 | 6)</td><td>(3 | 3)</td><td>die Platte kippt</td></tr><tr><td>(3 | 6)</td><td>(3 | 2)</td><td>die Platte balanciert</td></tr><tr><td>(9 | 6)</td><td>(3 | 2)</td><td>die Platte kippt</td></tr><tr><td>(9 | 6)</td><td>(5 | 2)</td><td>die Platte balanciert</td></tr></table>

Der Schwerpunkt ist also zur Seite gewandert, aber seine Höhe über AB ist gleich geblieben: 2, ein Drittel der Dreieckshöhe 6.`,
    zh: `实验室里，一块顶点为 A(0 | 0)、B(6 | 0) 和 C 的三角板放在一根针上。你用滑块“针：x”和“针：y”移动针尖，读数会告诉你板是保持平衡还是会倾倒。

起初是 C(3 | 6)。第一个任务里，针一开始在 (1 | 1)，板会倾倒。打开“显示中线”，可以看到三条线在 (3 | 2) 处相交。在那里板能放稳。然后你把顶点 C 移到了 (9 | 6)。读数会给出这样的结果：

<table><tr><th>顶点 C</th><th>针</th><th>结果</th></tr><tr><td>(3 | 6)</td><td>(3 | 3)</td><td>板会倾倒</td></tr><tr><td>(3 | 6)</td><td>(3 | 2)</td><td>板保持平衡</td></tr><tr><td>(9 | 6)</td><td>(3 | 2)</td><td>板会倾倒</td></tr><tr><td>(9 | 6)</td><td>(5 | 2)</td><td>板保持平衡</td></tr></table>

可见重心向旁边移动了，但它在 AB 上方的高度没有变：是 2，即三角形高 6 的三分之一。`,
    en: `In the lab a triangular plate with the vertices A(0 | 0), B(6 | 0) and C lay on a needle. With the sliders "Needle: x" and "Needle: y" you moved the needle point. The readout told you whether the plate balances or tips.

At first it was C(3 | 6). In the first task the needle started at (1 | 1), and the plate tipped. With "Show medians" you see three lines that cross at (3 | 2). There the plate stays put. Then you moved the vertex C to (9 | 6). The readout gives results like these:

<table><tr><th>Apex C</th><th>Needle</th><th>Result</th></tr><tr><td>(3 | 6)</td><td>(3 | 3)</td><td>the plate tips</td></tr><tr><td>(3 | 6)</td><td>(3 | 2)</td><td>the plate balances</td></tr><tr><td>(9 | 6)</td><td>(3 | 2)</td><td>the plate tips</td></tr><tr><td>(9 | 6)</td><td>(5 | 2)</td><td>the plate balances</td></tr></table>

So the centroid moved sideways, but its height above AB stayed the same: 2, one third of the triangle's height 6.`
  },
  why: {
    de: `**Warum liegt der Balancierpunkt auf einer Seitenhalbierenden?** Zerschneide die Platte in Gedanken in sehr schmale Streifen parallel zu AB. Jeder Streifen ist fast ein dünner Stab und balanciert in seiner Mitte. Alle diese Mitten liegen auf der Seitenhalbierenden von C aus. Legst du die Platte mit dieser Linie auf die Kante eines Lineals, ist jeder Streifen für sich im Gleichgewicht, also auch die ganze Platte. Dasselbe gilt für die anderen Ecken. Der Balancierpunkt muss deshalb auf allen drei Linien liegen.

**Warum gehen wirklich alle drei durch einen Punkt?** S sei der Schnittpunkt der Seitenhalbierenden von A und von B. D sei die Mitte von BC. Die Dreiecke ABD und ACD haben gleich lange Grundseiten und dieselbe Höhe, also dieselbe Fläche. Das gilt auch für SBD und SCD. Ziehst du die kleinen von den großen ab, bleibt: ABS und ACS sind gleich groß. Mit der Seitenhalbierenden von B folgt ebenso: ABS und CBS sind gleich groß. Also hat jedes der drei Dreiecke um S **ein Drittel** der Gesamtfläche.

Nun zeichne die Gerade durch C und S. ACS und BCS haben die Seite CS gemeinsam und sind gleich groß. Darum sind A und B gleich weit von dieser Geraden entfernt, und zwar auf verschiedenen Seiten. Sie trifft AB also in der Mitte: Es ist die dritte Seitenhalbierende.

**Warum ein Drittel der Höhe?** ABS hat dieselbe Grundseite AB wie das große Dreieck, aber nur ein Drittel der Fläche. Also ist auch seine Höhe nur ein Drittel.`,
    zh: `**为什么平衡点在中线上？**在想象中把板切成许多与 AB 平行的极窄长条。每一条几乎就是一根细棒，在它的中点处平衡。所有这些中点都在从 C 出发的中线上。把板沿这条线放在直尺的棱上，每一条各自平衡，整块板也就平衡。对另外两个顶点也一样。所以平衡点必须同时在三条线上。

**为什么三条中线真的交于一点？**设 S 是从 A 和从 B 出发的两条中线的交点，D 是 BC 的中点。三角形 ABD 和 ACD 底边相等、高相同，所以面积相等。SBD 和 SCD 也是如此。从大三角形中减去小三角形，就得到：ABS 和 ACS 面积相等。用从 B 出发的中线同样可得：ABS 和 CBS 面积相等。因此 S 周围的三个三角形各占总面积的**三分之一**。

现在画过 C 和 S 的直线。ACS 和 BCS 有公共边 CS，面积又相等，所以 A 和 B 到这条直线的距离相等，并且分别在直线两侧。因此它交 AB 于中点：它就是第三条中线。

**为什么是高的三分之一？**ABS 与大三角形有相同的底边 AB，面积却只有三分之一，所以它的高也只有三分之一。`,
    en: `**Why is the balance point on a median?** In your mind, cut the plate into very narrow strips parallel to AB. Each strip is almost a thin rod and balances at its middle. All these middles lie on the median from C. Lay the plate with this line on the edge of a ruler: each strip is balanced by itself, so the whole plate is too. The same holds for the other vertices. So the balance point must lie on all three lines.

**Why do all three really pass through one point?** Let S be where the medians from A and from B cross, and let D be the midpoint of BC. The triangles ABD and ACD have bases of equal length and the same height, so the same area. So do SBD and SCD. Take the small ones away from the large ones and you get: ABS and ACS have equal areas. With the median from B it follows in the same way: ABS and CBS have equal areas. So each of the three triangles around S has **one third** of the total area.

Now draw the line through C and S. ACS and BCS share the side CS and have equal areas. Therefore A and B are equally far from this line, on opposite sides of it. So it meets AB at its midpoint: it is the third median.

**Why one third of the height?** ABS has the same base AB as the large triangle but only one third of its area. So its height is only one third as well.`
  },
  formula: {
    intro: {
      de: 'Aus den Koordinaten der Ecken erhältst du den Schwerpunkt als Mittelwert:',
      zh: '由各顶点的坐标取平均值，就得到重心：',
      en: 'From the coordinates of the vertices you get the centroid as their mean:'
    },
    eq: {
      de: 'S = ( (x_A + x_B + x_C) : 3 | (y_A + y_B + y_C) : 3 )',
      zh: 'S = ( (x_A + x_B + x_C) ÷ 3 | (y_A + y_B + y_C) ÷ 3 )',
      en: 'S = ( (x_A + x_B + x_C) ÷ 3 | (y_A + y_B + y_C) ÷ 3 )'
    },
    read: {
      de: 'Addiere die drei x-Werte und teile durch 3; mache dasselbe mit den drei y-Werten.',
      zh: '把三个 x 值相加再除以 3；对三个 y 值做同样的计算。',
      en: 'Add the three x-values and divide by 3; do the same with the three y-values.'
    },
    symbols: [
      ['S', { de: 'Schwerpunkt des Dreiecks', zh: '三角形的重心', en: 'centroid of the triangle' }],
      ['x_A, x_B, x_C', { de: 'x-Koordinaten der Ecken', zh: '顶点的 x 坐标', en: 'x-coordinates of the vertices' }],
      ['y_A, y_B, y_C', { de: 'y-Koordinaten der Ecken', zh: '顶点的 y 坐标', en: 'y-coordinates of the vertices' }]
    ],
    example: {
      de: 'A(0 | 0), B(6 | 0), C(9 | 6): x = (0 + 6 + 9) : 3 = 5 und y = (0 + 0 + 6) : 3 = 2. Also S(5 | 2).',
      zh: 'A(0 | 0)、B(6 | 0)、C(9 | 6)：x = (0 + 6 + 9) ÷ 3 = 5，y = (0 + 0 + 6) ÷ 3 = 2。所以 S(5 | 2)。',
      en: 'A(0 | 0), B(6 | 0), C(9 | 6): x = (0 + 6 + 9) ÷ 3 = 5 and y = (0 + 0 + 6) ÷ 3 = 2. So S(5 | 2).'
    },
    deeper: {
      de: 'S teilt jede Seitenhalbierende im Verhältnis 2 : 1. Das zeigen die Flächen: ACS hat ein Drittel der Gesamtfläche, CDS ist die Hälfte von BCS, also ein Sechstel. Beide haben ihre dritte Ecke in C und ihre Grundseiten AS und SD auf derselben Geraden. Gleiche Höhe, doppelte Fläche: AS ist doppelt so lang wie SD. Bei C(3 | 6) ist die Seitenhalbierende von C aus 6 lang; S liegt 4 von C und 2 von der Mitte von AB entfernt.',
      zh: 'S 把每条中线分成 2 : 1。用面积可以说明：ACS 占总面积的三分之一，CDS 是 BCS 的一半，即六分之一。两者的第三个顶点都是 C，底边 AS 和 SD 在同一直线上。高相同、面积是两倍，所以 AS 的长度是 SD 的两倍。当 C(3 | 6) 时，从 C 出发的中线长 6；S 距 C 为 4，距 AB 中点为 2。',
      en: 'S divides each median in the ratio 2 : 1. The areas show this: ACS has one third of the total area, CDS is half of BCS, so one sixth. Both have their third vertex at C and their bases AS and SD on the same line. Same height, double area: AS is twice as long as SD. For C(3 | 6) the median from C is 6 long; S is 4 away from C and 2 away from the midpoint of AB.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Schwerpunkt liegt auf halber Höhe.“', zh: '“重心在高的一半处。”', en: '"The centroid is at half the height."' },
      fix: {
        de: 'Unten an der Grundseite ist das Dreieck breit, oben an der Spitze schmal. Unten liegt also mehr von der Platte. Deshalb liegt S tiefer, nämlich bei einem Drittel der Höhe.',
        zh: '三角形在底边处宽，在顶点处窄，下面的部分占得更多。所以 S 更靠下，在高的三分之一处。',
        en: 'The triangle is wide at the base and narrow at the apex, so more of the plate is at the bottom. That is why S is lower, at one third of the height.'
      }
    },
    {
      claim: { de: '„Der Schwerpunkt ist von allen drei Ecken gleich weit entfernt.“', zh: '“重心到三个顶点的距离相等。”', en: '"The centroid is equally far from all three vertices."' },
      fix: {
        de: 'Bei C(3 | 6) ist S(3 | 2) von C genau 4 entfernt, von A aber nur etwa 3,6. Gleich weit von allen Ecken ist immer der Mittelpunkt des Umkreises; er fällt nur beim gleichseitigen Dreieck mit S zusammen.',
        zh: '当 C(3 | 6) 时，S(3 | 2) 到 C 恰好是 4，到 A 却只有约 3.6。到各顶点距离总是相等的是外接圆的圆心；只有在等边三角形中它才与 S 重合。',
        en: 'For C(3 | 6), S(3 | 2) is exactly 4 from C but only about 3.6 from A. The point that is always equally far from all vertices is the centre of the circumcircle; it coincides with S only in an equilateral triangle.'
      }
    },
    {
      claim: { de: '„Jede Gerade durch S teilt das Dreieck in zwei gleich große Teile.“', zh: '“过 S 的任何直线都把三角形分成面积相等的两部分。”', en: '"Every line through S splits the triangle into two parts of equal area."' },
      fix: {
        de: 'Für die Seitenhalbierenden stimmt das, aber nicht für jede Gerade. Die Parallele zu AB durch S schneidet oben ein kleines Dreieck ab, das nur vier Neuntel der Fläche hat.',
        zh: '对中线来说成立，但并非对每条直线都成立。过 S 且平行于 AB 的直线在上方截出一个小三角形，它只占总面积的九分之四。',
        en: 'This is true for the medians, but not for every line. The parallel to AB through S cuts off a small triangle at the top that has only four ninths of the area.'
      }
    },
    {
      claim: { de: '„Beim stumpfwinkligen Dreieck liegt S außerhalb.“', zh: '“钝角三角形的重心在三角形外面。”', en: '"In an obtuse triangle S lies outside."' },
      fix: {
        de: 'Jede Seitenhalbierende verläuft ganz im Dreieck. Darum liegt auch ihr Schnittpunkt S immer innen.',
        zh: '每条中线都完全在三角形内部，因此它们的交点 S 也总在内部。',
        en: 'Every median runs entirely inside the triangle. So their meeting point S is always inside too.'
      }
    }
  ],
  life: {
    de: `Ein dreieckiger Tisch mit nur einem Bein in der Mitte hat dieses Bein am besten unter dem Schwerpunkt der Platte. Dann zieht das Gewicht der Platte nach keiner Seite. Bastelst du ein Mobile, hängt ein Dreieck aus gleichmäßiger Pappe waagerecht, wenn der Faden in S befestigt ist.

Überall, wo etwas nicht umkippen soll, fragt man nach dem Schwerpunkt, etwa beim Beladen eines Anhängers oder beim Bau eines Krans.

In der nächsten Lektion, **Der Satz des Thales**, geht es wieder um ein Dreieck: Eine Ecke wandert auf einem Halbkreis, und du untersuchst ihren Winkel.`,
    zh: `一张三角形桌子如果中间只有一条腿，这条腿最好正对着桌面的重心，这样桌面的重力就不会让它向任何一侧翻。做风铃时，用厚薄均匀的硬纸板剪的三角形，只要把线系在 S 处，就能水平地悬挂着。

凡是不希望东西翻倒的地方，人们都要考虑重心，比如给拖车装货或建造起重机。

下一课**泰勒斯定理**又要研究三角形：一个顶点在半圆上移动，你来考察它的角。`,
    en: `A triangular table with only one leg in the middle is best built with that leg under the centroid of the top. Then the weight of the top pulls to no side. If you make a mobile, a triangle of even cardboard hangs level when the thread is fixed at S.

Wherever something must not topple over, people ask about the centre of mass, for example when loading a trailer or building a crane.

The next lesson, **Thales’ theorem**, is about a triangle again: one vertex moves on a semicircle, and you examine its angle.`
  },
  quiz: [
    {
      q: { de: 'Wo liegt der Schwerpunkt des Dreiecks A(0 | 0), B(9 | 0), C(3 | 6)?', zh: '三角形 A(0 | 0)、B(9 | 0)、C(3 | 6) 的重心在哪里？', en: 'Where is the centroid of the triangle A(0 | 0), B(9 | 0), C(3 | 6)?' },
      options: [
        { de: '(4 | 2)', zh: '(4 | 2)', en: '(4 | 2)' },
        { de: '(4 | 3)', zh: '(4 | 3)', en: '(4 | 3)' },
        { de: '(6 | 3)', zh: '(6 | 3)', en: '(6 | 3)' },
        { de: '(3 | 2)', zh: '(3 | 2)', en: '(3 | 2)' }
      ],
      answer: 0,
      explain: { de: 'x = (0 + 9 + 3) : 3 = 4 und y = (0 + 0 + 6) : 3 = 2.', zh: 'x = (0 + 9 + 3) ÷ 3 = 4，y = (0 + 0 + 6) ÷ 3 = 2。', en: 'x = (0 + 9 + 3) ÷ 3 = 4 and y = (0 + 0 + 6) ÷ 3 = 2.' }
    },
    {
      q: { de: 'Eine Seitenhalbierende ist 12 cm lang. Wie weit ist S von der Seitenmitte entfernt, an der sie endet?', zh: '一条中线长 12 cm。S 到这条中线终点（边的中点）的距离是多少？', en: 'A median is 12 cm long. How far is S from the midpoint of the side where it ends?' },
      options: [
        { de: '4 cm', zh: '4 cm', en: '4 cm' },
        { de: '8 cm', zh: '8 cm', en: '8 cm' },
        { de: '6 cm', zh: '6 cm', en: '6 cm' }
      ],
      answer: 0,
      explain: { de: 'S teilt von der Ecke aus im Verhältnis 2 : 1: 8 cm bis zur Ecke, 4 cm bis zur Seitenmitte.', zh: 'S 从顶点起按 2 : 1 分中线：到顶点 8 cm，到边中点 4 cm。', en: 'From the vertex, S divides in the ratio 2 : 1: 8 cm to the vertex, 4 cm to the midpoint of the side.' }
    },
    {
      q: { de: 'Ein Dreieck ABC hat die Fläche 30 cm², S ist sein Schwerpunkt. Wie groß ist die Fläche des Dreiecks ABS?', zh: '三角形 ABC 的面积是 30 cm²，S 是它的重心。三角形 ABS 的面积是多少？', en: 'A triangle ABC has area 30 cm², and S is its centroid. What is the area of triangle ABS?' },
      options: [
        { de: '10 cm²', zh: '10 cm²', en: '10 cm²' },
        { de: '15 cm²', zh: '15 cm²', en: '15 cm²' },
        { de: '5 cm²', zh: '5 cm²', en: '5 cm²' }
      ],
      answer: 0,
      explain: { de: 'Die Dreiecke ABS, BCS und CAS sind gleich groß: 30 cm² : 3 = 10 cm².', zh: '三角形 ABS、BCS、CAS 面积相等：30 cm² ÷ 3 = 10 cm²。', en: 'The triangles ABS, BCS and CAS have equal areas: 30 cm² ÷ 3 = 10 cm².' }
    }
  ],
  ledger: [
    { v: 3, calc: () => (0 + 6 + 3) / 3, note: 'x of S for C(3|6)' },
    { v: 2, calc: () => (0 + 0 + 6) / 3, note: 'y of S, a third of height 6' },
    { v: 5, calc: () => (0 + 6 + 9) / 3, note: 'x of S for C(9|6)' },
    { v: 4, calc: () => Math.hypot(3 - 3, 6 - 2), note: 'distance S to C(3|6)' },
    { v: 3.6, calc: () => Math.round(Math.hypot(3, 2) * 10) / 10, note: 'distance S to A' },
    { v: 6, calc: () => Math.hypot(3 - 3, 6 - 0), note: 'length of median from C(3|6)' },
    { v: 4, calc: () => (0 + 9 + 3) / 3, note: 'quiz 1: x of S' },
    { v: 8, calc: () => 12 * 2 / 3, note: 'quiz 2: vertex to S' },
    { v: 4, calc: () => 12 / 3, note: 'quiz 2: S to side midpoint' },
    { v: 10, calc: () => 30 / 3, note: 'quiz 3: area of ABS' }
  ]
});
