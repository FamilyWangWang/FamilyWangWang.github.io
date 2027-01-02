/* MK-C22 · Wissen: Tangentenabschnitte: Längen ohne Winkel */
Lab.deep({
  id: 'MK-C22',
  lead: {
    de: 'Sobald in einer Aufgabe ein Kreis von innen an mehrere Seiten stößt, gibt es ein einfaches Mittel: An jeder Ecke zwei gleiche Stücke, benannt mit einem Buchstaben. Der Rest ist Addieren.',
    zh: '只要题目里有一个圆从内部碰到几条边，就有一个简单的办法：每个顶点处有两段相等的线段，用同一个字母表示，剩下的只是加法。',
    en: 'As soon as a circle touches several sides from inside in a problem, there is a simple tool: two equal pieces at every corner, named with one letter. The rest is adding.'
  },
  seen: {
    de: '<table><tr><th>Figur</th><th>Seiten</th><th>Abschnitte</th></tr><tr><td>ein Punkt</td><td>r = 5, PM = 13</td><td>12, 12</td></tr><tr><td>Dreieck</td><td>7, 8, 9</td><td>3, 4, 5</td></tr><tr><td>rechtwinklig</td><td>6, 8, 10</td><td>2, 4, 6</td></tr><tr><td>Viereck</td><td>6, 9, 11, 8</td><td>2, 4, 5, 6</td></tr></table>',
    zh: '<table><tr><th>图形</th><th>边</th><th>切线段</th></tr><tr><td>一个点</td><td>r = 5, PM = 13</td><td>12, 12</td></tr><tr><td>三角形</td><td>7, 8, 9</td><td>3, 4, 5</td></tr><tr><td>直角三角形</td><td>6, 8, 10</td><td>2, 4, 6</td></tr><tr><td>四边形</td><td>6, 9, 11, 8</td><td>2, 4, 5, 6</td></tr></table>',
    en: '<table><tr><th>figure</th><th>sides</th><th>lengths</th></tr><tr><td>one point</td><td>r = 5, PM = 13</td><td>12, 12</td></tr><tr><td>triangle</td><td>7, 8, 9</td><td>3, 4, 5</td></tr><tr><td>right-angled</td><td>6, 8, 10</td><td>2, 4, 6</td></tr><tr><td>quadrilateral</td><td>6, 9, 11, 8</td><td>2, 4, 5, 6</td></tr></table>'
  },
  why: {
    de: '**Warum steht der Radius senkrecht auf der Tangente?** Der Berührpunkt ist der Punkt der Tangente, der dem Mittelpunkt am nächsten liegt, denn alle anderen liegen außerhalb des Kreises. Der kürzeste Weg von einem Punkt zu einer Geraden ist immer der senkrechte.\n\n**Warum sind beide Stücke gleich lang?** Die Dreiecke PMA und PMB haben die Hypotenuse PM gemeinsam und je eine Kathete r. Nach Pythagoras ist auch die dritte Seite gleich, nämlich √(PM² − r²). Mit PM = 13 und r = 5 sind das √(169 − 25) = 12. Außerdem halbiert PM den Winkel bei P.\n\n**Wie findet man die Abschnitte im Dreieck?** Nenne sie x, y und z. Jede Seite besteht aus zwei davon, also ist der Umfang 2x + 2y + 2z. Der halbe Umfang ist x + y + z. Zieht man eine Seite ab, bleibt genau der Abschnitt an der gegenüberliegenden Ecke. Bei 7, 8, 9 ist der halbe Umfang 12, und es bleiben 5, 4 und 3.\n\n**Warum gilt AB + CD = BC + DA?** Heißen die Abschnitte an den Ecken w, x, y und z, so ist AB + CD = (w + x) + (y + z). Und BC + DA = (x + y) + (z + w). Beide Male steht jeder Buchstabe einmal da. Der Kreis selbst ist aus der Rechnung verschwunden.\n\n**Gilt auch die Umkehrung?** Ja, für Vierecke ohne einspringende Ecke: Sind die beiden Summen gleich, dann passt ein Kreis hinein, der alle vier Seiten berührt. Deshalb hat jede Raute einen Inkreis, und jeder Drachen auch. Ein Rechteck mit den Seiten 4 und 6 hat keinen, denn 4 + 4 ist nicht 6 + 6.\n\n**Warum legen die Seiten das Viereck nicht fest?** Ein Viereck aus vier Stäben ist beweglich. Beim Tangentenviereck mit 6, 9, 11 und 8 kann man einen Abschnitt frei wählen, die anderen folgen. Der Inkreis ist jedes Mal anders groß. Ein Dreieck dagegen ist starr.\n\n**Wie kommt der Flächeninhalt ins Spiel?** Verbinde den Mittelpunkt mit allen Ecken. Es entstehen Dreiecke, deren Höhe immer r ist und deren Grundseiten zusammen den Umfang ergeben. Also ist die Fläche = r · halber Umfang. Beim Dreieck 6, 8, 10 ist das 2 · 12 = 24, und ½ · 6 · 8 ist ebenfalls 24.\n\n**Was passiert, wenn der Kreis außen liegt?** Von P gehen zwei Tangenten der Länge 10 an einen Kreis. Eine dritte Tangente schneidet davon ein Dreieck ab, das zwischen P und dem Kreis liegt. Sein Umfang ist immer 20, gleich wo sie den Kreis berührt. Denn die dritte Seite zerfällt am Berührpunkt in zwei Stücke. Jedes davon ist so lang wie das Stück, das auf der ersten oder zweiten Tangente bis zum Kreis noch fehlt. Klappt man beide Stücke um, werden aus dem Umfang genau die zwei Strecken der Länge 10.\n\n**Warum ist der Abschnitt am rechten Winkel gleich dem Radius?** Dort stehen die beiden Seiten senkrecht aufeinander, und auf jeder steht ein Radius senkrecht. Das ergibt ein Viereck mit vier rechten Winkeln und zwei gleich langen Nachbarseiten, also ein Quadrat. Für rechtwinklige Dreiecke gilt deshalb ohne lange Rechnung: r = (Kathete + Kathete − Hypotenuse) : 2. Bei 6, 8, 10 ist das 4 : 2 = 2, bei 5, 12, 13 ebenfalls 4 : 2 = 2.\n\n**Wie geht man in einer Aufgabe vor?** Markiere zuerst alle Berührpunkte. Schreibe dann an jede Ecke zweimal denselben Buchstaben. Drücke alle gegebenen Längen mit diesen Buchstaben aus, und erst danach rechne. Oft fallen die meisten Buchstaben dabei ganz von selbst wieder weg, und übrig bleibt eine kurze Zahl.\n\n**Musterlösung: ein Trapez um einen Kreis.** „Ein gleichschenkliges Trapez hat die parallelen Seiten 4 und 9 und einen Inkreis. Wie groß ist dessen Radius? Weil es ein Tangentenviereck ist, sind die beiden Schenkel zusammen so lang wie 4 + 9 = 13, jeder also 6,5. Fällt man von einer oberen Ecke das Lot, bleibt unten (9 − 4) : 2 = 2,5. Die Höhe ist √(6,5² − 2,5²) = √36 = 6. Der Kreis berührt beide parallelen Seiten, sein Durchmesser ist also die Höhe. Der Radius ist 3.“\n\nZur Probe: Fläche des Trapezes ½ · 13 · 6 = 39, und r · halber Umfang = 3 · 13 = 39.',
    zh: '**为什么半径垂直于切线？** 切点是切线上离圆心最近的点，因为其他的点都在圆外。从一点到一条直线，最短的路总是垂线。\n\n**为什么两段一样长？** 三角形 PMA 和 PMB 有公共斜边 PM，各有一条直角边 r。由勾股定理，第三边也相等，是 √(PM² − r²)。PM = 13、r = 5 时，是 √(169 − 25) = 12。而且 PM 平分 P 处的角。\n\n**怎样求三角形中的各段？** 设为 x、y、z。每条边由其中两段组成，所以周长是 2x + 2y + 2z，半周长是 x + y + z。减去一条边，剩下的正是所对顶点处的那段。7、8、9 的半周长是 12，剩下 5、4、3。\n\n**为什么 AB + CD = BC + DA？** 设各顶点处的切线段为 w、x、y、z，则 AB + CD = (w + x) + (y + z)，BC + DA = (x + y) + (z + w)。两边每个字母都出现一次。圆本身已经从计算里消失了。\n\n**反过来也成立吗？** 对没有凹角的四边形成立：如果两个和相等，里面就能放进一个与四条边都相切的圆。所以每个菱形都有内切圆，每个筝形也有。边长 4 和 6 的长方形没有，因为 4 + 4 不等于 6 + 6。\n\n**为什么边长不能确定四边形？** 四根杆子围成的四边形是能变形的。边长 6、9、11、8 的外切四边形中，可以自由选一段，其余随之确定，每次内切圆大小都不同。三角形则是稳固的。\n\n**面积怎么用上？** 把圆心与各顶点相连，得到一些三角形，高都是 r，底边合起来是周长。所以面积 = r × 半周长。边长 6、8、10 的三角形是 2 × 12 = 24，而 ½ × 6 × 8 也是 24。\n\n**如果圆在外面呢？** 从 P 向圆作两条切线，长都是 10。第三条切线从中截下一个位于 P 和圆之间的三角形。不论它在哪里与圆相切，这个三角形的周长总是 20。因为第三条边被切点分成两段，每一段都等于第一条或第二条切线上到圆为止还缺的那一段。把这两段翻过去，周长就正好变成两条长 10 的线段。\n\n**为什么直角处的切线段等于半径？** 那里两条边互相垂直，每条边上又有一条垂直的半径，围成一个有四个直角、邻边相等的四边形，即正方形。所以对直角三角形，不用多算就有：r = (直角边 + 直角边 − 斜边) ÷ 2。6、8、10 时是 4 ÷ 2 = 2，5、12、13 时也是 4 ÷ 2 = 2。\n\n**做题时怎么着手？** 先标出所有切点，再在每个顶点旁写两次同一个字母，把已知长度都用这些字母表示，最后才计算。多数字母往往会自己消去。\n\n**标准解答：圆外的梯形。** “等腰梯形的平行边为 4 和 9，有内切圆。半径是多少？因为是圆外切四边形，两腰之和等于 4 + 9 = 13，每条腰是 6.5。从上面一个顶点作垂线，下面剩下 (9 − 4) ÷ 2 = 2.5。高是 √(6.5² − 2.5²) = √36 = 6。圆与两条平行边都相切，所以直径就是高，半径是 3。”\n\n验算：梯形面积 ½ × 13 × 6 = 39，r × 半周长 = 3 × 13 = 39。',
    en: '**Why is the radius perpendicular to the tangent?** The contact point is the point of the tangent closest to the centre, because all others lie outside the circle. The shortest way from a point to a line is always the perpendicular one.\n\n**Why are both pieces equally long?** The triangles PMA and PMB have the hypotenuse PM in common and one leg r each. By Pythagoras the third side is equal too, namely √(PM² − r²). With PM = 13 and r = 5 this is √(169 − 25) = 12. Besides, PM bisects the angle at P.\n\n**How do you find the lengths in the triangle?** Call them x, y and z. Every side consists of two of them, so the perimeter is 2x + 2y + 2z. Half the perimeter is x + y + z. If you subtract one side, exactly the length at the opposite corner remains. For 7, 8, 9 half the perimeter is 12, and 5, 4 and 3 remain.\n\n**Why does AB + CD = BC + DA hold?** If the lengths at the corners are called w, x, y and z, then AB + CD = (w + x) + (y + z). And BC + DA = (x + y) + (z + w). Both times every letter occurs once. The circle itself has disappeared from the calculation.\n\n**Does the converse hold too?** Yes, for quadrilaterals without a corner pointing inwards: if the two sums are equal, a circle fits in that touches all four sides. That is why every rhombus has an inscribed circle, and every kite too. A rectangle with the sides 4 and 6 has none, because 4 + 4 is not 6 + 6.\n\n**Why do the sides not fix the quadrilateral?** A quadrilateral made of four rods is movable. For the tangential quadrilateral with 6, 9, 11 and 8 you can choose one length freely, the others follow. The inscribed circle has a different size each time. A triangle, however, is rigid.\n\n**How does the area come into play?** Connect the centre with all corners. Triangles arise whose height is always r and whose bases together make the perimeter. So the area = r · half the perimeter. For the triangle 6, 8, 10 this is 2 · 12 = 24, and ½ · 6 · 8 is 24 too.\n\n**What happens if the circle lies outside?** From P two tangents of length 10 run to a circle. A third tangent cuts off a triangle that lies between P and the circle. Its perimeter is always 20, wherever it touches the circle. For the third side splits at the contact point into two pieces. Each of them is as long as the piece that is still missing on the first or second tangent up to the circle. If you flip both pieces over, the perimeter becomes exactly the two segments of length 10.\n\n**Why is the length at the right angle equal to the radius?** There the two sides are perpendicular to each other, and on each of them a radius is perpendicular. This gives a quadrilateral with four right angles and two equal neighbouring sides, so a square. For right-angled triangles it therefore holds without long calculation: r = (leg + leg − hypotenuse) : 2. For 6, 8, 10 this is 4 : 2 = 2, for 5, 12, 13 it is also 4 : 2 = 2.\n\n**How do you proceed in a problem?** First mark all contact points. Then write the same letter twice at every corner. Express all given lengths with these letters, and only then calculate. Often most of the letters drop out by themselves.\n\n**Model solution: a trapezium around a circle.** “An isosceles trapezium has the parallel sides 4 and 9 and an inscribed circle. What is its radius? Because it is a tangential quadrilateral, the two legs together are as long as 4 + 9 = 13, so each is 6.5. If you drop the perpendicular from an upper corner, (9 − 4) : 2 = 2.5 remains at the bottom. The height is √(6.5² − 2.5²) = √36 = 6. The circle touches both parallel sides, so its diameter is the height. The radius is 3.”\n\nAs a check: area of the trapezium ½ · 13 · 6 = 39, and r · half the perimeter = 3 · 13 = 39.'
  },
  formula: {
    intro: { de: 'Für ein Dreieck mit Inkreis und halbem Umfang s:', zh: '对有内切圆、半周长为 s 的三角形：', en: 'For a triangle with its inscribed circle and half the perimeter s:' },
    eq: { de: 'Abschnitt bei A = s − a,   Fläche = r · s', zh: 'A 处的切线段 = s − a，面积 = r × s', en: 'length at A = s − a,   area = r · s' },
    read: { de: 'Halber Umfang minus die Seite gegenüber.', zh: '半周长减去对边。', en: 'Half the perimeter minus the side opposite.' },
    symbols: [
      ['a', { de: 'Seite gegenüber der Ecke A', zh: '顶点 A 所对的边', en: 'side opposite the corner A' }],
      ['s', { de: 'halber Umfang', zh: '半周长', en: 'half the perimeter' }],
      ['r', { de: 'Radius des Inkreises', zh: '内切圆半径', en: 'radius of the inscribed circle' }]
    ],
    example: {
      de: 'Seiten 6, 8, 10: s = 12, Abschnitte 6, 4 und 2, Fläche 24, also r = 2.',
      zh: '边长 6、8、10：s = 12，切线段 6、4、2，面积 24，所以 r = 2。',
      en: 'Sides 6, 8, 10: s = 12, lengths 6, 4 and 2, area 24, so r = 2.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Kreis berührt jede Seite in der Mitte.“', zh: '“圆与每条边切于中点。”', en: '“The circle touches every side in the middle.”' },
      fix: {
        de: 'Nur bei gleichen Abschnitten, zum Beispiel im gleichseitigen Dreieck.',
        zh: '只有各段相等时才是，例如等边三角形。',
        en: 'Only if the lengths are equal, for example in the equilateral triangle.'
      }
    },
    {
      claim: { de: '„Im Viereck sind benachbarte Seitensummen gleich.“', zh: '“四边形中相邻两边之和相等。”', en: '“In the quadrilateral the sums of neighbouring sides are equal.”' },
      fix: { de: 'Gleich sind die Summen der **gegenüberliegenden** Seiten.', zh: '相等的是**对边**之和。', en: 'Equal are the sums of the **opposite** sides.' }
    },
    {
      claim: { de: '„Jedes Viereck hat einen Inkreis.“', zh: '“每个四边形都有内切圆。”', en: '“Every quadrilateral has an inscribed circle.”' },
      fix: {
        de: 'Jedes Dreieck ja, Vierecke nur, wenn die beiden Summen stimmen.',
        zh: '三角形都有，四边形要两个和相等才有。',
        en: 'Every triangle does, quadrilaterals only if the two sums agree.'
      }
    }
  ],
  life: {
    de: '**Kugel in der Tüte:** Eine Kugel in einer kegelförmigen Waffel berührt sie in einem Kreis. Alle Strecken von der Spitze zu diesem Kreis sind gleich lang, dieselbe Regel im Raum.\n\n**Rohre messen:** Mit einem rechten Winkel und einem Lineal findet man den Radius eines Rohrs: Am rechten Winkel bilden Tangenten und Radien ein Quadrat.\n\n**Horizont:** Die Sichtlinie zum Horizont ist eine Tangente an die Erde. Ihre Länge ergibt sich aus demselben rechtwinkligen Dreieck.\n\n**Aufgabe zum Weiterdenken:** Ein Sechseck hat einen Inkreis. Seine Seiten heißen der Reihe nach a, b, c, d, e, f. Welche Gleichung gilt zwischen ihnen? Und was ändert sich beim Fünfeck?',
    zh: '**蛋筒里的球：** 放在锥形蛋筒里的球与它接触成一个圆。从尖端到这个圆的线段都一样长，这是同一规律在空间中的样子。\n\n**测管子：** 用一把直角尺和一把刻度尺就能找出管子的半径：在直角处，切线和半径围成一个正方形。\n\n**地平线：** 望向地平线的视线是地球的切线，它的长度由同样的直角三角形算出。\n\n**思考题：** 一个六边形有内切圆，边依次是 a、b、c、d、e、f。它们之间有什么等式？五边形又怎样？',
    en: '**Ball in a cone:** a ball in a cone-shaped wafer touches it along a circle. All segments from the tip to this circle are equally long, the same rule in space.\n\n**Measuring pipes:** with a right angle and a ruler you find the radius of a pipe: at the right angle tangents and radii form a square.\n\n**Horizon:** the line of sight to the horizon is a tangent to the Earth. Its length follows from the same right-angled triangle.\n\n**A problem to think about:** a hexagon has an inscribed circle. Its sides are called a, b, c, d, e, f in order. Which equation holds between them? And what changes for a pentagon?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Dreieck hat den Umfang 30 und den Inkreisradius 2. Wie groß ist seine Fläche?',
        zh: '三角形周长 30，内切圆半径 2。面积是多少？',
        en: 'A triangle has the perimeter 30 and the inscribed radius 2. What is its area?'
      },
      options: [{ de: '60', zh: '60', en: '60' }, { de: '30', zh: '30', en: '30' }, { de: '15', zh: '15', en: '15' }],
      answer: 1,
      explain: { de: '2 · 15 = 30.', zh: '2 × 15 = 30。', en: '2 · 15 = 30.' }
    },
    {
      q: { de: 'Welches dieser Vierecke hat immer einen Inkreis?', zh: '下列哪种四边形总有内切圆？', en: 'Which of these quadrilaterals always has an inscribed circle?' },
      options: [
        { de: 'das Rechteck', zh: '长方形', en: 'the rectangle' },
        { de: 'das Parallelogramm', zh: '平行四边形', en: 'the parallelogram' },
        { de: 'die Raute', zh: '菱形', en: 'the rhombus' }
      ],
      answer: 2,
      explain: { de: 'Alle vier Seiten sind gleich, also stimmen die Summen.', zh: '四条边都相等，所以两个和相等。', en: 'All four sides are equal, so the sums agree.' }
    },
    {
      q: {
        de: 'Ein gleichschenkliges Trapez mit Inkreis hat die parallelen Seiten 2 und 8. Wie groß ist seine Höhe?',
        zh: '有内切圆的等腰梯形，平行边为 2 和 8。高是多少？',
        en: 'An isosceles trapezium with an inscribed circle has the parallel sides 2 and 8. What is its height?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '3', zh: '3', en: '3' }],
      answer: 0,
      explain: { de: 'Schenkel 5, unten bleibt 3: √(25 − 9) = 4.', zh: '腰长 5，下面剩 3：√(25 − 9) = 4。', en: 'Legs 5, at the bottom 3 remains: √(25 − 9) = 4.' }
    }
  ],
  ledger: [
    { v: 12, calc: () => Math.sqrt(169 - 25), note: '' },
    { v: 5, calc: () => 12 - 7, note: '' },
    { v: 4, calc: () => 12 - 8, note: '' },
    { v: 3, calc: () => 12 - 9, note: '' },
    { v: 24, calc: () => 2 * 12, note: '' },
    { v: 2, calc: () => 12 - 10, note: '' },
    { v: 13, calc: () => 4 + 9, note: '' },
    { v: 6.5, calc: () => 13 / 2, note: '' },
    { v: 2.5, calc: () => 5 / 2, note: '' },
    { v: 6, calc: () => Math.sqrt(6.5 ** 2 - 2.5 ** 2), note: '' },
    { v: 39, calc: () => 13 * 6 / 2, note: '' },
    { v: 30, calc: () => 2 * 15, note: '' }
  ]
});
