/* V-D06 · Wissen: Schatten und Parallelprojektion / 影子与平行投影 / Shadows and parallel projection */
Lab.deep({
  id: 'V-D06',
  lead: {
    de: 'Sonnenstrahlen sind praktisch parallel. Deshalb lässt sich ein [[schatten|Schatten]] berechnen: Man legt durch jeden Punkt eine Gerade mit demselben [[richtungsvektor|Richtungsvektor]] s⃗ und sucht, wo sie den Boden x₃ = 0 trifft. Diese Abbildung ist eine [[parallelprojektion|Parallelprojektion]].',
    zh: '太阳光线实际上是平行的。因此[[schatten]]可以计算出来：过每一个点作一条直线，它们的[[richtungsvektor]]都是同一个 s⃗，再求直线与地面 x₃ = 0 的交点。这种映射就是[[parallelprojektion]]。',
    en: 'Sun rays are practically parallel. That is why a [[schatten|shadow]] can be calculated: through every point you draw a line with the same [[richtungsvektor|direction vector]] s⃗ and look for where it meets the ground x₃ = 0. This map is a [[parallelprojektion|parallel projection]].'
  },
  seen: {
    de: `Zuerst stand ein Mast im Ursprung, mit der Spitze T(0 | 0 | 3), und die Sonne hatte die Richtung s⃗ = (1 | 1 | −1). Der Strahl durch T traf den Boden in T′(3 | 3 | 0). Die Anzeige nannte als Länge des Mastschattens 4,24.

Dann solltest du die Schattenspitze auf den blauen Punkt Z(2 | −1 | 0) bringen. Das gelang mit s⃗ = (2 | −1 | −3): Die Spitze liegt 3 hoch, jeder Schritt s⃗ geht 3 nach unten, also genügt genau ein Schritt. Der Schatten war jetzt 2,24 lang.

Am „Abend“ hast du nur s₃ von −3 auf −1 geändert. Nun brauchte der Strahl drei Schritte, die Schattenspitze lag bei (6 | −3 | 0), und der Schatten war 6,71 lang, also dreimal so lang wie vorher.

<table><tr><th>s⃗</th><th>t für T</th><th>T′</th><th>Länge</th></tr><tr><td>(1 | 1 | −1)</td><td>3</td><td>(3 | 3 | 0)</td><td>4,24</td></tr><tr><td>(2 | −1 | −3)</td><td>1</td><td>(2 | −1 | 0)</td><td>2,24</td></tr><tr><td>(2 | −1 | −1)</td><td>3</td><td>(6 | −3 | 0)</td><td>6,71</td></tr></table>

Zum Schluss stand ein Haus da. Seine Firstkante läuft von F₁(0 | −1 | 3) nach F₂(0 | 1 | 3). Bei s⃗ = (0 | 1 | −2) lagen die Schattenpunkte bei F₁′(0 | 0,5 | 0) und F₂′(0 | 2,5 | 0). Um den Schatten der Firstkante auf die blaue Linie x₁ = 3 zu legen, brauchte man s₁ = |s₃|. Mit s⃗ = (1 | 0 | −1) erhält man zum Beispiel F₁′(3 | −1 | 0) und F₂′(3 | 1 | 0).`,
    zh: `一开始，原点处立着一根旗杆，顶端是 T(0 | 0 | 3)，太阳光的方向是 s⃗ = (1 | 1 | −1)。经过 T 的光线射到地面上的 T′(3 | 3 | 0)。读数给出旗杆影子的长度是 4.24。

接着你要把影子的顶端移到蓝色的点 Z(2 | −1 | 0) 上。用 s⃗ = (2 | −1 | −3) 就能做到：顶端高 3，每走一步 s⃗ 下降 3，所以正好一步就够了。这时影子长 2.24。

到了“傍晚”，你只把 s₃ 从 −3 改成 −1。现在光线要走三步，影子顶端在 (6 | −3 | 0)，影子长 6.71，是原来的三倍。

<table><tr><th>s⃗</th><th>T 的 t</th><th>T′</th><th>长度</th></tr><tr><td>(1 | 1 | −1)</td><td>3</td><td>(3 | 3 | 0)</td><td>4.24</td></tr><tr><td>(2 | −1 | −3)</td><td>1</td><td>(2 | −1 | 0)</td><td>2.24</td></tr><tr><td>(2 | −1 | −1)</td><td>3</td><td>(6 | −3 | 0)</td><td>6.71</td></tr></table>

最后出现了一座房子。它的屋脊从 F₁(0 | −1 | 3) 到 F₂(0 | 1 | 3)。当 s⃗ = (0 | 1 | −2) 时，影子点是 F₁′(0 | 0.5 | 0) 和 F₂′(0 | 2.5 | 0)。要让屋脊的影子落在蓝色直线 x₁ = 3 上，需要 s₁ = |s₃|。例如用 s⃗ = (1 | 0 | −1)，得到 F₁′(3 | −1 | 0) 和 F₂′(3 | 1 | 0)。`,
    en: `At first a pole stood at the origin, with its tip at T(0 | 0 | 3), and the sun had the direction s⃗ = (1 | 1 | −1). The ray through T met the ground at T′(3 | 3 | 0). The readout gave the length of the pole's shadow as 4.24.

Then you had to move the tip of the shadow onto the blue point Z(2 | −1 | 0). This worked with s⃗ = (2 | −1 | −3): the tip is 3 high and each step s⃗ goes 3 down, so exactly one step is enough. The shadow was now 2.24 long.

In the "evening" you changed only s₃ from −3 to −1. Now the ray needed three steps, the tip of the shadow was at (6 | −3 | 0), and the shadow was 6.71 long, three times as long as before.

<table><tr><th>s⃗</th><th>t for T</th><th>T′</th><th>length</th></tr><tr><td>(1 | 1 | −1)</td><td>3</td><td>(3 | 3 | 0)</td><td>4.24</td></tr><tr><td>(2 | −1 | −3)</td><td>1</td><td>(2 | −1 | 0)</td><td>2.24</td></tr><tr><td>(2 | −1 | −1)</td><td>3</td><td>(6 | −3 | 0)</td><td>6.71</td></tr></table>

Finally there was a house. Its ridge runs from F₁(0 | −1 | 3) to F₂(0 | 1 | 3). With s⃗ = (0 | 1 | −2) the shadow points were F₁′(0 | 0.5 | 0) and F₂′(0 | 2.5 | 0). To put the shadow of the ridge onto the blue line x₁ = 3 you needed s₁ = |s₃|. With s⃗ = (1 | 0 | −1), for example, you get F₁′(3 | −1 | 0) and F₂′(3 | 1 | 0).`
  },
  why: {
    de: `**Warum eine Gerade?** Licht breitet sich in Luft praktisch geradlinig aus. Der Strahl, der den Punkt P trifft, liefe ohne dieses Hindernis von P aus in Richtung s⃗ weiter. Seine Punkte sind x⃗ = P + t · s⃗ mit t ≥ 0. Dort, wo er auf den Boden trifft, fehlt das Licht: Das ist der Schattenpunkt P′.

**Warum t = −p₃ / s₃?** Der Boden ist die x₁x₂-[[ebene|Ebene]]. Alle seine Punkte, und nur diese, haben x₃ = 0. Man muss also nur die dritte Zeile der Geradengleichung null setzen: p₃ + t · s₃ = 0. Wegen s₃ < 0 ist das eindeutig lösbar, und für p₃ ≥ 0 ist t ≥ 0. Der Schatten liegt also wirklich „hinter“ dem Punkt.

**Warum genügen die Ecken?** Ein Punkt der Strecke von A nach B ist P = A + λ · (B − A) mit 0 ≤ λ ≤ 1. In P′ = P − (p₃ / s₃) · s⃗ kommen die Koordinaten von P nur in der ersten Potenz vor. Setzt man P ein und sortiert, so ergibt sich

<span class="formula">P′ = A′ + λ · (B′ − A′)</span>

Der Schatten einer Strecke ist also wieder eine Strecke (oder ein einziger Punkt, wenn sie in Richtung s⃗ zeigt). Der Mittelpunkt bleibt Mittelpunkt.

Außerdem hängt der Verbindungsvektor B′ − A′ nur von B − A und s⃗ ab, nicht von der Lage der Strecke. Deshalb haben parallele, gleich lange Kanten auch parallele, gleich lange Schatten, falls sie nicht zu Punkten werden. Eine waagrechte Strecke behält auf dem Boden sogar Länge und Richtung: Der Schatten der Firstkante ist immer 2 lang. Darum blieb er beim Haus immer parallel zur blauen Linie: Mit s₁ = |s₃| liegt er auf ihr, und s₂ verschiebt ihn nur entlang der Linie.

Beim Haus genügt es deshalb, die Ecken zu projizieren. Weil das Haus ein konvexer Körper ist (es hat keine Einbuchtungen), ist sein Bodenschatten das kleinste konvexe Vieleck, das alle Eckenschatten enthält.

**Warum länger bei flachen Strahlen?** Mit jedem Schritt s⃗ sinkt der Strahl um |s₃| und wandert gleichzeitig um √(s₁² + s₂²) zur Seite. Bleiben s₁ und s₂ gleich und wird |s₃| ein Drittel so groß, so braucht man dreimal so viele Schritte. Jeder führt gleich weit zur Seite, also wird der Mastschatten dreimal so lang. Genau das hast du am Abend gesehen.

**Vergleich:** Stell dir lauter parallele, schräg gehaltene Stricknadeln vor, eine durch jede Ecke. Wo sie in die Tischplatte stechen, liegen die Schattenecken.`,
    zh: `**为什么是直线？** 光在空气中几乎沿直线传播。射到点 P 的那条光线，如果没有被挡住，就会从 P 出发沿方向 s⃗ 继续前进。它上面的点是 x⃗ = P + t · s⃗，t ≥ 0。它射到地面的地方缺了这束光：这就是影子点 P′。

**为什么 t = −p₃ / s₃？** 地面是 x₁x₂ [[ebene]]。它的所有点（而且只有这些点）满足 x₃ = 0。所以只要让直线方程的第三行等于零：p₃ + t · s₃ = 0。因为 s₃ < 0，方程有唯一解，并且当 p₃ ≥ 0 时 t ≥ 0。所以影子确实在点的“后面”。

**为什么只算顶点就够了？** 从 A 到 B 的线段上的点是 P = A + λ · (B − A)，0 ≤ λ ≤ 1。在 P′ = P − (p₃ / s₃) · s⃗ 中，P 的坐标只以一次方出现。代入 P 并整理，得到

<span class="formula">P′ = A′ + λ · (B′ − A′)</span>

所以线段的影子仍然是线段（如果线段沿着 s⃗ 方向，则是一个点）。中点仍然对应中点。

此外，连接向量 B′ − A′ 只取决于 B − A 和 s⃗，与线段的位置无关。因此平行且等长的棱，影子也平行且等长（只要影子没有缩成点）。水平线段在地面上甚至保持长度和方向不变：屋脊的影子长度总是 2。所以在房子的任务里，它总是平行于蓝色直线：当 s₁ = |s₃| 时它落在这条线上，而 s₂ 只让它沿着这条线移动。

因此对房子来说，投影各个顶点就够了。因为房子是一个凸的几何体（没有凹进去的地方），它在地面上的影子就是包含所有顶点影子的最小凸多边形。

**为什么光线越平影子越长？** 每走一步 s⃗，光线下降 |s₃|，同时在水平方向移动 √(s₁² + s₂²)。如果 s₁、s₂ 不变而 |s₃| 变为三分之一，就需要三倍的步数。每一步水平移动的距离相同，所以旗杆的影子变为三倍长。这正是你在傍晚看到的现象。

**打个比方：** 想象一些互相平行、斜着拿的毛衣针，每个顶点穿一根。它们扎到桌面的地方，就是影子的顶点。`,
    en: `**Why a line?** In air, light travels practically in straight lines. Without this obstacle, the ray that hits the point P would continue from P in the direction s⃗. Its points are x⃗ = P + t · s⃗ with t ≥ 0. Where it hits the ground this light is missing: that is the shadow point P′.

**Why t = −p₃ / s₃?** The ground is the x₁x₂-[[ebene|plane]]. All its points, and only these, have x₃ = 0. So you only have to set the third row of the line equation to zero: p₃ + t · s₃ = 0. Since s₃ < 0 this has exactly one solution, and for p₃ ≥ 0 we get t ≥ 0. So the shadow really lies "behind" the point.

**Why are the corners enough?** A point of the segment from A to B is P = A + λ · (B − A) with 0 ≤ λ ≤ 1. In P′ = P − (p₃ / s₃) · s⃗ the coordinates of P appear only to the first power. Insert P and rearrange, and you get

<span class="formula">P′ = A′ + λ · (B′ − A′)</span>

So the shadow of a segment is again a segment (or a single point if the segment points in the direction s⃗). The midpoint stays the midpoint.

Moreover, the connecting vector B′ − A′ depends only on B − A and s⃗, not on where the segment is. So parallel edges of equal length also have parallel shadows of equal length, unless they shrink to points. A horizontal segment even keeps its length and direction on the ground: the shadow of the ridge is always 2 long. That is why, with the house, it always stayed parallel to the blue line: with s₁ = |s₃| it lies on that line, and s₂ only shifts it along the line.

For the house it is therefore enough to project the corners. Because the house is a convex solid (it has no dents), its shadow on the ground is the smallest convex polygon containing all the corner shadows.

**Why longer with flat rays?** With each step s⃗ the ray sinks by |s₃| and at the same time moves √(s₁² + s₂²) sideways. If s₁ and s₂ stay the same and |s₃| becomes a third as large, you need three times as many steps. Each one goes equally far sideways, so the pole's shadow becomes three times as long. That is exactly what you saw in the evening.

**Comparison:** picture parallel knitting needles held at a slant, one through each corner. Where they prick the table top are the corners of the shadow.`
  },
  formula: {
    intro: {
      de: 'Für einen Punkt P(p₁ | p₂ | p₃) mit p₃ ≥ 0, den waagrechten Boden x₃ = 0 und parallele Strahlen mit s₃ < 0 rechnet man in zwei Schritten: erst t, dann den Schattenpunkt.',
      zh: '对于 p₃ ≥ 0 的点 P(p₁ | p₂ | p₃)、水平地面 x₃ = 0 和 s₃ < 0 的平行光线，分两步计算：先求 t，再求影子点。',
      en: 'For a point P(p₁ | p₂ | p₃) with p₃ ≥ 0, the horizontal ground x₃ = 0 and parallel rays with s₃ < 0 you calculate in two steps: first t, then the shadow point.'
    },
    eq: 't = −p₃ / s₃    P′ = P + t · s⃗',
    read: {
      de: 't gleich minus p drei durch s drei. P Strich gleich P plus t mal s.',
      zh: 't 等于负的 p 三除以 s 三。P 撇等于 P 加 t 乘 s。',
      en: 't equals minus p three over s three. P prime equals P plus t times s.'
    },
    symbols: [
      ['P, P′', { de: 'Punkt und sein Schattenpunkt auf dem Boden', zh: '点和它在地面上的影子点', en: 'point and its shadow point on the ground' }],
      ['s⃗', { de: 'Richtung der Sonnenstrahlen, s₃ < 0', zh: '太阳光线的方向，s₃ < 0', en: 'direction of the sun rays, s₃ < 0' }],
      ['t', { de: 'Anzahl der „Schritte“ s⃗ bis zum Boden (ohne Einheit, muss nicht ganzzahlig sein)', zh: '到达地面所需的 s⃗ “步数”（无单位，不一定是整数）', en: 'number of "steps" s⃗ down to the ground (no unit, need not be a whole number)' }]
    ],
    example: {
      de: `Abendsonne aus dem Experiment: s⃗ = (2 | −1 | −1), T(0 | 0 | 3).

t = −3 / (−1) = 3

T′ = (0 | 0 | 3) + 3 · (2 | −1 | −1) = **(6 | −3 | 0)**

Länge des Mastschattens: √(6² + (−3)²) = √45 ≈ **6,71**`,
      zh: `实验中的傍晚太阳：s⃗ = (2 | −1 | −1)，T(0 | 0 | 3)。

t = −3 / (−1) = 3

T′ = (0 | 0 | 3) + 3 · (2 | −1 | −1) = **(6 | −3 | 0)**

旗杆影子的长度：√(6² + (−3)²) = √45 ≈ **6.71**`,
      en: `The evening sun from the experiment: s⃗ = (2 | −1 | −1), T(0 | 0 | 3).

t = −3 / (−1) = 3

T′ = (0 | 0 | 3) + 3 · (2 | −1 | −1) = **(6 | −3 | 0)**

Length of the pole's shadow: √(6² + (−3)²) = √45 ≈ **6.71**`
    },
    deeper: {
      de: 'Für einen senkrechten Mast der Höhe h gilt L = h · √(s₁² + s₂²) / |s₃|. Für den Höhenwinkel α der Sonne gilt, falls s₁ und s₂ nicht beide null sind, tan α = |s₃| / √(s₁² + s₂²), also L = h / tan α. Bei s⃗ = (2 | −1 | −3) ist α ≈ 53,3°, bei s⃗ = (2 | −1 | −1) nur noch α ≈ 24,1°.',
      zh: '高为 h 的竖直旗杆，影长 L = h · √(s₁² + s₂²) / |s₃|。当 s₁、s₂ 不同时为零时，太阳高度角 α 满足 tan α = |s₃| / √(s₁² + s₂²)，所以 L = h / tan α。s⃗ = (2 | −1 | −3) 时 α ≈ 53.3°，s⃗ = (2 | −1 | −1) 时只有 α ≈ 24.1°。',
      en: 'For a vertical pole of height h we have L = h · √(s₁² + s₂²) / |s₃|. If s₁ and s₂ are not both zero, the elevation angle α of the sun satisfies tan α = |s₃| / √(s₁² + s₂²), so L = h / tan α. For s⃗ = (2 | −1 | −3), α ≈ 53.3°; for s⃗ = (2 | −1 | −1) it is only α ≈ 24.1°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je kleiner |s₃|, desto länger der Schatten, egal wie s₁ und s₂ sind.“', zh: '“|s₃| 越小影子越长，和 s₁、s₂ 无关。”', en: '"The smaller |s₃|, the longer the shadow, whatever s₁ and s₂ are."' },
      fix: {
        de: 'Das gilt nur, wenn s₁ und s₂ gleich bleiben (und nicht beide null sind). Es kommt auf das Verhältnis an: (1 | 0 | −1) und (2 | 0 | −2) sind verschiedene Vektoren, aber dieselbe Richtung, und geben denselben Schatten.',
        zh: '只有当 s₁、s₂ 保持不变（且不同时为零）时才成立。关键在于比值：(1 | 0 | −1) 和 (2 | 0 | −2) 是不同的向量，但方向相同，得到的影子也相同。',
        en: 'That holds only if s₁ and s₂ stay the same (and are not both zero). What counts is the ratio: (1 | 0 | −1) and (2 | 0 | −2) are different vectors but the same direction, and give the same shadow.'
      }
    },
    {
      claim: { de: '„Den Schattenpunkt bekommt man, indem man bei P einfach x₃ = 0 setzt.“', zh: '“只要把 P 的 x₃ 改成 0，就得到影子点。”', en: '"You get the shadow point by simply setting x₃ = 0 in P."' },
      fix: {
        de: 'Das gilt nur bei senkrecht von oben kommendem Licht, also s₁ = s₂ = 0. Bei schrägen Strahlen ändern sich auch x₁ und x₂, nämlich um t · s₁ und t · s₂.',
        zh: '只有当光线竖直向下，即 s₁ = s₂ = 0 时才对。光线倾斜时，x₁ 和 x₂ 也会改变，分别增加 t · s₁ 和 t · s₂。',
        en: 'That is only true for light coming straight down, that is s₁ = s₂ = 0. With slanted rays x₁ and x₂ change too, by t · s₁ and t · s₂.'
      }
    },
    {
      claim: { de: '„Mit derselben Rechnung geht auch der Schatten unter einer Zimmerlampe.“', zh: '“房间里电灯下的影子也可以用同样的算法。”', en: '"The same calculation also works for the shadow under a room lamp."' },
      fix: {
        de: 'Nein. Von einer nahen, kleinen Lampe laufen die Strahlen auseinander, ihre Richtung hängt vom Punkt ab. Man nimmt dann die Gerade durch den Lampenpunkt L und den Punkt P. Das heißt Zentralprojektion.',
        zh: '不行。近处的小灯发出的光线是发散的，光线方向因点而异。这时要用经过灯所在点 L 和点 P 的直线。这叫作中心投影。',
        en: 'No. The rays from a small nearby lamp spread out, so the direction depends on the point. You then take the line through the lamp point L and the point P. This is called central projection.'
      }
    },
    {
      claim: { de: '„Man darf die Schatten aller Ecken in beliebiger Reihenfolge verbinden.“', zh: '“所有顶点的影子可以按任意顺序连起来。”', en: '"You may join the shadows of all corners in any order."' },
      fix: {
        de: 'Nein. Manche Eckenschatten liegen im Inneren der Schattenfläche oder auf ihrem Rand zwischen anderen. Der Rand ist der äußere „Gummiring“ um alle Punkte.',
        zh: '不行。有些顶点的影子落在影子区域内部，或落在边界上两个点之间。边界是套在所有点外面的那根“橡皮筋”。',
        en: 'No. Some corner shadows lie inside the shadow area, or on its edge between others. The boundary is the outer "rubber band" around all the points.'
      }
    }
  ],
  life: {
    de: `**Bauen und Planen:** Architekturprogramme berechnen mit parallelen Sonnenstrahlen, wann ein neues Gebäude Nachbarfenster oder Solarmodule verschattet. Die Sonnenrichtung ändert sich dabei mit Tageszeit und Jahreszeit.

**Computergrafik:** Für Sonnenlicht verwenden viele 3D-Programme ein „gerichtetes Licht“ mit nur einer Richtung für die ganze Szene.

**Technisches Zeichnen:** Schrägbilder, wie du sie von Würfeln im Heft kennst, sind Parallelprojektionen auf eine Zeichenebene: Parallele Kanten bleiben parallel.

Im nächsten Thema, **Ein Lichtstrahl trifft eine Ebene**, trifft der Strahl nicht mehr nur den Boden, sondern auch schräge Ebenen.`,
    zh: `**建筑与规划：** 建筑软件利用平行的太阳光线，计算新建筑什么时候会遮挡邻居的窗户或太阳能板。太阳光的方向随一天中的时刻和季节而变化。

**计算机图形学：** 对于太阳光，许多 3D 软件使用“平行光”，整个场景只用一个方向。

**工程制图：** 你在练习本上画立方体用的斜二测这类直观图，就是向绘图平面所作的平行投影：平行的棱画出来仍然平行。

在下一个主题**光线射向平面**里，光线射到的不再只是地面，还有倾斜的平面。`,
    en: `**Building and planning:** architecture software uses parallel sun rays to work out when a new building will shade neighbouring windows or solar panels. The sun's direction changes with the time of day and the season.

**Computer graphics:** for sunlight many 3D programs use a "directional light" with just one direction for the whole scene.

**Technical drawing:** oblique pictures, like the cubes you draw in your exercise book, are parallel projections onto a drawing plane: parallel edges stay parallel.

In the next topic, **A light ray hits a plane**, the ray no longer meets only the ground but also tilted planes.`
  },
  quiz: [
    {
      q: { de: 'Parallele Sonnenstrahlen haben die Richtung s⃗ = (1 | −1 | −2). Wo liegt der Schatten von P(1 | 2 | 6) auf dem Boden x₃ = 0?', zh: '平行太阳光线的方向是 s⃗ = (1 | −1 | −2)。P(1 | 2 | 6) 在地面 x₃ = 0 上的影子在哪里？', en: 'Parallel sun rays have the direction s⃗ = (1 | −1 | −2). Where is the shadow of P(1 | 2 | 6) on the ground x₃ = 0?' },
      options: [
        { de: '(4 | −1 | 0)', zh: '(4 | −1 | 0)', en: '(4 | −1 | 0)' },
        { de: '(−2 | 5 | 0)', zh: '(−2 | 5 | 0)', en: '(−2 | 5 | 0)' },
        { de: '(1 | 2 | 0)', zh: '(1 | 2 | 0)', en: '(1 | 2 | 0)' }
      ],
      answer: 0,
      explain: { de: 't = −6 / (−2) = 3, also P′ = (1 | 2 | 6) + 3 · (1 | −1 | −2) = (4 | −1 | 0).', zh: 't = −6 / (−2) = 3，所以 P′ = (1 | 2 | 6) + 3 · (1 | −1 | −2) = (4 | −1 | 0)。', en: 't = −6 / (−2) = 3, so P′ = (1 | 2 | 6) + 3 · (1 | −1 | −2) = (4 | −1 | 0).' }
    },
    {
      q: { de: 'Ein gerader Stab der Länge 2 wird waagrecht über dem waagrechten Boden gehalten. Die Sonnenstrahlen sind parallel und kommen schräg von oben. Wie lang ist sein Schatten auf dem Boden?', zh: '一根长 2 的直杆水平地举在水平地面上方。太阳光线平行，从斜上方照来。它在地面上的影子多长？', en: 'A straight rod of length 2 is held horizontally above the horizontal ground. The sun rays are parallel and come from above at a slant. How long is its shadow on the ground?' },
      options: [
        { de: 'Genau 2, bei jeder solchen Sonnenrichtung.', zh: '正好是 2，任何这样的太阳方向都如此。', en: 'Exactly 2, for every such sun direction.' },
        { de: 'Umso länger, je tiefer die Sonne steht.', zh: '太阳越低，影子越长。', en: 'The lower the sun, the longer.' },
        { de: 'Umso länger, je höher der Stab gehalten wird.', zh: '杆举得越高，影子越长。', en: 'The higher the rod is held, the longer.' }
      ],
      answer: 0,
      explain: { de: 'Beide Enden liegen gleich hoch, haben also dasselbe t und werden um denselben Vektor t · s⃗ verschoben. Länge und Richtung bleiben erhalten; nur die Lage des Schattens ändert sich.', zh: '两端高度相同，所以 t 相同，平移的向量 t · s⃗ 也相同。长度和方向保持不变，只有影子的位置改变。', en: 'Both ends are equally high, so they have the same t and are moved by the same vector t · s⃗. Length and direction are kept; only the position of the shadow changes.' }
    },
    {
      q: { de: 'Die Endpunkte einer Strecke werfen bei parallelem Licht Schatten in A′(1 | 1 | 0) und B′(5 | 3 | 0). Wo liegt der Schatten des Mittelpunkts der Strecke?', zh: '在平行光下，一条线段两个端点的影子在 A′(1 | 1 | 0) 和 B′(5 | 3 | 0)。线段中点的影子在哪里？', en: 'In parallel light the end points of a segment cast shadows at A′(1 | 1 | 0) and B′(5 | 3 | 0). Where is the shadow of the midpoint of the segment?' },
      options: [
        { de: '(3 | 2 | 0)', zh: '(3 | 2 | 0)', en: '(3 | 2 | 0)' },
        { de: '(2 | 1 | 0)', zh: '(2 | 1 | 0)', en: '(2 | 1 | 0)' },
        { de: '(6 | 4 | 0)', zh: '(6 | 4 | 0)', en: '(6 | 4 | 0)' }
      ],
      answer: 0,
      explain: { de: 'Die Parallelprojektion erhält Mittelpunkte: ½ · (A′ + B′) = (3 | 2 | 0).', zh: '平行投影保持中点：½ · (A′ + B′) = (3 | 2 | 0)。', en: 'Parallel projection preserves midpoints: ½ · (A′ + B′) = (3 | 2 | 0).' }
    }
  ],
  ledger: [
    { v: 4.24, calc: () => Math.hypot(3, 3), note: 'pole shadow s=(1,1,-1)' },
    { v: 2.24, calc: () => Math.hypot(2, -1), note: 'pole shadow s=(2,-1,-3)' },
    { v: 6.71, calc: () => Math.hypot(6, -3), note: 'pole shadow s=(2,-1,-1)' },
    { v: 0.5, calc: () => -1 + 1.5 * 1, note: "F1' x2, s=(0,1,-2)" },
    { v: 2.5, calc: () => 1 + 1.5 * 1, note: "F2' x2" },
    { v: 45, calc: () => 6 * 6 + 3 * 3, note: 'squared length' },
    { v: 53.3, calc: () => Math.atan(3 / Math.hypot(2, 1)) * 180 / Math.PI, note: 'elevation s=(2,-1,-3)' },
    { v: 24.1, calc: () => Math.atan(1 / Math.hypot(2, 1)) * 180 / Math.PI, note: 'elevation s=(2,-1,-1)' }
  ]
});
