/* F-D07 · Wissen: Seerosen: logistisches Wachstum */
Lab.deep({
  id: 'F-D07',
  lead: {
    de: 'Nichts wächst für immer immer schneller. Wenn Platz, Futter oder Menschen knapp werden, bremst das Wachstum. Das einfachste Modell dafür liefert eine S-förmige Kurve.',
    zh: '没有什么能永远越长越快。当空间、食物或人数不够时，增长就会慢下来。描述它的最简单模型给出一条 S 形曲线。',
    en: 'Nothing grows faster and faster for ever. When room, food or people run short, the growth slows down. The simplest model for this gives an S-shaped curve.'
  },
  seen: {
    de: 'Auf einem Teich wuchsen Seerosenblätter. Am Anfang waren es 2, Platz war für 80. Der gestrichelte Vergleich zeigte, wie es ohne Grenze weitergegangen wäre.\n\n<table><tr><th>Woche t</th><th>im Teich</th><th>unbegrenzt</th><th>Zuwachs pro Woche</th></tr><tr><td>0</td><td>2,0</td><td>2,0</td><td>1,0</td></tr><tr><td>4</td><td>12,7</td><td>14,8</td><td>5,4</td></tr><tr><td>7</td><td>36,7</td><td>66,2</td><td>9,9</td></tr><tr><td>8</td><td>46,7</td><td>109</td><td>9,7</td></tr><tr><td>12</td><td>72,9</td><td>807</td><td>3,2</td></tr><tr><td>16</td><td>79,0</td><td>5962</td><td>0,5</td></tr></table>\n\nDer Zuwachs stieg zuerst an, war um die siebte Woche am größten und fiel danach wieder. Im kleineren Teich mit Platz für 40 Blätter war er schon um die sechste Woche am größten, aber nur etwa halb so groß.',
    zh: '池塘上长着睡莲叶。开始有 2 片，能容纳 80 片。虚线表示没有界限时会怎样。\n\n<table><tr><th>周 t</th><th>池塘里</th><th>无限增长</th><th>每周增加</th></tr><tr><td>0</td><td>2.0</td><td>2.0</td><td>1.0</td></tr><tr><td>4</td><td>12.7</td><td>14.8</td><td>5.4</td></tr><tr><td>7</td><td>36.7</td><td>66.2</td><td>9.9</td></tr><tr><td>8</td><td>46.7</td><td>109</td><td>9.7</td></tr><tr><td>12</td><td>72.9</td><td>807</td><td>3.2</td></tr><tr><td>16</td><td>79.0</td><td>5962</td><td>0.5</td></tr></table>\n\n增加量先上升，在第七周前后最大，之后又下降。在能容纳 40 片的小池塘里，第六周前后就最大了，但只有大约一半。',
    en: 'Water lily pads grew on a pond. At first there were 2, and there was room for 80. The dashed comparison showed how it would have gone on without a limit.\n\n<table><tr><th>week t</th><th>in the pond</th><th>unlimited</th><th>growth per week</th></tr><tr><td>0</td><td>2.0</td><td>2.0</td><td>1.0</td></tr><tr><td>4</td><td>12.7</td><td>14.8</td><td>5.4</td></tr><tr><td>7</td><td>36.7</td><td>66.2</td><td>9.9</td></tr><tr><td>8</td><td>46.7</td><td>109</td><td>9.7</td></tr><tr><td>12</td><td>72.9</td><td>807</td><td>3.2</td></tr><tr><td>16</td><td>79.0</td><td>5962</td><td>0.5</td></tr></table>\n\nThe growth rose at first, was greatest around the seventh week and then fell again. In the smaller pond with room for 40 pads it was greatest already around the sixth week, but only about half as large.'
  },
  why: {
    de: '**Woraus besteht der Zuwachs?** Aus zwei Faktoren, die gegeneinander arbeiten. Der erste ist der Bestand f: Viele Blätter bringen viele neue hervor. Der zweite ist der freie Anteil 1 − f/S: Ist der Teich zu einem Viertel bedeckt, sind noch drei Viertel frei, und nur dort kann etwas wachsen. Solange f klein ist, bremst fast nichts. Ist f fast S, ist kaum noch Platz.\n\n**Warum ist bei der Hälfte Schluss mit dem Beschleunigen?** Rechne einige Werte von f · (1 − f/80) aus. Bei 20 Blättern: 20 · 0,75 = 15. Bei 40: 40 · 0,5 = 20. Bei 60: 60 · 0,25 = 15. In der Mitte ist das Produkt am größten. Als Funktion von f ist es eine nach unten geöffnete Parabel mit den Nullstellen 0 und 80. Ihr Scheitel liegt genau dazwischen.\n\n**Warum wird 80 nie ganz erreicht?** Je näher f an 80 kommt, desto kleiner wird der Zuwachs. Fehlt nur noch 1 Blatt, kommen pro Woche etwa 0,5 dazu. Fehlt nur noch ein Zehntel, sind es 0,05. Der fehlende Rest schrumpft jede Woche um denselben Anteil, so wie beim radioaktiven Zerfall. Die Kurve nähert sich der Geraden y = 80 also wie einer Asymptote.\n\n**Ein Vergleich:** In einer Klasse mit 30 Kindern erzählt eines eine Neuigkeit weiter. Zuerst wissen es nur wenige, also gibt es wenige Erzähler. Weiß es die Hälfte, trifft fast jeder Erzähler schnell jemanden, der es noch nicht weiß. Am Ende gibt es viele Erzähler, aber fast alle Zuhörer sagen: „Weiß ich schon.“\n\n**Warum ist das für Vorhersagen tückisch?** In den ersten Wochen kann man die beiden Kurven kaum unterscheiden: 12,7 gegen 14,8 Blätter. Aus frühen Messwerten lässt sich die Grenze S deshalb nur sehr ungenau schätzen. Sicherer wird es erst, wenn das Wachstum sichtbar langsamer wird.\n\n**Welche Rolle spielt k?** Diese Zahl bestimmt nur das Tempo. Bei doppeltem k läuft alles doppelt so schnell ab, die Kurve wird waagerecht gestaucht. Die Grenze S bleibt dieselbe. Am Anfang bedeutet k = 0,5 pro Woche: Es kommt momentan die Hälfte des Bestands pro Woche dazu.\n\n**Und der Startwert?** Beginnt man mit mehr Blättern, verschiebt sich dieselbe Kurve nur nach links. Wer mit 12,7 Blättern startet, ist einfach vier Wochen weiter. Auch hier ändert sich die Grenze nicht. Deshalb hilft es auf lange Sicht nichts, zu Beginn mehr Seerosen auszusetzen. Man ist nur früher am Ziel.',
    zh: '**增加量由什么组成？** 由两个互相牵制的因子组成。第一个是数量 f：叶片多，新叶就多。第二个是空闲的比例 1 − f/S：池塘被盖住四分之一时，还有四分之三空着，只有那里能长。f 小时，几乎没有阻碍。f 接近 S 时，几乎没有地方了。\n\n**为什么到一半就不再加速？** 算几个 f · (1 − f/80) 的值。20 片：20 · 0.75 = 15。40 片：40 · 0.5 = 20。60 片：60 · 0.25 = 15。中间的乘积最大。把它看作 f 的函数，是一条开口向下的抛物线，零点是 0 和 80，顶点正好在中间。\n\n**为什么永远到不了 80？** f 越接近 80，增加量越小。只差 1 片时，每周约增加 0.5。只差十分之一片时，是 0.05。剩下的差距每周减少同样的比例，就像放射性衰变。所以曲线像接近渐近线那样接近直线 y = 80。\n\n**打个比方：** 一个有 30 个孩子的班里，一个孩子把新消息传开。开始时知道的人少，传的人也少。一半人知道时，几乎每个传话的人都能很快遇到还不知道的人。最后传话的人很多，可是几乎所有听的人都说：“我早知道了。”\n\n**为什么这让预测变得棘手？** 最初几周几乎分不清两条曲线：12.7 对 14.8 片。所以用早期的数据只能很不准确地估计界限 S。要等增长明显变慢以后，才比较有把握。\n\n**k 起什么作用？** 它只决定快慢。k 加倍，一切都快一倍，曲线在水平方向被压缩。界限 S 不变。开始时，k = 每周 0.5 的意思是：此刻每周的增加量是现有数量的一半。\n\n**初始值呢？** 如果一开始叶片更多，同一条曲线只是向左平移。从 12.7 片开始，不过是提前了四周。界限同样不变。所以从长远看，一开始多放些睡莲没有用，只是更早到达终点。',
    en: '**What does the growth consist of?** Of two factors that work against each other. The first is the number f: many pads produce many new ones. The second is the free share 1 − f/S: if a quarter of the pond is covered, three quarters are still free, and only there can something grow. As long as f is small, almost nothing slows it down. If f is almost S, there is hardly any room left.\n\n**Why does the speeding up end at the half?** Work out some values of f · (1 − f/80). With 20 pads: 20 · 0.75 = 15. With 40: 40 · 0.5 = 20. With 60: 60 · 0.25 = 15. The product is largest in the middle. As a function of f it is a parabola opening downwards with the zeros 0 and 80. Its vertex lies exactly between them.\n\n**Why is 80 never quite reached?** The closer f comes to 80, the smaller the growth becomes. If only 1 pad is missing, about 0.5 are added per week. If only a tenth is missing, it is 0.05. The missing rest shrinks by the same share every week, as in radioactive decay. So the curve approaches the straight line y = 80 as an asymptote.\n\n**A comparison:** in a class of 30 children one of them passes on a piece of news. At first only a few know it, so there are few tellers. When half know it, almost every teller quickly meets someone who does not know yet. In the end there are many tellers, but almost all listeners say: "I know that already."\n\n**Why is this tricky for predictions?** In the first weeks you can hardly tell the two curves apart: 12.7 against 14.8 pads. So early measurements give only a very rough estimate of the limit S. It gets safer only when the growth visibly slows down.\n\n**What role does k play?** This number only determines the pace. With twice the k everything runs twice as fast, and the curve is squeezed horizontally. The limit S stays the same. At the start k = 0.5 per week means: at that moment half of the present number is being added per week.\n\n**And the starting value?** If you begin with more pads, the same curve is only shifted to the left. Whoever starts with 12.7 pads is simply four weeks ahead. The limit does not change here either. So in the long run it does not help to put out more water lilies at the beginning. You only reach the goal earlier.'
  },
  formula: {
    intro: { de: 'Die Wachstumsgleichung und ihre Lösung:', zh: '增长方程和它的解：', en: 'The growth equation and its solution:' },
    eq: 'f′ = k · f · (1 − f/S)    f(t) = S / (1 + c · e^(−k·t))',
    read: {
      de: 'f von t ist S geteilt durch eins plus c mal e hoch minus k mal t.',
      zh: 'f(t) 等于 S 除以 (1 加 c 乘以 e 的 −kt 次方)。',
      en: 'f of t is S divided by one plus c times e to the minus k times t.'
    },
    symbols: [
      ['S', { de: 'Grenze (Sättigung)', zh: '界限（饱和值）', en: 'limit (saturation)' }],
      ['k', { de: 'Wachstumsrate am Anfang', zh: '开始时的增长率', en: 'growth rate at the start' }],
      ['c', { de: 'S/f(0) − 1, aus dem Anfangswert', zh: 'S/f(0) − 1，由初始值得到', en: 'S/f(0) − 1, from the starting value' }],
      ['t', { de: 'Zeit', zh: '时间', en: 'time' }]
    ],
    example: {
      de: 'In einer Schule mit 600 Kindern kennen am Anfang 10 ein Gerücht. Es ist k = 0,8 pro Tag.\n\n1. c = 600/10 − 1 = 59, also f(t) = 600 / (1 + 59 · e^(−0,8t)).\n\n2. Nach 3 Tagen: e^(−2,4) ≈ 0,0907, also f(3) = 600 / (1 + 5,35) ≈ **94 Kinder**.\n\n3. Die Hälfte weiß es, wenn 59 · e^(−0,8t) = 1 ist. Dann ist t = ln 59 / 0,8 ≈ **5,1 Tage**.\n\n4. In diesem Moment breitet es sich am schnellsten aus: f′ = 0,8 · 300 · 0,5 = 120 Kinder pro Tag.',
      zh: '一所 600 人的学校里，开始有 10 人知道一个谣言，k = 每天 0.8。\n\n1. c = 600/10 − 1 = 59，所以 f(t) = 600 / (1 + 59 · e^(−0.8t))。\n\n2. 3 天后：e^(−2.4) ≈ 0.0907，所以 f(3) = 600 / (1 + 5.35) ≈ **94 人**。\n\n3. 一半人知道时，59 · e^(−0.8t) = 1，于是 t = ln 59 / 0.8 ≈ **5.1 天**。\n\n4. 这时传播最快：f′ = 0.8 · 300 · 0.5 = 每天 120 人。',
      en: 'In a school with 600 children 10 know a rumour at the start. k = 0.8 per day.\n\n1. c = 600/10 − 1 = 59, so f(t) = 600 / (1 + 59 · e^(−0.8t)).\n\n2. After 3 days: e^(−2.4) ≈ 0.0907, so f(3) = 600 / (1 + 5.35) ≈ **94 children**.\n\n3. Half know it when 59 · e^(−0.8t) = 1. Then t = ln 59 / 0.8 ≈ **5.1 days**.\n\n4. At this moment it spreads fastest: f′ = 0.8 · 300 · 0.5 = 120 children per day.'
    },
    deeper: {
      de: 'Die Gleichung f′ = k · f · (1 − f/S) ist eine Differentialgleichung: Gesucht ist keine Zahl, sondern eine Funktion, deren Ableitung zu ihr selbst passt. Dass die angegebene Lösung stimmt, prüfst du durch Ableiten mit der Kettenregel. Schneller geht es mit einem Trick. Für den Kehrwert u = 1/f wird aus der Gleichung u′ = −k · (u − 1/S). Das ist einfacher exponentieller Zerfall gegen den Wert 1/S.\n\nDie Kurve ist punktsymmetrisch zu ihrem Wendepunkt. Was sie vorher gewonnen hat, spiegelt sich danach: Von 20 auf 40 Blätter dauert es genauso lange wie von 40 auf 60.',
      zh: 'f′ = k · f · (1 − f/S) 是微分方程：要找的不是一个数，而是一个函数，它的导数与它自己有这种关系。用链式法则求导，就能检验给出的解是对的。还有更快的窍门：对倒数 u = 1/f，方程变成 u′ = −k · (u − 1/S)，这只是趋向 1/S 的指数衰减。\n\n曲线关于拐点中心对称。前半段怎样增长，后半段就对称地重现：从 20 片到 40 片所用的时间，和从 40 片到 60 片一样长。',
      en: 'The equation f′ = k · f · (1 − f/S) is a differential equation: you are looking not for a number but for a function whose derivative fits the function itself. You can check that the given solution is right by differentiating with the chain rule. There is a quicker trick. For the reciprocal u = 1/f the equation becomes u′ = −k · (u − 1/S). That is simple exponential decay towards the value 1/S.\n\nThe curve has point symmetry about its point of inflection. What it gained before is mirrored afterwards: going from 20 to 40 pads takes just as long as going from 40 to 60.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Am Wendepunkt hört das Wachstum auf.“', zh: '“到了拐点，增长就停了。”', en: '"At the point of inflection the growth stops."' },
      fix: {
        de: 'Dort wächst der Bestand am schnellsten. Ab da wird der Zuwachs kleiner, bleibt aber positiv.',
        zh: '那里增长最快。从那以后增加量变小，但仍是正的。',
        en: 'That is where the number grows fastest. From then on the growth gets smaller but stays positive.'
      }
    },
    {
      claim: { de: '„Der Startwert f(0) ist c.“', zh: '“初始值 f(0) 就是 c。”', en: '"The starting value f(0) is c."' },
      fix: {
        de: 'Setze t = 0 ein: f(0) = S / (1 + c). Bei S = 80 und c = 39 sind das 2.',
        zh: '代入 t = 0：f(0) = S / (1 + c)。S = 80、c = 39 时等于 2。',
        en: 'Put in t = 0: f(0) = S / (1 + c). For S = 80 and c = 39 that is 2.'
      }
    },
    {
      claim: { de: '„Doppelt so viel Platz heißt, dass es doppelt so lange dauert.“', zh: '“容量加倍，时间也加倍。”', en: '"Twice as much room means it takes twice as long."' },
      fix: {
        de: 'Halb voll ist der kleine Teich nach 5,9 Wochen, der große nach 7,3. Das sind nur 1,4 Wochen mehr, denn die Zahl wächst am Anfang fast exponentiell.',
        zh: '小池塘 5.9 周后半满，大池塘 7.3 周后半满，只多 1.4 周，因为开始时几乎是指数增长。',
        en: 'The small pond is half full after 5.9 weeks, the large one after 7.3. That is only 1.4 weeks more, because the number grows almost exponentially at first.'
      }
    },
    {
      claim: {
        de: '„In den ersten Wochen passt eine Exponentialfunktion, also passt sie immer.“',
        zh: '“头几周指数函数很合适，所以永远合适。”',
        en: '"In the first weeks an exponential function fits, so it always fits."'
      },
      fix: {
        de: 'Nach 16 Wochen wären es 5962 Blätter auf einem Teich für 80. Jedes Modell gilt nur, solange seine Annahmen stimmen.',
        zh: '16 周后就会有 5962 片叶，而池塘只能容纳 80 片。任何模型只在它的假设成立时才有效。',
        en: 'After 16 weeks there would be 5962 pads on a pond with room for 80. Every model holds only as long as its assumptions are true.'
      }
    }
  ],
  life: {
    de: 'Der belgische Mathematiker Pierre-François Verhulst stellte diese Gleichung um 1838 auf. Er wollte beschreiben, wie die Bevölkerung eines Landes wächst, wenn die Nahrung begrenzt ist. Fast hundert Jahre später fand man dieselbe Kurve bei Hefezellen im Labor.\n\nDie Kurve beschreibt auch, wie sich neue Technik verbreitet. Zuerst kaufen nur wenige ein Smartphone, dann geht es sehr schnell, und am Ende hat fast jeder eines. Bei Krankheiten hilft das Modell zu verstehen, warum die Zahl der Neuansteckungen erst steigt und dann wieder fällt.\n\nIn der Fischerei liefert der Wendepunkt eine Faustregel: Ein Bestand, der etwa halb so groß ist wie im unberührten Meer, wächst am schnellsten nach. In der Wirklichkeit ist es verwickelter. Seerosen haben Winter, Fische werden gefressen, und die Grenze S kann sich ändern. Ein Modell zeigt das Grundmuster, nicht jede Einzelheit.',
    zh: '比利时数学家费尔哈斯特（Pierre-François Verhulst）在 1838 年前后提出了这个方程。他想描述食物有限时一个国家的人口怎样增长。将近一百年后，人们在实验室的酵母细胞中发现了同样的曲线。\n\n这条曲线也描述新技术怎样普及。起初只有少数人买智能手机，然后非常快，最后几乎人人都有。对于疾病，这个模型帮助我们理解，为什么新增感染人数先升后降。\n\n在渔业中，拐点给出一条经验规则：鱼群数量大约是未捕捞时的一半时，恢复得最快。现实要复杂得多：睡莲要过冬，鱼会被吃掉，界限 S 也会变。模型显示的是基本规律，而不是每个细节。',
    en: 'The Belgian mathematician Pierre-François Verhulst set up this equation around 1838. He wanted to describe how the population of a country grows when food is limited. Almost a hundred years later the same curve was found for yeast cells in the laboratory.\n\nThe curve also describes how new technology spreads. At first only a few people buy a smartphone, then it goes very fast, and in the end almost everyone has one. For diseases the model helps us understand why the number of new infections first rises and then falls again.\n\nIn fishing, the point of inflection supplies a rule of thumb: a stock about half as large as in the untouched sea grows back fastest. Reality is more complicated. Water lilies have winters, fish are eaten, and the limit S can change. A model shows the basic pattern, not every detail.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Teich hat Platz für 500 Blätter, am Anfang sind es 5. Wie groß ist c in f(t) = S / (1 + c · e^(−kt))?',
        zh: '一个池塘能容纳 500 片叶，开始有 5 片。f(t) = S / (1 + c · e^(−kt)) 中 c 是多少？',
        en: 'A pond has room for 500 pads, at first there are 5. What is c in f(t) = S / (1 + c · e^(−kt))?'
      },
      options: [{ de: '100', zh: '100', en: '100' }, { de: '99', zh: '99', en: '99' }, { de: '495', zh: '495', en: '495' }],
      answer: 1,
      explain: { de: 'c = 500/5 − 1 = 99.', zh: 'c = 500/5 − 1 = 99。', en: 'c = 500/5 − 1 = 99.' }
    },
    {
      q: {
        de: 'Was passiert nach der Gleichung f′ = k · f · (1 − f/S) mit k > 0, wenn der Bestand größer als S ist?',
        zh: '按照 f′ = k · f · (1 − f/S)（k > 0），如果数量大于 S，会怎样？',
        en: 'According to the equation f′ = k · f · (1 − f/S) with k > 0, what happens if the number is larger than S?'
      },
      options: [
        { de: 'Er nimmt ab.', zh: '数量减少。', en: 'It decreases.' },
        { de: 'Er bleibt gleich.', zh: '数量不变。', en: 'It stays the same.' },
        { de: 'Er wächst weiter.', zh: '数量继续增加。', en: 'It goes on growing.' }
      ],
      answer: 0,
      explain: { de: 'Dann ist 1 − f/S negativ, also auch f′.', zh: '这时 1 − f/S 为负，所以 f′ 也为负。', en: 'Then 1 − f/S is negative, and so is f′.' }
    },
    {
      q: {
        de: 'S = 80. Bei welchen zwei Blattzahlen ist der Zuwachs gleich groß?',
        zh: 'S = 80。叶片数为哪两个值时增加量相等？',
        en: 'S = 80. At which two numbers of pads is the growth equal?'
      },
      options: [{ de: '20 und 40', zh: '20 和 40', en: '20 and 40' }, { de: '40 und 80', zh: '40 和 80', en: '40 and 80' }, { de: '10 und 70', zh: '10 和 70', en: '10 and 70' }],
      answer: 2,
      explain: {
        de: '10 · 70/80 und 70 · 10/80 sind gleich. Beide liegen gleich weit von 40 entfernt.',
        zh: '10 · 70/80 与 70 · 10/80 相等。两者到 40 的距离一样。',
        en: '10 · 70/80 and 70 · 10/80 are equal. Both are equally far from 40.'
      }
    }
  ],
  ledger: [
    { v: 12.7, calc: () => 80 / (1 + 39 * Math.exp(-2)), note: '' },
    { v: 36.7, calc: () => 80 / (1 + 39 * Math.exp(-3.5)), note: '' },
    { v: 46.7, calc: () => 80 / (1 + 39 * Math.exp(-4)), note: '' },
    { v: 72.9, calc: () => 80 / (1 + 39 * Math.exp(-6)), note: '' },
    { v: 79, calc: () => 80 / (1 + 39 * Math.exp(-8)), note: '' },
    { v: 14.8, calc: () => 2 * Math.exp(2), note: '' },
    { v: 66.2, calc: () => 2 * Math.exp(3.5), note: '' },
    { v: 109, calc: () => 2 * Math.exp(4), note: '' },
    { v: 807, calc: () => 2 * Math.exp(6), note: '' },
    { v: 5962, calc: () => 2 * Math.exp(8), note: '' },
    { v: 1, calc: () => 0.5 * 2 * (1 - 2 / 80), note: '' },
    { v: 5.4, calc: () => { const f = 80 / (1 + 39 * Math.exp(-2)); return 0.5 * f * (1 - f / 80); }, note: '' },
    { v: 9.9, calc: () => { const f = 80 / (1 + 39 * Math.exp(-3.5)); return 0.5 * f * (1 - f / 80); }, note: '' },
    { v: 9.7, calc: () => { const f = 80 / (1 + 39 * Math.exp(-4)); return 0.5 * f * (1 - f / 80); }, note: '' },
    { v: 3.2, calc: () => { const f = 80 / (1 + 39 * Math.exp(-6)); return 0.5 * f * (1 - f / 80); }, note: '' },
    { v: 0.5, calc: () => { const f = 80 / (1 + 39 * Math.exp(-8)); return 0.5 * f * (1 - f / 80); }, note: '' },
    { v: 59, calc: () => 600 / 10 - 1, note: '' },
    { v: 0.0907, calc: () => Math.exp(-2.4), note: '' },
    { v: 5.35, calc: () => 59 * Math.exp(-2.4), note: '' },
    { v: 94, calc: () => 600 / (1 + 59 * Math.exp(-2.4)), note: '' },
    { v: 5.1, calc: () => Math.log(59) / 0.8, note: '' },
    { v: 120, calc: () => 0.8 * 300 * 0.5, note: '' },
    { v: 5.9, calc: () => 2 * Math.log(19), note: '' },
    { v: 7.3, calc: () => 2 * Math.log(39), note: '' },
    { v: 1.4, calc: () => 2 * Math.log(39) - 2 * Math.log(19), note: '' },
    { v: 39, calc: () => 80 / 2 - 1, note: '' },
    { v: 99, calc: () => 500 / 5 - 1, note: '' },
    { v: 15, calc: () => 20 * 0.75, note: '' },
    { v: 20, calc: () => 40 * 0.5, note: '' },
    { v: 0.05, calc: () => 0.5 * 0.1, note: '' },
    { v: 0.75, calc: () => 1 - 20 / 80, note: '' },
    { v: 0.25, calc: () => 1 - 60 / 80, note: '' },
    { v: 0.8, calc: () => 0.8, note: 'given' },
    { v: 2.4, calc: () => 0.8 * 3, note: '' }
  ]
});
