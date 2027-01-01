/* MK-B14 · Wissen: Warum ab einer Grenze alles geht */
Lab.deep({
  id: 'MK-B14',
  lead: {
    de: 'Mit zwei teilerfremden Markenwerten fehlen nur endlich viele Beträge. Der Beweis sortiert alle Zahlen nach ihrem Rest und braucht für jede Sorte nur ein einziges Beispiel.',
    zh: '用两种互质的面值，只有有限个金额凑不出来。证明把所有的数按余数分类，每一类只需一个例子。',
    en: 'With two coprime stamp values only finitely many amounts are missing. The proof sorts all numbers by their remainder and needs just a single example for each kind.'
  },
  seen: {
    de: '<table><tr><th>Marken</th><th>unmögliche Beträge</th><th>größter</th><th>Anzahl</th></tr><tr><td>3 und 5</td><td>1, 2, 4, 7</td><td>7</td><td>4</td></tr><tr><td>4 und 7</td><td>1, 2, 3, 5, 6, 9, 10, 13, 17</td><td>17</td><td>9</td></tr><tr><td>4 und 6</td><td>2 und alle ungeraden</td><td>keiner</td><td>unendlich viele</td></tr></table>',
    zh: '<table><tr><th>面值</th><th>凑不出的金额</th><th>最大</th><th>个数</th></tr><tr><td>3 和 5</td><td>1、2、4、7</td><td>7</td><td>4</td></tr><tr><td>4 和 7</td><td>1、2、3、5、6、9、10、13、17</td><td>17</td><td>9</td></tr><tr><td>4 和 6</td><td>2 和所有奇数</td><td>没有</td><td>无穷多</td></tr></table>',
    en: '<table><tr><th>stamps</th><th>impossible amounts</th><th>largest</th><th>number</th></tr><tr><td>3 and 5</td><td>1, 2, 4, 7</td><td>7</td><td>4</td></tr><tr><td>4 and 7</td><td>1, 2, 3, 5, 6, 9, 10, 13, 17</td><td>17</td><td>9</td></tr><tr><td>4 and 6</td><td>2 and all odd ones</td><td>none</td><td>infinitely many</td></tr></table>'
  },
  why: {
    de: '**Warum sortiert man die Zahlen in Spalten?** Bei Marken zu 3 ist jeder Betrag, der um 3 größer ist als ein möglicher, wieder möglich. Die Zahlen mit gleichem Rest bei 3 bilden eine Kette: 2, 5, 8, 11 … Ist ein Glied möglich, sind es alle späteren. Es genügt also, in jeder Kette das **erste** mögliche Glied zu finden.\n\n**Welche Glieder sind die ersten?** Mit Fünfermarken allein erreicht man 0, 5, 10. Diese drei Zahlen haben bei 3 die Reste 0, 2 und 1. Jede Kette ist also genau einmal vertreten. Mehr als zwei Fünfermarken braucht man nie, denn drei Fünfer sind so viel wie fünf Dreier.\n\n**Warum gibt es vor dem ersten Glied keine Lösung?** In der Kette 1, 4, 7, 10 liegt zuerst die 10. Wäre 7 möglich, bräuchte man eine Anzahl von Fünfern mit dem Rest 1. Die kleinste solche Summe ist 10, und die ist schon zu groß.\n\n**Was geht bei 4 und 6 schief?** 6, 12, 18 haben bei 4 nur die Reste 2 und 0. Die Ketten mit Rest 1 und 3 werden nie getroffen. Der Grund ist der gemeinsame Teiler 2: Jede Summe aus 4 und 6 ist gerade.\n\n**Warum treffen teilerfremde Zahlen jede Kette?** Nimm 4 und 7. Hätten zwei der Zahlen 0, 7, 14, 21 denselben Rest bei 4, wäre ihr Unterschied durch 4 teilbar. Der Unterschied ist 7, 14 oder 21. Weil 4 und 7 keinen Teiler gemeinsam haben, müsste 4 schon 1, 2 oder 3 teilen. Das geht nicht. Vier Zahlen mit vier verschiedenen Resten füllen alle vier Ketten.\n\n**Wie heißt die größte Lücke allgemein?** Die Kette, die zuletzt drankommt, beginnt bei (a − 1) · b. Das Glied davor ist um a kleiner: a · b − b − a.\n\n**Wie findet man für einen großen Betrag schnell eine Lösung?** Nimm 101 mit Marken zu 3 und 5. Der Rest bei 3 ist 2. In dieser Kette liegt die 5 als erste. Also nimmst du eine Fünfermarke, und 96 bleiben übrig. Das sind 32 Dreiermarken. Man probiert nicht herum, sondern schaut nur auf den Rest.\n\n**Musterlösung für 3 und 5.** „8 = 3 + 5, 9 = 3 · 3, 10 = 2 · 5. Jede größere Zahl entsteht aus einer dieser drei, indem man passend oft 3 addiert. Also sind alle Beträge ab 8 möglich. 7 ist nicht möglich, denn weder 7 noch 7 − 5 = 2 ist durch 3 teilbar.“',
    zh: '**为什么把数排成列？** 有面值 3 的邮票时，比可行金额大 3 的金额也可行。除以 3 余数相同的数连成一条链：2、5、8、11……只要有一环可行，后面的都可行。所以每条链只需找到**第一个**可行的数。\n\n**第一个可行的是哪些？** 只用面值 5 可以得到 0、5、10。这三个数除以 3 的余数是 0、2、1，每条链恰好出现一次。5 的邮票永远不需要超过两张，因为三张 5 等于五张 3。\n\n**为什么第一个之前没有解？** 在链 1、4、7、10 里，最先可行的是 10。如果 7 可行，就需要若干张 5，其总和除以 3 余 1。这样的最小总和是 10，已经太大了。\n\n**4 和 6 哪里出了问题？** 6、12、18 除以 4 只余 2 或 0，余 1 和余 3 的链永远碰不到。原因是公因数 2：4 和 6 组成的和都是偶数。\n\n**为什么互质的数能碰到每条链？** 取 4 和 7。如果 0、7、14、21 中有两个数除以 4 余数相同，它们的差就能被 4 整除。差是 7、14 或 21。因为 4 和 7 没有公因数，4 就必须整除 1、2 或 3，这不可能。四个数有四个不同的余数，正好填满四条链。\n\n**最大的缺口一般是多少？** 最后才可行的那条链从 (a − 1) × b 开始，它的前一环小 a：a × b − b − a。\n\n**金额很大时怎样快速找到凑法？** 用面值 3 和 5 凑 101。除以 3 余 2，这条链里最先可行的是 5。所以用一张 5，还剩 96，正好 32 张 3。不用乱试，只看余数。\n\n**3 和 5 的标准解答。** “8 = 3 + 5，9 = 3 × 3，10 = 2 × 5。更大的每个数都可由这三个之一加上若干个 3 得到，所以从 8 起所有金额都可行。7 不行，因为 7 和 7 − 5 = 2 都不能被 3 整除。”',
    en: '**Why do you sort the numbers into columns?** With stamps of 3, every amount that is 3 larger than a possible one is possible again. The numbers with the same remainder for 3 form a chain: 2, 5, 8, 11 … If one link is possible, all later ones are. So it is enough to find the **first** possible link in every chain.\n\n**Which links are the first ones?** With stamps of five alone you reach 0, 5, 10. These three numbers have the remainders 0, 2 and 1 for 3. So every chain is represented exactly once. You never need more than two stamps of five, because three fives are as much as five threes.\n\n**Why is there no solution before the first link?** In the chain 1, 4, 7, 10 the 10 comes first. If 7 were possible, you would need a number of fives with the remainder 1. The smallest such sum is 10, and that is already too large.\n\n**What goes wrong with 4 and 6?** 6, 12, 18 have only the remainders 2 and 0 for 4. The chains with remainder 1 and 3 are never hit. The reason is the common divisor 2: every sum of 4 and 6 is even.\n\n**Why do coprime numbers hit every chain?** Take 4 and 7. If two of the numbers 0, 7, 14, 21 had the same remainder for 4, their difference would be divisible by 4. The difference is 7, 14 or 21. Because 4 and 7 have no common divisor, 4 would have to divide 1, 2 or 3. That is impossible. Four numbers with four different remainders fill all four chains.\n\n**What is the largest gap in general?** The chain that comes last begins at (a − 1) · b. The link before it is smaller by a: a · b − b − a.\n\n**How do you quickly find a solution for a large amount?** Take 101 with stamps of 3 and 5. The remainder for 3 is 2. In this chain the 5 comes first. So you take one stamp of five, and 96 are left. That makes 32 stamps of three. You do not try around but only look at the remainder.\n\n**Model solution for 3 and 5.** “8 = 3 + 5, 9 = 3 · 3, 10 = 2 · 5. Every larger number arises from one of these three by adding 3 often enough. So all amounts from 8 on are possible. 7 is not possible, because neither 7 nor 7 − 5 = 2 is divisible by 3.”'
  },
  formula: {
    intro: { de: 'Für zwei teilerfremde Werte a und b, beide größer als 1:', zh: '两个互质且都大于 1 的面值 a 和 b：', en: 'For two coprime values a and b, both larger than 1:' },
    eq: { de: 'größter unmöglicher Betrag = a · b − a − b', zh: '凑不出的最大金额 = a × b − a − b', en: 'largest impossible amount = a · b − a − b' },
    read: { de: 'Produkt minus Summe.', zh: '积减去和。', en: 'Product minus sum.' },
    symbols: [['a, b', { de: 'die beiden Markenwerte', zh: '两种邮票面值', en: 'the two stamp values' }]],
    example: { de: '5 und 8: 40 − 13 = 27.', zh: '5 和 8：40 − 13 = 27。', en: '5 and 8: 40 − 13 = 27.' },
    deeper: {
      de: 'Die Anzahl der unmöglichen Beträge ist genau die Hälfte von (a − 1) · (b − 1). Bei 4 und 7 sind es 3 · 6 : 2 = 9. Für **drei** verschiedene Werte gibt es keine so einfache Formel.',
      zh: '凑不出的金额个数正好是 (a − 1) × (b − 1) 的一半。4 和 7 时是 3 × 6 ÷ 2 = 9。对**三种**不同的面值，就没有这么简单的公式了。',
      en: 'The number of impossible amounts is exactly half of (a − 1) · (b − 1). For 4 and 7 this is 3 · 6 : 2 = 9. For **three** different values there is no such simple formula.'
    }
  },
  mistakes: [
    {
      claim: { de: '„8 bis 20 habe ich geprüft, also geht ab 8 alles.“', zh: '“8 到 20 我都检查过了，所以从 8 起全都行。”', en: '“I have checked 8 to 20, so everything from 8 on works.”' },
      fix: {
        de: 'Die Prüfung allein reicht nicht. Der Satz „immer + 3“ macht daraus einen Beweis.',
        zh: '光检查还不够。加上“总能 +3”这句话，才成为证明。',
        en: 'The check alone is not enough. The sentence “always + 3” turns it into a proof.'
      }
    },
    {
      claim: { de: '„Die Formel gilt auch für 4 und 6.“', zh: '“公式对 4 和 6 也成立。”', en: '“The formula holds for 4 and 6 too.”' },
      fix: {
        de: '4 · 6 − 4 − 6 = 14 ist sogar möglich: 4 + 4 + 6. Ohne „teilerfremd“ ist die Formel falsch.',
        zh: '4 × 6 − 4 − 6 = 14 甚至可以凑出：4 + 4 + 6。不互质，公式就是错的。',
        en: '4 · 6 − 4 − 6 = 14 is even possible: 4 + 4 + 6. Without “coprime” the formula is wrong.'
      }
    },
    {
      claim: { de: '„Für jeden Betrag gibt es nur eine Lösung.“', zh: '“每个金额只有一种凑法。”', en: '“There is only one solution for every amount.”' },
      fix: {
        de: '15 geht mit fünf Dreiern und auch mit drei Fünfern. Ab a · b kann es mehrere geben.',
        zh: '15 可以是五张 3，也可以是三张 5。从 a × b 起可能有多种。',
        en: '15 works as five threes and as three fives. From a · b on there can be several.'
      }
    }
  ],
  life: {
    de: '**Packungsgrößen:** Gibt es Brötchen nur in Tüten zu 4 und zu 7, kann man nicht genau 17 kaufen, aber jede größere Zahl.\n\n**Punkte beim Sport:** Wo es nur 3 oder 5 Punkte auf einmal gäbe, wären die Endstände 1, 2, 4 und 7 unmöglich.\n\n**Zum Ausprobieren:** Miss mit zwei Stäben von 5 cm und 7 cm Länge Strecken ab. Wenn du Stäbe nur aneinanderlegst: Welche Längen fehlen?\n\n**Aufgabe zum Weiterdenken:** Diesmal darf auch Wechselgeld herausgegeben werden. Welche Beträge sind mit Münzen zu 4 und 7 dann möglich? (Tipp: 2 · 4 − 7 = 1.)',
    zh: '**包装规格：** 如果小面包只有 4 个一袋和 7 个一袋，就不能正好买 17 个，但更大的数都行。\n\n**比赛得分：** 如果每次只能得 3 分或 5 分，最后得分就不可能是 1、2、4 和 7。\n\n**动手试试：** 用 5 厘米和 7 厘米的两种小棒量长度。如果只能首尾相接，哪些长度量不出？\n\n**思考题：** 这次可以找零。用面值 4 和 7 的硬币，能付哪些金额？（提示：2 × 4 − 7 = 1。）',
    en: '**Pack sizes:** if rolls come only in bags of 4 and of 7, you cannot buy exactly 17, but every larger number.\n\n**Points in sport:** where there were only 3 or 5 points at a time, the final scores 1, 2, 4 and 7 would be impossible.\n\n**Try it out:** measure lengths with two kinds of stick, 5 cm and 7 cm long. If you only lay sticks end to end: which lengths are missing?\n\n**A problem to think about:** this time change may be given too. Which amounts are then possible with coins of 4 and 7? (Hint: 2 · 4 − 7 = 1.)'
  },
  quiz: [
    {
      q: {
        de: 'Marken zu 2 und 9: Welcher Betrag ist der größte unmögliche?',
        zh: '面值 2 和 9 的邮票：凑不出的最大金额是多少？',
        en: 'Stamps of 2 and 9: which amount is the largest impossible one?'
      },
      options: [{ de: '16', zh: '16', en: '16' }, { de: '11', zh: '11', en: '11' }, { de: '7', zh: '7', en: '7' }],
      answer: 2,
      explain: {
        de: '2 · 9 − 2 − 9 = 7. Alle ungeraden ab 9 gehen mit einer Neunermarke.',
        zh: '2 × 9 − 2 − 9 = 7。从 9 起的奇数，用一张 9 就行。',
        en: '2 · 9 − 2 − 9 = 7. All odd ones from 9 on work with one stamp of nine.'
      }
    },
    {
      q: {
        de: 'Wie viele verschiedene Arten gibt es, mit Marken zu 3 und 5 den Betrag 30 zu kleben?',
        zh: '用面值 3 和 5 的邮票贴出 30，有几种不同的方法？',
        en: 'In how many different ways can you make the amount 30 with stamps of 3 and 5?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }, { de: '1', zh: '1', en: '1' }],
      answer: 0,
      explain: {
        de: '0, 3 oder 6 Fünfermarken. Der Rest 30, 15 oder 0 ist jeweils durch 3 teilbar.',
        zh: '用 0、3 或 6 张 5。剩下的 30、15 或 0 都能被 3 整除。',
        en: '0, 3 or 6 stamps of five. The rest 30, 15 or 0 is divisible by 3 each time.'
      }
    },
    {
      q: {
        de: 'Zwei Markenwerte sollen alle Beträge ab einer Grenze ermöglichen. Welches Paar taugt?',
        zh: '两种面值要使某个界限以上的所有金额都可行。哪一对可以？',
        en: 'Two stamp values are to make all amounts from some limit on possible. Which pair is suitable?'
      },
      options: [{ de: '9 und 15', zh: '9 和 15', en: '9 and 15' }, { de: '8 und 15', zh: '8 和 15', en: '8 and 15' }, { de: '10 und 15', zh: '10 和 15', en: '10 and 15' }],
      answer: 1,
      explain: { de: 'Nur 8 und 15 sind teilerfremd.', zh: '只有 8 和 15 互质。', en: 'Only 8 and 15 are coprime.' }
    }
  ],
  ledger: [
    { v: 32, calc: () => (101 - 5) / 3, note: '' },
    { v: 7, calc: () => 3 * 5 - 3 - 5, note: '' },
    { v: 17, calc: () => 4 * 7 - 4 - 7, note: '' },
    { v: 27, calc: () => 5 * 8 - 5 - 8, note: '' },
    { v: 9, calc: () => 3 * 6 / 2, note: '' },
    { v: 14, calc: () => 4 * 6 - 4 - 6, note: '' }
  ]
});
