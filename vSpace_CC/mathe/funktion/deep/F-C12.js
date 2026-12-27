/* F-C12 · Wissen: Hyperbel und Asymptote: die Klassenfahrt */
Lab.deep({
  id: 'F-C12',
  lead: {
    de: 'Je mehr Leute sich einen Bus teilen, desto billiger wird es für jeden. Aber unter einen bestimmten Preis kommt man nie. Diese Grenze heißt im Graphen [[asymptote|Asymptote]].',
    zh: '分摊大巴的人越多，每个人付得越少。但是价格永远低不过某个数。这个界限在图像上叫[[asymptote]]。',
    en: 'The more people share a coach, the cheaper it becomes for each of them. But the price never falls below a certain limit. In the graph this limit is called an [[asymptote]].'
  },
  seen: {
    de: 'Der Bus kostete 240 €, der Eintritt 5 € pro Person. Jeder Turm zeigte den Preis für eine Person: unten gelb der Eintritt, oben blau der Anteil am Bus.\n\n<table><tr><th>Personen</th><th>Anteil am Bus</th><th>mit Eintritt</th></tr><tr><td>10</td><td>24 €</td><td>29 €</td></tr><tr><td>20</td><td>12 €</td><td>17 €</td></tr><tr><td>24</td><td>10 €</td><td>15 €</td></tr><tr><td>30</td><td>8 €</td><td>13 €</td></tr><tr><td>40</td><td>6 €</td><td>11 €</td></tr><tr><td>60</td><td>4 €</td><td>9 €</td></tr></table>\n\nDer blaue Teil wurde immer kleiner, der gelbe blieb. Die rote Fläche in der Höhe 5 € wurde von keinem Turm erreicht.\n\nDanach hast du die Kurve y = 1/x verschoben. Zwei durchsichtige Wände zeigten die Asymptoten: Eine steht senkrecht, eine liegt waagerecht.',
    zh: '大巴 240 €，门票每人 5 €。每根柱子表示一个人的价格：下面黄色是门票，上面蓝色是分摊的车费。\n\n<table><tr><th>人数</th><th>分摊车费</th><th>加上门票</th></tr><tr><td>10</td><td>24 €</td><td>29 €</td></tr><tr><td>20</td><td>12 €</td><td>17 €</td></tr><tr><td>24</td><td>10 €</td><td>15 €</td></tr><tr><td>30</td><td>8 €</td><td>13 €</td></tr><tr><td>40</td><td>6 €</td><td>11 €</td></tr><tr><td>60</td><td>4 €</td><td>9 €</td></tr></table>\n\n蓝色部分越来越小，黄色部分不变。没有一根柱子低到 5 € 高的红色平面。\n\n然后你平移了曲线 y = 1/x。两块透明的板表示渐近线：一块竖直，一块水平。',
    en: 'The coach cost €240, the entrance fee was €5 per person. Each tower showed the price for one person: the entrance fee in yellow below, the share of the coach in blue above.\n\n<table><tr><th>people</th><th>share of the coach</th><th>with entrance fee</th></tr><tr><td>10</td><td>€24</td><td>€29</td></tr><tr><td>20</td><td>€12</td><td>€17</td></tr><tr><td>24</td><td>€10</td><td>€15</td></tr><tr><td>30</td><td>€8</td><td>€13</td></tr><tr><td>40</td><td>€6</td><td>€11</td></tr><tr><td>60</td><td>€4</td><td>€9</td></tr></table>\n\nThe blue part became smaller and smaller, the yellow one stayed. No tower came down to the red surface at a height of €5.\n\nAfter that you shifted the curve y = 1/x. Two transparent walls showed the asymptotes: one stands vertically, one lies horizontally.'
  },
  why: {
    de: '**Warum fällt die Kurve erst schnell und dann langsam?** Von 10 auf 20 Personen sinkt der Anteil am Bus von 24 € auf 12 €. Das sind 12 € gespart. Von 20 auf 30 Personen sinkt er nur noch von 12 € auf 8 €. Es kommen jedes Mal 10 Leute dazu, aber der Vorteil schrumpft. Einen kleinen Betrag kann man eben nicht mehr so stark verkleinern wie einen großen.\n\n**Warum wird der Anteil nie null?** 240 geteilt durch irgendeine Zahl ist immer noch mehr als null, auch bei einer Million Personen. Er wird aber kleiner als jeder Betrag, den du nennst. Willst du unter 1 Cent, brauchst du mehr als 24 000 Personen. So ist eine Asymptote gemeint: Der Abstand wird kleiner als jede noch so kleine Zahl, und ganz verschwindet er hier nie.\n\n**Woher kommt die 5?** Der Eintritt hängt nicht von n ab. Er hebt die ganze Kurve um 5 an, und mit ihr die waagerechte Asymptote. Das ist dieselbe Verschiebung wie bei den Parabeln.\n\n**Und die senkrechte Asymptote?** Geh in die andere Richtung, zu immer kleineren Werten im Nenner. 1 geteilt durch 0,1 ist 10, durch 0,01 ist es 100. Denk an ein 1 m langes Band: Wie viele Stücke von 1 cm bekommst du? 100. Wie viele von 1 mm? 1000. Je kleiner die Stücke, desto mehr werden es, ohne Grenze. Für die Stücklänge 0 ergibt die Frage keinen Sinn, deshalb ist dort eine Lücke. Links der Null sind die Werte negativ, deshalb schießt dieser Ast nach unten.\n\n**Warum steht bei x − 2 die Wand rechts?** Weil der Nenner bei x = 2 null wird. Es ist dieselbe Frage wie beim Scheitel einer Parabel: Wo wird die Klammer null?\n\n**Warum darf man die Punkte eigentlich verbinden?** Beim Bus streng genommen nicht, denn 24,5 Personen gibt es nicht. Die Türme zeigen es richtig: Zu jeder ganzen Zahl gehört ein Preis. Die durchgezogene Kurve hilft nur, den Verlauf zu sehen. Bei y = 1/x dagegen darf x jede Zahl außer 0 sein, auch 0,3 oder −2,75.\n\n**Woran erkennt man eine Hyperbel in einer Tabelle?** Multipliziere x und y. Kommt immer dieselbe Zahl heraus, ist es y = a/x. Beim Bus ohne Eintritt ist es immer 240: 10 · 24, 20 · 12, 30 · 8. Kommt noch ein fester Betrag dazu, zieh ihn zuerst ab.\n\n**Ein Bild dazu:** Stell dir alle Rechtecke mit der Fläche 1 vor, eine Ecke im Ursprung. Ist ein Rechteck breit, muss es flach sein, ist es schmal, muss es hoch sein. Die gegenüberliegenden Ecken liegen alle auf der Kurve y = 1/x. Ein Rechteck mit der Breite 0 kann aber nie die Fläche 1 haben, egal wie hoch es ist. Deshalb erreicht die Kurve die y-Achse nicht. Und mit der Höhe 0 geht es genauso wenig, deshalb erreicht sie auch die x-Achse nicht.',
    zh: '**为什么曲线先下降得快，后来下降得慢？** 从 10 人到 20 人，分摊车费从 24 € 降到 12 €，省了 12 €。从 20 人到 30 人，只从 12 € 降到 8 €。每次都多 10 个人，好处却越来越小。小的金额没法再像大的金额那样大幅减少。\n\n**为什么分摊额永远不为零？** 240 除以任何数都比零大，一百万人也一样。但它会比你说出的任何金额都小。想要低于 1 分钱，需要多于 24 000 人。渐近线就是这个意思：距离可以小于任意小的数，但在这里永远不会完全消失。\n\n**5 是从哪里来的？** 门票与 n 无关。它把整条曲线抬高 5，水平渐近线也跟着抬高。这与抛物线的平移是一样的。\n\n**竖直渐近线呢？** 往另一个方向走，让分母越来越小。1 除以 0.1 是 10，除以 0.01 是 100。想想一条 1 m 长的带子：能剪成几段 1 cm 的？100 段。几段 1 mm 的？1000 段。每段越短，段数越多，没有界限。每段长 0 时，这个问题没有意义，所以那里是空缺。零的左边值是负的，所以那一支向下冲。\n\n**x − 2 时，为什么那块板在右边？** 因为分母在 x = 2 时为零。这和抛物线顶点的问题一样：括号在哪里为零？\n\n**这些点到底能不能连起来？** 严格来说，大巴的例子不能，因为没有 24.5 个人。柱子的画法才准确：每个整数对应一个价格。连续的曲线只是帮助看清走势。而对 y = 1/x，x 可以是除 0 以外的任何数，例如 0.3 或 −2.75。\n\n**怎样从表格里认出双曲线？** 把 x 和 y 相乘。如果总得到同一个数，就是 y = a/x。大巴不算门票时总是 240：10 · 24，20 · 12，30 · 8。如果还加了固定金额，就先把它减掉。\n\n**一个图像：** 想象所有面积为 1 的长方形，一个角在原点。宽的一定矮，窄的一定高。它们的对角顶点都在曲线 y = 1/x 上。宽为 0 的长方形无论多高，面积都不可能是 1，所以曲线到不了 y 轴。高为 0 也不行，所以曲线也到不了 x 轴。',
    en: '**Why does the curve fall quickly at first and slowly later?** From 10 to 20 people the share of the coach drops from €24 to €12. That is €12 saved. From 20 to 30 people it drops only from €12 to €8. Each time 10 people join, but the advantage shrinks. A small amount simply cannot be reduced as much as a large one.\n\n**Why does the share never become zero?** 240 divided by any number is still more than zero, even for a million people. But it becomes smaller than any amount you name. If you want less than 1 cent, you need more than 24,000 people. This is what an asymptote means: the distance becomes smaller than any number, however small, and here it never vanishes completely.\n\n**Where does the 5 come from?** The entrance fee does not depend on n. It lifts the whole curve by 5, and the horizontal asymptote with it. This is the same shift as for parabolas.\n\n**And the vertical asymptote?** Go in the other direction, to smaller and smaller values in the denominator. 1 divided by 0.1 is 10, divided by 0.01 it is 100. Think of a ribbon 1 m long: how many pieces of 1 cm do you get? 100. How many of 1 mm? 1000. The smaller the pieces, the more there are, without limit. For pieces of length 0 the question makes no sense, so there is a gap. To the left of zero the values are negative, so that branch shoots downwards.\n\n**Why does the wall stand on the right for x − 2?** Because the denominator is zero at x = 2. It is the same question as for the vertex of a parabola: where is the bracket zero?\n\n**May you actually join the points?** Strictly speaking not for the coach, because there are no 24.5 people. The towers show it correctly: there is a price for each whole number. The continuous curve only helps you see the trend. For y = 1/x, on the other hand, x may be any number except 0, even 0.3 or −2.75.\n\n**How do you recognise a hyperbola in a table?** Multiply x and y. If you always get the same number, it is y = a/x. For the coach without the entrance fee it is always 240: 10 · 24, 20 · 12, 30 · 8. If a fixed amount has been added, subtract it first.\n\n**A picture:** imagine all rectangles of area 1 with one corner at the origin. If a rectangle is wide, it must be low; if it is narrow, it must be tall. The opposite corners all lie on the curve y = 1/x. But a rectangle of width 0 can never have area 1, however tall it is. That is why the curve does not reach the y-axis. A height of 0 does not work either, so it does not reach the x-axis.'
  },
  formula: {
    intro: { de: 'Eine gestreckte und verschobene Hyperbel:', zh: '经过伸缩和平移的双曲线：', en: 'A stretched and shifted hyperbola:' },
    eq: 'y = a / (x − d) + e    Asymptoten x = d und y = e',
    read: { de: 'y ist a geteilt durch x minus d, plus e.', zh: 'y 等于 a 除以 (x − d) 再加 e。', en: 'y equals a divided by x minus d, plus e.' },
    symbols: [
      ['a', { de: 'Streckfaktor, beim Bus 240', zh: '伸缩因子，大巴例子中是 240', en: 'stretch factor, 240 for the coach' }],
      ['d', { de: 'Polstelle, senkrechte Asymptote', zh: '极点，竖直渐近线', en: 'pole, vertical asymptote' }],
      ['e', { de: 'waagerechte Asymptote', zh: '水平渐近线', en: 'horizontal asymptote' }]
    ],
    example: {
      de: 'Eine Schülerfirma druckt T-Shirts. Die Druckplatte kostet einmal 90 €, jedes Shirt 6 €.\n\n1. Kosten pro Shirt bei x Stück: k(x) = 90/x + 6.\n\n2. Bei 15 Stück: 90 / 15 + 6 = 12 €. Bei 45 Stück: 90 / 45 + 6 = 8 €.\n\n3. Ab wann sind es höchstens 7 €? 90/x ≤ 1, also x ≥ **90 Stück**.\n\n4. Unter 6 € kommt die Firma nie. y = 6 ist die waagerechte Asymptote.',
      zh: '一家学生公司印 T 恤。印版一次性 90 €，每件衣服 6 €。\n\n1. 印 x 件时每件的成本：k(x) = 90/x + 6。\n\n2. 15 件：90 / 15 + 6 = 12 €。45 件：90 / 45 + 6 = 8 €。\n\n3. 从多少件起每件不超过 7 €？90/x ≤ 1，所以 x ≥ **90 件**。\n\n4. 永远不会低于 6 €。y = 6 是水平渐近线。',
      en: 'A school company prints T-shirts. The printing plate costs €90 once, each shirt €6.\n\n1. Cost per shirt for x shirts: k(x) = 90/x + 6.\n\n2. For 15 shirts: 90 / 15 + 6 = €12. For 45 shirts: 90 / 45 + 6 = €8.\n\n3. From when on is it at most €7? 90/x ≤ 1, so x ≥ **90 shirts**.\n\n4. The company never gets below €6. y = 6 is the horizontal asymptote.'
    },
    deeper: {
      de: 'Nicht jede Asymptote wird gemieden. Es gibt Kurven, die ihre waagerechte Asymptote mehrmals kreuzen und ihr trotzdem immer näher kommen, zum Beispiel eine abklingende Schwingung. Entscheidend ist nur, dass der Abstand für großes x gegen null geht. Auch Exponentialfunktionen wie 0,5ˣ haben eine waagerechte Asymptote. Sie nähern sich ihr aber viel schneller als eine Hyperbel: Bei x = 10 ist 1/x noch 0,1, aber 0,5ˣ schon weniger als 0,001.',
      zh: '并不是所有曲线都躲着渐近线。有些曲线会多次穿过水平渐近线，却仍然越来越接近它，例如逐渐减弱的振动。关键只是：x 很大时距离趋于零。指数函数如 0.5ˣ 也有水平渐近线，但比双曲线接近得快得多：x = 10 时，1/x 还是 0.1，而 0.5ˣ 已经小于 0.001。',
      en: 'Not every asymptote is avoided. There are curves that cross their horizontal asymptote several times and still come closer and closer to it, for example a dying oscillation. All that matters is that the distance goes to zero for large x. Exponential functions such as 0.5ˣ have a horizontal asymptote too. But they approach it much faster than a hyperbola: at x = 10, 1/x is still 0.1, but 0.5ˣ is already less than 0.001.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so viele Personen, also halber Gesamtpreis pro Kopf.“', zh: '“人数加倍，每人的总价就减半。”', en: '"Twice as many people, so half the total price per head."' },
      fix: {
        de: 'Halbiert wird nur der Anteil am Bus. Der Eintritt bleibt: Aus 29 € werden 17 €, nicht 14,50 €.',
        zh: '减半的只是分摊的车费，门票不变：29 € 变成 17 €，不是 14.50 €。',
        en: 'Only the share of the coach is halved. The entrance fee stays: €29 becomes €17, not €14.50.'
      }
    },
    {
      claim: { de: '„1/0 ist 0“ oder „1/0 ist unendlich“.', zh: '“1/0 是 0”或“1/0 是无穷大”。', en: '"1/0 is 0" or "1/0 is infinity".' },
      fix: {
        de: '1/0 ist nicht definiert. Keine Zahl mal 0 ergibt 1. „Unendlich“ beschreibt nur, dass 1/x in der Nähe beliebig groß wird.',
        zh: '1/0 没有定义。没有哪个数乘 0 等于 1。“无穷大”只是说 1/x 在附近可以任意大。',
        en: '1/0 is not defined. No number times 0 gives 1. "Infinity" only describes that 1/x becomes as large as you like nearby.'
      }
    },
    {
      claim: { de: '„y = 1/(x − 2) hat die Asymptote x = −2.“', zh: '“y = 1/(x − 2) 的渐近线是 x = −2。”', en: '"y = 1/(x − 2) has the asymptote x = −2."' },
      fix: { de: 'Setze den Nenner gleich null: x − 2 = 0 ergibt x = 2.', zh: '令分母为零：x − 2 = 0，得 x = 2。', en: 'Set the denominator equal to zero: x − 2 = 0 gives x = 2.' }
    },
    {
      claim: { de: '„Beide Äste gehören zu verschiedenen Funktionen.“', zh: '“两支属于不同的函数。”', en: '"The two branches belong to different functions."' },
      fix: {
        de: 'Es ist eine einzige Funktion mit einer Lücke. Man darf nur nicht über die Polstelle hinweg verbinden.',
        zh: '这是同一个函数，只是有一个空缺。只是不能越过极点把两支连起来。',
        en: 'It is one single function with a gap. You just must not join the branches across the pole.'
      }
    }
  ],
  life: {
    de: 'Die Kurve taucht überall auf, wo etwas Festes geteilt wird. In einer Druckerei kostet das Einrichten der Maschine immer gleich viel, darum ist ein einzelnes Buch teuer und das tausendste billig. Eine Strecke von 120 km dauert bei 60 km/h zwei Stunden, bei 120 km/h eine. Bei hohem Tempo bringt noch schnelleres Fahren kaum Zeit.\n\nIn der Physik gilt dasselbe für ein eingeschlossenes Gas: halbes Volumen, doppelter Druck, wenn die Temperatur gleich bleibt. Auch bei einem Hebel verhalten sich Kraft und Hebelarm so.\n\nAuch beim Vergleichen von Angeboten hilft die Kurve. Eine Jahreskarte fürs Schwimmbad kostet 120 €, eine Einzelkarte 5 €. Wer 12-mal geht, zahlt mit der Jahreskarte 10 € pro Besuch. Ab dem 25. Besuch ist sie günstiger, denn 120 : 24 sind genau 5 €. Dein Taschengeld siehst du so mit anderen Augen: Nicht der Preis zählt, sondern der Preis pro Benutzung.\n\nIn der nächsten Lektion **Funktionenscharen als Fläche** veränderst du eine Zahl in der Gleichung ganz allmählich, und aus vielen Kurven wird eine Fläche.',
    zh: '凡是固定的东西要分摊，就会出现这条曲线。印刷厂调试机器的费用总是一样，所以单印一本书很贵，第一千本就便宜了。120 km 的路程，60 km/h 要两小时，120 km/h 要一小时。速度已经很高时，再快也省不了多少时间。\n\n物理中，密闭气体也是这样：温度不变时，体积减半，压强加倍。杠杆的力和力臂也是这种关系。\n\n比较价格时，这条曲线也有用。游泳馆年票 120 €，单次票 5 €。一年去 12 次，年票相当于每次 10 €。从第 25 次起年票更便宜，因为 120 ÷ 24 正好是 5 €。这样看零花钱就不一样了：重要的不是价格，而是每用一次的价格。\n\n在下一课**函数族构成的曲面**中，你会慢慢改变方程里的一个数，许多条曲线就连成一个曲面。',
    en: 'The curve turns up wherever something fixed is shared. In a printing works setting up the machine always costs the same, so a single book is expensive and the thousandth one cheap. A distance of 120 km takes two hours at 60 km/h and one hour at 120 km/h. At high speed, driving even faster saves hardly any time.\n\nIn physics the same holds for an enclosed gas: half the volume, twice the pressure, if the temperature stays the same. For a lever, force and lever arm behave like this too.\n\nThe curve also helps in comparing offers. A yearly ticket for the swimming pool costs €120, a single ticket €5. If you go 12 times, you pay €10 per visit with the yearly ticket. From the 25th visit on it is cheaper, because 120 ÷ 24 is exactly €5. This makes you look at your pocket money differently: what counts is not the price but the price per use.\n\nIn the next lesson, **Families of functions as a surface**, you change one number in the equation very gradually, and many curves become a surface.'
  },
  quiz: [
    {
      q: { de: 'Welche waagerechte Asymptote hat y = 3/x − 2?', zh: 'y = 3/x − 2 的水平渐近线是什么？', en: 'What is the horizontal asymptote of y = 3/x − 2?' },
      options: [{ de: 'y = 3', zh: 'y = 3', en: 'y = 3' }, { de: 'y = −2', zh: 'y = −2', en: 'y = −2' }, { de: 'y = 0', zh: 'y = 0', en: 'y = 0' }],
      answer: 1,
      explain: { de: '3/x geht für großes x gegen 0, übrig bleibt −2.', zh: 'x 很大时 3/x 趋于 0，剩下 −2。', en: '3/x goes to 0 for large x, leaving −2.' }
    },
    {
      q: {
        de: 'Ein Bus kostet 300 €, der Eintritt 4 €. Bei wie vielen Personen zahlt jede genau 10 €?',
        zh: '大巴 300 €，门票 4 €。多少人时每人正好付 10 €？',
        en: 'A coach costs €300, the entrance fee €4. With how many people does each pay exactly €10?'
      },
      options: [{ de: '30', zh: '30', en: '30' }, { de: '75', zh: '75', en: '75' }, { de: '50', zh: '50', en: '50' }],
      answer: 2,
      explain: { de: '300/n = 10 − 4 = 6, also n = 50.', zh: '300/n = 10 − 4 = 6，所以 n = 50。', en: '300/n = 10 − 4 = 6, so n = 50.' }
    },
    {
      q: { de: 'Für welches x ist y = 5/(x − 7) nicht definiert?', zh: '当 x 取何值时 y = 5/(x − 7) 没有定义？', en: 'For which x is y = 5/(x − 7) not defined?' },
      options: [{ de: 'x = 7', zh: 'x = 7', en: 'x = 7' }, { de: 'x = 0', zh: 'x = 0', en: 'x = 0' }, { de: 'x = 5', zh: 'x = 5', en: 'x = 5' }],
      answer: 0,
      explain: { de: 'Dort ist der Nenner null.', zh: '那里分母为零。', en: 'The denominator is zero there.' }
    }
  ],
  ledger: [
    { v: 29, calc: () => 240 / 10 + 5, note: '' },
    { v: 17, calc: () => 240 / 20 + 5, note: '' },
    { v: 15, calc: () => 240 / 24 + 5, note: '' },
    { v: 13, calc: () => 240 / 30 + 5, note: '' },
    { v: 11, calc: () => 240 / 40 + 5, note: '' },
    { v: 9, calc: () => 240 / 60 + 5, note: '' },
    { v: 24, calc: () => 240 / 10, note: '' },
    { v: 12, calc: () => 90 / 15 + 6, note: '' },
    { v: 8, calc: () => 90 / 45 + 6, note: '' },
    { v: 24000, calc: () => 240 / 0.01, note: '1 cent' },
    { v: 14.5, calc: () => 29 / 2, note: '' },
    { v: 50, calc: () => 300 / 6, note: '' },
    { v: 100, calc: () => 1 / 0.01, note: '' },
    { v: 1000, calc: () => 1 / 0.001, note: '' },
    { v: 90, calc: () => 90 / 1, note: '' },
    { v: 0.001, calc: () => 0.001, note: '' },
    { v: 240, calc: () => 240, note: 'given' },
    { v: 120, calc: () => 120, note: 'given' },
    { v: 60, calc: () => 60, note: 'given' },
    { v: 20, calc: () => 20, note: '' },
    { v: 30, calc: () => 30, note: '' },
    { v: 40, calc: () => 40, note: '' },
    { v: 45, calc: () => 45, note: '' },
    { v: 300, calc: () => 300, note: 'given' },
    { v: 75, calc: () => 300 / 4, note: 'distractor' },
    { v: 0.5, calc: () => 0.5, note: '' },
    { v: 0.1, calc: () => 1 / 10, note: '' },
    { v: 0.01, calc: () => 0.01, note: '' }
  ]
});
