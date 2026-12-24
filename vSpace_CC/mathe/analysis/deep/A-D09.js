/* A-D09 · Wissen: Raumkurven: die Schraubenlinie / 空间曲线：螺旋线 / Space curves: the helix */
Lab.deep({
  id: 'A-D09',
  lead: {
    de: 'Eine Kurve im Raum lässt sich als Weg eines Punktes beschreiben: Zu jedem Wert eines **Parameters** t gehört ein [[ortsvektor|Ortsvektor]] r(t). Leitet man jede Komponente nach t ab, erhält man den Geschwindigkeitsvektor r′(t). Ist er nicht der Nullvektor, zeigt er entlang der [[tangente]], und sein Betrag sagt, wie schnell der Punkt vorankommt.',
    zh: '空间曲线可以描述为一个点走过的路径：**参数** t 的每个值对应一个[[ortsvektor]] r(t)。把每个分量对 t 求导，就得到速度向量 r′(t)。只要它不是零向量，就沿[[tangente]]方向；它的模表示点前进得有多快。',
    en: 'A curve in space can be described as the path of a point: each value of a **parameter** t gives a [[ortsvektor|position vector]] r(t). Differentiating each component with respect to t gives the velocity vector r′(t). Unless it is the zero vector, it points along the [[tangente|tangent]], and its magnitude says how fast the point advances.'
  },
  seen: {
    de: `Zuerst hast du den Punkt auf der **Schraubenlinie** r(t) = (cos t | sin t | c · t) mit c = 0,1 eine volle Umdrehung weit geschoben, bis t = 360° = 2π. Er begann bei (1 | 0 | 0) und endete bei (1,00 | 0,00 | 0,63): genau über dem Start. Dieser Höhenunterschied ist die **Ganghöhe**. Die Bogenlänge war s = 6,31.

Dann hast du vorhergesagt und geprüft, was bei c = 0,2 passiert: Die Ganghöhe wurde 1,26, also doppelt so groß, der Radius blieb 1. Im Diagramm ist die Höhe z eine blaue Gerade.

Mit eingeschaltetem **Geschwindigkeitsvektor r′(t)** hast du verschiedene Stellen angesehen. Bei t = 0 zeigt er als r′ = (0,00 | 1,00 | 0,20) in y-Richtung und etwas nach oben. Seine Richtung dreht sich mit, das Tempo bleibt überall |r′(t)| = 1,020.

Zum Vergleich kam die **Kegelspirale** r(t) = (t/4π · cos t | t/4π · sin t | c · t) mit c = 0,2 bis t = 720°. Hier wächst der Abstand von der z-Achse von 0 auf 1, und das Tempo steigt:

<table><tr><th>Kurve (c = 0,2)</th><th>Tempo am Start</th><th>Tempo am Ende</th><th>Bogenlänge</th></tr><tr><td>Schraubenlinie, bis 360°</td><td>1,020</td><td>1,020</td><td>6,41</td></tr><tr><td>Kegelspirale, bis 720°</td><td>0,215</td><td>1,023</td><td>7,08</td></tr></table>`,
    zh: `首先，你在 c = 0.1 的**螺旋线** r(t) = (cos t | sin t | c · t) 上让点走了整整一圈，直到 t = 360° = 2π。它从 (1 | 0 | 0) 出发，停在 (1.00 | 0.00 | 0.63)：正好在起点的上方。这个高度差就是**螺距**。弧长为 s = 6.31。

然后你先预测、再验证了 c = 0.2 时的情况：螺距变为 1.26，即原来的两倍，半径仍是 1。在图表中，高度 z 是一条蓝色直线。

打开**速度向量 r′(t)** 后，你在不同位置观察了它。在 t = 0 处 r′ = (0.00 | 1.00 | 0.20)，指向 y 方向并略微向上。它的方向随点一起旋转，速率处处都是 |r′(t)| = 1.020。

作为对比，你又看了 c = 0.2 的**圆锥螺线** r(t) = (t/4π · cos t | t/4π · sin t | c · t)，直到 t = 720°。这里到 z 轴的距离从 0 增大到 1，速率也随之增大：

<table><tr><th>曲线（c = 0.2）</th><th>起点速率</th><th>终点速率</th><th>弧长</th></tr><tr><td>螺旋线，到 360°</td><td>1.020</td><td>1.020</td><td>6.41</td></tr><tr><td>圆锥螺线，到 720°</td><td>0.215</td><td>1.023</td><td>7.08</td></tr></table>`,
    en: `First you moved the point on the **helix** r(t) = (cos t | sin t | c · t) with c = 0.1 one full turn, up to t = 360° = 2π. It started at (1 | 0 | 0) and ended at (1.00 | 0.00 | 0.63): exactly above the start. This difference in height is the **pitch**. The arc length was s = 6.31.

Then you predicted and checked what happens for c = 0.2: the pitch became 1.26, twice as large, while the radius stayed 1. In the diagram the height z is a blue straight line.

With the **velocity vector r′(t)** switched on you looked at different places. At t = 0 it is r′ = (0.00 | 1.00 | 0.20), pointing in the y-direction and slightly upwards. Its direction turns along with the point, while the speed is |r′(t)| = 1.020 everywhere.

For comparison came the **conical spiral** r(t) = (t/4π · cos t | t/4π · sin t | c · t) with c = 0.2 up to t = 720°. Here the distance from the z-axis grows from 0 to 1, and the speed increases:

<table><tr><th>Curve (c = 0.2)</th><th>Speed at start</th><th>Speed at end</th><th>Arc length</th></tr><tr><td>helix, up to 360°</td><td>1.020</td><td>1.020</td><td>6.41</td></tr><tr><td>conical spiral, up to 720°</td><td>0.215</td><td>1.023</td><td>7.08</td></tr></table>`
  },
  why: {
    de: `**Warum entsteht eine Schraubenlinie?** Die ersten beiden Komponenten (cos t | sin t) beschreiben genau einen Punkt auf dem Einheitskreis, denn cos² t + sin² t = 1. Von oben gesehen läuft der Punkt also im Kreis mit Radius 1. Die dritte Komponente c · t wächst gleichmäßig. Beides zusammen ist wie eine Wendeltreppe: Man geht im Kreis und kommt dabei Stufe für Stufe höher. Nach t = 2π ist der Kreis einmal durchlaufen, x und y sind wieder wie am Anfang, nur z ist um c · 2π gewachsen.

**Warum ist r′(t) die Geschwindigkeit?** Denke dir t als Zeit. Zwischen t und t + h verschiebt sich der Punkt um r(t + h) − r(t). Geteilt durch h ergibt das einen Vektor, der längs der Sekante zeigt und die mittlere Geschwindigkeit angibt. Lässt man h gegen 0 gehen, wird aus der Sekante die Tangente. Weil man Vektoren komponentenweise subtrahiert und durch h teilt, darf man den Grenzwert auch in jeder Komponente einzeln bilden: Man leitet x(t), y(t) und z(t) für sich ab. So wird aus (cos t | sin t | c · t) der Vektor (−sin t | cos t | c).

**Warum bleibt das Tempo konstant?** Der Betrag eines Vektors folgt aus dem [[satz_des_pythagoras|Satz des Pythagoras]]:

|r′(t)| = √(sin² t + cos² t + c²) = √(1 + c²)

Das t ist verschwunden. Der Vektor dreht sich, wird aber nie länger oder kürzer.

**Warum ist die Bogenlänge ein Integral?** In einer sehr kurzen Spanne Δt ist das Kurvenstück fast gerade und etwa |r′(t)| · Δt lang. Addiert man alle Stücke und lässt Δt gegen 0 gehen, entsteht das [[integral|Integral]] von |r′(t)|. Bei konstantem Tempo ist das einfach Tempo mal t.

Man kann es auch ohne Integral sehen: Rollt man den Zylinder, auf dem die Schraube liegt, in die Ebene ab, wird aus einer Umdrehung eine gerade Strecke. Sie ist die Hypotenuse eines rechtwinkligen Dreiecks mit der Grundseite 2π (Kreisumfang) und der Höhe 2π · c.

**Warum wird die Kegelspirale schneller?** Ihr Radius ist t/4π. Nach der Produktregel setzt sich r′(t) aus drei zueinander senkrechten Anteilen zusammen: nach außen 1/(4π), im Kreis herum t/(4π), nach oben c. Also ist |r′(t)| = √(1/(16π²) + t²/(16π²) + c²). Der mittlere Anteil wächst mit t, weil ein größerer Kreis in derselben Spanne zu durchlaufen ist.`,
    zh: `**为什么会形成螺旋？** 前两个分量 (cos t | sin t) 正是单位圆上的一个点，因为 cos² t + sin² t = 1。所以从上方看，点在半径为 1 的圆上运动。第三个分量 c · t 均匀增大。两者合起来就像走螺旋楼梯：一边转圈，一边一级一级升高。经过 t = 2π，圆走完一圈，x 和 y 回到最初的值，只有 z 增加了 c · 2π。

**为什么 r′(t) 是速度？** 把 t 想象成时间。从 t 到 t + h，点移动了 r(t + h) − r(t)。除以 h 得到一个沿割线方向的向量，它表示平均速度。让 h 趋于 0，割线就变成切线。因为向量相减和除以 h 都是逐个分量进行的，所以极限也可以在每个分量上单独取：分别对 x(t)、y(t)、z(t) 求导。于是 (cos t | sin t | c · t) 就变成向量 (−sin t | cos t | c)。

**为什么速率保持不变？** 向量的模由[[satz_des_pythagoras]]得到：

|r′(t)| = √(sin² t + cos² t + c²) = √(1 + c²)

t 消失了。这个向量在旋转，但从不变长或变短。

**为什么弧长是一个积分？** 在很短的间隔 Δt 内，这段曲线几乎是直的，长度约为 |r′(t)| · Δt。把所有小段加起来并让 Δt 趋于 0，就得到 |r′(t)| 的[[integral]]。速率恒定时，它就是速率乘 t。

不用积分也能看出来：把螺旋线所在的圆柱面展开成平面，一圈就变成一条直线段。它是一个直角三角形的斜边，三角形的底边是 2π（圆周长），高是 2π · c。

**为什么圆锥螺线越来越快？** 它的半径是 t/4π。根据乘积法则，r′(t) 由三个互相垂直的部分组成：向外 1/(4π)，绕圈方向 t/(4π)，向上 c。所以 |r′(t)| = √(1/(16π²) + t²/(16π²) + c²)。中间那一部分随 t 增大，因为要在同样的间隔内走过更大的圆。`,
    en: `**Why does a helix arise?** The first two components (cos t | sin t) are exactly a point on the unit circle, since cos² t + sin² t = 1. So seen from above, the point runs on a circle of radius 1. The third component c · t grows steadily. Together this is like a spiral staircase: you walk in a circle and climb higher step by step. After t = 2π the circle has been run once, x and y are as at the start, only z has grown by c · 2π.

**Why is r′(t) the velocity?** Think of t as time. Between t and t + h the point is displaced by r(t + h) − r(t). Divided by h this gives a vector along the secant which states the average velocity. As h tends to 0, the secant becomes the tangent. Since vectors are subtracted and divided by h component by component, the limit may also be taken in each component separately: you differentiate x(t), y(t) and z(t) on their own. So (cos t | sin t | c · t) turns into the vector (−sin t | cos t | c).

**Why does the speed stay constant?** The magnitude of a vector follows from [[satz_des_pythagoras|Pythagoras' theorem]]:

|r′(t)| = √(sin² t + cos² t + c²) = √(1 + c²)

The t has disappeared. The vector turns but never gets longer or shorter.

**Why is the arc length an integral?** In a very short interval Δt the piece of curve is almost straight and about |r′(t)| · Δt long. Adding all pieces and letting Δt tend to 0 gives the [[integral|integral]] of |r′(t)|. For constant speed this is simply speed times t.

You can also see it without an integral: unroll the cylinder on which the helix lies into a plane, and one turn becomes a straight segment. It is the hypotenuse of a right-angled triangle with base 2π (the circumference) and height 2π · c.

**Why does the conical spiral get faster?** Its radius is t/4π. By the product rule r′(t) consists of three mutually perpendicular parts: outwards 1/(4π), around the circle t/(4π), upwards c. So |r′(t)| = √(1/(16π²) + t²/(16π²) + c²). The middle part grows with t, because a larger circle has to be covered in the same interval.`
  },
  formula: {
    intro: {
      de: 'Für die Schraubenlinie mit Radius 1 und c > 0 gehören diese vier Beziehungen zusammen. Der Parameter t steht im **Bogenmaß**.',
      zh: '对半径为 1、c > 0 的螺旋线，下面四个关系式是一组。参数 t 用**弧度**表示。',
      en: 'For the helix of radius 1 with c > 0 these four relations belong together. The parameter t is in **radians**.'
    },
    eq: 'r(t) = (cos t | sin t | c·t)    r′(t) = (−sin t | cos t | c)    s = t · √(1 + c²)    h = 2π · c',
    read: {
      de: '„r von t“; „r Strich von t“; die Bogenlänge s ist „t mal Wurzel aus eins plus c Quadrat“; die Ganghöhe h ist „zwei Pi mal c“.',
      zh: '“r t”；“r 撇 t”；弧长 s 等于“t 乘根号下一加 c 平方”；螺距 h 等于“二派乘 c”。',
      en: '"r of t"; "r prime of t"; the arc length s is "t times the square root of one plus c squared"; the pitch h is "two pi times c".'
    },
    symbols: [
      ['t', { de: 'Parameter, hier auch der Drehwinkel im Bogenmaß', zh: '参数，这里同时是以弧度计的转角', en: 'parameter, here also the angle of rotation in radians' }],
      ['r(t)', { de: 'Ortsvektor des Punktes', zh: '点的位置向量', en: 'position vector of the point' }],
      ['r′(t)', { de: 'Geschwindigkeitsvektor; sein Betrag ist das Tempo', zh: '速度向量；它的模是速率', en: 'velocity vector; its magnitude is the speed' }],
      ['c', { de: 'Steigungsfaktor: Höhenzuwachs je Radiant', zh: '升高系数：每弧度升高的量', en: 'rise factor: gain in height per radian' }],
      ['s', { de: 'Bogenlänge ab t = 0 (für t ≥ 0)', zh: '从 t = 0 起的弧长（t ≥ 0）', en: 'arc length from t = 0 (for t ≥ 0)' }],
      ['h', { de: 'Ganghöhe: Höhengewinn bei einer Umdrehung', zh: '螺距：转一圈升高的量', en: 'pitch: gain in height in one turn' }]
    ],
    example: {
      de: `Mit c = 0,2 und einer Umdrehung t = 2π: Die Ganghöhe ist h = 2π · 0,2 ≈ 1,26. Das Tempo ist √(1 + 0,04) ≈ 1,020. Die Bogenlänge ist s ≈ 2π · 1,020 ≈ 6,41.

Probe mit dem abgerollten Dreieck: √(6,28² + 1,26²) ≈ 6,41.`,
      zh: `取 c = 0.2，转一圈 t = 2π：螺距 h = 2π × 0.2 ≈ 1.26。速率为 √(1 + 0.04) ≈ 1.020。弧长 s ≈ 2π × 1.020 ≈ 6.41。

用展开的三角形验算：√(6.28² + 1.26²) ≈ 6.41。`,
      en: `With c = 0.2 and one turn t = 2π: the pitch is h = 2π × 0.2 ≈ 1.26. The speed is √(1 + 0.04) ≈ 1.020. The arc length is s ≈ 2π × 1.020 ≈ 6.41.

Check with the unrolled triangle: √(6.28² + 1.26²) ≈ 6.41.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Ganghöhe ist c.“', zh: '“螺距就是 c。”', en: '"The pitch is c."' },
      fix: { de: 'c ist der Höhengewinn je Radiant. Eine Umdrehung sind 2π, deshalb ist die Ganghöhe 2π · c: bei c = 0,2 also 1,26 und nicht 0,2.', zh: 'c 是每弧度升高的量。一圈是 2π 弧度，所以螺距是 2π · c：当 c = 0.2 时是 1.26，而不是 0.2。', en: 'c is the gain in height per radian. One turn is 2π, so the pitch is 2π · c: for c = 0.2 that is 1.26, not 0.2.' }
    },
    {
      claim: { de: '„In c · t kann ich für eine Umdrehung einfach 360 einsetzen.“', zh: '“转一圈时，可以直接把 360 代入 c · t。”', en: '"For one turn I can simply put 360 into c · t."' },
      fix: { de: 'Der Regler zeigt Grad, gerechnet wird im Bogenmaß. Mit 360 käme bei c = 0,2 die Höhe 72 heraus statt 1,26. Auch die Ableitungen (cos t)′ = −sin t und (sin t)′ = cos t gelten in dieser einfachen Form nur im Bogenmaß.', zh: '滑块显示的是度，计算时用弧度。若代入 360，c = 0.2 时高度会算成 72，而不是 1.26。而且 (cos t)′ = −sin t 和 (sin t)′ = cos t 这样简单的形式也只在弧度下成立。', en: 'The slider shows degrees, the calculation uses radians. With 360 you would get a height of 72 for c = 0.2 instead of 1.26. The derivatives (cos t)′ = −sin t and (sin t)′ = cos t also hold in this simple form only in radians.' }
    },
    {
      claim: { de: '„Das Tempo ist konstant, also ist auch r′(t) konstant.“', zh: '“速率不变，所以 r′(t) 也不变。”', en: '"The speed is constant, so r′(t) is constant too."' },
      fix: { de: 'Nur die Länge bleibt gleich. Die Richtung dreht sich ständig: Bei t = 0 ist r′ = (0 | 1 | c), bei t = π ist r′ = (0 | −1 | c). Deshalb ist die Bahn gekrümmt.', zh: '不变的只是长度。方向一直在转：t = 0 时 r′ = (0 | 1 | c)，t = π 时 r′ = (0 | −1 | c)。正因如此，轨迹才是弯曲的。', en: 'Only the length stays the same. The direction keeps turning: at t = 0 we have r′ = (0 | 1 | c), at t = π we have r′ = (0 | −1 | c). That is why the path is curved.' }
    },
    {
      claim: { de: '„Die Bogenlänge ist der Abstand zwischen Start und Ende.“', zh: '“弧长就是起点到终点的距离。”', en: '"The arc length is the distance between start and end."' },
      fix: { de: 'Nach einer Umdrehung mit c = 0,2 liegt der Punkt nur 1,26 über dem Start, ist aber 6,41 weit gelaufen. Die Bogenlänge misst entlang der Kurve.', zh: 'c = 0.2 时转一圈后，点只在起点上方 1.26 处，却走了 6.41。弧长是沿着曲线量的。', en: 'After one turn with c = 0.2 the point is only 1.26 above the start but has travelled 6.41. The arc length is measured along the curve.' }
    }
  ],
  life: {
    de: `Der Handlauf einer gleichmäßig gebauten Wendeltreppe mit kreisrundem Grundriss folgt einer Schraubenlinie. Auch ein Schraubengewinde ist so geformt: Bei einer üblichen M6-Schraube mit Regelgewinde bringt eine volle Umdrehung in der Mutter 1 Millimeter Vorschub, das ist ihre Ganghöhe. Die DNA hat die Form einer Doppelhelix, also zweier ineinander gewundener Schraubenlinien.

In der Physik bewegt sich ein geladenes Teilchen in einem homogenen Magnetfeld auf einer Schraubenlinie, wenn seine Geschwindigkeit schräg zu den Feldlinien steht und keine anderen Kräfte wirken.

In der nächsten Lektion „Gradient und Richtungsableitung“ geht es zurück zu den Flächen: Du untersuchst, in welche Richtung eine Fläche am steilsten ansteigt.`,
    zh: `平面图呈圆形、建造均匀的螺旋楼梯，它的扶手沿着一条螺旋线。螺纹也是这种形状：常见的 M6 粗牙螺钉在螺母里转整整一圈，前进 1 毫米，这就是它的螺距。DNA 呈双螺旋形，即两条互相缠绕的螺旋线。

在物理中，带电粒子在匀强磁场中，如果速度与磁感线斜交，并且不受其他力，就沿螺旋线运动。

下一课“梯度与方向导数”回到曲面上：你将研究曲面沿哪个方向上升得最陡。`,
    en: `The handrail of an evenly built spiral staircase with a circular ground plan follows a helix. A screw thread has this shape too: for an ordinary M6 screw with coarse thread, one full turn in the nut advances it by 1 millimetre, which is its pitch. DNA has the form of a double helix, that is, two helices wound around each other.

In physics, a charged particle in a uniform magnetic field moves along a helix if its velocity is at a slant to the field lines and no other forces act.

The next lesson, "Gradient and directional derivative", goes back to surfaces: you will investigate in which direction a surface rises most steeply.`
  },
  quiz: [
    {
      q: { de: 'r(t) = (3 cos t | 3 sin t | 4t). Wie groß ist das Tempo |r′(t)|?', zh: 'r(t) = (3 cos t | 3 sin t | 4t)。速率 |r′(t)| 是多少？', en: 'r(t) = (3 cos t | 3 sin t | 4t). What is the speed |r′(t)|?' },
      options: [
        { de: '5', zh: '5', en: '5' },
        { de: '7', zh: '7', en: '7' },
        { de: '25', zh: '25', en: '25' },
        { de: 'Es hängt von t ab.', zh: '它取决于 t。', en: 'It depends on t.' }
      ],
      answer: 0,
      explain: { de: 'r′(t) = (−3 sin t | 3 cos t | 4), also |r′| = √(9 + 16) = 5.', zh: 'r′(t) = (−3 sin t | 3 cos t | 4)，所以 |r′| = √(9 + 16) = 5。', en: 'r′(t) = (−3 sin t | 3 cos t | 4), so |r′| = √(9 + 16) = 5.' }
    },
    {
      q: { de: 'Wie groß ist die Ganghöhe von r(t) = (2 cos t | 2 sin t | 0,5t)?', zh: 'r(t) = (2 cos t | 2 sin t | 0.5t) 的螺距是多少？', en: 'What is the pitch of r(t) = (2 cos t | 2 sin t | 0.5t)?' },
      options: [
        { de: 'π ≈ 3,14', zh: 'π ≈ 3.14', en: 'π ≈ 3.14' },
        { de: '0,5', zh: '0.5', en: '0.5' },
        { de: '2π ≈ 6,28', zh: '2π ≈ 6.28', en: '2π ≈ 6.28' },
        { de: '4π ≈ 12,57', zh: '4π ≈ 12.57', en: '4π ≈ 12.57' }
      ],
      answer: 0,
      explain: { de: 'Nach t = 2π ist eine Umdrehung geschafft; z wächst um 0,5 · 2π = π. Der Radius 2 spielt dafür keine Rolle.', zh: '经过 t = 2π 转完一圈；z 增加 0.5 · 2π = π。半径 2 对此没有影响。', en: 'After t = 2π one turn is complete; z grows by 0.5 · 2π = π. The radius 2 plays no role here.' }
    },
    {
      q: { de: 'In welche Richtung zeigt r′(t) auf der Schraubenlinie r(t) = (cos t | sin t | 0,2t) bei t = π/2?', zh: '在螺旋线 r(t) = (cos t | sin t | 0.2t) 上，t = π/2 时 r′(t) 指向哪个方向？', en: 'In which direction does r′(t) point on the helix r(t) = (cos t | sin t | 0.2t) at t = π/2?' },
      options: [
        { de: '(−1 | 0 | 0,2)', zh: '(−1 | 0 | 0.2)', en: '(−1 | 0 | 0.2)' },
        { de: '(0 | 1 | 0,2)', zh: '(0 | 1 | 0.2)', en: '(0 | 1 | 0.2)' },
        { de: '(1 | 0 | 0,2)', zh: '(1 | 0 | 0.2)', en: '(1 | 0 | 0.2)' },
        { de: '(0 | −1 | 0)', zh: '(0 | −1 | 0)', en: '(0 | −1 | 0)' }
      ],
      answer: 0,
      explain: { de: 'r′(t) = (−sin t | cos t | 0,2), und sin(π/2) = 1, cos(π/2) = 0.', zh: 'r′(t) = (−sin t | cos t | 0.2)，而 sin(π/2) = 1，cos(π/2) = 0。', en: 'r′(t) = (−sin t | cos t | 0.2), and sin(π/2) = 1, cos(π/2) = 0.' }
    }
  ],
  ledger: [
    { v: 0.63, calc: () => 2 * Math.PI * 0.1, note: 'pitch c=0.1' },
    { v: 6.31, calc: () => 2 * Math.PI * Math.sqrt(1.01), note: 'arc length one turn c=0.1' },
    { v: 1.26, calc: () => 2 * Math.PI * 0.2, note: 'pitch c=0.2' },
    { v: 1.020, calc: () => Math.sqrt(1 + 0.04), note: 'helix speed c=0.2' },
    { v: 6.41, calc: () => 2 * Math.PI * Math.sqrt(1.04), note: 'helix arc length c=0.2' },
    { v: 0.215, calc: () => Math.sqrt(1 / (16 * Math.PI * Math.PI) + 0.04), note: 'cone speed t=0' },
    { v: 1.023, calc: () => Math.sqrt(1 / (16 * Math.PI * Math.PI) + 1 + 0.04), note: 'cone speed t=4π' },
    { v: 7.08, calc: () => { let s = 0; const n = 400, T = 4 * Math.PI; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * T, a = u / (4 * Math.PI); s += Math.sqrt(1 / (16 * Math.PI * Math.PI) + a * a + 0.04) * T / n; } return s; }, note: 'cone arc length to 720°' },
    { v: 6.28, calc: () => 2 * Math.PI, note: 'circumference' },
    { v: 72, calc: () => 0.2 * 360, note: 'wrong degree substitution' },
    { v: 5, calc: () => Math.hypot(3, 4), note: 'quiz 1' },
    { v: 3.14, calc: () => 0.5 * 2 * Math.PI, note: 'quiz 2' }
  ]
});
