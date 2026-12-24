/* A-D12 · Wissen: Vektorfelder und Feldlinien / 向量场与场线 / Vector fields and field lines */
Lab.deep({
  id: 'A-D12',
  lead: {
    de: 'Ein **Vektorfeld** F gibt jedem Punkt einen [[vektor|Vektor]], also eine Richtung und einen Betrag. Eine **Feldlinie** ist eine Kurve, die überall in Richtung dieser Pfeile läuft. Aus der Formel von F kann man oft beweisen, welche Gestalt die Feldlinien haben.',
    zh: '**向量场** F 给每个点指定一个[[vektor|向量]]，也就是一个方向和一个大小。**场线**是处处沿着这些箭头方向前进的曲线。从 F 的表达式出发，常常可以证明场线是什么形状。',
    en: 'A **vector field** F gives every point a [[vektor|vector]], that is, a direction and a magnitude. A **field line** is a curve that follows these arrows everywhere. From the formula of F you can often prove what shape the field lines have.'
  },
  seen: {
    de: `Du hast mit dem **Wirbelfeld** F = (−y | x | 0) begonnen. Die violetten Pfeile drehen sich um die z-Achse. Vom Startpunkt x₀ = 1 und dann x₀ = 2 hast du die rote Feldlinie gezeichnet: beide Male ein Kreis, außen mit doppeltem Betrag |F|.

Beim **Quellenfeld** F = (x | y | z) zeigen die Pfeile vom Ursprung weg. Die Feldlinie lief geradeaus und verließ den gezeichneten Bereich. Beim **Gradienten des Hügels** z = 2 · e^(−(x² + y²)/2) lief die Linie von x₀ = 2 geradewegs zum Gipfel (0 | 0). Beim **Schraubenfeld** F = (−y | x | 0,3) startete sie in der Höhe z = −0,9 und wand sich nach oben.

Unter dem Bild stehen der Vektor am Startpunkt, sein Betrag und der Endpunkt der gezeichneten Linie:

<table><tr><th>Feld</th><th>x₀</th><th>|F| am Start</th><th>Ende der Linie</th></tr><tr><td>Wirbel</td><td>1</td><td>1,00</td><td>(1,00 | 0,02 | 0,00)</td></tr><tr><td>Wirbel</td><td>2</td><td>2,00</td><td>(2,00 | 0,03 | 0,00)</td></tr><tr><td>Quelle</td><td>1</td><td>1,00</td><td>(2,23 | 0,00 | 0,00)</td></tr><tr><td>Gradient</td><td>2</td><td>0,54</td><td>(0,00 | 0,00 | 0,00)</td></tr><tr><td>Schraube</td><td>1</td><td>1,04</td><td>(0,95 | 0,31 | 1,08)</td></tr></table>

Der Rechner nähert die Linien in kleinen Schritten an und hört irgendwann auf. Beim Wirbel endet er kurz nach einer vollen Runde, deshalb steht dort 0,02 (bei x₀ = 2: 0,03) statt 0.`,
    zh: `你从**涡旋场** F = (−y | x | 0) 开始。紫色箭头绕 z 轴旋转。你从起点 x₀ = 1、再从 x₀ = 2 画出红色场线：两次都是圆，外面那个圆上的 |F| 是里面的两倍。

在**源场** F = (x | y | z) 中，箭头背离原点。场线笔直向外，离开了画出的区域。在**小山的梯度场**（小山为 z = 2 · e^(−(x² + y²)/2)）中，从 x₀ = 2 出发的线径直走向山顶 (0 | 0)。在**螺旋场** F = (−y | x | 0.3) 中，场线从高度 z = −0.9 出发，盘旋上升。

图下方显示起点处的向量、它的大小以及所画场线的终点：

<table><tr><th>场</th><th>x₀</th><th>起点处 |F|</th><th>场线终点</th></tr><tr><td>涡旋</td><td>1</td><td>1.00</td><td>(1.00 | 0.02 | 0.00)</td></tr><tr><td>涡旋</td><td>2</td><td>2.00</td><td>(2.00 | 0.03 | 0.00)</td></tr><tr><td>源</td><td>1</td><td>1.00</td><td>(2.23 | 0.00 | 0.00)</td></tr><tr><td>梯度</td><td>2</td><td>0.54</td><td>(0.00 | 0.00 | 0.00)</td></tr><tr><td>螺旋</td><td>1</td><td>1.04</td><td>(0.95 | 0.31 | 1.08)</td></tr></table>

计算机是一小步一小步地近似画出场线的，到某处就停下。涡旋场的线在转满一圈后稍过一点才结束，所以那里显示 0.02（x₀ = 2 时为 0.03）而不是 0。`,
    en: `You started with the **vortex field** F = (−y | x | 0). The violet arrows turn around the z-axis. From the start point x₀ = 1 and then x₀ = 2 you drew the red field line: a circle both times, with twice the magnitude |F| on the outer one.

In the **source field** F = (x | y | z) the arrows point away from the origin. The field line ran straight out and left the drawn region. In the **gradient of the hill** z = 2 · e^(−(x² + y²)/2) the line from x₀ = 2 went straight to the summit (0 | 0). In the **screw field** F = (−y | x | 0.3) it started at height z = −0.9 and wound upwards.

Below the picture you see the vector at the start point, its magnitude and the end point of the drawn line:

<table><tr><th>Field</th><th>x₀</th><th>|F| at start</th><th>End of the line</th></tr><tr><td>vortex</td><td>1</td><td>1.00</td><td>(1.00 | 0.02 | 0.00)</td></tr><tr><td>vortex</td><td>2</td><td>2.00</td><td>(2.00 | 0.03 | 0.00)</td></tr><tr><td>source</td><td>1</td><td>1.00</td><td>(2.23 | 0.00 | 0.00)</td></tr><tr><td>gradient</td><td>2</td><td>0.54</td><td>(0.00 | 0.00 | 0.00)</td></tr><tr><td>screw</td><td>1</td><td>1.04</td><td>(0.95 | 0.31 | 1.08)</td></tr></table>

The computer approximates the lines in small steps and stops at some point. For the vortex it ends just after one full round, so it shows 0.02 (for x₀ = 2: 0.03) instead of 0.`
  },
  why: {
    de: `**Was heißt „der Richtung folgen“?** Beschreibe die Kurve durch r(t) = (x(t) | y(t) | z(t)). Die Ableitung r′(t) ist ein Vektor in Richtung der [[tangente]]. Er soll mit dem Feldvektor an dieser Stelle übereinstimmen: r′(t) = F(r(t)). Stell dir t als Zeit vor: Ein Teilchen hat an jedem Ort genau die Geschwindigkeit, die das Feld dort vorschreibt, wie ein Blatt in einer gleichbleibenden Strömung. Ist F stetig differenzierbar (alle unsere Felder sind es), so gibt es zu jedem Startpunkt genau eine solche Lösung.

**Wirbel: warum Kreise?** Verfolge das Abstandsquadrat x² + y² zur Achse. Nach der Kettenregel ist seine Ableitung 2x · x′ + 2y · y′ = 2x · (−y) + 2y · x = 0. Der Abstand bleibt also gleich, und wegen z′ = 0 auch die Höhe. Außerhalb der Achse ist das Tempo |r′| gleich diesem Abstand, also konstant und nicht null: Der Punkt läuft den ganzen Kreis ab, immer wieder.

**Quelle: warum Strahlen?** r′ = r bedeutet: Die Geschwindigkeit zeigt immer in Richtung des Ortsvektors. r(t) = eᵗ · r(0) erfüllt das und ist wegen der Eindeutigkeit die Lösung. Also bewegt sich der Punkt auf einem Strahl, und zwar immer schneller.

**Schraube:** In x und y ist es der Wirbel, dazu kommt z′ = 0,3: gleichmäßiger Anstieg.

**Gradient: warum nie im Kreis?** Hier ist F = ∇f mit f(x, y) als Höhe des Hügels. Entlang einer Feldlinie ändert sich die Höhe mit der Rate

(d/dt) f(r(t)) = ∇f · r′ = ∇f · ∇f = |∇f|²

Das ist nie negativ und nur dort null, wo ∇f = 0 ist. An einer solchen Stelle steht das Teilchen für immer still. Wegen der Eindeutigkeit kann eine Linie, die woanders startet, sie in endlicher Zeit nicht erreichen. Ihre Höhe wächst also ständig. Eine geschlossene Linie käme zum Start und damit zur alten Höhe zurück: ein Widerspruch. Längs einer [[hoehenlinie|Höhenlinie]] bleibt f gleich; für einen Tangentenvektor v der Höhenlinie gilt daher ∇f · v = 0. Deshalb schneiden die Feldlinien die Höhenlinien senkrecht. Und unter allen Richtungen steigt f in Richtung von ∇f am stärksten.`,
    zh: `**“沿着方向走”是什么意思？** 用 r(t) = (x(t) | y(t) | z(t)) 描述曲线。导数 r′(t) 是沿[[tangente]]方向的向量。要求它和该处的场向量相同：r′(t) = F(r(t))。把 t 想成时间：粒子在每个地点的速度恰好是场在那里规定的速度，就像稳定水流中的一片叶子。如果 F 连续可微（本课的场都是如此），那么过每个起点恰好有一个这样的解。

**涡旋场：为什么是圆？** 考察到轴的距离的平方 x² + y²。由链式法则，它的导数是 2x · x′ + 2y · y′ = 2x · (−y) + 2y · x = 0。所以距离保持不变；又因为 z′ = 0，高度也不变。在轴以外，速率 |r′| 等于这个距离，是不为零的常数：点会一圈又一圈地走完整个圆。

**源场：为什么是射线？** r′ = r 表示速度总是沿位置向量的方向。r(t) = eᵗ · r(0) 满足这一点，由唯一性它就是所求的解。所以点沿一条射线运动，而且越来越快。

**螺旋场：** x、y 方向就是涡旋场，再加上 z′ = 0.3：匀速上升。

**梯度场：为什么永远不会绕圈？** 这里 F = ∇f，f(x, y) 是小山的高度。沿场线高度的变化率为

(d/dt) f(r(t)) = ∇f · r′ = ∇f · ∇f = |∇f|²

它不会是负的，只有在 ∇f = 0 处才为零。位于这种点的粒子永远静止。由唯一性，从别处出发的线不可能在有限时间内到达它。所以高度一直在增加。闭合的线会回到起点，也就回到原来的高度：矛盾。沿[[hoehenlinie|等高线]] f 不变，所以它的切向量 v 满足 ∇f · v = 0。因此场线与等高线垂直。并且在所有方向中，沿 ∇f 的方向 f 上升得最快。`,
    en: `**What does "follow the direction" mean?** Describe the curve by r(t) = (x(t) | y(t) | z(t)). The derivative r′(t) is a vector along the [[tangente]]. It shall agree with the field vector at that place: r′(t) = F(r(t)). Think of t as time: a particle has at every place exactly the velocity the field prescribes there, like a leaf in a steady current. If F is continuously differentiable (all our fields are), there is exactly one such solution for every start point.

**Vortex: why circles?** Follow the squared distance x² + y² from the axis. By the chain rule its derivative is 2x · x′ + 2y · y′ = 2x · (−y) + 2y · x = 0. So the distance stays the same, and since z′ = 0 so does the height. Off the axis the speed |r′| equals this distance, so it is constant and not zero: the point runs round the whole circle, again and again.

**Source: why rays?** r′ = r means the velocity always points along the position vector. r(t) = eᵗ · r(0) satisfies this and, by uniqueness, is the solution. So the point moves along a ray, faster and faster.

**Screw:** in x and y it is the vortex, plus z′ = 0.3: a steady climb.

**Gradient: why never in a circle?** Here F = ∇f, with f(x, y) the height of the hill. Along a field line the height changes at the rate

(d/dt) f(r(t)) = ∇f · r′ = ∇f · ∇f = |∇f|²

This is never negative and is zero only where ∇f = 0. At such a place a particle stays at rest for ever. By uniqueness, a line starting elsewhere cannot reach it in finite time. So its height keeps growing. A closed line would return to the start and hence to the old height: a contradiction. Along a [[hoehenlinie|contour line]] f stays the same; so a tangent vector v of it satisfies ∇f · v = 0. That is why field lines cross contour lines at right angles. And among all directions f rises most steeply along ∇f.`
  },
  formula: {
    intro: {
      de: 'Eine Feldlinie ist die Lösung einer [[differentialgleichung|Differentialgleichung]] mit Startpunkt.',
      zh: '场线是带起点的[[differentialgleichung|微分方程]]的解。',
      en: 'A field line is the solution of a [[differentialgleichung|differential equation]] with a start point.'
    },
    eq: 'r′(t) = F(r(t))    r(0) = r₀',
    read: {
      de: '„r Strich von t ist gleich F an der Stelle r von t“, Start im Punkt r null.',
      zh: '“r 一撇 t 等于 F 在 r(t) 处的值”，起点为 r 零。',
      en: '"r prime of t equals F at r of t", starting at the point r nought.'
    },
    symbols: [
      ['r(t)', { de: 'Ortsvektor des Punktes auf der Kurve', zh: '曲线上点的位置向量', en: 'position vector of the point on the curve' }],
      ['r′(t)', { de: 'Ableitung, jede Komponente einzeln; tangential zur Kurve', zh: '导数，按分量求；沿曲线切向', en: 'derivative, component by component; tangent to the curve' }],
      ['F', { de: 'Vektorfeld', zh: '向量场', en: 'vector field' }],
      ['r₀', { de: 'Startpunkt', zh: '起点', en: 'start point' }]
    ],
    example: {
      de: `Schraubenfeld mit Start (1 | 0 | −0,9): r(t) = (cos t | sin t | 0,3t − 0,9). Ableiten: r′(t) = (−sin t | cos t | 0,3). Einsetzen: F(r(t)) = (−sin t | cos t | 0,3). Beides stimmt überein.

Die Zeichnung endet bei t = 6,6. Dort ist z = 0,3 · 6,6 − 0,9 = 1,08, wie unter dem Bild angezeigt. Am Start ist |F| = √(1² + 0,3²) ≈ 1,04.`,
      zh: `螺旋场，起点 (1 | 0 | −0.9)：r(t) = (cos t | sin t | 0.3t − 0.9)。求导：r′(t) = (−sin t | cos t | 0.3)。代入：F(r(t)) = (−sin t | cos t | 0.3)。两者一致。

画出的线到 t = 6.6 为止。那里 z = 0.3 · 6.6 − 0.9 = 1.08，与图下方显示的一致。起点处 |F| = √(1² + 0.3²) ≈ 1.04。`,
      en: `Screw field with start (1 | 0 | −0.9): r(t) = (cos t | sin t | 0.3t − 0.9). Differentiate: r′(t) = (−sin t | cos t | 0.3). Substitute: F(r(t)) = (−sin t | cos t | 0.3). The two agree.

The drawing ends at t = 6.6. There z = 0.3 · 6.6 − 0.9 = 1.08, as shown below the picture. At the start |F| = √(1² + 0.3²) ≈ 1.04.`
    },
    deeper: {
      de: 'Beim Gradientenfeld liegt der Startpunkt auf der x-Achse, also bleibt y = 0 und es gilt x′ = −2x · e^(−x²/2). Für x > 0 ist x′ < 0: Der Punkt wandert zur 0. Nahe 0 wird er immer langsamer und erreicht sie in keiner endlichen Zeit. Die Anzeige 0,00 ist gerundet.',
      zh: '在梯度场中，起点在 x 轴上，所以 y 一直为 0，且 x′ = −2x · e^(−x²/2)。当 x > 0 时 x′ < 0：点向 0 靠近；在 0 附近它越走越慢，在任何有限时间内都到不了。显示的 0.00 是舍入的结果。',
      en: 'In the gradient field the start point lies on the x-axis, so y stays 0 and x′ = −2x · e^(−x²/2). For x > 0 we have x′ < 0: the point moves towards 0. Near 0 it gets slower and slower and does not reach it in any finite time. The displayed 0.00 is rounded.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Feldlinie ist einer der gezeichneten Pfeile, nur verlängert.“', zh: '“场线就是把某一个画出的箭头延长。”', en: '"A field line is one of the drawn arrows, just extended."' },
      fix: { de: 'Jeder Pfeil gilt nur für seinen Punkt. Die Feldlinie ändert unterwegs ihre Richtung, sobald sich F ändert. Beim Wirbel führt ein gerade verlängerter Pfeil vom Kreis weg.', zh: '每个箭头只属于它所在的那个点。只要 F 改变，场线的方向也随之改变。在涡旋场中，把箭头笔直延长会离开那个圆。', en: 'Each arrow belongs only to its own point. The field line changes direction on the way as soon as F changes. In the vortex, extending an arrow straight leads off the circle.' }
    },
    {
      claim: { de: '„Die Länge der Pfeile bestimmt die Form der Feldlinien.“', zh: '“箭头的长短决定场线的形状。”', en: '"The length of the arrows determines the shape of the field lines."' },
      fix: { de: 'Die Form hängt nur von der Richtung ab (außerhalb der Nullstellen von F). 2F hat dieselben Linien wie F, sie werden nur doppelt so schnell durchlaufen. Außerdem sind die Pfeile im Bild verkleinert und nach oben begrenzt; den wahren Betrag am Startpunkt zeigt |F|.', zh: '在 F 不为零的地方，形状只取决于方向。2F 与 F 有相同的场线，只是走得快一倍。另外，图中的箭头是缩小的，而且长度有上限；起点处的真实大小要看 |F|。', en: 'The shape depends only on the direction (away from the zeros of F). 2F has the same lines as F, only traversed twice as fast. Moreover the arrows in the picture are scaled down and capped in length; |F| shows the true magnitude at the start point.' }
    },
    {
      claim: { de: '„Alle Feldlinien schließen sich irgendwann.“', zh: '“所有场线最终都会闭合。”', en: '"All field lines close up eventually."' },
      fix: { de: 'Beim Wirbel ja, bei Quelle und Schraube laufen sie weg, beim Gradienten führen sie bergauf und kehren nie an den Start zurück.', zh: '涡旋场是闭合的；源场和螺旋场的线一去不返；梯度场的线一直上坡，永远回不到起点。', en: 'They do in the vortex; in the source and screw fields they run away, and in a gradient field they lead uphill and never return to the start.' }
    }
  ],
  life: {
    de: `Wetterkarten zeigen den **Wind** als Vektorfeld: an vielen Orten ein Pfeil oder ein Windsymbol. Streut man Eisenfeilspäne um einen Magneten, ordnen sie sich zu Linien, die die Richtung des Magnetfelds sichtbar machen. Im Windkanal macht Rauch bei gleichmäßiger Strömung die Linien sichtbar, denen die Luft folgt. In der Physik zeigen die Linien des elektrischen Felds einer einzelnen positiven Punktladung strahlenförmig nach außen, ähnlich wie beim Quellenfeld, nur wird der Betrag dort nach außen kleiner.

In der nächsten Lektion „Richtungsfelder und das Euler-Verfahren“ folgst du in kleinen geraden Schritten den vorgegebenen Steigungen und näherst so Lösungen von Differentialgleichungen an.`,
    zh: `天气图把**风**表示为向量场：在许多地点画一个箭头或风向符号。在磁铁周围撒上铁屑，它们会排成线，显示出磁场的方向。在风洞里，当气流稳定时，烟雾能显示出空气所沿的路线。在物理学中，单个正点电荷的电场线呈放射状向外，和源场相似，只是那里场的大小越往外越小。

下一课“方向场与欧拉法”中，你将沿着给定的斜率一小段一小段地直线前进，从而近似求出微分方程的解。`,
    en: `Weather maps show **wind** as a vector field: an arrow or wind symbol at many places. Iron filings sprinkled around a magnet line up into lines that show the direction of the magnetic field. In a wind tunnel, smoke in a steady flow shows the lines the air follows. In physics, the electric field lines of a single positive point charge point radially outwards, much like the source field, except that there the magnitude gets smaller further out.

In the next lesson, "Slope fields and Euler's method", you follow prescribed slopes in small straight steps and so approximate solutions of differential equations.`
  },
  quiz: [
    {
      q: { de: 'Welche Kurve r(t) ist eine Feldlinie von F = (−y | x | 0) durch den Punkt (3 | 0 | 0)?', zh: '哪条曲线 r(t) 是场 F = (−y | x | 0) 过点 (3 | 0 | 0) 的场线？', en: 'Which curve r(t) is a field line of F = (−y | x | 0) through the point (3 | 0 | 0)?' },
      options: [
        { de: 'r(t) = (3 cos t | 3 sin t | 0)', zh: 'r(t) = (3 cos t | 3 sin t | 0)', en: 'r(t) = (3 cos t | 3 sin t | 0)' },
        { de: 'r(t) = (3 | 3t | 0)', zh: 'r(t) = (3 | 3t | 0)', en: 'r(t) = (3 | 3t | 0)' },
        { de: 'r(t) = (3 eᵗ | 0 | 0)', zh: 'r(t) = (3 eᵗ | 0 | 0)', en: 'r(t) = (3 eᵗ | 0 | 0)' }
      ],
      answer: 0,
      explain: { de: 'r′ = (−3 sin t | 3 cos t | 0) ist gleich F(r(t)). Die Gerade (3 | 3t | 0) stimmt nur bei t = 0, der Strahl gehört zum Quellenfeld.', zh: 'r′ = (−3 sin t | 3 cos t | 0) 等于 F(r(t))。直线 (3 | 3t | 0) 只在 t = 0 时符合，那条射线属于源场。', en: 'r′ = (−3 sin t | 3 cos t | 0) equals F(r(t)). The line (3 | 3t | 0) fits only at t = 0, the ray belongs to the source field.' }
    },
    {
      q: { de: 'G = 3 · F. Was gilt für die Feldlinien von G im Vergleich zu denen von F?', zh: 'G = 3 · F。G 的场线与 F 的场线相比如何？', en: 'G = 3 · F. How do the field lines of G compare with those of F?' },
      options: [
        { de: 'Gleiche Kurven, dreimal so schnell durchlaufen', zh: '曲线相同，走得快三倍', en: 'Same curves, traversed three times as fast' },
        { de: 'Kurven, die dreimal so weit vom Ursprung entfernt sind', zh: '离原点远三倍的曲线', en: 'Curves three times as far from the origin' },
        { de: 'Kurven, die senkrecht zu denen von F stehen', zh: '与 F 的场线垂直的曲线', en: 'Curves perpendicular to those of F' }
      ],
      answer: 0,
      explain: { de: 'Die Richtung bleibt überall dieselbe, nur der Betrag wird verdreifacht. s(t) = r(3t) erfüllt s′ = 3F(s).', zh: '各处方向不变，只是大小变为三倍。s(t) = r(3t) 满足 s′ = 3F(s)。', en: 'The direction stays the same everywhere, only the magnitude triples. s(t) = r(3t) satisfies s′ = 3F(s).' }
    },
    {
      q: { de: 'Für f(x, y) = x² + y² ist F = ∇f. Wie verlaufen die Feldlinien außerhalb des Ursprungs?', zh: '对 f(x, y) = x² + y²，取 F = ∇f。原点以外的场线是怎样的？', en: 'For f(x, y) = x² + y² let F = ∇f. How do the field lines run outside the origin?' },
      options: [
        { de: 'Als Strahlen vom Ursprung nach außen', zh: '从原点向外的射线', en: 'As rays outwards from the origin' },
        { de: 'Als Kreise um den Ursprung', zh: '绕原点的圆', en: 'As circles around the origin' },
        { de: 'Als Strahlen zum Ursprung hin', zh: '指向原点的射线', en: 'As rays towards the origin' }
      ],
      answer: 0,
      explain: { de: 'F = (2x | 2y) zeigt vom Ursprung weg. Die Kreise sind die Höhenlinien, und die Feldlinien stehen senkrecht darauf, in Richtung wachsender Höhe.', zh: 'F = (2x | 2y) 背离原点。圆是等高线，场线与它们垂直，指向高度增加的方向。', en: 'F = (2x | 2y) points away from the origin. The circles are the contour lines, and the field lines are perpendicular to them, towards increasing height.' }
    }
  ],
  ledger: [
    { v: 1.00, calc: () => Math.hypot(0, 1), note: '|F| vortex at x0=1' },
    { v: 2.00, calc: () => Math.hypot(0, 2), note: '|F| vortex at x0=2' },
    { v: 0.02, calc: () => Math.sin(6.3), note: 'vortex line end y, x0=1' },
    { v: 0.03, calc: () => 2 * Math.sin(6.3), note: 'vortex line end y, x0=2' },
    { v: 2.23, calc: () => Math.exp(0.8), note: 'source line end x, first RK4 step beyond 2.2' },
    { v: 0.54, calc: () => 4 * Math.exp(-2), note: '|grad f| at (2|0)' },
    { v: 1.04, calc: () => Math.hypot(1, 0.3), note: '|F| screw at start' },
    { v: 0.95, calc: () => Math.cos(6.6), note: 'screw end x' },
    { v: 0.31, calc: () => Math.sin(6.6), note: 'screw end y' },
    { v: 1.08, calc: () => 0.3 * 6.6 - 0.9, note: 'screw end z' },
    { v: -0.9, calc: () => -0.9, note: 'screw start height (sim)' },
    { v: 0.9, calc: () => 0.9, note: 'screw start offset in r(t)' },
    { v: 0.3, calc: () => 0.3, note: 'z component of screw field' },
    { v: 6.6, calc: () => 6.6, note: 'parameter length of drawn line' }
  ]
});
