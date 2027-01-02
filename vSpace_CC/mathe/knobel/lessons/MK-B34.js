/* MK-B34 · Eine Ziffer rutscht hinein: Ziffern als Unbekannte / 插进一个数字：把数字当未知数 / A digit slips in: digits as unknowns */
Lab.lesson({
  id: 'MK-B34',
  requires: [{ src: 'sims/ziffer3d.js', module: true }],
  sim: () => Sims.ziffer3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'mitte', a: 1, b: 2, x: 0 },
      text: {
        de: 'Aus der 12 wird durch eine eingeschobene 0 die **102**. Der gelbe Balken ist die neue Zahl. Darunter liegt die alte Zahl, so oft sie passt. Rot ist der Rest.\n\nManchmal geht es genau auf. Wann?',
        zh: '在 12 中间插进一个 0，变成 **102**。黄色长条是新数。下面放着原来的数，能放几次就放几次。红色是余数。\n\n有时正好放满。什么时候呢？',
        en: 'Slipping a 0 into 12 turns it into **102**. The yellow bar is the new number. Below it lies the old number, as often as it fits. The remainder is red.\n\nSometimes it comes out exactly. When?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'mitte', a: 1, b: 2, x: 0, locked: ['a', 'x'], reset: true },
      text: {
        de: 'Zehnerziffer 1, eingeschoben wird eine 0. Finde die **zwei** Einerziffern außer 0, bei denen es ohne Rest aufgeht.',
        zh: '十位是 1，插进的是 0。找出除 0 以外使结果没有余数的**两个**个位数字。',
        en: 'Tens digit 1, and a 0 is slipped in. Find the **two** ones digits other than 0 for which there is no remainder.'
      },
      goal: s => s.seen.includes('mitte:15:105') && s.seen.includes('mitte:18:108'),
      done: {
        de: '15 wird zu 105 = 7 · 15 und 18 wird zu 108 = 6 · 18.\n\nDer Grund: Durch das Einschieben wächst die Zahl immer um 90, denn aus dem Zehner wird ein Hunderter. 90 muss also ein Vielfaches der alten Zahl sein.',
        zh: '15 变成 105 = 7 × 15，18 变成 108 = 6 × 18。\n\n原因：插入后，数总是增加 90，因为那个十变成了一个百。所以 90 必须是原数的倍数。',
        en: '15 becomes 105 = 7 · 15 and 18 becomes 108 = 6 · 18.\n\nThe reason: slipping in the 0 always makes the number larger by 90, because the ten becomes a hundred. So 90 must be a multiple of the old number.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mitte', a: 3, b: 4, x: 0, hide: true, locked: ['a', 'b', 'x'] },
      text: {
        de: 'Welche Ziffer muss man in die Mitte von **34** schieben, damit die neue Zahl genau **11-mal** so groß ist?',
        zh: '在 **34** 中间插进哪个数字，新数恰好是原数的 **11 倍**？',
        en: 'Which digit must be slipped into the middle of **34** so that the new number is exactly **11 times** as large?'
      },
      options: [{ de: 'die 7', zh: '7', en: 'the 7' }, { de: 'die 1', zh: '1', en: 'the 1' }, { de: 'die 4', zh: '4', en: 'the 4' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mitte', a: 3, b: 4, x: 0, reset: true },
      text: {
        de: 'Finde **drei** verschiedene Zahlen, die durch das Einschieben elfmal so groß werden.',
        zh: '找出**三个**不同的数，插入一个数字后变成原来的 11 倍。',
        en: 'Find **three** different numbers that become eleven times as large by slipping in a digit.'
      },
      goal: s => s.seen.filter(x => { const [p, o, n] = x.split(':'); return p === 'mitte' && +n === 11 * o; }).length >= 3,
      done: {
        de: 'Die Ziffer in der Mitte ist immer die **Summe** der beiden anderen: 34 → 374, denn 3 + 4 = 7.\n\nDie Rechnung: Die alte Zahl ist 10a + b, das Elffache ist 110a + 11b = 100a + 10 · (a + b) + b. Das klappt, solange a + b höchstens 9 ist.',
        zh: '中间的数字总是另外两个数字的**和**：34 → 374，因为 3 + 4 = 7。\n\n计算：原数是 10a + b，它的 11 倍是 110a + 11b = 100a + 10 × (a + b) + b。只要 a + b 不超过 9 就行。',
        en: 'The digit in the middle is always the **sum** of the other two: 34 → 374, because 3 + 4 = 7.\n\nThe calculation: the old number is 10a + b, eleven times it is 110a + 11b = 100a + 10 · (a + b) + b. This works as long as a + b is at most 9.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'mitte', a: 1, b: 0, x: 3, reset: true },
      text: {
        de: 'Jetzt soll die neue Zahl genau **9-mal** so groß sein. Es gibt vier solche Zahlen. Finde sie alle.',
        zh: '现在新数要恰好是原数的 **9 倍**。这样的数有四个。全部找出来。',
        en: 'Now the new number is to be exactly **9 times** as large. There are four such numbers. Find them all.'
      },
      goal: s => s.seen.includes('mitte:15:135') && s.seen.includes('mitte:25:225') && s.seen.includes('mitte:35:315') && s.seen.includes('mitte:45:405'),
      done: {
        de: '135, 225, 315 und 405. Alle alten Zahlen enden auf 5, und a + x ist immer 4.\n\nDie Gleichung verrät es sofort: 100a + 10x + b = 90a + 9b, also 10a + 10x = 8b oder 5 · (a + x) = 4 · b. Links steht ein Vielfaches von 5, also muss auch b durch 5 teilbar sein. b = 0 geht nicht, also b = 5 und a + x = 4.',
        zh: '135、225、315、405。原来的数都以 5 结尾，而且 a + x 总是 4。\n\n方程马上说明了原因：100a + 10x + b = 90a + 9b，即 10a + 10x = 8b，也就是 5 × (a + x) = 4 × b。左边是 5 的倍数，所以 b 也要能被 5 整除。b = 0 不行，所以 b = 5，a + x = 4。',
        en: '135, 225, 315 and 405. All old numbers end in 5, and a + x is always 4.\n\nThe equation tells it at once: 100a + 10x + b = 90a + 9b, so 10a + 10x = 8b or 5 · (a + x) = 4 · b. On the left is a multiple of 5, so b must be divisible by 5 too. b = 0 does not work, so b = 5 and a + x = 4.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ende', a: 2, b: 7, x: 0, hide: true, locked: ['a', 'b', 'x'] },
      text: {
        de: 'Jetzt wird die Ziffer **hinten** angehängt, aus 27 wird 27x. Bei welchen Ziffern ist die neue Zahl ein Vielfaches der alten zweistelligen Zahl?',
        zh: '现在把数字接在**末尾**，27 变成 27x。对哪些数字，新数是原来两位数的倍数？',
        en: 'Now the digit is added **at the end**, 27 becomes 27x. For which digits is the new number a multiple of the old two-digit number?'
      },
      options: [
        { de: 'bei allen geraden Ziffern', zh: '所有偶数数字', en: 'for all even digits' },
        { de: 'nur bei 0 und 7', zh: '只有 0 和 7', en: 'only for 0 and 7' },
        { de: 'nur bei 0', zh: '只有 0', en: 'only for 0' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'vorn', a: 3, b: 0, x: 1, reset: true },
      text: {
        de: 'Nun steht die neue Ziffer **vorn**. Finde eine Zahl, die dadurch genau **5-mal** so groß wird.',
        zh: '现在新数字放在**最前面**。找一个数，使它恰好变成原来的 **5 倍**。',
        en: 'Now the new digit stands **in front**. Find a number that becomes exactly **5 times** as large in this way.'
      },
      goal: s => s.seen.includes('f:vorn:5'),
      done: {
        de: '25 → 125, 50 → 250 und 75 → 375.\n\nEine Ziffer x vorn bringt 100x dazu. Das sollen die vier fehlenden Portionen sein: 100x = 4 · alte Zahl. Also ist die alte Zahl 25x, und x kann 1, 2 oder 3 sein.',
        zh: '25 → 125，50 → 250，75 → 375。\n\n在前面放 x，就增加 100x。这应当是缺少的四份：100x = 4 × 原数。所以原数是 25x，x 可以是 1、2、3。',
        en: '25 → 125, 50 → 250 and 75 → 375.\n\nA digit x in front adds 100x. This must be the four missing portions: 100x = 4 · old number. So the old number is 25x, and x can be 1, 2 or 3.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'mitte', a: 4, b: 5, x: 0 },
      text: {
        de: '**Der Trick:** Schreibe eine Zahl mit den Ziffern a und b nicht als „ab“, sondern als **10a + b**. Dann wird aus jeder Ziffernaufgabe eine Gleichung.\n\nDanach helfen zwei Dinge: Ziffern sind nur die Zahlen von 0 bis 9, und beide Seiten der Gleichung haben dieselben Teiler.',
        zh: '**窍门：**把数字为 a 和 b 的数不写成“ab”，而写成 **10a + b**。这样每道数字题都变成一个方程。\n\n接下来有两点帮忙：数字只能是 0 到 9，而且方程两边有相同的因数。',
        en: '**The trick:** do not write a number with the digits a and b as “ab” but as **10a + b**. Then every digit problem becomes an equation.\n\nAfter that two things help: digits are only the numbers from 0 to 9, and both sides of the equation have the same divisors.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine dreistellige Zahl hat die Ziffern a, 0 und b in dieser Reihenfolge. Wie heißt sie als Term?',
            zh: '一个三位数的数字依次是 a、0、b。用式子怎样表示？',
            en: 'A three-digit number has the digits a, 0 and b in this order. What is it as a term?'
          },
          options: [{ de: 'a + b', zh: 'a + b', en: 'a + b' }, { de: '100a + b', zh: '100a + b', en: '100a + b' }, { de: '10a + b', zh: '10a + b', en: '10a + b' }],
          answer: 1,
          explain: { de: 'a steht an der Hunderterstelle, b an der Einerstelle.', zh: 'a 在百位，b 在个位。', en: 'a stands in the hundreds place, b in the ones place.' }
        },
        {
          q: {
            de: 'Welche Ziffer muss man in die Mitte von 52 schieben, damit das Elffache entsteht?',
            zh: '在 52 中间插进哪个数字，就得到它的 11 倍？',
            en: 'Which digit must be slipped into the middle of 52 to get eleven times the number?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '5', zh: '5', en: '5' }, { de: '7', zh: '7', en: '7' }],
          answer: 2,
          explain: { de: '5 + 2 = 7, und 11 · 52 = 572.', zh: '5 + 2 = 7，11 × 52 = 572。', en: '5 + 2 = 7, and 11 · 52 = 572.' }
        },
        {
          q: {
            de: 'An eine Zahl wird hinten eine 6 angehängt. Dadurch wächst sie um 456. Wie heißt die alte Zahl?',
            zh: '在一个数末尾接上 6，它就增加了 456。原来的数是多少？',
            en: 'A 6 is added at the end of a number. This makes it larger by 456. What is the old number?'
          },
          options: [{ de: '50', zh: '50', en: '50' }, { de: '45', zh: '45', en: '45' }, { de: '56', zh: '56', en: '56' }],
          answer: 0,
          explain: {
            de: 'Die neue Zahl ist 10n + 6, der Zuwachs 9n + 6 = 456. Also 9n = 450 und n = 50.',
            zh: '新数是 10n + 6，增加 9n + 6 = 456。所以 9n = 450，n = 50。',
            en: 'The new number is 10n + 6, the increase 9n + 6 = 456. So 9n = 450 and n = 50.'
          }
        },
        {
          q: {
            de: 'Man vertauscht die beiden Ziffern einer zweistelligen Zahl und bildet den Unterschied beider Zahlen. Wodurch ist er immer teilbar?',
            zh: '交换一个两位数的两个数字，再求两数之差。它总能被什么整除？',
            en: 'You swap the two digits of a two-digit number and take the difference of both numbers. By what is it always divisible?'
          },
          options: [{ de: 'durch 11', zh: '11', en: 'by 11' }, { de: 'durch 9', zh: '9', en: 'by 9' }, { de: 'durch 10', zh: '10', en: 'by 10' }],
          answer: 1,
          explain: {
            de: '(10a + b) − (10b + a) = 9a − 9b = 9 · (a − b).',
            zh: '(10a + b) − (10b + a) = 9a − 9b = 9 × (a − b)。',
            en: '(10a + b) − (10b + a) = 9a − 9b = 9 · (a − b).'
          }
        }
      ]
    }
  ]
});
