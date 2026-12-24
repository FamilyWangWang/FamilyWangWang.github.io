/* A-D06 · Wissen: Höhenlinien / 等高线 / Contour lines */
Lab.deep({
  id: 'A-D06',
  lead: {
    de: 'Eine [[hoehenlinie]] verbindet alle Punkte, an denen eine Funktion z = f(x, y) denselben Wert c hat. Mehrere Höhenlinien in gleichen Höhenschritten ergeben eine flache Karte, aus der du die Form der Fläche ablesen kannst: **dichte Linien bedeuten steil**, weite Linien bedeuten flach.',
    zh: '[[hoehenlinie]]把函数 z = f(x, y) 取同一个值 c 的所有点连起来。按相同的高度间隔画出多条等高线，就得到一张平面地图，从中可以读出曲面的形状：**线密表示陡**，线疏表示平。',
    en: 'A [[hoehenlinie]] joins all points where a function z = f(x, y) has the same value c. Several contour lines at equal height steps give a flat map from which you can read the shape of the surface: **dense lines mean steep**, wide lines mean flat.'
  },
  seen: {
    de: `Du hast mit dem Hügel z = 2 · e^(−(x² + y²)/2) begonnen und den Schalter „Höhenlinien“ eingeschaltet. Die Linien erschienen schwarz auf der Fläche und violett darunter auf dem Boden, für die Höhen 0,25 bis 1,75 in Schritten von 0,25. In der Draufsicht sahst du Kreise um den Gipfel. Der unterste Kreis (Höhe 0,25) reicht etwas über den Rand des Quadrats hinaus und ist dort abgeschnitten.

Dann hast du den Punkt P mit dem Regler x₀ vom Gipfel bis (2 | 0) geschoben. Die angezeigten Höhen waren:

<table><tr><th>x₀</th><td>0</td><td>0,5</td><td>1</td><td>1,5</td><td>2</td></tr><tr><th>z</th><td>2</td><td>1,76</td><td>1,21</td><td>0,65</td><td>0,27</td></tr></table>

Gleiche Schritte in x, aber ungleiche Höhenverluste: Vom Gipfel bis x₀ = 0,5 sinkt die Höhe nur um etwa 0,24, von 0,5 bis 1 dagegen um etwa 0,55.

Bei der Schüssel z = (x² + y²) / 2 sahst du wieder Kreise. Zu den Höhen 0,5; 1; 1,5; 2 gehören die Radien 1; 1,41; 1,73; 2. Diese Höhen folgen in gleichen Schritten von 0,5, und die Abstände der Kreise werden nach außen kleiner. Außerdem zeichnet das Labor innen die Linie 0,25 und in den Ecken Bögen für 2,5; 3 und 3,5.

Bei der Sattelfläche z = (x² − y²) / 2 sahst du [[hyperbel|Hyperbeln]] und in der Höhe 0 zwei Geraden, die sich im Ursprung kreuzen.`,
    zh: `你从山丘 z = 2 · e^(−(x² + y²)/2) 开始，打开了开关“等高线”。曲面上出现黑色的线，下面的底面上出现紫色的线，高度从 0.25 到 1.75，间隔 0.25。在俯视图里看到的是围绕山顶的圆。最低的那个圆（高度 0.25）略微超出正方形的边界，所以在那里被截断了。

接着你用滑块 x₀ 把点 P 从山顶移到 (2 | 0)。显示的高度是：

<table><tr><th>x₀</th><td>0</td><td>0.5</td><td>1</td><td>1.5</td><td>2</td></tr><tr><th>z</th><td>2</td><td>1.76</td><td>1.21</td><td>0.65</td><td>0.27</td></tr></table>

x 的步长相同，高度下降却不同：从山顶到 x₀ = 0.5 只下降约 0.24，而从 0.5 到 1 下降约 0.55。

在碗形曲面 z = (x² + y²) / 2 上又看到了圆。高度 0.5、1、1.5、2 对应的半径是 1、1.41、1.73、2。这些高度的间隔相同，都是 0.5，而圆的间距越往外越小。此外，实验里在内侧还画出了高度 0.25 的线，在四个角上画出了 2.5、3、3.5 的圆弧。

在马鞍面 z = (x² − y²) / 2 上看到的是[[hyperbel]]，而高度 0 处是两条在原点相交的直线。`,
    en: `You started with the hill z = 2 · e^(−(x² + y²)/2) and turned on the switch "Contour lines". The lines appeared black on the surface and violet below on the floor, for the heights 0.25 to 1.75 in steps of 0.25. In the top view you saw circles around the summit. The lowest circle (height 0.25) reaches slightly beyond the edges of the square and is cut off there.

Then you moved the point P with the slider x₀ from the summit to (2 | 0). The heights shown were:

<table><tr><th>x₀</th><td>0</td><td>0.5</td><td>1</td><td>1.5</td><td>2</td></tr><tr><th>z</th><td>2</td><td>1.76</td><td>1.21</td><td>0.65</td><td>0.27</td></tr></table>

Equal steps in x, but unequal losses of height: from the summit to x₀ = 0.5 the height drops by only about 0.24, but from 0.5 to 1 by about 0.55.

On the bowl z = (x² + y²) / 2 you saw circles again. The heights 0.5, 1, 1.5, 2 belong to the radii 1, 1.41, 1.73, 2. These heights follow in equal steps of 0.5, and the spacing of the circles gets smaller outwards. The lab also draws the line 0.25 inside and arcs for 2.5, 3 and 3.5 in the corners.

On the saddle surface z = (x² − y²) / 2 you saw [[hyperbel|hyperbolas]] and at height 0 two straight lines crossing at the origin.`
  },
  why: {
    de: `**Die Form ausrechnen.** Eine Höhenlinie erhältst du, indem du f(x, y) = c setzt und umformst. Bei der Schüssel folgt x² + y² = 2c, also ein Kreis mit Radius √(2c). Beim Hügel löst du 2 · e^(−r²/2) = c mit r² = x² + y² nach r auf: **r = √(2 · ln(2 / c))**. Beim Sattel ist x² − y² = 2c. Für c = 0 heißt das y² = x², also y = x oder y = −x.

**Warum dicht gleich steil ist.** Zwischen zwei benachbarten Linien ändert sich die Höhe immer um denselben Betrag Δz. Liegen die Linien nur eine kurze waagerechte Strecke d auseinander, wird dieser Höhenunterschied auf kurzem Weg überwunden: Die mittlere Steigung Δz / d ist groß.

**Warum der steilste Weg senkrecht zur Höhenlinie läuft.** Zoomt man sehr nah an einen Punkt einer glatten Fläche heran, sieht sie fast wie eine schräge Ebene aus, und die Höhenlinien sehen aus wie parallele Geraden. Du gehst von diesem Punkt eine kleine Strecke s, die mit der bergauf zeigenden Senkrechten zu den Linien den Winkel φ einschließt. Quer zu den Linien kommst du dabei nur um s · cos φ voran. Der Höhengewinn ist deshalb m · s · cos φ, wobei m die größte Steigung an dieser Stelle ist. Am größten ist er für φ = 0°, also **senkrecht** zur Höhenlinie. Für φ = 90° ist er null: Du läufst entlang der Höhenlinie. (Das gilt, wo die Fläche nicht gerade waagerecht ist.)

**Warum sich verschiedene Höhen nicht schneiden.** Ein Schnittpunkt der Linien zu c₁ und c₂ müsste f(x, y) = c₁ und zugleich f(x, y) = c₂ erfüllen. Eine Funktion hat aber an jeder Stelle nur einen Wert.

**Ein Vergleich aus dem Alltag.** Denk an einen Teich, dessen Wasserspiegel stufenweise steigt. Bei jeder Stufe markiert die Uferlinie alle Punkte, die gleich hoch liegen. Jede Uferlinie ist eine Höhenlinie. An einem flachen Ufer wandert sie bei jeder Stufe weit landeinwärts, an einem steilen Ufer nur ein kleines Stück.`,
    zh: `**算出形状。** 令 f(x, y) = c 再整理，就得到等高线。对碗形曲面得 x² + y² = 2c，即半径为 √(2c) 的圆。对山丘，令 r² = x² + y²，从 2 · e^(−r²/2) = c 解出 r：**r = √(2 · ln(2 / c))**。对马鞍面是 x² − y² = 2c。当 c = 0 时即 y² = x²，也就是 y = x 或 y = −x。

**为什么密就是陡。** 相邻两条线之间，高度的变化总是同一个量 Δz。如果两条线的水平距离 d 很小，这个高度差就在很短的路程内完成：平均坡度 Δz / d 很大。

**为什么最陡的路与等高线垂直。** 把光滑曲面上一点附近放得很大，它看起来几乎是一个倾斜的平面，等高线看起来像平行直线。从这一点走一小段距离 s，方向与这些线上指向上坡的垂线成角 φ。这时横跨等高线的前进量只有 s · cos φ。因此升高量是 m · s · cos φ，其中 m 是该处最大的坡度。φ = 0° 时它最大，也就是**垂直**于等高线。φ = 90° 时它为零：你在沿着等高线走。（这适用于曲面在该处不水平的情况。）

**为什么不同高度的线不相交。** c₁ 和 c₂ 两条线的交点必须既满足 f(x, y) = c₁，又满足 f(x, y) = c₂。而函数在每一处只有一个值。

**生活中的比喻。** 想象一个水面分级上升的池塘。每升一级，岸线就标出了高度相同的所有点，每条岸线就是一条等高线。岸坡平缓时，每升一级岸线向陆地推进很远；岸坡陡时只推进一点点。`,
    en: `**Working out the shape.** You get a contour line by setting f(x, y) = c and rearranging. For the bowl this gives x² + y² = 2c, a circle with radius √(2c). For the hill you solve 2 · e^(−r²/2) = c for r, with r² = x² + y²: **r = √(2 · ln(2 / c))**. For the saddle it is x² − y² = 2c. For c = 0 this means y² = x², so y = x or y = −x.

**Why dense means steep.** Between two neighbouring lines the height always changes by the same amount Δz. If the lines are only a short horizontal distance d apart, this height difference is covered over a short way: the average slope Δz / d is large.

**Why the steepest way is perpendicular to the contour line.** Zoom in very close on a point of a smooth surface: it looks almost like a tilted plane, and the contour lines look like parallel straight lines. From this point you walk a small distance s that makes the angle φ with the uphill perpendicular to the lines. Across the lines you advance only by s · cos φ. So the gain in height is m · s · cos φ, where m is the greatest slope at this place. It is largest for φ = 0°, that is **perpendicular** to the contour line. For φ = 90° it is zero: you are walking along the contour line. (This holds where the surface is not horizontal.)

**Why different heights do not cross.** A point shared by the lines for c₁ and c₂ would have to satisfy f(x, y) = c₁ and at the same time f(x, y) = c₂. But a function has only one value at each place.

**An everyday comparison.** Think of a pond whose water level rises step by step. At each step the shoreline marks all points of equal height. Every shoreline is a contour line. On a flat shore it moves far inland with each step, on a steep shore only a little.`
  },
  formula: {
    intro: {
      de: 'Die erste Gleichung legt die Höhenlinie fest, die zweite schätzt aus der Karte die Steigung.',
      zh: '第一个式子确定等高线，第二个式子从地图上估计坡度。',
      en: 'The first equation defines the contour line, the second estimates the slope from the map.'
    },
    eq: 'f(x, y) = c    m ≈ Δz / d',
    read: {
      de: 'f von x und y gleich c. Die Steigung ist ungefähr Höhenunterschied durch waagerechten Abstand.',
      zh: 'x、y 的函数 f 等于 c。坡度约等于高度差除以水平距离。',
      en: 'f of x and y equals c. The slope is about height difference divided by horizontal distance.'
    },
    symbols: [
      ['c', { de: 'feste Höhe der Linie', zh: '等高线的固定高度', en: 'fixed height of the line' }],
      ['Δz', { de: 'Höhenunterschied benachbarter Linien', zh: '相邻两条线的高度差', en: 'height difference of neighbouring lines' }],
      ['d', { de: 'waagerechter Abstand der Linien, senkrecht zu ihnen gemessen', zh: '两线的水平距离，沿垂直于线的方向量', en: 'horizontal distance of the lines, measured perpendicular to them' }],
      ['m', { de: 'mittlere Steigung auf diesem Stück', zh: '这一段的平均坡度', en: 'average slope on this stretch' }]
    ],
    example: {
      de: `Beim Hügel haben die Linien zu 1,25 und 1 die Radien 0,97 und 1,18. Also d ≈ 0,21 und **m ≈ 0,25 / 0,21 ≈ 1,2**.

Innen, vom Gipfel bis zur Linie 1,75 (Radius 0,52), ist m ≈ 0,25 / 0,52 ≈ 0,48. Außen, zwischen den Linien zu 0,5 und 0,25 (Radien 1,67 und 2,04), ist m ≈ 0,25 / 0,37 ≈ 0,7. Am steilsten ist es also im mittleren Bereich.`,
      zh: `山丘上高度 1.25 和 1 的两条线半径是 0.97 和 1.18。所以 d ≈ 0.21，**m ≈ 0.25 / 0.21 ≈ 1.2**。

内侧，从山顶到高度 1.75 的线（半径 0.52），m ≈ 0.25 / 0.52 ≈ 0.48。外侧，高度 0.5 和 0.25 的两条线之间（半径 1.67 和 2.04），m ≈ 0.25 / 0.37 ≈ 0.7。可见中间区域最陡。`,
      en: `On the hill the lines for 1.25 and 1 have the radii 0.97 and 1.18. So d ≈ 0.21 and **m ≈ 0.25 / 0.21 ≈ 1.2**.

Inside, from the summit to the line 1.75 (radius 0.52), m ≈ 0.25 / 0.52 ≈ 0.48. Outside, between the lines for 0.5 and 0.25 (radii 1.67 and 2.04), m ≈ 0.25 / 0.37 ≈ 0.7. So it is steepest in the middle region.`
    },
    deeper: {
      de: 'Exakt: Vom Gipfel nach außen gilt g(r) = 2 · e^(−r²/2). Die Steigung nach unten ist −g′(r) = 2r · e^(−r²/2). Ihre Ableitung 2 · (1 − r²) · e^(−r²/2) ist bei r = 1 null und wechselt von plus nach minus. Die größte Steigung liegt also genau bei r = 1 und beträgt 2 / √e ≈ 1,21.',
      zh: '精确计算：从山顶向外有 g(r) = 2 · e^(−r²/2)。向下的坡度是 −g′(r) = 2r · e^(−r²/2)。它的导数 2 · (1 − r²) · e^(−r²/2) 在 r = 1 处为零，并由正变负。所以最大坡度恰好在 r = 1 处，等于 2 / √e ≈ 1.21。',
      en: 'Exactly: from the summit outwards g(r) = 2 · e^(−r²/2). The downhill slope is −g′(r) = 2r · e^(−r²/2). Its derivative 2 · (1 − r²) · e^(−r²/2) is zero at r = 1 and changes from plus to minus. So the greatest slope is exactly at r = 1 and equals 2 / √e ≈ 1.21.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wo die Linien dicht liegen, ist es besonders hoch.“', zh: '“线密的地方地势特别高。”', en: '"Where the lines are dense, it is especially high."' },
      fix: {
        de: 'Die Dichte zeigt die Steigung, nicht die Höhe. Beim Hügel liegen die Linien nahe dem Abstand 1 am dichtesten, der Gipfel ist höher, aber flach.',
        zh: '线的疏密表示坡度，不表示高度。山丘上距离约 1 处线最密，山顶虽然更高，却很平。',
        en: 'Density shows the slope, not the height. On the hill the lines are densest near distance 1; the summit is higher but flat.'
      }
    },
    {
      claim: { de: '„Kreisförmige Höhenlinien bedeuten immer einen Gipfel.“', zh: '“圆形等高线一定表示山顶。”', en: '"Circular contour lines always mean a summit."' },
      fix: {
        de: 'Auch die Schüssel hat Kreise, in ihrer Mitte liegt aber ein Minimum. Erst die Höhenzahlen zeigen, ob es nach innen bergauf oder bergab geht.',
        zh: '碗形曲面的等高线也是圆，但中心是最低点。要看高度数值，才知道向里是上坡还是下坡。',
        en: 'The bowl has circles too, but its centre is a minimum. Only the height values show whether it goes up or down towards the inside.'
      }
    },
    {
      claim: { de: '„Höhenlinien können sich niemals kreuzen.“', zh: '“等高线绝对不会交叉。”', en: '"Contour lines can never cross."' },
      fix: {
        de: 'Linien zu **verschiedenen** Höhen schneiden sich nie. Eine Höhenlinie derselben Höhe kann sich aber kreuzen: Beim [[sattelpunkt|Sattelpunkt]] tun das y = x und y = −x in der Höhe 0.',
        zh: '**不同**高度的线永远不相交。但同一高度的等高线可以交叉：在[[sattelpunkt]]处，高度 0 的 y = x 和 y = −x 就是这样。',
        en: 'Lines for **different** heights never cross. A contour line of one height can cross itself, though: at the [[sattelpunkt|saddle point]] y = x and y = −x do so at height 0.'
      }
    },
    {
      claim: { de: '„Die violetten Linien auf dem Boden liegen auf der Höhe 0.“', zh: '“底面上的紫色线，高度是 0。”', en: '"The violet lines on the floor are at height 0."' },
      fix: {
        de: 'Sie sind nur die senkrechte Projektion nach unten, also eine Karte. Jede Linie steht für ihre eigene Höhe c auf der Fläche.',
        zh: '它们只是竖直向下的投影，也就是一张地图。每条线代表的是它在曲面上自己的高度 c。',
        en: 'They are only the projection straight down, that is, a map. Each line stands for its own height c on the surface.'
      }
    }
  ],
  life: {
    de: `**Wanderkarten** zeigen Höhenlinien in festen Schritten, zum Beispiel alle 20 m. Enge Linien warnen vor einem steilen Anstieg. **Seekarten** verbinden Punkte gleicher Wassertiefe. Auf **Wetterkarten** verbinden [[isobare|Isobaren]] Orte mit gleichem Luftdruck; liegen sie dicht, ändert sich der Druck auf kurzer Strecke stark, und es ist meist windig.

Die Höhenlinien zeigen, wo eine Fläche steil ist. Wie man die Steigung an einem Punkt genau berechnet, lernst du in der nächsten Lektion: **Partielle Ableitungen und Tangentialebene**.`,
    zh: `**登山地图**按固定间隔画等高线，例如每 20 m 一条。线挤在一起就提示前面是陡坡。**海图**把水深相同的点连起来。**天气图**上的[[isobare]]连接气压相同的地点；等压线密，说明气压在短距离内变化很大，通常风也大。

等高线告诉你曲面哪里陡。怎样精确计算某一点的坡度，你将在下一课学到：**偏导数与切平面**。`,
    en: `**Hiking maps** show contour lines in fixed steps, for example every 20 m. Lines close together warn of a steep climb. **Nautical charts** join points of equal water depth. On **weather maps** [[isobare|isobars]] join places with equal air pressure; if they are close together, the pressure changes a lot over a short distance, and it is usually windy.

Contour lines show where a surface is steep. How to calculate the slope at a point exactly you will learn in the next lesson: **Partial derivatives and the tangent plane**.`
  },
  quiz: [
    {
      q: { de: 'f(x, y) = 2x. Welchen waagerechten Abstand haben die Höhenlinien zu c = 1 und c = 2?', zh: 'f(x, y) = 2x。c = 1 和 c = 2 的两条等高线，水平距离是多少？', en: 'f(x, y) = 2x. What is the horizontal distance between the contour lines for c = 1 and c = 2?' },
      options: [
        { de: '0,5', zh: '0.5', en: '0.5' },
        { de: '1', zh: '1', en: '1' },
        { de: '2', zh: '2', en: '2' }
      ],
      answer: 0,
      explain: { de: '2x = c ergibt x = c / 2: die Geraden x = 0,5 und x = 1. Ihr Abstand ist 0,5, und Δz / d = 1 / 0,5 = 2 ist die Steigung der Ebene.', zh: '2x = c 得 x = c / 2：直线 x = 0.5 和 x = 1。距离是 0.5，而 Δz / d = 1 / 0.5 = 2 正是这个平面的坡度。', en: '2x = c gives x = c / 2: the lines x = 0.5 and x = 1. Their distance is 0.5, and Δz / d = 1 / 0.5 = 2 is the slope of the plane.' }
    },
    {
      q: { de: 'Auf einer Karte liegen zwei Höhenlinien mit 100 m Höhenunterschied waagerecht (senkrecht zu den Linien gemessen) 400 m auseinander. Wie groß ist die mittlere Steigung dazwischen?', zh: '地图上高度差 100 m 的两条等高线，水平距离（沿垂直于线的方向量）为 400 m。两线之间的平均坡度是多少？', en: 'On a map two contour lines with a height difference of 100 m are 400 m apart horizontally (measured perpendicular to the lines). What is the average slope between them?' },
      options: [
        { de: '25 %', zh: '25 %', en: '25 %' },
        { de: '4 %', zh: '4 %', en: '4 %' },
        { de: '40 %', zh: '40 %', en: '40 %' }
      ],
      answer: 0,
      explain: { de: 'm ≈ Δz / d = 100 m / 400 m = 0,25 = 25 %.', zh: 'm ≈ Δz / d = 100 m / 400 m = 0.25 = 25 %。', en: 'm ≈ Δz / d = 100 m / 400 m = 0.25 = 25 %.' }
    },
    {
      q: { de: 'Du stehst beim Hügel über dem Punkt (1 | 0). In welche waagerechte Richtung beginnt der Weg, auf dem du die Höhe hältst?', zh: '你站在山丘上点 (1 | 0) 的正上方。保持高度不变的路，起步时的水平方向是什么？', en: 'You stand on the hill above the point (1 | 0). In which horizontal direction does the path that keeps your height start?' },
      options: [
        { de: 'parallel zur y-Achse', zh: '平行于 y 轴', en: 'parallel to the y-axis' },
        { de: 'parallel zur x-Achse', zh: '平行于 x 轴', en: 'parallel to the x-axis' },
        { de: 'schräg unter 45° zu beiden Achsen', zh: '与两轴都成 45° 斜向', en: 'diagonally at 45° to both axes' }
      ],
      answer: 0,
      explain: { de: 'Die Höhenlinie ist ein Kreis um den Ursprung. Im Punkt (1 | 0) verläuft seine Tangente parallel zur y-Achse. Entlang der x-Achse ginge es geradewegs bergauf oder bergab.', zh: '等高线是以原点为圆心的圆。在点 (1 | 0) 处它的切线平行于 y 轴。沿 x 轴走则是直接上坡或下坡。', en: 'The contour line is a circle around the origin. At (1 | 0) its tangent is parallel to the y-axis. Along the x-axis you would go straight up or down.' }
    }
  ],
  ledger: [
    { v: 0.25, calc: () => 0.25, note: 'contour step / lowest level' },
    { v: 1.75, calc: () => 7 * 0.25, note: 'highest hill level' },
    { v: 1.76, calc: () => 2 * Math.exp(-0.125), note: 'z at x0 = 0.5' },
    { v: 1.21, calc: () => 2 * Math.exp(-0.5), note: 'z at x0 = 1, also max slope 2/sqrt(e)' },
    { v: 0.65, calc: () => 2 * Math.exp(-1.125), note: 'z at x0 = 1.5' },
    { v: 0.27, calc: () => 2 * Math.exp(-2), note: 'z at x0 = 2' },
    { v: 0.24, calc: () => 2 - 2 * Math.exp(-0.125), note: 'drop 0 to 0.5' },
    { v: 0.55, calc: () => 2 * Math.exp(-0.125) - 2 * Math.exp(-0.5), note: 'drop 0.5 to 1' },
    { v: 2.5, calc: () => 5 * 0.5, note: 'bowl levels drawn beyond 2' },
    { v: 3.5, calc: () => 7 * 0.5, note: 'highest bowl level' },
    { v: 1.41, calc: () => Math.sqrt(2), note: 'bowl radius c=1' },
    { v: 1.73, calc: () => Math.sqrt(3), note: 'bowl radius c=1.5' },
    { v: 0.97, calc: () => Math.sqrt(2 * Math.log(2 / 1.25)), note: 'hill radius c=1.25' },
    { v: 1.18, calc: () => Math.sqrt(2 * Math.log(2)), note: 'hill radius c=1' },
    { v: 0.21, calc: () => Math.sqrt(2 * Math.log(2)) - Math.sqrt(2 * Math.log(1.6)), note: 'd between c=1.25 and 1' },
    { v: 1.2, calc: () => 0.25 / (Math.sqrt(2 * Math.log(2)) - Math.sqrt(2 * Math.log(1.6))), note: 'mean slope' },
    { v: 0.52, calc: () => Math.sqrt(2 * Math.log(2 / 1.75)), note: 'hill radius c=1.75' },
    { v: 0.48, calc: () => 0.25 / Math.sqrt(2 * Math.log(2 / 1.75)), note: 'inner mean slope' },
    { v: 1.67, calc: () => Math.sqrt(2 * Math.log(4)), note: 'hill radius c=0.5' },
    { v: 2.04, calc: () => Math.sqrt(2 * Math.log(8)), note: 'hill radius c=0.25' },
    { v: 0.37, calc: () => Math.sqrt(2 * Math.log(8)) - Math.sqrt(2 * Math.log(4)), note: 'd outer' },
    { v: 0.7, calc: () => 0.25 / (Math.sqrt(2 * Math.log(8)) - Math.sqrt(2 * Math.log(4))), approx: true, note: 'outer mean slope' },
    { v: 0.5, calc: () => 1 / 2, note: 'quiz 1: x = c/2' },
    { v: 100, calc: () => 100, note: 'quiz 2 given' },
    { v: 400, calc: () => 400, note: 'quiz 2 given' },
    { v: 25, calc: () => 100 / 400 * 100, note: 'quiz 2 percent' }
  ]
});
