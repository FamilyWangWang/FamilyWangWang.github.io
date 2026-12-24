/* P-C01 · Wissen: Ziehen ohne Zurücklegen / 不放回地摸球 / Drawing without replacement */
Lab.deep({
  id: 'P-C01',
  lead: {
    de: 'Beim [[ohne_zuruecklegen|Ziehen ohne Zurücklegen]] bleibt die gezogene Kugel draußen. Dadurch ändert sich der Inhalt der Urne, und die Wahrscheinlichkeiten für den 2. Zug hängen davon ab, was beim 1. Zug passiert ist. Die [[pfadregel|Pfadregel]] gilt trotzdem, du musst nur die passenden Äste nehmen.',
    zh: '[[ohne_zuruecklegen|不放回地摸]]时，摸出来的球留在外面。罐子里的球因此变了，第 2 次摸球的概率取决于第 1 次摸到了什么。[[pfadregel|路径乘法法则]]照样成立，只是要选对树枝。',
    en: 'In [[ohne_zuruecklegen|drawing without replacement]] the ball you have drawn stays out. This changes what is in the urn, and the probabilities for the 2nd draw depend on what happened in the 1st. The [[pfadregel|path rule]] still holds; you just have to take the right branches.'
  },
  seen: {
    de: `In der [[urne|Urne]] lagen 3 rote und 2 blaue Kugeln. Du hast zweimal nacheinander gezogen. Die erste Kugel kam in die Mulde 1 und blieb draußen, während die zweite aus den **4 übrigen** Kugeln gezogen und in die Mulde 2 gelegt wurde. Beide Kugeln blieben in den Mulden liegen und fehlten im Glas, bis der nächste Durchgang wieder mit allen 5 begann.

Zuerst solltest du vorhersagen, wie wahrscheinlich nach Rot noch einmal Rot ist. Nach einer roten Kugel liegen 2 rote und 2 blaue im Glas, also ist die Wahrscheinlichkeit 2/4 = 1/2.

Dann hast du mit **✋ Zweimal ziehen** einige Durchgänge gemacht und den Schalter **Wahrscheinlichkeiten an den Ästen** eingeschaltet. Das [[baumdiagramm|Baumdiagramm]] zeigt die Brüche gekürzt: an den ersten beiden Ästen 3/5 und 2/5, nach Rot zweimal 1/2, nach Blau 3/4 für Rot und 1/4 für Blau.

Danach hast du mit **× 100** oder **× 1000** auf mindestens 2000 Durchgänge erhöht und das Blatt **RR** angeklickt. Unter dem Baum steht, wie oft RR gemessen wurde, welcher Anteil das ist und daneben der berechnete Wert 3/10 = 0,3. Deine Zahlen sind zufällig. Zu erwarten ist ungefähr:

<table><tr><th>Pfad</th><th>Wahrscheinlichkeit</th><th>von 2000 Durchgängen etwa</th></tr><tr><td>RR (rot, rot)</td><td>3/10</td><td>600</td></tr><tr><td>RB (rot, blau)</td><td>3/10</td><td>600</td></tr><tr><td>BR (blau, rot)</td><td>3/10</td><td>600</td></tr><tr><td>BB (blau, blau)</td><td>1/10</td><td>200</td></tr></table>

Bei 2000 Durchgängen liegt der gemessene Anteil für RR meist zwischen 0,28 und 0,32. Er ist damit deutlich kleiner als 0,36, also als der Wert beim Ziehen **mit** Zurücklegen. Mit sehr wenigen Durchgängen könntest du diesen Unterschied kaum erkennen, weil der Zufall dann viel stärker schwankt. Erst viele Wiederholungen machen ihn sichtbar.`,
    zh: `[[urne|罐子]]里有 3 个红球和 2 个蓝球。你先后摸了两次。第一个球放进 1 号凹槽并留在外面，第二个球从**剩下的 4 个**球里摸出，放进 2 号凹槽。两个球留在凹槽里，罐子里就少了它们；到下一轮开始时，才又从全部 5 个球摸起。

先要预测：摸到红球后，再摸到红球的可能性有多大？拿走一个红球后，罐子里有 2 个红球和 2 个蓝球，所以概率是 2/4 = 1/2。

然后你用 **✋ 摸两次** 摸了几轮，并打开开关 **在树枝上标出概率**。[[baumdiagramm|树状图]]上显示的是约分后的分数：最前面两根树枝是 3/5 和 2/5；摸到红球之后两根都是 1/2；摸到蓝球之后，红是 3/4，蓝是 1/4。

接着你用 **× 100** 或 **× 1000** 把轮数增加到至少 2000，并点击叶子 **RR**。树下面会显示实测出现 RR 的次数和所占比例，旁边是计算值 3/10 = 0.3。你的数字是随机的，大致可以期望：

<table><tr><th>路径</th><th>概率</th><th>2000 轮中大约</th></tr><tr><td>RR（红，红）</td><td>3/10</td><td>600</td></tr><tr><td>RB（红，蓝）</td><td>3/10</td><td>600</td></tr><tr><td>BR（蓝，红）</td><td>3/10</td><td>600</td></tr><tr><td>BB（蓝，蓝）</td><td>1/10</td><td>200</td></tr></table>

做 2000 轮时，RR 的实测比例通常在 0.28 和 0.32 之间。这明显小于**有放回**时的 0.36。轮数很少时，偶然的起伏大得多，你几乎看不出这个差别。重复很多次才能看清楚。`,
    en: `The [[urne|urn]] held 3 red and 2 blue balls. You drew twice, one after the other. The first ball went into hollow 1 and stayed out while the second was drawn from the **remaining 4** balls and put into hollow 2. Both balls stayed in the hollows, missing from the jar, until the next run started again with all 5.

First you had to predict how likely red is again after red. After one red ball, 2 red and 2 blue balls are in the jar, so the probability is 2/4 = 1/2.

Then you made a few runs with **✋ Draw twice** and switched on **Probabilities on the branches**. The [[baumdiagramm|tree diagram]] shows the fractions reduced: 3/5 and 2/5 on the first two branches, 1/2 twice after red, and after blue 3/4 for red and 1/4 for blue.

Next you raised the count to at least 2000 runs with **× 100** or **× 1000** and clicked the leaf **RR**. Below the tree you read how often RR was measured, which share that is, and next to it the calculated value 3/10 = 0.3. Your numbers are random. You can expect roughly:

<table><tr><th>path</th><th>probability</th><th>out of 2000 runs about</th></tr><tr><td>RR (red, red)</td><td>3/10</td><td>600</td></tr><tr><td>RB (red, blue)</td><td>3/10</td><td>600</td></tr><tr><td>BR (blue, red)</td><td>3/10</td><td>600</td></tr><tr><td>BB (blue, blue)</td><td>1/10</td><td>200</td></tr></table>

With 2000 runs the measured share for RR usually lies between 0.28 and 0.32. So it is clearly smaller than 0.36, the value for drawing **with** replacement. With very few runs you could hardly see this difference, because chance then fluctuates much more. Only many repetitions make it visible.`
  },
  why: {
    de: `**Alle Paare abzählen.** Gib den Kugeln Nummern: R1, R2, R3, B1, B2. Für die erste Kugel gibt es 5 Möglichkeiten. Für die zweite bleiben jedes Mal nur 4, denn dieselbe Kugel kann nicht noch einmal kommen. Zusammen sind das 5 · 4 = 20 Paare mit Reihenfolge. Keine Kugel wird bevorzugt, also sind alle 20 Paare gleich wahrscheinlich. Jetzt musst du nur zählen:

<ul><li>RR: 3 erste und 2 zweite rote Kugeln, also 3 · 2 = 6 Paare</li><li>RB: 3 · 2 = 6 Paare</li><li>BR: 2 · 3 = 6 Paare</li><li>BB: 2 · 1 = 2 Paare</li></ul>

Zusammen 6 + 6 + 6 + 2 = 20, es fehlt nichts. Also ist P(RR) = 6/20 = 3/10.

**Warum darf man an den Ästen multiplizieren?** Stell dir sehr viele Durchgänge vor. In etwa 3/5 davon ist die erste Kugel rot. Von **diesen** Durchgängen liefert etwa die Hälfte wieder Rot, weil dann 2 von 4 Kugeln rot sind. Die Hälfte von 3/5 ist 3/10. Genau das rechnet die Pfadregel. Die zweite Zahl im Produkt ist dabei immer die Wahrscheinlichkeit **unter der Bedingung**, dass der erste Ast schon eingetreten ist.

**Vergleich aus dem Alltag:** In einer Tüte sind 5 Bonbons, 3 davon mit Erdbeergeschmack. Du nimmst blind eines und isst es. War es Erdbeere, sind für den nächsten Griff weniger Erdbeerbonbons da. Beim Zurücklegen wäre die Tüte dagegen jedes Mal wie neu.

**Mehrere Pfade zusammen.** „Verschiedene Farben“ heißt RB oder BR. Die beiden Pfade können nicht gleichzeitig eintreten, deshalb darfst du sie nach der [[summenregel|Summenregel]] addieren: 3/10 + 3/10 = 3/5. „Gleiche Farben“ ist das [[ereignis|Ereignis]] mit RR und BB: 3/10 + 1/10 = 2/5. Beide zusammen ergeben 1.

**Eine Überraschung.** Wie oft ist die zweite Kugel rot, wenn du die erste gar nicht anschaust? Dann zählen die Pfade RR und BR: 3/10 + 3/10 = 3/5. Das ist genauso groß wie beim 1. Zug. Der Grund: Jede der 5 Kugeln kann mit derselben Wahrscheinlichkeit an zweiter Stelle kommen. Erst wenn du die erste Farbe **kennst**, ändert sich die Einschätzung: auf 1/2 nach Rot und auf 3/4 nach Blau.`,
    zh: `**数出所有的球对。**给球编号：R1、R2、R3、B1、B2。第一个球有 5 种可能。第二个球每次只剩 4 种，因为同一个球不能再出现。合起来是 5 · 4 = 20 个有先后顺序的球对。没有哪个球受到偏爱，所以这 20 对出现的可能性相同。现在只要数一数：

<ul><li>RR：第一个红球 3 种，第二个红球 2 种，共 3 · 2 = 6 对</li><li>RB：3 · 2 = 6 对</li><li>BR：2 · 3 = 6 对</li><li>BB：2 · 1 = 2 对</li></ul>

合计 6 + 6 + 6 + 2 = 20，一个不漏。所以 P(RR) = 6/20 = 3/10。

**为什么可以沿着树枝相乘？**想象做很多很多轮。大约其中 3/5 的轮次第一个球是红的。在**这些**轮次里，大约一半又摸到红球，因为这时 4 个球中有 2 个是红的。3/5 的一半是 3/10。路径乘法法则算的正是这个。乘积里的第二个数，永远是在第一根树枝**已经发生的条件下**的概率。

**生活中的比方：**袋子里有 5 颗糖，其中 3 颗是草莓味。你闭眼拿一颗吃掉。如果是草莓味，下一次可拿的草莓糖就少了。要是放回去，袋子每次都像新的一样。

**几条路径合在一起。**“颜色不同”就是 RB 或 BR。这两条路径不可能同时发生，所以按[[summenregel|路径加法法则]]相加：3/10 + 3/10 = 3/5。“颜色相同”是包含 RR 和 BB 的[[ereignis|事件]]：3/10 + 1/10 = 2/5。两者加起来等于 1。

**一个意外。**如果根本不看第一个球，第二个球是红色的可能性有多大？这时要算路径 RR 和 BR：3/10 + 3/10 = 3/5。和第 1 次一样大。原因是：5 个球中的每一个排在第二位的可能性都相同。只有当你**知道**第一个球的颜色时，判断才会改变：摸到红球后是 1/2，摸到蓝球后是 3/4。`,
    en: `**Counting all pairs.** Give the balls numbers: R1, R2, R3, B1, B2. There are 5 possibilities for the first ball. For the second only 4 are left each time, because the same ball cannot come again. That makes 5 · 4 = 20 ordered pairs. No ball is favoured, so all 20 pairs are equally likely. Now you only have to count:

<ul><li>RR: 3 first and 2 second red balls, so 3 · 2 = 6 pairs</li><li>RB: 3 · 2 = 6 pairs</li><li>BR: 2 · 3 = 6 pairs</li><li>BB: 2 · 1 = 2 pairs</li></ul>

Together 6 + 6 + 6 + 2 = 20, nothing is missing. So P(RR) = 6/20 = 3/10.

**Why may you multiply along the branches?** Imagine very many runs. In about 3/5 of them the first ball is red. Of **these** runs about half give red again, because then 2 of 4 balls are red. Half of 3/5 is 3/10. That is exactly what the path rule calculates. The second number in the product is always the probability **given** that the first branch has already happened.

**An everyday comparison:** a bag holds 5 sweets, 3 of them strawberry. You take one without looking and eat it. If it was strawberry, fewer strawberry sweets are left for your next pick. If you put it back, the bag would be like new every time.

**Several paths together.** "Different colours" means RB or BR. The two paths cannot happen at the same time, so you may add them by the [[summenregel|sum rule]]: 3/10 + 3/10 = 3/5. "Same colours" is the [[ereignis|event]] with RR and BB: 3/10 + 1/10 = 2/5. Both together give 1.

**A surprise.** How often is the second ball red if you do not look at the first one at all? Then the paths RR and BR count: 3/10 + 3/10 = 3/5. That is the same as for the 1st draw. The reason: each of the 5 balls is equally likely to come second. Only when you **know** the first colour does your estimate change: to 1/2 after red and to 3/4 after blue.`
  },
  formula: {
    intro: {
      de: 'Für eine Urne mit r roten und b blauen Kugeln (zusammen n Kugeln), aus der zweimal ohne Zurücklegen gezogen wird:',
      zh: '罐子里有 r 个红球和 b 个蓝球（共 n 个），不放回地摸两次：',
      en: 'For an urn with r red and b blue balls (n balls in total), drawn from twice without replacement:'
    },
    eq: { de: 'n = r + b    P(RR) = r/n · (r − 1)/(n − 1)', zh: 'n = r + b    P(RR) = r/n · (r − 1)/(n − 1)', en: 'n = r + b    P(RR) = r/n · (r − 1)/(n − 1)' },
    read: {
      de: 'Die Wahrscheinlichkeit für zweimal Rot ist r durch n, mal r minus 1 durch n minus 1.',
      zh: '两次都摸到红球的概率等于 n 分之 r 乘以 (n − 1) 分之 (r − 1)。',
      en: 'The probability of red twice is r over n times r minus 1 over n minus 1.'
    },
    symbols: [
      ['r, b', { de: 'Anzahl der roten und der blauen Kugeln', zh: '红球和蓝球的个数', en: 'number of red and blue balls' }],
      ['n', { de: 'Anzahl aller Kugeln vor dem 1. Zug', zh: '第 1 次摸之前球的总数', en: 'number of all balls before the 1st draw' }],
      ['P(RR)', { de: 'Wahrscheinlichkeit für zweimal Rot (ohne Einheit)', zh: '两次都是红球的概率（没有单位）', en: 'probability of red twice (no unit)' }]
    ],
    example: {
      de: `Mit r = 3, b = 2, n = 5:

P(RR) = 3/5 · 2/4 = 6/20 = **3/10 = 0,3**

Zum Vergleich mit Zurücklegen: 3/5 · 3/5 = 9/25 = **0,36**.`,
      zh: `代入 r = 3，b = 2，n = 5：

P(RR) = 3/5 · 2/4 = 6/20 = **3/10 = 0.3**

有放回时作比较：3/5 · 3/5 = 9/25 = **0.36**。`,
      en: `With r = 3, b = 2, n = 5:

P(RR) = 3/5 · 2/4 = 6/20 = **3/10 = 0.3**

For comparison, with replacement: 3/5 · 3/5 = 9/25 = **0.36**.`
    },
    deeper: {
      de: `Ebenso gilt P(BB) = b/n · (b − 1)/(n − 1). Für verschiedene Farben gibt es zwei Pfade mit demselben Wert: P = 2 · r · b / (n · (n − 1)).

**Große Urne:** Bei 30 roten und 20 blauen Kugeln ist P(RR) = 30/50 · 29/49, also etwa 0,355. Das liegt schon dicht bei 0,36: Eine fehlende Kugel fällt unter vielen kaum auf.`,
      zh: `同样有 P(BB) = b/n · (b − 1)/(n − 1)。颜色不同有两条数值相同的路径：P = 2 · r · b / (n · (n − 1))。

**球很多的罐子：**30 个红球和 20 个蓝球时，P(RR) = 30/50 · 29/49，约 0.355。这已经很接近 0.36：球多的时候，少一个几乎看不出来。`,
      en: `In the same way P(BB) = b/n · (b − 1)/(n − 1). For different colours there are two paths with the same value: P = 2 · r · b / (n · (n − 1)).

**A large urn:** with 30 red and 20 blue balls, P(RR) = 30/50 · 29/49, about 0.355. That is already close to 0.36: among many balls, one missing ball hardly matters.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim 2. Zug ist Rot wieder 3/5, die Kugeln wissen ja nichts vom 1. Zug.“', zh: '“第 2 次摸到红球还是 3/5，球又不知道第 1 次的事。”', en: '"On the 2nd draw red is 3/5 again; the balls know nothing about the 1st draw."' },
      fix: {
        de: 'Die Kugeln wissen nichts, aber eine fehlt. Nach Rot sind von 4 Kugeln nur noch 2 rot, also 1/2. Die 3/5 gelten beim 2. Zug nur, wenn du die erste Farbe nicht kennst.',
        zh: '球什么也不知道，可是少了一个。摸到红球后，4 个球里只有 2 个红球，所以是 1/2。只有在不知道第一个球颜色时，第 2 次才是 3/5。',
        en: 'The balls know nothing, but one is missing. After red only 2 of 4 balls are red, so 1/2. The value 3/5 holds for the 2nd draw only if you do not know the first colour.'
      }
    },
    {
      claim: { de: '„Man nimmt nur eine rote Kugel weg, also wird nur der Zähler kleiner: 3/5 · 2/5.“', zh: '“只拿走了一个红球，所以只有分子变小：3/5 · 2/5。”', en: '"Only a red ball is taken away, so only the numerator gets smaller: 3/5 · 2/5."' },
      fix: {
        de: 'Die gezogene Kugel fehlt auch in der Gesamtzahl. Im 2. Zug ist der Nenner immer um 1 kleiner: 2/4, nicht 2/5.',
        zh: '摸走的球在总数里也没有了。第 2 次的分母总是小 1：是 2/4，不是 2/5。',
        en: 'The drawn ball is also missing from the total. On the 2nd draw the denominator is always smaller by 1: 2/4, not 2/5.'
      }
    },
    {
      claim: { de: '„RR, RB, BR und BB sind vier Ergebnisse, also hat jedes die Wahrscheinlichkeit 1/4.“', zh: '“RR、RB、BR、BB 是四种结果，所以每种的概率都是 1/4。”', en: '"RR, RB, BR and BB are four outcomes, so each has probability 1/4."' },
      fix: {
        de: 'Vier [[ergebnis|Ergebnisse]] müssen nicht gleich wahrscheinlich sein. Hier haben RR, RB und BR je 3/10, BB nur 1/10, weil es nur 2 blaue Kugeln gibt.',
        zh: '四种[[ergebnis|结果]]的可能性不一定相同。这里 RR、RB、BR 各是 3/10，BB 只有 1/10，因为蓝球只有 2 个。',
        en: 'Four [[ergebnis|outcomes]] need not be equally likely. Here RR, RB and BR have 3/10 each, BB only 1/10, because there are just 2 blue balls.'
      }
    }
  ],
  life: {
    de: `**Lotto 6 aus 49:** Gezogene Kugeln kommen nicht zurück. Die erste Kugel trifft eine deiner 6 Zahlen mit der Wahrscheinlichkeit 6/49. Hat sie getroffen, stehen für die zweite noch 5 deiner Zahlen unter 48 Kugeln, also 5/48.

**Kartenspiele und Lose:** Wer eine Karte aufnimmt oder ein Los zieht und behält, verändert den Rest im Stapel oder in der Lostrommel. Darum merken sich manche beim Kartenspiel, welche Karten schon gefallen sind.

**Stichproben:** Prüft ein Betrieb mehrere Schrauben aus einer Kiste und legt keine zurück, ist das Ziehen ohne Zurücklegen. Bei einer sehr großen Kiste ändern sich die Wahrscheinlichkeiten dabei nur wenig.

In der nächsten Lektion **Wege durch die Stadt zählen** geht es wieder ums geschickte Abzählen: Wie viele Wege führen durch ein Straßennetz?`,
    zh: `**49 选 6 的乐透：**摇出的球不再放回。第一个球中你 6 个号码之一的概率是 6/49。如果中了，摇第二个球时，48 个球里还有你的 5 个号码，概率是 5/48。

**纸牌和抽签：**拿起一张牌，或抽一支签并留在手里，就改变了牌堆或签筒里剩下的东西。所以有些人打牌时会记住哪些牌已经出过。

**抽样检查：**工厂从一箱螺丝里抽查几颗，都不放回去，这就是不放回地抽取。箱子很大时，概率只发生很小的变化。

下一课**数一数城市中的路线**还是讲怎样巧妙地数数：穿过一张街道网有多少条路？`,
    en: `**A 6-from-49 lottery:** drawn balls do not go back. The first ball hits one of your 6 numbers with probability 6/49. If it did, for the second ball 5 of your numbers are among 48 balls, so 5/48.

**Card games and raffle tickets:** whoever picks up a card, or draws a ticket and keeps it, changes what is left in the pack or in the drum. That is why some card players remember which cards have already been played.

**Spot checks:** if a factory tests several screws from a box and puts none back, that is drawing without replacement. With a very large box the probabilities change only a little.

In the next lesson, **Counting routes through the city**, clever counting matters again: how many routes lead through a network of streets?`
  },
  quiz: [
    {
      q: { de: 'In einer Urne liegen 4 rote und 2 blaue Kugeln. Man zieht zweimal ohne Zurücklegen. Wie groß ist P(zweimal Rot)?', zh: '罐子里有 4 个红球和 2 个蓝球。不放回地摸两次。两次都是红球的概率是多少？', en: 'An urn holds 4 red and 2 blue balls. You draw twice without replacement. What is P(red twice)?' },
      options: [
        { de: '2/5', zh: '2/5', en: '2/5' },
        { de: '4/9', zh: '4/9', en: '4/9' },
        { de: '1/2', zh: '1/2', en: '1/2' }
      ],
      answer: 0,
      explain: { de: '4/6 · 3/5 = 12/30 = 2/5. Der Wert 4/9 gilt beim Ziehen mit Zurücklegen.', zh: '4/6 · 3/5 = 12/30 = 2/5。4/9 是有放回时的值。', en: '4/6 · 3/5 = 12/30 = 2/5. The value 4/9 holds for drawing with replacement.' }
    },
    {
      q: { de: 'Urne wie im Labor (3 rot, 2 blau), ohne Zurücklegen. Die erste Kugel war blau. Wie groß ist jetzt die Wahrscheinlichkeit für Rot?', zh: '和实验室一样的罐子（3 红 2 蓝），不放回。第一个球是蓝的。现在摸到红球的概率是多少？', en: 'Urn as in the lab (3 red, 2 blue), without replacement. The first ball was blue. What is the probability of red now?' },
      options: [
        { de: '3/4', zh: '3/4', en: '3/4' },
        { de: '3/5', zh: '3/5', en: '3/5' },
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '1/4', zh: '1/4', en: '1/4' }
      ],
      answer: 0,
      explain: { de: 'Es liegen noch 3 rote und 1 blaue Kugel im Glas, also 3 von 4.', zh: '罐子里还有 3 个红球和 1 个蓝球，所以是 4 个中的 3 个。', en: '3 red balls and 1 blue ball are left in the jar, so 3 out of 4.' }
    },
    {
      q: { de: 'In einer Lostrommel sind 10 Lose, davon 2 Gewinne. Du ziehst 2 Lose ohne Zurücklegen. Wie groß ist die Wahrscheinlichkeit für mindestens einen Gewinn?', zh: '签筒里有 10 支签，其中 2 支有奖。你不放回地抽 2 支。至少中一次奖的概率是多少？', en: 'A drum holds 10 tickets, 2 of them winners. You draw 2 tickets without replacement. What is the probability of at least one win?' },
      options: [
        { de: '17/45', zh: '17/45', en: '17/45' },
        { de: '2/5', zh: '2/5', en: '2/5' },
        { de: '9/25', zh: '9/25', en: '9/25' },
        { de: '1/5', zh: '1/5', en: '1/5' }
      ],
      answer: 0,
      explain: { de: 'Am einfachsten über das Gegenereignis „kein Gewinn“: 8/10 · 7/9 = 28/45. Also 1 − 28/45 = 17/45.', zh: '用对立事件“一次都没中”最简单：8/10 · 7/9 = 28/45。所以是 1 − 28/45 = 17/45。', en: 'The easiest way is the complementary event "no win": 8/10 · 7/9 = 28/45. So 1 − 28/45 = 17/45.' }
    }
  ],
  ledger: (() => {
    const r = 3, b = 2, n = r + b;
    const rr = () => r / n * (r - 1) / (n - 1);
    return [
      { v: 4, calc: () => n - 1, note: 'balls left for 2nd draw' },
      { v: 20, calc: () => n * (n - 1), note: 'ordered pairs' },
      { v: 6, calc: () => r * (r - 1), note: 'pairs RR' },
      { v: 2, calc: () => b * (b - 1), note: 'pairs BB' },
      { v: 0.3, calc: rr, note: 'P(RR)' },
      { v: 600, calc: () => 2000 * rr(), note: 'expected RR in 2000' },
      { v: 200, calc: () => 2000 * b / n * (b - 1) / (n - 1), note: 'expected BB in 2000' },
      { v: 0.28, calc: () => Math.round((rr() - 2 * Math.sqrt(rr() * (1 - rr()) / 2000)) * 100) / 100, note: '2 sigma lower' },
      { v: 0.32, calc: () => Math.round((rr() + 2 * Math.sqrt(rr() * (1 - rr()) / 2000)) * 100) / 100, note: '2 sigma upper' },
      { v: 0.36, calc: () => (r / n) ** 2, note: 'P(RR) with replacement' },
      { v: 0.355, calc: () => Math.round(30 / 50 * 29 / 49 * 1000) / 1000, note: 'large urn' },
      { v: 48, calc: () => 49 - 1, note: 'lotto balls left' },
      { v: 25, calc: () => (r + b) ** 2, note: 'denominator of P(RR) with replacement' },
      { v: 30, calc: () => 6 * 5, note: 'quiz 1 denominator' },
      { v: 28, calc: () => 8 * 7 / 2, note: 'numerator of P(no win) = 56/90 = 28/45' },
      { v: 45, calc: () => 10 * 9 / 2, note: 'denominator of P(no win)' },
      { v: 17, calc: () => 45 - 28, note: 'P(at least one win) = 17/45' }
    ];
  })()
});
