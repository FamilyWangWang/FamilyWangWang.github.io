/* A-D18 · Wissen: Regelflächen / 直纹面 / Ruled surfaces */
Lab.deep({
  id: 'A-D18',
  lead: {
    de: 'Eine gekrümmte Fläche kann vollständig aus geraden Linien bestehen. Eine solche **Regelfläche** ist zum Beispiel der [[zylinder|Zylinder]], der [[kegel|Kegel]], das einschalige Hyperboloid und der Sattel z = x·y. Durch jeden ihrer Punkte läuft eine Gerade, die ganz in der Fläche liegt.',
    zh: '一个弯曲的曲面可以完全由直线组成。例如[[zylinder|圆柱面]]、[[kegel|圆锥面]]、单叶双曲面和马鞍面 z = x·y 都是这样的**直纹面**。它们的每一点都有一条完全位于曲面内的直线经过。',
    en: 'A curved surface can consist entirely of straight lines. Examples of such a **ruled surface** are the [[zylinder|cylinder]], the [[kegel|cone]], the hyperboloid of one sheet and the saddle z = x·y. Through each of its points runs a line that lies completely in the surface.'
  },
  seen: {
    de: `Im Labor lagen zwei Ringe mit Radius 1 in den Höhen z = −1 und z = 1 übereinander, verbunden durch **24 gerade Stäbe**. Ohne Verdrehung standen alle Stäbe senkrecht und bildeten einen Zylinder.

Dann hast du den oberen Ring um den Winkel τ verdreht. Die Stäbe blieben gerade, rückten aber in der Mitte zur Achse hin: Es entstand eine Taille. Die Anzeige nannte den Radius dort und die Art der Fläche:

<table><tr><th>Verdrehung τ</th><th>Radius in der Mitte</th><th>Fläche</th></tr><tr><td>0°</td><td>1,00</td><td>Zylinder</td></tr><tr><td>60°</td><td>0,87</td><td>einschaliges Hyperboloid</td></tr><tr><td>90°</td><td>0,71</td><td>einschaliges Hyperboloid</td></tr><tr><td>120°</td><td>0,50</td><td>einschaliges Hyperboloid</td></tr><tr><td>180°</td><td>0,00</td><td>Doppelkegel</td></tr></table>

Mit dem Schalter **zweite Geradenschar** kamen bei 90° rote Stäbe dazu, die um −90° verdreht sind. Sie lagen genau auf derselben Fläche wie die blauen.

Zuletzt hast du den **Sattel z = x·y** gewählt. Er war aus zwei Scharen gerader Stäbe aufgebaut: blaue mit festem x und rote mit festem y.`,
    zh: `实验室里，两个半径为 1 的圆环分别位于高度 z = −1 和 z = 1，上下相对，由 **24 根直杆**连接。没有扭转时，所有杆都竖直，围成一个圆柱面。

然后你把上环扭转了角度 τ。杆仍然是直的，但在中间向轴靠拢，形成了细腰。读数给出了腰部半径和曲面的类型：

<table><tr><th>扭转角 τ</th><th>中间的半径</th><th>曲面</th></tr><tr><td>0°</td><td>1.00</td><td>圆柱面</td></tr><tr><td>60°</td><td>0.87</td><td>单叶双曲面</td></tr><tr><td>90°</td><td>0.71</td><td>单叶双曲面</td></tr><tr><td>120°</td><td>0.50</td><td>单叶双曲面</td></tr><tr><td>180°</td><td>0.00</td><td>双圆锥面</td></tr></table>

打开**第二族直线**开关后，在 90° 时又出现了扭转 −90° 的红色杆。它们和蓝色杆恰好位于同一个曲面上。

最后你选择了**马鞍面 z = x·y**。它由两族直杆搭成：固定 x 的蓝杆和固定 y 的红杆。`,
    en: `In the lab, two rings of radius 1 lay one above the other at heights z = −1 and z = 1, joined by **24 straight rods**. Without a twist all rods stood vertically and formed a cylinder.

Then you twisted the upper ring by the angle τ. The rods stayed straight but moved towards the axis in the middle: a waist appeared. The readout gave the radius there and the kind of surface:

<table><tr><th>Twist τ</th><th>Radius in the middle</th><th>Surface</th></tr><tr><td>0°</td><td>1.00</td><td>cylinder</td></tr><tr><td>60°</td><td>0.87</td><td>hyperboloid of one sheet</td></tr><tr><td>90°</td><td>0.71</td><td>hyperboloid of one sheet</td></tr><tr><td>120°</td><td>0.50</td><td>hyperboloid of one sheet</td></tr><tr><td>180°</td><td>0.00</td><td>double cone</td></tr></table>

With the switch **second family of lines**, red rods twisted by −90° appeared at 90°. They lay exactly on the same surface as the blue ones.

Finally you chose the **saddle z = x·y**. It was built from two families of straight rods: blue ones with fixed x and red ones with fixed y.`
  },
  why: {
    de: `**Warum bilden gerade Stäbe eine gekrümmte Fläche?** Nach dem Verdrehen ist jeder Stab noch gerade, aber er steht **schief** zur Achse: Er läuft nicht parallel zu ihr und schneidet sie (außer bei 180°) auch nicht. Wenn du alle schiefen Stäbe rund um die Achse anordnest, kommt jeder in seiner Mitte der Achse am nächsten. So entsteht die Taille. Du kennst das vielleicht von einem Bündel Spaghetti, das man an beiden Enden hält und gegeneinander dreht.

**Beweisidee mit Vektoren:** Ein Stab verbindet den Punkt A unten mit dem Punkt B oben. Beide haben den Abstand 1 von der Achse, und von oben gesehen liegt zwischen ihnen der Winkel τ. Die Punkte des Stabs sind (1 − s) · A + s · B mit s von 0 bis 1. Für den Abstand r von der Achse gilt:

r² = (1 − s)² + s² + 2 · s · (1 − s) · cos τ

Die Höhe ist z = 2s − 1, also s · (1 − s) = (1 − z²) / 4. Einsetzen und mit 1 − cos τ = 2 · sin²(τ/2) vereinfachen ergibt:

r² = cos²(τ/2) + sin²(τ/2) · z²

Der Startpunkt A kommt darin nicht vor. **Alle** Stäbe liegen also auf derselben Fläche.

**Warum gibt es eine zweite Geradenschar?** In der Rechnung steht nur cos τ, und cos(−τ) = cos τ. Die Verdrehung in die Gegenrichtung liefert deshalb dieselbe Fläche. Für 0° < τ < 180° gehen durch jeden Punkt zwei verschiedene Geraden: Die Fläche ist **doppelt gerade**.

**Und der Sattel?** Setzt du in z = x·y für x eine feste Zahl c ein, bleibt z = c·y: eine Gerade. Bei festem y = c ist z = c·x. Durch den Punkt (x₀ | y₀ | x₀·y₀) laufen also die Gerade mit x = x₀ und die Gerade mit y = y₀.`,
    zh: `**为什么直杆能组成弯曲的曲面？** 扭转之后，每根杆仍然是直的，但它相对于轴是**斜**的：它不与轴平行，（除 180° 外）也不与轴相交。把所有斜杆绕轴排一圈，每根杆都在自己的中点处离轴最近。细腰就这样形成了。你也许见过类似的现象：握住一把意大利面的两端，反向拧动。

**用向量证明的思路：** 一根杆连接下面的点 A 和上面的点 B。两点到轴的距离都是 1，从上往下看它们之间的夹角是 τ。杆上的点是 (1 − s) · A + s · B，其中 s 从 0 到 1。到轴的距离 r 满足：

r² = (1 − s)² + s² + 2 · s · (1 − s) · cos τ

高度是 z = 2s − 1，所以 s · (1 − s) = (1 − z²) / 4。代入，并用 1 − cos τ = 2 · sin²(τ/2) 化简，得到：

r² = cos²(τ/2) + sin²(τ/2) · z²

式子里不出现起点 A。所以**所有**的杆都在同一个曲面上。

**为什么有第二族直线？** 计算中只出现 cos τ，而 cos(−τ) = cos τ。因此向相反方向扭转得到同一个曲面。当 0° < τ < 180° 时，每一点都有两条不同的直线经过：这个曲面是**双重直纹面**。

**马鞍面呢？** 在 z = x·y 中把 x 换成固定的数 c，就得到 z = c·y：一条直线。固定 y = c 时 z = c·x。所以经过点 (x₀ | y₀ | x₀·y₀) 的有 x = x₀ 的直线和 y = y₀ 的直线。`,
    en: `**Why do straight rods form a curved surface?** After twisting, each rod is still straight, but it is **slanted** relative to the axis: it is not parallel to it and (except at 180°) does not cross it either. If you arrange all the slanted rods around the axis, each comes closest to the axis at its midpoint. That is how the waist arises. You may know this from a bundle of spaghetti that you hold at both ends and twist.

**Proof idea with vectors:** A rod joins the point A below to the point B above. Both are at distance 1 from the axis, and seen from above the angle between them is τ. The points of the rod are (1 − s) · A + s · B with s from 0 to 1. The distance r from the axis satisfies:

r² = (1 − s)² + s² + 2 · s · (1 − s) · cos τ

The height is z = 2s − 1, so s · (1 − s) = (1 − z²) / 4. Substituting and simplifying with 1 − cos τ = 2 · sin²(τ/2) gives:

r² = cos²(τ/2) + sin²(τ/2) · z²

The starting point A does not appear in this. So **all** rods lie on the same surface.

**Why is there a second family of lines?** Only cos τ occurs in the calculation, and cos(−τ) = cos τ. Twisting in the opposite direction therefore gives the same surface. For 0° < τ < 180° two different lines pass through every point: the surface is **doubly ruled**.

**And the saddle?** If you put a fixed number c for x into z = x·y, you are left with z = c·y: a straight line. For fixed y = c it is z = c·x. So through the point (x₀ | y₀ | x₀·y₀) run the line with x = x₀ and the line with y = y₀.`
  },
  formula: {
    intro: {
      de: 'Für die Fläche aus den Stäben zwischen zwei Ringen (Radius 1, Höhen −1 und 1) gilt:',
      zh: '两个圆环（半径 1，高度 −1 和 1）之间的杆所组成的曲面满足：',
      en: 'For the surface made of the rods between two rings (radius 1, heights −1 and 1):'
    },
    eq: 'x² + y² = r₀² + (1 − r₀²) · z²    r₀ = cos(τ/2)',
    read: {
      de: '„x Quadrat plus y Quadrat ist gleich r null Quadrat plus Klammer auf, eins minus r null Quadrat, Klammer zu, mal z Quadrat.“',
      zh: '“x 平方加 y 平方等于 r 零平方加上（一减 r 零平方）乘 z 平方。”',
      en: '"x squared plus y squared equals r nought squared plus, in brackets, one minus r nought squared, times z squared."'
    },
    symbols: [
      ['x, y, z', { de: 'Koordinaten eines Flächenpunkts in Längeneinheiten (Ringradius = 1); z ist die Höhe von −1 bis 1', zh: '曲面上点的坐标，以长度单位计（圆环半径 = 1）；z 是高度，从 −1 到 1', en: 'coordinates of a point of the surface in length units (ring radius = 1); z is the height from −1 to 1' }],
      ['τ', { de: 'Verdrehung des oberen Rings in Grad, 0° bis 180°', zh: '上环的扭转角（度），0° 到 180°', en: 'twist of the upper ring in degrees, 0° to 180°' }],
      ['r₀', { de: 'Radius in der Mitte (z = 0) in Längeneinheiten', zh: '中间（z = 0）的半径，以长度单位计', en: 'radius in the middle (z = 0) in length units' }]
    ],
    example: {
      de: `τ = 90°: r₀ = cos 45° ≈ 0,71 und r₀² = 0,5. Die Fläche ist x² + y² = 0,5 + 0,5 · z².

Probe mit dem Stab von (1 | 0 | −1) nach (0 | 1 | 1): Seine Mitte ist (0,5 | 0,5 | 0). Dort ist x² + y² = 0,25 + 0,25 = 0,5. Das passt zur Gleichung.

Bei τ = 180° ist r₀ = 0, und es bleibt x² + y² = z², der Doppelkegel.`,
      zh: `τ = 90°：r₀ = cos 45° ≈ 0.71，r₀² = 0.5。曲面是 x² + y² = 0.5 + 0.5 · z²。

用从 (1 | 0 | −1) 到 (0 | 1 | 1) 的杆验算：它的中点是 (0.5 | 0.5 | 0)。该处 x² + y² = 0.25 + 0.25 = 0.5，与方程一致。

当 τ = 180° 时 r₀ = 0，只剩 x² + y² = z²，即双圆锥面。`,
      en: `τ = 90°: r₀ = cos 45° ≈ 0.71 and r₀² = 0.5. The surface is x² + y² = 0.5 + 0.5 · z².

Check with the rod from (1 | 0 | −1) to (0 | 1 | 1): its midpoint is (0.5 | 0.5 | 0). There x² + y² = 0.25 + 0.25 = 0.5, which fits the equation.

For τ = 180° we get r₀ = 0, leaving x² + y² = z², the double cone.`
    },
    deeper: {
      de: `**Die Geraden im Schnitt** (für 0° < τ < 180°): Schneide die Fläche mit der Ebene x = r₀, die die Taille berührt. Dann bleibt y² = (1 − r₀²) · z², also y = ±sin(τ/2) · z: zwei sich kreuzende Geraden, eine aus jeder Schar. In jeder anderen senkrechten Ebene x = h mit |h| ≠ r₀ entsteht eine [[hyperbel|Hyperbel]]. Beim Hyperboloid x² + y² − z² = 1 aus der Quadriken-Lektion ist der Taillenradius 1, und der Schnitt x = 1 liefert y = ±z.`,
      zh: `**截面中的直线**（0° < τ < 180° 时）：用与腰部相切的平面 x = r₀ 去截曲面。这时 y² = (1 − r₀²) · z²，即 y = ±sin(τ/2) · z：两条相交直线，每族各一条。其他任何满足 |h| ≠ r₀ 的竖直平面 x = h 截出的都是[[hyperbel|双曲线]]。二次曲面那一课中的双曲面 x² + y² − z² = 1 腰部半径为 1，截面 x = 1 给出 y = ±z。`,
      en: `**The lines in a section** (for 0° < τ < 180°): Cut the surface with the plane x = r₀, which touches the waist. Then y² = (1 − r₀²) · z² remains, so y = ±sin(τ/2) · z: two crossing lines, one from each family. Every other vertical plane x = h with |h| ≠ r₀ gives a [[hyperbel|hyperbola]]. For the hyperboloid x² + y² − z² = 1 from the lesson on quadrics the waist radius is 1, and the section x = 1 gives y = ±z.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Aus geraden Linien kann nichts Gekrümmtes entstehen.“', zh: '“直线组不成弯曲的东西。”', en: '"Nothing curved can be made of straight lines."' },
      fix: { de: 'Doch. Jede einzelne Linie ist gerade, aber von Linie zu Linie ändert sich die Richtung. Die Fläche als Ganzes kann dann gekrümmt sein, wie beim Hyperboloid mit Taille.', zh: '可以。每一条线都是直的，但从一条线到下一条线方向在改变，整个曲面就可以是弯曲的，例如带细腰的双曲面。', en: 'It can. Each single line is straight, but the direction changes from line to line. The surface as a whole can then be curved, like the hyperboloid with its waist.' }
    },
    {
      claim: { de: '„Beim Verdrehen biegen sich die Stäbe.“', zh: '“扭转时杆会弯曲。”', en: '"The rods bend when the ring is twisted."' },
      fix: { de: 'Im Modell bleibt jeder Stab eine gerade Strecke. Er verläuft nur schräg und kommt in der Mitte näher an die Achse. Dafür muss er länger sein als vorher: Bei 0° ist er 2 Einheiten lang, bei 180° verläuft er diagonal durch den Mittelpunkt und ist länger.', zh: '在模型中每根杆始终是直线段。它只是倾斜了，中间离轴更近。为此它必须比原来长：0° 时长 2 个单位，180° 时沿对角方向穿过中心，因而更长。', en: 'In the model every rod remains a straight segment. It only runs at a slant and comes closer to the axis in the middle. For that it has to be longer than before: at 0° it is 2 units long, at 180° it runs diagonally through the centre and is longer.' }
    },
    {
      claim: { de: '„Durch jeden Punkt einer Regelfläche gehen zwei Geraden.“', zh: '“直纹面的每一点都有两条直线经过。”', en: '"Two lines pass through every point of a ruled surface."' },
      fix: { de: 'Das gilt nur für doppelt gerade Flächen wie das einschalige Hyperboloid und den Sattel. Beim Zylinder läuft durch jeden Punkt nur eine Gerade, beim Doppelkegel ebenso (außer in der Spitze, wo sich viele treffen).', zh: '只有单叶双曲面和马鞍面这样的双重直纹面才如此。圆柱面的每一点只有一条直线经过，双圆锥面也一样（顶点除外，那里有很多条相交）。', en: 'This holds only for doubly ruled surfaces such as the hyperboloid of one sheet and the saddle. On a cylinder only one line passes through each point, and likewise on a double cone (except at the apex, where many meet).' }
    },
    {
      claim: { de: '„Jede gekrümmte Fläche enthält irgendwo Geraden.“', zh: '“每个弯曲的曲面上总有直线。”', en: '"Every curved surface contains lines somewhere."' },
      fix: { de: 'Nein. Auf der Kugel liegt nicht einmal eine kurze gerade Strecke: Die Verbindung zweier Kugelpunkte verläuft dazwischen im Inneren.', zh: '不。球面上连一小段直线都没有：连接球面上两点的线段中间部分在球内部。', en: 'No. A sphere does not even contain a short straight segment: the connection of two points of the sphere runs inside it in between.' }
    }
  ],
  life: {
    de: `Der **Schuchow-Radioturm** in Moskau besteht aus übereinandergesetzten Hyperboloid-Abschnitten aus geraden Stahlprofilen. Auch der **Hafenturm von Kobe** hat ein Gitter aus geraden Rohren in Hyperboloidform. Viele **Kühltürme** von Kraftwerken haben ebenfalls diese Form mit Taille.

Bei **Hypar-Dächern** nutzt man, dass der Sattel Geraden enthält: Die Schalung für den Beton kann aus geraden Brettern gebaut werden, obwohl das Dach geschwungen aussieht.

In der nächsten Lektion **Die Krümmung von Flächen** untersuchst du, wie man messen kann, wie stark und in welcher Art eine Fläche gekrümmt ist.`,
    zh: `莫斯科的**舒霍夫无线电塔**由上下叠置的双曲面段组成，用的是直钢型材。**神户港塔**也有由直钢管构成的双曲面形网格。许多发电厂的**冷却塔**同样是这种带细腰的形状。

**HP 壳屋顶**利用了马鞍面含有直线这一点：浇混凝土的模板可以用直木板搭成，尽管屋顶看上去是弯曲的。

在下一课**曲面的曲率**中，你将研究如何度量一个曲面弯曲的程度和方式。`,
    en: `The **Shukhov radio tower** in Moscow consists of hyperboloid sections stacked on top of each other, made of straight steel profiles. The **Kobe Port Tower** also has a lattice of straight pipes in the shape of a hyperboloid. Many **cooling towers** of power stations have this waisted shape too.

**Hypar roofs** use the fact that the saddle contains lines: the formwork for the concrete can be built from straight boards, although the roof looks curved.

In the next lesson, **The curvature of surfaces**, you will investigate how to measure how strongly and in what way a surface is curved.`
  },
  quiz: [
    {
      q: { de: 'Zwischen zwei Ringen mit Radius 1 (Höhen −1 und 1) sind die Stäbe um τ = 60° verdreht. Wie groß ist der Radius in der Mitte?', zh: '两个半径为 1 的圆环（高度 −1 和 1）之间的杆扭转了 τ = 60°。中间的半径是多少？', en: 'Between two rings of radius 1 (heights −1 and 1) the rods are twisted by τ = 60°. How large is the radius in the middle?' },
      options: [
        { de: 'etwa 0,87', zh: '约 0.87', en: 'about 0.87' },
        { de: '0,5', zh: '0.5', en: '0.5' },
        { de: 'etwa 0,71', zh: '约 0.71', en: 'about 0.71' }
      ],
      answer: 0,
      explain: { de: 'r₀ = cos(τ/2) = cos 30° ≈ 0,87. Man muss den Winkel erst halbieren; cos 60° = 0,5 gehört zu τ = 120°.', zh: 'r₀ = cos(τ/2) = cos 30° ≈ 0.87。要先把角度减半；cos 60° = 0.5 对应 τ = 120°。', en: 'r₀ = cos(τ/2) = cos 30° ≈ 0.87. The angle has to be halved first; cos 60° = 0.5 belongs to τ = 120°.' }
    },
    {
      q: { de: 'Der Punkt P(2 | 3 | 6) liegt auf dem Sattel z = x·y. Welche Gerade (Parameter t) liegt ganz in der Fläche?', zh: '点 P(2 | 3 | 6) 在马鞍面 z = x·y 上。哪条直线（参数 t）完全位于曲面内？', en: 'The point P(2 | 3 | 6) lies on the saddle z = x·y. Which line (parameter t) lies completely in the surface?' },
      options: [
        { de: '(2 | 3 + t | 6 + 2t)', zh: '(2 | 3 + t | 6 + 2t)', en: '(2 | 3 + t | 6 + 2t)' },
        { de: '(2 + t | 3 | 6 + 2t)', zh: '(2 + t | 3 | 6 + 2t)', en: '(2 + t | 3 | 6 + 2t)' },
        { de: '(2 + t | 3 + t | 6 + t)', zh: '(2 + t | 3 + t | 6 + t)', en: '(2 + t | 3 + t | 6 + t)' }
      ],
      answer: 0,
      explain: { de: 'Mit x = 2 und y = 3 + t ist x·y = 6 + 2t = z für alle t. Bei der zweiten Geraden wäre x·y = 6 + 3t, bei der dritten 6 + 5t + t².', zh: '取 x = 2、y = 3 + t，则 x·y = 6 + 2t = z 对一切 t 成立。第二条直线上 x·y = 6 + 3t，第三条上是 6 + 5t + t²。', en: 'With x = 2 and y = 3 + t we get x·y = 6 + 2t = z for all t. On the second line x·y would be 6 + 3t, on the third 6 + 5t + t².' }
    },
    {
      q: { de: 'Wie viele Geraden, die ganz auf dem Doppelkegel x² + y² = z² liegen, gehen durch einen Punkt des Kegels, der nicht die Spitze ist?', zh: '在双圆锥面 x² + y² = z² 上，经过一个非顶点的点、且完全位于曲面上的直线有几条？', en: 'How many lines lying completely on the double cone x² + y² = z² pass through a point of the cone that is not the apex?' },
      options: [
        { de: 'genau eine', zh: '恰好一条', en: 'exactly one' },
        { de: 'genau zwei', zh: '恰好两条', en: 'exactly two' },
        { de: 'unendlich viele', zh: '无穷多条', en: 'infinitely many' }
      ],
      answer: 0,
      explain: { de: 'Es ist nur die Gerade durch den Punkt und die Spitze. Bei τ = 180° fallen die beiden Geradenscharen zusammen.', zh: '只有经过该点和顶点的那条直线。当 τ = 180° 时两族直线重合。', en: 'It is only the line through the point and the apex. At τ = 180° the two families of lines coincide.' }
    }
  ],
  ledger: [
    { v: 1.00, calc: () => Math.cos(0), note: 'waist radius at τ = 0°' },
    { v: 0.87, calc: () => Math.cos(30 * Math.PI / 180), note: 'waist radius at τ = 60°' },
    { v: 0.71, calc: () => Math.cos(45 * Math.PI / 180), note: 'waist radius at τ = 90°' },
    { v: 0.50, calc: () => Math.cos(60 * Math.PI / 180), note: 'waist radius at τ = 120°' },
    { v: 0.00, calc: () => Math.cos(90 * Math.PI / 180), note: 'waist radius at τ = 180°' },
    { v: 0.5, calc: () => Math.cos(45 * Math.PI / 180) ** 2, note: 'r0² at τ = 90°, also midpoint coordinates' },
    { v: 0.25, calc: () => 0.5 ** 2, note: 'square of midpoint coordinate' }
  ]
});
