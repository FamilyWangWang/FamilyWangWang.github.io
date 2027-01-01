/* MK-B18 · Wissen: Warum der Spiegel den kürzesten Weg kennt */
Lab.deep({
  id: 'MK-B18',
  lead: {
    de: 'Ein geknickter Weg ist schwer zu vergleichen, ein gerader leicht. Die Spiegelung macht aus dem einen das andere, ohne eine Länge zu verändern.',
    zh: '折线难以比较，直线却容易。镜像把前者变成后者，而且不改变任何长度。',
    en: 'A bent way is hard to compare, a straight one is easy. Reflection turns one into the other without changing any length.'
  },
  seen: {
    de: '<table><tr><th>Stelle P</th><th>A bis P</th><th>P bis B</th><th>zusammen</th></tr><tr><td>0</td><td>4</td><td>12,04</td><td>16,04</td></tr><tr><td>3</td><td>5</td><td>10</td><td>15</td></tr><tr><td>4,5</td><td>6,02</td><td>9,18</td><td>15,2</td></tr><tr><td>9</td><td>9,85</td><td>8</td><td>17,85</td></tr></table>',
    zh: '<table><tr><th>P 的位置</th><th>A 到 P</th><th>P 到 B</th><th>合计</th></tr><tr><td>0</td><td>4</td><td>12.04</td><td>16.04</td></tr><tr><td>3</td><td>5</td><td>10</td><td>15</td></tr><tr><td>4.5</td><td>6.02</td><td>9.18</td><td>15.2</td></tr><tr><td>9</td><td>9.85</td><td>8</td><td>17.85</td></tr></table>',
    en: '<table><tr><th>place P</th><th>A to P</th><th>P to B</th><th>together</th></tr><tr><td>0</td><td>4</td><td>12.04</td><td>16.04</td></tr><tr><td>3</td><td>5</td><td>10</td><td>15</td></tr><tr><td>4.5</td><td>6.02</td><td>9.18</td><td>15.2</td></tr><tr><td>9</td><td>9.85</td><td>8</td><td>17.85</td></tr></table>'
  },
  why: {
    de: '**Warum ist P–B′ so lang wie P–B?** Der Fluss ist die Mittelsenkrechte der Strecke BB′. Jeder Punkt auf ihr ist von B und B′ gleich weit entfernt. Das gilt für **jedes** P am Ufer, nicht nur für das beste.\n\n**Warum ist der gerade Weg der kürzeste?** In jedem Dreieck sind zwei Seiten zusammen länger als die dritte. Liegt P nicht auf der Strecke AB′, dann bilden A, P und B′ ein Dreieck. Also ist A–P–B′ länger als AB′. Nur wenn P auf der Strecke liegt, ist der Weg genau so lang wie AB′.\n\n**Warum gibt es das beste P immer?** A und B′ liegen auf verschiedenen Seiten des Flusses. Ihre Verbindungsstrecke muss ihn also schneiden, und zwar in genau einem Punkt.\n\n**Wie lang ist der kürzeste Weg?** AB′ ist die Diagonale eines Rechtecks. Seine waagerechte Seite ist der Abstand der Fußpunkte, hier 9. Seine senkrechte Seite ist die Summe der Abstände vom Fluss, hier 4 + 8 = 12. Nach Pythagoras ist der Weg √(81 + 144) = 15.\n\n**Wo genau liegt P?** Die beiden rechtwinkligen Dreiecke links und rechts von P haben gleiche Winkel, sind also ähnlich. Ihre Seiten am Ufer stehen im selben Verhältnis wie die Abstände, hier 4 : 8. Die 9 Einheiten werden daher in 3 und 6 geteilt. Das Haus, das näher am Fluss liegt, hat auch das näher gelegene P.\n\n**Was hat das mit Licht und Billard zu tun?** Am besten Punkt sind die Winkel zum Ufer gleich: Der Winkel von PB′ ist Scheitelwinkel zu dem von AP, und PB ist sein Spiegelbild. Genau diese Regel erfüllt auch ein Lichtstrahl am ebenen Spiegel. Deshalb siehst du dich im Spiegel so, als stündest du dahinter. Eine ideale Billardkugel ohne Drall macht es ebenso.\n\n**Und bei zwei Banden?** Man spiegelt zweimal. Stell dir neben den Tisch lauter gespiegelte Tische vor. Statt dass die Kugel abprallt, läuft sie im Spiegeltisch einfach geradeaus weiter. Aus einem Zickzackweg wird eine einzige Gerade.\n\n**Musterlösung: der Flur.** „Ein Flur ist 15 m lang und 4 m breit. Lena startet in einer Ecke, berührt irgendwo die gegenüberliegende lange Wand und läuft zu der anderen Ecke auf ihrer Seite. Gesucht ist der kürzeste Weg. Spiegele die Zielecke an der berührten Wand. Das Spiegelbild liegt 15 m weiter und 8 m gegenüber. Jeder erlaubte Weg ist so lang wie ein Weg vom Start zum Spiegelbild, also mindestens √(225 + 64) = 17 m. Erreicht wird das, wenn Lena die Wand genau in der Mitte berührt.“\n\nAchte auf die zwei Teile: **Keiner** ist kürzer, und **einer** ist genau so lang.',
    zh: '**为什么 P–B′ 与 P–B 一样长？** 河岸是线段 BB′ 的垂直平分线，它上面的每一点到 B 和 B′ 的距离相等。这对岸上**每一个** P 都成立，不只是最好的那个。\n\n**为什么直线最短？** 任何三角形两边之和大于第三边。如果 P 不在线段 AB′ 上，A、P、B′ 就构成三角形，所以 A–P–B′ 比 AB′ 长。只有 P 在线段上时，路程才正好等于 AB′。\n\n**为什么最好的 P 总是存在？** A 和 B′ 在河的两边，它们的连线必定与河相交，而且只有一个交点。\n\n**最短路程是多少？** AB′ 是一个长方形的对角线。水平边是两垂足的距离，这里是 9；竖直边是到河的距离之和，这里是 4 + 8 = 12。由勾股定理，路程是 √(81 + 144) = 15。\n\n**P 究竟在哪里？** P 左右两个直角三角形的角相等，所以相似。它们在岸上的边之比等于到河的距离之比，这里是 4 : 8。于是 9 被分成 3 和 6。离河较近的房子，离 P 也较近。\n\n**这与光和台球有什么关系？** 在最好的点，两边与河岸的夹角相等：PB′ 的角是 AP 那个角的对顶角，PB 又是它的镜像。平面镜反射光线正好遵守这条规律，所以你在镜子里看到的自己好像站在镜子后面。理想的、不旋转的台球也是这样。\n\n**碰两次边呢？** 镜像两次。想象球台旁边摆满镜像球台。球不是弹回来，而是在镜像球台里笔直继续走。折线变成了一条直线。\n\n**标准解答：走廊。** “走廊长 15 米、宽 4 米。莱娜从一个角出发，碰一下对面的长墙，再走到同侧的另一个角。求最短路程。把终点角对所碰的墙作镜像，像点在 15 米外、对面 8 米处。每条允许的路线都与从起点到像点的某条路线一样长，所以至少 √(225 + 64) = 17 米。当她正好碰墙的中点时达到。”\n\n注意两个部分：**没有**更短的，并且**有一条**正好这么长。',
    en: '**Why is P–B′ as long as P–B?** The river is the perpendicular bisector of the segment BB′. Every point on it is equally far from B and B′. That holds for **every** P on the bank, not only for the best one.\n\n**Why is the straight way the shortest?** In every triangle two sides together are longer than the third. If P does not lie on the segment AB′, then A, P and B′ form a triangle. So A–P–B′ is longer than AB′. Only if P lies on the segment is the way exactly as long as AB′.\n\n**Why does the best P always exist?** A and B′ lie on different sides of the river. So the segment joining them must meet it, in exactly one point.\n\n**How long is the shortest way?** AB′ is the diagonal of a rectangle. Its horizontal side is the distance of the feet of the perpendiculars, here 9. Its vertical side is the sum of the distances from the river, here 4 + 8 = 12. By Pythagoras the way is √(81 + 144) = 15.\n\n**Where exactly is P?** The two right-angled triangles to the left and right of P have equal angles, so they are similar. Their sides along the bank are in the same ratio as the distances, here 4 : 8. So the 9 units are divided into 3 and 6. The house nearer to the river is also nearer to P.\n\n**What does this have to do with light and billiards?** At the best point the angles with the bank are equal: the angle of PB′ is vertically opposite to that of AP, and PB is its mirror image. A ray of light at a plane mirror obeys exactly this rule. That is why you see yourself in the mirror as if you were standing behind it. An ideal billiard ball without spin does the same.\n\n**And with two cushions?** You reflect twice. Imagine mirrored tables all around the table. Instead of bouncing, the ball simply goes straight on in the mirrored table. A zigzag path becomes one single straight line.\n\n**Model solution: the corridor.** “A corridor is 15 m long and 4 m wide. Lena starts in one corner, touches the opposite long wall somewhere and runs to the other corner on her side. Wanted is the shortest way. Reflect the target corner in the wall that is touched. The mirror image lies 15 m further on and 8 m across. Every permitted way is as long as a way from the start to the mirror image, so at least √(225 + 64) = 17 m. This is reached if Lena touches the wall exactly in the middle.”\n\nNote the two parts: **none** is shorter, and **one** is exactly that long.'
  },
  formula: {
    intro: {
      de: 'Beide Punkte liegen auf derselben Seite der Geraden. Der kürzeste Weg über die Gerade hat die Länge',
      zh: '两点在直线同侧。经过直线的最短路程为',
      en: 'Both points lie on the same side of the line. The shortest way via the line has the length'
    },
    eq: 'L = √(d² + (a + b)²)',
    read: {
      de: 'Diagonale eines Rechtecks: Abstand der Fußpunkte und Summe der Abstände.',
      zh: '长方形的对角线：一边是垂足间的距离，另一边是两距离之和。',
      en: 'Diagonal of a rectangle: distance of the feet and sum of the distances.'
    },
    symbols: [
      ['L', { de: 'Länge des kürzesten Weges', zh: '最短路程', en: 'length of the shortest way' }],
      ['a, b', { de: 'Abstände der Punkte von der Geraden', zh: '两点到直线的距离', en: 'distances of the points from the line' }],
      ['d', { de: 'Abstand der beiden Fußpunkte', zh: '两垂足的距离', en: 'distance between the feet of the perpendiculars' }]
    ],
    example: {
      de: 'a = 4, b = 8, d = 9: L = √(81 + 144) = √225 = 15.',
      zh: 'a = 4，b = 8，d = 9：L = √(81 + 144) = √225 = 15。',
      en: 'a = 4, b = 8, d = 9: L = √(81 + 144) = √225 = 15.'
    },
    deeper: {
      de: 'Aufklappen ist die räumliche Form derselben Idee. Auf einem Quader mit den Kanten 1, 1 und 2 gibt es von Ecke zu Gegenecke zwei Arten, zwei Flächen zu einem Rechteck aufzuklappen: 2 × 2 mit der Diagonale √8 ≈ 2,83 und 1 × 3 mit √10 ≈ 3,16. Man muss alle Möglichkeiten vergleichen.',
      zh: '展开是同一思想的空间形式。棱长为 1、1、2 的长方体，从一个顶点到对角顶点，把两个面展开成长方形有两种：2 × 2，对角线 √8 ≈ 2.83；1 × 3，对角线 √10 ≈ 3.16。必须比较所有可能。',
      en: 'Unfolding is the spatial form of the same idea. On a cuboid with the edges 1, 1 and 2 there are two ways of unfolding two faces into a rectangle from corner to opposite corner: 2 × 2 with the diagonal √8 ≈ 2.83 and 1 × 3 with √10 ≈ 3.16. You have to compare all possibilities.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das beste P liegt in der Mitte.“', zh: '“最好的 P 在中间。”', en: '“The best P lies in the middle.”' },
      fix: { de: 'Nur wenn beide Punkte gleich weit vom Fluss entfernt sind.', zh: '只有两点离河一样远时才是。', en: 'Only if both points are equally far from the river.' }
    },
    {
      claim: { de: '„Ich habe alle ganzen Zahlen probiert, also ist 3 bewiesen.“', zh: '“我试遍了整数，所以 3 得证。”', en: '“I have tried all whole numbers, so 3 is proved.”' },
      fix: {
        de: 'Zwischen 2,9 und 3,1 liegen unendlich viele Stellen. Erst das Dreieck A, P, B′ erledigt alle.',
        zh: '2.9 与 3.1 之间有无穷多个位置。只有三角形 A、P、B′ 才能一并解决。',
        en: 'Between 2.9 and 3.1 there are infinitely many places. Only the triangle A, P, B′ settles all of them.'
      }
    },
    {
      claim: { de: '„Man spiegelt A und B.“', zh: '“A 和 B 都要镜像。”', en: '“You reflect both A and B.”' },
      fix: {
        de: 'Nur **einen** der Punkte. Spiegelt man beide, liegen sie wieder auf derselben Seite.',
        zh: '只镜像**一个**点。两个都镜像，就又在同一侧了。',
        en: 'Only **one** of the points. If you reflect both, they lie on the same side again.'
      }
    }
  ],
  life: {
    de: '**Spiegel im Zimmer:** Damit du dich von Kopf bis Fuß siehst, muss der Spiegel nur halb so hoch sein wie du. Das folgt aus derselben Zeichnung.\n\n**Kabel verlegen:** Der kürzeste Weg einer Leitung über zwei Wände ist gerade, wenn man die Wände in Gedanken aufklappt.\n\n**Aufgabe zum Weiterdenken:** Ein Quader ist 2 cm breit, 3 cm tief und 6 cm hoch. Eine Ameise läuft außen von einer Ecke zur räumlich gegenüberliegenden. Es gibt drei Arten, zwei Flächen zu einem Rechteck aufzuklappen. Welche liefert den kürzesten Weg?',
    zh: '**房间里的镜子：** 要从头到脚看到自己，镜子只需要你身高的一半。用同样的图就能推出。\n\n**布线：** 电线经过两面墙时，把墙在脑中展开，最短路线就是直线。\n\n**思考题：** 长方体宽 2 厘米、深 3 厘米、高 6 厘米。一只蚂蚁在外表面从一个顶点爬到对角顶点。把两个面展开成长方形有三种方式。哪一种给出最短路线？',
    en: '**Mirrors in a room:** to see yourself from head to foot the mirror only needs to be half as tall as you are. This follows from the same drawing.\n\n**Laying cables:** the shortest way of a cable across two walls is straight if you unfold the walls in your mind.\n\n**A problem to think about:** a cuboid is 2 cm wide, 3 cm deep and 6 cm high. An ant walks on the outside from one corner to the opposite one. There are three ways of unfolding two faces into a rectangle. Which gives the shortest way?'
  },
  quiz: [
    {
      q: {
        de: 'A ist 2, B ist 3 von der Geraden entfernt, die Fußpunkte liegen 12 auseinander. Wie lang ist der kürzeste Weg über die Gerade?',
        zh: 'A 离直线 2，B 离直线 3，两垂足相距 12（同侧）。经过直线的最短路程是多少？',
        en: 'A is 2, B is 3 away from the line (same side), the feet are 12 apart. How long is the shortest way via the line?'
      },
      options: [{ de: '17', zh: '17', en: '17' }, { de: '13', zh: '13', en: '13' }, { de: '12', zh: '12', en: '12' }],
      answer: 1,
      explain: { de: '√(144 + 25) = 13.', zh: '√(144 + 25) = 13。', en: '√(144 + 25) = 13.' }
    },
    {
      q: { de: 'Welcher Satz zeigt, dass **kein** Weg kürzer ist als AB′?', zh: '哪条定理说明**没有**比 AB′ 更短的路线？', en: 'Which theorem shows that **no** way is shorter than AB′?' },
      options: [
        { de: 'Zwei Dreiecksseiten sind zusammen länger als die dritte.', zh: '三角形两边之和大于第三边。', en: 'Two sides of a triangle together are longer than the third.' },
        { de: 'Die Winkelsumme im Dreieck ist 180°.', zh: '三角形内角和是 180°。', en: 'The angles of a triangle add to 180°.' },
        { de: 'Scheitelwinkel sind gleich.', zh: '对顶角相等。', en: 'Vertically opposite angles are equal.' }
      ],
      answer: 0,
      explain: { de: 'Das ist die Dreiecksungleichung für A, P und B′.', zh: '这是关于 A、P、B′ 的三角形不等式。', en: 'That is the triangle inequality for A, P and B′.' }
    },
    {
      q: {
        de: 'A liegt 5 und B 10 vom Fluss entfernt, die Fußpunkte liegen 30 auseinander. Wie weit ist das beste P vom Fußpunkt von A entfernt?',
        zh: 'A 离河 5，B 离河 10，两垂足相距 30。最好的 P 离 A 的垂足多远？',
        en: 'A is 5 and B 10 away from the river, the feet are 30 apart. How far is the best P from the foot of A?'
      },
      options: [{ de: '15', zh: '15', en: '15' }, { de: '20', zh: '20', en: '20' }, { de: '10', zh: '10', en: '10' }],
      answer: 2,
      explain: { de: 'Teile 30 im Verhältnis 5 : 10, also 10 und 20.', zh: '把 30 按 5 : 10 分成 10 和 20。', en: 'Divide 30 in the ratio 5 : 10, so 10 and 20.' }
    }
  ],
  ledger: [
    { v: 15, calc: () => Math.hypot(9, 12), note: '' },
    { v: 17, calc: () => Math.hypot(15, 8), note: '' },
    { v: 12.04, calc: () => Math.hypot(9, 8), note: '' },
    { v: 15.2, calc: () => Math.hypot(4.5, 4) + Math.hypot(4.5, 8), note: '' },
    { v: 17.85, calc: () => Math.hypot(9, 4) + 8, note: '' },
    { v: 13, calc: () => Math.hypot(12, 5), note: '' },
    { v: 2.828, calc: () => Math.hypot(2, 2), note: '' },
    { v: 3.162, calc: () => Math.hypot(1, 3), note: '' }
  ]
});
