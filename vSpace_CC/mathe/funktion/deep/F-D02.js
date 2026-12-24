/* F-D02 · Wissen: Die Umkehrfunktion: Spiegeln an y = x / 反函数：关于 y = x 的反射 / The inverse function: reflecting in y = x */
Lab.deep({
  id: 'F-D02',
  lead: {
    de: 'Eine Funktion führt von x zu y. Ihre [[umkehrfunktion|Umkehrfunktion]] führt von y zurück zu x. Weil dabei x und y die Rollen tauschen, ist ihr Graph das **Spiegelbild an der Geraden y = x**.',
    zh: '函数把 x 带到 y。它的[[umkehrfunktion]]再从 y 回到 x。由于 x 和 y 互换了角色，反函数的图像就是原图像**关于直线 y = x 的镜像**。',
    en: 'A function leads from x to y. Its [[umkehrfunktion|inverse function]] leads from y back to x. Because x and y swap roles, its graph is the **mirror image in the line y = x**.'
  },
  seen: {
    de: `Der Graph von f(x) = 2x + 1 lag auf einer Glasscheibe. Du hast den Regler „Drehung um y = x (Anteil von 180°)“ bis 1 geschoben. Damit war die Scheibe um 180° um die Winkelhalbierende gedreht, und im Diagramm darunter erschien die blaue Gerade der Umkehrfunktion. Der Punkt P(1 | 3) kam bei P′(3 | 1) an.

Danach solltest du schätzen, wo sich die beiden Graphen schneiden. Du hast P verschoben, bis er bei x = −1 mit seinem Spiegelbild zusammenfiel: P(−1 | −1) liegt auf der Spiegelachse.

Bei f(x) = eˣ entstand als Spiegelbild der Graph des natürlichen Logarithmus. Die Anzeige rundet auf zwei Stellen:

<table><tr><th>Funktion</th><th>P auf f</th><th>P′ auf f⁻¹</th></tr><tr><td>2x + 1</td><td>(1 | 3)</td><td>(3 | 1)</td></tr><tr><td>2x + 1</td><td>(−1 | −1)</td><td>(−1 | −1)</td></tr><tr><td>eˣ</td><td>(0 | 1)</td><td>(1 | 0)</td></tr><tr><td>eˣ</td><td>(1 | 2,72)</td><td>(2,72 | 1)</td></tr></table>

Zum Schluss ging es um f(x) = x². Dort ist nur der rechte Ast (x ≥ 0) zugelassen; der linke ist im Diagramm gestrichelt. Der Punkt stand dort bei x = −1, und die Anzeige meldete, dass dieser Wert nicht im Definitionsbereich liegt. Erst durch diese Einschränkung entsteht beim Spiegeln wieder ein Funktionsgraph, nämlich der der Wurzelfunktion.`,
    zh: `f(x) = 2x + 1 的图像画在一块玻璃板上。你把滑块“绕 y = x 旋转（180° 的比例）”推到 1。这样玻璃板就绕角平分线转了 180°，下方图表里出现了反函数的蓝色直线。点 P(1 | 3) 到达了 P′(3 | 1)。

接着你要猜两个图像交在哪里。你移动 P，直到 x = −1 时它与自己的镜像重合：P(−1 | −1) 位于对称轴上。

对 f(x) = eˣ，镜像是自然对数的图像。读数保留两位小数：

<table><tr><th>函数</th><th>f 上的 P</th><th>f⁻¹ 上的 P′</th></tr><tr><td>2x + 1</td><td>(1 | 3)</td><td>(3 | 1)</td></tr><tr><td>2x + 1</td><td>(−1 | −1)</td><td>(−1 | −1)</td></tr><tr><td>eˣ</td><td>(0 | 1)</td><td>(1 | 0)</td></tr><tr><td>eˣ</td><td>(1 | 2.72)</td><td>(2.72 | 1)</td></tr></table>

最后讨论的是 f(x) = x²。这里只允许右边那一支（x ≥ 0）；图表中左边那一支画成虚线。那里点的位置是 x = −1，读数提示这个值不在定义域内。正是靠这一限制，反射后得到的才又是一个函数图像，即平方根函数的图像。`,
    en: `The graph of f(x) = 2x + 1 lay on a glass sheet. You pushed the slider "Turn about y = x (fraction of 180°)" up to 1. The sheet was then turned by 180° about the bisector, and in the diagram below the blue line of the inverse function appeared. The point P(1 | 3) arrived at P′(3 | 1).

Next you had to guess where the two graphs intersect. You moved P until, at x = −1, it coincided with its mirror image: P(−1 | −1) lies on the mirror line.

For f(x) = eˣ the mirror image was the graph of the natural logarithm. The readout rounds to two places:

<table><tr><th>function</th><th>P on f</th><th>P′ on f⁻¹</th></tr><tr><td>2x + 1</td><td>(1 | 3)</td><td>(3 | 1)</td></tr><tr><td>2x + 1</td><td>(−1 | −1)</td><td>(−1 | −1)</td></tr><tr><td>eˣ</td><td>(0 | 1)</td><td>(1 | 0)</td></tr><tr><td>eˣ</td><td>(1 | 2.72)</td><td>(2.72 | 1)</td></tr></table>

Finally came f(x) = x². Here only the right branch (x ≥ 0) is allowed; the left one is dashed in the diagram. The point was set to x = −1 there, and the readout said that this value is not in the domain. Only this restriction makes the reflection a graph of a function again, namely that of the square root function.`
  },
  why: {
    de: `**Warum tauschen die Koordinaten?** P(a | b) liegt auf dem Graphen von f, wenn b = f(a) ist. Die Umkehrfunktion sagt dasselbe rückwärts: a = f⁻¹(b). Also liegt P′(b | a) auf dem Graphen von f⁻¹.

**Warum ist das eine Spiegelung an y = x?** Die Mitte der Strecke von P nach P′ hat zweimal dieselbe Koordinate, nämlich (a + b)/2. Sie liegt also auf y = x. Von P nach P′ geht man um b − a in x-Richtung und um a − b in y-Richtung, also gleich weit nach rechts wie nach unten (oder umgekehrt). Diese Richtung steht senkrecht auf y = x. Mitte auf der Achse und Verbindung senkrecht zur Achse: Genau so ist ein Spiegelbild festgelegt.

**Und die Drehung im Raum?** Bei einer halben Drehung um eine Gerade läuft jeder Punkt auf einem Halbkreis, der senkrecht zu dieser Geraden steht. Er landet im gleichen Abstand auf der anderen Seite. Liegt die Gerade in der Zeichenebene, kommt der Punkt wieder in dieser Ebene an: am Spiegelbild. Es ist wie beim Umblättern einer Seite um den Buchfalz.

**Wann klappt das Umkehren?** Zu jedem y aus der Wertemenge darf nur **ein** x gehören. Anschaulich: Jede waagrechte Gerade trifft den Graphen höchstens einmal. Ist f streng monoton, haben verschiedene x immer verschiedene y, also ist f umkehrbar. Bei x² auf ganz ℝ scheitert das, denn 2² und (−2)² sind beide 4. Auf x ≥ 0 wächst x² streng, und die Umkehrung ist √x.

Dabei tauschen auch die Mengen: Der [[definitionsbereich|Definitionsbereich]] von f⁻¹ ist die Wertemenge von f. Die [[exponentialfunktion|Exponentialfunktion]] liefert nur positive Werte, deshalb gibt es ln x nur für x > 0.

**Was bedeutet ln x?** Der natürliche Logarithmus beantwortet die Frage: Mit welcher Zahl muss man e potenzieren, um x zu erhalten? Die Zahl e ist ungefähr 2,72. Aus e¹ = e wird also ln e = 1, und aus e⁰ = 1 wird ln 1 = 0. Das sind genau die vertauschten Punkte aus deiner Tabelle.`,
    zh: `**为什么坐标要互换？** 如果 b = f(a)，那么 P(a | b) 在 f 的图像上。反函数把同一件事倒过来说：a = f⁻¹(b)。所以 P′(b | a) 在 f⁻¹ 的图像上。

**为什么这就是关于 y = x 的反射？** 线段 PP′ 中点的两个坐标相同，都是 (a + b)/2，所以中点在 y = x 上。从 P 到 P′，x 方向走 b − a，y 方向走 a − b，也就是向右走多远就向下走多远（或者反过来）。这个方向垂直于 y = x。中点在轴上，连线又垂直于轴：镜像正是这样确定的。

**那空间中的旋转呢？** 绕一条直线转半圈时，每个点沿着一个与该直线垂直的半圆运动，最后落在另一侧同样距离处。如果这条直线在纸面内，点就会回到纸面上：正好落在镜像位置。这就像绕着书脊翻一页书。

**什么时候能反过来？** 值域中的每个 y 只能对应**一个** x。直观地说：任何水平直线与图像最多交一次。如果 f 严格单调，不同的 x 总给出不同的 y，所以 f 可逆。x² 在整个 ℝ 上做不到这一点，因为 2² 和 (−2)² 都是 4。在 x ≥ 0 上 x² 严格递增，反函数是 √x。

两个集合也随之互换：f⁻¹ 的[[definitionsbereich]]就是 f 的值域。[[exponentialfunktion]]只取正值，所以 ln x 只对 x > 0 有定义。

**ln x 是什么意思？** 自然对数回答的问题是：e 的几次方等于 x？数 e 约为 2.72。于是由 e¹ = e 得 ln e = 1，由 e⁰ = 1 得 ln 1 = 0。这正是你表格里坐标互换后的点。`,
    en: `**Why do the coordinates swap?** P(a | b) lies on the graph of f if b = f(a). The inverse function says the same thing backwards: a = f⁻¹(b). So P′(b | a) lies on the graph of f⁻¹.

**Why is this a reflection in y = x?** The midpoint of the segment from P to P′ has the same coordinate twice, namely (a + b)/2. So it lies on y = x. From P to P′ you go b − a in the x-direction and a − b in the y-direction, that is, as far to the right as downwards (or the other way round). This direction is perpendicular to y = x. Midpoint on the axis and connection perpendicular to the axis: that is exactly what fixes a mirror image.

**And the turn in space?** In half a turn about a line, every point moves on a semicircle perpendicular to that line. It lands at the same distance on the other side. If the line lies in the drawing plane, the point arrives in this plane again: at the mirror image. It is like turning a page about the fold of a book.

**When can a function be inverted?** To every y in the range only **one** x may belong. Picture it: every horizontal line meets the graph at most once. If f is strictly monotonic, different x always give different y, so f is invertible. For x² on all of ℝ this fails, because 2² and (−2)² are both 4. On x ≥ 0, x² increases strictly, and the inverse is √x.

The sets swap too: the [[definitionsbereich|domain]] of f⁻¹ is the range of f. The [[exponentialfunktion|exponential function]] gives only positive values, so ln x exists only for x > 0.

**What does ln x mean?** The natural logarithm answers the question: to which power must e be raised to give x? The number e is about 2.72. So e¹ = e gives ln e = 1, and e⁰ = 1 gives ln 1 = 0. These are exactly the swapped points from your table.`
  },
  formula: {
    intro: {
      de: 'Hin und wieder zurück: Beide Funktionen heben sich gegenseitig auf. Zum Berechnen löst du y = f(x) nach x auf und vertauschst dann x und y.',
      zh: '一去一回：两个函数互相抵消。计算时，先把 y = f(x) 解出 x，再交换 x 和 y。',
      en: 'There and back again: the two functions undo each other. To calculate, solve y = f(x) for x and then swap x and y.'
    },
    eq: 'f⁻¹(f(x)) = x    f(f⁻¹(x)) = x',
    read: {
      de: 'f hoch minus eins von f von x ist x, und f von f hoch minus eins von x ist x.',
      zh: 'f 的反函数作用在 f(x) 上得 x；f 作用在 f⁻¹(x) 上也得 x。',
      en: 'f inverse of f of x equals x, and f of f inverse of x equals x.'
    },
    symbols: [
      ['f', { de: 'umkehrbare Funktion', zh: '可逆函数', en: 'invertible function' }],
      ['f⁻¹', { de: 'Umkehrfunktion von f, nicht der Kehrwert 1/f', zh: 'f 的反函数，不是倒数 1/f', en: 'inverse function of f, not the reciprocal 1/f' }],
      ['x', { de: 'Zahl aus dem jeweiligen Definitionsbereich: links aus dem von f, rechts aus dem von f⁻¹', zh: '相应定义域中的数：左式取自 f 的定义域，右式取自 f⁻¹ 的定义域', en: 'number from the matching domain: on the left that of f, on the right that of f⁻¹' }]
    ],
    example: {
      de: `Für die Gerade aus dem Versuch:

y = 2x + 1
y − 1 = 2x
x = (y − 1)/2
Vertauschen: **f⁻¹(x) = (x − 1)/2**

Probe: f(1) = 3 und f⁻¹(3) = (3 − 1)/2 = 1.

Schnittpunkt mit f: 2x + 1 = (x − 1)/2, also 4x + 2 = x − 1. Daraus folgt 3x = −3 und **x = −1**, wie im Labor.`,
      zh: `以实验中的直线为例：

y = 2x + 1
y − 1 = 2x
x = (y − 1)/2
交换：**f⁻¹(x) = (x − 1)/2**

检验：f(1) = 3，f⁻¹(3) = (3 − 1)/2 = 1。

与 f 的交点：2x + 1 = (x − 1)/2，即 4x + 2 = x − 1。由此 3x = −3，**x = −1**，与实验一致。`,
      en: `For the straight line from the experiment:

y = 2x + 1
y − 1 = 2x
x = (y − 1)/2
Swap: **f⁻¹(x) = (x − 1)/2**

Check: f(1) = 3 and f⁻¹(3) = (3 − 1)/2 = 1.

Intersection with f: 2x + 1 = (x − 1)/2, so 4x + 2 = x − 1. It follows that 3x = −3 and **x = −1**, as in the lab.`
    },
    deeper: {
      de: `**Liegen die Schnittpunkte von f und f⁻¹ immer auf y = x?** Für streng wachsende f ja. Liegt (a | b) auf beiden Graphen, so ist f(a) = b und f(b) = a. Wäre a < b, dann wäre f(a) < f(b), also b < a. Das ist ein Widerspruch. Für a > b geht es genauso, also ist a = b.

**Steigung:** Beim Spiegeln tauschen die Seiten des Steigungsdreiecks. Aus der Steigung 2 wird 1/2.

**eˣ und ln x treffen sich nie:** Es gilt eˣ ≥ x + 1 > x. Der Graph von eˣ liegt also ganz oberhalb von y = x, sein Spiegelbild ganz darunter.`,
      zh: `**f 与 f⁻¹ 的交点总在 y = x 上吗？** 对严格递增的 f 是这样。若 (a | b) 同时在两个图像上，则 f(a) = b 且 f(b) = a。假设 a < b，就有 f(a) < f(b)，即 b < a，矛盾。a > b 的情形同理，所以 a = b。

**斜率：** 反射时斜率三角形的两条直角边互换。斜率 2 变成 1/2。

**eˣ 与 ln x 永不相交：** 有 eˣ ≥ x + 1 > x。所以 eˣ 的图像完全在 y = x 上方，它的镜像完全在下方。`,
      en: `**Do the intersection points of f and f⁻¹ always lie on y = x?** For strictly increasing f, yes. If (a | b) lies on both graphs, then f(a) = b and f(b) = a. If a < b, then f(a) < f(b), so b < a. That is a contradiction. The case a > b works the same way, so a = b.

**Slope:** reflecting swaps the sides of the slope triangle. A slope of 2 becomes 1/2.

**eˣ and ln x never meet:** we have eˣ ≥ x + 1 > x. So the graph of eˣ lies entirely above y = x, its mirror image entirely below.`
    }
  },
  mistakes: [
    {
      claim: { de: '„f⁻¹(x) ist dasselbe wie 1/f(x).“', zh: '“f⁻¹(x) 就是 1/f(x)。”', en: '"f⁻¹(x) is the same as 1/f(x)."' },
      fix: {
        de: 'Die hochgestellte −1 bedeutet hier „Umkehrung“. Für f(x) = 2x + 1 ist f⁻¹(3) = 1, aber 1/f(3) = 1/7.',
        zh: '这里上标 −1 表示“反过来”。对 f(x) = 2x + 1，f⁻¹(3) = 1，而 1/f(3) = 1/7。',
        en: 'Here the superscript −1 means "inverse". For f(x) = 2x + 1, f⁻¹(3) = 1, but 1/f(3) = 1/7.'
      }
    },
    {
      claim: { de: '„Die Graphen von f und f⁻¹ schneiden sich nur auf y = x.“', zh: '“f 与 f⁻¹ 的图像只会交在 y = x 上。”', en: '"The graphs of f and f⁻¹ intersect only on y = x."' },
      fix: {
        de: 'Für streng fallende Funktionen kann das falsch sein. Bei f(x) = −x³ liegt (1 | −1) auf beiden Graphen, denn f(1) = −1 und f(−1) = 1. Der Punkt liegt aber nicht auf y = x.',
        zh: '对严格递减的函数，这可能不成立。对 f(x) = −x³，因为 f(1) = −1 且 f(−1) = 1，点 (1 | −1) 在两个图像上，却不在 y = x 上。',
        en: 'For strictly decreasing functions this can be wrong. For f(x) = −x³, the point (1 | −1) lies on both graphs, because f(1) = −1 and f(−1) = 1. But it does not lie on y = x.'
      }
    },
    {
      claim: { de: '„Nur streng monotone Funktionen sind umkehrbar.“', zh: '“只有严格单调的函数才可逆。”', en: '"Only strictly monotonic functions are invertible."' },
      fix: {
        de: 'Strenge Monotonie **reicht** aus, sie ist aber nicht immer nötig. f(x) = 1/x (x ≠ 0) nimmt jeden Wert nur einmal an und ist umkehrbar, obwohl f(−1) = −1 kleiner als f(1) = 1 ist, der Graph also nicht auf dem ganzen Definitionsbereich fällt.',
        zh: '严格单调是**充分**条件，但并非总是必要的。f(x) = 1/x（x ≠ 0）每个值只取一次，所以可逆；可是 f(−1) = −1 小于 f(1) = 1，它在整个定义域上并不递减。',
        en: 'Strict monotonicity is **enough**, but not always necessary. f(x) = 1/x (x ≠ 0) takes every value only once and is invertible, although f(−1) = −1 is less than f(1) = 1, so it does not decrease on its whole domain.'
      }
    }
    ,{
      claim: { de: '„Die Umkehrfunktion von x² ist ±√x.“', zh: '“x² 的反函数是 ±√x。”', en: '"The inverse function of x² is ±√x."' },
      fix: {
        de: 'Eine Funktion ordnet jedem x genau **einen** Wert zu. ±√x liefert für x > 0 zwei Werte und ist deshalb keine Funktion. Man entscheidet sich vorher für einen Ast: Für x ≥ 0 ist die Umkehrfunktion √x, für x ≤ 0 ist sie −√x.',
        zh: '函数给每个 x 只对应**一个**值。当 x > 0 时 ±√x 给出两个值，所以不是函数。必须事先选定一支：限制在 x ≥ 0 时反函数是 √x，限制在 x ≤ 0 时是 −√x。',
        en: 'A function assigns exactly **one** value to each x. For x > 0, ±√x gives two values and is therefore not a function. You choose one branch first: for x ≥ 0 the inverse is √x, for x ≤ 0 it is −√x.'
      }
    }
  ],
  life: {
    de: `Umrechnen ist oft Umkehren. Aus der Temperatur C in Grad Celsius erhält man Grad Fahrenheit mit F = 1,8 · C + 32. Für den Rückweg nimmt man die Umkehrfunktion C = (F − 32)/1,8. Auch die Frage, welche Seitenlänge ein Quadrat mit gegebenem Flächeninhalt hat, führt auf eine Umkehrung: die Wurzel.

Wer wissen will, **wann** ein exponentiell wachsender Bestand einen bestimmten Wert erreicht, braucht den Logarithmus.

In der nächsten Lektion „Die logarithmische Spirale“ begegnet dir r = e^(bθ): Dort wächst der Radius exponentiell mit dem Winkel.`,
    zh: `单位换算常常就是求反函数。摄氏温度 C 换成华氏温度用 F = 1.8 · C + 32。换回去就用反函数 C = (F − 32)/1.8。已知正方形面积求边长，同样是反过来做：开平方。

想知道一个按指数增长的量**什么时候**达到某个值，就需要对数。

下一课“对数螺线”中你会遇到 r = e^(bθ)：半径随角度按指数增长。`,
    en: `Converting units is often inverting. From the temperature C in degrees Celsius you get degrees Fahrenheit with F = 1.8 · C + 32. For the way back you use the inverse function C = (F − 32)/1.8. Asking for the side length of a square with a given area also leads to an inverse: the square root.

If you want to know **when** an exponentially growing quantity reaches a certain value, you need the logarithm.

In the next lesson, "The logarithmic spiral", you meet r = e^(bθ): there the radius grows exponentially with the angle.`
  },
  quiz: [
    {
      q: { de: 'Welche ist die Umkehrfunktion von f(x) = 4x − 8?', zh: 'f(x) = 4x − 8 的反函数是哪一个？', en: 'Which is the inverse function of f(x) = 4x − 8?' },
      options: [
        { de: 'f⁻¹(x) = x/4 + 2', zh: 'f⁻¹(x) = x/4 + 2', en: 'f⁻¹(x) = x/4 + 2' },
        { de: 'f⁻¹(x) = x/4 + 8', zh: 'f⁻¹(x) = x/4 + 8', en: 'f⁻¹(x) = x/4 + 8' },
        { de: 'f⁻¹(x) = 8 − 4x', zh: 'f⁻¹(x) = 8 − 4x', en: 'f⁻¹(x) = 8 − 4x' }
      ],
      answer: 0,
      explain: { de: 'y = 4x − 8, also x = (y + 8)/4 = y/4 + 2. Dann x und y vertauschen.', zh: 'y = 4x − 8，所以 x = (y + 8)/4 = y/4 + 2。再交换 x 和 y。', en: 'y = 4x − 8, so x = (y + 8)/4 = y/4 + 2. Then swap x and y.' }
    },
    {
      q: { de: 'Welche Funktion ist auf ganz ℝ umkehrbar?', zh: '哪个函数在整个 ℝ 上可逆？', en: 'Which function is invertible on all of ℝ?' },
      options: [
        { de: 'f(x) = x³', zh: 'f(x) = x³', en: 'f(x) = x³' },
        { de: 'f(x) = x²', zh: 'f(x) = x²', en: 'f(x) = x²' },
        { de: 'f(x) = |x|', zh: 'f(x) = |x|', en: 'f(x) = |x|' },
        { de: 'f(x) = sin x', zh: 'f(x) = sin x', en: 'f(x) = sin x' }
      ],
      answer: 0,
      explain: { de: 'x³ wächst streng monoton. x², |x| und sin x nehmen manche Werte mehrmals an.', zh: 'x³ 严格递增。x²、|x| 和 sin x 会多次取到某些值。', en: 'x³ increases strictly. x², |x| and sin x take some values more than once.' }
    },
    {
      q: { de: 'f ist umkehrbar, und es gilt f(2) = 7. Was folgt sicher?', zh: 'f 可逆，且 f(2) = 7。可以确定什么？', en: 'f is invertible and f(2) = 7. What follows for certain?' },
      options: [
        { de: 'f⁻¹(7) = 2', zh: 'f⁻¹(7) = 2', en: 'f⁻¹(7) = 2' },
        { de: 'f⁻¹(2) = 7', zh: 'f⁻¹(2) = 7', en: 'f⁻¹(2) = 7' },
        { de: 'f⁻¹(2) = 1/7', zh: 'f⁻¹(2) = 1/7', en: 'f⁻¹(2) = 1/7' }
      ],
      answer: 0,
      explain: { de: 'Die Umkehrfunktion geht den Weg zurück: Aus der Ausgabe 7 wird wieder die Eingabe 2.', zh: '反函数走回头路：把输出 7 变回输入 2。', en: 'The inverse goes the way back: the output 7 becomes the input 2 again.' }
    }
  ],
  ledger: [
    { v: 180, calc: () => 1 * 180, note: 'turn angle at fraction 1' },
    { v: 3, calc: () => 2 * 1 + 1, note: 'f(1)' },
    { v: 1, calc: () => (3 - 1) / 2, note: 'f⁻¹(3)' },
    { v: -1, calc: () => 2 * -1 + 1, note: 'fixed point f(-1)' },
    { v: 2.72, calc: () => Math.round(Math.exp(1) * 100) / 100, note: 'e^1 as shown' },
    { v: 7, calc: () => 2 * 3 + 1, note: 'f(3), reciprocal example' },
    { v: -3, calc: () => -1 - 2, note: '3x = -3' },
    { v: 4, calc: () => 2 * 2, note: '2 squared' },
    { v: 1.8, calc: () => 9 / 5, note: 'Fahrenheit factor' },
    { v: 32, calc: () => 32, note: 'Fahrenheit offset' }
  ]
});
