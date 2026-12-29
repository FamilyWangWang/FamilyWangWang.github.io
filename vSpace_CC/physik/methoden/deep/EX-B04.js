/* EX-B04 · Wissen: Diagramme, die nicht lügen */
Lab.deep({
  id: 'EX-B04',
  lead: {
    de: 'Ein Diagramm zeigt auf einen Blick, was in einer Tabelle versteckt ist. Mit denselben Zahlen kann es aber auch täuschen.',
    zh: '图表能让人一眼看出藏在表格里的东西。但同样的数字，也可以画得骗人。',
    en: 'A diagram shows at a glance what is hidden in a table. But with the same numbers it can also deceive.'
  },
  seen: {
    de: 'Drei Bälle sprangen 57, 60 und 62 cm hoch. Je nach Achse wirkte das ganz verschieden:\n\n<table><tr><th>Die Achse beginnt bei</th><th>Säule C gegen Säule A</th></tr><tr><td>0 cm</td><td>1,1-mal so hoch</td></tr><tr><td>55 cm</td><td>3,5-mal so hoch</td></tr></table>\n\nDer Tee kühlte von 80 °C ab: 71 °C nach 5 Minuten, 63 °C nach 10, 51 °C nach 20 und 42 °C nach 30. Das Lineal an den ersten zwei Punkten sagte für 60 Minuten −31 °C voraus. In Wahrheit waren es 28 °C.',
    zh: '三个球分别弹起 57、60 和 62 cm。坐标轴不同，印象也大不相同：\n\n<table><tr><th>坐标轴起点</th><th>柱子 C 与 A 相比</th></tr><tr><td>0 cm</td><td>1.1 倍高</td></tr><tr><td>55 cm</td><td>3.5 倍高</td></tr></table>\n\n茶从 80 °C 开始变凉：5 分钟后 71 °C，10 分钟后 63 °C，20 分钟后 51 °C，30 分钟后 42 °C。用直尺连前两个点，预测 60 分钟后是 −31 °C，实际上是 28 °C。',
    en: 'Three balls bounced 57, 60 and 62 cm high. Depending on the axis this looked quite different:\n\n<table><tr><th>The axis starts at</th><th>column C against column A</th></tr><tr><td>0 cm</td><td>1.1 times as high</td></tr><tr><td>55 cm</td><td>3.5 times as high</td></tr></table>\n\nThe tea cooled from 80 °C: 71 °C after 5 minutes, 63 °C after 10, 51 °C after 20 and 42 °C after 30. The ruler along the first two points predicted −31 °C for 60 minutes. In truth it was 28 °C.'
  },
  why: {
    de: '**Welches Diagramm passt wann?**\n\n- **Säulen** für einzelne Dinge: Ballsorten, Länder, Lieblingsfächer. Dazwischen gibt es nichts.\n- **Punkte mit einer glatten Kurve** für Größen, die sich stetig ändern: Zeit, Länge, Temperatur.\n- **Kreise** für Teile eines Ganzen, aber nur bei wenigen Teilen.\n\n**Was kommt auf welche Achse?** Was du selbst einstellst, kommt nach rechts. Was du misst, kommt nach oben. An jede Achse gehören der Name der Größe und ihre **Einheit**. Eine Zahl ohne Einheit sagt nichts.\n\n**Wie teilt man die Achse ein?** Gleiche Schritte auf dem Papier bedeuten gleiche Schritte in Wirklichkeit. Beim Tee liegen zwischen den Messungen 5 oder 10 Minuten. Auf der Achse muss die größere Lücke dann auch doppelt so breit sein. Wähle die Skala so, dass die Punkte das Blatt gut ausfüllen.\n\n**Warum verbindet man nicht von Punkt zu Punkt?** Jeder Messwert weicht ein wenig ab. Eine Zickzacklinie tut so, als wäre jedes Zittern echt. Eine glatte Kurve oder Gerade zeigt, was wahrscheinlich dahintersteckt.\n\n**Darf man zwischen den Punkten ablesen?** Meistens ja. Das heißt **Interpolieren**. Über die Messungen hinaus heißt es **Extrapolieren**, und das ist heikel. Der Tee verliert am Anfang schnell Wärme, weil er viel heißer ist als das Zimmer. Je kleiner der Unterschied wird, desto langsamer kühlt er ab.\n\n**Muss eine Achse immer bei null beginnen?** Bei Säulen ja, denn das Auge vergleicht ihre Länge. Bei Punkten und Kurven nicht unbedingt. Eine Fieberkurve ab 0 °C wäre unbrauchbar. Dort schreibt man den Anfang deutlich an.',
    zh: '**什么时候用哪种图？**\n\n- **柱状图**：用于一个个独立的东西，如球的种类、国家、最喜欢的科目。它们之间没有别的。\n- **点加平滑曲线**：用于连续变化的量，如时间、长度、温度。\n- **饼图**：用于整体的各部分，但只适合份数不多的情况。\n\n**哪条轴放什么？** 你自己设定的放横轴，你测量的放纵轴。每条轴都要写上量的名称和**单位**。没有单位的数字什么也说明不了。\n\n**怎样划分刻度？** 纸上相等的间隔，代表实际相等的间隔。茶的测量间隔是 5 或 10 分钟，那么轴上较大的间隔也要是两倍宽。选择合适的刻度，让各点占满图纸。\n\n**为什么不逐点连线？** 每个测量值都有一点偏差。折线等于把每次抖动都当真。平滑的曲线或直线才显示出背后可能的规律。\n\n**可以在点与点之间读数吗？** 多数时候可以，这叫**内插**。超出测量范围叫**外推**，那就要小心了。茶一开始散热很快，因为它比房间热得多。温差越小，它凉得越慢。\n\n**坐标轴一定要从零开始吗？** 柱状图是的，因为眼睛比较的是长度。点和曲线则不一定。体温曲线如果从 0 °C 画起，就没法用了。这时要把起点写清楚。',
    en: '**Which diagram fits when?**\n\n- **Columns** for separate things: kinds of balls, countries, favourite subjects. There is nothing in between.\n- **Points with a smooth curve** for quantities that change continuously: time, length, temperature.\n- **Pie charts** for parts of a whole, but only with few parts.\n\n**What goes on which axis?** What you set yourself goes to the right. What you measure goes upwards. Every axis needs the name of the quantity and its **unit**. A number without a unit says nothing.\n\n**How is the axis divided?** Equal steps on paper mean equal steps in reality. With the tea there are 5 or 10 minutes between the measurements. On the axis the larger gap must then be twice as wide too. Choose the scale so that the points fill the sheet well.\n\n**Why not join from point to point?** Every measured value deviates a little. A zigzag line pretends that every tremble is real. A smooth curve or straight line shows what is probably behind it.\n\n**May one read between the points?** Mostly yes. This is called **interpolating**. Beyond the measurements it is called **extrapolating**, and that is delicate. The tea loses heat fast at first because it is much hotter than the room. The smaller the difference becomes, the more slowly it cools.\n\n**Must an axis always start at zero?** With columns yes, because the eye compares their length. With points and curves not necessarily. A fever chart starting at 0 °C would be useless. There the start is written clearly.'
  },
  formula: {
    intro: { de: 'Wie groß wirkt der Unterschied bei abgeschnittener Achse?', zh: '坐标轴被截断时，差别看上去有多大？', en: 'How large does the difference look with a cut axis?' },
    eq: { de: 'Eindruck = (Wert 2 − Anfang) : (Wert 1 − Anfang)', zh: '印象 =（数值 2 − 起点）÷（数值 1 − 起点）', en: 'impression = (value 2 − start) : (value 1 − start)' },
    read: {
      de: 'Beginnt die Achse bei null, stimmen Eindruck und Wirklichkeit überein.',
      zh: '坐标轴从零开始时，印象和实际一致。',
      en: 'If the axis starts at zero, impression and reality agree.'
    },
    symbols: [[{ de: 'Anfang', zh: '起点', en: 'start' }, { de: 'Zahl, bei der die Achse beginnt', zh: '坐标轴开始处的数', en: 'number at which the axis starts' }]],
    example: {
      de: 'Eine Partei bekam 32 %, eine andere 36 %. Die Achse beginnt bei 30 %.\n\n1. Säule 1: 32 − 30 = 2\n\n2. Säule 2: 36 − 30 = 6\n\n3. Eindruck: 6 : 2 = 3, also dreimal so viel.\n\nIn Wirklichkeit ist es nur 36 : 32 = 1,125-mal so viel.',
      zh: '一个党得 32 %，另一个得 36 %。坐标轴从 30 % 开始。\n\n1. 柱子 1：32 − 30 = 2\n\n2. 柱子 2：36 − 30 = 6\n\n3. 印象：6 ÷ 2 = 3，像是三倍。\n\n实际上只有 36 ÷ 32 = 1.125 倍。',
      en: 'One party got 32 %, another 36 %. The axis starts at 30 %.\n\n1. Column 1: 32 − 30 = 2\n\n2. Column 2: 36 − 30 = 6\n\n3. Impression: 6 : 2 = 3, so three times as much.\n\nIn reality it is only 36 : 32 = 1.125 times as much.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Punkte muss man immer verbinden.“', zh: '“各点总要连起来。”', en: '"The points must always be joined."' },
      fix: { de: 'Bei Ballsorten oder Städten ergibt eine Linie keinen Sinn.', zh: '对球的种类或城市来说，连线没有意义。', en: 'With kinds of balls or cities a line makes no sense.' }
    },
    {
      claim: {
        de: '„Die Werte der Tabelle schreibe ich einfach in gleichen Abständen an die Achse.“',
        zh: '“把表里的数值等距离写在轴上就行。”',
        en: '"I simply write the values of the table at equal distances on the axis."'
      },
      fix: {
        de: 'Dann sind 5 Minuten so breit wie 10 Minuten, und die Kurve wird verzerrt.',
        zh: '这样 5 分钟和 10 分钟一样宽，曲线就变形了。',
        en: 'Then 5 minutes are as wide as 10 minutes, and the curve is distorted.'
      }
    },
    {
      claim: { de: '„Die Kurve geht bestimmt so weiter.“', zh: '“曲线肯定会这样继续下去。”', en: '"The curve is sure to go on like this."' },
      fix: {
        de: 'Das weiß man nur, wenn man dort gemessen hat oder das Gesetz dahinter kennt.',
        zh: '只有在那里测过，或者知道背后的规律，才能这么说。',
        en: 'This is only known if one has measured there or knows the law behind it.'
      }
    }
  ],
  life: {
    de: '**Zeitung und Internet.** Schau bei jedem Diagramm zuerst auf die Zahlen an der Achse, dann erst auf die Säulen.\n\n**Handyakku.** Die App rechnet aus dem bisherigen Verbrauch hoch, wie lange der Akku noch hält. Startest du ein Spiel, ist die Vorhersage falsch. Auch das ist Extrapolieren.\n\n**Wetter und Klima.** Zehn Tage sagen wenig über den Trend. Erst bei Jahrzehnten sieht man, wohin die Kurve geht.',
    zh: '**报纸和网络。** 看任何图表，先看坐标轴上的数字，再看柱子。\n\n**手机电量。** 应用根据之前的耗电推算电池还能用多久。你一打开游戏，预测就不准了。这也是外推。\n\n**天气和气候。** 十天说明不了趋势，几十年的数据才看得出曲线的走向。',
    en: '**Newspaper and internet.** With every diagram look first at the numbers on the axis and only then at the columns.\n\n**Phone battery.** The app works out from the use so far how long the battery will last. If you start a game, the forecast is wrong. This is extrapolating too.\n\n**Weather and climate.** Ten days say little about the trend. Only over decades can one see where the curve is going.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Säulen zeigen 105 und 110. Die Achse beginnt bei 100. Wie wirkt die zweite Säule?',
        zh: '两根柱子表示 105 和 110，坐标轴从 100 开始。第二根看起来怎样？',
        en: 'Two columns show 105 and 110. The axis starts at 100. How does the second column look?'
      },
      options: [
        { de: 'doppelt so hoch', zh: '两倍高', en: 'twice as high' },
        { de: 'etwa 5 % höher', zh: '高约 5 %', en: 'about 5 % higher' },
        { de: 'zehnmal so hoch', zh: '十倍高', en: 'ten times as high' }
      ],
      answer: 0,
      explain: { de: '10 : 5 = 2', zh: '10 ÷ 5 = 2', en: '10 : 5 = 2' }
    },
    {
      q: {
        de: 'Du hast die Höhe einer Pflanze an den Tagen 1, 3 und 9 gemessen. Wie weit liegt Tag 9 auf der Achse von Tag 3 entfernt?',
        zh: '你在第 1、3 和 9 天量了植物的高度。轴上第 9 天离第 3 天多远？',
        en: 'You measured the height of a plant on days 1, 3 and 9. How far is day 9 from day 3 on the axis?'
      },
      options: [
        { de: 'genauso weit wie Tag 3 von Tag 1', zh: '和第 3 天到第 1 天一样远', en: 'as far as day 3 from day 1' },
        { de: 'doppelt so weit wie Tag 3 von Tag 1', zh: '是第 3 天到第 1 天的两倍', en: 'twice as far as day 3 from day 1' },
        { de: 'dreimal so weit wie Tag 3 von Tag 1', zh: '是第 3 天到第 1 天的三倍', en: 'three times as far as day 3 from day 1' }
      ],
      answer: 2,
      explain: { de: '6 Tage gegen 2 Tage', zh: '6 天对 2 天', en: '6 days against 2 days' }
    },
    {
      q: {
        de: 'Ein Kind wuchs zwischen 6 und 12 Jahren jedes Jahr 6 cm. Was ist gefährlich?',
        zh: '一个孩子 6 到 12 岁每年长 6 cm。哪种做法有风险？',
        en: 'A child grew 6 cm every year between the ages of 6 and 12. What is risky?'
      },
      options: [
        { de: 'die Größe mit 9 Jahren abzulesen', zh: '读出 9 岁时的身高', en: 'reading off the height at 9' },
        { de: 'die Größe mit 30 Jahren vorherzusagen', zh: '预测 30 岁时的身高', en: 'predicting the height at 30' },
        { de: 'die Punkte in ein Diagramm einzutragen', zh: '把各点画进图里', en: 'entering the points in a diagram' }
      ],
      answer: 1,
      explain: { de: 'Mit 30 wächst man längst nicht mehr.', zh: '30 岁早就不长了。', en: 'At 30 one has long stopped growing.' }
    }
  ],
  ledger: [
    { v: 1.1, calc: () => Math.round(620 / 57) / 10, note: '' },
    { v: 3.5, calc: () => (62 - 55) / (57 - 55), note: '' },
    { v: 71, calc: () => Math.round(20 + 60 * Math.exp(-5 / 30)), note: '' },
    { v: 63, calc: () => Math.round(20 + 60 * Math.exp(-10 / 30)), note: '' },
    { v: 51, calc: () => Math.round(20 + 60 * Math.exp(-20 / 30)), note: '' },
    { v: 42, calc: () => Math.round(20 + 60 * Math.exp(-1)), note: '' },
    { v: 28, calc: () => Math.round(20 + 60 * Math.exp(-2)), note: '' },
    { v: 1.125, calc: () => 36 / 32, note: '' }
  ]
});
