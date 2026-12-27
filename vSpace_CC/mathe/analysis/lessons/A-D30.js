/* A-D30 · Die e-Funktion und ihre Rampe / e 指数函数和它的坡道 / The exponential function and its ramp */
Lab.lesson({
  id: 'A-D30',
  requires: [{ src: 'sims/regel3d.js', module: true }],
  sim: () => Sims.regel3d({ mode: 'efkt' }),
  steps: [
    {
      type: 'explain',
      sim: { b: 2, x: 0, reset: true, locked: ['b'] },
      text: {
        de: 'Du siehst den Graphen einer [[exponentialfunktion]] f(x) = bˣ, hier mit b = 2. An der Stelle x berührt ihn eine Rampe: die [[tangente]]. Sie beginnt auf der Achse und endet auf dem Graphen.\n\nZwei Zahlen sind jetzt wichtig: die Höhe f(x) und die Steigung f′(x). Verschiebe x und vergleiche beide.',
        zh: '你看到的是[[exponentialfunktion]] f(x) = bˣ 的图像，这里 b = 2。在位置 x 处有一条坡道贴着它，那就是[[tangente]]。坡道从横轴开始，到图像上结束。\n\n现在有两个数很重要：高度 f(x) 和斜率 f′(x)。移动 x，比较这两个数。',
        en: 'You see the graph of an [[exponentialfunktion]] f(x) = bˣ, here with b = 2. At the place x a ramp touches it: the [[tangente]]. It starts on the axis and ends on the graph.\n\nTwo numbers matter now: the height f(x) and the slope f′(x). Move x and compare them.'
      }
    },
    {
      type: 'predict',
      sim: { b: 2, x: 0, hide: true, locked: ['b', 'x'] },
      text: {
        de: 'Bei x = 0 hat f(x) = 2ˣ die Höhe 1 und die Steigung 0,69. Geh nach x = 1, dort ist die Höhe 2. Wie groß ist dort die Steigung?',
        zh: '在 x = 0 处，f(x) = 2ˣ 的高度是 1，斜率是 0.69。走到 x = 1，那里高度是 2。那里的斜率是多少？',
        en: 'At x = 0, f(x) = 2ˣ has the height 1 and the slope 0.69. Go to x = 1, where the height is 2. What is the slope there?'
      },
      options: [
        { de: 'auch 0,69', zh: '也是 0.69', en: 'also 0.69' },
        { de: '1,69, also 1 mehr', zh: '1.69，即多 1', en: '1.69, so 1 more' },
        { de: '1,39, also doppelt so groß', zh: '1.39，即两倍', en: '1.39, so twice as large' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { b: 2, x: 0, locked: ['b'] },
      text: {
        de: 'Prüfe x = 0, 1 und 2. Achte auf den Wert „Steigung : Höhe“ und auf die Länge der Rampe am Boden.',
        zh: '检查 x = 0、1 和 2。注意“斜率 : 高度”的值，以及坡道在地面上的长度。',
        en: 'Check x = 0, 1 and 2. Watch the value "slope : height" and the length of the ramp on the ground.'
      },
      goal: s => ['b:2:0', 'b:2:1', 'b:2:2'].every(k => s.seen.includes(k)),
      done: {
        de: 'Steigung : Höhe ist überall 0,693. Die Rampe ist am Boden überall 1,44 lang.\n\nDas ist das Besondere an Exponentialfunktionen: Die Steigung ist **proportional zur Höhe**. Je mehr schon da ist, desto schneller wächst es.',
        zh: '斜率 : 高度处处都是 0.693。坡道在地面上的长度处处都是 1.44。\n\n这正是指数函数的特别之处：斜率**与高度成正比**。已有的越多，增长得越快。',
        en: 'Slope : height is 0.693 everywhere. The ramp is 1.44 long on the ground everywhere.\n\nThat is what is special about exponential functions: the slope is **proportional to the height**. The more there is already, the faster it grows.'
      }
    },
    {
      type: 'predict',
      sim: { b: 3, x: 1, hide: true, locked: ['b', 'x'] },
      text: {
        de: 'Bei b = 2 ist die Steigung 0,69-mal so groß wie die Höhe, bei b = 3 ist sie 1,10-mal so groß. Gibt es eine Basis, bei der Steigung und Höhe überall genau gleich sind?',
        zh: 'b = 2 时斜率是高度的 0.69 倍，b = 3 时是 1.10 倍。有没有一个底数，使斜率和高度处处正好相等？',
        en: 'For b = 2 the slope is 0.69 times the height, for b = 3 it is 1.10 times. Is there a base for which slope and height are exactly equal everywhere?'
      },
      options: [
        { de: 'Ja, zwischen 2 und 3.', zh: '有，在 2 和 3 之间。', en: 'Yes, between 2 and 3.' },
        { de: 'Nein, das geht nur an einer einzelnen Stelle x.', zh: '没有，只能在某一个位置 x 相等。', en: 'No, that works only at a single place x.' },
        { de: 'Ja, bei b = 1.', zh: '有，b = 1。', en: 'Yes, at b = 1.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { b: 2, x: 1, locked: ['x'] },
      text: {
        de: 'Verschiebe die Basis b, bis „Steigung : Höhe“ möglichst genau 1 ist.',
        zh: '移动底数 b，使“斜率 : 高度”尽量等于 1。',
        en: 'Move the base b until "slope : height" is as close to 1 as possible.'
      },
      goal: s => s.b >= 2.71 && s.b <= 2.73,
      done: {
        de: 'Bei b ≈ 2,72 ist das Verhältnis 1, und die Rampe ist am Boden genau 1 lang.\n\nDie genaue Basis heißt [[eulersche_zahl]]: **e = 2,71828…** Für sie gilt (eˣ)′ = eˣ.',
        zh: 'b ≈ 2.72 时比值是 1，坡道在地面上的长度正好是 1。\n\n这个精确的底数叫[[eulersche_zahl]]：**e = 2.71828…**，它满足 (eˣ)′ = eˣ。',
        en: 'At b ≈ 2.72 the ratio is 1, and the ramp is exactly 1 long on the ground.\n\nThe exact base is called [[eulersche_zahl]]: **e = 2.71828…** For it (eˣ)′ = eˣ.'
      }
    },
    {
      type: 'explain',
      sim: { b: 2.72, x: 1, locked: ['b'] },
      text: {
        de: 'Und die Zahl 0,693 bei der Basis 2? Sie ist der [[nat_logarithmus|natürliche Logarithmus]] von 2, geschrieben **ln 2**. Das ist die Hochzahl, mit der man aus e die 2 macht: e^0,693 ≈ 2.\n\nDaher ist 2ˣ = e^(ln 2 · x), und mit der Kettenregel folgt:\n\n<span class="formula">(bˣ)′ = ln b · bˣ</span>\n\nFür b = e ist ln e = 1, und der Faktor verschwindet.',
        zh: '那么底数为 2 时的 0.693 是什么？它是 2 的[[nat_logarithmus]]，记作 **ln 2**。也就是把 e 变成 2 所需的指数：e^0.693 ≈ 2。\n\n所以 2ˣ = e^(ln 2 · x)，用链式法则得到：\n\n<span class="formula">(bˣ)′ = ln b · bˣ</span>\n\n当 b = e 时 ln e = 1，这个因子就消失了。',
        en: 'And the number 0.693 for the base 2? It is the [[nat_logarithmus]] of 2, written **ln 2**. That is the exponent that turns e into 2: e^0.693 ≈ 2.\n\nSo 2ˣ = e^(ln 2 · x), and with the chain rule:\n\n<span class="formula">(bˣ)′ = ln b · bˣ</span>\n\nFor b = e, ln e = 1, and the factor disappears.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Der Graph von eˣ geht durch einen Punkt mit der Höhe 5. Wie groß ist dort die Steigung?',
            zh: 'eˣ 的图像经过一个高度为 5 的点。那里的斜率是多少？',
            en: 'The graph of eˣ passes through a point with the height 5. What is the slope there?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '5', zh: '5', en: '5' }, { de: 'e⁵', zh: 'e⁵', en: 'e⁵' }],
          answer: 1,
          explain: { de: 'Bei eˣ ist die Steigung an jeder Stelle gleich der Höhe.', zh: '对 eˣ，每个位置的斜率都等于高度。', en: 'For eˣ the slope equals the height at every place.' }
        },
        {
          q: { de: 'Was ist die Ableitung von f(x) = eˣ?', zh: 'f(x) = eˣ 的导数是什么？', en: 'What is the derivative of f(x) = eˣ?' },
          options: [{ de: 'x · eˣ⁻¹', zh: 'x · eˣ⁻¹', en: 'x · eˣ⁻¹' }, { de: 'ln x', zh: 'ln x', en: 'ln x' }, { de: 'eˣ', zh: 'eˣ', en: 'eˣ' }],
          answer: 2,
          explain: {
            de: 'Die Potenzregel gilt hier nicht, denn x steht im Exponenten und nicht in der Basis.',
            zh: '幂函数求导法则在这里不适用，因为 x 在指数上，而不是底数。',
            en: 'The power rule does not apply here, because x is in the exponent and not in the base.'
          }
        },
        {
          q: { de: 'Leite f(x) = e^(3x) ab.', zh: '求 f(x) = e^(3x) 的导数。', en: 'Differentiate f(x) = e^(3x).' },
          options: [
            { de: '3 · e^(3x)', zh: '3 · e^(3x)', en: '3 · e^(3x)' },
            { de: 'e^(3x)', zh: 'e^(3x)', en: 'e^(3x)' },
            { de: '3x · e^(3x)', zh: '3x · e^(3x)', en: '3x · e^(3x)' }
          ],
          answer: 0,
          explain: {
            de: 'Kettenregel: äußere Ableitung e^(3x), innere Ableitung 3.',
            zh: '链式法则：外层导数 e^(3x)，内层导数 3。',
            en: 'Chain rule: outer derivative e^(3x), inner derivative 3.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { b: 2.72, x: 0, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Bei f(x) = bˣ ist die Steigung überall proportional zur Höhe.</li><li>Der Faktor ist ln b: (bˣ)′ = ln b · bˣ.</li><li>Für b = e = 2,71828… ist er 1: (eˣ)′ = eˣ.</li><li>Die Tangente an eˣ trifft die Achse immer genau 1 links von der Berührstelle.</li></ul>',
        zh: '**小结**\n\n<ul><li>对 f(x) = bˣ，斜率处处与高度成正比。</li><li>比例系数是 ln b：(bˣ)′ = ln b · bˣ。</li><li>当 b = e = 2.71828… 时它等于 1：(eˣ)′ = eˣ。</li><li>eˣ 的切线与横轴的交点，总在切点左边正好 1 个单位处。</li></ul>',
        en: '**Summary**\n\n<ul><li>For f(x) = bˣ the slope is proportional to the height everywhere.</li><li>The factor is ln b: (bˣ)′ = ln b · bˣ.</li><li>For b = e = 2.71828… it is 1: (eˣ)′ = eˣ.</li><li>The tangent to eˣ always meets the axis exactly 1 to the left of the point of contact.</li></ul>'
      }
    }
  ]
});
