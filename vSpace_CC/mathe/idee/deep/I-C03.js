/* I-C03 · Wissen: Unendlich viele Teile, endliche Summe / 无穷多块，有限的和 / Infinitely many pieces, a finite sum */
Lab.deep({
  id: 'I-C03',
  lead: {
    de: 'Man kann **unendlich viele** positive Zahlen addieren und trotzdem etwas **Endliches** erhalten. Dafür müssen die Summanden schnell genug kleiner werden. Was eine solche [[unendliche_summe]] bedeutet, erklärt der Begriff [[grenzwert]].',
    zh: '**无穷多个**正数相加，结果仍然可以是**有限的**。前提是加数变小得足够快。这样的[[unendliche_summe]]究竟是什么意思，要靠[[grenzwert]]这个概念来说明。',
    en: 'You can add **infinitely many** positive numbers and still get something **finite**. For that the terms have to shrink fast enough. What such an [[unendliche_summe]] means is explained by the idea of the [[grenzwert]].'
  },
  seen: {
    de: `Auf dem Tisch stand ein leerer Glaswürfel mit dem Volumen 1. Die Regel: Jedes neue Stück füllt die Hälfte von dem, was noch leer ist. Du hast vermutet, was bei unendlich vielen Stücken herauskommt, und dann mit den Knöpfen bei **Teile k** Stück für Stück hineingelegt, mindestens 8. Die Anzeige nannte die Summe und das, was noch fehlt (die letzte Zeile erscheint, wenn du bis 10 weitergehst).

<table><tr><th>Teile k</th><th>Summe als Bruch</th><th>Anzeige</th><th>es fehlt</th></tr><tr><td>1</td><td>1/2</td><td>0,500000</td><td>1/2</td></tr><tr><td>2</td><td>3/4</td><td>0,750000</td><td>1/4</td></tr><tr><td>3</td><td>7/8</td><td>0,875000</td><td>1/8</td></tr><tr><td>8</td><td>255/256</td><td>0,996094</td><td>1/256</td></tr><tr><td>10</td><td>1023/1024</td><td>0,999023</td><td>1/1024</td></tr></table>

Unter dem Würfel zeigte ein Balken von 0 bis 1 dieselben Stücke. Jedes war halb so lang wie das vorige, und ab 8 Teilen stand dort „S → 1“.

Im zweiten Versuch **sieben Farben** wurde der Würfel in 8 kleine Würfel geteilt. Sieben bekamen je eine Farbe, der achte (vorne oben rechts) wurde wieder in 8 geteilt. Die **Stufen** hast du auf mindestens 3 erhöht. Dann hatte jede Farbe 1/8 + 1/64 + 1/512, angezeigt als 0,142578, und noch offen war 1/512. Der Balken zeigte jetzt den Anteil einer einzigen Farbe, und sein Ende lag schon ganz dicht an der Marke 1/7 ≈ 0,142857.

Danach ging es in Gedanken in die Ebene: ein Quadrat, immer wieder geviertelt. Zum Schluss hast du erfahren, dass 1 + ½ + ⅓ + ¼ + … keine endliche Summe hat.`,
    zh: `桌上放着一个体积为 1 的空玻璃正方体。规则是：每一块新的都填满还空着的部分的一半。你先猜了无穷多块加起来是多少，然后用**块数 k** 的按钮一块一块地放进去，至少放到 8 块。读数给出了当前的和，以及还差多少（继续放到 10 块，就能看到最后一行）。

<table><tr><th>块数 k</th><th>和（分数）</th><th>读数</th><th>还差</th></tr><tr><td>1</td><td>1/2</td><td>0.500000</td><td>1/2</td></tr><tr><td>2</td><td>3/4</td><td>0.750000</td><td>1/4</td></tr><tr><td>3</td><td>7/8</td><td>0.875000</td><td>1/8</td></tr><tr><td>8</td><td>255/256</td><td>0.996094</td><td>1/256</td></tr><tr><td>10</td><td>1023/1024</td><td>0.999023</td><td>1/1024</td></tr></table>

正方体下面有一根从 0 到 1 的长条，显示同样的这些块。每一块的长度都是前一块的一半，放到 8 块以后，那里出现了“S → 1”。

在第二个实验**七种颜色**中，正方体被分成 8 个小正方体。其中七个各涂一种颜色，第八个（右上前方那个）再分成 8 个。你用**层数**加到了至少 3 层。这时每种颜色有 1/8 + 1/64 + 1/512，读数是 0.142578，还剩 1/512 没有分掉。这时长条只显示一种颜色所占的份额，它的末端已经紧挨着标记 1/7 ≈ 0.142857。

接着你在头脑中转到平面上：一个正方形，一次又一次地四等分。最后你了解到，1 + ½ + ⅓ + ¼ + … 没有有限的和。`,
    en: `On the table stood an empty glass cube with volume 1. The rule: each new piece fills half of what is still empty. You guessed what infinitely many pieces would give, and then put them in one by one with the **Pieces k** buttons, at least up to 8. The readout showed the sum and what was still missing (you see the last row if you go on to 10).

<table><tr><th>Pieces k</th><th>sum as a fraction</th><th>readout</th><th>missing</th></tr><tr><td>1</td><td>1/2</td><td>0.500000</td><td>1/2</td></tr><tr><td>2</td><td>3/4</td><td>0.750000</td><td>1/4</td></tr><tr><td>3</td><td>7/8</td><td>0.875000</td><td>1/8</td></tr><tr><td>8</td><td>255/256</td><td>0.996094</td><td>1/256</td></tr><tr><td>10</td><td>1023/1024</td><td>0.999023</td><td>1/1024</td></tr></table>

Below the cube a bar from 0 to 1 showed the same pieces. Each was half as long as the one before, and from 8 pieces on it said "S → 1".

In the second experiment, **seven colours**, the cube was split into 8 small cubes. Seven got one colour each, the eighth (top right at the front) was split into 8 again. With **Levels** you went up to at least 3. Each colour then had 1/8 + 1/64 + 1/512, shown as 0.142578, and 1/512 was still open. The bar now showed the share of a single colour, and its end was already very close to the mark 1/7 ≈ 0.142857.

After that you moved to the plane in your head: a square, quartered again and again. Finally you learned that 1 + ½ + ⅓ + ¼ + … has no finite sum.`
  },
  why: {
    de: `**Warum fehlt nach k Stücken genau 1/2^k?** Am Anfang ist der ganze Würfel leer, es fehlt 1. Jedes Stück füllt die Hälfte der Lücke, also bleibt die andere Hälfte. Die Lücke wird bei jedem Schritt mit ½ multipliziert: ½, ¼, ⅛ und so weiter. Nach k Schritten ist sie 1/2^k. Gefüllt ist der Rest: **1 − 1/2^k**. Im Würfel kannst du das sehen: Geschnitten wird reihum in drei Richtungen, deshalb ist die Lücke nach je 3 Stücken wieder ein Würfel, jedes Mal mit halb so langer Kante.

**Was bedeutet „unendlich viele addieren“?** Fertig wird man damit nie. Deshalb legt man fest, was gemeint ist: Man betrachtet die **Teilsummen**, also die Summen der ersten k Summanden. Nähern sie sich einer Zahl so, dass jeder noch so kleine Abstand irgendwann dauerhaft unterschritten wird, dann heißt diese Zahl der Grenzwert und ist der Wert der Summe.

Für unseren Würfel ist das leicht zu prüfen. Nenne eine Lücke, etwa 1/1000. Weil sich 2^k immer wieder verdoppelt, wird es größer als jede Zahl, und 1/2^k wird kleiner als jede Lücke. Schon 2^10 = 1024 ist größer als 1000. Jede Zahl unter 1 wird also irgendwann überholt, und über 1 kommt keine Teilsumme. Es bleibt nur **1**.

Genauso ist es bei 0,999…: Nach k Neunen fehlt 1/10^k zur 1. Auch diese Lücke wird kleiner als jeder Abstand, den du nennst. Deshalb sind 0,999… und 1 zwei Schreibweisen für dieselbe Zahl, so wie ½ und 0,5.

**Warum hat jede Farbe ein Siebtel?** Auf jeder Stufe bekommen alle sieben Farben gleich große Würfel. Die sieben Anteile sind also immer gleich. Zusammen füllen sie 1 − 1/8^L, und dieser Wert geht gegen 1. Wenn sieben gleiche Anteile zusammen 1 ergeben, ist jeder **1/7**. Beim Quadrat mit drei Farben folgt ebenso ⅓.

**Warum wächst 1 + ½ + ⅓ + … über jede Grenze?** Fasse Summanden zu Gruppen zusammen: ⅓ + ¼ ist größer als ¼ + ¼ = ½. Die nächsten vier, ⅕ bis ⅛, sind zusammen größer als 4 · ⅛ = ½. Dann folgen 8 Summanden, dann 16, und jede Gruppe liefert mehr als ½. Es gibt unendlich viele Gruppen, also wird die Summe beliebig groß, wenn auch sehr langsam.

Ein Vergleich: Wer von einem Kuchen immer die Hälfte des Rests isst, isst nie mehr als den einen Kuchen.`,
    zh: `**为什么放了 k 块后正好差 1/2^k？** 开始时整个正方体是空的，差 1。每一块填掉缺口的一半，剩下另一半。所以缺口每一步都乘以 ½：½、¼、⅛，依此类推。k 步以后它是 1/2^k。填好的部分就是其余的：**1 − 1/2^k**。在正方体里能看出来：切割轮流沿三个方向进行，所以每放 3 块，缺口又成为一个正方体，而且棱长每次减半。

**“无穷多个数相加”是什么意思？** 这件事永远做不完。所以要规定它指什么：考察**部分和**，也就是前 k 个加数的和。如果部分和接近某个数，而且无论指定多小的距离，从某一步起都一直比它更近，这个数就叫极限，也就是这个无穷级数的值。

对我们的正方体很容易检验。说一个缺口，比如 1/1000。因为 2^k 不断翻倍，它会超过任何数，于是 1/2^k 会小于任何缺口。2^10 = 1024 就已经大于 1000。所以任何小于 1 的数迟早都会被超过，而部分和又从不超过 1。只能是 **1**。

0.999… 也是一样：写到 k 个九时，离 1 还差 1/10^k。这个缺口同样会小于你说出的任何距离。所以 0.999… 和 1 是同一个数的两种写法，就像 ½ 和 0.5。

**为什么每种颜色占七分之一？** 每一层里，七种颜色得到的小正方体一样大，所以七份永远相等。它们合起来填了 1 − 1/8^L，这个值趋近于 1。七个相等的份合起来是 1，每份就是 **1/7**。正方形上的三种颜色同样得出 ⅓。

**为什么 1 + ½ + ⅓ + … 超过任何界限？** 把加数分组：⅓ + ¼ 大于 ¼ + ¼ = ½。接下来的四项，从 ⅕ 到 ⅛，合起来大于 4 · ⅛ = ½。然后是 8 项，再是 16 项，每一组都超过 ½。这样的组有无穷多个，所以和可以任意大，尽管增长得很慢。

打个比方：每次只吃掉剩下蛋糕的一半，吃的总量永远不会超过那一个蛋糕。`,
    en: `**Why is exactly 1/2^k missing after k pieces?** At the start the whole cube is empty, so 1 is missing. Each piece fills half of the gap, so the other half remains. The gap is multiplied by ½ at every step: ½, ¼, ⅛ and so on. After k steps it is 1/2^k. The rest is filled: **1 − 1/2^k**. You can see this in the cube: the cuts take turns in three directions, so after every 3 pieces the gap is a cube again, each time with half the edge length.

**What does "adding infinitely many" mean?** You never finish doing it. So we define what is meant: we look at the **partial sums**, the sums of the first k terms. If they approach a number so that, for any distance however small, they eventually stay closer than that, then this number is called the limit and is the value of the sum.

For our cube this is easy to check. Name a gap, say 1/1000. Since 2^k keeps doubling, it becomes larger than any number, so 1/2^k becomes smaller than any gap. Already 2^10 = 1024 is larger than 1000. So every number below 1 is overtaken sooner or later, and no partial sum goes above 1. Only **1** remains.

It is the same with 0.999…: after k nines, 1/10^k is missing from 1. This gap, too, becomes smaller than any distance you name. So 0.999… and 1 are two ways of writing the same number, just like ½ and 0.5.

**Why does each colour get one seventh?** On every level all seven colours get cubes of the same size. So the seven shares are always equal. Together they fill 1 − 1/8^L, and this value tends to 1. If seven equal shares make 1 together, each is **1/7**. For the square with three colours ⅓ follows in the same way.

**Why does 1 + ½ + ⅓ + … grow beyond every bound?** Put terms into groups: ⅓ + ¼ is larger than ¼ + ¼ = ½. The next four, ⅕ to ⅛, are together larger than 4 · ⅛ = ½. Then come 8 terms, then 16, and each group gives more than ½. There are infinitely many groups, so the sum gets as large as you like, though very slowly.

A comparison: if you always eat half of what is left of a cake, you never eat more than that one cake.`
  },
  formula: {
    intro: {
      de: 'Die Beispiele aus dem Versuch folgen alle demselben Muster: Jeder Summand entsteht aus dem vorigen durch Malnehmen mit derselben Zahl q.',
      zh: '实验中的例子都是同一个模式：每个加数都是前一个乘以同一个数 q。',
      en: 'The examples from the experiment all follow one pattern: each term comes from the one before by multiplying by the same number q.'
    },
    eq: 'q + q² + q³ + … = q / (1 − q)    (0 < q < 1)',
    read: {
      de: '„q plus q Quadrat plus q hoch drei und so weiter ist gleich q durch eins minus q, für q zwischen null und eins.“',
      zh: '“q 加 q 的平方加 q 的三次方，一直加下去，等于一减 q 分之 q，其中 q 在零和一之间。”',
      en: '"q plus q squared plus q cubed and so on equals q over one minus q, for q between zero and one."'
    },
    symbols: [
      ['q', { de: 'Faktor von einem Summanden zum nächsten, und zugleich der erste Summand (ohne Einheit)', zh: '从一个加数到下一个的倍数，同时也是第一个加数（无单位）', en: 'factor from one term to the next, and also the first term (no unit)' }],
      ['S', { de: 'Wert der unendlichen Summe (ohne Einheit)', zh: '无穷级数的和（无单位）', en: 'value of the infinite sum (no unit)' }]
    ],
    example: {
      de: 'Würfel mit den Hälften: q = ½, also S = ½ / ½ = **1**. Sieben Farben: q = 1/8, also S = (1/8) / (7/8) = **1/7**. Quadrat: q = ¼, also S = (1/4) / (3/4) = **⅓**.',
      zh: '每次填一半的正方体：q = ½，所以 S = ½ / ½ = **1**。七种颜色：q = 1/8，所以 S = (1/8) / (7/8) = **1/7**。正方形：q = ¼，所以 S = (1/4) / (3/4) = **⅓**。',
      en: 'The cube with halves: q = ½, so S = ½ / ½ = **1**. Seven colours: q = 1/8, so S = (1/8) / (7/8) = **1/7**. The square: q = ¼, so S = (1/4) / (3/4) = **⅓**.'
    },
    deeper: {
      de: 'Beweis: Sei S_k = q + q² + … + q^k. Dann ist q · S_k = q² + q³ + … + q^(k+1). Beim Abziehen heben sich fast alle Summanden weg: S_k − q · S_k = q − q^(k+1). Also ist S_k = (q − q^(k+1)) / (1 − q). Für 0 < q < 1 wird q^(k+1) kleiner als jede positive Zahl, und es bleibt q / (1 − q). Für q ≥ 1 werden die Summanden nicht kleiner, die Summe wächst über jede Grenze.',
      zh: '证明：设 S_k = q + q² + … + q^k。那么 q · S_k = q² + q³ + … + q^(k+1)。两式相减，几乎所有项都抵消了：S_k − q · S_k = q − q^(k+1)。所以 S_k = (q − q^(k+1)) / (1 − q)。当 0 < q < 1 时，q^(k+1) 会小于任何正数，剩下的就是 q / (1 − q)。当 q ≥ 1 时，加数不会变小，和超过任何界限。',
      en: 'Proof: let S_k = q + q² + … + q^k. Then q · S_k = q² + q³ + … + q^(k+1). On subtracting, almost all terms cancel: S_k − q · S_k = q − q^(k+1). So S_k = (q − q^(k+1)) / (1 − q). For 0 < q < 1, q^(k+1) becomes smaller than any positive number, and q / (1 − q) remains. For q ≥ 1 the terms do not get smaller, and the sum grows beyond every bound.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Unendlich viele positive Summanden ergeben immer unendlich viel.“', zh: '“无穷多个正数相加，结果一定是无穷大。”', en: '"Infinitely many positive terms always give infinitely much."' },
      fix: {
        de: 'Alle Stücke aus der Halbierungsregel passen in den einen Würfel. Keine Teilsumme ist größer als 1. Entscheidend ist, wie schnell die Summanden kleiner werden.',
        zh: '按减半规则切出的所有块都装得进那一个正方体。任何部分和都不超过 1。关键在于加数变小得有多快。',
        en: 'All the pieces made by the halving rule fit into the one cube. No partial sum is larger than 1. What matters is how fast the terms shrink.'
      }
    },
    {
      claim: { de: '„Wenn die Summanden gegen 0 gehen, ist die Summe sicher endlich.“', zh: '“只要加数趋于 0，和就一定是有限的。”', en: '"If the terms tend to 0, the sum is surely finite."' },
      fix: {
        de: 'Das reicht nicht. Bei 1 + ½ + ⅓ + ¼ + … werden die Summanden beliebig klein, die Summe wächst trotzdem über jede Grenze. Kleiner werden ist nötig, aber nicht genug.',
        zh: '这还不够。在 1 + ½ + ⅓ + ¼ + … 中，加数可以任意小，和却仍然超过任何界限。加数变小是必要的，但不充分。',
        en: 'That is not enough. In 1 + ½ + ⅓ + ¼ + … the terms get as small as you like, yet the sum grows beyond every bound. Shrinking is necessary but not sufficient.'
      }
    },
    {
      claim: { de: '„0,999… ist ein winziges bisschen kleiner als 1.“', zh: '“0.999… 比 1 小那么一点点。”', en: '"0.999… is a tiny bit smaller than 1."' },
      fix: {
        de: '0,999… bezeichnet den Grenzwert, nicht eine Zahl mit sehr vielen, aber endlich vielen Neunen. Jeder feste Abstand zu 1 wird irgendwann unterschritten. Darum ist 0,999… = 1.',
        zh: '0.999… 指的是极限，而不是某个有很多但有限个九的数。任何固定的差距迟早都会被突破。所以 0.999… = 1。',
        en: '0.999… stands for the limit, not for a number with very many but finitely many nines. Every fixed distance from 1 is eventually undercut. That is why 0.999… = 1.'
      }
    },
    {
      claim: { de: '„Mit 14 Stücken ist der Würfel voll.“', zh: '“放 14 块，正方体就满了。”', en: '"With 14 pieces the cube is full."' },
      fix: {
        de: 'Er sieht fast voll aus, weil die Lücke winzig ist. Es fehlt noch 1/16 384. Bei keiner endlichen Zahl von Stücken ist er ganz voll.',
        zh: '缺口非常小，所以看起来几乎是满的。实际上还差 1/16 384。无论放有限多少块，它都不会完全装满。',
        en: 'It looks almost full because the gap is tiny. 1/16,384 is still missing. With no finite number of pieces is it completely full.'
      }
    }
  ],
  life: {
    de: `**Periodische Dezimalzahlen:** 0,333… ist die unendliche Summe 3/10 + 3/100 + 3/1000 + … Hier ist der Faktor 1/10, und der Wert ist genau ⅓.

**Zenons Läufer:** Ein alter Gedankengang sagt: Bevor du ans Ziel kommst, musst du die Hälfte des Weges laufen, dann die Hälfte vom Rest, und so weiter ohne Ende. Kommt man also nie an? Doch. Läuft jemand 100 m mit gleichbleibendem Tempo in 10 s, dann dauern die Abschnitte 5 s, 2,5 s, 1,25 s und so weiter. Auch diese unendlich vielen Zeiten ergeben zusammen nur 10 s.

**Weiter geht es** mit Flächen und Formen: In der nächsten Lektion „Möbiusband und Torus“ untersuchst du ein Band, das nur eine Seite hat, und eine Fläche in der Form eines Rings.`,
    zh: `**循环小数：** 0.333… 就是无穷级数 3/10 + 3/100 + 3/1000 + …。这里的倍数是 1/10，它的值正好是 ⅓。

**芝诺的赛跑者：** 有一个古老的推理：到达终点之前，你必须先跑完路程的一半，再跑剩下的一半，如此没完没了。那是不是永远到不了？当然能到。如果有人以不变的速度用 10 s 跑完 100 m，那么各段用时是 5 s、2.5 s、1.25 s，依此类推。这无穷多段时间加起来也只有 10 s。

**接下来**研究曲面和形状：在下一课“莫比乌斯带与环面”中，你会研究一条只有一个面的带子，以及一个圆环形状的曲面。`,
    en: `**Recurring decimals:** 0.333… is the infinite sum 3/10 + 3/100 + 3/1000 + … Here the factor is 1/10, and the value is exactly ⅓.

**Zeno's runner:** an old line of thought says: before you reach the finish you must run half the way, then half of the rest, and so on without end. So do you never arrive? You do. If someone runs 100 m at constant speed in 10 s, the sections take 5 s, 2.5 s, 1.25 s and so on. These infinitely many times also add up to only 10 s.

**Next** come surfaces and shapes: in the next lesson, "Möbius strip and torus", you examine a strip that has only one side, and a surface shaped like a ring.`
  },
  quiz: [
    {
      q: { de: 'Beim Halbierungs-Würfel: Nach wie vielen Stücken ist die Lücke zum ersten Mal kleiner als 1/1000?', zh: '在每次填一半的正方体里：放到第几块时，缺口第一次小于 1/1000？', en: 'In the halving cube: after how many pieces is the gap smaller than 1/1000 for the first time?' },
      options: [{ de: 'nach 10 Stücken', zh: '10 块', en: 'after 10 pieces' }, { de: 'nach 9 Stücken', zh: '9 块', en: 'after 9 pieces' }, { de: 'nach 500 Stücken', zh: '500 块', en: 'after 500 pieces' }],
      answer: 0,
      explain: { de: 'Nach 9 Stücken fehlt 1/512, das ist noch größer als 1/1000. Nach 10 Stücken fehlt 1/1024.', zh: '放 9 块后差 1/512，还大于 1/1000。放 10 块后差 1/1024。', en: 'After 9 pieces 1/512 is missing, still more than 1/1000. After 10 pieces 1/1024 is missing.' }
    },
    {
      q: { de: 'Wie viel ergibt 1/5 + 1/25 + 1/125 + …?', zh: '1/5 + 1/25 + 1/125 + … 等于多少？', en: 'What is 1/5 + 1/25 + 1/125 + …?' },
      options: [{ de: '1/4', zh: '1/4', en: '1/4' }, { de: '1/5', zh: '1/5', en: '1/5' }, { de: '1/3', zh: '1/3', en: '1/3' }],
      answer: 0,
      explain: { de: 'Mit q = 1/5 ist q / (1 − q) = (1/5) / (4/5) = 1/4. Anschaulich: In 5 Teile teilen, 4 Farben verteilen, den fünften wieder teilen.', zh: '取 q = 1/5，q / (1 − q) = (1/5) / (4/5) = 1/4。直观地说：分成 5 份，4 种颜色各拿一份，第五份再分。', en: 'With q = 1/5, q / (1 − q) = (1/5) / (4/5) = 1/4. Picture it: cut into 5 parts, give 4 colours one each, cut the fifth again.' }
    },
    {
      q: { de: 'Welche Summe wächst über jede Grenze, wenn man unendlich weitermacht?', zh: '一直无限加下去，下面哪个级数的和会超过任何界限？', en: 'Which sum grows beyond every bound if you go on forever?' },
      options: [{ de: '1 + ½ + ⅓ + ¼ + ⅕ + …', zh: '1 + ½ + ⅓ + ¼ + ⅕ + …', en: '1 + ½ + ⅓ + ¼ + ⅕ + …' }, { de: '½ + ¼ + ⅛ + 1/16 + …', zh: '½ + ¼ + ⅛ + 1/16 + …', en: '½ + ¼ + ⅛ + 1/16 + …' }, { de: '9/10 + 9/100 + 9/1000 + …', zh: '9/10 + 9/100 + 9/1000 + …', en: '9/10 + 9/100 + 9/1000 + …' }],
      answer: 0,
      explain: { de: 'Ihre Summanden lassen sich zu unendlich vielen Gruppen bündeln, die jede mindestens ½ liefern. Die beiden anderen Summen haben den Wert 1.', zh: '它的加数可以分成无穷多组，每组至少是 ½。另外两个级数的和都是 1。', en: 'Its terms can be bundled into infinitely many groups, each giving at least ½. The other two sums have the value 1.' }
    }
  ],
  ledger: [
    { v: 0.5, calc: () => 1 - 2 ** -1, note: 'S after 1 piece' },
    { v: 0.75, calc: () => 1 - 2 ** -2, note: 'S after 2 pieces' },
    { v: 0.875, calc: () => 1 - 2 ** -3, note: 'S after 3 pieces' },
    { v: 255, calc: () => 2 ** 8 - 1, note: 'numerator k = 8' },
    { v: 256, calc: () => 2 ** 8, note: '2^8' },
    { v: 0.996094, calc: () => +(1 - 2 ** -8).toFixed(6), note: 'display k = 8' },
    { v: 1023, calc: () => 2 ** 10 - 1, note: 'numerator k = 10' },
    { v: 1024, calc: () => 2 ** 10, note: '2^10' },
    { v: 0.999023, calc: () => +(1 - 2 ** -10).toFixed(6), note: 'display k = 10' },
    { v: 0.142578, calc: () => +((1 - 8 ** -3) / 7).toFixed(6), note: 'colour share, 3 levels' },
    { v: 512, calc: () => 8 ** 3, note: 'open rest, 3 levels' },
    { v: 0.142857, calc: () => +(1 / 7).toFixed(6), note: '1/7' },
    { v: 16384, calc: () => 2 ** 14, note: 'gap at k = 14' },
    { v: 5, calc: () => 10 / 2, note: 'first half of the run' },
    { v: 2.5, calc: () => 10 / 4, note: 'next section' },
    { v: 1.25, calc: () => 10 / 8, note: 'next section' }
  ]
});
