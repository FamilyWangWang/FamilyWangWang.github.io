/* V-D08 · Wissen: Matrizen als Abbildungen / 矩阵：空间中的变换 / Matrices as maps */
Lab.deep({
  id: 'V-D08',
  lead: {
    de: 'Eine 3×3-[[matrix]] M ist eine Rechenvorschrift, die jedem Punkt P des Raums einen Bildpunkt P′ = M · P zuordnet. Die ganze Abbildung steckt in drei Vektoren: Die **Spalten** von M sind die Bilder der Einheitsvektoren.',
    zh: '3×3 的[[matrix]] M 是一条计算规则：它给空间中的每个点 P 指定一个像点 P′ = M · P。整个变换就藏在三个向量里：M 的各**列**是三个单位向量的像。',
    en: 'A 3×3 [[matrix]] M is a rule that assigns to every point P in space an image point P′ = M · P. The whole map is contained in three vectors: the **columns** of M are the images of the unit vectors.'
  },
  seen: {
    de: `Du hast mit einem Würfel der Kantenlänge 2 an der Ecke O begonnen. Bei der Einheitsmatrix blieb jeder Punkt, wo er war. Die gestrichelten Kanten zeigen im Bild immer den ursprünglichen Würfel, die farbigen Flächen sein Bild.

Dann hast du fünf Abbildungen ausprobiert. Unter dem Regler standen dabei det M und das Volumen. Einige Einstellungen:

<table><tr><th>Abbildung</th><th>det M</th><th>Volumen</th></tr><tr><td>Streckung in x₃-Richtung, k = 2</td><td>2</td><td>8 → 16</td></tr><tr><td>Drehung, φ = 90°</td><td>1</td><td>8 → 8</td></tr><tr><td>Scherung, q = 1</td><td>1</td><td>8 → 8</td></tr><tr><td>Spiegelung</td><td>−1</td><td>8 → 8</td></tr><tr><td>Projektion, q = 1</td><td>0</td><td>8 → 0</td></tr></table>

Bei der **Drehung** um 90° um die x₃-Achse hast du die Spalten (0 | 1 | 0), (−1 | 0 | 0) und (0 | 0 | 1) abgelesen. Bei der **Scherung** wurden die Schichten des Würfels zur Seite geschoben, das Volumen blieb gleich. Bei der **Projektion** mit q = 1 wurde der Würfel zu seinem Schatten auf dem Boden plattgedrückt.`,
    zh: `开始时是一个棱长为 2、有一个顶点在 O 的正方体。在单位矩阵下，每个点都留在原地。图中的虚线棱始终表示原来的正方体，彩色的面是它的像。

接着你试了五种变换。滑块下面同时显示 det M 和体积。几种设置如下：

<table><tr><th>变换</th><th>det M</th><th>体积</th></tr><tr><td>x₃ 方向伸缩，k = 2</td><td>2</td><td>8 → 16</td></tr><tr><td>旋转，φ = 90°</td><td>1</td><td>8 → 8</td></tr><tr><td>错切，q = 1</td><td>1</td><td>8 → 8</td></tr><tr><td>镜像</td><td>−1</td><td>8 → 8</td></tr><tr><td>投影，q = 1</td><td>0</td><td>8 → 0</td></tr></table>

绕 x₃ 轴**旋转** 90° 时，你读出的各列是 (0 | 1 | 0)、(−1 | 0 | 0) 和 (0 | 0 | 1)。**错切**时，正方体的各层被推向一侧，体积不变。q = 1 的**投影**则把正方体压扁成它在地面上的影子。`,
    en: `You started with a cube of edge length 2 with a corner at O. Under the identity matrix every point stayed where it was. In the picture the dashed edges always show the original cube, the coloured faces its image.

Then you tried five maps. Below the slider you saw det M and the volume. Some settings:

<table><tr><th>Map</th><th>det M</th><th>Volume</th></tr><tr><td>Stretch in x₃-direction, k = 2</td><td>2</td><td>8 → 16</td></tr><tr><td>Rotation, φ = 90°</td><td>1</td><td>8 → 8</td></tr><tr><td>Shear, q = 1</td><td>1</td><td>8 → 8</td></tr><tr><td>Reflection</td><td>−1</td><td>8 → 8</td></tr><tr><td>Projection, q = 1</td><td>0</td><td>8 → 0</td></tr></table>

For the **rotation** by 90° about the x₃-axis you read off the columns (0 | 1 | 0), (−1 | 0 | 0) and (0 | 0 | 1). In the **shear** the layers of the cube were pushed sideways and the volume stayed the same. The **projection** with q = 1 squashed the cube into its shadow on the ground.`
  },
  why: {
    de: `**So wird gerechnet.** Für den Bildpunkt nimmst du jede Zeile von M und multiplizierst sie mit den Koordinaten von P, wie beim [[skalarprodukt|Skalarprodukt]]: erste Zahl mal x₁, zweite mal x₂, dritte mal x₃, dann addieren. Jede Zeile liefert eine Koordinate von P′.

**Warum stehen in den Spalten die Bilder der Einheitsvektoren?** Setze e⃗₁ = (1 | 0 | 0) ein. In jeder Zeile wird die erste Zahl mit 1 malgenommen, die anderen mit 0. Übrig bleiben die ersten Zahlen aller drei Zeilen, also die erste Spalte. Für e⃗₂ und e⃗₃ geht es genauso.

**Warum genügen diese drei Vektoren?** Jeder Ortsvektor lässt sich zerlegen: x⃗ = x₁ e⃗₁ + x₂ e⃗₂ + x₃ e⃗₃. Schreibst du die Zeilenrechnung aus und sortierst nach x₁, x₂ und x₃, erhältst du M · x⃗ = x₁ · M e⃗₁ + x₂ · M e⃗₂ + x₃ · M e⃗₃. Du gehst also dieselben Anteile wie vorher, nur entlang der Bildvektoren. Ein Vergleich: Ein Weg ist als „so viele Schritte nach vorn, nach rechts, nach oben“ beschrieben. Die Matrix legt neu fest, wie jeder der drei Schritte aussieht. Die Anzahlen bleiben.

**Was bedeutet linear?** Aus der Zeilenrechnung folgt M · (a⃗ + b⃗) = M a⃗ + M b⃗ und M · (r a⃗) = r · M a⃗. Ein Punkt einer Geraden hat den Ortsvektor p⃗ + t u⃗. Sein Bild ist M p⃗ + t · M u⃗. Das ist wieder eine Gerade, falls M u⃗ nicht der Nullvektor ist. Sonst schrumpft die Gerade zu einem Punkt, wie bei der Projektion die Geraden in Sonnenrichtung. Parallele Geraden kann man mit demselben Richtungsvektor u⃗ schreiben. Ist M u⃗ nicht der Nullvektor, haben auch die Bilder den gemeinsamen Richtungsvektor M u⃗: Sie sind parallel oder fallen zusammen. Ist M u⃗ = 0⃗, wird jede der Geraden zu einem Punkt. Und M · 0⃗ = 0⃗: Der Ursprung bleibt liegen.

**Die Drehmatrix.** Beim Drehen um die x₃-Achse um den Winkel φ wandert die Spitze von e⃗₁ auf dem Einheitskreis nach (cos φ | sin φ | 0). Der Vektor e⃗₂ liegt 90° weiter und landet bei (−sin φ | cos φ | 0). e⃗₃ liegt auf der Drehachse und bleibt. Damit hast du alle drei Spalten. Bei φ = 45° zeigt das Labor die gerundeten Werte 0,71 und −0,71.

**Die Determinante und das Volumen.** Der Würfel wird auf den Körper abgebildet, den die Bilder seiner drei Kanten aufspannen. Die [[determinante]] sagt, mit welchem Faktor sich das Volumen dabei ändert: |det M|. Bei der Streckung mit k = 2 ist das sofort klar: Grundfläche gleich, Höhe doppelt. Bei der Scherung x₂′ = x₂ + q · x₃ wird jede waagrechte Schicht nur verschoben. Alle Querschnitte behalten ihren Flächeninhalt, nach dem Prinzip von Cavalieri bleibt also das Volumen. Ein negatives Vorzeichen zeigt, dass sich die Orientierung umkehrt: Aus einer rechten Hand wird eine linke. Ist det M = 0, so liegen die drei Bildvektoren in einer Ebene (oder sogar auf einer Geraden), und der Würfel wird flach.`,
    zh: `**计算方法。** 求像点时，取 M 的每一行与 P 的坐标相乘，做法和[[skalarprodukt]]一样：第一个数乘 x₁，第二个乘 x₂，第三个乘 x₃，再相加。每一行给出 P′ 的一个坐标。

**为什么各列是单位向量的像？** 代入 e⃗₁ = (1 | 0 | 0)。每一行中第一个数乘 1，其余的乘 0。剩下的就是三行各自的第一个数，也就是第一列。e⃗₂ 和 e⃗₃ 同理。

**为什么这三个向量就够了？** 每个位置向量都能分解：x⃗ = x₁ e⃗₁ + x₂ e⃗₂ + x₃ e⃗₃。把按行计算的式子写开，再按 x₁、x₂、x₃ 整理，就得到 M · x⃗ = x₁ · M e⃗₁ + x₂ · M e⃗₂ + x₃ · M e⃗₃。也就是说，各个分量的份数和原来一样，只是改沿像向量走。打个比方：一条路线描述为“向前几步、向右几步、向上几步”。矩阵重新规定这三种步子各是什么样，步数保持不变。

**什么叫线性？** 由按行计算可得 M · (a⃗ + b⃗) = M a⃗ + M b⃗，以及 M · (r a⃗) = r · M a⃗。直线上一点的位置向量是 p⃗ + t u⃗，它的像是 M p⃗ + t · M u⃗。只要 M u⃗ 不是零向量，这仍是一条直线；否则整条直线缩成一个点，例如投影时沿太阳光方向的直线。平行直线可以用同一个方向向量 u⃗ 来表示。如果 M u⃗ 不是零向量，它们的像也有公共的方向向量 M u⃗：这些像互相平行或重合。如果 M u⃗ = 0⃗，每条直线都缩成一个点。又因为 M · 0⃗ = 0⃗，原点保持不动。

**旋转矩阵。** 绕 x₃ 轴旋转角 φ 时，e⃗₁ 的端点沿单位圆走到 (cos φ | sin φ | 0)。向量 e⃗₂ 比它超前 90°，落到 (−sin φ | cos φ | 0)。e⃗₃ 在转轴上，保持不变。这样三列就都有了。φ = 45° 时，实验室显示舍入后的值 0.71 和 −0.71。

**行列式与体积。** 正方体被映射成由它三条棱的像所张成的立体。[[determinante]]说明体积按什么倍数变化：|det M|。k = 2 的伸缩一看便知：底面积不变，高变成两倍。错切 x₂′ = x₂ + q · x₃ 只是把每个水平薄层平移，各截面面积不变，由祖暅原理，体积也不变。负号表示定向反过来了：右手变成左手。如果 det M = 0，三个像向量就在同一平面内（甚至在同一直线上），正方体被压扁。`,
    en: `**How to calculate.** For the image point you take each row of M and multiply it with the coordinates of P, just like the [[skalarprodukt|dot product]]: first number times x₁, second times x₂, third times x₃, then add. Each row gives one coordinate of P′.

**Why are the images of the unit vectors in the columns?** Insert e⃗₁ = (1 | 0 | 0). In every row the first number is multiplied by 1, the others by 0. What remains are the first numbers of all three rows, that is, the first column. e⃗₂ and e⃗₃ work the same way.

**Why are these three vectors enough?** Every position vector can be split up: x⃗ = x₁ e⃗₁ + x₂ e⃗₂ + x₃ e⃗₃. If you write out the row calculation and sort by x₁, x₂ and x₃, you get M · x⃗ = x₁ · M e⃗₁ + x₂ · M e⃗₂ + x₃ · M e⃗₃. So you take the same amounts as before, only along the image vectors. A comparison: a route is described as “so many steps forward, to the right, upwards”. The matrix redefines what each of the three steps looks like. The counts stay.

**What does linear mean?** The row calculation gives M · (a⃗ + b⃗) = M a⃗ + M b⃗ and M · (r a⃗) = r · M a⃗. A point of a line has the position vector p⃗ + t u⃗. Its image is M p⃗ + t · M u⃗. This is again a line, provided M u⃗ is not the zero vector. Otherwise the line shrinks to a point, like the lines in the sun direction under the projection. Parallel lines can be written with the same direction vector u⃗. If M u⃗ is not the zero vector, their images also share the direction vector M u⃗: they are parallel or coincide. If M u⃗ = 0⃗, each of the lines becomes a point. And M · 0⃗ = 0⃗: the origin stays put.

**The rotation matrix.** Rotating about the x₃-axis by the angle φ, the tip of e⃗₁ moves along the unit circle to (cos φ | sin φ | 0). The vector e⃗₂ is 90° further on and lands at (−sin φ | cos φ | 0). e⃗₃ lies on the axis and stays. That gives you all three columns. At φ = 45° the lab shows the rounded values 0.71 and −0.71.

**Determinant and volume.** The cube is mapped onto the solid spanned by the images of its three edges. The [[determinante]] tells by which factor the volume changes: |det M|. For the stretch with k = 2 this is obvious: same base, double height. In the shear x₂′ = x₂ + q · x₃ every horizontal layer is only shifted. All cross-sections keep their area, so by Cavalieri’s principle the volume stays. A negative sign shows that the orientation is reversed: a right hand becomes a left hand. If det M = 0, the three image vectors lie in one plane (or even on one line), and the cube becomes flat.`
  },
  formula: {
    intro: {
      de: 'Zwei Aussagen fassen alles zusammen: wie der Bildvektor entsteht und wie sich das Volumen ändert.',
      zh: '两个式子概括了全部内容：像向量怎样得到，体积怎样变化。',
      en: 'Two statements sum it all up: how the image vector arises and how the volume changes.'
    },
    eq: 'M · x⃗ = x₁ · M e⃗₁ + x₂ · M e⃗₂ + x₃ · M e⃗₃    V′ = |det M| · V',
    read: {
      de: 'M mal x ist x eins mal erste Spalte plus x zwei mal zweite Spalte plus x drei mal dritte Spalte. Das neue Volumen ist der Betrag der Determinante mal dem alten.',
      zh: 'M 乘 x，等于 x 一乘第一列，加 x 二乘第二列，加 x 三乘第三列。新体积等于行列式的绝对值乘原体积。',
      en: 'M times x is x one times the first column plus x two times the second plus x three times the third. The new volume is the absolute value of the determinant times the old one.'
    },
    symbols: [
      ['M', { de: '3×3-Matrix der Abbildung', zh: '变换的 3×3 矩阵', en: '3×3 matrix of the map' }],
      ['x⃗', { de: 'Ortsvektor des Punktes P mit den Koordinaten x₁, x₂, x₃', zh: '点 P 的位置向量，坐标为 x₁、x₂、x₃', en: 'position vector of P with coordinates x₁, x₂, x₃' }],
      ['M e⃗₁, M e⃗₂, M e⃗₃', { de: 'Spalten von M', zh: 'M 的各列', en: 'columns of M' }],
      ['V, V′', { de: 'Volumen eines Körpers und seines Bildes (in Längeneinheiten³)', zh: '立体及其像的体积（单位长度³）', en: 'volume of a solid and of its image (in length units³)' }]
    ],
    example: {
      de: 'Scherung mit q = 1: Die Spalten sind (1 | 0 | 0), (0 | 1 | 0) und (0 | 1 | 1). Die Ecke P(2 | 2 | 2) hat das Bild 2 · (1 | 0 | 0) + 2 · (0 | 1 | 0) + 2 · (0 | 1 | 1) = (2 | 4 | 2). Das Volumen: V′ = |1| · 8 = 8.',
      zh: 'q = 1 的错切：各列是 (1 | 0 | 0)、(0 | 1 | 0) 和 (0 | 1 | 1)。顶点 P(2 | 2 | 2) 的像是 2 · (1 | 0 | 0) + 2 · (0 | 1 | 0) + 2 · (0 | 1 | 1) = (2 | 4 | 2)。体积：V′ = |1| · 8 = 8。',
      en: 'Shear with q = 1: the columns are (1 | 0 | 0), (0 | 1 | 0) and (0 | 1 | 1). The corner P(2 | 2 | 2) has the image 2 · (1 | 0 | 0) + 2 · (0 | 1 | 0) + 2 · (0 | 1 | 1) = (2 | 4 | 2). The volume: V′ = |1| · 8 = 8.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Bild von e⃗₁ steht in der ersten Zeile.“', zh: '“e⃗₁ 的像写在第一行。”', en: '"The image of e⃗₁ is in the first row."' },
      fix: {
        de: 'Es steht in der ersten **Spalte**. Bei der Drehung um 90° ist die erste Zeile (0 | −1 | 0), die erste Spalte aber (0 | 1 | 0). Nur die Spalte ist M · e⃗₁.',
        zh: '它在第一**列**。旋转 90° 时，第一行是 (0 | −1 | 0)，第一列却是 (0 | 1 | 0)。只有这一列才是 M · e⃗₁。',
        en: 'It is in the first **column**. For the rotation by 90° the first row is (0 | −1 | 0), but the first column is (0 | 1 | 0). Only the column is M · e⃗₁.'
      }
    },
    {
      claim: { de: '„Bei det M = −1 ist das Volumen negativ.“', zh: '“det M = −1 时体积是负的。”', en: '"With det M = −1 the volume is negative."' },
      fix: {
        de: 'Volumen sind nie negativ. Der Faktor ist der Betrag |det M|. Das Minuszeichen sagt nur, dass das Bild gespiegelt ist: Bei der Spiegelung bleibt das Volumen 8.',
        zh: '体积永远不是负的。倍数是绝对值 |det M|。负号只说明像被镜像了：镜像时体积仍是 8。',
        en: 'Volumes are never negative. The factor is the absolute value |det M|. The minus sign only says that the image is mirrored: under the reflection the volume stays 8.'
      }
    },
    {
      claim: { de: '„Jede Abbildung kann man rückgängig machen.“', zh: '“任何变换都能还原。”', en: '"Every map can be undone."' },
      fix: {
        de: 'Bei det M = 0 nicht. Bei der Projektion mit q = 1 haben die Ecken (2 | 2 | 0) und (2 | 0 | 2) denselben Bildpunkt (2 | 2 | 0). Aus dem Bild allein weiß man nicht, welcher Punkt es war.',
        zh: 'det M = 0 时不能。q = 1 的投影中，顶点 (2 | 2 | 0) 和 (2 | 0 | 2) 有同一个像点 (2 | 2 | 0)。只看像，无法知道原来是哪个点。',
        en: 'Not if det M = 0. Under the projection with q = 1 the corners (2 | 2 | 0) and (2 | 0 | 2) have the same image (2 | 2 | 0). From the image alone you cannot tell which point it was.'
      }
    },
    {
      claim: { de: '„Auch eine Verschiebung des Würfels kann man als 3×3-Matrix schreiben.“', zh: '“把正方体平移，也可以写成一个 3×3 矩阵。”', en: '"A translation of the cube can also be written as a 3×3 matrix."' },
      fix: {
        de: 'Nein. Jede Matrix lässt den Ursprung fest, denn M · 0⃗ = 0⃗. Eine Verschiebung um einen Vektor, der nicht der Nullvektor ist, bewegt ihn. Man braucht x⃗′ = M x⃗ + v⃗.',
        zh: '不行。任何矩阵都让原点不动，因为 M · 0⃗ = 0⃗。按非零向量平移会把原点移走，需要写成 x⃗′ = M x⃗ + v⃗。',
        en: 'No. Every matrix keeps the origin fixed, since M · 0⃗ = 0⃗. A translation by a non-zero vector moves it. You need x⃗′ = M x⃗ + v⃗.'
      }
    }
  ],
  life: {
    de: `In der Computergrafik werden Drehungen, Streckungen und Spiegelungen von 3D-Modellen mit Matrizen berechnet: Jeder Eckpunkt wird mit derselben Matrix multipliziert. Der Schatten, den die Sonne auf einen ebenen Boden wirft, lässt sich sehr gut als Projektion beschreiben, weil die Sonnenstrahlen dort praktisch parallel sind. Und eine künstlich schräg gestellte Schrift entsteht durch eine Scherung in der Ebene.

Das Volumen eines schiefen Körpers, den drei Vektoren aufspannen, kannst du bald selbst berechnen: Darum geht es in der nächsten Lektion „Kreuzprodukt und Spatprodukt“.`,
    zh: `在计算机图形学中，3D 模型的旋转、缩放和镜像都用矩阵来计算：每个顶点乘上同一个矩阵。太阳在平坦地面上投下的影子可以很好地用投影来描述，因为那里的太阳光线几乎是平行的。人工倾斜的字体则是平面上错切的结果。

由三个向量张成的斜立体，它的体积你很快就能自己算了：这正是下一课“向量积与混合积”的内容。`,
    en: `In computer graphics, rotations, scalings and reflections of 3D models are calculated with matrices: every vertex is multiplied by the same matrix. The shadow the sun casts on flat ground is described very well as a projection, because the sun’s rays are practically parallel there. And artificially slanted lettering is produced by a shear in the plane.

Soon you can calculate the volume of a slanted solid spanned by three vectors yourself: that is the topic of the next lesson, “Cross product and triple product”.`
  },
  quiz: [
    {
      q: { de: 'M hat die Zeilen (1 | 2 | 0), (0 | 1 | 0), (0 | 0 | 1). Was ist M · e⃗₂?', zh: 'M 的各行是 (1 | 2 | 0)、(0 | 1 | 0)、(0 | 0 | 1)。M · e⃗₂ 是什么？', en: 'M has the rows (1 | 2 | 0), (0 | 1 | 0), (0 | 0 | 1). What is M · e⃗₂?' },
      options: [{ de: '(2 | 1 | 0)', zh: '(2 | 1 | 0)', en: '(2 | 1 | 0)' }, { de: '(0 | 1 | 0)', zh: '(0 | 1 | 0)', en: '(0 | 1 | 0)' }, { de: '(1 | 2 | 0)', zh: '(1 | 2 | 0)', en: '(1 | 2 | 0)' }],
      answer: 0,
      explain: { de: 'M · e⃗₂ ist die zweite Spalte: (2 | 1 | 0).', zh: 'M · e⃗₂ 是第二列：(2 | 1 | 0)。', en: 'M · e⃗₂ is the second column: (2 | 1 | 0).' }
    },
    {
      q: { de: 'Eine Matrix hat det M = −2. Welches Volumen hat das Bild eines Würfels mit dem Volumen 8?', zh: '某矩阵的 det M = −2。体积为 8 的正方体，像的体积是多少？', en: 'A matrix has det M = −2. What is the volume of the image of a cube with volume 8?' },
      options: [{ de: '16', zh: '16', en: '16' }, { de: '−16', zh: '−16', en: '−16' }, { de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }],
      answer: 0,
      explain: { de: 'Der Faktor ist |det M| = 2, also 2 · 8 = 16. Das Minuszeichen bedeutet nur, dass das Bild gespiegelt ist.', zh: '倍数是 |det M| = 2，所以 2 · 8 = 16。负号只表示像被镜像了。', en: 'The factor is |det M| = 2, so 2 · 8 = 16. The minus sign only means that the image is mirrored.' }
    },
    {
      q: { de: 'Es ist M a⃗ = (1 | 0 | 2) und M b⃗ = (0 | 3 | 1). Was ist M · (2a⃗ + b⃗)?', zh: '已知 M a⃗ = (1 | 0 | 2)，M b⃗ = (0 | 3 | 1)。M · (2a⃗ + b⃗) 是什么？', en: 'Given M a⃗ = (1 | 0 | 2) and M b⃗ = (0 | 3 | 1). What is M · (2a⃗ + b⃗)?' },
      options: [{ de: '(2 | 3 | 5)', zh: '(2 | 3 | 5)', en: '(2 | 3 | 5)' }, { de: '(1 | 3 | 3)', zh: '(1 | 3 | 3)', en: '(1 | 3 | 3)' }, { de: '(2 | 6 | 6)', zh: '(2 | 6 | 6)', en: '(2 | 6 | 6)' }],
      answer: 0,
      explain: { de: 'Die Abbildung ist linear: M · (2a⃗ + b⃗) = 2 · M a⃗ + M b⃗ = (2 | 0 | 4) + (0 | 3 | 1) = (2 | 3 | 5).', zh: '变换是线性的：M · (2a⃗ + b⃗) = 2 · M a⃗ + M b⃗ = (2 | 0 | 4) + (0 | 3 | 1) = (2 | 3 | 5)。', en: 'The map is linear: M · (2a⃗ + b⃗) = 2 · M a⃗ + M b⃗ = (2 | 0 | 4) + (0 | 3 | 1) = (2 | 3 | 5).' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 8 * 2, note: 'volume, stretch k = 2 (also quiz: |−2| · 8)' },
    { v: 8, calc: () => 2 * 2 * 2, note: 'cube volume' },
    { v: 0.71, calc: () => Math.round(Math.cos(Math.PI / 4) * 100) / 100, note: 'cos 45°' },
    { v: -0.71, calc: () => -Math.round(Math.sin(Math.PI / 4) * 100) / 100, note: '−sin 45°' },
    { v: 4, calc: () => 2 + 1 * 2, note: 'x₂ image of (2|2|2), shear q = 1' }
  ]
});
