/* I-C01 · Wissen: Summen aus Bauklötzen / 积木搭出来的求和公式 / Sums built from blocks */
Lab.deep({
  id: 'I-C01',
  lead: {
    de: 'Lange Summen muss man nicht Zahl für Zahl addieren. Baut man die Summanden aus Würfeln und fügt die Teile, wenn nötig in mehreren Kopien, zu einem **Quadrat**, **Rechteck** oder **Quader** zusammen, liest man die Summe fast direkt ab.',
    zh: '很长的求和不必一个数一个数地加。用方块搭出各个加数，再把这些部件（必要时用几个同样的副本）拼成一个**正方形**、**长方形**或**长方体**，几乎就能直接读出和。',
    en: 'You do not have to add long sums number by number. If you build the terms from cubes and fit the pieces, using several copies if necessary, into a **square**, a **rectangle** or a **cuboid**, you can almost read the sum off directly.'
  },
  seen: {
    de: `Zuerst lagen auf dem Tisch vier Winkel aus Würfeln mit 1, 3, 5 und 7 Würfeln, also die ersten vier [[ungerade_zahl|ungeraden Zahlen]]. Du hast vermutet, welche Form sie ergeben, und sie dann mit **▶ Zusammensetzen** ineinandergeschoben. Es entstand ein 4 × 4-Quadrat, und die Anzeige nannte 1 + 3 + 5 + 7 = 16 = 4². Achte auf das Muster: Jeder neue Winkel umschließt das bisherige Quadrat an zwei Seiten und macht es um eine Reihe und eine Spalte größer. Die Winkel haben deshalb von Mal zu Mal 2 Würfel mehr.

Danach standen zwei gleiche Treppen aus Würfelsäulen nebeneinander, jede mit den Säulen 1 bis 6. Die zweite drehte sich um und setzte sich auf die erste. Zusammen ergab das ein Rechteck mit 6 Spalten zu je 7 Würfeln, also 42 Würfel. Eine Treppe hat davon die Hälfte, nämlich 21.

Ohne Würfel ging es dann bis 100: Zwei solche Treppen wären ein Rechteck aus 100 · 101 = 10 100 Würfeln, die Summe 1 + 2 + … + 100 ist also 5050.

Zum Schluss kamen die [[quadratzahl|Quadratzahlen]]. Sechs gleiche Stufenpyramiden aus 1² + 2² + 3² = 14 Würfeln, deren Schichten an einer Ecke bündig sind, fügten sich lückenlos zu einem [[quader|Quader]] mit den Kanten 3, 4 und 7. Mit **Anzahl n** = 5 hatte jede Pyramide 55 Würfel, und der Quader war 5 × 6 × 11 groß.

<table><tr><th>Teile</th><th>n</th><th>ein Teil</th><th>fertige Form</th></tr><tr><td>Winkel</td><td>4</td><td>zusammen 16</td><td>4 · 4 = 16</td></tr><tr><td>2 Treppen</td><td>6</td><td>21</td><td>6 · 7 = 42</td></tr><tr><td>6 Pyramiden</td><td>3</td><td>14</td><td>3 · 4 · 7 = 84</td></tr><tr><td>6 Pyramiden</td><td>5</td><td>55</td><td>5 · 6 · 11 = 330</td></tr></table>`,
    zh: `一开始桌上有四个用方块拼成的直角，分别有 1、3、5、7 块，也就是前四个[[ungerade_zahl|奇数]]。你先猜它们能拼成什么形状，再按 **▶ 拼起来**把它们套在一起。得到一个 4 × 4 的正方形，读数显示 1 + 3 + 5 + 7 = 16 = 4²。注意其中的规律：每个新直角从两边包住原来的正方形，使它多出一行和一列。因此直角的块数每次增加 2。

接着是两个一样的方块柱台阶并排立着，每个台阶的柱子高度从 1 到 6。第二个台阶倒过来，扣到第一个上面。合起来是一个 6 列、每列 7 块的长方形，共 42 块。一个台阶是它的一半，即 21 块。

然后不用方块，一直算到 100：两个这样的台阶会拼成 100 · 101 = 10 100 块的长方形，所以 1 + 2 + … + 100 等于 5050。

最后是[[quadratzahl|平方数]]。六座一样的阶梯金字塔，每座有 1² + 2² + 3² = 14 块，各层在一个角上对齐，它们严丝合缝地拼成一个棱长为 3、4、7 的[[quader|长方体]]。把**项数 n** 设为 5 时，每座金字塔有 55 块，长方体的大小是 5 × 6 × 11。

<table><tr><th>部件</th><th>n</th><th>一个部件</th><th>拼成的形状</th></tr><tr><td>直角</td><td>4</td><td>共 16</td><td>4 · 4 = 16</td></tr><tr><td>2 个台阶</td><td>6</td><td>21</td><td>6 · 7 = 42</td></tr><tr><td>6 座金字塔</td><td>3</td><td>14</td><td>3 · 4 · 7 = 84</td></tr><tr><td>6 座金字塔</td><td>5</td><td>55</td><td>5 · 6 · 11 = 330</td></tr></table>`,
    en: `At first four angles made of cubes lay on the table, with 1, 3, 5 and 7 cubes, the first four [[ungerade_zahl|odd numbers]]. You guessed which shape they make and then slid them together with **▶ Put together**. A 4 × 4 square appeared, and the readout showed 1 + 3 + 5 + 7 = 16 = 4². Notice the pattern: each new angle encloses the previous square on two sides and makes it one row and one column bigger. That is why each angle has 2 cubes more than the one before.

Next, two identical staircases of cube columns stood side by side, each with columns from 1 to 6. The second one turned over and settled on the first. Together they made a rectangle of 6 columns with 7 cubes each, so 42 cubes. One staircase has half of that, namely 21.

Then came the sum up to 100, without cubes: two such staircases would be a rectangle of 100 · 101 = 10,100 cubes, so 1 + 2 + … + 100 is 5050.

Finally came the [[quadratzahl|square numbers]]. Six identical stepped pyramids of 1² + 2² + 3² = 14 cubes, with layers flush at one corner, fitted without gaps into a [[quader|cuboid]] with edges 3, 4 and 7. With **Number n** = 5 each pyramid had 55 cubes, and the cuboid was 5 × 6 × 11.

<table><tr><th>Pieces</th><th>n</th><th>one piece</th><th>finished shape</th></tr><tr><td>angles</td><td>4</td><td>16 in total</td><td>4 · 4 = 16</td></tr><tr><td>2 staircases</td><td>6</td><td>21</td><td>6 · 7 = 42</td></tr><tr><td>6 pyramids</td><td>3</td><td>14</td><td>3 · 4 · 7 = 84</td></tr><tr><td>6 pyramids</td><td>5</td><td>55</td><td>5 · 6 · 11 = 330</td></tr></table>`
  },
  why: {
    de: `Ein Bild zeigt nur einen bestimmten Wert von n. Zum Beweis wird es, wenn du begründen kannst, dass es bei **jedem** n genauso weitergeht.

Die Idee ist jedes Mal dieselbe: Man zählt dieselben Würfel auf zwei Arten. Einmal Teil für Teil, das ist die lange Summe. Einmal als ganze Form, das ist Länge mal Breite, beim Quader noch mal Höhe. Weil kein Würfel dazukommt und keiner verschwindet, müssen beide Ergebnisse gleich sein. Wichtig ist nur, dass die Teile **ohne Lücken und ohne Überlappung** passen.

**Ungerade Zahlen.** Aus einem Quadrat mit der Seite k − 1 soll eines mit der Seite k werden. Es fehlen k² − (k − 1)² = 2k − 1 Würfel. Das ist genau die k-te ungerade Zahl: ein Winkel aus zwei Armen der Länge k, bei dem der Eckwürfel nur einmal zählt. Beginnst du mit nichts und legst n Winkel an, hast du also immer ein n × n-Quadrat.

**Zwei Treppen.** In der ersten Treppe hat die Spalte Nummer k genau k Würfel. Die umgedrehte zweite Treppe steuert zur selben Spalte n + 1 − k Würfel bei. Zusammen sind es n + 1, **in jeder Spalte gleich viele**. Bei n Spalten ergibt das n · (n + 1) Würfel. Nirgends wurde benutzt, dass n gleich 6 ist.

Warum? Von Spalte zu Spalte bekommt die erste Treppe einen Würfel mehr, die umgedrehte einen weniger. Was die eine gewinnt, verliert die andere.

**Sechs Pyramiden.** Wie die Teile ineinandergreifen, ist schwer zu überblicken. Im Labor hast du es für n = 3 und n = 5 gesehen. Dass die Formel für jedes n stimmt, zeigt eine Rechnung, die von Stufe zu Stufe geht. Für n = 1 ist sie richtig: 1 · 2 · 3 : 6 = 1. Nimm nun an, sie stimmt bis n − 1, und lege die nächste Schicht mit n² Würfeln dazu:

(n − 1) · n · (2n − 1) : 6 + n²
= n · (2n² − 3n + 1 + 6n) : 6
= n · (2n² + 3n + 1) : 6
= n · (n + 1) · (2n + 1) : 6

Die letzte Zeile prüfst du durch Ausmultiplizieren: (n + 1) · (2n + 1) = 2n² + 3n + 1. Heraus kommt wieder die Formel, jetzt für n. Also gilt sie für 1, deshalb für 2, deshalb für 3 und so weiter. Dieses Verfahren heißt vollständige Induktion. Stell dir eine Reihe Dominosteine vor: Fällt der erste, und wirft jeder Stein den nächsten um, dann fallen alle.`,
    zh: `一幅图只展示了某一个 n。只有能说明**每一个** n 都照样成立，它才算证明。

每次的想法都一样：用两种方法数同一批方块。一种是一个部件一个部件地数，这就是那一长串加法；另一种是按整个形状数，即长乘宽，长方体还要再乘高。方块既没有增加也没有减少，所以两个结果必然相等。关键只在于各部件拼合时**既没有空隙，也不重叠**。

**奇数。** 要把边长为 k − 1 的正方形扩成边长为 k 的正方形，还缺 k² − (k − 1)² = 2k − 1 块。这正好是第 k 个奇数：一个直角有两条长为 k 的边，角上那块只算一次。所以从空桌子开始，放上 n 个直角，总是得到 n × n 的正方形。

**两个台阶。** 第一个台阶的第 k 列正好有 k 块。倒过来的第二个台阶给同一列补上 n + 1 − k 块。合起来是 n + 1 块，**每一列都一样多**。一共 n 列，就是 n · (n + 1) 块。整个推理从未用到 n 等于 6。

为什么？往右每走一列，第一个台阶多一块，倒过来的台阶少一块。一个增加多少，另一个就减少多少。

**六座金字塔。** 这些部件如何互相咬合，很难一眼看清。在实验室里，你看到了 n = 3 和 n = 5 的情况。要说明公式对任意 n 都成立，可以用一步一步往上推的计算。n = 1 时公式正确：1 · 2 · 3 ÷ 6 = 1。现在假设它到 n − 1 为止成立，再加上有 n² 块的下一层：

(n − 1) · n · (2n − 1) ÷ 6 + n²
= n · (2n² − 3n + 1 + 6n) ÷ 6
= n · (2n² + 3n + 1) ÷ 6
= n · (n + 1) · (2n + 1) ÷ 6

最后一步可以展开括号来验证：(n + 1) · (2n + 1) = 2n² + 3n + 1。结果又是这个公式，只是换成了 n。所以它对 1 成立，因而对 2 成立，因而对 3 成立，依此类推。这种方法叫数学归纳法。可以想象一排多米诺骨牌：第一块倒下，而且每一块都会推倒下一块，那么所有的骨牌都会倒下。`,
    en: `A picture shows only one particular value of n. It becomes a proof when you can explain why it goes on in the same way for **every** n.

The idea is the same each time: you count the same cubes in two ways. Once piece by piece, which is the long sum. Once as a whole shape, which is length times width, and for the cuboid times height as well. Since no cube is added and none disappears, both results must be equal. It only matters that the pieces fit **without gaps and without overlaps**.

**Odd numbers.** A square with side k − 1 is to become one with side k. The missing cubes are k² − (k − 1)² = 2k − 1. That is exactly the k-th odd number: an angle of two arms of length k, where the corner cube counts only once. So if you start with nothing and add n angles, you always have an n × n square.

**Two staircases.** In the first staircase, column number k has exactly k cubes. The turned-over second staircase adds n + 1 − k cubes to the same column. Together that is n + 1, **the same number in every column**. With n columns this gives n · (n + 1) cubes. Nowhere did we use that n is 6.

Why? From one column to the next, the first staircase gains a cube and the turned-over one loses a cube. What one gains, the other loses.

**Six pyramids.** How the pieces interlock is hard to see at a glance. In the lab you saw it for n = 3 and n = 5. That the formula is right for every n is shown by a calculation that goes from step to step. For n = 1 it is right: 1 · 2 · 3 ÷ 6 = 1. Now suppose it holds up to n − 1, and add the next layer of n² cubes:

(n − 1) · n · (2n − 1) ÷ 6 + n²
= n · (2n² − 3n + 1 + 6n) ÷ 6
= n · (2n² + 3n + 1) ÷ 6
= n · (n + 1) · (2n + 1) ÷ 6

You can check the last line by multiplying out: (n + 1) · (2n + 1) = 2n² + 3n + 1. The result is the formula again, now for n. So it holds for 1, therefore for 2, therefore for 3 and so on. This method is called mathematical induction. Think of a row of dominoes: if the first one falls, and every domino knocks over the next, then all of them fall.`
  },
  formula: {
    intro: {
      de: 'Aus den drei Bauwerken werden drei Summenformeln. Jedes Mal steht links eine lange Summe und rechts eine kurze Rechnung.',
      zh: '三种拼法给出三个求和公式。每个公式左边是一长串加法，右边是一个简短的算式。',
      en: 'The three constructions give three sum formulas. Each time there is a long sum on the left and a short calculation on the right.'
    },
    eq: { de: '1 + 3 + … + (2n − 1) = n²    1 + 2 + … + n = n · (n + 1) / 2    1² + 2² + … + n² = n · (n + 1) · (2n + 1) / 6', zh: '1 + 3 + … + (2n − 1) = n²    1 + 2 + … + n = n · (n + 1) / 2    1² + 2² + … + n² = n · (n + 1) · (2n + 1) / 6', en: '1 + 3 + … + (2n − 1) = n²    1 + 2 + … + n = n · (n + 1) / 2    1² + 2² + … + n² = n · (n + 1) · (2n + 1) / 6' },
    read: {
      de: '„Die ersten n ungeraden Zahlen ergeben n Quadrat.“ „Die Zahlen bis n ergeben n mal Klammer n plus eins, durch zwei.“ „Die Quadrate bis n ergeben n mal Klammer n plus eins mal Klammer zwei n plus eins, durch sechs.“',
      zh: '“前 n 个奇数的和等于 n 的平方。”“到 n 为止的整数之和等于 n 乘以括号 n 加一，再除以二。”“到 n 为止的平方和等于 n 乘以括号 n 加一，再乘以括号二 n 加一，最后除以六。”',
      en: '“The first n odd numbers add up to n squared.” “The numbers up to n add up to n times, bracket, n plus one, over two.” “The squares up to n add up to n times, bracket, n plus one, times, bracket, two n plus one, over six.”'
    },
    symbols: [
      ['n', { de: 'Anzahl der Summanden (eine natürliche Zahl ab 1)', zh: '加数的个数（从 1 起的自然数）', en: 'number of terms (a natural number from 1 on)' }],
      ['2n − 1', { de: 'die n-te ungerade Zahl, also der letzte Summand der ersten Formel', zh: '第 n 个奇数，也就是第一个公式中的最后一个加数', en: 'the n-th odd number, that is, the last term in the first formula' }],
      ['…', { de: 'nach demselben Muster weiter', zh: '按同样的规律继续', en: 'continue in the same pattern' }]
    ],
    example: {
      de: 'Die Treppe aus dem Labor, n = 6: 6 · 7 : 2 = 21. Die große Pyramide, n = 5: 5 · 6 · 11 : 6 = 55. Probe: 1 + 4 + 9 + 16 + 25 = 55.',
      zh: '实验室里的台阶，n = 6：6 · 7 ÷ 2 = 21。大金字塔，n = 5：5 · 6 · 11 ÷ 6 = 55。验算：1 + 4 + 9 + 16 + 25 = 55。',
      en: 'The staircase from the lab, n = 6: 6 · 7 ÷ 2 = 21. The large pyramid, n = 5: 5 · 6 · 11 ÷ 6 = 55. Check: 1 + 4 + 9 + 16 + 25 = 55.'
    },
    deeper: {
      de: 'Die erste Formel folgt auch aus der zweiten. Jede ungerade Zahl ist 2k − 1. Addiert man sie für k von 1 bis n, erhält man zweimal die Summe 1 + … + n und zieht n-mal die 1 ab: n · (n + 1) − n = n². Zwei ganz verschiedene Wege, dasselbe Ergebnis.',
      zh: '第一个公式也可以由第二个推出。每个奇数都可以写成 2k − 1。k 从 1 取到 n 全部相加，就得到两倍的 1 + … + n，再减去 n 个 1：n · (n + 1) − n = n²。两条完全不同的路，结果相同。',
      en: 'The first formula also follows from the second. Every odd number is 2k − 1. Adding these for k from 1 to n gives twice the sum 1 + … + n, minus n times 1: n · (n + 1) − n = n². Two quite different routes, the same result.'
    }
  },
  mistakes: [
    {
      claim: { de: '„1 + 3 + 5 + 7 = 7², denn bei 7 höre ich auf.“', zh: '“加到 7 为止，所以 1 + 3 + 5 + 7 = 7²。”', en: '“1 + 3 + 5 + 7 = 7², because I stop at 7.”' },
      fix: { de: 'n ist die **Anzahl** der Summanden, nicht der letzte. Hier sind es 4 Zahlen, also 4² = 16. Aus dem letzten Summanden bekommst du n so: (7 + 1) : 2 = 4.', zh: 'n 是加数的**个数**，不是最后一个加数。这里有 4 个数，所以是 4² = 16。由最后一个加数可以这样求 n：(7 + 1) ÷ 2 = 4。', en: 'n is the **number** of terms, not the last one. Here there are 4 numbers, so 4² = 16. From the last term you get n like this: (7 + 1) ÷ 2 = 4.' }
    },
    {
      claim: { de: '„Eine Treppe ist ein halbes Quadrat, also ist 1 + … + n = n² : 2.“', zh: '“台阶是半个正方形，所以 1 + … + n = n² ÷ 2。”', en: '“A staircase is half a square, so 1 + … + n = n² ÷ 2.”' },
      fix: { de: 'Für n = 6 ergäbe das 18 statt 21. Die Stufen ragen über die schräge Linie hinaus. Zwei Treppen bilden ein Rechteck n × (n + 1), kein Quadrat.', zh: '当 n = 6 时，这样算得 18，而不是 21。台阶的锯齿超出了对角线。两个台阶拼成的是 n × (n + 1) 的长方形，不是正方形。', en: 'For n = 6 that would give 18 instead of 21. The steps stick out beyond the slanted line. Two staircases form an n × (n + 1) rectangle, not a square.' }
    },
    {
      claim: { de: '„Die Formel passt für n = 3 und n = 5, damit ist sie bewiesen.“', zh: '“公式对 n = 3 和 n = 5 都对，这就算证明了。”', en: '“The formula fits for n = 3 and n = 5, so it is proved.”' },
      fix: { de: 'Beispiele können eine Vermutung stützen, decken aber nicht alle n ab. Dafür braucht man eine Begründung, die für jedes n gilt, etwa den Schritt von n − 1 zu n.', zh: '例子能支持一个猜想，但不能涵盖所有的 n。需要一个对任意 n 都成立的理由，例如从 n − 1 到 n 的那一步。', en: 'Examples can support a guess but do not cover all n. You need a reason that works for every n, such as the step from n − 1 to n.' }
    },
    {
      claim: { de: '„Von 1 bis 100 gibt es 100 Paare mit der Summe 101.“', zh: '“从 1 到 100 有 100 对和为 101 的数。”', en: '“From 1 to 100 there are 100 pairs adding up to 101.”' },
      fix: { de: 'Jedes Paar verbraucht zwei Zahlen, also sind es nur 50 Paare: 50 · 101 = 5050. 100 · 101 zählt jede Zahl doppelt, wie zwei Treppen.', zh: '每一对用掉两个数，所以只有 50 对：50 · 101 = 5050。100 · 101 把每个数算了两次，就像两个台阶。', en: 'Each pair uses two numbers, so there are only 50 pairs: 50 · 101 = 5050. 100 · 101 counts every number twice, like two staircases.' }
    }
  ],
  life: {
    de: `Wenn sich in einer Gruppe jeder mit jedem genau einmal die Hand gibt, zählst du eine [[dreieckszahl|Dreieckszahl]]. Bei 7 Personen begrüßt die erste 6 andere, die zweite noch 5 neue und so weiter: 6 + 5 + 4 + 3 + 2 + 1 = 21. Auch beim Bowling stehen die 10 Kegel als Dreieck: 1 + 2 + 3 + 4. Stapelt man Kugeln zu einer Pyramide mit quadratischer Grundfläche, liegen in den Schichten Quadratzahlen. Bei 5 Schichten sind es 55 Kugeln.

Solche Formeln sparen Arbeit. Legt jemand in der ersten Woche 1 € zurück, in der zweiten 2 €, in der dritten 3 € und so weiter, dann sind nach 52 Wochen 52 · 53 : 2 = 1378 € beisammen. Auch ein Computerprogramm kann so mit einer einzigen Rechnung auskommen, statt 52 Zahlen einzeln zu addieren.

In der nächsten Lektion „Warum die Kreisfläche πr² ist“ hilft derselbe Trick noch einmal: Man ordnet Teile um, bis eine Form entsteht, deren Fläche man kennt.`,
    zh: `如果一群人中每两个人恰好握一次手，握手总次数就是一个[[dreieckszahl|三角形数]]。7 个人时，第一个人和另外 6 人握手，第二个人再和 5 个新的人握手，依此类推：6 + 5 + 4 + 3 + 2 + 1 = 21。保龄球的 10 个球瓶也排成三角形：1 + 2 + 3 + 4。把球堆成底面为正方形的金字塔，每一层的球数都是平方数。堆 5 层一共是 55 个球。

这类公式能省很多工夫。如果有人第一周存 1 欧元，第二周存 2 欧元，第三周存 3 欧元，依此类推，52 周后一共有 52 · 53 ÷ 2 = 1378 欧元。计算机程序同样可以只做一次计算，而不用把 52 个数一个个相加。

下一课“圆面积为什么是 πr²”会再次用到同样的诀窍：重新摆放各个部分，直到拼出一个面积已知的形状。`,
    en: `If everyone in a group shakes hands with everyone else exactly once, you are counting a [[dreieckszahl|triangular number]]. With 7 people the first greets 6 others, the second 5 new ones and so on: 6 + 5 + 4 + 3 + 2 + 1 = 21. In bowling, too, the 10 pins stand in a triangle: 1 + 2 + 3 + 4. If you stack balls into a pyramid with a square base, the layers hold square numbers. With 5 layers that makes 55 balls.

Such formulas save work. If someone puts aside 1 € in the first week, 2 € in the second, 3 € in the third and so on, then after 52 weeks there are 52 · 53 ÷ 2 = 1378 € altogether. A computer program, too, can manage with a single calculation instead of adding 52 numbers one by one.

The next lesson, “Why the area of a circle is πr²”, uses the same trick once more: you rearrange pieces until they form a shape whose area you know.`
  },
  quiz: [
    {
      q: { de: 'Wie groß ist die Summe aller ungeraden Zahlen von 1 bis 29?', zh: '从 1 到 29 的所有奇数之和是多少？', en: 'What is the sum of all odd numbers from 1 to 29?' },
      options: [{ de: '225', zh: '225', en: '225' }, { de: '841', zh: '841', en: '841' }, { de: '435', zh: '435', en: '435' }],
      answer: 0,
      explain: { de: 'Es sind (29 + 1) : 2 = 15 Summanden, also 15² = 225.', zh: '共有 (29 + 1) ÷ 2 = 15 个加数，所以和为 15² = 225。', en: 'There are (29 + 1) ÷ 2 = 15 terms, so the sum is 15² = 225.' }
    },
    {
      q: { de: 'Wie groß ist 1 + 2 + 3 + … + 40?', zh: '1 + 2 + 3 + … + 40 等于多少？', en: 'What is 1 + 2 + 3 + … + 40?' },
      options: [{ de: '820', zh: '820', en: '820' }, { de: '800', zh: '800', en: '800' }, { de: '1640', zh: '1640', en: '1640' }],
      answer: 0,
      explain: { de: '40 · 41 : 2 = 820. Die 1640 wären zwei Treppen.', zh: '40 · 41 ÷ 2 = 820。1640 是两个台阶的总数。', en: '40 · 41 ÷ 2 = 820. 1640 would be two staircases.' }
    },
    {
      q: { de: 'Eine Kugelpyramide mit quadratischer Grundfläche hat 6 Schichten: 1, 4, 9, … Kugeln. Wie viele Kugeln sind es zusammen?', zh: '一个底面为正方形的球堆金字塔有 6 层，各层有 1、4、9……个球。一共有多少个球？', en: 'A pyramid of balls with a square base has 6 layers with 1, 4, 9, … balls. How many balls are there altogether?' },
      options: [{ de: '91', zh: '91', en: '91' }, { de: '441', zh: '441', en: '441' }, { de: '546', zh: '546', en: '546' }],
      answer: 0,
      explain: { de: '6 · 7 · 13 : 6 = 91. 546 wären sechs solche Pyramiden, 441 ist 21².', zh: '6 · 7 · 13 ÷ 6 = 91。546 是六座这样的金字塔的总数，441 是 21²。', en: '6 · 7 · 13 ÷ 6 = 91. 546 would be six such pyramids, and 441 is 21².' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 1 + 3 + 5 + 7, note: 'four angles' },
    { v: 42, calc: () => 6 * 7, note: 'two staircases n = 6' },
    { v: 21, calc: () => 6 * 7 / 2, note: 'one staircase' },
    { v: 10100, calc: () => 100 * 101, note: 'two staircases n = 100' },
    { v: 5050, calc: () => 100 * 101 / 2, note: 'Gauss' },
    { v: 101, calc: () => 100 + 1, note: 'pair sum' },
    { v: 50, calc: () => 100 / 2, note: 'pairs' },
    { v: 14, calc: () => 1 + 4 + 9, note: 'pyramid n = 3' },
    { v: 84, calc: () => 3 * 4 * 7, note: 'cuboid n = 3' },
    { v: 55, calc: () => 1 + 4 + 9 + 16 + 25, note: 'pyramid n = 5' },
    { v: 11, calc: () => 2 * 5 + 1, note: 'cuboid edge n = 5' },
    { v: 330, calc: () => 5 * 6 * 11, note: 'cuboid n = 5' },
    { v: 7, calc: () => 2 * 3 + 1, note: 'cuboid edge n = 3' },
    { v: 18, calc: () => 6 * 6 / 2, note: 'wrong half square' },
    { v: 4, calc: () => (7 + 1) / 2, note: 'count from last term' },
    { v: 9, calc: () => 3 * 3, note: 'square layer' },
    { v: 25, calc: () => 5 * 5, note: 'square layer' },
    { v: 225, calc: () => ((29 + 1) / 2) ** 2, note: 'quiz odd' },
    { v: 15, calc: () => (29 + 1) / 2, note: 'quiz term count' },
    { v: 820, calc: () => 40 * 41 / 2, note: 'quiz gauss' },
    { v: 1640, calc: () => 40 * 41, note: 'quiz two staircases' },
    { v: 91, calc: () => 6 * 7 * 13 / 6, note: 'quiz pyramid' },
    { v: 546, calc: () => 6 * 7 * 13, note: 'six pyramids' },
    { v: 1378, calc: () => 52 * 53 / 2, note: 'weekly saving' },
    { v: 100, calc: () => 100, note: 'upper end of the Gauss sum' },
    { v: 29, calc: () => 2 * 15 - 1, note: 'quiz last odd number' },
    { v: 40, calc: () => 40, note: 'quiz upper end' },
    { v: 41, calc: () => 40 + 1, note: 'quiz n + 1' },
    { v: 800, calc: () => 40 * 40 / 2, note: 'distractor' },
    { v: 13, calc: () => 2 * 6 + 1, note: 'quiz 2n + 1' },
    { v: 441, calc: () => 21 ** 2, note: 'distractor' },
    { v: 52, calc: () => 52, note: 'weeks' },
    { v: 53, calc: () => 52 + 1, note: 'weeks + 1' },
    { v: 841, calc: () => 29 ** 2, note: 'distractor' },
    { v: 435, calc: () => 29 * 30 / 2, note: 'distractor' }
  ]
});
