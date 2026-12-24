/* A-D13 · Wissen: Richtungsfelder und das Euler-Verfahren / 方向场与欧拉法 / Slope fields and Euler's method */
Lab.deep({
  id: 'A-D13',
  lead: {
    de: 'Eine [[differentialgleichung|Differentialgleichung]] y\' = f(x, y) verrät nicht direkt die Funktion y, sondern nur ihre [[steigung|Steigung]] an jeder Stelle. Das [[richtungsfeld|Richtungsfeld]] macht diese Vorschrift sichtbar, ein Startwert wählt eine Lösung aus, und das Euler-Verfahren berechnet sie näherungsweise in kleinen Schritten.',
    zh: '[[differentialgleichung]] y\' = f(x, y) 并不直接告诉我们函数 y 是什么，只告诉我们它在每一点的[[steigung]]。[[richtungsfeld]]让这条规定看得见，初值从中选出一个解，欧拉法则用一小步一小步的计算求它的近似值。',
    en: 'A [[differentialgleichung|differential equation]] y\' = f(x, y) does not tell you the function y directly, only its [[steigung|slope]] at every point. The [[richtungsfeld|slope field]] makes this rule visible, an initial value picks one solution, and Euler\'s method computes it approximately in small steps.'
  },
  seen: {
    de: `Die Tafel im Labor zeigte den Bereich 0 ≤ x ≤ 4 und −1 ≤ y ≤ 3. An vielen Punkten lag ein kurzer Strich mit der Steigung f(x, y). Die rote Kurve ist die Lösung zum eingestellten Startwert y(0); eine Kugel läuft an ihr entlang.

Bei **y' = 0,5·y** solltest du erreichen, dass die Lösung konstant bleibt. Das gelingt nur mit y(0) = 0: Dort ist die Steigung 0. Bei **y' = y·(2 − y)/2** hast du zwei Starts verglichen. Von y(0) = 0,5 steigt die Kurve, die Anzeige meldet y(4) = 1,896. Von y(0) = 3 fällt sie auf y(4) = 2,012. Beide nähern sich der Höhe 2.

Bei **y' = x − y** ergab y(0) = −1 eine Gerade durch die Punkte (0 | −1) und (4 | 3).

Dann kam das Euler-Verfahren (blauer Streckenzug) für y' = 0,5·y mit y(0) = 1. Der exakte Wert ist y(4) = 7,389. Er liegt über dem Bildrand: Die Kurve verlässt die Tafel schon nach etwa x = 2,2, den Fehler liest du deshalb in der Anzeige ab.

<table><tr><th>h</th><th>Schritte bis x = 4</th><th>Euler: y(4)</th><th>Fehler</th></tr><tr><td>0,2</td><td>20</td><td>6,727</td><td>0,662</td></tr><tr><td>0,1</td><td>40</td><td>7,040</td><td>0,349</td></tr></table>

Halbe Schrittweite, doppelt so viele Schritte, ungefähr halber Fehler.

In der Zusammenfassung startet das logistische Beispiel bei y(0) = 0,25 mit h = 0,5. Hier liegt Euler nach x = 4 bei 1,775, die exakte Lösung bei 1,773. Der kleine Unterschied am Ende bedeutet aber nicht, dass Euler unterwegs überall so genau ist. Bei x = 2 liegt er noch um etwa 0,1 zu tief. Weil beide demselben Gleichgewicht y = 2 zustreben, wird dieser Abstand wieder kleiner. Kurz vor x = 4 zieht Euler sogar knapp an der exakten Lösung vorbei.`,
    zh: `实验室里的板面显示 0 ≤ x ≤ 4、−1 ≤ y ≤ 3 的范围。许多点上各有一条斜率为 f(x, y) 的短线。红色曲线是所设初值 y(0) 对应的解，一个小球沿着它运动。

对于 **y' = 0.5·y**，你要让解保持不变。只有 y(0) = 0 能做到：那里斜率为 0。对于 **y' = y·(2 − y)/2**，你比较了两个起点。从 y(0) = 0.5 出发，曲线上升，读数显示 y(4) = 1.896；从 y(0) = 3 出发，曲线下降到 y(4) = 2.012。两者都趋近高度 2。

对于 **y' = x − y**，y(0) = −1 给出一条经过点 (0 | −1) 和 (4 | 3) 的直线。

接着是用于 y' = 0.5·y、y(0) = 1 的欧拉法（蓝色折线）。精确值是 y(4) = 7.389。它超出了画面上边：曲线在大约 x = 2.2 之后就离开了板面，所以误差要从读数中读出。

<table><tr><th>h</th><th>到 x = 4 的步数</th><th>欧拉法：y(4)</th><th>误差</th></tr><tr><td>0.2</td><td>20</td><td>6.727</td><td>0.662</td></tr><tr><td>0.1</td><td>40</td><td>7.040</td><td>0.349</td></tr></table>

步长减半，步数加倍，误差大约减半。

在小结里，逻辑斯谛例子从 y(0) = 0.25 出发，h = 0.5。到 x = 4 时欧拉法得 1.775，精确解是 1.773。末端差别很小，并不说明欧拉法途中处处都这么精确。在 x = 2 处它还低了约 0.1。由于两者都趋向同一个平衡解 y = 2，这个差距又缩小了。快到 x = 4 时，欧拉法的值甚至略微超过了精确解。`,
    en: `The board in the lab showed the region 0 ≤ x ≤ 4 and −1 ≤ y ≤ 3. At many points there was a short bar with slope f(x, y). The red curve is the solution for the chosen initial value y(0); a marble runs along it.

For **y' = 0.5·y** your task was to keep the solution constant. Only y(0) = 0 does that: the slope there is 0. For **y' = y·(2 − y)/2** you compared two starts. From y(0) = 0.5 the curve rises, and the readout says y(4) = 1.896. From y(0) = 3 it falls to y(4) = 2.012. Both approach the height 2.

For **y' = x − y**, y(0) = −1 gave a straight line through the points (0 | −1) and (4 | 3).

Then came Euler's method (blue polyline) for y' = 0.5·y with y(0) = 1. The exact value is y(4) = 7.389. It lies above the picture: the curve leaves the board already after about x = 2.2, so you read the error from the readout.

<table><tr><th>h</th><th>Steps to x = 4</th><th>Euler: y(4)</th><th>Error</th></tr><tr><td>0.2</td><td>20</td><td>6.727</td><td>0.662</td></tr><tr><td>0.1</td><td>40</td><td>7.040</td><td>0.349</td></tr></table>

Half the step size, twice as many steps, roughly half the error.

In the summary the logistic example starts at y(0) = 0.25 with h = 0.5. At x = 4 Euler gives 1.775, the exact solution 1.773. A small difference at the end does not mean that Euler is that accurate everywhere along the way. At x = 2 it is still about 0.1 too low. Because both approach the same equilibrium y = 2, this gap shrinks again. Shortly before x = 4, Euler even edges just past the exact solution.`
  },
  why: {
    de: `**Was eine Lösung ist.** Eine Lösung ist eine Funktion, deren [[ableitung|Ableitung]] in jedem Punkt genau f(x, y) ist. Geometrisch: Die Tangente an ihren Graphen hat überall die Richtung des Strichs. Stell dir Wegweiser auf einer Wiese vor: Wo du startest, ist frei, danach bestimmen die Wegweiser deinen Weg.

**Die Exponentiallösungen.** Für y' = 0,5·y leistet y = C·e^(0,5x) das Verlangte, denn nach der Kettenregel ist y' = 0,5·C·e^(0,5x) = 0,5·y. Andere Lösungen gibt es nicht: Für jede Lösung y hat u = y·e^(−0,5x) nach der Produktregel die Ableitung u' = (y' − 0,5·y)·e^(−0,5x) = 0. Also ist u konstant. Wegen y(0) = C legt der Startwert die Lösung fest.

**Die Gerade.** Setze für y' = x − y die Differenz z = y − (x − 1) an. Dann ist z' = y' − 1 = x − y − 1 = −z. Also z = C·e^(−x) und y = x − 1 + C·e^(−x) mit C = y(0) + 1. Für C = 0 bleibt die Gerade; sonst schrumpft der Abstand zu ihr gegen 0.

**Stabil oder instabil?** Ein [[gleichgewicht|Gleichgewicht]] ist eine konstante Lösung, also eine Höhe mit f = 0. Bei y·(2 − y)/2 sind das y = 0 und y = 2. Zwischen ihnen ist f positiv, die Lösungen steigen. Über 2 ist f negativ, sie fallen. Unter 0 ist f ebenfalls negativ. Deshalb laufen Lösungen aus der Nachbarschaft auf 2 zu (**stabil**) und von 0 weg (**instabil**). Allein das Vorzeichen von f entscheidet, ohne eine Lösungsformel.

**Keine Schnittpunkte.** Ist f glatt genug (stetig differenzierbar, wie in allen drei Beispielen), so geht durch jeden Punkt nur eine Lösung. Darum erreicht die Lösung mit y(0) = 0,5 die Gerade y = 2 nie, sie kommt ihr nur beliebig nahe.`,
    zh: `**什么是解。** 解是这样一个函数：它在每一点的[[ableitung]]恰好等于 f(x, y)。从几何上看：图像的切线处处与短线方向一致。可以想象草地上插满路标：从哪里出发由你决定，之后走哪条路就由路标决定。

**指数型解。** 对于 y' = 0.5·y，y = C·e^(0.5x) 满足要求，因为由链式法则 y' = 0.5·C·e^(0.5x) = 0.5·y。而且没有别的解：对任意一个解 y，令 u = y·e^(−0.5x)，由乘积法则 u' = (y' − 0.5·y)·e^(−0.5x) = 0，所以 u 是常数。又因 y(0) = C，初值就确定了解。

**那条直线。** 对 y' = x − y，令差 z = y − (x − 1)。于是 z' = y' − 1 = x − y − 1 = −z。所以 z = C·e^(−x)，即 y = x − 1 + C·e^(−x)，其中 C = y(0) + 1。C = 0 时只剩直线；否则解与直线的距离趋于 0。

**稳定还是不稳定？** [[gleichgewicht]]解是常数解，即 f = 0 的高度。对 y·(2 − y)/2 来说是 y = 0 和 y = 2。两者之间 f 为正，解上升；2 以上 f 为负，解下降；0 以下 f 也为负。因此附近的解趋向 2（**稳定**），却远离 0（**不稳定**）。只看 f 的符号就能判断，不需要解的公式。

**不会相交。** 只要 f 足够光滑（连续可微，三个例子都是如此），过每一点就只有一个解。所以 y(0) = 0.5 的解永远到不了直线 y = 2，只能无限接近它。`,
    en: `**What a solution is.** A solution is a function whose [[ableitung|derivative]] is exactly f(x, y) at every point. Geometrically: the tangent to its graph points along the bar everywhere. Picture signposts all over a meadow: where you start is your choice, after that the signposts decide your path.

**The exponential solutions.** For y' = 0.5·y the function y = C·e^(0.5x) does what is required, because by the chain rule y' = 0.5·C·e^(0.5x) = 0.5·y. There are no other solutions: for any solution y, the function u = y·e^(−0.5x) has, by the product rule, the derivative u' = (y' − 0.5·y)·e^(−0.5x) = 0. So u is constant. Since y(0) = C, the initial value fixes the solution.

**The straight line.** For y' = x − y take the difference z = y − (x − 1). Then z' = y' − 1 = x − y − 1 = −z. So z = C·e^(−x) and y = x − 1 + C·e^(−x) with C = y(0) + 1. For C = 0 only the line remains; otherwise the distance to it shrinks towards 0.

**Stable or unstable?** An [[gleichgewicht|equilibrium]] is a constant solution, that is, a height with f = 0. For y·(2 − y)/2 these are y = 0 and y = 2. Between them f is positive, so solutions rise. Above 2, f is negative, so they fall. Below 0, f is negative too. So nearby solutions run towards 2 (**stable**) and away from 0 (**unstable**). The sign of f alone decides, with no solution formula.

**No crossings.** If f is smooth enough (continuously differentiable, as in all three examples), only one solution passes through each point. That is why the solution with y(0) = 0.5 never reaches the line y = 2; it only gets arbitrarily close.`
  },
  formula: {
    intro: {
      de: `Beim Euler-Verfahren ersetzt man die Kurve auf einem kurzen Stück durch ihre Tangente. Vom Punkt (xₙ | yₙ) geht man h nach rechts. Bei der Steigung f(xₙ, yₙ) ändert sich y dabei um h·f(xₙ, yₙ). Am neuen Punkt liest man die Steigung neu ab.`,
      zh: `欧拉法就是在很短的一段上用切线代替曲线。从点 (xₙ | yₙ) 向右走 h。斜率为 f(xₙ, yₙ)，所以 y 改变 h·f(xₙ, yₙ)。到了新点再重新读斜率。`,
      en: `Euler's method replaces the curve on a short stretch by its tangent. From the point (xₙ | yₙ) you go h to the right. With slope f(xₙ, yₙ), y changes by h·f(xₙ, yₙ). At the new point you read off the slope again.`
    },
    eq: 'xₙ₊₁ = xₙ + h    yₙ₊₁ = yₙ + h · f(xₙ, yₙ)',
    read: {
      de: 'Neuer y-Wert gleich alter y-Wert plus Schrittweite mal Steigung am alten Punkt.',
      zh: '新的 y 值等于旧的 y 值加上步长乘以旧点处的斜率。',
      en: 'New y-value equals old y-value plus step size times the slope at the old point.'
    },
    symbols: [
      ['h', { de: 'Schrittweite entlang der x-Achse', zh: '沿 x 轴的步长', en: 'step size along the x-axis' }],
      ['xₙ, yₙ', { de: 'Näherungspunkt nach n Schritten', zh: '走 n 步后的近似点', en: 'approximate point after n steps' }],
      ['f(x, y)', { de: 'Steigung, die die Differentialgleichung an der Stelle vorschreibt', zh: '微分方程在该点规定的斜率', en: 'slope prescribed by the differential equation at that point' }]
    ],
    example: {
      de: `y' = 0,5·y, y(0) = 1, h = 0,2: Der erste Schritt ergibt y₁ = 1 + 0,2·0,5·1 = **1,1**. Der zweite ergibt y₂ = 1,1 + 0,2·0,5·1,1 = **1,21**. Jeder Schritt multipliziert y mit 1,1. Nach 20 Schritten ist y₂₀ = 1,1²⁰ ≈ **6,727**. Mit h = 0,1 ist y₄₀ = 1,05⁴⁰ ≈ **7,040**. Exakt wäre e² ≈ 7,389.

**Warum ist der Fehler etwa proportional zu h?** Die Tangente verfehlt die gekrümmte Kurve in einem Schritt um ungefähr y''·h²/2. Halbes h heißt also rund ein Viertel des Fehlers je Schritt. Man braucht aber doppelt so viele Schritte. Ein Viertel mal zwei ergibt die Hälfte.`,
      zh: `y' = 0.5·y，y(0) = 1，h = 0.2：第一步 y₁ = 1 + 0.2 × 0.5 × 1 = **1.1**；第二步 y₂ = 1.1 + 0.2 × 0.5 × 1.1 = **1.21**。每一步都把 y 乘以 1.1。走 20 步后 y₂₀ = 1.1²⁰ ≈ **6.727**。取 h = 0.1，则 y₄₀ = 1.05⁴⁰ ≈ **7.040**。精确值是 e² ≈ 7.389。

**误差为什么大致与 h 成正比？** 走一步时，切线偏离弯曲曲线大约 y''·h²/2。所以 h 减半，每步误差约为四分之一。但步数要加倍。四分之一乘以二，就是一半。`,
      en: `y' = 0.5·y, y(0) = 1, h = 0.2: the first step gives y₁ = 1 + 0.2·0.5·1 = **1.1**. The second gives y₂ = 1.1 + 0.2·0.5·1.1 = **1.21**. Every step multiplies y by 1.1. After 20 steps y₂₀ = 1.1²⁰ ≈ **6.727**. With h = 0.1, y₄₀ = 1.05⁴⁰ ≈ **7.040**. The exact value is e² ≈ 7.389.

**Why is the error roughly proportional to h?** In one step the tangent misses the curved graph by about y''·h²/2. So half of h means about a quarter of the error per step. But you need twice as many steps. A quarter times two gives a half.`
    },
    deeper: {
      de: 'Allgemein liefert Euler für y\' = 0,5·y, y(0) = 1 nach n = 4/h Schritten den Wert (1 + 2/n)ⁿ. Für n → ∞ strebt er gegen e², die bekannte Grenzwertdarstellung der [[exponentialfunktion|Exponentialfunktion]]. Die Eindeutigkeit braucht wirklich eine Bedingung an f: y\' = 3·y^(2/3) mit y(0) = 0 hat sowohl die Lösung y = 0 als auch y = x³. Dort ist die Ableitung von f nach y bei y = 0 nicht beschränkt.',
      zh: '一般地，对 y\' = 0.5·y、y(0) = 1，欧拉法走 n = 4/h 步后得到 (1 + 2/n)ⁿ。当 n → ∞ 时它趋于 e²，这正是[[exponentialfunktion]]的一个著名极限表示。唯一性确实需要对 f 加条件：y\' = 3·y^(2/3)、y(0) = 0 既有解 y = 0，又有解 y = x³。在那里 f 对 y 的导数在 y = 0 附近无界。',
      en: 'In general, for y\' = 0.5·y, y(0) = 1, Euler gives (1 + 2/n)ⁿ after n = 4/h steps. As n → ∞ it tends to e², the well-known limit form of the [[exponentialfunktion|exponential function]]. Uniqueness really does need a condition on f: y\' = 3·y^(2/3) with y(0) = 0 has both the solution y = 0 and y = x³. There the derivative of f with respect to y is unbounded near y = 0.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Differentialgleichung hat genau eine Lösung.“', zh: '“一个微分方程恰好有一个解。”', en: '"A differential equation has exactly one solution."' },
      fix: { de: 'Sie hat eine ganze Schar von Lösungen. Erst zusammen mit dem Startwert y(0) wird daraus (bei glattem f) genau eine.', zh: '它有整整一族解。只有加上初值 y(0)，（在 f 光滑时）才确定唯一的一个。', en: 'It has a whole family of solutions. Only together with the initial value y(0) is there (for smooth f) exactly one.' }
    },
    {
      claim: { de: '„Der Strich an einem Punkt zeigt den Funktionswert.“', zh: '“某点的短线表示函数值。”', en: '"The bar at a point shows the value of the function."' },
      fix: { de: 'Die Lage des Punktes gibt x und y an. Die Neigung des Strichs zeigt nur die Steigung f(x, y), die eine Lösung dort hat.', zh: '点的位置给出 x 和 y。短线的倾斜只表示经过那里的解的斜率 f(x, y)。', en: 'The position of the point gives x and y. The tilt of the bar only shows the slope f(x, y) that a solution has there.' }
    },
    {
      claim: { de: '„Euler liegt auf der Lösungskurve, weil jeder Schritt dem Feld folgt.“', zh: '“欧拉法每一步都顺着方向场，所以点落在解曲线上。”', en: '"Euler\'s points lie on the solution curve because every step follows the field."' },
      fix: { de: 'Die Richtung stimmt nur am Anfang des Schritts. Danach ändert sich die Steigung, der Zug aber bleibt gerade. So gelangt man auf benachbarte Lösungen. Bei y\' = 0,5·y, y(0) = 1 landet er zu tief, weil die Kurve nach oben gekrümmt ist.', zh: '方向只在每一步开始时正确。之后斜率变了，这一段却仍是直的，于是就跑到了邻近的解上。对 y\' = 0.5·y、y(0) = 1，因为曲线向上弯，结果偏低。', en: 'The direction is right only at the start of a step. After that the slope changes, but the segment stays straight. So you drift onto neighbouring solutions. For y\' = 0.5·y, y(0) = 1 it ends up too low, because the curve bends upwards.' }
    }
  ],
  life: {
    de: `Viele Vorgänge werden durch eine Regel für die Änderung beschrieben. Beim radioaktiven Zerfall nimmt die Zahl der noch nicht zerfallenen Kerne proportional zu dieser Zahl ab (N' = −λ·N). Die Abkühlung eines Getränks lässt sich näherungsweise so modellieren, dass die Temperaturänderung proportional zum Unterschied zur Umgebung ist. Das logistische Modell beschreibt Wachstum mit begrenzten Mitteln, etwa einer Hefekultur, allerdings vereinfacht.

Lassen sich solche Gleichungen nicht mit einer Formel lösen, rechnet der Computer schrittweise, meist mit genaueren Verfahren als Euler, zum Beispiel Runge-Kutta. So entstehen auch Wettervorhersagen.

In der nächsten Lektion „Räuber und Beute: das Lotka-Volterra-Modell“ sind zwei solche Gleichungen miteinander gekoppelt.`,
    zh: `许多过程都可以用“变化的规则”来描述。放射性衰变中，尚未衰变的原子核数目按与该数目成正比的速率减少（N' = −λ·N）。一杯饮料的冷却可以近似地建模为：温度变化率与它和环境的温差成正比。逻辑斯谛模型描述资源有限时的增长，例如酵母培养物，不过这是简化的描述。

如果这类方程无法用公式求解，计算机就一步一步地算，通常用比欧拉法更精确的方法，例如龙格–库塔法。天气预报也是这样算出来的。

下一课“捕食者与猎物：洛特卡–沃尔泰拉模型”中，两个这样的方程耦合在一起。`,
    en: `Many processes are described by a rule for how something changes. In radioactive decay the number of nuclei not yet decayed decreases in proportion to that number (N' = −λ·N). The cooling of a drink can be modelled approximately: the rate of temperature change is proportional to the difference from the surroundings. The logistic model describes growth with limited resources, such as a yeast culture, though in a simplified way.

If such equations cannot be solved by a formula, a computer calculates step by step, usually with more accurate methods than Euler's, for example Runge–Kutta. Weather forecasts are produced this way too.

In the next lesson, "Predators and prey: the Lotka–Volterra model", two such equations are coupled.`
  },
  quiz: [
    {
      q: { de: 'Welche Gleichgewichte von y\' = y·(3 − y) sind stabil?', zh: 'y\' = y·(3 − y) 的哪些平衡解是稳定的？', en: 'Which equilibria of y\' = y·(3 − y) are stable?' },
      options: [
        { de: 'Nur y = 3', zh: '只有 y = 3', en: 'Only y = 3' },
        { de: 'Nur y = 0', zh: '只有 y = 0', en: 'Only y = 0' },
        { de: 'Beide', zh: '两个都是', en: 'Both' },
        { de: 'Keines', zh: '一个也没有', en: 'Neither' }
      ],
      answer: 0,
      explain: { de: 'Zwischen 0 und 3 ist y\' > 0, über 3 ist y\' < 0: Die Lösungen laufen auf 3 zu und von 0 weg.', zh: '0 与 3 之间 y\' > 0，3 以上 y\' < 0：解趋向 3，远离 0。', en: 'Between 0 and 3, y\' > 0; above 3, y\' < 0: solutions run towards 3 and away from 0.' }
    },
    {
      q: { de: 'Ein Euler-Schritt für y\' = x − y von (0 | 1) mit h = 0,5 ergibt welchen Näherungswert für y(0,5)?', zh: '对 y\' = x − y 从 (0 | 1) 出发、h = 0.5 走一步欧拉法，y(0.5) 的近似值是多少？', en: 'One Euler step for y\' = x − y from (0 | 1) with h = 0.5 gives which approximation for y(0.5)?' },
      options: [
        { de: '0,5', zh: '0.5', en: '0.5' },
        { de: '1,5', zh: '1.5', en: '1.5' },
        { de: '0,75', zh: '0.75', en: '0.75' },
        { de: '−0,5', zh: '−0.5', en: '−0.5' }
      ],
      answer: 0,
      explain: { de: 'Die Steigung am Start ist 0 − 1 = −1. Also y ≈ 1 + 0,5·(−1) = 0,5.', zh: '起点斜率为 0 − 1 = −1，所以 y ≈ 1 + 0.5 × (−1) = 0.5。', en: 'The slope at the start is 0 − 1 = −1. So y ≈ 1 + 0.5·(−1) = 0.5.' }
    },
    {
      q: { de: 'Ein Euler-Ergebnis hat bei h = 0,02 den Fehler 0,08. Welcher Fehler ist bei h = 0,01 an derselben Stelle ungefähr zu erwarten (h schon sehr klein)?', zh: '欧拉法在 h = 0.02 时误差为 0.08。在同一位置取 h = 0.01，误差大约是多少（h 已经很小）？', en: 'An Euler result has error 0.08 at h = 0.02. What error should you roughly expect at the same point with h = 0.01 (h already very small)?' },
      options: [
        { de: '0,04', zh: '0.04', en: '0.04' },
        { de: '0,02', zh: '0.02', en: '0.02' },
        { de: '0,08', zh: '0.08', en: '0.08' },
        { de: '0,16', zh: '0.16', en: '0.16' }
      ],
      answer: 0,
      explain: { de: 'Verfahren erster Ordnung: Fehler proportional zu h, halbes h also halber Fehler.', zh: '一阶方法：误差与 h 成正比，h 减半，误差减半。', en: 'First-order method: the error is proportional to h, so half of h means half the error.' }
    }
  ],
  ledger: [
    { v: 1.896, calc: () => 2 / (1 + 3 * Math.exp(-4)), note: 'logistic y(4), y0 = 0.5' },
    { v: 2.012, calc: () => 2 / (1 - Math.exp(-4) / 3), note: 'logistic y(4), y0 = 3' },
    { v: 3, calc: () => 4 - 1, note: 'line y = x − 1 at x = 4' },
    { v: 7.389, calc: () => Math.exp(2), note: 'exact y(4)' },
    { v: 2.2, calc: () => 2 * Math.log(3), note: 'e^(x/2) = 3' },
    { v: 20, calc: () => 4 / 0.2, note: 'steps' },
    { v: 40, calc: () => 4 / 0.1, note: 'steps' },
    { v: 6.727, calc: () => Math.pow(1.1, 20), note: 'Euler h = 0.2' },
    { v: 7.040, calc: () => Math.pow(1.05, 40), note: 'Euler h = 0.1' },
    { v: 0.662, calc: () => Math.exp(2) - Math.pow(1.1, 20), note: 'error h = 0.2' },
    { v: 0.349, calc: () => Math.exp(2) - Math.pow(1.05, 40), note: 'error h = 0.1' },
    { v: 1.1, calc: () => 1 + 0.2 * 0.5, note: 'first step' },
    { v: 1.21, calc: () => 1.1 * 1.1, note: 'second step' },
    { v: 1.775, calc: () => { let y = 0.25; for (let i = 0; i < 8; i++) y += 0.5 * y * (2 - y) / 2; return y; }, note: 'Euler logistic y0 = 0.25, h = 0.5' },
    { v: 1.773, calc: () => 2 / (1 + 7 * Math.exp(-4)), note: 'exact logistic y(4), y0 = 0.25' },
    { v: 0.1, calc: () => { let y = 0.25; for (let i = 0; i < 4; i++) y += 0.5 * y * (2 - y) / 2; return +(2 / (1 + 7 * Math.exp(-2)) - y).toFixed(1); }, note: 'logistic gap at x = 2, h = 0.5' },
    { v: 0.5, calc: () => 1 + 0.5 * (0 - 1), note: 'quiz 2' },
    { v: 0.04, calc: () => 0.08 / 2, note: 'quiz 3' }
  ]
});
