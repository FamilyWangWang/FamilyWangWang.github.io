/* P-B08 · Wissen: Das Glücksrad – Wahrscheinlichkeit als Winkel / 转盘：用角度表示概率 / The spinner: probability as an angle */
Lab.deep({
  id: 'P-B08',
  lead: {
    de: 'Bei einem fairen Glücksrad sagt dir der **Winkel** eines Feldes, wie groß seine [[wahrscheinlichkeit]] ist. Die Wahrscheinlichkeit ist genauso groß wie der Anteil des Feldes am ganzen Kreis: **P = Winkel : 360°**.',
    zh: '在一个公平的转盘上，一个区域的**角度**决定了它的[[wahrscheinlichkeit]]。区域占整个圆的几分之几，概率就是几分之几：**P = 角度 ÷ 360°**。',
    en: 'On a fair spinner the **angle** of a sector tells you how big its [[wahrscheinlichkeit]] is. The probability is exactly the share of the whole circle that the sector takes up: **P = angle ÷ 360°**.'
  },
  seen: {
    de: `Zuerst hast du ein Rad mit einem roten Feld von 180°, einem blauen von 90° und einem gelben von 90° gesehen. Daneben standen die Brüche: P(rot) = 1/2, P(blau) = 1/4 und P(gelb) = 1/4.

Dann solltest du schätzen, wie oft der Zeiger bei 600 Drehungen auf Rot landet. Rot ist ein Halbkreis, also erwartet man etwa 300-mal. Das Rad wurde dabei nicht wirklich 600-mal gedreht: Die Zahl folgt aus der Wahrscheinlichkeit.

Danach hast du selbst gebaut. Du hast mit den Reglern **rotes Feld** und **blaues Feld** in Schritten von 30° gearbeitet. Gelb bekam immer den Rest des Kreises. Am Anfang hatte jedes Feld 120°, also je 1/3.

<table><tr><th>Ziel</th><th>Rot</th><th>Blau</th><th>Gelb</th></tr><tr><td>Start</td><td>120° (1/3)</td><td>120° (1/3)</td><td>120° (1/3)</td></tr><tr><td>P(rot) = 1/4, P(blau) = 1/2</td><td>90° (1/4)</td><td>180° (1/2)</td><td>90° (1/4)</td></tr><tr><td>Gelb gewinnt in der Hälfte, Rot und Blau gleich</td><td>90° (1/4)</td><td>90° (1/4)</td><td>180° (1/2)</td></tr></table>`,
    zh: `一开始你看到一个转盘：红色区域 180°，蓝色 90°，黄色 90°。旁边写着分数：P(红) = 1/2，P(蓝) = 1/4，P(黄) = 1/4。

接着请你估计：转 600 次，指针大约有多少次停在红色上。红色是半圆，所以预计约 300 次。转盘并没有真的转 600 次：这个数是由概率推出来的。

然后你自己动手做转盘，用滑块**红色区域**和**蓝色区域**调节，每一步 30°。黄色总是得到圆剩下的部分。开始时每个区域都是 120°，即各为 1/3。

<table><tr><th>目标</th><th>红</th><th>蓝</th><th>黄</th></tr><tr><td>开始</td><td>120°（1/3）</td><td>120°（1/3）</td><td>120°（1/3）</td></tr><tr><td>P(红) = 1/4，P(蓝) = 1/2</td><td>90°（1/4）</td><td>180°（1/2）</td><td>90°（1/4）</td></tr><tr><td>黄色占一半，红蓝相等</td><td>90°（1/4）</td><td>90°（1/4）</td><td>180°（1/2）</td></tr></table>`,
    en: `First you saw a spinner with a red sector of 180°, a blue one of 90° and a yellow one of 90°. Next to it were the fractions: P(red) = 1/2, P(blue) = 1/4 and P(yellow) = 1/4.

Then you were asked to guess how often the pointer lands on red in 600 spins. Red is a semicircle, so you expect about 300 times. The spinner was not really spun 600 times: the number follows from the probability.

After that you built spinners yourself, using the sliders **red sector** and **blue sector** in steps of 30°. Yellow always got the rest of the circle. At the start every sector had 120°, so 1/3 each.

<table><tr><th>Goal</th><th>Red</th><th>Blue</th><th>Yellow</th></tr><tr><td>Start</td><td>120° (1/3)</td><td>120° (1/3)</td><td>120° (1/3)</td></tr><tr><td>P(red) = 1/4, P(blue) = 1/2</td><td>90° (1/4)</td><td>180° (1/2)</td><td>90° (1/4)</td></tr><tr><td>yellow wins half the time, red and blue equal</td><td>90° (1/4)</td><td>90° (1/4)</td><td>180° (1/2)</td></tr></table>`
  },
  why: {
    de: `Fair heißt: Der Zeiger kann an jeder Stelle des Randes stehen bleiben, und keine Stelle wird bevorzugt.

Zerschneide das Rad in Gedanken in 12 gleich große Stücke zu je 30°, wie eine Torte. Kein Stück ist bevorzugt, denn alle sind gleich groß, und der Zeiger bevorzugt keine Stelle. Also haben alle 12 Stücke dieselbe Wahrscheinlichkeit. Zusammen ergeben sie 1, denn irgendwo bleibt der Zeiger stehen. (Die Trennlinien selbst sind so dünn, dass wir sie vernachlässigen.) Jedes Stück hat also 1/12.

Ein Feld von 90° besteht aus 3 solchen Stücken. Seine Wahrscheinlichkeit ist deshalb 3/12 = 1/4. Und das ist genau 90° : 360°. Mit 360 Stücken zu je 1° klappt das für jeden ganzen Winkel: Ein Feld von α Grad hat α/360.

Hier sieht man auch, warum die **Anzahl** der Felder nicht reicht. „Drei Felder, also je 1/3“ stimmt nur, wenn die drei Felder gleich groß sind. Zufallsversuche, bei denen alle Ergebnisse gleich wahrscheinlich sind, heißen [[laplace|Laplace-Experimente]]. Die 12 Tortenstücke sind gleich wahrscheinlich, die drei farbigen Felder meist nicht.

Und was bedeutet „etwa 300 von 600“? Die Wahrscheinlichkeit sagt, welcher Anteil auf lange Sicht zu erwarten ist. Bei 600 echten Drehungen könnten es zum Beispiel 289 oder 312 Mal Rot sein.`,
    zh: `公平是指：指针可以停在圆周上的任何位置，没有哪个位置更受偏爱。

想象把转盘像蛋糕一样切成 12 个大小相同的小块，每块 30°。这些小块一样大，指针又不偏爱任何位置，所以没有哪一块更占优势，所以 12 块的概率相同。它们的概率之和是 1，因为指针总要停在某处。（分界线很细，忽略不计。）所以每一块的概率是 1/12。

90° 的区域由 3 个这样的小块组成，因此它的概率是 3/12 = 1/4。这正好是 90° ÷ 360°。如果切成 360 块、每块 1°，对任何整数角度都成立：α 度的区域概率是 α/360。

由此也能看出，为什么只数区域的**个数**是不够的。“三个区域，所以各是 1/3”只有在三个区域一样大时才对。所有结果都等可能的随机试验叫做[[laplace|拉普拉斯试验]]（[[laplace]]）。12 个小块是等可能的，三个彩色区域通常不是。

那么“600 次里约 300 次”是什么意思？概率说的是长期来看预计占多大比例。真的转 600 次，红色也可能出现 289 次或 312 次。`,
    en: `Fair means: the pointer can stop at any place on the rim, and no place is preferred.

Imagine cutting the spinner like a cake into 12 equal pieces of 30° each. No piece is preferred, because they are all the same size and the pointer favours no place. So all 12 pieces have the same probability. Together they make 1, because the pointer stops somewhere. (The dividing lines are so thin that we ignore them.) So each piece has 1/12.

A 90° sector is made of 3 such pieces. Its probability is therefore 3/12 = 1/4. And that is exactly 90° ÷ 360°. With 360 pieces of 1° each this works for every whole-number angle: a sector of α degrees has α/360.

This also shows why counting the **number** of sectors is not enough. "Three sectors, so 1/3 each" is only right if the three sectors are the same size. Chance experiments in which all outcomes are equally likely are called [[laplace|Laplace experiments]]. The 12 cake pieces are equally likely, the three coloured sectors usually are not.

And what does "about 300 out of 600" mean? The probability says which share you can expect in the long run. In 600 real spins red might come up 289 or 312 times, for example.`
  },
  formula: {
    intro: {
      de: 'Ein ganzer Kreis hat 360°. Der Anteil eines Feldes am Kreis ist sein Winkel geteilt durch 360°.',
      zh: '整个圆是 360°。一个区域占圆的比例，就是它的角度除以 360°。',
      en: 'A full circle has 360°. The share of a sector is its angle divided by 360°.'
    },
    eq: { de: 'P = α : 360°    α = P · 360°', zh: 'P = α ÷ 360°    α = P · 360°', en: 'P = α ÷ 360°    α = P · 360°' },
    read: {
      de: 'Wahrscheinlichkeit gleich Winkel durch 360 Grad. Umgekehrt: Winkel gleich Wahrscheinlichkeit mal 360 Grad.',
      zh: '概率等于角度除以 360 度。反过来：角度等于概率乘 360 度。',
      en: 'Probability equals angle divided by 360 degrees. The other way round: angle equals probability times 360 degrees.'
    },
    symbols: [
      ['P', { de: 'Wahrscheinlichkeit des Feldes, eine Zahl von 0 bis 1', zh: '该区域的概率，0 到 1 之间的数', en: 'probability of the sector, a number from 0 to 1' }],
      ['α', { de: 'Mittelpunktswinkel des Feldes in Grad (°)', zh: '该区域的圆心角，单位是度（°）', en: 'central angle of the sector in degrees (°)' }]
    ],
    example: {
      de: `Rot hat 180°: P(rot) = 180° : 360° = 1/2 = 50 %. Bei 600 Drehungen erwartest du etwa 600 · 1/2 = 300-mal Rot.

Du willst P(blau) = 1/2: α = 1/2 · 360° = 180°. Für P(rot) = 1/4 brauchst du α = 1/4 · 360° = 90°.

Für Gelb bleibt 360° − 90° − 180° = 90°, also P(gelb) = 1/4. Probe: 1/4 + 1/2 + 1/4 = 1.`,
      zh: `红色是 180°：P(红) = 180° ÷ 360° = 1/2 = 50 %。转 600 次，预计红色约 600 · 1/2 = 300 次。

想让 P(蓝) = 1/2：α = 1/2 · 360° = 180°。想让 P(红) = 1/4：α = 1/4 · 360° = 90°。

黄色剩下 360° − 90° − 180° = 90°，所以 P(黄) = 1/4。检验：1/4 + 1/2 + 1/4 = 1。`,
      en: `Red has 180°: P(red) = 180° ÷ 360° = 1/2 = 50%. In 600 spins you expect red about 600 · 1/2 = 300 times.

You want P(blue) = 1/2: α = 1/2 · 360° = 180°. For P(red) = 1/4 you need α = 1/4 · 360° = 90°.

Yellow is left with 360° − 90° − 180° = 90°, so P(yellow) = 1/4. Check: 1/4 + 1/2 + 1/4 = 1.`
    },
    deeper: {
      de: 'Manchmal ist es leichter, das Gegenteil zu rechnen. „Nicht Rot“ ist das Gegenereignis zu „Rot“. Beide zusammen füllen den ganzen Kreis, also gilt **P(nicht A) = 1 − P(A)**. Hat Rot 90°, dann hat „nicht Rot“ 270°, das sind 3/4.',
      zh: '有时算反面更简单。“不是红色”是“红色”的对立事件。两者合起来正好是整个圆，所以 **P(非 A) = 1 − P(A)**。红色是 90° 时，“不是红色”是 270°，即 3/4。',
      en: 'Sometimes it is easier to work out the opposite. "Not red" is the complementary event of "red". Together they fill the whole circle, so **P(not A) = 1 − P(A)**. If red has 90°, then "not red" has 270°, which is 3/4.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Es gibt drei Farben, also hat jede die Wahrscheinlichkeit 1/3.“', zh: '“有三种颜色，所以每种的概率都是 1/3。”', en: '"There are three colours, so each has probability 1/3."' },
      fix: {
        de: 'Das gilt nur, wenn alle drei Felder gleich groß sind (je 120°). Bei Rot 180°, Blau 90°, Gelb 90° ist P(rot) = 1/2, die anderen haben je 1/4.',
        zh: '只有三个区域一样大（各 120°）时才成立。红 180°、蓝 90°、黄 90° 时，P(红) = 1/2，另外两个各为 1/4。',
        en: 'That is only true if all three sectors are equal (120° each). With red 180°, blue 90°, yellow 90°, P(red) = 1/2 and the others have 1/4 each.'
      }
    },
    {
      claim: { de: '„Bei 600 Drehungen kommt Rot (180°) genau 300-mal.“', zh: '“转 600 次，红色（180°）正好出现 300 次。”', en: '"In 600 spins red (180°) comes up exactly 300 times."' },
      fix: {
        de: '300 ist nur der Wert, den man erwartet. Jede Drehung ist Zufall, deshalb liegt die echte Anzahl meist in der Nähe von 300, aber selten genau darauf.',
        zh: '300 只是预计值。每次转动都是随机的，实际次数通常在 300 附近，但很少正好是 300。',
        en: '300 is only the value you expect. Every spin is random, so the real count is usually close to 300 but rarely exactly 300.'
      }
    },
    {
      claim: { de: '„Dreimal hintereinander Rot – jetzt ist Blau dran!“', zh: '“连续三次红色了，这次该轮到蓝色了！”', en: '"Red three times in a row – now blue is due!"' },
      fix: {
        de: 'Ein faires Rad hat kein Gedächtnis. Die Felder sind nach drei roten Drehungen genauso groß wie vorher, also bleiben alle Wahrscheinlichkeiten gleich.',
        zh: '公平的转盘没有记忆。连续三次红色之后，各区域的大小和原来一样，所以所有概率都不变。',
        en: 'A fair spinner has no memory. After three reds the sectors are just as big as before, so all probabilities stay the same.'
      }
    },
    {
      claim: { de: '„Das Feld hat 90°, also ist P = 90 %.“', zh: '“区域是 90°，所以 P = 90 %。”', en: '"The sector is 90°, so P = 90%."' },
      fix: {
        de: 'Grad sind nicht Prozent. Das Ganze sind 360°, nicht 100. 90° : 360° = 1/4, das sind 25 %.',
        zh: '度数不是百分数。整个圆是 360°，不是 100。90° ÷ 360° = 1/4，即 25 %。',
        en: 'Degrees are not per cent. The whole is 360°, not 100. 90° ÷ 360° = 1/4, which is 25%.'
      }
    }
  ],
  life: {
    de: `**Schulfest:** Am Glücksrad bekommt der Hauptgewinn oft ein schmales Feld, der Trostpreis ein breites. Mit den Winkeln kannst du vorher ausrechnen, wie oft welcher Preis bei vielen Drehungen ungefähr vorkommt, wenn das Rad fair ist. Ein echtes Rad kann davon abweichen, etwa wenn eine Seite schwerer ist als die andere.

**Kreisdiagramme:** Hier rechnest du andersherum. Ein Anteil von 25 % bekommt einen Winkel von 90°, die Hälfte bekommt 180°.

In der nächsten Lektion, **Das Gesetz der großen Zahlen**, siehst du, was bei sehr vielen echten Zufallsversuchen mit dem gemessenen Anteil passiert.`,
    zh: `**校园游园会：** 抽奖转盘上，大奖的区域往往很窄，安慰奖的区域很宽。如果转盘公平，根据角度就能事先算出转很多次时各种奖品大约出现多少次。真实的转盘可能有偏差，比如一侧比另一侧重的时候。

**扇形统计图：** 这里反过来算。占 25 % 的部分画成 90° 的角，一半画成 180°。

下一课**大数定律**中，你会看到随机试验做很多很多次时，实际测得的比例会怎样变化。`,
    en: `**School fair:** on a prize wheel the main prize often gets a narrow sector and the consolation prize a wide one. If the wheel is fair, the angles let you work out in advance roughly how often each prize will come up in many spins. A real wheel can differ, for instance if one side is heavier than the other.

**Pie charts:** here you calculate the other way round. A share of 25% gets an angle of 90°, one half gets 180°.

In the next lesson, **The law of large numbers**, you will see what happens to the measured share when a chance experiment is repeated very many times.`
  },
  quiz: [
    {
      q: { de: 'Ein faires Glücksrad hat ein rotes Feld von 150°. Wie groß ist P(rot)?', zh: '一个公平的转盘上，红色区域是 150°。P(红) 是多少？', en: 'A fair spinner has a red sector of 150°. What is P(red)?' },
      options: [
        { de: '5/12', zh: '5/12', en: '5/12' },
        { de: '5/6', zh: '5/6', en: '5/6' },
        { de: '1/150', zh: '1/150', en: '1/150' }
      ],
      answer: 0,
      explain: { de: '150° : 360° = 5/12. Bei 5/6 hätte man durch 180° geteilt.', zh: '150° ÷ 360° = 5/12。得到 5/6 是因为除以了 180°。', en: '150° ÷ 360° = 5/12. You get 5/6 if you divide by 180°.' }
    },
    {
      q: { de: 'Auf einem fairen Rad soll P(blau) = 1/3 sein. Wie groß muss der Winkel des blauen Feldes sein (nur ein blaues Feld)?', zh: '在公平的转盘上要使 P(蓝) = 1/3。蓝色区域（只有一个）的角度应是多少？', en: 'On a fair spinner P(blue) should be 1/3. How big must the angle of the blue sector be (there is only one blue sector)?' },
      options: [
        { de: '120°', zh: '120°', en: '120°' },
        { de: '33°', zh: '33°', en: '33°' },
        { de: '60°', zh: '60°', en: '60°' }
      ],
      answer: 0,
      explain: { de: 'α = 1/3 · 360° = 120°.', zh: 'α = 1/3 · 360° = 120°。', en: 'α = 1/3 · 360° = 120°.' }
    },
    {
      q: { de: 'Rot hat 120° auf einem fairen Rad. Du drehst 300-mal. Wie oft erwartest du ungefähr Rot?', zh: '公平的转盘上红色是 120°。转 300 次，预计红色大约出现多少次？', en: 'Red has 120° on a fair spinner. You spin 300 times. About how often do you expect red?' },
      options: [
        { de: 'etwa 100-mal', zh: '约 100 次', en: 'about 100 times' },
        { de: 'etwa 120-mal', zh: '约 120 次', en: 'about 120 times' },
        { de: 'etwa 150-mal', zh: '约 150 次', en: 'about 150 times' }
      ],
      answer: 0,
      explain: { de: 'P(rot) = 120° : 360° = 1/3, und 300 · 1/3 = 100.', zh: 'P(红) = 120° ÷ 360° = 1/3，300 · 1/3 = 100。', en: 'P(red) = 120° ÷ 360° = 1/3, and 300 · 1/3 = 100.' }
    }
  ],
  ledger: [
    { v: 300, calc: () => 600 * 180 / 360, note: 'expected red in 600 spins' },
    { v: 90, calc: () => 360 / 4, note: 'angle for P = 1/4' },
    { v: 180, calc: () => 360 / 2, note: 'angle for P = 1/2' },
    { v: 90, calc: () => 360 - 90 - 180, note: 'yellow remainder' },
    { v: 120, calc: () => 360 / 3, note: 'start sectors; angle for 1/3' },
    { v: 12, calc: () => 360 / 30, note: 'pieces of 30°' },
    { v: 3, calc: () => 90 / 30, note: 'pieces in 90°' },
    { v: 270, calc: () => 360 - 90, note: 'not red' },
    { v: 50, calc: () => 180 / 360 * 100, note: '1/2 in percent' },
    { v: 25, calc: () => 90 / 360 * 100, note: '1/4 in percent' },
    { v: 100, calc: () => 300 * 120 / 360, note: 'quiz 3' }
  ]
});
