/* MK-C14 · Zwei Reste zugleich: der chinesische Restsatz / 同时知道两个余数：中国剩余定理 / Two remainders at once: the Chinese remainder theorem */
Lab.lesson({
  id: 'MK-C14',
  requires: [{ src: 'sims/chinrest3d.js', module: true }],
  sim: () => Sims.chinrest3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { p: 3, q: 5, x: 0 },
      text: {
        de: 'Zwei Scheiben, eine mit 3 und eine mit 5 Feldern. Bei jedem Schritt drehen sich **beide** um ein Feld weiter. Oben an der Marke liest du den Rest ab.\n\nNach x Schritten zeigen sie die Reste von x bei 3 und bei 5. Auf der Tafel gehört zu jedem Paar von Resten ein Feld.',
        zh: '两个圆盘，一个 3 格，一个 5 格。每走一步，**两个**盘都转一格。在上方的标记处读余数。\n\n走 x 步后，它们显示 x 除以 3 和除以 5 的余数。表格上，每一对余数对应一格。',
        en: 'Two discs, one with 3 and one with 5 fields. At every step **both** turn on by one field. At the mark at the top you read the remainder.\n\nAfter x steps they show the remainders of x with 3 and with 5. On the board every pair of remainders has its field.'
      }
    },
    {
      type: 'task',
      sim: { p: 3, q: 5, x: 0, locked: ['p', 'q'], reset: true },
      text: {
        de: 'Gesucht ist eine Zahl, die bei 3 den Rest **2** lässt und bei 5 den Rest **3**. Drehe, bis beide Scheiben stimmen.',
        zh: '要找一个数，除以 3 余 **2**，除以 5 余 **3**。转到两个盘都对为止。',
        en: 'We look for a number that leaves the remainder **2** with 3 and the remainder **3** with 5. Turn until both discs are right.'
      },
      goal: s => [8, 23, 38].some(x => s.seen.includes('x:3:5:' + x)),
      done: {
        de: '8 = 2 · 3 + 2 und 8 = 1 · 5 + 3. Auch 23 und 38 passen, denn nach 15 Schritten stehen beide Scheiben wieder gleich.',
        zh: '8 = 2 × 3 + 2，8 = 1 × 5 + 3。23 和 38 也可以，因为走 15 步后两个盘又回到同样的位置。',
        en: '8 = 2 · 3 + 2 and 8 = 1 · 5 + 3. 23 and 38 fit too, because after 15 steps both discs stand the same again.'
      }
    },
    {
      type: 'predict',
      sim: { p: 3, q: 5, x: 0, hide: true, locked: ['p', 'q', 'x'] },
      text: {
        de: 'Die Tafel hat 3 · 5 = 15 Felder. Wie viele davon bekommen eine Zahl, wenn du immer weiter drehst?',
        zh: '表格有 3 × 5 = 15 格。如果一直转下去，有多少格会得到数？',
        en: 'The board has 3 · 5 = 15 fields. How many of them get a number if you go on turning for ever?'
      },
      options: [
        { de: '5, denn mehr Felder hat keine Scheibe', zh: '5 格，因为没有哪个盘的格数更多', en: '5, because no disc has more fields' },
        { de: '8, denn 3 + 5 = 8', zh: '8 格，因为 3 + 5 = 8', en: '8, because 3 + 5 = 8' },
        { de: 'alle 15', zh: '全部 15 格', en: 'all 15' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { p: 3, q: 5, x: 0, locked: ['p', 'q'], reset: true },
      text: {
        de: 'Drehe weiter, bis du sicher bist. Kommt eine Zahl auf ein Feld, das schon besetzt ist, bevor alle voll sind?',
        zh: '一直转，直到你有把握。在全部填满之前，有没有数落到已经占了的格子上？',
        en: 'Turn on until you are sure. Does a number come to a field that is already taken before all are full?'
      },
      goal: s => s.seen.includes('voll:3:5'),
      done: {
        de: 'Nein. Stünden x und y auf demselben Feld, so wäre ihr Unterschied durch 3 **und** durch 5 teilbar, also durch 15. Die Zahlen von 0 bis 14 liegen aber enger beisammen.\n\n15 Zahlen auf 15 verschiedenen Feldern: **Jedes** Feld ist genau einmal besetzt.',
        zh: '没有。如果 x 和 y 在同一格，它们的差就能被 3 **和** 5 整除，也就能被 15 整除。可是 0 到 14 这些数之间没有这么大的差。\n\n15 个数在 15 个不同的格子里：**每一格**恰好占一次。',
        en: 'No. If x and y stood on the same field, their difference would be divisible by 3 **and** by 5, so by 15. But the numbers from 0 to 14 lie closer together.\n\n15 numbers on 15 different fields: **every** field is taken exactly once.'
      }
    },
    {
      type: 'predict',
      sim: { p: 4, q: 6, x: 0, hide: true, locked: ['p', 'q', 'x'] },
      text: {
        de: 'Jetzt 4 und 6 Felder, die Tafel hat 24. Wie viele Felder werden besucht?',
        zh: '现在是 4 格和 6 格，表格有 24 格。会走过多少格？',
        en: 'Now 4 and 6 fields, the board has 24. How many fields are visited?'
      },
      options: [{ de: '24', zh: '24', en: '24' }, { de: '12', zh: '12', en: '12' }, { de: '10', zh: '10', en: '10' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { p: 4, q: 6, x: 0, locked: ['p', 'q'], reset: true },
      text: { de: 'Prüfe es. Welches Muster bilden die leeren Felder?', zh: '检验一下。空格形成什么图案？', en: 'Check it. What pattern do the empty fields form?' },
      goal: s => s.seen.includes('luecke:4:6'),
      done: {
        de: 'Ein Schachbrett. Ist x gerade, so sind beide Reste gerade, ist x ungerade, sind beide ungerade. „Rest 1 bei 4 und Rest 2 bei 6“ ist also **unmöglich**.\n\nSchuld ist der gemeinsame Teiler 2. Nach 12 Schritten beginnt alles von vorn, denn 12 ist das kleinste gemeinsame Vielfache.',
        zh: '棋盘图案。x 是偶数时两个余数都是偶数，x 是奇数时都是奇数。所以“除以 4 余 1，除以 6 余 2”是**不可能的**。\n\n原因是公因数 2。12 步之后一切重新开始，因为 12 是最小公倍数。',
        en: 'A chessboard. If x is even, both remainders are even; if x is odd, both are odd. So “remainder 1 with 4 and remainder 2 with 6” is **impossible**.\n\nThe common divisor 2 is to blame. After 12 steps everything starts again, because 12 is the least common multiple.'
      }
    },
    {
      type: 'explain',
      sim: { p: 3, q: 5, x: 10 },
      text: {
        de: '**Rechnen statt suchen.** Für 3 und 5 braucht man zwei Bausteine:\n\n– 10 hat die Reste 1 | 0.\n– 6 hat die Reste 0 | 1.\n\nGesucht waren die Reste 2 | 3. Nimm 2 · 10 + 3 · 6 = 38. Ziehst du 15 ab, so oft es geht, bleibt 8.\n\n**Chinesischer Restsatz:** Haben p und q keinen gemeinsamen Teiler außer 1, dann gibt es zu jedem Restpaar genau eine Zahl von 0 bis p · q − 1.',
        zh: '**用计算代替寻找。**对 3 和 5，需要两块积木：\n\n– 10 的余数是 1 | 0。\n– 6 的余数是 0 | 1。\n\n要找的余数是 2 | 3。取 2 × 10 + 3 × 6 = 38。反复减去 15，剩下 8。\n\n**中国剩余定理：**如果 p 与 q 互质，那么对每一对余数，从 0 到 p × q − 1 恰好有一个数符合。',
        en: '**Calculating instead of searching.** For 3 and 5 you need two building blocks:\n\n– 10 has the remainders 1 | 0.\n– 6 has the remainders 0 | 1.\n\nWe looked for the remainders 2 | 3. Take 2 · 10 + 3 · 6 = 38. Subtract 15 as often as possible, and 8 is left.\n\n**Chinese remainder theorem:** if p and q have no common divisor except 1, then for every pair of remainders there is exactly one number from 0 to p · q − 1.'
      }
    },
    {
      type: 'task',
      sim: { p: 5, q: 7, x: 0, locked: ['p', 'q'], reset: true },
      text: {
        de: 'Zum Schluss: Auf einem Hof stehen Stühle, weniger als 35. In Fünferreihen bleiben **3** übrig, in Siebenerreihen **4**. Wie viele Stühle sind es?',
        zh: '最后一题：院子里有一些椅子，不到 35 把。每排 5 把剩 **3** 把，每排 7 把剩 **4** 把。有多少把椅子？',
        en: 'Finally: there are chairs in a yard, fewer than 35. In rows of five **3** are left over, in rows of seven **4**. How many chairs are there?'
      },
      goal: s => s.seen.includes('x:5:7:18'),
      done: {
        de: '18 Stühle. Schneller geht es so: Rest 4 bei 7 haben 4, 11, 18, 25, 32. Davon lässt nur 18 bei 5 den Rest 3.',
        zh: '18 把。更快的办法：除以 7 余 4 的有 4、11、18、25、32，其中只有 18 除以 5 余 3。',
        en: '18 chairs. It is faster like this: 4, 11, 18, 25, 32 leave 4 with 7. Of these only 18 leaves 3 with 5.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welche Zahl lässt bei 4 den Rest 1 und ist durch 7 teilbar?',
            zh: '哪个数除以 4 余 1，并且能被 7 整除？',
            en: 'Which number leaves the remainder 1 with 4 and is divisible by 7?'
          },
          options: [{ de: '21', zh: '21', en: '21' }, { de: '14', zh: '14', en: '14' }, { de: '29', zh: '29', en: '29' }],
          answer: 0,
          explain: { de: '21 = 5 · 4 + 1 und 21 = 3 · 7.', zh: '21 = 5 × 4 + 1，21 = 3 × 7。', en: '21 = 5 · 4 + 1 and 21 = 3 · 7.' }
        },
        {
          q: { de: 'Für welche Scheiben wird **jedes** Feld der Tafel besetzt?', zh: '哪两个盘会让表格的**每一格**都占到？', en: 'For which discs is **every** field of the board taken?' },
          options: [{ de: '6 und 9', zh: '6 和 9', en: '6 and 9' }, { de: '4 und 9', zh: '4 和 9', en: '4 and 9' }, { de: '4 und 10', zh: '4 和 10', en: '4 and 10' }],
          answer: 1,
          explain: {
            de: '4 und 9 haben keinen gemeinsamen Teiler außer 1, obwohl keine von beiden eine Primzahl ist.',
            zh: '4 和 9 互质，虽然两个都不是质数。',
            en: '4 and 9 have no common divisor except 1, although neither is a prime.'
          }
        },
        {
          q: {
            de: 'Gesucht ist eine Zahl mit Rest 1 bei 4 und Rest 0 bei 6. Wie viele solche Zahlen gibt es?',
            zh: '求除以 4 余 1、除以 6 余 0 的数。这样的数有几个？',
            en: 'We look for a number with remainder 1 with 4 and remainder 0 with 6. How many such numbers are there?'
          },
          options: [{ de: 'genau eine', zh: '恰好一个', en: 'exactly one' }, { de: 'unendlich viele', zh: '无穷多个', en: 'infinitely many' }, { de: 'keine', zh: '没有', en: 'none' }],
          answer: 2,
          explain: {
            de: 'Die erste Bedingung macht die Zahl ungerade, die zweite gerade.',
            zh: '第一个条件说它是奇数，第二个说它是偶数。',
            en: 'The first condition makes the number odd, the second even.'
          }
        },
        {
          q: {
            de: 'Zwei Zahlen haben bei 5 denselben Rest und bei 7 denselben Rest. Was folgt für ihren Unterschied?',
            zh: '两个数除以 5 的余数相同，除以 7 的余数也相同。它们的差有什么性质？',
            en: 'Two numbers have the same remainder with 5 and the same with 7. What follows for their difference?'
          },
          options: [
            { de: 'Er ist durch 12 teilbar.', zh: '能被 12 整除。', en: 'It is divisible by 12.' },
            { de: 'Er ist durch 35 teilbar.', zh: '能被 35 整除。', en: 'It is divisible by 35.' },
            { de: 'Er ist genau 35.', zh: '恰好是 35。', en: 'It is exactly 35.' }
          ],
          answer: 1,
          explain: {
            de: 'Er ist durch 5 und durch 7 teilbar, also durch 35. Er kann auch 0, 70 oder 105 sein.',
            zh: '它能被 5 和 7 整除，所以能被 35 整除。也可能是 0、70 或 105。',
            en: 'It is divisible by 5 and by 7, so by 35. It can also be 0, 70 or 105.'
          }
        }
      ]
    }
  ]
});
