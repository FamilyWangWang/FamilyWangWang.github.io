/* P-D01 · Das Galtonbrett: Binomialverteilung / 高尔顿板：二项分布 / The Galton board: binomial distribution */
const LOCK_ALL = ['drop', 'many', 'n', 'p', 'theory'];
Lab.lesson({
  id: 'P-D01',
  requires: ['sims/galton.js', { src: 'sims/galton3d.js', module: true }],
  sim: () => Sims.galton3d({ n: 6, p: 0.5 }),
  steps: [
    {
      type: 'explain',
      sim: { n: 6, p: 0.5, reset: true, theory: false, locked: LOCK_ALL },
      text: {
        de: 'Ein [[galtonbrett]]: Oben fällt eine Kugel in den Trichter, dann trifft sie nacheinander auf 6 Reihen von Nägeln. An jedem Nagel springt sie mit der Wahrscheinlichkeit ½ nach rechts und mit ½ nach links. Unten landet sie in einem von 7 Fächern.\n\nDas Fach k sagt, wie oft die Kugel nach **rechts** gesprungen ist: Fach 0 heißt „immer links“, Fach 6 „immer rechts“.',
        zh: '一块[[galtonbrett]]：球从上面掉进漏斗，然后依次碰到 6 行钉子。在每个钉子上，它向右弹和向左弹的概率都是 ½。最后落进下面 7 个格子中的一个。\n\n第 k 格表示球向**右**弹了几次：第 0 格是“一直向左”，第 6 格是“一直向右”。',
        en: 'A [[galtonbrett]]: a ball drops into the funnel at the top and then hits 6 rows of pegs one after another. At each peg it bounces right with probability ½ and left with probability ½. At the bottom it lands in one of 7 bins.\n\nBin k says how often the ball bounced to the **right**: bin 0 means “always left”, bin 6 “always right”.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Man lässt sehr viele Kugeln durchlaufen. Wie verteilen sie sich auf die Fächer?',
        zh: '让非常多的球落下去。它们在各格中是怎样分布的？',
        en: 'Very many balls run through. How do they spread over the bins?'
      },
      options: [
        { de: 'Ungefähr gleichmäßig – jedes Fach bekommt etwa gleich viele.', zh: '大致均匀——每格差不多一样多。', en: 'Roughly evenly – each bin gets about the same number.' },
        { de: 'Die meisten landen in der Mitte, nach außen immer weniger.', zh: '大多数落在中间，越往两边越少。', en: 'Most land in the middle, fewer and fewer towards the sides.' },
        { de: 'Die meisten landen ganz außen.', zh: '大多数落在最两边。', en: 'Most land at the far sides.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['many', 'n', 'p', 'theory'] },
      text: {
        de: 'Lass **mindestens 10 Kugeln** einzeln oder zu zehnt durchlaufen und schau dir ihre Wege an.',
        zh: '让**至少 10 个球**一个一个或者十个十个地落下，看看它们走过的路线。',
        en: 'Let **at least 10 balls** run through, one at a time or ten at once, and watch their paths.'
      },
      goal: s => s.balls >= 10,
      done: {
        de: 'Jede Kugel nimmt einen anderen, zufälligen Weg. In die äußeren Fächer kommt sie nur, wenn sie 6-mal hintereinander zur selben Seite springt.',
        zh: '每个球都走一条不同的、随机的路线。只有连续 6 次都弹向同一边，球才会进入最外面的格子。',
        en: 'Each ball takes a different, random path. It only gets into the outer bins if it bounces to the same side 6 times in a row.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['n', 'p', 'theory'] },
      text: {
        de: 'Jetzt im Schnelldurchlauf: Lass mindestens **2000 Kugeln** durchlaufen.',
        zh: '现在快进：让至少 **2000 个球**落下。',
        en: 'Now fast-forward: let at least **2000 balls** run through.'
      },
      goal: s => s.balls >= 2000,
      done: {
        de: 'Es entsteht ein symmetrischer „Berg“ mit dem Gipfel in Fach 3. Die beiden äußersten Fächer bekommen fast nichts ab.',
        zh: '形成了一座对称的“小山”，山顶在第 3 格。最外面的两个格子几乎什么都没有。',
        en: 'A symmetric “hill” appears with its peak in bin 3. The two outermost bins get almost nothing.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['n', 'p'] },
      text: {
        de: 'Warum? Jeder einzelne Weg durch die 6 Reihen hat die Wahrscheinlichkeit (½)⁶ = 1/64. In Fach 0 führt nur **ein** Weg (immer links). In Fach 3 führen aber alle Wege mit genau 3 Rechts- und 3 Links-Sprüngen – das sind 20 Stück. Schalte die berechneten Wahrscheinlichkeiten ein.',
        zh: '为什么？穿过 6 行钉子的每一条路线，概率都是 (½)⁶ = 1/64。通往第 0 格的路线只有**一条**（一直向左）。而通往第 3 格的是所有正好向右 3 次、向左 3 次的路线——一共有 20 条。打开计算出的概率。',
        en: 'Why? Every single path through the 6 rows has probability (½)⁶ = 1/64. Only **one** path leads to bin 0 (always left). But every path with exactly 3 right and 3 left bounces leads to bin 3 – there are 20 of them. Switch on the calculated probabilities.'
      },
      goal: s => s.theory,
      done: {
        de: 'Die Zahl der Wege in die Fächer 0 bis 6 ist 1, 6, 15, 20, 15, 6, 1 – das sind die Binomialkoeffizienten C(6, k) (Pascalsches Dreieck). Also\n\n<span class="formula">P(Fach k) = C(6, k) · (½)⁶</span>\n\nDiese Verteilung heißt [[binomialverteilung]].',
        zh: '通往第 0 到第 6 格的路线数是 1、6、15、20、15、6、1——这就是二项式系数 C(6, k)（杨辉三角）。所以\n\n<span class="formula">P(第 k 格) = C(6, k) · (½)⁶</span>\n\n这种分布叫做[[binomialverteilung]]。',
        en: 'The numbers of paths into bins 0 to 6 are 1, 6, 15, 20, 15, 6, 1 – the binomial coefficients C(6, k) (Pascal’s triangle). So\n\n<span class="formula">P(bin k) = C(6, k) · (½)⁶</span>\n\nThis distribution is called the [[binomialverteilung]].'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Wie groß ist die Wahrscheinlichkeit, dass eine Kugel im mittleren Fach 3 landet?',
        zh: '一个球落在中间第 3 格的概率是多少？',
        en: 'What is the probability that a ball lands in the middle bin 3?'
      },
      options: [
        { de: '1/7 ≈ 0,14 – es gibt ja 7 Fächer', zh: '1/7 ≈ 0.14——一共有 7 个格子嘛', en: '1/7 ≈ 0.14 – there are 7 bins, after all' },
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '20/64 ≈ 0,31', zh: '20/64 ≈ 0.31', en: '20/64 ≈ 0.31' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['n'] },
      text: {
        de: 'Jetzt wird das Brett nach rechts geneigt: An jedem Nagel springt die Kugel nun mit p = 0,7 nach rechts. Stelle „geneigt“ ein und lass mindestens **2000 Kugeln** laufen.',
        zh: '现在把板子向右倾斜：在每个钉子上，球向右弹的概率变成 p = 0.7。选择“倾斜”，让至少 **2000 个球**落下。',
        en: 'Now the board is tilted to the right: at every peg the ball now bounces right with p = 0.7. Choose “tilted” and let at least **2000 balls** run through.'
      },
      goal: s => s.p === 0.7 && s.balls >= 2000,
      done: {
        de: 'Der Berg rutscht nach rechts und wird schief; am wahrscheinlichsten ist jetzt Fach 4. Im Mittel springt die Kugel n · p = 6 · 0,7 = 4,2-mal nach rechts – das ist der [[erwartungswert]]. Allgemein:\n\n<span class="formula">P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ</span>',
        zh: '小山向右移，而且变歪了；现在最可能的是第 4 格。平均来说，球向右弹 n · p = 6 × 0.7 = 4.2 次——这就是[[erwartungswert]]。一般地：\n\n<span class="formula">P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ</span>',
        en: 'The hill slides to the right and becomes lopsided; bin 4 is now the most probable. On average the ball bounces right n · p = 6 · 0.7 = 4.2 times – that is the [[erwartungswert]]. In general:\n\n<span class="formula">P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ</span>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein gerades Galtonbrett (p = ½) hat 4 Reihen. Wie groß ist die Wahrscheinlichkeit für Fach 2?', zh: '一块竖直的高尔顿板（p = ½）有 4 行。落在第 2 格的概率是多少？', en: 'An upright Galton board (p = ½) has 4 rows. What is the probability of bin 2?' },
          options: [{ de: '1/5', zh: '1/5', en: '1/5' }, { de: '3/8', zh: '3/8', en: '3/8' }, { de: '1/2', zh: '1/2', en: '1/2' }],
          answer: 1,
          explain: { de: 'C(4, 2) = 6 Wege, jeder mit (½)⁴ = 1/16: P = 6/16 = 3/8.', zh: 'C(4, 2) = 6 条路线，每条概率 (½)⁴ = 1/16：P = 6/16 = 3/8。', en: 'C(4, 2) = 6 paths, each with (½)⁴ = 1/16: P = 6/16 = 3/8.' }
        },
        {
          q: { de: 'Wie viele Fächer braucht ein Galtonbrett mit n Reihen?', zh: '有 n 行钉子的高尔顿板需要几个格子？', en: 'How many bins does a Galton board with n rows need?' },
          options: [{ de: 'n', zh: 'n', en: 'n' }, { de: '2n', zh: '2n', en: '2n' }, { de: 'n + 1', zh: 'n + 1', en: 'n + 1' }],
          answer: 2,
          explain: { de: 'Die Zahl der Rechts-Sprünge kann 0, 1, …, n sein – das sind n + 1 Möglichkeiten.', zh: '向右弹的次数可以是 0、1、……、n——一共 n + 1 种可能。', en: 'The number of right bounces can be 0, 1, …, n – that is n + 1 possibilities.' }
        },
        {
          q: { de: 'Ein Brett hat 10 Reihen und p = 0,5. In welchem Fach landen die Kugeln im Mittel?', zh: '一块板有 10 行，p = 0.5。球平均落在第几格？', en: 'A board has 10 rows and p = 0.5. In which bin do the balls land on average?' },
          options: [{ de: 'in Fach 5', zh: '第 5 格', en: 'bin 5' }, { de: 'in Fach 10', zh: '第 10 格', en: 'bin 10' }, { de: 'in Fach 0,5', zh: '第 0.5 格', en: 'bin 0.5' }],
          answer: 0,
          explain: { de: 'Erwartungswert n · p = 10 · 0,5 = 5.', zh: '期望 n · p = 10 × 0.5 = 5。', en: 'Expected value n · p = 10 · 0.5 = 5.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { theory: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Beim [[galtonbrett]] ist jede Kugel ein [[mehrstufig]] mit n Stufen (rechts/links).</li><li>In Fach k führen C(n, k) Wege; jeder hat die Wahrscheinlichkeit pᵏ · (1 − p)ⁿ⁻ᵏ.</li><li>[[binomialverteilung]]: P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ.</li><li>[[erwartungswert]]: n · p. Bei p = ½ ist die Verteilung symmetrisch, sonst schief.</li></ul>',
        zh: '**小结**\n\n<ul><li>在[[galtonbrett]]上，每个球都是一个有 n 步（向右/向左）的[[mehrstufig]]。</li><li>通往第 k 格的路线有 C(n, k) 条；每条的概率是 pᵏ · (1 − p)ⁿ⁻ᵏ。</li><li>[[binomialverteilung]]：P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ。</li><li>[[erwartungswert]]：n · p。p = ½ 时分布对称，否则是偏的。</li></ul>',
        en: '**Summary**\n\n<ul><li>On the [[galtonbrett]] each ball is a [[mehrstufig]] with n stages (right/left).</li><li>C(n, k) paths lead to bin k; each has probability pᵏ · (1 − p)ⁿ⁻ᵏ.</li><li>[[binomialverteilung]]: P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ.</li><li>[[erwartungswert]]: n · p. With p = ½ the distribution is symmetric, otherwise lopsided.</li></ul>'
      }
    }
  ]
});
