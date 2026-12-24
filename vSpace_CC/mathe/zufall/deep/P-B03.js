/* P-B03 · Wissen: Zwei Würfel: die Augensumme / 两个骰子：点数之和 / Two dice: the sum */
Lab.deep({
  id: 'P-B03',
  lead: {
    de: 'Bei zwei fairen Würfeln sind die 36 Paare (rot, blau) gleich wahrscheinlich, die [[augensumme|Augensummen]] aber nicht. Eine Summe ist umso wahrscheinlicher, **auf je mehr Arten sie entstehen kann**. Darum liegt die 7 vorne.',
    zh: '掷两个均匀的骰子时，36 个数对（红，蓝）的可能性相同，但各个[[augensumme]]的可能性并不相同。某个和能用**越多的方式**得到，它的可能性就越大。所以 7 排在最前面。',
    en: 'With two fair dice, the 36 pairs (red, blue) are equally likely, but the [[augensumme|sums]] are not. A sum is more likely **the more ways there are to make it**. That is why 7 comes first.'
  },
  seen: {
    de: `Im Würfelbrett lagen ein roter und ein blauer Würfel. Du hast zuerst vermutet, welche Augensumme am häufigsten ist, und dann 20-mal einzeln geworfen. Die Säulen sahen noch ziemlich zufällig aus.

Danach hast du mit **× 100** und **× 1000** auf mindestens 1000 Würfe erhöht. Die Säulen zeigen die [[rel_haeufigkeit]], die Zahl darüber sagt, wie oft die Summe kam. Bei 1000 Würfen könnte es so aussehen:

<table><tr><th>Summe</th><th>2</th><th>7</th><th>11</th><th>12</th></tr><tr><td>Anzahl</td><td>31</td><td>163</td><td>59</td><td>28</td></tr><tr><td>relativ</td><td>0,031</td><td>0,163</td><td>0,059</td><td>0,028</td></tr></table>

Deine Zahlen sind sicher etwas anders. Meistens entsteht aber eine Art Dach: in der Mitte hoch, außen niedrig.

Dann hast du in der Tabelle aller 36 [[ergebnis|Ergebnisse]] die 7, die 11 und die 12 markiert. Darunter stand zum Beispiel „6 von 36 Ergebnissen“ für die 7, für die 11 waren es 2 und für die 12 nur 1. Zum Schluss hast du **Wahrscheinlichkeiten zeigen** eingeschaltet und bis mindestens 5000 Würfe weitergeworfen. Die Säulen lagen nun nahe bei den gelben Strichen, aber fast nie genau darauf.`,
    zh: `骰子盘里有一个红骰子和一个蓝骰子。你先猜了哪个点数之和出现得最多，然后一次一次地掷了 20 次。这时柱子看起来还很乱。

接着你用 **× 100** 和 **× 1000** 掷到了至少 1000 次。柱子表示[[rel_haeufigkeit]]，柱子上面的数表示这个和出现了几次。掷 1000 次时，结果可能是这样：

<table><tr><th>和</th><th>2</th><th>7</th><th>11</th><th>12</th></tr><tr><td>频数</td><td>31</td><td>163</td><td>59</td><td>28</td></tr><tr><td>频率</td><td>0.031</td><td>0.163</td><td>0.059</td><td>0.028</td></tr></table>

你的数一定会有些不同。不过多半会形成一个“屋顶”：中间高，两边低。

然后你在列出全部 36 种[[ergebnis]]的表格里标出了 7、11 和 12。下面会显示例如 7 对应“36 种结果中有 6 种”，11 有 2 种，12 只有 1 种。最后你打开了**显示概率**，一直掷到至少 5000 次。这时柱子离黄色短线很近，但几乎从来不会正好重合。`,
    en: `The dice tray held a red die and a blue die. First you guessed which sum is the most frequent, then you threw 20 times, one at a time. The bars still looked rather random.

Next you used **× 100** and **× 1000** to reach at least 1000 throws. The bars show the [[rel_haeufigkeit]], and the number above a bar says how often that sum came up. With 1000 throws it could look like this:

<table><tr><th>Sum</th><th>2</th><th>7</th><th>11</th><th>12</th></tr><tr><td>count</td><td>31</td><td>163</td><td>59</td><td>28</td></tr><tr><td>relative</td><td>0.031</td><td>0.163</td><td>0.059</td><td>0.028</td></tr></table>

Your numbers are surely a bit different. But mostly a kind of roof appears: high in the middle, low at the ends.

Then you marked 7, 11 and 12 in the table of all 36 [[ergebnis|results]]. Below the chart it said, for example, “6 of 36 results” for 7, while 11 had 2 and 12 only 1. Finally you switched on **Show probabilities** and kept throwing until there were at least 5000 throws. The bars were now close to the yellow lines, but almost never exactly on them.`
  },
  why: {
    de: `**Warum sind es 36 Ergebnisse?** Der rote Würfel kann 6 Zahlen zeigen. Zu **jeder** davon kann der blaue wieder 6 Zahlen zeigen. Das sind 6 · 6 = 36 Paare. Beide Würfel sind fair und beeinflussen sich nicht, also ist kein Paar bevorzugt. Damit ist es ein [[laplace]], und du darfst zählen.

**Warum ist die 7 vorne?** Egal, was der rote Würfel zeigt: Es gibt immer genau eine blaue Zahl, die auf 7 ergänzt. Zur 1 passt die 6, zur 2 die 5 und so weiter. Das sind 6 Paare. Bei der 8 klappt das nicht mehr, wenn Rot die 1 zeigt, denn eine blaue 7 gibt es nicht. Es bleiben 5 Paare. Je weiter die Summe von 7 entfernt ist, desto mehr rote Zahlen fallen weg: Mit jedem Schritt verliert man genau ein Paar.

**Warum sind „5 und 6“ und „6 und 5“ zwei Ergebnisse?** Rot 5 mit Blau 6 und Rot 6 mit Blau 5 sind zwei verschiedene Felder der Tabelle. Bei zwei gleichen Würfeln kannst du sie nicht unterscheiden, es gibt sie aber trotzdem beide. Vergleiche zwei Münzen: „einmal Kopf, einmal Zahl“ ist doppelt so wahrscheinlich wie „zweimal Kopf“.`,
    zh: `**为什么是 36 种结果？**红骰子可以掷出 6 个数。对其中**每一个**数，蓝骰子又可以掷出 6 个数。一共是 6 · 6 = 36 个数对。两个骰子都是均匀的，又互不影响，所以没有哪个数对更占便宜。因此这是一个[[laplace]]，可以靠数数来算。

**为什么 7 排在最前面？**不管红骰子掷出几，蓝骰子总是正好有一个数能把和凑成 7：1 配 6，2 配 5，依此类推。这样就有 6 个数对。要得到 8 时，如果红骰子是 1 就不行了，因为蓝骰子上没有 7。所以只剩 5 个数对。和离 7 越远，能用的红色点数就越少：每远一步，正好少一个数对。

**为什么“5 和 6”与“6 和 5”是两回事？**红 5 蓝 6 和红 6 蓝 5 是表格里两个不同的格子。如果两个骰子一模一样，你分不出它们，但这两种情况仍然都存在。再比如抛两枚硬币：“一正一反”的可能性是“两个正面”的两倍。`,
    en: `**Why are there 36 results?** The red die can show 6 numbers. For **each** of them the blue die can again show 6 numbers. That makes 6 · 6 = 36 pairs. Both dice are fair and do not influence each other, so no pair is favoured. So this is an [[laplace]], and you may count.

**Why is 7 in front?** Whatever the red die shows, there is always exactly one blue number that makes up 7. A 1 goes with a 6, a 2 with a 5, and so on. That gives 6 pairs. For 8 this no longer works when red shows 1, because there is no blue 7. That leaves 5 pairs. The further the sum is from 7, the more red numbers drop out: with every step you lose exactly one pair.

**Why are “5 and 6” and “6 and 5” two things?** Red 5 with blue 6 and red 6 with blue 5 are two different cells of the table. With two identical dice you cannot tell them apart, but both still exist. Compare two coins: “one head, one tail” is twice as likely as “two heads”.`
  },
  formula: {
    intro: {
      de: 'Weil alle 36 Paare gleich wahrscheinlich sind, zählst du nur die Felder, die zum [[ereignis]] gehören.',
      zh: '因为 36 个数对的可能性相同，你只要数出属于这个[[ereignis]]的格子。',
      en: 'Because all 36 pairs are equally likely, you only count the cells that belong to the [[ereignis]].'
    },
    eq: { de: 'P(E) = günstige Felder : 36', zh: 'P(E) = 有利的格子数 ÷ 36', en: 'P(E) = favourable cells ÷ 36' },
    read: {
      de: 'P von E ist gleich Anzahl der günstigen Felder durch 36.',
      zh: '事件 E 的概率等于有利的格子数除以 36。',
      en: 'P of E equals the number of favourable cells divided by 36.'
    },
    symbols: [
      ['E', { de: 'das Ereignis, zum Beispiel „Augensumme 7“', zh: '事件，例如“点数之和为 7”', en: 'the event, for example “sum 7”' }],
      ['P(E)', { de: 'Wahrscheinlichkeit von E: eine Zahl von 0 bis 1 (ohne Einheit)', zh: 'E 的概率：0 到 1 之间的数（没有单位）', en: 'probability of E: a number from 0 to 1 (no unit)' }]
    ],
    example: {
      de: `Augensumme 7: P = 6/36 = 1/6 ≈ 0,167.

Augensumme 11: P = 2/36 ≈ 0,056. Augensumme 12: P = 1/36 ≈ 0,028. Die 11 ist also doppelt so wahrscheinlich wie die 12.`,
      zh: `点数之和为 7：P = 6/36 = 1/6 ≈ 0.167。

点数之和为 11：P = 2/36 ≈ 0.056。点数之和为 12：P = 1/36 ≈ 0.028。所以 11 的可能性是 12 的两倍。`,
      en: `Sum 7: P = 6/36 = 1/6 ≈ 0.167.

Sum 11: P = 2/36 ≈ 0.056. Sum 12: P = 1/36 ≈ 0.028. So 11 is twice as likely as 12.`
    },
    deeper: {
      de: 'Für eine Summe s von 2 bis 7 gibt es s − 1 Felder, für s von 7 bis 12 sind es 13 − s Felder. Zur Probe: 1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36, also alle Felder. Das Dach ist symmetrisch: Ersetzt man auf beiden Würfeln jede Zahl a durch 7 − a, wird aus der Summe s die Summe 14 − s. Darum sind zum Beispiel 4 und 10 gleich wahrscheinlich.',
      zh: '和 s 从 2 到 7 时，有 s − 1 个格子；s 从 7 到 12 时，有 13 − s 个格子。检验一下：1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36，正好是全部格子。这个“屋顶”是对称的：把两个骰子上的每个数 a 都换成 7 − a，和 s 就变成 14 − s。所以例如 4 和 10 的可能性相同。',
      en: 'For a sum s from 2 to 7 there are s − 1 cells, for s from 7 to 12 there are 13 − s cells. Check: 1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36, so all cells. The roof is symmetric: if you replace every number a on both dice by 7 − a, the sum s turns into 14 − s. That is why, for example, 4 and 10 are equally likely.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Es gibt 11 Augensummen, also hat jede die Wahrscheinlichkeit 1/11.“', zh: '“一共有 11 种点数之和，所以每一种的概率都是 1/11。”', en: '"There are 11 sums, so each has probability 1/11."' },
      fix: {
        de: 'Gleich wahrscheinlich sind die 36 Paare, nicht die Summen. Zur 7 gehören 6 Paare, zur 2 nur eines.',
        zh: '可能性相同的是 36 个数对，而不是各个和。和为 7 有 6 个数对，和为 2 只有一个。',
        en: 'It is the 36 pairs that are equally likely, not the sums. 7 has 6 pairs, 2 has only one.'
      }
    },
    {
      claim: { de: '„11 und 12 sind gleich wahrscheinlich, beide gibt es nur auf eine Art.“', zh: '“11 和 12 的可能性一样，都只有一种掷法。”', en: '"11 and 12 are equally likely, each can only be made in one way."' },
      fix: {
        de: 'Die 11 entsteht als Rot 5 mit Blau 6 und auch als Rot 6 mit Blau 5. Das sind zwei Ergebnisse, die 12 hat nur eines.',
        zh: '11 可以是红 5 蓝 6，也可以是红 6 蓝 5。这是两种结果，而 12 只有一种。',
        en: 'An 11 comes as red 5 with blue 6 and also as red 6 with blue 5. Those are two results, while 12 has only one.'
      }
    },
    {
      claim: { de: '„Lange kam keine 7, also muss sie jetzt kommen.“', zh: '“好久没出现 7 了，现在该出现了。”', en: '"There has been no 7 for a long time, so it must come now."' },
      fix: {
        de: 'Die Würfel haben kein Gedächtnis. Bei jedem Wurf ist P(7) wieder 1/6, egal was vorher kam.',
        zh: '骰子没有记忆。不管前面掷出了什么，每一次 P(7) 都还是 1/6。',
        en: 'The dice have no memory. In every throw P(7) is 1/6 again, whatever came before.'
      }
    }
  ],
  life: {
    de: `Viele Brettspiele lassen dich um die Augensumme zweier Würfel vorrücken. Bei fairen Würfeln ist es dann viel wahrscheinlicher, 7 Felder weiterzuziehen als 2 oder 12 Felder. Wer das weiß, kann besser abschätzen, welche Felder vor einer Figur oft getroffen werden.

In der nächsten Lektion „Urne und Baumdiagramm“ ziehst du Kugeln nacheinander. Ein Baumdiagramm zeigt dann alle Wege, so wie hier die Tabelle alle Paare zeigt.`,
    zh: `很多棋盘游戏按两个骰子的点数之和走棋。如果骰子是均匀的，一次走 7 格的可能性就比走 2 格或 12 格大得多。知道这一点，就能更好地判断棋子前面的哪些格子容易被走到。

下一课《摸球与树状图》里，你要一个接一个地摸球。那时用树状图列出所有的路径，就像这里用表格列出所有数对一样。`,
    en: `Many board games let you move forward by the sum of two dice. With fair dice you are then far more likely to move 7 squares than 2 or 12 squares. If you know this, you can judge better which squares ahead of a piece get hit often.

In the next lesson, “Urns and tree diagrams”, you draw balls one after another. A tree diagram then shows all paths, just as the table here shows all pairs.`
  },
  quiz: [
    {
      q: { de: 'Zwei faire Würfel: Wie groß ist die Wahrscheinlichkeit für die Augensumme 5?', zh: '掷两个均匀的骰子，点数之和为 5 的概率是多少？', en: 'Two fair dice: what is the probability of a sum of 5?' },
      options: [
        { de: '4/36', zh: '4/36', en: '4/36' },
        { de: '2/36', zh: '2/36', en: '2/36' },
        { de: '1/11', zh: '1/11', en: '1/11' },
        { de: '5/36', zh: '5/36', en: '5/36' }
      ],
      answer: 0,
      explain: { de: 'Die Paare (rot, blau) sind (1, 4), (2, 3), (3, 2) und (4, 1): 4 von 36.', zh: '数对（红，蓝）是 (1, 4)、(2, 3)、(3, 2) 和 (4, 1)：36 个中的 4 个。', en: 'The pairs (red, blue) are (1, 4), (2, 3), (3, 2) and (4, 1): 4 of 36.' }
    },
    {
      q: { de: 'Zwei faire Würfel: Welche Augensumme ist genauso wahrscheinlich wie die 4?', zh: '掷两个均匀的骰子，哪个点数之和与 4 的可能性相同？', en: 'Two fair dice: which sum is exactly as likely as 4?' },
      options: [
        { de: 'die 10', zh: '10', en: '10' },
        { de: 'die 8', zh: '8', en: '8' },
        { de: 'die 9', zh: '9', en: '9' },
        { de: 'die 11', zh: '11', en: '11' }
      ],
      answer: 0,
      explain: { de: 'Die 4 hat 3 Paare, die 10 auch: (4, 6), (5, 5), (6, 4). Die 8 hat 5, die 9 hat 4, die 11 hat 2.', zh: '和为 4 有 3 个数对，和为 10 也是：(4, 6)、(5, 5)、(6, 4)。8 有 5 个，9 有 4 个，11 有 2 个。', en: 'Sum 4 has 3 pairs, and so has 10: (4, 6), (5, 5), (6, 4). 8 has 5, 9 has 4, 11 has 2.' }
    },
    {
      q: { de: 'Zwei faire Würfel: Wie groß ist die Wahrscheinlichkeit, dass mindestens ein Würfel eine 6 zeigt?', zh: '掷两个均匀的骰子，至少有一个骰子是 6 的概率是多少？', en: 'Two fair dice: what is the probability that at least one die shows a 6?' },
      options: [
        { de: '11/36', zh: '11/36', en: '11/36' },
        { de: '12/36', zh: '12/36', en: '12/36' },
        { de: '1/6', zh: '1/6', en: '1/6' },
        { de: '1/36', zh: '1/36', en: '1/36' }
      ],
      answer: 0,
      explain: { de: 'Die Zeile „rot 6“ hat 6 Felder, die Spalte „blau 6“ auch. Das Feld (6, 6) darfst du nur einmal zählen: 6 + 6 − 1 = 11.', zh: '“红 6”那一行有 6 格，“蓝 6”那一列也有 6 格。格子 (6, 6) 只能数一次：6 + 6 − 1 = 11。', en: 'The row “red 6” has 6 cells, and so has the column “blue 6”. The cell (6, 6) must be counted only once: 6 + 6 − 1 = 11.' }
    }
  ],
  ledger: [
    { v: 36, calc: () => 6 * 6, note: 'ordered pairs' },
    { v: 20, calc: () => 20, note: 'single throws asked for in the lesson' },
    { v: 100, calc: () => 100, note: 'button × 100' },
    { v: 1000, calc: () => 31 + 52 + 86 + 108 + 141 + 163 + 137 + 114 + 81 + 59 + 28, note: 'sample throws (counts of sums 2 to 12)' },
    { v: 31, calc: () => 31, note: 'sample count sum 2' }, { v: 163, calc: () => 163, note: 'sample count sum 7' },
    { v: 59, calc: () => 59, note: 'sample count sum 11' }, { v: 28, calc: () => 28, note: 'sample count sum 12' },
    { v: 0.031, calc: () => 31 / 1000, note: 'rel 2' }, { v: 0.163, calc: () => 163 / 1000, note: 'rel 7' },
    { v: 0.059, calc: () => 59 / 1000, note: 'rel 11' }, { v: 0.028, calc: () => 28 / 1000, note: 'rel 12' },
    { v: 5000, calc: () => 5000, note: 'throws asked for in the lesson' },
    { v: 0.167, calc: () => 6 / 36, note: 'P(7)' },
    { v: 0.056, calc: () => 2 / 36, note: 'P(11)' },
    { v: 0.028, calc: () => 1 / 36, note: 'P(12)' },
    { v: 13, calc: () => 12 + 1, note: 'cells for s ≥ 7: 13 − s' },
    { v: 14, calc: () => 2 * 7, note: 'mirrored sum 14 − s' }
  ]
});
