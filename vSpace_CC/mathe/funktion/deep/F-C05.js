/* F-C05 · Wissen: Der Weg um das Beet – quadratische Gleichungen / 花坛四周的小路：二次方程 / The path round the flower bed: quadratic equations */
Lab.deep({
  id: 'F-C05',
  lead: {
    de: 'Ein Weg rund um ein Beet: Wird er breiter, wächst seine Fläche immer schneller, denn die Breite x kommt auch im Quadrat vor. Wer zu einer gegebenen Fläche die passende Breite sucht, löst eine **quadratische** [[gleichung]].',
    zh: '花坛四周有一条小路：小路越宽，它的面积增长得越来越快，因为宽度 x 还以平方的形式出现。已知面积求宽度，就是在解一个**二次**[[gleichung]]。',
    en: 'A path all round a flower bed: the wider it gets, the faster its area grows, because the width x also appears squared. To find the width that belongs to a given area you solve a **quadratic** [[gleichung]].'
  },
  seen: {
    de: `Das Beet ist 6 m lang und 4 m breit, seine Fläche also 24 m². Rundherum liegt ein Weg der Breite x. Mit dem Regler „Breite des Wegs“ änderst du x. Die Anzeige nennt das Außenmaß und die Fläche des Wegs, und im Diagramm „Fläche des Wegs“ wandert ein Punkt auf einer gekrümmten Kurve.

Zuerst solltest du schätzen: Bei 1 m Breite hat der Weg 24 m². Wie viel sind es bei 2 m? Viele denken an 48 m². Es sind aber **56 m²**, also mehr als das Doppelte.

Dann hast du die Breite gesucht, bei der der Weg so groß ist wie das Beet: Bei **x = 1 m** misst alles zusammen 8 m × 6 m, und der Weg hat 8 · 6 − 24 = 24 m².

Danach waren Pflastersteine für 56 m² da. Bei **x = 2 m** (außen 10 m × 8 m) hat der Weg genau 56 m². Die nächstkleinere Breite am Regler ist 1,75 m, dort sind es nur 47,25 m². Dabei bliebe also ein Teil der Steine übrig.

So sieht die Messreihe aus:

<table><tr><th>x</th><th>Außenmaß</th><th>Fläche des Wegs</th></tr><tr><td>0 m</td><td>6 m × 4 m</td><td>0 m²</td></tr><tr><td>0,5 m</td><td>7 m × 5 m</td><td>11 m²</td></tr><tr><td>1 m</td><td>8 m × 6 m</td><td>24 m²</td></tr><tr><td>1,5 m</td><td>9 m × 7 m</td><td>39 m²</td></tr><tr><td>2 m</td><td>10 m × 8 m</td><td>56 m²</td></tr></table>

Die Breite steigt jedes Mal um 0,5 m, die Fläche aber um 11 m², 13 m², 15 m² und 17 m². Die Zuwächse werden immer größer. Deshalb ist der [[funktion|Graph]] keine Gerade.`,
    zh: `花坛长 6 m、宽 4 m，所以面积是 24 m²。四周是一条宽为 x 的小路。用“小路宽度”滑块可以改变 x。读数给出外围尺寸和小路面积，在“小路的面积”图中，有一个点沿着一条弯曲的曲线移动。

你先要估计：小路宽 1 m 时面积是 24 m²，宽 2 m 时是多少？很多人会想到 48 m²。实际上是 **56 m²**，比两倍还多。

接着你寻找让小路和花坛一样大的宽度：**x = 1 m** 时整体为 8 m × 6 m，小路面积是 8 · 6 − 24 = 24 m²。

然后给了你够铺 56 m² 的铺路石。**x = 2 m**（外围 10 m × 8 m）时小路正好是 56 m²。滑块上小一档的宽度是 1.75 m，这时只有 47.25 m²，石头用不完。

测量结果如下：

<table><tr><th>x</th><th>外围尺寸</th><th>小路面积</th></tr><tr><td>0 m</td><td>6 m × 4 m</td><td>0 m²</td></tr><tr><td>0.5 m</td><td>7 m × 5 m</td><td>11 m²</td></tr><tr><td>1 m</td><td>8 m × 6 m</td><td>24 m²</td></tr><tr><td>1.5 m</td><td>9 m × 7 m</td><td>39 m²</td></tr><tr><td>2 m</td><td>10 m × 8 m</td><td>56 m²</td></tr></table>

宽度每次增加 0.5 m，面积却依次增加 11 m²、13 m²、15 m² 和 17 m²。增加量越来越大，所以它的[[funktion]]图像不是直线。`,
    en: `The bed is 6 m long and 4 m wide, so its area is 24 m². All round it lies a path of width x. With the slider “Width of the path” you change x. The readout gives the outer size and the area of the path, and in the diagram “Area of the path” a dot moves along a curved line.

First you had to estimate: at a width of 1 m the path has 24 m². How much is it at 2 m? Many people think of 48 m². But it is **56 m²**, more than double.

Then you looked for the width at which the path is as large as the bed: at **x = 1 m** everything together measures 8 m × 6 m, and the path has 8 · 6 − 24 = 24 m².

After that there were paving stones for 56 m². At **x = 2 m** (outside 10 m × 8 m) the path has exactly 56 m². The next smaller width on the slider is 1.75 m, where it is only 47.25 m². So the stones would not be used up.

This is the series of measurements:

<table><tr><th>x</th><th>Outer size</th><th>Area of the path</th></tr><tr><td>0 m</td><td>6 m × 4 m</td><td>0 m²</td></tr><tr><td>0.5 m</td><td>7 m × 5 m</td><td>11 m²</td></tr><tr><td>1 m</td><td>8 m × 6 m</td><td>24 m²</td></tr><tr><td>1.5 m</td><td>9 m × 7 m</td><td>39 m²</td></tr><tr><td>2 m</td><td>10 m × 8 m</td><td>56 m²</td></tr></table>

The width goes up by 0.5 m each time, but the area goes up by 11 m², 13 m², 15 m² and 17 m². The increases keep getting larger. That is why the [[funktion|graph]] is not a straight line.`
  },
  why: {
    de: `**Warum steckt ein x² darin?** Zerlege den Weg in Gedanken. An den beiden langen Seiten des Beets liegt je ein Streifen von 6 m mal x, an den beiden kurzen Seiten je ein Streifen von 4 m mal x. Zusammen sind das 20x. In den vier Ecken bleiben aber noch Lücken: vier Quadrate mit der Seitenlänge x, also 4x². Damit ist A(x) = 4x² + 20x.

Dasselbe erhältst du, wenn du große Fläche minus Beet rechnest und die Klammern ausmultiplizierst: (6 + 2x)(4 + 2x) − 24 = 24 + 12x + 8x + 4x² − 24. Zwei ganz verschiedene Wege führen zum selben Term. Das ist eine gute Probe. Rechne zum Beispiel für x = 1 beide Terme aus: Jedes Mal kommt dieselbe Fläche heraus.

Wie bei einem Bilderrahmen gilt: Ein breiterer Rand liefert nicht nur breitere Streifen, auch die Ecken werden größer, und zwar in Länge **und** Breite zugleich.

**Warum hilft Faktorisieren?** Aus 4x² + 20x = 56 wird durch eine [[aequivalenzumformung]] nach der anderen (durch 4 teilen, dann 14 abziehen) x² + 5x − 14 = 0. Links steht das Produkt (x + 7)(x − 2). Du kannst das durch Ausmultiplizieren prüfen. Ein Produkt ist nur dann null, wenn mindestens ein Faktor null ist. Also gilt x = −7 oder x = 2. Die Zahl −7 erfüllt zwar die Gleichung, als Wegbreite hat sie aber keinen Sinn.

**Gibt es nur eine passende Breite?** Ja. Für x ≥ 0 werden sowohl 4x² als auch 20x größer, wenn x wächst. Die Wegfläche steigt also ständig und kann jeden Wert nur einmal annehmen.`,
    zh: `**式子里为什么有 x²？** 在脑中把小路拆开。花坛两条长边旁各有一条 6 m 乘 x 的长条，两条短边旁各有一条 4 m 乘 x 的长条，合起来是 20x。但四个角上还有空缺：四个边长为 x 的正方形，即 4x²。所以 A(x) = 4x² + 20x。

用大面积减花坛面积，再把括号乘开，结果相同：(6 + 2x)(4 + 2x) − 24 = 24 + 12x + 8x + 4x² − 24。两条完全不同的路得到同一个式子，这是很好的检验。比如把 x = 1 代入两个式子，两次得到的面积相同。

就像相框一样：边框加宽，不仅长条变宽，四个角也变大，而且长和宽**同时**变大。

**为什么因式分解有用？** 对 4x² + 20x = 56 依次做[[aequivalenzumformung]]（两边先除以 4，再减 14），得到 x² + 5x − 14 = 0。左边等于乘积 (x + 7)(x − 2)，你可以乘开来验证。只有当至少一个因数为零时，乘积才为零。所以 x = −7 或 x = 2。−7 虽然满足方程，作为小路宽度却没有意义。

**合适的宽度只有一个吗？** 是的。当 x ≥ 0 时，x 增大，4x² 和 20x 都增大。所以小路面积一直上升，每个值只能取到一次。`,
    en: `**Why is there an x² in it?** Take the path apart in your head. Along each of the two long sides of the bed lies a strip of 6 m by x, along each of the two short sides a strip of 4 m by x. Together that is 20x. But there are still gaps in the four corners: four squares with side length x, that is 4x². So A(x) = 4x² + 20x.

You get the same if you take the large area minus the bed and multiply out the brackets: (6 + 2x)(4 + 2x) − 24 = 24 + 12x + 8x + 4x² − 24. Two quite different ways lead to the same term. That is a good check. For example, work out both terms for x = 1: you get the same area both times.

It is like a picture frame: a wider border does not only give wider strips, the corners also grow, in length **and** width at the same time.

**Why does factorising help?** By one [[aequivalenzumformung]] after another (divide by 4, then subtract 14), 4x² + 20x = 56 becomes x² + 5x − 14 = 0. The left side is the product (x + 7)(x − 2). You can check this by multiplying out. A product is zero only if at least one factor is zero. So x = −7 or x = 2. The number −7 does satisfy the equation, but as a path width it makes no sense.

**Is there only one suitable width?** Yes. For x ≥ 0, both 4x² and 20x get larger when x grows. So the path area rises all the time and can take each value only once.`
  },
  formula: {
    intro: {
      de: 'Nicht jede quadratische Gleichung lässt sich leicht faktorisieren. Bringe sie auf die Form x² + px + q = 0, dann hilft immer die **pq-Formel**:',
      zh: '并不是每个二次方程都容易因式分解。先把它化成 x² + px + q = 0 的形式，然后总可以用**求根公式**（pq 公式）：',
      en: 'Not every quadratic equation is easy to factorise. Bring it into the form x² + px + q = 0, then the **pq formula** always helps:'
    },
    eq: 'x₁,₂ = −p/2 ± √((p/2)² − q)',
    read: {
      de: 'x eins, zwei ist gleich minus p halbe plus minus Wurzel aus p halbe zum Quadrat minus q.',
      zh: 'x 一和 x 二等于负的二分之 p，加减根号下的式子：二分之 p 整体的平方，再减 q。',
      en: 'x one, two equals minus p over two, plus or minus the square root of: the square of p over two, minus q.'
    },
    symbols: [
      ['x', { de: 'gesuchte Zahl, hier die Wegbreite in m (Zahlenwert)', zh: '要求的数，这里是以 m 为单位的小路宽度（数值）', en: 'the number wanted, here the path width in m (its value)' }],
      ['p', { de: 'die Zahl vor x, hier 5', zh: 'x 前面的数，这里是 5', en: 'the number in front of x, here 5' }],
      ['q', { de: 'die Zahl ohne x (mit Vorzeichen), hier −14', zh: '不含 x 的数（连同符号），这里是 −14', en: 'the number without x (with its sign), here −14' }],
      ['(p/2)² − q', { de: 'der Term unter der Wurzel; ist er negativ, gibt es keine reelle Lösung', zh: '根号下的式子；如果它是负数，就没有实数解', en: 'the term under the root; if it is negative, there is no real solution' }]
    ],
    example: {
      de: `Für 56 m²: Aus x² + 5x − 14 = 0 folgt p = 5 und q = −14. Unter der Wurzel steht 2,5² − (−14) = 6,25 + 14 = 20,25, und √20,25 = 4,5. Also x₁ = −2,5 + 4,5 = 2 und x₂ = −2,5 − 4,5 = −7. Der Weg wird **2 m** breit.`,
      zh: `铺 56 m²：由 x² + 5x − 14 = 0 得 p = 5，q = −14。根号下是 2.5² − (−14) = 6.25 + 14 = 20.25，而 √20.25 = 4.5。所以 x₁ = −2.5 + 4.5 = 2，x₂ = −2.5 − 4.5 = −7。小路宽 **2 m**。`,
      en: `For 56 m²: from x² + 5x − 14 = 0 you read p = 5 and q = −14. Under the root stands 2.5² − (−14) = 6.25 + 14 = 20.25, and √20.25 = 4.5. So x₁ = −2.5 + 4.5 = 2 and x₂ = −2.5 − 4.5 = −7. The path will be **2 m** wide.`
    },
    deeper: {
      de: `**Woher kommt die Formel?** Durch quadratisches Ergänzen. x² + px + q = 0 heißt x² + px = −q. Addiere auf beiden Seiten (p/2)². Links steht dann nach der [[binomische_formel|binomischen Formel]] ein Quadrat: (x + p/2)² = (p/2)² − q. Ist die rechte Seite nicht negativ, kann x + p/2 die positive oder die negative Wurzel daraus sein. Ziehe danach p/2 ab.

Als Bild (für positive p und x): x² ist ein Quadrat, px sind zwei Streifen der Breite p/2 an zwei seiner Seiten. Es fehlt nur noch das kleine Eckquadrat (p/2)², dann ist das große Quadrat vollständig.`,
      zh: `**公式从哪里来？** 来自配方法。x² + px + q = 0 即 x² + px = −q。两边都加上 (p/2)²。根据[[binomische_formel|完全平方公式]]，左边成为一个平方：(x + p/2)² = (p/2)² − q。如果右边不是负数，x + p/2 可以是它的正平方根或负平方根。最后再减去 p/2。

用图来看（p 和 x 为正数时）：x² 是一个正方形，px 是贴在它两条边上、宽为 p/2 的两个长条。只缺角上的小正方形 (p/2)²，补上后大正方形就完整了。`,
      en: `**Where does the formula come from?** From completing the square. x² + px + q = 0 means x² + px = −q. Add (p/2)² on both sides. By the [[binomische_formel]] the left side is then a square: (x + p/2)² = (p/2)² − q. If the right side is not negative, x + p/2 can be its positive or its negative square root. Then subtract p/2.

As a picture (for positive p and x): x² is a square, px is two strips of width p/2 on two of its sides. Only the small corner square (p/2)² is missing, then the large square is complete.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so breiter Weg, doppelt so große Fläche.“', zh: '“小路宽一倍，面积也大一倍。”', en: '"A path twice as wide has twice the area."' },
      fix: {
        de: 'Das gilt nur für proportionale Zusammenhänge. Hier wächst der Anteil 4x² bei doppelter Breite auf das Vierfache: von 24 m² bei 1 m auf 56 m² bei 2 m, nicht auf 48 m².',
        zh: '这只对正比例关系成立。这里宽度加倍时，4x² 部分变成 4 倍：从 1 m 时的 24 m² 变为 2 m 时的 56 m²，而不是 48 m²。',
        en: 'That is true only for proportional relationships. Here the part 4x² becomes four times as large when the width doubles: from 24 m² at 1 m to 56 m² at 2 m, not to 48 m².'
      }
    },
    {
      claim: { de: '„Außen ist das Ganze (6 + x) m lang und (4 + x) m breit.“', zh: '“外围长 (6 + x) m，宽 (4 + x) m。”', en: '"The outside is (6 + x) m long and (4 + x) m wide."' },
      fix: {
        de: 'Der Weg liegt auf **beiden** Seiten, also kommt x zweimal dazu: 6 + 2x und 4 + 2x. Bei x = 1 m ist das Ganze 8 m × 6 m groß und nicht 7 m × 5 m.',
        zh: '小路在**两侧**都有，所以要加两次 x：6 + 2x 和 4 + 2x。x = 1 m 时整体是 8 m × 6 m，而不是 7 m × 5 m。',
        en: 'The path lies on **both** sides, so x is added twice: 6 + 2x and 4 + 2x. At x = 1 m the whole thing is 8 m × 6 m, not 7 m × 5 m.'
      }
    },
    {
      claim: { de: '„Aus 4x(x + 5) = 56 folgt 4x = 56 oder x + 5 = 56.“', zh: '“由 4x(x + 5) = 56 可得 4x = 56 或 x + 5 = 56。”', en: '"From 4x(x + 5) = 56 it follows that 4x = 56 or x + 5 = 56."' },
      fix: {
        de: 'Der Schluss von einem Produkt auf seine Faktoren klappt nur bei **null**. Bei 56 gibt es unendlich viele Faktorpaare. Bringe also zuerst alles auf eine Seite, sodass rechts 0 steht.',
        zh: '由乘积推断因数，只有乘积为**零**时才行。乘积为 56 的因数组合有无穷多个。所以要先把所有项移到一边，使右边为 0。',
        en: 'Going from a product to its factors works only for **zero**. For 56 there are infinitely many pairs of factors. So first bring everything to one side, so that 0 stands on the right.'
      }
    },
    {
      claim: { de: '„Kommt −7 heraus, habe ich mich verrechnet.“', zh: '“算出 −7，说明我算错了。”', en: '"If −7 comes out, I have made a mistake."' },
      fix: {
        de: 'Nein. (−7)² + 5 · (−7) − 14 = 0, die Zahl löst die Gleichung wirklich. Sie passt nur nicht zur Sachaufgabe, weil eine Breite nicht negativ sein kann. Prüfe jede Lösung an der Aufgabe.',
        zh: '不是。(−7)² + 5 · (−7) − 14 = 0，这个数确实是方程的解。它只是不符合实际问题，因为宽度不能为负。每个解都要放回题目里检验。',
        en: 'No. (−7)² + 5 · (−7) − 14 = 0, the number really does solve the equation. It just does not fit the real problem, because a width cannot be negative. Check every solution against the problem.'
      }
    }
  ],
  life: {
    de: `Ränder und Rahmen gibt es überall: der Weg um ein Beet, der Rahmen um ein Foto, ein Streifen Fliesen um ein Becken. Wer Material für eine bestimmte Fläche hat und die Breite sucht, landet bei einer quadratischen Gleichung.

Auch in der Fahrschule steckt eine: Nach der Faustformel ist der Anhalteweg in Metern 3 · y + y², wobei y die Geschwindigkeit in km/h geteilt durch 10 ist. Bei 50 km/h sind das 15 m + 25 m = 40 m. Fragt man umgekehrt, bei welcher Geschwindigkeit der Anhalteweg nach dieser Regel 40 m beträgt, muss man y² + 3y − 40 = 0 lösen. Echte Bremswege hängen zusätzlich von Straße, Reifen und Wetter ab.

In der nächsten Lektion, „Die Wurzelfunktion: Wie weit sieht man vom Turm?“, geht es um die Umkehrung des Quadrierens: die Wurzel.`,
    zh: `边框到处都有：花坛四周的小路、照片外的相框、水池周围的一圈瓷砖。手头的材料够铺一定面积、想知道能做多宽时，就会遇到二次方程。

驾校里也藏着一个：按德国的经验公式，停车距离（米）是 3 · y + y²，其中 y 是以 km/h 表示的车速除以 10。50 km/h 时就是 15 m + 25 m = 40 m。反过来问按这条规则车速多大时停车距离为 40 m，就要解 y² + 3y − 40 = 0。实际的刹车距离还取决于路面、轮胎和天气。

下一课“平方根函数：从塔上能看多远？”讲的是平方的逆运算：开平方根。`,
    en: `Borders and frames are everywhere: the path round a flower bed, the frame round a photo, a strip of tiles round a pool. If you have material for a certain area and want to know the width, you end up with a quadratic equation.

There is one in driving lessons too: by the German rule of thumb, the stopping distance in metres is 3 · y + y², where y is the speed in km/h divided by 10. At 50 km/h that is 15 m + 25 m = 40 m. If you ask the other way round at which speed the stopping distance is 40 m by this rule, you have to solve y² + 3y − 40 = 0. Real braking distances also depend on the road, the tyres and the weather.

The next lesson, "The square root function: how far can you see from a tower?", is about the reverse of squaring: the square root.`
  },
  quiz: [
    {
      q: { de: 'Ein Beet ist 6 m × 4 m groß. Wie groß ist die Fläche eines 3 m breiten Wegs rundherum?', zh: '花坛为 6 m × 4 m。四周 3 m 宽的小路面积是多少？', en: 'A bed measures 6 m × 4 m. What is the area of a path 3 m wide all round it?' },
      options: [
        { de: '96 m²', zh: '96 m²', en: '96 m²' },
        { de: '120 m²', zh: '120 m²', en: '120 m²' },
        { de: '72 m²', zh: '72 m²', en: '72 m²' }
      ],
      answer: 0,
      explain: { de: '4 · 3² + 20 · 3 = 36 + 60 = 96. 120 m² ist die gesamte Fläche mit Beet.', zh: '4 · 3² + 20 · 3 = 36 + 60 = 96。120 m² 是连花坛在内的总面积。', en: '4 · 3² + 20 · 3 = 36 + 60 = 96. 120 m² is the whole area including the bed.' }
    },
    {
      q: { de: 'Welche Lösungen hat x² + 5x − 6 = 0?', zh: 'x² + 5x − 6 = 0 的解是什么？', en: 'What are the solutions of x² + 5x − 6 = 0?' },
      options: [
        { de: 'x = 1 und x = −6', zh: 'x = 1 和 x = −6', en: 'x = 1 and x = −6' },
        { de: 'x = −1 und x = 6', zh: 'x = −1 和 x = 6', en: 'x = −1 and x = 6' },
        { de: 'x = 2 und x = 3', zh: 'x = 2 和 x = 3', en: 'x = 2 and x = 3' }
      ],
      answer: 0,
      explain: { de: '(x − 1)(x + 6) = x² + 5x − 6. Ein Faktor ist null für x = 1 oder x = −6.', zh: '(x − 1)(x + 6) = x² + 5x − 6。当 x = 1 或 x = −6 时有一个因数为零。', en: '(x − 1)(x + 6) = x² + 5x − 6. One factor is zero for x = 1 or x = −6.' }
    },
    {
      q: { de: 'Ein anderes Beet ist 5 m × 3 m groß. Der Weg der Breite x rundherum soll 20 m² haben. Welche Gleichung passt (x in m)?', zh: '另一个花坛为 5 m × 3 m。四周宽 x 的小路面积要为 20 m²。哪个方程正确（x 以 m 为单位）？', en: 'Another bed measures 5 m × 3 m. The path of width x all round is to have 20 m². Which equation fits (x in m)?' },
      options: [
        { de: '4x² + 16x = 20', zh: '4x² + 16x = 20', en: '4x² + 16x = 20' },
        { de: 'x² + 8x = 20', zh: 'x² + 8x = 20', en: 'x² + 8x = 20' },
        { de: '16x = 20', zh: '16x = 20', en: '16x = 20' }
      ],
      answer: 0,
      explain: { de: '(5 + 2x)(3 + 2x) − 15 = 4x² + 16x. Bei 16x = 20 würden die vier Eckquadrate fehlen.', zh: '(5 + 2x)(3 + 2x) − 15 = 4x² + 16x。16x = 20 漏掉了四个角上的正方形。', en: '(5 + 2x)(3 + 2x) − 15 = 4x² + 16x. With 16x = 20 the four corner squares would be missing.' }
    }
  ],
  ledger: [
    { v: 24, calc: () => 6 * 4, note: 'area of the bed, also path area at x = 1' },
    { v: 56, calc: () => (6 + 4) * (4 + 4) - 24, note: 'path area at x = 2' },
    { v: 48, calc: () => 2 * 24, note: 'wrong proportional guess' },
    { v: 47.25, calc: () => (6 + 3.5) * (4 + 3.5) - 24, note: 'path area at x = 1.75' },
    { v: 11, calc: () => 7 * 5 - 24, note: 'path area at x = 0.5' },
    { v: 39, calc: () => 9 * 7 - 24, note: 'path area at x = 1.5' },
    { v: 13, calc: () => 24 - 11, note: 'increase 0.5 → 1' },
    { v: 15, calc: () => 39 - 24, note: 'increase 1 → 1.5' },
    { v: 17, calc: () => 56 - 39, note: 'increase 1.5 → 2' },
    { v: 20, calc: () => 2 * 6 + 2 * 4, note: 'coefficient of the strips' },
    { v: 14, calc: () => 56 / 4, note: 'q after dividing by 4' },
    { v: -7, calc: () => -2.5 - Math.sqrt(2.5 ** 2 + 14), note: 'negative solution' },
    { v: 2, calc: () => -2.5 + Math.sqrt(2.5 ** 2 + 14), note: 'positive solution' },
    { v: 6.25, calc: () => 2.5 ** 2, note: '(p/2)²' },
    { v: 20.25, calc: () => 2.5 ** 2 + 14, note: 'term under the root' },
    { v: 4.5, calc: () => Math.sqrt(20.25), note: 'square root' },
    { v: 40, calc: () => 3 * 5 + 5 ** 2, note: 'stopping distance at 50 km/h, rule of thumb' },
    { v: 15, calc: () => 3 * 5, note: 'reaction distance' },
    { v: 25, calc: () => 5 ** 2, note: 'braking distance' },
    { v: 96, calc: () => 12 * 10 - 24, note: 'quiz: path area at x = 3' },
    { v: 120, calc: () => 12 * 10, note: 'quiz: total area at x = 3' },
    { v: 36, calc: () => 4 * 3 ** 2, note: 'quiz: corner squares at x = 3' },
    { v: 60, calc: () => 20 * 3, note: 'quiz: strips at x = 3' },
    { v: 16, calc: () => 2 * 5 + 2 * 3, note: 'quiz: coefficient of x for the 5 x 3 bed' }
  ]
});
