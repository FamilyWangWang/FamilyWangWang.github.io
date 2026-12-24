/* A-D05 · Wissen: Flächen im Raum / 空间曲面 / Surfaces in space */
Lab.deep({
  id: 'A-D05',
  lead: {
    de: 'Eine [[funktion_2var]] z = f(x, y) macht aus zwei Zahlen x und y genau eine Zahl z. Trägt man z als Höhe über dem Punkt (x | y) auf, entsteht als Graph eine **Fläche im Raum**. Verstehen kann man sie, indem man sie zerschneidet: Hält man eine Variable fest, bleibt eine Kurve übrig, die du schon kennst.',
    zh: '[[funktion_2var]] z = f(x, y) 把两个数 x 和 y 变成唯一一个数 z。把 z 作为点 (x | y) 上方的高度画出来，得到的图像就是一个**空间曲面**。理解它的办法是把它切开：固定一个变量，剩下的就是一条你早已认识的曲线。',
    en: 'A [[funktion_2var]] z = f(x, y) turns two numbers x and y into exactly one number z. Plot z as a height above the point (x | y), and the graph is a **surface in space**. You can understand it by cutting it: hold one variable fixed and you are left with a curve you already know.'
  },
  seen: {
    de: `Zuerst hast du die Schüssel z = (x² + y²) / 2 gesehen, zusammen mit dem Punkt P über (1 | 0,5). Seine Höhe ist genau (1 + 0,25) / 2 = 0,625; die Anzeige rundet auf zwei Nachkommastellen und zeigt 0,63. Die Skizze daneben ist eine Karte: derselbe Bereich von −2 bis 2 in x und y, von oben betrachtet, mit den Höhen als Farben.

Dann hast du mit dem Regler **y₀** den Punkt P bis über (1 | 2) geschoben. Dort ist er auf die Höhe 2,5 gestiegen.

Bei der Frage nach dem Schnitt mit der Ebene y = 0 lautet die Antwort: eine nach oben geöffnete Parabel. Danach hast du die **Schnitte x = x₀ und y = y₀** eingeschaltet. Eine rote und eine blaue Ebene sind erschienen, dazu auf der Fläche die beiden Schnittkurven durch P. Die dunklen Strecken in P sind Tangenten an diese Kurven. Auf der Karte siehst du die Schnitte als rote und blaue Gerade.

Bei der Funktion z = (x² − y²) / 2 war die rote Kurve nach oben geöffnet, die blaue nach unten: eine Sattelfläche.

Zum Schluss kam der Hügel z = 2 · e^(−(x² + y²)/2). Über dem Ursprung ist er 2 hoch, über (2 | 2) zeigt die Anzeige nur noch 0,04.

<table><tr><th>Fläche</th><th>(x | y)</th><th>z in der Anzeige</th></tr><tr><td>Schüssel</td><td>(1 | 0,5)</td><td>0,63</td></tr><tr><td>Schüssel</td><td>(1 | 2)</td><td>2,5</td></tr><tr><td>Sattel</td><td>(1 | 0)</td><td>0,5</td></tr><tr><td>Hügel</td><td>(0 | 0)</td><td>2</td></tr><tr><td>Hügel</td><td>(2 | 2)</td><td>0,04</td></tr></table>`,
    zh: `首先你看到的是碗形曲面 z = (x² + y²) / 2，以及 (1 | 0.5) 上方的点 P。它的高度精确值是 (1 + 0.25) / 2 = 0.625；读数保留两位小数，显示 0.63。旁边的示意图是一张地图：同一块区域（x、y 从 −2 到 2）从上方看，用颜色表示高度。

然后你用滑块 **y₀** 把点 P 移到 (1 | 2) 的上方，它升到了高度 2.5。

用平面 y = 0 去截会得到什么？答案是：开口向上的抛物线。接着你打开了**截面 x = x₀ 和 y = y₀**。出现了一个红色平面和一个蓝色平面，曲面上还有过 P 的两条截线。P 处两段深色的线段是这两条曲线的切线。在地图上，两个截面显示为红、蓝两条直线。

在函数 z = (x² − y²) / 2 中，红色曲线开口向上，蓝色曲线开口向下：这是马鞍面。

最后是小山 z = 2 · e^(−(x² + y²)/2)。原点上方高 2，在 (2 | 2) 上方读数只剩 0.04。

<table><tr><th>曲面</th><th>(x | y)</th><th>读数中的 z</th></tr><tr><td>碗形</td><td>(1 | 0.5)</td><td>0.63</td></tr><tr><td>碗形</td><td>(1 | 2)</td><td>2.5</td></tr><tr><td>马鞍</td><td>(1 | 0)</td><td>0.5</td></tr><tr><td>小山</td><td>(0 | 0)</td><td>2</td></tr><tr><td>小山</td><td>(2 | 2)</td><td>0.04</td></tr></table>`,
    en: `First you saw the bowl z = (x² + y²) / 2, with the point P above (1 | 0.5). Its height is exactly (1 + 0.25) / 2 = 0.625; the readout rounds to two decimal places and shows 0.63. The sketch beside it is a map: the same region from −2 to 2 in x and y, seen from above, with the heights as colours.

Then you used the slider **y₀** to move P above (1 | 2). There it rose to the height 2.5.

What does the cut with the plane y = 0 look like? An upward-opening parabola. Next you switched on the **cuts x = x₀ and y = y₀**. A red and a blue plane appeared, and on the surface the two cut curves through P. The dark segments at P are tangents to these curves. On the map the cuts appear as a red and a blue straight line.

For the function z = (x² − y²) / 2 the red curve opened upwards and the blue one downwards: a saddle surface.

Last came the hill z = 2 · e^(−(x² + y²)/2). Above the origin it is 2 high; above (2 | 2) the readout shows only 0.04.

<table><tr><th>Surface</th><th>(x | y)</th><th>z in the readout</th></tr><tr><td>bowl</td><td>(1 | 0.5)</td><td>0.63</td></tr><tr><td>bowl</td><td>(1 | 2)</td><td>2.5</td></tr><tr><td>saddle</td><td>(1 | 0)</td><td>0.5</td></tr><tr><td>hill</td><td>(0 | 0)</td><td>2</td></tr><tr><td>hill</td><td>(2 | 2)</td><td>0.04</td></tr></table>`
  },
  why: {
    de: `**Warum eine Fläche?** Bei einer Funktion mit einer Variablen läuft x auf einer Geraden, und die Punkte (x | f(x)) bilden eine Kurve. Jetzt darf sich die Eingabe in zwei unabhängige Richtungen bewegen, nämlich in der ganzen Ebene. Entsprechend bilden die Punkte (x | y | f(x, y)) ein zweidimensionales Gebilde, hier eine zusammenhängende Fläche. Weil zu jedem (x | y) nur **ein** z gehört, trifft jede senkrechte Gerade die Fläche höchstens einmal. Eine vollständige Kugeloberfläche ist deshalb kein solcher Graph.

**Warum sind die Schnitte der Schüssel Parabeln?** In der Ebene y = y₀ hat jeder Punkt dieselbe y-Koordinate. Setzt man sie ein, ist y₀²/2 eine feste Zahl, und es bleibt z = x²/2 + y₀²/2. Das ist die bekannte Parabel x²/2, um y₀²/2 nach oben verschoben. Für x = x₀ gilt dasselbe mit vertauschten Rollen.

**Warum steigt die Schüssel in jede Richtung gleich?** Nach Pythagoras ist r² = x² + y² das Quadrat des Abstands vom Ursprung. Also ist z = r²/2: Nur der Abstand zählt, die Richtung nicht. Alle Punkte mit gleichem r liegen gleich hoch.

**Warum entsteht ein Sattel?** Bei z = (x² − y²) / 2 geht y² mit Minuszeichen ein. Für festes y₀ bleibt x²/2 − y₀²/2, eine nach oben geöffnete Parabel. Für festes x₀ bleibt x₀²/2 − y²/2, nach unten geöffnet. Am Ursprung ist z = 0. Beliebig nahe daneben gibt es höhere Punkte (auf der x-Achse) und tiefere (auf der y-Achse). Der Ursprung ist also weder Hochpunkt noch Tiefpunkt, sondern ein [[sattelpunkt]]. Stell dir einen Gebirgspass vor: Entlang der Straße stehst du am höchsten Punkt, quer dazu steigen die Berge an.

**Warum wird der Hügel nie null?** Er ist z = 2 · e^(−r²/2). Eine [[exponentialfunktion]] liefert nur positive Werte, also ist z > 0 für alle (x | y). Weil r² ≥ 0 ist, ist der Exponent −r²/2 höchstens null und nur für r = 0 gleich null. Da e^u mit u wächst, liegt dort der höchste Punkt. Mit wachsendem Abstand nähert sich z sehr schnell der Null.`,
    zh: `**为什么是一个曲面？** 一元函数的 x 在一条直线上移动，点 (x | f(x)) 组成一条曲线。现在自变量可以在两个独立的方向上移动，也就是在整个平面上移动。相应地，点 (x | y | f(x, y)) 组成一个二维的图形，这里就是一张连续的曲面。因为每个 (x | y) 只对应**一个** z，所以任何竖直直线与曲面最多相交一次。因此完整的球面不是这样的图像。

**为什么碗的截线是抛物线？** 在平面 y = y₀ 中，每个点的 y 坐标都相同。代入以后，y₀²/2 是一个固定的数，剩下 z = x²/2 + y₀²/2。这就是熟悉的抛物线 x²/2 向上平移了 y₀²/2。对于 x = x₀，只是两个变量的角色互换。

**为什么碗在各个方向上升得一样？** 根据勾股定理，r² = x² + y² 是到原点距离的平方。所以 z = r²/2：只与距离有关，与方向无关。r 相同的点高度也相同。

**为什么会出现马鞍？** 在 z = (x² − y²) / 2 中，y² 带着负号。固定 y₀，剩下 x²/2 − y₀²/2，是开口向上的抛物线；固定 x₀，剩下 x₀²/2 − y²/2，开口向下。原点处 z = 0。在任意近的地方既有更高的点（x 轴上），也有更低的点（y 轴上）。所以原点既不是最高点也不是最低点，而是[[sattelpunkt]]。想象一个山口：沿着公路看，你站在最高处；垂直于公路的方向，两边的山向上升起。

**为什么小山永远不为零？** 它是 z = 2 · e^(−r²/2)。[[exponentialfunktion]]只取正值，所以对所有 (x | y) 都有 z > 0。因为 r² ≥ 0，指数 −r²/2 最大为零，且只在 r = 0 时等于零。又因为 e^u 随 u 增大而增大，所以最高点就在那里。距离增大时，z 很快趋近于零。`,
    en: `**Why a surface?** For a function of one variable, x moves along a line and the points (x | f(x)) form a curve. Now the input may move in two independent directions, across the whole plane. Accordingly the points (x | y | f(x, y)) form a two-dimensional object, here a continuous surface. Since each (x | y) has only **one** z, every vertical line meets the surface at most once. A complete sphere is therefore not such a graph.

**Why are the cuts of the bowl parabolas?** In the plane y = y₀ every point has the same y-coordinate. Substituting it, y₀²/2 is a fixed number, leaving z = x²/2 + y₀²/2. That is the familiar parabola x²/2 shifted up by y₀²/2. For x = x₀ the roles are simply swapped.

**Why does the bowl rise equally in every direction?** By Pythagoras, r² = x² + y² is the square of the distance from the origin. So z = r²/2: only the distance matters, not the direction. All points with the same r lie equally high.

**Why a saddle?** In z = (x² − y²) / 2 the term y² enters with a minus sign. For fixed y₀ we are left with x²/2 − y₀²/2, a parabola opening upwards. For fixed x₀ we are left with x₀²/2 − y²/2, opening downwards. At the origin z = 0. Arbitrarily close by there are higher points (on the x-axis) and lower ones (on the y-axis). So the origin is neither a maximum nor a minimum but a [[sattelpunkt]]. Think of a mountain pass: along the road you stand at the highest point, while across it the mountains rise.

**Why does the hill never reach zero?** It is z = 2 · e^(−r²/2). An [[exponentialfunktion]] gives only positive values, so z > 0 for all (x | y). Since r² ≥ 0, the exponent −r²/2 is at most zero, and zero only for r = 0. As e^u grows with u, that is where the highest point lies. As the distance grows, z falls towards zero very quickly.`
  },
  formula: {
    intro: {
      de: 'Ein Schnitt entsteht, indem du eine Variable durch eine feste Zahl ersetzt. Für die Schüssel sieht das so aus:',
      zh: '作截面就是把一个变量换成固定的数。对碗形曲面是这样的：',
      en: 'A cut arises by replacing one variable with a fixed number. For the bowl it looks like this:'
    },
    eq: 'z = (x² + y²) / 2    z = x²/2 + y₀²/2    z = x₀²/2 + y²/2',
    read: {
      de: '„z gleich x Quadrat plus y Quadrat, durch zwei“; danach der Schnitt y = y₀ und der Schnitt x = x₀.',
      zh: '“z 等于 x 平方加 y 平方，再除以二”；后面两式分别是截面 y = y₀ 和截面 x = x₀。',
      en: '"z equals x squared plus y squared, over two"; then the cut y = y₀ and the cut x = x₀.'
    },
    symbols: [
      ['x, y', { de: 'die beiden unabhängigen Variablen (Lage in der Grundebene)', zh: '两个自变量（底面上的位置）', en: 'the two independent variables (position in the ground plane)' }],
      ['z', { de: 'Funktionswert, die Höhe der Fläche', zh: '函数值，曲面的高度', en: 'function value, the height of the surface' }],
      ['x₀, y₀', { de: 'fest gewählte Werte, die die Schnittebene festlegen', zh: '固定选取的值，它们确定截面', en: 'fixed chosen values that determine the cutting plane' }]
    ],
    example: {
      de: 'Für y₀ = 2 lautet die rote Schnittkurve z = x²/2 + 2. Bei x = 1 ist z = 0,5 + 2 = 2,5. Das ist genau die Höhe von P über (1 | 2). Die blaue Kurve für x₀ = 1 ist z = 0,5 + y²/2 und liefert bei y = 2 denselben Wert.',
      zh: '当 y₀ = 2 时，红色截线是 z = x²/2 + 2。在 x = 1 处 z = 0.5 + 2 = 2.5，正是 P 在 (1 | 2) 上方的高度。x₀ = 1 时的蓝色曲线是 z = 0.5 + y²/2，在 y = 2 处得到同样的值。',
      en: 'For y₀ = 2 the red cut curve is z = x²/2 + 2. At x = 1, z = 0.5 + 2 = 2.5. That is exactly the height of P above (1 | 2). The blue curve for x₀ = 1 is z = 0.5 + y²/2 and gives the same value at y = 2.'
    },
    deeper: {
      de: 'Der Sattel lässt sich auch anders lesen: x² − y² = (x − y) · (x + y). Also ist z = 0 genau auf den beiden Geraden y = x und y = −x. Diese Geraden liegen vollständig in der Fläche, obwohl sie gekrümmt ist. Sie trennen die Gebiete, in denen z positiv ist, von denen, in denen z negativ ist.',
      zh: '马鞍面还可以换一种读法：x² − y² = (x − y) · (x + y)。所以 z = 0 恰好出现在直线 y = x 和 y = −x 上。虽然曲面是弯的，这两条直线却完全落在曲面上。它们把 z 为正的区域和 z 为负的区域分开。',
      en: 'The saddle can also be read differently: x² − y² = (x − y) · (x + y). So z = 0 exactly on the two lines y = x and y = −x. These lines lie completely within the surface, although it is curved. They separate the regions where z is positive from those where z is negative.'
    }
  },
  mistakes: [
    {
      claim: { de: '„f(x, y) sind zwei Funktionen, eine in x und eine in y.“', zh: '“f(x, y) 是两个函数，一个关于 x，一个关于 y。”', en: '"f(x, y) is two functions, one in x and one in y."' },
      fix: { de: 'Es ist **eine** Funktion mit zwei Eingaben und einer Ausgabe. Erst wenn du eine Variable festhältst, entsteht eine Funktion mit nur einer Variablen, und zu jedem festen Wert gehört eine eigene Schnittkurve.', zh: '它是**一个**函数，有两个输入、一个输出。只有固定其中一个变量后，才得到一元函数，而且每个固定值都对应自己的一条截线。', en: 'It is **one** function with two inputs and one output. Only when you hold a variable fixed do you get a function of one variable, and each fixed value has its own cut curve.' }
    },
    {
      claim: { de: '„Geht eine Fläche in x-Richtung von einem Punkt aus nach oben, ist dort ein Tiefpunkt.“', zh: '“只要曲面从某点出发沿 x 方向向上，那里就是最低点。”', en: '"If a surface goes up from a point in the x-direction, that point is a minimum."' },
      fix: { de: 'Eine Richtung genügt nicht. Beim Sattel steigt z vom Ursprung aus in x-Richtung, in y-Richtung fällt z. Für einen Tiefpunkt müssen **alle** Punkte in der Nähe mindestens so hoch liegen.', zh: '只看一个方向是不够的。马鞍面从原点出发沿 x 方向 z 增大，沿 y 方向 z 减小。最低点要求附近**所有**点都不低于它。', en: 'One direction is not enough. On the saddle, z rises from the origin in the x-direction but falls in the y-direction. A minimum requires **all** nearby points to be at least as high.' }
    },
    {
      claim: { de: '„Weit weg vom Ursprung ist der Hügel genau null.“', zh: '“离原点很远时，小山的高度正好是零。”', en: '"Far from the origin the hill is exactly zero."' },
      fix: { de: 'Die Potenz e^u ist für jede Zahl u positiv. Über (2 | 2) ist z = 2 · e^(−4) ≈ 0,04, klein, aber nicht null. Auch viel weiter außen bleibt der Wert positiv.', zh: '对任何数 u，e^u 都是正的。在 (2 | 2) 上方 z = 2 · e^(−4) ≈ 0.04，很小但不是零。再往外走，数值仍然是正的。', en: 'The power e^u is positive for every number u. Above (2 | 2), z = 2 · e^(−4) ≈ 0.04: small, but not zero. Much further out the value is still positive.' }
    },
    {
      claim: { de: '„Die gleiche Farbe bedeutet auf allen Flächen die gleiche Höhe.“', zh: '“在所有曲面上，相同的颜色表示相同的高度。”', en: '"The same colour means the same height on all surfaces."' },
      fix: { de: 'Die Farbskala wird für jede Funktion neu auf ihren Höhenbereich verteilt. Vergleiche zwischen verschiedenen Flächen deshalb die Zahlen, nicht die Farben.', zh: '每个函数的颜色标尺都按它自己的高度范围重新分配。所以比较不同的曲面时要看数值，不要看颜色。', en: 'The colour scale is spread anew over the height range of each function. When comparing different surfaces, compare the numbers, not the colours.' }
    }
  ],
  life: {
    de: `Jede Landschaft ohne Überhänge und senkrechte Wände kann man als Funktion lesen: Zu jeder Stelle (x | y) der Karte gehört eine Geländehöhe z. Ein Höhenprofil entlang eines geraden Wegs ist der Schnitt dieser Fläche mit einer senkrechten Ebene, also eine solche Schnittkurve.

Auch die Temperatur auf einer Herdplatte zu einem festen Zeitpunkt ist eine Funktion zweier Ortskoordinaten. Hier ist z keine Länge, sondern eine Temperatur; die Fläche ist dann nur eine Darstellung. In der Wirtschaft kann man den Gewinn in Abhängigkeit von zwei Größen, etwa Preis und Menge, genauso behandeln, soweit man dafür ein Modell hat.

Eine Fläche zu zeichnen ist aufwendig, deshalb nutzen Karten eine flache Darstellung: Linien verbinden Punkte gleicher Höhe. Darum geht es in der nächsten Lektion, **Höhenlinien**.`,
    zh: `任何没有外挑岩壁和竖直峭壁的地形都可以看作一个函数：地图上每个位置 (x | y) 对应一个地面高度 z。沿一条笔直道路画出的高程剖面图，就是用一个竖直平面去截这个曲面，得到的正是这样一条截线。

灶台面板在某一时刻的温度，也是两个位置坐标的函数。这里 z 不是长度而是温度，曲面只是一种表示方式。在经济学中，只要有相应的模型，利润随两个量（例如价格和数量）的变化也可以这样处理。

画曲面比较费事，所以地图采用平面表示法：用线连接高度相同的点。这就是下一课**等高线**的内容。`,
    en: `Any landscape without overhangs or vertical walls can be read as a function: each location (x | y) on the map has one ground height z. An elevation profile along a straight path is the cut of this surface with a vertical plane, so it is exactly such a cut curve.

The temperature across a hotplate at a fixed moment is also a function of two position coordinates. Here z is not a length but a temperature, so the surface is only a representation. In economics, profit depending on two quantities, such as price and amount sold, can be treated the same way, provided you have a model for it.

Drawing a surface takes effort, so maps use a flat representation: lines join points of equal height. That is the topic of the next lesson, **Contour lines**.`
  },
  quiz: [
    {
      q: { de: 'Gegeben ist f(x, y) = x² − 2y. Wie groß ist f(3, 4)?', zh: '已知 f(x, y) = x² − 2y。f(3, 4) 等于多少？', en: 'Given f(x, y) = x² − 2y. What is f(3, 4)?' },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '10', zh: '10', en: '10' }, { de: '−2', zh: '−2', en: '−2' }],
      answer: 0,
      explain: { de: 'x = 3 und y = 4 einsetzen: 9 − 8 = 1. Die Reihenfolge der Eingaben zählt.', zh: '代入 x = 3、y = 4：9 − 8 = 1。两个输入的顺序不能调换。', en: 'Substitute x = 3 and y = 4: 9 − 8 = 1. The order of the inputs matters.' }
    },
    {
      q: { de: 'Die Schüssel z = (x² + y²) / 2 wird mit der Ebene y = 2 geschnitten. Wie hoch liegt der tiefste Punkt der Schnittkurve?', zh: '用平面 y = 2 截碗形曲面 z = (x² + y²) / 2。截线最低点有多高？', en: 'The bowl z = (x² + y²) / 2 is cut by the plane y = 2. How high is the lowest point of the cut curve?' },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '0', zh: '0', en: '0' }, { de: '4', zh: '4', en: '4' }],
      answer: 0,
      explain: { de: 'z = x²/2 + 2 ist für x = 0 am kleinsten, also 2.', zh: 'z = x²/2 + 2 在 x = 0 时最小，即 2。', en: 'z = x²/2 + 2 is smallest for x = 0, giving 2.' }
    },
    {
      q: { de: 'Welche Aussage über den Hügel z = 2 · e^(−(x² + y²)/2) ist richtig?', zh: '关于小山 z = 2 · e^(−(x² + y²)/2)，哪个说法正确？', en: 'Which statement about the hill z = 2 · e^(−(x² + y²)/2) is correct?' },
      options: [
        { de: 'Punkte mit gleichem Abstand zum Ursprung liegen gleich hoch.', zh: '到原点距离相同的点高度相同。', en: 'Points at the same distance from the origin lie equally high.' },
        { de: 'Er wird mit wachsendem Abstand immer höher.', zh: '离原点越远，它越高。', en: 'It gets higher as the distance grows.' },
        { de: 'Er erreicht in großem Abstand negative Werte.', zh: '在很远处它会取负值。', en: 'It takes negative values far away.' }
      ],
      answer: 0,
      explain: { de: 'z hängt nur von x² + y² ab, also nur vom Abstand. Mit wachsendem Abstand fällt z, bleibt aber positiv.', zh: 'z 只依赖于 x² + y²，也就是只依赖于距离。距离增大时 z 减小，但始终为正。', en: 'z depends only on x² + y², so only on the distance. As the distance grows, z falls but stays positive.' }
    }
  ],
  ledger: [
    { v: 0.25, calc: () => 0.5 ** 2, note: 'y² at y = 0.5' },
    { v: 0.625, calc: () => (1 + 0.25) / 2, note: 'bowl at (1 | 0.5)' },
    { v: 0.63, calc: () => Math.round(0.625 * 100) / 100, note: 'readout, two decimals' },
    { v: 2.5, calc: () => (1 + 4) / 2, note: 'bowl at (1 | 2)' },
    { v: 0.5, calc: () => (1 - 0) / 2, note: 'saddle at (1 | 0)' },
    { v: 2, calc: () => 2 * Math.exp(0), note: 'hill at the origin' },
    { v: 0.04, calc: () => Math.round(2 * Math.exp(-4) * 100) / 100, note: 'hill at (2 | 2)' }
  ]
});
