/* G-D05 · Wissen: Raumfüllende Körper / 填满空间的立体 / Space-filling solids */
Lab.deep({
  id: 'G-D05',
  lead: {
    de: 'Gleiche Körper füllen den Raum, wenn man sie ohne Lücken und ohne Überlappung aneinanderlegen kann. Dafür müssen die [[flaechenwinkel|Flächenwinkel]] um eine Kante, an der sie zusammenstoßen, genau **360°** ergeben.',
    zh: '如果相同的立体能无缝、不重叠地拼在一起，它们就能填满空间。为此，在它们相接的一条棱周围，[[flaechenwinkel]]之和必须正好是 **360°**。',
    en: 'Identical solids fill space if you can put them together without gaps and without overlap. For this, the [[flaechenwinkel|dihedral angles]] around an edge where they meet must add up to exactly **360°**.'
  },
  seen: {
    de: `In der Ansicht **um eine Kante** hast du Körper um eine gemeinsame Kante gelegt. Zuerst kamen die Würfel dran; beim Tetraeder hast du vorher eine Vermutung abgegeben. Jeder wurde um seinen Flächenwinkel weitergedreht. Das Diagramm zeigte diese Winkel als Kreisausschnitte, eine Überlappung rot. Die Anzeige rechnete die Summe aus, zum Beispiel so:

<table><tr><th>Körper an der Kante</th><th>Winkelsumme</th><th>Ergebnis</th></tr><tr><td>3 Würfel</td><td>270,0°</td><td>Lücke von 90,0°</td></tr><tr><td>4 Würfel</td><td>360,0°</td><td>passt genau</td></tr><tr><td>5 Tetraeder</td><td>352,6°</td><td>Lücke von 7,4°</td></tr><tr><td>6 Tetraeder</td><td>423,2°</td><td>63,2° zu viel</td></tr><tr><td>2 Tetraeder und 2 Oktaeder, abwechselnd</td><td>360,0°</td><td>passt genau</td></tr><tr><td>3 Dodekaeder</td><td>349,7°</td><td>Lücke von 10,3°</td></tr><tr><td>4 Dodekaeder</td><td>466,3°</td><td>106,3° zu viel</td></tr><tr><td>3 Rhombendodekaeder</td><td>360,0°</td><td>passt genau</td></tr></table>

In der Ansicht **Packung** hast du zuerst ein Rhombendodekaeder mit seinen 12 Nachbarn gesehen, also 13 Zellen, auseinandergezogen. Dann hast du den **Oktaederstumpf** gewählt (15 Zellen) und den Regler **auseinanderziehen** auf 0 geschoben: Die Körper schlossen sich ohne Lücke.`,
    zh: `在**绕一条棱**的视图里，你把立体摆在一条公共棱周围。先从正方体开始；对正四面体，你事先作了猜想。每个立体都按它的二面角接着转过去。图表把这些角画成扇形，重叠部分标成红色。读数算出角度之和，例如：

<table><tr><th>棱周围的立体</th><th>角度和</th><th>结果</th></tr><tr><td>3 个正方体</td><td>270.0°</td><td>留下 90.0° 的缝隙</td></tr><tr><td>4 个正方体</td><td>360.0°</td><td>正好合拢</td></tr><tr><td>5 个正四面体</td><td>352.6°</td><td>留下 7.4° 的缝隙</td></tr><tr><td>6 个正四面体</td><td>423.2°</td><td>多出 63.2°</td></tr><tr><td>2 个四面体和 2 个八面体交替</td><td>360.0°</td><td>正好合拢</td></tr><tr><td>3 个正十二面体</td><td>349.7°</td><td>留下 10.3° 的缝隙</td></tr><tr><td>4 个正十二面体</td><td>466.3°</td><td>多出 106.3°</td></tr><tr><td>3 个菱形十二面体</td><td>360.0°</td><td>正好合拢</td></tr></table>

在**堆砌**视图里，你先看到一个菱形十二面体和它的 12 个邻居，共 13 个单元，彼此拉开。然后你选了**截角八面体**（15 个单元），把**拉开**滑块移到 0：这些立体无缝地合拢了。`,
    en: `In the view **around an edge** you placed solids around a common edge. You started with cubes; for the tetrahedron you first made a guess. Each one was turned on by its dihedral angle. The diagram showed these angles as sectors, with an overlap in red. The readout added them up, for example:

<table><tr><th>Solids at the edge</th><th>Angle sum</th><th>Result</th></tr><tr><td>3 cubes</td><td>270.0°</td><td>gap of 90.0°</td></tr><tr><td>4 cubes</td><td>360.0°</td><td>fits exactly</td></tr><tr><td>5 tetrahedra</td><td>352.6°</td><td>gap of 7.4°</td></tr><tr><td>6 tetrahedra</td><td>423.2°</td><td>63.2° too much</td></tr><tr><td>2 tetrahedra and 2 octahedra, alternating</td><td>360.0°</td><td>fits exactly</td></tr><tr><td>3 dodecahedra</td><td>349.7°</td><td>gap of 10.3°</td></tr><tr><td>4 dodecahedra</td><td>466.3°</td><td>106.3° too much</td></tr><tr><td>3 rhombic dodecahedra</td><td>360.0°</td><td>fits exactly</td></tr></table>

In the **packing** view you first saw a rhombic dodecahedron with its 12 neighbours, 13 cells in all, pulled apart. Then you chose the **truncated octahedron** (15 cells) and moved the slider **Pull apart** to 0: the solids closed up without any gap.`
  },
  why: {
    de: `**Warum 360°?** Schneide die Körper an der Kante senkrecht zu ihr durch. Im Schnitt erscheint jeder Körper als Winkel, der so groß ist wie sein Flächenwinkel. Um den Punkt herum ist genau ein Vollwinkel Platz: Bei weniger bleibt eine Lücke, bei mehr eine Überlappung. Treffen sich lauter gleiche Körper mit demselben Winkel Kante an Kante, muss 360° also ein ganzzahliges Vielfaches des Flächenwinkels sein.

**Der Winkel des regelmäßigen [[tetraeder|Tetraeders]].** Nimm die Kantenlänge a und die Mitte M einer Kante. Von M führt in beiden Nachbarflächen eine Höhe h = a·√3/2 zur gegenüberliegenden Ecke. Diese beiden Ecken haben den Abstand a. Der Kosinussatz gibt a² = 2h² − 2h² · cos δ, also cos δ = 1/3 und δ ≈ 70,5°. Weil 360 : 70,53 ≈ 5,1 keine ganze Zahl ist, passt keine Anzahl.

**Tetraeder und Oktaeder.** Schneide von einem Tetraeder der Kantenlänge 2a an den vier Ecken je ein Tetraeder der Kantenlänge a ab. Übrig bleibt ein Oktaeder. An einer seiner Kanten, die in einer Fläche des großen Tetraeders liegt, ergänzen sich Oktaederwinkel und Winkel des kleinen Tetraeders zu einem gestreckten Winkel. Also ist der Oktaederwinkel 180° − δ ≈ 109,5°, und 2δ + 2(180° − δ) = 360° gilt exakt.

**Füllen beide wirklich den ganzen Raum?** Nimm ein Würfelgitter und färbe seine Gitterpunkte abwechselnd rot und blau, sodass Nachbarn verschiedene Farben haben. In jedem Würfel bilden die 4 roten Ecken ein regelmäßiges Tetraeder. Übrig bleibt an jeder blauen Ecke eine kleine Pyramide. Um jeden blauen Punkt stoßen 8 solche Pyramiden zusammen und bilden ein Oktaeder. Auf jeden Würfel kommt also 1 Tetraeder, aber nur ein halber blauer Punkt und damit ein halbes Oktaeder: Es sind doppelt so viele Tetraeder wie Oktaeder.

**Warum füllt das Rhombendodekaeder wirklich den ganzen Raum?** Färbe ein Würfelgitter wie ein Schachbrett schwarz und weiß. Zerlege jeden weißen Würfel von seiner Mitte aus in 6 Pyramiden, je eine über jeder Seitenfläche. Klebe jede Pyramide an den schwarzen Nachbarwürfel. Jeder schwarze Würfel bekommt so 6 flache Hüte, und nichts bleibt übrig. Die Seitenflächen der Pyramiden sind um 45° gegen ihre Grundfläche geneigt. An jeder Würfelkante ist 45° + 90° + 45° = 180°: Zwei Dreiecke bilden zusammen eine Raute. Es entstehen 12 Rauten, also ein Rhombendodekaeder.

**Der Oktaederstumpf.** Ordne Punkte wie die Ecken und Mittelpunkte eines Würfelgitters an. Jedem Punkt gehört alles, was ihm näher ist als jedem anderen Punkt. So gehört jeder Ort zu einer Zelle, und Zellen überlappen nicht. Diese Zellen sind Oktaederstümpfe: Die 8 nächsten Nachbarpunkte erzeugen die Sechsecke, die 6 übernächsten die Quadrate. Nach derselben Idee entstehen, mit anders angeordneten Punkten, auch Würfel und Rhombendodekaeder.

Ein Vergleich: Beim Fliesenlegen müssen an jedem Eckpunkt die Winkel 360° ergeben. Im Raum prüft man dasselbe an jeder Kante.`,
    zh: `**为什么是 360°？** 在棱处垂直于棱把这些立体切开。截面上，每个立体表现为一个角，大小等于它的二面角。一点周围正好只容得下一个周角：少了就留缝隙，多了就重叠。如果相同的立体以同一个二面角棱对棱相接，360° 就必须是这个角的整数倍。

**[[tetraeder]]的二面角。** 设棱长为 a，M 是一条棱的中点。在两个相邻面内，从 M 各有一条高 h = a·√3/2 通向对面的顶点。这两个顶点相距 a。由余弦定理 a² = 2h² − 2h² · cos δ，得 cos δ = 1/3，δ ≈ 70.5°。因为 360 : 70.53 ≈ 5.1 不是整数，任何个数都不能正好合适。

**四面体和八面体。** 从棱长为 2a 的四面体的四个角各切下一个棱长为 a 的小四面体，剩下的是一个八面体。在它位于大四面体某个面内的棱上，八面体的二面角与小四面体的二面角合成一个平角。所以八面体的二面角是 180° − δ ≈ 109.5°，而 2δ + 2(180° − δ) = 360° 是精确成立的。

**这两种立体真能填满整个空间吗？** 取一个立方体网格，把格点交替涂成红、蓝两色，使相邻格点颜色不同。在每个立方体中，4 个红色顶点构成一个正四面体。剩下的是每个蓝色顶点处的一个小棱锥。在每个蓝点周围，8 个这样的棱锥合在一起，组成一个八面体。因此每个立方体对应 1 个四面体，却只对应半个蓝点，也就是半个八面体：四面体的个数是八面体的两倍。

**为什么菱形十二面体确实能填满整个空间？** 把立方体网格像棋盘一样涂成黑白两色。把每个白色立方体从中心分成 6 个棱锥，每个面上一个。把每个棱锥粘到相邻的黑色立方体上。这样每个黑色立方体得到 6 顶扁“帽子”，什么也没剩下。棱锥的侧面与底面成 45° 角。在立方体的每条棱处 45° + 90° + 45° = 180°：两个三角形合成一个菱形。共出现 12 个菱形，也就是一个菱形十二面体。

**截角八面体。** 把点按立方体网格的顶点和体心排列。把离某个点比离其他任何点都近的部分分给这个点。这样每个位置都属于某个单元，单元之间不重叠。这些单元就是截角八面体：8 个最近的邻点给出六边形面，6 个次近的邻点给出正方形面。用同样的想法，换一种点的排列，还能得到正方体和菱形十二面体。

打个比方：铺地砖时，每个顶点处的角必须合成 360°。在空间里，就要在每条棱处检验同样的事情。`,
    en: `**Why 360°?** Cut through the solids at the edge, at right angles to it. In the cross-section each solid appears as an angle as large as its dihedral angle. Around a point there is room for exactly one full turn: with less there is a gap, with more an overlap. If identical solids meet edge to edge with the same angle, 360° must therefore be a whole multiple of that dihedral angle.

**The angle of the regular [[tetraeder|tetrahedron]].** Take edge length a and the midpoint M of an edge. In both neighbouring faces an altitude h = a·√3/2 leads from M to the opposite vertex. These two vertices are a distance a apart. The cosine rule gives a² = 2h² − 2h² · cos δ, so cos δ = 1/3 and δ ≈ 70.5°. Since 360 : 70.53 ≈ 5.1 is not a whole number, no number of copies fits.

**Tetrahedron and octahedron.** From a tetrahedron of edge 2a cut off a tetrahedron of edge a at each of the four corners. An octahedron remains. At one of its edges lying in a face of the large tetrahedron, the octahedron angle and the angle of the small tetrahedron make a straight angle. So the octahedron angle is 180° − δ ≈ 109.5°, and 2δ + 2(180° − δ) = 360° holds exactly.

**Do the two really fill all of space?** Take a grid of cubes and colour its grid points red and blue in turn, so that neighbours differ. In every cube the 4 red corners form a regular tetrahedron. What remains is a small pyramid at each blue corner. Around every blue point 8 such pyramids meet and form an octahedron. So each cube contributes 1 tetrahedron but only half a blue point, that is half an octahedron: there are twice as many tetrahedra as octahedra.

**Why does the rhombic dodecahedron really fill all of space?** Colour a grid of cubes black and white like a chessboard. Cut each white cube from its centre into 6 pyramids, one over each face. Glue every pyramid to the black neighbouring cube. Each black cube gets 6 flat hats, and nothing is left over. The side faces of the pyramids are inclined at 45° to their base. At every cube edge 45° + 90° + 45° = 180°: two triangles together form a rhombus. There are 12 rhombi, so it is a rhombic dodecahedron.

**The truncated octahedron.** Arrange points like the vertices and centres of a grid of cubes. Give each point everything that is closer to it than to any other point. Then every place belongs to a cell, and cells do not overlap. These cells are truncated octahedra: the 8 nearest neighbouring points produce the hexagons, the 6 next nearest the squares. The same idea, with points arranged differently, also gives cubes and rhombic dodecahedra.

A comparison: when you lay tiles, the angles at every corner point must make 360°. In space you check the same thing at every edge.`
  },
  formula: {
    intro: {
      de: 'Die notwendige Bedingung an einer Kante für die Flächenwinkel δ₁, δ₂, … der dort zusammenstoßenden Körper:',
      zh: '一条棱处的必要条件（δ₁、δ₂、…… 是在此相接的各立体的二面角）：',
      en: 'The necessary condition at an edge, for the dihedral angles δ₁, δ₂, … of the solids meeting there:'
    },
    eq: { de: 'δ₁ + δ₂ + … + δₙ = 360°    bei n gleichen Winkeln: n · δ = 360°', zh: 'δ₁ + δ₂ + … + δₙ = 360°    n 个角相等时：n · δ = 360°', en: 'δ₁ + δ₂ + … + δₙ = 360°    n equal angles: n · δ = 360°' },
    read: {
      de: 'Die Summe der Flächenwinkel um die Kante ist 360 Grad.',
      zh: '棱周围二面角之和等于 360 度。',
      en: 'The sum of the dihedral angles around the edge is 360 degrees.'
    },
    symbols: [
      ['δ', { de: 'Flächenwinkel eines Körpers an der Kante, in Grad', zh: '立体在这条棱处的二面角，单位：度', en: 'dihedral angle of a solid at the edge, in degrees' }],
      ['n', { de: 'Zahl der Körper an der Kante', zh: '棱周围的立体个数', en: 'number of solids at the edge' }]
    ],
    example: {
      de: `Würfel: 4 · 90° = 360°. Rhombendodekaeder: 3 · 120° = 360°. Dodekaeder: 360 : 116,57 ≈ 3,09, keine ganze Zahl.

Oktaederstumpf: An einer Kante treffen ein Sechseck-Sechseck-Winkel und zwei Sechseck-Quadrat-Winkel zusammen: 109,47° + 2 · 125,26° ≈ 360°.`,
      zh: `正方体：4 · 90° = 360°。菱形十二面体：3 · 120° = 360°。正十二面体：360 : 116.57 ≈ 3.09，不是整数。

截角八面体：一条棱处有一个六边形-六边形二面角和两个六边形-正方形二面角：109.47° + 2 · 125.26° ≈ 360°。`,
      en: `Cube: 4 · 90° = 360°. Rhombic dodecahedron: 3 · 120° = 360°. Dodecahedron: 360 : 116.57 ≈ 3.09, not a whole number.

Truncated octahedron: at an edge one hexagon–hexagon angle and two hexagon–square angles meet: 109.47° + 2 · 125.26° ≈ 360°.`
    },
    deeper: {
      de: 'Die 120° des Rhombendodekaeders folgen aus den Normalen zweier Nachbarflächen, etwa (1, 1, 0) und (1, 0, 1). Ihr Skalarprodukt ist 1, beide haben die Länge √2, also ist der Kosinus 1/2 und der Winkel zwischen den Normalen 60°. Der Flächenwinkel ist 180° − 60° = 120°. Beim Oktaederstumpf liefern die Normalen (1, 1, 1) und (1, 1, −1) den Kosinus 1/3, also 180° − 70,53° = 109,47°. Die Normalen (1, 0, 0) und (1, 1, 1) liefern 1/√3, also 180° − 54,74° = 125,26°. Beim Dodekaeder ist cos δ = −1/√5, also δ ≈ 116,57°.',
      zh: '菱形十二面体的 120° 可由两个相邻面的法向量得出，例如 (1, 1, 0) 和 (1, 0, 1)。它们的数量积是 1，长度都是 √2，所以余弦为 1/2，法向量夹角为 60°，二面角是 180° − 60° = 120°。对截角八面体，法向量 (1, 1, 1) 和 (1, 1, −1) 给出余弦 1/3，即 180° − 70.53° = 109.47°。法向量 (1, 0, 0) 和 (1, 1, 1) 给出 1/√3，即 180° − 54.74° = 125.26°。对正十二面体，cos δ = −1/√5，所以 δ ≈ 116.57°。',
      en: 'The 120° of the rhombic dodecahedron follows from the normals of two neighbouring faces, for example (1, 1, 0) and (1, 0, 1). Their scalar product is 1 and both have length √2, so the cosine is 1/2 and the angle between the normals is 60°. The dihedral angle is 180° − 60° = 120°. For the truncated octahedron the normals (1, 1, 1) and (1, 1, −1) give cosine 1/3, so 180° − 70.53° = 109.47°. The normals (1, 0, 0) and (1, 1, 1) give 1/√3, so 180° − 54.74° = 125.26°. For the dodecahedron cos δ = −1/√5, so δ ≈ 116.57°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Geht die Winkelsumme an der Kante auf, füllt der Körper den Raum.“', zh: '“只要棱处的角度和合适，这个立体就能填满空间。”', en: '"If the angle sum at an edge works out, the solid fills space."' },
      fix: { de: 'Die Bedingung ist nur notwendig. Sie prüft eine einzige Kante. Die Körper müssen auch an den Ecken, an den Flächen und beim Weiterbauen überall zusammenpassen. Dafür braucht man eine Konstruktion wie oben.', zh: '这个条件只是必要条件，它只检验一条棱。立体在顶点处、面上以及继续拼接时处处都必须吻合。要证明这一点，需要像上面那样给出构造。', en: 'The condition is only necessary. It checks a single edge. The solids must also fit at the vertices, on the faces and everywhere as you keep building. For that you need a construction like the ones above.' }
    },
    {
      claim: { de: '„Tetraeder sind die einfachsten Körper, also füllen sie den Raum bestimmt.“', zh: '“四面体是最简单的立体，所以一定能填满空间。”', en: '"Tetrahedra are the simplest solids, so they surely fill space."' },
      fix: { de: 'Regelmäßige Tetraeder tun das nicht: 70,5° geht nicht in 360° auf. Gewisse unregelmäßige Tetraeder füllen den Raum dagegen sehr wohl. Die Aussage gilt also nur für das regelmäßige.', zh: '正四面体不行：360° 不是 70.5° 的整数倍。但某些不规则的四面体确实能填满空间。所以这个结论只针对正四面体。', en: 'Regular tetrahedra do not: 70.5° does not divide 360°. Certain irregular tetrahedra, however, do fill space. So the statement concerns only the regular one.' }
    },
    {
      claim: { de: '„Von den platonischen Körpern füllen mehrere allein den Raum.“', zh: '“正多面体中有好几种单独就能填满空间。”', en: '"Several of the Platonic solids fill space on their own."' },
      fix: { de: 'Unter den fünf [[platonisch|platonischen Körpern]] schafft es nur der Würfel. Die Flächenwinkel der anderen (etwa 70,5°, 109,5°, 116,6° und 138,2°) gehen nicht in 360° auf.', zh: '在五种[[platonisch]]里，只有正方体做得到。其他几种的二面角（约 70.5°、109.5°、116.6° 和 138.2°）都不能整除 360°。', en: 'Among the five [[platonisch|Platonic solids]] only the cube manages it. The dihedral angles of the others (about 70.5°, 109.5°, 116.6° and 138.2°) do not divide 360°.' }
    }
  ],
  life: {
    de: `**Natur:** Die Zellen einer Bienenwabe sind sechseckige Röhren, deren Boden annähernd aus drei Rauten besteht, wie bei einem Rhombendodekaeder. Granatkristalle wachsen oft in der Form eines Rhombendodekaeders.

**Technik:** Raumfachwerke, etwa für weite Dächer, nutzen häufig das Gitter aus Tetraedern und Oktaedern: Die Stäbe bilden lauter Dreiecke.

**Forschung:** Lord Kelvin vermutete 1887, dass eine leicht gewölbte Form des Oktaederstumpfs den Raum in gleich große Zellen mit der kleinsten Trennfläche teilt. 1993 fanden Weaire und Phelan eine noch bessere Aufteilung mit zwei Zellformen. Sie diente als Vorbild für die Schwimmhalle „Water Cube“ der Olympischen Spiele 2008 in Peking.

Als Nächstes folgt **Kartenprojektionen: die Erde auf Papier**: Wie bringt man eine gekrümmte Kugel auf ein flaches Blatt?`,
    zh: `**自然：** 蜂巢的巢房是六边形管，底部近似由三个菱形组成，和菱形十二面体一样。石榴石晶体常长成菱形十二面体的形状。

**技术：** 例如大跨度屋顶用的空间桁架，常采用四面体加八面体的网格：杆件组成的全是三角形。

**研究：** 开尔文勋爵在 1887 年猜想，略微弯曲的截角八面体把空间分成等大单元时，分隔面积最小。1993 年，韦尔和费伦用两种单元找到了更好的分法。它成为 2008 年北京奥运会游泳馆“水立方”的设计原型。

下一课是**地图投影：把地球画到纸上**：弯曲的球面怎样画到平的纸上？`,
    en: `**Nature:** The cells of a honeycomb are hexagonal tubes whose floor consists roughly of three rhombi, as in a rhombic dodecahedron. Garnet crystals often grow in the shape of a rhombic dodecahedron.

**Engineering:** Space frames, for example for wide roofs, often use the lattice of tetrahedra and octahedra: the struts form nothing but triangles.

**Research:** In 1887 Lord Kelvin conjectured that a slightly curved form of the truncated octahedron divides space into equal cells with the least separating area. In 1993 Weaire and Phelan found an even better division using two cell shapes. It was the model for the "Water Cube" swimming hall of the 2008 Olympic Games in Beijing.

Next comes **Map projections: the Earth on paper**: how do you get a curved sphere onto a flat sheet?`
  },
  quiz: [
    {
      q: { de: 'Ein Körper hat an jeder Kante den Flächenwinkel 100°. Was folgt daraus für das lückenlose Füllen des Raums mit lauter Exemplaren dieses Körpers, die sich Kante an Kante treffen?', zh: '一个立体每条棱处的二面角都是 100°。只用这种立体、让它们棱对棱相接，对无缝填满空间有什么结论？', en: 'A solid has a dihedral angle of 100° at every edge. What follows for filling space without gaps using only copies of it that meet edge to edge?' },
      options: [
        { de: 'Es ist unmöglich, weil 360° kein ganzzahliges Vielfaches von 100° ist.', zh: '不可能，因为 360° 不是 100° 的整数倍。', en: 'It is impossible, because 360° is not a whole multiple of 100°.' },
        { de: 'Es ist möglich mit 4 Körpern je Kante.', zh: '可以，每条棱处放 4 个。', en: 'It is possible with 4 solids per edge.' },
        { de: 'Es ist möglich, wenn man 3 Körper etwas dreht.', zh: '可以，只要把 3 个立体稍微转一下。', en: 'It is possible if you turn 3 solids a little.' }
      ],
      answer: 0,
      explain: { de: '3 · 100° = 300° lässt eine Lücke, 4 · 100° = 400° überlappt.', zh: '3 · 100° = 300° 留下缝隙，4 · 100° = 400° 会重叠。', en: '3 · 100° = 300° leaves a gap, 4 · 100° = 400° overlaps.' }
    },
    {
      q: { de: 'An einer Kante treffen regelmäßige Tetraeder (≈ 70,5°) und Oktaeder (≈ 109,5°) zusammen und schließen sie genau. Welche Kombination ist das?', zh: '一条棱处由正四面体（≈ 70.5°）和正八面体（≈ 109.5°）恰好围满。是哪种组合？', en: 'At an edge, regular tetrahedra (≈ 70.5°) and octahedra (≈ 109.5°) close it exactly. Which combination is it?' },
      options: [
        { de: '2 Tetraeder und 2 Oktaeder', zh: '2 个四面体和 2 个八面体', en: '2 tetrahedra and 2 octahedra' },
        { de: '3 Tetraeder und 1 Oktaeder', zh: '3 个四面体和 1 个八面体', en: '3 tetrahedra and 1 octahedron' },
        { de: '1 Tetraeder und 2 Oktaeder', zh: '1 个四面体和 2 个八面体', en: '1 tetrahedron and 2 octahedra' }
      ],
      answer: 0,
      explain: { de: 'Tetraeder- und Oktaederwinkel ergänzen sich zu 180°; zweimal ein solches Paar gibt 360°. Die anderen Summen sind etwa 321,1° und 289,5°.', zh: '四面体角与八面体角之和为 180°，两对就是 360°。其他两种的和约为 321.1° 和 289.5°。', en: 'The tetrahedron and octahedron angles add to 180°; two such pairs give 360°. The other sums are about 321.1° and 289.5°.' }
    },
    {
      q: { de: 'Beim Zerlegen der weißen Würfel eines Schachbrettgitters in Pyramiden entstehen Rhombendodekaeder. Welches Volumen hat ein solches, wenn jeder Würfel das Volumen 1 hat?', zh: '把棋盘式立方体网格中的白色立方体分成棱锥，得到菱形十二面体。如果每个立方体体积为 1，一个菱形十二面体的体积是多少？', en: 'Cutting the white cubes of a chessboard grid into pyramids gives rhombic dodecahedra. What is the volume of one, if each cube has volume 1?' },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '1,5', zh: '1.5', en: '1.5' }, { de: '7', zh: '7', en: '7' }],
      answer: 0,
      explain: { de: 'Der schwarze Würfel bekommt 6 Pyramiden mit je 1/6 Volumen: 1 + 6 · 1/6 = 2.', zh: '黑色立方体得到 6 个体积各为 1/6 的棱锥：1 + 6 · 1/6 = 2。', en: 'The black cube gets 6 pyramids of volume 1/6 each: 1 + 6 · 1/6 = 2.' }
    }
  ],
  ledger: [
    { v: 270, calc: () => 3 * 90, note: '3 cubes' },
    { v: 90, calc: () => 360 - 3 * 90, note: 'gap 3 cubes' },
    { v: 360, calc: () => 4 * 90, note: '4 cubes' },
    { v: 70.5, calc: () => Math.acos(1 / 3) * 180 / Math.PI, note: 'tetrahedron dihedral' },
    { v: 109.5, calc: () => 180 - Math.acos(1 / 3) * 180 / Math.PI, note: 'octahedron dihedral' },
    { v: 352.6, calc: () => 5 * Math.acos(1 / 3) * 180 / Math.PI, note: '5 tetrahedra' },
    { v: 7.4, calc: () => 360 - 5 * Math.acos(1 / 3) * 180 / Math.PI, note: 'gap' },
    { v: 423.2, calc: () => 6 * Math.acos(1 / 3) * 180 / Math.PI, note: '6 tetrahedra' },
    { v: 63.2, calc: () => 6 * Math.acos(1 / 3) * 180 / Math.PI - 360, note: 'overlap' },
    { v: 116.6, calc: () => 180 - Math.atan(2) * 180 / Math.PI, note: 'dodecahedron dihedral' },
    { v: 349.7, calc: () => 3 * (180 - Math.atan(2) * 180 / Math.PI), note: '3 dodecahedra' },
    { v: 10.3, calc: () => 360 - 3 * (180 - Math.atan(2) * 180 / Math.PI), note: 'gap' },
    { v: 466.3, calc: () => 4 * (180 - Math.atan(2) * 180 / Math.PI), note: '4 dodecahedra' },
    { v: 106.3, calc: () => 4 * (180 - Math.atan(2) * 180 / Math.PI) - 360, note: 'overlap' },
    { v: 13, calc: () => 1 + 12, note: 'rhombic cells in the stack' },
    { v: 15, calc: () => 1 + 8 + 6, note: 'truncated octahedron cells' },
    { v: 5.1, calc: () => 360 / (Math.acos(1 / 3) * 180 / Math.PI), note: '360/70.53' },
    { v: 70.53, calc: () => Math.acos(1 / 3) * 180 / Math.PI, note: 'normal angle' },
    { v: 116.57, calc: () => 180 - Math.atan(2) * 180 / Math.PI, note: 'dodecahedron' },
    { v: 3.09, calc: () => 360 / (180 - Math.atan(2) * 180 / Math.PI), note: '360/116.57' },
    { v: 109.47, calc: () => 180 - Math.acos(1 / 3) * 180 / Math.PI, note: 'hex-hex' },
    { v: 125.26, calc: () => 180 - Math.acos(1 / Math.sqrt(3)) * 180 / Math.PI, note: 'hex-square' },
    { v: 54.74, calc: () => Math.acos(1 / Math.sqrt(3)) * 180 / Math.PI, note: 'normal angle' },
    { v: 138.2, calc: () => 180 - Math.acos(Math.sqrt(5) / 3) * 180 / Math.PI, note: 'icosahedron dihedral' },
    { v: 321.1, calc: () => 3 * Math.acos(1 / 3) * 180 / Math.PI + 180 - Math.acos(1 / 3) * 180 / Math.PI, note: '3T+1O' },
    { v: 289.5, calc: () => Math.acos(1 / 3) * 180 / Math.PI + 2 * (180 - Math.acos(1 / 3) * 180 / Math.PI), note: '1T+2O' },
    { v: 300, calc: () => 3 * 100, note: 'quiz: 3 x 100' },
    { v: 400, calc: () => 4 * 100, note: 'quiz: 4 x 100' },
    { v: 45, calc: () => Math.atan(0.5 / 0.5) * 180 / Math.PI, note: 'pyramid face slope' },
    { v: 180, calc: () => 45 + 90 + 45, note: 'straight angle at cube edge' },
    { v: 120, calc: () => 180 - Math.acos(1 / 2) * 180 / Math.PI, note: 'rhombic dodecahedron dihedral' }
  ]
});
