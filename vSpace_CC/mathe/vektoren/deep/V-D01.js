/* V-D01 · Wissen: Vektoren als Verschiebungen / 向量：平移 / Vectors as translations */
Lab.deep({
  id: 'V-D01',
  lead: {
    de: 'Ein [[vektor]] sagt, **wie weit und in welche Richtung** verschoben wird – nicht, wo man anfängt. Mit drei Zahlen beschreibst du so eine [[verschiebung]] im Raum, und mit diesen Zahlen kannst du rechnen.',
    zh: '[[vektor]]说明的是**朝什么方向平移多远**，而不是从哪里出发。用三个数就能描述空间中的一次[[verschiebung]]，而且可以用这些数来计算。',
    en: 'A [[vektor]] says **how far and in which direction** something is moved – not where you start. With three numbers you describe such a [[verschiebung]] in space, and you can calculate with these numbers.'
  },
  seen: {
    de: `Im Koordinatensystem zeigt x₁ auf dich zu, x₂ nach rechts und x₃ nach oben. Am Anfang lag dort das rote Dreieck ABC, und der Vektor v⃗ = (2 | 1 | 1) verschob es auf das violette Dreieck A′B′C′:

<table><tr><th>Punkt</th><th>Bildpunkt</th></tr><tr><td>A(1 | −1 | 0)</td><td>A′(3 | 0 | 1)</td></tr><tr><td>B(3 | −1 | 0)</td><td>B′(5 | 0 | 1)</td></tr><tr><td>C(1 | 1 | 0)</td><td>C′(3 | 2 | 1)</td></tr></table>

Von jedem Punkt lief ein Pfeil zu seinem Bildpunkt. Alle drei Pfeile waren parallel, gleich lang und gleich gerichtet. Unten stand ihre Länge: ungefähr 2,45.

Danach solltest du das blaue Ziel treffen. Du hast die Regler v₁, v₂ und v₃ verstellt, bis v⃗ = (−2 | 2 | 2) war. Dann lag das Bild genau auf dem Ziel.

Als Nächstes hast du vorhergesagt, wohin A(1 | 0 | 0) bei v⃗ = (2 | −1 | 3) wandert: nach A′(3 | −1 | 3).

Dann ging es umgekehrt: A(1 | 1 | 0) sollte auf den blauen Punkt B(3 | 2 | 2) kommen. Der passende Vektor ist (2 | 1 | 2), seine Länge ist 3.

Zuletzt startete ein Pfeil im [[ursprung]] O und endete in P(2 | 3 | 3). Er hatte genau die Koordinaten von P.`,
    zh: `在坐标系中，x₁ 轴指向你，x₂ 轴向右，x₃ 轴向上。一开始那里有红色三角形 ABC，向量 v⃗ = (2 | 1 | 1) 把它平移成紫色三角形 A′B′C′：

<table><tr><th>点</th><th>像点</th></tr><tr><td>A(1 | −1 | 0)</td><td>A′(3 | 0 | 1)</td></tr><tr><td>B(3 | −1 | 0)</td><td>B′(5 | 0 | 1)</td></tr><tr><td>C(1 | 1 | 0)</td><td>C′(3 | 2 | 1)</td></tr></table>

每个点都有一个箭头指向它的像点。三个箭头互相平行、一样长、方向相同。下方显示了它们的长度：约 2.45。

接着你要对准蓝色目标。你调节 v₁、v₂、v₃，直到 v⃗ = (−2 | 2 | 2)，这时像正好落在目标上。

然后你预测了 A(1 | 0 | 0) 按 v⃗ = (2 | −1 | 3) 平移后的位置：A′(3 | −1 | 3)。

之后问题反了过来：要把 A(1 | 1 | 0) 移到蓝色的点 B(3 | 2 | 2) 上。所需的向量是 (2 | 1 | 2)，它的长度是 3。

最后，一个箭头从[[ursprung]] O 出发，指向 P(2 | 3 | 3)。它的坐标正好就是 P 的坐标。`,
    en: `In the coordinate system x₁ points towards you, x₂ to the right and x₃ up. At the start the red triangle ABC lay there, and the vector v⃗ = (2 | 1 | 1) moved it to the violet triangle A′B′C′:

<table><tr><th>Point</th><th>Image point</th></tr><tr><td>A(1 | −1 | 0)</td><td>A′(3 | 0 | 1)</td></tr><tr><td>B(3 | −1 | 0)</td><td>B′(5 | 0 | 1)</td></tr><tr><td>C(1 | 1 | 0)</td><td>C′(3 | 2 | 1)</td></tr></table>

An arrow ran from every point to its image. All three arrows were parallel, equally long and pointed the same way. Their length was shown below: about 2.45.

Next you had to hit the blue target. You changed the controls v₁, v₂ and v₃ until v⃗ = (−2 | 2 | 2). Then the image lay exactly on the target.

After that you predicted where A(1 | 0 | 0) goes with v⃗ = (2 | −1 | 3): to A′(3 | −1 | 3).

Then the question was turned round: A(1 | 1 | 0) had to reach the blue point B(3 | 2 | 2). The vector that does this is (2 | 1 | 2), and its length is 3.

Finally an arrow started at the [[ursprung]] O and ended at P(2 | 3 | 3). It had exactly the coordinates of P.`
  },
  why: {
    de: `**Eine Anweisung, viele Pfeile.** Eine Verschiebung behandelt alle Punkte gleich. Deshalb genügt eine einzige Angabe für die ganze Figur: (2 | 1 | 1) heißt „2 in x₁-Richtung, 1 in x₂-Richtung, 1 nach oben“. Jeder Pfeil mit dieser Länge und Richtung stellt denselben Vektor dar, egal wo er beginnt. Vergleiche es mit der Anweisung „zwei Schritte vor, einen nach rechts“: Sie gilt für jeden, der sie hört, auch wenn alle woanders stehen.

**Warum man koordinatenweise addiert.** Die drei Achsenrichtungen stehen senkrecht aufeinander. Ein Schritt in x₁-Richtung ändert nur die erste [[koordinate]], die beiden anderen bleiben gleich. Für x₂ und x₃ gilt dasselbe. Du kannst die drei Teilwege also nacheinander gehen und jede Koordinate für sich ausrechnen: Bildpunkt = Punkt + Vektor.

**Warum „Spitze minus Fuß“.** Gesucht ist der Vektor v⃗, der A nach B bringt, also A + v⃗ = B in jeder Koordinate. Stellst du jede dieser drei Gleichungen um, erhältst du v⃗ = B − A. Es gibt deshalb genau einen solchen Vektor.

**Warum die Figur ihre Form behält.** Verschiebe A und B beide um v⃗ und berechne den Vektor zwischen den Bildpunkten: (B + v⃗) − (A + v⃗) = B − A. Der Vektor v⃗ fällt heraus. Die Strecke A′B′ ist also genauso lang wie AB und parallel dazu. Das gilt für jede Seite, darum ist das Bilddreieck deckungsgleich mit dem alten.

**Woher die Länge kommt.** Das ist zweimal der Satz des Pythagoras. Die Schritte v₁ und v₂ stehen in der Bodenebene senkrecht aufeinander, ihre Diagonale hat das Quadrat v₁² + v₂². Senkrecht darauf kommt der Schritt v₃ nach oben. Im zweiten rechtwinkligen Dreieck ist deshalb |v⃗|² = v₁² + v₂² + v₃².

**Hintereinander verschieben.** Verschiebst du erst um u⃗ und dann um w⃗, so addiert sich in jeder Koordinate erst die eine und dann die andere Zahl. Das Ergebnis ist eine einzige Verschiebung um u⃗ + w⃗. Zu v⃗ gehört der Gegenvektor −v⃗ mit umgekehrten Vorzeichen; er macht die Verschiebung rückgängig. Zum Beispiel ergeben (2 | 1 | 1) und (−2 | −1 | −1) zusammen den Nullvektor (0 | 0 | 0), der jeden Punkt an seinem Platz lässt. Im Experiment hast du ihn zu Beginn der ersten Aufgabe gesehen: Solange alle drei Regler auf 0 standen, gab es weder Pfeile noch ein eigenes Bilddreieck.`,
    zh: `**一条指令，许多箭头。** 平移对所有点一视同仁，所以整个图形只需要一个说明：(2 | 1 | 1) 表示“沿 x₁ 方向 2 步，沿 x₂ 方向 1 步，向上 1 步”。任何具有这个长度和方向的箭头都代表同一个向量，不管它从哪里开始。这就像口令“向前两步，向右一步”：它对每个听到的人都适用，即使大家站在不同的地方。

**为什么坐标要逐个相加。** 三个坐标轴方向两两垂直。沿 x₁ 方向走一步只改变第一个[[koordinate]]，另外两个不变。x₂ 和 x₃ 也一样。所以你可以把三段路依次走完，每个坐标单独计算：像点 = 点 + 向量。

**为什么是“终点减起点”。** 要找把 A 送到 B 的向量 v⃗，也就是每个坐标都满足 A + v⃗ = B。把这三个等式分别移项，就得到 v⃗ = B − A。因此这样的向量恰好只有一个。

**为什么图形形状不变。** 把 A 和 B 都按 v⃗ 平移，再计算两个像点之间的向量：(B + v⃗) − (A + v⃗) = B − A。v⃗ 消掉了。所以线段 A′B′ 和 AB 一样长，并且互相平行。每条边都如此，因此像三角形和原三角形全等。

**长度公式从哪里来。** 就是用两次勾股定理。步子 v₁ 和 v₂ 在底面内互相垂直，它们的对角线的平方是 v₁² + v₂²。向上的步子 v₃ 又垂直于这条对角线。在第二个直角三角形中便有 |v⃗|² = v₁² + v₂² + v₃²。

**接连平移。** 先按 u⃗、再按 w⃗ 平移，每个坐标就先后加上两个数。结果等于一次按 u⃗ + w⃗ 的平移。v⃗ 有一个相反向量 −v⃗，各坐标符号相反；它能撤销这次平移。例如 (2 | 1 | 1) 与 (−2 | −1 | −1) 合起来是零向量 (0 | 0 | 0)，它让每个点都留在原处。实验中第一个任务开始时你见过它：三个调节器都是 0 时，既没有箭头，也没有单独的像三角形。`,
    en: `**One instruction, many arrows.** A translation treats all points alike. So a single description is enough for the whole figure: (2 | 1 | 1) means "2 in the x₁-direction, 1 in the x₂-direction, 1 up". Every arrow with this length and direction represents the same vector, wherever it starts. Compare it with the instruction "two steps forward, one to the right": it applies to everyone who hears it, even if they all stand in different places.

**Why you add coordinate by coordinate.** The three axis directions are perpendicular to each other. A step in the x₁-direction changes only the first [[koordinate]], the other two stay the same. The same holds for x₂ and x₃. So you can walk the three parts one after the other and work out each coordinate on its own: image point = point + vector.

**Why "tip minus tail".** We look for the vector v⃗ that takes A to B, so A + v⃗ = B in every coordinate. Rearrange each of these three equations and you get v⃗ = B − A. So there is exactly one such vector.

**Why the figure keeps its shape.** Move both A and B by v⃗ and work out the vector between the image points: (B + v⃗) − (A + v⃗) = B − A. The vector v⃗ cancels. So the segment A′B′ is as long as AB and parallel to it. This holds for every side, so the image triangle is congruent to the old one.

**Where the length comes from.** It is Pythagoras' theorem used twice. The steps v₁ and v₂ are perpendicular in the floor plane, and the square of their diagonal is v₁² + v₂². The step v₃ upwards is perpendicular to this diagonal. In the second right-angled triangle therefore |v⃗|² = v₁² + v₂² + v₃².

**Moving twice in a row.** If you move by u⃗ first and then by w⃗, each coordinate gets one number added and then the other. The result is a single translation by u⃗ + w⃗. For v⃗ there is the opposite vector −v⃗ with all signs reversed; it undoes the translation. For example (2 | 1 | 1) and (−2 | −1 | −1) together give the zero vector (0 | 0 | 0), which leaves every point where it is. You saw it at the start of the first task: as long as all three controls were at 0, there were no arrows and no separate image triangle.`
  },
  formula: {
    intro: {
      de: 'Drei Rechnungen genügen: Punkt verschieben, Vektor zwischen zwei Punkten, Länge.',
      zh: '掌握三种计算就够了：平移一个点、求两点间的向量、求长度。',
      en: 'Three calculations are enough: move a point, find the vector between two points, find the length.'
    },
    eq: 'P′ = P + v⃗    AB⃗ = B − A    |v⃗| = √(v₁² + v₂² + v₃²)',
    read: {
      de: 'Bildpunkt gleich Punkt plus Vektor. Vektor von A nach B gleich B minus A. Betrag von v gleich Wurzel aus der Summe der Quadrate seiner Koordinaten.',
      zh: '像点等于原来的点加向量。从 A 到 B 的向量等于 B 减 A。v 的模等于各坐标平方和的算术平方根。',
      en: 'Image point equals point plus vector. Vector from A to B equals B minus A. The magnitude of v is the square root of the sum of the squares of its coordinates.'
    },
    symbols: [
      ['P, P′', { de: 'Punkt und Bildpunkt', zh: '点和它的像点', en: 'point and image point' }],
      ['v⃗', { de: 'Verschiebungsvektor mit den Koordinaten v₁, v₂, v₃', zh: '平移向量，坐标为 v₁、v₂、v₃', en: 'translation vector with coordinates v₁, v₂, v₃' }],
      ['AB⃗', { de: 'Vektor, der A auf B verschiebt', zh: '把 A 平移到 B 的向量', en: 'vector that moves A to B' }],
      ['|v⃗|', { de: 'Länge (Betrag) des Vektors in Längeneinheiten des Koordinatensystems', zh: '向量的长度（模），单位是坐标系的长度单位', en: 'length (magnitude) of the vector in units of the coordinate system' }]
    ],
    example: {
      de: `Nimm A(1 | 1 | 0) und B(3 | 2 | 2) aus dem Experiment.

AB⃗ = (3 − 1 | 2 − 1 | 2 − 0) = (2 | 1 | 2)

Probe: A + AB⃗ = (1 + 2 | 1 + 1 | 0 + 2) = (3 | 2 | 2) = B.

Länge: |AB⃗| = √(2² + 1² + 2²) = √9 = **3**.

Beim ersten Vektor (2 | 1 | 1) ist die Länge √6 ≈ **2,45**.`,
      zh: `取实验中的 A(1 | 1 | 0) 和 B(3 | 2 | 2)。

AB⃗ = (3 − 1 | 2 − 1 | 2 − 0) = (2 | 1 | 2)

检验：A + AB⃗ = (1 + 2 | 1 + 1 | 0 + 2) = (3 | 2 | 2) = B。

长度：|AB⃗| = √(2² + 1² + 2²) = √9 = **3**。

第一个向量 (2 | 1 | 1) 的长度是 √6 ≈ **2.45**。`,
      en: `Take A(1 | 1 | 0) and B(3 | 2 | 2) from the experiment.

AB⃗ = (3 − 1 | 2 − 1 | 2 − 0) = (2 | 1 | 2)

Check: A + AB⃗ = (1 + 2 | 1 + 1 | 0 + 2) = (3 | 2 | 2) = B.

Length: |AB⃗| = √(2² + 1² + 2²) = √9 = **3**.

For the first vector (2 | 1 | 1) the length is √6 ≈ **2.45**.`
    },
    deeper: {
      de: 'Mit [[ortsvektor|Ortsvektoren]] schreibt man dasselbe so: AB⃗ = OB⃗ − OA⃗. Der Weg von A nach B führt erst rückwärts zum Ursprung (−OA⃗) und dann nach B (+OB⃗). Damit findest du auch den Mittelpunkt M der Strecke AB: Gehe von A den halben Vektor, OM⃗ = OA⃗ + ½ · AB⃗. Das ergibt OM⃗ = ½ · (OA⃗ + OB⃗).',
      zh: '用[[ortsvektor]]可以把它写成：AB⃗ = OB⃗ − OA⃗。从 A 到 B 的路可以先倒着回到原点（−OA⃗），再走到 B（+OB⃗）。由此还能求线段 AB 的中点 M：从 A 出发走半个向量，OM⃗ = OA⃗ + ½ · AB⃗，即 OM⃗ = ½ · (OA⃗ + OB⃗)。',
      en: 'With [[ortsvektor|position vectors]] the same reads: AB⃗ = OB⃗ − OA⃗. The way from A to B first goes backwards to the origin (−OA⃗) and then to B (+OB⃗). This also gives you the midpoint M of the segment AB: go half the vector from A, OM⃗ = OA⃗ + ½ · AB⃗. The result is OM⃗ = ½ · (OA⃗ + OB⃗).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zwei Pfeile an verschiedenen Stellen sind zwei verschiedene Vektoren.“', zh: '“位置不同的两个箭头就是两个不同的向量。”', en: '"Two arrows in different places are two different vectors."' },
      fix: {
        de: 'Nicht, wenn sie parallel, gleich lang und gleich gerichtet sind. Dann stellen sie **denselben** Vektor dar. Nur beim Ortsvektor legt man den Anfang fest, und zwar in den Ursprung.',
        zh: '如果它们平行、等长且方向相同，就不是：它们代表**同一个**向量。只有位置向量规定了起点，即原点。',
        en: 'Not if they are parallel, equally long and point the same way. Then they represent **the same** vector. Only for a position vector is the starting point fixed, namely at the origin.'
      }
    },
    {
      claim: { de: '„AB⃗ = A − B, man rechnet in der Reihenfolge der Buchstaben.“', zh: '“AB⃗ = A − B，按字母的顺序计算。”', en: '"AB⃗ = A − B, you calculate in the order of the letters."' },
      fix: {
        de: 'Richtig ist B − A. Probe: Zu A addiert muss B herauskommen. A − B liefert den Gegenvektor BA⃗, der von B nach A zeigt.',
        zh: '正确的是 B − A。检验：它加到 A 上必须得到 B。A − B 给出的是相反向量 BA⃗，从 B 指向 A。',
        en: 'B − A is right. Check: added to A it must give B. A − B gives the opposite vector BA⃗, which points from B to A.'
      }
    },
    {
      claim: { de: '„Der Vektor (2 | 1 | 2) hat die Länge 2 + 1 + 2 = 5.“', zh: '“向量 (2 | 1 | 2) 的长度是 2 + 1 + 2 = 5。”', en: '"The vector (2 | 1 | 2) has length 2 + 1 + 2 = 5."' },
      fix: {
        de: '5 ist der Weg, wenn du die drei Teilstrecken einzeln entlang der Achsenrichtungen gehst. Der Pfeil ist die direkte Verbindung: √9 = 3.',
        zh: '5 是沿坐标轴方向分三段走的路程。箭头是直接连线：√9 = 3。',
        en: '5 is the distance if you walk the three parts one by one along the axis directions. The arrow is the direct connection: √9 = 3.'
      }
    },
    {
      claim: { de: '„Bei der Länge von (−2 | 2 | 2) wird das Quadrat der ersten Zahl abgezogen: √(−4 + 4 + 4).“', zh: '“求 (−2 | 2 | 2) 的长度时，第一项要减掉：√(−4 + 4 + 4)。”', en: '"For (−2 | 2 | 2) the first number is subtracted in the length: √(−4 + 4 + 4)."' },
      fix: {
        de: 'Man quadriert die ganze Koordinate mit Vorzeichen: (−2)² = +4. Die Länge ist √12 ≈ 3,46. Das Vorzeichen sagt nur, in welche Richtung es geht.',
        zh: '要连同符号一起平方：(−2)² = +4。长度是 √12 ≈ 3.46。符号只说明朝哪个方向走。',
        en: 'You square the whole coordinate including its sign: (−2)² = +4. The length is √12 ≈ 3.46. The sign only says which way you go.'
      }
    }
  ],
  life: {
    de: `**Computergrafik:** Wird in einem Spiel ein starrer Gegenstand verschoben, ohne ihn zu drehen, dann wird zu den Koordinaten aller seiner Eckpunkte derselbe Vektor addiert.

**Schach:** Ein Zug des Springers ist eine Verschiebung in der Ebene, zum Beispiel 2 Felder nach rechts und 1 Feld nach vorn. Dieselbe Anweisung passt zu vielen Startfeldern.

**Navigation:** Fliegt eine Drohne 30 m nach Osten und 40 m nach Norden in gleicher Höhe, ist sie vom Start 50 m in gerader Linie entfernt.

In der nächsten Lektion **Geraden im Raum** addierst du zu einem Ortsvektor Vielfache eines festen Vektors und erreichst so alle Punkte einer Geraden.`,
    zh: `**计算机图形：** 游戏里一个刚性物体只平移、不旋转时，它所有顶点的坐标都加上同一个向量。

**国际象棋：** 马走一步就是平面内的一次平移，例如向右 2 格、向前 1 格。同一条指令适用于许多起始格。

**导航：** 无人机保持高度不变，向东飞 30 m、再向北飞 40 m，它离起点的直线距离是 50 m。

下一课**空间中的直线**里，你会在一个位置向量上加某个固定向量的各种倍数，从而得到一条直线上的所有点。`,
    en: `**Computer graphics:** when a rigid object in a game is moved without turning it, the same vector is added to the coordinates of all its corner points.

**Chess:** a knight's move is a translation in the plane, for example 2 squares to the right and 1 square forward. The same instruction fits many starting squares.

**Navigation:** if a drone flies 30 m east and 40 m north at the same height, it is 50 m from the start in a straight line.

In the next lesson **Lines in space** you add multiples of a fixed vector to a position vector and so reach all points of a line.`
  },
  quiz: [
    {
      q: { de: 'P(4 | −1 | 2) wird um v⃗ = (−3 | 2 | 1) verschoben. Wie lautet der Bildpunkt?', zh: 'P(4 | −1 | 2) 按 v⃗ = (−3 | 2 | 1) 平移。像点是什么？', en: 'P(4 | −1 | 2) is moved by v⃗ = (−3 | 2 | 1). What is the image point?' },
      options: [
        { de: 'P′(1 | 1 | 3)', zh: 'P′(1 | 1 | 3)', en: 'P′(1 | 1 | 3)' },
        { de: 'P′(7 | −3 | 1)', zh: 'P′(7 | −3 | 1)', en: 'P′(7 | −3 | 1)' },
        { de: 'P′(−7 | 3 | −1)', zh: 'P′(−7 | 3 | −1)', en: 'P′(−7 | 3 | −1)' },
        { de: 'P′(1 | −3 | 3)', zh: 'P′(1 | −3 | 3)', en: 'P′(1 | −3 | 3)' }
      ],
      answer: 0,
      explain: { de: 'Koordinatenweise addieren: (4 − 3 | −1 + 2 | 2 + 1) = (1 | 1 | 3).', zh: '坐标逐个相加：(4 − 3 | −1 + 2 | 2 + 1) = (1 | 1 | 3)。', en: 'Add coordinate by coordinate: (4 − 3 | −1 + 2 | 2 + 1) = (1 | 1 | 3).' }
    },
    {
      q: { de: 'Wie weit sind A(1 | 2 | −1) und B(3 | 0 | 0) voneinander entfernt?', zh: 'A(1 | 2 | −1) 和 B(3 | 0 | 0) 相距多远？', en: 'How far apart are A(1 | 2 | −1) and B(3 | 0 | 0)?' },
      options: [
        { de: '3', zh: '3', en: '3' },
        { de: '1', zh: '1', en: '1' },
        { de: '5', zh: '5', en: '5' },
        { de: '9', zh: '9', en: '9' }
      ],
      answer: 0,
      explain: { de: 'AB⃗ = (2 | −2 | 1), also |AB⃗| = √(4 + 4 + 1) = √9 = 3.', zh: 'AB⃗ = (2 | −2 | 1)，所以 |AB⃗| = √(4 + 4 + 1) = √9 = 3。', en: 'AB⃗ = (2 | −2 | 1), so |AB⃗| = √(4 + 4 + 1) = √9 = 3.' }
    },
    {
      q: { de: 'Welcher Pfeil stellt denselben Vektor dar wie der Pfeil von O(0 | 0 | 0) nach P(1 | 2 | 2)?', zh: '哪个箭头和从 O(0 | 0 | 0) 指向 P(1 | 2 | 2) 的箭头代表同一个向量？', en: 'Which arrow represents the same vector as the arrow from O(0 | 0 | 0) to P(1 | 2 | 2)?' },
      options: [
        { de: 'von (3 | 1 | 0) nach (4 | 3 | 2)', zh: '从 (3 | 1 | 0) 到 (4 | 3 | 2)', en: 'from (3 | 1 | 0) to (4 | 3 | 2)' },
        { de: 'von (4 | 3 | 2) nach (3 | 1 | 0)', zh: '从 (4 | 3 | 2) 到 (3 | 1 | 0)', en: 'from (4 | 3 | 2) to (3 | 1 | 0)' },
        { de: 'von (1 | 1 | 1) nach (1 | 2 | 2)', zh: '从 (1 | 1 | 1) 到 (1 | 2 | 2)', en: 'from (1 | 1 | 1) to (1 | 2 | 2)' },
        { de: 'von (1 | 2 | 2) nach (2 | 4 | 3)', zh: '从 (1 | 2 | 2) 到 (2 | 4 | 3)', en: 'from (1 | 2 | 2) to (2 | 4 | 3)' }
      ],
      answer: 0,
      explain: { de: 'Spitze minus Fuß: (4 − 3 | 3 − 1 | 2 − 0) = (1 | 2 | 2). Der umgekehrte Pfeil ist der Gegenvektor, die anderen beiden ergeben (0 | 1 | 1) und (1 | 2 | 1).', zh: '终点减起点：(4 − 3 | 3 − 1 | 2 − 0) = (1 | 2 | 2)。反过来的箭头是相反向量，另外两个分别得到 (0 | 1 | 1) 和 (1 | 2 | 1)。', en: 'Tip minus tail: (4 − 3 | 3 − 1 | 2 − 0) = (1 | 2 | 2). The reversed arrow is the opposite vector, the other two give (0 | 1 | 1) and (1 | 2 | 1).' }
    }
  ],
  ledger: [
    { v: 2.45, calc: () => Math.hypot(2, 1, 1), note: 'length of (2|1|1), sim readout' },
    { v: 6, calc: () => 2 * 2 + 1 + 1, note: '|v|² for (2|1|1)' },
    { v: 3, calc: () => Math.hypot(2, 1, 2), note: 'length of AB, also quiz 2' },
    { v: 9, calc: () => 4 + 1 + 4, note: 'sum of squares (2|1|2)' },
    { v: 5, calc: () => 2 + 1 + 2, note: 'mistake: sum of coordinates' },
    { v: 12, calc: () => 4 + 4 + 4, note: 'sum of squares (−2|2|2)' },
    { v: 3.46, calc: () => Math.hypot(-2, 2, 2), note: 'length of (−2|2|2)' },
    { v: 50, calc: () => Math.hypot(30, 40), note: 'drone distance in m' },
    { v: 30, calc: () => 30, note: 'drone example, given: east (m)' },
    { v: 40, calc: () => 40, note: 'drone example, given: north (m)' }
  ]
});
