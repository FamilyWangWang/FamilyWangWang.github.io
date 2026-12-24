/* G-C06 · Wissen: Ähnliche Körper: k, k², k³ / 相似立体：k、k²、k³ / Similar solids: k, k², k³ */
Lab.deep({
  id: 'G-C06',
  lead: {
    de: 'Macht man **alle** Längen eines Körpers k-mal so lang, entsteht ein [[aehnlich]]er Körper. Seine [[oberflaeche|Oberfläche]] wird **k²**-mal so groß, sein [[volumen|Volumen]] **k³**-mal. Deshalb verhält sich ein großer Körper anders als ein kleiner mit derselben Form.',
    zh: '把一个立体的**所有**长度都变成原来的 k 倍，就得到一个[[aehnlich]]的立体。它的[[oberflaeche]]变成 **k²** 倍，[[volumen]]变成 **k³** 倍。所以形状相同的大物体和小物体，表现并不一样。',
    en: 'Make **all** lengths of a solid k times as long and you get a [[aehnlich]] solid. Its [[oberflaeche]] becomes **k²** times as large, its [[volumen]] **k³** times. That is why a large body behaves differently from a small one of the same shape.'
  },
  seen: {
    de: `Im Labor stand links eine Figur aus Einheitswürfeln in Originalgröße und rechts ihre Vergrößerung. Mit **Vergrößerung k** hast du k von 1 bis 4 eingestellt. Unter **Zählen** gibt es die Wahl zwischen **Würfel (Volumen)** und **Quadrate der Oberfläche**. Eine Tabelle zeigte dazu Kante, Oberfläche und Volumen. Jedes neue k, das du ausprobiert hast, füllte dort eine weitere Zeile.

**Der Würfel:** Zuerst solltest du schätzen, wie viel Farbe ein Würfel mit doppelter Kante braucht. Dann hast du gezählt. Aus 6 Quadraten wurden bei k = 2 schon 24 und bei k = 3 sogar 54. Jede der 6 Flächen ist ein Quadrat aus k × k kleinen Quadraten.

**Die L-Form:** Sie besteht aus 4 Würfeln. Verdoppelt man alle Längen, sind es nicht 8, sondern 32 Würfel. Bei k = 3 sind es 108.

<table><tr><th>Figur</th><th>k</th><th>Oberfläche (Quadrate)</th><th>Volumen (Würfel)</th></tr><tr><td>Würfel</td><td>1</td><td>6</td><td>1</td></tr><tr><td>Würfel</td><td>2</td><td>24</td><td>8</td></tr><tr><td>Würfel</td><td>3</td><td>54</td><td>27</td></tr><tr><td>L-Form</td><td>1</td><td>18</td><td>4</td></tr><tr><td>L-Form</td><td>2</td><td>72</td><td>32</td></tr><tr><td>L-Form</td><td>3</td><td>162</td><td>108</td></tr></table>

**Die Treppe:** Sie besteht aus 6 Würfeln und hat 24 Quadrate Oberfläche. Bei k = 4 zählt man 384 Würfel und auch 384 Quadrate. Dass beide Zahlen gleich sind, ist Zufall: Von den drei Figuren passiert das bei k von 1 bis 4 nur hier.`,
    zh: `实验室里，左边是一个由单位小方块组成的原始图形，右边是它放大后的样子。你用**放大倍数 k** 把 k 从 1 调到 4。**数一数**下面有两个选项：**小方块（体积）**或**表面的小正方形**。旁边的表格列出棱长、表面积和体积。每试一个新的 k，表格就多填一行。

**正方体：** 先让你猜：棱长变成两倍的正方体需要多少颜料。然后动手数。原来是 6 个小正方形，k = 2 时已经是 24 个，k = 3 时是 54 个。6 个面中的每一个都是由 k × k 个小正方形组成的大正方形。

**L 形：** 它由 4 个小方块组成。所有长度变成两倍后，小方块不是 8 个，而是 32 个。k = 3 时是 108 个。

<table><tr><th>图形</th><th>k</th><th>表面积（小正方形）</th><th>体积（小方块）</th></tr><tr><td>正方体</td><td>1</td><td>6</td><td>1</td></tr><tr><td>正方体</td><td>2</td><td>24</td><td>8</td></tr><tr><td>正方体</td><td>3</td><td>54</td><td>27</td></tr><tr><td>L 形</td><td>1</td><td>18</td><td>4</td></tr><tr><td>L 形</td><td>2</td><td>72</td><td>32</td></tr><tr><td>L 形</td><td>3</td><td>162</td><td>108</td></tr></table>

**台阶：** 它由 6 个小方块组成，表面积是 24 个小正方形。k = 4 时能数出 384 个小方块，小正方形也是 384 个。这两个数相等是巧合：三个图形中，k 从 1 到 4，只有这里出现这种情况。`,
    en: `In the lab a figure made of unit cubes stood on the left at its original size, and its enlargement on the right. With **Enlargement k** you set k from 1 to 4. Under **Count** there is the choice between **Cubes (volume)** and **Squares of the surface**. A table listed edge, surface and volume. Every new k you tried filled another row there.

**The cube:** first you had to guess how much paint a cube with a doubled edge needs. Then you counted. The 6 squares became 24 for k = 2 and as many as 54 for k = 3. Each of the 6 faces is a square made of k × k small squares.

**The L shape:** it is made of 4 cubes. When all lengths are doubled, there are not 8 but 32 cubes. For k = 3 there are 108.

<table><tr><th>figure</th><th>k</th><th>surface (squares)</th><th>volume (cubes)</th></tr><tr><td>cube</td><td>1</td><td>6</td><td>1</td></tr><tr><td>cube</td><td>2</td><td>24</td><td>8</td></tr><tr><td>cube</td><td>3</td><td>54</td><td>27</td></tr><tr><td>L shape</td><td>1</td><td>18</td><td>4</td></tr><tr><td>L shape</td><td>2</td><td>72</td><td>32</td></tr><tr><td>L shape</td><td>3</td><td>162</td><td>108</td></tr></table>

**The stairs:** they are made of 6 cubes and have a surface of 24 squares. For k = 4 you count 384 cubes and also 384 squares. That the two numbers are equal is a coincidence: among the three figures with k from 1 to 4 it happens only here.`
  },
  why: {
    de: `**Ein einzelnes Quadrat.** Verlängert man beide Seiten eines Einheitsquadrats auf das k-Fache, passen k Reihen mit je k Einheitsquadraten hinein, also k · k = k².

**Ein einzelner Würfel.** Hier wächst noch eine dritte Richtung mit. Es entstehen k Schichten mit je k² Würfeln, also k · k · k = k³. Jede Längenrichtung bringt genau einen Faktor k.

**Eine ganze Figur.** Jeder der alten Würfel wird zu einem Block aus k³ kleinen Würfeln. Keine Blöcke überlappen und es entstehen keine Lücken. Also ist das neue Volumen k³-mal das alte.

Für die Oberfläche schaut man auf die einzelnen Seitenflächen. Wo zwei Würfel aneinanderkleben, liegt die Fläche im Inneren, und das bleibt nach dem Vergrößern so. Jedes Quadrat, das außen lag, liegt wieder außen und besteht nun aus k² Quadraten. Also ist die neue Oberfläche k²-mal die alte.

**Andere Körper.** Die Regel gilt auch ohne Würfel, zum Beispiel für Pyramiden und Kugeln. Das Volumen kann man sich mit sehr kleinen Würfeln beliebig genau ausgefüllt denken. Jeder davon wächst auf das k³-Fache, also auch ihre Summe. Ebene Seitenflächen zerlegt man in Dreiecke: Beim Vergrößern werden Grundseite und Höhe je k-mal so lang, der Inhalt also k²-mal so groß. Gekrümmte Flächen nähert man durch immer mehr kleine Dreiecke an.

**Das Verhältnis.** Beim Vergrößern wird die Oberfläche mit k² und das Volumen mit k³ multipliziert. Der Quotient Oberfläche : Volumen wird also mit k² : k³ = 1 : k multipliziert, das heißt durch k geteilt. Beim Würfel mit der Kantenlänge 1 ist das Verhältnis 6 : 1, bei Kante 2 nur noch 24 : 8 = 3 und bei Kante 3 nur 54 : 27 = 2. Stell dir ein Stück Würfelzucker vor: Zerbrichst du es, entstehen neue Flächen, aber die Zuckermenge bleibt gleich. Alle Stücke zusammen haben mehr Oberfläche als das eine große.`,
    zh: `**单个小正方形。** 把单位正方形的两条边都变成 k 倍，里面能放下 k 行、每行 k 个单位正方形，一共 k · k = k² 个。

**单个小方块。** 这时还多了第三个方向。得到 k 层，每层 k² 个小方块，一共 k · k · k = k³ 个。每个长度方向正好带来一个因数 k。

**整个图形。** 原来的每个小方块都变成由 k³ 个小方块组成的一大块。这些大块互不重叠，也不留缝隙。所以新体积是原来的 k³ 倍。

看表面积时，要看一个个小面。两个小方块贴在一起的面在内部，放大以后仍然在内部。原来在外面的每个小正方形，放大后还在外面，并且由 k² 个小正方形组成。所以新表面积是原来的 k² 倍。

**其他立体。** 这个规律不只适用于小方块拼成的图形，比如棱锥和球也一样。可以想象用非常小的方块把体积填满，要多精确就有多精确。每个小方块变成 k³ 倍，它们的总和也就变成 k³ 倍。平的表面可以分成三角形：放大时底和高都变成 k 倍，面积就变成 k² 倍。弯曲的表面用越来越多的小三角形去逼近。

**比值。** 放大时表面积乘以 k²，体积乘以 k³。所以“表面积 : 体积”这个比值乘以 k² : k³ = 1 : k，也就是除以 k。棱长为 1 的正方体，这个比值是 6 : 1；棱长为 2 时只有 24 : 8 = 3；棱长为 3 时只有 54 : 27 = 2。想象一块方糖：把它掰碎，会出现新的面，糖的总量却不变。所有小块加起来的表面积比原来那一大块大。`,
    en: `**A single square.** Make both sides of a unit square k times as long, and k rows of k unit squares fit inside, so k · k = k².

**A single cube.** Here a third direction grows as well. You get k layers of k² cubes each, so k · k · k = k³. Each direction of length contributes exactly one factor k.

**A whole figure.** Each of the old cubes turns into a block of k³ small cubes. No blocks overlap and no gaps appear. So the new volume is k³ times the old one.

For the surface, look at the individual faces. Where two cubes are stuck together, the face is inside, and it stays inside after enlarging. Each square that was outside is outside again and now consists of k² squares. So the new surface is k² times the old one.

**Other solids.** The rule holds without cubes too, for example for pyramids and spheres. You can imagine the volume filled with very small cubes, as accurately as you like. Each of them grows k³ times, so their sum does too. Flat faces can be split into triangles: when enlarging, base and height each become k times as long, so the area becomes k² times as large. Curved surfaces are approximated by more and more small triangles.

**The ratio.** Enlarging multiplies the surface by k² and the volume by k³. So the quotient surface : volume is multiplied by k² : k³ = 1 : k, that is, divided by k. For a cube with edge 1 the ratio is 6 : 1, with edge 2 it is only 24 : 8 = 3 and with edge 3 only 54 : 27 = 2. Think of a sugar cube: if you break it, new faces appear, but the amount of sugar stays the same. All the pieces together have more surface than the one large piece.`
  },
  formula: {
    intro: {
      de: 'Für zwei ähnliche Körper mit dem Streckfaktor k (alter Körper A und V, neuer Körper A′ und V′) gilt:',
      zh: '两个相似立体，相似比为 k（原立体是 A 和 V，新立体是 A′ 和 V′），则有：',
      en: 'For two similar solids with scale factor k (old solid A and V, new solid A′ and V′):'
    },
    eq: 'A′ = k² · A    V′ = k³ · V',
    read: {
      de: 'A Strich ist k Quadrat mal A. V Strich ist k hoch drei mal V.',
      zh: 'A 撇等于 k 的平方乘以 A。V 撇等于 k 的立方乘以 V。',
      en: 'A prime equals k squared times A. V prime equals k cubed times V.'
    },
    symbols: [
      ['k', { de: 'Verhältnis einer neuen Länge zur alten (ohne Einheit)', zh: '新长度与原长度之比（无单位）', en: 'ratio of a new length to the old one (no unit)' }],
      ['A, A′', { de: 'Oberfläche vorher und nachher (z. B. cm²)', zh: '放大前后的表面积（如 cm²）', en: 'surface before and after (e.g. cm²)' }],
      ['V, V′', { de: 'Volumen vorher und nachher (z. B. cm³)', zh: '放大前后的体积（如 cm³）', en: 'volume before and after (e.g. cm³)' }]
    ],
    example: {
      de: `L-Form aus dem Labor mit A = 18 Quadraten und V = 4 Würfeln, k = 3:

A′ = 3² · 18 = 9 · 18 = 162 Quadrate

V′ = 3³ · 4 = 27 · 4 = 108 Würfel

Genau diese Zahlen zeigt die Tabelle. Ist k kleiner als 1, wird verkleinert: Bei einem Modell im [[massstab|Maßstab]] 1 : 10 ist k = 1/10.`,
      zh: `实验里的 L 形：A = 18 个小正方形，V = 4 个小方块，k = 3：

A′ = 3² · 18 = 9 · 18 = 162 个小正方形

V′ = 3³ · 4 = 27 · 4 = 108 个小方块

表格里显示的正是这两个数。如果 k 小于 1，就是缩小：[[massstab]]为 1 : 10 的模型，k = 1/10。`,
      en: `The L shape from the lab with A = 18 squares and V = 4 cubes, k = 3:

A′ = 3² · 18 = 9 · 18 = 162 squares

V′ = 3³ · 4 = 27 · 4 = 108 cubes

The table shows exactly these numbers. If k is smaller than 1, the solid shrinks: for a model at a [[massstab]] of 1 : 10, k = 1/10.`
    },
    deeper: {
      de: 'Man kann auch rückwärts rechnen. Soll ein Würfel mit Kante 10 cm das doppelte Volumen bekommen, braucht man k³ = 2. Also ist k die dritte Wurzel aus 2, etwa 1,26. Die neue Kante ist dann nur rund 12,6 cm lang. Die Oberfläche wächst dabei auf das k²-Fache, also etwa auf das 1,59-Fache.',
      zh: '也可以倒过来算。要让棱长 10 cm 的正方体体积变成两倍，需要 k³ = 2。所以 k 是 2 的立方根，约 1.26。新的棱长只有约 12.6 cm。这时表面积变成 k² 倍，约为原来的 1.59 倍。',
      en: 'You can also calculate backwards. For a cube with edge 10 cm to get twice the volume you need k³ = 2. So k is the cube root of 2, about 1.26. The new edge is then only about 12.6 cm long. The surface grows k² times, to about 1.59 times its old value.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so lang heißt doppelt so viel.“', zh: '“长度变两倍，什么都变两倍。”', en: '"Twice as long means twice as much."' },
      fix: {
        de: 'Werden alle Längen verdoppelt, verdoppeln sich nur die Längen. Flächen werden 4-mal und Volumen 8-mal so groß, denn es wachsen zwei beziehungsweise drei Richtungen gleichzeitig.',
        zh: '所有长度变成两倍时，只有长度是两倍。面积变成 4 倍，体积变成 8 倍，因为分别有两个和三个方向同时增大。',
        en: 'When all lengths are doubled, only the lengths double. Areas become 4 times and volumes 8 times as large, because two or three directions grow at the same time.'
      }
    },
    {
      claim: { de: '„k³ gilt nur für Würfel.“', zh: '“k³ 只对正方体成立。”', en: '"k³ only holds for cubes."' },
      fix: {
        de: 'Es gilt für jeden Körper, solange **alle** Längen mit demselben Faktor k multipliziert werden. Im Labor hast du es an der L-Form gesehen.',
        zh: '只要**所有**长度都乘同一个 k，任何立体都成立。你在实验里已经用 L 形看到了。',
        en: 'It holds for every solid as long as **all** lengths are multiplied by the same factor k. In the lab you saw it with the L shape.'
      }
    },
    {
      claim: { de: '„Macht man eine Dose doppelt so hoch, ist sie ähnlich und fasst 8-mal so viel.“', zh: '“把罐子做成两倍高，它和原来相似，能装 8 倍。”', en: '"Make a can twice as tall and it is similar and holds 8 times as much."' },
      fix: {
        de: 'Ist nur die Höhe doppelt so groß und der Durchmesser gleich, ändert sich die Form. Die Körper sind nicht ähnlich, und das Volumen wird nur 2-mal so groß.',
        zh: '只有高变成两倍、直径不变时，形状变了。两个罐子不相似，容积只变成 2 倍。',
        en: 'If only the height is doubled and the diameter stays the same, the shape changes. The solids are not similar, and the volume only becomes 2 times as large.'
      }
    },
    {
      claim: { de: '„Wird der Körper größer, hat er auch im Verhältnis mehr Oberfläche.“', zh: '“物体越大，相对来说表面积也越大。”', en: '"A larger body also has relatively more surface."' },
      fix: {
        de: 'Die Oberfläche wächst zwar, aber langsamer als das Volumen. Bei gleicher Form gehört zum größeren Körper **weniger** Oberfläche pro Volumen.',
        zh: '表面积虽然增大，却比体积增长得慢。形状相同时，较大的物体**单位体积的表面积更小**。',
        en: 'The surface does grow, but more slowly than the volume. For the same shape, the larger body has **less** surface per volume.'
      }
    }
  ],
  life: {
    de: `**Tiere:** Wäre ein Mensch bei gleicher Form und [[dichte|Dichte]] 10-mal so groß, wöge er 1000-mal so viel. Der Querschnitt seiner Knochen wäre nur 100-mal so groß, jeder Quadratzentimeter Knochen müsste also 10-mal so viel tragen. Kleine Säugetiere wie Mäuse haben viel Oberfläche im Vergleich zum Volumen, verlieren deshalb schnell Wärme und müssen im Verhältnis zu ihrem Körpergewicht viel fressen.

**Küche:** Zerstoßenes Eis kühlt ein Getränk schneller als ein einziger Eisklotz mit derselben Masse, weil es mehr Oberfläche hat.

**Papier:** Ein Blatt DIN A3 hat doppelt so viel Fläche wie DIN A4. Seine Seiten sind aber nur etwa 1,41-mal so lang.

In der nächsten Lektion **Zentrische Streckung im Raum: Schnitte durch Pyramide und Kegel** entstehen ähnliche Figuren, wenn man eine Pyramide oder einen Kegel parallel zur Grundfläche durchschneidet. Ist k der Abstand des Schnitts von der Spitze geteilt durch die Höhe, so ist die Schnittfläche k²-mal so groß wie die Grundfläche.`,
    zh: `**动物：** 如果一个人形状和[[dichte]]不变，身高却变成 10 倍，体重就会变成 1000 倍。骨头的横截面积只变成 100 倍，所以每平方厘米的骨头要承担 10 倍的重量。老鼠之类的小型哺乳动物相对于体积有很大的表面积，因此散热快，相对于体重要吃很多东西。

**厨房：** 同样质量的冰，碎冰比一整块冰让饮料冷得更快，因为它的表面积更大。

**纸张：** 一张 A3 纸的面积是 A4 纸的两倍，边长却只有约 1.41 倍。

下一课**空间中的位似：棱锥和圆锥的截面**里，平行于底面切开棱锥或圆锥，会得到与底面相似的图形。设 k 是截面到顶点的距离除以高，那么截面面积就是底面积的 k² 倍。`,
    en: `**Animals:** if a person had the same shape and [[dichte]] but were 10 times as tall, they would weigh 1000 times as much. The cross-section of their bones would be only 100 times as large, so each square centimetre of bone would have to carry 10 times as much. Small mammals such as mice have a lot of surface compared with their volume, so they lose heat quickly and have to eat a lot for their body weight.

**Kitchen:** crushed ice cools a drink faster than a single block of ice of the same mass, because it has more surface.

**Paper:** a sheet of A3 has twice the area of A4. Its sides, however, are only about 1.41 times as long.

In the next lesson, **Central dilation in space: sections through pyramid and cone**, similar figures arise when you cut a pyramid or a cone parallel to the base. If k is the distance of the cut from the apex divided by the height, the section has k² times the area of the base.`
  },
  quiz: [
    {
      q: { de: 'Zwei Körper sind ähnlich. Der größere hat das 64-fache Volumen des kleineren. Wie groß ist seine Oberfläche im Vergleich?', zh: '两个立体相似。大的体积是小的 64 倍。它的表面积是小的几倍？', en: 'Two solids are similar. The larger one has 64 times the volume of the smaller one. How large is its surface in comparison?' },
      options: [
        { de: '16-mal so groß', zh: '16 倍', en: '16 times as large' },
        { de: '64-mal so groß', zh: '64 倍', en: '64 times as large' },
        { de: '4-mal so groß', zh: '4 倍', en: '4 times as large' },
        { de: '8-mal so groß', zh: '8 倍', en: '8 times as large' }
      ],
      answer: 0,
      explain: { de: 'Aus k³ = 64 folgt k = 4. Die Oberfläche wird k² = 16-mal so groß.', zh: '由 k³ = 64 得 k = 4。表面积变成 k² = 16 倍。', en: 'k³ = 64 gives k = 4. The surface becomes k² = 16 times as large.' }
    },
    {
      q: { de: 'Ein massives Modell einer Statue im Maßstab 1 : 20 wiegt 0,5 kg. Wie schwer ist die massive, ähnliche Statue aus demselben Material?', zh: '一个比例 1 : 20 的实心雕像模型重 0.5 kg。用同样材料做成的实心相似雕像有多重？', en: 'A solid model of a statue at a scale of 1 : 20 weighs 0.5 kg. How heavy is the solid, similar statue made of the same material?' },
      options: [
        { de: '4000 kg', zh: '4000 kg', en: '4,000 kg' },
        { de: '200 kg', zh: '200 kg', en: '200 kg' },
        { de: '10 kg', zh: '10 kg', en: '10 kg' }
      ],
      answer: 0,
      explain: { de: 'Die Masse wächst wie das Volumen: 20³ = 8000, und 8000 · 0,5 kg = 4000 kg.', zh: '质量和体积按同样的倍数增长：20³ = 8000，8000 · 0.5 kg = 4000 kg。', en: 'Mass grows like volume: 20³ = 8,000, and 8,000 · 0.5 kg = 4,000 kg.' }
    },
    {
      q: { de: 'Ein Körper wird so vergrößert, dass seine Oberfläche 9-mal so groß ist. Er bleibt dabei ähnlich. Wie ändert sich das Volumen?', zh: '一个立体按相似的方式放大，表面积变成 9 倍。体积怎样变化？', en: 'A solid is enlarged so that its surface is 9 times as large, and it stays similar. How does the volume change?' },
      options: [
        { de: 'Es wird 27-mal so groß.', zh: '变成 27 倍。', en: 'It becomes 27 times as large.' },
        { de: 'Es wird 9-mal so groß.', zh: '变成 9 倍。', en: 'It becomes 9 times as large.' },
        { de: 'Es wird 81-mal so groß.', zh: '变成 81 倍。', en: 'It becomes 81 times as large.' }
      ],
      answer: 0,
      explain: { de: 'Aus k² = 9 folgt k = 3, und k³ = 27.', zh: '由 k² = 9 得 k = 3，k³ = 27。', en: 'k² = 9 gives k = 3, and k³ = 27.' }
    }
  ],
  ledger: [
    { v: 24, calc: () => 6 * 2 ** 2, note: 'cube surface k=2; also stairs surface k=1' },
    { v: 54, calc: () => 6 * 3 ** 2, note: 'cube surface k=3' },
    { v: 8, calc: () => 2 ** 3, note: 'cube volume k=2' },
    { v: 27, calc: () => 3 ** 3, note: 'cube volume k=3' },
    { v: 18, calc: () => 4 * 6 - 2 * 3, note: 'L surface k=1' },
    { v: 72, calc: () => 18 * 4, note: 'L surface k=2' },
    { v: 162, calc: () => 18 * 9, note: 'L surface k=3' },
    { v: 32, calc: () => 4 * 8, note: 'L volume k=2' },
    { v: 108, calc: () => 4 * 27, note: 'L volume k=3' },
    { v: 384, calc: () => 24 * 16, note: 'stairs surface k=4' },
    { v: 384, calc: () => 6 * 64, note: 'stairs volume k=4' },
    { v: 1.26, calc: () => Math.cbrt(2), note: 'k for double volume' },
    { v: 12.6, calc: () => 10 * Math.cbrt(2), note: 'new edge' },
    { v: 1.59, calc: () => Math.cbrt(2) ** 2, note: 'surface factor' },
    { v: 1000, calc: () => 10 ** 3, note: 'mass factor' },
    { v: 100, calc: () => 10 ** 2, note: 'cross-section factor' },
    { v: 1.41, calc: () => Math.SQRT2, note: 'A3/A4 side ratio' },
    { v: 16, calc: () => Math.round(Math.cbrt(64)) ** 2, note: 'quiz 1' },
    { v: 8000, calc: () => 20 ** 3, note: 'quiz 2 factor' },
    { v: 4000, calc: () => 20 ** 3 * 0.5, note: 'quiz 2' },
    { v: 81, calc: () => 9 ** 2, note: 'quiz 3 wrong option' },
    { v: 64, calc: () => 4 ** 3, note: 'quiz 1 given' },
    { v: 20, calc: () => 20, note: 'quiz 2 given scale' },
    { v: 0.5, calc: () => 0.5, note: 'quiz 2 given mass' },
    { v: 200, calc: () => 20 ** 2 * 0.5, note: 'quiz 2 wrong option' }
  ]
});
