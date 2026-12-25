/* N-D04 · Wissen: Das Betragsgebirge und der Fundamentalsatz der Algebra / 模的山地图与代数基本定理 / The modulus landscape and the fundamental theorem of algebra */
Lab.deep({
  id: 'N-D04',
  lead: {
    de: 'Trägt man über jeder [[komplexe_zahl|komplexen Zahl]] z den Betrag |f(z)| als Höhe auf, entsteht ein Gebirge. Wo es den Boden berührt, liegt eine [[nullstelle|Nullstelle]]. Der **Fundamentalsatz der Algebra** sagt: Ein Polynom vom Grad n ≥ 1 hat genau n komplexe Nullstellen, mehrfache mehrfach gezählt.',
    zh: '在每个[[komplexe_zahl]] z 的上方，把模 |f(z)| 画成高度，就得到一片山地。山地触到地面的地方就是[[nullstelle]]。**代数基本定理**说：n ≥ 1 次多项式恰好有 n 个复数零点（重根按重数计算）。',
    en: 'If you plot the modulus |f(z)| as a height above every [[komplexe_zahl|complex number]] z, you get a landscape. Where it touches the ground there is a [[nullstelle|zero]]. The **fundamental theorem of algebra** says: a polynomial of degree n ≥ 1 has exactly n complex zeros, counting multiple zeros repeatedly.'
  },
  seen: {
    de: `Über der [[gauss_ebene|Gaußschen Zahlenebene]] lag das Betragsgebirge. Die Farbe zeigt den Winkel von f(z). Die Höhe wächst mit |f(z)|, ist aber **gestaucht**: Große Werte werden flacher dargestellt, damit alles auf den Tisch passt. Den genauen Wert liest du in der Anzeige ab.

Zweimal hast du vor dem Suchen geschätzt: zuerst, wie es um die Nullstellen von z² + 1 steht, später, wie viele z³ − 1 hat. Danach hat die Sonde deine Antwort überprüft.

Mit der weißen Sonde hast du z = x + yi verschoben (x und y in Schritten von 0,05). Bei f(z) = z² + 1 konntest du zum Beispiel ablesen:

<table><tr><th>z</th><th>f(z)</th><th>|f(z)|</th></tr><tr><td>0,5 + 0,5i</td><td>1 + 0,5i</td><td>1,118</td></tr><tr><td>0</td><td>1</td><td>1,000</td></tr><tr><td>0,5i</td><td>0,75</td><td>0,750</td></tr><tr><td>i</td><td>0</td><td>0,000</td></tr></table>

Entlang der reellen Achse ist |f(z)| = x² + 1, also nie kleiner als 1. Gehst du dagegen von 0 nach oben (oder unten), sinkt der Wert bis auf 0: Die beiden Nullstellen sind i und −i.

Danach kamen drei weitere Polynome:

<ul><li>z² − 2z + 2: Nullstellen 1 + i und 1 − i. Bei z = 0 zeigt die Anzeige |f(z)| = 2,000.</li><li>z³ − 1: Nullstellen 1 und −0,5 ± 0,87i. Die Sonde rastet nicht genau auf 0,87 ein. Es genügt, ganz nahe zu sein: Bei −0,5 + 0,85i steht noch |f(z)| = 0,047, und die Nullstelle gilt als gefunden.</li><li>z⁴ + 4: die vier Nullstellen ±1 ± i. Bei z = 0 zeigt sie |f(z)| = 4,000.</li></ul>

Jedes Mal passte die Zahl der Bodenberührungen zum Grad: 2, 2, 3, 4.`,
    zh: `[[gauss_ebene]]的上方是模的山地图。颜色表示 f(z) 的辐角。高度随 |f(z)| 增大，但经过了**压缩**：大的数值画得较平，这样整个图才放得下。准确数值要看读数。

你做过两次猜想，每次都在动手寻找之前：先猜 z² + 1 的零点情况如何，后来猜 z³ − 1 有几个零点。然后用探针来检验。

你用白色探针移动 z = x + yi（x 和 y 的步长为 0.05）。对 f(z) = z² + 1，例如可以读到：

<table><tr><th>z</th><th>f(z)</th><th>|f(z)|</th></tr><tr><td>0.5 + 0.5i</td><td>1 + 0.5i</td><td>1.118</td></tr><tr><td>0</td><td>1</td><td>1.000</td></tr><tr><td>0.5i</td><td>0.75</td><td>0.750</td></tr><tr><td>i</td><td>0</td><td>0.000</td></tr></table>

沿着实轴 |f(z)| = x² + 1，永远不小于 1。但从 0 向上（或向下）走，数值一直降到 0：两个零点是 i 和 −i。

接着又研究了三个多项式：

<ul><li>z² − 2z + 2：零点 1 + i 和 1 − i。在 z = 0 处读数为 |f(z)| = 2.000。</li><li>z³ − 1：零点 1 和 −0.5 ± 0.87i。探针无法正好停在 0.87 上，只要非常接近就行：在 −0.5 + 0.85i 处读数还是 |f(z)| = 0.047，零点已算作找到。</li><li>z⁴ + 4：四个零点 ±1 ± i。在 z = 0 处读数为 |f(z)| = 4.000。</li></ul>

每一次，触地的次数都和次数相符：2、2、3、4。`,
    en: `Above the [[gauss_ebene|Gauss plane]] lay the modulus landscape. The colour shows the angle of f(z). The height grows with |f(z)| but is **compressed**: large values are drawn flatter so that everything fits on the table. Read the exact value in the readout.

Twice you guessed before searching: first what the zeros of z² + 1 are like, later how many zeros z³ − 1 has. Each time the probe then tested your answer.

With the white probe you moved z = x + yi (x and y in steps of 0.05). For f(z) = z² + 1 you could read for example:

<table><tr><th>z</th><th>f(z)</th><th>|f(z)|</th></tr><tr><td>0.5 + 0.5i</td><td>1 + 0.5i</td><td>1.118</td></tr><tr><td>0</td><td>1</td><td>1.000</td></tr><tr><td>0.5i</td><td>0.75</td><td>0.750</td></tr><tr><td>i</td><td>0</td><td>0.000</td></tr></table>

Along the real axis |f(z)| = x² + 1, so never less than 1. But if you go from 0 upwards (or downwards), the value falls to 0: the two zeros are i and −i.

Then came three more polynomials:

<ul><li>z² − 2z + 2: zeros 1 + i and 1 − i. At z = 0 the readout shows |f(z)| = 2.000.</li><li>z³ − 1: zeros 1 and −0.5 ± 0.87i. The probe cannot stop exactly at 0.87. Being very close is enough: at −0.5 + 0.85i it still shows |f(z)| = 0.047, and the zero counts as found.</li><li>z⁴ + 4: the four zeros ±1 ± i. At z = 0 it shows |f(z)| = 4.000.</li></ul>

Each time the number of points touching the ground matched the degree: 2, 2, 3, 4.`
  },
  why: {
    de: `**Warum sind i und −i Nullstellen?** Mit z = x + yi ist z² + 1 = x² − y² + 1 + 2xy·i. Real- und Imaginärteil müssen beide 0 sein. Aus 2xy = 0 folgt x = 0 oder y = 0. Bei y = 0 wäre x² + 1 = 0, das geht mit reellem x nicht. Also x = 0 und y² = 1.

**Warum hat jedes Polynom vom Grad n ≥ 1 überhaupt eine Nullstelle?** Die Beweisidee lässt sich im Gebirge ablesen.

1. Weit draußen dominiert die höchste Potenz: |f(z)| wird beliebig groß. Das Gebirge hat also außen einen hohen Rand, höher als |f(0)|.

2. Innerhalb einer genügend großen Kreisscheibe gibt es deshalb einen tiefsten Punkt z₀, und er liegt nicht auf dem Rand. (Eine stetige Funktion nimmt auf einer abgeschlossenen Scheibe ihr Minimum an.)

3. Angenommen, dort wäre |f(z₀)| > 0. Geht man ein kleines Stück h weiter, ist f(z₀ + h) ≈ f(z₀) + c·h^k mit c ≠ 0 und einem k ≥ 1: c·h^k ist die kleinste Potenz von h, die vorkommt, und für kleines h sind alle höheren Terme viel kleiner als sie. Die Richtung von h darf man frei wählen. Beim Potenzieren vervielfacht sich der Winkel, also kann c·h^k genau **entgegen** f(z₀) zeigen. Dann ist |f(z₀ + h)| kleiner als |f(z₀)|.

Das widerspricht der Wahl von z₀. Also ist der tiefste Wert 0. Anschaulich: Ein Betragsgebirge eines Polynoms hat keine Talsohle oberhalb des Bodens – von jedem Punkt über dem Boden geht es irgendwo noch bergab.

**Warum dann genau n?** Ist a eine Nullstelle, kann man den Faktor (z − a) abspalten: f(z) = (z − a)·g(z), wobei g den Grad n − 1 hat. Auf g wendet man dasselbe an, bis nur eine Konstante übrig ist. So entstehen n Faktoren. Mehr Nullstellen kann es nicht geben, denn ein Produkt ist nur 0, wenn ein Faktor 0 ist.

**Warum gehen die Farben einmal herum?** Nahe einer einfachen Nullstelle a verhält sich f(z) wie eine feste Zahl mal (z − a). Läuft z einmal um a, dreht sich auch der Winkel von f(z) einmal voll. Bei einer k-fachen Nullstelle wären es k Umläufe.

**Warum paarweise?** Sind alle [[koeffizient|Koeffizienten]] reell, so ist f(z̄) gleich der konjugierten Zahl von f(z), denn man darf Summen und Produkte gliedweise konjugieren, und reelle Zahlen bleiben dabei gleich. Ist f(z) = 0, dann also auch f(z̄) = 0.`,
    zh: `**为什么 i 和 −i 是零点？** 设 z = x + yi，则 z² + 1 = x² − y² + 1 + 2xy·i。实部和虚部都必须为 0。由 2xy = 0 得 x = 0 或 y = 0。若 y = 0，就要 x² + 1 = 0，实数 x 做不到。所以 x = 0 且 y² = 1。

**为什么每个 n ≥ 1 次多项式一定有零点？** 证明思路可以从山地图里读出来。

1. 在很远处，最高次项起主导作用：|f(z)| 可以任意大。所以山地的外圈是高高的边，比 |f(0)| 还高。

2. 因此在一个足够大的圆盘内有一个最低点 z₀，而且它不在圆周上。（连续函数在闭圆盘上取得最小值。）

3. 假设该处 |f(z₀)| > 0。再走一小步 h，有 f(z₀ + h) ≈ f(z₀) + c·h^k，其中 c ≠ 0，k ≥ 1：c·h^k 是出现的 h 的最低次项，h 很小时，更高次的项比它小得多。h 的方向可以任意选。乘方时辐角被倍乘，所以可以让 c·h^k 正好指向 f(z₀) 的**反方向**。于是 |f(z₀ + h)| 比 |f(z₀)| 小。

这与 z₀ 的选取矛盾。所以最低值是 0。直观地说：多项式的模山地没有高于地面的谷底——从任何高于地面的点出发，总有某个方向还能下坡。

**为什么恰好 n 个？** 若 a 是零点，就可以分出因子 (z − a)：f(z) = (z − a)·g(z)，其中 g 是 n − 1 次的。对 g 重复同样的做法，直到只剩常数。这样得到 n 个因子。零点不可能更多，因为乘积为 0 只能是某个因子为 0。

**为什么颜色恰好转一圈？** 在单重零点 a 附近，f(z) 的行为像一个固定的数乘以 (z − a)。z 绕 a 一周，f(z) 的辐角也转满一圈。若是 k 重零点，就转 k 圈。

**为什么成对出现？** 若所有[[koeffizient]]都是实数，则 f(z̄) 等于 f(z) 的共轭，因为和与积可以逐项取共轭，而实数取共轭后不变。所以 f(z) = 0 时，也有 f(z̄) = 0。`,
    en: `**Why are i and −i zeros?** With z = x + yi we get z² + 1 = x² − y² + 1 + 2xy·i. Real and imaginary part must both be 0. From 2xy = 0 follows x = 0 or y = 0. With y = 0 we would need x² + 1 = 0, impossible for real x. So x = 0 and y² = 1.

**Why does every polynomial of degree n ≥ 1 have a zero at all?** The idea of the proof can be read off the landscape.

1. Far out the highest power dominates: |f(z)| becomes as large as you like. So the landscape has a high rim outside, higher than |f(0)|.

2. Inside a large enough disc there is therefore a lowest point z₀, and it is not on the edge. (A continuous function attains its minimum on a closed disc.)

3. Suppose |f(z₀)| > 0 there. Go a small step h further: f(z₀ + h) ≈ f(z₀) + c·h^k with c ≠ 0 and some k ≥ 1: c·h^k is the lowest power of h that occurs, and for small h all higher terms are much smaller than it. You may choose the direction of h freely. Taking a power multiplies the angle, so c·h^k can point exactly **against** f(z₀). Then |f(z₀ + h)| is smaller than |f(z₀)|.

This contradicts the choice of z₀. So the lowest value is 0. Pictorially: the modulus landscape of a polynomial has no valley floor above the ground – from every point above the ground you can still go downhill somewhere.

**Why then exactly n?** If a is a zero, you can split off the factor (z − a): f(z) = (z − a)·g(z), where g has degree n − 1. Apply the same to g until only a constant is left. This gives n factors. There cannot be more zeros, because a product is 0 only if a factor is 0.

**Why do the colours go round once?** Near a simple zero a, f(z) behaves like a fixed number times (z − a). When z goes once round a, the angle of f(z) also turns once fully. At a k-fold zero it would turn k times.

**Why in pairs?** If all [[koeffizient|coefficients]] are real, then f(z̄) is the conjugate of f(z), because sums and products can be conjugated term by term and real numbers stay the same. So if f(z) = 0, then f(z̄) = 0 as well.`
  },
  formula: {
    intro: { de: 'Der Fundamentalsatz lässt jedes Polynom in Linearfaktoren zerlegen:', zh: '代数基本定理使每个多项式都能分解成一次因子：', en: 'The fundamental theorem lets every polynomial be split into linear factors:' },
    eq: 'f(z) = aₙ·(z − z₁)·(z − z₂)·…·(z − zₙ)',
    read: { de: 'f von z gleich a n mal Produkt der Differenzen z minus Nullstelle.', zh: 'f(z) 等于首项系数乘以所有“z 减零点”的乘积。', en: 'f of z equals a n times the product of the differences z minus zero.' },
    symbols: [
      ['aₙ', { de: 'Leitkoeffizient, aₙ ≠ 0 (hier immer 1)', zh: '首项系数，aₙ ≠ 0（这里都是 1）', en: 'leading coefficient, aₙ ≠ 0 (here always 1)' }],
      ['z₁ … zₙ', { de: 'die Nullstellen, mehrfache mehrfach aufgeführt', zh: '全部零点，重根重复列出', en: 'the zeros, multiple ones listed repeatedly' }],
      ['n', { de: 'Grad des Polynoms', zh: '多项式的次数', en: 'degree of the polynomial' }]
    ],
    example: {
      de: 'Für z² − 2z + 2 gilt (z − 1 − i)·(z − 1 + i) = (z − 1)² + 1 = z² − 2z + 2. Aus der Zerlegung folgt: |f(z)| ist |aₙ| mal das Produkt der Abstände von z zu allen Nullstellen. Bei z⁴ + 4 und z = 0 hat jede Nullstelle den Abstand √2, also |f(0)| = (√2)⁴ = 4 – genau die Anzeige im Labor.',
      zh: '对 z² − 2z + 2 有 (z − 1 − i)·(z − 1 + i) = (z − 1)² + 1 = z² − 2z + 2。由分解式可知：|f(z)| 等于 |aₙ| 乘以 z 到各个零点的距离之积。对 z⁴ + 4 在 z = 0 处，每个零点的距离都是 √2，所以 |f(0)| = (√2)⁴ = 4——正是实验里的读数。',
      en: 'For z² − 2z + 2 we have (z − 1 − i)·(z − 1 + i) = (z − 1)² + 1 = z² − 2z + 2. The factorisation shows: |f(z)| is |aₙ| times the product of the distances from z to all zeros. For z⁴ + 4 at z = 0 every zero is at distance √2, so |f(0)| = (√2)⁴ = 4 – exactly the readout in the lab.'
    },
    deeper: {
      de: 'Die Zahlen der Aufgaben hängen zusammen: z⁴ + 4 = (z² − 2z + 2)·(z² + 2z + 2). Die beiden Nullstellen 1 ± i von oben sind also auch Nullstellen von z⁴ + 4. Mit reellen Koeffizienten lässt sich jedes Polynom in lineare und quadratische Faktoren zerlegen, weil man je ein konjugiertes Paar zusammenfasst.',
      zh: '几道题里的数是相通的：z⁴ + 4 = (z² − 2z + 2)·(z² + 2z + 2)。所以前面的两个零点 1 ± i 也是 z⁴ + 4 的零点。实系数多项式总能分解为实系数的一次和二次因子，因为可以把每对共轭因子合并。',
      en: 'The numbers in the tasks are connected: z⁴ + 4 = (z² − 2z + 2)·(z² + 2z + 2). So the two zeros 1 ± i from above are also zeros of z⁴ + 4. With real coefficients every polynomial splits into linear and quadratic real factors, because each conjugate pair can be combined.'
    }
  },
  mistakes: [
    {
      claim: { de: '„z² + 1 hat keine Nullstellen, weil der Graph die x-Achse nicht schneidet.“', zh: '“z² + 1 没有零点，因为图像不与 x 轴相交。”', en: '"z² + 1 has no zeros because the graph does not cross the x-axis."' },
      fix: { de: 'Der reelle Graph zeigt nur z auf der reellen Achse. Die Nullstellen i und −i liegen außerhalb dieser Linie.', zh: '实函数图像只显示实轴上的 z。零点 i 和 −i 位于这条直线之外。', en: 'The real graph shows only z on the real axis. The zeros i and −i lie off that line.' }
    },
    {
      claim: { de: '„Nicht reelle Nullstellen kommen immer als konjugierte Paare.“', zh: '“非实零点总是成对共轭出现。”', en: '"Non-real zeros always come in conjugate pairs."' },
      fix: { de: 'Das gilt nur bei reellen Koeffizienten. z − i hat genau die eine Nullstelle i und −i ist keine.', zh: '只有系数都是实数时才成立。z − i 只有一个零点 i，−i 不是零点。', en: 'This holds only for real coefficients. z − i has exactly one zero, i, and −i is not a zero.' }
    },
    {
      claim: { de: '„Ein Polynom vom Grad n hat immer n verschiedene Nullstellen.“', zh: '“n 次多项式总有 n 个不同的零点。”', en: '"A polynomial of degree n always has n different zeros."' },
      fix: { de: 'Mehrfache Nullstellen zählen mehrfach. (z − 1)² hat den Grad 2, aber nur die eine Stelle 1.', zh: '重根要按重数计。(z − 1)² 是 2 次的，但零点只有 1 这一个位置。', en: 'Multiple zeros count repeatedly. (z − 1)² has degree 2 but only the one point 1.' }
    },
    {
      claim: { de: '„Der Fundamentalsatz liefert eine Formel für die Nullstellen.“', zh: '“代数基本定理给出了求零点的公式。”', en: '"The fundamental theorem gives a formula for the zeros."' },
      fix: { de: 'Er sagt nur, dass es sie gibt. Ab Grad 5 gibt es keine allgemeine Lösungsformel aus Grundrechenarten und Wurzeln; man berechnet Näherungen.', zh: '它只说明零点存在。5 次及以上没有只用四则运算和根号的通用求根公式，只能计算近似值。', en: 'It only says that they exist. From degree 5 on there is no general formula using arithmetic and roots; one computes approximations.' }
    }
  ],
  life: {
    de: `Komplexe Nullstellen sind Werkzeug in Physik und Technik. Schwingt ein gefedertes Rad mit Stoßdämpfer oder ein elektrischer Schwingkreis, führt in der einfachen linearen Beschreibung der Ansatz e^(rt) auf ein Polynom in r. Ergibt sich zum Beispiel die Gleichung r² + 2r + 5 = 0, so sind die Nullstellen −1 ± 2i: Der Realteil −1 beschreibt das Abklingen, der Imaginärteil 2 das Hin- und Herschwingen. In der Regelungstechnik prüft man an der Lage solcher Nullstellen, ob ein System stabil ist.

Als Nächstes geht es um **Wurzeln und die Riemannsche Fläche**: Was sind alle Lösungen von zⁿ = w?`,
    zh: `复数零点是物理和技术中的工具。当装有弹簧和减震器的车轮或电的振荡回路振动时，在简单的线性模型中代入 e^(rt) 会得到一个关于 r 的多项式。例如方程 r² + 2r + 5 = 0 的根是 −1 ± 2i：实部 −1 描述衰减，虚部 2 描述来回振动。在控制技术中，人们根据这类零点的位置判断系统是否稳定。

下一课是**方根与黎曼面**：zⁿ = w 的全部解是什么？`,
    en: `Complex zeros are a tool in physics and engineering. When a sprung wheel with a shock absorber or an electric oscillating circuit vibrates, in the simple linear description the trial solution e^(rt) leads to a polynomial in r. For the equation r² + 2r + 5 = 0, for example, the zeros are −1 ± 2i: the real part −1 describes the decay, the imaginary part 2 the swinging back and forth. In control engineering the position of such zeros shows whether a system is stable.

Next comes **Roots and the Riemann surface**: what are all the solutions of zⁿ = w?`
  },
  quiz: [
    {
      q: { de: 'f(z) = (z − 2)·(z − 2i). Wie groß ist |f(0)|?', zh: 'f(z) = (z − 2)·(z − 2i)。|f(0)| 是多少？', en: 'f(z) = (z − 2)·(z − 2i). What is |f(0)|?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '0', zh: '0', en: '0' },
        { de: '2', zh: '2', en: '2' },
        { de: '√8', zh: '√8', en: '√8' }
      ],
      answer: 0,
      explain: { de: 'Die Abstände von 0 zu den Nullstellen 2 und 2i sind beide 2, das Produkt ist 4.', zh: '0 到零点 2 和 2i 的距离都是 2，乘积为 4。', en: 'The distances from 0 to the zeros 2 and 2i are both 2, and the product is 4.' }
    },
    {
      q: { de: 'f(z) = (z − 1)²·(z + 1). Wie oft berührt das Betragsgebirge den Boden, also an wie vielen verschiedenen Punkten?', zh: 'f(z) = (z − 1)²·(z + 1)。模的山地图在几个不同的点触地？', en: 'f(z) = (z − 1)²·(z + 1). At how many different points does the modulus landscape touch the ground?' },
      options: [
        { de: 'an 2 Punkten', zh: '2 个点', en: 'at 2 points' },
        { de: 'an 3 Punkten', zh: '3 个点', en: 'at 3 points' },
        { de: 'an 1 Punkt', zh: '1 个点', en: 'at 1 point' }
      ],
      answer: 0,
      explain: { de: 'Der Grad ist 3, aber 1 ist eine doppelte Nullstelle. Verschiedene Punkte sind nur 1 und −1.', zh: '次数是 3，但 1 是二重零点。不同的点只有 1 和 −1。', en: 'The degree is 3, but 1 is a double zero. The different points are only 1 and −1.' }
    },
    {
      q: { de: 'Ein Polynom vom Grad 4 mit reellen Koeffizienten hat die Nullstellen 2i und 1 + i. Welche sind die beiden anderen?', zh: '一个实系数 4 次多项式有零点 2i 和 1 + i。另外两个是什么？', en: 'A polynomial of degree 4 with real coefficients has the zeros 2i and 1 + i. What are the other two?' },
      options: [
        { de: '−2i und 1 − i', zh: '−2i 和 1 − i', en: '−2i and 1 − i' },
        { de: '−2i und −1 − i', zh: '−2i 和 −1 − i', en: '−2i and −1 − i' },
        { de: '2 und 1 − i', zh: '2 和 1 − i', en: '2 and 1 − i' }
      ],
      answer: 0,
      explain: { de: 'Bei reellen Koeffizienten gehört zu jeder nicht reellen Nullstelle die konjugierte: −2i und 1 − i.', zh: '实系数时，每个非实零点都配有其共轭：−2i 和 1 − i。', en: 'With real coefficients every non-real zero comes with its conjugate: −2i and 1 − i.' }
    }
  ],
  ledger: [
    { v: 0.05, calc: () => 0.05, note: 'probe slider step' },
    { v: 1.118, calc: () => Math.hypot(0.5 * 0.5 - 0.5 * 0.5 + 1, 2 * 0.5 * 0.5), note: '|f(0.5+0.5i)| for z²+1' },
    { v: 0.75, calc: () => 1 - 0.5 * 0.5, note: 'f(0.5i)' },
    { v: 2, calc: () => Math.hypot(2, 0), note: '|f(0)| for z²−2z+2' },
    { v: 0.87, calc: () => Math.sqrt(3) / 2, note: 'imaginary part of cube roots of unity' },
    { v: 0.047, calc: () => { const x = -0.5, y = 0.85; return Math.hypot(x * x * x - 3 * x * y * y - 1, 3 * x * x * y - y * y * y); }, note: '|f| of z³−1 at the probe −0.5+0.85i' },
    { v: 4, calc: () => Math.pow(Math.SQRT2, 4), note: '|f(0)| for z⁴+4' },
    { v: 4, calc: () => 2 * 2, note: 'quiz 1' },
    { v: 0.5, calc: () => 0.5, note: 'probe start x, y; cube roots real part' },
    { v: 0.85, calc: () => 17 * 0.05, note: 'probe step nearest 0.87' }
  ]
});
