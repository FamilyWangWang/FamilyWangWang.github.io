/* F-D05 · Nullstellen und Vielfachheit: Land und Wasser / 零点与重数：陆地与海水 / Zeros and multiplicity: land and water */
Lab.lesson({
  id: 'F-D05',
  requires: [{ src: 'sims/funk3d.js', module: true }],
  sim: () => Sims.funk3d({ mode: 'insel' }),
  steps: [
    {
      type: 'explain',
      sim: { m: 1, h: 0, x: -4, reset: true, locked: ['m', 'h'] },
      text: {
        de: 'Der Querschnitt dieser Landschaft ist der Graph von f(x) = 0,2 · (x + 2)(x − 2). Der Meeresspiegel liegt auf der Höhe 0. Am Ufer ist die Höhe genau null: Dort sind die [[nullstelle|Nullstellen]].\n\nEin Produkt ist null, wenn einer der Faktoren null ist. Schieb den Wanderer von links nach rechts und suche die Ufer.',
        zh: '这片地形的剖面是 f(x) = 0.2 · (x + 2)(x − 2) 的图像。海平面的高度是 0。岸边的高度正好为零：那里就是[[nullstelle]]。\n\n只要有一个因式为零，乘积就是零。把行人从左移到右，找出岸边。',
        en: 'The cross-section of this landscape is the graph of f(x) = 0.2 · (x + 2)(x − 2). The sea level is at height 0. At the shore the height is exactly zero: that is where the [[nullstelle|zeros]] are.\n\nA product is zero if one of the factors is zero. Move the walker from left to right and look for the shores.'
      }
    },
    {
      type: 'predict',
      sim: { m: 2, h: 0, x: 0, hide: true, locked: ['m', 'h', 'x'] },
      text: {
        de: 'Jetzt ist die Klammer (x − 2) quadriert: f(x) = 0,1 · (x + 2)(x − 2)². Zwischen −2 und 2 liegt Land. Was passiert bei x = 2?',
        zh: '现在括号 (x − 2) 带平方：f(x) = 0.1 · (x + 2)(x − 2)²。在 −2 和 2 之间是陆地。x = 2 处会怎样？',
        en: 'Now the bracket (x − 2) is squared: f(x) = 0.1 · (x + 2)(x − 2)². There is land between −2 and 2. What happens at x = 2?'
      },
      options: [
        { de: 'Das Land taucht dort unter Wasser.', zh: '陆地在那里没入水中。', en: 'The land goes under water there.' },
        { de: 'Das Land berührt das Wasser und steigt wieder an.', zh: '陆地碰到水面，然后又升高。', en: 'The land touches the water and rises again.' },
        { de: 'Das Land erreicht das Wasser dort nicht.', zh: '陆地在那里碰不到水面。', en: 'The land does not reach the water there.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { m: 2, h: 0, x: 0, locked: ['m', 'h'] },
      text: {
        de: 'Lies f(x) kurz vor der Stelle 2, genau dort und kurz danach ab: bei x = 1,5, x = 2 und x = 2,5.',
        zh: '读出 2 之前、正好在 2 和 2 之后的 f(x)：x = 1.5、x = 2 和 x = 2.5。',
        en: 'Read off f(x) just before the place 2, exactly there and just after it: at x = 1.5, x = 2 and x = 2.5.'
      },
      goal: s => [1.5, 2, 2.5].every(x => s.seen.includes('x:2:' + x)),
      done: {
        de: '0,09, dann 0, dann 0,11: Auf beiden Seiten ist es positiv. Ein Quadrat ist nie negativ, darum wechselt (x − 2)² das Vorzeichen nicht.',
        zh: '0.09，然后 0，然后 0.11：两边都是正的。平方永远不为负，所以 (x − 2)² 不改变符号。',
        en: '0.09, then 0, then 0.11: it is positive on both sides. A square is never negative, so (x − 2)² does not change its sign.'
      }
    },
    {
      type: 'explain',
      sim: { m: 3, h: 0, x: 2, locked: ['h'] },
      text: {
        de: 'Wie oft ein Faktor vorkommt, heißt [[vielfachheit]] der Nullstelle.\n\n<ul><li>**1:** Der Graph schneidet die Achse schräg.</li><li>**2:** Er berührt sie nur, das Vorzeichen bleibt.</li><li>**3:** Er schneidet sie und ist dort ganz flach ([[sattelpunkt]]).</li></ul>Wechsle zwischen den drei Funktionen und vergleiche die Stelle x = 2.',
        zh: '一个因式出现几次，叫零点的[[vielfachheit]]。\n\n<ul><li>**1：**图像斜着穿过坐标轴。</li><li>**2：**只碰一下，符号不变。</li><li>**3：**穿过去，但在那里很平（[[sattelpunkt]]）。</li></ul>在三个函数之间切换，比较 x = 2 处。',
        en: 'How often a factor occurs is called the [[vielfachheit]] of the zero.\n\n<ul><li>**1:** the graph crosses the axis at a slant.</li><li>**2:** it only touches it, the sign stays.</li><li>**3:** it crosses it and is quite flat there ([[sattelpunkt]]).</li></ul>Switch between the three functions and compare the place x = 2.'
      }
    },
    {
      type: 'predict',
      sim: { m: 2, h: 0, x: 0, hide: true, locked: ['m', 'h', 'x'] },
      text: {
        de: 'Wieder f(x) = 0,1 · (x + 2)(x − 2)², mit den Uferstellen −2 und 2. Jetzt steigt das Wasser ein wenig, von 0 auf 0,2. Der höchste Punkt des Landes zwischen −2 und 2 liegt bei etwa 0,95. Wie viele Uferstellen gibt es danach?',
        zh: '还是 f(x) = 0.1 · (x + 2)(x − 2)²，岸边在 −2 和 2。现在水位稍稍上升，从 0 升到 0.2。−2 和 2 之间陆地的最高点约为 0.95。之后有几处岸边？',
        en: 'Again f(x) = 0.1 · (x + 2)(x − 2)², with shores at −2 and 2. Now the water rises a little, from 0 to 0.2. The highest point of the land between −2 and 2 is at about 0.95. How many shores are there afterwards?'
      },
      options: [{ de: 'eine', zh: '一处', en: 'one' }, { de: 'zwei', zh: '两处', en: 'two' }, { de: 'drei', zh: '三处', en: 'three' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { m: 2, h: 0, x: 0, locked: [] },
      text: {
        de: 'Prüfe es bei (x + 2)(x − 2)²: Stelle h = 0,2 ein, danach h = −0,2. Lies jedes Mal die Uferstellen ab.',
        zh: '对 (x + 2)(x − 2)² 检验：先调 h = 0.2，再调 h = −0.2，每次读出岸边的位置。',
        en: 'Check it for (x + 2)(x − 2)²: set h = 0.2, then h = −0.2. Read off the shores each time.'
      },
      goal: s => s.seen.includes('i:2:0.2') && s.seen.includes('i:2:-0.2'),
      done: {
        de: 'Bei h = 0,2 wird aus der doppelten Uferstelle ein kleiner See mit zwei Ufern: zusammen drei. Bei h = −0,2 verschwindet sie ganz, übrig bleibt eine.\n\nEine doppelte Nullstelle ist also wie zwei Nullstellen, die gerade zusammenfallen.',
        zh: 'h = 0.2 时，二重的岸边变成有两岸的小湖：一共三处。h = −0.2 时它完全消失，只剩一处。\n\n所以二重零点就像两个正好重合的零点。',
        en: 'At h = 0.2 the double shore becomes a small lake with two shores: three in all. At h = −0.2 it disappears completely, and one is left.\n\nSo a double zero is like two zeros that have just come together.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'An welcher Stelle berührt f(x) = (x − 1)(x + 4)² die x-Achse, ohne sie zu schneiden?',
            zh: 'f(x) = (x − 1)(x + 4)² 在哪里碰到 x 轴但不穿过？',
            en: 'At which place does f(x) = (x − 1)(x + 4)² touch the x-axis without crossing it?'
          },
          options: [{ de: 'x = 1', zh: 'x = 1', en: 'x = 1' }, { de: 'x = 4', zh: 'x = 4', en: 'x = 4' }, { de: 'x = −4', zh: 'x = −4', en: 'x = −4' }],
          answer: 2,
          explain: {
            de: 'Der Faktor (x + 4) kommt doppelt vor und ist bei x = −4 null.',
            zh: '因式 (x + 4) 出现两次，在 x = −4 时为零。',
            en: 'The factor (x + 4) occurs twice and is zero at x = −4.'
          }
        },
        {
          q: { de: 'Welchen Grad hat f(x) = x³ · (x − 5)²?', zh: 'f(x) = x³ · (x − 5)² 的次数是多少？', en: 'What is the degree of f(x) = x³ · (x − 5)²?' },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }],
          answer: 0,
          explain: {
            de: 'Beim Ausmultiplizieren wird x³ · x² = x⁵ die höchste Potenz.',
            zh: '展开后最高次项是 x³ · x² = x⁵。',
            en: 'When you multiply out, x³ · x² = x⁵ is the highest power.'
          }
        },
        {
          q: {
            de: 'Was gilt für g(x) = (x − 3)⁴ in der Nähe von x = 3 (ohne die Stelle selbst)?',
            zh: '在 x = 3 附近（不包括该点），g(x) = (x − 3)⁴ 怎样？',
            en: 'What holds for g(x) = (x − 3)⁴ near x = 3 (without the place itself)?'
          },
          options: [
            { de: 'links negativ, rechts positiv', zh: '左边为负，右边为正', en: 'negative on the left, positive on the right' },
            { de: 'auf beiden Seiten positiv', zh: '两边都为正', en: 'positive on both sides' },
            { de: 'auf beiden Seiten negativ', zh: '两边都为负', en: 'negative on both sides' }
          ],
          answer: 1,
          explain: {
            de: 'Die Vielfachheit 4 ist gerade, also gibt es keinen Vorzeichenwechsel.',
            zh: '重数 4 是偶数，所以不变号。',
            en: 'The multiplicity 4 is even, so there is no change of sign.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { m: 2, h: 0, x: 2, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Aus der Produktform liest man die [[nullstelle|Nullstellen]] direkt ab.</li><li>Ungerade [[vielfachheit]] (1, 3, …): Der Graph schneidet die Achse, das Vorzeichen wechselt.</li><li>Gerade [[vielfachheit]] (2, 4, …): Er berührt sie nur.</li><li>Ein Graph vom Grad n hat höchstens n Nullstellen, mit Vielfachheit gezählt.</li></ul>',
        zh: '**小结**\n\n<ul><li>从乘积形式可以直接读出[[nullstelle]]。</li><li>[[vielfachheit]]为奇数（1、3……）：图像穿过坐标轴，符号改变。</li><li>[[vielfachheit]]为偶数（2、4……）：只碰一下。</li><li>n 次函数最多有 n 个零点（按重数计算）。</li></ul>',
        en: '**Summary**\n\n<ul><li>From the product form you read off the [[nullstelle|zeros]] directly.</li><li>Odd [[vielfachheit]] (1, 3, …): the graph crosses the axis, the sign changes.</li><li>Even [[vielfachheit]] (2, 4, …): it only touches the axis.</li><li>A graph of degree n has at most n zeros, counted with multiplicity.</li></ul>'
      }
    }
  ]
});
