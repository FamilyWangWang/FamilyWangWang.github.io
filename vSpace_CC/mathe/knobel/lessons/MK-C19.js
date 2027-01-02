/* MK-C19 · Der Unterschied zweier Quadrate / 两个平方数的差 / The difference of two squares */
Lab.lesson({
  id: 'MK-C19',
  requires: [{ src: 'sims/winkel3d.js', module: true }],
  sim: () => Sims.winkel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'legen', a: 5, b: 2, neu: false },
      text: {
        de: 'Aus einem Quadrat mit 5 · 5 Platten ist in der Ecke ein Quadrat mit 2 · 2 Platten entfernt. Übrig bleibt ein Winkel aus 25 − 4 = **21** Platten.\n\nDer gelbe Teil lässt sich drehen und an den blauen anlegen.',
        zh: '从 5 × 5 的正方形一角去掉一个 2 × 2 的正方形，剩下由 25 − 4 = **21** 块组成的拐角形。\n\n黄色部分可以转过来，接到蓝色部分旁边。',
        en: 'From a square of 5 · 5 tiles a square of 2 · 2 tiles is removed in the corner. An angle of 25 − 4 = **21** tiles remains.\n\nThe yellow part can be turned and put against the blue one.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'legen', a: 5, b: 2, neu: false, reset: true },
      text: {
        de: 'Lege den Winkel zu einem **Rechteck** um. Welche Seitenlängen hat es?',
        zh: '把拐角形改拼成**长方形**。它的边长是多少？',
        en: 'Relay the angle as a **rectangle**. What are its side lengths?'
      },
      goal: s => s.seen.includes('neu'),
      done: {
        de: 'a − b = 3 und a + b = 7. Allgemein gilt\n\n**a² − b² = (a − b) · (a + b)**.\n\nAus einem Unterschied wird ein Produkt. Das ist die dritte binomische Formel.',
        zh: 'a − b = 3，a + b = 7。一般地\n\n**a² − b² = (a − b) × (a + b)**。\n\n差变成了乘积。这就是平方差公式。',
        en: 'a − b = 3 and a + b = 7. In general\n\n**a² − b² = (a − b) · (a + b)**.\n\nA difference becomes a product. This is the third binomial formula.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'legen', a: 11, b: 9, neu: false, hide: true, locked: ['a', 'b', 'neu'] },
      text: { de: 'Rechne damit im Kopf: Wie viel ist **101² − 99²**?', zh: '用它来心算：**101² − 99²** 是多少？', en: 'Use it for mental arithmetic: what is **101² − 99²**?' },
      options: [{ de: '400', zh: '400', en: '400' }, { de: '200', zh: '200', en: '200' }, { de: '4', zh: '4', en: '4' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'legen', a: 8, b: 3, ziel: 45, neu: true, reset: true },
      text: {
        de: 'Auf wie viele Arten ist **45** ein Unterschied zweier Quadrate? Finde alle **drei**.',
        zh: '**45** 有几种方法写成两个平方数的差？找出全部**三种**。',
        en: 'In how many ways is **45** a difference of two squares? Find all **three**.'
      },
      goal: s => s.seen.includes('w:45:7:2') && s.seen.includes('w:45:9:6') && s.seen.includes('w:45:23:22'),
      done: {
        de: '45 = 5 · 9 = 3 · 15 = 1 · 45. Zu jeder Zerlegung gehört ein Paar:\n\na ist die **halbe Summe** der Faktoren, b die **halbe Differenz**. Für 5 · 9 also a = 7 und b = 2.',
        zh: '45 = 5 × 9 = 3 × 15 = 1 × 45。每种分解对应一对数：\n\na 是两个因数的**和的一半**，b 是**差的一半**。对 5 × 9，就是 a = 7，b = 2。',
        en: '45 = 5 · 9 = 3 · 15 = 1 · 45. A pair belongs to every splitting:\n\na is **half the sum** of the factors, b **half the difference**. So for 5 · 9 a = 7 and b = 2.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'legen', a: 4, b: 1, ziel: 14, neu: false, hide: true, locked: ['a', 'b', 'neu'] },
      text: {
        de: 'Ist auch **14** ein Unterschied zweier Quadrate von ganzen Zahlen?',
        zh: '**14** 也能写成两个整数的平方差吗？',
        en: 'Is **14** also a difference of two squares of whole numbers?'
      },
      options: [
        { de: 'ja, auf genau eine Art', zh: '能，恰好一种', en: 'yes, in exactly one way' },
        { de: 'ja, auf zwei Arten', zh: '能，有两种', en: 'yes, in two ways' },
        { de: 'nein', zh: '不能', en: 'no' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'liste', bis: 1, reset: true },
      text: {
        de: 'Die Türme zeigen, auf wie viele Arten jede Zahl geht. Rote Platten heißen: gar nicht. Gehe mindestens bis **20** und suche die Regel.',
        zh: '塔高表示每个数有几种写法。红色表示一种也没有。至少数到 **20**，找出规律。',
        en: 'The towers show in how many ways each number works. Red tiles mean: not at all. Go at least up to **20** and look for the rule.'
      },
      goal: s => s.seen.some(x => x.startsWith('bis:') && +x.slice(4) >= 20),
      done: {
        de: 'Rot sind 2, 6, 10, 14, 18, also genau die Zahlen mit dem Rest 2 bei 4.\n\nDer Grund: a − b und a + b unterscheiden sich um 2b. Sie sind also **beide gerade oder beide ungerade**. Das Produkt ist dann durch 4 teilbar oder ungerade.',
        zh: '红色的是 2、6、10、14、18，恰好是除以 4 余 2 的数。\n\n原因：a − b 与 a + b 相差 2b，所以**同为偶数或同为奇数**。乘积要么能被 4 整除，要么是奇数。',
        en: 'Red are 2, 6, 10, 14, 18, exactly the numbers with the remainder 2 with 4.\n\nThe reason: a − b and a + b differ by 2b. So they are **both even or both odd**. The product is then divisible by 4 or odd.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'legen', a: 6, b: 3, ziel: 24, neu: false, reset: true },
      text: {
        de: 'Eine typische Wettbewerbsfrage: Für welche positiven ganzen n ist **n² + 24** eine Quadratzahl? Das größere Quadrat sei a², das kleinere n² = b². Finde beide Lösungen.',
        zh: '典型的竞赛题：对哪些正整数 n，**n² + 24** 是平方数？设大的平方是 a²，小的是 n² = b²。找出两个解。',
        en: 'A typical competition question: for which positive whole numbers n is **n² + 24** a square number? Let the larger square be a², the smaller one n² = b². Find both solutions.'
      },
      goal: s => s.seen.includes('w:24:5:1') && s.seen.includes('w:24:7:5'),
      done: {
        de: '(a − n) · (a + n) = 24, und beide Faktoren müssen gerade sein: 2 · 12 und 4 · 6.\n\nDas gibt n = 5 mit 25 + 24 = 49 und n = 1 mit 1 + 24 = 25. Mehr kann es nicht geben, obwohl n beliebig groß sein dürfte.',
        zh: '(a − n) × (a + n) = 24，两个因数都必须是偶数：2 × 12 和 4 × 6。\n\n得到 n = 5，25 + 24 = 49；n = 1，1 + 24 = 25。虽然 n 可以任意大，却不可能有更多的解。',
        en: '(a − n) · (a + n) = 24, and both factors must be even: 2 · 12 and 4 · 6.\n\nThis gives n = 5 with 25 + 24 = 49 and n = 1 with 1 + 24 = 25. There cannot be more, although n may be as large as you like.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'legen', a: 6, b: 4, ziel: 11, neu: false, hide: true, locked: ['a', 'b', 'neu'] },
      text: {
        de: 'Für wie viele positive ganze n ist **n² + 11** eine Quadratzahl?',
        zh: '对多少个正整数 n，**n² + 11** 是平方数？',
        en: 'For how many positive whole numbers n is **n² + 11** a square number?'
      },
      options: [
        { de: 'für keine', zh: '没有', en: 'for none' },
        { de: 'für genau eine', zh: '恰好一个', en: 'for exactly one' },
        { de: 'für unendlich viele', zh: '无穷多个', en: 'for infinitely many' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welche Zahl ist **kein** Unterschied zweier Quadrate ganzer Zahlen?',
            zh: '哪个数**不能**写成两个整数的平方差？',
            en: 'Which number is **not** a difference of two squares of whole numbers?'
          },
          options: [{ de: '21', zh: '21', en: '21' }, { de: '22', zh: '22', en: '22' }, { de: '24', zh: '24', en: '24' }],
          answer: 1,
          explain: { de: '22 = 5 · 4 + 2 hat bei 4 den Rest 2.', zh: '22 = 5 × 4 + 2，除以 4 余 2。', en: '22 = 5 · 4 + 2 leaves the remainder 2 with 4.' }
        },
        {
          q: { de: 'Wie rechnet man 51 · 49 am schnellsten?', zh: '51 × 49 怎样算最快？', en: 'What is the fastest way to calculate 51 · 49?' },
          options: [
            { de: '50² − 1² = 2499', zh: '50² − 1² = 2499', en: '50² − 1² = 2499' },
            { de: '50² = 2500', zh: '50² = 2500', en: '50² = 2500' },
            { de: '50² + 1² = 2501', zh: '50² + 1² = 2501', en: '50² + 1² = 2501' }
          ],
          answer: 0,
          explain: { de: '(50 + 1) · (50 − 1) = 50² − 1².', zh: '(50 + 1) × (50 − 1) = 50² − 1²。', en: '(50 + 1) · (50 − 1) = 50² − 1².' }
        },
        {
          q: {
            de: 'Die Primzahl 37 ist auf genau eine Art ein Unterschied zweier Quadrate. Auf welche?',
            zh: '质数 37 恰好有一种方法写成平方差。是哪种？',
            en: 'The prime 37 is a difference of two squares in exactly one way. Which one?'
          },
          options: [{ de: '7² − 4²', zh: '7² − 4²', en: '7² − 4²' }, { de: '37² − 36²', zh: '37² − 36²', en: '37² − 36²' }, { de: '19² − 18²', zh: '19² − 18²', en: '19² − 18²' }],
          answer: 2,
          explain: {
            de: '37 = 1 · 37, also a = 38 : 2 = 19 und b = 36 : 2 = 18.',
            zh: '37 = 1 × 37，所以 a = 38 ÷ 2 = 19，b = 36 ÷ 2 = 18。',
            en: '37 = 1 · 37, so a = 38 : 2 = 19 and b = 36 : 2 = 18.'
          }
        },
        {
          q: {
            de: 'Für welche positive ganze Zahl n ist n² + 36 eine Quadratzahl?',
            zh: '对哪个正整数 n，n² + 36 是平方数？',
            en: 'For which positive whole number n is n² + 36 a square number?'
          },
          options: [{ de: 'n = 6', zh: 'n = 6', en: 'n = 6' }, { de: 'n = 8', zh: 'n = 8', en: 'n = 8' }, { de: 'n = 5', zh: 'n = 5', en: 'n = 5' }],
          answer: 1,
          explain: {
            de: '36 = 2 · 18 gibt n = 8 und 64 + 36 = 100. Die Zerlegung 6 · 6 gäbe n = 0.',
            zh: '36 = 2 × 18 得 n = 8，64 + 36 = 100。分解 6 × 6 会得到 n = 0。',
            en: '36 = 2 · 18 gives n = 8 and 64 + 36 = 100. The splitting 6 · 6 would give n = 0.'
          }
        }
      ]
    }
  ]
});
