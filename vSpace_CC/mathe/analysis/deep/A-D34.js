/* A-D34 · Wissen: Die Fläche zwischen zwei Kurven */
Lab.deep({
  id: 'A-D34',
  lead: {
    de: 'Wie groß ist ein Stück Land, das oben von einem Bach und unten von einer geraden Straße begrenzt wird? Man integriert den Abstand der beiden Ränder: oben minus unten.',
    zh: '一块地，上边是一条小溪，下边是一条笔直的路，它有多大？对两条边界之间的距离积分就行：上减下。',
    en: 'How large is a piece of land bounded by a stream at the top and a straight road at the bottom? You integrate the distance between the two edges: upper minus lower.'
  },
  seen: {
    de: 'Zwischen der Parabel f(x) = 4x − x² und der Geraden g(x) = x lag eine grüne Platte. Mit **rechte Grenze b** hast du sie wachsen lassen:\n\n<table><tr><th>b</th><th>Integral von f − g</th><th>Fläche</th></tr><tr><td>1</td><td>1,17</td><td>1,17</td></tr><tr><td>2</td><td>3,33</td><td>3,33</td></tr><tr><td>3</td><td>4,50</td><td>4,50</td></tr><tr><td>3,5</td><td>4,08</td><td>4,92</td></tr><tr><td>4</td><td>2,67</td><td>6,33</td></tr></table>\n\nBis zum Schnittpunkt bei x = 3 sind beide Zahlen gleich. Danach liegt die Gerade oben, das neue Stück ist rot, und die Zahlen trennen sich: Das Integral wird kleiner, die Fläche größer.\n\nMit **beide Graphen verschieben** hast du das Ganze nach unten und oben bewegt. Die Platte änderte ihre Lage, aber nicht ihre Größe, auch dann nicht, als die x-Achse mitten hindurchging.',
    zh: '抛物线 f(x) = 4x − x² 和直线 g(x) = x 之间有一块绿色的板。你用**右端点 b** 让它长大：\n\n<table><tr><th>b</th><th>f − g 的积分</th><th>面积</th></tr><tr><td>1</td><td>1.17</td><td>1.17</td></tr><tr><td>2</td><td>3.33</td><td>3.33</td></tr><tr><td>3</td><td>4.50</td><td>4.50</td></tr><tr><td>3.5</td><td>4.08</td><td>4.92</td></tr><tr><td>4</td><td>2.67</td><td>6.33</td></tr></table>\n\n到交点 x = 3 为止，两个数相等。之后直线在上面，新的部分是红色的，两个数就分开了：积分变小，面积变大。\n\n用**两个图像一起平移**，你把整个图形上下移动。板的位置变了，大小却没变，即使 x 轴正好从中间穿过也一样。',
    en: 'Between the parabola f(x) = 4x − x² and the straight line g(x) = x lay a green plate. With **Right boundary b** you let it grow:\n\n<table><tr><th>b</th><th>integral of f − g</th><th>area</th></tr><tr><td>1</td><td>1.17</td><td>1.17</td></tr><tr><td>2</td><td>3.33</td><td>3.33</td></tr><tr><td>3</td><td>4.50</td><td>4.50</td></tr><tr><td>3.5</td><td>4.08</td><td>4.92</td></tr><tr><td>4</td><td>2.67</td><td>6.33</td></tr></table>\n\nUp to the intersection at x = 3 both numbers are equal. After that the straight line is on top, the new piece is red, and the numbers part: the integral gets smaller, the area larger.\n\nWith **Shift both graphs** you moved everything down and up. The plate changed its position but not its size, not even when the x-axis ran right through the middle.'
  },
  why: {
    de: '**Warum oben minus unten?** Stell dir vor, du legst die Fläche mit schmalen senkrechten Brettern aus. Jedes Brett reicht vom unteren Graphen bis zum oberen. Seine Länge ist der Abstand der beiden: f(x) − g(x). Mal Breite, alles addiert, immer schmalere Bretter, und schon hast du das [[integral]] der Differenz.\n\n**Warum ist die x-Achse egal?** Liegt der untere Graph unter der Achse, ist g(x) negativ. „Minus negativ“ macht den Abstand richtig größer. Beispiel: oben 2, unten −1, Abstand 2 − (−1) = 3. Die Rechnung stimmt also von selbst. Man muss nicht wie bei einer einzelnen Kurve an den Nullstellen unterbrechen, sondern nur an den Schnittstellen.\n\n**Was passiert an einer Schnittstelle?** Dort tauschen oben und unten die Rollen. Rechnet man einfach weiter mit f − g, bekommen die Bretter negative Längen und werden abgezogen. Bei b = 4 steht deshalb 4,5 − 1,83 = 2,67 da. Das ist eine sinnvolle Zahl, aber keine Fläche. Sie sagt, um wie viel mehr Fläche mit f oben als mit g oben da ist.\n\n**Ein Vergleich:** Zwei Radler fahren gleichzeitig los, f und g sind ihre Geschwindigkeiten. Solange f größer ist, wächst der Vorsprung des ersten. Sind beide gleich schnell, ist der Vorsprung am größten. Danach holt der zweite auf. Das Integral von f − g ist der Vorsprung am Ende, hier 2,67. Es ist nicht die Summe aller Änderungen.\n\n**So gehst du vor:** Skizze machen. Schnittstellen berechnen. Für jeden Abschnitt mit einem Testwert prüfen, wer oben liegt. Differenz bilden und vereinfachen, erst dann integrieren. Kommt für einen Abschnitt eine negative Zahl heraus, hast du nur oben und unten vertauscht. Der Betrag stimmt.\n\nZum Schluss lohnt ein Blick auf die Skizze: Kästchen zählen und vergleichen. So fallen grobe Rechenfehler sofort auf.\n\n**Und bei drei Graphen?** Begrenzen mehrere Kurven ein Gebiet, teilt man es an jeder Ecke mit einem senkrechten Schnitt. In jedem Streifenpaket gibt es dann wieder genau einen oberen und einen unteren Rand, und die Regel passt wie vorher. Schwierige Flächen werden so zu mehreren einfachen.',
    zh: '**为什么是上减下？** 想象用很窄的竖直木板铺满这块区域。每块木板从下面的图像伸到上面的图像，长度就是两者的距离：f(x) − g(x)。乘以宽度，全部加起来，木板越来越窄，就得到差的[[integral]]。\n\n**为什么 x 轴无关紧要？** 如果下面的图像在轴的下方，g(x) 就是负的。“减去负数”正好使距离变大。例如上面是 2，下面是 −1，距离是 2 − (−1) = 3。计算自动就对了。不必像单条曲线那样在零点处分段，只需在交点处分段。\n\n**在交点处发生了什么？** 上和下交换了角色。如果继续用 f − g 计算，木板的长度就成了负的，要减掉。所以 b = 4 时得到 4.5 − 1.83 = 2.67。这个数有意义，但不是面积。它说明 f 在上的面积比 g 在上的面积多多少。\n\n**打个比方：** 两个人同时骑车出发，f 和 g 是他们的速度。只要 f 更大，第一个人的领先距离就在增加。两人一样快时，领先距离最大。之后第二个人开始追赶。f − g 的积分就是最后的领先距离，这里是 2.67，而不是所有变化量的总和。\n\n**步骤：** 画草图。求交点。在每一段取一个值，检验谁在上面。作差并化简，然后再积分。如果某一段得到负数，只是上下弄反了，绝对值是对的。\n\n最后值得再看一眼草图：数一数方格，比较一下。这样很快就能发现大的计算错误。\n\n**如果有三条图像呢？** 当几条曲线围成一个区域时，在每个角上竖直切一刀，把它分开。这样每一段里又恰好有一条上边界和一条下边界，方法照旧适用。复杂的面积就变成了几个简单的面积。',
    en: '**Why upper minus lower?** Imagine covering the area with narrow vertical boards. Each board reaches from the lower graph to the upper one. Its length is the distance between the two: f(x) − g(x). Times width, all added up, narrower and narrower boards, and you have the [[integral]] of the difference.\n\n**Why does the x-axis not matter?** If the lower graph lies below the axis, g(x) is negative. "Minus a negative" correctly makes the distance larger. Example: 2 at the top, −1 at the bottom, distance 2 − (−1) = 3. So the calculation is right by itself. You do not have to stop at the zeros, as with a single curve, but only at the intersections.\n\n**What happens at an intersection?** Upper and lower swap roles there. If you simply go on with f − g, the boards get negative lengths and are subtracted. That is why at b = 4 you get 4.5 − 1.83 = 2.67. This number makes sense, but it is not an area. It says how much more area there is with f on top than with g on top.\n\n**A comparison:** two cyclists set off at the same time, f and g are their speeds. As long as f is larger, the lead of the first one grows. When both are equally fast, the lead is greatest. After that the second one catches up. The integral of f − g is the lead at the end, here 2.67. It is not the sum of all changes.\n\n**How to proceed:** make a sketch. Work out the intersections. For each section check with a test value which graph is on top. Form the difference and simplify it, and only then integrate. If a section gives a negative number, you have only swapped upper and lower. The absolute value is right.\n\nAt the end it is worth looking at the sketch: count squares and compare. Large calculation errors show up at once.\n\n**And with three graphs?** If several curves bound a region, you divide it at every corner with a vertical cut. In each section there is then exactly one upper and one lower edge again, and the rule fits as before. Difficult areas become several easy ones.'
  },
  formula: {
    intro: {
      de: 'Liegt f auf dem ganzen Abschnitt von a bis b nicht unter g, dann ist die Fläche zwischen den Graphen:',
      zh: '如果在 a 到 b 的整个区间上 f 不低于 g，那么两图像之间的面积是：',
      en: 'If f is not below g anywhere on the section from a to b, the area between the graphs is:'
    },
    eq: 'A = ∫ₐᵇ (f(x) − g(x)) dx',
    read: { de: 'A ist das Integral von oben minus unten, von a bis b.', zh: 'A 等于“上减下”从 a 到 b 的积分。', en: 'A is the integral of upper minus lower, from a to b.' },
    symbols: [
      ['f, g', { de: 'oberer und unterer Graph', zh: '上面和下面的图像', en: 'upper and lower graph' }],
      ['a, b', { de: 'Grenzen, oft zwei benachbarte Schnittstellen', zh: '上下限，常常是相邻的两个交点', en: 'limits, often two neighbouring intersections' }],
      ['A', { de: 'Flächeninhalt, nie negativ', zh: '面积，永远不为负', en: 'area, never negative' }]
    ],
    example: {
      de: 'Fläche zwischen f(x) = 4x − x² und g(x) = x von 0 bis 4:\n\n1. Schnittstellen: 4x − x² = x, also 3x − x² = 0. Lösungen x = 0 und x = 3.\n\n2. Stammfunktion von 3x − x²: D(x) = 3x²/2 − x³/3.\n\n3. Erstes Stück: D(3) − D(0) = 13,5 − 9 = 4,5.\n\n4. Zweites Stück: D(4) − D(3) = 24 − 21,33 − 4,5 = −1,83. Der Betrag ist 1,83.\n\n5. Zusammen: 4,5 + 1,83 = **6,33**.',
      zh: '求 f(x) = 4x − x² 和 g(x) = x 之间从 0 到 4 的面积：\n\n1. 交点：4x − x² = x，即 3x − x² = 0，解得 x = 0 和 x = 3。\n\n2. 3x − x² 的原函数：D(x) = 3x²/2 − x³/3。\n\n3. 第一段：D(3) − D(0) = 13.5 − 9 = 4.5。\n\n4. 第二段：D(4) − D(3) = 24 − 21.33 − 4.5 = −1.83，绝对值是 1.83。\n\n5. 合计：4.5 + 1.83 = **6.33**。',
      en: 'Area between f(x) = 4x − x² and g(x) = x from 0 to 4:\n\n1. Intersections: 4x − x² = x, so 3x − x² = 0. Solutions x = 0 and x = 3.\n\n2. Antiderivative of 3x − x²: D(x) = 3x²/2 − x³/3.\n\n3. First piece: D(3) − D(0) = 13.5 − 9 = 4.5.\n\n4. Second piece: D(4) − D(3) = 24 − 21.33 − 4.5 = −1.83. The absolute value is 1.83.\n\n5. Together: 4.5 + 1.83 = **6.33**.'
    },
    deeper: {
      de: 'Manchmal ist es bequemer, waagerechte Streifen zu nehmen. Liegt eine Fläche zwischen x = y² und x = 4, dann reicht jedes waagerechte Brett von der Parabel bis zur Geraden x = 4 und ist 4 − y² lang. Man integriert dann über y von −2 bis 2 und erhält 32/3. Mit senkrechten Streifen bräuchte man zwei Wurzelfunktionen. Welche Richtung einfacher ist, zeigt die Skizze.\n\nIm Raum geht dieselbe Idee weiter: Zwischen zwei Flächen integriert man „obere Fläche minus untere Fläche“ und erhält ein Volumen.',
      zh: '有时取水平的窄条更方便。如果一块区域在 x = y² 和 x = 4 之间，那么每块水平木板从抛物线伸到直线 x = 4，长 4 − y²。对 y 从 −2 到 2 积分，得到 32/3。如果用竖直的窄条，就要用两个根号函数。哪个方向更简单，看草图就知道。\n\n在空间里，同样的想法继续有效：两个曲面之间，对“上曲面减下曲面”积分，就得到体积。',
      en: 'Sometimes it is more convenient to take horizontal strips. If an area lies between x = y² and x = 4, then each horizontal board reaches from the parabola to the straight line x = 4 and is 4 − y² long. You then integrate over y from −2 to 2 and get 32/3. With vertical strips you would need two root functions. The sketch shows which direction is easier.\n\nIn space the same idea goes on: between two surfaces you integrate "upper surface minus lower surface" and get a volume.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Man integriert von Anfang bis Ende durch und nimmt den Betrag.“',
        zh: '“从头到尾积分，再取绝对值。”',
        en: '"You integrate from start to end and take the absolute value."'
      },
      fix: {
        de: 'Dann haben sich Teile schon gegenseitig aufgehoben. Bei b = 4 käme 2,67 statt 6,33 heraus. Den Betrag nimmt man für jeden Abschnitt einzeln.',
        zh: '那样各部分已经互相抵消了。b = 4 时会得到 2.67，而不是 6.33。绝对值要对每一段分别取。',
        en: 'Then parts have already cancelled each other. At b = 4 you would get 2.67 instead of 6.33. The absolute value is taken for each section separately.'
      }
    },
    {
      claim: { de: '„Unter der x-Achse muss man Vorzeichen umdrehen.“', zh: '“在 x 轴下面要改变符号。”', en: '"Below the x-axis you have to change signs."' },
      fix: {
        de: 'Nicht bei der Fläche zwischen zwei Graphen. f − g ist der Abstand, egal wo die Achse verläuft.',
        zh: '求两图像之间的面积时不用。f − g 就是距离，不管轴在哪里。',
        en: 'Not for the area between two graphs. f − g is the distance, wherever the axis runs.'
      }
    },
    {
      claim: { de: '„Die Grenzen sind die Nullstellen von f und g.“', zh: '“上下限是 f 和 g 的零点。”', en: '"The limits are the zeros of f and g."' },
      fix: {
        de: 'Die eingeschlossene Fläche beginnt und endet dort, wo sich die Graphen treffen: f(x) = g(x).',
        zh: '围成的面积从两图像相交处开始，到相交处结束：f(x) = g(x)。',
        en: 'The enclosed area begins and ends where the graphs meet: f(x) = g(x).'
      }
    },
    {
      claim: {
        de: '„Für g(x) = x² + 1 ist f − g = 4x − x² − x² + 1.“',
        zh: '“若 g(x) = x² + 1，则 f − g = 4x − x² − x² + 1。”',
        en: '"For g(x) = x² + 1, f − g = 4x − x² − x² + 1."'
      },
      fix: {
        de: 'Hier fehlt die Klammer. Man zieht das ganze g ab: 4x − x² − (x² + 1) = 4x − 2x² − 1. Das Minus gilt auch für die 1.',
        zh: '漏了括号。要减去整个 g：4x − x² − (x² + 1) = 4x − 2x² − 1。减号对 1 也起作用。',
        en: 'The brackets are missing. You subtract the whole of g: 4x − x² − (x² + 1) = 4x − 2x² − 1. The minus applies to the 1 as well.'
      }
    }
  ],
  life: {
    de: 'In der Wirtschaft misst man mit solchen Flächen Ungleichheit. Man zeichnet, welchen Anteil am Einkommen die ärmsten 10 %, 20 %, 30 % der Menschen haben. Je weiter diese Kurve unter der Geraden für „alle haben gleich viel“ durchhängt, desto ungleicher ist verteilt. Die Fläche dazwischen, geteilt durch die Fläche unter der Geraden, heißt Gini-Koeffizient.\n\nAuch das Profil einer Flugzeugtragfläche ist eine Fläche zwischen zwei Kurven, der Oberseite und der Unterseite. Daraus berechnet man, wie viel Treibstoff hineinpasst.\n\nArchitekten brauchen die Rechnung für ein Fenster mit rundem Bogen über einer schrägen Kante, Landwirte für ein Feld zwischen Fluss und Weg. Wo keine Formel bekannt ist, misst man den Abstand der Ränder alle paar Meter und addiert die Streifen.\n\nIn der nächsten Lektion, **Mittelwert: Sand glatt streichen**, verwandelst du eine krumme Fläche in ein Rechteck.',
    zh: '经济学用这样的面积衡量不平等。画出最穷的 10 %、20 %、30 % 的人占总收入的多少。这条曲线比“人人一样多”的直线下垂得越厉害，分配就越不平等。两者之间的面积除以直线下的面积，叫作基尼系数。\n\n飞机机翼的剖面也是两条曲线之间的面积：上表面和下表面。由此可以算出机翼里能装多少燃油。\n\n建筑师用它计算上边是圆弧、下边是斜边的窗户，农民用它计算河与路之间的田地。如果没有公式，就每隔几米量一次两条边界的距离，再把窄条加起来。\n\n下一课**平均值：把沙子抹平**中，你会把一块弯曲的面积变成长方形。',
    en: 'In economics such areas are used to measure inequality. You draw what share of the income the poorest 10 %, 20 %, 30 % of people have. The further this curve sags below the straight line for "everyone has the same", the more unequal the distribution is. The area in between, divided by the area under the straight line, is called the Gini coefficient.\n\nThe profile of an aircraft wing is also an area between two curves, the upper and the lower surface. From it you can work out how much fuel fits inside.\n\nArchitects need the calculation for a window with a round arch above a slanting edge, farmers for a field between a river and a path. Where no formula is known, you measure the distance between the edges every few metres and add up the strips.\n\nIn the next lesson, **Mean value: levelling sand**, you turn a curved area into a rectangle.'
  },
  quiz: [
    {
      q: {
        de: 'Auf einem Abschnitt ist f(x) = 5 und g(x) = −2. Wie groß ist die Fläche zwischen den Graphen auf einer Breite von 3?',
        zh: '在某一段上 f(x) = 5，g(x) = −2。宽为 3 时，两图像之间的面积是多少？',
        en: 'On a section f(x) = 5 and g(x) = −2. How large is the area between the graphs over a width of 3?'
      },
      options: [{ de: '21', zh: '21', en: '21' }, { de: '9', zh: '9', en: '9' }, { de: '15', zh: '15', en: '15' }],
      answer: 0,
      explain: { de: 'Abstand 5 − (−2) = 7, mal 3 ergibt 21.', zh: '距离是 5 − (−2) = 7，乘以 3 得 21。', en: 'Distance 5 − (−2) = 7, times 3 gives 21.' }
    },
    {
      q: {
        de: 'Zwischen f und g liegen zwei Stücke. Auf dem ersten ist das Integral von f − g gleich 6, auf dem zweiten −4. Wie groß ist die gesamte Fläche?',
        zh: 'f 和 g 之间有两块区域。第一块上 f − g 的积分是 6，第二块上是 −4。总面积是多少？',
        en: 'Between f and g there are two pieces. On the first the integral of f − g is 6, on the second −4. How large is the total area?'
      },
      options: [{ de: '10', zh: '10', en: '10' }, { de: '2', zh: '2', en: '2' }, { de: '24', zh: '24', en: '24' }],
      answer: 0,
      explain: {
        de: 'Beträge addieren: 6 + 4 = 10. Die 2 wäre das Integral über beide Stücke.',
        zh: '绝对值相加：6 + 4 = 10。2 是整个区间上的积分。',
        en: 'Add the absolute values: 6 + 4 = 10. The 2 would be the integral over both pieces.'
      }
    },
    {
      q: { de: 'Wo schließen f(x) = x² und g(x) = 2x eine Fläche ein?', zh: 'f(x) = x² 和 g(x) = 2x 在哪一段围成一块面积？', en: 'Where do f(x) = x² and g(x) = 2x enclose an area?' },
      options: [
        { de: 'zwischen x = 0 und x = 2', zh: '在 x = 0 和 x = 2 之间', en: 'between x = 0 and x = 2' },
        { de: 'zwischen x = 0 und x = 4', zh: '在 x = 0 和 x = 4 之间', en: 'between x = 0 and x = 4' },
        { de: 'zwischen x = −2 und x = 2', zh: '在 x = −2 和 x = 2 之间', en: 'between x = −2 and x = 2' }
      ],
      answer: 0,
      explain: {
        de: 'x² = 2x gibt x · (x − 2) = 0, also x = 0 und x = 2.',
        zh: '由 x² = 2x 得 x · (x − 2) = 0，所以 x = 0 和 x = 2。',
        en: 'x² = 2x gives x · (x − 2) = 0, so x = 0 and x = 2.'
      }
    }
  ],
  ledger: [
    { v: 1.17, calc: () => 1.5 - 1 / 3, note: 'b=1' },
    { v: 3.33, calc: () => 6 - 8 / 3, note: 'b=2' },
    { v: 4.5, calc: () => 13.5 - 9, note: 'b=3' },
    { v: 4.08, calc: () => 1.5 * 12.25 - 42.875 / 3, note: 'b=3.5' },
    { v: 4.92, calc: () => 9 - (1.5 * 12.25 - 42.875 / 3), note: 'area 3.5' },
    { v: 2.67, calc: () => 24 - 64 / 3, note: 'b=4' },
    { v: 6.33, calc: () => 9 - (24 - 64 / 3), note: 'area 4' },
    { v: 1.83, calc: () => 4.5 - (24 - 64 / 3), note: 'red' },
    { v: -1.83, calc: () => (24 - 64 / 3) - 4.5, note: 'red' },
    { v: 13.5, calc: () => 13.5, note: '' },
    { v: 21.33, calc: () => 64 / 3, note: '' },
    { v: 24, calc: () => 24, note: '' },
    { v: 21, calc: () => 7 * 3, note: 'quiz' },
    { v: 32, calc: () => 3 * (16 - 16 / 3), note: '32/3' },
    { v: 3.5, calc: () => 3.5, note: 'b' },
    { v: 10, calc: () => 10, note: 'quiz' },
    { v: 20, calc: () => 20, note: '' },
    { v: 30, calc: () => 30, note: '' },
    { v: 15, calc: () => 15, note: '' }
  ]
});
