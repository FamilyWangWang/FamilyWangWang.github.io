/* P-C05 · Wissen: Wege durch die Stadt zählen / 数一数城市中的路线 / Counting routes through the city */
Lab.deep({
  id: 'P-C05',
  lead: {
    de: 'In einem rechtwinkligen Straßennetz gibt es zu einer Kreuzung oft viele gleich kurze Wege. Du musst sie nicht einzeln abzählen: Man **addiert** die Anzahlen der Nachbarkreuzungen links und darunter, oder man überlegt, an welchen Stellen des Weges die Schritte nach Norden liegen.',
    zh: '在街道互相垂直的路网里，到一个路口常常有许多条一样短的路线。你不必一条一条地数：可以把左边和下面两个相邻路口的路线数**相加**，也可以想一想向北的步子排在路线的第几步。',
    en: 'In a grid of streets at right angles there are often many equally short routes to a crossing. You do not have to count them one by one: you **add** the numbers of the neighbouring crossings to the left and below, or you think about where in the route the steps north come.'
  },
  seen: {
    de: `In der Stadt darfst du vom **Start** aus nur nach Osten oder nach Norden gehen. Im Diagramm steht an den Kreuzungen, wie viele solche Wege dorthin führen. Osten ist rechts, Norden ist oben.

Zuerst lag das Ziel 2 Blöcke nach Osten und 1 Block nach Norden: **3** Wege. Im 3D-Bild ist nur einer davon orange eingezeichnet.

Dann solltest du vorhersagen, wie viele Wege zum Ziel 2 nach Osten, 2 nach Norden führen. Richtig ist **6**.

Danach hast du mit den Reglern **Ziel: Blöcke nach Osten** und **Ziel: Blöcke nach Norden** ein Ziel mit genau **10** Wegen gesucht: 3 nach Osten und 2 nach Norden (oder umgekehrt). Genau **20** Wege hat das Ziel 3 nach Osten, 3 nach Norden.

So stehen die Zahlen bis zu diesem Ziel im Gitter. Die Zeile „0 nach Norden“ ist unten:

<table><tr><th>nach Norden \\ nach Osten</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><th>3</th><td>1</td><td>4</td><td>10</td><td>**20**</td></tr><tr><th>2</th><td>1</td><td>3</td><td>6</td><td>10</td></tr><tr><th>1</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>0</th><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>

Die 1 unten links gehört zum Start selbst. In der Zusammenfassung liegt das Ziel 4 nach Osten und 3 nach Norden. Dorthin führen **35** Wege.`,
    zh: `在这座城市里，从**起点**出发只能向东或向北走。图表中每个路口处写着有多少条这样的路线通到那里。右边是东，上边是北。

起初目标在向东 2 个街区、向北 1 个街区处：**3** 条路线。3D 画面中用橙色画出的只是其中一条。

接着你要预测：到向东 2、向北 2 的目标有多少条路线？正确答案是 **6**。

然后你用滑块 **目标：向东街区数** 和 **目标：向北街区数** 找一个恰好有 **10** 条路线的目标：向东 3、向北 2（或反过来）。恰好有 **20** 条路线的目标是向东 3、向北 3。

到这个目标为止，网格中的数如下。“向北 0”这一行在最下面：

<table><tr><th>向北 \\ 向东</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><th>3</th><td>1</td><td>4</td><td>10</td><td>**20**</td></tr><tr><th>2</th><td>1</td><td>3</td><td>6</td><td>10</td></tr><tr><th>1</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>0</th><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>

左下角的 1 属于起点本身。在小结中，目标在向东 4、向北 3 处，到那里有 **35** 条路线。`,
    en: `In this city you may only walk east or north from the **start**. The diagram shows at the crossings how many such routes lead there. East is to the right, north is up.

First the target was 2 blocks east and 1 block north: **3** routes. The 3D view draws only one of them, in orange.

Then you had to predict how many routes lead to the target 2 east, 2 north. The right answer is **6**.

After that you used the sliders **Target: blocks east** and **Target: blocks north** to find a target with exactly **10** routes: 3 east and 2 north (or the other way round). The target with exactly **20** routes is 3 east, 3 north.

These are the numbers in the grid up to that target. The row "0 north" is at the bottom:

<table><tr><th>north \\ east</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><th>3</th><td>1</td><td>4</td><td>10</td><td>**20**</td></tr><tr><th>2</th><td>1</td><td>3</td><td>6</td><td>10</td></tr><tr><th>1</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>0</th><td>1</td><td>1</td><td>1</td><td>1</td></tr></table>

The 1 at the bottom left belongs to the start itself. In the summary the target is 4 east and 3 north. There are **35** routes to it.`
  },
  why: {
    de: `**Warum darf man addieren?** Schau auf den **letzten Schritt** eines Weges. Er kommt entweder von links (ein Schritt nach Osten) oder von unten (ein Schritt nach Norden). Eine dritte Möglichkeit gibt es nicht, und kein Weg tut beides zugleich. Die Wege zur Kreuzung zerfallen also in zwei Gruppen ohne Überschneidung. In der ersten Gruppe ist jeder Weg ein Weg zur linken Nachbarkreuzung plus ein Schritt. Darum ist diese Gruppe genau so groß wie die Zahl links. In der zweiten Gruppe gilt dasselbe für die Zahl darunter. Zusammen ergibt das die Summe.

**Warum steht am Rand überall 1?** Liegt die Kreuzung genau östlich vom Start, darfst du nie nach Norden gehen, denn zurück nach Süden kommst du nicht. Es bleibt nur der gerade Weg. Am linken Rand ist es genauso.

Vom Rand aus kannst du so jede Zahl im Gitter Schritt für Schritt ausrechnen. Liest du das Gitter schräg, entlang der Kreuzungen mit gleich vielen Schritten, findest du zum Beispiel bei 4 Schritten die Zahlen 1, 4, 6, 4, 1. Das ist eine Zeile des **Pascalschen Dreiecks**.

**Der zweite Blick: Schritte auswählen.** Jeder Weg zum Ziel 3 nach Osten, 2 nach Norden hat 5 Schritte, zum Beispiel O N O O N. Der Weg ist festgelegt, sobald du weißt, **welche zwei** der fünf Schritte nach Norden gehen. Für den ersten Nordschritt hast du 5 Plätze zur Wahl, für den zweiten noch 4. Das sind 5 · 4 = 20 Auswahlen mit Reihenfolge. Aber „erst Platz 2, dann Platz 5“ und „erst Platz 5, dann Platz 2“ ergeben denselben Weg. Jeder Weg wurde doppelt gezählt, also gibt es 20 : 2 = 10 Wege.

Es ist wie beim Händeschütteln: Bei 5 Personen zählst du jedes Paar nur einmal und kommst auf 10 Paare.

**Warum ist das Gitter symmetrisch?** Vertauschst du in einem Weg jedes O mit N, entsteht ein Weg zum gespiegelten Ziel, und umgekehrt. Darum haben 3 nach Osten, 2 nach Norden und 2 nach Osten, 3 nach Norden gleich viele Wege.`,
    zh: `**为什么可以相加？**看一条路线的**最后一步**。它要么从左边来（向东一步），要么从下面来（向北一步）。没有第三种可能，也没有哪条路线两者兼有。所以到这个路口的路线分成互不重叠的两组。第一组里，每条路线都是到左边路口的一条路线再加一步，因此这一组的条数正好等于左边的数。第二组对下面的数同理。合起来就是两数之和。

**为什么边上全是 1？**如果路口在起点的正东方，你一步都不能向北走，因为没法再向南走回来。只剩下笔直的那条路。左边界也是一样。

这样，从边界出发就能一步一步算出网格中的每个数。如果沿斜线读网格，也就是读步数相同的那些路口，比如 4 步时得到 1、4、6、4、1。这是**帕斯卡三角形（杨辉三角）**的一行。

**换个角度：挑选步子。**到向东 3、向北 2 的目标，每条路线都有 5 步，例如 东 北 东 东 北。只要知道 5 步中**哪两步**向北，路线就确定了。第一个向北的步有 5 个位置可选，第二个还有 4 个。这是 5 · 4 = 20 种有先后顺序的选法。但“先选第 2 步，再选第 5 步”和“先选第 5 步，再选第 2 步”得到同一条路线。每条路线都被数了两次，所以有 20 ÷ 2 = 10 条路线。

这和握手问题一样：5 个人时每一对只算一次，一共 10 对。

**为什么网格是对称的？**把一条路线中的“东”和“北”全部互换，就得到一条到对称目标的路线，反过来也一样。所以向东 3、向北 2 和向东 2、向北 3 的路线一样多。`,
    en: `**Why may you add?** Look at the **last step** of a route. It comes either from the left (a step east) or from below (a step north). There is no third possibility, and no route does both. So the routes to a crossing split into two groups with no overlap. In the first group every route is a route to the left neighbour plus one step. That is why this group is exactly as large as the number on the left. In the second group the same holds for the number below. Together that gives the sum.

**Why is there a 1 everywhere along the edge?** If the crossing lies due east of the start, you may never go north, because you cannot get back south. Only the straight route is left. The left edge works the same way.

Starting from the edges you can work out every number in the grid step by step. If you read the grid diagonally, along the crossings with the same number of steps, then for 4 steps, for example, you find 1, 4, 6, 4, 1. This is a row of **Pascal’s triangle**.

**A second view: choosing steps.** Every route to the target 3 east, 2 north has 5 steps, for example E N E E N. The route is fixed as soon as you know **which two** of the five steps go north. For the first north step you have 5 places to choose from, for the second 4 are left. That is 5 · 4 = 20 choices with an order. But "first place 2, then place 5" and "first place 5, then place 2" give the same route. Every route was counted twice, so there are 20 ÷ 2 = 10 routes.

It is like handshakes: with 5 people you count each pair only once and get 10 pairs.

**Why is the grid symmetric?** If you swap every E with N in a route, you get a route to the mirrored target, and the other way round. That is why 3 east, 2 north and 2 east, 3 north have equally many routes.`
  },
  formula: {
    intro: {
      de: 'Für das Ziel m Blöcke nach Osten und n Blöcke nach Norden zählt man, auf wie viele Arten man aus m + n Schritten die n Nordschritte auswählen kann.',
      zh: '对于向东 m 个街区、向北 n 个街区的目标，要数的是：从 m + n 步中选出 n 个向北的步有多少种方法。',
      en: 'For the target m blocks east and n blocks north you count in how many ways the n north steps can be chosen from m + n steps.'
    },
    eq: { de: 'W(m, n) = W(m − 1, n) + W(m, n − 1)    W(m, n) = (m + n) · (m + n − 1) · … · (m + 1) : (1 · 2 · … · n)', zh: 'W(m, n) = W(m − 1, n) + W(m, n − 1)    W(m, n) = (m + n) · (m + n − 1) · … · (m + 1) ÷ (1 · 2 · … · n)', en: 'W(m, n) = W(m − 1, n) + W(m, n − 1)    W(m, n) = (m + n) · (m + n − 1) · … · (m + 1) ÷ (1 · 2 · … · n)' },
    read: {
      de: 'W von m und n ist die Zahl links plus die Zahl darunter. Oder: Man multipliziert n Faktoren, die bei m + n beginnen und jeweils um 1 kleiner werden, und teilt durch das Produkt der Zahlen von 1 bis n.',
      zh: 'W(m, n) 等于左边的数加下面的数。或者：从 m + n 开始，每次减 1，把 n 个因数相乘，再除以从 1 到 n 各数的积。',
      en: 'W of m and n is the number on the left plus the number below. Or: multiply n factors that start at m + n and go down by 1 each time, and divide by the product of the numbers from 1 to n.'
    },
    symbols: [
      ['m', { de: 'Blöcke nach Osten (Anzahl)', zh: '向东的街区数（个数）', en: 'blocks east (a count)' }],
      ['n', { de: 'Blöcke nach Norden (Anzahl, mindestens 1 in der zweiten Formel)', zh: '向北的街区数（个数，第二个公式中至少为 1）', en: 'blocks north (a count, at least 1 in the second formula)' }],
      ['W(m, n)', { de: 'Anzahl der kürzesten Wege; die erste Formel gilt für m und n ab 1', zh: '最短路线的条数；第一个公式适用于 m、n 都至少为 1', en: 'number of shortest routes; the first formula holds for m and n at least 1' }]
    ],
    example: {
      de: `Ziel 3 nach Osten, 3 nach Norden:

W = 6 · 5 · 4 : (1 · 2 · 3) = 120 : 6 = **20**

Probe mit der Summenregel: 10 (links) + 10 (darunter) = 20.

Ziel 4 nach Osten, 3 nach Norden: W = 7 · 6 · 5 : 6 = **35**.`,
      zh: `目标向东 3、向北 3：

W = 6 · 5 · 4 ÷ (1 · 2 · 3) = 120 ÷ 6 = **20**

用加法原理检验：10（左边）+ 10（下面）= 20。

目标向东 4、向北 3：W = 7 · 6 · 5 ÷ 6 = **35**。`,
      en: `Target 3 east, 3 north:

W = 6 · 5 · 4 ÷ (1 · 2 · 3) = 120 ÷ 6 = **20**

Check with the sum rule: 10 (left) + 10 (below) = 20.

Target 4 east, 3 north: W = 7 · 6 · 5 ÷ 6 = **35**.`
    },
    deeper: {
      de: `**Warum teilt man durch 1 · 2 · … · n?** Für 3 Nordschritte unter 6 Schritten gibt es 6 · 5 · 4 = 120 Auswahlen mit Reihenfolge. Dieselben drei Plätze kann man in 3 · 2 · 1 = 6 Reihenfolgen nennen. Jeder Weg wurde also sechsmal gezählt: 120 : 6 = 20.`,
      zh: `**为什么要除以 1 · 2 · … · n？**在 6 步中选 3 个向北的步，有先后顺序的选法有 6 · 5 · 4 = 120 种。同样的三个位置可以按 3 · 2 · 1 = 6 种顺序说出来。所以每条路线被数了六次：120 ÷ 6 = 20。`,
      en: `**Why divide by 1 · 2 · … · n?** For 3 north steps among 6 steps there are 6 · 5 · 4 = 120 choices with an order. The same three places can be named in 3 · 2 · 1 = 6 orders. So every route was counted six times: 120 ÷ 6 = 20.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Zum Ziel 2 nach Osten, 2 nach Norden gibt es 2 · 2 = 4 Wege.“', zh: '“到向东 2、向北 2 的目标有 2 · 2 = 4 条路线。”', en: '"There are 2 · 2 = 4 routes to the target 2 east, 2 north."' },
      fix: {
        de: 'Es sind 6: OONN, ONON, ONNO, NOON, NONO, NNOO. Man wählt 2 von 4 Schritten aus, man multipliziert nicht die Blockzahlen.',
        zh: '有 6 条：东东北北、东北东北、东北北东、北东东北、北东北东、北北东东。要做的是从 4 步中选 2 步，而不是把街区数相乘。',
        en: 'There are 6: EENN, ENEN, ENNE, NEEN, NENE, NNEE. You choose 2 out of 4 steps; you do not multiply the numbers of blocks.'
      }
    },
    {
      claim: { de: '„Ein Weg im Zickzack ist kürzer als einer, der erst ganz nach Osten und dann nach Norden führt.“', zh: '“像楼梯一样拐来拐去的路线，比先一直向东再一直向北的路线短。”', en: '"A zigzag route is shorter than one that goes all the way east first and then north."' },
      fix: {
        de: 'Du läufst nur entlang der Straßen. Jeder Weg, der nur nach Osten und Norden geht, ist genau m + n Blöcke lang. Zum Ziel 3 nach Osten, 2 nach Norden sind das immer 5 Blöcke.',
        zh: '你只能沿街道走。只向东和向北的每条路线，长度都恰好是 m + n 个街区。到向东 3、向北 2 的目标总是 5 个街区。',
        en: 'You walk only along the streets. Every route that goes only east and north is exactly m + n blocks long. To the target 3 east, 2 north that is always 5 blocks.'
      }
    },
    {
      claim: { de: '„Gleich viele Blöcke bedeuten gleich viele Wege.“', zh: '“街区总数相同，路线数就相同。”', en: '"The same number of blocks means the same number of routes."' },
      fix: {
        de: 'Es kommt auf die Aufteilung an. Bei 4 Blöcken gibt es für 4 nach Osten nur 1 Weg, für 3 und 1 sind es 4 Wege, für 2 und 2 sind es 6.',
        zh: '还要看怎样分配。同样 4 个街区：向东 4 只有 1 条路线，3 和 1 有 4 条，2 和 2 有 6 条。',
        en: 'It depends on how they are split. With 4 blocks, 4 east gives only 1 route, 3 and 1 give 4 routes, 2 and 2 give 6.'
      }
    },
    {
      claim: { de: '„Zwei Nordschritte aus fünf Schritten: 5 · 4 = 20 Möglichkeiten.“', zh: '“从 5 步中选两个向北的步：5 · 4 = 20 种。”', en: '"Two north steps out of five steps: 5 · 4 = 20 possibilities."' },
      fix: {
        de: 'So zählst du jedes Paar von Plätzen zweimal, weil die beiden Nordschritte nicht unterscheidbar sind. Richtig ist 20 : 2 = 10.',
        zh: '两个向北的步没有区别，这样每一对位置都数了两次。正确的是 20 ÷ 2 = 10。',
        en: 'This counts every pair of places twice, because the two north steps cannot be told apart. The right number is 20 ÷ 2 = 10.'
      }
    }
  ],
  life: {
    de: `**Stadtpläne:** In Vierteln mit Schachbrettmuster, etwa in Teilen von Manhattan oder in der Mannheimer Innenstadt, gibt es zwischen zwei Ecken meist viele gleich kurze Wege. In echten Städten kommen Einbahnstraßen, Sperrungen und Diagonalen dazu, die das Modell nicht kennt.

**Auswählen:** Dieselbe Rechnung beantwortet ganz andere Fragen. Aus 5 Leuten ein Zweierteam zu bilden, geht auf 10 Arten. Eine Folge aus drei Nullen und zwei Einsen kann man auf 10 Arten anordnen.

**Galtonbrett:** Dort fällt eine Kugel an jedem Stift nach links oder rechts. Wie viele Wege in ein Fach führen, zählen wieder die Zahlen des Pascalschen Dreiecks. Fällt die Kugel jedes Mal mit gleicher Wahrscheinlichkeit nach links oder rechts, landen darum in der Mitte meist mehr Kugeln als am Rand.

In der nächsten Lektion **Das Geburtstagsproblem** hilft dir das Zählen wieder: Wie wahrscheinlich ist es, dass in einer Gruppe zwei Personen am selben Tag Geburtstag haben?`,
    zh: `**城市地图：**在棋盘式的街区里，比如曼哈顿的部分地区或德国曼海姆的市中心，两个街角之间通常有许多条一样短的路线。真实的城市里还有单行道、封路和斜街，这些是模型里没有的。

**挑选问题：**同样的计算能回答完全不同的问题。从 5 个人中组成一个两人小组，有 10 种方法。由三个“零”和两个“一”组成的序列，共有 10 种。

**高尔顿板：**小球在每颗钉子处向左或向右落下。有多少条路径通到某个格子，仍然由帕斯卡三角形中的数给出。如果小球每次向左和向右的可能性相同，那么落在中间的小球通常就比落在两边的多。

在下一课**生日问题**中，计数又能帮上忙：一群人中有两个人同一天过生日的可能性有多大？`,
    en: `**City maps:** in districts laid out like a chessboard, such as parts of Manhattan or the city centre of Mannheim, there are usually many equally short routes between two corners. Real cities also have one-way streets, closures and diagonals, which the model does not know.

**Choosing:** the same calculation answers quite different questions. There are 10 ways to form a team of two from 5 people. A string of three zeros and two ones can be arranged in 10 ways.

**Galton board:** there a ball falls left or right at every pin. How many paths lead into a bin is again given by the numbers of Pascal’s triangle. So if left and right are equally likely at every pin, more balls usually land in the middle than at the edges.

In the next lesson, **The birthday problem**, counting helps you again: how likely is it that two people in a group have their birthday on the same day?`
  },
  quiz: [
    {
      q: { de: 'Wie viele kürzeste Wege (nur nach Osten und Norden) führen zu einem Ziel 4 Blöcke nach Osten und 2 Blöcke nach Norden?', zh: '只向东和向北走，到向东 4、向北 2 个街区的目标有多少条最短路线？', en: 'How many shortest routes (only east and north) lead to a target 4 blocks east and 2 blocks north?' },
      options: [
        { de: '15', zh: '15', en: '15' },
        { de: '8', zh: '8', en: '8' },
        { de: '30', zh: '30', en: '30' },
        { de: '6', zh: '6', en: '6' }
      ],
      answer: 0,
      explain: { de: 'Man wählt 2 von 6 Schritten: 6 · 5 : 2 = 15. 30 zählt jeden Weg doppelt, 6 ist nur die Zahl der Schritte.', zh: '从 6 步中选 2 步：6 · 5 ÷ 2 = 15。30 是每条路线数了两次，6 只是步数。', en: 'Choose 2 of 6 steps: 6 · 5 ÷ 2 = 15. 30 counts every route twice, 6 is only the number of steps.' }
    },
    {
      q: { de: 'Das Ziel liegt 3 nach Osten, 2 nach Norden. Wie viele kürzeste Wege führen über die Kreuzung 1 nach Osten, 1 nach Norden?', zh: '目标在向东 3、向北 2 处。经过“向东 1、向北 1”这个路口的最短路线有多少条？', en: 'The target is 3 east, 2 north. How many shortest routes pass through the crossing 1 east, 1 north?' },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '5', zh: '5', en: '5' },
        { de: '10', zh: '10', en: '10' },
        { de: '3', zh: '3', en: '3' }
      ],
      answer: 0,
      explain: { de: 'Zur Kreuzung führen 2 Wege. Von dort sind es noch 2 nach Osten und 1 nach Norden: 3 Wege. Jeder Anfang passt zu jedem Ende: 2 · 3 = 6. 10 sind alle Wege zum Ziel.', zh: '到这个路口有 2 条路线。从那里还要向东 2、向北 1：有 3 条路线。每个前半段都可以接每个后半段：2 · 3 = 6。10 是到目标的全部路线数。', en: 'There are 2 routes to the crossing. From there it is 2 east and 1 north: 3 routes. Every first part fits every second part: 2 · 3 = 6. 10 is the number of all routes to the target.' }
    },
    {
      q: { de: 'Wie viele kürzeste Wege führen zum Ziel 5 nach Osten, 3 nach Norden?', zh: '到向东 5、向北 3 的目标有多少条最短路线？', en: 'How many shortest routes lead to the target 5 east, 3 north?' },
      options: [
        { de: '56', zh: '56', en: '56' },
        { de: '336', zh: '336', en: '336' },
        { de: '15', zh: '15', en: '15' },
        { de: '35', zh: '35', en: '35' }
      ],
      answer: 0,
      explain: { de: 'Man wählt 3 von 8 Schritten: 8 · 7 · 6 : (1 · 2 · 3) = 56. 336 vergisst, durch 6 zu teilen.', zh: '从 8 步中选 3 步：8 · 7 · 6 ÷ (1 · 2 · 3) = 56。336 忘了除以 6。', en: 'Choose 3 of 8 steps: 8 · 7 · 6 ÷ (1 · 2 · 3) = 56. 336 forgets to divide by 6.' }
    }
  ],
  ledger: (() => {
    const W = (m, n) => (m === 0 || n === 0) ? 1 : W(m - 1, n) + W(m, n - 1);
    return [
      { v: 3, calc: () => W(2, 1), note: 'routes to (2,1)' },
      { v: 6, calc: () => W(2, 2), note: 'routes to (2,2)' },
      { v: 10, calc: () => W(3, 2), note: 'routes to (3,2)' },
      { v: 20, calc: () => W(3, 3), note: 'routes to (3,3)' },
      { v: 35, calc: () => W(4, 3), note: 'routes to (4,3)' },
      { v: 4, calc: () => W(3, 1), note: 'routes to (3,1)' },
      { v: 20, calc: () => 5 * 4, note: 'ordered choice of 2 of 5' },
      { v: 120, calc: () => 6 * 5 * 4, note: 'ordered choice of 3 of 6' },
      { v: 15, calc: () => W(4, 2), note: 'quiz 1' },
      { v: 30, calc: () => 6 * 5, note: 'quiz 1 wrong option' },
      { v: 6, calc: () => W(1, 1) * W(2, 1), note: 'quiz 2' },
      { v: 56, calc: () => W(5, 3), note: 'quiz 3' },
      { v: 336, calc: () => 8 * 7 * 6, note: 'quiz 3 wrong option' }
    ];
  })()
});
