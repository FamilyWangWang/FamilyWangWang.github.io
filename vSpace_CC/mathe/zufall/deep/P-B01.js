/* P-B01 · Wissen: Laplace-Wahrscheinlichkeit / 古典概型 / Equally likely outcomes */
Lab.deep({
  id: 'P-B01',
  lead: {
    de: 'Wenn bei einem [[zufallsexperiment]] alle Ergebnisse gleich wahrscheinlich sind, kannst du die [[wahrscheinlichkeit]] durch Zählen bestimmen: **günstige Ergebnisse : alle Ergebnisse**. Die Bedingung „gleich wahrscheinlich“ musst du aber immer zuerst prüfen.',
    zh: '如果一个[[zufallsexperiment]]的所有结果可能性都相同，你就可以靠数数求出[[wahrscheinlichkeit]]：**有利结果数 ÷ 所有结果数**。不过，一定要先检查“可能性相同”这个条件。',
    en: 'If all outcomes of a [[zufallsexperiment]] are equally likely, you can find the [[wahrscheinlichkeit]] by counting: **favourable outcomes ÷ all outcomes**. But you must always check the condition “equally likely” first.'
  },
  seen: {
    de: `Zuerst stand vor dir ein [[gluecksrad]] mit vier gleich großen Feldern 1, 2, 3, 4. Du solltest vorhersagen, wie wahrscheinlich eine gerade Zahl ist, also die 2 oder die 4.

Dann hast du mindestens 200-mal gedreht. Die Tabelle zählt für jedes Feld, wie oft es kam (**absolut**), und welcher Anteil aller Drehungen das ist (**relativ**). Nach 200 Drehungen könnte sie so aussehen:

<table><tr><th>Feld</th><th>absolut</th><th>relativ</th></tr><tr><td>1</td><td>47</td><td>0,235</td></tr><tr><td>2</td><td>53</td><td>0,265</td></tr><tr><td>3</td><td>46</td><td>0,230</td></tr><tr><td>4</td><td>54</td><td>0,270</td></tr></table>

Gerade Zahlen kamen hier 107-mal, die [[rel_haeufigkeit]] ist also 107 : 200 = 0,535. Deine Zahlen sind sicher etwas anders, denn jede Drehung ist Zufall. Meistens liegen sie aber in der Nähe von 0,5.

Danach kam ein anderes Rad: Die 1 bedeckt die halbe Scheibe, die 2 und die 3 je ein Viertel. Nach mindestens 500 Drehungen hast du **Wahrscheinlichkeiten zeigen** eingeschaltet. Nun standen in der Tabelle auch die Winkel 180°, 90° und 90° und die Wahrscheinlichkeiten 1/2, 1/4 und 1/4. Die 1 kam in etwa der Hälfte aller Drehungen.`,
    zh: `一开始你面前是一个[[gluecksrad]]，有四个一样大的格子 1、2、3、4。你要先猜一猜转到偶数（也就是 2 或 4）的概率。

然后你至少转了 200 次。表格记录每一格出现了多少次（**频数**），以及它占全部转动次数的比例（**频率**）。转了 200 次后，表格可能是这样的：

<table><tr><th>格</th><th>频数</th><th>频率</th></tr><tr><td>1</td><td>47</td><td>0.235</td></tr><tr><td>2</td><td>53</td><td>0.265</td></tr><tr><td>3</td><td>46</td><td>0.230</td></tr><tr><td>4</td><td>54</td><td>0.270</td></tr></table>

这里偶数出现了 107 次，所以[[rel_haeufigkeit]]是 107 ÷ 200 = 0.535。你的数一定会有些不同，因为每次转动都是随机的。不过它们多半在 0.5 附近。

接着换了另一个转盘：1 占了半个圆，2 和 3 各占四分之一。你至少转了 500 次，然后打开了**显示概率**。这时表格里还多出了角度 180°、90°、90° 和概率 1/2、1/4、1/4。大约一半的转动停在了 1 上。`,
    en: `First you had a [[gluecksrad]] with four equal sectors 1, 2, 3, 4. You were asked to predict how likely an even number is, that is, the 2 or the 4.

Then you spun at least 200 times. The table counts how often each sector came up (**count**) and what share of all spins that is (**relative**). After 200 spins it could look like this:

<table><tr><th>Sector</th><th>count</th><th>relative</th></tr><tr><td>1</td><td>47</td><td>0.235</td></tr><tr><td>2</td><td>53</td><td>0.265</td></tr><tr><td>3</td><td>46</td><td>0.230</td></tr><tr><td>4</td><td>54</td><td>0.270</td></tr></table>

Here even numbers came up 107 times, so the [[rel_haeufigkeit]] is 107 ÷ 200 = 0.535. Your numbers are surely a bit different, because every spin is chance. But mostly they are close to 0.5.

Next came a different wheel: the 1 covers half the disc, the 2 and the 3 a quarter each. After at least 500 spins you switched on **Show probabilities**. Now the table also showed the angles 180°, 90° and 90° and the probabilities 1/2, 1/4 and 1/4. The 1 came up in about half of all spins.`
  },
  why: {
    de: `Warum darf man einfach zählen? Überlege so: Beim ersten Rad sind alle vier Felder gleich groß. Keines ist bevorzugt, also hat jedes dieselbe Wahrscheinlichkeit p. Bei jeder Drehung kommt **genau eines** der vier Felder. Zusammen ergeben die vier Wahrscheinlichkeiten deshalb 1, also 100 %. Aus 4 · p = 1 folgt p = 1/4.

Zum [[ereignis]] „gerade Zahl“ gehören zwei Felder. Sie schließen sich aus: Der Zeiger kann nicht gleichzeitig auf der 2 und auf der 4 stehen. Darum darfst du addieren: 1/4 + 1/4 = 2/4.

Genauso geht es immer: Gibt es n gleich wahrscheinliche Ergebnisse, hat jedes die Wahrscheinlichkeit 1/n. Sind k davon günstig, addierst du k-mal 1/n und erhältst k/n.

Beim zweiten Rad klappt der erste Schritt nicht. Das Feld 1 ist doppelt so groß wie das Feld 2, die drei Ergebnisse sind nicht gleich wahrscheinlich. Du kannst aber das große Feld in zwei Viertel zerschneiden. Dann hat das Rad vier gleich große Stücke mit den Zahlen 1, 1, 2, 3, und du darfst wieder zählen. Das ist wie bei einer Pizza: Wer zwei von vier gleichen Stücken bekommt, hat die Hälfte.

Die Wahrscheinlichkeit ist eine feste Zahl, die zum Rad gehört. Die relative Häufigkeit ist das, was du gemessen hast. Sie schwankt von Versuch zu Versuch. Bei sehr vielen Drehungen liegt sie aber meist nahe bei der Wahrscheinlichkeit.`,
    zh: `为什么可以直接数数呢？这样想：第一个转盘的四个格子一样大，没有哪一格更占便宜，所以每一格的概率相同，记作 p。每转一次，出现的**正好是**四格中的一格。因此四个概率加起来是 1，也就是 100 %。由 4 · p = 1 得到 p = 1/4。

[[ereignis]]“偶数”包含两个格子。它们不能同时发生：指针不可能既停在 2 上又停在 4 上。所以可以相加：1/4 + 1/4 = 2/4。

一般情况也是这样：如果有 n 个可能性相同的结果，每个结果的概率就是 1/n。其中有利的有 k 个，把 1/n 加 k 次，就得到 k/n。

第二个转盘在第一步就行不通了。格子 1 是格子 2 的两倍大，三种结果的可能性并不相同。不过你可以把大格子切成两个四分之一。这样转盘就有四块一样大的部分，上面的数是 1、1、2、3，又可以数数了。这就像切比萨：四块一样大的里面拿到两块，就是拿到了一半。

概率是一个固定的数，由转盘本身决定。频率是你实际测到的结果，每次试验都会有些起伏。不过转的次数非常多时，它通常会接近概率。`,
    en: `Why may you simply count? Think like this: on the first wheel all four sectors are the same size. None is favoured, so each has the same probability p. Every spin gives **exactly one** of the four sectors. So the four probabilities together make 1, that is, 100 %. From 4 · p = 1 it follows that p = 1/4.

The [[ereignis]] “even number” consists of two sectors. They exclude each other: the pointer cannot be on the 2 and on the 4 at the same time. So you may add: 1/4 + 1/4 = 2/4.

It always works this way: if there are n equally likely outcomes, each has probability 1/n. If k of them are favourable, you add 1/n k times and get k/n.

On the second wheel the first step fails. Sector 1 is twice as large as sector 2, so the three outcomes are not equally likely. But you can cut the large sector into two quarters. Then the wheel has four equal pieces with the numbers 1, 1, 2, 3, and you may count again. It is like a pizza: if you get two of four equal slices, you have half.

The probability is a fixed number that belongs to the wheel. The relative frequency is what you measured. It varies from one experiment to the next. With very many spins, however, it is usually close to the probability.`
  },
  formula: {
    intro: {
      de: 'Die Laplace-Regel gilt nur beim [[laplace]], also wenn alle Ergebnisse gleich wahrscheinlich sind.',
      zh: '下面的公式只适用于[[laplace]]，也就是所有结果可能性都相同的情况。',
      en: 'The Laplace rule holds only for an [[laplace]], that is, when all outcomes are equally likely.'
    },
    eq: { de: 'P(E) = günstige Ergebnisse : alle Ergebnisse', zh: 'P(E) = 有利结果数 ÷ 所有结果数', en: 'P(E) = favourable outcomes ÷ all outcomes' },
    read: {
      de: 'P von E ist gleich Anzahl der günstigen Ergebnisse durch Anzahl aller Ergebnisse.',
      zh: '事件 E 的概率等于有利结果的个数除以所有结果的个数。',
      en: 'P of E equals the number of favourable outcomes divided by the number of all outcomes.'
    },
    symbols: [
      ['E', { de: 'das Ereignis, zum Beispiel „gerade Zahl“', zh: '事件，例如“偶数”', en: 'the event, for example “even number”' }],
      ['P(E)', { de: 'Wahrscheinlichkeit von E: eine Zahl von 0 bis 1 (ohne Einheit)', zh: 'E 的概率：0 到 1 之间的数（没有单位）', en: 'probability of E: a number from 0 to 1 (no unit)' }]
    ],
    example: {
      de: `Erstes Rad, E = „gerade Zahl“: günstig sind 2 und 4, alle Ergebnisse sind 1, 2, 3, 4. Also P(E) = 2/4 = 1/2 = 0,5 = 50 %.

Zweites Rad, in Viertel zerlegt (1, 1, 2, 3): P(1) = 2/4 = 1/2. Mit dem Winkel kommt dasselbe heraus: 180° : 360° = 1/2.`,
      zh: `第一个转盘，E = “偶数”：有利结果是 2 和 4，所有结果是 1、2、3、4。所以 P(E) = 2/4 = 1/2 = 0.5 = 50 %。

第二个转盘，分成四个四分之一（1、1、2、3）：P(1) = 2/4 = 1/2。用角度算结果一样：180° ÷ 360° = 1/2。`,
      en: `First wheel, E = “even number”: 2 and 4 are favourable, all outcomes are 1, 2, 3, 4. So P(E) = 2/4 = 1/2 = 0.5 = 50 %.

Second wheel, cut into quarters (1, 1, 2, 3): P(1) = 2/4 = 1/2. The angle gives the same: 180° ÷ 360° = 1/2.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Es gibt drei Zahlen, also hat jede die Wahrscheinlichkeit 1/3.“', zh: '“有三个数，所以每个数的概率都是 1/3。”', en: '"There are three numbers, so each has probability 1/3."' },
      fix: {
        de: 'Die Anzahl der Ergebnisse sagt nichts darüber, ob sie gleich wahrscheinlich sind. Beim zweiten Rad ist P(1) = 1/2, P(2) = 1/4 und P(3) = 1/4.',
        zh: '结果有几个，并不能说明它们的可能性是否相同。在第二个转盘上，P(1) = 1/2，P(2) = 1/4，P(3) = 1/4。',
        en: 'The number of outcomes says nothing about whether they are equally likely. On the second wheel P(1) = 1/2, P(2) = 1/4 and P(3) = 1/4.'
      }
    },
    {
      claim: { de: '„P = 1/2 heißt: Von 200 Drehungen sind genau 100 gerade.“', zh: '“P = 1/2 意思是：转 200 次，正好 100 次是偶数。”', en: '"P = 1/2 means: of 200 spins exactly 100 are even."' },
      fix: {
        de: 'Die Wahrscheinlichkeit sagt, was man auf lange Sicht ungefähr erwartet. In einer einzelnen Versuchsreihe können es auch 93 oder 107 sein.',
        zh: '概率说的是：从长期来看大约会怎样。在某一组试验里，也可能是 93 次或 107 次。',
        en: 'The probability says what you expect roughly in the long run. In one particular series it may just as well be 93 or 107.'
      }
    },
    {
      claim: { de: '„Dreimal hintereinander kam die 1, jetzt ist sie weniger wahrscheinlich.“', zh: '“已经连着出现三次 1，下一次出现 1 的可能性就小了。”', en: '"The 1 came three times in a row, so now it is less likely."' },
      fix: {
        de: 'Das Rad hat kein Gedächtnis. Bei jeder Drehung sind die Felder so groß wie vorher, also bleiben alle Wahrscheinlichkeiten gleich.',
        zh: '转盘没有记忆。每一次转动时格子的大小都和原来一样，所以各个概率都不变。',
        en: 'The wheel has no memory. In every spin the sectors are as large as before, so all probabilities stay the same.'
      }
    }
  ],
  life: {
    de: `Das Zählen hilft dir bei vielen Spielen. Ein fairer Würfel zeigt jede Zahl mit der Wahrscheinlichkeit 1/6. Beim Losen ist es ähnlich. Sind alle Zettel gleich und gut gemischt, hat jeder dieselbe Chance, gezogen zu werden. Wer statt einem Zettel zwei mit dem eigenen Namen in den Topf wirft, verdoppelt die Zahl seiner günstigen Ergebnisse. Vor einem Fußballspiel wirft die Schiedsrichterin oder der Schiedsrichter eine Münze, weil beide Seiten die gleiche Chance haben sollen.

In der nächsten Lektion „Das Glücksrad: Wahrscheinlichkeit als Winkel“ geht es um Räder, deren Felder verschieden groß sind.`,
    zh: `很多游戏里都可以用数数的办法。一个均匀的骰子，每个点数出现的概率都是 1/6。抽签也类似：如果纸条都一样并且充分混匀，每张被抽到的机会就相同。谁往罐子里放两张写着自己名字的纸条，他的有利结果数就变成两倍。足球比赛前裁判抛硬币，就是为了让双方机会均等。

下一课《转盘：用角度表示概率》研究的是格子大小不同的转盘。`,
    en: `Counting helps you in many games. A fair die shows each number with probability 1/6. Drawing lots is similar. If all slips are alike and well mixed, each has the same chance of being drawn. Someone who puts two slips with their name into the pot instead of one doubles their number of favourable outcomes. Before a football match the referee tosses a coin, because both sides should have the same chance.

The next lesson, “The spinner: probability as an angle”, is about wheels whose sectors have different sizes.`
  },
  quiz: [
    {
      q: { de: 'Ein fairer Würfel mit den Zahlen 1 bis 6 wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für eine Zahl größer als 4?', zh: '掷一次均匀的骰子（点数 1 到 6）。点数大于 4 的概率是多少？', en: 'A fair die with the numbers 1 to 6 is thrown once. What is the probability of a number greater than 4?' },
      options: [
        { de: '1/3', zh: '1/3', en: '1/3' },
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '1/6', zh: '1/6', en: '1/6' },
        { de: '2/3', zh: '2/3', en: '2/3' }
      ],
      answer: 0,
      explain: { de: 'Günstig sind nur die 5 und die 6, also 2 von 6: 2/6 = 1/3. Die 4 selbst ist nicht größer als 4.', zh: '有利的只有 5 和 6，即 6 个中的 2 个：2/6 = 1/3。4 本身并不大于 4。', en: 'Only 5 and 6 are favourable, so 2 out of 6: 2/6 = 1/3. The 4 itself is not greater than 4.' }
    },
    {
      q: { de: 'In einem Beutel liegen 5 rote und 3 blaue, sonst völlig gleiche Kugeln. Du ziehst blind eine. Wie groß ist P(blau)?', zh: '袋子里有 5 个红球和 3 个蓝球，除颜色外完全相同。你不看着摸出一个。P(蓝) 是多少？', en: 'A bag holds 5 red and 3 blue balls, otherwise exactly alike. You draw one blindly. What is P(blue)?' },
      options: [
        { de: '3/8', zh: '3/8', en: '3/8' },
        { de: '3/5', zh: '3/5', en: '3/5' },
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '1/3', zh: '1/3', en: '1/3' }
      ],
      answer: 0,
      explain: { de: 'Jede der 8 Kugeln ist gleich wahrscheinlich, 3 sind blau: 3/8. Die Farben selbst sind nicht gleich wahrscheinlich.', zh: '8 个球中每一个被摸到的可能性相同，蓝球有 3 个：3/8。两种颜色的可能性并不相同。', en: 'Each of the 8 balls is equally likely, 3 are blue: 3/8. The two colours themselves are not equally likely.' }
    },
    {
      q: { de: 'Bei welchem Versuch sind die genannten Ergebnisse alle gleich wahrscheinlich?', zh: '下面哪个试验中，所列的结果可能性全都相同？', en: 'In which experiment are the listed outcomes all equally likely?' },
      options: [
        { de: 'Fairer Würfel: die Zahlen 1 bis 6', zh: '均匀的骰子：点数 1 到 6', en: 'Fair die: the numbers 1 to 6' },
        { de: 'Zwei faire Würfel: die Augensummen 2 bis 12', zh: '两个均匀的骰子：点数之和 2 到 12', en: 'Two fair dice: the sums 2 to 12' },
        { de: 'Rad mit 180°, 90°, 90°: die Zahlen 1, 2, 3', zh: '180°、90°、90° 的转盘：数字 1、2、3', en: 'Wheel with 180°, 90°, 90°: the numbers 1, 2, 3' }
      ],
      answer: 0,
      explain: { de: 'Beim fairen Würfel ist keine Seite bevorzugt. Die Summe 7 entsteht auf mehr Arten als die Summe 2, und beim Rad ist das Feld 1 doppelt so groß.', zh: '均匀的骰子没有哪一面更占便宜。和为 7 的组合比和为 2 的多；转盘上格子 1 是其他格子的两倍大。', en: 'On a fair die no face is favoured. The sum 7 can be made in more ways than the sum 2, and on the wheel sector 1 is twice as large.' }
    }
  ],
  ledger: [
    { v: 107, calc: () => 53 + 54, note: 'even spins in sample table' },
    { v: 200, calc: () => 47 + 53 + 46 + 54, note: 'sample spins' },
    { v: 47, calc: () => 47, note: 'sample count' }, { v: 53, calc: () => 53, note: 'sample count' },
    { v: 46, calc: () => 46, note: 'sample count' }, { v: 54, calc: () => 54, note: 'sample count' },
    { v: 0.235, calc: () => 47 / 200, note: 'rel 1' }, { v: 0.265, calc: () => 53 / 200, note: 'rel 2' },
    { v: 0.23, calc: () => 46 / 200, note: 'rel 3' }, { v: 0.27, calc: () => 54 / 200, note: 'rel 4' },
    { v: 0.535, calc: () => 107 / 200, note: 'rel even' },
    { v: 0.5, calc: () => 2 / 4, note: 'P(even)' },
    { v: 50, calc: () => 100 * 2 / 4, note: 'percent' },
    { v: 180, calc: () => 360 * 2 / 4, note: 'angle of 1' },
    { v: 90, calc: () => 360 / 4, note: 'angle of 2 and 3' },
    { v: 100, calc: () => 200 / 2, note: 'expected even of 200' },
    { v: 93, calc: () => 200 - 107, note: 'example deviation below' },
    { v: 500, calc: () => 500, note: 'spins asked for in the lesson task' },
    { v: 360, calc: () => 180 + 90 + 90, note: 'full turn' }
  ]
});
