/* MK-C17 · Wissen: Faktorisieren durch Ergänzen: Gleichungen mit endlich vielen Zerlegungen */
Lab.deep({
  id: 'MK-C17',
  lead: {
    de: 'Eine Summe verrät wenig über ihre Teile, ein Produkt sehr viel. Deshalb lohnt es sich, eine Gleichung so lange umzubauen, bis auf einer Seite ein Produkt und auf der anderen eine feste Zahl steht.',
    zh: '从一个和很难看出它的各部分，而从乘积却能看出很多。所以值得把方程一直改造，直到一边是乘积，另一边是固定的数。',
    en: 'A sum reveals little about its parts, a product a great deal. So it pays to rebuild an equation until there is a product on one side and a fixed number on the other.'
  },
  seen: {
    de: '<table><tr><th>Gleichung</th><th>ergänzt</th><th>Produkt</th><th>Lösungen (a ≤ b)</th></tr><tr><td>ab + a + b = 35</td><td>+1</td><td>(a + 1)(b + 1) = 36</td><td>(1, 17), (2, 11), (3, 8), (5, 5)</td></tr><tr><td>ab + a + b = 12</td><td>+1</td><td>(a + 1)(b + 1) = 13</td><td>–</td></tr><tr><td>ab − 4a − 4b = 0</td><td>+16</td><td>(a − 4)(b − 4) = 16</td><td>(5, 20), (6, 12), (8, 8)</td></tr><tr><td>ab − 5a − 5b = 0</td><td>+25</td><td>(a − 5)(b − 5) = 25</td><td>(6, 30), (10, 10)</td></tr></table>',
    zh: '<table><tr><th>方程</th><th>补上</th><th>乘积</th><th>解（a ≤ b）</th></tr><tr><td>ab + a + b = 35</td><td>+1</td><td>(a + 1)(b + 1) = 36</td><td>(1, 17), (2, 11), (3, 8), (5, 5)</td></tr><tr><td>ab + a + b = 12</td><td>+1</td><td>(a + 1)(b + 1) = 13</td><td>–</td></tr><tr><td>ab − 4a − 4b = 0</td><td>+16</td><td>(a − 4)(b − 4) = 16</td><td>(5, 20), (6, 12), (8, 8)</td></tr><tr><td>ab − 5a − 5b = 0</td><td>+25</td><td>(a − 5)(b − 5) = 25</td><td>(6, 30), (10, 10)</td></tr></table>',
    en: '<table><tr><th>equation</th><th>added</th><th>product</th><th>solutions (a ≤ b)</th></tr><tr><td>ab + a + b = 35</td><td>+1</td><td>(a + 1)(b + 1) = 36</td><td>(1, 17), (2, 11), (3, 8), (5, 5)</td></tr><tr><td>ab + a + b = 12</td><td>+1</td><td>(a + 1)(b + 1) = 13</td><td>–</td></tr><tr><td>ab − 4a − 4b = 0</td><td>+16</td><td>(a − 4)(b − 4) = 16</td><td>(5, 20), (6, 12), (8, 8)</td></tr><tr><td>ab − 5a − 5b = 0</td><td>+25</td><td>(a − 5)(b − 5) = 25</td><td>(6, 30), (10, 10)</td></tr></table>'
  },
  why: {
    de: '**Warum fehlt gerade eine 1?** Multipliziert man (a + 1)(b + 1) aus, so entstehen vier Teile: ab, a, b und 1. In der Aufgabe stehen nur die ersten drei. Im Bild ist die 1 die einzelne Platte in der Ecke zwischen den beiden Streifen.\n\n**Warum ist die Ecke bei Streifen der Breite 4 gleich 16?** Die beiden Streifen überlappen sich in einer Ecke. Nimmt man vom Rechteck a · b erst 4a und dann 4b weg, so wird das Quadrat 4 · 4 zweimal abgezogen. Einmal davon muss man zurückgeben. Darum gilt ab − 4a − 4b + 16 = (a − 4)(b − 4). Übrig bleibt das kleinere Rechteck. Das ist derselbe Gedanke wie beim Zählen mit Überschneidungen.\n\n**Warum findet man so wirklich alle Lösungen?** Jedes Lösungspaar liefert zwei ganze Zahlen mit dem festen Produkt 36. Die Zahl 36 hat nur die Teiler 1, 2, 3, 4, 6, 9, 12, 18 und 36. Mehr Möglichkeiten für a + 1 gibt es nicht. Bei der Summe a + b = 36 wären dagegen sehr viele Paare möglich. Genau darin liegt der Gewinn.\n\n**Warum muss man auf die Vorzeichen achten?** Auch (−2) · (−8) ist 16. Bei (a − 4)(b − 4) = 16 könnten beide Faktoren negativ sein. Dann wären a und b kleiner als 4. Für positive a und b läge jeder Faktor zwischen −3 und −1, das Produkt wäre also höchstens 9. Das passt nicht zu 16. In einer vollständigen Lösung gehört dieser Satz dazu. Man kann auch direkt sagen: 1/a ist kleiner als 1/4, also ist a größer als 4.\n\n**Warum hat ab + a + b = z keine Lösung, wenn z + 1 eine Primzahl ist?** Beide Faktoren a + 1 und b + 1 sind mindestens 2. Eine Primzahl lässt sich aber nur als 1 mal sie selbst schreiben. Ist z + 1 dagegen zusammengesetzt, so gibt es eine Zerlegung mit zwei Faktoren ab 2, und daraus entsteht eine Lösung. Die Gleichung ist also genau dann lösbar, wenn z + 1 zusammengesetzt ist.\n\n**Was tun, wenn vor ab eine Zahl steht?** Nimm 2ab + a + b = 17. Multipliziere zuerst mit 2: 4ab + 2a + 2b = 34. Dann ergänze die 1: (2a + 1)(2b + 1) = 35. Jetzt sind 5 · 7 und 1 · 35 möglich. Für positive Zahlen bleibt a = 2 und b = 3. Probe: 2 · 6 + 2 + 3 = 17.\n\n**Wie viele Lösungen hat 1/a + 1/b = 1/n?** Derselbe Weg führt zu (a − n)(b − n) = n². Jeder Teiler von n², der höchstens n ist, liefert ein Paar mit a ≤ b. Für n = 4 sind das 1, 2 und 4, also drei Paare. Für eine Primzahl n hat n² nur die Teiler 1, n und n². Dann gibt es genau zwei Paare: a = n + 1 mit b = n² + n sowie a = b = 2n.\n\n**Warum erkennt man die nötige Ergänzung am schnellsten an den Koeffizienten?** In xy − 2x − 3y steht vor x die 2 und vor y die 3. Der Partner von x ist also y − 2, der Partner von y ist x − 3. Es fehlt das Produkt der beiden Zahlen, 2 · 3 = 6. Achte darauf, dass die Zahlen dabei die Seiten tauschen: Die 2 gehört in die Klammer mit y.\n\n**Musterlösung: Fläche gleich Umfang.** „Gesucht sind alle Rechtecke mit ganzzahligen Seiten a ≤ b in Zentimetern, deren Fläche in cm² dieselbe Maßzahl hat wie ihr Umfang in cm. Es gilt ab = 2a + 2b, also ab − 2a − 2b + 4 = 4, das heißt (a − 2)(b − 2) = 4. Wären beide Faktoren negativ, so wäre a = b = 1, und das Produkt wäre 1. Also sind beide positiv. Die Zerlegungen mit a ≤ b sind 1 · 4 und 2 · 2. Das ergibt 3 cm mal 6 cm und 4 cm mal 4 cm. Probe: 18 = 2 · 9 und 16 = 2 · 8. Es gibt genau diese zwei Rechtecke.“\n\nDie Lösung zeigt die vier Schritte: aufstellen, ergänzen, Zerlegungen mit Begründung, Probe.',
    zh: '**为什么恰好缺 1？** 把 (a + 1)(b + 1) 展开，得到四部分：ab、a、b 和 1。题目里只有前三部分。在图中，1 就是两条边带之间角上的那一块。\n\n**为什么带宽为 4 时，角是 16？** 两条带在一个角上重叠。从长方形 a × b 中先去掉 4a，再去掉 4b，那个 4 × 4 的正方形就被减了两次，必须还回一次。所以 ab − 4a − 4b + 16 = (a − 4)(b − 4)，剩下的是较小的长方形。这和计数时处理重叠的想法一样。\n\n**为什么这样真的找到了全部的解？** 每个解都给出两个乘积固定为 36 的整数。36 的因数只有 1、2、3、4、6、9、12、18、36，a + 1 没有别的可能。如果是和 a + b = 36，就会有非常多的数对。好处正在这里。\n\n**为什么要注意正负号？** (−2) × (−8) 也等于 16。在 (a − 4)(b − 4) = 16 中，两个因数也可能都是负数，那么 a 和 b 都小于 4。对正整数 a、b，每个因数都在 −3 到 −1 之间，乘积最多是 9，与 16 不符。完整的解答里要写上这一句。也可以直接说：1/a 小于 1/4，所以 a 大于 4。\n\n**为什么 z + 1 是质数时，ab + a + b = z 没有解？** 两个因数 a + 1 和 b + 1 都至少是 2，而质数只能写成 1 乘以它自己。反过来，如果 z + 1 是合数，就有两个因数都不小于 2 的分解，由此得到一个解。所以方程有解，当且仅当 z + 1 是合数。\n\n**如果 ab 前面有系数怎么办？** 取 2ab + a + b = 17。先乘以 2：4ab + 2a + 2b = 34。再补 1：(2a + 1)(2b + 1) = 35。这时有 5 × 7 和 1 × 35。对正整数，只剩 a = 2，b = 3。验算：2 × 6 + 2 + 3 = 17。\n\n**1/a + 1/b = 1/n 有几个解？** 同样的办法得到 (a − n)(b − n) = n²。n² 的每个不超过 n 的因数，都给出一对 a ≤ b。n = 4 时有 1、2、4，共三对。n 是质数时，n² 只有因数 1、n、n²，恰好有两对：a = n + 1，b = n² + n；以及 a = b = 2n。\n\n**怎样从系数最快看出要补什么？** 在 xy − 2x − 3y 中，x 前面是 2，y 前面是 3。所以 x 的伙伴是 y − 2，y 的伙伴是 x − 3。缺少的是两数之积 2 × 3 = 6。注意两个数会换边：2 要放在含 y 的括号里。\n\n**标准解答：面积等于周长。** “求所有边长为整数（厘米）且 a ≤ b 的长方形，使面积（平方厘米）与周长（厘米）的数值相等。有 ab = 2a + 2b，所以 ab − 2a − 2b + 4 = 4，即 (a − 2)(b − 2) = 4。如果两个因数都是负数，则 a = b = 1，乘积为 1。所以两个都是正数。满足 a ≤ b 的分解是 1 × 4 和 2 × 2，得到 3 厘米 × 6 厘米和 4 厘米 × 4 厘米。验算：18 = 2 × 9，16 = 2 × 8。恰好有这两个长方形。”\n\n这个解答展示了四个步骤：列方程、补全、带理由的分解、验算。',
    en: '**Why is it just a 1 that is missing?** Multiplying out (a + 1)(b + 1) gives four parts: ab, a, b and 1. The problem contains only the first three. In the picture the 1 is the single tile in the corner between the two strips.\n\n**Why is the corner 16 for strips of width 4?** The two strips overlap in one corner. If you take first 4a and then 4b away from the rectangle a · b, the square 4 · 4 is subtracted twice. You must give it back once. Therefore ab − 4a − 4b + 16 = (a − 4)(b − 4). The smaller rectangle is left. This is the same idea as in counting with overlaps.\n\n**Why does this really find all solutions?** Every solution gives two whole numbers with the fixed product 36. The number 36 only has the divisors 1, 2, 3, 4, 6, 9, 12, 18 and 36. There are no more possibilities for a + 1. With the sum a + b = 36, on the other hand, very many pairs would be possible. That is exactly the gain.\n\n**Why must you watch the signs?** (−2) · (−8) is 16 as well. In (a − 4)(b − 4) = 16 both factors could be negative. Then a and b would be less than 4. For positive a and b each factor would lie between −3 and −1, so the product would be at most 9. That does not fit 16. This sentence belongs to a complete solution. You can also say directly: 1/a is less than 1/4, so a is greater than 4.\n\n**Why does ab + a + b = z have no solution if z + 1 is a prime?** Both factors a + 1 and b + 1 are at least 2. But a prime can only be written as 1 times itself. If z + 1 is composite, however, there is a splitting with two factors from 2 on, and this gives a solution. So the equation can be solved exactly when z + 1 is composite.\n\n**What if there is a number in front of ab?** Take 2ab + a + b = 17. First multiply by 2: 4ab + 2a + 2b = 34. Then add the 1: (2a + 1)(2b + 1) = 35. Now 5 · 7 and 1 · 35 are possible. For positive numbers a = 2 and b = 3 remain. Check: 2 · 6 + 2 + 3 = 17.\n\n**How many solutions does 1/a + 1/b = 1/n have?** The same way leads to (a − n)(b − n) = n². Every divisor of n² that is at most n gives a pair with a ≤ b. For n = 4 these are 1, 2 and 4, so three pairs. For a prime n, n² only has the divisors 1, n and n². Then there are exactly two pairs: a = n + 1 with b = n² + n, and a = b = 2n.\n\n**Why do the coefficients show most quickly what must be added?** In xy − 2x − 3y there is a 2 in front of x and a 3 in front of y. So the partner of x is y − 2, and the partner of y is x − 3. The product of the two numbers is missing, 2 · 3 = 6. Note that the numbers change sides: the 2 belongs in the bracket with y.\n\n**Model solution: area equals perimeter.** “We look for all rectangles with whole-number sides a ≤ b in centimetres whose area in cm² has the same value as their perimeter in cm. We have ab = 2a + 2b, so ab − 2a − 2b + 4 = 4, that is (a − 2)(b − 2) = 4. If both factors were negative, a = b = 1 and the product would be 1. So both are positive. The splittings with a ≤ b are 1 · 4 and 2 · 2. This gives 3 cm by 6 cm and 4 cm by 4 cm. Check: 18 = 2 · 9 and 16 = 2 · 8. There are exactly these two rectangles.”\n\nThe solution shows the four steps: set up, complete, splittings with reasons, check.'
  },
  formula: {
    intro: { de: 'Für alle Zahlen x, y und feste p, q gilt:', zh: '对所有的数 x、y 和固定的 p、q：', en: 'For all numbers x, y and fixed p, q:' },
    eq: 'x · y − p · x − q · y + p · q = (x − q) · (y − p)',
    read: { de: 'Ergänzt wird immer das Produkt p · q.', zh: '要补的总是乘积 p × q。', en: 'What is added is always the product p · q.' },
    symbols: [
      ['x, y', { de: 'die gesuchten Zahlen', zh: '要求的数', en: 'the numbers we look for' }],
      ['p, q', { de: 'die Breiten der beiden Streifen', zh: '两条带的宽度', en: 'the widths of the two strips' }]
    ],
    example: {
      de: 'p = 2, q = 3: xy − 2x − 3y + 6 = (x − 3)(y − 2).',
      zh: 'p = 2，q = 3：xy − 2x − 3y + 6 = (x − 3)(y − 2)。',
      en: 'p = 2, q = 3: xy − 2x − 3y + 6 = (x − 3)(y − 2).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Aus (a + 1)(b + 1) = 36 folgt a = 4 und b = 9.“', zh: '“由 (a + 1)(b + 1) = 36 得 a = 4，b = 9。”', en: '“From (a + 1)(b + 1) = 36 follows a = 4 and b = 9.”' },
      fix: {
        de: '4 und 9 sind die Faktoren. Die gesuchten Zahlen sind um 1 kleiner: 3 und 8.',
        zh: '4 和 9 是因数，要求的数各小 1：3 和 8。',
        en: '4 and 9 are the factors. The numbers we look for are smaller by 1: 3 and 8.'
      }
    },
    {
      claim: { de: '„Die 1 · 36 vergesse ich einfach.“', zh: '“1 × 36 直接略过就行。”', en: '“I simply leave out 1 · 36.”' },
      fix: {
        de: 'Man muss sie nennen und ausschließen: a wäre 0. Ob 0 erlaubt ist, steht in der Aufgabe.',
        zh: '必须提到它并说明排除的理由：那样 a 是 0。0 是否允许，要看题目。',
        en: 'You must mention it and exclude it: a would be 0. Whether 0 is allowed is stated in the problem.'
      }
    },
    {
      claim: { de: '„Ein Produkt ist 16, also sind beide Faktoren positiv.“', zh: '“乘积是 16，所以两个因数都是正数。”', en: '“A product is 16, so both factors are positive.”' },
      fix: {
        de: 'Sie könnten auch beide negativ sein. Das muss man mit einer Abschätzung ausschließen.',
        zh: '也可能都是负数。要用估计来排除。',
        en: 'They could both be negative too. You must exclude this with an estimate.'
      }
    }
  ],
  life: {
    de: '**Parkettieren:** An einer Ecke stoßen k regelmäßige n-Ecke lückenlos zusammen. Die Winkel führen auf 1/n + 1/k = 1/2, also (n − 2)(k − 2) = 4. Darum gibt es nur drei Parkette aus lauter gleichen regelmäßigen Vielecken: aus Dreiecken, Quadraten und Sechsecken.\n\n**Technik:** Zwei parallel geschaltete Widerstände oder zwei Pumpen gleichzeitig folgen ebenfalls der Gleichung mit den Kehrwerten.\n\n**Altes Ägypten:** Dort schrieb man Brüche als Summe verschiedener Stammbrüche. Zerlegungen wie 1/4 = 1/5 + 1/20 waren also ganz praktisch.\n\n**Aufgabe zum Weiterdenken:** Ein Rechteck aus gleich großen Platten hat einen Rand, der eine Platte breit ist. Rand und Inneres bestehen aus gleich vielen Platten. Wie groß kann das Rechteck sein? Mit den Seiten a und b hat das Innere (a − 2)(b − 2) Platten.',
    zh: '**铺地砖：** 在一个顶点处，k 个正 n 边形恰好拼满。由角度得到 1/n + 1/k = 1/2，即 (n − 2)(k − 2) = 4。所以只用同一种正多边形铺满平面，只有三种：正三角形、正方形、正六边形。\n\n**技术：** 两个并联的电阻，或者两台同时工作的水泵，也满足这种倒数方程。\n\n**古埃及：** 那时把分数写成不同的单位分数之和。像 1/4 = 1/5 + 1/20 这样的分解很实用。\n\n**思考题：** 一个由相同地砖铺成的长方形，四周有一圈宽为一块砖的边。边上和里面的砖一样多。长方形可能有多大？设边长为 a 和 b，里面有 (a − 2)(b − 2) 块砖。',
    en: '**Tilings:** k regular n-gons meet at a corner without gaps. The angles lead to 1/n + 1/k = 1/2, so (n − 2)(k − 2) = 4. That is why there are only three tilings made of equal regular polygons: of triangles, squares and hexagons.\n\n**Technology:** two resistors in parallel or two pumps working at the same time follow the equation with reciprocals too.\n\n**Ancient Egypt:** there fractions were written as sums of different unit fractions. Splittings such as 1/4 = 1/5 + 1/20 were quite practical.\n\n**A problem to think about:** a rectangle of equal tiles has a border that is one tile wide. Border and inside consist of equally many tiles. How large can the rectangle be? With the sides a and b the inside has (a − 2)(b − 2) tiles.'
  },
  quiz: [
    {
      q: {
        de: 'Wie schreibt man xy + 3x + 2y = 20 als Produktgleichung?',
        zh: 'xy + 3x + 2y = 20 怎样写成乘积的方程？',
        en: 'How do you write xy + 3x + 2y = 20 as a product equation?'
      },
      options: [
        { de: '(x + 2)(y + 3) = 26', zh: '(x + 2)(y + 3) = 26', en: '(x + 2)(y + 3) = 26' },
        { de: '(x + 3)(y + 2) = 26', zh: '(x + 3)(y + 2) = 26', en: '(x + 3)(y + 2) = 26' },
        { de: '(x + 2)(y + 3) = 20', zh: '(x + 2)(y + 3) = 20', en: '(x + 2)(y + 3) = 20' }
      ],
      answer: 0,
      explain: {
        de: '(x + 2)(y + 3) = xy + 3x + 2y + 6, und 20 + 6 = 26.',
        zh: '(x + 2)(y + 3) = xy + 3x + 2y + 6，20 + 6 = 26。',
        en: '(x + 2)(y + 3) = xy + 3x + 2y + 6, and 20 + 6 = 26.'
      }
    },
    {
      q: {
        de: 'Wie viele Paare a ≤ b positiver ganzer Zahlen erfüllen 1/a + 1/b = 1/6?',
        zh: '满足 1/a + 1/b = 1/6 的正整数对 a ≤ b 有几对？',
        en: 'How many pairs a ≤ b of positive whole numbers satisfy 1/a + 1/b = 1/6?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '9', zh: '9', en: '9' }, { de: '5', zh: '5', en: '5' }],
      answer: 2,
      explain: {
        de: '(a − 6)(b − 6) = 36. Teiler bis 6 sind 1, 2, 3, 4 und 6.',
        zh: '(a − 6)(b − 6) = 36。不超过 6 的因数有 1、2、3、4、6。',
        en: '(a − 6)(b − 6) = 36. Divisors up to 6 are 1, 2, 3, 4 and 6.'
      }
    },
    {
      q: {
        de: 'Warum ist ab + a + b = 46 in positiven ganzen Zahlen unlösbar?',
        zh: '为什么 ab + a + b = 46 没有正整数解？',
        en: 'Why does ab + a + b = 46 have no solution in positive whole numbers?'
      },
      options: [
        { de: 'weil 46 gerade ist', zh: '因为 46 是偶数', en: 'because 46 is even' },
        { de: 'weil 47 eine Primzahl ist', zh: '因为 47 是质数', en: 'because 47 is a prime' },
        { de: 'weil 46 keine Quadratzahl ist', zh: '因为 46 不是平方数', en: 'because 46 is not a square number' }
      ],
      answer: 1,
      explain: {
        de: '(a + 1)(b + 1) = 47 verlangt einen Faktor 1, also a = 0 oder b = 0.',
        zh: '(a + 1)(b + 1) = 47 要求有一个因数是 1，即 a = 0 或 b = 0。',
        en: '(a + 1)(b + 1) = 47 requires a factor 1, so a = 0 or b = 0.'
      }
    }
  ],
  ledger: [
    { v: 35, calc: () => 1 * 17 + 1 + 17, note: '' },
    { v: 36, calc: () => 35 + 1, note: '' },
    { v: 16, calc: () => (6 - 4) * (12 - 4), note: '' },
    { v: 13, calc: () => 12 + 1, note: '' },
    { v: 25, calc: () => (6 - 5) * (30 - 5), note: '' },
    { v: 17, calc: () => 2 * 2 * 3 + 2 + 3, note: '' },
    { v: 34, calc: () => 2 * 17, note: '' },
    { v: 18, calc: () => 3 * 6, note: '' },
    { v: 26, calc: () => 20 + 6, note: '' },
    { v: 47, calc: () => 46 + 1, note: '' },
    { v: 20, calc: () => 4 * 5, note: '' }
  ]
});
