/* MK-B35 · Wissen: Alle Anordnungen zusammenzählen: warum 222 immer herauskommt */
Lab.deep({
  id: 'MK-B35',
  lead: {
    de: 'Sechs Zahlen addieren kann jeder. Wer aber spaltenweise denkt, kennt die Summe schon, bevor die Zahlen dastehen. Derselbe Blick funktioniert auch bei 24 oder 120 Zahlen.',
    zh: '把六个数加起来，谁都会。但如果按列来想，数还没写出来，和就已经知道了。对 24 个或 120 个数，同样的眼光也有用。',
    en: 'Anybody can add six numbers. But if you think in columns, you know the sum before the numbers are written down. The same view also works for 24 or 120 numbers.'
  },
  seen: {
    de: '<table><tr><th>Ziffern</th><th>Ziffernsumme</th><th>Summe der sechs Zahlen</th><th>größte minus kleinste</th></tr><tr><td>1, 2, 4</td><td>7</td><td>1554</td><td>421 − 124 = 297</td></tr><tr><td>2, 3, 5</td><td>10</td><td>2220</td><td>532 − 235 = 297</td></tr><tr><td>1, 2, 7</td><td>10</td><td>2220</td><td>721 − 127 = 594</td></tr><tr><td>3, 5, 6</td><td>14</td><td>3108</td><td>653 − 356 = 297</td></tr><tr><td>7, 8, 9</td><td>24</td><td>5328</td><td>987 − 789 = 198</td></tr></table>',
    zh: '<table><tr><th>数字</th><th>数字之和</th><th>六个数的和</th><th>最大减最小</th></tr><tr><td>1, 2, 4</td><td>7</td><td>1554</td><td>421 − 124 = 297</td></tr><tr><td>2, 3, 5</td><td>10</td><td>2220</td><td>532 − 235 = 297</td></tr><tr><td>1, 2, 7</td><td>10</td><td>2220</td><td>721 − 127 = 594</td></tr><tr><td>3, 5, 6</td><td>14</td><td>3108</td><td>653 − 356 = 297</td></tr><tr><td>7, 8, 9</td><td>24</td><td>5328</td><td>987 − 789 = 198</td></tr></table>',
    en: '<table><tr><th>digits</th><th>sum of digits</th><th>sum of the six numbers</th><th>largest minus smallest</th></tr><tr><td>1, 2, 4</td><td>7</td><td>1554</td><td>421 − 124 = 297</td></tr><tr><td>2, 3, 5</td><td>10</td><td>2220</td><td>532 − 235 = 297</td></tr><tr><td>1, 2, 7</td><td>10</td><td>2220</td><td>721 − 127 = 594</td></tr><tr><td>3, 5, 6</td><td>14</td><td>3108</td><td>653 − 356 = 297</td></tr><tr><td>7, 8, 9</td><td>24</td><td>5328</td><td>987 − 789 = 198</td></tr></table>'
  },
  why: {
    de: '**Warum steht jede Ziffer genau zweimal in jeder Spalte?** Setze zum Beispiel die 4 an die Hunderterstelle. Für die beiden übrigen Plätze bleiben zwei Ziffern, und die kann man auf zwei Arten anordnen. Also beginnen genau zwei der sechs Zahlen mit 4. Für jede andere Ziffer und jede andere Spalte gilt dasselbe.\n\n**Warum 222?** Jede Spalte hat die Summe 2 · (a + b + c). Die Hunderterspalte zählt hundertfach, die Zehnerspalte zehnfach. Zusammen ist das 2 · (a + b + c) · (100 + 10 + 1), und 2 · 111 = 222.\n\n**Warum verrät die Summe die Ziffern nicht?** In der Formel kommt nur a + b + c vor. Alle Ziffern mit derselben Summe sehen von außen gleich aus. Aus 2220 folgt 10, aber 2, 3, 5 und 1, 2, 7 sind beide möglich. Erst eine zweite Angabe hilft, zum Beispiel der Unterschied zwischen der größten und der kleinsten Zahl.\n\n**Warum hängt dieser Unterschied nicht von der mittleren Ziffer ab?** Die größte Zahl ordnet die Ziffern fallend, die kleinste steigend. Die mittlere steht in beiden an der Zehnerstelle und hebt sich auf. Vorn bleibt 100 · (groß − klein), hinten − (groß − klein). Das sind 99 · (groß − klein).\n\n**Warum dürfen Ziffern nicht gleich sein?** Bei 3, 3, 5 entstehen die Zahlen 335, 353 und 533. Jede käme in der Sechserliste doppelt vor. Zählt man nur die verschiedenen, so ist die Summe halb so groß: 1221 statt 2442.\n\n**Musterlösung: eine Zahl fehlt.** „Jemand denkt sich drei verschiedene Ziffern von 1 bis 9 aus und addiert fünf der sechs Zahlen. Es kommt 2003 heraus. Die fehlende Zahl sei z. Dann ist 2003 + z = 222 · q mit der Ziffernsumme q von z. Weil z zwischen 123 und 987 liegt, liegt die Gesamtsumme zwischen 2126 und 2990. Die Vielfachen von 222 dort sind 2220, 2442, 2664 und 2886, also q = 10, 11, 12 oder 13. Das ergibt z = 217, 439, 661 oder 883. Die Quersumme muss q sein: 217 hat 10, und das passt. 439 hat 16, 661 hat 13 und 883 hat 19. Also ist z = 217.“\n\nAuch hier führen Grenze, wenige Fälle und Probe ans Ziel.',
    zh: '**为什么每一列里每个数字恰好出现两次？** 例如把 4 放在百位。剩下两个位置、两个数字，有两种排法。所以六个数中恰好有两个以 4 开头。其他数字、其他各列也一样。\n\n**为什么是 222？** 每一列的和是 2 × (a + b + c)。百位列算一百倍，十位列算十倍。合起来是 2 × (a + b + c) × (100 + 10 + 1)，而 2 × 111 = 222。\n\n**为什么从和看不出是哪些数字？** 公式里只出现 a + b + c。和相同的数字组合，从外面看都一样。由 2220 得到 10，但 2、3、5 和 1、2、7 都可能。需要第二个条件，例如最大数与最小数的差。\n\n**为什么这个差与中间的数字无关？** 最大数把数字从大到小排，最小数从小到大排。中间那个数字在两个数里都在十位，互相抵消。前面剩 100 ×（大 − 小），后面剩 −（大 − 小）。合起来是 99 ×（大 − 小）。\n\n**为什么数字不能相同？** 用 3、3、5 得到 335、353、533。在六个数的列表里，每个都会出现两次。如果只数不同的，和就只有一半：1221，而不是 2442。\n\n**标准解答：少了一个数。** “某人想好三个从 1 到 9 的不同数字，把六个数中的五个加起来，得 2003。设缺的数是 z，那么 2003 + z = 222 × q，其中 q 是 z 的数字之和。因为 z 在 123 与 987 之间，总和在 2126 与 2990 之间。这之间 222 的倍数有 2220、2442、2664、2886，即 q = 10、11、12、13。得到 z = 217、439、661、883。数字之和必须等于 q：217 的是 10，符合。439 的是 16，661 的是 13，883 的是 19。所以 z = 217。”\n\n这里同样靠范围、少数几种情况和验算得到答案。',
    en: '**Why does each digit stand exactly twice in every column?** Put the 4 in the hundreds place, for example. Two digits are left for the two remaining places, and these can be arranged in two ways. So exactly two of the six numbers begin with 4. The same holds for every other digit and every other column.\n\n**Why 222?** Every column has the sum 2 · (a + b + c). The hundreds column counts a hundredfold, the tens column tenfold. Together this is 2 · (a + b + c) · (100 + 10 + 1), and 2 · 111 = 222.\n\n**Why does the sum not reveal the digits?** Only a + b + c occurs in the formula. All digits with the same sum look alike from outside. From 2220 follows 10, but 2, 3, 5 and 1, 2, 7 are both possible. Only a second piece of information helps, for example the difference between the largest and the smallest number.\n\n**Why does this difference not depend on the middle digit?** The largest number puts the digits in falling order, the smallest in rising order. The middle one stands in the tens place in both and cancels. In front 100 · (large − small) remains, at the back − (large − small). That is 99 · (large − small).\n\n**Why must the digits not be equal?** With 3, 3, 5 we get the numbers 335, 353 and 533. Each would occur twice in the list of six. If you count only the different ones, the sum is half as large: 1221 instead of 2442.\n\n**Model solution: one number is missing.** “Someone thinks of three different digits from 1 to 9 and adds five of the six numbers. The result is 2003. Let the missing number be z. Then 2003 + z = 222 · q with the digit sum q of z. Because z lies between 123 and 987, the total lies between 2126 and 2990. The multiples of 222 there are 2220, 2442, 2664 and 2886, so q = 10, 11, 12 or 13. This gives z = 217, 439, 661 or 883. The digit sum must be q: 217 has 10, and that fits. 439 has 16, 661 has 13 and 883 has 19. So z = 217.”\n\nHere too a bound, a few cases and a check lead to the goal.'
  },
  formula: {
    intro: { de: 'Für drei verschiedene Ziffern a, b, c von 1 bis 9 gilt:', zh: '对 1 到 9 中三个不同的数字 a、b、c：', en: 'For three different digits a, b, c from 1 to 9:' },
    eq: 'S = 222 · (a + b + c)',
    read: {
      de: 'S ist die Summe aller sechs dreistelligen Zahlen aus diesen Ziffern.',
      zh: 'S 是用这些数字排出的全部六个三位数的和。',
      en: 'S is the sum of all six three-digit numbers made from these digits.'
    },
    symbols: [['a, b, c', { de: 'die drei Ziffern', zh: '三个数字', en: 'the three digits' }], ['S', { de: 'Summe aller Anordnungen', zh: '所有排列的和', en: 'sum of all arrangements' }]],
    example: { de: 'a = 1, b = 2, c = 4: 222 · 7 = 1554.', zh: 'a = 1，b = 2，c = 4：222 × 7 = 1554。', en: 'a = 1, b = 2, c = 4: 222 · 7 = 1554.' },
    deeper: {
      de: 'Bei vier verschiedenen Ziffern gibt es 24 Zahlen, und jede Ziffer steht 6-mal in jeder Spalte. Die Summe ist dann 6666 · Ziffernsumme.',
      zh: '四个不同的数字有 24 个数，每个数字在每一列出现 6 次。和是 6666 × 数字之和。',
      en: 'With four different digits there are 24 numbers, and each digit stands 6 times in every column. The sum is then 6666 · sum of digits.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Summe ist 111 mal die Ziffernsumme.“', zh: '“和是 111 乘以数字之和。”', en: '“The sum is 111 times the sum of digits.”' },
      fix: {
        de: 'Jede Ziffer steht in jeder Spalte zweimal, nicht einmal. Darum 222.',
        zh: '每个数字在每一列出现两次，不是一次。所以是 222。',
        en: 'Each digit stands in every column twice, not once. Hence 222.'
      }
    },
    {
      claim: { de: '„Mit der 0 geht es genauso.“', zh: '“有 0 时也一样。”', en: '“It works the same way with 0.”' },
      fix: {
        de: 'Die Formel stimmt nur, wenn man 012 und 021 mitzählt. Als dreistellige Zahlen gelten sie aber nicht.',
        zh: '只有把 012 和 021 也算进去，公式才成立。但它们不算三位数。',
        en: 'The formula only holds if you count 012 and 021 too. But they do not count as three-digit numbers.'
      }
    },
    {
      claim: { de: '„2003 kann man durch 222 teilen und runden.“', zh: '“用 2003 除以 222，再取整。”', en: '“You can divide 2003 by 222 and round.”' },
      fix: {
        de: 'Runden ist kein Beweis. Man braucht die Grenzen für die fehlende Zahl und prüft dann jeden Fall.',
        zh: '取整不是证明。要先有缺少那个数的范围，再检查每种情况。',
        en: 'Rounding is no proof. You need the bounds for the missing number and then test every case.'
      }
    }
  ],
  life: {
    de: '**Zauberkunst:** Aus der Summe von fünf genannten Zahlen die sechste „erraten“, das wirkt wie Gedankenlesen. Dahinter steckt nur die 222.\n\n**Spaltenweise denken:** Tabellenkalkulationen und Kassen addieren ebenfalls Spalten. Ob man erst Zeilen oder erst Spalten zusammenzählt, ändert die Gesamtsumme nicht.\n\n**Aufgabe zum Weiterdenken:** Wie groß ist die Summe aller zweistelligen Zahlen, deren beide Ziffern ungerade sind? Es sind 25 Zahlen. Überlege, wie oft jede Ziffer in jeder Spalte steht.',
    zh: '**魔术：** 听到五个数的和，就“猜”出第六个，看起来像读心术。背后只不过是 222。\n\n**按列思考：** 电子表格和收银机也是按列相加。先加行还是先加列，总和都不变。\n\n**思考题：** 两个数字都是奇数的两位数一共有 25 个，它们的和是多少？想一想每个数字在每一列出现几次。',
    en: '**Magic:** to “guess” the sixth number from the sum of five looks like mind reading. Behind it there is only the 222.\n\n**Thinking in columns:** spreadsheets and tills add columns too. Whether you add rows first or columns first does not change the total.\n\n**A problem to think about:** what is the sum of all two-digit numbers whose two digits are both odd? There are 25 numbers. Think about how often each digit stands in each column.'
  },
  quiz: [
    {
      q: {
        de: 'Drei verschiedene Ziffern haben die Summe 15. Wie groß ist die Summe der sechs Zahlen?',
        zh: '三个不同数字的和是 15。六个数的和是多少？',
        en: 'Three different digits have the sum 15. What is the sum of the six numbers?'
      },
      options: [{ de: '1665', zh: '1665', en: '1665' }, { de: '3330', zh: '3330', en: '3330' }, { de: 'hängt von den Ziffern ab', zh: '取决于是哪些数字', en: 'depends on the digits' }],
      answer: 1,
      explain: {
        de: '222 · 15 = 3330, egal ob 4, 5, 6 oder 1, 5, 9. Die 0 ist nicht dabei.',
        zh: '222 × 15 = 3330，不管是 4、5、6 还是 1、5、9。其中没有 0。',
        en: '222 · 15 = 3330, no matter whether 4, 5, 6 or 1, 5, 9. The 0 is not included.'
      }
    },
    {
      q: {
        de: 'Die Summe der sechs Zahlen ist 2220 und der größte Unterschied 594. Welche Ziffern sind es?',
        zh: '六个数的和是 2220，最大数与最小数相差 594。是哪些数字？',
        en: 'The sum of the six numbers is 2220 and the largest difference 594. Which digits are they?'
      },
      options: [{ de: '2, 3, 5', zh: '2、3、5', en: '2, 3, 5' }, { de: '1, 3, 6', zh: '1、3、6', en: '1, 3, 6' }, { de: '1, 2, 7', zh: '1、2、7', en: '1, 2, 7' }],
      answer: 2,
      explain: {
        de: 'Summe 10 und Unterschied 6 zwischen größter und kleinster Ziffer: nur 1, 2, 7.',
        zh: '和为 10，最大与最小数字相差 6：只有 1、2、7。',
        en: 'Sum 10 and difference 6 between largest and smallest digit: only 1, 2, 7.'
      }
    },
    {
      q: { de: 'Warum zählt man besser spaltenweise als Zahl für Zahl?', zh: '为什么按列加比逐个数相加好？', en: 'Why is it better to count by columns than number by number?' },
      options: [
        { de: 'In jeder Spalte kommt jede Ziffer gleich oft vor.', zh: '每一列里各数字出现的次数相同。', en: 'Each digit occurs equally often in every column.' },
        { de: 'Die Zahlen sind dann kleiner.', zh: '这样数会变小。', en: 'The numbers are smaller then.' },
        { de: 'Man vermeidet so jede Multiplikation.', zh: '这样就不用乘法了。', en: 'In this way you avoid every multiplication.' }
      ],
      answer: 0,
      explain: {
        de: 'Darum genügt eine einzige kurze Rechnung für alle Zahlen zusammen.',
        zh: '所以对所有的数，只要一次简短的计算。',
        en: 'So a single short calculation is enough for all numbers together.'
      }
    }
  ],
  ledger: [
    { v: 1554, calc: () => 222 * 7, note: '' },
    { v: 2220, calc: () => 222 * 10, note: '' },
    { v: 3108, calc: () => 222 * 14, note: '' },
    { v: 5328, calc: () => 222 * 24, note: '' },
    { v: 297, calc: () => 421 - 124, note: '' },
    { v: 594, calc: () => 721 - 127, note: '' },
    { v: 198, calc: () => 987 - 789, note: '' },
    { v: 222, calc: () => 2 * 111, note: '' },
    { v: 1221, calc: () => 335 + 353 + 533, note: '' },
    { v: 2442, calc: () => 222 * 11, note: '' },
    { v: 2664, calc: () => 222 * 12, note: '' },
    { v: 2886, calc: () => 222 * 13, note: '' },
    { v: 217, calc: () => 2220 - 2003, note: '' },
    { v: 439, calc: () => 2442 - 2003, note: '' },
    { v: 661, calc: () => 2664 - 2003, note: '' },
    { v: 883, calc: () => 2886 - 2003, note: '' },
    { v: 2126, calc: () => 2003 + 123, note: '' },
    { v: 2990, calc: () => 2003 + 987, note: '' },
    { v: 3330, calc: () => 222 * 15, note: '' },
    { v: 1665, calc: () => 111 * 15, note: '' },
    { v: 99, calc: () => 100 - 1, note: '' },
    { v: 14, calc: () => 3 + 5 + 6, note: '' },
    { v: 24, calc: () => 7 + 8 + 9, note: '' }
  ]
});
