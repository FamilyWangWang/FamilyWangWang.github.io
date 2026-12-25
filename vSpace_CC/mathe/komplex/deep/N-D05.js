/* N-D05 · Wissen: Wurzeln und die Riemannsche Fläche / 方根与黎曼面 / Roots and the Riemann surface */
Lab.deep({
  id: 'N-D05',
  lead: {
    de: 'In den [[komplexe_zahl|komplexen Zahlen]] hat die Gleichung zⁿ = w für jedes w ≠ 0 genau **n** Lösungen. Sie liegen als regelmäßiges n-Eck um den Nullpunkt (für n = 2 als zwei gegenüberliegende Punkte). Läuft w einmal um den Nullpunkt, geht eine Wurzel in die nächste über – die [[riemannsche_flaeche|Riemannsche Fläche]] macht daraus wieder eine eindeutige Funktion.',
    zh: '在[[komplexe_zahl]]中，方程 zⁿ = w 对每个 w ≠ 0 恰好有 **n** 个解。它们构成以原点为中心的正 n 边形（n = 2 时是两个相对的点）。当 w 绕原点转一圈时，一个根会变到下一个根——[[riemannsche_flaeche]]使它重新成为单值函数。',
    en: 'In the [[komplexe_zahl|complex numbers]] the equation zⁿ = w has exactly **n** solutions for every w ≠ 0. They form a regular n-gon around the origin (for n = 2, two opposite points). When w runs once round the origin, one root turns into the next – the [[riemannsche_flaeche|Riemann surface]] makes it a single-valued function again.'
  },
  seen: {
    de: `In der Ebene zeichnet das Labor beides zugleich ein: den roten Punkt **w** und die violetten **Lösungen** z. Zuerst war w = −4 und n = 2. Die Lösungen waren 2i und −2i: Betrag 2, Abstand 180°.

Dann hast du geraten, wo die Lösungen von z⁴ = −4 liegen, und es geprüft. Die Anzeige meldet: Wurzeln mit Betrag 1,41, Abstand 90°. Die vier Punkte 1 + i, −1 + i, −1 − i, 1 − i bilden ein Quadrat.

Danach stand w = 4 und n = 2 da, und die Sonde war schon einen halben Umlauf gelaufen. Der Regler **Umläufe um den Nullpunkt** führt die orange Sonde auf dem Kreis |z| = |w| herum. Der orange Ring ist die **mitgeführte Wurzel**: die Lösung, die du erhältst, wenn du sie ohne Sprung weiterverfolgst. Nach einem halben Umlauf stand sie bei 2i, nach einem ganzen bei −2, obwohl die Sonde wieder bei w = 4 war. Erst nach zwei Umläufen war sie zurück bei 2.

Mit n = 3 brauchte es drei Umläufe:

<table><tr><th>Umläufe</th><th>mitgeführte Wurzel</th></tr><tr><td>0</td><td>1,59</td></tr><tr><td>1</td><td>−0,79 + 1,37i</td></tr><tr><td>2</td><td>−0,79 − 1,37i</td></tr><tr><td>3</td><td>1,59</td></tr></table>

Über der Ebene schwebt die Fläche, die wie eine Wendeltreppe aus n Blättern gebaut ist. Die Sonde steigt auf ihr mit jedem Umlauf ein Stockwerk höher; nach n Umläufen ist sie wieder unten am Start.`,
    zh: `实验室在同一个平面上画出两样东西：红点 **w** 和紫色的**解** z。开始时 w = −4，n = 2。解是 2i 和 −2i：模为 2，相隔 180°。

接着你猜测 z⁴ = −4 的解在哪里，然后做了验证。读数显示：根的模为 1.41，间隔 90°。四个点 1 + i、−1 + i、−1 − i、1 − i 构成一个正方形。

然后画面换成 w = 4、n = 2，探针已经走了半圈。滑块**绕原点的圈数**让橙色探针沿圆 |z| = |w| 运动。橙色圆环是**跟随的根**：也就是你不跳跃地连续追踪下去得到的那个解。走半圈后它在 2i，走满一圈后它在 −2，尽管探针又回到了 w = 4。绕两圈后它才回到 2。

当 n = 3 时需要三圈：

<table><tr><th>圈数</th><th>跟随的根</th></tr><tr><td>0</td><td>1.59</td></tr><tr><td>1</td><td>−0.79 + 1.37i</td></tr><tr><td>2</td><td>−0.79 − 1.37i</td></tr><tr><td>3</td><td>1.59</td></tr></table>

平面上方悬着一个像旋转楼梯一样、由 n 层组成的曲面。探针在上面每绕一圈就升高一层；绕 n 圈后又回到起点所在的那一层。`,
    en: `In one plane the lab draws two things at once: the red point **w** and the purple **solutions** z. At first w = −4 and n = 2. The solutions were 2i and −2i: modulus 2, spacing 180°.

Then you guessed where the solutions of z⁴ = −4 are, and checked it. The readout says: roots with modulus 1.41, spacing 90°. The four points 1 + i, −1 + i, −1 − i, 1 − i form a square.

Next the picture showed w = 4 and n = 2, with the probe already half a turn along. The slider **Turns round the origin** moves the orange probe along the circle |z| = |w|. The orange ring is the **root followed**: the solution you get when you track it continuously, without jumps. After half a turn it stood at 2i, after a whole turn at −2, although the probe was back at w = 4. Only after two turns was it back at 2.

With n = 3 it took three turns:

<table><tr><th>turns</th><th>root followed</th></tr><tr><td>0</td><td>1.59</td></tr><tr><td>1</td><td>−0.79 + 1.37i</td></tr><tr><td>2</td><td>−0.79 − 1.37i</td></tr><tr><td>3</td><td>1.59</td></tr></table>

Above the plane floats the surface, built like a spiral staircase of n sheets. On it the probe climbs one storey with every turn; after n turns it is back where it started.`
  },
  why: {
    de: `**Warum genau n Lösungen?** Schreibe z mit Betrag r und Winkel α. Beim Multiplizieren komplexer Zahlen werden die Beträge multipliziert und die Winkel addiert. Also hat zⁿ den Betrag rⁿ und den Winkel n · α.

Damit zⁿ = w gilt, muss rⁿ = |w| sein. Weil r eine nichtnegative reelle Zahl ist, gibt es genau ein solches r, nämlich ⁿ√|w|. Beim Winkel ist es anders: Winkel, die sich um ganze 360° unterscheiden, zeigen in dieselbe Richtung. Es genügt also, dass n · α = arg w + k · 360° mit einer ganzen Zahl k ist. Teilst du durch n, erhältst du α = (arg w + k · 360°)/n. Für k = 0, 1, …, n − 1 sind das n verschiedene Richtungen. Bei k = n kommt wieder die Richtung von k = 0 heraus. Mehr gibt es nicht.

**Warum ein regelmäßiges n-Eck?** Alle Lösungen haben denselben Abstand vom Nullpunkt, und benachbarte Winkel unterscheiden sich immer um 360° : n.

**Warum ist ihre Summe null?** Drehst du alle Lösungen um 360° : n, erhältst du dieselbe Menge. Die Summe S dreht sich dabei mit, muss aber gleich bleiben. Die einzige Zahl, die eine solche Drehung nicht verändert, ist 0.

**Warum wechselt die Wurzel?** Dreht sich w um den Winkel β, so dreht sich die stetig verfolgte Wurzel nur um β : n. Wie ein kleines Zahnrad, das ein n-mal so großes antreibt: Eine Runde von w ist für die Wurzel nur ein n-tel Runde. Deshalb kann man nicht für alle w ≠ 0 eine Wurzel so auswählen, dass sie sich überall stetig ändert: Nach einem Umlauf müsste sie am selben Wert ankommen, sie landet aber beim Nachbarn.

**Was leistet die Fläche?** Man merkt sich zu w zusätzlich, auf welchem Blatt man ist, also wie oft man schon herumgelaufen ist (gezählt bis n, dann von vorn). Auf dieser Fläche gehört zu jedem Punkt genau eine Wurzel, und sie ändert sich stetig. Oben ist das letzte Blatt wieder mit dem ersten verbunden. In diesem Treppenmodell über der Ebene lässt sich diese Verbindung nicht herstellen, ohne die anderen Blätter zu durchdringen; das Labor zeichnet deshalb am Saum nur graue Linien. Die gedachte Fläche selbst hat keine solche Kreuzung.`,
    zh: `**为什么恰好有 n 个解？** 把 z 写成模 r 和辐角 α。复数相乘时模相乘、辐角相加。所以 zⁿ 的模是 rⁿ，辐角是 n · α。

要使 zⁿ = w，必须有 rⁿ = |w|。因为 r 是非负实数，这样的 r 只有一个，即 ⁿ√|w|。辐角则不同：相差整数个 360° 的角指向同一方向。所以只要 n · α = arg w + k · 360°（k 为整数）就行。除以 n 得到 α = (arg w + k · 360°)/n。k = 0, 1, …, n − 1 给出 n 个不同的方向。k = n 时又得到 k = 0 的方向。此外没有别的解。

**为什么是正 n 边形？** 所有解到原点的距离相同，而且相邻辐角总是相差 360° ÷ n。

**为什么它们之和为零？** 把所有解都旋转 360° ÷ n，得到的还是同一组数。它们的和 S 也跟着旋转，却又必须保持不变。经过这样的旋转仍不变的数只有 0。

**为什么根会换掉？** 当 w 转过角度 β 时，连续跟踪的根只转过 β ÷ n。好比一个小齿轮带动一个 n 倍大的齿轮：w 转一圈，根只转 n 分之一圈。因此无法对所有 w ≠ 0 选出一个处处连续变化的根：转一圈后它本应回到同一个值，却落到了相邻的根上。

**曲面起什么作用？** 除了 w 之外，还记下自己在哪一层，也就是已经绕了几圈（数到 n 就从头开始）。在这个曲面上，每个点恰好对应一个根，而且根连续变化。最上面一层又与第一层相连。在平面上方的这种楼梯模型中，要实现这个连接就必然穿过其他层，因此实验室在接缝处只画出灰线；抽象的曲面本身并没有这种交叉。`,
    en: `**Why exactly n solutions?** Write z with modulus r and angle α. When complex numbers are multiplied, moduli multiply and angles add. So zⁿ has modulus rⁿ and angle n · α.

For zⁿ = w you need rⁿ = |w|. Since r is a non-negative real number, there is exactly one such r, namely ⁿ√|w|. The angle is different: angles that differ by whole multiples of 360° point the same way. So it is enough that n · α = arg w + k · 360° with a whole number k. Dividing by n gives α = (arg w + k · 360°)/n. For k = 0, 1, …, n − 1 these are n different directions. At k = n you get the direction of k = 0 again. There are no others.

**Why a regular n-gon?** All solutions are equally far from the origin, and neighbouring angles always differ by 360° : n.

**Why is their sum zero?** Turn all solutions by 360° : n and you get the same set. The sum S turns along with them, yet must stay the same. The only number that such a rotation leaves unchanged is 0.

**Why does the root change?** When w turns through the angle β, the root tracked continuously turns only through β : n. Like a small gear driving one n times as big: one round of w is only an n-th of a round for the root. So you cannot choose one root for all w ≠ 0 that changes continuously everywhere: after one turn it would have to arrive at the same value, but it lands on its neighbour.

**What does the surface do?** Besides w you also remember which sheet you are on, that is, how often you have gone round (counting up to n, then starting again). On this surface every point has exactly one root, and it changes continuously. At the top the last sheet is joined to the first again. In this staircase model above the plane the joint cannot be made without passing through the other sheets, so the lab draws only grey lines at the seam. The abstract surface itself has no such crossing.`
  },
  formula: {
    intro: {
      de: 'Alle n Lösungen von zⁿ = w (w ≠ 0) lassen sich auf einmal hinschreiben:',
      zh: 'zⁿ = w（w ≠ 0）的全部 n 个解可以一次写出：',
      en: 'All n solutions of zⁿ = w (w ≠ 0) can be written down at once:'
    },
    eq: 'zₖ = ⁿ√|w| · (cos αₖ + i · sin αₖ)    αₖ = (arg w + k · 360°) / n',
    read: {
      de: 'z-k ist die n-te Wurzel aus dem Betrag von w, mal Kosinus alpha-k plus i mal Sinus alpha-k; alpha-k ist arg w plus k mal 360 Grad, geteilt durch n.',
      zh: 'z k 等于 w 的模开 n 次方，乘以 cos α k 加 i 乘 sin α k；α k 等于 arg w 加 k 乘 360 度，再除以 n。',
      en: 'z k equals the n-th root of the modulus of w, times cosine alpha k plus i times sine alpha k; alpha k is arg w plus k times 360 degrees, divided by n.'
    },
    symbols: [
      ['w', { de: 'gegebene komplexe Zahl, w ≠ 0', zh: '给定的复数，w ≠ 0', en: 'given complex number, w ≠ 0' }],
      ['n', { de: 'Wurzelexponent, natürliche Zahl ab 2', zh: '根指数，不小于 2 的自然数', en: 'root index, natural number from 2' }],
      ['|w|, arg w', { de: 'Betrag (Abstand zum Nullpunkt) und Winkel zur positiven reellen Achse', zh: '模（到原点的距离）和与正实轴的夹角', en: 'modulus (distance from the origin) and angle to the positive real axis' }],
      ['k', { de: 'Nummer der Lösung: 0, 1, …, n − 1', zh: '解的编号：0, 1, …, n − 1', en: 'number of the solution: 0, 1, …, n − 1' }]
    ],
    example: {
      de: `**z⁴ = −4:** |w| = 4, arg w = 180°. Betrag der Lösungen: ⁴√4 = √2 ≈ 1,41. Winkel: (180° + k · 360°)/4, also 45°, 135°, 225°, 315°. Zum Beispiel ist z₀ = 1 + i. Probe: (1 + i)² = 2i und (2i)² = −4.

**z³ = 4:** arg w = 0°, Betrag ³√4 ≈ 1,59, Winkel 0°, 120°, 240°. Das sind 1,59 und −0,79 ± 1,37i, genau die Werte aus der Tabelle.`,
      zh: `**z⁴ = −4：** |w| = 4，arg w = 180°。解的模：⁴√4 = √2 ≈ 1.41。辐角：(180° + k · 360°)/4，即 45°、135°、225°、315°。例如 z₀ = 1 + i。验算：(1 + i)² = 2i，(2i)² = −4。

**z³ = 4：** arg w = 0°，模 ³√4 ≈ 1.59，辐角 0°、120°、240°。即 1.59 和 −0.79 ± 1.37i，正是表中的数值。`,
      en: `**z⁴ = −4:** |w| = 4, arg w = 180°. Modulus of the solutions: ⁴√4 = √2 ≈ 1.41. Angles: (180° + k · 360°)/4, that is 45°, 135°, 225°, 315°. For example z₀ = 1 + i. Check: (1 + i)² = 2i and (2i)² = −4.

**z³ = 4:** arg w = 0°, modulus ³√4 ≈ 1.59, angles 0°, 120°, 240°. These are 1.59 and −0.79 ± 1.37i, exactly the values in the table.`
    },
    deeper: {
      de: 'Die Lösungen von zⁿ = 1 heißen **Einheitswurzeln**. Mit ζ = cos(360°/n) + i · sin(360°/n) sind sie 1, ζ, ζ², …, ζⁿ⁻¹. Kennst du **eine** Lösung z₀ von zⁿ = w, so sind alle anderen z₀ · ζᵏ, denn (z₀ · ζᵏ)ⁿ = z₀ⁿ · (ζⁿ)ᵏ = w. Daraus folgt auch die Summe: (1 + ζ + … + ζⁿ⁻¹) · (ζ − 1) = ζⁿ − 1 = 0, und wegen ζ ≠ 1 ist die erste Klammer 0.',
      zh: 'zⁿ = 1 的解叫做**单位根**。令 ζ = cos(360°/n) + i · sin(360°/n)，它们就是 1, ζ, ζ², …, ζⁿ⁻¹。只要知道 zⁿ = w 的**一个**解 z₀，其余的解就是 z₀ · ζᵏ，因为 (z₀ · ζᵏ)ⁿ = z₀ⁿ · (ζⁿ)ᵏ = w。由此也得到和为零：(1 + ζ + … + ζⁿ⁻¹) · (ζ − 1) = ζⁿ − 1 = 0，而 ζ ≠ 1，所以第一个括号等于 0。',
      en: 'The solutions of zⁿ = 1 are called **roots of unity**. With ζ = cos(360°/n) + i · sin(360°/n) they are 1, ζ, ζ², …, ζⁿ⁻¹. If you know **one** solution z₀ of zⁿ = w, all the others are z₀ · ζᵏ, because (z₀ · ζᵏ)ⁿ = z₀ⁿ · (ζⁿ)ᵏ = w. This also gives the sum: (1 + ζ + … + ζⁿ⁻¹) · (ζ − 1) = ζⁿ − 1 = 0, and since ζ ≠ 1 the first bracket is 0.'
    }
  },
  mistakes: [
    {
      claim: { de: '„√4 ist im Komplexen einfach 2 und −2 zugleich, also eine normale Funktion mit zwei Werten.“', zh: '“在复数中 √4 同时是 2 和 −2，所以它是一个有两个值的普通函数。”', en: '"In the complex numbers √4 is just 2 and −2 at once, so an ordinary function with two values."' },
      fix: {
        de: 'Eine Funktion ordnet jedem Argument genau einen Wert zu. Die Gleichung z² = 4 hat zwei Lösungen; eine „Wurzelfunktion“ entsteht erst, wenn man eine davon auswählt oder auf die Riemannsche Fläche geht. Das reelle Zeichen √4 = 2 meint die nichtnegative Wurzel.',
        zh: '函数给每个自变量恰好指定一个值。方程 z² = 4 有两个解；只有从中选定一个，或者转到黎曼面上，才得到“根函数”。实数记号 √4 = 2 指的是非负的那个根。',
        en: 'A function assigns exactly one value to each argument. The equation z² = 4 has two solutions; a “root function” arises only if you pick one of them or move to the Riemann surface. The real symbol √4 = 2 means the non-negative root.'
      }
    },
    {
      claim: { de: '„Eine vierte Potenz ist nie negativ, also hat z⁴ = −4 keine Lösung.“', zh: '“四次幂不可能是负数，所以 z⁴ = −4 无解。”', en: '"A fourth power is never negative, so z⁴ = −4 has no solution."' },
      fix: {
        de: 'Das gilt nur für reelle z. Komplexe Zahlen haben Winkel: Vier mal 45° ergibt 180°, also zeigt (1 + i)⁴ in die negative Richtung.',
        zh: '这只对实数 z 成立。复数有辐角：四个 45° 加起来是 180°，所以 (1 + i)⁴ 指向负方向。',
        en: 'That holds only for real z. Complex numbers have angles: four times 45° is 180°, so (1 + i)⁴ points in the negative direction.'
      }
    },
    {
      claim: { de: '„Die Höhe der Riemannschen Fläche ist der Wert der Wurzel.“', zh: '“黎曼面的高度就是根的值。”', en: '"The height of the Riemann surface is the value of the root."' },
      fix: {
        de: 'Die Höhe wächst mit dem Winkel, den w beim Herumlaufen zurückgelegt hat. Sie zeigt nur, auf welchem Blatt man ist. Den Wert der Wurzel zeigen der orange Ring und die Anzeige.',
        zh: '高度随 w 绕行累积的辐角增加，它只表示你在哪一层。根的值由橙色圆环和读数给出。',
        en: 'The height grows with the angle w has covered while going round. It only shows which sheet you are on. The value of the root is shown by the orange ring and the readout.'
      }
    },
    {
      claim: { de: '„Nach einem Umlauf von w ist auch die Wurzel wieder am Start.“', zh: '“w 绕一圈后，根也回到起点。”', en: '"After one turn of w the root is back at the start too."' },
      fix: {
        de: 'Umschließt der Weg den Nullpunkt einmal, dreht sich die Wurzel nur um 360° : n. Erst nach n Umläufen ist sie zurück. Ein kleiner geschlossener Weg, der den Nullpunkt nicht umschließt, bringt die Wurzel dagegen zurück.',
        zh: '如果路径绕原点一圈，根只转过 360° ÷ n，绕 n 圈后才回到原处。而一条不包围原点的小闭合路径，会让根回到原值。',
        en: 'If the path encircles the origin once, the root turns only through 360° : n. Only after n turns is it back. A small closed path that does not encircle the origin, however, does bring the root back.'
      }
    }
  ],
  life: {
    de: `**Wechselstromtechnik:** Beim Drehstrom sind die drei Spannungen um 120° gegeneinander verschoben. Als Zeiger gezeichnet sehen sie aus wie die drei Lösungen von z³ = 1 – und ihre Summe ist null, wenn alle drei gleich groß sind.

**Signalverarbeitung:** Die schnelle Fourier-Transformation, mit der Computer Klänge in Frequenzen zerlegen, rechnet mit Einheitswurzeln, also mit den Ecken regelmäßiger n-Ecke.

In der nächsten Lektion, „Die Riemannsche Zahlenkugel“, legst du die ganze komplexe Ebene auf eine Kugel und bekommst einen Platz für „unendlich“.`,
    zh: `**交流电技术：** 三相电的三个电压彼此相差 120°。画成相量，它们就像 z³ = 1 的三个解——当三者大小相等时，它们的和为零。

**信号处理：** 计算机把声音分解成频率所用的快速傅里叶变换，用的就是单位根，也就是正 n 边形的顶点。

下一课“黎曼球面”中，你将把整个复平面放到一个球面上，并为“无穷远”找到一个位置。`,
    en: `**AC technology:** in three-phase current the three voltages are shifted by 120° against one another. Drawn as phasors they look like the three solutions of z³ = 1 – and their sum is zero when all three are equally large.

**Signal processing:** the fast Fourier transform, with which computers split sounds into frequencies, calculates with roots of unity, that is with the corners of regular n-gons.

In the next lesson, “The Riemann sphere”, you lay the whole complex plane onto a sphere and get a place for “infinity”.`
  },
  quiz: [
    {
      q: { de: 'Wie viele komplexe Lösungen hat z⁶ = 1, und wie viele davon sind reell?', zh: 'z⁶ = 1 有多少个复数解，其中几个是实数？', en: 'How many complex solutions does z⁶ = 1 have, and how many of them are real?' },
      options: [
        { de: '6 Lösungen, davon 2 reell', zh: '6 个解，其中 2 个实数', en: '6 solutions, 2 of them real' },
        { de: '6 Lösungen, davon 1 reell', zh: '6 个解，其中 1 个实数', en: '6 solutions, 1 of them real' },
        { de: '2 Lösungen, beide reell', zh: '2 个解，都是实数', en: '2 solutions, both real' },
        { de: '6 Lösungen, alle reell', zh: '6 个解，全是实数', en: '6 solutions, all real' }
      ],
      answer: 0,
      explain: { de: 'Sechs Winkel im Abstand 60°, beginnend bei 0°. Auf der reellen Achse liegen nur 0° (z = 1) und 180° (z = −1).', zh: '六个辐角，间隔 60°，从 0° 开始。只有 0°（z = 1）和 180°（z = −1）落在实轴上。', en: 'Six angles 60° apart, starting at 0°. Only 0° (z = 1) and 180° (z = −1) lie on the real axis.' }
    },
    {
      q: { de: 'Bei n = 2 startet w = 9 und die mitgeführte Wurzel bei 3. w läuft dreimal um den Nullpunkt. Wo ist die Wurzel dann?', zh: 'n = 2，w 从 9 出发，跟随的根从 3 出发。w 绕原点转三圈。此时根在哪里？', en: 'With n = 2, w starts at 9 and the root followed at 3. w runs three times round the origin. Where is the root then?' },
      options: [
        { de: 'bei −3', zh: '在 −3', en: 'at −3' },
        { de: 'bei 3', zh: '在 3', en: 'at 3' },
        { de: 'bei 3i', zh: '在 3i', en: 'at 3i' },
        { de: 'bei −9', zh: '在 −9', en: 'at −9' }
      ],
      answer: 0,
      explain: { de: 'Die Wurzel dreht sich um 3 · 180° = 540°, das wirkt wie 180°. Aus 3 wird −3.', zh: '根转过 3 × 180° = 540°，效果等于 180°。3 变成 −3。', en: 'The root turns through 3 · 180° = 540°, which acts like 180°. So 3 becomes −3.' }
    },
    {
      q: { de: 'z = 2 + i ist eine Lösung von z⁴ = w. Welche Zahl ist ebenfalls eine Lösung?', zh: 'z = 2 + i 是 z⁴ = w 的一个解。下列哪个数也是解？', en: 'z = 2 + i is a solution of z⁴ = w. Which number is also a solution?' },
      options: [
        { de: '−1 + 2i', zh: '−1 + 2i', en: '−1 + 2i' },
        { de: '2 − i', zh: '2 − i', en: '2 − i' },
        { de: '1 + 2i', zh: '1 + 2i', en: '1 + 2i' },
        { de: '−2 + i', zh: '−2 + i', en: '−2 + i' }
      ],
      answer: 0,
      explain: { de: 'Die Lösungen gehen durch Drehung um 90°, also Multiplikation mit i, auseinander hervor: i · (2 + i) = −1 + 2i. Hier ist w = −7 + 24i; die anderen drei Zahlen ergeben in der vierten Potenz −7 − 24i.', zh: '各解由旋转 90°（即乘以 i）相互得到：i · (2 + i) = −1 + 2i。这里 w = −7 + 24i；另外三个数的四次幂是 −7 − 24i。', en: 'The solutions arise from one another by turning 90°, that is multiplying by i: i · (2 + i) = −1 + 2i. Here w = −7 + 24i; the fourth power of each of the other three numbers is −7 − 24i.' }
    }
  ],
  ledger: [
    { v: 1.41, calc: () => Math.pow(4, 1 / 4), note: 'modulus of the roots of z^4 = -4 (sim 2 decimals)' },
    { v: 1.59, calc: () => Math.cbrt(4), note: 'cube root of 4' },
    { v: 0.79, calc: () => -Math.cbrt(4) * Math.cos(2 * Math.PI / 3), note: 'real part (abs) of the other cube roots' },
    { v: 1.37, calc: () => Math.cbrt(4) * Math.sin(2 * Math.PI / 3), note: 'imaginary part (abs)' },
    { v: 180, calc: () => 360 / 2, note: 'spacing for n = 2' },
    { v: 90, calc: () => 360 / 4, note: 'spacing for n = 4' },
    { v: 45, calc: () => 180 / 4, note: 'first angle of z^4 = -4' },
    { v: 135, calc: () => (180 + 360) / 4, note: 'second angle' },
    { v: 225, calc: () => (180 + 720) / 4, note: 'third angle' },
    { v: 315, calc: () => (180 + 1080) / 4, note: 'fourth angle' },
    { v: 120, calc: () => 360 / 3, note: 'spacing for n = 3' },
    { v: 240, calc: () => 720 / 3, note: 'third angle of z^3 = 4' },
    { v: 540, calc: () => 3 * 180, note: 'quiz: root turn after 3 turns, n = 2' },
    { v: 24, calc: () => 4 * 2 * (4 - 1), note: 'quiz: imaginary part of (2+i)^4' },
    { v: 7, calc: () => -(2 ** 4 - 6 * 2 ** 2 + 1), note: 'quiz: real part (abs) of (2+i)^4' },
    { v: 60, calc: () => 360 / 6, note: 'quiz: spacing for n = 6' }
  ]
});
