/* N-D03 · Wissen: Eulers Formel / 欧拉公式 / Euler's formula */
Lab.deep({
  id: 'N-D03',
  lead: {
    de: 'Die [[exponentialfunktion|e-Funktion]] mit imaginärem Exponenten wächst nicht, sie **dreht**: e^(it) = cos t + i · sin t ist der Punkt auf dem Einheitskreis mit dem Winkel t. Trägt man t als dritte Achse auf, entsteht eine Schraube, deren Schatten die Kosinus- und die Sinuskurve sind.',
    zh: '指数为虚数时，[[exponentialfunktion]]不再增长，而是在**旋转**：e^(it) = cos t + i · sin t 是单位圆上辐角为 t 的点。把 t 画成第三条轴，就得到一条螺旋线，它的影子正是余弦曲线和正弦曲线。',
    en: 'The [[exponentialfunktion]] with an imaginary exponent does not grow, it **turns**: e^(it) = cos t + i · sin t is the point on the unit circle at the angle t. With t as a third axis you get a helix whose shadows are the cosine and the sine curve.'
  },
  seen: {
    de: `Zuerst stand der Parameter t fest auf π/4: Ein violetter Zeiger der Länge 1 zeigt schräg zwischen die Richtungen 1 und i, und die Anzeige nennt e^(it) = 0,71 + 0,71i. Vorne–hinten ist der Realteil, oben–unten der Imaginärteil, nach rechts läuft t.

Dann hast du mit dem Regler „Parameter t“ t von 0 an vergrößert, bis e^(it) = i war: bei t = π/2, der Zeiger steht senkrecht nach oben. Bei t = π zeigt er genau nach hinten, auf −1. Der Regler springt in Schritten von π/12. Die Anzeige nennt zum Beispiel:

<table><tr><th>t</th><th>t ≈</th><th>e^(it)</th></tr><tr><td>π/4</td><td>0,79</td><td>0,71 + 0,71i</td></tr><tr><td>π/2</td><td>1,57</td><td>i</td></tr><tr><td>π</td><td>3,14</td><td>−1</td></tr><tr><td>3π/2</td><td>4,71</td><td>−i</td></tr><tr><td>2π</td><td>6,28</td><td>1</td></tr></table>

Schließlich hast du „Schatten auf Boden und Rückwand“ eingeschaltet. Auf der Rückwand liegt eine rote Kurve: die [[sinus|Sinuskurve]]. Auf dem Boden liegt eine blaue: die [[kosinus|Kosinuskurve]]. Zwei Punkte auf diesen Kurven laufen mit der Spitze des Zeigers mit. Bei t = 2π war der Zeiger genau einmal herum. Der Regler reicht bis 4π, also für zwei Umläufe.`,
    zh: `一开始，参数 t 固定在 π/4：一根长度为 1 的紫色指针斜斜地指在 1 和 i 两个方向之间，读数显示 e^(it) = 0.71 + 0.71i。前后方向是实部，上下方向是虚部，t 向右增大。

接着你用滑块“参数 t”从 0 开始增大 t，直到 e^(it) = i：这时 t = π/2，指针竖直向上。t = π 时它正指向后方，即 −1。滑块每一步是 π/12。读数例如：

<table><tr><th>t</th><th>t ≈</th><th>e^(it)</th></tr><tr><td>π/4</td><td>0.79</td><td>0.71 + 0.71i</td></tr><tr><td>π/2</td><td>1.57</td><td>i</td></tr><tr><td>π</td><td>3.14</td><td>−1</td></tr><tr><td>3π/2</td><td>4.71</td><td>−i</td></tr><tr><td>2π</td><td>6.28</td><td>1</td></tr></table>

最后你打开了“地面和后墙上的影子”。后墙上是一条红色曲线：[[sinus]]曲线。地面上是一条蓝色曲线：[[kosinus]]曲线。曲线上的两个点跟着指针的尖端一起移动。t = 2π 时指针恰好转了一圈。滑块最大到 4π，也就是两圈。`,
    en: `At first the parameter t was fixed at π/4: a violet pointer of length 1 points diagonally between the directions 1 and i, and the readout says e^(it) = 0.71 + 0.71i. Front–back is the real part, up–down the imaginary part, t runs to the right.

Then you used the slider "Parameter t" to increase t from 0 until e^(it) = i: at t = π/2 the pointer stands straight up. At t = π it points straight back, to −1. The slider moves in steps of π/12. The readout gives, for example:

<table><tr><th>t</th><th>t ≈</th><th>e^(it)</th></tr><tr><td>π/4</td><td>0.79</td><td>0.71 + 0.71i</td></tr><tr><td>π/2</td><td>1.57</td><td>i</td></tr><tr><td>π</td><td>3.14</td><td>−1</td></tr><tr><td>3π/2</td><td>4.71</td><td>−i</td></tr><tr><td>2π</td><td>6.28</td><td>1</td></tr></table>

Finally you switched on "Shadows on floor and back wall". On the back wall lies a red curve: the [[sinus]] curve. On the floor lies a blue one: the [[kosinus]] curve. Two points on these curves move along with the tip of the pointer. At t = 2π the pointer had gone round exactly once. The slider goes up to 4π, that is two turns.`
  },
  why: {
    de: `Was soll „e hoch eine imaginäre Zahl“ überhaupt heißen? „e mal sich selbst, i-mal“ ergibt keinen Sinn. Man braucht eine Eigenschaft der e-Funktion, die sich übertragen lässt. Für reelles k gilt: f(t) = e^(kt) ist die Funktion mit **f′(t) = k · f(t)** und f(0) = 1. Die [[ableitung|Änderungsrate]] ist also immer k-mal der aktuelle Wert. Genau das verlangen wir jetzt für k = i.

**Die Bildidee.** z(t) sei der Ort eines Punktes in der [[gauss_ebene|Zahlenebene]] zur Zeit t. Die Gleichung z′ = i · z sagt: Die Geschwindigkeit ist der Ortszeiger, mit i multipliziert, also um 90° gedreht und gleich lang. Wer sich immer quer zu seinem Ortszeiger bewegt, kommt dem Ursprung weder näher noch ferner. Der Punkt startet bei 1, bleibt im Abstand 1 und läuft mit dem Tempo 1 auf dem Einheitskreis. Nach der Zeit t hat er den Bogen t zurückgelegt, und das ist gerade der Winkel t im Bogenmaß.

**Der Beweis.** Leite g(t) = cos t + i · sin t ab: g′(t) = −sin t + i · cos t = i · (cos t + i · sin t) = i · g(t). Außerdem ist g(0) = 1. Gibt es noch eine andere solche Funktion z? Bilde w(t) = z(t) · (cos t − i · sin t). Mit der Produktregel und z′ = i · z:

w′ = i · z · (cos t − i · sin t) + z · (−sin t − i · cos t) = z · (i · cos t + sin t − sin t − i · cos t) = 0.

Also ist w konstant gleich w(0) = 1. Multipliziert man beide Seiten mit g(t) und beachtet (cos t − i · sin t) · g(t) = cos² t + sin² t = 1, so folgt z(t) = g(t). Es gibt nur diese eine Funktion, und deshalb nennt man sie e^(it).

**Warum eine Schraube?** Der Punkt (t | cos t | sin t) kreist, während er gleichmäßig nach rechts rückt, ähnlich wie eine Kante auf einer Wendeltreppe. Ein Schatten lässt eine Koordinate weg: Auf dem Boden fehlt die Höhe, es bleiben t und cos t. Auf der Rückwand fehlt die Tiefe, es bleiben t und sin t.

**Zurück zu e^(iπ).** Nach der Zeit π hat der Punkt genau den halben Kreisumfang zurückgelegt. Er startete bei 1 und steht nun gegenüber, bei −1. Umgestellt heißt das e^(iπ) + 1 = 0: Fünf grundlegende Zahlen, 0, 1, e, i und π, stehen in einer einzigen Gleichung. Das Geheimnisvolle daran ist also nur eine halbe Drehung.`,
    zh: `“e 的虚数次方”到底是什么意思？“e 自乘 i 次”毫无意义。需要找到指数函数的一条可以推广的性质。对实数 k，f(t) = e^(kt) 是满足 **f′(t) = k · f(t)** 且 f(0) = 1 的函数。也就是说，[[ableitung]]总是当前值的 k 倍。现在我们对 k = i 提出同样的要求。

**图像上的想法。** 设 z(t) 是时刻 t 时[[gauss_ebene]]上一个点的位置。方程 z′ = i · z 表示：速度等于位置指针乘以 i，即转过 90°、长度相同。一个总是沿着垂直于位置指针方向运动的点，离原点既不会更近，也不会更远。它从 1 出发，距离保持为 1，以速率 1 在单位圆上运动。经过时间 t，它走过的弧长是 t，这正是弧度制下的角 t。

**证明。** 对 g(t) = cos t + i · sin t 求导：g′(t) = −sin t + i · cos t = i · (cos t + i · sin t) = i · g(t)。并且 g(0) = 1。会不会还有另一个这样的函数 z？令 w(t) = z(t) · (cos t − i · sin t)。用乘积法则和 z′ = i · z：

w′ = i · z · (cos t − i · sin t) + z · (−sin t − i · cos t) = z · (i · cos t + sin t − sin t − i · cos t) = 0。

所以 w 是常数，恒等于 w(0) = 1。两边乘以 g(t)，并注意 (cos t − i · sin t) · g(t) = cos² t + sin² t = 1，就得到 z(t) = g(t)。这样的函数只有一个，所以把它记作 e^(it)。

**为什么是螺旋线？** 点 (t | cos t | sin t) 一边转圈，一边匀速向右移动，就像旋转楼梯上台阶的边缘。影子相当于去掉一个坐标：地面上没有高度，只剩 t 和 cos t；后墙上没有深度，只剩 t 和 sin t。

**回到 e^(iπ)。** 经过时间 π，这个点恰好走过半个圆周。它从 1 出发，此时位于对面的 −1。移项得 e^(iπ) + 1 = 0：五个基本的数 0、1、e、i 和 π 出现在同一个等式里。它看似神秘，其实只是转了半圈。`,
    en: `What should "e to an imaginary number" even mean? "e times itself, i times" makes no sense. We need a property of the exponential function that can be carried over. For real k, f(t) = e^(kt) is the function with **f′(t) = k · f(t)** and f(0) = 1. So the [[ableitung]] is always k times the current value. We now demand exactly this for k = i.

**The picture.** Let z(t) be the position of a point in the [[gauss_ebene]] at time t. The equation z′ = i · z says: the velocity is the position pointer multiplied by i, that is turned by 90° and equally long. A point that always moves at right angles to its position pointer gets neither nearer to the origin nor further away. It starts at 1, stays at distance 1 and runs round the unit circle with speed 1. After the time t it has covered the arc t, and that is just the angle t in radians.

**The proof.** Differentiate g(t) = cos t + i · sin t: g′(t) = −sin t + i · cos t = i · (cos t + i · sin t) = i · g(t). Also g(0) = 1. Could there be another such function z? Form w(t) = z(t) · (cos t − i · sin t). With the product rule and z′ = i · z:

w′ = i · z · (cos t − i · sin t) + z · (−sin t − i · cos t) = z · (i · cos t + sin t − sin t − i · cos t) = 0.

So w is constant and equals w(0) = 1. Multiply both sides by g(t) and note that (cos t − i · sin t) · g(t) = cos² t + sin² t = 1: then z(t) = g(t). There is only this one function, and that is why it is called e^(it).

**Why a helix?** The point (t | cos t | sin t) circles while it moves steadily to the right, much like the edge of a step on a spiral staircase. A shadow drops one coordinate: on the floor the height is missing, leaving t and cos t. On the back wall the depth is missing, leaving t and sin t.

**Back to e^(iπ).** After the time π the point has covered exactly half the circumference. It started at 1 and now stands opposite, at −1. Rearranged this reads e^(iπ) + 1 = 0: five basic numbers, 0, 1, e, i and π, in one single equation. So the mystery is just half a turn.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen genügen: die Eulersche Formel und das Potenzgesetz, das für sie weiterhin gilt.',
      zh: '只需两个等式：欧拉公式，以及对它仍然成立的幂运算法则。',
      en: 'Two equations are enough: Euler\'s formula and the power law, which still holds for it.'
    },
    eq: 'e^(it) = cos t + i · sin t    e^(is) · e^(it) = e^(i(s + t))',
    read: {
      de: 'e hoch i t ist Kosinus t plus i Sinus t. Beim Multiplizieren werden die Winkel addiert.',
      zh: 'e 的 it 次方等于 cos t 加 i 乘 sin t。相乘时辐角相加。',
      en: 'e to the i t is cos t plus i sin t. When you multiply, the angles add.'
    },
    symbols: [
      ['t, s', { de: 'reelle Zahlen: Winkel im Bogenmaß (ohne Einheit)', zh: '实数：弧度制的角（无单位）', en: 'real numbers: angles in radians (no unit)' }],
      ['i', { de: '[[imaginaere_einheit|imaginäre Einheit]] mit i² = −1', zh: '[[imaginaere_einheit]]，i² = −1', en: '[[imaginaere_einheit]] with i² = −1' }],
      ['e^(it)', { de: '[[komplexe_zahl|komplexe Zahl]] mit dem Betrag 1', zh: '模为 1 的[[komplexe_zahl]]', en: '[[komplexe_zahl]] of modulus 1' }]
    ],
    example: {
      de: `Bei t = π/4 zeigt die Anzeige 0,71 + 0,71i; exakt ist das (√2/2) · (1 + i). Quadrieren:

(√2/2)² · (1 + i)² = 1/2 · (1 + 2i − 1) = **i**.

Das Potenzgesetz sagt dasselbe ohne Rechnung: e^(iπ/4) · e^(iπ/4) = e^(iπ/2) = i.`,
      zh: `t = π/4 时读数是 0.71 + 0.71i；精确值是 (√2/2) · (1 + i)。平方：

(√2/2)² · (1 + i)² = 1/2 · (1 + 2i − 1) = **i**。

用幂运算法则不用计算就能得到同样结果：e^(iπ/4) · e^(iπ/4) = e^(iπ/2) = i。`,
      en: `At t = π/4 the readout shows 0.71 + 0.71i; exactly this is (√2/2) · (1 + i). Squaring:

(√2/2)² · (1 + i)² = 1/2 · (1 + 2i − 1) = **i**.

The power law says the same without any calculation: e^(iπ/4) · e^(iπ/4) = e^(iπ/2) = i.`
    },
    deeper: {
      de: `**Woher das Potenzgesetz kommt:** (cos s + i · sin s) · (cos t + i · sin t) = (cos s · cos t − sin s · sin t) + i · (sin s · cos t + cos s · sin t). Nach den Additionstheoremen ist das cos(s + t) + i · sin(s + t).

**Reihen:** e^x = 1 + x + x²/2! + x³/3! + … Setzt man x = it ein, sind die Potenzen von i der Reihe nach 1, i, −1, −i. Die Glieder ohne i bilden die Reihe von cos t, die mit i die Reihe von sin t.`,
      zh: `**幂运算法则从哪里来：** (cos s + i · sin s) · (cos t + i · sin t) = (cos s · cos t − sin s · sin t) + i · (sin s · cos t + cos s · sin t)。由两角和公式，它就是 cos(s + t) + i · sin(s + t)。

**级数：** e^x = 1 + x + x²/2! + x³/3! + …。代入 x = it，i 的各次幂依次为 1、i、−1、−i。不含 i 的项组成 cos t 的级数，含 i 的项组成 sin t 的级数。`,
      en: `**Where the power law comes from:** (cos s + i · sin s) · (cos t + i · sin t) = (cos s · cos t − sin s · sin t) + i · (sin s · cos t + cos s · sin t). By the angle addition formulas this is cos(s + t) + i · sin(s + t).

**Series:** e^x = 1 + x + x²/2! + x³/3! + … Put in x = it: the powers of i are in turn 1, i, −1, −i. The terms without i form the series of cos t, those with i the series of sin t.`
    }
  },
  mistakes: [
    {
      claim: { de: '„e^(it) wird mit wachsendem t immer größer, wie jede e-Funktion.“', zh: '“和其他指数函数一样，t 越大，e^(it) 就越大。”', en: '"e^(it) keeps getting bigger as t grows, like every exponential function."' },
      fix: {
        de: 'Das gilt für e^(kt) mit reellem k > 0. Bei imaginärem Exponenten ist der Betrag für jedes reelle t gleich 1, weil cos² t + sin² t = 1. Nur der Winkel wächst.',
        zh: '这只对实数 k > 0 的 e^(kt) 成立。指数是纯虚数时，对任意实数 t 模都等于 1，因为 cos² t + sin² t = 1。增大的只是辐角。',
        en: 'That holds for e^(kt) with real k > 0. With an imaginary exponent the modulus is 1 for every real t, because cos² t + sin² t = 1. Only the angle grows.'
      }
    },
    {
      claim: { de: '„Ein halber Kreis sind 180°, also ist e^(i · 180) = −1.“', zh: '“半圈是 180°，所以 e^(i · 180) = −1。”', en: '"Half a circle is 180°, so e^(i · 180) = −1."' },
      fix: {
        de: 't steht im Bogenmaß: Die halbe Drehung gehört zu t = π ≈ 3,14. Die Zahl t = 180 ist kein ungerades Vielfaches von π, also ist e^(i · 180) nicht −1.',
        zh: 't 用弧度表示：半圈对应 t = π ≈ 3.14。数 t = 180 不是 π 的奇数倍，所以 e^(i · 180) 不等于 −1。',
        en: 't is in radians: half a turn belongs to t = π ≈ 3.14. The number t = 180 is not an odd multiple of π, so e^(i · 180) is not −1.'
      }
    },
    {
      claim: { de: '„Aus e^(it) = 1 folgt t = 0.“', zh: '“由 e^(it) = 1 可以推出 t = 0。”', en: '"From e^(it) = 1 it follows that t = 0."' },
      fix: {
        de: 'Nach jeder vollen Umdrehung ist der Zeiger wieder bei 1: für t = 0, ±2π, ±4π, … Die Funktion hat die [[periode]] 2π. Anders als die reelle e-Funktion ist sie daher nicht eindeutig umkehrbar.',
        zh: '每转完整一圈，指针又回到 1：t = 0、±2π、±4π……这个函数的[[periode]]是 2π。所以它和实指数函数不同，不能唯一地求反函数。',
        en: 'After every full turn the pointer is at 1 again: for t = 0, ±2π, ±4π, … The function has the [[periode]] 2π. So unlike the real exponential function it cannot be inverted uniquely.'
      }
    },
    {
      claim: { de: '„Die Schraube selbst ist eine Sinuskurve.“', zh: '“螺旋线本身就是一条正弦曲线。”', en: '"The helix itself is a sine curve."' },
      fix: {
        de: 'Die Schraube ist eine Raumkurve, sie liegt in keiner Ebene. Erst ihr Schatten ist eine ebene Welle: senkrecht auf die Rückwand die Sinuskurve, senkrecht auf den Boden die Kosinuskurve.',
        zh: '螺旋线是一条空间曲线，不在任何一个平面内。它的影子才是平面上的波形：垂直投到后墙上是正弦曲线，垂直投到地面上是余弦曲线。',
        en: 'The helix is a curve in space, it does not lie in any plane. Only its shadow is a flat wave: straight onto the back wall the sine curve, straight onto the floor the cosine curve.'
      }
    }
  ],
  life: {
    de: `**Wechselstrom:** In der Elektrotechnik stellt man eine sinusförmige Spannung als Schatten eines rotierenden Zeigers dar und rechnet mit e^(iωt) (dort oft j statt i geschrieben). Die Spannung selbst ist reell; die komplexe Zahl ist ein Rechenwerkzeug, das Phasenverschiebungen zu einfachen Drehungen macht.

**Signale:** Die Fourieranalyse zerlegt ein Signal, etwa einen Klang, in Schwingungen verschiedener Frequenz. Man schreibt sie gern als kreisende Zeiger e^(iωt).

In der nächsten Lektion „Das Betragsgebirge und der Fundamentalsatz der Algebra“ erkundest du den Betrag |f(z)| eines Polynoms als Landschaft über der Zahlenebene und suchst ihre tiefsten Punkte.`,
    zh: `**交流电：** 电工学里把正弦电压看作一根旋转指针的影子，用 e^(iωt) 来计算（那里常用 j 代替 i）。电压本身是实数；复数只是计算工具，它把相位差变成了简单的旋转。

**信号：** 傅里叶分析把一个信号（比如一段声音）分解成不同频率的振动，常常写成转圈的指针 e^(iωt)。

下一课“模的山地图与代数基本定理”里，你将探索由多项式的模 |f(z)| 在复平面上方形成的一片地形，并寻找它的最低点。`,
    en: `**Alternating current:** electrical engineering treats a sinusoidal voltage as the shadow of a rotating pointer and calculates with e^(iωt) (often written with j instead of i there). The voltage itself is real; the complex number is a calculating tool that turns phase shifts into simple rotations.

**Signals:** Fourier analysis splits a signal, such as a sound, into oscillations of different frequencies. They are often written as circling pointers e^(iωt).

In the next lesson, "The modulus landscape and the fundamental theorem of algebra", you explore the modulus |f(z)| of a polynomial as a landscape above the number plane and look for its lowest points.`
  },
  quiz: [
    {
      q: { de: 'Welchen Wert hat e^(i · 5π/2)?', zh: 'e^(i · 5π/2) 等于多少？', en: 'What is the value of e^(i · 5π/2)?' },
      options: [
        { de: 'i', zh: 'i', en: 'i' },
        { de: '−i', zh: '−i', en: '−i' },
        { de: '1', zh: '1', en: '1' },
        { de: '−1', zh: '−1', en: '−1' }
      ],
      answer: 0,
      explain: { de: '5π/2 = 2π + π/2: eine volle Drehung und noch eine Vierteldrehung, also i.', zh: '5π/2 = 2π + π/2：转一整圈再转四分之一圈，所以是 i。', en: '5π/2 = 2π + π/2: one full turn and another quarter turn, so i.' }
    },
    {
      q: { de: 'Für welche t mit 0 ≤ t ≤ 4π gilt e^(it) = −1?', zh: '在 0 ≤ t ≤ 4π 中，哪些 t 使 e^(it) = −1？', en: 'For which t with 0 ≤ t ≤ 4π is e^(it) = −1?' },
      options: [
        { de: 't = π und t = 3π', zh: 't = π 和 t = 3π', en: 't = π and t = 3π' },
        { de: 'nur t = π', zh: '只有 t = π', en: 'only t = π' },
        { de: 't = π und t = 2π', zh: 't = π 和 t = 2π', en: 't = π and t = 2π' },
        { de: 't = 2π und t = 4π', zh: 't = 2π 和 t = 4π', en: 't = 2π and t = 4π' }
      ],
      answer: 0,
      explain: { de: 'Bei π steht der Zeiger auf −1, nach einer weiteren vollen Drehung (3π) wieder. Bei 2π und 4π steht er auf 1.', zh: 't = π 时指针指向 −1，再转一整圈（3π）又回到那里。t = 2π 和 4π 时指针指向 1。', en: 'At π the pointer is at −1, and again after one more full turn (3π). At 2π and 4π it is at 1.' }
    },
    {
      q: { de: 'Man projiziert die Schraube parallel zur t-Achse auf eine Ebene senkrecht zu dieser Achse. Was entsteht?', zh: '沿 t 轴方向把螺旋线平行投影到垂直于该轴的平面上。得到什么？', en: 'The helix is projected parallel to the t axis onto a plane perpendicular to that axis. What appears?' },
      options: [
        { de: 'der Einheitskreis', zh: '单位圆', en: 'the unit circle' },
        { de: 'eine Sinuskurve', zh: '一条正弦曲线', en: 'a sine curve' },
        { de: 'eine Kosinuskurve', zh: '一条余弦曲线', en: 'a cosine curve' },
        { de: 'eine einzelne Strecke', zh: '一条线段', en: 'a single line segment' }
      ],
      answer: 0,
      explain: { de: 'Dabei fällt die Koordinate t weg, es bleiben (cos t | sin t): alle Punkte des Einheitskreises.', zh: '这时去掉的是坐标 t，剩下 (cos t | sin t)：单位圆上的所有点。', en: 'The coordinate t drops out, leaving (cos t | sin t): all the points of the unit circle.' }
    }
  ],
  ledger: [
    { v: 0.71, calc: () => Math.cos(Math.PI / 4), note: 'cos π/4 = sin π/4 (readout, k = 3)' },
    { v: 0.79, calc: () => Math.PI / 4, note: 't = π/4' },
    { v: 1.57, calc: () => Math.PI / 2, note: 't = π/2' },
    { v: 3.14, calc: () => Math.PI, note: 't = π' },
    { v: 4.71, calc: () => 3 * Math.PI / 2, note: 't = 3π/2' },
    { v: 6.28, calc: () => 2 * Math.PI, note: 't = 2π' }
  ]
});
