/* P-C08 · Wissen: Das Histogramm: Schulwege in Klassen */
Lab.deep({
  id: 'P-C08',
  lead: {
    de: 'Vierzig einzelne Zahlen kann niemand auf einen Blick erfassen. Ein [[histogramm]] fasst sie in Klassen zusammen und zeigt die Form der Verteilung. Wie breit die Klassen sind, entscheidest du.',
    zh: '四十个单独的数，没人能一眼看清。[[histogramm]]把它们分组，显示分布的形状。组取多宽，由你决定。',
    en: 'Nobody can take in forty single numbers at a glance. A [[histogramm]] groups them into classes and shows the shape of the distribution. How wide the classes are is up to you.'
  },
  seen: {
    de: '40 Kinder hatten die Dauer ihres Schulwegs gemessen, zwischen 3 und 55 Minuten. Jede Kugel war ein Kind, dahinter standen die Säulen.\n\n<table><tr><th>Minuten</th><th>Kinder</th></tr><tr><td>0 bis unter 10</td><td>10</td></tr><tr><td>10 bis unter 20</td><td>8</td></tr><tr><td>20 bis unter 30</td><td>13</td></tr><tr><td>30 bis unter 40</td><td>6</td></tr><tr><td>40 bis unter 50</td><td>2</td></tr><tr><td>50 bis unter 60</td><td>1</td></tr></table>\n\nBei der Klassenbreite 10 gab es zwei Gipfel: die Kinder, die zu Fuß gehen, und die, die mit dem Bus fahren. Bei der Breite 20 standen 18, 19 und 3 Kinder nebeneinander, das Tal war verschwunden. Bei der Breite 1 war keine Form mehr zu erkennen, keine Säule war höher als 3.\n\nZum Schluss hast du die letzten drei Klassen zusammengefasst. Die breite Säule durfte nicht 9 hoch sein, sondern nur 3.',
    zh: '40 个孩子测了上学的时间，在 3 到 55 分钟之间。每个小球是一个孩子，后面立着柱子。\n\n<table><tr><th>分钟</th><th>人数</th></tr><tr><td>0 至不到 10</td><td>10</td></tr><tr><td>10 至不到 20</td><td>8</td></tr><tr><td>20 至不到 30</td><td>13</td></tr><tr><td>30 至不到 40</td><td>6</td></tr><tr><td>40 至不到 50</td><td>2</td></tr><tr><td>50 至不到 60</td><td>1</td></tr></table>\n\n组距 10 时有两个高峰：步行的孩子和坐公交的孩子。组距 20 时，三根柱子是 18、19 和 3，低谷消失了。组距 1 时看不出任何形状，没有一根柱子高过 3。\n\n最后你把后面三组合并。宽柱子的高度不能是 9，只能是 3。',
    en: '40 children had measured the time of their journey to school, between 3 and 55 minutes. Each ball was a child, and the bars stood behind them.\n\n<table><tr><th>minutes</th><th>children</th></tr><tr><td>0 to under 10</td><td>10</td></tr><tr><td>10 to under 20</td><td>8</td></tr><tr><td>20 to under 30</td><td>13</td></tr><tr><td>30 to under 40</td><td>6</td></tr><tr><td>40 to under 50</td><td>2</td></tr><tr><td>50 to under 60</td><td>1</td></tr></table>\n\nWith the class width 10 there were two peaks: the children who walk and those who take the bus. With the width 20 there were 18, 19 and 3 children side by side, and the valley had disappeared. With the width 1 no shape could be seen any more, no bar was higher than 3.\n\nAt the end you merged the last three classes. The wide bar was not allowed to be 9 high, only 3.'
  },
  why: {
    de: '**Warum fasst man überhaupt zusammen?** Messwerte wie Zeiten oder Längen sind fast nie genau gleich. Zählt man jede Minute einzeln, stehen überall Einsen und Zweien. Erst wenn man benachbarte Werte zusammenlegt, wird sichtbar, wo viele liegen und wo wenige.\n\n**Warum gibt es keine richtige Klassenbreite?** Schmale Klassen zeigen viele Einzelheiten, aber jede Säule beruht auf wenigen Kindern. Ob dort eines oder zwei stehen, ist Zufall. Breite Klassen beruhen auf vielen Kindern und sind ruhig, dafür verwischen sie Unterschiede. Es ist wie bei einem Foto aus lauter Punkten. Zu dicht davor siehst du nur Flecken, zu weit weg nur eine graue Fläche. Dazwischen erkennst du das Gesicht.\n\n**Warum zählt die Fläche und nicht die Höhe?** Unser Auge schätzt, wie viel Farbe eine Säule hat. Ist sie dreimal so breit, sieht sie bei gleicher Höhe nach dreimal so viel aus. Deshalb verteilt man die 9 Kinder gleichmäßig auf die drei Abschnitte: 3, 3 und 3. Genau diese Höhe hat die breite Säule. Sind alle Klassen gleich breit, ist die Fläche einfach proportional zur Höhe. Dann darfst du die Anzahl als Höhe nehmen.\n\n**Was ist der Unterschied zum Säulendiagramm?** Beim Säulendiagramm stehen Lücken zwischen den Säulen, und man könnte sie vertauschen, etwa bei Lieblingsfächern. Beim Histogramm ist unten eine Zahlenachse. Die Säulen stoßen aneinander, weil eine Klasse dort beginnt, wo die vorige aufhört.\n\n**Was verrät die Form?** Ein einzelner Gipfel in der Mitte spricht für eine einheitliche Gruppe. Zwei Gipfel sind oft ein Hinweis, dass zwei verschiedene Gruppen gemischt wurden. Läuft das Bild nach einer Seite lang aus, heißt die Verteilung schief: Hier ziehen wenige sehr lange Wege den Mittelwert nach oben. Er liegt bei 21,5 Minuten. So lange braucht aber kaum ein Kind, denn dort liegt gerade das Tal zwischen den Gipfeln. Das zeigt der Mittelwert allein nicht.\n\n**Wie geht man beim Zeichnen vor?** Suche zuerst den kleinsten und den größten Wert, hier 3 und 55 Minuten. Wähle dann runde Grenzen, die beide einschließen, also 0 bis 60. Lege die Breite fest und mach eine Strichliste: Für jedes Kind kommt ein Strich in genau eine Klasse. Zähle am Ende alle Striche zusammen. Kommen nicht 40 heraus, hast du ein Kind vergessen oder doppelt gezählt.\n\n**Darf man auch bei 5 statt bei 0 anfangen?** Ja, und das Bild ändert sich dabei ein wenig. Auch das ist ein Grund, mehrere Einteilungen auszuprobieren. Eine Form, die nur bei einer einzigen Einteilung auftaucht, solltest du nicht ernst nehmen.',
    zh: '**为什么要分组？** 时间、长度这样的测量值几乎不会完全相同。如果每一分钟单独数，到处都是 1 和 2。把相邻的值合在一起，才看得出哪里多、哪里少。\n\n**为什么没有唯一正确的组距？** 窄的组能显示许多细节，但每根柱子只靠几个孩子，那里是一个还是两个全凭偶然。宽的组靠许多孩子，比较平稳，却抹掉了差别。就像一张由许多点组成的照片：离得太近只看到斑点，离得太远只看到一片灰。距离合适时，才认得出那张脸。\n\n**为什么看面积而不是高度？** 我们的眼睛估计的是柱子有多少颜色。如果宽三倍，同样的高度看起来就有三倍那么多。所以要把 9 个孩子平均分到三段：3、3 和 3。宽柱子的高度正是这个数。如果各组一样宽，面积就与高度成正比，这时可以直接用人数作高度。\n\n**与条形图有什么区别？** 条形图的柱子之间有空隙，而且可以交换位置，例如最喜欢的科目。直方图下面是数轴，柱子紧挨着，因为一组从前一组结束的地方开始。\n\n**形状说明什么？** 中间只有一个高峰，说明这一群比较一致。两个高峰往往提示，混在一起的是两群不同的对象。如果图形向一侧拖得很长，就叫偏态分布：这里少数很长的路程把平均数拉高了。平均数是 21.5 分钟，可是几乎没有孩子正好用这么长时间，因为那里恰好是两个高峰之间的低谷。只看平均数是看不出来的。\n\n**画图时怎样一步步做？** 先找出最小值和最大值，这里是 3 和 55 分钟。再选能包含两者的整齐界限，即 0 到 60。定下组距，然后画“正”字统计：每个孩子只在一组里记一笔。最后把所有笔数加起来。如果不等于 40，就是漏了或重复数了某个孩子。\n\n**可以从 5 开始而不是从 0 开始吗？** 可以，图形会稍有变化。这也是要多试几种分法的原因。只在某一种分法中才出现的形状，不要太当真。',
    en: '**Why do we group at all?** Measured values such as times or lengths are almost never exactly equal. If you count every minute separately, there are ones and twos everywhere. Only when you put neighbouring values together can you see where there are many and where there are few.\n\n**Why is there no single correct class width?** Narrow classes show many details, but each bar rests on only a few children. Whether there is one or two of them is chance. Wide classes rest on many children and are calm, but they blur differences. It is like a photo made of dots. Too close to it you see only spots, too far away only a grey area. In between you recognise the face.\n\n**Why does the area count and not the height?** Our eye judges how much colour a bar has. If it is three times as wide, it looks like three times as much at the same height. So you spread the 9 children evenly over the three sections: 3, 3 and 3. That is exactly the height of the wide bar. If all classes have the same width, the area is simply proportional to the height. Then you may take the number as the height.\n\n**What is the difference from a bar chart?** In a bar chart there are gaps between the bars, and you could swap them, for example for favourite subjects. In a histogram there is a number axis below. The bars touch, because a class begins where the previous one ends.\n\n**What does the shape reveal?** A single peak in the middle suggests a uniform group. Two peaks are often a hint that two different groups have been mixed. If the picture has a long tail to one side, the distribution is called skewed: here a few very long journeys pull the mean up. It is 21.5 minutes. But hardly any child needs that long, because the valley between the peaks lies just there. The mean alone does not show this.\n\n**How do you go about drawing one?** First look for the smallest and the largest value, here 3 and 55 minutes. Then choose round limits that include both, that is 0 to 60. Fix the width and make a tally: for every child one mark goes into exactly one class. Add up all the marks at the end. If you do not get 40, you have forgotten a child or counted one twice.\n\n**May you start at 5 instead of 0?** Yes, and the picture changes a little when you do. This is another reason to try several divisions. A shape that turns up with only one single division should not be taken seriously.'
  },
  formula: {
    intro: { de: 'Die Höhe einer Säule bei verschieden breiten Klassen:', zh: '组距不同时，柱子的高度：', en: 'The height of a bar when the classes have different widths:' },
    eq: 'Höhe = Anzahl / Klassenbreite    Fläche = Höhe · Klassenbreite = Anzahl',
    read: {
      de: 'Die Höhe ist die Anzahl geteilt durch die Breite. Man nennt sie auch Dichte.',
      zh: '高度等于个数除以组距，也叫密度。',
      en: 'The height is the number divided by the width. It is also called density.'
    },
    symbols: [
      ['Anzahl', { de: 'Zahl der Werte in der Klasse', zh: '这一组中值的个数', en: 'number of values in the class (Anzahl)' }],
      ['Klassenbreite', { de: 'obere minus untere Grenze', zh: '组距：上限减下限', en: 'class width: upper minus lower limit' }],
      ['Höhe', { de: 'Dichte: Werte je Einheit der Breite', zh: '高度，即密度：每单位宽度的个数', en: 'height, i.e. density: values per unit of width' }]
    ],
    example: {
      de: '30 Kinder wurden gemessen: 6 Kinder von 140 bis unter 150 cm, 12 von 150 bis unter 160 cm, 9 von 160 bis unter 165 cm und 3 von 165 bis unter 180 cm.\n\n1. Die Breiten sind 10, 10, 5 und 15 cm.\n\n2. Höhen in Kindern je Zentimeter: 6/10 = 0,6, 12/10 = 1,2, 9/5 = **1,8** und 3/15 = 0,2.\n\n3. Die höchste Säule steht über 160 bis 165 cm, obwohl in der Klasse davor mehr Kinder sind. Dort liegen die Größen am dichtesten.\n\n4. Probe mit den Flächen: 0,6 · 10 + 1,2 · 10 + 1,8 · 5 + 0,2 · 15 = 30.',
      zh: '测量了 30 个孩子：140 至不到 150 cm 有 6 人，150 至不到 160 cm 有 12 人，160 至不到 165 cm 有 9 人，165 至不到 180 cm 有 3 人。\n\n1. 组距是 10、10、5 和 15 cm。\n\n2. 高度（每厘米的人数）：6/10 = 0.6，12/10 = 1.2，9/5 = **1.8**，3/15 = 0.2。\n\n3. 最高的柱子在 160 至 165 cm，尽管前一组的人更多。那里的身高最密集。\n\n4. 用面积检验：0.6 · 10 + 1.2 · 10 + 1.8 · 5 + 0.2 · 15 = 30。',
      en: '30 children were measured: 6 children from 140 to under 150 cm, 12 from 150 to under 160 cm, 9 from 160 to under 165 cm and 3 from 165 to under 180 cm.\n\n1. The widths are 10, 10, 5 and 15 cm.\n\n2. Heights in children per centimetre: 6/10 = 0.6, 12/10 = 1.2, 9/5 = **1.8** and 3/15 = 0.2.\n\n3. The highest bar stands above 160 to 165 cm, although there are more children in the class before. The heights are densest there.\n\n4. Check with the areas: 0.6 · 10 + 1.2 · 10 + 1.8 · 5 + 0.2 · 15 = 30.'
    },
    deeper: {
      de: 'Teilt man zusätzlich durch die Gesamtzahl aller Werte, ist die ganze Fläche 1. Dann kann man Gruppen verschiedener Größe vergleichen, zum Beispiel deine Klasse mit der ganzen Schule. Stell dir nun vor, es kommen immer mehr Daten dazu und die Klassen werden immer schmaler. Aus der Treppe wird eine glatte Kurve. Genau so entsteht später die Glockenkurve der Normalverteilung: Auch dort steht die Fläche für den Anteil.',
      zh: '如果再除以全部数据的总个数，总面积就是 1。这样就能比较大小不同的群体，例如你们班和全校。再设想数据越来越多，组越来越窄，阶梯就变成一条光滑的曲线。以后学的正态分布的钟形曲线正是这样来的：那里也是用面积表示比例。',
      en: 'If you also divide by the total number of values, the whole area is 1. Then you can compare groups of different sizes, for example your class with the whole school. Now imagine that more and more data come in and the classes become narrower and narrower. The staircase turns into a smooth curve. This is exactly how the bell curve of the normal distribution arises later: there, too, the area stands for the share.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je mehr Klassen, desto genauer das Bild.“', zh: '“组越多，图越准确。”', en: '"The more classes, the more accurate the picture."' },
      fix: {
        de: 'Mit zu vielen Klassen siehst du vor allem den Zufall. Die Säulen springen, die Form verschwindet.',
        zh: '组太多时，看到的主要是偶然的起伏。柱子忽高忽低，形状消失了。',
        en: 'With too many classes you mainly see chance. The bars jump, and the shape disappears.'
      }
    },
    {
      claim: { de: '„Die Klassen 0–10 und 10–20 sind eindeutig.“', zh: '“0–10 和 10–20 这样分组很明确。”', en: '"The classes 0–10 and 10–20 are clear."' },
      fix: {
        de: 'Wohin gehört dann die 10? Lege es fest, zum Beispiel „0 bis unter 10“.',
        zh: '那么 10 属于哪一组？要规定清楚，例如“0 至不到 10”。',
        en: 'Where does 10 belong then? Fix it, for example "0 to under 10".'
      }
    },
    {
      claim: { de: '„Die höchste Säule enthält immer die meisten Werte.“', zh: '“最高的柱子总是包含最多的值。”', en: '"The highest bar always contains the most values."' },
      fix: {
        de: 'Das stimmt nur bei gleich breiten Klassen. Sonst vergleiche die Flächen.',
        zh: '只有组距相同时才对。否则要比较面积。',
        en: 'That is true only if the classes are equally wide. Otherwise compare the areas.'
      }
    }
  ],
  life: {
    de: 'Jede Digitalkamera kann ein Histogramm anzeigen. Es zählt, wie viele Bildpunkte dunkel, mittel oder hell sind. Drängen sich alle Säulen am rechten Rand, ist das Foto überbelichtet.\n\nIn einer Fabrik zeigt ein Histogramm, ob eine Maschine sauber arbeitet. Werden Schrauben von zwei Maschinen gemischt und eine davon ist verstellt, erscheinen zwei Gipfel. In Nachrichten lohnt ein Blick auf die Klassen: Mit „18 bis 65 Jahre“ neben „66 bis 70 Jahre“ lässt sich fast jeder Eindruck erzeugen, wenn nur die Anzahl gezeichnet wird.\n\nBisher hast du Daten beschrieben, die schon da sind. In der nächsten Lektion **Laplace-Wahrscheinlichkeit** fragst du, was bei einem Zufallsversuch zu erwarten ist, wenn alle Ergebnisse gleich wahrscheinlich sind.',
    zh: '每台数码相机都能显示直方图。它统计有多少像素是暗的、中等的或亮的。如果柱子都挤在最右边，照片就过曝了。\n\n在工厂里，直方图能看出机器是否正常。如果两台机器做的螺丝混在一起，其中一台没调好，就会出现两个高峰。看新闻时，也值得留意分组：把“18 至 65 岁”和“66 至 70 岁”并列，只画人数，几乎可以造成任何印象。\n\n到现在为止，你描述的是已经有的数据。在下一课**古典概型**中，你要问：当所有结果出现的可能性相同时，一个随机试验可以期望出现什么。',
    en: 'Every digital camera can show a histogram. It counts how many pixels are dark, medium or bright. If all the bars crowd at the right edge, the photo is overexposed.\n\nIn a factory a histogram shows whether a machine is working properly. If screws from two machines are mixed and one of them is out of adjustment, two peaks appear. In the news it is worth looking at the classes: with "18 to 65 years" next to "66 to 70 years" you can create almost any impression if only the number is drawn.\n\nSo far you have described data that already exist. In the next lesson, **Equally likely outcomes**, you ask what to expect in a random experiment when all outcomes are equally likely.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Klasse ist 5 cm breit und enthält 10 Werte. Eine andere ist 20 cm breit und enthält 20 Werte. Welche Säule ist im richtig gezeichneten Histogramm höher?',
        zh: '一组宽 5 cm，有 10 个值；另一组宽 20 cm，有 20 个值。在正确画出的直方图中，哪根柱子更高？',
        en: 'One class is 5 cm wide and contains 10 values. Another is 20 cm wide and contains 20 values. Which bar is higher in a correctly drawn histogram?'
      },
      options: [
        { de: 'die schmale', zh: '窄的那根', en: 'the narrow one' },
        { de: 'die breite', zh: '宽的那根', en: 'the wide one' },
        { de: 'beide gleich', zh: '一样高', en: 'both equal' }
      ],
      answer: 0,
      explain: { de: '10/5 = 2 je cm gegen 20/20 = 1 je cm.', zh: '10/5 = 每 cm 2 个，20/20 = 每 cm 1 个。', en: '10/5 = 2 per cm against 20/20 = 1 per cm.' }
    },
    {
      q: {
        de: 'Du hast 100 Messwerte. Wie viele Klassen schlägt die Wurzel-Faustregel vor?',
        zh: '你有 100 个测量值。按平方根经验规则应分几组？',
        en: 'You have 100 measured values. How many classes does the square-root rule of thumb suggest?'
      },
      options: [{ de: 'etwa 50', zh: '约 50 组', en: 'about 50' }, { de: 'etwa 10', zh: '约 10 组', en: 'about 10' }, { de: 'etwa 3', zh: '约 3 组', en: 'about 3' }],
      answer: 1,
      explain: { de: '√100 = 10.', zh: '√100 = 10。', en: '√100 = 10.' }
    },
    {
      q: {
        de: 'Ein Histogramm der Ankunftszeiten in einem Schwimmbad hat zwei deutliche Gipfel. Was ist die beste erste Vermutung?',
        zh: '一个游泳馆的到达时间直方图有两个明显的高峰。最合理的初步猜测是什么？',
        en: 'A histogram of arrival times at a swimming pool has two clear peaks. What is the best first guess?'
      },
      options: [
        { de: 'Die Uhr war kaputt.', zh: '钟坏了。', en: 'The clock was broken.' },
        { de: 'Der Mittelwert liegt an beiden Gipfeln zugleich.', zh: '平均数同时在两个高峰处。', en: 'The mean is at both peaks at the same time.' },
        {
          de: 'Es kommen zwei verschiedene Gruppen, etwa Frühschwimmer und Schulkinder.',
          zh: '来的是两群不同的人，例如晨泳的人和学生。',
          en: 'Two different groups come, for example early swimmers and schoolchildren.'
        }
      ],
      answer: 2,
      explain: { de: 'Zwei Gipfel entstehen oft, wenn zwei Gruppen gemischt sind.', zh: '两群混在一起时，常常出现两个高峰。', en: 'Two peaks often arise when two groups are mixed.' }
    }
  ],
  ledger: [
    { v: 18, calc: () => 10 + 8, note: '' },
    { v: 19, calc: () => 13 + 6, note: '' },
    { v: 9, calc: () => 6 + 2 + 1, note: '' },
    { v: 3, calc: () => 9 / 3, note: '' },
    {
      v: 21.5,
      calc: () => [3, 4, 6, 7, 7, 8, 8, 9, 9, 9, 11, 11, 12, 12, 13, 14, 16, 17, 21, 22, 23, 24, 24, 26, 26, 27, 27, 28, 28, 29, 29, 31, 32, 33, 34, 36, 38, 42, 47, 55].reduce((a, b) => a + b) / 40,
      note: 'mean (21.45)'
    },
    { v: 0.6, calc: () => 6 / 10, note: '' },
    { v: 1.2, calc: () => 12 / 10, note: '' },
    { v: 1.8, calc: () => 9 / 5, note: '' },
    { v: 0.2, calc: () => 3 / 15, note: '' },
    { v: 30, calc: () => 6 + 12 + 9 + 3, note: '' },
    { v: 40, calc: () => 10 + 8 + 13 + 6 + 2 + 1, note: '' },
    { v: 100, calc: () => 10 ** 2, note: '' },
    { v: 15, calc: () => 180 - 165, note: '' }
  ]
});
