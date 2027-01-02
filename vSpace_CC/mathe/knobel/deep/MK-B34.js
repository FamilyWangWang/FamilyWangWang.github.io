/* MK-B34 · Wissen: Ziffern als Unbekannte: aus Spielerei wird eine Gleichung */
Lab.deep({
  id: 'MK-B34',
  lead: {
    de: 'Eine Ziffer vorn, in der Mitte oder hinten eingefügt: Die neue Zahl sieht ähnlich aus, ist aber ganz anders groß. Mit dem Stellenwert wird jede solche Frage zu einer kleinen Gleichung, die nur wenige Lösungen hat.',
    zh: '在前面、中间或末尾插入一个数字，新数看起来差不多，大小却完全不同。用位值来写，每个这样的问题都变成一个小方程，而它只有少数几个解。',
    en: 'A digit inserted in front, in the middle or at the end: the new number looks similar but has a quite different size. With place value every such question becomes a small equation that has only a few solutions.'
  },
  seen: {
    de: '<table><tr><th>alte Zahl</th><th>neue Ziffer</th><th>neue Zahl</th><th>wievielfach</th></tr><tr><td>15</td><td>0 in der Mitte</td><td>105</td><td>7</td></tr><tr><td>18</td><td>0 in der Mitte</td><td>108</td><td>6</td></tr><tr><td>25</td><td>2 in der Mitte</td><td>225</td><td>9</td></tr><tr><td>34</td><td>7 in der Mitte</td><td>374</td><td>11</td></tr><tr><td>25</td><td>1 vorn</td><td>125</td><td>5</td></tr></table>',
    zh: '<table><tr><th>原数</th><th>新数字</th><th>新数</th><th>倍数</th></tr><tr><td>15</td><td>中间插 0</td><td>105</td><td>7</td></tr><tr><td>18</td><td>中间插 0</td><td>108</td><td>6</td></tr><tr><td>25</td><td>中间插 2</td><td>225</td><td>9</td></tr><tr><td>34</td><td>中间插 7</td><td>374</td><td>11</td></tr><tr><td>25</td><td>前面放 1</td><td>125</td><td>5</td></tr></table>',
    en: '<table><tr><th>old number</th><th>new digit</th><th>new number</th><th>how many times</th></tr><tr><td>15</td><td>0 in the middle</td><td>105</td><td>7</td></tr><tr><td>18</td><td>0 in the middle</td><td>108</td><td>6</td></tr><tr><td>25</td><td>2 in the middle</td><td>225</td><td>9</td></tr><tr><td>34</td><td>7 in the middle</td><td>374</td><td>11</td></tr><tr><td>25</td><td>1 in front</td><td>125</td><td>5</td></tr></table>'
  },
  why: {
    de: '**Warum wächst die Zahl durch eine 0 in der Mitte um ein Vielfaches von 90?** Die Zehnerziffer a rutscht an die Hunderterstelle. Aus 10a wird 100a, das sind 90a mehr. Die Einer bleiben. Bei a = 1 kommen also genau 90 dazu. Soll die neue Zahl ein Vielfaches der alten sein, muss die alte Zahl die 90 teilen. Unter den Zahlen von 11 bis 19 sind das nur 15 und 18.\n\n**Warum steht beim Elffachen die Summe in der Mitte?** Rechne 34 · 11 schriftlich: 340 + 34. Die 4 und die 3 stehen in der Zehnerspalte übereinander und ergeben 7. Ist die Summe 10 oder mehr, entsteht ein Übertrag. 11 · 57 ist 627 und nicht „5-12-7“. Darum funktioniert der Trick nur für Summen bis 9.\n\n**Warum enden alle Lösungen für das Neunfache auf 5?** Die Gleichung 5 · (a + x) = 4 · b hat links ein Vielfaches von 5. Die 4 enthält keine 5, also muss b die 5 liefern. Die Ziffer b = 0 scheidet aus, weil a mindestens 1 ist. Es bleibt b = 5 und damit a + x = 4. Für a = 1, 2, 3, 4 ist x = 3, 2, 1, 0.\n\n**Warum geht hinten nur die 0?** Die neue Zahl ist 10 · n + x. Das Zehnfache ist schon ein Vielfaches von n. Also müsste n auch die Ziffer x teilen. Eine zweistellige Zahl teilt aber keine Ziffer von 1 bis 9.\n\n**Warum ist 10a + b besser als „ab“?** In der Algebra bedeutet ab das Produkt. Die Zahl mit den Ziffern 3 und 4 ist nicht 12, sondern 34. Wer 10a + b schreibt, kann damit rechnen, umformen und Teiler ablesen.\n\n**Musterlösung: Die letzte Ziffer wandert nach vorn.** „Gesucht ist eine zweistellige Zahl, die um 27 größer wird, wenn man ihre Ziffern vertauscht. Die Zahl sei 10a + b. Dann ist 10b + a = 10a + b + 27, also 9b − 9a = 27 und b = a + 3. Weil b höchstens 9 ist, ist a höchstens 6. Die Lösungen sind 14, 25, 36, 47, 58 und 69. Probe mit 14: 41 − 14 = 27.“\n\nBeachte den Aufbau: Zahl als Term, Gleichung, Grenze für die Ziffern, vollständige Liste, Probe.',
    zh: '**为什么中间插 0，数会增加 90 的倍数？** 十位数字 a 移到了百位。10a 变成 100a，多了 90a。个位不变。a = 1 时，恰好多 90。新数要是原数的倍数，原数就必须整除 90。在 11 到 19 中，只有 15 和 18。\n\n**为什么 11 倍时中间是两数字之和？** 用竖式算 34 × 11：340 + 34。在十位这一列，4 和 3 上下对齐，相加得 7。如果和是 10 或更大，就要进位。11 × 57 是 627，而不是“5-12-7”。所以这个窍门只适用于和不超过 9 的情况。\n\n**为什么 9 倍的解都以 5 结尾？** 方程 5 × (a + x) = 4 × b 的左边是 5 的倍数。4 里没有因数 5，所以 5 必须来自 b。b = 0 不行，因为 a 至少是 1。只剩 b = 5，于是 a + x = 4。a = 1、2、3、4 时，x = 3、2、1、0。\n\n**为什么末尾只能接 0？** 新数是 10 × n + x。十倍已经是 n 的倍数，所以 n 还必须整除数字 x。但是两位数不可能整除 1 到 9 中的数字。\n\n**为什么写 10a + b 比写“ab”好？** 在代数里 ab 表示乘积。由数字 3 和 4 组成的数不是 12，而是 34。写成 10a + b，就可以计算、变形、看出因数。\n\n**标准解答：末位数字跑到前面。** “求一个两位数，交换它的数字后增大 27。设这个数是 10a + b。那么 10b + a = 10a + b + 27，所以 9b − 9a = 27，b = a + 3。因为 b 最大是 9，a 最大是 6。解是 14、25、36、47、58、69。用 14 验算：41 − 14 = 27。”\n\n注意步骤：把数写成式子、列方程、数字的范围、完整的列表、验算。',
    en: '**Why does a 0 in the middle make the number larger by a multiple of 90?** The tens digit a slides to the hundreds place. 10a becomes 100a, which is 90a more. The ones stay. For a = 1 exactly 90 is added. If the new number is to be a multiple of the old one, the old number must divide 90. Among the numbers from 11 to 19 these are only 15 and 18.\n\n**Why does the sum stand in the middle for eleven times the number?** Work out 34 · 11 in writing: 340 + 34. In the tens column the 4 and the 3 stand one above the other and give 7. If the sum is 10 or more, there is a carry. 11 · 57 is 627 and not “5-12-7”. So the trick only works for sums up to 9.\n\n**Why do all solutions for nine times the number end in 5?** The equation 5 · (a + x) = 4 · b has a multiple of 5 on the left. The 4 contains no 5, so b must supply the 5. The digit b = 0 is out because a is at least 1. This leaves b = 5 and so a + x = 4. For a = 1, 2, 3, 4 we get x = 3, 2, 1, 0.\n\n**Why does only 0 work at the end?** The new number is 10 · n + x. Ten times n is already a multiple of n. So n would also have to divide the digit x. But a two-digit number divides no digit from 1 to 9.\n\n**Why is 10a + b better than “ab”?** In algebra ab means the product. The number with the digits 3 and 4 is not 12 but 34. If you write 10a + b, you can calculate with it, transform it and read off divisors.\n\n**Model solution: the last digit moves to the front.** “We look for a two-digit number that becomes larger by 27 when its digits are swapped. Let the number be 10a + b. Then 10b + a = 10a + b + 27, so 9b − 9a = 27 and b = a + 3. Because b is at most 9, a is at most 6. The solutions are 14, 25, 36, 47, 58 and 69. Check with 14: 41 − 14 = 27.”\n\nNote the structure: number as a term, equation, bound for the digits, complete list, check.'
  },
  formula: {
    intro: { de: 'Eine zweistellige Zahl n = 10a + b bekommt eine Ziffer x:', zh: '两位数 n = 10a + b 加上一个数字 x：', en: 'A two-digit number n = 10a + b gets a digit x:' },
    eq: 'n → 100 · a + 10 · x + b',
    read: {
      de: 'So sieht es in der Mitte aus. Vorn entsteht 100x + n, hinten 10n + x.',
      zh: '这是插在中间的情形。放在前面得 100x + n，放在末尾得 10n + x。',
      en: 'This is how it looks in the middle. In front it is 100x + n, at the end 10n + x.'
    },
    symbols: [
      ['a, b', { de: 'Zehner- und Einerziffer, a mindestens 1', zh: '十位和个位数字，a 至少是 1', en: 'tens digit and ones digit, a at least 1' }],
      ['x', { de: 'die neue Ziffer von 0 bis 9', zh: '新数字，0 到 9', en: 'the new digit from 0 to 9' }]
    ],
    example: {
      de: 'a = 3, b = 4, x = 7: 300 + 70 + 4 = 374 = 11 · 34.',
      zh: 'a = 3，b = 4，x = 7：300 + 70 + 4 = 374 = 11 × 34。',
      en: 'a = 3, b = 4, x = 7: 300 + 70 + 4 = 374 = 11 · 34.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Hängt man eine Ziffer an, wird die Zahl genau zehnmal so groß.“',
        zh: '“末尾接一个数字，数恰好变成 10 倍。”',
        en: '“Adding a digit at the end makes the number exactly ten times as large.”'
      },
      fix: {
        de: 'Nur mit der 0. Sonst kommt die Ziffer selbst noch dazu: 27 wird mit einer 5 zu 275 = 10 · 27 + 5.',
        zh: '只有接 0 时才是。否则还要加上这个数字：27 接 5 得 275 = 10 × 27 + 5。',
        en: 'Only with the 0. Otherwise the digit itself is added: with a 5, 27 becomes 275 = 10 · 27 + 5.'
      }
    },
    {
      claim: { de: '„Die Zahl mit den Ziffern a und b ist a · b.“', zh: '“数字是 a 和 b 的数等于 a × b。”', en: '“The number with the digits a and b is a · b.”' },
      fix: { de: 'Sie ist 10a + b. Der Platz einer Ziffer bestimmt ihren Wert.', zh: '它是 10a + b。数字的位置决定它的值。', en: 'It is 10a + b. The place of a digit decides its value.' }
    },
    {
      claim: { de: '„Probieren reicht.“', zh: '“试出来就行。”', en: '“Trying out is enough.”' },
      fix: {
        de: 'Zum Finden ja. Für „alle Lösungen“ braucht man die Gleichung oder eine lückenlose Liste der Fälle.',
        zh: '找答案可以。但要“全部的解”，就需要方程，或者把情况一个不漏地列出来。',
        en: 'For finding, yes. For “all solutions” you need the equation or a list of cases without gaps.'
      }
    }
  ],
  life: {
    de: '**Zahlendreher:** Vertauscht jemand beim Abschreiben zwei benachbarte Ziffern, ist der Fehler immer durch 9 teilbar. Stimmt eine Kasse um 27 € oder 63 € nicht, sucht man deshalb zuerst nach einem Zahlendreher.\n\n**Prüfziffern:** Kontonummern und Buchnummern enthalten eine berechnete Ziffer. Sie verrät viele Tippfehler sofort.\n\n**Kopfrechnen:** Mal 11 geht im Kopf: Ziffern auseinanderziehen, Summe in die Mitte, Übertrag nicht vergessen.\n\n**Aufgabe zum Weiterdenken:** Eine dreistellige Zahl beginnt mit 1. Streicht man die 1 vorn und hängt sie hinten an, wird die Zahl um 189 größer. Wie heißt sie? Nenne die beiden hinteren Ziffern zusammen n.',
    zh: '**写颠倒的数字：** 抄写时把相邻两个数字写反，误差总能被 9 整除。所以账目差 27 欧元或 63 欧元时，先查是不是数字写反了。\n\n**校验码：** 银行账号和书号里有一位是算出来的，能立刻发现许多输入错误。\n\n**心算：** 乘以 11 可以心算：把数字拉开，和放在中间，别忘了进位。\n\n**思考题：** 一个三位数以 1 开头。把前面的 1 去掉，接到末尾，数就增大 189。这个数是多少？把后两位合起来叫作 n。',
    en: '**Swapped digits:** if someone swaps two neighbouring digits while copying, the error is always divisible by 9. So if a till is wrong by 27 € or 63 €, you first look for swapped digits.\n\n**Check digits:** account numbers and book numbers contain a calculated digit. It reveals many typing errors at once.\n\n**Mental arithmetic:** times 11 works in your head: pull the digits apart, put the sum in the middle, do not forget the carry.\n\n**A problem to think about:** a three-digit number begins with 1. If you remove the 1 in front and add it at the end, the number becomes larger by 189. What is it? Call the last two digits together n.'
  },
  quiz: [
    {
      q: {
        de: 'Zwischen die Ziffern von 42 wird eine 0 geschoben. Um wie viel wächst die Zahl?',
        zh: '在 42 中间插进一个 0。数增加多少？',
        en: 'A 0 is slipped between the digits of 42. By how much does the number grow?'
      },
      options: [{ de: '90', zh: '90', en: '90' }, { de: '360', zh: '360', en: '360' }, { de: '400', zh: '400', en: '400' }],
      answer: 1,
      explain: { de: '402 − 42 = 360 = 90 · 4.', zh: '402 − 42 = 360 = 90 × 4。', en: '402 − 42 = 360 = 90 · 4.' }
    },
    {
      q: { de: 'Was ist 11 · 68?', zh: '11 × 68 是多少？', en: 'What is 11 · 68?' },
      options: [{ de: '748', zh: '748', en: '748' }, { de: '6148', zh: '6148', en: '6148' }, { de: '648', zh: '648', en: '648' }],
      answer: 0,
      explain: {
        de: '6 + 8 = 14: Die 4 bleibt in der Mitte, die 1 wandert zur 6.',
        zh: '6 + 8 = 14：4 留在中间，1 进到 6 上。',
        en: '6 + 8 = 14: the 4 stays in the middle, the 1 is carried to the 6.'
      }
    },
    {
      q: {
        de: 'Vor die Zahl 25 wird eine 2 gesetzt. Wievielmal so groß ist die neue Zahl?',
        zh: '在 25 前面放一个 2。新数是原数的几倍？',
        en: 'A 2 is put in front of the number 25. How many times as large is the new number?'
      },
      options: [{ de: '8-mal', zh: '8 倍', en: '8 times' }, { de: '10-mal', zh: '10 倍', en: '10 times' }, { de: '9-mal', zh: '9 倍', en: '9 times' }],
      answer: 2,
      explain: { de: '225 = 9 · 25. Es kommen 200 = 8 · 25 dazu.', zh: '225 = 9 × 25。增加了 200 = 8 × 25。', en: '225 = 9 · 25. 200 = 8 · 25 is added.' }
    }
  ],
  ledger: [
    { v: 90, calc: () => 102 - 12, note: '' },
    { v: 105, calc: () => 7 * 15, note: '' },
    { v: 108, calc: () => 6 * 18, note: '' },
    { v: 225, calc: () => 9 * 25, note: '' },
    { v: 374, calc: () => 11 * 34, note: '' },
    { v: 125, calc: () => 5 * 25, note: '' },
    { v: 627, calc: () => 11 * 57, note: '' },
    { v: 27, calc: () => 41 - 14, note: '' },
    { v: 275, calc: () => 270 + 5, note: '' },
    { v: 360, calc: () => 402 - 42, note: '' },
    { v: 748, calc: () => 11 * 68, note: '' },
    { v: 189, calc: () => 321 - 132, note: '' },
    { v: 200, calc: () => 8 * 25, note: '' },
    { v: 63, calc: () => 7 * 9, note: '' }
  ]
});
