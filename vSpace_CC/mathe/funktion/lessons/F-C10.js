/* F-C10 · Potenzfunktionen: Symmetrie durch Drehen / 幂函数：旋转看对称 / Power functions: symmetry by turning */
Lab.lesson({
  id: 'F-C10',
  requires: [{ src: 'sims/funk3d.js', module: true }],
  sim: () => Sims.funk3d({ mode: 'potenz' }),
  steps: [
    {
      type: 'explain',
      sim: { n: 2, achse: 'y', w: 0, alle: false, reset: true, locked: ['achse', 'w', 'alle'] },
      text: {
        de: 'Eine [[potenzfunktion]] hat die Form y = xⁿ. Der Exponent n steht oben, die Variable unten. Für n = 1 ist es eine Gerade, für n = 2 die Parabel.\n\nSchalte n von 1 bis 5 durch. Achte darauf, ob der linke Ast nach oben oder nach unten zeigt.',
        zh: '[[potenzfunktion]]的形式是 y = xⁿ。指数 n 在上面，变量在下面。n = 1 时是直线，n = 2 时是抛物线。\n\n把 n 从 1 依次换到 5。注意左边的一支是向上还是向下。',
        en: 'A [[potenzfunktion]] has the form y = xⁿ. The exponent n is above, the variable below. For n = 1 it is a straight line, for n = 2 the parabola.\n\nGo through n from 1 to 5. Watch whether the left branch points up or down.'
      }
    },
    {
      type: 'predict',
      sim: { n: 3, achse: 'y', w: 0, alle: false, hide: true, locked: ['n', 'achse', 'w', 'alle'] },
      text: {
        de: 'Der Draht y = x³ wird um die y-Achse gedreht, eine halbe Drehung (180°). Der graue Draht bleibt stehen. Decken sich danach beide?',
        zh: '把铁丝 y = x³ 绕 y 轴转半圈（180°），灰色铁丝不动。转完以后两者重合吗？',
        en: 'The wire y = x³ is turned about the y-axis by half a turn (180°). The grey wire stays. Do the two coincide afterwards?'
      },
      options: [
        { de: 'Ja, jeder Graph y = xⁿ ist achsensymmetrisch.', zh: '重合，每个 y = xⁿ 的图像都关于轴对称。', en: 'Yes, every graph y = xⁿ has an axis of symmetry.' },
        {
          de: 'Nein, der rechte Ast landet links oben, dort ist x³ aber negativ.',
          zh: '不重合，右边的一支转到左上方，而那里 x³ 是负的。',
          en: 'No, the right branch ends up at the upper left, but x³ is negative there.'
        },
        { de: 'Ja, aber nur in der Nähe von null.', zh: '只在零附近重合。', en: 'Yes, but only near zero.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { n: 3, achse: 'y', w: 0, alle: false, locked: ['alle'] },
      text: {
        de: 'Drehe y = x³ um 180° um die y-Achse, dann um 180° um den Ursprung. Mach dasselbe mit n = 2 oder n = 4.',
        zh: '把 y = x³ 绕 y 轴转 180°，再绕原点转 180°。对 n = 2 或 n = 4 也做同样的事。',
        en: 'Turn y = x³ by 180° about the y-axis, then by 180° about the origin. Do the same with n = 2 or n = 4.'
      },
      goal: s => s.seen.includes('w:3:y:180') && s.seen.includes('w:3:z:180') && ['2', '4'].some(n => s.seen.includes(`w:${n}:y:180`) && s.seen.includes(`w:${n}:z:180`)),
      done: {
        de: 'Gerade Exponenten (2, 4): Deckung bei Drehung um die y-Achse. Der Graph ist **achsensymmetrisch**: f(−x) = f(x).\n\nUngerade Exponenten (1, 3, 5): Deckung bei Drehung um den Ursprung. Der Graph ist **punktsymmetrisch**: f(−x) = −f(x).',
        zh: '偶数指数（2、4）：绕 y 轴转时重合。图像**关于轴对称**：f(−x) = f(x)。\n\n奇数指数（1、3、5）：绕原点转时重合。图像**关于点对称**：f(−x) = −f(x)。',
        en: 'Even exponents (2, 4): they coincide when turned about the y-axis. The graph has **axis symmetry**: f(−x) = f(x).\n\nOdd exponents (1, 3, 5): they coincide when turned about the origin. The graph has **point symmetry**: f(−x) = −f(x).'
      }
    },
    {
      type: 'predict',
      sim: { n: 1, achse: 'y', w: 0, alle: false, hide: true, locked: ['n', 'achse', 'w', 'alle'] },
      text: {
        de: 'Welcher Graph liegt an der Stelle x = 0,5 am höchsten: y = x, y = x² oder y = x⁵?',
        zh: '在 x = 0.5 处，哪个图像最高：y = x、y = x² 还是 y = x⁵？',
        en: 'Which graph is highest at x = 0.5: y = x, y = x² or y = x⁵?'
      },
      options: [
        { de: 'y = x⁵, der größte Exponent', zh: 'y = x⁵，指数最大', en: 'y = x⁵, the largest exponent' },
        { de: 'alle gleich hoch', zh: '一样高', en: 'all equally high' },
        { de: 'y = x', zh: 'y = x', en: 'y = x' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { n: 1, achse: 'y', w: 0, alle: false, locked: ['achse', 'w'] },
      text: {
        de: 'Zeige alle fünf Graphen und lies bei verschiedenen n die Werte f(0,5) und f(2) ab, auch bei n = 5.',
        zh: '显示全部五条图像，对不同的 n 读出 f(0.5) 和 f(2)，包括 n = 5。',
        en: 'Show all five graphs and read off f(0.5) and f(2) for different n, including n = 5.'
      },
      goal: s => s.seen.includes('alle') && s.seen.includes('n:5') && s.seen.includes('n:2'),
      done: {
        de: 'f(0,5) wird mit jedem n kleiner: 0,5; 0,25; … 0,03125. f(2) wird größer: 2, 4, … 32. Alle Graphen gehen durch (0 | 0) und (1 | 1).\n\nZwischen 0 und 1 macht Malnehmen mit x kleiner, über 1 größer.',
        zh: 'n 每增大一次，f(0.5) 就变小：0.5；0.25；……0.03125。f(2) 则变大：2、4……32。所有图像都经过 (0 | 0) 和 (1 | 1)。\n\nx 在 0 和 1 之间时，再乘 x 会变小；大于 1 时会变大。',
        en: 'f(0.5) gets smaller with every n: 0.5; 0.25; … 0.03125. f(2) gets larger: 2, 4, … 32. All graphs pass through (0 | 0) and (1 | 1).\n\nBetween 0 and 1 multiplying by x makes smaller, above 1 larger.'
      }
    },
    {
      type: 'explain',
      sim: { n: 3, achse: 'y', w: 0, alle: true, locked: ['achse', 'w'] },
      text: {
        de: 'Was passiert, wenn man x verdoppelt?\n\n<span class="formula">(2x)ⁿ = 2ⁿ · xⁿ</span>\n\nBei n = 1 verdoppelt sich y, bei n = 2 wird es 4-mal, bei n = 3 schon 8-mal so groß, und zwar egal, wo man anfängt. Daran erkennt man Potenzfunktionen.',
        zh: '如果把 x 加倍，会怎样？\n\n<span class="formula">(2x)ⁿ = 2ⁿ · xⁿ</span>\n\nn = 1 时 y 加倍，n = 2 时变成 4 倍，n = 3 时变成 8 倍，而且不管从哪里开始都一样。这就是幂函数的特征。',
        en: 'What happens if you double x?\n\n<span class="formula">(2x)ⁿ = 2ⁿ · xⁿ</span>\n\nFor n = 1 y doubles, for n = 2 it becomes 4 times, for n = 3 already 8 times as large, no matter where you start. This is how you recognise power functions.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Graph ist punktsymmetrisch zum Ursprung?', zh: '哪个图像关于原点对称？', en: 'Which graph has point symmetry about the origin?' },
          options: [{ de: 'y = x⁶', zh: 'y = x⁶', en: 'y = x⁶' }, { de: 'y = x⁷', zh: 'y = x⁷', en: 'y = x⁷' }, { de: 'y = x² + 1', zh: 'y = x² + 1', en: 'y = x² + 1' }],
          answer: 1,
          explain: { de: 'Der Exponent 7 ist ungerade: (−x)⁷ = −x⁷.', zh: '指数 7 是奇数：(−x)⁷ = −x⁷。', en: 'The exponent 7 is odd: (−x)⁷ = −x⁷.' }
        },
        {
          q: { de: 'Bei y = x³ wird x verdreifacht. Was passiert mit y?', zh: '对 y = x³，x 变成 3 倍。y 怎样变化？', en: 'For y = x³, x is tripled. What happens to y?' },
          options: [
            { de: 'y wird 27-mal so groß.', zh: 'y 变成 27 倍。', en: 'y becomes 27 times as large.' },
            { de: 'y wird 9-mal so groß.', zh: 'y 变成 9 倍。', en: 'y becomes 9 times as large.' },
            { de: 'y wird 3-mal so groß.', zh: 'y 变成 3 倍。', en: 'y becomes 3 times as large.' }
          ],
          answer: 0,
          explain: { de: '3³ = 27.', zh: '3³ = 27。', en: '3³ = 27.' }
        },
        {
          q: {
            de: 'Wie viele Lösungen hat die Gleichung x⁴ = 16 in den reellen Zahlen?',
            zh: '方程 x⁴ = 16 有几个实数解？',
            en: 'How many real solutions does the equation x⁴ = 16 have?'
          },
          options: [{ de: 'eine', zh: '一个', en: 'one' }, { de: 'vier', zh: '四个', en: 'four' }, { de: 'zwei', zh: '两个', en: 'two' }],
          answer: 2,
          explain: {
            de: '2 und −2. Bei geraden Exponenten liegt der Graph links genauso hoch wie rechts.',
            zh: '2 和 −2。指数为偶数时，图像左右一样高。',
            en: '2 and −2. For even exponents the graph is just as high on the left as on the right.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { n: 4, achse: 'y', w: 0, alle: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[potenzfunktion]]: y = xⁿ mit n = 1, 2, 3, …</li><li>n gerade: achsensymmetrisch zur y-Achse, nie negativ.</li><li>n ungerade: punktsymmetrisch zum Ursprung, von links unten nach rechts oben.</li><li>Alle gehen durch (0 | 0) und (1 | 1). Verdoppelt man x, wird y 2ⁿ-mal so groß.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[potenzfunktion]]：y = xⁿ，n = 1、2、3……</li><li>n 为偶数：关于 y 轴对称，永远不为负。</li><li>n 为奇数：关于原点对称，从左下到右上。</li><li>都经过 (0 | 0) 和 (1 | 1)。x 加倍，y 变成 2ⁿ 倍。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[potenzfunktion]]: y = xⁿ with n = 1, 2, 3, …</li><li>n even: symmetric about the y-axis, never negative.</li><li>n odd: point symmetry about the origin, from lower left to upper right.</li><li>All pass through (0 | 0) and (1 | 1). If x doubles, y becomes 2ⁿ times as large.</li></ul>'
      }
    }
  ]
});
