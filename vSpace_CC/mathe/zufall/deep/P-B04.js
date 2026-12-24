/* P-B04 · Wissen: Urne und Baumdiagramm / 摸球与树状图 / Urns and tree diagrams */
Lab.deep({
  id: 'P-B04',
  lead: {
    de: 'Ein [[baumdiagramm]] zeigt alle Wege eines Zufallsexperiments mit mehreren Schritten. **Entlang eines Pfades multiplizierst du** die Wahrscheinlichkeiten, **die Wahrscheinlichkeiten der Pfade eines Ereignisses addierst du**.',
    zh: '[[baumdiagramm]]把分几步进行的随机试验的所有路径都画出来。**沿着一条路径把概率相乘**，**把同一事件各条路径的概率相加**。',
    en: 'A [[baumdiagramm]] shows all the ways a chance experiment with several steps can go. **Along one path you multiply** the probabilities, and **you add the probabilities of the paths of an event**.'
  },
  seen: {
    de: `In der [[urne]] lagen 3 rote und 2 blaue Kugeln. Du hast blind eine gezogen, sie **zurückgelegt** und noch einmal gezogen. Das sind zwei Stufen mit vier Ergebnissen: RR, RB, BR und BB.

Bei den ersten 10 Durchgängen hast du gesehen, dass jeder Durchgang genau einem Weg durch den Baum folgt. Dann hast du die **Wahrscheinlichkeiten an den Ästen** eingeschaltet: rot 3/5, blau 2/5, auf beiden Stufen gleich.

Schließlich hast du mindestens 2000 Durchgänge gezogen. Das Ergebnis ist Zufall, es könnte zum Beispiel so aussehen:

<table><tr><th>Pfad</th><th>Anzahl</th><th>[[rel_haeufigkeit]]</th><th>berechnet</th></tr><tr><td>RR</td><td>731</td><td>0,364</td><td>9/25 = 0,360</td></tr><tr><td>RB</td><td>472</td><td>0,235</td><td>6/25 = 0,240</td></tr><tr><td>BR</td><td>490</td><td>0,244</td><td>6/25 = 0,240</td></tr><tr><td>BB</td><td>317</td><td>0,158</td><td>4/25 = 0,160</td></tr></table>

Zusammen sind das 2010 Durchgänge. Als du das Ereignis „verschiedene Farben“ markiert hast, wurden RB und BR zusammengezählt: 962 von 2010, also 0,479. Berechnet sind 12/25 = 0,480. Deine Zahlen sind sicher etwas anders, sie sollten aber in der Nähe der berechneten Werte liegen. Je mehr Durchgänge du ziehst, desto weniger schwankt die relative Häufigkeit in der Regel.`,
    zh: `[[urne]]里有 3 个红球和 2 个蓝球。你闭眼摸一个，**放回去**，再摸一次。这是两步试验，有四种结果：RR、RB、BR、BB。

在最开始的 10 轮里，你看到每一轮正好走树上的一条路径。然后你打开了**在树枝上标出概率**：红 3/5，蓝 2/5，两步都一样。

最后你至少摸了 2000 轮。结果是随机的，例如可能是这样：

<table><tr><th>路径</th><th>次数</th><th>[[rel_haeufigkeit]]</th><th>计算值</th></tr><tr><td>RR</td><td>731</td><td>0.364</td><td>9/25 = 0.360</td></tr><tr><td>RB</td><td>472</td><td>0.235</td><td>6/25 = 0.240</td></tr><tr><td>BR</td><td>490</td><td>0.244</td><td>6/25 = 0.240</td></tr><tr><td>BB</td><td>317</td><td>0.158</td><td>4/25 = 0.160</td></tr></table>

一共是 2010 轮。当你标出事件“颜色不同”时，RB 和 BR 被合在一起数：2010 轮中有 962 轮，即 0.479。计算值是 12/25 = 0.480。你的数一定会有些不同，不过应该在计算值附近。一般来说，轮数越多，频率的起伏越小。`,
    en: `The [[urne]] held 3 red and 2 blue balls. You drew one blindly, **put it back** and drew again. That makes two stages with four outcomes: RR, RB, BR and BB.

In the first 10 runs you saw that every run follows exactly one path through the tree. Then you switched on **Probabilities on the branches**: red 3/5, blue 2/5, the same on both stages.

Finally you drew at least 2000 runs. The result is chance; it could look like this, for example:

<table><tr><th>Path</th><th>count</th><th>[[rel_haeufigkeit]]</th><th>calculated</th></tr><tr><td>RR</td><td>731</td><td>0.364</td><td>9/25 = 0.360</td></tr><tr><td>RB</td><td>472</td><td>0.235</td><td>6/25 = 0.240</td></tr><tr><td>BR</td><td>490</td><td>0.244</td><td>6/25 = 0.240</td></tr><tr><td>BB</td><td>317</td><td>0.158</td><td>4/25 = 0.160</td></tr></table>

That is 2010 runs in total. When you marked the event “different colours”, RB and BR were counted together: 962 of 2010, that is 0.479. The calculated value is 12/25 = 0.480. Your numbers are surely a bit different, but they should be close to the calculated values. As a rule, the more runs you draw, the less the relative frequency varies.`
  },
  why: {
    de: `**Warum multipliziert man?** Gib den Kugeln Nummern: rot 1, 2, 3 und blau 4, 5. Beim 1. Zug gibt es 5 Möglichkeiten. Zu **jeder** davon gibt es beim 2. Zug wieder 5, weil die Kugel zurückgelegt wurde. Das sind 5 · 5 = 25 Paare. Keines ist bevorzugt, alle sind gleich wahrscheinlich.

Stell dir eine Tabelle mit 5 Zeilen (1. Zug) und 5 Spalten (2. Zug) vor. „Zweimal rot“ liegt dort, wo sich die 3 roten Zeilen und die 3 roten Spalten treffen: ein Rechteck aus 3 · 3 = 9 Feldern. Also P(RR) = 9/25. Und das ist dasselbe wie 3/5 · 3/5.

Man kann es auch so sehen: Auf lange Sicht beginnen etwa 3/5 aller Durchgänge mit Rot. Von **diesen** Durchgängen geht wieder etwa 3/5 mit Rot weiter. 3/5 von 3/5 sind 3/5 · 3/5.

**Warum addiert man?** In der Tabelle gehören zu RB 3 · 2 = 6 Felder und zu BR 2 · 3 = 6 Felder. Kein Feld gehört zu beiden, denn ein Durchgang geht nur einen Weg. „Verschiedene Farben“ umfasst deshalb 6 + 6 = 12 von 25 Feldern.

Stell dir Wege im Park vor: An jeder Gabelung teilen sich die Spaziergänger in festen Anteilen auf. Führen mehrere Wege zu Zielen, die zu deinem Ereignis gehören, zählst du ihre Anteile zusammen.`,
    zh: `**为什么要相乘？** 给球编号：红球 1、2、3，蓝球 4、5。第 1 次有 5 种可能。因为球放回去了，对其中**每一种**，第 2 次又有 5 种。一共 5 × 5 = 25 对。没有哪一对更占便宜，它们的可能性相同。

想象一张表：5 行（第 1 次），5 列（第 2 次）。“两次都红”是 3 个红行和 3 个红列相交的地方：一个由 3 × 3 = 9 格组成的长方形。所以 P(RR) = 9/25。这和 3/5 × 3/5 是一回事。

也可以这样看：从长期来看，大约 3/5 的轮次第一次摸到红球。在**这些**轮次中，又有大约 3/5 第二次也是红球。3/5 的 3/5 就是 3/5 × 3/5。

**为什么要相加？** 在表里，RB 占 3 × 2 = 6 格，BR 占 2 × 3 = 6 格。没有哪一格同时属于两者，因为一轮只走一条路。所以“颜色不同”占 25 格中的 6 + 6 = 12 格。

想象公园里的小路：每到一个岔口，游人按固定的比例分开。如果有几条路通向属于你那个事件的终点，就把它们的比例加起来。`,
    en: `**Why multiply?** Number the balls: red 1, 2, 3 and blue 4, 5. On the 1st draw there are 5 possibilities. For **each** of them there are again 5 on the 2nd draw, because the ball was put back. That gives 5 · 5 = 25 pairs. None is favoured, all are equally likely.

Picture a table with 5 rows (1st draw) and 5 columns (2nd draw). “Red twice” is where the 3 red rows meet the 3 red columns: a rectangle of 3 · 3 = 9 cells. So P(RR) = 9/25. And that is the same as 3/5 · 3/5.

You can also see it like this: in the long run about 3/5 of all runs start with red. Of **these** runs, again about 3/5 continue with red. 3/5 of 3/5 is 3/5 · 3/5.

**Why add?** In the table RB takes 3 · 2 = 6 cells and BR takes 2 · 3 = 6 cells. No cell belongs to both, because one run takes only one way. So “different colours” covers 6 + 6 = 12 of 25 cells.

Picture paths in a park: at each fork the walkers split up in fixed shares. If several paths lead to end points that belong to your event, you add up their shares.`
  },
  formula: {
    intro: {
      de: 'Zwei Regeln reichen für jeden Baum: die [[pfadregel]] und die [[summenregel]].',
      zh: '有两条规则就够用了：[[pfadregel]]和[[summenregel]]。',
      en: 'Two rules are enough for any tree: the [[pfadregel]] and the [[summenregel]].'
    },
    eq: { de: 'P(Pfad) = p₁ · p₂    P(E) = Summe der Pfadwahrscheinlichkeiten von E', zh: 'P(路径) = p₁ × p₂    P(E) = E 的各路径概率之和', en: 'P(path) = p₁ · p₂    P(E) = sum of the path probabilities of E' },
    read: {
      de: 'Entlang eines Pfades multiplizieren, die Pfadwahrscheinlichkeiten eines Ereignisses addieren.',
      zh: '沿路径相乘，同一事件的各路径相加。',
      en: 'Multiply along a path, add the path probabilities of an event.'
    },
    symbols: [
      ['p₁, p₂', { de: 'Wahrscheinlichkeiten an den Ästen des Pfades, 1. und 2. Stufe (ohne Einheit)', zh: '路径上第 1、第 2 步树枝的概率（没有单位）', en: 'probabilities on the branches of the path, 1st and 2nd stage (no unit)' }],
      ['E', { de: 'das Ereignis, zum Beispiel „verschiedene Farben“', zh: '事件，例如“颜色不同”', en: 'the event, for example “different colours”' }]
    ],
    example: {
      de: 'P(RB) = 3/5 · 2/5 = 6/25 und P(BR) = 2/5 · 3/5 = 6/25. Also P(verschieden) = 6/25 + 6/25 = 12/25 = 0,48. Probe: 9/25 + 6/25 + 6/25 + 4/25 = 25/25 = 1.',
      zh: 'P(RB) = 3/5 × 2/5 = 6/25，P(BR) = 2/5 × 3/5 = 6/25。所以 P(颜色不同) = 6/25 + 6/25 = 12/25 = 0.48。检验：9/25 + 6/25 + 6/25 + 4/25 = 25/25 = 1。',
      en: 'P(RB) = 3/5 · 2/5 = 6/25 and P(BR) = 2/5 · 3/5 = 6/25. So P(different) = 6/25 + 6/25 = 12/25 = 0.48. Check: 9/25 + 6/25 + 6/25 + 4/25 = 25/25 = 1.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Entlang eines Pfades werden die Wahrscheinlichkeiten addiert.“', zh: '“沿着一条路径，要把概率相加。”', en: '"Along a path the probabilities are added."' },
      fix: {
        de: '3/5 + 3/5 = 6/5 wäre größer als 1, das kann keine Wahrscheinlichkeit sein. Ein Pfad verlangt Rot **und dann** wieder Rot: Das ist ein Anteil von einem Anteil, also wird multipliziert.',
        zh: '3/5 + 3/5 = 6/5 比 1 还大，不可能是概率。一条路径要求先红**然后**又红：这是“部分中的部分”，所以要相乘。',
        en: '3/5 + 3/5 = 6/5 would be greater than 1, so it cannot be a probability. A path asks for red **and then** red again: that is a share of a share, so you multiply.'
      }
    },
    {
      claim: { de: '„Eine rote und eine blaue Kugel: das ist der Pfad RB, also 6/25.“', zh: '“一红一蓝就是路径 RB，所以概率是 6/25。”', en: '"One red and one blue ball: that is the path RB, so 6/25."' },
      fix: {
        de: 'Wenn die Reihenfolge egal ist, gehören RB **und** BR dazu. Zusammen sind das 12/25.',
        zh: '如果不计顺序，RB **和** BR 都算。合起来是 12/25。',
        en: 'If the order does not matter, both RB **and** BR count. Together that is 12/25.'
      }
    },
    {
      claim: { de: '„Es gibt vier Ergebnisse, also hat jedes die Wahrscheinlichkeit 1/4.“', zh: '“有四种结果，所以每种的概率都是 1/4。”', en: '"There are four outcomes, so each has probability 1/4."' },
      fix: {
        de: 'Rot und Blau sind hier nicht gleich wahrscheinlich. Darum ist P(RR) = 9/25, aber P(BB) = 4/25.',
        zh: '这里红和蓝的可能性并不相同。因此 P(RR) = 9/25，而 P(BB) = 4/25。',
        en: 'Red and blue are not equally likely here. So P(RR) = 9/25, but P(BB) = 4/25.'
      }
    },
    {
      claim: { de: '„Nach einer roten Kugel kommt jetzt eher eine blaue.“', zh: '“刚摸到红球，下一个更可能是蓝球。”', en: '"After a red ball a blue one is now more likely."' },
      fix: {
        de: 'Die Kugel wurde zurückgelegt und neu gemischt. In der Urne sind wieder 3 rote und 2 blaue: P(rot) bleibt 3/5.',
        zh: '球已经放回并重新摇匀。罐子里又是 3 红 2 蓝：P(红) 仍然是 3/5。',
        en: 'The ball was put back and mixed again. The urn holds 3 red and 2 blue once more: P(red) is still 3/5.'
      }
    }
  ],
  life: {
    de: `Baumdiagramme helfen, wenn mehrere Zufälle nacheinander kommen. Wirfst du einen fairen Würfel zweimal, ist die Wahrscheinlichkeit für zwei Sechsen 1/6 · 1/6 = 1/36. Rätst du bei zwei Ja-Nein-Fragen völlig blind, ist die Wahrscheinlichkeit, dass beide Antworten richtig sind, 1/2 · 1/2 = 1/4. Wer viele solche Fragen nur rät, hat also kaum Chancen, alle richtig zu haben.

In der nächsten Lektion „Das Zahlenschloss: Möglichkeiten zählen“ zählst du, wie viele Wege es bei mehreren Stufen gibt.`,
    zh: `当几次随机事件先后发生时，树状图很有帮助。把一个均匀的骰子掷两次，两次都得 6 的概率是 1/6 × 1/6 = 1/36。两道是非题完全靠猜，两题都对的概率是 1/2 × 1/2 = 1/4。所以很多道这样的题全靠猜，几乎不可能全对。

下一课《密码锁：数一数可能性》要数一数：分几步时一共有多少条路。`,
    en: `Tree diagrams help when several chance events follow one another. If you throw a fair die twice, the probability of two sixes is 1/6 · 1/6 = 1/36. If you guess two yes-or-no questions completely blindly, the probability that both answers are right is 1/2 · 1/2 = 1/4. So someone who only guesses many such questions has hardly any chance of getting all of them right.

In the next lesson, “The combination lock: counting possibilities”, you count how many ways there are with several stages.`
  },
  quiz: [
    {
      q: { de: 'In einer Urne liegen 4 rote und 1 blaue Kugel, sonst gleich. Du ziehst zweimal blind mit Zurücklegen. Wie groß ist P(zweimal rot)?', zh: '罐子里有 4 个红球和 1 个蓝球，除颜色外相同。闭眼摸两次，有放回。两次都红的概率是多少？', en: 'An urn holds 4 red balls and 1 blue one, otherwise alike. You draw twice blindly with replacement. What is P(red twice)?' },
      options: [{ de: '16/25', zh: '16/25', en: '16/25' }, { de: '8/5', zh: '8/5', en: '8/5' }, { de: '4/5', zh: '4/5', en: '4/5' }, { de: '8/25', zh: '8/25', en: '8/25' }],
      answer: 0,
      explain: { de: 'Pfadregel: 4/5 · 4/5 = 16/25.', zh: '路径乘法法则：4/5 × 4/5 = 16/25。', en: 'Path rule: 4/5 · 4/5 = 16/25.' }
    },
    {
      q: { de: 'Gleiche Urne (4 rot, 1 blau), zweimal mit Zurücklegen: Wie groß ist P(verschiedene Farben)?', zh: '同一个罐子（4 红 1 蓝），有放回摸两次：颜色不同的概率是多少？', en: 'Same urn (4 red, 1 blue), twice with replacement: what is P(different colours)?' },
      options: [{ de: '8/25', zh: '8/25', en: '8/25' }, { de: '4/25', zh: '4/25', en: '4/25' }, { de: '1/2', zh: '1/2', en: '1/2' }, { de: '17/25', zh: '17/25', en: '17/25' }],
      answer: 0,
      explain: { de: 'Zwei Pfade: RB mit 4/5 · 1/5 = 4/25 und BR mit 1/5 · 4/5 = 4/25, zusammen 8/25. 17/25 wäre „gleiche Farben“.', zh: '两条路径：RB 为 4/5 × 1/5 = 4/25，BR 为 1/5 × 4/5 = 4/25，合计 8/25。17/25 是“颜色相同”的概率。', en: 'Two paths: RB with 4/5 · 1/5 = 4/25 and BR with 1/5 · 4/5 = 4/25, together 8/25. 17/25 would be “same colours”.' }
    },
    {
      q: { de: 'Ein fairer Würfel wird zweimal geworfen. Wie groß ist die Wahrscheinlichkeit für mindestens eine Sechs?', zh: '一个均匀的骰子掷两次。至少掷出一次六点的概率是多少？', en: 'A fair die is thrown twice. What is the probability of at least one six?' },
      options: [{ de: '11/36', zh: '11/36', en: '11/36' }, { de: '1/3', zh: '1/3', en: '1/3' }, { de: '1/36', zh: '1/36', en: '1/36' }, { de: '25/36', zh: '25/36', en: '25/36' }],
      answer: 0,
      explain: { de: 'Keine Sechs: 5/6 · 5/6 = 25/36. Also mindestens eine: 1 − 25/36 = 11/36. Bei 1/6 + 1/6 wäre „zweimal Sechs“ doppelt gezählt.', zh: '一次 6 都没有：5/6 × 5/6 = 25/36。所以至少一次：1 − 25/36 = 11/36。如果算 1/6 + 1/6，就把“两次都是 6”数了两遍。', en: 'No six: 5/6 · 5/6 = 25/36. So at least one: 1 − 25/36 = 11/36. With 1/6 + 1/6, “two sixes” would be counted twice.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 10, note: 'runs asked in lesson' },
    { v: 2000, calc: () => 2000, note: 'runs asked in lesson' },
    { v: 731, calc: () => 731, note: 'sample RR' }, { v: 472, calc: () => 472, note: 'sample RB' },
    { v: 490, calc: () => 490, note: 'sample BR' }, { v: 317, calc: () => 317, note: 'sample BB' },
    { v: 2010, calc: () => 731 + 472 + 490 + 317, note: 'sample total (10 + 2 x 1000)' },
    { v: 962, calc: () => 472 + 490, note: 'sample mixed' },
    { v: 0.364, calc: () => Math.round(731 / 2010 * 1000) / 1000, note: 'rel RR' },
    { v: 0.235, calc: () => Math.round(472 / 2010 * 1000) / 1000, note: 'rel RB' },
    { v: 0.244, calc: () => Math.round(490 / 2010 * 1000) / 1000, note: 'rel BR' },
    { v: 0.158, calc: () => Math.round(317 / 2010 * 1000) / 1000, note: 'rel BB' },
    { v: 0.479, calc: () => Math.round(962 / 2010 * 1000) / 1000, note: 'rel mixed' },
    { v: 0.36, calc: () => 9 / 25, note: 'P(RR)' }, { v: 0.24, calc: () => 6 / 25, note: 'P(RB)' },
    { v: 0.16, calc: () => 4 / 25, note: 'P(BB)' }, { v: 0.48, calc: () => 12 / 25, note: 'P(mixed)' },
    { v: 25, calc: () => 5 * 5, note: 'pairs' }, { v: 9, calc: () => 3 * 3, note: 'RR cells' },
    { v: 6, calc: () => 3 * 2, note: 'RB cells' }, { v: 12, calc: () => 6 + 6, note: 'mixed cells' },
    { v: 36, calc: () => 6 * 6, note: 'two dice' },
    { v: 16, calc: () => 4 * 4, note: 'quiz 1 numerator' }, { v: 17, calc: () => 16 + 1, note: 'quiz 2 same colours numerator' }
  ]
});
