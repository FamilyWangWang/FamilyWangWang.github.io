/* P-B04 · Urne und Baumdiagramm / 摸球与树状图 / Urns and tree diagrams */
const LOCK_ALL = ['draw', 'many', 'theory', 'mark', 'reset'];
Lab.lesson({
  id: 'P-B04',
  requires: ['sims/urn.js', { src: 'sims/urn3d.js', module: true }],
  sim: () => Sims.urn3d({ r: 3, b: 2, replace: true }),
  steps: [
    {
      type: 'explain',
      sim: { r: 3, b: 2, replace: true, reset: true, theory: false, mark: null, locked: LOCK_ALL },
      text: {
        de: 'In der [[urne]] (dem Glas) liegen 5 gleich große Kugeln: 3 rote und 2 blaue. Man zieht blind eine Kugel, merkt sich die Farbe, **legt sie zurück**, mischt – und zieht noch einmal. Das ist [[mit_zuruecklegen]].\n\nEin Versuch aus mehreren Schritten heißt [[mehrstufig]]. Hier gibt es zwei Stufen und vier mögliche Ergebnisse: RR, RB, BR, BB (R = rot, B = blau; zuerst der 1. Zug).',
        zh: '[[urne]]（玻璃罐）里有 5 个大小相同的球：3 个红的，2 个蓝的。闭着眼摸一个球，记下颜色，**再放回去**，摇匀——然后再摸一次。这叫[[mit_zuruecklegen]]。\n\n由几步组成的试验叫做[[mehrstufig]]。这里有两步，四种可能的结果：RR、RB、BR、BB（R = 红，B = 蓝；先写第 1 次）。',
        en: 'The [[urne]] (the jar) holds 5 balls of the same size: 3 red and 2 blue. You draw a ball blindly, note its colour, **put it back**, mix – and draw again. That is [[mit_zuruecklegen]].\n\nAn experiment made of several steps is a [[mehrstufig]]. Here there are two stages and four possible outcomes: RR, RB, BR, BB (R = red, B = blue; the 1st draw first).'
      }
    },
    {
      type: 'task',
      sim: { locked: ['many', 'theory', 'mark'] },
      text: {
        de: 'Ziehe **10-mal** je zwei Kugeln (Knopf oder Klick auf das Glas). Im [[baumdiagramm]] unten siehst du, welchen Weg jeder Durchgang nimmt, und an den Blättern, wie oft jedes Ergebnis kam.',
        zh: '摸 **10 轮**，每轮摸两个球（用按钮或点击玻璃罐）。下面的[[baumdiagramm]]显示每一轮走的是哪条路径，叶子旁边写着每种结果出现了几次。',
        en: 'Do **10 runs** of two draws each (button or click on the jar). The [[baumdiagramm]] below shows which path each run takes, and at the leaves how often each outcome came up.'
      },
      goal: s => s.runs >= 10,
      done: {
        de: 'Jeder Durchgang ist ein Weg durch den Baum: vom Anfang zur Farbe des 1. Zugs, von dort zur Farbe des 2. Zugs.',
        zh: '每一轮都是穿过树的一条路径：从起点走到第 1 次的颜色，再从那里走到第 2 次的颜色。',
        en: 'Each run is a path through the tree: from the start to the colour of the 1st draw, and from there to the colour of the 2nd draw.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['many', 'mark'] },
      text: {
        de: 'Schalte die Wahrscheinlichkeiten an den Ästen ein. Beim 1. Zug ist P(rot) = 3/5, denn 3 der 5 Kugeln sind rot. Weil zurückgelegt wird, ist es beim 2. Zug wieder genauso.',
        zh: '打开树枝上的概率。第 1 次摸到红球的概率是 3/5，因为 5 个球中有 3 个是红的。因为放回了，第 2 次也完全一样。',
        en: 'Switch on the probabilities on the branches. On the 1st draw P(red) = 3/5, because 3 of the 5 balls are red. Because the ball is put back, the 2nd draw is exactly the same.'
      },
      goal: s => s.theory,
      done: {
        de: 'Jeder Ast trägt seine Wahrscheinlichkeit: rot 3/5, blau 2/5 – auf beiden Stufen. Die Äste, die von einem Punkt ausgehen, ergeben zusammen immer 1.',
        zh: '每根树枝上都标着它的概率：红 3/5，蓝 2/5——两步都一样。从同一个点出发的树枝，概率加起来总是 1。',
        en: 'Each branch carries its probability: red 3/5, blue 2/5 – on both stages. The branches leaving one point always add up to 1.'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Wie groß ist die Wahrscheinlichkeit, **zweimal Rot** zu ziehen (RR)?',
        zh: '**两次都摸到红球**（RR）的概率是多少？',
        en: 'What is the probability of drawing **red twice** (RR)?'
      },
      options: [
        { de: '3/5 + 3/5 = 6/5', zh: '3/5 + 3/5 = 6/5', en: '3/5 + 3/5 = 6/5' },
        { de: '3/5', zh: '3/5', en: '3/5' },
        { de: '3/5 · 3/5 = 9/25', zh: '3/5 × 3/5 = 9/25', en: '3/5 · 3/5 = 9/25' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['mark'] },
      text: {
        de: 'Prüfe es mit vielen Durchgängen: Ziehe, bis es mindestens **2000** sind, und vergleiche die gemessene relative Häufigkeit von RR mit 9/25 = 0,36.',
        zh: '用很多轮来检验：一直摸到至少 **2000** 轮，把 RR 的实测频率和 9/25 = 0.36 比较一下。',
        en: 'Check it with many runs: draw until there are at least **2000**, and compare the measured relative frequency of RR with 9/25 = 0.36.'
      },
      goal: s => s.runs >= 2000,
      done: {
        de: 'Ungefähr 0,36. In etwa 3/5 aller Durchgänge ist die erste Kugel rot – und davon wieder in 3/5 auch die zweite. 3/5 von 3/5 sind 3/5 · 3/5 = 9/25. Das ist die [[pfadregel]]: **Entlang eines Pfades werden die Wahrscheinlichkeiten multipliziert.** (6/5 kann gar keine Wahrscheinlichkeit sein – sie ist größer als 1.)',
        zh: '大约是 0.36。在大约 3/5 的轮次中第一个球是红的——其中又有 3/5 的第二个球也是红的。3/5 的 3/5 就是 3/5 × 3/5 = 9/25。这就是[[pfadregel]]：**沿着一条路径，把概率相乘。**（6/5 根本不可能是概率——它比 1 还大。）',
        en: 'About 0.36. In about 3/5 of all runs the first ball is red – and in 3/5 of those the second one is red as well. 3/5 of 3/5 is 3/5 · 3/5 = 9/25. That is the [[pfadregel]]: **along a path, the probabilities are multiplied.** (6/5 cannot be a probability at all – it is greater than 1.)'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Wie groß ist die Wahrscheinlichkeit, **zwei verschiedene Farben** zu ziehen?',
        zh: '摸到**两种不同颜色**的概率是多少？',
        en: 'What is the probability of drawing **two different colours**?'
      },
      options: [
        { de: '6/25', zh: '6/25', en: '6/25' },
        { de: '12/25', zh: '12/25', en: '12/25' },
        { de: '1/2', zh: '1/2', en: '1/2' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Markiere unten das Ereignis „verschiedene Farben“ und vergleiche Messung und Rechnung.',
        zh: '在下面标出事件“颜色不同”，比较实测值和计算值。',
        en: 'Mark the event “different colours” below and compare measurement and calculation.'
      },
      goal: s => s.seen.includes('mark|mixed'),
      done: {
        de: '„Verschiedene Farben“ besteht aus zwei Pfaden: RB mit 3/5 · 2/5 = 6/25 und BR mit 2/5 · 3/5 = 6/25. Das ist die [[summenregel]]: **Die Wahrscheinlichkeiten der Pfade, die zu einem Ereignis gehören, werden addiert:** 6/25 + 6/25 = 12/25 = 0,48.',
        zh: '“颜色不同”由两条路径组成：RB，3/5 × 2/5 = 6/25；BR，2/5 × 3/5 = 6/25。这就是[[summenregel]]：**属于同一个事件的各条路径的概率相加：** 6/25 + 6/25 = 12/25 = 0.48。',
        en: '“Different colours” consists of two paths: RB with 3/5 · 2/5 = 6/25 and BR with 2/5 · 3/5 = 6/25. That is the [[summenregel]]: **the probabilities of the paths belonging to an event are added:** 6/25 + 6/25 = 12/25 = 0.48.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Gleiche Urne (3 rot, 2 blau), mit Zurücklegen: Wie groß ist P(zweimal Blau)?', zh: '同一个罐子（3 红 2 蓝），有放回：两次都摸到蓝球的概率是多少？', en: 'Same urn (3 red, 2 blue), with replacement: what is P(blue twice)?' },
          options: [{ de: '4/25', zh: '4/25', en: '4/25' }, { de: '4/5', zh: '4/5', en: '4/5' }, { de: '2/25', zh: '2/25', en: '2/25' }],
          answer: 0,
          explain: { de: '2/5 · 2/5 = 4/25 = 0,16.', zh: '2/5 × 2/5 = 4/25 = 0.16。', en: '2/5 · 2/5 = 4/25 = 0.16.' }
        },
        {
          q: { de: 'Was ergibt die Summe der Wahrscheinlichkeiten an allen Blättern eines Baumdiagramms?', zh: '树状图所有叶子上的概率加起来是多少？', en: 'What do the probabilities at all the leaves of a tree diagram add up to?' },
          options: [{ de: 'Das hängt von der Urne ab.', zh: '这取决于罐子里的球。', en: 'That depends on the urn.' }, { de: 'immer 2', zh: '总是 2', en: 'always 2' }, { de: 'immer 1', zh: '总是 1', en: 'always 1' }],
          answer: 2,
          explain: { de: 'Irgendein Ergebnis tritt sicher ein: 9/25 + 6/25 + 6/25 + 4/25 = 25/25 = 1.', zh: '总会出现某一个结果：9/25 + 6/25 + 6/25 + 4/25 = 25/25 = 1。', en: 'Some outcome is certain to happen: 9/25 + 6/25 + 6/25 + 4/25 = 25/25 = 1.' }
        },
        {
          q: { de: 'Eine faire Münze wird zweimal geworfen. Wie groß ist die Wahrscheinlichkeit, mindestens einmal Kopf zu werfen?', zh: '把一枚均匀的硬币掷两次。至少有一次正面朝上的概率是多少？', en: 'A fair coin is tossed twice. What is the probability of getting heads at least once?' },
          options: [{ de: '1/2', zh: '1/2', en: '1/2' }, { de: '3/4', zh: '3/4', en: '3/4' }, { de: '1/4', zh: '1/4', en: '1/4' }],
          answer: 1,
          explain: { de: 'Pfade KK, KZ, ZK je 1/2 · 1/2 = 1/4, zusammen 3/4. Schneller: 1 − P(ZZ) = 1 − 1/4 = 3/4.', zh: '路径“正正”“正反”“反正”各为 1/2 × 1/2 = 1/4，加起来 3/4。更快的方法：1 − P(反反) = 1 − 1/4 = 3/4。', en: 'Paths HH, HT, TH each 1/2 · 1/2 = 1/4, together 3/4. Quicker: 1 − P(TT) = 1 − 1/4 = 3/4.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { theory: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[mehrstufig]] stellt man mit einem [[baumdiagramm]] dar; an jedem Ast steht seine Wahrscheinlichkeit.</li><li>[[pfadregel]]: Entlang eines Pfades multiplizieren.</li><li>[[summenregel]]: Die Pfade eines Ereignisses addieren.</li><li>Die Äste an einem Punkt ergeben zusammen 1, ebenso alle Blätter.</li><li>[[mit_zuruecklegen]]: Auf jeder Stufe gelten dieselben Wahrscheinlichkeiten.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[mehrstufig]]可以用[[baumdiagramm]]表示；每根树枝上标着它的概率。</li><li>[[pfadregel]]：沿路径相乘。</li><li>[[summenregel]]：把属于一个事件的路径相加。</li><li>从一个点出发的树枝加起来是 1，所有叶子加起来也是 1。</li><li>[[mit_zuruecklegen]]：每一步的概率都相同。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[mehrstufig]] is shown with a [[baumdiagramm]]; each branch carries its probability.</li><li>[[pfadregel]]: multiply along a path.</li><li>[[summenregel]]: add the paths belonging to an event.</li><li>The branches at one point add up to 1, and so do all the leaves.</li><li>[[mit_zuruecklegen]]: the probabilities are the same on every stage.</li></ul>'
      }
    }
  ]
});
