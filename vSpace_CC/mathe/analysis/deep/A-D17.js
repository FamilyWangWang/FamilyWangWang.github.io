/* A-D17 · Wissen: Quadriken – Flächen zweiten Grades / 二次曲面 / Quadrics */
Lab.deep({
  id: 'A-D17',
  lead: {
    de: 'Eine **Quadrik** ist eine Fläche im Raum, deren Gleichung in x, y, z höchstens den Grad 2 hat. Um ihre Form zu verstehen, zerschneidet man sie mit Ebenen: Jeder Schnitt ist ein [[kegelschnitt|Kegelschnitt]] oder ein Sonderfall davon.',
    zh: '**二次曲面**是空间中的一类曲面，它的方程关于 x、y、z 的次数不超过 2。要看懂它的形状，就用平面去截它：每条截线要么是[[kegelschnitt]]，要么是它的某种特殊情形。',
    en: 'A **quadric** is a surface in space whose equation in x, y, z has degree at most 2. To understand its shape, you cut it with planes: every section is a [[kegelschnitt|conic section]] or a special case of one.'
  },
  seen: {
    de: `Du hast mit der Einheitskugel x² + y² + z² = 1 begonnen. Die waagerechte Ebene z = 0,5 schnitt sie in einem roten Kreis: x² + y² = 0,75. Sein Radius ist √0,75 ≈ 0,87. Das Bild „Schnittkurve in der Schnittebene“ zeigte ihn unverzerrt.

Dann hast du a = 2 eingestellt. Aus dem Kreis wurde eine [[ellipse|Ellipse]]: in x-Richtung reicht sie bis ±1,73, in y-Richtung nur bis ±0,87. Mit der senkrechten Schnittebene x = h hast du trotzdem Kreise gefunden.

Danach hast du die Familie x² + y² − z² = d untersucht:

<table><tr><th>d</th><th>Name in der Anzeige</th><th>Gestalt</th></tr><tr><td>1</td><td>einschaliges Hyperboloid</td><td>Sanduhr mit Taille vom Radius 1</td></tr><tr><td>0</td><td>Doppelkegel</td><td>Taille ist ein Punkt</td></tr><tr><td>negativ</td><td>zweischaliges Hyperboloid</td><td>zwei getrennte Schalen</td></tr></table>

Beim einschaligen Hyperboloid (d = 1) ergab die Ebene x = 1 oder x = −1 zwei sich schneidende Geraden.

Zuletzt kam z = x² + s·y². Beim Sattel (s = −1) lieferte die waagerechte Ebene z = 0 wieder ein Geradenpaar.`,
    zh: `你从单位球面 x² + y² + z² = 1 开始。水平面 z = 0.5 截出一个红色的圆：x² + y² = 0.75，半径是 √0.75 ≈ 0.87。“截平面中的截线”图把它不变形地画了出来。

接着你设置 a = 2。圆变成了[[ellipse]]：沿 x 方向到 ±1.73，沿 y 方向只到 ±0.87。可是用竖直截平面 x = h，你仍然找到了圆。

然后你研究了曲面族 x² + y² − z² = d：

<table><tr><th>d</th><th>读数中的名称</th><th>形状</th></tr><tr><td>1</td><td>单叶双曲面</td><td>沙漏形，腰部半径为 1</td></tr><tr><td>0</td><td>双圆锥面</td><td>腰部缩成一个点</td></tr><tr><td>负数</td><td>双叶双曲面</td><td>两个分开的壳</td></tr></table>

在单叶双曲面（d = 1）上，平面 x = 1 或 x = −1 截出两条相交直线。

最后是 z = x² + s·y²。对马鞍面（s = −1），水平面 z = 0 又截出一对直线。`,
    en: `You started with the unit sphere x² + y² + z² = 1. The horizontal plane z = 0.5 cut it in a red circle: x² + y² = 0.75. Its radius is √0.75 ≈ 0.87. The picture “Section curve in the cutting plane” showed it without distortion.

Then you set a = 2. The circle became an [[ellipse]]: in the x-direction it reaches ±1.73, in the y-direction only ±0.87. With the vertical cutting plane x = h you still found circles.

Next you examined the family x² + y² − z² = d:

<table><tr><th>d</th><th>name in the readout</th><th>shape</th></tr><tr><td>1</td><td>hyperboloid of one sheet</td><td>hourglass with a waist of radius 1</td></tr><tr><td>0</td><td>double cone</td><td>the waist is a point</td></tr><tr><td>negative</td><td>hyperboloid of two sheets</td><td>two separate shells</td></tr></table>

On the hyperboloid of one sheet (d = 1), the plane x = 1 or x = −1 gave two crossing lines.

Finally came z = x² + s·y². On the saddle (s = −1), the horizontal plane z = 0 again produced a pair of lines.`
  },
  why: {
    de: `**Warum sind alle Schnitte Kegelschnitte?** Eine Ebene lässt sich mit zwei Parametern u und v beschreiben: x, y und z hängen dann linear von u und v ab. Setzt man das in eine Gleichung vom Grad 2 ein, kann der Grad nicht wachsen. Es bleibt eine Gleichung höchstens zweiten Grades in u und v, und deren Lösungen sind ein Kegelschnitt oder ein Sonderfall: zwei Geraden, eine Gerade, ein Punkt, die ganze Ebene oder nichts.

**Warum ist die Familie mit d rund?** x und y kommen nur als x² + y² vor. Das ist r², das Quadrat des Abstands von der z-Achse. Die Gleichung heißt also r² = d + z². In jeder Höhe liegt deshalb ein Kreis oder ein Punkt oder gar nichts.

• d positiv: d + z² ist immer positiv. Die Fläche hängt zusammen und ist bei z = 0 am engsten, mit r = √d.

• d = 0: r = |z|. Der Radius wächst gleichmäßig mit der Höhe, das ist ein Kegel nach oben und unten.

• d negativ: r² darf nicht negativ sein, also braucht man z² ≥ −d. Dazwischen fehlt eine ganze Schicht: zwei Schalen.

**Warum ist das gestreckte Ellipsoid quer rund?** Die Ebene x = h macht den Term x²/a² zu der festen Zahl h²/a². Übrig bleibt y² + z² = 1 − h²/a². Vor y² und z² steht derselbe Vorfaktor, das ist die Gleichung eines Kreises. Er existiert, solange die rechte Seite positiv ist, also für |h| kleiner als a. Bei |h| = a schrumpft er zu einem Punkt. In der Ebene z = h dagegen haben x² und y² verschiedene Vorfaktoren, deshalb entsteht dort für a ≠ 1 und |h| kleiner als 1 eine Ellipse.

**Woher kommen die Geraden?** Für x = h wird aus der Gleichung y² − z² = d − h². Ist die rechte Seite null, kann man zerlegen: (y − z) · (y + z) = 0. Ein Produkt ist genau dann null, wenn ein Faktor null ist. Also y = z oder y = −z. Sonst entsteht eine [[hyperbel|Hyperbel]].

Ein Vergleich: Wie beim Röntgenbild in Schichten (CT) erkennt man aus vielen ebenen Schnitten die ganze Form.`,
    zh: `**为什么所有截线都是圆锥曲线？**平面可以用两个参数 u、v 来描述：x、y、z 都是 u、v 的一次式。把它们代入一个二次方程，次数不可能升高。剩下的是关于 u、v 的次数不超过 2 的方程，它的解是一条圆锥曲线或一种特殊情形：两条直线、一条直线、一个点、整个平面或空集。

**为什么含 d 的曲面族是圆的？**x 和 y 只以 x² + y² 的形式出现，它就是到 z 轴距离的平方 r²。所以方程就是 r² = d + z²。因此在每个高度上，截线是一个圆、一个点或者什么也没有。

• d 为正：d + z² 总是正的。曲面连成一片，在 z = 0 处最细，r = √d。

• d = 0：r = |z|。半径随高度均匀增大，这是向上和向下的圆锥。

• d 为负：r² 不能为负，所以必须有 z² ≥ −d。中间缺了一整层：分成两叶。

**为什么拉伸后的椭球面横截面是圆的？**在平面 x = h 上，x²/a² 变成固定的数 h²/a²，剩下 y² + z² = 1 − h²/a²。y² 和 z² 的系数相同，这正是圆的方程。只要右边为正，即 |h| 小于 a，圆就存在；|h| = a 时它缩成一个点。而在平面 z = h 上，x² 和 y² 的系数不同，所以当 a ≠ 1 且 |h| 小于 1 时得到椭圆。

**直线从哪里来？**当 x = h 时，方程变成 y² − z² = d − h²。如果右边为零，就可以因式分解：(y − z) · (y + z) = 0。乘积为零当且仅当某个因式为零，所以 y = z 或 y = −z。否则得到[[hyperbel]]。

打个比方：就像分层扫描的 CT，从许多平面截面就能认出整个形状。`,
    en: `**Why are all sections conics?** A plane can be described with two parameters u and v: x, y and z then depend linearly on u and v. Substituting this into an equation of degree 2 cannot raise the degree. What remains is an equation of degree at most 2 in u and v, and its solutions are a conic section or a special case: two lines, one line, a point, the whole plane or nothing.

**Why is the family with d round?** x and y only appear as x² + y². That is r², the square of the distance from the z-axis. So the equation reads r² = d + z². Hence at every height there is a circle, a point or nothing at all.

• d positive: d + z² is always positive. The surface is connected and narrowest at z = 0, with r = √d.

• d = 0: r = |z|. The radius grows evenly with height, which gives a cone upwards and downwards.

• d negative: r² must not be negative, so you need z² ≥ −d. A whole layer in between is missing: two sheets.

**Why is the stretched ellipsoid round crosswise?** The plane x = h turns the term x²/a² into the fixed number h²/a². What remains is y² + z² = 1 − h²/a². y² and z² have the same coefficient, so this is the equation of a circle. It exists as long as the right side is positive, that is for |h| less than a. At |h| = a it shrinks to a point. In the plane z = h, however, x² and y² have different coefficients, so for a ≠ 1 and |h| less than 1 you get an ellipse there.

**Where do the lines come from?** For x = h the equation becomes y² − z² = d − h². If the right side is zero, you can factorise: (y − z) · (y + z) = 0. A product is zero exactly when one factor is zero. So y = z or y = −z. Otherwise you get a [[hyperbel|hyperbola]].

A comparison: as with a CT scan in slices, many plane sections reveal the whole shape.`
  },
  formula: {
    intro: {
      de: 'Die drei Familien aus dem Labor:',
      zh: '实验中的三个曲面族：',
      en: 'The three families from the lab:'
    },
    eq: 'x²/a² + y² + z² = 1    x² + y² − z² = d    z = x² + s·y²',
    read: {
      de: 'Erste Gleichung: Ellipsoid (für a = 1 die Kugel). Zweite: Hyperboloide und Doppelkegel. Dritte: Paraboloid, parabolischer Zylinder und Sattel.',
      zh: '第一个方程：椭球面（a = 1 时是球面）。第二个：双曲面和双圆锥面。第三个：抛物面、抛物柱面和马鞍面。',
      en: 'First equation: ellipsoid (the sphere for a = 1). Second: hyperboloids and double cone. Third: paraboloid, parabolic cylinder and saddle.'
    },
    symbols: [
      ['x, y, z', { de: 'Koordinaten eines Punktes der Fläche', zh: '曲面上点的坐标', en: 'coordinates of a point of the surface' }],
      ['a', { de: 'Halbachse des Ellipsoids in x-Richtung (im Labor 0,5 bis 2)', zh: '椭球面沿 x 方向的半轴（实验中 0.5 到 2）', en: 'semi-axis of the ellipsoid in the x-direction (0.5 to 2 in the lab)' }],
      ['d', { de: 'Konstante, die die Gestalt der zweiten Familie festlegt', zh: '决定第二族曲面形状的常数', en: 'constant that fixes the shape of the second family' }],
      ['s', { de: 'Vorfaktor von y²: s = 1 Paraboloid, s = 0 parabolischer Zylinder, s = −1 Sattel', zh: 'y² 的系数：s = 1 抛物面，s = 0 抛物柱面，s = −1 马鞍面', en: 'coefficient of y²: s = 1 paraboloid, s = 0 parabolic cylinder, s = −1 saddle' }]
    ],
    example: {
      de: `**Ellipsoid, a = 2, Ebene z = 0,5:** x²/4 + y² = 1 − 0,25 = 0,75. Für y = 0 folgt x² = 3, also x = ±1,73. Für x = 0 folgt y = ±0,87.

**Dieselbe Fläche, Ebene x = 1:** y² + z² = 1 − 1/4 = 0,75, ein Kreis mit Radius 0,87.

**Hyperboloid, d = 1, Ebene z = 1:** x² + y² = 2, ein Kreis mit Radius √2 ≈ 1,41.`,
      zh: `**椭球面，a = 2，平面 z = 0.5：**x²/4 + y² = 1 − 0.25 = 0.75。令 y = 0 得 x² = 3，即 x = ±1.73；令 x = 0 得 y = ±0.87。

**同一曲面，平面 x = 1：**y² + z² = 1 − 1/4 = 0.75，是半径 0.87 的圆。

**双曲面，d = 1，平面 z = 1：**x² + y² = 2，是半径 √2 ≈ 1.41 的圆。`,
      en: `**Ellipsoid, a = 2, plane z = 0.5:** x²/4 + y² = 1 − 0.25 = 0.75. For y = 0 you get x² = 3, so x = ±1.73. For x = 0 you get y = ±0.87.

**Same surface, plane x = 1:** y² + z² = 1 − 1/4 = 0.75, a circle of radius 0.87.

**Hyperboloid, d = 1, plane z = 1:** x² + y² = 2, a circle of radius √2 ≈ 1.41.`
    },
    deeper: {
      de: 'Der Sattel in der Höhe z = h: x² − y² = h. Für positives h öffnet sich die Hyperbel in x-Richtung, für negatives h in y-Richtung, für h = 0 bleiben die Geraden y = x und y = −x. Die senkrechten Schnitte x = h sind dagegen [[parabel|Parabeln]] z = h² − y².',
      zh: '马鞍面在高度 z = h 处：x² − y² = h。h 为正时双曲线沿 x 方向开口，h 为负时沿 y 方向开口，h = 0 时剩下直线 y = x 和 y = −x。而竖直截线 x = h 是[[parabel]] z = h² − y²。',
      en: 'The saddle at height z = h: x² − y² = h. For positive h the hyperbola opens in the x-direction, for negative h in the y-direction, and for h = 0 the lines y = x and y = −x remain. The vertical sections x = h, however, are [[parabel|parabolas]] z = h² − y².'
    }
  },
  mistakes: [
    {
      claim: { de: '„x² + y² = 1 ist auch im Raum einfach ein Kreis.“', zh: '“x² + y² = 1 在空间里也只是一个圆。”', en: '“x² + y² = 1 is just a circle in space, too.”' },
      fix: {
        de: 'Im Raum ist z frei wählbar. Über und unter jedem Punkt des Kreises liegen weitere Lösungen: Es ist ein unendlich langer Kreiszylinder. Ein Kreis entsteht erst, wenn man zusätzlich eine Ebene wie z = 0 vorgibt.',
        zh: '在空间里 z 可以任意取值。圆上每一点的上方和下方都是解，所以它是一个无限长的圆柱面。只有再加上一个平面（如 z = 0），才得到圆。',
        en: 'In space z can be chosen freely. Above and below every point of the circle there are more solutions: it is an infinitely long circular cylinder. You only get a circle if you also require a plane such as z = 0.'
      }
    },
    {
      claim: { de: '„Weil x durch a² geteilt wird, staucht a = 2 die Kugel.“', zh: '“因为 x 被 a² 除，所以 a = 2 会把球压扁缩短。”', en: '“Because x is divided by a², a = 2 squashes the sphere.”' },
      fix: {
        de: 'Für y = z = 0 bleibt x²/4 = 1, also x = ±2. Die Fläche reicht doppelt so weit wie vorher: Sie wird gestreckt.',
        zh: '令 y = z = 0，剩下 x²/4 = 1，即 x = ±2。曲面伸得比原来远一倍：是被拉长了。',
        en: 'For y = z = 0, x²/4 = 1 remains, so x = ±2. The surface reaches twice as far as before: it is stretched.'
      }
    },
    {
      claim: { de: '„Auf einer gekrümmten Fläche kann keine Gerade liegen.“', zh: '“弯曲的曲面上不可能有直线。”', en: '“No straight line can lie on a curved surface.”' },
      fix: {
        de: 'Beim einschaligen Hyperboloid erfüllt jeder Punkt (1 | t | t) die Gleichung: 1 + t² − t² = 1. Die ganze Gerade liegt also auf der Fläche.',
        zh: '在单叶双曲面上，每个点 (1 | t | t) 都满足方程：1 + t² − t² = 1。所以整条直线都在曲面上。',
        en: 'On the hyperboloid of one sheet every point (1 | t | t) satisfies the equation: 1 + t² − t² = 1. So the whole line lies on the surface.'
      }
    },
    {
      claim: { de: '„Bei negativem d gibt es keine Punkte, denn Quadrate sind nicht negativ.“', zh: '“d 为负时没有任何点，因为平方不会是负数。”', en: '“For negative d there are no points, because squares are not negative.”' },
      fix: {
        de: 'Vor z² steht ein Minus, die linke Seite kann also negativ sein. Bei d = −1 gehört zum Beispiel der Punkt (0 | 0 | 1) zur Fläche.',
        zh: 'z² 前面是减号，所以左边可以是负数。例如 d = −1 时，点 (0 | 0 | 1) 就在曲面上。',
        en: 'There is a minus in front of z², so the left side can be negative. For d = −1, for instance, the point (0 | 0 | 1) belongs to the surface.'
      }
    }
  ],
  life: {
    de: `**Satellitenschüsseln** nutzen Stücke eines Paraboloids: Strahlen parallel zur Achse werden in einen Brennpunkt gespiegelt. Die **Erde** ist in guter Näherung ein leicht abgeplattetes Ellipsoid. Viele große **Kühltürme** haben die Form eines einschaligen Hyperboloids.

**Lampenlicht:** Eine fast punktförmige Lampe in der Mitte eines runden, oben und unten offenen Schirms sendet Lichtkegel aus. Steht die Kegelachse parallel zur Wand, ist der Lichtrand dort ein Stück Hyperbel.

In der nächsten Lektion **„Regelflächen: gekrümmt aus geraden Linien“** siehst du, dass durch das einschalige Hyperboloid und den Sattel ganze Scharen von Geraden laufen.`,
    zh: `**卫星天线**用的是抛物面的一部分：平行于轴的射线被反射到焦点上。**地球**可以很好地近似为一个略扁的椭球面。许多大型**冷却塔**是单叶双曲面的形状。

**灯光：**把一个近似点状的灯泡放在上下开口的圆形灯罩中央轴线上，就射出光锥。如果锥轴平行于墙面，墙上的光影边界就是双曲线的一段。

在下一课**“直纹面：由直线构成的曲面”**中你会看到，单叶双曲面和马鞍面上布满了成族的直线。`,
    en: `**Satellite dishes** use pieces of a paraboloid: rays parallel to the axis are reflected into a focus. The **Earth** is, to a good approximation, a slightly flattened ellipsoid. Many large **cooling towers** have the shape of a hyperboloid of one sheet.

**Lamp light:** a nearly point-like bulb in the middle of a round shade that is open at the top and bottom sends out cones of light. If the axis of the cone is parallel to the wall, the edge of the light there is part of a hyperbola.

In the next lesson, **“Ruled surfaces: curved from straight lines”**, you will see that whole families of straight lines run through the hyperboloid of one sheet and the saddle.`
  },
  quiz: [
    {
      q: { de: 'Das Ellipsoid x²/4 + y² + z² = 1 wird mit der Ebene x = 1 geschnitten. Was entsteht?', zh: '用平面 x = 1 截椭球面 x²/4 + y² + z² = 1。得到什么？', en: 'The ellipsoid x²/4 + y² + z² = 1 is cut with the plane x = 1. What results?' },
      options: [
        { de: 'ein Kreis mit Radius √0,75', zh: '半径为 √0.75 的圆', en: 'a circle of radius √0.75' },
        { de: 'ein Kreis mit Radius 0,75', zh: '半径为 0.75 的圆', en: 'a circle of radius 0.75' },
        { de: 'eine Ellipse mit verschieden langen Halbachsen', zh: '两个半轴不等的椭圆', en: 'an ellipse with unequal semi-axes' },
        { de: 'nichts', zh: '空集', en: 'nothing' }
      ],
      answer: 0,
      explain: { de: 'y² + z² = 1 − 1/4 = 0,75. Die rechte Seite ist das Quadrat des Radius.', zh: 'y² + z² = 1 − 1/4 = 0.75。右边是半径的平方。', en: 'y² + z² = 1 − 1/4 = 0.75. The right side is the square of the radius.' }
    },
    {
      q: { de: 'Was liefert die Ebene z = 0,5 bei der Fläche x² + y² − z² = −1?', zh: '平面 z = 0.5 与曲面 x² + y² − z² = −1 的交是什么？', en: 'What does the plane z = 0.5 give on the surface x² + y² − z² = −1?' },
      options: [
        { de: 'nichts, die Ebene verläuft zwischen den Schalen', zh: '空集，平面位于两叶之间', en: 'nothing, the plane runs between the sheets' },
        { de: 'einen Kreis', zh: '一个圆', en: 'a circle' },
        { de: 'einen einzelnen Punkt', zh: '一个点', en: 'a single point' },
        { de: 'zwei Geraden', zh: '两条直线', en: 'two lines' }
      ],
      answer: 0,
      explain: { de: 'x² + y² = 0,25 − 1 = −0,75. Eine Summe von Quadraten ist nie negativ.', zh: 'x² + y² = 0.25 − 1 = −0.75。平方和不会是负数。', en: 'x² + y² = 0.25 − 1 = −0.75. A sum of squares is never negative.' }
    },
    {
      q: { de: 'Die Fläche x² + y² − z² = 1 wird mit der Ebene x = 0,5 geschnitten. Welche Kurve entsteht?', zh: '用平面 x = 0.5 截曲面 x² + y² − z² = 1。得到什么曲线？', en: 'The surface x² + y² − z² = 1 is cut with the plane x = 0.5. Which curve results?' },
      options: [
        { de: 'eine Hyperbel', zh: '双曲线', en: 'a hyperbola' },
        { de: 'zwei sich schneidende Geraden', zh: '两条相交直线', en: 'two crossing lines' },
        { de: 'ein Kreis', zh: '圆', en: 'a circle' },
        { de: 'eine Parabel', zh: '抛物线', en: 'a parabola' }
      ],
      answer: 0,
      explain: { de: 'y² − z² = 1 − 0,25 = 0,75. Die rechte Seite ist nicht null, also eine Hyperbel; Geraden gibt es erst bei x = ±1.', zh: 'y² − z² = 1 − 0.25 = 0.75。右边不为零，所以是双曲线；x = ±1 时才是直线。', en: 'y² − z² = 1 − 0.25 = 0.75. The right side is not zero, so it is a hyperbola; lines only occur at x = ±1.' }
    }
  ],
  ledger: [
    { v: 0.5, calc: () => 1 / 2, note: 'plane height / smallest a' },
    { v: 0.75, calc: () => 1 - 0.5 * 0.5, note: 'section at z = 0.5' },
    { v: 0.87, calc: () => Math.sqrt(0.75), note: 'radius / y semi-axis' },
    { v: 1.73, calc: () => 2 * Math.sqrt(0.75), note: 'x semi-axis for a = 2' },
    { v: 0.25, calc: () => 0.5 * 0.5, note: 'h² for h = 0.5' },
    { v: 3, calc: () => 4 * 0.75, note: 'x² for y = 0' },
    { v: 0.75, calc: () => 1 - 1 / 4, note: 'x = 1 section' },
    { v: 2, calc: () => 1 + 1 * 1, note: 'r² at z = 1' },
    { v: 1.41, calc: () => Math.sqrt(2), note: 'radius at z = 1' },
    { v: -0.75, calc: () => 0.25 - 1, note: 'quiz 2' },
    { v: 0.75, calc: () => 1 - 0.25, note: 'quiz 3' }
  ]
});
