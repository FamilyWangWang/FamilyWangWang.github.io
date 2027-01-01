/* MK-B12 · Wissen: Nur der Rest zählt */
Lab.deep({
  id: 'MK-B12',
  lead: {
    de: 'Viele Fragen nach riesigen Zahlen werden winzig, sobald man nur noch den Rest betrachtet. Man darf mit Resten addieren und multiplizieren, als wären es die Zahlen selbst.',
    zh: '许多关于巨大数字的问题，只看余数就会变得很小。余数可以像原来的数一样相加、相乘。',
    en: 'Many questions about huge numbers become tiny as soon as you look only at the remainder. You may add and multiply with remainders as if they were the numbers themselves.'
  },
  seen: {
    de: '<table><tr><th>Frage</th><th>Kreis</th><th>Rechnung</th><th>Antwort</th></tr><tr><td>100 Tage nach Freitag</td><td>7 Tage</td><td>100 = 14 · 7 + 2</td><td>Sonntag</td></tr><tr><td>letzte Ziffer von 7 hoch 8</td><td>7, 9, 3, 1</td><td>8 = 2 · 4 + 0</td><td>1</td></tr><tr><td>Quadratzahl durch 4</td><td>–</td><td>gerade / ungerade</td><td>Rest 0 / Rest 1</td></tr></table>',
    zh: '<table><tr><th>问题</th><th>循环</th><th>计算</th><th>答案</th></tr><tr><td>周五之后 100 天</td><td>7 天</td><td>100 = 14 × 7 + 2</td><td>周日</td></tr><tr><td>7 的 8 次方的末位</td><td>7、9、3、1</td><td>8 = 2 × 4 + 0</td><td>1</td></tr><tr><td>平方数除以 4</td><td>–</td><td>偶数 / 奇数</td><td>余 0 / 余 1</td></tr></table>',
    en: '<table><tr><th>question</th><th>circle</th><th>calculation</th><th>answer</th></tr><tr><td>100 days after Friday</td><td>7 days</td><td>100 = 14 · 7 + 2</td><td>Sunday</td></tr><tr><td>last digit of 7 to the power of 8</td><td>7, 9, 3, 1</td><td>8 = 2 · 4 + 0</td><td>1</td></tr><tr><td>square number for 4</td><td>–</td><td>even / odd</td><td>remainder 0 / remainder 1</td></tr></table>'
  },
  why: {
    de: '**Was bedeutet „gleicher Rest“?** Zwei Zahlen haben bei 7 genau dann denselben Rest, wenn ihr Unterschied ein Vielfaches von 7 ist. 2 und 100 unterscheiden sich um 98 = 14 · 7. Auf dem Wochenkreis liegen sie am selben Platz.\n\n**Warum darf man Reste addieren?** Schreibe beide Zahlen als „volle Runden plus Rest“. Beim Addieren kommen volle Runden zu vollen Runden und Rest zu Rest. Die Runden ändern den Platz auf dem Kreis nicht. Ist die Summe der Reste zu groß, zieht man noch eine Runde ab.\n\n**Warum darf man Reste auch multiplizieren?** Nimm 8 · 9 bei 7. 8 = 7 + 1 und 9 = 7 + 2. Beim Ausmultiplizieren enthält jeder Teil außer 1 · 2 den Faktor 7. Es bleibt also der Rest 1 · 2 = 2. Probe: 72 = 10 · 7 + 2.\n\n**Warum wiederholen sich letzte Ziffern?** Die nächste letzte Ziffer hängt nur von der vorigen ab. Es gibt höchstens zehn verschiedene Ziffern. Irgendwann **muss** eine doppelt vorkommen, und ab da läuft alles im Kreis. Das ist das Schubfachprinzip. Bei 2, 3 und 7 ist der Kreis 4 lang, bei 4 und 9 nur 2, bei 5 und 6 nur 1.\n\n**Warum haben Quadratzahlen nur die Reste 0 und 1 bei 4?** Jede Zahl ist gerade, also 2k, oder ungerade, also 2k + 1. Das Quadrat ist dann 4k² oder 4k² + 4k + 1. Im Bild sind die zweimal 2k Würfel die beiden Randstreifen und die 1 der rote Eckwürfel.\n\n**Darf man auch mit negativen Resten rechnen?** Ja, und das spart Arbeit. 6 liegt auf dem Siebenerkreis einen Schritt **vor** der 0, also darf man statt 6 auch −1 schreiben. Dann ist 6 · 6 · 6 · 6 dasselbe wie (−1) · (−1) · (−1) · (−1) = 1. Probe: 6 hoch 4 ist 1296 = 185 · 7 + 1. Liegt eine Zahl knapp unter einem Vielfachen, ist der negative Rest fast immer bequemer.\n\n**Musterlösung.** „Behauptung: Die Summe zweier Quadratzahlen lässt bei 4 nie den Rest 3. Jede Quadratzahl hat den Rest 0 oder 1. Für die Summe kommen also nur 0 + 0 = 0, 0 + 1 = 1 und 1 + 1 = 2 infrage. Der Rest 3 ist nicht dabei.“ Damit ist sofort klar: 2027 = 506 · 4 + 3 ist **keine** Summe zweier Quadratzahlen. Dafür muss man kein einziges Quadrat ausprobieren.\n\n**Wie findet man den richtigen Kreis?** Oft helfen 2, 3, 4, 9 und 10. Bei Quadraten ist 4 ein guter erster Versuch, bei Ziffern 9, bei Endziffern 10. Führt ein Kreis nicht zum Ziel, probiere einfach den nächsten.',
    zh: '**“余数相同”是什么意思？** 两个数除以 7 余数相同，当且仅当它们的差是 7 的倍数。2 和 100 相差 98 = 14 × 7，在星期的圆圈上位于同一处。\n\n**为什么余数可以相加？** 把两个数都写成“整圈加余数”。相加时整圈加整圈，余数加余数。整圈不改变在圆圈上的位置。如果余数之和太大，再减去一圈。\n\n**为什么余数也可以相乘？** 以 8 × 9 除以 7 为例：8 = 7 + 1，9 = 7 + 2。展开后，除了 1 × 2，每一部分都含因数 7，所以余数是 1 × 2 = 2。检验：72 = 10 × 7 + 2。\n\n**为什么末位数字会重复？** 下一个末位只取决于前一个。不同的数字最多十个，迟早**必有**一个出现两次，从那里开始就循环了。这就是抽屉原理。2、3、7 的循环长 4，4 和 9 只有 2，5 和 6 只有 1。\n\n**为什么平方数除以 4 只余 0 或 1？** 每个数不是偶数 2k，就是奇数 2k + 1。平方是 4k² 或 4k² + 4k + 1。图中两份 2k 个方块就是两条边条，1 就是角上的红方块。\n\n**可以用负的余数吗？** 可以，而且省事。在 7 的圆圈上，6 就在 0 的**前**一格，所以可以把 6 写成 −1。于是 6 × 6 × 6 × 6 就等同于 (−1) × (−1) × (−1) × (−1) = 1。检验：6 的 4 次方是 1296 = 185 × 7 + 1。如果一个数略小于某个倍数，用负余数几乎总是更方便。\n\n**标准解答。** “命题：两个平方数之和除以 4 绝不余 3。每个平方数余 0 或 1，所以和的余数只可能是 0 + 0 = 0、0 + 1 = 1、1 + 1 = 2，没有 3。”于是立刻知道：2027 = 506 × 4 + 3 **不是**两个平方数之和，一个平方也不用试。\n\n**怎样找到合适的圆圈？** 2、3、4、9 和 10 常常有用。遇到平方先试 4，遇到数字先试 9，遇到末位先试 10。一个圆圈行不通，就换下一个。',
    en: '**What does “same remainder” mean?** Two numbers have the same remainder for 7 exactly when their difference is a multiple of 7. 2 and 100 differ by 98 = 14 · 7. On the circle of the week they lie in the same place.\n\n**Why may you add remainders?** Write both numbers as “full rounds plus remainder”. When adding, full rounds go with full rounds and remainder with remainder. The rounds do not change the place on the circle. If the sum of the remainders is too large, you subtract one more round.\n\n**Why may you multiply remainders too?** Take 8 · 9 for 7. 8 = 7 + 1 and 9 = 7 + 2. When you multiply out, every part except 1 · 2 contains the factor 7. So the remainder 1 · 2 = 2 is left. Check: 72 = 10 · 7 + 2.\n\n**Why do last digits repeat?** The next last digit depends only on the previous one. There are at most ten different digits. At some point one **must** occur twice, and from there everything runs in a circle. That is the pigeonhole principle. For 2, 3 and 7 the circle has length 4, for 4 and 9 only 2, for 5 and 6 only 1.\n\n**Why do square numbers have only the remainders 0 and 1 for 4?** Every number is even, so 2k, or odd, so 2k + 1. The square is then 4k² or 4k² + 4k + 1. In the picture the two lots of 2k cubes are the two border strips and the 1 is the red corner cube.\n\n**May you use negative remainders too?** Yes, and it saves work. On the circle of seven, 6 lies one step **before** 0, so you may write −1 instead of 6. Then 6 · 6 · 6 · 6 is the same as (−1) · (−1) · (−1) · (−1) = 1. Check: 6 to the power of 4 is 1296 = 185 · 7 + 1. If a number lies just below a multiple, the negative remainder is almost always more convenient.\n\n**Model solution.** “Claim: the sum of two square numbers never leaves the remainder 3 for 4. Every square number has the remainder 0 or 1. So for the sum only 0 + 0 = 0, 0 + 1 = 1 and 1 + 1 = 2 are possible. The remainder 3 is not among them.” This makes it clear at once: 2027 = 506 · 4 + 3 is **not** a sum of two square numbers. You need not try a single square for that.\n\n**How do you find the right circle?** 2, 3, 4, 9 and 10 often help. For squares 4 is a good first attempt, for digits 9, for last digits 10. If one circle does not lead to the goal, simply try the next.'
  },
  formula: {
    intro: { de: 'Teilen mit Rest:', zh: '带余除法：', en: 'Division with remainder:' },
    eq: { de: 'n = q · m + r,  0 ≤ r < m', zh: 'n = q × m + r，0 ≤ r < m', en: 'n = q · m + r,  0 ≤ r < m' },
    read: {
      de: 'n besteht aus q vollen Runden der Länge m und dem Rest r.',
      zh: 'n 由 q 个长度为 m 的整圈和余数 r 组成。',
      en: 'n consists of q full rounds of length m and the remainder r.'
    },
    symbols: [
      ['m', { de: 'Länge des Kreises', zh: '圆圈的长度', en: 'length of the circle' }],
      ['q', { de: 'volle Runden', zh: '整圈数', en: 'full rounds' }],
      ['r', { de: 'Rest', zh: '余数', en: 'remainder' }]
    ],
    example: { de: '100 = 14 · 7 + 2', zh: '100 = 14 × 7 + 2', en: '100 = 14 · 7 + 2' },
    deeper: {
      de: 'Mathematiker schreiben 100 ≡ 2 (mod 7) und lesen: „100 ist kongruent zu 2 modulo 7.“ Carl Friedrich Gauß führte dieses Zeichen 1801 ein. Vorsicht beim Kürzen: 6 und 2 haben bei 4 denselben Rest, 3 und 1 aber nicht.',
      zh: '数学家写作 100 ≡ 2 (mod 7)，读作“100 与 2 模 7 同余”。这个符号由高斯在 1801 年引入。约分要小心：6 和 2 除以 4 余数相同，可 3 和 1 就不同。',
      en: 'Mathematicians write 100 ≡ 2 (mod 7) and read: “100 is congruent to 2 modulo 7.” Carl Friedrich Gauss introduced this sign in 1801. Be careful when cancelling: 6 and 2 have the same remainder for 4, but 3 and 1 do not.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Rest kann größer als der Teiler sein.“', zh: '“余数可以比除数大。”', en: '“A remainder can be larger than the divisor.”' },
      fix: {
        de: 'Dann passt noch eine Runde hinein. 2 + 4 = 6 wird bei 5 zu 1.',
        zh: '那就还能再取一圈。除以 5 时，2 + 4 = 6 变成 1。',
        en: 'Then another round fits in. 2 + 4 = 6 becomes 1 for 5.'
      }
    },
    {
      claim: { de: '„3 hoch 10 endet wie 3 · 10, also auf 0.“', zh: '“3 的 10 次方末位和 3 × 10 一样，是 0。”', en: '“3 to the power of 10 ends like 3 · 10, so in 0.”' },
      fix: {
        de: 'Hoch 10 heißt zehnmal der Faktor 3. Im Kreis 3, 9, 7, 1 ist es der zweite Platz: 9.',
        zh: '10 次方是十个 3 相乘。在循环 3、9、7、1 里是第二个位置：9。',
        en: 'To the power of 10 means ten factors of 3. In the circle 3, 9, 7, 1 it is the second place: 9.'
      }
    },
    {
      claim: { de: '„Rest 1 bei 4 heißt: Es ist eine Quadratzahl.“', zh: '“除以 4 余 1，就是平方数。”', en: '“Remainder 1 for 4 means it is a square number.”' },
      fix: {
        de: '5 und 13 haben auch den Rest 1. Der Rest kann nur **ausschließen**, nicht beweisen.',
        zh: '5 和 13 也余 1。余数只能用来**排除**，不能用来证明。',
        en: '5 and 13 have the remainder 1 too. The remainder can only **rule out**, not prove.'
      }
    }
  ],
  life: {
    de: '**Geburtstage:** 365 = 52 · 7 + 1. Darum rückt dein Geburtstag von Jahr zu Jahr um einen Wochentag weiter, und um zwei, wenn ein 29. Februar dazwischenliegt.\n\n**Uhren:** 20 Uhr plus 9 Stunden ist 5 Uhr. Du rechnest längst mit Resten bei 24.\n\n**Zum Ausprobieren:** Finde heraus, welcher Wochentag in genau 1000 Tagen ist.\n\n**Aufgabe zum Weiterdenken:** Welche Reste lassen Quadratzahlen bei **3**? Zeige damit, dass 3n + 2 nie eine Quadratzahl ist. (Tipp: Es genügt, Zahlen mit den Resten 0, 1 und 2 zu prüfen.)',
    zh: '**生日：** 365 = 52 × 7 + 1，所以你的生日每年往后挪一个星期几；如果中间有 2 月 29 日，就挪两个。\n\n**钟表：** 20 点加 9 小时是 5 点。你早就在用除以 24 的余数了。\n\n**动手试试：** 算一算，从今天起正好 1000 天后是星期几。\n\n**思考题：** 平方数除以 **3** 可能余几？由此证明 3n + 2 绝不是平方数。（提示：只需检查余数为 0、1、2 的数。）',
    en: '**Birthdays:** 365 = 52 · 7 + 1. So your birthday moves on by one weekday from year to year, and by two if a 29 February lies in between.\n\n**Clocks:** 8 p.m. plus 9 hours is 5 a.m. You have long been calculating with remainders for 24.\n\n**Try it out:** find out which weekday it is in exactly 1000 days.\n\n**A problem to think about:** which remainders do square numbers leave for **3**? Use this to show that 3n + 2 is never a square number. (Hint: check only numbers with the remainders 0, 1, 2.)'
  },
  quiz: [
    {
      q: { de: 'Welchen Rest lässt 23 · 31 bei 7?', zh: '23 × 31 除以 7 余几？', en: 'What remainder does 23 · 31 leave for 7?' },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }],
      answer: 2,
      explain: {
        de: '23 hat den Rest 2, 31 den Rest 3, also 2 · 3 = 6. Probe: 713 = 101 · 7 + 6.',
        zh: '23 余 2，31 余 3，所以是 2 × 3 = 6。检验：713 = 101 × 7 + 6。',
        en: '23 has remainder 2, 31 has remainder 3, so 2 · 3 = 6. Check: 713 = 101 · 7 + 6.'
      }
    },
    {
      q: { de: 'Auf welche Ziffer endet 9 hoch 2027?', zh: '9 的 2027 次方末位是几？', en: 'In which digit does 9 to the power of 2027 end?' },
      options: [{ de: '9', zh: '9', en: '9' }, { de: '1', zh: '1', en: '1' }, { de: '3', zh: '3', en: '3' }],
      answer: 0,
      explain: {
        de: 'Der Kreis ist 9, 1, 9, 1, … Bei ungerader Hochzahl kommt 9.',
        zh: '循环是 9、1、9、1……指数为奇数时是 9。',
        en: 'The circle is 9, 1, 9, 1, … With an odd exponent it is 9.'
      }
    },
    {
      q: { de: 'Was folgt, wenn eine Zahl bei 4 den Rest 2 hat?', zh: '一个数除以 4 余 2，能推出什么？', en: 'What follows if a number has the remainder 2 for 4?' },
      options: [
        { de: 'Sie ist vielleicht eine Quadratzahl.', zh: '它也许是平方数。', en: 'It may be a square number.' },
        { de: 'Sie ist gerade, aber keine Quadratzahl.', zh: '它是偶数，但不是平方数。', en: 'It is even but not a square number.' },
        { de: 'Sie ist ungerade.', zh: '它是奇数。', en: 'It is odd.' }
      ],
      answer: 1,
      explain: { de: 'Quadratzahlen haben nur die Reste 0 und 1.', zh: '平方数只余 0 或 1。', en: 'Square numbers have only the remainders 0 and 1.' }
    }
  ],
  ledger: [
    { v: 1296, calc: () => 6 ** 4, note: '' },
    { v: 1, calc: () => 1296 % 7, note: '' },
    { v: 2, calc: () => 100 % 7, note: '' },
    { v: 1, calc: () => 365 % 7, note: '' },
    { v: 6, calc: () => 23 * 31 % 7, note: '' },
    { v: 3, calc: () => 2027 % 4, note: '' },
    { v: 2, calc: () => 8 * 9 % 7, note: '' },
    { v: 5, calc: () => (20 + 9) % 24, note: '' }
  ]
});
