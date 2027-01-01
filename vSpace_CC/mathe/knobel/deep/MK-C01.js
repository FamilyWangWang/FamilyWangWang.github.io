/* MK-C01 · Wissen: Warum Euklids Verfahren immer klappt */
Lab.deep({
  id: 'MK-C01',
  lead: {
    de: 'Man teilt mit Rest, wirft die größere Zahl weg und macht mit dem Rest weiter. Dass dabei kein gemeinsamer Teiler verloren geht, ist einer der nützlichsten Gedanken der Zahlentheorie.',
    zh: '带余相除，丢掉较大的数，用余数继续。这样做不会丢失任何公因数，这是数论中最有用的思想之一。',
    en: 'You divide with remainder, throw away the larger number and go on with the remainder. That no common divisor is lost in this is one of the most useful ideas of number theory.'
  },
  seen: {
    de: '<table><tr><th>Zahlen</th><th>Schritte</th><th>ggT</th></tr><tr><td>30 und 18</td><td>30 = 1 · 18 + 12<br>18 = 1 · 12 + 6<br>12 = 2 · 6 + 0</td><td>6</td></tr><tr><td>34 und 10</td><td>34 = 3 · 10 + 4<br>10 = 2 · 4 + 2<br>4 = 2 · 2 + 0</td><td>2</td></tr><tr><td>34 und 21</td><td>sieben Schritte, Reste 13, 8, 5, 3, 2, 1, 0</td><td>1</td></tr></table>',
    zh: '<table><tr><th>两数</th><th>步骤</th><th>最大公因数</th></tr><tr><td>30 和 18</td><td>30 = 1 × 18 + 12<br>18 = 1 × 12 + 6<br>12 = 2 × 6 + 0</td><td>6</td></tr><tr><td>34 和 10</td><td>34 = 3 × 10 + 4<br>10 = 2 × 4 + 2<br>4 = 2 × 2 + 0</td><td>2</td></tr><tr><td>34 和 21</td><td>七步，余数 13、8、5、3、2、1、0</td><td>1</td></tr></table>',
    en: '<table><tr><th>numbers</th><th>steps</th><th>gcd</th></tr><tr><td>30 and 18</td><td>30 = 1 · 18 + 12<br>18 = 1 · 12 + 6<br>12 = 2 · 6 + 0</td><td>6</td></tr><tr><td>34 and 10</td><td>34 = 3 · 10 + 4<br>10 = 2 · 4 + 2<br>4 = 2 · 2 + 0</td><td>2</td></tr><tr><td>34 and 21</td><td>seven steps, remainders 13, 8, 5, 3, 2, 1, 0</td><td>1</td></tr></table>'
  },
  why: {
    de: '**Warum teilt ein gemeinsamer Teiler auch die Differenz?** Ist a = f · m und b = f · k, dann ist a − b = f · (m − k). Auch a − 2b, a − 3b und so weiter sind Vielfache von f. Der Rest bei der Division ist genau so eine Zahl: r = a − q · b.\n\n**Warum kommen keine neuen Teiler dazu?** Man muss auch rückwärts schließen. Teilt f die Zahlen b und r, dann teilt f auch q · b + r, und das ist a. Die Paare (a, b) und (b, r) haben also **genau dieselben** gemeinsamen Teiler. Damit ist auch der größte derselbe.\n\n**Warum hört das Verfahren auf?** Der Rest ist immer kleiner als die Zahl, durch die geteilt wird. Die Reste werden also von Schritt zu Schritt kleiner, bleiben aber ganze Zahlen ab 0. Eine solche Folge muss nach endlich vielen Schritten bei 0 ankommen.\n\n**Warum steht am Ende der ggT da?** Im letzten Schritt geht die Division auf. Dann ist das Paar (g, 0) erreicht. Jede Zahl teilt 0, denn 0 = 0 · f. Der größte gemeinsame Teiler von g und 0 ist darum g selbst.\n\n**Was hat das mit den Quadraten zu tun?** Ein Rechteck a × b lässt sich genau dann mit Fliesen der Seite f belegen, wenn f beide Seiten teilt. Schneidet man ein Quadrat b × b ab, bleibt (a − b) × b. In dieses Stück passen dieselben Fliesen. Mehrere gleich große Quadrate hintereinander entsprechen einer einzigen Division: Ihre Anzahl ist q, der übrige Streifen hat die Breite r.\n\n**Warum ist das so schnell?** Nach zwei Schritten ist die größere Zahl mehr als halbiert. Denn ist b höchstens halb so groß wie a, dann ist auch der Rest r kleiner als die Hälfte von a. Ist b größer als die Hälfte, passt es nur einmal hinein, und r = a − b ist wieder kleiner als die Hälfte. Für zwei sechsstellige Zahlen braucht man deshalb nie mehr als ungefähr 30 Divisionen. Alle Teiler durchzuprobieren könnte Hunderttausende Schritte kosten. Am langsamsten ist das Verfahren bei benachbarten Fibonacci-Zahlen, weil dann jedes Mal nur ein Quadrat hineinpasst.\n\n**Wie findet man eine Zerlegung ax + by = ggT?** Man liest die Rechnung rückwärts. Für 30 und 18 ist 6 = 18 − 12 und 12 = 30 − 18. Einsetzen ergibt 6 = 18 − (30 − 18) = 2 · 18 − 30. Solche Darstellungen gibt es immer. Sie zeigen zum Beispiel, welche Mengen man mit zwei Krügen abmessen kann.\n\n**Geht das auch mit drei Zahlen?** Ja. Bestimme zuerst den ggT von zweien und dann den ggT aus diesem Ergebnis und der dritten Zahl. Bei 30, 18 und 45 ist ggT(30, 18) = 6 und ggT(6, 45) = 3. Das ist erlaubt, weil jede Zahl, die 30 und 18 teilt, auch ihren ggT 6 teilt. Man sieht das an der Darstellung 6 = 2 · 18 − 30: Rechts stehen nur Vielfache des gemeinsamen Teilers. Die Reihenfolge der drei Zahlen spielt keine Rolle.\n\n**Und wie bekommt man das kgV?** Es gilt kgV = a · b : ggT. Für 30 und 18 ist das 540 : 6 = 90. Nach 90 Einheiten treffen sich also Schritte der Länge 30 und der Länge 18 zum ersten Mal wieder. So liefert ein einziges schnelles Verfahren beide Größen, und zwar ohne Primfaktoren.\n\n**Musterlösung: eine typische Wettbewerbsaufgabe.** „Behauptung: Der Bruch (2n + 1)/(3n + 1) lässt sich für keine natürliche Zahl n kürzen. Sei f ein gemeinsamer Teiler von 2n + 1 und 3n + 1. Dann teilt f auch 3 · (2n + 1) = 6n + 3 und 2 · (3n + 1) = 6n + 2. Also teilt f auch die Differenz, und die ist 1. Somit ist f = 1, und der Bruch ist gekürzt.“\n\nDer Trick besteht darin, passende Vielfache so zu wählen, dass n **verschwindet**. Was dann noch übrig bleibt, ist eine feste Zahl, die jeder gemeinsame Teiler teilen muss.',
    zh: '**为什么公因数也整除差？** 如果 a = f × m，b = f × k，那么 a − b = f × (m − k)。a − 2b、a − 3b 等也都是 f 的倍数。除法的余数正好是这样的数：r = a − q × b。\n\n**为什么不会多出新的因数？** 还必须反过来推。如果 f 整除 b 和 r，那么 f 也整除 q × b + r，这就是 a。所以数对 (a, b) 与 (b, r) 的公因数**完全相同**，最大的那个当然也相同。\n\n**为什么这个方法会结束？** 余数总比除数小。余数一步步变小，但始终是不小于 0 的整数。这样的数列经过有限步必定到 0。\n\n**为什么最后得到的就是最大公因数？** 最后一步正好除尽，得到数对 (g, 0)。每个数都整除 0，因为 0 = 0 × f。所以 g 和 0 的最大公因数就是 g 本身。\n\n**这和正方形有什么关系？** 长方形 a × b 能用边长 f 的瓷砖铺满，当且仅当 f 整除两条边。切下一个 b × b 的正方形，剩下 (a − b) × b，能铺它的瓷砖与原来相同。连续几个一样大的正方形就是一次除法：个数是 q，剩下的长条宽 r。\n\n**为什么这么快？** 每过两步，较大的数就减少一半以上。因为如果 b 不超过 a 的一半，余数 r 比 b 小，也就小于 a 的一半。如果 b 超过一半，就只放得下一次，r = a − b 仍然小于一半。所以两个六位数最多只需大约 30 次除法，而逐个试因数可能要几十万步。最慢的是相邻的斐波那契数，因为每次只放得下一个正方形。\n\n**怎样找到 ax + by = 最大公因数 的写法？** 把计算倒着读。对 30 和 18：6 = 18 − 12，12 = 30 − 18。代入得 6 = 18 − (30 − 18) = 2 × 18 − 30。这样的写法总是存在，例如可以说明用两个水壶能量出哪些水量。\n\n**三个数也可以吗？** 可以。先求两个数的最大公因数，再求这个结果与第三个数的最大公因数。对 30、18 和 45：(30, 18) = 6，(6, 45) = 3。之所以可以，是因为整除 30 和 18 的数也整除它们的最大公因数 6。从写法 6 = 2 × 18 − 30 就能看出：右边都是公因数的倍数。三个数的先后顺序无所谓。\n\n**最小公倍数怎么求？** 最小公倍数 = a × b ÷ 最大公因数。对 30 和 18 是 540 ÷ 6 = 90。也就是说，步长 30 和步长 18 在 90 处第一次重新相遇。这样一个快速的方法就给出两个量，而且不用质因数。\n\n**标准解答：一道典型的竞赛题。** “命题：对任何自然数 n，分数 (2n + 1)/(3n + 1) 都不能约分。设 f 是 2n + 1 与 3n + 1 的公因数。那么 f 也整除 3 × (2n + 1) = 6n + 3 和 2 × (3n + 1) = 6n + 2，因而整除它们的差，也就是 1。所以 f = 1，分数已是最简。”\n\n诀窍在于选取合适的倍数，使 n **消失**。剩下的是一个固定的数，每个公因数都必须整除它。',
    en: '**Why does a common divisor also divide the difference?** If a = f · m and b = f · k, then a − b = f · (m − k). a − 2b, a − 3b and so on are multiples of f too. The remainder in the division is exactly such a number: r = a − q · b.\n\n**Why are no new divisors added?** You also have to argue backwards. If f divides the numbers b and r, then f also divides q · b + r, and that is a. So the pairs (a, b) and (b, r) have **exactly the same** common divisors. Hence the largest one is the same too.\n\n**Why does the method stop?** The remainder is always smaller than the number you divide by. So the remainders get smaller from step to step but stay whole numbers from 0 on. Such a sequence must arrive at 0 after finitely many steps.\n\n**Why is the gcd there at the end?** In the last step the division works out. Then the pair (g, 0) is reached. Every number divides 0, because 0 = 0 · f. So the greatest common divisor of g and 0 is g itself.\n\n**What does this have to do with the squares?** A rectangle a × b can be covered with tiles of side f exactly when f divides both sides. If you cut off a square b × b, (a − b) × b remains. The same tiles fit into this piece. Several equal squares in a row correspond to a single division: their number is q, the strip left over has width r.\n\n**Why is this so fast?** After two steps the larger number is more than halved. For if b is at most half as large as a, the remainder r is also smaller than half of a. If b is larger than half, it fits in only once, and r = a − b is again smaller than half. So for two six-digit numbers you never need more than about 30 divisions. Trying all divisors could cost hundreds of thousands of steps. The method is slowest for neighbouring Fibonacci numbers, because then only one square fits each time.\n\n**How do you find a representation ax + by = gcd?** You read the calculation backwards. For 30 and 18, 6 = 18 − 12 and 12 = 30 − 18. Substituting gives 6 = 18 − (30 − 18) = 2 · 18 − 30. Such representations always exist. They show, for example, which amounts you can measure with two jugs.\n\n**Does this also work with three numbers?** Yes. First find the gcd of two of them and then the gcd of this result and the third number. For 30, 18 and 45, gcd(30, 18) = 6 and gcd(6, 45) = 3. This is allowed because every number that divides 30 and 18 also divides their gcd 6. You can see it from the representation 6 = 2 · 18 − 30: there are only multiples of the common divisor on the right. The order of the three numbers does not matter.\n\n**And how do you get the lcm?** lcm = a · b : gcd. For 30 and 18 this is 540 : 6 = 90. So steps of length 30 and of length 18 meet again for the first time after 90 units. In this way one single fast method gives both quantities, and without prime factors.\n\n**Model solution: a typical competition problem.** “Claim: the fraction (2n + 1)/(3n + 1) cannot be reduced for any natural number n. Let f be a common divisor of 2n + 1 and 3n + 1. Then f also divides 3 · (2n + 1) = 6n + 3 and 2 · (3n + 1) = 6n + 2. So f also divides the difference, and that is 1. Hence f = 1, and the fraction is in lowest terms.”\n\nThe trick is to choose suitable multiples so that n **disappears**. What is left then is a fixed number that every common divisor must divide.'
  },
  formula: {
    intro: { de: 'Der Kern des Verfahrens:', zh: '方法的核心：', en: 'The core of the method:' },
    eq: { de: 'ggT(a, b) = ggT(b, r)  mit  a = q · b + r', zh: '(a, b) = (b, r)，其中 a = q × b + r', en: 'gcd(a, b) = gcd(b, r)  with  a = q · b + r' },
    read: {
      de: 'Ersetze die größere Zahl durch den Rest. Der größte gemeinsame Teiler bleibt gleich.',
      zh: '用余数代替较大的数，最大公因数不变。',
      en: 'Replace the larger number by the remainder. The greatest common divisor stays the same.'
    },
    symbols: [
      ['a, b', { de: 'die beiden Zahlen, a ist die größere', zh: '两个数，a 较大', en: 'the two numbers, a is the larger' }],
      ['q', { de: 'wie oft b in a passt', zh: 'a 里有几个 b', en: 'how often b fits into a' }],
      ['r', { de: 'der Rest, kleiner als b', zh: '余数，小于 b', en: 'the remainder, smaller than b' }]
    ],
    example: { de: 'ggT(84, 30) = ggT(30, 24) = ggT(24, 6) = 6.', zh: '(84, 30) = (30, 24) = (24, 6) = 6。', en: 'gcd(84, 30) = gcd(30, 24) = gcd(24, 6) = 6.' },
    deeper: {
      de: 'Euklid beschrieb das Verfahren mit Strecken: Man zieht die kürzere so oft wie möglich von der längeren ab. Bei manchen Strecken hört das nie auf, zum Beispiel bei Seite und Diagonale eines Quadrats. Es gibt dann keinen gemeinsamen Maßstab, und das Verhältnis der Längen ist **irrational**.',
      zh: '欧几里得是用线段来描述的：从较长的线段上尽可能多次减去较短的。对有些线段，这永远不会结束，例如正方形的边和对角线。这时不存在公共的量尺，长度之比是**无理数**。',
      en: 'Euclid described the method with line segments: you subtract the shorter from the longer as often as possible. For some segments this never ends, for example for the side and the diagonal of a square. Then there is no common measure, and the ratio of the lengths is **irrational**.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der ggT ist der letzte Rest, also 0.“', zh: '“最大公因数是最后的余数，也就是 0。”', en: '“The gcd is the last remainder, so 0.”' },
      fix: {
        de: 'Gemeint ist der letzte Rest **vor** der 0. Geht schon die erste Division auf, ist die kleinere Zahl der ggT.',
        zh: '指的是 0 **之前**的最后一个余数。如果第一次就除尽，较小的数就是最大公因数。',
        en: 'What is meant is the last remainder **before** 0. If the first division already works out, the smaller number is the gcd.'
      }
    },
    {
      claim: { de: '„Große Zahlen haben auch einen großen ggT.“', zh: '“数大，最大公因数也大。”', en: '“Large numbers also have a large gcd.”' },
      fix: {
        de: '1000 und 1001 sind teilerfremd. Der ggT kann nicht größer sein als der Unterschied der Zahlen, wenn sie verschieden sind.',
        zh: '1000 和 1001 互质。两个不同的数，最大公因数不会超过它们的差。',
        en: '1000 and 1001 are coprime. The gcd cannot be larger than the difference of the numbers if they are different.'
      }
    },
    {
      claim: { de: '„Man muss erst in Primfaktoren zerlegen.“', zh: '“必须先分解质因数。”', en: '“You have to split into prime factors first.”' },
      fix: {
        de: 'Das geht auch, ist aber bei großen Zahlen viel langsamer. Euklid braucht keine einzige Primzahl.',
        zh: '那样也行，但数大时慢得多。欧几里得的方法一个质数也不需要。',
        en: 'That works too but is much slower for large numbers. Euclid does not need a single prime number.'
      }
    }
  ],
  life: {
    de: '**Brüche kürzen:** Um 84/30 zu kürzen, teilst du beide Zahlen durch ihren ggT 6 und erhältst 14/5. Mit dem ggT ist der Bruch in einem Schritt fertig.\n\n**Sicher im Netz:** Beim Verschlüsseln nach dem RSA-Verfahren muss man prüfen, ob riesige Zahlen teilerfremd sind. Das geht nur, weil Euklids Verfahren so schnell ist.\n\n**Zum Ausprobieren:** Schneide aus kariertem Papier ein Rechteck mit 21 × 15 Kästchen. Falte und schneide immer wieder das größte Quadrat ab. Welche Größe hat das letzte?\n\n**Aufgabe zum Weiterdenken:** Für welche natürlichen Zahlen n ab 1 lässt sich der Bruch (n + 7)/(n + 2) kürzen? (Tipp: Die Differenz von Zähler und Nenner ist immer dieselbe.)',
    zh: '**约分：** 要把 84/30 约分，就把两个数都除以最大公因数 6，得 14/5。用最大公因数，一步到位。\n\n**网络安全：** RSA 加密时必须检查巨大的数是否互质。这只因为欧几里得的方法很快才做得到。\n\n**动手试试：** 从方格纸上剪一个 21 × 15 格的长方形，不断折出并剪下最大的正方形。最后一个有多大？\n\n**思考题：** 对哪些正整数 n，分数 (n + 7)/(n + 2) 可以约分？（提示：分子与分母的差总是相同的。）',
    en: '**Reducing fractions:** to reduce 84/30 you divide both numbers by their gcd 6 and get 14/5. With the gcd the fraction is done in one step.\n\n**Safe on the net:** encryption by the RSA method requires checking whether huge numbers are coprime. That is only possible because Euclid’s method is so fast.\n\n**Try it out:** cut a rectangle of 21 × 15 squares from squared paper. Keep folding and cutting off the largest square. What size is the last one?\n\n**A problem to think about:** for which natural numbers n from 1 on can the fraction (n + 7)/(n + 2) be reduced? (Hint: the difference between numerator and denominator is always the same.)'
  },
  quiz: [
    {
      q: { de: 'Welchen ggT haben 1001 und 91?', zh: '1001 和 91 的最大公因数是多少？', en: 'What is the gcd of 1001 and 91?' },
      options: [{ de: '13', zh: '13', en: '13' }, { de: '91', zh: '91', en: '91' }, { de: '7', zh: '7', en: '7' }],
      answer: 1,
      explain: { de: '1001 = 11 · 91 + 0. Die Division geht sofort auf.', zh: '1001 = 11 × 91 + 0，一次就除尽。', en: '1001 = 11 · 91 + 0. The division works out at once.' }
    },
    {
      q: {
        de: 'f teilt 5n + 3 und 2n + 1. Welche Zahl muss f **immer** teilen?',
        zh: 'f 整除 5n + 3 和 2n + 1。f **一定**整除哪个数？',
        en: 'f divides 5n + 3 and 2n + 1. Which number must f **always** divide?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '3', zh: '3', en: '3' }, { de: '5', zh: '5', en: '5' }],
      answer: 0,
      explain: { de: '2 · (5n + 3) − 5 · (2n + 1) = 6 − 5 = 1.', zh: '2 × (5n + 3) − 5 × (2n + 1) = 6 − 5 = 1。', en: '2 · (5n + 3) − 5 · (2n + 1) = 6 − 5 = 1.' }
    },
    {
      q: {
        de: 'Zwei verschiedene Zahlen zwischen 50 und 100 sollen einen möglichst großen ggT haben. Wie groß kann er höchstens sein? (50 und 100 sind erlaubt.)',
        zh: '在 50 到 100 之间（含 50 和 100）取两个不同的数，最大公因数最大能是多少？',
        en: 'Two different numbers between 50 and 100 are to have the largest possible gcd. How large can it be at most? (50 and 100 are allowed.)'
      },
      options: [{ de: '25', zh: '25', en: '25' }, { de: '49', zh: '49', en: '49' }, { de: '50', zh: '50', en: '50' }],
      answer: 2,
      explain: {
        de: 'Der ggT ist höchstens so groß wie der Unterschied, also höchstens 50. Mit 50 und 100 wird das erreicht.',
        zh: '最大公因数不超过两数之差，所以最多 50。50 和 100 正好达到。',
        en: 'The gcd is at most as large as the difference, so at most 50. With 50 and 100 this is reached.'
      }
    }
  ],
  ledger: [
    { v: 90, calc: () => 30 * 18 / 6, note: '' },
    { v: 6, calc: () => 2 * 18 - 30, note: '' },
    { v: 2.8, calc: () => 84 / 30, note: '' },
    { v: 2.8, calc: () => 14 / 5, note: '' },
    { v: 1001, calc: () => 11 * 91, note: '' },
    { v: 3, calc: () => 21 - 15 - 3, note: '' }
  ]
});
