/* I-C14 · Wissen: Reiskörner auf dem Schachbrett / 棋盘上的米粒 / Rice grains on the chessboard */
Lab.deep({
  id: 'I-C14',
  lead: {
    de: 'Wird eine Anzahl immer wieder **verdoppelt**, so wächst sie am Anfang gemächlich und dann gewaltig. Auf Feld k des Schachbretts liegen 2^(k − 1) Körner, und alle Felder bis dahin enthalten zusammen 2^k − 1 Körner.',
    zh: '一个数量不断**翻倍**，开始时增长得很慢，后来却大得惊人。棋盘第 k 格上有 2^(k − 1) 粒米，从第一格到这一格合计有 2^k − 1 粒。',
    en: 'If a number is **doubled** again and again, it grows slowly at first and then enormously. Square k of the chessboard holds 2^(k − 1) grains, and all squares up to there together contain 2^k − 1 grains.'
  },
  seen: {
    de: `Im Labor siehst du ein Schachbrett mit Reishaufen. Der Haufen des aktuellen Feldes ist immer gleich hoch gezeichnet. Der Haufen davor ist halb so hoch, der davor ein Viertel so hoch. Die ganz winzigen werden nicht mehr gezeichnet. Darunter zeigt das Diagramm „Körner pro Feld (Zehnerpotenzen)“ einen Balken für jedes Feld.

Zu Beginn zeigte das Labor Feld 8: Dort liegen 128 Körner, auf den Feldern 1 bis 8 zusammen 255.

Dann solltest du vermuten: Hat Feld 64 mehr oder weniger Körner als alle 63 Felder davor zusammen? Die Antwort lautet: mehr, und zwar **genau eines** mehr.

In der ersten Aufgabe hast du mit dem Regler **Feld** das erste Feld mit mehr als 1000 Körnern gesucht. Es ist Feld 11 mit 1024 Körnern, Feld 10 hat erst 512. In der zweiten Aufgabe ging es um die Summe: Ab Feld 20 liegen mehr als eine Million Körner auf dem Brett. Bis Feld 19 sind es nur 524 287. Die Anzeige nennt auch die ungefähre Masse, gerechnet mit 0,02 g je Korn.

Bei den Quizfragen zeigte das Labor Feld 30. Auf diesem Feld allein liegen schon etwa 5,4 · 10⁸ Körner, auf den Feldern 1 bis 30 zusammen etwa 1,1 · 10⁹, also gut eine Milliarde. Solche großen Zahlen schreibt das Labor als Zahl mal Zehnerpotenz. Ihre Masse beträgt zusammen ungefähr 21 t.

<table><tr><th>Feld k</th><th>Körner auf Feld k</th><th>Felder 1 bis k zusammen</th><th>Masse zusammen</th></tr><tr><td>8</td><td>128</td><td>255</td><td>5 g</td></tr><tr><td>10</td><td>512</td><td>1023</td><td>20 g</td></tr><tr><td>11</td><td>1024</td><td>2047</td><td>41 g</td></tr><tr><td>19</td><td>262 144</td><td>524 287</td><td>10,5 kg</td></tr><tr><td>20</td><td>524 288</td><td>1 048 575</td><td>21 kg</td></tr></table>

Am Ende stand der Regler auf 64. Dort zeigt das Labor etwa 9,2 · 10¹⁸ Körner auf dem letzten Feld und etwa 1,8 · 10¹⁹ Körner auf dem ganzen Brett.`,
    zh: `实验室里有一个放着米堆的棋盘。当前格的米堆总画成同样高。它前面一格的米堆只有一半高，再前一格只有四分之一高。极小的米堆就不再画出了。下方的图表“每格米粒数（10 的幂）”为每一格画一根柱子。

开始时实验室显示第 8 格：这一格有 128 粒，第 1 到第 8 格合计 255 粒。

接着请你猜：第 64 格上的米粒比前面 63 格加起来多还是少？答案是：多，而且**正好多一粒**。

在第一个任务中，你用**格子**滑块寻找第一个超过 1000 粒的格子。那是第 11 格，有 1024 粒，而第 10 格只有 512 粒。第二个任务问的是总和：从第 20 格起，棋盘上超过一百万粒。到第 19 格为止只有 524 287 粒。读数还给出大约的质量，按每粒 0.02 g 计算。

做测验题时，实验室显示第 30 格。仅这一格就约有 5.4 · 10⁸ 粒，第 1 到第 30 格合计约 1.1 · 10⁹ 粒，也就是十亿多一点。这么大的数，实验室写成“一个数乘以 10 的幂”。它们的总质量大约是 21 t。

<table><tr><th>第 k 格</th><th>第 k 格的米粒</th><th>第 1 到第 k 格合计</th><th>合计质量</th></tr><tr><td>8</td><td>128</td><td>255</td><td>5 g</td></tr><tr><td>10</td><td>512</td><td>1023</td><td>20 g</td></tr><tr><td>11</td><td>1024</td><td>2047</td><td>41 g</td></tr><tr><td>19</td><td>262 144</td><td>524 287</td><td>10.5 kg</td></tr><tr><td>20</td><td>524 288</td><td>1 048 575</td><td>21 kg</td></tr></table>

最后滑块停在 64。实验室显示：最后一格约有 9.2 · 10¹⁸ 粒，整个棋盘约有 1.8 · 10¹⁹ 粒。`,
    en: `In the lab you see a chessboard with piles of rice. The pile on the current square is always drawn the same height. The pile before it is half as high, the one before that a quarter as high. The really tiny ones are no longer drawn. Below, the diagram “Grains per square (powers of ten)” shows one bar for each square.

At the start the lab showed square 8: that square holds 128 grains, and squares 1 to 8 together hold 255.

Then you had to guess: does square 64 hold more or fewer grains than all 63 squares before it together? The answer is: more, namely **exactly one** more.

In the first task you used the **Square** slider to look for the first square with more than 1000 grains. It is square 11 with 1024 grains, while square 10 has only 512. The second task was about the sum: from square 20 on there are more than a million grains on the board. Up to square 19 there are only 524,287. The readout also gives the approximate mass, calculated with 0.02 g per grain.

For the quiz questions the lab showed square 30. That square alone already holds about 5.4 · 10⁸ grains, and squares 1 to 30 together about 1.1 · 10⁹, a good billion. The lab writes such large numbers as a number times a power of ten. Together they have a mass of roughly 21 t.

<table><tr><th>Square k</th><th>Grains on square k</th><th>Squares 1 to k together</th><th>Total mass</th></tr><tr><td>8</td><td>128</td><td>255</td><td>5 g</td></tr><tr><td>10</td><td>512</td><td>1023</td><td>20 g</td></tr><tr><td>11</td><td>1024</td><td>2047</td><td>41 g</td></tr><tr><td>19</td><td>262,144</td><td>524,287</td><td>10.5 kg</td></tr><tr><td>20</td><td>524,288</td><td>1,048,575</td><td>21 kg</td></tr></table>

At the end the slider stood at 64. There the lab shows about 9.2 · 10¹⁸ grains on the last square and about 1.8 · 10¹⁹ grains on the whole board.`
  },
  why: {
    de: `**Die Körner auf einem Feld.** Auf Feld 1 liegt ein Korn. Von Feld zu Feld wird einmal verdoppelt. Bis Feld k sind das k − 1 Verdopplungen, weil das erste Feld noch keine braucht. Man multipliziert also k − 1 Mal mit 2 und erhält 2^(k − 1). Das Feld 1 passt auch dazu, denn 2⁰ = 1.

**Die Summe.** Warum ergeben alle Felder bis k zusammen 2^k − 1? Stell dir vor, du legst ein zusätzliches Korn neben das Brett. Dieses Extrakorn und das Korn von Feld 1 sind zusammen 2. Das ist genau so viel, wie auf Feld 2 liegt. Zusammen mit Feld 2 hast du 4, also so viel wie auf Feld 3. Zusammen mit Feld 3 hast du 8, so viel wie auf Feld 4. Das geht immer so weiter: Was du gesammelt hast, ist so viel wie das nächste Feld, und beides zusammen ist wieder doppelt so viel. Nach Feld k hast du also 2^k Körner, das Extrakorn eingerechnet. Ohne das Extrakorn sind es 2^k − 1.

Daraus folgt auch die Antwort auf die Vermutung: Die 63 ersten Felder enthalten zusammen 2⁶³ − 1 Körner, Feld 64 enthält 2⁶³ Körner. Das ist genau ein Korn mehr.

**Warum es so schnell geht.** Zehn Verdopplungen bedeuten: mal 2¹⁰ = 1024, also ungefähr mal 1000. Zwanzig Verdopplungen sind dann ungefähr mal eine Million, dreißig ungefähr mal eine Milliarde. Vergleiche: Kämen auf jedem Feld nur 1000 Körner **dazu**, so lägen auf Feld 64 gerade 63 001 Körner. Beim **linearen** Wachstum addiert man immer dieselbe Zahl, beim **exponentiellen** Wachstum multipliziert man immer mit derselben Zahl.

Mit dieser Näherung kannst du sogar die Körner auf dem ganzen Brett im Kopf abschätzen. Das sind 2⁶⁴ − 1, also praktisch 2⁶⁴. Zerlege 2⁶⁴ in 2⁴ und sechs Päckchen 2¹⁰. Jedes Päckchen ist ungefähr 1000, sechs davon ergeben etwa 10¹⁸, und 2⁴ ist 16. Zusammen sind das rund 1,6 · 10¹⁹. Der genaue Wert 1,8 · 10¹⁹ ist etwas größer, weil jedes Päckchen in Wahrheit 1024 und nicht 1000 ist.

Im Diagramm zählt die Hochachse Zehnerpotenzen: Gleiche Abstände bedeuten „mal gleich viel“. Darum steigen die Balken dort jedes Feld um dasselbe Stück, und ihre Spitzen liegen auf einer Geraden. Lass dich davon nicht täuschen: Die Anzahl selbst wächst nicht gleichmäßig.`,
    zh: `**某一格上的米粒。** 第 1 格有一粒。每往后一格就翻倍一次。到第 k 格一共翻倍 k − 1 次，因为第一格还不需要翻倍。所以要乘 k − 1 次 2，得到 2^(k − 1)。第 1 格也符合，因为 2⁰ = 1。

**总和。** 为什么到第 k 格合计是 2^k − 1？想象你在棋盘旁边多放一粒米。这粒多出来的米加上第 1 格的一粒，一共是 2 粒，正好等于第 2 格上的数量。再加上第 2 格就有 4 粒，等于第 3 格。再加上第 3 格就有 8 粒，等于第 4 格。如此一直下去：你已经收集到的数量和下一格一样多，两者合起来又是两倍。所以到第 k 格后，你有 2^k 粒（包括多放的那一粒）。去掉它，就是 2^k − 1 粒。

猜想题的答案也由此得出：前 63 格合计有 2⁶³ − 1 粒，第 64 格有 2⁶³ 粒，正好多一粒。

**为什么增长这么快。** 翻倍十次就是乘以 2¹⁰ = 1024，大约乘以 1000。翻倍二十次大约乘以一百万，三十次大约乘以十亿。比较一下：如果每往后一格只是**多加** 1000 粒，那么第 64 格上才有 63 001 粒。**线性**增长是每次加上同一个数，**指数**增长是每次乘以同一个数。

用这个近似，你甚至能心算出整个棋盘的米粒数。它是 2⁶⁴ − 1，实际上就是 2⁶⁴。把 2⁶⁴ 分成 2⁴ 和六组 2¹⁰。每组大约是 1000，六组相乘约为 10¹⁸，而 2⁴ 是 16。合起来大约是 1.6 · 10¹⁹。准确值 1.8 · 10¹⁹ 稍大一些，因为每组其实是 1024 而不是 1000。

图表的竖轴按十的幂来计数：相等的距离表示“乘以相同的倍数”。所以那里每一格的柱子都升高同样的一段，柱顶排在一条直线上。别被它迷惑：米粒数本身并不是均匀增长的。`,
    en: `**The grains on one square.** Square 1 holds one grain. From each square to the next the number is doubled once. Up to square k that makes k − 1 doublings, because the first square does not need one yet. So you multiply by 2 exactly k − 1 times and get 2^(k − 1). Square 1 fits as well, since 2⁰ = 1.

**The sum.** Why do all squares up to k together give 2^k − 1? Imagine putting one extra grain next to the board. This extra grain and the grain on square 1 make 2 together. That is exactly as many as lie on square 2. Together with square 2 you have 4, as many as on square 3. Together with square 3 you have 8, as many as on square 4. It goes on like this: what you have collected is as much as the next square, and both together are twice as much again. So after square k you have 2^k grains, the extra grain included. Without the extra grain there are 2^k − 1.

This also gives the answer to the guess: the first 63 squares together contain 2⁶³ − 1 grains, and square 64 contains 2⁶³ grains. That is exactly one grain more.

**Why it goes so fast.** Ten doublings mean: times 2¹⁰ = 1024, so roughly times 1000. Twenty doublings are then roughly times a million, thirty roughly times a billion. Compare: if each square only got 1000 grains **more**, square 64 would hold just 63,001 grains. In **linear** growth you always add the same number, in **exponential** growth you always multiply by the same number.

With this approximation you can even estimate the grains on the whole board in your head. That is 2⁶⁴ − 1, so practically 2⁶⁴. Split 2⁶⁴ into 2⁴ and six packets of 2¹⁰. Each packet is roughly 1000, six of them give about 10¹⁸, and 2⁴ is 16. Altogether that is around 1.6 · 10¹⁹. The exact value 1.8 · 10¹⁹ is a bit larger, because each packet is really 1024 and not 1000.

In the diagram the vertical axis counts powers of ten: equal distances mean “times the same factor”. That is why the bars there rise by the same amount with every square, and their tops lie on a straight line. Do not be fooled: the number itself does not grow evenly.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln genügen: eine für ein einzelnes Feld, eine für alle Felder bis dahin.',
      zh: '两个公式就够了：一个算单独一格，一个算到这一格为止的总和。',
      en: 'Two formulas are enough: one for a single square, one for all squares up to it.'
    },
    eq: { de: 'aₖ = 2^(k − 1)    Sₖ = 2^k − 1', zh: 'aₖ = 2^(k − 1)    Sₖ = 2^k − 1', en: 'aₖ = 2^(k − 1)    Sₖ = 2^k − 1' },
    read: {
      de: '„a k gleich zwei hoch k minus eins“ (das „minus eins“ steht im Exponenten) und „S k gleich zwei hoch k, davon eins abgezogen“.',
      zh: '“a k 等于二的（k 减一）次方”，以及“S k 等于二的 k 次方再减一”。',
      en: '“a k equals two to the power of k minus one” (the minus one is in the exponent) and “S k equals two to the power of k, then minus one”.'
    },
    symbols: [
      ['k', { de: 'Nummer des Feldes, von 1 bis 64', zh: '格子的编号，从 1 到 64', en: 'number of the square, from 1 to 64' }],
      ['aₖ', { de: 'Anzahl der Körner auf Feld k', zh: '第 k 格上的米粒数', en: 'number of grains on square k' }],
      ['Sₖ', { de: 'Anzahl der Körner auf den Feldern 1 bis k zusammen', zh: '第 1 到第 k 格米粒数之和', en: 'number of grains on squares 1 to k together' }]
    ],
    example: {
      de: 'Feld 20: a₂₀ = 2¹⁹ = 524 288 Körner. S₂₀ = 2²⁰ − 1 = 1 048 575 Körner. Masse: 1 048 575 · 0,02 g ≈ 21 kg.',
      zh: '第 20 格：a₂₀ = 2¹⁹ = 524 288 粒。S₂₀ = 2²⁰ − 1 = 1 048 575 粒。质量：1 048 575 · 0.02 g ≈ 21 kg。',
      en: 'Square 20: a₂₀ = 2¹⁹ = 524,288 grains. S₂₀ = 2²⁰ − 1 = 1,048,575 grains. Mass: 1,048,575 · 0.02 g ≈ 21 kg.'
    },
    deeper: {
      de: 'Der Beweis in einer Rechnung: S = 1 + 2 + 4 + … + 2^(k − 1). Dann ist 2S = 2 + 4 + 8 + … + 2^k. Zieht man S von 2S ab, fallen fast alle Summanden weg: S = 2^k − 1. Mit einem anderen Faktor q ≠ 1 geht es genauso: 1 + q + … + q^(k − 1) = (q^k − 1) : (q − 1).',
      zh: '用一个算式证明：S = 1 + 2 + 4 + … + 2^(k − 1)。那么 2S = 2 + 4 + 8 + … + 2^k。用 2S 减去 S，几乎所有项都抵消了：S = 2^k − 1。换成另一个倍数 q ≠ 1 也一样：1 + q + … + q^(k − 1) = (q^k − 1) ÷ (q − 1)。',
      en: 'The proof in one calculation: S = 1 + 2 + 4 + … + 2^(k − 1). Then 2S = 2 + 4 + 8 + … + 2^k. Subtract S from 2S and almost all terms cancel: S = 2^k − 1. With another factor q ≠ 1 it works the same way: 1 + q + … + q^(k − 1) = (q^k − 1) ÷ (q − 1).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Auf Feld 64 liegen 2⁶⁴ Körner.“', zh: '“第 64 格上有 2⁶⁴ 粒米。”', en: '“Square 64 holds 2⁶⁴ grains.”' },
      fix: { de: 'Bis Feld 64 wird nur 63-mal verdoppelt, also liegen dort 2⁶³ Körner. Die Zahl 2⁶⁴ − 1 ist die Summe über das ganze Brett.', zh: '到第 64 格只翻倍了 63 次，所以那里有 2⁶³ 粒。2⁶⁴ − 1 是整个棋盘的总和。', en: 'Up to square 64 there are only 63 doublings, so it holds 2⁶³ grains. The number 2⁶⁴ − 1 is the sum over the whole board.' }
    },
    {
      claim: { de: '„Auf Feld 20 liegen doppelt so viele Körner wie auf Feld 10.“', zh: '“第 20 格的米粒是第 10 格的两倍。”', en: '“Square 20 holds twice as many grains as square 10.”' },
      fix: { de: 'Von Feld 10 bis Feld 20 wird zehnmal verdoppelt. Das gibt das 2¹⁰ = 1024-Fache: 524 288 statt 512 Körner.', zh: '从第 10 格到第 20 格翻倍了十次，也就是 2¹⁰ = 1024 倍：524 288 粒，而不是 512 粒。', en: 'From square 10 to square 20 there are ten doublings. That gives 2¹⁰ = 1024 times as much: 524,288 instead of 512 grains.' }
    },
    {
      claim: { de: '„2¹⁰ ist 2 · 10, also 20.“', zh: '“2¹⁰ 就是 2 · 10，等于 20。”', en: '“2¹⁰ is 2 · 10, so 20.”' },
      fix: { de: 'Die Hochzahl sagt, wie oft die 2 als Faktor vorkommt: 2¹⁰ ist ein Produkt aus zehn Zweien und ergibt 1024.', zh: '指数表示 2 作为因数出现几次：2¹⁰ 是十个 2 相乘，等于 1024。', en: 'The exponent says how many times 2 appears as a factor: 2¹⁰ is a product of ten twos and gives 1024.' }
    },
    {
      claim: { de: '„63 Felder zusammen haben sicher viel mehr Körner als das eine letzte Feld.“', zh: '“63 个格子加起来，肯定比最后那一格多得多。”', en: '“63 squares together surely hold many more grains than the single last square.”' },
      fix: { de: 'Beim Verdoppeln hat jedes Feld genau ein Korn mehr als alle Felder davor zusammen. Das letzte Feld allein hat also mehr als die Hälfte aller Körner.', zh: '在翻倍的情况下，每一格都正好比前面所有格的总和多一粒。所以仅最后一格就占全部米粒的一半以上。', en: 'With doubling, each square holds exactly one grain more than all the squares before it together. So the last square alone holds more than half of all grains.' }
    }
  ],
  life: {
    de: `Am Ende des Bretts wären es bei 0,02 g je Korn etwa 370 Milliarden Tonnen Reis, so viel wie mehrere hundert Jahre der heutigen Weltreisernte. Der Erfinder der Legende hätte also nie bezahlt werden können.

Zweierpotenzen begegnen dir beim Computer: Mit 8 Bit, also 8 Stellen aus 0 und 1, lassen sich 2⁸ = 256 verschiedene Muster bilden. Jedes weitere Bit verdoppelt die Anzahl.

Auch ein K.-o.-Turnier passt dazu. Bei 64 Spielern gibt es 6 Runden mit 32, 16, 8, 4, 2 und 1 Spiel, zusammen 63 Spiele. Das ist wieder 2⁶ − 1. Und Geld, das zu einem festen Zinssatz mit Zinseszins angelegt ist, wächst ebenfalls exponentiell, nur mit einem kleineren Faktor als 2.

In der nächsten Lektion „Summen aus Bauklötzen“ geht es um weitere Summen: Du baust sie aus Würfeln, bis du die Formel sehen kannst.`,
    zh: `按每粒 0.02 g 计算，整个棋盘的米约有 3700 亿吨，相当于今天全世界几百年的稻米产量。所以传说里的那位发明者根本不可能拿到奖赏。

在计算机里你也会遇到 2 的幂：8 个比特，也就是 8 位 0 和 1，可以组成 2⁸ = 256 种不同的排列。每增加一个比特，种数就翻一倍。

淘汰赛也是如此。64 名选手要赛 6 轮，各轮有 32、16、8、4、2、1 场比赛，一共 63 场，又是 2⁶ − 1。按固定利率计复利的存款同样是指数增长，只是倍数比 2 小。

下一课“积木搭出来的求和公式”研究另一些求和：你用小方块把它们搭出来，直到看出公式。`,
    en: `At 0.02 g per grain, the whole board would hold about 370 billion tonnes of rice, as much as several hundred years of today’s world rice harvest. So the inventor in the legend could never have been paid.

You meet powers of two in computers: with 8 bits, that is 8 places of 0 and 1, you can form 2⁸ = 256 different patterns. Each extra bit doubles the number.

A knockout tournament fits too. With 64 players there are 6 rounds with 32, 16, 8, 4, 2 and 1 matches, 63 matches altogether. That is 2⁶ − 1 again. And money invested at a fixed interest rate with compound interest also grows exponentially, only with a factor smaller than 2.

The next lesson, “Sums built from blocks”, is about other sums: you build them from cubes until you can see the formula.`
  },
  quiz: [
    {
      q: { de: 'Wie viele Körner liegen auf Feld 12?', zh: '第 12 格上有多少粒米？', en: 'How many grains are on square 12?' },
      options: [{ de: '2048', zh: '2048', en: '2048' }, { de: '4096', zh: '4096', en: '4096' }, { de: '24', zh: '24', en: '24' }],
      answer: 0,
      explain: { de: 'Feld 12 braucht 11 Verdopplungen: 2¹¹ = 2048.', zh: '第 12 格要翻倍 11 次：2¹¹ = 2048。', en: 'Square 12 needs 11 doublings: 2¹¹ = 2048.' }
    },
    {
      q: { de: 'Wie viele Körner liegen auf den Feldern 1 bis 7 zusammen?', zh: '第 1 到第 7 格合计有多少粒米？', en: 'How many grains are on squares 1 to 7 together?' },
      options: [{ de: '127', zh: '127', en: '127' }, { de: '128', zh: '128', en: '128' }, { de: '64', zh: '64', en: '64' }],
      answer: 0,
      explain: { de: '2⁷ − 1 = 127. Die 64 liegen nur auf Feld 7 allein, und 128 auf Feld 8.', zh: '2⁷ − 1 = 127。64 只是第 7 格一格的数量，128 是第 8 格的数量。', en: '2⁷ − 1 = 127. The 64 lie on square 7 alone, and 128 on square 8.' }
    },
    {
      q: { de: 'Auf welchem Feld liegen 8-mal so viele Körner wie auf Feld 25?', zh: '哪一格的米粒是第 25 格的 8 倍？', en: 'Which square holds 8 times as many grains as square 25?' },
      options: [{ de: 'auf Feld 28', zh: '第 28 格', en: 'square 28' }, { de: 'auf Feld 33', zh: '第 33 格', en: 'square 33' }, { de: 'auf Feld 29', zh: '第 29 格', en: 'square 29' }],
      answer: 0,
      explain: { de: '8 = 2³, also drei Verdopplungen: von Feld 25 zu Feld 28.', zh: '8 = 2³，也就是翻倍三次：从第 25 格到第 28 格。', en: '8 = 2³, so three doublings: from square 25 to square 28.' }
    }
  ],
  ledger: [
    { v: 128, calc: () => 2 ** 7, note: 'square 8' },
    { v: 255, calc: () => 2 ** 8 - 1, note: 'sum to 8' },
    { v: 1024, calc: () => 2 ** 10, note: 'square 11' },
    { v: 512, calc: () => 2 ** 9, note: 'square 10' },
    { v: 524287, calc: () => 2 ** 19 - 1, note: 'sum to 19' },
    { v: 0.02, calc: () => 0.02, note: 'grain mass in g' },
    { v: 1023, calc: () => 2 ** 10 - 1, note: 'sum to 10' },
    { v: 2047, calc: () => 2 ** 11 - 1, note: 'sum to 11' },
    { v: 262144, calc: () => 2 ** 18, note: 'square 19' },
    { v: 524288, calc: () => 2 ** 19, note: 'square 20' },
    { v: 1048575, calc: () => 2 ** 20 - 1, note: 'sum to 20' },
    { v: 5, calc: () => Math.round(255 * 0.02), note: 'mass to 8 in g' },
    { v: 20, calc: () => Math.round(1023 * 0.02), note: 'mass to 10 in g' },
    { v: 41, calc: () => Math.round(2047 * 0.02), note: 'mass to 11 in g' },
    { v: 10.5, calc: () => Math.round(524287 * 0.02 / 100) / 10, note: 'mass to 19 in kg' },
    { v: 21, calc: () => Math.round(1048575 * 0.02 / 1000), note: 'mass to 20 in kg' },
    { v: 9.2, calc: () => Math.round(2 ** 63 / 1e17) / 10, note: 'square 64, mantissa' },
    { v: 1.8, calc: () => Math.round((2 ** 64 - 1) / 1e18) / 10, note: 'total, mantissa' },
    { v: 63001, calc: () => 1 + 63 * 1000, note: 'linear comparison' },
    { v: 370e9, calc: () => Math.round((2 ** 64 - 1) * 0.02 / 1e6 / 1e10) * 1e10, note: 'total mass in t' },
    { v: 256, calc: () => 2 ** 8, note: '8 bits' },
    { v: 63, calc: () => 32 + 16 + 8 + 4 + 2 + 1, note: 'tournament matches' },
    { v: 2048, calc: () => 2 ** 11, note: 'quiz square 12' },
    { v: 127, calc: () => 2 ** 7 - 1, note: 'quiz sum to 7' },
    { v: 28, calc: () => 25 + 3, note: 'quiz' },
    { v: 5.4, calc: () => Math.round(2 ** 29 / 1e7) / 10, note: 'square 30, mantissa' },
    { v: 1.1, calc: () => Math.round((2 ** 30 - 1) / 1e8) / 10, note: 'sum to 30, mantissa' },
    { v: 21, calc: () => Math.floor((2 ** 30 - 1) * 0.02 / 1e6), note: 'mass to 30 in t (shown value)' },
    { v: 16, calc: () => 2 ** 4, note: '2^4' },
    { v: 1.6, calc: () => 16 * 1e18 / 1e19, note: 'estimate, mantissa' }
  ]
});
