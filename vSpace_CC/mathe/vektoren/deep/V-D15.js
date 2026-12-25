/* V-D15 · Wissen: Die Determinante als Volumen / 行列式与体积 / The determinant as volume */
Lab.deep({
  id: 'V-D15',
  lead: {
    de: 'Eine 3×3-[[matrix|Matrix]] verformt den Raum. Ihre [[determinante|Determinante]] det M ist eine einzige Zahl, die sagt, was dabei mit Volumina geschieht: Der Betrag |det M| ist der **Volumenfaktor**, das Vorzeichen zeigt, ob sich die **Orientierung** umkehrt.',
    zh: '3×3 [[matrix|矩阵]]会使空间变形。它的[[determinante]] det M 只是一个数，却说明了体积发生了什么：绝对值 |det M| 是**体积的缩放倍数**，符号表示**方向（手性）**是否反转。',
    en: 'A 3×3 [[matrix|matrix]] deforms space. Its [[determinante|determinant]] det M is a single number that tells what happens to volumes: the absolute value |det M| is the **volume factor**, the sign shows whether the **orientation** is reversed.'
  },
  seen: {
    de: `Du hast einen grauen Einheitswürfel mit dem Volumen 1 gesehen und sein lila Bild. Die drei Pfeile m₁, m₂, m₃ sind die Spalten von M, also die Bilder der Einheitsvektoren. Sie spannen das Bild auf: einen [[spat|Spat]]. Beim Bild stand die Matrix, und die Anzeige nannte det M und das Volumen des Bildes. So konntest du Rechnung und Figur direkt vergleichen.

Bei der **Streckung** (Faktor 2 in x₁-Richtung, Faktor 1,5 in x₃-Richtung) war det M = 3. Bei der **Scherung** wurde der Würfel schief, aber det M blieb 1.

Dann hast du bei der allgemeinen Matrix mit den Spalten (2 | 0 | 1), (1 | 1 | 0) und (0 | 1 | 2) den Regler „3. Spalte mal k“ verstellt. Solche Werte zeigt das Modell:

<table><tr><th>k</th><th>det M</th><th>Volumen des Bildes</th></tr><tr><td>−1</td><td>−5</td><td>5</td></tr><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>5</td><td>5</td></tr><tr><td>2</td><td>10</td><td>10</td></tr></table>

Bei k = 0 war das Bild flach. Zum Schluss hast du die **Spiegelung** an der x₁x₂-Ebene gewählt (mit k = 1): det M = −1. Das Volumen blieb 1, die Orientierung kehrte sich um.`,
    zh: `你看到了一个体积为 1 的灰色单位立方体和它的紫色像。三个箭头 m₁、m₂、m₃ 是 M 的列，也就是单位向量的像。它们张成了这个像：一个[[spat]]。画面中列出了矩阵，读数给出 det M 和像的体积。这样你可以直接把计算和图形对照起来。

在**伸缩**矩阵下（x₁ 方向 2 倍，x₃ 方向 1.5 倍），det M = 3。在**剪切**矩阵下立方体被推斜，但 det M 仍为 1。

然后，对列为 (2 | 0 | 1)、(1 | 1 | 0)、(0 | 1 | 2) 的一般矩阵，你调节了滑块“第 3 列乘以 k”。模型显示的值如下：

<table><tr><th>k</th><th>det M</th><th>像的体积</th></tr><tr><td>−1</td><td>−5</td><td>5</td></tr><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>5</td><td>5</td></tr><tr><td>2</td><td>10</td><td>10</td></tr></table>

k = 0 时像是扁平的。最后你选了关于 x₁x₂ 平面的**镜像**矩阵（k = 1）：det M = −1。体积仍为 1，方向反转了。`,
    en: `You saw a grey unit cube of volume 1 and its purple image. The three arrows m₁, m₂, m₃ are the columns of M, that is, the images of the unit vectors. They span the image: a [[spat|parallelepiped]]. The matrix was listed with the picture, and the readout gave det M and the volume of the image. So you could compare calculation and figure directly.

With the **stretch** (factor 2 in the x₁-direction, factor 1.5 in the x₃-direction), det M = 3. With the **shear** the cube became askew, but det M stayed 1.

Then, for the general matrix with columns (2 | 0 | 1), (1 | 1 | 0) and (0 | 1 | 2), you moved the slider "3rd column times k". The model shows values like these:

<table><tr><th>k</th><th>det M</th><th>volume of the image</th></tr><tr><td>−1</td><td>−5</td><td>5</td></tr><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>5</td><td>5</td></tr><tr><td>2</td><td>10</td><td>10</td></tr></table>

At k = 0 the image was flat. Finally you chose the **reflection** in the x₁x₂-plane (with k = 1): det M = −1. The volume stayed 1, the orientation was reversed.`
  },
  why: {
    de: `**Was macht M?** Jeder Vektor lässt sich aus den Einheitsvektoren zusammensetzen: x⃗ = x₁ · e⃗₁ + x₂ · e⃗₂ + x₃ · e⃗₃. Also ist M · x⃗ = x₁ · m⃗₁ + x₂ · m⃗₂ + x₃ · m⃗₃. Die drei Spalten legen damit fest, wohin **jeder** Punkt wandert. Die Punkte des Einheitswürfels haben alle drei Koordinaten zwischen 0 und 1, ihre Bilder füllen deshalb genau den Spat.

**Warum genügt der Würfel?** Es gilt M · (x⃗ + y⃗) = M · x⃗ + M · y⃗. Ein verschobener kleiner Würfel wird deshalb auf einen verschobenen kleinen Spat abgebildet, und alle gleich großen Würfel eines Gitters werden auf gleich große Spate abgebildet. Einen beliebigen Körper kann man immer genauer mit winzigen Würfeln füllen. Wegen M · (h · x⃗) = h · (M · x⃗) ändert jeder sein Volumen mit demselben Faktor wie der Einheitswürfel, also auch der ganze Körper.

**Warum liefert das Spatprodukt das Volumen?** Ein Spat hat das Volumen Grundfläche mal Höhe, wie ein schief geschobener Kartenstapel: Das Verschieben der Karten ändert das Volumen nicht. Die Grundfläche wird von m⃗₁ und m⃗₂ aufgespannt. Das [[kreuzprodukt|Kreuzprodukt]] n⃗ = m⃗₁ × m⃗₂ steht senkrecht auf ihr, und seine Länge ist ihr Flächeninhalt. Im [[skalarprodukt|Skalarprodukt]] n⃗ · m⃗₃ = |n⃗| · |m⃗₃| · cos φ ist |m⃗₃| · cos φ die Höhe, mit Vorzeichen: positiv, wenn m⃗₃ auf der Seite von n⃗ liegt, negativ auf der anderen Seite. Also ist |n⃗ · m⃗₃| genau Grundfläche mal Höhe. Die Reihenfolge der Spalten zählt: m⃗₁, m⃗₂, m⃗₃ bilden bei positiver Determinante ein Rechtssystem wie Daumen, Zeigefinger und Mittelfinger der rechten Hand, bei negativer ein Linkssystem.

**Warum linear in jeder Spalte?** Ersetzt man m⃗₃ durch k · m⃗₃, so wird auch n⃗ · m⃗₃ mit k multipliziert: Die Höhe wird |k|-mal so groß, und bei k < 0 wechselt m⃗₃ die Seite. Außerdem gilt n⃗ · (a⃗ + b⃗) = n⃗ · a⃗ + n⃗ · b⃗: Summen in der dritten Spalte darf man aufteilen. Für m⃗₁ und m⃗₂ gilt dasselbe, denn auch das Kreuzprodukt ist in jedem Faktor linear.

**Warum ist M bei det M = 0 nicht umkehrbar?** Dann liegen die drei Spalten in einer Ebene. Alle Bildpunkte M · x⃗ = x₁ · m⃗₁ + x₂ · m⃗₂ + x₃ · m⃗₃ liegen ebenfalls darin. Für ein b⃗ außerhalb der Ebene hat das [[lgs|Gleichungssystem]] M · x⃗ = b⃗ keine Lösung. Bei det M ≠ 0 spannen die Spalten dagegen den ganzen Raum auf, und jedes b⃗ lässt sich auf genau eine Weise aus ihnen zusammensetzen.`,
    zh: `**M 做了什么？** 每个向量都可以由单位向量组合而成：x⃗ = x₁ · e⃗₁ + x₂ · e⃗₂ + x₃ · e⃗₃。因此 M · x⃗ = x₁ · m⃗₁ + x₂ · m⃗₂ + x₃ · m⃗₃。所以三个列向量决定了**每一个**点移到哪里。单位立方体中的点，三个坐标都在 0 和 1 之间，它们的像正好填满这个平行六面体。

**为什么只看立方体就够了？** 有 M · (x⃗ + y⃗) = M · x⃗ + M · y⃗。因此平移了的小立方体被映射成平移了的小平行六面体，网格中所有同样大的立方体都被映射成同样大的平行六面体。任何物体都可以用极小的立方体越来越精确地填满。由于 M · (h · x⃗) = h · (M · x⃗)，每个小立方体的体积变化倍数都与单位立方体相同，整个物体也就如此。

**为什么混合积给出体积？** 平行六面体的体积是底面积乘高，就像一叠推斜的扑克牌：推动牌不改变体积。底面由 m⃗₁ 和 m⃗₂ 张成。[[kreuzprodukt]] n⃗ = m⃗₁ × m⃗₂ 垂直于底面，它的长度就是底面积。在[[skalarprodukt]] n⃗ · m⃗₃ = |n⃗| · |m⃗₃| · cos φ 中，|m⃗₃| · cos φ 是带符号的高：m⃗₃ 在 n⃗ 一侧时为正，在另一侧时为负。因此 |n⃗ · m⃗₃| 正好是底面积乘高。列的顺序很重要：行列式为正时，m⃗₁、m⃗₂、m⃗₃ 像右手的拇指、食指和中指一样构成右手系；为负时构成左手系。

**为什么对每一列都是线性的？** 把 m⃗₃ 换成 k · m⃗₃，n⃗ · m⃗₃ 也乘以 k：高变为 |k| 倍，当 k < 0 时 m⃗₃ 换到另一侧。此外 n⃗ · (a⃗ + b⃗) = n⃗ · a⃗ + n⃗ · b⃗：第三列中的和可以拆开计算。m⃗₁ 和 m⃗₂ 也是如此，因为向量积对每个因子同样是线性的。

**为什么 det M = 0 时 M 不可逆？** 这时三个列向量在同一平面内。所有像点 M · x⃗ = x₁ · m⃗₁ + x₂ · m⃗₂ + x₃ · m⃗₃ 也都在这个平面内。对平面外的 b⃗，[[lgs]] M · x⃗ = b⃗ 无解。而当 det M ≠ 0 时，三列张成整个空间，每个 b⃗ 都能用它们恰好以一种方式组合出来。`,
    en: `**What does M do?** Every vector can be built from the unit vectors: x⃗ = x₁ · e⃗₁ + x₂ · e⃗₂ + x₃ · e⃗₃. So M · x⃗ = x₁ · m⃗₁ + x₂ · m⃗₂ + x₃ · m⃗₃. The three columns therefore fix where **every** point goes. The points of the unit cube have all three coordinates between 0 and 1, so their images fill exactly the parallelepiped.

**Why is the cube enough?** We have M · (x⃗ + y⃗) = M · x⃗ + M · y⃗. So a shifted small cube is mapped to a shifted small parallelepiped, and all equally large cubes of a grid are mapped to equally large parallelepipeds. Any solid can be filled more and more exactly with tiny cubes. Since M · (h · x⃗) = h · (M · x⃗), each one changes its volume by the same factor as the unit cube, so the whole solid does too.

**Why does the scalar triple product give the volume?** A parallelepiped has volume base area times height, like a stack of cards pushed askew: sliding the cards does not change the volume. The base is spanned by m⃗₁ and m⃗₂. The [[kreuzprodukt|cross product]] n⃗ = m⃗₁ × m⃗₂ is perpendicular to it, and its length is the area of the base. In the [[skalarprodukt|dot product]] n⃗ · m⃗₃ = |n⃗| · |m⃗₃| · cos φ, the term |m⃗₃| · cos φ is the height with a sign: positive if m⃗₃ is on the side of n⃗, negative on the other side. So |n⃗ · m⃗₃| is exactly base area times height. The order of the columns matters: for a positive determinant m⃗₁, m⃗₂, m⃗₃ form a right-handed system like thumb, index and middle finger of the right hand, for a negative one a left-handed system.

**Why linear in each column?** If you replace m⃗₃ by k · m⃗₃, then n⃗ · m⃗₃ is multiplied by k too: the height becomes |k| times as large, and for k < 0 the vector m⃗₃ changes sides. Moreover, n⃗ · (a⃗ + b⃗) = n⃗ · a⃗ + n⃗ · b⃗: a sum in the third column can be split up. The same holds for m⃗₁ and m⃗₂, because the cross product is linear in each factor too.

**Why is M not invertible when det M = 0?** Then the three columns lie in one plane. All image points M · x⃗ = x₁ · m⃗₁ + x₂ · m⃗₂ + x₃ · m⃗₃ lie in it as well. For a b⃗ outside the plane, the [[lgs|system of equations]] M · x⃗ = b⃗ has no solution. If det M ≠ 0, however, the columns span all of space, and every b⃗ can be built from them in exactly one way.`
  },
  formula: {
    intro: {
      de: 'Die Determinante ist das Spatprodukt der drei Spalten:',
      zh: '行列式就是三个列向量的混合积：',
      en: 'The determinant is the scalar triple product of the three columns:'
    },
    eq: 'det M = (m⃗₁ × m⃗₂) · m⃗₃    V′ = |det M| · V',
    read: {
      de: '„Determinante von M gleich m eins kreuz m zwei, skalar m drei. Bildvolumen gleich Betrag der Determinante mal Volumen.“',
      zh: '“M 的行列式等于 m 一叉乘 m 二，再点乘 m 三。像的体积等于行列式的绝对值乘原体积。”',
      en: '"Determinant of M equals m one cross m two, dot m three. Image volume equals the absolute value of the determinant times the volume."'
    },
    symbols: [
      ['m⃗₁, m⃗₂, m⃗₃', { de: 'Spalten von M (Bilder der Einheitsvektoren)', zh: 'M 的列（单位向量的像）', en: 'columns of M (images of the unit vectors)' }],
      ['det M', { de: 'Determinante, mit Vorzeichen, ohne Einheit', zh: '行列式，带符号，无单位', en: 'determinant, signed, no unit' }],
      ['V, V′', { de: 'Volumen eines Körpers und seines Bildes, in Längeneinheiten hoch drei', zh: '物体及其像的体积，单位为长度单位的三次方', en: 'volume of a solid and of its image, in length units cubed' }]
    ],
    example: {
      de: `Allgemeine Matrix mit m⃗₁ = (2 | 0 | 1), m⃗₂ = (1 | 1 | 0), m⃗₃ = k · (0 | 1 | 2).

Kreuzprodukt: m⃗₁ × m⃗₂ = (0·0 − 1·1 | 1·1 − 2·0 | 2·1 − 0·1) = (−1 | 1 | 2).

Skalarprodukt: (−1) · 0 + 1 · k + 2 · 2k = 5k.

Für k = 1 ist det M = 5, für k = 2 ist det M = 10. Die Grundfläche ist √6 ≈ 2,45, die Höhe bei k = 1 also 5 : √6 ≈ 2,04.`,
      zh: `一般矩阵：m⃗₁ = (2 | 0 | 1)，m⃗₂ = (1 | 1 | 0)，m⃗₃ = k · (0 | 1 | 2)。

向量积：m⃗₁ × m⃗₂ = (0·0 − 1·1 | 1·1 − 2·0 | 2·1 − 0·1) = (−1 | 1 | 2)。

数量积：(−1) · 0 + 1 · k + 2 · 2k = 5k。

k = 1 时 det M = 5，k = 2 时 det M = 10。底面积是 √6 ≈ 2.45，所以 k = 1 时高为 5 : √6 ≈ 2.04。`,
      en: `General matrix with m⃗₁ = (2 | 0 | 1), m⃗₂ = (1 | 1 | 0), m⃗₃ = k · (0 | 1 | 2).

Cross product: m⃗₁ × m⃗₂ = (0·0 − 1·1 | 1·1 − 2·0 | 2·1 − 0·1) = (−1 | 1 | 2).

Dot product: (−1) · 0 + 1 · k + 2 · 2k = 5k.

For k = 1, det M = 5; for k = 2, det M = 10. The base area is √6 ≈ 2.45, so the height at k = 1 is 5 : √6 ≈ 2.04.`
    },
    deeper: {
      de: 'Multipliziert man **alle drei** Spalten mit k, so kommt der Faktor k dreimal vor: det(k · M) = k³ · det M. Für k = 2 wächst das Volumen auf das 8-Fache. Vertauscht man zwei Spalten, etwa m⃗₁ und m⃗₂, so dreht sich n⃗ um und die Determinante wechselt das Vorzeichen.',
      zh: '如果**三列全部**乘以 k，因子 k 就出现三次：det(k · M) = k³ · det M。当 k = 2 时体积变为 8 倍。交换两列，例如 m⃗₁ 和 m⃗₂，n⃗ 反向，行列式变号。',
      en: 'If you multiply **all three** columns by k, the factor k appears three times: det(k · M) = k³ · det M. For k = 2 the volume grows to 8 times as much. If you swap two columns, say m⃗₁ and m⃗₂, then n⃗ flips and the determinant changes sign.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein negatives det M bedeutet ein negatives Volumen.“', zh: '“det M 为负表示体积为负。”', en: '"A negative det M means a negative volume."' },
      fix: { de: 'Volumina sind nie negativ. Das Volumen des Bildes ist |det M| mal das alte Volumen. Das Minuszeichen sagt nur, dass sich die Orientierung umkehrt, wie bei der Spiegelung.', zh: '体积永远不为负。像的体积是 |det M| 乘以原体积。负号只说明方向反转了，如镜像那样。', en: 'Volumes are never negative. The volume of the image is |det M| times the old volume. The minus sign only says that the orientation is reversed, as with the reflection.' }
    },
    {
      claim: { de: '„Wenn der Körper schief wird, ändert sich sein Volumen.“', zh: '“物体被推斜了，体积就会改变。”', en: '"If a solid becomes askew, its volume changes."' },
      fix: { de: 'Nicht unbedingt. Bei der Scherung bleiben Grundfläche und Höhe gleich, deshalb ist det M = 1. Die Form ändert sich, das Volumen nicht.', zh: '不一定。剪切时底面积和高不变，所以 det M = 1。形状改变了，体积没有。', en: 'Not necessarily. In the shear, base area and height stay the same, so det M = 1. The shape changes, the volume does not.' }
    },
    {
      claim: { de: '„det(2 · M) = 2 · det M.“', zh: '“det(2 · M) = 2 · det M。”', en: '"det(2 · M) = 2 · det M."' },
      fix: { de: 'Linear ist die Determinante nur in **einer** Spalte. 2 · M verdoppelt alle drei Spalten, also gilt det(2 · M) = 8 · det M.', zh: '行列式只对**单独一列**是线性的。2 · M 把三列都加倍，所以 det(2 · M) = 8 · det M。', en: 'The determinant is linear only in **one** column. 2 · M doubles all three columns, so det(2 · M) = 8 · det M.' }
    },
    {
      claim: { de: '„det M = 0 heißt, dass M alles auf den Nullpunkt abbildet.“', zh: '“det M = 0 表示 M 把一切都映射到原点。”', en: '"det M = 0 means that M maps everything to the origin."' },
      fix: { de: 'Es heißt nur, dass der Raum plattgedrückt wird: auf eine Ebene, eine Gerade oder im Sonderfall der Nullmatrix auf den Ursprung. Bei k = 0 im Versuch war das Bild eine ebene Fläche.', zh: '它只说明空间被压扁了：压到一个平面、一条直线上，或在零矩阵这一特例中压到原点。实验中 k = 0 时，像是一个平面图形。', en: 'It only means that space is squashed: onto a plane, a line or, in the special case of the zero matrix, the origin. At k = 0 in the experiment, the image was a flat shape.' }
    }
  ],
  life: {
    de: 'Streckst du ein 3D-Modell am Computer in den drei Achsenrichtungen um die Faktoren 2, 1 und 1,5, so wird sein Volumen 3-mal so groß: det M = 3. In der 3D-Grafik kehrt eine Matrix mit negativer Determinante den Umlaufsinn der Dreiecke um; Programme müssen das beachten, sonst halten sie Vorderseiten für Rückseiten. In der Kristallkunde berechnet man das Volumen einer Elementarzelle als Betrag des Spatprodukts ihrer drei Kantenvektoren. Als Nächstes geht es um „Eigenvektoren“: Vektoren (außer dem Nullvektor), deren Bild unter einer Matrix wieder parallel zu ihnen ist.',
    zh: '在电脑上把一个 3D 模型沿三个坐标轴方向分别伸缩 2、1 和 1.5 倍，体积就变为 3 倍：det M = 3。在 3D 图形中，行列式为负的矩阵会使三角形的顶点环绕方向反过来；程序必须注意这一点，否则会把正面当成背面。在晶体学中，晶胞的体积是它三个棱向量的混合积的绝对值。下一课是“特征向量”：经矩阵映射后仍与自身平行的非零向量。',
    en: 'If you stretch a 3D model on the computer by the factors 2, 1 and 1.5 along the three axes, its volume becomes 3 times as large: det M = 3. In 3D graphics, a matrix with a negative determinant reverses the winding direction of triangles; programs have to allow for this, or they take front faces for back faces. In crystallography, the volume of a unit cell is the absolute value of the scalar triple product of its three edge vectors. Next comes "Eigenvectors": non-zero vectors whose image under a matrix is again parallel to them.'
  },
  quiz: [
    {
      q: { de: 'Eine Matrix hat det M = −2. Ein Körper hat das Volumen 3. Welches Volumen hat sein Bild?', zh: '某矩阵 det M = −2。一个物体的体积是 3。它的像体积是多少？', en: 'A matrix has det M = −2. A solid has volume 3. What is the volume of its image?' },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '−6', zh: '−6', en: '−6' }, { de: '1', zh: '1', en: '1' }],
      answer: 0,
      explain: { de: 'Das Bildvolumen ist |−2| · 3 = 6. Ein Volumen ist nie negativ.', zh: '像的体积是 |−2| · 3 = 6。体积永远不为负。', en: 'The image volume is |−2| · 3 = 6. A volume is never negative.' }
    },
    {
      q: { de: 'Bei der allgemeinen Matrix aus dem Versuch stellst du k = −0,5 ein. Was zeigt das Modell?', zh: '对实验中的一般矩阵，你把 k 设为 −0.5。模型显示什么？', en: 'For the general matrix from the experiment you set k = −0.5. What does the model show?' },
      options: [
        { de: 'det M = −2,5, Volumen 2,5', zh: 'det M = −2.5，体积 2.5', en: 'det M = −2.5, volume 2.5' },
        { de: 'det M = 2,5, Volumen 2,5', zh: 'det M = 2.5，体积 2.5', en: 'det M = 2.5, volume 2.5' },
        { de: 'det M = 4,5, Volumen 4,5', zh: 'det M = 4.5，体积 4.5', en: 'det M = 4.5, volume 4.5' }
      ],
      answer: 0,
      explain: { de: 'det M = 5 · (−0,5) = −2,5. Das Volumen ist der Betrag.', zh: 'det M = 5 · (−0.5) = −2.5。体积取绝对值。', en: 'det M = 5 · (−0.5) = −2.5. The volume is the absolute value.' }
    },
    {
      q: { de: 'In einer Matrix gilt m⃗₃ = m⃗₁ + m⃗₂. Was folgt?', zh: '某矩阵满足 m⃗₃ = m⃗₁ + m⃗₂。可得出什么？', en: 'In a matrix, m⃗₃ = m⃗₁ + m⃗₂. What follows?' },
      options: [
        { de: 'det M = 0, M ist nicht umkehrbar.', zh: 'det M = 0，M 不可逆。', en: 'det M = 0, M is not invertible.' },
        { de: 'det M = 2, M ist umkehrbar.', zh: 'det M = 2，M 可逆。', en: 'det M = 2, M is invertible.' },
        { de: 'det M = 1, das Volumen bleibt gleich.', zh: 'det M = 1，体积不变。', en: 'det M = 1, the volume stays the same.' }
      ],
      answer: 0,
      explain: { de: 'm⃗₃ liegt in der Ebene von m⃗₁ und m⃗₂. Die Höhe ist 0, also auch das Volumen.', zh: 'm⃗₃ 位于 m⃗₁ 和 m⃗₂ 所在的平面内。高为 0，体积也为 0。', en: 'm⃗₃ lies in the plane of m⃗₁ and m⃗₂. The height is 0, and so is the volume.' }
    }
  ],
  ledger: [
    { v: 3, calc: () => 2 * 1 * 1.5, note: 'det stretch' },
    { v: 1.5, calc: () => 1.5, note: 'stretch factor x3' },
    { v: -5, calc: () => (-1) * 0 + 1 * -1 + 2 * -2, note: 'det gen at k = -1' },
    { v: 5, calc: () => 2 * (1 * 2 - 1 * 0) - 1 * (0 * 2 - 1 * 1), note: 'det gen at k = 1' },
    { v: 10, calc: () => 5 * 2, note: 'det gen at k = 2' },
    { v: -1, calc: () => 1 * 1 * -1, note: 'det mirror' },
    { v: 2.45, calc: () => Math.hypot(-1, 1, 2), note: 'base area sqrt 6' },
    { v: 2.04, calc: () => 5 / Math.sqrt(6), note: 'height at k = 1' },
    { v: 8, calc: () => 2 ** 3, note: 'factor for det(2M)' },
    { v: 2.5, calc: () => Math.abs(5 * -0.5), note: 'det gen at k = -0.5' },
    { v: 0.5, calc: () => Math.abs(-0.5), note: 'quiz k' },
    { v: 4.5, calc: () => 5 - 0.5, note: 'distractor' }
  ]
});
