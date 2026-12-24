/* G-D04 · Wissen: Sternkörper – die Kepler-Poinsot-Körper / 星形立体：开普勒-潘索立体 / Star solids: the Kepler–Poinsot solids */
Lab.deep({
  id: 'G-D04',
  lead: {
    de: 'Verlängert man die Flächenebenen eines [[platonisch|platonischen Körpers]], können **Sternkörper** entstehen. Lässt man auch Sternvielecke als Flächen und sich durchdringende Flächen zu, findet man vier weitere regelmäßige Polyeder: die [[kepler_poinsot]].',
    zh: '把[[platonisch]]各面所在的平面延伸，可能得到**星形立体**。如果还允许星形多边形作面、允许面相互穿插，就能再找到四种正多面体：[[kepler_poinsot]]。',
    en: 'If you extend the face planes of a [[platonisch|Platonic solid]], **star solids** can arise. If you also allow star polygons as faces and faces that pass through each other, you find four more regular polyhedra: the [[kepler_poinsot|Kepler–Poinsot solids]].'
  },
  seen: {
    de: `Zuerst war im Dodekaeder eine Fläche rot hervorgehoben. Sie liegt in einer Ebene, und diese Ebene kann man über die Fläche hinaus verlängern. Mit dem Regler **Sternstufe** bist du dann von Körper zu Körper gegangen. Die Anzeige nannte jeweils Ecken E, Kanten K, Flächen F und den Wert E − K + F:

<table><tr><th>Sternstufe</th><th>Körper</th><th>E</th><th>K</th><th>F</th><th>E − K + F</th></tr><tr><td>0</td><td>Dodekaeder</td><td>20</td><td>30</td><td>12 Fünfecke</td><td>2</td></tr><tr><td>1</td><td>kleines Sterndodekaeder</td><td>12</td><td>30</td><td>12 Pentagramme</td><td>−6</td></tr><tr><td>2</td><td>großes Dodekaeder</td><td>12</td><td>30</td><td>12 Fünfecke</td><td>−6</td></tr><tr><td>3</td><td>großes Sterndodekaeder</td><td>20</td><td>30</td><td>12 Pentagramme</td><td>2</td></tr></table>

Mit **nur eine Flächenebene hervorheben** wurde eine einzige Fläche rot und der Rest blass. So hast du bei Stufe 1 ein ganzes Pentagramm gesehen, obwohl seine Mitte sonst im Körper verborgen ist. Bei Stufe 2 war es ein großes Fünfeck, bei Stufe 3 ein Pentagramm.

Danach hast du unter **Körper** das Ikosaeder gewählt. Seine Sternstufe 1 ist das **große Ikosaeder**: 12 Ecken, 30 Kanten, 20 Dreiecke, E − K + F = 2.

Hinweis zum Bild: Das Labor zeichnet jeden Sternkörper so groß, dass er in dasselbe Bild passt. Beim echten Verlängern der Ebenen wächst der Körper nach außen.`,
    zh: `一开始，正十二面体的一个面被涂成红色。它位于一个平面内，这个平面可以延伸到这个面以外。接着你用**星形化阶段**控件从一个立体换到另一个立体。读数每次给出顶点数 E、棱数 K、面数 F 和 E − K + F 的值：

<table><tr><th>星形化阶段</th><th>立体</th><th>E</th><th>K</th><th>F</th><th>E − K + F</th></tr><tr><td>0</td><td>正十二面体</td><td>20</td><td>30</td><td>12 个五边形</td><td>2</td></tr><tr><td>1</td><td>小星形十二面体</td><td>12</td><td>30</td><td>12 个五角星</td><td>−6</td></tr><tr><td>2</td><td>大十二面体</td><td>12</td><td>30</td><td>12 个五边形</td><td>−6</td></tr><tr><td>3</td><td>大星形十二面体</td><td>20</td><td>30</td><td>12 个五角星</td><td>2</td></tr></table>

打开**只突出显示一个面所在的平面**后，只有一个面呈红色，其余部分变淡。这样你在第 1 阶段看到了一个完整的五角星，虽然它的中心平时藏在立体内部。第 2 阶段看到的是一个大五边形，第 3 阶段是一个五角星。

然后你在**立体**里选了正二十面体。它的星形化第 1 阶段就是**大二十面体**：12 个顶点、30 条棱、20 个三角形，E − K + F = 2。

关于画面：实验室把每个星形立体都画成能放进同一画面的大小。真正延伸平面时，立体是向外长大的。`,
    en: `At first one face of the dodecahedron was coloured red. It lies in a plane, and this plane can be extended beyond the face. Then you used the **Stellation stage** control to move from solid to solid. The readout gave vertices V, edges E, faces F and the value of V − E + F:

<table><tr><th>Stage</th><th>Solid</th><th>V</th><th>E</th><th>F</th><th>V − E + F</th></tr><tr><td>0</td><td>dodecahedron</td><td>20</td><td>30</td><td>12 pentagons</td><td>2</td></tr><tr><td>1</td><td>small stellated dodecahedron</td><td>12</td><td>30</td><td>12 pentagrams</td><td>−6</td></tr><tr><td>2</td><td>great dodecahedron</td><td>12</td><td>30</td><td>12 pentagons</td><td>−6</td></tr><tr><td>3</td><td>great stellated dodecahedron</td><td>20</td><td>30</td><td>12 pentagrams</td><td>2</td></tr></table>

With **Highlight a single face plane** just one face turned red and the rest pale. So at stage 1 you saw a whole pentagram, although its centre is otherwise hidden inside the solid. At stage 2 it was a large pentagon, at stage 3 a pentagram.

Then you chose the icosahedron under **Solid**. Its stellation stage 1 is the **great icosahedron**: 12 vertices, 30 edges, 20 triangles, V − E + F = 2.

About the picture: the lab draws every star solid at a size that fits the same view. When the planes are really extended, the solid grows outwards.`
  },
  why: {
    de: `**Woher kommen die Sterne?** Sieh dir die Ebene einer Dodekaederfläche an. Die Gegenfläche ist parallel und schneidet sie nie. Die anderen 10 Ebenen schneiden sie in 10 Geraden. 5 davon gehören zu den Nachbarflächen: Auf ihnen liegen die Seiten des mittleren Fünfecks. Verlängert man diese Seiten, treffen sie sich zu einem **Pentagramm** (Stufe 1). Verbindet man dessen 5 Spitzen, entsteht ein größeres Fünfeck (Stufe 2). Seine Seiten liegen auf den anderen 5 Geraden. Verlängert man auch diese, erhält man ein noch größeres Pentagramm (Stufe 3). Jede Stufe nimmt also in allen 12 Ebenen das nächste passende Vieleck. Vergleicht man die Stufen 1 und 2, sieht man: In jeder Ebene haben Pentagramm und Fünfeck dieselben 5 Spitzen. Beide Körper haben deshalb dieselben 12 Ecken, nur die Flächen verbinden sie anders.

**Warum sind sie regelmäßig?** Alle Drehungen, die das Dodekaeder auf sich abbilden, bilden auch die verlängerten Ebenen auf sich ab. Und jede Drehung, die eine Dodekaederfläche oder -ecke auf eine andere bringt, nimmt die neuen Vielecke mit. Deshalb sehen alle Flächen und alle Ecken gleich aus. Und jede Fläche ist ein regelmäßiges Vieleck oder Sternvieleck.

**Warum gibt es genau vier (Beweisidee von Cauchy)?** Die Flächenebenen eines regelmäßigen Sternpolyeders umschließen einen inneren Kern. Weil die Symmetrie des Körpers auch den Kern erhält, ist dieser Kern selbst ein platonischer Körper. Man muss also nur die fünf platonischen Körper sternförmig erweitern. Beim Tetraeder und beim Würfel entsteht nichts Neues: Ihre Ebenen schließen außer dem Körper selbst keinen weiteren begrenzten Raumteil ein. Beim Oktaeder erhält man zwei ineinandergesteckte Tetraeder, also nicht **ein** Polyeder. Es bleiben das Dodekaeder und das Ikosaeder. Das Dodekaeder liefert 3 Sternkörper. Vom Ikosaeder gibt es viele Sternformen, aber nur eine davon ist ein einzelnes regelmäßiges Polyeder: das große Ikosaeder. Zusammen mit den 5 platonischen Körpern sind das genau 9 regelmäßige Polyeder.

Ein Vergleich aus dem Alltag: Verlängert man auf einem Stadtplan gerade Straßen über die Kreuzungen hinaus, treffen sie sich weiter draußen und grenzen neue Flächen ab. Im Raum machen das die Ebenen.`,
    zh: `**星形从哪里来？** 看正十二面体某个面所在的平面。对面的面与它平行，永远不相交。另外 10 个平面与它交出 10 条直线。其中 5 条来自相邻的面：中间五边形的边就在这些直线上。把这些边延长，它们围成一个**五角星**（第 1 阶段）。连接五角星的 5 个尖端，得到一个更大的五边形（第 2 阶段），它的边落在另外 5 条直线上。把这些边也延长，就得到一个更大的五角星（第 3 阶段）。所以每个阶段都是在全部 12 个平面里取下一个合适的多边形。比较第 1 和第 2 阶段可以看到：在每个平面里，五角星和五边形有相同的 5 个尖端。因此这两个立体有相同的 12 个顶点，只是面连接它们的方式不同。

**为什么它们是正多面体？** 凡是使正十二面体与自身重合的旋转，也使延伸后的平面与自身重合。而且，把十二面体的一个面或顶点转到另一个的旋转，会把新的多边形一起带过去。因此所有的面、所有的顶点看起来都一样。而且每个面都是正多边形或正星形多边形。

**为什么恰好只有四个（柯西的证明思路）？** 正星形多面体各面所在的平面围出一个内核。立体的对称性也保持内核不变，所以这个内核本身就是正多面体。于是只需对五种正多面体做星形化。正四面体和正方体得不到新东西：它们的面所在的平面除了立体本身，围不出别的有限空间部分。正八面体得到两个相互穿插的四面体，也就不是**一个**多面体。剩下正十二面体和正二十面体。正十二面体给出 3 个星形立体。正二十面体的星形很多，但其中只有一个是单独的一个正多面体，即大二十面体。加上 5 种正多面体，一共正好有 9 种正多面体。

打个生活中的比方：在地图上把笔直的街道延长到路口以外，它们会在更远处相交，围出新的地块。在空间里，做这件事的是平面。`,
    en: `**Where do the stars come from?** Look at the plane of one face of the dodecahedron. The opposite face is parallel and never meets it. The other 10 planes cut it in 10 straight lines. 5 of these belong to the neighbouring faces: the sides of the central pentagon lie on them. Extend these sides and they meet to form a **pentagram** (stage 1). Join its 5 tips and you get a larger pentagon (stage 2). Its sides lie on the other 5 lines. Extend these too and you get an even larger pentagram (stage 3). So each stage takes the next suitable polygon in all 12 planes. Comparing stages 1 and 2 you see: in each plane the pentagram and the pentagon have the same 5 tips. So both solids have the same 12 vertices; only the faces connect them differently.

**Why are they regular?** Every rotation that maps the dodecahedron onto itself also maps the extended planes onto themselves. And a rotation that moves one face or vertex of the dodecahedron to another takes the new polygons with it. So all faces and all vertices look the same. And every face is a regular polygon or a regular star polygon.

**Why are there exactly four (Cauchy’s proof idea)?** The face planes of a regular star polyhedron enclose an inner core. Because the symmetry of the solid also preserves the core, this core is itself a Platonic solid. So you only have to stellate the five Platonic solids. The tetrahedron and the cube give nothing new: apart from the solid itself, their planes enclose no other bounded region. The octahedron gives two interlocking tetrahedra, which is not **one** polyhedron. That leaves the dodecahedron and the icosahedron. The dodecahedron gives 3 star solids. The icosahedron has many stellated forms, but only one of them is a single regular polyhedron: the great icosahedron. Together with the 5 Platonic solids that makes exactly 9 regular polyhedra.

An everyday comparison: if you extend straight streets on a town map beyond their junctions, they meet further out and bound new areas. In space, planes do this.`
  },
  formula: {
    intro: {
      de: 'Die Zahlen in der Anzeige kann man nachrechnen. Jede Fläche hat n Seiten, an jeder Ecke treffen sich q Flächen, und jede Kante gehört zu genau 2 Flächen.',
      zh: '读数里的数字可以自己算出来。每个面有 n 条边，每个顶点处有 q 个面，每条棱恰好属于 2 个面。',
      en: 'You can check the numbers in the readout. Each face has n sides, q faces meet at every vertex, and every edge belongs to exactly 2 faces.'
    },
    eq: { de: 'K = F · n / 2    E = F · n / q', zh: 'K = F · n / 2    E = F · n / q', en: 'E = F · n / 2    V = F · n / q' },
    read: {
      de: 'Kanten gleich Flächen mal Seiten durch zwei; Ecken gleich Flächen mal Seiten durch Flächen je Ecke.',
      zh: '棱数等于面数乘边数除以二；顶点数等于面数乘边数除以每个顶点处的面数。',
      en: 'Edges equal faces times sides over two; vertices equal faces times sides over faces per vertex.'
    },
    symbols: [
      ['F', { de: 'Zahl der Flächen', zh: '面数', en: 'number of faces' }],
      ['n', { de: 'Seiten einer Fläche (Pentagramm: 5)', zh: '一个面的边数（五角星：5）', en: 'sides of one face (pentagram: 5)' }],
      ['q', { de: 'Flächen an einer Ecke', zh: '一个顶点处的面数', en: 'faces at one vertex' }],
      [{ de: 'E, K', zh: 'E, K', en: 'V, E' }, { de: 'Zahl der Ecken und Kanten', zh: '顶点数和棱数', en: 'number of vertices and edges' }]
    ],
    example: {
      de: `Kleines Sterndodekaeder: F = 12, n = 5, q = 5. K = 12 · 5 / 2 = **30**, E = 12 · 5 / 5 = **12**. Also E − K + F = 12 − 30 + 12 = **−6**.

Großes Sterndodekaeder: q = 3. E = 12 · 5 / 3 = **20**, also 20 − 30 + 12 = **2**.

Großes Ikosaeder: F = 20, n = 3, q = 5. K = 30, E = **12**, also 12 − 30 + 20 = **2**.`,
      zh: `小星形十二面体：F = 12，n = 5，q = 5。K = 12 · 5 / 2 = **30**，E = 12 · 5 / 5 = **12**。所以 E − K + F = 12 − 30 + 12 = **−6**。

大星形十二面体：q = 3。E = 12 · 5 / 3 = **20**，所以 20 − 30 + 12 = **2**。

大二十面体：F = 20，n = 3，q = 5。K = 30，E = **12**，所以 12 − 30 + 20 = **2**。`,
      en: `Small stellated dodecahedron: F = 12, n = 5, q = 5. E = 12 · 5 / 2 = **30**, V = 12 · 5 / 5 = **12**. So V − E + F = 12 − 30 + 12 = **−6**.

Great stellated dodecahedron: q = 3. V = 12 · 5 / 3 = **20**, so 20 − 30 + 12 = **2**.

Great icosahedron: F = 20, n = 3, q = 5. E = 30, V = **12**, so 12 − 30 + 20 = **2**.`
    },
    deeper: {
      de: 'Man kann das kleine Sterndodekaeder auch anders zählen: als Dodekaeder mit 12 aufgesetzten Pyramiden, nur mit der sichtbaren Oberfläche. Dann sind es 12 + 20 = 32 Ecken, 30 + 12 · 5 = 90 Kanten und 12 · 5 = 60 Dreiecke, und 32 − 90 + 60 = 2. Die Form ist dieselbe, die Zählweise eine andere. Der Eulersche Polyedersatz gilt für Oberflächen, die man zu einer Kugel verformen kann. Verklebt man dagegen die 12 Pentagramme nur an ihren 30 Kanten, entsteht eine Fläche mit [[geschlecht_flaeche|Geschlecht]] 4, und dafür ist E − K + F = 2 − 2 · 4 = −6.',
      zh: '小星形十二面体还可以换一种数法：看作加了 12 个棱锥的正十二面体，只数看得见的表面。这样有 12 + 20 = 32 个顶点、30 + 12 · 5 = 90 条棱和 12 · 5 = 60 个三角形，而 32 − 90 + 60 = 2。形状相同，数法不同。欧拉多面体公式适用于能变形成球面的表面。而如果只把 12 个五角星沿它们的 30 条棱粘起来，得到的曲面[[geschlecht_flaeche]]是 4，此时 E − K + F = 2 − 2 · 4 = −6。',
      en: 'You can also count the small stellated dodecahedron differently: as a dodecahedron with 12 pyramids on it, counting only the visible surface. Then there are 12 + 20 = 32 vertices, 30 + 12 · 5 = 90 edges and 12 · 5 = 60 triangles, and 32 − 90 + 60 = 2. Same shape, different counting. Euler’s polyhedron formula holds for surfaces that can be deformed into a sphere. But if you glue the 12 pentagrams only along their 30 edges, you get a surface of [[geschlecht_flaeche|genus]] 4, and for it V − E + F = 2 − 2 · 4 = −6.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Flächen des kleinen Sterndodekaeders sind die 60 kleinen Dreiecke, die man sieht.“', zh: '“小星形十二面体的面就是看得见的那 60 个小三角形。”', en: '"The faces of the small stellated dodecahedron are the 60 small triangles you see."' },
      fix: { de: 'So kann man die sichtbare Oberfläche zählen, aber dann ist der Körper nicht regelmäßig: Die Dreiecke sind nicht gleichseitig. Als regelmäßiges Polyeder hat er 12 Pentagramme. Fünf Dreiecke, die in einer Ebene liegen, gehören zu demselben Pentagramm.', zh: '这样可以数看得见的表面，但这样数时它就不是正多面体了：这些三角形不是等边的。作为正多面体，它有 12 个五角星面。位于同一平面的五个三角形属于同一个五角星。', en: 'You can count the visible surface that way, but then the solid is not regular: the triangles are not equilateral. As a regular polyhedron it has 12 pentagrams. Five triangles lying in one plane belong to the same pentagram.' }
    },
    {
      claim: { de: '„Wo sich zwei Flächen kreuzen, ist eine Kante.“', zh: '“两个面交叉的地方就是一条棱。”', en: '"Where two faces cross, there is an edge."' },
      fix: { de: 'Eine Kante ist nur eine Seite einer Fläche, an die eine zweite Fläche anschließt. Die Durchdringungslinien werden nicht mitgezählt. So gezählt hat jeder der vier Sternkörper genau 30 Kanten.', zh: '棱只是某个面的边，在那里与另一个面相接。面相互穿插的交线不算在内。按这种数法，这四种星形立体都恰好有 30 条棱。', en: 'An edge is only a side of a face where a second face joins it. The lines where faces pass through each other are not counted. Counted this way, each of the four star solids has exactly 30 edges.' }
    },
    {
      claim: { de: '„Wenn sich Flächen durchdringen, ist E − K + F nie 2.“', zh: '“只要面相互穿插，E − K + F 就一定不是 2。”', en: '"If faces pass through each other, V − E + F is never 2."' },
      fix: { de: 'Beim großen Sterndodekaeder und beim großen Ikosaeder durchdringen sich die Flächen auch, trotzdem ergibt sich 2. Durchdringung bedeutet nur, dass man den Satz nicht ohne Prüfung anwenden darf.', zh: '大星形十二面体和大二十面体的面也相互穿插，结果却是 2。穿插只说明不能不加检验就套用这个公式。', en: 'In the great stellated dodecahedron and the great icosahedron the faces also pass through each other, yet the result is 2. Crossing faces only mean that you must not apply the formula without checking.' }
    }
  ],
  life: {
    de: `**Kunst:** Ein Mosaik im Boden des Markusdoms in Venedig, das Paolo Uccello zugeschrieben wird, zeigt ein kleines Sterndodekaeder. M. C. Escher stellte diesen Körper in seinem Bild „Gravitation“ (1952) dar.

**Knobeln:** Das Drehpuzzle „Alexander’s Star“ hat die Form eines großen Dodekaeders. Wer gern bastelt, kann alle vier Körper aus Papier bauen: Man braucht dafür nur viele Dreiecke, denn sichtbar ist nur die äußere Oberfläche.

Als Nächstes geht es um **Raumfüllende Körper**: Welche Körper füllen den Raum ohne Lücken?`,
    zh: `**艺术：** 威尼斯圣马可大教堂地面上有一幅据说出自保罗·乌切洛的镶嵌画，画的是一个小星形十二面体。M. C. 埃舍尔在作品《引力》（1952 年）里也画了这种立体。

**益智玩具：** 转动类拼图“亚历山大之星”就是大十二面体的形状。喜欢手工的人可以用纸做出这四种立体：只需要很多三角形，因为看得见的只是外表面。

下一课是**填满空间的立体**：哪些立体能无缝地填满空间？`,
    en: `**Art:** A mosaic in the floor of St Mark’s Basilica in Venice, attributed to Paolo Uccello, shows a small stellated dodecahedron. M. C. Escher depicted this solid in his picture "Gravity" (1952).

**Puzzles:** The twisting puzzle "Alexander’s Star" has the shape of a great dodecahedron. Anyone who likes folding can build all four solids from paper: you only need many triangles, because only the outer surface is visible.

Next comes **Space-filling solids**: which solids fill space without gaps?`
  },
  quiz: [
    {
      q: { de: 'Ein regelmäßiges Polyeder hat 12 Pentagramme als Flächen, und an jeder Ecke treffen sich 3 davon. Wie viele Ecken hat es?', zh: '一个正多面体有 12 个五角星面，每个顶点处有 3 个。它有多少个顶点？', en: 'A regular polyhedron has 12 pentagrams as faces, and 3 of them meet at every vertex. How many vertices does it have?' },
      options: [{ de: '20', zh: '20', en: '20' }, { de: '12', zh: '12', en: '12' }, { de: '30', zh: '30', en: '30' }, { de: '60', zh: '60', en: '60' }],
      answer: 0,
      explain: { de: 'E = F · n / q = 12 · 5 / 3 = 20. Das ist das große Sterndodekaeder.', zh: 'E = F · n / q = 12 · 5 / 3 = 20。这就是大星形十二面体。', en: 'V = F · n / q = 12 · 5 / 3 = 20. This is the great stellated dodecahedron.' }
    },
    {
      q: { de: 'Warum kann man aus dem Würfel durch Verlängern der Flächenebenen keinen Sternkörper erhalten?', zh: '为什么延伸正方体各面的平面得不到星形立体？', en: 'Why can you get no star solid from the cube by extending its face planes?' },
      options: [
        { de: 'Die Ebenen bilden nur drei Paare paralleler Ebenen, die außerhalb des Würfels keinen weiteren begrenzten Raumteil einschließen.', zh: '这些平面只是三组平行平面，在正方体外面围不出别的有限空间部分。', en: 'The planes form just three pairs of parallel planes, which enclose no further bounded region outside the cube.' },
        { de: 'Die Flächen des Würfels sind keine regelmäßigen Vielecke.', zh: '正方体的面不是正多边形。', en: 'The faces of a cube are not regular polygons.' },
        { de: 'Der Würfel hat zu wenige Ecken.', zh: '正方体的顶点太少。', en: 'The cube has too few vertices.' }
      ],
      answer: 0,
      explain: { de: 'Alle anderen Stücke, in die die 6 Ebenen den Raum teilen, reichen ins Unendliche.', zh: '这 6 个平面把空间分成的其他部分都延伸到无穷远。', en: 'All the other pieces into which the 6 planes divide space stretch to infinity.' }
    },
    {
      q: { de: 'Alle drei Sternstufen entstehen aus demselben Dodekaeder durch Verlängern der Ebenen. Welche beiden Körper haben dann dieselben 12 Flächenebenen und dieselben 12 Ecken?', zh: '三个星形化阶段都由同一个正十二面体延伸平面得到。哪两个立体的 12 个面所在的平面相同、12 个顶点也相同？', en: 'All three stellation stages arise from the same dodecahedron by extending its planes. Which two solids then have the same 12 face planes and the same 12 vertices?' },
      options: [
        { de: 'kleines Sterndodekaeder und großes Dodekaeder', zh: '小星形十二面体和大十二面体', en: 'small stellated dodecahedron and great dodecahedron' },
        { de: 'Dodekaeder und großes Sterndodekaeder', zh: '正十二面体和大星形十二面体', en: 'dodecahedron and great stellated dodecahedron' },
        { de: 'großes Dodekaeder und großes Sterndodekaeder', zh: '大十二面体和大星形十二面体', en: 'great dodecahedron and great stellated dodecahedron' }
      ],
      answer: 0,
      explain: { de: 'In jeder Ebene liegen Pentagramm und Fünfeck mit denselben 5 Spitzen.', zh: '在每个平面里，五角星和五边形有相同的 5 个尖端。', en: 'In each plane the pentagram and the pentagon share the same 5 tips.' }
    }
  ],
  ledger: [
    { v: -6, calc: () => 12 - 12 * 5 / 2 + 12, note: 'V−E+F of small stellated / great dodecahedron' },
    { v: 30, calc: () => 12 * 5 / 2, note: 'edges' },
    { v: 12, calc: () => 12 * 5 / 5, note: 'vertices q=5' },
    { v: 20, calc: () => 12 * 5 / 3, note: 'vertices great stellated dodecahedron' },
    { v: 2, calc: () => 12 - 30 + 20, note: 'V−E+F great icosahedron' },
    { v: 32, calc: () => 12 + 20, note: 'vertices of visible surface' },
    { v: 90, calc: () => 30 + 12 * 5, note: 'edges of visible surface' },
    { v: 60, calc: () => 12 * 5, note: 'triangles of visible surface' }
  ]
});
