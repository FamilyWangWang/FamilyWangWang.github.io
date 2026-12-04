/* A-D02 · Die größte Schachtel / 容积最大的纸盒 / The biggest box */
Lab.lesson({
  id: 'A-D02',
  requires: [{ src: 'sims/box3d.js', module: true }],
  sim: () => Sims.box3d({ a: 24, x: 2 }),
  steps: [
    {
      type: 'explain',
      sim: { a: 24, x: 2, fold: false, curve: false, reset: true, locked: ['a', 'x', 'fold', 'curve'] },
      text: {
        de: 'Ein quadratischer Karton ist 24 cm × 24 cm groß. An allen vier Ecken schneiden wir gleich große Quadrate mit der Seite x heraus (rot gestrichelt) und falten die vier Laschen hoch. So entsteht eine offene Schachtel.\n\nIhr Boden ist (24 − 2x) × (24 − 2x) groß, ihre Höhe ist x. Also hat sie das [[volumen]]\n\n**V(x) = x · (24 − 2x)²**',
        zh: '一块正方形纸板的大小是 24 cm × 24 cm。我们在四个角上各剪去一个边长为 x 的同样大小的正方形（红色虚线），再把四条边折起来，就得到一个没有盖的盒子。\n\n盒底的大小是 (24 − 2x) × (24 − 2x)，盒高是 x。所以它的[[volumen]]是\n\n**V(x) = x · (24 − 2x)²**',
        en: 'A square piece of card is 24 cm × 24 cm. From all four corners we cut out equal squares with side x (red dashed) and fold up the four flaps. This makes an open box.\n\nIts base is (24 − 2x) × (24 − 2x), its height is x. So its [[volumen]] is\n\n**V(x) = x · (24 − 2x)²**'
      }
    },
    {
      type: 'predict',
      sim: { a: 24, x: 2, fold: true, curve: false, locked: ['a', 'x', 'fold', 'curve'] },
      text: {
        de: 'Kleines x gibt eine flache, breite Schachtel, großes x eine hohe, schmale. Bei welchem dieser Ausschnitte passt am meisten hinein?',
        zh: 'x 小，盒子又扁又宽；x 大，盒子又高又窄。剪去下面哪个边长时，盒子装得最多？',
        en: 'A small x gives a flat, wide box, a large x a tall, narrow one. For which of these cuts does the box hold the most?'
      },
      options: [
        { de: 'x = 2 cm', zh: 'x = 2 cm', en: 'x = 2 cm' },
        { de: 'x = 4 cm', zh: 'x = 4 cm', en: 'x = 4 cm' },
        { de: 'x = 6 cm', zh: 'x = 6 cm', en: 'x = 6 cm' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { a: 24, x: 2, fold: true, curve: false, locked: ['a', 'curve'] },
      text: {
        de: 'Probiere mindestens 5 verschiedene Ausschnitte aus und finde den, bei dem das Volumen am größten ist. Jeder Versuch wird ein Punkt im Graphen.',
        zh: '至少试 5 种不同的剪法，找出体积最大的那一种。每次尝试都会在图像中留下一个点。',
        en: 'Try at least 5 different cuts and find the one with the largest volume. Every try becomes a dot in the graph.'
      },
      goal: s => s.seen.filter(k => k.startsWith('ax:24:')).length >= 5 && s.seen.includes('ax:24:4'),
      done: {
        de: 'Am meisten passt bei **x = 4 cm** hinein: 16 · 16 · 4 = **1024 cm³**. Bei 2 cm sind es nur 800 cm³, bei 6 cm 864 cm³. Die Punkte steigen erst und fallen dann wieder – dazwischen liegt ein Gipfel, das Maximum.',
        zh: '**x = 4 cm** 时装得最多：16 · 16 · 4 = **1024 cm³**。2 cm 时只有 800 cm³，6 cm 时是 864 cm³。这些点先上升再下降——中间有一个顶峰，就是最大值。',
        en: 'The box holds the most at **x = 4 cm**: 16 · 16 · 4 = **1024 cm³**. At 2 cm it is only 800 cm³, at 6 cm 864 cm³. The dots first rise and then fall again – in between lies a peak, the maximum.'
      }
    },
    {
      type: 'explain',
      sim: { a: 24, x: 4, fold: true, curve: true, locked: ['a', 'curve'] },
      text: {
        de: 'Jetzt siehst du die ganze Kurve V(x) und ihre grüne [[tangente]]. Am Gipfel liegt die Tangente **waagerecht** – ihre Steigung ist 0. Also gilt dort **V′(x) = 0**.\n\nAusmultipliziert ist V(x) = 4x³ − 96x² + 576x, die [[ableitung]] ist\n\n**V′(x) = 12x² − 192x + 576 = 12 · (x − 4) · (x − 12)**\n\nV′(x) = 0 gilt bei x = 4 und x = 12. Bei x = 12 bleibt aber gar kein Boden übrig. Also ist x = 4 cm die beste Wahl – ganz ohne Ausprobieren. Bewege x und beobachte, wie V′ links vom Gipfel positiv und rechts davon negativ ist.',
        zh: '现在你能看到整条曲线 V(x) 和它的绿色[[tangente]]。在顶峰处，切线是**水平的**——斜率为 0。所以那里 **V′(x) = 0**。\n\n展开后 V(x) = 4x³ − 96x² + 576x，它的[[ableitung]]是\n\n**V′(x) = 12x² − 192x + 576 = 12 · (x − 4) · (x − 12)**\n\nV′(x) = 0 的解是 x = 4 和 x = 12。可是 x = 12 时根本没有盒底了。所以 x = 4 cm 是最佳选择——完全不用一个个试。移动 x，观察 V′ 在顶峰左边是正的，右边是负的。',
        en: 'Now you see the whole curve V(x) and its green [[tangente]]. At the peak the tangent is **horizontal** – its slope is 0. So there **V′(x) = 0**.\n\nMultiplied out, V(x) = 4x³ − 96x² + 576x, and the [[ableitung]] is\n\n**V′(x) = 12x² − 192x + 576 = 12 · (x − 4) · (x − 12)**\n\nV′(x) = 0 at x = 4 and x = 12. But at x = 12 there is no base left at all. So x = 4 cm is the best choice – without any trial and error. Move x and watch V′ being positive left of the peak and negative right of it.'
      }
    },
    {
      type: 'predict',
      sim: { a: 24, x: 4, fold: true, curve: false, locked: ['a', 'x', 'fold', 'curve'] },
      text: {
        de: 'Nun nehmen wir einen größeren Karton: 30 cm × 30 cm. Bei welchem Ausschnitt wird diese Schachtel am größten?',
        zh: '现在换一块更大的纸板：30 cm × 30 cm。剪去多大的边长时，这个盒子最大？',
        en: 'Now we take a bigger card: 30 cm × 30 cm. For which cut is this box the biggest?'
      },
      options: [
        { de: 'wieder bei x = 4 cm', zh: '还是 x = 4 cm', en: 'again at x = 4 cm' },
        { de: 'bei x = 5 cm', zh: 'x = 5 cm', en: 'at x = 5 cm' },
        { de: 'bei x = 7,5 cm', zh: 'x = 7.5 cm', en: 'at x = 7.5 cm' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { a: 30, x: 2, fold: true, curve: false, locked: ['a'] },
      text: {
        de: 'Finde beim 30-cm-Karton den Ausschnitt mit dem größten Volumen. Die Kurve darfst du dazuschalten.',
        zh: '对 30 cm 的纸板，找出体积最大的剪法。你可以打开曲线来帮忙。',
        en: 'For the 30 cm card, find the cut with the largest volume. You may switch on the curve.'
      },
      goal: s => s.seen.includes('ax:30:5'),
      done: {
        de: 'Bei **x = 5 cm**: 20 · 20 · 5 = **2000 cm³**. Und 5 = 30 / 6, so wie vorher 4 = 24 / 6. Für jeden quadratischen Karton der Seite a gilt: V′(x) = (a − 2x) · (a − 6x) ist null bei **x = a / 6**.',
        zh: '在 **x = 5 cm** 时：20 · 20 · 5 = **2000 cm³**。而 5 = 30 / 6，就像前面 4 = 24 / 6。对任何边长为 a 的正方形纸板都有：V′(x) = (a − 2x) · (a − 6x) 在 **x = a / 6** 时为零。',
        en: 'At **x = 5 cm**: 20 · 20 · 5 = **2000 cm³**. And 5 = 30 / 6, just as 4 = 24 / 6 before. For every square card with side a: V′(x) = (a − 2x) · (a − 6x) is zero at **x = a / 6**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was bedeutet V′(x) = 0 am Gipfel der Kurve V(x)?', zh: '在曲线 V(x) 的顶峰处，V′(x) = 0 表示什么？', en: 'What does V′(x) = 0 at the peak of the curve V(x) mean?' },
          options: [{ de: 'Die Tangente an die Kurve liegt dort waagerecht.', zh: '那里曲线的切线是水平的。', en: 'The tangent to the curve is horizontal there.' }, { de: 'Das Volumen ist dort null.', zh: '那里的体积为零。', en: 'The volume is zero there.' }, { de: 'Die Schachtel hat dort keine Höhe.', zh: '那里的盒子没有高度。', en: 'The box has no height there.' }],
          answer: 0,
          explain: { de: 'V′ ist die Steigung der Kurve V(x). Steigung 0 heißt: Die Tangente ist waagerecht – das Volumen ist dort am größten, nicht null.', zh: 'V′ 是曲线 V(x) 的斜率。斜率为 0 表示切线水平——那里的体积最大，而不是零。', en: 'V′ is the slope of the curve V(x). Slope 0 means the tangent is horizontal – the volume is largest there, not zero.' }
        },
        {
          q: { de: 'Ein quadratischer Karton ist 12 cm × 12 cm groß. Welcher Ausschnitt x gibt die größte Schachtel?', zh: '一块正方形纸板的大小是 12 cm × 12 cm。剪去多大的 x，盒子最大？', en: 'A square card is 12 cm × 12 cm. Which cut x gives the biggest box?' },
          options: [{ de: '2 cm', zh: '2 cm', en: '2 cm' }, { de: '3 cm', zh: '3 cm', en: '3 cm' }, { de: '4 cm', zh: '4 cm', en: '4 cm' }],
          answer: 0,
          explain: { de: 'x = a / 6 = 12 / 6 = 2 cm. Dann ist V = 8 · 8 · 2 = 128 cm³; bei 3 cm wären es nur 6 · 6 · 3 = 108 cm³.', zh: 'x = a / 6 = 12 / 6 = 2 cm。此时 V = 8 · 8 · 2 = 128 cm³；3 cm 时只有 6 · 6 · 3 = 108 cm³。', en: 'x = a / 6 = 12 / 6 = 2 cm. Then V = 8 · 8 · 2 = 128 cm³; at 3 cm it would be only 6 · 6 · 3 = 108 cm³.' }
        },
        {
          q: { de: 'Beim 24-cm-Karton hat V′(x) = 0 auch die Lösung x = 12. Warum ist das keine Lösung der Aufgabe?', zh: '对 24 cm 的纸板，V′(x) = 0 还有一个解 x = 12。为什么它不是这道题的答案？', en: 'For the 24 cm card, V′(x) = 0 also has the solution x = 12. Why is that not an answer to the problem?' },
          options: [{ de: 'Bei x = 12 bleibt kein Boden übrig: 24 − 2 · 12 = 0, also V = 0.', zh: 'x = 12 时没有盒底了：24 − 2 · 12 = 0，所以 V = 0。', en: 'At x = 12 no base is left: 24 − 2 · 12 = 0, so V = 0.' }, { de: 'Bei x = 12 wird die Schachtel unendlich hoch.', zh: 'x = 12 时盒子会无限高。', en: 'At x = 12 the box becomes infinitely tall.' }, { de: 'x = 12 gibt ein noch größeres Volumen als x = 4.', zh: 'x = 12 的体积比 x = 4 还要大。', en: 'x = 12 gives an even larger volume than x = 4.' }],
          answer: 0,
          explain: { de: 'V′ = 0 findet alle Stellen mit waagerechter Tangente – auch Tiefpunkte. Bei x = 12 ist V = 0: ein Tiefpunkt, kein Maximum.', zh: 'V′ = 0 会找出所有切线水平的位置——包括最低点。x = 12 时 V = 0：这是最低点，不是最大值。', en: 'V′ = 0 finds every place with a horizontal tangent – low points too. At x = 12, V = 0: a low point, not a maximum.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { a: 24, x: 4, fold: true, curve: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Schachtel aus einem Karton der Seite a: V(x) = x · (a − 2x)².</li><li>Die Kurve V(x) steigt erst und fällt dann; am Gipfel ist das Volumen am größten.</li><li>Am Gipfel ist die [[tangente]] waagerecht: V′(x) = 0.</li><li>Lösungen von V′(x) = 0 prüfen: x = a / 6 ist das Maximum, x = a / 2 lässt keinen Boden übrig.</li><li>So findet man ein Optimum durch Rechnen statt durch Probieren.</li></ul>',
        zh: '**小结**\n\n<ul><li>用边长为 a 的纸板做盒子：V(x) = x · (a − 2x)²。</li><li>曲线 V(x) 先升后降；顶峰处体积最大。</li><li>顶峰处[[tangente]]是水平的：V′(x) = 0。</li><li>要检验 V′(x) = 0 的解：x = a / 6 是最大值，x = a / 2 时没有盒底。</li><li>这样就能靠计算而不是靠试来找到最优值。</li></ul>',
        en: '**Summary**\n\n<ul><li>Box from a card with side a: V(x) = x · (a − 2x)².</li><li>The curve V(x) first rises and then falls; at the peak the volume is largest.</li><li>At the peak the [[tangente]] is horizontal: V′(x) = 0.</li><li>Check the solutions of V′(x) = 0: x = a / 6 is the maximum, x = a / 2 leaves no base.</li><li>This way an optimum is found by calculation instead of trial and error.</li></ul>'
      }
    }
  ]
});
