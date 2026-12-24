/* I-B01 · Wissen: Binomische Formeln zum Anfassen / 摸得着的完全平方公式 / Binomial formulas you can touch */
Lab.deep({
  id: 'I-B01',
  lead: {
    de: 'Die [[binomische_formel]] ist ein Bild: Ein Quadrat mit der Seitenlänge a + b besteht aus **vier** Teilen, ein Würfel mit der Kantenlänge a + b aus **acht**. Wer die Teile zählt und zusammenrechnet, hat die Formel.',
    zh: '[[binomische_formel]]就是一幅图：边长为 a + b 的正方形由**四**块组成，棱长为 a + b 的正方体由**八**块组成。把这些块数清楚、加起来，公式就出来了。',
    en: 'The [[binomische_formel]] is a picture: a square with side a + b consists of **four** pieces, a cube with edge a + b of **eight**. Count the pieces and add them up, and you have the formula.'
  },
  seen: {
    de: `Auf dem Tisch lag ein Quadrat mit der Seite 3 + 2 = 5, also mit a = 3 und b = 2. Du solltest schätzen, wie viele kleine Einheitsquadrate es hat. Es sind 5² = **25**, nicht 9 + 4 = 13.

Mit dem Regler **Auseinanderziehen** hast du das Quadrat in vier Teile zerlegt. Mit **Gleiche Teile sortieren** lagen die gleichen Teile nebeneinander:

<table><tr><th>Teil</th><th>Anzahl</th><th>zusammen</th></tr><tr><td>blaues Quadrat a²</td><td>1</td><td>9</td></tr><tr><td>gelbes Rechteck a · b</td><td>2</td><td>12</td></tr><tr><td>rotes Quadrat b²</td><td>1</td><td>4</td></tr></table>

Zusammen 9 + 12 + 4 = 25.

Dann kam der Würfel mit der Kante 5. Auseinandergezogen zerfiel er in **8** Teile. Sortiert ergab sich:

<table><tr><th>Teil</th><th>Anzahl</th><th>zusammen</th></tr><tr><td>blauer Würfel a³</td><td>1</td><td>27</td></tr><tr><td>gelber [[quader]] a²b</td><td>3</td><td>54</td></tr><tr><td>grüner Quader ab²</td><td>3</td><td>36</td></tr><tr><td>roter Würfel b³</td><td>1</td><td>8</td></tr></table>

Zusammen 27 + 54 + 36 + 8 = 125 = 5³. Nichts fehlt, und nichts wird doppelt gezählt.`,
    zh: `桌上放着一个边长 3 + 2 = 5 的正方形，也就是 a = 3、b = 2。你要猜它有多少个小单位正方形。答案是 5² = **25**，而不是 9 + 4 = 13。

用滑块**拉开**，正方形分成了四块。点**把相同的块排在一起**，相同的块就排在了一起：

<table><tr><th>块</th><th>个数</th><th>合计</th></tr><tr><td>蓝色正方形 a²</td><td>1</td><td>9</td></tr><tr><td>黄色长方形 a · b</td><td>2</td><td>12</td></tr><tr><td>红色正方形 b²</td><td>1</td><td>4</td></tr></table>

合起来 9 + 12 + 4 = 25。

接着是棱长为 5 的正方体。拉开后它分成了 **8** 块。排好后是这样：

<table><tr><th>块</th><th>个数</th><th>合计</th></tr><tr><td>蓝色正方体 a³</td><td>1</td><td>27</td></tr><tr><td>黄色[[quader]] a²b</td><td>3</td><td>54</td></tr><tr><td>绿色长方体 ab²</td><td>3</td><td>36</td></tr><tr><td>红色正方体 b³</td><td>1</td><td>8</td></tr></table>

合起来 27 + 54 + 36 + 8 = 125 = 5³。一块不少，也没有重复计算。`,
    en: `On the table lay a square with side 3 + 2 = 5, so a = 3 and b = 2. You had to guess how many small unit squares it has. It is 5² = **25**, not 9 + 4 = 13.

With the slider **Pull apart** you split the square into four pieces. With **Sort equal pieces** the equal pieces lay side by side:

<table><tr><th>piece</th><th>number</th><th>together</th></tr><tr><td>blue square a²</td><td>1</td><td>9</td></tr><tr><td>yellow rectangle a · b</td><td>2</td><td>12</td></tr><tr><td>red square b²</td><td>1</td><td>4</td></tr></table>

Together 9 + 12 + 4 = 25.

Then came the cube with edge 5. Pulled apart it fell into **8** pieces. Sorted it looked like this:

<table><tr><th>piece</th><th>number</th><th>together</th></tr><tr><td>blue cube a³</td><td>1</td><td>27</td></tr><tr><td>yellow [[quader|cuboid]] a²b</td><td>3</td><td>54</td></tr><tr><td>green cuboid ab²</td><td>3</td><td>36</td></tr><tr><td>red cube b³</td><td>1</td><td>8</td></tr></table>

Together 27 + 54 + 36 + 8 = 125 = 5³. Nothing is missing and nothing is counted twice.`
  },
  why: {
    de: `Die Begründung ist einfach: Beim Zerschneiden ändert sich die Fläche nicht. Die Fläche des großen Quadrats ist (a + b)². Sie muss gleich der Summe der Flächen der vier Teile sein: a² + ab + ab + b². Dieser Gedanke hängt nicht von den Zahlen 3 und 2 ab. Er gilt für **jede** positive Länge a und b.

Dasselbe kannst du ohne Bild nachrechnen. (a + b)² heißt (a + b) · (a + b). Jeder Summand der ersten Klammer wird mit jedem der zweiten malgenommen: a · a + a · b + b · a + b · b. Weil a · b und b · a gleich sind, entsteht **2ab**. Diese Rechnung gilt sogar für negative Zahlen, wo das Bild nicht mehr passt.

Beim Würfel wird jede der drei Richtungen (Länge, Breite, Höhe) einmal geschnitten. Für jedes Teil wählst du in jeder Richtung: das Stück a oder das Stück b. Das sind 2 · 2 · 2 = 8 Möglichkeiten, also 8 Teile. Auch das Volumen ändert sich beim Zerschneiden nicht: Zusammen haben die 8 Teile das Volumen (a + b)³.

Wie oft gibt es a²b? Genau eine der drei Richtungen bekommt b. Dafür gibt es drei Möglichkeiten, und alle drei Quader sind gleich groß. Genauso bei ab²: Genau eine Richtung bekommt a. So kommen die Vorzahlen **1, 3, 3, 1** zustande. Beim Quadrat sind es **1, 2, 1**.

Vergleich: Du wirfst zwei Münzen. „Kopf und Zahl“ kommt auf zwei Wegen zustande, „zweimal Kopf“ nur auf einem.`,
    zh: `道理很简单：把图形切开，面积不会改变。大正方形的面积是 (a + b)²，它一定等于四块面积之和：a² + ab + ab + b²。这个想法并不依赖 3 和 2 这两个数，对**任何**正的长度 a 和 b 都成立。

不看图也能算出来。(a + b)² 就是 (a + b) · (a + b)。第一个括号里的每一项都要乘第二个括号里的每一项：a · a + a · b + b · a + b · b。因为 a · b 和 b · a 相等，就得到 **2ab**。这个计算对负数也成立，而那时图形就用不上了。

对正方体，三个方向（长、宽、高）各切一刀。每一块在每个方向上都要选：a 那一段还是 b 那一段。一共 2 · 2 · 2 = 8 种选法，所以有 8 块。切开后体积也不变：这 8 块的体积加起来就是 (a + b)³。

a²b 有几块？三个方向里恰好有一个选 b，这有三种可能，而且这三块一样大。ab² 也一样：恰好有一个方向选 a。于是系数是 **1、3、3、1**。正方形的系数是 **1、2、1**。

打个比方：抛两枚硬币，“一正一反”有两种出现方式，“两个正面”只有一种。`,
    en: `The reason is simple: cutting does not change the area. The area of the big square is (a + b)². It has to equal the sum of the areas of the four pieces: a² + ab + ab + b². This idea does not need the numbers 3 and 2. It holds for **every** positive length a and b.

You can also check it without a picture. (a + b)² means (a + b) · (a + b). Every term of the first bracket is multiplied by every term of the second: a · a + a · b + b · a + b · b. Since a · b and b · a are equal, you get **2ab**. This calculation even holds for negative numbers, where the picture no longer fits.

For the cube, each of the three directions (length, width, height) is cut once. For each piece you choose in every direction: the part a or the part b. That gives 2 · 2 · 2 = 8 possibilities, so 8 pieces. Cutting does not change the volume either: together the 8 pieces have the volume (a + b)³.

How often does a²b occur? Exactly one of the three directions gets b. There are three ways to do that, and all three cuboids have the same size. The same for ab²: exactly one direction gets a. This gives the coefficients **1, 3, 3, 1**. For the square they are **1, 2, 1**.

A comparison: you toss two coins. "Heads and tails" happens in two ways, "heads twice" in only one.`
  },
  formula: {
    intro: {
      de: 'Aus den gezählten Teilen werden zwei Formeln. Links steht das ganze Quadrat oder der ganze Würfel, rechts stehen die Teile.',
      zh: '数出来的这些块就变成了两个公式。左边是整个正方形或整个正方体，右边是各个小块。',
      en: 'The counted pieces turn into two formulas. On the left is the whole square or cube, on the right are the pieces.'
    },
    eq: '(a + b)² = a² + 2ab + b²    (a + b)³ = a³ + 3a²b + 3ab² + b³',
    read: {
      de: 'a plus b zum Quadrat ist a Quadrat plus zwei a b plus b Quadrat. a plus b hoch drei ist a hoch drei plus drei a Quadrat b plus drei a b Quadrat plus b hoch drei.',
      zh: 'a 加 b 的平方等于 a 平方加两倍 ab 加 b 平方。a 加 b 的立方等于 a 立方加三倍 a 平方 b 加三倍 a b 平方加 b 立方。',
      en: 'a plus b squared is a squared plus two a b plus b squared. a plus b cubed is a cubed plus three a squared b plus three a b squared plus b cubed.'
    },
    symbols: [
      ['a, b', { de: 'die beiden Teilstücke einer Seite oder Kante (Längen)', zh: '一条边或一条棱的两段（长度）', en: 'the two parts of one side or edge (lengths)' }],
      ['2ab', { de: '2 · a · b: zwei gleich große Rechtecke', zh: '2 · a · b：两个一样大的长方形', en: '2 · a · b: two rectangles of the same size' }],
      ['a²b', { de: 'a · a · b: ein Quader mit zwei Kanten a und einer Kante b', zh: 'a · a · b：两条棱长 a、一条棱长 b 的长方体', en: 'a · a · b: a cuboid with two edges a and one edge b' }],
      ['ab²', { de: 'a · b · b: ein Quader mit einer Kante a und zwei Kanten b', zh: 'a · b · b：一条棱长 a、两条棱长 b 的长方体', en: 'a · b · b: a cuboid with one edge a and two edges b' }]
    ],
    example: {
      de: `Mit der Formel rechnest du manche Quadratzahl im Kopf. Zerlege 32 in 30 + 2:

32² = 30² + 2 · 30 · 2 + 2² = 900 + 120 + 4 = **1024**

Die 120 sind die beiden Rechtecke. Ohne sie käme nur 904 heraus.`,
      zh: `有了公式，有些平方数可以心算。把 32 拆成 30 + 2：

32² = 30² + 2 · 30 · 2 + 2² = 900 + 120 + 4 = **1024**

其中的 120 就是那两个长方形。漏掉它们就只得到 904。`,
      en: `With the formula you can work out some square numbers in your head. Split 32 into 30 + 2:

32² = 30² + 2 · 30 · 2 + 2² = 900 + 120 + 4 = **1024**

The 120 is the two rectangles. Without them you would only get 904.`
    },
    deeper: {
      de: 'Die Zahlen 1, 2, 1 und 1, 3, 3, 1 sind Zeilen des **Pascalschen Dreiecks**. Darin ist jede innere Zahl die Summe der beiden Zahlen darüber. Die nächste Zeile ist 1, 4, 6, 4, 1. Sie gehört zu (a + b)⁴. Als Körper im Raum kannst du das nicht mehr bauen, rechnen kannst du es trotzdem.',
      zh: '1、2、1 和 1、3、3、1 是**帕斯卡三角形**（杨辉三角）里的行。其中每个内部的数等于它上方两个数之和。下一行是 1、4、6、4、1，对应 (a + b)⁴。它在空间里已经搭不出来了，但照样可以计算。',
      en: 'The numbers 1, 2, 1 and 1, 3, 3, 1 are rows of **Pascal’s triangle**. In it every inner number is the sum of the two numbers above. The next row is 1, 4, 6, 4, 1. It belongs to (a + b)⁴. You can no longer build that as a solid in space, but you can still calculate it.'
    }
  },
  mistakes: [
    {
      claim: { de: '„(a + b)² = a² + b²“', zh: '“(a + b)² = a² + b²”', en: '"(a + b)² = a² + b²"' },
      fix: {
        de: 'Dann fehlen die beiden Rechtecke ab. Mit 3 und 2 siehst du es sofort: 9 + 4 = 13, aber 5² = 25. Es fehlen 12.',
        zh: '这样就漏掉了两个长方形 ab。用 3 和 2 一看便知：9 + 4 = 13，但 5² = 25，少了 12。',
        en: 'Then the two rectangles ab are missing. With 3 and 2 you see it at once: 9 + 4 = 13, but 5² = 25. 12 are missing.'
      }
    },
    {
      claim: { de: '„(a + b)³ = a³ + b³“', zh: '“(a + b)³ = a³ + b³”', en: '"(a + b)³ = a³ + b³"' },
      fix: {
        de: 'Das sind nur die beiden kleinen Würfel: 27 + 8 = 35. Die sechs Quader fehlen, und der ganze Würfel hat 125.',
        zh: '这只是两个小正方体：27 + 8 = 35。六个长方体全漏了，而整个正方体是 125。',
        en: 'That is only the two small cubes: 27 + 8 = 35. The six cuboids are missing, and the whole cube has 125.'
      }
    },
    {
      claim: { de: '„a²b und ab² sind dasselbe.“', zh: '“a²b 和 ab² 是一回事。”', en: '"a²b and ab² are the same."' },
      fix: {
        de: 'a²b heißt a · a · b, ab² heißt a · b · b. Mit a = 3 und b = 2 ist ein gelber Quader 18 groß, ein grüner nur 12. Gleich sind sie nur, wenn a = b ist (bei positiven Längen).',
        zh: 'a²b 是 a · a · b，ab² 是 a · b · b。a = 3、b = 2 时，一个黄色长方体是 18，一个绿色的只有 12。只有当 a = b 时两者才相等（长度为正数时）。',
        en: 'a²b means a · a · b, ab² means a · b · b. With a = 3 and b = 2 one yellow cuboid is 18, one green one only 12. They are equal only if a = b (for positive lengths).'
      }
    }
  ],
  life: {
    de: `**Garten:** Ein quadratisches Beet mit 10 m Seite soll in beiden Richtungen um 1 m wachsen. Neu dazu kommen zwei Streifen mit je 10 m² und eine Ecke mit 1 m², zusammen 21 m². Das große Beet hat 121 m².

**Münzen:** Wirfst du drei Münzen, gibt es 8 mögliche Ausgänge. Für 0-, 1-, 2- oder 3-mal Kopf gibt es 1, 3, 3 und 1 Möglichkeiten, wie bei den Würfelteilen.

In der nächsten Lektion, **„Quadrat- und Kubikwurzel am Würfel“**, gehst du rückwärts: Du kennst die Fläche oder das Volumen und suchst die Kantenlänge.`,
    zh: `**菜园：** 一块边长 10 m 的正方形菜地，两个方向各加宽 1 m。新增两条各 10 m² 的长条和一个 1 m² 的角，一共 21 m²。扩大后的菜地是 121 m²。

**硬币：** 抛三枚硬币，一共有 8 种可能结果。出现 0、1、2、3 次正面分别有 1、3、3、1 种方式，和正方体的那些块一样。

下一课 **“正方体上的平方根与立方根”** 里，你要倒过来做：已知面积或体积，求棱长。`,
    en: `**Garden:** a square flower bed with side 10 m is to grow by 1 m in both directions. The new parts are two strips of 10 m² each and a corner of 1 m², together 21 m². The big bed has 121 m².

**Coins:** if you toss three coins, there are 8 possible outcomes. 0, 1, 2 or 3 heads occur in 1, 3, 3 and 1 ways, just like the pieces of the cube.

In the next lesson, **"Square and cube roots on the cube"**, you go backwards: you know the area or the volume and look for the edge length.`
  },
  quiz: [
    {
      q: { de: 'Was ist 31²? Nutze 31 = 30 + 1.', zh: '31² 是多少？利用 31 = 30 + 1。', en: 'What is 31²? Use 31 = 30 + 1.' },
      options: [
        { de: '961', zh: '961', en: '961' },
        { de: '901', zh: '901', en: '901' },
        { de: '931', zh: '931', en: '931' }
      ],
      answer: 0,
      explain: { de: '900 + 2 · 30 · 1 + 1 = 961. Bei 901 fehlen beide Rechtecke, bei 931 eines.', zh: '900 + 2 · 30 · 1 + 1 = 961。901 漏了两个长方形，931 漏了一个。', en: '900 + 2 · 30 · 1 + 1 = 961. 901 misses both rectangles, 931 misses one.' }
    },
    {
      q: { de: 'Ein Würfel mit der Kante a + b wird in allen drei Richtungen bei a geschnitten, a = 4 und b = 1. Welches Volumen haben die drei Quader a²b zusammen?', zh: '棱长为 a + b 的正方体在三个方向上都在 a 处切开，a = 4，b = 1。三个 a²b 长方体的体积一共是多少？', en: 'A cube with edge a + b is cut at a in all three directions, a = 4 and b = 1. What is the total volume of the three cuboids a²b?' },
      options: [
        { de: '48', zh: '48', en: '48' },
        { de: '16', zh: '16', en: '16' },
        { de: '12', zh: '12', en: '12' }
      ],
      answer: 0,
      explain: { de: 'Ein Quader hat 4 · 4 · 1 = 16. Drei davon sind 48. 12 wäre die Summe der drei Quader ab².', zh: '一个长方体是 4 · 4 · 1 = 16，三个就是 48。12 是三个 ab² 长方体之和。', en: 'One cuboid has 4 · 4 · 1 = 16. Three of them are 48. 12 would be the sum of the three cuboids ab².' }
    },
    {
      q: { de: 'Welcher Term ist für jede Zahl x gleich (x + 5)²?', zh: '哪个式子对任何数 x 都等于 (x + 5)²？', en: 'Which term equals (x + 5)² for every number x?' },
      options: [
        { de: 'x² + 10x + 25', zh: 'x² + 10x + 25', en: 'x² + 10x + 25' },
        { de: 'x² + 5x + 25', zh: 'x² + 5x + 25', en: 'x² + 5x + 25' },
        { de: 'x² + 25', zh: 'x² + 25', en: 'x² + 25' }
      ],
      answer: 0,
      explain: { de: 'Mit a = x und b = 5 ist 2ab = 10x und b² = 25.', zh: '取 a = x、b = 5，则 2ab = 10x，b² = 25。', en: 'With a = x and b = 5 you get 2ab = 10x and b² = 25.' }
    }
  ],
  ledger: [
    { v: 25, calc: () => (3 + 2) ** 2, note: 'square area' },
    { v: 13, calc: () => 3 ** 2 + 2 ** 2, note: 'wrong rule' },
    { v: 9, calc: () => 3 ** 2, note: 'a²' },
    { v: 12, calc: () => 2 * 3 * 2, note: '2ab; also one green block' },
    { v: 4, calc: () => 2 ** 2, note: 'b²' },
    { v: 27, calc: () => 3 ** 3, note: 'a³' },
    { v: 54, calc: () => 3 * 3 * 3 * 2, note: '3a²b' },
    { v: 36, calc: () => 3 * 3 * 2 * 2, note: '3ab²' },
    { v: 8, calc: () => 2 ** 3, note: 'b³ and number of pieces' },
    { v: 125, calc: () => (3 + 2) ** 3, note: 'cube volume' },
    { v: 18, calc: () => 3 * 3 * 2, note: 'one a²b' },
    { v: 35, calc: () => 3 ** 3 + 2 ** 3, note: 'a³ + b³' },
    { v: 900, calc: () => 30 ** 2, note: '30²' },
    { v: 120, calc: () => 2 * 30 * 2, note: 'rectangles' },
    { v: 1024, calc: () => 32 ** 2, note: '32²' },
    { v: 904, calc: () => 30 ** 2 + 2 ** 2, note: 'without rectangles' },
    { v: 21, calc: () => 11 ** 2 - 10 ** 2, note: 'added garden area' },
    { v: 121, calc: () => 11 ** 2, note: 'new bed' },
    { v: 961, calc: () => 31 ** 2, note: 'quiz 1' },
    { v: 901, calc: () => 900 + 1, note: 'quiz 1 distractor' },
    { v: 931, calc: () => 900 + 30 + 1, note: 'quiz 1 distractor' },
    { v: 48, calc: () => 3 * 4 * 4 * 1, note: 'quiz 2' },
    { v: 16, calc: () => 4 * 4 * 1, note: 'quiz 2 one cuboid' }
  ]
});
