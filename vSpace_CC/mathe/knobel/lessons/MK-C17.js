/* MK-C17 · Eine Ecke ergänzen: aus ab + a + b wird ein Produkt / 补一个角：把 ab + a + b 变成乘积 / Adding a corner: ab + a + b becomes a product */
Lab.lesson({
  id: 'MK-C17',
  requires: [{ src: 'sims/ecke3d.js', module: true }],
  sim: () => Sims.ecke3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'plus', a: 4, b: 3, ziel: 23, ecke: false },
      text: {
        de: 'Blau liegt ein Rechteck mit 4 · 3 Platten. Dazu kommen zwei gelbe Streifen mit 4 und 3 Platten. Zusammen sind das\n\n**a · b + a + b** = 12 + 4 + 3 = 19.\n\nRechts unten fehlt genau eine Platte.',
        zh: '蓝色是 4 × 3 块砖的长方形。再加上两条黄色边带，各有 4 块和 3 块。一共\n\n**a × b + a + b** = 12 + 4 + 3 = 19。\n\n右下角恰好缺一块。',
        en: 'The blue part is a rectangle with 4 · 3 tiles. Two yellow strips with 4 and 3 tiles are added. Together this is\n\n**a · b + a + b** = 12 + 4 + 3 = 19.\n\nExactly one tile is missing at the bottom right.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'plus', a: 4, b: 3, ziel: 23, ecke: false, hide: true, locked: ['a', 'b', 'ecke'] },
      text: { de: 'Was entsteht, wenn man die fehlende Ecke dazulegt?', zh: '补上缺的那个角，会得到什么？', en: 'What do you get when the missing corner is added?' },
      options: [
        { de: 'ein Rechteck mit (a + b) · 2 Platten', zh: '一个有 (a + b) × 2 块的长方形', en: 'a rectangle with (a + b) · 2 tiles' },
        { de: 'ein Rechteck mit (a + 1) · (b + 1) Platten', zh: '一个有 (a + 1) × (b + 1) 块的长方形', en: 'a rectangle with (a + 1) · (b + 1) tiles' },
        { de: 'ein Quadrat', zh: '一个正方形', en: 'a square' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'plus', a: 4, b: 3, ziel: 35, ecke: false, reset: true },
      text: {
        de: 'Gesucht sind positive ganze Zahlen mit **a · b + a + b = 35**. Ergänze zuerst die Ecke und finde dann eine Lösung.',
        zh: '求满足 **a × b + a + b = 35** 的正整数。先补上角，再找出一个解。',
        en: 'We look for positive whole numbers with **a · b + a + b = 35**. First add the corner, then find a solution.'
      },
      goal: s => s.seen.includes('ecke') && s.seen.some(x => x.startsWith('p:35:')),
      done: {
        de: 'Mit der Ecke sind es 36 Platten. Aus der unbequemen Gleichung wird\n\n(a + 1) · (b + 1) = 36.\n\nEin Produkt kann man zerlegen, und es gibt nur wenige Zerlegungen.',
        zh: '补角后是 36 块。麻烦的方程变成\n\n(a + 1) × (b + 1) = 36。\n\n乘积可以分解，而分解方式只有几种。',
        en: 'With the corner there are 36 tiles. The awkward equation becomes\n\n(a + 1) · (b + 1) = 36.\n\nA product can be split into factors, and there are only a few ways to do so.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'plus', a: 5, b: 5, ziel: 35, ecke: true, reset: true },
      text: {
        de: '36 = 2 · 18 = 3 · 12 = 4 · 9 = 6 · 6. Finde zu jeder Zerlegung das passende Rechteck, also **alle vier** Lösungen. Ob a oder b größer ist, spielt keine Rolle.',
        zh: '36 = 2 × 18 = 3 × 12 = 4 × 9 = 6 × 6。为每种分解找到对应的长方形，也就是**全部四个**解。a 大还是 b 大都可以。',
        en: '36 = 2 · 18 = 3 · 12 = 4 · 9 = 6 · 6. Find the matching rectangle for every splitting, that is **all four** solutions. It does not matter whether a or b is larger.'
      },
      goal: s => [[1, 17], [2, 11], [3, 8], [5, 5]].every(([a, b]) => s.seen.includes(`p:35:${a}:${b}`) || s.seen.includes(`p:35:${b}:${a}`)),
      done: {
        de: '1 und 17, 2 und 11, 3 und 8, 5 und 5. Die Zerlegung 1 · 36 zählt nicht, denn sie gäbe a = 0.\n\nDamit ist auch **bewiesen**, dass keine Lösung fehlt: Jede Lösung liefert eine Zerlegung von 36.',
        zh: '1 和 17，2 和 11，3 和 8，5 和 5。分解 1 × 36 不算，因为那样 a = 0。\n\n这也**证明**了没有漏掉解：每个解都给出 36 的一个分解。',
        en: '1 and 17, 2 and 11, 3 and 8, 5 and 5. The splitting 1 · 36 does not count, because it would give a = 0.\n\nThis also **proves** that no solution is missing: every solution gives a splitting of 36.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'plus', a: 4, b: 1, ziel: 12, ecke: false, hide: true, locked: ['a', 'b', 'ecke'] },
      text: {
        de: 'Wie viele Lösungen in positiven ganzen Zahlen hat **a · b + a + b = 12**?',
        zh: '**a × b + a + b = 12** 有几个正整数解？',
        en: 'How many solutions in positive whole numbers does **a · b + a + b = 12** have?'
      },
      options: [{ de: 'eine', zh: '一个', en: 'one' }, { de: 'zwei', zh: '两个', en: 'two' }, { de: 'keine', zh: '没有', en: 'none' }],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'bruch', u: 10, v: 8 },
      text: {
        de: 'Weil 13 eine Primzahl ist, gibt es dort keine Zerlegung mit Faktoren ab 2.\n\nDer Trick hilft auch bei Brüchen. Gesucht: **1/a + 1/b = 1/4**. Mal 4ab gibt 4b + 4a = ab, also\n\nab − 4a − 4b = 0.\n\nVom Rechteck a · b nimmt man zwei Streifen der Breite 4 weg. Die rote Ecke 4 · 4 wird dabei doppelt abgezogen, darum bleibt blau: **(a − 4) · (b − 4) = 16**.',
        zh: '因为 13 是质数，所以没有两个因数都大于等于 2 的分解。\n\n这个办法对分数也有用。求 **1/a + 1/b = 1/4**。两边乘以 4ab，得 4b + 4a = ab，即\n\nab − 4a − 4b = 0。\n\n从长方形 a × b 中去掉两条宽为 4 的带。红色的 4 × 4 角被减了两次，所以蓝色部分是：**(a − 4) × (b − 4) = 16**。',
        en: 'Because 13 is a prime, there is no splitting with factors from 2 on.\n\nThe trick also helps with fractions. Wanted: **1/a + 1/b = 1/4**. Times 4ab gives 4b + 4a = ab, so\n\nab − 4a − 4b = 0.\n\nFrom the rectangle a · b two strips of width 4 are taken away. The red corner 4 · 4 is subtracted twice, so the blue part is: **(a − 4) · (b − 4) = 16**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bruch', u: 10, v: 8, reset: true },
      text: {
        de: 'Mache die blaue Fläche genau **16** groß. Finde alle drei Lösungen mit a kleiner oder gleich b (oder umgekehrt).',
        zh: '使蓝色面积恰好等于 **16**。找出 a 小于等于 b（或反过来）的全部三个解。',
        en: 'Make the blue area exactly **16**. Find all three solutions with a less than or equal to b (or the other way round).'
      },
      goal: s => [[5, 20], [6, 12], [8, 8]].every(([a, b]) => s.seen.includes(`q:${a}:${b}`) || s.seen.includes(`q:${b}:${a}`)),
      done: {
        de: '1 · 16, 2 · 8 und 4 · 4 geben\n\n1/5 + 1/20 = 1/6 + 1/12 = 1/8 + 1/8 = 1/4.\n\nKleinere Werte gehen nicht: 1/a muss kleiner als 1/4 sein, also ist a größer als 4. Dasselbe gilt für b.',
        zh: '1 × 16、2 × 8、4 × 4 给出\n\n1/5 + 1/20 = 1/6 + 1/12 = 1/8 + 1/8 = 1/4。\n\n更小的值不行：1/a 必须小于 1/4，所以 a 大于 4。b 也一样。',
        en: '1 · 16, 2 · 8 and 4 · 4 give\n\n1/5 + 1/20 = 1/6 + 1/12 = 1/8 + 1/8 = 1/4.\n\nSmaller values do not work: 1/a must be less than 1/4, so a is greater than 4. The same holds for b.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bruch', u: 10, v: 10, hide: true, locked: ['u', 'v'] },
      text: {
        de: 'Und 1/a + 1/b = **1/5**? Wie viele Lösungen in positiven ganzen Zahlen gibt es, wenn a kleiner oder gleich b sein soll?',
        zh: '那么 1/a + 1/b = **1/5** 呢？要求 a 小于等于 b，有几个正整数解？',
        en: 'And 1/a + 1/b = **1/5**? How many solutions in positive whole numbers are there if a is to be less than or equal to b?'
      },
      options: [{ de: 'zwei', zh: '两个', en: 'two' }, { de: 'drei', zh: '三个', en: 'three' }, { de: 'eine', zh: '一个', en: 'one' }],
      answer: 0
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'a · b + a + b = 14 mit positiven ganzen Zahlen. Welche Zahlen passen?',
            zh: 'a × b + a + b = 14，a、b 是正整数。哪两个数符合？',
            en: 'a · b + a + b = 14 with positive whole numbers. Which numbers fit?'
          },
          options: [{ de: '3 und 5', zh: '3 和 5', en: '3 and 5' }, { de: '2 und 4', zh: '2 和 4', en: '2 and 4' }, { de: '1 und 7', zh: '1 和 7', en: '1 and 7' }],
          answer: 1,
          explain: {
            de: '14 + 1 = 15 = 3 · 5, also a + 1 = 3 und b + 1 = 5.',
            zh: '14 + 1 = 15 = 3 × 5，所以 a + 1 = 3，b + 1 = 5。',
            en: '14 + 1 = 15 = 3 · 5, so a + 1 = 3 and b + 1 = 5.'
          }
        },
        {
          q: {
            de: 'a · b − a − b = 5. Was muss man auf beiden Seiten tun, damit links ein Produkt steht?',
            zh: 'a × b − a − b = 5。两边要怎么做，左边才能变成乘积？',
            en: 'a · b − a − b = 5. What must you do on both sides so that the left side becomes a product?'
          },
          options: [
            { de: '1 addieren', zh: '加 1', en: 'add 1' },
            { de: '1 subtrahieren', zh: '减 1', en: 'subtract 1' },
            { de: 'mit 2 multiplizieren', zh: '乘以 2', en: 'multiply by 2' }
          ],
          answer: 0,
          explain: { de: 'ab − a − b + 1 = (a − 1) · (b − 1) = 6.', zh: 'ab − a − b + 1 = (a − 1) × (b − 1) = 6。', en: 'ab − a − b + 1 = (a − 1) · (b − 1) = 6.' }
        },
        {
          q: {
            de: 'Für welche Zahl z hat a · b + a + b = z **keine** Lösung in positiven ganzen Zahlen?',
            zh: '对哪个数 z，a × b + a + b = z **没有**正整数解？',
            en: 'For which number z does a · b + a + b = z have **no** solution in positive whole numbers?'
          },
          options: [{ de: 'z = 20', zh: 'z = 20', en: 'z = 20' }, { de: 'z = 24', zh: 'z = 24', en: 'z = 24' }, { de: 'z = 22', zh: 'z = 22', en: 'z = 22' }],
          answer: 2,
          explain: {
            de: 'z + 1 muss eine Primzahl sein: 23 ist prim, aber 21 = 3 · 7 und 25 = 5 · 5.',
            zh: 'z + 1 必须是质数：23 是质数，而 21 = 3 × 7，25 = 5 × 5。',
            en: 'z + 1 must be a prime: 23 is prime, but 21 = 3 · 7 and 25 = 5 · 5.'
          }
        },
        {
          q: { de: 'Welches Produkt gehört zu x · y − 2x − 3y = 0?', zh: 'x × y − 2x − 3y = 0 对应哪个乘积？', en: 'Which product belongs to x · y − 2x − 3y = 0?' },
          options: [
            { de: '(x − 2) · (y − 3) = 6', zh: '(x − 2) × (y − 3) = 6', en: '(x − 2) · (y − 3) = 6' },
            { de: '(x − 3) · (y − 2) = 6', zh: '(x − 3) × (y − 2) = 6', en: '(x − 3) · (y − 2) = 6' },
            { de: '(x − 3) · (y − 2) = 5', zh: '(x − 3) × (y − 2) = 5', en: '(x − 3) · (y − 2) = 5' }
          ],
          answer: 1,
          explain: {
            de: 'Ausmultipliziert: xy − 2x − 3y + 6. Die 6 muss also rechts dazu.',
            zh: '展开：xy − 2x − 3y + 6。所以右边要加上 6。',
            en: 'Multiplied out: xy − 2x − 3y + 6. So the 6 must be added on the right.'
          }
        }
      ]
    }
  ]
});
