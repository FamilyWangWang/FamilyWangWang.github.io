/* A-D21 · Wissen: Krümmung und Torsion, das begleitende Dreibein / 曲率与挠率 / Curvature and torsion */
Lab.deep({
  id: 'A-D21',
  lead: {
    de: 'An jeder Stelle einer Raumkurve kann man zwei Fragen stellen: Wie stark biegt sie ab, und wie schnell dreht sie sich aus ihrer Ebene heraus? Die Antworten heißen **Krümmung κ** und **Torsion τ**. Messen kann man sie mit drei Pfeilen, die mit der Kurve mitwandern: dem [[dreibein|begleitenden Dreibein]].',
    zh: '在空间曲线的每一点，都可以问两个问题：它弯得有多厉害？它以多快的速度从自己所在的平面中扭出去？答案就是**曲率 κ** 和**挠率 τ**。借助三支随曲线一起移动的箭头，即[[dreibein]]，就能度量它们。',
    en: 'At every point of a space curve you can ask two questions: how sharply does it bend, and how fast does it twist out of its plane? The answers are the **curvature κ** and the **torsion τ**. You measure them with three arrows that travel along the curve: the [[dreibein|moving frame]].'
  },
  seen: {
    de: `Zuerst sahst du die Schraubenlinie r(t) = (cos t | sin t | c·t) mit c = 0,3 an der Stelle t = 90°. Dort saßen drei Pfeile: **T** (rot) in Fahrtrichtung, **N** (grün) zur Innenseite der Biegung, **B** (blau) senkrecht zu beiden.

Mit c = 0 wurde daraus ein Kreis mit Radius 1. Der orange **Schmiegkreis** deckte sich mit ihm, die Anzeige nannte κ = 1,000 und τ = 0,000. Dann hast du die Schraube steiler gezogen:

<table><tr><th>c</th><th>κ</th><th>Krümmungsradius</th><th>τ</th></tr><tr><td>0</td><td>1,000</td><td>1,00</td><td>0,000</td></tr><tr><td>0,3</td><td>0,917</td><td>1,09</td><td>0,275</td></tr><tr><td>1</td><td>0,500</td><td>2,00</td><td>0,500</td></tr><tr><td>2</td><td>0,200</td><td>5,00</td><td>0,400</td></tr></table>

Die Krümmung fiel also immer weiter. Die Torsion stieg erst, war bei c = 1 am größten und sank dann wieder.

Bei der Ellipse r(t) = (2 cos t | sin t | 0) zeigte die Anzeige bei t = 90° κ = 0,250 (Radius 4,00) und bei t = 0° κ = 2,000 (Radius 0,50). Die Torsion blieb 0.

Zuletzt suchtest du auf der **Viviani-Kurve** eine Stelle mit Torsion 0. Sie liegt bei t = 180° und ebenso bei t = 540°. Das sind ihr höchster und ihr tiefster Punkt auf der Kugel. Im Diagramm wechselt die blaue Linie dort ihr Vorzeichen.`,
    zh: `首先你看到的是 c = 0.3 的螺旋线 r(t) = (cos t | sin t | c·t)，位置在 t = 90°。那里有三支箭头：**T**（红）指向前进方向，**N**（绿）指向弯曲的内侧，**B**（蓝）与前两者都垂直。

取 c = 0 时它变成半径为 1 的圆。橙色的**密切圆**与它重合，读数给出 κ = 1.000、τ = 0.000。然后你把螺旋拉陡：

<table><tr><th>c</th><th>κ</th><th>曲率半径</th><th>τ</th></tr><tr><td>0</td><td>1.000</td><td>1.00</td><td>0.000</td></tr><tr><td>0.3</td><td>0.917</td><td>1.09</td><td>0.275</td></tr><tr><td>1</td><td>0.500</td><td>2.00</td><td>0.500</td></tr><tr><td>2</td><td>0.200</td><td>5.00</td><td>0.400</td></tr></table>

可见曲率一直在减小。挠率先增大，在 c = 1 时最大，然后又减小。

对椭圆 r(t) = (2 cos t | sin t | 0)，读数在 t = 90° 时是 κ = 0.250（半径 4.00），在 t = 0° 时是 κ = 2.000（半径 0.50）。挠率始终为 0。

最后，你在**维维亚尼曲线**上寻找挠率为 0 的位置。它在 t = 180° 处，t = 540° 处也是如此。这两点是这条曲线在球面上的最高点和最低点。图表中蓝线在那里改变符号。`,
    en: `First you saw the helix r(t) = (cos t | sin t | c·t) with c = 0.3 at t = 90°. Three arrows sat there: **T** (red) in the direction of travel, **N** (green) towards the inside of the bend, **B** (blue) perpendicular to both.

With c = 0 it became a circle of radius 1. The orange **osculating circle** coincided with it, and the readout gave κ = 1.000 and τ = 0.000. Then you pulled the helix steeper:

<table><tr><th>c</th><th>κ</th><th>radius of curvature</th><th>τ</th></tr><tr><td>0</td><td>1.000</td><td>1.00</td><td>0.000</td></tr><tr><td>0.3</td><td>0.917</td><td>1.09</td><td>0.275</td></tr><tr><td>1</td><td>0.500</td><td>2.00</td><td>0.500</td></tr><tr><td>2</td><td>0.200</td><td>5.00</td><td>0.400</td></tr></table>

So the curvature kept falling. The torsion first rose, was largest at c = 1 and then fell again.

For the ellipse r(t) = (2 cos t | sin t | 0) the readout showed κ = 0.250 (radius 4.00) at t = 90° and κ = 2.000 (radius 0.50) at t = 0°. The torsion stayed 0.

Finally, on the **Viviani curve**, you looked for a point with torsion 0. There is one at t = 180° and another at t = 540°. These are its highest and lowest points on the sphere. In the diagram the blue line changes sign there.`
  },
  why: {
    de: `**Die drei Richtungen.** Der [[ableitung|Ableitungsvektor]] r′(t) zeigt in Fahrtrichtung. Auf die Länge 1 gebracht ist er T. Weil T immer die Länge 1 hat, gilt T · T = 1. Ableiten ergibt 2 · T · T′ = 0: Die Änderung von T steht senkrecht auf T. Ihre Richtung ist N. B = T × N ist das [[kreuzprodukt|Kreuzprodukt]] und steht senkrecht auf beiden.

**Die Schmiegebene** ist die Ebene, die T und N aufspannen. In ihr liegt auch der Schmiegkreis, und B steht wie ein Fahnenmast senkrecht auf ihr. Kippt dieser Mast beim Weiterfahren zur Seite, so verlässt die Kurve ihre bisherige Ebene.

**Krümmung** gibt an, wie schnell sich die Richtung T ändert, bezogen auf den zurückgelegten Weg s: κ = |dT/ds|. Bei einem Kreis mit Radius R dreht sich T auf dem Bogen s = R · φ um den Winkel φ (im Bogenmaß). Also ist κ = φ / s = 1 / R. Kleiner Kreis, starke Krümmung. Der Schmiegkreis überträgt das auf jede Kurve: Er hat dort dieselbe Tangente und dieselbe Krümmung.

**Die Schraubenlinie nachgerechnet.** r′ = (−sin t | cos t | c) hat die Länge w = √(1 + c²). Dann ist T = r′ / w und T′ = (−cos t | −sin t | 0) / w. Pro Weglänge muss man noch einmal durch w teilen: κ = 1 / w² = 1 / (1 + c²). N zeigt waagerecht zur Achse, und B = (c·sin t | −c·cos t | 1) / w.

**Torsion** misst die Drehung von B pro Weg. Man schreibt dB/ds = −τ · N. Bei der Schraubenlinie ergibt Ableiten von B und Teilen durch w (c·cos t | c·sin t | 0) / (1 + c²). Das ist −τ · N mit τ = c / (1 + c²).

**Warum ist c = 1 das Maximum?** Aus (1 − c)² ≥ 0 folgt 1 + c² ≥ 2c, also τ ≤ 1/2. Gleichheit gilt nur bei c = 1.

**Warum bedeutet τ = 0 überall „eben“?** Dann ändert sich B nie. Der Ausdruck B · r(t) hat die Ableitung B · r′ = 0, ist also konstant. Das ist genau die Gleichung einer Ebene. Vorausgesetzt ist, dass κ nirgends 0 ist, sonst ist N nicht festgelegt.

**Und die Ellipse?** Stell dir vor, du läufst auf ihr wie auf einer Rennbahn. An den Enden der langen Achse musst du auf kurzer Strecke fast umkehren: Dort ändert sich T schnell, und κ ist groß. An den flachen Seiten gehst du fast geradeaus, und κ ist klein. Die Gerade ist der Grenzfall: T ändert sich nie, also ist κ = 0.`,
    zh: `**三个方向。** [[ableitung|导数向量]] r′(t) 指向前进方向。把它的长度化为 1，就得到 T。由于 T 的长度恒为 1，有 T · T = 1。求导得 2 · T · T′ = 0：T 的变化与 T 垂直。这个变化的方向就是 N。B = T × N 是[[kreuzprodukt]]，与两者都垂直。

**密切平面**是由 T 和 N 张成的平面。密切圆也在这个平面内，而 B 像旗杆一样垂直立在上面。如果前进时旗杆向一侧倾斜，曲线就离开了原来的平面。

**曲率**表示方向 T 相对于走过的路程 s 变化得有多快：κ = |dT/ds|。对半径为 R 的圆，走过弧长 s = R · φ 时，T 转过角度 φ（弧度制）。所以 κ = φ / s = 1 / R。圆越小，弯得越厉害。密切圆把这一点推广到任意曲线：它在该点有相同的切线和相同的曲率。

**验算螺旋线。** r′ = (−sin t | cos t | c) 的长度是 w = √(1 + c²)。于是 T = r′ / w，T′ = (−cos t | −sin t | 0) / w。要按单位路程计算，还得再除以 w：κ = 1 / w² = 1 / (1 + c²)。N 水平地指向轴，B = (c·sin t | −c·cos t | 1) / w。

**挠率**度量 B 在单位路程上的转动，记作 dB/ds = −τ · N。对螺旋线，把 B 求导再除以 w，得 (c·cos t | c·sin t | 0) / (1 + c²)。它等于 −τ · N，其中 τ = c / (1 + c²)。

**为什么 c = 1 时最大？** 由 (1 − c)² ≥ 0 得 1 + c² ≥ 2c，所以 τ ≤ 1/2。仅当 c = 1 时取等号。

**为什么处处 τ = 0 就意味着“在平面内”？** 这时 B 始终不变。表达式 B · r(t) 的导数是 B · r′ = 0，所以它是常数。这正是一个平面的方程。前提是 κ 处处不为 0，否则 N 无法确定。

**椭圆呢？** 想象你像在跑道上一样沿着它走。在长轴两端，你必须在很短的路程内几乎掉头：那里 T 变化很快，κ 很大。在平缓的两侧，你几乎直走，κ 很小。直线是极限情形：T 从不改变，所以 κ = 0。`,
    en: `**The three directions.** The [[ableitung|derivative vector]] r′(t) points in the direction of travel. Scaled to length 1 it is T. Since T always has length 1, T · T = 1. Differentiating gives 2 · T · T′ = 0: the change of T is perpendicular to T. Its direction is N. B = T × N is the [[kreuzprodukt|cross product]] and is perpendicular to both.

**The osculating plane** is the plane spanned by T and N. The osculating circle lies in it too, and B stands on it like a flagpole. If this pole tilts sideways as you move on, the curve is leaving its previous plane.

**Curvature** says how fast the direction T changes with respect to the distance s travelled: κ = |dT/ds|. On a circle of radius R, over the arc s = R · φ, T turns by the angle φ (in radians). So κ = φ / s = 1 / R. Small circle, strong curvature. The osculating circle carries this over to any curve: at that point it has the same tangent and the same curvature.

**Checking the helix.** r′ = (−sin t | cos t | c) has length w = √(1 + c²). Then T = r′ / w and T′ = (−cos t | −sin t | 0) / w. To get the change per distance you divide by w once more: κ = 1 / w² = 1 / (1 + c²). N points horizontally towards the axis, and B = (c·sin t | −c·cos t | 1) / w.

**Torsion** measures the turning of B per distance. One writes dB/ds = −τ · N. For the helix, differentiating B and dividing by w gives (c·cos t | c·sin t | 0) / (1 + c²). This is −τ · N with τ = c / (1 + c²).

**Why is c = 1 the maximum?** From (1 − c)² ≥ 0 we get 1 + c² ≥ 2c, so τ ≤ 1/2. Equality holds only for c = 1.

**Why does τ = 0 everywhere mean "plane"?** Then B never changes. The expression B · r(t) has the derivative B · r′ = 0, so it is constant. That is exactly the equation of a plane. This assumes that κ is nowhere 0, otherwise N is not defined.

**And the ellipse?** Imagine walking on it as on a running track. At the ends of the long axis you almost have to turn back over a short distance: there T changes quickly and κ is large. On the flat sides you walk almost straight ahead and κ is small. The straight line is the limiting case: T never changes, so κ = 0.`
  },
  formula: {
    intro: {
      de: 'Für jede Parameterdarstellung r(t) mit r′ × r″ ≠ 0 kann man beide Größen direkt aus den Ableitungen berechnen:',
      zh: '对任何满足 r′ × r″ ≠ 0 的参数表示 r(t)，都可以由导数直接算出这两个量：',
      en: 'For any parametric curve r(t) with r′ × r″ ≠ 0, both quantities can be calculated directly from the derivatives:'
    },
    eq: 'κ = |r′ × r″| / |r′|³    τ = ((r′ × r″) · r‴) / |r′ × r″|²',
    read: {
      de: '„Kappa ist der Betrag von r Strich Kreuz r zwei Strich, geteilt durch den Betrag von r Strich hoch drei. Tau ist r Strich Kreuz r zwei Strich, skalar multipliziert mit r drei Strich, geteilt durch den Betrag des Kreuzprodukts zum Quadrat.“',
      zh: '“卡帕等于 r 一撇叉乘 r 两撇的模，除以 r 一撇的模的三次方。陶等于 r 一撇叉乘 r 两撇再点乘 r 三撇，除以叉积模的平方。”',
      en: '"Kappa is the magnitude of r prime cross r double prime, divided by the magnitude of r prime cubed. Tau is r prime cross r double prime, dotted with r triple prime, divided by the squared magnitude of the cross product."'
    },
    symbols: [
      ['r(t)', { de: 'Ortsvektor des Kurvenpunkts in Längeneinheiten', zh: '曲线上点的位置向量，以长度单位计', en: 'position vector of the point on the curve, in length units' }],
      ['r′, r″, r‴', { de: 'erste, zweite und dritte Ableitung nach t (t im Bogenmaß)', zh: '对 t 的一阶、二阶、三阶导数（t 用弧度）', en: 'first, second and third derivative with respect to t (t in radians)' }],
      ['κ', { de: 'Krümmung, Einheit 1/Längeneinheit; Krümmungsradius 1/κ', zh: '曲率，单位为 1/长度单位；曲率半径为 1/κ', en: 'curvature in 1 per length unit; radius of curvature 1/κ' }],
      ['τ', { de: 'Torsion, Einheit 1/Längeneinheit; das Vorzeichen gibt den Drehsinn an (positiv: Rechtsschraube)', zh: '挠率，单位为 1/长度单位；符号表示旋向（正：右手螺旋）', en: 'torsion in 1 per length unit; the sign gives the sense of rotation (positive: right-handed screw)' }]
    ],
    example: {
      de: `Ellipse: r′ = (−2 sin t | cos t | 0) und r″ = (−2 cos t | −sin t | 0). Das Kreuzprodukt ist (0 | 0 | 2).

Bei t = 0° ist |r′| = 1, also κ = 2 / 1³ = 2. Bei t = 90° ist |r′| = 2, also κ = 2 / 2³ = 0,25. Bei t = 0° ist die Krümmung also achtmal so groß wie bei t = 90°.

Schraubenlinie mit c = 0,3: κ = 1 / 1,09 ≈ 0,917 und τ = 0,3 / 1,09 ≈ 0,275, wie in der Anzeige.`,
      zh: `椭圆：r′ = (−2 sin t | cos t | 0)，r″ = (−2 cos t | −sin t | 0)。叉积是 (0 | 0 | 2)。

t = 0° 时 |r′| = 1，所以 κ = 2 / 1³ = 2。t = 90° 时 |r′| = 2，所以 κ = 2 / 2³ = 0.25。可见 t = 0° 处的曲率是 t = 90° 处的八倍。

c = 0.3 的螺旋线：κ = 1 / 1.09 ≈ 0.917，τ = 0.3 / 1.09 ≈ 0.275，与读数一致。`,
      en: `Ellipse: r′ = (−2 sin t | cos t | 0) and r″ = (−2 cos t | −sin t | 0). The cross product is (0 | 0 | 2).

At t = 0°, |r′| = 1, so κ = 2 / 1³ = 2. At t = 90°, |r′| = 2, so κ = 2 / 2³ = 0.25. So the curvature at t = 0° is eight times as large as at t = 90°.

Helix with c = 0.3: κ = 1 / 1.09 ≈ 0.917 and τ = 0.3 / 1.09 ≈ 0.275, as in the readout.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Schraubenlinie läuft auf einem Zylinder mit Radius 1, also ist ihr Krümmungsradius 1.“', zh: '“螺旋线绕在半径为 1 的圆柱上，所以它的曲率半径是 1。”', en: '"The helix runs on a cylinder of radius 1, so its radius of curvature is 1."' },
      fix: { de: 'Das stimmt nur bei c = 0. Die ansteigende Kurve biegt pro Weglänge weniger ab. Ihr Krümmungsradius ist 1 + c², bei c = 2 also 5.', zh: '只有 c = 0 时才对。上升的曲线在单位路程上转得更少。它的曲率半径是 1 + c²，c = 2 时为 5。', en: 'That is only true for c = 0. The rising curve turns less per distance. Its radius of curvature is 1 + c², so 5 for c = 2.' }
    },
    {
      claim: { de: '„Je steiler die Schraube, desto größer die Torsion.“', zh: '“螺旋越陡，挠率越大。”', en: '"The steeper the helix, the larger the torsion."' },
      fix: { de: 'Nur bis c = 1. Danach ähnelt die Kurve immer mehr einer Geraden, und τ = c / (1 + c²) sinkt wieder.', zh: '只在 c = 1 之前成立。此后曲线越来越像直线，τ = c / (1 + c²) 重新减小。', en: 'Only up to c = 1. After that the curve looks more and more like a straight line, and τ = c / (1 + c²) falls again.' }
    },
    {
      claim: { de: '„Ist an einer Stelle τ = 0, dann liegt die Kurve in einer Ebene.“', zh: '“只要某一点 τ = 0，曲线就在一个平面内。”', en: '"If τ = 0 at one point, the curve lies in a plane."' },
      fix: { de: 'Dafür muss τ überall 0 sein (bei κ ≠ 0). Die Viviani-Kurve hat bei t = 180° die Torsion 0 und liegt trotzdem auf einer Kugel, nicht in einer Ebene.', zh: '必须处处 τ = 0（且 κ ≠ 0）才行。维维亚尼曲线在 t = 180° 处挠率为 0，但它位于球面上，并不在一个平面内。', en: 'For that τ must be 0 everywhere (with κ ≠ 0). The Viviani curve has torsion 0 at t = 180° and still lies on a sphere, not in a plane.' }
    }
  ],
  life: {
    de: `Wer mit dem Tempo v durch eine Kurve fährt, wird mit a = v² · κ quer zur Fahrtrichtung beschleunigt, also in Richtung N. Deshalb bremst man vor engen Kurven. Straßen und Gleise bekommen oft **Übergangsbögen**, in denen die Krümmung allmählich wächst, damit die Querbeschleunigung nicht plötzlich einsetzt.

Schraubenlinien findest du am Gewinde einer Schraube, an einer Wendeltreppe und im Erbmolekül DNA.

In der nächsten Lektion **Die Zykloide: schneller als die Gerade** untersuchst du die Bahn eines Punkts auf einem rollenden Rad.`,
    zh: `以速率 v 驶过弯道时，会受到垂直于行驶方向、即沿 N 方向的加速度 a = v² · κ。所以进急弯前要减速。公路和铁路常设有**缓和曲线**，让曲率逐渐增大，使横向加速度不会突然出现。

螺旋线见于螺钉的螺纹、旋转楼梯和遗传分子 DNA。

在下一课**摆线：比直线更快**中，你将研究滚动的轮子上一点的轨迹。`,
    en: `Driving through a bend at speed v, you are accelerated by a = v² · κ across the direction of travel, that is towards N. That is why you brake before tight bends. Roads and railway lines often have **transition curves**, in which the curvature grows gradually so that the sideways acceleration does not set in suddenly.

You find helices in the thread of a screw, in a spiral staircase and in the DNA molecule.

In the next lesson, **The cycloid: faster than the straight line**, you will investigate the path of a point on a rolling wheel.`
  },
  quiz: [
    {
      q: { de: 'Ein Kreis hat den Radius 0,5. Wie groß ist seine Krümmung?', zh: '一个圆的半径是 0.5。它的曲率是多少？', en: 'A circle has radius 0.5. What is its curvature?' },
      options: [
        { de: '2', zh: '2', en: '2' },
        { de: '0,5', zh: '0.5', en: '0.5' },
        { de: '4', zh: '4', en: '4' }
      ],
      answer: 0,
      explain: { de: 'κ = 1 / R = 1 / 0,5 = 2.', zh: 'κ = 1 / R = 1 / 0.5 = 2。', en: 'κ = 1 / R = 1 / 0.5 = 2.' }
    },
    {
      q: { de: 'Welche Krümmung und Torsion hat die Schraubenlinie (cos t | sin t | 3t)?', zh: '螺旋线 (cos t | sin t | 3t) 的曲率和挠率是多少？', en: 'What are the curvature and torsion of the helix (cos t | sin t | 3t)?' },
      options: [
        { de: 'κ = 0,1 und τ = 0,3', zh: 'κ = 0.1，τ = 0.3', en: 'κ = 0.1 and τ = 0.3' },
        { de: 'κ = 0,3 und τ = 0,1', zh: 'κ = 0.3，τ = 0.1', en: 'κ = 0.3 and τ = 0.1' },
        { de: 'κ = 1 und τ = 3', zh: 'κ = 1，τ = 3', en: 'κ = 1 and τ = 3' }
      ],
      answer: 0,
      explain: { de: 'Mit c = 3 ist 1 + c² = 10, also κ = 1/10 und τ = 3/10.', zh: 'c = 3 时 1 + c² = 10，所以 κ = 1/10，τ = 3/10。', en: 'With c = 3 we have 1 + c² = 10, so κ = 1/10 and τ = 3/10.' }
    },
    {
      q: { de: 'Ein Auto fährt mit konstantem Tempo eine Linkskurve in einer ebenen Straße. Wohin zeigt der Hauptnormalenvektor N seiner Bahn?', zh: '一辆汽车在水平路面上匀速左转。它轨迹的主法向量 N 指向哪里？', en: 'A car drives at constant speed through a left-hand bend on a flat road. Where does the principal normal N of its path point?' },
      options: [
        { de: 'waagerecht nach links, zur Innenseite der Kurve', zh: '水平向左，指向弯道内侧', en: 'horizontally to the left, towards the inside of the bend' },
        { de: 'nach vorn in Fahrtrichtung', zh: '向前，沿行驶方向', en: 'forwards, in the direction of travel' },
        { de: 'senkrecht nach oben', zh: '竖直向上', en: 'vertically upwards' }
      ],
      answer: 0,
      explain: { de: 'N zeigt dahin, wohin die Kurve abbiegt. Nach vorn zeigt T, senkrecht zur Straße steht B.', zh: 'N 指向曲线弯向的一侧。向前的是 T，垂直于路面的是 B。', en: 'N points to where the curve is turning. T points forwards, and B is perpendicular to the road.' }
    }
  ],
  ledger: [
    { v: 1.000, calc: () => 1 / (1 + 0 ** 2), note: 'κ helix c = 0' },
    { v: 0.917, calc: () => 1 / (1 + 0.3 ** 2), note: 'κ helix c = 0.3' },
    { v: 1.09, calc: () => 1 + 0.3 ** 2, note: 'radius of curvature c = 0.3' },
    { v: 0.275, calc: () => 0.3 / (1 + 0.3 ** 2), note: 'τ helix c = 0.3' },
    { v: 0.500, calc: () => 1 / (1 + 1), note: 'κ = τ at c = 1' },
    { v: 2.00, calc: () => 1 + 1, note: 'radius of curvature c = 1' },
    { v: 0.200, calc: () => 1 / (1 + 4), note: 'κ helix c = 2' },
    { v: 5.00, calc: () => 1 + 4, note: 'radius of curvature c = 2' },
    { v: 0.400, calc: () => 2 / (1 + 4), note: 'τ helix c = 2' },
    { v: 0.250, calc: () => 2 / 2 ** 3, note: 'κ ellipse t = 90°' },
    { v: 4.00, calc: () => 2 ** 3 / 2, note: 'radius ellipse t = 90°' },
    { v: 2.000, calc: () => 2 / 1 ** 3, note: 'κ ellipse t = 0°' },
    { v: 0.50, calc: () => 1 ** 3 / 2, note: 'radius ellipse t = 0°' },
    { v: 0.1, calc: () => 1 / (1 + 9), note: 'quiz κ, c = 3' },
    { v: 0.3, calc: () => 3 / (1 + 9), note: 'quiz τ, c = 3' }
  ]
});
