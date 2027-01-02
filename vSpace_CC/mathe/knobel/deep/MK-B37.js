/* MK-B37 · Wissen: Dreiecke zählen: Ordnung schlägt Raten */
Lab.deep({
  id: 'MK-B37',
  lead: {
    de: 'Bei „Wie viele gibt es?“ zählt nicht das Finden, sondern die Sicherheit, dass keines fehlt. Dafür braucht man eine Reihenfolge und zwei Schranken.',
    zh: '遇到“有几个”，关键不是找到几个，而是确定没有漏掉。为此需要一个顺序和两个界限。',
    en: 'With “How many are there?” what counts is not finding some but being sure that none is missing. For this you need an order and two bounds.'
  },
  seen: {
    de: '<table><tr><th>längste Seite c</th><th>Dreiecke</th><th>Rechnung</th></tr><tr><td>3</td><td>4</td><td>3 + 1</td></tr><tr><td>5</td><td>9</td><td>5 + 3 + 1</td></tr><tr><td>6</td><td>12</td><td>6 + 4 + 2</td></tr><tr><td>7</td><td>16</td><td>7 + 5 + 3 + 1</td></tr><tr><td>9</td><td>25</td><td>9 + 7 + 5 + 3 + 1</td></tr></table>',
    zh: '<table><tr><th>最长边 c</th><th>三角形个数</th><th>算式</th></tr><tr><td>3</td><td>4</td><td>3 + 1</td></tr><tr><td>5</td><td>9</td><td>5 + 3 + 1</td></tr><tr><td>6</td><td>12</td><td>6 + 4 + 2</td></tr><tr><td>7</td><td>16</td><td>7 + 5 + 3 + 1</td></tr><tr><td>9</td><td>25</td><td>9 + 7 + 5 + 3 + 1</td></tr></table>',
    en: '<table><tr><th>longest side c</th><th>triangles</th><th>calculation</th></tr><tr><td>3</td><td>4</td><td>3 + 1</td></tr><tr><td>5</td><td>9</td><td>5 + 3 + 1</td></tr><tr><td>6</td><td>12</td><td>6 + 4 + 2</td></tr><tr><td>7</td><td>16</td><td>7 + 5 + 3 + 1</td></tr><tr><td>9</td><td>25</td><td>9 + 7 + 5 + 3 + 1</td></tr></table>'
  },
  why: {
    de: '**Warum genügt eine einzige Ungleichung?** Ein Dreieck braucht eigentlich drei: a + b > c, a + c > b und b + c > a. Ist c die längste Seite, sind die letzten beiden geschenkt. Denn a + c ist schon wegen c ≥ b größer als b. Wer die Seiten ordnet, spart zwei Drittel der Arbeit.\n\n**Warum entstehen Quadratzahlen?** Halte c = 7 fest. Bei b = 7 darf a von 1 bis 7 gehen: 7 Dreiecke. Bei b = 6 muss a mindestens 2 und höchstens 6 sein: 5 Dreiecke. Jede Stufe nach unten verliert an beiden Enden eines, also zwei. So entsteht 7 + 5 + 3 + 1 = 16. Ungerade Zahlen von 1 an ergeben immer eine Quadratzahl, weil man sie als Winkel um ein Quadrat legen kann.\n\n**Warum begrenzt der Umfang die längste Seite?** Aus a + b > c folgt: Der Umfang ist größer als 2c. Also ist c **kleiner** als die Hälfte. Andererseits ist c mindestens so groß wie a und b, der Umfang ist höchstens 3c. Also ist c **mindestens** ein Drittel. Bei Umfang 15 bleiben nur 5, 6 und 7.\n\n**Warum hat 11 mehr Dreiecke als 12?** Bei Umfang 11 darf c bis 5 gehen, und 5 liegt ganz nah an der Hälfte 5,5. Bei Umfang 12 darf c auch nur bis 5 gehen, denn 6 wäre genau die Hälfte und das Dreieck flach. Die eine Einheit mehr muss also auf kurze Seiten verteilt werden, und dafür gibt es weniger Möglichkeiten.\n\n**Warum haben 11 und 14 gleich viele?** Vergrößere jede Seite um 1. Aus a + b > c wird (a + 1) + (b + 1) > c + 1, das bleibt richtig. Umgekehrt kann man bei Umfang 14 jede Seite um 1 verkleinern. Dort ist a + b − c immer **gerade**, weil der Umfang gerade ist. Es ist also mindestens 2, und nach dem Verkleinern bleibt noch mindestens 1 übrig. Die beiden Listen passen genau aufeinander.\n\n**Musterlösung: Umfang 15.** „Wir ordnen a ≤ b ≤ c. Dann ist 5 ≤ c ≤ 7. Für c = 7 ist a + b = 8, also (1, 7), (2, 6), (3, 5), (4, 4): vier Dreiecke. Für c = 6 ist a + b = 9, also (3, 6), (4, 5): zwei. Für c = 5 ist a + b = 10, also (5, 5): eines. In allen Fällen ist a + b > c. Zusammen gibt es genau 7 Dreiecke.“\n\nDer Satz mit der Ordnung am Anfang und die Schranken für c gehören zwingend dazu. Sie zeigen, dass nichts vergessen wurde.',
    zh: '**为什么一个不等式就够了？** 三角形本来需要三个：a + b > c、a + c > b、b + c > a。如果 c 是最长边，后两个自动成立，因为 c ≥ b，所以 a + c 已经大于 b。把边排好顺序，就省了三分之二的工作。\n\n**为什么会出现平方数？** 固定 c = 7。b = 7 时，a 可以从 1 到 7：7 个三角形。b = 6 时，a 至少是 2、最多是 6：5 个。每往下一级，两头各少一个，共少两个。于是得到 7 + 5 + 3 + 1 = 16。从 1 开始的连续奇数之和总是平方数，因为可以把它们当作直角形一层层围在正方形外。\n\n**为什么周长限制了最长边？** 由 a + b > c 可知周长大于 2c，所以 c **小于**一半。另一方面，c 不小于 a 和 b，周长最多是 3c，所以 c **至少**是三分之一。周长 15 时，只剩下 5、6、7。\n\n**为什么 11 比 12 的三角形多？** 周长 11 时，c 最大可以是 5，离一半 5.5 很近。周长 12 时，c 也只能到 5，因为 6 恰好是一半，三角形就压扁了。多出来的那个单位只能分给短边，可能性反而更少。\n\n**为什么 11 和 14 一样多？** 把每条边加 1。a + b > c 变成 (a + 1) + (b + 1) > c + 1，仍然成立。反过来，周长 14 时可以把每条边减 1。那里的周长是偶数，所以 a + b − c 总是**偶数**，至少是 2，减小以后仍至少剩 1。两张表正好一一对应。\n\n**标准解答：周长 15。** “设 a ≤ b ≤ c，则 5 ≤ c ≤ 7。c = 7 时 a + b = 8，有 (1, 7)、(2, 6)、(3, 5)、(4, 4)：四个。c = 6 时 a + b = 9，有 (3, 6)、(4, 5)：两个。c = 5 时 a + b = 10，有 (5, 5)：一个。各种情况都满足 a + b > c。一共恰好 7 个三角形。”\n\n开头的排序和 c 的界限必不可少，它们说明没有遗漏。',
    en: '**Why is a single inequality enough?** A triangle really needs three: a + b > c, a + c > b and b + c > a. If c is the longest side, the last two come for free. For a + c is already greater than b because c ≥ b. Anyone who puts the sides in order saves two thirds of the work.\n\n**Why do square numbers arise?** Keep c = 7 fixed. For b = 7, a may go from 1 to 7: 7 triangles. For b = 6, a must be at least 2 and at most 6: 5 triangles. Every step down loses one at both ends, so two. This gives 7 + 5 + 3 + 1 = 16. Odd numbers from 1 on always add up to a square number, because you can lay them as angles around a square.\n\n**Why does the perimeter limit the longest side?** From a + b > c it follows that the perimeter is greater than 2c. So c is **less** than half of it. On the other hand c is at least as large as a and b, and the perimeter is at most 3c. So c is **at least** one third. For the perimeter 15 only 5, 6 and 7 remain.\n\n**Why does 11 have more triangles than 12?** For the perimeter 11, c may go up to 5, and 5 is very close to the half 5.5. For the perimeter 12, c may also go only up to 5, because 6 would be exactly half and the triangle flat. So the one extra unit must be given to short sides, and there are fewer ways to do that.\n\n**Why do 11 and 14 have equally many?** Enlarge every side by 1. From a + b > c you get (a + 1) + (b + 1) > c + 1, which stays true. Conversely, for the perimeter 14 you can make every side smaller by 1. There a + b − c is always **even**, because the perimeter is even. So it is at least 2, and after the shrinking at least 1 is left. The two lists match exactly.\n\n**Model solution: perimeter 15.** “We order a ≤ b ≤ c. Then 5 ≤ c ≤ 7. For c = 7, a + b = 8, so (1, 7), (2, 6), (3, 5), (4, 4): four triangles. For c = 6, a + b = 9, so (3, 6), (4, 5): two. For c = 5, a + b = 10, so (5, 5): one. In all cases a + b > c. Altogether there are exactly 7 triangles.”\n\nThe sentence about the order at the beginning and the bounds for c are essential. They show that nothing has been forgotten.'
  },
  formula: {
    intro: { de: 'Für ganze Seiten a ≤ b ≤ c mit dem Umfang U gilt:', zh: '边长为整数 a ≤ b ≤ c，周长为 U：', en: 'For whole sides a ≤ b ≤ c with the perimeter U:' },
    eq: 'U/3 ≤ c < U/2',
    read: {
      de: 'Die längste Seite liegt zwischen einem Drittel und der Hälfte des Umfangs.',
      zh: '最长边在周长的三分之一和一半之间。',
      en: 'The longest side lies between one third and one half of the perimeter.'
    },
    symbols: [
      ['a, b, c', { de: 'Seiten, der Größe nach geordnet', zh: '按大小排列的边长', en: 'sides in order of size' }],
      ['U', { de: 'Umfang a + b + c', zh: '周长 a + b + c', en: 'perimeter a + b + c' }]
    ],
    example: {
      de: 'U = 12: 4 ≤ c < 6, also c = 4 oder 5. Das gibt 4-4-4, 3-4-5 und 2-5-5.',
      zh: 'U = 12：4 ≤ c < 6，所以 c = 4 或 5，得到 4-4-4、3-4-5、2-5-5。',
      en: 'U = 12: 4 ≤ c < 6, so c = 4 or 5. This gives 4-4-4, 3-4-5 and 2-5-5.'
    }
  },
  mistakes: [
    {
      claim: { de: '„1, 4, 5 ist ein Dreieck, denn 1 + 4 reicht gerade.“', zh: '“1、4、5 能成三角形，因为 1 + 4 刚好够。”', en: '“1, 4, 5 is a triangle, because 1 + 4 is just enough.”' },
      fix: {
        de: 'Bei Gleichheit liegen alle drei Seiten auf einer Linie. Es muss **größer** heißen.',
        zh: '相等时三条边在一条直线上。必须是**大于**。',
        en: 'With equality all three sides lie on one line. It must be **greater**.'
      }
    },
    {
      claim: { de: '„3-4-5 und 4-3-5 sind zwei Dreiecke.“', zh: '“3-4-5 和 4-3-5 是两个三角形。”', en: '“3-4-5 and 4-3-5 are two triangles.”' },
      fix: {
        de: 'Es ist dasselbe, nur anders hingelegt. Die Ordnung a ≤ b ≤ c verhindert doppeltes Zählen.',
        zh: '是同一个，只是摆法不同。规定 a ≤ b ≤ c 就不会重复计数。',
        en: 'It is the same one, only laid differently. The order a ≤ b ≤ c prevents double counting.'
      }
    },
    {
      claim: { de: '„Größerer Umfang, mehr Dreiecke.“', zh: '“周长越大，三角形越多。”', en: '“Larger perimeter, more triangles.”' },
      fix: {
        de: 'Auf lange Sicht ja, aber nicht bei jedem Schritt: 11 hat 4, 12 nur 3.',
        zh: '从长远看是这样，但不是每一步都如此：11 有 4 个，12 只有 3 个。',
        en: 'In the long run yes, but not at every step: 11 has 4, 12 only 3.'
      }
    }
  ],
  life: {
    de: '**Streichhölzer:** Aus 12 gleich langen Hölzchen kann man genau drei verschiedene Dreiecke legen, ohne eines zu knicken. Probiere es aus.\n\n**Fachwerk:** Wer nur Stäbe in ganzen Längen hat, muss wissen, welche Kombinationen ein stabiles Dreieck ergeben.\n\n**Programmieren:** Ein Computer, der „alle Dreiecke“ durchsucht, ist mit den Schranken für c viel schneller als ohne.\n\n**Aufgabe zum Weiterdenken:** Wie viele Dreiecke mit ganzen Seiten und Umfang 15 sind gleichschenklig? Und gibt es zu jedem ungeraden Umfang ab 3 mindestens ein gleichschenkliges?',
    zh: '**火柴棍：** 用 12 根同样长的火柴，不折断，正好能摆出三种不同的三角形。试试看。\n\n**桁架：** 如果只有整数长度的杆子，就要知道哪些组合能构成稳固的三角形。\n\n**编程：** 让计算机搜索“所有三角形”时，用上 c 的界限会快得多。\n\n**思考题：** 边长为整数、周长 15 的三角形中，有几个是等腰的？从 3 起的每个奇数周长，是不是都至少有一个等腰三角形？',
    en: '**Matches:** with 12 equally long matches you can lay exactly three different triangles without bending any. Try it out.\n\n**Trusses:** anyone who only has rods of whole lengths must know which combinations give a stable triangle.\n\n**Programming:** a computer that searches “all triangles” is much faster with the bounds for c than without.\n\n**A problem to think about:** how many triangles with whole sides and perimeter 15 are isosceles? And is there at least one isosceles triangle for every odd perimeter from 3 on?'
  },
  quiz: [
    {
      q: {
        de: 'Umfang 9, ganze Seiten. Welche Werte kann die längste Seite haben?',
        zh: '周长 9，边长为整数。最长边可以是哪些值？',
        en: 'Perimeter 9, whole sides. Which values can the longest side have?'
      },
      options: [{ de: '3, 4 und 5', zh: '3、4、5', en: '3, 4 and 5' }, { de: 'nur 4', zh: '只有 4', en: 'only 4' }, { de: '3 und 4', zh: '3 和 4', en: '3 and 4' }],
      answer: 2,
      explain: { de: 'Mindestens 3, kleiner als 4,5.', zh: '至少是 3，小于 4.5。', en: 'At least 3, less than 4.5.' }
    },
    {
      q: {
        de: 'Längste Seite 8, mittlere Seite 6. Wie viele Werte sind für die kürzeste ganze Seite möglich?',
        zh: '最长边 8，中间的边 6。最短边可以取几个整数？',
        en: 'Longest side 8, middle side 6. How many whole values are possible for the shortest side?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }],
      answer: 0,
      explain: { de: 'Mehr als 2 und höchstens 6: 3, 4, 5, 6.', zh: '大于 2、至多 6：3、4、5、6。', en: 'More than 2 and at most 6: 3, 4, 5, 6.' }
    },
    {
      q: { de: 'Umfang 13 hat 5 Dreiecke. Wie viele hat Umfang 16?', zh: '周长 13 有 5 个三角形。周长 16 有几个？', en: 'The perimeter 13 has 5 triangles. How many does 16 have?' },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }],
      answer: 1,
      explain: {
        de: 'Jede Seite um 1 größer: Aus ungeradem Umfang U wird U + 3 mit gleich vielen Dreiecken.',
        zh: '每边加 1：奇数周长 U 变成 U + 3，个数相同。',
        en: 'Every side larger by 1: an odd perimeter U becomes U + 3 with equally many triangles.'
      }
    }
  ],
  ledger: [
    { v: 4, calc: () => 3 + 1, note: '' },
    { v: 9, calc: () => 5 + 3 + 1, note: '' },
    { v: 12, calc: () => 6 + 4 + 2, note: '' },
    { v: 16, calc: () => 7 + 5 + 3 + 1, note: '' },
    { v: 25, calc: () => 9 + 7 + 5 + 3 + 1, note: '' },
    { v: 7, calc: () => 4 + 2 + 1, note: '' },
    { v: 5.5, calc: () => 11 / 2, note: '' },
    { v: 14, calc: () => 11 + 3, note: '' },
    { v: 4.5, calc: () => 9 / 2, note: '' }
  ]
});
