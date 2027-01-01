/* MK-C04 · Wissen: Warum nach 16 nicht 32 kommt */
Lab.deep({
  id: 'MK-C04',
  lead: {
    de: 'Fünfmal verdoppelt es sich, beim sechsten Mal nicht mehr. Wer zählt, staunt. Wer begründet, sieht sofort, warum das so sein muss.',
    zh: '前几次都翻倍，到第六个就不再翻倍。只数数的人会惊讶，会说理由的人一眼就看出必然如此。',
    en: 'It keeps doubling at first, and with the sixth it stops. Whoever counts is amazed. Whoever gives reasons sees at once why it has to be like that.'
  },
  seen: {
    de: '<table><tr><th>Punkte</th><th>Linien</th><th>Kreuzungen</th><th>Stücke</th></tr><tr><td>4</td><td>6</td><td>1</td><td>8</td></tr><tr><td>5</td><td>10</td><td>5</td><td>16</td></tr><tr><td>6</td><td>15</td><td>15</td><td>31</td></tr><tr><td>7</td><td>21</td><td>35</td><td>57</td></tr></table>',
    zh: '<table><tr><th>点</th><th>线</th><th>交点</th><th>块</th></tr><tr><td>4</td><td>6</td><td>1</td><td>8</td></tr><tr><td>5</td><td>10</td><td>5</td><td>16</td></tr><tr><td>6</td><td>15</td><td>15</td><td>31</td></tr><tr><td>7</td><td>21</td><td>35</td><td>57</td></tr></table>',
    en: '<table><tr><th>points</th><th>lines</th><th>crossings</th><th>pieces</th></tr><tr><td>4</td><td>6</td><td>1</td><td>8</td></tr><tr><td>5</td><td>10</td><td>5</td><td>16</td></tr><tr><td>6</td><td>15</td><td>15</td><td>31</td></tr><tr><td>7</td><td>21</td><td>35</td><td>57</td></tr></table>'
  },
  why: {
    de: '**Wie viele Stücke bringt eine neue Linie?** Laufe in Gedanken die neue Linie entlang, von Rand zu Rand. Jedes Mal, wenn du eine alte Linie kreuzt, kommst du in ein neues Stück. Bei k Kreuzungen läufst du durch k + 1 Stücke, und jedes wird in zwei Teile geschnitten. Also kommen k + 1 Stücke dazu. Dafür müssen die Kreuzungen an verschiedenen Stellen liegen. Darum darf nie mehr als eine alte Linie im selben Punkt getroffen werden.\n\n**Die Gesamtrechnung.** Am Anfang ist die Platte ganz: 1 Stück. Jede Linie bringt 1 Stück für sich selbst und 1 für jede Kreuzung mit einer früheren Linie. Jede Kreuzung wird dabei genau einmal gezählt, nämlich bei der später gezogenen Linie. Am Ende gilt:\n\nStücke = 1 + Linien + Kreuzungen.\n\nDie Reihenfolge, in der man zeichnet, ist egal.\n\n**Wie viele Linien gibt es?** Jedes Paar von Randpunkten liefert eine Linie. Bei n Punkten hat jeder n − 1 Partner. Das ergibt n · (n − 1), aber jede Linie ist doppelt gezählt. Es sind also n · (n − 1) : 2.\n\n**Wie viele Kreuzungen gibt es?** Eine Kreuzung entsteht durch zwei Linien, und diese haben zusammen vier verschiedene Endpunkte auf dem Rand. Umgekehrt: Wähle vier Randpunkte und verbinde sie zu einem Viereck. Die vier Seiten treffen sich nur am Rand, die zwei Diagonalen treffen sich innen. Zu jeder Vierergruppe gehört also **genau eine** Kreuzung. Die Anzahl der Vierergruppen ist n · (n − 1) · (n − 2) · (n − 3) : 24. Man teilt durch 24, weil man vier Punkte in 24 Reihenfolgen nennen kann.\n\n**Warum sieht es am Anfang nach Verdoppeln aus?** Man kann die Stückzahl auch als Summe schreiben, in der die ersten fünf Zahlen der passenden Zeile des Pascalschen Dreiecks stehen, und zwar der Zeile n − 1. Für n = 5 ist das die ganze Zeile 1, 4, 6, 4, 1 mit der Summe 16. Eine ganze Zeile ergibt immer eine Zweierpotenz. Für n = 6 heißt die Zeile 1, 5, 10, 10, 5, 1. Die ersten fünf Zahlen ergeben 31, und die letzte 1 fehlt. Bei 7 Punkten fehlen schon 6 und 1, also 64 − 7 = 57. Das Muster bricht also genau dort, wo die Zeile länger als fünf Zahlen wird.\n\n**Was ist ein Beweis und was ein Beispiel?** Fünf Beispiele haben eine falsche Vermutung gestützt. In der Mathematik gibt es noch viel tückischere Fälle: n · n + n + 41 liefert für n = 0, 1, 2 bis 39 lauter Primzahlen. Erst bei n = 40 kommt 1681 = 41 · 41 heraus. Vierzig Treffer hintereinander, und trotzdem ist die Regel falsch. Ein einziges **Gegenbeispiel** widerlegt eine Behauptung, aber noch so viele passende Beispiele beweisen sie nicht.\n\n**Heißt das, Muster suchen ist falsch?** Nein. Muster sind der beste Weg zu einer Vermutung. Wer klug prüft, testet die Vermutung aber an Stellen, an denen sie scheitern könnte. Und er sucht einen Grund, warum beim Schritt von n zu n + 1 immer dasselbe geschieht. Beim Kreis gibt es diesen Grund nicht: Ein neuer Punkt verdoppelt gar nichts, er bringt neue Linien und neue Kreuzungen.\n\n**Geht es auch mit der Eulerschen Formel?** Ja, als Kontrolle. Ecken sind die n Randpunkte und die K Kreuzungen. Kanten sind die n Bogenstücke am Rand und die Teilstücke der Linien. Jede Kreuzung zerschneidet zwei Linien, also gibt es aus L Linien L + 2 · K Teilstücke. Die Zahl der Flächen ist Kanten − Ecken + 1, wenn man das Äußere nicht mitzählt. Das sind n + L + 2 · K − n − K + 1 = L + K + 1. Zwei verschiedene Wege führen zum selben Ergebnis.\n\n**Musterlösung: die Pizza.** „Behauptung: Mit c geraden Schnitten, bei denen sich je zwei im Inneren kreuzen und nie drei in einem Punkt, entstehen 1 + c · (c + 1) : 2 Stücke. Für c = 0 ist es 1 Stück, das stimmt. Der Schnitt mit der Nummer k kreuzt die k − 1 früheren Schnitte an k − 1 verschiedenen Stellen. Er wird dadurch in k Abschnitte geteilt, und jeder Abschnitt zerlegt ein Stück in zwei. Es kommen also k Stücke dazu. Zusammen sind es 1 + (1 + 2 + … + c) = 1 + c · (c + 1) : 2.“\n\nHier ist der Grund für **jeden** Schritt angegeben. Deshalb gilt die Formel auch für tausend Schnitte, die niemand zeichnen kann.',
    zh: '**一条新线带来几块？** 想象沿新线从边走到边。每穿过一条旧线，就进入新的一块。有 k 个交点时，你穿过 k + 1 块，每一块都被切成两部分，所以增加 k + 1 块。前提是交点的位置各不相同，因此同一点上不能碰到多于一条旧线。\n\n**总账。** 开始时圆盘是完整的：1 块。每条线自身带来 1 块，与每条先前的线的交点各带来 1 块。每个交点恰好算一次，即算在后画的那条线上。最后有：\n\n块数 = 1 + 线数 + 交点数。\n\n画线的先后顺序无所谓。\n\n**有多少条线？** 圆周上每两个点给出一条线。n 个点中每个点有 n − 1 个伙伴，共 n × (n − 1)，但每条线数了两次，所以是 n × (n − 1) ÷ 2。\n\n**有多少个交点？** 一个交点由两条线产生，它们一共有四个不同的端点。反过来：在圆周上选四个点连成四边形。四条边只在圆周上相遇，两条对角线在内部相交。所以每个四点组对应**恰好一个**交点。四点组的个数是 n × (n − 1) × (n − 2) × (n − 3) ÷ 24。除以 24，是因为四个点可以按 24 种顺序说出。\n\n**为什么开头像是翻倍？** 块数也可以写成帕斯卡三角形第 n − 1 行前五个数的和。n = 5 时，这就是整行 1、4、6、4、1，和为 16。整行的和总是 2 的幂。n = 6 时，这一行是 1、5、10、10、5、1，前五个数的和为 31，缺了最后的 1。7 个点时缺了 6 和 1，所以 64 − 7 = 57。规律恰好在这一行超过五个数时失效。\n\n**什么是证明，什么是例子？** 五个例子支持了一个错误的猜想。数学中还有更狡猾的：n × n + n + 41 对 n = 0、1、2 直到 39 都给出质数，到 n = 40 才得到 1681 = 41 × 41。连续四十次都对，规律仍是错的。一个**反例**就能推翻一个论断，而再多符合的例子也不能证明它。\n\n**那么找规律就不对吗？** 不是。规律是得到猜想的最好途径。但聪明的做法是，在猜想可能失败的地方检验它，并且寻找一个理由：为什么从 n 到 n + 1 每次发生的都一样。圆的问题里没有这样的理由：新的点并没有让什么翻倍，它只带来新的线和新的交点。\n\n**用欧拉公式也行吗？** 可以，当作检验。顶点是圆周上的 n 个点和 K 个交点。边是圆周上的 n 段弧和各条线被分成的小段。每个交点切断两条线，所以 L 条线变成 L + 2 × K 段。不算外部时，面数 = 边数 − 顶点数 + 1，即 n + L + 2 × K − n − K + 1 = L + K + 1。两条不同的路得到同样的结果。\n\n**标准解答：比萨。** “命题：切 c 刀直线，每两刀都在内部相交，没有三刀交于一点，则得到 1 + c × (c + 1) ÷ 2 块。c = 0 时是 1 块，正确。第 k 刀与前面 k − 1 刀在 k − 1 个不同的位置相交，因而被分成 k 段，每一段把一块切成两块，所以增加 k 块。总共 1 + (1 + 2 + … + c) = 1 + c × (c + 1) ÷ 2。”\n\n这里对**每一步**都给出了理由。所以公式对一千刀也成立，尽管没有人画得出来。',
    en: '**How many pieces does a new line bring?** In your mind walk along the new line, from rim to rim. Every time you cross an old line you enter a new piece. With k crossings you pass through k + 1 pieces, and each is cut into two parts. So k + 1 pieces are added. For this the crossings must lie at different places. That is why never more than one old line may be met in the same point.\n\n**The total account.** At the beginning the plate is whole: 1 piece. Every line brings 1 piece for itself and 1 for each crossing with an earlier line. Every crossing is counted exactly once in this, namely with the line drawn later. In the end:\n\npieces = 1 + lines + crossings.\n\nThe order of drawing does not matter.\n\n**How many lines are there?** Every pair of points on the rim gives one line. With n points each has n − 1 partners. That makes n · (n − 1), but every line is counted twice. So there are n · (n − 1) : 2.\n\n**How many crossings are there?** A crossing arises from two lines, and together these have four different endpoints on the rim. The other way round: choose four points on the rim and join them to a quadrilateral. The four sides meet only on the rim, the two diagonals meet inside. So **exactly one** crossing belongs to every group of four. The number of groups of four is n · (n − 1) · (n − 2) · (n − 3) : 24. You divide by 24 because four points can be named in 24 orders.\n\n**Why does it look like doubling at the beginning?** The number of pieces can also be written as the sum of the first five numbers in the matching row of Pascal’s triangle, the row n − 1. For n = 5 this is the whole row 1, 4, 6, 4, 1 with the sum 16. A whole row always gives a power of two. For n = 6 the row is 1, 5, 10, 10, 5, 1. The first five numbers add to 31, and the last 1 is missing. With 7 points 6 and 1 are already missing, so 64 − 7 = 57. So the pattern breaks exactly where the row becomes longer than five numbers.\n\n**What is a proof and what is an example?** Five examples supported a wrong conjecture. In mathematics there are much more treacherous cases: n · n + n + 41 gives nothing but primes for n = 0, 1, 2 up to 39. Only for n = 40 does 1681 = 41 · 41 come out. Forty hits in a row, and still the rule is wrong. One single **counterexample** refutes a claim, but no matter how many fitting examples do not prove it.\n\n**Does that mean looking for patterns is wrong?** No. Patterns are the best way to a conjecture. But if you check cleverly, you test the conjecture where it might fail. And you look for a reason why the same thing always happens in the step from n to n + 1. With the circle there is no such reason: a new point does not double anything, it brings new lines and new crossings.\n\n**Does it also work with Euler’s formula?** Yes, as a check. Vertices are the n points on the rim and the K crossings. Edges are the n arcs on the rim and the sections of the lines. Every crossing cuts two lines, so L lines become L + 2 · K sections. The number of faces is edges − vertices + 1 if the outside is not counted. That is n + L + 2 · K − n − K + 1 = L + K + 1. Two different ways lead to the same result.\n\n**Model solution: the pizza.** “Claim: with c straight cuts, where every two cross inside and never three in one point, 1 + c · (c + 1) : 2 pieces arise. For c = 0 there is 1 piece, that is right. The cut with the number k crosses the k − 1 earlier cuts at k − 1 different places. It is divided by them into k sections, and every section cuts one piece into two. So k pieces are added. Together there are 1 + (1 + 2 + … + c) = 1 + c · (c + 1) : 2.”\n\nHere the reason for **every** step is given. That is why the formula also holds for a thousand cuts that nobody can draw.'
  },
  formula: {
    intro: {
      de: 'n Punkte auf dem Kreis, alle verbunden, nie drei Linien in einem inneren Punkt:',
      zh: '圆上 n 个点两两相连，内部没有三线共点：',
      en: 'n points on the circle, all joined, never three lines in one inner point:'
    },
    eq: { de: 'S = 1 + P + V', zh: 'S = 1 + P + V', en: 'S = 1 + P + V' },
    read: {
      de: 'Stücke gleich eins plus Zahl der Punktepaare plus Zahl der Vierergruppen.',
      zh: '块数等于 1 加点对的个数，再加四点组的个数。',
      en: 'Pieces equal one plus the number of pairs of points plus the number of groups of four.'
    },
    symbols: [
      ['S', { de: 'Anzahl der Stücke', zh: '块数', en: 'number of pieces' }],
      ['P', { de: 'Anzahl der Paare, n(n − 1)/2', zh: '点对的个数，n(n − 1)/2', en: 'number of pairs, n(n − 1)/2' }],
      [
        'V',
        { de: 'Anzahl der Vierergruppen, n(n − 1)(n − 2)(n − 3)/24', zh: '四点组的个数，n(n − 1)(n − 2)(n − 3)/24', en: 'number of groups of four, n(n − 1)(n − 2)(n − 3)/24' }
      ]
    ],
    example: {
      de: 'n = 6: P = 30 : 2 = 15, V = 360 : 24 = 15, S = 31.',
      zh: 'n = 6：P = 30 ÷ 2 = 15，V = 360 ÷ 24 = 15，S = 31。',
      en: 'n = 6: P = 30 : 2 = 15, V = 360 : 24 = 15, S = 31.'
    },
    deeper: {
      de: 'Liegen die Punkte regelmäßig, können sich mehr als zwei Linien in einem Punkt treffen. Treffen sich drei, fallen drei einfache Kreuzungen zu einer zusammen, und genau **ein** Stück verschwindet. Darum hat das regelmäßige Sechseck 30 statt 31 Stücke. Die Formel liefert also das Maximum.',
      zh: '如果点排列规则，可能有两条以上的线交于一点。三线共点时，三个普通交点合成一个，正好消失**一**块。所以正六边形是 30 块而不是 31 块。公式给出的是最大值。',
      en: 'If the points are regular, more than two lines can meet in one point. If three meet, three simple crossings merge into one, and exactly **one** piece disappears. That is why the regular hexagon has 30 instead of 31 pieces. So the formula gives the maximum.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Fünfmal hat es gestimmt, also stimmt es immer.“', zh: '“五次都对，所以总是对。”', en: '“It was right five times, so it is always right.”' },
      fix: {
        de: 'Das ist eine Vermutung. Ein Beweis braucht einen Grund, der jeden Schritt erfasst.',
        zh: '这只是猜想。证明需要一个适用于每一步的理由。',
        en: 'That is a conjecture. A proof needs a reason that covers every step.'
      }
    },
    {
      claim: { de: '„Ich habe 30 gezählt, also ist 31 falsch.“', zh: '“我数出 30，所以 31 错了。”', en: '“I counted 30, so 31 is wrong.”' },
      fix: {
        de: 'Wahrscheinlich lagen die Punkte zu regelmäßig, und drei Linien trafen sich. Verschiebe einen Punkt ein wenig.',
        zh: '多半是点放得太规则，三条线交于一点。把一个点稍微移动一下。',
        en: 'Probably the points were too regular and three lines met. Shift one point a little.'
      }
    },
    {
      claim: {
        de: '„Mit 7 Schnitten bekommt man doppelt so viele Pizzastücke wie mit 6.“',
        zh: '“切 7 刀得到的块数是 6 刀的两倍。”',
        en: '“With 7 cuts you get twice as many pieces of pizza as with 6.”'
      },
      fix: {
        de: 'Gerade Schnitte bringen höchstens so viele neue Stücke, wie ihre Nummer angibt: 22 + 7 = 29.',
        zh: '第几刀最多就增加几块：22 + 7 = 29。',
        en: 'Straight cuts bring at most as many new pieces as their number says: 22 + 7 = 29.'
      }
    }
  ],
  life: {
    de: '**Forschung:** Auch Computer können eine Behauptung nur in endlich vielen Fällen testen. Es gibt Vermutungen, die für riesige Zahlenbereiche geprüft und trotzdem unbewiesen sind. Dazu gehört die Goldbach-Vermutung: Jede gerade Zahl ab 4 ist Summe zweier Primzahlen.\n\n**Alltag:** „Bisher ist immer alles gut gegangen“ ist ebenfalls nur eine Reihe von Beispielen. Ingenieurinnen und Ingenieure rechnen deshalb nach, statt sich auf Erfahrung allein zu verlassen.\n\n**Zum Ausprobieren:** Zeichne einen großen Kreis mit 6 unregelmäßig verteilten Punkten und färbe die Stücke. Zählst du 31?\n\n**Aufgabe zum Weiterdenken:** Berechne die Zahl der Stücke für **10** Randpunkte. Du erhältst eine überraschende Zahl. Ist das Verdoppeln damit gerettet?',
    zh: '**科学研究：** 计算机也只能检验有限多种情形。有些猜想在巨大的范围内都检验过，却仍未被证明。例如哥德巴赫猜想：每个不小于 4 的偶数都是两个质数之和。\n\n**日常生活：** “到现在一直没出事”同样只是一串例子。所以工程师要计算，而不只凭经验。\n\n**动手试试：** 画一个大圆，不规则地放 6 个点，给各块涂色。你数到 31 了吗？\n\n**思考题：** 计算 **10** 个点时的块数。你会得到一个令人惊讶的数。这样翻倍规律就得救了吗？',
    en: '**Research:** computers too can test a claim only in finitely many cases. There are conjectures that have been checked for huge ranges of numbers and are still unproved. One of them is Goldbach’s conjecture: every even number from 4 on is the sum of two primes.\n\n**Everyday life:** “So far everything has always gone well” is also just a series of examples. That is why engineers calculate instead of relying on experience alone.\n\n**Try it out:** draw a large circle with 6 irregularly placed points and colour the pieces. Do you count 31?\n\n**A problem to think about:** calculate the number of pieces for **10** points on the rim. You get a surprising number. Is the doubling saved by this?'
  },
  quiz: [
    {
      q: { de: 'Wie viele Linien gibt es bei 9 Randpunkten?', zh: '9 个点时有几条线？', en: 'How many lines are there with 9 points on the rim?' },
      options: [{ de: '72', zh: '72', en: '72' }, { de: '36', zh: '36', en: '36' }, { de: '45', zh: '45', en: '45' }],
      answer: 1,
      explain: { de: '9 · 8 : 2 = 36.', zh: '9 × 8 ÷ 2 = 36。', en: '9 · 8 : 2 = 36.' }
    },
    {
      q: {
        de: 'Eine neue gerade Linie von Rand zu Rand kreuzt 4 alte Linien an vier verschiedenen Stellen. Wie viele Stücke kommen dazu?',
        zh: '一条从边到边的新直线与 4 条旧线在四个不同的位置相交。增加几块？',
        en: 'A new straight line from rim to rim crosses 4 old lines at four different places. How many pieces are added?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }],
      answer: 0,
      explain: { de: 'Sie läuft durch 5 Stücke und halbiert jedes.', zh: '它穿过 5 块，每块一分为二。', en: 'It passes through 5 pieces and cuts each in two.' }
    },
    {
      q: {
        de: 'Was genügt, um die Behauptung „n · n + n + 41 ist für jede natürliche Zahl n prim“ zu **widerlegen**?',
        zh: '要**推翻**“对每个自然数 n，n × n + n + 41 都是质数”，什么就够了？',
        en: 'What is enough to **refute** the claim “n · n + n + 41 is prime for every natural number n”?'
      },
      options: [
        { de: 'zehn weitere Beispiele', zh: '再举十个例子', en: 'ten more examples' },
        { de: 'der Nachweis, dass sie nie prim ist', zh: '证明它从不是质数', en: 'the proof that it is never prime' },
        { de: 'ein einziges n, für das sie nicht prim ist', zh: '一个使它不是质数的 n', en: 'one single n for which it is not prime' }
      ],
      answer: 2,
      explain: { de: 'n = 41 geht auch: Dann ist jeder Summand durch 41 teilbar.', zh: 'n = 41 也行：这时每一项都能被 41 整除。', en: 'n = 41 also works: then every term is divisible by 41.' }
    }
  ],
  ledger: [
    { v: 31, calc: () => 1 + 15 + 15, note: '' },
    { v: 57, calc: () => 1 + 21 + 35, note: '' },
    { v: 35, calc: () => 7 * 6 * 5 * 4 / 24, note: '' },
    { v: 1681, calc: () => 40 * 40 + 40 + 41, note: '' },
    { v: 22, calc: () => 1 + 6 * 7 / 2, note: '' },
    { v: 29, calc: () => 1 + 7 * 8 / 2, note: '' },
    { v: 36, calc: () => 9 * 8 / 2, note: '' }
  ]
});
