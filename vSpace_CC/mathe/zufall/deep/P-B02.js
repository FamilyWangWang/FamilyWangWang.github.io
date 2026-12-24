/* P-B02 · Wissen: Das Gesetz der großen Zahlen / 大数定律 / The law of large numbers */
Lab.deep({
  id: 'P-B02',
  lead: {
    de: 'Ein einzelner Wurf ist Zufall. Wirfst du aber sehr oft, so liegt die [[rel_haeufigkeit]] eines Ergebnisses mit großer Sicherheit nahe bei seiner [[wahrscheinlichkeit]]. Das ist das [[gesetz_grosse_zahlen]].',
    zh: '单独掷一次是偶然的。但如果掷非常多次，某个结果的[[rel_haeufigkeit]]几乎一定会接近它的[[wahrscheinlichkeit]]。这就是[[gesetz_grosse_zahlen]]。',
    en: 'A single throw is chance. But if you throw very often, the [[rel_haeufigkeit]] of an outcome is very likely to be close to its [[wahrscheinlichkeit]]. That is the [[gesetz_grosse_zahlen]].'
  },
  seen: {
    de: `Du hattest einen fairen Würfel und hast nur auf die 6 geachtet. Unter dem Diagramm stand nach jedem Wurf, wie viele Sechsen es waren und welche relative Häufigkeit das ergibt, auf vier Stellen hinter dem Komma.

Zuerst hast du 10-mal einzeln mit **Werfen** geworfen. Die blaue Linie sprang stark. Das Diagramm reicht nur bis 0,5: Größere Werte liegen am oberen Rand. Dann hast du vorhergesagt, wo die Linie nach 10 000 Würfen liegt, und weitergeworfen, zum Beispiel nacheinander mit **× 10**, **× 100** und **× 1000**, bis es 10 000 Würfe waren. Deine Messung könnte so aussehen:

<table><tr><th>Würfe</th><th>Sechsen</th><th>relative Häufigkeit</th></tr><tr><td>10</td><td>3</td><td>0,3000</td></tr><tr><td>100</td><td>21</td><td>0,2100</td></tr><tr><td>1000</td><td>158</td><td>0,1580</td></tr><tr><td>10 000</td><td>1683</td><td>0,1683</td></tr></table>

Deine Zahlen sind sicher anders. Die Linie schmiegte sich aber an die gelbe Linie bei 1/6 ≈ 0,167 an. Zum Schluss hast du mit **Neue Versuchsreihe** zwei weitere Reihen gestartet. Die alten blieben grau stehen: Am Anfang liefen sie verschieden, später alle nahe bei 1/6.`,
    zh: `你有一个均匀的骰子，只关注 6。图表下面在每次投掷后都显示出现了几次 6，以及由此得到的频率，保留四位小数。

先是用**掷一次**一次一次地掷了 10 次。蓝线跳动得很厉害。图表只画到 0.5：更大的值就画在上边缘。接着你预测掷 10 000 次后这条线在哪里，再继续掷到 10 000 次，比如依次使用 **× 10**、**× 100** 和 **× 1000**。你的测量结果可能是这样：

<table><tr><th>投掷次数</th><th>6 的次数</th><th>频率</th></tr><tr><td>10</td><td>3</td><td>0.3000</td></tr><tr><td>100</td><td>21</td><td>0.2100</td></tr><tr><td>1000</td><td>158</td><td>0.1580</td></tr><tr><td>10 000</td><td>1683</td><td>0.1683</td></tr></table>

你的数字肯定不一样。不过这条线会贴近 1/6 ≈ 0.167 处的黄线。最后你用**新一组试验**又开始了两组。旧的几组以灰色留在图上：开头走法各不相同，后来都在 1/6 附近。`,
    en: `You had a fair die and watched only the 6. Below the chart you could read after each throw how many sixes there were and which relative frequency that gives, to four decimal places.

First you threw 10 times, one at a time, with **Throw**. The blue line jumped a lot. The chart only goes up to 0.5: larger values are drawn at the top edge. Then you predicted where the line would be after 10,000 throws, and went on up to 10,000 throws, for example using **× 10**, **× 100** and **× 1000** one after another. Your measurement could look like this:

<table><tr><th>Throws</th><th>Sixes</th><th>Relative frequency</th></tr><tr><td>10</td><td>3</td><td>0.3000</td></tr><tr><td>100</td><td>21</td><td>0.2100</td></tr><tr><td>1000</td><td>158</td><td>0.1580</td></tr><tr><td>10,000</td><td>1683</td><td>0.1683</td></tr></table>

Your numbers are surely different. But the line hugged the yellow line at 1/6 ≈ 0.167. At the end you started two more series with **New series**. The old ones stayed in grey: at the start they went different ways, later all of them ran close to 1/6.`
  },
  why: {
    de: `Der Würfel hat **kein Gedächtnis**. Jeder Wurf zeigt die 6 mit der Wahrscheinlichkeit 1/6, egal was vorher kam. Wie kann sich die Linie dann beruhigen?

Stell dir einen verrückten Anfang vor: 5 Sechsen in 10 Würfen, also 0,5. Nun folgen 990 ganz normale Würfe mit zum Beispiel 165 Sechsen, das ist genau ein Sechstel davon. Zusammen sind es 170 Sechsen in 1000 Würfen, also 0,17. Die überzähligen Sechsen vom Anfang sind noch da. Sie wurden nicht ausgeglichen, sondern nur **verdünnt**. Das ist wie ein Löffel Sirup: In einem Glas schmeckst du ihn deutlich, in einer Badewanne voll Wasser kaum.

Dazu kommt: Ein neuer Wurf ändert die relative Häufigkeit nach 10 Würfen noch um bis zu etwa 0,09, nach 10 000 Würfen höchstens um etwa 0,0001. Und bei den vielen neuen Würfen ist es sehr unwahrscheinlich, dass fast immer Glück oder fast immer Pech herrscht. Meist mischt sich beides.`,
    zh: `骰子**没有记忆**。不管之前掷出过什么，每一次掷出 6 的概率都是 1/6。那这条线怎么会平静下来呢？

设想一个很离奇的开头：10 次里有 5 个 6，也就是 0.5。接下来是 990 次很平常的投掷，比如出现 165 个 6，正好是其中的六分之一。合起来 1000 次里有 170 个 6，也就是 0.17。开头多出来的那些 6 还在，它们并没有被“补偿”掉，只是被**稀释**了。就像一勺糖浆：放在一杯水里能明显尝出来，放进一浴缸水里就几乎尝不出了。

还有一点：掷了 10 次后，再掷一次最多还能让频率改变约 0.09；掷了 10 000 次后，最多只改变约 0.0001。而且在大量新的投掷中，几乎一直走运或几乎一直倒霉是非常不可能的，通常两种情况混在一起。`,
    en: `The die has **no memory**. Every throw shows the 6 with probability 1/6, no matter what came before. So how can the line calm down?

Imagine a crazy start: 5 sixes in 10 throws, that is 0.5. Now 990 perfectly normal throws follow with, say, 165 sixes, which is exactly one sixth of them. Together there are 170 sixes in 1000 throws, that is 0.17. The extra sixes from the start are still there. They were not made up for, only **diluted**. It is like a spoonful of syrup: in a glass you taste it clearly, in a bathtub full of water hardly at all.

In addition, one new throw after 10 throws can still change the relative frequency by up to about 0.09, after 10,000 throws by at most about 0.0001. And over many new throws it is very unlikely to have almost only good luck or almost only bad luck. Usually the two mix.`
  },
  formula: {
    intro: {
      de: 'Die relative Häufigkeit sagt, welcher Anteil aller Würfe eine 6 war.',
      zh: '频率表示所有投掷中掷出 6 的占多大比例。',
      en: 'The relative frequency says what share of all throws was a 6.'
    },
    eq: 'h = H : n',
    read: {
      de: 'Relative Häufigkeit gleich absolute Häufigkeit durch Anzahl der Würfe.',
      zh: '频率等于频数除以投掷次数。',
      en: 'Relative frequency equals absolute frequency divided by the number of throws.'
    },
    symbols: [
      ['h', { de: '[[rel_haeufigkeit]] (ohne Einheit, von 0 bis 1)', zh: '[[rel_haeufigkeit]]（没有单位，从 0 到 1）', en: '[[rel_haeufigkeit]] (no unit, from 0 to 1)' }],
      ['H', { de: '[[abs_haeufigkeit]], hier, wie oft die 6 kam', zh: '[[abs_haeufigkeit]]，这里是 6 出现的次数', en: '[[abs_haeufigkeit]], here how often the 6 came up' }],
      ['n', { de: 'Anzahl der Würfe', zh: '投掷次数', en: 'number of throws' }]
    ],
    example: {
      de: 'Aus der Tabelle: h = 1683 : 10 000 = 0,1683. Der Abstand zu 1/6 ≈ 0,1667 ist nur etwa 0,0016.',
      zh: '用表中的数据：h = 1683 ÷ 10 000 = 0.1683。它与 1/6 ≈ 0.1667 只相差约 0.0016。',
      en: 'From the table: h = 1683 ÷ 10,000 = 0.1683. The distance to 1/6 ≈ 0.1667 is only about 0.0016.'
    },
    deeper: {
      de: 'Wie breit ist der „Trichter“? Nach 100 Würfen liegt h typischerweise etwa 0,04 neben 1/6, nach 10 000 Würfen nur etwa 0,004. Mit 100-mal so vielen Würfen wird die typische Abweichung 10-mal kleiner. Einzelne Reihen können auch weiter danebenliegen.',
      zh: '这个“漏斗”有多宽？掷 100 次后，h 通常与 1/6 相差约 0.04；掷 10 000 次后只差约 0.004。投掷次数变为 100 倍，典型偏差就只有原来的 10 分之一。个别组也可能偏得更远。',
      en: 'How wide is the “funnel”? After 100 throws, h is typically about 0.04 away from 1/6, after 10,000 throws only about 0.004. With 100 times as many throws, the typical deviation becomes 10 times smaller. Single series can also be further off.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Lange kam keine 6, jetzt ist sie fällig.“', zh: '“很久没出现 6 了，这次该出了。”', en: '“No 6 for a long time, so one is due now.”' },
      fix: { de: 'Der Würfel weiß nichts von früheren Würfen. Die Wahrscheinlichkeit bleibt 1/6.', zh: '骰子对之前的投掷一无所知，概率仍然是 1/6。', en: 'The die knows nothing about earlier throws. The probability stays 1/6.' }
    },
    {
      claim: { de: '„Bei 600 Würfen kommt genau 100-mal die 6.“', zh: '“掷 600 次，6 正好出现 100 次。”', en: '“In 600 throws the 6 comes up exactly 100 times.”' },
      fix: { de: '100 ist nur der Richtwert. Meist sind es etwas mehr oder weniger.', zh: '100 只是一个参考值，通常会多一些或少一些。', en: '100 is only the guide value. Usually there are a few more or fewer.' }
    },
    {
      claim: { de: '„Je öfter ich werfe, desto näher kommt die Anzahl, wie oft die 6 kommt, an ein Sechstel der Würfe heran.“', zh: '“掷得越多，6 的次数就越接近投掷次数的六分之一。”', en: '“The more I throw, the closer the number of times the 6 comes up gets to one sixth of the throws.”' },
      fix: { de: 'Das gilt für den Anteil, nicht für die Anzahl. Bei 100 Würfen liegt die Anzahl typischerweise etwa 4 daneben, bei 10 000 Würfen etwa 37. Geteilt durch n wird die Abweichung trotzdem klein.', zh: '这对比例成立，对次数不成立。掷 100 次时，次数通常偏差约 4 个；掷 10 000 次时约 37 个。但除以 n 之后，偏差还是变小了。', en: 'That holds for the share, not for the number. In 100 throws the number is typically about 4 off, in 10,000 throws about 37. Divided by n, the deviation still becomes small.' }
    },
    {
      claim: { de: '„10 Würfe reichen, um die Wahrscheinlichkeit zu bestimmen.“', zh: '“掷 10 次就足够确定概率了。”', en: '“10 throws are enough to find the probability.”' },
      fix: { de: 'Bei 10 Würfen kann h nur 0, 0,1, 0,2 und so weiter sein. 1/6 kann gar nicht genau herauskommen, und der Zufall wirkt stark.', zh: '掷 10 次时，h 只能是 0、0.1、0.2 等等。根本得不到正好 1/6，而且偶然性影响很大。', en: 'With 10 throws, h can only be 0, 0.1, 0.2 and so on. It cannot be exactly 1/6 at all, and chance has a strong effect.' }
    }
  ],
  life: {
    de: `Bei einer Reißzwecke kannst du nicht ausrechnen, wie oft die Spitze nach oben zeigt. Wirfst du sie aber sehr oft unter gleichen Bedingungen, ist die relative Häufigkeit ein guter Schätzwert.

Versicherungen schätzen aus sehr vielen Fällen, wie häufig ein Schaden auftritt. Für eine einzelne Person lässt sich damit nichts sicher vorhersagen.

In der nächsten Lektion **Zwei Würfel: die Augensumme** wirfst du zwei Würfel und untersuchst, welche Summen häufiger vorkommen.`,
    zh: `图钉落地时尖朝上的机会有多大，是算不出来的。但如果在相同条件下抛很多很多次，频率就是一个很好的估计值。

保险公司根据大量案例来估计某种损失发生得有多频繁。至于某一个人会怎样，仍然无法确定地预测。

下一课**两个骰子：点数之和**中，你将掷两个骰子，研究哪些和出现得更多。`,
    en: `For a drawing pin you cannot calculate how often it lands point up. But if you toss it very often under the same conditions, the relative frequency is a good estimate.

Insurance companies estimate from very many cases how often a kind of damage happens. For one single person this still predicts nothing for certain.

In the next lesson, **Two dice: the sum**, you throw two dice and find out which sums come up more often.`
  },
  quiz: [
    {
      q: { de: 'Ein fairer Würfel zeigte in 10 Würfen 5-mal die 6. Wie groß ist die Wahrscheinlichkeit für eine 6 beim nächsten Wurf?', zh: '一个均匀的骰子掷 10 次出现了 5 次 6。下一次掷出 6 的概率是多少？', en: 'A fair die showed 5 sixes in 10 throws. What is the probability of a 6 on the next throw?' },
      options: [
        { de: '1/6', zh: '1/6', en: '1/6' },
        { de: 'kleiner als 1/6', zh: '小于 1/6', en: 'less than 1/6' },
        { de: '1/2', zh: '1/2', en: '1/2' }
      ],
      answer: 0,
      explain: { de: 'Der Würfel ist fair und hat kein Gedächtnis.', zh: '骰子是均匀的，而且没有记忆。', en: 'The die is fair and has no memory.' }
    },
    {
      q: { de: 'Auf 10 Würfe mit 5-mal der 6 folgen 990 Würfe mit 165-mal der 6. Wie groß ist die relative Häufigkeit aller 1000 Würfe?', zh: '先掷 10 次，6 出现 5 次；再掷 990 次，6 出现 165 次。这 1000 次的总频率是多少？', en: '10 throws with the 6 coming up 5 times are followed by 990 throws with the 6 coming up 165 times. What is the relative frequency of all 1000 throws?' },
      options: [
        { de: '0,17', zh: '0.17', en: '0.17' },
        { de: '0,5', zh: '0.5', en: '0.5' },
        { de: '0,33', zh: '0.33', en: '0.33' }
      ],
      answer: 0,
      explain: { de: '(5 + 165) : 1000 = 0,17. Man zählt, wie oft die 6 insgesamt kam, und teilt durch alle Würfe.', zh: '(5 + 165) ÷ 1000 = 0.17。要数出 6 一共出现了几次，再除以总投掷次数。', en: '(5 + 165) ÷ 1000 = 0.17. Count how often the 6 came up in total and divide by all throws.' }
    },
    {
      q: { de: 'Wie schätzt du am besten die Wahrscheinlichkeit, dass eine bestimmte Reißzwecke mit der Spitze nach oben landet?', zh: '怎样估计某个图钉落地时尖朝上的概率最好？', en: 'What is the best way to estimate the probability that a certain drawing pin lands point up?' },
      options: [
        { de: 'Sehr oft unter gleichen Bedingungen werfen und die relative Häufigkeit nehmen.', zh: '在相同条件下抛很多次，取频率。', en: 'Toss it very often under the same conditions and take the relative frequency.' },
        { de: '1/2 nehmen, weil es zwei Lagen gibt.', zh: '取 1/2，因为有两种落地姿势。', en: 'Take 1/2, because there are two positions.' },
        { de: 'Dreimal werfen und das Ergebnis als sicher ansehen.', zh: '抛三次，把结果当作确定无疑。', en: 'Toss it three times and treat the result as certain.' }
      ],
      answer: 0,
      explain: { de: 'Die beiden Lagen müssen nicht gleich wahrscheinlich sein. Viele Versuche liefern einen guten Schätzwert.', zh: '两种姿势的可能性不一定相同。大量试验能给出好的估计值。', en: 'The two positions need not be equally likely. Many trials give a good estimate.' }
    }
  ],
  ledger: [
    { v: 0.3000, calc: () => 3 / 10, note: 'Beispieltabelle, 10 Würfe' },
    { v: 0.2100, calc: () => 21 / 100, note: 'Beispieltabelle, 100 Würfe' },
    { v: 0.1580, calc: () => 158 / 1000, note: 'Beispieltabelle, 1000 Würfe' },
    { v: 0.1683, calc: () => 1683 / 10000, note: 'Beispieltabelle, 10 000 Würfe' },
    { v: 0.167, calc: () => 1 / 6, note: '1/6' },
    { v: 0.1667, calc: () => 1 / 6, note: '1/6, vier Stellen' },
    { v: 0.0016, calc: () => 1683 / 10000 - 1 / 6, note: 'Abstand zu 1/6' },
    { v: 165, calc: () => 990 / 6, note: 'ein Sechstel von 990' },
    { v: 170, calc: () => 5 + 165, note: 'alle Sechsen' },
    { v: 0.17, calc: () => 170 / 1000, note: 'relative Häufigkeit aller 1000' },
    { v: 0.09, calc: () => 1 / 11, note: 'größte Änderung durch den 11. Wurf' },
    { v: 0.0001, calc: () => 1 / 10001, note: 'größte Änderung nach 10 000 Würfen' },
    { v: 0.04, calc: () => Math.sqrt(5 / 36 / 100), note: 'Standardabweichung von h, n = 100' },
    { v: 0.004, calc: () => Math.sqrt(5 / 36 / 10000), note: 'Standardabweichung von h, n = 10 000' },
    { v: 4, calc: () => Math.sqrt(100 * 5 / 36), note: 'Standardabweichung der Anzahl, n = 100' },
    { v: 37, calc: () => Math.sqrt(10000 * 5 / 36), note: 'Standardabweichung der Anzahl, n = 10 000' }
  ]
});
