/* G-C16 · Zusammengesetzte Körper – Wissen */
Lab.deep({
  id: 'G-C16',
  lead: {
    de: 'Ein [[zusammengesetzter_koerper|zusammengesetzter Körper]] besteht aus einfachen Körpern, die du schon kennst. Sein [[volumen|Volumen]] erhältst du, indem du ihn zerlegst, jedes Teil einzeln berechnest und dann **angesetzte Teile addierst** und **Löcher abziehst**.',
    zh: '[[zusammengesetzter_koerper|组合体]]由你已经认识的简单立体组成。求它的[[volumen|体积]]时，先把它拆开，分别计算每一部分，然后**把加上去的部分相加**，**把孔减掉**。',
    en: 'A [[zusammengesetzter_koerper|composite solid]] is made of simple solids that you already know. To get its [[volumen|volume]], split it up, calculate each part separately, then **add the attached parts** and **subtract the holes**.'
  },
  seen: {
    de: `**Das Haus.** Zuerst hast du ein Haus gesehen: unten ein Quader (8 m × 6 m × 5 m), oben ein dreiseitiges Prisma als Dach, 8 m lang und 6 m breit. Das Dach war abgehoben („in Teilkörper zerlegen“), damit man beide Teile sieht. Bei 3 m Dachhöhe zeigt die Anzeige 240 + 72 = 312 m³. Im Diagramm steht für jedes Teil ein Balken und darunter einer für die Summe.

Dann solltest du voraussagen, was beim Verdoppeln der Dachhöhe von 2 m auf 4 m geschieht. Nachgerechnet:

<table><tr><th>Dachhöhe</th><th>Quader</th><th>Dach</th><th>Haus</th></tr><tr><td>2 m</td><td>240 m³</td><td>48 m³</td><td>288 m³</td></tr><tr><td>4 m</td><td>240 m³</td><td>96 m³</td><td>336 m³</td></tr></table>

**Das Silo.** Es besteht aus einem Zylinder (r = 2 m, h = 8 m) mit 100,5 m³ und einem Kegeldach. Du hast den Regler „Höhe des Kegeldachs“ bewegt:

<table><tr><th>Dachhöhe</th><th>Kegel</th><th>Silo</th></tr><tr><td>1 m</td><td>4,2 m³</td><td>104,7 m³</td></tr><tr><td>2 m</td><td>8,4 m³</td><td>108,9 m³</td></tr><tr><td>3 m</td><td>12,6 m³</td><td>113,1 m³</td></tr></table>

Die kleinste ganzzahlige Dachhöhe für mindestens 110 m³ ist also 3 m.

**Das Werkstück.** Aus einem Metallquader (10 cm × 10 cm × 4 cm, also 400 cm³) wird ein durchgehendes rundes Loch gebohrt. Bei 2 cm Lochradius bleiben 349,7 cm³, bei 3 cm nur noch 286,9 cm³. Sollen mindestens 300 cm³ übrig bleiben, ist 2 cm der größte ganzzahlige Radius.`,
    zh: `**房子。**你先看到一座房子：下面是长方体（8 m × 6 m × 5 m），上面是作为屋顶的三棱柱，长 8 m，宽 6 m。屋顶处于抬起状态（“拆成几部分”），两部分看得很清楚。屋顶高 3 m 时，读数为 240 + 72 = 312 m³。图表中每一部分有一根长条，下面还有一根表示总和。

接着你要预测：屋顶高度从 2 m 加倍到 4 m 会怎样。验算如下：

<table><tr><th>屋顶高度</th><th>长方体</th><th>屋顶</th><th>房子</th></tr><tr><td>2 m</td><td>240 m³</td><td>48 m³</td><td>288 m³</td></tr><tr><td>4 m</td><td>240 m³</td><td>96 m³</td><td>336 m³</td></tr></table>

**筒仓。**它由一个圆柱（r = 2 m，h = 8 m，体积 100.5 m³）和一个圆锥顶组成。你移动了“锥顶高度”滑块：

<table><tr><th>锥顶高度</th><th>圆锥</th><th>筒仓</th></tr><tr><td>1 m</td><td>4.2 m³</td><td>104.7 m³</td></tr><tr><td>2 m</td><td>8.4 m³</td><td>108.9 m³</td></tr><tr><td>3 m</td><td>12.6 m³</td><td>113.1 m³</td></tr></table>

所以要至少装下 110 m³，最小的整数顶高是 3 m。

**工件。**在一块金属长方体（10 cm × 10 cm × 4 cm，即 400 cm³）上钻一个贯通的圆孔。孔半径 2 cm 时剩下 349.7 cm³，3 cm 时只剩 286.9 cm³。要至少剩下 300 cm³，最大的整数半径是 2 cm。`,
    en: `**The house.** First you saw a house: a cuboid (8 m × 6 m × 5 m) at the bottom and a triangular prism as the roof on top, 8 m long and 6 m wide. The roof was lifted off (“Split into parts”) so that you could see both parts. With a roof height of 3 m the readout shows 240 + 72 = 312 m³. The diagram has one bar for each part and one below for the sum.

Then you had to predict what happens when the roof height is doubled from 2 m to 4 m. Checking by calculation:

<table><tr><th>Roof height</th><th>Cuboid</th><th>Roof</th><th>House</th></tr><tr><td>2 m</td><td>240 m³</td><td>48 m³</td><td>288 m³</td></tr><tr><td>4 m</td><td>240 m³</td><td>96 m³</td><td>336 m³</td></tr></table>

**The silo.** It consists of a cylinder (r = 2 m, h = 8 m) with 100.5 m³ and a cone roof. You moved the slider “Height of the cone roof”:

<table><tr><th>Roof height</th><th>Cone</th><th>Silo</th></tr><tr><td>1 m</td><td>4.2 m³</td><td>104.7 m³</td></tr><tr><td>2 m</td><td>8.4 m³</td><td>108.9 m³</td></tr><tr><td>3 m</td><td>12.6 m³</td><td>113.1 m³</td></tr></table>

So the smallest whole-number roof height for at least 110 m³ is 3 m.

**The workpiece.** A round hole is drilled right through a metal cuboid (10 cm × 10 cm × 4 cm, so 400 cm³). With a hole radius of 2 cm, 349.7 cm³ remain, with 3 cm only 286.9 cm³. If at least 300 cm³ are to remain, 2 cm is the largest whole-number radius.`
  },
  why: {
    de: `**Warum darf man addieren?** Ein Volumen misst man, indem man zählt, wie viele Einheitswürfel in einen Körper passen, angeschnittene Würfel anteilig. Zerschneidest du den Körper in Teile, die sich nicht überlappen, gehört jedes Stückchen Raum zu genau einem Teil. Nichts wird doppelt gezählt und nichts vergessen. Also ist das Volumen des Ganzen die Summe der Teilvolumina. Auseinanderziehen oder Verschieben der Teile ändert daran nichts.

Das ist wie beim Zählen von Münzen: Ob du alle auf einmal zählst oder erst zwei Stapel einzeln und dann addierst, das Ergebnis ist gleich.

**Warum darf man abziehen?** Beim Werkstück ergeben der Rest und der herausgebohrte Zylinder zusammen wieder den vollen Quader: V_Rest + V_Loch = V_Quader. Löst man nach V_Rest auf, steht dort die Subtraktion.

**Die Teilkörper.** Quader, Prisma und Zylinder haben überall denselben Querschnitt. Deshalb gilt für alle drei: Volumen = Grundfläche · Höhe (beim liegenden Prisma ist die „Höhe“ seine Länge). Die Grundfläche des Dachs ist das Giebeldreieck. Es ist halb so groß wie das Rechteck darum herum, daher der Faktor ½.

Pyramide und Kegel werden nach oben immer schmaler. Sie haben genau **ein Drittel** des Volumens eines Prismas oder Zylinders mit gleicher Grundfläche und Höhe.

**So gehst du vor:** Skizziere den Körper und zerlege ihn in Teile, die du kennst. Schreibe zu jedem Teil die passenden Maße auf und achte auf dieselbe Einheit. Entscheide bei jedem Teil, ob es dazukommt oder wegfällt. Prüfe am Schluss, ob das Ergebnis sinnvoll ist: Es darf nicht größer sein als ein Quader, der den ganzen Körper umschließt.`,
    zh: `**为什么可以相加？**测量体积，就是数一个立体里能放下多少个单位正方体，被切开的正方体按比例计算。如果把立体切成互不重叠的几部分，每一小块空间就恰好属于其中一部分。既不会重复数，也不会漏掉。所以整体的体积等于各部分体积之和。把各部分拉开或移动，也不改变这一点。

这就像数硬币：一次全数完，或者先分别数两摞再相加，结果相同。

**为什么可以相减？**对工件来说，剩下的部分和钻掉的圆柱合起来又是完整的长方体：V_剩 + V_孔 = V_长方体。解出 V_剩，就得到减法。

**各个部分。**长方体、棱柱和圆柱处处有相同的横截面。所以三者都满足：体积 = 底面积 · 高（横放的棱柱，“高”就是它的长度）。屋顶的底面是山墙三角形。它是外接长方形面积的一半，所以有因数 ½。

棱锥和圆锥越往上越细。它们的体积恰好是同底等高的棱柱或圆柱的**三分之一**。

**解题步骤：**画出草图，把物体拆成你认识的部分。写下每一部分对应的尺寸，并注意单位一致。判断每一部分是加上还是去掉。最后检查结果是否合理：它不能大于包住整个物体的长方体。`,
    en: `**Why may you add?** You measure a volume by counting how many unit cubes fit into a solid, counting cut cubes by their fraction. If you cut the solid into parts that do not overlap, every bit of space belongs to exactly one part. Nothing is counted twice and nothing is left out. So the volume of the whole is the sum of the volumes of the parts. Pulling the parts apart or moving them changes nothing about this.

It is like counting coins: whether you count them all at once or count two piles separately and then add, the result is the same.

**Why may you subtract?** For the workpiece, the remainder and the drilled-out cylinder together make the full cuboid again: V_rest + V_hole = V_cuboid. Solving for V_rest gives the subtraction.

**The parts.** Cuboid, prism and cylinder have the same cross-section everywhere. So for all three: volume = base area · height (for a prism lying down, the “height” is its length). The base of the roof is the gable triangle. It is half as big as the rectangle around it, hence the factor ½.

Pyramids and cones get narrower towards the top. They have exactly **one third** of the volume of a prism or cylinder with the same base and height.

**How to proceed:** sketch the solid and split it into parts that you know. Write down the matching measurements for each part and make sure the units agree. Decide for each part whether it is added or removed. At the end check that the result makes sense: it must not be larger than a cuboid enclosing the whole solid.`
  },
  formula: {
    intro: { de: 'Die Regel für zusammengesetzte Körper, hier mit angesetzten Teilen und Aussparungen:', zh: '组合体的计算规则，包括加上的部分和挖去的部分：', en: 'The rule for composite solids, with attached parts and cut-outs:' },
    eq: { de: 'V = V_1 + V_2 + … − V_Loch    V_Prisma = G · h    V_Zylinder = π · r² · h    V_Kegel = ⅓ · π · r² · h    V_Pyramide = ⅓ · G · h', zh: 'V = V_1 + V_2 + … − V_孔    V_棱柱 = G · h    V_圆柱 = π · r² · h    V_圆锥 = ⅓ · π · r² · h    V_棱锥 = ⅓ · G · h', en: 'V = V_1 + V_2 + … − V_hole    V_prism = G · h    V_cylinder = π · r² · h    V_cone = ⅓ · π · r² · h    V_pyramid = ⅓ · G · h' },
    read: { de: 'Gesamtvolumen gleich Summe der angesetzten Teile minus Volumen der Löcher.', zh: '总体积等于各加上部分之和减去孔的体积。', en: 'Total volume equals the sum of the attached parts minus the volume of the holes.' },
    symbols: [
      ['V', { de: 'Volumen, z. B. in m³ oder cm³', zh: '体积，如 m³ 或 cm³', en: 'volume, e.g. in m³ or cm³' }],
      ['G', { de: 'Grundfläche, z. B. in m²', zh: '底面积，如 m²', en: 'base area, e.g. in m²' }],
      ['h', { de: 'Höhe (beim liegenden Prisma die Länge), z. B. in m', zh: '高（横放的棱柱为长度），如 m', en: 'height (length for a prism lying down), e.g. in m' }],
      ['r', { de: 'Radius des Grundkreises, z. B. in m', zh: '底面圆半径，如 m', en: 'radius of the base circle, e.g. in m' }]
    ],
    example: {
      de: `**Silo mit 3 m Dachhöhe:** V = π · (2 m)² · 8 m + ⅓ · π · (2 m)² · 3 m ≈ 100,5 m³ + 12,6 m³ = 113,1 m³.

**Als Ungleichung:** Mit der Dachhöhe h soll 32π m³ + (4π/3) m² · h ≥ 110 m³ sein. Das ergibt h ≥ 2,26 m, die kleinste ganze Zahl ist 3 (in Metern).

**Werkstück:** 400 cm³ − π · r² · 4 cm ≥ 300 cm³ ergibt r² ≤ 7,96 cm², also r ≤ 2,82 cm. Die größte ganze Zahl ist 2 (in Zentimetern).`,
      zh: `**锥顶高 3 m 的筒仓：**V = π · (2 m)² · 8 m + ⅓ · π · (2 m)² · 3 m ≈ 100.5 m³ + 12.6 m³ = 113.1 m³。

**写成不等式：**设锥顶高为 h，要求 32π m³ + (4π/3) m² · h ≥ 110 m³。解得 h ≥ 2.26 m，最小整数是 3（单位 m）。

**工件：**400 cm³ − π · r² · 4 cm ≥ 300 cm³，解得 r² ≤ 7.96 cm²，即 r ≤ 2.82 cm。最大整数是 2（单位 cm）。`,
      en: `**Silo with a 3 m roof:** V = π · (2 m)² · 8 m + ⅓ · π · (2 m)² · 3 m ≈ 100.5 m³ + 12.6 m³ = 113.1 m³.

**As an inequality:** with roof height h we need 32π m³ + (4π/3) m² · h ≥ 110 m³. This gives h ≥ 2.26 m, and the smallest whole number is 3 (in metres).

**Workpiece:** 400 cm³ − π · r² · 4 cm ≥ 300 cm³ gives r² ≤ 7.96 cm², so r ≤ 2.82 cm. The largest whole number is 2 (in centimetres).`
    },
    deeper: {
      de: `**Woher kommt das Drittel?** Nimm einen Würfel und eine Ecke davon. Drei Würfelflächen berühren diese Ecke nicht. Verbindest du jede dieser drei Flächen mit der Ecke, entstehen drei Pyramiden. Sie sind deckungsgleich, überlappen sich nicht und füllen den Würfel ganz aus. Jede hat also ein Drittel von a³, das ist ⅓ · a² · a.

Für andere Pyramiden und Kegel hilft der Satz von Cavalieri: Haben zwei Körper in jeder Höhe gleich große Querschnittsflächen, haben sie das gleiche Volumen. Zusammen mit Strecken der Höhe und der Grundfläche führt das zu ⅓ · G · h.`,
      zh: `**三分之一从哪里来？**取一个正方体和它的一个顶点。有三个面不经过这个顶点。把这三个面分别与该顶点连起来，得到三个棱锥。它们全等、互不重叠，并且正好填满正方体。所以每个棱锥是 a³ 的三分之一，即 ⅓ · a² · a。

对其他棱锥和圆锥，可以用祖暅原理（卡瓦列里原理）：如果两个立体在每个高度处的横截面积都相等，它们的体积就相等。再结合对高和底面积的拉伸，就得到 ⅓ · G · h。`,
      en: `**Where does the third come from?** Take a cube and one of its corners. Three faces of the cube do not touch this corner. Joining each of these three faces to the corner gives three pyramids. They are congruent, do not overlap and fill the cube completely. So each has one third of a³, which is ⅓ · a² · a.

For other pyramids and cones Cavalieri’s principle helps: if two solids have cross-sections of equal area at every height, they have the same volume. Together with stretching the height and the base, this leads to ⅓ · G · h.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelte Dachhöhe heißt doppeltes Hausvolumen.“', zh: '“屋顶高度加倍，房子体积就加倍。”', en: '"Double roof height means double house volume."' },
      fix: { de: 'Nur das Dach verdoppelt sich, von 48 m³ auf 96 m³. Der Quader mit 240 m³ bleibt gleich. Das Haus wächst von 288 m³ auf 336 m³.', zh: '只有屋顶加倍，从 48 m³ 变为 96 m³。240 m³ 的长方体不变。房子从 288 m³ 增大到 336 m³。', en: 'Only the roof doubles, from 48 m³ to 96 m³. The cuboid with 240 m³ stays the same. The house grows from 288 m³ to 336 m³.' }
    },
    {
      claim: { de: '„Der Kegel wird wie ein Zylinder gerechnet: π · r² · h.“', zh: '“圆锥和圆柱一样算：π · r² · h。”', en: '"A cone is calculated like a cylinder: π · r² · h."' },
      fix: { de: 'Das Drittel fehlt. Beim Silo mit 3 m Dachhöhe hat der Kegel 12,6 m³, ein Zylinder gleicher Maße hätte 37,7 m³.', zh: '漏了三分之一。锥顶高 3 m 的筒仓，圆锥是 12.6 m³，同样尺寸的圆柱却有 37.7 m³。', en: 'The third is missing. In the silo with a 3 m roof the cone has 12.6 m³, a cylinder of the same size would have 37.7 m³.' }
    },
    {
      claim: { de: '„Doppelter Lochradius nimmt doppelt so viel Metall weg.“', zh: '“孔半径加倍，去掉的金属也加倍。”', en: '"Double hole radius removes twice as much metal."' },
      fix: { de: 'Der Radius steht im Quadrat. Von 1 cm auf 2 cm wächst das Lochvolumen von 12,6 cm³ auf 50,3 cm³, also auf das Vierfache.', zh: '半径是平方项。从 1 cm 到 2 cm，孔的体积从 12.6 cm³ 变为 50.3 cm³，是原来的四倍。', en: 'The radius is squared. From 1 cm to 2 cm the hole volume grows from 12.6 cm³ to 50.3 cm³, four times as much.' }
    },
    {
      claim: { de: '„Länge mal Breite mal größte Höhe ergibt das Volumen.“', zh: '“长乘宽乘最大高度就是体积。”', en: '"Length times width times greatest height gives the volume."' },
      fix: { de: 'Das ist der umhüllende Quader. Beim Haus mit 3 m Dach wären das 8 · 6 · 8 m³ = 384 m³. Richtig sind 312 m³, denn neben den Dachschrägen ist Luft.', zh: '这是外接长方体。屋顶高 3 m 的房子会算成 8 · 6 · 8 m³ = 384 m³。正确值是 312 m³，因为屋顶斜面两旁是空的。', en: 'That is the enclosing cuboid. For the house with a 3 m roof it would be 8 · 6 · 8 m³ = 384 m³. The correct value is 312 m³, because the space beside the roof slopes is empty.' }
    }
  ],
  life: {
    de: `**Bauen:** Wer ein Haus plant, berechnet seinen Rauminhalt aus Teilen wie Geschossen und Dach. Daraus lassen sich zum Beispiel Baukosten grob schätzen.

**Lagern:** Bei einem Silo oder Tank zerlegt man die Form in Zylinder und Kegel, um zu wissen, wie viel hineinpasst.

**Werkstücke:** Kennt man das Volumen eines gebohrten Teils und die Dichte des Metalls, erhält man seine Masse, ohne es zu wiegen. Auch das Material eines Rohrs ist ein großer Zylinder minus ein kleiner.

In der nächsten Lektion **Pythagoras im Raum** geht es darum, wie man Längen quer durch einen Körper berechnet.`,
    zh: `**建筑：**设计房子时，要把楼层和屋顶等各部分的容积加起来。由此可以粗略估算造价等。

**储存：**对筒仓或储罐，把形状拆成圆柱和圆锥，就知道能装多少。

**工件：**知道钻孔零件的体积和金属的密度，不用称就能得到它的质量。管子的材料也是一个大圆柱减去一个小圆柱。

下一课**空间中的勾股定理**将学习怎样计算斜穿立体的长度。`,
    en: `**Building:** when planning a house, its volume is calculated from parts such as floors and roof. From this you can, for example, roughly estimate building costs.

**Storage:** for a silo or tank you split the shape into cylinders and cones to know how much fits in.

**Workpieces:** if you know the volume of a drilled part and the density of the metal, you get its mass without weighing it. The material of a pipe is also a large cylinder minus a small one.

The next lesson, **Pythagoras in space**, is about calculating lengths straight across a solid.`
  },
  quiz: [
    {
      q: { de: 'Ein Haus: Quader 10 m lang, 8 m breit, 4 m hoch. Darauf ein Satteldach als Prisma (Giebel als gleichschenkliges Dreieck) mit 3 m Höhe, gleich lang und breit wie der Quader. Wie groß ist das Volumen?', zh: '一座房子：长方体长 10 m、宽 8 m、高 4 m。上面是双坡屋顶（三棱柱，山墙为等腰三角形），高 3 m，长和宽与长方体相同。体积是多少？', en: 'A house: cuboid 10 m long, 8 m wide, 4 m high. On top a gable roof as a prism (gable an isosceles triangle) of height 3 m, as long and wide as the cuboid. What is the volume?' },
      options: [
        { de: '440 m³', zh: '440 m³', en: '440 m³' },
        { de: '560 m³', zh: '560 m³', en: '560 m³' },
        { de: '400 m³', zh: '400 m³', en: '400 m³' }
      ],
      answer: 0,
      explain: { de: 'Quader 320 m³, Dach ½ · 8 · 3 · 10 m³ = 120 m³, zusammen 440 m³. Ohne ½ käme 560 m³ heraus, mit ⅓ statt ½ 400 m³.', zh: '长方体 320 m³，屋顶 ½ · 8 · 3 · 10 m³ = 120 m³，合计 440 m³。漏掉 ½ 得 560 m³，把 ½ 当成 ⅓ 得 400 m³。', en: 'Cuboid 320 m³, roof ½ · 8 · 3 · 10 m³ = 120 m³, together 440 m³. Without the ½ you get 560 m³, with ⅓ instead of ½ 400 m³.' }
    },
    {
      q: { de: 'Ein gerades Rohr ist 100 cm lang, außen mit Radius 5 cm, innen mit Radius 4 cm. Wie groß ist das Volumen des Materials?', zh: '一根直管长 100 cm，外半径 5 cm，内半径 4 cm。管材的体积是多少？', en: 'A straight pipe is 100 cm long, with outer radius 5 cm and inner radius 4 cm. What is the volume of the material?' },
      options: [
        { de: 'etwa 2 827 cm³', zh: '约 2 827 cm³', en: 'about 2,827 cm³' },
        { de: 'etwa 314 cm³', zh: '约 314 cm³', en: 'about 314 cm³' },
        { de: 'etwa 7 854 cm³', zh: '约 7 854 cm³', en: 'about 7,854 cm³' }
      ],
      answer: 0,
      explain: { de: 'π · (5² − 4²) · 100 cm³ = π · 900 cm³ ≈ 2 827 cm³. Man darf nicht zuerst die Radien subtrahieren (das ergäbe etwa 314 cm³); etwa 7 854 cm³ wäre ein voller Stab.', zh: 'π · (5² − 4²) · 100 cm³ = π · 900 cm³ ≈ 2 827 cm³。不能先让半径相减（那样得约 314 cm³）；约 7 854 cm³ 是实心圆棒。', en: 'π · (5² − 4²) · 100 cm³ = π · 900 cm³ ≈ 2,827 cm³. You must not subtract the radii first (that gives about 314 cm³); about 7,854 cm³ would be a solid rod.' }
    },
    {
      q: { de: 'Ein Kegel und ein Zylinder haben dieselbe Grundfläche. Der Kegel ist 6 m hoch. Wie hoch muss der Zylinder sein, damit beide dasselbe Volumen haben?', zh: '一个圆锥和一个圆柱底面相同。圆锥高 6 m。圆柱应多高，两者体积才相等？', en: 'A cone and a cylinder have the same base. The cone is 6 m high. How high must the cylinder be so that both have the same volume?' },
      options: [
        { de: '2 m', zh: '2 m', en: '2 m' },
        { de: '6 m', zh: '6 m', en: '6 m' },
        { de: '18 m', zh: '18 m', en: '18 m' }
      ],
      answer: 0,
      explain: { de: '⅓ · G · 6 m = G · 2 m. Der Zylinder braucht nur ein Drittel der Höhe.', zh: '⅓ · G · 6 m = G · 2 m。圆柱只需三分之一的高度。', en: '⅓ · G · 6 m = G · 2 m. The cylinder needs only one third of the height.' }
    }
  ],
  ledger: [
    { v: 240, calc: () => 8 * 6 * 5, note: 'house cuboid' },
    { v: 72, calc: () => 0.5 * 6 * 3 * 8, note: 'roof h=3' },
    { v: 312, calc: () => 240 + 72, note: 'house h=3' },
    { v: 48, calc: () => 0.5 * 6 * 2 * 8, note: 'roof h=2' },
    { v: 96, calc: () => 0.5 * 6 * 4 * 8, note: 'roof h=4' },
    { v: 288, calc: () => 240 + 48, note: 'house h=2' },
    { v: 336, calc: () => 240 + 96, note: 'house h=4' },
    { v: 100.5, calc: () => Math.PI * 4 * 8, note: 'silo cylinder' },
    { v: 4.2, calc: () => Math.PI * 4 / 3, note: 'cone h=1' },
    { v: 104.7, calc: () => Math.PI * 4 * (8 + 1 / 3), note: 'silo h=1' },
    { v: 8.4, calc: () => Math.PI * 8 / 3, note: 'cone h=2' },
    { v: 108.9, calc: () => Math.PI * 4 * (8 + 2 / 3), note: 'silo h=2' },
    { v: 12.6, calc: () => Math.PI * 4, note: 'cone h=3; also hole r=1' },
    { v: 113.1, calc: () => Math.PI * 36, note: 'silo h=3' },
    { v: 400, calc: () => 10 * 10 * 4, note: 'workpiece' },
    { v: 349.7, calc: () => 400 - Math.PI * 16, note: 'r=2' },
    { v: 286.9, calc: () => 400 - Math.PI * 36, note: 'r=3' },
    { v: 2.26, calc: () => (110 - 32 * Math.PI) / (4 * Math.PI / 3), note: 'min h' },
    { v: 7.96, calc: () => 100 / (4 * Math.PI), note: 'max r²' },
    { v: 2.82, calc: () => Math.sqrt(100 / (4 * Math.PI)), note: 'max r' },
    { v: 37.7, calc: () => Math.PI * 4 * 3, note: 'cylinder h=3' },
    { v: 50.3, calc: () => Math.PI * 16, note: 'hole r=2' },
    { v: 384, calc: () => 8 * 6 * 8, note: 'enclosing cuboid' },
    { v: 320, calc: () => 10 * 8 * 4, note: 'quiz 1 cuboid' },
    { v: 120, calc: () => 0.5 * 8 * 3 * 10, note: 'quiz 1 roof' },
    { v: 440, calc: () => 320 + 120, note: 'quiz 1' },
    { v: 560, calc: () => 320 + 240, note: 'quiz 1 wrong' },
    { v: 400, calc: () => 320 + 80, note: 'quiz 1 wrong' },
    { v: 2827, calc: () => Math.PI * 900, note: 'quiz 2' },
    { v: 314, calc: () => Math.PI * 100, note: 'quiz 2 wrong' },
    { v: 7854, calc: () => Math.PI * 2500, note: 'quiz 2 solid' },
    { v: 32, calc: () => 4 * 8, note: 'silo cylinder = 32π' },
    { v: 900, calc: () => (25 - 16) * 100, note: 'quiz 2: (5² − 4²) · 100' }
  ]
});
