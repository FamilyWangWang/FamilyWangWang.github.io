/* MK-B14 · Briefmarken zu 3 und 5: Welche Beträge gehen? / 面值 3 和 5 的邮票：能凑出哪些金额？ / Stamps of 3 and 5: which amounts work? */
Lab.lesson({
  id: 'MK-B14',
  requires: [{ src: 'sims/marken3d.js', module: true }],
  sim: () => Sims.marken3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kleben', p: 0, x: 1, y: 1, locked: ['p'] },
      text: {
        de: 'Es gibt nur Marken zu **3** und zu **5**, aber davon beliebig viele. Eine Dreier- und eine Fünfermarke ergeben 8.\n\nWelche Beträge kann man genau treffen und welche nicht?',
        zh: '只有面值 **3** 和 **5** 的邮票，但要多少有多少。一张 3 和一张 5 合起来是 8。\n\n哪些金额能正好凑出来，哪些不能？',
        en: 'There are only stamps of **3** and of **5**, but as many as you like. One stamp of three and one of five make 8.\n\nWhich amounts can you hit exactly and which not?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kleben', p: 0, x: 0, y: 0, reset: true, locked: ['p'] },
      text: {
        de: 'Klebe nacheinander die Beträge **8, 9, 10** und **11**.',
        zh: '依次贴出金额 **8、9、10** 和 **11**。',
        en: 'Make the amounts **8, 9, 10** and **11** one after another.'
      },
      goal: s => [8, 9, 10, 11].every(n => s.seen.includes('s:0:' + n)),
      done: {
        de: '8 = 3 + 5, 9 = 3 + 3 + 3, 10 = 5 + 5, 11 = 3 + 3 + 5.\n\nMit 7 klappt es nicht: 7 − 5 = 2 und 7 selbst sind keine Vielfachen von 3.',
        zh: '8 = 3 + 5，9 = 3 + 3 + 3，10 = 5 + 5，11 = 3 + 3 + 5。\n\n7 凑不出来：7 − 5 = 2 和 7 本身都不是 3 的倍数。',
        en: '8 = 3 + 5, 9 = 3 + 3 + 3, 10 = 5 + 5, 11 = 3 + 3 + 5.\n\nIt does not work with 7: 7 − 5 = 2 and 7 itself are not multiples of 3.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tafel', p: 0, n: 7, hide: true, locked: ['p', 'n'] },
      text: { de: 'Was gilt für Beträge **über 7**?', zh: '**大于 7** 的金额怎么样？', en: 'What is true for amounts **above 7**?' },
      options: [
        { de: 'Es gibt immer wieder unmögliche.', zh: '不断还会有凑不出的。', en: 'There are impossible ones again and again.' },
        { de: 'Alle sind möglich.', zh: '全都能凑出来。', en: 'All are possible.' },
        { de: 'Nur die geraden sind möglich.', zh: '只有偶数可以。', en: 'Only the even ones are possible.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tafel', p: 0, n: 1, reset: true, locked: ['p'] },
      text: {
        de: 'Die Tafel hat drei Spalten. Gehe die Zahlen **8, 11, 14** durch und danach **10, 13, 16**.',
        zh: '表格有三列。依次看 **8、11、14**，再看 **10、13、16**。',
        en: 'The board has three columns. Go through the numbers **8, 11, 14** and then **10, 13, 16**.'
      },
      goal: s => [8, 11, 14, 10, 13, 16].every(n => s.seen.includes('t:0:' + n)),
      done: {
        de: 'Ein Schritt nach **unten** heißt + 3, also eine Dreiermarke mehr. Ist eine Zahl einmal möglich, sind alle darunter in der Spalte auch möglich.\n\nIn jeder Spalte gibt es eine erste: **3, 5** und **10**. Die letzte rote Zahl ist 7. Damit ist für **unendlich viele** Beträge alles bewiesen.',
        zh: '往**下**走一格就是 +3，即多贴一张 3。只要某个数能凑出，它下面同一列的数就都能。\n\n每一列都有第一个可行的数：**3、5** 和 **10**。最后一个红色的数是 7。这样就对**无穷多个**金额都证明好了。',
        en: 'One step **down** means + 3, so one more stamp of three. Once a number is possible, all those below it in the column are possible too.\n\nEvery column has a first one: **3, 5** and **10**. The last red number is 7. So everything is proved for **infinitely many** amounts.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tafel', p: 2, n: 1, hide: true, locked: ['p', 'n'] },
      text: {
        de: 'Jetzt gibt es Marken zu **4 und 6**. Welcher Betrag ist der größte unmögliche?',
        zh: '现在有面值 **4 和 6** 的邮票。凑不出的最大金额是多少？',
        en: 'Now there are stamps of **4 and 6**. Which amount is the largest impossible one?'
      },
      options: [{ de: '11', zh: '11', en: '11' }, { de: '2', zh: '2', en: '2' }, { de: 'Es gibt keinen größten.', zh: '没有最大的。', en: 'There is no largest one.' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'tafel', p: 2, n: 1, reset: true },
      text: {
        de: 'Vergleiche die Tafeln für **4 und 6** und für **4 und 7**.',
        zh: '比较 **4 和 6** 与 **4 和 7** 的表格。',
        en: 'Compare the boards for **4 and 6** and for **4 and 7**.'
      },
      goal: s => s.seen.includes('p:2') && s.seen.includes('p:1'),
      done: {
        de: 'Mit 4 und 6 sind alle Summen **gerade**. Zwei Spalten bleiben für immer rot. 4 und 6 haben den gemeinsamen Teiler 2.\n\nMit 4 und 7 wird jede Spalte irgendwann grün: bei 4, 7, 14 und 21. Die größte unmögliche Zahl ist **17**.',
        zh: '用 4 和 6，所有的和都是**偶数**，有两列永远是红的。4 和 6 有公因数 2。\n\n用 4 和 7，每一列迟早变绿：从 4、7、14 和 21 开始。凑不出的最大数是 **17**。',
        en: 'With 4 and 6 all sums are **even**. Two columns stay red for ever. 4 and 6 have the common divisor 2.\n\nWith 4 and 7 every column turns green at some point: at 4, 7, 14 and 21. The largest impossible number is **17**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tafel', p: 0, n: 7, locked: ['p', 'n'] },
      text: {
        de: 'Bei 3 und 5 ist 7 = 3 · 5 − 3 − 5. Bei 4 und 7 ist 17 = 4 · 7 − 4 − 7. Was vermutest du für **5 und 7**?',
        zh: '3 和 5 时 7 = 3 × 5 − 3 − 5。4 和 7 时 17 = 4 × 7 − 4 − 7。你猜 **5 和 7** 是多少？',
        en: 'For 3 and 5, 7 = 3 · 5 − 3 − 5. For 4 and 7, 17 = 4 · 7 − 4 − 7. What do you conjecture for **5 and 7**?'
      },
      options: [{ de: '23', zh: '23', en: '23' }, { de: '35', zh: '35', en: '35' }, { de: '12', zh: '12', en: '12' }],
      answer: 0
    },
    {
      type: 'explain',
      sim: { teil: 'tafel', p: 1, n: 21, locked: ['p'] },
      text: {
        de: '**Der Beweis hinter der Formel.** Die Spalten gehören zu den Resten bei a. Die Vielfachen 0, b, 2b, …, (a − 1) · b treffen bei teilerfremden Zahlen **jede Spalte genau einmal**.\n\nAm spätesten wird die Spalte von (a − 1) · b grün, hier 3 · 7 = 21. Die Zahl direkt darüber ist die letzte rote: (a − 1) · b − a = **a · b − a − b**.',
        zh: '**公式背后的证明。** 各列对应除以 a 的余数。两数互质时，倍数 0、b、2b、……、(a − 1) × b **恰好落在每列各一次**。\n\n最晚变绿的是 (a − 1) × b 所在的列，这里是 3 × 7 = 21。它正上方的数就是最后一个红色的：(a − 1) × b − a = **a × b − a − b**。',
        en: '**The proof behind the formula.** The columns belong to the remainders for a. For coprime numbers the multiples 0, b, 2b, …, (a − 1) · b hit **every column exactly once**.\n\nThe last column to turn green is that of (a − 1) · b, here 3 · 7 = 21. The number directly above it is the last red one: (a − 1) · b − a = **a · b − a − b**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Marken zu 3 und 5: Wie kann man 31 kleben?', zh: '面值 3 和 5 的邮票：怎样贴出 31？', en: 'Stamps of 3 and 5: how can you make 31?' },
          options: [
            { de: 'gar nicht', zh: '不可能', en: 'not at all' },
            { de: '5 · 5 + 2 · 3', zh: '5 × 5 + 2 × 3', en: '5 · 5 + 2 · 3' },
            { de: '4 · 5 + 4 · 3', zh: '4 × 5 + 4 × 3', en: '4 · 5 + 4 · 3' }
          ],
          answer: 1,
          explain: { de: '25 + 6 = 31. Die andere Summe ist 32.', zh: '25 + 6 = 31。另一个和是 32。', en: '25 + 6 = 31. The other sum is 32.' }
        },
        {
          q: {
            de: 'Bei Marken zu 4 und 6 fehlen alle ungeraden Beträge. Welcher **gerade** Betrag geht auch nicht?',
            zh: '用面值 4 和 6，所有奇数金额都凑不出。哪个**偶数**金额也不行？',
            en: 'With stamps of 4 and 6 all odd amounts are missing. Which **even** amount does not work either?'
          },
          options: [{ de: '14', zh: '14', en: '14' }, { de: '22', zh: '22', en: '22' }, { de: '2', zh: '2', en: '2' }],
          answer: 2,
          explain: {
            de: '14 = 4 + 4 + 6 und 22 = 4 · 4 + 6. Ab 4 gehen alle geraden.',
            zh: '14 = 4 + 4 + 6，22 = 4 × 4 + 6。从 4 开始，所有偶数都行。',
            en: '14 = 4 + 4 + 6 and 22 = 4 · 4 + 6. From 4 on all even ones work.'
          }
        },
        {
          q: {
            de: 'Ein Spiel gibt 6 oder 9 Punkte je Runde. Welche Punktzahl ist nach mehreren Runden **nicht** erreichbar?',
            zh: '一个游戏每轮得 6 分或 9 分。若干轮后，哪个总分**不可能**？',
            en: 'A game gives 6 or 9 points per round. Which score can **not** be reached after several rounds?'
          },
          options: [{ de: '40', zh: '40', en: '40' }, { de: '39', zh: '39', en: '39' }, { de: '42', zh: '42', en: '42' }],
          answer: 0,
          explain: {
            de: 'Jede Punktzahl ist durch 3 teilbar, 40 nicht. 39 = 9 + 5 · 6 und 42 = 7 · 6.',
            zh: '每个总分都能被 3 整除，40 不能。39 = 9 + 5 × 6，42 = 7 × 6。',
            en: 'Every score is divisible by 3, 40 is not. 39 = 9 + 5 · 6 and 42 = 7 · 6.'
          }
        },
        {
          q: {
            de: 'Du weißt: Mit Marken zu 5 und 8 gehen 28, 29, 30, 31 und 32. Was folgt daraus?',
            zh: '已知用面值 5 和 8 的邮票可以凑出 28、29、30、31 和 32。由此可知什么？',
            en: 'You know: with stamps of 5 and 8, the amounts 28, 29, 30, 31 and 32 work. What follows?'
          },
          options: [
            { de: 'Nur diese fünf Beträge gehen sicher.', zh: '只有这五个金额肯定可以。', en: 'Only these five amounts certainly work.' },
            { de: 'Alle Beträge ab 28 gehen.', zh: '从 28 起所有金额都可以。', en: 'All amounts from 28 on work.' },
            { de: '27 geht auch.', zh: '27 也可以。', en: '27 works too.' }
          ],
          answer: 1,
          explain: {
            de: 'Fünf aufeinanderfolgende Zahlen treffen jede der 5 Spalten. Danach kommt man mit + 5 weiter. 27 = 5 · 8 − 5 − 8 geht nicht.',
            zh: '连续五个数落在全部 5 列，之后每次 +5 就行。27 = 5 × 8 − 5 − 8 不行。',
            en: 'Five consecutive numbers hit each of the 5 columns. After that you go on with + 5. 27 = 5 · 8 − 5 − 8 does not work.'
          }
        }
      ]
    }
  ]
});
