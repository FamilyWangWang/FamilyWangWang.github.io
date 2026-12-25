/* V-D05 · Wissen: Lagebeziehungen und Abstände / 位置关系与距离 / Relative positions and distances */
Lab.deep({
  id: 'V-D05',
  lead: {
    de: 'Zwei Geraden im Raum können identisch, parallel, schneidend oder [[windschief]] sein. Welcher Fall vorliegt, entscheidest du mit zwei Fragen: Sind die [[richtungsvektor|Richtungsvektoren]] Vielfache voneinander? Und gibt es einen gemeinsamen Punkt? Haben sie keinen gemeinsamen Punkt, so misst man den Abstand entlang der Verbindung, die auf beiden Geraden senkrecht steht.',
    zh: '空间中的两条直线可以重合、平行、相交或[[windschief]]。属于哪种情况，用两个问题来判断：[[richtungsvektor]]是否互为倍数？有没有公共点？如果两条直线没有公共点，就沿着与两条直线都垂直的连线来量距离。',
    en: 'Two lines in space can be identical, parallel, intersecting or [[windschief]]. Two questions decide which: are the [[richtungsvektor|direction vectors]] multiples of each other? And is there a common point? If there is no common point, the distance is measured along the connection that is perpendicular to both lines.'
  },
  seen: {
    de: `Die rote [[gerade_v|Gerade]] g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0) blieb die ganze Zeit fest. Weil die dritte Komponente des Richtungsvektors 0 ist, verläuft sie waagrecht in der Höhe x₃ = 1. Die blaue Gerade h hast du mit dem Schalter „Gerade h“ gewechselt und dabei die Ansicht gedreht.

Unter dem Bild stand jeweils, welche Lage vorliegt:

<table><tr><th>Fall</th><th>h: x⃗ = …</th><th>Ergebnis</th></tr><tr><td>parallel</td><td>(0 | 1 | 1) + s · (1 | 1 | 0)</td><td>kein gemeinsamer Punkt</td></tr><tr><td>identisch</td><td>(2 | 0 | 1) + s · (−2 | −2 | 0)</td><td>dieselbe Gerade</td></tr><tr><td>schneidend</td><td>(1 | −1 | 3) + s · (0 | 0 | −1)</td><td>S(1 | −1 | 1), t = 1, s = 2</td></tr><tr><td>windschief</td><td>(2 | 0 | 3) + s · (1 | −1 | 0)</td><td>kein gemeinsamer Punkt</td></tr></table>

Aus manchen Blickrichtungen sah es im windschiefen Fall so aus, als ob sich g und h kreuzen. Beim Drehen hast du gesehen: h läuft in der Höhe x₃ = 3 über g hinweg.

Dann hast du „kürzeste Verbindung zeigen“ eingeschaltet. Eine gestrichelte Strecke erschien: beim windschiefen Fall senkrecht nach oben, mit dem Abstand 2, beim parallelen Fall waagrecht zwischen den Geraden, mit dem Abstand 3/√2 ≈ 2,12.`,
    zh: `红色[[gerade_v]] g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0) 始终固定不动。由于方向向量的第三个分量是 0，它水平地位于高度 x₃ = 1 处。你用“直线 h”开关更换蓝色直线 h，同时旋转视角。

图下方每次都写明是哪种位置关系：

<table><tr><th>情况</th><th>h: x⃗ = …</th><th>结果</th></tr><tr><td>平行</td><td>(0 | 1 | 1) + s · (1 | 1 | 0)</td><td>没有公共点</td></tr><tr><td>重合</td><td>(2 | 0 | 1) + s · (−2 | −2 | 0)</td><td>同一条直线</td></tr><tr><td>相交</td><td>(1 | −1 | 3) + s · (0 | 0 | −1)</td><td>S(1 | −1 | 1)，t = 1，s = 2</td></tr><tr><td>异面</td><td>(2 | 0 | 3) + s · (1 | −1 | 0)</td><td>没有公共点</td></tr></table>

在异面情况下，从某些角度看，g 和 h 好像交叉在一起。转动视角后就看清了：h 在高度 x₃ = 3 处从 g 的上方越过。

接着你打开了“显示最短连线”。图中出现一条虚线段：异面时它竖直向上，距离是 2；平行时它水平地连接两条直线，距离是 3/√2 ≈ 2.12。`,
    en: `The red [[gerade_v|line]] g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0) stayed fixed all the time. Since the third component of its direction vector is 0, it runs horizontally at height x₃ = 1. You changed the blue line h with the "Line h" switch and turned the view.

Below the picture it said each time which position you had:

<table><tr><th>Case</th><th>h: x⃗ = …</th><th>Result</th></tr><tr><td>parallel</td><td>(0 | 1 | 1) + s · (1 | 1 | 0)</td><td>no common point</td></tr><tr><td>identical</td><td>(2 | 0 | 1) + s · (−2 | −2 | 0)</td><td>the same line</td></tr><tr><td>intersecting</td><td>(1 | −1 | 3) + s · (0 | 0 | −1)</td><td>S(1 | −1 | 1), t = 1, s = 2</td></tr><tr><td>skew</td><td>(2 | 0 | 3) + s · (1 | −1 | 0)</td><td>no common point</td></tr></table>

From some viewing directions it looked in the skew case as if g and h crossed. Turning the view showed: h passes over g at height x₃ = 3.

Then you switched on "Show shortest connection". A dashed segment appeared: in the skew case straight upwards, with distance 2; in the parallel case horizontally between the lines, with distance 3/√2 ≈ 2.12.`
  },
  why: {
    de: `**Erste Frage: die Richtung.** Ist v⃗ = k · u⃗ mit einer Zahl k ≠ 0, dann zeigen beide Geraden in dieselbe (oder genau entgegengesetzte) Richtung. Liegt dann ein Punkt von h auf g, so kommt man von ihm aus mit u⃗ zu allen Punkten beider Geraden: Sie sind identisch. Liegt er nicht auf g, kann es keinen gemeinsamen Punkt geben: Von ihm aus würde man mit u⃗ wieder beide Geraden vollständig durchlaufen, und dann läge auch jeder Punkt von h auf g. Die Geraden sind also parallel.

**Zweite Frage: ein gemeinsamer Punkt.** Sind die Richtungen verschieden, setzt man die Gleichungen gleich. Ein gemeinsamer Punkt braucht ein t auf g **und** ein s auf h. Die Vektorgleichung besteht aus **drei** Zeilen, hat aber nur **zwei** Unbekannte. Weil die Richtungen verschieden sind, gibt es immer zwei Zeilen, die t und s eindeutig festlegen; ob die übrige dritte dann auch stimmt, ist nicht selbstverständlich. Stimmt sie, hast du den Schnittpunkt. Stimmt sie nicht, sind die Geraden windschief.

In der Ebene gibt es nur zwei Zeilen für zwei Unbekannte, deshalb schneiden sich dort nicht parallele Geraden immer. Ein Alltagsbild für den Raum: Halte zwei Stifte über Kreuz, sodass sie sich berühren, und hebe einen an, ohne ihn zu drehen. Ihre Richtungen bleiben gleich, aber sie berühren sich nicht mehr.

**Warum steht die kürzeste Verbindung senkrecht?** Nimm eine Verbindung von einem Punkt P auf g zu einem Punkt Q auf h, die **nicht** senkrecht auf g steht. Fälle von Q das Lot auf g mit dem Fußpunkt F. Im rechtwinkligen Dreieck PFQ ist PQ die Hypotenuse, also ist FQ kürzer. PQ war also noch nicht die kürzeste Verbindung. Dasselbe gilt für h. Die kürzeste muss deshalb auf beiden Geraden senkrecht stehen, und das prüft man mit dem [[skalarprodukt|Skalarprodukt]]: Es ist dann jeweils 0.`,
    zh: `**第一个问题：方向。** 如果 v⃗ = k · u⃗，其中 k ≠ 0，那么两条直线指向相同（或正好相反）的方向。这时若 h 上有一点在 g 上，从它出发沿 u⃗ 就能走遍两条直线上的所有点：两者重合。若这一点不在 g 上，就不可能有公共点，否则从公共点出发沿 u⃗ 又能走遍两条直线，h 上的每个点就都在 g 上了。所以它们平行。

**第二个问题：公共点。** 如果方向不同，就把两个方程画等号。公共点需要 g 上的一个 t **和** h 上的一个 s。这个向量方程由**三**行组成，却只有**两**个未知数。由于方向不同，总能找到两行来唯一确定 t 和 s；剩下的第三行是否也成立，并不是理所当然的。成立，就得到交点；不成立，两条直线就是异面的。

在平面内只有两行、两个未知数，所以不平行的直线在那里总是相交。空间中的情形可以这样想象：拿两支笔交叉成十字，让它们互相接触，再把其中一支抬高，但不要转动它。它们的方向没变，却不再接触了。

**为什么最短连线是垂直的？** 取一条从 g 上的点 P 到 h 上的点 Q 的连线，假设它**不**垂直于 g。从 Q 向 g 作垂线，垂足为 F。在直角三角形 PFQ 中，PQ 是斜边，所以 FQ 更短。可见 PQ 还不是最短连线。对 h 也一样。因此最短连线必须与两条直线都垂直，这可以用[[skalarprodukt]]来检验：两个数量积都等于 0。`,
    en: `**First question: the direction.** If v⃗ = k · u⃗ with a number k ≠ 0, both lines point in the same (or exactly opposite) direction. If then a point of h lies on g, going from it along u⃗ reaches all points of both lines: they are identical. If it does not lie on g, there can be no common point: from such a point, going along u⃗ would again reach all of both lines, and then every point of h would lie on g. So the lines are parallel.

**Second question: a common point.** If the directions differ, you set the equations equal. A common point needs a t on g **and** an s on h. The vector equation consists of **three** rows but has only **two** unknowns. Since the directions differ, there are always two rows that fix t and s uniquely; whether the remaining third one then holds too is not automatic. If it holds, you have the point of intersection. If not, the lines are skew.

In a plane there are only two rows for two unknowns, so non-parallel lines always intersect there. A picture for space: hold two pens crosswise so that they touch, then lift one without turning it. Their directions stay the same, but they no longer touch.

**Why is the shortest connection perpendicular?** Take a connection from a point P on g to a point Q on h that is **not** perpendicular to g. Drop the perpendicular from Q onto g with foot F. In the right-angled triangle PFQ, PQ is the hypotenuse, so FQ is shorter. So PQ was not yet the shortest connection. The same holds for h. The shortest one must therefore be perpendicular to both lines, and you check this with the [[skalarprodukt|dot product]]: it is 0 in each case.`
  },
  formula: {
    intro: {
      de: 'Für windschiefe Geraden wählst du P auf g und Q auf h mit noch unbekannten Parametern t und s. Dann verlangst du, dass der Verbindungsvektor auf beiden Richtungen senkrecht steht. Das ergibt zwei Gleichungen für zwei Unbekannte.',
      zh: '对异面直线，取 g 上的点 P 和 h 上的点 Q，参数 t 和 s 暂时未知。然后要求连接向量与两个方向都垂直。这样得到含两个未知数的两个方程。',
      en: 'For skew lines you take P on g and Q on h with parameters t and s still unknown. Then you require the connecting vector to be perpendicular to both directions. This gives two equations for two unknowns.'
    },
    eq: '(q⃗ − p⃗) · u⃗ = 0    (q⃗ − p⃗) · v⃗ = 0    d = |q⃗ − p⃗|',
    read: {
      de: 'Verbindungsvektor mal Richtungsvektor gleich null, für beide Geraden; der Abstand ist der Betrag des Verbindungsvektors.',
      zh: '连接向量与方向向量的数量积为零（两条直线各一个方程）；距离是连接向量的模。',
      en: 'Connecting vector times direction vector equals zero, for both lines; the distance is the length of the connecting vector.'
    },
    symbols: [
      ['p⃗, q⃗', { de: 'Ortsvektoren der Punkte P auf g und Q auf h (mit t bzw. s)', zh: 'g 上的点 P 和 h 上的点 Q 的位置向量（分别含 t 和 s）', en: 'position vectors of the points P on g and Q on h (with t and s)' }],
      ['u⃗, v⃗', { de: 'Richtungsvektoren von g und h', zh: 'g 和 h 的方向向量', en: 'direction vectors of g and h' }],
      ['d', { de: 'Abstand der Geraden in Längeneinheiten', zh: '两直线的距离（长度单位）', en: 'distance of the lines in units of length' }]
    ],
    example: {
      de: `**Windschief:** P(t | t − 2 | 1), Q(2 + s | −s | 3), also q⃗ − p⃗ = (2 + s − t | 2 − s − t | 2).

Mit u⃗ = (1 | 1 | 0): 4 − 2t = 0, also t = 2. Mit v⃗ = (1 | −1 | 0): 2s = 0, also s = 0. Damit ist q⃗ − p⃗ = (0 | 0 | 2) und **d = 2**.

**Parallel:** Hier genügt ein Punkt Q(0 | 1 | 1) von h und eine Gleichung. q⃗ − p⃗ = (−t | 3 − t | 0), und mit u⃗ folgt 3 − 2t = 0, also t = 1,5. Dann ist q⃗ − p⃗ = (−1,5 | 1,5 | 0) und **d = √4,5 = 3/√2 ≈ 2,12**.`,
      zh: `**异面：** P(t | t − 2 | 1)，Q(2 + s | −s | 3)，所以 q⃗ − p⃗ = (2 + s − t | 2 − s − t | 2)。

与 u⃗ = (1 | 1 | 0) 相乘：4 − 2t = 0，所以 t = 2。与 v⃗ = (1 | −1 | 0) 相乘：2s = 0，所以 s = 0。于是 q⃗ − p⃗ = (0 | 0 | 2)，**d = 2**。

**平行：** 这时只需 h 上的一个点 Q(0 | 1 | 1) 和一个方程。q⃗ − p⃗ = (−t | 3 − t | 0)，与 u⃗ 相乘得 3 − 2t = 0，所以 t = 1.5。于是 q⃗ − p⃗ = (−1.5 | 1.5 | 0)，**d = √4.5 = 3/√2 ≈ 2.12**。`,
      en: `**Skew:** P(t | t − 2 | 1), Q(2 + s | −s | 3), so q⃗ − p⃗ = (2 + s − t | 2 − s − t | 2).

With u⃗ = (1 | 1 | 0): 4 − 2t = 0, so t = 2. With v⃗ = (1 | −1 | 0): 2s = 0, so s = 0. Hence q⃗ − p⃗ = (0 | 0 | 2) and **d = 2**.

**Parallel:** here one point Q(0 | 1 | 1) of h and one equation are enough. q⃗ − p⃗ = (−t | 3 − t | 0), and with u⃗ you get 3 − 2t = 0, so t = 1.5. Then q⃗ − p⃗ = (−1.5 | 1.5 | 0) and **d = √4.5 = 3/√2 ≈ 2.12**.`
    },
    deeper: {
      de: 'Abkürzung für windschiefe Geraden: Ein [[normalenvektor|Normalenvektor]] n⃗, der auf u⃗ und v⃗ senkrecht steht, gibt die Richtung der kürzesten Verbindung an. Mit den Stützvektoren a⃗ und b⃗ ist d = |(b⃗ − a⃗) · n⃗| / |n⃗|. Im Beispiel: n⃗ = (0 | 0 | 1), b⃗ − a⃗ = (2 | 2 | 2), also d = 2.',
      zh: '异面直线的简便算法：同时垂直于 u⃗ 和 v⃗ 的[[normalenvektor]] n⃗ 给出最短连线的方向。设两直线上定点的位置向量为 a⃗ 和 b⃗，则 d = |(b⃗ − a⃗) · n⃗| / |n⃗|。本例中 n⃗ = (0 | 0 | 1)，b⃗ − a⃗ = (2 | 2 | 2)，所以 d = 2。',
      en: 'Shortcut for skew lines: a [[normalenvektor|normal vector]] n⃗ perpendicular to u⃗ and v⃗ gives the direction of the shortest connection. With the support vectors a⃗ and b⃗, d = |(b⃗ − a⃗) · n⃗| / |n⃗|. In the example: n⃗ = (0 | 0 | 1), b⃗ − a⃗ = (2 | 2 | 2), so d = 2.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zwei Geraden, die nicht parallel sind, schneiden sich irgendwo.“', zh: '“两条直线只要不平行，就总会在某处相交。”', en: '"Two lines that are not parallel intersect somewhere."' },
      fix: {
        de: 'Das gilt nur in einer Ebene. Im Raum können sie windschief sein wie g und h in den Höhen 1 und 3. Die Geraden sind unendlich lang und treffen sich trotzdem nie.',
        zh: '这只在同一平面内成立。在空间中它们可以是异面的，就像高度分别为 1 和 3 的 g 与 h。直线无限长，却永远不相遇。',
        en: 'This holds only within one plane. In space they can be skew, like g and h at heights 1 and 3. The lines are infinitely long and still never meet.'
      }
    },
    {
      claim: { de: '„Beim Gleichsetzen nehme ich für beide Geraden den Parameter t.“', zh: '“画等号时，两条直线都用参数 t。”', en: '"When setting them equal I use the parameter t for both lines."' },
      fix: {
        de: 'Der Schnittpunkt wird auf g und h meist bei verschiedenen Parameterwerten erreicht, hier t = 1 und s = 2. Mit s = t käme aus Zeile 1 t = 1 und aus Zeile 3 t = 2: ein falscher Widerspruch.',
        zh: '交点在 g 和 h 上对应的参数值通常不同，这里是 t = 1、s = 2。如果令 s = t，第 1 行给出 t = 1，第 3 行给出 t = 2：得到错误的矛盾。',
        en: 'The point of intersection usually has different parameter values on g and h, here t = 1 and s = 2. With s = t, row 1 would give t = 1 and row 3 t = 2: a false contradiction.'
      }
    },
    {
      claim: { de: '„Ich habe t und s aus zwei Zeilen berechnet, also gibt es einen Schnittpunkt.“', zh: '“我已经用两行解出了 t 和 s，所以一定有交点。”', en: '"I got t and s from two rows, so there is a point of intersection."' },
      fix: {
        de: 'Erst die Probe in der dritten Zeile entscheidet. Beim windschiefen h liefern die ersten beiden Zeilen t = 2 und s = 0, die dritte lautet dann 1 = 3.',
        zh: '要代入第三行检验才能确定。对异面的 h，前两行给出 t = 2、s = 0，第三行却变成 1 = 3。',
        en: 'Only the check in the third row decides. For the skew h the first two rows give t = 2 and s = 0, and the third then reads 1 = 3.'
      }
    },
    {
      claim: { de: '„Andere Stützpunkte und andere Richtungsvektoren bedeuten andere Geraden.“', zh: '“定点不同、方向向量不同，就是不同的直线。”', en: '"Different support points and different direction vectors mean different lines."' },
      fix: {
        de: 'Im identischen Fall ist (2 | 0 | 1) der Punkt von g zu t = 2, und (−2 | −2 | 0) ist das −2-Fache von (1 | 1 | 0). Beide Gleichungen beschreiben dieselbe Gerade.',
        zh: '在重合情况中，(2 | 0 | 1) 是 g 上 t = 2 的点，(−2 | −2 | 0) 是 (1 | 1 | 0) 的 −2 倍。两个方程描述的是同一条直线。',
        en: 'In the identical case, (2 | 0 | 1) is the point of g at t = 2, and (−2 | −2 | 0) is −2 times (1 | 1 | 0). Both equations describe the same line.'
      }
    }
  ],
  life: {
    de: `**Brücken und Straßen:** Führt eine gerade Brücke schräg über eine gerade Straße, so kann man beide durch windschiefe Geraden modellieren. Auf der Karte kreuzen sie sich, im Raum liegt die Durchfahrtshöhe dazwischen.

**Flugrouten:** Die Flugsicherung hält Flugzeuge unter anderem durch verschiedene Höhen auseinander. Aber auch wenn sich zwei Flugbahnen wirklich schneiden, stoßen die Flugzeuge nur zusammen, wenn sie **zur selben Zeit** am Schnittpunkt sind. Sind t und s die Flugzeiten ab demselben Startzeitpunkt, so bedeutet t ≠ s am Schnittpunkt: gleicher Ort, aber zu verschiedenen Zeiten.

**Ausblick:** In der nächsten Lektion „Schatten und Parallelprojektion“ werden Sonnenstrahlen als parallele Geraden modelliert, und du untersuchst, wo sie Schatten entstehen lassen.`,
    zh: `**桥梁与道路：** 一座笔直的桥斜跨一条笔直的公路时，可以用两条异面直线来建模。在地图上它们交叉，在空间中两者之间隔着桥下的净空高度。

**航线：** 空中交通管制的办法之一，是让飞机保持在不同高度。而即使两条飞行轨迹真的相交，飞机也只有在**同一时刻**到达交点时才会相撞。如果 t 和 s 是从同一起始时刻算起的飞行时间，那么交点处 t ≠ s 就表示：地点相同，时间不同。

**预告：** 下一课“影子与平行投影”中，太阳光线被看作平行直线，你将研究它们在哪里形成影子。`,
    en: `**Bridges and roads:** when a straight bridge crosses a straight road at an angle, you can model the two by skew lines. On a map they cross; in space the clearance height lies between them.

**Flight routes:** one way air traffic control keeps aircraft apart is by different altitudes. But even if two flight paths really intersect, the aircraft only collide if they are at the point of intersection **at the same time**. If t and s are the flight times counted from the same starting moment, then t ≠ s at the point of intersection means: same place, but at different times.

**Looking ahead:** in the next lesson "Shadows and parallel projection", sun rays are modelled as parallel lines, and you study where they make shadows.`
  },
  quiz: [
    {
      q: { de: 'g: x⃗ = (1 | 2 | 0) + t · (1 | 0 | 1) und h: x⃗ = (3 | 2 | 0) + s · (−1 | 0 | 1). Was gilt?', zh: 'g: x⃗ = (1 | 2 | 0) + t · (1 | 0 | 1)，h: x⃗ = (3 | 2 | 0) + s · (−1 | 0 | 1)。下列哪项正确？', en: 'g: x⃗ = (1 | 2 | 0) + t · (1 | 0 | 1) and h: x⃗ = (3 | 2 | 0) + s · (−1 | 0 | 1). Which is true?' },
      options: [
        { de: 'Sie schneiden sich in S(2 | 2 | 1).', zh: '它们相交于 S(2 | 2 | 1)。', en: 'They intersect at S(2 | 2 | 1).' },
        { de: 'Sie schneiden sich in S(3 | 2 | 0).', zh: '它们相交于 S(3 | 2 | 0)。', en: 'They intersect at S(3 | 2 | 0).' },
        { de: 'Sie sind windschief.', zh: '它们异面。', en: 'They are skew.' },
        { de: 'Sie sind parallel.', zh: '它们平行。', en: 'They are parallel.' }
      ],
      answer: 0,
      explain: { de: 'Zeile 1: 1 + t = 3 − s. Zeile 3: t = s. Also t = s = 1. Zeile 2 lautet 2 = 2 und stimmt. S(2 | 2 | 1).', zh: '第 1 行：1 + t = 3 − s；第 3 行：t = s。所以 t = s = 1。第 2 行是 2 = 2，成立。S(2 | 2 | 1)。', en: 'Row 1: 1 + t = 3 − s. Row 3: t = s. So t = s = 1. Row 2 reads 2 = 2 and holds. S(2 | 2 | 1).' }
    },
    {
      q: { de: 'g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0) und h: x⃗ = (3 | 1 | 1) + s · (2 | 2 | 0). Wie liegen sie?', zh: 'g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0)，h: x⃗ = (3 | 1 | 1) + s · (2 | 2 | 0)。它们是什么位置关系？', en: 'g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0) and h: x⃗ = (3 | 1 | 1) + s · (2 | 2 | 0). How are they placed?' },
      options: [
        { de: 'identisch', zh: '重合', en: 'identical' },
        { de: 'parallel und verschieden', zh: '平行且不重合', en: 'parallel and distinct' },
        { de: 'schneidend in genau einem Punkt', zh: '恰好相交于一点', en: 'intersecting in exactly one point' },
        { de: 'windschief', zh: '异面', en: 'skew' }
      ],
      answer: 0,
      explain: { de: '(2 | 2 | 0) ist das Doppelte von (1 | 1 | 0). Punktprobe: Für t = 3 liefert g genau (3 | 1 | 1). Also identisch.', zh: '(2 | 2 | 0) 是 (1 | 1 | 0) 的 2 倍。点的检验：t = 3 时 g 上的点正是 (3 | 1 | 1)。所以重合。', en: '(2 | 2 | 0) is twice (1 | 1 | 0). Point test: for t = 3, g gives exactly (3 | 1 | 1). So they are identical.' }
    },
    {
      q: { de: 'g ist die x₁-Achse, h: x⃗ = (0 | 0 | 4) + s · (0 | 1 | 0). Wie groß ist der Abstand der beiden Geraden?', zh: 'g 是 x₁ 轴，h: x⃗ = (0 | 0 | 4) + s · (0 | 1 | 0)。两条直线的距离是多少？', en: 'g is the x₁-axis, h: x⃗ = (0 | 0 | 4) + s · (0 | 1 | 0). What is the distance between the two lines?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '0', zh: '0', en: '0' },
        { de: '2', zh: '2', en: '2' },
        { de: '√17', zh: '√17', en: '√17' }
      ],
      answer: 0,
      explain: { de: 'Die Strecke von (0 | 0 | 0) auf g zu (0 | 0 | 4) auf h steht auf (1 | 0 | 0) und (0 | 1 | 0) senkrecht. Sie ist 4 lang; die Geraden sind windschief.', zh: '从 g 上的 (0 | 0 | 0) 到 h 上的 (0 | 0 | 4) 的线段与 (1 | 0 | 0) 和 (0 | 1 | 0) 都垂直。长度是 4；两直线异面。', en: 'The segment from (0 | 0 | 0) on g to (0 | 0 | 4) on h is perpendicular to (1 | 0 | 0) and (0 | 1 | 0). Its length is 4; the lines are skew.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => (1 - 0) / 1, note: 'cut: t from row 1' },
    { v: 2, calc: () => 3 - 1, note: 'cut: s from row 3; also skew distance 3 − 1' },
    { v: 2.12, calc: () => 3 / Math.SQRT2, note: 'parallel distance' },
    { v: 2, calc: () => 4 / 2, note: 'skew: t from 4 − 2t = 0' },
    { v: 0, calc: () => 0 / 2, note: 'skew: s from 2s = 0' },
    { v: 1.5, calc: () => 3 / 2, note: 'parallel: t' },
    { v: 4.5, calc: () => 1.5 ** 2 + 1.5 ** 2, note: 'parallel: d squared' },
    { v: 1, calc: () => (3 - 1) / 2, note: 'quiz 1: t = s' },
    { v: 3, calc: () => (3 - 0) / 1, note: 'quiz 2: t' },
    { v: 4, calc: () => Math.hypot(0, 0, 4), note: 'quiz 3 distance' },
    { v: 17, calc: () => 1 + 4 ** 2, note: 'quiz 3 wrong option √17' }
  ]
});
