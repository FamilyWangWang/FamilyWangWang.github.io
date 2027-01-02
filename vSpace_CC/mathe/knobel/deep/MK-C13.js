/* MK-C13 · Wissen: Pythagoreische Tripel: ein Rezept für alle rechten Winkel aus ganzen Zahlen */
Lab.deep({
  id: 'MK-C13',
  lead: {
    de: '3, 4, 5 kennt jeder. Aber wie findet man weitere, und wie weiß man, dass keines fehlt? Gerade und ungerade sowie ein wenig Teilbarkeit genügen für die ganze Antwort.',
    zh: '3、4、5 人人都知道。但是怎样找到更多的，又怎样知道一个都没有漏掉？只要用奇偶性和一点整除知识，就能得到完整的答案。',
    en: 'Everybody knows 3, 4, 5. But how do you find more, and how do you know that none is missing? Even and odd and a little divisibility are enough for the whole answer.'
  },
  seen: {
    de: '<table><tr><th>m und n</th><th>m² − n²</th><th>2mn</th><th>m² + n²</th><th>gemeinsamer Teiler</th></tr><tr><td>2 und 1</td><td>3</td><td>4</td><td>5</td><td>1</td></tr><tr><td>3 und 2</td><td>5</td><td>12</td><td>13</td><td>1</td></tr><tr><td>4 und 1</td><td>15</td><td>8</td><td>17</td><td>1</td></tr><tr><td>3 und 1</td><td>8</td><td>6</td><td>10</td><td>2</td></tr><tr><td>6 und 3</td><td>27</td><td>36</td><td>45</td><td>9</td></tr></table>',
    zh: '<table><tr><th>m 和 n</th><th>m² − n²</th><th>2mn</th><th>m² + n²</th><th>公因数</th></tr><tr><td>2 和 1</td><td>3</td><td>4</td><td>5</td><td>1</td></tr><tr><td>3 和 2</td><td>5</td><td>12</td><td>13</td><td>1</td></tr><tr><td>4 和 1</td><td>15</td><td>8</td><td>17</td><td>1</td></tr><tr><td>3 和 1</td><td>8</td><td>6</td><td>10</td><td>2</td></tr><tr><td>6 和 3</td><td>27</td><td>36</td><td>45</td><td>9</td></tr></table>',
    en: '<table><tr><th>m and n</th><th>m² − n²</th><th>2mn</th><th>m² + n²</th><th>common divisor</th></tr><tr><td>2 and 1</td><td>3</td><td>4</td><td>5</td><td>1</td></tr><tr><td>3 and 2</td><td>5</td><td>12</td><td>13</td><td>1</td></tr><tr><td>4 and 1</td><td>15</td><td>8</td><td>17</td><td>1</td></tr><tr><td>3 and 1</td><td>8</td><td>6</td><td>10</td><td>2</td></tr><tr><td>6 and 3</td><td>27</td><td>36</td><td>45</td><td>9</td></tr></table>'
  },
  why: {
    de: '**Warum hat der Rahmen 2b + 1 Platten?** Das große Quadrat hat (b + 1)² Platten, das kleine b². Der Unterschied ist (b + 1)² − b² = 2b + 1. Ist diese Zahl selbst ein Quadrat a², so steht dort a² + b² = (b + 1)².\n\n**Warum gibt es unendlich viele Tripel?** Jede ungerade Zahl ab 3 ist als a geeignet. Ihr Quadrat ist ungerade, also ist a² − 1 gerade und b = (a² − 1) : 2 eine ganze Zahl. Für a = 9 kommt 9, 40, 41 heraus.\n\n**Warum stimmt das Rezept mit m und n immer?** Rechne beide Quadrate aus: (m² − n²)² = m⁴ − 2m²n² + n⁴, und (2mn)² = 4m²n². Zusammen ergibt das m⁴ + 2m²n² + n⁴ = (m² + n²)². Es ist keine Zufallsrechnung, sondern eine binomische Formel.\n\n**Warum müssen m und n verschieden gerade sein?** Sind beide ungerade, so sind m² und n² ungerade. Summe und Differenz sind dann gerade, 2mn sowieso. Alle Seiten lassen sich halbieren. Sind beide gerade, gilt das erst recht.\n\n**Warum bleibt sonst kein gemeinsamer Teiler?** Angenommen, eine Primzahl p teilt m² − n² und m² + n². Dann teilt sie auch die Summe 2m² und die Differenz 2n². Ist genau eine der beiden Zahlen gerade, so ist m² + n² ungerade, und p ist nicht 2. Also teilt p sowohl m als auch n. Das geht nicht, wenn die beiden teilerfremd sind.\n\n**Warum erhält man so wirklich alle?** Nimm ein Tripel a, b, c ohne gemeinsamen Teiler.\n\n1. Nicht beide Katheten sind gerade, sonst wäre es auch c. Nicht beide sind ungerade: Das Quadrat einer ungeraden Zahl hat bei 4 den Rest 1, dann hätte c² den Rest 2. Den hat kein Quadrat. Also ist genau eine gerade, sagen wir b.\n2. Schreibe b² = c² − a² = (c − a) · (c + a). Beide Faktoren sind gerade. Halbiert man sie, steht dort (b : 2)² = (c − a) : 2 · (c + a) : 2.\n3. Diese beiden Hälften sind teilerfremd, denn ein gemeinsamer Teiler würde auch ihre Summe c und ihre Differenz a teilen.\n4. Ist ein Produkt teilerfremder Zahlen ein Quadrat, so ist **jeder** Faktor ein Quadrat. Nenne sie n² und m². Dann ist c = m² + n², a = m² − n² und b = 2mn.\n\n**Wie kommt man auf so ein Rezept?** Teile a² + b² = c² durch c². Dann steht dort (a/c)² + (b/c)² = 1. Ein Tripel ist also ein Punkt mit Brüchen als Koordinaten auf dem Kreis mit Radius 1. Nun zieht man vom Punkt (−1 | 0) aus eine Gerade mit der Steigung n/m. Sie trifft den Kreis noch einmal, und zwar im Punkt mit den Koordinaten (m² − n²)/(m² + n²) und 2mn/(m² + n²). Jeder Bruch als Steigung liefert so ein Tripel. Aus einer Frage über ganze Zahlen ist eine Frage über Geraden und Kreise geworden.\n\n**Warum ist die Fläche immer durch 6 teilbar?** Für das Rezept ist die Fläche m · n · (m − n) · (m + n). Ist m oder n gerade, steckt eine 2 darin. Sind beide ungerade, ist m − n gerade. Ist m oder n durch 3 teilbar, steckt eine 3 darin. Haben beide denselben Rest bei 3, so ist m − n durch 3 teilbar. Sind die Reste 1 und 2, so ist es m + n. Also teilt 6 die Fläche, und bei jedem Vielfachen des Dreiecks erst recht.\n\n**Musterlösung: eine Kathete 15.** „Finde alle rechtwinkligen Dreiecke mit ganzzahligen Seiten und einer Kathete 15. Es ist 225 = c² − b² = (c − b) · (c + b), und c − b ist kleiner als c + b. Die Zerlegungen sind 1 · 225, 3 · 75, 5 · 45 und 9 · 25. Die Summe beider Faktoren ist 2c, die Differenz ist 2b. Das ergibt (b, c) = (112, 113), (36, 39), (20, 25) und (8, 17). Es gibt also genau vier solche Dreiecke.“\n\nDer Trick dieser Lösung: Aus einer Gleichung mit Quadraten wird ein Produkt, und ein Produkt hat nur endlich viele Zerlegungen.',
    zh: '**为什么边框有 2b + 1 块？** 大正方形有 (b + 1)² 块，小的有 b² 块。相差 (b + 1)² − b² = 2b + 1。如果这个数本身是平方数 a²，就得到 a² + b² = (b + 1)²。\n\n**为什么有无穷多组？** 从 3 起的每个奇数都可以作 a。它的平方是奇数，所以 a² − 1 是偶数，b = (a² − 1) ÷ 2 是整数。a = 9 时得到 9、40、41。\n\n**为什么 m、n 的配方总是对的？** 把两个平方算出来：(m² − n²)² = m⁴ − 2m²n² + n⁴，(2mn)² = 4m²n²。加起来是 m⁴ + 2m²n² + n⁴ = (m² + n²)²。这不是巧合，而是完全平方公式。\n\n**为什么 m 和 n 必须一奇一偶？** 如果都是奇数，m² 和 n² 都是奇数，和与差都是偶数，2mn 本来就是偶数。三边都能除以 2。如果都是偶数，就更是如此。\n\n**为什么其他情况没有公因数？** 假设质数 p 同时整除 m² − n² 和 m² + n²。那么它也整除和 2m² 与差 2n²。两数恰好一奇一偶时，m² + n² 是奇数，所以 p 不是 2。于是 p 同时整除 m 和 n。两数互质时这不可能。\n\n**为什么这样真的得到了全部？** 取一组没有公因数的 a、b、c。\n\n1. 两条直角边不会都是偶数，否则 c 也是偶数。也不会都是奇数：奇数的平方除以 4 余 1，那么 c² 就余 2，而没有平方数余 2。所以恰好一条是偶数，设为 b。\n2. 写成 b² = c² − a² = (c − a) × (c + a)。两个因数都是偶数。各取一半，得 (b ÷ 2)² = (c − a) ÷ 2 × (c + a) ÷ 2。\n3. 这两个一半互质，因为公因数也会整除它们的和 c 与差 a。\n4. 互质的数相乘得平方数时，**每个**因数都是平方数。把它们叫作 n² 和 m²。于是 c = m² + n²，a = m² − n²，b = 2mn。\n\n**怎么想到这个配方的？** 把 a² + b² = c² 两边除以 c²，得 (a/c)² + (b/c)² = 1。所以一组勾股数就是半径为 1 的圆上一个坐标为分数的点。现在从点 (−1 | 0) 引一条斜率为 n/m 的直线。它与圆再交于一点，坐标是 (m² − n²)/(m² + n²) 和 2mn/(m² + n²)。每个分数斜率都这样给出一组勾股数。关于整数的问题，变成了关于直线和圆的问题。\n\n**为什么面积总能被 6 整除？** 用配方得到的面积是 m × n × (m − n) × (m + n)。如果 m 或 n 是偶数，其中就有因数 2。如果都是奇数，m − n 是偶数。如果 m 或 n 能被 3 整除，其中就有因数 3。如果两者除以 3 余数相同，m − n 能被 3 整除。如果余数是 1 和 2，m + n 能被 3 整除。所以 6 整除面积，对三角形的整数倍放大更是如此。\n\n**标准解答：一条直角边是 15。** “求所有边长为整数、一条直角边是 15 的直角三角形。225 = c² − b² = (c − b) × (c + b)，而且 c − b 小于 c + b。分解有 1 × 225、3 × 75、5 × 45 和 9 × 25。两个因数的和是 2c，差是 2b。得到 (b, c) = (112, 113)、(36, 39)、(20, 25) 和 (8, 17)。所以恰好有四个这样的三角形。”\n\n这个解法的窍门是：把含平方的等式变成乘积，而乘积只有有限多种分解。',
    en: '**Why does the frame have 2b + 1 tiles?** The large square has (b + 1)² tiles, the small one b². The difference is (b + 1)² − b² = 2b + 1. If this number is a square a² itself, it says a² + b² = (b + 1)².\n\n**Why are there infinitely many triples?** Every odd number from 3 on is suitable as a. Its square is odd, so a² − 1 is even and b = (a² − 1) : 2 is a whole number. For a = 9 the result is 9, 40, 41.\n\n**Why is the recipe with m and n always right?** Work out both squares: (m² − n²)² = m⁴ − 2m²n² + n⁴, and (2mn)² = 4m²n². Together this gives m⁴ + 2m²n² + n⁴ = (m² + n²)². It is no chance calculation but a binomial formula.\n\n**Why must one of m and n be even and the other odd?** If both are odd, m² and n² are odd. Sum and difference are then even, and 2mn is anyway. All sides can be halved. If both are even, this holds all the more.\n\n**Why is there otherwise no common divisor?** Suppose a prime p divides m² − n² and m² + n². Then it also divides the sum 2m² and the difference 2n². If exactly one of the two numbers is even, m² + n² is odd, and p is not 2. So p divides both m and n. That is impossible if the two have no common divisor.\n\n**Why do you really get all of them in this way?** Take a triple a, b, c without a common divisor.\n\n1. Not both legs are even, otherwise c would be too. Not both are odd: the square of an odd number has remainder 1 with 4, so c² would have remainder 2. No square has that. So exactly one is even, let us say b.\n2. Write b² = c² − a² = (c − a) · (c + a). Both factors are even. If you halve them, it says (b : 2)² = (c − a) : 2 · (c + a) : 2.\n3. These two halves have no common divisor, because a common divisor would also divide their sum c and their difference a.\n4. If a product of numbers without common divisor is a square, **each** factor is a square. Call them n² and m². Then c = m² + n², a = m² − n² and b = 2mn.\n\n**How do you arrive at such a recipe?** Divide a² + b² = c² by c². Then it says (a/c)² + (b/c)² = 1. So a triple is a point with fractions as coordinates on the circle with radius 1. Now draw a straight line from the point (−1 | 0) with the slope n/m. It meets the circle once more, at the point with the coordinates (m² − n²)/(m² + n²) and 2mn/(m² + n²). In this way every fraction as a slope delivers a triple. A question about whole numbers has become a question about lines and circles.\n\n**Why is the area always divisible by 6?** For the recipe the area is m · n · (m − n) · (m + n). If m or n is even, it contains a 2. If both are odd, m − n is even. If m or n is divisible by 3, it contains a 3. If both have the same remainder with 3, m − n is divisible by 3. If the remainders are 1 and 2, m + n is. So 6 divides the area, and for every multiple of the triangle all the more.\n\n**Model solution: one leg is 15.** “Find all right-angled triangles with whole-number sides and a leg of 15. We have 225 = c² − b² = (c − b) · (c + b), and c − b is smaller than c + b. The factorisations are 1 · 225, 3 · 75, 5 · 45 and 9 · 25. The sum of the two factors is 2c, the difference is 2b. This gives (b, c) = (112, 113), (36, 39), (20, 25) and (8, 17). So there are exactly four such triangles.”\n\nThe trick of this solution: an equation with squares becomes a product, and a product has only finitely many factorisations.'
  },
  formula: {
    intro: { de: 'Für ganze Zahlen m > n > 0:', zh: '对整数 m > n > 0：', en: 'For whole numbers m > n > 0:' },
    eq: '(m² − n²)² + (2mn)² = (m² + n²)²',
    read: {
      de: 'Das Rezept liefert für jede Wahl von m und n ein rechtwinkliges Dreieck mit ganzen Seiten.',
      zh: '无论怎样选 m 和 n，配方都给出边长为整数的直角三角形。',
      en: 'For every choice of m and n the recipe delivers a right-angled triangle with whole sides.'
    },
    symbols: [
      ['m, n', { de: 'zwei ganze Zahlen, m größer als n', zh: '两个整数，m 大于 n', en: 'two whole numbers, m larger than n' }],
      ['m² − n², 2mn', { de: 'die beiden Katheten', zh: '两条直角边', en: 'the two legs' }],
      ['m² + n²', { de: 'die Hypotenuse', zh: '斜边', en: 'the hypotenuse' }]
    ],
    example: {
      de: 'm = 7, n = 4: 33, 56, 65. Probe: 1089 + 3136 = 4225.',
      zh: 'm = 7，n = 4：33、56、65。验算：1089 + 3136 = 4225。',
      en: 'm = 7, n = 4: 33, 56, 65. Check: 1,089 + 3,136 = 4,225.'
    },
    deeper: {
      de: 'Für Würfelzahlen geht so etwas nicht: a³ + b³ = c³ hat keine Lösung mit positiven ganzen Zahlen, und auch keine höhere Potenz hat eine. Fermat behauptete das im 17. Jahrhundert. Bewiesen hat es Andrew Wiles erst 1995 mit sehr viel moderner Mathematik.',
      zh: '立方数就不行了：a³ + b³ = c³ 没有正整数解，更高次幂也都没有。费马在 17 世纪提出了这个断言，直到 1995 年才由安德鲁·怀尔斯用大量现代数学证明。',
      en: 'With cubes nothing like this works: a³ + b³ = c³ has no solution in positive whole numbers, and neither has any higher power. Fermat claimed this in the 17th century. Andrew Wiles proved it only in 1995, with a great deal of modern mathematics.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Alle Tripel sind Vielfache von 3, 4, 5.“', zh: '“所有勾股数都是 3、4、5 的倍数。”', en: '“All triples are multiples of 3, 4, 5.”' },
      fix: {
        de: '5, 12, 13 ist keines. Es gibt unendlich viele Tripel, die keine Vielfachen voneinander sind.',
        zh: '5、12、13 就不是。互相不成倍数的勾股数有无穷多组。',
        en: '5, 12, 13 is not. There are infinitely many triples that are not multiples of one another.'
      }
    },
    {
      claim: { de: '„Das Rezept liefert direkt jedes Tripel.“', zh: '“配方直接给出每一组勾股数。”', en: '“The recipe delivers every triple directly.”' },
      fix: {
        de: '9, 12, 15 entsteht nicht direkt, denn 15 ist keine Summe aus zwei Quadraten. Man nimmt 3, 4, 5 mal 3.',
        zh: '9、12、15 就不能直接得到，因为 15 不是两个平方数之和。要用 3、4、5 乘 3。',
        en: '9, 12, 15 does not arise directly, because 15 is no sum of two squares. You take 3, 4, 5 times 3.'
      }
    },
    {
      claim: { de: '„Zwei ganze Seiten, dann ist auch die dritte ganz.“', zh: '“两边是整数，第三边也是整数。”', en: '“Two whole sides, then the third is whole too.”' },
      fix: {
        de: 'Mit den Katheten 1 und 1 ist die lange Seite √2. Meistens geht es nicht auf.',
        zh: '直角边是 1 和 1 时，斜边是 √2。多数情况下都不是整数。',
        en: 'With the legs 1 and 1 the long side is √2. Mostly it does not work out.'
      }
    }
  ],
  life: {
    de: '**Eine alte Tontafel:** Die babylonische Tafel Plimpton 322 ist etwa 3800 Jahre alt. Ihre Zahlen gehören zu rechtwinkligen Dreiecken, darunter eines mit den Seiten 12709, 13500 und 18541. Durch Probieren findet man so etwas kaum. Wozu die Tafel diente, ist umstritten.\n\n**Auf der Baustelle:** Wer 3 m und 4 m an zwei Wänden abträgt und 5 m quer misst, prüft den rechten Winkel ohne Winkelmesser. Mit 6, 8 und 10 m wird es genauer.\n\n**Zum Ausprobieren:** Lege mit Plättchen oder Münzen Quadrate und Rahmen. Lege dann die 9 Rahmenteile von b = 4 zu einem 3 · 3-Quadrat um.\n\n**Aufgabe zum Weiterdenken:** Zeige, dass in jedem pythagoreischen Tripel mindestens eine der beiden Katheten durch 3 teilbar ist. Welche Reste kann ein Quadrat beim Teilen durch 3 haben?',
    zh: '**一块古老的泥板：** 巴比伦泥板普林顿 322 号大约有 3800 年的历史。上面的数属于直角三角形，其中一个三边为 12709、13500 和 18541。靠试几乎不可能找到。这块泥板有什么用途，至今有争议。\n\n**在工地上：** 沿两面墙分别量出 3 m 和 4 m，再斜着量出 5 m，就能不用量角器检验直角。用 6、8、10 m 更准确。\n\n**动手试试：** 用小片或硬币摆正方形和边框。再把 b = 4 时的 9 块边框改摆成 3 × 3 的正方形。\n\n**思考题：** 证明：每组勾股数中，两条直角边里至少有一条能被 3 整除。平方数除以 3 可能余几？',
    en: '**An old clay tablet:** the Babylonian tablet Plimpton 322 is about 3800 years old. Its numbers belong to right-angled triangles, among them one with the sides 12,709, 13,500 and 18,541. You would hardly find such a thing by trying. What the tablet was used for is disputed.\n\n**On the building site:** whoever marks off 3 m and 4 m along two walls and measures 5 m across checks the right angle without a protractor. With 6, 8 and 10 m it becomes more accurate.\n\n**Try it yourself:** lay squares and frames with counters or coins. Then relay the 9 frame pieces of b = 4 as a 3 · 3 square.\n\n**A problem to think about:** show that in every Pythagorean triple at least one of the two legs is divisible by 3. Which remainders can a square have when divided by 3?'
  },
  quiz: [
    {
      q: { de: 'Zu welchen m und n gehört das Tripel 21, 20, 29?', zh: '21、20、29 对应哪个 m 和 n？', en: 'To which m and n does the triple 21, 20, 29 belong?' },
      options: [
        { de: 'm = 5, n = 4', zh: 'm = 5，n = 4', en: 'm = 5, n = 4' },
        { de: 'm = 7, n = 3', zh: 'm = 7，n = 3', en: 'm = 7, n = 3' },
        { de: 'm = 5, n = 2', zh: 'm = 5，n = 2', en: 'm = 5, n = 2' }
      ],
      answer: 2,
      explain: { de: '25 + 4 = 29, 25 − 4 = 21, 2 · 5 · 2 = 20.', zh: '25 + 4 = 29，25 − 4 = 21，2 × 5 × 2 = 20。', en: '25 + 4 = 29, 25 − 4 = 21, 2 · 5 · 2 = 20.' }
    },
    {
      q: {
        de: 'Wie viele rechtwinklige Dreiecke mit ganzen Seiten haben eine Kathete der Länge 7?',
        zh: '一条直角边为 7、三边都是整数的直角三角形有几个？',
        en: 'How many right-angled triangles with whole sides have a leg of length 7?'
      },
      options: [{ de: 'genau eines', zh: '恰好一个', en: 'exactly one' }, { de: 'keines', zh: '没有', en: 'none' }, { de: 'unendlich viele', zh: '无穷多个', en: 'infinitely many' }],
      answer: 0,
      explain: {
        de: '49 = 1 · 49 ist die einzige Zerlegung in verschiedene Faktoren: b = 24, c = 25.',
        zh: '49 = 1 × 49 是唯一分成不同因数的方法：b = 24，c = 25。',
        en: '49 = 1 · 49 is the only factorisation into different factors: b = 24, c = 25.'
      }
    },
    {
      q: { de: 'm = 9 und n = 6: Was gilt für die Seiten?', zh: 'm = 9，n = 6：三边有什么性质？', en: 'm = 9 and n = 6: what holds for the sides?' },
      options: [
        { de: 'Sie sind alle ungerade.', zh: '都是奇数。', en: 'They are all odd.' },
        { de: 'Sie sind alle durch 9 teilbar.', zh: '都能被 9 整除。', en: 'They are all divisible by 9.' },
        { de: 'Sie haben keinen gemeinsamen Teiler.', zh: '没有公因数。', en: 'They have no common divisor.' }
      ],
      answer: 1,
      explain: {
        de: '45, 108, 117. Aus dem gemeinsamen Faktor 3 wird beim Quadrieren 9.',
        zh: '45、108、117。公因数 3 平方后成为 9。',
        en: '45, 108, 117. Squaring turns the common factor 3 into 9.'
      }
    }
  ],
  ledger: [
    { v: 40, calc: () => (81 - 1) / 2, note: '' },
    { v: 41, calc: () => 40 + 1, note: '' },
    { v: 112, calc: () => (225 - 1) / 2, note: '' },
    { v: 113, calc: () => (225 + 1) / 2, note: '' },
    { v: 36, calc: () => (75 - 3) / 2, note: '' },
    { v: 39, calc: () => (75 + 3) / 2, note: '' },
    { v: 20, calc: () => (45 - 5) / 2, note: '' },
    { v: 25, calc: () => (45 + 5) / 2, note: '' },
    { v: 8, calc: () => (25 - 9) / 2, note: '' },
    { v: 17, calc: () => (25 + 9) / 2, note: '' },
    { v: 33, calc: () => 49 - 16, note: '' },
    { v: 56, calc: () => 2 * 7 * 4, note: '' },
    { v: 65, calc: () => 49 + 16, note: '' },
    { v: 4225, calc: () => 33 ** 2 + 56 ** 2, note: '' },
    { v: 18541, calc: () => Math.sqrt(12709 ** 2 + 13500 ** 2), note: '' },
    { v: 45, calc: () => 81 - 36, note: '' },
    { v: 108, calc: () => 2 * 9 * 6, note: '' },
    { v: 117, calc: () => 81 + 36, note: '' }
  ]
});
