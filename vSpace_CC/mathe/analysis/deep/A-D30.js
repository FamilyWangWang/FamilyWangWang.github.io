/* A-D30 · Wissen: Die e-Funktion und ihre Rampe */
Lab.deep({
  id: 'A-D30',
  lead: {
    de: 'Bei einer [[exponentialfunktion]] wächst die Steigung im gleichen Maß wie die Höhe. Für eine einzige Basis sind beide sogar gleich: die [[eulersche_zahl]] e = 2,71828…',
    zh: '[[exponentialfunktion]]的斜率与高度按同样的比例增长。只有对一个底数，两者完全相等：[[eulersche_zahl]] e = 2.71828…',
    en: 'With an [[exponentialfunktion]] the slope grows in the same proportion as the height. For one single base the two are even equal: [[eulersche_zahl]] e = 2.71828…'
  },
  seen: {
    de: 'An den Graphen von f(x) = bˣ war eine Rampe gelehnt, die [[tangente]]. Mit dem Regler **Stelle x** hast du sie bei b = 2 verschoben:\n\n<table><tr><th>x</th><th>Höhe</th><th>Steigung</th><th>Steigung : Höhe</th></tr><tr><td>0</td><td>1</td><td>0,693</td><td>0,693</td></tr><tr><td>1</td><td>2</td><td>1,386</td><td>0,693</td></tr><tr><td>2</td><td>4</td><td>2,773</td><td>0,693</td></tr></table>\n\nHöhe und Steigung verdoppeln sich gemeinsam, ihr Verhältnis bleibt gleich. Darum war die Rampe am Boden immer 1,44 lang, egal wo sie stand.\n\nDanach hast du mit **Basis b** eine Funktion gesucht, bei der das Verhältnis 1 ist:\n\n<table><tr><th>b</th><th>Steigung : Höhe</th><th>Rampe am Boden</th></tr><tr><td>2</td><td>0,693</td><td>1,44</td></tr><tr><td>2,5</td><td>0,916</td><td>1,09</td></tr><tr><td>2,72</td><td>1,001</td><td>1,00</td></tr><tr><td>3</td><td>1,099</td><td>0,91</td></tr></table>\n\nZwischen 2,71 und 2,72 liegt die gesuchte Zahl e.',
    zh: 'f(x) = bˣ 的图像旁靠着一条坡道，就是[[tangente]]。在 b = 2 时，你用**位置 x** 滑块移动了它：\n\n<table><tr><th>x</th><th>高度</th><th>斜率</th><th>斜率 : 高度</th></tr><tr><td>0</td><td>1</td><td>0.693</td><td>0.693</td></tr><tr><td>1</td><td>2</td><td>1.386</td><td>0.693</td></tr><tr><td>2</td><td>4</td><td>2.773</td><td>0.693</td></tr></table>\n\n高度和斜率一起加倍，比值不变。所以不管坡道在哪里，它在地面上的长度总是 1.44。\n\n然后你用**底数 b** 寻找比值等于 1 的函数：\n\n<table><tr><th>b</th><th>斜率 : 高度</th><th>坡道的地面长度</th></tr><tr><td>2</td><td>0.693</td><td>1.44</td></tr><tr><td>2.5</td><td>0.916</td><td>1.09</td></tr><tr><td>2.72</td><td>1.001</td><td>1.00</td></tr><tr><td>3</td><td>1.099</td><td>0.91</td></tr></table>\n\n要找的数 e 就在 2.71 和 2.72 之间。',
    en: 'A ramp was leaning against the graph of f(x) = bˣ, the [[tangente]]. At b = 2 you moved it with the slider **Position x**:\n\n<table><tr><th>x</th><th>height</th><th>slope</th><th>slope : height</th></tr><tr><td>0</td><td>1</td><td>0.693</td><td>0.693</td></tr><tr><td>1</td><td>2</td><td>1.386</td><td>0.693</td></tr><tr><td>2</td><td>4</td><td>2.773</td><td>0.693</td></tr></table>\n\nHeight and slope double together, their ratio stays the same. That is why the ramp was always 1.44 long on the ground, wherever it stood.\n\nThen you used **Base b** to look for a function with the ratio 1:\n\n<table><tr><th>b</th><th>slope : height</th><th>ramp on the ground</th></tr><tr><td>2</td><td>0.693</td><td>1.44</td></tr><tr><td>2.5</td><td>0.916</td><td>1.09</td></tr><tr><td>2.72</td><td>1.001</td><td>1.00</td></tr><tr><td>3</td><td>1.099</td><td>0.91</td></tr></table>\n\nThe number e you are looking for lies between 2.71 and 2.72.'
  },
  why: {
    de: '**Warum ist die Steigung proportional zur Höhe?** Geh ein kleines Stück h nach rechts. Aus bˣ wird b^(x+h) = bˣ · bʰ. Der Zuwachs ist also bˣ · (bʰ − 1), und geteilt durch h ist das\n\nbˣ · (bʰ − 1)/h.\n\nDer erste Faktor ist die Höhe. Der zweite hängt nur von h und b ab, nicht von x. Für h → 0 geht er gegen eine feste Zahl, und die ist an jeder Stelle dieselbe. Für b = 2 und h = 0,01 kommt 0,696 heraus, im [[grenzwert|Grenzwert]] 0,693.\n\n**Warum gibt es genau eine Basis mit der Zahl 1?** Je größer b, desto steiler startet der Graph bei x = 0. Bei b = 2 ist diese Startsteigung kleiner als 1, bei b = 3 größer. Dazwischen wächst sie ohne Sprung, also trifft sie die 1 genau einmal. Diese Basis nannte Leonhard Euler e.\n\n**Was sagt die Rampe?** Die Rampe hat die Steigung Höhe geteilt durch Grundlänge. Bei eˣ ist die Steigung gleich der Höhe, also muss die Grundlänge 1 sein. So kannst du Tangenten an eˣ mit dem Lineal zeichnen: vom Berührpunkt senkrecht hinunter, 1 nach links, verbinden.\n\n**Warum mag man e so sehr?** Jede andere Basis schleppt beim Ableiten einen krummen Faktor mit. Mit e schreibt man 2ˣ als e^(0,693 · x), und der Faktor steht gleich sichtbar im Exponenten. So liest man die Wachstumsrate direkt ab. Bei e^(0,05 · t) beträgt sie 0,05, also 5 % der vorhandenen Menge pro Zeiteinheit.\n\n**Ein Vergleich:** Ein Gerücht verbreitet sich, weil jeder, der es kennt, es weitererzählt. Je mehr Leute es kennen, desto mehr Neue kommen pro Stunde dazu. Der Bestand selbst bestimmt das Tempo, solange noch genug Unwissende da sind.\n\n**Nicht verwechseln:** Bei x³ steht die Variable unten, bei 3ˣ oben. Für x³ gilt die Potenzregel, für 3ˣ nicht. Auf lange Sicht wächst 3ˣ viel schneller: Bei x = 10 stehen 1000 und 59 049 gegenüber.\n\n**Was heißt das für die Zeit?** Weil die Steigung mitwächst, dauert jede Verdopplung gleich lang. Bei e^(k · t) ist diese Verdopplungszeit ln 2 / k, also 0,693 / k. Bei einer Wachstumsrate von 0,1 pro Jahr sind das knapp 7 Jahre. Daher kommt die alte Faustregel der Kaufleute: 70 geteilt durch die Prozentzahl gibt ungefähr die Jahre bis zur Verdopplung. Bei 2 % Zinsen sind es etwa 35 Jahre.\n\n**Und nach links?** Für negative x wird eˣ immer kleiner, die Steigung aber auch. Der Graph schmiegt sich an die Achse, ohne sie zu erreichen. Die Rampe bleibt dabei am Boden 1 lang, sie wird nur immer flacher. Bei x = −2 ist sie nur noch etwa 0,14 hoch, also kaum zu sehen.',
    zh: '**为什么斜率与高度成正比？** 向右走一小段 h。bˣ 变成 b^(x+h) = bˣ · bʰ。增加量是 bˣ · (bʰ − 1)，除以 h 得\n\nbˣ · (bʰ − 1)/h。\n\n第一个因子就是高度。第二个只与 h 和 b 有关，与 x 无关。当 h → 0 时，它趋于一个固定的数，在每个位置都相同。b = 2、h = 0.01 时得到 0.696，取[[grenzwert]]得 0.693。\n\n**为什么恰好有一个底数对应 1？** b 越大，图像在 x = 0 处出发时越陡。b = 2 时这个起始斜率小于 1，b = 3 时大于 1。在两者之间它连续地增大，没有跳跃，所以恰好有一次等于 1。欧拉把这个底数叫作 e。\n\n**坡道说明什么？** 坡道的斜率等于高度除以底边长。对 eˣ，斜率等于高度，所以底边长必须是 1。于是用直尺就能画出 eˣ 的切线：从切点垂直向下，再向左 1 个单位，连起来。\n\n**为什么大家这么喜欢 e？** 用别的底数，求导时总要拖着一个不好看的因子。用 e 可以把 2ˣ 写成 e^(0.693 · x)，因子直接出现在指数上，增长率一眼就能读出。e^(0.05 · t) 的增长率是 0.05，也就是每单位时间增长现有量的 5 %。\n\n**打个比方：** 一条传闻会扩散，因为每个知道的人都会告诉别人。知道的人越多，每小时新知道的人就越多。只要还有足够多的人不知道，速度就由现有的数量决定。\n\n**不要混淆：** x³ 的变量在下面，3ˣ 的变量在上面。x³ 可以用幂函数求导法则，3ˣ 不行。从长远看 3ˣ 增长快得多：x = 10 时，一个是 1000，另一个是 59 049。\n\n**这对时间意味着什么？** 因为斜率跟着增长，每次翻倍所用的时间都一样长。对 e^(k · t)，翻倍时间是 ln 2 / k，也就是 0.693 / k。如果每年的增长率是 0.1，大约不到 7 年。商人的老经验就来自这里：70 除以百分数，大约就是翻倍所需的年数。利率 2 % 时约为 35 年。\n\n**向左呢？** x 为负时，eˣ 越来越小，斜率也越来越小。图像贴近横轴，但永远碰不到。坡道在地面上的长度仍是 1，只是越来越平。x = −2 时它只有约 0.14 高，几乎看不出来。',
    en: '**Why is the slope proportional to the height?** Go a small distance h to the right. bˣ becomes b^(x+h) = bˣ · bʰ. So the growth is bˣ · (bʰ − 1), and divided by h this is\n\nbˣ · (bʰ − 1)/h.\n\nThe first factor is the height. The second depends only on h and b, not on x. As h → 0 it tends to a fixed number, and that number is the same at every place. For b = 2 and h = 0.01 you get 0.696, in the [[grenzwert|limit]] 0.693.\n\n**Why is there exactly one base with the number 1?** The larger b, the more steeply the graph starts at x = 0. For b = 2 this starting slope is less than 1, for b = 3 it is greater. In between it grows without a jump, so it hits 1 exactly once. Leonhard Euler called this base e.\n\n**What does the ramp say?** The ramp has the slope height divided by base length. For eˣ the slope equals the height, so the base length must be 1. This lets you draw tangents to eˣ with a ruler: straight down from the point of contact, 1 to the left, connect.\n\n**Why do people like e so much?** Every other base drags an awkward factor along when you differentiate. With e you write 2ˣ as e^(0.693 · x), and the factor is visible in the exponent straight away. So you can read off the growth rate directly. For e^(0.05 · t) it is 0.05, that is 5 % of the amount present per unit of time.\n\n**A comparison:** a rumour spreads because everyone who knows it passes it on. The more people know it, the more new ones are added per hour. The number itself sets the pace, as long as enough people have not heard it yet.\n\n**Do not mix them up:** in x³ the variable is below, in 3ˣ it is above. The power rule holds for x³, not for 3ˣ. In the long run 3ˣ grows much faster: at x = 10 it is 1000 against 59,049.\n\n**What does this mean for time?** Because the slope grows along, every doubling takes equally long. For e^(k · t) this doubling time is ln 2 / k, that is 0.693 / k. With a growth rate of 0.1 per year this is just under 7 years. This is where the merchants’ old rule of thumb comes from: 70 divided by the percentage gives roughly the years until doubling. At 2 % interest it is about 35 years.\n\n**And to the left?** For negative x, eˣ gets smaller and smaller, but so does the slope. The graph nestles up to the axis without reaching it. The ramp stays 1 long on the ground, it only gets flatter and flatter. At x = −2 it is only about 0.14 high, so hardly visible.'
  },
  formula: {
    intro: { de: 'Für jede Basis b > 0:', zh: '对任意底数 b > 0：', en: 'For every base b > 0:' },
    eq: '(eˣ)′ = eˣ    (e^(k·x))′ = k · e^(k·x)    (bˣ)′ = ln b · bˣ',
    read: {
      de: 'Die Ableitung von e hoch x ist wieder e hoch x. Bei e hoch k mal x kommt der Faktor k dazu.',
      zh: 'e 的 x 次方的导数还是 e 的 x 次方。对 e 的 kx 次方，要多乘一个因子 k。',
      en: 'The derivative of e to the x is e to the x again. For e to the k times x the factor k is added.'
    },
    symbols: [
      ['e', { de: 'eulersche Zahl, 2,71828…', zh: '自然常数，2.71828…', en: 'Euler’s number, 2.71828…' }],
      [
        'ln b',
        {
          de: 'natürlicher Logarithmus: die Hochzahl, für die e hoch ln b gleich b ist',
          zh: '自然对数：使 e 的 ln b 次方等于 b 的指数',
          en: 'natural logarithm: the exponent for which e to the ln b equals b'
        }
      ],
      ['k', { de: 'Wachstumsrate; negativ bei Zerfall', zh: '增长率；衰减时为负', en: 'growth rate; negative for decay' }]
    ],
    example: {
      de: 'Eine Bakterienkultur wächst nach N(t) = 200 · e^(0,3 · t), t in Stunden.\n\n1. Ableiten: N′(t) = 200 · 0,3 · e^(0,3 · t) = 60 · e^(0,3 · t).\n\n2. Am Anfang: N′(0) = 60 Bakterien pro Stunde.\n\n3. Nach 4 Stunden: N(4) = 200 · e^1,2 ≈ 664 und N′(4) ≈ **199** pro Stunde.\n\n4. Probe: N′ : N ist beide Male 0,3.',
      zh: '一个细菌群按 N(t) = 200 · e^(0.3 · t) 增长，t 以小时计。\n\n1. 求导：N′(t) = 200 · 0.3 · e^(0.3 · t) = 60 · e^(0.3 · t)。\n\n2. 开始时：N′(0) = 60 个细菌每小时。\n\n3. 4 小时后：N(4) = 200 · e^1.2 ≈ 664，N′(4) ≈ **199** 每小时。\n\n4. 检验：两次的 N′ : N 都是 0.3。',
      en: 'A culture of bacteria grows according to N(t) = 200 · e^(0.3 · t), t in hours.\n\n1. Differentiate: N′(t) = 200 · 0.3 · e^(0.3 · t) = 60 · e^(0.3 · t).\n\n2. At the start: N′(0) = 60 bacteria per hour.\n\n3. After 4 hours: N(4) = 200 · e^1.2 ≈ 664 and N′(4) ≈ **199** per hour.\n\n4. Check: N′ : N is 0.3 both times.'
    },
    deeper: {
      de: 'Man kann eˣ auch als unendliche Summe schreiben: 1 + x + x²/2 + x³/6 + x⁴/24 + … Leitet man jeden Summanden einzeln ab, wird aus x die 1, aus x²/2 wird x, aus x³/6 wird x²/2. Jeder rückt um einen Platz nach vorn, und es entsteht wieder dieselbe Summe. Mit x = 1 ergeben schon die fünf angeschriebenen Summanden 2,708.',
      zh: 'eˣ 还可以写成无穷级数：1 + x + x²/2 + x³/6 + x⁴/24 + … 逐项求导，x 变成 1，x²/2 变成 x，x³/6 变成 x²/2。每一项都向前移一位，得到的还是同一个和。取 x = 1，仅写出的这五项加起来就是 2.708。',
      en: 'You can also write eˣ as an infinite sum: 1 + x + x²/2 + x³/6 + x⁴/24 + … Differentiate each term separately and x becomes 1, x²/2 becomes x, x³/6 becomes x²/2. Each moves forward by one place, and the same sum appears again. With x = 1 the five terms written here already give 2.708.'
    }
  },
  mistakes: [
    {
      claim: { de: '„(eˣ)′ = x · eˣ⁻¹.“', zh: '“(eˣ)′ = x · eˣ⁻¹。”', en: '"(eˣ)′ = x · eˣ⁻¹."' },
      fix: {
        de: 'Das ist die Potenzregel am falschen Ort. Sie gilt, wenn die Variable in der Basis steht, wie bei x⁵.',
        zh: '这是把幂函数求导法则用错了地方。它只适用于变量在底数上的情形，比如 x⁵。',
        en: 'That is the power rule in the wrong place. It holds when the variable is in the base, as in x⁵.'
      }
    },
    {
      claim: { de: '„e ist eine Variable.“', zh: '“e 是一个变量。”', en: '"e is a variable."' },
      fix: {
        de: 'e ist eine feste Zahl wie π, ungefähr 2,718. Die Ableitung der Konstanten e² ist deshalb 0.',
        zh: 'e 是一个固定的数，就像 π 一样，约为 2.718。所以常数 e² 的导数是 0。',
        en: 'e is a fixed number like π, about 2.718. So the derivative of the constant e² is 0.'
      }
    },
    {
      claim: {
        de: '„Bei x = 0 ist eˣ gleich 0, denn dort fängt das Wachstum erst an.“',
        zh: '“x = 0 时 eˣ 等于 0，因为增长才刚开始。”',
        en: '"At x = 0, eˣ equals 0, because growth is only starting there."'
      },
      fix: {
        de: 'e⁰ = 1. Die Funktion wird nie null, auch nicht für negative x. Bei x = −1 ist sie etwa 0,37.',
        zh: 'e⁰ = 1。这个函数永远不为零，x 为负时也不会。x = −1 时约为 0.37。',
        en: 'e⁰ = 1. The function is never zero, not even for negative x. At x = −1 it is about 0.37.'
      }
    },
    {
      claim: { de: '„Die Steigung von 2ˣ ist 2, weil die Basis 2 ist.“', zh: '“2ˣ 的斜率是 2，因为底数是 2。”', en: '"The slope of 2ˣ is 2, because the base is 2."' },
      fix: {
        de: 'Die Steigung ist nirgends fest. Sie beträgt 0,693-mal die Höhe. Bei x = 0 sind das 0,693, bei x = 2 schon 2,773.',
        zh: '斜率不是固定的，它等于高度的 0.693 倍。x = 0 时是 0.693，x = 2 时已经是 2.773。',
        en: 'The slope is not fixed anywhere. It is 0.693 times the height. At x = 0 this is 0.693, at x = 2 already 2.773.'
      }
    }
  ],
  life: {
    de: 'Die e-Funktion taucht auf, wo sich etwas im Verhältnis zu dem ändert, was gerade da ist. Beispiele sind Bakterien am Anfang einer Kultur, radioaktiver Zerfall oder die Spannung an einem Kondensator, der sich entlädt. Bei Zerfall ist k negativ, und die Kurve fällt immer langsamer.\n\nAuch bei Zinsen kommt e vor. Legst du 1 € zu 100 % Zinsen an und bekommst sie einmal im Jahr, hast du danach 2 €. Werden sie monatlich anteilig gutgeschrieben, sind es 2,61 €, bei täglicher Gutschrift 2,71 €. Mehr als e Euro werden es nie, so oft man auch gutschreibt.\n\nIn der nächsten Lektion, **Newton-Verfahren: Nullstellen mit Tangenten**, rutschst du auf Rampen zu den Lösungen von Gleichungen.',
    zh: '只要某个量的变化与它现有的多少成正比，就会出现 e 指数函数。例如刚开始培养的细菌、放射性衰变，或者正在放电的电容器上的电压。衰减时 k 为负，曲线下降得越来越慢。\n\n利息里也有 e。存 1 欧元，年利率 100 %，一年结算一次，最后有 2 欧元。每月按比例结算一次，是 2.61 欧元；每天结算一次，是 2.71 欧元。不管结算多频繁，都不会超过 e 欧元。\n\n下一课**牛顿法：用切线找零点**中，你将沿着坡道滑向方程的解。',
    en: 'The exponential function appears wherever something changes in proportion to what is there at the moment. Examples are bacteria at the start of a culture, radioactive decay or the voltage of a capacitor that is discharging. For decay k is negative, and the curve falls more and more slowly.\n\ne also appears with interest. If you invest €1 at 100 % interest and receive it once a year, you have €2 afterwards. If it is credited in monthly shares, you get €2.61, with daily crediting €2.71. It will never be more than e euros, however often interest is credited.\n\nIn the next lesson, **Newton’s method: zeros with tangents**, you will slide down ramps to the solutions of equations.'
  },
  quiz: [
    {
      q: {
        de: 'Die Tangente an eˣ berührt den Graphen bei x = 3. Wo schneidet sie die x-Achse?',
        zh: 'eˣ 的切线在 x = 3 处与图像相切。它与 x 轴交在哪里？',
        en: 'The tangent to eˣ touches the graph at x = 3. Where does it cross the x-axis?'
      },
      options: [{ de: 'bei x = 2', zh: '在 x = 2 处', en: 'at x = 2' }, { de: 'bei x = 0', zh: '在 x = 0 处', en: 'at x = 0' }, { de: 'bei x = 1', zh: '在 x = 1 处', en: 'at x = 1' }],
      answer: 0,
      explain: {
        de: 'Die Rampe an eˣ ist am Boden immer 1 lang: 3 − 1 = 2.',
        zh: 'eˣ 的坡道在地面上的长度总是 1：3 − 1 = 2。',
        en: 'The ramp at eˣ is always 1 long on the ground: 3 − 1 = 2.'
      }
    },
    {
      q: {
        de: 'Ein Bestand wächst nach B(t) = 50 · e^(0,2 · t). Wie schnell wächst er in dem Moment, in dem B = 100 ist?',
        zh: '某个数量按 B(t) = 50 · e^(0.2 · t) 增长。当 B = 100 时，它增长得多快？',
        en: 'A population grows according to B(t) = 50 · e^(0.2 · t). How fast does it grow at the moment when B = 100?'
      },
      options: [
        { de: 'mit 20 pro Zeiteinheit', zh: '每单位时间 20', en: 'by 20 per unit of time' },
        { de: 'mit 10 pro Zeiteinheit', zh: '每单位时间 10', en: 'by 10 per unit of time' },
        { de: 'mit 100 pro Zeiteinheit', zh: '每单位时间 100', en: 'by 100 per unit of time' }
      ],
      answer: 0,
      explain: { de: 'B′ = 0,2 · B = 0,2 · 100 = 20.', zh: 'B′ = 0.2 · B = 0.2 · 100 = 20。', en: 'B′ = 0.2 · B = 0.2 · 100 = 20.' }
    },
    {
      q: { de: 'Welche der Funktionen ist gleich ihrer eigenen Ableitung?', zh: '下面哪个函数等于自己的导数？', en: 'Which of these functions equals its own derivative?' },
      options: [{ de: '5 · eˣ', zh: '5 · eˣ', en: '5 · eˣ' }, { de: 'eˣ + 5', zh: 'eˣ + 5', en: 'eˣ + 5' }, { de: 'e^(5x)', zh: 'e^(5x)', en: 'e^(5x)' }],
      answer: 0,
      explain: {
        de: 'Ein fester Faktor bleibt stehen: (5eˣ)′ = 5eˣ. Bei eˣ + 5 fällt die 5 weg, bei e^(5x) kommt der Faktor 5 dazu.',
        zh: '常数因子保留：(5eˣ)′ = 5eˣ。eˣ + 5 求导后 5 消失，e^(5x) 求导后多出因子 5。',
        en: 'A constant factor stays: (5eˣ)′ = 5eˣ. With eˣ + 5 the 5 drops out, with e^(5x) the factor 5 appears.'
      }
    }
  ],
  ledger: [
    { v: 0.693, calc: () => Math.log(2), note: 'ln 2' },
    { v: 1.386, calc: () => 2 * Math.log(2), note: 'slope' },
    { v: 2.773, calc: () => 4 * Math.log(2), note: 'slope' },
    { v: 1.44, calc: () => 1 / Math.log(2), note: 'ramp' },
    { v: 0.916, calc: () => Math.log(2.5), note: 'ln 2.5' },
    { v: 1.09, calc: () => 1 / Math.log(2.5), note: 'ramp' },
    { v: 1.001, calc: () => Math.log(2.72), note: 'ln 2.72' },
    { v: 1.099, calc: () => Math.log(3), note: 'ln 3' },
    { v: 0.91, calc: () => 1 / Math.log(3), note: 'ramp' },
    { v: 0.696, calc: () => (2 ** 0.01 - 1) / 0.01, note: 'quotient' },
    { v: 59049, calc: () => 3 ** 10, note: '3^10' },
    { v: 1000, calc: () => 1000, note: '10³' },
    { v: 664, calc: () => 200 * Math.exp(1.2), note: 'N(4)' },
    { v: 199, calc: () => 60 * Math.exp(1.2), note: 'N\'(4)' },
    { v: 0.37, calc: () => Math.exp(-1), note: 'e^-1' },
    { v: 2.61, calc: () => (1 + 1 / 12) ** 12, note: 'monthly' },
    { v: 2.71, calc: () => (1 + 1 / 365) ** 365, note: 'daily' },
    { v: 2.718, calc: () => Math.E, note: 'e' },
    { v: 2.71828, calc: () => Math.E, note: 'e' },
    { v: 0.3, calc: () => 0.3, note: 'given' },
    { v: 200, calc: () => 200, note: 'given' },
    { v: 2.5, calc: () => 2.5, note: 'b' },
    { v: 2.72, calc: () => 2.72, note: 'b' },
    { v: 1.2, calc: () => 1.2, note: 'exp' },
    { v: 0.05, calc: () => 0.05, note: 'given' },
    { v: 0.01, calc: () => 0.01, note: 'h' },
    { v: 60, calc: () => 60, note: 'N\'(0)' }
  ]
});
