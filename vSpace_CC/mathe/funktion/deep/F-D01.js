/* F-D01 · Wissen: Funktionenscharen als Fläche / 把函数族看作曲面 / Families of functions as a surface */
Lab.deep({
  id: 'F-D01',
  lead: {
    de: 'Eine [[funktionenschar|Funktionenschar]] ist eine ganze Familie von Funktionen, die sich nur in einer Zahl unterscheiden, dem **Parameter**. Trägt man den Parameter als dritte Achse auf, werden aus den vielen Graphen **eine Fläche**.',
    zh: '[[funktionenschar]]是一整族函数，它们只在一个数上不同，这个数叫**参数**。把参数作为第三根轴，许多图像就合成了**一个曲面**。',
    en: 'A [[funktionenschar|family of functions]] is a whole set of functions that differ in only one number, the **parameter**. If the parameter is plotted as a third axis, the many graphs become **one surface**.'
  },
  seen: {
    de: `Untersucht hast du die Schar f_a(x) = x³ − a·x. Im 3D-Bild läuft x nach rechts, der Funktionswert nach oben und a nach hinten. Die goldene Linie auf der Fläche ist der Graph zum eingestellten a: ein **Schnitt** durch die Fläche.

Zuerst stand a = 3. Der Graph hat dort einen Hochpunkt und einen Tiefpunkt (rote Kugeln). Dann hast du am Regler **Parameter a** gesucht, wann der Tiefpunkt bei x = 1 liegt: bei a = 3. Die Anzeige unter dem Bild gibt die Punkte auf zwei Nachkommastellen an:

<table><tr><th>a</th><th>Hochpunkt H</th><th>Tiefpunkt T</th></tr><tr><td>1</td><td>(−0,58 | 0,38)</td><td>(0,58 | −0,38)</td></tr><tr><td>1,5</td><td>(−0,71 | 0,71)</td><td>(0,71 | −0,71)</td></tr><tr><td>3</td><td>(−1,00 | 2,00)</td><td>(1,00 | −2,00)</td></tr></table>

Die Tabelle zeigt ein Muster: Wird a größer, rücken die beiden Punkte weiter nach außen, und der Höhenunterschied zwischen ihnen wächst. H und T liegen dabei immer spiegelbildlich zum Ursprung, denn beide Koordinaten haben jeweils das entgegengesetzte Vorzeichen.

Danach hast du a = 0 und negative Werte eingestellt. Die beiden Kugeln verschwinden, und der Graph steigt überall. Zuletzt hast du die **Ortskurve der Extrempunkte** eingeschaltet: Eine blaue Linie zeigt den Weg, auf dem Hochpunkt und Tiefpunkt wandern, wenn du a änderst.`,
    zh: `你研究的是函数族 f_a(x) = x³ − a·x。在 3D 图中，x 向右，函数值向上，a 向后。曲面上的金色线是当前 a 值的图像，也就是曲面的一个**截面**。

开始时 a = 3，图像有一个极大值点和一个极小值点（红球）。然后你用滑块 **参数 a** 寻找极小值点位于 x = 1 的情况：a = 3。图下方的读数把这些点保留两位小数：

<table><tr><th>a</th><th>极大值点 H</th><th>极小值点 T</th></tr><tr><td>1</td><td>(−0.58 | 0.38)</td><td>(0.58 | −0.38)</td></tr><tr><td>1.5</td><td>(−0.71 | 0.71)</td><td>(0.71 | −0.71)</td></tr><tr><td>3</td><td>(−1.00 | 2.00)</td><td>(1.00 | −2.00)</td></tr></table>

表格中有规律：a 越大，两个点越向外移，它们之间的高度差也越大。H 和 T 总是关于原点对称，因为两个坐标的符号恰好相反。

接着你设了 a = 0 和负值。两个红球消失了，图像处处上升。最后你打开了**极值点的轨迹**：一条蓝线显示当 a 改变时极大值点和极小值点走过的路径。`,
    en: `You studied the family f_a(x) = x³ − a·x. In the 3D picture x runs to the right, the function value upwards and a towards the back. The golden line on the surface is the graph for the chosen a: a **cut** through the surface.

At first a = 3. There the graph has a maximum and a minimum (red balls). Then you used the slider **Parameter a** to find when the minimum lies at x = 1: at a = 3. The readout below the picture gives the points to two decimals:

<table><tr><th>a</th><th>maximum H</th><th>minimum T</th></tr><tr><td>1</td><td>(−0.58 | 0.38)</td><td>(0.58 | −0.38)</td></tr><tr><td>1.5</td><td>(−0.71 | 0.71)</td><td>(0.71 | −0.71)</td></tr><tr><td>3</td><td>(−1.00 | 2.00)</td><td>(1.00 | −2.00)</td></tr></table>

The table shows a pattern: as a gets larger, the two points move further outwards and the height difference between them grows. H and T are always mirror images through the origin, since the signs of both coordinates are exactly reversed.

Then you set a = 0 and negative values. The two balls vanish and the graph rises everywhere. Finally you switched on the **Locus of the extreme points**: a blue line shows the path along which maximum and minimum move when you change a.`
  },
  why: {
    de: `**Parameter und Variable.** Bei einer bestimmten Funktion der Schar ist a eine feste Zahl, nur x läuft. Erst wenn man die Funktion wechselt, ändert sich a. Betrachtet man beide zusammen, gehört zu jedem Paar (x, a) ein Wert: eine Fläche. Hält man x fest, hängt der Wert linear von a ab. Die Fläche besteht in a-Richtung also aus **geraden Linien**. Bei x = 0 ist diese Gerade immer auf der Höhe 0: Alle Graphen gehen durch den Ursprung. (Sehr große Werte schneidet das Bild an den Ecken flach ab, dort siehst du die Geraden nicht.)

**Was die Fläche zeigt.** Schneidest du sie bei festem a durch, erhältst du eine einzelne Kurve, so wie die goldene Linie. Stellst du den Regler weiter, wandert dieser Schnitt nach hinten oder nach vorne, und die Kurve verformt sich stetig. Kein Graph der Schar steht für sich allein: Benachbarte Werte von a liefern fast gleiche Kurven. So erkennst du, ab welchem a sich die Form grundsätzlich ändert. Hier geschieht das bei a = 0: Für a ≤ 0 gibt es keinen Berg und kein Tal, für a > 0 beides.

**Extrempunkte.** Die [[ableitung|Ableitung]] nach x ist f′(x) = 3x² − a. An einem [[extrempunkt|Extrempunkt]] ist die Tangente waagrecht, also f′(x) = 0. Das gibt 3x² = a.

<ul><li>a > 0: zwei Lösungen x = ±√(a/3). Links von −√(a/3) ist f′ positiv, dazwischen negativ, rechts davon wieder positiv. Der Graph steigt, fällt, steigt: links ein Hochpunkt, rechts ein Tiefpunkt.</li><li>a < 0: f′(x) = 3x² − a ist immer positiv. Der Graph steigt überall, es gibt keinen Extrempunkt.</li><li>a = 0: f′(x) = 3x² ist nur bei x = 0 null und sonst positiv. Die Ableitung wechselt das Vorzeichen nicht. Dort ist ein [[sattelpunkt|Sattelpunkt]], kein Extrempunkt.</li></ul>

Vergleich aus dem Alltag: Ein Weg führt bergauf, ist an einer Stelle kurz eben und führt dann wieder bergauf. Dort ist weder ein Gipfel noch eine Senke.

**Warum laufen die Punkte zusammen?** Wird a kleiner, rückt ±√(a/3) gegen 0. Der Hochpunkt liegt immer weniger hoch über dem Tiefpunkt: Berg und Tal werden flacher und verschmelzen bei a = 0.

**Warum eine Ortskurve?** Jeder Extrempunkt hängt von a ab. Man fragt aber nur, **wo** die Punkte liegen, egal zu welchem a. Darum drückt man a durch x aus (a = 3x²) und setzt in f_a(x) ein. Der Parameter fällt heraus.`,
    zh: `**参数与变量。** 对函数族中某一个确定的函数来说，a 是固定的数，只有 x 在变。换一个函数时 a 才改变。把两者一起看，每一对 (x, a) 对应一个值：这就是一个曲面。固定 x，函数值对 a 是一次的。因此曲面在 a 方向上由**直线**组成。当 x = 0 时，这条直线的高度始终为 0：所有图像都经过原点。（图中四角处过大的数值被削平了，那里看不出直线。）

**曲面告诉我们什么。** 固定 a 切一刀，就得到一条单独的曲线，比如那条金色线。移动滑块，这个截面向后或向前移动，曲线连续地变形。函数族中没有哪条图像是孤立的：相邻的 a 值给出几乎相同的曲线。这样就能看出从哪个 a 起形状发生本质变化。这里发生在 a = 0：当 a ≤ 0 时既没有山丘也没有凹谷，当 a > 0 时两者都有。

**极值点。** 对 x 的[[ableitung]]是 f′(x) = 3x² − a。在[[extrempunkt]]处切线水平，即 f′(x) = 0，得到 3x² = a。

<ul><li>a > 0：两个解 x = ±√(a/3)。在 −√(a/3) 左边 f′ 为正，两点之间为负，右边又为正。图像先升、后降、再升：左边是极大值点，右边是极小值点。</li><li>a < 0：f′(x) = 3x² − a 恒为正。图像处处上升，没有极值点。</li><li>a = 0：f′(x) = 3x² 只在 x = 0 处为零，其余处为正。导数不变号。那里是[[sattelpunkt]]，不是极值点。</li></ul>

生活中的比方：一条路一直上坡，在某处短暂变平，然后继续上坡。那里既不是山顶，也不是谷底。

**两个点为什么会汇合？** a 变小时，±√(a/3) 向 0 靠拢。极大值点比极小值点高出得越来越少：山丘和凹谷越来越平，在 a = 0 处融合在一起。

**为什么会有轨迹曲线？** 每个极值点都依赖于 a。但现在只问这些点**在哪里**，不管属于哪个 a。所以用 x 表示 a（a = 3x²），再代入 f_a(x)，参数就消掉了。`,
    en: `**Parameter and variable.** For one particular function of the family, a is a fixed number and only x runs. a changes only when you switch to another function. Looking at both together, every pair (x, a) has a value: a surface. If you keep x fixed, the value depends linearly on a. So in the a-direction the surface is made of **straight lines**. At x = 0 this line is always at height 0: all graphs pass through the origin. (The picture cuts off very large values flat at the corners, so you do not see the straight lines there.)

**What the surface shows.** Cut it at a fixed a and you get one single curve, like the golden line. Move the slider and this cut wanders to the back or to the front, and the curve changes shape continuously. No graph of the family stands on its own: neighbouring values of a give almost the same curves. That way you can see from which a on the shape changes fundamentally. Here that happens at a = 0: for a ≤ 0 there is no hill and no valley, for a > 0 there are both.

**Extreme points.** The [[ableitung|derivative]] with respect to x is f′(x) = 3x² − a. At an [[extrempunkt|extremum]] the tangent is horizontal, so f′(x) = 0. This gives 3x² = a.

<ul><li>a > 0: two solutions x = ±√(a/3). Left of −√(a/3), f′ is positive, in between negative, to the right positive again. The graph rises, falls, rises: a maximum on the left, a minimum on the right.</li><li>a < 0: f′(x) = 3x² − a is always positive. The graph rises everywhere and has no extreme point.</li><li>a = 0: f′(x) = 3x² is zero only at x = 0 and positive elsewhere. The derivative does not change sign. There is a [[sattelpunkt|saddle point]] there, not an extreme point.</li></ul>

Everyday comparison: a path goes uphill, is briefly level at one spot and then goes uphill again. That spot is neither a summit nor a hollow.

**Why do the points run together?** As a gets smaller, ±√(a/3) moves towards 0. The maximum is less and less high above the minimum: hill and valley get flatter and merge at a = 0.

**Why a locus?** Every extreme point depends on a. But now we only ask **where** the points lie, no matter for which a. So we express a through x (a = 3x²) and substitute into f_a(x). The parameter drops out.`
  },
  formula: {
    intro: {
      de: 'So kommst du in drei Schritten zur [[ortskurve|Ortskurve]]: ableiten und null setzen, nach a auflösen, in die Funktion einsetzen.',
      zh: '三步得到[[ortskurve]]：求导并令其为零，解出 a，代入原函数。',
      en: 'Three steps lead to the [[ortskurve|locus]]: differentiate and set to zero, solve for a, substitute into the function.'
    },
    eq: 'x_E = ±√(a/3)    a = 3x²    y = x³ − 3x² · x = −2x³',
    read: {
      de: 'x E gleich plus minus Wurzel aus a Drittel; daraus a gleich drei x Quadrat; eingesetzt: y gleich minus zwei x hoch drei.',
      zh: 'x E 等于正负根号下三分之 a；于是 a 等于三 x 的平方；代入得 y 等于负二 x 的立方。',
      en: 'x E equals plus or minus the square root of a over three; hence a equals three x squared; substituted: y equals minus two x cubed.'
    },
    symbols: [
      ['a', { de: 'Parameter; fest für jeden einzelnen Graphen', zh: '参数；对每一条图像是固定的', en: 'parameter; fixed for each single graph' }],
      ['x_E', { de: 'x-Koordinate eines Extrempunkts (nur für a > 0)', zh: '极值点的横坐标（仅当 a > 0）', en: 'x-coordinate of an extreme point (only for a > 0)' }],
      ['y', { de: 'y-Koordinate dieses Punkts, also f_a(x_E)', zh: '该点的纵坐标，即 f_a(x_E)', en: 'y-coordinate of this point, that is f_a(x_E)' }]
    ],
    example: {
      de: `Für a = 3 ist x_E = ±√1 = ±1. Der Tiefpunkt: f₃(1) = 1 − 3 = −2. Probe mit der Ortskurve: −2 · 1³ = −2. Der Hochpunkt: f₃(−1) = −1 + 3 = 2, und −2 · (−1)³ = 2. Beide Punkte liegen auf der blauen Kurve.`,
      zh: `当 a = 3 时，x_E = ±√1 = ±1。极小值点：f₃(1) = 1 − 3 = −2。用轨迹曲线检验：−2 · 1³ = −2。极大值点：f₃(−1) = −1 + 3 = 2，而 −2 · (−1)³ = 2。两个点都在蓝色曲线上。`,
      en: `For a = 3, x_E = ±√1 = ±1. The minimum: f₃(1) = 1 − 3 = −2. Check with the locus: −2 · 1³ = −2. The maximum: f₃(−1) = −1 + 3 = 2, and −2 · (−1)³ = 2. Both points lie on the blue curve.`
    },
    deeper: {
      de: `**Art des Extremums mit der zweiten Ableitung:** f″(x) = 6x. Für a > 0 ist bei x = +√(a/3) f″ > 0 (Tiefpunkt), bei x = −√(a/3) f″ < 0 (Hochpunkt).

**Punktsymmetrie:** f_a(−x) = −f_a(x). Darum liegen Hoch- und Tiefpunkt spiegelbildlich zum Ursprung. Dort liegt für jedes a der Wendepunkt, die Steigung ist f′(0) = −a.

**Nullstellen:** x³ − a·x = x · (x² − a) = 0 liefert x = 0 und für a > 0 zusätzlich x = ±√a.`,
      zh: `**用二阶导数判断极值类型：** f″(x) = 6x。当 a > 0 时，在 x = +√(a/3) 处 f″ > 0（极小值点），在 x = −√(a/3) 处 f″ < 0（极大值点）。

**中心对称：** f_a(−x) = −f_a(x)。所以极大值点和极小值点关于原点对称。对任意 a，原点都是拐点，该处斜率为 f′(0) = −a。

**零点：** x³ − a·x = x · (x² − a) = 0 给出 x = 0，当 a > 0 时还有 x = ±√a。`,
      en: `**Type of extremum with the second derivative:** f″(x) = 6x. For a > 0, at x = +√(a/3), f″ > 0 (minimum); at x = −√(a/3), f″ < 0 (maximum).

**Point symmetry:** f_a(−x) = −f_a(x). So maximum and minimum are mirror images through the origin. For every a the inflection point is there, with slope f′(0) = −a.

**Zeros:** x³ − a·x = x · (x² − a) = 0 gives x = 0 and, for a > 0, also x = ±√a.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Wo f′(x) = 0 ist, liegt immer ein Extrempunkt.“', zh: '“f′(x) = 0 的地方一定有极值点。”', en: '"Wherever f′(x) = 0 there is always an extreme point."' },
      fix: {
        de: 'f′(x) = 0 ist nur **notwendig**. Entscheidend ist, ob f′ dort das Vorzeichen wechselt. Bei f(x) = x³ ist f′(0) = 0, aber f′ bleibt links und rechts positiv: Sattelpunkt.',
        zh: 'f′(x) = 0 只是**必要条件**。关键在于 f′ 在那里是否变号。对 f(x) = x³，f′(0) = 0，但 f′ 在两侧都为正：是鞍点。',
        en: 'f′(x) = 0 is only **necessary**. What matters is whether f′ changes sign there. For f(x) = x³, f′(0) = 0, but f′ stays positive on both sides: a saddle point.'
      }
    },
    {
      claim: { de: '„a ist auch eine Variable, also muss ich a mit ableiten.“', zh: '“a 也是变量，所以求导时要对 a 一起求。”', en: '"a is a variable too, so I must differentiate it as well."' },
      fix: {
        de: 'Du leitest nach **x** ab. Dabei ist a eine feste Zahl wie 3: Die Ableitung von −a·x ist −a.',
        zh: '这里是对 **x** 求导。此时 a 是像 3 一样的固定数：−a·x 的导数是 −a。',
        en: 'You differentiate with respect to **x**. Then a is a fixed number like 3: the derivative of −a·x is −a.'
      }
    },
    {
      claim: { de: '„Die Ortskurve ist einer der Graphen der Schar.“', zh: '“轨迹曲线是函数族中的某一条图像。”', en: '"The locus is one of the graphs of the family."' },
      fix: {
        de: 'Die Ortskurve y = −2x³ verbindet Extrempunkte **verschiedener** Graphen. Sie hat nicht die Form x³ − a·x, denn vor x³ steht −2 statt 1.',
        zh: '轨迹曲线 y = −2x³ 连接的是**不同**图像上的极值点。它不具有 x³ − a·x 的形式，因为 x³ 前面是 −2 而不是 1。',
        en: 'The locus y = −2x³ joins extreme points of **different** graphs. It does not have the form x³ − a·x, because the coefficient of x³ is −2 instead of 1.'
      }
    },
    {
      claim: { de: '„Jeder Punkt der Kurve y = −2x³ ist ein Extrempunkt der Schar.“', zh: '“曲线 y = −2x³ 上的每个点都是函数族的极值点。”', en: '"Every point of the curve y = −2x³ is an extreme point of the family."' },
      fix: {
        de: 'Der Ursprung nicht. Er gehört zu x = 0, also a = 3x² = 0, und dort ist nur ein Sattelpunkt. Zur Ortskurve der Extrempunkte gehört nur x ≠ 0.',
        zh: '原点不是。它对应 x = 0，即 a = 3x² = 0，而那里只是鞍点。极值点的轨迹只包括 x ≠ 0 的部分。',
        en: 'The origin is not. It belongs to x = 0, so a = 3x² = 0, and there is only a saddle point. The locus of extreme points includes only x ≠ 0.'
      }
    }
  ],
  life: {
    de: `**Tarife:** Kostet jede Einheit gleich viel und ändert sich nur die Grundgebühr, bilden die Kostengeraden eine Schar paralleler Geraden.

**Wurfbahnen:** Wirft man ohne Luftwiderstand mit gleicher Geschwindigkeit unter verschiedenen schrägen Winkeln (nicht senkrecht nach oben), ist der Winkel der Parameter einer Schar von Parabeln.

**Technik:** Wer ein Bauteil entwirft, variiert oft eine Größe und vergleicht die Kurven, etwa um zu sehen, ab welchem Wert ein Maximum verschwindet.

In der nächsten Lektion **„Die Umkehrfunktion: Spiegeln an y = x“** wird ein Graph an der Geraden y = x gespiegelt, und du siehst, wann dabei wieder eine Funktion entsteht.`,
    zh: `**收费标准：** 如果每个单位价格相同，只是月租不同，那么费用直线就组成一族平行直线。

**抛体轨迹：** 不计空气阻力，以相同速度、不同的倾斜角度（不是竖直向上）抛出，抛射角就是一族抛物线的参数。

**技术：** 设计零件的人常常改变某一个量并比较曲线，例如看从哪个值起最大值会消失。

下一课 **“反函数：关于 y = x 的反射”** 会把图像关于直线 y = x 翻折，你会看到什么时候得到的仍是一个函数。`,
    en: `**Tariffs:** if every unit costs the same and only the basic fee changes, the cost lines form a family of parallel lines.

**Projectile paths:** throwing without air resistance at the same speed but at different slanted angles (not straight up), the angle is the parameter of a family of parabolas.

**Engineering:** someone designing a part often varies one quantity and compares the curves, for instance to see from which value on a maximum disappears.

In the next lesson **"The inverse function: reflecting in y = x"** a graph is reflected in the line y = x, and you see when the result is again a function.`
  },
  quiz: [
    {
      q: { de: 'Welche Extrempunkte hat f_a(x) = x³ − a·x für a = 12?', zh: '当 a = 12 时，f_a(x) = x³ − a·x 有哪些极值点？', en: 'Which extreme points does f_a(x) = x³ − a·x have for a = 12?' },
      options: [
        { de: 'H(−2 | 16) und T(2 | −16)', zh: 'H(−2 | 16) 和 T(2 | −16)', en: 'H(−2 | 16) and T(2 | −16)' },
        { de: 'H(−4 | −16) und T(4 | 16)', zh: 'H(−4 | −16) 和 T(4 | 16)', en: 'H(−4 | −16) and T(4 | 16)' },
        { de: 'H(2 | −16) und T(−2 | 16)', zh: 'H(2 | −16) 和 T(−2 | 16)', en: 'H(2 | −16) and T(−2 | 16)' }
      ],
      answer: 0,
      explain: { de: 'x = ±√(12/3) = ±2. f(2) = 8 − 24 = −16 und f(−2) = 16. Probe: −2 · 2³ = −16.', zh: 'x = ±√(12/3) = ±2。f(2) = 8 − 24 = −16，f(−2) = 16。检验：−2 · 2³ = −16。', en: 'x = ±√(12/3) = ±2. f(2) = 8 − 24 = −16 and f(−2) = 16. Check: −2 · 2³ = −16.' }
    },
    {
      q: { de: 'Für welches a hat der Graph von f_a(x) = x³ − a·x im Ursprung die Steigung −6?', zh: 'a 取何值时，f_a(x) = x³ − a·x 的图像在原点处的斜率为 −6？', en: 'For which a does the graph of f_a(x) = x³ − a·x have slope −6 at the origin?' },
      options: [
        { de: 'a = 6', zh: 'a = 6', en: 'a = 6' },
        { de: 'a = −6', zh: 'a = −6', en: 'a = −6' },
        { de: 'a = 2', zh: 'a = 2', en: 'a = 2' }
      ],
      answer: 0,
      explain: { de: 'f′(x) = 3x² − a, also f′(0) = −a. Aus −a = −6 folgt a = 6.', zh: 'f′(x) = 3x² − a，所以 f′(0) = −a。由 −a = −6 得 a = 6。', en: 'f′(x) = 3x² − a, so f′(0) = −a. From −a = −6 follows a = 6.' }
    },
    {
      q: { de: 'Auf welcher Kurve liegen die Tiefpunkte der Schar g_a(x) = x² − 2a·x (a beliebig reell)?', zh: '函数族 g_a(x) = x² − 2a·x（a 为任意实数）的极小值点位于哪条曲线上？', en: 'On which curve do the minima of the family g_a(x) = x² − 2a·x lie (a any real number)?' },
      options: [
        { de: 'y = −x²', zh: 'y = −x²', en: 'y = −x²' },
        { de: 'y = x²', zh: 'y = x²', en: 'y = x²' },
        { de: 'y = −2x', zh: 'y = −2x', en: 'y = −2x' }
      ],
      answer: 0,
      explain: { de: 'g′(x) = 2x − 2a = 0 ergibt x = a, also a = x. Einsetzen: y = x² − 2x · x = −x².', zh: 'g′(x) = 2x − 2a = 0 得 x = a，即 a = x。代入：y = x² − 2x · x = −x²。', en: 'g′(x) = 2x − 2a = 0 gives x = a, so a = x. Substitute: y = x² − 2x · x = −x².' }
    }
  ],
  ledger: [
    { v: 0.58, calc: () => Math.sqrt(1 / 3), note: 'x of extrema, a = 1' },
    { v: 0.38, calc: () => { const x = Math.sqrt(1 / 3); return -(x ** 3 - x); }, note: 'y of extrema, a = 1' },
    { v: 0.71, calc: () => Math.sqrt(1.5 / 3), note: 'x of extrema, a = 1.5' },
    { v: 0.71, calc: () => { const x = Math.sqrt(0.5); return -(x ** 3 - 1.5 * x); }, note: 'y of extrema, a = 1.5' },
    { v: 1, calc: () => Math.sqrt(3 / 3), note: 'x of extrema, a = 3' },
    { v: 2, calc: () => -(1 - 3), note: 'y of extrema, a = 3' },
    { v: 2, calc: () => Math.sqrt(12 / 3), note: 'quiz 1: x' },
    { v: 16, calc: () => -(2 ** 3 - 12 * 2), note: 'quiz 1: y' },
    { v: 24, calc: () => 12 * 2, note: 'quiz 1: a times x' },
    { v: 1.5, calc: () => 1.5, note: 'slider value of a in the table' }
  ]
});
