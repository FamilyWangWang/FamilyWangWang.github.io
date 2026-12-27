/* A-D32 · Wissen: Der Wassertank: Hauptsatz der Integralrechnung */
Lab.deep({
  id: 'A-D32',
  lead: {
    de: 'Fläche unter einer Kurve und Steigung einer Kurve scheinen nichts miteinander zu tun zu haben. Am Wassertank siehst du, dass sie Umkehrungen voneinander sind. Das ist der [[hauptsatz_ana]].',
    zh: '曲线下的面积和曲线的斜率，看起来毫不相干。水箱却让你看到，它们互为逆运算。这就是[[hauptsatz_ana]]。',
    en: 'The area under a curve and the slope of a curve seem to have nothing to do with each other. The water tank shows you that each undoes the other. This is the [[hauptsatz_ana]].'
  },
  seen: {
    de: 'In den Tank floss Wasser mit der Rate r(t) = 4 − t. Je dicker der Strahl, desto größer die Rate. Nach t = 4 stand oben der Zufluss still, und die Pumpe holte unten Wasser heraus.\n\nMit dem Regler **Zeit t** hast du abgelesen:\n\n<table><tr><th>t in min</th><th>Rate in L/min</th><th>Menge in L</th></tr><tr><td>0</td><td>4</td><td>0</td></tr><tr><td>1</td><td>3</td><td>3,5</td></tr><tr><td>2</td><td>2</td><td>6</td></tr><tr><td>4</td><td>0</td><td>8</td></tr><tr><td>6</td><td>−2</td><td>6</td></tr></table>\n\nAm vollsten war der Tank nicht, als das Wasser am stärksten floss, sondern als die Rate gerade null wurde.\n\nDanach hast du mit **Anfangsmenge B₀** schon vorher Wasser eingefüllt. Der ganze Graph der Menge rutschte nach oben, die Zuwächse blieben gleich. Bei der zweiten Rate r(t) = (6t − t²)/3 standen bei t = 3 und t = 6 ohne Anfangsmenge 6 L und 12 L, mit 2 L Anfangsmenge 8 L und 14 L. Die Differenz war beide Male 6 L.',
    zh: '水以 r(t) = 4 − t 的速度流进水箱。水柱越粗，流速越大。t = 4 之后，上面不再进水，下面的泵把水抽出去。\n\n你用**时间 t** 滑块读出了：\n\n<table><tr><th>t（分钟）</th><th>流速（L/min）</th><th>水量（L）</th></tr><tr><td>0</td><td>4</td><td>0</td></tr><tr><td>1</td><td>3</td><td>3.5</td></tr><tr><td>2</td><td>2</td><td>6</td></tr><tr><td>4</td><td>0</td><td>8</td></tr><tr><td>6</td><td>−2</td><td>6</td></tr></table>\n\n水箱最满的时候，不是水流得最急的时候，而是流速刚好变成零的时候。\n\n接着你用**初始水量 B₀** 预先装了水。水量的整条图像向上移动，增加量不变。对第二种流速 r(t) = (6t − t²)/3，没有初始水量时，t = 3 和 t = 6 的水量是 6 L 和 12 L；初始有 2 L 时是 8 L 和 14 L。两次的差都是 6 L。',
    en: 'Water flowed into the tank at the rate r(t) = 4 − t. The thicker the jet, the larger the rate. After t = 4 the inflow at the top stopped, and the pump took water out at the bottom.\n\nWith the slider **Time t** you read off:\n\n<table><tr><th>t in min</th><th>rate in L/min</th><th>amount in L</th></tr><tr><td>0</td><td>4</td><td>0</td></tr><tr><td>1</td><td>3</td><td>3.5</td></tr><tr><td>2</td><td>2</td><td>6</td></tr><tr><td>4</td><td>0</td><td>8</td></tr><tr><td>6</td><td>−2</td><td>6</td></tr></table>\n\nThe tank was fullest not when the water flowed most strongly, but when the rate had just become zero.\n\nAfter that you used **Initial amount B₀** to put water in beforehand. The whole graph of the amount moved up, the increases stayed the same. For the second rate r(t) = (6t − t²)/3 the amounts at t = 3 and t = 6 were 6 L and 12 L without an initial amount, and 8 L and 14 L with 2 L at the start. The difference was 6 L both times.'
  },
  why: {
    de: '**Warum ist die Fläche eine Wassermenge?** In einer kurzen Zeit Δt ändert sich die Rate kaum. Es fließen ungefähr r · Δt Liter. Im Diagramm ist das ein schmaler Streifen mit der Höhe r und der Breite Δt. Alle Streifen zusammen ergeben die Fläche unter der Ratenkurve, und alle kleinen Mengen zusammen das Wasser. Beides ist dieselbe Summe. Unter der Achse wird abgepumpt, darum zählt die Fläche dort negativ.\n\n**Warum ist B′ = r?** Schau auf den Moment t und warte noch ein kleines Stück h. Die Menge wächst um einen Streifen, der ungefähr r(t) · h groß ist. Teile durch h, und du hast r(t). Je kleiner h, desto genauer stimmt das. Die Steigung der Mengenkurve ist also immer die Höhe der Ratenkurve. Deshalb liegt das Maximum der Menge dort, wo die Rate null wird und dabei von plus nach minus wechselt.\n\n**Warum genügt eine Differenz?** Angenommen, du kennst irgendeine Funktion F mit F′ = r. Sie könnte einen Tank mit anderem Anfangsbestand beschreiben. Beide Tanks füllen sich in jedem Moment gleich schnell, also bleibt ihr Unterschied immer gleich. Für den Zuwachs zwischen a und b spielt der Anfangsbestand keine Rolle: Er steckt in F(b) und in F(a) und hebt sich auf.\n\n**Ein Vergleich:** Auf einer Autofahrt zeigt der Tacho die Geschwindigkeit, der Kilometerzähler den gesamten Weg. Willst du wissen, wie weit es von Ulm nach München war, addierst du nicht die Tachowerte von jeder Sekunde. Du ziehst einfach den Kilometerstand in Ulm von dem in München ab. Was das Auto vorher schon gefahren ist, stört nicht.\n\n**Was ist daran so großartig?** Flächen unter krummen Kurven mussten vorher mühsam mit Streifen angenähert werden. Jetzt genügt es, eine Funktion mit der passenden Ableitung zu finden und zwei Werte einzusetzen. Leibniz und Newton entdeckten das im 17. Jahrhundert, unabhängig voneinander.',
    zh: '**为什么面积就是水量？** 在很短的时间 Δt 内，流速几乎不变，大约流入 r · Δt 升。在图上，这是一条高 r、宽 Δt 的窄条。所有窄条合起来是速度曲线下的面积，所有小水量合起来就是水箱里的水。两者是同一个和。横轴以下是在抽水，所以那里的面积算负的。\n\n**为什么 B′ = r？** 看时刻 t，再等一小段 h。水量增加了一个窄条，大约是 r(t) · h。除以 h 就是 r(t)。h 越小越准确。所以水量曲线的斜率总等于速度曲线的高度。因此水量的最大值出现在流速变为零、并且由正变负的地方。\n\n**为什么只要作一个差？** 假设你知道某个函数 F，满足 F′ = r。它可能描述的是一个初始水量不同的水箱。两个水箱在每一刻都以同样的速度进水，所以它们的差始终不变。对 a 到 b 之间的增加量来说，初始水量无关紧要：它同时含在 F(b) 和 F(a) 里，相减就抵消了。\n\n**打个比方：** 开车时，速度表显示速度，里程表显示总路程。想知道从乌尔姆到慕尼黑有多远，不必把每一秒的速度加起来，只要用到慕尼黑时的里程减去在乌尔姆时的里程。车以前跑过多少，没有影响。\n\n**它了不起在哪里？** 以前要求弯曲曲线下的面积，只能费力地用长条去逼近。现在只要找到一个导数合适的函数，代入两个值就行。莱布尼茨和牛顿在 17 世纪各自独立地发现了这一点。',
    en: '**Why is the area an amount of water?** In a short time Δt the rate hardly changes. About r · Δt litres flow in. In the chart this is a narrow strip with the height r and the width Δt. All strips together make up the area under the rate curve, and all small amounts together make up the water. Both are the same sum. Below the axis water is pumped out, so the area counts as negative there.\n\n**Why is B′ = r?** Look at the moment t and wait a little longer, by h. The amount grows by a strip of roughly r(t) · h. Divide by h and you have r(t). The smaller h, the more exact this is. So the slope of the amount curve is always the height of the rate curve. That is why the maximum of the amount lies where the rate becomes zero and changes from plus to minus.\n\n**Why is a difference enough?** Suppose you know some function F with F′ = r. It might describe a tank with a different initial amount. Both tanks fill equally fast at every moment, so the difference between them stays the same. For the increase between a and b the initial amount does not matter: it is contained in F(b) and in F(a) and cancels.\n\n**A comparison:** on a car journey the speedometer shows the speed, the odometer the total distance. If you want to know how far it was from Ulm to Munich, you do not add up the speeds of every second. You simply subtract the odometer reading in Ulm from the one in Munich. What the car had driven before does not matter.\n\n**What is so great about it?** Areas under curved graphs used to be approximated laboriously with strips. Now it is enough to find a function with the right derivative and put in two values. Leibniz and Newton discovered this in the 17th century, independently of each other.'
  },
  formula: {
    intro: {
      de: 'Sei f auf dem Intervall von a bis b stetig, der Graph also ohne Sprung, und F′ = f. Dann gilt:',
      zh: '设 f 在 a 到 b 的区间上连续，也就是图像没有跳跃，并且 F′ = f。那么：',
      en: 'Let f be continuous on the interval from a to b, so its graph has no jump, and F′ = f. Then:'
    },
    eq: '∫ₐᵇ f(x) dx = F(b) − F(a)    (∫ₐˣ f(t) dt)′ = f(x)',
    read: {
      de: 'Das Integral von f von a bis b ist F von b minus F von a. Und: Die Ableitung der Flächenfunktion ist die Randfunktion.',
      zh: 'f 从 a 到 b 的积分等于 F(b) 减 F(a)。而且：面积函数的导数就是边界曲线对应的函数。',
      en: 'The integral of f from a to b is F of b minus F of a. And: the derivative of the area function is the function of the boundary curve.'
    },
    symbols: [
      ['f', { de: 'gegebene Funktion, hier die Rate r', zh: '给定的函数，这里是流速 r', en: 'given function, here the rate r' }],
      ['F', { de: 'eine Funktion mit F′ = f, hier die Menge B', zh: '满足 F′ = f 的函数，这里是水量 B', en: 'a function with F′ = f, here the amount B' }],
      ['a, b', { de: 'Grenzen, hier Anfangs- und Endzeit', zh: '上下限，这里是开始和结束的时间', en: 'limits, here start and end time' }]
    ],
    example: {
      de: 'Wie viel Wasser kommt bei r(t) = (6t − t²)/3 zwischen t = 3 und t = 6 dazu?\n\n1. Umschreiben: r(t) = 2t − t²/3.\n\n2. Funktion mit dieser Ableitung suchen: B(t) = t² − t³/9. Probe: B′(t) = 2t − 3t²/9 = 2t − t²/3. ✓\n\n3. Einsetzen: B(6) = 36 − 24 = 12 und B(3) = 9 − 3 = 6.\n\n4. Differenz: 12 − 6 = **6 L**.\n\nMit B(t) = t² − t³/9 + 2 wäre es 14 − 8, also wieder 6 L.',
      zh: 'r(t) = (6t − t²)/3 时，t = 3 到 t = 6 之间增加多少水？\n\n1. 改写：r(t) = 2t − t²/3。\n\n2. 找导数是它的函数：B(t) = t² − t³/9。检验：B′(t) = 2t − 3t²/9 = 2t − t²/3。✓\n\n3. 代入：B(6) = 36 − 24 = 12，B(3) = 9 − 3 = 6。\n\n4. 作差：12 − 6 = **6 L**。\n\n如果用 B(t) = t² − t³/9 + 2，就是 14 − 8，结果仍是 6 L。',
      en: 'How much water is added between t = 3 and t = 6 for r(t) = (6t − t²)/3?\n\n1. Rewrite: r(t) = 2t − t²/3.\n\n2. Look for a function with this derivative: B(t) = t² − t³/9. Check: B′(t) = 2t − 3t²/9 = 2t − t²/3. ✓\n\n3. Substitute: B(6) = 36 − 24 = 12 and B(3) = 9 − 3 = 6.\n\n4. Difference: 12 − 6 = **6 L**.\n\nWith B(t) = t² − t³/9 + 2 it would be 14 − 8, so 6 L again.'
    },
    deeper: {
      de: 'Der Beweis folgt der Idee mit dem Streifen. Sei A(x) die Fläche von a bis x. Der Streifen A(x + h) − A(x) liegt zwischen dem kleinsten und dem größten Wert von f auf dem kurzen Stück, jeweils mal h. Für h → 0 gehen beide Werte gegen f(x), weil der Graph keinen Sprung hat. Also ist A′(x) = f(x). Hat F ebenfalls die Ableitung f, dann unterscheiden sich A und F nur um eine Konstante.',
      zh: '证明沿用窄条的想法。设 A(x) 是从 a 到 x 的面积。窄条 A(x + h) − A(x) 介于 f 在这一小段上的最小值乘 h 与最大值乘 h 之间。因为图像没有跳跃，当 h → 0 时这两个值都趋于 f(x)。所以 A′(x) = f(x)。如果 F 的导数也是 f，那么 A 和 F 只差一个常数。',
      en: 'The proof follows the idea of the strip. Let A(x) be the area from a to x. The strip A(x + h) − A(x) lies between the smallest and the largest value of f on the short piece, each times h. As h → 0 both values tend to f(x), because the graph has no jump. So A′(x) = f(x). If F also has the derivative f, then A and F differ only by a constant.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wo die Rate am größten ist, ist am meisten Wasser da.“', zh: '“流速最大的时候水最多。”', en: '"Where the rate is largest, there is most water."' },
      fix: {
        de: 'Dort steigt das Wasser am schnellsten. Am meisten ist da, wenn die Rate von plus nach minus wechselt, hier bei t = 4.',
        zh: '那时水上升得最快。水最多是在流速由正变负的时候，这里是 t = 4。',
        en: 'There the water rises fastest. There is most when the rate changes from plus to minus, here at t = 4.'
      }
    },
    {
      claim: { de: '„Das Integral gibt an, wie viel am Ende im Tank ist.“', zh: '“积分表示最后水箱里有多少水。”', en: '"The integral tells how much is in the tank at the end."' },
      fix: {
        de: 'Es gibt nur an, was dazugekommen ist. Der Anfangsbestand muss extra addiert werden.',
        zh: '它只表示增加了多少。初始水量要另外加上。',
        en: 'It only tells what has been added. The initial amount must be added separately.'
      }
    },
    {
      claim: { de: '„Man rechnet F(a) − F(b).“', zh: '“应该算 F(a) − F(b)。”', en: '"You calculate F(a) − F(b)."' },
      fix: {
        de: 'Ende minus Anfang, wie beim Kilometerzähler. Andersherum bekommt man das falsche Vorzeichen.',
        zh: '是末值减初值，就像里程表。反过来符号就错了。',
        en: 'End minus start, as with the odometer. The other way round gives the wrong sign.'
      }
    },
    {
      claim: { de: '„Sinkt die Rate, sinkt auch die Menge.“', zh: '“流速下降，水量也下降。”', en: '"If the rate falls, the amount falls too."' },
      fix: {
        de: 'Von t = 0 bis t = 4 sinkt die Rate von 4 auf 0, und trotzdem füllt sich der Tank die ganze Zeit. Entscheidend ist das Vorzeichen der Rate.',
        zh: '从 t = 0 到 t = 4，流速从 4 降到 0，水箱却一直在变满。关键是流速的正负号。',
        en: 'From t = 0 to t = 4 the rate falls from 4 to 0, and still the tank keeps filling. What matters is the sign of the rate.'
      }
    }
  ],
  life: {
    de: 'Überall, wo eine Rate gemessen wird, steckt der Hauptsatz dahinter. Der Stromzähler macht aus der Leistung die Energie, eine Fitnessuhr aus der Geschwindigkeit den Weg, ein Wasserwerk aus dem Durchfluss den Verbrauch. Umgekehrt schätzt man aus zwei Zählerständen, wie viel im Mittel pro Stunde verbraucht wurde.\n\nAuch Schulden und Defizit werden oft verwechselt. Das Defizit ist die Rate: Es sagt, wie viel in einem Jahr dazukommt. Sinkt das Defizit, wachsen die Schulden trotzdem weiter, nur langsamer. Erst wenn die Rate negativ wird, schrumpft der Schuldenberg.\n\nIn der nächsten Lektion, **Stammfunktionen: eine Familie gleicher Drähte**, suchst du zu einer Funktion alle Funktionen mit der passenden Ableitung.',
    zh: '凡是测量速率的地方，背后都有基本定理。电表由功率得出电能，运动手表由速度得出路程，自来水厂由流量得出用水量。反过来，由两次读数可以估算平均每小时用了多少。\n\n国家的债务和赤字也常被混淆。赤字是速率：它说明一年里增加多少债务。赤字减小时，债务仍在增长，只是慢一些。只有当速率变成负的，债务总额才会减少。\n\n下一课**原函数：一族相同的曲线**中，你要为一个函数找出所有导数等于它的函数。',
    en: 'Wherever a rate is measured, the fundamental theorem is behind it. The electricity meter turns power into energy, a fitness watch turns speed into distance, a waterworks turns flow into consumption. The other way round, two meter readings let you estimate how much was used per hour on average.\n\nDebt and deficit are often confused too. The deficit is the rate: it says how much is added in a year. If the deficit falls, the debt still grows, only more slowly. Only when the rate becomes negative does the mountain of debt shrink.\n\nIn the next lesson, **Antiderivatives: a family of equal wires**, you look for all functions whose derivative is a given function.'
  },
  quiz: [
    {
      q: {
        de: 'F(x) = x³ hat die Ableitung 3x². Wie groß ist das Integral von 3x² von 0 bis 2?',
        zh: 'F(x) = x³ 的导数是 3x²。3x² 从 0 到 2 的积分是多少？',
        en: 'F(x) = x³ has the derivative 3x². What is the integral of 3x² from 0 to 2?'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '12', zh: '12', en: '12' }, { de: '6', zh: '6', en: '6' }],
      answer: 0,
      explain: { de: '2³ − 0³ = 8.', zh: '2³ − 0³ = 8。', en: '2³ − 0³ = 8.' }
    },
    {
      q: {
        de: 'Ein Radler fährt mit der Geschwindigkeit v(t). Was gibt das Integral von v von t = 0 bis t = 60 s an?',
        zh: '骑车人以速度 v(t) 前进。v 从 t = 0 到 t = 60 s 的积分表示什么？',
        en: 'A cyclist rides with the velocity v(t). What does the integral of v from t = 0 to t = 60 s give?'
      },
      options: [
        { de: 'den Weg in dieser Minute', zh: '这一分钟内的路程', en: 'the distance covered in this minute' },
        { de: 'die Geschwindigkeit nach einer Minute', zh: '一分钟后的速度', en: 'the speed after one minute' },
        { de: 'die Beschleunigung', zh: '加速度', en: 'the acceleration' }
      ],
      answer: 0,
      explain: {
        de: 'Geschwindigkeit ist die Rate des Weges. Aufsummiert ergibt sie den Weg (solange nicht rückwärts gefahren wird).',
        zh: '速度是路程的变化率，累加起来就是路程（只要不倒退）。',
        en: 'Velocity is the rate of distance. Added up it gives the distance (as long as the cyclist does not go backwards).'
      }
    },
    {
      q: {
        de: 'Ein Tank enthält am Anfang 5 L. Das Integral der Zuflussrate über die ersten 10 min ist −2 L. Wie viel ist dann im Tank?',
        zh: '水箱里一开始有 5 L 水。前 10 分钟流入速度的积分是 −2 L。那时水箱里有多少水？',
        en: 'A tank contains 5 L at the start. The integral of the inflow rate over the first 10 min is −2 L. How much is in the tank then?'
      },
      options: [{ de: '3 L', zh: '3 L', en: '3 L' }, { de: '−2 L', zh: '−2 L', en: '−2 L' }, { de: '7 L', zh: '7 L', en: '7 L' }],
      answer: 0,
      explain: {
        de: '5 + (−2) = 3. Insgesamt ist mehr abgeflossen als dazugekommen.',
        zh: '5 + (−2) = 3。总的来说，流出的比流入的多。',
        en: '5 + (−2) = 3. Overall more has flowed out than in.'
      }
    }
  ],
  ledger: [
    { v: 3.5, calc: () => 4 - 0.5, note: 'B(1)' },
    { v: 6, calc: () => 8 - 2, note: 'B(2)' },
    { v: 8, calc: () => 16 - 8, note: 'B(4)' },
    { v: -2, calc: () => 4 - 6, note: 'r(6)' },
    { v: 12, calc: () => 36 - 216 / 9, note: 'B(6)' },
    { v: 14, calc: () => 12 + 2, note: 'B0=2' },
    { v: 24, calc: () => 216 / 9, note: 't³/9' },
    { v: 36, calc: () => 36, note: 't²' },
    { v: 9, calc: () => 9, note: '3²' },
    { v: 3, calc: () => 27 / 9, note: '' },
    { v: 7, calc: () => 11 - 4, note: 'quiz' },
    { v: 60, calc: () => 60, note: 'given' },
    { v: 17, calc: () => 17, note: 'century' },
    { v: 5, calc: () => 5, note: 'given' },
    { v: 10, calc: () => 10, note: 'given' }
  ]
});
