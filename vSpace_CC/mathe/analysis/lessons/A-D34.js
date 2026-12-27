/* A-D34 · Die Fläche zwischen zwei Kurven / 两条曲线之间的面积 / The area between two curves */
Lab.lesson({
  id: 'A-D34',
  requires: [{ src: 'sims/integral3d.js', module: true }],
  sim: () => Sims.integral3d({ mode: 'zwei' }),
  steps: [
    {
      type: 'explain',
      sim: { b: 0, v: 0, reset: true, locked: ['v'] },
      text: {
        de: 'Zwei Graphen: die Parabel f(x) = 4x − x² (gold) und die Gerade g(x) = x (blau). Sie schneiden sich bei x = 0 und bei x = 3, denn 4x − x² = x bedeutet x · (3 − x) = 0.\n\nDie Platte füllt den Raum zwischen beiden Graphen von x = 0 bis zur rechten Grenze b. Vergrößere b bis 3.',
        zh: '两个图像：抛物线 f(x) = 4x − x²（金色）和直线 g(x) = x（蓝色）。它们在 x = 0 和 x = 3 相交，因为 4x − x² = x 就是 x · (3 − x) = 0。\n\n这块板填满两条图像之间从 x = 0 到右端点 b 的空间。把 b 增大到 3。',
        en: 'Two graphs: the parabola f(x) = 4x − x² (gold) and the straight line g(x) = x (blue). They intersect at x = 0 and at x = 3, because 4x − x² = x means x · (3 − x) = 0.\n\nThe plate fills the space between the two graphs from x = 0 to the right boundary b. Increase b to 3.'
      }
    },
    {
      type: 'predict',
      sim: { b: 3, v: 0, hide: true, locked: ['b', 'v'] },
      text: {
        de: 'Die Fläche unter der Parabel von 0 bis 3 ist 9, die Fläche unter der Geraden ist 4,5. Wie groß ist die Fläche zwischen den Graphen?',
        zh: '0 到 3 之间，抛物线下的面积是 9，直线下的面积是 4.5。两条图像之间的面积是多少？',
        en: 'From 0 to 3 the area under the parabola is 9, the area under the straight line is 4.5. How large is the area between the graphs?'
      },
      options: [
        { de: '9 + 4,5 = 13,5', zh: '9 + 4.5 = 13.5', en: '9 + 4.5 = 13.5' },
        { de: '9 − 4,5 = 4,5', zh: '9 − 4.5 = 4.5', en: '9 − 4.5 = 4.5' },
        { de: '9 · 4,5 = 40,5', zh: '9 · 4.5 = 40.5', en: '9 · 4.5 = 40.5' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { b: 3, v: 0, locked: ['v'] },
      text: {
        de: 'Man schneidet aus der großen Fläche die kleine heraus. Oder man legt gleich schmale Streifen zwischen die Graphen. Jeder ist f(x) − g(x) hoch:\n\n<span class="formula">A = ∫ (f(x) − g(x)) dx</span>\n\nHier ist f(x) − g(x) = 3x − x². Eine [[stammfunktion]] ist 3x²/2 − x³/3. Von 0 bis 3: 13,5 − 9 = **4,5**.',
        zh: '从大的面积里剪去小的。或者直接在两条图像之间放窄条，每条的高是 f(x) − g(x)：\n\n<span class="formula">A = ∫ (f(x) − g(x)) dx</span>\n\n这里 f(x) − g(x) = 3x − x²，[[stammfunktion]]是 3x²/2 − x³/3。从 0 到 3：13.5 − 9 = **4.5**。',
        en: 'You cut the small area out of the large one. Or you put narrow strips straight between the graphs. Each one is f(x) − g(x) high:\n\n<span class="formula">A = ∫ (f(x) − g(x)) dx</span>\n\nHere f(x) − g(x) = 3x − x². An [[stammfunktion]] is 3x²/2 − x³/3. From 0 to 3: 13.5 − 9 = **4.5**.'
      }
    },
    {
      type: 'predict',
      sim: { b: 3, v: 0, hide: true, locked: ['b', 'v'] },
      text: {
        de: 'Beide Graphen werden gemeinsam um 3 nach unten geschoben. Ein Teil der Fläche liegt dann unter der x-Achse. Wie groß ist die Fläche zwischen den Graphen von 0 bis 3 jetzt?',
        zh: '两个图像一起向下平移 3。这时一部分面积在 x 轴下面。0 到 3 之间两图像围成的面积现在是多少？',
        en: 'Both graphs are shifted down by 3 together. Part of the area then lies below the x-axis. How large is the area between the graphs from 0 to 3 now?'
      },
      options: [
        { de: 'immer noch 4,5', zh: '仍是 4.5', en: 'still 4.5' },
        { de: 'kleiner als 4,5, weil ein Teil negativ zählt', zh: '小于 4.5，因为有一部分算负的', en: 'less than 4.5, because one part counts as negative' },
        { de: 'größer als 4,5', zh: '大于 4.5', en: 'greater than 4.5' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { b: 3, v: 0, locked: ['b'] },
      text: {
        de: 'Verschiebe beide Graphen nach −3 und nach +2. Beobachte die Fläche.',
        zh: '把两个图像一起平移到 −3，再到 +2。观察面积。',
        en: 'Shift both graphs to −3 and to +2. Watch the area.'
      },
      goal: s => s.seen.includes('b:3:-3') && s.seen.includes('b:3:2'),
      done: {
        de: 'Immer 4,5. In f − g hebt sich die Verschiebung auf: (f(x) + v) − (g(x) + v) = f(x) − g(x).\n\nDie x-Achse spielt für die Fläche zwischen zwei Graphen also keine Rolle.',
        zh: '始终是 4.5。在 f − g 中平移量抵消了：(f(x) + v) − (g(x) + v) = f(x) − g(x)。\n\n所以求两条图像之间的面积时，x 轴在哪里无关紧要。',
        en: 'Always 4.5. In f − g the shift cancels: (f(x) + v) − (g(x) + v) = f(x) − g(x).\n\nSo the x-axis plays no part in the area between two graphs.'
      }
    },
    {
      type: 'task',
      sim: { b: 3, v: 0, locked: ['v'] },
      text: {
        de: 'Schiebe die rechte Grenze weiter bis b = 4. Vergleiche „Integral von f − g“ und „Fläche“.',
        zh: '把右端点继续移到 b = 4。比较“f − g 的积分”和“面积”。',
        en: 'Move the right boundary on to b = 4. Compare "integral of f − g" and "area".'
      },
      goal: s => s.seen.includes('b:4:0'),
      done: {
        de: 'Hinter dem Schnittpunkt liegt die Gerade oben. Dort ist f − g negativ, das rote Stück zählt im Integral mit −1,83. Deshalb sinkt das Integral auf 2,67.\n\nDie Fläche wächst aber: 4,5 + 1,83 = **6,33**. Man rechnet von Schnittpunkt zu Schnittpunkt und addiert die Beträge.',
        zh: '过了交点，直线在上面。那里 f − g 为负，红色部分在积分中按 −1.83 计算，所以积分降到 2.67。\n\n但面积在增大：4.5 + 1.83 = **6.33**。要从交点到交点分段计算，再把绝对值加起来。',
        en: 'Beyond the intersection the straight line is on top. There f − g is negative, and the red piece counts as −1.83 in the integral. So the integral falls to 2.67.\n\nBut the area grows: 4.5 + 1.83 = **6.33**. You calculate from intersection to intersection and add the absolute values.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wo beginnt man, wenn man die Fläche zwischen zwei Graphen berechnen will und keine Grenzen gegeben sind?',
            zh: '要求两条图像围成的面积，题目没有给上下限，应该先做什么？',
            en: 'Where do you begin if you want the area enclosed by two graphs and no limits are given?'
          },
          options: [
            { de: 'Man berechnet die Nullstellen von f.', zh: '求 f 的零点。', en: 'You work out the zeros of f.' },
            { de: 'Man setzt f(x) = g(x) und berechnet die Schnittstellen.', zh: '令 f(x) = g(x)，求交点。', en: 'You set f(x) = g(x) and work out the intersections.' },
            { de: 'Man leitet f − g ab.', zh: '对 f − g 求导。', en: 'You differentiate f − g.' }
          ],
          answer: 1,
          explain: { de: 'Die Schnittstellen begrenzen die eingeschlossene Fläche.', zh: '交点就是围成的面积的边界。', en: 'The intersections bound the enclosed area.' }
        },
        {
          q: {
            de: 'f(x) = x und g(x) = x². Wie groß ist die Fläche zwischen den Graphen von x = 0 bis x = 1?',
            zh: 'f(x) = x，g(x) = x²。x = 0 到 x = 1 之间两图像围成的面积是多少？',
            en: 'f(x) = x and g(x) = x². How large is the area between the graphs from x = 0 to x = 1?'
          },
          options: [{ de: '1/6', zh: '1/6', en: '1/6' }, { de: '5/6', zh: '5/6', en: '5/6' }, { de: '1/2', zh: '1/2', en: '1/2' }],
          answer: 0,
          explain: { de: '∫ (x − x²) dx = 1/2 − 1/3 = 1/6.', zh: '∫ (x − x²) dx = 1/2 − 1/3 = 1/6。', en: '∫ (x − x²) dx = 1/2 − 1/3 = 1/6.' }
        },
        {
          q: {
            de: 'Das Integral von f − g von 0 bis 5 ist genau 0. Die Graphen sind verschieden. Was folgt?',
            zh: 'f − g 从 0 到 5 的积分恰好是 0，两个图像不同。能推出什么？',
            en: 'The integral of f − g from 0 to 5 is exactly 0. The graphs are different. What follows?'
          },
          options: [
            { de: 'Zwischen den Graphen liegt keine Fläche.', zh: '两图像之间没有面积。', en: 'There is no area between the graphs.' },
            { de: 'Die Graphen schneiden sich nicht.', zh: '两图像不相交。', en: 'The graphs do not intersect.' },
            {
              de: 'Die Stücke mit f oben und mit g oben sind gleich groß.',
              zh: 'f 在上的部分与 g 在上的部分面积相等。',
              en: 'The pieces with f on top and with g on top are equally large.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Positive und negative Teile heben sich auf. Für die Fläche muss man sie einzeln berechnen und die Beträge addieren.',
            zh: '正的部分和负的部分抵消了。求面积时要分别计算，再把绝对值相加。',
            en: 'Positive and negative parts cancel. For the area you must calculate them separately and add the absolute values.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { b: 4, v: 0, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Fläche zwischen zwei Graphen: Integral von „oben minus unten“.</li><li>Zuerst die Schnittstellen bestimmen: f(x) = g(x).</li><li>Wechselt oben und unten, rechnet man abschnittsweise und addiert die Beträge.</li><li>Die Lage zur x-Achse ist egal.</li></ul>',
        zh: '**小结**\n\n<ul><li>两图像之间的面积：对“上减下”积分。</li><li>先求交点：f(x) = g(x)。</li><li>如果上下交换，就分段计算，再把绝对值相加。</li><li>与 x 轴的相对位置无关。</li></ul>',
        en: '**Summary**\n\n<ul><li>Area between two graphs: integral of "upper minus lower".</li><li>First find the intersections: f(x) = g(x).</li><li>If upper and lower swap, calculate piece by piece and add the absolute values.</li><li>The position relative to the x-axis does not matter.</li></ul>'
      }
    }
  ]
});
