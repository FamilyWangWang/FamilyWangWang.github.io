/* A-D24 · Wissen: Lissajous-Figuren und Torusknoten / 李萨如图形与环面纽结 / Lissajous figures and torus knots */
Lab.deep({
  id: 'A-D24',
  lead: {
    de: 'Zwei oder drei Sinusschwingungen in verschiedenen Richtungen ergeben zusammen eine Bahn: die [[lissajous|Lissajous-Figur]]. Zwei Drehungen auf einem [[torus|Torus]] ergeben den Torusknoten. In beiden Fällen prägen ganze Zahlen die Gestalt der Kurve: die Frequenzen oder die Umläufe.',
    zh: '两个或三个不同方向的正弦振动合在一起，得到一条轨迹：[[lissajous]]。[[torus]]上的两种转动合在一起，得到环面纽结。这两种情况里，整数（频率或圈数）都对曲线的形状起关键作用。',
    en: 'Two or three sine oscillations in different directions together give a path: the [[lissajous|Lissajous figure]]. Two rotations on a [[torus]] give the torus knot. In both cases whole numbers shape the curve: the frequencies or the numbers of turns.'
  },
  seen: {
    de: `Zuerst lief der Punkt mit x = sin(a·t + φ) und y = sin(b·t). Mit a = b = 1 und φ = 90° war die Bahn ein Kreis, mit φ = 0° eine schräge Strecke. Unter dem Bild zeigt das Diagramm x(t) rot und y(t) blau.

Dann hast du a = 3 und b = 2 bei φ = 90° eingestellt. Die Anzeige meldet „a : b = 3 : 2 · ebene Figur“. Die Figur berührt den oberen Rand 2-mal und jeden Seitenrand 3-mal:

<table><tr><th>Rand</th><th>t</th><th>Berührpunkt (x | y)</th></tr><tr><td>oben</td><td>45°, 225°</td><td>(−0,71 | 1), (0,71 | 1)</td></tr><tr><td>rechts</td><td>0°, 120°, 240°</td><td>(1 | 0), (1 | −0,87), (1 | 0,87)</td></tr></table>

Mit dem Regler „Frequenz in die Tiefe“ größer als 0 wurde aus der Figur eine Raumkurve. Die Anzeige wechselte auf „Raumkurve“.

Danach kam der Torusknoten: p Umläufe um die Achse, q Umläufe um den Schlauch. Bei p = 2, q = 3 meldet die Anzeige einen Kleeblattknoten mit 3 Kreuzungen (mindestens), bei p = 1, q = 3 keinen Knoten, bei p = 3, q = 2 wieder den Kleeblattknoten und bei p = 2, q = 5 den Fünfblattknoten mit 5 Kreuzungen. Das Diagramm darunter zeigt den Blick von oben.`,
    zh: `一开始，点按 x = sin(a·t + φ)、y = sin(b·t) 运动。当 a = b = 1、φ = 90° 时轨迹是圆，φ = 0° 时是一条斜线段。画面下方的图中，x(t) 是红线，y(t) 是蓝线。

然后你在 φ = 90° 下设了 a = 3、b = 2。读数显示“a : b = 3 : 2 · 平面图形”。图形碰到上边 2 次，碰到左右每条侧边 3 次：

<table><tr><th>边</th><th>t</th><th>接触点 (x | y)</th></tr><tr><td>上</td><td>45°、225°</td><td>(−0.71 | 1)、(0.71 | 1)</td></tr><tr><td>右</td><td>0°、120°、240°</td><td>(1 | 0)、(1 | −0.87)、(1 | 0.87)</td></tr></table>

把滑块“纵深方向频率”调到大于 0，平面图形就变成了空间曲线。读数变为“空间曲线”。

接着是环面纽结：绕轴 p 圈，绕管 q 圈。p = 2、q = 3 时读数显示三叶结，（至少）3 个交叉点；p = 1、q = 3 时不是纽结；p = 3、q = 2 时又是三叶结；p = 2、q = 5 时是五叶结，5 个交叉点。下方的图是俯视图。`,
    en: `First the point moved with x = sin(a·t + φ) and y = sin(b·t). With a = b = 1 and φ = 90° the path was a circle, with φ = 0° a slanting line segment. The diagram below the picture shows x(t) in red and y(t) in blue.

Then you set a = 3 and b = 2 with φ = 90°. The readout says "a : b = 3 : 2 · plane figure". The figure touches the top edge 2 times and each side edge 3 times:

<table><tr><th>Edge</th><th>t</th><th>Point of contact (x | y)</th></tr><tr><td>top</td><td>45°, 225°</td><td>(−0.71 | 1), (0.71 | 1)</td></tr><tr><td>right</td><td>0°, 120°, 240°</td><td>(1 | 0), (1 | −0.87), (1 | 0.87)</td></tr></table>

With the slider "Frequency in depth" above 0 the figure became a space curve. The readout changed to "space curve".

Then came the torus knot: p turns around the axis, q turns around the tube. For p = 2, q = 3 the readout reports a trefoil knot with 3 crossings (at least), for p = 1, q = 3 no knot, for p = 3, q = 2 the trefoil again and for p = 2, q = 5 the cinquefoil knot with 5 crossings. The diagram below shows the view from above.`
  },
  why: {
    de: `**Geschlossene Bahn.** a und b sind ganze Zahlen. Wächst t um 360°, so wachsen a·t und b·t um Vielfache von 360°. Beide Sinuswerte sind wieder dieselben: Die Kurve schließt sich.

**Berührpunkte.** Oben ist y = sin(b·t) = 1, also b·t = 90° + k·360°. In einer [[periode|Periode]] von 360° passiert das genau b-mal. Rechts ist x = 1, und das passiert ebenso a-mal. Haben a und b keinen gemeinsamen Teiler und läuft die Kurve nicht auf demselben Weg zurück, dann sind das lauter verschiedene Punkte. Deshalb gilt: oben : seitlich = b : a.

**Vorsicht beim Zurücklaufen.** Bei φ = 90° und geradem a (a, b teilerfremd) läuft der Punkt bis in eine Ecke und auf derselben Linie zurück. Beispiel a = 2, b = 1: ein Parabelbogen. Dann fallen Berührpunkte zusammen oder liegen in Ecken, und einfaches Zählen führt in die Irre.

**Raumkurve.** Die dritte Schwingung ändert nur z. x und y bleiben gleich. Blickt man von vorn, also in z-Richtung, sieht man darum die alte ebene Figur.

**Gemeinsamer Teiler beim Torus.** Die Winkel sind p·t um die Achse und q·t um den Schlauch. Bei p = 2, q = 4 sind das 2t und 4t, also dasselbe wie p = 1, q = 2 mit doppeltem Tempo. Die Kurve läuft zweimal denselben Weg.

**Warum p = 1 keinen Knoten gibt.** Die Kurve läuft nur einmal um die Achse: In jeder Richtung von der Achse aus liegt genau ein Kurvenpunkt. Lass nun den Schlauch immer dünner werden. Die Punkte rücken auf seine Mittellinie, können sich aber nie treffen, weil jeder in seiner eigenen Richtung bleibt. Am Ende steht ein Kreis. Es wurde nichts zerschnitten.

**Warum (3, 2) und (2, 3) gleich sind.** Man kann die beiden Richtungen auf dem Torus vertauschen: Auch der Raum außerhalb des Rings (mit einem Punkt „im Unendlichen“) ist ein Volltorus. Dabei wird aus „um die Achse“ „um den Schlauch“. Das ist hier nur die Beweisidee. Daraus folgt auch: Bei q = 1 entsteht ebenfalls kein Knoten.

**Kreuzungen.** Von oben gesehen laufen p Stränge um das Loch und verschlingen sich. Das Bild hat q·(p − 1) Kreuzungen: bei (2, 3) sind es 3, bei (3, 2) sind es 4. Eine davon ist also überflüssig. Dass man bei teilerfremden p und q nie unter min(p(q − 1), q(p − 1)) kommt, ist ein tiefer Satz der Knotentheorie, den wir hier nur benutzen.`,
    zh: `**轨迹为什么闭合。** a 和 b 是整数。t 增加 360° 时，a·t 和 b·t 增加 360° 的整数倍，两个正弦值都回到原来的值，曲线就闭合了。

**接触点。** 在上边有 y = sin(b·t) = 1，即 b·t = 90° + k·360°。在一个 360° 的[[periode]]内这恰好发生 b 次。在右边有 x = 1，同样发生 a 次。如果 a 和 b 没有公因数，而且曲线不沿原路返回，这些点就各不相同。所以：上边接触点数 : 侧边接触点数 = b : a。

**小心原路返回的情况。** 当 φ = 90° 且 a 为偶数（a、b 互质）时，点会跑进一个角，再沿同一条线返回。例如 a = 2、b = 1 时是一段抛物线。这时接触点会重合或落在角上，直接数会数错。

**空间曲线。** 第三个振动只改变 z，x 和 y 不变。所以从正面（沿 z 方向）看，看到的还是原来的平面图形。

**环面上的公因数。** 绕轴的角是 p·t，绕管的角是 q·t。p = 2、q = 4 时是 2t 和 4t，也就是以两倍速度走 p = 1、q = 2。曲线在同一路径上走两遍。

**为什么 p = 1 不打结。** 曲线绕轴只有一圈：从轴出发朝任何一个方向，恰好有一个曲线点。现在让管子越来越细。各点向管的中心线靠拢，但永远不会相撞，因为每个点都留在自己的方向上。最后得到一个圆，全程没有剪断任何东西。

**为什么 (3, 2) 和 (2, 3) 一样。** 环面上的两个方向可以互换：圆环外面的空间（加上一个“无穷远点”）也是一个实心环。这样一换，“绕轴”就变成了“绕管”。这里只给出证明思路。由此还可知：q = 1 时同样不打结。

**交叉点。** 从上面看，p 股线绕着中间的洞互相缠绕，图上有 q·(p − 1) 个交叉点：(2, 3) 有 3 个，(3, 2) 有 4 个，可见其中一个是多余的。当 p 与 q 互质时，交叉点数永远不会少于 min(p(q − 1), q(p − 1))，这是纽结理论中一个很深的定理，我们这里只是拿来用。`,
    en: `**A closed path.** a and b are whole numbers. When t grows by 360°, a·t and b·t grow by multiples of 360°. Both sine values are the same again: the curve closes.

**Points of contact.** At the top y = sin(b·t) = 1, so b·t = 90° + k·360°. In one [[periode|period]] of 360° this happens exactly b times. At the right x = 1, and this happens a times in the same way. If a and b have no common factor and the curve does not run back along its own path, all these points are different. Therefore: top : side = b : a.

**Careful when it runs back.** With φ = 90° and even a (a, b coprime) the point runs into a corner and back along the same line. Example a = 2, b = 1: an arc of a parabola. Then points of contact coincide or lie in corners, and simple counting misleads you.

**Space curve.** The third oscillation changes only z. x and y stay the same. Looking from the front, along the z direction, you therefore see the old plane figure.

**Common factor on the torus.** The angles are p·t around the axis and q·t around the tube. For p = 2, q = 4 these are 2t and 4t, the same as p = 1, q = 2 at double speed. The curve runs twice along the same path.

**Why p = 1 gives no knot.** The curve goes only once around the axis: in every direction seen from the axis there is exactly one point of the curve. Now let the tube become thinner and thinner. The points move towards its centre line but can never meet, because each stays in its own direction. In the end you have a circle. Nothing was cut.

**Why (3, 2) and (2, 3) are the same.** The two directions on the torus can be swapped: the space outside the ring (with a point "at infinity") is a solid torus too. This turns "around the axis" into "around the tube". This is only the idea of the proof. It also follows that q = 1 gives no knot.

**Crossings.** Seen from above, p strands run around the hole and wind round each other. The picture has q·(p − 1) crossings: 3 for (2, 3), 4 for (3, 2). So one of them is unnecessary. That for coprime p and q you can never get below min(p(q − 1), q(p − 1)) is a deep theorem of knot theory which we only use here.`
  },
  formula: {
    intro: {
      de: 'Für a = b = 1 lässt sich die Zeit t aus den beiden Gleichungen entfernen. Mit dem Additionstheorem ist x = sin t · cos φ + cos t · sin φ = y · cos φ + cos t · sin φ. Bringe y · cos φ nach links, quadriere und setze cos² t = 1 − y² ein.',
      zh: '当 a = b = 1 时，可以从两个方程中消去时间 t。由和角公式，x = sin t · cos φ + cos t · sin φ = y · cos φ + cos t · sin φ。把 y · cos φ 移到左边，两边平方，再代入 cos² t = 1 − y²。',
      en: 'For a = b = 1 the time t can be removed from the two equations. By the addition theorem x = sin t · cos φ + cos t · sin φ = y · cos φ + cos t · sin φ. Move y · cos φ to the left, square, and put in cos² t = 1 − y².'
    },
    eq: 'x² − 2xy · cos φ + y² = sin² φ',
    read: {
      de: 'x Quadrat minus 2xy mal Kosinus φ plus y Quadrat gleich Sinus Quadrat φ.',
      zh: 'x 的平方减去 2xy 乘 cos φ，加上 y 的平方，等于 sin φ 的平方。',
      en: 'x squared minus 2xy times cosine φ plus y squared equals sine squared φ.'
    },
    symbols: [
      ['x, y', { de: 'Koordinaten des Punkts, zwischen −1 und 1 (ohne Einheit)', zh: '点的坐标，在 −1 到 1 之间（无单位）', en: 'coordinates of the point, between −1 and 1 (no unit)' }],
      ['φ', { de: 'Phase in Grad: um diesen Winkel eilt die x-Schwingung voraus', zh: '相位，单位为度：x 方向振动超前的角度', en: 'phase in degrees: the angle by which the x oscillation leads' }]
    ],
    example: {
      de: `φ = 90°: cos φ = 0, sin φ = 1, also x² + y² = 1. Das ist der Kreis.

φ = 0°: x² − 2xy + y² = 0, also (x − y)² = 0 und damit y = x. Das ist die schräge Strecke.

φ = 45°: x² − 1,41 · xy + y² = 0,5. Das ist eine schräge [[ellipse|Ellipse]]. Auf der Geraden y = x ist x = ±0,92, auf y = −x nur x = ±0,38: Die Ellipse ist längs der steigenden Diagonalen gestreckt.`,
      zh: `φ = 90°：cos φ = 0，sin φ = 1，所以 x² + y² = 1。这就是圆。

φ = 0°：x² − 2xy + y² = 0，即 (x − y)² = 0，所以 y = x。这就是那条斜线段。

φ = 45°：x² − 1.41 · xy + y² = 0.5。这是一个斜[[ellipse]]。在直线 y = x 上 x = ±0.92，在 y = −x 上只有 x = ±0.38：椭圆沿上升的对角线方向拉长。`,
      en: `φ = 90°: cos φ = 0, sin φ = 1, so x² + y² = 1. That is the circle.

φ = 0°: x² − 2xy + y² = 0, so (x − y)² = 0 and therefore y = x. That is the slanting segment.

φ = 45°: x² − 1.41 · xy + y² = 0.5. That is a slanting [[ellipse]]. On the line y = x you get x = ±0.92, on y = −x only x = ±0.38: the ellipse is stretched along the rising diagonal.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Oben 2 und seitlich 3 Berührpunkte heißt a : b = 2 : 3.“', zh: '“上边 2 个、侧边 3 个接触点，就是 a : b = 2 : 3。”', en: '"2 contacts at the top and 3 at the side means a : b = 2 : 3."' },
      fix: {
        de: 'Umgekehrt. Am oberen Rand zählt man, wie oft y seinen größten Wert erreicht, also b. Seitlich zählt man a. Hier ist a : b = 3 : 2. (Läuft die Kurve auf sich zurück, taugt das einfache Zählen nicht.)',
        zh: '正好相反。在上边数的是 y 达到最大值的次数，即 b；在侧边数的是 a。这里 a : b = 3 : 2。（如果曲线沿原路返回，就不能这样简单地数。）',
        en: 'It is the other way round. At the top you count how often y reaches its largest value, that is b. At the side you count a. Here a : b = 3 : 2. (If the curve runs back on itself, simple counting does not work.)'
      }
    },
    {
      claim: { de: '„Wo sich im Bild zwei Linien kreuzen, berührt sich auch die Raumkurve.“', zh: '“画面上两条线相交的地方，空间曲线也自己相碰。”', en: '"Where two lines cross in the picture, the space curve touches itself too."' },
      fix: {
        de: 'Ein Bild ist nur eine Projektion. Beim Torusknoten läuft an jeder Kreuzung ein Strang über dem anderen. Darum muss man oben und unten unterscheiden, sonst sieht man nicht, ob es ein Knoten ist.',
        zh: '画面只是投影。环面纽结的每个交叉点处，一股线从另一股上方经过。所以必须分清上下，否则看不出它是不是纽结。',
        en: 'A picture is only a projection. At each crossing of the torus knot one strand passes over the other. You must tell over from under, or you cannot see whether it is a knot.'
      }
    },
    {
      claim: { de: '„Mehr Windungen bedeuten immer einen Knoten.“', zh: '“绕的圈数多，就一定打结。”', en: '"More windings always mean a knot."' },
      fix: {
        de: 'Bei p = 1, q = 7 windet sich die Kurve siebenmal um den Schlauch und ist trotzdem kein Knoten. Bei teilerfremden p und q kommt es nur darauf an, dass beide mindestens 2 sind.',
        zh: 'p = 1、q = 7 时曲线绕管七圈，却仍然不是纽结。当 p 与 q 互质时，关键只在于两者是否都至少为 2。',
        en: 'For p = 1, q = 7 the curve winds seven times around the tube and is still no knot. If p and q have no common factor, all that matters is whether both are at least 2.'
      }
    }
  ],
  life: {
    de: `**[[oszilloskop|Oszilloskop]]:** Im XY-Betrieb legt man eine Wechselspannung an die x-Richtung und eine zweite an die y-Richtung. Bei sinusförmigen Spannungen entsteht eine Lissajous-Figur. Steht sie still, ist das Verhältnis der [[frequenz|Frequenzen]] genau ein Verhältnis ganzer Zahlen. Bei gleichen Frequenzen verrät die Ellipse die [[phasenverschiebung|Phasenverschiebung]].

**Zeichenpendel:** Ein Harmonograph verbindet Pendel in verschiedenen Richtungen mit einem Stift und zeichnet solche Figuren, die wegen der Reibung langsam schrumpfen.

**Biologie und Chemie:** Ringförmige DNA kann sich verknoten. Bestimmte Enzyme schneiden den Strang kurz auf und fügen ihn wieder zusammen. Chemiker haben auch ein Molekül in Form eines Kleeblattknotens hergestellt.`,
    zh: `**[[oszilloskop]]：** 在 XY 模式下，一个交流电压接到 x 方向，另一个接到 y 方向；如果两者都是正弦电压，屏幕上就出现李萨如图形。如果图形静止不动，两个[[frequenz]]之比恰好是整数比。频率相同时，从椭圆的形状可以看出[[phasenverschiebung]]。

**绘图摆：** 谐振记录仪把不同方向的摆和一支笔连起来，画出这类图形；由于摩擦，图形会慢慢缩小。

**生物和化学：** 环状 DNA 可能打结。某些酶会把链暂时切开，再重新接好。化学家还合成出了三叶结形状的分子。`,
    en: `**[[oszilloskop|Oscilloscope]]:** in XY mode, apply one alternating voltage to the x direction and a second one to the y direction. With sinusoidal voltages a Lissajous figure appears. If it stands still, the ratio of the [[frequenz|frequencies]] is exactly a ratio of whole numbers. For equal frequencies the ellipse reveals the [[phasenverschiebung|phase shift]].

**Drawing pendulums:** a harmonograph links pendulums swinging in different directions to a pen and draws such figures, which slowly shrink because of friction.

**Biology and chemistry:** ring-shaped DNA can become knotted. Certain enzymes cut the strand briefly and join it again. Chemists have also made a molecule in the shape of a trefoil knot.`
  },
  quiz: [
    {
      q: { de: 'x = sin(t + φ), y = sin t mit φ = 180°. Welche Figur entsteht?', zh: 'x = sin(t + φ)，y = sin t，φ = 180°。得到什么图形？', en: 'x = sin(t + φ), y = sin t with φ = 180°. Which figure arises?' },
      options: [
        { de: 'die fallende Diagonale y = −x', zh: '下降的对角线 y = −x', en: 'the falling diagonal y = −x' },
        { de: 'die steigende Diagonale y = x', zh: '上升的对角线 y = x', en: 'the rising diagonal y = x' },
        { de: 'ein Kreis', zh: '一个圆', en: 'a circle' }
      ],
      answer: 0,
      explain: { de: 'sin(t + 180°) = −sin t, also x = −y. Der Punkt läuft auf der fallenden Diagonalen hin und her.', zh: 'sin(t + 180°) = −sin t，所以 x = −y。点在下降的对角线上来回运动。', en: 'sin(t + 180°) = −sin t, so x = −y. The point runs back and forth on the falling diagonal.' }
    },
    {
      q: { de: 'a = 1, b = 3, φ = 90°. Wie viele Berührpunkte hat die Figur oben und wie viele rechts?', zh: 'a = 1、b = 3、φ = 90°。图形在上边和右边各有几个接触点？', en: 'a = 1, b = 3, φ = 90°. How many points of contact does the figure have at the top and how many at the right?' },
      options: [
        { de: 'oben 3, rechts 1', zh: '上边 3 个，右边 1 个', en: '3 at the top, 1 at the right' },
        { de: 'oben 1, rechts 3', zh: '上边 1 个，右边 3 个', en: '1 at the top, 3 at the right' },
        { de: 'oben 3, rechts 3', zh: '上边 3 个，右边 3 个', en: '3 at the top, 3 at the right' }
      ],
      answer: 0,
      explain: { de: 'y = sin 3t erreicht in einer Periode dreimal den Wert 1, x = cos t nur einmal.', zh: 'y = sin 3t 在一个周期内三次达到 1，而 x = cos t 只有一次。', en: 'y = sin 3t reaches the value 1 three times per period, x = cos t only once.' }
    },
    {
      q: { de: 'Welche Bahn entsteht auf dem Torus mit p = 4 und q = 6?', zh: '当 p = 4、q = 6 时，环面上得到什么轨迹？', en: 'Which path arises on the torus for p = 4 and q = 6?' },
      options: [
        { de: 'der Kleeblattknoten (2, 3), zweimal durchlaufen', zh: '三叶结 (2, 3)，走两遍', en: 'the trefoil knot (2, 3), traced twice' },
        { de: 'eine unverknotete Schleife', zh: '一个不打结的圈', en: 'an unknotted loop' },
        { de: 'ein Knoten mit 18 Kreuzungen', zh: '一个有 18 个交叉点的纽结', en: 'a knot with 18 crossings' }
      ],
      answer: 0,
      explain: { de: 'Der gemeinsame Teiler ist 2: 4t und 6t sind 2t und 3t bei doppeltem Tempo. min(4 · 5, 6 · 3) = 18 darf man hier nicht rechnen.', zh: '公因数是 2：4t 和 6t 就是以两倍速度走 2t 和 3t。这里不能套用 min(4 × 5, 6 × 3) = 18。', en: 'The common factor is 2: 4t and 6t are 2t and 3t at double speed. You must not use min(4 · 5, 6 · 3) = 18 here.' }
    }
  ],
  ledger: [
    { v: 0.71, calc: () => Math.cos(315 * Math.PI / 180), note: 'x at top contacts, a = 3 (cos 3t at t = 225°)' },
    { v: 0.87, calc: () => Math.sin(2 * 240 * Math.PI / 180), note: 'y at right contacts, b = 2' },
    { v: 1.41, calc: () => 2 * Math.cos(Math.PI / 4), note: '2 cos 45°' },
    { v: 0.5, calc: () => Math.sin(Math.PI / 4) ** 2, note: 'sin² 45°' },
    { v: 0.92, calc: () => Math.sqrt(0.5 / (2 - Math.SQRT2)), note: 'ellipse on y = x' },
    { v: 0.38, calc: () => Math.sqrt(0.5 / (2 + Math.SQRT2)), note: 'ellipse on y = −x' },
    { v: 3, calc: () => 3 * (2 - 1), note: 'top-view crossings (2,3)' },
    { v: 4, calc: () => 2 * (3 - 1), note: 'top-view crossings (3,2)' },
    { v: 5, calc: () => Math.min(2 * 4, 5 * 1), note: 'crossings (2,5)' },
    { v: 18, calc: () => Math.min(4 * 5, 6 * 3), note: 'quiz 3 misapplied formula' }
  ]
});
