/* I-B06 · Wissen: Prozente beim Saftmischen / 调果汁学百分数 / Percentages with juice mixing */
Lab.deep({
  id: 'I-B06',
  lead: {
    de: '**Prozent** heißt „von hundert“. Ein Prozentsatz sagt, welcher Anteil eines Ganzen gemeint ist. Wie viel das in Millilitern ist, hängt davon ab, wie groß das Ganze ist.',
    zh: '**百分**的意思就是“每一百份中”。百分率表示所说的是整体中的多大一部分。它到底是多少毫升，要看整体有多大。',
    en: '**Per cent** means “out of a hundred”. A percentage says what share of a whole is meant. How many millilitres that is depends on how big the whole is.'
  },
  seen: {
    de: `Im Labor steht ein Glas mit Saftschorle. Der Saft ist orange, das Wasser blau. Unter der 3D-Ansicht siehst du im Diagramm einen Balken: Seine ganze Länge steht für die ganze Menge im Glas, also für 100 %.

Zuerst waren 250 ml im Glas, mit 60 % Saftanteil. Die Anzeige nannte 150 ml Saft und 100 ml Wasser.

Dann kam eine Vermutung: Was enthält mehr Saft, 500 ml mit 20 % oder 250 ml mit 40 %? Hier half nur Rechnen oder Schätzen, denn die Anzeige war verdeckt.

In der ersten Aufgabe waren 500 ml fest vorgegeben. Du hast den Regler **Saftanteil** verschoben, bis genau 150 ml Saft im Glas waren: bei 30 %. In der zweiten Aufgabe sollte ein kleines Glas mit 200 ml genau 120 ml Saft enthalten. Hier hast du auch die **Menge im Glas** eingestellt. Für 120 ml braucht man dann 60 %.

<table><tr><th>Menge im Glas</th><th>Saftanteil</th><th>Saft</th><th>Wasser</th></tr><tr><td>250 ml</td><td>60 %</td><td>150 ml</td><td>100 ml</td></tr><tr><td>500 ml</td><td>30 %</td><td>150 ml</td><td>350 ml</td></tr><tr><td>200 ml</td><td>60 %</td><td>120 ml</td><td>80 ml</td></tr></table>

Vergleiche die Zeilen: Gleich viel Saft (150 ml) kann zu verschiedenen Prozentsätzen gehören. Und derselbe Prozentsatz (60 %) kann verschieden viel Saft bedeuten.`,
    zh: `实验室里有一杯果汁汽水。橙色的是果汁，蓝色的是水。3D 画面下方的图表里还有一个长条：它的全长代表杯中的总量，也就是 100%。

一开始杯中有 250 ml，果汁比例 60%。显示的是 150 ml 果汁和 100 ml 水。

接着是一个猜想题：500 ml、果汁占 20%，和 250 ml、果汁占 40%，哪个果汁更多？这里只能靠计算或估计，因为读数被遮住了。

第一个任务中，总量固定为 500 ml。你移动**果汁比例**滑块，直到杯中正好有 150 ml 果汁：这时是 30%。第二个任务要求一个 200 ml 的小杯子正好装 120 ml 果汁。这次你还要设置**杯中总量**。装 120 ml 果汁需要 60%。

<table><tr><th>杯中总量</th><th>果汁比例</th><th>果汁</th><th>水</th></tr><tr><td>250 ml</td><td>60%</td><td>150 ml</td><td>100 ml</td></tr><tr><td>500 ml</td><td>30%</td><td>150 ml</td><td>350 ml</td></tr><tr><td>200 ml</td><td>60%</td><td>120 ml</td><td>80 ml</td></tr></table>

比较这几行：同样多的果汁（150 ml）可以对应不同的百分率。而同一个百分率（60%）也可以代表不同的果汁量。`,
    en: `In the lab there is a glass of juice spritzer. The juice is orange, the water blue. Below the 3D view, the diagram shows a bar: its whole length stands for the whole amount in the glass, that is, for 100 %.

At first there were 250 ml in the glass with a juice share of 60 %. The readout showed 150 ml of juice and 100 ml of water.

Then came a guess: which contains more juice, 500 ml with 20 % or 250 ml with 40 %? Here only calculating or estimating helped, because the readout was hidden.

In the first task the 500 ml were fixed. You moved the **Juice share** slider until there were exactly 150 ml of juice in the glass: at 30 %. In the second task a small glass of 200 ml had to contain exactly 120 ml of juice. Here you also set the **Amount in the glass**. For 120 ml you then need 60 %.

<table><tr><th>Amount in the glass</th><th>Juice share</th><th>Juice</th><th>Water</th></tr><tr><td>250 ml</td><td>60 %</td><td>150 ml</td><td>100 ml</td></tr><tr><td>500 ml</td><td>30 %</td><td>150 ml</td><td>350 ml</td></tr><tr><td>200 ml</td><td>60 %</td><td>120 ml</td><td>80 ml</td></tr></table>

Compare the rows: the same amount of juice (150 ml) can belong to different percentages. And the same percentage (60 %) can mean different amounts of juice.`
  },
  why: {
    de: `Warum rechnet man „mal p, geteilt durch 100“? Weil **1 %** nichts anderes ist als **ein Hundertstel** des Ganzen.

Teile die ganze Menge in 100 gleich große Teile. Bei 500 ml ist jeder Teil 500 ml : 100 = 5 ml groß. 30 % sind dann 30 solche Teile, also 30 · 5 ml = 150 ml. So geht es immer: erst durch 100 teilen (das ist 1 %), dann mit p malnehmen.

Bei 200 ml ist ein Teil nur 2 ml groß. Darum sind 60 % hier 60 · 2 ml = 120 ml, bei 250 ml aber 60 · 2,5 ml = 150 ml. Ein Prozent ist also keine feste Menge. Es ist wie bei einer Pizza: Die Hälfte einer großen Pizza ist mehr als die Hälfte einer kleinen.

Rückwärts fragst du: Wie viele Hundertstel passen in den Saft? Bei 150 ml von 500 ml sind es 150 : 5 = 30 Stück, also 30 %.

Damit ist auch die Vermutung geklärt. 500 ml mit 20 % ergeben 100 ml Saft, 250 ml mit 40 % ebenfalls 100 ml. Das ist kein Zufall: Halbierst du das Ganze, so wird jedes Hundertstel halb so groß. Nimmst du dafür doppelt so viele Hundertstel, bleibt das Ergebnis gleich. Das gilt für jede Menge und jeden Prozentsatz.`,
    zh: `为什么要“乘以 p，再除以 100”？因为 **1%** 就是整体的**百分之一**。

把总量分成 100 个相等的份。总量是 500 ml 时，每份是 500 ml ÷ 100 = 5 ml。30% 就是 30 个这样的份，即 30 · 5 ml = 150 ml。永远可以这样做：先除以 100（得到 1%），再乘以 p。

总量是 200 ml 时，每份只有 2 ml。所以这里的 60% 是 60 · 2 ml = 120 ml，而总量 250 ml 时是 60 · 2.5 ml = 150 ml。可见百分之一并不是一个固定的量。就像比萨：大比萨的一半比小比萨的一半多。

反过来问：果汁里有多少个“百分之一”？500 ml 中的 150 ml 里有 150 ÷ 5 = 30 个，也就是 30%。

猜想题也就清楚了。500 ml 的 20% 是 100 ml 果汁，250 ml 的 40% 同样是 100 ml。这不是巧合：整体减半，每个百分之一也小一半；但如果份数取两倍，结果就不变。这对任何总量和任何百分率都成立。`,
    en: `Why do we calculate “times p, divided by 100”? Because **1 %** is nothing but **one hundredth** of the whole.

Split the whole amount into 100 equal parts. With 500 ml each part is 500 ml ÷ 100 = 5 ml. Then 30 % are 30 such parts, so 30 · 5 ml = 150 ml. It always works like this: first divide by 100 (that is 1 %), then multiply by p.

With 200 ml one part is only 2 ml. So here 60 % are 60 · 2 ml = 120 ml, but with 250 ml they are 60 · 2.5 ml = 150 ml. So one per cent is not a fixed amount. It is like pizza: half of a large pizza is more than half of a small one.

Backwards you ask: how many hundredths fit into the juice? In 150 ml out of 500 ml there are 150 ÷ 5 = 30 of them, so 30 %.

This also settles the guess. 500 ml with 20 % give 100 ml of juice, and 250 ml with 40 % give 100 ml too. That is no coincidence: if you halve the whole, each hundredth becomes half as big. If you take twice as many hundredths in return, the result stays the same. This holds for every amount and every percentage.`
  },
  formula: {
    intro: {
      de: 'Drei Größen gehören zusammen: das Ganze, der Anteil und der Prozentsatz. Kennst du zwei, kannst du die dritte berechnen.',
      zh: '有三个量是联系在一起的：整体、部分和百分率。知道其中两个，就能算出第三个。',
      en: 'Three quantities belong together: the whole, the part and the percentage. If you know two, you can calculate the third.'
    },
    eq: { de: 'W = G · p : 100    p = W : G · 100', zh: 'W = G · p ÷ 100    p = W ÷ G · 100', en: 'W = G · p ÷ 100    p = W ÷ G · 100' },
    read: {
      de: '„Prozentwert gleich Grundwert mal p durch hundert“ und „p gleich Prozentwert durch Grundwert mal hundert“.',
      zh: '“百分比量等于基数乘 p 除以一百”，以及“p 等于百分比量除以基数乘一百”。',
      en: '“Percentage value equals base value times p over a hundred” and “p equals percentage value over base value times a hundred”.'
    },
    symbols: [
      ['G', { de: 'Grundwert: das Ganze, also 100 % (hier die Menge im Glas in ml)', zh: '基数：整体，即 100%（这里是杯中总量，单位 ml）', en: 'base value: the whole, that is 100 % (here the amount in the glass in ml)' }],
      ['W', { de: 'Prozentwert: der Anteil (hier der Saft in ml)', zh: '百分比量：所取的部分（这里是果汁，单位 ml）', en: 'percentage value: the part (here the juice in ml)' }],
      ['p %', { de: 'Prozentsatz: der Anteil in Hundertsteln', zh: '百分率：用百分之几表示的份额', en: 'percentage: the share in hundredths' }]
    ],
    example: {
      de: 'Kleines Glas: G = 200 ml, W = 120 ml. p = 120 : 200 · 100 = 60, also 60 %. Probe: 200 ml · 60 : 100 = 120 ml.',
      zh: '小杯子：G = 200 ml，W = 120 ml。p = 120 ÷ 200 · 100 = 60，即 60%。验算：200 ml · 60 ÷ 100 = 120 ml。',
      en: 'Small glass: G = 200 ml, W = 120 ml. p = 120 ÷ 200 · 100 = 60, so 60 %. Check: 200 ml · 60 ÷ 100 = 120 ml.'
    },
    deeper: {
      de: 'Auch das Ganze kann gesucht sein: **G = W : p · 100**. Beispiel: 150 ml sind 30 % einer Schorle. Dann ist 1 % gleich 150 ml : 30 = 5 ml, und 100 % sind 500 ml.',
      zh: '有时要求的是整体：**G = W ÷ p · 100**。例如：150 ml 是一杯汽水的 30%。那么 1% 是 150 ml ÷ 30 = 5 ml，100% 就是 500 ml。',
      en: 'The whole can be the unknown too: **G = W ÷ p · 100**. Example: 150 ml are 30 % of a spritzer. Then 1 % is 150 ml ÷ 30 = 5 ml, and 100 % are 500 ml.'
    }
  },
  mistakes: [
    {
      claim: { de: '„40 % Saft ist immer mehr Saft als 20 % Saft.“', zh: '“果汁占 40% 的一定比占 20% 的果汁多。”', en: '“40 % juice is always more juice than 20 % juice.”' },
      fix: { de: 'Das gilt nur bei gleichem Grundwert. 250 ml mit 40 % und 500 ml mit 20 % enthalten beide 100 ml Saft.', zh: '只有基数相同时才成立。250 ml 的 40% 和 500 ml 的 20% 都是 100 ml 果汁。', en: 'This only holds for the same base value. 250 ml with 40 % and 500 ml with 20 % both contain 100 ml of juice.' }
    },
    {
      claim: { de: '„30 % Saft, das sind 30 ml Saft.“', zh: '“果汁占 30%，就是有 30 ml 果汁。”', en: '“30 % juice means 30 ml of juice.”' },
      fix: { de: 'Prozent ist kein Maß in Millilitern. 30 % heißt 30 von 100 Teilen. Nur bei 100 ml sind das 30 ml, in 500 ml sind es 150 ml.', zh: '百分数不是毫升数。30% 指 100 份中的 30 份。只有总量是 100 ml 时才是 30 ml，在 500 ml 中是 150 ml。', en: 'Per cent is not a measure in millilitres. 30 % means 30 out of 100 parts. Only with 100 ml is that 30 ml; in 500 ml it is 150 ml.' }
    },
    {
      claim: { de: '„150 : 500 = 0,3, also sind es 0,3 %.“', zh: '“150 ÷ 500 = 0.3，所以是 0.3%。”', en: '“150 ÷ 500 = 0.3, so it is 0.3 %.”' },
      fix: { de: '0,3 bedeutet 30 Hundertstel, also 30 %. Deshalb wird in der Formel noch mit 100 multipliziert.', zh: '0.3 表示百分之三十，即 30%。所以公式里还要乘以 100。', en: '0.3 means 30 hundredths, so 30 %. That is why the formula also multiplies by 100.' }
    },
    {
      claim: { de: '„Wenn ich die Hälfte der Schorle trinke, halbiert sich der Saftanteil.“', zh: '“喝掉一半汽水，果汁比例就减半。”', en: '“If I drink half of the spritzer, the juice share is halved.”' },
      fix: { de: 'In einer gut gemischten Schorle halbieren sich Saft und Ganzes zugleich. Der Saftanteil in Prozent bleibt gleich.', zh: '在混合均匀的汽水中，果汁和总量同时减半。果汁所占的百分率不变。', en: 'In a well-mixed spritzer the juice and the whole are halved together. The juice share in per cent stays the same.' }
    }
  ],
  life: {
    de: `Prozente helfen, Anteile von verschieden großen Ganzen zu vergleichen. Im Geschäft heißt „20 % Rabatt“ auf 50 €: Du sparst 10 € und zahlst 40 €. Haben in einer Klasse mit 25 Kindern 12 ein Haustier, sind das 48 %.

In der nächsten Lektion „Würfeltürme: Terme aufstellen“ geht es darum, Rechenwege mit Buchstaben aufzuschreiben, so wie hier W = G · p : 100.`,
    zh: `百分数能帮助我们比较大小不同的整体中的份额。商店里 50 欧元的商品“打八折”（减价 20%）：你省下 10 欧元，付 40 欧元。一个 25 人的班级里有 12 人养宠物，就是 48%。

下一课“立方体塔：列代数式”要学习用字母写出计算方法，就像这里的 W = G · p ÷ 100。`,
    en: `Percentages help you compare shares of wholes of different sizes. In a shop “20 % off” on 50 € means: you save 10 € and pay 40 €. If 12 of the 25 children in a class have a pet, that is 48 %.

The next lesson, “Cube towers: writing terms”, is about writing down calculations with letters, like W = G · p ÷ 100 here.`
  },
  quiz: [
    {
      q: { de: 'Wie viel ist 1 % von 300 ml?', zh: '300 ml 的 1% 是多少？', en: 'What is 1 % of 300 ml?' },
      options: [{ de: '3 ml', zh: '3 ml', en: '3 ml' }, { de: '1 ml', zh: '1 ml', en: '1 ml' }, { de: '30 ml', zh: '30 ml', en: '30 ml' }],
      answer: 0,
      explain: { de: '1 % ist ein Hundertstel: 300 ml : 100 = 3 ml.', zh: '1% 就是百分之一：300 ml ÷ 100 = 3 ml。', en: '1 % is one hundredth: 300 ml ÷ 100 = 3 ml.' }
    },
    {
      q: { de: 'In 400 ml Schorle sind 100 ml Saft. Wie groß ist der Saftanteil?', zh: '400 ml 汽水中有 100 ml 果汁。果汁比例是多少？', en: '400 ml of spritzer contain 100 ml of juice. What is the juice share?' },
      options: [{ de: '25 %', zh: '25%', en: '25 %' }, { de: '100 %', zh: '100%', en: '100 %' }, { de: '4 %', zh: '4%', en: '4 %' }],
      answer: 0,
      explain: { de: '100 : 400 · 100 = 25. Der Saft ist ein Viertel des Ganzen.', zh: '100 ÷ 400 · 100 = 25。果汁是整体的四分之一。', en: '100 ÷ 400 · 100 = 25. The juice is a quarter of the whole.' }
    },
    {
      q: { de: 'Zwei Gläser haben beide 50 % Saft. Glas A fasst 200 ml, Glas B 500 ml, beide sind ganz voll. Was stimmt?', zh: '两个杯子里果汁都占 50%。A 杯容量 200 ml，B 杯 500 ml，两杯都装满。哪个说法正确？', en: 'Two glasses both have 50 % juice. Glass A holds 200 ml, glass B 500 ml, both are completely full. What is true?' },
      options: [{ de: 'B enthält 150 ml mehr Saft als A.', zh: 'B 杯比 A 杯多 150 ml 果汁。', en: 'B contains 150 ml more juice than A.' }, { de: 'Beide enthalten gleich viel Saft.', zh: '两杯的果汁一样多。', en: 'Both contain the same amount of juice.' }, { de: 'B enthält 300 ml mehr Saft als A.', zh: 'B 杯比 A 杯多 300 ml 果汁。', en: 'B contains 300 ml more juice than A.' }],
      answer: 0,
      explain: { de: 'A hat 100 ml Saft, B hat 250 ml. Der Unterschied ist 150 ml, denn der Grundwert ist verschieden.', zh: 'A 杯有 100 ml 果汁，B 杯有 250 ml。相差 150 ml，因为基数不同。', en: 'A has 100 ml of juice, B has 250 ml. The difference is 150 ml because the base values differ.' }
    }
  ],
  ledger: [
    { v: 150, calc: () => 250 * 60 / 100, note: 'juice, 250 ml at 60 %' },
    { v: 100, calc: () => 250 - 250 * 60 / 100, note: 'water, 250 ml at 60 %' },
    { v: 30, calc: () => 150 / 500 * 100, note: 'task 1 percentage' },
    { v: 350, calc: () => 500 - 150, note: 'water, 500 ml at 30 %' },
    { v: 60, calc: () => 120 / 200 * 100, note: 'task 2 percentage' },
    { v: 120, calc: () => 200 * 60 / 100, note: 'juice, 200 ml at 60 %' },
    { v: 80, calc: () => 200 - 120, note: 'water, 200 ml at 60 %' },
    { v: 5, calc: () => 500 / 100, note: '1 % of 500 ml' },
    { v: 2, calc: () => 200 / 100, note: '1 % of 200 ml' },
    { v: 2.5, calc: () => 250 / 100, note: '1 % of 250 ml' },
    { v: 100, calc: () => 500 * 20 / 100, note: 'predict: 500 ml at 20 %' },
    { v: 100, calc: () => 250 * 40 / 100, note: 'predict: 250 ml at 40 %' },
    { v: 0.3, calc: () => 150 / 500, note: 'share as decimal' },
    { v: 10, calc: () => 50 * 20 / 100, note: 'discount on 50 €' },
    { v: 40, calc: () => 50 - 10, note: 'reduced price' },
    { v: 48, calc: () => 12 / 25 * 100, note: 'pets in a class' }
  ]
});
