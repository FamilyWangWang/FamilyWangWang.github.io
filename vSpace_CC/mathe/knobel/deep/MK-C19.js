/* MK-C19 · Wissen: Differenz zweier Quadrate: die nützlichste Formel im Wettbewerb */
Lab.deep({
  id: 'MK-C19',
  lead: {
    de: 'a² − b² = (a − b)(a + b) passt auf eine Zeile. Trotzdem löst sie Aufgaben, bei denen unendlich viele Zahlen in Frage kämen. Ihr Geheimnis liegt in zwei Faktoren, die immer gemeinsam gerade oder gemeinsam ungerade sind.',
    zh: 'a² − b² = (a − b)(a + b) 一行就写完，却能解决那些看似要考虑无穷多个数的题目。秘诀在于两个因数：它们总是同为偶数，或同为奇数。',
    en: 'a² − b² = (a − b)(a + b) fits on one line. Yet it solves problems in which infinitely many numbers would be possible. Its secret lies in two factors that are always both even or both odd.'
  },
  seen: {
    de: '<table><tr><th>Zahl</th><th>Zerlegungen</th><th>als a² − b²</th></tr><tr><td>45</td><td>5 · 9, 3 · 15, 1 · 45</td><td>7² − 2², 9² − 6², 23² − 22²</td></tr><tr><td>24</td><td>4 · 6, 2 · 12</td><td>5² − 1², 7² − 5²</td></tr><tr><td>21</td><td>3 · 7, 1 · 21</td><td>5² − 2², 11² − 10²</td></tr><tr><td>37</td><td>1 · 37</td><td>19² − 18²</td></tr><tr><td>14</td><td>2 · 7, 1 · 14: gemischt</td><td>–</td></tr></table>',
    zh: '<table><tr><th>数</th><th>分解</th><th>写成 a² − b²</th></tr><tr><td>45</td><td>5 · 9, 3 · 15, 1 · 45</td><td>7² − 2², 9² − 6², 23² − 22²</td></tr><tr><td>24</td><td>4 · 6, 2 · 12</td><td>5² − 1², 7² − 5²</td></tr><tr><td>21</td><td>3 · 7, 1 · 21</td><td>5² − 2², 11² − 10²</td></tr><tr><td>37</td><td>1 · 37</td><td>19² − 18²</td></tr><tr><td>14</td><td>2 · 7、1 · 14：一奇一偶</td><td>–</td></tr></table>',
    en: '<table><tr><th>number</th><th>splittings</th><th>as a² − b²</th></tr><tr><td>45</td><td>5 · 9, 3 · 15, 1 · 45</td><td>7² − 2², 9² − 6², 23² − 22²</td></tr><tr><td>24</td><td>4 · 6, 2 · 12</td><td>5² − 1², 7² − 5²</td></tr><tr><td>21</td><td>3 · 7, 1 · 21</td><td>5² − 2², 11² − 10²</td></tr><tr><td>37</td><td>1 · 37</td><td>19² − 18²</td></tr><tr><td>14</td><td>2 · 7, 1 · 14: mixed</td><td>–</td></tr></table>'
  },
  why: {
    de: '**Warum passt der umgelegte Winkel genau?** Der Winkel besteht aus einem breiten Streifen a mal (a − b) und einem kurzen b mal (a − b). Beide sind gleich dick, nämlich a − b. Dreht man den kurzen und setzt ihn an den langen an, entsteht ein Rechteck mit der Länge a + b.\n\n**Warum erhält man a und b als halbe Summe und halbe Differenz?** Nenne die Faktoren p = a − b und q = a + b. Zusammen ergeben sie 2a, ihr Unterschied ist 2b. Also gilt a = (p + q) : 2 und b = (q − p) : 2. Ganze Zahlen entstehen nur, wenn p + q gerade ist.\n\n**Warum müssen beide Faktoren gerade oder beide ungerade sein?** Sie unterscheiden sich um 2b, also um eine gerade Zahl. Sind beide ungerade, ist das Produkt ungerade. Sind beide gerade, steckt in jedem eine 2, und das Produkt ist durch 4 teilbar. Zahlen wie 2, 6, 10 und 14 haben bei 4 den Rest 2. Für sie ist kein Platz.\n\n**Warum geht es bei allen anderen Zahlen?** Jede ungerade Zahl u ist 1 · u. Das gibt zwei benachbarte Quadrate, zum Beispiel 21 = 11² − 10². Eine durch 4 teilbare Zahl 4k ist 2 · 2k. Daraus wird (k + 1)² − (k − 1)². Für 24 ist k = 6, also 7² − 5². Damit ist die Regel in beiden Richtungen bewiesen.\n\n**Warum hat „n² + 24 ist eine Quadratzahl“ nur wenige Lösungen?** Die Abstände zwischen Quadratzahlen wachsen: 1, 3, 5, 7, 9 und so weiter. Für große n ist schon der Schritt von n² zur nächsten Quadratzahl größer als 24. Die Faktorisierung zeigt dasselbe genauer: 24 hat nur vier Zerlegungen in zwei Faktoren, und zwei davon sind gemischt.\n\n**Warum zählt man die Zerlegungen und nicht die Zahlen?** Jede erlaubte Zerlegung liefert genau ein Paar. Eine ungerade Zahl mit acht Teilern hat vier Zerlegungen, also vier Darstellungen. Die Aufgabe „Wie viele Lösungen?“ wird dadurch zu „Wie viele Teiler?“. Bei Quadratzahlen entsteht zusätzlich eine Darstellung mit b = 0. Ob sie zählt, entscheidet der Aufgabentext.\n\n**Was tun, wenn die Gleichung noch keine Differenz zweier Quadrate ist?** Dann hilft die quadratische Ergänzung. Aus n² + 10n macht man (n + 5)² − 25. Plötzlich stehen dort zwei Quadrate, und der bekannte Weg ist frei. Dieser Umbau ist der häufigste Zwischenschritt in Aufgaben der zweiten Runden.\n\n**Warum reicht ein einziges Gegenbeispiel nicht für „nie“?** Dass 14 nicht geht, sieht man durch Probieren aller Zerlegungen. Dass keine Zahl mit Rest 2 geht, sind unendlich viele Aussagen auf einmal. Dafür braucht man das Argument mit gerade und ungerade.\n\n**Wie erkennt man die Formel in einer verkleideten Aufgabe?** Achte auf zwei Quadrate mit einem Minus dazwischen, auch wenn eines davon eine Zahl ist: x² − 49 ist (x − 7)(x + 7). Auch 4x² − 9y² gehört dazu, denn es ist (2x)² − (3y)². Und n⁴ − 1 lässt sich sogar zweimal zerlegen, in (n − 1)(n + 1)(n² + 1).\n\n**Wie vermeidet man doppeltes Zählen?** Schreibe immer den kleineren Faktor zuerst. Sind a und b positiv, so ist a − b automatisch der kleinere. Für 45 sind also 5 · 9 und 9 · 5 dieselbe Zerlegung. Lässt eine Aufgabe auch negative Zahlen zu, gehören zu jedem Paar noch die Paare mit anderen Vorzeichen. Dann werden aus einer Lösung bis zu vier.\n\n**Was ist mit aufeinanderfolgenden Quadraten?** Ist a = b + 1, so ist der eine Faktor 1 und der andere 2b + 1. Deshalb sind die Abstände der Quadratzahlen genau die ungeraden Zahlen.\n\n**Musterlösung: ein Quadrat finden.** „Für welche positiven ganzen Zahlen n ist n² + 10n eine Quadratzahl? Sei n² + 10n = m² mit einer positiven ganzen Zahl m. Quadratische Ergänzung: (n + 5)² − m² = 25, also (n + 5 − m)(n + 5 + m) = 25. Der zweite Faktor ist positiv, also auch der erste, und er ist kleiner als der zweite. Die einzige Zerlegung von 25 mit zwei verschiedenen Faktoren ist 1 · 25. Addieren der beiden Gleichungen gibt 2(n + 5) = 26, also n = 8. Probe: 64 + 80 = 144 = 12². Die einzige Lösung ist n = 8.“\n\nWichtig ist der Satz, warum 5 · 5 ausscheidet: Dann wäre m = 0, aber m ist positiv.',
    zh: '**为什么改拼的拐角形正好吻合？** 拐角形由一条 a × (a − b) 的长条和一条 b × (a − b) 的短条组成。两条一样宽，都是 a − b。把短条转过来接到长条上，就成了长为 a + b 的长方形。\n\n**为什么 a 是和的一半，b 是差的一半？** 设两个因数为 p = a − b，q = a + b。它们的和是 2a，差是 2b。所以 a = (p + q) ÷ 2，b = (q − p) ÷ 2。只有 p + q 是偶数时，才得到整数。\n\n**为什么两个因数必须同为偶数或同为奇数？** 它们相差 2b，是偶数。同为奇数时，乘积是奇数。同为偶数时，各含一个 2，乘积能被 4 整除。像 2、6、10、14 这样的数除以 4 余 2，就没有位置了。\n\n**为什么其他的数都可以？** 每个奇数 u 等于 1 × u，得到两个相邻的平方数，例如 21 = 11² − 10²。能被 4 整除的数 4k 等于 2 × 2k，得到 (k + 1)² − (k − 1)²。对 24，k = 6，即 7² − 5²。这样，规律的两个方向都得到了证明。\n\n**为什么“n² + 24 是平方数”只有很少的解？** 平方数之间的间隔越来越大：1、3、5、7、9……n 很大时，从 n² 到下一个平方数的一步就已经超过 24。因式分解说得更准确：24 写成两个因数之积只有四种方法，其中两种是一奇一偶。\n\n**为什么数分解，而不是数那些数？** 每个允许的分解恰好给出一对数。有八个因数的奇数有四种分解，也就有四种写法。于是“有几个解”变成了“有几个因数”。对平方数，还会多出一种 b = 0 的写法。算不算，由题目决定。\n\n**如果方程还不是两个平方数之差怎么办？** 这时用配方。n² + 10n 变成 (n + 5)² − 25，一下子就出现了两个平方，熟悉的路就通了。这种改造是高轮次竞赛题里最常见的中间步骤。\n\n**为什么要说明“永远不行”，一个例子不够？** 14 不行，试遍所有分解就看得出来。而“余 2 的数都不行”，一下子包含了无穷多个断言。这就需要奇偶性的推理。\n\n**怎样在变了样的题目里认出这个公式？** 留意中间是减号的两个平方，即使其中一个只是数：x² − 49 是 (x − 7)(x + 7)。4x² − 9y² 也是，因为它等于 (2x)² − (3y)²。n⁴ − 1 甚至能分解两次，成为 (n − 1)(n + 1)(n² + 1)。\n\n**怎样避免重复计数？** 总是先写较小的因数。a、b 为正数时，a − b 自然是较小的。所以对 45 来说，5 × 9 和 9 × 5 是同一种分解。如果题目也允许负数，每对数还对应几对符号不同的数，一个解最多变成四个。\n\n**相邻的平方数呢？** 如果 a = b + 1，一个因数是 1，另一个是 2b + 1。所以相邻平方数的间隔恰好是各个奇数。\n\n**标准解答：求平方数。** “对哪些正整数 n，n² + 10n 是平方数？设 n² + 10n = m²，m 为正整数。配方：(n + 5)² − m² = 25，所以 (n + 5 − m)(n + 5 + m) = 25。第二个因数是正的，所以第一个也是正的，而且比第二个小。把 25 分解成两个不同的因数，只有 1 × 25。两个等式相加，得 2(n + 5) = 26，所以 n = 8。验算：64 + 80 = 144 = 12²。唯一的解是 n = 8。”\n\n重要的是说明为什么排除 5 × 5：那样 m = 0，而 m 是正数。',
    en: '**Why does the relaid angle fit exactly?** The angle consists of a long strip a by (a − b) and a short one b by (a − b). Both are equally thick, namely a − b. If you turn the short one and put it against the long one, you get a rectangle with the length a + b.\n\n**Why are a and b half the sum and half the difference?** Call the factors p = a − b and q = a + b. Together they give 2a, their difference is 2b. So a = (p + q) : 2 and b = (q − p) : 2. Whole numbers only arise if p + q is even.\n\n**Why must both factors be even or both be odd?** They differ by 2b, so by an even number. If both are odd, the product is odd. If both are even, there is a 2 in each, and the product is divisible by 4. Numbers such as 2, 6, 10 and 14 leave the remainder 2 with 4. There is no room for them.\n\n**Why does it work for all other numbers?** Every odd number u is 1 · u. This gives two neighbouring squares, for example 21 = 11² − 10². A number 4k divisible by 4 is 2 · 2k. This becomes (k + 1)² − (k − 1)². For 24, k = 6, so 7² − 5². So the rule is proved in both directions.\n\n**Why does “n² + 24 is a square number” have only a few solutions?** The gaps between square numbers grow: 1, 3, 5, 7, 9 and so on. For large n the step from n² to the next square number alone is greater than 24. The factorisation shows the same more exactly: 24 has only four splittings into two factors, and two of them are mixed.\n\n**Why do we count the splittings and not the numbers?** Every allowed splitting gives exactly one pair. An odd number with eight divisors has four splittings, so four representations. In this way the question “How many solutions?” becomes “How many divisors?”. For square numbers there is also a representation with b = 0. Whether it counts is decided by the text of the problem.\n\n**What if the equation is not yet a difference of two squares?** Then completing the square helps. n² + 10n becomes (n + 5)² − 25. Suddenly there are two squares, and the familiar way is open. This rebuilding is the most common intermediate step in problems of the second rounds.\n\n**Why is a single counterexample not enough for “never”?** That 14 does not work is seen by trying all splittings. That no number with remainder 2 works is infinitely many statements at once. For this you need the argument with even and odd.\n\n**How do you recognise the formula in a disguised problem?** Look for two squares with a minus between them, even if one of them is a number: x² − 49 is (x − 7)(x + 7). 4x² − 9y² belongs here too, because it is (2x)² − (3y)². And n⁴ − 1 can even be split twice, into (n − 1)(n + 1)(n² + 1).\n\n**How do you avoid counting twice?** Always write the smaller factor first. If a and b are positive, a − b is automatically the smaller one. So for 45, 5 · 9 and 9 · 5 are the same splitting. If a problem also allows negative numbers, the pairs with other signs belong to every pair. Then one solution becomes up to four.\n\n**What about neighbouring squares?** If a = b + 1, one factor is 1 and the other 2b + 1. That is why the gaps between the square numbers are exactly the odd numbers.\n\n**Model solution: finding a square.** “For which positive whole numbers n is n² + 10n a square number? Let n² + 10n = m² with a positive whole number m. Completing the square: (n + 5)² − m² = 25, so (n + 5 − m)(n + 5 + m) = 25. The second factor is positive, so the first one is too, and it is smaller than the second. The only splitting of 25 with two different factors is 1 · 25. Adding the two equations gives 2(n + 5) = 26, so n = 8. Check: 64 + 80 = 144 = 12². The only solution is n = 8.”\n\nThe sentence why 5 · 5 is excluded is important: then m would be 0, but m is positive.'
  },
  formula: {
    intro: { de: 'Für alle Zahlen a und b gilt:', zh: '对所有的数 a 和 b：', en: 'For all numbers a and b:' },
    eq: 'a² − b² = (a − b) · (a + b)',
    read: {
      de: 'Die Differenz zweier Quadrate ist das Produkt aus Differenz und Summe.',
      zh: '两个平方数的差，等于差与和的乘积。',
      en: 'The difference of two squares is the product of difference and sum.'
    },
    symbols: [
      ['a', { de: 'Seite des großen Quadrats', zh: '大正方形的边长', en: 'side of the large square' }],
      ['b', { de: 'Seite des kleinen Quadrats', zh: '小正方形的边长', en: 'side of the small square' }]
    ],
    example: { de: '101² − 99² = 2 · 200 = 400', zh: '101² − 99² = 2 × 200 = 400', en: '101² − 99² = 2 · 200 = 400' }
  },
  mistakes: [
    {
      claim: { de: '„a² − b² ist dasselbe wie (a − b)².“', zh: '“a² − b² 就是 (a − b)²。”', en: '“a² − b² is the same as (a − b)².”' },
      fix: { de: 'Für a = 5 und b = 2 ist das erste 21, das zweite 9.', zh: 'a = 5，b = 2 时，前者是 21，后者是 9。', en: 'For a = 5 and b = 2 the first is 21, the second 9.' }
    },
    {
      claim: { de: '„24 = 3 · 8 liefert auch eine Lösung.“', zh: '“24 = 3 × 8 也给出一个解。”', en: '“24 = 3 · 8 gives a solution too.”' },
      fix: {
        de: 'Dann wäre a = 11 : 2, keine ganze Zahl. Gemischte Zerlegungen scheiden aus.',
        zh: '那样 a = 11 ÷ 2，不是整数。一奇一偶的分解要排除。',
        en: 'Then a would be 11 : 2, not a whole number. Mixed splittings are excluded.'
      }
    },
    {
      claim: { de: '„Auch a² + b² lässt sich so zerlegen.“', zh: '“a² + b² 也能这样分解。”', en: '“a² + b² can be split like this too.”' },
      fix: {
        de: 'Eine solche Formel mit a + b und a − b gibt es für die Summe nicht. 2² + 1² = 5 ist sogar eine Primzahl.',
        zh: '对于和，没有这样用 a + b 与 a − b 的公式。2² + 1² = 5 甚至是质数。',
        en: 'There is no such formula with a + b and a − b for the sum. 2² + 1² = 5 is even a prime.'
      }
    }
  ],
  life: {
    de: '**Faktoren finden:** Ist 3599 eine Primzahl? 3599 = 3600 − 1 = 60² − 1² = 59 · 61. Auf dieser Idee beruht ein Verfahren von Pierre de Fermat, das große Zahlen zerlegt.\n\n**Kopfrechnen:** 38 · 42 = 40² − 2² = 1596. Das klappt immer, wenn zwei Zahlen gleich weit von einer runden Zahl entfernt sind.\n\n**Pythagoras:** Aus a² + b² = c² wird a² = (c − b)(c + b). So findet man zu jeder Seite a alle rechtwinkligen Dreiecke mit ganzzahligen Seiten, etwa 8, 15, 17.\n\n**Aufgabe zum Weiterdenken:** Für welche positiven ganzen Zahlen n sind n + 3 und n + 24 beide Quadratzahlen? Nenne die Quadrate b² und a². Wie groß ist ihr Unterschied?',
    zh: '**找因数：** 3599 是质数吗？3599 = 3600 − 1 = 60² − 1² = 59 × 61。费马分解大数的方法就基于这个想法。\n\n**心算：** 38 × 42 = 40² − 2² = 1596。只要两个数与某个整十数的距离相等，就能这样算。\n\n**勾股定理：** a² + b² = c² 变成 a² = (c − b)(c + b)。这样就能对每条边 a，找出所有边长为整数的直角三角形，例如 8、15、17。\n\n**思考题：** 对哪些正整数 n，n + 3 和 n + 24 都是平方数？把两个平方数叫作 b² 和 a²。它们相差多少？',
    en: '**Finding factors:** is 3599 a prime? 3599 = 3600 − 1 = 60² − 1² = 59 · 61. A method by Pierre de Fermat for splitting large numbers is based on this idea.\n\n**Mental arithmetic:** 38 · 42 = 40² − 2² = 1596. This always works when two numbers are equally far from a round number.\n\n**Pythagoras:** a² + b² = c² becomes a² = (c − b)(c + b). In this way you find for every side a all right-angled triangles with whole-number sides, for example 8, 15, 17.\n\n**A problem to think about:** for which positive whole numbers n are n + 3 and n + 24 both square numbers? Call the squares b² and a². How large is their difference?'
  },
  quiz: [
    {
      q: {
        de: 'Auf wie viele Arten ist 105 eine Differenz zweier Quadrate positiver ganzer Zahlen?',
        zh: '105 有几种方法写成两个正整数的平方差？',
        en: 'In how many ways is 105 a difference of two squares of positive whole numbers?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '8', zh: '8', en: '8' }, { de: '4', zh: '4', en: '4' }],
      answer: 2,
      explain: {
        de: '105 = 1 · 105 = 3 · 35 = 5 · 21 = 7 · 15, alle ungerade.',
        zh: '105 = 1 × 105 = 3 × 35 = 5 × 21 = 7 × 15，因数都是奇数。',
        en: '105 = 1 · 105 = 3 · 35 = 5 · 21 = 7 · 15, all odd.'
      }
    },
    {
      q: { de: 'Wie schreibt man n² + 6n als Differenz zweier Quadrate?', zh: 'n² + 6n 怎样写成两个平方之差？', en: 'How do you write n² + 6n as a difference of two squares?' },
      options: [
        { de: '(n + 3)² − 9', zh: '(n + 3)² − 9', en: '(n + 3)² − 9' },
        { de: '(n + 6)² − 36', zh: '(n + 6)² − 36', en: '(n + 6)² − 36' },
        { de: '(n + 3)² − 6', zh: '(n + 3)² − 6', en: '(n + 3)² − 6' }
      ],
      answer: 0,
      explain: { de: '(n + 3)² = n² + 6n + 9, und 9 ist 3².', zh: '(n + 3)² = n² + 6n + 9，而 9 = 3²。', en: '(n + 3)² = n² + 6n + 9, and 9 is 3².' }
    },
    {
      q: {
        de: 'Warum ist 2026 keine Differenz zweier Quadrate ganzer Zahlen?',
        zh: '为什么 2026 不能写成两个整数的平方差？',
        en: 'Why is 2026 not a difference of two squares of whole numbers?'
      },
      options: [
        { de: 'weil 2026 gerade ist', zh: '因为 2026 是偶数', en: 'because 2026 is even' },
        { de: 'weil 2026 bei 4 den Rest 2 hat', zh: '因为 2026 除以 4 余 2', en: 'because 2026 leaves the remainder 2 with 4' },
        { de: 'weil 2026 keine Quadratzahl ist', zh: '因为 2026 不是平方数', en: 'because 2026 is not a square number' }
      ],
      answer: 1,
      explain: {
        de: '2026 = 4 · 506 + 2. Gerade allein genügt nicht, denn 24 geht.',
        zh: '2026 = 4 × 506 + 2。光是偶数不够，因为 24 就可以。',
        en: '2026 = 4 · 506 + 2. Even alone is not enough, because 24 works.'
      }
    }
  ],
  ledger: [
    { v: 45, calc: () => 49 - 4, note: '' },
    { v: 24, calc: () => 49 - 25, note: '' },
    { v: 21, calc: () => 25 - 4, note: '' },
    { v: 37, calc: () => 361 - 324, note: '' },
    { v: 144, calc: () => 64 + 80, note: '' },
    { v: 400, calc: () => 2 * 200, note: '' },
    { v: 200, calc: () => 101 + 99, note: '' },
    { v: 3599, calc: () => 59 * 61, note: '' },
    { v: 3600, calc: () => 60 * 60, note: '' },
    { v: 1596, calc: () => 38 * 42, note: '' },
    { v: 105, calc: () => 3 * 35, note: '' },
    { v: 2026, calc: () => 4 * 506 + 2, note: '' },
    { v: 17, calc: () => Math.sqrt(64 + 225), note: '' },
    { v: 26, calc: () => 1 + 25, note: '' }
  ]
});
