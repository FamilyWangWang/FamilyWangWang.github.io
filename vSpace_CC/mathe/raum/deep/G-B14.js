/* G-B14 · Wissen: Scherung / 错切 / Shearing */
Lab.deep({
  id: 'G-B14',
  lead: {
    de: 'Verschiebst du die Oberseite eines Parallelogramms oder die Spitze eines Dreiecks **parallel zur Grundseite**, ändert sich die Form, aber nicht die Fläche. Diese Verschiebung heißt **Scherung**. Für die Fläche zählen nur die Grundseite g und die Höhe h.',
    zh: '把平行四边形的上边或三角形的顶点**平行于底边**移动，形状变了，面积却不变。这种移动叫做**错切**。决定面积的只有底 g 和高 h。',
    en: 'If you move the top side of a parallelogram or the apex of a triangle **parallel to the base**, the shape changes but the area does not. This movement is called **shearing**. Only the base g and the height h matter for the area.'
  },
  seen: {
    de: `Im Labor stand ein Stapel Karten. Von vorn hat er die Grundseite g = 6 cm und die Höhe h = 4 cm. Mit dem Regler „Verschiebung der oberen Karte“ wird aus dem Rechteck ein schiefes **Parallelogramm**. Die Anzeige nennt dabei Fläche und Umfang (gerundet auf eine Stelle nach dem Komma):

<table><tr><th>Verschiebung</th><th>Fläche</th><th>Umfang</th></tr><tr><td>0 cm</td><td>24 cm²</td><td>20 cm</td></tr><tr><td>2 cm</td><td>24 cm²</td><td>20,9 cm</td></tr><tr><td>3 cm</td><td>24 cm²</td><td>22 cm</td></tr><tr><td>8 cm</td><td>24 cm²</td><td>29,9 cm</td></tr></table>

Die Fläche bleibt immer 24 cm². Der Umfang ist bei 0 cm, also beim Rechteck, am kleinsten.

Dann hast du die Figur **Dreieck** gewählt und die Spitze verschoben. Bei 3 cm liegt sie genau über der Mitte der Grundseite. Dort sind die beiden schrägen Seiten je 5 cm lang: Das Dreieck ist gleichschenklig. Sein Umfang ist dort 16 cm. Seine Fläche ist 12 cm², wie bei jeder anderen Lage der Spitze.`,
    zh: `实验室里有一叠卡片。从正面看，它的底 g = 6 cm，高 h = 4 cm。用滑块“顶层卡片的平移”，长方形就变成一个斜的**平行四边形**。读数同时给出面积和周长（保留一位小数）：

<table><tr><th>平移量</th><th>面积</th><th>周长</th></tr><tr><td>0 cm</td><td>24 cm²</td><td>20 cm</td></tr><tr><td>2 cm</td><td>24 cm²</td><td>20.9 cm</td></tr><tr><td>3 cm</td><td>24 cm²</td><td>22 cm</td></tr><tr><td>8 cm</td><td>24 cm²</td><td>29.9 cm</td></tr></table>

面积始终是 24 cm²。周长在 0 cm 时（即长方形时）最小。

然后你把图形换成**三角形**，移动它的顶点。在 3 cm 处，顶点正好在底边中点的上方。这时两条斜边都是 5 cm：三角形是等腰三角形。这时它的周长是 16 cm。面积是 12 cm²，顶点在其他位置时面积也一样。`,
    en: `In the lab there was a stack of cards. From the front it has base g = 6 cm and height h = 4 cm. With the slider "Shift of the top card" the rectangle turns into a slanted **parallelogram**. The readout gives area and perimeter (rounded to one decimal place):

<table><tr><th>Shift</th><th>Area</th><th>Perimeter</th></tr><tr><td>0 cm</td><td>24 cm²</td><td>20 cm</td></tr><tr><td>2 cm</td><td>24 cm²</td><td>20.9 cm</td></tr><tr><td>3 cm</td><td>24 cm²</td><td>22 cm</td></tr><tr><td>8 cm</td><td>24 cm²</td><td>29.9 cm</td></tr></table>

The area is always 24 cm². The perimeter is smallest at 0 cm, that is, for the rectangle.

Then you chose the figure **triangle** and moved its apex. At 3 cm it is exactly above the midpoint of the base. There the two slanted sides are each 5 cm long: the triangle is isosceles. Its perimeter there is 16 cm. Its area is 12 cm², as with every other position of the apex.`
  },
  why: {
    de: `**Die Idee mit den Karten:** Jede Karte rutscht nur zur Seite. Sie wird dabei weder breiter noch dicker, und keine kommt dazu oder geht verloren. Deshalb bleibt die Summe aller Streifenflächen gleich. Die Kanten haben zwar kleine Stufen, aber je dünner die Karten sind, desto kleiner werden die Stufen.

**Der genaue Beweis:** Schiebe die Oberseite um eine Strecke nach rechts. Zeichne nun das Trapez, das vom linken unteren Eckpunkt des Parallelogramms bis senkrecht unter seine rechte obere Ecke reicht. Darin kannst du auf zwei Arten ein Dreieck abschneiden:

<ul><li>Schneidest du **rechts** das Dreieck ab, bleibt das Parallelogramm übrig.</li><li>Schneidest du **links** das Dreieck ab, bleibt ein Rechteck mit den Seiten g und h übrig.</li></ul>

Beide Dreiecke sind rechtwinklig, und die beiden Seiten am rechten Winkel sind so lang wie die Verschiebung und die Höhe. Die Dreiecke sind also deckungsgleich. Nimmt man vom selben Trapez gleich große Stücke weg, bleiben gleich große Reste. Also ist die Parallelogrammfläche gleich der Rechteckfläche. Bei einer Verschiebung nach links geht es genauso, nur gespiegelt.

**Dreieck:** Lege eine zweite, um 180° gedrehte Kopie an eine schräge Seite. Zusammen entsteht ein Parallelogramm mit derselben Grundseite und derselben Höhe. Das Dreieck ist genau die Hälfte davon.

**Umfang:** Der kürzeste Weg von der Grundseite zur gegenüberliegenden Parallelen ist der senkrechte, hier 4 cm. Jede schräge Seite ist länger.`,
    zh: `**卡片的想法：**每张卡片只是向旁边滑动，既没有变宽，也没有变厚，卡片数量也没有增减。所以所有细条面积的总和不变。虽然边缘有小台阶，但卡片越薄，台阶就越小。

**严格的证明：**把上边向右平移一段距离。画一个梯形：从平行四边形的左下角顶点，一直到它右上角顶点正下方的点。从这个梯形里，可以用两种方法剪掉一个三角形：

<ul><li>剪掉**右边**的三角形，剩下的是平行四边形。</li><li>剪掉**左边**的三角形，剩下的是边长为 g 和 h 的长方形。</li></ul>

两个三角形都是直角三角形，直角旁的两条边分别等于平移量和高。所以两个三角形全等。从同一个梯形里去掉同样大小的部分，剩下的部分也一样大。因此平行四边形的面积等于长方形的面积。向左平移时道理相同，只是左右对称。

**三角形：**把一个同样的三角形旋转 180°，拼到一条斜边上，就得到同底等高的平行四边形。原来的三角形正好是它的一半。

**周长：**从底边到对面那条平行线，最短的路是垂直的那条，这里是 4 cm。任何斜边都更长。`,
    en: `**The idea with the cards:** each card only slides sideways. It gets neither wider nor thicker, and no card is added or lost. So the sum of all the strip areas stays the same. The edges do have small steps, but the thinner the cards, the smaller the steps.

**The exact proof:** shift the top side some distance to the right. Now draw the trapezium that reaches from the lower left corner of the parallelogram to the point straight below its upper right corner. You can cut a triangle off it in two ways:

<ul><li>Cut off the triangle on the **right**, and the parallelogram is left.</li><li>Cut off the triangle on the **left**, and a rectangle with sides g and h is left.</li></ul>

Both triangles are right-angled, and the two sides at the right angle are as long as the shift and the height. So the triangles are congruent. If you take pieces of equal size away from the same trapezium, the rests are equal in size. So the parallelogram has the same area as the rectangle. For a shift to the left it works the same way, just mirrored.

**Triangle:** place a second copy, turned by 180°, against a slanted side. Together they make a parallelogram with the same base and the same height. The triangle is exactly half of it.

**Perimeter:** the shortest way from the base to the opposite parallel line is the perpendicular one, here 4 cm. Every slanted side is longer.`
  },
  formula: {
    intro: {
      de: 'Das Parallelogramm ist so groß wie das Rechteck mit gleicher Grundseite und Höhe. Das Dreieck ist halb so groß.',
      zh: '平行四边形和同底等高的长方形一样大，三角形是它的一半。',
      en: 'The parallelogram is as large as the rectangle with the same base and height. The triangle is half as large.'
    },
    eq: { de: 'A = g · h    A = g · h : 2', zh: 'A = g · h    A = g · h ÷ 2', en: 'A = g · h    A = g · h ÷ 2' },
    read: {
      de: 'Parallelogramm: Grundseite mal Höhe. Dreieck: Grundseite mal Höhe durch zwei.',
      zh: '平行四边形：底乘高。三角形：底乘高除以二。',
      en: 'Parallelogram: base times height. Triangle: base times height divided by two.'
    },
    symbols: [
      ['A', { de: 'Flächeninhalt, z. B. in cm²', zh: '面积，例如以 cm² 为单位', en: 'area, for example in cm²' }],
      ['g', { de: 'Grundseite in cm', zh: '底，单位 cm', en: 'base in cm' }],
      ['h', { de: 'Höhe in cm: der senkrechte Abstand zur Grundseite (bzw. ihrer Verlängerung)', zh: '高，单位 cm：到底边（或其延长线）的垂直距离', en: 'height in cm: the perpendicular distance from the base (or its extension)' }]
    ],
    example: {
      de: `Parallelogramm im Labor: A = 6 cm · 4 cm = **24 cm²**.

Dreieck: A = 6 cm · 4 cm : 2 = **12 cm²**.`,
      zh: `实验中的平行四边形：A = 6 cm · 4 cm = **24 cm²**。

三角形：A = 6 cm · 4 cm ÷ 2 = **12 cm²**。`,
      en: `Parallelogram in the lab: A = 6 cm · 4 cm = **24 cm²**.

Triangle: A = 6 cm · 4 cm ÷ 2 = **12 cm²**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die schrägen Seiten werden länger, also wird die Fläche größer.“', zh: '“斜边变长了，所以面积变大了。”', en: '"The slanted sides get longer, so the area gets larger."' },
      fix: {
        de: 'Länger wird nur der Rand. Die Figur wird zwar schräger, aber jeder Streifen parallel zur Grundseite bleibt 6 cm lang. Die Fläche bleibt 24 cm².',
        zh: '变长的只是边界。图形更斜了，但每一条平行于底边的细条仍然长 6 cm。面积还是 24 cm²。',
        en: 'Only the edge gets longer. The figure leans more, but every strip parallel to the base is still 6 cm long. The area stays 24 cm².'
      }
    },
    {
      claim: { de: '„Bei 3 cm Verschiebung ist A = 6 cm · 5 cm = 30 cm².“', zh: '“平移 3 cm 时，A = 6 cm · 5 cm = 30 cm²。”', en: '"With a shift of 3 cm, A = 6 cm · 5 cm = 30 cm²."' },
      fix: {
        de: 'Die 5 cm sind die schräge Seite, nicht die Höhe. Die Höhe steht senkrecht auf der Grundseite und bleibt 4 cm: A = 24 cm².',
        zh: '5 cm 是斜边，不是高。高垂直于底边，仍然是 4 cm：A = 24 cm²。',
        en: 'The 5 cm is the slanted side, not the height. The height is perpendicular to the base and stays 4 cm: A = 24 cm².'
      }
    },
    {
      claim: { de: '„Gleiche Fläche heißt auch gleicher Umfang.“', zh: '“面积相同，周长也相同。”', en: '"Same area means same perimeter."' },
      fix: {
        de: 'Nein. Bei 0 cm und bei 8 cm ist die Fläche beide Male 24 cm², der Umfang aber 20 cm bzw. 29,9 cm.',
        zh: '不对。0 cm 和 8 cm 时面积都是 24 cm²，周长却分别是 20 cm 和 29.9 cm。',
        en: 'No. At 0 cm and at 8 cm the area is 24 cm² both times, but the perimeter is 20 cm and 29.9 cm.'
      }
    },
    {
      claim: { de: '„Liegt die Spitze nicht über der Grundseite, gilt g · h : 2 nicht.“', zh: '“顶点不在底边上方时，g · h ÷ 2 就不成立了。”', en: '"If the apex is not above the base, g · h ÷ 2 does not hold."' },
      fix: {
        de: 'Sie gilt trotzdem. Die Höhe wird dann bis zur Verlängerung der Grundseite gemessen. Zwei gleiche Dreiecke ergeben auch dann ein Parallelogramm.',
        zh: '公式仍然成立。这时高要量到底边的延长线上。两个同样的三角形照样能拼成平行四边形。',
        en: 'It still holds. The height is then measured to the extension of the base. Two equal triangles still make a parallelogram.'
      }
    }
  ],
  life: {
    de: `**Schiefer Stapel:** Schiebst du einen Stapel Hefte oder Bierdeckel schräg, sieht er anders aus, braucht aber genauso viel Material. Sein Volumen bleibt gleich. Das ist das Prinzip von Cavalieri: die Scherung im Raum.

**Grundstücke und Parkplätze:** Ein schräger Parkplatz in Form eines Parallelogramms ist so groß wie ein rechteckiger mit gleicher Grundseite und gleicher senkrechter Höhe. Wer die Fläche berechnet, misst deshalb senkrecht und nicht entlang der schrägen Linie.

In der nächsten Lektion geht es um Abstände: **Die Mittelsenkrechte: ein Spielplatz für drei Häuser**.`,
    zh: `**歪斜的叠放物：**把一叠本子或杯垫推歪，样子变了，用的材料还是那么多，体积不变。这就是祖暅原理：空间里的错切。

**地块和停车位：**一个平行四边形的斜停车位，和同底、垂直高度相同的长方形停车位一样大。所以计算面积时要垂直量，而不是沿着斜线量。

下一课研究距离：**垂直平分线：三栋房子的游乐场**。`,
    en: `**A leaning stack:** if you push a pile of exercise books or beer mats askew, it looks different but has just as much material. Its volume stays the same. This is Cavalieri's principle: shearing in space.

**Plots and parking spaces:** a slanted parking space shaped as a parallelogram is as large as a rectangular one with the same base and the same perpendicular height. So to find the area you measure at right angles, not along the slanted line.

The next step is about distances: **The perpendicular bisector: a playground for three houses**.`
  },
  quiz: [
    {
      q: { de: 'Ein Parallelogramm hat g = 7 cm, h = 3 cm und eine schräge Seite von 5 cm. Wie groß ist die Fläche?', zh: '一个平行四边形 g = 7 cm，h = 3 cm，斜边 5 cm。面积是多少？', en: 'A parallelogram has g = 7 cm, h = 3 cm and a slanted side of 5 cm. What is its area?' },
      options: [
        { de: '21 cm²', zh: '21 cm²', en: '21 cm²' },
        { de: '35 cm²', zh: '35 cm²', en: '35 cm²' },
        { de: '15 cm²', zh: '15 cm²', en: '15 cm²' },
        { de: '10,5 cm²', zh: '10.5 cm²', en: '10.5 cm²' }
      ],
      answer: 0,
      explain: { de: 'A = g · h = 7 cm · 3 cm = 21 cm². Die schräge Seite braucht man nicht.', zh: 'A = g · h = 7 cm · 3 cm = 21 cm²。用不到斜边。', en: 'A = g · h = 7 cm · 3 cm = 21 cm². The slanted side is not needed.' }
    },
    {
      q: { de: 'Die Spitze eines Dreiecks mit g = 6 cm und h = 4 cm wandert parallel zur Grundseite: Die Verschiebung wächst von 3 cm auf 7 cm. Was ändert sich?', zh: '一个 g = 6 cm、h = 4 cm 的三角形，顶点平行于底边从 3 cm 处移到 7 cm 处。什么发生了变化？', en: 'The apex of a triangle with g = 6 cm and h = 4 cm moves parallel to the base from a shift of 3 cm to 7 cm. What changes?' },
      options: [
        { de: 'Der Umfang, aber nicht die Fläche.', zh: '周长变，面积不变。', en: 'The perimeter, but not the area.' },
        { de: 'Die Fläche, aber nicht der Umfang.', zh: '面积变，周长不变。', en: 'The area, but not the perimeter.' },
        { de: 'Fläche und Umfang.', zh: '面积和周长都变。', en: 'Area and perimeter.' }
      ],
      answer: 0,
      explain: { de: 'Grundseite und Höhe bleiben, also bleibt die Fläche 12 cm². Die schrägen Seiten ändern sich, und der Umfang wird größer als 16 cm.', zh: '底和高不变，所以面积仍是 12 cm²。两条斜边变了，周长比 16 cm 大。', en: 'Base and height stay, so the area stays 12 cm². The slanted sides change, and the perimeter becomes larger than 16 cm.' }
    },
    {
      q: { de: 'Ein Dreieck und ein Parallelogramm haben gleiche Grundseite und gleiche Höhe. Das Dreieck hat 9 cm². Wie groß ist das Parallelogramm?', zh: '一个三角形和一个平行四边形同底等高。三角形面积是 9 cm²，平行四边形面积是多少？', en: 'A triangle and a parallelogram have the same base and the same height. The triangle has 9 cm². How large is the parallelogram?' },
      options: [
        { de: '18 cm²', zh: '18 cm²', en: '18 cm²' },
        { de: '9 cm²', zh: '9 cm²', en: '9 cm²' },
        { de: '4,5 cm²', zh: '4.5 cm²', en: '4.5 cm²' }
      ],
      answer: 0,
      explain: { de: 'Das Parallelogramm ist doppelt so groß wie das Dreieck: 2 · 9 cm² = 18 cm².', zh: '平行四边形是三角形的两倍：2 · 9 cm² = 18 cm²。', en: 'The parallelogram is twice as large as the triangle: 2 · 9 cm² = 18 cm².' }
    }
  ],
  ledger: [
    { v: 24, calc: () => 6 * 4, note: 'parallelogram area' },
    { v: 12, calc: () => 6 * 4 / 2, note: 'triangle area' },
    { v: 20, calc: () => 2 * (6 + Math.hypot(0, 4)), note: 'perimeter at shift 0' },
    { v: 20.9, calc: () => 2 * (6 + Math.hypot(2, 4)), note: 'perimeter at shift 2 (1 decimal)' },
    { v: 22, calc: () => 2 * (6 + Math.hypot(3, 4)), note: 'perimeter at shift 3' },
    { v: 29.9, calc: () => 2 * (6 + Math.hypot(8, 4)), note: 'perimeter at shift 8' },
    { v: 5, calc: () => Math.hypot(3, 4), note: 'slanted side at apex/shift 3' },
    { v: 16, calc: () => 6 + 2 * Math.hypot(3, 4), note: 'triangle perimeter at apex 3' },
    { v: 30, calc: () => 6 * 5, note: 'wrong calculation' },
    { v: 21, calc: () => 7 * 3, note: 'quiz 1' },
    { v: 18, calc: () => 2 * 9, note: 'quiz 3' }
  ]
});
