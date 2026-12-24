/* G-C18 · Wissen: Der bemalte Würfel / 涂色的正方体 / The painted cube */
Lab.deep({
  id: 'G-C18',
  lead: {
    de: 'Ein außen bemalter Würfel wird in kleine Würfelchen zersägt. Wie viele Farbflächen ein Würfelchen hat, hängt nur davon ab, **wo es saß**: an einer Ecke, an einer Kante, auf einer Fläche oder im Inneren. Deshalb kannst du alle vier Sorten berechnen, ohne ein einziges Würfelchen einzeln zu zählen.',
    zh: '把一个外表涂色的大正方体锯成小正方体。一个小正方体有几个涂色面，只取决于**它原来在哪里**：在顶点、在棱上、在面上，还是在内部。因此不用一个一个地数，就能算出四类各有多少个。',
    en: 'A cube that is painted on the outside is sawn into small cubes. How many painted faces a small cube has depends only on **where it sat**: at a corner, on an edge, on a face or inside. So you can calculate all four kinds without counting a single cube one by one.'
  },
  seen: {
    de: `Im Labor hast du einen Würfel aus lauter Würfelchen gesehen. Die Farben im Modell sind eine Sortierhilfe: **Rot** heißt 3 bemalte Flächen, **Orange** 2, **Gelb** 1 und **Grau** gar keine. Im echten Versuch wäre jede bemalte Fläche rot und jede Schnittfläche holzfarben.

Zuerst hatte der Würfel die Kantenlänge 3, also 27 Würfelchen. Du hast geschätzt, wie viele davon ohne Farbe bleiben: genau eines, das in der Mitte.

In der ersten Aufgabe hast du mit **Anzeigen** nur die Sorte „unbemalt“ ausgewählt und den Regler **Kantenlänge (Würfelchen)** verstellt. Genau 8 unbemalte Würfelchen gibt es bei Kantenlänge 4. In der zweiten Aufgabe hast du die Würfelchen mit einer und mit zwei bemalten Flächen verglichen. Das Säulendiagramm zeigt die Anzahlen:

<table><tr><th>Kantenlänge</th><th>3 Flächen</th><th>2 Flächen</th><th>1 Fläche</th><th>unbemalt</th><th>zusammen</th></tr><tr><td>2</td><td>8</td><td>0</td><td>0</td><td>0</td><td>8</td></tr><tr><td>3</td><td>8</td><td>12</td><td>6</td><td>1</td><td>27</td></tr><tr><td>4</td><td>8</td><td>24</td><td>24</td><td>8</td><td>64</td></tr><tr><td>5</td><td>8</td><td>36</td><td>54</td><td>27</td><td>125</td></tr><tr><td>6</td><td>8</td><td>48</td><td>96</td><td>64</td><td>216</td></tr></table>

Bei Kantenlänge 4 stehen 24 gegen 24, bei Kantenlänge 5 schon 54 gegen 36. Ab dort gibt es mehr Würfelchen mit nur einer Farbfläche.

Wählst du bei **Anzeigen** eine einzelne Sorte, rückt der Würfel etwas auseinander. Die gewählten Würfelchen bleiben kräftig sichtbar, alle anderen werden fast durchsichtig. So erkennst du, dass jede Sorte ihren festen Platz hat: Rot sitzt nur in den Ecken, Orange nur entlang der Kanten, Gelb nur in den Flächenmitten.

Sieh dir auch die erste Zeile der Tabelle an: Bei Kantenlänge 2 besteht der Würfel nur aus 8 Eckwürfeln. Kanten ohne Ecken, Flächenmitten und ein Inneres gibt es noch nicht.`,
    zh: `实验室里有一个由许多小正方体组成的大正方体。模型中的颜色是分类用的：**红色**表示 3 个面涂色，**橙色**表示 2 个，**黄色**表示 1 个，**灰色**表示一个也没有。如果真的做这个实验，涂过色的面都是红色，锯开的面则是木头本色。

开始时棱长是 3，共 27 个小正方体。你猜了其中有几个完全没有颜色：正好 1 个，就是正中间那个。

第一个任务里，你用**显示**只选出“未涂色”这一类，再调节滑块**棱长（小正方体个数）**。棱长为 4 时，未涂色的小正方体正好是 8 个。第二个任务里，你比较了一面涂色和两面涂色的小正方体。柱状图显示了个数：

<table><tr><th>棱长</th><th>3 个面</th><th>2 个面</th><th>1 个面</th><th>未涂色</th><th>合计</th></tr><tr><td>2</td><td>8</td><td>0</td><td>0</td><td>0</td><td>8</td></tr><tr><td>3</td><td>8</td><td>12</td><td>6</td><td>1</td><td>27</td></tr><tr><td>4</td><td>8</td><td>24</td><td>24</td><td>8</td><td>64</td></tr><tr><td>5</td><td>8</td><td>36</td><td>54</td><td>27</td><td>125</td></tr><tr><td>6</td><td>8</td><td>48</td><td>96</td><td>64</td><td>216</td></tr></table>

棱长为 4 时是 24 对 24，棱长为 5 时已经是 54 对 36。从这里开始，只有一个涂色面的小正方体更多。

在**显示**中只选一类时，大正方体会稍稍散开。选中的小正方体清晰可见，其余的几乎变成透明。这样就能看出每一类都有固定的位置：红色只在顶点处，橙色只沿着棱，黄色只在面的中间。

再看表格的第一行：棱长为 2 时，整个正方体只由 8 个顶点处的小正方体组成。这时棱的中间和面的中间都没有小正方体，内部也没有。`,
    en: `In the lab you saw a cube made of many small cubes. The colours in the model help you sort them: **red** means 3 painted faces, **orange** 2, **yellow** 1 and **grey** none. In a real experiment every painted face would be red and every sawn face would have the colour of wood.

At first the edge length was 3, so there were 27 small cubes. You guessed how many of them get no paint: exactly one, the one in the middle.

In the first task you used **Show** to pick only the kind "unpainted" and changed the slider **Edge length (small cubes)**. There are exactly 8 unpainted cubes at edge length 4. In the second task you compared the cubes with one and with two painted faces. The bar chart shows the numbers:

<table><tr><th>Edge length</th><th>3 faces</th><th>2 faces</th><th>1 face</th><th>unpainted</th><th>total</th></tr><tr><td>2</td><td>8</td><td>0</td><td>0</td><td>0</td><td>8</td></tr><tr><td>3</td><td>8</td><td>12</td><td>6</td><td>1</td><td>27</td></tr><tr><td>4</td><td>8</td><td>24</td><td>24</td><td>8</td><td>64</td></tr><tr><td>5</td><td>8</td><td>36</td><td>54</td><td>27</td><td>125</td></tr><tr><td>6</td><td>8</td><td>48</td><td>96</td><td>64</td><td>216</td></tr></table>

At edge length 4 it is 24 against 24, at edge length 5 already 54 against 36. From there on there are more cubes with only one painted face.

When you pick a single kind under **Show**, the cube moves apart a little. The chosen cubes stay clearly visible, all others become almost transparent. So you can see that each kind has its fixed place: red sits only in the corners, orange only along the edges, yellow only in the middle of the faces.

Look at the first row of the table too: at edge length 2 the cube consists of just 8 corner cubes. There are no edges without corners, no face middles and no inside yet.`
  },
  why: {
    de: `**Der Ort entscheidet.** Farbe bekommt nur, was außen liegt. Ein Würfelchen hat also so viele bemalte Flächen, wie es Außenflächen des großen Würfels berührt. Nenne die Kantenlänge n, gemessen in Würfelchen, mit n ≥ 2.

**Ecken:** Hier treffen sich drei Außenflächen. Ein Würfel hat 8 [[ecke|Ecken]], also gibt es immer 8 Würfelchen mit 3 Farbflächen, egal wie groß n ist.

**Kanten:** Entlang einer [[kante|Kante]] liegen n Würfelchen. Die beiden an den Enden sind Eckwürfel und schon gezählt. Es bleiben n − 2. Ein Würfel hat 12 Kanten: 12 · (n − 2) Würfelchen mit 2 Farbflächen.

**Flächen:** Jede der 6 Flächen ist ein Quadrat aus n · n Würfelchen. Nimmst du den Rand weg, der zu Kanten und Ecken gehört, bleibt ein kleineres Quadrat mit der Seitenlänge n − 2. Das ergibt 6 · (n − 2)² Würfelchen mit 1 Farbfläche.

**Inneres:** Schäle ringsherum eine Schicht ab, wie die Schale einer Frucht. Links **und** rechts fällt je ein Würfelchen weg, ebenso oben und unten, vorne und hinten. Übrig bleibt ein Würfel mit der Kantenlänge n − 2, also (n − 2)³ Würfelchen.

**Probe durch zweites Zählen.** Auf der Oberfläche des großen Würfels liegen 6 · n² kleine Quadrate. Jedes davon ist genau eine Farbfläche eines Würfelchens. Zählst du die Farbflächen Sorte für Sorte, muss also dasselbe herauskommen. Für n = 5 sind das 3 · 8 + 2 · 36 + 1 · 54 = 150, und 6 · 5² ist ebenfalls 150.

**Warum gewinnt die eine Fläche gegen die zwei?** Schreibe m = n − 2. Dann vergleichst du 6 · m² mit 12 · m. Das ist 6 · m · m gegen 6 · m · 2. Für m > 0 ist die erste Zahl also genau dann größer, wenn m > 2 ist, das heißt n > 4. Damit ist bewiesen, was du im Labor gesehen hast, und zwar für jede noch so große Kantenlänge.`,
    zh: `**位置决定一切。** 只有露在外面的部分才能涂到颜色。所以一个小正方体贴着大正方体的几个外表面，就有几个涂色面。把棱长记作 n（n ≥ 2），单位是“小正方体个数”。

**顶点：** 这里有三个外表面相交。正方体有 8 个[[ecke|顶点]]，所以不管 n 多大，三面涂色的小正方体总是 8 个。

**棱：** 沿着一条[[kante|棱]]排着 n 个小正方体。两端的两个是顶点处的，已经数过了，还剩 n − 2 个。正方体有 12 条棱：两面涂色的有 12 · (n − 2) 个。

**面：** 6 个面中的每一个都是由 n · n 个小正方体排成的正方形。去掉属于棱和顶点的边框，剩下一个边长为 n − 2 的小正方形。所以一面涂色的有 6 · (n − 2)² 个。

**内部：** 像剥果皮那样，把四周的一层剥掉。左边**和**右边各少一个，上下、前后也一样。剩下一个棱长为 n − 2 的正方体，即 (n − 2)³ 个小正方体。

**换一种数法来验算。** 大正方体的表面上有 6 · n² 个小正方形，每一个都恰好是某个小正方体的一个涂色面。所以按类别把涂色面加起来，结果必须相同。n = 5 时是 3 · 8 + 2 · 36 + 1 · 54 = 150，而 6 · 5² 也是 150。

**为什么一面涂色的会超过两面涂色的？** 设 m = n − 2，就是比较 6 · m² 和 12 · m，也就是 6 · m · m 和 6 · m · 2。当 m > 0 时，前者更大的充要条件是 m > 2，即 n > 4。这样就证明了你在实验室里看到的现象，而且对任意大的棱长都成立。`,
    en: `**The position decides.** Only what lies on the outside gets paint. So a small cube has as many painted faces as it touches outer faces of the large cube. Call the edge length n, measured in small cubes, with n ≥ 2.

**Corners:** here three outer faces meet. A cube has 8 [[ecke|vertices]], so there are always 8 small cubes with 3 painted faces, however large n is.

**Edges:** n small cubes lie along one [[kante|edge]]. The two at the ends are corner cubes and already counted. That leaves n − 2. A cube has 12 edges: 12 · (n − 2) small cubes with 2 painted faces.

**Faces:** each of the 6 faces is a square of n · n small cubes. Take away the border, which belongs to edges and corners, and a smaller square with side length n − 2 remains. This gives 6 · (n − 2)² small cubes with 1 painted face.

**Inside:** peel off one layer all round, like the skin of a fruit. One cube disappears on the left **and** one on the right, and the same at top and bottom, front and back. A cube with edge length n − 2 remains, so (n − 2)³ small cubes.

**Check by counting a second time.** On the surface of the large cube there are 6 · n² small squares. Each of them is exactly one painted face of a small cube. So adding up the painted faces kind by kind must give the same. For n = 5 this is 3 · 8 + 2 · 36 + 1 · 54 = 150, and 6 · 5² is also 150.

**Why does one face beat two?** Write m = n − 2. Then you compare 6 · m² with 12 · m. That is 6 · m · m against 6 · m · 2. For m > 0 the first number is larger exactly when m > 2, which means n > 4. This proves what you saw in the lab, and for every edge length, however large.`
  },
  formula: {
    intro: {
      de: 'Für einen Würfel mit der ganzzahligen Kantenlänge n ≥ 2, außen ringsum bemalt (auch unten), gilt für die Anzahl der Würfelchen mit 3, 2, 1 und 0 bemalten Flächen:',
      zh: '一个棱长 n（整数，n ≥ 2）的正方体，外表面全部涂色（底面也涂），则 3 面、2 面、1 面、0 面涂色的小正方体个数为：',
      en: 'For a cube with a whole-number edge length n ≥ 2, painted all over the outside (the bottom too), the numbers of small cubes with 3, 2, 1 and 0 painted faces are:'
    },
    eq: 'N₃ = 8    N₂ = 12 · (n − 2)    N₁ = 6 · (n − 2)²    N₀ = (n − 2)³',
    read: {
      de: 'N drei ist acht, N zwei ist zwölf mal n minus zwei, N eins ist sechs mal n minus zwei zum Quadrat, N null ist n minus zwei hoch drei.',
      zh: 'N 三等于八，N 二等于十二乘以 n 减二的差，N 一等于六乘以 n 减二的差的平方，N 零等于 n 减二的差的立方。',
      en: 'N three is eight, N two is twelve times n minus two, N one is six times n minus two squared, N zero is n minus two cubed.'
    },
    symbols: [
      ['n', { de: 'Anzahl der Würfelchen entlang einer Kante', zh: '沿一条棱排列的小正方体个数', en: 'number of small cubes along one edge' }],
      ['N₃, N₂, N₁, N₀', { de: 'Anzahl der Würfelchen mit 3, 2, 1 oder keiner bemalten Fläche (Stück)', zh: '3 面、2 面、1 面涂色和未涂色的小正方体个数（个）', en: 'number of small cubes with 3, 2, 1 or no painted faces (pieces)' }]
    ],
    example: {
      de: `**n = 6:** N₃ = 8, N₂ = 12 · 4 = 48, N₁ = 6 · 4² = 96, N₀ = 4³ = 64.

Zusammen: 8 + 48 + 96 + 64 = 216 = 6³. Kein Würfelchen fehlt und keines ist doppelt gezählt.`,
      zh: `**n = 6：** N₃ = 8，N₂ = 12 · 4 = 48，N₁ = 6 · 4² = 96，N₀ = 4³ = 64。

合计：8 + 48 + 96 + 64 = 216 = 6³。一个不漏，也没有重复。`,
      en: `**n = 6:** N₃ = 8, N₂ = 12 · 4 = 48, N₁ = 6 · 4² = 96, N₀ = 4³ = 64.

Together: 8 + 48 + 96 + 64 = 216 = 6³. No small cube is missing and none is counted twice.`
    },
    deeper: {
      de: 'Warum ergibt die Summe immer n³? Setze m = n − 2. Dann ist n³ = (m + 2)³. Ausmultiplizieren liefert (m + 2)³ = m³ + 6m² + 12m + 8. Das sind genau Kern, Flächen, Kanten und Ecken. Der bemalte Würfel ist also ein Bild für die binomische Formel zu (m + 2)³.',
      zh: '为什么总和永远是 n³？设 m = n − 2，则 n³ = (m + 2)³。展开得 (m + 2)³ = m³ + 6m² + 12m + 8。这四项正好是内核、面、棱和顶点。所以涂色正方体就是这个立方展开式的图形解释。',
      en: 'Why is the sum always n³? Put m = n − 2. Then n³ = (m + 2)³. Expanding gives (m + 2)³ = m³ + 6m² + 12m + 8. These are exactly core, faces, edges and corners. So the painted cube is a picture of this binomial expansion to the power of three.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Jede Fläche hat n² Würfelchen, also sind 6 · n² Würfelchen bemalt.“', zh: '“每个面有 n² 个小正方体，所以有 6 · n² 个小正方体涂了色。”', en: '"Each face has n² small cubes, so 6 · n² small cubes are painted."' },
      fix: {
        de: '6 · n² zählt die bemalten Flächen, nicht die Würfelchen. Kanten- und Eckwürfel werden dabei mehrfach gezählt. Bei n = 3 sind es 54 Farbflächen, aber nur 26 bemalte Würfelchen.',
        zh: '6 · n² 数的是涂色面，不是小正方体。棱上和顶点处的小正方体被重复数了。n = 3 时有 54 个涂色面，但涂了色的小正方体只有 26 个。',
        en: '6 · n² counts the painted faces, not the small cubes. Edge and corner cubes are counted more than once. For n = 3 there are 54 painted faces but only 26 painted cubes.'
      }
    },
    {
      claim: { de: '„Auf den Kanten liegen 12 · n Würfelchen mit zwei Farbflächen.“', zh: '“棱上两面涂色的小正方体有 12 · n 个。”', en: '"There are 12 · n small cubes with two painted faces on the edges."' },
      fix: {
        de: 'Die Würfelchen an den Enden jeder Kante sind Eckwürfel mit drei Farbflächen. Deshalb muss man je Kante 2 abziehen: 12 · (n − 2).',
        zh: '每条棱两端的小正方体在顶点处，有三个涂色面。所以每条棱要减去 2：12 · (n − 2)。',
        en: 'The cubes at the ends of each edge are corner cubes with three painted faces. So you must take away 2 per edge: 12 · (n − 2).'
      }
    },
    {
      claim: { de: '„Der unbemalte Kern hat die Kantenlänge n − 1.“', zh: '“未涂色内核的棱长是 n − 1。”', en: '"The unpainted core has edge length n − 1."' },
      fix: {
        de: 'Die bemalte Schicht liegt auf beiden Seiten, zum Beispiel links und rechts. Man verliert in jeder Richtung 2 Würfelchen, also bleibt n − 2.',
        zh: '涂色的那一层在两侧都有，比如左侧和右侧。每个方向要少 2 个小正方体，所以剩下 n − 2。',
        en: 'The painted layer is on both sides, for example left and right. You lose 2 small cubes in each direction, so n − 2 remains.'
      }
    },
    {
      claim: { de: '„Doppelte Kantenlänge heißt doppelt so viele unbemalte Würfelchen.“', zh: '“棱长加倍，未涂色的小正方体个数也跟着加倍。”', en: '"Twice the edge length means twice as many unpainted cubes."' },
      fix: {
        de: 'Der Kern wächst mit der dritten Potenz von n − 2. Bei n = 4 sind es 8 unbemalte Würfelchen, bei n = 8 schon 216, also 27-mal so viele.',
        zh: '内核按 n − 2 的三次方增长。n = 4 时未涂色的有 8 个，n = 8 时已有 216 个，是原来的 27 倍。',
        en: 'The core grows with the third power of n − 2. At n = 4 there are 8 unpainted cubes, at n = 8 already 216, which is 27 times as many.'
      }
    }
  ],
  life: {
    de: `**Drehwürfel:** Beim klassischen 3 × 3 × 3-Zauberwürfel findest du dieselbe Einteilung: 8 Ecksteine mit drei Farben, 12 Kantensteine mit zwei und 6 Mittelsteine mit einer. In der Mitte sitzt allerdings kein Würfelchen, sondern die Drehmechanik.

**Schneiden schafft Oberfläche:** Der große Würfel hat 6 · n² kleine Quadrate außen. Alle n³ Würfelchen zusammen haben 6 · n³ Quadrate, also n-mal so viel [[oberflaeche|Oberfläche]]. Deshalb löst sich fein gemahlener Zucker schneller als ein großer Kandisbrocken: Das Wasser kommt an viel mehr Fläche heran.

**Rechnen in Gittern:** Computerprogramme zerlegen Körper oft in kleine Würfel. Für Würfelchen am Rand gelten dann oft andere Regeln als für solche im Inneren, deshalb muss man beide Sorten kennen.

Als Nächstes geht es um Flächen am rechtwinkligen Dreieck: in der Lektion **Der Satz des Pythagoras: das Wassermodell**.`,
    zh: `**魔方：** 经典的三阶（3 × 3 × 3）魔方也是这样分类的：8 个角块有三种颜色，12 个棱块有两种，6 个中心块有一种。不过正中间并没有小正方体，而是转动机构。

**切开就多出表面：** 大正方体外面有 6 · n² 个小正方形。全部 n³ 个小正方体一共有 6 · n³ 个，[[oberflaeche|表面积]]是原来的 n 倍。所以细磨的糖比一大块冰糖溶解得快：水能接触到多得多的表面。

**网格计算：** 计算机程序常常把物体分成许多小立方体。边界上的小立方体和内部的往往要用不同的规则，因此必须分清这两类。

下一课讨论直角三角形上的面积：**勾股定理：水模型**。`,
    en: `**Twisty puzzles:** the classic 3 × 3 × 3 Rubik's Cube is divided in the same way: 8 corner pieces with three colours, 12 edge pieces with two and 6 centre pieces with one. In the middle, however, there is no small cube but the turning mechanism.

**Cutting creates surface:** the large cube has 6 · n² small squares outside. All n³ small cubes together have 6 · n³ squares, so n times as much [[oberflaeche|surface area]]. That is why finely ground sugar dissolves faster than a large lump of rock sugar: the water can reach much more surface.

**Calculating on grids:** computer programs often split a solid into small cubes. Cubes at the boundary often follow different rules from cubes inside, so you have to know both kinds.

Next we look at areas on a right-angled triangle: in the lesson **Pythagoras’ theorem: the water model**.`
  },
  quiz: [
    {
      q: { de: 'Ein ringsum bemalter Würfel mit Kantenlänge 7 wird in 343 Würfelchen zersägt. Wie viele haben genau eine bemalte Fläche?', zh: '一个表面全部涂色、棱长为 7 的正方体锯成 343 个小正方体。恰好一面涂色的有几个？', en: 'A cube with edge length 7, painted all over, is sawn into 343 small cubes. How many have exactly one painted face?' },
      options: [
        { de: '150', zh: '150', en: '150' },
        { de: '125', zh: '125', en: '125' },
        { de: '294', zh: '294', en: '294' }
      ],
      answer: 0,
      explain: { de: '6 · (7 − 2)² = 6 · 25 = 150. 125 ist der unbemalte Kern, 294 = 6 · 7² die Zahl aller Farbflächen.', zh: '6 · (7 − 2)² = 6 · 25 = 150。125 是未涂色的内核，294 = 6 · 7² 是全部涂色面的个数。', en: '6 · (7 − 2)² = 6 · 25 = 150. 125 is the unpainted core, 294 = 6 · 7² is the number of all painted faces.' }
    },
    {
      q: { de: 'Bei einem ringsum bemalten Würfel sind genau 27 Würfelchen unbemalt. Welche Kantenlänge hat er (in Würfelchen)?', zh: '一个表面全部涂色的正方体中，正好有 27 个小正方体未涂色。它的棱长（小正方体个数）是多少？', en: 'In a cube painted all over, exactly 27 small cubes are unpainted. What is its edge length (in small cubes)?' },
      options: [
        { de: '5', zh: '5', en: '5' },
        { de: '3', zh: '3', en: '3' },
        { de: '4', zh: '4', en: '4' }
      ],
      answer: 0,
      explain: { de: 'Der Kern hat die Kantenlänge 3, denn 3³ = 27. Mit der Schicht auf beiden Seiten ist n = 3 + 2 = 5.', zh: '内核的棱长是 3，因为 3³ = 27。两侧各加一层，n = 3 + 2 = 5。', en: 'The core has edge length 3, because 3³ = 27. With the layer on both sides n = 3 + 2 = 5.' }
    },
    {
      q: { de: 'Wie viele Würfelchen haben bei Kantenlänge 8 mindestens eine bemalte Fläche (Würfel ringsum bemalt)?', zh: '棱长为 8 的正方体（表面全部涂色）中，至少有一个涂色面的小正方体有几个？', en: 'For edge length 8 (cube painted all over), how many small cubes have at least one painted face?' },
      options: [
        { de: '296', zh: '296', en: '296' },
        { de: '384', zh: '384', en: '384' },
        { de: '216', zh: '216', en: '216' }
      ],
      answer: 0,
      explain: { de: 'Alle minus Kern: 8³ − 6³ = 512 − 216 = 296. 384 = 6 · 8² zählt Kanten- und Eckwürfel mehrfach.', zh: '总数减去内核：8³ − 6³ = 512 − 216 = 296。384 = 6 · 8² 把棱上和顶点处的小正方体重复数了。', en: 'All minus the core: 8³ − 6³ = 512 − 216 = 296. 384 = 6 · 8² counts edge and corner cubes more than once.' }
    }
  ],
  ledger: [
    { v: 27, calc: () => 3 ** 3, note: 'n = 3 total' },
    { v: 1, calc: () => (3 - 2) ** 3, note: 'unpainted n = 3' },
    { v: 8, calc: () => (4 - 2) ** 3, note: 'unpainted n = 4' },
    { v: 24, calc: () => 12 * (4 - 2), note: '2 faces n = 4' },
    { v: 24, calc: () => 6 * (4 - 2) ** 2, note: '1 face n = 4' },
    { v: 54, calc: () => 6 * (5 - 2) ** 2, note: '1 face n = 5' },
    { v: 36, calc: () => 12 * (5 - 2), note: '2 faces n = 5' },
    { v: 125, calc: () => 5 ** 3, note: 'total n = 5' },
    { v: 48, calc: () => 12 * (6 - 2), note: '2 faces n = 6' },
    { v: 96, calc: () => 6 * (6 - 2) ** 2, note: '1 face n = 6' },
    { v: 64, calc: () => (6 - 2) ** 3, note: 'unpainted n = 6' },
    { v: 216, calc: () => 6 ** 3, note: 'total n = 6; also core n = 8' },
    { v: 150, calc: () => 3 * 8 + 2 * 36 + 54, note: 'painted faces n = 5' },
    { v: 26, calc: () => 27 - 1, note: 'painted cubes n = 3' },
    { v: 54, calc: () => 6 * 3 ** 2, note: 'painted faces n = 3' },
    { v: 27, calc: () => 216 / 8, note: 'factor unpainted n = 4 to 8' },
    { v: 25, calc: () => 5 ** 2, note: 'quiz 1' },
    { v: 343, calc: () => 7 ** 3, note: 'quiz 1' },
    { v: 150, calc: () => 6 * 5 ** 2, note: 'quiz 1 result' },
    { v: 125, calc: () => 5 ** 3, note: 'quiz 1 wrong' },
    { v: 294, calc: () => 6 * 7 ** 2, note: 'quiz 1 wrong' },
    { v: 296, calc: () => 8 ** 3 - 6 ** 3, note: 'quiz 3' },
    { v: 512, calc: () => 8 ** 3, note: 'quiz 3 total' },
    { v: 384, calc: () => 6 * 8 ** 2, note: 'quiz 3 wrong' }
  ]
});
