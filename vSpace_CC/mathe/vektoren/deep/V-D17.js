/* V-D17 · Wissen: Drehungen hintereinander / 旋转的复合 / Composing rotations */
Lab.deep({
  id: 'V-D17',
  lead: {
    de: 'Führst du zwei Drehungen nacheinander aus, so gehört dazu das **Produkt** der beiden [[matrix|Matrizen]]. Im Raum kommt es dabei im Allgemeinen auf die **Reihenfolge** an. Trotzdem lässt sich das Ergebnis immer durch **eine einzige** Drehung um eine feste Achse erreichen.',
    zh: '先后进行两次旋转，对应的是两个[[matrix]]的**乘积**。在空间中，**顺序**一般是重要的。尽管如此，结果总能用绕某条固定轴的**一次**旋转得到。',
    en: 'If you carry out two rotations one after the other, they correspond to the **product** of the two [[matrix|matrices]]. In space the **order** generally matters. Still, the result can always be reached by **one single** rotation about a fixed axis.'
  },
  seen: {
    de: `Im Labor lag ein Winkelstück aus Würfeln: roter Arm in x₁-, grüner in x₂-, blauer in x₃-Richtung. Du hast „Ablauf“ laufen lassen: zuerst 90° um die x₁-Achse, dann 90° um die x₃-Achse. Das Diagramm zeigte die Matrix der bisherigen Drehung. Ihre Spalten sind die Bilder von e⃗₁, e⃗₂, e⃗₃.

Danach hast du bei „Reihenfolge“ auf **erst x₃, dann x₁** gewechselt. Die Endlagen waren verschieden:

<table><tr><th>Reihenfolge</th><th>e⃗₁ ↦</th><th>e⃗₂ ↦</th><th>e⃗₃ ↦</th></tr><tr><td>erst x₁, dann x₃</td><td>e⃗₂</td><td>e⃗₃</td><td>e⃗₁</td></tr><tr><td>erst x₃, dann x₁</td><td>e⃗₃</td><td>−e⃗₁</td><td>−e⃗₂</td></tr></table>

Mit „Drehachse des Ergebnisses zeigen“ erschien für die erste Reihenfolge eine gelbe Achse. Die Anzeige meldete: eine einzige Drehung um 120° um die Achse (1 | 1 | 1). Bei der anderen Reihenfolge sind es ebenfalls 120°, aber um die Achse (1 | −1 | 1).

Zum Schluss hast du den Drehwinkel jeder Drehung auf 180° gestellt. Jetzt ergaben beide Reihenfolgen dasselbe: eine Drehung um 180° um die x₂-Achse.`,
    zh: `实验室里有一个由立方体组成的角形块：红色臂指向 x₁ 方向，绿色指向 x₂，蓝色指向 x₃。你让“进度”走完：先绕 x₁ 轴转 90°，再绕 x₃ 轴转 90°。图表显示到目前为止的旋转矩阵，它的各列就是 e⃗₁、e⃗₂、e⃗₃ 的像。

接着你把“顺序”换成**先 x₃ 后 x₁**。两个最终位置不同：

<table><tr><th>顺序</th><th>e⃗₁ ↦</th><th>e⃗₂ ↦</th><th>e⃗₃ ↦</th></tr><tr><td>先 x₁ 后 x₃</td><td>e⃗₂</td><td>e⃗₃</td><td>e⃗₁</td></tr><tr><td>先 x₃ 后 x₁</td><td>e⃗₃</td><td>−e⃗₁</td><td>−e⃗₂</td></tr></table>

打开“显示结果的旋转轴”后，第一种顺序出现一条黄色的轴。读数显示：绕轴 (1 | 1 | 1) 旋转 120° 的一次旋转。另一种顺序同样是 120°，但轴是 (1 | −1 | 1)。

最后你把每次旋转的角度设为 180°。这时两种顺序结果相同：绕 x₂ 轴旋转 180°。`,
    en: `In the lab there was an angle piece made of cubes: the red arm in the x₁ direction, the green one in x₂, the blue one in x₃. You let "Progress" run: first 90° about the x₁ axis, then 90° about the x₃ axis. The diagram showed the matrix of the rotation so far. Its columns are the images of e⃗₁, e⃗₂, e⃗₃.

Then you switched "Order" to **first x₃, then x₁**. The final positions were different:

<table><tr><th>Order</th><th>e⃗₁ ↦</th><th>e⃗₂ ↦</th><th>e⃗₃ ↦</th></tr><tr><td>first x₁, then x₃</td><td>e⃗₂</td><td>e⃗₃</td><td>e⃗₁</td></tr><tr><td>first x₃, then x₁</td><td>e⃗₃</td><td>−e⃗₁</td><td>−e⃗₂</td></tr></table>

With "Show the axis of the result" a yellow axis appeared for the first order. The readout said: a single rotation by 120° about the axis (1 | 1 | 1). For the other order it is also 120°, but about the axis (1 | −1 | 1).

Finally you set the angle of each rotation to 180°. Now both orders gave the same: a rotation by 180° about the x₂ axis.`
  },
  why: {
    de: `**Warum ein Produkt?** Die erste Drehung A macht aus v⃗ den Vektor A · v⃗. Die zweite Drehung B wirkt auf dieses Ergebnis: B · (A · v⃗). Matrizen darf man umklammern, also ist das (B · A) · v⃗. Die zuerst ausgeführte Drehung steht deshalb **rechts**.

**Warum sind die Spalten die Bilder?** Multipliziert man D mit e⃗₁ = (1 | 0 | 0), so bleibt genau die erste Spalte von D übrig. Bei e⃗₂ ist es die zweite, bei e⃗₃ die dritte. Jeder Vektor v⃗ = (x | y | z) ist x · e⃗₁ + y · e⃗₂ + z · e⃗₃, und D · v⃗ ist dieselbe Kombination der drei Spalten. Wer die Bilder der drei Arme kennt, kennt also die ganze Drehung. Deshalb genügt ein Blick auf das gedrehte Winkelstück, um die Matrix aufzuschreiben.

**Warum zählt die Reihenfolge?** D₁ sei die Drehung um x₁, D₃ die um x₃ (je 90°). Verfolge e⃗₁. Bei „erst x₁, dann x₃“ lässt die erste Drehung e⃗₁ liegen, denn es ist ihre Achse. Die zweite dreht es nach e⃗₂. Bei „erst x₃, dann x₁“ geht e⃗₁ zuerst nach e⃗₂, und dann dreht die x₁-Drehung es nach e⃗₃. Schon ein Vektor mit zwei verschiedenen Bildern zeigt: D₃ · D₁ ≠ D₁ · D₃. Lege ein Buch auf den Tisch und probiere beide Reihenfolgen aus.

**Warum gibt es immer eine Achse?** Eine Drehmatrix D erhält Längen und Winkel, also ist D · Dᵀ = E (Einheitsmatrix), und sie spiegelt nicht: [[determinante|det]] D = 1. Beides gilt dann auch für ein Produkt von Drehungen. Nun ist D − E = D − D · Dᵀ = D · (E − Dᵀ). Weil E − Dᵀ = (E − D)ᵀ ist und Transponieren die Determinante nicht ändert, folgt det(D − E) = det D · det((E − D)ᵀ) = det(E − D). Bei einer 3×3-Matrix ändert ein Faktor −1 das Vorzeichen der Determinante: det(E − D) = −det(D − E). Eine Zahl, die gleich ihrem Negativen ist, ist 0. Also hat (D − E) · v⃗ = 0⃗ eine Lösung v⃗ ≠ 0⃗. Dieser [[eigenvektor|Eigenvektor]] zum Eigenwert 1 bleibt fest: Er gibt die [[drehachse|Drehachse]] an.

**Warum sind halbe Drehungen hier eine Ausnahme?** Die 180°-Drehungen um x₁ und x₃ ändern nur Vorzeichen. Ihre Matrizen sind Diagonalmatrizen, und diese darf man vertauschen.`,
    zh: `**为什么是乘积？** 第一次旋转 A 把 v⃗ 变成 A · v⃗。第二次旋转 B 作用在这个结果上：B · (A · v⃗)。矩阵乘法可以改变括号位置，所以它等于 (B · A) · v⃗。因此先进行的旋转写在**右边**。

**为什么各列就是像？** 用 D 乘 e⃗₁ = (1 | 0 | 0)，剩下的正好是 D 的第一列；乘 e⃗₂ 得第二列，乘 e⃗₃ 得第三列。每个向量 v⃗ = (x | y | z) 都等于 x · e⃗₁ + y · e⃗₂ + z · e⃗₃，而 D · v⃗ 就是三个列向量的同样组合。所以知道三条臂的像，就知道了整个旋转。因此看一眼转过之后的角形块，就能写出矩阵。

**为什么顺序重要？** 记绕 x₁ 轴的旋转为 D₁，绕 x₃ 轴的旋转为 D₃（各转 90°）。跟踪 e⃗₁。按“先 x₁ 后 x₃”，第一次旋转不移动 e⃗₁，因为它就是旋转轴；第二次把它转到 e⃗₂。按“先 x₃ 后 x₁”，e⃗₁ 先到 e⃗₂，然后绕 x₁ 的旋转把它转到 e⃗₃。只要有一个向量的两个像不同，就说明 D₃ · D₁ ≠ D₁ · D₃。把一本书放在桌上，两种顺序都试一试。

**为什么总有一条轴？** 旋转矩阵 D 保持长度和角度，所以 D · Dᵀ = E（单位矩阵）；它也不作镜像，即[[determinante]] det D = 1。旋转的乘积同样满足这两点。现在 D − E = D − D · Dᵀ = D · (E − Dᵀ)，因为 E − Dᵀ = (E − D)ᵀ，而转置不改变行列式，所以 det(D − E) = det D · det((E − D)ᵀ) = det(E − D)。对 3×3 矩阵，整体乘以 −1 会改变行列式的符号：det(E − D) = −det(D − E)。一个数等于它的相反数，它就是 0。所以 (D − E) · v⃗ = 0⃗ 有解 v⃗ ≠ 0⃗。这个特征值 1 对应的[[eigenvektor]]保持不动，它给出[[drehachse]]。

**为什么这里的半圈旋转是例外？** 绕 x₁ 和 x₃ 的 180° 旋转只改变符号。它们的矩阵是对角矩阵，而对角矩阵可以交换。`,
    en: `**Why a product?** The first rotation A turns v⃗ into A · v⃗. The second rotation B acts on this result: B · (A · v⃗). Brackets may be moved in matrix multiplication, so this is (B · A) · v⃗. That is why the rotation done first stands on the **right**.

**Why are the columns the images?** If you multiply D by e⃗₁ = (1 | 0 | 0), exactly the first column of D is left. With e⃗₂ it is the second, with e⃗₃ the third. Every vector v⃗ = (x | y | z) is x · e⃗₁ + y · e⃗₂ + z · e⃗₃, and D · v⃗ is the same combination of the three columns. So if you know the images of the three arms, you know the whole rotation. That is why one look at the rotated angle piece is enough to write down the matrix.

**Why does the order count?** Let D₁ be the rotation about x₁ and D₃ the one about x₃ (90° each). Follow e⃗₁. With "first x₁, then x₃" the first rotation leaves e⃗₁ where it is, because it is its axis. The second turns it to e⃗₂. With "first x₃, then x₁", e⃗₁ first goes to e⃗₂, and then the x₁ rotation turns it to e⃗₃. A single vector with two different images already shows: D₃ · D₁ ≠ D₁ · D₃. Put a book on the table and try both orders.

**Why is there always an axis?** A rotation matrix D keeps lengths and angles, so D · Dᵀ = E (identity matrix), and it does not mirror: [[determinante|det]] D = 1. Both then also hold for a product of rotations. Now D − E = D − D · Dᵀ = D · (E − Dᵀ). Since E − Dᵀ = (E − D)ᵀ and transposing does not change a determinant, det(D − E) = det D · det((E − D)ᵀ) = det(E − D). For a 3×3 matrix, a factor −1 changes the sign of the determinant: det(E − D) = −det(D − E). A number that equals its own negative is 0. So (D − E) · v⃗ = 0⃗ has a solution v⃗ ≠ 0⃗. This [[eigenvektor|eigenvector]] with eigenvalue 1 stays fixed: it gives the [[drehachse|axis of rotation]].

**Why are half turns an exception here?** The 180° rotations about x₁ and x₃ only change signs. Their matrices are diagonal matrices, and these commute.`
  },
  formula: {
    intro: {
      de: 'Aus der Gesamtmatrix D liest du die Achse und den Drehwinkel φ ab. Für den Winkel genügt die Summe der Diagonaleinträge, die **Spur**.',
      zh: '从总矩阵 D 可以读出旋转轴和旋转角 φ。求角度只需要对角线元素之和，即矩阵的**迹**。',
      en: 'From the total matrix D you read off the axis and the angle of rotation φ. For the angle, the sum of the diagonal entries, the **trace**, is enough.'
    },
    eq: {
      de: 'D = B · A    D · v⃗ = v⃗    d₁₁ + d₂₂ + d₃₃ = 1 + 2 · cos φ',
      zh: 'D = B · A    D · v⃗ = v⃗    d₁₁ + d₂₂ + d₃₃ = 1 + 2 · cos φ',
      en: 'D = B · A    D · v⃗ = v⃗    d₁₁ + d₂₂ + d₃₃ = 1 + 2 · cos φ'
    },
    read: {
      de: 'D gleich B mal A. D mal v gleich v. Die Spur von D ist eins plus zwei mal Kosinus phi.',
      zh: 'D 等于 B 乘 A。D 乘 v 等于 v。D 的迹等于一加二倍的余弦 φ。',
      en: 'D equals B times A. D times v equals v. The trace of D is one plus two cosine phi.'
    },
    symbols: [
      ['A, B', { de: 'Matrizen der ersten und der zweiten Drehung', zh: '第一次和第二次旋转的矩阵', en: 'matrices of the first and the second rotation' }],
      ['v⃗', { de: 'Richtung der Drehachse (v⃗ ≠ 0⃗)', zh: '旋转轴的方向（v⃗ ≠ 0⃗）', en: 'direction of the axis of rotation (v⃗ ≠ 0⃗)' }],
      ['d₁₁, d₂₂, d₃₃', { de: 'Diagonaleinträge von D', zh: 'D 的对角线元素', en: 'diagonal entries of D' }],
      ['φ', { de: 'Drehwinkel, zwischen 0° und 180°', zh: '旋转角，在 0° 到 180° 之间', en: 'angle of rotation, between 0° and 180°' }]
    ],
    example: {
      de: `Erst 90° um x₁, dann 90° um x₃. Die Spalten von D sind e⃗₂, e⃗₃, e⃗₁. In der Diagonale stehen nur Nullen, die Spur ist 0.

0 = 1 + 2 · cos φ, also cos φ = −1/2 und **φ = 120°**.

Achse: D · (x | y | z) = (z | x | y). Das ist nur dann gleich (x | y | z), wenn x = y = z, also v⃗ = (1 | 1 | 1).`,
      zh: `先绕 x₁ 转 90°，再绕 x₃ 转 90°。D 的各列是 e⃗₂、e⃗₃、e⃗₁。对角线上全是零，迹为 0。

0 = 1 + 2 · cos φ，所以 cos φ = −1/2，**φ = 120°**。

旋转轴：D · (x | y | z) = (z | x | y)。只有当 x = y = z 时它才等于 (x | y | z)，所以 v⃗ = (1 | 1 | 1)。`,
      en: `First 90° about x₁, then 90° about x₃. The columns of D are e⃗₂, e⃗₃, e⃗₁. There are only zeros on the diagonal, so the trace is 0.

0 = 1 + 2 · cos φ, so cos φ = −1/2 and **φ = 120°**.

Axis: D · (x | y | z) = (z | x | y). This equals (x | y | z) only if x = y = z, so v⃗ = (1 | 1 | 1).`
    },
    deeper: {
      de: 'Warum 1 + 2 · cos φ? Wähle ein Koordinatensystem, dessen dritte Achse die Drehachse ist. Dort hat die Drehung die Diagonale cos φ, cos φ, 1. Die Spur ändert sich beim Wechsel des Koordinatensystems nicht. Deshalb gilt die Formel in jedem System. Den Drehsinn verrät die Spur allerdings nicht.',
      zh: '为什么是 1 + 2 · cos φ？选一个坐标系，使第三条轴就是旋转轴。在这个坐标系中，旋转矩阵的对角线是 cos φ、cos φ、1。更换坐标系时迹不变，所以公式在任何坐标系中都成立。不过，迹并不能告诉我们旋转方向。',
      en: 'Why 1 + 2 · cos φ? Choose a coordinate system whose third axis is the axis of rotation. There the rotation has the diagonal cos φ, cos φ, 1. The trace does not change when you change the coordinate system. So the formula holds in every system. The trace does not tell you the direction of turning, though.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Reihenfolge ist egal, wie bei der Addition von Vektoren.“', zh: '“顺序无所谓，就像向量加法一样。”', en: '"The order does not matter, as with adding vectors."' },
      fix: {
        de: 'Matrizen multipliziert man, und das Produkt ist im Allgemeinen nicht vertauschbar. Nach 90° um x₁ und x₃ zeigt der rote Arm je nach Reihenfolge in x₂- oder in x₃-Richtung.',
        zh: '旋转对应矩阵相乘，而矩阵乘积一般不可交换。绕 x₁ 和 x₃ 各转 90° 后，红色臂按顺序不同分别指向 x₂ 或 x₃ 方向。',
        en: 'Matrices are multiplied, and the product generally does not commute. After 90° about x₁ and x₃, the red arm points in the x₂ or the x₃ direction, depending on the order.'
      }
    },
    {
      claim: { de: '„In D₁ · D₃ wird zuerst D₁ ausgeführt, weil es links steht.“', zh: '“D₁ · D₃ 中先进行 D₁，因为它写在左边。”', en: '"In D₁ · D₃, D₁ is carried out first because it stands on the left."' },
      fix: {
        de: 'Der Vektor steht rechts: D₁ · D₃ · v⃗ = D₁ · (D₃ · v⃗). Zuerst wirkt D₃. Man liest das Produkt also von rechts nach links.',
        zh: '向量写在右边：D₁ · D₃ · v⃗ = D₁ · (D₃ · v⃗)。先作用的是 D₃。所以乘积要从右向左读。',
        en: 'The vector stands on the right: D₁ · D₃ · v⃗ = D₁ · (D₃ · v⃗). D₃ acts first. So you read the product from right to left.'
      }
    },
    {
      claim: { de: '„Zwei Drehungen um 90° ergeben zusammen eine Drehung um 180°.“', zh: '“两次 90° 旋转合起来就是一次 180° 旋转。”', en: '"Two rotations by 90° together make a rotation by 180°."' },
      fix: {
        de: 'Nur um dieselbe Achse und im selben Drehsinn ergeben 90° und 90° zusammen 180°. Bei den Achsen x₁ und x₃ kommen 120° um eine dritte Achse heraus.',
        zh: '只有绕同一条轴、沿同一方向旋转时，90° 加 90° 才是 180°。绕 x₁ 和 x₃ 两条轴时，结果是绕第三条轴转 120°。',
        en: 'Only about the same axis and in the same direction of turning do 90° and 90° make 180°. With the axes x₁ and x₃ you get 120° about a third axis.'
      }
    },
    {
      claim: { de: '„Zwei Drehungen im Raum sind niemals vertauschbar.“', zh: '“空间中的两个旋转永远不能交换。”', en: '"Two rotations in space never commute."' },
      fix: {
        de: 'Es gibt Ausnahmen: Drehungen um dieselbe Achse sind immer vertauschbar. Auch die beiden halben Drehungen um x₁ und x₃ sind es. Richtig ist: **im Allgemeinen** nicht.',
        zh: '有例外：绕同一条轴的旋转总可以交换，绕 x₁ 和 x₃ 的两个半圈旋转也可以。正确的说法是：**一般情况下**不能交换。',
        en: 'There are exceptions: rotations about the same axis always commute. So do the two half turns about x₁ and x₃. The correct statement is: **in general** they do not.'
      }
    }
  ],
  life: {
    de: `**Computergrafik:** Dreht eine Spielfigur sich und kippt danach, so rechnet das Programm die Drehungen zu einer Gesamtdrehung zusammen, oft als Matrix, oft auch mit sogenannten Quaternionen. Die Reihenfolge muss dabei stimmen.

**Zauberwürfel:** Drehst du zwei benachbarte Seiten nacheinander um 90°, so hängt das Muster davon ab, welche Seite zuerst dran war.

**Roboterarme und Raumfahrt:** Hier werden mehrere Drehungen um verschiedene Achsen verkettet, um eine Lage im Raum zu beschreiben. Beschreibt man die Lage mit den Winkeln dreier nacheinander ausgeführter Drehungen, kann etwas Überraschendes passieren. Davon handelt die nächste Lektion **„Euler-Winkel und Gimbal Lock“**.`,
    zh: `**计算机图形学：** 游戏角色先转身再倾斜时，程序把这些旋转合成一个总旋转，常用矩阵表示，也常用所谓的四元数。其中顺序必须正确。

**魔方：** 把两个相邻的面先后各转 90°，得到的图案取决于先转的是哪一面。

**机械臂与航天：** 这里要把绕不同轴的多个旋转复合起来，描述空间中的姿态。如果用依次进行的三次旋转的角度来描述，可能出现意想不到的情况。这就是下一课**“欧拉角与万向节锁”**的内容。`,
    en: `**Computer graphics:** when a game character turns and then tilts, the program combines the rotations into one total rotation, often as a matrix, often also with so-called quaternions. The order has to be right.

**Rubik's cube:** turn two neighbouring faces by 90° one after the other, and the pattern depends on which face came first.

**Robot arms and spaceflight:** here several rotations about different axes are chained to describe an orientation in space. If you use the angles of three successive rotations for this, something surprising can happen. That is the topic of the next lesson, **"Euler angles and gimbal lock"**.`
  },
  quiz: [
    {
      q: { de: 'D bildet e⃗₁ ↦ e⃗₂, e⃗₂ ↦ e⃗₃, e⃗₃ ↦ e⃗₁ ab. Du führst D dreimal nacheinander aus. Wo steht das Winkelstück?', zh: '旋转 D 满足 e⃗₁ ↦ e⃗₂，e⃗₂ ↦ e⃗₃，e⃗₃ ↦ e⃗₁。把 D 连续进行三次，角形块在哪里？', en: 'D maps e⃗₁ ↦ e⃗₂, e⃗₂ ↦ e⃗₃, e⃗₃ ↦ e⃗₁. You carry out D three times in a row. Where is the angle piece?' },
      options: [
        { de: 'Wieder in der Ausgangslage.', zh: '回到初始位置。', en: 'Back in the starting position.' },
        { de: 'Halb herumgedreht gegenüber dem Start.', zh: '相对初始位置转了半圈。', en: 'Turned half way round from the start.' },
        { de: 'In derselben Lage wie nach einmal D.', zh: '和进行一次 D 后的位置相同。', en: 'In the same position as after one D.' }
      ],
      answer: 0,
      explain: { de: 'Jeder Basisvektor wandert dreimal weiter und ist wieder bei sich. Das passt zu 3 · 120° = 360°.', zh: '每个基向量向后轮换三次，回到自身。这与 3 · 120° = 360° 一致。', en: 'Each basis vector moves on three times and is back at itself. This fits 3 · 120° = 360°.' }
    },
    {
      q: { de: 'Erst 90° um x₃, dann 90° um x₁, wie im Experiment. Wohin kommt der Vektor (1 | 0 | 0)?', zh: '和实验中一样，先绕 x₃ 转 90°，再绕 x₁ 转 90°。向量 (1 | 0 | 0) 到哪里？', en: 'First 90° about x₃, then 90° about x₁, as in the experiment. Where does the vector (1 | 0 | 0) go?' },
      options: [
        { de: '(0 | 0 | 1)', zh: '(0 | 0 | 1)', en: '(0 | 0 | 1)' },
        { de: '(0 | 1 | 0)', zh: '(0 | 1 | 0)', en: '(0 | 1 | 0)' },
        { de: '(1 | 0 | 0)', zh: '(1 | 0 | 0)', en: '(1 | 0 | 0)' },
        { de: '(0 | 0 | −1)', zh: '(0 | 0 | −1)', en: '(0 | 0 | −1)' }
      ],
      answer: 0,
      explain: { de: 'Die x₃-Drehung bringt (1 | 0 | 0) nach (0 | 1 | 0), die x₁-Drehung bringt das nach (0 | 0 | 1).', zh: '绕 x₃ 的旋转把 (1 | 0 | 0) 变为 (0 | 1 | 0)，绕 x₁ 的旋转再把它变为 (0 | 0 | 1)。', en: 'The x₃ rotation takes (1 | 0 | 0) to (0 | 1 | 0), and the x₁ rotation takes that to (0 | 0 | 1).' }
    },
    {
      q: { de: 'Eine Drehmatrix hat die Spur 1. Wie groß ist der Drehwinkel φ (zwischen 0° und 180°)?', zh: '一个旋转矩阵的迹为 1。旋转角 φ（在 0° 到 180° 之间）是多少？', en: 'A rotation matrix has trace 1. What is the angle of rotation φ (between 0° and 180°)?' },
      options: [
        { de: '90°', zh: '90°', en: '90°' },
        { de: '60°', zh: '60°', en: '60°' },
        { de: '120°', zh: '120°', en: '120°' },
        { de: '180°', zh: '180°', en: '180°' }
      ],
      answer: 0,
      explain: { de: '1 = 1 + 2 · cos φ, also cos φ = 0 und φ = 90°.', zh: '1 = 1 + 2 · cos φ，所以 cos φ = 0，φ = 90°。', en: '1 = 1 + 2 · cos φ, so cos φ = 0 and φ = 90°.' }
    }
  ],
  ledger: [
    { v: 90, calc: () => Math.round(Math.acos((1 - 1) / 2) * 180 / Math.PI), note: 'angle of each single rotation; quiz 3 with trace 1' },
    { v: 120, calc: () => Math.round(Math.acos((0 - 1) / 2) * 180 / Math.PI), note: 'angle of the composed rotation, trace 0' },
    { v: 180, calc: () => Math.round(Math.acos((-1 - 1) / 2) * 180 / Math.PI), note: 'two half turns, trace -1' },
    { v: -0.5, calc: () => (0 - 1) / 2, note: 'cos phi, written -1/2' },
    { v: 360, calc: () => 3 * 120, note: 'three times D' }
  ]
});
