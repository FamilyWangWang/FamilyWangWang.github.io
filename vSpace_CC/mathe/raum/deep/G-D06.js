/* G-D06 · Wissen: Kartenprojektionen / 地图投影 / Map projections */
Lab.deep({
  id: 'G-D06',
  lead: {
    de: 'Eine Kugel lässt sich nicht ohne Verzerrung auf Papier abbilden. Eine [[kartenprojektion|Kartenprojektion]] legt fest, **welche** Eigenschaft erhalten bleibt: Winkel, Flächen oder bestimmte Längen. Alles zugleich geht nie.',
    zh: '球面无法毫无变形地画到纸上。[[kartenprojektion]]决定了**哪一种**性质得以保留：角度、面积，或某些长度。全部同时保留是办不到的。',
    en: 'A sphere cannot be drawn on paper without distortion. A [[kartenprojektion|map projection]] decides **which** property is kept: angles, areas or certain lengths. Keeping all of them at once is impossible.'
  },
  seen: {
    de: `Links stand der Globus, rechts die Karte. Der rote Testkreis (Radius 8° auf der Kugel) zeigt, was die Abbildung mit einem kleinen Gebiet macht. Die Anzeige nennt die Streckung in Ost-West-Richtung, in Nord-Süd-Richtung und die Vergrößerung der Fläche.

Zuerst hast du den Kreis auf der **Mercator**-Karte vom Äquator bis 60° geschoben. Er blieb rund, wurde aber etwa doppelt so breit und doppelt so hoch. Dann hast du zu Grönland vermutet und die Projektion **flächentreu (Lambert)** gewählt: Bei 60° wurde aus dem Kreis eine flache Ellipse, breit und niedrig.

<table><tr><th>Kartennetz, Breite</th><th>Ost-West</th><th>Nord-Süd</th><th>Fläche</th></tr><tr><td>Mercator, 0°</td><td>×1,00</td><td>×1,00</td><td>×1,00</td></tr><tr><td>Mercator, 60°</td><td>×2,00</td><td>×2,00</td><td>×4,00</td></tr><tr><td>Lambert, 60°</td><td>×2,00</td><td>×0,50</td><td>×1,00</td></tr></table>

Die Werte gelten im Grenzfall eines winzig kleinen Kreises um den Mittelpunkt. Der gezeichnete Kreis ist etwas größer und weicht deshalb ein wenig davon ab.

Im Diagramm zur Flächenverzerrung steigt die Mercator-Kurve mit der Breite immer steiler an. Die Lambert-Kurve bleibt bei ×1, die Kurve der **Plattkarte** liegt dazwischen. Das Diagramm reicht nur bis ×8: Bei etwa 69° stößt die Mercator-Kurve oben an und läuft dann waagerecht weiter, obwohl der wahre Wert weiter wächst.`,
    zh: `左边是地球仪，右边是地图。红色测试圆（在球面上半径为 8°）显示投影对一小块区域做了什么。读数给出东西方向的拉伸、南北方向的拉伸以及面积放大倍数。

你先在**墨卡托**地图上把圆从赤道移到 60°。它仍然是圆的，但宽和高都变成大约两倍。接着你对格陵兰作了猜测，再选了**等积（兰伯特）**投影：在 60° 处，圆变成了又宽又矮的扁椭圆。

<table><tr><th>地图投影与纬度</th><th>东西</th><th>南北</th><th>面积</th></tr><tr><td>墨卡托，0°</td><td>×1.00</td><td>×1.00</td><td>×1.00</td></tr><tr><td>墨卡托，60°</td><td>×2.00</td><td>×2.00</td><td>×4.00</td></tr><tr><td>兰伯特，60°</td><td>×2.00</td><td>×0.50</td><td>×1.00</td></tr></table>

这些数值是圆趋于无限小时（在圆心处）的极限值。图上画的圆稍大一些，所以会略有偏差。

在面积变形图中，墨卡托曲线随纬度上升得越来越陡。兰伯特曲线保持在 ×1，**等距圆柱**投影的曲线介于两者之间。图的纵轴最高只到 ×8：墨卡托曲线大约在 69° 处碰到上边界，之后画成水平线，实际数值仍在继续增大。`,
    en: `On the left was the globe, on the right the map. The red test circle (radius 8° on the sphere) shows what the projection does to a small region. The readout gives the east–west stretch, the north–south stretch and the area enlargement.

First you moved the circle on the **Mercator** map from the equator to 60°. It stayed round but became about twice as wide and twice as high. Then you made a guess about Greenland and chose the **equal-area (Lambert)** projection: at 60° the circle turned into a flat ellipse, wide and low.

<table><tr><th>Projection, latitude</th><th>East–west</th><th>North–south</th><th>Area</th></tr><tr><td>Mercator, 0°</td><td>×1.00</td><td>×1.00</td><td>×1.00</td></tr><tr><td>Mercator, 60°</td><td>×2.00</td><td>×2.00</td><td>×4.00</td></tr><tr><td>Lambert, 60°</td><td>×2.00</td><td>×0.50</td><td>×1.00</td></tr></table>

These values hold in the limit of a tiny circle around the centre. The circle drawn is a bit larger, so it deviates slightly.

In the area distortion diagram the Mercator curve climbs more and more steeply with latitude. The Lambert curve stays at ×1, and the curve of the **plate carrée** lies in between. The diagram only goes up to ×8: at about 69° the Mercator curve hits the top and then runs horizontally, although the true value keeps growing.`
  },
  why: {
    de: `**Schritt 1: Ost-West.** Die Erde sei eine Kugel mit Radius R. Der Breitenkreis bei der Breite φ hat den Abstand R · cos φ von der Erdachse, also den Umfang 2πR · cos φ. Auf einer Zylinderkarte wird er aber so lang wie der Äquator gezeichnet, nämlich 2πR. Der Streckfaktor ist daher 2πR : (2πR · cos φ) = **1/cos φ**. Das gilt für alle drei Kartennetze.

**Schritt 2: Nord-Süd.** Hier darf man frei wählen, wie hoch jeder Breitenkreis über dem Äquator liegt. Für R = 1 nennen wir diese Höhe y(φ). Geht man auf der Kugel um den kleinen Winkel Δφ nach Norden, so wächst y um etwa y′(φ) · Δφ. Die Nord-Süd-Streckung ist also die Ableitung y′(φ).

• **Mercator** soll Formen im Kleinen erhalten. Dafür müssen beide Richtungen gleich gestreckt werden: y′ = 1/cos φ. Die Lösung mit y(0) = 0 ist y = ln tan(45° + φ/2).
• **Lambert** soll Flächen erhalten. Dafür muss das Produkt 1 sein: y′ · (1/cos φ) = 1, also y′ = cos φ und damit y = sin φ.
• **Plattkarte:** y = φ (φ im Bogenmaß), also y′ = 1. Abstände entlang der Meridiane stimmen.

**Schritt 3: Warum nie beides?** Für jede beliebige Karte gibt es an jeder Stelle zwei zueinander senkrechte Richtungen mit der stärksten und der schwächsten Streckung. Winkeltreu heißt: beide Faktoren sind gleich, denn sonst würde ein Winkel verzerrt. Flächentreu heißt: ihr Produkt ist 1. Zusammen folgt, dass beide gleich 1 sind. Dann wären in jeder Richtung alle Längen richtig. Nach Gauß ändert sich die [[gauss_kruemmung|Gaußsche Krümmung]] bei längentreuen Abbildungen nicht. Die Kugel hat die Krümmung 1/R², die Ebene 0. Also kann es eine solche Karte nicht geben, auch nicht für ein kleines Stück.

**Anschaulich zu Lambert:** Stell dir einen Zylinder vor, der die Kugel am Äquator berührt. Jeder Punkt der Kugel wird waagerecht, weg von der Achse, auf den Zylinder geschoben. Ein schmaler Streifen wird dabei länger, aber im gleichen Maß niedriger, weil er auf der Kugel schräg zur Achse liegt. Deshalb ist die Fläche einer Kugelzone genauso groß wie die des zugehörigen Zylinderstreifens. Das wusste schon Archimedes.

Zum Vergleich: Eine Orangenschale reißt oder knittert, wenn du sie flach drückst. Ein Papierzylinder dagegen lässt sich aufschneiden und glatt ausrollen.`,
    zh: `**第 1 步：东西方向。** 把地球看作半径为 R 的球。纬度 φ 处的纬线到地轴的距离是 R · cos φ，所以周长为 2πR · cos φ。但在圆柱投影地图上，它被画得和赤道一样长，即 2πR。因此拉伸倍数是 2πR : (2πR · cos φ) = **1/cos φ**。三种投影都是如此。

**第 2 步：南北方向。** 每条纬线画在赤道上方多高，可以自由选择。取 R = 1，把这个高度记作 y(φ)。在球面上向北走一个小角度 Δφ，y 大约增加 y′(φ) · Δφ。所以南北方向的拉伸倍数就是导数 y′(φ)。

• **墨卡托**要在小范围内保持形状。为此两个方向的拉伸必须相同：y′ = 1/cos φ。满足 y(0) = 0 的解是 y = ln tan(45° + φ/2)。
• **兰伯特**要保持面积。为此两者之积必须为 1：y′ · (1/cos φ) = 1，即 y′ = cos φ，所以 y = sin φ。
• **等距圆柱投影：** y = φ（φ 用弧度），即 y′ = 1。沿经线的距离是正确的。

**第 3 步：为什么不能两全？** 任何地图在每一点都有两个互相垂直的方向，分别对应最大和最小的拉伸倍数。保角意味着这两个倍数相等，否则角度会变形；等积意味着它们的乘积为 1。两者合起来，两个倍数都等于 1。那样在每个方向上长度就全都正确了。根据高斯定理，保持长度的映射不会改变[[gauss_kruemmung]]。球面的曲率是 1/R²，平面是 0。所以这样的地图不可能存在，哪怕只画一小块。

**直观理解兰伯特投影：** 想象一个在赤道处与球相切的圆柱。球面上每一点沿水平方向、背离轴线移到圆柱上。一条窄带因此变长，但由于它在球面上相对于轴是倾斜的，高度按同样的比例变小。所以球带的面积与对应的圆柱带面积相等。阿基米德早已知道这一点。

打个比方：把橘子皮压平，它会裂开或起皱；而纸做的圆筒剪开后可以平整地展开。`,
    en: `**Step 1: east–west.** Take the earth to be a sphere of radius R. The circle of latitude at latitude φ is R · cos φ away from the earth's axis, so its circumference is 2πR · cos φ. On a cylindrical map, however, it is drawn as long as the equator, 2πR. The stretch factor is therefore 2πR : (2πR · cos φ) = **1/cos φ**. This holds for all three projections.

**Step 2: north–south.** Here you are free to choose how high above the equator each circle of latitude is drawn. For R = 1 call this height y(φ). If you go north on the sphere by a small angle Δφ, y grows by about y′(φ) · Δφ. So the north–south stretch is the derivative y′(φ).

• **Mercator** is meant to keep shapes on a small scale. Both directions must be stretched equally: y′ = 1/cos φ. The solution with y(0) = 0 is y = ln tan(45° + φ/2).
• **Lambert** is meant to keep areas. The product must be 1: y′ · (1/cos φ) = 1, so y′ = cos φ and therefore y = sin φ.
• **Plate carrée:** y = φ (φ in radians), so y′ = 1. Distances along the meridians are correct.

**Step 3: why never both?** On any map there are, at each point, two perpendicular directions with the largest and the smallest stretch. Conformal means both factors are equal, otherwise angles would be distorted. Equal-area means their product is 1. Together, both equal 1. Then all lengths would be correct in every direction. According to Gauss, the [[gauss_kruemmung|Gaussian curvature]] does not change under maps that preserve lengths. The sphere has curvature 1/R², the plane 0. So no such map can exist, not even for a small piece.

**Picturing Lambert:** imagine a cylinder touching the sphere at the equator. Every point of the sphere is pushed horizontally, away from the axis, onto the cylinder. A narrow strip gets longer this way, but lower in the same ratio, because on the sphere it lies at a slant to the axis. So a zone of the sphere has the same area as the matching band of the cylinder. Archimedes already knew this.

For comparison: an orange peel tears or wrinkles when you press it flat. A paper cylinder, however, can be cut open and unrolled smoothly.`
  },
  formula: {
    intro: {
      de: 'Zwei Faktoren beschreiben die Verzerrung an einer Stelle: k₁ in Ost-West-Richtung und k₂ in Nord-Süd-Richtung. Weil diese Richtungen auf der Karte senkrecht bleiben, ist die Flächenvergrößerung k₁ · k₂.',
      zh: '某一点的变形用两个倍数描述：东西方向的 k₁ 和南北方向的 k₂。由于这两个方向在地图上仍互相垂直，面积放大倍数就是 k₁ · k₂。',
      en: 'Two factors describe the distortion at a point: k₁ east–west and k₂ north–south. Because these directions stay perpendicular on the map, the area enlargement is k₁ · k₂.'
    },
    eq: 'k₁ = 1 / cos φ    k₂ = y′(φ)    V = k₁ · k₂',
    read: {
      de: 'k eins gleich eins durch Kosinus phi; k zwei gleich y Strich von phi; V gleich k eins mal k zwei.',
      zh: 'k₁ 等于 cos φ 分之一；k₂ 等于 y 对 φ 的导数；V 等于 k₁ 乘 k₂。',
      en: 'k one equals one over cosine phi; k two equals y prime of phi; V equals k one times k two.'
    },
    symbols: [
      ['φ', { de: 'geografische Breite (in der Ableitung im Bogenmaß)', zh: '地理纬度（求导时用弧度）', en: 'geographic latitude (in radians for the derivative)' }],
      ['k₁, k₂', { de: 'Streckfaktoren in Ost-West- und Nord-Süd-Richtung', zh: '东西方向和南北方向的拉伸倍数', en: 'stretch factors east–west and north–south' }],
      ['V', { de: 'Flächenvergrößerung', zh: '面积放大倍数', en: 'area enlargement' }],
      ['y(φ)', { de: 'Höhe des Breitenkreises auf der Karte, für Kugelradius 1', zh: '纬线在地图上的高度（球半径为 1）', en: 'height of the circle of latitude on the map, for sphere radius 1' }]
    ],
    example: {
      de: `Bei φ = 60° ist cos φ = 0,5, also k₁ = 2.

Mercator: k₂ = 2, V = 2 · 2 = **4**.
Lambert: k₂ = cos 60° = 0,5, V = 2 · 0,5 = **1**. Aus dem kleinen Kreis wird darum eine Ellipse, die 2 : 0,5 = **4-mal** so breit wie hoch ist.
Plattkarte: k₂ = 1, V = **2**.

Grönland, grob mit φ = 72° für das ganze Gebiet: V = 1 / cos² 72° ≈ **10,5** auf der Mercator-Karte.`,
      zh: `φ = 60° 时 cos φ = 0.5，所以 k₁ = 2。

墨卡托：k₂ = 2，V = 2 · 2 = **4**。
兰伯特：k₂ = cos 60° = 0.5，V = 2 · 0.5 = **1**。因此小圆变成一个椭圆，宽是高的 2 : 0.5 = **4 倍**。
等距圆柱投影：k₂ = 1，V = **2**。

格陵兰，粗略地整块按 φ = 72° 计算：在墨卡托地图上 V = 1 / cos² 72° ≈ **10.5**。`,
      en: `At φ = 60°, cos φ = 0.5, so k₁ = 2.

Mercator: k₂ = 2, V = 2 · 2 = **4**.
Lambert: k₂ = cos 60° = 0.5, V = 2 · 0.5 = **1**. So the small circle becomes an ellipse that is 2 : 0.5 = **4 times** as wide as it is high.
Plate carrée: k₂ = 1, V = **2**.

Greenland, roughly taking φ = 72° for the whole island: V = 1 / cos² 72° ≈ **10.5** on the Mercator map.`
    },
    deeper: {
      de: 'Probe zur Mercator-Höhe: Die Ableitung von ln tan(45° + φ/2) ist nach der Kettenregel 1 / (2 · sin(45° + φ/2) · cos(45° + φ/2)) = 1 / sin(90° + φ) = 1 / cos φ. Für φ gegen 90° wächst y über alle Grenzen: Die Pole liegen auf der Mercator-Karte unendlich weit weg. Bei 60° liegt der Breitenkreis in Einheiten des Kugelradius bei 1,32 (Mercator), 0,87 (Lambert) und 1,05 (Plattkarte) über dem Äquator.',
      zh: '验证墨卡托的高度公式：由链式法则，ln tan(45° + φ/2) 的导数是 1 / (2 · sin(45° + φ/2) · cos(45° + φ/2)) = 1 / sin(90° + φ) = 1 / cos φ。当 φ 趋于 90° 时，y 无限增大：在墨卡托地图上两极在无穷远处。60° 纬线在赤道上方的高度（以球半径为单位）分别是 1.32（墨卡托）、0.87（兰伯特）和 1.05（等距圆柱）。',
      en: 'Check of the Mercator height: by the chain rule the derivative of ln tan(45° + φ/2) is 1 / (2 · sin(45° + φ/2) · cos(45° + φ/2)) = 1 / sin(90° + φ) = 1 / cos φ. As φ approaches 90°, y grows without bound: on the Mercator map the poles are infinitely far away. In units of the sphere radius the 60° circle lies 1.32 (Mercator), 0.87 (Lambert) and 1.05 (plate carrée) above the equator.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Grönland ist fast so groß wie Afrika, das sieht man auf der Karte.“', zh: '“格陵兰几乎和非洲一样大，地图上看得出来。”', en: '"Greenland is almost as large as Africa, you can see it on the map."' },
      fix: {
        de: 'Dieser Eindruck stammt von der Mercator-Karte. In Wirklichkeit ist Afrika etwa 14-mal so groß. Grönland liegt weit im Norden und wird dort sehr stark vergrößert, Afrika am Äquator nur wenig.',
        zh: '这种印象来自墨卡托地图。实际上非洲大约是格陵兰的 14 倍。格陵兰位于很靠北的地方，在图上被放大得很厉害；赤道附近的非洲只放大了一点。',
        en: 'That impression comes from the Mercator map. In reality Africa is about 14 times as large. Greenland lies far north, where it is enlarged very strongly, while Africa at the equator is enlarged only little.'
      }
    },
    {
      claim: { de: '„Flächentreu heißt, dass auch die Formen stimmen.“', zh: '“等积就意味着形状也正确。”', en: '"Equal-area means the shapes are right too."' },
      fix: {
        de: 'Nein. Bei Lambert bleibt die Fläche bei 60° gleich, weil die Breite verdoppelt und die Höhe halbiert wird. Aus dem Kreis wird eine stark abgeflachte Ellipse.',
        zh: '不对。兰伯特投影在 60° 处面积不变，是因为宽度加倍而高度减半。圆变成了很扁的椭圆。',
        en: 'No. With Lambert the area at 60° stays the same because the width is doubled and the height halved. The circle becomes a strongly flattened ellipse.'
      }
    },
    {
      claim: { de: '„Eine gerade Linie auf der Mercator-Karte ist der kürzeste Weg.“', zh: '“墨卡托地图上的直线就是最短路线。”', en: '"A straight line on the Mercator map is the shortest route."' },
      fix: {
        de: 'Sie ist der Weg mit festem Kompasskurs. Der kürzeste Weg auf der Kugel ist ein Großkreisbogen. Beide stimmen nur entlang des Äquators und entlang der Meridiane überein, sonst erscheint der Großkreis als Kurve.',
        zh: '它是罗盘航向固定的路线。球面上的最短路线是大圆弧。只有沿赤道和沿经线时两者重合，其他情况下大圆在图上是曲线。',
        en: 'It is the route with a fixed compass course. The shortest route on the sphere is an arc of a great circle. The two agree only along the equator and along meridians; otherwise the great circle appears as a curve.'
      }
    }
  ],
  life: {
    de: `**Seefahrt:** Auf der Mercator-Karte legt man das Lineal an und liest den Winkel zum Meridian ab: Diesen [[kompass|Kompasskurs]] hält das Schiff dann.

**Online-Karten:** Viele Straßenkarten im Internet verwenden eine Variante der Mercator-Projektion. Beim Hineinzoomen ist das praktisch, weil Kreuzungen ihre Form und ihre Winkel so gut wie unverändert behalten.

**Statistik:** Wer Waldflächen oder Länder nach ihrer Größe vergleicht, braucht eine flächentreue Karte.

Als Nächstes folgt **Kreise im Torus: Villarceau**: Dort entdeckst du, dass ein passend geneigter Schnitt durch die Mitte eines Torus zwei Kreise liefert.`,
    zh: `**航海：** 在墨卡托地图上放一把直尺，读出它与经线的夹角，船就按这个[[kompass|罗盘]]航向行驶。

**网络地图：** 许多网上街道地图采用墨卡托投影的一种变体。放大查看时很方便，因为路口的形状和角度几乎保持不变。

**统计：** 要比较森林面积或各国大小，就需要等积地图。

下一课是**环面中的圆：维拉尔索**：你会发现，按恰当的倾角过中心斜切环面，会得到两个圆。`,
    en: `**Navigation:** on a Mercator map you lay a ruler and read off the angle to the meridian: the ship then holds this [[kompass|compass]] course.

**Online maps:** many street maps on the internet use a variant of the Mercator projection. When you zoom in this is handy, because junctions keep their shape and angles almost exactly.

**Statistics:** to compare forest areas or countries by size you need an equal-area map.

Next comes **Circles in the torus: Villarceau**: there you discover that a cut through the centre of a torus, tilted just right, gives two circles.`
  },
  quiz: [
    {
      q: { de: 'Ein sehr kleiner Kreis liegt bei 60° Breite. Wie erscheint er auf der flächentreuen Lambert-Zylinderkarte?', zh: '一个极小的圆位于纬度 60° 处。它在兰伯特等积圆柱投影地图上是什么样子？', en: 'A very small circle lies at latitude 60°. How does it appear on Lambert’s equal-area cylindrical map?' },
      options: [
        { de: 'als Ellipse, 4-mal so breit wie hoch', zh: '椭圆，宽是高的 4 倍', en: 'as an ellipse 4 times as wide as high' },
        { de: 'als Ellipse, 2-mal so breit wie hoch', zh: '椭圆，宽是高的 2 倍', en: 'as an ellipse 2 times as wide as high' },
        { de: 'als Kreis mit doppeltem Durchmesser', zh: '直径为两倍的圆', en: 'as a circle with twice the diameter' }
      ],
      answer: 0,
      explain: { de: 'Ost-West ×2, Nord-Süd ×0,5: Das Verhältnis Breite zu Höhe ist 2 : 0,5 = 4.', zh: '东西 ×2，南北 ×0.5：宽高比为 2 : 0.5 = 4。', en: 'East–west ×2, north–south ×0.5: the ratio of width to height is 2 : 0.5 = 4.' }
    },
    {
      q: { de: 'Wie stark vergrößert die Plattkarte die Fläche eines sehr kleinen Gebiets bei 60° Breite?', zh: '等距圆柱投影把纬度 60° 处一小块区域的面积放大多少倍？', en: 'By how much does the plate carrée enlarge the area of a very small region at 60° latitude?' },
      options: [
        { de: '2-fach', zh: '2 倍', en: '2 times' },
        { de: '4-fach', zh: '4 倍', en: '4 times' },
        { de: 'gar nicht', zh: '完全不放大', en: 'not at all' }
      ],
      answer: 0,
      explain: { de: 'Ost-West ×2, Nord-Süd ×1, also Fläche ×2.', zh: '东西 ×2，南北 ×1，所以面积 ×2。', en: 'East–west ×2, north–south ×1, so area ×2.' }
    },
    {
      q: { de: 'Warum muss die Mercator-Karte bei jeder Breite in Nord-Süd-Richtung mit 1/cos φ strecken?', zh: '为什么墨卡托投影在每个纬度处南北方向都必须拉伸 1/cos φ 倍？', en: 'Why does the Mercator map have to stretch north–south by 1/cos φ at every latitude?' },
      options: [
        { de: 'Damit beide Richtungen gleich gestreckt werden und Winkel erhalten bleiben.', zh: '为了让两个方向拉伸相同，从而保持角度。', en: 'So that both directions are stretched equally and angles are preserved.' },
        { de: 'Damit die Flächen richtig bleiben.', zh: '为了让面积保持正确。', en: 'So that areas stay correct.' },
        { de: 'Damit die Pole auf die Karte passen.', zh: '为了让两极能画在图上。', en: 'So that the poles fit on the map.' }
      ],
      answer: 0,
      explain: { de: 'Ost-West ist wegen der Zylinderform schon mit 1/cos φ gestreckt. Nur bei gleichem Faktor in Nord-Süd-Richtung bleiben Formen im Kleinen und damit Winkel erhalten.', zh: '由于圆柱投影，东西方向已经拉伸了 1/cos φ 倍。只有南北方向倍数相同，小范围内的形状和角度才能保持。', en: 'East–west is already stretched by 1/cos φ because of the cylinder. Only with the same factor north–south do small shapes, and so angles, stay the same.' }
    }
  ],
  ledger: [
    { v: 2, calc: () => 1 / Math.cos(Math.PI / 3), note: 'EW stretch at 60°' },
    { v: 0.5, calc: () => Math.cos(Math.PI / 3), note: 'Lambert NS factor at 60°' },
    { v: 4, calc: () => 1 / Math.cos(Math.PI / 3) ** 2, note: 'Mercator area at 60°; also Lambert width/height' },
    { v: 1, calc: () => (1 / Math.cos(Math.PI / 3)) * Math.cos(Math.PI / 3), note: 'Lambert area' },
    { v: 10.5, calc: () => 1 / Math.cos(72 * Math.PI / 180) ** 2, note: 'Mercator area factor at 72°' },
    { v: 1.32, calc: () => Math.log(Math.tan(75 * Math.PI / 180)), note: 'mapY merc 60°' },
    { v: 0.87, calc: () => Math.sin(Math.PI / 3), note: 'mapY lamb 60°' },
    { v: 1.05, calc: () => Math.PI / 3, note: 'mapY plat 60°' },
    { v: 8, calc: () => 8, note: 'diagram y-axis cap in formen3d' },
    { v: 69, calc: () => Math.round(Math.acos(1 / Math.sqrt(8)) * 180 / Math.PI), note: 'latitude where Mercator area factor reaches 8' }
  ]
});
