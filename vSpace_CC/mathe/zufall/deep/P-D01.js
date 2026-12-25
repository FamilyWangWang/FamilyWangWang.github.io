/* P-D01 · Wissen: Das Galtonbrett: Binomialverteilung / 高尔顿板：二项分布 / The Galton board: binomial distribution */
Lab.deep({
  id: 'P-D01',
  lead: {
    de: 'Ein [[galtonbrett]] macht aus lauter Zufall eine feste Form: Jede Kugel entscheidet an jedem Nagel zufällig zwischen rechts und links, doch viele Kugeln zusammen bilden immer wieder fast denselben „Berg“. Er wird durch die [[binomialverteilung]] beschrieben, denn beim geraden Brett führen zu den mittleren Fächern viel mehr Wege als zu den äußeren.',
    zh: '[[galtonbrett]]把纯粹的偶然变成固定的形状：每个球在每个钉子上随机决定向右还是向左，但许多球合在一起，总是堆出几乎同样的“小山”。描述它的是[[binomialverteilung]]，在竖直的板子上，通向中间格子的路线比通向两边的多得多。',
    en: 'A [[galtonbrett]] turns pure chance into a fixed shape: at every peg each ball decides at random between right and left, yet many balls together build nearly the same "hill" again and again. It is described by the [[binomialverteilung]], and on the upright board far more paths lead to the middle bins than to the outer ones.'
  },
  seen: {
    de: `Das Brett hatte **6 Reihen** Nägel und darunter 7 Fächer, nummeriert von 0 bis 6. Die Fachnummer ist die Zahl der Sprünge nach rechts.

Zuerst hast du Kugeln einzeln oder zu zehnt fallen lassen („● 1 Kugel“, „× 10“) und ihre Wege verfolgt. Jeder Weg sah anders aus, und bei so wenigen Kugeln war das Bild in den Fächern noch unregelmäßig.

Dann folgten mindestens 2000 Kugeln mit „× 100“ und „× 1000“. Im Diagramm zeigen die blauen Balken die **relative Häufigkeit** jedes Fachs, also den Anteil der Kugeln darin. Jetzt stand ein nahezu symmetrischer Berg mit dem Gipfel in Fach 3 da.

Mit „Wahrscheinlichkeiten zeigen“ kamen goldene Striche dazu: die berechneten Werte. Die Balken lagen nahe daran, aber nicht genau darauf.

Danach hast du das Brett auf „geneigt (p = 0,7)“ gestellt. Der Berg rutschte nach rechts und wurde schief. Unter dem Diagramm lag der „Mittelwert der Fächer“ nahe beim Erwartungswert n · p = 4,2.

Die berechneten Werte für beide Bretter:

<table><tr><th>Fach k</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th>Zahl der Wege</th><td>1</td><td>6</td><td>15</td><td>20</td><td>15</td><td>6</td><td>1</td></tr><tr><th>p = 0,5</th><td>1,6 %</td><td>9,4 %</td><td>23,4 %</td><td>31,3 %</td><td>23,4 %</td><td>9,4 %</td><td>1,6 %</td></tr><tr><th>p = 0,7</th><td>0,1 %</td><td>1,0 %</td><td>6,0 %</td><td>18,5 %</td><td>32,4 %</td><td>30,3 %</td><td>11,8 %</td></tr></table>

Beim geneigten Brett hat Fach 4 die größte Wahrscheinlichkeit, Fach 5 folgt aber dicht dahinter. In einem einzelnen Lauf kann deshalb auch einmal Fach 5 vorne liegen.`,
    zh: `板子上有 **6 行**钉子，下面有 7 个格子，编号 0 到 6。格子的编号就是向右弹的次数。

起初你让球一个一个或十个十个地落下（“● 1 个球”“× 10”），观察它们的路线。每条路线都不一样，球这么少时，格子里的图形还很不规则。

接着你用“× 100”和“× 1000”放下了至少 2000 个球。图表中的蓝色柱子表示每一格的**频率**，也就是落在该格的球所占的比例。这时出现了一座几乎对称的小山，山顶在第 3 格。

打开“显示概率”后，多了一些金色短线：计算出的数值。蓝柱离它们很近，但并不完全重合。

然后你把板子调到“倾斜（p = 0.7）”。小山向右移动，并且变歪了。图表下方的“所落格子的平均值”接近期望 n · p = 4.2。

两种板子的计算值：

<table><tr><th>第 k 格</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th>路线数</th><td>1</td><td>6</td><td>15</td><td>20</td><td>15</td><td>6</td><td>1</td></tr><tr><th>p = 0.5</th><td>1.6 %</td><td>9.4 %</td><td>23.4 %</td><td>31.3 %</td><td>23.4 %</td><td>9.4 %</td><td>1.6 %</td></tr><tr><th>p = 0.7</th><td>0.1 %</td><td>1.0 %</td><td>6.0 %</td><td>18.5 %</td><td>32.4 %</td><td>30.3 %</td><td>11.8 %</td></tr></table>

在倾斜的板子上，第 4 格的概率最大，但第 5 格紧随其后。所以在某一次实验中，也可能是第 5 格的球最多。`,
    en: `The board had **6 rows** of pegs and 7 bins below, numbered 0 to 6. The bin number is the number of bounces to the right.

First you dropped balls one at a time or ten at once ("● 1 ball", "× 10") and followed their paths. Every path looked different, and with so few balls the picture in the bins was still irregular.

Then came at least 2000 balls with "× 100" and "× 1000". In the diagram the blue bars show the **relative frequency** of each bin, that is, the share of balls in it. Now there was an almost symmetric hill with its peak in bin 3.

With "Show probabilities" golden marks appeared: the calculated values. The bars were close to them, but not exactly on them.

After that you set the board to "tilted (p = 0.7)". The hill slid to the right and became lopsided. Below the diagram the "mean bin" was close to the expected value n · p = 4.2.

The calculated values for both boards:

<table><tr><th>bin k</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th>number of paths</th><td>1</td><td>6</td><td>15</td><td>20</td><td>15</td><td>6</td><td>1</td></tr><tr><th>p = 0.5</th><td>1.6 %</td><td>9.4 %</td><td>23.4 %</td><td>31.3 %</td><td>23.4 %</td><td>9.4 %</td><td>1.6 %</td></tr><tr><th>p = 0.7</th><td>0.1 %</td><td>1.0 %</td><td>6.0 %</td><td>18.5 %</td><td>32.4 %</td><td>30.3 %</td><td>11.8 %</td></tr></table>

On the tilted board bin 4 has the largest probability, but bin 5 follows closely. So in a single run bin 5 can occasionally be in the lead.`
  },
  why: {
    de: `**Das Modell.** Ein Kugellauf ist ein [[mehrstufig|mehrstufiges Zufallsexperiment]] mit n Stufen. Jede Stufe hat zwei Ausgänge: rechts mit der Wahrscheinlichkeit p, links mit 1 − p. Wir setzen voraus, dass p an jedem Nagel gleich ist und die Sprünge unabhängig voneinander sind. Das Programm würfelt genau so. Ein echtes Brett erfüllt das nur ungefähr, denn eine Kugel nimmt Schwung vom letzten Sprung mit.

**Ein Weg.** Nach der [[pfadregel|Pfadregel]] multipliziert man die Wahrscheinlichkeiten entlang des Weges. Ein bestimmter Weg mit k Rechts-Sprüngen hat n − k Links-Sprünge, also die Wahrscheinlichkeit pᵏ · (1 − p)ⁿ⁻ᵏ. Die Reihenfolge spielt dafür keine Rolle, weil man Faktoren vertauschen darf.

**Alle Wege in ein Fach.** Verschiedene Wege schließen sich aus, ihre Wahrscheinlichkeiten werden addiert. Alle Wege nach Fach k sind gleich wahrscheinlich, man muss sie also nur zählen. Ein Weg ist festgelegt, sobald man weiß, **an welchen k der n Stufen** die Kugel nach rechts springt. Diese Anzahl heißt Binomialkoeffizient C(n, k), gesprochen „n über k“.

**Warum das Pascalsche Dreieck?** Zu einer Stelle in der nächsten Reihe kommt eine Kugel nur von den beiden Nachbarn darüber: von links oben mit einem Rechts-Sprung oder von rechts oben mit einem Links-Sprung. Deshalb ist die Zahl ihrer Wege die Summe der beiden Zahlen darüber: C(n + 1, k) = C(n, k − 1) + C(n, k). Am Rand steht immer 1. So entsteht Reihe für Reihe 1 1, dann 1 2 1, dann 1 3 3 1 und so weiter bis zur sechsten Reihe 1 6 15 20 15 6 1.

**Warum C(n, k) = n! / (k! · (n − k)!)?** Wähle die k Stufen mit „rechts“ nacheinander: Für die erste gibt es n Möglichkeiten, für die zweite n − 1, bis zu n − k + 1 für die letzte. Dabei wird jede Auswahl k!-mal gezählt, nämlich einmal für jede Reihenfolge des Aussuchens. Also teilt man durch k!: C(n, k) = n · (n − 1) · … · (n − k + 1) / k!. Erweitert man mit (n − k)!, steht oben n!.

**Warum der Berg?** Bei p = ½ hat jeder Weg dieselbe Wahrscheinlichkeit 1/64. Allein die Zahl der Wege macht den Unterschied, und in der Mitte kann man „rechts“ und „links“ auf die meisten Arten mischen. Vertauscht man in einem Weg rechts und links, wird aus Fach k das Fach 6 − k. Daher die Symmetrie.

**Und bei p = 0,7?** Die Zahl der Wege bleibt gleich, aber Wege mit vielen Rechts-Sprüngen wiegen jetzt schwerer. Der Gipfel verschiebt sich, die Symmetrie geht verloren.

**Warum passen die Balken nicht genau?** Die Wahrscheinlichkeit sagt nicht voraus, was eine einzelne Kugel tut. Je mehr Kugeln fallen, desto unwahrscheinlicher wird es aber, dass die relative Häufigkeit deutlich von der Wahrscheinlichkeit abweicht (Gesetz der großen Zahlen).`,
    zh: `**模型。**一个球的下落是一个[[mehrstufig]]，共 n 步。每一步有两种结果：向右，概率为 p；向左，概率为 1 − p。我们假定每个钉子上的 p 都相同，各次弹跳相互独立。程序正是这样生成随机数的。真实的板子只是近似满足这一点，因为球会带着上一次弹跳的冲劲。

**一条路线。**按照[[pfadregel|路径乘法法则]]，把路线上的概率乘起来。一条向右弹 k 次的确定路线，向左弹 n − k 次，概率就是 pᵏ · (1 − p)ⁿ⁻ᵏ。顺序对此没有影响，因为因数可以交换。

**通向一个格子的所有路线。**不同的路线互不相容，它们的概率要相加。通向第 k 格的所有路线概率相同，所以只需数一数有几条。只要知道球**在 n 步中的哪 k 步**向右弹，路线就确定了。这个数目叫二项式系数 C(n, k)，读作“n 选 k”。

**为什么是杨辉三角？**球要到达下一行的某个位置，只能来自上方相邻的两处：从左上方向右弹，或从右上方向左弹。所以到达它的路线数等于上面两个数之和：C(n + 1, k) = C(n, k − 1) + C(n, k)。两端总是 1。这样一行一行得到 1 1，然后 1 2 1，再是 1 3 3 1，依此类推，直到第六行 1 6 15 20 15 6 1。

**为什么 C(n, k) = n! / (k! · (n − k)!)？**依次挑出“向右”的那 k 步：第一步有 n 种选法，第二步有 n − 1 种，直到最后一步有 n − k + 1 种。这样每一种选择被数了 k! 次，即每种挑选顺序各数一次。所以要除以 k!：C(n, k) = n · (n − 1) · … · (n − k + 1) / k!。分子分母同乘 (n − k)!，分子就变成 n!。

**为什么是小山？**p = ½ 时，每条路线的概率都是 1/64。区别只在于路线的条数，而在中间，“右”和“左”的搭配方式最多。把一条路线中的右和左互换，第 k 格就变成第 6 − k 格。这就是对称的原因。

**p = 0.7 时呢？**路线数不变，但向右次数多的路线现在分量更重。山顶移动了，对称性消失了。

**为什么蓝柱不完全吻合？**概率不能预言某一个球会怎样。但球越多，频率与概率出现明显偏差的可能性就越小（大数定律）。`,
    en: `**The model.** One ball run is a [[mehrstufig]] with n stages. Each stage has two outcomes: right with probability p, left with 1 − p. We assume that p is the same at every peg and that the bounces are independent of each other. The program draws its random numbers exactly like that. A real board satisfies this only roughly, because a ball carries momentum over from its last bounce.

**One path.** By the [[pfadregel|path rule]] you multiply the probabilities along the path. A particular path with k right bounces has n − k left bounces, so its probability is pᵏ · (1 − p)ⁿ⁻ᵏ. The order does not matter here, because factors may be swapped.

**All paths into a bin.** Different paths exclude each other, so their probabilities are added. All paths to bin k are equally probable, so you only have to count them. A path is fixed as soon as you know **at which k of the n stages** the ball bounces right. This number is the binomial coefficient C(n, k), read "n choose k".

**Why Pascal's triangle?** A ball can only reach a place in the next row from the two neighbours above: from the upper left with a right bounce or from the upper right with a left bounce. So its number of paths is the sum of the two numbers above: C(n + 1, k) = C(n, k − 1) + C(n, k). At the edges there is always 1. Row by row this gives 1 1, then 1 2 1, then 1 3 3 1 and so on down to the sixth row, 1 6 15 20 15 6 1.

**Why C(n, k) = n! / (k! · (n − k)!)?** Pick the k stages with "right" one after another: there are n choices for the first, n − 1 for the second, down to n − k + 1 for the last. This counts every selection k! times, once for each order of picking. So you divide by k!: C(n, k) = n · (n − 1) · … · (n − k + 1) / k!. Multiplying top and bottom by (n − k)! turns the top into n!.

**Why the hill?** With p = ½ every path has the same probability 1/64. Only the number of paths makes the difference, and in the middle "right" and "left" can be mixed in the most ways. If you swap right and left in a path, bin k becomes bin 6 − k. Hence the symmetry.

**And with p = 0.7?** The number of paths stays the same, but paths with many right bounces now carry more weight. The peak moves and the symmetry is lost.

**Why do the bars not fit exactly?** A probability does not predict what a single ball does. The more balls fall, however, the less likely it is that the relative frequency differs noticeably from the probability (law of large numbers).`
  },
  formula: {
    intro: {
      de: 'Zählt X die Rechts-Sprünge, also die Fachnummer, so ist X eine [[zufallsgroesse|Zufallsgröße]] und binomialverteilt. Die Formel ist ein Produkt aus „Zahl der Wege“ und „Wahrscheinlichkeit eines Weges“.',
      zh: '用 X 表示向右弹的次数，即格子编号，那么 X 是一个服从二项分布的[[zufallsgroesse]]。公式就是“路线数”乘以“一条路线的概率”。',
      en: 'If X counts the right bounces, that is, the bin number, then X is a binomially distributed [[zufallsgroesse]]. The formula is a product of "number of paths" and "probability of one path".'
    },
    eq: 'P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ    E(X) = n · p',
    read: {
      de: 'Die Wahrscheinlichkeit, dass X gleich k ist, ist n über k mal p hoch k mal (1 minus p) hoch (n minus k). Der Erwartungswert ist n mal p.',
      zh: 'X 等于 k 的概率，等于 n 选 k 乘以 p 的 k 次方，再乘以 (1 减 p) 的 (n 减 k) 次方。期望等于 n 乘 p。',
      en: 'The probability that X equals k is n choose k times p to the k times (1 minus p) to the (n minus k). The expected value is n times p.'
    },
    symbols: [
      ['n', { de: 'Zahl der Reihen (Stufen)', zh: '行数（步数）', en: 'number of rows (stages)' }],
      ['k', { de: 'Zahl der Rechts-Sprünge = Fachnummer, von 0 bis n', zh: '向右弹的次数 = 格子编号，从 0 到 n', en: 'number of right bounces = bin number, from 0 to n' }],
      ['p', { de: 'Wahrscheinlichkeit für „rechts“ an einem Nagel', zh: '在一个钉子上向右弹的概率', en: 'probability of "right" at one peg' }],
      ['C(n, k)', { de: 'Binomialkoeffizient: n! / (k! · (n − k)!)', zh: '二项式系数：n! / (k! · (n − k)!)', en: 'binomial coefficient: n! / (k! · (n − k)!)' }],
      ['E(X)', { de: '[[erwartungswert]]: die im Mittel erwartete Fachnummer', zh: '[[erwartungswert]]：平均来说预期的格子编号', en: '[[erwartungswert]]: the bin number expected on average' }]
    ],
    example: {
      de: `**Gerades Brett, Fach 3:** C(6, 3) = 6! / (3! · 3!) = 720 / 36 = 20. Also P(X = 3) = 20 · (½)⁶ = 20/64 ≈ 0,31. Von 2000 Kugeln erwartet man dort etwa 625, in Fach 0 nur etwa 31.

**Geneigtes Brett, Fach 4:** P(X = 4) = 15 · 0,7⁴ · 0,3² = 15 · 0,2401 · 0,09 ≈ 0,32.

**Erwartungswert:** E(X) = 6 · 0,5 = 3 beim geraden und 6 · 0,7 = 4,2 beim geneigten Brett. Ein Fach 4,2 gibt es nicht: Der Wert ist ein Mittel über viele Kugeln.`,
      zh: `**竖直的板子，第 3 格：** C(6, 3) = 6! / (3! · 3!) = 720 / 36 = 20。所以 P(X = 3) = 20 · (½)⁶ = 20/64 ≈ 0.31。2000 个球中预期约有 625 个落在这里，第 0 格只有约 31 个。

**倾斜的板子，第 4 格：** P(X = 4) = 15 · 0.7⁴ · 0.3² = 15 · 0.2401 · 0.09 ≈ 0.32。

**期望：**竖直时 E(X) = 6 · 0.5 = 3，倾斜时 6 · 0.7 = 4.2。并没有第 4.2 格：这个值是许多球的平均。`,
      en: `**Upright board, bin 3:** C(6, 3) = 6! / (3! · 3!) = 720 / 36 = 20. So P(X = 3) = 20 · (½)⁶ = 20/64 ≈ 0.31. Out of 2000 balls you expect about 625 there, and only about 31 in bin 0.

**Tilted board, bin 4:** P(X = 4) = 15 · 0.7⁴ · 0.3² = 15 · 0.2401 · 0.09 ≈ 0.32.

**Expected value:** E(X) = 6 · 0.5 = 3 on the upright and 6 · 0.7 = 4.2 on the tilted board. There is no bin 4.2: the value is an average over many balls.`
    },
    deeper: {
      de: `**Warum E(X) = n · p?** Zähle für jede Stufe i eine Größe Xᵢ: 1 bei „rechts“, 0 bei „links“. Dann ist E(Xᵢ) = 1 · p + 0 · (1 − p) = p. Die Fachnummer ist X = X₁ + … + Xₙ. Erwartungswerte darf man addieren, also E(X) = n · p.

**Warum ist die Summe aller Wahrscheinlichkeiten 1?** Nach dem binomischen Lehrsatz ist die Summe der C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ über alle k gleich (p + (1 − p))ⁿ = 1ⁿ = 1.`,
      zh: `**为什么 E(X) = n · p？**对第 i 步定义一个量 Xᵢ：“向右”记 1，“向左”记 0。那么 E(Xᵢ) = 1 · p + 0 · (1 − p) = p。格子编号 X = X₁ + … + Xₙ。期望可以相加，所以 E(X) = n · p。

**为什么所有概率之和是 1？**根据二项式定理，对所有 k 把 C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ 相加，等于 (p + (1 − p))ⁿ = 1ⁿ = 1。`,
      en: `**Why E(X) = n · p?** For each stage i define a quantity Xᵢ: 1 for "right", 0 for "left". Then E(Xᵢ) = 1 · p + 0 · (1 − p) = p. The bin number is X = X₁ + … + Xₙ. Expected values may be added, so E(X) = n · p.

**Why do all probabilities add up to 1?** By the binomial theorem the sum of C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ over all k equals (p + (1 − p))ⁿ = 1ⁿ = 1.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Es gibt 7 Fächer, also hat jedes die Wahrscheinlichkeit 1/7.“', zh: '“有 7 个格子，所以每格的概率是 1/7。”', en: '"There are 7 bins, so each has probability 1/7."' },
      fix: {
        de: 'Gleich wahrscheinlich sind beim geraden Brett die 64 **Wege**, nicht die 7 Fächer. Zu Fach 0 führt 1 Weg, zu Fach 3 führen 20.',
        zh: '在竖直的板子上，等可能的是 64 条**路线**，而不是 7 个格子。通向第 0 格的有 1 条，通向第 3 格的有 20 条。',
        en: 'On the upright board it is the 64 **paths** that are equally probable, not the 7 bins. 1 path leads to bin 0, 20 lead to bin 3.'
      }
    },
    {
      claim: { de: '„Nach fünfmal rechts muss die Kugel jetzt endlich nach links.“', zh: '“连续向右五次之后，这回球该向左了。”', en: '"After five times right the ball is now due to go left."' },
      fix: {
        de: 'Die Sprünge sind im Modell unabhängig. Am sechsten Nagel ist die Wahrscheinlichkeit für rechts wieder p. Die Kugel hat kein Gedächtnis.',
        zh: '在模型中各次弹跳相互独立。到第六个钉子，向右的概率仍然是 p。球没有记忆。',
        en: 'In the model the bounces are independent. At the sixth peg the probability of right is p again. The ball has no memory.'
      }
    },
    {
      claim: { de: '„20/64 heißt: Von 64 Kugeln landen genau 20 in Fach 3.“', zh: '“20/64 的意思是：64 个球中恰好有 20 个落进第 3 格。”', en: '"20/64 means: out of 64 balls exactly 20 land in bin 3."' },
      fix: {
        de: '20 ist nur die im Mittel erwartete Anzahl. In einem Durchgang können es auch mehr oder weniger sein.',
        zh: '20 只是平均预期的个数。某一次实验中可能多一些，也可能少一些。',
        en: '20 is only the number expected on average. In one run there can be more or fewer.'
      }
    },
    {
      claim: { de: '„C(6, 3) · (½)⁶ ist die Wahrscheinlichkeit eines Weges nach Fach 3.“', zh: '“C(6, 3) · (½)⁶ 是通向第 3 格的一条路线的概率。”', en: '"C(6, 3) · (½)⁶ is the probability of one path to bin 3."' },
      fix: {
        de: 'Ein einzelner Weg hat nur (½)⁶ = 1/64. Der Faktor C(6, 3) = 20 zählt alle Wege in das Fach zusammen.',
        zh: '单独一条路线的概率只是 (½)⁶ = 1/64。因数 C(6, 3) = 20 是把通向该格的所有路线合在一起计算。',
        en: 'A single path has only (½)⁶ = 1/64. The factor C(6, 3) = 20 counts all the paths into the bin together.'
      }
    }
  ],
  life: {
    de: `Die Binomialverteilung passt überall, wo man dasselbe Ja-Nein-Experiment n-mal unabhängig und mit gleicher Trefferwahrscheinlichkeit p wiederholt: zum Beispiel wie oft bei 10 Münzwürfen „Zahl“ fällt oder wie viele Aufgaben eines Ankreuztests man durch reines Raten richtig hat, wenn jede gleich viele Antwortmöglichkeiten bietet, von denen genau eine richtig ist.

In der Qualitätskontrolle nutzt man sie als Modell für die Zahl fehlerhafter Teile in einer Stichprobe aus einer sehr großen Produktion, sofern die Teile unabhängig voneinander und mit gleicher Wahrscheinlichkeit fehlerhaft sind.

In der nächsten Lektion „Erwartungswert und Streuung“ geht es darum, wo die Mitte einer Verteilung liegt und wie weit die Ergebnisse um sie streuen.`,
    zh: `只要把同一个“是或否”的试验独立地重复 n 次，且每次成功概率 p 相同，就适用二项分布：例如抛 10 次硬币出现几次“数字面”，或者在每题选项数相同、且只有一个正确选项的选择题测验中，纯靠猜能答对几题。

在质量检验中，它被用作从很大批量的产品中抽样时次品个数的模型，前提是各件产品是否为次品相互独立，且概率相同。

下一课“期望与离散程度”讨论分布的中心在哪里，以及结果围绕中心分散得有多开。`,
    en: `The binomial distribution fits wherever the same yes-or-no experiment is repeated n times independently with the same success probability p: for example how often "tails" comes up in 10 coin tosses, or how many questions of a multiple-choice test you get right by pure guessing when each offers the same number of answers with exactly one correct.

In quality control it serves as a model for the number of faulty parts in a sample from a very large production, provided the parts are faulty independently of each other and with the same probability.

The next lesson, "Expected value and spread", is about where the centre of a distribution lies and how widely the results scatter around it.`
  },
  quiz: [
    {
      q: { de: 'Ein gerades Brett (p = ½) hat 5 Reihen. Wie groß ist P(X = 2)?', zh: '一块竖直的板子（p = ½）有 5 行。P(X = 2) 是多少？', en: 'An upright board (p = ½) has 5 rows. What is P(X = 2)?' },
      options: [
        { de: '10/32', zh: '10/32', en: '10/32' },
        { de: '1/32', zh: '1/32', en: '1/32' },
        { de: '1/6', zh: '1/6', en: '1/6' },
        { de: '2/5', zh: '2/5', en: '2/5' }
      ],
      answer: 0,
      explain: { de: 'C(5, 2) = 10 Wege, jeder mit (½)⁵ = 1/32. 1/32 wäre nur ein einziger Weg.', zh: 'C(5, 2) = 10 条路线，每条概率 (½)⁵ = 1/32。1/32 只是单独一条路线。', en: 'C(5, 2) = 10 paths, each with (½)⁵ = 1/32. 1/32 would be just one single path.' }
    },
    {
      q: { de: 'Ein Brett hat 3 Reihen und p = 0,7. Wie groß ist P(X = 2)?', zh: '一块板子有 3 行，p = 0.7。P(X = 2) 是多少？', en: 'A board has 3 rows and p = 0.7. What is P(X = 2)?' },
      options: [
        { de: '0,441', zh: '0.441', en: '0.441' },
        { de: '0,147', zh: '0.147', en: '0.147' },
        { de: '0,189', zh: '0.189', en: '0.189' },
        { de: '0,375', zh: '0.375', en: '0.375' }
      ],
      answer: 0,
      explain: { de: '3 · 0,7² · 0,3 = 0,441. 0,147 ist nur ein Weg, bei 0,189 sind p und 1 − p vertauscht, 0,375 gilt für p = 0,5.', zh: '3 · 0.7² · 0.3 = 0.441。0.147 只是一条路线；0.189 把 p 和 1 − p 弄反了；0.375 是 p = 0.5 时的值。', en: '3 · 0.7² · 0.3 = 0.441. 0.147 is just one path, 0.189 swaps p and 1 − p, 0.375 holds for p = 0.5.' }
    },
    {
      q: { de: 'Ein Brett hat 20 Reihen und p = 0,7. Wie groß ist der Erwartungswert der Fachnummer?', zh: '一块板子有 20 行，p = 0.7。格子编号的期望是多少？', en: 'A board has 20 rows and p = 0.7. What is the expected value of the bin number?' },
      options: [
        { de: '14', zh: '14', en: '14' },
        { de: '10', zh: '10', en: '10' },
        { de: '6', zh: '6', en: '6' },
        { de: '0,7', zh: '0.7', en: '0.7' }
      ],
      answer: 0,
      explain: { de: 'E(X) = n · p = 20 · 0,7 = 14. 10 wäre der Wert beim geraden Brett, 6 die erwartete Zahl der Links-Sprünge.', zh: 'E(X) = n · p = 20 · 0.7 = 14。10 是竖直板子的值，6 是向左弹次数的期望。', en: 'E(X) = n · p = 20 · 0.7 = 14. 10 would be the value for the upright board, 6 is the expected number of left bounces.' }
    }
  ],
  ledger: [
    { v: 1.6, calc: () => 100 / 64, note: 'P(0) p=0.5 in %' },
    { v: 9.4, calc: () => 600 / 64, note: 'P(1) p=0.5 in %' },
    { v: 23.4, calc: () => 1500 / 64, note: 'P(2) p=0.5 in %' },
    { v: 31.3, calc: () => 2000 / 64, note: 'P(3) p=0.5 in %' },
    { v: 0.1, calc: () => 100 * 0.3 ** 6, note: 'P(0) p=0.7 in %' },
    { v: 1.0, calc: () => 600 * 0.7 * 0.3 ** 5, note: 'P(1) p=0.7 in %' },
    { v: 6.0, calc: () => 1500 * 0.7 ** 2 * 0.3 ** 4, note: 'P(2) p=0.7 in %' },
    { v: 18.5, calc: () => 2000 * 0.7 ** 3 * 0.3 ** 3, note: 'P(3) p=0.7 in %' },
    { v: 32.4, calc: () => 1500 * 0.7 ** 4 * 0.3 ** 2, note: 'P(4) p=0.7 in %' },
    { v: 30.3, calc: () => 600 * 0.7 ** 5 * 0.3, note: 'P(5) p=0.7 in %' },
    { v: 11.8, calc: () => 100 * 0.7 ** 6, note: 'P(6) p=0.7 in %' },
    { v: 4.2, calc: () => 6 * 0.7, note: 'E(X) tilted' },
    { v: 720, calc: () => 1 * 2 * 3 * 4 * 5 * 6, note: '6!' },
    { v: 36, calc: () => 6 * 6, note: '3!·3!' },
    { v: 20, calc: () => 720 / 36, note: 'C(6,3)' },
    { v: 0.31, calc: () => 20 / 64, note: 'P(3) upright' },
    { v: 625, calc: () => 2000 * 20 / 64, note: 'expected balls in bin 3 of 2000' },
    { v: 31, calc: () => 2000 / 64, approx: true, note: 'expected balls in bin 0 of 2000' },
    { v: 0.2401, calc: () => 0.7 ** 4, note: '0.7^4' },
    { v: 0.32, calc: () => 15 * 0.7 ** 4 * 0.3 ** 2, note: 'P(4) tilted' },
    { v: 0.441, calc: () => 3 * 0.7 ** 2 * 0.3, note: 'quiz 2' },
    { v: 0.147, calc: () => 0.7 ** 2 * 0.3, note: 'quiz 2 one path' },
    { v: 0.189, calc: () => 3 * 0.7 * 0.3 ** 2, note: 'quiz 2 swapped' },
    { v: 0.375, calc: () => 3 / 8, note: 'quiz 2 p=0.5' },
    { v: 14, calc: () => 20 * 0.7, note: 'quiz 3' }
  ]
});
