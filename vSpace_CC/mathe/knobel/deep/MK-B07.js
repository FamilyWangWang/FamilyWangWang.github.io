/* MK-B07 · Wissen: Eulers Idee: nur die Ecken zählen */
Lab.deep({
  id: 'MK-B07',
  lead: {
    de: 'Ob ein Spaziergang über alle Brücken möglich ist, entscheidet nicht der Plan der Stadt, sondern eine einzige Zahl: wie viele Orte eine ungerade Zahl von Brücken haben.',
    zh: '能不能一次走遍所有的桥，不取决于城市的地图，只取决于一个数：有几个地点连着奇数座桥。',
    en: 'Whether a walk over all bridges is possible is not decided by the map of the town but by one single number: how many places have an odd number of bridges.'
  },
  seen: {
    de: '<table><tr><th>Figur</th><th>Linien an den Ecken</th><th>ungerade Ecken</th><th>in einem Zug?</th></tr><tr><td>Haus</td><td>3, 3, 4, 4, 2</td><td>2</td><td>ja, von A oder B aus</td></tr><tr><td>Königsberg, 7 Brücken</td><td>5, 3, 3, 3</td><td>4</td><td>nein</td></tr><tr><td>mit achter Brücke</td><td>5, 4, 4, 3</td><td>2</td><td>ja, von I oder O aus</td></tr></table>',
    zh: '<table><tr><th>图形</th><th>各点的线数</th><th>奇数点</th><th>能一笔画？</th></tr><tr><td>小房子</td><td>3、3、4、4、2</td><td>2</td><td>能，从 A 或 B 出发</td></tr><tr><td>哥尼斯堡 7 座桥</td><td>5、3、3、3</td><td>4</td><td>不能</td></tr><tr><td>加第八座桥</td><td>5、4、4、3</td><td>2</td><td>能，从 I 或 O 出发</td></tr></table>',
    en: '<table><tr><th>figure</th><th>lines at the corners</th><th>odd corners</th><th>in one stroke?</th></tr><tr><td>house</td><td>3, 3, 4, 4, 2</td><td>2</td><td>yes, from A or B</td></tr><tr><td>Königsberg, 7 bridges</td><td>5, 3, 3, 3</td><td>4</td><td>no</td></tr><tr><td>with an eighth bridge</td><td>5, 4, 4, 3</td><td>2</td><td>yes, from I or O</td></tr></table>'
  },
  why: {
    de: '**Warum darf man die Stadt so stark vereinfachen?** Für die Frage ist egal, wie groß die Insel ist oder wie lang die Brücken sind. Wichtig ist nur, was womit verbunden ist. Aus jedem Stück Land wird ein Punkt, aus jeder Brücke eine Linie. So ein Bild heißt **Graph**.\n\n**Warum zählt gerade oder ungerade?** Jeder Besuch unterwegs kostet zwei Linien: eine zum Ankommen, eine zum Weggehen. An einem Punkt, der weder Anfang noch Ende ist, werden die Linien also paarweise verbraucht. Sollen alle benutzt werden, muss ihre Anzahl gerade sein.\n\n**Was ist mit Anfang und Ende?** Am Anfang geht man einmal nur weg, am Ende kommt man einmal nur an. Dort bleibt jeweils eine einzelne Linie, die Anzahl ist ungerade. Sind Anfang und Ende derselbe Punkt, ergänzen sich die beiden, und alles ist gerade.\n\n**Warum gibt es nie genau eine ungerade Ecke?** Addiere die Linienzahlen aller Ecken. Jede Linie wird dabei zweimal gezählt, an jedem Ende einmal. Die Summe ist also gerade. Bei Königsberg sind es 5 + 3 + 3 + 3 = 14, das Doppelte von 7. Eine gerade Summe kann nicht genau einen ungeraden Summanden enthalten. Darum treten ungerade Ecken immer paarweise auf.\n\n**Warum reicht die Bedingung auch aus?** Nimm an, alle Ecken sind gerade und die Figur hängt zusammen. Gehe irgendwo los und laufe, bis es nicht mehr weitergeht. Das kann nur am Start passieren, denn an jeder anderen Ecke bleibt nach dem Ankommen noch ein Ausgang. Du hast also einen Rundweg. Fehlen noch Linien, gibt es auf dem Rundweg eine Ecke, von der unbenutzte ausgehen. Dort hängst du einen weiteren Rundweg ein. Das wiederholst du, bis alles benutzt ist.\n\n**Und bei zwei ungeraden Ecken?** Verbinde sie in Gedanken durch eine zusätzliche Linie. Dann sind alle Ecken gerade, und es gibt einen Rundweg. Lässt man die gedachte Linie wieder weg, bleibt ein Weg von der einen ungeraden Ecke zur anderen.\n\n**Musterlösung für Königsberg.** „Angenommen, es gibt einen solchen Spaziergang. Jedes Landstück, das weder Start noch Ziel ist, wird gleich oft betreten und verlassen, hat also eine gerade Zahl von Brücken. Höchstens zwei Landstücke dürfen daher eine ungerade Zahl haben. Es sind aber vier. Widerspruch.“',
    zh: '**为什么可以把城市简化成这样？** 对这个问题来说，岛有多大、桥有多长都无所谓，重要的只是什么和什么相连。每块陆地变成一个点，每座桥变成一条线。这样的图叫作**图（Graph）**。\n\n**为什么要看奇偶？** 途中每到访一次，就用掉两条线：一条进来，一条出去。所以既非起点也非终点的点，线是成对用掉的。要全部用完，线数必须是偶数。\n\n**起点和终点呢？** 在起点有一次只出不进，在终点有一次只进不出，各剩下单独一条线，所以线数是奇数。如果起点和终点是同一点，这两条正好配对，全都是偶数。\n\n**为什么绝不会恰好有一个奇数点？** 把所有点的线数相加。每条线都被数了两次，两端各一次，所以总和是偶数。哥尼斯堡是 5 + 3 + 3 + 3 = 14，正是 7 的两倍。偶数的总和里不可能恰好有一个奇数。所以奇数点总是成对出现。\n\n**为什么这个条件也足够？** 假设所有点都是偶数，而且图是连通的。随便从哪里出发，一直走到走不动。这只可能发生在起点，因为到达别的点时，总还有一条出路。于是得到一条环路。如果还有没走过的线，环路上必有一点连着它们，就在那里接上另一条环路。这样重复，直到全部走完。\n\n**有两个奇数点时呢？** 想象在它们之间加一条线，所有点就都是偶数，存在环路。再把想象的线去掉，剩下的就是从一个奇数点到另一个的路线。\n\n**哥尼斯堡的标准解答。** “假设有这样的散步路线。任何既非起点也非终点的陆地，进出次数相同，因此连着偶数座桥。所以最多只有两块陆地可以连着奇数座桥。但这里有四块。矛盾。”',
    en: '**Why may you simplify the town so much?** For the question it does not matter how large the island is or how long the bridges are. All that matters is what is connected with what. Every piece of land becomes a point, every bridge a line. Such a picture is called a **graph**.\n\n**Why does even or odd matter?** Every visit on the way costs two lines: one to arrive, one to leave. So at a point that is neither the beginning nor the end, the lines are used up in pairs. If all are to be used, their number must be even.\n\n**What about the beginning and the end?** At the beginning you once only leave, at the end you once only arrive. There a single line remains each time, the number is odd. If beginning and end are the same point, the two complete each other, and everything is even.\n\n**Why is there never exactly one odd corner?** Add up the numbers of lines at all corners. Every line is counted twice, once at each end. So the sum is even. For Königsberg it is 5 + 3 + 3 + 3 = 14, twice 7. An even sum cannot contain exactly one odd term. So odd corners always occur in pairs.\n\n**Why is the condition also sufficient?** Assume that all corners are even and the figure is connected. Start somewhere and walk until you cannot go on. That can only happen at the start, because at every other corner there is still an exit after arriving. So you have a round trip. If lines are still missing, there is a corner on the round trip from which unused ones go out. There you hang in another round trip. You repeat this until everything is used.\n\n**And with two odd corners?** Connect them in your mind by an additional line. Then all corners are even, and there is a round trip. If you leave out the imagined line again, a walk from one odd corner to the other remains.\n\n**Model solution for Königsberg.** “Assume that there is such a walk. Every piece of land that is neither start nor finish is entered and left equally often, so it has an even number of bridges. So at most two pieces of land may have an odd number. But there are four. Contradiction.”'
  },
  formula: {
    intro: { de: 'In jedem Graphen gilt:', zh: '任何图中都有：', en: 'In every graph:' },
    eq: { de: 'Summe aller Linienzahlen = 2 · Anzahl der Linien', zh: '所有点的线数之和 = 2 × 线的条数', en: 'sum of all line counts = 2 · number of lines' },
    read: { de: 'Jede Linie hat zwei Enden.', zh: '每条线有两端。', en: 'Every line has two ends.' },
    symbols: [
      [
        { de: 'Linienzahl', zh: '线数', en: 'line count' },
        { de: 'wie viele Linien an einer Ecke enden (der „Grad“)', zh: '有几条线在这一点结束（称为“度”）', en: 'how many lines end at a corner (the “degree”)' }
      ]
    ],
    example: { de: 'Haus: 3 + 3 + 4 + 4 + 2 = 16 = 2 · 8 Linien.', zh: '小房子：3 + 3 + 4 + 4 + 2 = 16 = 2 × 8 条线。', en: 'House: 3 + 3 + 4 + 4 + 2 = 16 = 2 · 8 lines.' },
    deeper: {
      de: 'Ganz anders ist die Frage, ob ein Rundweg jede **Ecke** genau einmal besuchen kann. Dafür kennt man keine ähnlich einfache Regel. Bei großen Graphen ist das bis heute eine schwere Aufgabe, auch für Computer.',
      zh: '完全不同的问题是：能否有一条环路，使每个**顶点**正好经过一次？对此没有同样简单的规则。对大型的图，这至今仍是难题，计算机也一样。',
      en: 'Quite different is the question whether a round trip can visit every **corner** exactly once. No similarly simple rule is known for that. For large graphs it is still a hard problem today, even for computers.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man muss alle Wege ausprobieren.“', zh: '“必须试遍所有路线。”', en: '“You have to try all the walks.”' },
      fix: {
        de: 'Zähle die ungeraden Ecken. Das dauert eine Minute und gilt für alle Wege zugleich.',
        zh: '数一数奇数点就行。一分钟就够，而且对所有路线同时有效。',
        en: 'Count the odd corners. That takes a minute and holds for all walks at once.'
      }
    },
    {
      claim: { de: '„Jede gerade Ecke eignet sich als Start.“', zh: '“任何偶数点都能当起点。”', en: '“Every even corner is suitable as a start.”' },
      fix: {
        de: 'Nur wenn alle Ecken gerade sind. Gibt es zwei ungerade, muss man an einer davon beginnen.',
        zh: '只有当所有点都是偶数时才行。如果有两个奇数点，就必须从其中之一出发。',
        en: 'Only if all corners are even. If there are two odd ones, you have to begin at one of them.'
      }
    },
    {
      claim: { de: '„Ein Kreuzungspunkt zweier Linien ist immer eine Ecke.“', zh: '“两条线的交点总是一个顶点。”', en: '“A crossing point of two lines is always a corner.”' },
      fix: {
        de: 'Nur wenn man dort abbiegen darf. Im Haus laufen die Diagonalen einfach übereinander.',
        zh: '只有在那里可以转弯才算。小房子里的两条对角线只是交叉而过。',
        en: 'Only if you may turn off there. In the house the diagonals simply run across each other.'
      }
    }
  ],
  life: {
    de: '**Müllabfuhr und Winterdienst:** Ein Fahrzeug soll jede Straße einmal abfahren. Gibt es viele ungerade Kreuzungen, muss es einige Straßen doppelt fahren. Man plant, welche.\n\n**Linie 8 zeichnen:** Auch Ziffern und Buchstaben sind Figuren. Ein E hat vier ungerade Ecken, ein O gar keine.\n\n**Zum Ausprobieren:** Zeichne einen Plan deiner Nachbarschaft und zähle an jeder Kreuzung die Straßen. Kannst du jede genau einmal entlanggehen?\n\n**Aufgabe zum Weiterdenken:** 9 Freunde wandern zusammen. Einer von ihnen behauptet: „Jeder von uns hat genau 3 anderen ein Foto gezeigt, und immer gegenseitig.“ Warum kann das nicht stimmen? (Tipp: Freunde sind Ecken, gegenseitiges Zeigen ist eine Linie.)',
    zh: '**垃圾车和扫雪车：** 一辆车要把每条街走一遍。如果奇数路口很多，就得有些街走两遍，要规划走哪几条。\n\n**画数字 8：** 数字和字母也是图形。E 有四个奇数点，O 一个也没有。\n\n**动手试试：** 画一张你家附近的地图，数一数每个路口连着几条街。你能把每条街正好走一次吗？\n\n**思考题：** 9 个朋友一起远足，有人说：“我们每个人都正好和另外 3 个人互相看了照片。”为什么这不可能？（提示：朋友是点，互相看照片是线。）',
    en: '**Refuse collection and snow ploughs:** a vehicle is to drive along every street once. If there are many odd crossings, it has to drive some streets twice. You plan which ones.\n\n**Drawing the figure 8:** digits and letters are figures too. An E has four odd corners, an O none at all.\n\n**Try it out:** draw a plan of your neighbourhood and count the streets at each crossing. Can you walk along each exactly once?\n\n**A problem to think about:** 9 friends go on a hike together. One of them claims: “Each of us showed a photo to exactly 3 others, and always mutually.” Why can this not be true? (Hint: friends are corners, showing each other photos is a line.)'
  },
  quiz: [
    {
      q: {
        de: 'Ein Graph hat die Linienzahlen 2, 2, 3, 3, 4 und hängt zusammen. Wie viele Linien hat er?',
        zh: '一个连通的图，各点线数是 2、2、3、3、4。它有几条线？',
        en: 'A connected graph has the line counts 2, 2, 3, 3, 4. How many lines does it have?'
      },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '14', zh: '14', en: '14' }, { de: '5', zh: '5', en: '5' }],
      answer: 0,
      explain: { de: 'Die Summe ist 14, und jede Linie wurde doppelt gezählt.', zh: '总和是 14，每条线被数了两次。', en: 'The sum is 14, and every line was counted twice.' }
    },
    {
      q: {
        de: 'Kann man die Kanten eines **Würfels** aus einem einzigen Draht biegen, ohne eine doppelt zu legen?',
        zh: '能不能用一根铁丝弯出**正方体**的所有棱，没有一条重复？',
        en: 'Can the edges of a **cube** be bent from a single wire without laying any twice?'
      },
      options: [
        { de: 'ja, mit 12 Biegungen', zh: '能，弯 12 次', en: 'yes, with 12 bends' },
        { de: 'ja, aber nur von einer Ecke aus', zh: '能，但只能从一个角开始', en: 'yes, but only from one corner' },
        { de: 'nein, denn alle 8 Ecken sind ungerade', zh: '不能，因为 8 个顶点都是奇数点', en: 'no, because all 8 corners are odd' }
      ],
      answer: 2,
      explain: { de: 'An jeder Würfelecke treffen sich 3 Kanten.', zh: '正方体每个顶点连着 3 条棱。', en: '3 edges meet at each corner of the cube.' }
    },
    {
      q: {
        de: 'Zwei einzelne Dreiecke ohne Verbindung: Alle Ecken sind gerade. Geht es in einem Zug?',
        zh: '两个互不相连的三角形：所有点都是偶数。能一笔画吗？',
        en: 'Two separate triangles without a connection: all corners are even. Is it possible in one stroke?'
      },
      options: [
        { de: 'ja, denn alle Ecken sind gerade', zh: '能，因为所有点都是偶数', en: 'yes, because all corners are even' },
        { de: 'nein, denn die Figur hängt nicht zusammen', zh: '不能，因为图形不连通', en: 'no, because the figure is not connected' },
        { de: 'nur, wenn sie gleich groß sind', zh: '只有一样大时才行', en: 'only if they are of equal size' }
      ],
      answer: 1,
      explain: {
        de: 'Die Regel setzt voraus, dass man von jeder Linie zu jeder anderen kommt.',
        zh: '这条规则的前提是，从任何一条线都能走到另一条。',
        en: 'The rule assumes that you can get from every line to every other.'
      }
    }
  ],
  ledger: [
    { v: 14, calc: () => 5 + 3 + 3 + 3, note: '' },
    { v: 16, calc: () => 3 + 3 + 4 + 4 + 2, note: '' },
    { v: 16, calc: () => 5 + 4 + 4 + 3, note: '' },
    { v: 7, calc: () => (2 + 2 + 3 + 3 + 4) / 2, note: '' },
    { v: 13.5, calc: () => 9 * 3 / 2, note: '' }
  ]
});
