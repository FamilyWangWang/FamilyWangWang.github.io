/* F-D06 · Steckbriefaufgabe: die Rutsche / 待定系数法：设计滑梯 / Finding a function from its properties: the slide */
Lab.lesson({
  id: 'F-D06',
  requires: [{ src: 'sims/funk3d.js', module: true }],
  sim: () => Sims.funk3d({ mode: 'rutsche' }),
  steps: [
    {
      type: 'explain',
      sim: { L: 4, m0: 0, reset: true, locked: ['m0'] },
      text: {
        de: 'Diese Rutsche beginnt 3 m über dem Boden und endet auf 1 m Höhe. Damit niemand einen Stoß bekommt, soll sie oben und unten waagerecht auslaufen.\n\nGesucht ist eine [[ganzrational|ganzrationale Funktion]] dritten Grades, die das leistet. Verändere die Länge L und beobachte die Form.',
        zh: '这架滑梯从离地 3 m 处开始，在 1 m 高处结束。为了不让人受到冲击，上端和下端都要水平。\n\n要找的是满足这些要求的三次[[ganzrational]]。改变长度 L，观察形状。',
        en: 'This slide begins 3 m above the ground and ends at a height of 1 m. So that nobody gets a jolt, it should be horizontal at the top and at the bottom.\n\nWe are looking for a [[ganzrational|polynomial function]] of degree three that does this. Change the length L and watch the shape.'
      }
    },
    {
      type: 'predict',
      sim: { L: 4, m0: 0, hide: true, locked: ['L', 'm0'] },
      text: {
        de: 'Der Ansatz ist f(x) = ax³ + bx² + cx + d. Wie viele voneinander unabhängige Bedingungen braucht man, um a, b, c und d eindeutig zu bestimmen?',
        zh: '设 f(x) = ax³ + bx² + cx + d。要唯一确定 a、b、c 和 d，需要几个互相独立的条件？',
        en: 'We set f(x) = ax³ + bx² + cx + d. How many independent conditions do you need to determine a, b, c and d uniquely?'
      },
      options: [
        { de: '3, wie der Grad', zh: '3 个，和次数一样', en: '3, like the degree' },
        { de: '4', zh: '4', en: '4' },
        { de: '2, Anfang und Ende', zh: '2 个，起点和终点', en: '2, beginning and end' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { L: 4, m0: 0, locked: ['L', 'm0'] },
      text: {
        de: 'Vier unbekannte Zahlen, vier Gleichungen. Für L = 4:\n\n<table><tr><td>beginnt auf 3 m</td><td>f(0) = 3</td><td>d = 3</td></tr><tr><td>oben waagerecht</td><td>f′(0) = 0</td><td>c = 0</td></tr><tr><td>endet auf 1 m</td><td>f(4) = 1</td><td>64a + 16b + 3 = 1</td></tr><tr><td>unten waagerecht</td><td>f′(4) = 0</td><td>48a + 8b = 0</td></tr></table>\n\nAus der letzten Zeile folgt b = −6a. Eingesetzt: −32a = −2, also a = 1/16 = 0,0625 und b = −0,375.',
        zh: '四个未知数，四个方程。L = 4 时：\n\n<table><tr><td>从 3 m 开始</td><td>f(0) = 3</td><td>d = 3</td></tr><tr><td>上端水平</td><td>f′(0) = 0</td><td>c = 0</td></tr><tr><td>在 1 m 结束</td><td>f(4) = 1</td><td>64a + 16b + 3 = 1</td></tr><tr><td>下端水平</td><td>f′(4) = 0</td><td>48a + 8b = 0</td></tr></table>\n\n由最后一行得 b = −6a。代入：−32a = −2，所以 a = 1/16 = 0.0625，b = −0.375。',
        en: 'Four unknown numbers, four equations. For L = 4:\n\n<table><tr><td>begins at 3 m</td><td>f(0) = 3</td><td>d = 3</td></tr><tr><td>horizontal at the top</td><td>f′(0) = 0</td><td>c = 0</td></tr><tr><td>ends at 1 m</td><td>f(4) = 1</td><td>64a + 16b + 3 = 1</td></tr><tr><td>horizontal at the bottom</td><td>f′(4) = 0</td><td>48a + 8b = 0</td></tr></table>\n\nThe last row gives b = −6a. Put in: −32a = −2, so a = 1/16 = 0.0625 and b = −0.375.'
      }
    },
    {
      type: 'predict',
      sim: { L: 4, m0: 0, hide: true, locked: ['L', 'm0'] },
      text: {
        de: 'Diese Rutsche ist oben und unten waagerecht. Wo ist sie am steilsten?',
        zh: '这架滑梯上端和下端都是水平的。哪里最陡？',
        en: 'This slide is horizontal at the top and at the bottom. Where is it steepest?'
      },
      options: [
        { de: 'kurz nach dem Start', zh: '刚出发之后', en: 'just after the start' },
        { de: 'kurz vor dem Ende', zh: '快到终点之前', en: 'just before the end' },
        { de: 'genau in der Mitte', zh: '正中间', en: 'exactly in the middle' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { L: 4, m0: 0, locked: ['m0'] },
      text: {
        de: 'Die Steigung soll an keiner Stelle steiler als −0,6 sein. Finde die kürzeste einstellbare Rutsche, die das erfüllt.',
        zh: '任何地方的斜率都不能比 −0.6 更陡。找出满足要求的最短的滑梯（在滑块可选的长度中）。',
        en: 'The slope must not be steeper than −0.6 at any place. Find the shortest slide you can set that meets this.'
      },
      goal: s => s.L === 5 && s.m0 === 0,
      done: {
        de: 'L = 5 m: Die steilste Steigung ist genau −0,6, das sind 31°. Allgemein ist sie −3/L. Sie liegt im [[wendepunkt]], und der ist in der Mitte bei x = L/2.',
        zh: 'L = 5 m：最陡处的斜率正好是 −0.6，即 31°。一般地，它等于 −3/L，位于[[wendepunkt]]，也就是中点 x = L/2。',
        en: 'L = 5 m: the steepest slope is exactly −0.6, that is 31°. In general it is −3/L. It lies at the [[wendepunkt]], which is in the middle at x = L/2.'
      }
    },
    {
      type: 'task',
      sim: { L: 4, m0: 0, locked: ['L'] },
      text: {
        de: 'Bei L = 4 darf die Rutsche oben jetzt auch schräg beginnen. Probiere die Steigungen 0, −0,5 und −1 aus. Lass die Einstellung stehen, bei der die steilste Stelle am flachsten ist.',
        zh: 'L = 4 时，滑梯上端现在也可以倾斜。试试斜率 0、−0.5 和 −1，最后停在“最陡处最平缓”的那个设置上。',
        en: 'At L = 4 the slide may now begin at a slant at the top. Try the slopes 0, −0.5 and −1. Leave the setting at which the steepest place is least steep.'
      },
      goal: s => s.L === 4 && s.m0 === -0.5 && s.seen.includes('r:4:0') && s.seen.includes('r:4:-1'),
      done: {
        de: 'Bei f′(0) = −0,5 ist die steilste Stelle nur −0,67 statt −0,75. Bei −1 ist die Rutsche gleich oben am steilsten.\n\nDer Preis: Oben gibt es einen Knick, weil die Plattform die Steigung 0 hat.',
        zh: 'f′(0) = −0.5 时，最陡处只有 −0.67，而不是 −0.75。取 −1 时，最陡处就在最上端。\n\n代价是：上端有一个折角，因为平台的斜率是 0。',
        en: 'At f′(0) = −0.5 the steepest place is only −0.67 instead of −0.75. At −1 the slide is steepest right at the top.\n\nThe price: there is a kink at the top, because the platform has slope 0.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: '„Der Graph von f hat den Hochpunkt (2 | 5).“ Welche Gleichungen folgen daraus?',
            zh: '“f 的图像有极大值点 (2 | 5)。”由此得到哪些方程？',
            en: '"The graph of f has the maximum point (2 | 5)." Which equations follow?'
          },
          options: [
            { de: 'f(2) = 5 und f′(2) = 0', zh: 'f(2) = 5 和 f′(2) = 0', en: 'f(2) = 5 and f′(2) = 0' },
            { de: 'f(5) = 2 und f′(2) = 0', zh: 'f(5) = 2 和 f′(2) = 0', en: 'f(5) = 2 and f′(2) = 0' },
            { de: 'f(2) = 5 und f″(2) = 0', zh: 'f(2) = 5 和 f″(2) = 0', en: 'f(2) = 5 and f″(2) = 0' }
          ],
          answer: 0,
          explain: {
            de: 'Der Punkt liegt auf dem Graphen, und die Tangente ist dort waagerecht.',
            zh: '这个点在图像上，而且那里的切线是水平的。',
            en: 'The point lies on the graph, and the tangent is horizontal there.'
          }
        },
        {
          q: {
            de: 'Eine Funktion vierten Grades ist achsensymmetrisch zur y-Achse. Welcher Ansatz passt?',
            zh: '一个四次函数关于 y 轴对称。怎样设最合适？',
            en: 'A function of degree four is symmetric about the y-axis. Which form fits?'
          },
          options: [
            { de: 'ax⁴ + bx³ + cx² + dx + e', zh: 'ax⁴ + bx³ + cx² + dx + e', en: 'ax⁴ + bx³ + cx² + dx + e' },
            { de: 'ax⁴ + bx² + c', zh: 'ax⁴ + bx² + c', en: 'ax⁴ + bx² + c' },
            { de: 'ax⁴ + bx³', zh: 'ax⁴ + bx³', en: 'ax⁴ + bx³' }
          ],
          answer: 1,
          explain: {
            de: 'Es kommen nur gerade Exponenten vor. So bleiben drei statt fünf Unbekannte.',
            zh: '只出现偶数指数。这样只剩三个未知数，而不是五个。',
            en: 'Only even exponents occur. That leaves three unknowns instead of five.'
          }
        },
        {
          q: {
            de: 'Bei x = 1 hat der Graph eine Wendestelle mit der Steigung 3. Was gilt?',
            zh: '图像在 x = 1 处有拐点，斜率为 3。应满足什么？',
            en: 'At x = 1 the graph has a point of inflection with slope 3. What holds?'
          },
          options: [
            { de: 'f(1) = 3 und f′(1) = 0', zh: 'f(1) = 3 和 f′(1) = 0', en: 'f(1) = 3 and f′(1) = 0' },
            { de: 'f′(1) = 0 und f″(1) = 3', zh: 'f′(1) = 0 和 f″(1) = 3', en: 'f′(1) = 0 and f″(1) = 3' },
            { de: 'f′(1) = 3 und f″(1) = 0', zh: 'f′(1) = 3 和 f″(1) = 0', en: 'f′(1) = 3 and f″(1) = 0' }
          ],
          answer: 2,
          explain: { de: 'Steigung gehört zu f′, Wendestelle zu f″ = 0.', zh: '斜率对应 f′，拐点对应 f″ = 0。', en: 'Slope belongs to f′, inflection to f″ = 0.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { L: 5, m0: 0, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine Funktion n-ten Grades hat n + 1 Koeffizienten. Man braucht n + 1 unabhängige Bedingungen.</li><li>Punkt: f(x₀) = y₀. Steigung m: f′(x₀) = m. Hoch- oder Tiefpunkt: f′(x₀) = 0. [[wendepunkt]]: f″(x₀) = 0.</li><li>Aus den Bedingungen wird ein lineares Gleichungssystem.</li><li>Am Ende prüfen: Hat der Graph wirklich alle verlangten Eigenschaften?</li></ul>',
        zh: '**小结**\n\n<ul><li>n 次函数有 n + 1 个系数，需要 n + 1 个独立的条件。</li><li>点：f(x₀) = y₀。斜率 m：f′(x₀) = m。极大或极小值点：f′(x₀) = 0。[[wendepunkt]]：f″(x₀) = 0。</li><li>这些条件变成一个线性方程组。</li><li>最后检验：图像真的具有所有要求的性质吗？</li></ul>',
        en: '**Summary**\n\n<ul><li>A function of degree n has n + 1 coefficients. You need n + 1 independent conditions.</li><li>Point: f(x₀) = y₀. Slope m: f′(x₀) = m. Maximum or minimum: f′(x₀) = 0. [[wendepunkt]]: f″(x₀) = 0.</li><li>The conditions become a system of linear equations.</li><li>Check at the end: does the graph really have all the required properties?</li></ul>'
      }
    }
  ]
});
