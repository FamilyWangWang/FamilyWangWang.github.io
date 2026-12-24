/* I-B04 · Wissen: Würfeltürme: Terme aufstellen / 立方体塔：列代数式 / Cube towers: writing terms */
Lab.deep({
  id: 'I-B04',
  lead: {
    de: 'Ein **Term** ist ein Rechenausdruck, in dem Zahlen und Buchstaben stehen können. Für einen Turm aus n Würfeln gibt der Term **4n + 1** an, wie viele Flächen man sieht, für eine Reihe ist es **3n + 2**. So muss man nicht mehr zählen.',
    zh: '**代数式**是一种算式，里面可以有数，也可以有字母。对 n 个立方体叠成的塔，代数式 **4n + 1** 给出能看到多少个面；排成一排时则是 **3n + 2**。这样就不用一个一个地数了。',
    en: 'A **term** is an expression that can contain numbers and letters. For a tower of n cubes the term **4n + 1** tells you how many faces you can see; for a row it is **3n + 2**. So you no longer need to count.'
  },
  seen: {
    de: `Zuerst stand ein Turm aus 3 Würfeln auf dem Tisch. Gezählt werden alle Würfelflächen, die man sieht, wenn man herumgeht und von oben schaut: 4 · 3 + 1 = 13. Dann hast du für 5 Würfel getippt; richtig sind 21 Flächen.

Danach hast du mit dem Regler **Anzahl Würfel n** den Turm gesucht, der 41 sichtbare Flächen hat: Es sind 10 Würfel. Unter **Anordnung** hast du auf **Reihe** umgestellt und 26 Flächen bei 8 Würfeln gefunden.

<table><tr><th>n</th><th>Turm</th><th>Reihe</th></tr><tr><td>1</td><td>5</td><td>5</td></tr><tr><td>3</td><td>13</td><td>11</td></tr><tr><td>5</td><td>21</td><td>17</td></tr><tr><td>8</td><td>33</td><td>26</td></tr><tr><td>10</td><td>41</td><td>32</td></tr></table>

Im Diagramm **Sichtbare Flächen** liegen die Punkte für den Turm (orange) und für die Reihe (blau) jeweils auf einer geraden Linie.`,
    zh: `一开始，桌上有一座 3 个立方体叠成的塔。要数的是绕着它走一圈并从上面看时能看到的所有面：4 · 3 + 1 = 13。接着你猜了 5 个立方体的情况，正确答案是 21 个面。

然后你用滑块**立方体个数 n** 寻找可见面为 41 个的塔：是 10 个立方体。你在**摆法**里换成**一排**，发现 8 个立方体时有 26 个可见面。

<table><tr><th>n</th><th>塔</th><th>一排</th></tr><tr><td>1</td><td>5</td><td>5</td></tr><tr><td>3</td><td>13</td><td>11</td></tr><tr><td>5</td><td>21</td><td>17</td></tr><tr><td>8</td><td>33</td><td>26</td></tr><tr><td>10</td><td>41</td><td>32</td></tr></table>

在**可见面数**图表中，塔的点（橙色）和一排的点（蓝色）各自落在一条直线上。`,
    en: `First a tower of 3 cubes stood on the table. You count all cube faces you can see when you walk round it and look from above: 4 · 3 + 1 = 13. Then you made a guess for 5 cubes; the right answer is 21 faces.

After that you used the slider **Number of cubes n** to find the tower with 41 visible faces: it has 10 cubes. Under **Arrangement** you switched to **row** and found 26 faces with 8 cubes.

<table><tr><th>n</th><th>tower</th><th>row</th></tr><tr><td>1</td><td>5</td><td>5</td></tr><tr><td>3</td><td>13</td><td>11</td></tr><tr><td>5</td><td>21</td><td>17</td></tr><tr><td>8</td><td>33</td><td>26</td></tr><tr><td>10</td><td>41</td><td>32</td></tr></table>

In the chart **Visible faces** the dots for the tower (orange) and for the row (blue) each lie on a straight line.`
  },
  why: {
    de: `Ein einzelner Würfel auf dem Tisch zeigt 5 Flächen. Warum kommen beim Turm dann immer genau 4 dazu? Setze einen Würfel oben auf. Er bringt 5 sichtbare Flächen mit: 4 Seiten und 1 Deckfläche. Gleichzeitig verdeckt er die alte Deckfläche. Also 5 − 1 = **4** neue Flächen. Das passiert bei jedem weiteren Würfel gleich. Von den 5 Flächen am Anfang sind 4 Seiten und 1 ist die Deckfläche. So hat man 4 Flächen für jeden der n Würfel und dazu 1: Der Term gilt für jede Anzahl n, nicht nur für die ausprobierten.

In der Reihe ist es ähnlich: Der neue Würfel rechts zeigt oben, vorne, hinten und rechts 4 Flächen, verdeckt aber die alte rechte Endfläche. Es kommen **3** dazu. Die 5 Flächen des ersten Würfels sind diese 3 und dazu 2. So hat man 3 pro Würfel plus 2.

**Probe von der anderen Seite:** n Würfel haben zusammen 6n Flächen. Zwischen ihnen gibt es n − 1 Klebestellen mit je 2 verdeckten Flächen. Beim Turm liegt 1 Fläche auf dem Tisch, in der Reihe liegen n Flächen auf dem Tisch. Für 3 Würfel: Turm 18 − 4 − 1 = 13, Reihe 18 − 4 − 3 = 11. Ab 2 Würfeln sieht man deshalb beim Turm mehr.

Es ist wie beim Bezahlen mit Grundgebühr: ein fester Teil, dazu für jedes Stück gleich viel. Beim Turm ist der feste Teil die eine Deckfläche, und jeder Würfel „kostet“ 4 Flächen. Die Zahl vor dem n nennt man den [[koeffizient|Koeffizienten]]: Er sagt, um wie viel die Anzahl mit jedem Würfel wächst. Bei nur 1 Würfel liefern beide Terme dieselbe Zahl, nämlich 5. Danach zieht der Turm davon, und sein Vorsprung wird mit jedem Würfel um 1 größer.`,
    zh: `桌上单独一个立方体露出 5 个面。那么叠成塔时，为什么每次正好多 4 个面？在顶上再放一个立方体。它带来 5 个可见面：4 个侧面和 1 个顶面。同时它盖住了原来的顶面。所以新增 5 − 1 = **4** 个面。以后每放一个立方体都是这样。开始的 5 个面中有 4 个侧面和 1 个顶面。于是 n 个立方体每个算 4 个面，再加 1：代数式对任意个数 n 都成立，而不只是对试过的那几个。

排成一排时也类似：右边新加的立方体露出上、前、后、右 4 个面，但盖住了原来的右端面。所以增加 **3** 个。第一个立方体的 5 个面就是这样的 3 个再加 2 个。所以是每个立方体 3 个面，再加 2。

**换个角度检验：** n 个立方体一共有 6n 个面。它们之间有 n − 1 个粘合处，每处遮住 2 个面。塔有 1 个面贴在桌上，而一排有 n 个面贴在桌上。3 个立方体时：塔 18 − 4 − 1 = 13，一排 18 − 4 − 3 = 11。所以从 2 个立方体起，塔露出的面更多。

这就像带基本费的收费：一个固定部分，再加上每一件同样多的钱。对塔来说，固定部分就是顶上那一个面，每个立方体“值”4 个面。n 前面的数叫作[[koeffizient|系数]]：它说明每多一个立方体，个数增加多少。只有 1 个立方体时，两个代数式给出同一个数 5。之后塔就领先了，而且每多一个立方体，领先的数目增加 1。`,
    en: `A single cube on the table shows 5 faces. So why does a tower always gain exactly 4 more? Put one more cube on top. It brings 5 visible faces: 4 sides and 1 top. At the same time it covers the old top face. So there are 5 − 1 = **4** new faces. This is the same for every further cube. The 5 faces at the start are 4 sides and 1 top. So you have 4 faces for each of the n cubes, plus 1: the term holds for any number n, not just for those you tried.

The row is similar: the new cube on the right shows 4 faces (top, front, back, right) but covers the old right end face. So **3** are added. The 5 faces of the first cube are these 3 and 2 more. So you have 3 per cube, plus 2.

**Check from the other side:** n cubes have 6n faces altogether. Between them there are n − 1 joins, each hiding 2 faces. The tower has 1 face on the table, the row has n faces on the table. For 3 cubes: tower 18 − 4 − 1 = 13, row 18 − 4 − 3 = 11. So from 2 cubes on you see more faces on the tower.

It is like paying with a basic fee: a fixed part, plus the same amount for every item. For the tower the fixed part is the one top face, and each cube "costs" 4 faces. The number in front of n is called the [[koeffizient|coefficient]]: it says by how much the count grows with each cube. With just 1 cube both terms give the same number, 5. After that the tower pulls ahead, and its lead grows by 1 with every cube.`
  },
  formula: {
    intro: {
      de: 'F ist die Zahl der sichtbaren Flächen. Der Buchstabe n ist eine **Variable**: Er hält den Platz für eine beliebige Anzahl Würfel frei (1, 2, 3, …).',
      zh: 'F 表示可见面的个数。字母 n 是一个**变量**：它为任意个立方体（1、2、3……）留出位置。',
      en: 'F is the number of visible faces. The letter n is a **variable**: it holds the place for any number of cubes (1, 2, 3, …).'
    },
    eq: { de: 'Turm: F = 4n + 1    Reihe: F = 3n + 2', zh: '塔：F = 4n + 1    一排：F = 3n + 2', en: 'tower: F = 4n + 1    row: F = 3n + 2' },
    read: {
      de: 'F gleich 4n plus 1; F gleich 3n plus 2. Dabei heißt 4n: 4 mal n.',
      zh: 'F 等于 4n 加 1；F 等于 3n 加 2。其中 4n 表示 4 乘以 n。',
      en: 'F equals 4n plus 1; F equals 3n plus 2. 4n means 4 times n.'
    },
    symbols: [
      ['F', { de: 'Anzahl der sichtbaren Würfelflächen', zh: '可见的立方体面数', en: 'number of visible cube faces' }],
      ['n', { de: 'Anzahl der Würfel', zh: '立方体个数', en: 'number of cubes' }]
    ],
    example: {
      de: `**Vorwärts** (n einsetzen), 20 Würfel: Turm F = 4 · 20 + 1 = **81**, Reihe F = 3 · 20 + 2 = **62**.

**Rückwärts** (F ist bekannt), Turm mit 41 Flächen: 4n + 1 = 41. Auf beiden Seiten 1 abziehen: 4n = 40. Durch 4 teilen: **n = 10**.`,
      zh: `**正向计算**（代入 n），20 个立方体：塔 F = 4 · 20 + 1 = **81**，一排 F = 3 · 20 + 2 = **62**。

**倒推**（已知 F），有 41 个面的塔：4n + 1 = 41。两边减 1：4n = 40。两边除以 4：**n = 10**。`,
      en: `**Forwards** (substitute n), 20 cubes: tower F = 4 · 20 + 1 = **81**, row F = 3 · 20 + 2 = **62**.

**Backwards** (F is known), tower with 41 faces: 4n + 1 = 41. Subtract 1 on both sides: 4n = 40. Divide by 4: **n = 10**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Jeder Würfel zeigt 4 Seiten und oben 1 Fläche, also sind es 5n.“', zh: '“每个立方体露出 4 个侧面和 1 个顶面，所以是 5n。”', en: '"Each cube shows 4 sides and 1 top, so there are 5n."' },
      fix: {
        de: 'Nur der oberste Würfel des Turms hat eine sichtbare Deckfläche. Die + 1 kommt deshalb nur einmal vor. Bei 3 Würfeln sind es 13, nicht 15.',
        zh: '塔中只有最上面那个立方体的顶面看得见，所以 + 1 只出现一次。3 个立方体时是 13 个面，不是 15 个。',
        en: 'Only the top cube of the tower has a visible top face. So the + 1 appears just once. With 3 cubes there are 13, not 15.'
      }
    },
    {
      claim: { de: '„4n + 1 kann man zu 5n zusammenfassen.“', zh: '“4n + 1 可以合并成 5n。”', en: '"4n + 1 can be simplified to 5n."' },
      fix: {
        de: '4n sind vier Gruppen mit n Flächen, die 1 ist eine einzelne Fläche. Das lässt sich nicht zusammenfassen. Probe mit n = 3: 4 · 3 + 1 = 13, aber 5 · 3 = 15.',
        zh: '4n 是四组、每组 n 个面，而 1 是单独的一个面，两者不能合并。用 n = 3 检验：4 · 3 + 1 = 13，但 5 · 3 = 15。',
        en: '4n is four groups of n faces, the 1 is a single face. They cannot be combined. Test with n = 3: 4 · 3 + 1 = 13, but 5 · 3 = 15.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Würfel, doppelt so viele Flächen.“', zh: '“立方体个数加倍，可见面数也加倍。”', en: '"Twice as many cubes, twice as many faces."' },
      fix: {
        de: 'Der feste Teil verdoppelt sich nicht. 5 Würfel im Turm zeigen 21 Flächen, 10 Würfel zeigen 41 und nicht 42.',
        zh: '固定部分不会加倍。5 个立方体的塔有 21 个可见面，10 个立方体的塔有 41 个，而不是 42 个。',
        en: 'The fixed part does not double. A tower of 5 cubes shows 21 faces, 10 cubes show 41, not 42.'
      }
    }
  ],
  life: {
    de: `**Tische und Stühle:** Stellst du quadratische Tische in eine Reihe und setzt an jede freie Seite einen Stuhl, passen an n Tische 2n + 2 Stühle.

**Zaun:** Ein gerader Zaun mit n Feldern hintereinander braucht n + 1 Pfosten.

**Tabellenprogramme:** Dort schreibt man einen Term einmal als Formel, und der Computer rechnet ihn für jede eingesetzte Zahl aus.

In der nächsten Lektion, „Gleichungen lösen mit der Waage“, lernst du das Rückwärtsrechnen Schritt für Schritt.`,
    zh: `**桌椅：** 把正方形桌子排成一排，在每条空着的边放一把椅子，n 张桌子可以坐 2n + 2 把椅子。

**栅栏：** 一道笔直的栅栏有 n 段首尾相接，需要 n + 1 根柱子。

**电子表格：** 在表格软件里，代数式只要写成一次公式，计算机就能对代入的每个数算出结果。

下一课“用天平解方程”将一步一步教你怎样倒推。`,
    en: `**Tables and chairs:** push square tables into a row and put one chair at every free side: n tables take 2n + 2 chairs.

**Fences:** a straight fence with n panels in a line needs n + 1 posts.

**Spreadsheets:** there you write a term once as a formula, and the computer works it out for every number you put in.

In the next lesson, "Solving equations with a balance", you will learn to work backwards step by step.`
  },
  quiz: [
    {
      q: { de: 'Ein Turm besteht aus 7 Würfeln und steht auf dem Tisch. Wie viele Würfelflächen sieht man von allen Seiten und von oben?', zh: '桌上有一座 7 个立方体叠成的塔。从各个侧面和上面一共能看到多少个面？', en: 'A tower of 7 cubes stands on the table. How many cube faces can you see from all sides and from above?' },
      options: [
        { de: '29', zh: '29', en: '29' },
        { de: '35', zh: '35', en: '35' },
        { de: '28', zh: '28', en: '28' }
      ],
      answer: 0,
      explain: { de: '4 · 7 + 1 = 29. Bei 28 fehlt die Deckfläche, bei 35 wurde für jeden Würfel eine Deckfläche gezählt.', zh: '4 · 7 + 1 = 29。28 漏掉了顶面；35 是给每个立方体都算了一个顶面。', en: '4 · 7 + 1 = 29. With 28 the top face is missing; with 35 a top face was counted for every cube.' }
    },
    {
      q: { de: 'Eine gerade, lückenlose Reihe aus Würfeln auf dem Tisch hat 35 sichtbare Flächen. Wie viele Würfel sind es?', zh: '桌上一排紧挨着、摆成直线的立方体有 35 个可见面。一共有几个立方体？', en: 'A straight row of cubes on the table, with no gaps, has 35 visible faces. How many cubes are there?' },
      options: [
        { de: '11', zh: '11', en: '11' },
        { de: '12', zh: '12', en: '12' },
        { de: '13', zh: '13', en: '13' }
      ],
      answer: 0,
      explain: { de: '3n + 2 = 35, also 3n = 33 und n = 11.', zh: '3n + 2 = 35，所以 3n = 33，n = 11。', en: '3n + 2 = 35, so 3n = 33 and n = 11.' }
    },
    {
      q: { de: '6 quadratische Tische stehen lückenlos in einer geraden Reihe. An jeder freien Tischseite steht genau ein Stuhl. Wie viele Stühle sind es?', zh: '6 张正方形桌子紧挨着排成一条直线。每条空着的桌边正好放一把椅子。一共有几把椅子？', en: '6 square tables stand in a straight row with no gaps. There is exactly one chair at every free table side. How many chairs are there?' },
      options: [
        { de: '14', zh: '14', en: '14' },
        { de: '24', zh: '24', en: '24' },
        { de: '12', zh: '12', en: '12' }
      ],
      answer: 0,
      explain: { de: '2 · 6 + 2 = 14: je 6 Stühle an den beiden langen Seiten und 2 an den Enden.', zh: '2 · 6 + 2 = 14：两条长边各 6 把，两端共 2 把。', en: '2 · 6 + 2 = 14: 6 chairs on each long side and 2 at the ends.' }
    }
  ],
  ledger: [
    { v: 13, calc: () => 4 * 3 + 1, note: 'tower n=3' },
    { v: 21, calc: () => 4 * 5 + 1, note: 'tower n=5' },
    { v: 41, calc: () => 4 * 10 + 1, note: 'tower n=10' },
    { v: 26, calc: () => 3 * 8 + 2, note: 'row n=8' },
    { v: 5, calc: () => 4 * 1 + 1, note: 'tower and row n=1' },
    { v: 11, calc: () => 3 * 3 + 2, note: 'row n=3' },
    { v: 17, calc: () => 3 * 5 + 2, note: 'row n=5' },
    { v: 33, calc: () => 4 * 8 + 1, note: 'tower n=8' },
    { v: 32, calc: () => 3 * 10 + 2, note: 'row n=10' },
    { v: 4, calc: () => 5 - 1, note: 'net new faces, tower' },
    { v: 3, calc: () => 4 - 1, note: 'net new faces, row' },
    { v: 81, calc: () => 4 * 20 + 1, note: 'tower n=20' },
    { v: 62, calc: () => 3 * 20 + 2, note: 'row n=20' },
    { v: 40, calc: () => 41 - 1, note: 'solving 4n+1=41' },
    { v: 10, calc: () => 40 / 4, note: 'n for 41' },
    { v: 15, calc: () => 5 * 3, note: 'wrong 5n' },
    { v: 42, calc: () => 2 * 21, note: 'wrong doubling' },
    { v: 29, calc: () => 4 * 7 + 1, note: 'quiz 1' },
    { v: 35, calc: () => 5 * 7, note: 'quiz 1 wrong; also quiz 2 given 3*11+2' },
    { v: 28, calc: () => 4 * 7, note: 'quiz 1 wrong' },
    { v: 33, calc: () => 35 - 2, note: 'quiz 2' },
    { v: 11, calc: () => (35 - 2) / 3, note: 'quiz 2' },
    { v: 14, calc: () => 2 * 6 + 2, note: 'quiz 3' },
    { v: 24, calc: () => 4 * 6, note: 'quiz 3 wrong' },
    { v: 20, calc: () => 20, note: 'example input n' },
    { v: 18, calc: () => 6 * 3, note: 'all faces of 3 cubes' },
    { v: 4, calc: () => 2 * (3 - 1), note: 'hidden at joins, n=3' },
    { v: 13, calc: () => 18 - 4 - 1, note: 'cross-check tower n=3' },
    { v: 11, calc: () => 18 - 4 - 3, note: 'cross-check row n=3' }
  ]
});
