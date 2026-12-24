/* A-D07 · Wissen: Partielle Ableitungen und Tangentialebene / 偏导数与切平面 / Partial derivatives and the tangent plane */
Lab.deep({
  id: 'A-D07',
  lead: {
    de: 'Eine Fläche z = f(x, y) ist in verschiedenen Richtungen verschieden steil. Die [[partielle_ableitung|partiellen Ableitungen]] ∂f/∂x und ∂f/∂y messen die [[steigung]] parallel zur x-Achse und parallel zur y-Achse. Aus diesen beiden Zahlen und der Höhe im betrachteten Punkt baut man bei einer glatten Fläche die [[tangentialebene]].',
    zh: '曲面 z = f(x, y) 在不同方向上陡峭程度不同。[[partielle_ableitung]] ∂f/∂x 和 ∂f/∂y 分别测量沿 x 轴方向和 y 轴方向的[[steigung]]。对光滑曲面，用这两个数和该点的高度就能构造出[[tangentialebene]]。',
    en: 'A surface z = f(x, y) is not equally steep in every direction. The [[partielle_ableitung|partial derivatives]] ∂f/∂x and ∂f/∂y measure the [[steigung]] parallel to the x-axis and parallel to the y-axis. For a smooth surface these two numbers, together with the height at the point, give the [[tangentialebene]].'
  },
  seen: {
    de: `Du hast mit der Schüssel z = (x² + y²) / 2 und dem Punkt P über (1 | 0,5) begonnen. Die rote Ebene hält y fest, die blaue hält x fest. Jede schneidet aus der Fläche eine Kurve heraus, und die Skizze zeigt beide Kurven mit ihrer [[tangente]] in P: rot mit der Steigung 1, blau mit der Steigung 0,5.

Dann hast du P verschoben und den Punkt gesucht, in dem ∂f/∂x = 2 und ∂f/∂y = −1 ist. Es ist (2 | −1), dort hat die Fläche die Höhe 2,5. Auf der Schüssel stimmen die partiellen Ableitungen mit den Koordinaten überein: ∂f/∂x = x und ∂f/∂y = y.

Auf der Sattelfläche z = (x² − y²) / 2 hast du ∂f/∂y im Punkt (1 | 1) vorhergesagt und dann geprüft: ∂f/∂x = 1, aber ∂f/∂y = −1.

Zurück auf der Schüssel hast du die Tangentialebene eingeschaltet. Das Labor rundet auf zwei Stellen und zeigt z = 0,63 + 1 · (x − 1) + 0,5 · (y − 0,5). Der genaue Wert der Höhe ist 0,625. Zum Schluss hast du P in den tiefsten Punkt (0 | 0) geschoben: Beide Ableitungen sind 0, und die Ebene liegt waagerecht: z = 0.

<table><tr><th>Fläche</th><th>(x₀ | y₀)</th><th>f</th><th>∂f/∂x</th><th>∂f/∂y</th></tr><tr><td>Schüssel</td><td>(1 | 0,5)</td><td>0,625</td><td>1</td><td>0,5</td></tr><tr><td>Schüssel</td><td>(2 | −1)</td><td>2,5</td><td>2</td><td>−1</td></tr><tr><td>Sattel</td><td>(1 | 1)</td><td>0</td><td>1</td><td>−1</td></tr><tr><td>Schüssel</td><td>(0 | 0)</td><td>0</td><td>0</td><td>0</td></tr></table>`,
    zh: `你从碗面 z = (x² + y²) / 2 和位于 (1 | 0.5) 上方的点 P 开始。红色平面固定 y，蓝色平面固定 x。每个平面都从曲面上切出一条曲线，示意图画出了这两条曲线以及它们在 P 点的[[tangente]]：红色的斜率是 1，蓝色的斜率是 0.5。

接着你移动 P，寻找 ∂f/∂x = 2 且 ∂f/∂y = −1 的点。它是 (2 | −1)，曲面在那里的高度是 2.5。在碗面上，偏导数正好等于坐标：∂f/∂x = x，∂f/∂y = y。

在马鞍面 z = (x² − y²) / 2 上，你先预测点 (1 | 1) 处的 ∂f/∂y，再进行检验：∂f/∂x = 1，而 ∂f/∂y = −1。

回到碗面后，你打开了切平面。实验室保留两位小数，显示 z = 0.63 + 1 · (x − 1) + 0.5 · (y − 0.5)。高度的精确值是 0.625。最后你把 P 移到最低点 (0 | 0)：两个偏导数都是 0，平面是水平的：z = 0。

<table><tr><th>曲面</th><th>(x₀ | y₀)</th><th>f</th><th>∂f/∂x</th><th>∂f/∂y</th></tr><tr><td>碗面</td><td>(1 | 0.5)</td><td>0.625</td><td>1</td><td>0.5</td></tr><tr><td>碗面</td><td>(2 | −1)</td><td>2.5</td><td>2</td><td>−1</td></tr><tr><td>马鞍面</td><td>(1 | 1)</td><td>0</td><td>1</td><td>−1</td></tr><tr><td>碗面</td><td>(0 | 0)</td><td>0</td><td>0</td><td>0</td></tr></table>`,
    en: `You started with the bowl z = (x² + y²) / 2 and the point P above (1 | 0.5). The red plane keeps y fixed, the blue one keeps x fixed. Each cuts a curve out of the surface, and the sketch shows both curves with their [[tangente]] at P: red with slope 1, blue with slope 0.5.

Then you moved P and looked for the point where ∂f/∂x = 2 and ∂f/∂y = −1. It is (2 | −1), where the surface has height 2.5. On the bowl the partial derivatives equal the coordinates: ∂f/∂x = x and ∂f/∂y = y.

On the saddle surface z = (x² − y²) / 2 you predicted ∂f/∂y at (1 | 1) and then checked it: ∂f/∂x = 1, but ∂f/∂y = −1.

Back on the bowl you switched on the tangent plane. The lab rounds to two decimals and shows z = 0.63 + 1 · (x − 1) + 0.5 · (y − 0.5). The exact value of the height is 0.625. Finally you moved P to the lowest point (0 | 0): both derivatives are 0 and the plane is horizontal: z = 0.

<table><tr><th>surface</th><th>(x₀ | y₀)</th><th>f</th><th>∂f/∂x</th><th>∂f/∂y</th></tr><tr><td>bowl</td><td>(1 | 0.5)</td><td>0.625</td><td>1</td><td>0.5</td></tr><tr><td>bowl</td><td>(2 | −1)</td><td>2.5</td><td>2</td><td>−1</td></tr><tr><td>saddle</td><td>(1 | 1)</td><td>0</td><td>1</td><td>−1</td></tr><tr><td>bowl</td><td>(0 | 0)</td><td>0</td><td>0</td><td>0</td></tr></table>`
  },
  why: {
    de: `**Aus zwei Variablen wird eine.** Hält man y = y₀ fest, bleibt die Funktion g(x) = f(x, y₀) übrig. Das ist eine gewöhnliche Funktion mit einer Variablen, ihr Graph ist die rote Schnittkurve. Ihre [[ableitung]] bei x₀ ist ∂f/∂x. Deshalb gelten alle Ableitungsregeln, die du schon kennst: Bei ∂f/∂x behandelst du y wie eine Zahl, bei ∂f/∂y behandelst du x wie eine Zahl. Für f = x² · y + 3y ergibt das ∂f/∂x = 2x · y und ∂f/∂y = x² + 3. Als Grenzwert geschrieben:

∂f/∂x = lim (h → 0) von [f(x₀ + h, y₀) − f(x₀, y₀)] / h

Nur das erste Argument ändert sich. Für die Schüssel kann man das nachrechnen: Der Term mit y₀² hebt sich weg, und es bleibt [(x₀ + h)² − x₀²] / (2h) = x₀ + h/2. Für h → 0 wird daraus x₀. Das ist der Beweis für ∂f/∂x = x. Für ∂f/∂y vertauscht man die Rollen.

**Warum gerade diese Ebene?** Jede nicht senkrechte Ebene lässt sich so schreiben: z = c + m · (x − x₀) + n · (y − y₀). Setzt man x = x₀ und y = y₀ ein, bleibt z = c. Soll die Ebene durch P gehen, muss also c = f(x₀, y₀) sein. Hält man in der Ebene y = y₀ fest, erhält man eine Gerade mit der Steigung m. Sie ist die Tangente der roten Kurve genau dann, wenn m = ∂f/∂x. Ebenso folgt n = ∂f/∂y. Es gibt also nur **eine** Ebene, die beide Tangenten enthält.

**Wie gut schmiegt sie sich an?** Bei der Schüssel kann man den Abstand in z-Richtung ausrechnen. Mit Δx = x − x₀ und Δy = y − y₀ gilt:

f(x, y) − z(Ebene) = (Δx² + Δy²) / 2

Dieser Unterschied ist nie negativ, darum liegt die Ebene unter der Schüssel und berührt sie nur in P. Halbiert man Δx und Δy, sinkt der Fehler auf ein Viertel. Er wird also viel schneller klein als der Abstand zu P. Stell dir die Erde vor: Für einen Sportplatz darfst du sie als eben behandeln, für einen ganzen Kontinent nicht.`,
    zh: `**两个变量变成一个。** 固定 y = y₀，剩下的是函数 g(x) = f(x, y₀)。这是一个普通的一元函数，它的图像就是红色截线。它在 x₀ 处的[[ableitung]]就是 ∂f/∂x。所以你学过的求导法则全部适用：求 ∂f/∂x 时把 y 当作一个数，求 ∂f/∂y 时把 x 当作一个数。对 f = x² · y + 3y，得到 ∂f/∂x = 2x · y，∂f/∂y = x² + 3。写成极限：

∂f/∂x = lim (h → 0) [f(x₀ + h, y₀) − f(x₀, y₀)] / h

只有第一个自变量在变化。对碗面可以直接验算：含 y₀² 的项相互抵消，剩下 [(x₀ + h)² − x₀²] / (2h) = x₀ + h/2。当 h → 0 时它趋于 x₀。这就证明了 ∂f/∂x = x。求 ∂f/∂y 时交换两者的角色即可。

**为什么偏偏是这个平面？** 任何非竖直平面都可以写成：z = c + m · (x − x₀) + n · (y − y₀)。代入 x = x₀ 和 y = y₀，得 z = c。要让平面经过 P，就必须有 c = f(x₀, y₀)。在平面上固定 y = y₀，得到一条斜率为 m 的直线。当且仅当 m = ∂f/∂x 时，它是红色曲线的切线。同理得 n = ∂f/∂y。所以只有**一个**平面同时包含两条切线。

**它贴得有多紧？** 对碗面可以算出 z 方向上的差距。记 Δx = x − x₀，Δy = y − y₀，则：

f(x, y) − z（平面） = (Δx² + Δy²) / 2

这个差永远不为负，所以平面在碗面下方，只在 P 点接触它。把 Δx 和 Δy 都减半，误差降为四分之一。可见误差比到 P 的距离缩小得快得多。想一想地球：对一个运动场，可以把地面当作平面；对整个大陆就不行了。`,
    en: `**Two variables become one.** If you keep y = y₀ fixed, what is left is the function g(x) = f(x, y₀). This is an ordinary function of one variable, and its graph is the red cut curve. Its [[ableitung]] at x₀ is ∂f/∂x. So all the differentiation rules you already know apply: for ∂f/∂x you treat y like a number, for ∂f/∂y you treat x like a number. For f = x² · y + 3y this gives ∂f/∂x = 2x · y and ∂f/∂y = x² + 3. Written as a limit:

∂f/∂x = lim (h → 0) of [f(x₀ + h, y₀) − f(x₀, y₀)] / h

Only the first argument changes. For the bowl you can check this: the term with y₀² cancels, leaving [(x₀ + h)² − x₀²] / (2h) = x₀ + h/2. As h → 0 this becomes x₀. That proves ∂f/∂x = x. For ∂f/∂y the roles are swapped.

**Why exactly this plane?** Every non-vertical plane can be written as z = c + m · (x − x₀) + n · (y − y₀). Putting in x = x₀ and y = y₀ leaves z = c. For the plane to pass through P, we need c = f(x₀, y₀). Keeping y = y₀ fixed in the plane gives a straight line with slope m. It is the tangent of the red curve exactly when m = ∂f/∂x. In the same way n = ∂f/∂y. So there is only **one** plane containing both tangents.

**How closely does it fit?** For the bowl you can work out the gap in the z-direction. With Δx = x − x₀ and Δy = y − y₀:

f(x, y) − z(plane) = (Δx² + Δy²) / 2

This difference is never negative, so the plane lies below the bowl and touches it only at P. Halve Δx and Δy and the error drops to a quarter. So it shrinks much faster than the distance to P. Think of the Earth: for a sports field you may treat the ground as flat, for a whole continent you may not.`
  },
  formula: {
    intro: {
      de: 'Die Tangentialebene beginnt bei der Höhe in P und addiert zwei Höhenänderungen: Steigung mal Weg in x-Richtung und Steigung mal Weg in y-Richtung.',
      zh: '切平面从 P 点的高度出发，加上两个高度变化：x 方向的斜率乘以路程，以及 y 方向的斜率乘以路程。',
      en: 'The tangent plane starts at the height at P and adds two changes in height: slope times distance in the x-direction and slope times distance in the y-direction.'
    },
    eq: 'z = f(x₀, y₀) + ∂f/∂x · (x − x₀) + ∂f/∂y · (y − y₀)',
    read: {
      de: 'z gleich f an der Stelle x null, y null, plus df nach dx mal x minus x null, plus df nach dy mal y minus y null. Beide Ableitungen werden im Punkt (x₀ | y₀) ausgerechnet.',
      zh: 'z 等于 f 在 x₀、y₀ 处的值，加上 f 对 x 的偏导数乘以 x 减 x₀，再加上 f 对 y 的偏导数乘以 y 减 y₀。两个偏导数都在点 (x₀ | y₀) 处计算。',
      en: 'z equals f at x nought, y nought, plus partial f by x times x minus x nought, plus partial f by y times y minus y nought. Both derivatives are evaluated at (x₀ | y₀).'
    },
    symbols: [
      ['(x₀ | y₀)', { de: 'Stelle des Berührpunkts P (reine Zahlen, ohne Einheit)', zh: '切点 P 的位置（纯数，无单位）', en: 'position of the point of contact P (pure numbers, no unit)' }],
      ['f(x₀, y₀)', { de: 'Höhe der Fläche in P', zh: '曲面在 P 点的高度', en: 'height of the surface at P' }],
      ['∂f/∂x, ∂f/∂y', { de: 'Steigungen in x- und in y-Richtung in P', zh: 'P 点沿 x 方向和 y 方向的斜率', en: 'slopes at P in the x- and y-direction' }]
    ],
    example: {
      de: `Für die Schüssel in P über (2 | −1): f = (4 + 1) / 2 = 2,5, ∂f/∂x = 2, ∂f/∂y = −1.

z = 2,5 + 2 · (x − 2) − 1 · (y + 1) = **2x − y − 2,5**

Probe: x = 2 und y = −1 ergeben 4 + 1 − 2,5 = 2,5, also die Höhe von P.

Näherung bei P über (1 | 0,5): Gehe um 0,1 in x-Richtung und um 0,1 in y-Richtung. Die Ebene liefert 0,625 + 1 · 0,1 + 0,5 · 0,1 = 0,775. Die Schüssel hat dort die Höhe (1,1² + 0,6²) / 2 = 0,785. Der Fehler ist nur 0,01.`,
      zh: `碗面上位于 (2 | −1) 的点 P：f = (4 + 1) / 2 = 2.5，∂f/∂x = 2，∂f/∂y = −1。

z = 2.5 + 2 · (x − 2) − 1 · (y + 1) = **2x − y − 2.5**

检验：代入 x = 2、y = −1 得 4 + 1 − 2.5 = 2.5，正是 P 的高度。

在 (1 | 0.5) 处的点 P 附近作近似：沿 x 方向走 0.1，沿 y 方向走 0.1。平面给出 0.625 + 1 · 0.1 + 0.5 · 0.1 = 0.775。碗面在那里的高度是 (1.1² + 0.6²) / 2 = 0.785。误差只有 0.01。`,
      en: `For the bowl at P above (2 | −1): f = (4 + 1) / 2 = 2.5, ∂f/∂x = 2, ∂f/∂y = −1.

z = 2.5 + 2 · (x − 2) − 1 · (y + 1) = **2x − y − 2.5**

Check: x = 2 and y = −1 give 4 + 1 − 2.5 = 2.5, the height of P.

Approximation near P above (1 | 0.5): go 0.1 in the x-direction and 0.1 in the y-direction. The plane gives 0.625 + 1 · 0.1 + 0.5 · 0.1 = 0.775. The bowl has height (1.1² + 0.6²) / 2 = 0.785 there. The error is only 0.01.`
    },
    deeper: {
      de: 'Die beiden partiellen Ableitungen prüfen nur zwei Richtungen. Beispiel: f = 0 auf beiden Achsen (also wenn x · y = 0) und sonst f = 1. Im Ursprung sind ∂f/∂x und ∂f/∂y gleich 0, trotzdem springt die Funktion dort, und die Ebene z = 0 nähert sie nicht an. Sind die partiellen Ableitungen in der Umgebung vorhanden und stetig, kann das nicht passieren: Dann nähert die Tangentialebene die Fläche in jeder Richtung gut an.',
      zh: '两个偏导数只检验了两个方向。例如：在两条坐标轴上（即 x · y = 0 时）令 f = 0，其他地方 f = 1。在原点 ∂f/∂x 和 ∂f/∂y 都等于 0，但函数在那里有跳跃，平面 z = 0 并不能近似它。如果偏导数在附近存在且连续，这种情况就不会发生：此时切平面在每个方向上都很好地近似曲面。',
      en: 'The two partial derivatives only test two directions. Example: let f = 0 on both axes (that is, when x · y = 0) and f = 1 elsewhere. At the origin ∂f/∂x and ∂f/∂y are 0, yet the function jumps there and the plane z = 0 does not approximate it. If the partial derivatives exist and are continuous nearby, this cannot happen: then the tangent plane approximates the surface well in every direction.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei f = x² · y + 3y ist die Ableitung nach x gleich 2x · y + 3.“', zh: '“f = x² · y + 3y 对 x 的导数是 2x · y + 3。”', en: '"For f = x² · y + 3y the derivative with respect to x is 2x · y + 3."' },
      fix: {
        de: 'Bei ∂f/∂x ist y eine Konstante. Dann ist auch der ganze Summand 3y konstant, und seine Ableitung ist 0. Richtig ist ∂f/∂x = 2x · y. Der Faktor y bei x² bleibt dagegen stehen.',
        zh: '求 ∂f/∂x 时 y 是常数。于是整个加项 3y 也是常数，导数为 0。正确结果是 ∂f/∂x = 2x · y。而 x² 前面的因子 y 要保留。',
        en: 'For ∂f/∂x, y is a constant. So the whole term 3y is constant too, and its derivative is 0. The correct result is ∂f/∂x = 2x · y. The factor y next to x², however, stays.'
      }
    },
    {
      claim: { de: '„Ist ∂f/∂x = 0, dann ist die Fläche dort waagerecht.“', zh: '“只要 ∂f/∂x = 0，曲面在那里就是水平的。”', en: '"If ∂f/∂x = 0, the surface is level there."' },
      fix: {
        de: 'Das sagt nur etwas über die x-Richtung. Auf der Schüssel über (0 | 1) ist ∂f/∂x = 0, aber ∂f/∂y = 1: In y-Richtung geht es bergauf. Waagerecht ist die Tangentialebene erst, wenn **beide** Ableitungen 0 sind.',
        zh: '这只说明了 x 方向的情况。在碗面上 (0 | 1) 处，∂f/∂x = 0，但 ∂f/∂y = 1：沿 y 方向是上坡。只有**两个**偏导数都为 0，切平面才是水平的。',
        en: 'That only tells you about the x-direction. On the bowl above (0 | 1), ∂f/∂x = 0 but ∂f/∂y = 1: it goes uphill in the y-direction. The tangent plane is horizontal only when **both** derivatives are 0.'
      }
    },
    {
      claim: { de: '„Waagerechte Tangentialebene heißt: tiefster oder höchster Punkt.“', zh: '“切平面水平，就一定是最低点或最高点。”', en: '"A horizontal tangent plane means a lowest or highest point."' },
      fix: {
        de: 'Die Umkehrung gilt nicht. Die Sattelfläche hat in (0 | 0) beide Ableitungen gleich 0. Trotzdem geht es von dort in x-Richtung nach oben und in y-Richtung nach unten: Das ist ein [[sattelpunkt]].',
        zh: '反过来并不成立。马鞍面在 (0 | 0) 处两个偏导数都是 0。但从那里沿 x 方向走是上升，沿 y 方向走是下降：这是一个[[sattelpunkt]]。',
        en: 'The converse does not hold. The saddle surface has both derivatives equal to 0 at (0 | 0). Yet from there it goes up in the x-direction and down in the y-direction: it is a [[sattelpunkt]].'
      }
    },
    {
      claim: { de: '„In die Ebenengleichung setzt man die Ableitung als Term ein, also z = 0,625 + x · (x − 1) + y · (y − 0,5).“', zh: '“把偏导数的表达式直接代入平面方程：z = 0.625 + x · (x − 1) + y · (y − 0.5)。”', en: '"Put the derivative into the plane equation as a term: z = 0.625 + x · (x − 1) + y · (y − 0.5)."' },
      fix: {
        de: 'Das ergibt x² und y², also keine Ebene mehr. Zuerst die Ableitungen **im Punkt** auswerten: ∂f/∂x = 1 und ∂f/∂y = 0,5. Diese festen Zahlen stehen dann vor den Klammern.',
        zh: '这样会出现 x² 和 y²，得到的不再是平面。应先在**该点**计算偏导数：∂f/∂x = 1，∂f/∂y = 0.5。括号前面应该是这两个固定的数。',
        en: 'That produces x² and y², so it is no longer a plane. First evaluate the derivatives **at the point**: ∂f/∂x = 1 and ∂f/∂y = 0.5. These fixed numbers go in front of the brackets.'
      }
    }
  ],
  life: {
    de: `**Am Hang:** Wie steil es ist, hängt davon ab, wohin du gehst. Nach Osten kann es bergauf gehen, während der Weg nach Norden fast eben ist.

**Größen mit mehreren Einflüssen:** Die Fläche eines Rechtecks ist A = a · b. Es gilt ∂A/∂a = b und ∂A/∂b = a. Wird ein Blatt mit a = 20 cm und b = 10 cm in beiden Richtungen um 0,1 cm größer, sagt die lineare Näherung 10 · 0,1 + 20 · 0,1 = 3 cm² mehr voraus. Genau sind es 3,01 cm². So schätzt man auch ab, wie sich Messfehler auf ein Ergebnis auswirken.

**Physik:** Der Druck einer festen Menge eines idealen Gases hängt von Temperatur und Volumen ab. „Wie ändert er sich mit der Temperatur bei festem Volumen?“ ist die Frage nach einer partiellen Ableitung.

In der nächsten Lektion, **Extrem- und Sattelpunkte**, suchst du Stellen mit waagerechter Tangentialebene und entscheidest, was dort vorliegt.`,
    zh: `**在山坡上：** 有多陡取决于你往哪里走。向东可能是上坡，而向北的路几乎是平的。

**受多个因素影响的量：** 长方形的面积是 A = a · b。有 ∂A/∂a = b，∂A/∂b = a。一张 a = 20 cm、b = 10 cm 的纸，如果两个方向都增大 0.1 cm，线性近似预测面积增加 10 · 0.1 + 20 · 0.1 = 3 cm²。精确值是 3.01 cm²。估计测量误差对结果的影响，用的也是这个方法。

**物理：** 一定量理想气体的压强取决于温度和体积。“体积固定时，压强随温度怎样变化？”问的就是一个偏导数。

在下一课**极值点与鞍点**中，你将寻找切平面水平的位置，并判断那里是什么情况。`,
    en: `**On a slope:** how steep it is depends on where you walk. Towards the east it may go uphill while the way north is almost level.

**Quantities with several influences:** the area of a rectangle is A = a · b. We have ∂A/∂a = b and ∂A/∂b = a. If a sheet with a = 20 cm and b = 10 cm grows by 0.1 cm in both directions, the linear approximation predicts 10 · 0.1 + 20 · 0.1 = 3 cm² more. The exact value is 3.01 cm². The same method estimates how measurement errors affect a result.

**Physics:** the pressure of a fixed amount of an ideal gas depends on temperature and volume. "How does it change with temperature at fixed volume?" asks for a partial derivative.

In the next lesson, **Extrema and saddle points**, you look for places with a horizontal tangent plane and decide what you find there.`
  },
  quiz: [
    {
      q: { de: 'f(x, y) = x · y² + x. Wie groß ist ∂f/∂y im Punkt (3 | 2)?', zh: 'f(x, y) = x · y² + x。在点 (3 | 2) 处 ∂f/∂y 等于多少？', en: 'f(x, y) = x · y² + x. What is ∂f/∂y at the point (3 | 2)?' },
      options: [
        { de: '12', zh: '12', en: '12' },
        { de: '5', zh: '5', en: '5' },
        { de: '15', zh: '15', en: '15' },
        { de: '13', zh: '13', en: '13' }
      ],
      answer: 0,
      explain: { de: 'x ist konstant: ∂f/∂y = 2x · y = 2 · 3 · 2 = 12. Der Summand x fällt weg. 5 wäre ∂f/∂x, 15 ist der Funktionswert.', zh: 'x 是常数：∂f/∂y = 2x · y = 2 · 3 · 2 = 12。加项 x 求导后消失。5 是 ∂f/∂x，15 是函数值。', en: 'x is constant: ∂f/∂y = 2x · y = 2 · 3 · 2 = 12. The term x drops out. 5 would be ∂f/∂x, 15 is the value of the function.' }
    },
    {
      q: { de: 'Wie lautet die Tangentialebene der Sattelfläche f(x, y) = (x² − y²) / 2 im Punkt über (1 | 1)?', zh: '马鞍面 f(x, y) = (x² − y²) / 2 在 (1 | 1) 处的切平面方程是什么？', en: 'What is the tangent plane of the saddle f(x, y) = (x² − y²) / 2 at the point above (1 | 1)?' },
      options: [
        { de: 'z = x − y', zh: 'z = x − y', en: 'z = x − y' },
        { de: 'z = x + y − 2', zh: 'z = x + y − 2', en: 'z = x + y − 2' },
        { de: 'z = y − x', zh: 'z = y − x', en: 'z = y − x' },
        { de: 'z = 0', zh: 'z = 0', en: 'z = 0' }
      ],
      answer: 0,
      explain: { de: 'f(1, 1) = 0, ∂f/∂x = 1, ∂f/∂y = −1. Also z = 0 + 1 · (x − 1) − 1 · (y − 1) = x − y.', zh: 'f(1, 1) = 0，∂f/∂x = 1，∂f/∂y = −1。所以 z = 0 + 1 · (x − 1) − 1 · (y − 1) = x − y。', en: 'f(1, 1) = 0, ∂f/∂x = 1, ∂f/∂y = −1. So z = 0 + 1 · (x − 1) − 1 · (y − 1) = x − y.' }
    },
    {
      q: { de: 'In P ist ∂f/∂x = 3 und ∂f/∂y = −2. Man geht auf der Tangentialebene von P aus um Δx = 0,1 und Δy = 0,2. Wie ändert sich z?', zh: '在 P 点 ∂f/∂x = 3，∂f/∂y = −2。在切平面上从 P 出发走 Δx = 0.1、Δy = 0.2。z 怎样变化？', en: 'At P, ∂f/∂x = 3 and ∂f/∂y = −2. On the tangent plane you move from P by Δx = 0.1 and Δy = 0.2. How does z change?' },
      options: [
        { de: 'Um −0,1', zh: '变化 −0.1', en: 'By −0.1' },
        { de: 'Um 0,7', zh: '变化 0.7', en: 'By 0.7' },
        { de: 'Um −0,4', zh: '变化 −0.4', en: 'By −0.4' },
        { de: 'Um 0,3', zh: '变化 0.3', en: 'By 0.3' }
      ],
      answer: 0,
      explain: { de: 'Δz = 3 · 0,1 + (−2) · 0,2 = 0,3 − 0,4 = −0,1. Beide Richtungen tragen bei, mit ihren Vorzeichen.', zh: 'Δz = 3 · 0.1 + (−2) · 0.2 = 0.3 − 0.4 = −0.1。两个方向都有贡献，要带上各自的符号。', en: 'Δz = 3 · 0.1 + (−2) · 0.2 = 0.3 − 0.4 = −0.1. Both directions contribute, each with its sign.' }
    }
  ],
  ledger: [
    { v: 0.625, calc: () => (1 + 0.25) / 2, note: 'bowl height at (1 | 0.5)' },
    { v: 0.63, calc: () => Math.round((1 + 0.25) / 2 * 100) / 100, note: 'same value as the lab shows it (2 decimals)' },
    { v: 2.5, calc: () => (4 + 1) / 2, note: 'bowl height at (2 | −1); constant of the plane there' },
    { v: 0.775, calc: () => 0.625 + 1 * 0.1 + 0.5 * 0.1, note: 'tangent plane at (1.1 | 0.6)' },
    { v: 0.785, calc: () => (1.1 * 1.1 + 0.6 * 0.6) / 2, note: 'bowl at (1.1 | 0.6)' },
    { v: 0.01, calc: () => (0.1 * 0.1 + 0.1 * 0.1) / 2, note: 'error of the plane' },
    { v: 3, calc: () => 10 * 0.1 + 20 * 0.1, note: 'linear area change in cm²' },
    { v: 3.01, calc: () => 20.1 * 10.1 - 200, note: 'exact area change in cm²' },
    { v: 12, calc: () => 2 * 3 * 2, note: 'quiz 1: df/dy = 2xy at (3 | 2)' },
    { v: 15, calc: () => 3 * 2 * 2 + 3, note: 'quiz 1: f(3, 2)' },
    { v: 0.3, calc: () => 3 * 0.1, note: 'quiz 3: x part' },
    { v: 0.4, calc: () => 2 * 0.2, note: 'quiz 3: size of the y part' },
    { v: 0.1, calc: () => Math.abs(3 * 0.1 - 2 * 0.2), note: 'quiz 3: |dz|; also the step dx = dy = 0.1' }
  ]
});
