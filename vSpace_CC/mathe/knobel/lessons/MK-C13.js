/* MK-C13 · Pythagoreische Zahlentripel: rechte Winkel aus ganzen Zahlen / 勾股数：整数边的直角三角形 / Pythagorean triples: right angles from whole numbers */
Lab.lesson({
  id: 'MK-C13',
  requires: [{ src: 'sims/tripel3d.js', module: true }],
  sim: () => Sims.tripel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'rahmen', b: 2 },
      text: {
        de: 'Ein Quadrat aus 2 · 2 blauen Platten bekommt einen gelben Rahmen. Zusammen entsteht das nächste Quadrat, 3 · 3.\n\nDer Rahmen hat **2b + 1** Platten: b oben, b an der Seite und eine in der Ecke. Rechts werden dieselben Platten neu gelegt.',
        zh: '2 × 2 块蓝砖拼成的正方形加上黄色边框，合起来就是下一个正方形 3 × 3。\n\n边框有 **2b + 1** 块：上面 b 块，旁边 b 块，角上一块。右边把同样的砖重新摆放。',
        en: 'A square of 2 · 2 blue tiles gets a yellow frame. Together they form the next square, 3 · 3.\n\nThe frame has **2b + 1** tiles: b at the top, b at the side and one in the corner. On the right the same tiles are laid anew.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'rahmen', b: 2, reset: true },
      text: {
        de: 'Suche ein b, bei dem sich die Rahmenplatten **selbst zu einem Quadrat** legen lassen. Dann werden sie grün.',
        zh: '找一个 b，使边框的砖**自己也能拼成正方形**。这时它们变绿。',
        en: 'Look for a b for which the frame tiles can **themselves be laid as a square**. Then they turn green.'
      },
      goal: s => s.seen.some(x => x.startsWith('q:')),
      done: {
        de: 'Dann ist ein Quadrat plus ein Quadrat wieder ein Quadrat, zum Beispiel 3² + 4² = 5².\n\nSolche ganzen Zahlen heißen **pythagoreisches Tripel**. Ein Dreieck mit diesen Seiten hat einen rechten Winkel.',
        zh: '这时，一个平方加一个平方又是平方，例如 3² + 4² = 5²。\n\n这样的整数叫**勾股数**。以它们为边的三角形有一个直角。',
        en: 'Then a square plus a square is a square again, for example 3² + 4² = 5².\n\nSuch whole numbers are called a **Pythagorean triple**. A triangle with these sides has a right angle.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rahmen', b: 4, hide: true, locked: ['b'] },
      text: {
        de: 'Bei b = 4 hat der Rahmen 9 = 3 · 3 Platten. Welches ist das **nächste** b, bei dem es wieder klappt?',
        zh: 'b = 4 时，边框有 9 = 3 × 3 块。**下一个**行得通的 b 是多少？',
        en: 'For b = 4 the frame has 9 = 3 · 3 tiles. Which is the **next** b for which it works again?'
      },
      options: [{ de: 'b = 8', zh: 'b = 8', en: 'b = 8' }, { de: 'b = 9', zh: 'b = 9', en: 'b = 9' }, { de: 'b = 12', zh: 'b = 12', en: 'b = 12' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rahmen', b: 12, reset: true },
      text: {
        de: 'Der Rahmen hat immer eine **ungerade** Zahl von Platten. Nach 9 und 25 ist die nächste ungerade Quadratzahl 49. Stelle das passende b ein.',
        zh: '边框的砖数总是**奇数**。9 和 25 之后，下一个奇数的平方是 49。调出对应的 b。',
        en: 'The frame always has an **odd** number of tiles. After 9 and 25 the next odd square number is 49. Set the matching b.'
      },
      goal: s => s.seen.includes('q:24'),
      done: {
        de: '2 · 24 + 1 = 49, also 7² + 24² = 25².\n\nDas geht mit **jeder** ungeraden Zahl a ab 3: Nimm b = (a² − 1) : 2 und c = b + 1. Es gibt also unendlich viele Tripel.',
        zh: '2 × 24 + 1 = 49，所以 7² + 24² = 25²。\n\n从 3 起的**每个**奇数 a 都可以：取 b = (a² − 1) ÷ 2，c = b + 1。所以勾股数有无穷多组。',
        en: '2 · 24 + 1 = 49, so 7² + 24² = 25².\n\nThis works with **every** odd number a from 3 on: take b = (a² − 1) : 2 and c = b + 1. So there are infinitely many triples.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'mn', m: 2, n: 1, reset: true },
      text: {
        de: 'Der Rahmentrick findet nur Tripel mit c = b + 1. Ein Rezept findet viel mehr. Wähle zwei ganze Zahlen m > n und rechne:\n\na = m² − n², b = 2mn, c = m² + n².\n\nFinde das Dreieck mit der längsten Seite **c = 29**.',
        zh: '边框的办法只能找到 c = b + 1 的勾股数。有个配方能找到多得多的。选两个整数 m > n，计算：\n\na = m² − n²，b = 2mn，c = m² + n²。\n\n找出最长边 **c = 29** 的三角形。',
        en: 'The frame trick only finds triples with c = b + 1. A recipe finds many more. Choose two whole numbers m > n and calculate:\n\na = m² − n², b = 2mn, c = m² + n².\n\nFind the triangle with the longest side **c = 29**.'
      },
      goal: s => s.seen.includes('mn:5:2'),
      done: {
        de: '29 = 5² + 2². Die anderen Seiten sind 25 − 4 = 21 und 2 · 5 · 2 = 20.\n\nProbe: 21² + 20² = 441 + 400 = 841 = 29².',
        zh: '29 = 5² + 2²。另外两边是 25 − 4 = 21 和 2 × 5 × 2 = 20。\n\n验算：21² + 20² = 441 + 400 = 841 = 29²。',
        en: '29 = 5² + 2². The other sides are 25 − 4 = 21 and 2 · 5 · 2 = 20.\n\nCheck: 21² + 20² = 441 + 400 = 841 = 29².'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mn', m: 3, n: 1, hide: true, locked: ['m', 'n'] },
      text: {
        de: 'Jetzt seien m und n **beide ungerade**, zum Beispiel 3 und 1. Was gilt dann immer für die drei Seiten m² − n², 2mn und m² + n²?',
        zh: '现在设 m 和 n **都是奇数**，例如 3 和 1。这时三边 m² − n²、2mn、m² + n² 总有什么性质？',
        en: 'Now let m and n **both be odd**, for example 3 and 1. What then always holds for the three sides m² − n², 2mn and m² + n²?'
      },
      options: [
        { de: 'Alle drei sind gerade.', zh: '三边都是偶数。', en: 'All three are even.' },
        { de: 'Genau eine ist gerade.', zh: '恰好一边是偶数。', en: 'Exactly one is even.' },
        { de: 'Sie haben keinen gemeinsamen Teiler.', zh: '它们没有公因数。', en: 'They have no common divisor.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mn', m: 6, n: 2, locked: ['m'], reset: true },
      text: {
        de: 'm bleibt auf 6. Finde **beide** Werte für n, bei denen die Seiten keinen gemeinsamen Teiler außer 1 haben.',
        zh: 'm 固定为 6。找出**两个** n 的值，使三边除了 1 没有公因数。',
        en: 'm stays at 6. Find **both** values of n for which the sides have no common divisor except 1.'
      },
      goal: s => s.seen.includes('mn:6:1') && s.seen.includes('mn:6:5'),
      done: {
        de: 'n = 1 gibt 35, 12, 37 und n = 5 gibt 11, 60, 61.\n\nRegel: Die Seiten sind teilerfremd, wenn m und n **teilerfremd** sind und **genau eine** der beiden gerade ist. Jedes teilerfremde Tripel entsteht so. Dieser zweite Teil ist schwerer zu beweisen, er steht auf der Wissensseite.',
        zh: 'n = 1 得 35、12、37，n = 5 得 11、60、61。\n\n规律：当 m 与 n **互质**，并且**恰好一个**是偶数时，三边互质。每组互质的勾股数都这样产生。后半句的证明较难，见知识页。',
        en: 'n = 1 gives 35, 12, 37 and n = 5 gives 11, 60, 61.\n\nRule: the sides have no common divisor if m and n have **none** and **exactly one** of the two is even. Every such triple arises in this way. This second part is harder to prove; it is on the knowledge page.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche drei Zahlen sind **kein** pythagoreisches Tripel?', zh: '哪三个数**不是**勾股数？', en: 'Which three numbers are **not** a Pythagorean triple?' },
          options: [{ de: '9, 12, 15', zh: '9、12、15', en: '9, 12, 15' }, { de: '7, 15, 16', zh: '7、15、16', en: '7, 15, 16' }, { de: '8, 15, 17', zh: '8、15、17', en: '8, 15, 17' }],
          answer: 1,
          explain: { de: '49 + 225 = 274, aber 16² = 256.', zh: '49 + 225 = 274，而 16² = 256。', en: '49 + 225 = 274, but 16² = 256.' }
        },
        {
          q: {
            de: 'Der Rahmen um ein Quadrat hat 121 = 11² Platten. Welches Tripel gehört dazu?',
            zh: '正方形的边框有 121 = 11² 块。对应哪组勾股数？',
            en: 'The frame around a square has 121 = 11² tiles. Which triple belongs to it?'
          },
          options: [
            { de: '11, 60, 61', zh: '11、60、61', en: '11, 60, 61' },
            { de: '11, 120, 121', zh: '11、120、121', en: '11, 120, 121' },
            { de: '11, 12, 13', zh: '11、12、13', en: '11, 12, 13' }
          ],
          answer: 0,
          explain: { de: '2b + 1 = 121, also b = 60 und c = 61.', zh: '2b + 1 = 121，所以 b = 60，c = 61。', en: '2b + 1 = 121, so b = 60 and c = 61.' }
        },
        {
          q: { de: 'Welche Seiten liefert das Rezept für m = 4 und n = 1?', zh: 'm = 4、n = 1 时，配方给出哪三边？', en: 'Which sides does the recipe give for m = 4 and n = 1?' },
          options: [{ de: '3, 4, 5', zh: '3、4、5', en: '3, 4, 5' }, { de: '12, 16, 20', zh: '12、16、20', en: '12, 16, 20' }, { de: '15, 8, 17', zh: '15、8、17', en: '15, 8, 17' }],
          answer: 2,
          explain: { de: '16 − 1 = 15, 2 · 4 · 1 = 8, 16 + 1 = 17.', zh: '16 − 1 = 15，2 × 4 × 1 = 8，16 + 1 = 17。', en: '16 − 1 = 15, 2 · 4 · 1 = 8, 16 + 1 = 17.' }
        },
        {
          q: {
            de: 'Können in einem pythagoreischen Tripel alle drei Zahlen ungerade sein?',
            zh: '一组勾股数的三个数能都是奇数吗？',
            en: 'Can all three numbers of a Pythagorean triple be odd?'
          },
          options: [
            { de: 'ja, zum Beispiel 3, 5, 7', zh: '能，例如 3、5、7', en: 'yes, for example 3, 5, 7' },
            { de: 'nein, denn ungerade plus ungerade ist gerade', zh: '不能，因为奇数加奇数是偶数', en: 'no, because odd plus odd is even' },
            { de: 'ja, aber nur bei großen Zahlen', zh: '能，但只在数很大时', en: 'yes, but only for large numbers' }
          ],
          answer: 1,
          explain: {
            de: 'Wären a und b ungerade, so auch a² und b². Ihre Summe ist gerade, also ist c gerade.',
            zh: '如果 a、b 是奇数，a²、b² 也是奇数，和是偶数，所以 c 是偶数。',
            en: 'If a and b were odd, so would be a² and b². Their sum is even, so c is even.'
          }
        }
      ]
    }
  ]
});
