/* P-D03 · Die Normalverteilung / 正态分布 / The normal distribution */
const LOCK_ALL = ['drop', 'many', 'n', 'p', 'theory', 'normal', 'band'];
Lab.lesson({
  id: 'P-D03',
  requires: ['sims/galton.js', { src: 'sims/galton3d.js', module: true }],
  sim: () => Sims.galton3d({ n: 20, p: 0.5, nd: true }),
  steps: [
    {
      type: 'explain',
      sim: { n: 20, p: 0.5, nd: true, reset: true, theory: false, normal: false, band: false, locked: LOCK_ALL },
      text: {
        de: 'Ein großes [[galtonbrett]] mit 20 Nagelreihen. Jede Kugel springt 20-mal zufällig nach links oder rechts; sie landet in einem der Fächer 0 bis 20.\n\nWie im kleinen Brett ist die Zahl der Rechts-Sprünge binomialverteilt – mit n = 20 und p = ½. Bei so vielen Stufen zeigt sich aber eine besondere Form.',
        zh: '一块有 20 行钉子的大[[galtonbrett]]。每个球随机地向左或向右弹 20 次，落进第 0 到第 20 格中的一格。\n\n和小板子一样，向右弹的次数服从二项分布——n = 20，p = ½。不过步数这么多时，会出现一种特别的形状。',
        en: 'A large [[galtonbrett]] with 20 rows of pegs. Each ball bounces left or right at random 20 times and lands in one of the bins 0 to 20.\n\nAs on the small board, the number of right bounces is binomially distributed – with n = 20 and p = ½. With so many stages, though, a special shape appears.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['n', 'p', 'theory', 'normal', 'band'] },
      text: {
        de: 'Lass mindestens **3000 Kugeln** durchlaufen.',
        zh: '让至少 **3000 个球**落下去。',
        en: 'Let at least **3000 balls** run through.'
      },
      goal: s => s.n === 20 && s.balls >= 3000,
      done: {
        de: 'Eine symmetrische Glocke mit dem Gipfel in Fach 10. Die äußersten Fächer bleiben fast leer: Für das Fach ganz rechts müsste eine Kugel 20-mal hintereinander nach rechts springen – die Wahrscheinlichkeit dafür ist (½)²⁰, weniger als 1 zu einer Million. Ganz links ist es genauso.',
        zh: '一个对称的钟形，顶峰在第 10 格。最外面的格子几乎是空的：要落进最右边的格子，球得连续 20 次弹向右边——概率是 (½)²⁰，不到百万分之一。最左边也一样。',
        en: 'A symmetric bell with its peak in bin 10. The outermost bins stay almost empty: for the bin on the far right a ball would have to bounce to the right 20 times in a row – the probability of that is (½)²⁰, less than one in a million. The same holds on the far left.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['n', 'p', 'band'] },
      text: {
        de: 'Schalte die Gauß-Kurve ein.',
        zh: '打开高斯曲线。',
        en: 'Switch on the Gaussian curve.'
      },
      goal: s => s.normal,
      done: {
        de: 'Die rote Glockenkurve passt sich fast genau an die Säulen an. Sie heißt Gauß-Kurve; die zugehörige Verteilung ist die [[normalverteilung]]. Sie wird von zwei Zahlen bestimmt:\n\n<span class="formula">μ = n · p = 10, σ = √(n · p · (1 − p)) = √5 ≈ 2,24</span>\n\nμ ist der Erwartungswert (der Gipfel), σ die [[standardabweichung]] (wie breit die Glocke ist).',
        zh: '红色的钟形曲线几乎正好贴合柱子。它叫高斯曲线，对应的分布是[[normalverteilung]]。它由两个数决定：\n\n<span class="formula">μ = n · p = 10，σ = √(n · p · (1 − p)) = √5 ≈ 2.24</span>\n\nμ 是期望（顶峰的位置），σ 是[[standardabweichung]]（钟形有多宽）。',
        en: 'The red bell curve fits the bars almost exactly. It is called the Gaussian curve; the distribution is the [[normalverteilung]]. Two numbers determine it:\n\n<span class="formula">μ = n · p = 10, σ = √(n · p · (1 − p)) = √5 ≈ 2.24</span>\n\nμ is the expected value (the peak), σ the [[standardabweichung]] (how wide the bell is).'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Welcher Anteil der Kugeln landet ungefähr im Bereich μ ± 2σ, also zwischen 10 − 4,47 und 10 + 4,47 (Fächer 6 bis 14)?',
        zh: '大约有多少比例的球落在 μ ± 2σ 范围内，也就是 10 − 4.47 到 10 + 4.47 之间（第 6 到第 14 格）？',
        en: 'Roughly what share of the balls lands within μ ± 2σ, i.e. between 10 − 4.47 and 10 + 4.47 (bins 6 to 14)?'
      },
      options: [
        { de: 'etwa die Hälfte', zh: '大约一半', en: 'about half' },
        { de: 'etwa 95 %', zh: '大约 95 %', en: 'about 95 %' },
        { de: 'alle', zh: '全部', en: 'all of them' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['n', 'p'] },
      text: {
        de: 'Schalte den Bereich μ ± 2σ ein und lies den gemessenen Anteil ab.',
        zh: '打开 μ ± 2σ 范围，读出实测的比例。',
        en: 'Switch on the range μ ± 2σ and read off the measured share.'
      },
      goal: s => s.band && s.balls >= 1000,
      done: {
        de: 'Ungefähr 96 % – genau ausgerechnet sind es bei diesem Brett 95,9 %, nach der Gauß-Kurve 95,4 %. Das ist eine Faustregel für normalverteilte Größen: **Im Bereich μ ± 2σ liegen etwa 95 % aller Werte.** (Im Bereich μ ± σ liegen bei der Gauß-Kurve etwa 68 %; bei 20 Reihen sind es wegen der ganzen Fächer noch etwas mehr.)',
        zh: '大约 96 %——对这块板子精确计算是 95.9 %，按高斯曲线是 95.4 %。这是正态分布的一条经验法则：**大约 95 % 的值落在 μ ± 2σ 范围内。**（按高斯曲线，μ ± σ 范围内约有 68 %；20 行钉子的板子因为格子是整数，比例还要稍高一点。）',
        en: 'About 96 % – worked out exactly it is 95.9 % for this board, and 95.4 % by the Gaussian curve. That is a rule of thumb for normally distributed quantities: **about 95 % of all values lie within μ ± 2σ.** (Within μ ± σ the Gaussian curve has about 68 %; with 20 rows it is a little more because the bins are whole numbers.)'
      }
    },
    {
      type: 'explain',
      text: {
        de: 'Normalverteilungen findet man überall, wo sich viele kleine, voneinander unabhängige Zufallseinflüsse addieren – genau wie die vielen Abpraller am Galtonbrett: Körpergrößen, Messfehler, das Gewicht abgepackter Mehlpakete. Deshalb heißt die Gauß-Kurve auch „Glockenkurve des Zufalls“; sie war früher sogar auf dem 10-Mark-Schein abgebildet.',
        zh: '只要有很多微小的、彼此独立的随机因素叠加起来，就会出现正态分布——就像高尔顿板上一次次的弹跳：身高、测量误差、袋装面粉的重量。所以高斯曲线也被称为“偶然的钟形曲线”；它以前甚至印在德国 10 马克的钞票上。',
        en: 'Normal distributions turn up wherever many small, independent random influences add up – just like the many bounces on the Galton board: body heights, measurement errors, the weight of packets of flour. That is why the Gaussian curve is also called the “bell curve of chance”; it was even printed on the old German 10-mark note.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Brett hat 100 Reihen, p = ½. Wie groß sind μ und σ?', zh: '一块板有 100 行，p = ½。μ 和 σ 各是多少？', en: 'A board has 100 rows, p = ½. What are μ and σ?' },
          options: [{ de: 'μ = 50, σ = 25', zh: 'μ = 50，σ = 25', en: 'μ = 50, σ = 25' }, { de: 'μ = 50, σ = 5', zh: 'μ = 50，σ = 5', en: 'μ = 50, σ = 5' }, { de: 'μ = 100, σ = 10', zh: 'μ = 100，σ = 10', en: 'μ = 100, σ = 10' }],
          answer: 1,
          explain: { de: 'μ = 100 · ½ = 50, σ = √(100 · ½ · ½) = √25 = 5. (25 ist σ², die Varianz.)', zh: 'μ = 100 × ½ = 50，σ = √(100 × ½ × ½) = √25 = 5。（25 是 σ²，即方差。）', en: 'μ = 100 · ½ = 50, σ = √(100 · ½ · ½) = √25 = 5. (25 is σ², the variance.)' }
        },
        {
          q: { de: 'In welchem Bereich landen dort etwa 95 % der Kugeln?', zh: '那块板上约 95 % 的球落在哪个范围？', en: 'In which range do about 95 % of the balls land there?' },
          options: [{ de: 'zwischen 45 und 55', zh: '45 到 55 之间', en: 'between 45 and 55' }, { de: 'zwischen 25 und 75', zh: '25 到 75 之间', en: 'between 25 and 75' }, { de: 'zwischen 40 und 60', zh: '40 到 60 之间', en: 'between 40 and 60' }],
          answer: 2,
          explain: { de: 'μ ± 2σ = 50 ± 10.', zh: 'μ ± 2σ = 50 ± 10。', en: 'μ ± 2σ = 50 ± 10.' }
        },
        {
          q: { de: 'Was bewirkt eine größere Standardabweichung σ bei der Gauß-Kurve?', zh: '标准差 σ 变大，高斯曲线会怎样？', en: 'What does a larger standard deviation σ do to the Gaussian curve?' },
          options: [{ de: 'Die Glocke wird breiter und flacher.', zh: '钟形变宽、变矮。', en: 'The bell becomes wider and flatter.' }, { de: 'Der Gipfel wandert nach rechts.', zh: '顶峰向右移。', en: 'The peak moves to the right.' }, { de: 'Die Glocke wird schmaler und höher.', zh: '钟形变窄、变高。', en: 'The bell becomes narrower and taller.' }],
          answer: 0,
          explain: { de: 'σ misst die Breite; die Fläche unter der Kurve bleibt 1, also wird sie dabei flacher. Wo der Gipfel liegt, bestimmt μ.', zh: 'σ 衡量宽度；曲线下的面积始终是 1，所以变宽的同时也变矮。顶峰的位置由 μ 决定。', en: 'σ measures the width; the area under the curve stays 1, so it gets flatter. Where the peak lies is set by μ.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { normal: true, band: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Für große n sieht die Binomialverteilung aus wie die Gauß-Kurve: die [[normalverteilung]].</li><li>μ = n · p (Lage), σ = √(n · p · (1 − p)) ([[standardabweichung]], Breite).</li><li>Faustregel: In μ ± 2σ liegen etwa 95 % der Werte, in μ ± σ etwa 68 %.</li><li>Normalverteilungen entstehen, wenn sich viele kleine Zufallseinflüsse addieren.</li></ul>',
        zh: '**小结**\n\n<ul><li>n 很大时，二项分布看起来就像高斯曲线：[[normalverteilung]]。</li><li>μ = n · p（位置），σ = √(n · p · (1 − p))（[[standardabweichung]]，宽度）。</li><li>经验法则：约 95 % 的值在 μ ± 2σ 内，约 68 % 在 μ ± σ 内。</li><li>许多微小的随机因素叠加时，就会出现正态分布。</li></ul>',
        en: '**Summary**\n\n<ul><li>For large n the binomial distribution looks like the Gaussian curve: the [[normalverteilung]].</li><li>μ = n · p (position), σ = √(n · p · (1 − p)) ([[standardabweichung]], width).</li><li>Rule of thumb: about 95 % of the values lie within μ ± 2σ, about 68 % within μ ± σ.</li><li>Normal distributions arise when many small random influences add up.</li></ul>'
      }
    }
  ]
});
