/* F-C07 · Wissen: Zinseszins / 复利 / Compound interest */
Lab.deep({
  id: 'F-C07',
  lead: {
    de: 'Bleiben die Zinsen auf dem Konto, so bringen sie im nächsten Jahr selbst Zinsen. Das Guthaben wird dann Jahr für Jahr mit **demselben Faktor** multipliziert und wächst **exponentiell**: Der jährliche Zuwachs wird immer größer.',
    zh: '如果利息留在账户里，第二年利息本身也会生息。于是存款每年都乘以**同一个因子**，按**指数**方式增长：每年增加的金额越来越多。',
    en: 'If the interest stays in the account, it earns interest itself the next year. The balance is then multiplied by **the same factor** year after year and grows **exponentially**: the yearly increase gets bigger and bigger.'
  },
  seen: {
    de: `Im Labor liegen am Anfang 1000 € auf dem Konto. Jede Münzsäule steht für das Guthaben nach einer bestimmten Zahl von Jahren, die orange Säule gehört zum eingestellten Jahr. Die grüne Linie markiert 2000 €, also das Doppelte. Unter dem Bild steht das Guthaben und dazu, wie viele Zinsen das letzte Jahr gebracht hat.

Zuerst hast du 5 % und 10 Jahre gesehen: 1628,89 €, davon 77,57 € Zinsen im zehnten Jahr. Dann solltest du schätzen, wie viele Zinsen das 20. Jahr bringt. Es sind 126,35 €, obwohl das erste Jahr nur 50 € gebracht hat.

Danach hast du mit dem Regler **Jahre** die Verdopplung gesucht:

<table><tr><th>Jahre</th><th>Guthaben</th><th>Zinsen im letzten Jahr</th></tr><tr><td>1</td><td>1050,00 €</td><td>50,00 €</td></tr><tr><td>10</td><td>1628,89 €</td><td>77,57 €</td></tr><tr><td>14</td><td>1979,93 €</td><td>94,28 €</td></tr><tr><td>15</td><td>2078,93 €</td><td>99,00 €</td></tr></table>

Nach 14 Jahren fehlen noch gut 20 €, nach 15 Jahren ist die grüne Linie zum ersten Mal überschritten.

Dann waren 10 Jahre fest, und du hast den **Zinssatz** verändert. Mit 7 % kommst du auf 1967,15 €, das ist knapp zu wenig. Mit 8 % sind es 2158,92 €: Das Geld hat sich mehr als verdoppelt. Ein einziges Prozent mehr macht nach 10 Jahren fast 192 € aus.

In der Zusammenfassung siehst du 8 % über 30 Jahre: 10 062,66 €, also gut das Zehnfache des Startgeldes. Allein das letzte Jahr bringt 745,38 € Zinsen, fast das Fünfzehnfache der 50 € vom Anfang bei 5 %. Die Skala im Diagramm endet bei 10 000 €, die letzte Säule ist deshalb oben abgeschnitten; die Zahl unter dem Bild stimmt.`,
    zh: `在实验室里，账户一开始有 1000 €。每一摞硬币表示经过若干年后的存款，橙色的那一摞对应当前设定的年份。绿线标出 2000 €，也就是两倍。画面下方显示存款，以及最后一年带来了多少利息。

你先看到了利率 5 %、10 年的情况：1628.89 €，其中第十年的利息是 77.57 €。接着要你估计第 20 年的利息。答案是 126.35 €，而第一年只有 50 €。

然后你用**年数**滑块寻找翻倍的时刻：

<table><tr><th>年数</th><th>存款</th><th>最后一年的利息</th></tr><tr><td>1</td><td>1050.00 €</td><td>50.00 €</td></tr><tr><td>10</td><td>1628.89 €</td><td>77.57 €</td></tr><tr><td>14</td><td>1979.93 €</td><td>94.28 €</td></tr><tr><td>15</td><td>2078.93 €</td><td>99.00 €</td></tr></table>

14 年后还差 20 多欧元，15 年后存款第一次超过绿线。

之后年数固定为 10 年，你改变**利率**。7 % 时得到 1967.15 €，差一点不够。8 % 时是 2158.92 €：钱翻了一倍还多。仅仅多 1 %，10 年后就相差将近 192 €。

在小结里你看到利率 8 %、30 年的情况：10 062.66 €，是本金的十倍多。仅最后一年就带来 745.38 € 利息，差不多是开始时 5 % 那 50 € 的十五倍。图表的刻度到 10 000 € 为止，所以最后一根柱子顶部被截掉了；画面下方的数字是准确的。`,
    en: `In the lab the account starts with €1000. Each stack of coins stands for the balance after a certain number of years, and the orange stack belongs to the year you have set. The green line marks €2000, that is, double. Below the picture you see the balance and how much interest the last year brought.

First you saw 5 % and 10 years: €1628.89, with €77.57 of interest in the tenth year. Then you had to guess how much interest the 20th year brings. It is €126.35, although the first year brought only €50.

After that you used the **Years** slider to look for the doubling:

<table><tr><th>Years</th><th>Balance</th><th>Interest in the last year</th></tr><tr><td>1</td><td>€1050.00</td><td>€50.00</td></tr><tr><td>10</td><td>€1628.89</td><td>€77.57</td></tr><tr><td>14</td><td>€1979.93</td><td>€94.28</td></tr><tr><td>15</td><td>€2078.93</td><td>€99.00</td></tr></table>

After 14 years a little more than €20 is still missing; after 15 years the green line is crossed for the first time.

Next, 10 years were fixed and you changed the **Interest rate**. With 7 % you reach €1967.15, just too little. With 8 % it is €2158.92: the money has more than doubled. A single per cent more makes a difference of almost €192 after 10 years.

In the summary you see 8 % over 30 years: €10,062.66, a good ten times the starting money. The last year alone brings €745.38 of interest, almost fifteen times the €50 you got at the start with 5 %. The scale of the chart ends at €10,000, so the last bar is cut off at the top; the number below the picture is correct.`
  },
  why: {
    de: `**Warum wird multipliziert?** Nach einem Jahr hast du das alte Guthaben K und dazu p Prozent davon:

K + p/100 · K = K · (1 + p/100).

Klammert man K aus, bleibt der **Wachstumsfaktor** q = 1 + p/100 stehen. Bei 5 % ist q = 1,05. Diese Überlegung gilt für jedes Guthaben, also auch im nächsten Jahr, nur ist das „alte“ Guthaben dann schon größer. Nach n Jahren wurde n-mal mit q multipliziert, und das schreibt man kurz als Potenz qⁿ.

**Warum wird der Zuwachs immer größer?** Die Zinsen eines Jahres sind immer p Prozent vom Guthaben zu Jahresbeginn. Das Guthaben wächst, der Prozentsatz bleibt, also wachsen auch die Zinsen. Man sieht sogar, wie schnell: Weil jedes Guthaben 1,05-mal so groß ist wie das vorige, ist auch jeder Jahreszins 1,05-mal so groß wie der vorige. Aus 50 € im ersten Jahr werden nach 19 solchen Schritten 50 € · 1,05¹⁹ ≈ 126,35 € im 20. Jahr.

**Der Vergleich ohne Zinseszins:** Würden die Zinsen jedes Jahr ausgezahlt, käme immer derselbe Betrag hinzu, bei 5 % jedes Jahr 50 €. Das ist **lineares Wachstum**. Zusammengerechnet hätte man nach 20 Jahren 2000 €, mit Zinseszins sind es 2653,30 €. Nach 30 Jahren stehen 2500 € gegen 4321,94 €. Der Abstand wird immer größer. Beim linearen Wachstum ist die **Differenz** zweier aufeinanderfolgender Jahre immer gleich, beim exponentiellen Wachstum ist es der **Quotient**. Genau daran kannst du in einer Wertetabelle erkennen, welche Art vorliegt: Du ziehst benachbarte Werte voneinander ab oder teilst sie durcheinander.

Schon nach zwei Jahren erkennt man den Unterschied: (1 + r)² = 1 + 2r + r² mit r = p/100. Mit dem Startgeld multipliziert steht die 1 für das Startgeld selbst, 2r für zweimal die Zinsen darauf und r² für die **Zinsen auf die Zinsen**. Bei 1000 € und 5 % ist das ein Betrag von 2,50 €.

Ein Bild dafür ist ein Schneeball, der den Hang hinunterrollt: Je größer er ist, desto mehr Schnee bleibt bei jeder Umdrehung hängen. Das Bild zeigt die Idee „viel bekommt viel dazu“, ein echter Schneeball wächst aber nicht genau mit einem festen Faktor.`,
    zh: `**为什么是乘法？** 一年后你拥有原来的存款 K，再加上它的 p %：

K + p/100 · K = K · (1 + p/100)。

把 K 提出来，剩下的就是**增长因子** q = 1 + p/100。利率 5 % 时 q = 1.05。这个推理对任何存款都成立，所以下一年也成立，只是那时“原来的”存款已经更多了。n 年后一共乘了 n 次 q，简写成幂 qⁿ。

**为什么增加额越来越大？** 一年的利息总是年初存款的 p %。存款在增长，百分率不变，所以利息也在增长。甚至可以看出增长得多快：因为每年的存款都是上一年的 1.05 倍，每年的利息也就是上一年利息的 1.05 倍。第一年的 50 €，经过 19 次这样的步骤，到第 20 年变成 50 € · 1.05¹⁹ ≈ 126.35 €。

**与不计复利比较：** 如果利息每年都取出来，每年增加的总是同样的金额，利率 5 % 时每年 50 €。这叫**线性增长**。加在一起，20 年后共有 2000 €，而计复利是 2653.30 €。30 年后是 2500 € 对 4321.94 €。差距越来越大。线性增长中，相邻两年的**差**总是相同；指数增长中，相同的是**商**。在数值表里正是这样判断属于哪一种：把相邻的数相减，或者相除。

两年后就能看出区别：设 r = p/100，则 (1 + r)² = 1 + 2r + r²。乘以本金后，1 这一项就是本金本身，2r 是本金的两次利息，r² 就是**利息的利息**。本金 1000 €、利率 5 % 时，这一项是 2.50 €。

可以把它想象成从山坡上滚下的雪球：雪球越大，每滚一圈粘上的雪越多。这个比喻说明的是“越多就增加得越多”，但真正的雪球并不是严格按固定因子增长的。`,
    en: `**Why do we multiply?** After one year you have the old balance K plus p per cent of it:

K + p/100 · K = K · (1 + p/100).

Factor out K, and what remains is the **growth factor** q = 1 + p/100. At 5 %, q = 1.05. This argument holds for any balance, so also in the next year, only the "old" balance is already bigger then. After n years you have multiplied by q n times, written briefly as the power qⁿ.

**Why does the increase keep growing?** The interest for one year is always p per cent of the balance at the start of that year. The balance grows and the rate stays, so the interest grows too. You can even see how fast: because each balance is 1.05 times the one before, each year's interest is also 1.05 times the one before. The €50 of the first year become, after 19 such steps, €50 · 1.05¹⁹ ≈ €126.35 in the 20th year.

**Comparison without compound interest:** if the interest were paid out every year, the same amount would be added each time, at 5 % always €50. That is **linear growth**. Added up, you would have €2000 after 20 years; with compound interest it is €2653.30. After 30 years it is €2500 against €4321.94. The gap keeps widening. In linear growth the **difference** between two consecutive years is always the same; in exponential growth it is the **quotient**. That is exactly how you can tell which kind a table of values shows: subtract neighbouring values, or divide them.

You can see the difference after just two years: with r = p/100 we get (1 + r)² = 1 + 2r + r². Multiplied by the starting money, the 1 stands for that money itself, 2r for two lots of interest on it and r² for the **interest on the interest**. With €1000 and 5 % that part is €2.50.

A picture for this is a snowball rolling down a slope: the bigger it is, the more snow sticks to it at each turn. The picture shows the idea "the more you have, the more is added", but a real snowball does not grow by exactly a fixed factor.`
  },
  formula: {
    intro: {
      de: 'Jedes Jahr derselbe Faktor: Das ergibt eine Potenz. Die Jahreszahl steht im Exponenten, deshalb heißt K(n) eine [[exponentialfunktion|Exponentialfunktion]] in n (hier für ganze Jahre).',
      zh: '每年乘同一个因子，结果就是一个幂。年数位于指数上，所以 K(n) 是关于 n 的[[exponentialfunktion]]（这里 n 取整数年）。',
      en: 'The same factor every year gives a power. The number of years is in the exponent, so K(n) is an [[exponentialfunktion|exponential function]] of n (here for whole years).'
    },
    eq: 'K(n) = K₀ · (1 + p/100)ⁿ',
    read: {
      de: 'K von n gleich K null mal, Klammer auf, eins plus p Hundertstel, Klammer zu, hoch n.',
      zh: 'K(n) 等于 K₀ 乘以（一加百分之 p）的 n 次方。',
      en: 'K of n equals K zero times, open bracket, one plus p over one hundred, close bracket, to the power n.'
    },
    symbols: [
      ['K(n)', { de: 'Guthaben nach n Jahren in €', zh: 'n 年后的存款，单位 €', en: 'balance after n years in €' }],
      ['K₀', { de: 'Startkapital in €, im Labor 1000 €', zh: '本金，单位 €，实验室里是 1000 €', en: 'starting capital in €, €1000 in the lab' }],
      ['p', { de: 'Zinssatz in Prozent pro Jahr, bleibt gleich', zh: '年利率（百分数），保持不变', en: 'interest rate in per cent per year, stays the same' }],
      ['n', { de: 'Anzahl der Jahre', zh: '年数', en: 'number of years' }]
    ],
    example: {
      de: `Zinssatz 5 %, also q = 1,05, und 15 Jahre:

K(15) = 1000 € · 1,05¹⁵ ≈ **2078,93 €**.

Die **Faustregel** für die Verdopplung lautet n ≈ 72 : p. Bei 5 % liefert sie 14,4 Jahre. Im Labor, das nur ganze Jahre kennt, ist das Doppelte nach 15 Jahren erstmals erreicht. Bei 10 Jahren Laufzeit sagt die Regel p ≈ 72 : 10 = 7,2 %; mit ganzen Prozent braucht man deshalb 8 %.`,
      zh: `利率 5 %，即 q = 1.05，年数 15：

K(15) = 1000 € · 1.05¹⁵ ≈ **2078.93 €**。

翻倍的**经验法则**是 n ≈ 72 ÷ p。利率 5 % 时得到 14.4 年。实验室只计整数年，所以到第 15 年才第一次达到两倍。若期限是 10 年，法则给出 p ≈ 72 ÷ 10 = 7.2 %；只能取整数百分比，所以需要 8 %。`,
      en: `Interest rate 5 %, so q = 1.05, and 15 years:

K(15) = €1000 · 1.05¹⁵ ≈ **€2078.93**.

The **rule of thumb** for doubling is n ≈ 72 ÷ p. At 5 % it gives 14.4 years. In the lab, which only has whole years, double is first reached after 15 years. For a term of 10 years the rule says p ≈ 72 ÷ 10 = 7.2 %; with whole per cents you therefore need 8 %.`
    },
    deeper: {
      de: 'Woher kommt die 72? Verdoppelt heißt qⁿ = 2. Mit dem Logarithmus folgt n = lg 2 : lg q. Für kleine Zinssätze ist das ungefähr 69 : p. Man nimmt trotzdem 72, weil sich 72 durch viele Zahlen teilen lässt und bei Zinssätzen um 8 % besonders gut passt. Es ist eine Näherung: Bei 8 % ist der genaue Wert 9,01 Jahre (Regel: 9), bei 5 % ist er 14,21 Jahre (Regel: 14,4).',
      zh: '72 是怎么来的？翻倍就是 qⁿ = 2。用对数可得 n = lg 2 ÷ lg q。利率较小时它大约等于 69 ÷ p。人们仍然用 72，因为 72 能被很多数整除，而且在利率 8 % 左右特别准。它只是近似：8 % 时精确值是 9.01 年（法则：9），5 % 时是 14.21 年（法则：14.4）。',
      en: 'Where does the 72 come from? Doubled means qⁿ = 2. With logarithms, n = lg 2 ÷ lg q. For small interest rates this is roughly 69 ÷ p. People still use 72 because 72 is divisible by many numbers and fits especially well for rates around 8 %. It is an approximation: at 8 % the exact value is 9.01 years (rule: 9), at 5 % it is 14.21 years (rule: 14.4).'
    }
  },
  mistakes: [
    {
      claim: { de: '„5 % über 10 Jahre sind zusammen 50 %.“', zh: '“每年 5 %，10 年一共就是 50 %。”', en: '"5 % over 10 years makes 50 % in total."' },
      fix: {
        de: 'Prozentsätze darf man hier nicht addieren, denn jedes Jahr bezieht sich auf ein anderes, größeres Guthaben. Aus 1000 € werden 1628,89 €, das sind rund 62,9 % mehr.',
        zh: '这里不能把百分率相加，因为每年的百分率都是相对于一个不同的、更大的存款。1000 € 变成 1628.89 €，增加了约 62.9 %。',
        en: 'You must not add the percentages here, because each year refers to a different, bigger balance. €1000 becomes €1628.89, about 62.9 % more.'
      }
    },
    {
      claim: { de: '„Bei 5 % ist der Wachstumsfaktor 0,05.“', zh: '“利率 5 % 时增长因子是 0.05。”', en: '"At 5 % the growth factor is 0.05."' },
      fix: {
        de: '0,05 liefert nur die Zinsen. Das alte Guthaben bleibt aber erhalten, deshalb ist q = 1 + 0,05 = 1,05. Mit dem Faktor 0,05 würden aus 1000 € nach einem Jahr nur 50 €.',
        zh: '0.05 算出的只是利息。但原来的存款还在，所以 q = 1 + 0.05 = 1.05。如果因子是 0.05，1000 € 一年后就只剩 50 € 了。',
        en: '0.05 gives only the interest. But the old balance is still there, so q = 1 + 0.05 = 1.05. With the factor 0.05, €1000 would become just €50 after one year.'
      }
    },
    {
      claim: { de: '„Doppelte Laufzeit bringt doppelt so viele Zinsen.“', zh: '“时间加倍，利息也加倍。”', en: '"Twice the time brings twice the interest."' },
      fix: {
        de: 'Bei 5 % sind es nach 10 Jahren 628,89 € Zinsen insgesamt, nach 20 Jahren aber 1653,30 €. Das ist mehr als das Doppelte, weil die zweiten 10 Jahre mit einem größeren Guthaben beginnen.',
        zh: '利率 5 % 时，10 年后利息总共 628.89 €，20 年后却是 1653.30 €。这超过了两倍，因为第二个 10 年是从更多的存款开始的。',
        en: 'At 5 % the total interest is €628.89 after 10 years, but €1653.30 after 20 years. That is more than double, because the second 10 years start with a bigger balance.'
      }
    }
  ],
  life: {
    de: `**Preise:** Steigen Preise jedes Jahr um denselben Prozentsatz, so wirkt auch hier der Zinseszins. Bei 2 % pro Jahr hätten sie sich nach etwa 36 Jahren verdoppelt, sagt die Faustregel.

**Schulden:** Werden Zinsen auf Schulden nicht bezahlt, sondern zur Schuld addiert, wächst auch die Schuld exponentiell.

**Natur:** Bakterien, die sich in festen Zeitabständen teilen, verdoppeln unter idealen Bedingungen in jedem Abstand ihre Anzahl. Irgendwann werden Nahrung und Platz knapp, dann gilt das Modell nicht mehr.

**Ausblick:** Für jeden Zinssatz p erhältst du eine eigene Wachstumskurve. Auch Parabeln kann man mit Zahlen in der Gleichung verändern. Das probierst du in der nächsten Lektion **Parabeln verschieben und strecken: der Draht und die Ringe** aus.`,
    zh: `**物价：** 如果物价每年按同一个百分率上涨，这里同样有复利效应。根据经验法则，每年上涨 2 % 时，大约 36 年后物价翻倍。

**债务：** 如果债务的利息没有偿还，而是加到欠款里，债务也会按指数增长。

**自然界：** 按固定时间间隔分裂的细菌，在理想条件下每过一个间隔数量就乘以 2。到了一定时候食物和空间不够了，这个模型就不再适用。

**展望：** 每一个利率 p 都对应一条自己的增长曲线。抛物线也可以通过改变方程中的数来改变。在下一课**平移和伸缩抛物线：铁丝与圆环**中，你就来试一试。`,
    en: `**Prices:** if prices rise by the same percentage every year, compounding is at work here too. At 2 % a year they would have doubled after about 36 years, says the rule of thumb.

**Debts:** if interest on a debt is not paid but added to the debt, the debt grows exponentially as well.

**Nature:** bacteria that divide at fixed time intervals multiply, under ideal conditions, by a factor of 2 per interval. Sooner or later food and space run short, and then the model no longer holds.

**Looking ahead:** each interest rate p gives its own growth curve. Parabolas, too, can be changed by the numbers in their equation. You try this out in the next lesson, **Shifting and stretching parabolas: the wire and the rings**.`
  },
  quiz: [
    {
      q: { de: '2000 € werden 2 Jahre lang mit 3 % verzinst, die Zinsen bleiben auf dem Konto. Wie viel Geld ist danach da?', zh: '2000 € 以 3 % 的年利率存 2 年，利息留在账户里。之后有多少钱？', en: '€2000 earns 3 % for 2 years, and the interest stays in the account. How much money is there afterwards?' },
      options: [
        { de: '2121,80 €', zh: '2121.80 €', en: '€2121.80' },
        { de: '2120,00 €', zh: '2120.00 €', en: '€2120.00' },
        { de: '2060,00 €', zh: '2060.00 €', en: '€2060.00' },
        { de: '2600,00 €', zh: '2600.00 €', en: '€2600.00' }
      ],
      answer: 0,
      explain: { de: '2000 € · 1,03² = 2121,80 €. Bei 2120 € fehlen die Zinsen auf die Zinsen des ersten Jahres.', zh: '2000 € · 1.03² = 2121.80 €。2120 € 漏掉了第一年利息所生的利息。', en: '€2000 · 1.03² = €2121.80. €2120 leaves out the interest on the first year’s interest.' }
    },
    {
      q: { de: 'Der Zinssatz bleibt 5 %, die Zinsen bleiben auf dem Konto, sonst wird nichts eingezahlt oder abgehoben. Wie verändern sich die Jahreszinsen von einem Jahr zum nächsten?', zh: '利率一直是 5 %，利息留在账户里，另外不存钱也不取钱。每年的利息从一年到下一年怎样变化？', en: 'The rate stays at 5 %, the interest stays in the account, and nothing else is paid in or taken out. How does the yearly interest change from one year to the next?' },
      options: [
        { de: 'Sie werden mit 1,05 multipliziert.', zh: '乘以 1.05。', en: 'It is multiplied by 1.05.' },
        { de: 'Sie steigen jedes Jahr um genau 2,50 €.', zh: '每年正好增加 2.50 €。', en: 'It rises by exactly €2.50 every year.' },
        { de: 'Sie bleiben gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Das Guthaben wird mit 1,05 multipliziert, also auch 5 % davon. Die 2,50 € stimmen nur beim Schritt vom ersten zum zweiten Jahr.', zh: '存款乘以 1.05，它的 5 % 也就乘以 1.05。增加 2.50 € 只在从第一年到第二年时成立。', en: 'The balance is multiplied by 1.05, so 5 % of it is too. The €2.50 is only right for the step from the first year to the second.' }
    },
    {
      q: { de: 'Um wie viel Prozent wächst ein Guthaben in 2 Jahren bei 4 % Zinseszins insgesamt?', zh: '利率 4 %、计复利，2 年后存款一共增长百分之多少？', en: 'By what percentage does a balance grow in total in 2 years at 4 % compound interest?' },
      options: [
        { de: 'um 8,16 %', zh: '8.16 %', en: 'by 8.16 %' },
        { de: 'um 8 %', zh: '8 %', en: 'by 8 %' },
        { de: 'um 16 %', zh: '16 %', en: 'by 16 %' }
      ],
      answer: 0,
      explain: { de: '1,04² = 1,0816, also 8,16 % mehr als am Anfang.', zh: '1.04² = 1.0816，即比开始时多 8.16 %。', en: '1.04² = 1.0816, that is, 8.16 % more than at the start.' }
    }
  ],
  ledger: [
    { v: 1628.89, calc: () => 1000 * 1.05 ** 10, note: 'K(10) at 5 %' },
    { v: 77.57, calc: () => 1000 * (1.05 ** 10 - 1.05 ** 9), note: 'interest year 10' },
    { v: 126.35, calc: () => 1000 * (1.05 ** 20 - 1.05 ** 19), note: 'interest year 20 = 50 · 1.05^19' },
    { v: 1050, calc: () => 1000 * 1.05, note: 'K(1)' },
    { v: 50, calc: () => 1000 * 0.05, note: 'interest year 1' },
    { v: 1979.93, calc: () => 1000 * 1.05 ** 14, note: 'K(14)' },
    { v: 94.28, calc: () => 1000 * (1.05 ** 14 - 1.05 ** 13), note: 'interest year 14' },
    { v: 2078.93, calc: () => 1000 * 1.05 ** 15, note: 'K(15)' },
    { v: 99, calc: () => 1000 * (1.05 ** 15 - 1.05 ** 14), note: 'interest year 15' },
    { v: 20, calc: () => Math.floor(2000 - 1000 * 1.05 ** 14), note: 'gap after 14 years (gut 20 €)' },
    { v: 1967.15, calc: () => 1000 * 1.07 ** 10, note: '7 %, 10 years' },
    { v: 2158.92, calc: () => 1000 * 1.08 ** 10, note: '8 %, 10 years' },
    { v: 192, calc: () => Math.round(1000 * (1.08 ** 10 - 1.07 ** 10)), note: 'difference 8 % vs 7 %' },
    { v: 19, calc: () => 20 - 1, note: 'steps from year 1 to year 20' },
    { v: 2000, calc: () => 1000 + 20 * 50, note: 'simple interest 20 years' },
    { v: 2653.30, calc: () => 1000 * 1.05 ** 20, note: 'K(20)' },
    { v: 2500, calc: () => 1000 + 30 * 50, note: 'simple interest 30 years' },
    { v: 4321.94, calc: () => 1000 * 1.05 ** 30, note: 'K(30)' },
    { v: 2.5, calc: () => 1000 * 0.05 ** 2, note: 'interest on interest' },
    { v: 14.4, calc: () => 72 / 5, note: 'rule of 72' },
    { v: 7.2, calc: () => 72 / 10, note: 'rule of 72' },
    { v: 9.01, calc: () => Math.log(2) / Math.log(1.08), note: 'exact doubling 8 %' },
    { v: 9, calc: () => 72 / 8, note: 'rule 8 %' },
    { v: 14.21, calc: () => Math.log(2) / Math.log(1.05), note: 'exact doubling 5 %' },
    { v: 69, calc: () => Math.round(100 * Math.log(2)), note: '100 ln 2' },
    { v: 62.9, calc: () => (1.05 ** 10 - 1) * 100, note: 'total percent after 10 years' },
    { v: 628.89, calc: () => 1000 * 1.05 ** 10 - 1000, note: 'total interest 10 years' },
    { v: 1653.30, calc: () => 1000 * 1.05 ** 20 - 1000, note: 'total interest 20 years' },
    { v: 36, calc: () => 72 / 2, note: 'rule at 2 %' },
    { v: 2121.80, calc: () => 2000 * 1.03 ** 2, note: 'quiz 1' },
    { v: 2120, calc: () => 2000 + 2 * 60, note: 'quiz 1 wrong' },
    { v: 2060, calc: () => 2000 * 1.03, note: 'quiz 1 wrong' },
    { v: 2600, calc: () => 2000 * 1.3, note: 'quiz 1 wrong' },
    { v: 8.16, calc: () => (1.04 ** 2 - 1) * 100, note: 'quiz 3' },
    { v: 1.0816, calc: () => 1.04 ** 2, note: 'quiz 3' },
    { v: 10062.66, calc: () => 1000 * 1.08 ** 30, note: 'summary K(30) at 8 %' },
    { v: 745.38, calc: () => 1000 * (1.08 ** 30 - 1.08 ** 29), note: 'summary interest year 30' },
    { v: 10000, calc: () => 10000, note: 'chart scale cap in sim' }
  ]
});
