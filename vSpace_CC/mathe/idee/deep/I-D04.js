/* I-D04 · Wissen: Gauß-Bonnet – Krümmung zählt Löcher / 高斯-博内：曲率数出洞的个数 / Gauss–Bonnet: curvature counts holes */
Lab.deep({
  id: 'I-D04',
  lead: {
    de: 'Addiert man die [[gauss_kruemmung|Gaußsche Krümmung]] über eine geschlossene Fläche, so hängt das Ergebnis **nicht von der Form** ab, sondern nur von der Zahl der Löcher. Das ist der [[gauss_bonnet|Satz von Gauß-Bonnet]]: ∫K dA = 2π · χ.',
    zh: '把[[gauss_kruemmung]]在整个闭曲面上加起来，结果**与形状无关**，只取决于洞的个数。这就是[[gauss_bonnet]]：∫K dA = 2π · χ。',
    en: 'If you add up the [[gauss_kruemmung|Gaussian curvature]] over a closed surface, the result does **not depend on the shape**, only on the number of holes. This is the [[gauss_bonnet|Gauss–Bonnet theorem]]: ∫K dA = 2π · χ.'
  },
  seen: {
    de: `Zuerst sahst du die Einheitskugel. Überall ist K = 1, die Oberfläche ist 4π, und die Anzeige nennt die Gesamtkrümmung 4,00 π.

Dann hast du vermutet, was beim Strecken passiert, und es geprüft: mit dem Regler **Streckung a** auf 2 und auf 0,5. Die Farben änderten sich deutlich, die Anzeige blieb bei 4,00 π. Rot bedeutet K > 0, je kräftiger, desto stärker gekrümmt. Bei a = 2 ist an den Polen K = 4, am Äquator nur 0,25. Bei a = 0,5 ist es umgekehrt. Das Diagramm „Krümmung K entlang eines Meridians“ zeigt diesen Verlauf. Seine Höhenskala passt sich an, vergleiche deshalb vor allem die Form der Kurve.

Danach kam der [[torus|Torus]]: außen rot (K > 0), innen blau (K < 0, sattelförmig). Mit dem Schalter **Körper** und dem Regler **Rohrdicke r/R** hast du den dünnen und den dicken Torus geprüft.

Dabei ändert sich K stark. Beim dünnen Torus ist K ganz außen etwa 4,2 und ganz innen −6,25. Beim dicken Torus ist es außen nur etwa 0,7, innen wieder −6,25. Trotzdem bleibt die Gesamtkrümmung beide Male 0: Die Anzeige gewichtet jede Stelle mit ihrer Fläche, und außen ist mehr Fläche als innen.

<table><tr><th>Körper</th><th>Gesamtkrümmung</th><th>positive Bereiche</th><th>negative Bereiche</th></tr><tr><td>Kugel, a = 1</td><td>4,00 π</td><td>4,00 π</td><td>0</td></tr><tr><td>Ellipsoid, a = 2 oder 0,5</td><td>4,00 π</td><td>4,00 π</td><td>0</td></tr><tr><td>Torus, r/R = 0,2 oder 0,8</td><td>0</td><td>4,00 π</td><td>−4,00 π</td></tr></table>`,
    zh: `开始时你看到单位球面。处处 K = 1，表面积为 4π，读数显示总曲率为 4.00 π。

接着你猜测拉伸时会发生什么，并加以验证：把滑块**拉伸 a** 调到 2 和 0.5。颜色明显变了，读数却一直是 4.00 π。红色表示 K > 0，颜色越深，弯曲得越厉害。a = 2 时两极处 K = 4，赤道处只有 0.25。a = 0.5 时正好相反。图表“沿一条经线的曲率 K”画出了这种变化。它的纵向比例会自动调整，所以主要比较曲线的形状。

然后是[[torus]]：外侧红色（K > 0），内侧蓝色（K < 0，马鞍形）。你用**立体**开关和**管粗 r/R** 滑块检验了细环面和粗环面。

在这里 K 变化很大。细环面最外侧 K 约为 4.2，最内侧为 −6.25。粗环面外侧只有约 0.7，内侧仍是 −6.25。尽管如此，两次的总曲率都是 0：读数把每一处按面积加权，而外侧的面积比内侧大。

<table><tr><th>立体</th><th>总曲率</th><th>正曲率部分</th><th>负曲率部分</th></tr><tr><td>球面，a = 1</td><td>4.00 π</td><td>4.00 π</td><td>0</td></tr><tr><td>椭球，a = 2 或 0.5</td><td>4.00 π</td><td>4.00 π</td><td>0</td></tr><tr><td>环面，r/R = 0.2 或 0.8</td><td>0</td><td>4.00 π</td><td>−4.00 π</td></tr></table>`,
    en: `First you saw the unit sphere. K = 1 everywhere, the surface area is 4π, and the readout gives a total curvature of 4.00 π.

Then you guessed what stretching would do and checked it: with the **Stretch a** slider at 2 and at 0.5. The colours changed clearly, the readout stayed at 4.00 π. Red means K > 0, and the stronger the colour, the more curved. At a = 2, K = 4 at the poles but only 0.25 at the equator. At a = 0.5 it is the other way round. The diagram “Curvature K along a meridian” shows this. Its vertical scale adjusts itself, so compare mainly the shape of the curve.

Next came the [[torus]]: red outside (K > 0), blue inside (K < 0, saddle-shaped). With the **Solid** switch and the **Tube thickness r/R** slider you checked the thin and the thick torus.

K changes a lot here. On the thin torus K is about 4.2 at the very outside and −6.25 at the very inside. On the thick torus it is only about 0.7 outside, and again −6.25 inside. Still, the total curvature is 0 both times: the readout weights every place by its area, and there is more area outside than inside.

<table><tr><th>Solid</th><th>Total curvature</th><th>positive regions</th><th>negative regions</th></tr><tr><td>sphere, a = 1</td><td>4.00 π</td><td>4.00 π</td><td>0</td></tr><tr><td>ellipsoid, a = 2 or 0.5</td><td>4.00 π</td><td>4.00 π</td><td>0</td></tr><tr><td>torus, r/R = 0.2 or 0.8</td><td>0</td><td>4.00 π</td><td>−4.00 π</td></tr></table>`
  },
  why: {
    de: `**Was K misst.** Stell dir in jedem Punkt der Fläche einen Pfeil der Länge 1 vor, der senkrecht nach außen zeigt: den [[normalenvektor|Normalenvektor]]. Verschiebe alle diese Pfeile so, dass sie im selben Punkt beginnen. Dann liegen ihre Spitzen auf einer Kugel mit Radius 1.

Nimm ein sehr kleines Flächenstück. Seine Pfeilspitzen überdecken ein Stück dieser Kugel. Je stärker die Pfeile in **beide** Richtungen auseinanderlaufen, desto größer ist dieses Stück. Genau das misst K: **Stück auf der Pfeilkugel geteilt durch Stück auf der Fläche** (bei immer kleineren Stücken). Bei einem Zylinder drehen sich die Pfeile nur in einer Richtung. Ihre Spitzen bilden dann nur einen Bogen ohne Flächeninhalt, also ist K = 0. Bei einer Sattelfläche ist es so: Umrundest du das Flächenstück, so laufen die Pfeilspitzen auf der Kugel im entgegengesetzten Drehsinn. Deshalb zählt das Stück negativ. Stell dir eine Wanderung mit einem Stab vor, der stets senkrecht zum Boden steht: Auf ebenem Boden bleibt seine Richtung gleich, an Kuppen und Mulden kippt er.

**Die Summe.** K mal das Flächenstück dA ist also das Stück auf der Pfeilkugel. Das Integral ∫K dA sagt darum: Wie viel von der Pfeilkugel wird insgesamt überdeckt, mit Vorzeichen gezählt?

**Ellipsoid.** Jede Richtung kommt genau einmal vor. Die Pfeilkugel wird genau einmal überdeckt, ihre Oberfläche ist 4π. Beim Strecken werden die Pfeile nur anders verteilt: An einer Stelle drängen sie sich, anderswo fehlen sie dafür. Das ist wie beim Umschichten von Münzen zwischen mehreren Stapeln: Die einzelnen Stapel ändern sich, die Gesamtzahl nicht.

**Torus.** Fast jede Richtung kommt zweimal vor: einmal außen (positiv) und einmal innen (negativ). Beides hebt sich auf, die Summe ist 0.

**Warum Verbeulen nichts ändert.** Bei einer geschlossenen Fläche wird die Pfeilkugel mit Vorzeichen immer eine **ganze Zahl** von Malen überdeckt, für fast jede Richtung gleich oft. Denn eine Beule kann neue Überdeckungen erzeugen, aber nur paarweise, eine positiv und eine negativ. Die Summe ∫K dA ist also 4π mal diese Zahl. Beim stetigen Verformen ändert sich die Summe nur allmählich. Eine ganze Zahl kann nicht allmählich wandern, also bleibt sie gleich. Das ist die Beweisidee. Dass diese Zahl gerade 1 − g ist (g = Zahl der Löcher), kann man dann an einer einfachen Musterfläche ablesen. Für die Kugel (g = 0) haben wir gerade eine Überdeckung gefunden, für den Torus (g = 1) keine, denn dort heben sich zwei auf. Jedes weitere Loch bringt zusätzliche Sattelstellen mit und senkt die Zahl um eins.`,
    zh: `**K 量的是什么。** 想象在曲面的每一点都有一根长度为 1、垂直向外的箭头，即[[normalenvektor]]。把所有这些箭头平移到同一个起点，它们的尖端就落在一个半径为 1 的球面上。

取一块很小的曲面。它上面的箭头尖端盖住了这个球面上的一小块。箭头在**两个**方向上散开得越厉害，盖住的那一块就越大。K 量的正是这个比值：**箭头球面上的小块除以曲面上的小块**（小块取得越来越小）。在圆柱面上，箭头只在一个方向上转动，尖端只画出一段没有面积的弧，所以 K = 0。在马鞍面上，当你沿小块的边界绕一圈时，箭头尖端在球面上沿相反的转向绕行，所以这一块记为负数。想象带着一根总是垂直于地面的杆子走路：在平地上它的方向不变，经过小丘和洼地时它就倾斜。

**求和。** 所以 K 乘以小面积 dA 就是箭头球面上的那一小块。积分 ∫K dA 问的是：按正负号计算，箭头球面一共被盖住了多少？

**椭球。** 每个方向恰好出现一次。箭头球面恰好被盖住一次，它的面积是 4π。拉伸时只是箭头的分布变了：一处变密，别处就相应变稀。这就像在几摞硬币之间挪动硬币：每一摞变了，总数不变。

**环面。** 几乎每个方向都出现两次：一次在外侧（正），一次在内侧（负）。两者抵消，总和为 0。

**为什么压出坑来也不改变结果。** 对闭曲面来说，按正负号计算，箭头球面总是被盖住**整数**次，而且几乎每个方向的次数都相同。因为一个坑虽可能带来新的覆盖，但只能成对出现，一正一负。所以总和 ∫K dA 等于 4π 乘以这个整数。连续变形时，总和只会逐渐变化。整数没法一点一点地挪动，所以它保持不变。这就是证明的思路。至于这个整数恰好是 1 − g（g 为洞的个数），可以在一个简单的样板曲面上读出来。对球面（g = 0），我们刚找到一次覆盖；对环面（g = 1）是零次，因为两次互相抵消。每多一个洞，就带来更多马鞍形部分，使这个数减一。`,
    en: `**What K measures.** Imagine at every point of the surface an arrow of length 1 pointing straight outwards: the [[normalenvektor|normal vector]]. Shift all these arrows so that they start at the same point. Then their tips lie on a sphere of radius 1.

Take a very small patch of the surface. Its arrow tips cover a patch of that sphere. The more the arrows fan out in **both** directions, the larger that patch is. This is what K measures: **patch on the arrow sphere divided by patch on the surface** (for smaller and smaller patches). On a cylinder the arrows turn in only one direction. Their tips then form just an arc with no area, so K = 0. On a saddle surface, as you go around the patch, the arrow tips go around on the sphere in the opposite sense, so the patch counts as negative. Imagine a walk with a rod that always stands perpendicular to the ground: on level ground its direction stays the same, on humps and hollows it tilts.

**The sum.** So K times the area patch dA is the patch on the arrow sphere. The integral ∫K dA therefore asks: how much of the arrow sphere is covered altogether, counted with sign?

**Ellipsoid.** Each direction occurs exactly once. The arrow sphere is covered exactly once, and its area is 4π. Stretching only redistributes the arrows: they crowd together in one place and are missing elsewhere. It is like moving coins between several stacks: the single stacks change, the total does not.

**Torus.** Almost every direction occurs twice: once outside (positive) and once inside (negative). The two cancel, and the sum is 0.

**Why denting changes nothing.** For a closed surface the arrow sphere, counted with sign, is always covered a **whole number** of times, the same for almost every direction. For a dent can create new coverings, but only in pairs, one positive and one negative. So the sum ∫K dA is 4π times this number. Under continuous deformation the sum changes only gradually. A whole number cannot creep gradually, so it stays the same. That is the idea of the proof. That this number is exactly 1 − g (g = number of holes) can then be read off a simple model surface. For the sphere (g = 0) we have just found one covering, for the torus (g = 1) none, since two cancel there. Each further hole brings additional saddle places and lowers the number by one.`
  },
  formula: {
    intro: {
      de: 'Für eine geschlossene, zweiseitige, zusammenhängende Fläche mit g Löchern ist die [[eulercharakteristik|Euler-Charakteristik]] χ = 2 − 2g. Gauß-Bonnet verbindet sie mit der Krümmung.',
      zh: '对于一个封闭、双侧、连通且有 g 个洞的曲面，[[eulercharakteristik]]为 χ = 2 − 2g。高斯-博内定理把它和曲率联系起来。',
      en: 'For a closed, two-sided, connected surface with g holes the [[eulercharakteristik|Euler characteristic]] is χ = 2 − 2g. Gauss–Bonnet links it to curvature.'
    },
    eq: '∫K dA = 2π · χ    χ = 2 − 2g',
    read: {
      de: 'Das Integral von K über die Fläche ist gleich zwei Pi mal Chi.',
      zh: 'K 在曲面上的积分等于两倍 π 乘以 χ。',
      en: 'The integral of K over the surface equals two pi times chi.'
    },
    symbols: [
      ['K', { de: 'Gaußsche Krümmung, Einheit 1/m²', zh: '高斯曲率，单位 1/m²', en: 'Gaussian curvature, unit 1/m²' }],
      ['dA', { de: 'kleines Flächenstück, Einheit m²', zh: '小面积元，单位 m²', en: 'small patch of area, unit m²' }],
      ['χ', { de: 'Euler-Charakteristik (ohne Einheit)', zh: '欧拉示性数（无单位）', en: 'Euler characteristic (no unit)' }],
      ['g', { de: 'Zahl der Löcher (Henkel)', zh: '洞（环柄）的个数', en: 'number of holes (handles)' }]
    ],
    example: {
      de: `**Kugel mit Radius R:** K = 1 / R² überall, die Oberfläche ist 4πR². Also ∫K dA = 4π, unabhängig von R. Passend dazu: g = 0, χ = 2.

**Torus** mit R = 1 und Rohrradius r: Mit dem Winkel v rund um das Rohr ist K = cos v / (r · (1 + r · cos v)) und dA = r · (1 + r · cos v) du dv. Beim Malnehmen kürzt sich fast alles: K dA = cos v du dv. Die äußere Hälfte liefert 2 · 2π = **4π**, die innere **−4π**, zusammen 0. Die Rohrdicke r ist verschwunden. Passend dazu: g = 1, χ = 0.`,
      zh: `**半径为 R 的球面：** 处处 K = 1 / R²，表面积 4πR²。所以 ∫K dA = 4π，与 R 无关。这也对应 g = 0，χ = 2。

**环面**，R = 1，管半径 r：用绕管一周的角 v，有 K = cos v / (r · (1 + r · cos v))，dA = r · (1 + r · cos v) du dv。相乘时几乎全部约掉：K dA = cos v du dv。外侧一半给出 2 · 2π = **4π**，内侧给出 **−4π**，合计 0。管半径 r 消失了。这也对应 g = 1，χ = 0。`,
      en: `**Sphere of radius R:** K = 1 / R² everywhere, the surface area is 4πR². So ∫K dA = 4π, independent of R. This fits g = 0, χ = 2.

**Torus** with R = 1 and tube radius r: with the angle v around the tube, K = cos v / (r · (1 + r · cos v)) and dA = r · (1 + r · cos v) du dv. When you multiply, almost everything cancels: K dA = cos v du dv. The outer half gives 2 · 2π = **4π**, the inner half **−4π**, together 0. The tube thickness r has vanished. This fits g = 1, χ = 0.`
    },
    deeper: {
      de: 'Auch ein Würfel passt. Seine Flächen und Kanten lassen sich flach abwickeln, die Krümmung sitzt ganz in den Ecken. An jeder Ecke treffen sich drei Quadrate mit zusammen 270°. Zu 360° fehlen 90°, also π/2. Acht Ecken ergeben 8 · π/2 = 4π, wie bei der Kugel. Diese Rechnung mit fehlenden Winkeln geht auf Descartes zurück.',
      zh: '立方体也符合。它的面和棱都能展平，曲率全部集中在顶点上。每个顶点处有三个正方形相接，共 270°，离 360° 差 90°，即 π/2。八个顶点给出 8 · π/2 = 4π，和球面一样。这种用“缺少的角”来计算的方法可以追溯到笛卡儿。',
      en: 'A cube fits too. Its faces and edges can be unfolded flat, so the curvature sits entirely at the corners. At each corner three squares meet, with 270° altogether. 90°, that is π/2, is missing from 360°. Eight corners give 8 · π/2 = 4π, as for the sphere. This calculation with missing angles goes back to Descartes.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine größere Fläche hat eine größere Gesamtkrümmung.“', zh: '“面积越大，总曲率越大。”', en: '"A larger surface has a larger total curvature."' },
      fix: { de: 'Eine große Kugel hat mehr Fläche, aber kleineres K. Beides gleicht sich genau aus: immer 4π.', zh: '大球面积更大，但 K 更小。两者正好抵消：总是 4π。', en: 'A large sphere has more area but a smaller K. The two balance exactly: always 4π.' }
    },
    {
      claim: { de: '„Die Krümmung K bleibt beim Verformen an jeder Stelle gleich.“', zh: '“变形时每一点的 K 都保持不变。”', en: '"The curvature K stays the same at every point when you deform."' },
      fix: { de: 'An den einzelnen Stellen ändert sich K stark, beim Ellipsoid mit a = 2 an den Polen auf 4. Erhalten bleibt nur die Summe ∫K dA.', zh: '各点的 K 变化很大，a = 2 的椭球两极处变为 4。不变的只是总和 ∫K dA。', en: 'At individual points K changes a lot, at the poles of the a = 2 ellipsoid it becomes 4. Only the sum ∫K dA is preserved.' }
    },
    {
      claim: { de: '„Jede tiefe Delle zählt als Loch.“', zh: '“每个深坑都算一个洞。”', en: '"Every deep dent counts as a hole."' },
      fix: { de: 'Ein Loch im Sinn des Satzes führt ganz hindurch wie beim Torus oder beim Henkel einer Tasse. Eine Delle kann man wieder glattziehen, χ ändert sich nicht.', zh: '定理所说的洞要贯穿到底，像环面或杯子把手那样。坑可以重新抚平，χ 不变。', en: 'A hole in the sense of the theorem goes right through, like that of a torus or a cup handle. A dent can be smoothed out again, χ does not change.' }
    },
    {
      claim: { de: '„Gesamtkrümmung 0 heißt, die Fläche ist überall flach.“', zh: '“总曲率为 0 就说明曲面处处是平的。”', en: '"Total curvature 0 means the surface is flat everywhere."' },
      fix: { de: 'Der Torus hat überall gekrümmte Stellen, außen mit K > 0, innen mit K < 0. Nur ihre Summe ist 0.', zh: '环面到处都是弯的，外侧 K > 0，内侧 K < 0。只是它们的总和为 0。', en: 'The torus is curved all over, K > 0 outside, K < 0 inside. Only the sum is 0.' }
    }
  ],
  life: {
    de: `**Fußball:** Das klassische Ballmuster aus Fünf- und Sechsecken, als Körper mit ebenen Flächen gedacht, hat 60 Ecken. An jeder treffen sich zwei Sechsecke und ein Fünfeck: 120° + 120° + 108° = 348°. Es fehlen 12°, zusammen 60 · 12° = 720°, also 4π. Die ganze Krümmung einer Kugel ist auf die Ecken verteilt.

**Orangenschale und Landkarten:** Ein Stück Schale mit K > 0 lässt sich nicht flach drücken, ohne zu reißen oder sich zu dehnen. Darum verzerrt jede flache Weltkarte.

**Wissenschaft:** Die Verbindung von Geometrie und [[topologie|Topologie]] spielt auch in der modernen Physik eine Rolle: Manche Messgrößen können nur ganzzahlige Vielfache eines Grundwerts annehmen, weil sie wie hier eine topologische Zahl sind.`,
    zh: `**足球：** 由五边形和六边形组成的经典足球图案，如果看成一个各面都是平面的多面体，有 60 个顶点。每个顶点处有两个六边形和一个五边形相接：120° + 120° + 108° = 348°。缺 12°，合计 60 · 12° = 720°，即 4π。球面的全部曲率分摊到了各个顶点上。

**橘子皮与地图：** K > 0 的一块果皮，不撕裂或拉伸就压不平。所以任何平面世界地图都有变形。

**科学：** 几何与[[topologie]]的这种联系在现代物理学中也很重要：有些测量量只能取某个基本值的整数倍，因为它们和这里一样，是一个拓扑数。`,
    en: `**Football:** The classic ball pattern of pentagons and hexagons, thought of as a solid with flat faces, has 60 corners. At each one, two hexagons and one pentagon meet: 120° + 120° + 108° = 348°. 12° is missing, 60 · 12° = 720° altogether, that is 4π. The whole curvature of a sphere is shared out among the corners.

**Orange peel and maps:** A piece of peel with K > 0 cannot be pressed flat without tearing or stretching. That is why every flat world map is distorted.

**Science:** The link between geometry and [[topologie|topology]] also matters in modern physics: some measured quantities can only take whole-number multiples of a basic value because, as here, they are a topological number.`
  },
  quiz: [
    {
      q: { de: 'Eine Kugel hat den Radius 5 m. Wie groß ist ihre Gesamtkrümmung ∫K dA?', zh: '一个球面半径为 5 m。它的总曲率 ∫K dA 是多少？', en: 'A sphere has a radius of 5 m. What is its total curvature ∫K dA?' },
      options: [{ de: '4π', zh: '4π', en: '4π' }, { de: '4π / 25', zh: '4π / 25', en: '4π / 25' }, { de: '100π', zh: '100π', en: '100π' }],
      answer: 0,
      explain: { de: 'K = 1/25 m⁻², die Fläche ist 100π m². Das Produkt ist 4π.', zh: 'K = 1/25 m⁻²，面积 100π m²。两者相乘得 4π。', en: 'K = 1/25 m⁻², the area is 100π m². The product is 4π.' }
    },
    {
      q: { de: 'Eine geschlossene, zweiseitige, zusammenhängende Fläche hat ∫K dA = −8π. Wie viele Löcher hat sie?', zh: '一个封闭、双侧、连通的曲面满足 ∫K dA = −8π。它有几个洞？', en: 'A closed, two-sided, connected surface has ∫K dA = −8π. How many holes does it have?' },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '2', zh: '2', en: '2' }],
      answer: 0,
      explain: { de: 'χ = −8π / 2π = −4. Aus 2 − 2g = −4 folgt g = 3.', zh: 'χ = −8π / 2π = −4。由 2 − 2g = −4 得 g = 3。', en: 'χ = −8π / 2π = −4. From 2 − 2g = −4 follows g = 3.' }
    },
    {
      q: { de: 'In eine glatte Kugel wird eine tiefe Delle gedrückt, ohne sie zu zerreißen. An deren Rand entstehen Stellen mit K < 0. Was gilt für ∫K dA?', zh: '在一个光滑的球面上压出一个深坑，不撕破它。坑的边缘出现了 K < 0 的地方。∫K dA 会怎样？', en: 'A deep dent is pressed into a smooth sphere without tearing it. Places with K < 0 appear at its rim. What holds for ∫K dA?' },
      options: [
        { de: 'Es bleibt 4π: Anderswo kommt entsprechend viel positive Krümmung dazu.', zh: '仍为 4π：别处相应地增加了同样多的正曲率。', en: 'It stays 4π: correspondingly more positive curvature appears elsewhere.' },
        { de: 'Es wird kleiner als 4π, weil negative Anteile dazukommen.', zh: '变得小于 4π，因为多了负的部分。', en: 'It drops below 4π because negative parts are added.' },
        { de: 'Es wird größer als 4π, weil die Fläche stärker gekrümmt ist.', zh: '变得大于 4π，因为曲面弯得更厉害了。', en: 'It exceeds 4π because the surface is more strongly curved.' }
      ],
      answer: 0,
      explain: { de: 'Die Delle ändert die Zahl der Löcher nicht, also bleibt χ = 2.', zh: '坑不改变洞的个数，所以 χ 仍为 2。', en: 'The dent does not change the number of holes, so χ stays 2.' }
    }
  ],
  ledger: [
    { v: 4.2, calc: () => Math.round(10 / (0.2 * 1.2)) / 10, note: 'outer K, torus r = 0.2' },
    { v: 6.25, calc: () => 1 / (0.2 * 0.8), note: 'magnitude of inner K, r = 0.2 (same for 0.8)' },
    { v: 0.7, calc: () => Math.round(10 / (0.8 * 1.8)) / 10, note: 'outer K, torus r = 0.8' },
    { v: 4, calc: () => 2 ** 2, note: 'K at the poles for a = 2 (K = a²)' },
    { v: 0.25, calc: () => 1 / 2 ** 2, note: 'K at the equator for a = 2 (K = 1/a²)' },
    { v: 4, calc: () => { let s = 0; const a = 2, n = 240; for (let i = 0; i < n; i++) { const th = (i + 0.5) / n * Math.PI, x = Math.sin(th), z = a * Math.cos(th); s += 1 / (a * a * (x * x + z * z / a ** 4) ** 2) * x * Math.hypot(a * x, Math.cos(th)) * (Math.PI / n) * 2; } return Math.round(s * 100) / 100; }, note: 'total curvature / π of ellipsoid a = 2, as the sim integrates' },
    { v: 348, calc: () => 120 + 120 + 108, note: 'angle sum at a football corner' },
    { v: 12, calc: () => 360 - 348, note: 'angle defect' },
    { v: 720, calc: () => 60 * 12, note: 'total defect of the football' },
    { v: 270, calc: () => 3 * 90, note: 'angle sum at a cube corner' }
  ]
});
