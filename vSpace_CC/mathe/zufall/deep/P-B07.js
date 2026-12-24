/* P-B07 · Wissen: Mittelwert und Median / 平均数和中位数 / Mean and median */
Lab.deep({
  id: 'P-B07',
  lead: {
    de: 'Mittelwert und Median beschreiben beide die „Mitte“ von Daten, aber auf verschiedene Weise. Der **Mittelwert** verteilt die Summe gleichmäßig und ist der [[schwerpunkt|Schwerpunkt]] der Daten. Der **Median** ist der Wert in der Mitte der geordneten Liste.',
    zh: '平均数和中位数都描述数据的“中间”，但方式不同。**平均数**把总和平均分配，是数据的[[schwerpunkt]]。**中位数**是排序后处在正中间的那个值。',
    en: 'The mean and the median both describe the "middle" of data, but in different ways. The **mean** shares out the sum evenly and is the [[schwerpunkt]] of the data. The **median** is the value in the middle of the sorted list.'
  },
  seen: {
    de: `Auf der Wippe lagen fünf gleich schwere Klötze: vier blaue bei 1, 3, 4 und 8 und ein roter. Am Anfang stand der rote bei 4. Mittelwert und Median waren beide 4.

Dann ging es um die Frage, was passiert, wenn der rote Klotz nach außen rutscht. Danach hast du ihn so verschoben, dass der Mittelwert genau 5 ist: Das klappt bei 9.

<table><tr><th>roter Klotz</th><th>Mittelwert</th><th>Median</th></tr><tr><td>4</td><td>4</td><td>4</td></tr><tr><td>9</td><td>5</td><td>4</td></tr><tr><td>10</td><td>5,2</td><td>4</td></tr></table>

Danach stand die Stütze unter dem **Median**. Mit dem roten Klotz bei 8 (Mittelwert 4,8, Median 4) kippte die Wippe nach rechts. Erst mit dem Klotz bei 4 war sie im [[gleichgewicht|Gleichgewicht]].`,
    zh: `跷跷板上放着五个同样重的木块：四个蓝色的在 1、3、4、8，还有一个红色的。开始时红色木块在 4，平均数和中位数都是 4。

接着的问题是：红色木块向外滑时会发生什么。然后你移动它，使平均数恰好为 5：放在 9 就可以。

<table><tr><th>红色木块</th><th>平均数</th><th>中位数</th></tr><tr><td>4</td><td>4</td><td>4</td></tr><tr><td>9</td><td>5</td><td>4</td></tr><tr><td>10</td><td>5.2</td><td>4</td></tr></table>

然后支点放在**中位数**下面。红色木块在 8 时（平均数 4.8，中位数 4），跷跷板向右倾斜。只有把它放在 4，跷跷板才达到[[gleichgewicht]]。`,
    en: `Five equally heavy blocks lay on the seesaw: four blue ones at 1, 3, 4 and 8, and a red one. At the start the red one was at 4. The mean and the median were both 4.

Then the question was what happens when the red block slides outwards. After that you moved it so that the mean is exactly 5: this works at 9.

<table><tr><th>red block</th><th>mean</th><th>median</th></tr><tr><td>4</td><td>4</td><td>4</td></tr><tr><td>9</td><td>5</td><td>4</td></tr><tr><td>10</td><td>5.2</td><td>4</td></tr></table>

Then the support was under the **median**. With the red block at 8 (mean 4.8, median 4) the seesaw tipped to the right. Only with the block at 4 was it in [[gleichgewicht]].`
  },
  why: {
    de: `**Warum balanciert die Wippe am Mittelwert?** Addiere fünf Zahlen und teile durch 5: Das ist der Mittelwert m. Also ist 5 · m genau die Summe. Ziehst du von jeder Zahl m ab und addierst die Unterschiede, erhältst du Summe − 5 · m = 0. Links von m sind die Unterschiede negativ, rechts positiv. Also sind die Abstände links zusammen so groß wie die Abstände rechts. Auf der Wippe dreht jeder Klotz umso stärker, je weiter er von der Stütze entfernt ist. Steht sie unter m, gleichen sich beide Seiten deshalb genau aus.

Beispiel mit dem roten Klotz bei 10, also m = 5,2: links 4,2 + 2,2 + 1,2 = 7,6, rechts 2,8 + 4,8 = 7,6. Wie auf dem Spielplatz zählt bei gleich schweren Kindern nicht nur, wie viele auf jeder Seite sitzen, sondern auch, wie weit außen.

**Warum bleibt der Median?** Für ihn zählt nur die Reihenfolge. Bei 4 wie bei 10 lautet der dritte Wert der geordneten Liste 4. Die Summe aber wächst mit jedem Schritt des Klotzes um 1, der Mittelwert also um 1 : 5 = 0,2.

**Welchen Wert nimmt man?** Willst du wissen, wie viel jeder bekäme, wenn man alles gerecht aufteilt, nimm den Mittelwert. Suchst du einen typischen Wert und gibt es Ausreißer, also einzelne Werte weit weg von den anderen, ist der Median meist die bessere Wahl.`,
    zh: `**为什么跷跷板在平均数处平衡？** 把五个数相加再除以 5，得到平均数 m。所以 5 · m 正好等于总和。用每个数减去 m，再把这些差加起来，得到 总和 − 5 · m = 0。m 左边的差是负的，右边的差是正的，因此左边的距离之和等于右边的距离之和。在跷跷板上，木块离支点越远，使跷跷板转动的作用就越大。所以支点放在 m 处时，两边正好抵消。

例如红色木块在 10 时，m = 5.2：左边 4.2 + 2.2 + 1.2 = 7.6，右边 2.8 + 4.8 = 7.6。就像在游乐场上，体重相同的小朋友，不仅要看每边坐几个人，还要看坐得有多靠外。

**为什么中位数不变？** 中位数只看顺序。木块在 4 或在 10，排序后第三个值都是 4。而总和随木块每移动一格增加 1，所以平均数增加 1 ÷ 5 = 0.2。

**该用哪一个？** 如果想知道把全部平均分配后每人能得到多少，就用平均数。如果要找一个典型的值，而数据中有异常值（即远离其他数据的个别数值），中位数通常更合适。`,
    en: `**Why does the seesaw balance at the mean?** Add five numbers and divide by 5: that is the mean m. So 5 · m is exactly the sum. Subtract m from each number and add up the differences: you get sum − 5 · m = 0. To the left of m the differences are negative, to the right positive. So the distances on the left add up to as much as the distances on the right. On the seesaw, each block turns it more strongly the farther it is from the support. So with the support under m, the two sides cancel exactly.

Example with the red block at 10, so m = 5.2: left 4.2 + 2.2 + 1.2 = 7.6, right 2.8 + 4.8 = 7.6. As on a playground, with equally heavy children it matters not only how many sit on each side but also how far out.

**Why does the median stay?** Only the order counts for it. At 4 and at 10 alike, the third value of the sorted list is 4. But the sum grows by 1 with every step of the block, so the mean grows by 1 ÷ 5 = 0.2.

**Which value should you take?** If you want to know how much each would get if everything were shared out fairly, take the mean. If you are looking for a typical value and there are outliers, that is, single values far from the others, the median is usually the better choice.`
  },
  formula: {
    intro: {
      de: 'So berechnest du beide Werte.',
      zh: '两个值的求法如下。',
      en: 'This is how you find both values.'
    },
    eq: { de: 'm = (x₁ + x₂ + … + xₙ) : n', zh: 'm = (x₁ + x₂ + … + xₙ) ÷ n', en: 'm = (x₁ + x₂ + … + xₙ) ÷ n' },
    read: {
      de: 'Mittelwert gleich Summe aller Werte geteilt durch ihre Anzahl. Median: ordnen und die Mitte nehmen; bei gerader Anzahl die Mitte zwischen den beiden mittleren Werten.',
      zh: '平均数等于所有数值之和除以个数。中位数：先排序，取中间的值；个数为偶数时，取中间两个值的正中间。',
      en: 'The mean is the sum of all values divided by their number. Median: sort and take the middle; with an even number, take halfway between the two middle values.'
    },
    symbols: [
      ['m', { de: 'Mittelwert (gleiche Einheit wie die Daten)', zh: '平均数（单位与数据相同）', en: 'mean (same unit as the data)' }],
      ['x₁ … xₙ', { de: 'die einzelnen Werte', zh: '各个数值', en: 'the single values' }],
      ['n', { de: 'Anzahl der Werte', zh: '数值的个数', en: 'number of values' }]
    ],
    example: {
      de: `Roter Klotz bei 9: m = (1 + 3 + 4 + 8 + 9) : 5 = 25 : 5 = **5**. Geordnet 1, 3, **4**, 8, 9: Median 4.

Rückwärts: Für m = 5 muss die Summe 5 · 5 = 25 sein. Die blauen Klötze bringen 16, also steht der rote bei 25 − 16 = **9**.`,
      zh: `红色木块在 9：m = (1 + 3 + 4 + 8 + 9) ÷ 5 = 25 ÷ 5 = **5**。排序：1、3、**4**、8、9，中位数为 4。

反过来算：要使 m = 5，总和必须是 5 · 5 = 25。蓝色木块合计 16，所以红色木块在 25 − 16 = **9**。`,
      en: `Red block at 9: m = (1 + 3 + 4 + 8 + 9) ÷ 5 = 25 ÷ 5 = **5**. Sorted 1, 3, **4**, 8, 9: median 4.

Backwards: for m = 5 the sum must be 5 · 5 = 25. The blue blocks give 16, so the red one is at 25 − 16 = **9**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Median ist einfach die Zahl in der Mitte der Liste.“', zh: '“中位数就是列表中间的那个数。”', en: '"The median is simply the number in the middle of the list."' },
      fix: {
        de: 'Nur in der **geordneten** Liste. In 1, 3, 8, 4, 4 steht 8 in der Mitte. Geordnet 1, 3, 4, 4, 8 ist der Median 4.',
        zh: '只有在**排好序**的列表中才对。1、3、8、4、4 中间是 8；排序为 1、3、4、4、8 后，中位数是 4。',
        en: 'Only in the **sorted** list. In 1, 3, 8, 4, 4 the middle entry is 8. Sorted 1, 3, 4, 4, 8, the median is 4.'
      }
    },
    {
      claim: { de: '„Der Median ändert sich nie, wenn man nur einen Wert verschiebt.“', zh: '“只移动一个数值，中位数永远不变。”', en: '"The median never changes when you move just one value."' },
      fix: {
        de: 'Er bleibt 4, solange der rote Klotz zwischen 4 und 10 liegt. Schiebst du ihn auf 2, heißt die Liste 1, 2, 3, 4, 8 und der Median ist 3.',
        zh: '红色木块在 4 到 10 之间时，中位数确实一直是 4。把它移到 2，列表变为 1、2、3、4、8，中位数就是 3。',
        en: 'It stays 4 as long as the red block is between 4 and 10. Push it to 2 and the list is 1, 2, 3, 4, 8, so the median is 3.'
      }
    },
    {
      claim: { de: '„Der Mittelwert muss einer der Werte sein.“', zh: '“平均数一定是数据中的某个数。”', en: '"The mean must be one of the values."' },
      fix: {
        de: 'Nein. Mit dem roten Klotz bei 10 ist der Mittelwert 5,2, dort liegt gar kein Klotz.',
        zh: '不对。红色木块在 10 时，平均数是 5.2，那里根本没有木块。',
        en: 'No. With the red block at 10 the mean is 5.2, and there is no block there at all.'
      }
    }
    ,
    {
      claim: { de: '„Liegen links und rechts gleich viele Klötze, ist die Wippe im Gleichgewicht.“', zh: '“左右两边木块一样多，跷跷板就平衡。”', en: '"With equally many blocks on each side, the seesaw balances."' },
      fix: {
        de: 'Auch die Abstände zählen. Mit dem roten Klotz bei 8 und der Stütze unter 4 liegt ein blauer Klotz genau über der Stütze, links liegen zwei Klötze und rechts ein blauer und der rote, also auch zwei. Trotzdem kippt die Wippe nach rechts: links 3 + 1 = 4, rechts 4 + 4 = 8.',
        zh: '距离同样重要。红色木块在 8、支点在 4 时，一个蓝色木块正好在支点上方，支点左边有两个木块，右边是一个蓝色和一个红色，也是两个。可跷跷板仍向右倾斜：左边 3 + 1 = 4，右边 4 + 4 = 8。',
        en: 'The distances count too. With the red block at 8 and the support under 4, one blue block sits right above the support, there are two blocks on the left and, on the right, one blue and the red one, so also two. Still the seesaw tips to the right: left 3 + 1 = 4, right 4 + 4 = 8.'
      }
    }
  ],
  life: {
    de: `**Noten:** Der Notendurchschnitt einer Klassenarbeit ist ein Mittelwert.

**Einkommen:** Wenige sehr hohe Gehälter ziehen den Mittelwert nach oben. Darum geben Statistiker oft auch den Median an.

**Skispringen:** Von fünf Haltungsnoten werden die höchste und die niedrigste gestrichen. So zählt eine einzelne Ausreißernote nicht mit.

Wie weit Daten **streuen**, verrät ein Mittelwert nicht. Das zeigt dir die nächste Lektion „Der Boxplot: Wurfweiten beim Sportfest“.`,
    zh: `**成绩：** 一次测验的班级平均分就是平均数。

**收入：** 少数很高的工资会把平均数拉高。因此统计人员常常同时给出中位数。

**跳台滑雪：** 五个姿势分中去掉一个最高分和一个最低分。这样个别异常的分数就不会被计入。

数据**分散**得有多开，平均数说明不了。下一课“箱线图：运动会上的投掷距离”会告诉你。`,
    en: `**Marks:** the average mark of a class test is a mean.

**Incomes:** a few very high salaries pull the mean up. That is why statisticians often give the median as well.

**Ski jumping:** of five style marks, the highest and the lowest are dropped. This way a single outlying mark is not counted.

A mean does not tell you how widely data **spread**. The next lesson, "The box plot: throws at sports day", shows you that.`
  },
  quiz: [
    {
      q: { de: 'Die Daten sind 2, 5, 5, 6, 12. Wie groß ist der Mittelwert?', zh: '数据是 2、5、5、6、12。平均数是多少？', en: 'The data are 2, 5, 5, 6, 12. What is the mean?' },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '5', zh: '5', en: '5' },
        { de: '7', zh: '7', en: '7' }
      ],
      answer: 0,
      explain: { de: 'Summe 30, Anzahl 5: 30 : 5 = 6. Die 5 ist der Median, die 7 die Mitte zwischen 2 und 12.', zh: '总和 30，个数 5：30 ÷ 5 = 6。5 是中位数，7 是 2 和 12 的正中间。', en: 'Sum 30, number 5: 30 ÷ 5 = 6. 5 is the median, 7 is halfway between 2 and 12.' }
    },
    {
      q: { de: 'Der rote Klotz liegt bei 2, die blauen bei 1, 3, 4 und 8. Wohin gehört die Stütze, damit die Wippe im Gleichgewicht ist?', zh: '红色木块在 2，蓝色木块在 1、3、4、8。支点放在哪里，跷跷板才平衡？', en: 'The red block is at 2, the blue ones at 1, 3, 4 and 8. Where does the support go so that the seesaw balances?' },
      options: [
        { de: 'unter 3,6', zh: '3.6 处', en: 'under 3.6' },
        { de: 'unter 3', zh: '3 处', en: 'under 3' },
        { de: 'unter 4,5', zh: '4.5 处', en: 'under 4.5' }
      ],
      answer: 0,
      explain: { de: 'Die Wippe balanciert am Mittelwert: (1 + 2 + 3 + 4 + 8) : 5 = 18 : 5 = 3,6. Die 3 ist nur der Median, 4,5 die Mitte zwischen 1 und 8.', zh: '跷跷板在平均数处平衡：(1 + 2 + 3 + 4 + 8) ÷ 5 = 18 ÷ 5 = 3.6。3 只是中位数，4.5 是 1 和 8 的正中间。', en: 'The seesaw balances at the mean: (1 + 2 + 3 + 4 + 8) ÷ 5 = 18 ÷ 5 = 3.6. 3 is only the median, 4.5 is halfway between 1 and 8.' }
    },
    {
      q: { de: 'Fünf Werte haben den Mittelwert 6. Vier davon sind 4, 5, 6 und 7. Wie groß ist der fünfte?', zh: '五个数的平均数是 6，其中四个是 4、5、6、7。第五个是多少？', en: 'Five values have the mean 6. Four of them are 4, 5, 6 and 7. What is the fifth?' },
      options: [
        { de: '8', zh: '8', en: '8' },
        { de: '6', zh: '6', en: '6' },
        { de: '5,5', zh: '5.5', en: '5.5' }
      ],
      answer: 0,
      explain: { de: 'Die Summe muss 5 · 6 = 30 sein. 4 + 5 + 6 + 7 = 22, also fehlt 30 − 22 = 8.', zh: '总和必须是 5 · 6 = 30。4 + 5 + 6 + 7 = 22，所以还差 30 − 22 = 8。', en: 'The sum must be 5 · 6 = 30. 4 + 5 + 6 + 7 = 22, so 30 − 22 = 8 is missing.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => (1+3+4+8+4)/5, note: 'mean and median at p = 4' },
    { v: 9, calc: () => 5*5-(1+3+4+8), note: 'p for mean 5' },
    { v: 5, calc: () => (1+3+4+8+9)/5, note: 'mean at p = 9' },
    { v: 5.2, calc: () => (1+3+4+8+10)/5, note: 'mean at p = 10' },
    { v: 4.8, calc: () => (1+3+4+8+8)/5, note: 'mean at p = 8' },
    { v: 4.2, calc: () => 5.2-1, note: 'deviation of 1' },
    { v: 2.2, calc: () => 5.2-3, note: 'deviation of 3' },
    { v: 1.2, calc: () => 5.2-4, note: 'deviation of 4' },
    { v: 2.8, calc: () => 8-5.2, note: 'deviation of 8' },
    { v: 4.8, calc: () => 10-5.2, note: 'deviation of 10' },
    { v: 7.6, calc: () => 4.2+2.2+1.2, note: 'sum of distances' },
    { v: 0.2, calc: () => 1/5, note: 'mean shift per step' },
    { v: 25, calc: () => 5*5, note: 'needed sum' },
    { v: 16, calc: () => 1+3+4+8, note: 'blue sum' },
    { v: 3, calc: () => [1,2,3,4,8][2], note: 'median at p = 2' },
    { v: 30, calc: () => 2+5+5+6+12, note: 'quiz 1 sum' },
    { v: 6, calc: () => 30/5, note: 'quiz 1 mean' },
    { v: 7, calc: () => (2+12)/2, note: 'quiz 1 distractor' },
    { v: 18, calc: () => 1+2+3+4+8, note: 'quiz 2 sum' },
    { v: 3.6, calc: () => 18/5, note: 'quiz 2 mean' },
    { v: 4.5, calc: () => (1+8)/2, note: 'quiz 2 distractor' },
    { v: 22, calc: () => 4+5+6+7, note: 'quiz 3' },
    { v: 8, calc: () => 5*6-22, note: 'quiz 3 answer' },
    { v: 5.5, calc: () => 22/4, note: 'quiz 3 distractor (mean of the four)' },
    { v: 8, calc: () => (8-4)+(8-4), note: 'distances right of 4 with p = 8' }
  ]
});
