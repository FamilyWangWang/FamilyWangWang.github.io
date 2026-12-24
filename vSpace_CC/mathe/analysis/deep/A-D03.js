/* A-D03 · Wissen: Ober- und Untersumme / 上和与下和 / Upper and lower sums */
Lab.deep({
  id: 'A-D03',
  lead: {
    de: 'Eine krumm begrenzte Fläche kann man von unten und von oben mit schmalen Rechtecken einschließen: mit der **Untersumme U** und der **Obersumme O**. Werden die Streifen immer schmaler, rücken beide auf dieselbe Zahl zu. Diese Zahl ist der Flächeninhalt – das [[integral]].',
    zh: '弯曲边界围成的面积，可以用窄长方形从下面和从上面把它夹住：即**下和 U** 和**上和 O**。长条越来越窄时，两者趋近同一个数。这个数就是面积——也就是[[integral]]。',
    en: 'An area with a curved edge can be trapped from below and from above by narrow rectangles: the **lower sum L** and the **upper sum U**. As the strips get narrower, both close in on the same number. That number is the area – the [[integral]].'
  },
  seen: {
    de: `Gesucht war die Fläche A unter der [[parabel]] f(x) = x² von x = 0 bis x = 3. Im Labor standen auf der x-Achse Holzklötze, alle gleich breit. Bei n Streifen ist jeder 3/n breit.

Bei der **Untersumme U** reicht jeder Klotz bis zum Funktionswert am **linken** Rand seines Streifens. Der erste hat die Höhe f(0) = 0 und fehlt. Mit 4 Streifen der Breite 0,75 liest du unter den Reglern U = 5,906 ab.

Dann hast du mit dem Schalter **Summe** auf die **Obersumme O** umgestellt: Jeder Klotz bekam eine rote Kappe bis zum Funktionswert am **rechten** Rand. Jetzt ragten die Klötze über die Kurve, und die Anzeige nannte O = 12,656 und O − U = 6,75.

Du hast vermutet, was bei 8 Streifen mit der Lücke passiert, und dann **▶ Rote Kappen stapeln** gedrückt, erst bei n = 4, dann bei n = 8. Die Kappen rutschten neben die Fläche und bildeten einen Turm, der eine Streifenbreite breit und 9 hoch ist.

Zum Schluss kam n = 64. Die Streifen sind dann nur noch etwa 0,047 breit:

<table><tr><th>n</th><th>U</th><th>O</th><th>O − U</th></tr><tr><td>4</td><td>5,906</td><td>12,656</td><td>6,75</td></tr><tr><td>8</td><td>7,383</td><td>10,758</td><td>3,375</td></tr><tr><td>64</td><td>8,790</td><td>9,212</td><td>0,422</td></tr></table>

Die Untersumme wächst, die Obersumme schrumpft, und beide drängen sich um die 9.`,
    zh: `要求的是[[parabel]] f(x) = x² 下方从 x = 0 到 x = 3 的面积 A。实验室里，x 轴上立着一排宽度相同的木块。n 条时，每条宽 3/n。

在**下和 U** 中，每块木块的高度等于它那一条**左**端的函数值。第一块高 f(0) = 0，所以看不见。4 条、每条宽 0.75 时，你在调节按钮下方读到 U = 5.906。

然后你用**求和方式**开关切换到**上和 O**：每块木块上面加了一个红色小块，一直到**右**端的函数值。这时木块伸出了曲线，显示为 O = 12.656，O − U = 6.75。

你先猜了 8 条时这个差会怎样，然后按下 **▶ 把红色小块叠起来**，先在 n = 4 时，再在 n = 8 时。小块滑到面积旁边，叠成一根柱子：宽一个长条，高 9。

最后是 n = 64。这时每条只有大约 0.047 宽：

<table><tr><th>n</th><th>U</th><th>O</th><th>O − U</th></tr><tr><td>4</td><td>5.906</td><td>12.656</td><td>6.75</td></tr><tr><td>8</td><td>7.383</td><td>10.758</td><td>3.375</td></tr><tr><td>64</td><td>8.790</td><td>9.212</td><td>0.422</td></tr></table>

下和在增大，上和在减小，两者都向 9 靠拢。`,
    en: `We wanted the area A under the [[parabel]] f(x) = x² from x = 0 to x = 3. In the lab, wooden blocks of equal width stood on the x-axis. With n strips each one is 3/n wide.

In the **lower sum L** every block reaches up to the function value at the **left** end of its strip. The first one has height f(0) = 0 and is missing. With 4 strips of width 0.75 you read L = 5.906 below the controls.

Then you used the **Sum** switch to change to the **upper sum U**: every block got a red cap up to the function value at the **right** end. Now the blocks stuck out over the curve, and the display showed U = 12.656 and U − L = 6.75.

You guessed what happens to the gap with 8 strips, and then pressed **▶ Stack the red caps**, first at n = 4, then at n = 8. The caps slid beside the area and formed a tower, one strip wide and 9 high.

Finally came n = 64. The strips are then only about 0.047 wide:

<table><tr><th>n</th><th>L</th><th>U</th><th>U − L</th></tr><tr><td>4</td><td>5.906</td><td>12.656</td><td>6.75</td></tr><tr><td>8</td><td>7.383</td><td>10.758</td><td>3.375</td></tr><tr><td>64</td><td>8.790</td><td>9.212</td><td>0.422</td></tr></table>

The lower sum grows, the upper sum shrinks, and both crowd around 9.`
  },
  why: {
    de: `**Warum liegt A dazwischen?** Die Funktion x² wächst für x ≥ 0. In jedem Streifen ist darum der Wert am linken Rand der kleinste, der am rechten der größte. Die Klötze der Untersumme liegen ganz unter der Kurve, die der Obersumme bedecken das ganze Flächenstück. Also gilt für **jede** Streifenzahl U ≤ A ≤ O.

**Warum ist die Lücke so einfach?** In jedem Streifen reicht die rote Kappe von f(linker Rand) bis f(rechter Rand). Wo eine Kappe oben endet, beginnt die nächste. Schiebt man alle übereinander, entsteht lückenlos ein Turm von f(0) bis f(3). Er ist 3/n breit, also gilt O − U = 3/n · (f(3) − f(0)) = 27/n. Das funktioniert bei jeder wachsenden Funktion.

Ein Vergleich aus dem Alltag: Eine Treppe hat lauter gleich breite Stufen. Wie hoch auch jede einzelne ist, alle Stufenhöhen zusammen ergeben genau den Höhenunterschied zwischen unten und oben.

**Warum ist die Fläche genau 9?** Verdoppelst du n, halbiert sich die Lücke. Du kannst sie kleiner machen als jede noch so kleine Zahl. Zwischen allen Untersummen und allen Obersummen hat darum nur **eine** Zahl Platz. Welche das ist, zeigt die Formel für die Summe der Quadratzahlen:

1² + 2² + … + m² = m(m + 1)(2m + 1)/6

Die linken Ränder liegen bei 0, 3/n, 2 · 3/n und so weiter bis (n − 1) · 3/n. Jede Höhe ist das Quadrat davon, und jede Breite ist 3/n. Klammert man (3/n)³ = 27/n³ aus, bleibt die Summe der Quadratzahlen bis m = n − 1:

U = 27/n³ · (n − 1) · n · (2n − 1)/6 = 4,5 · (1 − 1/n) · (2 − 1/n)

Für n → ∞ geht 1/n gegen 0, und U geht gegen 4,5 · 1 · 2 = 9. Weil O = U + 27/n ist, hat O denselben [[grenzwert]].`,
    zh: `**为什么 A 在两者之间？** 当 x ≥ 0 时，函数 x² 是递增的。所以在每一条里，左端的值最小，右端的值最大。下和的木块完全在曲线下面，上和的木块盖住了整块面积。因此对**任意**条数都有 U ≤ A ≤ O。

**为什么这个差这么简单？** 在每一条里，红色小块从 f(左端) 伸到 f(右端)。一个小块的上端正好是下一个小块的下端。把它们全部竖直叠起来，就成了一根从 f(0) 到 f(3)、没有缝隙的柱子。它宽 3/n，所以 O − U = 3/n · (f(3) − f(0)) = 27/n。对任何递增函数都是如此。

生活中的比喻：一段楼梯，每级台阶一样宽。不管每一级有多高，所有台阶高度加起来，正好是楼梯上下两端的高度差。

**为什么面积正好是 9？** n 加倍，差就减半。你可以让它比任何很小的数还小。所以夹在所有下和与所有上和之间的数只有**一个**。它是多少，可以用平方和公式算出来：

1² + 2² + … + m² = m(m + 1)(2m + 1)/6

各条左端在 0、3/n、2 · 3/n，一直到 (n − 1) · 3/n。每个高度是它的平方，每个宽度是 3/n。把 (3/n)³ = 27/n³ 提出来，剩下的就是一直加到 m = n − 1 的平方和：

U = 27/n³ · (n − 1) · n · (2n − 1)/6 = 4.5 · (1 − 1/n) · (2 − 1/n)

当 n → ∞ 时，1/n 趋于 0，U 趋于 4.5 · 1 · 2 = 9。因为 O = U + 27/n，所以 O 有同一个[[grenzwert]]。`,
    en: `**Why does A lie in between?** For x ≥ 0 the function x² increases. So in every strip the value at the left end is the smallest and the value at the right end the largest. The blocks of the lower sum lie completely under the curve, those of the upper sum cover the whole piece of area. So L ≤ A ≤ U holds for **every** number of strips.

**Why is the gap so simple?** In every strip the red cap reaches from f(left end) to f(right end). Where one cap ends at the top, the next one begins. Stack them all and you get a tower without holes from f(0) to f(3). It is 3/n wide, so U − L = 3/n · (f(3) − f(0)) = 27/n. This works for every increasing function.

An everyday comparison: a staircase has steps of equal width. However high each single step is, all step heights together give exactly the difference in height between bottom and top.

**Why is the area exactly 9?** Double n and the gap halves. You can make it smaller than any tiny number you like. So only **one** number fits between all lower sums and all upper sums. The formula for the sum of square numbers shows which one:

1² + 2² + … + m² = m(m + 1)(2m + 1)/6

The left ends are at 0, 3/n, 2 · 3/n and so on up to (n − 1) · 3/n. Each height is the square of that, and each width is 3/n. Take out the factor (3/n)³ = 27/n³ and the sum of squares up to m = n − 1 remains:

L = 27/n³ · (n − 1) · n · (2n − 1)/6 = 4.5 · (1 − 1/n) · (2 − 1/n)

As n → ∞, 1/n goes to 0, and L goes to 4.5 · 1 · 2 = 9. Since U = L + 27/n, U has the same [[grenzwert]].`
  },
  formula: {
    intro: {
      de: 'So schreibt man beide Summen für eine auf [a; b] wachsende Funktion mit f(x) ≥ 0. Alle n Streifen haben die Breite h.',
      zh: '对于在 [a, b] 上递增且 f(x) ≥ 0 的函数，两个和可以这样写。n 条长条的宽度都是 h。',
      en: 'This is how both sums are written for a function with f(x) ≥ 0 that increases on [a, b]. All n strips have the width h.'
    },
    eq: {
      de: 'h = (b − a)/n    U = h · [f(x₀) + f(x₁) + … + f(xₙ₋₁)]    O = h · [f(x₁) + f(x₂) + … + f(xₙ)]    O − U = h · (f(b) − f(a))',
      zh: 'h = (b − a)/n    U = h · [f(x₀) + f(x₁) + … + f(xₙ₋₁)]    O = h · [f(x₁) + f(x₂) + … + f(xₙ)]    O − U = h · (f(b) − f(a))',
      en: 'h = (b − a)/n    L = h · [f(x₀) + f(x₁) + … + f(xₙ₋₁)]    U = h · [f(x₁) + f(x₂) + … + f(xₙ)]    U − L = h · (f(b) − f(a))'
    },
    read: {
      de: 'Untersumme: Streifenbreite mal Summe der Werte an den linken Rändern. Obersumme: dasselbe mit den rechten Rändern. Der gemeinsame Grenzwert beider Summen ist das Integral von a bis b über f(x) dx.',
      zh: '下和：长条宽乘以各左端函数值之和。上和：同样的做法，取右端。两者的共同极限就是 f(x) 从 a 到 b 的积分。',
      en: 'Lower sum: strip width times the sum of the values at the left ends. Upper sum: the same with the right ends. Their common limit is the integral from a to b of f(x) dx.'
    },
    symbols: [
      ['n', { de: 'Anzahl der Streifen', zh: '长条数', en: 'number of strips' }],
      ['h', { de: 'Breite eines Streifens', zh: '一条长条的宽度', en: 'width of one strip' }],
      ['x₀, x₁, …, xₙ', { de: 'Ränder der Streifen: x₀ = a, xₙ = b, dazwischen im Abstand h', zh: '各长条的分点：x₀ = a，xₙ = b，相邻两点相距 h', en: 'ends of the strips: x₀ = a, xₙ = b, spaced h apart' }],
      ['∫ₐᵇ f(x) dx', { de: 'Integral: gemeinsamer Grenzwert von U und O für n → ∞', zh: '积分：n → ∞ 时 U 和 O 的共同极限', en: 'integral: common limit of L and U as n → ∞' }]
    ],
    example: {
      de: `Im Experiment: a = 0, b = 3, n = 4, also h = 0,75. Die Ränder sind 0; 0,75; 1,5; 2,25; 3.

U = 0,75 · (0 + 0,5625 + 2,25 + 5,0625) = 0,75 · 7,875 ≈ **5,906**

O = 0,75 · (0,5625 + 2,25 + 5,0625 + 9) = 0,75 · 16,875 ≈ **12,656**

Kontrolle: O − U = 0,75 · (9 − 0) = 6,75.`,
      zh: `实验中：a = 0，b = 3，n = 4，所以 h = 0.75。分点是 0、0.75、1.5、2.25、3。

U = 0.75 · (0 + 0.5625 + 2.25 + 5.0625) = 0.75 · 7.875 ≈ **5.906**

O = 0.75 · (0.5625 + 2.25 + 5.0625 + 9) = 0.75 · 16.875 ≈ **12.656**

检验：O − U = 0.75 · (9 − 0) = 6.75。`,
      en: `In the experiment: a = 0, b = 3, n = 4, so h = 0.75. The strip ends are 0, 0.75, 1.5, 2.25, 3.

L = 0.75 · (0 + 0.5625 + 2.25 + 5.0625) = 0.75 · 7.875 ≈ **5.906**

U = 0.75 · (0.5625 + 2.25 + 5.0625 + 9) = 0.75 · 16.875 ≈ **12.656**

Check: U − L = 0.75 · (9 − 0) = 6.75.`
    },
    deeper: {
      de: 'Ersetzt man die 3 durch eine beliebige Grenze b > 0, so ist h = b/n, und dieselbe Rechnung liefert U = b³ · (n − 1)n(2n − 1)/(6n³). Für n → ∞ geht das gegen b³/3. Also ist ∫₀ᵇ x² dx = b³/3. Fällt eine Funktion, tauschen die Ränder die Rollen: Dann liefern die linken Werte die Obersumme.',
      zh: '把 3 换成任意上限 b > 0，则 h = b/n，同样的计算给出 U = b³ · (n − 1)n(2n − 1)/(6n³)。当 n → ∞ 时它趋于 b³/3。所以 ∫₀ᵇ x² dx = b³/3。如果函数递减，左右端的角色就对换：这时左端的值给出上和。',
      en: 'Replace the 3 by any limit b > 0: then h = b/n, and the same calculation gives L = b³ · (n − 1)n(2n − 1)/(6n³). As n → ∞ this goes to b³/3. So ∫₀ᵇ x² dx = b³/3. If a function decreases, the ends swap roles: then the left values give the upper sum.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Fläche ist einfach der Mittelwert von U und O.“', zh: '“面积就是 U 和 O 的平均值。”', en: '"The area is simply the mean of L and U."' },
      fix: {
        de: 'Der Mittelwert ist oft eine gute Näherung, aber nicht genau. Bei n = 4 ist (5,906 + 12,656)/2 ≈ 9,28, die Fläche ist 9. Die Kurve ist gebogen, sie teilt die Kappen nicht in zwei gleiche Teile.',
        zh: '平均值常常是不错的近似，但并不精确。n = 4 时 (5.906 + 12.656)/2 ≈ 9.28，而面积是 9。曲线是弯的，并不把小块分成相等的两半。',
        en: 'The mean is often a good approximation, but not exact. At n = 4, (5.906 + 12.656)/2 ≈ 9.28, while the area is 9. The curve is bent and does not split the caps into two equal parts.'
      }
    },
    {
      claim: { de: '„Bei n = 64 ist die Lücke praktisch null, also ist U schon die Fläche.“', zh: '“n = 64 时差几乎是零，所以 U 就是面积了。”', en: '"At n = 64 the gap is practically zero, so L already is the area."' },
      fix: {
        de: 'Die Lücke ist noch 27/64 ≈ 0,42, und U = 8,790 liegt unter 9. Für jedes feste n ist die Lücke größer als null. Erst der Grenzwert n → ∞ liefert genau 9.',
        zh: '这时差还有 27/64 ≈ 0.42，U = 8.790 仍小于 9。对任何固定的 n，差都大于零。只有取 n → ∞ 的极限才得到精确的 9。',
        en: 'The gap is still 27/64 ≈ 0.42, and L = 8.790 is below 9. For every fixed n the gap is greater than zero. Only the limit n → ∞ gives exactly 9.'
      }
    },
    {
      claim: { de: '„Der linke Rand ergibt immer die Untersumme.“', zh: '“取左端总是得到下和。”', en: '"The left end always gives the lower sum."' },
      fix: {
        de: 'Nur bei wachsenden Funktionen. Für die Untersumme zählt der **kleinste** Wert im Streifen. Bei f(x) = 9 − x² auf [0; 3] fällt die Kurve, der kleinste Wert steht rechts.',
        zh: '只有递增函数才如此。下和要取每一条里**最小**的值。对 [0, 3] 上的 f(x) = 9 − x²，曲线递减，最小值在右端。',
        en: 'Only for increasing functions. The lower sum needs the **smallest** value in the strip. For f(x) = 9 − x² on [0, 3] the curve falls, so the smallest value is on the right.'
      }
    },
    {
      claim: { de: '„Die Streifen ergeben nie genau die Fläche, also ist auch das Integral nur eine Näherung.“', zh: '“长条永远拼不出精确的面积，所以积分也只是近似值。”', en: '"The strips never give the exact area, so the integral is only an approximation too."' },
      fix: {
        de: 'Jede einzelne Summe ist eine Näherung. Das Integral ist aber nicht eine dieser Summen, sondern die Zahl, auf die sie zulaufen. Hier ist sie genau 9.',
        zh: '每一个单独的和都是近似值。但积分并不是其中某一个和，而是这些和所趋近的那个数。这里它正好是 9。',
        en: 'Every single sum is an approximation. But the integral is not one of these sums; it is the number they approach. Here it is exactly 9.'
      }
    }
  ],
  life: {
    de: `**Weg aus Geschwindigkeit:** Ein Auto beschleunigt, und du notierst jede Sekunde seine Geschwindigkeit. Rechnest du mit dem Wert am Anfang jeder Sekunde, erhältst du zu wenig Weg, mit dem Wert am Ende zu viel. Das gilt, solange das Auto nur schneller wird. Der wahre Weg liegt dazwischen, genau wie A zwischen U und O.

**Computer:** Viele Flächen lassen sich nicht mit einer einfachen Formel berechnen. Programme zerlegen sie dann in sehr viele schmale Stücke und addieren. Oft nehmen sie statt Rechtecken Trapeze oder kleine Parabelbögen, damit das Ergebnis schneller genau wird.

**Weiter geht es:** Lässt man solche schmalen Streifen um die x-Achse kreisen, entstehen dünne Scheiben. Damit berechnest du in der nächsten Lektion **Rotationskörper**.`,
    zh: `**由速度求路程：** 一辆汽车在加速，你每秒记一次它的速度。用每一秒开头的速度来算，得到的路程偏小；用末尾的速度来算，偏大。只要汽车一直在加快，这就成立。真实路程在两者之间，就像 A 夹在 U 和 O 之间。

**计算机：** 很多面积无法用简单公式算出。这时程序就把它们分成许多很窄的小块再相加。它们常常用梯形或小段抛物线来代替长方形，让结果更快变精确。

**接下来：** 让这样的窄长条绕 x 轴旋转，就得到薄薄的圆片。下一课**旋转体**就用它来计算。`,
    en: `**Distance from speed:** a car is accelerating and you note its speed every second. Using the value at the start of each second you get too little distance, using the value at the end too much. This holds as long as the car only gets faster. The true distance lies in between, just like A between L and U.

**Computers:** many areas cannot be calculated with a simple formula. Programs then cut them into very many narrow pieces and add them up. Often they use trapezoids or small parabola arcs instead of rectangles, so the result becomes accurate faster.

**What comes next:** let such narrow strips rotate around the x-axis and you get thin discs. You use them in the next lesson, **Solids of revolution**.`
  },
  quiz: [
    {
      q: { de: 'f(x) = 2x + 1 auf [0; 2], n = 4 gleich breite Streifen. Wie groß ist die Untersumme?', zh: 'f(x) = 2x + 1，区间 [0, 2]，分成 n = 4 条等宽长条。下和是多少？', en: 'f(x) = 2x + 1 on [0, 2], n = 4 strips of equal width. What is the lower sum?' },
      options: [
        { de: '5', zh: '5', en: '5' },
        { de: '6', zh: '6', en: '6' },
        { de: '7', zh: '7', en: '7' },
        { de: '10', zh: '10', en: '10' }
      ],
      answer: 0,
      explain: { de: 'h = 0,5. Linke Werte: 1, 2, 3, 4. U = 0,5 · 10 = 5. Mit den rechten Werten 2, 3, 4, 5 erhält man O = 7.', zh: 'h = 0.5。左端的值：1、2、3、4。U = 0.5 · 10 = 5。用右端的值 2、3、4、5 得到 O = 7。', en: 'h = 0.5. Left values: 1, 2, 3, 4. L = 0.5 · 10 = 5. With the right values 2, 3, 4, 5 you get U = 7.' }
    },
    {
      q: { de: 'f(x) = 4 − x² auf [0; 2] fällt. Man nimmt in jedem Streifen den Wert am linken Rand. Was erhält man?', zh: '[0, 2] 上的 f(x) = 4 − x² 是递减的。每一条都取左端的值，得到什么？', en: 'f(x) = 4 − x² decreases on [0, 2]. In every strip you take the value at the left end. What do you get?' },
      options: [
        { de: 'Die Obersumme', zh: '上和', en: 'The upper sum' },
        { de: 'Die Untersumme', zh: '下和', en: 'The lower sum' },
        { de: 'Genau das Integral', zh: '正好是积分', en: 'Exactly the integral' }
      ],
      answer: 0,
      explain: { de: 'Fällt f, so ist der Wert am linken Rand der größte im Streifen. Die Rechtecke ragen über die Kurve.', zh: 'f 递减时，左端的值是这一条里最大的。长方形伸出曲线。', en: 'If f falls, the value at the left end is the largest in the strip. The rectangles stick out over the curve.' }
    },
    {
      q: { de: 'f wächst auf [1; 5] mit f(1) = 2 und f(5) = 10. Wie viele gleich breite Streifen braucht man mindestens, damit O − U ≤ 0,1 ist?', zh: 'f 在 [1, 5] 上递增，f(1) = 2，f(5) = 10。至少要分成多少条等宽长条，才能使 O − U ≤ 0.1？', en: 'f increases on [1, 5] with f(1) = 2 and f(5) = 10. How many strips of equal width are needed at least so that U − L ≤ 0.1?' },
      options: [
        { de: '320', zh: '320', en: '320' },
        { de: '80', zh: '80', en: '80' },
        { de: '40', zh: '40', en: '40' },
        { de: '32', zh: '32', en: '32' }
      ],
      answer: 0,
      explain: { de: 'O − U = h · (f(5) − f(1)) = 4/n · 8 = 32/n. Aus 32/n ≤ 0,1 folgt n ≥ 320.', zh: 'O − U = h · (f(5) − f(1)) = 4/n · 8 = 32/n。由 32/n ≤ 0.1 得 n ≥ 320。', en: 'U − L = h · (f(5) − f(1)) = 4/n · 8 = 32/n. From 32/n ≤ 0.1 it follows that n ≥ 320.' }
    }
  ],
  ledger: [
    { v: 0.75, calc: () => 3 / 4, note: 'strip width at n = 4' },
    { v: 5.906, calc: () => 27 / 64 * 14, note: 'L at n = 4' },
    { v: 12.656, calc: () => 27 / 64 * 30, note: 'U at n = 4' },
    { v: 6.75, calc: () => 27 / 4, note: 'gap n = 4' },
    { v: 7.383, calc: () => 27 / 512 * 140, note: 'L at n = 8' },
    { v: 10.758, calc: () => 27 / 512 * 204, note: 'U at n = 8' },
    { v: 3.375, calc: () => 27 / 8, note: 'gap n = 8' },
    { v: 0.047, calc: () => 3 / 64, note: 'strip width n = 64' },
    { v: 8.790, calc: () => 27 * 63 * 64 * 127 / (6 * 64 ** 3), note: 'L at n = 64' },
    { v: 9.212, calc: () => 27 * 63 * 64 * 127 / (6 * 64 ** 3) + 27 / 64, note: 'U at n = 64' },
    { v: 0.422, calc: () => 27 / 64, note: 'gap n = 64' },
    { v: 0.42, calc: () => 27 / 64, note: 'gap n = 64, 2 digits' },
    { v: 9, calc: () => 3 ** 3 / 3, note: 'area' },
    { v: 27, calc: () => 3 * 9, note: 'gap numerator' },
    { v: 4.5, calc: () => 27 / 6, note: 'factor in closed form of L' },
    { v: 0.5625, calc: () => 0.75 ** 2, note: 'f(0.75)' },
    { v: 2.25, calc: () => 1.5 ** 2, note: 'f(1.5); also third strip end' },
    { v: 5.0625, calc: () => 2.25 ** 2, note: 'f(2.25)' },
    { v: 1.5, calc: () => 2 * 0.75, note: 'strip end' },
    { v: 7.875, calc: () => 0.5625 + 2.25 + 5.0625, note: 'sum of left values' },
    { v: 16.875, calc: () => 0.5625 + 2.25 + 5.0625 + 9, note: 'sum of right values' },
    { v: 9.28, calc: () => (27 / 64 * 14 + 27 / 64 * 30) / 2, note: 'mean at n = 4' },
    { v: 5, calc: () => 0.5 * (1 + 2 + 3 + 4), note: 'quiz 1 L' },
    { v: 7, calc: () => 0.5 * (2 + 3 + 4 + 5), note: 'quiz 1 U' },
    { v: 0.5, calc: () => 2 / 4, note: 'quiz 1 h' },
    { v: 32, calc: () => 4 * 8, note: 'quiz 3 numerator' },
    { v: 320, calc: () => 32 / 0.1, note: 'quiz 3 n' }
  ]
});
