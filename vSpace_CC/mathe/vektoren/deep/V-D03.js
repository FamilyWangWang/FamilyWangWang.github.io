/* V-D03 · Wissen: Ebenen im Raum / 空间中的平面 / Planes in space */
Lab.deep({
  id: 'V-D03',
  lead: {
    de: 'Eine [[ebene]] ist durch **einen Punkt und zwei nicht parallele Richtungen** festgelegt. In der Parameterform erreicht man damit jeden ihrer Punkte; die [[koordinatenform]] ist eine einzige Gleichung, mit der man prüft, ob ein Punkt dazugehört.',
    zh: '一个[[ebene]]由**一个点和两个不平行的方向**确定。用参数式可以到达平面上的每一个点；[[koordinatenform]]则是一个方程，用它可以检验一个点是否在平面上。',
    en: 'A [[ebene]] is fixed by **one point and two directions that are not parallel**. The parametric form reaches every one of its points; the [[koordinatenform]] is one single equation that tests whether a point belongs to it.'
  },
  seen: {
    de: `Am Anfang sahst du die Ebene E als durchsichtige Fläche mit dem Punkt A(0 | 0 | 2) und zwei Pfeilen: orange der [[richtungsvektor]] u⃗ = (2 | 0 | −1), grün v⃗ = (0 | 2 | −1). Der rote Punkt X startete bei s = 0 und t = 0, also genau in A.

Dann hast du mit den Reglern **Parameter s** und **Parameter t** den Punkt X bewegt. Die Anzeige nannte jedes Mal seine Koordinaten, zum Beispiel:

<table><tr><th>s</th><th>t</th><th>X</th></tr><tr><td>0</td><td>0</td><td>(0 | 0 | 2)</td></tr><tr><td>1</td><td>0</td><td>(2 | 0 | 1)</td></tr><tr><td>0</td><td>1</td><td>(0 | 2 | 1)</td></tr><tr><td>1</td><td>1</td><td>(2 | 2 | 0)</td></tr><tr><td>2</td><td>0</td><td>(4 | 0 | 0)</td></tr></table>

Mit s = 1 und t = 1 lag X auf dem blauen Punkt P(2 | 2 | 0). Danach solltest du vorhersagen, ob auch Q(4 | 0 | 0) zu E gehört, und hast es geprüft: s = 2 und t = 0 führen genau dorthin.

Zuletzt hast du **Spurpunkte zeigen** eingeschaltet. Es erschienen S₁(4 | 0 | 0), S₂(0 | 4 | 0), S₃(0 | 0 | 2) und ein violettes Dreieck, das sie verbindet. S₃ fällt mit A zusammen, und S₁ ist der Punkt Q. Dazu kam die Gleichung x₁ + x₂ + 2x₃ = 4, die alle Punkte von E erfüllen.`,
    zh: `一开始你看到平面 E 是一个半透明的面，上面有点 A(0 | 0 | 2) 和两支箭头：橙色的[[richtungsvektor]] u⃗ = (2 | 0 | −1)，绿色的 v⃗ = (0 | 2 | −1)。红点 X 从 s = 0、t = 0 出发，也就是正好在 A 处。

然后你用调节器**参数 s** 和**参数 t** 移动点 X。显示区每次都给出它的坐标，例如：

<table><tr><th>s</th><th>t</th><th>X</th></tr><tr><td>0</td><td>0</td><td>(0 | 0 | 2)</td></tr><tr><td>1</td><td>0</td><td>(2 | 0 | 1)</td></tr><tr><td>0</td><td>1</td><td>(0 | 2 | 1)</td></tr><tr><td>1</td><td>1</td><td>(2 | 2 | 0)</td></tr><tr><td>2</td><td>0</td><td>(4 | 0 | 0)</td></tr></table>

当 s = 1、t = 1 时，X 落在蓝色的点 P(2 | 2 | 0) 上。接着你先预测 Q(4 | 0 | 0) 是否也属于 E，然后做了检验：s = 2、t = 0 正好到达那里。

最后你打开了**显示与坐标轴的交点**。出现了 S₁(4 | 0 | 0)、S₂(0 | 4 | 0)、S₃(0 | 0 | 2)，以及连接它们的紫色三角形。S₃ 与 A 重合，S₁ 就是点 Q。同时你还看到了 E 上所有点都满足的方程 x₁ + x₂ + 2x₃ = 4。`,
    en: `At the start you saw the plane E as a see-through surface with the point A(0 | 0 | 2) and two arrows: in orange the [[richtungsvektor]] u⃗ = (2 | 0 | −1), in green v⃗ = (0 | 2 | −1). The red point X started at s = 0 and t = 0, so exactly at A.

Then you moved X with the controls **Parameter s** and **Parameter t**. The display gave its coordinates each time, for example:

<table><tr><th>s</th><th>t</th><th>X</th></tr><tr><td>0</td><td>0</td><td>(0 | 0 | 2)</td></tr><tr><td>1</td><td>0</td><td>(2 | 0 | 1)</td></tr><tr><td>0</td><td>1</td><td>(0 | 2 | 1)</td></tr><tr><td>1</td><td>1</td><td>(2 | 2 | 0)</td></tr><tr><td>2</td><td>0</td><td>(4 | 0 | 0)</td></tr></table>

With s = 1 and t = 1, X sat on the blue point P(2 | 2 | 0). Next you were asked to predict whether Q(4 | 0 | 0) belongs to E too, and you checked it: s = 2 and t = 0 lead exactly there.

Finally you switched on **Show axis intercepts**. S₁(4 | 0 | 0), S₂(0 | 4 | 0), S₃(0 | 0 | 2) appeared, with a violet triangle joining them. S₃ coincides with A, and S₁ is the point Q. You also met the equation x₁ + x₂ + 2x₃ = 4, which every point of E satisfies.`
  },
  why: {
    de: `**Warum zwei Richtungen?** Mit nur einem Parameter, x⃗ = OA⃗ + s · u⃗, läufst du auf einer Geraden hin und her. Erst die zweite Richtung v⃗ verschiebt diese ganze Gerade seitwärts, und dabei überstreicht sie eine Fläche. Das gelingt nur, wenn v⃗ kein Vielfaches von u⃗ ist. Wäre zum Beispiel v⃗ = 2 · u⃗, dann wäre s · u⃗ + t · v⃗ = (s + 2t) · u⃗, und du bliebest auf der Geraden.

Stell dir ein Stadtviertel mit geraden Straßen vor: „s Blöcke in die eine Richtung, t Blöcke in die andere“ beschreibt jede Stelle. Die Richtungen müssen nicht senkrecht zueinander sein, nur nicht parallel.

**Woher kommt die Koordinatenform?** Schreib die Parameterform für jede Koordinate einzeln auf:

x₁ = 2s    x₂ = 2t    x₃ = 2 − s − t

Aus den ersten beiden Zeilen folgt s = x₁ / 2 und t = x₂ / 2. Setzt du das in die dritte ein, bekommst du x₃ = 2 − x₁ / 2 − x₂ / 2. Mal 2 und umgestellt: **x₁ + x₂ + 2x₃ = 4**. Jeder Punkt von E erfüllt also diese Gleichung.

Gilt auch die Umkehrung? Ja: Erfüllt ein Punkt die Gleichung, dann wähle s = x₁ / 2 und t = x₂ / 2. Die ersten beiden Koordinaten stimmen sofort, und die dritte stimmt wegen der Gleichung. Parameterform und Gleichung beschreiben also **genau dieselbe** Punktmenge.

**Warum sind die Spurpunkte so bequem?** Auf der x₁-Achse sind x₂ und x₃ null. Von der Gleichung bleibt x₁ = 4 übrig. Auf der x₂-Achse bleibt x₂ = 4, auf der x₃-Achse 2x₃ = 4, also x₃ = 2. Drei Punkte, die nicht auf einer Geraden liegen, legen eine Ebene fest. Deshalb zeigt das Spurdreieck auf einen Blick, wie E im Raum liegt. Die Ebene selbst hört an den Dreiecksseiten nicht auf, sie ist unendlich groß.`,
    zh: `**为什么要两个方向？** 只有一个参数时，x⃗ = OA⃗ + s · u⃗，你只能在一条直线上来回走。第二个方向 v⃗ 把整条直线向旁边平移，扫出来的才是一个面。只有当 v⃗ 不是 u⃗ 的倍数时才能做到。比如 v⃗ = 2 · u⃗，那么 s · u⃗ + t · v⃗ = (s + 2t) · u⃗，你仍然停在直线上。

可以想象一个街道笔直的街区：“朝一个方向走 s 个街区，朝另一个方向走 t 个街区”就能说明任何一个位置。这两个方向不必互相垂直，只要不平行就行。

**坐标方程是怎么来的？** 把参数式按每个坐标分别写出来：

x₁ = 2s    x₂ = 2t    x₃ = 2 − s − t

由前两行得 s = x₁ / 2，t = x₂ / 2。代入第三行，得 x₃ = 2 − x₁ / 2 − x₂ / 2。两边乘以 2 再移项：**x₁ + x₂ + 2x₃ = 4**。所以 E 上的每个点都满足这个方程。

反过来也成立吗？成立：如果一个点满足这个方程，就取 s = x₁ / 2，t = x₂ / 2。前两个坐标立刻吻合，第三个坐标由方程保证吻合。所以参数式和方程描述的是**完全相同**的点集。

**与坐标轴的交点为什么这么方便？** 在 x₁ 轴上，x₂ 和 x₃ 都是零，方程只剩下 x₁ = 4。在 x₂ 轴上剩下 x₂ = 4，在 x₃ 轴上是 2x₃ = 4，即 x₃ = 2。不在同一条直线上的三个点确定一个平面。所以由交点组成的三角形能让人一眼看出 E 在空间中的位置。平面本身并不在三角形的边上终止，它是无限大的。`,
    en: `**Why two directions?** With only one parameter, x⃗ = OA⃗ + s · u⃗, you walk back and forth on a line. Only the second direction v⃗ shifts this whole line sideways, and in doing so it sweeps out a surface. That works only if v⃗ is not a multiple of u⃗. If for example v⃗ = 2 · u⃗, then s · u⃗ + t · v⃗ = (s + 2t) · u⃗, and you would stay on the line.

Picture a neighbourhood with straight streets: "s blocks one way, t blocks the other way" describes every spot. The two directions need not be at right angles, just not parallel.

**Where does the coordinate form come from?** Write the parametric form for each coordinate separately:

x₁ = 2s    x₂ = 2t    x₃ = 2 − s − t

The first two lines give s = x₁ / 2 and t = x₂ / 2. Put this into the third and you get x₃ = 2 − x₁ / 2 − x₂ / 2. Times 2 and rearranged: **x₁ + x₂ + 2x₃ = 4**. So every point of E satisfies this equation.

Does the converse hold too? Yes: if a point satisfies the equation, choose s = x₁ / 2 and t = x₂ / 2. The first two coordinates match at once, and the third matches because of the equation. So the parametric form and the equation describe **exactly the same** set of points.

**Why are the axis intercepts so handy?** On the x₁-axis x₂ and x₃ are zero. All that is left of the equation is x₁ = 4. On the x₂-axis x₂ = 4 remains, on the x₃-axis 2x₃ = 4, so x₃ = 2. Three points that are not on one line fix a plane. That is why the intercept triangle shows at a glance how E lies in space. The plane itself does not stop at the sides of the triangle; it is infinitely large.`
  },
  formula: {
    intro: {
      de: 'Dieselbe Ebene hat zwei Schreibweisen. Die erste **erzeugt** Punkte, die zweite **prüft** Punkte.',
      zh: '同一个平面有两种写法。第一种用来**生成**点，第二种用来**检验**点。',
      en: 'The same plane can be written in two ways. The first **produces** points, the second **tests** points.'
    },
    eq: 'x⃗ = OA⃗ + s · u⃗ + t · v⃗    a · x₁ + b · x₂ + c · x₃ = d',
    read: {
      de: 'x gleich O A plus s mal u plus t mal v. Und: a mal x eins plus b mal x zwei plus c mal x drei gleich d.',
      zh: 'x 等于向量 OA 加 s 乘 u 加 t 乘 v。以及：a 乘 x 一加 b 乘 x 二加 c 乘 x 三等于 d。',
      en: 'x equals O A plus s times u plus t times v. And: a times x one plus b times x two plus c times x three equals d.'
    },
    symbols: [
      ['OA⃗', { de: '[[ortsvektor|Ortsvektor]] des Punktes A, der in der Ebene liegt (Stützvektor)', zh: '平面上一点 A 的[[ortsvektor]]', en: '[[ortsvektor|position vector]] of the point A, which lies in the plane' }],
      ['u⃗, v⃗', { de: 'zwei nicht parallele Richtungsvektoren (beide nicht der Nullvektor)', zh: '两个不平行的方向向量（都不是零向量）', en: 'two direction vectors that are not parallel (neither is the zero vector)' }],
      ['s, t', { de: 'Parameter, beliebige reelle Zahlen', zh: '参数，可取任意实数', en: 'parameters, any real numbers' }],
      ['a, b, c, d', { de: 'feste Zahlen; a, b, c sind nicht alle null', zh: '固定的数；a、b、c 不全为零', en: 'fixed numbers; a, b, c are not all zero' }]
    ],
    example: {
      de: `**Punktprobe in der Parameterform:** Liegt R(2 | 2 | 1) in E? Aus 2s = 2 folgt s = 1, aus 2t = 2 folgt t = 1. Die dritte Zeile verlangt dann x₃ = 2 − 1 − 1 = 0. R hat aber x₃ = 1, also liegt R **nicht** in E.

**Mit der Gleichung** geht es schneller: 2 + 2 + 2 · 1 = 6, und 6 ist nicht 4.`,
      zh: `**用参数式检验点：** R(2 | 2 | 1) 在 E 上吗？由 2s = 2 得 s = 1，由 2t = 2 得 t = 1。这时第三行要求 x₃ = 2 − 1 − 1 = 0。但 R 的 x₃ = 1，所以 R **不在** E 上。

**用方程**更快：2 + 2 + 2 × 1 = 6，而 6 不等于 4。`,
      en: `**Point test in the parametric form:** does R(2 | 2 | 1) lie in E? From 2s = 2 we get s = 1, from 2t = 2 we get t = 1. The third line then demands x₃ = 2 − 1 − 1 = 0. But R has x₃ = 1, so R does **not** lie in E.

**With the equation** it is quicker: 2 + 2 + 2 · 1 = 6, and 6 is not 4.`
    },
    deeper: {
      de: 'Die Zahlen vor x₁, x₂, x₃ bilden den Vektor n⃗ = (1 | 1 | 2). Er steht senkrecht auf der Ebene und heißt [[normalenvektor]]. Nachprüfen kann man das mit dem [[skalarprodukt]]: n⃗ · u⃗ = 2 + 0 − 2 = 0 und n⃗ · v⃗ = 0 + 2 − 2 = 0.',
      zh: 'x₁、x₂、x₃ 前面的数组成向量 n⃗ = (1 | 1 | 2)。它垂直于平面，叫做[[normalenvektor]]。可以用[[skalarprodukt]]来验证：n⃗ · u⃗ = 2 + 0 − 2 = 0，n⃗ · v⃗ = 0 + 2 − 2 = 0。',
      en: 'The numbers in front of x₁, x₂, x₃ form the vector n⃗ = (1 | 1 | 2). It is perpendicular to the plane and is called a [[normalenvektor]]. You can check this with the [[skalarprodukt]]: n⃗ · u⃗ = 2 + 0 − 2 = 0 and n⃗ · v⃗ = 0 + 2 − 2 = 0.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Jede Ebene hat genau eine Parameterform.“', zh: '“每个平面只有一种参数式。”', en: '"Every plane has exactly one parametric form."' },
      fix: {
        de: 'Als Stützpunkt taugt jeder Punkt der Ebene, und auch die Richtungen kann man anders wählen. E geht zum Beispiel genauso vom Punkt (4 | 0 | 0) mit den Richtungen (−4 | 4 | 0) und (−4 | 0 | 2) aus. Die Ebene ist dieselbe, nur gehören zu einem Punkt dann andere Werte von s und t.',
        zh: '平面上的任何一点都可以作为起点，方向向量也可以另选。例如 E 同样可以从点 (4 | 0 | 0) 出发，用方向 (−4 | 4 | 0) 和 (−4 | 0 | 2) 来表示。平面还是同一个，只是同一个点对应的 s 和 t 的值变了。',
        en: 'Any point of the plane can serve as the starting point, and the directions can be chosen differently too. E can just as well start at (4 | 0 | 0) with the directions (−4 | 4 | 0) and (−4 | 0 | 2). The plane is the same; a given point just gets different values of s and t.'
      }
    },
    {
      claim: { de: '„Die Ebene ist nur so groß wie die Fläche oder das Dreieck im Bild.“', zh: '“平面只有图中那个面或三角形那么大。”', en: '"The plane is only as big as the surface or triangle in the picture."' },
      fix: {
        de: 'Das Bild zeigt nur einen Ausschnitt. s und t dürfen beliebig groß oder negativ sein. Mit s = 10 und t = 0 erhält man (20 | 0 | −8), weit außerhalb des Bildes, und doch gilt 20 + 0 + 2 · (−8) = 4.',
        zh: '图中只画出了一部分。s 和 t 可以任意大，也可以是负数。取 s = 10、t = 0 得到 (20 | 0 | −8)，远在画面之外，但仍然有 20 + 0 + 2 × (−8) = 4。',
        en: 'The picture shows only a section. s and t may be as large as you like, or negative. With s = 10 and t = 0 you get (20 | 0 | −8), far outside the picture, and still 20 + 0 + 2 · (−8) = 4.'
      }
    },
    {
      claim: { de: '„Bei x₁ + x₂ + 2x₃ = 4 liegt der dritte Spurpunkt bei (0 | 0 | 4).“', zh: '“对 x₁ + x₂ + 2x₃ = 4，第三个交点在 (0 | 0 | 4)。”', en: '"For x₁ + x₂ + 2x₃ = 4 the third intercept is at (0 | 0 | 4)."' },
      fix: {
        de: 'Vor x₃ steht eine 2. Auf der x₃-Achse bleibt 2x₃ = 4, also x₃ = 2. Probe mit (0 | 0 | 4): 2 · 4 = 8, nicht 4.',
        zh: 'x₃ 前面有系数 2。在 x₃ 轴上剩下 2x₃ = 4，所以 x₃ = 2。把 (0 | 0 | 4) 代入检验：2 × 4 = 8，不是 4。',
        en: 'There is a 2 in front of x₃. On the x₃-axis 2x₃ = 4 remains, so x₃ = 2. Test (0 | 0 | 4): 2 · 4 = 8, not 4.'
      }
    },
    {
      claim: { de: '„Jede Ebene hat drei verschiedene Spurpunkte.“', zh: '“每个平面都和坐标轴有三个不同的交点。”', en: '"Every plane has three different axis intercepts."' },
      fix: {
        de: 'Nein. Die Ebene x₃ = 2 liegt parallel zum Boden und trifft nur die x₃-Achse. Und eine Ebene durch den Ursprung wie x₁ + x₂ + 2x₃ = 0 schneidet alle drei Achsen im selben Punkt (0 | 0 | 0), sodass kein Spurdreieck entsteht.',
        zh: '不对。平面 x₃ = 2 与地面平行，只与 x₃ 轴相交。而过原点的平面，例如 x₁ + x₂ + 2x₃ = 0，与三条坐标轴都交于同一点 (0 | 0 | 0)，因此形不成三角形。',
        en: 'No. The plane x₃ = 2 is parallel to the floor and meets only the x₃-axis. And a plane through the origin such as x₁ + x₂ + 2x₃ = 0 cuts all three axes in the same point (0 | 0 | 0), so there is no intercept triangle.'
      }
    }
  ],
  life: {
    de: `**Dreibein:** Ein Fotostativ oder ein Hocker mit drei Beinen wackelt auf unebenem Boden nicht. Durch die drei Fußspitzen, die nicht in einer Reihe stehen, geht immer genau eine Ebene. Bei vier Beinen muss die vierte Spitze nicht in dieser Ebene liegen.

**Computergrafik:** 3D-Figuren in Spielen und Filmen sind oft aus vielen kleinen Dreiecken zusammengesetzt. Jedes Dreieck liegt in einer Ebene, beschrieben durch eine Ecke und zwei Kantenvektoren, genau wie A, u⃗ und v⃗.

**Bauen:** Eine schräge Dachfläche ist ein Stück einer Ebene. Mit ihrer Gleichung lässt sich zu jeder Stelle des Grundrisses die Höhe berechnen.

Die nächste Lektion, **Skalarprodukt und Winkel**, gibt dir das Werkzeug, um Winkel zu berechnen und zu prüfen, ob zwei Vektoren senkrecht aufeinander stehen.`,
    zh: `**三脚支撑：** 相机三脚架或三条腿的凳子在不平的地面上也不会摇晃。三个脚尖不在一条直线上时，经过它们的平面总是有且只有一个。如果有四条腿，第四个脚尖就不一定在这个平面里。

**计算机图形：** 游戏和电影里的 3D 角色常常由许多小三角形拼成。每个三角形都位于一个平面内，用一个顶点和两个边向量来描述，和 A、u⃗、v⃗ 完全一样。

**建筑：** 倾斜的屋面是平面的一部分。有了它的方程，就可以算出俯视图上每个位置对应的高度。

下一课**数量积与夹角**会给你一个工具，用来计算角度，并判断两个向量是否互相垂直。`,
    en: `**Three legs:** a camera tripod or a three-legged stool does not wobble on uneven ground. Through three foot tips that are not in a row there is always exactly one plane. With four legs, the fourth tip need not lie in that plane.

**Computer graphics:** 3D figures in games and films are often built from many small triangles. Each triangle lies in a plane, described by one corner and two edge vectors, just like A, u⃗ and v⃗.

**Building:** a sloping roof surface is a piece of a plane. With its equation you can work out the height above every spot of the floor plan.

The next lesson, **Dot product and angles**, gives you the tool for calculating angles and for testing whether two vectors are perpendicular.`
  },
  quiz: [
    {
      q: { de: 'E: x⃗ = (0 | 0 | 2) + s · (2 | 0 | −1) + t · (0 | 2 | −1). Welcher Punkt gehört zu s = −0,5 und t = 2?', zh: 'E: x⃗ = (0 | 0 | 2) + s · (2 | 0 | −1) + t · (0 | 2 | −1)。s = −0.5、t = 2 对应哪个点？', en: 'E: x⃗ = (0 | 0 | 2) + s · (2 | 0 | −1) + t · (0 | 2 | −1). Which point belongs to s = −0.5 and t = 2?' },
      options: [
        { de: '(−1 | 4 | 0,5)', zh: '(−1 | 4 | 0.5)', en: '(−1 | 4 | 0.5)' },
        { de: '(−1 | 4 | 1,5)', zh: '(−1 | 4 | 1.5)', en: '(−1 | 4 | 1.5)' },
        { de: '(1 | 4 | 0,5)', zh: '(1 | 4 | 0.5)', en: '(1 | 4 | 0.5)' }
      ],
      answer: 0,
      explain: { de: 'x₁ = 2 · (−0,5) = −1, x₂ = 2 · 2 = 4, x₃ = 2 + 0,5 − 2 = 0,5.', zh: 'x₁ = 2 × (−0.5) = −1，x₂ = 2 × 2 = 4，x₃ = 2 + 0.5 − 2 = 0.5。', en: 'x₁ = 2 · (−0.5) = −1, x₂ = 2 · 2 = 4, x₃ = 2 + 0.5 − 2 = 0.5.' }
    },
    {
      q: { de: 'In welchem Punkt trifft die Ebene 3x₁ + 2x₂ + x₃ = 6 die x₂-Achse?', zh: '平面 3x₁ + 2x₂ + x₃ = 6 与 x₂ 轴交于哪一点？', en: 'At which point does the plane 3x₁ + 2x₂ + x₃ = 6 meet the x₂-axis?' },
      options: [
        { de: '(0 | 3 | 0)', zh: '(0 | 3 | 0)', en: '(0 | 3 | 0)' },
        { de: '(0 | 2 | 0)', zh: '(0 | 2 | 0)', en: '(0 | 2 | 0)' },
        { de: '(0 | 6 | 0)', zh: '(0 | 6 | 0)', en: '(0 | 6 | 0)' }
      ],
      answer: 0,
      explain: { de: 'Auf der x₂-Achse ist x₁ = x₃ = 0: 2x₂ = 6, also x₂ = 3.', zh: '在 x₂ 轴上 x₁ = x₃ = 0：2x₂ = 6，所以 x₂ = 3。', en: 'On the x₂-axis x₁ = x₃ = 0: 2x₂ = 6, so x₂ = 3.' }
    },
    {
      q: { de: 'Mit u⃗ = (2 | 0 | −1) und welchem Vektor v⃗ entsteht **keine** Ebene?', zh: '与 u⃗ = (2 | 0 | −1) 搭配时，哪个向量 v⃗ **不能**确定平面？', en: 'With u⃗ = (2 | 0 | −1), which vector v⃗ does **not** give a plane?' },
      options: [
        { de: 'v⃗ = (−4 | 0 | 2)', zh: 'v⃗ = (−4 | 0 | 2)', en: 'v⃗ = (−4 | 0 | 2)' },
        { de: 'v⃗ = (0 | 2 | −1)', zh: 'v⃗ = (0 | 2 | −1)', en: 'v⃗ = (0 | 2 | −1)' },
        { de: 'v⃗ = (2 | 0 | 1)', zh: 'v⃗ = (2 | 0 | 1)', en: 'v⃗ = (2 | 0 | 1)' }
      ],
      answer: 0,
      explain: { de: '(−4 | 0 | 2) = −2 · u⃗. Die beiden Richtungen sind parallel, man bleibt auf einer Geraden. Die anderen Vektoren sind keine Vielfachen von u⃗.', zh: '(−4 | 0 | 2) = −2 · u⃗。两个方向平行，只能停留在一条直线上。另外两个向量都不是 u⃗ 的倍数。', en: '(−4 | 0 | 2) = −2 · u⃗. The two directions are parallel, so you stay on a line. The other vectors are not multiples of u⃗.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 0 + 0 + 2 * 2, note: 'd = x1+x2+2x3 at A; also intercepts S1, S2' },
    { v: 2, calc: () => 4 / 2, note: 'x3 intercept' },
    { v: 0, calc: () => 2 - 1 - 1, note: 'x3 for s = t = 1' },
    { v: 6, calc: () => 2 + 2 + 2 * 1, note: 'point test R(2|2|1)' },
    { v: 20, calc: () => 2 * 10, note: 'x1 at s = 10' },
    { v: -8, calc: () => 2 - 10, note: 'x3 at s = 10' },
    { v: 8, calc: () => 2 * 4, note: 'wrong intercept test' },
    { v: -1, calc: () => 2 * -0.5, note: 'quiz 1 x1' },
    { v: 0.5, calc: () => 2 + 0.5 - 2, note: 'quiz 1 x3' },
    { v: 3, calc: () => 6 / 2, note: 'quiz 2' },
    { v: 1.5, calc: () => 2 + 0.5 - 1, note: 'quiz 1 wrong option x3' }
  ]
});
