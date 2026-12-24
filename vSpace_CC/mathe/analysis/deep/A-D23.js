/* A-D23 · Wissen: Kettenlinie und Katenoid / 悬链线与悬链面 / Catenary and catenoid */
Lab.deep({
  id: 'A-D23',
  lead: {
    de: 'Eine Kette, die nur durch ihr eigenes Gewicht durchhängt, bildet eine [[kettenlinie|Kettenlinie]] y = a · cosh(x / a). Dreht man diese Kurve um die x-Achse, die um a unter ihrem tiefsten Punkt liegt, entsteht ein [[katenoid|Katenoid]] – die Form einer Seifenhaut zwischen zwei Ringen.',
    zh: '只靠自身重力下垂的链子形成[[kettenlinie]] y = a · cosh(x / a)。把这条曲线绕 x 轴（位于其最低点下方距离 a 处）旋转，就得到[[katenoid]]——两个圆环之间肥皂膜的形状。',
    en: 'A chain sagging only under its own weight forms a [[kettenlinie|catenary]] y = a · cosh(x / a). Rotating this curve about the x-axis, which lies a distance a below its lowest point, gives a [[katenoid|catenoid]] – the shape of a soap film between two rings.'
  },
  seen: {
    de: `Im ersten Versuch hing eine Kette zwischen zwei Pfosten im Abstand von 2 m. Mit dem Schalter **Parabel zum Vergleich** hast du eine [[parabel|Parabel]] mit denselben Aufhängepunkten und demselben Durchhang darübergelegt. Bei der Kettenlänge L = 2,6 m waren die beiden Kurven fast deckungsgleich. Dann hast du L verändert und die Anzeige abgelesen:

<table><tr><th>Kettenlänge L</th><th>Durchhang</th><th>größte Abweichung der Parabel</th></tr><tr><td>2,2 m</td><td>0,40 m</td><td>0,5 cm</td></tr><tr><td>2,6 m</td><td>0,74 m</td><td>2,4 cm</td></tr><tr><td>4,0 m</td><td>1,59 m</td><td>13,6 cm</td></tr></table>

Je tiefer die Kette hängt, desto deutlicher unterscheidet sie sich von der Parabel.

Im zweiten Versuch spannte sich eine Seifenhaut zwischen zwei Ringen mit dem Radius 1 dm. Du hast den **Abstand der Ringe h** vergrößert. Die Anzeige nannte den Radius an der engsten Stelle, die Fläche der Haut und zum Vergleich die Fläche von zwei flachen Scheiben (6,28 dm²):

<table><tr><th>h</th><th>engste Stelle: Radius</th><th>Fläche</th></tr><tr><td>1,0 dm</td><td>0,85 dm</td><td>5,99 dm²</td></tr><tr><td>1,3 dm</td><td>0,64 dm</td><td>7,44 dm²</td></tr><tr><td>1,4 dm</td><td>–</td><td>Haut gerissen</td></tr></table>

Bei 1,4 dm gab es kein Katenoid mehr. Übrig blieben zwei flache Scheiben in den Ringen.`,
    zh: `第一个实验中，一条链子挂在相距 2 m 的两根柱子之间。你打开**对比抛物线**开关，叠加了一条悬挂点和下垂量都相同的[[parabel]]。链长 L = 2.6 m 时，两条曲线几乎重合。然后你改变 L 并读数：

<table><tr><th>链长 L</th><th>下垂量</th><th>抛物线的最大偏差</th></tr><tr><td>2.2 m</td><td>0.40 m</td><td>0.5 cm</td></tr><tr><td>2.6 m</td><td>0.74 m</td><td>2.4 cm</td></tr><tr><td>4.0 m</td><td>1.59 m</td><td>13.6 cm</td></tr></table>

链子下垂得越深，它和抛物线的差别就越明显。

第二个实验中，两个半径为 1 dm 的圆环之间张着一层肥皂膜。你增大**两环间距 h**。读数给出最细处的半径、膜的面积，以及作为对比的两个平圆片的面积（6.28 dm²）：

<table><tr><th>h</th><th>最细处半径</th><th>面积</th></tr><tr><td>1.0 dm</td><td>0.85 dm</td><td>5.99 dm²</td></tr><tr><td>1.3 dm</td><td>0.64 dm</td><td>7.44 dm²</td></tr><tr><td>1.4 dm</td><td>–</td><td>膜已破裂</td></tr></table>

到 1.4 dm 时不再有悬链面，只剩下两个环中各一片平的圆膜。`,
    en: `In the first experiment a chain hung between two posts 2 m apart. With the switch **Parabola for comparison** you laid a [[parabel|parabola]] with the same suspension points and the same sag over it. At the chain length L = 2.6 m the two curves almost coincided. Then you changed L and read off:

<table><tr><th>Chain length L</th><th>Sag</th><th>largest deviation of the parabola</th></tr><tr><td>2.2 m</td><td>0.40 m</td><td>0.5 cm</td></tr><tr><td>2.6 m</td><td>0.74 m</td><td>2.4 cm</td></tr><tr><td>4.0 m</td><td>1.59 m</td><td>13.6 cm</td></tr></table>

The deeper the chain hangs, the more clearly it differs from the parabola.

In the second experiment a soap film stretched between two rings of radius 1 dm. You increased the **distance between the rings h**. The readout gave the radius at the narrowest point, the area of the film and, for comparison, the area of two flat discs (6.28 dm²):

<table><tr><th>h</th><th>narrowest radius</th><th>Area</th></tr><tr><td>1.0 dm</td><td>0.85 dm</td><td>5.99 dm²</td></tr><tr><td>1.3 dm</td><td>0.64 dm</td><td>7.44 dm²</td></tr><tr><td>1.4 dm</td><td>–</td><td>film broken</td></tr></table>

At 1.4 dm there was no catenoid any more. Two flat discs remained in the rings.`
  },
  why: {
    de: `**Warum gerade cosh?** Schneide gedanklich ein Kettenstück heraus: vom tiefsten Punkt bis zu einem Punkt rechts davon, mit der Länge s. Drei Kräfte halten es im Gleichgewicht: unten ein waagerechter Zug H, oben ein Zug schräg entlang der Kette und das Gewicht q · s (q ist das Gewicht pro Meter). Der obere Zug muss also waagerecht H und senkrecht q · s ausgleichen. Weil er in Richtung der Tangente wirkt, gilt für die Steigung:

y′ = q · s / H = s / a    mit a = H / q

Die Funktion y = a · cosh(x / a) erfüllt genau das. Nach der Kettenregel ist y′ = sinh(x / a). Für die Bogenlänge vom tiefsten Punkt braucht man √(1 + y′²), und wegen cosh² − sinh² = 1 ist das cosh(x / a). Integrieren ergibt s = a · sinh(x / a). Also ist wirklich y′ = s / a.

**Und wann entsteht eine Parabel?** Wenn die Last gleichmäßig über die **waagerechte** Strecke verteilt ist, wie bei einer schweren Brückenfahrbahn mit leichtem Tragseil. Dann ist y′ proportional zu x, und y ist eine quadratische Funktion. Bei einer flachen Kette ist s fast gleich x, deshalb ist der Unterschied winzig. Bei steilen Stücken kommt pro waagerechtem Meter mehr Kette und damit mehr Gewicht zusammen.

**Der Bogen:** Spiegelt man die hängende Kette nach oben und behält die Gewichtsverteilung bei, kehren sich alle inneren Kräfte um. Aus Zug wird Druck längs der Kurve. Nichts versucht, die Steine gegeneinander zu knicken; die Fußpunkte müssen den seitlichen Schub aber aufnehmen.

**Die Seifenhaut:** Die [[oberflaechenspannung|Oberflächenspannung]] zieht überall gleich stark. Schneidet man die Haut waagerecht durch, ist der Kreis mit Radius r(z) der Schnittrand. Ohne Gewicht und ohne Druckunterschied muss die senkrechte Gesamtkraft an jedem solchen Kreis gleich groß sein. Sie ist proportional zu r / √(1 + r′²). Also ist dieser Ausdruck eine Konstante c. Für r = c · cosh(z / c) ergibt er tatsächlich c. Eine solche Fläche ist eine [[minimalflaeche|Minimalfläche]].

**Warum reißt sie?** Die Haut muss an den Ringen enden: c · cosh(h / (2c)) = 1. Mit u = h / (2c) heißt das h = 2u / cosh u. Diese Funktion wird nicht beliebig groß: Ihr Maximum liegt bei u · tanh u = 1 und beträgt etwa 1,3255. Für größere h gibt es keine Lösung.`,
    zh: `**为什么偏偏是 cosh？** 想象切下一段链子：从最低点到它右边的某一点，长度为 s。有三个力使它平衡：下端水平的拉力 H，上端沿链子方向斜向的拉力，以及重力 q · s（q 是每米链子的重量）。所以上端拉力在水平方向要抵消 H，在竖直方向要抵消 q · s。它沿切线方向，因此斜率满足：

y′ = q · s / H = s / a，其中 a = H / q

函数 y = a · cosh(x / a) 正好满足这一点。由链式法则，y′ = sinh(x / a)。求从最低点起的弧长要用 √(1 + y′²)，由于 cosh² − sinh² = 1，它等于 cosh(x / a)。积分得 s = a · sinh(x / a)。所以确实有 y′ = s / a。

**那么什么时候得到抛物线？** 当荷载沿**水平**方向均匀分布时，例如沉重的桥面挂在很轻的缆索上。这时 y′ 与 x 成正比，y 是二次函数。链子平缓时 s 几乎等于 x，所以差别极小。在陡的部分，每一米水平距离对应更长的链子，也就有更大的重量。

**拱：** 把悬挂的链子向上翻转，并保持重量分布不变，所有内力都反向：拉力变成沿曲线的压力。没有什么力要让石块彼此弯折；但拱脚必须承受向外的推力。

**肥皂膜：** [[oberflaechenspannung]]在各处拉得一样强。把膜水平切开，切口是半径为 r(z) 的圆。忽略重量、膜两侧又没有压强差时，每一个这样的圆上竖直方向的总拉力必须相等。它与 r / √(1 + r′²) 成正比。所以这个式子是一个常数 c。对 r = c · cosh(z / c)，它的值确实是 c。这样的曲面是[[minimalflaeche]]。

**为什么会破？** 膜必须终止在圆环上：c · cosh(h / (2c)) = 1。令 u = h / (2c)，就是 h = 2u / cosh u。这个函数不能任意大：它在 u · tanh u = 1 处取最大值，约为 1.3255。h 更大时方程无解。`,
    en: `**Why cosh of all things?** Imagine cutting out a piece of chain: from the lowest point to a point to its right, of length s. Three forces keep it in equilibrium: a horizontal pull H at the lower end, a slanted pull along the chain at the upper end, and the weight q · s (q is the weight per metre). So the upper pull must balance H horizontally and q · s vertically. Since it acts along the tangent, the slope satisfies:

y′ = q · s / H = s / a    with a = H / q

The function y = a · cosh(x / a) does exactly that. By the chain rule y′ = sinh(x / a). The arc length from the lowest point needs √(1 + y′²), and since cosh² − sinh² = 1 this is cosh(x / a). Integrating gives s = a · sinh(x / a). So indeed y′ = s / a.

**And when do you get a parabola?** When the load is spread evenly over the **horizontal** distance, as with a heavy bridge deck on a light cable. Then y′ is proportional to x, and y is a quadratic function. For a flat chain s is almost equal to x, so the difference is tiny. On steep parts, each horizontal metre carries more chain and therefore more weight.

**The arch:** flip the hanging chain upwards and keep the weight distribution: all internal forces reverse. Pull turns into push along the curve. Nothing tries to kink the stones against each other; the feet must, however, take the sideways thrust.

**The soap film:** [[oberflaechenspannung|Surface tension]] pulls equally strongly everywhere. Cut the film horizontally: the cut edge is a circle of radius r(z). Without weight and without a pressure difference, the total vertical force on every such circle must be the same. It is proportional to r / √(1 + r′²). So this expression is a constant c. For r = c · cosh(z / c) it really equals c. Such a surface is a [[minimalflaeche|minimal surface]].

**Why does it break?** The film has to end on the rings: c · cosh(h / (2c)) = 1. With u = h / (2c) this reads h = 2u / cosh u. This function does not grow without limit: its maximum is at u · tanh u = 1 and is about 1.3255. For larger h there is no solution.`
  },
  formula: {
    intro: {
      de: 'Der **Cosinus hyperbolicus** ist der Mittelwert zweier Exponentialfunktionen: cosh x = (eˣ + e⁻ˣ) / 2. Entsprechend ist sinh x = (eˣ − e⁻ˣ) / 2 seine Ableitung.',
      zh: '**双曲余弦**是两个指数函数的平均值：cosh x = (eˣ + e⁻ˣ) / 2。相应地，sinh x = (eˣ − e⁻ˣ) / 2 是它的导数。',
      en: 'The **hyperbolic cosine** is the mean of two exponential functions: cosh x = (eˣ + e⁻ˣ) / 2. Correspondingly, sinh x = (eˣ − e⁻ˣ) / 2 is its derivative.'
    },
    eq: 'y = a · cosh(x / a)    L = 2a · sinh(1 / a)    r(z) = c · cosh(z / c)',
    read: {
      de: 'y gleich a mal cosh von x durch a. Die Kettenlänge ist 2a mal sinh von 1 durch a, weil die Pfosten bei x = −1 und x = 1 stehen.',
      zh: 'y 等于 a 乘以 cosh(x / a)。链长等于 2a 乘以 sinh(1 / a)，因为柱子位于 x = −1 和 x = 1。',
      en: 'y equals a times cosh of x over a. The chain length is 2a times sinh of 1 over a, because the posts stand at x = −1 and x = 1.'
    },
    symbols: [
      ['a', { de: 'Formparameter der Kette in m (a = H / q); kleines a bedeutet tiefen Durchhang', zh: '链子的形状参数，单位 m（a = H / q）；a 越小，下垂越深', en: 'shape parameter of the chain in m (a = H / q); small a means a deep sag' }],
      ['L', { de: 'Kettenlänge in m', zh: '链长，单位 m', en: 'chain length in m' }],
      ['r, z', { de: 'Radius der Seifenhaut in der Höhe z (ab der Mitte), in dm', zh: '肥皂膜在高度 z（从中间算起）处的半径，单位 dm', en: 'radius of the soap film at height z (from the middle), in dm' }],
      ['c', { de: 'Radius an der engsten Stelle in dm', zh: '最细处的半径，单位 dm', en: 'radius at the narrowest point in dm' }]
    ],
    example: {
      de: `Für L = 2,6 m löst der Computer 2a · sinh(1 / a) = 2,6 numerisch (nach a umstellen geht nicht): a ≈ 0,777 m.

Der Durchhang ist die Höhe am Pfosten minus die Höhe in der Mitte: a · cosh(1 / a) − a ≈ **0,74 m**. Das ist der Wert aus der Anzeige.`,
      zh: `L = 2.6 m 时，计算机用数值方法解 2a · sinh(1 / a) = 2.6（无法直接解出 a）：a ≈ 0.777 m。

下垂量等于柱子处的高度减去中点的高度：a · cosh(1 / a) − a ≈ **0.74 m**。这正是读数给出的值。`,
      en: `For L = 2.6 m the computer solves 2a · sinh(1 / a) = 2.6 numerically (you cannot rearrange for a): a ≈ 0.777 m.

The sag is the height at the post minus the height in the middle: a · cosh(1 / a) − a ≈ **0.74 m**. That is the value in the readout.`
    },
    deeper: {
      de: 'Für h unter etwa 1,3255 dm hat c · cosh(h / (2c)) = 1 sogar **zwei** Lösungen. Die Haut mit der weiten Taille (größeres c) ist stabil, die mit der engen Taille nicht: Im Diagramm ist dieser Zweig gestrichelt. Am Grenzabstand fallen beide zusammen, die Taille ist dort etwa 0,55 dm weit.',
      zh: '当 h 小于约 1.3255 dm 时，c · cosh(h / (2c)) = 1 其实有**两个**解。腰部较粗（c 较大）的膜是稳定的，腰部较细的不稳定：图表中这一支画成虚线。在临界间距处两者重合，此时腰部半径约为 0.55 dm。',
      en: 'For h below about 1.3255 dm, c · cosh(h / (2c)) = 1 even has **two** solutions. The film with the wide waist (larger c) is stable, the one with the narrow waist is not: in the diagram this branch is dashed. At the limiting distance both merge, and the waist radius there is about 0.55 dm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine durchhängende Kette ist eine Parabel.“', zh: '“下垂的链子就是抛物线。”', en: '"A sagging chain is a parabola."' },
      fix: {
        de: 'Nur näherungsweise, bei flachem Durchhang. Die Kettenlinie ist eine Exponentialsumme, keine quadratische Funktion. Bei L = 4 m weicht die Parabel 13,6 cm ab.',
        zh: '只在下垂平缓时近似成立。悬链线是指数函数之和，不是二次函数。L = 4 m 时抛物线偏差达 13.6 cm。',
        en: 'Only approximately, for a flat sag. The catenary is a sum of exponentials, not a quadratic function. At L = 4 m the parabola is off by 13.6 cm.'
      }
    },
    {
      claim: { de: '„Die Seifenhaut hat immer die kleinste Fläche, die überhaupt möglich ist.“', zh: '“肥皂膜的面积总是所有可能中最小的。”', en: '"A soap film always has the smallest area possible at all."' },
      fix: {
        de: 'Sie ist nur **lokal** minimal: Kleine Verformungen vergrößern die Fläche. Bei h = 1,3 dm hat das Katenoid 7,44 dm², zwei Scheiben hätten nur 6,28 dm². Die Haut müsste aber erst reißen, um dorthin zu kommen. Schon ab etwa 1,06 dm sind die Scheiben kleiner.',
        zh: '它只是**局部**最小：微小的变形会使面积增大。h = 1.3 dm 时悬链面面积为 7.44 dm²，两个圆片只有 6.28 dm²。但膜必须先破裂才能变成那样。从约 1.06 dm 起，两个圆片的面积就更小了。',
        en: 'It is only **locally** minimal: small deformations increase the area. At h = 1.3 dm the catenoid has 7.44 dm², two discs would have only 6.28 dm². But the film would have to break to get there. The discs are already smaller from about 1.06 dm.'
      }
    },
    {
      claim: { de: '„Die Taille wird stetig bis auf null dünner und reißt dann.“', zh: '“腰部连续变细到零，然后才断开。”', en: '"The waist thins steadily down to zero and then breaks."' },
      fix: {
        de: 'Im Modell gibt es das Katenoid nur bis h ≈ 1,33 dm. Dort ist die Taille noch gut halb so weit wie die Ringe. Danach existiert keine solche Ruheform mehr, die Haut schnürt sich plötzlich ab.',
        zh: '在模型中，悬链面只存在到 h ≈ 1.33 dm。此时腰部半径仍有环半径的一半多。再远就没有这样的平衡形状了，膜会突然收缩断开。',
        en: 'In the model the catenoid exists only up to h ≈ 1.33 dm. There the waist is still more than half as wide as the rings. Beyond that no such resting shape exists, and the film suddenly pinches off.'
      }
    }
  ],
  life: {
    de: `**Freileitungen** tragen bei Windstille und ohne Eis nur ihr eigenes Gewicht und folgen deshalb in guter Näherung einer Kettenlinie.

**Hängebrücken** tragen vor allem eine gleichmäßig verteilte Fahrbahn, ihre Tragseile sind darum fast Parabeln.

**Bögen:** Der Gateway Arch in St. Louis ist eine gewichtete Kettenlinie, und Antoni Gaudí entwarf Bauwerke mit hängenden Modellen.

In der nächsten Lektion geht es um **Lissajous-Figuren und Torusknoten**: Kurven, die aus überlagerten Schwingungen und Umläufen entstehen.`,
    zh: `**架空电线**在无风、无覆冰时只承受自身重量，因此很接近悬链线。

**悬索桥**主要承受沿水平方向均匀分布的桥面重量，所以主缆几乎是抛物线。

**拱：** 圣路易斯大拱门是一条加权的悬链线，安东尼·高迪用悬挂模型设计建筑。

下一课是**李萨如图形与环面纽结**：由振动的叠加和绕行产生的曲线。`,
    en: `**Overhead power lines** carry only their own weight when there is no wind or ice, and therefore follow a catenary to a good approximation.

**Suspension bridges** mainly carry an evenly spread deck, so their main cables are nearly parabolas.

**Arches:** the Gateway Arch in St. Louis is a weighted catenary, and Antoni Gaudí designed buildings with hanging models.

The next lesson is about **Lissajous figures and torus knots**: curves that arise from combined vibrations and windings.`
  },
  quiz: [
    {
      q: { de: 'Die Kette hat die Form y = a · cosh(x / a). Welche Steigung hat sie an dem Punkt, der entlang der Kette die Länge s vom tiefsten Punkt entfernt ist (nach rechts)?', zh: '链子的形状是 y = a · cosh(x / a)。在从最低点沿链子向右长度为 s 的那一点，斜率是多少？', en: 'The chain has the shape y = a · cosh(x / a). What is its slope at the point whose distance along the chain from the lowest point is s (to the right)?' },
      options: [
        { de: 's / a', zh: 's / a', en: 's / a' },
        { de: 'a / s', zh: 'a / s', en: 'a / s' },
        { de: 's², also quadratisch in s', zh: 's²，即 s 的二次式', en: 's², quadratic in s' }
      ],
      answer: 0,
      explain: { de: 'y′ = sinh(x / a) und s = a · sinh(x / a), also y′ = s / a.', zh: 'y′ = sinh(x / a)，s = a · sinh(x / a)，所以 y′ = s / a。', en: 'y′ = sinh(x / a) and s = a · sinh(x / a), so y′ = s / a.' }
    },
    {
      q: { de: 'Ein fast gewichtsloses Seil trägt eine Fahrbahn, deren Gewicht pro waagerechtem Meter überall gleich ist (dicht stehende Hänger). Welche Form nimmt das Seil an?', zh: '一根几乎没有重量的缆索吊着桥面，桥面每水平米的重量处处相同（吊杆很密）。缆索是什么形状？', en: 'An almost weightless cable carries a deck whose weight per horizontal metre is the same everywhere (closely spaced hangers). What shape does the cable take?' },
      options: [
        { de: 'eine Parabel', zh: '抛物线', en: 'a parabola' },
        { de: 'eine Kettenlinie', zh: '悬链线', en: 'a catenary' },
        { de: 'einen Kreisbogen', zh: '圆弧', en: 'a circular arc' }
      ],
      answer: 0,
      explain: { de: 'Die Last bis zur Stelle x ist proportional zu x, also auch die Steigung: y ist quadratisch.', zh: '到 x 处为止的荷载与 x 成正比，斜率也如此：y 是二次函数。', en: 'The load up to x is proportional to x, and so is the slope: y is quadratic.' }
    },
    {
      q: { de: 'Zwei gleich große Ringe mit Radius 10 cm stehen 12 cm auseinander (gleiche Achse). Gibt es dafür eine Katenoid-Form?', zh: '两个半径均为 10 cm 的圆环同轴放置，相距 12 cm。存在悬链面形状吗？', en: 'Two equal rings of radius 10 cm on the same axis are 12 cm apart. Is there a catenoid shape for them?' },
      options: [
        { de: 'Ja, denn 12 cm liegt unter etwa 13,3 cm.', zh: '有，因为 12 cm 小于约 13.3 cm。', en: 'Yes, because 12 cm is below about 13.3 cm.' },
        { de: 'Nein, weil der Abstand größer als der Radius ist.', zh: '没有，因为间距大于半径。', en: 'No, because the distance is larger than the radius.' },
        { de: 'Nein, die Grenze liegt bei 6,6 cm.', zh: '没有，界限是 6.6 cm。', en: 'No, the limit is 6.6 cm.' }
      ],
      answer: 0,
      explain: { de: 'Die Grenze wächst mit dem Ringradius: etwa 1,33 · 10 cm = 13,3 cm.', zh: '界限随环半径按比例增大：约 1.33 × 10 cm = 13.3 cm。', en: 'The limit scales with the ring radius: about 1.33 · 10 cm = 13.3 cm.' }
    }
  ],
  ledger: (() => {
    const A = L => { let lo = 0.05, hi = 50; for (let i = 0; i < 100; i++) { const a = (lo + hi) / 2; if (2 * a * Math.sinh(1 / a) > L) lo = a; else hi = a; } return (lo + hi) / 2; };
    const sag = L => A(L) * (Math.cosh(1 / A(L)) - 1);
    const dev = L => { const a = A(L), s = sag(L); let d = 0; for (let i = 0; i <= 200; i++) { const x = -1 + i / 100; d = Math.max(d, Math.abs(a * (Math.cosh(x / a) - Math.cosh(1 / a)) - s * (x * x - 1))); } return d * 100; };
    const uMax = () => { let lo = 1, hi = 1.4; for (let i = 0; i < 60; i++) { const u = (lo + hi) / 2; if (u * Math.tanh(u) < 1) lo = u; else hi = u; } return lo; };
    const hMax = () => 2 * uMax() / Math.cosh(uMax());
    const C = h => { let lo = 1 / Math.cosh(uMax()), hi = 1; for (let i = 0; i < 100; i++) { const c = (lo + hi) / 2; if (c * Math.cosh(h / (2 * c)) < 1) lo = c; else hi = c; } return lo; };
    const area = h => Math.PI * C(h) * (h + C(h) * Math.sinh(h / C(h)));
    const hDisc = () => { let lo = 0.8, hi = 1.3; for (let i = 0; i < 60; i++) { const h = (lo + hi) / 2; if (area(h) < 2 * Math.PI) lo = h; else hi = h; } return lo; };
    return [
      { v: 0.40, calc: () => sag(2.2), note: 'sag at L = 2.2 m' },
      { v: 0.74, calc: () => sag(2.6), note: 'sag at L = 2.6 m' },
      { v: 1.59, calc: () => sag(4), note: 'sag at L = 4 m' },
      { v: 0.5, calc: () => dev(2.2), note: 'deviation in cm, L = 2.2' },
      { v: 2.4, calc: () => dev(2.6), note: 'deviation in cm, L = 2.6' },
      { v: 13.6, calc: () => dev(4), note: 'deviation in cm, L = 4' },
      { v: 0.777, calc: () => A(2.6), note: 'a at L = 2.6' },
      { v: 6.28, calc: () => 2 * Math.PI, note: 'two discs' },
      { v: 0.85, calc: () => C(1), note: 'waist at h = 1' },
      { v: 5.99, calc: () => area(1), note: 'area at h = 1' },
      { v: 0.64, calc: () => C(1.3), note: 'waist at h = 1.3' },
      { v: 7.44, calc: () => area(1.3), note: 'area at h = 1.3' },
      { v: 1.3255, calc: () => hMax(), note: 'limiting distance' },
      { v: 1.33, calc: () => hMax(), note: 'limit rounded' },
      { v: 0.55, calc: () => 1 / Math.cosh(uMax()), note: 'waist at the limit' },
      { v: 1.06, calc: () => hDisc(), note: 'catenoid area equals two discs' },
      { v: 13.3, calc: () => 10 * hMax(), note: 'quiz 3 limit in cm' },
      { v: 6.6, calc: () => 5 * hMax(), note: 'quiz 3 distractor' }
    ];
  })()
});
