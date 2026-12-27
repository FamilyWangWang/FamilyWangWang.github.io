/* P-D11 · Wissen: Warten auf den Bus: Wahrscheinlichkeit als Fläche */
Lab.deep({
  id: 'P-D11',
  lead: {
    de: 'Beim Würfel kann man die Ergebnisse aufzählen. Bei einer Wartezeit geht das nicht, denn zwischen zwei Zeitpunkten liegt immer noch ein weiterer. Hier wird die Wahrscheinlichkeit zu einer Fläche.',
    zh: '掷骰子的结果可以一个个列出来。等车时间却不行，因为两个时刻之间总还有别的时刻。这时，概率就变成了面积。',
    en: 'For a die you can list the outcomes. For a waiting time you cannot, because between two moments there is always another one. Here probability becomes an area.'
  },
  seen: {
    de: 'Der Bus fuhr alle 10 Minuten, und du kamst zu einem zufälligen Zeitpunkt. Über der Zeitachse stand ein Feld mit der Höhe 0,1. Der blaue Teil zwischen a und b war die Wahrscheinlichkeit. Für 2 bis 5 Minuten kam 0,3 heraus. Lagen beide Grenzen auf 3, war die Fläche 0.\n\nDanach ging es um zwei Freunde, die unabhängig voneinander in denselben 10 Minuten ankommen. X war der Zeitpunkt, zu dem beide da sind. Das Feld war nun ein Dreieck.\n\n<table><tr><th></th><th>Bus</th><th>zwei Freunde</th></tr><tr><td>Dichte</td><td>1/10</td><td>x/50</td></tr><tr><td>P(X ≤ 5)</td><td>0,5</td><td>0,25</td></tr><tr><td>P(X ≤ 7)</td><td>0,7</td><td>0,49</td></tr><tr><td>P(X ≤ 9)</td><td>0,9</td><td>0,81</td></tr><tr><td>Erwartungswert</td><td>5 min</td><td>6,67 min</td></tr></table>\n\nDer grüne Stützpunkt zeigte, wo die Fläche im Gleichgewicht wäre.',
    zh: '公交车每 10 分钟一班，你在随机的时刻到达。时间轴上方有一块高 0.1 的区域。a 和 b 之间的蓝色部分就是概率。2 到 5 分钟得到 0.3。两个界限都在 3 时，面积是 0。\n\n然后讲的是两位朋友，他们互不影响，在同一段 10 分钟内到达。X 是两人都到齐的时刻。这时区域变成了三角形。\n\n<table><tr><th></th><th>公交车</th><th>两位朋友</th></tr><tr><td>密度</td><td>1/10</td><td>x/50</td></tr><tr><td>P(X ≤ 5)</td><td>0.5</td><td>0.25</td></tr><tr><td>P(X ≤ 7)</td><td>0.7</td><td>0.49</td></tr><tr><td>P(X ≤ 9)</td><td>0.9</td><td>0.81</td></tr><tr><td>期望</td><td>5 分钟</td><td>6.67 分钟</td></tr></table>\n\n绿色的支点表示面积在哪里能保持平衡。',
    en: 'The bus ran every 10 minutes, and you came at a random time. Above the time axis there was a field of height 0.1. The blue part between a and b was the probability. For 2 to 5 minutes the result was 0.3. When both limits were at 3, the area was 0.\n\nAfter that it was about two friends who arrive independently of each other within the same 10 minutes. X was the time at which both are there. The field was now a triangle.\n\n<table><tr><th></th><th>bus</th><th>two friends</th></tr><tr><td>density</td><td>1/10</td><td>x/50</td></tr><tr><td>P(X ≤ 5)</td><td>0.5</td><td>0.25</td></tr><tr><td>P(X ≤ 7)</td><td>0.7</td><td>0.49</td></tr><tr><td>P(X ≤ 9)</td><td>0.9</td><td>0.81</td></tr><tr><td>expected value</td><td>5 min</td><td>6.67 min</td></tr></table>\n\nThe green support showed where the area would balance.'
  },
  why: {
    de: '**Warum ist die Wahrscheinlichkeit für genau 3 Minuten null?** Frage zuerst gröber: Wie wahrscheinlich ist eine Wartezeit zwischen 2,5 und 3,5 Minuten? Das ist 0,1. Zwischen 2,95 und 3,05: 0,01. Zwischen 2,995 und 3,005: 0,001. Je genauer du die 3 meinst, desto kleiner wird die Zahl, und sie unterschreitet jede Schranke. Für den exakten Punkt bleibt nur 0 übrig.\n\n**Aber irgendein Wert kommt doch heraus?** Ja. „Wahrscheinlichkeit 0“ bedeutet hier nicht „unmöglich“. Es sind einfach unendlich viele Möglichkeiten, und jede einzelne hat nur einen verschwindenden Anteil. So ähnlich ist es mit einer Strecke: Jeder einzelne Punkt hat die Länge 0, und trotzdem ist die Strecke 10 cm lang.\n\n**Was sagt dann die Höhe der Dichte?** Sie sagt, wie dicht die Wahrscheinlichkeit an dieser Stelle liegt, also wie viel davon auf eine Minute käme. Beim Bus ist es überall 0,1 pro Minute. Bei den Freunden sind es bei x = 2 nur 0,04 pro Minute, bei x = 8 aber 0,16. Eine Umgebung von 8 ist also viermal so wahrscheinlich wie eine gleich breite Umgebung von 2.\n\n**Ein Vergleich:** Auf einem Brett liegt Knete, insgesamt genau ein Kilogramm. Wie viel an einem einzelnen Punkt liegt, kann man nicht wiegen. Schneidest du aber ein Stück von a bis b heraus, hat es ein Gewicht. Wo die Knete höher liegt, ist ein gleich breites Stück schwerer. Und legst du das Brett auf einen Bleistift, kippt es nur an einer Stelle nicht. Das ist der Erwartungswert.\n\n**Woher kommt das Dreieck bei den zwei Freunden?** Beide sind bis zum Zeitpunkt x da, wenn jeder von ihnen bis x gekommen ist. Das hat die Wahrscheinlichkeit x/10 mal x/10, also x²/100. Diese Funktion sammelt die ganze Fläche links von x. Wie schnell sie bei x wächst, gibt ihre Ableitung an: 2x/100 = x/50. Genau das ist die Dichte.\n\n**Wie hängt das mit dem Histogramm zusammen?** Notiere tausend Wartezeiten und zeichne ein Histogramm mit der Gesamtfläche 1. Mit mehr Daten und schmaleren Klassen nähern sich die Säulen der Dichte an. Die Dichte ist sozusagen das Histogramm für unendlich viele Versuche.',
    zh: '**为什么恰好 3 分钟的概率是零？** 先问得粗略一些：等 2.5 到 3.5 分钟的概率是多少？是 0.1。2.95 到 3.05 之间：0.01。2.995 到 3.005 之间：0.001。对“3”要求得越精确，这个数就越小，小于任何界限。对恰好的那一点，就只剩 0 了。\n\n**可是总会出现某个值吧？** 是的。这里“概率为 0”不等于“不可能”。只是可能的值有无穷多个，每一个所占的份额微乎其微。这就像一条线段：每个点的长度是 0，线段却有 10 cm 长。\n\n**那么密度的高度说明什么？** 它说明概率在那里有多密集，也就是每分钟分到多少。公交车的例子到处都是每分钟 0.1。两位朋友的例子，x = 2 处只有每分钟 0.04，x = 8 处却有 0.16。所以 8 附近的一小段，概率是 2 附近同样宽的一段的四倍。\n\n**打个比方：** 一块板上铺着橡皮泥，总共正好一千克。单独一点上有多重，没法称。但如果从 a 到 b 切下一段，它就有重量。橡皮泥厚的地方，同样宽的一段更重。把板放在一支铅笔上，只有一个位置不会倾斜，那就是期望。\n\n**两位朋友的三角形是怎么来的？** 到时刻 x 两人都到了，就是每个人都在 x 之前到达。概率是 x/10 乘 x/10，即 x²/100。这个函数累积了 x 左边的全部面积。它在 x 处增长得多快，由导数给出：2x/100 = x/50。这正是密度。\n\n**它与直方图有什么联系？** 记录一千次等车时间，画一个总面积为 1 的直方图。数据越多、组越窄，柱子就越接近密度。可以说，密度就是无穷多次试验的直方图。',
    en: '**Why is the probability of exactly 3 minutes zero?** First ask more roughly: how likely is a waiting time between 2.5 and 3.5 minutes? That is 0.1. Between 2.95 and 3.05: 0.01. Between 2.995 and 3.005: 0.001. The more precisely you mean the 3, the smaller the number becomes, and it falls below every bound. For the exact point only 0 is left.\n\n**But some value does come out?** Yes. "Probability 0" does not mean "impossible" here. There are simply infinitely many possibilities, and each single one has only a vanishing share. It is similar with a line segment: every single point has the length 0, and yet the segment is 10 cm long.\n\n**What does the height of the density say then?** It says how densely the probability lies at this place, that is how much of it there would be per minute. For the bus it is 0.1 per minute everywhere. For the friends it is only 0.04 per minute at x = 2, but 0.16 at x = 8. So a neighbourhood of 8 is four times as likely as an equally wide neighbourhood of 2.\n\n**A comparison:** modelling clay lies on a board, exactly one kilogram in all. How much lies at a single point cannot be weighed. But if you cut out a piece from a to b, it has a weight. Where the clay is thicker, an equally wide piece is heavier. And if you lay the board on a pencil, there is only one place where it does not tip. That is the expected value.\n\n**Where does the triangle for the two friends come from?** Both are there by the time x if each of them has come by x. That has the probability x/10 times x/10, so x²/100. This function collects the whole area to the left of x. How fast it grows at x is given by its derivative: 2x/100 = x/50. That is exactly the density.\n\n**How is this connected with the histogram?** Write down a thousand waiting times and draw a histogram with the total area 1. With more data and narrower classes the bars approach the density. The density is, so to speak, the histogram for infinitely many trials.'
  },
  formula: {
    intro: { de: 'Für eine Zufallsgröße X mit der Dichte f gilt:', zh: '对密度为 f 的随机变量 X：', en: 'For a random variable X with the density f:' },
    eq: 'P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx    f(x) ≥ 0    gesamte Fläche = 1    E(X) = ∫ x · f(x) dx',
    read: {
      de: 'Die Wahrscheinlichkeit ist das Integral der Dichte von a bis b.',
      zh: '概率等于密度从 a 到 b 的积分。',
      en: 'The probability is the integral of the density from a to b.'
    },
    symbols: [
      ['f(x)', { de: 'Dichte an der Stelle x (keine Wahrscheinlichkeit)', zh: 'x 处的密度（不是概率）', en: 'density at x (not a probability)' }],
      ['P', { de: 'Wahrscheinlichkeit', zh: '概率', en: 'probability' }],
      ['E(X)', { de: 'Erwartungswert, über den ganzen Bereich integriert', zh: '期望，在整个范围上积分', en: 'expected value, integrated over the whole range' }]
    ],
    example: {
      de: 'Die Laufzeit X eines alten Akkus liegt zwischen 0 und 6 Stunden. Als Dichte nimmt man f(x) = c · x · (6 − x).\n\n1. Die Gesamtfläche muss 1 sein. Eine Stammfunktion von 6x − x² ist 3x² − x³/3. Von 0 bis 6 ergibt das 108 − 72 = 36. Also ist c = **1/36**.\n\n2. P(X ≤ 2) = (3 · 4 − 8/3) / 36 = 9,33 / 36 ≈ **0,26**.\n\n3. Die Dichte ist symmetrisch zu x = 3. Also ist E(X) = 3 Stunden, ohne weitere Rechnung.\n\n4. Wegen der Symmetrie ist auch P(X ≥ 4) ≈ 0,26. Zwischen 2 und 4 Stunden liegt X mit etwa 0,48.',
      zh: '一块旧电池的使用时间 X 在 0 到 6 小时之间。取密度 f(x) = c · x · (6 − x)。\n\n1. 总面积必须是 1。6x − x² 的一个原函数是 3x² − x³/3，从 0 到 6 得 108 − 72 = 36。所以 c = **1/36**。\n\n2. P(X ≤ 2) = (3 · 4 − 8/3) / 36 = 9.33 / 36 ≈ **0.26**。\n\n3. 密度关于 x = 3 对称，所以 E(X) = 3 小时，不用再算。\n\n4. 由对称性，P(X ≥ 4) 也约为 0.26。X 在 2 到 4 小时之间的概率约为 0.48。',
      en: 'The running time X of an old battery lies between 0 and 6 hours. As the density we take f(x) = c · x · (6 − x).\n\n1. The total area must be 1. An antiderivative of 6x − x² is 3x² − x³/3. From 0 to 6 this gives 108 − 72 = 36. So c = **1/36**.\n\n2. P(X ≤ 2) = (3 · 4 − 8/3) / 36 = 9.33 / 36 ≈ **0.26**.\n\n3. The density is symmetric about x = 3. So E(X) = 3 hours, without further calculation.\n\n4. Because of the symmetry P(X ≥ 4) ≈ 0.26 as well. X lies between 2 and 4 hours with about 0.48.'
    },
    deeper: {
      de: 'Die Funktion F(x) = P(X ≤ x) heißt Verteilungsfunktion. Sie steigt von 0 auf 1, und ihre Ableitung ist die Dichte. Das ist der Hauptsatz der Analysis in neuer Verkleidung: Die eine Funktion sammelt Flächen, die andere sagt, wie schnell gesammelt wird. Deshalb gilt P(a ≤ X ≤ b) = F(b) − F(a). Der Median ist die Stelle, an der F den Wert 1/2 erreicht.\n\nAuch die Glockenkurve der Normalverteilung ist eine Dichte. Zu ihr gibt es keine Stammfunktion aus den üblichen Funktionen. Deshalb schlägt man ihre Flächen in Tabellen nach oder lässt den Rechner numerisch integrieren.',
      zh: '函数 F(x) = P(X ≤ x) 叫分布函数。它从 0 上升到 1，导数就是密度。这是换了装的微积分基本定理：一个函数累积面积，另一个说明累积得多快。所以 P(a ≤ X ≤ b) = F(b) − F(a)。中位数是 F 达到 1/2 的位置。\n\n正态分布的钟形曲线也是一个密度。它没有能用常见函数写出的原函数，所以要查表，或让计算器做数值积分。',
      en: 'The function F(x) = P(X ≤ x) is called the distribution function. It rises from 0 to 1, and its derivative is the density. This is the fundamental theorem of calculus in a new disguise: one function collects areas, the other says how fast they are collected. So P(a ≤ X ≤ b) = F(b) − F(a). The median is the place where F reaches the value 1/2.\n\nThe bell curve of the normal distribution is a density too. It has no antiderivative made of the usual functions. That is why its areas are looked up in tables or worked out by numerical integration on a calculator.'
    }
  },
  mistakes: [
    {
      claim: { de: '„f(3) ist die Wahrscheinlichkeit für X = 3.“', zh: '“f(3) 就是 X = 3 的概率。”', en: '"f(3) is the probability of X = 3."' },
      fix: {
        de: 'f(3) ist eine Dichte, hier 0,1 pro Minute. Erst mal einer Breite wird daraus eine Wahrscheinlichkeit.',
        zh: 'f(3) 是密度，这里是每分钟 0.1。乘上宽度才成为概率。',
        en: 'f(3) is a density, here 0.1 per minute. Only multiplied by a width does it become a probability.'
      }
    },
    {
      claim: { de: '„Eine Dichte darf nie größer als 1 werden.“', zh: '“密度不能大于 1。”', en: '"A density must never be greater than 1."' },
      fix: {
        de: 'Doch, auf einem schmalen Bereich schon. f(x) = 2 auf [0; 0,5] hat die Fläche 1.',
        zh: '在很窄的范围上可以。[0; 0.5] 上的 f(x) = 2，面积是 1。',
        en: 'It may be, on a narrow range. f(x) = 2 on [0; 0.5] has the area 1.'
      }
    },
    {
      claim: { de: '„Zwei Freunde warten im Mittel auch 5 Minuten.“', zh: '“两位朋友平均也是 5 分钟到齐。”', en: '"On average two friends are there after 5 minutes too."' },
      fix: {
        de: 'Der spätere von beiden kommt im Mittel nach 6,67 Minuten. Der frühere kommt nach 3,33 Minuten. Nur beide zusammen haben den Mittelwert 5.',
        zh: '两人中较晚的一位平均在 6.67 分钟到，较早的一位平均在 3.33 分钟到。只有把两人合起来，平均才是 5。',
        en: 'The later of the two comes after 6.67 minutes on average. The earlier one comes after 3.33 minutes. Only both together have the mean 5.'
      }
    },
    {
      claim: { de: '„Bei Wahrscheinlichkeit 0 kann das Ereignis nicht eintreten.“', zh: '“概率为 0 的事件不可能发生。”', en: '"With probability 0 the event cannot happen."' },
      fix: {
        de: 'Bei stetigen Zufallsgrößen hat jeder einzelne Wert die Wahrscheinlichkeit 0, und einer davon tritt immer ein.',
        zh: '对连续型随机变量，每个单独的值概率都是 0，但其中总有一个会出现。',
        en: 'For continuous random variables every single value has probability 0, and one of them always occurs.'
      }
    }
  ],
  life: {
    de: 'Fast alles, was man misst, ist stetig: Größen, Gewichte, Temperaturen, Laufzeiten. Für jede solche Größe braucht man eine Dichte. Versicherungen beschreiben damit die Höhe von Schäden, Telefonanbieter die Dauer von Gesprächen, Ingenieure die Lebensdauer von Bauteilen.\n\nBeim Bus gibt es noch eine Überraschung. Fahren die Busse nicht genau alle 10 Minuten, sondern unregelmäßig mit dem Durchschnitt 10, wartest du im Mittel länger als 5 Minuten. Denn du triffst eher in eine lange Lücke als in eine kurze. Dieses „Wartezeit-Paradoxon“ kennt jeder, der schon einmal lange an einer Haltestelle stand und dann zwei Busse auf einmal kommen sah.\n\nComputer erzeugen ihre Zufallszahlen meist gleichmäßig zwischen 0 und 1, also mit der flachen Dichte aus dem ersten Versuch. Daraus rechnen sie jede andere Verteilung aus. Nimmt man zum Beispiel die größere von zwei solchen Zahlen und multipliziert sie mit 10, erhält man genau das Dreieck der zwei Freunde.',
    zh: '几乎所有测量的量都是连续的：身高、体重、温度、使用时间。每一个这样的量都需要一个密度。保险公司用它描述损失的大小，电话公司描述通话时长，工程师描述零件的寿命。\n\n关于公交车还有一个惊喜。如果车不是正好每 10 分钟一班，而是不规则的，平均间隔为 10 分钟，那么你平均要等 5 分钟以上，因为你更容易撞上长的空当，而不是短的。这个“等车悖论”，凡是在车站等了很久、然后看到两辆车一起来的人都体会过。\n\n计算机产生的随机数通常均匀分布在 0 和 1 之间，也就是第一个试验中平坦的密度。由此可以算出任何别的分布。例如取两个这样的数中较大的一个，再乘以 10，得到的正是两位朋友的三角形。',
    en: 'Almost everything you measure is continuous: heights, weights, temperatures, running times. Each such quantity needs a density. Insurance companies use it to describe the size of claims, telephone companies the length of calls, engineers the lifetime of parts.\n\nWith the bus there is another surprise. If the buses do not run exactly every 10 minutes but irregularly with an average of 10, you wait longer than 5 minutes on average. For you are more likely to arrive in a long gap than in a short one. Everyone who has stood at a stop for a long time and then seen two buses come at once knows this "waiting time paradox".\n\nComputers usually generate their random numbers evenly between 0 and 1, that is with the flat density of the first experiment. From these they work out every other distribution. If, for example, you take the larger of two such numbers and multiply it by 10, you get exactly the triangle of the two friends.'
  },
  quiz: [
    {
      q: {
        de: 'Welche Funktion ist auf [0; 2] eine Dichte (und außerhalb 0)?',
        zh: '哪个函数在 [0; 2] 上是密度（在外面为 0）？',
        en: 'Which function is a density on [0; 2] (and 0 outside)?'
      },
      options: [{ de: 'f(x) = x', zh: 'f(x) = x', en: 'f(x) = x' }, { de: 'f(x) = x/2', zh: 'f(x) = x/2', en: 'f(x) = x/2' }, { de: 'f(x) = 1', zh: 'f(x) = 1', en: 'f(x) = 1' }],
      answer: 1,
      explain: {
        de: 'Das Dreieck hat die Fläche 2 · 1 / 2 = 1. Bei f(x) = x wäre sie 2, bei f(x) = 1 ebenfalls 2.',
        zh: '三角形面积是 2 · 1 / 2 = 1。f(x) = x 时面积是 2，f(x) = 1 时也是 2。',
        en: 'The triangle has the area 2 · 1 / 2 = 1. For f(x) = x it would be 2, and for f(x) = 1 also 2.'
      }
    },
    {
      q: {
        de: 'Zwei Freunde kommen wie im Labor in denselben 10 Minuten. Wie wahrscheinlich ist es, dass erst nach mehr als 8 Minuten beide da sind?',
        zh: '像实验里那样，两位朋友在同一段 10 分钟内到达。超过 8 分钟两人才到齐的概率是多少？',
        en: 'Two friends come within the same 10 minutes as in the lab. How likely is it that both are there only after more than 8 minutes?'
      },
      options: [{ de: '0,36', zh: '0.36', en: '0.36' }, { de: '0,2', zh: '0.2', en: '0.2' }, { de: '0,64', zh: '0.64', en: '0.64' }],
      answer: 0,
      explain: {
        de: 'P(X ≤ 8) = 0,8² = 0,64, also bleibt 1 − 0,64 = 0,36.',
        zh: 'P(X ≤ 8) = 0.8² = 0.64，所以剩下 1 − 0.64 = 0.36。',
        en: 'P(X ≤ 8) = 0.8² = 0.64, so 1 − 0.64 = 0.36 is left.'
      }
    },
    {
      q: {
        de: 'X ist auf [0; 10] gleichverteilt. Welcher Bereich hat die größte Wahrscheinlichkeit?',
        zh: 'X 在 [0; 10] 上均匀分布。哪个范围的概率最大？',
        en: 'X is uniformly distributed on [0; 10]. Which range has the greatest probability?'
      },
      options: [{ de: '4 bis 6', zh: '4 到 6', en: '4 to 6' }, { de: '0 bis 1', zh: '0 到 1', en: '0 to 1' }, { de: '6 bis 9', zh: '6 到 9', en: '6 to 9' }],
      answer: 2,
      explain: { de: 'Bei gleicher Höhe zählt nur die Breite: 3 ist am breitesten.', zh: '高度相同，只看宽度：3 最宽。', en: 'With equal height only the width counts: 3 is the widest.' }
    }
  ],
  ledger: [
    { v: 0.3, calc: () => 3 * 0.1, note: '' },
    { v: 0.25, calc: () => 25 / 100, note: '' },
    { v: 0.49, calc: () => 49 / 100, note: '' },
    { v: 0.81, calc: () => 81 / 100, note: '' },
    { v: 6.67, calc: () => 1000 / 150, note: '' },
    { v: 3.33, calc: () => 10 - 1000 / 150, note: 'min of two' },
    { v: 0.04, calc: () => 2 / 50, note: '' },
    { v: 0.16, calc: () => 8 / 50, note: '' },
    { v: 36, calc: () => 3 * 36 - 216 / 3, note: '' },
    { v: 108, calc: () => 3 * 36, note: '' },
    { v: 72, calc: () => 216 / 3, note: '' },
    { v: 9.33, calc: () => 12 - 8 / 3, note: '' },
    { v: 0.26, calc: () => (12 - 8 / 3) / 36, note: '' },
    { v: 0.48, calc: () => 1 - 2 * (12 - 8 / 3) / 36, note: '' },
    { v: 0.64, calc: () => 0.8 ** 2, note: '' },
    { v: 0.36, calc: () => 1 - 0.8 ** 2, note: '' },
    { v: 0.1, calc: () => 1 / 10, note: '' },
    { v: 0.01, calc: () => 0.1 * 0.1, note: '' },
    { v: 0.001, calc: () => 0.01 * 0.1, note: '' },
    { v: 0.5, calc: () => 5 / 10, note: '' },
    { v: 0.7, calc: () => 7 / 10, note: '' },
    { v: 0.9, calc: () => 9 / 10, note: '' },
    { v: 0.2, calc: () => 1 - 8 / 10, note: 'distractor' }
  ]
});
