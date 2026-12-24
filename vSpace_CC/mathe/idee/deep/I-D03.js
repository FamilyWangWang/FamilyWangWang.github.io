/* I-D03 · Wissen: Die Pseudosphäre – Dreiecke unter 180° / 伪球面：内角和小于 180° 的三角形 / The pseudosphere: triangles below 180° */
Lab.deep({
  id: 'I-D03',
  lead: {
    de: 'Ob ein Dreieck aus kürzesten Wegen die [[winkelsumme|Winkelsumme]] 180° hat, entscheidet die Fläche, auf der es liegt. Bei konstanter [[gauss_kruemmung|Gaußscher Krümmung]] K gilt: **Winkelsumme − 180° = K · Fläche** (in rad). Auf der [[pseudosphaere|Pseudosphäre]] mit K = −1 fehlt deshalb immer etwas zu 180°.',
    zh: '由最短路径组成的三角形，[[winkelsumme]]是不是 180°，取决于它所在的曲面。当[[gauss_kruemmung]]是常数 K 时：**内角和 − 180° = K · 面积**（以 rad 计）。所以在 K = −1 的[[pseudosphaere]]上，内角和总是不足 180°。',
    en: 'Whether a triangle of shortest paths has an [[winkelsumme|angle sum]] of 180° depends on the surface it lies on. For constant [[gauss_kruemmung|Gaussian curvature]] K: **angle sum − 180° = K · area** (in rad). So on the [[pseudosphaere|pseudosphere]], with K = −1, something is always missing from 180°.'
  },
  seen: {
    de: `Du hast in der Ebene begonnen. Dort hat jedes Dreieck die Winkelsumme 180°. Die Seiten sind immer [[geodaete|Geodäten]], also kürzeste Wege auf der Fläche.

Dann hast du zur **Kugel** (Radius 1) gewechselt und mit dem Regler **Größe des Dreiecks** 0,2 und 1 eingestellt. Die Anzeige nannte 183,0° und 281,4°.

Danach erschien die **Pseudosphäre**, eine trompetenförmige Fläche. Du solltest vermuten, ob die Winkelsumme dort kleiner, gleich oder größer als 180° ist. Das Experiment zeigt: **kleiner**. Beim kleinen Dreieck (0,2) sind es 174,8°, beim großen (1) nur 139,4°. Die Seiten sehen nach innen gebogen aus.

Die Anzeige nennt auch die Fläche in R² (hier R = 1). Das Diagramm „Winkelsumme im Dreieck“ legt die drei Winkel als Balken hintereinander; die gestrichelte Linie steht bei 180°.

<table><tr><th>Fläche, Größe</th><th>Winkelsumme</th><th>Abweichung von 180°</th><th>Fläche des Dreiecks</th></tr><tr><td>Kugel, 0,2</td><td>183,0°</td><td>+3,0°</td><td>0,053</td></tr><tr><td>Kugel, 1</td><td>281,4°</td><td>+101,4°</td><td>1,770</td></tr><tr><td>Pseudosphäre, 0,2</td><td>174,8°</td><td>−5,2°</td><td>0,091</td></tr><tr><td>Pseudosphäre, 1</td><td>139,4°</td><td>−40,6°</td><td>0,708</td></tr></table>

Je größer das Dreieck, desto größer die Abweichung.`,
    zh: `你从平面开始。那里每个三角形的内角和都是 180°。三角形的边总是[[geodaete]]，也就是曲面上的最短路径。

然后你切换到**球面**（半径为 1），用**三角形的大小**滑块设为 0.2 和 1。读数分别是 183.0° 和 281.4°。

接着出现了**伪球面**，一个喇叭形的曲面。请你猜：那里的内角和小于、等于还是大于 180°？实验表明：**小于**。小三角形（0.2）是 174.8°，大三角形（1）只有 139.4°。它的边看起来向内弯。

读数还给出以 R² 为单位的面积（这里 R = 1）。图表“三角形内角和”把三个角画成首尾相接的长条，虚线位于 180°。

<table><tr><th>曲面，大小</th><th>内角和</th><th>与 180° 之差</th><th>三角形面积</th></tr><tr><td>球面，0.2</td><td>183.0°</td><td>+3.0°</td><td>0.053</td></tr><tr><td>球面，1</td><td>281.4°</td><td>+101.4°</td><td>1.770</td></tr><tr><td>伪球面，0.2</td><td>174.8°</td><td>−5.2°</td><td>0.091</td></tr><tr><td>伪球面，1</td><td>139.4°</td><td>−40.6°</td><td>0.708</td></tr></table>

三角形越大，偏差越大。`,
    en: `You started in the plane. There every triangle has an angle sum of 180°. The sides are always [[geodaete|geodesics]], that is, shortest paths on the surface.

Then you switched to the **sphere** (radius 1) and set the **Size of the triangle** slider to 0.2 and 1. The readout gave 183.0° and 281.4°.

Next came the **pseudosphere**, a trumpet-shaped surface. You had to guess whether the angle sum there is less than, equal to or more than 180°. The experiment shows: **less**. The small triangle (0.2) has 174.8°, the large one (1) only 139.4°. The sides look bent inwards.

The readout also gives the area in R² (here R = 1). The diagram “Angle sum of the triangle” lays the three angles end to end as bars; the dashed line is at 180°.

<table><tr><th>Surface, size</th><th>Angle sum</th><th>Difference from 180°</th><th>Area of the triangle</th></tr><tr><td>Sphere, 0.2</td><td>183.0°</td><td>+3.0°</td><td>0.053</td></tr><tr><td>Sphere, 1</td><td>281.4°</td><td>+101.4°</td><td>1.770</td></tr><tr><td>Pseudosphere, 0.2</td><td>174.8°</td><td>−5.2°</td><td>0.091</td></tr><tr><td>Pseudosphere, 1</td><td>139.4°</td><td>−40.6°</td><td>0.708</td></tr></table>

The larger the triangle, the larger the difference.`
  },
  why: {
    de: `**Zum Nachlaufen.** Stell dir vor, du gehst wie auf einem Sportplatz einmal um das Dreieck. An jeder Ecke drehst du dich um den Außenwinkel, also um 180° minus den Innenwinkel. In der Ebene sind das zusammen genau 360°, eine volle Drehung. Beim großen Kugeldreieck musst du nur 258,6° selbst drehen, den Rest übernimmt die Krümmung. Beim großen Dreieck auf der Pseudosphäre musst du 400,6° drehen, mehr als eine volle Drehung.

**Was K misst.** Drehe eine Kurve um eine Achse. Geh entlang dieser Kurve (dem Meridian) die Strecke σ und miss dort den Kreisradius r(σ). Für solche Drehflächen gilt K = −r″(σ) : r(σ). Kugel: r = sin σ, also K = +1. Zylinder: r ist konstant, also K = 0. Die Pseudosphäre entsteht durch Drehen einer **Schleppkurve**, und bei ihr ist r = e^(−σ). Dann ist r″ = r und K = −1, an jeder Stelle. Sie ist überall ein Sattel: In der einen Richtung wölbt sie sich anders herum als in der anderen.

**Kugel: Zweiecke zählen.** Verlängere die Seiten zu ganzen Großkreisen. Zwei Großkreise, die sich unter dem Winkel α (in rad) schneiden, begrenzen zwei gegenüberliegende „Orangenschnitze“ mit zusammen der Fläche 4α. Die drei Paare zu α, β, γ überdecken die ganze Kugel (4π). Nur das Dreieck und sein Gegenstück auf der Rückseite werden dreifach statt einfach gezählt, das sind 4A zu viel. Also 4α + 4β + 4γ = 4π + 4A, und damit α + β + γ − π = A.

**Pseudosphäre: eine Karte.** Beschreibe jeden Punkt durch den Drehwinkel x und die Zahl y = e^σ ≥ 1. Der Kreisradius ist dann 1/y. Ein winziger Schritt dx oder dy hat auf der Fläche die Länge dx/y bzw. dy/y. In der x-y-Ebene sind also alle Längen durch y geteilt. Winkel bleiben deshalb unverändert, ein Flächenstückchen ist dx · dy : y². Geodäten erscheinen als senkrechte Geraden (die Meridiane) und als Halbkreise mit Mittelpunkt auf der x-Achse. Denkt man die Karte für alle x und alle y > 0 weiter, entsteht die Halbebene der [[hyperbolische_geometrie|hyperbolischen Geometrie]].

**Ein Dreieck mit unendlich ferner Ecke.** Nimm in dieser Halbebene zwei Meridiane und unten einen Halbkreis mit Radius 1 um den Ursprung (durch Verschieben und Strecken der Karte lässt sich jeder Halbkreis dorthin bringen). Die unteren Winkel seien α und β. Die Meridiane treffen sich erst im Unendlichen unter dem Winkel 0. Die senkrechten Seiten liegen dann bei x = −cos α und x = cos β. Die Fläche ist

A = ∫∫ dy/y² dx = ∫ dx/√(1 − x²) = arcsin(cos β) − arcsin(−cos α) = π − α − β.

Das ist genau der fehlende Winkel. Jedes andere Dreieck ist die Differenz zweier solcher Dreiecke (siehe Vertiefung unter der Formel).`,
    zh: `**亲自走一圈。** 想象你像在操场上那样绕三角形走一圈。在每个角上，你转过一个外角，即 180° 减去内角。在平面上合计正好 360°，即一整圈。在大的球面三角形上，你自己只需转 258.6°，其余由曲率“代劳”。在伪球面的大三角形上，你要转 400.6°，比一整圈还多。

**K 量的是什么。** 把一条曲线绕轴旋转。沿这条曲线（经线）走距离 σ，量出那里圆周的半径 r(σ)。对这样的旋转曲面有 K = −r″(σ) ÷ r(σ)。球面：r = sin σ，所以 K = +1。圆柱面：r 是常数，所以 K = 0。伪球面由一条**曳物线**旋转而成，它的 r = e^(−σ)。于是 r″ = r，处处 K = −1。它处处是马鞍形：两个方向朝相反的一侧弯。

**球面：数月牙形。** 把三条边延长成完整的大圆。两个大圆以角 α（rad）相交，围出两个相对的“橘子瓣”，面积合计 4α。对应 α、β、γ 的三对盖住整个球面（4π）。只有三角形和它背面的对称三角形被数了三次而不是一次，多出 4A。所以 4α + 4β + 4γ = 4π + 4A，即 α + β + γ − π = A。

**伪球面：画一张地图。** 用旋转角 x 和数 y = e^σ ≥ 1 描述每个点。这时圆周半径是 1/y。很小的一步 dx 或 dy 在曲面上的长度是 dx/y 和 dy/y。也就是说，x-y 平面里的所有长度都要除以 y。因此角度保持不变，面积元是 dx · dy ÷ y²。测地线在图上是竖直直线（经线）和圆心在 x 轴上的半圆。把地图延伸到所有 x 和所有 y > 0，就得到[[hyperbolische_geometrie]]的上半平面。

**有一个顶点在无穷远的三角形。** 在这个半平面中取两条经线，下面用以原点为圆心、半径 1 的半圆封口（平移和缩放地图就能把任何半圆移到这里）。下方两个角记为 α 和 β。两条经线到无穷远才相交，夹角为 0。两条竖直边位于 x = −cos α 和 x = cos β。面积是

A = ∫∫ dy/y² dx = ∫ dx/√(1 − x²) = arcsin(cos β) − arcsin(−cos α) = π − α − β。

正好等于缺少的角。其他任何三角形都是两个这样的三角形之差（见公式下面的深入内容）。`,
    en: `**Walking it.** Imagine walking once around the triangle, as on a sports field. At each corner you turn by the exterior angle, that is 180° minus the interior angle. In the plane this adds up to exactly 360°, one full turn. On the large spherical triangle you only have to turn 258.6° yourself; the curvature does the rest. On the large triangle on the pseudosphere you have to turn 400.6°, more than a full turn.

**What K measures.** Rotate a curve about an axis. Walk the distance σ along this curve (the meridian) and measure the radius r(σ) of the circle there. For such surfaces of revolution K = −r″(σ) ÷ r(σ). Sphere: r = sin σ, so K = +1. Cylinder: r is constant, so K = 0. The pseudosphere comes from rotating a **tractrix**, and for it r = e^(−σ). Then r″ = r and K = −1 everywhere. It is a saddle everywhere: it bends to opposite sides in two directions.

**Sphere: counting lunes.** Extend the sides to full great circles. Two great circles meeting at the angle α (in rad) bound two opposite “orange slices” with total area 4α. The three pairs for α, β, γ cover the whole sphere (4π). Only the triangle and its counterpart on the back are counted three times instead of once, which is 4A too much. So 4α + 4β + 4γ = 4π + 4A, hence α + β + γ − π = A.

**Pseudosphere: a map.** Describe each point by the rotation angle x and the number y = e^σ ≥ 1. The circle radius is then 1/y. A tiny step dx or dy has the length dx/y or dy/y on the surface. So in the x-y plane all lengths are divided by y. Hence angles are unchanged, and a small piece of area is dx · dy ÷ y². Geodesics appear as vertical lines (the meridians) and as semicircles centred on the x-axis. Extending the map to all x and all y > 0 gives the half-plane of [[hyperbolische_geometrie|hyperbolic geometry]].

**A triangle with a corner at infinity.** In this half-plane take two meridians and close them below with a semicircle of radius 1 around the origin (shifting and scaling the map brings any semicircle there). Call the lower angles α and β. The meridians only meet at infinity, at the angle 0. The vertical sides are then at x = −cos α and x = cos β. The area is

A = ∫∫ dy/y² dx = ∫ dx/√(1 − x²) = arcsin(cos β) − arcsin(−cos α) = π − α − β.

That is exactly the missing angle. Every other triangle is the difference of two such triangles (see the extra part below the formula).`
  },
  formula: {
    intro: {
      de: 'Der Satz von Gauß für Dreiecke aus Geodäten auf Flächen mit konstanter Krümmung:',
      zh: '高斯关于常曲率曲面上测地三角形的定理：',
      en: 'Gauss’s theorem for triangles of geodesics on surfaces of constant curvature:'
    },
    eq: { de: 'α + β + γ − π = K · A', zh: 'α + β + γ − π = K · A', en: 'α + β + γ − π = K · A' },
    read: {
      de: '„Alpha plus Beta plus Gamma minus Pi gleich K mal A.“',
      zh: '“阿尔法加贝塔加伽马减派，等于 K 乘 A。”',
      en: '“Alpha plus beta plus gamma minus pi equals K times A.”'
    },
    symbols: [
      ['α, β, γ', { de: 'Innenwinkel des Dreiecks in rad (180° = π rad)', zh: '三角形的内角，单位 rad（180° = π rad）', en: 'interior angles of the triangle in rad (180° = π rad)' }],
      ['K', { de: 'Gaußsche Krümmung in 1/R²; hier +1, 0 oder −1', zh: '高斯曲率，单位 1/R²；这里为 +1、0 或 −1', en: 'Gaussian curvature in 1/R²; here +1, 0 or −1' }],
      ['A', { de: 'Flächeninhalt des Dreiecks in R²', zh: '三角形面积，单位 R²', en: 'area of the triangle in R²' }]
    ],
    example: {
      de: 'Großes Dreieck auf der Pseudosphäre: Winkel 27,6°, 27,6° und 84,2°, Summe 139,4°. Es fehlen 40,6°. Umgerechnet: 40,6 · π : 180 ≈ 0,71. Das ist die angezeigte Fläche 0,708.',
      zh: '伪球面上的大三角形：三个角为 27.6°、27.6°、84.2°，和为 139.4°，缺 40.6°。换算：40.6 · π ÷ 180 ≈ 0.71，正是读数中的面积 0.708。',
      en: 'Large triangle on the pseudosphere: angles 27.6°, 27.6° and 84.2°, sum 139.4°. 40.6° is missing. Converted: 40.6 · π ÷ 180 ≈ 0.71. That is the displayed area 0.708.'
    },
    deeper: {
      de: 'Vom Spezialfall zu jedem Dreieck ABC (K = −1): Verlängere die Seite AC über C hinaus bis zum unendlich fernen Punkt D. Eine längen- und winkeltreue Abbildung der Halbebene schiebt D nach „oben“, sodass die Rechnung von oben gilt. B sieht CD unter dem Winkel δ. Dreieck ABD hat die Winkel α, β + δ, 0, Dreieck CBD die Winkel π − γ, δ, 0. Also A(ABC) = (π − α − β − δ) − (π − (π − γ) − δ) = π − α − β − γ.',
      zh: '从特殊情形推广到任意三角形 ABC（K = −1）：把边 AC 越过 C 延长到无穷远点 D。上半平面的一个保长度、保角度的变换把 D 移到“正上方”，于是可以用上面的计算。记 B 处看 CD 的角为 δ。三角形 ABD 的角是 α、β + δ、0，三角形 CBD 的角是 π − γ、δ、0。所以 A(ABC) = (π − α − β − δ) − (π − (π − γ) − δ) = π − α − β − γ。',
      en: 'From the special case to any triangle ABC (K = −1): extend the side AC beyond C to the point D at infinity. A map of the half-plane that preserves lengths and angles moves D to the “top”, so the calculation above applies. Let B see CD under the angle δ. Triangle ABD has the angles α, β + δ, 0, triangle CBD the angles π − γ, δ, 0. So A(ABC) = (π − α − β − δ) − (π − (π − γ) − δ) = π − α − β − γ.'
    }
  },
  mistakes: [
    {
      claim: { de: '„180° Winkelsumme gilt für jedes Dreieck, das ist bewiesen.“', zh: '“内角和 180° 对任何三角形都成立，这是证明过的。”', en: '“An angle sum of 180° holds for every triangle; it has been proved.”' },
      fix: { de: 'Der Beweis benutzt das Parallelenaxiom der Ebene: Durch einen Punkt außerhalb einer Geraden gibt es genau eine Parallele. Auf der Kugel gibt es keine, in der hyperbolischen Geometrie unendlich viele.', zh: '这个证明用到了平面的平行公理：过直线外一点恰有一条平行线。球面上一条也没有，双曲几何中则有无穷多条。', en: 'The proof uses the parallel postulate of the plane: through a point off a line there is exactly one parallel. On the sphere there is none, in hyperbolic geometry there are infinitely many.' }
    },
    {
      claim: { de: '„Man kann ein Dreieck auf der Pseudosphäre maßstäblich vergrößern und behält die Winkel.“', zh: '“伪球面上的三角形可以按比例放大，角度不变。”', en: '“A triangle on the pseudosphere can be scaled up and keeps its angles.”' },
      fix: { de: 'Die Winkel legen die Fläche fest: A = π − α − β − γ. Gleiche Winkel bedeuten gleiche Fläche. Ähnliche, aber verschieden große Dreiecke gibt es dort nicht.', zh: '角度决定了面积：A = π − α − β − γ。角相同则面积相同。那里不存在大小不同的相似三角形。', en: 'The angles fix the area: A = π − α − β − γ. Equal angles mean equal area. There are no similar triangles of different sizes there.' }
    },
    {
      claim: { de: '„Auf einem Zylinder ist die Winkelsumme größer als 180°, denn er ist ja krumm.“', zh: '“圆柱面是弯的，所以上面的内角和大于 180°。”', en: '“A cylinder is curved, so the angle sum on it is more than 180°.”' },
      fix: { de: 'Er hat K = 0. Man kann ihn ohne Dehnen abrollen. Ein Dreieck aus Geodäten, das ein Flächenstück umschließt, hat dort genau 180°.', zh: '它的 K = 0，可以不拉伸地展开。围住一块曲面的测地三角形，内角和正好是 180°。', en: 'It has K = 0. It can be unrolled without stretching. A geodesic triangle enclosing a patch of it has exactly 180°.' }
    },
    {
      claim: { de: '„Die Pseudosphäre ist die ganze hyperbolische Ebene.“', zh: '“伪球面就是整个双曲平面。”', en: '“The pseudosphere is the whole hyperbolic plane.”' },
      fix: { de: 'Sie ist nur ein Ausschnitt (y ≥ 1, x einmal rundherum) mit einem scharfen Rand. Hilbert bewies 1901: Im Raum gibt es keine glatte, randlose und vollständige Fläche mit K = −1.', zh: '它只是其中一块（y ≥ 1，x 绕一圈），带有一条尖锐的边缘。希尔伯特在 1901 年证明：三维空间中不存在光滑、无边界而完整的 K = −1 曲面。', en: 'It is only a piece (y ≥ 1, x once around) with a sharp rim. Hilbert proved in 1901 that space contains no smooth, complete surface without a rim with K = −1.' }
    }
  ],
  life: {
    de: `Negative Krümmung, allerdings nicht überall gleich stark, begegnet dir bei einem Sattel, bei gewölbten Kartoffelchips in Sattelform oder an der Außenwand eines Kühlturms. Auch gekräuselte Salatblätter sind stellenweise so gekrümmt: Ihr Rand ist stärker gewachsen, als in eine flache Scheibe passt. Die Mathematikerin Daina Taimiņa hat hyperbolische Flächen gehäkelt, indem die Maschenzahl von Reihe zu Reihe im gleichen Verhältnis zunimmt.

In der nächsten Lektion „Gauß-Bonnet: Krümmung zählt Löcher“ addierst du die Krümmung über eine ganze geschlossene Fläche auf.`,
    zh: `负曲率（但不是处处一样大）在生活中可以见到：马鞍、马鞍形的薯片、冷却塔的外壁。皱褶的生菜叶有些地方也是这样弯的：叶缘长得太多，放不进一个平的圆盘。数学家戴娜·泰米娜（Daina Taimiņa）用钩针织出了双曲曲面：让每一圈的针数按固定比例增加。

下一课“高斯-博内：曲率数出洞的个数”中，你将把整个闭曲面上的曲率加起来。`,
    en: `You meet negative curvature, though not equally strong everywhere, on a saddle, on saddle-shaped potato crisps or on the outer wall of a cooling tower. Frilly lettuce leaves are curved like this in places: their edge has grown more than fits into a flat disc. The mathematician Daina Taimiņa crocheted hyperbolic surfaces by increasing the number of stitches from row to row in the same ratio.

In the next lesson, “Gauss–Bonnet: curvature counts holes”, you add up the curvature over a whole closed surface.`
  },
  quiz: [
    {
      q: { de: 'Ein Geodätendreieck in der hyperbolischen Ebene (K = −1) hat die Winkelsumme 150°. Wie groß ist seine Fläche?', zh: '双曲平面（K = −1）上一个测地三角形的内角和是 150°。它的面积是多少？', en: 'A geodesic triangle in the hyperbolic plane (K = −1) has an angle sum of 150°. What is its area?' },
      options: [{ de: 'π/6 ≈ 0,52', zh: 'π/6 ≈ 0.52', en: 'π/6 ≈ 0.52' }, { de: '30', zh: '30', en: '30' }, { de: '5π/6 ≈ 2,62', zh: '5π/6 ≈ 2.62', en: '5π/6 ≈ 2.62' }],
      answer: 0,
      explain: { de: 'Es fehlen 30° = π/6 rad, und das Defizit ist die Fläche.', zh: '缺少 30° = π/6 rad，不足量就是面积。', en: '30° = π/6 rad is missing, and the deficit is the area.' }
    },
    {
      q: { de: 'Kann ein Geodätendreieck mit positiver Fläche bei K = −1 drei Winkel von je 60° haben?', zh: '在 K = −1 时，面积为正的测地三角形能有三个 60° 的角吗？', en: 'With K = −1, can a geodesic triangle of positive area have three angles of 60° each?' },
      options: [
        { de: 'Nein, denn dann wäre das Defizit und damit die Fläche null.', zh: '不能，因为那样不足量即面积就是零。', en: 'No, because the deficit, and so the area, would be zero.' },
        { de: 'Ja, wenn es groß genug ist.', zh: '能，只要足够大。', en: 'Yes, if it is large enough.' },
        { de: 'Ja, wenn es sehr klein ist, dann sind es exakt 60°.', zh: '能，只要很小，角就正好是 60°。', en: 'Yes, if it is very small the angles are exactly 60°.' }
      ],
      answer: 0,
      explain: { de: 'Ein kleines Dreieck kommt 60° nur beliebig nahe. Solange die Fläche positiv ist, liegt die Summe unter 180°.', zh: '小三角形只能无限接近 60°。只要面积为正，内角和就小于 180°。', en: 'A small triangle only comes arbitrarily close to 60°. As long as the area is positive, the sum is below 180°.' }
    },
    {
      q: { de: 'Eine Geodäte von einer Ecke zur Gegenseite teilt ein Dreieck (K = −1) in zwei Teile mit den Defiziten 10° und 15°. Welches Defizit hat das ganze Dreieck?', zh: '从一个顶点到对边的测地线把一个三角形（K = −1）分成两部分，不足量分别为 10° 和 15°。整个三角形的不足量是多少？', en: 'A geodesic from a corner to the opposite side cuts a triangle (K = −1) into two parts with deficits 10° and 15°. What is the deficit of the whole triangle?' },
      options: [{ de: '25°', zh: '25°', en: '25°' }, { de: '12,5°', zh: '12.5°', en: '12.5°' }, { de: '5°', zh: '5°', en: '5°' }],
      answer: 0,
      explain: { de: 'Das Defizit ist die Fläche, und Flächen addieren sich: 10° + 15° = 25°.', zh: '不足量就是面积，面积可以相加：10° + 15° = 25°。', en: 'The deficit is the area, and areas add: 10° + 15° = 25°.' }
    }
  ],
  ledger: (() => {
    const D = Math.PI / 180, dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), nrm = a => { const l = Math.hypot(...a); return a.map(x => x / l); };
    const ang = (a, b) => Math.acos(dot(nrm(a), nrm(b))) / D;
    const sph = s => { const P = [0, 120, 240].map(a => [Math.sin(s) * Math.cos(a * D), Math.cos(s), Math.sin(s) * Math.sin(a * D)]), tg = (a, b) => b.map((x, k) => x - a[k] * dot(a, b));
      const A = [0, 1, 2].map(i => ang(tg(P[i], P[(i + 1) % 3]), tg(P[i], P[(i + 2) % 3]))); return { A, sum: A[0] + A[1] + A[2] }; };
    const tan = (P, Q) => { if (Math.abs(P[0] - Q[0]) < 1e-9) return [0, Math.sign(Q[1] - P[1])]; const c = (Q[0] ** 2 + Q[1] ** 2 - P[0] ** 2 - P[1] ** 2) / (2 * (Q[0] - P[0])), t = nrm([-P[1], P[0] - c]);
      return dot(t, [Q[0] - P[0], Q[1] - P[1]]) >= 0 ? t : t.map(x => -x); };
    const psd = s => { const P = [[Math.PI - 1.5 * s, 1.2], [Math.PI + 1.5 * s, 1.2], [Math.PI, 1.2 + 3 * s]];
      const A = [0, 1, 2].map(i => ang(tan(P[i], P[(i + 1) % 3]), tan(P[i], P[(i + 2) % 3]))); return { A, sum: A[0] + A[1] + A[2] }; };
    const r1 = x => Math.round(x * 10) / 10, r3 = x => Math.round(x * 1000) / 1000;
    return [
      { v: 183.0, calc: () => r1(sph(0.2).sum), note: 'sphere 0.2 sum' },
      { v: 281.4, calc: () => r1(sph(1).sum), note: 'sphere 1 sum' },
      { v: 174.8, calc: () => r1(psd(0.2).sum), note: 'pseudo 0.2 sum' },
      { v: 139.4, calc: () => r1(psd(1).sum), note: 'pseudo 1 sum' },
      { v: 3.0, calc: () => r1(sph(0.2).sum - 180), note: 'excess 0.2' },
      { v: 101.4, calc: () => r1(sph(1).sum - 180), note: 'excess 1' },
      { v: 5.2, calc: () => r1(180 - psd(0.2).sum), note: 'deficit 0.2' },
      { v: 40.6, calc: () => r1(180 - psd(1).sum), note: 'deficit 1' },
      { v: 0.053, calc: () => r3((sph(0.2).sum - 180) * D), note: 'sphere 0.2 area' },
      { v: 1.770, calc: () => r3((sph(1).sum - 180) * D), note: 'sphere 1 area' },
      { v: 0.091, calc: () => r3((180 - psd(0.2).sum) * D), note: 'pseudo 0.2 area' },
      { v: 0.708, calc: () => r3((180 - psd(1).sum) * D), note: 'pseudo 1 area' },
      { v: 258.6, calc: () => r1(540 - sph(1).sum), note: 'turning on sphere' },
      { v: 400.6, calc: () => r1(540 - psd(1).sum), note: 'turning on pseudosphere' },
      { v: 27.6, calc: () => r1(psd(1).A[0]), note: 'angle' },
      { v: 84.2, calc: () => r1(psd(1).A[2]), note: 'angle' },
      { v: 0.71, calc: () => Math.round(40.6 * D * 100) / 100, note: 'converted deficit' },
      { v: 0.52, calc: () => Math.round(Math.PI / 6 * 100) / 100, note: 'quiz area' },
      { v: 2.62, calc: () => Math.round(5 * Math.PI / 6 * 100) / 100, note: 'quiz distractor' },
      { v: 25, calc: () => 10 + 15, note: 'quiz sum' },
      { v: 12.5, calc: () => (10 + 15) / 2, note: 'quiz distractor' }
    ];
  })()
});
