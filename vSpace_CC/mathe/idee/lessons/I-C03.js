/* I-C03 · Unendlich viele Teile, endliche Summe / 无穷多块，有限的和 / Infinitely many pieces, a finite sum */
Lab.lesson({
  id: 'I-C03',
  requires: ['sims/series.js', { src: 'sims/series3d.js', module: true }],
  sim: () => Sims.series3d({ mode: 'half' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'half', k: 0, L: 1, reset: true, locked: ['mode', 'k', 'L'] },
      text: {
        de: 'Auf dem Tisch steht ein leerer Glaswürfel mit dem Volumen 1. Wir füllen ihn nach einer festen Regel: Jedes neue Stück füllt **die Hälfte von dem, was noch leer ist**. Das erste Stück ist ½, das zweite ¼, das dritte ⅛ …',
        zh: '桌上放着一个体积为 1 的空玻璃正方体。我们按一个固定规则来填：每一块新的都填满**还空着的部分的一半**。第一块是 ½，第二块是 ¼，第三块是 ⅛……',
        en: 'On the table stands an empty glass cube with volume 1. We fill it by a fixed rule: each new piece fills **half of what is still empty**. The first piece is ½, the second ¼, the third ⅛ …'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Man macht unendlich lange weiter. Was ergibt die [[unendliche_summe]] ½ + ¼ + ⅛ + 1/16 + …?',
        zh: '一直无限地做下去。[[unendliche_summe]] ½ + ¼ + ⅛ + 1/16 + … 等于多少？',
        en: 'You go on forever. What is the [[unendliche_summe]] ½ + ¼ + ⅛ + 1/16 + …?'
      },
      options: [
        { de: 'unendlich viel – es sind ja unendlich viele Stücke', zh: '无穷大——毕竟有无穷多块', en: 'infinitely much – there are infinitely many pieces, after all' },
        { de: 'genau 1', zh: '正好是 1', en: 'exactly 1' },
        { de: 'genau 2', zh: '正好是 2', en: 'exactly 2' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'L'] },
      text: {
        de: 'Lege Stück für Stück hinein, bis mindestens **8 Stücke** im Würfel sind. Beobachte, wie viel jeweils noch fehlt.',
        zh: '一块一块地放进去，直到正方体里至少有 **8 块**。观察每次还差多少。',
        en: 'Put in piece after piece until there are at least **8 pieces** in the cube. Watch how much is still missing each time.'
      },
      goal: s => s.mode === 'half' && s.seen.includes('half8'),
      done: {
        de: 'Nach k Stücken fehlt genau 1/2^k: nach 8 Stücken nur noch 1/256, nach 10 Stücken 1/1024. Die Summe ist **1 − 1/2^k** – nie ganz 1, aber beliebig nah daran.',
        zh: '放了 k 块以后，正好还差 1/2^k：8 块后只差 1/256，10 块后只差 1/1024。和是 **1 − 1/2^k**——永远不完全等于 1，但可以任意接近。',
        en: 'After k pieces exactly 1/2^k is missing: after 8 pieces only 1/256, after 10 pieces 1/1024. The sum is **1 − 1/2^k** – never quite 1, but as close as you like.'
      }
    },
    {
      type: 'explain',
      text: {
        de: 'Nenne eine noch so kleine Lücke – zum Beispiel ein Millionstel. Ab 20 Stücken ist die Lücke kleiner (1/2²⁰ ≈ 0,000001). Wenn die Teilsummen irgendwann näher an 1 liegen als jede vorgegebene Lücke – und von da an auch so nah bleiben –, sagt man: Der [[grenzwert]] ist 1. Genau so ist der Wert einer unendlichen Summe festgelegt:\n\n<span class="formula">½ + ¼ + ⅛ + … = 1</span>\n\nDeshalb ist auch 0,999… = 1: Das ist die unendliche Summe 9/10 + 9/100 + 9/1000 + …, und auch dort fehlt nach k Stellen nur 1/10^k.',
        zh: '随便说一个多小的缺口——比如百万分之一。放到 20 块以后，缺口就更小了（1/2²⁰ ≈ 0.000001）。如果部分和终将比任意给定的缺口更接近 1——并且从此一直这么接近——就说它的[[grenzwert]]是 1。无穷级数的值正是这样定义的：\n\n<span class="formula">½ + ¼ + ⅛ + … = 1</span>\n\n所以 0.999… = 1：它就是无穷级数 9/10 + 9/100 + 9/1000 + …，取 k 位之后也只差 1/10^k。',
        en: 'Name a gap as small as you like – say one millionth. From 20 pieces on the gap is smaller (1/2²⁰ ≈ 0.000001). If the partial sums eventually come closer to 1 than any given gap – and stay that close from then on – we say: the [[grenzwert]] is 1. That is exactly how the value of an infinite sum is defined:\n\n<span class="formula">½ + ¼ + ⅛ + … = 1</span>\n\nThat is why 0.999… = 1 as well: it is the infinite sum 9/10 + 9/100 + 9/1000 + …, and there too only 1/10^k is missing after k digits.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'eighth', L: 1, locked: ['mode', 'k'] },
      text: {
        de: 'Ein zweiter Versuch: Der Würfel wird in 8 kleine Würfel geteilt. Sieben davon bekommen je eine Farbe, der achte (vorne oben rechts) wird wieder in 8 geteilt – und so weiter. Erhöhe auf **mindestens 3 Stufen**.',
        zh: '第二个实验：把正方体分成 8 个小正方体。其中七个各涂一种颜色，第八个（右上前方那个）再分成 8 个——如此继续。把层数加到**至少 3 层**。',
        en: 'A second experiment: the cube is split into 8 small cubes. Seven of them get one colour each, the eighth (top right at the front) is split into 8 again – and so on. Go up to **at least 3 levels**.'
      },
      goal: s => s.mode === 'eighth' && s.seen.includes('eighth3'),
      done: {
        de: 'Jede Farbe bekommt auf jeder Stufe gleich viel: 1/8 + 1/64 + 1/512 + … Die sieben Farben teilen sich am Ende den ganzen Würfel – der offene Rest schrumpft auf nichts. Also hat jede Farbe genau ein Siebtel:\n\n<span class="formula">1/8 + 1/64 + 1/512 + … = 1/7</span>\n\nMan muss dafür nichts ausrechnen – die Symmetrie verrät es.',
        zh: '每一层每种颜色得到的都一样多：1/8 + 1/64 + 1/512 + …最后七种颜色分掉了整个正方体——剩下的空缺缩小到没有。所以每种颜色正好占七分之一：\n\n<span class="formula">1/8 + 1/64 + 1/512 + … = 1/7</span>\n\n根本不用计算——对称性已经告诉我们答案。',
        en: 'On every level each colour gets the same amount: 1/8 + 1/64 + 1/512 + … In the end the seven colours share the whole cube – the open rest shrinks to nothing. So each colour has exactly one seventh:\n\n<span class="formula">1/8 + 1/64 + 1/512 + … = 1/7</span>\n\nNo calculation needed – the symmetry gives it away.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Dasselbe in der Ebene: Ein Quadrat wird in 4 Teile geteilt, drei bekommen je eine Farbe, das vierte wird wieder geviertelt. Wie viel ergibt ¼ + 1/16 + 1/64 + …?',
        zh: '在平面上做同样的事：把正方形分成 4 份，三份各涂一种颜色，第四份再分成四份。¼ + 1/16 + 1/64 + … 等于多少？',
        en: 'The same in the plane: a square is split into 4 parts, three get one colour each, the fourth is quartered again. What is ¼ + 1/16 + 1/64 + …?'
      },
      options: [
        { de: '¼', zh: '¼', en: '¼' },
        { de: '½', zh: '½', en: '½' },
        { de: '⅓', zh: '⅓', en: '⅓' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      text: {
        de: 'Drei Farben teilen sich das ganze Quadrat gleichmäßig, also bekommt jede ⅓: **¼ + 1/16 + 1/64 + … = ⅓**.\n\nAber Vorsicht: Nicht jede unendliche Summe bleibt endlich. 1 + ½ + ⅓ + ¼ + ⅕ + … wächst über jede Grenze, obwohl die Summanden immer kleiner werden – sie werden nur nicht schnell genug kleiner. Bei ½ + ¼ + ⅛ + … halbiert sich jeder Summand, und das reicht.',
        zh: '三种颜色平分整个正方形，所以每种颜色占 ⅓：**¼ + 1/16 + 1/64 + … = ⅓**。\n\n但要小心：并不是每个无穷级数都有有限的和。1 + ½ + ⅓ + ¼ + ⅕ + … 会超过任何界限，虽然加数越来越小——只是变小得不够快。而 ½ + ¼ + ⅛ + … 每一项都减半，这就够了。',
        en: 'Three colours share the whole square equally, so each gets ⅓: **¼ + 1/16 + 1/64 + … = ⅓**.\n\nBut careful: not every infinite sum stays finite. 1 + ½ + ⅓ + ¼ + ⅕ + … grows beyond every bound, although the terms keep getting smaller – they just do not shrink fast enough. In ½ + ¼ + ⅛ + … every term halves, and that is enough.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Zahl ist 0,999… (unendlich viele Neunen)?', zh: '0.999…（无限个 9）是哪个数？', en: 'Which number is 0.999… (infinitely many nines)?' },
          options: [{ de: 'eine Zahl knapp unter 1', zh: '一个比 1 小一点点的数', en: 'a number just below 1' }, { de: 'genau 1', zh: '正好是 1', en: 'exactly 1' }, { de: 'keine Zahl', zh: '不是一个数', en: 'not a number' }],
          answer: 1,
          explain: { de: '0,999… = 9/10 + 9/100 + …; nach k Stellen fehlt 1/10^k, und diese Lücke wird kleiner als jede positive Zahl. Der Grenzwert ist 1 – eine Zahl „knapp unter 1“ müsste einen festen Abstand zu 1 haben.', zh: '0.999… = 9/10 + 9/100 + …；取 k 位后还差 1/10^k，这个缺口会比任何正数都小。极限是 1——"比 1 小一点点"的数必须和 1 有一个固定的差距。', en: '0.999… = 9/10 + 9/100 + …; after k digits 1/10^k is missing, and that gap becomes smaller than any positive number. The limit is 1 – a number “just below 1” would have to keep a fixed distance from 1.' }
        },
        {
          q: { de: 'Wie viel fehlt nach 10 Stücken im Halbierungs-Würfel noch?', zh: '在"每次填一半"的正方体里放了 10 块以后，还差多少？', en: 'How much is still missing in the halving cube after 10 pieces?' },
          options: [{ de: '1/10', zh: '1/10', en: '1/10' }, { de: '1/20', zh: '1/20', en: '1/20' }, { de: '1/1024', zh: '1/1024', en: '1/1024' }],
          answer: 2,
          explain: { de: 'Jedes Stück halbiert die Lücke: 1/2^10 = 1/1024.', zh: '每放一块，缺口就减半：1/2^10 = 1/1024。', en: 'Every piece halves the gap: 1/2^10 = 1/1024.' }
        },
        {
          q: { de: 'Ein Stab wird gedrittelt: Ein Drittel wird blau, eins rot, das letzte Drittel wird wieder gedrittelt, und so weiter. Wie viel des Stabs wird am Ende blau?', zh: '把一根棒分成三等份：一份涂蓝，一份涂红，最后一份再分成三份，如此继续。最后棒的多少是蓝色的？', en: 'A rod is cut into thirds: one third becomes blue, one red, the last third is cut into thirds again, and so on. How much of the rod ends up blue?' },
          options: [{ de: '⅓', zh: '⅓', en: '⅓' }, { de: '½', zh: '½', en: '½' }, { de: '⅔', zh: '⅔', en: '⅔' }],
          answer: 1,
          explain: { de: 'Blau und Rot bekommen auf jeder Stufe gleich viel und teilen sich am Ende den ganzen Stab: jede Farbe ½. Als Summe: ⅓ + 1/9 + 1/27 + … = ½.', zh: '每一层蓝色和红色得到的一样多，最后两种颜色平分整根棒：各占 ½。写成和：⅓ + 1/9 + 1/27 + … = ½。', en: 'Blue and red get the same on every level and in the end share the whole rod: each colour ½. As a sum: ⅓ + 1/9 + 1/27 + … = ½.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Unendlich viele Summanden können eine endliche Summe ergeben, wenn sie schnell genug kleiner werden.</li><li>½ + ¼ + ⅛ + … = 1: Nach k Stücken fehlt 1/2^k, und das wird kleiner als jede Lücke, die man nennt – der [[grenzwert]] ist 1.</li><li>0,999… = 1 aus demselben Grund.</li><li>Symmetrie hilft: 1/8 + 1/64 + … = 1/7 und ¼ + 1/16 + … = ⅓, weil sich 7 bzw. 3 Farben das Ganze gleichmäßig teilen.</li><li>1 + ½ + ⅓ + ¼ + … dagegen wächst über jede Grenze.</li></ul>',
        zh: '**小结**\n\n<ul><li>无穷多个加数的和可以是有限的——只要它们变小得足够快。</li><li>½ + ¼ + ⅛ + … = 1：放 k 块以后还差 1/2^k，它会比你说出的任何缺口都小——[[grenzwert]]是 1。</li><li>同样的道理，0.999… = 1。</li><li>对称性很有用：1/8 + 1/64 + … = 1/7，¼ + 1/16 + … = ⅓，因为 7 种或 3 种颜色平分了整体。</li><li>而 1 + ½ + ⅓ + ¼ + … 会超过任何界限。</li></ul>',
        en: '**Summary**\n\n<ul><li>Infinitely many terms can have a finite sum if they shrink fast enough.</li><li>½ + ¼ + ⅛ + … = 1: after k pieces 1/2^k is missing, and that becomes smaller than any gap you name – the [[grenzwert]] is 1.</li><li>0.999… = 1 for the same reason.</li><li>Symmetry helps: 1/8 + 1/64 + … = 1/7 and ¼ + 1/16 + … = ⅓, because 7 or 3 colours share the whole equally.</li><li>1 + ½ + ⅓ + ¼ + …, on the other hand, grows beyond every bound.</li></ul>'
      }
    }
  ]
});
