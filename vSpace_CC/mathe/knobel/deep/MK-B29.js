/* MK-B29 · Wissen: Unendlich viele Primzahlen: ein Beweis, der seit Euklid hält */
Lab.deep({
  id: 'MK-B29',
  lead: {
    de: 'Niemand kann alle Primzahlen aufzählen. Trotzdem weiß man sicher, dass es keine letzte gibt. Der Beweis passt in drei Sätze und ist über 2000 Jahre alt.',
    zh: '没有人能列出所有质数。但可以肯定，没有最后一个。这个证明只有三句话，已有两千多年。',
    en: 'Nobody can list all primes. Yet we know for certain that there is no last one. The proof fits into three sentences and is over 2000 years old.'
  },
  seen: {
    de: '<table><tr><th>gewählte Primzahlen</th><th>N = Produkt + 1</th><th>Primfaktoren von N</th></tr><tr><td>2, 3</td><td>7</td><td>7</td></tr><tr><td>2, 7</td><td>15</td><td>3 und 5</td></tr><tr><td>2, 3, 5</td><td>31</td><td>31</td></tr><tr><td>3, 5, 11</td><td>166</td><td>2 und 83</td></tr><tr><td>2, 3, 5, 7, 11, 13</td><td>30031</td><td>59 und 509</td></tr></table>',
    zh: '<table><tr><th>选中的质数</th><th>N = 乘积 + 1</th><th>N 的质因数</th></tr><tr><td>2、3</td><td>7</td><td>7</td></tr><tr><td>2、7</td><td>15</td><td>3 和 5</td></tr><tr><td>2、3、5</td><td>31</td><td>31</td></tr><tr><td>3、5、11</td><td>166</td><td>2 和 83</td></tr><tr><td>2、3、5、7、11、13</td><td>30031</td><td>59 和 509</td></tr></table>',
    en: '<table><tr><th>chosen primes</th><th>N = product + 1</th><th>prime factors of N</th></tr><tr><td>2, 3</td><td>7</td><td>7</td></tr><tr><td>2, 7</td><td>15</td><td>3 and 5</td></tr><tr><td>2, 3, 5</td><td>31</td><td>31</td></tr><tr><td>3, 5, 11</td><td>166</td><td>2 and 83</td></tr><tr><td>2, 3, 5, 7, 11, 13</td><td>30,031</td><td>59 and 509</td></tr></table>'
  },
  why: {
    de: '**Warum bleibt immer der Rest 1?** Das Produkt enthält jede gewählte Primzahl als Faktor, es ist also durch jede teilbar. Die nächste Zahl, die durch 5 teilbar ist, kommt erst fünf Schritte später. Einen Schritt weiter ist der Rest 1.\n\n**Warum hat N überhaupt einen Primfaktor?** Suche den kleinsten Teiler von N, der größer als 1 ist. Wäre er zusammengesetzt, so hätte er selbst einen kleineren Teiler, und der würde auch N teilen. Also ist der kleinste Teiler eine Primzahl. Das gilt für jede Zahl ab 2.\n\n**Warum ist das ein Beweis für unendlich viele?** Der Gedankengang funktioniert mit jeder endlichen Liste, egal wie lang sie ist. Er liefert jedes Mal eine Primzahl, die fehlt. Eine vollständige endliche Liste kann es also nicht geben.\n\n**Was der Beweis nicht sagt:** Er behauptet nicht, dass N selbst eine Primzahl ist. 30031 ist das Gegenbeispiel. Er behauptet auch nicht, dass die neue Primzahl die nächste nach der Liste ist.\n\n**Warum beginnt man mit einer Liste und nicht mit „allen“ Primzahlen?** So braucht man keinen Widerspruch. Euklid zeigte es mit drei Primzahlen als Beispiel, und sein Gedankengang gilt für jede Anzahl.\n\n**Musterlösung: lange Lücken.** „Zeige, dass es 99 aufeinanderfolgende zusammengesetzte Zahlen gibt. Sei P das Produkt 1 · 2 · 3 · … · 100. Betrachte P + 2, P + 3, …, P + 100. Das sind 99 Zahlen. Für jedes k von 2 bis 100 ist P durch k teilbar, also auch P + k. Außerdem ist P + k größer als k. Also hat P + k einen Teiler, der weder 1 noch die Zahl selbst ist, und ist zusammengesetzt.“\n\nMan muss keine dieser riesigen Zahlen ausrechnen. Es genügt, von jeder **einen** Teiler zu kennen.',
    zh: '**为什么总是余 1？** 乘积里含有每个选中的质数，所以能被它们整除。下一个能被 5 整除的数，要再过五步才出现。只走一步，余数就是 1。\n\n**为什么 N 一定有质因数？** 找出 N 的大于 1 的最小因数。如果它是合数，它自己就有更小的因数，而那个因数也整除 N。所以最小的因数是质数。从 2 起的每个数都是这样。\n\n**为什么这就证明了有无穷多个？** 这个推理对任何有限的表都有效，不管多长。每次都给出一个表里没有的质数。所以不可能有完整的有限表。\n\n**证明没有说的事：** 它没有说 N 本身是质数，30031 就是反例。它也没有说新质数就是表后面的下一个质数。\n\n**为什么从一张表开始，而不是从“所有”质数开始？** 这样就不需要反证。欧几里得用三个质数作例子来说明，而他的推理对任意多个都成立。\n\n**标准解答：很长的空档。** “证明存在 99 个连续的合数。设 P 是乘积 1 × 2 × 3 × … × 100。考虑 P + 2，P + 3，…，P + 100，共 99 个数。对从 2 到 100 的每个 k，P 能被 k 整除，所以 P + k 也能。并且 P + k 大于 k。所以 P + k 有一个既不是 1 也不是它本身的因数，是合数。”\n\n这些巨大的数一个也不用算出来，只要知道每个数的**一个**因数就够了。',
    en: '**Why is the remainder always 1?** The product contains every chosen prime as a factor, so it is divisible by each. The next number that is divisible by 5 comes only five steps later. One step on, the remainder is 1.\n\n**Why does N have a prime factor at all?** Look for the smallest divisor of N that is larger than 1. If it were composite, it would have a smaller divisor itself, and that would divide N too. So the smallest divisor is a prime. This holds for every number from 2 on.\n\n**Why is this a proof for infinitely many?** The argument works with every finite list, no matter how long it is. Each time it delivers a prime that is missing. So there cannot be a complete finite list.\n\n**What the proof does not say:** it does not claim that N is a prime itself. 30,031 is the counterexample. Nor does it claim that the new prime is the next one after the list.\n\n**Why start with a list and not with “all” primes?** In this way no contradiction is needed. Euclid showed it with three primes as an example, and his argument holds for any number of them.\n\n**Model solution: long gaps.** “Show that there are 99 consecutive composite numbers. Let P be the product 1 · 2 · 3 · … · 100. Look at P + 2, P + 3, …, P + 100. These are 99 numbers. For every k from 2 to 100, P is divisible by k, so P + k is too. Besides, P + k is larger than k. So P + k has a divisor that is neither 1 nor the number itself, and it is composite.”\n\nYou need not calculate any of these huge numbers. It is enough to know **one** divisor of each.'
  },
  formula: {
    intro: { de: 'Aus den Primzahlen p₁, p₂, … , pₙ einer Liste entsteht:', zh: '由表中的质数 p₁，p₂，…，pₙ 得到：', en: 'From the primes p₁, p₂, … , pₙ of a list we get:' },
    eq: { de: 'N = p₁ · p₂ · … · pₙ + 1', zh: 'N = p₁ × p₂ × … × pₙ + 1', en: 'N = p₁ · p₂ · … · pₙ + 1' },
    read: { de: 'N lässt bei jeder Primzahl der Liste den Rest 1.', zh: 'N 除以表中每个质数都余 1。', en: 'N leaves the remainder 1 with every prime of the list.' },
    symbols: [
      ['N', { de: 'die gebaute Zahl', zh: '造出来的数', en: 'the number that is built' }],
      ['p₁, p₂, … , pₙ', { de: 'die Primzahlen der Liste', zh: '表中的质数', en: 'the primes of the list' }]
    ],
    example: { de: '2 · 3 · 5 · 7 + 1 = 211, und 211 ist eine Primzahl.', zh: '2 × 3 × 5 × 7 + 1 = 211，而 211 是质数。', en: '2 · 3 · 5 · 7 + 1 = 211, and 211 is a prime.' },
    deeper: {
      de: 'Primzahlen werden seltener: Bis 100 gibt es 25, zwischen 900 und 1000 nur noch 14. Trotzdem hören sie nicht auf. Ob es unendlich viele **Primzahlzwillinge** wie 11 und 13 gibt, weiß bis heute niemand.',
      zh: '质数会越来越稀：100 以内有 25 个，900 到 1000 之间只有 14 个，但永远不会用完。像 11 和 13 这样的**孪生质数**是否有无穷多对，至今没有人知道。',
      en: 'Primes get rarer: there are 25 up to 100, but only 14 between 900 and 1000. Still they never end. Whether there are infinitely many **twin primes** such as 11 and 13 nobody knows to this day.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Produkt plus 1 ist immer eine Primzahl.“', zh: '“乘积加 1 总是质数。”', en: '“The product plus 1 is always a prime.”' },
      fix: {
        de: '2 · 7 + 1 = 15 ist keine. Sicher ist nur: Die Primfaktoren stehen nicht auf der Liste.',
        zh: '2 × 7 + 1 = 15 就不是。能肯定的只是：它的质因数不在表中。',
        en: '2 · 7 + 1 = 15 is not. Only this is certain: the prime factors are not on the list.'
      }
    },
    {
      claim: { de: '„Man hat sehr viele gefunden, also sind es unendlich viele.“', zh: '“已经找到非常多，所以有无穷多个。”', en: '“Very many have been found, so there are infinitely many.”' },
      fix: {
        de: 'Auch eine Milliarde Beispiele wäre endlich. Erst der Gedankengang für **jede** Liste ist ein Beweis.',
        zh: '十亿个例子也是有限的。对**每一张**表都成立的推理才是证明。',
        en: 'Even a billion examples would be finite. Only the argument for **every** list is a proof.'
      }
    },
    {
      claim: { de: '„Nach einer langen Lücke kommt keine Primzahl mehr.“', zh: '“很长的空档之后就没有质数了。”', en: '“After a long gap no more primes come.”' },
      fix: { de: 'Lücken dürfen beliebig lang sein, aber jede endet.', zh: '空档可以要多长有多长，但每个空档都会结束。', en: 'Gaps may be as long as you like, but every one ends.' }
    }
  ],
  life: {
    de: '**Rekordjagd:** Im Oktober 2024 wurde eine Primzahl mit 41 024 320 Ziffern bekannt. Man erhält sie, wenn man die 2 genau 136 279 841-mal mit sich malnimmt und 1 abzieht. Die größte überhaupt ist sie sicher nicht.\n\n**Verschlüsselung:** Viele Verfahren im Internet brauchen zwei geheime große Primzahlen. Weil es so viele gibt, trifft man durch Raten praktisch nie dieselbe.\n\n**Aufgabe zum Weiterdenken:** Zeige: Es gibt unendlich viele Primzahlen mit dem Rest 3 beim Teilen durch 4. Nimm das Vierfache des Produkts einer Liste und ziehe 1 ab. Welchen Rest hat diese Zahl bei 4? Können alle ihre Primfaktoren den Rest 1 haben?',
    zh: '**追逐纪录：** 2024 年 10 月，人们宣布了一个有 41 024 320 位的质数。把 136 279 841 个 2 相乘再减 1，就得到它。它肯定不是最大的质数。\n\n**加密：** 互联网上的许多方法需要两个保密的大质数。因为质数非常多，靠猜几乎不可能猜到同一个。\n\n**思考题：** 证明：除以 4 余 3 的质数有无穷多个。取一张表的乘积的四倍，再减 1。这个数除以 4 余几？它的质因数能全都余 1 吗？',
    en: '**Chasing records:** in October 2024 a prime with 41,024,320 digits was announced. You get it by multiplying 136,279,841 twos and subtracting 1. It is certainly not the largest of all.\n\n**Encryption:** many methods on the internet need two secret large primes. Because there are so many, guessing practically never hits the same one.\n\n**A problem to think about:** show that there are infinitely many primes with remainder 3 when divided by 4. Take four times the product of a list and subtract 1. What remainder does this number have with 4? Can all its prime factors have the remainder 1?'
  },
  quiz: [
    {
      q: { de: 'Die Liste ist 2, 5, 7. Was ist N, und was folgt?', zh: '表中是 2、5、7。N 是多少？说明什么？', en: 'The list is 2, 5, 7. What is N, and what follows?' },
      options: [
        { de: '71, und 71 steht nicht auf der Liste', zh: '71，它不在表中', en: '71, and 71 is not on the list' },
        { de: '70, und die Liste ist vollständig', zh: '70，表是完整的', en: '70, and the list is complete' },
        { de: '71, also ist 71 die größte Primzahl', zh: '71，所以 71 是最大的质数', en: '71, so 71 is the largest prime' }
      ],
      answer: 0,
      explain: {
        de: '2 · 5 · 7 + 1 = 71, eine neue Primzahl. Sie ist aber nicht die größte.',
        zh: '2 × 5 × 7 + 1 = 71，是一个新质数，但不是最大的。',
        en: '2 · 5 · 7 + 1 = 71, a new prime. But it is not the largest.'
      }
    },
    {
      q: {
        de: 'P ist das Produkt der Zahlen von 1 bis 20. Warum ist P + 13 sicher zusammengesetzt?',
        zh: 'P 是 1 到 20 的乘积。为什么 P + 13 一定是合数？',
        en: 'P is the product of the numbers from 1 to 20. Why is P + 13 certainly composite?'
      },
      options: [
        { de: 'weil P gerade ist', zh: '因为 P 是偶数', en: 'because P is even' },
        { de: 'weil es durch 13 teilbar und größer als 13 ist', zh: '因为它能被 13 整除，又比 13 大', en: 'because it is divisible by 13 and larger than 13' },
        { de: 'weil es durch alle Zahlen bis 20 teilbar ist', zh: '因为它能被 20 以内的所有数整除', en: 'because it is divisible by all numbers up to 20' }
      ],
      answer: 1,
      explain: { de: 'P und 13 sind beide durch 13 teilbar, also auch die Summe.', zh: 'P 和 13 都能被 13 整除，和也能。', en: 'P and 13 are both divisible by 13, so the sum is too.' }
    },
    {
      q: { de: 'Was beweist Euklids Gedankengang genau?', zh: '欧几里得的推理究竟证明了什么？', en: 'What exactly does Euclid’s argument prove?' },
      options: [
        { de: 'Es gibt eine Formel für alle Primzahlen.', zh: '有一个公式能给出所有质数。', en: 'There is a formula for all primes.' },
        { de: 'Nach jeder Primzahl kommt bald die nächste.', zh: '每个质数之后很快就有下一个。', en: 'After every prime the next one comes soon.' },
        { de: 'Auf jeder endlichen Liste fehlt eine Primzahl.', zh: '每张有限的表都缺少某个质数。', en: 'On every finite list a prime is missing.' }
      ],
      answer: 2,
      explain: { de: 'Über Formeln oder Abstände sagt er nichts.', zh: '关于公式或间距，它什么也没有说。', en: 'It says nothing about formulas or distances.' }
    }
  ],
  ledger: [
    { v: 7, calc: () => 2 * 3 + 1, note: '' },
    { v: 15, calc: () => 2 * 7 + 1, note: '' },
    { v: 31, calc: () => 30 + 1, note: '' },
    { v: 166, calc: () => 3 * 5 * 11 + 1, note: '' },
    { v: 83, calc: () => 166 / 2, note: '' },
    { v: 30031, calc: () => 2 * 3 * 5 * 7 * 11 * 13 + 1, note: '' },
    { v: 509, calc: () => 30031 / 59, note: '' },
    { v: 99, calc: () => 100 - 1, note: '' },
    { v: 211, calc: () => 210 + 1, note: '' },
    { v: 71, calc: () => 2 * 5 * 7 + 1, note: '' }
  ]
});
