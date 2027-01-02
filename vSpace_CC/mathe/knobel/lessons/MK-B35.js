/* MK-B35 · Drei Ziffern, sechs Zahlen und die 222 / 三个数字、六个数和 222 / Three digits, six numbers and the 222 */
Lab.lesson({
  id: 'MK-B35',
  requires: [{ src: 'sims/sechs3d.js', module: true }],
  sim: () => Sims.sechs3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'drei', a: 1, b: 2, c: 4 },
      text: {
        de: 'Aus den Ziffern 1, 2 und 4 kann man sechs dreistellige Zahlen legen, wenn jede Ziffer einmal vorkommt. Links stehen alle sechs.\n\nDie Türme zeigen die Spalten: Hunderter, Zehner, Einer. Vergleiche die drei Türme.',
        zh: '用数字 1、2、4 各一次，可以排出六个三位数。左边列出了全部六个。\n\n三座塔表示各列：百位、十位、个位。比较这三座塔。',
        en: 'From the digits 1, 2 and 4 you can lay six three-digit numbers if every digit occurs once. All six stand on the left.\n\nThe towers show the columns: hundreds, tens, ones. Compare the three towers.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drei', a: 1, b: 2, c: 4, hide: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'In jeder Spalte steht jede Ziffer genau **zweimal**. Wie groß ist die Summe aller sechs Zahlen?',
        zh: '每一列里，每个数字恰好出现**两次**。六个数的和是多少？',
        en: 'In every column each digit stands exactly **twice**. What is the sum of all six numbers?'
      },
      options: [{ de: '777', zh: '777', en: '777' }, { de: '1332', zh: '1332', en: '1332' }, { de: '1554', zh: '1554', en: '1554' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'drei', a: 1, b: 2, c: 4, reset: true },
      text: {
        de: 'Jede Spalte bringt 2 · (a + b + c), zusammen also 222 · (a + b + c). Stelle Ziffern ein, bei denen die Summe **2220** ist. Finde **zwei** verschiedene Möglichkeiten.',
        zh: '每列给出 2 × (a + b + c)，合起来是 222 × (a + b + c)。调出使和为 **2220** 的数字，找出**两种**不同的可能。',
        en: 'Every column gives 2 · (a + b + c), together 222 · (a + b + c). Set digits for which the sum is **2220**. Find **two** different possibilities.'
      },
      goal: s => s.seen.filter(x => x.startsWith('s:') && [...x.slice(2)].reduce((a, d) => a + +d, 0) === 10).length >= 2,
      done: {
        de: 'Die drei Ziffern müssen zusammen 10 ergeben: 1, 2, 7 oder 1, 3, 6 oder 1, 4, 5 oder 2, 3, 5.\n\nDie Summe der sechs Zahlen verrät also nur die Summe der Ziffern, nicht die Ziffern selbst.',
        zh: '三个数字的和必须是 10：1、2、7，或 1、3、6，或 1、4、5，或 2、3、5。\n\n所以六个数的和只透露数字之和，并不透露具体是哪些数字。',
        en: 'The three digits must add up to 10: 1, 2, 7 or 1, 3, 6 or 1, 4, 5 or 2, 3, 5.\n\nSo the sum of the six numbers only reveals the sum of the digits, not the digits themselves.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drei', a: 3, b: 5, c: 6, hide: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Mia behauptet: „Die Summe meiner sechs Zahlen ist 3000.“ Kann das stimmen?',
        zh: '米娅说：“我的六个数的和是 3000。”可能吗？',
        en: 'Mia claims: “The sum of my six numbers is 3000.” Can this be right?'
      },
      options: [
        { de: 'Ja, mit großen Ziffern.', zh: '可能，只要数字够大。', en: 'Yes, with large digits.' },
        { de: 'Nein, 3000 ist kein Vielfaches von 222.', zh: '不可能，3000 不是 222 的倍数。', en: 'No, 3000 is not a multiple of 222.' },
        { de: 'Nein, die Summe ist immer ungerade.', zh: '不可能，和总是奇数。', en: 'No, the sum is always odd.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zwei', a: 1, b: 2, reset: true },
      text: {
        de: 'Mit nur zwei Ziffern sind es zwei Zahlen, zum Beispiel 12 und 21. Ihre Summe ist 11 · (a + b). Finde **alle vier** Ziffernpaare mit der Summe **121**.',
        zh: '只有两个数字时，有两个数，例如 12 和 21。它们的和是 11 × (a + b)。找出和为 **121** 的**全部四对**数字。',
        en: 'With only two digits there are two numbers, for example 12 and 21. Their sum is 11 · (a + b). Find **all four** pairs of digits with the sum **121**.'
      },
      goal: s => s.seen.includes('t:29') && s.seen.includes('t:38') && s.seen.includes('t:47') && s.seen.includes('t:56'),
      done: {
        de: '121 = 11 · 11, also a + b = 11: 2 und 9, 3 und 8, 4 und 7, 5 und 6.\n\n121 ist sogar eine Quadratzahl. Bei zwei Ziffern ist das nur mit a + b = 11 möglich, denn die 11 muss doppelt vorkommen.',
        zh: '121 = 11 × 11，所以 a + b = 11：2 和 9，3 和 8，4 和 7，5 和 6。\n\n121 还是平方数。两个数字时，只有 a + b = 11 才可能，因为 11 必须出现两次。',
        en: '121 = 11 · 11, so a + b = 11: 2 and 9, 3 and 8, 4 and 7, 5 and 6.\n\n121 is even a square number. With two digits this is only possible for a + b = 11, because the 11 must occur twice.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spanne', a: 2, b: 5, c: 9, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Jetzt der Unterschied zwischen der größten und der kleinsten Zahl: 952 − 259 = 693. Was passiert, wenn die **mittlere** Ziffer 5 durch 7 ersetzt wird?',
        zh: '现在看最大数与最小数的差：952 − 259 = 693。如果把**中间大小的**数字 5 换成 7，会怎样？',
        en: 'Now the difference between the largest and the smallest number: 952 − 259 = 693. What happens if the **middle** digit 5 is replaced by 7?'
      },
      options: [
        { de: 'Der Unterschied wird größer.', zh: '差变大。', en: 'The difference gets larger.' },
        { de: 'Der Unterschied bleibt gleich.', zh: '差不变。', en: 'The difference stays the same.' },
        { de: 'Der Unterschied wird kleiner.', zh: '差变小。', en: 'The difference gets smaller.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'spanne', a: 2, b: 5, c: 9, reset: true },
      text: { de: 'Stelle drei Ziffern ein, bei denen der Unterschied **495** ist.', zh: '调出三个数字，使差是 **495**。', en: 'Set three digits for which the difference is **495**.' },
      goal: s => s.seen.includes('u:495'),
      done: {
        de: '495 = 5 · 99. Die größte und die kleinste Ziffer müssen sich um 5 unterscheiden, die mittlere ist egal.\n\nIn der Mitte steht bei beiden Zahlen dieselbe Ziffer, sie hebt sich auf. Es bleibt 100 · (groß − klein) − (groß − klein) = 99 · (groß − klein).',
        zh: '495 = 5 × 99。最大数字与最小数字要相差 5，中间那个随意。\n\n两个数的十位是同一个数字，互相抵消。剩下 100 ×（大 − 小）−（大 − 小）= 99 ×（大 − 小）。',
        en: '495 = 5 · 99. The largest and the smallest digit must differ by 5, the middle one does not matter.\n\nBoth numbers have the same digit in the middle, it cancels. What remains is 100 · (large − small) − (large − small) = 99 · (large − small).'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'drei', a: 2, b: 3, c: 5 },
      text: {
        de: '**Merke:** Wer alle Anordnungen zusammenzählt, zählt besser **spaltenweise**. In jeder Spalte kommt jede Ziffer gleich oft vor.\n\nBei drei verschiedenen Ziffern entsteht 222 · Ziffernsumme. Keine Ziffer darf 0 sein, sonst wäre zum Beispiel 024 gar nicht dreistellig.',
        zh: '**记住：**把所有排列加起来时，最好**按列**来加。每一列里，每个数字出现的次数相同。\n\n三个不同的数字得到 222 × 数字之和。数字不能是 0，否则像 024 就不是三位数了。',
        en: '**Remember:** if you add up all arrangements, you had better count **by columns**. In every column each digit occurs equally often.\n\nThree different digits give 222 · sum of the digits. No digit may be 0, otherwise 024, for example, would not be a three-digit number.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie groß ist die Summe aller sechs Zahlen aus den Ziffern 3, 5 und 6?',
            zh: '用数字 3、5、6 排出的六个数的和是多少？',
            en: 'What is the sum of all six numbers made from the digits 3, 5 and 6?'
          },
          options: [{ de: '1554', zh: '1554', en: '1554' }, { de: '3108', zh: '3108', en: '3108' }, { de: '2886', zh: '2886', en: '2886' }],
          answer: 1,
          explain: { de: '3 + 5 + 6 = 14, und 14 · 222 = 3108.', zh: '3 + 5 + 6 = 14，14 × 222 = 3108。', en: '3 + 5 + 6 = 14, and 14 · 222 = 3108.' }
        },
        {
          q: {
            de: 'Aus den Ziffern 3, 3 und 5 gibt es nur drei verschiedene Zahlen: 335, 353 und 533. Wie groß ist ihre Summe?',
            zh: '用数字 3、3、5 只能排出三个不同的数：335、353、533。它们的和是多少？',
            en: 'The digits 3, 3 and 5 give only three different numbers: 335, 353 and 533. What is their sum?'
          },
          options: [{ de: '1221', zh: '1221', en: '1221' }, { de: '2442', zh: '2442', en: '2442' }, { de: '1110', zh: '1110', en: '1110' }],
          answer: 0,
          explain: {
            de: 'In jeder Spalte stehen 3, 3 und 5, also 11. Das gibt 11 · 111 = 1221, die Hälfte von 222 · 11.',
            zh: '每一列都是 3、3、5，和为 11。得到 11 × 111 = 1221，是 222 × 11 的一半。',
            en: 'Every column contains 3, 3 and 5, so 11. This gives 11 · 111 = 1221, half of 222 · 11.'
          }
        },
        {
          q: {
            de: 'Die größte minus die kleinste Zahl aus drei verschiedenen Ziffern ist 594. Was weiß man sicher?',
            zh: '用三个不同数字排出的最大数减最小数是 594。可以确定什么？',
            en: 'The largest minus the smallest number made from three different digits is 594. What is certain?'
          },
          options: [
            { de: 'Die Ziffern ergeben zusammen 6.', zh: '数字之和是 6。', en: 'The digits add up to 6.' },
            { de: 'Die mittlere Ziffer ist 6.', zh: '中间的数字是 6。', en: 'The middle digit is 6.' },
            { de: 'Größte und kleinste Ziffer unterscheiden sich um 6.', zh: '最大与最小的数字相差 6。', en: 'The largest and the smallest digit differ by 6.' }
          ],
          answer: 2,
          explain: { de: '594 = 6 · 99.', zh: '594 = 6 × 99。', en: '594 = 6 · 99.' }
        },
        {
          q: {
            de: 'Aus den Ziffern 1, 2, 3, 4 entstehen 24 vierstellige Zahlen mit jeder Ziffer einmal. Wie oft steht die 1 an der Tausenderstelle?',
            zh: '用 1、2、3、4 各一次可排出 24 个四位数。1 在千位出现几次？',
            en: 'The digits 1, 2, 3, 4 give 24 four-digit numbers with each digit once. How often does the 1 stand in the thousands place?'
          },
          options: [{ de: '6-mal', zh: '6 次', en: '6 times' }, { de: '4-mal', zh: '4 次', en: '4 times' }, { de: '12-mal', zh: '12 次', en: '12 times' }],
          answer: 0,
          explain: {
            de: 'Jede der vier Ziffern steht dort gleich oft: 24 : 4 = 6.',
            zh: '四个数字在那里出现的次数相同：24 ÷ 4 = 6。',
            en: 'Each of the four digits stands there equally often: 24 : 4 = 6.'
          }
        }
      ]
    }
  ]
});
