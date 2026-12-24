/* A-D19 · Wissen: Die Krümmung von Flächen / 曲面的曲率 / The curvature of surfaces */
Lab.deep({
  id: 'A-D19',
  lead: {
    de: 'Eine Fläche kann in verschiedene Richtungen verschieden stark gekrümmt sein. Zwei Zahlen, die Hauptkrümmungen k₁ und k₂, legen die Krümmung in jeder Richtung fest. Ihr Produkt K = k₁·k₂ ist die [[gauss_kruemmung|Gaußsche Krümmung]] – und sie ändert sich nicht, wenn man die Fläche biegt, ohne sie zu dehnen.',
    zh: '曲面在不同方向上的弯曲程度可以不同。两个数——主曲率 k₁ 和 k₂——就决定了每个方向上的曲率。它们的乘积 K = k₁·k₂ 就是[[gauss_kruemmung]]——在不拉伸的前提下弯曲曲面，它保持不变。',
    en: 'A surface can be curved by different amounts in different directions. Two numbers, the principal curvatures k₁ and k₂, fix the curvature in every direction. Their product K = k₁·k₂ is the [[gauss_kruemmung|Gaussian curvature]] – and it does not change when you bend the surface without stretching it.'
  },
  seen: {
    de: `Im Labor lag auf einer Fläche ein Punkt P. Der grüne Pfeil war die Normale, die orange Gerade die gewählte Richtung. Die Ebene durch beide schneidet aus der Fläche die rote Kurve aus, den **Normalschnitt**. Ihre Krümmung k in P stand in der Anzeige und war als roter Punkt im Diagramm über dem Winkel θ eingezeichnet. Der gestrichelte Krümmungskreis hat den Radius 1/|k|.

Auf der **Einheitskugel** blieb k = 1,00, egal wie du θ gedreht hast: Im Diagramm lag eine waagerechte Linie. Der Normalschnitt ist dort immer ein [[grosskreis|Großkreis]].

Beim **Zylinder** (Radius 1), beim **Sattel** z = (x² − y²)/2 und beim [[torus|Torus]] änderte sich k:

<table><tr><th>Fläche und Punkt</th><th>k₁ (θ = 0°)</th><th>k₂ (θ = 90°)</th><th>K</th></tr><tr><td>Kugel</td><td>1,00</td><td>1,00</td><td>1,00</td></tr><tr><td>Zylinder</td><td>1,00</td><td>0</td><td>0</td></tr><tr><td>Sattelpunkt</td><td>1,00</td><td>−1,00</td><td>−1,00</td></tr><tr><td>Torus außen</td><td>0,69</td><td>2,22</td><td>1,53</td></tr><tr><td>Torus oben</td><td>0</td><td>2,22</td><td>0</td></tr><tr><td>Torus innen</td><td>−1,82</td><td>2,22</td><td>−4,04</td></tr></table>

Am Zylinder war bei θ = 45° k = 0,50: Der Schnitt ist eine [[ellipse|Ellipse]]. Am [[sattelpunkt|Sattelpunkt]] ist k bei 45° und 135° null. Am Torus ist θ = 0° die Richtung um die Symmetrieachse und θ = 90° die Richtung um den Schlauch. Dort ist k₁ also nicht die größere der beiden Zahlen.`,
    zh: `实验室里，曲面上有一个点 P。绿色箭头是法线，橙色直线是你选定的方向。经过两者的平面从曲面上截出红色曲线，即**法截线**。它在 P 处的曲率 k 显示在读数中，也在图表里作为红点画在角度 θ 的上方。虚线曲率圆的半径是 1/|k|。

在**单位球面**上，无论怎样旋转 θ，都有 k = 1.00：图表里是一条水平线。那里的法截线总是[[grosskreis]]。

在**圆柱面**（半径 1）、**马鞍面** z = (x² − y²)/2 和[[torus]]上，k 会变化：

<table><tr><th>曲面和点</th><th>k₁（θ = 0°）</th><th>k₂（θ = 90°）</th><th>K</th></tr><tr><td>球面</td><td>1.00</td><td>1.00</td><td>1.00</td></tr><tr><td>圆柱面</td><td>1.00</td><td>0</td><td>0</td></tr><tr><td>鞍点</td><td>1.00</td><td>−1.00</td><td>−1.00</td></tr><tr><td>环面外侧</td><td>0.69</td><td>2.22</td><td>1.53</td></tr><tr><td>环面顶部</td><td>0</td><td>2.22</td><td>0</td></tr><tr><td>环面内侧</td><td>−1.82</td><td>2.22</td><td>−4.04</td></tr></table>

在圆柱面上，θ = 45° 时 k = 0.50：截线是一个[[ellipse]]。在[[sattelpunkt]]处，45° 和 135° 时 k 为零。在环面上，θ = 0° 是绕对称轴的方向，θ = 90° 是绕管子的方向。所以那里的 k₁ 并不是两个数中较大的那个。`,
    en: `In the lab there was a point P on a surface. The green arrow was the normal, the orange line the chosen direction. The plane through both cuts the red curve out of the surface, the **normal section**. Its curvature k at P appeared in the readout and as a red dot in the diagram above the angle θ. The dashed circle of curvature has radius 1/|k|.

On the **unit sphere** k stayed 1.00 however you turned θ: the diagram showed a horizontal line. The normal section there is always a [[grosskreis|great circle]].

On the **cylinder** (radius 1), the **saddle** z = (x² − y²)/2 and the [[torus]] k changed:

<table><tr><th>surface and point</th><th>k₁ (θ = 0°)</th><th>k₂ (θ = 90°)</th><th>K</th></tr><tr><td>sphere</td><td>1.00</td><td>1.00</td><td>1.00</td></tr><tr><td>cylinder</td><td>1.00</td><td>0</td><td>0</td></tr><tr><td>saddle point</td><td>1.00</td><td>−1.00</td><td>−1.00</td></tr><tr><td>torus outside</td><td>0.69</td><td>2.22</td><td>1.53</td></tr><tr><td>torus on top</td><td>0</td><td>2.22</td><td>0</td></tr><tr><td>torus inside</td><td>−1.82</td><td>2.22</td><td>−4.04</td></tr></table>

On the cylinder k = 0.50 at θ = 45°: the section is an [[ellipse]]. At the [[sattelpunkt|saddle point]] k is zero at 45° and 135°. On the torus θ = 0° is the direction around the axis of symmetry and θ = 90° the direction around the tube. So there k₁ is not the larger of the two numbers.`
  },
  why: {
    de: `**Krümmung einer Kurve.** Ein Kreis mit Radius r, der die x-Achse im Ursprung von oben berührt, ist dort y = r − √(r² − x²). Für kleine x gilt y ≈ x²/(2r). Eine Kurve y ≈ ½·k·x² schmiegt sich also an den Kreis mit r = 1/k an. Ihre Krümmung im Scheitel ist k, das ist gerade die zweite Ableitung.

**Die Fläche nahe P.** Lege P in den Ursprung und die Tangentialebene auf z = 0. Die Höhe z(x, y) beginnt dann weder mit einem konstanten noch mit einem linearen Glied. In zweiter Ordnung bleibt z ≈ ½·(a·x² + 2b·x·y + c·y²). Dreht man die x- und y-Achse passend, verschwindet das gemischte Glied (das garantiert die Mathematik symmetrischer 2×2-Matrizen):

z ≈ ½·(k₁·x² + k₂·y²)

**Euler in zwei Zeilen.** In Richtung θ läuft man x = s·cos θ, y = s·sin θ. Einsetzen ergibt z ≈ ½·(k₁·cos²θ + k₂·sin²θ)·s². Das ist wieder die Form ½·k·s², also steht die Krümmung in der Klammer.

Mit sin²θ = 1 − cos²θ wird daraus k = k₂ + (k₁ − k₂)·cos²θ. Weil cos²θ nur von 0 bis 1 läuft, liegt k immer zwischen k₁ und k₂. Die größte und die kleinste Krümmung werden daher in den beiden Achsenrichtungen angenommen, und die stehen senkrecht aufeinander. Ist k₁ = k₂, so ist jede Richtung gleichwertig wie auf der Kugel.

**Das Vorzeichen.** k ist positiv, wenn sich der Schnitt zur gezeichneten Normale hin biegt, und negativ, wenn er sich von ihr weg biegt. Dreht man die Normale um, wechseln k₁ und k₂ beide das Vorzeichen, das Produkt K bleibt. K > 0 heißt: beide Schnitte biegen zur selben Seite (Kuppe). K < 0: zu verschiedenen Seiten (Sattel).

**Warum Biegen K nicht ändert.** Den Beweis von Gauß sparen wir aus, aber die Idee lässt sich prüfen. Eine Ameise misst nur Wege auf der Fläche. Auf der Einheitskugel zieht sie um einen Punkt den „Kreis“ aller Punkte im Abstand r = 1, gemessen auf der Kugel. Sein Umfang ist 2π·sin 1 ≈ 5,29 statt 2π ≈ 6,28 wie in der Ebene. Sie merkt also die Krümmung, ohne die Kugel von außen zu sehen. Auf einem Zylinder dagegen findet sie bei kleinen Kreisen genau den Umfang wie auf einem flachen Blatt, denn der Zylinder ist nur ein gerolltes Blatt.

Allgemein gilt für kleine Kreise (ohne Beweis): Umfang U ≈ 2π·r − (π/3)·K·r³. Also lässt sich K allein durch Messen in der Fläche bestimmen. Biegen ohne Dehnen ändert aber keine dieser Längen – deshalb bleibt auch K gleich.`,
    zh: `**曲线的曲率。** 半径为 r、从上方在原点与 x 轴相切的圆，在原点附近是 y = r − √(r² − x²)。x 很小时 y ≈ x²/(2r)。因此曲线 y ≈ ½·k·x² 与半径 r = 1/k 的圆贴合。它在顶点处的曲率就是 k，也正是二阶导数。

**P 附近的曲面。** 把 P 放在原点，切平面放在 z = 0 上。这样高度 z(x, y) 里既没有常数项，也没有一次项。到二阶只剩 z ≈ ½·(a·x² + 2b·x·y + c·y²)。适当旋转 x、y 轴，混合项就消失了（对称 2×2 矩阵的数学保证了这一点）：

z ≈ ½·(k₁·x² + k₂·y²)

**两行推出欧拉公式。** 沿方向 θ 走，x = s·cos θ，y = s·sin θ。代入得 z ≈ ½·(k₁·cos²θ + k₂·sin²θ)·s²。这又是 ½·k·s² 的形式，所以曲率就是括号里的值。

利用 sin²θ = 1 − cos²θ，得到 k = k₂ + (k₁ − k₂)·cos²θ。由于 cos²θ 只在 0 到 1 之间变化，k 总在 k₁ 与 k₂ 之间。所以最大和最小曲率在两条坐标轴的方向上取到，而这两个方向互相垂直。若 k₁ = k₂，则各个方向都一样，就像球面。

**正负号。** 截线朝所画的法线一侧弯曲时 k 为正，背离法线弯曲时 k 为负。把法线反过来，k₁ 和 k₂ 同时变号，乘积 K 不变。K > 0 表示两条截线朝同一侧弯（圆顶）；K < 0 表示朝不同侧弯（马鞍）。

**为什么弯曲不改变 K。** 高斯的证明这里从略，但其中的想法可以验证。一只蚂蚁只测量曲面上的路程。在单位球面上，它围绕一个点画出所有距离为 r = 1（沿球面量）的点组成的“圆”。其周长是 2π·sin 1 ≈ 5.29，而不是平面上的 2π ≈ 6.28。所以它不用从外面看球，也能察觉到弯曲。而在圆柱面上，小圆的周长与平纸上完全相同，因为圆柱面只是卷起来的纸。

对很小的圆，一般有（这里不证明）：周长 U ≈ 2π·r − (π/3)·K·r³。所以只靠在曲面内测量就能确定 K。而不拉伸的弯曲不改变任何这样的长度——因此 K 也保持不变。`,
    en: `**Curvature of a curve.** A circle of radius r touching the x-axis from above at the origin is there y = r − √(r² − x²). For small x, y ≈ x²/(2r). So a curve y ≈ ½·k·x² fits the circle with r = 1/k. Its curvature at the vertex is k, which is just the second derivative.

**The surface near P.** Put P at the origin and the tangent plane on z = 0. Then the height z(x, y) starts with neither a constant nor a linear term. To second order there remains z ≈ ½·(a·x² + 2b·x·y + c·y²). Turning the x- and y-axes suitably removes the mixed term (the mathematics of symmetric 2×2 matrices guarantees this):

z ≈ ½·(k₁·x² + k₂·y²)

**Euler in two lines.** In the direction θ you walk x = s·cos θ, y = s·sin θ. Substituting gives z ≈ ½·(k₁·cos²θ + k₂·sin²θ)·s². This again has the form ½·k·s², so the curvature is the bracket.

With sin²θ = 1 − cos²θ this becomes k = k₂ + (k₁ − k₂)·cos²θ. Since cos²θ only runs from 0 to 1, k always lies between k₁ and k₂. So the largest and smallest curvature occur in the two axis directions, and these are perpendicular. If k₁ = k₂, every direction is alike, as on the sphere.

**The sign.** k is positive when the section bends towards the drawn normal, and negative when it bends away from it. Reverse the normal and k₁ and k₂ both change sign, while the product K stays. K > 0 means both sections bend to the same side (a dome). K < 0: to different sides (a saddle).

**Why bending does not change K.** We leave out Gauss's proof, but the idea can be tested. An ant measures only paths on the surface. On the unit sphere it draws around a point the "circle" of all points at distance r = 1, measured on the sphere. Its circumference is 2π·sin 1 ≈ 5.29 instead of 2π ≈ 6.28 as in the plane. So it notices the curvature without seeing the sphere from outside. On a cylinder, however, small circles have exactly the same circumference as on a flat sheet, because a cylinder is just a rolled sheet.

In general, for small circles (without proof): circumference U ≈ 2π·r − (π/3)·K·r³. So K can be found by measuring within the surface alone. Bending without stretching changes none of these lengths – therefore K stays the same too.`
  },
  formula: {
    intro: {
      de: 'Aus den beiden Hauptkrümmungen folgt alles Weitere: die Krümmung in jeder Richtung (Euler) und die Gaußsche Krümmung. θ wird von der ersten Hauptrichtung aus gemessen.',
      zh: '有了两个主曲率，其余的就都确定了：任意方向的曲率（欧拉公式）和高斯曲率。θ 从第一主方向起量。',
      en: 'The two principal curvatures give everything else: the curvature in every direction (Euler) and the Gaussian curvature. θ is measured from the first principal direction.'
    },
    eq: 'k(θ) = k₁·cos²θ + k₂·sin²θ    K = k₁·k₂',
    read: {
      de: 'k von Theta gleich k eins mal Kosinus Quadrat Theta plus k zwei mal Sinus Quadrat Theta. Groß K gleich k eins mal k zwei.',
      zh: 'k(θ) 等于 k₁ 乘以 cos²θ 加上 k₂ 乘以 sin²θ。大写 K 等于 k₁ 乘以 k₂。',
      en: 'k of theta equals k one times cosine squared theta plus k two times sine squared theta. Capital K equals k one times k two.'
    },
    symbols: [
      ['k(θ)', { de: 'Krümmung des Normalschnitts in Richtung θ (Einheit 1/Länge)', zh: '方向 θ 上法截线的曲率（单位：1/长度）', en: 'curvature of the normal section in direction θ (unit 1/length)' }],
      ['k₁, k₂', { de: 'Hauptkrümmungen (1/Länge), in zueinander senkrechten Richtungen', zh: '主曲率（1/长度），位于互相垂直的方向上', en: 'principal curvatures (1/length), in perpendicular directions' }],
      ['θ', { de: 'Winkel zur ersten Hauptrichtung', zh: '与第一主方向的夹角', en: 'angle to the first principal direction' }],
      ['K', { de: 'Gaußsche Krümmung (1/Länge²)', zh: '高斯曲率（1/长度²）', en: 'Gaussian curvature (1/length²)' }]
    ],
    example: {
      de: `**Zylinder** mit k₁ = 1, k₂ = 0 bei θ = 45°: k = 1·0,5 + 0·0,5 = **0,5**. Bei θ = 90° ist k = 0, der Schnitt ist eine Gerade. K = 1·0 = 0.

**Sattel** mit k₁ = 1, k₂ = −1: k = cos²θ − sin²θ = cos 2θ. Null wird das bei 2θ = 90° oder 270°, also θ = 45° oder 135°. K = −1.

**Torus** (Mittelkreisradius R = 1, Schlauchradius r = 0,45), innen: k₁ = −1/(R − r) = −1/0,55 ≈ −1,82 und k₂ = 1/r ≈ 2,22. Mit ungerundeten Werten ist K = k₁·k₂ ≈ **−4,04**.`,
      zh: `**圆柱面**，k₁ = 1，k₂ = 0，θ = 45°：k = 1·0.5 + 0·0.5 = **0.5**。θ = 90° 时 k = 0，截线是直线。K = 1·0 = 0。

**马鞍面**，k₁ = 1，k₂ = −1：k = cos²θ − sin²θ = cos 2θ。当 2θ = 90° 或 270°，即 θ = 45° 或 135° 时为零。K = −1。

**环面**（中心圆半径 R = 1，管半径 r = 0.45），内侧：k₁ = −1/(R − r) = −1/0.55 ≈ −1.82，k₂ = 1/r ≈ 2.22。用未舍入的值计算，K = k₁·k₂ ≈ **−4.04**。`,
      en: `**Cylinder** with k₁ = 1, k₂ = 0 at θ = 45°: k = 1·0.5 + 0·0.5 = **0.5**. At θ = 90°, k = 0, the section is a straight line. K = 1·0 = 0.

**Saddle** with k₁ = 1, k₂ = −1: k = cos²θ − sin²θ = cos 2θ. This is zero when 2θ = 90° or 270°, so θ = 45° or 135°. K = −1.

**Torus** (centre circle radius R = 1, tube radius r = 0.45), inside: k₁ = −1/(R − r) = −1/0.55 ≈ −1.82 and k₂ = 1/r ≈ 2.22. With unrounded values, K = k₁·k₂ ≈ **−4.04**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Zylinder ist gekrümmt, also ist K nicht null.“', zh: '“圆柱面是弯的，所以 K 不为零。”', en: '"A cylinder is curved, so K is not zero."' },
      fix: {
        de: 'Rundherum ist er gekrümmt (k₁ = 1), längs aber gar nicht (k₂ = 0). Das Produkt ist 0. K misst nicht, ob eine Fläche im Raum gebogen ist, sondern ob sich Längen in ihr anders verhalten als in der Ebene.',
        zh: '它绕一圈的方向是弯的（k₁ = 1），沿轴向却完全不弯（k₂ = 0），乘积为 0。K 衡量的不是曲面在空间里是否弯曲，而是曲面内的长度关系是否与平面不同。',
        en: 'It is curved around (k₁ = 1) but not at all lengthwise (k₂ = 0). The product is 0. K does not measure whether a surface is bent in space but whether lengths within it behave differently from the plane.'
      }
    },
    {
      claim: { de: '„K = −4 ist eine schwächere Krümmung als K = 0.“', zh: '“K = −4 比 K = 0 弯得更轻。”', en: '"K = −4 is a weaker curvature than K = 0."' },
      fix: {
        de: 'Das Vorzeichen gibt die Art an, nicht die Stärke. K < 0 heißt Sattelform: Die beiden Hauptschnitte biegen zu verschiedenen Seiten. Die Stärke steckt im Betrag von k₁ und k₂.',
        zh: '正负号表示类型，而不是强弱。K < 0 表示马鞍形：两条主截线朝不同的侧面弯。弯曲的强弱体现在 k₁ 和 k₂ 的绝对值上。',
        en: 'The sign gives the type, not the strength. K < 0 means saddle shape: the two principal sections bend to different sides. The strength is in the absolute values of k₁ and k₂.'
      }
    },
    {
      claim: { de: '„Eine größere Kugel hat eine größere Krümmung, weil sie mehr Fläche hat.“', zh: '“球越大，面积越大，曲率也越大。”', en: '"A bigger sphere has a larger curvature because it has more surface."' },
      fix: {
        de: 'Umgekehrt: Bei Radius r ist k = 1/r und K = 1/r². Je größer die Kugel, desto flacher erscheint ein kleines Stück davon – deshalb wirkt die Erde vor deiner Haustür eben.',
        zh: '正好相反：半径为 r 时 k = 1/r，K = 1/r²。球越大，它的一小块看起来越平——所以你家门口的地球看上去是平的。',
        en: 'The other way round: for radius r, k = 1/r and K = 1/r². The bigger the sphere, the flatter a small piece looks – that is why the Earth looks flat outside your door.'
      }
    },
    {
      claim: { de: '„Die erste Hauptkrümmung k₁ ist immer die größere.“', zh: '“第一个主曲率 k₁ 总是较大的那个。”', en: '"The first principal curvature k₁ is always the larger one."' },
      fix: {
        de: 'Die Nummerierung ist nur eine Festlegung. Im Labor gehört k₁ zu θ = 0°. Auf dem Torus außen ist k₁ = 0,69, aber k₂ = 2,22 und damit größer.',
        zh: '编号只是一种约定。实验室里 k₁ 对应 θ = 0°。在环面外侧，k₁ = 0.69，而 k₂ = 2.22 反而更大。',
        en: 'The numbering is only a convention. In the lab k₁ belongs to θ = 0°. On the outside of the torus k₁ = 0.69 but k₂ = 2.22 is larger.'
      }
    }
  ],
  life: {
    de: `**Pizza und Wellblech:** Ein flaches Stück hat K = 0, und das bleibt so, solange es nicht gedehnt wird. Biegst du das Pizzastück quer, muss es längs gerade bleiben – deshalb hängt es kaum noch herunter. Wellblech nutzt denselben Gedanken: Die Wellen machen das Blech in Längsrichtung der Rippen viel steifer.

**Weltkarten:** Die Erde ist annähernd eine Kugel mit K > 0, das Papier hat K = 0. Deshalb kann keine Karte alle Längen richtig wiedergeben.

**Kleidung:** Flacher Stoff passt nicht ohne Weiteres auf runde Körperformen. Schneiderinnen und Schneider nähen dafür Abnäher oder setzen Stoffteile zusammen.

**Brillen:** Bei regelmäßiger Hornhautverkrümmung helfen Gläser, die in zwei zueinander senkrechten Richtungen verschieden stark gekrümmt sind – zwei Hauptkrümmungen im Alltag.

Als Nächstes folgt die Lektion **„Geodäten: kürzeste Wege auf Flächen“**: Dort läuft eine Ameise „geradeaus“ über Zylinder, Kegel und Kugel.`,
    zh: `**披萨和瓦楞铁皮：** 平的一块 K = 0，只要不被拉伸就一直如此。把披萨横向弯起来，它纵向就必须保持直的——所以尖端几乎不再下垂。瓦楞铁皮用的是同样的道理：波纹让铁皮沿棱的方向硬得多。

**世界地图：** 地球近似是 K > 0 的球面，而纸的 K = 0。所以没有任何地图能把所有长度都画准。

**服装：** 平的布料无法直接贴合圆润的身体曲线。裁缝要缝省道，或把多块布片拼接起来。

**眼镜：** 矫正规则散光要用在两个互相垂直的方向上弯曲程度不同的镜片——这就是生活中的两个主曲率。

下一课是 **《测地线：曲面上的最短路径》**：一只蚂蚁将在圆柱面、圆锥面和球面上“笔直向前”走。`,
    en: `**Pizza and corrugated sheet:** a flat piece has K = 0, and that stays so as long as it is not stretched. Bend the pizza slice across and it must stay straight lengthwise – so it hardly droops. Corrugated sheet uses the same idea: the waves make it much stiffer along the direction of the ridges.

**World maps:** the Earth is approximately a sphere with K > 0, paper has K = 0. So no map can show all lengths correctly.

**Clothing:** flat fabric does not simply fit rounded body shapes. Tailors sew darts or join several pieces of cloth.

**Glasses:** regular astigmatism is corrected with lenses that are curved by different amounts in two perpendicular directions – two principal curvatures in everyday life.

Next comes the lesson **"Geodesics: shortest paths on surfaces"**: there an ant walks "straight ahead" over a cylinder, a cone and a sphere.`
  },
  quiz: [
    {
      q: { de: 'Zylinder mit Radius 1, θ wird von der Richtung rund um den Zylinder gemessen. Wie groß ist k bei θ = 60°?', zh: '半径为 1 的圆柱面，θ 从绕圆柱一周的方向起量。θ = 60° 时 k 是多少？', en: 'Cylinder of radius 1, θ is measured from the direction around the cylinder. How large is k at θ = 60°?' },
      options: [
        { de: '0,25', zh: '0.25', en: '0.25' },
        { de: '0,5', zh: '0.5', en: '0.5' },
        { de: '0,75', zh: '0.75', en: '0.75' },
        { de: '1', zh: '1', en: '1' }
      ],
      answer: 0,
      explain: { de: 'k₁ = 1, k₂ = 0, also k = cos²60° = 0,5² = 0,25.', zh: 'k₁ = 1，k₂ = 0，所以 k = cos²60° = 0.5² = 0.25。', en: 'k₁ = 1, k₂ = 0, so k = cos²60° = 0.5² = 0.25.' }
    },
    {
      q: { de: 'In einem Punkt ist k₁ = 3 und k₂ = 0,5. Wie groß ist die Gaußsche Krümmung K?', zh: '某点 k₁ = 3，k₂ = 0.5。高斯曲率 K 是多少？', en: 'At a point k₁ = 3 and k₂ = 0.5. How large is the Gaussian curvature K?' },
      options: [
        { de: '1,5', zh: '1.5', en: '1.5' },
        { de: '3,5', zh: '3.5', en: '3.5' },
        { de: '1,75', zh: '1.75', en: '1.75' },
        { de: '2,5', zh: '2.5', en: '2.5' }
      ],
      answer: 0,
      explain: { de: 'K ist das Produkt: 3 · 0,5 = 1,5. Summe (3,5), Mittelwert (1,75) und Differenz (2,5) sind andere Größen.', zh: 'K 是乘积：3 · 0.5 = 1.5。和（3.5）、平均值（1.75）、差（2.5）都是别的量。', en: 'K is the product: 3 · 0.5 = 1.5. Sum (3.5), mean (1.75) and difference (2.5) are different quantities.' }
    },
    {
      q: { de: 'Ein flaches Blatt wird ohne Dehnen zu einem Zylinder gerollt. Was gilt danach?', zh: '把一张平纸不拉伸地卷成圆柱面。之后哪种说法正确？', en: 'A flat sheet is rolled into a cylinder without stretching. What holds afterwards?' },
      options: [
        { de: 'Eine Hauptkrümmung ist nicht mehr null, K bleibt 0.', zh: '有一个主曲率不再为零，K 仍为 0。', en: 'One principal curvature is no longer zero, K stays 0.' },
        { de: 'Beide Hauptkrümmungen sind null geblieben.', zh: '两个主曲率都仍为零。', en: 'Both principal curvatures have stayed zero.' },
        { de: 'K ist jetzt positiv.', zh: 'K 现在为正。', en: 'K is now positive.' }
      ],
      answer: 0,
      explain: { de: 'Rundherum ist das Blatt jetzt gebogen, längs nicht. Das Produkt bleibt null, wie es das Theorema egregium verlangt.', zh: '纸现在绕圆周方向弯了，沿轴向没有弯。乘积仍为零，正如绝妙定理所要求的。', en: 'The sheet is now bent around, not lengthwise. The product stays zero, as the Theorema egregium requires.' }
    }
  ],
  ledger: [
    { v: 1.00, calc: () => 1, note: 'sphere k, cylinder k1' },
    { v: 0.69, calc: () => 1 / 1.45, note: 'torus outside k1' },
    { v: 2.22, calc: () => 1 / 0.45, note: 'torus k2' },
    { v: 1.53, calc: () => 1 / 1.45 / 0.45, note: 'torus outside K' },
    { v: -1.82, calc: () => -1 / 0.55, note: 'torus inside k1' },
    { v: -4.04, calc: () => -1 / 0.55 / 0.45, note: 'torus inside K' },
    { v: 0.50, calc: () => Math.cos(Math.PI / 4) ** 2, note: 'cylinder k at 45°' },
    { v: 0.55, calc: () => 1 - 0.45, note: 'R − r' },
    { v: 5.29, calc: () => 2 * Math.PI * Math.sin(1), note: 'circumference of geodesic circle r = 1 on unit sphere' },
    { v: 6.28, calc: () => 2 * Math.PI, note: 'circumference in the plane' },
    { v: 0.25, calc: () => Math.cos(Math.PI / 3) ** 2, note: 'quiz 1' },
    { v: 0.75, calc: () => Math.sin(Math.PI / 3) ** 2, note: 'quiz 1 distractor' },
    { v: 1.5, calc: () => 3 * 0.5, note: 'quiz 2' },
    { v: 3.5, calc: () => 3 + 0.5, note: 'quiz 2 distractor' },
    { v: 1.75, calc: () => (3 + 0.5) / 2, note: 'quiz 2 distractor' },
    { v: 2.5, calc: () => 3 - 0.5, note: 'quiz 2 distractor' }
  ]
});
