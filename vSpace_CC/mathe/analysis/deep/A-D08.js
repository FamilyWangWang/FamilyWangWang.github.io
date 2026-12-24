/* A-D08 · Wissen: Extrem- und Sattelpunkte / 极值点与鞍点 / Extrema and saddle points */
Lab.deep({
  id: 'A-D08',
  lead: {
    de: 'Ein Gipfel, eine Senke oder ein Pass: An solchen Stellen einer glatten Fläche z = f(x, y) liegt die [[tangentialebene]] waagerecht. Diese Bedingung liefert die Kandidaten. Ob wirklich ein [[extrempunkt]] oder ein [[sattelpunkt]] vorliegt, entscheiden meistens die zweiten Ableitungen.',
    zh: '山顶、洼地或山口：在光滑曲面 z = f(x, y) 的这些地方，[[tangentialebene]]是水平的。这个条件给出候选点。究竟是[[extrempunkt]]还是[[sattelpunkt]]，多数情况下由二阶导数决定。',
    en: 'A summit, a hollow or a mountain pass: at such places on a smooth surface z = f(x, y) the [[tangentialebene]] is horizontal. This condition gives the candidates. Whether there really is an [[extrempunkt]] or a [[sattelpunkt]] is usually decided by the second derivatives.'
  },
  seen: {
    de: `Du hast beim **Hügel** z = 2 · e^(−(x² + y²)/2) im Punkt P(1 | 1 | 0,74) begonnen. Dort waren ∂f/∂x = −0,74 und ∂f/∂y = −0,74: Die Tangentialebene war schief. Dann hast du P mit den Reglern bis zum Gipfel (0 | 0 | 2) geschoben. Dort sind beide partiellen Ableitungen 0, und die Ebene liegt waagerecht. Nur dort ist das möglich, denn ∂f/∂x = −x · f und ∂f/∂y = −y · f, und die Funktion f selbst wird nie null.

Bei der **Sattelfläche** z = (x² − y²) / 2 ist die Ebene im Ursprung ebenfalls waagerecht. Mit eingeschalteten Schnitten hast du aber gesehen: Die rote Kurve (y = 0) ist die Parabel z = x²/2 mit einem Tiefpunkt, die blaue (x = 0) ist z = −y²/2 mit einem Hochpunkt. Die zweiten Ableitungen ergaben D = −1.

Zuletzt kam die Fläche f(x, y) = x³/3 − x + y²/2 mit [[hoehenlinie|Höhenlinien]]. Du hast P nacheinander auf beide kritischen Punkte gesetzt:

<table><tr><th>Punkt</th><th>f</th><th>f_xx</th><th>f_yy</th><th>f_xy</th><th>D</th><th>Art</th></tr><tr><td>(1 | 0)</td><td>−0,67</td><td>2</td><td>1</td><td>0</td><td>2</td><td>Minimum</td></tr><tr><td>(−1 | 0)</td><td>0,67</td><td>−2</td><td>1</td><td>0</td><td>−2</td><td>Sattelpunkt</td></tr></table>

Beide Punkte hatten eine waagerechte Tangentialebene, aber sehr verschiedene Umgebungen. Auf der Karte liegen um (1 | 0) geschlossene Ringe, während sich bei (−1 | 0) die Höhenlinie zur Höhe 2/3 selbst kreuzt. Und im Punkt (0 | 0) derselben Fläche war die Ebene schief, denn dort ist ∂f/∂x = −1. Ein solcher Punkt ist von vornherein kein Kandidat, egal was die zweiten Ableitungen sagen.`,
    zh: `你从**山丘** z = 2 · e^(−(x² + y²)/2) 上的点 P(1 | 1 | 0.74) 开始。那里 ∂f/∂x = −0.74，∂f/∂y = −0.74：切平面是倾斜的。然后你用滑块把 P 移到山顶 (0 | 0 | 2)。在那里两个偏导数都是 0，切平面是水平的。只有那里才可能如此，因为 ∂f/∂x = −x · f，∂f/∂y = −y · f，而函数 f 本身永远不为零。

在**马鞍面** z = (x² − y²) / 2 上，原点处的切平面同样是水平的。但打开截面后你看到：红色曲线（y = 0）是抛物线 z = x²/2，有最低点；蓝色曲线（x = 0）是 z = −y²/2，有最高点。由二阶导数得到 D = −1。

最后是带[[hoehenlinie|等高线]]的曲面 f(x, y) = x³/3 − x + y²/2。你依次把 P 放到两个临界点上：

<table><tr><th>点</th><th>f</th><th>f_xx</th><th>f_yy</th><th>f_xy</th><th>D</th><th>类型</th></tr><tr><td>(1 | 0)</td><td>−0.67</td><td>2</td><td>1</td><td>0</td><td>2</td><td>极小值点</td></tr><tr><td>(−1 | 0)</td><td>0.67</td><td>−2</td><td>1</td><td>0</td><td>−2</td><td>鞍点</td></tr></table>

两个点的切平面都是水平的，周围的情形却很不一样。在俯视图上，(1 | 0) 周围是闭合的环，而在 (−1 | 0) 处，高度为 2/3 的等高线自身交叉。同一曲面上的点 (0 | 0) 处，切平面是倾斜的，因为那里 ∂f/∂x = −1。这样的点一开始就不是候选点，不管二阶导数是什么。`,
    en: `You started on the **hill** z = 2 · e^(−(x² + y²)/2) at the point P(1 | 1 | 0.74). There ∂f/∂x = −0.74 and ∂f/∂y = −0.74: the tangent plane was tilted. Then you moved P with the sliders up to the summit (0 | 0 | 2). There both partial derivatives are 0, and the plane is horizontal. This is possible only there, since ∂f/∂x = −x · f and ∂f/∂y = −y · f, and the function f itself is never zero.

On the **saddle surface** z = (x² − y²) / 2 the plane at the origin is horizontal too. But with the cuts switched on you saw: the red curve (y = 0) is the parabola z = x²/2 with a lowest point, the blue one (x = 0) is z = −y²/2 with a highest point. The second derivatives gave D = −1.

Last came the surface f(x, y) = x³/3 − x + y²/2 with [[hoehenlinie|contour lines]]. You placed P on both critical points in turn:

<table><tr><th>Point</th><th>f</th><th>f_xx</th><th>f_yy</th><th>f_xy</th><th>D</th><th>Type</th></tr><tr><td>(1 | 0)</td><td>−0.67</td><td>2</td><td>1</td><td>0</td><td>2</td><td>minimum</td></tr><tr><td>(−1 | 0)</td><td>0.67</td><td>−2</td><td>1</td><td>0</td><td>−2</td><td>saddle point</td></tr></table>

Both points had a horizontal tangent plane, but very different surroundings. On the map closed rings surround (1 | 0), while at (−1 | 0) the contour line at height 2/3 crosses itself. And at the point (0 | 0) of the same surface the plane was tilted, since ∂f/∂x = −1 there. Such a point is not a candidate to begin with, whatever the second derivatives say.`
  },
  why: {
    de: `**Warum muss die Ebene waagerecht sein?** Angenommen, im Inneren des Gebiets ist ∂f/∂x in P positiv. Dann steigt die Fläche in x-Richtung: Ein kleiner Schritt vorwärts führt höher, ein kleiner Schritt zurück tiefer. P kann also weder Hoch- noch Tiefpunkt sein. Ebenso bei negativem Vorzeichen und für ∂f/∂y. In einem Extrempunkt müssen deshalb beide Ableitungen 0 sein.

**Warum reicht das nicht?** Die Bedingung prüft nur die Steigung in P. Ein Gebirgspass ist eben, doch quer zum Weg steigen die Hänge an und längs des Weges geht es hinab.

**Woher kommt D?** Gehe von einem kritischen Punkt um h in x-Richtung und um k in y-Richtung. Sind die zweiten Ableitungen stetig, gilt für kleine h und k näherungsweise mit a = f_xx, b = f_yy, c = f_xy in P:

Höhenänderung ≈ ½ · (a·h² + 2c·h·k + b·k²)

Ist a ≠ 0, kann man quadratisch ergänzen:

½ · a · (h + (c/a)·k)² + ½ · (D/a) · k²   mit D = a·b − c²

Die Probe durch Ausmultiplizieren ergibt wieder den ersten Ausdruck. Jetzt genügt ein Blick auf die Vorzeichen, denn Quadrate sind nie negativ:

<ul><li>D > 0, a > 0: Beide Summanden sind nie negativ und nur für h = k = 0 beide null. Überall ringsum geht es aufwärts: Minimum.</li><li>D > 0, a < 0: Ringsum geht es abwärts: Maximum.</li><li>D < 0: Die beiden Faktoren a und D/a haben verschiedene Vorzeichen. In manchen Richtungen geht es hinauf, in anderen hinab: Sattelpunkt.</li></ul>

Ist a = 0, aber b ≠ 0, vertauscht man die Rollen von x und y. Sind a = b = 0 und c ≠ 0, bleibt c·h·k: auch ein Sattel. Die vernachlässigten höheren Glieder sind nahe P so klein, dass sie bei D ≠ 0 nichts ändern. Bei **D = 0** gibt es dagegen mindestens eine Richtung ohne quadratische Änderung. Dort kommt es auf die höheren Glieder an, und D allein verrät nichts: x⁴ + y⁴ hat im Ursprung ein Minimum, x³ + y² dort weder Minimum noch Maximum.`,
    zh: `**切平面为什么必须水平？** 假设在区域内部的点 P 处 ∂f/∂x 为正。那么曲面沿 x 方向上升：向前迈一小步会更高，向后退一小步会更低。所以 P 既不是最高点也不是最低点。符号为负时以及对 ∂f/∂y 也是同样的道理。因此在极值点处两个偏导数都必须是 0。

**为什么这还不够？** 这个条件只检查 P 处的斜率。山口处是平的，可是道路两侧的山坡向上升，沿着道路却向下走。

**D 从哪里来？** 从临界点出发，沿 x 方向走 h，沿 y 方向走 k。如果二阶导数连续，记 P 处的 a = f_xx，b = f_yy，c = f_xy，那么对很小的 h 和 k 近似地有：

高度变化 ≈ ½ · (a·h² + 2c·h·k + b·k²)

当 a ≠ 0 时，可以配方：

½ · a · (h + (c/a)·k)² + ½ · (D/a) · k²   其中 D = a·b − c²

把它展开验算，就得回第一个式子。现在只需看符号，因为平方数不会是负的：

<ul><li>D > 0，a > 0：两项都不为负，而且只有 h = k = 0 时两项同时为零。周围处处向上：极小值点。</li><li>D > 0，a < 0：周围处处向下：极大值点。</li><li>D < 0：两个系数 a 和 D/a 符号相反。有些方向向上，另一些方向向下：鞍点。</li></ul>

如果 a = 0 而 b ≠ 0，就把 x 和 y 的角色对调。如果 a = b = 0 而 c ≠ 0，只剩下 c·h·k：也是鞍点。被忽略的高阶项在 P 附近很小，当 D ≠ 0 时不会改变结论。而当 **D = 0** 时，至少有一个方向没有二次变化。在那个方向上要看高阶项，仅凭 D 什么也看不出来：x⁴ + y⁴ 在原点有极小值，x³ + y² 在原点既没有极小值也没有极大值。`,
    en: `**Why must the plane be horizontal?** Suppose that at a point P inside the domain ∂f/∂x is positive. Then the surface rises in the x-direction: a small step forward leads higher, a small step back lower. So P can be neither a highest nor a lowest point. The same holds for a negative sign and for ∂f/∂y. Therefore both derivatives must be 0 at an extremum.

**Why is that not enough?** The condition only checks the slope at P. A mountain pass is level, yet across the path the hillsides go up and along the path it goes down.

**Where does D come from?** Starting at a critical point, go h in the x-direction and k in the y-direction. If the second derivatives are continuous, then with a = f_xx, b = f_yy, c = f_xy at P we have approximately, for small h and k:

change in height ≈ ½ · (a·h² + 2c·h·k + b·k²)

If a ≠ 0, you can complete the square:

½ · a · (h + (c/a)·k)² + ½ · (D/a) · k²   with D = a·b − c²

Multiplying out gives the first expression again. Now a look at the signs is enough, because squares are never negative:

<ul><li>D > 0, a > 0: neither term is ever negative, and both are zero only for h = k = 0. All around it goes up: minimum.</li><li>D > 0, a < 0: all around it goes down: maximum.</li><li>D < 0: the two factors a and D/a have opposite signs. In some directions it goes up, in others down: saddle point.</li></ul>

If a = 0 but b ≠ 0, swap the roles of x and y. If a = b = 0 and c ≠ 0, what remains is c·h·k: a saddle as well. The neglected higher-order terms are so small near P that they change nothing when D ≠ 0. For **D = 0**, however, there is at least one direction without any quadratic change. There the higher-order terms matter, and D alone tells nothing: x⁴ + y⁴ has a minimum at the origin, x³ + y² has neither a minimum nor a maximum there.`
  },
  formula: {
    intro: {
      de: 'Der Test läuft in zwei Schritten: erst kritische Punkte suchen, dann jeden einzeln mit D prüfen.',
      zh: '检验分两步：先找临界点，再用 D 逐个检验。',
      en: 'The test has two steps: first find the critical points, then check each one with D.'
    },
    eq: 'f_x = 0    f_y = 0    D = f_xx · f_yy − f_xy²',
    read: {
      de: 'Beide ersten Ableitungen null setzen; D ist „f x x mal f y y minus f x y zum Quadrat“.',
      zh: '令两个一阶偏导数为零；D 等于“f x x 乘 f y y 减去 f x y 的平方”。',
      en: 'Set both first derivatives to zero; D is "f x x times f y y minus f x y squared".'
    },
    symbols: [
      ['f_x, f_y', { de: 'erste [[partielle_ableitung|partielle Ableitungen]], Steigungen in x- und y-Richtung (auch ∂f/∂x, ∂f/∂y)', zh: '一阶[[partielle_ableitung|偏导数]]，即 x、y 方向的斜率（也写作 ∂f/∂x、∂f/∂y）', en: 'first [[partielle_ableitung|partial derivatives]], slopes in the x- and y-directions (also ∂f/∂x, ∂f/∂y)' }],
      ['f_xx, f_yy', { de: 'zweite Ableitungen: Krümmung der Schnittkurven', zh: '二阶偏导数：反映两条截线的弯曲', en: 'second derivatives: bending of the cut curves' }],
      ['f_xy', { de: 'gemischte Ableitung: erst nach x, dann nach y', zh: '混合偏导数：先对 x，再对 y 求导', en: 'mixed derivative: first by x, then by y' }],
      ['D', { de: 'Zahl, deren Vorzeichen über die Art entscheidet', zh: '由其符号判断类型的数', en: 'number whose sign decides the type' }]
    ],
    example: {
      de: `Für f(x, y) = x³/3 − x + y²/2 ist f_x = x² − 1 und f_y = y. Beide null: (1 | 0) und (−1 | 0). Mit f_xx = 2x, f_yy = 1, f_xy = 0 folgt D = 2x.

In (1 | 0): D = 2 > 0 und f_xx = 2 > 0, Minimum mit f = −2/3 ≈ −0,67. In (−1 | 0): D = −2 < 0, Sattelpunkt mit f = 2/3 ≈ 0,67.`,
      zh: `对 f(x, y) = x³/3 − x + y²/2，f_x = x² − 1，f_y = y。两者为零：(1 | 0) 和 (−1 | 0)。由 f_xx = 2x、f_yy = 1、f_xy = 0 得 D = 2x。

在 (1 | 0)：D = 2 > 0 且 f_xx = 2 > 0，是极小值点，f = −2/3 ≈ −0.67。在 (−1 | 0)：D = −2 < 0，是鞍点，f = 2/3 ≈ 0.67。`,
      en: `For f(x, y) = x³/3 − x + y²/2 we have f_x = x² − 1 and f_y = y. Both zero: (1 | 0) and (−1 | 0). With f_xx = 2x, f_yy = 1, f_xy = 0 it follows that D = 2x.

At (1 | 0): D = 2 > 0 and f_xx = 2 > 0, minimum with f = −2/3 ≈ −0.67. At (−1 | 0): D = −2 < 0, saddle point with f = 2/3 ≈ 0.67.`
    },
    deeper: {
      de: 'Die Höhenlinie zur Höhe 2/3 erfüllt y² = −(2/3) · (x + 1)² · (x − 2). Für x ≤ 2 folgt y = ±(x + 1) · √(2(2 − x)/3): Zwei Äste schneiden sich bei x = −1. Darum kreuzt sich die Linie genau im Sattelpunkt.',
      zh: '高度为 2/3 的等高线满足 y² = −(2/3) · (x + 1)² · (x − 2)。当 x ≤ 2 时得 y = ±(x + 1) · √(2(2 − x)/3)：两支曲线在 x = −1 处相交。所以这条线恰好在鞍点处自身交叉。',
      en: 'The contour line at height 2/3 satisfies y² = −(2/3) · (x + 1)² · (x − 2). For x ≤ 2 this gives y = ±(x + 1) · √(2(2 − x)/3): two branches intersect at x = −1. That is why the line crosses itself exactly at the saddle point.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wo die Tangentialebene waagerecht ist, liegt ein Maximum oder Minimum.“', zh: '“切平面水平的地方一定是极大值或极小值。”', en: '"Where the tangent plane is horizontal there is a maximum or a minimum."' },
      fix: { de: 'Die Bedingung ist nur notwendig. Die Sattelfläche hat im Ursprung eine waagerechte Ebene, und doch liegen ganz nah höhere und tiefere Punkte.', zh: '这个条件只是必要条件。马鞍面在原点处切平面水平，可是紧挨着原点就有更高和更低的点。', en: 'The condition is only necessary. The saddle surface has a horizontal plane at the origin, yet higher and lower points lie very close by.' }
    },
    {
      claim: { de: '„Wenn f_xx und f_yy beide positiv sind, ist es ein Minimum.“', zh: '“只要 f_xx 和 f_yy 都是正的，就是极小值。”', en: '"If f_xx and f_yy are both positive, it is a minimum."' },
      fix: { de: 'Die gemischte Ableitung zählt mit. Für x² + 4xy + y² ist f_xx = f_yy = 2, aber D = 4 − 16 = −12: ein Sattel. Längs y = −x ergibt sich −2x², es geht also abwärts.', zh: '混合偏导数也起作用。对 x² + 4xy + y²，f_xx = f_yy = 2，但 D = 4 − 16 = −12：是鞍点。沿直线 y = −x 函数值为 −2x²，是向下的。', en: 'The mixed derivative counts too. For x² + 4xy + y² we have f_xx = f_yy = 2, but D = 4 − 16 = −12: a saddle. Along y = −x the value is −2x², so it goes down.' }
    },
    {
      claim: { de: '„Ein Minimum ist der tiefste Punkt der ganzen Fläche.“', zh: '“极小值点就是整个曲面的最低点。”', en: '"A minimum is the lowest point of the whole surface."' },
      fix: { de: 'Der Test ist **lokal**: Er vergleicht nur mit der nahen Umgebung. x³/3 − x + y²/2 hat bei (1 | 0) ein lokales Minimum, wird aber für sehr negative x beliebig klein. Auf einem begrenzten Gebiet muss man auch den Rand prüfen.', zh: '这个检验是**局部**的：它只和附近的点比较。x³/3 − x + y²/2 在 (1 | 0) 有局部极小值，但当 x 取很大的负数时函数值可以任意小。在有界区域上还必须检查边界。', en: 'The test is **local**: it only compares with the nearby neighbourhood. x³/3 − x + y²/2 has a local minimum at (1 | 0), but becomes arbitrarily small for very negative x. On a bounded domain you must also check the boundary.' }
    },
    {
      claim: { de: '„D = 0 bedeutet: weder Extremum noch Sattel.“', zh: '“D = 0 表示既不是极值点也不是鞍点。”', en: '"D = 0 means neither an extremum nor a saddle."' },
      fix: { de: 'D = 0 bedeutet nur, dass dieser Test nichts aussagt. x⁴ + y⁴ hat im Ursprung D = 0 und trotzdem ein Minimum.', zh: 'D = 0 只表示这个检验无法判断。x⁴ + y⁴ 在原点 D = 0，却仍然有极小值。', en: 'D = 0 only means that this test says nothing. x⁴ + y⁴ has D = 0 at the origin and still has a minimum there.' }
    }
  ],
  life: {
    de: `Wer wandert, kennt den Sattelpunkt als **Pass**: der höchste Punkt des Weges von Tal zu Tal und zugleich die tiefste Stelle des Bergkamms. Auf Wanderkarten sind Gipfel von ineinanderliegenden, geschlossenen Höhenlinien umgeben. Auch um eine Senke sehen die Linien so aus, deshalb muss man auf die Höhenangaben achten.

In Messreihen sucht man die **Ausgleichsgerade** y = m·x + n, bei der die Summe der quadrierten Abweichungen möglichst klein ist. Diese Summe ist eine Funktion von m und n; man setzt beide partiellen Ableitungen null. Auch beim Training künstlicher neuronaler Netze will man eine Fehlerfunktion möglichst klein machen, allerdings mit sehr vielen Variablen.

In der nächsten Lektion „Raumkurven: die Schraubenlinie“ verlässt du die Flächen und verfolgst einen Punkt, der sich auf einer Kurve durch den Raum bewegt.`,
    zh: `爱爬山的人把鞍点叫作**山口**：它是从一个山谷到另一个山谷的道路上的最高点，同时又是山脊上的最低处。在登山地图上，山顶周围是一圈套一圈的闭合等高线。洼地周围的等高线看起来也是这样，所以要留意标注的高度。

处理测量数据时，人们寻找**拟合直线** y = m·x + n，使偏差的平方和尽可能小。这个和是 m 和 n 的函数；只要令两个偏导数为零即可。训练人工神经网络时，同样要让一个误差函数尽可能小，只不过变量非常多。

下一课“空间曲线：螺旋线”中，你将离开曲面，追踪一个沿空间曲线运动的点。`,
    en: `Hikers know the saddle point as a **pass**: the highest point of the path from valley to valley and at the same time the lowest spot of the ridge. On hiking maps, summits are surrounded by nested closed contour lines. The lines around a hollow look the same, so you have to check the heights marked.

With measured data one looks for the **line of best fit** y = m·x + n for which the sum of the squared deviations is as small as possible. This sum is a function of m and n; you set both partial derivatives to zero. Training artificial neural networks also means making an error function as small as possible, though with very many variables.

In the next lesson, "Space curves: the helix", you leave surfaces behind and follow a point moving along a curve through space.`
  },
  quiz: [
    {
      q: { de: 'f(x, y) = x² + y² − 4x. Welcher Punkt ist kritisch, und was liegt vor?', zh: 'f(x, y) = x² + y² − 4x。哪个点是临界点，它是什么类型？', en: 'f(x, y) = x² + y² − 4x. Which point is critical, and what type is it?' },
      options: [
        { de: '(2 | 0), Minimum', zh: '(2 | 0)，极小值点', en: '(2 | 0), minimum' },
        { de: '(2 | 0), Maximum', zh: '(2 | 0)，极大值点', en: '(2 | 0), maximum' },
        { de: '(0 | 0), Minimum', zh: '(0 | 0)，极小值点', en: '(0 | 0), minimum' },
        { de: '(4 | 0), Sattelpunkt', zh: '(4 | 0)，鞍点', en: '(4 | 0), saddle point' }
      ],
      answer: 0,
      explain: { de: 'f_x = 2x − 4 = 0 und f_y = 2y = 0 geben (2 | 0). D = 2 · 2 − 0 = 4 > 0 und f_xx = 2 > 0: Minimum.', zh: '由 f_x = 2x − 4 = 0 和 f_y = 2y = 0 得 (2 | 0)。D = 2 × 2 − 0 = 4 > 0 且 f_xx = 2 > 0：极小值点。', en: 'f_x = 2x − 4 = 0 and f_y = 2y = 0 give (2 | 0). D = 2 × 2 − 0 = 4 > 0 and f_xx = 2 > 0: minimum.' }
    },
    {
      q: { de: 'In einem kritischen Punkt ist f_xx = 2, f_yy = 8, f_xy = 5. Was liegt vor?', zh: '在某临界点处 f_xx = 2，f_yy = 8，f_xy = 5。它是什么点？', en: 'At a critical point f_xx = 2, f_yy = 8, f_xy = 5. What is it?' },
      options: [
        { de: 'Sattelpunkt', zh: '鞍点', en: 'Saddle point' },
        { de: 'Minimum', zh: '极小值点', en: 'Minimum' },
        { de: 'Maximum', zh: '极大值点', en: 'Maximum' },
        { de: 'Der Test liefert keine Aussage', zh: '检验无法判断', en: 'The test gives no conclusion' }
      ],
      answer: 0,
      explain: { de: 'D = 2 · 8 − 5² = −9 < 0: Sattelpunkt, obwohl f_xx und f_yy positiv sind.', zh: 'D = 2 × 8 − 5² = −9 < 0：鞍点，尽管 f_xx 和 f_yy 都是正的。', en: 'D = 2 × 8 − 5² = −9 < 0: saddle point, although f_xx and f_yy are positive.' }
    },
    {
      q: { de: 'In einem kritischen Punkt ergibt sich D = 0. Was folgt allein daraus?', zh: '在某临界点处算得 D = 0。仅由此能得出什么？', en: 'At a critical point you find D = 0. What follows from this alone?' },
      options: [
        { de: 'Nichts über die Art; man muss die Funktion genauer untersuchen.', zh: '无法判断类型，需要进一步研究这个函数。', en: 'Nothing about the type; the function must be examined more closely.' },
        { de: 'Es ist ein Sattelpunkt.', zh: '它是鞍点。', en: 'It is a saddle point.' },
        { de: 'Es ist kein Extrempunkt.', zh: '它不是极值点。', en: 'It is not an extremum.' }
      ],
      answer: 0,
      explain: { de: 'Bei D = 0 kommt alles vor: x⁴ + y⁴ hat ein Minimum, x⁴ − y⁴ einen Sattel.', zh: 'D = 0 时各种情况都可能：x⁴ + y⁴ 有极小值，x⁴ − y⁴ 是鞍点。', en: 'With D = 0 anything can happen: x⁴ + y⁴ has a minimum, x⁴ − y⁴ a saddle.' }
    }
  ],
  ledger: [
    { v: 0.74, calc: () => 2 * Math.exp(-1), note: 'hill height at (1|1)' },
    { v: -0.74, calc: () => -2 * Math.exp(-1), note: 'hill partial derivatives at (1|1)' },
    { v: 2, calc: () => 2 * Math.exp(0), note: 'summit height of hill' },
    { v: -1, calc: () => 1 * -1 - 0, note: 'saddle D at origin' },
    { v: -0.67, calc: () => 1 / 3 - 1, note: 'mix f(1|0)' },
    { v: 0.67, calc: () => -1 / 3 + 1, note: 'mix f(-1|0)' },
    { v: 2, calc: () => 2 * 1, note: 'mix D at (1|0)' },
    { v: -2, calc: () => 2 * -1, note: 'mix D at (-1|0)' },
    { v: -12, calc: () => 2 * 2 - 4 * 4, note: 'D of x²+4xy+y²' },
    { v: 16, calc: () => 4 * 4, note: 'f_xy squared in x²+4xy+y²' },
    { v: 4, calc: () => 2 * 2 - 0, note: 'quiz 1: D of x²+y²−4x' },
    { v: -9, calc: () => 2 * 8 - 5 * 5, note: 'quiz 2: D' }
  ]
});
