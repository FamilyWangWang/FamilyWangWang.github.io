/* P-C04 · Wissen: Buffons Nadel: π durch Zufall / 蒲丰投针：用随机求 π / Buffon's needle: π by chance */
Lab.deep({
  id: 'P-C04',
  lead: {
    de: 'Wirft man Nadeln, die genau so lang sind wie eine Diele breit ist, zufällig auf den Boden, so kreuzt eine Nadel mit der [[wahrscheinlichkeit|Wahrscheinlichkeit]] **2/π** eine Fuge. Deshalb kann man die Kreiszahl π schätzen, indem man nur wirft und zählt.',
    zh: '把长度正好等于木条宽度的针随机扔到地板上，一根针压到缝的[[wahrscheinlichkeit|概率]]是 **2/π**。因此，只要投针和计数，就能估计圆周率 π。',
    en: 'If you drop needles that are exactly as long as a floorboard is wide at random, a needle crosses a joint with the [[wahrscheinlichkeit|probability]] **2/π**. So you can estimate the circle number π just by throwing and counting.'
  },
  seen: {
    de: `Auf dem Holzboden im 3D-Bild liegen 8 Dielen nebeneinander. Mit den Knöpfen **+1**, **+10**, **+100** und **+1000** hinter **Nadeln werfen:** hast du Nadeln fallen lassen. Jede landet an einer zufälligen Stelle und in einer zufälligen Richtung. Kreuzt sie eine Fuge (oder ragt sie am Rand über den Boden hinaus), wird sie rot, sonst bleibt sie stahlgrau.

Unter dem Bild zählt eine Zeile mit: die Anzahl **n** der Nadeln, die Anzahl **k** über einer Fuge, den Anteil in Prozent und die Schätzung **π ≈ 2n / k**. Darüber zeigt der Graph „Schätzwert für π“ diese Schätzung als rote Kurve. Nach jedem Knopfdruck kommt ein neuer Punkt dazu, auch wenn du viele Nadeln auf einmal geworfen hast. Die gestrichelte grüne Linie ist π. Die n-Achse ist so geteilt, dass von 1 bis 10 gleich viel Platz ist wie von 100 bis 1000.

Zuerst hast du den Anteil vorhergesagt. Richtig ist: **knapp zwei Drittel**. Dann hast du mindestens 500 Nadeln geworfen und schließlich 5000. Am Anfang springt die rote Kurve stark, später wackelt sie nur noch wenig um π.

Deine Zahlen sind jedes Mal andere, weil der Zufall entscheidet. So sehen **typische** Werte aus:

<table><tr><th>n</th><th>k etwa</th><th>Anteil etwa</th><th>Schätzung für π oft daneben um</th></tr><tr><td>500</td><td>318</td><td>64 %</td><td>0,1</td></tr><tr><td>5000</td><td>3183</td><td>64 %</td><td>0,03</td></tr></table>`,
    zh: `3D 画面中的木地板由 8 根并排的木条组成。你用**投针：**后面的按钮 **+1**、**+10**、**+100** 和 **+1000** 投针。每根针落在随机的位置，朝着随机的方向。如果它压到缝（或者在边缘处伸出地板外），就变成红色，否则保持钢灰色。

画面下方有一行文字在计数：针数 **n**、压在缝上的针数 **k**、所占百分比，以及估计值 **π ≈ 2n / k**。上面标题为“π 的估计值”的图像用红色曲线画出估计值。每按一次按钮就增加一个新点，即使一次投了很多根针。绿色虚线是 π。n 轴的刻度是这样的：从 1 到 10 占的长度和从 100 到 1000 一样。

你先预测了比例。正确答案是：**略少于三分之二**。然后投了至少 500 根针，最后投到 5000 根。开始时红色曲线跳动很大，后来只在 π 附近小幅摆动。

你得到的数每次都不一样，因为由随机决定。下面是**典型**的数值：

<table><tr><th>n</th><th>k 大约</th><th>比例大约</th><th>π 的估计值常见偏差</th></tr><tr><td>500</td><td>318</td><td>64%</td><td>0.1</td></tr><tr><td>5000</td><td>3183</td><td>64%</td><td>0.03</td></tr></table>`,
    en: `The wooden floor in the 3D view has 8 boards side by side. With the buttons **+1**, **+10**, **+100** and **+1000** after **Throw needles:** you dropped needles. Each lands at a random place and points in a random direction. If it crosses a joint (or sticks out over the edge of the floor) it turns red, otherwise it stays steel grey.

A line below the view keeps count: the number **n** of needles, the number **k** across a joint, the share in percent and the estimate **π ≈ 2n / k**. Above it, the graph "Estimate of π" shows this estimate as a red curve. Each press of a button adds one new point, even if you threw many needles at once. The dashed green line is π. The n axis is divided so that the step from 1 to 10 takes as much room as the step from 100 to 1000.

First you predicted the share. The right answer is **just under two thirds**. Then you threw at least 500 needles and finally 5000. At the start the red curve jumps a lot, later it only wobbles a little around π.

Your numbers are different every time, because chance decides. These are **typical** values:

<table><tr><th>n</th><th>k about</th><th>share about</th><th>estimate of π often off by</th></tr><tr><td>500</td><td>318</td><td>64 %</td><td>0.1</td></tr><tr><td>5000</td><td>3183</td><td>64 %</td><td>0.03</td></tr></table>`
  },
  why: {
    de: `Die Überlegung hat zwei Schritte: erst die Richtung festhalten, dann über alle Richtungen mitteln.

**Schritt 1: eine feste Richtung.** Die Nadel habe die Länge d, so breit wie eine Diele, und bilde mit der Querrichtung (senkrecht zu den Fugen) den Winkel θ. Quer zu den Fugen gemessen ist sie dann nur d · |[[kosinus|cos]] θ| breit, wie ihr Schatten. Sie kreuzt eine Fuge, wenn ihre Mitte näher an der Fuge liegt als die Hälfte dieser Breite. Auf jeder Diele ist das auf zwei Streifen der Fall, einer an jeder Seite, zusammen d · |cos θ| breit. Die Mitte landet überall gleich wahrscheinlich. Also ist die Chance gleich dem Anteil der Streifen an der Dielenbreite:

d · |cos θ| : d = |cos θ|

Bei θ = 0° (quer) ist sie 1, bei θ = 60° nur 0,5, bei θ = 90° (längs) ist sie 0.

**Schritt 2: alle Richtungen.** Jede Richtung ist gleich wahrscheinlich, also brauchen wir den Mittelwert von |cos θ|. Zeichne dazu die rechte Hälfte eines Kreises mit Radius 1. Sie läuft vom tiefsten Punkt (θ = −90°) bis zum höchsten Punkt (θ = 90°); θ ist der Winkel zwischen dem Radius und der Waagrechten. Zerlege ihn in sehr viele winzige, gleich lange Stücke. Beim Winkel θ ist ein Stück fast gerade und steht senkrecht auf dem Radius. Deshalb bildet es mit der Senkrechten den Winkel θ, und ein Stück der Länge s steigt um fast genau s · cos θ in die Höhe. Alle Höhenschritte zusammen ergeben den Durchmesser 2. Alle Stücke zusammen ergeben die Bogenlänge π. Der durchschnittliche Faktor cos θ ist deshalb

2 : π ≈ 0,637

Die andere Hälfte der Richtungen liefert wegen der Betragsstriche dieselben Werte. Der Kreis steckt also doch im Versuch: in den Richtungen der Nadel.

**Von der Wahrscheinlichkeit zum Zählen.** Die relative Häufigkeit k/n liegt bei vielen Würfen meist nahe an 2/π. Aus k/n ≈ 2/π folgt π ≈ 2n/k.

Es ist wie bei einer Münze: Nach 10 Würfen kann „Kopf“ leicht 7-mal erscheinen, nach 10 000 Würfen liegt der Anteil fast sicher nahe bei der Hälfte.

Beim Nadelwurf brauchst du also keinen Winkel zu messen und keinen Kreis zu zeichnen. Das Mitteln über die Richtungen erledigt der Zufall selbst, weil er mit jeder neuen Nadel wieder eine andere Richtung auswählt.`,
    zh: `推理分两步：先固定方向，再对所有方向求平均。

**第一步：固定一个方向。**设针长为 d，等于木条宽度，针与横向（垂直于缝的方向）的夹角为 θ。那么垂直于缝量出来，它只有 d · |[[kosinus|cos]] θ| 宽，就像它的影子。如果针的中点到缝的距离小于这个宽度的一半，针就压到缝。在每根木条上，这样的区域是两条窄带，两边各一条，合起来宽 d · |cos θ|。中点落在任何地方的可能性都一样。所以概率等于窄带占木条宽度的比例：

d · |cos θ| ÷ d = |cos θ|

θ = 0°（横放）时为 1，θ = 60° 时只有 0.5，θ = 90°（顺放）时为 0。

**第二步：所有方向。**每个方向的可能性相同，所以需要 |cos θ| 的平均值。画一个半径为 1 的圆的右半部分。它从最低点（θ = −90°）走到最高点（θ = 90°）；θ 是半径与水平方向的夹角。把它分成许许多多很短的、长度相等的小段。在角度 θ 处，一个小段几乎是直的，并且与半径垂直。所以它与竖直方向的夹角是 θ，长为 s 的小段升高几乎正好 s · cos θ。所有升高的高度加起来就是直径 2。所有小段加起来就是弧长 π。因此因子 cos θ 的平均值是

2 ÷ π ≈ 0.637

由于取了绝对值，另一半方向给出同样的数值。所以实验里其实藏着圆：藏在针的方向里。

**从概率到计数。**投很多次时，频率 k/n 通常接近 2/π。由 k/n ≈ 2/π 得 π ≈ 2n/k。

这和抛硬币一样：抛 10 次，“正面”很容易出现 7 次；抛 10 000 次，它的比例几乎肯定接近一半。

所以投针时你不用量任何角度，也不用画圆。对方向求平均这件事由随机自己完成，因为每根新针又会选到另一个方向。`,
    en: `The argument has two steps: first keep the direction fixed, then average over all directions.

**Step 1: one fixed direction.** Let the needle have length d, as wide as a board, and make the angle θ with the cross direction (at right angles to the joints). Measured across the joints it is then only d · |[[kosinus|cos]] θ| wide, like its shadow. It crosses a joint if its middle is closer to the joint than half of this width. On each board this happens in two strips, one at each side, together d · |cos θ| wide. The middle is equally likely to land anywhere. So the chance equals the share of the strips in the board width:

d · |cos θ| ÷ d = |cos θ|

At θ = 0° (across) it is 1, at θ = 60° only 0.5, at θ = 90° (along) it is 0.

**Step 2: all directions.** Every direction is equally likely, so we need the mean of |cos θ|. Draw the right half of a circle with radius 1. It runs from the lowest point (θ = −90°) to the highest point (θ = 90°); θ is the angle between the radius and the horizontal. Cut it into very many tiny pieces of equal length. At the angle θ a piece is almost straight and at right angles to the radius. So it makes the angle θ with the vertical, and a piece of length s climbs by almost exactly s · cos θ. All the climbs together make the diameter 2. All the pieces together make the arc length π. So the average factor cos θ is

2 ÷ π ≈ 0.637

The other half of the directions gives the same values because of the absolute value bars. So there is a circle in the experiment after all: in the directions of the needle.

**From probability to counting.** With many throws the relative frequency k/n is usually close to 2/π. From k/n ≈ 2/π follows π ≈ 2n/k.

It is like a coin: after 10 tosses "heads" can easily show up 7 times, after 10,000 tosses its share is almost certainly close to one half.

So when dropping needles you do not have to measure any angle or draw any circle. Chance does the averaging over the directions by itself, because every new needle picks another direction.`
  },
  formula: {
    intro: {
      de: 'Für Nadeln, die genau so lang sind, wie die Dielen breit sind:',
      zh: '当针长正好等于木条宽度时：',
      en: 'For needles exactly as long as the boards are wide:'
    },
    eq: 'P = 2 / π    π ≈ 2 · n / k',
    read: {
      de: 'P ist gleich zwei durch Pi. Pi ist ungefähr zwei mal n durch k.',
      zh: 'P 等于二除以派。派约等于二乘 n 除以 k。',
      en: 'P equals two over pi. Pi is about two times n over k.'
    },
    symbols: [
      ['P', { de: 'Wahrscheinlichkeit, dass eine Nadel eine Fuge kreuzt (ohne Einheit)', zh: '一根针压到缝的概率（无单位）', en: 'probability that a needle crosses a joint (no unit)' }],
      ['n', { de: 'Anzahl der geworfenen Nadeln', zh: '投出的针数', en: 'number of needles thrown' }],
      ['k', { de: 'Anzahl der Nadeln über einer Fuge (mindestens 1)', zh: '压在缝上的针数（至少为 1）', en: 'number of needles across a joint (at least 1)' }]
    ],
    example: {
      de: `Bei 500 Nadeln mit 318 Treffern:

π ≈ 2 · 500 : 318 ≈ **3,145**

Bei 5000 Nadeln mit 3183 Treffern:

π ≈ 2 · 5000 : 3183 ≈ **3,142**

Ein echter Lauf trifft π selten so gut: Die Trefferzahl schwankt. Schon 10 Treffer weniger bei 500 Nadeln ergeben 2 · 500 : 308 ≈ 3,247.`,
      zh: `500 根针中有 318 根压缝：

π ≈ 2 × 500 ÷ 318 ≈ **3.145**

5000 根针中有 3183 根压缝：

π ≈ 2 × 5000 ÷ 3183 ≈ **3.142**

实际实验很少这么接近 π：压缝的针数会波动。500 根针时只要少 10 根压缝，就得到 2 × 500 ÷ 308 ≈ 3.247。`,
      en: `With 500 needles and 318 hits:

π ≈ 2 · 500 ÷ 318 ≈ **3.145**

With 5000 needles and 3183 hits:

π ≈ 2 · 5000 ÷ 3183 ≈ **3.142**

A real run seldom comes this close to π: the number of hits varies. Just 10 hits fewer with 500 needles give 2 · 500 ÷ 308 ≈ 3.247.`
    },
    deeper: {
      de: `**Probe für den Mittelwert:** Nimm die sechs Winkel 7,5°, 22,5°, 37,5°, 52,5°, 67,5° und 82,5°. Der Mittelwert ihrer Kosinuswerte ist etwa 0,638, schon sehr nahe an 2/π.

**Kürzere Nadeln:** Ist die Nadel l lang und die Diele d breit (l höchstens so groß wie d), so gilt mit derselben Überlegung P = 2 · l : (π · d).`,
      zh: `**验证平均值：**取 7.5°、22.5°、37.5°、52.5°、67.5° 和 82.5° 这六个角。它们余弦值的平均约为 0.638，已经很接近 2/π。

**更短的针：**如果针长 l，木条宽 d（l 不超过 d），按同样的推理有 P = 2 · l ÷ (π · d)。`,
      en: `**Check of the mean:** take the six angles 7.5°, 22.5°, 37.5°, 52.5°, 67.5° and 82.5°. The mean of their cosines is about 0.638, already very close to 2/π.

**Shorter needles:** if the needle has length l and the board width d (l not larger than d), the same argument gives P = 2 · l ÷ (π · d).`
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Nadel kreuzt eine Fuge oder nicht, also ist die Chance 50 %.“', zh: '“针要么压缝，要么不压缝，所以概率是 50%。”', en: '"A needle either crosses a joint or it does not, so the chance is 50 %."' },
      fix: {
        de: 'Zwei mögliche Ausgänge müssen nicht gleich wahrscheinlich sein. Hier ist „Fuge“ mit 2/π ≈ 64 % deutlich häufiger als „keine Fuge“ mit etwa 36 %.',
        zh: '两种可能的结果不一定同样可能。这里“压缝”的概率是 2/π ≈ 64%，明显多于约 36% 的“不压缝”。',
        en: 'Two possible outcomes need not be equally likely. Here "joint", with 2/π ≈ 64 %, is clearly more frequent than "no joint", with about 36 %.'
      }
    },
    {
      claim: { de: '„Mit mehr Nadeln wird die Schätzung mit jedem Wurf besser.“', zh: '“针投得越多，每投一次估计值就好一点。”', en: '"With more needles the estimate gets better with every throw."' },
      fix: {
        de: 'Die rote Kurve kann sich von π auch wieder entfernen. Nur die **typische** Abweichung wird kleiner, und zwar wie 1/√n.',
        zh: '红色曲线也可能重新远离 π。变小的只是**典型**误差，而且是按 1/√n 变小。',
        en: 'The red curve can move away from π again. Only the **typical** error gets smaller, and it does so like 1/√n.'
      }
    },
    {
      claim: { de: '„Nach vielen Nadeln ohne Fuge ist bald wieder eine Fuge fällig.“', zh: '“连续很多根针都没压缝，下一根就该压缝了。”', en: '"After many needles without a joint, a joint is due soon."' },
      fix: {
        de: 'Die Nadeln wissen nichts voneinander. Jeder neue Wurf kreuzt mit derselben Wahrscheinlichkeit 2/π, egal was vorher geschah.',
        zh: '针与针之间互不相干。不管之前发生了什么，每次新投出的针压缝的概率都是 2/π。',
        en: 'The needles know nothing of each other. Every new throw crosses with the same probability 2/π, whatever happened before.'
      }
    },
    {
      claim: { de: '„Die Formel π ≈ 2n/k gilt für jede Nadellänge.“', zh: '“公式 π ≈ 2n/k 对任何针长都成立。”', en: '"The formula π ≈ 2n/k holds for any needle length."' },
      fix: {
        de: 'Sie gilt nur, wenn die Nadel genau so lang ist, wie die Diele breit ist. Ist die Nadel nur halb so lang, ist P = 1/π, und dann ist π ≈ n/k.',
        zh: '只有针长正好等于木条宽度时才成立。如果针长只有一半，P = 1/π，这时 π ≈ n/k。',
        en: 'It holds only when the needle is exactly as long as the board is wide. If the needle is half as long, P = 1/π, and then π ≈ n/k.'
      }
    }
  ],
  life: {
    de: `**[[monte_carlo|Monte-Carlo-Methode]]:** Wissenschaft und Technik lösen manche Aufgaben, die schwer auszurechnen sind, mit sehr vielen Zufallsversuchen am Computer, so wie du hier π geschätzt hast. Programme für Filmbilder verfolgen zum Beispiel zufällig gewählte Lichtwege. Mit wenigen Wegen rauscht das Bild, mit mehr Wegen wird es ruhiger.

**Umfragen:** Auch eine Umfrage mit zufällig ausgewählten Personen schätzt einen Anteil. Ihre typische Abweichung schrumpft ebenfalls wie 1/√n: Um sie zu halbieren, braucht man viermal so viele Befragte.

**Selbst probieren:** Mit Zahnstochern und Linien im Abstand einer Zahnstocherlänge kannst du den Versuch auf Papier nachmachen. Wirf sie so, dass du nicht zielst.

In der nächsten Lektion **Das Galtonbrett: Binomialverteilung** lässt du Kugeln durch Stifte fallen und siehst, wie aus vielen Zufällen eine regelmäßige Form entsteht.`,
    zh: `**[[monte_carlo|蒙特卡罗方法]]：**有些难以直接计算的问题，科学和技术中是靠在计算机上做大量随机试验来解决的，就像你在这里估计 π 一样。例如制作电影画面的程序会追踪随机选取的光线路径。路径少时画面有噪点，路径多了画面就平稳。

**民意调查：**随机抽人做调查，也是在估计一个比例。它的典型误差同样按 1/√n 缩小：要让误差减半，需要四倍的受访者。

**自己动手：**用牙签，在纸上画间距等于牙签长度的平行线，就能重做这个实验。投的时候不要瞄准。

在下一课**高尔顿板：二项分布**中，你将让小球穿过钉子落下，看看许多次随机怎样形成一个有规律的形状。`,
    en: `**[[monte_carlo|Monte Carlo method]]:** science and technology solve some problems that are hard to calculate with very many random trials on a computer, just as you estimated π here. Programs that make film pictures, for example, follow randomly chosen light paths. With few paths the picture is grainy, with more paths it gets calmer.

**Opinion polls:** a poll of randomly chosen people also estimates a share. Its typical error shrinks like 1/√n too: to halve it you need four times as many people.

**Try it yourself:** with toothpicks and lines one toothpick length apart you can repeat the experiment on paper. Throw them without aiming.

In the next lesson, **The Galton board: binomial distribution**, you let balls fall through pins and see how many chance events build a regular shape.`
  },
  quiz: [
    {
      q: { de: 'Nadellänge = Dielenbreite. Von 200 Nadeln kreuzen 125 eine Fuge. Welche Schätzung für π ergibt sich?', zh: '针长 = 木条宽。200 根针中有 125 根压缝。由此得到 π 的估计值是多少？', en: 'Needle length = board width. 125 of 200 needles cross a joint. Which estimate of π follows?' },
      options: [
        { de: '3,2', zh: '3.2', en: '3.2' },
        { de: '1,6', zh: '1.6', en: '1.6' },
        { de: '0,625', zh: '0.625', en: '0.625' },
        { de: '2,5', zh: '2.5', en: '2.5' }
      ],
      answer: 0,
      explain: { de: 'π ≈ 2 · n / k = 400 : 125 = 3,2. Ohne die 2 erhält man 1,6, und 0,625 ist nur der Anteil k/n.', zh: 'π ≈ 2 · n / k = 400 ÷ 125 = 3.2。漏掉 2 会得到 1.6，而 0.625 只是比例 k/n。', en: 'π ≈ 2 · n / k = 400 ÷ 125 = 3.2. Without the 2 you get 1.6, and 0.625 is only the share k/n.' }
    },
    {
      q: { de: 'Nadellänge = Dielenbreite. Eine Nadel liegt im Winkel θ = 60° zur Querrichtung, ihre Mitte landet zufällig. Wie groß ist die Chance, dass sie eine Fuge kreuzt?', zh: '针长 = 木条宽。针与横向的夹角 θ = 60°，中点位置随机。它压到缝的概率是多少？', en: 'Needle length = board width. A needle makes the angle θ = 60° with the cross direction, and its middle lands at random. What is the chance that it crosses a joint?' },
      options: [
        { de: '50 %', zh: '50%', en: '50 %' },
        { de: '64 %', zh: '64%', en: '64 %' },
        { de: '87 %', zh: '87%', en: '87 %' },
        { de: '100 %', zh: '100%', en: '100 %' }
      ],
      answer: 0,
      explain: { de: 'Bei fester Richtung ist die Chance |cos θ| = cos 60° = 0,5. 64 % ist der Mittelwert über alle Richtungen, 87 % wäre sin 60°.', zh: '方向固定时概率是 |cos θ| = cos 60° = 0.5。64% 是对所有方向的平均值，87% 是 sin 60°。', en: 'With a fixed direction the chance is |cos θ| = cos 60° = 0.5. 64 % is the mean over all directions, 87 % would be sin 60°.' }
    },
    {
      q: { de: 'Die typische Abweichung der Schätzung schrumpft wie 1/√n. Bei 500 Nadeln beträgt sie etwa 0,1. Wie groß ist sie ungefähr bei 50 000 Nadeln?', zh: '估计值的典型误差按 1/√n 缩小。500 根针时约为 0.1。50 000 根针时大约是多少？', en: 'The typical error of the estimate shrinks like 1/√n. With 500 needles it is about 0.1. About how large is it with 50,000 needles?' },
      options: [
        { de: 'etwa 0,01', zh: '约 0.01', en: 'about 0.01' },
        { de: 'etwa 0,001', zh: '约 0.001', en: 'about 0.001' },
        { de: 'etwa 0,05', zh: '约 0.05', en: 'about 0.05' },
        { de: 'weiterhin etwa 0,1', zh: '仍约 0.1', en: 'still about 0.1' }
      ],
      answer: 0,
      explain: { de: 'n wird 100-mal so groß, √n also 10-mal so groß. Die Abweichung sinkt auf ein Zehntel: etwa 0,01.', zh: 'n 变为 100 倍，√n 就变为 10 倍。误差降到十分之一：约 0.01。', en: 'n becomes 100 times as large, so √n becomes 10 times as large. The error falls to one tenth: about 0.01.' }
    }
  ],
  ledger: (() => {
    const p = 2 / Math.PI;
    const err = n => 2 / (p * p) * Math.sqrt(p * (1 - p) / n);
    const cosMean = [7.5, 22.5, 37.5, 52.5, 67.5, 82.5].reduce((s, a) => s + Math.cos(a * Math.PI / 180), 0) / 6;
    return [
      { v: 8, calc: () => 8, note: 'boards on the floor (COLS)' },
      { v: 318, calc: () => Math.round(500 * p), note: 'expected hits, n = 500' },
      { v: 3183, calc: () => Math.round(5000 * p), note: 'expected hits, n = 5000' },
      { v: 64, calc: () => Math.round(100 * p), note: 'expected share in %' },
      { v: 36, calc: () => Math.round(100 * (1 - p)), note: 'no joint in %' },
      { v: 0.1, calc: () => Math.round(err(500) * 10) / 10, note: 'standard deviation of the estimate, n = 500' },
      { v: 0.03, calc: () => Math.round(err(5000) * 100) / 100, note: 'standard deviation, n = 5000' },
      { v: 0.637, calc: () => p, note: '2/π' },
      { v: 0.5, calc: () => Math.cos(Math.PI / 3), note: 'cos 60°' },
      { v: 3.145, calc: () => 1000 / 318, note: 'example n = 500' },
      { v: 3.142, calc: () => 10000 / 3183, note: 'example n = 5000' },
      { v: 3.247, calc: () => 1000 / 308, note: '10 hits fewer' },
      { v: 0.638, calc: () => cosMean, note: 'mean of six cosines' },
      { v: 3.2, calc: () => 400 / 125, note: 'quiz 1' },
      { v: 1.6, calc: () => 200 / 125, note: 'quiz 1 wrong option' },
      { v: 0.625, calc: () => 125 / 200, note: 'quiz 1 wrong option' },
      { v: 87, calc: () => Math.round(100 * Math.sin(Math.PI / 3)), note: 'quiz 2 wrong option' },
      { v: 0.01, calc: () => 0.1 / Math.sqrt(100), note: 'quiz 3' }
    ];
  })()
});
