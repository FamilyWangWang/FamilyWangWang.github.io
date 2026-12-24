/* P-C06 · Wissen: Der Boxplot / 箱线图 / The box plot */
Lab.deep({
  id: 'P-C06',
  lead: {
    de: 'Ein **Boxplot** fasst eine ganze Datenliste in fünf Zahlen zusammen: Minimum, unteres Quartil Q1, Median, oberes Quartil Q3 und Maximum. So siehst du auf einen Blick, wo die Mitte der Daten liegt, wie weit sie streuen und ob ein Wert aus der Reihe fällt.',
    zh: '**箱线图**用五个数概括一整组数据：最小值、下四分位数 Q1、中位数、上四分位数 Q3 和最大值。一眼就能看出数据的中间在哪里、分散得有多开，以及有没有哪个值特别突出。',
    en: 'A **box plot** sums up a whole list of data in five numbers: minimum, lower quartile Q1, median, upper quartile Q3 and maximum. At a glance you see where the middle of the data is, how widely they spread and whether one value stands out.'
  },
  seen: {
    de: `Zehn Kinder haben den Ball 18, 21, 22, 24, 25, 27, 28, 30, 31 und 35 m weit geworfen (blau). Dazu kommt Lea (rot) als elftes Kind. Ihre Weite kannst du mit dem Regler **Leas Wurfweite** in Schritten von 2 m zwischen 10 m und 60 m einstellen.

Am Anfang waren es 36 m. Geordnet sieht die Liste so aus:

<table><tr><th>Platz</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr><tr><th>Weite in m</th><td>18</td><td>21</td><td>**22**</td><td>24</td><td>25</td><td>**27**</td><td>28</td><td>30</td><td>**31**</td><td>35</td><td>36</td></tr></table>

Unter dem Bild stand: Min 18 · Q1 22 · Median 27 · Q3 31 · Max 36 (in m), Ausreißer über 44,5 m.

Dann solltest du vorhersagen, was bei 60 m mit dem Median passiert: Er bleibt 27 m. Lea war schon bei 36 m die Weiteste und ist es bei 60 m erst recht.

In der ersten Aufgabe hast du Lea genau in die Mitte gesetzt: Bei 26 m sind fünf Würfe kürzer und fünf länger, der Median ist 26 m.

In der zweiten Aufgabe hast du die Ausreißergrenze gesucht. Bei 44 m reicht die rechte Antenne noch bis zu Lea. Bei 46 m endet sie bei 35 m, und im Diagramm steht bei 46 m ein Kreuz: Lea ist jetzt ein **Ausreißer**.`,
    zh: `十个孩子把球掷了 18、21、22、24、25、27、28、30、31 和 35 m（蓝色）。Lea（红色）是第十一个孩子。她的距离可以用滑块 **Lea 的投掷距离** 在 10 m 到 60 m 之间以 2 m 为一步调节。

一开始是 36 m。排好序后是这样的：

<table><tr><th>名次</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr><tr><th>距离（m）</th><td>18</td><td>21</td><td>**22**</td><td>24</td><td>25</td><td>**27**</td><td>28</td><td>30</td><td>**31**</td><td>35</td><td>36</td></tr></table>

图下面写着：最小 18 · Q1 22 · 中位数 27 · Q3 31 · 最大 36（单位 m），超过 44.5 m 为离群值。

接着你要预测：掷 60 m 时中位数会怎样？它仍是 27 m。36 m 时 Lea 已经是最远的，60 m 时当然还是。

第一个任务里，你把 Lea 正好放在中间：26 m 时，五个投掷更短，五个更长，中位数是 26 m。

第二个任务里，你寻找离群值的界限。44 m 时右侧的须仍然伸到 Lea 那里。46 m 时须只到 35 m，图表在 46 m 处画了一个叉号：Lea 现在是一个**离群值**。`,
    en: `Ten children threw the ball 18, 21, 22, 24, 25, 27, 28, 30, 31 and 35 m (blue). Lea (red) is the eleventh child. You can set her distance with the slider **Lea’s throw** between 10 m and 60 m in steps of 2 m.

At the start it was 36 m. In order, the list looks like this:

<table><tr><th>place</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr><tr><th>distance in m</th><td>18</td><td>21</td><td>**22**</td><td>24</td><td>25</td><td>**27**</td><td>28</td><td>30</td><td>**31**</td><td>35</td><td>36</td></tr></table>

Below the picture you read: min 18 · Q1 22 · median 27 · Q3 31 · max 36 (in m), outlier above 44.5 m.

Then you had to predict what happens to the median at 60 m: it stays 27 m. Lea was already the furthest at 36 m, and at 60 m all the more.

In the first task you put Lea exactly in the middle: at 26 m five throws are shorter and five are longer, and the median is 26 m.

In the second task you looked for the outlier limit. At 44 m the right whisker still reaches Lea. At 46 m it ends at 35 m, and the diagram shows a cross at 46 m: Lea is now an **outlier**.`
  },
  why: {
    de: `**Wie findet man die Kennwerte?** Zuerst wird geordnet. Der **Median** ist der Wert in der Mitte: Bei 11 Werten ist es der 6., denn davor und dahinter liegen je 5. Die untere Hälfte sind die Plätze 1 bis 5, ihre Mitte ist der 3. Wert: **Q1**. Die obere Hälfte sind die Plätze 7 bis 11, ihre Mitte ist der 9. Wert: **Q3**. So wird die Liste in vier ungefähr gleich große Gruppen geteilt. (Für Quartile gibt es mehrere Rechenregeln; hier gilt diese.) Stell dir vor, deine Klasse stellt sich der Größe nach auf: Du suchst die Person in der Mitte und dann die Mitte jeder Hälfte. Wie groß die Einzelnen genau sind, spielt für die Plätze keine Rolle, nur die Reihenfolge.

**Warum bewegt sich der Median kaum?** Nimm an, Lea wirft mindestens 28 m. Dann sind genau fünf Werte kleiner als 27 m (18, 21, 22, 24, 25) und genau fünf größer (28, 30, 31, 35 und Leas Wurf). Also steht 27 auf Platz 6, egal ob Lea 28 m oder 60 m wirft. Wirft Lea höchstens 24 m, zeigt dasselbe Abzählen: Der Median ist 25 m. Bei 26 m steht Lea selbst in der Mitte. Ein einzelner Wert kann den Median hier also nur zwischen 25 m und 27 m verschieben.

**Beim Mittelwert ist das anders.** Er ist die Summe geteilt durch 11. Bei 36 m ist die Summe 297 m, der Mittelwert 27 m. Bei 60 m ist die Summe 321 m, der Mittelwert etwa 29,2 m. Jeder zusätzliche Meter von Lea hebt ihn um ein Elftel Meter. (Den Mittelwert zeigt das Labor nicht an, du kannst ihn aber nachrechnen.)

**Warum misst man Ausreißer mit der Boxlänge?** Die Box zeigt, wie stark die mittlere Hälfte streut. Ein Wert fällt auf, wenn er im Vergleich dazu sehr weit draußen liegt. Die Spannweite (Maximum minus Minimum) wäre dafür ungeeignet, weil der auffällige Wert sie selbst vergrößert. Der Faktor 1,5 ist kein Naturgesetz, sondern eine **Vereinbarung**.

Die Antennen reichen bis zum kleinsten und größten Wert, der **kein** Ausreißer ist.`,
    zh: `**怎样找出这些特征值？**先排序。**中位数**是正中间的值：11 个数中是第 6 个，因为它前后各有 5 个。较小的一半是第 1 到第 5 名，它的中间是第 3 个数：**Q1**。较大的一半是第 7 到第 11 名，它的中间是第 9 个数：**Q3**。这样数据就被分成大小大致相同的四组。（四分位数有几种算法，这里用的是这一种。）想象全班按身高排队：先找正中间的人，再找每一半的中间。每个人具体有多高对名次无关紧要，重要的只是顺序。

**为什么中位数几乎不动？**假设 Lea 至少掷 28 m。那么恰好有五个值小于 27 m（18、21、22、24、25），恰好有五个大于 27 m（28、30、31、35 和 Lea 的成绩）。所以 27 排第 6，不管 Lea 掷 28 m 还是 60 m。如果 Lea 最多掷 24 m，同样数一数可知中位数是 25 m。26 m 时 Lea 自己排在中间。所以在这里，单独一个值只能让中位数在 25 m 到 27 m 之间移动。

**平均数就不一样了。**它是总和除以 11。36 m 时总和是 297 m，平均数 27 m。60 m 时总和是 321 m，平均数约 29.2 m。Lea 每多掷一米，平均数就提高十一分之一米。（实验室不显示平均数，但你可以自己算。）

**为什么用箱长来判断离群值？**箱子表示中间一半数据有多分散。和它相比离得很远的值才显得特别。用极差（最大值减最小值）就不合适，因为那个特别的值本身就会把极差拉大。系数 1.5 不是自然定律，而是一种**约定**。

两侧的须伸到**不是**离群值的最小值和最大值。`,
    en: `**How do you find the key values?** First you sort. The **median** is the value in the middle: with 11 values it is the 6th, because 5 lie before it and 5 after it. The lower half is places 1 to 5, and its middle is the 3rd value: **Q1**. The upper half is places 7 to 11, and its middle is the 9th value: **Q3**. This divides the list into four groups of roughly equal size. (There are several rules for calculating quartiles; this is the one used here.) Imagine your class lining up by height: you look for the person in the middle and then for the middle of each half. How tall each one is exactly does not matter for the places, only the order.

**Why does the median hardly move?** Suppose Lea throws at least 28 m. Then exactly five values are smaller than 27 m (18, 21, 22, 24, 25) and exactly five are larger (28, 30, 31, 35 and Lea’s throw). So 27 is in place 6, whether Lea throws 28 m or 60 m. If Lea throws at most 24 m, the same counting shows that the median is 25 m. At 26 m Lea is in the middle herself. So here a single value can only shift the median between 25 m and 27 m.

**The mean is different.** It is the sum divided by 11. At 36 m the sum is 297 m and the mean 27 m. At 60 m the sum is 321 m and the mean about 29.2 m. Every extra metre from Lea raises it by one eleventh of a metre. (The lab does not show the mean, but you can work it out.)

**Why are outliers measured with the box length?** The box shows how much the middle half spreads. A value stands out if it lies very far out compared with that. The range (maximum minus minimum) would be unsuitable, because the unusual value makes it larger itself. The factor 1.5 is not a law of nature but a **convention**.

The whiskers reach to the smallest and largest values that are **not** outliers.`
  },
  formula: {
    intro: {
      de: 'Aus Q1 und Q3 berechnest du die Länge der Box und damit die Grenzen für Ausreißer.',
      zh: '由 Q1 和 Q3 可以算出箱长，进而算出离群值的界限。',
      en: 'From Q1 and Q3 you calculate the length of the box and with it the limits for outliers.'
    },
    eq: { de: 'IQR = Q3 − Q1    G_oben = Q3 + 1,5 · IQR    G_unten = Q1 − 1,5 · IQR', zh: 'IQR = Q3 − Q1    G_上 = Q3 + 1.5 · IQR    G_下 = Q1 − 1.5 · IQR', en: 'IQR = Q3 − Q1    G_upper = Q3 + 1.5 · IQR    G_lower = Q1 − 1.5 · IQR' },
    read: {
      de: 'Der Quartilsabstand ist Q3 minus Q1. Die obere Grenze liegt anderthalb Quartilsabstände über Q3, die untere ebenso weit unter Q1.',
      zh: '四分位距等于 Q3 减 Q1。上界比 Q3 高一个半四分位距，下界比 Q1 低同样多。',
      en: 'The interquartile range is Q3 minus Q1. The upper limit is one and a half interquartile ranges above Q3, the lower one just as far below Q1.'
    },
    symbols: [
      ['Q1, Q3', { de: 'unteres und oberes Quartil, hier in m', zh: '下四分位数和上四分位数，这里单位是 m', en: 'lower and upper quartile, here in m' }],
      ['IQR', { de: 'Quartilsabstand (Länge der Box), hier in m', zh: '四分位距（箱长），这里单位是 m', en: 'interquartile range (length of the box), here in m' }],
      [{ de: 'G_oben, G_unten', zh: 'G_上, G_下', en: 'G_upper, G_lower' }, { de: 'Grenzen: Werte darüber bzw. darunter sind Ausreißer', zh: '界限：高于上界或低于下界的值是离群值', en: 'limits: values above or below them are outliers' }]
    ],
    example: {
      de: `Bei Leas 36 m (und bei allen Weiten ab 31 m) ist Q1 = 22 m und Q3 = 31 m.

IQR = 31 m − 22 m = **9 m**

G_oben = 31 m + 1,5 · 9 m = **44,5 m**

G_unten = 22 m − 1,5 · 9 m = **8,5 m**

44 m liegt noch innerhalb, 46 m liegt darüber. Unter 8,5 m gibt es hier keinen Wert. Die Grenze kann sich mit den Daten ändern: Bei Leas 26 m ist Q3 = 30 m, dann liegt die obere Grenze bei 42 m.`,
      zh: `Lea 掷 36 m 时（以及所有不小于 31 m 的距离时），Q1 = 22 m，Q3 = 31 m。

IQR = 31 m − 22 m = **9 m**

G_上 = 31 m + 1.5 · 9 m = **44.5 m**

G_下 = 22 m − 1.5 · 9 m = **8.5 m**

44 m 还在界内，46 m 在界外。这里没有小于 8.5 m 的值。界限会随数据改变：Lea 掷 26 m 时 Q3 = 30 m，上界就是 42 m。`,
      en: `With Lea’s 36 m (and with every distance from 31 m up), Q1 = 22 m and Q3 = 31 m.

IQR = 31 m − 22 m = **9 m**

G_upper = 31 m + 1.5 · 9 m = **44.5 m**

G_lower = 22 m − 1.5 · 9 m = **8.5 m**

44 m is still inside, 46 m is above it. There is no value below 8.5 m here. The limit can change with the data: with Lea’s 26 m, Q3 = 30 m, and then the upper limit is 42 m.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Median liegt genau in der Mitte zwischen Minimum und Maximum.“', zh: '“中位数正好在最小值和最大值的正中间。”', en: '"The median is exactly halfway between minimum and maximum."' },
      fix: {
        de: 'Der Median ist die Mitte nach **Plätzen**, nicht nach Metern. Bei Leas 60 m liegt die Mitte zwischen 18 m und 60 m bei 39 m, der Median aber bei 27 m.',
        zh: '中位数是按**名次**取中间，不是按米数。Lea 掷 60 m 时，18 m 和 60 m 的正中间是 39 m，而中位数是 27 m。',
        en: 'The median is the middle by **place**, not by metres. With Lea’s 60 m, halfway between 18 m and 60 m is 39 m, but the median is 27 m.'
      }
    },
    {
      claim: { de: '„Eine lange Antenne bedeutet, dass dort viele Werte liegen.“', zh: '“须很长，说明那里的数据很多。”', en: '"A long whisker means that many values lie there."' },
      fix: {
        de: 'Die Länge zeigt, wie weit die Werte streuen, nicht wie viele es sind. Bei 44 m ist die rechte Antenne 13 m lang, gehört aber zum selben oberen Viertel wie bei 36 m.',
        zh: '长度表示数值分散得多开，而不是有多少个。44 m 时右侧的须长 13 m，但它对应的仍是和 36 m 时一样的最高四分之一。',
        en: 'The length shows how widely the values spread, not how many there are. At 44 m the right whisker is 13 m long, but it belongs to the same upper quarter as at 36 m.'
      }
    },
    {
      claim: { de: '„Ein Ausreißer ist ein Messfehler und wird gestrichen.“', zh: '“离群值就是测量错误，应该删掉。”', en: '"An outlier is a measuring error and gets deleted."' },
      fix: {
        de: 'Die Regel sagt nur: Dieser Wert liegt ungewöhnlich weit draußen. Vielleicht wurde falsch gemessen, vielleicht wirft Lea einfach sehr weit. Man prüft nach und streicht nur mit gutem Grund.',
        zh: '这条规则只是说：这个值离得异常远。可能是量错了，也可能 Lea 就是掷得很远。应该先核实，只有理由充分才删去。',
        en: 'The rule only says: this value lies unusually far out. Maybe it was measured wrongly, maybe Lea simply throws very far. You check, and delete only with a good reason.'
      }
    }
  ],
  life: {
    de: `**Gruppen vergleichen:** Zeichnet man die Boxplots zweier Klassen übereinander auf dieselbe Achse, sieht man sofort, welche Klasse den höheren Median hat und bei welcher die mittlere Hälfte stärker streut. So lassen sich auch Messreihen oder Ergebnisse von Klassenarbeiten vergleichen.

**Median beim Einkommen:** Einige sehr hohe Einkommen heben den Mittelwert stark an, den Median kaum. Darum wird in der Statistik oft das mittlere Einkommen als Median angegeben.

Bisher hast du Daten beschrieben, die schon da sind. In der nächsten Lektion **Laplace-Wahrscheinlichkeit** fragst du, was bei einem Zufallsversuch zu erwarten ist, wenn alle Ergebnisse gleich wahrscheinlich sind.`,
    zh: `**比较不同的组：**把两个班的箱线图上下画在同一条数轴上，马上就能看出哪个班的中位数更大、哪个班中间一半的数据更分散。测量数据或考试成绩也可以这样比较。

**收入的中位数：**少数特别高的收入会明显抬高平均数，却几乎不影响中位数。所以统计中常用中位数来表示中等收入。

到现在为止，你描述的是已经有的数据。在下一课**古典概型**中，你要问：当所有结果出现的可能性相同时，一个随机试验可以期望出现什么。`,
    en: `**Comparing groups:** if you draw the box plots of two classes one above the other on the same axis, you see at once which class has the higher median and in which one the middle half spreads more. Series of measurements or test results can be compared the same way.

**Median income:** a few very high incomes raise the mean a lot, but hardly the median. That is why statistics often give the middle income as the median.

So far you have described data that already exist. In the next lesson, **Equally likely outcomes**, you ask what to expect in a random experiment when all outcomes are equally likely.`
  },
  quiz: [
    {
      q: { de: 'Daten: 3, 4, 6, 7, 9, 12, 20. Q1 und Q3 sind die Mitten der unteren und der oberen drei Werte. Wie lang ist die Box?', zh: '数据：3、4、6、7、9、12、20。Q1 和 Q3 分别是较小三个数和较大三个数的中间值。箱长是多少？', en: 'Data: 3, 4, 6, 7, 9, 12, 20. Q1 and Q3 are the middles of the lower and the upper three values. How long is the box?' },
      options: [
        { de: '8', zh: '8', en: '8' },
        { de: '17', zh: '17', en: '17' },
        { de: '7', zh: '7', en: '7' },
        { de: '12', zh: '12', en: '12' }
      ],
      answer: 0,
      explain: { de: 'Q1 = 4 und Q3 = 12, also IQR = 12 − 4 = 8. 17 ist die Spannweite, 7 der Median.', zh: 'Q1 = 4，Q3 = 12，所以 IQR = 12 − 4 = 8。17 是极差，7 是中位数。', en: 'Q1 = 4 and Q3 = 12, so IQR = 12 − 4 = 8. 17 is the range, 7 the median.' }
    },
    {
      q: { de: 'Q1 = 20 und Q3 = 28. Ausreißer ist, was mehr als 1,5 Boxlängen außerhalb der Box liegt. Welcher Wert ist ein Ausreißer?', zh: 'Q1 = 20，Q3 = 28。在箱子外超过 1.5 个箱长的值是离群值。哪个值是离群值？', en: 'Q1 = 20 and Q3 = 28. An outlier lies more than 1.5 box lengths outside the box. Which value is an outlier?' },
      options: [
        { de: '41', zh: '41', en: '41' },
        { de: '40', zh: '40', en: '40' },
        { de: '39', zh: '39', en: '39' },
        { de: '9', zh: '9', en: '9' }
      ],
      answer: 0,
      explain: { de: 'Boxlänge 8, also Grenzen 28 + 12 = 40 und 20 − 12 = 8. Nur 41 liegt außerhalb. 40 liegt genau auf der Grenze und nicht mehr als 1,5 Boxlängen entfernt.', zh: '箱长 8，所以界限是 28 + 12 = 40 和 20 − 12 = 8。只有 41 在界外。40 正好在界限上，并没有超过 1.5 个箱长。', en: 'Box length 8, so the limits are 28 + 12 = 40 and 20 − 12 = 8. Only 41 is outside. 40 lies exactly on the limit, not more than 1.5 box lengths away.' }
    },
    {
      q: { de: 'Die anderen zehn Weiten bleiben wie im Labor (18, 21, 22, 24, 25, 27, 28, 30, 31, 35 m). Lea wirft nur 10 m. Wie groß ist der Median der elf Würfe?', zh: '其他十个距离与实验室中相同（18、21、22、24、25、27、28、30、31、35 m）。Lea 只掷了 10 m。十一个投掷的中位数是多少？', en: 'The other ten distances stay as in the lab (18, 21, 22, 24, 25, 27, 28, 30, 31, 35 m). Lea throws only 10 m. What is the median of the eleven throws?' },
      options: [
        { de: '25 m', zh: '25 m', en: '25 m' },
        { de: '27 m', zh: '27 m', en: '27 m' },
        { de: '26 m', zh: '26 m', en: '26 m' },
        { de: '10 m', zh: '10 m', en: '10 m' }
      ],
      answer: 0,
      explain: { de: 'Geordnet: 10, 18, 21, 22, 24, 25, 27, … Der 6. Wert ist 25 m.', zh: '排序：10、18、21、22、24、25、27……第 6 个数是 25 m。', en: 'In order: 10, 18, 21, 22, 24, 25, 27, … The 6th value is 25 m.' }
    }
  ],
  ledger: (() => {
    const T = [18, 21, 22, 24, 25, 27, 28, 30, 31, 35];
    const five = w => { const s = [...T, w].sort((a, b) => a - b); return { s, min: s[0], Q1: s[2], M: s[5], Q3: s[8], max: s[10], I: s[8] - s[2] }; };
    const sum = w => T.reduce((a, b) => a + b, w);
    return [
      { v: 22, calc: () => five(36).Q1, note: 'Q1 at w = 36' },
      { v: 27, calc: () => five(36).M, note: 'median at w = 36' },
      { v: 31, calc: () => five(36).Q3, note: 'Q3 at w = 36' },
      { v: 18, calc: () => five(36).min, note: 'minimum' },
      { v: 36, calc: () => five(36).max, note: 'maximum at w = 36' },
      { v: 26, calc: () => five(26).M, note: 'median when Lea is in the middle' },
      { v: 25, calc: () => five(10).M, note: 'median for w <= 24' },
      { v: 27, calc: () => five(60).M, note: 'median at w = 60' },
      { v: 9, calc: () => five(36).I, note: 'box length' },
      { v: 44.5, calc: () => five(36).Q3 + 1.5 * five(36).I, note: 'upper limit' },
      { v: 8.5, calc: () => five(36).Q1 - 1.5 * five(36).I, note: 'lower limit' },
      { v: 30, calc: () => five(26).Q3, note: 'Q3 at w = 26' },
      { v: 42, calc: () => five(26).Q3 + 1.5 * five(26).I, note: 'upper limit at w = 26' },
      { v: 297, calc: () => sum(36), note: 'sum at w = 36' },
      { v: 27, calc: () => sum(36) / 11, note: 'mean at w = 36' },
      { v: 321, calc: () => sum(60), note: 'sum at w = 60' },
      { v: 29.2, calc: () => sum(60) / 11, note: 'mean at w = 60' },
      { v: 39, calc: () => (18 + 60) / 2, note: 'midrange at w = 60' },
      { v: 13, calc: () => 44 - five(44).Q3, note: 'right whisker length at w = 44' }
    ];
  })()
});
