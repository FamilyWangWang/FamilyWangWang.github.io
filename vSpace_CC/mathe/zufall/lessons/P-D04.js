/* P-D04 · Die Irrfahrt / 随机游走 / The random walk */
Lab.lesson({
  id: 'P-D04',
  requires: [{ src: 'sims/walk3d.js', module: true }],
  sim: () => Sims.walk3d({ W: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { W: 1, reset: true, locked: ['W', 'step'] },
      text: {
        de: 'Eine Spielfigur steht auf dem Zahlenstrahl bei 0. Bei jedem Schritt wird eine Münze geworfen: **Kopf – ein Feld nach rechts, Zahl – ein Feld nach links.** Beides ist gleich wahrscheinlich.\n\nSo ein Weg heißt **Irrfahrt** (englisch: random walk). Mit ihr beschreibt man zum Beispiel, wie ein Duftteilchen in der Luft umherstößt oder wie ein Aktienkurs zittert.',
        zh: '一个棋子站在数轴上的 0 处。每走一步都抛一次硬币：**正面——向右一格，反面——向左一格。**两种情况的可能性相同。\n\n这样的路线叫作**随机游走**。例如，空气中气味分子的乱撞、股价的抖动，都可以用它来描述。',
        en: 'A pawn stands on the number line at 0. For every step a coin is tossed: **heads – one square to the right, tails – one square to the left.** Both are equally likely.\n\nSuch a path is called a **random walk**. It describes, for example, how a scent particle bumps around in the air or how a share price jitters.'
      }
    },
    {
      type: 'task',
      sim: { W: 1, fresh: true, locked: ['W'] },
      text: {
        de: 'Lass die Figur mindestens 30 Schritte gehen. Beobachte ihren Weg im Graphen.',
        zh: '让棋子至少走 30 步。在图像中观察它的路径。',
        en: 'Let the pawn take at least 30 steps. Watch its path in the graph.'
      },
      goal: s => s.seen.includes('w1:30'),
      done: {
        de: 'Ein Zickzack ohne Plan: Mal läuft die Figur lange in eine Richtung, mal pendelt sie um die 0. Wo sie nach 30 Schritten steht, lässt sich nicht vorhersagen – aber für **viele** Wanderer gibt es eine Regel.',
        zh: '毫无规律的折线：有时棋子朝一个方向走了很久，有时在 0 附近来回摆动。走 30 步后它在哪里，没法预测——但对**很多**游走者来说，有一条规律。',
        en: 'A zigzag without a plan: sometimes the pawn runs a long way in one direction, sometimes it swings around 0. Where it stands after 30 steps cannot be predicted – but for **many** walkers there is a rule.'
      }
    },
    {
      type: 'predict',
      sim: { W: 200, fresh: true, locked: ['W', 'step'] },
      text: {
        de: '200 Wanderer starten bei 0 und gehen je 100 Schritte. Wie weit sind sie dann **typischerweise** vom Start entfernt?',
        zh: '200 个游走者从 0 出发，各走 100 步。这时他们离起点**通常**有多远？',
        en: '200 walkers start at 0 and each take 100 steps. How far from the start are they **typically** then?'
      },
      options: [
        { de: 'etwa 1 Feld – die Schritte heben sich fast auf', zh: '大约 1 格——左右几乎抵消', en: 'about 1 square – the steps almost cancel' },
        { de: 'etwa 10 Felder', zh: '大约 10 格', en: 'about 10 squares' },
        { de: 'etwa 50 Felder', zh: '大约 50 格', en: 'about 50 squares' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { W: 200, fresh: true, locked: ['W'] },
      text: {
        de: 'Lass alle 200 Wanderer mindestens 100 Schritte gehen. Die Spielsteine stapeln sich dort, wo die Wanderer stehen.',
        zh: '让 200 个游走者都至少走 100 步。棋子在游走者所在的位置叠起来。',
        en: 'Let all 200 walkers take at least 100 steps. The tokens pile up where the walkers stand.'
      },
      goal: s => s.seen.includes('w200:100'),
      done: {
        de: 'Der **Mittelwert** bleibt nahe 0 – nach links und nach rechts geht es gleich oft. Aber die Wanderer haben sich verteilt: Der typische Abstand √(Mittel von x²) liegt bei etwa **10 = √100**. Die Stapel bilden eine Glocke – wie beim Galtonbrett.\n\nÜbrigens: Nach einer geraden Zahl von Schritten steht jeder auf einer geraden Zahl.',
        zh: '**平均值**仍然接近 0——向左和向右的次数一样多。但游走者已经散开了：典型距离 √(x² 的平均) 大约是 **10 = √100**。棋子堆成一个钟形——就像高尔顿板一样。\n\n顺便说一句：走了偶数步之后，每个人都站在偶数上。',
        en: 'The **mean** stays near 0 – left and right happen equally often. But the walkers have spread out: the typical distance √(mean of x²) is about **10 = √100**. The piles form a bell – as on the Galton board.\n\nBy the way: after an even number of steps everyone stands on an even number.'
      }
    },
    {
      type: 'explain',
      sim: { W: 200, locked: ['W'] },
      text: {
        de: 'Warum √n? Die Position ist die Summe von n Schritten +1 oder −1. Jeder Schritt hat den Mittelwert 0 und das Quadrat 1. Bei der Summe addieren sich die **Varianzen**: Var(x) = n · 1 = n. Die Standardabweichung, also der typische Abstand, ist **σ = √n**.\n\nZählt man die Schritte nach rechts (R), ist R binomialverteilt mit p = ½ – genau wie die Kugel im Galtonbrett. Die Position ist x = R − (n − R) = 2R − n.',
        zh: '为什么是 √n？位置是 n 个 +1 或 −1 步的和。每一步的平均值是 0，平方是 1。求和时**方差**相加：Var(x) = n · 1 = n。标准差，也就是典型距离，是 **σ = √n**。\n\n如果数一数向右走的步数 R，R 服从 p = ½ 的二项分布——和高尔顿板上的小球完全一样。位置是 x = R − (n − R) = 2R − n。',
        en: 'Why √n? The position is the sum of n steps of +1 or −1. Every step has the mean 0 and the square 1. For the sum the **variances** add up: Var(x) = n · 1 = n. The standard deviation, i.e. the typical distance, is **σ = √n**.\n\nCounting the steps to the right (R), R is binomially distributed with p = ½ – just like the ball on the Galton board. The position is x = R − (n − R) = 2R − n.'
      }
    },
    {
      type: 'predict',
      sim: { W: 200, locked: ['W', 'step'] },
      text: {
        de: 'Jetzt gehen die Wanderer weiter bis 400 Schritte – viermal so viele wie vorher. Wie groß wird der typische Abstand?',
        zh: '现在游走者继续走到 400 步——是原来的四倍。典型距离会变成多少？',
        en: 'Now the walkers continue to 400 steps – four times as many as before. How large does the typical distance become?'
      },
      options: [
        { de: 'etwa 20', zh: '大约 20', en: 'about 20' },
        { de: 'etwa 40', zh: '大约 40', en: 'about 40' },
        { de: 'etwa 400', zh: '大约 400', en: 'about 400' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { W: 200, locked: ['W'] },
      text: {
        de: 'Lass die Wanderer weitergehen, bis sie 400 Schritte gemacht haben.',
        zh: '让游走者继续走，直到走满 400 步。',
        en: 'Let the walkers keep going until they have taken 400 steps.'
      },
      goal: s => s.seen.includes('w200:400'),
      done: {
        de: 'Der typische Abstand ist jetzt etwa **20 = √400**: viermal so viele Schritte, nur doppelt so weit. Wer ziellos umherirrt, kommt langsam voran – deshalb verteilt sich ein Duft in ruhiger Luft so langsam.',
        zh: '现在典型距离大约是 **20 = √400**：步数是四倍，距离只变成两倍。漫无目的地乱走，前进得很慢——所以在静止的空气里，气味扩散得那么慢。',
        en: 'The typical distance is now about **20 = √400**: four times as many steps, only twice as far. Wandering without a goal makes slow progress – that is why a scent spreads so slowly in still air.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie weit ist ein Wanderer nach 2500 Schritten typischerweise vom Start entfernt?', zh: '走了 2500 步后，游走者通常离起点多远？', en: 'How far from the start is a walker typically after 2500 steps?' },
          options: [{ de: 'etwa 50', zh: '大约 50', en: 'about 50' }, { de: 'etwa 250', zh: '大约 250', en: 'about 250' }, { de: 'etwa 1250', zh: '大约 1250', en: 'about 1250' }],
          answer: 0,
          explain: { de: 'σ = √2500 = 50.', zh: '典型距离 σ = √2500 = 50。', en: 'σ = √2500 = 50.' }
        },
        {
          q: { de: 'Kann ein Wanderer nach genau 7 Schritten bei 0 stehen?', zh: '游走者恰好走 7 步后，可能站在 0 处吗？', en: 'Can a walker stand at 0 after exactly 7 steps?' },
          options: [{ de: 'Ja, mit der Wahrscheinlichkeit ½.', zh: '可能，概率是 ½。', en: 'Yes, with the probability ½.' }, { de: 'Nein – nach 7 Schritten ist die Position immer ungerade.', zh: '不可能——走 7 步后位置总是奇数。', en: 'No – after 7 steps the position is always odd.' }, { de: 'Ja, aber nur selten.', zh: '可能，但很少见。', en: 'Yes, but only rarely.' }],
          answer: 1,
          explain: { de: 'x = 2R − 7 ist immer ungerade. Zur 0 kommt man nur nach einer geraden Zahl von Schritten zurück.', zh: 'x = 2R − 7 总是奇数。只有走了偶数步才可能回到 0。', en: 'x = 2R − 7 is always odd. You can only return to 0 after an even number of steps.' }
        },
        {
          q: { de: 'Wie groß ist die Wahrscheinlichkeit, nach 2 Schritten wieder bei 0 zu stehen?', zh: '走 2 步后又回到 0 的概率是多少？', en: 'What is the probability of standing at 0 again after 2 steps?' },
          options: [{ de: '¼', zh: '¼', en: '¼' }, { de: '½', zh: '½', en: '½' }, { de: '¾', zh: '¾', en: '¾' }],
          answer: 1,
          explain: { de: 'Von den 4 gleich wahrscheinlichen Wegen RR, RL, LR, LL führen RL und LR zurück zur 0: 2/4 = ½.', zh: '4 种同样可能的走法 RR、RL、LR、LL 中，RL 和 LR 回到 0：2/4 = ½。', en: 'Of the 4 equally likely paths RR, RL, LR, LL, the paths RL and LR lead back to 0: 2/4 = ½.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { W: 200, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Irrfahrt: bei jedem Schritt zufällig +1 oder −1.</li><li>Der Mittelwert vieler Wanderer bleibt bei 0.</li><li>Der typische Abstand wächst wie √n: viermal so viele Schritte – doppelt so weit.</li><li>Die Anzahl der Rechtsschritte ist binomialverteilt; die Verteilung der Wanderer wird glockenförmig.</li></ul>',
        zh: '**小结**\n\n<ul><li>随机游走：每一步随机地 +1 或 −1。</li><li>很多游走者的平均值保持在 0。</li><li>典型距离按 √n 增长：步数变为四倍——距离变为两倍。</li><li>向右的步数服从二项分布；游走者的分布呈钟形。</li></ul>',
        en: '**Summary**\n\n<ul><li>Random walk: every step randomly +1 or −1.</li><li>The mean of many walkers stays at 0.</li><li>The typical distance grows like √n: four times as many steps – twice as far.</li><li>The number of steps to the right is binomial; the distribution of the walkers becomes bell-shaped.</li></ul>'
      }
    }
  ]
});
