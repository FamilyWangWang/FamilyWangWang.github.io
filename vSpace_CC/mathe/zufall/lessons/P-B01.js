/* P-B01 · Laplace-Wahrscheinlichkeit / 古典概型 / Equally likely outcomes */
const LOCK_ALL = ['spin', 'many', 'wheel', 'theory'];
const EVEN = { name: { de: 'gerade Zahl (2 oder 4)', zh: '偶数（2 或 4）', en: 'even number (2 or 4)' }, sectors: [1, 3] };
const ONE = { name: { de: 'die 1', zh: '1', en: 'the 1' }, sectors: [0] };
Lab.lesson({
  id: 'P-B01',
  requires: ['sims/wheel.js', { src: 'sims/wheel3d.js', module: true }],
  sim: () => Sims.wheel3d({ wheel: 'fair4', wheels: ['fair4'] }),
  steps: [
    {
      type: 'explain',
      sim: { wheel: 'fair4', wheels: ['fair4'], event: EVEN, theory: false, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Ein [[gluecksrad]] mit vier gleich großen Feldern 1, 2, 3, 4. Weil die Felder gleich groß sind, ist jedes der vier Ergebnisse gleich wahrscheinlich. Ein Zufallsexperiment mit lauter gleich wahrscheinlichen Ergebnissen heißt [[laplace]]. Dann gilt die Laplace-Regel:\n\n<span class="formula">P(E) = Anzahl der günstigen Ergebnisse : Anzahl aller Ergebnisse</span>',
        zh: '一个[[gluecksrad]]，有四个一样大的格子 1、2、3、4。因为格子一样大，四种结果中每一种的可能性都相同。所有结果可能性都相同的随机试验叫做[[laplace]]。这时可以用古典概型的公式：\n\n<span class="formula">P(E) = 有利结果的个数 ÷ 所有结果的个数</span>',
        en: 'A [[gluecksrad]] with four equal sectors 1, 2, 3, 4. Because the sectors are the same size, each of the four outcomes is equally likely. A chance experiment whose outcomes are all equally likely is called an [[laplace]]. Then the Laplace rule holds:\n\n<span class="formula">P(E) = number of favourable outcomes ÷ number of all outcomes</span>'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie groß ist die Wahrscheinlichkeit, eine gerade Zahl zu drehen?',
        zh: '转到偶数的概率是多少？',
        en: 'What is the probability of spinning an even number?'
      },
      options: [
        { de: '1/4', zh: '1/4', en: '1/4' },
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '2/3', zh: '2/3', en: '2/3' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['wheel', 'theory'] },
      text: {
        de: 'Drehe mindestens **200-mal** (einzeln oder × 10, × 100) und lies die relative Häufigkeit für „gerade Zahl“ ab.',
        zh: '至少转 **200 次**（单次或 × 10、× 100），读出“偶数”的频率。',
        en: 'Spin at least **200 times** (one at a time or × 10, × 100) and read off the relative frequency of “even number”.'
      },
      goal: s => s.wheel === 'fair4' && s.spins >= 200,
      done: {
        de: 'Ungefähr 0,5. Günstig sind 2 der 4 gleich wahrscheinlichen Ergebnisse: P = 2/4 = 1/2.',
        zh: '大约是 0.5。4 种可能性相同的结果中，有利的有 2 种：P = 2/4 = 1/2。',
        en: 'About 0.5. 2 of the 4 equally likely outcomes are favourable: P = 2/4 = 1/2.'
      }
    },
    {
      type: 'predict',
      sim: { wheel: 'unfair', wheels: ['unfair'], event: ONE, locked: LOCK_ALL },
      text: {
        de: 'Jetzt ein anderes Rad mit drei Feldern: Die 1 nimmt die halbe Scheibe ein, die 2 und die 3 je ein Viertel. Tim sagt: „Drei mögliche Zahlen – also ist P(1) = 1/3.“ Was stimmt?',
        zh: '现在换一个有三个格子的转盘：1 占了半个圆，2 和 3 各占四分之一。蒂姆说：“三个可能的数——所以 P(1) = 1/3。”哪个对？',
        en: 'Now a different wheel with three sectors: the 1 takes up half the disc, the 2 and the 3 a quarter each. Tim says: “Three possible numbers – so P(1) = 1/3.” What is true?'
      },
      options: [
        { de: 'Tim hat recht: P(1) = 1/3.', zh: '蒂姆说得对：P(1) = 1/3。', en: 'Tim is right: P(1) = 1/3.' },
        { de: 'P(1) = 1/2', zh: 'P(1) = 1/2', en: 'P(1) = 1/2' },
        { de: 'P(1) = 1/4', zh: 'P(1) = 1/4', en: 'P(1) = 1/4' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['wheel'] },
      text: {
        de: 'Drehe mindestens **500-mal** und schalte dann „Wahrscheinlichkeiten zeigen“ ein.',
        zh: '至少转 **500 次**，然后打开“显示概率”。',
        en: 'Spin at least **500 times** and then switch on “Show probabilities”.'
      },
      goal: s => s.wheel === 'unfair' && s.spins >= 500 && s.theory,
      done: {
        de: 'Die 1 kommt in etwa der Hälfte aller Drehungen: P(1) = 180° : 360° = 1/2. Die Laplace-Regel darf man hier **nicht** anwenden, denn die drei Ergebnisse sind nicht gleich wahrscheinlich. Man kann das Rad aber in vier gleich große Viertel teilen (1, 1, 2, 3) – dann klappt sie wieder: 2 günstige von 4.',
        zh: '大约一半的转动停在 1 上：P(1) = 180° ÷ 360° = 1/2。这里**不能**用古典概型的公式，因为三种结果的可能性不一样。不过可以把转盘分成四个一样大的四分之一（1、1、2、3）——这样公式又能用了：4 种中有 2 种有利。',
        en: 'The 1 comes up in about half of all spins: P(1) = 180° ÷ 360° = 1/2. The Laplace rule must **not** be used here, because the three outcomes are not equally likely. But you can divide the wheel into four equal quarters (1, 1, 2, 3) – then it works again: 2 favourable out of 4.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Aus einem Skatblatt (32 Karten, darunter 4 Asse) zieht man blind eine Karte. Wie groß ist P(Ass)?', zh: '从一副斯卡特牌（32 张，其中 4 张 A）里随便抽一张。抽到 A 的概率是多少？', en: 'You draw a card blindly from a Skat pack (32 cards, 4 of them aces). What is P(ace)?' },
          options: [{ de: '1/4', zh: '1/4', en: '1/4' }, { de: '1/32', zh: '1/32', en: '1/32' }, { de: '1/8', zh: '1/8', en: '1/8' }],
          answer: 2,
          explain: { de: '4 günstige von 32 gleich wahrscheinlichen: 4/32 = 1/8.', zh: '32 种可能性相同的结果中有利的 4 种：4/32 = 1/8。', en: '4 favourable out of 32 equally likely: 4/32 = 1/8.' }
        },
        {
          q: { de: 'Zwei Münzen werden geworfen. Wie groß ist P(zweimal Kopf)?', zh: '同时抛两枚硬币。两枚都正面朝上的概率是多少？', en: 'Two coins are tossed. What is P(two heads)?' },
          options: [{ de: '1/4', zh: '1/4', en: '1/4' }, { de: '1/3 – es gibt 0, 1 oder 2-mal Kopf', zh: '1/3——正面可能出现 0、1 或 2 次', en: '1/3 – there can be 0, 1 or 2 heads' }, { de: '1/2', zh: '1/2', en: '1/2' }],
          answer: 0,
          explain: { de: 'Gleich wahrscheinlich sind KK, KZ, ZK, ZZ – nicht „0, 1, 2-mal Kopf“ (einmal Kopf hat zwei Möglichkeiten). Also 1/4.', zh: '可能性相同的是：正正、正反、反正、反反——而不是“0、1、2 次正面”（一次正面有两种情况）。所以是 1/4。', en: 'The equally likely outcomes are HH, HT, TH, TT – not “0, 1, 2 heads” (one head can happen in two ways). So 1/4.' }
        },
        {
          q: { de: 'Ein Glücksrad hat drei Felder mit je 120°. Ist es ein Laplace-Experiment?', zh: '一个转盘有三个格子，每个 120°。这是古典概型吗？', en: 'A wheel has three sectors of 120° each. Is it an equally likely experiment?' },
          options: [{ de: 'Nein, weil es nur drei Felder sind.', zh: '不是，因为只有三个格子。', en: 'No, because there are only three sectors.' }, { de: 'Ja, alle drei Felder sind gleich groß.', zh: '是，三个格子一样大。', en: 'Yes, all three sectors are the same size.' }, { de: 'Das hängt von den Zahlen auf den Feldern ab.', zh: '这取决于格子上写的数。', en: 'That depends on the numbers on the sectors.' }],
          answer: 1,
          explain: { de: 'Gleiche Winkel → gleiche Wahrscheinlichkeiten, je 1/3.', zh: '角度相同 → 概率相同，各为 1/3。', en: 'Equal angles → equal probabilities, 1/3 each.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { theory: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[laplace]]: alle Ergebnisse gleich wahrscheinlich (fairer Würfel, faire Münze, Rad mit gleich großen Feldern).</li><li>Dann: P(E) = günstige : mögliche Ergebnisse.</li><li>Sind die Ergebnisse nicht gleich wahrscheinlich (ungleiche Felder, Reißzwecke, gezinkter Würfel), gilt die Regel nicht – beim Glücksrad hilft dann der Winkel: P = Winkel : 360°.</li><li>Vorsicht beim Zählen: KZ und ZK sind zwei verschiedene Ergebnisse.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[laplace]]：所有结果的可能性都相同（均匀的骰子、均匀的硬币、格子一样大的转盘）。</li><li>这时：P(E) = 有利结果数 ÷ 所有结果数。</li><li>如果结果的可能性不同（格子不一样大、图钉、做了手脚的骰子），这个公式就不成立——转盘可以用角度来算：P = 角度 ÷ 360°。</li><li>数的时候要小心：正反和反正是两种不同的结果。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[laplace]]: all outcomes equally likely (fair die, fair coin, wheel with equal sectors).</li><li>Then: P(E) = favourable ÷ possible outcomes.</li><li>If the outcomes are not equally likely (unequal sectors, drawing pin, loaded die), the rule does not hold – for a wheel the angle helps: P = angle ÷ 360°.</li><li>Careful when counting: HT and TH are two different outcomes.</li></ul>'
      }
    }
  ]
});
