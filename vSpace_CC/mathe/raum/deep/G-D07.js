/* G-D07 · Wissen: Kreise im Torus: Villarceau / 环面上的圆：维拉尔索 / Circles in the torus: Villarceau */
Lab.deep({
  id: 'G-D07',
  lead: {
    de: 'Auf einem [[torus|Torus]] liegen nicht nur die offensichtlichen Kreise. Schneidet man ihn mit einer passend geneigten Ebene durch den Mittelpunkt, erscheinen zwei weitere, schräge Kreise: die [[villarceau_kreise]].',
    zh: '[[torus]]上不只有那些一眼就看得出的圆。用一个过中心、倾角合适的平面去截它，还会出现两个斜放的圆：[[villarceau_kreise]]。',
    en: 'A [[torus]] carries more than the obvious circles. Cut it with a suitably tilted plane through the centre and two further, slanted circles appear: the [[villarceau_kreise|Villarceau circles]].'
  },
  seen: {
    de: `Der Torus im Labor entsteht aus einem Kreis mit dem Radius r = 1, der um eine Achse im Abstand R = 2 kreist. Die Schnittebene geht durch den Mittelpunkt. Ihre Neigung θ misst man gegen die Waagerechte. Das Diagramm zeigt die Schnittkurve so, wie sie in der Ebene selbst aussieht.

<table><tr><th>Neigung θ</th><th>Schnittkurve</th></tr><tr><td>0°</td><td>zwei konzentrische Kreise mit den Radien 1 und 3</td></tr><tr><td>zwischen 0° und 30°</td><td>zwei ineinanderliegende Kurven, keine Kreise</td></tr><tr><td>30°</td><td>zwei Kreise mit dem Radius 2, die sich in zwei Punkten schneiden</td></tr><tr><td>zwischen 30° und 90°</td><td>zwei getrennte ovale Kurven, keine Kreise</td></tr><tr><td>90°</td><td>zwei Kreise mit dem Radius 1 (Meridiankreise)</td></tr></table>

Zuerst hast du die beiden leichten Fälle bei 0° und 90° gesehen. Dann solltest du vorhersagen, ob es dazwischen noch eine Neigung mit Kreisen gibt. Am Schieberegler hast du sie bei **30°** gefunden: Die Anzeige nannte dort die [[villarceau_kreise]]. Danach hast du eine steilere Ebene untersucht: Dort trennt sich die Kurve in zwei Ovale.

Im räumlichen Bild siehst du den durchsichtigen Torus mit der senkrechten Achse, die orange Schnittebene und die rot gepunktete Schnittkurve. Wenn du das Bild drehst und schräg von der Seite und von oben betrachtest, erkennst du, dass die beiden Kreise bei 30° einmal ganz um das Loch herumlaufen. Sie verlaufen dabei auf der einen Seite oberhalb, auf der anderen unterhalb der Mittelebene.`,
    zh: `实验室里的环面由半径 r = 1 的圆绕着一根轴旋转而成，圆心到轴的距离是 R = 2。截面过中心，它的倾角 θ 是相对水平面量的。图表画出的是截线在截面内的实际形状。

<table><tr><th>倾角 θ</th><th>截线</th></tr><tr><td>0°</td><td>两个同心圆，半径为 1 和 3</td></tr><tr><td>0° 与 30° 之间</td><td>两条内外嵌套的曲线，不是圆</td></tr><tr><td>30°</td><td>两个半径为 2 的圆，相交于两点</td></tr><tr><td>30° 与 90° 之间</td><td>两条分开的卵形曲线，不是圆</td></tr><tr><td>90°</td><td>两个半径为 1 的圆（子午圆）</td></tr></table>

你先看了 0° 和 90° 这两种简单情况。然后你要预测：两者之间是否还有一个倾角能得到圆。你用滑块在 **30°** 找到了它：读数在那里写着[[villarceau_kreise]]。接着你研究了更陡的平面：这时曲线分成两个卵形。

在立体画面里，你看到带竖直轴的半透明环面、橙色的截面和红点画出的截线。旋转画面，从侧面斜看和从上面看，可以发现 30° 时的两个圆都绕中间的孔整整一圈。它们在一侧位于中间平面之上，在另一侧位于之下。`,
    en: `The torus in the lab arises from a circle of radius r = 1 revolving about an axis at distance R = 2. The cutting plane passes through the centre. Its tilt θ is measured from the horizontal. The diagram shows the section curve as it looks within the plane itself.

<table><tr><th>Tilt θ</th><th>Section curve</th></tr><tr><td>0°</td><td>two concentric circles with radii 1 and 3</td></tr><tr><td>between 0° and 30°</td><td>two nested curves, not circles</td></tr><tr><td>30°</td><td>two circles of radius 2 that intersect in two points</td></tr><tr><td>between 30° and 90°</td><td>two separate oval curves, not circles</td></tr><tr><td>90°</td><td>two circles of radius 1 (meridian circles)</td></tr></table>

First you saw the two easy cases at 0° and 90°. Then you had to predict whether there is another tilt with circles in between. With the slider you found it at **30°**: there the readout named the [[villarceau_kreise|Villarceau circles]]. After that you examined a steeper plane: there the curve splits into two ovals.

In the 3D picture you see the transparent torus with its vertical axis, the orange cutting plane and the red dotted section curve. If you rotate the picture and look at it at an angle from the side and from above, you see that at 30° each of the two circles goes once all the way round the hole. It runs above the middle plane on one side and below it on the other.`
  },
  why: {
    de: `**Die Gleichung.** Ein Punkt habe den Abstand ρ von der Achse und die Höhe h über der Mittelebene. Er liegt auf dem Torus, wenn (ρ − R)² + h² = r² ist. Umgestellt und quadriert: (ρ² + h² + R² − r²)² = 4R²ρ².

In der Schnittebene beschreiben wir ihn durch s (längs der waagerechten Geraden in der Ebene) und t (quer dazu, die Ebene hinauf). Dann ist h = t · sin θ und ρ² = s² + t² · cos² θ. Mit q = s² + t² folgt die Schnittkurve: (q + R² − r²)² = 4R² · (s² + t² · cos² θ).

**Der besondere Winkel.** Wählt man sin θ = r/R, so ist R² · cos² θ = R² − r². Die rechte Seite ist dann 4R²s² + 4t² · (R² − r²). Mit t² = q − s² wird daraus 4q · (R² − r²) + 4r²s². Alles nach links gebracht und zusammengefasst, ergibt das (q − R² + r²)² − 4r²s² = 0. Das ist eine Differenz zweier Quadrate. Sie zerfällt in zwei Faktoren, und jeder gleich null ist eine Kreisgleichung: **(s − r)² + t² = R²** und **(s + r)² + t² = R²**. Damit ist bewiesen: Es sind exakte Kreise, keine fast runden Ovale.

**Warum kippt das Bild bei 30°?** Setze s = 0 und R = 2, r = 1. Dann bleibt t² + 3 = ±4t · cos θ. Lösungen gibt es nur, wenn 16 cos² θ ≥ 12 ist, also θ ≤ 30°. Unter 30° überqueren beide Kurven die Linie s = 0, eine liegt in der anderen. Über 30° erreicht keine diese Linie: Die Kurven liegen links und rechts, getrennt. Bei genau 30° berühren sie sich dort: Das sind die beiden Schnittpunkte der Kreise.

**Geometrisch** ist die 30°-Ebene eine **Doppel[[tangentialebene|tangentialebene]]**: Sie berührt den Torus in einem Punkt der oberen und einem der unteren Hälfte, wie ein Lineal, das an zwei Stellen anliegt.

**Vier Kreise durch jeden Punkt.** Der Torus ist drehsymmetrisch. Auf dem Kreis mit dem Mittelpunkt s = r lässt sich jeder Punkt als s = r + R · cos φ, t = R · sin φ schreiben. Mit sin θ = r/R folgt daraus für die Höhe h = r · sin φ und für den Achsenabstand ρ = R + r · cos φ. Also ist φ genau der Winkel im Querschnittskreis: Der Villarceau-Kreis durchläuft jede Stelle des Querschnitts. Dreht man ihn um die [[drehachse]], überstreicht er deshalb den ganzen Torus. Sein Spiegelbild liefert eine zweite Schar. Durch jeden Punkt gehen also ein waagerechter Breitenkreis, ein Meridiankreis und je ein Villarceau-Kreis beider Scharen.`,
    zh: `**方程。** 设一点到轴的距离为 ρ，相对中间平面的高度为 h。当 (ρ − R)² + h² = r² 时，它在环面上。移项再平方：(ρ² + h² + R² − r²)² = 4R²ρ²。

在截面内用 s（沿平面内的水平直线）和 t（与之垂直、沿平面向上）描述这一点。于是 h = t · sin θ，ρ² = s² + t² · cos² θ。记 q = s² + t²，得到截线方程：(q + R² − r²)² = 4R² · (s² + t² · cos² θ)。

**特殊角。** 取 sin θ = r/R，则 R² · cos² θ = R² − r²。这时右边是 4R²s² + 4t² · (R² − r²)。代入 t² = q − s²，它变成 4q · (R² − r²) + 4r²s²。全部移到左边并整理，得 (q − R² + r²)² − 4r²s² = 0。这是平方差。它分解成两个因式，每个等于零都是一个圆的方程：**(s − r)² + t² = R²** 和 **(s + r)² + t² = R²**。这就证明了：它们是精确的圆，而不是近似圆的卵形。

**为什么图形在 30° 处发生转变？** 令 s = 0，R = 2，r = 1，剩下 t² + 3 = ±4t · cos θ。只有当 16 cos² θ ≥ 12，即 θ ≤ 30° 时才有解。小于 30° 时两条曲线都穿过直线 s = 0，一条套在另一条里面。大于 30° 时两条都到不了这条直线：曲线分在左右两边。恰好 30° 时它们在这条直线上相碰：那就是两个圆的两个交点。

**几何上**，30° 的平面是一个**双[[tangentialebene]]**：它在上半部分和下半部分各与环面相切于一点，就像一把直尺在两处同时贴住。

**过每一点有四个圆。** 环面是旋转对称的。圆心在 s = r 的那个圆上，每一点都可写成 s = r + R · cos φ、t = R · sin φ。由 sin θ = r/R 得：高度 h = r · sin φ，到轴的距离 ρ = R + r · cos φ。所以 φ 正是截面圆上的角：这个维拉尔索圆走遍了截面圆的每个位置。因此把它绕[[drehachse]]旋转，就扫过整个环面。它的镜像给出第二族。所以过每一点有一个水平纬圆、一个子午圆，以及两族中各一个维拉尔索圆。`,
    en: `**The equation.** Let a point have distance ρ from the axis and height h above the middle plane. It lies on the torus if (ρ − R)² + h² = r². Rearranged and squared: (ρ² + h² + R² − r²)² = 4R²ρ².

In the cutting plane we describe it by s (along the horizontal line in the plane) and t (at right angles to it, up the plane). Then h = t · sin θ and ρ² = s² + t² · cos² θ. With q = s² + t² the section curve follows: (q + R² − r²)² = 4R² · (s² + t² · cos² θ).

**The special angle.** If you choose sin θ = r/R, then R² · cos² θ = R² − r². The right-hand side is then 4R²s² + 4t² · (R² − r²). With t² = q − s² it becomes 4q · (R² − r²) + 4r²s². Bringing everything to the left and collecting terms gives (q − R² + r²)² − 4r²s² = 0. This is a difference of two squares. It splits into two factors, and each set to zero is the equation of a circle: **(s − r)² + t² = R²** and **(s + r)² + t² = R²**. This proves it: they are exact circles, not nearly round ovals.

**Why does the picture change at 30°?** Set s = 0 and R = 2, r = 1. This leaves t² + 3 = ±4t · cos θ. There are solutions only if 16 cos² θ ≥ 12, that is θ ≤ 30°. Below 30° both curves cross the line s = 0, one lying inside the other. Above 30° neither reaches this line: the curves lie left and right, apart. At exactly 30° they meet there: these are the two intersection points of the circles.

**Geometrically** the 30° plane is a **bitangent plane** (a double [[tangentialebene]]): it touches the torus at one point of the upper half and one of the lower half, like a ruler resting on two places.

**Four circles through every point.** The torus is rotationally symmetric. On the circle with centre s = r, every point can be written as s = r + R · cos φ, t = R · sin φ. With sin θ = r/R this gives the height h = r · sin φ and the distance from the axis ρ = R + r · cos φ. So φ is exactly the angle in the cross-section circle: the Villarceau circle visits every position of the cross-section. Therefore, if you turn it about the [[drehachse|axis of rotation]], it sweeps out the whole torus. Its mirror image gives a second family. So through every point pass a horizontal circle of latitude, a meridian circle and one Villarceau circle from each family.`
  },
  formula: {
    intro: {
      de: 'Für einen Torus mit Röhrenradius r und Abstand R (R > r) gilt: Die Villarceau-Ebene und die beiden Kreise in ihr sind durch diese Gleichungen festgelegt.',
      zh: '对于管半径为 r、距离为 R（R > r）的环面，下面的式子确定了维拉尔索平面和其中的两个圆。',
      en: 'For a torus with tube radius r and distance R (R > r), these equations fix the Villarceau plane and the two circles in it.'
    },
    eq: 'sin θ = r / R    (s − r)² + t² = R²    (s + r)² + t² = R²',
    read: {
      de: 'Sinus Theta gleich r durch R; zwei Kreise mit dem Radius R, deren Mittelpunkte um r links und rechts vom Zentrum liegen.',
      zh: 'θ 的正弦等于 r 除以 R；两个半径为 R 的圆，圆心在中心左右两侧各 r 处。',
      en: 'Sine of theta equals r over R; two circles of radius R whose centres lie r to the left and right of the centre.'
    },
    symbols: [
      ['R', { de: 'Abstand des Röhrenmittelpunkts von der Achse (Längeneinheiten)', zh: '管中心到轴的距离（长度单位）', en: 'distance of the tube centre from the axis (length units)' }],
      ['r', { de: 'Radius der Röhre (Längeneinheiten)', zh: '管的半径（长度单位）', en: 'radius of the tube (length units)' }],
      ['θ', { de: 'Neigung der Ebene gegen die Waagerechte (Grad)', zh: '平面相对水平面的倾角（度）', en: 'tilt of the plane from the horizontal (degrees)' }],
      ['s, t', { de: 'Koordinaten in der Schnittebene (Längeneinheiten)', zh: '截面内的坐标（长度单位）', en: 'coordinates in the cutting plane (length units)' }]
    ],
    example: {
      de: `Mit R = 2 und r = 1: sin θ = 1/2, also θ = **30°**. Die Kreise haben den Radius **2** und die Mittelpunkte s = ±1, t = 0.

Schnittpunkte: s = 0 einsetzen, t² = 4 − 1 = 3, also t ≈ ±**1,73**. Ihre Höhe ist h = t · sin 30° ≈ ±**0,87**, ihr Abstand von der Achse t · cos 30° = **1,5**. Dort berührt die Ebene den Torus.`,
      zh: `取 R = 2、r = 1：sin θ = 1/2，即 θ = **30°**。圆的半径是 **2**，圆心在 s = ±1、t = 0。

交点：代入 s = 0，得 t² = 4 − 1 = 3，即 t ≈ ±**1.73**。它们的高度 h = t · sin 30° ≈ ±**0.87**，到轴的距离 t · cos 30° = **1.5**。平面就在这两处与环面相切。`,
      en: `With R = 2 and r = 1: sin θ = 1/2, so θ = **30°**. The circles have radius **2** and centres s = ±1, t = 0.

Intersection points: put s = 0, so t² = 4 − 1 = 3, giving t ≈ ±**1.73**. Their height is h = t · sin 30° ≈ ±**0.87**, their distance from the axis t · cos 30° = **1.5**. There the plane touches the torus.`
    },
    deeper: {
      de: 'Gibt es für θ zwischen 0° und 90° noch andere Kreise als Schnitt? Die Kurve ist zu beiden Achsen symmetrisch. Bestünde sie aus zwei Kreisen, wären diese konzentrisch oder Spiegelbilder an einer Achse. Konzentrische Kreise um den Ursprung ergeben nur q-Terme ohne Unterschied zwischen s² und t²: Das passt nur bei θ = 0°. Kreise mit Mittelpunkten (±m, 0) ergeben (q − k)² − 4m²s² = 0. Ein Koeffizientenvergleich liefert k² = (R² − r²)² und für θ < 90° genau sin θ = r/R. Kreise mit Mittelpunkten auf der t-Achse führen auf einen Widerspruch. Also gibt es zwischen 0° und 90° nur die eine Neigung.',
      zh: 'θ 在 0° 和 90° 之间时，截线还可能在别的倾角由圆组成吗？曲线关于两条轴都对称。如果它由两个圆组成，这两个圆要么同心，要么关于某条轴互为镜像。以原点为心的同心圆只给出含 q 的项，s² 与 t² 没有区别：这只适合 θ = 0°。圆心在 (±m, 0) 的两个圆给出 (q − k)² − 4m²s² = 0。比较系数得 k² = (R² − r²)²，当 θ < 90° 时恰好得出 sin θ = r/R。圆心在 t 轴上则导致矛盾。所以在 0° 和 90° 之间只有这一个倾角。',
      en: 'Could the section consist of circles at any other θ between 0° and 90°? The curve is symmetric about both axes. If it consisted of two circles, they would be concentric or mirror images in one axis. Concentric circles about the origin give only terms in q, with no difference between s² and t²: this fits only θ = 0°. Circles with centres (±m, 0) give (q − k)² − 4m²s² = 0. Comparing coefficients yields k² = (R² − r²)² and, for θ < 90°, exactly sin θ = r/R. Centres on the t-axis lead to a contradiction. So between 0° and 90° there is just this one tilt.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Villarceau-Kreise entstehen bei jedem Torus bei 30°.“', zh: '“任何环面的维拉尔索圆都在 30° 出现。”', en: '"For every torus the Villarceau circles appear at 30°."' },
      fix: { de: '30° gilt nur für r/R = 1/2. Allgemein ist sin θ = r/R. Je dünner die Röhre im Vergleich zu R, desto flacher liegt die Ebene.', zh: '30° 只适用于 r/R = 1/2。一般情况是 sin θ = r/R。管相对于 R 越细，平面就越平缓。', en: '30° holds only for r/R = 1/2. In general sin θ = r/R. The thinner the tube compared with R, the flatter the plane.' }
    },
    {
      claim: { de: '„Die Mittelpunkte der Villarceau-Kreise liegen im Mittelpunkt des Torus.“', zh: '“维拉尔索圆的圆心就是环面的中心。”', en: '"The centres of the Villarceau circles are at the centre of the torus."' },
      fix: { de: 'Sie liegen um r daneben, auf der waagerechten Geraden der Schnittebene, auf entgegengesetzten Seiten. Darum schneiden sich die beiden Kreise in zwei Punkten und fallen nicht zusammen.', zh: '它们偏离中心 r，位于截面内的水平直线上，分别在两侧。所以两个圆相交于两点，而不重合。', en: 'They are offset by r, on the horizontal line of the cutting plane, on opposite sides. That is why the two circles intersect in two points and do not coincide.' }
    },
    {
      claim: { de: '„Ein schräger Schnitt durch den Torus ergibt Ellipsen, wie beim Zylinder.“', zh: '“斜着截环面得到椭圆，就像截圆柱一样。”', en: '"A slanted cut through a torus gives ellipses, as with a cylinder."' },
      fix: { de: 'Die Gleichung der Schnittkurve hat den Grad 4, nicht 2. Schräg durch den Mittelpunkt entstehen Kreise nur bei sin θ = r/R, sonst andere geschlossene Kurven, die keine Ellipsen sind.', zh: '截线方程是 4 次的，不是 2 次。过中心斜截时，只有 sin θ = r/R 时得到圆，其他情况得到的是另一类闭曲线，不是椭圆。', en: 'The equation of the section curve has degree 4, not 2. A slanted cut through the centre gives circles only for sin θ = r/R; otherwise it gives other closed curves that are not ellipses.' }
    }
  ],
  life: {
    de: `**In der Küche:** Ein Bagel oder Ringkuchen hat ungefähr die Form eines Torus. Schneidet man ihn flach und schräg durch die Mitte, sodass das Messer das Loch oben und unten gerade berührt, sind die Schnittränder näherungsweise zwei Kreise. Ein echtes Gebäck ist natürlich kein exakter Torus.

**In der Mathematik:** Zwei verschiedene Villarceau-Kreise derselben Schar schneiden sich nicht, sind aber wie Kettenglieder ineinander verschlungen. Solche Kreisscharen kommen auch bei der Hopf-Faserung vor, mit der man eine dreidimensionale Kugelfläche im vierdimensionalen Raum in Kreise zerlegt.

Als Nächstes geht es um **Die 24 Drehungen des Würfels**.`,
    zh: `**厨房里：** 贝果或环形蛋糕的形状大致是环面。如果平着、斜着过中心切开，让刀在上下两处刚好擦到内侧的孔，切口的边缘就近似是两个圆。当然，真正的点心并不是精确的环面。

**数学里：** 同一族的两个不同的维拉尔索圆互不相交，却像链环一样套在一起。这样的圆族也出现在霍普夫纤维化中，它把四维空间里的三维球面分解成许多圆。

下一课是**正方体的 24 种旋转**。`,
    en: `**In the kitchen:** A bagel or ring cake is roughly torus-shaped. If you make a flat, slanted cut through the middle so that the knife just touches the hole above and below, the cut edges are approximately two circles. A real pastry is of course not an exact torus.

**In mathematics:** Two different Villarceau circles of the same family do not intersect, yet they are linked like links of a chain. Such families of circles also occur in the Hopf fibration, which splits a three-dimensional sphere in four-dimensional space into circles.

Next comes **The 24 rotations of the cube**.`
  },
  quiz: [
    {
      q: { de: 'Ein Torus hat R = 5 und r = 3. Die Ebene durch den Mittelpunkt ist um sin θ = r/R geneigt. Welchen Radius haben die Kreise, und wie weit sind ihre Mittelpunkte vom Torusmittelpunkt entfernt?', zh: '环面 R = 5、r = 3。过中心的平面倾角满足 sin θ = r/R。圆的半径和圆心到环面中心的距离是多少？', en: 'A torus has R = 5 and r = 3. The plane through the centre is tilted with sin θ = r/R. What radius do the circles have, and how far are their centres from the centre of the torus?' },
      options: [{ de: 'Radius 5, Abstand 3', zh: '半径 5，距离 3', en: 'radius 5, distance 3' }, { de: 'Radius 3, Abstand 5', zh: '半径 3，距离 5', en: 'radius 3, distance 5' }, { de: 'Radius 8, Abstand 0', zh: '半径 8，距离 0', en: 'radius 8, distance 0' }, { de: 'Radius 4, Abstand 3', zh: '半径 4，距离 3', en: 'radius 4, distance 3' }],
      answer: 0,
      explain: { de: 'Die Kreisgleichungen (s ∓ r)² + t² = R² zeigen: Radius R = 5, Mittelpunkte im Abstand r = 3.', zh: '由圆方程 (s ∓ r)² + t² = R² 可见：半径 R = 5，圆心距离 r = 3。', en: 'The circle equations (s ∓ r)² + t² = R² show: radius R = 5, centres at distance r = 3.' }
    },
    {
      q: { de: 'Der Labortorus (R = 2, r = 1) wird durch den Mittelpunkt mit θ = 45° geschnitten. Was entsteht?', zh: '实验室里的环面（R = 2、r = 1）以 θ = 45° 过中心截开。得到什么？', en: 'The lab torus (R = 2, r = 1) is cut through the centre at θ = 45°. What results?' },
      options: [{ de: 'zwei getrennte ovale Kurven', zh: '两条分开的卵形曲线', en: 'two separate oval curves' }, { de: 'zwei ineinanderliegende Kurven', zh: '两条内外嵌套的曲线', en: 'two nested curves' }, { de: 'zwei sich schneidende Kreise', zh: '两个相交的圆', en: 'two intersecting circles' }],
      answer: 0,
      explain: { de: 'Für θ > 30° hat t² + 3 = ±4t · cos θ keine Lösung: Keine Kurve erreicht die Linie s = 0.', zh: 'θ > 30° 时 t² + 3 = ±4t · cos θ 无解：没有曲线到达直线 s = 0。', en: 'For θ > 30° the equation t² + 3 = ±4t · cos θ has no solution: no curve reaches the line s = 0.' }
    },
    {
      q: { de: 'Wie weit sind die beiden Schnittpunkte der Villarceau-Kreise (R = 2, r = 1) vom Torusmittelpunkt entfernt?', zh: '两个维拉尔索圆（R = 2、r = 1）的两个交点距环面中心多远？', en: 'How far from the centre of the torus are the two intersection points of the Villarceau circles (R = 2, r = 1)?' },
      options: [{ de: '√3 ≈ 1,73', zh: '√3 ≈ 1.73', en: '√3 ≈ 1.73' }, { de: '2', zh: '2', en: '2' }, { de: '1', zh: '1', en: '1' }, { de: '3', zh: '3', en: '3' }],
      answer: 0,
      explain: { de: 'Mit s = 0 folgt t² = R² − r² = 3.', zh: '令 s = 0，得 t² = R² − r² = 3。', en: 'With s = 0 we get t² = R² − r² = 3.' }
    }
  ],
  ledger: [
    { v: 30, calc: () => Math.asin(1 / 2) * 180 / Math.PI, note: 'Villarceau tilt' },
    { v: 3, calc: () => 2 + 1, note: 'outer radius R + r' },
    { v: 1, calc: () => 2 - 1, note: 'inner radius R − r' },
    { v: 1.73, calc: () => Math.sqrt(4 - 1), note: 't of intersection points' },
    { v: 0.87, calc: () => Math.sqrt(3) * Math.sin(Math.PI / 6), note: 'height of touch points' },
    { v: 1.5, calc: () => Math.sqrt(3) * Math.cos(Math.PI / 6), note: 'axis distance of touch points' }
  ]
});
