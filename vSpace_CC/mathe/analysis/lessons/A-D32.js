/* A-D32 · Der Wassertank: Hauptsatz der Integralrechnung / 水箱：微积分基本定理 / The water tank: the fundamental theorem of calculus */
Lab.lesson({
  id: 'A-D32',
  requires: [{ src: 'sims/integral3d.js', module: true }],
  sim: () => Sims.integral3d({ mode: 'tank' }),
  steps: [
    {
      type: 'explain',
      sim: { t: 0, r: 0, b0: 0, reset: true, locked: ['r', 'b0'] },
      text: {
        de: 'In einen Tank fließt Wasser. Die Zuflussrate ist r(t) = 4 − t, in Litern pro Minute. Anfangs kommen 4 L pro Minute dazu, dann immer weniger. Nach t = 4 wird die Rate negativ: Jetzt pumpt die rote Pumpe Wasser ab.\n\nDas obere Diagramm zeigt die Rate, das untere die Wassermenge B(t). Der Tank ist am Anfang leer. Lass die Zeit laufen.',
        zh: '水流进一个水箱。流入速度是 r(t) = 4 − t，单位是升每分钟。开始时每分钟流入 4 L，然后越来越少。t = 4 之后速度变成负的：红色的泵开始往外抽水。\n\n上图显示流入速度，下图显示水量 B(t)。水箱一开始是空的。让时间走起来。',
        en: 'Water flows into a tank. The inflow rate is r(t) = 4 − t, in litres per minute. At first 4 L are added per minute, then less and less. After t = 4 the rate becomes negative: now the red pump takes water out.\n\nThe upper chart shows the rate, the lower one the amount of water B(t). The tank is empty at the start. Let time run.'
      }
    },
    {
      type: 'predict',
      sim: { t: 0, r: 0, b0: 0, hide: true, locked: ['t', 'r', 'b0'] },
      text: {
        de: 'Wann ist zwischen t = 0 und t = 6 am meisten Wasser im Tank?',
        zh: '在 t = 0 到 t = 6 之间，什么时候水箱里的水最多？',
        en: 'When, between t = 0 and t = 6, is there most water in the tank?'
      },
      options: [
        { de: 'bei t = 0, da ist die Rate am größten', zh: 't = 0 时，那时流入速度最大', en: 'at t = 0, where the rate is largest' },
        { de: 'bei t = 4, da ist die Rate null', zh: 't = 4 时，那时流入速度为零', en: 'at t = 4, where the rate is zero' },
        { de: 'bei t = 6, da ist am längsten Wasser geflossen', zh: 't = 6 时，那时水流得最久', en: 'at t = 6, where water has been flowing longest' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { t: 0, r: 0, b0: 0, locked: ['r', 'b0'] },
      text: {
        de: 'Lass die Zeit bis t = 6 laufen und halte bei t = 2, 4 und 6 an. Vergleiche die blaue Fläche oben mit der Wassermenge.',
        zh: '让时间走到 t = 6，并在 t = 2、4、6 处停下。把上图的蓝色面积与水量作比较。',
        en: 'Let time run to t = 6 and stop at t = 2, 4 and 6. Compare the blue area at the top with the amount of water.'
      },
      goal: s => [2, 4, 6].every(x => s.seen.includes('t0:' + x + ':0')),
      done: {
        de: '6 L, 8 L, 6 L. Am meisten ist es bei t = 4. Solange die Rate positiv ist, steigt das Wasser, danach sinkt es.\n\nDie Menge ist genau die Fläche unter der Ratenkurve: Bis t = 4 ist es ein Dreieck mit 4 · 4 / 2 = 8. Die rote Fläche von t = 4 bis 6 hat den Inhalt 2 und zählt negativ.',
        zh: '6 L、8 L、6 L。t = 4 时最多。流入速度为正时水位上升，之后下降。\n\n水量恰好等于速度曲线下的面积：到 t = 4 为止是一个三角形，4 · 4 / 2 = 8。t = 4 到 6 之间的红色面积是 2，要算作负的。',
        en: '6 L, 8 L, 6 L. The maximum is at t = 4. As long as the rate is positive the water rises, after that it sinks.\n\nThe amount is exactly the area under the rate curve: up to t = 4 it is a triangle with 4 · 4 / 2 = 8. The red area from t = 4 to 6 is 2 and counts as negative.'
      }
    },
    {
      type: 'explain',
      sim: { t: 2, r: 0, b0: 0, locked: ['r', 'b0'] },
      text: {
        de: 'Zwei Blicke auf denselben Tank:\n\n**Von der Rate zur Menge:** Summiere alle kleinen Zuflüsse r(t) · Δt. Das ist das [[integral]].\n\n**Von der Menge zur Rate:** Wie schnell steigt das Wasser? Das ist die [[ableitung]] von B, die rote [[tangente]] unten. Sie ist gleich r(t).\n\nAlso gilt B′(t) = r(t). Integrieren und Ableiten machen einander rückgängig. Das ist der Kern vom [[hauptsatz_ana]].',
        zh: '对同一个水箱，有两种看法：\n\n**由速度求水量：** 把所有很小的流入量 r(t) · Δt 加起来，这就是[[integral]]。\n\n**由水量求速度：** 水上升得多快？这就是 B 的[[ableitung]]，也就是下图中的红色[[tangente]]。它等于 r(t)。\n\n所以 B′(t) = r(t)。积分和求导互相抵消。这就是[[hauptsatz_ana]]的核心。',
        en: 'Two views of the same tank:\n\n**From rate to amount:** add up all the small inflows r(t) · Δt. That is the [[integral]].\n\n**From amount to rate:** how fast does the water rise? That is the [[ableitung]] of B, the red [[tangente]] at the bottom. It equals r(t).\n\nSo B′(t) = r(t). Integrating and differentiating undo each other. That is the core of the [[hauptsatz_ana]].'
      }
    },
    {
      type: 'predict',
      sim: { t: 0, r: 0, b0: 2, hide: true, locked: ['t', 'r', 'b0'] },
      text: {
        de: 'Jetzt sind am Anfang schon 2 L im Tank. Die Rate ist wieder r(t) = 4 − t. Wie viel Wasser kommt zwischen t = 0 und t = 4 dazu?',
        zh: '现在水箱里一开始就有 2 L 水，流入速度仍是 r(t) = 4 − t。t = 0 到 t = 4 之间增加多少水？',
        en: 'Now there are already 2 L in the tank at the start. The rate is r(t) = 4 − t again. How much water is added between t = 0 and t = 4?'
      },
      options: [{ de: '10 L', zh: '10 L', en: '10 L' }, { de: '6 L', zh: '6 L', en: '6 L' }, { de: '8 L, wie vorher', zh: '8 L，和前面一样', en: '8 L, as before' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { t: 0, r: 1, b0: 0, locked: [] },
      text: {
        de: 'Neue Rate: r(t) = (6t − t²)/3. Lies die Menge bei t = 3 und bei t = 6 ab. Wie viel kommt zwischen t = 3 und t = 6 dazu? Ändere dann B₀ und prüfe, ob sich die Differenz ändert.',
        zh: '新的流入速度：r(t) = (6t − t²)/3。读出 t = 3 和 t = 6 时的水量。t = 3 到 t = 6 之间增加多少？然后改变 B₀，看差值是否改变。',
        en: 'New rate: r(t) = (6t − t²)/3. Read off the amount at t = 3 and at t = 6. How much is added between t = 3 and t = 6? Then change B₀ and check whether the difference changes.'
      },
      goal: s => [3, 6].every(x => s.seen.some(k => k.startsWith('t1:' + x + ':0'))) && [3, 6].every(x => s.seen.some(k => k === 't1:' + x + ':2' || k === 't1:' + x + ':4')),
      done: {
        de: 'Mit B₀ = 0: 6 L und 12 L, Differenz **6 L**. Mit B₀ = 2: 8 L und 14 L, Differenz wieder 6 L.\n\nDu brauchst also keine Streifen zu zählen: Kennst du eine Funktion B mit B′ = r, dann ist das Integral von 3 bis 6 einfach B(6) − B(3).',
        zh: 'B₀ = 0 时：6 L 和 12 L，差 **6 L**。B₀ = 2 时：8 L 和 14 L，差仍是 6 L。\n\n所以不必去数长条：只要知道一个满足 B′ = r 的函数 B，从 3 到 6 的积分就是 B(6) − B(3)。',
        en: 'With B₀ = 0: 6 L and 12 L, difference **6 L**. With B₀ = 2: 8 L and 14 L, difference 6 L again.\n\nSo you do not need to count strips: if you know a function B with B′ = r, the integral from 3 to 6 is simply B(6) − B(3).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Es ist F′(x) = f(x), F(1) = 4 und F(5) = 11. Wie groß ist das Integral von f von 1 bis 5?',
            zh: '已知 F′(x) = f(x)，F(1) = 4，F(5) = 11。f 从 1 到 5 的积分是多少？',
            en: 'Given F′(x) = f(x), F(1) = 4 and F(5) = 11. What is the integral of f from 1 to 5?'
          },
          options: [{ de: '15', zh: '15', en: '15' }, { de: '7', zh: '7', en: '7' }, { de: '11', zh: '11', en: '11' }],
          answer: 1,
          explain: { de: 'F(5) − F(1) = 11 − 4 = 7.', zh: 'F(5) − F(1) = 11 − 4 = 7。', en: 'F(5) − F(1) = 11 − 4 = 7.' }
        },
        {
          q: {
            de: 'Berechne das Integral von 2x von x = 1 bis x = 3. (x² hat die Ableitung 2x.)',
            zh: '计算 2x 从 x = 1 到 x = 3 的积分。（x² 的导数是 2x。）',
            en: 'Work out the integral of 2x from x = 1 to x = 3. (x² has the derivative 2x.)'
          },
          options: [{ de: '8', zh: '8', en: '8' }, { de: '4', zh: '4', en: '4' }, { de: '9', zh: '9', en: '9' }],
          answer: 0,
          explain: { de: '3² − 1² = 9 − 1 = 8.', zh: '3² − 1² = 9 − 1 = 8。', en: '3² − 1² = 9 − 1 = 8.' }
        },
        {
          q: {
            de: 'Die Zuflussrate eines Tanks ist negativ, wird aber größer (von −3 auf −1 L/min). Was macht die Wassermenge in dieser Zeit?',
            zh: '水箱的流入速度是负的，但在增大（从 −3 到 −1 L/min）。这段时间里水量怎样变化？',
            en: 'The inflow rate of a tank is negative but increasing (from −3 to −1 L/min). What does the amount of water do during this time?'
          },
          options: [
            { de: 'Sie nimmt zu.', zh: '增加。', en: 'It increases.' },
            { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
            { de: 'Sie nimmt ab, aber immer langsamer.', zh: '减少，但越来越慢。', en: 'It decreases, but more and more slowly.' }
          ],
          answer: 2,
          explain: {
            de: 'Das Vorzeichen der Rate entscheidet: negativ heißt abnehmen. Weil sie sich der Null nähert, geht es immer langsamer.',
            zh: '由速度的符号决定：负号表示减少。因为它在接近零，所以减少得越来越慢。',
            en: 'The sign of the rate decides: negative means decreasing. Because it approaches zero, it gets slower and slower.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { t: 4, r: 0, b0: 2, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Das Integral der Rate gibt an, wie viel dazugekommen ist.</li><li>Die Ableitung der Menge ist die Rate: B′ = r.</li><li>[[hauptsatz_ana]]: Ist F′ = f, dann ist das Integral von f von a bis b gleich F(b) − F(a).</li><li>Der Anfangsbestand fällt bei der Differenz heraus.</li></ul>',
        zh: '**小结**\n\n<ul><li>速度的积分表示增加了多少。</li><li>水量的导数就是速度：B′ = r。</li><li>[[hauptsatz_ana]]：如果 F′ = f，那么 f 从 a 到 b 的积分等于 F(b) − F(a)。</li><li>作差时，初始量会抵消。</li></ul>',
        en: '**Summary**\n\n<ul><li>The integral of the rate tells how much has been added.</li><li>The derivative of the amount is the rate: B′ = r.</li><li>[[hauptsatz_ana]]: if F′ = f, then the integral of f from a to b equals F(b) − F(a).</li><li>The initial amount cancels in the difference.</li></ul>'
      }
    }
  ]
});
