/* F-C01 · Wissen: Riesenrad und Sinusfunktion / 摩天轮与正弦函数 / Ferris wheel and the sine function */
Lab.deep({
  id: 'F-C01',
  lead: {
    de: 'Dreht sich ein Rad gleichmäßig, dann geht die Höhe eines Punktes am Rand immer wieder auf und ab. Trägt man sie über der Zeit auf, entsteht eine [[sinusfunktion]]: **h(t) = M + R · sin(360° · t / T)**. Jede der drei Zahlen M, R und T hat im Graphen eine eigene Aufgabe.',
    zh: '轮子匀速转动时，轮边上一点的高度不断地上升、下降。把高度随时间画出来，就得到一个[[sinusfunktion]]：**h(t) = M + R · sin(360° · t / T)**。M、R、T 三个数在图像上各有自己的作用。',
    en: 'When a wheel turns evenly, the height of a point on its rim goes up and down again and again. Plot it against time and you get a [[sinusfunktion]]: **h(t) = M + R · sin(360° · t / T)**. Each of the three numbers M, R and T has its own job in the graph.'
  },
  seen: {
    de: `Das Riesenrad hatte den Radius R = 5 m, die Achse war M = 7 m hoch, eine Runde dauerte T = 40 s. Die rote Gondel startete rechts auf Achshöhe und fuhr nach oben. Mit „▶ Eine Runde“ hat sich das Rad gedreht, die Messlatte hat die Höhe angezeigt, und unten ist der Graph Punkt für Punkt entstanden:

<table><tr><th>t</th><th>Anteil der Runde</th><th>h</th></tr><tr><td>0 s</td><td>Start</td><td>7 m</td></tr><tr><td>5 s</td><td>ein Achtel</td><td>10,5 m</td></tr><tr><td>10 s</td><td>ein Viertel</td><td>12 m</td></tr><tr><td>20 s</td><td>die Hälfte</td><td>7 m</td></tr><tr><td>30 s</td><td>drei Viertel</td><td>2 m</td></tr><tr><td>40 s</td><td>eine ganze Runde</td><td>7 m</td></tr></table>

Danach hast du Rundenzeit T und Radius R verändert. Die letzte Runde blieb als gestrichelte Kurve zum Vergleich stehen. Bei T = 60 s ist der höchste Punkt erst nach 15 s erreicht und die Runde erst nach 60 s fertig, die Kurve geht aber weiterhin von 2 m bis 12 m. Bei R = 3 m reicht sie nur von 4 m bis 10 m. Die grün gestrichelte Mittellinie lag jedes Mal auf der Höhe der Achse.

Achte darauf: Auf dem Bildschirm läuft die Zeit zehnmal so schnell. Eine Runde mit T = 40 s dauert dort etwa 4 s. Wie lange das Rad „wirklich“ braucht, liest du an der Zeitachse ab.`,
    zh: `这座摩天轮半径 R = 5 m，轴高 M = 7 m，转一圈 T = 40 s。红色吊舱从右边与轴同高处出发，向上运动。按“▶ 转一圈”后，轮子转动，标尺显示高度，下面的图像一点一点画出来：

<table><tr><th>t</th><th>占一圈的几分之几</th><th>h</th></tr><tr><td>0 s</td><td>出发</td><td>7 m</td></tr><tr><td>5 s</td><td>八分之一</td><td>10.5 m</td></tr><tr><td>10 s</td><td>四分之一</td><td>12 m</td></tr><tr><td>20 s</td><td>一半</td><td>7 m</td></tr><tr><td>30 s</td><td>四分之三</td><td>2 m</td></tr><tr><td>40 s</td><td>整整一圈</td><td>7 m</td></tr></table>

接着你改变了转圈时间 T 和半径 R。上一圈会留下虚线供比较。T = 60 s 时，15 s 才到最高点，60 s 才转完一圈，但曲线仍在 2 m 到 12 m 之间。R = 3 m 时，曲线只在 4 m 到 10 m 之间。绿色虚线的中线每次都在轴的高度上。

注意：屏幕上的时间快了十倍，T = 40 s 的一圈在屏幕上大约只用 4 s。轮子“实际”用了多久，要从时间轴上读。`,
    en: `The Ferris wheel had radius R = 5 m, its hub was M = 7 m high, and one turn took T = 40 s. The red gondola started on the right at hub height, moving up. With "▶ One turn" the wheel turned, the measuring pole showed the height, and the graph below grew point by point:

<table><tr><th>t</th><th>share of a turn</th><th>h</th></tr><tr><td>0 s</td><td>start</td><td>7 m</td></tr><tr><td>5 s</td><td>one eighth</td><td>10.5 m</td></tr><tr><td>10 s</td><td>a quarter</td><td>12 m</td></tr><tr><td>20 s</td><td>one half</td><td>7 m</td></tr><tr><td>30 s</td><td>three quarters</td><td>2 m</td></tr><tr><td>40 s</td><td>a whole turn</td><td>7 m</td></tr></table>

Then you changed the turn time T and the radius R. The last turn stayed as a dashed curve for comparison. With T = 60 s the top is reached only after 15 s and the turn is finished only after 60 s, but the curve still goes from 2 m to 12 m. With R = 3 m it only goes from 4 m to 10 m. The green dashed midline was always at the height of the hub.

Note: on the screen time runs ten times as fast. A turn with T = 40 s takes about 4 s there. How long the wheel "really" needs is what you read on the time axis.`
  },
  why: {
    de: `**1. Aus Zeit wird Winkel.** Das Rad dreht sich gleichmäßig: in gleichen Zeiten um gleiche Winkel. In der Zeit T sind es 360°, in der Zeit t also der Anteil t / T davon: α = 360° · t / T.

**2. Aus Winkel wird Höhe.** Verbinde die Achse mit der Gondel und fälle von der Gondel das Lot auf die Waagerechte durch die Achse. Im ersten Viertel entsteht so ein rechtwinkliges Dreieck: Die Hypotenuse ist R, der Winkel an der Achse ist α, und die Gegenkathete ist das Lot. Nach der Definition des [[sinus|Sinus]] ist diese Höhe über der Achse R · sin(α).

**3. Über 90° hinaus.** Ein Dreieck hat keinen spitzen Winkel von 200°. Deshalb **legt man fest**: Ein Punkt startet rechts auf dem Kreis mit Radius 1 und dreht sich gegen den Uhrzeigersinn um α. Seine Höhe über der Mitte heißt sin(α), unterhalb der Mitte ist sie negativ. Unser Rad ist dieser Kreis, R-fach vergrößert. Darum passt R · sin(α) zu jeder Stelle.

**4. Vom Boden aus messen.** Zur Höhe über der Achse kommt die Höhe der Achse dazu: h = M + R · sin(α).

**Warum eine Welle und kein Zickzack?** Die Gondel läuft gleich schnell auf dem Kreis, aber nicht gleich schnell nach oben. Auf Achshöhe bewegt sie sich gerade senkrecht, ganz oben waagerecht. Darum steigt sie in den ersten 5 s um 3,5 m, in den nächsten 5 s nur noch um 1,5 m. Der Graph ist in der Mitte steil und oben und unten flach.

**Symmetrie:** Der Kreis ist links und rechts gleich. Deshalb hat die Gondel (T = 40 s) nach 5 s und nach 15 s dieselbe Höhe. Eine halbe Runde später ist sie genauso weit unter der Achse, wie sie vorher darüber war.

**Periode:** Nach der Zeit T ist der Winkel um 360° gewachsen. Die Gondel steht wieder am selben Ort, also ist h(t + T) = h(t).`,
    zh: `**1. 时间变成角度。** 轮子匀速转动：相等的时间转过相等的角。经过时间 T 转 360°，经过时间 t 就转其中的 t / T：α = 360° · t / T。

**2. 角度变成高度。** 把轴和吊舱连起来，再从吊舱向过轴的水平线作垂线。在第一个四分之一圈里，这样得到一个直角三角形：斜边是 R，轴处的角是 α，它的对边就是这条垂线。按照[[sinus]]的定义，吊舱高出轴的高度就是 R · sin(α)。

**3. 超过 90° 怎么办。** 直角三角形里没有 200° 的锐角。所以人们**规定**：在半径为 1 的圆上，一个点从最右边出发，逆时针转过角 α。它高出中心的高度叫做 sin(α)，在中心以下是负数。我们的轮子就是把这个圆放大 R 倍，所以 R · sin(α) 在任何位置都适用。

**4. 从地面量起。** 高出轴的部分，再加上轴本身的高度：h = M + R · sin(α)。

**为什么是波浪而不是锯齿？** 吊舱沿圆周走得一样快，但向上走得并不一样快。在轴的高度上，它正好竖直运动；在最高处则是水平运动。所以头 5 s 它上升 3.5 m，接下来的 5 s 只上升 1.5 m。图像在中间陡，在顶部和底部平缓。

**对称性：** 圆的左右两边一样。所以当 T = 40 s 时，5 s 和 15 s 时吊舱高度相同。再过半圈，它低于轴的距离正好等于之前高于轴的距离。

**周期：** 经过时间 T，角度增加了 360°。吊舱又回到同一个位置，所以 h(t + T) = h(t)。`,
    en: `**1. Time becomes an angle.** The wheel turns evenly: equal angles in equal times. In the time T it is 360°, so in the time t it is the share t / T of that: α = 360° · t / T.

**2. The angle becomes a height.** Join the hub to the gondola and drop a perpendicular from the gondola to the horizontal line through the hub. In the first quarter this gives a right-angled triangle: the hypotenuse is R, the angle at the hub is α, and the opposite side is that perpendicular. By the definition of the [[sinus]], this height above the hub is R · sin(α).

**3. Beyond 90°.** A right-angled triangle has no acute angle of 200°. So one **defines**: a point starts on the right of the circle of radius 1 and turns anticlockwise by α. Its height above the centre is called sin(α); below the centre it is negative. Our wheel is this circle enlarged R times, so R · sin(α) fits every position.

**4. Measure from the ground.** Add the height of the hub to the height above the hub: h = M + R · sin(α).

**Why a wave and not a zigzag?** The gondola moves along the circle at a steady speed, but not upwards at a steady speed. At hub height it is moving straight up or down, at the very top sideways. So in the first 5 s it rises by 3.5 m, in the next 5 s only by 1.5 m. The graph is steep in the middle and flat at the top and bottom.

**Symmetry:** the circle is the same on the left and the right. So with T = 40 s the gondola has the same height after 5 s and after 15 s. Half a turn later it is exactly as far below the hub as it was above it before.

**Period:** after the time T the angle has grown by 360°. The gondola is at the same place again, so h(t + T) = h(t).`
  },
  formula: {
    intro: {
      de: 'Die Formel setzt die Schritte von oben zusammen: erst den Winkel aus der Zeit, dann den Sinus, dann mal Radius und plus Achshöhe.',
      zh: '公式就是把上面几步合起来：先由时间算角度，再取正弦，然后乘半径、加轴高。',
      en: 'The formula puts the steps above together: first the angle from the time, then the sine, then times the radius and plus the hub height.'
    },
    eq: 'h(t) = M + R · sin(360° · t / T)',
    read: {
      de: 'h von t gleich M plus R mal Sinus von 360 Grad mal t durch T.',
      zh: 'h(t) 等于 M 加上 R 乘以 360 度乘 t 除以 T 的正弦。',
      en: 'h of t equals M plus R times the sine of 360 degrees times t over T.'
    },
    symbols: [
      ['h(t)', { de: 'Höhe der Gondel über dem Boden zur Zeit t, in m', zh: '时刻 t 吊舱离地面的高度，单位 m', en: 'height of the gondola above the ground at time t, in m' }],
      ['M', { de: 'Höhe der Achse in m: die Mittellinie des Graphen', zh: '轴的高度，单位 m：图像的中线', en: 'height of the hub in m: the midline of the graph' }],
      ['R', { de: 'Radius in m: die [[amplitude]]', zh: '半径，单位 m：即[[amplitude]]', en: 'radius in m: the [[amplitude]]' }],
      ['T', { de: 'Dauer einer Runde in s: die [[periode]]', zh: '转一圈的时间，单位 s：即[[periode]]', en: 'time for one turn in s: the [[periode]]' }],
      ['t', { de: 'Zeit seit dem Start auf Achshöhe (Fahrt nach oben), in s', zh: '从轴高处向上出发起经过的时间，单位 s', en: 'time since the start at hub height (moving up), in s' }]
    ],
    example: {
      de: `Mit M = 7 m, R = 5 m, T = 40 s:

t = 5 s: Winkel 360° · 5 / 40 = 45°, sin 45° ≈ 0,707, also h ≈ 7 m + 5 m · 0,707 ≈ **10,5 m**.

t = 30 s: Winkel 270°, sin 270° = −1, also h = 7 m − 5 m = **2 m**.

Langsameres Rad, T = 60 s, zur Zeit t = 50 s: Winkel 300°, sin 300° ≈ −0,866, also h ≈ 7 m − 4,33 m ≈ **2,7 m**.`,
      zh: `取 M = 7 m，R = 5 m，T = 40 s：

t = 5 s：角度 360° × 5 / 40 = 45°，sin 45° ≈ 0.707，所以 h ≈ 7 m + 5 m × 0.707 ≈ **10.5 m**。

t = 30 s：角度 270°，sin 270° = −1，所以 h = 7 m − 5 m = **2 m**。

转得慢一些的轮子，T = 60 s，在 t = 50 s 时：角度 300°，sin 300° ≈ −0.866，所以 h ≈ 7 m − 4.33 m ≈ **2.7 m**。`,
      en: `With M = 7 m, R = 5 m, T = 40 s:

t = 5 s: angle 360° · 5 / 40 = 45°, sin 45° ≈ 0.707, so h ≈ 7 m + 5 m · 0.707 ≈ **10.5 m**.

t = 30 s: angle 270°, sin 270° = −1, so h = 7 m − 5 m = **2 m**.

A slower wheel, T = 60 s, at t = 50 s: angle 300°, sin 300° ≈ −0.866, so h ≈ 7 m − 4.33 m ≈ **2.7 m**.`
    },
    deeper: {
      de: `**Rückwärts gefragt:** Wann ist die Gondel 9,5 m hoch (T = 40 s)? Aus 9,5 = 7 + 5 · sin(α) folgt sin(α) = 0,5. Im Kreis gibt es dafür zwei Stellen: α = 30° (rechts, aufwärts) und α = 150° (links, abwärts). Mit t = α / 360° · 40 s sind das t ≈ 3,3 s und t ≈ 16,7 s. In jeder weiteren Runde kommen 40 s dazu. Der Taschenrechner nennt mit sin⁻¹ nur die 30°, die zweite Lösung 180° − 30° findest du am Kreis.`,
      zh: `**反过来问：** 什么时候吊舱高 9.5 m（T = 40 s）？由 9.5 = 7 + 5 · sin(α) 得 sin(α) = 0.5。圆上有两个位置满足：α = 30°（右侧，上升中）和 α = 150°（左侧，下降中）。由 t = α / 360° × 40 s 得 t ≈ 3.3 s 和 t ≈ 16.7 s。以后每一圈再加 40 s。计算器按 sin⁻¹ 只给出 30°，第二个解 180° − 30° 要靠看圆找到。`,
      en: `**Asked backwards:** when is the gondola 9.5 m high (T = 40 s)? From 9.5 = 7 + 5 · sin(α) you get sin(α) = 0.5. There are two places on the circle: α = 30° (right, going up) and α = 150° (left, going down). With t = α / 360° · 40 s these are t ≈ 3.3 s and t ≈ 16.7 s. Each further turn adds 40 s. With sin⁻¹ the calculator only gives the 30°; you find the second solution 180° − 30° on the circle.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Nach der halben Zeit bis oben hat die Gondel auch die halbe Höhe geschafft.“', zh: '“到最高点所需时间过了一半，吊舱也就升了一半的高度。”', en: '"After half the time to the top, the gondola has also done half the climb."' },
      fix: {
        de: 'Die Höhe wächst nicht gleichmäßig. Von 7 m bis 12 m braucht die Gondel 10 s. Nach 5 s ist sie aber nicht bei 9,5 m, sondern schon bei etwa 10,5 m. Der Graph einer [[sinusfunktion]] ist keine Gerade.',
        zh: '高度并不是均匀增加的。从 7 m 到 12 m，吊舱用 10 s。但 5 s 时它不在 9.5 m，而是已经到了大约 10.5 m。[[sinusfunktion]]的图像不是直线。',
        en: 'The height does not grow evenly. From 7 m to 12 m the gondola needs 10 s. But after 5 s it is not at 9.5 m, it is already at about 10.5 m. The graph of a [[sinusfunktion]] is not a straight line.'
      }
    },
    {
      claim: { de: '„Dreht sich das Rad langsamer, wird die Kurve niedriger.“', zh: '“轮子转得慢，曲线就变低。”', en: '"If the wheel turns more slowly, the curve gets lower."' },
      fix: {
        de: 'Die Gondel kommt trotzdem ganz nach oben und ganz nach unten, sie braucht nur länger. Bei T = 60 s wird die Kurve in Zeitrichtung gestreckt. M und R, und damit 2 m und 12 m, bleiben gleich.',
        zh: '吊舱照样升到最高、降到最低，只是用时更长。T = 60 s 时曲线沿时间方向被拉长。M 和 R 不变，所以 2 m 和 12 m 也不变。',
        en: 'The gondola still gets right to the top and right to the bottom, it only takes longer. With T = 60 s the curve is stretched along the time axis. M and R, and so 2 m and 12 m, stay the same.'
      }
    },
    {
      claim: { de: '„Die Amplitude ist der Abstand vom tiefsten zum höchsten Punkt.“', zh: '“振幅就是最低点到最高点的距离。”', en: '"The amplitude is the distance from the lowest to the highest point."' },
      fix: {
        de: 'Die [[amplitude]] wird von der Mittellinie aus gemessen: R = 5 m. Der Abstand von 2 m bis 12 m ist 10 m, also doppelt so groß – das ist der Durchmesser des Rades.',
        zh: '[[amplitude]]是从中线量起的：R = 5 m。从 2 m 到 12 m 相距 10 m，是它的两倍——那是轮子的直径。',
        en: 'The [[amplitude]] is measured from the midline: R = 5 m. From 2 m to 12 m is 10 m, twice as much – that is the diameter of the wheel.'
      }
    },
    {
      claim: { de: '„sin(90) ist immer 1, egal wie der Rechner eingestellt ist.“', zh: '“不管计算器怎么设置，sin(90) 总是 1。”', en: '"sin(90) is always 1, however the calculator is set."' },
      fix: {
        de: 'Nur im Gradmodus. Im Bogenmaß (RAD) bedeutet 90 etwas ganz anderes, der Rechner zeigt etwa 0,894. Für unsere Formel mit 360° muss DEG eingestellt sein.',
        zh: '只有在角度制下才是。在弧度制（RAD）里，90 表示完全不同的角，计算器显示约 0.894。我们这个带 360° 的公式必须用 DEG。',
        en: 'Only in degree mode. In radians (RAD) 90 means something quite different, and the calculator shows about 0.894. For our formula with 360° it must be set to DEG.'
      }
    }
  ],
  life: {
    de: `**Fahrradventil:** Fährst du gleichmäßig auf ebener Straße, dann passt unsere Formel auch auf die Höhe des Ventils: M ist die Höhe der Radachse, R der Abstand des Ventils von der Achse, T die Zeit für eine Radumdrehung. Die Uhr startet, wenn das Ventil auf Achshöhe ist und steigt.

**Steckdose:** Die Wechselspannung im Stromnetz verläuft sinusförmig. In Europa wiederholt sie sich 50-mal pro Sekunde, die Periode ist also 0,02 s. In den Generatoren der Kraftwerke entsteht sie durch Drehbewegung.

**Ebbe und Flut:** Der Wasserstand an der Küste steigt und fällt ungefähr wie eine Sinuskurve. Das ist ein Modell – Wind und die Form der Küste verändern die Kurve.

Auch die nächste Kurve entsteht aus einer Bewegung: In der Lektion „Wasserstrahl und Parabel“ geht es um die Form, die ein Wasserstrahl in der Luft beschreibt.`,
    zh: `**自行车气门嘴：** 在平路上匀速骑车时，我们的公式同样适用于气门嘴的高度：M 是车轴的高度，R 是气门嘴到车轴的距离，T 是车轮转一圈的时间。当气门嘴与车轴同高并正在上升时开始计时。

**电源插座：** 电网里的交流电压按正弦规律变化。在欧洲它每秒重复 50 次，所以周期是 0.02 s。在发电厂的发电机里，它由转动产生。

**潮汐：** 海边的水位大致按正弦曲线涨落。这只是一个模型——风和海岸的形状会改变曲线。

下一条曲线同样来自运动：在“水柱与抛物线”这一课里，研究的是水柱在空中划出的形状。`,
    en: `**Bicycle valve:** if you ride steadily on a flat road, our formula also fits the height of the valve: M is the height of the wheel's axle, R the distance of the valve from the axle, T the time for one turn of the wheel. The clock starts when the valve is at axle height and rising.

**Power socket:** the alternating voltage of the mains varies like a sine. In Europe it repeats 50 times a second, so the period is 0.02 s. In the generators of power stations it is produced by rotation.

**Tides:** the water level at the coast rises and falls roughly like a sine curve. That is a model – wind and the shape of the coast change the curve.

The next curve also comes from a motion: the lesson "Water jet and parabola" is about the shape a jet of water traces in the air.`
  },
  quiz: [
    {
      q: { de: 'h(t) = 8 + 6 · sin(360° · t / 60), h in m, t in s. Wie hoch ist die Gondel nach 45 s?', zh: 'h(t) = 8 + 6 · sin(360° · t / 60)，h 的单位是 m，t 的单位是 s。45 s 后吊舱多高？', en: 'h(t) = 8 + 6 · sin(360° · t / 60), h in m, t in s. How high is the gondola after 45 s?' },
      options: [
        { de: '2 m', zh: '2 m', en: '2 m' },
        { de: '14 m', zh: '14 m', en: '14 m' },
        { de: '8 m', zh: '8 m', en: '8 m' },
        { de: '6 m', zh: '6 m', en: '6 m' }
      ],
      answer: 0,
      explain: { de: '360° · 45 / 60 = 270°, sin 270° = −1. Also h = 8 m − 6 m = 2 m: Die Gondel ist ganz unten.', zh: '360° × 45 / 60 = 270°，sin 270° = −1。所以 h = 8 m − 6 m = 2 m：吊舱在最低点。', en: '360° · 45 / 60 = 270°, sin 270° = −1. So h = 8 m − 6 m = 2 m: the gondola is at the bottom.' }
    },
    {
      q: { de: 'Bei unserem Rad (R = 5 m, M = 7 m, T = 40 s) wird nur die Achse auf 8 m angehoben. Was passiert mit dem Graphen?', zh: '我们的摩天轮（R = 5 m，M = 7 m，T = 40 s）只把轴升高到 8 m。图像会怎样？', en: 'On our wheel (R = 5 m, M = 7 m, T = 40 s) only the hub is raised to 8 m. What happens to the graph?' },
      options: [
        { de: 'Er rückt als Ganzes 1 m nach oben: von 3 m bis 13 m.', zh: '整体上移 1 m：从 3 m 到 13 m。', en: 'It moves up by 1 m as a whole: from 3 m to 13 m.' },
        { de: 'Nur das Maximum steigt: von 2 m bis 13 m.', zh: '只有最大值升高：从 2 m 到 13 m。', en: 'Only the maximum rises: from 2 m to 13 m.' },
        { de: 'Er wird in Zeitrichtung gestreckt.', zh: '沿时间方向被拉长。', en: 'It is stretched along the time axis.' }
      ],
      answer: 0,
      explain: { de: 'M steht als Summand in der Formel: Jede Höhe wird um 1 m größer. Tiefster Wert 8 m − 5 m = 3 m, höchster 8 m + 5 m = 13 m.', zh: 'M 在公式里是一个加数：每个高度都增加 1 m。最小值 8 m − 5 m = 3 m，最大值 8 m + 5 m = 13 m。', en: 'M is added in the formula: every height grows by 1 m. Lowest value 8 m − 5 m = 3 m, highest 8 m + 5 m = 13 m.' }
    },
    {
      q: { de: 'Eine Gondel schwankt zwischen 3 m und 19 m Höhe, eine Runde dauert 30 s. Bei t = 0 ist sie auf Achshöhe und steigt. Welche Formel passt?', zh: '吊舱的高度在 3 m 和 19 m 之间变化，转一圈 30 s。t = 0 时它在轴的高度上并正在上升。哪个公式正确？', en: 'A gondola moves between 3 m and 19 m high, one turn takes 30 s. At t = 0 it is at hub height and rising. Which formula fits?' },
      options: [
        { de: 'h(t) = 11 + 8 · sin(360° · t / 30)', zh: 'h(t) = 11 + 8 · sin(360° · t / 30)', en: 'h(t) = 11 + 8 · sin(360° · t / 30)' },
        { de: 'h(t) = 8 + 11 · sin(360° · t / 30)', zh: 'h(t) = 8 + 11 · sin(360° · t / 30)', en: 'h(t) = 8 + 11 · sin(360° · t / 30)' },
        { de: 'h(t) = 11 + 16 · sin(360° · t / 30)', zh: 'h(t) = 11 + 16 · sin(360° · t / 30)', en: 'h(t) = 11 + 16 · sin(360° · t / 30)' },
        { de: 'h(t) = 11 + 8 · sin(360° · t / 15)', zh: 'h(t) = 11 + 8 · sin(360° · t / 15)', en: 'h(t) = 11 + 8 · sin(360° · t / 15)' }
      ],
      answer: 0,
      explain: { de: 'M liegt in der Mitte: (19 + 3) / 2 = 11 m. R ist die halbe Spanne: (19 − 3) / 2 = 8 m. T = 30 s steht im Nenner.', zh: 'M 在正中间：(19 + 3) / 2 = 11 m。R 是变化范围的一半：(19 − 3) / 2 = 8 m。分母是 T = 30 s。', en: 'M lies in the middle: (19 + 3) / 2 = 11 m. R is half the range: (19 − 3) / 2 = 8 m. T = 30 s goes in the denominator.' }
    }
  ],
  ledger: [
    { v: 10.5, calc: () => 7 + 5 * Math.sin(Math.PI / 4), note: 'h at t = 5 s' },
    { v: 12, calc: () => 7 + 5, note: 'max' },
    { v: 2, calc: () => 7 - 5, note: 'min' },
    { v: 15, calc: () => 60 / 4, note: 'top time at T = 60' },
    { v: 4, calc: () => 7 - 3, note: 'min at R = 3' },
    { v: 10, calc: () => 7 + 3, note: 'max at R = 3' },
    { v: 3.5, calc: () => 5 * Math.sin(Math.PI / 4), note: 'rise in first 5 s' },
    { v: 1.5, calc: () => 5 - 5 * Math.sin(Math.PI / 4), note: 'rise from 5 s to 10 s' },
    { v: 45, calc: () => 360 * 5 / 40, note: 'angle at 5 s' },
    { v: 0.707, calc: () => Math.sin(Math.PI / 4), note: 'sin 45' },
    { v: 270, calc: () => 360 * 30 / 40, note: 'angle at 30 s' },
    { v: 300, calc: () => 360 * 50 / 60, note: 'angle at 50 s, T = 60' },
    { v: 0.866, calc: () => Math.sin(Math.PI / 3), note: '-sin 300' },
    { v: 4.33, calc: () => 5 * Math.sin(Math.PI / 3), note: '5 * 0.866' },
    { v: 2.7, calc: () => 7 - 5 * Math.sin(Math.PI / 3), note: 'h at 50 s, T = 60' },
    { v: 9.5, calc: () => 7 + 5 * 0.5, note: 'half height / deeper' },
    { v: 3.3, calc: () => 30 / 360 * 40, note: 'first time h = 9.5' },
    { v: 16.7, calc: () => 150 / 360 * 40, note: 'second time h = 9.5' },
    { v: 0.894, calc: () => Math.sin(90), note: 'sin 90 rad' },
    { v: 10, calc: () => 12 - 2, note: 'diameter' },
    { v: 0.02, calc: () => 1 / 50, note: 'mains period' },
    { v: 270, calc: () => 360 * 45 / 60, note: 'quiz 1 angle' },
    { v: 2, calc: () => 8 - 6, note: 'quiz 1' },
    { v: 3, calc: () => 8 - 5, note: 'quiz 2 min' },
    { v: 13, calc: () => 8 + 5, note: 'quiz 2 max' },
    { v: 11, calc: () => (19 + 3) / 2, note: 'quiz 3 M' },
    { v: 8, calc: () => (19 - 3) / 2, note: 'quiz 3 R' }
  ]
});
