/* N-D02 · Wissen: Multiplikation als Drehstreckung / 乘法：旋转加伸缩 / Multiplication as rotation and stretching */
Lab.deep({
  id: 'N-D02',
  lead: {
    de: 'Wer eine [[komplexe_zahl|komplexe Zahl]] z mit w multipliziert, **dreht** den Pfeil von z um den Winkel von w und **streckt** ihn mit dem Betrag von w. Beträge werden multipliziert, Winkel werden addiert.',
    zh: '把[[komplexe_zahl]] z 乘以 w，就是把 z 的箭头**旋转** w 的辐角，再按 w 的模**伸缩**。模相乘，辐角相加。',
    en: 'Multiplying a [[komplexe_zahl|complex number]] z by w **rotates** the arrow of z through the angle of w and **stretches** it by the modulus of w. Moduli are multiplied, angles are added.'
  },
  seen: {
    de: `In der Gaußschen Zahlenebene ist jede Zahl ein Pfeil vom Nullpunkt aus. Du kannst ihn durch Real- und Imaginärteil beschreiben oder durch seine Länge r (den Betrag) und seinen Winkel φ zur positiven reellen Achse – das sind [[polarkoordinaten]]. Der gestrichelte oder dünne Kreis im Labor ist der Einheitskreis mit dem Radius 1.

**Multiplikation mit i.** z = 2 + i hat den Betrag 2,24 und den Winkel 26,6°. Mit w = i (r = 1, φ = 90°) zeigte das Labor z · w = −1 + 2i: derselbe Betrag 2,24, aber der Winkel 116,6°. Das sind genau 90° mehr.

**Ein Ziel treffen.** Bei z = 2i sollte z · w = −3 herauskommen. z hat den Betrag 2 und den Winkel 90°. Das Ziel hat den Betrag 3 und den Winkel 180°. Also braucht w den Betrag 1,5 und den Winkel 90°.

<table><tr><th>z</th><th>w</th><th>z · w</th><th>Betrag</th><th>Winkel</th></tr><tr><td>2 + i</td><td>i</td><td>−1 + 2i</td><td>2,24</td><td>116,6°</td></tr><tr><td>2i</td><td>1,5i</td><td>−3</td><td>3</td><td>180°</td></tr></table>

**Potenzen.** Danach hast du w, w², …, wⁿ als Punktkette gesehen. Bei r = 1 und φ = 60° landet w⁶ wieder auf der 1. Bei n = 8 war φ = 45° der kleinste positive Winkel mit w⁸ = 1: Die Punkte bilden ein regelmäßiges Achteck.

**Spiralen.** Mit r = 1,25, φ = 30° und n = 10 liefen die Punkte nach außen. Die Anzeige nannte für w¹⁰ den Betrag 9,31; die Punktkette in der 3D-Ebene endet schon bei w⁷, weil w⁸ außerhalb der Platte läge. Mit r = 0,75 spiralen die Potenzen nach innen, und w¹⁰ hat nur noch den Betrag 0,06.`,
    zh: `在复平面中，每个数都是一支从原点出发的箭头。你可以用实部和虚部描述它，也可以用它的长度 r（模）和它与正实轴的夹角 φ 来描述——这就是[[polarkoordinaten]]。实验里的虚线圆（或细线圆）是半径为 1 的单位圆。

**乘以 i。** z = 2 + i 的模为 2.24，辐角为 26.6°。取 w = i（r = 1，φ = 90°），实验显示 z · w = −1 + 2i：模仍是 2.24，辐角变为 116.6°，正好多了 90°。

**命中目标。** z = 2i 时要让 z · w = −3。z 的模为 2、辐角为 90°；目标的模为 3、辐角为 180°。所以 w 的模要为 1.5，辐角为 90°。

<table><tr><th>z</th><th>w</th><th>z · w</th><th>模</th><th>辐角</th></tr><tr><td>2 + i</td><td>i</td><td>−1 + 2i</td><td>2.24</td><td>116.6°</td></tr><tr><td>2i</td><td>1.5i</td><td>−3</td><td>3</td><td>180°</td></tr></table>

**幂。** 接着你看到了由 w, w², …, wⁿ 连成的点链。r = 1、φ = 60° 时，w⁶ 又回到 1。n = 8 时，使 w⁸ = 1 的最小正角是 φ = 45°：这些点构成正八边形。

**螺线。** r = 1.25、φ = 30°、n = 10 时，点向外走。读数给出 w¹⁰ 的模为 9.31；三维平面上的点链到 w⁷ 就结束了，因为 w⁸ 已落在底板之外。取 r = 0.75，幂沿螺线向内，w¹⁰ 的模只剩 0.06。`,
    en: `In the Gauss plane every number is an arrow starting at zero. You can describe it by real and imaginary part, or by its length r (the modulus) and its angle φ to the positive real axis – these are [[polarkoordinaten|polar coordinates]]. The dashed or thin circle in the lab is the unit circle with radius 1.

**Multiplying by i.** z = 2 + i has modulus 2.24 and angle 26.6°. With w = i (r = 1, φ = 90°) the lab showed z · w = −1 + 2i: the same modulus 2.24, but the angle 116.6°. That is exactly 90° more.

**Hitting a target.** With z = 2i you wanted z · w = −3. z has modulus 2 and angle 90°. The target has modulus 3 and angle 180°. So w needs modulus 1.5 and angle 90°.

<table><tr><th>z</th><th>w</th><th>z · w</th><th>modulus</th><th>angle</th></tr><tr><td>2 + i</td><td>i</td><td>−1 + 2i</td><td>2.24</td><td>116.6°</td></tr><tr><td>2i</td><td>1.5i</td><td>−3</td><td>3</td><td>180°</td></tr></table>

**Powers.** Then you saw w, w², …, wⁿ as a chain of points. With r = 1 and φ = 60°, w⁶ lands on 1 again. With n = 8, φ = 45° was the smallest positive angle with w⁸ = 1: the points form a regular octagon.

**Spirals.** With r = 1.25, φ = 30° and n = 10 the points ran outwards. The readout gave modulus 9.31 for w¹⁰; the chain of points in the 3D plane already ends at w⁷, because w⁸ would lie off the board. With r = 0.75 the powers spiral inwards, and w¹⁰ has modulus only 0.06.`
  },
  why: {
    de: `Der Schlüssel ist die Zahl i, die [[imaginaere_einheit|imaginäre Einheit]] mit i² = −1. Multipliziere eine beliebige Zahl z = a + b·i damit:

i · z = a·i + b·i² = −b + a·i.

Aus dem Punkt (a | b) wird (−b | a). Das ist derselbe Pfeil, um 90° gegen den Uhrzeigersinn gedreht: gleich lang und senkrecht zu vorher.

Nun sei w = r · (cos φ + i · sin φ). Mit dem Distributivgesetz folgt:

z · w = r · (cos φ · z + sin φ · i·z).

Jetzt hast du zwei gleich lange, senkrechte Pfeile: z und i·z. Sie bilden ein gedrehtes Achsenkreuz, in dem ein Schritt so lang ist wie z. Wer in diesem Kreuz cos φ Schritte entlang z und sin φ Schritte entlang i·z geht, landet auf dem Kreis mit dem Radius |z|, und zwar um φ weiter gedreht als z. So sind Sinus und Kosinus am Einheitskreis definiert. Der Faktor r streckt das Ergebnis noch. Fertig ist der Beweis: **erst um φ drehen, dann mit r strecken**.

Stell dir vor, du drehst ein Blatt mit einem aufgezeichneten Koordinatengitter um den Nullpunkt und vergrößerst es. Alle Pfeile machen dabei dieselbe Drehung und dieselbe Streckung mit. Genau das tut die Multiplikation mit w mit der ganzen Ebene.

**Potenzen** sind wiederholte Drehstreckungen. Startest du bei 1 und multiplizierst n-mal mit w, so entsteht der Betrag rⁿ und der Winkel n · φ. Damit wⁿ = 1 ist, muss rⁿ = 1 sein, also r = 1, und n · φ muss ein Vielfaches von 360° sein. Also ist φ = k · 360° : n. Für k = 0, 1, …, n − 1 gibt das n verschiedene Lösungen; danach wiederholen sie sich. Diese **n-ten Einheitswurzeln** teilen den Einheitskreis in n gleiche Bögen.`,
    zh: `关键在于 i，即满足 i² = −1 的[[imaginaere_einheit]]。把任意数 z = a + b·i 乘以它：

i · z = a·i + b·i² = −b + a·i。

点 (a | b) 变成了 (−b | a)。这是同一支箭头逆时针旋转 90°：长度相同，且与原来垂直。

现在设 w = r · (cos φ + i · sin φ)。由分配律得：

z · w = r · (cos φ · z + sin φ · i·z)。

这里有两支等长且互相垂直的箭头：z 和 i·z。它们构成一个转过了角度的坐标架，其中一步的长度就是 z 的长度。在这个坐标架里沿 z 走 cos φ 步、沿 i·z 走 sin φ 步，就落在半径为 |z| 的圆上，而且比 z 多转了 φ——正弦和余弦在单位圆上就是这样定义的。因子 r 再把结果伸缩。证明完成：**先旋转 φ，再伸缩 r 倍**。

可以想象把一张画好坐标网格的纸绕原点转动并放大：所有箭头都经历同样的旋转和同样的伸缩。乘以 w 对整个平面做的正是这件事。

**幂**就是重复进行的旋转伸缩。从 1 出发乘 n 次 w，模变为 rⁿ，辐角变为 n · φ。要使 wⁿ = 1，必须 rⁿ = 1，即 r = 1，并且 n · φ 是 360° 的整数倍，即 φ = k · 360° ÷ n。k = 0, 1, …, n − 1 给出 n 个不同的解，之后开始重复。这些 **n 次单位根**把单位圆分成 n 段等长的弧。`,
    en: `The key is the number i, the [[imaginaere_einheit|imaginary unit]] with i² = −1. Multiply any number z = a + b·i by it:

i · z = a·i + b·i² = −b + a·i.

The point (a | b) becomes (−b | a). That is the same arrow rotated by 90° anticlockwise: equally long and perpendicular to before.

Now let w = r · (cos φ + i · sin φ). The distributive law gives:

z · w = r · (cos φ · z + sin φ · i·z).

You now have two perpendicular arrows of equal length: z and i·z. They form a turned pair of axes in which one step is as long as z. If you go cos φ steps along z and sin φ steps along i·z in this frame, you land on the circle with radius |z|, turned φ further than z. This is how sine and cosine are defined on the unit circle. The factor r then stretches the result. The proof is complete: **rotate by φ, then stretch by r**.

Imagine turning a sheet with a coordinate grid drawn on it around zero and enlarging it. All arrows take part in the same rotation and the same stretching. That is exactly what multiplying by w does to the whole plane.

**Powers** are repeated rotations with stretching. Start at 1 and multiply n times by w: the modulus becomes rⁿ and the angle n · φ. For wⁿ = 1 you need rⁿ = 1, so r = 1, and n · φ must be a multiple of 360°. So φ = k · 360° / n. For k = 0, 1, …, n − 1 this gives n different solutions; after that they repeat. These **n-th roots of unity** cut the unit circle into n equal arcs.`
  },
  formula: {
    intro: {
      de: 'Für z, w ≠ 0 lassen sich Betrag und Winkel des Produkts direkt ablesen. Winkel, die sich um 360° unterscheiden, zählen als gleich.',
      zh: '当 z、w ≠ 0 时，可以直接读出乘积的模和辐角。相差 360° 的角看作相同。',
      en: 'For z, w ≠ 0 you can read off the modulus and angle of the product directly. Angles that differ by 360° count as equal.'
    },
    eq: '|z · w| = |z| · |w|    arg(z · w) = arg z + arg w    wⁿ = rⁿ · (cos nφ + i · sin nφ)',
    read: {
      de: 'Betrag von z mal w gleich Betrag z mal Betrag w. Argument des Produkts gleich Summe der Argumente. w hoch n hat den Betrag r hoch n und den Winkel n mal φ (Formel von de Moivre).',
      zh: 'z 乘 w 的模等于两个模之积。乘积的辐角等于两个辐角之和。w 的 n 次方，模为 r 的 n 次方，辐角为 n 乘 φ（棣莫弗公式）。',
      en: 'The modulus of z times w equals modulus z times modulus w. The argument of the product equals the sum of the arguments. w to the n has modulus r to the n and angle n times φ (de Moivre\'s formula).'
    },
    symbols: [
      ['z, w', { de: 'komplexe Zahlen', zh: '复数', en: 'complex numbers' }],
      ['|z|', { de: 'Betrag: Länge des Pfeils, |a + b·i| = √(a² + b²)', zh: '模：箭头的长度，|a + b·i| = √(a² + b²)', en: 'modulus: length of the arrow, |a + b·i| = √(a² + b²)' }],
      ['arg z', { de: 'Argument: Winkel zur positiven reellen Achse, gegen den Uhrzeigersinn (in °)', zh: '辐角：与正实轴的夹角，逆时针方向（单位 °）', en: 'argument: angle to the positive real axis, anticlockwise (in °)' }],
      ['r, φ', { de: 'Betrag und Winkel von w', zh: 'w 的模和辐角', en: 'modulus and angle of w' }],
      ['n', { de: 'natürliche Zahl (Exponent)', zh: '自然数（指数）', en: 'natural number (exponent)' }]
    ],
    example: {
      de: `z = 2 + i und w = i: |z| = √(2² + 1²) = √5 ≈ 2,24 und |w| = 1, also |z · w| ≈ **2,24**. Die Winkel: 26,6° + 90° = **116,6°**. Zur Probe: |−1 + 2i| = √5.

Potenz: Für r = 1,25, φ = 30°, n = 10 ist der Betrag 1,25¹⁰ ≈ **9,31** und der Winkel 10 · 30° = **300°**.`,
      zh: `z = 2 + i、w = i：|z| = √(2² + 1²) = √5 ≈ 2.24，|w| = 1，所以 |z · w| ≈ **2.24**。辐角：26.6° + 90° = **116.6°**。验算：|−1 + 2i| = √5。

幂：r = 1.25、φ = 30°、n = 10 时，模为 1.25¹⁰ ≈ **9.31**，辐角为 10 · 30° = **300°**。`,
      en: `z = 2 + i and w = i: |z| = √(2² + 1²) = √5 ≈ 2.24 and |w| = 1, so |z · w| ≈ **2.24**. The angles: 26.6° + 90° = **116.6°**. Check: |−1 + 2i| = √5.

Power: for r = 1.25, φ = 30°, n = 10 the modulus is 1.25¹⁰ ≈ **9.31** and the angle 10 · 30° = **300°**.`
    },
    deeper: {
      de: 'Zweiter Beweis mit den Additionstheoremen: (cos α + i·sin α) · (cos φ + i·sin φ) = (cos α cos φ − sin α sin φ) + i·(sin α cos φ + cos α sin φ) = cos(α + φ) + i·sin(α + φ). Die Beträge stehen als Faktoren davor und werden einfach multipliziert. Man kann die Rechnung auch umdrehen: Weil die Multiplikation eine Drehung ist, folgen aus ihr die Additionstheoreme.',
      zh: '用和角公式的第二种证明：(cos α + i·sin α) · (cos φ + i·sin φ) = (cos α cos φ − sin α sin φ) + i·(sin α cos φ + cos α sin φ) = cos(α + φ) + i·sin(α + φ)。两个模作为因子提在前面，直接相乘。反过来也可以：既然乘法就是旋转，由它就能推出和角公式。',
      en: 'A second proof with the addition formulas: (cos α + i·sin α) · (cos φ + i·sin φ) = (cos α cos φ − sin α sin φ) + i·(sin α cos φ + cos α sin φ) = cos(α + φ) + i·sin(α + φ). The moduli stand in front as factors and are simply multiplied. You can also read it backwards: since multiplication is a rotation, the addition formulas follow from it.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man multipliziert Realteil mit Realteil und Imaginärteil mit Imaginärteil.“', zh: '“实部乘实部，虚部乘虚部就行了。”', en: '"You multiply real part by real part and imaginary part by imaginary part."' },
      fix: {
        de: 'So rechnet man nur bei der Addition komponentenweise. Beim Produkt muss jeder Teil mit jedem multipliziert werden, und i² = −1: (2 + i) · i = 2i + i² = −1 + 2i.',
        zh: '只有加法才可以按分量分别计算。乘法要每一部分与每一部分相乘，并用 i² = −1：(2 + i) · i = 2i + i² = −1 + 2i。',
        en: 'Only addition works part by part. In a product every part must be multiplied by every part, with i² = −1: (2 + i) · i = 2i + i² = −1 + 2i.'
      }
    },
    {
      claim: { de: '„Beim Multiplizieren werden auch die Winkel multipliziert.“', zh: '“相乘时辐角也要相乘。”', en: '"When you multiply, the angles are multiplied too."' },
      fix: {
        de: 'Die Winkel werden **addiert**, nur die Beträge multipliziert. Bei i · i ergeben 90° + 90° = 180°, also −1. Gegenbeispiel zum Produkt: Bei 1 · i = i ist der Winkel 0° + 90° = 90°, während 0 · 90 nur 0° ergäbe.',
        zh: '辐角是**相加**的，只有模才相乘。i · i 的辐角是 90° + 90° = 180°，结果是 −1。“角度相乘”的反例：1 · i = i 的辐角是 0° + 90° = 90°，而 0 · 90 只会得到 0°。',
        en: 'Angles are **added**, only the moduli are multiplied. For i · i, 90° + 90° = 180°, giving −1. Counterexample to the product: in 1 · i = i the angle is 0° + 90° = 90°, whereas 0 · 90 would give 0°.'
      }
    },
    {
      claim: { de: '„Die Gleichung wⁿ = 1 hat nur die Lösung 1 (und vielleicht −1).“', zh: '“方程 wⁿ = 1 只有解 1（最多还有 −1）。”', en: '"The equation wⁿ = 1 only has the solution 1 (and perhaps −1)."' },
      fix: {
        de: 'Das gilt nur für reelle Zahlen. Komplex gibt es genau n Lösungen: die Ecken eines regelmäßigen n-Ecks auf dem Einheitskreis (ab n = 3), eine davon ist 1.',
        zh: '这只在实数范围内成立。在复数中恰好有 n 个解：单位圆上正 n 边形的顶点（n ≥ 3 时），其中一个是 1。',
        en: 'That is only true for real numbers. In the complex numbers there are exactly n solutions: the corners of a regular n-gon on the unit circle (for n ≥ 3), one of them being 1.'
      }
    },
    {
      claim: { de: '„Multiplizieren macht Pfeile immer länger.“', zh: '“乘法总是让箭头变长。”', en: '"Multiplying always makes arrows longer."' },
      fix: {
        de: 'Es kommt auf |w| an. Bei |w| > 1 wird gestreckt, bei |w| = 1 nur gedreht, bei |w| < 1 gestaucht – darum spiralen die Potenzen bei r = 0,75 nach innen.',
        zh: '这取决于 |w|。|w| > 1 时拉长，|w| = 1 时只旋转，|w| < 1 时缩短——所以 r = 0.75 时幂沿螺线向内。',
        en: 'It depends on |w|. For |w| > 1 the arrow is stretched, for |w| = 1 only rotated, for |w| < 1 shrunk – that is why the powers spiral inwards with r = 0.75.'
      }
    }
  ],
  life: {
    de: `**Computergrafik:** Einen Punkt in der Ebene um den Nullpunkt zu drehen, lässt sich als eine einzige komplexe Multiplikation schreiben – nützlich für Programme, die Bilder oder Figuren drehen.

**Elektrotechnik:** Bei sinusförmigem Wechselstrom rechnet man Spannungen und Ströme oft als komplexe Zahlen. Bei einer idealen Spule oder einem idealen Kondensator sind Spannung und Strom um 90° gegeneinander verschoben – im Rechnen steckt dafür ein Faktor i oder −i.

**Weiter:** In der nächsten Lektion „Eulers Formel: e hoch it als Schraube“ siehst du, wie cos t + i · sin t als e^(it) geschrieben wird – dann ist das Addieren der Winkel einfach ein Potenzgesetz.`,
    zh: `**计算机图形：** 让平面上一个点绕原点旋转，可以写成一次复数乘法——这对旋转图像或图形的程序很有用。

**电工技术：** 处理正弦交流电时，电压和电流常用复数表示。理想线圈或理想电容器上，电压和电流相差 90°——在计算中就体现为因子 i 或 −i。

**接下来：** 下一课《欧拉公式：e 的 it 次方是一条螺旋线》中，你会看到 cos t + i · sin t 如何写成 e^(it)——那时辐角相加就只是一条指数运算法则。`,
    en: `**Computer graphics:** rotating a point in the plane around zero can be written as a single complex multiplication – useful for programs that rotate pictures or figures.

**Electrical engineering:** with sinusoidal alternating current, voltages and currents are often calculated as complex numbers. In an ideal coil or an ideal capacitor, voltage and current are shifted by 90° – in the calculation this appears as a factor i or −i.

**Next:** in the next lesson "Euler's formula: e to the it as a helix" you will see how cos t + i · sin t is written as e^(it) – then adding the angles is simply a law of powers.`
  },
  quiz: [
    {
      q: { de: 'z hat den Betrag 4 und den Winkel 30°, w den Betrag 0,5 und den Winkel 60°. Was ist z · w?', zh: 'z 的模为 4、辐角为 30°，w 的模为 0.5、辐角为 60°。z · w 等于多少？', en: 'z has modulus 4 and angle 30°, w has modulus 0.5 and angle 60°. What is z · w?' },
      options: [
        { de: '2i', zh: '2i', en: '2i' },
        { de: '2', zh: '2', en: '2' },
        { de: '4,5i', zh: '4.5i', en: '4.5i' },
        { de: '−2', zh: '−2', en: '−2' }
      ],
      answer: 0,
      explain: { de: 'Beträge mal: 4 · 0,5 = 2. Winkel plus: 30° + 60° = 90°. Ein Pfeil der Länge 2 bei 90° ist 2i.', zh: '模相乘：4 × 0.5 = 2。辐角相加：30° + 60° = 90°。长度 2、指向 90° 的箭头就是 2i。', en: 'Multiply the moduli: 4 · 0.5 = 2. Add the angles: 30° + 60° = 90°. An arrow of length 2 at 90° is 2i.' }
    },
    {
      q: { de: 'Mit welcher Zahl w dreht man jeden Pfeil um 90° im Uhrzeigersinn, ohne seine Länge zu ändern?', zh: '用哪个数 w 相乘，能把每支箭头顺时针旋转 90° 而长度不变？', en: 'Which number w rotates every arrow by 90° clockwise without changing its length?' },
      options: [
        { de: 'w = −i', zh: 'w = −i', en: 'w = −i' },
        { de: 'w = i', zh: 'w = i', en: 'w = i' },
        { de: 'w = −1', zh: 'w = −1', en: 'w = −1' },
        { de: 'w = 1 − i', zh: 'w = 1 − i', en: 'w = 1 − i' }
      ],
      answer: 0,
      explain: { de: '−i hat den Betrag 1 und den Winkel 270°, das entspricht −90°. i dreht gegen den Uhrzeigersinn, −1 dreht um 180°, und 1 − i dreht nur um 45° im Uhrzeigersinn und streckt außerdem.', zh: '−i 的模为 1，辐角为 270°，相当于 −90°。i 是逆时针旋转，−1 旋转 180°，而 1 − i 只顺时针旋转 45°，并且还会伸缩。', en: '−i has modulus 1 and angle 270°, which equals −90°. i rotates anticlockwise, −1 rotates by 180°, and 1 − i only rotates by 45° clockwise and also stretches.' }
    },
    {
      q: { de: 'Wo liegen in der Gaußschen Zahlenebene alle Lösungen von w⁵ = 1?', zh: '在复平面中，w⁵ = 1 的全部解在哪里？', en: 'Where in the Gauss plane are all the solutions of w⁵ = 1?' },
      options: [
        { de: 'in den Ecken eines regelmäßigen Fünfecks auf dem Einheitskreis, eine Ecke bei 1', zh: '在单位圆上一个正五边形的顶点处，其中一个顶点在 1', en: 'at the corners of a regular pentagon on the unit circle, one corner at 1' },
        { de: 'nur im Punkt 1', zh: '只在点 1 处', en: 'only at the point 1' },
        { de: 'an fünf Stellen auf der reellen Achse', zh: '在实轴上的五个位置', en: 'at five places on the real axis' },
        { de: 'überall auf dem Einheitskreis', zh: '单位圆上处处都是', en: 'everywhere on the unit circle' }
      ],
      answer: 0,
      explain: { de: 'r⁵ = 1 gibt r = 1, und 5 · φ muss ein Vielfaches von 360° sein: φ = 0°, 72°, 144°, 216°, 288°.', zh: '由 r⁵ = 1 得 r = 1，5 · φ 必须是 360° 的整数倍：φ = 0°、72°、144°、216°、288°。', en: 'r⁵ = 1 gives r = 1, and 5 · φ must be a multiple of 360°: φ = 0°, 72°, 144°, 216°, 288°.' }
    }
  ],
  ledger: [
    { v: 2.24, calc: () => Math.hypot(2, 1), note: '|2 + i|' },
    { v: 26.6, calc: () => Math.atan2(1, 2) * 180 / Math.PI, note: 'arg(2 + i)' },
    { v: 116.6, calc: () => Math.atan2(2, -1) * 180 / Math.PI, note: 'arg(−1 + 2i)' },
    { v: 1.5, calc: () => 3 / 2, note: '|w| for target' },
    { v: 180, calc: () => 90 + 90, note: 'angle of −3' },
    { v: 9.31, calc: () => Math.pow(1.25, 10), note: '|w^10| at r = 1.25' },
    { v: 0.06, calc: () => Math.pow(0.75, 10), note: '|w^10| at r = 0.75' },
    { v: 300, calc: () => 10 * 30, note: 'angle of w^10' },
    { v: 45, calc: () => 360 / 8, note: 'smallest angle for w^8 = 1' },
    { v: 2, calc: () => 4 * 0.5, note: 'quiz 1 modulus' },
    { v: 4.5, calc: () => 4 + 0.5, note: 'quiz 1 wrong option' },
    { v: 270, calc: () => 360 - 90, note: 'arg(−i)' },
    { v: 72, calc: () => 360 / 5, note: 'quiz 3' },
    { v: 144, calc: () => 2 * 360 / 5, note: 'quiz 3' },
    { v: 216, calc: () => 3 * 360 / 5, note: 'quiz 3' },
    { v: 288, calc: () => 4 * 360 / 5, note: 'quiz 3' }
  ]
});
