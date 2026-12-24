/* G-D03 · Wissen: Duale Polyeder / 对偶多面体 / Dual polyhedra */
Lab.deep({
  id: 'G-D03',
  lead: {
    de: 'Zu jedem [[platonisch|platonischen Körper]] gehört ein Partner, der [[dual|duale Körper]]: Jede Fläche wird zu einer Ecke, jede Ecke zu einer Fläche, und jede Kante bekommt genau eine Partnerkante. Deshalb tauschen Ecken- und Flächenzahl ihre Plätze, die Kantenzahl bleibt.',
    zh: '每个[[platonisch|正多面体]]都有一个搭档，即它的[[dual|对偶多面体]]：每个面变成一个顶点，每个顶点变成一个面，每条棱恰好对应一条搭档棱。因此顶点数和面数互换，棱数不变。',
    en: 'Every [[platonisch|Platonic solid]] has a partner, its [[dual|dual solid]]: each face becomes a vertex, each vertex becomes a face, and each edge gets exactly one partner edge. So the numbers of vertices and faces swap places, while the number of edges stays the same.'
  },
  seen: {
    de: `Im Labor siehst du den Ausgangskörper mit durchscheinenden blauen Flächen und dunklen Kanten. Schaltest du **dualen Körper zeigen** ein, erscheint sein Partner als rotes Kantengerüst mit roten Eckpunkten. Daneben zeigt das Diagramm die Anzahlen beider Körper.

Beim **Würfel** hast du zuerst vorhergesagt, welcher Partner zu seinen 6 Flächen gehört, und dann das Oktaeder gesehen. Jede rote Kante kreuzt eine Würfelkante im rechten Winkel. Die grüne [[kantenkugel|Kantenkugel]] berührt alle Würfelkanten in ihren Mitten, und genau dort liegen auch die Kreuzungspunkte.

Dann kamen **Dodekaeder** und **[[tetraeder|Tetraeder]]**:

<table><tr><th>Körper</th><th>Ecken</th><th>Kanten</th><th>Flächen</th><th>dualer Körper</th></tr><tr><td>Würfel</td><td>8</td><td>12</td><td>6</td><td>Oktaeder (6, 12, 8)</td></tr><tr><td>Dodekaeder</td><td>20</td><td>30</td><td>12</td><td>Ikosaeder (12, 30, 20)</td></tr><tr><td>Tetraeder</td><td>4</td><td>6</td><td>4</td><td>Tetraeder (4, 6, 4)</td></tr></table>

Zum Schluss hast du mit dem Regler **Größe des dualen Körpers** das duale Tetraeder auf 1,4 vergrößert. Seine Ecken ragen dann weit heraus. Bei der Größe 1,0 bilden die beiden Tetraeder die Stella octangula, deren acht Ecken die Ecken eines Würfels sind. Bei 1,4 liegen die Ecken des zweiten Tetraeders weiter außen als die des ersten: Die acht Punkte bilden dann keinen Würfel mehr, und die beiden Kantengerüste berühren sich nicht mehr.`,
    zh: `在实验室里，你看到起始立体有半透明的蓝色面和深色的棱。打开**显示对偶多面体**，它的搭档就以红色棱架和红色顶点出现。旁边的图表给出两个立体的各项个数。

对于**正方体**，你先预测它的 6 个面对应哪个搭档，然后看到了正八面体。每条红棱都与一条正方体的棱垂直相交。绿色的[[kantenkugel|棱切球]]在各棱中点处与正方体的棱相切，交点也正好在那里。

接着是**正十二面体**和**[[tetraeder|正四面体]]**：

<table><tr><th>立体</th><th>顶点</th><th>棱</th><th>面</th><th>对偶多面体</th></tr><tr><td>正方体</td><td>8</td><td>12</td><td>6</td><td>正八面体 (6, 12, 8)</td></tr><tr><td>正十二面体</td><td>20</td><td>30</td><td>12</td><td>正二十面体 (12, 30, 20)</td></tr><tr><td>正四面体</td><td>4</td><td>6</td><td>4</td><td>正四面体 (4, 6, 4)</td></tr></table>

最后，你用滑块**对偶多面体的大小**把对偶的四面体放大到 1.4，它的顶点远远伸出。大小为 1.0 时，两个四面体构成星形八面体，它的八个顶点就是一个正方体的顶点。大小为 1.4 时，第二个四面体的顶点比第一个的更靠外：这八个点不再构成正方体，两组棱架的棱也不再相交。`,
    en: `In the lab you see the starting solid with translucent blue faces and dark edges. Switch on **Show the dual solid** and its partner appears as a red edge frame with red vertices. Next to it the diagram shows the counts for both solids.

For the **cube** you first predicted which partner belongs to its 6 faces, and then saw the octahedron. Every red edge crosses an edge of the cube at right angles. The green [[kantenkugel|midsphere]] touches all cube edges at their midpoints, and the crossing points lie exactly there.

Then came the **dodecahedron** and the **[[tetraeder|tetrahedron]]**:

<table><tr><th>solid</th><th>vertices</th><th>edges</th><th>faces</th><th>dual solid</th></tr><tr><td>cube</td><td>8</td><td>12</td><td>6</td><td>octahedron (6, 12, 8)</td></tr><tr><td>dodecahedron</td><td>20</td><td>30</td><td>12</td><td>icosahedron (12, 30, 20)</td></tr><tr><td>tetrahedron</td><td>4</td><td>6</td><td>4</td><td>tetrahedron (4, 6, 4)</td></tr></table>

Finally you used the slider **Size of the dual solid** to enlarge the dual tetrahedron to 1.4. Its corners then stick far out. At size 1.0 the two tetrahedra form the stella octangula, whose eight corners are the corners of a cube. At 1.4 the corners of the second tetrahedron lie further out than those of the first: the eight points no longer form a cube, and the edges of the two frames no longer meet.`
  },
  why: {
    de: `**Die Konstruktion.** Setze in die Mitte jeder Fläche einen Punkt und verbinde zwei Punkte, wenn die Flächen eine Kante gemeinsam haben. Rund um eine Ecke, an der q Flächen zusammentreffen, liegen dann q neue Punkte im Ring. Bei einem regelmäßigen Körper liegen sie aus Symmetriegründen in einer Ebene und bilden ein regelmäßiges q-Eck. Aus der Ecke wird also eine Fläche.

**Warum die Zahlen tauschen.** Jede alte Fläche liefert genau eine neue Ecke, jede alte Ecke genau eine neue Fläche. Jede alte Kante trennt zwei Flächen und liefert genau eine neue Kante zwischen deren Mittelpunkten. Darum bleibt K gleich, und E und F tauschen. Auch die Eulersche Polyederformel E − K + F = 2 bleibt erfüllt, weil E und F nur ihre Plätze wechseln.

**Warum das Tetraeder selbstdual ist.** Es hat 4 Ecken und 4 Flächen, an jeder Ecke treffen 3 Flächen zusammen. Die vier Flächenmitten bilden wieder ein regelmäßiges Tetraeder, nur „auf dem Kopf“.

**Warum sich die Kanten senkrecht kreuzen.** Sei O der Mittelpunkt, M die Mitte einer Kante, ρ = OM der Radius der Kantenkugel, C die Mitte einer angrenzenden Fläche und r = OC. Die Ebene durch O, C und M steht senkrecht zur Kante und enthält deshalb auch den Mittelpunkt der zweiten angrenzenden Fläche. Das Dreieck OCM hat bei C einen rechten Winkel, also ist cos α = r/ρ mit dem Winkel α bei O. Lege nun in der Ebene durch O, C und M die Gerade durch M senkrecht zu OM. Sie schneidet den Strahl OC im Abstand ρ/cos α = ρ²/r. Dieser Abstand ist für beide Nachbarflächen der Kante gleich. Wählt man die neuen Ecken in diesem Abstand, liegen beide auf dieser Geraden. Die neue Kante geht also durch M. Sie steht senkrecht auf OM, berührt dort die Kugel, und sie steht senkrecht auf der alten Kante, weil diese senkrecht zur Ebene OCM ist. Die passende Größe ist im Labor die Größe 1,0.

Stell dir die beiden wie Abdruck und Gegenstück vor: Wo der eine Körper eine Spitze hat, hat der andere eine Fläche.`,
    zh: `**构造方法。** 在每个面的中心放一个点，如果两个面有公共棱，就把对应的两个点连起来。在有 q 个面相交的顶点周围，就有 q 个新点围成一圈。对正多面体来说，由对称性可知它们在同一平面内，构成一个正 q 边形。于是顶点变成了面。

**为什么个数互换。** 每个旧面恰好给出一个新顶点，每个旧顶点恰好给出一个新面。每条旧棱分隔两个面，恰好给出一条连接这两个面中心的新棱。所以 K 不变，E 和 F 互换。欧拉多面体公式 E − K + F = 2 仍然成立，因为 E 和 F 只是交换了位置。

**为什么正四面体自对偶。** 它有 4 个顶点和 4 个面，每个顶点处有 3 个面相交。四个面的中心又构成一个正四面体，只是“倒立”的。

**为什么棱垂直相交。** 设 O 为中心，M 为一条棱的中点，ρ = OM 为棱切球半径，C 为一个相邻面的中心，r = OC。过 O、C、M 的平面与这条棱垂直，因此也包含另一个相邻面的中心。三角形 OCM 在 C 处为直角，所以设 O 处的角为 α，有 cos α = r/ρ。现在在过 O、C、M 的平面内，过 M 作垂直于 OM 的直线。它与射线 OC 的交点到 O 的距离是 ρ/cos α = ρ²/r。对这条棱的两个相邻面，这个距离相同。若把新顶点取在这个距离处，两个新顶点都在这条直线上，所以新棱经过 M。它垂直于 OM，在 M 处与球相切；它也垂直于旧棱，因为旧棱垂直于平面 OCM。在实验室里，这个合适的大小就是大小 1.0。

可以把两者想象成一对互补的搭档：一个立体有尖角的地方，另一个立体就有一个面。`,
    en: `**The construction.** Put a point at the centre of each face and join two points if the faces share an edge. Around a vertex where q faces meet, q new points then lie in a ring. For a regular solid, symmetry puts them in one plane and they form a regular q-gon. So the vertex becomes a face.

**Why the numbers swap.** Each old face gives exactly one new vertex, each old vertex exactly one new face. Each old edge separates two faces and gives exactly one new edge between their centres. So the number of edges stays the same, and V and F swap. Euler’s polyhedron formula V − E + F = 2 still holds, because V and F only change places.

**Why the tetrahedron is self-dual.** It has 4 vertices and 4 faces, and 3 faces meet at each vertex. The four face centres form a regular tetrahedron again, only “upside down”.

**Why the edges cross at right angles.** Let O be the centre, M the midpoint of an edge, ρ = OM the radius of the midsphere, C the centre of an adjacent face and r = OC. The plane through O, C and M is perpendicular to the edge and therefore also contains the centre of the second adjacent face. The triangle OCM has a right angle at C, so cos α = r/ρ, where α is the angle at O. Now, in the plane through O, C and M, draw the line through M perpendicular to OM. It meets the ray OC at distance ρ/cos α = ρ²/r. This distance is the same for both faces next to the edge. If the new vertices are put at this distance, both lie on this line. So the new edge goes through M. It is perpendicular to OM, touches the sphere there, and is perpendicular to the old edge, because the old edge is perpendicular to the plane OCM. In the lab this suitable size is size 1.0.

Picture the two as complementary partners: where one solid has a point, the other has a face.`
  },
  formula: {
    intro: {
      de: 'Für regelmäßige Körper, bei denen an jeder Ecke q regelmäßige p-Ecke zusammentreffen (Schläfli-Symbol {p, q}), gilt für den Körper und seinen dualen Partner (mit Stern):',
      zh: '对每个顶点处有 q 个正 p 边形相交的正多面体（施莱夫利符号 {p, q}），原立体与其对偶（带星号）满足：',
      en: 'For regular solids where q regular p-gons meet at each vertex (Schläfli symbol {p, q}), the solid and its dual partner (with a star) satisfy:'
    },
    eq: {
      de: 'E* = F    K* = K    F* = E    q · E = 2K = p · F    {p, q} → {q, p}',
      zh: 'E* = F    K* = K    F* = E    q · E = 2K = p · F    {p, q} → {q, p}',
      en: 'V* = F    E* = E    F* = V    q · V = 2E = p · F    {p, q} → {q, p}'
    },
    read: {
      de: 'E Stern ist F, K Stern ist K, F Stern ist E. q mal E ist zwei K und ist p mal F. Beim Dualisieren werden p und q vertauscht.',
      zh: 'E 星等于 F，K 星等于 K，F 星等于 E。q 乘 E 等于 K 的两倍，也等于 p 乘 F。取对偶时 p 和 q 互换。',
      en: 'V star is F, E star is E, F star is V. q times V equals two E equals p times F. Dualising swaps p and q.'
    },
    symbols: [
      [{ de: 'E, K, F', zh: 'E, K, F', en: 'V, E, F' }, { de: 'Anzahl der Ecken, Kanten, Flächen', zh: '顶点、棱、面的个数', en: 'number of vertices, edges, faces' }],
      ['p', { de: 'Ecken pro Fläche', zh: '每个面的顶点数', en: 'corners per face' }],
      ['q', { de: 'Flächen pro Ecke', zh: '每个顶点处的面数', en: 'faces per vertex' }],
      ['*', { de: 'der duale Körper', zh: '对偶多面体', en: 'the dual solid' }]
    ],
    example: {
      de: `**Dodekaeder {5, 3}:** q · E = 3 · 20 = 60, p · F = 5 · 12 = 60, also 2K = 60 und K = 30. Sein Partner hat {3, 5}: 12 Ecken, 30 Kanten, 20 Flächen. Das ist das Ikosaeder.

**Längen:** Nimm den Radius der Kantenkugel als Längeneinheit. Der Würfel hat dann die Kantenlänge √2 ≈ 1,414 und den Flächenmittenabstand r ≈ 0,707. Die Oktaederecken liegen im Abstand ρ²/r ≈ 1,414 vom Mittelpunkt, weiter außen als die Würfelecken mit ≈ 1,225.`,
      zh: `**正十二面体 {5, 3}：** q · E = 3 · 20 = 60，p · F = 5 · 12 = 60，所以 2K = 60，K = 30。它的搭档是 {3, 5}：12 个顶点、30 条棱、20 个面，即正二十面体。

**长度：** 以棱切球半径为长度单位。此时正方体棱长为 √2 ≈ 1.414，面中心到中心点的距离 r ≈ 0.707。正八面体的顶点到中心的距离是 ρ²/r ≈ 1.414，比正方体顶点的约 1.225 更靠外。`,
      en: `**Dodecahedron {5, 3}:** q · V = 3 · 20 = 60, p · F = 5 · 12 = 60, so 2E = 60 and E = 30. Its partner has {3, 5}: 12 vertices, 30 edges, 20 faces. That is the icosahedron.

**Lengths:** take the radius of the midsphere as the unit of length. The cube then has edge length √2 ≈ 1.414 and face-centre distance r ≈ 0.707. The vertices of the octahedron lie at distance ρ²/r ≈ 1.414 from the centre, further out than the cube corners at ≈ 1.225.`
    },
    deeper: {
      de: 'Bei beliebigen konvexen Polyedern liegen die Flächenmitten rund um eine Ecke meist nicht in einer Ebene. Dann verbindet man sie nur als „Muster“ (welche Flächen grenzen aneinander) oder bildet zu jeder Flächenebene den Pol bezüglich einer Kugel mit Radius ρ, deren Mittelpunkt im Körper liegt: Aus der Ebene mit Abstand d zum Mittelpunkt wird ein Punkt auf ihrer Normalen im Abstand ρ²/d. So entstehen wieder ebene Flächen.',
      zh: '对一般的凸多面体，一个顶点周围各面的中心通常不在同一平面内。这时只保留它们的连接“模式”（哪些面相邻），或者取一个半径为 ρ、球心在立体内部的球，把每个面所在的平面换成它关于该球的极点：与球心距离为 d 的平面变成其法线上距离为 ρ²/d 的一个点。这样得到的面仍然是平的。',
      en: 'For an arbitrary convex polyhedron the face centres around a vertex usually do not lie in one plane. Then one keeps only the “pattern” (which faces touch) or replaces each face plane by its pole with respect to a sphere of radius ρ centred inside the solid: the plane at distance d from the centre becomes a point on its normal at distance ρ²/d. This gives flat faces again.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der duale Körper hat gleich viele Ecken wie der Ausgangskörper.“', zh: '“对偶多面体的顶点数和原立体一样多。”', en: '"The dual has as many vertices as the original solid."' },
      fix: { de: 'Er hat so viele Ecken, wie der Ausgangskörper **Flächen** hat. Gleich bleibt nur die Kantenzahl. Beim Tetraeder fällt beides zusammen, weil E = F = 4 ist.', zh: '它的顶点数等于原立体的**面**数。不变的只有棱数。正四面体两者恰好相同，因为 E = F = 4。', en: 'It has as many vertices as the original has **faces**. Only the number of edges stays. For the tetrahedron both coincide, because V = F = 4.' }
    },
    {
      claim: { de: '„Dual heißt einfach: derselbe Körper, nur gedreht.“', zh: '“对偶就是把同一个立体转一下。”', en: '"Dual just means the same solid, turned."' },
      fix: { de: 'Meist ist der Partner ein anderer Körper, zum Beispiel Würfel und Oktaeder. Nur beim Tetraeder hat der Partner die gleiche Form.', zh: '搭档通常是另一种立体，例如正方体与正八面体。只有正四面体的搭档形状相同。', en: 'Usually the partner is a different solid, for example cube and octahedron. Only the tetrahedron has a partner of the same shape.' }
    },
    {
      claim: { de: '„Die Größe des dualen Körpers ist egal, die Kanten kreuzen sich immer.“', zh: '“对偶多面体多大都无所谓，棱总会相交。”', en: '"The size of the dual does not matter; the edges always cross."' },
      fix: { de: 'Die Kanten treffen sich nur bei der passenden Größe (im Labor 1,0). Bei 1,4 liegen die roten Kanten außerhalb und laufen an den anderen vorbei. Die Anzahlen und die Nachbarschaften ändern sich dabei nicht.', zh: '只有大小合适时（实验室中为 1.0）棱才相交。大小为 1.4 时，红棱在外面，与另一些棱错开。个数和相邻关系并不改变。', en: 'The edges meet only at the right size (1.0 in the lab). At 1.4 the red edges lie outside and pass the others by. The counts and the neighbour relations do not change.' }
    }
  ],
  life: {
    de: `**Fußball und Kuppel:** Der klassische Fußball aus Fünfecken und Sechsecken ist im Muster ein abgeschnittenes Ikosaeder. Auch viele geodätische Kuppeln aus Dreiecken gehen vom Ikosaeder aus, und deren duale Muster bestehen aus Fünfecken und Sechsecken.

**Computergrafik und Landkarten:** Verbindet man in einer Voronoi-Zerlegung die Punkte benachbarter Gebiete, erhält man in der Regel ein Dreiecksnetz, die Delaunay-Triangulierung. Auch hier werden Flächen zu Punkten und Grenzlinien zu Verbindungen.

Als Nächstes lernst du Körper kennen, deren Flächen sich durchdringen: in der Lektion **Sternkörper: die Kepler-Poinsot-Körper**.`,
    zh: `**足球与穹顶：** 由五边形和六边形组成的经典足球，其图案是一个截角二十面体。许多由三角形组成的测地线穹顶也以正二十面体为基础，它们的对偶图案由五边形和六边形组成。

**计算机图形与地图：** 在沃罗诺伊分割中，把相邻区域的点连起来，通常得到一个三角网，即德劳内三角剖分。这里同样是区域变成点、边界变成连线。

接下来你将认识各面相互穿插的立体，课题是**星形立体：开普勒-潘索立体**。`,
    en: `**Football and dome:** the classic football made of pentagons and hexagons has the pattern of a truncated icosahedron. Many geodesic domes made of triangles also start from the icosahedron, and their dual patterns consist of pentagons and hexagons.

**Computer graphics and maps:** if you join the points of neighbouring regions in a Voronoi diagram, you generally get a triangle mesh, the Delaunay triangulation. Here too, regions become points and borders become links.

Next you meet solids whose faces pass through each other, in the lesson **Star solids: the Kepler–Poinsot solids**.`
  },
  quiz: [
    {
      q: { de: 'Ein Dreiecksprisma hat 6 Ecken, 9 Kanten und 5 Flächen. Welche Zahlen (Ecken, Kanten, Flächen) hat ein dualer Körper dazu?', zh: '一个三棱柱有 6 个顶点、9 条棱、5 个面。它的对偶多面体的顶点、棱、面个数是多少？', en: 'A triangular prism has 6 vertices, 9 edges and 5 faces. What are the numbers (vertices, edges, faces) of a dual solid?' },
      options: [
        { de: '5, 9, 6', zh: '5, 9, 6', en: '5, 9, 6' },
        { de: '6, 9, 5', zh: '6, 9, 5', en: '6, 9, 5' },
        { de: '9, 6, 5', zh: '9, 6, 5', en: '9, 6, 5' }
      ],
      answer: 0,
      explain: { de: 'Ecken und Flächen tauschen, die Kanten bleiben: 5, 9, 6. Der Körper ist eine dreiseitige Doppelpyramide.', zh: '顶点数和面数互换，棱数不变：5, 9, 6。这个立体是三角双锥。', en: 'Vertices and faces swap, edges stay: 5, 9, 6. The solid is a triangular bipyramid.' }
    },
    {
      q: { de: 'Beim Ikosaeder treffen an jeder Ecke 5 Dreiecke zusammen. Welche Form haben die Flächen seines dualen Körpers?', zh: '正二十面体每个顶点处有 5 个三角形相交。它的对偶多面体的面是什么形状？', en: 'At every vertex of the icosahedron 5 triangles meet. What shape are the faces of its dual?' },
      options: [
        { de: 'Fünfecke', zh: '五边形', en: 'pentagons' },
        { de: 'Dreiecke', zh: '三角形', en: 'triangles' },
        { de: 'Sechsecke', zh: '六边形', en: 'hexagons' }
      ],
      answer: 0,
      explain: { de: 'Aus der Ecke mit 5 Flächen wird ein Fünfeck: das Dodekaeder.', zh: '有 5 个面的顶点变成五边形，即正十二面体。', en: 'A vertex with 5 faces becomes a pentagon: the dodecahedron.' }
    },
    {
      q: { de: 'Ein Würfel hat eine Kantenkugel mit dem Radius 1. Wie weit sind die Ecken des passenden dualen Oktaeders (Kanten kreuzen sich) vom Mittelpunkt entfernt?', zh: '一个正方体的棱切球半径为 1。与之匹配的对偶八面体（棱相交）的顶点到中心的距离是多少？', en: 'A cube has a midsphere of radius 1. How far from the centre are the vertices of the matching dual octahedron (edges cross)?' },
      options: [
        { de: '√2', zh: '√2', en: '√2' },
        { de: '1', zh: '1', en: '1' },
        { de: '√6/2', zh: '√6/2', en: '√6/2' }
      ],
      answer: 0,
      explain: { de: 'Würfelkante a = √2, also r = a/2 = √2/2 und ρ²/r = √2. √6/2 ist der Abstand der Würfelecken, 1 der Radius der Kugel.', zh: '正方体棱长 a = √2，所以 r = a/2 = √2/2，ρ²/r = √2。√6/2 是正方体顶点的距离，1 是球的半径。', en: 'Cube edge a = √2, so r = a/2 = √2/2 and ρ²/r = √2. √6/2 is the distance of the cube corners, 1 the radius of the sphere.' }
    }
  ],
  ledger: [
    { v: 1.414, calc: () => Math.SQRT2, note: 'cube edge / octahedron vertex distance at midradius 1' },
    { v: 0.707, calc: () => Math.SQRT2 / 2, note: 'cube inradius' },
    { v: 1.225, calc: () => Math.sqrt(1.5), note: 'cube circumradius' },
    { v: 60, calc: () => 3 * 20, note: 'qE dodecahedron' },
    { v: 30, calc: () => 3 * 20 / 2, note: 'edges' }
  ]
});
