/* G-B07 · Wissen: Dreiecksungleichung / 三角形不等式 / Triangle inequality */
Lab.deep({
  id: 'G-B07',
  lead: {
    de: 'Nicht aus jeweils drei beliebigen Stäben lässt sich ein Dreieck legen. Es klappt genau dann, wenn **jede Seite kürzer ist als die beiden anderen zusammen**. Das ist die **Dreiecksungleichung**.',
    zh: '并不是任意三根木棍都能围成三角形。能围成的条件恰好是：**每条边都比另外两条边加起来短**。这就是**三角形不等式**。',
    en: 'Not every three sticks can be made into a triangle. It works exactly when **each side is shorter than the other two together**. This is the **triangle inequality**.'
  },
  seen: {
    de: `Zuerst lagen die Stäbe a = 3 cm, b = 5 cm und c = 6 cm vor dir. Sie bilden ein Dreieck.

Dann solltest du vorhersagen, ob 2 cm, 3 cm und 6 cm reichen. Sie reichen nicht: Die beiden kurzen Stäbe sind zusammen nur 5 cm lang, sie können die Enden des 6-cm-Stabs nicht verbinden.

Danach waren a = 3 cm und b = 5 cm fest, und du hast nur c verändert. Die Anzeige hat jedes Mal gemeldet, was passiert:

<table><tr><th>c</th><th>Ergebnis</th></tr><tr><td>1 cm</td><td>Die Enden treffen sich nicht.</td></tr><tr><td>2 cm</td><td>flach, kein echtes Dreieck</td></tr><tr><td>3 cm</td><td>Dreieck</td></tr><tr><td>7 cm</td><td>Dreieck</td></tr><tr><td>8 cm</td><td>flach, kein echtes Dreieck</td></tr></table>

Im Diagramm unter dem 3D-Bild liegt auf der Zahlengeraden ein grüner Bereich: 2 < c < 8. Die Randpunkte sind hohle Kreise, sie gehören nicht dazu. Von den ganzen Längen passen also 3, 4, 5, 6 und 7 cm.`,
    zh: `一开始摆在你面前的木棍是 a = 3 cm、b = 5 cm、c = 6 cm，它们围成了一个三角形。

接着你要预测 2 cm、3 cm 和 6 cm 行不行。不行：两根短棍加起来只有 5 cm，接不上 6 cm 木棍的两端。

然后你固定 a = 3 cm、b = 5 cm，只改变 c。读数每次都告诉你结果：

<table><tr><th>c</th><th>结果</th></tr><tr><td>1 cm</td><td>两端接不上</td></tr><tr><td>2 cm</td><td>平摊，不是真正的三角形</td></tr><tr><td>3 cm</td><td>三角形</td></tr><tr><td>7 cm</td><td>三角形</td></tr><tr><td>8 cm</td><td>平摊，不是真正的三角形</td></tr></table>

3D 画面下方的图表里，数轴上有一段绿色区域：2 < c < 8。两个端点画成空心圆，表示不包括在内。所以整数长度中，3、4、5、6、7 cm 可以。`,
    en: `At first you had the sticks a = 3 cm, b = 5 cm and c = 6 cm. They form a triangle.

Then you had to predict whether 2 cm, 3 cm and 6 cm are enough. They are not: the two short sticks are only 5 cm together, so they cannot join the ends of the 6 cm stick.

After that you kept a = 3 cm and b = 5 cm and changed only c. The readout told you each time what happens:

<table><tr><th>c</th><th>result</th></tr><tr><td>1 cm</td><td>The ends do not meet.</td></tr><tr><td>2 cm</td><td>flat, not a real triangle</td></tr><tr><td>3 cm</td><td>triangle</td></tr><tr><td>7 cm</td><td>triangle</td></tr><tr><td>8 cm</td><td>flat, not a real triangle</td></tr></table>

In the diagram below the 3D picture there is a green region on the number line: 2 < c < 8. Its end points are hollow circles, so they do not belong to it. Of the whole lengths, 3, 4, 5, 6 and 7 cm therefore fit.`
  },
  why: {
    de: `**Der kürzeste Weg** zwischen zwei Punkten ist die gerade Strecke. Im Dreieck ABC führt die Seite c direkt von A nach B. Der Weg über die Ecke C ist ein Umweg der Länge b + a. Also gilt **c < a + b**. Das ist wie bei einer Wiese: Quer hinüber ist kürzer als um die Ecke.

Dasselbe gilt für die anderen Seiten: b < a + c, also b − a < c. Und a < b + c, also a − b < c. Die dritte Seite muss deshalb länger sein als der Unterschied der beiden anderen.

**Und wenn die Bedingung erfüllt ist?** Zeichne die Strecke c. Um A zeichnest du einen Kreis mit Radius b, um B einen mit Radius a. Liegt c zwischen dem Unterschied und der Summe, schneiden sich die Kreise in zwei Punkten. Jeder davon kann die Ecke C sein. Die zwei Dreiecke sind Spiegelbilder, also deckungsgleich. Drei passende Seiten legen die Form des Dreiecks fest.

Bei c = a + b berühren sich die Kreise nur in einem Punkt auf der Strecke c: Das „Dreieck“ hat keine Höhe. Ist c genau der Unterschied (und a ≠ b), berühren sie sich auch nur in einem Punkt, auf der Verlängerung von c.`,
    zh: `两点之间**最短的路**是直线段。在三角形 ABC 中，边 c 直接从 A 到 B。经过顶点 C 的路是绕路，长度为 b + a。所以 **c < a + b**。这就像过草地：斜穿过去比沿着拐角走近。

另外两条边也一样：b < a + c，所以 b − a < c；a < b + c，所以 a − b < c。因此第三边一定比另外两边的差长。

**如果条件满足了呢？**先画线段 c。以 A 为圆心、b 为半径画一个圆，以 B 为圆心、a 为半径再画一个圆。只要 c 在两边的差与和之间，两个圆就交于两点。任何一个交点都可以作为顶点 C。这两个三角形互为镜像，所以全等。三条合适的边确定了三角形的形状。

当 c = a + b 时，两圆只在线段 c 上的一个点相切：这个“三角形”没有高。当 c 正好等于两边之差（且 a ≠ b）时，两圆也只在一个点相切，这个点在 c 的延长线上。`,
    en: `**The shortest way** between two points is the straight line segment. In triangle ABC the side c goes directly from A to B. The way via the corner C is a detour of length b + a. So **c < a + b**. It is like a lawn: straight across is shorter than round the corner.

The same holds for the other sides: b < a + c, so b − a < c. And a < b + c, so a − b < c. That is why the third side must be longer than the difference of the other two.

**And if the condition is met?** Draw the segment c. Draw a circle around A with radius b and one around B with radius a. If c lies between the difference and the sum, the circles cross in two points. Either of them can be the corner C. The two triangles are mirror images, so they are congruent. Three fitting sides fix the shape of the triangle.

For c = a + b the circles only touch, at one point on the segment c: this “triangle” has no height. If c is exactly the difference (and a ≠ b), they also touch at just one point, on the extension of c.`
  },
  formula: {
    intro: { de: 'Sind zwei Seiten a und b gegeben, muss die dritte Seite c in diesem Bereich liegen:', zh: '如果已知两条边 a 和 b，第三边 c 必须在下面的范围内：', en: 'If two sides a and b are given, the third side c must lie in this range:' },
    eq: '|a − b| < c < a + b',
    read: { de: 'c ist größer als der Unterschied von a und b und kleiner als ihre Summe.', zh: 'c 大于 a 与 b 的差，小于它们的和。', en: 'c is greater than the difference of a and b and less than their sum.' },
    symbols: [
      ['a, b', { de: 'die zwei gegebenen Seiten (hier in cm)', zh: '已知的两条边（这里单位为 cm）', en: 'the two given sides (here in cm)' }],
      ['c', { de: 'die dritte Seite (in derselben Einheit)', zh: '第三条边（单位相同）', en: 'the third side (in the same unit)' }],
      ['|a − b|', { de: 'Unterschied der Längen: größere minus kleinere', zh: '两个长度的差：大的减小的', en: 'difference of the lengths: larger minus smaller' }]
    ],
    example: { de: 'a = 3 cm, b = 5 cm: Der Unterschied ist 2 cm, die Summe 8 cm. Also 2 cm < c < 8 cm.', zh: 'a = 3 cm，b = 5 cm：差是 2 cm，和是 8 cm。所以 2 cm < c < 8 cm。', en: 'a = 3 cm, b = 5 cm: the difference is 2 cm, the sum 8 cm. So 2 cm < c < 8 cm.' }
  },
  mistakes: [
    {
      claim: { de: '„Es genügt, wenn irgendwelche zwei Seiten zusammen länger sind als die dritte.“', zh: '“只要有某两条边加起来比第三条长就行了。”', en: '"It is enough if some two sides together are longer than the third."' },
      fix: { de: 'Bei 2, 3 und 6 cm ist 3 + 6 > 2, trotzdem gibt es kein Dreieck. Entscheidend ist die längste Seite: 2 + 3 ist nicht größer als 6.', zh: '2、3、6 cm 中有 3 + 6 > 2，可还是围不成三角形。关键是最长边：2 + 3 并不大于 6。', en: 'With 2, 3 and 6 cm we have 3 + 6 > 2, yet there is no triangle. The longest side decides: 2 + 3 is not greater than 6.' }
    },
    {
      claim: { de: '„Bei c = a + b entsteht noch ein ganz flaches Dreieck.“', zh: '“c = a + b 时还能得到一个很扁的三角形。”', en: '"For c = a + b you still get a very flat triangle."' },
      fix: { de: 'Alle drei Ecken liegen dann auf einer Geraden. Die Figur hat keine Fläche und ist kein Dreieck. Darum steht in der Formel < und nicht ≤.', zh: '这时三个顶点在同一条直线上，图形没有面积，不是三角形。所以公式里用 < 而不是 ≤。', en: 'All three corners then lie on one straight line. The figure has no area and is not a triangle. That is why the formula has < and not ≤.' }
    },
    {
      claim: { de: '„Ein kurzer dritter Stab geht immer.“', zh: '“第三根棍子短一点总是可以的。”', en: '"A short third stick always works."' },
      fix: { de: 'Bei a = 3 cm und b = 5 cm ist c = 1 cm zu kurz: 3 + 1 ist kleiner als 5. Es gibt auch eine untere Grenze.', zh: '当 a = 3 cm、b = 5 cm 时，c = 1 cm 太短：3 + 1 小于 5。长度还有下限。', en: 'With a = 3 cm and b = 5 cm, c = 1 cm is too short: 3 + 1 is less than 5. There is a lower limit too.' }
    },
    {
      claim: { de: '„Die größte mögliche Seite c ist 7 cm.“', zh: '“c 最长只能是 7 cm。”', en: '"The longest possible side c is 7 cm."' },
      fix: { de: '7 cm ist nur die größte **ganze** Länge. Auch 7,5 cm oder 7,9 cm gehen. Erst ab 8 cm klappt es nicht mehr. Eine größte mögliche Länge gibt es hier gar nicht.', zh: '7 cm 只是最大的**整数**长度。7.5 cm 或 7.9 cm 也可以，从 8 cm 起才不行。所以这里根本没有“最大长度”。', en: '7 cm is only the largest **whole** length. 7.5 cm or 7.9 cm also work. It only fails from 8 cm on. There is no largest possible length at all.' }
    }
  ],
  life: {
    de: `**Abkürzen:** Wer quer über einen Platz läuft statt an zwei Rändern entlang, nutzt die Dreiecksungleichung.

**Stabile Bauten:** Kräne, viele Brücken und Dachstühle enthalten lauter Dreiecke. Drei feste Seiten lassen nur eine Form zu. Ein wackliges Rechteck aus Leisten wird durch eine schräge Strebe starr, denn sie teilt es in zwei Dreiecke.

In der nächsten Lektion „Kongruenzsätze: Welche Angaben legen ein Dreieck fest?“ untersuchst du, welche anderen Angaben außer drei Seiten ein Dreieck festlegen.`,
    zh: `**抄近路：**不沿着两条边走，而是斜穿广场，用的就是三角形不等式。

**稳固的结构：**起重机、许多桥梁和屋架里都是一个个三角形。三条边固定了，形状就只有一种。用木条钉成的长方形框会晃动，加一根斜撑就稳了，因为斜撑把它分成了两个三角形。

下一课“全等判定：哪些条件能确定三角形？”中，你将研究除了三条边，还有哪些条件能确定一个三角形。`,
    en: `**Short cuts:** if you walk straight across a square instead of along two of its edges, you use the triangle inequality.

**Stable structures:** cranes, many bridges and roof frames are full of triangles. Three fixed sides allow only one shape. A wobbly rectangle made of wooden strips becomes rigid with a diagonal brace, because the brace splits it into two triangles.

In the next lesson "Congruence rules: which data fix a triangle?" you will find out which data other than three sides fix a triangle.`
  },
  quiz: [
    {
      q: { de: 'Aus welchen drei Stäben lässt sich ein Dreieck legen?', zh: '下面哪三根木棍能围成三角形？', en: 'Which three sticks can be made into a triangle?' },
      options: [
        { de: '5 cm, 7 cm, 11 cm', zh: '5 cm、7 cm、11 cm', en: '5 cm, 7 cm, 11 cm' },
        { de: '3 cm, 4 cm, 8 cm', zh: '3 cm、4 cm、8 cm', en: '3 cm, 4 cm, 8 cm' },
        { de: '2 cm, 5 cm, 7 cm', zh: '2 cm、5 cm、7 cm', en: '2 cm, 5 cm, 7 cm' },
        { de: '1 cm, 6 cm, 8 cm', zh: '1 cm、6 cm、8 cm', en: '1 cm, 6 cm, 8 cm' }
      ],
      answer: 0,
      explain: { de: '5 + 7 = 12 ist größer als 11. Bei den anderen: 3 + 4 < 8, 2 + 5 = 7 (flach) und 1 + 6 < 8.', zh: '5 + 7 = 12，大于 11。其余几组：3 + 4 < 8，2 + 5 = 7（平摊），1 + 6 < 8。', en: '5 + 7 = 12 is greater than 11. For the others: 3 + 4 < 8, 2 + 5 = 7 (flat) and 1 + 6 < 8.' }
    },
    {
      q: { de: 'Zwei Seiten sind 4 cm und 7 cm lang. Wie viele ganze Zentimeter-Längen sind für die dritte Seite möglich?', zh: '两条边长 4 cm 和 7 cm。第三边可取多少种整数厘米长度？', en: 'Two sides are 4 cm and 7 cm long. How many whole-centimetre lengths are possible for the third side?' },
      options: [
        { de: '7', zh: '7 种', en: '7' },
        { de: '9', zh: '9 种', en: '9' },
        { de: '10', zh: '10 种', en: '10' },
        { de: '6', zh: '6 种', en: '6' }
      ],
      answer: 0,
      explain: { de: 'Es gilt 3 cm < c < 11 cm. Möglich sind 4, 5, 6, 7, 8, 9 und 10 cm, also 7 Längen. Die Grenzen 3 und 11 gehören nicht dazu.', zh: '有 3 cm < c < 11 cm。可取 4、5、6、7、8、9、10 cm，共 7 种。边界 3 和 11 不包括在内。', en: 'We have 3 cm < c < 11 cm. Possible are 4, 5, 6, 7, 8, 9 and 10 cm, so 7 lengths. The limits 3 and 11 do not count.' }
    },
    {
      q: { de: 'Anna wohnt 5 km Luftlinie von der Schule, Ben 2 km. Welche Entfernung (Luftlinie) zwischen den beiden Wohnungen ist unmöglich?', zh: '安娜家到学校的直线距离是 5 km，小本家到学校是 2 km。两家之间的直线距离不可能是多少？', en: 'Anna lives 5 km from school in a straight line, Ben 2 km. Which straight-line distance between their homes is impossible?' },
      options: [
        { de: '8 km', zh: '8 km', en: '8 km' },
        { de: '3 km', zh: '3 km', en: '3 km' },
        { de: '5 km', zh: '5 km', en: '5 km' },
        { de: '7 km', zh: '7 km', en: '7 km' }
      ],
      answer: 0,
      explain: { de: 'Die Entfernung liegt zwischen 5 − 2 = 3 km und 5 + 2 = 7 km. Die Grenzen sind hier erlaubt, weil die drei Orte auch auf einer Geraden liegen dürfen. 8 km ist zu weit.', zh: '这个距离在 5 − 2 = 3 km 和 5 + 2 = 7 km 之间。这里可以取边界值，因为三个地点允许在同一直线上。8 km 太远了。', en: 'The distance lies between 5 − 2 = 3 km and 5 + 2 = 7 km. The limits are allowed here, because the three places may lie on one straight line. 8 km is too far.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => 2 + 3, note: 'two short sticks 2 cm + 3 cm' },
    { v: 2, calc: () => 5 - 3, note: 'lower limit for a=3, b=5' },
    { v: 8, calc: () => 3 + 5, note: 'upper limit for a=3, b=5' },
    { v: 7, calc: () => 3 + 5 - 1, note: 'largest whole c' },
    { v: 3, calc: () => 5 - 3 + 1, note: 'smallest whole c' },
    { v: 12, calc: () => 5 + 7, note: 'quiz 1' },
    { v: 3, calc: () => 7 - 4, note: 'quiz 2 lower limit' },
    { v: 11, calc: () => 7 + 4, note: 'quiz 2 upper limit' },
    { v: 7, calc: () => 11 - 3 - 1, note: 'quiz 2 count' },
    { v: 3, calc: () => 5 - 2, note: 'quiz 3 min' },
    { v: 7, calc: () => 5 + 2, note: 'quiz 3 max' }
  ]
});
