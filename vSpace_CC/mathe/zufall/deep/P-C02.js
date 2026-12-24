/* P-C02 · Wissen: Vierfeldertafel und bedingte Wahrscheinlichkeit / 四格表与条件概率 / Two-way tables and conditional probability */
Lab.deep({
  id: 'P-C02',
  lead: {
    de: 'Eine [[bedingte_w]] fragt: Wie wahrscheinlich ist A, **wenn man schon weiß, dass B eingetreten ist**? Dann zählt man nur noch die Fälle mit B. Die [[vierfeldertafel]] zeigt dir, welche Zahlen das sind.',
    zh: '[[bedingte_w]]问的是：**已经知道 B 发生了**，A 发生的可能性有多大？这时只需要数 B 发生了的那些情况。[[vierfeldertafel]]告诉你该看哪几个数。',
    en: 'A [[bedingte_w]] asks: how likely is A **when you already know that B has happened**? Then you only count the cases with B. The [[vierfeldertafel]] shows you which numbers these are.'
  },
  seen: {
    de: `Auf dem Tisch standen 400 Figuren. 5 % davon, also 20, waren krank (rot), die übrigen 380 gesund (grau-blau). Alle hatten denselben Schnelltest gemacht: Er erkennt 90 % der Kranken und gibt bei 90 % der Gesunden richtig „negativ“. Ein gelber Punkt über dem Kopf bedeutete „positiv“. Darunter stand die Vierfeldertafel:

<table><tr><th></th><th>positiv</th><th>negativ</th><th>Summe</th></tr><tr><th>krank</th><td>18</td><td>2</td><td>20</td></tr><tr><th>gesund</th><td>38</td><td>342</td><td>380</td></tr><tr><th>Summe</th><td>56</td><td>344</td><td>400</td></tr></table>

Du solltest vorhersagen, wie wahrscheinlich Lena mit ihrem positiven Ergebnis wirklich krank ist. Dann hast du „nur positiv Getestete zeigen“ eingeschaltet. Alle ohne gelben Punkt verschwanden, 56 Figuren blieben stehen. Nur **18** davon waren rot, **38** waren gesund: P(krank | positiv) = 18 : 56 ≈ 0,32.

Danach hast du den Anteil der Kranken auf **20 %** gestellt. Jetzt waren 80 krank und 320 gesund:

<table><tr><th></th><th>positiv</th><th>negativ</th><th>Summe</th></tr><tr><th>krank</th><td>72</td><td>8</td><td>80</td></tr><tr><th>gesund</th><td>32</td><td>288</td><td>320</td></tr><tr><th>Summe</th><td>104</td><td>296</td><td>400</td></tr></table>

Unter den 104 positiv Getesteten waren nun 72 krank: 72 : 104 ≈ 0,69. Der Test war derselbe, nur die Menschen waren anders gemischt.`,
    zh: `桌上站着 400 个小人。其中 5 %，也就是 20 个是患者（红色），其余 380 个是健康人（灰蓝色）。所有人都做了同一种快速检测：它能查出 90 % 的患者，对 90 % 的健康人正确地显示“阴性”。头上的黄点表示“阳性”。下面是四格表：

<table><tr><th></th><th>阳性</th><th>阴性</th><th>合计</th></tr><tr><th>患病</th><td>18</td><td>2</td><td>20</td></tr><tr><th>健康</th><td>38</td><td>342</td><td>380</td></tr><tr><th>合计</th><td>56</td><td>344</td><td>400</td></tr></table>

你要预测：拿到阳性结果的莉娜，真的患病的可能性有多大。然后你打开了“只显示检测为阳性的人”。没有黄点的人都消失了，剩下 56 个小人。其中只有 **18** 个是红色的，**38** 个是健康人：P(患病 | 阳性) = 18 ÷ 56 ≈ 0.32。

接着你把患病比例调到 **20 %**。现在有 80 人患病，320 人健康：

<table><tr><th></th><th>阳性</th><th>阴性</th><th>合计</th></tr><tr><th>患病</th><td>72</td><td>8</td><td>80</td></tr><tr><th>健康</th><td>32</td><td>288</td><td>320</td></tr><tr><th>合计</th><td>104</td><td>296</td><td>400</td></tr></table>

104 个阳性的人里，现在有 72 个患者：72 ÷ 104 ≈ 0.69。检测还是同一种，只是人群的组成变了。`,
    en: `400 figures stood on the table. 5 % of them, that is 20, were ill (red), the other 380 healthy (grey-blue). All had taken the same rapid test: it detects 90 % of the ill and correctly says “negative” for 90 % of the healthy. A yellow dot above the head meant “positive”. Below was the two-way table:

<table><tr><th></th><th>positive</th><th>negative</th><th>Total</th></tr><tr><th>ill</th><td>18</td><td>2</td><td>20</td></tr><tr><th>healthy</th><td>38</td><td>342</td><td>380</td></tr><tr><th>Total</th><td>56</td><td>344</td><td>400</td></tr></table>

You had to predict how likely it is that Lena, with a positive result, is really ill. Then you switched on “Show only those who tested positive”. Everyone without a yellow dot vanished, and 56 figures remained. Only **18** of them were red, **38** were healthy: P(ill | positive) = 18 ÷ 56 ≈ 0.32.

After that you set the share of ill people to **20 %**. Now 80 were ill and 320 healthy:

<table><tr><th></th><th>positive</th><th>negative</th><th>Total</th></tr><tr><th>ill</th><td>72</td><td>8</td><td>80</td></tr><tr><th>healthy</th><td>32</td><td>288</td><td>320</td></tr><tr><th>Total</th><td>104</td><td>296</td><td>400</td></tr></table>

Among the 104 who tested positive, 72 were now ill: 72 ÷ 104 ≈ 0.69. The test was the same, only the mix of people was different.`
  },
  why: {
    de: `Warum ist ein Test, der so oft richtig liegt, bei Lena so unsicher? Ein positives Ergebnis kann auf zwei Wegen entstehen: Ein Kranker wird richtig erkannt, oder ein Gesunder bekommt fälschlich Alarm. Welcher Weg wahrscheinlicher ist, hängt nicht nur von den Fehlerraten ab, sondern auch davon, **wie viele Menschen ihn überhaupt gehen können**.

Bei 5 % Kranken stehen 20 Kranke 380 Gesunden gegenüber. 90 % von der kleinen Gruppe sind nur 18. Aber schon 10 % von der großen Gruppe sind 38. Ein kleiner Anteil von sehr vielen kann also mehr sein als ein großer Anteil von wenigen.

Ein Vergleich: In einem großen Korb liegen sehr viele grüne und nur wenige rote Äpfel. Du greifst alle heraus, die „rötlich aussehen“. Auch wenn du dich bei den grünen nur selten irrst, landen viele grüne in deiner Schale, einfach weil es so viele davon gibt.

Die Bedingung „positiv“ bedeutet: Du vergisst alle anderen Menschen. Von den 400 bleiben 56 übrig, und sie sind deine neue Gesamtheit. Genau das hat der Schalter gezeigt. Innerhalb dieser Gruppe ist jeder gleich wahrscheinlich Lena. Deshalb ist die gesuchte Wahrscheinlichkeit der Anteil der Roten: 18 von 56. Das gilt, wenn man über Lena sonst nichts weiß, zum Beispiel nichts über Beschwerden.

Bei der umgekehrten Frage heißt die Bedingung „krank“. Dann besteht die neue Gesamtheit aus den 20 Kranken, und 18 von ihnen sind positiv: 0,90. Beide Brüche haben denselben Zähler 18 („krank und positiv“), aber **verschiedene Nenner**. Darum kommen verschiedene Zahlen heraus.

Und ein negatives Ergebnis? Von den 344 negativ Getesteten sind nur 2 krank, also 2 : 344 ≈ 0,006. Bei diesen Zahlen beruhigt ein „negativ“ sehr, während ein „positiv“ erst ein Verdacht ist.

**Warum sagt „positiv“ mehr, wenn die Krankheit häufiger ist?** Beim Wechsel von 5 % auf 20 % wurde an zwei Stellen gleichzeitig etwas verändert. Es gab mehr Kranke, also mehr richtige Treffer: 72 statt 18. Und es gab weniger Gesunde, also weniger falsche Alarme: 32 statt 38. Beides hebt den Anteil der Roten unter den Positiven. Die Fehlerraten des Tests selbst blieben gleich.

Deshalb ist ein positives Ergebnis bei jemandem mit typischen Beschwerden meist viel ernster als bei einer zufällig getesteten Person: In der Gruppe der Menschen mit Beschwerden ist die Krankheit häufiger. Man rechnet dann mit einer anderen Vierfeldertafel.

Die 400 Figuren sind ein Modell: Die Tafel enthält die Anzahlen, die man **im Mittel erwartet**. Bei 400 echten Menschen würden die Zahlen etwas darum schwanken.`,
    zh: `为什么一种经常判对的检测，对莉娜来说却这么没把握？阳性结果可以通过两条路产生：患者被正确查出，或者健康人收到错误的警报。哪条路更可能，不只取决于错误率，还取决于**到底有多少人能走这条路**。

患病比例是 5 % 时，20 个患者对 380 个健康人。小组的 90 % 只有 18 人，可是大组的仅仅 10 % 就有 38 人。所以很多人里的一小部分，可以比很少人里的一大部分还要多。

打个比方：大筐里有很多青苹果，红苹果只有几个。你把所有“看起来发红”的都挑出来。即使对青苹果很少看错，你的盘子里还是会有不少青苹果，只因为青苹果实在太多。

条件“阳性”的意思是：把其他人都忘掉。400 人中只剩下 56 人，他们就是你的新整体。那个开关展示的正是这一点。在这群人里，每个人是莉娜的可能性都一样。所以要求的概率就是红色小人所占的比例：56 人中的 18 人。这要求我们对莉娜没有别的了解，例如不知道有没有症状。

反过来问时，条件是“患病”。这时新整体是 20 个患者，其中 18 人是阳性：0.90。两个分数的分子都是 18（“患病且阳性”），但**分母不同**，所以结果不同。

那么阴性结果呢？344 个阴性的人里只有 2 个患者，即 2 ÷ 344 ≈ 0.006。按这组数字，“阴性”很让人放心，而“阳性”还只是一种怀疑。

**为什么病越常见，“阳性”就越说明问题？** 从 5 % 换到 20 %，两处同时发生了变化。患者多了，正确查出的就多了：72 个，而不是 18 个。健康人少了，误报也就少了：32 个，而不是 38 个。这两点都提高了阳性者中红色小人的比例。检测本身的错误率并没有变。

所以，有典型症状的人检测阳性，通常比随机抽到的人检测阳性要严重得多：在有症状的人群里，这种病更常见。这时要用另一张四格表来计算。

这 400 个小人是一个模型：表里的数是**平均来说预期会出现**的人数。如果是 400 个真人，实际人数会在这些数附近有些波动。`,
    en: `Why is a test that is so often right so uncertain for Lena? A positive result can come about in two ways: an ill person is correctly detected, or a healthy person gets a false alarm. Which way is more likely depends not only on the error rates, but also on **how many people can take that way at all**.

With 5 % ill, 20 ill people face 380 healthy ones. 90 % of the small group is only 18. But just 10 % of the large group is already 38. So a small share of very many can be more than a large share of a few.

A comparison: a big basket holds very many green apples and only a few red ones. You pick out all that “look reddish”. Even if you are rarely wrong about the green ones, many green ones end up in your bowl, simply because there are so many.

The condition “positive” means: you forget all other people. Of the 400, 56 remain, and they are your new whole. That is exactly what the switch showed. Within this group everybody is equally likely to be Lena. So the probability you want is the share of red ones: 18 of 56. This holds if nothing else is known about Lena, for example nothing about symptoms.

For the reverse question the condition is “ill”. Then the new whole is the 20 ill people, and 18 of them are positive: 0.90. Both fractions have the same numerator 18 (“ill and positive”), but **different denominators**. That is why different numbers come out.

And a negative result? Of the 344 who tested negative only 2 are ill, so 2 ÷ 344 ≈ 0.006. With these numbers a “negative” is very reassuring, while a “positive” is only a suspicion.

**Why does “positive” tell you more when the illness is more common?** Going from 5 % to 20 % changed things in two places at once. There were more ill people, so more correct hits: 72 instead of 18. And there were fewer healthy people, so fewer false alarms: 32 instead of 38. Both raise the share of red ones among the positives. The error rates of the test itself stayed the same.

That is why a positive result for somebody with typical symptoms is usually much more serious than for a person tested at random: among people with symptoms the illness is more common. You then calculate with a different two-way table.

The 400 figures are a model: the table holds the numbers you expect **on average**. With 400 real people the numbers would vary somewhat around them.`
  },
  formula: {
    intro: {
      de: 'Eine bedingte Wahrscheinlichkeit ist ein Anteil in einer Teilgruppe. Nenner ist die Gruppe aus der Bedingung, Zähler sind die Fälle darin, die auch das Gesuchte erfüllen. Beim Abzählen muss jeder Fall gleich wahrscheinlich sein, so wie hier jede Person.',
      zh: '条件概率是某个子群里的比例。分母是条件所指的那一组，分子是这一组里同时满足所求事件的情况。用个数来算时，每种情况必须可能性相同，就像这里的每个人一样。',
      en: 'A conditional probability is a share within a subgroup. The denominator is the group named by the condition, the numerator the cases in it that also have what you are asking for. When you count like this, every case must be equally likely, as every person is here.'
    },
    eq: { de: 'P(A | B) = Anzahl(A und B) : Anzahl(B)', zh: 'P(A | B) = (A 且 B 的个数) ÷ (B 的个数)', en: 'P(A | B) = number(A and B) ÷ number(B)' },
    read: {
      de: '„P von A unter der Bedingung B“: Der senkrechte Strich heißt „unter der Bedingung“. Hinter dem Strich steht, was man schon weiß.',
      zh: '读作“在 B 的条件下 A 的概率”：竖线表示“在……的条件下”。竖线后面是已经知道的事。',
      en: '“P of A given B”: the vertical bar means “given”. What you already know stands behind the bar.'
    },
    symbols: [
      ['A', { de: 'das gesuchte Ereignis, hier „krank“', zh: '要求的事件，这里是“患病”', en: 'the event you ask about, here “ill”' }],
      ['B', { de: 'die Bedingung, hier „positiv“', zh: '条件，这里是“阳性”', en: 'the condition, here “positive”' }],
      ['P(A | B)', { de: 'bedingte Wahrscheinlichkeit, eine Zahl von 0 bis 1 (ohne Einheit); B muss vorkommen können', zh: '条件概率，0 到 1 之间的数（没有单位）；B 必须有可能发生', en: 'conditional probability, a number from 0 to 1 (no unit); B must be possible' }]
    ],
    example: {
      de: `Bei 5 % Kranken: P(krank | positiv) = 18 : (18 + 38) = 18 : 56 ≈ **0,32**, also etwa ein Drittel.

Umgekehrt: P(positiv | krank) = 18 : (18 + 2) = 18 : 20 = **0,90**.

Bei 20 % Kranken: P(krank | positiv) = 72 : (72 + 32) = 72 : 104 ≈ **0,69**.`,
      zh: `患病比例 5 % 时：P(患病 | 阳性) = 18 ÷ (18 + 38) = 18 ÷ 56 ≈ **0.32**，大约三分之一。

反过来：P(阳性 | 患病) = 18 ÷ (18 + 2) = 18 ÷ 20 = **0.90**。

患病比例 20 % 时：P(患病 | 阳性) = 72 ÷ (72 + 32) = 72 ÷ 104 ≈ **0.69**。`,
      en: `With 5 % ill: P(ill | positive) = 18 ÷ (18 + 38) = 18 ÷ 56 ≈ **0.32**, about a third.

The other way round: P(positive | ill) = 18 ÷ (18 + 2) = 18 ÷ 20 = **0.90**.

With 20 % ill: P(ill | positive) = 72 ÷ (72 + 32) = 72 ÷ 104 ≈ **0.69**.`
    },
    deeper: {
      de: `Es geht auch ohne die 400 Menschen, nur mit Anteilen wie im [[baumdiagramm]]. Entlang eines Pfades multipliziert man:

<ul><li>krank und positiv: 0,05 · 0,9 = 0,045</li><li>gesund und positiv: 0,95 · 0,1 = 0,095</li></ul>Zusammen ist P(positiv) = 0,14. Also P(krank | positiv) = 0,045 : 0,14 ≈ 0,32.

**Warum dasselbe herauskommt:** Teilt man im Bruch Anzahl(A und B) : Anzahl(B) Zähler und Nenner durch die Gesamtzahl, so ändert sich der Wert nicht. Es entsteht P(A | B) = P(A und B) : P(B). Die Anzahl 400 kürzt sich also heraus.`,
      zh: `不用那 400 个人，只用比例，像[[baumdiagramm]]那样，也能算出来。沿着一条路径相乘：

<ul><li>患病且阳性：0.05 · 0.9 = 0.045</li><li>健康且阳性：0.95 · 0.1 = 0.095</li></ul>两者相加，P(阳性) = 0.14。所以 P(患病 | 阳性) = 0.045 ÷ 0.14 ≈ 0.32。

**为什么结果一样：** 在分数 (A 且 B 的个数) ÷ (B 的个数) 中，分子和分母同时除以总人数，值不变。于是得到 P(A | B) = P(A 且 B) ÷ P(B)。也就是说，总数 400 会约掉。`,
      en: `It also works without the 400 people, using only shares as in a [[baumdiagramm]]. Along one path you multiply:

<ul><li>ill and positive: 0.05 · 0.9 = 0.045</li><li>healthy and positive: 0.95 · 0.1 = 0.095</li></ul>Together, P(positive) = 0.14. So P(ill | positive) = 0.045 ÷ 0.14 ≈ 0.32.

**Why the result is the same:** if you divide numerator and denominator of number(A and B) ÷ number(B) by the total number, the value does not change. You get P(A | B) = P(A and B) ÷ P(B). So the number 400 cancels out.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Test ist zu 90 % richtig, also bin ich bei ‚positiv‘ zu 90 % krank.“', zh: '“检测有 90 % 是对的，所以结果阳性时，我有 90 % 的可能患病。”', en: '"The test is right 90 % of the time, so with a positive result I am ill with 90 %."' },
      fix: {
        de: 'Die 90 % gelten **getrennt für Kranke und für Gesunde**. Wie viele Positive wirklich krank sind, hängt zusätzlich davon ab, wie häufig die Krankheit ist: bei 5 % Kranken etwa 0,32, bei 20 % etwa 0,69.',
        zh: '这个 90 % 是**分别对患者和健康人**说的。阳性的人里有多少真的患病，还要看这种病有多常见：患病比例 5 % 时约 0.32，20 % 时约 0.69。',
        en: 'The 90 % applies **separately to ill and to healthy people**. How many positives are really ill also depends on how common the illness is: about 0.32 with 5 % ill, about 0.69 with 20 %.'
      }
    },
    {
      claim: { de: '„P(krank | positiv) und P(positiv | krank) sind dasselbe.“', zh: '“P(患病 | 阳性) 和 P(阳性 | 患病) 是一回事。”', en: '"P(ill | positive) and P(positive | ill) are the same."' },
      fix: {
        de: 'Die Bedingung bestimmt den Nenner: einmal alle 56 Positiven, einmal alle 20 Kranken. Sind A und B vertauscht, fragt man etwas anderes. Gleich sind die Werte nur in Sonderfällen, etwa wenn beide Gruppen gleich groß sind.',
        zh: '条件决定分母：一个是全部 56 个阳性的人，另一个是全部 20 个患者。A 和 B 对调，问的就是另一件事。只有在特殊情况下两个值才相等，例如两组人数一样多时。',
        en: 'The condition fixes the denominator: once all 56 positives, once all 20 ill people. Swapping A and B asks something else. The values agree only in special cases, for instance when both groups are equally large.'
      }
    },
    {
      claim: { de: '„P(krank | positiv) = 18 : 400, denn es sind 400 Menschen.“', zh: '“P(患病 | 阳性) = 18 ÷ 400，因为一共有 400 人。”', en: '"P(ill | positive) = 18 ÷ 400, since there are 400 people."' },
      fix: {
        de: '18 : 400 = 0,045 ist die Wahrscheinlichkeit, dass jemand **krank und zugleich positiv** ist. Unter der Bedingung „positiv“ weiß man schon, dass das Ergebnis positiv ist, und teilt nur durch 56.',
        zh: '18 ÷ 400 = 0.045 是一个人**既患病又阳性**的概率。在“阳性”的条件下，我们已经知道结果是阳性，所以只除以 56。',
        en: '18 ÷ 400 = 0.045 is the probability that someone is **ill and positive at once**. Given “positive”, you already know the result is positive, so you divide by 56 only.'
      }
    },
    {
      claim: { de: '„Dann taugt der Test nichts.“', zh: '“那这个检测就没什么用。”', en: '"Then the test is useless."' },
      fix: {
        de: 'Doch. Vor dem Test liegt die Wahrscheinlichkeit für „krank“ bei 0,05. Nach „positiv“ sind es etwa 0,32, mehr als sechsmal so viel. Nach „negativ“ sind es nur etwa 0,006. Der Test sagt viel, aber nicht alles.',
        zh: '有用。检测之前，“患病”的概率是 0.05。结果阳性后约为 0.32，超过原来的六倍；结果阴性后只有约 0.006。检测提供了很多信息，但不是全部。',
        en: 'It is not. Before the test the probability of “ill” is 0.05. After “positive” it is about 0.32, more than six times as much. After “negative” it is only about 0.006. The test tells a lot, but not everything.'
      }
    }
  ],
  life: {
    de: `**Medizin:** Wenn ein erster Suchtest positiv ausfällt, zum Beispiel auf HIV, folgt ein zweiter, andersartiger Test zur Bestätigung. Erst dann steht die Diagnose fest.

**Sicherheitskontrolle:** Piept der Metalldetektor am Flughafen, liegt es meist an Gürtel, Schlüssel oder Münzen. Gefährliche Gegenstände sind sehr selten, deshalb wird erst einmal nachgeschaut.

**Nachrichten:** Liest du „Der Test erkennt fast alle Kranken“, dann frage nach: Wie oft schlägt er bei Gesunden an, und wie häufig ist die Krankheit?

In der nächsten Lektion, „Das Ziegenproblem“, ändert wieder eine neue Information die Wahrscheinlichkeiten.`,
    zh: `**医学：** 初步筛查（例如 HIV 筛查）呈阳性时，还要用另一种原理不同的检测来确认。确认之后才能下诊断。

**安检：** 机场的金属探测门响了，多半是因为皮带、钥匙或硬币。危险物品非常罕见，所以要先进一步检查。

**新闻：** 当你读到“这种检测能查出几乎所有患者”时，要追问：它对健康人误报的比例是多少？这种病有多常见？

下一课“三门问题”里，又是一条新信息改变了概率。`,
    en: `**Medicine:** when a first screening test is positive, for HIV for example, a second test of a different kind follows to confirm it. Only then is the diagnosis certain.

**Security checks:** when the metal detector at an airport beeps, it is usually a belt, keys or coins. Dangerous objects are very rare, so first someone takes a closer look.

**News:** when you read “the test detects almost all ill people”, ask: how often does it react to healthy people, and how common is the illness?

In the next lesson, “The Monty Hall problem”, new information changes the probabilities again.`
  },
  quiz: [
    {
      q: { de: 'Derselbe Test (90 % und 90 %), 400 Menschen, 10 % sind krank. Wie groß ist P(krank | positiv), berechnet mit der Vierfeldertafel?', zh: '同一种检测（90 % 和 90 %），400 人，其中 10 % 患病。用四格表计算，P(患病 | 阳性) 是多少？', en: 'The same test (90 % and 90 %), 400 people, 10 % are ill. Using the two-way table, what is P(ill | positive)?' },
      options: [
        { de: '36 : 72 = 0,5', zh: '36 ÷ 72 = 0.5', en: '36 ÷ 72 = 0.5' },
        { de: '36 : 40 = 0,9', zh: '36 ÷ 40 = 0.9', en: '36 ÷ 40 = 0.9' },
        { de: '36 : 400 = 0,09', zh: '36 ÷ 400 = 0.09', en: '36 ÷ 400 = 0.09' },
        { de: '40 : 400 = 0,1', zh: '40 ÷ 400 = 0.1', en: '40 ÷ 400 = 0.1' }
      ],
      answer: 0,
      explain: { de: '40 sind krank, davon 36 positiv. Von 360 Gesunden sind 36 positiv. Unter 72 Positiven sind 36 krank.', zh: '40 人患病，其中 36 人阳性。360 个健康人中有 36 人阳性。72 个阳性的人里有 36 人患病。', en: '40 are ill, 36 of them positive. Of 360 healthy people 36 are positive. Among 72 positives 36 are ill.' }
    },
    {
      q: { de: 'In der Tafel mit 5 % Kranken: Wie berechnet man P(positiv | gesund)?', zh: '在患病比例 5 % 的四格表中：P(阳性 | 健康) 怎样计算？', en: 'In the table with 5 % ill: how do you calculate P(positive | healthy)?' },
      options: [
        { de: '38 : 380', zh: '38 ÷ 380', en: '38 ÷ 380' },
        { de: '38 : 56', zh: '38 ÷ 56', en: '38 ÷ 56' },
        { de: '38 : 400', zh: '38 ÷ 400', en: '38 ÷ 400' }
      ],
      answer: 0,
      explain: { de: 'Die Bedingung ist „gesund“, also sind die 380 Gesunden der Nenner. 38 : 56 wäre P(gesund | positiv).', zh: '条件是“健康”，所以分母是 380 个健康人。38 ÷ 56 是 P(健康 | 阳性)。', en: 'The condition is “healthy”, so the 380 healthy people are the denominator. 38 ÷ 56 would be P(healthy | positive).' }
    },
    {
      q: { de: 'In der Tafel mit 5 % Kranken: Jemand ist negativ getestet. Wie groß ist P(krank | negativ)?', zh: '在患病比例 5 % 的四格表中：某人检测为阴性。P(患病 | 阴性) 是多少？', en: 'In the table with 5 % ill: someone tested negative. What is P(ill | negative)?' },
      options: [
        { de: '2 : 344', zh: '2 ÷ 344', en: '2 ÷ 344' },
        { de: '2 : 20', zh: '2 ÷ 20', en: '2 ÷ 20' },
        { de: '2 : 400', zh: '2 ÷ 400', en: '2 ÷ 400' },
        { de: '342 : 344', zh: '342 ÷ 344', en: '342 ÷ 344' }
      ],
      answer: 0,
      explain: { de: 'Die Bedingung „negativ“ umfasst 344 Menschen, davon sind 2 krank.', zh: '条件“阴性”包括 344 人，其中 2 人患病。', en: 'The condition “negative” covers 344 people, 2 of them ill.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 400 * 5 / 100, note: 'ill at 5 %' },
    { v: 380, calc: () => 400 - 20, note: 'healthy at 5 %' },
    { v: 18, calc: () => Math.round(20 * 0.9), note: 'ill positive' },
    { v: 2, calc: () => 20 - 18, note: 'ill negative' },
    { v: 38, calc: () => Math.round(380 * 0.1), note: 'healthy positive' },
    { v: 342, calc: () => 380 - 38, note: 'healthy negative' },
    { v: 56, calc: () => 18 + 38, note: 'positives' },
    { v: 344, calc: () => 2 + 342, note: 'negatives' },
    { v: 0.32, calc: () => 18 / 56, note: 'P(K|+) at 5 %' },
    { v: 0.90, calc: () => 18 / 20, note: 'P(+|K)' },
    { v: 80, calc: () => 400 * 20 / 100, note: 'ill at 20 %' },
    { v: 320, calc: () => 400 - 80, note: 'healthy at 20 %' },
    { v: 72, calc: () => Math.round(80 * 0.9), note: 'ill positive 20 %' },
    { v: 8, calc: () => 80 - 72, note: 'ill negative 20 %' },
    { v: 32, calc: () => Math.round(320 * 0.1), note: 'healthy positive 20 %' },
    { v: 288, calc: () => 320 - 32, note: 'healthy negative 20 %' },
    { v: 104, calc: () => 72 + 32, note: 'positives 20 %' },
    { v: 296, calc: () => 8 + 288, note: 'negatives 20 %' },
    { v: 0.69, calc: () => 72 / 104, note: 'P(K|+) at 20 %' },
    { v: 0.006, calc: () => 2 / 344, note: 'P(K|-) at 5 %' },
    { v: 0.045, calc: () => 18 / 400, note: 'P(K and +)' },
    { v: 0.05, calc: () => 20 / 400, note: 'prevalence' },
    { v: 0.095, calc: () => 0.95 * 0.1, note: 'tree path healthy positive' },
    { v: 0.14, calc: () => 0.05 * 0.9 + 0.95 * 0.1, note: 'P(+)' },
    { v: 36, calc: () => 400 * 0.1 * 0.9, note: 'quiz 1: ill positive (also healthy positive 360*0.1)' },
    { v: 72, calc: () => 36 + 360 * 0.1, note: 'quiz 1: positives' },
    { v: 0.5, calc: () => 36 / 72, note: 'quiz 1' },
    { v: 0.09, calc: () => 36 / 400, note: 'quiz 1 wrong option' },
    { v: 360, calc: () => 400 - 40, note: 'quiz 1: healthy' },
    { v: 40, calc: () => 400 * 0.1, note: 'quiz 1: ill' },
    { v: 400, calc: () => 20 * 20, note: 'figures in the 20 x 20 block' },
    { v: 90, calc: () => 100 * 18 / 20, note: 'sensitivity / specificity in %' },
    { v: 0.1, calc: () => 38 / 380, note: 'false positive rate; also 40 : 400' }
  ]
});
