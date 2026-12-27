/* P-D10 · Wissen: Umfrage und Konfidenzintervall */
Lab.deep({
  id: 'P-D10',
  lead: {
    de: 'Eine Umfrage liefert nie den wahren Wert, nur einen in der Nähe. Ein [[konfidenzintervall]] sagt ehrlich, wie nah. Es gibt statt einer einzelnen Zahl einen Bereich an.',
    zh: '一次调查给不出真实值，只能给出附近的值。[[konfidenzintervall]]如实说明有多近：它给出的不是一个数，而是一个范围。',
    en: 'A poll never gives the true value, only one nearby. A [[konfidenzintervall]] says honestly how near. Instead of a single number it gives a range.'
  },
  seen: {
    de: 'In einer Stadt wollte man wissen, welcher Anteil p für eine neue Straßenbahn ist. Bei der ersten Umfrage sagten 37 von 100 Personen Ja. Das 95-%-Intervall reichte von 0,275 bis 0,465.\n\nMit mehr Befragten wurden die Intervalle schmaler:\n\n<table><tr><th>Befragte n</th><th>90 %</th><th>95 %</th><th>99 %</th></tr><tr><td>100</td><td>± 0,081</td><td>± 0,096</td><td>± 0,126</td></tr><tr><td>400</td><td>± 0,040</td><td>± 0,048</td><td>± 0,063</td></tr><tr><td>1600</td><td>± 0,020</td><td>± 0,024</td><td>± 0,032</td></tr></table>\n\nDie Tabelle gilt für h = 0,4. Dann standen 40 Umfragen übereinander. Als die grüne Wand den wahren Anteil p = 0,4 zeigte, waren einige Intervalle rot: Sie hatten p verfehlt. Bei 95 % Sicherheit waren es in den ersten sechs Durchgängen 11 von 240, also 4,6 %.',
    zh: '一座城市想知道有多大比例 p 的人赞成修新电车。第一次调查中，100 人里有 37 人说“是”。95 % 区间从 0.275 到 0.465。\n\n人数越多，区间越窄：\n\n<table><tr><th>人数 n</th><th>90 %</th><th>95 %</th><th>99 %</th></tr><tr><td>100</td><td>± 0.081</td><td>± 0.096</td><td>± 0.126</td></tr><tr><td>400</td><td>± 0.040</td><td>± 0.048</td><td>± 0.063</td></tr><tr><td>1600</td><td>± 0.020</td><td>± 0.024</td><td>± 0.032</td></tr></table>\n\n表中的值按 h = 0.4 计算。然后 40 次调查叠在一起。绿色的板标出真实比例 p = 0.4 以后，有些区间变红：它们没有包含 p。95 % 的置信水平下，前六轮中 240 个里有 11 个，即 4.6 %。',
    en: 'In a city people wanted to know what share p is in favour of a new tram. In the first poll 37 of 100 people said yes. The 95 % interval ranged from 0.275 to 0.465.\n\nWith more people the intervals became narrower:\n\n<table><tr><th>people asked n</th><th>90 %</th><th>95 %</th><th>99 %</th></tr><tr><td>100</td><td>± 0.081</td><td>± 0.096</td><td>± 0.126</td></tr><tr><td>400</td><td>± 0.040</td><td>± 0.048</td><td>± 0.063</td></tr><tr><td>1600</td><td>± 0.020</td><td>± 0.024</td><td>± 0.032</td></tr></table>\n\nThe table holds for h = 0.4. Then 40 polls stood one above the other. When the green wall showed the true share p = 0.4, some intervals were red: they had missed p. At the 95 % level it was 11 of 240 in the first six rounds, that is 4.6 %.'
  },
  why: {
    de: '**Warum ist h nicht einfach p?** Wen man fragt, entscheidet der Zufall. Sind 40 % der Stadt dafür, können unter 100 Befragten trotzdem 37 oder 45 dafür sein. Das ist kein Fehler der Umfrage. Es ist dasselbe wie beim Werfen von 100 Münzen: Man erwartet 50-mal Kopf und bekommt meist etwas daneben.\n\n**Wie weit liegt h daneben?** Die Zahl der Ja-Stimmen ist binomialverteilt. Ihre Standardabweichung ist √(n·p·(1 − p)). Teilt man durch n, erhält man die Standardabweichung des Anteils: √(p(1 − p)/n). Für p = 0,4 und n = 100 sind das 0,049. Bei großem n sieht die Verteilung von h aus wie eine Glockenkurve, und dort liegen 95 % aller Werte höchstens 1,96 Standardabweichungen von der Mitte entfernt.\n\n**Wie kommt man von h zurück zu p?** Hier hilft ein einfacher Gedanke. Liegt h höchstens 0,096 von p entfernt, dann liegt auch p höchstens 0,096 von h entfernt. Also legt man den Abstand um h herum. In 95 % aller Fälle fängt man p damit ein. Weil man p in der Wurzel nicht kennt, setzt man dort h ein. Bei großem n macht das kaum etwas aus.\n\n**Ein Vergleich:** Du wirfst Ringe nach einem Pflock, den du nicht sehen kannst. Der Pflock ist p, er bewegt sich nicht. Der Ring ist das Intervall, und er landet jedes Mal ein wenig anders. Ein großer Ring trifft öfter, sagt dir aber weniger genau, wo der Pflock steht. Nach dem Wurf liegt der Ring entweder um den Pflock oder nicht. „95 %“ sagt etwas über deine Wurftechnik, nicht über diesen einen Ring.\n\n**Warum halbiert erst die vierfache Zahl die Breite?** In der Formel steht n unter der Wurzel. √4 ist 2. Die Zufälle gleichen sich bei größeren Stichproben zwar aus, aber immer langsamer. Von 100 auf 400 Befragte lohnt es sich sehr, von 10 000 auf 40 000 kaum noch.\n\n**Kommt es auf die Größe der Stadt an?** Erstaunlicherweise fast nicht. Ob 100 000 oder 80 Millionen Menschen dort leben, 1000 zufällig Befragte liefern dieselbe Genauigkeit. Auch bei der Suppe reicht ein Löffel, egal wie groß der Topf ist, wenn gut umgerührt wurde.',
    zh: '**为什么 h 不直接等于 p？** 问到谁，由偶然决定。即使全城有 40 % 的人赞成，100 名受访者里也可能有 37 人或 45 人赞成。这不是调查出了错。就像抛 100 枚硬币：预计 50 次正面，但结果多半会差一点。\n\n**h 会差多远？** 说“是”的人数服从二项分布，标准差是 √(n·p·(1 − p))。除以 n，得到比例的标准差：√(p(1 − p)/n)。p = 0.4、n = 100 时是 0.049。n 很大时，h 的分布看起来像钟形曲线，其中 95 % 的值离中心不超过 1.96 个标准差。\n\n**怎样从 h 回到 p？** 有个简单的想法。如果 h 离 p 不超过 0.096，那么 p 离 h 也不超过 0.096。所以把这段距离放在 h 的两边，95 % 的情况下就能把 p 圈进来。根号里的 p 不知道，就用 h 代替。n 很大时，几乎没有影响。\n\n**打个比方：** 你向一根看不见的木桩抛圈。木桩是 p，它不动。圈就是区间，每次落点都略有不同。大圈更容易套中，却不能准确告诉你木桩在哪里。抛完以后，圈要么套住了木桩，要么没有。“95 %”说的是你的抛圈技术，而不是这一个圈。\n\n**为什么人数要四倍，宽度才减半？** 公式里 n 在根号下，√4 是 2。样本越大，偶然的起伏越能互相抵消，但越来越慢。从 100 人增加到 400 人很值得，从 10 000 人增加到 40 000 人就不太值得了。\n\n**与城市的大小有关吗？** 令人惊讶的是，几乎无关。无论那里住着 100 000 人还是 8000 万人，随机询问 1000 人得到的精度都一样。就像喝汤，只要搅匀了，不管锅多大，一勺就够。',
    en: '**Why is h not simply p?** Chance decides whom you ask. If 40 % of the city are in favour, there can still be 37 or 45 in favour among 100 people asked. That is not a fault of the poll. It is the same as tossing 100 coins: you expect 50 heads and usually get something a little off.\n\n**How far off is h?** The number of yes votes has a binomial distribution. Its standard deviation is √(n·p·(1 − p)). Dividing by n gives the standard deviation of the share: √(p(1 − p)/n). For p = 0.4 and n = 100 that is 0.049. For large n the distribution of h looks like a bell curve, and there 95 % of all values lie at most 1.96 standard deviations from the middle.\n\n**How do you get back from h to p?** A simple thought helps here. If h is at most 0.096 away from p, then p is also at most 0.096 away from h. So you put this distance around h. In 95 % of all cases you catch p with it. Because you do not know the p under the root, you put in h there. For large n this makes hardly any difference.\n\n**A comparison:** you throw rings at a peg you cannot see. The peg is p, it does not move. The ring is the interval, and it lands a little differently each time. A large ring hits more often, but it tells you less precisely where the peg stands. After the throw the ring either lies around the peg or it does not. "95 %" says something about your throwing technique, not about this one ring.\n\n**Why does it take four times the number to halve the width?** In the formula n is under the root. √4 is 2. In larger samples the chance effects do even out, but more and more slowly. Going from 100 to 400 people is well worth it, going from 10,000 to 40,000 hardly.\n\n**Does the size of the city matter?** Surprisingly, almost not at all. Whether 100,000 or 80 million people live there, 1000 people asked at random give the same precision. With the soup, too, a spoonful is enough, however large the pot, if it has been stirred well.'
  },
  formula: {
    intro: { de: 'Näherungsformel für das Konfidenzintervall eines Anteils:', zh: '比例的置信区间的近似公式：', en: 'Approximate formula for the confidence interval of a share:' },
    eq: 'h − c · √(h(1 − h)/n)  ≤  p  ≤  h + c · √(h(1 − h)/n)',
    read: {
      de: 'p liegt zwischen h minus und h plus c mal Wurzel aus h mal eins minus h durch n.',
      zh: 'p 在 h 减去和加上 c 乘以根号下 h(1 − h)/n 之间。',
      en: 'p lies between h minus and h plus c times the root of h times one minus h over n.'
    },
    symbols: [
      ['h', { de: 'Anteil in der Stichprobe', zh: '样本中的比例', en: 'share in the sample' }],
      ['p', { de: 'unbekannter wahrer Anteil', zh: '未知的真实比例', en: 'unknown true share' }],
      ['n', { de: 'Umfang der Stichprobe', zh: '样本容量', en: 'size of the sample' }],
      ['c', { de: '1,645 für 90 %, 1,96 für 95 %, 2,576 für 99 %', zh: '90 % 时 1.645，95 % 时 1.96，99 % 时 2.576', en: '1.645 for 90 %, 1.96 for 95 %, 2.576 for 99 %' }]
    ],
    example: {
      de: 'Vor einer Wahl geben 340 von 1000 zufällig Befragten an, Partei A zu wählen.\n\n1. h = 340 / 1000 = 0,34.\n\n2. √(0,34 · 0,66 / 1000) ≈ 0,0150.\n\n3. 1,96 · 0,0150 ≈ 0,029. Das 95-%-Intervall reicht von **0,311 bis 0,369**.\n\n4. Partei B kommt in derselben Umfrage auf 0,35. Die Intervalle überlappen sich stark. Aus dieser Umfrage lässt sich also nicht sicher sagen, wer vorn liegt.',
      zh: '选举前，随机询问 1000 人，其中 340 人说会选 A 党。\n\n1. h = 340 / 1000 = 0.34。\n\n2. √(0.34 · 0.66 / 1000) ≈ 0.0150。\n\n3. 1.96 · 0.0150 ≈ 0.029。95 % 区间从 **0.311 到 0.369**。\n\n4. 同一次调查中 B 党得到 0.35。两个区间大部分重叠。所以从这次调查不能可靠地判断谁领先。',
      en: 'Before an election 340 of 1000 people asked at random say they will vote for party A.\n\n1. h = 340 / 1000 = 0.34.\n\n2. √(0.34 · 0.66 / 1000) ≈ 0.0150.\n\n3. 1.96 · 0.0150 ≈ 0.029. The 95 % interval ranges from **0.311 to 0.369**.\n\n4. Party B gets 0.35 in the same poll. The intervals overlap strongly. So from this poll you cannot say reliably who is ahead.'
    },
    deeper: {
      de: 'Man kann auch vorher planen, wie viele Personen man braucht. Für eine halbe Breite e muss n ≥ c² · h(1 − h) / e² sein. Kennt man h noch gar nicht, nimmt man den ungünstigsten Fall h = 0,5, denn dort ist h(1 − h) am größten. Für e = 0,01 und 95 % ergibt das n = 1,96² · 0,25 / 0,0001 = 9604. Für e = 0,03 genügen 1068. Das erklärt, warum viele Umfragen etwa 1000 Personen befragen.\n\nBei kleinem n oder bei h nahe 0 oder 1 ist die Formel ungenau, die Glockenkurve passt dann schlecht. Sagen 0 von 20 Personen Ja, käme das Intervall „0 ± 0“ heraus. Das ist offensichtlich Unsinn. Für solche Fälle gibt es bessere, etwas längere Formeln.',
      zh: '也可以事先规划需要多少人。要使半宽为 e，必须 n ≥ c² · h(1 − h) / e²。如果还不知道 h，就取最不利的情况 h = 0.5，因为那里 h(1 − h) 最大。e = 0.01、95 % 时，n = 1.96² · 0.25 / 0.0001 = 9604。e = 0.03 时，1068 人就够了。所以许多调查大约询问 1000 人。\n\nn 很小，或者 h 接近 0 或 1 时，这个公式不准确，因为钟形曲线不太合适。如果 20 人中有 0 人说“是”，算出的区间就是“0 ± 0”，这显然没有道理。对这种情况，有更好但稍长的公式。',
      en: 'You can also plan beforehand how many people you need. For half the width e, n must be ≥ c² · h(1 − h) / e². If you do not know h at all yet, you take the worst case h = 0.5, because h(1 − h) is largest there. For e = 0.01 and 95 % this gives n = 1.96² · 0.25 / 0.0001 = 9604. For e = 0.03, 1068 are enough. This explains why many polls ask about 1000 people.\n\nFor small n or for h near 0 or 1 the formula is inaccurate, because the bell curve does not fit well then. If 0 of 20 people say yes, you would get the interval "0 ± 0". That is obviously nonsense. For such cases there are better, slightly longer formulas.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„p liegt mit 95 % Wahrscheinlichkeit in genau diesem Intervall.“',
        zh: '“p 有 95 % 的概率落在这个区间里。”',
        en: '"p lies in exactly this interval with a probability of 95 %."'
      },
      fix: {
        de: 'p ist eine feste Zahl, sie schwankt nicht. Der Zufall steckt im Intervall. Deshalb gehört die Wahrscheinlichkeit zum Verfahren und nicht zum fertigen Ergebnis.',
        zh: 'p 是固定的数，不会变动。随机的是区间。所以这个概率属于方法，而不属于已经得到的结果。',
        en: 'p is a fixed number, it does not vary. Chance is in the interval. That is why the probability belongs to the method and not to the finished result.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Befragte halbieren die Breite.“', zh: '“人数加倍，宽度减半。”', en: '"Twice as many people halve the width."' },
      fix: {
        de: 'Doppelt so viele verkleinern sie nur auf das 1/√2-fache, also auf etwa 71 %. Zum Halbieren braucht man viermal so viele.',
        zh: '人数加倍只能使宽度变成 1/√2 倍，约 71 %。要减半需要四倍的人数。',
        en: 'Twice as many reduce it only by the factor 1/√2, that is to about 71 %. To halve it you need four times as many.'
      }
    },
    {
      claim: { de: '„Mit genug Befragten wird jede Umfrage richtig.“', zh: '“只要人数够多，任何调查都准确。”', en: '"With enough people every poll becomes right."' },
      fix: {
        de: 'Nur wenn zufällig ausgewählt wurde. Wer nur in der Straßenbahn fragt, bekommt auch mit 100 000 Antworten ein falsches Bild.',
        zh: '只有随机选人时才对。只在电车上问，即使有 100 000 个回答，得到的也是错误的印象。',
        en: 'Only if they were chosen at random. If you ask only on the tram, you get a wrong picture even with 100,000 answers.'
      }
    }
  ],
  life: {
    de: 'Vor Wahlen stehen Konfidenzintervalle als „Fehlerbereich“ unter den Balken. Sie erklären, warum sich Parteien von einer Woche zur nächsten um ein oder zwei Punkte verschieben, ohne dass sich etwas geändert hat.\n\nIn der Medizin prüft man, ob ein neues Mittel besser wirkt. Liegt das ganze Intervall für den Unterschied über null, ist das ein gutes Zeichen. Schließt es die Null ein, bleibt die Frage offen. In Fabriken nimmt man Stichproben, um den Anteil defekter Teile zu schätzen, denn manche Prüfungen zerstören das Teil.\n\n1936 befragte eine amerikanische Zeitschrift mehr als zwei Millionen Menschen und sagte trotzdem den falschen Präsidenten voraus. Die Adressen stammten zum großen Teil aus Listen von Auto- und Telefonbesitzern, und das waren damals eher reiche Leute. Der Zufall fehlte, da half auch die riesige Zahl nichts.\n\nIn der nächsten Lektion **Warten auf den Bus: Wahrscheinlichkeit als Fläche** geht es um Zufallsgrößen, die jeden Wert zwischen zwei Zahlen annehmen können.',
    zh: '选举前，置信区间会作为“误差范围”标在柱形下面。它解释了为什么各党的支持率每周会变动一两个百分点，而实际上什么也没变。\n\n在医学中，人们检验新药是否更有效。如果差别的整个区间都在零以上，就是好迹象。如果区间包含零，问题就没有定论。在工厂里，人们抽样估计次品的比例，因为有些检验会毁坏零件。\n\n1936 年，一家美国杂志调查了两百多万人，却仍然预测错了总统。地址大多来自汽车和电话用户的名单，而当时拥有这些的多是有钱人。没有随机性，人数再多也没有用。\n\n在下一课**等公交车：概率就是面积**中，要讲的是可以取两个数之间任何值的随机变量。',
    en: 'Before elections confidence intervals appear as the "margin of error" below the bars. They explain why parties shift by one or two points from one week to the next although nothing has changed.\n\nIn medicine people test whether a new drug works better. If the whole interval for the difference lies above zero, that is a good sign. If it includes zero, the question stays open. In factories samples are taken to estimate the share of defective parts, because some tests destroy the part.\n\nIn 1936 an American magazine polled more than two million people and still predicted the wrong president. The addresses came largely from lists of car and telephone owners, and at that time those were mostly rich people. The random choice was missing, so even the huge number did not help.\n\nIn the next lesson, **Waiting for the bus: probability as area**, you meet random variables that can take any value between two numbers.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Umfragen haben denselben Anteil h. Umfrage A hat 900 Befragte, B hat 100. Wie verhalten sich die Breiten der 95-%-Intervalle?',
        zh: '两次调查的比例 h 相同。A 有 900 人，B 有 100 人。95 % 区间的宽度有什么关系？',
        en: 'Two polls have the same share h. Poll A has 900 people, B has 100. How do the widths of the 95 % intervals compare?'
      },
      options: [
        { de: 'A ist 9-mal so schmal wie B.', zh: 'A 的宽度是 B 的 1/9。', en: 'A is 9 times as narrow as B.' },
        { de: 'A ist 3-mal so schmal wie B.', zh: 'A 的宽度是 B 的 1/3。', en: 'A is 3 times as narrow as B.' },
        { de: 'Beide sind gleich breit.', zh: '一样宽。', en: 'Both are equally wide.' }
      ],
      answer: 1,
      explain: { de: '√900 / √100 = 30 / 10 = 3.', zh: '√900 / √100 = 30 / 10 = 3。', en: '√900 / √100 = 30 / 10 = 3.' }
    },
    {
      q: { de: 'Welche Änderung macht das Intervall breiter?', zh: '哪种改变会使区间变宽？', en: 'Which change makes the interval wider?' },
      options: [
        { de: '99 % statt 95 % Sicherheit', zh: '置信水平从 95 % 改为 99 %', en: '99 % instead of 95 % confidence' },
        { de: 'mehr Befragte bei gleichem h', zh: 'h 不变，人数增加', en: 'more people with the same h' },
        { de: '90 % statt 95 % Sicherheit', zh: '置信水平从 95 % 改为 90 %', en: '90 % instead of 95 % confidence' }
      ],
      answer: 0,
      explain: {
        de: 'Wer p öfter treffen will, braucht ein größeres Netz: c steigt von 1,96 auf 2,576.',
        zh: '想更常圈住 p，就需要更大的网：c 从 1.96 增加到 2.576。',
        en: 'If you want to catch p more often, you need a larger net: c rises from 1.96 to 2.576.'
      }
    },
    {
      q: {
        de: 'Eine Zeitung befragt 5000 Besucher ihrer eigenen Internetseite zur Beliebtheit der Zeitung. Was ist das größte Problem?',
        zh: '一家报纸在自己的网站上询问 5000 名访客是否喜欢这家报纸。最大的问题是什么？',
        en: 'A newspaper asks 5000 visitors of its own website how popular the newspaper is. What is the biggest problem?'
      },
      options: [
        { de: 'Es sind zu wenige.', zh: '人数太少。', en: 'There are too few.' },
        { de: '5000 ist keine Quadratzahl.', zh: '5000 不是平方数。', en: '5000 is not a square number.' },
        { de: 'Es ist keine zufällige Auswahl.', zh: '不是随机选取的。', en: 'It is not a random choice.' }
      ],
      answer: 2,
      explain: {
        de: 'Wer die Seite besucht, mag die Zeitung meist ohnehin. Das behebt keine noch so große Zahl.',
        zh: '访问这个网站的人多半本来就喜欢这家报纸。人数再多也解决不了。',
        en: 'People who visit the site mostly like the newspaper anyway. No number, however large, repairs that.'
      }
    }
  ],
  ledger: [
    { v: 0.275, calc: () => 0.37 - 1.96 * Math.sqrt(0.37 * 0.63 / 100), note: '' },
    { v: 0.465, calc: () => 0.37 + 1.96 * Math.sqrt(0.37 * 0.63 / 100), note: '' },
    { v: 0.081, calc: () => 1.645 * Math.sqrt(0.24 / 100), note: '' },
    { v: 0.096, calc: () => 1.96 * Math.sqrt(0.24 / 100), note: '' },
    { v: 0.126, calc: () => 2.576 * Math.sqrt(0.24 / 100), note: '' },
    { v: 0.04, calc: () => 1.645 * Math.sqrt(0.24 / 400), note: '' },
    { v: 0.048, calc: () => 1.96 * Math.sqrt(0.24 / 400), note: '' },
    { v: 0.063, calc: () => 2.576 * Math.sqrt(0.24 / 400), note: '' },
    { v: 0.02, calc: () => 1.645 * Math.sqrt(0.24 / 1600), note: '' },
    { v: 0.024, calc: () => 1.96 * Math.sqrt(0.24 / 1600), note: '' },
    { v: 0.032, calc: () => 2.576 * Math.sqrt(0.24 / 1600), note: '' },
    { v: 4.6, calc: () => 11 / 240 * 100, note: '' },
    { v: 240, calc: () => 6 * 40, note: '' },
    { v: 0.049, calc: () => Math.sqrt(0.24 / 100), note: '' },
    { v: 0.34, calc: () => 340 / 1000, note: '' },
    { v: 0.66, calc: () => 1 - 0.34, note: '' },
    { v: 0.015, calc: () => Math.sqrt(0.34 * 0.66 / 1000), note: '' },
    { v: 0.029, calc: () => 1.96 * Math.sqrt(0.34 * 0.66 / 1000), note: '' },
    { v: 0.311, calc: () => 0.34 - 1.96 * Math.sqrt(0.34 * 0.66 / 1000), note: '' },
    { v: 0.369, calc: () => 0.34 + 1.96 * Math.sqrt(0.34 * 0.66 / 1000), note: '' },
    { v: 9604, calc: () => 1.96 ** 2 * 0.25 / 0.0001, note: '' },
    { v: 1068, calc: () => Math.ceil(1.96 ** 2 * 0.25 / 0.0009), note: '' },
    { v: 71, calc: () => 100 / Math.sqrt(2), note: '' },
    { v: 0.37, calc: () => 37 / 100, note: '' },
    { v: 0.25, calc: () => 0.5 * 0.5, note: '' },
    { v: 30, calc: () => Math.sqrt(900), note: '' }
  ]
});
