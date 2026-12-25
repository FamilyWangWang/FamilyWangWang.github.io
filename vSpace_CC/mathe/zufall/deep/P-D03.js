/* P-D03 · Wissen: Die Normalverteilung / 正态分布 / The normal distribution */
Lab.deep({
  id: 'P-D03',
  lead: {
    de: 'Addieren sich viele kleine, unabhängige Zufallsschritte, entsteht eine Glockenform: die [[normalverteilung]]. Zwei Zahlen beschreiben sie, der [[erwartungswert]] μ (wo der Gipfel liegt) und die [[standardabweichung]] σ (wie breit sie ist).',
    zh: '许多微小而独立的随机步骤叠加在一起，就会出现钟形：[[normalverteilung]]。两个数就能描述它：[[erwartungswert]] μ（顶峰在哪里）和[[standardabweichung]] σ（它有多宽）。',
    en: 'When many small, independent random steps add up, a bell shape appears: the [[normalverteilung]]. Two numbers describe it, the [[erwartungswert]] μ (where the peak is) and the [[standardabweichung]] σ (how wide it is).'
  },
  seen: {
    de: `Vor dir stand ein [[galtonbrett]] mit 20 Nagelreihen. Jede Kugel wird 20-mal zufällig nach links oder rechts abgelenkt, jeweils mit der Wahrscheinlichkeit ½. Die Fachnummer k zählt die Rechts-Sprünge, sie reicht also von 0 bis 20.

Mit den Knöpfen, zum Beispiel **× 1000**, hast du mindestens 3000 Kugeln durchlaufen lassen. Im Diagramm zeigen die blauen Säulen die relative Häufigkeit jedes Fachs. Es entstand eine fast symmetrische Glocke mit dem Gipfel bei Fach 10. Die äußersten Fächer blieben so gut wie leer.

Dann hast du **Gauß-Kurve zeigen** eingeschaltet: Die rote Kurve lief fast genau über die Säulenenden. Unter dem Diagramm standen μ = 10 und σ ≈ 2,24.

Zuletzt kam **Bereich μ ± 2σ** dazu. Ein gelber Streifen markierte die Mitte, und darunter stand, wie viele Kugeln in den Fächern 6 bis 14 liegen. Dein Wert ist zufällig, bei 3000 und mehr Kugeln liegt er aber meist zwischen 95 % und 97 %.

So sehen die berechneten Werte für einige Fächer aus:

<table><tr><th>Fach k</th><td>6</td><td>8</td><td>10</td></tr><tr><th>Binomialverteilung</th><td>0,037</td><td>0,120</td><td>0,176</td></tr><tr><th>Gauß-Kurve</th><td>0,036</td><td>0,120</td><td>0,178</td></tr></table>

Die Fächer 14 und 12 haben wegen der Symmetrie dieselben Werte wie 6 und 8.`,
    zh: `你面前是一块有 20 行钉子的[[galtonbrett]]。每个球被随机地向左或向右弹 20 次，两个方向的概率都是 ½。格子编号 k 就是向右弹的次数，所以从 0 到 20。

你用按钮（例如 **× 1000**）让至少 3000 个球落了下去。图中蓝色柱子表示每一格的频率。出现了一个几乎对称的钟形，顶峰在第 10 格。最外面的格子几乎是空的。

接着你打开了**显示高斯曲线**：红色曲线几乎正好经过柱子的顶端。图下方写着 μ = 10 和 σ ≈ 2.24。

最后又打开了 **μ ± 2σ 范围**。一条黄色带子标出中间部分，下面显示有多少球落在第 6 到第 14 格。你的数值带有随机性，不过球数达到 3000 或更多时，它通常在 95 % 到 97 % 之间。

几个格子的计算值如下：

<table><tr><th>格子 k</th><td>6</td><td>8</td><td>10</td></tr><tr><th>二项分布</th><td>0.037</td><td>0.120</td><td>0.176</td></tr><tr><th>高斯曲线</th><td>0.036</td><td>0.120</td><td>0.178</td></tr></table>

由于对称，第 14 格和第 12 格的值分别与第 6 格和第 8 格相同。`,
    en: `In front of you stood a [[galtonbrett]] with 20 rows of pegs. Each ball is deflected left or right at random 20 times, each with probability ½. The bin number k counts the bounces to the right, so it runs from 0 to 20.

With the buttons, for example **× 1000**, you let at least 3000 balls run through. In the diagram the blue bars show the relative frequency of each bin. An almost symmetric bell appeared with its peak at bin 10. The outermost bins stayed practically empty.

Then you switched on **Show Gaussian curve**: the red curve ran almost exactly over the tops of the bars. Below the diagram you read μ = 10 and σ ≈ 2.24.

Finally you added **Range μ ± 2σ**. A yellow strip marked the middle, and below it you saw how many balls lie in bins 6 to 14. Your value is random, but with 3000 balls or more it is usually between 95 % and 97 %.

Here are the calculated values for some bins:

<table><tr><th>bin k</th><td>6</td><td>8</td><td>10</td></tr><tr><th>binomial distribution</th><td>0.037</td><td>0.120</td><td>0.176</td></tr><tr><th>Gaussian curve</th><td>0.036</td><td>0.120</td><td>0.178</td></tr></table>

By symmetry, bins 14 and 12 have the same values as 6 and 8.`
  },
  why: {
    de: `**Ausgangspunkt.** Die Zahl X der Rechts-Sprünge folgt der [[binomialverteilung]]: P(X = k) = (20 über k) · (½)²⁰. Jeder Weg ist gleich wahrscheinlich, es zählt also nur, wie viele Wege in Fach k führen.

**Warum ein Gipfel in der Mitte?** Vergleiche zwei Nachbarfächer: P(X = k + 1) : P(X = k) = (20 − k) : (k + 1). Bis k = 9 ist dieser Quotient größer als 1, die Säulen wachsen. Ab k = 10 ist er kleiner als 1, sie fallen. Nahe der Mitte liegt er dicht bei 1, deshalb ist die Glocke oben rund. Weiter außen weicht er immer stärker von 1 ab, die Säulen fallen rasch. Ganz außen sind sie winzig.

**Warum μ = n · p und σ = √(n · p · (1 − p))?** Schreibe X als Summe von n Einzelschritten, jeder ist 1 (rechts) oder 0 (links). Ein Schritt hat den Erwartungswert p und die Varianz p · (1 − p). Erwartungswerte darf man immer addieren, Varianzen bei unabhängigen Schritten auch. Also wächst die Varianz mit n, die Standardabweichung σ aber nur mit √n. Abweichungen nach links und rechts heben sich nämlich teilweise auf.

**Und bei anderen Zufallsgrößen?** Der zentrale Grenzwertsatz sagt: Eine Summe aus vielen unabhängigen, gleichartig verteilten Zufallsgrößen mit endlicher, positiver Varianz ist nach passendem Verschieben und Skalieren näherungsweise normalverteilt. Wie ein einzelner Schritt aussieht, spielt dabei immer weniger eine Rolle. Ein Beispiel: Ein einzelner fairer Würfel ist gleichverteilt, die Augensumme vieler Würfel aber fast glockenförmig. Hier beweisen wir den Satz nicht. Für das Brett macht ihn die Vertiefung bei der Formel verständlich.

**Warum gerade 95 %?** Die Fläche unter der Gauß-Kurve ist 1. Zwischen μ − 2σ und μ + 2σ liegen davon 95,4 %, zwischen μ − σ und μ + σ 68,3 %. Diese Anteile hängen nicht von μ und σ ab, denn man misst den Abstand zur Mitte in Vielfachen von σ. Am Brett sind die Werte etwas höher, nämlich 95,9 % für die Fächer 6 bis 14 und 73,7 % für die Fächer 8 bis 12. Das liegt an den ganzen Fächern: Die Säulen 6 bis 14 reichen von 5,5 bis 14,5, also etwas über μ ± 2σ hinaus.`,
    zh: `**出发点。**向右弹的次数 X 服从[[binomialverteilung]]：P(X = k) = C(20, k) · (½)²⁰。每条路径的可能性相同，所以只需看有多少条路径通向第 k 格。

**为什么顶峰在中间？**比较两个相邻的格子：P(X = k + 1) : P(X = k) = (20 − k) : (k + 1)。k 到 9 为止，这个比值大于 1，柱子越来越高。从 k = 10 起它小于 1，柱子越来越矮。在中间附近比值很接近 1，所以钟形顶部是圆的。越往外，它偏离 1 越多，柱子下降得很快。最外面的柱子极小。

**为什么 μ = n · p，σ = √(n · p · (1 − p))？**把 X 写成 n 个单步之和，每一步是 1（向右）或 0（向左）。一步的期望是 p，方差是 p · (1 − p)。期望总是可以相加，独立步骤的方差也可以相加。所以方差随 n 增长，而标准差 σ 只随 √n 增长。原因是向左和向右的偏差会部分抵消。

**别的随机变量呢？**中心极限定理说：许多独立、同分布且方差有限（不为零）的随机变量之和，经过适当的平移和缩放后，近似服从正态分布。单个步骤长什么样，影响会越来越小。例如：掷一个均匀的骰子，点数是均匀分布的，而许多个骰子的点数和却几乎呈钟形。这里我们不证明这个定理。对这块板子，公式部分的拓展内容给出了直观的解释。

**为什么偏偏是 95 %？**高斯曲线下的总面积是 1。其中 μ − 2σ 到 μ + 2σ 之间占 95.4 %，μ − σ 到 μ + σ 之间占 68.3 %。这些比例与 μ 和 σ 无关，因为到中心的距离是以 σ 的倍数来量的。这块板子上的值稍高一些：第 6 到第 14 格为 95.9 %，第 8 到第 12 格为 73.7 %。原因是格子是整数：第 6 到第 14 根柱子从 5.5 延伸到 14.5，比 μ ± 2σ 略宽一点。`,
    en: `**Starting point.** The number X of bounces to the right follows the [[binomialverteilung]]: P(X = k) = (20 choose k) · (½)²⁰. Every path is equally likely, so all that counts is how many paths lead to bin k.

**Why a peak in the middle?** Compare two neighbouring bins: P(X = k + 1) : P(X = k) = (20 − k) : (k + 1). Up to k = 9 this ratio is greater than 1, so the bars grow. From k = 10 on it is smaller than 1, so they fall. Near the middle it is close to 1, which is why the bell is rounded at the top. Further out it differs more and more from 1, and the bars drop quickly. At the very ends they are tiny.

**Why μ = n · p and σ = √(n · p · (1 − p))?** Write X as a sum of n single steps, each being 1 (right) or 0 (left). One step has the expected value p and the variance p · (1 − p). Expected values can always be added, and so can variances of independent steps. So the variance grows with n, but the standard deviation σ only with √n. This is because deviations to the left and right partly cancel.

**And other random quantities?** The central limit theorem says: a sum of many independent, identically distributed random variables with finite, positive variance is, after suitable shifting and scaling, approximately normally distributed. What a single step looks like matters less and less. An example: a single fair die is uniformly distributed, but the total of many dice is almost bell-shaped. We do not prove the theorem here. For the board, the extra part with the formula makes it plausible.

**Why 95 %?** The area under the Gaussian curve is 1. Of it, 95.4 % lies between μ − 2σ and μ + 2σ, and 68.3 % between μ − σ and μ + σ. These shares do not depend on μ and σ, because the distance from the middle is measured in multiples of σ. On the board the values are a little higher: 95.9 % for bins 6 to 14 and 73.7 % for bins 8 to 12. This is due to the whole bins: the bars 6 to 14 reach from 5.5 to 14.5, slightly beyond μ ± 2σ.`
  },
  formula: {
    intro: {
      de: 'Für große n darfst du die Binomialwahrscheinlichkeit durch den Wert der Gauß-Kurve an der Stelle k ersetzen. Die Säulen sind 1 breit, deshalb passen Höhe und Wahrscheinlichkeit zusammen.',
      zh: 'n 很大时，可以用高斯曲线在 k 处的值代替二项概率。柱子宽度为 1，所以高度和概率可以直接对应。',
      en: 'For large n you may replace the binomial probability by the value of the Gaussian curve at k. The bars have width 1, so height and probability match.'
    },
    eq: { de: 'P(X = k) ≈ φ(k)    φ(x) = 1/(σ · √(2π)) · e^(−(x − μ)²/(2σ²))    μ = n · p    σ = √(n · p · (1 − p))', zh: 'P(X = k) ≈ φ(k)    φ(x) = 1/(σ · √(2π)) · e^(−(x − μ)²/(2σ²))    μ = n · p    σ = √(n · p · (1 − p))', en: 'P(X = k) ≈ φ(k)    φ(x) = 1/(σ · √(2π)) · e^(−(x − μ)²/(2σ²))    μ = n · p    σ = √(n · p · (1 − p))' },
    read: {
      de: 'Phi von x ist eins durch Sigma mal Wurzel aus zwei Pi, mal e hoch minus (x minus My) zum Quadrat durch zwei Sigma Quadrat.',
      zh: 'φ(x) 等于“σ 乘以根号二π”分之一，再乘以 e 的某次方，指数是负的：（x 减 μ）的平方除以二σ平方。',
      en: 'Phi of x equals one over sigma times the square root of two pi, times e to the minus (x minus mu) squared over two sigma squared.'
    },
    symbols: [
      ['n', { de: 'Zahl der Nagelreihen (Stufen)', zh: '钉子行数（步数）', en: 'number of rows of pegs (stages)' }],
      ['p', { de: 'Wahrscheinlichkeit für einen Rechts-Sprung', zh: '向右弹的概率', en: 'probability of a bounce to the right' }],
      ['μ', { de: 'Erwartungswert, Lage des Gipfels', zh: '期望，顶峰的位置', en: 'expected value, position of the peak' }],
      ['σ', { de: 'Standardabweichung, Breite der Glocke', zh: '标准差，钟形的宽度', en: 'standard deviation, width of the bell' }],
      ['φ(x)', { de: 'Höhe der Gauß-Kurve an der Stelle x (Dichte)', zh: '高斯曲线在 x 处的高度（密度）', en: 'height of the Gaussian curve at x (density)' }]
    ],
    example: {
      de: `Mit n = 20 und p = ½ ist μ = 10 und σ = √5 ≈ 2,24.

**Gipfel:** φ(10) = 1/(2,24 · √(2π)) ≈ 0,178. Exakt sind es 0,176.

**Fach 14:** Der Exponent ist −4²/(2 · 5) = −1,6. Also φ(14) ≈ 0,178 · e^(−1,6) ≈ 0,036. Exakt sind es 0,037.

Bei 3000 Kugeln erwartest du in Fach 10 rund 3000 · 0,176 ≈ 530 Kugeln.`,
      zh: `当 n = 20、p = ½ 时，μ = 10，σ = √5 ≈ 2.24。

**顶峰：**φ(10) = 1/(2.24 · √(2π)) ≈ 0.178。精确值是 0.176。

**第 14 格：**指数是 −4²/(2 · 5) = −1.6。所以 φ(14) ≈ 0.178 · e^(−1.6) ≈ 0.036。精确值是 0.037。

有 3000 个球时，预计第 10 格约有 3000 · 0.176 ≈ 530 个球。`,
      en: `With n = 20 and p = ½ we have μ = 10 and σ = √5 ≈ 2.24.

**Peak:** φ(10) = 1/(2.24 · √(2π)) ≈ 0.178. The exact value is 0.176.

**Bin 14:** the exponent is −4²/(2 · 5) = −1.6. So φ(14) ≈ 0.178 · e^(−1.6) ≈ 0.036. The exact value is 0.037.

With 3000 balls you expect about 3000 · 0.176 ≈ 530 balls in bin 10.`
    },
    deeper: {
      de: `**Woher kommt e hoch „minus Quadrat“?** Gehe von der Mitte d Fächer nach rechts (d höchstens 10). Der Schritt von Fach 10 + j zu Fach 11 + j hat den Quotienten (10 − j) : (11 + j). Mit x = j + ½ ist das (10,5 − x) : (10,5 + x). Für kleine x gilt ln von diesem Quotienten ≈ −2x : 10,5.

Die Logarithmen aller Schritte j = 0 bis d − 1 addieren sich. Die Summe der x-Werte mal 2 ist 1 + 3 + 5 + … + (2d − 1) = d². Solange d klein gegenüber 10 ist, gilt also P(X = 10 + d) ≈ P(X = 10) · e^(−d²/10,5).

Die Gauß-Kurve sagt e^(−d²/(2σ²)) = e^(−d²/10). Nahe der Mitte passt das schon bei 20 Reihen gut. Für gerade n und p = ½ steht in unserer Näherung allgemein (n + 1)/2 im Nenner, bei der Gauß-Kurve n/2. Der Unterschied verliert für große n an Bedeutung.`,
      zh: `**“e 的负平方次方”从哪里来？**从中间向右走 d 格（d 不超过 10）。从第 10 + j 格到第 11 + j 格，比值是 (10 − j) : (11 + j)。令 x = j + ½，它就是 (10.5 − x) : (10.5 + x)。x 较小时，这个比值的 ln ≈ −2x : 10.5。

把 j = 0 到 d − 1 各步的对数相加。各个 x 之和的 2 倍是 1 + 3 + 5 + … + (2d − 1) = d²。所以只要 d 远小于 10，就有 P(X = 10 + d) ≈ P(X = 10) · e^(−d²/10.5)。

高斯曲线给出 e^(−d²/(2σ²)) = e^(−d²/10)。在中间附近，20 行时就已经很吻合。一般地，当 n 为偶数、p = ½ 时，我们的近似式分母是 (n + 1)/2，高斯曲线是 n/2，n 很大时这点差别无关紧要。`,
      en: `**Where does e to the “minus square” come from?** Go d bins to the right of the middle (d at most 10). The step from bin 10 + j to bin 11 + j has the ratio (10 − j) : (11 + j). With x = j + ½ this is (10.5 − x) : (10.5 + x). For small x the ln of this ratio is ≈ −2x : 10.5.

The logarithms of all steps j = 0 to d − 1 add up. Twice the sum of the x values is 1 + 3 + 5 + … + (2d − 1) = d². So as long as d is small compared with 10, P(X = 10 + d) ≈ P(X = 10) · e^(−d²/10.5).

The Gaussian curve says e^(−d²/(2σ²)) = e^(−d²/10). Near the middle this fits well already with 20 rows. In general, for even n and p = ½ our approximation has (n + 1)/2 in the denominator and the Gaussian curve n/2, and the difference matters less and less for large n.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit genügend vielen Kugeln treffen die Säulen die rote Kurve exakt.“', zh: '“只要球足够多，柱子就会和红色曲线完全吻合。”', en: '"With enough balls the bars will match the red curve exactly."' },
      fix: {
        de: 'Mehr Kugeln bringen die relativen Häufigkeiten näher an die **Binomialwahrscheinlichkeiten**, nicht an die Gauß-Kurve. Ein kleiner Unterschied bleibt (in Fach 10: 0,176 gegenüber 0,178). Er schrumpft erst mit mehr Nagelreihen.',
        zh: '球越多，频率越接近**二项概率**，而不是高斯曲线。小差别依然存在（第 10 格：0.176 对 0.178）。只有增加钉子行数，差别才会缩小。',
        en: 'More balls bring the relative frequencies closer to the **binomial probabilities**, not to the Gaussian curve. A small difference remains (bin 10: 0.176 against 0.178). It shrinks only with more rows of pegs.'
      }
    },
    {
      claim: { de: '„In μ ± 2σ liegen alle Werte.“', zh: '“所有的值都落在 μ ± 2σ 内。”', en: '"All values lie within μ ± 2σ."' },
      fix: {
        de: 'Es sind nur etwa 95 %. Am Brett landen rund 4 % außerhalb der Fächer 6 bis 14. Auch 3σ ist keine harte Grenze, Ausreißer sind nur sehr selten.',
        zh: '只有大约 95 %。在这块板上，约 4 % 的球落在第 6 到第 14 格之外。3σ 也不是绝对界限，离群值只是非常少见。',
        en: 'Only about 95 % do. On the board about 4 % land outside bins 6 to 14. Even 3σ is not a hard limit; outliers are just very rare.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Reihen machen die Glocke doppelt so breit.“', zh: '“行数加倍，钟形宽度也加倍。”', en: '"Twice as many rows make the bell twice as wide."' },
      fix: {
        de: 'σ wächst mit √n. Bei doppeltem n wird σ nur um den Faktor √2 ≈ 1,41 größer. Erst vierfaches n verdoppelt σ.',
        zh: 'σ 随 √n 增长。n 加倍时，σ 只扩大 √2 ≈ 1.41 倍。n 变为四倍，σ 才加倍。',
        en: 'σ grows with √n. Doubling n makes σ larger only by the factor √2 ≈ 1.41. Only four times n doubles σ.'
      }
    },
    {
      claim: { de: '„Jede Größe ist normalverteilt, wenn man nur genug misst.“', zh: '“任何量只要测得足够多，都服从正态分布。”', en: '"Every quantity is normally distributed if you just measure enough."' },
      fix: {
        de: 'Mehr Messwerte zeigen nur die wahre Verteilung genauer. Die Augenzahl eines fairen Würfels bleibt gleichverteilt. Glockenförmig wird erst die **Summe** vieler Würfe.',
        zh: '数据更多只会让真实的分布看得更清楚。掷一次均匀骰子的点数始终是均匀分布。多次点数之**和**才呈钟形。',
        en: 'More data only show the true distribution more clearly. The score of a fair die stays uniformly distributed. Only the **sum** of many throws becomes bell-shaped.'
      }
    }
  ],
  life: {
    de: `**Messen:** Wiederholte Messfehler aus vielen kleinen Störungen sind oft annähernd normalverteilt. Darum mittelt man mehrere Messungen und gibt die Streuung mit an.

**Fertigung:** Abfüllmengen oder Maße von Bauteilen schwanken häufig glockenförmig. Aus μ und σ schätzt man ab, wie viele Stücke außerhalb der Toleranz liegen.

**Biologie:** Die Körpergrößen Erwachsener eines Geschlechts aus einer Bevölkerung folgen näherungsweise einer Normalverteilung.

In der nächsten Lektion **Die Irrfahrt** geht ein Punkt zufällig Schritt für Schritt vor und zurück, und du untersuchst, wie weit er dabei kommt.`,
    zh: `**测量：**由许多微小干扰造成的重复测量误差，常常近似服从正态分布。所以人们对多次测量取平均，并同时给出离散程度。

**生产：**灌装量或零件尺寸的波动常常呈钟形。由 μ 和 σ 可以估计有多少产品超出公差。

**生物：**同一人群中同一性别成年人的身高，近似服从正态分布。

下一课**随机游走**中，一个点随机地一步一步向前或向后走，你要研究它能走多远。`,
    en: `**Measuring:** repeated measurement errors caused by many small disturbances are often approximately normally distributed. That is why several measurements are averaged and the spread is stated too.

**Manufacturing:** filling quantities or dimensions of parts often vary in a bell shape. From μ and σ one estimates how many items fall outside the tolerance.

**Biology:** the heights of adults of one sex in one population approximately follow a normal distribution.

In the next lesson, **The random walk**, a point moves back and forth at random, step by step, and you investigate how far it gets.`
  },
  quiz: [
    {
      q: { de: 'Ein Brett hat 400 Reihen und p = ½. In welchem Bereich landen nach der Faustregel etwa 95 % der Kugeln?', zh: '一块板有 400 行，p = ½。按经验法则，约 95 % 的球落在哪个范围？', en: 'A board has 400 rows and p = ½. In which range do about 95 % of the balls land by the rule of thumb?' },
      options: [
        { de: 'Fächer 180 bis 220', zh: '第 180 到第 220 格', en: 'bins 180 to 220' },
        { de: 'Fächer 190 bis 210', zh: '第 190 到第 210 格', en: 'bins 190 to 210' },
        { de: 'Fächer 100 bis 300', zh: '第 100 到第 300 格', en: 'bins 100 to 300' }
      ],
      answer: 0,
      explain: { de: 'μ = 200 und σ = √100 = 10, also μ ± 2σ = 200 ± 20. In 190 bis 210 (±σ) liegen nur etwa 68 bis 71 %.', zh: 'μ = 200，σ = √100 = 10，所以 μ ± 2σ = 200 ± 20。190 到 210（±σ）内只有约 68 % 到 71 %。', en: 'μ = 200 and σ = √100 = 10, so μ ± 2σ = 200 ± 20. Bins 190 to 210 (±σ) hold only about 68 to 71 %.' }
    },
    {
      q: { de: 'Die Zahl der Reihen wird von 20 auf 80 erhöht, p = ½ bleibt. Was passiert mit σ?', zh: '行数从 20 增加到 80，p = ½ 不变。σ 会怎样？', en: 'The number of rows is raised from 20 to 80, p = ½ stays. What happens to σ?' },
      options: [
        { de: 'σ verdoppelt sich.', zh: 'σ 变为两倍。', en: 'σ doubles.' },
        { de: 'σ vervierfacht sich.', zh: 'σ 变为四倍。', en: 'σ becomes four times as large.' },
        { de: 'σ bleibt gleich.', zh: 'σ 不变。', en: 'σ stays the same.' }
      ],
      answer: 0,
      explain: { de: 'σ = √(80 · ½ · ½) = √20 ≈ 4,47, das ist 2 · √5.', zh: 'σ = √(80 · ½ · ½) = √20 ≈ 4.47，即 2 · √5。', en: 'σ = √(80 · ½ · ½) = √20 ≈ 4.47, which is 2 · √5.' }
    },
    {
      q: { de: 'Eine Größe ist normalverteilt mit μ = 50 und σ = 5. Welcher Anteil liegt etwa über 60?', zh: '某个量服从正态分布，μ = 50，σ = 5。大约有多少比例大于 60？', en: 'A quantity is normally distributed with μ = 50 and σ = 5. Roughly what share lies above 60?' },
      options: [
        { de: 'etwa 2,5 %', zh: '约 2.5 %', en: 'about 2.5 %' },
        { de: 'etwa 5 %', zh: '约 5 %', en: 'about 5 %' },
        { de: 'etwa 16 %', zh: '约 16 %', en: 'about 16 %' }
      ],
      answer: 0,
      explain: { de: '60 ist μ + 2σ. Außerhalb von μ ± 2σ liegen etwa 5 %, wegen der Symmetrie davon die Hälfte oben.', zh: '60 就是 μ + 2σ。μ ± 2σ 之外约有 5 %，由对称性，上侧占其中一半。', en: '60 is μ + 2σ. About 5 % lie outside μ ± 2σ, and by symmetry half of that is above.' }
    }
  ],
  ledger: (() => {
    const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
    const B = k => C(20, k) / 2 ** 20;
    const sg = Math.sqrt(5);
    const phi = k => Math.exp(-((k - 10) ** 2) / (2 * sg * sg)) / (sg * Math.sqrt(2 * Math.PI));
    const gs = m => { let s = 0; const h = m / 1000; for (let i = 0; i < 1000; i++) { const x = (i + 0.5) * h; s += Math.exp(-x * x / 2); } return 2 * s * h / Math.sqrt(2 * Math.PI); };
    const r3 = x => Math.round(x * 1000) / 1000;
    return [
      { v: 95.9, calc: () => Math.round([6, 7, 8, 9, 10, 11, 12, 13, 14].reduce((s, k) => s + B(k), 0) * 1000) / 10, note: 'exact share bins 6 to 14, in %' },
      { v: 73.7, calc: () => Math.round([8, 9, 10, 11, 12].reduce((s, k) => s + B(k), 0) * 1000) / 10, note: 'exact share bins 8 to 12, in %' },
      { v: 95.4, calc: () => Math.round(gs(2) * 1000) / 10, note: 'Gauss share within 2 sigma (erf(2/sqrt 2))' },
      { v: 68.3, calc: () => Math.round(gs(1) * 1000) / 10, note: 'Gauss share within 1 sigma' },
      { v: 8, calc: () => Math.ceil(10 - sg), note: 'first bin within sigma' },
      { v: 12, calc: () => Math.floor(10 + sg), note: 'last bin within sigma' },
      { v: 5.5, calc: () => 6 - 0.5, note: 'left edge of bar 6' },
      { v: 14.5, calc: () => 14 + 0.5, note: 'right edge of bar 14' },
      { v: 2.24, calc: () => sg, note: 'sigma for n = 20, p = 0.5' },
      { v: 10, calc: () => 20 * 0.5, note: 'mu' },
      { v: 6, calc: () => Math.ceil(10 - 2 * sg), note: 'first bin in the band' },
      { v: 14, calc: () => Math.floor(10 + 2 * sg), note: 'last bin in the band' },
      { v: 0.037, calc: () => r3(B(6)), note: 'binomial bin 6 and 14' },
      { v: 0.12, calc: () => r3(B(8)), note: 'binomial bin 8' },
      { v: 0.176, calc: () => r3(B(10)), note: 'binomial bin 10' },
      { v: 0.036, calc: () => r3(phi(14)), note: 'Gauss at 6 and 14' },
      { v: 0.12, calc: () => r3(phi(8)), note: 'Gauss at 8' },
      { v: 0.178, calc: () => r3(phi(10)), note: 'Gauss at 10' },
      { v: 1.6, calc: () => 16 / 10, note: 'exponent at bin 14' },
      { v: 530, calc: () => Math.round(3000 * B(10) / 10) * 10, note: 'expected balls in bin 10' },
      { v: 10.5, calc: () => 21 / 2, note: '(n + 1)/2' },
      { v: 4, calc: () => Math.round((1 - [6, 7, 8, 9, 10, 11, 12, 13, 14].reduce((s, k) => s + B(k), 0)) * 100), note: 'share outside bins 6 to 14, in %' },
      { v: 1.41, calc: () => Math.SQRT2, note: 'sqrt 2' },
      { v: 200, calc: () => 400 * 0.5, note: 'quiz 1 mu' },
      { v: 180, calc: () => 200 - 20, note: 'quiz 1 lower' },
      { v: 220, calc: () => 200 + 20, note: 'quiz 1 upper' },
      { v: 71, calc: () => { let s = 0; for (let k = 190; k <= 210; k++) { let t = Math.pow(0.5, 400); for (let i = 1; i <= k; i++) t *= (400 - k + i) / i; s += t; } return Math.round(s * 100); }, note: 'exact share 190..210, in %' },
      { v: 4.47, calc: () => Math.sqrt(20), note: 'quiz 2 sigma' },
      { v: 60, calc: () => 50 + 2 * 5, note: 'quiz 3' },
      { v: 2.5, calc: () => (100 - 95) / 2, note: 'quiz 3 answer, rule of thumb' }
    ];
  })()
});
