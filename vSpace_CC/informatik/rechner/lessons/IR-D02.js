/* IR-D02 · Qubits: Rechnen mit Pfeilen / 量子比特：用箭头计算 / Qubits: calculating with arrows */
Lab.lesson({
  id: 'IR-D02',
  requires: [{ src: 'sims/qubit3d.js', module: true }],
  sim: () => Sims.qubit3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kugel', w: 0, reset: true, locked: ['w', 'mess'] },
      text: {
        de: 'Ein [[bit|Bit]] ist 0 oder 1. Ein **Qubit** ist ein [[qubit|Quantenobjekt]], zum Beispiel ein einzelnes Ion. Seinen Zustand kann man als **Pfeil** auf einer Kugel zeichnen. Oben heißt 0, unten heißt 1. Dazwischen sind alle Richtungen erlaubt.\n\nBeim **Messen** bekommt man trotzdem nur 0 oder 1. Der Pfeil bestimmt, wie wahrscheinlich beides ist.',
        zh: '[[bit|比特]]是 0 或 1。**量子比特**是一种[[qubit|量子对象]]，例如单个离子。它的状态可以画成球面上的一支**箭头**。朝上是 0，朝下是 1，中间的所有方向也都允许。\n\n可是**测量**时只能得到 0 或 1。箭头决定两者各有多大可能。',
        en: 'A [[bit|bit]] is 0 or 1. A **qubit** is a [[qubit|quantum object]], for example a single ion. Its state can be drawn as an **arrow** on a sphere. Up means 0, down means 1. All directions in between are allowed.\n\nIn a **measurement** you still get only 0 or 1. The arrow determines how probable each is.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kugel', w: 60, reset: true },
      text: {
        de: 'Miss bei **90°**, bei **60°** und bei **180°**, jeweils 100-mal mit frisch vorbereiteten Qubits.',
        zh: '分别在 **90°**、**60°** 和 **180°** 测量，每次都用 100 个新准备的量子比特。',
        en: 'Measure at **90°**, at **60°** and at **180°**, 100 times each with freshly prepared qubits.'
      },
      goal: s => ['w:90', 'w:60', 'w:180'].every(x => s.seen.includes(x)),
      done: {
        de: 'Bei 90° kommt 1 in etwa der Hälfte der Fälle, bei 60° etwa in einem Viertel, bei 180° immer. Die Formel lautet P(1) = sin²(Winkel / 2). Ein einzelnes Ergebnis bleibt Zufall, nur die Häufigkeit steht fest.',
        zh: '90° 时约一半得到 1，60° 时约四分之一，180° 时总是 1。公式是 P(1) = sin²(角度 / 2)。单次结果是随机的，只有频率是确定的。',
        en: 'At 90° a 1 comes in about half the cases, at 60° in about a quarter, at 180° always. The formula is P(1) = sin²(angle / 2). A single result remains chance, only the frequency is fixed.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tor', reset: true, locked: ['h', 'x', 'm', 'neu'] },
      text: {
        de: 'Ein Quantencomputer rechnet, indem er Pfeile **dreht und spiegelt**. Solche Schritte heißen Tore. Das **X-Tor** vertauscht 0 und 1. Das **H-Tor** kippt den Pfeil von oben auf den Äquator.\n\nDanach ergäbe eine Messung 0 oder 1 mit je 50 %, wie beim Münzwurf. Ist es also eine Münze?',
        zh: '量子计算机靠**旋转和翻转**箭头来计算，这些步骤叫作门。**X 门**交换 0 和 1。**H 门**把朝上的箭头翻到赤道上。\n\n之后测量，0 和 1 各有 50 % 的可能，就像抛硬币。那它就是一枚硬币吗？',
        en: 'A quantum computer calculates by **turning and reflecting** arrows. Such steps are called gates. The **X gate** swaps 0 and 1. The **H gate** tips the arrow from the top onto the equator.\n\nAfter that a measurement would give 0 or 1 with 50 % each, as in tossing a coin. So is it a coin?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tor', hide: true, reset: true, locked: ['h', 'x', 'm', 'neu'] },
      text: {
        de: 'Eine Münze, die man noch einmal wirft, bleibt zufällig. Das Qubit startet bei 0 und geht **zweimal** durch das H-Tor, ohne Messung dazwischen. Das H-Tor ist eine Spiegelung. Was ergibt die Messung danach?',
        zh: '硬币再抛一次仍是随机的。量子比特从 0 出发，**两次**通过 H 门，中间不测量。H 门是一种镜面反射。之后测量会得到什么？',
        en: 'A coin tossed once more stays random. The qubit starts at 0 and goes through the H gate **twice**, without a measurement in between. The H gate is a reflection. What does the measurement give afterwards?'
      },
      options: [
        { de: 'immer 0', zh: '总是 0', en: 'always 0' },
        { de: '0 oder 1 mit je 50 %', zh: '0 和 1 各 50 %', en: '0 or 1 with 50 % each' },
        { de: 'immer 1', zh: '总是 1', en: 'always 1' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tor', reset: true },
      text: {
        de: 'Prüfe zwei Folgen, jeweils von 0 aus: **H, H** und danach **H, Messen, H**.',
        zh: '检验两种顺序，都从 0 开始：先 **H、H**，再 **H、测量、H**。',
        en: 'Check two sequences, each starting from 0: **H, H** and then **H, measure, H**.'
      },
      goal: s => s.seen.includes('HH') && s.seen.includes('HMH'),
      done: {
        de: 'H und H heben sich auf: Das Qubit steht sicher auf 0. Es war also nie „heimlich schon 0 oder 1“. Misst man dazwischen, springt der Pfeil nach oben oder unten, und nach dem zweiten H ist alles wieder offen. **Messen verändert den Zustand.** Darum darf niemand einem Quantencomputer beim Rechnen zusehen.',
        zh: 'H 和 H 相互抵消：量子比特必定回到 0。所以它并不是“其实早就是 0 或 1”。如果中途测量，箭头就会跳到上面或下面，经过第二个 H 后一切又变得不确定。**测量会改变状态。**因此，量子计算机计算时，谁也不能偷看。',
        en: 'H and H cancel: the qubit is certainly at 0. So it was never “secretly 0 or 1 already”. If you measure in between, the arrow jumps up or down, and after the second H everything is open again. **Measuring changes the state.** That is why nobody may watch a quantum computer while it is calculating.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'suche', k: 0, hide: true, reset: true, locked: ['k'] },
      text: {
        de: 'Eine Suche mit drei Qubits: acht Kisten, in einer liegt der Schatz. **Grovers Verfahren** hebt den Balken der richtigen Kiste Runde für Runde an. Nach einer Runde findet man sie mit 78 %, nach zwei mit 95 %. Und nach **drei**?',
        zh: '用三个量子比特搜索：八个箱子，其中一个藏着宝物。**格罗弗算法**一轮一轮地抬高正确箱子的柱子。一轮后命中率 78 %，两轮后 95 %。**三**轮后呢？',
        en: 'A search with three qubits: eight boxes, one holds the treasure. **Grover’s method** raises the bar of the right box round by round. After one round you find it with 78 %, after two with 95 %. And after **three**?'
      },
      options: [
        { de: 'genau 100 %', zh: '正好 100 %', en: 'exactly 100 %' },
        { de: 'wieder deutlich weniger', zh: '又明显降低', en: 'clearly less again' },
        { de: 'weiterhin 95 %', zh: '仍是 95 %', en: 'still 95 %' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'suche', k: 0, reset: true },
      text: { de: 'Geh die Runden 0 bis 4 durch und finde die beste.', zh: '走过第 0 到 4 轮，找出最好的一轮。', en: 'Go through rounds 0 to 4 and find the best one.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('k:' + i)),
      done: {
        de: 'Zwei Runden sind ideal. Jede Runde **dreht** einen Pfeil um den gleichen Winkel weiter, und wer zu weit dreht, geht am Ziel vorbei. Bei einer Million Kisten genügen rund 785 Runden, wo man sonst im Mittel 500 000 öffnen müsste. Ein Quantencomputer probiert also nicht einfach „alles gleichzeitig“ aus.',
        zh: '两轮最理想。每一轮都把箭头再**转**同样的角度，转过头就错过目标了。一百万个箱子大约只需 785 轮，而普通办法平均要打开 500 000 个。所以量子计算机并不是简单地“同时试遍一切”。',
        en: 'Two rounds are ideal. Every round **turns** an arrow further by the same angle, and whoever turns too far goes past the goal. With a million boxes about 785 rounds are enough, where otherwise you would have to open 500,000 on average. So a quantum computer does not simply try “everything at once”.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Pfeil steht bei 120°. Wie wahrscheinlich ist das Ergebnis 1?',
            zh: '箭头在 120°。得到 1 的概率是多少？',
            en: 'An arrow is at 120°. How probable is the result 1?'
          },
          options: [{ de: '50 %', zh: '50 %', en: '50 %' }, { de: '67 %', zh: '67 %', en: '67 %' }, { de: '75 %', zh: '75 %', en: '75 %' }],
          answer: 2,
          explain: { de: 'sin²(60°) = 0,75', zh: 'sin²(60°) = 0.75', en: 'sin²(60°) = 0.75' }
        },
        {
          q: {
            de: 'Du misst ein Qubit und erhältst 1. Du misst es sofort noch einmal. Was kommt heraus?',
            zh: '你测量一个量子比特，得到 1。马上再测一次，结果是什么？',
            en: 'You measure a qubit and get 1. You measure it again at once. What comes out?'
          },
          options: [
            { de: '0 oder 1 mit je 50 %', zh: '0 和 1 各 50 %', en: '0 or 1 with 50 % each' },
            { de: 'wieder 1', zh: '还是 1', en: '1 again' },
            { de: 'sicher 0', zh: '一定是 0', en: 'certainly 0' }
          ],
          answer: 1,
          explain: { de: 'Nach der ersten Messung zeigt der Pfeil ganz nach unten.', zh: '第一次测量后，箭头完全朝下。', en: 'After the first measurement the arrow points straight down.' }
        },
        {
          q: {
            de: 'Was leistet Grovers Verfahren bei 100-mal so vielen Kisten?',
            zh: '箱子增加到 100 倍时，格罗弗算法会怎样？',
            en: 'What does Grover’s method need with 100 times as many boxes?'
          },
          options: [
            { de: 'etwa 10-mal so viele Runden', zh: '约 10 倍的轮数', en: 'about 10 times as many rounds' },
            { de: 'etwa 100-mal so viele Runden', zh: '约 100 倍的轮数', en: 'about 100 times as many rounds' },
            { de: 'gleich viele Runden', zh: '轮数不变', en: 'the same number of rounds' }
          ],
          answer: 0,
          explain: { de: 'Die Zahl der Runden wächst mit der Wurzel: √100 = 10.', zh: '轮数按平方根增长：√100 = 10。', en: 'The number of rounds grows with the square root: √100 = 10.' }
        }
      ]
    }
  ]
});
