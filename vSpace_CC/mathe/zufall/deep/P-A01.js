/* P-A01 · Wissen: Zufallsexperimente und Häufigkeiten / 随机试验与频数 / Chance experiments and frequencies */
Lab.deep({
  id: 'P-A01',
  lead: {
    de: 'Beim Würfeln weiß niemand vorher, welche Zahl kommt. Zählst du aber sehr viele Würfe, dann zeigt sich eine Ordnung: Beim fairen Würfel kommt jede Zahl in etwa **einem Sechstel** aller Würfe.',
    zh: '掷骰子之前，谁也不知道会出现哪个数。可是如果你数很多很多次，就能看出规律：均匀的骰子，每个数大约占全部次数的**六分之一**。',
    en: 'Before you throw a die, nobody knows which number will come. But if you count very many throws, a pattern appears: with a fair die each number comes up in about **one sixth** of all throws.'
  },
  seen: {
    de: `Du hast zuerst geschätzt, wie oft bei 60 Würfen die 6 kommt. Dann hast du mit **Werfen** oder **× 10** mindestens 60-mal gewürfelt. Über jeder Säule stand, wie oft diese Zahl kam. Deine Zahlen sind Zufall. Sie könnten zum Beispiel so aussehen:

<table><tr><th>Zahl</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>wie oft</td><td>9</td><td>12</td><td>8</td><td>11</td><td>8</td><td>12</td></tr></table>

Danach hast du auf die Säule der 6 geklickt. Sie wurde rot, und unter dem Bild stand, welchen Anteil die Sechsen haben. In unserem Beispiel: 12 von 60, also 0,2.

Zum Schluss hast du weitergewürfelt, bis es mindestens 3000 Würfe waren, und **Wahrscheinlichkeiten zeigen** eingeschaltet. Nun waren alle Säulen fast gleich hoch. Sie lagen nahe bei den gelben Strichen, also bei 1/6, das ist ungefähr 0,167.`,
    zh: `你先猜了掷 60 次时 6 会出现几次。然后用**掷一次**或 **× 10** 至少掷了 60 次。每根柱子上方写着这个数出现了几次。你得到的数是随机的，比如可能是这样：

<table><tr><th>点数</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>次数</td><td>9</td><td>12</td><td>8</td><td>11</td><td>8</td><td>12</td></tr></table>

接着你点击了 6 的柱子。柱子变红，图的下面写出了 6 占多大比例。在这个例子里：60 次中有 12 次，就是 0.2。

最后你一直掷到至少 3000 次，并打开了**显示概率**。这时所有柱子几乎一样高，都靠近黄色短线，也就是 1/6，大约 0.167。`,
    en: `First you guessed how often the 6 would come in 60 throws. Then you threw at least 60 times with **Throw** or **× 10**. Above each bar you could see how often that number came up. Your numbers are chance. They could look like this, for example:

<table><tr><th>Number</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>how often</td><td>9</td><td>12</td><td>8</td><td>11</td><td>8</td><td>12</td></tr></table>

Next you clicked the bar of the 6. It turned red, and below the picture you could read the share of the sixes. In our example: 12 out of 60, that is 0.2.

At the end you went on to at least 3000 throws and switched on **Show probabilities**. Now all bars were almost the same height. They were close to the yellow lines, that is, to 1/6, which is about 0.167.`
  },
  why: {
    de: `Würfeln ist ein [[zufallsexperiment]]: Es gibt sechs mögliche [[ergebnis|Ergebnisse]], aber keiner kann das nächste vorhersagen.

**Warum werden die Säulen gleich hoch?** Ein fairer Würfel ist gleichmäßig gebaut. Seine sechs Flächen sind gleich groß, und keine ist bevorzugt. Darum hat keine Zahl auf lange Sicht einen Vorteil.

**Warum beruhigen sich die Anteile erst nach vielen Würfen?** Stell dir vor, am Anfang läuft es wild: In 60 Würfen kommt 20-mal die 6. Das sind 10 Sechsen mehr als ein Sechstel. Nun würfelst du weiter. Wir nehmen an, dass dabei genau jeder sechste Wurf eine 6 ist. Die 10 zusätzlichen Sechsen bleiben, aber sie verteilen sich auf immer mehr Würfe:

<table><tr><th>Würfe</th><th>Sechsen</th><th>Anteil</th></tr><tr><td>60</td><td>20</td><td>0,333</td></tr><tr><td>600</td><td>110</td><td>0,183</td></tr><tr><td>6000</td><td>1010</td><td>0,168</td></tr></table>

Der Anteil rückt immer näher an 1/6, obwohl keine Sechs „zurückgenommen“ wird. Es ist wie ein Löffel Sirup: In einem Glas Wasser schmeckst du ihn stark, in einer Badewanne gar nicht, obwohl er noch da ist.

Der Würfel hat nämlich **kein Gedächtnis**. Auch nach vier Sechsen hintereinander ist die nächste 6 genauso wahrscheinlich wie immer.`,
    zh: `掷骰子是一个[[zufallsexperiment]]：有六种可能的[[ergebnis]]，但下一次是哪一种，谁也无法预言。

**为什么柱子会变得一样高？**均匀的骰子做得很匀称。它的六个面一样大，哪个面都不占便宜。所以从长期看，没有哪个数更有优势。

**为什么要掷很多次，比例才稳定下来？**假设一开始很不寻常：60 次里出现了 20 次 6，比六分之一多了 10 次。然后你继续掷。我们假定后面的投掷里正好每六次有一次是 6。多出来的 10 个 6 还在，但它们被分摊到越来越多的次数上：

<table><tr><th>次数</th><th>6 的个数</th><th>比例</th></tr><tr><td>60</td><td>20</td><td>0.333</td></tr><tr><td>600</td><td>110</td><td>0.183</td></tr><tr><td>6000</td><td>1010</td><td>0.168</td></tr></table>

比例越来越接近 1/6，可是一个 6 也没有被“收回”。这就像一勺糖浆：放在一杯水里，味道很浓；放在一浴缸水里，就尝不出来了，虽然它还在那里。

这是因为骰子**没有记忆**。即使连续出现了四个 6，下一次出现 6 的可能性还是和平时一样。`,
    en: `Throwing a die is a [[zufallsexperiment]]: there are six possible [[ergebnis|outcomes]], but nobody can predict the next one.

**Why do the bars become equally high?** A fair die is built evenly. Its six faces are the same size, and none is favoured. So in the long run no number has an advantage.

**Why do the shares settle only after many throws?** Imagine a wild start: in 60 throws the 6 comes 20 times. That is 10 sixes more than one sixth. Now you go on throwing. Let us suppose that exactly every sixth of these throws is a 6. The 10 extra sixes stay, but they are spread over more and more throws:

<table><tr><th>Throws</th><th>Sixes</th><th>Share</th></tr><tr><td>60</td><td>20</td><td>0.333</td></tr><tr><td>600</td><td>110</td><td>0.183</td></tr><tr><td>6000</td><td>1010</td><td>0.168</td></tr></table>

The share moves closer and closer to 1/6, although no six is “taken back”. It is like a spoonful of syrup: in a glass of water you taste it strongly, in a bathtub not at all, although it is still there.

After all, the die has **no memory**. Even after four sixes in a row the next 6 is just as likely as ever.`
  },
  formula: {
    intro: {
      de: 'Wie oft etwas kam, heißt [[abs_haeufigkeit]]. Der Anteil heißt [[rel_haeufigkeit]]. So rechnest du ihn aus:',
      zh: '某个结果出现了几次，叫做[[abs_haeufigkeit]]。它占的比例叫做[[rel_haeufigkeit]]。比例这样算：',
      en: 'How often something came up is its [[abs_haeufigkeit]]. Its share is the [[rel_haeufigkeit]]. You work it out like this:'
    },
    eq: { de: 'relative Häufigkeit = absolute Häufigkeit : Zahl der Würfe', zh: '频率 = 频数 ÷ 投掷次数', en: 'relative frequency = absolute frequency ÷ number of throws' },
    read: {
      de: 'Relative Häufigkeit ist gleich absolute Häufigkeit geteilt durch die Zahl der Würfe.',
      zh: '频率等于频数除以投掷次数。',
      en: 'Relative frequency equals absolute frequency divided by the number of throws.'
    },
    symbols: [
      [{ de: 'absolute Häufigkeit', zh: '频数', en: 'absolute frequency' }, { de: 'so oft kam die Zahl', zh: '这个数出现的次数', en: 'how often the number came up' }],
      [{ de: 'relative Häufigkeit', zh: '频率', en: 'relative frequency' }, { de: 'Anteil, eine Zahl von 0 bis 1', zh: '比例，0 到 1 之间的数', en: 'share, a number from 0 to 1' }]
    ],
    example: {
      de: 'Die 6 kam 12-mal bei 60 Würfen: 12 : 60 = 0,2. Das sind 20 %.',
      zh: '掷 60 次，6 出现了 12 次：12 ÷ 60 = 0.2，也就是 20 %。',
      en: 'The 6 came up 12 times in 60 throws: 12 ÷ 60 = 0.2. That is 20 %.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei 60 Würfen kommt genau 10-mal die 6.“', zh: '“掷 60 次，6 正好出现 10 次。”', en: '"In 60 throws the 6 comes exactly 10 times."' },
      fix: {
        de: '10 ist nur das, was man im Durchschnitt erwartet. Meistens sind es etwas mehr oder etwas weniger.',
        zh: '10 只是平均来说会出现的次数。多数情况下会多一点或少一点。',
        en: '10 is only what you expect on average. Mostly it is a bit more or a bit less.'
      }
    },
    {
      claim: { de: '„Lange kam keine 6, jetzt ist sie bald dran.“', zh: '“很久没出现 6 了，马上该轮到它了。”', en: '"There has been no 6 for a long time, so it is due now."' },
      fix: {
        de: 'Der Würfel merkt sich nichts. Bei jedem Wurf ist die Wahrscheinlichkeit für die 6 wieder 1/6.',
        zh: '骰子什么都不记得。每一次投掷，出现 6 的概率又是 1/6。',
        en: 'The die remembers nothing. In every throw the probability of a 6 is 1/6 again.'
      }
    },
    {
      claim: { de: '„12-mal die 6 ist immer mehr Glück als 10-mal die 6.“', zh: '“出现 12 个 6 总是比出现 10 个 6 运气更好。”', en: '"Throwing a 6 12 times is always luckier than throwing a 6 10 times."' },
      fix: {
        de: 'Es kommt auf die Zahl der Würfe an. 12 von 100 sind der Anteil 0,12. 10 von 40 sind 0,25, also viel mehr.',
        zh: '要看一共掷了多少次。100 次中有 12 次，比例是 0.12；40 次中有 10 次是 0.25，大得多。',
        en: 'It depends on the number of throws. 12 out of 100 is a share of 0.12. 10 out of 40 is 0.25, which is much more.'
      }
    }
  ],
  life: {
    de: `Zufall steckt in Brettspielen mit Würfeln und im Münzwurf vor einem Fußballspiel. Anteile begegnen dir auch beim Sport: Trifft jemand beim Basketball 7 von 10 Würfen, ist die relative Häufigkeit der Treffer 0,7.

In der nächsten Lektion „Mittelwert und Median auf der Wippe“ fasst du viele Zahlen zu einer einzigen zusammen.`,
    zh: `用骰子玩的桌游、足球比赛前抛硬币，里面都有偶然。在体育里你也会遇到比例：打篮球时投 10 次进了 7 次，命中的频率就是 0.7。

下一课《跷跷板上的平均数和中位数》里，你会用一个数来概括很多数。`,
    en: `Chance is part of board games with dice and of the coin toss before a football match. You also meet shares in sport: if someone scores 7 of 10 shots in basketball, the relative frequency of hits is 0.7.

In the next lesson, “Mean and median on the seesaw”, you sum up many numbers in a single one.`
  },
  quiz: [
    {
      q: { de: 'In 40 Würfen kam 8-mal die 3. Wie groß ist die relative Häufigkeit der 3?', zh: '掷 40 次，3 出现了 8 次。3 的频率是多少？', en: 'In 40 throws the 3 came up 8 times. What is the relative frequency of the 3?' },
      options: [
        { de: '0,2', zh: '0.2', en: '0.2' },
        { de: '8', zh: '8', en: '8' },
        { de: '0,8', zh: '0.8', en: '0.8' },
        { de: '5', zh: '5', en: '5' }
      ],
      answer: 0,
      explain: { de: '8 : 40 = 0,2. Die 8 ist die absolute Häufigkeit.', zh: '8 ÷ 40 = 0.2。8 是频数。', en: '8 ÷ 40 = 0.2. The 8 is the absolute frequency.' }
    },
    {
      q: { de: 'Lea hat bei einem fairen Würfel dreimal hintereinander eine 2 gewürfelt. Welche Zahl ist beim nächsten Wurf am wahrscheinlichsten?', zh: '莱娅用均匀的骰子连续掷出了三个 2。下一次哪个数最可能出现？', en: 'Lea has thrown a 2 three times in a row with a fair die. Which number is most likely in the next throw?' },
      options: [
        { de: 'Keine: Alle sechs Zahlen sind gleich wahrscheinlich.', zh: '没有：六个数的可能性都一样。', en: 'None: all six numbers are equally likely.' },
        { de: 'Die 2', zh: '2', en: 'The 2' },
        { de: 'Jede Zahl außer der 2', zh: '除了 2 以外的每一个数', en: 'Every number except the 2' }
      ],
      answer: 0,
      explain: { de: 'Der Würfel hat kein Gedächtnis. Jede Zahl hat wieder die Wahrscheinlichkeit 1/6.', zh: '骰子没有记忆。每个数的概率又都是 1/6。', en: 'The die has no memory. Each number again has probability 1/6.' }
    },
    {
      q: { de: 'Du zählst bei jedem Wurf die gewürfelte Zahl. Was ergeben alle sechs absoluten Häufigkeiten zusammen?', zh: '你把每次掷出的数都记下来。六个频数加在一起等于什么？', en: 'You count the number thrown in every throw. What do the six absolute frequencies add up to?' },
      options: [
        { de: 'die Zahl der Würfe', zh: '投掷次数', en: 'the number of throws' },
        { de: 'immer 1', zh: '总是 1', en: 'always 1' },
        { de: 'immer 21', zh: '总是 21', en: 'always 21' }
      ],
      answer: 0,
      explain: { de: 'Jeder Wurf wird genau einmal gezählt, in genau einer Säule.', zh: '每一次投掷正好被数一次，记在正好一根柱子里。', en: 'Every throw is counted exactly once, in exactly one bar.' }
    }
  ],
  ledger: [
    { v: 60, calc: () => 9 + 12 + 8 + 11 + 8 + 12, note: 'sample throws' },
    { v: 9, calc: () => 9, note: 'sample count' }, { v: 12, calc: () => 12, note: 'sample count' },
    { v: 8, calc: () => 8, note: 'sample count' }, { v: 11, calc: () => 11, note: 'sample count' },
    { v: 0.2, calc: () => 12 / 60, note: 'rel 6 in sample' },
    { v: 20, calc: () => 100 * 12 / 60, note: 'percent; also sixes in the wild start' },
    { v: 3000, calc: () => 3000, note: 'lesson task' },
    { v: 0.167, calc: () => 1 / 6, note: 'P per number' },
    { v: 10, calc: () => 20 - 60 / 6, note: 'extra sixes' },
    { v: 0.333, calc: () => 20 / 60, note: 'share at 60' },
    { v: 600, calc: () => 600, note: 'thought experiment' },
    { v: 110, calc: () => 20 + 540 / 6, note: 'sixes at 600' },
    { v: 0.183, calc: () => 110 / 600, note: 'share at 600' },
    { v: 6000, calc: () => 6000, note: 'thought experiment' },
    { v: 1010, calc: () => 20 + 5940 / 6, note: 'sixes at 6000' },
    { v: 0.168, calc: () => 1010 / 6000, note: 'share at 6000' },
    { v: 0.12, calc: () => 12 / 100, note: 'mistake example' },
    { v: 0.25, calc: () => 10 / 40, note: 'mistake example' },
    { v: 0.7, calc: () => 7 / 10, note: 'basketball' },
    { v: 100, calc: () => 100, note: 'given: throws in mistake example' }, { v: 40, calc: () => 40, note: 'given: throws in mistake and quiz' }
  ]
});
