/* G-C27 · Wissen: Zentrische Streckung im Raum / 空间中的位似变换 / Central dilation in space */
Lab.deep({
  id: 'G-C27',
  lead: {
    de: 'Schneidest du eine [[pyramide|Pyramide]] oder einen [[kegel|Kegel]] parallel zur Grundfläche durch, so ist die Schnittfläche eine verkleinerte Kopie der Grundfläche. Die Spitze Z ist das Zentrum dieser Verkleinerung. Mit dem Faktor **k** werden die Längen mit **k** multipliziert, die Flächen aber mit **k²**.',
    zh: '用平行于底面的平面去截一个[[pyramide|棱锥]]或[[kegel|圆锥]]，截面就是底面的缩小复制品。顶点 Z 是这个缩小变换的中心。系数为 **k** 时，长度乘以 **k**，面积却乘以 **k²**。',
    en: 'If you cut a [[pyramide|pyramid]] or a [[kegel|cone]] parallel to its base, the cross-section is a scaled-down copy of the base. The apex Z is the centre of this scaling. With the factor **k**, lengths are multiplied by **k**, but areas by **k²**.'
  },
  seen: {
    de: `Im Labor stand eine durchsichtige blaue Pyramide, 18 cm hoch, mit einer quadratischen [[grundflaeche|Grundfläche]] von 12 cm Seitenlänge, also 144 cm². Eine orange Platte zeigte den Schnitt. In der zweiten Aufgabe stand an ihrer Stelle ein Kegel, ebenfalls 18 cm hoch, mit dem Grundkreisradius 6 cm. Der Schieber **Abstand des Schnitts von der Spitze** legt den Wert s fest, von 1 cm bis 18 cm in ganzen Zentimetern. Das Diagramm zeigt denselben Körper von der Seite als Dreieck.

Zuerst hast du geschätzt, was bei halber Höhe passiert, also bei s = 9 cm. Dann hast du den Schnitt so gesucht, dass die Fläche genau 36 cm² beträgt. Die Anzeige nennt dabei k = s : 18 und die Schnittfläche:

<table><tr><th>s</th><th>k</th><th>Seitenlänge</th><th>Schnittfläche</th></tr><tr><td>6 cm</td><td>0,333</td><td>4 cm</td><td>16,00 cm²</td></tr><tr><td>9 cm</td><td>0,500</td><td>6 cm</td><td>36,00 cm²</td></tr><tr><td>12 cm</td><td>0,667</td><td>8 cm</td><td>64,00 cm²</td></tr><tr><td>18 cm</td><td>1,000</td><td>12 cm</td><td>144,00 cm²</td></tr></table>

Die Seitenlänge steht nicht in der Anzeige. Du bekommst sie als k · 12 cm. Bei halber Höhe ist die Fläche also nur ein Viertel von 144 cm².

Beim Kegel sollte die Schnittfläche mindestens 50 cm² groß sein. Bei s = 12 cm ist der Radius 4 cm, und die Fläche beträgt 50,27 cm². Einen Zentimeter näher an der Spitze, bei s = 11 cm, sind es nur 42,24 cm². Weil die Fläche mit s immer wächst, ist 12 cm damit der kleinste erlaubte Abstand in ganzen Zentimetern.`,
    zh: `实验室里立着一个透明的蓝色棱锥，高 18 cm，[[grundflaeche|底面]]是边长 12 cm 的正方形，面积 144 cm²。一块橙色薄片表示截面。第二个任务里换成了圆锥，高也是 18 cm，底面半径 6 cm。滑块**截面到顶点的距离**设定 s 的值，从 1 cm 到 18 cm，每次 1 cm。示意图从侧面把同一个立体画成一个三角形。

开始时你猜了在一半高度处（s = 9 cm）会怎样。然后你寻找使截面积正好为 36 cm² 的位置。读数给出 k = s ÷ 18 和截面积：

<table><tr><th>s</th><th>k</th><th>边长</th><th>截面积</th></tr><tr><td>6 cm</td><td>0.333</td><td>4 cm</td><td>16.00 cm²</td></tr><tr><td>9 cm</td><td>0.500</td><td>6 cm</td><td>36.00 cm²</td></tr><tr><td>12 cm</td><td>0.667</td><td>8 cm</td><td>64.00 cm²</td></tr><tr><td>18 cm</td><td>1.000</td><td>12 cm</td><td>144.00 cm²</td></tr></table>

读数里没有边长，用 k · 12 cm 就能算出。可见在一半高度处，面积只有 144 cm² 的四分之一。

对于圆锥，要求截面积至少 50 cm²。s = 12 cm 时半径是 4 cm，面积为 50.27 cm²。再靠近顶点 1 cm，即 s = 11 cm 时，只有 42.24 cm²。由于面积随 s 增大而一直增大，所以整厘米里允许的最小距离就是 12 cm。`,
    en: `In the lab there was a transparent blue pyramid, 18 cm high, with a square [[grundflaeche|base]] of side length 12 cm, so 144 cm². An orange plate showed the cut. In the second task a cone took its place, 18 cm high too, with a base radius of 6 cm. The slider **Distance of the cut from the apex** sets the value s, from 1 cm to 18 cm in whole centimetres. The diagram shows the same solid from the side as a triangle.

First you guessed what happens at half the height, that is at s = 9 cm. Then you looked for the cut whose area is exactly 36 cm². The readout gives k = s ÷ 18 and the cross-section:

<table><tr><th>s</th><th>k</th><th>side length</th><th>cross-section</th></tr><tr><td>6 cm</td><td>0.333</td><td>4 cm</td><td>16.00 cm²</td></tr><tr><td>9 cm</td><td>0.500</td><td>6 cm</td><td>36.00 cm²</td></tr><tr><td>12 cm</td><td>0.667</td><td>8 cm</td><td>64.00 cm²</td></tr><tr><td>18 cm</td><td>1.000</td><td>12 cm</td><td>144.00 cm²</td></tr></table>

The side length is not in the readout. You get it as k · 12 cm. So at half the height the area is only a quarter of 144 cm².

For the cone, the cross-section had to be at least 50 cm². At s = 12 cm the radius is 4 cm and the area is 50.27 cm². One centimetre closer to the apex, at s = 11 cm, it is only 42.24 cm². Since the area always grows with s, 12 cm is the smallest distance in whole centimetres that is allowed.`
  },
  why: {
    de: `**Was ist eine zentrische Streckung?** Man wählt ein Zentrum Z und einen Faktor k. Jeder Punkt P wandert auf der Geraden durch Z und P an die Stelle P', und zwar so, dass ZP' = k · ZP gilt. Für k zwischen 0 und 1 entsteht eine verkleinerte Kopie.

**Warum ist der Faktor s : h?** Nimm eine Ecke A der Grundfläche und den Fußpunkt F des Lotes von Z auf die Grundfläche. Der Schnitt trifft die Kante ZA im Punkt A' und das Lot im Punkt F'. Die Strecken F'A' und FA liegen in parallelen Ebenen und in demselben Dreieck, also sind sie parallel. Nach dem [[strahlensatz|Strahlensatz]] ist ZA' : ZA = ZF' : ZF = s : h. Das gilt für **jede** Ecke mit demselben Wert k = s : h. Die Schnittfläche ist also das Bild der Grundfläche unter der Streckung mit Zentrum Z.

**Warum werden alle Seiten mit k multipliziert?** In der Seitenfläche ZAB sind A' und B' beide um den Faktor k von Z aus gestreckt. Wieder nach dem Strahlensatz ist A'B' parallel zu AB und k-mal so lang. Alle Winkel bleiben erhalten: Das kleine Quadrat ist dem großen [[aehnlich|ähnlich]].

**Warum die Fläche mit k²?** Das Quadrat hat die Seite k · a, also die Fläche (k · a)² = k² · a². Länge und Breite schrumpfen beide, darum steht der Faktor zweimal da. Denk an ein Schachbrett: Halbierst du die Seitenlänge, passen nur noch 4 · 4 statt 8 · 8 gleich große Felder hinein, also 16 statt 64.

**Und beim Kegel?** Beim geraden Kegel ist F der Mittelpunkt des Grundkreises. Für jeden Punkt P auf diesem Kreis gilt derselbe Strahlensatz: F'P' = k · FP = k · r. Alle Bildpunkte haben den gleichen Abstand von F', sie bilden also einen Kreis mit dem Radius k · r. Seine Fläche ist π · (k · r)² = k² · π · r². Dasselbe gilt für jede Form der Grundfläche: Zerlegt man sie in kleine Quadrate, wird jedes davon mit k² verkleinert, und damit auch die Summe. Feinere Quadrate nähern die Form immer genauer an.`,
    zh: `**什么是位似变换？** 选定一个中心 Z 和一个系数 k。每个点 P 沿着过 Z 和 P 的直线移到 P'，使 ZP' = k · ZP。当 k 在 0 和 1 之间时，得到缩小的复制品。

**为什么系数是 s ÷ h？** 取底面的一个顶点 A，以及从 Z 向底面作垂线的垂足 F。截面与棱 ZA 交于 A'，与垂线交于 F'。线段 F'A' 和 FA 位于两个平行平面内，又在同一个三角形里，所以它们平行。由[[strahlensatz|截线定理]]，ZA' : ZA = ZF' : ZF = s : h。对**每个**顶点，这个比值都是同一个 k = s ÷ h。所以截面就是底面以 Z 为中心作位似变换得到的像。

**为什么所有边都乘以 k？** 在侧面 ZAB 中，A' 和 B' 都是从 Z 出发按系数 k 伸缩得到的。再由截线定理，A'B' 平行于 AB，长度是它的 k 倍。所有角度保持不变：小正方形与大正方形[[aehnlich|相似]]。

**为什么面积乘以 k²？** 小正方形边长是 k · a，面积就是 (k · a)² = k² · a²。长和宽都缩小了，所以系数出现两次。想想国际象棋棋盘：边长减半，同样大小的格子就只能放下 4 · 4 个，而不是 8 · 8 个，即 16 个而不是 64 个。

**圆锥呢？** 直圆锥的 F 就是底面圆的圆心。对圆周上的每一点 P，同样的截线定理给出 F'P' = k · FP = k · r。所有像点到 F' 的距离相同，所以它们组成半径为 k · r 的圆。它的面积是 π · (k · r)² = k² · π · r²。任何形状的底面都一样：把它分成许多小正方形，每个都按 k² 缩小，总和也就按 k² 缩小。正方形分得越细，就越接近原来的形状。`,
    en: `**What is a central dilation?** You choose a centre Z and a factor k. Every point P moves along the line through Z and P to the point P' with ZP' = k · ZP. For k between 0 and 1 you get a scaled-down copy.

**Why is the factor s ÷ h?** Take a corner A of the base and the foot F of the perpendicular from Z to the base. The cut meets the edge ZA at A' and the perpendicular at F'. The segments F'A' and FA lie in parallel planes and in the same triangle, so they are parallel. By the [[strahlensatz|intercept theorem]], ZA' : ZA = ZF' : ZF = s : h. This holds for **every** corner with the same value k = s ÷ h. So the cross-section is the image of the base under the dilation with centre Z.

**Why are all sides multiplied by k?** In the side face ZAB, both A' and B' are scaled from Z by the factor k. By the intercept theorem again, A'B' is parallel to AB and k times as long. All angles are kept: the small square is [[aehnlich|similar]] to the large one.

**Why the area by k²?** The small square has side k · a, so area (k · a)² = k² · a². Length and width both shrink, so the factor appears twice. Think of a chessboard: halve the side length, and only 4 · 4 instead of 8 · 8 squares of the same size fit, so 16 instead of 64.

**And the cone?** In a right cone, F is the centre of the base circle. For every point P on this circle the same intercept theorem gives F'P' = k · FP = k · r. All image points are the same distance from F', so they form a circle of radius k · r. Its area is π · (k · r)² = k² · π · r². The same holds for any shape of base: split it into small squares, each of them shrinks by k², and so does their sum. Finer squares match the shape more and more closely.`
  },
  formula: {
    intro: {
      de: 'Für eine Pyramide oder einen Kegel mit der Höhe h und der Grundfläche G gilt für den Schnitt parallel zur Grundfläche im Abstand s von der Spitze:',
      zh: '对于高为 h、底面积为 G 的棱锥或圆锥，在距顶点 s 处平行于底面的截面满足：',
      en: 'For a pyramid or a cone with height h and base area G, the cut parallel to the base at distance s from the apex satisfies:'
    },
    eq: 'k = s : h    a\' = k · a    A = k² · G',
    read: {
      de: 'k ist s geteilt durch h. a Strich ist k mal a. A ist k Quadrat mal G.',
      zh: 'k 等于 s 除以 h。a 撇等于 k 乘以 a。A 等于 k 的平方乘以 G。',
      en: 'k is s divided by h. a prime is k times a. A is k squared times G.'
    },
    symbols: [
      ['k', { de: 'Streckfaktor (ohne Einheit)', zh: '伸缩系数（无单位）', en: 'scale factor (no unit)' }],
      ['s', { de: 'Abstand des Schnitts von der Spitze, senkrecht zur Grundfläche gemessen (cm)', zh: '截面到顶点的距离，沿垂直于底面的方向量（cm）', en: 'distance of the cut from the apex, measured perpendicular to the base (cm)' }],
      ['h', { de: 'Höhe des Körpers (cm)', zh: '立体的高（cm）', en: 'height of the solid (cm)' }],
      ['a, a\'', { de: 'eine Länge der Grundfläche und die entsprechende Länge im Schnitt (cm)', zh: '底面上的一个长度和截面上对应的长度（cm）', en: 'a length in the base and the matching length in the cut (cm)' }],
      ['G, A', { de: 'Grundfläche und Schnittfläche (cm²)', zh: '底面积和截面积（cm²）', en: 'base area and cross-section area (cm²)' }]
    ],
    example: {
      de: `**Kegel, h = 18 cm, r = 6 cm, s = 12 cm:** k = 12 : 18 = 2/3. Radius im Schnitt: 2/3 · 6 = 4 cm. Fläche: (2/3)² · 36π = 16π ≈ 50,27 cm².

**Rückwärts:** Für 36 cm² bei der Pyramide ist k² = 36 : 144 = 1/4, also k = 1/2 und s = k · h = 9 cm.`,
      zh: `**圆锥，h = 18 cm，r = 6 cm，s = 12 cm：** k = 12 ÷ 18 = 2/3。截面半径：2/3 · 6 = 4 cm。面积：(2/3)² · 36π = 16π ≈ 50.27 cm²。

**倒过来算：** 棱锥截面积要 36 cm²，则 k² = 36 ÷ 144 = 1/4，所以 k = 1/2，s = k · h = 9 cm。`,
      en: `**Cone, h = 18 cm, r = 6 cm, s = 12 cm:** k = 12 ÷ 18 = 2/3. Radius of the cut: 2/3 · 6 = 4 cm. Area: (2/3)² · 36π = 16π ≈ 50.27 cm².

**Backwards:** for 36 cm² in the pyramid, k² = 36 ÷ 144 = 1/4, so k = 1/2 and s = k · h = 9 cm.`
    },
    deeper: {
      de: 'Wo ist die Schnittfläche halb so groß wie die Grundfläche? Dann muss k² = 1/2 sein, also k = 1 : √2 ≈ 0,707. Bei h = 18 cm sind das s ≈ 12,7 cm, nicht 9 cm. Auch das Volumen folgt einer Regel: Die kleine Spitze oberhalb des Schnitts hat das k³-fache Volumen, weil Länge, Breite und Höhe mit k multipliziert werden. Bei k = 1/2 ist das ein Achtel. Der Rest, der [[stumpf|Stumpf]], hat also sieben Achtel.',
      zh: '截面积是底面积一半的位置在哪里？这时必须 k² = 1/2，即 k = 1 ÷ √2 ≈ 0.707。h = 18 cm 时 s ≈ 12.7 cm，而不是 9 cm。体积也有规律：截面上方的小锥体，体积是原来的 k³ 倍，因为长、宽、高都乘以 k。k = 1/2 时就是八分之一。剩下的[[stumpf|台体]]则占八分之七。',
      en: 'Where is the cross-section half as large as the base? Then k² = 1/2, so k = 1 ÷ √2 ≈ 0.707. For h = 18 cm that is s ≈ 12.7 cm, not 9 cm. Volume follows a rule too: the small tip above the cut has k³ times the volume, because length, width and height are all multiplied by k. For k = 1/2 that is one eighth. The remaining [[stumpf|frustum]] then has seven eighths.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei halber Höhe ist die Schnittfläche halb so groß.“', zh: '“在一半高度处，截面积是底面积的一半。”', en: '"At half the height the cross-section is half as large."' },
      fix: {
        de: 'Halbiert werden die Längen. Die Fläche wird mit (1/2)² = 1/4 multipliziert: 36 cm² statt 144 cm².',
        zh: '减半的是长度。面积要乘以 (1/2)² = 1/4：是 36 cm²，而底面是 144 cm²。',
        en: 'It is the lengths that are halved. The area is multiplied by (1/2)² = 1/4: 36 cm² compared with 144 cm².'
      }
    },
    {
      claim: { de: '„Für k nimmt man den Abstand von der Grundfläche.“', zh: '“求 k 时用截面到底面的距离。”', en: '"For k you use the distance from the base."' },
      fix: {
        de: 'Das Zentrum ist die Spitze, also zählt der Abstand von Z. Liegt der Schnitt 3 cm über der Grundfläche der 18 cm hohen Pyramide, dann ist s = 15 cm und k = 15 : 18.',
        zh: '位似中心是顶点，所以要从 Z 量起。在高 18 cm 的棱锥中，截面在底面上方 3 cm 时，s = 15 cm，k = 15 ÷ 18。',
        en: 'The centre is the apex, so the distance from Z counts. If the cut is 3 cm above the base of the 18 cm pyramid, then s = 15 cm and k = 15 ÷ 18.'
      }
    },
    {
      claim: { de: '„Bei der Verkleinerung werden auch die Winkel kleiner.“', zh: '“缩小时角度也跟着变小。”', en: '"When you scale down, the angles get smaller too."' },
      fix: {
        de: 'Eine zentrische Streckung lässt alle Winkel gleich. Aus dem Quadrat wird wieder ein Quadrat mit vier rechten Winkeln, aus dem Kreis wieder ein Kreis.',
        zh: '位似变换保持所有角度不变。正方形还是有四个直角的正方形，圆还是圆。',
        en: 'A central dilation keeps all angles. A square stays a square with four right angles, and a circle stays a circle.'
      }
    },
    {
      claim: { de: '„k = s : (h − s), also oberer Teil durch unteren Teil.“', zh: '“k = s ÷ (h − s)，即上面部分除以下面部分。”', en: '"k = s ÷ (h − s), the upper part divided by the lower part."' },
      fix: {
        de: 'k vergleicht das Bild mit dem Original, beide von Z aus gemessen: s mit der ganzen Höhe h. Bei s = 9 cm ergibt die falsche Rechnung 1, richtig ist 0,5.',
        zh: 'k 是像与原图的比，两者都从 Z 量起：s 与整个高 h 相比。s = 9 cm 时，错误算法得到 1，正确值是 0.5。',
        en: 'k compares the image with the original, both measured from Z: s against the whole height h. For s = 9 cm the wrong calculation gives 1, the correct value is 0.5.'
      }
    }
  ],
  life: {
    de: `**Schatten:** Eine sehr kleine Lampe und eine flache Figur, die parallel zur Wand steht, ergeben eine zentrische Streckung. Die Lampe ist das Zentrum. Ist die Wand doppelt so weit von der Lampe entfernt wie die Figur, ist der Schatten doppelt so hoch und breit und hat die vierfache Fläche.

**Kopierer:** Um eine Vorlage von A4 auf A3 zu vergrößern, stellt man 141 % ein. Jede Länge wird dabei etwa √2-mal so lang, die Fläche also rund doppelt so groß.

**Pizza:** Eine Pizza mit 32 cm Durchmesser ist nur um ein Drittel breiter als eine mit 24 cm, hat aber rund 78 % mehr Fläche, denn (32 : 24)² ≈ 1,78.

Die Regel A = k² · G bringt noch mehr: Zwei Pyramiden mit gleich großer Grundfläche und gleicher Höhe haben in jeder Höhe gleich große Schnittflächen. Was daraus für ihr Volumen folgt, zeigt die nächste Lektion **Das Prinzip von Cavalieri**.`,
    zh: `**影子：** 一盏很小的灯，加上一个与墙平行的平面图形，就构成一个位似变换，灯是中心。如果墙到灯的距离是图形到灯距离的两倍，影子的高和宽就是原来的两倍，面积是四倍。

**复印机：** 要把原稿从 A4 放大到 A3，设为 141 %。每个长度约变为原来的 √2 倍，所以面积约为原来的两倍。

**披萨：** 直径 32 cm 的披萨只比直径 24 cm 的宽三分之一，面积却大约多 78 %，因为 (32 ÷ 24)² ≈ 1.78。

公式 A = k² · G 还能带来更多结论：底面积相等、高相等的两个棱锥，在每个高度处的截面积都相等。由此对它们的体积能得出什么，下一课**祖暅原理**会告诉你。`,
    en: `**Shadows:** a very small lamp and a flat shape standing parallel to the wall give a central dilation. The lamp is the centre. If the wall is twice as far from the lamp as the shape, the shadow is twice as high and wide and has four times the area.

**Photocopier:** to enlarge an original from A4 to A3 you set 141 %. Every length becomes about √2 times as long, so the area roughly doubles.

**Pizza:** a pizza of 32 cm diameter is only a third wider than one of 24 cm, but it has about 78 % more area, because (32 ÷ 24)² ≈ 1.78.

The rule A = k² · G gives even more: two pyramids with equal base areas and equal heights have equal cross-sections at every height. What this means for their volumes is shown in the next lesson **Cavalieri’s principle**.`
  },
  quiz: [
    {
      q: { de: 'Eine Pyramide ist 10 cm hoch und hat die Grundfläche 100 cm². Sie wird parallel zur Grundfläche 4 cm über der Grundfläche geschnitten. Wie groß ist die Schnittfläche?', zh: '一个棱锥高 10 cm，底面积 100 cm²。在底面上方 4 cm 处平行于底面截开。截面积是多少？', en: 'A pyramid is 10 cm high and has a base area of 100 cm². It is cut parallel to the base 4 cm above the base. How large is the cross-section?' },
      options: [
        { de: '36 cm²', zh: '36 cm²', en: '36 cm²' },
        { de: '16 cm²', zh: '16 cm²', en: '16 cm²' },
        { de: '60 cm²', zh: '60 cm²', en: '60 cm²' }
      ],
      answer: 0,
      explain: { de: 's = 10 − 4 = 6 cm, k = 0,6, also 0,6² · 100 = 36 cm². 16 cm² entsteht, wenn man von unten misst.', zh: 's = 10 − 4 = 6 cm，k = 0.6，所以 0.6² · 100 = 36 cm²。从底面量起就会得到 16 cm²。', en: 's = 10 − 4 = 6 cm, k = 0.6, so 0.6² · 100 = 36 cm². You get 16 cm² if you measure from the base.' }
    },
    {
      q: { de: 'Ein Kegel ist 12 cm hoch und hat den Grundkreisradius 9 cm. In welchem Abstand von der Spitze hat der Schnitt parallel zur Grundfläche den Radius 3 cm?', zh: '一个圆锥高 12 cm，底面半径 9 cm。距顶点多远处，平行于底面的截面半径是 3 cm？', en: 'A cone is 12 cm high and has a base radius of 9 cm. At what distance from the apex does the cut parallel to the base have a radius of 3 cm?' },
      options: [
        { de: '4 cm', zh: '4 cm', en: '4 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '8 cm', zh: '8 cm', en: '8 cm' }
      ],
      answer: 0,
      explain: { de: 'Radien sind Längen: k = 3 : 9 = 1/3, also s = 1/3 · 12 = 4 cm. 8 cm ist der Abstand zur Grundfläche.', zh: '半径是长度：k = 3 ÷ 9 = 1/3，所以 s = 1/3 · 12 = 4 cm。8 cm 是到底面的距离。', en: 'Radii are lengths: k = 3 ÷ 9 = 1/3, so s = 1/3 · 12 = 4 cm. 8 cm is the distance to the base.' }
    },
    {
      q: { de: 'Die Schnittfläche einer Pyramide (parallel zur Grundfläche) ist ein Neuntel so groß wie die Grundfläche. Wie lang ist eine Seite des Schnitts im Vergleich zur entsprechenden Grundseite?', zh: '某棱锥平行于底面的截面积是底面积的九分之一。截面的一条边与对应的底边相比有多长？', en: 'A cross-section of a pyramid (parallel to the base) has one ninth of the base area. How long is a side of the cut compared with the matching side of the base?' },
      options: [
        { de: 'ein Drittel', zh: '三分之一', en: 'a third' },
        { de: 'ein Neuntel', zh: '九分之一', en: 'a ninth' },
        { de: 'ein Achtzehntel', zh: '十八分之一', en: 'an eighteenth' }
      ],
      answer: 0,
      explain: { de: 'k² = 1/9, also k = 1/3. Längen werden mit k multipliziert, nicht mit k².', zh: 'k² = 1/9，所以 k = 1/3。长度乘以 k，而不是 k²。', en: 'k² = 1/9, so k = 1/3. Lengths are multiplied by k, not by k².' }
    }
  ],
  ledger: [
    { v: 144, calc: () => 12 * 12, note: 'base area of pyramid' },
    { v: 0.333, calc: () => 6 / 18, note: 'k at s=6' },
    { v: 4, calc: () => 6 / 18 * 12, note: 'side at s=6; cone radius at s=12' },
    { v: 16, calc: () => 144 * (6 / 18) ** 2, note: 'area s=6' },
    { v: 36, calc: () => 144 * (9 / 18) ** 2, note: 'area s=9; quiz 1' },
    { v: 0.667, calc: () => 12 / 18, note: 'k at s=12' },
    { v: 8, calc: () => 12 / 18 * 12, note: 'side at s=12' },
    { v: 64, calc: () => 144 * (12 / 18) ** 2, note: 'area s=12' },
    { v: 50.27, calc: () => 36 * Math.PI * (12 / 18) ** 2, note: 'cone s=12' },
    { v: 42.24, calc: () => 36 * Math.PI * (11 / 18) ** 2, note: 'cone s=11' },
    { v: 9, calc: () => Math.sqrt(36 / 144) * 18, note: 'backwards s' },
    { v: 0.707, calc: () => 1 / Math.SQRT2, note: 'k for half area' },
    { v: 12.7, calc: () => 18 / Math.SQRT2, note: 's for half area' },
    { v: 15, calc: () => 18 - 3, note: 'distance from apex in mistake 2' },
    { v: 141, calc: () => Math.round(Math.SQRT2 * 100), note: 'A4 to A3 percent' },
    { v: 78, calc: () => ((32 / 24) ** 2 - 1) * 100, note: 'pizza extra area percent' },
    { v: 1.78, calc: () => (32 / 24) ** 2, note: 'pizza area ratio' },
    { v: 0.6, calc: () => (10 - 4) / 10, note: 'quiz 1 k' },
    { v: 0.5, calc: () => 9 / 18, note: 'k at s=9' }
  ]
});
