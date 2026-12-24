/* I-D01 · Wissen: Löcher zählen / 数洞 / Counting holes */
Lab.deep({
  id: 'I-D01',
  lead: {
    de: 'Zerlege eine geschlossene Fläche, die aus einem Stück ist und innen und außen hat, in Flächenstücke ohne Löcher und zähle Ecken V, Kanten E und Flächen F. Die Zahl χ = V − E + F, die [[eulercharakteristik|Euler-Charakteristik]], hängt nicht davon ab, wie du zerlegst. Sie verrät aber, wie viele Löcher g die Fläche hat: **χ = 2 − 2g**.',
    zh: '把一个连成一体、有内外之分的封闭曲面分割成许多不带洞的小面，数一数顶点数 V、棱数 E 和面数 F。数 χ = V − E + F 叫做[[eulercharakteristik|欧拉示性数]]，它与分割的方式无关，却能告诉你曲面有几个洞 g：**χ = 2 − 2g**。',
    en: 'Cut a closed surface that is in one piece and has an inside and an outside into pieces without holes, and count the vertices V, edges E and faces F. The number χ = V − E + F, the [[eulercharakteristik|Euler characteristic]], does not depend on how you cut. It does tell you how many holes g the surface has: **χ = 2 − 2g**.'
  },
  seen: {
    de: `Zuerst hast du eine Platte aus 3 Würfeln gesehen, ihre Oberfläche in Quadrate zerlegt. Gezählt wird nur die Oberfläche, nicht das Innere: V = 16 Ecken, E = 28 Kanten, F = 14 Flächen, also V − E + F = 2.

Dann hast du mit dem Regler **Feinheit des Netzes** jedes Quadrat in 2 × 2 und in 3 × 3 kleine Quadrate geteilt. Bei Stufe 2 waren es 58 − 112 + 56, bei Stufe 3 schon 128 − 252 + 126. Die einzelnen Zahlen wachsen stark, das Ergebnis bleibt 2.

Danach bekam die Platte Löcher, die ganz hindurchgehen. Mit einem Loch und grobem Netz waren es 32 − 64 + 32 = 0, mit Stufe 2 ebenso: 128 − 256 + 128 = 0. Mit zwei und drei Löchern ging es weiter. Bei grobem Netz zeigt das Labor:

<table><tr><th>g</th><th>Würfel</th><th>V</th><th>E</th><th>F</th><th>χ</th></tr><tr><td>0</td><td>3</td><td>16</td><td>28</td><td>14</td><td>2</td></tr><tr><td>1</td><td>8</td><td>32</td><td>64</td><td>32</td><td>0</td></tr><tr><td>2</td><td>13</td><td>48</td><td>100</td><td>50</td><td>−2</td></tr><tr><td>3</td><td>18</td><td>64</td><td>136</td><td>68</td><td>−4</td></tr></table>

Von Zeile zu Zeile sinkt χ immer um genau 2. Im Diagramm zeigen drei Balken V, E und F: Ihre Länge richtet sich nach der größten Zahl, deshalb wachsen beim Verfeinern vor allem die Zahlen daneben. Das Ergebnis der Rechnung darunter ändert sich nur, wenn du die Zahl der Löcher änderst.

Auffällig ist auch, dass E immer die größte der drei Zahlen ist. Trotzdem heben sich die großen Werte fast vollständig auf: Am Ende bleibt nur eine kleine ganze Zahl übrig, die allein von den Löchern abhängt. Darauf kommt es an: Nicht die Größe der Zahlen zählt, sondern ihre Bilanz.`,
    zh: `起初你看到由 3 个立方体组成的一块板，它的表面被分成正方形。数的只是表面，不包括内部：V = 16 个顶点，E = 28 条棱，F = 14 个面，所以 V − E + F = 2。

然后你用**网格细分程度**滑块把每个正方形分成 2 × 2 和 3 × 3 个小正方形。第 2 级是 58 − 112 + 56，第 3 级已是 128 − 252 + 126。单个数目增长很快，结果仍是 2。

接着板上开了贯穿的洞。一个洞、粗网格时是 32 − 64 + 32 = 0，第 2 级也一样：128 − 256 + 128 = 0。之后是两个洞和三个洞。在粗网格下，实验室显示：

<table><tr><th>g</th><th>立方体数</th><th>V</th><th>E</th><th>F</th><th>χ</th></tr><tr><td>0</td><td>3</td><td>16</td><td>28</td><td>14</td><td>2</td></tr><tr><td>1</td><td>8</td><td>32</td><td>64</td><td>32</td><td>0</td></tr><tr><td>2</td><td>13</td><td>48</td><td>100</td><td>50</td><td>−2</td></tr><tr><td>3</td><td>18</td><td>64</td><td>136</td><td>68</td><td>−4</td></tr></table>

每往下一行，χ 都恰好减少 2。图表里三根柱子表示 V、E、F：柱长按三者中最大的数来缩放，所以细分时明显增大的是柱子旁边的数字。下面算式的结果只有在洞数改变时才会变。

还可以注意到，E 总是三个数中最大的。尽管如此，这些大数几乎完全抵消：最后只剩下一个很小的整数，它只取决于洞的个数。关键不在于数有多大，而在于它们的收支结果。`,
    en: `First you saw a slab made of 3 cubes, its surface cut into squares. Only the surface is counted, not the inside: V = 16 vertices, E = 28 edges, F = 14 faces, so V − E + F = 2.

Then you used the slider **Fineness of the mesh** to divide every square into 2 × 2 and into 3 × 3 small squares. At level 2 it was 58 − 112 + 56, at level 3 already 128 − 252 + 126. The single numbers grow a lot, the result stays 2.

After that the slab got holes going right through it. With one hole and the coarse mesh it was 32 − 64 + 32 = 0, and at level 2 too: 128 − 256 + 128 = 0. Then came two and three holes. With the coarse mesh the lab shows:

<table><tr><th>g</th><th>cubes</th><th>V</th><th>E</th><th>F</th><th>χ</th></tr><tr><td>0</td><td>3</td><td>16</td><td>28</td><td>14</td><td>2</td></tr><tr><td>1</td><td>8</td><td>32</td><td>64</td><td>32</td><td>0</td></tr><tr><td>2</td><td>13</td><td>48</td><td>100</td><td>50</td><td>−2</td></tr><tr><td>3</td><td>18</td><td>64</td><td>136</td><td>68</td><td>−4</td></tr></table>

From one row to the next χ always drops by exactly 2. In the diagram three bars show V, E and F. Their length is scaled to the largest number, so when you refine the mesh it is mainly the numbers beside them that grow. The result of the calculation below changes only when you change the number of holes.

Notice also that E is always the largest of the three numbers. Still, the large values cancel almost completely: what remains is a small whole number that depends only on the holes. What matters is not how big the numbers are but their balance.`
  },
  why: {
    de: `**1. Warum das Verfeinern nichts ändert.** Jedes feinere Netz entsteht aus kleinen Schritten. Setzt du eine neue Ecke mitten auf eine Kante, wird aus einer Kante zwei: V und E wachsen je um 1, und in V − E + F hebt sich das auf. Ziehst du eine neue Kante quer durch ein Flächenstück, von Ecke zu Ecke, wachsen E und F je um 1. Auch das hebt sich auf. Es ist wie beim Geldwechseln: Die Zahl der Münzen ändert sich, der Betrag nicht.

**2. Warum ohne Loch immer 2 herauskommt.** Eine Fläche ohne Loch kann man sich zu einer Kugel verformt denken; die Anzahlen bleiben dabei gleich. Wähle nun Kanten aus, die alle Ecken verbinden, ohne je einen Kreis zu schließen. So ein „Baum“ mit V Ecken hat genau V − 1 Kanten, denn jede neue Kante erreicht eine neue Ecke.

Jetzt kommen die übrigen Kanten. Baue über jede von ihnen eine Brücke von der einen Fläche zur Nachbarfläche. Diese Brücken erreichen alle F Flächen, weil der Baum die Kugel nicht zerschneidet. Sie bilden auch keinen Kreis: Ein geschlossener Rundweg würde auf der Kugel Ecken voneinander trennen, und der Baum müsste ihn kreuzen. Also bilden auch die Brücken einen Baum, mit F − 1 Stück. Zusammen:

E = (V − 1) + (F − 1), also **V − E + F = 2**.

Beim Würfel: 7 Kanten im Baum, 5 Brücken, zusammen 12 Kanten.

**3. Warum jedes Loch 2 kostet.** Aus einer Kugel macht man eine Fläche mit Loch, indem man einen Henkel ansetzt. Entferne zwei quadratische Flächen, die sich nicht berühren: F sinkt um 2. Verbinde die beiden Ränder mit einem Schlauch aus 4 neuen Kanten und 4 neuen Flächen. Neue Ecken braucht man nicht. Insgesamt wächst E um 4 und F um 2, also sinkt χ um 2. Nach g Henkeln bleibt 2 − 2g. In der Topologie beweist man, dass jede geschlossene, zusammenhängende Fläche mit innen und außen so gebaut werden kann: als Kugel mit Henkeln. Die Zahl g heißt [[geschlecht_flaeche|Geschlecht]].`,
    zh: `**1. 为什么细分不改变结果。** 任何更细的网格都可以由一个个小步骤得到。在一条棱的中间添一个新顶点，一条棱变成两条：V 和 E 各增加 1，在 V − E + F 里正好抵消。在一个面上从顶点到顶点画一条新棱，E 和 F 各增加 1，同样抵消。这好比换零钱：硬币的个数变了，总金额不变。

**2. 为什么没有洞时总得 2。** 没有洞的曲面可以想象成能变形为球面，变形时各种数目不变。现在挑出一些棱，让它们连起所有顶点，但绝不围成圈。这样一棵有 V 个顶点的“树”恰好有 V − 1 条棱，因为每加一条棱就到达一个新顶点。

再看剩下的棱。跨过每一条剩下的棱，从一个面向相邻的面架一座桥。这些桥能到达全部 F 个面，因为树不会把球面割开。它们也不会围成圈：一条闭合的环路会把球面上的顶点分隔开，树就必须穿过它。所以桥也构成一棵树，共 F − 1 座。合起来：

E = (V − 1) + (F − 1)，即 **V − E + F = 2**。

以立方体为例：树里有 7 条棱，桥有 5 座，合计 12 条棱。

**3. 为什么每个洞减 2。** 给球面装一个环柄，就得到带一个洞的曲面。去掉两个互不接触的正方形面：F 减少 2。用一根管子连接两个边界，管子由 4 条新棱和 4 个新面组成，不需要新顶点。总共 E 增加 4，F 增加 2，所以 χ 减少 2。装上 g 个环柄后得到 2 − 2g。拓扑学中可以证明：每个封闭、连通、有内外之分的曲面都能这样做出来，即带环柄的球面。数 g 叫做[[geschlecht_flaeche|亏格]]。`,
    en: `**1. Why refining changes nothing.** Every finer mesh is built from small steps. Put a new vertex in the middle of an edge, and one edge becomes two: V and E each grow by 1, and in V − E + F this cancels. Draw a new edge across a face, from vertex to vertex, and E and F each grow by 1. This cancels too. It is like changing money: the number of coins changes, the amount does not.

**2. Why without holes you always get 2.** A surface without holes can be thought of as deformed into a sphere; the counts stay the same. Now pick edges that connect all vertices without ever closing a loop. Such a "tree" with V vertices has exactly V − 1 edges, because every new edge reaches one new vertex.

Now take the remaining edges. Across each of them build a bridge from one face to the neighbouring face. These bridges reach all F faces, because the tree does not cut the sphere apart. They do not form a loop either: a closed round trip would separate vertices on the sphere from each other, and the tree would have to cross it. So the bridges form a tree too, with F − 1 of them. Together:

E = (V − 1) + (F − 1), so **V − E + F = 2**.

For the cube: 7 edges in the tree, 5 bridges, 12 edges altogether.

**3. Why each hole costs 2.** You turn a sphere into a surface with a hole by attaching a handle. Remove two square faces that do not touch: F drops by 2. Join the two rims with a tube made of 4 new edges and 4 new faces. No new vertices are needed. In total E grows by 4 and F by 2, so χ drops by 2. After g handles you have 2 − 2g. In topology one proves that every closed, connected surface with an inside and an outside can be built like this: as a sphere with handles. The number g is called the [[geschlecht_flaeche|genus]].`
  },
  formula: {
    intro: {
      de: 'Für eine geschlossene, zusammenhängende Fläche mit zwei Seiten (innen und außen), zerlegt in Flächenstücke ohne Löcher, gilt:',
      zh: '对于一个封闭、连通、有两面（内外之分）的曲面，当它被分割成不带洞的小面时，有：',
      en: 'For a closed, connected surface with two sides (inside and outside), cut into pieces without holes:'
    },
    eq: 'χ = V − E + F = 2 − 2g',
    read: {
      de: 'Chi gleich Ecken minus Kanten plus Flächen gleich zwei minus zweimal g.',
      zh: 'χ 等于顶点数减棱数加面数，等于二减两倍的 g。',
      en: 'Chi equals vertices minus edges plus faces equals two minus two g.'
    },
    symbols: [
      ['χ', { de: 'Euler-Charakteristik (reine Zahl ohne Einheit)', zh: '欧拉示性数（无单位的纯数）', en: 'Euler characteristic (a pure number without unit)' }],
      ['V, E, F', { de: 'Anzahl der Ecken, Kanten und Flächen', zh: '顶点、棱、面的个数', en: 'number of vertices, edges and faces' }],
      ['g', { de: 'Geschlecht: die Zahl der Löcher (Henkel)', zh: '亏格：洞（环柄）的个数', en: 'genus: the number of holes (handles)' }]
    ],
    example: {
      de: 'Platte mit drei Löchern, grobes Netz: χ = 64 − 136 + 68 = −4. Aus 2 − 2g = −4 folgt g = 3.',
      zh: '带三个洞的板，粗网格：χ = 64 − 136 + 68 = −4。由 2 − 2g = −4 得 g = 3。',
      en: 'Slab with three holes, coarse mesh: χ = 64 − 136 + 68 = −4. From 2 − 2g = −4 it follows that g = 3.'
    },
    deeper: {
      de: 'Warum ist die Platte mit n × n Teilung immer noch gleich? Hat das grobe Netz V Ecken, E Kanten und F Quadrate, so hat das feine Netz V + (n − 1)E + (n − 1)²F Ecken, nE + 2n(n − 1)F Kanten und n²F Flächen. Beim Zusammenrechnen hebt sich alles weg, was nicht V − E + F ist. Dabei nutzt man nur n² − 2n(n − 1) + (n − 1)² = 1.',
      zh: '为什么细分成 n × n 后结果仍然相同？设粗网格有 V 个顶点、E 条棱、F 个正方形，则细网格有 V + (n − 1)E + (n − 1)²F 个顶点、nE + 2n(n − 1)F 条棱和 n²F 个面。相加减后，除 V − E + F 外的部分全部抵消，只用到 n² − 2n(n − 1) + (n − 1)² = 1。',
      en: 'Why does the n × n subdivision give the same result? If the coarse mesh has V vertices, E edges and F squares, the fine one has V + (n − 1)E + (n − 1)²F vertices, nE + 2n(n − 1)F edges and n²F faces. When you combine them, everything except V − E + F cancels. All you need is n² − 2n(n − 1) + (n − 1)² = 1.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Ecken und Kanten ergeben ein anderes χ.“', zh: '“顶点和棱越多，χ 就越不一样。”', en: '"More vertices and edges give a different χ."' },
      fix: { de: 'V, E und F wachsen zwar, aber V − E + F bleibt gleich: 16 − 28 + 14 und 128 − 252 + 126 ergeben beide 2. χ gehört zur Fläche, nicht zum Netz.', zh: 'V、E、F 确实增大，但 V − E + F 不变：16 − 28 + 14 和 128 − 252 + 126 都等于 2。χ 属于曲面，而不属于网格。', en: 'V, E and F do grow, but V − E + F stays the same: 16 − 28 + 14 and 128 − 252 + 126 both give 2. χ belongs to the surface, not to the mesh.' }
    },
    {
      claim: { de: '„Die Formel klappt mit jeder Art von Flächenstücken.“', zh: '“不管怎样划分面，公式都成立。”', en: '"The formula works with any kind of faces."' },
      fix: { de: 'Kein Flächenstück darf selbst ein Loch haben. Setzt du einen kleinen Würfel mitten auf einen großen, ist die Deckfläche des großen ein Ring. Dann ist V − E + F = 16 − 24 + 11 = 3. Erst wenn du den Ring mit zwei Kanten in zwei einfache Stücke zerschneidest, kommt 2 heraus.', zh: '任何一个面本身都不能带洞。把一个小立方体放在大立方体顶面中央，大立方体的顶面就成了一个环形。这时 V − E + F = 16 − 24 + 11 = 3。只有用两条棱把这个环切成两个简单的面，结果才是 2。', en: 'No face may itself have a hole. Put a small cube in the middle of a large one, and the top face of the large one is a ring. Then V − E + F = 16 − 24 + 11 = 3. Only when you cut the ring into two simple pieces with two edges do you get 2.' }
    },
    {
      claim: { de: '„Tasse und Donut sind verschieden, weil sie verschieden aussehen.“', zh: '“杯子和甜甜圈样子不同，所以它们不同。”', en: '"A mug and a doughnut are different because they look different."' },
      fix: { de: 'Für die [[topologie|Topologie]] zählen keine Längen und Winkel. Eine Tasse mit Henkel lässt sich ohne Reißen und Kleben zu einem Donut verformen. Beide Oberflächen haben g = 1 und χ = 0.', zh: '在[[topologie|拓扑学]]里，长度和角度不起作用。带把手的杯子可以不撕裂、不粘合地变形为甜甜圈。两者的表面都有 g = 1，χ = 0。', en: 'In [[topologie|topology]] lengths and angles do not count. A mug with a handle can be deformed into a doughnut without tearing or gluing. Both surfaces have g = 1 and χ = 0.' }
    },
    {
      claim: { de: '„Aus χ kennt man jede Fläche.“', zh: '“知道了 χ，就知道是什么曲面。”', en: '"χ tells you which surface it is."' },
      fix: { de: 'Das gilt nur für geschlossene, zusammenhängende Flächen mit zwei Seiten. Es gibt auch [[nicht_orientierbar|nicht orientierbare]] Flächen: Die [[kleinsche_flasche|Kleinsche Flasche]] hat χ = 0 wie der [[torus|Torus]] und ist trotzdem etwas anderes.', zh: '这只对封闭、连通且有两面的曲面成立。还有[[nicht_orientierbar|不可定向]]的曲面：[[kleinsche_flasche|克莱因瓶]]的 χ = 0，和[[torus|环面]]一样，却是另一种曲面。', en: 'This holds only for closed, connected surfaces with two sides. There are also [[nicht_orientierbar|non-orientable]] surfaces: the [[kleinsche_flasche|Klein bottle]] has χ = 0 like the [[torus]] and is still something else.' }
    }
  ],
  life: {
    de: `Der klassische Fußball besteht aus 12 Fünfecken und 20 Sechsecken. Er hat 60 Ecken, 90 Kanten und 32 Flächen: 60 − 90 + 32 = 2, wie es für eine Fläche ohne Loch sein muss.

In der Computergrafik bestehen Figuren aus Netzen von vielen kleinen Vielecken. Weiß man, dass ein Netz geschlossen und zusammenhängend ist und innen und außen hat, liefert das Zählen sofort die Zahl der Löcher: g = (2 − χ) : 2. So kann ein Programm merken, wenn ungewollt ein winziger Tunnel entstanden ist. Eine Brezel mit ihren drei Löchern hat χ = −4.

In der nächsten Lektion, **Die Kleinsche Flasche**, lernst du eine geschlossene Fläche kennen, bei der man innen und außen nicht mehr unterscheiden kann.`,
    zh: `经典足球由 12 个五边形和 20 个六边形组成。它有 60 个顶点、90 条棱和 32 个面：60 − 90 + 32 = 2，正是无洞曲面应有的值。

在计算机图形学里，形体由许多小多边形构成的网格表示。如果知道一个网格是封闭、连通且有内外之分的，数一数就立刻得到洞数：g = (2 − χ) ÷ 2。这样程序就能发现无意中产生的微小通道。有三个洞的德式扭结面包（Brezel），它的表面 χ = −4。

下一课**克莱因瓶**里，你会认识一个分不出内外的封闭曲面。`,
    en: `The classic football is made of 12 pentagons and 20 hexagons. It has 60 vertices, 90 edges and 32 faces: 60 − 90 + 32 = 2, just as it must be for a surface without holes.

In computer graphics, figures are meshes of many small polygons. If you know that a mesh is closed and connected and has an inside and an outside, counting gives the number of holes at once: g = (2 − χ) ÷ 2. So a program can notice if a tiny tunnel has appeared by mistake. A pretzel with its three holes has χ = −4.

In the next chapter, **The Klein bottle**, you will meet a closed surface where inside and outside can no longer be told apart.`
  },
  quiz: [
    {
      q: { de: 'Ein geschlossenes, zusammenhängendes Netz aus Dreiecken auf einer Fläche mit innen und außen hat V = 100, E = 300, F = 200. Wie viele Löcher hat die Fläche?', zh: '一个有内外之分的曲面上，封闭连通的三角形网格有 V = 100、E = 300、F = 200。曲面有几个洞？', en: 'A closed, connected triangle mesh on a surface with an inside and an outside has V = 100, E = 300, F = 200. How many holes does the surface have?' },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '0', zh: '0', en: '0' }, { de: '2', zh: '2', en: '2' }],
      answer: 0,
      explain: { de: 'χ = 100 − 300 + 200 = 0, und aus 2 − 2g = 0 folgt g = 1.', zh: 'χ = 100 − 300 + 200 = 0，由 2 − 2g = 0 得 g = 1。', en: 'χ = 100 − 300 + 200 = 0, and from 2 − 2g = 0 it follows that g = 1.' }
    },
    {
      q: { de: 'Beim Würfel setzt du in die Mitte einer Seitenfläche eine neue Ecke und verbindest sie mit den vier Ecken dieser Fläche. Was ist danach V − E + F?', zh: '在立方体一个面的中心添一个新顶点，并与该面的四个顶点相连。之后 V − E + F 是多少？', en: 'On a cube you put a new vertex in the middle of one face and connect it to the four corners of that face. What is V − E + F afterwards?' },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '1', zh: '1', en: '1' }],
      answer: 0,
      explain: { de: 'V wächst um 1, E um 4 und F um 3 (aus einer Fläche werden vier). 1 − 4 + 3 = 0, also bleibt 2.', zh: 'V 增加 1，E 增加 4，F 增加 3（一个面变成四个）。1 − 4 + 3 = 0，所以仍是 2。', en: 'V grows by 1, E by 4 and F by 3 (one face becomes four). 1 − 4 + 3 = 0, so it stays 2.' }
    },
    {
      q: { de: 'Welche Euler-Charakteristik hat eine geschlossene, zusammenhängende Fläche mit innen und außen und 5 Löchern?', zh: '一个连通、有内外之分、带 5 个洞的封闭曲面，欧拉示性数是多少？', en: 'What is the Euler characteristic of a closed, connected surface with an inside and an outside and 5 holes?' },
      options: [{ de: '−8', zh: '−8', en: '−8' }, { de: '−10', zh: '−10', en: '−10' }, { de: '−3', zh: '−3', en: '−3' }],
      answer: 0,
      explain: { de: 'χ = 2 − 2 · 5 = −8. Jedes Loch nimmt 2 weg, ausgehend von 2 bei der Kugel.', zh: 'χ = 2 − 2 · 5 = −8。从球面的 2 出发，每个洞减去 2。', en: 'χ = 2 − 2 · 5 = −8. Starting from 2 for the sphere, each hole takes away 2.' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 16 * (0 + 1), note: 'V, g=0, n=1' }, { v: 28, calc: () => 2 * 14, note: 'E, g=0, n=1' }, { v: 14, calc: () => 3 * 6 - 2 * 2, note: 'F, g=0, n=1' },
    { v: 58, calc: () => 16 + 28 + 14, note: 'V, g=0, n=2' }, { v: 112, calc: () => 2 * 28 + 4 * 14, note: 'E, g=0, n=2' }, { v: 56, calc: () => 4 * 14, note: 'F, g=0, n=2' },
    { v: 128, calc: () => 16 + 2 * 28 + 4 * 14, note: 'V, g=0, n=3' }, { v: 252, calc: () => 3 * 28 + 12 * 14, note: 'E, g=0, n=3' }, { v: 126, calc: () => 9 * 14, note: 'F, g=0, n=3' },
    { v: 32, calc: () => 14 + 18 * 1, note: 'F (= V), g=1, n=1' }, { v: 64, calc: () => 2 * (14 + 18 * 1), note: 'E, g=1, n=1; V, g=3' },
    { v: 128, calc: () => 32 + 64 + 32, note: 'V and F, g=1, n=2' }, { v: 256, calc: () => 2 * 64 + 4 * 32, note: 'E, g=1, n=2' },
    { v: 48, calc: () => 16 * (2 + 1), note: 'V, g=2' }, { v: 100, calc: () => 2 * (14 + 18 * 2), note: 'E, g=2' }, { v: 50, calc: () => 14 + 18 * 2, note: 'F, g=2' },
    { v: 136, calc: () => 2 * (14 + 18 * 3), note: 'E, g=3' }, { v: 68, calc: () => 14 + 18 * 3, note: 'F, g=3' },
    { v: 8, calc: () => 3 * 3 - 1, note: 'cubes, g=1' }, { v: 13, calc: () => 5 * 3 - 2, note: 'cubes, g=2' }, { v: 18, calc: () => 7 * 3 - 3, note: 'cubes, g=3' },
    { v: 24, calc: () => 12 + 12, note: 'E, small cube on large cube' }, { v: 11, calc: () => 6 + 5, note: 'F, small cube on large cube' },
    { v: 20, calc: () => 20, note: 'hexagons on a football' }, { v: 300, calc: () => 3 * 200 / 2, note: 'quiz given E' }, { v: 200, calc: () => 200, note: 'quiz given F' },
    { v: 60, calc: () => (12 * 5 + 20 * 6) / 3, note: 'V football' }, { v: 90, calc: () => (12 * 5 + 20 * 6) / 2, note: 'E football' }, { v: 32, calc: () => 12 + 20, note: 'F football' }
  ]
});
