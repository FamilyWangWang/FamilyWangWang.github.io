/* P-D04 · Wissen: Die Irrfahrt / 随机游走 / The random walk */
Lab.deep({
  id: 'P-D04',
  lead: {
    de: 'Bei einer [[irrfahrt|Irrfahrt]] entscheidet bei jedem Schritt der Zufall: eins nach rechts oder eins nach links. Wo ein einzelner Wanderer landet, ist offen. Für viele Wanderer gilt aber: Der typische Abstand vom Start wächst wie **√n**, nicht wie n.',
    zh: '在[[irrfahrt|随机游走]]中，每一步都由偶然决定：向右一格还是向左一格。单个游走者最后到哪里无法确定。但对很多游走者来说：离起点的典型距离按 **√n** 增长，而不是按 n 增长。',
    en: 'In a [[irrfahrt|random walk]] chance decides at every step: one to the right or one to the left. Where a single walker ends up is open. But for many walkers this holds: the typical distance from the start grows like **√n**, not like n.'
  },
  seen: {
    de: `Zuerst hast du **einen** Wanderer beobachtet. Er startet auf dem Zahlenstrahl bei 0. Mit den Knöpfen **+1**, **+10** und **+100** lässt du ihn gehen, mit **Neu** beginnst du von vorn. In der 3D-Ansicht rückt eine blaue Spielfigur hin und her, und der Graph zeichnet ihren Weg: waagerecht die Schritte n, senkrecht die Position x. Es entsteht ein Zickzack ohne erkennbaren Plan. Ein zweiter Versuch sieht fast immer anders aus.

Dann waren es **200** Wanderer. Jetzt liegt für jeden ein roter Spielstein dort, wo er steht, und Steine am selben Ort stapeln sich. Unter dem Bild stehen der **Mittelwert** der Positionen und der **typische Abstand** √(Mittel von x²): Man quadriert jede Position, bildet den Mittelwert dieser Quadrate und zieht die Wurzel. Zum Vergleich wird √n angezeigt:

<table><tr><th>Schritte n</th><td>10</td><td>30</td><td>100</td><td>400</td></tr><tr><th>√n</th><td>3,2</td><td>5,5</td><td>10,0</td><td>20,0</td></tr></table>

Dein gemessener typischer Abstand schwankt, weil alles zufällig ist, liegt aber nahe an diesen Werten: nach 100 Schritten bei etwa 10, nach 400 Schritten bei etwa 20. Der Mittelwert bleibt dagegen nahe 0.

Die Stapel bilden ungefähr eine Glocke, ähnlich wie beim [[galtonbrett|Galtonbrett]]. Beim Weitergehen von 100 auf 400 Schritte wird sie breiter, und in den höchsten Stapeln liegen weniger Steine. Wer weiter als 50 Felder vom Start entfernt ist, wird im Bild am Rand gestapelt; gerechnet wird trotzdem mit seinem wirklichen Ort.`,
    zh: `你先观察了**一个**游走者。他从数轴上的 0 出发。用按钮 **+1**、**+10**、**+100** 让他走动，用**重来**从头开始。在 3D 视图中，一个蓝色棋子来回移动，图像画出它的路径：横轴是步数 n，纵轴是位置 x。结果是一条看不出规律的折线。再试一次，几乎总会不一样。

然后换成 **200** 个游走者。这时每个游走者所在的位置都放一枚红色棋子，同一位置的棋子叠起来。图下面显示位置的**平均值**和**典型距离** √(x² 的平均)：把每个位置平方，求这些平方的平均值，再开方。旁边还显示 √n 供对照：

<table><tr><th>步数 n</th><td>10</td><td>30</td><td>100</td><td>400</td></tr><tr><th>√n</th><td>3.2</td><td>5.5</td><td>10.0</td><td>20.0</td></tr></table>

因为一切都是随机的，你测得的典型距离会有起伏，但接近这些值：100 步后约为 10，400 步后约为 20。平均值则一直接近 0。

棋子堆大致呈钟形，和[[galtonbrett|高尔顿板]]上类似。从 100 步继续走到 400 步，钟形变宽，最高那几堆的棋子变少。离起点超过 50 格的游走者，在图中叠在边缘处；但计算时仍使用他的真实位置。`,
    en: `First you watched **one** walker. It starts at 0 on the number line. With the buttons **+1**, **+10** and **+100** you let it walk, with **Start again** you begin anew. In the 3D view a blue pawn moves to and fro, and the graph draws its path: the steps n horizontally, the position x vertically. The result is a zigzag without any visible plan. A second attempt almost always looks different.

Then there were **200** walkers. Now a red token lies where each of them stands, and tokens at the same place pile up. Below the picture you see the **mean** of the positions and the **typical distance** √(mean of x²): you square every position, take the mean of these squares and then the square root. For comparison √n is shown:

<table><tr><th>steps n</th><td>10</td><td>30</td><td>100</td><td>400</td></tr><tr><th>√n</th><td>3.2</td><td>5.5</td><td>10.0</td><td>20.0</td></tr></table>

Your measured typical distance varies, because everything is random, but it is close to these values: about 10 after 100 steps, about 20 after 400 steps. The mean, however, stays near 0.

The piles form roughly a bell, similar to the [[galtonbrett|Galton board]]. When you go on from 100 to 400 steps, it becomes wider, and the highest piles hold fewer tokens. A walker more than 50 squares from the start is stacked at the edge of the picture; the calculation still uses its true position.`
  },
  why: {
    de: `**Das Modell.** Jeder Schritt ist +1 oder −1, beides mit der Wahrscheinlichkeit ½, und kein Schritt hängt von den früheren ab.

**Warum bleibt der Mittelwert bei 0?** Zu jedem Weg gibt es den gespiegelten Weg, bei dem rechts und links vertauscht sind. Er ist genauso wahrscheinlich und endet bei −x statt bei x. Im Mittel heben sich beide auf. Deshalb ist der [[erwartungswert|Erwartungswert]] der Position 0.

**Warum wächst der Abstand trotzdem?** Weil beim Quadrieren kein Vorzeichen mehr übrig ist, das sich aufheben könnte. Sieh dir einen weiteren Schritt an. Ein Wanderer steht bei x und geht nach x + 1 oder x − 1. Das neue Quadrat ist x² + 2x + 1 oder x² − 2x + 1. Beides ist gleich wahrscheinlich, im Mittel also **x² + 1**: Die Anteile +2x und −2x heben sich auf. Mit jedem Schritt wächst der Mittelwert von x² also um genau 1. Am Start ist er 0, nach n Schritten ist er n. Die Wurzel daraus ist der typische Abstand √n.

**Ein Vergleich:** Ein Teil deiner Schritte macht frühere Schritte wieder rückgängig. Je länger du läufst, desto mehr Hin und Her hat sich angesammelt. Übrig bleibt nur der Überschuss der einen Richtung, und der wächst viel langsamer als die Zahl der Schritte.

**Warum eine Glocke?** Entscheidend ist nur, wie viele der n Schritte nach rechts gingen. Diese Anzahl R ist [[binomialverteilung|binomialverteilt]] mit p = ½. Zu einem Ort nahe 0 führen sehr viele verschiedene Reihenfolgen von Rechts und Links, zu einem weit entfernten Ort nur wenige. Zum Ort x = n führt nur eine einzige: immer rechts.

**Warum ist nur jeder zweite Platz besetzt?** Jeder Schritt wechselt zwischen gerade und ungerade. Nach 100 Schritten steht deshalb jeder Wanderer auf einer geraden Zahl.`,
    zh: `**模型。**每一步是 +1 或 −1，概率都是 ½，而且任何一步都不受之前各步的影响。

**为什么平均值保持在 0？**每条路径都有一条左右互换的“镜像”路径。它出现的可能性完全相同，终点是 −x 而不是 x。取平均时两者抵消。所以位置的[[erwartungswert|期望]]是 0。

**为什么距离仍然增大？**因为平方以后就没有可以互相抵消的正负号了。看看再多走一步会怎样。一个游走者站在 x，走到 x + 1 或 x − 1。新的平方是 x² + 2x + 1 或 x² − 2x + 1。两者可能性相同，所以平均是 **x² + 1**：+2x 和 −2x 这两部分抵消了。因此每走一步，x² 的平均值恰好增加 1。出发时它是 0，n 步后是 n。开方就得到典型距离 √n。

**打个比方：**你的一部分步子是在抵消先前的步子。走得越久，积累的来回越多。剩下的只是某一方向多出来的步数，它比总步数增长得慢得多。

**为什么呈钟形？**起决定作用的只是 n 步中有多少步向右。这个数 R 服从 p = ½ 的[[binomialverteilung|二项分布]]。通往 0 附近位置的左右排列顺序非常多，通往很远位置的却很少。到达 x = n 只有一种走法：一直向右。

**为什么只有一半的位置有人？**每走一步，奇偶性就改变一次。所以走了 100 步后，每个游走者都站在偶数上。`,
    en: `**The model.** Every step is +1 or −1, each with the probability ½, and no step depends on the earlier ones.

**Why does the mean stay at 0?** For every path there is a mirrored path with right and left swapped. It is just as likely and ends at −x instead of x. On average the two cancel. That is why the [[erwartungswert|expected value]] of the position is 0.

**Why does the distance grow anyway?** Because after squaring there is no sign left that could cancel. Look at one more step. A walker stands at x and goes to x + 1 or x − 1. The new square is x² + 2x + 1 or x² − 2x + 1. Both are equally likely, so on average it is **x² + 1**: the parts +2x and −2x cancel. So with every step the mean of x² grows by exactly 1. At the start it is 0, after n steps it is n. Its square root is the typical distance √n.

**A comparison:** some of your steps undo earlier steps. The longer you walk, the more to and fro has piled up. What remains is only the surplus of one direction, and that grows much more slowly than the number of steps.

**Why a bell?** All that matters is how many of the n steps went to the right. This number R is [[binomialverteilung|binomially distributed]] with p = ½. Very many different orders of right and left lead to a place near 0, only few lead to a place far away. Just one leads to x = n: always right.

**Why is only every second place occupied?** Every step switches between even and odd. So after 100 steps every walker stands on an even number.`
  },
  formula: {
    intro: {
      de: 'R ist die Anzahl der Schritte nach rechts. Damit lassen sich Position, [[standardabweichung|Standardabweichung]] und jede einzelne Wahrscheinlichkeit angeben.',
      zh: 'R 是向右走的步数。用它可以写出位置、[[standardabweichung|标准差]]和每一个概率。',
      en: 'R is the number of steps to the right. With it you can state the position, the [[standardabweichung|standard deviation]] and every single probability.'
    },
    eq: {
      de: 'x = 2R − n    σ = √n    P(x = 2k − n) = (n über k) · (1/2)ⁿ',
      zh: 'x = 2R − n    σ = √n    P(x = 2k − n) = C(n, k) · (1/2)ⁿ',
      en: 'x = 2R − n    σ = √n    P(x = 2k − n) = (n choose k) · (1/2)ⁿ'
    },
    read: {
      de: 'x ist zweimal R minus n. Sigma ist die Wurzel aus n. Die Wahrscheinlichkeit für k Rechtsschritte ist „n über k“ mal ein halb hoch n.',
      zh: 'x 等于两倍的 R 减 n。σ 等于根号 n。恰好向右走 k 步的概率是组合数 C(n, k) 乘以二分之一的 n 次方。',
      en: 'x is two R minus n. Sigma is the square root of n. The probability of k steps to the right is "n choose k" times one half to the power n.'
    },
    symbols: [
      ['n', { de: 'Anzahl der Schritte', zh: '步数', en: 'number of steps' }],
      ['R', { de: 'Anzahl der Schritte nach rechts (Zufallsgröße)', zh: '向右的步数（随机变量）', en: 'number of steps to the right (random variable)' }],
      ['k', { de: 'ein möglicher Wert von R, von 0 bis n', zh: 'R 的一个可能取值，从 0 到 n', en: 'a possible value of R, from 0 to n' }],
      ['x', { de: 'Position in Feldern', zh: '位置（格）', en: 'position in squares' }],
      ['σ', { de: 'Standardabweichung der Position, der typische Abstand', zh: '位置的标准差，即典型距离', en: 'standard deviation of the position, the typical distance' }]
    ],
    example: {
      de: `**n = 100:** σ = √100 = **10**. Für x = 0 braucht man k = 50: P(x = 0) = (100 über 50) · (1/2)¹⁰⁰ ≈ 0,080. Von 200 Wanderern stehen also im Mittel etwa 16 genau am Start.

Höchstens 10 Felder entfernt ist ein Wanderer, wenn 45 ≤ R ≤ 55 gilt. Das hat die Wahrscheinlichkeit von etwa 73 %. Rund ein Viertel der Wanderer ist also weiter weg als σ.`,
      zh: `**n = 100：**σ = √100 = **10**。x = 0 需要 k = 50：P(x = 0) = C(100, 50) · (1/2)¹⁰⁰ ≈ 0.080。所以 200 个游走者中平均约有 16 个正好在起点。

当 45 ≤ R ≤ 55 时，游走者离起点最多 10 格。这个概率约为 73 %。也就是说，大约四分之一的游走者比 σ 走得更远。`,
      en: `**n = 100:** σ = √100 = **10**. For x = 0 you need k = 50: P(x = 0) = (100 choose 50) · (1/2)¹⁰⁰ ≈ 0.080. So out of 200 walkers about 16 stand exactly at the start on average.

A walker is at most 10 squares away if 45 ≤ R ≤ 55. This has a probability of about 73 %. So roughly a quarter of the walkers are farther away than σ.`
    },
    deeper: {
      de: `**Derselbe Satz über Varianzen:** Für einen Schritt s ist der Erwartungswert 0 und s² immer 1, also Var(s) = 1. Bei unabhängigen [[zufallsgroesse|Zufallsgrößen]] addieren sich die Varianzen: Var(x) = n · 1 = n.

Zur Kontrolle über R: Var(R) = n · ½ · ½ = n/4. Wegen x = 2R − n wird die Streuung verdoppelt, die Varianz also vervierfacht: Var(x) = 4 · n/4 = n. Die Verschiebung um n ändert die Varianz nicht.`,
      zh: `**用方差再推一次：**对一步 s，期望是 0，s² 恒为 1，所以 Var(s) = 1。独立[[zufallsgroesse|随机变量]]的方差可以相加：Var(x) = n · 1 = n。

用 R 来检验：Var(R) = n · ½ · ½ = n/4。由于 x = 2R − n，离散程度变为两倍，方差就变为四倍：Var(x) = 4 · n/4 = n。平移 n 不改变方差。`,
      en: `**The same result with variances:** for one step s the expected value is 0 and s² is always 1, so Var(s) = 1. For independent [[zufallsgroesse|random variables]] the variances add up: Var(x) = n · 1 = n.

A check using R: Var(R) = n · ½ · ½ = n/4. Because x = 2R − n, the spread is doubled, so the variance is multiplied by four: Var(x) = 4 · n/4 = n. The shift by n does not change the variance.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Figur ist weit nach rechts gelaufen, jetzt kommt eher links dran.“', zh: '“棋子已经往右走了很远，接下来更可能向左。”', en: '"The pawn has gone far to the right, so left is more likely now."' },
      fix: {
        de: 'Die Münze hat kein Gedächtnis. Jeder neue Schritt geht wieder mit ½ nach rechts oder links. Ein Vorsprung wird nicht gezielt ausgeglichen: Von x = 10 aus liegt die erwartete Position auch viele Schritte später noch bei 10.',
        zh: '硬币没有记忆。每一步新的走法仍然各以 ½ 的概率向右或向左。领先的部分不会被有意“拉回来”：从 x = 10 出发，即使过了很多步，期望位置仍是 10。',
        en: 'The coin has no memory. Every new step again goes right or left with ½ each. A lead is not deliberately evened out: starting from x = 10, the expected position is still 10 many steps later.'
      }
    },
    {
      claim: { de: '„Der Mittelwert ist 0, also sind die Wanderer noch alle nahe am Start.“', zh: '“平均值是 0，所以游走者都还在起点附近。”', en: '"The mean is 0, so the walkers are all still close to the start."' },
      fix: {
        de: 'Beim Mittelwert heben sich links und rechts auf. Wie weit die Wanderer verstreut sind, zeigt erst der typische Abstand: nach 100 Schritten sind das etwa 10 Felder.',
        zh: '求平均值时左右互相抵消。游走者散开了多远，要看典型距离：100 步后大约是 10 格。',
        en: 'In the mean, left and right cancel. How far the walkers are spread is only shown by the typical distance: after 100 steps that is about 10 squares.'
      }
    },
    {
      claim: { de: '„Viermal so viele Schritte bringen mich viermal so weit.“', zh: '“步数变为四倍，走的距离也变为四倍。”', en: '"Four times as many steps take me four times as far."' },
      fix: {
        de: 'Das gilt nur, wenn alle Schritte in dieselbe Richtung gehen. Bei der Irrfahrt wächst der typische Abstand wie √n: viermal so viele Schritte, doppelt so weit.',
        zh: '只有所有步子都朝同一方向时才成立。在随机游走中，典型距离按 √n 增长：步数是四倍，距离只是两倍。',
        en: 'That only holds if all steps go the same way. In a random walk the typical distance grows like √n: four times as many steps, twice as far.'
      }
    },
    {
      claim: { de: '„√n ist der Durchschnitt der Abstände vom Start.“', zh: '“√n 就是各游走者离起点距离的平均值。”', en: '"√n is the average of the distances from the start."' },
      fix: {
        de: '√n ist die Wurzel aus dem Mittelwert der **Quadrate**. Bildet man den Mittelwert der Beträge |x|, so kommt etwas weniger heraus, bei n = 100 etwa 8 statt 10.',
        zh: '√n 是**平方**的平均值再开方。如果直接求绝对值 |x| 的平均，结果会小一些：n = 100 时约为 8，而不是 10。',
        en: '√n is the square root of the mean of the **squares**. If you average the absolute values |x|, you get somewhat less, about 8 instead of 10 for n = 100.'
      }
    }
  ],
  life: {
    de: `**[[diffusion|Diffusion]]:** Ein Teilchen in ruhender Luft oder ruhendem Wasser wird ständig gestoßen und führt eine Irrfahrt im Raum aus. Auch hier wächst der typische Abstand wie die Wurzel aus der Zeit. Für die zehnfache Strecke braucht es die hundertfache Zeit. Deshalb rührst du deinen Tee um, statt zu warten, bis sich der Zucker von selbst verteilt.

**Glücksspiel:** Setzt du bei einem fairen Münzwurf immer 1 Euro, ist dein Gewinn oder Verlust eine Irrfahrt. Er ist im Mittel 0, schwankt aber nach 400 Würfen typischerweise um etwa 20 Euro.

**Finanzmathematik:** Aktienkurse werden in einfachen Modellen als Irrfahrt beschrieben. Echte Kurse folgen diesem Modell nur näherungsweise.

In der nächsten Lektion **Der Hypothesentest** prüfst du, ob ein beobachtetes Ergebnis noch zu einer Vermutung über den Zufall passt.`,
    zh: `**[[diffusion|扩散]]：**静止空气或静止水中的微粒不断受到撞击，在空间中做随机游走。这里典型距离同样按时间的平方根增长。要走十倍远，需要一百倍的时间。所以你会搅拌茶水，而不是等糖自己扩散开。

**机会游戏：**如果在公平的抛硬币游戏中每次押 1 欧元，你的输赢就是一次随机游走。平均是 0，但抛 400 次后，典型的起伏约为 20 欧元。

**金融数学：**简单模型把股价描述为随机游走。真实股价只是近似地符合这个模型。

下一课**假设检验**中，你将检验：一个观察到的结果是否还与某个关于偶然现象的猜想相符。`,
    en: `**[[diffusion|Diffusion]]:** a particle in still air or still water is pushed all the time and performs a random walk in space. Here, too, the typical distance grows like the square root of time. Ten times the distance takes a hundred times as long. That is why you stir your tea instead of waiting for the sugar to spread by itself.

**Games of chance:** if you always bet 1 euro on a fair coin toss, your gain or loss is a random walk. On average it is 0, but after 400 tosses it typically varies by about 20 euros.

**Financial mathematics:** simple models describe share prices as a random walk. Real prices follow this model only approximately.

In the next lesson, **The hypothesis test**, you check whether an observed result still fits an assumption about chance.`
  },
  quiz: [
    {
      q: { de: 'Ein Wanderer macht n Schritte. Wie viele Schritte sind nötig, damit der typische Abstand dreimal so groß wird?', zh: '游走者原定走 n 步。要使典型距离变为三倍，需要走多少步？', en: 'A walker takes n steps. How many steps are needed for the typical distance to become three times as large?' },
      options: [{ de: '9n', zh: '9n', en: '9n' }, { de: '3n', zh: '3n', en: '3n' }, { de: '6n', zh: '6n', en: '6n' }],
      answer: 0,
      explain: { de: '√(9n) = 3 · √n.', zh: '√(9n) = 3 · √n。', en: '√(9n) = 3 · √n.' }
    },
    {
      q: { de: 'Faire Münze: Mit welcher Wahrscheinlichkeit steht der Wanderer nach genau 4 Schritten wieder bei 0?', zh: '公平硬币：游走者恰好走 4 步后回到 0 的概率是多少？', en: 'Fair coin: how likely is the walker to be at 0 again after exactly 4 steps?' },
      options: [{ de: '3/8', zh: '3/8', en: '3/8' }, { de: '1/2', zh: '1/2', en: '1/2' }, { de: '1/4', zh: '1/4', en: '1/4' }, { de: '1/5', zh: '1/5', en: '1/5' }],
      answer: 0,
      explain: { de: 'Nötig sind genau 2 Schritte nach rechts: (4 über 2) = 6 von 16 Wegen, also 3/8. Die fünf möglichen Orte sind nicht gleich wahrscheinlich.', zh: '需要恰好 2 步向右：C(4, 2) = 6，即 16 条路径中的 6 条，也就是 3/8。五个可能的位置并非等可能。', en: 'Exactly 2 steps to the right are needed: (4 choose 2) = 6 out of 16 paths, so 3/8. The five possible places are not equally likely.' }
    },
    {
      q: { de: 'Jetzt ist jeder Schritt 2 Felder lang (+2 oder −2, je mit ½, unabhängig). Wie groß ist σ nach 100 Schritten?', zh: '现在每一步长 2 格（+2 或 −2，概率各 ½，相互独立）。100 步后 σ 是多少？', en: 'Now every step is 2 squares long (+2 or −2, each with ½, independent). How large is σ after 100 steps?' },
      options: [{ de: '20 Felder', zh: '20 格', en: '20 squares' }, { de: '10 Felder', zh: '10 格', en: '10 squares' }, { de: '40 Felder', zh: '40 格', en: '40 squares' }, { de: '200 Felder', zh: '200 格', en: '200 squares' }],
      answer: 0,
      explain: { de: 'Jede Position ist doppelt so groß wie bei Schritten der Länge 1, also auch σ: 2 · √100 = 20.', zh: '每个位置都是步长为 1 时的两倍，σ 也一样：2 · √100 = 20。', en: 'Every position is twice as large as with steps of length 1, so σ is too: 2 · √100 = 20.' }
    }
  ],
  ledger: (() => {
    const C = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
    const P = (n, k) => C(n, k) / Math.pow(2, n);
    const r1 = x => Math.round(x * 10) / 10;
    return [
      { v: 3.2, calc: () => r1(Math.sqrt(10)), note: '√10 as shown by the sim' },
      { v: 5.5, calc: () => r1(Math.sqrt(30)), note: '√30 as shown' },
      { v: 10, calc: () => Math.sqrt(100), note: '√100' },
      { v: 20, calc: () => Math.sqrt(400), note: '√400; also 2·√100 and euros after 400 tosses' },
      { v: 0.08, calc: () => P(100, 50), note: 'P(x = 0), n = 100' },
      { v: 16, calc: () => Math.round(200 * P(100, 50)), note: 'expected walkers at 0 of 200' },
      { v: 73, calc: () => { let s = 0; for (let k = 45; k <= 55; k++) s += P(100, k); return Math.round(s * 100); }, note: 'P(|x| ≤ 10), n = 100, in %' },
      { v: 45, calc: () => (100 - 10) / 2, note: 'lowest R for |x| ≤ 10' },
      { v: 55, calc: () => (100 + 10) / 2, note: 'highest R for |x| ≤ 10' },
      { v: 8, calc: () => { let s = 0; for (let k = 0; k <= 100; k++) s += Math.abs(2 * k - 100) * P(100, k); return Math.round(s); }, note: 'mean |x|, n = 100' },
      { v: 6, calc: () => C(4, 2), note: 'quiz 2: paths' },
      { v: 16, calc: () => 2 ** 4, note: 'quiz 2: all paths' }
    ];
  })()
});
