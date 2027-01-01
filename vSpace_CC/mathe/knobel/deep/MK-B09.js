/* MK-B09 · Wissen: Teiler zählen heißt Paare zählen */
Lab.deep({
  id: 'MK-B09',
  lead: {
    de: 'Teiler treten in Paaren auf. Nur bei Quadratzahlen fällt ein Paar auf eine einzige Zahl zusammen. Mehr braucht man nicht, um das Spind-Rätsel zu lösen, auch für tausend Spinde.',
    zh: '因数成对出现。只有平方数，才会有一对缩成同一个数。解储物柜之谜只需要这一点，哪怕有一千个柜子。',
    en: 'Divisors occur in pairs. Only for square numbers does one pair collapse into a single number. Nothing more is needed to solve the locker puzzle, even for a thousand lockers.'
  },
  seen: {
    de: '<table><tr><th>Tür</th><th>Kinder, die sie verändern</th><th>Anzahl</th><th>am Ende</th></tr><tr><td>7</td><td>1, 7</td><td>2</td><td>zu</td></tr><tr><td>9</td><td>1, 3, 9</td><td>3</td><td>offen</td></tr><tr><td>12</td><td>1, 2, 3, 4, 6, 12</td><td>6</td><td>zu</td></tr><tr><td>16</td><td>1, 2, 4, 8, 16</td><td>5</td><td>offen</td></tr></table>',
    zh: '<table><tr><th>门</th><th>改变它的孩子</th><th>次数</th><th>最后</th></tr><tr><td>7</td><td>1、7</td><td>2</td><td>关</td></tr><tr><td>9</td><td>1、3、9</td><td>3</td><td>开</td></tr><tr><td>12</td><td>1、2、3、4、6、12</td><td>6</td><td>关</td></tr><tr><td>16</td><td>1、2、4、8、16</td><td>5</td><td>开</td></tr></table>',
    en: '<table><tr><th>door</th><th>children who change it</th><th>number</th><th>in the end</th></tr><tr><td>7</td><td>1, 7</td><td>2</td><td>closed</td></tr><tr><td>9</td><td>1, 3, 9</td><td>3</td><td>open</td></tr><tr><td>12</td><td>1, 2, 3, 4, 6, 12</td><td>6</td><td>closed</td></tr><tr><td>16</td><td>1, 2, 4, 8, 16</td><td>5</td><td>open</td></tr></table>'
  },
  why: {
    de: '**Was ist der Partner eines Teilers?** Ist d ein Teiler von n, dann ist auch n : d eine ganze Zahl und selbst ein Teiler von n. Bei n = 12 gehört zu 3 der Partner 4, denn 3 · 4 = 12. Der Partner vom Partner ist wieder d. So zerfallen alle Teiler in Paare.\n\n**Wann ist ein Teiler sein eigener Partner?** Dann müsste d = n : d gelten, also d · d = n. Das geht nur, wenn n eine Quadratzahl ist, und dann für genau ein d. Dieser Teiler steht allein. Alle anderen bilden echte Paare.\n\n**Was folgt für die Anzahl?** Echte Paare liefern eine gerade Zahl von Teilern. Kommt ein einzelner dazu, wird sie ungerade. Also: Die Zahl der Teiler ist **genau dann ungerade, wenn n eine Quadratzahl ist**. „Genau dann“ heißt, dass beide Richtungen stimmen.\n\n**Wie weit muss man beim Suchen gehen?** In jedem Paar ist der kleinere Teiler höchstens so groß wie die Wurzel aus n. Wären beide größer, wäre ihr Produkt größer als n. Für 36 genügt es, bis 6 zu probieren, für 100 bis 10.\n\n**Was hat das mit den Spinden zu tun?** Kind k bleibt an den Türen k, 2k, 3k und so weiter stehen. Das sind genau die Vielfachen von k. Anders gesagt: Tür n wird von Kind k verändert, wenn k ein Teiler von n ist. Die Anzahl der Veränderungen ist also die Anzahl der Teiler. Kinder mit größerer Nummer als n erreichen die Tür nie mehr.\n\n**Warum zählt am Ende nur gerade oder ungerade?** Eine Tür kennt nur zwei Zustände. Zweimal verändern ist wie nichts tun. Nach einer geraden Zahl ist sie wieder wie am Anfang, also zu.\n\n**Musterlösung.** „Tür n wird genau von den Kindern verändert, deren Nummer ein Teiler von n ist. Sie steht am Ende offen, wenn die Anzahl der Teiler ungerade ist. Zu jedem Teiler d gehört der Teiler n : d. Diese beiden sind verschieden, außer wenn n = d · d ist. Also ist die Anzahl genau für Quadratzahlen ungerade. Unter 30 Türen sind das 1, 4, 9, 16 und 25.“',
    zh: '**一个因数的搭档是什么？** 如果 d 是 n 的因数，那么 n ÷ d 也是整数，而且也是 n 的因数。n = 12 时，3 的搭档是 4，因为 3 × 4 = 12。搭档的搭档又是 d。这样所有的因数就分成一对一对。\n\n**什么时候一个因数是自己的搭档？** 那就要 d = n ÷ d，也就是 d × d = n。只有 n 是平方数才行，而且恰好只有一个这样的 d。这个因数是单独的，其余都是真正成对的。\n\n**因数的个数呢？** 真正成对的因数共有偶数个。多出单独一个，就变成奇数。所以：**当且仅当 n 是平方数时，因数的个数是奇数**。“当且仅当”表示两个方向都成立。\n\n**找因数要试到多大？** 每一对里较小的那个，不超过 n 的平方根。如果两个都更大，乘积就会超过 n。对 36 试到 6 就够，对 100 试到 10。\n\n**这和储物柜有什么关系？** 第 k 个孩子停在第 k、2k、3k……扇门前，正好是 k 的倍数。换句话说：如果 k 是 n 的因数，第 k 个孩子就改变第 n 扇门。所以改变的次数就是因数的个数。编号比 n 大的孩子再也碰不到这扇门。\n\n**为什么最后只看奇偶？** 一扇门只有两种状态。改变两次等于没动。改变偶数次后，它又和开始时一样，是关着的。\n\n**标准解答。** “第 n 扇门恰好被编号是 n 的因数的孩子改变。如果因数个数是奇数，它最后是开的。每个因数 d 都对应因数 n ÷ d。这两个不相同，除非 n = d × d。所以恰好对平方数，因数个数是奇数。30 扇门中就是 1、4、9、16 和 25。”',
    en: '**What is the partner of a divisor?** If d is a divisor of n, then n : d is a whole number too and itself a divisor of n. For n = 12 the partner of 3 is 4, because 3 · 4 = 12. The partner of the partner is d again. So all divisors fall into pairs.\n\n**When is a divisor its own partner?** Then d = n : d would have to hold, so d · d = n. That only works if n is a square number, and then for exactly one d. This divisor stands alone. All the others form real pairs.\n\n**What follows for the number?** Real pairs give an even number of divisors. If a single one is added, it becomes odd. So: the number of divisors is **odd exactly when n is a square number**. “Exactly when” means that both directions are true.\n\n**How far do you have to search?** In every pair the smaller divisor is at most as large as the square root of n. If both were larger, their product would be larger than n. For 36 it is enough to try up to 6, for 100 up to 10.\n\n**What does this have to do with the lockers?** Child k stops at the doors k, 2k, 3k and so on. These are exactly the multiples of k. In other words: door n is changed by child k if k is a divisor of n. So the number of changes is the number of divisors. Children with a number larger than n never reach the door.\n\n**Why does only even or odd count in the end?** A door knows only two states. Changing it twice is like doing nothing. After an even number it is as at the beginning, so closed.\n\n**Model solution.** “Door n is changed exactly by the children whose number is a divisor of n. It is open in the end if the number of divisors is odd. To every divisor d belongs the divisor n : d. These two are different, except when n = d · d. So the number is odd exactly for square numbers. Among 30 doors these are 1, 4, 9, 16 and 25.”'
  },
  formula: {
    intro: { de: 'Die Paarregel:', zh: '配对规则：', en: 'The pair rule:' },
    eq: { de: 'd · (n : d) = n', zh: 'd × (n ÷ d) = n', en: 'd · (n : d) = n' },
    read: { de: 'Jeder Teiler hat einen Partner, der mit ihm zusammen n ergibt.', zh: '每个因数都有一个搭档，两者相乘得 n。', en: 'Every divisor has a partner that gives n together with it.' },
    symbols: [
      ['d', { de: 'ein Teiler von n', zh: 'n 的一个因数', en: 'a divisor of n' }],
      [{ de: 'n : d', zh: 'n ÷ d', en: 'n : d' }, { de: 'sein Partner', zh: '它的搭档', en: 'its partner' }]
    ],
    example: {
      de: 'n = 30: 1 · 30, 2 · 15, 3 · 10, 5 · 6. Das sind 8 Teiler.',
      zh: 'n = 30：1 × 30、2 × 15、3 × 10、5 × 6，共 8 个因数。',
      en: 'n = 30: 1 · 30, 2 · 15, 3 · 10, 5 · 6. That makes 8 divisors.'
    },
    deeper: {
      de: 'Wie viele Quadratzahlen gibt es bis N? So viele, wie die Wurzel aus N angibt, abgerundet. Bis 30 sind es 5, bis 1000 sind es 31, denn 31 · 31 = 961 und 32 · 32 = 1024.',
      zh: '到 N 为止有几个平方数？就是 N 的平方根去掉小数部分。到 30 有 5 个，到 1000 有 31 个，因为 31 × 31 = 961，32 × 32 = 1024。',
      en: 'How many square numbers are there up to N? As many as the square root of N says, rounded down. Up to 30 there are 5, up to 1000 there are 31, because 31 · 31 = 961 and 32 · 32 = 1024.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Große Zahlen haben mehr Teiler als kleine.“', zh: '“大的数因数更多。”', en: '“Large numbers have more divisors than small ones.”' },
      fix: {
        de: '29 hat nur 2 Teiler, 12 hat 6. Auf die Größe kommt es nicht an.',
        zh: '29 只有 2 个因数，12 有 6 个。与大小无关。',
        en: '29 has only 2 divisors, 12 has 6. Size does not matter.'
      }
    },
    {
      claim: { de: '„1 und die Zahl selbst zählen nicht mit.“', zh: '“1 和这个数本身不算。”', en: '“1 and the number itself do not count.”' },
      fix: {
        de: 'Doch. Ohne sie würde auch das Spind-Rätsel falsch gezählt, denn Kind 1 und Kind n verändern die Tür wirklich.',
        zh: '算的。不算它们，储物柜之谜也会数错，因为第 1 个和第 n 个孩子确实改变了门。',
        en: 'They do. Without them the locker puzzle would be counted wrongly too, because child 1 and child n really change the door.'
      }
    },
    {
      claim: { de: '„Die Hälfte der Türen bleibt offen.“', zh: '“有一半的门开着。”', en: '“Half of the doors stay open.”' },
      fix: {
        de: 'Quadratzahlen werden immer seltener. Von 30 Türen sind nur 5 offen, von 100 nur 10.',
        zh: '平方数越来越稀少。30 扇门中只有 5 扇开着，100 扇中只有 10 扇。',
        en: 'Square numbers become rarer and rarer. Of 30 doors only 5 are open, of 100 only 10.'
      }
    }
  ],
  life: {
    de: '**Kisten packen:** 24 Dosen sollen in einer Lage als Rechteck stehen. Die möglichen Formen sind genau die Teilerpaare: 1 · 24, 2 · 12, 3 · 8 und 4 · 6.\n\n**Zeit einteilen:** Die Zahl 60 hat 12 Teiler. Deshalb lässt sich eine Stunde so bequem in gleiche Stücke teilen.\n\n**Zum Ausprobieren:** Lege 16 Münzen mit „Zahl“ nach oben in eine Reihe und spiele das Spind-Rätsel. Welche liegen am Ende mit „Kopf“ oben?\n\n**Aufgabe zum Weiterdenken:** Nur die Kinder mit **ungerader** Nummer gehen an 30 geschlossenen Spinden vorbei. Zeige, dass Tür 18 am Ende offen ist. (Tipp: Jetzt zählen nur die ungeraden Teiler.)',
    zh: '**装箱：** 24 个罐头要在一层里摆成长方形。可能的形状正好就是因数对：1 × 24、2 × 12、3 × 8 和 4 × 6。\n\n**划分时间：** 60 有 12 个因数，所以一小时能很方便地分成相等的几份。\n\n**动手试试：** 把 16 枚硬币数字面朝上排成一行，玩一遍储物柜之谜。最后哪些是另一面朝上？\n\n**思考题：** 只有编号为**奇数**的孩子走过 30 个关着的柜子。证明第 18 扇门最后是开着的。（提示：现在只数奇数因数。）',
    en: '**Packing boxes:** 24 tins are to stand as a rectangle in one layer. The possible shapes are exactly the pairs of divisors: 1 · 24, 2 · 12, 3 · 8 and 4 · 6.\n\n**Dividing time:** the number 60 has 12 divisors. That is why an hour can be split into equal pieces so conveniently.\n\n**Try it out:** lay 16 coins in a row with tails up and play the locker puzzle. Which show heads in the end?\n\n**A problem to think about:** only the children with an **odd** number walk past 30 closed lockers. Show that door 18 is open in the end. (Hint: now only the odd divisors count.)'
  },
  quiz: [
    {
      q: { de: 'Welche dieser Zahlen hat eine ungerade Anzahl von Teilern?', zh: '下面哪个数的因数个数是奇数？', en: 'Which of these numbers has an odd number of divisors?' },
      options: [{ de: '200', zh: '200', en: '200' }, { de: '225', zh: '225', en: '225' }, { de: '250', zh: '250', en: '250' }],
      answer: 1,
      explain: { de: '225 = 15 · 15 ist die einzige Quadratzahl.', zh: '225 = 15 × 15 是唯一的平方数。', en: '225 = 15 · 15 is the only square number.' }
    },
    {
      q: {
        de: 'Du suchst alle Teiler von 90 und prüfst der Reihe nach 1, 2, 3, … Bis wohin musst du höchstens prüfen, wenn du die Partner mitschreibst?',
        zh: '要找 90 的所有因数，从 1、2、3……依次检查，并同时写下搭档。最多要检查到几？',
        en: 'You look for all divisors of 90 and check 1, 2, 3, … in turn. How far do you have to check at most if you write down the partners too?'
      },
      options: [{ de: 'bis 9', zh: '到 9', en: 'up to 9' }, { de: 'bis 45', zh: '到 45', en: 'up to 45' }, { de: 'bis 90', zh: '到 90', en: 'up to 90' }],
      answer: 0,
      explain: {
        de: '10 · 10 = 100 ist schon größer als 90. Der kleinere Partner ist also höchstens 9.',
        zh: '10 × 10 = 100 已经大于 90，所以较小的搭档最多是 9。',
        en: '10 · 10 = 100 is already larger than 90. So the smaller partner is at most 9.'
      }
    },
    {
      q: {
        de: '100 Spinde, 100 Kinder. Welche Tür wird **genau zweimal** verändert?',
        zh: '100 个柜子，100 个孩子。哪扇门**正好被改变两次**？',
        en: '100 lockers, 100 children. Which door is changed **exactly twice**?'
      },
      options: [{ de: '91', zh: '91', en: '91' }, { de: '49', zh: '49', en: '49' }, { de: '97', zh: '97', en: '97' }],
      answer: 2,
      explain: {
        de: '97 ist eine Primzahl. 91 = 7 · 13 hat vier Teiler, 49 hat drei.',
        zh: '97 是质数。91 = 7 × 13 有四个因数，49 有三个。',
        en: '97 is a prime number. 91 = 7 · 13 has four divisors, 49 has three.'
      }
    }
  ],
  ledger: [
    { v: 6, calc: () => Array.from({ length: 12 }, (_, i) => i + 1).filter(d => 12 % d === 0).length, note: '' },
    { v: 12, calc: () => Array.from({ length: 60 }, (_, i) => i + 1).filter(d => 60 % d === 0).length, note: '' },
    { v: 8, calc: () => Array.from({ length: 30 }, (_, i) => i + 1).filter(d => 30 % d === 0).length, note: '' },
    { v: 31, calc: () => Math.floor(Math.sqrt(1000)), note: '' },
    { v: 1, calc: () => [1, 3, 5, 7, 9, 11, 13, 15, 17].filter(d => 18 % d === 0).length % 2, note: '' }
  ]
});
