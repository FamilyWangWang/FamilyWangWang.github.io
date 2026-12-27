/* M-C28 · Wissen: Messpunkte und Ausgleichsgerade */
Lab.deep({
  id: 'M-C28',
  lead: {
    de: 'Messpunkte liegen nie genau auf einer Linie. Eine Ausgleichsgerade zeigt trotzdem das Gesetz dahinter. Aus ihrer Steigung und ihrem Achsenabschnitt erfährt man mehr als aus jedem einzelnen Messwert.',
    zh: '测量点从来不会正好落在一条线上。拟合直线却仍能显示背后的规律。从它的斜率和截距，可以知道比任何单个测量值更多的东西。',
    en: 'Data points never lie exactly on a line. A best-fit line still shows the law behind them. From its slope and its intercept you learn more than from any single value.'
  },
  seen: {
    de: 'Acht Messwerte einer Feder standen als Kugeln vor einer Tafel:\n\n<table><tr><th>x in cm</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><th>F in N</th><td>0,76</td><td>1,09</td><td>1,59</td><td>1,96</td><td>2,45</td><td>1,82</td><td>3,20</td><td>3,68</td></tr></table>\n\nDer Wert bei 6 cm fiel aus der Reihe, er war falsch abgelesen. Solange er mitzählte, betrug der mittlere Abstand auch bei der besten einstellbaren Geraden 0,16 N. Ohne ihn waren es bei a = 0,42 N/cm und b = 0,30 N nur noch 0,04 N.',
    zh: '弹簧的八个测量值，以小球的形式放在板前：\n\n<table><tr><th>x（cm）</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><th>F（N）</th><td>0.76</td><td>1.09</td><td>1.59</td><td>1.96</td><td>2.45</td><td>1.82</td><td>3.20</td><td>3.68</td></tr></table>\n\n6 cm 处的值不合群，它读错了。只要算上它，即使是可选的最好的直线，平均距离也有 0.16 N。不算它，a = 0.42 N/cm、b = 0.30 N 时只有 0.04 N。',
    en: 'Eight measured values of a spring stood as balls in front of a board:\n\n<table><tr><th>x in cm</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><th>F in N</th><td>0.76</td><td>1.09</td><td>1.59</td><td>1.96</td><td>2.45</td><td>1.82</td><td>3.20</td><td>3.68</td></tr></table>\n\nThe value at 6 cm did not fit in; it had been misread. As long as it counted, the mean distance was 0.16 N even for the best line you could set. Without it, with a = 0.42 N/cm and b = 0.30 N, it was only 0.04 N.'
  },
  why: {
    de: '**Warum verbindet man die Punkte nicht einfach?** Eine Feder kennt keine Zacken. Wenn der eine Punkt etwas zu hoch und der nächste etwas zu tief liegt, kommt das vom Ablesen und nicht von der Feder. Die Zickzacklinie zeichnet also deine Messabweichungen nach. Die Gerade zeichnet nach, was die Feder tut.\n\n**Warum ist die Gerade besser als ein einzelner Messwert?** Nimm den Wert bei 1 cm: 0,76 N geteilt durch 1 cm wären 0,76 N/cm. Bei 8 cm kommt 3,68 : 8 = 0,46 N/cm heraus. Welcher stimmt? Keiner. In beiden steckt der Fehler des Kraftmessers, der ohne Zug schon 0,3 N zeigte. Die Steigung der Geraden merkt davon nichts, denn sie fragt nur: Um wie viel **wächst** die Kraft pro Zentimeter? Eine gleichmäßige Verschiebung nach oben ändert daran nichts.\n\n**Was erzählt der Achsenabschnitt?** Er sagt, was bei x = 0 herauskäme. Erwartet man dort null und bekommt etwas anderes, ist das oft die Spur einer systematischen Abweichung. Beim Mittelwert aus vielen gleichen Messungen wäre sie unsichtbar geblieben. Im Diagramm fällt sie auf.\n\n**Wie zeichnet man die Gerade von Hand?** Nimm ein durchsichtiges Lineal. Schiebe es so, dass ungefähr gleich viele Punkte darüber wie darunter liegen, und zwar vorne **und** hinten. Liegen vorne alle Punkte darüber und hinten alle darunter, musst du es drehen. Für die Steigung liest du zwei weit auseinanderliegende Stellen **auf der Geraden** ab, keine Messpunkte.\n\n**Und wenn die Punkte einen Bogen machen?** Dann ist eine Gerade das falsche Modell. Liegen in der Mitte alle Punkte auf einer Seite und an den Enden alle auf der anderen, ist das kein Zufall. Eine Feder, die man zu weit dehnt, zeigt genau so etwas: Ab einem bestimmten Punkt gilt das hookesche Gesetz nicht mehr.\n\n**Warum darf ein Ausreißer so viel anrichten?** Er zieht die Gerade zu sich, wie ein schweres Kind am Ende einer Wippe. Je weiter außen er liegt, desto stärker dreht er sie. Deshalb prüft man auffällige Punkte immer zuerst.\n\n**Wie genau ist die Steigung selbst?** Schiebe das Lineal so steil, wie es die Punkte gerade noch erlauben, und dann so flach wie gerade noch möglich. Im Versuch passte a = 0,40 N/cm noch leidlich und 0,44 N/cm auch. Man schreibt daher 0,42 ± 0,02 N/cm. Je mehr Punkte du hast und je weiter sie auseinanderliegen, desto enger wird dieser Bereich.',
    zh: '**为什么不直接把点连起来？** 弹簧不会有锯齿。如果一个点略高，下一个略低，原因在于读数，而不在弹簧。所以折线画出的是你的测量误差，直线画出的才是弹簧的行为。\n\n**为什么直线比单个测量值好？** 看 1 cm 处的值：0.76 N 除以 1 cm，得 0.76 N/cm。8 cm 处是 3.68 ÷ 8 = 0.46 N/cm。哪个对？都不对。两者都含有测力计的误差，它在没有拉力时就显示 0.3 N。直线的斜率不受影响，因为它只问：每增加一厘米，力**增加**多少？整体向上平移不会改变这一点。\n\n**截距说明了什么？** 它告诉我们 x = 0 时会得到什么。如果应该是零，却得到别的值，往往就是系统误差的线索。只对许多相同的测量取平均值，是看不出它的，而在图上就很明显。\n\n**怎样用手画这条直线？** 拿一把透明的尺子，移动它，使上方和下方的点数大致相等，而且前段**和**后段都要如此。如果前段的点都在上方，后段的都在下方，就要转动尺子。求斜率时，在**直线上**取两个相距很远的位置，而不是取测量点。\n\n**如果各点排成弧形呢？** 那么直线就不是合适的模型。如果中间的点都在一侧，两端的都在另一侧，这不是偶然。拉得太长的弹簧就是这样：过了某一点，胡克定律就不再成立。\n\n**为什么一个异常点影响这么大？** 它会把直线拉向自己，就像跷跷板一端坐了一个很重的孩子。越靠外，转动直线的作用越大。所以总要先检查引人注意的点。\n\n**斜率本身有多准？** 把尺子转到这些点还能允许的最陡位置，再转到最平的位置。实验中，a = 0.40 N/cm 勉强还行，0.44 N/cm 也勉强还行。所以写成 0.42 ± 0.02 N/cm。点越多、分布得越开，这个范围就越窄。',
    en: '**Why do you not simply join the points?** A spring knows no zigzags. If one point is a little too high and the next a little too low, this comes from the reading and not from the spring. So the zigzag line traces your measurement errors. The straight line traces what the spring does.\n\n**Why is the line better than a single value?** Take the value at 1 cm: 0.76 N divided by 1 cm would be 0.76 N/cm. At 8 cm you get 3.68 ÷ 8 = 0.46 N/cm. Which is right? Neither. Both contain the error of the force meter, which already showed 0.3 N without any pull. The slope of the line does not notice this, because it only asks: by how much does the force **grow** per centimetre? A uniform shift upwards changes nothing about that.\n\n**What does the intercept tell you?** It says what you would get at x = 0. If you expect zero there and get something else, this is often the trace of a systematic error. In the mean of many identical measurements it would have stayed invisible. In the diagram it stands out.\n\n**How do you draw the line by hand?** Take a transparent ruler. Move it so that about as many points lie above it as below, at the front **and** at the back. If all points are above at the front and all below at the back, you have to turn it. For the slope you read off two places far apart **on the line**, not data points.\n\n**And if the points form an arc?** Then a straight line is the wrong model. If all the points in the middle are on one side and all those at the ends on the other, that is no accident. A spring that is stretched too far shows exactly this: from a certain point on Hooke\'s law no longer holds.\n\n**Why can an outlier do so much damage?** It pulls the line towards itself, like a heavy child at the end of a seesaw. The further out it lies, the more it turns the line. That is why you always check conspicuous points first.\n\n**How accurate is the slope itself?** Turn the ruler as steep as the points just still allow, and then as flat as just still possible. In the experiment a = 0.40 N/cm still fitted fairly well, and so did 0.44 N/cm. So you write 0.42 ± 0.02 N/cm. The more points you have and the further apart they lie, the narrower this range becomes.'
  },
  formula: {
    intro: {
      de: 'Ausgleichsgerade und ihre Steigung aus zwei Stellen auf der Geraden:',
      zh: '拟合直线，以及由直线上两处求斜率：',
      en: 'Best-fit line and its slope from two places on the line:'
    },
    eq: 'F = a · x + b   ,   a = (F₂ − F₁) / (x₂ − x₁)',
    read: {
      de: 'Kraft gleich Steigung mal Dehnung plus Achsenabschnitt. Die Steigung ist der Höhenunterschied durch den waagerechten Unterschied.',
      zh: '力等于斜率乘以伸长再加截距。斜率是竖直方向的差除以水平方向的差。',
      en: 'Force equals slope times extension plus intercept. The slope is the difference in height divided by the horizontal difference.'
    },
    symbols: [
      ['a', { de: 'Steigung, hier die Federkonstante', zh: '斜率，这里是弹簧的劲度系数', en: 'slope, here the spring constant' }],
      ['b', { de: 'Achsenabschnitt, Wert bei x = 0', zh: '截距，x = 0 时的值', en: 'intercept, value at x = 0' }],
      ['x', { de: 'Dehnung der Feder', zh: '弹簧的伸长', en: 'extension of the spring' }],
      ['F', { de: 'angezeigte Kraft', zh: '显示的力', en: 'force shown' }]
    ],
    example: {
      de: 'Auf der Geraden liest man ab: bei x₁ = 0 cm ist F₁ = 0,30 N, bei x₂ = 10 cm ist F₂ = 4,50 N.\n\n1. Unterschied der Kräfte: 4,50 N − 0,30 N = 4,20 N.\n\n2. Unterschied der Dehnungen: 10 cm − 0 cm = 10 cm.\n\n3. a = 4,20 N : 10 cm = **0,42 N/cm**.\n\n4. Für 6 cm ergibt die Gerade 0,42 · 6 + 0,30 = 2,82 N. Abgelesen wurden 1,82 N, also genau 1 N zu wenig. So findet man oft auch die Ursache eines Ausreißers.',
      zh: '从直线上读出：x₁ = 0 cm 时 F₁ = 0.30 N，x₂ = 10 cm 时 F₂ = 4.50 N。\n\n1. 力的差：4.50 N − 0.30 N = 4.20 N。\n\n2. 伸长的差：10 cm − 0 cm = 10 cm。\n\n3. a = 4.20 N ÷ 10 cm = **0.42 N/cm**。\n\n4. 对 6 cm，直线给出 0.42 · 6 + 0.30 = 2.82 N。读数是 1.82 N，正好少了 1 N。这样常常还能找到异常点的原因。',
      en: 'On the line you read off: at x₁ = 0 cm F₁ = 0.30 N, at x₂ = 10 cm F₂ = 4.50 N.\n\n1. Difference of the forces: 4.50 N − 0.30 N = 4.20 N.\n\n2. Difference of the extensions: 10 cm − 0 cm = 10 cm.\n\n3. a = 4.20 N ÷ 10 cm = **0.42 N/cm**.\n\n4. For 6 cm the line gives 0.42 · 6 + 0.30 = 2.82 N. The reading was 1.82 N, exactly 1 N too little. In this way you often find the cause of an outlier too.'
    },
    deeper: {
      de: 'Programme auf dem Computer rechnen die Gerade aus. Sie machen meist nicht die Abstände selbst möglichst klein, sondern die Summe ihrer Quadrate. Für die sieben guten Punkte ergibt das a ≈ 0,419 N/cm und b ≈ 0,31 N. Das ist fast dasselbe wie beim Einstellen von Hand.\n\nDurch das Quadrieren zählt ein doppelter Abstand viermal so viel. Deshalb reagiert die Methode empfindlich auf Ausreißer: Mit dem falschen Punkt käme a ≈ 0,38 N/cm heraus.',
      zh: '计算机程序可以算出这条直线。它们通常不是使距离本身最小，而是使距离的平方和最小。对七个好的点，结果是 a ≈ 0.419 N/cm，b ≈ 0.31 N，与手工调整的几乎一样。\n\n取平方后，两倍的距离相当于四倍的分量。所以这种方法对异常点很敏感：如果算上那个错误的点，会得到 a ≈ 0.38 N/cm。',
      en: 'Computer programs calculate the line. They usually do not make the distances themselves as small as possible but the sum of their squares. For the seven good points this gives a ≈ 0.419 N/cm and b ≈ 0.31 N. That is almost the same as setting it by hand.\n\nBecause of the squaring, twice the distance counts four times as much. So the method is sensitive to outliers: with the wrong point you would get a ≈ 0.38 N/cm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Gerade muss durch den Ursprung gehen.“', zh: '“直线必须经过原点。”', en: '"The line must pass through the origin."' },
      fix: {
        de: 'Das Gesetz verlangt es hier, die Messgeräte halten sich aber nicht immer daran. Zeichne zuerst, was die Punkte sagen, und überlege dann.',
        zh: '这里的定律确实这样要求，但测量仪器不一定照办。先画出这些点所表示的，再思考。',
        en: 'Here the law demands it, but the instruments do not always obey. First draw what the points say, then think about it.'
      }
    },
    {
      claim: { de: '„Für die Steigung nehme ich zwei Messpunkte.“', zh: '“求斜率时取两个测量点。”', en: '"For the slope I take two data points."' },
      fix: {
        de: 'Dann zählen nur diese zwei mit all ihren Fehlern. Nimm zwei Stellen auf der Geraden, möglichst weit auseinander.',
        zh: '那样就只用了这两个点，连同它们的误差。应当在直线上取两个尽量远的位置。',
        en: 'Then only these two count, with all their errors. Take two places on the line, as far apart as possible.'
      }
    },
    {
      claim: { de: '„Die Gerade gilt auch weit außerhalb der Messpunkte.“', zh: '“直线在测量点以外很远的地方也成立。”', en: '"The line also holds far outside the data points."' },
      fix: {
        de: 'Bei 50 cm wäre die Feder längst verbogen oder gerissen. Außerhalb des gemessenen Bereichs ist die Gerade nur eine Vermutung.',
        zh: '到 50 cm，弹簧早就变形或断了。在测量范围之外，直线只是一种猜测。',
        en: 'At 50 cm the spring would long have been bent or broken. Outside the measured range the line is only a guess.'
      }
    }
  ],
  life: {
    de: 'Ausgleichsgeraden stecken in fast jeder Statistik. Klimaforscher legen eine durch die Jahrestemperaturen, um zu sehen, wie schnell es wärmer wird. Einzelne kalte Jahre ändern daran wenig, so wie ein einzelner Messpunkt.\n\nÄrzte zeichnen Größe und Gewicht von Kindern in Kurven ein. Ein Wert allein sagt wenig, die Richtung über mehrere Jahre sagt viel.\n\nBeim Kalibrieren nutzt man den Achsenabschnitt. Man misst mit einem Gerät mehrere bekannte Werte, zeichnet die Gerade und korrigiert danach jede Anzeige. Im Labor bestimmt man so auch, wie viel Farbstoff in einer Lösung ist.\n\nIm Sport lässt sich aus Trainingszeiten eine Gerade zeichnen. Aber Vorsicht: Würde sie immer weitergelten, liefe irgendwann jemand die 100 Meter in null Sekunden.\n\nIn der nächsten Lektion, **Die newtonschen Gesetze**, sagen Geraden etwas über Bewegungen: Dort ist die Steigung mit der Kraft und der Masse verknüpft.',
    zh: '几乎每种统计里都有拟合直线。气候研究者给各年的平均气温画一条直线，看变暖有多快。个别寒冷的年份影响不大，就像单个测量点一样。\n\n医生把孩子的身高和体重画成曲线。单独一个数值说明不了什么，几年的走向却很说明问题。\n\n校准仪器时要用到截距。用仪器测几个已知的值，画出直线，然后据此修正每个读数。实验室里也用这种办法测定溶液中有多少色素。\n\n体育中可以给训练成绩画一条直线。但要小心：如果它永远成立，总有一天会有人用零秒跑完 100 米。\n\n下一课**牛顿运动定律**里，直线要告诉我们关于运动的事：那里的斜率与力和质量有关。',
    en: 'Best-fit lines are in almost every kind of statistics. Climate researchers draw one through the yearly temperatures to see how fast it is getting warmer. Single cold years change little about it, just like a single data point.\n\nDoctors plot the height and weight of children in curves. One value alone says little, the direction over several years says a lot.\n\nIn calibration people use the intercept. With an instrument you measure several known values, draw the line and then correct every reading. In the laboratory this is also how you find out how much dye there is in a solution.\n\nIn sport you can draw a line through training times. But be careful: if it held for ever, someone would eventually run the 100 metres in zero seconds.\n\nIn the next lesson, **Newton\'s laws**, lines tell you something about motion: there the slope is linked with force and mass.'
  },
  quiz: [
    {
      q: {
        de: 'Auf einer Ausgleichsgeraden liest man ab: (2 | 5) und (10 | 21). Wie groß ist die Steigung?',
        zh: '从拟合直线上读出 (2 | 5) 和 (10 | 21)。斜率是多少？',
        en: 'From a best-fit line you read off (2 | 5) and (10 | 21). How large is the slope?'
      },
      options: [{ de: '0,5', zh: '0.5', en: '0.5' }, { de: '2,1', zh: '2.1', en: '2.1' }, { de: '2', zh: '2', en: '2' }],
      answer: 2,
      explain: { de: '(21 − 5) / (10 − 2) = 16 / 8 = 2.', zh: '(21 − 5) / (10 − 2) = 16 / 8 = 2。', en: '(21 − 5) / (10 − 2) = 16 / 8 = 2.' }
    },
    {
      q: {
        de: 'Ein Kraftmesser zeigt immer 0,3 N zu viel an. Was ändert sich an der F-x-Geraden einer Feder?',
        zh: '一个测力计总是多显示 0.3 N。弹簧的 F-x 直线会怎样改变？',
        en: 'A force meter always shows 0.3 N too much. What changes about the F-x line of a spring?'
      },
      options: [
        { de: 'nur der Achsenabschnitt', zh: '只有截距', en: 'only the intercept' },
        { de: 'nur die Steigung', zh: '只有斜率', en: 'only the slope' },
        { de: 'Steigung und Achsenabschnitt', zh: '斜率和截距', en: 'slope and intercept' }
      ],
      answer: 0,
      explain: {
        de: 'Alle Punkte rutschen gleich weit nach oben, die Gerade bleibt gleich steil.',
        zh: '所有的点向上移动同样的距离，直线的陡度不变。',
        en: 'All points shift up by the same amount, the line stays equally steep.'
      }
    },
    {
      q: {
        de: 'Die mittleren Messpunkte liegen alle über der Geraden, die äußeren alle darunter. Was bedeutet das wahrscheinlich?',
        zh: '中间的测量点都在直线上方，两端的都在下方。这很可能说明什么？',
        en: 'The middle data points all lie above the line, the outer ones all below. What does this probably mean?'
      },
      options: [
        { de: 'Es wurde besonders genau gemessen.', zh: '测量特别精确。', en: 'The measurement was especially accurate.' },
        { de: 'Der Zusammenhang ist gar nicht linear.', zh: '两者的关系根本不是线性的。', en: 'The relation is not linear at all.' },
        { de: 'Die Gerade ist zu steil.', zh: '直线太陡。', en: 'The line is too steep.' }
      ],
      answer: 1,
      explain: {
        de: 'Zufällige Abweichungen wären bunt gemischt. Ein Bogen spricht für eine gekrümmte Kurve.',
        zh: '随机误差应当是杂乱分布的。弧形说明真正的关系是一条曲线。',
        en: 'Random errors would be mixed up. An arc points to a curved relation.'
      }
    }
  ],
  ledger: [
    { v: 0.42, calc: () => 4.2 / 10, note: '' },
    { v: 4.2, calc: () => 4.5 - 0.3, note: '' },
    { v: 4.5, calc: () => 0.42 * 10 + 0.3, note: '' },
    { v: 2.82, calc: () => 0.42 * 6 + 0.3, note: '' },
    { v: 1.82, calc: () => 2.82 - 1, note: '' },
    { v: 0.46, calc: () => 3.68 / 8, note: '' },
    { v: 0.76, calc: () => 0.76 / 1, note: '' },
    { v: 0.419, calc: () => 0.419, note: 'least squares, script' },
    { v: 0.31, calc: () => 0.310, note: '' },
    { v: 0.38, calc: () => 0.383, note: '' },
    { v: 0.16, calc: () => 0.15625, note: 'mean distance, best setting with outlier' },
    { v: 0.04, calc: () => 0.0357, note: '' },
    { v: 0.3, calc: () => 0.3, note: '' },
    { v: 0.3, calc: () => 0.3, note: '' },
    { v: 2, calc: () => 16 / 8, note: '' },
    { v: 16, calc: () => 21 - 5, note: '' },
    { v: 8, calc: () => 10 - 2, note: '' },
    { v: 1.09, calc: () => 1.09, note: 'data' },
    { v: 1.59, calc: () => 1.59, note: 'data' },
    { v: 1.96, calc: () => 1.96, note: 'data' },
    { v: 2.45, calc: () => 2.45, note: 'data' },
    { v: 3.2, calc: () => 3.2, note: 'data' },
    { v: 3.68, calc: () => 3.68, note: 'data' }
  ]
});
