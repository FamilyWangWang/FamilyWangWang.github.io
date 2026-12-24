/* G-C09 · Wissen: Kürzeste Wege auf Oberflächen / 表面上的最短路径 / Shortest paths on surfaces */
Lab.deep({
  id: 'G-C09',
  lead: {
    de: 'Wer auf einer Oberfläche bleiben muss, kann nicht die direkte Linie durch den Körper nehmen. Der Trick: Man klappt die Flächen in eine Ebene, als [[netz]]. Dabei bleiben alle Längen gleich, und **in der Ebene ist die gerade Strecke am kürzesten**.',
    zh: '只能在表面上走时，就不能沿直线穿过物体。诀窍是：把各个面摊到同一个平面上，得到[[netz]]。这样所有长度都不变，而**在平面上，线段最短**。',
    en: 'If you have to stay on a surface, you cannot take the direct line through the solid. The trick: fold the faces out into one plane, as a [[netz]]. All lengths stay the same, and **in the plane the straight segment is the shortest**.'
  },
  seen: {
    de: `**Ameise auf dem Würfel:** Die Ameise saß an einer Ecke (schwarzer Punkt), der Zucker an der gegenüberliegenden (weißer Punkt). Du hast drei Wege mit der Kantenlänge 1 verglichen. Unter dem 3D-Bild zeigte eine Zeichnung die zwei Flächen aufgeklappt.

<table><tr><th>Weg</th><th>Länge</th></tr><tr><td>an den Kanten</td><td>3</td></tr><tr><td>Diagonale + Kante</td><td>1 + √2 ≈ 2,41</td></tr><tr><td>schräg über zwei Flächen</td><td>√5 ≈ 2,24</td></tr></table>

**Spinne und Fliege:** Im Karton, 30 cm lang, 12 cm breit und 12 cm hoch, saß die Spinne mitten auf einer Stirnwand, 1 cm unter dem Deckel. Die Fliege saß mitten auf der anderen, 1 cm über dem Boden. Die vier Wege waren jeweils eine gerade Strecke in einem anderen Netz.

<table><tr><th>Weg</th><th>zwischen den Stirnwänden über</th><th>Länge</th></tr><tr><td>1</td><td>Deckel</td><td>42 cm</td></tr><tr><td>2</td><td>Seitenwand</td><td>43,17 cm</td></tr><tr><td>3</td><td>Deckel, Seitenwand</td><td>40,72 cm</td></tr><tr><td>4</td><td>Deckel, Seitenwand, Boden</td><td>40 cm</td></tr></table>

**Band um die Dose:** Die Dose hatte den Radius 4 cm und die Höhe 12 cm, also den Umfang u ≈ 25,1 cm. Das Band lief gleichmäßig vom Boden bis zum Rand. In der Zeichnung war es abgerollt eine gerade Strecke.

<table><tr><th>Umdrehungen</th><th>½</th><th>1</th><th>2</th><th>3</th></tr><tr><td>Länge</td><td>≈ 17,4 cm</td><td>≈ 27,9 cm</td><td>≈ 51,7 cm</td><td>≈ 76,3 cm</td></tr></table>`,
    zh: `**正方体上的蚂蚁：** 蚂蚁停在一个顶点（黑点），方糖在相对的顶点（白点）。棱长为 1，你比较了三条路线。三维图下面的图画出了摊开的两个面。

<table><tr><th>路线</th><th>长度</th></tr><tr><td>沿着棱</td><td>3</td></tr><tr><td>对角线 + 棱</td><td>1 + √2 ≈ 2.41</td></tr><tr><td>斜着穿过两个面</td><td>√5 ≈ 2.24</td></tr></table>

**蜘蛛和苍蝇：** 纸箱长 30 cm、宽 12 cm、高 12 cm。蜘蛛在一个端面的正中，离顶盖 1 cm；苍蝇在另一个端面的正中，离底面 1 cm。四条路线分别是四种展开图里的一条线段。

<table><tr><th>路线</th><th>两个端面之间经过</th><th>长度</th></tr><tr><td>1</td><td>顶盖</td><td>42 cm</td></tr><tr><td>2</td><td>侧面</td><td>43.17 cm</td></tr><tr><td>3</td><td>顶盖、侧面</td><td>40.72 cm</td></tr><tr><td>4</td><td>顶盖、侧面、底面</td><td>40 cm</td></tr></table>

**缠在罐子上的带子：** 罐子半径 4 cm，高 12 cm，所以周长 u ≈ 25.1 cm。带子从底部到上沿均匀地缠绕。在图中，展开后的带子是一条线段。

<table><tr><th>圈数</th><th>½</th><th>1</th><th>2</th><th>3</th></tr><tr><td>长度</td><td>≈ 17.4 cm</td><td>≈ 27.9 cm</td><td>≈ 51.7 cm</td><td>≈ 76.3 cm</td></tr></table>`,
    en: `**Ant on a cube:** the ant sat at one corner (black dot), the sugar at the opposite one (white dot). With edge length 1 you compared three routes. A drawing below the 3D picture showed the two faces unfolded.

<table><tr><th>route</th><th>length</th></tr><tr><td>along the edges</td><td>3</td></tr><tr><td>diagonal + edge</td><td>1 + √2 ≈ 2.41</td></tr><tr><td>slanting over two faces</td><td>√5 ≈ 2.24</td></tr></table>

**Spider and fly:** in the box, 30 cm long, 12 cm wide and 12 cm high, the spider sat in the middle of one end wall, 1 cm below the lid. The fly sat in the middle of the other one, 1 cm above the bottom. Each of the four routes was a straight segment in a different net.

<table><tr><th>route</th><th>between the end walls over</th><th>length</th></tr><tr><td>1</td><td>lid</td><td>42 cm</td></tr><tr><td>2</td><td>side</td><td>43.17 cm</td></tr><tr><td>3</td><td>lid, side</td><td>40.72 cm</td></tr><tr><td>4</td><td>lid, side, bottom</td><td>40 cm</td></tr></table>

**Band around a can:** the can had radius 4 cm and height 12 cm, so its circumference was u ≈ 25.1 cm. The band ran evenly from the bottom to the rim. In the drawing, unrolled, it was a straight segment.

<table><tr><th>turns</th><th>½</th><th>1</th><th>2</th><th>3</th></tr><tr><td>length</td><td>≈ 17.4 cm</td><td>≈ 27.9 cm</td><td>≈ 51.7 cm</td><td>≈ 76.3 cm</td></tr></table>`
  },
  why: {
    de: `**Warum darf man abwickeln?** Jede Würfelfläche ist eben. Dreht man sie um eine gemeinsame Kante wie um ein Scharnier, bis sie neben der anderen liegt, wird nichts gedehnt oder gestaucht. Jeder Weg auf den beiden Flächen wird ein gleich langer Weg im Netz, und umgekehrt, solange er auf den Flächen bleibt.

**Warum ist die Strecke am kürzesten?** Jeder Umweg über einen dritten Punkt ist mindestens so lang wie die direkte Verbindung. Das ist die Dreiecksungleichung. Stell dir einen gespannten Faden auf dem Tisch vor: Er liegt gerade.

**Warum gibt es beim Würfel nichts Kürzeres als √5?** Die Ameise startet auf Flächen, die ihre Ecke berühren. Irgendwann erreicht sie zum ersten Mal eine Fläche, die die Zuckerecke berührt. Das geschieht in einem Punkt P auf einer Kante, die zu beiden Sorten von Flächen gehört. Der Weg bis P ist mindestens so lang wie die Strecke von der Startecke nach P, der Rest mindestens so lang wie die Strecke von P zum Zucker. Beide Strecken liegen in je einer Würfelfläche. Klappt man diese zwei Flächen auf, verbinden sie im Netz Start und Ziel über P. Dort liegen Start und Ziel in einer Richtung 1 und quer dazu 2 auseinander, also ist der Weg mindestens √5 lang. Gleich √5 wird er, wenn P die Kantenmitte ist.

**Warum muss man beim Karton vergleichen?** Ein Netz legt fest, über welche Flächen der Weg läuft. Zu jeder Reihenfolge gehört eine eigene gerade Strecke, und sie zählt nur, wenn sie wirklich auf diesen Flächen bleibt. Jede ist nur der beste Weg **für diese Reihenfolge**. Erst der Vergleich findet den Sieger. In Weg 4 sind die Katheten im Netz 32 cm (1 cm + 30 cm + 1 cm) und 24 cm (6 cm + 12 cm + 6 cm). Das ergibt 40 cm, weniger als die 42 cm über den Deckel.`,
    zh: `**为什么可以展开？** 正方体的每个面都是平的。把一个面绕公共棱像合页那样转动，直到它和另一个面处在同一平面，过程中没有任何拉伸或压缩。两个面上的每条路都变成展开图里一条同样长的路；反过来，只要展开图里的路不离开这些面，也是如此。

**为什么线段最短？** 绕经第三个点的任何路，都不短于直接连接。这就是三角不等式。想象桌面上一根拉紧的线：它是直的。

**为什么正方体上没有比 √5 更短的路？** 蚂蚁从含有起点顶点的面上出发。总有一刻，它第一次到达一个含有方糖顶点的面。这发生在某条棱上的一点 P，这条棱同时属于这两类面。到 P 为止的路不短于起点到 P 的线段，余下的路不短于 P 到方糖的线段。这两条线段各在一个面内。把这两个面摊开，它们在展开图里经过 P 连接起点和终点。在展开图里，起点和终点在一个方向上相距 1，在与之垂直的方向上相距 2，所以路长至少是 √5。当 P 是棱的中点时，路长正好是 √5。

**为什么纸箱上必须比较？** 一张展开图决定了路线依次经过哪些面。每一种顺序都对应自己的一条线段，而且这条线段必须真的留在这些面上才算数。它只是**这种顺序下**最好的路。要比较之后才知道谁胜出。路线 4 在展开图中的两条直角边是 32 cm（1 cm + 30 cm + 1 cm）和 24 cm（6 cm + 12 cm + 6 cm），长度为 40 cm，比经过顶盖的 42 cm 短。`,
    en: `**Why are we allowed to unfold?** Every face of the cube is flat. If you turn one about a shared edge, like a hinge, until it lies beside the other, nothing is stretched or squashed. Every route on the two faces becomes an equally long route in the net, and the other way round, as long as it stays on the faces.

**Why is the segment the shortest?** Any detour through a third point is at least as long as the direct connection. This is the triangle inequality. Think of a taut thread on a table: it lies straight.

**Why is there nothing shorter than √5 on the cube?** The ant starts on faces that touch its corner. At some moment it reaches, for the first time, a face that touches the sugar corner. This happens at a point P on an edge that belongs to both kinds of face. The route up to P is at least as long as the segment from the starting corner to P, the rest at least as long as the segment from P to the sugar. Each of these segments lies in one face. Unfold these two faces: in the net they join start and goal via P. There start and goal are 1 apart in one direction and 2 apart at right angles to it, so the route is at least √5 long. It is exactly √5 when P is the middle of the edge.

**Why do you have to compare on the box?** A net fixes which faces the route runs over. Each order of faces has its own straight segment, and it only counts if it really stays on those faces. Each one is only the best route **for that order**. Only the comparison finds the winner. In route 4 the legs of the right-angled triangle in the net are 32 cm (1 cm + 30 cm + 1 cm) and 24 cm (6 cm + 12 cm + 6 cm). This gives 40 cm, less than the 42 cm over the lid.`
  },
  formula: {
    intro: {
      de: 'Die Strecke im Netz ist die längste Seite eines rechtwinkligen Dreiecks. Ihre Länge liefert der [[satz_des_pythagoras|Satz des Pythagoras]].',
      zh: '展开图里的线段是一个直角三角形的斜边，用[[satz_des_pythagoras]]就能算出它的长度。',
      en: 'The segment in the net is the longest side of a right-angled triangle. [[satz_des_pythagoras]] gives its length.'
    },
    eq: { de: 'd = √5 · a    L = √(h² + (w · u)²)    u = 2 · π · r', zh: 'd = √5 · a    L = √(h² + (w · u)²)    u = 2 · π · r', en: 'd = √5 · a    L = √(h² + (w · u)²)    u = 2 · π · r' },
    read: {
      de: 'd ist Wurzel fünf mal a. L ist die Wurzel aus: h zum Quadrat plus das Quadrat des Produkts w mal u. u ist zwei mal Pi mal r.',
      zh: 'd 等于根号五乘以 a。L 等于：h 的平方加上 w 与 u 之积的平方，再开平方。u 等于二乘派乘 r。',
      en: 'd equals root five times a. L equals the square root of: h squared plus the square of the product w times u. u equals two times pi times r.'
    },
    symbols: [
      ['d', { de: 'kürzester Weg auf dem Würfel zwischen gegenüberliegenden Ecken (cm)', zh: '正方体表面上相对顶点间的最短路长（cm）', en: 'shortest route on the cube between opposite corners (cm)' }],
      ['a', { de: 'Kantenlänge des Würfels (cm)', zh: '正方体的棱长（cm）', en: 'edge length of the cube (cm)' }],
      ['L', { de: 'Länge des Bandes (cm)', zh: '带子的长度（cm）', en: 'length of the band (cm)' }],
      ['h', { de: 'Höhe der Dose (cm)', zh: '罐子的高（cm）', en: 'height of the can (cm)' }],
      ['w', { de: 'Zahl der Umdrehungen', zh: '圈数', en: 'number of turns' }],
      ['u', { de: 'Umfang der Dose (cm)', zh: '罐子的周长（cm）', en: 'circumference of the can (cm)' }],
      ['r', { de: 'Radius der Dose (cm)', zh: '罐子的半径（cm）', en: 'radius of the can (cm)' }]
    ],
    example: {
      de: `Die Dose aus dem Labor: h = 12 cm, r = 4 cm, also u = 2 · π · 4 cm ≈ 25,1 cm.

Bei w = 2 ist w · u ≈ 50,3 cm. Dann ist L = √(12² + 50,3²) cm ≈ 51,7 cm.

Auf der Dose ist dieser Weg eine **Schraubenlinie**.`,
      zh: `实验室里的罐子：h = 12 cm，r = 4 cm，所以 u = 2 · π · 4 cm ≈ 25.1 cm。

当 w = 2 时，w · u ≈ 50.3 cm。于是 L = √(12² + 50.3²) cm ≈ 51.7 cm。

在罐子上，这条路是一条**螺旋线**。`,
      en: `The can from the lab: h = 12 cm, r = 4 cm, so u = 2 · π · 4 cm ≈ 25.1 cm.

For w = 2, w · u ≈ 50.3 cm. Then L = √(12² + 50.3²) cm ≈ 51.7 cm.

On the can this route is a **helix**.`
    },
    deeper: {
      de: 'Quader mit den Kanten a, b, c, von einer Ecke zur gegenüberliegenden: Je nach Netz ist die Strecke √((a + b)² + c²), √((a + c)² + b²) oder √((b + c)² + a²). Quadriert steht jedes Mal a² + b² + c² da, dazu 2ab, 2ac oder 2bc. Am kürzesten ist also das Netz, in dem die beiden kürzesten Kanten addiert werden.',
      zh: '棱长为 a、b、c 的长方体，从一个顶点到相对顶点：按展开图不同，线段长为 √((a + b)² + c²)、√((a + c)² + b²) 或 √((b + c)² + a²)。平方后每个都含有 a² + b² + c²，另外分别加上 2ab、2ac 或 2bc。所以把两条最短的棱相加的那种展开图给出最短路。',
      en: 'A cuboid with edges a, b, c, from one corner to the opposite one: depending on the net, the segment is √((a + b)² + c²), √((a + c)² + b²) or √((b + c)² + a²). Squared, each contains a² + b² + c², plus 2ab, 2ac or 2bc. So the shortest comes from the net that adds the two shortest edges.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Weg an den Kanten ist am kürzesten, weil er keine schrägen Stücke hat.“', zh: '“沿着棱走最短，因为没有斜的部分。”', en: '"The route along the edges is the shortest because it has no slanting parts."' },
      fix: {
        de: 'Beim Würfel mit der Kantenlänge 1 ist er 3 lang, schräg über zwei Flächen nur √5 ≈ 2,24. Schräg zu laufen kürzt ab.',
        zh: '棱长为 1 的正方体上，沿棱走要 3，斜着穿过两个面只要 √5 ≈ 2.24。斜着走能抄近路。',
        en: 'On a cube with edge 1 it is 3 long, slanting over two faces it is only √5 ≈ 2.24. Going at a slant is a short cut.'
      }
    },
    {
      claim: { de: '„Je weniger Flächen der Weg berührt, desto kürzer ist er.“', zh: '“经过的面越少，路就越短。”', en: '"The fewer faces a route touches, the shorter it is."' },
      fix: {
        de: 'Im Karton berührt der Weg über den Deckel nur drei Flächen und ist 42 cm lang. Der Weg über fünf Flächen ist mit 40 cm kürzer.',
        zh: '纸箱里经过顶盖的路只经过三个面，长 42 cm；经过五个面的路只有 40 cm，反而更短。',
        en: 'In the box, the route over the lid touches only three faces and is 42 cm long. The route over five faces is shorter, at 40 cm.'
      }
    },
    {
      claim: { de: '„Jede gerade Strecke in einem Netz ist ein Weg auf der Oberfläche.“', zh: '“展开图里的任何线段都是表面上的一条路。”', en: '"Every straight segment in a net is a route on the surface."' },
      fix: {
        de: 'Nur wenn sie ganz auf den Flächen des Netzes bleibt. Läuft sie durch eine Lücke neben den Flächen, gibt es diesen Weg auf dem Körper nicht.',
        zh: '只有当它完全落在展开图的各个面上时才是。如果它穿过了面旁边的空白处，物体上就不存在这条路。',
        en: 'Only if it stays entirely on the faces of the net. If it runs through a gap beside the faces, there is no such route on the solid.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Umdrehungen ergeben ein doppelt so langes Band.“', zh: '“圈数加倍，带子长度也加倍。”', en: '"Twice as many turns give a band twice as long."' },
      fix: {
        de: 'Die Höhe bleibt gleich, nur der waagerechte Teil w · u verdoppelt sich. Von 1 auf 2 Umdrehungen wächst das Band von 27,9 cm auf 51,7 cm, etwas weniger als das Doppelte.',
        zh: '高度不变，只有水平部分 w · u 加倍。从 1 圈到 2 圈，带子从 27.9 cm 变为 51.7 cm，不到两倍。',
        en: 'The height stays the same; only the horizontal part w · u doubles. From 1 to 2 turns the band grows from 27.9 cm to 51.7 cm, a little less than double.'
      }
    }
  ],
  life: {
    de: `**Kabel im Zimmer:** Soll ein Kabel an Boden und Wand entlang von einem Punkt zum anderen laufen, kann man beide Flächen auf Papier nebeneinander zeichnen und die kürzeste Verbindung mit dem Lineal ziehen.

**Verpackungen:** Ein Faltkarton wird aus einem flachen Zuschnitt gefaltet. Wer das Netz kennt, weiß, wo ein Aufdruck nach dem Falten landet.

**Papprollen:** Die schräge Naht auf dem Papprohr in einer Küchenrolle ist oft eine Schraubenlinie. Schneidet man das Rohr entlang der Naht auf und drückt es flach, wird aus der Naht eine gerade Kante.

In der nächsten Lektion **Die Oberfläche der Kugel** geht es um einen Körper, der sich nicht ohne Verzerrung flach ausbreiten lässt. Deshalb funktioniert der Netz-Trick dort nicht.`,
    zh: `**房间里的电线：** 如果电线要沿地面和墙面从一点接到另一点，可以把这两个面并排画在纸上，再用直尺画出最短的连线。

**包装盒：** 折叠纸盒是用一张平的纸板裁片折成的。知道了展开图，就知道印刷图案折好后会出现在哪里。

**纸筒：** 厨房纸中间的纸筒上，斜的接缝往往是一条螺旋线。沿接缝把纸筒剪开、压平，接缝就变成一条直边。

下一课**球的表面积**研究的球面，没法不变形地铺平。所以展开图这个诀窍在球面上行不通。`,
    en: `**A cable in a room:** if a cable has to run along floor and wall from one point to another, you can draw both faces side by side on paper and rule the shortest connection.

**Packaging:** a folding box is made from a flat blank. If you know the net, you know where a printed picture ends up after folding.

**Cardboard tubes:** the slanting seam on the tube inside a roll of kitchen paper is often a helix. Cut the tube open along the seam and flatten it, and the seam becomes a straight edge.

The next lesson, **The surface of a sphere**, is about a solid that cannot be spread out flat without distortion. So the net trick does not work there.`
  },
  quiz: [
    {
      q: { de: 'Ein Würfel hat die Kantenlänge 10 cm. Wie lang ist der kürzeste Weg auf der Oberfläche von einer Ecke zur gegenüberliegenden?', zh: '正方体棱长 10 cm。沿表面从一个顶点到相对顶点的最短路有多长？', en: 'A cube has edge 10 cm. How long is the shortest route on the surface from one corner to the opposite one?' },
      options: [
        { de: 'etwa 22,4 cm', zh: '约 22.4 cm', en: 'about 22.4 cm' },
        { de: 'etwa 24,1 cm', zh: '约 24.1 cm', en: 'about 24.1 cm' },
        { de: '30 cm', zh: '30 cm', en: '30 cm' }
      ],
      answer: 0,
      explain: { de: 'd = √5 · 10 cm ≈ 22,4 cm. 24,1 cm wäre Diagonale + Kante, 30 cm drei Kanten.', zh: 'd = √5 · 10 cm ≈ 22.4 cm。24.1 cm 是对角线加棱，30 cm 是三条棱。', en: 'd = √5 · 10 cm ≈ 22.4 cm. 24.1 cm would be diagonal + edge, 30 cm three edges.' }
    },
    {
      q: { de: 'Ein Quader hat die Kanten 3 cm, 4 cm und 5 cm. Wie lang ist der kürzeste Weg auf der Oberfläche von einer Ecke zur gegenüberliegenden?', zh: '长方体的棱长为 3 cm、4 cm、5 cm。沿表面从一个顶点到相对顶点的最短路有多长？', en: 'A cuboid has edges 3 cm, 4 cm and 5 cm. How long is the shortest route on the surface from one corner to the opposite one?' },
      options: [
        { de: 'etwa 8,6 cm', zh: '约 8.6 cm', en: 'about 8.6 cm' },
        { de: 'etwa 9,5 cm', zh: '约 9.5 cm', en: 'about 9.5 cm' },
        { de: 'etwa 7,1 cm', zh: '约 7.1 cm', en: 'about 7.1 cm' }
      ],
      answer: 0,
      explain: { de: 'Die beiden kürzesten Kanten addieren: √((3 + 4)² + 5²) cm = √74 cm ≈ 8,6 cm. 9,5 cm kommt aus einem ungünstigeren Netz. 7,1 cm ist die Raumdiagonale, sie führt durch das Innere.', zh: '把两条最短的棱相加：√((3 + 4)² + 5²) cm = √74 cm ≈ 8.6 cm。9.5 cm 来自较差的展开图。7.1 cm 是体对角线，它穿过内部。', en: 'Add the two shortest edges: √((3 + 4)² + 5²) cm = √74 cm ≈ 8.6 cm. 9.5 cm comes from a worse net. 7.1 cm is the space diagonal, which runs through the inside.' }
    },
    {
      q: { de: 'Ein dünner Zylinder ist 12 cm hoch, sein Umfang ist 3 cm. Ein Band geht auf dem kürzesten Weg genau dreimal herum, vom Boden bis zum Rand, und endet senkrecht über dem Start. Wie lang ist es?', zh: '一根细圆柱高 12 cm，周长 3 cm。一条带子从底部到上沿沿最短路线正好绕三圈，终点在起点的正上方。它有多长？', en: 'A thin cylinder is 12 cm high and its circumference is 3 cm. A band goes around exactly three times by the shortest route, from the bottom to the rim, and ends vertically above the start. How long is it?' },
      options: [
        { de: '15 cm', zh: '15 cm', en: '15 cm' },
        { de: 'etwa 12,4 cm', zh: '约 12.4 cm', en: 'about 12.4 cm' },
        { de: '21 cm', zh: '21 cm', en: '21 cm' }
      ],
      answer: 0,
      explain: { de: 'w · u = 3 · 3 cm = 9 cm, L = √(12² + 9²) cm = 15 cm. 12,4 cm wäre nur eine Umdrehung, 21 cm die bloße Summe 12 cm + 9 cm.', zh: 'w · u = 3 · 3 cm = 9 cm，L = √(12² + 9²) cm = 15 cm。12.4 cm 只是绕一圈，21 cm 只是简单相加 12 cm + 9 cm。', en: 'w · u = 3 · 3 cm = 9 cm, L = √(12² + 9²) cm = 15 cm. 12.4 cm would be only one turn, 21 cm the plain sum 12 cm + 9 cm.' }
    }
  ],
  ledger: [
    { v: 2.41, calc: () => 1 + Math.SQRT2, note: 'diagonal + edge' },
    { v: 2.24, calc: () => Math.sqrt(5), note: 'net route' },
    { v: 42, calc: () => 1 + 30 + 11, note: 'room route 1' },
    { v: 43.17, calc: () => Math.hypot(42, 10), note: 'room route 2' },
    { v: 40.72, calc: () => Math.hypot(37, 17), note: 'room route 3' },
    { v: 40, calc: () => Math.hypot(32, 24), note: 'room route 4' },
    { v: 32, calc: () => 1 + 30 + 1, note: 'leg, route 4' },
    { v: 24, calc: () => 6 + 12 + 6, note: 'leg, route 4' },
    { v: 25.1, calc: () => 8 * Math.PI, note: 'circumference' },
    { v: 17.4, calc: () => Math.hypot(12, 4 * Math.PI), note: 'can w = 0.5' },
    { v: 27.9, calc: () => Math.hypot(12, 8 * Math.PI), note: 'can w = 1' },
    { v: 51.7, calc: () => Math.hypot(12, 16 * Math.PI), note: 'can w = 2' },
    { v: 76.3, calc: () => Math.hypot(12, 24 * Math.PI), note: 'can w = 3' },
    { v: 50.3, calc: () => 16 * Math.PI, note: '2u' },
    { v: 22.4, calc: () => 10 * Math.sqrt(5), note: 'quiz 1' },
    { v: 24.1, calc: () => 10 * (1 + Math.SQRT2), note: 'quiz 1 wrong option' },
    { v: 8.6, calc: () => Math.sqrt(74), note: 'quiz 2' },
    { v: 9.5, calc: () => Math.sqrt(90), note: 'quiz 2 wrong option' },
    { v: 7.1, calc: () => Math.sqrt(50), note: 'quiz 2 space diagonal' },
    { v: 15, calc: () => Math.hypot(12, 9), note: 'quiz 3' },
    { v: 12.4, calc: () => Math.hypot(12, 3), note: 'quiz 3 one turn' },
    { v: 74, calc: () => (3 + 4) ** 2 + 5 ** 2, note: 'quiz 2 radicand' },
    { v: 21, calc: () => 12 + 9, note: 'quiz 3 wrong option' }
  ]
});
