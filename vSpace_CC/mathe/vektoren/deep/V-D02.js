/* V-D02 · Wissen: Geraden im Raum / 空间中的直线 / Lines in space */
Lab.deep({
  id: 'V-D02',
  lead: {
    de: 'Eine [[gerade_v]] im Raum legst du durch zwei Angaben fest: **wo** sie vorbeiläuft (ein Punkt) und **wohin** sie zeigt (eine Richtung). In der Parameterform x⃗ = OA⃗ + t · u⃗ liefert jede reelle Zahl t genau einen Punkt, und alle diese Punkte zusammen sind die Gerade.',
    zh: '空间中的一条[[gerade_v]]由两项信息确定：它经过**哪里**（一个点）和它指向**哪个方向**。在参数式 x⃗ = OA⃗ + t · u⃗ 中，每个实数 t 恰好给出一个点，所有这些点合起来就是这条直线。',
    en: 'A [[gerade_v]] in space is fixed by two pieces of information: **where** it passes (a point) and **which way** it points (a direction). In the parametric form x⃗ = OA⃗ + t · u⃗ every real number t gives exactly one point, and all these points together are the line.'
  },
  seen: {
    de: `Im Labor lief die violette Gerade g durch den Punkt A(1 | 0 | 1). Der orange Pfeil u⃗ = (1 | 1 | 0) zeigte ihre Richtung. Der rote Punkt X saß am Anfang bei t = 0, also genau auf A.

Dann hast du mit dem Regler „Parameter t“ den Punkt X verschoben. Er ging von −3 bis 3 in Schritten von 0,5, und X blieb immer auf der Geraden:

<table><tr><th>t</th><td>−1</td><td>0</td><td>0,5</td><td>1</td><td>2</td></tr><tr><th>X</th><td>(0 | −1 | 1)</td><td>(1 | 0 | 1)</td><td>(1,5 | 0,5 | 1)</td><td>(2 | 1 | 1)</td><td>(3 | 2 | 1)</td></tr></table>

Bei t = 2 lag X auf dem blauen Punkt B(3 | 2 | 1). Beim grünen Punkt C(4 | 3 | 2) solltest du vorhersagen, ob er auf g liegt. Er liegt nicht darauf: Bei t = 3 ist X = (4 | 3 | 1), eine Einheit unter C.

Zum Schluss hast du mit u₁, u₂ und u₃ die Gerade um A gedreht, bis sie auch durch C ging. Mit ganzen Zahlen von −3 bis 3 gelingt das mit u⃗ = (3 | 3 | 1) oder mit (−3 | −3 | −1). Dann stand dort „C liegt auf der Geraden ✓“.`,
    zh: `实验室里，紫色直线 g 经过点 A(1 | 0 | 1)。橙色箭头 u⃗ = (1 | 1 | 0) 表示它的方向。红点 X 一开始对应 t = 0，也就是正好在 A 上。

然后你用滑块“参数 t”移动点 X。t 从 −3 到 3，每步 0.5，X 始终留在直线上：

<table><tr><th>t</th><td>−1</td><td>0</td><td>0.5</td><td>1</td><td>2</td></tr><tr><th>X</th><td>(0 | −1 | 1)</td><td>(1 | 0 | 1)</td><td>(1.5 | 0.5 | 1)</td><td>(2 | 1 | 1)</td><td>(3 | 2 | 1)</td></tr></table>

t = 2 时，X 落在蓝点 B(3 | 2 | 1) 上。对绿点 C(4 | 3 | 2)，你要先预测它在不在 g 上。它不在：t = 3 时 X = (4 | 3 | 1)，在 C 下方 1 个单位。

最后你用 u₁、u₂、u₃ 让直线绕 A 转动，直到它也经过 C。在 −3 到 3 的整数中，取 u⃗ = (3 | 3 | 1) 或 (−3 | −3 | −1) 就能做到。这时显示“C 在直线上 ✓”。`,
    en: `In the lab the violet line g passed through the point A(1 | 0 | 1). The orange arrow u⃗ = (1 | 1 | 0) showed its direction. At the start the red point X was at t = 0, so exactly on A.

Then you moved X with the slider "Parameter t". It ran from −3 to 3 in steps of 0.5, and X always stayed on the line:

<table><tr><th>t</th><td>−1</td><td>0</td><td>0.5</td><td>1</td><td>2</td></tr><tr><th>X</th><td>(0 | −1 | 1)</td><td>(1 | 0 | 1)</td><td>(1.5 | 0.5 | 1)</td><td>(2 | 1 | 1)</td><td>(3 | 2 | 1)</td></tr></table>

At t = 2, X sat on the blue point B(3 | 2 | 1). For the green point C(4 | 3 | 2) you had to predict whether it lies on g. It does not: at t = 3 we have X = (4 | 3 | 1), one unit below C.

Finally you used u₁, u₂ and u₃ to turn the line about A until it also went through C. With whole numbers from −3 to 3 this works with u⃗ = (3 | 3 | 1) or with (−3 | −3 | −1). Then it said "C lies on the line ✓".`
  },
  why: {
    de: `**Warum beschreibt die Formel genau die Gerade?** Nimm die Gerade durch A, die parallel zu u⃗ verläuft. Ein Punkt X liegt genau dann auf ihr, wenn der Weg von A nach X in Richtung u⃗ oder in die Gegenrichtung führt (oder die Länge 0 hat). Das heißt: AX⃗ ist ein Vielfaches von u⃗, also AX⃗ = t · u⃗. Vom Ursprung O aus gehst du zuerst zu A und dann weiter zu X:

**OX⃗ = OA⃗ + AX⃗ = OA⃗ + t · u⃗**

Es ist wie bei einem geraden Weg: Du gehst zuerst zur Einstiegsstelle A, dann t Schrittlängen u⃗ vorwärts (t > 0) oder rückwärts (t < 0).

**Warum muss u⃗ ≠ 0⃗ sein?** Mit dem Nullvektor wäre t · u⃗ immer 0⃗. Man bliebe für jedes t in A stehen und erhielte nur einen Punkt.

**Warum darf man u⃗ vervielfachen?** Sei k ≠ 0. Dann gilt t · (k · u⃗) = (t · k) · u⃗. Jeder Punkt der neuen Gleichung liegt also auf g. Umgekehrt erreichst du den Punkt zum alten Wert t mit dem neuen Wert t : k. Beide Gleichungen liefern dieselbe Punktmenge, nur die „Nummerierung“ ändert sich.

**Warum darf man auch den Stützpunkt wechseln?** Liegt P auf g, so ist OP⃗ = OA⃗ + t₀ · u⃗ mit einer Zahl t₀. Dann ist OP⃗ + s · u⃗ = OA⃗ + (t₀ + s) · u⃗. Durchläuft s alle reellen Zahlen, so tut das auch t₀ + s.

**Warum genügen zwei verschiedene Punkte?** Der Pfeil von A nach B zeigt entlang der Geraden durch beide. Man berechnet ihn als „Spitze minus Anfang“: AB⃗ = OB⃗ − OA⃗. Für A und C aus dem Versuch ist AC⃗ = (3 | 3 | 1).

**Warum entscheidet die Punktprobe?** Ein Punkt liegt genau dann auf g, wenn **ein und dieselbe** Zahl t alle drei Koordinaten liefert. Du hast drei Gleichungen für eine Unbekannte. Bei C und der ursprünglichen Geraden g mit u⃗ = (1 | 1 | 0) verlangen die ersten beiden t = 3, die dritte lautet 1 = 2 und ist für kein t erfüllt.`,
    zh: `**为什么这个式子恰好描述整条直线？** 取过 A 且平行于 u⃗ 的直线。点 X 在它上面，当且仅当从 A 到 X 的路沿着 u⃗ 或其反方向（或者长度为 0）。也就是说，AX⃗ 是 u⃗ 的倍数：AX⃗ = t · u⃗。从原点 O 出发，先走到 A，再继续走到 X：

**OX⃗ = OA⃗ + AX⃗ = OA⃗ + t · u⃗**

这就像走一条笔直的路：先到入口 A，再以 u⃗ 为一步，向前走 t 步（t > 0）或向后退（t < 0）。

**为什么必须 u⃗ ≠ 0⃗？** 如果取零向量，t · u⃗ 永远是 0⃗。无论 t 是多少都停在 A，只能得到一个点。

**为什么 u⃗ 可以乘一个倍数？** 设 k ≠ 0，则 t · (k · u⃗) = (t · k) · u⃗。所以新方程给出的每个点都在 g 上。反过来，原来 t 值对应的点，可以用新的值 t ÷ k 得到。两个方程给出同一个点集，只是“编号”变了。

**为什么定点也可以换？** 如果 P 在 g 上，那么存在数 t₀ 使 OP⃗ = OA⃗ + t₀ · u⃗。于是 OP⃗ + s · u⃗ = OA⃗ + (t₀ + s) · u⃗。当 s 取遍所有实数时，t₀ + s 也取遍所有实数。

**为什么两个不同的点就够了？** 从 A 到 B 的箭头沿着过这两点的直线。计算方法是“终点减起点”：AB⃗ = OB⃗ − OA⃗。对实验中的 A 和 C，AC⃗ = (3 | 3 | 1)。

**为什么点的检验能下结论？** 当且仅当**同一个**数 t 给出全部三个坐标时，点在 g 上。这是一个未知数、三个方程。对 C 和原来的直线 g（u⃗ = (1 | 1 | 0)），前两个方程要求 t = 3，第三个是 1 = 2，任何 t 都不能使它成立。`,
    en: `**Why does the formula describe exactly the line?** Take the line through A that is parallel to u⃗. A point X lies on it exactly when the way from A to X runs along u⃗ or in the opposite direction (or has length 0). That means AX⃗ is a multiple of u⃗: AX⃗ = t · u⃗. From the origin O you first go to A and then on to X:

**OX⃗ = OA⃗ + AX⃗ = OA⃗ + t · u⃗**

It is like a straight path: first you go to the entry point A, then t steps of size u⃗ forwards (t > 0) or backwards (t < 0).

**Why must u⃗ ≠ 0⃗?** With the zero vector, t · u⃗ would always be 0⃗. You would stay at A for every t and get just one point.

**Why may u⃗ be multiplied?** Let k ≠ 0. Then t · (k · u⃗) = (t · k) · u⃗. So every point of the new equation lies on g. Conversely, you reach the point for the old value t with the new value t ÷ k. Both equations give the same set of points, only the "numbering" changes.

**Why may the support point be changed too?** If P lies on g, then OP⃗ = OA⃗ + t₀ · u⃗ for some number t₀. Hence OP⃗ + s · u⃗ = OA⃗ + (t₀ + s) · u⃗. As s runs through all real numbers, so does t₀ + s.

**Why are two different points enough?** The arrow from A to B points along the line through both. You calculate it as "tip minus tail": AB⃗ = OB⃗ − OA⃗. For A and C from the experiment, AC⃗ = (3 | 3 | 1).

**Why does the point test decide?** A point lies on g exactly when **one and the same** number t gives all three coordinates. You have three equations for one unknown. For C and the original line g with u⃗ = (1 | 1 | 0) the first two demand t = 3, while the third reads 1 = 2 and holds for no t.`
  },
  formula: {
    intro: {
      de: 'Die Parameterform besteht aus dem [[stuetzvektor]] OA⃗, dem [[richtungsvektor]] u⃗ ≠ 0⃗ und dem Parameter t. Koordinatenweise gelesen sind es drei gewöhnliche Gleichungen.',
      zh: '参数式由[[stuetzvektor]] OA⃗、[[richtungsvektor]] u⃗ ≠ 0⃗ 和参数 t 组成。按坐标逐个来读，它就是三个普通的方程。',
      en: 'The parametric form consists of the [[stuetzvektor]] OA⃗, the [[richtungsvektor]] u⃗ ≠ 0⃗ and the parameter t. Read coordinate by coordinate, it is three ordinary equations.'
    },
    eq: 'g: x⃗ = OA⃗ + t · u⃗    AB⃗ = OB⃗ − OA⃗',
    read: {
      de: 'g: Vektor x gleich Ortsvektor von A plus t mal Vektor u. Vektor AB gleich Ortsvektor von B minus Ortsvektor von A.',
      zh: 'g：向量 x 等于 A 的位置向量加 t 乘向量 u。向量 AB 等于 B 的位置向量减 A 的位置向量。',
      en: 'g: vector x equals the position vector of A plus t times vector u. Vector AB equals the position vector of B minus the position vector of A.'
    },
    symbols: [
      ['x⃗', { de: '[[ortsvektor]] eines beliebigen Punktes X der Geraden', zh: '直线上任一点 X 的[[ortsvektor]]', en: '[[ortsvektor]] of any point X of the line' }],
      ['OA⃗', { de: 'Stützvektor: führt vom Ursprung zum Punkt A der Geraden', zh: '定点的位置向量：从原点指向直线上的点 A', en: 'support vector: leads from the origin to the point A of the line' }],
      ['u⃗', { de: 'Richtungsvektor, nicht der Nullvektor', zh: '方向向量，不能是零向量', en: 'direction vector, not the zero vector' }],
      ['t', { de: 'Parameter: beliebige reelle Zahl ohne Einheit', zh: '参数：任意实数，没有单位', en: 'parameter: any real number, without a unit' }]
    ],
    example: {
      de: `Gerade durch A(1 | 0 | 1) und C(4 | 3 | 2):

AC⃗ = (4 − 1 | 3 − 0 | 2 − 1) = (3 | 3 | 1), also h: x⃗ = (1 | 0 | 1) + t · (3 | 3 | 1).

Probe: t = 0 liefert A, t = 1 liefert C. Liegt B(3 | 2 | 1) auf h? Aus 1 + 3t = 3 folgt t = 2/3. Die dritte Koordinate 1 + t = 1 verlangt aber t = 0. B liegt also nicht auf h.`,
      zh: `过 A(1 | 0 | 1) 和 C(4 | 3 | 2) 的直线：

AC⃗ = (4 − 1 | 3 − 0 | 2 − 1) = (3 | 3 | 1)，所以 h: x⃗ = (1 | 0 | 1) + t · (3 | 3 | 1)。

验算：t = 0 得到 A，t = 1 得到 C。B(3 | 2 | 1) 在 h 上吗？由 1 + 3t = 3 得 t = 2/3。但第三个坐标 1 + t = 1 要求 t = 0。所以 B 不在 h 上。`,
      en: `Line through A(1 | 0 | 1) and C(4 | 3 | 2):

AC⃗ = (4 − 1 | 3 − 0 | 2 − 1) = (3 | 3 | 1), so h: x⃗ = (1 | 0 | 1) + t · (3 | 3 | 1).

Check: t = 0 gives A, t = 1 gives C. Does B(3 | 2 | 1) lie on h? From 1 + 3t = 3 we get t = 2/3. But the third coordinate 1 + t = 1 demands t = 0. So B does not lie on h.`
    },
    deeper: {
      de: 'Nimmst du AB⃗ als Richtungsvektor, so liefert t von 0 bis 1 genau die **Strecke** von A nach B. t = 0,5 ist ihr Mittelpunkt, t > 1 liegt hinter B, t < 0 vor A. Für A(1 | 0 | 1) und B(3 | 2 | 1) ist AB⃗ = (2 | 2 | 0), und der Mittelpunkt ist (2 | 1 | 1).',
      zh: '如果取 AB⃗ 作方向向量，那么 t 从 0 到 1 恰好给出从 A 到 B 的**线段**。t = 0.5 是它的中点，t > 1 在 B 之外，t < 0 在 A 之前。对 A(1 | 0 | 1) 和 B(3 | 2 | 1)，AB⃗ = (2 | 2 | 0)，中点是 (2 | 1 | 1)。',
      en: 'If you take AB⃗ as the direction vector, t from 0 to 1 gives exactly the **segment** from A to B. t = 0.5 is its midpoint, t > 1 lies beyond B, t < 0 before A. For A(1 | 0 | 1) and B(3 | 2 | 1), AB⃗ = (2 | 2 | 0), and the midpoint is (2 | 1 | 1).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei der Geraden durch A und B ist OB⃗ der Richtungsvektor.“', zh: '“过 A、B 的直线，方向向量就是 OB⃗。”', en: '"For the line through A and B, OB⃗ is the direction vector."' },
      fix: {
        de: 'OB⃗ führt vom Ursprung zu B, nicht von A zu B. Richtig ist AB⃗ = OB⃗ − OA⃗. Nur wenn A auf der Ursprungsgeraden durch B liegt, zeigt OB⃗ zufällig auch in die passende Richtung.',
        zh: 'OB⃗ 是从原点指向 B，而不是从 A 指向 B。正确的是 AB⃗ = OB⃗ − OA⃗。只有当 A 恰好在过原点和 B 的直线上时，OB⃗ 才碰巧也是合适的方向。',
        en: 'OB⃗ leads from the origin to B, not from A to B. The right choice is AB⃗ = OB⃗ − OA⃗. Only if A happens to lie on the line through the origin and B does OB⃗ also point in a suitable direction.'
      }
    },
    {
      claim: { de: '„Jede Gerade hat genau eine Gleichung.“', zh: '“每条直线只有一个方程。”', en: '"Every line has exactly one equation."' },
      fix: {
        de: 'Sie hat unendlich viele. Jeder ihrer Punkte taugt als Stützpunkt und jedes Vielfache k · u⃗ mit k ≠ 0 als Richtung. Zwei ganz verschieden aussehende Gleichungen können dieselbe Gerade beschreiben.',
        zh: '它有无穷多个方程。直线上任何一点都可以作定点，任何倍数 k · u⃗（k ≠ 0）都可以作方向。两个看上去完全不同的方程可能描述同一条直线。',
        en: 'It has infinitely many. Any of its points will do as the support point and any multiple k · u⃗ with k ≠ 0 as the direction. Two equations that look quite different can describe the same line.'
      }
    },
    {
      claim: { de: '„Die Gerade beginnt bei A und endet an der Pfeilspitze von u⃗.“', zh: '“直线从 A 开始，到 u⃗ 的箭头尖为止。”', en: '"The line starts at A and ends at the tip of u⃗."' },
      fix: {
        de: 'Der Pfeil gibt nur die Richtung und die Schrittlänge an. Weil t jede reelle Zahl sein darf, läuft die Gerade nach beiden Seiten ohne Ende. Das Bild im Labor muss sie am Rand des dargestellten Raums abschneiden.',
        zh: '箭头只表示方向和步长。因为 t 可以是任何实数，直线向两端无限延伸。实验室的画面只能在显示空间的边缘把它截断。',
        en: 'The arrow only gives the direction and the step length. Since t may be any real number, the line runs on without end both ways. The picture in the lab has to cut it off at the edge of the displayed space.'
      }
    },
    {
      claim: { de: '„Wenn jede Koordinate eine Lösung für t hat, liegt der Punkt auf der Geraden.“', zh: '“只要每个坐标都能解出一个 t，点就在直线上。”', en: '"If every coordinate has a solution for t, the point is on the line."' },
      fix: {
        de: 'Alle drei Lösungen müssen **gleich** sein. Sonst gibt es keinen einzelnen Punkt X, der alle drei Koordinaten zugleich trifft. Ist eine Koordinate von u⃗ gleich 0, so gibt es dort nichts nach t aufzulösen: Die Koordinate des Punktes muss dann mit der von A übereinstimmen.',
        zh: '三个解必须**相等**。否则就没有一个点 X 能同时满足三个坐标。如果 u⃗ 的某个坐标是 0，那一行就解不出 t：这时该点的这个坐标必须与 A 的相同。',
        en: 'All three solutions must be **equal**. Otherwise there is no single point X that matches all three coordinates at once. If a coordinate of u⃗ is 0, there is nothing to solve for t there: the point must then have the same coordinate as A.'
      }
    }
  ],
  life: {
    de: `**Bewegung:** Fliegt eine Drohne geradlinig mit konstanter Geschwindigkeit, so ist ihr Ort nach der Zeit t gleich Startort plus t mal Geschwindigkeitsvektor. Dann hat der Parameter eine anschauliche Bedeutung, und der Richtungsvektor verrät auch das Tempo. In der reinen Geradengleichung ist das nicht so: Dort zählt nur die Menge der Punkte.

**Computergrafik:** Beim Raytracing beschreibt ein Programm einen Sehstrahl als Startpunkt plus t mal Richtung und lässt nur t ≥ 0 zu. Dann berechnet es, welches Objekt der Strahl zuerst trifft.

**Ausblick:** Nimmst du einen zweiten Richtungsvektor, der kein Vielfaches des ersten ist, und einen zweiten Parameter dazu, so entsteht aus der Geraden eine Ebene. Darum geht es in der nächsten Lektion „Ebenen im Raum“.`,
    zh: `**运动：** 如果无人机以恒定速度沿直线飞行，经过时间 t 后它的位置就等于起点加 t 乘速度向量。这时参数有直观的含义，方向向量还反映了快慢。单纯的直线方程则不同：那里重要的只是点的集合。

**计算机图形学：** 在光线追踪中，程序把一条视线写成起点加 t 乘方向，并且只允许 t ≥ 0。然后计算这条射线最先碰到哪个物体。

**展望：** 再加上一个不是第一个倍数的方向向量和第二个参数，直线就扩展成一个平面。这正是下一课“空间中的平面”的内容。`,
    en: `**Motion:** if a drone flies in a straight line at constant velocity, its position after time t is the starting position plus t times the velocity vector. Then the parameter has a vivid meaning, and the direction vector also tells you the speed. In the pure equation of a line this is different: there only the set of points counts.

**Computer graphics:** in ray tracing a program describes a viewing ray as a starting point plus t times a direction and allows only t ≥ 0. Then it calculates which object the ray hits first.

**Outlook:** add a second direction vector that is not a multiple of the first, plus a second parameter, and the line turns into a plane. That is the subject of the next lesson, "Planes in space".`
  },
  quiz: [
    {
      q: { de: 'g: x⃗ = (2 | 1 | 0) + t · (1 | −1 | 2). Liegt P(5 | −2 | 6) auf g?', zh: 'g: x⃗ = (2 | 1 | 0) + t · (1 | −1 | 2)。P(5 | −2 | 6) 在 g 上吗？', en: 'g: x⃗ = (2 | 1 | 0) + t · (1 | −1 | 2). Does P(5 | −2 | 6) lie on g?' },
      options: [
        { de: 'Ja, für t = 3.', zh: '在，t = 3 时。', en: 'Yes, for t = 3.' },
        { de: 'Ja, für t = −3.', zh: '在，t = −3 时。', en: 'Yes, for t = −3.' },
        { de: 'Nein, die Koordinaten verlangen verschiedene t.', zh: '不在，各坐标要求的 t 不同。', en: 'No, the coordinates demand different values of t.' }
      ],
      answer: 0,
      explain: { de: '2 + t = 5, 1 − t = −2 und 2t = 6 ergeben alle t = 3.', zh: '2 + t = 5、1 − t = −2、2t = 6 都给出 t = 3。', en: '2 + t = 5, 1 − t = −2 and 2t = 6 all give t = 3.' }
    },
    {
      q: { de: 'Welche Gleichung beschreibt dieselbe Gerade wie x⃗ = (1 | 0 | 1) + t · (1 | 1 | 0)?', zh: '哪个方程与 x⃗ = (1 | 0 | 1) + t · (1 | 1 | 0) 描述同一条直线？', en: 'Which equation describes the same line as x⃗ = (1 | 0 | 1) + t · (1 | 1 | 0)?' },
      options: [
        { de: 'x⃗ = (3 | 2 | 1) + s · (−2 | −2 | 0)', zh: 'x⃗ = (3 | 2 | 1) + s · (−2 | −2 | 0)', en: 'x⃗ = (3 | 2 | 1) + s · (−2 | −2 | 0)' },
        { de: 'x⃗ = (1 | 0 | 2) + s · (1 | 1 | 0)', zh: 'x⃗ = (1 | 0 | 2) + s · (1 | 1 | 0)', en: 'x⃗ = (1 | 0 | 2) + s · (1 | 1 | 0)' },
        { de: 'x⃗ = (1 | 0 | 1) + s · (1 | 0 | 1)', zh: 'x⃗ = (1 | 0 | 1) + s · (1 | 0 | 1)', en: 'x⃗ = (1 | 0 | 1) + s · (1 | 0 | 1)' },
        { de: 'x⃗ = (0 | 0 | 0) + s · (1 | 1 | 0)', zh: 'x⃗ = (0 | 0 | 0) + s · (1 | 1 | 0)', en: 'x⃗ = (0 | 0 | 0) + s · (1 | 1 | 0)' }
      ],
      answer: 0,
      explain: { de: '(3 | 2 | 1) liegt auf der Geraden (t = 2), und (−2 | −2 | 0) ist das (−2)-Fache von (1 | 1 | 0). Bei den anderen stimmt der Stützpunkt oder die Richtung nicht.', zh: '(3 | 2 | 1) 在直线上（t = 2），(−2 | −2 | 0) 是 (1 | 1 | 0) 的 −2 倍。其余选项不是定点不对，就是方向不对。', en: '(3 | 2 | 1) lies on the line (t = 2), and (−2 | −2 | 0) is (−2) times (1 | 1 | 0). In the others either the support point or the direction is wrong.' }
    },
    {
      q: { de: 'h: x⃗ = OA⃗ + t · AB⃗ mit A ≠ B. Welches t liefert den Mittelpunkt der Strecke AB?', zh: 'h: x⃗ = OA⃗ + t · AB⃗，其中 A ≠ B。哪个 t 给出线段 AB 的中点？', en: 'h: x⃗ = OA⃗ + t · AB⃗ with A ≠ B. Which t gives the midpoint of the segment AB?' },
      options: [{ de: 't = 0,5', zh: 't = 0.5', en: 't = 0.5' }, { de: 't = 2', zh: 't = 2', en: 't = 2' }, { de: 't = 1', zh: 't = 1', en: 't = 1' }, { de: 't = 0', zh: 't = 0', en: 't = 0' }],
      answer: 0,
      explain: { de: 'Von A aus gehst du den halben Weg AB⃗. t = 0 ist A, t = 1 ist B.', zh: '从 A 出发走 AB⃗ 的一半。t = 0 是 A，t = 1 是 B。', en: 'Starting at A you go half of AB⃗. t = 0 is A, t = 1 is B.' }
    }
  ],
  ledger: [
    { v: 1.5, calc: () => 1 + 0.5 * 1, note: 'X1 at t = 0.5' },
    { v: 0.5, calc: () => 0 + 0.5 * 1, note: 'X2 at t = 0.5' },
    { v: 3, calc: () => 4 - 1, note: 'AC1' },
    { v: 1, calc: () => 2 - 1, note: 'AC3' },
    { v: 2, calc: () => 3 - 1, note: 't for B / AB1' },
    { v: 4, calc: () => 1 + 3 * 1, note: 'X1 at t = 3' },
    { v: 3, calc: () => 0 + 3 * 1, note: 'X2 at t = 3, t from first two equations' }
  ]
});
