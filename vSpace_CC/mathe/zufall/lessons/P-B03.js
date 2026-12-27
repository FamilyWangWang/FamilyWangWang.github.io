/* P-B03 · Zwei Würfel: die Augensumme / 两个骰子：点数之和 / Two dice: the sum */
const LOCK_ALL = ['throw', 'many', 'mark', 'theory', 'reset'];
Lab.lesson({
  id: 'P-B03',
  requires: ['sims/dice.js', { src: 'sims/dice3d.js', module: true }],
  sim: () => Sims.dice3d({}),
  steps: [
    {
      type: 'explain',
      sim: { reset: true, theory: false, mark: null, locked: LOCK_ALL },
      text: {
        de: 'Im Würfelbrett liegen zwei faire Spielwürfel: ein roter und ein blauer. Man wirft beide zugleich und zählt die Augen zusammen – das ist die [[augensumme]].\n\nDie kleinste mögliche Augensumme ist 1 + 1 = 2, die größte 6 + 6 = 12. Es gibt also 11 verschiedene Augensummen.',
        zh: '骰子盘里有两个均匀的骰子：一个红色，一个蓝色。同时掷这两个骰子，把点数加起来——这就是[[augensumme]]。\n\n最小的点数之和是 1 + 1 = 2，最大的是 6 + 6 = 12。所以一共有 11 种不同的点数之和。',
        en: 'The dice tray holds two fair dice: a red one and a blue one. You throw both together and add up the spots – that is the [[augensumme]].\n\nThe smallest possible sum is 1 + 1 = 2, the largest 6 + 6 = 12. So there are 11 different sums.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Man wirft die beiden Würfel sehr oft – tausende Male. Welche Augensumme kommt dabei am häufigsten vor?',
        zh: '把两个骰子掷很多很多次——几千次。哪个点数之和出现得最多？',
        en: 'You throw the two dice very often – thousands of times. Which sum comes up most often?'
      },
      options: [
        { de: 'Keine: Alle Augensummen von 2 bis 12 kommen ungefähr gleich oft vor.', zh: '没有：2 到 12 的点数之和出现的次数差不多一样。', en: 'None: all sums from 2 to 12 come up about equally often.' },
        { de: 'Die 7.', zh: '7。', en: 'The 7.' },
        { de: 'Die 12 – die 6 ist ja die höchste Zahl.', zh: '12——因为 6 是最大的数。', en: 'The 12 – after all, 6 is the highest number.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['many', 'mark', 'theory'] },
      text: {
        de: 'Wirf die Würfel **20-mal** einzeln (Knopf oder Klick auf die Würfel). Beobachte die Säulen der [[rel_haeufigkeit|relativen Häufigkeit]]: Anzahl einer Augensumme geteilt durch die Zahl aller Würfe.',
        zh: '一次一次地掷 **20 次**（用按钮或点击骰子）。观察[[rel_haeufigkeit]]的柱子：某个点数之和出现的次数除以总的投掷次数。',
        en: 'Throw the dice **20 times**, one throw at a time (button or click on the dice). Watch the bars of the [[rel_haeufigkeit]]: how often a sum came up divided by the number of all throws.'
      },
      goal: s => s.total >= 20,
      done: {
        de: 'Nach 20 Würfen sehen die Säulen noch ziemlich zufällig aus – vielleicht ist die 7 vorne, vielleicht nicht. Bei so wenigen Würfen kann man noch nichts sicher sagen.',
        zh: '掷了 20 次以后，柱子看起来还相当乱——7 也许领先，也许没有。次数这么少，还什么都不能肯定。',
        en: 'After 20 throws the bars still look rather random – maybe the 7 is ahead, maybe not. With so few throws nothing is certain yet.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mark', 'theory'] },
      text: {
        de: 'Jetzt im Schnelldurchlauf: Wirf so lange (× 100, × 1000), bis es mindestens **1000 Würfe** sind.',
        zh: '现在快进：用 × 100、× 1000 一直掷，直到至少 **1000 次**。',
        en: 'Now fast-forward: keep throwing (× 100, × 1000) until there are at least **1000 throws**.'
      },
      goal: s => s.total >= 1000,
      done: {
        de: 'Die Säulen bilden ungefähr ein Dach: Die 7 ist meist am häufigsten (etwa jeder sechste Wurf), nach außen werden die Säulen kleiner – mit kleinen Zufallsschwankungen. Die 2 und die 12 kommen nur selten vor – jeweils nur etwa in einem von 36 Würfen.',
        zh: '柱子大致排成一个屋顶的形状：7 通常出现得最多（大约每六次一次），向两边柱子逐渐变矮——会有一些小的随机波动。2 和 12 很少出现——各自大约 36 次才有一次。',
        en: 'The bars roughly form a roof: 7 is usually the most frequent (about one throw in six), and the bars shrink towards both ends – with small random fluctuations. 2 and 12 are rare – each only about once in 36 throws.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['theory'] },
      text: {
        de: 'Warum? In der Tabelle stehen alle 36 [[ergebnis]]se: rot ist die Zeile, blau die Spalte. Weil beide Würfel fair sind, ist jedes dieser 36 Ergebnisse gleich wahrscheinlich. Markiere die Augensumme **7** (Klick auf ihre Säule oder auf ein Feld mit 7).',
        zh: '为什么？表格里列出了全部 36 种[[ergebnis]]：行是红色骰子，列是蓝色骰子。因为两个骰子都是均匀的，这 36 种结果中的每一种可能性都相同。标出点数之和 **7**（点击它的柱子，或者表格里写着 7 的一格）。',
        en: 'Why? The table lists all 36 [[ergebnis]]s: red is the row, blue the column. Because both dice are fair, each of these 36 results is equally likely. Mark the sum **7** (click its bar or a cell showing 7).'
      },
      goal: s => s.seen.includes('mark|7'),
      done: {
        de: 'Die 7 kann auf 6 Arten entstehen: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. Das sind 6 der 36 gleich wahrscheinlichen Ergebnisse:\n\n<span class="formula">P(Augensumme 7) = 6/36 = 1/6 ≈ 0,167</span>\n\nDie 2 entsteht nur als 1+1, also P = 1/36. Die Ergebnisse (rot, blau) sind gleich wahrscheinlich – die Augensummen nicht. Ein Versuch mit lauter gleich wahrscheinlichen Ergebnissen heißt [[laplace]].',
        zh: '7 可以有 6 种方式得到：1+6、2+5、3+4、4+3、5+2、6+1。这是 36 种可能性相同的结果中的 6 种：\n\n<span class="formula">P(点数之和为 7) = 6/36 = 1/6 ≈ 0.167</span>\n\n2 只能由 1+1 得到，所以 P = 1/36。（红，蓝）这些结果的可能性相同——点数之和的可能性却不同。所有结果可能性都相同的试验叫做[[laplace]]。',
        en: 'A 7 can come about in 6 ways: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. Those are 6 of the 36 equally likely results:\n\n<span class="formula">P(sum 7) = 6/36 = 1/6 ≈ 0.167</span>\n\nA 2 only comes from 1+1, so P = 1/36. The results (red, blue) are equally likely – the sums are not. An experiment whose results are all equally likely is called an [[laplace]].'
      }
    },
    {
      type: 'predict',
      sim: { mark: null, locked: LOCK_ALL },
      text: {
        de: 'Ole sagt: „Die Augensumme 11 gibt es nur als 5 und 6, die 12 nur als 6 und 6. Also sind 11 und 12 gleich wahrscheinlich.“ Was stimmt?',
        zh: '奥勒说：“点数之和 11 只能是 5 和 6，12 只能是 6 和 6。所以 11 和 12 的可能性一样大。”哪个说法对？',
        en: 'Ole says: “A sum of 11 only comes from 5 and 6, a sum of 12 only from 6 and 6. So 11 and 12 are equally likely.” What is true?'
      },
      options: [
        { de: 'Die 11 ist doppelt so wahrscheinlich wie die 12.', zh: '11 的可能性是 12 的两倍。', en: '11 is twice as likely as 12.' },
        { de: 'Ole hat recht: Beide sind gleich wahrscheinlich.', zh: '奥勒说得对：两者可能性一样。', en: 'Ole is right: both are equally likely.' },
        { de: 'Die 12 ist wahrscheinlicher als die 11.', zh: '12 比 11 的可能性大。', en: '12 is more likely than 11.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['theory'] },
      text: {
        de: 'Prüfe es: Markiere nacheinander die Augensummen **11** und **12** und zähle die Felder in der Tabelle. Vergleiche auch die gemessenen Häufigkeiten.',
        zh: '检验一下：依次标出点数之和 **11** 和 **12**，数一数表格里的格子。也比较一下实测的频率。',
        en: 'Check it: mark the sums **11** and **12** one after the other and count the cells in the table. Compare the measured frequencies too.'
      },
      goal: s => s.seen.includes('mark|11') && s.seen.includes('mark|12'),
      done: {
        de: 'Die 11 hat zwei Felder: rot 5 und blau 6, aber auch rot 6 und blau 5. Die 12 hat nur eines. Also P(11) = 2/36 und P(12) = 1/36 – die 11 ist doppelt so wahrscheinlich. Bei zwei gleichfarbigen Würfeln sieht man den Unterschied zwischen „5 und 6“ und „6 und 5“ nicht – trotzdem sind es zwei verschiedene Ergebnisse. Selbst der große Mathematiker Leibniz soll sich hier geirrt haben.',
        zh: '11 有两格：红 5 蓝 6，还有红 6 蓝 5。12 只有一格。所以 P(11) = 2/36，P(12) = 1/36——11 的可能性是 12 的两倍。如果两个骰子颜色一样，就看不出“5 和 6”与“6 和 5”的区别——但它们仍然是两种不同的结果。据说连大数学家莱布尼茨在这里也犯过错。',
        en: '11 has two cells: red 5 with blue 6, but also red 6 with blue 5. 12 has only one. So P(11) = 2/36 and P(12) = 1/36 – 11 is twice as likely. With two dice of the same colour you cannot see the difference between “5 and 6” and “6 and 5” – yet they are two different results. Even the great mathematician Leibniz is said to have got this wrong.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Schalte „Wahrscheinlichkeiten zeigen“ ein: Die gelben Striche zeigen die berechneten Werte k/36. Wirf weiter, bis es mindestens **5000 Würfe** sind, und vergleiche Säulen und Striche.',
        zh: '打开“显示概率”：黄色短线是算出来的值 k/36。继续掷，直到至少 **5000 次**，再比较柱子和短线。',
        en: 'Switch on “Show probabilities”: the yellow lines show the calculated values k/36. Keep throwing until there are at least **5000 throws**, and compare bars and lines.'
      },
      goal: s => s.theory && s.total >= 5000,
      done: {
        de: 'Je mehr Würfe, desto näher liegen die relativen Häufigkeiten in der Regel an den Wahrscheinlichkeiten – ganz genau treffen sie sie aber fast nie. Wahrscheinlichkeiten sagen nichts über den nächsten Wurf, aber viel über sehr viele Würfe.',
        zh: '掷得越多，频率通常就越接近概率——但几乎从来不会完全相等。概率不能预言下一次的结果，却能很好地描述很多很多次的结果。',
        en: 'The more throws, the closer the relative frequencies usually get to the probabilities – but they almost never hit them exactly. Probabilities say nothing about the next throw, but a lot about very many throws.'
      }
    },
    {
      type: 'quiz',
      sim: { locked: [] },
      questions: [
        {
          q: { de: 'Wie groß ist die Wahrscheinlichkeit für die Augensumme 7 mit zwei fairen Würfeln?', zh: '用两个均匀骰子掷出点数之和 7 的概率是多少？', en: 'What is the probability of a sum of 7 with two fair dice?' },
          options: [{ de: '1/11', zh: '1/11', en: '1/11' }, { de: '1/6', zh: '1/6', en: '1/6' }, { de: '1/36', zh: '1/36', en: '1/36' }],
          answer: 1,
          explain: { de: '6 von 36 gleich wahrscheinlichen Ergebnissen: 6/36 = 1/6. (1/11 wäre richtig, wenn alle 11 Augensummen gleich wahrscheinlich wären – das sind sie nicht.)', zh: '36 种可能性相同的结果中有 6 种：6/36 = 1/6。（只有当 11 种点数之和可能性都相同时，1/11 才对——但它们并不相同。）', en: '6 of 36 equally likely results: 6/36 = 1/6. (1/11 would be right if all 11 sums were equally likely – they are not.)' }
        },
        {
          q: { de: 'Wie groß ist die Wahrscheinlichkeit, dass die Augensumme höchstens 4 ist?', zh: '点数之和不超过 4 的概率是多少？', en: 'What is the probability that the sum is at most 4?' },
          options: [{ de: '1/6', zh: '1/6', en: '1/6' }, { de: '3/11', zh: '3/11', en: '3/11' }, { de: '1/12', zh: '1/12', en: '1/12' }],
          answer: 0,
          explain: { de: 'Summe 2: 1 Feld, Summe 3: 2 Felder, Summe 4: 3 Felder – zusammen 6 von 36, also 1/6.', zh: '和为 2：1 格，和为 3：2 格，和为 4：3 格——一共 36 格中的 6 格，即 1/6。', en: 'Sum 2: 1 cell, sum 3: 2 cells, sum 4: 3 cells – together 6 of 36, so 1/6.' }
        },
        {
          q: { de: 'Was ist wahrscheinlicher: ein [[pasch]] (beide Würfel zeigen dieselbe Zahl) oder die Augensumme 8?', zh: '哪个可能性更大：掷出[[pasch]]（两个骰子点数相同），还是点数之和为 8？', en: 'Which is more likely: a [[pasch]] (both dice show the same number) or a sum of 8?' },
          options: [{ de: 'die Augensumme 8', zh: '点数之和为 8', en: 'a sum of 8' }, { de: 'beide gleich', zh: '两者一样', en: 'both the same' }, { de: 'ein Pasch', zh: '对子', en: 'a double' }],
          answer: 2,
          explain: { de: 'Pasch: 6 Felder (1+1 … 6+6), also 6/36. Augensumme 8: 2+6, 3+5, 4+4, 5+3, 6+2 – nur 5/36.', zh: '对子：6 格（1+1 …… 6+6），即 6/36。点数之和为 8：2+6、3+5、4+4、5+3、6+2——只有 5/36。', en: 'Double: 6 cells (1+1 … 6+6), so 6/36. Sum 8: 2+6, 3+5, 4+4, 5+3, 6+2 – only 5/36.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Beim Wurf mit zwei Würfeln gibt es 36 gleich wahrscheinliche Ergebnisse (rot, blau) – ein [[laplace]].</li><li>Die Wahrscheinlichkeit eines [[ereignis]]ses ist dann: Zahl der günstigen Ergebnisse geteilt durch 36.</li><li>Die [[augensumme]] 7 ist am wahrscheinlichsten (6/36), 2 und 12 am unwahrscheinlichsten (je 1/36).</li><li>Auch wenn man die Würfel nicht unterscheiden kann: „5 und 6“ und „6 und 5“ sind zwei Ergebnisse.</li><li>Bei vielen Würfen nähern sich die [[rel_haeufigkeit|relativen Häufigkeiten]] den Wahrscheinlichkeiten.</li></ul>',
        zh: '**小结**\n\n<ul><li>掷两个骰子有 36 种可能性相同的结果（红，蓝）——这是一个[[laplace]]。</li><li>一个[[ereignis]]的概率就是：有利结果的个数除以 36。</li><li>[[augensumme]]为 7 的可能性最大（6/36），2 和 12 最小（各 1/36）。</li><li>即使分不清两个骰子：“5 和 6”与“6 和 5”也是两种结果。</li><li>掷很多次时，[[rel_haeufigkeit]]会接近概率。</li></ul>',
        en: '**Summary**\n\n<ul><li>Throwing two dice has 36 equally likely results (red, blue) – an [[laplace]].</li><li>The probability of an [[ereignis]] is then: number of favourable results divided by 36.</li><li>A [[augensumme]] of 7 is the most likely (6/36), 2 and 12 the least likely (1/36 each).</li><li>Even if you cannot tell the dice apart: “5 and 6” and “6 and 5” are two results.</li><li>Over many throws the [[rel_haeufigkeit]] gets close to the probability.</li></ul>'
      }
    }
  ]
});
