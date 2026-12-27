/* A-D25 · Achterbahn: Steigung, Krümmung und Wendepunkt / 过山车：斜率、弯曲与拐点 / Roller coaster: slope, curvature and inflection point */
Lab.lesson({
  id: 'A-D25',
  requires: [{ src: 'sims/regel3d.js', module: true }],
  sim: () => Sims.regel3d({ mode: 'bahn' }),
  steps: [
    {
      type: 'explain',
      sim: { x: 0, kurve: 0, kr: false, reset: true, locked: ['kurve', 'kr'] },
      text: {
        de: 'Die Achterbahn folgt dem Graphen von\n\n<span class="formula">f(x) = x³/16 − 3x²/4 + 9x/4 + 1</span>\n\nEine Einheit sind hier 10 m. Der Wagen fährt von links nach rechts: hinauf zum Hochpunkt H(2 | 3), hinunter zum Tiefpunkt T(6 | 1) und wieder hinauf.\n\nDer grüne Stab ist die [[tangente]]. Ihre [[steigung]] ist die [[ableitung]] f′(x). Fahre die Strecke einmal ab.',
        zh: '过山车的轨道是下面这个函数的图像：\n\n<span class="formula">f(x) = x³/16 − 3x²/4 + 9x/4 + 1</span>\n\n这里一个单位代表 10 m。小车从左向右行驶：先爬到最高点 H(2 | 3)，再下到最低点 T(6 | 1)，然后又上升。\n\n绿色的杆是[[tangente]]，它的[[steigung]]就是[[ableitung]] f′(x)。先把整条轨道走一遍。',
        en: 'The roller coaster follows the graph of\n\n<span class="formula">f(x) = x³/16 − 3x²/4 + 9x/4 + 1</span>\n\nOne unit stands for 10 m. The car runs from left to right: up to the high point H(2 | 3), down to the low point T(6 | 1) and up again.\n\nThe green rod is the [[tangente]]. Its [[steigung]] is the [[ableitung]] f′(x). Ride along the track once.'
      }
    },
    {
      type: 'predict',
      sim: { x: 2, kurve: 0, kr: false, hide: true, locked: ['x', 'kurve', 'kr'] },
      text: {
        de: 'Zwischen H (x = 2) und T (x = 6) geht es bergab. An welcher dieser Stellen ist das Gefälle am größten?',
        zh: '从 H（x = 2）到 T（x = 6）是下坡。在下面哪个位置下坡最陡？',
        en: 'Between H (x = 2) and T (x = 6) the track goes downhill. At which of these places is the descent steepest?'
      },
      options: [
        { de: 'gleich hinter dem Gipfel, bei x = 2,5', zh: '刚过最高点，x = 2.5 处', en: 'just after the top, at x = 2.5' },
        { de: 'kurz vor dem Tal, bei x = 5,5', zh: '快到谷底时，x = 5.5 处', en: 'just before the valley, at x = 5.5' },
        { de: 'in der Mitte, bei x = 4', zh: '正中间，x = 4 处', en: 'in the middle, at x = 4' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { x: 2, kurve: 1, kr: false, locked: ['kurve', 'kr'] },
      text: {
        de: 'Der grüne Graph zeigt jetzt f′. Fahre von x = 2 bis x = 6 (mindestens 5 Stellen, auch x = 4) und suche den kleinsten Wert von f′.',
        zh: '绿色图像现在表示 f′。从 x = 2 走到 x = 6（至少 5 个位置，包括 x = 4），找出 f′ 的最小值。',
        en: 'The green graph now shows f′. Ride from x = 2 to x = 6 (at least 5 places, including x = 4) and find the smallest value of f′.'
      },
      goal: s => s.seen.includes('x:4:1') && s.seen.filter(k => /^x:(2|2\.5|3|3\.5|4|4\.5|5|5\.5|6):1$/.test(k)).length >= 5,
      done: {
        de: 'Bei x = 4 ist f′ = −0,75, kleiner als überall sonst. In H und T ist f′ = 0. Von H bis x = 4 wird die Fahrt immer steiler, danach wieder flacher.\n\nf′ hat bei x = 4 selbst einen Tiefpunkt. Diese Stelle auf der Bahn heißt [[wendepunkt]]: W(4 | 2).',
        zh: '在 x = 4 处 f′ = −0.75，比其他地方都小。在 H 和 T 处 f′ = 0。从 H 到 x = 4 越来越陡，之后又越来越平缓。\n\nf′ 本身在 x = 4 处有一个最低点。轨道上的这个位置叫[[wendepunkt]]：W(4 | 2)。',
        en: 'At x = 4, f′ = −0.75, smaller than anywhere else. At H and T, f′ = 0. From H to x = 4 the ride gets steeper and steeper, after that it flattens out again.\n\nf′ itself has a low point at x = 4. This place on the track is called the [[wendepunkt]]: W(4 | 2).'
      }
    },
    {
      type: 'explain',
      sim: { x: 4, kurve: 1, kr: true, locked: ['kurve', 'kr'] },
      text: {
        de: 'Stell dir den Graphen als Straße auf einer Karte vor, die du von links nach rechts fährst. Im roten Stück lenkst du nach **rechts**, im blauen nach **links**. Bei W steht das Lenkrad für einen Moment gerade.\n\nRechtskurve heißt: Die Steigung f′ nimmt ab. Linkskurve heißt: f′ nimmt zu. Wie sich f′ ändert, sagt die Ableitung von f′: die **zweite Ableitung f″**.',
        zh: '把图像想象成地图上的一条路，你从左向右开。在红色段，你向**右**打方向盘；在蓝色段，向**左**打。在 W 处，方向盘有一瞬间是正的。\n\n右弯表示斜率 f′ 在减小，左弯表示 f′ 在增大。f′ 怎样变化，要看 f′ 的导数：**二阶导数 f″**。',
        en: 'Think of the graph as a road on a map that you drive from left to right. In the red part you steer to the **right**, in the blue part to the **left**. At W the steering wheel is straight for a moment.\n\nRight bend means: the slope f′ decreases. Left bend means: f′ increases. How f′ changes is told by the derivative of f′: the **second derivative f″**.'
      }
    },
    {
      type: 'predict',
      sim: { x: 2, kurve: 0, kr: false, hide: true, locked: ['x', 'kurve', 'kr'] },
      text: {
        de: 'Der Wagen steht auf dem Hochpunkt H bei x = 2. Welches Vorzeichen hat f″(2)?',
        zh: '小车停在最高点 H，x = 2。f″(2) 的符号是什么？',
        en: 'The car stands on the high point H at x = 2. What is the sign of f″(2)?'
      },
      options: [
        { de: 'negativ, denn dort nimmt die Steigung gerade ab', zh: '负的，因为那里斜率正在减小', en: 'negative, because the slope is decreasing there' },
        { de: 'null, denn dort ist auch f′ = 0', zh: '零，因为那里 f′ 也等于 0', en: 'zero, because f′ = 0 there too' },
        { de: 'positiv, denn dort liegt die Bahn am höchsten', zh: '正的，因为轨道在那里最高', en: 'positive, because the track is highest there' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { x: 0, kurve: 2, kr: true, locked: ['kurve', 'kr'] },
      text: {
        de: 'Lies f″ am Hochpunkt (x = 2), am Wendepunkt (x = 4) und am Tiefpunkt (x = 6) ab.',
        zh: '读出 f″ 在最高点（x = 2）、拐点（x = 4）和最低点（x = 6）处的值。',
        en: 'Read off f″ at the high point (x = 2), at the inflection point (x = 4) and at the low point (x = 6).'
      },
      goal: s => [2, 4, 6].every(x => s.seen.includes('x:' + x + ':2')),
      done: {
        de: 'f″(2) = −0,75: Rechtskurve, also ein Hochpunkt. f″(6) = 0,75: Linkskurve, also ein Tiefpunkt. f″(4) = 0, und f″ wechselt dort das Vorzeichen: Wendepunkt.\n\nSo prüfst du ohne Bild, was an einer Stelle mit f′ = 0 los ist.',
        zh: 'f″(2) = −0.75：右弯，所以是极大值点。f″(6) = 0.75：左弯，所以是极小值点。f″(4) = 0，而且 f″ 在那里变号：拐点。\n\n这样不用看图，也能判断 f′ = 0 的位置是什么点。',
        en: 'f″(2) = −0.75: right bend, so a high point. f″(6) = 0.75: left bend, so a low point. f″(4) = 0, and f″ changes sign there: inflection point.\n\nThis is how you can tell without a picture what happens where f′ = 0.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Für eine Funktion gilt f′(3) = 0 und f″(3) = 5. Was hat der Graph bei x = 3?',
            zh: '某函数满足 f′(3) = 0，f″(3) = 5。图像在 x = 3 处有什么？',
            en: 'A function has f′(3) = 0 and f″(3) = 5. What does its graph have at x = 3?'
          },
          options: [
            { de: 'einen Hochpunkt', zh: '极大值点', en: 'a high point' },
            { de: 'einen Tiefpunkt', zh: '极小值点', en: 'a low point' },
            { de: 'einen Wendepunkt', zh: '拐点', en: 'an inflection point' }
          ],
          answer: 1,
          explain: {
            de: 'Waagerechte Tangente und Linkskurve (f″ > 0): Der Graph liegt dort in einer Mulde.',
            zh: '切线水平，而且是左弯（f″ > 0）：图像在那里是一个谷。',
            en: 'Horizontal tangent and left bend (f″ > 0): the graph lies in a hollow there.'
          }
        },
        {
          q: {
            de: 'Auf einem Intervall ist f′ > 0 und f″ < 0. Wie verläuft der Graph dort?',
            zh: '在某区间上 f′ > 0，f″ < 0。图像在那里怎样变化？',
            en: 'On an interval f′ > 0 and f″ < 0. How does the graph run there?'
          },
          options: [
            { de: 'Er steigt und wird dabei immer steiler.', zh: '上升，并且越来越陡。', en: 'It rises and gets steeper and steeper.' },
            { de: 'Er fällt und wird dabei flacher.', zh: '下降，并且越来越平缓。', en: 'It falls and gets flatter.' },
            { de: 'Er steigt und wird dabei immer flacher.', zh: '上升，并且越来越平缓。', en: 'It rises and gets flatter and flatter.' }
          ],
          answer: 2,
          explain: {
            de: 'f′ > 0 heißt steigen, f″ < 0 heißt: Die Steigung nimmt ab. So ist es auf der Bahn vor dem Hochpunkt.',
            zh: 'f′ > 0 表示上升，f″ < 0 表示斜率在减小。轨道到达最高点之前就是这样。',
            en: 'f′ > 0 means rising, f″ < 0 means the slope decreases. That is how the track runs before the high point.'
          }
        },
        {
          q: { de: 'f(x) = x³ − 6x². An welcher Stelle liegt der Wendepunkt?', zh: 'f(x) = x³ − 6x²。拐点在哪个位置？', en: 'f(x) = x³ − 6x². Where is the inflection point?' },
          options: [{ de: 'x = 0', zh: 'x = 0', en: 'x = 0' }, { de: 'x = 2', zh: 'x = 2', en: 'x = 2' }, { de: 'x = 4', zh: 'x = 4', en: 'x = 4' }],
          answer: 1,
          explain: {
            de: 'f′(x) = 3x² − 12x, f″(x) = 6x − 12. f″(x) = 0 gibt x = 2, und f″ wechselt dort von minus nach plus.',
            zh: 'f′(x) = 3x² − 12x，f″(x) = 6x − 12。由 f″(x) = 0 得 x = 2，f″ 在那里由负变正。',
            en: 'f′(x) = 3x² − 12x, f″(x) = 6x − 12. f″(x) = 0 gives x = 2, and f″ changes there from minus to plus.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { x: 4, kurve: 2, kr: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>f′ gibt die Steigung an, f″ sagt, wie sich die Steigung ändert.</li><li>f″ < 0: Rechtskurve. f″ > 0: Linkskurve.</li><li>f′ = 0 und f″ < 0: Hochpunkt. f′ = 0 und f″ > 0: Tiefpunkt.</li><li>f″ = 0 mit Vorzeichenwechsel: [[wendepunkt]]. Dort ist die Steigung am größten oder am kleinsten.</li></ul>',
        zh: '**小结**\n\n<ul><li>f′ 表示斜率，f″ 表示斜率怎样变化。</li><li>f″ < 0：右弯。f″ > 0：左弯。</li><li>f′ = 0 且 f″ < 0：极大值点。f′ = 0 且 f″ > 0：极小值点。</li><li>f″ = 0 并且变号：[[wendepunkt]]。那里斜率最大或最小。</li></ul>',
        en: '**Summary**\n\n<ul><li>f′ gives the slope, f″ tells how the slope changes.</li><li>f″ < 0: right bend. f″ > 0: left bend.</li><li>f′ = 0 and f″ < 0: high point. f′ = 0 and f″ > 0: low point.</li><li>f″ = 0 with a change of sign: [[wendepunkt]]. There the slope is largest or smallest.</li></ul>'
      }
    }
  ]
});
