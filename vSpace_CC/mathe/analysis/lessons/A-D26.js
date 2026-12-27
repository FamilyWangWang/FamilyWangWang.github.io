/* A-D26 · Die Potenzregel: der wachsende Würfel / 幂函数求导法则：长大的正方体 / The power rule: the growing cube */
Lab.lesson({
  id: 'A-D26',
  requires: [{ src: 'sims/regel3d.js', module: true }],
  sim: () => Sims.regel3d({ mode: 'wuerfel' }),
  steps: [
    {
      type: 'explain',
      sim: { n: 2, x: 3, h: 1, aus: false, reset: true, locked: ['n', 'x', 'h'] },
      text: {
        de: 'Ein Quadrat hat die Seite x = 3 und die Fläche x² = 9. Jetzt wächst die Seite um h. Was kommt dazu? Zwei blaue Streifen mit der Fläche x · h und eine rote Ecke mit h².\n\nTeilst du den Zuwachs durch h, erhältst du den Differenzenquotienten von f(x) = x². Für h → 0 wird daraus die [[ableitung]].\n\nZieh die Teile auseinander und sieh sie dir an.',
        zh: '一个正方形边长 x = 3，面积 x² = 9。现在边长增加 h。多出来的是什么？两条蓝色长条，每条面积 x · h，还有一个红色小角，面积 h²。\n\n把增加量除以 h，就得到 f(x) = x² 的差商。当 h → 0 时，它变成[[ableitung]]。\n\n把各部分拉开看一看。',
        en: 'A square has side x = 3 and area x² = 9. Now the side grows by h. What is added? Two blue strips with area x · h each and a red corner with h².\n\nDivide the growth by h and you get the difference quotient of f(x) = x². As h → 0 it becomes the [[ableitung]].\n\nPull the pieces apart and look at them.'
      }
    },
    {
      type: 'task',
      sim: { n: 2, x: 3, h: 1, aus: true, locked: ['n', 'x'] },
      text: {
        de: 'Mache h kleiner: 0,5, dann 0,1, dann 0,01. Beobachte die rote Ecke und den Wert „geteilt durch h“.',
        zh: '把 h 变小：0.5，然后 0.1，然后 0.01。观察红色小角和“除以 h”的值。',
        en: 'Make h smaller: 0.5, then 0.1, then 0.01. Watch the red corner and the value "divided by h".'
      },
      goal: s => [0.5, 0.1, 0.01].every(h => s.seen.includes('n2:3:' + h)),
      done: {
        de: 'Die Werte: 7 → 6,5 → 6,1 → 6,01. Sie nähern sich **6 = 2 · 3**.\n\nDie Ecke trägt nur h bei und verschwindet. Übrig bleiben die zwei Streifen: Die Ableitung von x² ist **2x**.',
        zh: '数值依次是：7 → 6.5 → 6.1 → 6.01，越来越接近 **6 = 2 · 3**。\n\n小角只贡献 h，最后消失。剩下两条长条：x² 的导数是 **2x**。',
        en: 'The values: 7 → 6.5 → 6.1 → 6.01. They approach **6 = 2 · 3**.\n\nThe corner contributes only h and vanishes. The two strips remain: the derivative of x² is **2x**.'
      }
    },
    {
      type: 'predict',
      sim: { n: 3, x: 3, h: 1, aus: false, hide: true, locked: ['n', 'x', 'h', 'aus'] },
      text: {
        de: 'Nun ein Würfel mit der Kante x. An drei Seitenflächen wächst er um die Dicke h. Welche Ableitung hat x³?',
        zh: '现在是棱长为 x 的正方体，它在三个面上各长厚 h。x³ 的导数是什么？',
        en: 'Now a cube with edge x. On three of its faces it grows by the thickness h. What is the derivative of x³?'
      },
      options: [
        { de: '3x², denn es kommen drei dünne Platten dazu', zh: '3x²，因为多了三块薄板', en: '3x², because three thin plates are added' },
        { de: '6x², denn ein Würfel hat sechs Flächen', zh: '6x²，因为正方体有六个面', en: '6x², because a cube has six faces' },
        { de: '3x, denn es kommen drei Stäbe dazu', zh: '3x，因为多了三根棒', en: '3x, because three bars are added' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { n: 3, x: 3, h: 1, aus: true, locked: ['n', 'x'] },
      text: {
        de: 'Suche im Bild die drei blauen Platten, die drei grünen Stäbe und die rote Ecke. Verkleinere dann h bis 0,01.',
        zh: '在图中找出三块蓝色薄板、三根绿色的棒和红色小角。然后把 h 减小到 0.01。',
        en: 'Find the three blue plates, the three green bars and the red corner in the picture. Then reduce h down to 0.01.'
      },
      goal: s => [1, 0.1, 0.01].every(h => s.seen.includes('n3:3:' + h)),
      done: {
        de: 'Geteilt durch h: 37 → 27,91 → 27,0901. Der Grenzwert ist **27 = 3 · 3²**.\n\nBei h = 1 machen die Platten 73 % des Zuwachses aus, bei h = 0,01 schon 99,7 %. Stäbe und Ecke verschwinden, die drei Platten bleiben: Die Ableitung von x³ ist **3x²**.',
        zh: '除以 h 的值：37 → 27.91 → 27.0901。极限是 **27 = 3 · 3²**。\n\nh = 1 时薄板占增加量的 73 %，h = 0.01 时已占 99.7 %。棒和小角消失，三块薄板留下：x³ 的导数是 **3x²**。',
        en: 'Divided by h: 37 → 27.91 → 27.0901. The limit is **27 = 3 · 3²**.\n\nAt h = 1 the plates make up 73 % of the growth, at h = 0.01 already 99.7 %. Bars and corner vanish, the three plates remain: the derivative of x³ is **3x²**.'
      }
    },
    {
      type: 'explain',
      sim: { n: 3, x: 3, h: 0.1, aus: true, locked: ['n'] },
      text: {
        de: 'Quadrat: zwei Streifen, 2x. Würfel: drei Platten, 3x². Das Muster heißt [[potenzregel]]:\n\n<span class="formula">f(x) = xⁿ  ⇒  f′(x) = n · xⁿ⁻¹</span>\n\nDer Exponent wird zum Faktor, der neue Exponent ist um 1 kleiner. Ein fester Faktor bleibt stehen: (5x³)′ = 5 · 3x² = 15x². Und bei Summen leitet man jeden Teil einzeln ab.',
        zh: '正方形：两条长条，2x。正方体：三块薄板，3x²。这个规律叫[[potenzregel]]：\n\n<span class="formula">f(x) = xⁿ  ⇒  f′(x) = n · xⁿ⁻¹</span>\n\n指数变成系数，新的指数减 1。常数因子保留不变：(5x³)′ = 5 · 3x² = 15x²。求和的导数，每一项分别求。',
        en: 'Square: two strips, 2x. Cube: three plates, 3x². The pattern is called the [[potenzregel]]:\n\n<span class="formula">f(x) = xⁿ  ⇒  f′(x) = n · xⁿ⁻¹</span>\n\nThe exponent becomes the factor, the new exponent is smaller by 1. A constant factor stays: (5x³)′ = 5 · 3x² = 15x². And in a sum you differentiate each part separately.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist die Ableitung von f(x) = x⁵?', zh: 'f(x) = x⁵ 的导数是什么？', en: 'What is the derivative of f(x) = x⁵?' },
          options: [{ de: '5x⁵', zh: '5x⁵', en: '5x⁵' }, { de: '5x⁴', zh: '5x⁴', en: '5x⁴' }, { de: 'x⁴', zh: 'x⁴', en: 'x⁴' }],
          answer: 1,
          explain: { de: 'Der Exponent 5 wird Faktor, der neue Exponent ist 4.', zh: '指数 5 变成系数，新的指数是 4。', en: 'The exponent 5 becomes the factor, the new exponent is 4.' }
        },
        {
          q: { de: 'Wie groß ist die Steigung von f(x) = x³ an der Stelle x = 2?', zh: 'f(x) = x³ 在 x = 2 处的斜率是多少？', en: 'What is the slope of f(x) = x³ at x = 2?' },
          options: [{ de: '8', zh: '8', en: '8' }, { de: '6', zh: '6', en: '6' }, { de: '12', zh: '12', en: '12' }],
          answer: 2,
          explain: {
            de: 'f′(x) = 3x², also f′(2) = 3 · 4 = 12. Die 8 ist der Funktionswert.',
            zh: 'f′(x) = 3x²，所以 f′(2) = 3 · 4 = 12。8 是函数值。',
            en: 'f′(x) = 3x², so f′(2) = 3 · 4 = 12. The 8 is the value of the function.'
          }
        },
        {
          q: { de: 'Leite ab: f(x) = 4x² − 3x + 7.', zh: '求导：f(x) = 4x² − 3x + 7。', en: 'Differentiate: f(x) = 4x² − 3x + 7.' },
          options: [{ de: '8x − 3', zh: '8x − 3', en: '8x − 3' }, { de: '8x + 4', zh: '8x + 4', en: '8x + 4' }, { de: '4x − 3', zh: '4x − 3', en: '4x − 3' }],
          answer: 0,
          explain: {
            de: '(4x²)′ = 8x, (−3x)′ = −3, und die Konstante 7 ändert sich nicht: Ableitung 0.',
            zh: '(4x²)′ = 8x，(−3x)′ = −3，常数 7 不变，导数为 0。',
            en: '(4x²)′ = 8x, (−3x)′ = −3, and the constant 7 does not change: derivative 0.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { n: 3, x: 3, h: 0.5, aus: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Wächst die Kante um h, kommen beim Quadrat 2 Streifen, beim Würfel 3 Platten dazu.</li><li>Ecken und Stäbe enthalten h² oder h³. Geteilt durch h gehen sie für h → 0 gegen 0.</li><li>[[potenzregel]]: (xⁿ)′ = n · xⁿ⁻¹.</li><li>Faktoren bleiben, Summen leitet man gliedweise ab, Konstanten fallen weg.</li></ul>',
        zh: '**小结**\n\n<ul><li>边长增加 h 时，正方形多出 2 条长条，正方体多出 3 块薄板。</li><li>小角和棒含有 h² 或 h³，除以 h 后，当 h → 0 时趋于 0。</li><li>[[potenzregel]]：(xⁿ)′ = n · xⁿ⁻¹。</li><li>常数因子保留，求和逐项求导，常数项消失。</li></ul>',
        en: '**Summary**\n\n<ul><li>If the edge grows by h, the square gains 2 strips, the cube 3 plates.</li><li>Corners and bars contain h² or h³. Divided by h they tend to 0 as h → 0.</li><li>[[potenzregel]]: (xⁿ)′ = n · xⁿ⁻¹.</li><li>Factors stay, sums are differentiated term by term, constants drop out.</li></ul>'
      }
    }
  ]
});
