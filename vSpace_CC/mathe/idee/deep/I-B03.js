/* I-B03 · Wissen: Quadrat- und Kubikwurzel am Würfel / 从正方体认识平方根和立方根 / Square and cube roots with the cube */
Lab.deep({
  id: 'I-B03',
  lead: {
    de: 'Beim Wurzelziehen rechnest du rückwärts: Du kennst die Fläche eines Quadrats oder das [[volumen|Volumen]] eines Würfels und suchst die Seitenlänge. Die [[quadratwurzel]] √A gehört zum Quadrat, die [[kubikwurzel]] ∛V zum Würfel.',
    zh: '开方就是倒着算：已知正方形的面积或正方体的[[volumen]]，求边长。[[quadratwurzel]] √A 对应正方形，[[kubikwurzel]] ∛V 对应正方体。',
    en: 'Taking a root means working backwards: you know the area of a square or the [[volumen]] of a cube and look for the side length. The [[quadratwurzel|square root]] √A belongs to the square, the [[kubikwurzel|cube root]] ∛V to the cube.'
  },
  seen: {
    de: `Am Anfang stand ein Würfel mit 3 cm Kantenlänge. Er besteht aus 27 Würfelchen zu 1 cm³, also ist V = 3³ = 27 cm³ und umgekehrt ∛27 = 3.

Beim Quadrat hast du den Schieber **Seitenlänge a** auf 7 cm gestellt und 49 cm² erhalten. Im Diagramm kannst du das auch rückwärts lesen: von der Fläche links waagrecht zur Kurve und dann senkrecht hinunter zu a.

Dann war ein Würfel mit verdoppelter Kante an der Reihe: 2 cm ergeben 8 cm³, 4 cm ergeben 64 cm³.

Danach hast du die Würfel mit 125 cm³ und 1000 cm³ gefunden und dich an 200 cm³ herangetastet. Diese Werte zeigt das Labor dazu:

<table><tr><th>a</th><th>V = a³</th></tr><tr><td>5 cm</td><td>125 cm³</td></tr><tr><td>10 cm</td><td>1000 cm³</td></tr><tr><td>5,8 cm</td><td>195,1 cm³</td></tr><tr><td>5,9 cm</td><td>205,4 cm³</td></tr></table>`,
    zh: `一开始是一个棱长 3 cm 的正方体。它由 27 个 1 cm³ 的小正方体组成，所以 V = 3³ = 27 cm³，反过来 ∛27 = 3。

对于正方形，你把**边长 a** 的滑块调到 7 cm，得到 49 cm²。在图表里也可以倒着读：从左边的面积值水平走到曲线，再竖直向下找到 a。

接着是棱长加倍的正方体：2 cm 对应 8 cm³，4 cm 对应 64 cm³。

然后你找到了 125 cm³ 和 1000 cm³ 的正方体，并一步步逼近 200 cm³。实验室里显示的相应数值是：

<table><tr><th>a</th><th>V = a³</th></tr><tr><td>5 cm</td><td>125 cm³</td></tr><tr><td>10 cm</td><td>1000 cm³</td></tr><tr><td>5.8 cm</td><td>195.1 cm³</td></tr><tr><td>5.9 cm</td><td>205.4 cm³</td></tr></table>`,
    en: `At the start there was a cube with an edge of 3 cm. It is made of 27 small cubes of 1 cm³, so V = 3³ = 27 cm³ and, the other way round, ∛27 = 3.

For the square you set the slider **Side length a** to 7 cm and got 49 cm². In the diagram you can also read this backwards: from the area on the left go across to the curve and then straight down to a.

Next came a cube with a doubled edge: 2 cm gives 8 cm³, 4 cm gives 64 cm³.

After that you found the cubes with 125 cm³ and 1000 cm³ and felt your way towards 200 cm³. These are the values the lab shows:

<table><tr><th>a</th><th>V = a³</th></tr><tr><td>5 cm</td><td>125 cm³</td></tr><tr><td>10 cm</td><td>1000 cm³</td></tr><tr><td>5.8 cm</td><td>195.1 cm³</td></tr><tr><td>5.9 cm</td><td>205.4 cm³</td></tr></table>`
  },
  why: {
    de: `**Was heißt „rückgängig machen“?** Quadrieren führt von 7 zu 49, die Quadratwurzel führt von 49 wieder zu 7. Ebenso führt „hoch drei“ von 5 zu 125 und die Kubikwurzel zurück. Prüfen kannst du eine Wurzel deshalb immer, indem du sie wieder potenzierst. Zwar ist auch (−7)² = 49, aber mit √49 ist stets nur die Zahl gemeint, die nicht negativ ist, also 7.

**Warum gibt es nur eine passende Kante?** Macht man die Kante länger, wird der Würfel in alle Richtungen größer, das Volumen wächst also immer mit. Zwei verschiedene Kanten können deshalb nie dasselbe Volumen haben. Darum steigt die Kurve im Diagramm immer an, und zu jedem V gehört genau ein a. Beim Quadrat ist es genauso.

**Warum gibt doppelte Kante achtfaches Volumen?** Nimm würfelförmige Bauklötze: Für einen Würfel, dessen Kante doppelt so lang wie die eines Klotzes ist, brauchst du 2 Klötze in der Länge, 2 in der Breite und 2 in der Höhe, zusammen 2 · 2 · 2 = 8. Allgemein gilt (2a)³ = 2a · 2a · 2a = 8a³. Ein Quadrat mit doppelter Seite besteht dagegen nur aus 4 kleinen Quadraten.

**Warum klappt das Einschachteln?** 5,8³ ist kleiner als 200 und 5,9³ ist größer. Weil eine längere Kante immer mehr Volumen gibt, muss die gesuchte Kante zwischen 5,8 cm und 5,9 cm liegen. Mit dem Taschenrechner geht es eine Stelle weiter: 5,84³ ≈ 199,2 und 5,85³ ≈ 200,2. Also liegt ∛200 zwischen 5,84 und 5,85. So kannst du Stelle für Stelle genauer werden.`,
    zh: `**什么叫“逆运算”？** 平方把 7 变成 49，平方根再把 49 变回 7。同样，立方把 5 变成 125，立方根再变回来。所以要检验一个根，只要把它再乘方一次。虽然 (−7)² 也等于 49，但 √49 总是只表示那个非负的数，也就是 7。

**为什么只有一个棱长符合？** 棱长变长，正方体在各个方向都变大，所以体积总是跟着增大。因此两个不同的棱长绝不会得到同一个体积。所以图表里的曲线一直上升，每个 V 恰好对应一个 a。正方形也是一样。

**为什么棱长加倍，体积变成八倍？** 想一想正方体积木：要搭一个棱长是一块积木两倍的大正方体，长要放 2 块，宽要放 2 块，高也要放 2 块，一共 2 · 2 · 2 = 8 块。一般地，(2a)³ = 2a · 2a · 2a = 8a³。而边长加倍的正方形只由 4 个小正方形组成。

**为什么夹逼法行得通？** 5.8³ 比 200 小，5.9³ 比 200 大。因为棱长越长体积越大，所要找的棱长一定在 5.8 cm 和 5.9 cm 之间。用计算器可以再多算一位：5.84³ ≈ 199.2，5.85³ ≈ 200.2。所以 ∛200 在 5.84 和 5.85 之间。这样可以一位一位地越算越精确。`,
    en: `**What does "undoing" mean?** Squaring leads from 7 to 49, and the square root leads from 49 back to 7. In the same way cubing leads from 5 to 125 and the cube root leads back. So you can always check a root by raising it to the power again. It is true that (−7)² = 49 as well, but √49 always means only the number that is not negative, i.e. 7.

**Why is there only one edge that fits?** If you make the edge longer, the cube gets bigger in every direction, so the volume always grows with it. Two different edges can therefore never give the same volume. That is why the curve in the diagram always rises, and each V belongs to exactly one a. The square works the same way.

**Why does double the edge give eight times the volume?** Take cube-shaped building blocks: for a cube with an edge twice as long as that of one block you need 2 blocks in length, 2 in width and 2 in height, so 2 · 2 · 2 = 8 altogether. In general (2a)³ = 2a · 2a · 2a = 8a³. A square with double the side, however, consists of only 4 small squares.

**Why does narrowing down work?** 5.8³ is less than 200 and 5.9³ is more. Because a longer edge always gives more volume, the edge you want must lie between 5.8 cm and 5.9 cm. With a calculator you can go one digit further: 5.84³ ≈ 199.2 and 5.85³ ≈ 200.2. So ∛200 lies between 5.84 and 5.85. In this way you get more precise digit by digit.`
  },
  formula: {
    intro: {
      de: 'Jede Wurzel wird durch eine Potenz erklärt. Seitenlängen sind nie negativ, darum ist hier a ≥ 0.',
      zh: '每一种根都是用乘方来定义的。边长不会是负数，所以这里 a ≥ 0。',
      en: 'Each root is defined by a power. Side lengths are never negative, so here a ≥ 0.'
    },
    eq: '√A = a ⇔ a² = A    ∛V = a ⇔ a³ = V',
    read: {
      de: 'Wurzel aus A gleich a heißt: a hoch zwei ist A. Kubikwurzel aus V gleich a heißt: a hoch drei ist V.',
      zh: '根号 A 等于 a，意思是 a 的平方是 A。三次根号 V 等于 a，意思是 a 的立方是 V。',
      en: 'The square root of A equals a means: a squared is A. The cube root of V equals a means: a cubed is V.'
    },
    symbols: [
      ['a', { de: 'Seite des Quadrats bzw. Kante des Würfels, z. B. in cm', zh: '正方形的边长或正方体的棱长，例如用 cm 作单位', en: 'side of the square or edge of the cube, e.g. in cm' }],
      ['A', { de: 'Flächeninhalt des Quadrats, z. B. in cm²', zh: '正方形的面积，例如用 cm² 作单位', en: 'area of the square, e.g. in cm²' }],
      ['V', { de: 'Volumen des Würfels, z. B. in cm³', zh: '正方体的体积，例如用 cm³ 作单位', en: 'volume of the cube, e.g. in cm³' }]
    ],
    example: {
      de: `Quadrat: √49 = 7, denn 7² = 49. Die Seite ist 7 cm lang.

Würfel: ∛1000 = 10, denn 10³ = 1000. Ein Liter passt genau in einen Würfel mit 10 cm Kantenlänge (innen gemessen).

Ohne glattes Ergebnis: ∛200 ≈ 5,848.`,
      zh: `正方形：√49 = 7，因为 7² = 49。边长是 7 cm。

正方体：∛1000 = 10，因为 10³ = 1000。一升液体正好装进一个内部棱长 10 cm 的正方体。

结果不是整数时：∛200 ≈ 5.848。`,
      en: `Square: √49 = 7, because 7² = 49. The side is 7 cm long.

Cube: ∛1000 = 10, because 10³ = 1000. One litre fits exactly into a cube with an inner edge of 10 cm.

Without a neat result: ∛200 ≈ 5.848.`
    }
  },
  mistakes: [
    {
      claim: { de: '„√49 ist die Hälfte von 49.“', zh: '“√49 就是 49 的一半。”', en: '"√49 is half of 49."' },
      fix: {
        de: 'Gesucht ist die Zahl, die **mit sich selbst** malgenommen 49 ergibt. Die Hälfte ist 24,5, aber 24,5² = 600,25. Richtig ist √49 = 7.',
        zh: '要找的是**自己乘自己**等于 49 的数。一半是 24.5，但 24.5² = 600.25。正确答案是 √49 = 7。',
        en: 'You need the number that gives 49 when multiplied **by itself**. Half is 24.5, but 24.5² = 600.25. Correct is √49 = 7.'
      }
    },
    {
      claim: { de: '„∛64 = 8, weil 8 · 8 = 64.“', zh: '“∛64 = 8，因为 8 · 8 = 64。”', en: '"∛64 = 8, because 8 · 8 = 64."' },
      fix: {
        de: 'Das ist die Quadratwurzel: √64 = 8. Bei der Kubikwurzel stehen **drei** gleiche Faktoren: 4 · 4 · 4 = 64, also ∛64 = 4.',
        zh: '那是平方根：√64 = 8。立方根要有**三个**相同的因数：4 · 4 · 4 = 64，所以 ∛64 = 4。',
        en: 'That is the square root: √64 = 8. A cube root needs **three** equal factors: 4 · 4 · 4 = 64, so ∛64 = 4.'
      }
    },
    {
      claim: { de: '„Für doppeltes Volumen braucht man die doppelte Kante.“', zh: '“要体积加倍，棱长就要加倍。”', en: '"For double the volume you need double the edge."' },
      fix: {
        de: 'Doppelte Kante gibt schon das 8-fache Volumen. Vom 8-cm³-Würfel zum 16-cm³-Würfel wächst die Kante nur von 2 cm auf ∛16 ≈ 2,5 cm.',
        zh: '棱长加倍，体积已经是 8 倍了。从 8 cm³ 的正方体到 16 cm³ 的正方体，棱长只从 2 cm 增加到 ∛16 ≈ 2.5 cm。',
        en: 'Double the edge already gives 8 times the volume. From the 8 cm³ cube to a 16 cm³ cube the edge only grows from 2 cm to ∛16 ≈ 2.5 cm.'
      }
    }
  ],
  life: {
    de: `**Garten und Bau:** Ein quadratisches Grundstück mit 400 m² hat 20 m lange Seiten, denn √400 = 20. Ein Zaun rundherum ist also 80 m lang (ohne Abzug für ein Tor).

**Gefäße:** Ein würfelförmiger Tank, der 1000 Liter fasst, hat 1 m³ Inhalt. Wegen ∛1 = 1 ist seine Kante innen 1 m lang.

Nicht jede Wurzel geht so glatt auf. Wie man sie geschickt und schnell annähert, zeigt die nächste Lektion „Das Heron-Verfahren: aus dem Rechteck wird ein Quadrat“.`,
    zh: `**花园和建筑：** 一块 400 m² 的正方形土地，因为 √400 = 20，所以边长是 20 m。所以四周的篱笆长 80 m（不扣除大门）。

**容器：** 能装 1000 升的正方体水箱，容积是 1 m³。因为 ∛1 = 1，所以它内部的棱长是 1 m。

并不是每个根都能开得这么整齐。怎样又巧又快地逼近它，下一课“希罗法：长方形变成正方形”会告诉你。`,
    en: `**Gardens and building:** a square plot of 400 m² has sides of 20 m, because √400 = 20. So a fence all round is 80 m long (not allowing for a gate).

**Containers:** a cube-shaped tank that holds 1000 litres has a capacity of 1 m³. Since ∛1 = 1, its inner edge is 1 m long.

Not every root comes out so neatly. How to approach it cleverly and quickly is shown in the next lesson, "Heron’s method: the rectangle becomes a square".`
  },
  quiz: [
    {
      q: { de: 'Ein Würfel hat das Volumen 216 cm³. Wie lang ist seine Kante?', zh: '一个正方体体积为 216 cm³。它的棱长是多少？', en: 'A cube has a volume of 216 cm³. How long is its edge?' },
      options: [
        { de: '6 cm', zh: '6 cm', en: '6 cm' },
        { de: '72 cm', zh: '72 cm', en: '72 cm' },
        { de: '36 cm', zh: '36 cm', en: '36 cm' }
      ],
      answer: 0,
      explain: { de: '6 · 6 · 6 = 216, also ∛216 = 6. Teilen durch 3 (72) ist keine Wurzel.', zh: '6 · 6 · 6 = 216，所以 ∛216 = 6。除以 3（得 72）并不是开方。', en: '6 · 6 · 6 = 216, so ∛216 = 6. Dividing by 3 (giving 72) is not taking a root.' }
    },
    {
      q: { de: 'Zwischen welchen ganzen Zahlen liegt ∛100?', zh: '∛100 在哪两个整数之间？', en: 'Between which whole numbers does ∛100 lie?' },
      options: [
        { de: 'zwischen 4 und 5', zh: '4 和 5 之间', en: 'between 4 and 5' },
        { de: 'zwischen 9 und 11', zh: '9 和 11 之间', en: 'between 9 and 11' },
        { de: 'zwischen 33 und 34', zh: '33 和 34 之间', en: 'between 33 and 34' }
      ],
      answer: 0,
      explain: { de: '4³ = 64 und 5³ = 125. Weil 100 dazwischen liegt, liegt ∛100 zwischen 4 und 5.', zh: '4³ = 64，5³ = 125。100 在它们之间，所以 ∛100 在 4 和 5 之间。', en: '4³ = 64 and 5³ = 125. Since 100 lies in between, ∛100 lies between 4 and 5.' }
    },
    {
      q: { de: 'Ein Quadrat soll den 4-fachen Flächeninhalt bekommen. Was passiert mit der Seitenlänge?', zh: '要让一个正方形的面积变为原来的 4 倍，边长会怎样？', en: 'A square is to get 4 times its area. What happens to the side length?' },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Sie vervierfacht sich.', zh: '变为原来的四倍。', en: 'It becomes four times as long.' },
        { de: 'Sie wird sechzehnmal so lang.', zh: '变为原来的十六倍。', en: 'It becomes sixteen times as long.' }
      ],
      answer: 0,
      explain: { de: '(2a)² = 4a². Die doppelte Seite gibt also genau die 4-fache Fläche.', zh: '(2a)² = 4a²。所以边长 2 倍时，面积正好是 4 倍。', en: '(2a)² = 4a². So double the side gives exactly 4 times the area.' }
    }
  ],
  ledger: [
    { v: 27, calc: () => 3 ** 3, note: 'V at a = 3' },
    { v: 49, calc: () => 7 ** 2, note: 'A at a = 7' },
    { v: 7, calc: () => Math.sqrt(49), note: 'root of 49' },
    { v: 8, calc: () => 2 ** 3, note: 'V at a = 2' },
    { v: 64, calc: () => 4 ** 3, note: 'V at a = 4' },
    { v: 125, calc: () => 5 ** 3, note: 'V at a = 5' },
    { v: 1000, calc: () => 10 ** 3, note: 'V at a = 10' },
    { v: 195.1, calc: () => 5.8 ** 3, approx: true, note: 'sim rounds to 1 decimal' },
    { v: 205.4, calc: () => 5.9 ** 3, approx: true, note: 'sim rounds to 1 decimal' },
    { v: 199.2, calc: () => 5.84 ** 3, approx: true, note: 'calculator step' },
    { v: 200.2, calc: () => 5.85 ** 3, approx: true, note: 'calculator step' },
    { v: 5.848, calc: () => Math.cbrt(200), approx: true, note: 'cube root of 200' },
    { v: 24.5, calc: () => 49 / 2, note: 'wrong: half' },
    { v: 600.25, calc: () => 24.5 ** 2, note: 'check of wrong idea' },
    { v: 16, calc: () => 2 * 8, note: 'double volume' },
    { v: 2.5, calc: () => Math.cbrt(16), approx: true, note: 'cube root of 16' },
    { v: 20, calc: () => Math.sqrt(400), note: 'square plot side' },
    { v: 80, calc: () => 4 * 20, note: 'fence length' },
    { v: 6, calc: () => Math.cbrt(216), note: 'quiz 1' },
    { v: 72, calc: () => 216 / 3, note: 'quiz 1 wrong option' },
    { v: 200, calc: () => 200, note: 'target volume' },
    { v: 5.8, calc: () => 5.8, note: 'edge tried' },
    { v: 5.9, calc: () => 5.9, note: 'edge tried' },
    { v: 5.84, calc: () => 5.84, note: 'calculator step' },
    { v: 5.85, calc: () => 5.85, note: 'calculator step' },
    { v: 400, calc: () => 400, note: 'plot area' },
    { v: 216, calc: () => 6 ** 3, note: 'quiz 1' },
    { v: 36, calc: () => 216 / 6, note: 'quiz 1 wrong option' },
    { v: 100, calc: () => 100, note: 'quiz 2' },
    { v: 33, calc: () => Math.floor(100 / 3), note: 'quiz 2 wrong option' },
    { v: 34, calc: () => Math.ceil(100 / 3), note: 'quiz 2 wrong option' }
  ]
});
