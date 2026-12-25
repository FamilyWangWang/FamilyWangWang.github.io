/* V-D12 · Wissen: Zentralprojektion: Schatten einer Lampe / 中心投影：灯光下的影子 / Central projection: shadows of a lamp */
Lab.deep({
  id: 'V-D12',
  lead: {
    de: 'Bei einer Lampe gehen alle Lichtstrahlen von **einem Punkt** L aus: Das ist eine [[zentralprojektion]]. Den Schatten P\' eines Punktes P auf dem Boden x₃ = 0 findest du, indem du die [[gerade_v|Gerade]] durch L und P mit dem Boden schneidest.',
    zh: '灯光的所有光线都从**同一个点** L 出发：这就是[[zentralprojektion]]。要找点 P 在地面 x₃ = 0 上的影子 P\'，就让过 L 和 P 的[[gerade_v|直线]]与地面相交。',
    en: 'With a lamp, all light rays start from **one point** L: this is a [[zentralprojektion]]. You find the shadow P\' of a point P on the ground x₃ = 0 by intersecting the [[gerade_v|line]] through L and P with the ground.'
  },
  seen: {
    de: `Zuerst stand die Lampe bei L(0 | 0 | 4) und der Mast reichte von F(1 | 1 | 0) bis T(1 | 1 | 2). Das Labor hat t = 2 und die Schattenspitze T\'(2 | 2 | 0) angezeigt. Beim Schieben auf l₃ = 6 wurde der Schatten halb so lang. Mit l₁ = l₂ = 0 gilt für den Mast:

<table><tr><th>l₃</th><th>t</th><th>T\'</th></tr><tr><td>3</td><td>3</td><td>(3 | 3 | 0)</td></tr><tr><td>4</td><td>2</td><td>(2 | 2 | 0)</td></tr><tr><td>5</td><td>1,67</td><td>(1,67 | 1,67 | 0)</td></tr><tr><td>6</td><td>1,5</td><td>(1,5 | 1,5 | 0)</td></tr></table>

Dann sollte die Schattenspitze auf den blauen Punkt Z(3 | 1 | 0) fallen. Dafür gibt es mehrere Lampenorte, zum Beispiel L(0 | 1 | 3), L(−1 | 1 | 4) und L(−2 | 1 | 5).

Bei **zwei Masten** an den Stellen (1 | −1) und (1 | 1) lagen die Schattenspitzen bei T₁\'(2 | −2 | 0) und T₂\'(2 | 2 | 0). Die Fußpunkte der Masten sind 2 Einheiten voneinander entfernt, die Schattenspitzen 4 Einheiten: Die Schatten laufen auseinander.

Schließlich schwebte eine quadratische **Platte** mit Seitenlänge 2 in der Höhe 2. Bei l₃ = 4 war ihr Schatten ein Quadrat mit Seitenlänge 4, bei l₃ = 3 eines mit Seitenlänge 6.`,
    zh: `一开始灯在 L(0 | 0 | 4)，旗杆从 F(1 | 1 | 0) 立到 T(1 | 1 | 2)。实验室显示 t = 2，影子顶端是 T\'(2 | 2 | 0)。把灯移到 l₃ = 6，影子就变成原来的一半长。当 l₁ = l₂ = 0 时，这根旗杆的数据是：

<table><tr><th>l₃</th><th>t</th><th>T\'</th></tr><tr><td>3</td><td>3</td><td>(3 | 3 | 0)</td></tr><tr><td>4</td><td>2</td><td>(2 | 2 | 0)</td></tr><tr><td>5</td><td>1.67</td><td>(1.67 | 1.67 | 0)</td></tr><tr><td>6</td><td>1.5</td><td>(1.5 | 1.5 | 0)</td></tr></table>

接着要让影子顶端落在蓝色点 Z(3 | 1 | 0) 上。灯可以放在好几个位置，例如 L(0 | 1 | 3)、L(−1 | 1 | 4) 和 L(−2 | 1 | 5)。

换成立在 (1 | −1) 和 (1 | 1) 处的**两根旗杆**后，影子顶端在 T₁\'(2 | −2 | 0) 和 T₂\'(2 | 2 | 0)。两根旗杆的底端相距 2 个单位，影子顶端相距 4 个单位：两条影子向外张开。

最后是一块边长为 2 的正方形**平板**，悬在高度 2 处。l₃ = 4 时它的影子是边长 4 的正方形，l₃ = 3 时边长是 6。`,
    en: `At first the lamp was at L(0 | 0 | 4) and the pole reached from F(1 | 1 | 0) to T(1 | 1 | 2). The lab showed t = 2 and the shadow tip T\'(2 | 2 | 0). Moving the lamp to l₃ = 6 made the shadow half as long. With l₁ = l₂ = 0, the pole gives:

<table><tr><th>l₃</th><th>t</th><th>T\'</th></tr><tr><td>3</td><td>3</td><td>(3 | 3 | 0)</td></tr><tr><td>4</td><td>2</td><td>(2 | 2 | 0)</td></tr><tr><td>5</td><td>1.67</td><td>(1.67 | 1.67 | 0)</td></tr><tr><td>6</td><td>1.5</td><td>(1.5 | 1.5 | 0)</td></tr></table>

Next the shadow tip had to fall on the blue point Z(3 | 1 | 0). Several lamp positions do this, for example L(0 | 1 | 3), L(−1 | 1 | 4) and L(−2 | 1 | 5).

With **two poles** standing at (1 | −1) and (1 | 1), the shadow tips were at T₁\'(2 | −2 | 0) and T₂\'(2 | 2 | 0). The feet of the poles are 2 units apart, the shadow tips 4 units: the shadows spread apart.

Finally a square **plate** with side 2 floated at height 2. For l₃ = 4 its shadow was a square with side 4, for l₃ = 3 one with side 6.`
  },
  why: {
    de: `**Der Faktor t.** Ein Lichtstrahl läuft geradlinig von L durch P weiter. Alle Punkte auf ihm haben die Form x⃗ = l⃗ + t · (p⃗ − l⃗). Bei t = 0 bist du in L, bei t = 1 in P. Der Boden verlangt x₃ = 0, also l₃ + t · (p₃ − l₃) = 0 und damit t = l₃ / (l₃ − p₃). Liegt P zwischen Boden und Lampenhöhe (0 < p₃ < l₃), ist t > 1: Der Schattenpunkt liegt hinter P. Du kannst das auch mit dem [[strahlensatz]] sehen: Von L bis P sinkt der Strahl um l₃ − p₃, von L bis zum Boden um l₃. Deshalb verhält sich die Strecke LP\' zur Strecke LP wie l₃ zu l₃ − p₃, und genau dieses Verhältnis ist t.

**Der Schatten eines Mastes.** Der Punkt A(l₁ | l₂ | 0) senkrecht unter der Lampe heißt hier Lampenfußpunkt. Der Mast und die Lampe liegen in einer senkrechten Ebene, die auch A enthält. Alle Strahlen durch den Mast bleiben in dieser Ebene. Sie schneidet den Boden in einer Geraden durch A und den Mastfuß F. Ist der Stab niedriger als die Lampe und F ≠ A, so ist die Schattenspitze A + t · (F − A) mit t > 1: Der Schatten beginnt in F und zeigt **von A weg**. Die Geraden zweier solcher Schatten gehen beide durch A. Sie können also nicht echt parallel sein, sondern schneiden sich in A oder fallen zusammen. Das Zweite passiert nur, wenn beide Stabfüße mit A auf einer Geraden liegen. (Steht ein Stab genau unter der Lampe, also F = A, schrumpft sein Schatten auf diesen einen Punkt zusammen.)

**Die Platte.** Alle ihre Punkte haben dieselbe Höhe p₃ = 2 und damit denselben Faktor t. Für jeden gilt P\' = L + t · (P − L). Für zwei Punkte P und Q folgt daraus q⃗\' − p⃗\' = t · (q⃗ − p⃗): Jede Kante wird t-mal so lang und behält ihre Richtung. Aus dem Quadrat wird wieder ein Quadrat, seine Fläche wächst mit t². Das ist eine zentrische Streckung mit Zentrum L.

**Lampe nah und Lampe fern.** Im Versuch mit der Platte ist t = l₃ / (l₃ − 2). Rückt die Lampe immer näher an die Höhe 2 heran, wird der Nenner fast null und der Schatten wächst über alle Grenzen. Steigt die Lampe dagegen sehr hoch, unterscheiden sich Zähler und Nenner kaum noch, und t nähert sich 1. Die Strahlen sind dann fast parallel und der Schatten ist fast so groß wie die Platte. So wird aus der Zentralprojektion im Grenzfall eine [[parallelprojektion]].

**Wie bei der Taschenlampe:** Hältst du deine Hand nah an die Lampe, wird ihr Schatten an der Wand riesig. Hältst du sie nah an die Wand, ist er kaum größer als die Hand.`,
    zh: `**系数 t。**光线从 L 出发经过 P，沿直线继续前进。它上面的点都可以写成 x⃗ = l⃗ + t · (p⃗ − l⃗)。t = 0 时在 L，t = 1 时在 P。地面要求 x₃ = 0，即 l₃ + t · (p₃ − l₃) = 0，所以 t = l₃ / (l₃ − p₃)。如果 P 的高度在地面和灯之间（0 < p₃ < l₃），那么 t > 1：影子点在 P 的后面。用[[strahlensatz]]也能看出来：光线从 L 到 P 下降了 l₃ − p₃，从 L 到地面下降了 l₃。因此线段 LP\' 与线段 LP 的长度之比等于 l₃ 比 l₃ − p₃，这个比值正是 t。

**旗杆的影子。**灯正下方的点 A(l₁ | l₂ | 0) 在这里叫作灯的垂足。旗杆和灯位于同一个竖直平面内，这个平面也包含 A。经过旗杆的所有光线都留在这个平面里。它与地面的交线是过 A 和杆底 F 的直线。如果杆比灯矮且 F ≠ A，影子顶端就是 A + t · (F − A)，其中 t > 1：影子从 F 开始，**背离 A** 指向外面。两条这样的影子所在的直线都经过 A，所以它们不可能是两条不同的平行线：要么相交于 A，要么重合。只有当两根杆的底端和 A 在同一条直线上时才会重合。（如果杆正好立在灯下，即 F = A，它的影子就缩成这一个点。）

**平板。**它所有的点高度相同，p₃ = 2，所以系数 t 也相同。每个点都满足 P\' = L + t · (P − L)。对两个点 P 和 Q 由此得到 q⃗\' − p⃗\' = t · (q⃗ − p⃗)：每条边变成 t 倍长，方向不变。正方形仍然变成正方形，面积按 t² 增大。这就是以 L 为中心的位似变换。

**灯近与灯远。**平板实验中 t = l₃ / (l₃ − 2)。灯的高度越来越接近 2 时，分母趋近于零，影子无限增大。反过来，灯升得很高时，分子和分母几乎没有差别，t 趋近于 1。这时光线几乎平行，影子几乎和平板一样大。在极限情况下，中心投影就变成了[[parallelprojektion]]。

**就像手电筒：**手靠近灯时，墙上的手影非常大；手贴近墙时，影子就只比手大一点点。`,
    en: `**The factor t.** A light ray runs straight from L through P and onwards. All its points have the form x⃗ = l⃗ + t · (p⃗ − l⃗). At t = 0 you are at L, at t = 1 at P. The ground requires x₃ = 0, so l₃ + t · (p₃ − l₃) = 0 and therefore t = l₃ / (l₃ − p₃). If P lies between the ground and the height of the lamp (0 < p₃ < l₃), then t > 1: the shadow point lies beyond P. You can also see this with the [[strahlensatz]]: from L to P the ray drops by l₃ − p₃, from L to the ground by l₃. So the segment LP\' is to the segment LP as l₃ is to l₃ − p₃, and this ratio is exactly t.

**The shadow of a pole.** The point A(l₁ | l₂ | 0) vertically below the lamp is called the lamp's foot point here. The pole and the lamp lie in a vertical plane that also contains A. All rays through the pole stay in this plane. It cuts the ground in a line through A and the foot F of the pole. If the rod is lower than the lamp and F ≠ A, the shadow tip is A + t · (F − A) with t > 1: the shadow starts at F and points **away from A**. The lines of two such shadows both pass through A. So they cannot be two distinct parallel lines: they either intersect in A or coincide. They coincide only if both rod feet lie on one line with A. (If a rod stands exactly below the lamp, so F = A, its shadow shrinks to that single point.)

**The plate.** All its points have the same height p₃ = 2 and hence the same factor t. Each satisfies P\' = L + t · (P − L). For two points P and Q this gives q⃗\' − p⃗\' = t · (q⃗ − p⃗): every edge becomes t times as long and keeps its direction. The square becomes a square again, and its area grows with t². This is a central dilation with centre L.

**Lamp near and lamp far.** In the plate experiment t = l₃ / (l₃ − 2). As the lamp height gets closer and closer to 2, the denominator becomes almost zero and the shadow grows without bound. If the lamp rises very high instead, numerator and denominator hardly differ, and t approaches 1. The rays are then almost parallel and the shadow is almost as large as the plate. In this limit the central projection turns into a [[parallelprojektion]].

**Like with a torch:** hold your hand close to the lamp and its shadow on the wall is huge. Hold it close to the wall and the shadow is hardly bigger than the hand.`
  },
  formula: {
    intro: {
      de: 'Die Formel entsteht aus der Geradengleichung des Lichtstrahls und der Bedingung x₃ = 0. Sie gilt für eine Lampe, die höher steht als der Punkt: l₃ > p₃.',
      zh: '公式来自光线的直线方程和条件 x₃ = 0。它适用于灯比该点高的情况：l₃ > p₃。',
      en: 'The formula comes from the equation of the light ray and the condition x₃ = 0. It holds for a lamp that is higher than the point: l₃ > p₃.'
    },
    eq: 'P\' = L + t · (P − L)    t = l₃ / (l₃ − p₃)',
    read: {
      de: 'P Strich ist L plus t mal den Vektor von L nach P; t ist l drei durch l drei minus p drei.',
      zh: 'P 撇等于 L 加上 t 乘以从 L 到 P 的向量；t 等于 l 三除以 l 三减 p 三。',
      en: 'P prime is L plus t times the vector from L to P; t is l three over l three minus p three.'
    },
    symbols: [
      ['L', { de: 'Ort der Lampe, L(l₁ | l₂ | l₃)', zh: '灯的位置 L(l₁ | l₂ | l₃)', en: 'position of the lamp, L(l₁ | l₂ | l₃)' }],
      ['P', { de: 'Punkt, der den Schatten wirft, P(p₁ | p₂ | p₃)', zh: '投下影子的点 P(p₁ | p₂ | p₃)', en: 'point that casts the shadow, P(p₁ | p₂ | p₃)' }],
      ['P\'', { de: 'Schattenpunkt auf dem Boden x₃ = 0', zh: '地面 x₃ = 0 上的影子点', en: 'shadow point on the ground x₃ = 0' }],
      ['t', { de: 'Streckfaktor (ohne Einheit)', zh: '放大倍数（没有单位）', en: 'scale factor (no unit)' }]
    ],
    example: {
      de: 'Lampe L(−1 | 1 | 4), Mastspitze T(1 | 1 | 2): t = 4 / (4 − 2) = 2. Der Vektor von L nach T ist (2 | 0 | −2). Damit folgt T\' = (−1 | 1 | 4) + 2 · (2 | 0 | −2) = (3 | 1 | 0). Das ist genau der Punkt Z.',
      zh: '灯 L(−1 | 1 | 4)，杆顶 T(1 | 1 | 2)：t = 4 / (4 − 2) = 2。从 L 到 T 的向量是 (2 | 0 | −2)，于是 T\' = (−1 | 1 | 4) + 2 · (2 | 0 | −2) = (3 | 1 | 0)。这正是点 Z。',
      en: 'Lamp L(−1 | 1 | 4), pole tip T(1 | 1 | 2): t = 4 / (4 − 2) = 2. The vector from L to T is (2 | 0 | −2), so T\' = (−1 | 1 | 4) + 2 · (2 | 0 | −2) = (3 | 1 | 0). This is exactly the point Z.'
    },
    deeper: {
      de: `**Länge eines Mastschattens.** Sei d der Abstand des Mastfußes vom Lampenfußpunkt A und h < l₃ die Höhe des Mastes. Die Schattenspitze hat von A den Abstand t · d, also ist der Schatten (t − 1) · d = d · h / (l₃ − h) lang. Im Versuch mit l₁ = l₂ = 0 ist d = √2 ≈ 1,41 und h = 2: Bei l₃ = 4 ist der Schatten ≈ 1,41 lang, bei l₃ = 6 nur ≈ 0,71.

**Rückwärts gedacht.** Soll T\' auf Z liegen, muss L auf der Geraden durch Z und T liegen, oberhalb von T: x⃗ = (3 | 1 | 0) + s · (−2 | 0 | 2) mit s > 1.`,
      zh: `**旗杆影子的长度。**设 d 是杆底到灯垂足 A 的距离，h < l₃ 是杆高。影子顶端到 A 的距离是 t · d，所以影子长 (t − 1) · d = d · h / (l₃ − h)。在 l₁ = l₂ = 0 的实验中 d = √2 ≈ 1.41，h = 2：l₃ = 4 时影子长约 1.41，l₃ = 6 时只有约 0.71。

**反过来想。**要让 T\' 落在 Z 上，L 必须在过 Z 和 T 的直线上，并且在 T 的上方：x⃗ = (3 | 1 | 0) + s · (−2 | 0 | 2)，其中 s > 1。`,
      en: `**Length of a pole's shadow.** Let d be the distance from the foot of the pole to the lamp's foot point A, and h < l₃ the height of the pole. The shadow tip is t · d away from A, so the shadow is (t − 1) · d = d · h / (l₃ − h) long. In the experiment with l₁ = l₂ = 0, d = √2 ≈ 1.41 and h = 2: for l₃ = 4 the shadow is ≈ 1.41 long, for l₃ = 6 only ≈ 0.71.

**Thinking backwards.** For T\' to lie on Z, L must be on the line through Z and T, above T: x⃗ = (3 | 1 | 0) + s · (−2 | 0 | 2) with s > 1.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Parallele Masten haben immer parallele Schatten.“', zh: '“平行的旗杆，影子一定平行。”', en: '"Parallel poles always have parallel shadows."' },
      fix: { de: 'Das gilt für parallele Strahlen ([[parallelprojektion]], Sonnenlicht). Bei einer Lampe liegen die Schatten senkrechter Masten auf Geraden durch den Lampenfußpunkt.', zh: '这只对平行光线成立（[[parallelprojektion]]，如阳光）。在灯光下，竖直旗杆的影子落在过灯垂足的直线上。', en: 'This holds for parallel rays ([[parallelprojektion]], sunlight). With a lamp, the shadows of vertical poles lie on lines through the lamp\'s foot point.' }
    },
    {
      claim: { de: '„Die Schattenlänge ist proportional zu t.“', zh: '“影子的长度与 t 成正比。”', en: '"The length of the shadow is proportional to t."' },
      fix: { de: 't ist das Verhältnis der Strecke LP\' zur Strecke LP, nicht die Schattenlänge. Ist d der Abstand des Mastfußes vom Lampenfußpunkt, so ist der Schatten (t − 1) · d lang. Von l₃ = 4 auf l₃ = 6 sinkt t von 2 auf 1,5, die Schattenlänge aber auf die Hälfte.', zh: 't 是线段 LP\' 与 LP 的长度之比，不是影子的长度。设 d 是杆底到灯垂足的距离，影子长 (t − 1) · d。从 l₃ = 4 到 l₃ = 6，t 从 2 降到 1.5，影子长度却缩短到一半。', en: 't is the ratio of the segment LP\' to the segment LP, not the shadow length. If d is the distance from the foot of the pole to the lamp\'s foot point, the shadow is (t − 1) · d long. From l₃ = 4 to l₃ = 6, t drops from 2 to 1.5, but the shadow drops to half.' }
    },
    {
      claim: { de: '„Ist jede Seite des Schattens doppelt so lang wie bei der Platte, ist auch die Fläche doppelt so groß.“', zh: '“影子的每条边是平板边长的两倍，面积也就是两倍。”', en: '"If each side of the shadow is twice as long as the plate\'s, the area is twice as large too."' },
      fix: { de: 'Beide Richtungen werden gestreckt, die Fläche wächst mit t². Bei l₃ = 4 ist sie 16 statt 4, bei l₃ = 3 sogar 36.', zh: '两个方向都被放大，面积按 t² 增大。l₃ = 4 时面积是 16 而不是 4，l₃ = 3 时甚至是 36。', en: 'Both directions are stretched, so the area grows with t². For l₃ = 4 it is 16 instead of 4, for l₃ = 3 even 36.' }
    },
    {
      claim: { de: '„Die Formel liefert für jeden Punkt einen Schatten.“', zh: '“这个公式对任何点都能给出影子。”', en: '"The formula gives a shadow for every point."' },
      fix: { de: 'Nur wenn p₃ < l₃ ist. Bei p₃ = l₃ läuft der Strahl waagerecht und man würde durch null teilen. Bei p₃ > l₃ wird t negativ: Der berechnete Punkt liegt nicht in Strahlrichtung, es gibt keinen Schatten auf dem Boden.', zh: '只有 p₃ < l₃ 时才行。p₃ = l₃ 时光线是水平的，公式会出现除以零。p₃ > l₃ 时 t 为负数：算出的点不在光线前进的方向上，地面上没有影子。', en: 'Only if p₃ < l₃. For p₃ = l₃ the ray is horizontal and you would divide by zero. For p₃ > l₃, t is negative: the computed point is not in the direction of the ray, so there is no shadow on the ground.' }
    }
  ],
  life: {
    de: `Beim **Schattentheater** macht eine Figur nahe an der Lampe einen großen Schatten, nahe an der Leinwand einen kleinen. Auch ein **Beamer** arbeitet näherungsweise wie eine Zentralprojektion: Je weiter die Wand entfernt ist, desto größer wird das Bild. Unter einer **Straßenlaterne** zeigen die Schatten von Pfosten vom Fußpunkt der Laterne weg. Bei Sonnenlicht sind sie auf ebenem Boden parallel; auf einem Foto können sie wegen der Perspektive trotzdem zusammenzulaufen scheinen.

Auch eine **Lochkamera** bildet durch Zentralprojektion ab: Alle Strahlen gehen durch das Loch.

In der nächsten Lektion „Gleichungssysteme: drei Ebenen“ suchst du die Punkte, die in allen drei Ebenen zugleich liegen.`,
    zh: `在**皮影戏**里，靠近灯的人偶影子大，靠近幕布的影子小。**投影仪**也近似于中心投影：墙越远，画面越大。在**路灯**下，柱子的影子背离灯杆正下方的点。在阳光下，平地上这些影子互相平行；但在照片上，由于透视关系，它们看起来仍可能向一处靠拢。

**针孔相机**也是通过中心投影成像的：所有光线都穿过小孔。

下一课“三元方程组：三个平面”中，你要寻找同时位于三个平面上的点。`,
    en: `In **shadow theatre**, a puppet close to the lamp casts a large shadow, one close to the screen a small one. A **projector** also works approximately like a central projection: the farther the wall, the larger the picture. Under a **street lamp**, the shadows of posts point away from the spot below the lamp. In sunlight they are parallel on flat ground; on a photo they can still seem to converge because of perspective.

A **pinhole camera** also forms its image by central projection: all rays pass through the hole.

In the next lesson "Linear systems: three planes", you look for the points that lie in all three planes at once.`
  },
  quiz: [
    {
      q: { de: 'Lampe L(0 | 0 | 6), Punkt P(2 | 4 | 3), Boden x₃ = 0. Wo liegt der Schattenpunkt?', zh: '灯 L(0 | 0 | 6)，点 P(2 | 4 | 3)，地面 x₃ = 0。影子点在哪里？', en: 'Lamp L(0 | 0 | 6), point P(2 | 4 | 3), ground x₃ = 0. Where is the shadow point?' },
      options: [
        { de: '(4 | 8 | 0)', zh: '(4 | 8 | 0)', en: '(4 | 8 | 0)' },
        { de: '(2 | 4 | 0)', zh: '(2 | 4 | 0)', en: '(2 | 4 | 0)' },
        { de: '(6 | 12 | 0)', zh: '(6 | 12 | 0)', en: '(6 | 12 | 0)' }
      ],
      answer: 0,
      explain: { de: 't = 6 / (6 − 3) = 2, also P\' = (0 | 0 | 6) + 2 · (2 | 4 | −3) = (4 | 8 | 0).', zh: 't = 6 / (6 − 3) = 2，所以 P\' = (0 | 0 | 6) + 2 · (2 | 4 | −3) = (4 | 8 | 0)。', en: 't = 6 / (6 − 3) = 2, so P\' = (0 | 0 | 6) + 2 · (2 | 4 | −3) = (4 | 8 | 0).' }
    },
    {
      q: { de: 'Die Lampe steht bei L(1 | 2 | 6). Ein senkrechter Stab mit dem Fußpunkt (3 | 2 | 0) ist niedriger als die Lampe. In welche Richtung zeigt sein Schatten vom Fußpunkt aus?', zh: '灯在 L(1 | 2 | 6)。一根底端在 (3 | 2 | 0) 的竖直杆比灯矮。从底端看，它的影子指向哪个方向？', en: 'The lamp is at L(1 | 2 | 6). A vertical rod with its foot at (3 | 2 | 0) is lower than the lamp. In which direction does its shadow point from the foot?' },
      options: [
        { de: 'in positive x₁-Richtung', zh: 'x₁ 轴正方向', en: 'in the positive x₁-direction' },
        { de: 'in negative x₁-Richtung', zh: 'x₁ 轴负方向', en: 'in the negative x₁-direction' },
        { de: 'in positive x₂-Richtung', zh: 'x₂ 轴正方向', en: 'in the positive x₂-direction' }
      ],
      answer: 0,
      explain: { de: 'Der Schatten zeigt vom Lampenfußpunkt (1 | 2 | 0) weg. Von dort zum Stabfuß ist es der Vektor (2 | 0 | 0).', zh: '影子背离灯的垂足 (1 | 2 | 0)。从垂足到杆底的向量是 (2 | 0 | 0)。', en: 'The shadow points away from the lamp\'s foot point (1 | 2 | 0). The vector from there to the foot of the rod is (2 | 0 | 0).' }
    },
    {
      q: { de: 'Eine waagerechte quadratische Platte (Seitenlänge 2) schwebt in der Höhe 3, die Lampe hat die Höhe 9. Wie groß ist die Fläche des Schattens auf dem Boden?', zh: '边长为 2 的水平正方形平板悬在高度 3 处，灯的高度是 9。地面上影子的面积是多少？', en: 'A horizontal square plate (side 2) floats at height 3, the lamp has height 9. What is the area of the shadow on the ground?' },
      options: [
        { de: '9', zh: '9', en: '9' },
        { de: '6', zh: '6', en: '6' },
        { de: '36', zh: '36', en: '36' }
      ],
      answer: 0,
      explain: { de: 't = 9 / (9 − 3) = 1,5. Die Seite ist 1,5 · 2 = 3, die Fläche 9.', zh: 't = 9 / (9 − 3) = 1.5。边长是 1.5 × 2 = 3，面积是 9。', en: 't = 9 / (9 − 3) = 1.5. The side is 1.5 · 2 = 3, the area 9.' }
    }
  ],
  ledger: [
    { v: 2, calc: () => 4 / (4 - 2), note: 't at l3 = 4' },
    { v: 3, calc: () => 3 / (3 - 2), note: 't and T\' at l3 = 3' },
    { v: 1.67, calc: () => 5 / (5 - 2), note: 't and T\' at l3 = 5' },
    { v: 1.5, calc: () => 6 / (6 - 2), note: 't and T\' at l3 = 6' },
    { v: 4, calc: () => 2 * 4 / (4 - 2), note: 'plate shadow side at l3 = 4; distance of shadow tips' },
    { v: 6, calc: () => 2 * 3 / (3 - 2), note: 'plate shadow side at l3 = 3' },
    { v: 16, calc: () => (2 * 4 / (4 - 2)) ** 2, note: 'plate shadow area l3 = 4' },
    { v: 36, calc: () => (2 * 3 / (3 - 2)) ** 2, note: 'plate shadow area l3 = 3' },
    { v: 1.41, calc: () => Math.SQRT2 * 2 / (4 - 2), note: 'd and shadow length at l3 = 4' },
    { v: 0.71, calc: () => Math.SQRT2 * 2 / (6 - 2), note: 'shadow length at l3 = 6' },
    { v: 3, calc: () => -1 + 2 * 2, note: 'x1 of T\' for L(-1|1|4)' }
  ]
});
