/* P-C07 · Wissen: Das Geburtstagsproblem / 生日问题 / The birthday problem */
Lab.deep({
  id: 'P-C07',
  lead: {
    de: 'Schon in einer Gruppe von **23 Personen** ist es wahrscheinlicher, dass mindestens zwei am selben Tag Geburtstag haben, als dass alle verschiedene Tage haben. Berechnen kannst du das mit dem **Gegenereignis** und der [[pfadregel|Pfadregel]].',
    zh: '只要一组有 **23 个人**，“至少两人同一天生日”就比“所有人生日都不同”更可能。用**对立事件**和[[pfadregel|路径乘法法则]]就能算出来。',
    en: 'In a group of just **23 people** it is already more likely that at least two share a birthday than that all have different days. You can calculate this with the **complementary event** and the [[pfadregel|path rule]].'
  },
  seen: {
    de: `Im Labor stellst du mit dem Regler **Anzahl Personen** eine Gruppe von 2 bis 60 Menschen zusammen. Unter dem Bild steht dann die [[wahrscheinlichkeit|Wahrscheinlichkeit]] für einen gemeinsamen Geburtstag. Im Diagramm wandert ein orangefarbener Punkt auf einer blauen Kurve: Sie beginnt fast bei 0 %, steigt dann steil an und schmiegt sich zuletzt an 100 % an. In der 3D-Ansicht steht für jede Person eine Figur auf dem Tisch. Daneben steht eine Säule, die sich orange bis zur berechneten Wahrscheinlichkeit füllt. So siehst du, wie wenige Figuren schon für eine hohe Füllung der Säule reichen.

Zuerst waren es 10 Personen, und die Rechnung ergab 11,7 %. Dann solltest du für eine Klasse mit 30 Kindern schätzen. Richtig ist „etwa 70 %“, genauer 70,6 %.

In der ersten Aufgabe hast du die kleinste Gruppe gesucht, bei der die Wahrscheinlichkeit über 50 % liegt, in der zweiten die kleinste Gruppe mit mindestens 90 %. Hier sind die Werte zusammen:

<table><tr><th>Personen</th><td>10</td><td>22</td><td>23</td><td>30</td><td>40</td><td>41</td><td>60</td></tr><tr><th>gemeinsamer Geburtstag</th><td>11,7 %</td><td>47,6 %</td><td>**50,7 %**</td><td>70,6 %</td><td>89,1 %</td><td>**90,3 %**</td><td>99,4 %</td></tr></table>

Die Schwelle von 50 % wird also zwischen 22 und 23 Personen überschritten, die von 90 % zwischen 40 und 41. Bei 60 Personen ist ein Treffer fast sicher, aber eben nur fast.`,
    zh: `在实验室里，你用滑块**人数**组成 2 到 60 人的小组。图下面会显示至少两人同一天生日的[[wahrscheinlichkeit|概率]]。图表中一个橙色的点沿着蓝色曲线移动：曲线从接近 0 % 处开始，然后陡峭上升，最后贴近 100 %。在 3D 视图中，桌上每个人用一个小人表示，旁边有一根柱子，橙色部分填到算出的概率。这样你能看到，很少的小人就足以让柱子填得很高。

一开始是 10 人，计算结果是 11.7 %。接着你要对一个 30 个孩子的班级作估计。正确答案是“约 70 %”，更准确地说是 70.6 %。

第一个任务里，你寻找概率超过 50 % 的最小人数；第二个任务里，寻找概率至少为 90 % 的最小人数。把这些值放在一起：

<table><tr><th>人数</th><td>10</td><td>22</td><td>23</td><td>30</td><td>40</td><td>41</td><td>60</td></tr><tr><th>有人同一天生日</th><td>11.7 %</td><td>47.6 %</td><td>**50.7 %**</td><td>70.6 %</td><td>89.1 %</td><td>**90.3 %**</td><td>99.4 %</td></tr></table>

所以 50 % 的门槛在 22 人和 23 人之间被越过，90 % 的门槛在 40 人和 41 人之间。60 人时几乎肯定有人同一天生日，但只是“几乎”。`,
    en: `In the lab you use the slider **Number of people** to form a group of 2 to 60 people. Below the picture you then see the [[wahrscheinlichkeit|probability]] of a shared birthday. In the diagram an orange dot moves along a blue curve: it starts near 0 %, then climbs steeply and finally hugs 100 %. In the 3D view there is one figure on the table for each person, and next to them a pillar that fills with orange up to the calculated probability. So you see how few figures are enough to fill the pillar high up.

At first there were 10 people, and the calculation gave 11.7 %. Then you had to estimate for a class of 30 children. The right answer is "about 70 %", more precisely 70.6 %.

In the first task you looked for the smallest group with a probability above 50 %, in the second for the smallest group with at least 90 %. Here are the values together:

<table><tr><th>people</th><td>10</td><td>22</td><td>23</td><td>30</td><td>40</td><td>41</td><td>60</td></tr><tr><th>shared birthday</th><td>11.7 %</td><td>47.6 %</td><td>**50.7 %**</td><td>70.6 %</td><td>89.1 %</td><td>**90.3 %**</td><td>99.4 %</td></tr></table>

So the 50 % mark is passed between 22 and 23 people, and the 90 % mark between 40 and 41. With 60 people a match is almost certain, but only almost.`
  },
  why: {
    de: `**Das Modell.** Wir nehmen an: Es gibt 365 Tage (ohne 29. Februar), jeder Tag ist für jede Person gleich wahrscheinlich, und die Geburtstage hängen nicht voneinander ab (also keine Zwillinge in der Gruppe).

**Warum über das Gegenereignis?** „Mindestens zwei am selben Tag“ kann auf sehr viele Arten eintreten: genau ein Paar, zwei Paare, drei Personen am selben Tag und so weiter. Das [[ereignis|Ereignis]] „alle Geburtstage sind verschieden“ ist dagegen nur eine einzige Sorte von Fällen. Eines von beiden tritt immer ein, nie beide. Darum ergänzen sich ihre Wahrscheinlichkeiten zu 1.

**Warum werden Brüche multipliziert?** Lass die Personen nacheinander ihren Geburtstag nennen, wie in einem [[baumdiagramm|Baumdiagramm]]. Die erste darf jeden Tag haben: 365/365. Damit alle verschieden bleiben, muss die zweite einen der 364 freien Tage treffen: 364/365. Sind die ersten beiden verschieden, bleiben für die dritte 363 freie Tage. Nach der Pfadregel multiplizierst du die Anteile entlang dieses Pfades. Jede weitere Person bringt einen neuen Faktor, der kleiner als 1 ist, und diese Faktoren werden immer kleiner. Das Produkt muss also schrumpfen, und am Anfang sogar von Person zu Person stärker.

**Warum reichen so wenige Personen?** Entscheidend ist nicht, wie viele Menschen da sind, sondern wie viele **Paare** sie bilden. Jede von n Personen kann mit n − 1 anderen ein Paar bilden. Dabei wird jedes Paar doppelt gezählt, also sind es n · (n − 1) : 2 Paare. Bei 10 Personen sind das 45 Paare, bei 23 schon 253 und bei 41 sogar 820. Wenn die 23. Person dazukommt, entstehen auf einen Schlag 22 neue Vergleiche. Stell dir ein Treffen vor, bei dem jeder mit jedem anstößt: Doppelt so viele Gäste bedeuten ungefähr viermal so viel Gläserklirren.

**Warum hat die Kurve diese Form?** Bei sehr kleinen Gruppen gibt es kaum Paare, die Wahrscheinlichkeit bleibt klein. In der Mitte kommen mit jeder Person viele Paare dazu, und vom Produkt ist noch viel übrig: Die Kurve steigt steil. Am Ende ist „alle verschieden“ schon fast 0. Ein weiterer Faktor kann davon nicht mehr viel wegnehmen, deshalb wird die Kurve flach. Sicher, also genau 100 %, wird ein Treffer erst bei 366 Personen: Dann gibt es mehr Personen als Tage. Der 366. Faktor ist 0/365, und damit wird das ganze Produkt 0.`,
    zh: `**模型。**我们假设：一年有 365 天（不考虑 2 月 29 日），对每个人来说每一天可能性相同，各人的生日互不影响（即组里没有双胞胎）。

**为什么通过对立事件？**“至少两人同一天”可以有非常多种发生方式：恰好一对、两对、三人同一天，等等。而“所有生日都不同”这个[[ereignis|事件]]只是单一的一类情况。两者必有一个发生，又绝不会同时发生。所以它们的概率之和是 1。

**为什么要把分数相乘？**让大家依次说出自己的生日，就像画[[baumdiagramm|树状图]]。第一个人哪天都行：365/365。要保持全都不同，第二个人必须落在 364 个空闲日子之一：364/365。如果前两人不同，第三个人还有 363 个空闲日子。按照路径乘法法则，把这条路径上的比例乘起来。从第二个人起，每多一个人就多一个小于 1 的因数，而且因数越来越小。所以乘积只能不断缩小，开始时每多一人减少得还越来越多。

**为什么这么少的人就够了？**关键不是有多少人，而是能组成多少**对**。n 个人中每人都能和另外 n − 1 人配对。这样每一对被数了两次，所以一共是 n · (n − 1) : 2 对。10 人时是 45 对，23 人时已有 253 对，41 人时多达 820 对。第 23 个人一加入，一下子就多出 22 次比较。想象一次聚会，每个人都要和其他每个人碰杯：客人增加一倍，碰杯声大约变成四倍。

**曲线为什么是这个形状？**人很少时几乎没有配对，概率很小。在中间部分，每多一个人就增加很多配对，而乘积还剩很多：曲线陡峭上升。到最后，“全都不同”已经接近 0，再乘一个因数也减不掉多少，所以曲线变平。只有到 366 人时，有人相同才是必然的，即恰好 100 %：这时人数比天数多。第 366 个因数是 0/365，整个乘积就变成 0。`,
    en: `**The model.** We assume: there are 365 days (no 29 February), every day is equally likely for every person, and the birthdays do not depend on each other (so no twins in the group).

**Why use the complementary event?** "At least two on the same day" can happen in very many ways: exactly one pair, two pairs, three people on one day and so on. The [[ereignis|event]] "all birthdays are different", however, is just one single kind of case. One of the two always happens, never both. That is why their probabilities add up to 1.

**Why are fractions multiplied?** Let the people name their birthdays one after another, as in a [[baumdiagramm|tree diagram]]. The first may have any day: 365/365. To keep them all different, the second must hit one of the 364 free days: 364/365. If the first two differ, 363 free days remain for the third. By the path rule you multiply the fractions along this path. Each further person brings a new factor that is smaller than 1, and these factors keep getting smaller. So the product has to shrink, and at first it even drops by more with each person.

**Why are so few people enough?** What matters is not how many people there are but how many **pairs** they form. Each of n people can form a pair with n − 1 others. This counts every pair twice, so there are n · (n − 1) : 2 pairs. With 10 people that is 45 pairs, with 23 already 253 and with 41 even 820. When the 23rd person joins, 22 new comparisons appear at once. Picture a party where everyone clinks glasses with everyone: twice as many guests mean roughly four times as much clinking.

**Why does the curve have this shape?** In very small groups there are hardly any pairs, so the probability stays small. In the middle each person adds many pairs while much of the product is still left: the curve rises steeply. At the end "all different" is already almost 0. One more factor cannot take much away from it, so the curve flattens. A match becomes certain, exactly 100 %, only with 366 people: then there are more people than days. The 366th factor is 0/365, and that makes the whole product 0.`
  },
  formula: {
    intro: {
      de: 'Für eine Gruppe aus n Personen (n höchstens 365) rechnest du zuerst das Produkt für „alle verschieden“ und ziehst es von 1 ab.',
      zh: '对一个 n 人的小组（n 不超过 365），先算“全都不同”的乘积，再用 1 减去它。',
      en: 'For a group of n people (n at most 365), first calculate the product for "all different" and subtract it from 1.'
    },
    eq: { de: 'P(gemeinsam) = 1 − 365/365 · 364/365 · … · (365 − n + 1)/365', zh: 'P(有人相同) = 1 − 365/365 · 364/365 · … · (365 − n + 1)/365', en: 'P(shared) = 1 − 365/365 · 364/365 · … · (365 − n + 1)/365' },
    read: {
      de: 'Eins minus das Produkt aus n Brüchen: Der Nenner ist immer 365, der Zähler beginnt bei 365 und wird jedes Mal um 1 kleiner.',
      zh: '1 减去 n 个分数的乘积：分母总是 365，分子从 365 开始，每次减 1。',
      en: 'One minus the product of n fractions: the denominator is always 365, the numerator starts at 365 and drops by 1 each time.'
    },
    symbols: [
      ['n', { de: 'Anzahl der Personen', zh: '人数', en: 'number of people' }],
      [{ de: 'P(gemeinsam)', zh: 'P(有人相同)', en: 'P(shared)' }, { de: 'Wahrscheinlichkeit, dass mindestens zwei am selben Tag Geburtstag haben', zh: '至少两人同一天生日的概率', en: 'probability that at least two share a birthday' }]
    ],
    example: {
      de: `**n = 3:** P(alle verschieden) = 365/365 · 364/365 · 363/365 ≈ 0,992. Also P(gemeinsam) ≈ 1 − 0,992 = 0,8 %.

**n = 23:** Der letzte Faktor ist 343/365. P(alle verschieden) ≈ 0,493, also P(gemeinsam) ≈ 1 − 0,493 = **50,7 %**.

Mit dem Taschenrechner: Starte mit 1 und multipliziere nacheinander mit 364/365, 363/365 und so weiter.`,
      zh: `**n = 3：**P(全都不同) = 365/365 · 364/365 · 363/365 ≈ 0.992。所以 P(有人相同) ≈ 1 − 0.992 = 0.8 %。

**n = 23：**最后一个因数是 343/365。P(全都不同) ≈ 0.493，所以 P(有人相同) ≈ 1 − 0.493 = **50.7 %**。

用计算器：从 1 开始，依次乘以 364/365、363/365，依此类推。`,
      en: `**n = 3:** P(all different) = 365/365 · 364/365 · 363/365 ≈ 0.992. So P(shared) ≈ 1 − 0.992 = 0.8 %.

**n = 23:** The last factor is 343/365. P(all different) ≈ 0.493, so P(shared) ≈ 1 − 0.493 = **50.7 %**.

With a calculator: start with 1 and multiply one after another by 364/365, 363/365 and so on.`
    },
    deeper: {
      de: `**Abschätzung über die Paare:** Ein festes Paar hat mit der Wahrscheinlichkeit 364/365 verschiedene Geburtstage. Tut man so, als wären die 253 Paare voneinander unabhängig, erhält man (364/365)^253 ≈ 0,500 für „alle verschieden“. Die Paare sind nicht wirklich unabhängig (haben A und B denselben Tag und B und C auch, dann ebenso A und C). Darum ist das nur eine Näherung, aber sie liegt nah am genauen Wert 0,493.`,
      zh: `**用配对数作估算：**一个固定的配对生日不同的概率是 364/365。如果假装这 253 对彼此独立，“全都不同”就是 (364/365)^253 ≈ 0.500。这些配对其实并不独立（如果 A 和 B 同一天，B 和 C 也同一天，那么 A 和 C 也一样）。所以这只是近似值，但它与精确值 0.493 很接近。`,
      en: `**An estimate using the pairs:** a fixed pair has different birthdays with probability 364/365. If you pretend that the 253 pairs are independent of each other, you get (364/365)^253 ≈ 0.500 for "all different". The pairs are not really independent (if A and B share a day and so do B and C, then A and C do too). So this is only an approximation, but it is close to the exact value 0.493.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Für 50 % braucht man etwa halb so viele Personen, wie das Jahr Tage hat, also rund 183.“', zh: '“要达到 50 %，需要大约一年天数一半的人，即 183 人左右。”', en: '"For 50 % you need about half as many people as there are days in a year, so roughly 183."' },
      fix: {
        de: 'Verglichen wird nicht jede Person mit einem festen Tag, sondern jede mit jeder. Die Zahl der Paare wächst viel schneller als die Zahl der Personen, deshalb genügen 23.',
        zh: '这里不是每个人和某个固定日子比较，而是每个人和每个人比较。配对数比人数增长得快得多，所以 23 人就够了。',
        en: 'People are not compared with one fixed day but each with each. The number of pairs grows much faster than the number of people, so 23 are enough.'
      }
    },
    {
      claim: { de: '„In einer Gruppe von 23 hat mit etwa 50 % Wahrscheinlichkeit jemand an meinem Geburtstag Geburtstag.“', zh: '“23 人的小组里，有约 50 % 的可能有人和我同一天生日。”', en: '"In a group of 23 there is about a 50 % chance that someone has my birthday."' },
      fix: {
        de: 'Das ist ein anderes Ereignis. Für **deinen** Tag zählen nur die 22 Vergleiche mit dir: 1 − (364/365)^22 ≈ 5,9 %. Die 50,7 % gelten für irgendein Paar an irgendeinem Tag.',
        zh: '这是另一个事件。对**你的**生日来说，只算与你的 22 次比较：1 − (364/365)^22 ≈ 5.9 %。50.7 % 指的是任意一对、任意一天。',
        en: 'That is a different event. For **your** day only the 22 comparisons with you count: 1 − (364/365)^22 ≈ 5.9 %. The 50.7 % is for any pair on any day.'
      }
    },
    {
      claim: { de: '„Jedes Paar trifft sich mit 1/365, also rechne ich bei 23 Personen einfach 253/365.“', zh: '“每一对相同的概率是 1/365，所以 23 人时直接算 253/365。”', en: '"Each pair matches with 1/365, so for 23 people I just take 253/365."' },
      fix: {
        de: '253/365 wären etwa 69 % statt 50,7 %. Man darf nur addieren, wenn die Fälle sich ausschließen. Hier können aber mehrere Paare zugleich treffen. Bei 30 Personen ergäben 435/365 sogar mehr als 1, und das kann keine Wahrscheinlichkeit sein.',
        zh: '253/365 约为 69 %，而不是 50.7 %。只有各情况互相排斥时才能相加，而这里可以有几对同时相同。30 人时 435/365 甚至大于 1，这不可能是概率。',
        en: '253/365 would be about 69 % instead of 50.7 %. You may only add if the cases exclude each other, but here several pairs can match at once. With 30 people, 435/365 would even be more than 1, which cannot be a probability.'
      }
    }
  ],
  life: {
    de: `**In deiner Klasse:** Sammelt die Geburtstage und seht nach. Bei 30 Kindern ist ein Treffer wahrscheinlich, aber nicht sicher. Echte Geburtstage sind nicht ganz gleichmäßig über das Jahr verteilt; das macht einen Treffer höchstens wahrscheinlicher.

**Zufällige Nummern:** Erhalten Menschen zufällig und unabhängig voneinander eine vierstellige Nummer (10 000 Möglichkeiten), dann ist schon ab 119 Personen eine doppelte Nummer wahrscheinlicher als keine.

**Informatik:** Programme erkennen Dateien oft an Prüfwerten, einer Art Fingerabdruck. Wegen desselben Effekts treffen zwei Dateien viel früher zufällig denselben Wert, als die Zahl der möglichen Werte vermuten lässt. Darum wählt man sehr lange Prüfwerte.

In der nächsten Lektion **Vierfeldertafel und bedingte Wahrscheinlichkeit** ordnest du zwei Merkmale in einer Tabelle und fragst, wie sich eine Wahrscheinlichkeit ändert, wenn du schon etwas weißt.`,
    zh: `**在你的班上：**把大家的生日收集起来看一看。30 个孩子时很可能有人同一天，但并不一定。真实的生日在一年中分布并不完全均匀；这只会让相同的可能性更大。

**随机号码：**如果每个人随机且互不影响地得到一个四位号码（10 000 种可能），那么只要有 119 人，出现重号就比没有重号更可能。

**信息技术：**程序常用校验值（类似指纹）来识别文件。由于同样的效应，两个文件碰巧得到相同校验值，比按可能取值的个数所想象的要早得多。所以人们选用很长的校验值。

下一课**四格表与条件概率**中，你把两个特征整理在一张表里，并研究：当你已经知道某些信息时，概率会怎样改变。`,
    en: `**In your class:** collect the birthdays and check. With 30 children a match is likely, but not certain. Real birthdays are not spread completely evenly over the year; that can only make a match more likely.

**Random numbers:** if people get a four-digit number at random and independently of each other (10,000 possibilities), then from just 119 people a repeated number is more likely than none.

**Computing:** programs often recognise files by check values, a kind of fingerprint. Because of the same effect, two files happen to get the same value much earlier than the number of possible values suggests. That is why very long check values are chosen.

In the next lesson, **Two-way tables and conditional probability**, you arrange two features in a table and ask how a probability changes when you already know something.`
  },
  quiz: [
    {
      q: { de: 'Drei Personen; jeder der 7 Wochentage ist als Geburts-Wochentag gleich wahrscheinlich und unabhängig. Wie wahrscheinlich sind mindestens zwei am selben Wochentag geboren?', zh: '三个人；出生在星期几，7 天等可能且互不影响。至少两人出生在星期几相同的概率是多少？', en: 'Three people; each of the 7 weekdays is equally likely as the day of birth, independently. How likely is it that at least two were born on the same weekday?' },
      options: [
        { de: '19/49', zh: '19/49', en: '19/49' },
        { de: '30/49', zh: '30/49', en: '30/49' },
        { de: '3/7', zh: '3/7', en: '3/7' },
        { de: '1/7', zh: '1/7', en: '1/7' }
      ],
      answer: 0,
      explain: { de: 'Alle verschieden: 7/7 · 6/7 · 5/7 = 30/49. Das Gegenereignis hat 1 − 30/49 = 19/49.', zh: '全都不同：7/7 · 6/7 · 5/7 = 30/49。对立事件的概率是 1 − 30/49 = 19/49。', en: 'All different: 7/7 · 6/7 · 5/7 = 30/49. The complement has 1 − 30/49 = 19/49.' }
    },
    {
      q: { de: 'Wie viele verschiedene Paare kann man aus 8 Personen bilden?', zh: '8 个人能组成多少个不同的配对？', en: 'How many different pairs can be formed from 8 people?' },
      options: [
        { de: '28', zh: '28', en: '28' },
        { de: '56', zh: '56', en: '56' },
        { de: '16', zh: '16', en: '16' },
        { de: '8', zh: '8', en: '8' }
      ],
      answer: 0,
      explain: { de: '8 · 7 : 2 = 28. Ohne das Teilen durch 2 wäre jedes Paar doppelt gezählt.', zh: '8 · 7 : 2 = 28。不除以 2 的话，每一对就被数了两次。', en: '8 · 7 : 2 = 28. Without dividing by 2 every pair would be counted twice.' }
    },
    {
      q: { de: 'Ab wie vielen Personen haben ganz sicher mindestens zwei im selben Monat Geburtstag?', zh: '至少多少人时，一定有两人在同一个月过生日？', en: 'From how many people is it certain that at least two have their birthday in the same month?' },
      options: [
        { de: '13', zh: '13', en: '13' },
        { de: '12', zh: '12', en: '12' },
        { de: '7', zh: '7', en: '7' },
        { de: '24', zh: '24', en: '24' }
      ],
      answer: 0,
      explain: { de: '12 Personen könnten noch auf 12 verschiedene Monate fallen. Die 13. muss einen schon belegten Monat treffen.', zh: '12 个人还可能分别在 12 个不同的月份。第 13 个人只能落在已有人的月份。', en: '12 people could still fall into 12 different months. The 13th must hit a month that is already taken.' }
    }
  ],
  ledger: (() => {
    const diff = (n, d = 365) => { let q = 1; for (let i = 0; i < n; i++) q *= (d - i) / d; return q; };
    const pct = n => Math.round((1 - diff(n)) * 1000) / 10;
    const pairs = n => n * (n - 1) / 2;
    return [
      ...[[10, 11.7], [22, 47.6], [23, 50.7], [30, 70.6], [40, 89.1], [41, 90.3], [60, 99.4]].map(([n, v]) => ({ v, calc: () => pct(n), note: 'P(shared) in % at n = ' + n })),
      { v: 45, calc: () => pairs(10), note: 'pairs at n = 10' },
      { v: 253, calc: () => pairs(23), note: 'pairs at n = 23' },
      { v: 820, calc: () => pairs(41), note: 'pairs at n = 41' },
      { v: 435, calc: () => pairs(30), note: 'pairs at n = 30' },
      { v: 22, calc: () => 23 - 1, note: 'new comparisons for the 23rd person' },
      { v: 0.992, calc: () => diff(3), note: 'all different, n = 3' },
      { v: 0.8, calc: () => pct(3), note: 'shared in %, n = 3' },
      { v: 343, calc: () => 365 - 23 + 1, note: 'last numerator at n = 23' },
      { v: 0.493, calc: () => diff(23), note: 'all different, n = 23' },
      { v: 0.5, calc: () => Math.pow(364 / 365, 253), note: 'pair estimate' },
      { v: 5.9, calc: () => (1 - Math.pow(364 / 365, 22)) * 100, note: 'someone has my birthday, 22 others, in %' },
      { v: 69, calc: () => 253 / 365 * 100, note: 'wrong adding, in %' },
      { v: 366, calc: () => 365 + 1, note: 'certain match' },
      { v: 183, calc: () => Math.ceil(365 / 2), note: 'half the days (misconception)' },
      { v: 119, calc: () => { let n = 1; while (1 - diff(n, 10000) <= 0.5) n++; return n; }, note: 'threshold for 10000 numbers' },
      { v: 364, calc: () => 365 - 1, note: 'free days for the 2nd person' },
      { v: 363, calc: () => 365 - 2, note: 'free days for the 3rd person' },
      { v: 49, calc: () => 7 * 7, note: 'quiz 1 denominator' },
      { v: 30, calc: () => 6 * 5, note: 'quiz 1: all different, in 49ths' },
      { v: 19, calc: () => 49 - 6 * 5, note: 'quiz 1 answer, in 49ths' },
      { v: 28, calc: () => pairs(8), note: 'quiz 2: pairs of 8' },
      { v: 56, calc: () => 8 * 7, note: 'quiz 2: ordered pairs' },
      { v: 13, calc: () => 12 + 1, note: 'quiz 3: certain shared month' }
    ];
  })()
});
