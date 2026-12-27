/* A-D04 · Wissen: Rotationskörper / 旋转体 / Solids of revolution */
Lab.deep({
  id: 'A-D04',
  lead: {
    de: 'Dreht man die Fläche unter einer Kurve um die x-Achse, entsteht ein [[rotationskoerper]]. Sein [[volumen]] berechnet man, indem man ihn in dünne Kreisscheiben zerlegt und diese aufsummiert: **V = π · ∫ₐᵇ f(x)² dx**.',
    zh: '把曲线下方的面积绕 x 轴旋转，就得到一个[[rotationskoerper]]。要算它的[[volumen]]，可以把它切成薄圆片，再把它们加起来：**V = π · ∫ₐᵇ f(x)² dx**。',
    en: 'Turning the area under a curve around the x-axis makes a [[rotationskoerper]]. You find its [[volumen]] by cutting it into thin circular discs and adding them up: **V = π · ∫ₐᵇ f(x)² dx**.'
  },
  seen: {
    de: `Zuerst stand ein rechtwinkliges Dreieck auf der x-Achse: die Fläche unter f(x) = x/2 von 0 bis 4. Mit „Um die x-Achse drehen“ hat es einen [[kegel]] mit r = 2 und h = 4 überstrichen. Das Labor zeigt V = 16,76, das ist 16π/3.

Dann hast du den Kegel in n gleich dicke Scheiben geschnitten. Jede Scheibe hat die Dicke Δx = 4/n und als Radius den Funktionswert an ihrem linken Rand. Die erste Scheibe hat deshalb den Radius 0 und ist unsichtbar. Die Summe aller Scheiben wuchs mit n:

<table><tr><th>n</th><th>Δx</th><th>Summe V</th></tr><tr><td>4</td><td>1</td><td>11,00</td></tr><tr><td>8</td><td>0,5</td><td>13,74</td></tr><tr><td>16</td><td>0,25</td><td>15,22</td></tr><tr><td>32</td><td>0,125</td><td>15,98</td></tr></table>

Zum Schluss hast du zwei weitere Randkurven gedreht: f(x) = √x ergibt ein bauchiges Paraboloid mit V = 25,13, und f(x) = 2 ergibt einen [[zylinder]] mit V = 50,27. Alle drei Körper haben denselben größten Radius 2 und dieselbe Höhe 4. Trotzdem füllen sie den Zylinder verschieden aus: Der Kegel zu ⅓, das Paraboloid genau zur Hälfte.

Hast du beim Paraboloid die Scheiben eingeschaltet, stand bei 8 Scheiben V ≈ 21,99. Beim Zylinder trifft die Scheibensumme dagegen schon genau 50,27, weil sich der Radius nirgends ändert.`,
    zh: `一开始，x 轴上竖着一个直角三角形：f(x) = x/2 从 0 到 4 下方的面积。点“绕 x 轴旋转”后，它扫出了一个 r = 2、h = 4 的[[kegel]]。实验室显示 V = 16.76，也就是 16π/3。

然后你把圆锥切成 n 片同样厚的圆片。每片的厚度是 Δx = 4/n，半径取它左端的函数值。所以第一片的半径是 0，看不见。所有圆片的总和随 n 增大：

<table><tr><th>n</th><th>Δx</th><th>总和 V</th></tr><tr><td>4</td><td>1</td><td>11.00</td></tr><tr><td>8</td><td>0.5</td><td>13.74</td></tr><tr><td>16</td><td>0.25</td><td>15.22</td></tr><tr><td>32</td><td>0.125</td><td>15.98</td></tr></table>

最后你又旋转了另外两条边界曲线：f(x) = √x 得到一个鼓鼓的抛物面体，V = 25.13；f(x) = 2 得到一个[[zylinder]]，V = 50.27。三个立体的最大半径都是 2，高都是 4。可是它们占圆柱的比例不同：圆锥占 ⅓，抛物面体正好占一半。

如果你给抛物面体打开了圆片，8 片时显示 V ≈ 21.99。而圆柱的圆片总和本来就正好是 50.27，因为它的半径处处不变。`,
    en: `At first a right triangle stood on the x-axis: the area under f(x) = x/2 from 0 to 4. With "Turn around the x-axis" it swept out a [[kegel]] with r = 2 and h = 4. The lab shows V = 16.76, which is 16π/3.

Then you cut the cone into n discs of equal thickness. Each disc has the thickness Δx = 4/n, and its radius is the function value at its left end. So the first disc has radius 0 and cannot be seen. The sum of all discs grew with n:

<table><tr><th>n</th><th>Δx</th><th>sum V</th></tr><tr><td>4</td><td>1</td><td>11.00</td></tr><tr><td>8</td><td>0.5</td><td>13.74</td></tr><tr><td>16</td><td>0.25</td><td>15.22</td></tr><tr><td>32</td><td>0.125</td><td>15.98</td></tr></table>

Finally you turned two more edge curves: f(x) = √x gives a bulging paraboloid with V = 25.13, and f(x) = 2 gives a [[zylinder]] with V = 50.27. All three solids have the same largest radius 2 and the same height 4. Still they fill the cylinder differently: the cone ⅓ of it, the paraboloid exactly one half.

If you switched on the discs for the paraboloid, 8 discs showed V ≈ 21.99. For the cylinder the disc sum is already exactly 50.27, because the radius never changes.`
  },
  why: {
    de: `**Warum Kreisscheiben?** Beim Drehen läuft jeder Punkt der Randkurve auf einem Kreis um die Achse. Der Punkt über der Stelle x hat den Abstand f(x) von der Achse (hier ist f(x) ≥ 0). Schneidet man den Körper senkrecht zur Achse durch, sieht man also einen Kreis mit dem Flächeninhalt π · f(x)². Eine dünne Scheibe ist fast ein flacher Zylinder: Kreisfläche mal Dicke. Stell dir ein Brot in Scheiben vor: Alle Scheiben zusammen sind wieder das ganze Brot.

**Warum wird die Summe im [[grenzwert]] exakt?** Kegel und Paraboloid werden nach rechts immer dicker. Nimmt man als Radius den Wert am **linken** Rand, liegt jede Scheibe innen: Die Summe ist zu klein. Nimmt man den Wert am **rechten** Rand, ragt jede Scheibe über: Die Summe ist zu groß. Das wahre Volumen liegt dazwischen.

Wie weit liegen die beiden Summen auseinander? Jede äußere Scheibe ist genau so groß wie die nächste innere. Beim Abziehen bleiben nur die letzte äußere und die erste innere übrig: π · (f(4)² − f(0)²) · Δx. Beim Kegel mit n = 32 ist das π · 4 · 0,125 ≈ 1,57. Die innere Summe ist 15,98, die äußere also 17,55, und 16,76 liegt dazwischen. Wird n immer größer, geht Δx gegen 0 und damit auch der Abstand. Weil das wahre Volumen stets zwischen den beiden Summen liegt, nähern sich beide genau diesem Volumen. Ihr gemeinsamer Grenzwert heißt [[integral]] von π · f(x)². Steigt und fällt eine Kurve abwechselnd, nimmt man in jedem Streifen den kleinsten und den größten Wert von f(x)²; für stetiges f schließt sich die Lücke auch dann.`,
    zh: `**为什么是圆片？** 旋转时，边界曲线上的每个点都绕着轴画一个圆。x 处上方的点到轴的距离是 f(x)（这里 f(x) ≥ 0）。所以垂直于轴把立体切开，看到的是面积为 π · f(x)² 的圆。薄圆片几乎就是扁平的圆柱：圆面积乘以厚度。想象一个切片面包：所有切片合起来还是整个面包。

**为什么取[[grenzwert]]后和就精确了？** 圆锥和抛物面体越往右越粗。如果半径取**左端**的值，每个圆片都在立体内部：总和偏小。如果取**右端**的值，每个圆片都伸出立体外：总和偏大。真实体积就在两者之间。

这两个和相差多少？每个外圆片正好和下一个内圆片一样大。相减后只剩最后一个外圆片和第一个内圆片：π · (f(4)² − f(0)²) · Δx。对 n = 32 的圆锥，它是 π · 4 · 0.125 ≈ 1.57。内部和是 15.98，所以外部和是 17.55，而 16.76 在两者之间。n 越来越大时，Δx 趋于 0，差距也趋于 0。由于真实体积始终夹在两个和之间，两个和都趋于这个体积。它们共同的极限就是 π · f(x)² 的[[integral]]。如果曲线时升时降，就在每个小条上取 f(x)² 的最小值和最大值；只要 f 连续，差距同样会趋于零。`,
    en: `**Why circular discs?** While turning, every point of the edge curve moves on a circle around the axis. The point above the position x has the distance f(x) from the axis (here f(x) ≥ 0). So if you cut the solid at right angles to the axis, you see a circle with the area π · f(x)². A thin disc is almost a flat cylinder: circle area times thickness. Think of a sliced loaf: all slices together make the whole loaf again.

**Why does the sum become exact in the [[grenzwert]]?** The cone and the paraboloid get thicker to the right. If the radius is the value at the **left** end, every disc lies inside: the sum is too small. If it is the value at the **right** end, every disc sticks out: the sum is too big. The true volume lies in between.

How far apart are the two sums? Each outer disc is exactly as big as the next inner one. When you subtract, only the last outer and the first inner disc remain: π · (f(4)² − f(0)²) · Δx. For the cone with n = 32 this is π · 4 · 0.125 ≈ 1.57. The inner sum is 15.98, so the outer one is 17.55, and 16.76 lies in between. As n grows, Δx goes to 0, and so does the gap. Since the true volume always lies between the two sums, both approach exactly this volume. Their common limit is called the [[integral]] of π · f(x)². If a curve rises and falls in turn, take the smallest and the largest value of f(x)² in every strip; for continuous f the gap still closes.`
  },
  formula: {
    intro: {
      de: 'Aus der Summe der Scheiben π · f(xᵢ)² · Δx wird für Δx → 0 das Integral. Voraussetzung: f ist auf [a; b] stetig, und gedreht wird die Fläche zwischen Kurve und x-Achse.',
      zh: '当 Δx → 0 时，圆片的和 π · f(xᵢ)² · Δx 就变成积分。前提：f 在 [a; b] 上连续，旋转的是曲线与 x 轴之间的面积。',
      en: 'For Δx → 0 the sum of the discs π · f(xᵢ)² · Δx becomes the integral. Condition: f is continuous on [a; b], and the area between curve and x-axis is turned.'
    },
    eq: 'V = π · ∫ₐᵇ f(x)² dx',
    read: {
      de: 'V gleich Pi mal Integral von a bis b über f von x zum Quadrat, d x.',
      zh: 'V 等于 π 乘以 f(x) 的平方从 a 到 b 的积分。',
      en: 'V equals pi times the integral from a to b of f of x squared, d x.'
    },
    symbols: [
      ['V', { de: 'Volumen des Rotationskörpers (in Kubikeinheiten)', zh: '旋转体的体积（立方单位）', en: 'volume of the solid of revolution (in cubic units)' }],
      ['f(x)', { de: 'Randkurve; |f(x)| ist der Radius des Querschnittskreises an der Stelle x', zh: '边界曲线；|f(x)| 是 x 处截面圆的半径', en: 'edge curve; |f(x)| is the radius of the circular cross-section at x' }],
      ['a, b', { de: 'Anfang und Ende auf der x-Achse; im Experiment 0 und 4', zh: 'x 轴上的起点和终点；实验中是 0 和 4', en: 'start and end on the x-axis; in the experiment 0 and 4' }]
    ],
    example: {
      de: `**Kegel:** Erst quadrieren: (x/2)² = x²/4. Eine Stammfunktion ist x³/12. Also V = π · (4³/12 − 0) = 16π/3 ≈ 16,76.

**Paraboloid:** (√x)² = x, Stammfunktion x²/2. Also V = π · 4²/2 = 8π ≈ 25,13.

**Zylinder:** 2² = 4, Stammfunktion 4x. Also V = π · 4 · 4 = 16π ≈ 50,27.`,
      zh: `**圆锥：** 先平方：(x/2)² = x²/4。一个原函数是 x³/12。所以 V = π · (4³/12 − 0) = 16π/3 ≈ 16.76。

**抛物面体：** (√x)² = x，原函数 x²/2。所以 V = π · 4²/2 = 8π ≈ 25.13。

**圆柱：** 2² = 4，原函数 4x。所以 V = π · 4 · 4 = 16π ≈ 50.27。`,
      en: `**Cone:** square first: (x/2)² = x²/4. An antiderivative is x³/12. So V = π · (4³/12 − 0) = 16π/3 ≈ 16.76.

**Paraboloid:** (√x)² = x, antiderivative x²/2. So V = π · 4²/2 = 8π ≈ 25.13.

**Cylinder:** 2² = 4, antiderivative 4x. So V = π · 4 · 4 = 16π ≈ 50.27.`
    },
    deeper: {
      de: `**Woher kommt das Drittel bei jedem Kegel?** Ein Kegel mit Radius r und Höhe h entsteht aus f(x) = (r/h) · x. Dann ist V = π · r²/h² · ∫₀ʰ x² dx = π · r²/h² · h³/3 = ⅓ · π · r² · h.

Für das Paraboloid nimmt man f(x) = r · √(x/h): V = π · r²/h · ∫₀ʰ x dx = ½ · π · r² · h. Die Anteile ⅓ und ½ gelten also für alle r und h.`,
      zh: `**为什么任何圆锥都有三分之一？** 半径 r、高 h 的圆锥由 f(x) = (r/h) · x 旋转而成。于是 V = π · r²/h² · ∫₀ʰ x² dx = π · r²/h² · h³/3 = ⅓ · π · r² · h。

抛物面体取 f(x) = r · √(x/h)：V = π · r²/h · ∫₀ʰ x dx = ½ · π · r² · h。所以 ⅓ 和 ½ 对任何 r 和 h 都成立。`,
      en: `**Where does the third come from for every cone?** A cone with radius r and height h is made from f(x) = (r/h) · x. Then V = π · r²/h² · ∫₀ʰ x² dx = π · r²/h² · h³/3 = ⅓ · π · r² · h.

For the paraboloid take f(x) = r · √(x/h): V = π · r²/h · ∫₀ʰ x dx = ½ · π · r² · h. So the fractions ⅓ and ½ hold for all r and h.`
    }
  },
  mistakes: [
    {
      claim: { de: '„V = π · ∫ f(x) dx.“', zh: '“V = π · ∫ f(x) dx。”', en: '"V = π · ∫ f(x) dx."' },
      fix: {
        de: 'Das Quadrat fehlt. Der Querschnitt ist ein Kreis, und seine Fläche ist π · f(x)². Beim Kegel käme sonst π · 4 ≈ 12,57 heraus statt 16,76.',
        zh: '漏掉了平方。截面是圆，面积是 π · f(x)²。否则圆锥会算成 π · 4 ≈ 12.57，而不是 16.76。',
        en: 'The square is missing. The cross-section is a circle, and its area is π · f(x)². For the cone you would get π · 4 ≈ 12.57 instead of 16.76.'
      }
    },
    {
      claim: { de: '„Erst integrieren, dann quadrieren – das ist dasselbe.“', zh: '“先积分再平方，结果一样。”', en: '"Integrate first, then square – it is the same."' },
      fix: {
        de: '(∫ f dx)² ist etwas anderes als ∫ f² dx. Beim Kegel ist ∫₀⁴ x/2 dx = 4, und π · 4² = 16π wäre das Volumen des ganzen Zylinders. Richtig: zuerst f(x) quadrieren, dann integrieren.',
        zh: '(∫ f dx)² 和 ∫ f² dx 不是一回事。对圆锥，∫₀⁴ x/2 dx = 4，而 π · 4² = 16π 是整个圆柱的体积。正确做法：先把 f(x) 平方，再积分。',
        en: '(∫ f dx)² is not the same as ∫ f² dx. For the cone ∫₀⁴ x/2 dx = 4, and π · 4² = 16π would be the volume of the whole cylinder. Correct: square f(x) first, then integrate.'
      }
    },
    {
      claim: { de: '„Das Dreieck ist halb so groß wie das Rechteck, also ist der Kegel halb so groß wie der Zylinder.“', zh: '“三角形是长方形的一半，所以圆锥是圆柱的一半。”', en: '"The triangle is half the rectangle, so the cone is half the cylinder."' },
      fix: {
        de: 'Flächen und Volumen verhalten sich beim Drehen nicht gleich. Ein Flächenstück weit von der Achse läuft auf einem großen Kreis und zählt mehr. Beim Dreieck liegt viel Fläche nah an der Achse: Es hat die halbe Rechteckfläche, der Kegel aber nur ⅓ des Zylinders. Ebenso hat die Fläche unter √x ⅔ der Rechteckfläche, das Paraboloid aber nur ½.',
        zh: '旋转时，面积之比和体积之比并不相同。离轴远的那部分面积走的圆更大，贡献也更多。三角形有很多面积靠近轴：它的面积是长方形的一半，圆锥却只有圆柱的 ⅓。同样，√x 下方的面积是长方形的 ⅔，抛物面体却只是圆柱的 ½。',
        en: 'Areas and volumes do not behave alike when turned. A piece of area far from the axis moves on a big circle and counts more. In the triangle much of the area is near the axis: it has half the rectangle\'s area, but the cone has only ⅓ of the cylinder. Likewise the area under √x has ⅔ of the rectangle, but the paraboloid only ½.'
      }
    },
    {
      claim: { de: '„Mit mehr Scheiben wird der Körper größer.“', zh: '“圆片越多，立体就越大。”', en: '"With more discs the solid gets bigger."' },
      fix: {
        de: 'Der Körper bleibt derselbe: Sein Volumen ist beim Kegel immer 16π/3. Größer wird nur die Näherung, weil dünnere Scheiben die Lücken zwischen den Stufen und dem glatten Mantel besser füllen. Die Summe nähert sich dem wahren Wert von unten und überschreitet ihn hier nie. Das gilt, weil die Randkurve steigt. Bei einer fallenden Kurve (mit f(x) ≥ 0) wären die Scheiben mit dem linken Rand zu groß, und die Summe würde sich von oben nähern. Bei einer Kurve, die erst steigt und dann fällt, kann man ohne Rechnung nicht sagen, ob die Näherung zu groß oder zu klein ist.',
        zh: '立体本身没有变：圆锥的体积始终是 16π/3。变大的只是近似值，因为更薄的圆片能更好地填满台阶与光滑侧面之间的空隙。总和从下方趋近真实值，在这里永远不会超过它。这是因为边界曲线是递增的。如果曲线递减（且 f(x) ≥ 0），用左端取半径的圆片就会偏大，总和从上方趋近。如果曲线先增后减，不经计算就无法判断近似值偏大还是偏小。',
        en: 'The solid stays the same: the volume of the cone is always 16π/3. Only the approximation grows, because thinner discs fill the gaps between the steps and the smooth surface better. The sum approaches the true value from below and here never passes it. This holds because the edge curve rises. For a falling curve (with f(x) ≥ 0) the left-end discs would be too big, and the sum would approach from above. For a curve that first rises and then falls, you cannot tell without calculating whether the approximation is too big or too small.'
      }
    }
  ],
  life: {
    de: `Auf der Drehbank und der Töpferscheibe entstehen Werkstücke, die (im Idealfall) rotationssymmetrisch sind: Achsen, Bolzen, Schalen, Vasen. Kennt man die Randkurve als Funktion, liefert dieselbe Formel das Volumen und damit zusammen mit der Dichte die Masse eines massiven Teils. CAD-Programme erzeugen solche Körper ebenfalls, indem sie eine Fläche um eine Achse drehen.

In der nächsten Lektion „Der Wassertank: Hauptsatz der Integralrechnung“ siehst du, warum man beim Integrieren keine Streifen mehr zu zählen braucht.`,
    zh: `车床和陶轮做出的工件（在理想情况下）是旋转对称的：轴、销钉、碗、花瓶。只要知道边界曲线的函数，同一个公式就能给出体积；对实心零件，再乘以密度就得到质量。CAD 软件也是让一个面绕轴旋转来生成这类立体。

下一课《水箱：微积分基本定理》会让你看到，为什么积分时不必再去数长条。`,
    en: `A lathe and a potter's wheel make pieces that are (ideally) rotationally symmetric: shafts, pins, bowls, vases. If you know the edge curve as a function, the same formula gives the volume and, for a solid part, together with the density its mass. CAD programs also create such solids by turning an area around an axis.

In the next lesson, "The water tank: the fundamental theorem of calculus", you see why you no longer need to count strips when you integrate.`
  },
  quiz: [
    {
      q: { de: 'Die Fläche unter f(x) = 3 von x = 0 bis x = 2 wird um die x-Achse gedreht. Welches Volumen entsteht?', zh: '把 f(x) = 3 从 x = 0 到 x = 2 下方的面积绕 x 轴旋转。所得体积是多少？', en: 'The area under f(x) = 3 from x = 0 to x = 2 is turned around the x-axis. What volume results?' },
      options: [
        { de: '18π', zh: '18π', en: '18π' },
        { de: '6π', zh: '6π', en: '6π' },
        { de: '12π', zh: '12π', en: '12π' },
        { de: '36π', zh: '36π', en: '36π' }
      ],
      answer: 0,
      explain: { de: 'Ein Zylinder mit r = 3 und h = 2: V = π · 3² · 2 = 18π. Bei 6π wurde das Quadrieren vergessen.', zh: '这是 r = 3、h = 2 的圆柱：V = π · 3² · 2 = 18π。得到 6π 是忘了平方。', en: 'A cylinder with r = 3 and h = 2: V = π · 3² · 2 = 18π. 6π comes from forgetting to square.' }
    },
    {
      q: { de: 'Die Fläche unter f(x) = x von 0 bis 3 wird um die x-Achse gedreht. Wie groß ist V?', zh: '把 f(x) = x 从 0 到 3 下方的面积绕 x 轴旋转。V 是多少？', en: 'The area under f(x) = x from 0 to 3 is turned around the x-axis. How big is V?' },
      options: [
        { de: '9π', zh: '9π', en: '9π' },
        { de: '4,5π', zh: '4.5π', en: '4.5π' },
        { de: '27π', zh: '27π', en: '27π' }
      ],
      answer: 0,
      explain: { de: 'V = π · ∫₀³ x² dx = π · 3³/3 = 9π. Es ist ein Kegel mit r = 3 und h = 3, also ⅓ des Zylinders mit 27π.', zh: 'V = π · ∫₀³ x² dx = π · 3³/3 = 9π。这是 r = 3、h = 3 的圆锥，即体积 27π 的圆柱的 ⅓。', en: 'V = π · ∫₀³ x² dx = π · 3³/3 = 9π. It is a cone with r = 3 and h = 3, so ⅓ of the cylinder with 27π.' }
    },
    {
      q: { de: 'f(x) wird überall verdoppelt, die Grenzen a < b bleiben, und f ist nicht überall 0. Was passiert mit dem Volumen des Rotationskörpers?', zh: '把 f(x) 处处加倍，积分限 a < b 不变，且 f 不恒为 0。旋转体的体积会怎样？', en: 'f(x) is doubled everywhere, the limits a < b stay, and f is not 0 everywhere. What happens to the volume of the solid?' },
      options: [
        { de: 'Es wird viermal so groß.', zh: '变成原来的四倍。', en: 'It becomes four times as big.' },
        { de: 'Es wird doppelt so groß.', zh: '变成原来的两倍。', en: 'It doubles.' },
        { de: 'Es wird achtmal so groß.', zh: '变成原来的八倍。', en: 'It becomes eight times as big.' }
      ],
      answer: 0,
      explain: { de: '(2 · f)² = 4 · f². Jede Scheibe hat den doppelten Radius und damit die vierfache Kreisfläche, die Dicke bleibt gleich. Achtmal so groß wäre es nur, wenn auch die Höhe verdoppelt würde.', zh: '(2 · f)² = 4 · f²。每个圆片半径加倍，圆面积变成原来的四倍，厚度不变。只有高度也加倍时才会变成八倍。', en: '(2 · f)² = 4 · f². Every disc has twice the radius and so four times the circle area, while the thickness stays. It would be eight times only if the height doubled too.' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 4 * 4, note: '16 pi (/3) coefficient; also n=16' },
    { v: 32, calc: () => 2 ** 5, note: 'n = 32' },
    { v: 36, calc: () => 3 ** 2 * 4, note: 'quiz 1 wrong option (times pi)' },
    { v: 16.76, calc: () => 16 * Math.PI / 3, note: 'cone exact' },
    { v: 11.00, calc: () => [0, 1, 2, 3].reduce((s, i) => s + Math.PI * (i / 2) ** 2, 0), note: 'cone disc sum n=4' },
    { v: 13.74, calc: () => { let s = 0; for (let i = 0; i < 8; i++) s += Math.PI * (i / 4) ** 2 * 0.5; return s; }, note: 'cone n=8' },
    { v: 15.22, calc: () => { let s = 0; for (let i = 0; i < 16; i++) s += Math.PI * (i / 8) ** 2 * 0.25; return s; }, note: 'cone n=16' },
    { v: 15.98, calc: () => { let s = 0; for (let i = 0; i < 32; i++) s += Math.PI * (i / 16) ** 2 * 0.125; return s; }, note: 'cone n=32' },
    { v: 0.5, calc: () => 4 / 8, note: 'dx n=8' },
    { v: 0.25, calc: () => 4 / 16, note: 'dx n=16' },
    { v: 0.125, calc: () => 4 / 32, note: 'dx n=32' },
    { v: 25.13, calc: () => 8 * Math.PI, note: 'paraboloid' },
    { v: 50.27, calc: () => 16 * Math.PI, note: 'cylinder' },
    { v: 21.99, calc: () => { let s = 0; for (let i = 0; i < 8; i++) s += Math.PI * Math.sqrt(i * 0.5) ** 2 * 0.5; return s; }, note: 'paraboloid disc sum n=8' },
    { v: 1.57, calc: () => Math.PI * 4 * 0.125, note: 'upper minus lower, n=32' },
    { v: 17.55, calc: () => { let s = 0; for (let i = 1; i <= 32; i++) s += Math.PI * (i / 16) ** 2 * 0.125; return s; }, note: 'outer sum n=32' },
    { v: 12.57, calc: () => Math.PI * 4, note: 'wrong: no square' },
    { v: 4, calc: () => 4 * 4 / 4, note: 'area of triangle' },
    { v: 18, calc: () => 3 * 3 * 2, note: 'quiz 1 (times pi)' },
    { v: 9, calc: () => 27 / 3, note: 'quiz 2 (times pi)' },
    { v: 4.5, calc: () => 9 / 2, note: 'quiz 2 wrong option' },
    { v: 27, calc: () => 3 ** 3, note: 'cylinder quiz 2 (times pi)' }
  ]
});
