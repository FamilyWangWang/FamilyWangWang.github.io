/* G-C08 · Wissen: Die fünf platonischen Körper / 五种正多面体 / The five Platonic solids */
Lab.deep({
  id: 'G-C08',
  lead: {
    de: 'Bei einem [[platonisch|platonischen Körper]] sind alle Flächen gleiche regelmäßige Vielecke, und an jeder [[ecke]] treffen gleich viele zusammen. Obwohl es unendlich viele regelmäßige Vielecke gibt, gibt es nur **fünf** solche Körper ohne Dellen. Der Grund steckt in den Winkeln an einer einzigen Ecke.',
    zh: '[[platonisch]]的所有面都是相同的正多边形，每个[[ecke]]处汇聚的面数也相同。正多边形虽然有无穷多种，这样的没有凹陷的立体却只有**五种**。原因就藏在一个顶点处的角里。',
    en: 'In a [[platonisch]] all faces are equal regular polygons, and the same number of them meets at every [[ecke]]. Although there are infinitely many regular polygons, there are only **five** such solids without dents. The reason lies in the angles at a single corner.'
  },
  seen: {
    de: `Am Anfang stand der Würfel als Beispiel: Alle seine Flächen sind Quadrate, und an jeder Ecke treffen 3 zusammen. Dann hast du eine einzelne Ecke gebaut. Unter **Fläche** wählst du das Vieleck, mit **Flächen an einer Ecke** die Anzahl, und der Regler **Zusammenklappen** faltet die Flächen hoch.

**Dreiecke:** Drei gleichseitige Dreiecke lagen flach um eine Ecke. Die Anzeige meldete 3 · 60° = 180°, also eine Lücke von 180°. Beim Hochklappen wandern die Flächen aufeinander zu, bis die Ränder der Lücke sich berühren. Bei 100 % war die Lücke zu, und das Tetraeder erschien. An ihm siehst du, dass nicht nur diese eine Ecke, sondern jede Ecke genauso aussieht. Mit 4 Dreiecken entstand das Oktaeder, mit 5 das Ikosaeder.

**Deine Vorhersage:** Sechs Dreiecke ergeben 6 · 60° = 360°. Sie liegen flach wie Fliesen, eine Lücke zum Hochklappen gibt es nicht.

**Andere Vielecke:** Danach hast du Quadrate, Fünfecke und Sechsecke ausprobiert. Die Tabelle zeigte für jede Kombination, die du besucht hast, die Winkelsumme: grün mit Lücke, grau flach, rot mit Überlappung. Auch die Flächen im 3D-Bild wechselten die Farbe: blau mit Lücke, grau, wenn sie flach liegen, und rot, wenn sie sich überlappen.

<table><tr><th>an einer Ecke</th><th>Winkelsumme</th><th>Ergebnis</th><th>Ecken / Kanten / Flächen</th></tr><tr><td>3 Dreiecke</td><td>180°</td><td>Tetraeder</td><td>4 / 6 / 4</td></tr><tr><td>4 Dreiecke</td><td>240°</td><td>Oktaeder</td><td>6 / 12 / 8</td></tr><tr><td>5 Dreiecke</td><td>300°</td><td>Ikosaeder</td><td>12 / 30 / 20</td></tr><tr><td>3 Quadrate</td><td>270°</td><td>Würfel</td><td>8 / 12 / 6</td></tr><tr><td>3 Fünfecke</td><td>324°</td><td>Dodekaeder</td><td>20 / 30 / 12</td></tr><tr><td>4 Quadrate oder 3 Sechsecke</td><td>360°</td><td>flach</td><td>–</td></tr><tr><td>4 Fünfecke</td><td>432°</td><td>72° zu viel</td><td>–</td></tr></table>`,
    zh: `开头以正方体为例：它的面都是正方形，每个顶点处汇聚 3 个。然后你搭了单独的一个顶点。在**面**里选多边形，用**一个顶点处的面数**选个数，滑块**折起来**把面向上折。

**三角形：** 三个等边三角形平放在一个顶点周围。显示为 3 × 60° = 180°，即缺口 180°。向上折时，各个面互相靠拢，直到缺口两边碰在一起。滑到 100 % 时缺口合上，出现正四面体。在它上面可以看到，不只是这个顶点，每个顶点看起来都一样。用 4 个三角形得到正八面体，用 5 个得到正二十面体。

**你的预测：** 六个三角形是 6 × 60° = 360°。它们像地砖一样平铺，没有可以往上折的缺口。

**其他多边形：** 之后你试了正方形、五边形和六边形。表格给出你试过的每种组合的角度和：绿色有缺口，灰色是平的，红色表示重叠。三维图中的面也会变色：有缺口时是蓝色，铺平时是灰色，重叠时是红色。

<table><tr><th>一个顶点处</th><th>角度和</th><th>结果</th><th>顶点 / 棱 / 面</th></tr><tr><td>3 个三角形</td><td>180°</td><td>正四面体</td><td>4 / 6 / 4</td></tr><tr><td>4 个三角形</td><td>240°</td><td>正八面体</td><td>6 / 12 / 8</td></tr><tr><td>5 个三角形</td><td>300°</td><td>正二十面体</td><td>12 / 30 / 20</td></tr><tr><td>3 个正方形</td><td>270°</td><td>正方体</td><td>8 / 12 / 6</td></tr><tr><td>3 个五边形</td><td>324°</td><td>正十二面体</td><td>20 / 30 / 12</td></tr><tr><td>4 个正方形或 3 个六边形</td><td>360°</td><td>平的</td><td>–</td></tr><tr><td>4 个五边形</td><td>432°</td><td>多了 72°</td><td>–</td></tr></table>`,
    en: `At the start the cube served as an example: all its faces are squares, and 3 of them meet at every corner. Then you built a single corner. Under **Face** you choose the polygon, with **Faces at one corner** the number, and the slider **Fold up** folds the faces upwards.

**Triangles:** three equilateral triangles lay flat around a corner. The display read 3 · 60° = 180°, so a gap of 180°. As you fold up, the faces move towards each other until the edges of the gap touch. At 100 % the gap was closed and the tetrahedron appeared. On it you can see that not just this corner but every corner looks the same. With 4 triangles you got the octahedron, with 5 the icosahedron.

**Your prediction:** six triangles give 6 · 60° = 360°. They lie flat like tiles, and there is no gap left for folding up.

**Other polygons:** after that you tried squares, pentagons and hexagons. The table showed the angle sum for every combination you visited: green with a gap, grey for flat, red for overlapping. The faces in the 3D picture changed colour too: blue with a gap, grey when they lie flat, and red when they overlap.

<table><tr><th>at one corner</th><th>angle sum</th><th>result</th><th>vertices / edges / faces</th></tr><tr><td>3 triangles</td><td>180°</td><td>tetrahedron</td><td>4 / 6 / 4</td></tr><tr><td>4 triangles</td><td>240°</td><td>octahedron</td><td>6 / 12 / 8</td></tr><tr><td>5 triangles</td><td>300°</td><td>icosahedron</td><td>12 / 30 / 20</td></tr><tr><td>3 squares</td><td>270°</td><td>cube</td><td>8 / 12 / 6</td></tr><tr><td>3 pentagons</td><td>324°</td><td>dodecahedron</td><td>20 / 30 / 12</td></tr><tr><td>4 squares or 3 hexagons</td><td>360°</td><td>flat</td><td>–</td></tr><tr><td>4 pentagons</td><td>432°</td><td>72° too much</td><td>–</td></tr></table>`
  },
  why: {
    de: `Wir suchen Körper ohne Dellen und ohne Löcher. Solche Körper heißen **konvex**: Die Verbindungsstrecke zweier Punkte des Körpers bleibt immer in ihm.

**Mindestens 3 Flächen.** Zwei Flächen kann man nur entlang einer [[kante]] zusammenklappen. Sie bilden einen Knick wie ein halb offenes Buch, aber keine Ecke, die einen Raum umschließt.

**Weniger als 360°.** Nimm eine regelmäßige Ecke mit der Spitze S. Markiere auf jeder Kante, die von S ausgeht, einen Punkt im gleichen Abstand zu S. Diese Punkte bilden ein regelmäßiges Vieleck. Senkrecht unter S liegt sein Mittelpunkt M. Vergleiche nun für zwei benachbarte Punkte A und B die Dreiecke ABS und ABM. Beide haben dieselbe Grundseite AB, aber M liegt näher an A und B als S. Ein gleichschenkliges Dreieck mit gleicher Grundseite und kürzeren Schenkeln ist stumpfer: Der Winkel bei M ist **größer** als der Winkel bei S. Die Winkel bei M ergeben zusammen genau 360°. Also ergeben die Winkel bei S **weniger als 360°**.

Stell dir ein Zelt aus dehnbarem Stoff vor, dessen Heringe fest im Boden bleiben: Je tiefer die Spitze sinkt, desto größer wird die Summe der Stoffwinkel an der Spitze, bis das Dach bei 360° flach am Boden liegt.

**Nun wird gezählt.** Ein regelmäßiges Dreieck hat Innenwinkel von 60°, ein Quadrat 90°, ein Fünfeck 108°, ein Sechseck 120°. Mindestens drei solche Winkel müssen zusammen unter 360° bleiben. Schon beim Sechseck ist 3 · 120° = 360°, und Vielecke mit mehr Ecken haben noch größere Winkel. Bei den anderen ist die Grenze mit 6 Dreiecken (360°), 4 Quadraten (360°) oder 4 Fünfecken (432°) erreicht oder überschritten. Es bleiben genau fünf Möglichkeiten: 3, 4 oder 5 Dreiecke, 3 Quadrate oder 3 Fünfecke.

Diese Rechnung zeigt, dass es **höchstens** fünf Sorten von Ecken gibt. Dass sich jede davon wirklich zu einem geschlossenen Körper fortsetzen lässt, ist ein zweiter Schritt: Man muss den Körper konstruieren. Das Labor zeigt dir die fünf fertigen Körper. Dass zu jeder Eckensorte nur eine einzige Körperform gehört (abgesehen von der Größe), nehmen wir hier ohne Beweis an.`,
    zh: `我们要找的是没有凹陷、没有孔洞的立体。这样的立体叫做**凸**立体：连接立体内任意两点的线段始终留在立体内部。

**至少 3 个面。** 两个面只能沿一条[[kante]]折起来。它们形成一道折痕，像半开的书，却围不出一个顶点。

**小于 360°。** 取一个正规的顶点，尖端记为 S。在从 S 出发的每条棱上，取与 S 距离相同的一点。这些点构成一个正多边形。S 的正下方是它的中心 M。对相邻的两点 A 和 B，比较三角形 ABS 和 ABM。它们的底边 AB 相同，但 M 到 A、B 的距离比 S 近。底边相同而两腰较短的等腰三角形，顶角更钝：M 处的角比 S 处的角**大**。M 处的角加起来正好是 360°。所以 S 处的角加起来**小于 360°**。

想象一顶用弹性布料做的帐篷，地钉固定不动：帐篷尖越往下降，尖端处各个布面角的和就越大，到 360° 时帐篷就平铺在地上了。

**现在来数。** 正三角形的内角是 60°，正方形是 90°，正五边形是 108°，正六边形是 120°。三个内角加起来必须小于 360°。对正六边形，3 × 120° 已经是 360°，边数更多的多边形内角还要更大。其他多边形到 6 个三角形（360°）、4 个正方形（360°）或 4 个五边形（432°）时，就达到或超过了界限。剩下的可能正好有五种：3、4 或 5 个三角形，3 个正方形，或 3 个五边形。

这个计算说明顶点**最多**有五种。其中每一种是否真的能接着拼成一个封闭的立体，是第二步：必须把这个立体构造出来。实验室向你展示了五个完成的立体。至于每一种顶点只对应一种形状的立体（大小可以不同），这里我们不加证明地承认。`,
    en: `We look for solids without dents or holes. Such solids are called **convex**: the line segment joining two points of the solid always stays inside it.

**At least 3 faces.** Two faces can only be folded along one [[kante]]. They form a crease like a half-open book, but no corner that encloses a space.

**Less than 360°.** Take a regular corner with its tip S. On every edge starting at S, mark a point at the same distance from S. These points form a regular polygon. Straight below S lies its centre M. Now compare, for two neighbouring points A and B, the triangles ABS and ABM. Both have the same base AB, but M is closer to A and B than S is. An isosceles triangle with the same base and shorter legs is blunter: the angle at M is **larger** than the angle at S. The angles at M add up to exactly 360°. So the angles at S add up to **less than 360°**.

Think of a tent made of stretchy cloth whose pegs stay fixed: the lower the tip sinks, the larger the sum of the cloth angles at the tip, until at 360° the tent lies flat on the ground.

**Now we count.** An equilateral triangle has interior angles of 60°, a square 90°, a regular pentagon 108°, a regular hexagon 120°. At least three such angles must add up to less than 360°. For the hexagon 3 · 120° is already 360°, and polygons with more corners have even larger angles. For the others the limit is reached or passed with 6 triangles (360°), 4 squares (360°) or 4 pentagons (432°). Exactly five possibilities remain: 3, 4 or 5 triangles, 3 squares or 3 pentagons.

This calculation shows that there are **at most** five kinds of corners. That each of them really continues into a closed solid is a second step: you have to construct the solid. The lab shows you the five finished solids. That each kind of corner belongs to only one shape of solid (apart from its size) we accept here without proof.`
  },
  formula: {
    intro: {
      de: 'Die Bedingung für eine Ecke eines konvexen platonischen Körpers lautet so:',
      zh: '凸正多面体的一个顶点要满足下面的条件：',
      en: 'The condition for a corner of a convex Platonic solid is:'
    },
    eq: 'n · β < 360°    β = (p − 2) · 180° / p    n ≥ 3',
    read: {
      de: 'n mal Beta ist kleiner als 360 Grad. Beta ist p minus zwei, mal 180 Grad, durch p. n ist mindestens drei.',
      zh: 'n 乘以 β 小于 360 度。β 等于 p 减二，乘以 180 度，再除以 p。n 至少为三。',
      en: 'n times beta is less than 360 degrees. Beta equals p minus two, times 180 degrees, divided by p. n is at least three.'
    },
    symbols: [
      ['p', { de: 'Anzahl der Ecken (und Seiten) eines Vielecks', zh: '一个多边形的顶点数（也是边数）', en: 'number of corners (and sides) of one polygon' }],
      ['n', { de: 'Anzahl der Flächen an einer Ecke des Körpers', zh: '立体一个顶点处的面数', en: 'number of faces at one corner of the solid' }],
      ['β', { de: 'Innenwinkel des regelmäßigen Vielecks (°)', zh: '正多边形的内角（°）', en: 'interior angle of the regular polygon (°)' }]
    ],
    example: {
      de: 'Dodekaeder: p = 5, also β = 3 · 180° / 5 = 108°. Mit n = 3 ist n · β = 324°. Das ist weniger als 360°, es bleibt eine Lücke von 36°. Mit n = 4 wären es 432°: unmöglich.',
      zh: '正十二面体：p = 5，所以 β = 3 × 180° / 5 = 108°。n = 3 时 n × β = 324°，小于 360°，留下 36° 的缺口。n = 4 时是 432°：不可能。',
      en: 'Dodecahedron: p = 5, so β = 3 · 180° / 5 = 108°. With n = 3, n · β = 324°. That is less than 360°, and a gap of 36° remains. With n = 4 it would be 432°: impossible.'
    },
    deeper: {
      de: `**Alles in einer Ungleichung.** Setze β ein und teile durch 180°: n · (p − 2) / p < 2, also n · p − 2n − 2p < 0. Addiere 4 auf beiden Seiten: **(n − 2) · (p − 2) < 4**. Beide Klammern sind natürliche Zahlen. Ihr Produkt ist 1, 2 oder 3. Das geht nur als 1·1, 1·2, 2·1, 1·3 oder 3·1, also auf fünf Arten.

**Ecken und Kanten zählen.** Bei F Flächen haben alle Vielecke zusammen p · F Seiten. Jede Kante gehört zu 2 Flächen: K = p · F / 2. Jede Ecke gehört zu n Flächen: E = p · F / n. Beim Dodekaeder ist K = 5 · 12 / 2 = 30 und E = 5 · 12 / 3 = 20. Zur Probe: E − K + F = 20 − 30 + 12 = 2, die [[eulercharakteristik]].`,
      zh: `**一个不等式说清一切。** 把 β 代入并除以 180°：n × (p − 2) / p < 2，即 n × p − 2n − 2p < 0。两边加 4：**(n − 2) × (p − 2) < 4**。两个括号都是正整数，乘积只能是 1、2 或 3。只能写成 1×1、1×2、2×1、1×3 或 3×1，一共五种。

**数顶点和棱。** 有 F 个面时，所有多边形一共有 p × F 条边。每条棱属于 2 个面：K = p × F / 2。每个顶点属于 n 个面：E = p × F / n。正十二面体：K = 5 × 12 / 2 = 30，E = 5 × 12 / 3 = 20。验算：E − K + F = 20 − 30 + 12 = 2，这就是[[eulercharakteristik]]。`,
      en: `**Everything in one inequality.** Insert β and divide by 180°: n · (p − 2) / p < 2, so n · p − 2n − 2p < 0. Add 4 on both sides: **(n − 2) · (p − 2) < 4**. Both brackets are natural numbers. Their product is 1, 2 or 3. That only works as 1·1, 1·2, 2·1, 1·3 or 3·1, so in five ways.

**Counting vertices and edges.** With F faces, all the polygons together have p · F sides. Every edge belongs to 2 faces: K = p · F / 2 edges. Every vertex belongs to n faces: E = p · F / n vertices. For the dodecahedron K = 5 · 12 / 2 = 30 and E = 5 · 12 / 3 = 20. As a check: E − K + F = 20 − 30 + 12 = 2, the [[eulercharakteristik]].`
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Wenn alle Flächen gleiche regelmäßige Vielecke sind, ist der Körper platonisch.“',
        zh: '“只要所有面都是相同的正多边形，立体就是正多面体。”',
        en: '"If all faces are equal regular polygons, the solid is Platonic."'
      },
      fix: {
        de: 'Das reicht nicht. Klebe zwei Tetraeder an einer Fläche zusammen: Alle 6 Flächen sind gleichseitige Dreiecke, aber an manchen Ecken treffen 3, an anderen 4 zusammen. An **jeder** Ecke müssen es gleich viele sein.',
        zh: '这还不够。把两个正四面体沿一个面粘在一起：6 个面全是等边三角形，但有的顶点处汇聚 3 个面，有的汇聚 4 个。**每个**顶点处的面数必须相同。',
        en: 'That is not enough. Glue two tetrahedra together along one face: all 6 faces are equilateral triangles, but 3 faces meet at some corners and 4 at others. The number must be the same at **every** corner.'
      }
    },
    {
      claim: {
        de: '„Mit mehr Dreiecken an einer Ecke wird die Ecke immer spitzer.“',
        zh: '“一个顶点处的三角形越多，顶点就越尖。”',
        en: '"The more triangles meet at a corner, the sharper the corner gets."'
      },
      fix: {
        de: 'Es ist umgekehrt. Je mehr Dreiecke, desto kleiner die Lücke und desto flacher die Ecke. Beim Tetraeder ist sie am spitzesten, bei 6 Dreiecken ist sie ganz flach.',
        zh: '正好相反。三角形越多，缺口越小，顶点越平。正四面体的顶点最尖，6 个三角形时就完全平了。',
        en: 'It is the other way round. The more triangles, the smaller the gap and the flatter the corner. The tetrahedron has the sharpest one, and with 6 triangles it is completely flat.'
      }
    },
    {
      claim: {
        de: '„Es gibt unendlich viele regelmäßige Vielecke, also auch unendlich viele platonische Körper.“',
        zh: '“正多边形有无穷多种，所以正多面体也有无穷多种。”',
        en: '"There are infinitely many regular polygons, so there are infinitely many Platonic solids."'
      },
      fix: {
        de: 'Ab dem Sechseck ist der Innenwinkel mindestens 120°. Drei davon ergeben schon mindestens 360°, also entsteht keine Ecke. Nur Dreiecke, Quadrate und Fünfecke kommen in Frage.',
        zh: '从正六边形起，内角至少是 120°。三个加起来已经至少 360°，折不出顶点。只有三角形、正方形和五边形可以用。',
        en: 'From the hexagon on, the interior angle is at least 120°. Three of them already give at least 360°, so no corner forms. Only triangles, squares and pentagons are possible.'
      }
    },
    {
      claim: {
        de: '„Ein Ikosaeder hat 20 Dreiecke, also 20 · 3 = 60 Kanten.“',
        zh: '“正二十面体有 20 个三角形，所以有 20 × 3 = 60 条棱。”',
        en: '"An icosahedron has 20 triangles, so it has 20 · 3 = 60 edges."'
      },
      fix: {
        de: 'Jede Kante gehört zu zwei Dreiecken und wurde doppelt gezählt. Es sind 60 : 2 = 30 Kanten.',
        zh: '每条棱属于两个三角形，被数了两次。实际是 60 ÷ 2 = 30 条棱。',
        en: 'Every edge belongs to two triangles and was counted twice. There are 60 : 2 = 30 edges.'
      }
    }
  ],
  life: {
    de: `Die fünf Körper sind so gleichmäßig, dass man sie gern als Spielwürfel benutzt. In Rollenspielen gibt es Würfel mit 4, 6, 8, 12 und 20 Flächen. Sind sie genau gearbeitet und überall aus gleich dichtem Material, ist jede Fläche gleich wahrscheinlich.

Auch in der Natur findet man solche Formen: Kristalle von Kochsalz wachsen oft würfelförmig, und die Hülle mancher Viren, etwa der Adenoviren, ist wie ein Ikosaeder aufgebaut. Der klassische Fußball mit seinen Fünfecken und Sechsecken entsteht aus einem Ikosaeder, dem man die Ecken abschneidet. Als Vielflächner ist er ein [[archimedisch|archimedischer Körper]].

In der nächsten Lektion **Kürzeste Wege auf Oberflächen** klappst du Flächen wieder auseinander: Im ebenen Netz findest du den kürzesten Weg auf einem Körper.`,
    zh: `这五种立体非常匀称，所以常被做成骰子。角色扮演游戏里有 4、6、8、12 和 20 个面的骰子。如果它们做得规整、质量均匀，掷出每个面的可能性就相同。

自然界里也能见到这样的形状：食盐的晶体常常长成立方体；有些病毒（例如腺病毒）的外壳按正二十面体的方式构成。经典足球上的五边形和六边形，来自把正二十面体的顶角切掉。作为多面体，它是一种[[archimedisch]]。

下一课**表面上的最短路径**中，你会把面重新展开：在平面的展开图上找出立体表面上的最短路径。`,
    en: `The five solids are so regular that people like to use them as dice. Role-playing games have dice with 4, 6, 8, 12 and 20 faces. If they are made evenly and have the same density everywhere, every face is equally likely.

Such shapes also occur in nature: crystals of table salt often grow as cubes, and the shell of some viruses, such as adenoviruses, is built like an icosahedron. The classic football with its pentagons and hexagons comes from an icosahedron whose corners are cut off. As a polyhedron it is an [[archimedisch]].

In the next lesson, **Shortest paths on surfaces**, you unfold faces again: in the flat net you find the shortest path on a solid.`
  },
  quiz: [
    {
      q: {
        de: 'Vier gleichseitige Dreiecke liegen flach um eine Ecke. Wie groß ist die Lücke?',
        zh: '四个等边三角形平放在一个顶点周围。缺口有多大？',
        en: 'Four equilateral triangles lie flat around a corner. How large is the gap?'
      },
      options: [
        { de: '120°', zh: '120°', en: '120°' },
        { de: '60°', zh: '60°', en: '60°' },
        { de: '240°', zh: '240°', en: '240°' }
      ],
      answer: 0,
      explain: {
        de: '4 · 60° = 240°, und 360° − 240° = 120°. 240° ist die Winkelsumme, nicht die Lücke.',
        zh: '4 × 60° = 240°，360° − 240° = 120°。240° 是角度和，不是缺口。',
        en: '4 · 60° = 240°, and 360° − 240° = 120°. 240° is the angle sum, not the gap.'
      }
    },
    {
      q: {
        de: 'Mit welcher Zusammenstellung kann man keine Ecke eines konvexen Körpers falten?',
        zh: '下列哪一种组合不能折成凸立体的一个顶点？',
        en: 'With which combination can you not fold a corner of a convex solid?'
      },
      options: [
        { de: '4 Fünfecke', zh: '4 个五边形', en: '4 pentagons' },
        { de: '3 Fünfecke', zh: '3 个五边形', en: '3 pentagons' },
        { de: '5 Dreiecke', zh: '5 个三角形', en: '5 triangles' },
        { de: '3 Quadrate', zh: '3 个正方形', en: '3 squares' }
      ],
      answer: 0,
      explain: {
        de: '4 · 108° = 432° ist mehr als 360°. Die anderen ergeben 324°, 300° und 270°.',
        zh: '4 × 108° = 432°，大于 360°。其他几组分别是 324°、300° 和 270°。',
        en: '4 · 108° = 432° is more than 360°. The others give 324°, 300° and 270°.'
      }
    },
    {
      q: {
        de: 'Ein Dodekaeder hat 12 Fünfecke, an jeder Ecke treffen 3 zusammen. Wie viele Ecken hat es?',
        zh: '正十二面体有 12 个五边形，每个顶点处汇聚 3 个。它有多少个顶点？',
        en: 'A dodecahedron has 12 pentagons, and 3 meet at every corner. How many corners does it have?'
      },
      options: [
        { de: '20', zh: '20', en: '20' },
        { de: '60', zh: '60', en: '60' },
        { de: '30', zh: '30', en: '30' }
      ],
      answer: 0,
      explain: {
        de: '12 Fünfecke haben zusammen 60 Ecken. Jede Ecke des Körpers wird dreimal gezählt: 60 : 3 = 20. 30 ist die Zahl der Kanten.',
        zh: '12 个五边形一共有 60 个角点。立体的每个顶点被数了三次：60 ÷ 3 = 20。30 是棱的条数。',
        en: '12 pentagons have 60 corners together. Each corner of the solid is counted three times: 60 : 3 = 20. 30 is the number of edges.'
      }
    }
  ],
  ledger: [
    { v: 60, calc: () => 180 * (3 - 2) / 3, note: 'interior angle triangle' },
    { v: 90, calc: () => 180 * (4 - 2) / 4, note: 'interior angle square' },
    { v: 108, calc: () => 180 * (5 - 2) / 5, note: 'interior angle pentagon' },
    { v: 120, calc: () => 180 * (6 - 2) / 6, note: 'interior angle hexagon' },
    { v: 180, calc: () => 3 * 60, note: '3 triangles sum (= gap)' },
    { v: 240, calc: () => 4 * 60, note: '4 triangles' },
    { v: 300, calc: () => 5 * 60, note: '5 triangles' },
    { v: 270, calc: () => 3 * 90, note: '3 squares' },
    { v: 324, calc: () => 3 * 108, note: '3 pentagons' },
    { v: 360, calc: () => 6 * 60, note: 'flat' },
    { v: 432, calc: () => 4 * 108, note: '4 pentagons' },
    { v: 72, calc: () => 4 * 108 - 360, note: 'overlap 4 pentagons' },
    { v: 36, calc: () => 360 - 3 * 108, note: 'gap 3 pentagons' },
    { v: 120, calc: () => 360 - 4 * 60, note: 'quiz gap' },
    { v: 30, calc: () => 5 * 12 / 2, note: 'dodecahedron edges' },
    { v: 20, calc: () => 5 * 12 / 3, note: 'dodecahedron vertices' },
    { v: 2, calc: () => 20 - 30 + 12, note: 'Euler' },
    { v: 30, calc: () => 3 * 20 / 2, note: 'icosahedron edges' },
    { v: 12, calc: () => 3 * 20 / 5, note: 'icosahedron vertices' },
    { v: 6, calc: () => 3 * 4 / 2, note: 'tetrahedron edges' },
    { v: 12, calc: () => 3 * 8 / 2, note: 'octahedron edges' },
    { v: 6, calc: () => 3 * 8 / 4, note: 'octahedron vertices' },
    { v: 8, calc: () => 4 * 6 / 3, note: 'cube vertices' }
  ]
});
