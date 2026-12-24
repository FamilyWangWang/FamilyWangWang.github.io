/* I-C05 · Wissen: Die vierte Dimension / 第四维 / The fourth dimension */
Lab.deep({
  id: 'I-C05',
  lead: {
    de: 'Einen vierdimensionalen Raum kann sich niemand richtig vorstellen. Trotzdem kann man genau sagen, wie viele Ecken und Kanten ein **vierdimensionaler Würfel** hat, der [[hyperwuerfel]]. Man muss nur ein Muster fortsetzen, das bei Punkt, Strecke, Quadrat und Würfel schon sichtbar ist.',
    zh: '没有人能真正想象出四维空间。尽管如此，我们仍然能准确说出**四维立方体**（即[[hyperwuerfel]]）有多少个顶点和多少条棱。只要把一个在点、线段、正方形和正方体上已经看得出的规律延续下去就行了。',
    en: 'Nobody can really picture a four-dimensional space. Yet we can say exactly how many vertices and edges a **four-dimensional cube**, the [[hyperwuerfel]], has. We only have to continue a pattern that already shows in the point, the segment, the square and the cube.'
  },
  seen: {
    de: `Am Anfang stand die **Dimension** auf 0: ein einzelner Punkt. Dann hast du die Dimension Schritt für Schritt erhöht und jedes Mal auf **▶ Verschieben und verbinden** gedrückt. Die Figur wurde kopiert, die Kopie (rot) wanderte in eine neue Richtung, und gelbe Verbindungen wuchsen von jeder alten Ecke zu ihrer Kopie. So entstanden Strecke, Quadrat und Würfel. In der Tabelle war die jeweilige Zeile hervorgehoben:

<table><tr><th>Figur</th><th>Ecken</th><th>Kanten</th><th>Quadrate</th><th>Würfel</th></tr><tr><td>0D Punkt</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1D Strecke</td><td>2</td><td>1</td><td>0</td><td>0</td></tr><tr><td>2D Quadrat</td><td>4</td><td>4</td><td>1</td><td>0</td></tr><tr><td>3D Würfel</td><td>8</td><td>12</td><td>6</td><td>1</td></tr><tr><td>4D Hyperwürfel</td><td>16</td><td>32</td><td>24</td><td>8</td></tr></table>

Die letzte Zeile zeigte zuerst nur Fragezeichen. Du hast die Kantenzahl vorhergesagt und dann den Hyperwürfel gebaut. Die vierte Richtung passt nicht in den Raum, deshalb wurde die Kopie verkleinert **nach innen** gesetzt: Es entstand ein Würfel im Würfel, der innere etwas mehr als halb so groß.

In der Ansicht **Im 4D drehen** hast du den **Drehwinkel in der x-w-Ebene** auf etwa 180° gestellt. Der orange Würfel in der Mitte wuchs nach außen, der blaue äußere schrumpfte nach innen, bis die beiden die Plätze getauscht hatten.

In der Ansicht **Netz** hast du auf **▶ Netz ausbreiten** gedrückt. Aus einem sichtbaren Würfel kamen 8 Würfel heraus: eine Säule aus vier Würfeln und vier weitere rund um den dritten von unten.`,
    zh: `一开始**维数**是 0：只有一个点。然后你一步一步提高维数，每次都按下 **▶ 平移并连接**。图形被复制，副本（红色）朝一个新方向移动，黄色的连线从每个旧顶点伸向它的副本。就这样依次得到了线段、正方形和正方体。表格中与当前维数对应的那一行会高亮显示：

<table><tr><th>图形</th><th>顶点</th><th>棱</th><th>正方形</th><th>正方体</th></tr><tr><td>0D 点</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1D 线段</td><td>2</td><td>1</td><td>0</td><td>0</td></tr><tr><td>2D 正方形</td><td>4</td><td>4</td><td>1</td><td>0</td></tr><tr><td>3D 正方体</td><td>8</td><td>12</td><td>6</td><td>1</td></tr><tr><td>4D 超立方体</td><td>16</td><td>32</td><td>24</td><td>8</td></tr></table>

最后一行起初只显示问号。你先预测了棱数，然后搭出了超立方体。第四个方向在空间里放不下，所以副本被缩小后放在**里面**：得到一个套在正方体里的正方体，里面那个的大小是外面的一半多一点。

在**在四维中旋转**视图中，你把 **x-w 平面内的旋转角**调到约 180°。中间的橙色正方体向外长大，外面的蓝色正方体向里缩小，最后两者交换了位置。

在**展开图**视图中，你按下 **▶ 摊开展开图**。从看得见的一个正方体里分出了 8 个正方体：四个叠成一根柱子，另外四个围在从下往上第三个的周围。`,
    en: `At the start the **Dimension** was 0: a single point. Then you raised the dimension step by step and each time pressed **▶ Move and connect**. The figure was copied, the copy (red) moved in a new direction, and yellow links grew from every old vertex to its copy. That is how the segment, the square and the cube appeared. In the table the matching row was highlighted:

<table><tr><th>figure</th><th>vertices</th><th>edges</th><th>squares</th><th>cubes</th></tr><tr><td>0D point</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1D segment</td><td>2</td><td>1</td><td>0</td><td>0</td></tr><tr><td>2D square</td><td>4</td><td>4</td><td>1</td><td>0</td></tr><tr><td>3D cube</td><td>8</td><td>12</td><td>6</td><td>1</td></tr><tr><td>4D hypercube</td><td>16</td><td>32</td><td>24</td><td>8</td></tr></table>

At first the last row showed only question marks. You predicted the number of edges and then built the hypercube. The fourth direction does not fit into space, so the copy was made smaller and put **inside**: a cube within a cube, the inner one a little more than half the size.

In the view **Turn in 4D** you set the **Rotation angle in the x-w plane** to about 180°. The orange cube in the middle grew outwards, the blue outer one shrank inwards, until the two had swapped places.

In the view **Net** you pressed **▶ Spread out the net**. Out of one visible cube came 8 cubes: a column of four cubes and four more around the third one from the bottom.`
  },
  why: {
    de: `**Warum gilt das Muster?** Jede neue Figur entsteht gleich: Original, verschobene Kopie, Verbindungen. Daraus kann man die Anzahlen der nächsten Dimension ausrechnen.

**Ecken:** Es gibt die alten Ecken und ihre Kopien, sonst keine. Also verdoppelt sich die Zahl jedes Mal.

**Kanten:** Die alten Kanten gibt es zweimal, im Original und in der Kopie. Außerdem zieht jede alte Ecke beim Verschieben eine neue Kante hinter sich her. Für den Hyperwürfel: 2 · 12 + 8 = **32**.

**Quadrate:** Wieder zweimal die alten, und dazu überstreicht jede alte Kante beim Verschieben ein neues Quadrat: 2 · 6 + 12 = **24**.

**Würfel:** Jedes alte Quadrat überstreicht einen Würfel: 2 · 1 + 6 = **8**.

**Eine zweite Begründung mit Koordinaten.** Beschreibe jede Ecke des Hyperwürfels durch vier Zahlen (x, y, z, w), jede davon −1 oder +1. Für jede Stelle gibt es zwei Möglichkeiten, zusammen 2 · 2 · 2 · 2 = 16 Ecken. Eine Kante verbindet zwei Ecken, die sich in **genau einer** Zahl unterscheiden. Von jeder Ecke gehen also 4 Kanten aus. 16 · 4 = 64 zählt jede Kante doppelt, weil sie zwei Enden hat: 64 : 2 = 32. Beide Wege liefern dasselbe.

Einen der 8 Würfel bekommst du, wenn du **eine** Koordinate festhältst und die anderen drei frei lässt. Man kann 4 Koordinaten wählen und je 2 Werte: 4 · 2 = 8.

**Und das Bild?** Zeichnest du einen Würfel von vorn mit Perspektive, erscheint die hintere Fläche als kleineres Quadrat in der Mitte. Sie ist nicht wirklich kleiner, sie ist nur weiter weg. Genauso ist es im Raum mit dem Hyperwürfel: Der innere Würfel ist der, der in der vierten Richtung „weiter weg“ liegt. Das Bild ist eine Art Schatten: Es verzerrt Längen und Winkel, aber es zeigt richtig, welche Ecke mit welcher verbunden ist.`,
    zh: `**这个规律为什么成立？**每个新图形都是用同样的方法得到的：原图、平移后的副本、连线。由此就能算出下一维的各个数目。

**顶点：**只有旧顶点和它们的副本，没有别的。所以顶点数每次翻一倍。

**棱：**旧棱出现两次，原图里一次，副本里一次。此外，每个旧顶点在平移时都拖出一条新棱。对超立方体：2 × 12 + 8 = **32**。

**正方形：**同样是旧的两份，再加上每条旧棱在平移时扫出一个新正方形：2 × 6 + 12 = **24**。

**正方体：**每个旧正方形扫出一个正方体：2 × 1 + 6 = **8**。

**用坐标再证一次。**用四个数 (x, y, z, w) 表示超立方体的每个顶点，每个数都是 −1 或 +1。每个位置有两种选择，一共 2 × 2 × 2 × 2 = 16 个顶点。一条棱连接两个**恰好有一个**数不同的顶点。因此每个顶点出发有 4 条棱。16 × 4 = 64 把每条棱数了两次，因为棱有两个端点：64 ÷ 2 = 32。两种方法结果相同。

固定**一个**坐标，让其余三个自由变化，就得到 8 个正方体中的一个。可以从 4 个坐标里选一个，每个有 2 个取值：4 × 2 = 8。

**那么图是怎么回事？**从正面按透视法画一个正方体，后面的面是中间一个较小的正方形。它并不是真的更小，只是离得更远。超立方体在空间里也是一样：里面那个正方体就是在第四个方向上“离得更远”的那个。这种图相当于一种影子：它让长度和角度变了形，但正确地显示了哪个顶点和哪个顶点相连。`,
    en: `**Why does the pattern hold?** Every new figure is made the same way: original, moved copy, links. From this we can work out the numbers for the next dimension.

**Vertices:** there are the old vertices and their copies, no others. So the number doubles every time.

**Edges:** the old edges appear twice, in the original and in the copy. In addition, every old vertex drags a new edge behind it as it moves. For the hypercube: 2 · 12 + 8 = **32**.

**Squares:** again twice the old ones, and on top of that every old edge sweeps out a new square as it moves: 2 · 6 + 12 = **24**.

**Cubes:** every old square sweeps out a cube: 2 · 1 + 6 = **8**.

**A second argument with coordinates.** Describe each vertex of the hypercube by four numbers (x, y, z, w), each of them −1 or +1. There are two choices for each place, giving 2 · 2 · 2 · 2 = 16 vertices. An edge joins two vertices that differ in **exactly one** number. So 4 edges start at every vertex. 16 · 4 = 64 counts every edge twice, because it has two ends: 64 ÷ 2 = 32. Both ways give the same.

You get one of the 8 cubes by keeping **one** coordinate fixed and letting the other three vary. You can choose among 4 coordinates with 2 values each: 4 · 2 = 8.

**And the picture?** If you draw a cube from the front with perspective, the back face appears as a smaller square in the middle. It is not really smaller, only farther away. It is the same with the hypercube in space: the inner cube is the one that lies "farther away" in the fourth direction. The picture is a kind of shadow: it distorts lengths and angles, but it shows correctly which vertex is joined to which.`
  },
  formula: {
    intro: {
      de: 'Für den Würfel in d Dimensionen gibt es zwei kurze Formeln, eine für die Ecken V und eine für die Kanten E.',
      zh: '对于 d 维立方体，有两个简短的公式：一个算顶点数 V，一个算棱数 E。',
      en: 'For the cube in d dimensions there are two short formulas, one for the vertices V and one for the edges E.'
    },
    eq: 'V(d) = 2^d    E(d) = d · 2^(d−1)',
    read: {
      de: '„V von d ist gleich zwei hoch d; E von d ist gleich d mal zwei hoch d minus eins.“',
      zh: '“V(d) 等于二的 d 次方；E(d) 等于 d 乘以二的 d 减一次方。”',
      en: '"V of d equals two to the power d; E of d equals d times two to the power d minus one."'
    },
    symbols: [
      ['d', { de: 'Dimension (ohne Einheit)', zh: '维数（无单位）', en: 'dimension (no unit)' }],
      ['V(d)', { de: 'Anzahl der Ecken (ohne Einheit)', zh: '顶点数（无单位）', en: 'number of vertices (no unit)' }],
      ['E(d)', { de: 'Anzahl der Kanten (ohne Einheit)', zh: '棱数（无单位）', en: 'number of edges (no unit)' }]
    ],
    example: {
      de: 'Hyperwürfel, d = 4: V = 2⁴ = **16** und E = 4 · 2³ = 4 · 8 = **32**. Probe mit dem Würfel, d = 3: E = 3 · 2² = 12. Und in fünf Dimensionen: V = 2⁵ = 32, E = 5 · 2⁴ = 80.',
      zh: '超立方体，d = 4：V = 2⁴ = **16**，E = 4 · 2³ = 4 · 8 = **32**。用正方体检验，d = 3：E = 3 · 2² = 12。到了五维：V = 2⁵ = 32，E = 5 · 2⁴ = 80。',
      en: 'Hypercube, d = 4: V = 2⁴ = **16** and E = 4 · 2³ = 4 · 8 = **32**. Check with the cube, d = 3: E = 3 · 2² = 12. And in five dimensions: V = 2⁵ = 32, E = 5 · 2⁴ = 80.'
    },
    deeper: {
      de: 'So dreht das Labor in der x-w-Ebene: Aus x und w werden x′ = x · cos α − w · sin α und w′ = x · sin α + w · cos α, y und z bleiben gleich. Danach wird jeder Punkt für das Bild mit einem Faktor gestreckt, der proportional zu 3 / (3 − w′) ist. Bei α = 0° gehört zu w = +1 der Wert 1,5 und zu w = −1 der Wert 0,75. Darum ist der blaue Würfel im Bild doppelt so groß wie der orange. Bei α = 180° ist w′ = −w, die Größen sind also vertauscht.',
      zh: '实验室是这样在 x-w 平面里旋转的：x 和 w 变成 x′ = x · cos α − w · sin α 和 w′ = x · sin α + w · cos α，y 和 z 不变。然后画图时把每个点按一个与 3 / (3 − w′) 成正比的倍数缩放。α = 0° 时，w = +1 对应 1.5，w = −1 对应 0.75。所以图中蓝色正方体是橙色的两倍大。α = 180° 时 w′ = −w，大小就互换了。',
      en: 'This is how the lab turns in the x-w plane: x and w become x′ = x · cos α − w · sin α and w′ = x · sin α + w · cos α, while y and z stay the same. Then for the picture every point is stretched by a factor proportional to 3 / (3 − w′). At α = 0°, w = +1 goes with 1.5 and w = −1 with 0.75. That is why the blue cube looks twice as large as the orange one. At α = 180°, w′ = −w, so the sizes are swapped.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Die vierte Dimension ist immer die Zeit.“',
        zh: '“第四维永远是时间。”',
        en: '"The fourth dimension is always time."'
      },
      fix: {
        de: 'Man kann die Zeit als vierte Zahl verwenden, etwa bei einer Verabredung: Ort und Uhrzeit. Beim Hyperwürfel ist w aber eine vierte **Raumrichtung**, die auf x, y und z senkrecht steht. So etwas ist in der Mathematik erlaubt, auch wenn wir es nicht zeigen können.',
        zh: '可以把时间当作第四个数，比如约会时要说地点和时刻。但超立方体里的 w 是第四个**空间方向**，它与 x、y、z 都垂直。数学上允许这样做，尽管我们无法把它展示出来。',
        en: 'Time can be used as a fourth number, for example when arranging to meet: place and time. But in the hypercube w is a fourth **direction of space**, at right angles to x, y and z. Mathematics allows this even though we cannot show it.'
      }
    },
    {
      claim: {
        de: '„Der Hyperwürfel ist ein kleiner Würfel in einem großen Würfel.“',
        zh: '“超立方体就是大正方体里套着一个小正方体。”',
        en: '"The hypercube is a small cube inside a large cube."'
      },
      fix: {
        de: 'Das ist nur sein Schattenbild. In vier Dimensionen sind alle 8 Würfel gleich groß, und alle Kanten sind gleich lang. Auch die sechs schiefen Körper zwischen innen und außen sind in Wahrheit ganz normale Würfel.',
        zh: '那只是它的影子图。在四维中 8 个正方体一样大，所有的棱一样长。里外两层之间那六个歪斜的立体，实际上也是完全正常的正方体。',
        en: 'That is only its shadow picture. In four dimensions all 8 cubes are the same size and all edges are equally long. Even the six slanted solids between inside and outside are in truth perfectly ordinary cubes.'
      }
    },
    {
      claim: {
        de: '„Mit jeder Dimension verdoppeln sich auch die Kanten.“',
        zh: '“每增加一维，棱数也翻一倍。”',
        en: '"With each dimension the edges double too."'
      },
      fix: {
        de: 'Nur die Ecken verdoppeln sich. Bei den Kanten kommen zu den verdoppelten alten noch die neuen Verbindungen hinzu. Deshalb geht es von 12 auf 32 und nicht auf 24.',
        zh: '只有顶点数翻倍。棱数除了旧棱翻倍之外，还要加上新的连线。所以从 12 变成的是 32，而不是 24。',
        en: 'Only the vertices double. For the edges, the new links are added to the doubled old ones. That is why 12 becomes 32 and not 24.'
      }
    },
    {
      claim: {
        de: '„Was man sich nicht vorstellen kann, kann man auch nicht berechnen.“',
        zh: '“想象不出来的东西，也就无法计算。”',
        en: '"What cannot be pictured cannot be calculated either."'
      },
      fix: {
        de: 'Doch. Vier Zahlen pro Ecke und klare Regeln genügen. Ecken, Kanten und sogar Abstände lassen sich genau berechnen, ganz ohne ein inneres Bild.',
        zh: '可以的。每个顶点用四个数，再加上明确的规则就够了。顶点、棱，甚至距离都能准确算出来，完全不需要脑海中的图像。',
        en: 'It can. Four numbers per vertex and clear rules are enough. Vertices, edges and even distances can be worked out exactly, without any mental picture.'
      }
    }
  ],
  life: {
    de: `**Daten:** Notierst du von jeder Person Körpergröße, Gewicht, Alter und Schuhgröße, dann ist jede Person ein Punkt mit vier Koordinaten. Programme, die Daten auswerten, rechnen oft mit viel mehr als drei solchen Richtungen.

**Computer:** Die 16 Zahlenfolgen aus vier Nullen und Einsen, von 0000 bis 1111, sind genau die Ecken eines Hyperwürfels. Benachbarte Ecken unterscheiden sich in einer einzigen Stelle. Manche Parallelrechner haben ihre Prozessoren wie die Ecken eines höherdimensionalen Würfels verkabelt.

**Kunst:** Salvador Dalí hat 1954 in einem berühmten Kreuzigungsbild das Netz des Hyperwürfels aus 8 Würfeln gemalt.

So wie sich ein Würfelnetz aus 6 Quadraten nur falten lässt, wenn man die Ebene verlässt, müsste man diese 8 Würfel in die vierte Richtung klappen.

In der nächsten Lektion, **Der Menger-Schwamm**, begegnest du einem Würfel, bei dem es mit der Dimension noch seltsamer zugeht.`,
    zh: `**数据：**如果你记录每个人的身高、体重、年龄和鞋码，那么每个人就是一个有四个坐标的点。分析数据的程序常常要在远多于三个这样的方向上做计算。

**计算机：**由四个零和一组成的 16 个序列，从 0000 到 1111，正好就是超立方体的顶点。相邻顶点只有一位不同。有些并行计算机把处理器按高维立方体顶点的方式连接起来。

**艺术：**萨尔瓦多·达利在 1954 年的一幅著名的受难图中，画出了超立方体由 8 个正方体组成的展开图。

就像由 6 个正方形组成的正方体展开图只有离开平面才能折起来一样，要折这 8 个正方体，就得朝第四个方向折。

下一课**门格海绵**中，你会遇到一个立方体，它的维数更加奇特。`,
    en: `**Data:** if you note each person's height, weight, age and shoe size, every person becomes a point with four coordinates. Programs that analyse data often calculate with many more than three such directions.

**Computers:** the 16 strings of four zeros and ones, from 0000 to 1111, are exactly the vertices of a hypercube. Neighbouring vertices differ in a single place. Some parallel computers have wired their processors like the vertices of a higher-dimensional cube.

**Art:** in 1954 Salvador Dalí painted the hypercube's net of 8 cubes in a famous picture of the Crucifixion.

Just as a cube net of 6 squares can only be folded by leaving the plane, these 8 cubes would have to be folded into the fourth direction.

In the next lesson, **The Menger sponge**, you meet a cube whose dimension is stranger still.`
  },
  quiz: [
    {
      q: {
        de: 'Ein Hyperwürfel hat Ecken (x, y, z, w) mit den Werten −1 oder +1. Welche Ecke ist mit (1, 1, 1, 1) durch eine Kante verbunden?',
        zh: '超立方体的顶点是 (x, y, z, w)，各个值为 −1 或 +1。哪个顶点与 (1, 1, 1, 1) 由一条棱相连？',
        en: 'A hypercube has vertices (x, y, z, w) with values −1 or +1. Which vertex is joined to (1, 1, 1, 1) by an edge?'
      },
      options: [
        { de: '(1, 1, −1, 1)', zh: '(1, 1, −1, 1)', en: '(1, 1, −1, 1)' },
        { de: '(−1, −1, 1, 1)', zh: '(−1, −1, 1, 1)', en: '(−1, −1, 1, 1)' },
        { de: '(−1, −1, −1, −1)', zh: '(−1, −1, −1, −1)', en: '(−1, −1, −1, −1)' }
      ],
      answer: 0,
      explain: {
        de: 'Eine Kante verbindet zwei Ecken, die sich in genau einer Koordinate unterscheiden. Nur bei (1, 1, −1, 1) ist das so.',
        zh: '一条棱连接两个恰好有一个坐标不同的顶点。只有 (1, 1, −1, 1) 符合。',
        en: 'An edge joins two vertices that differ in exactly one coordinate. Only (1, 1, −1, 1) does.'
      }
    },
    {
      q: {
        de: 'Wie viele Kanten hat der fünfdimensionale Würfel?',
        zh: '五维立方体有多少条棱？',
        en: 'How many edges does the five-dimensional cube have?'
      },
      options: [
        { de: '80', zh: '80', en: '80' },
        { de: '64', zh: '64', en: '64' },
        { de: '160', zh: '160', en: '160' },
        { de: '48', zh: '48', en: '48' }
      ],
      answer: 0,
      explain: {
        de: 'Zweimal die Kanten des Hyperwürfels plus eine neue pro Ecke: 2 · 32 + 16 = 80.',
        zh: '超立方体棱数的两倍，再加上每个顶点一条新棱：2 × 32 + 16 = 80。',
        en: 'Twice the edges of the hypercube plus one new edge per vertex: 2 · 32 + 16 = 80.'
      }
    },
    {
      q: {
        de: 'Warum hat der Hyperwürfel 24 Quadrate, obwohl 8 Würfel zusammen 48 Flächen haben?',
        zh: '8 个正方体一共有 48 个面，为什么超立方体只有 24 个正方形？',
        en: 'Why does the hypercube have 24 squares although 8 cubes have 48 faces altogether?'
      },
      options: [
        { de: 'Jedes Quadrat gehört zu zwei Würfeln.', zh: '每个正方形同时属于两个正方体。', en: 'Every square belongs to two cubes.' },
        { de: 'Die Hälfte der Quadrate liegt im Inneren des Bildes und zählt nicht.', zh: '有一半正方形在图的内部，不算数。', en: 'Half of the squares are inside the picture and do not count.' },
        { de: 'Vier der Würfel haben gar keine Flächen.', zh: '其中四个正方体根本没有面。', en: 'Four of the cubes have no faces at all.' }
      ],
      answer: 0,
      explain: {
        de: 'An jedem Quadrat stoßen zwei Würfel zusammen, also zählt 8 · 6 = 48 jedes doppelt: 48 : 2 = 24.',
        zh: '每个正方形处都有两个正方体相接，所以 8 × 6 = 48 把每个正方形数了两次：48 ÷ 2 = 24。',
        en: 'Two cubes meet at every square, so 8 · 6 = 48 counts each one twice: 48 ÷ 2 = 24.'
      }
    }
  ],
  ledger: [
    { v: 16, calc: () => 2 ** 4, note: 'vertices 4D' },
    { v: 32, calc: () => 2 * 12 + 8, note: 'edges 4D' },
    { v: 24, calc: () => 2 * 6 + 12, note: 'squares 4D' },
    { v: 8, calc: () => 2 * 1 + 6, note: 'cubes 4D' },
    { v: 12, calc: () => 3 * 2 ** 2, note: 'edges 3D' },
    { v: 64, calc: () => 16 * 4, note: 'edge ends 4D' },
    { v: 80, calc: () => 5 * 2 ** 4, note: 'edges 5D' },
    { v: 48, calc: () => 8 * 6, note: 'faces of 8 cubes' },
    { v: 1.5, calc: () => 3 / (3 - 1), note: 'perspective factor w = +1' },
    { v: 0.75, calc: () => 3 / (3 + 1), note: 'perspective factor w = −1' }
  ]
});
