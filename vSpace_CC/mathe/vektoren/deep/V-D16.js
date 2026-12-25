/* V-D16 · Wissen: Eigenvektoren / 特征向量 / Eigenvectors */
Lab.deep({
  id: 'V-D16',
  lead: {
    de: 'Eine [[matrix]] A ändert in der Regel die Richtung eines Vektors. Ein [[eigenvektor]] ist die Ausnahme: Sein Bild bleibt auf derselben Geraden durch O. Es gilt **A · v⃗ = λ · v⃗** mit v⃗ ≠ o⃗, und die Zahl λ heißt [[eigenwert]].',
    zh: '[[matrix]] A 通常会改变向量的方向。[[eigenvektor]]是例外：它的像仍在过 O 的同一条直线上。即 **A · v⃗ = λ · v⃗**（v⃗ ≠ o⃗），数 λ 叫做[[eigenwert]]。',
    en: 'A [[matrix]] A usually changes the direction of a vector. An [[eigenvektor|eigenvector]] is the exception: its image stays on the same line through O. We have **A · v⃗ = λ · v⃗** with v⃗ ≠ o⃗, and the number λ is called the [[eigenwert|eigenvalue]].'
  },
  seen: {
    de: `Im Labor war v⃗ der blaue Pfeil, seine Gerade durch O war gestrichelt, und das Bild A · v⃗ war der orange Pfeil.

Mit den drei Reglern v₁, v₂ und v₃ hast du die Komponenten von v⃗ eingestellt. Ein Vektor ist genau dann ein Eigenvektor, wenn der orange Pfeil auf der gestrichelten Geraden (notfalls in Gedanken verlängert) liegt, egal wie lang er ist und in welche der beiden Richtungen er zeigt. Das kannst du sehen, ohne zu rechnen.

Bei der **Diagonalmatrix** begann es mit v⃗ = (1 | 1 | 0). Das Bild war (2 | 1 | 0) und zeigte in eine andere Richtung. Dann hast du einen Eigenvektor zu λ = 3 gesucht, zum Beispiel (0 | 0 | 1) mit dem Bild (0 | 0 | 3).

Bei der **symmetrischen** Matrix war (1 | 0 | 0) kein Eigenvektor mehr, denn das Bild war (2 | 1 | 0). Zum Eigenwert 3 passte dagegen (1 | 1 | 0). Danach solltest du vorhersagen, was (1 | −1 | 0) tut, und hast es überprüft: Der orange Pfeil lag genau auf dem blauen.

Bei der **Drehung um 90°** um die x₃-Achse wurde (1 | 0 | 0) zu (0 | 1 | 0). Ein Vektor auf der x₃-Achse blieb dagegen liegen.

<table><tr><th>Matrix</th><th>v⃗</th><th>A · v⃗</th><th>λ</th></tr><tr><td>diagonal</td><td>(1 | 1 | 0)</td><td>(2 | 1 | 0)</td><td>keiner</td></tr><tr><td>diagonal</td><td>(0 | 0 | 1)</td><td>(0 | 0 | 3)</td><td>3</td></tr><tr><td>symmetrisch</td><td>(1 | 1 | 0)</td><td>(3 | 3 | 0)</td><td>3</td></tr><tr><td>symmetrisch</td><td>(1 | −1 | 0)</td><td>(1 | −1 | 0)</td><td>1</td></tr><tr><td>Drehung</td><td>(0 | 0 | 1)</td><td>(0 | 0 | 1)</td><td>1</td></tr></table>`,
    zh: `在实验室里，蓝色箭头是 v⃗，它过 O 的直线用虚线画出，橙色箭头是像 A · v⃗。

你用 v₁、v₂、v₃ 三个调节器设定 v⃗ 的分量。当且仅当橙色箭头落在虚线（必要时在想象中延长）上时，该向量是特征向量，不管箭头多长、指向两个方向中的哪一个。这一点不用计算就能看出来。

在**对角矩阵**中，起初 v⃗ = (1 | 1 | 0)。它的像是 (2 | 1 | 0)，方向变了。然后你寻找 λ = 3 的特征向量，例如 (0 | 0 | 1)，它的像是 (0 | 0 | 3)。

在**对称矩阵**中，(1 | 0 | 0) 不再是特征向量，因为像是 (2 | 1 | 0)。而 (1 | 1 | 0) 正好对应特征值 3。接着你要预测 (1 | −1 | 0) 会怎样，并做了检验：橙色箭头正好与蓝色箭头重合。

在绕 x₃ 轴**旋转 90°** 时，(1 | 0 | 0) 变成 (0 | 1 | 0)。而 x₃ 轴上的向量保持不动。

<table><tr><th>矩阵</th><th>v⃗</th><th>A · v⃗</th><th>λ</th></tr><tr><td>对角</td><td>(1 | 1 | 0)</td><td>(2 | 1 | 0)</td><td>无</td></tr><tr><td>对角</td><td>(0 | 0 | 1)</td><td>(0 | 0 | 3)</td><td>3</td></tr><tr><td>对称</td><td>(1 | 1 | 0)</td><td>(3 | 3 | 0)</td><td>3</td></tr><tr><td>对称</td><td>(1 | −1 | 0)</td><td>(1 | −1 | 0)</td><td>1</td></tr><tr><td>旋转</td><td>(0 | 0 | 1)</td><td>(0 | 0 | 1)</td><td>1</td></tr></table>`,
    en: `In the lab, v⃗ was the blue arrow, its line through O was dashed, and the image A · v⃗ was the orange arrow.

You set the components of v⃗ with the three controls v₁, v₂ and v₃. A vector is an eigenvector exactly when the orange arrow lies on the dashed line (extended in your mind if necessary), however long it is and whichever of the two ways it points. You can see this without calculating.

With the **diagonal matrix** you started with v⃗ = (1 | 1 | 0). Its image was (2 | 1 | 0) and pointed in a different direction. Then you looked for an eigenvector with λ = 3, for example (0 | 0 | 1), whose image is (0 | 0 | 3).

With the **symmetric** matrix (1 | 0 | 0) was no longer an eigenvector, because its image was (2 | 1 | 0). Eigenvalue 3 was matched by (1 | 1 | 0) instead. Next you had to predict what (1 | −1 | 0) does, and you checked it: the orange arrow lay exactly on the blue one.

With the **rotation by 90°** about the x₃-axis, (1 | 0 | 0) became (0 | 1 | 0). A vector on the x₃-axis, however, stayed where it was.

<table><tr><th>matrix</th><th>v⃗</th><th>A · v⃗</th><th>λ</th></tr><tr><td>diagonal</td><td>(1 | 1 | 0)</td><td>(2 | 1 | 0)</td><td>none</td></tr><tr><td>diagonal</td><td>(0 | 0 | 1)</td><td>(0 | 0 | 3)</td><td>3</td></tr><tr><td>symmetric</td><td>(1 | 1 | 0)</td><td>(3 | 3 | 0)</td><td>3</td></tr><tr><td>symmetric</td><td>(1 | −1 | 0)</td><td>(1 | −1 | 0)</td><td>1</td></tr><tr><td>rotation</td><td>(0 | 0 | 1)</td><td>(0 | 0 | 1)</td><td>1</td></tr></table>`
  },
  why: {
    de: `**Warum kommt jedes Vielfache mit?** Eine Matrix ist linear: Ein Zahlenfaktor darf herausgezogen werden. Ist A · v⃗ = λ · v⃗, so folgt für r ≠ 0

A · (r · v⃗) = r · (A · v⃗) = r · λ · v⃗ = λ · (r · v⃗).

Also ist r · v⃗ ein Eigenvektor zum selben λ. Es geht daher eigentlich um **Richtungen**, nicht um einzelne Pfeile.

**Warum sind es bei der Diagonalmatrix nur die Achsen?** Hier ist A · v⃗ = (2v₁ | v₂ | 3v₃). Jede Koordinate hat ihren eigenen Faktor. Damit alle mit demselben λ gestreckt werden, dürfen nur Koordinaten mit gleichem Faktor ungleich 0 sein. Die Faktoren 2, 1 und 3 sind verschieden, also bleibt genau eine Koordinate übrig.

**Wie findet man λ, ohne zu probieren?** Schreibe die Gleichung als A · v⃗ − λ · v⃗ = o⃗, also (A − λE) · v⃗ = o⃗, wobei E die Einheitsmatrix ist. Gesucht ist eine Lösung v⃗ ≠ o⃗. Ist A − λE umkehrbar, so gibt es nur v⃗ = o⃗. Ist sie nicht umkehrbar, so sind ihre Spalten linear abhängig: Eine Kombination mit Zahlen v₁, v₂, v₃, die nicht alle 0 sind, ergibt o⃗. Eine Lösung v⃗ ≠ o⃗ gibt es also genau dann, wenn die [[determinante]] det(A − λE) = 0 ist.

**Bei der symmetrischen Matrix** ergibt das (1 − λ) · ((2 − λ)² − 1) = 0. Die Lösungen sind λ = 1 und λ = 3. Für λ = 3 verlangen die Gleichungen v₁ = v₂ und v₃ = 0. Für λ = 1 verlangen sie nur v₂ = −v₁, während v₃ frei ist. Zum Eigenwert 1 gehört deshalb eine ganze **Ebene** von Eigenvektoren (ohne o⃗), zum Beispiel auch (0 | 0 | 1) und (1 | −1 | 1).

**Warum bleibt bei der 90°-Drehung nur die Achse?** Hier ist A · v⃗ = (−v₂ | v₁ | v₃). Aus −v₂ = λv₁ und v₁ = λv₂ folgt (λ² + 1) · v₂ = 0. Weil λ² + 1 nie 0 ist, muss v₂ = 0 sein und damit auch v₁ = 0. Übrig bleibt nur die x₃-Achse, und dort ist λ = 1. Anschaulich: Ein Karussell dreht jeden Sitz um die Achse herum, nur die Punkte auf der Achse bleiben an ihrem Ort.

**Warum stehen (1 | 1 | 0) und (1 | −1 | 0) senkrecht?** Für eine symmetrische Matrix gilt (A · v⃗) · w⃗ = v⃗ · (A · w⃗). Sind v⃗ und w⃗ Eigenvektoren zu λ und μ, so steht links λ · (v⃗ · w⃗) und rechts μ · (v⃗ · w⃗). Also ist (λ − μ) · (v⃗ · w⃗) = 0. Bei verschiedenen Eigenwerten muss das [[skalarprodukt|Skalarprodukt]] v⃗ · w⃗ null sein.

**Wozu sind Eigenvektoren gut?** Zerlege (1 | 0 | 0) in die Hälfte von (1 | 1 | 0) plus die Hälfte von (1 | −1 | 0). Die Matrix streckt den ersten Anteil dreifach und lässt den zweiten, wie er ist. Zusammen ergibt das wieder das Bild (2 | 1 | 0) aus dem Labor. Lässt sich jeder Vektor so in Eigenvektoren zerlegen, wirkt die Matrix auf jeden Anteil wie bloßes Strecken. Das klappt nicht bei jeder Matrix, zum Beispiel nicht bei der 90°-Drehung.`,
    zh: `**为什么每个倍数也算？** 矩阵是线性的：数乘因子可以提到外面。若 A · v⃗ = λ · v⃗，则对 r ≠ 0 有

A · (r · v⃗) = r · (A · v⃗) = r · λ · v⃗ = λ · (r · v⃗)。

所以 r · v⃗ 也是属于同一 λ 的特征向量。因此实质上说的是**方向**，而不是单独的某个箭头。

**为什么对角矩阵只有坐标轴方向？** 这里 A · v⃗ = (2v₁ | v₂ | 3v₃)。每个坐标都有自己的倍数。要让所有坐标按同一个 λ 伸缩，只有倍数相同的坐标才能同时不为 0。2、1、3 互不相同，所以只能剩下一个坐标。

**不靠试探，怎样求 λ？** 把方程写成 A · v⃗ − λ · v⃗ = o⃗，即 (A − λE) · v⃗ = o⃗，其中 E 是单位矩阵。我们要找 v⃗ ≠ o⃗ 的解。如果 A − λE 可逆，就只有 v⃗ = o⃗。如果它不可逆，它的三列就线性相关：用不全为 0 的数 v₁、v₂、v₃ 组合这三列可以得到 o⃗。因此，当且仅当[[determinante]] det(A − λE) = 0 时，才有 v⃗ ≠ o⃗ 的解。

**对于对称矩阵**，这就是 (1 − λ) · ((2 − λ)² − 1) = 0。解为 λ = 1 和 λ = 3。λ = 3 时方程要求 v₁ = v₂ 且 v₃ = 0。λ = 1 时只要求 v₂ = −v₁，v₃ 可以任取。所以属于特征值 1 的特征向量构成整个**平面**（不含 o⃗），例如 (0 | 0 | 1) 和 (1 | −1 | 1) 也是。

**为什么旋转 90° 时只剩下旋转轴？** 对这个旋转有 A · v⃗ = (−v₂ | v₁ | v₃)。由 −v₂ = λv₁ 和 v₁ = λv₂ 得 (λ² + 1) · v₂ = 0。因为 λ² + 1 永远不为 0，必有 v₂ = 0，从而 v₁ = 0。只剩下 x₃ 轴，那里 λ = 1。打个比方：旋转木马把每个座位绕着轴转动，只有轴上的点停在原处。

**为什么 (1 | 1 | 0) 和 (1 | −1 | 0) 互相垂直？** 对称矩阵满足 (A · v⃗) · w⃗ = v⃗ · (A · w⃗)。若 v⃗ 和 w⃗ 是分别属于 λ 和 μ 的特征向量，左边就是 λ · (v⃗ · w⃗)，右边是 μ · (v⃗ · w⃗)。所以 (λ − μ) · (v⃗ · w⃗) = 0。特征值不同时，[[skalarprodukt]] v⃗ · w⃗ 必须为零。

**特征向量有什么用？** 把 (1 | 0 | 0) 分解为 (1 | 1 | 0) 的一半加上 (1 | −1 | 0) 的一半。矩阵把第一部分伸长三倍，第二部分保持不变。合起来又得到实验室里的像 (2 | 1 | 0)。如果每个向量都能这样分解成特征向量，矩阵对每一部分的作用就只是伸缩。并非每个矩阵都能做到，例如旋转 90° 就不行。`,
    en: `**Why does every multiple come along?** A matrix is linear: a number factor can be pulled out. If A · v⃗ = λ · v⃗, then for r ≠ 0

A · (r · v⃗) = r · (A · v⃗) = r · λ · v⃗ = λ · (r · v⃗).

So r · v⃗ is an eigenvector for the same λ. What matters is really **directions**, not single arrows.

**Why only the axes for the diagonal matrix?** Here A · v⃗ = (2v₁ | v₂ | 3v₃). Each coordinate has its own factor. For all of them to be stretched by the same λ, only coordinates with equal factors may be non-zero. The factors 2, 1 and 3 are different, so exactly one coordinate remains.

**How do you find λ without trying?** Write the equation as A · v⃗ − λ · v⃗ = o⃗, that is (A − λE) · v⃗ = o⃗, where E is the identity matrix. We want a solution v⃗ ≠ o⃗. If A − λE is invertible, the only solution is v⃗ = o⃗. If it is not invertible, its columns are linearly dependent: a combination with numbers v₁, v₂, v₃ that are not all 0 gives o⃗. So a solution v⃗ ≠ o⃗ exists exactly when the [[determinante|determinant]] det(A − λE) = 0.

**For the symmetric matrix** this gives (1 − λ) · ((2 − λ)² − 1) = 0. The solutions are λ = 1 and λ = 3. For λ = 3 the equations require v₁ = v₂ and v₃ = 0. For λ = 1 they only require v₂ = −v₁, while v₃ is free. So eigenvalue 1 has a whole **plane** of eigenvectors (without o⃗), for example also (0 | 0 | 1) and (1 | −1 | 1).

**Why does only the axis remain for the 90° rotation?** For this rotation A · v⃗ = (−v₂ | v₁ | v₃). From −v₂ = λv₁ and v₁ = λv₂ follows (λ² + 1) · v₂ = 0. Since λ² + 1 is never 0, v₂ = 0 and hence v₁ = 0. Only the x₃-axis remains, and there λ = 1. Picture a merry-go-round: it carries every seat around the axis, and only the points on the axis stay in place.

**Why are (1 | 1 | 0) and (1 | −1 | 0) perpendicular?** A symmetric matrix satisfies (A · v⃗) · w⃗ = v⃗ · (A · w⃗). If v⃗ and w⃗ are eigenvectors for λ and μ, the left side is λ · (v⃗ · w⃗) and the right side is μ · (v⃗ · w⃗). So (λ − μ) · (v⃗ · w⃗) = 0. With different eigenvalues the [[skalarprodukt|dot product]] v⃗ · w⃗ must be zero.

**What are eigenvectors good for?** Split (1 | 0 | 0) into half of (1 | 1 | 0) plus half of (1 | −1 | 0). The matrix stretches the first part threefold and leaves the second as it is. Together this gives the image (2 | 1 | 0) from the lab again. If every vector can be split into eigenvectors like this, the matrix merely stretches each part. This does not work for every matrix, for example not for the 90° rotation.`
  },
  formula: {
    intro: {
      de: 'Die Eigenwertgleichung sagt: Die Matrix wirkt auf diesen Vektor nur wie eine Multiplikation mit einer Zahl.',
      zh: '特征值方程说明：对这个向量，矩阵的作用就像乘以一个数。',
      en: 'The eigenvalue equation says: on this vector the matrix acts just like multiplication by a number.'
    },
    eq: 'A · v⃗ = λ · v⃗    det(A − λE) = 0',
    read: {
      de: 'A mal v ist gleich Lambda mal v. Die Eigenwerte sind die Lösungen von: Determinante von A minus Lambda mal E gleich null.',
      zh: 'A 乘 v 等于 lambda 乘 v。特征值是“A 减 lambda 倍 E 的行列式等于零”的解。',
      en: 'A times v equals lambda times v. The eigenvalues are the solutions of: determinant of A minus lambda times E equals zero.'
    },
    symbols: [
      ['A', { de: 'quadratische Matrix (hier 3 × 3)', zh: '方阵（这里是 3 × 3）', en: 'square matrix (here 3 × 3)' }],
      ['v⃗', { de: 'Eigenvektor, nicht der Nullvektor', zh: '特征向量，不是零向量', en: 'eigenvector, not the zero vector' }],
      ['λ', { de: 'Eigenwert: Streckfaktor (negativ: mit Umkehr)', zh: '特征值：伸缩倍数（负数时反向）', en: 'eigenvalue: stretch factor (negative: reversed)' }],
      ['E', { de: 'Einheitsmatrix: E · v⃗ = v⃗', zh: '单位矩阵：E · v⃗ = v⃗', en: 'identity matrix: E · v⃗ = v⃗' }]
    ],
    example: {
      de: `Symmetrische Matrix, v⃗ = (1 | 1 | 0): Zeile mal Spalte ergibt (2 · 1 + 1 · 1 | 1 · 1 + 2 · 1 | 0) = (3 | 3 | 0) = 3 · (1 | 1 | 0). Also ist **λ = 3**.

Probe mit der Determinante: Für λ = 3 ist (1 − 3) · ((2 − 3)² − 1) = (−2) · 0 = 0.`,
      zh: `对称矩阵，v⃗ = (1 | 1 | 0)：行乘列得 (2 · 1 + 1 · 1 | 1 · 1 + 2 · 1 | 0) = (3 | 3 | 0) = 3 · (1 | 1 | 0)。所以 **λ = 3**。

用行列式检验：λ = 3 时，(1 − 3) · ((2 − 3)² − 1) = (−2) · 0 = 0。`,
      en: `Symmetric matrix, v⃗ = (1 | 1 | 0): row times column gives (2 · 1 + 1 · 1 | 1 · 1 + 2 · 1 | 0) = (3 | 3 | 0) = 3 · (1 | 1 | 0). So **λ = 3**.

Check with the determinant: for λ = 3 we get (1 − 3) · ((2 − 3)² − 1) = (−2) · 0 = 0.`
    },
    deeper: {
      de: 'Ist bei einer Drehung im Raum die Achse immer die einzige Eigenrichtung? Nein. Das gilt für alle Drehwinkel von 0° bis 360° außer 0°, 180° und 360° (also auch für die 90° im Labor). Bei einer Drehung um **180°** wird jeder Vektor senkrecht zur Achse genau umgedreht: Er ist ein Eigenvektor zu λ = −1, zusätzlich zu den Vektoren auf der Achse mit λ = 1. Bei 0° (oder 360°) ändert sich nichts, und jeder Vektor ≠ o⃗ ist Eigenvektor zu λ = 1.',
      zh: '空间中的旋转，旋转轴总是唯一的特征方向吗？不是。在 0° 到 360° 的旋转角中，除 0°、180°、360° 外都是这样（实验室里的 90° 也是）。旋转 **180°** 时，每个垂直于轴的向量正好反向：它是属于 λ = −1 的特征向量，此外轴上的向量仍属于 λ = 1。旋转 0°（或 360°）时什么都不变，每个 v⃗ ≠ o⃗ 都是属于 λ = 1 的特征向量。',
      en: 'Is the axis of a rotation in space always the only eigendirection? No. This holds for all angles from 0° to 360° except 0°, 180° and 360° (so also for the 90° in the lab). For a rotation by **180°** every vector perpendicular to the axis is exactly reversed: it is an eigenvector with λ = −1, in addition to the vectors on the axis with λ = 1. At 0° (or 360°) nothing changes, and every vector ≠ o⃗ is an eigenvector with λ = 1.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Eigenvektor bleibt durch die Matrix unverändert.“', zh: '“特征向量经过矩阵作用后保持不变。”', en: '"An eigenvector is left unchanged by the matrix."' },
      fix: {
        de: 'Das stimmt nur für λ = 1. Ein Eigenvektor bleibt auf seiner Geraden, darf aber gestreckt, gestaucht oder umgedreht werden. Bei der Diagonalmatrix wird (0 | 0 | 1) zu (0 | 0 | 3).',
        zh: '只有 λ = 1 时才是这样。特征向量留在自己的直线上，但可以被拉长、缩短或反向。对角矩阵把 (0 | 0 | 1) 变成 (0 | 0 | 3)。',
        en: 'That is true only for λ = 1. An eigenvector stays on its line but may be stretched, shrunk or reversed. The diagonal matrix turns (0 | 0 | 1) into (0 | 0 | 3).'
      }
    },
    {
      claim: { de: '„Zeigt A · v⃗ in die Gegenrichtung, ist v⃗ kein Eigenvektor.“', zh: '“如果 A · v⃗ 指向相反方向，v⃗ 就不是特征向量。”', en: '"If A · v⃗ points the opposite way, v⃗ is not an eigenvector."' },
      fix: {
        de: 'Entscheidend ist die Gerade, nicht der Richtungssinn. Gilt A · v⃗ = −v⃗, so ist v⃗ ein Eigenvektor mit λ = −1, wie bei einer Spiegelung der Vektor senkrecht zum Spiegel.',
        zh: '关键是直线，而不是指向。若 A · v⃗ = −v⃗，则 v⃗ 是属于 λ = −1 的特征向量，例如镜像中垂直于镜面的向量。',
        en: 'What counts is the line, not which way the arrow points. If A · v⃗ = −v⃗, then v⃗ is an eigenvector with λ = −1, like the vector perpendicular to a mirror under a reflection.'
      }
    },
    {
      claim: { de: '„Zu jedem Eigenwert gehört genau ein Eigenvektor.“', zh: '“每个特征值只对应一个特征向量。”', en: '"Each eigenvalue has exactly one eigenvector."' },
      fix: {
        de: 'Mit v⃗ ist auch jedes Vielfache r · v⃗ (r ≠ 0) ein Eigenvektor. Manchmal sind es sogar alle Vektoren ≠ o⃗ einer Ebene, wie bei λ = 1 der symmetrischen Matrix.',
        zh: '若 v⃗ 是特征向量，每个倍数 r · v⃗（r ≠ 0）也是。有时甚至是一个平面里所有 ≠ o⃗ 的向量，例如对称矩阵的 λ = 1。',
        en: 'With v⃗, every multiple r · v⃗ (r ≠ 0) is an eigenvector too. Sometimes it is even every vector ≠ o⃗ of a plane, as for λ = 1 of the symmetric matrix.'
      }
    },
    {
      claim: { de: '„Die Koordinatenachsen sind immer Eigenrichtungen.“', zh: '“坐标轴总是特征方向。”', en: '"The coordinate axes are always eigendirections."' },
      fix: {
        de: 'Bei einer Diagonalmatrix ja. Bei der symmetrischen Matrix wird (1 | 0 | 0) aber zu (2 | 1 | 0) und kippt aus der x₁-Achse. Die Eigenrichtungen liegen dort diagonal.',
        zh: '对角矩阵确实如此。但对称矩阵把 (1 | 0 | 0) 变成 (2 | 1 | 0)，偏离了 x₁ 轴。它的特征方向在对角线上。',
        en: 'For a diagonal matrix, yes. But the symmetric matrix turns (1 | 0 | 0) into (2 | 1 | 0), tipping it off the x₁-axis. Its eigendirections lie diagonally.'
      }
    }
  ],
  life: {
    de: `**Bild verzerren:** Ziehst du ein Foto nur in die Breite, behalten waagrechte und senkrechte Pfeile ihre Richtung: Es sind Eigenvektoren. Schräge Linien kippen.

**Schwingungen:** Bei zwei gleichen, durch eine Feder gekoppelten Pendeln gibt es (bei kleinen Ausschlägen) besondere Schwingungsformen, bei denen beide im selben Takt schwingen: gleichsinnig oder gegensinnig. Mathematisch sind das Eigenvektoren.

**Suchmaschinen:** Das PageRank-Verfahren von Google bewertet Webseiten nach ihren Verlinkungen. Die Liste der Bewertungen ist ein Eigenvektor einer riesigen Matrix.

Und was geschieht bei mehreren Drehungen? In der nächsten Lektion „Drehungen hintereinander“ führst du zwei Drehungen nacheinander aus.`,
    zh: `**拉伸图片：** 只把一张照片横向拉宽，水平和竖直的箭头方向不变：它们是特征向量。斜线则会改变倾角。

**振动：** 两个用弹簧连起来的相同的摆，在摆角很小时有两种特殊的振动方式，两摆节拍完全一致：同向摆或反向摆。在数学上它们就是特征向量。

**搜索引擎：** 谷歌的 PageRank 方法按照链接关系给网页打分。所有分数排成的向量，是一个巨大矩阵的特征向量。

如果旋转不止一次呢？在下一课“先后两次旋转”中，你将接连做两次旋转。`,
    en: `**Stretching a picture:** if you only make a photo wider, horizontal and vertical arrows keep their direction: they are eigenvectors. Slanted lines tilt.

**Vibrations:** two identical pendulums joined by a spring have, for small swings, special patterns of motion in which both swing in the same rhythm: in step or in opposite directions. Mathematically these are eigenvectors.

**Search engines:** Google's PageRank method rates web pages by the links between them. The list of ratings is an eigenvector of a huge matrix.

And what happens with several rotations? In the next lesson, "Rotations one after the other", you carry out two rotations in turn.`
  },
  quiz: [
    {
      q: { de: 'Die symmetrische Matrix macht aus (x₁ | x₂ | x₃) den Vektor (2x₁ + x₂ | x₁ + 2x₂ | x₃). Welcher Vektor ist ein Eigenvektor zu λ = 3?', zh: '对称矩阵把 (x₁ | x₂ | x₃) 变成 (2x₁ + x₂ | x₁ + 2x₂ | x₃)。哪个向量是属于 λ = 3 的特征向量？', en: 'The symmetric matrix turns (x₁ | x₂ | x₃) into (2x₁ + x₂ | x₁ + 2x₂ | x₃). Which vector is an eigenvector with λ = 3?' },
      options: [
        { de: '(−2 | −2 | 0)', zh: '(−2 | −2 | 0)', en: '(−2 | −2 | 0)' },
        { de: '(2 | −2 | 0)', zh: '(2 | −2 | 0)', en: '(2 | −2 | 0)' },
        { de: '(0 | 0 | 2)', zh: '(0 | 0 | 2)', en: '(0 | 0 | 2)' },
        { de: '(1 | 2 | 0)', zh: '(1 | 2 | 0)', en: '(1 | 2 | 0)' }
      ],
      answer: 0,
      explain: { de: 'Das Bild von (−2 | −2 | 0) ist (−6 | −6 | 0), also das Dreifache. (2 | −2 | 0) und (0 | 0 | 2) haben λ = 1, und (1 | 2 | 0) wird zu (4 | 5 | 0), nicht parallel.', zh: '(−2 | −2 | 0) 的像是 (−6 | −6 | 0)，即原来的三倍。(2 | −2 | 0) 和 (0 | 0 | 2) 的 λ = 1，而 (1 | 2 | 0) 变成 (4 | 5 | 0)，不平行。', en: 'The image of (−2 | −2 | 0) is (−6 | −6 | 0), three times as long. (2 | −2 | 0) and (0 | 0 | 2) have λ = 1, and (1 | 2 | 0) becomes (4 | 5 | 0), not parallel.' }
    },
    {
      q: { de: 'Es ist A · (2 | −1 | 0) = (−4 | 2 | 0). Was folgt?', zh: '已知 A · (2 | −1 | 0) = (−4 | 2 | 0)。由此可知什么？', en: 'We have A · (2 | −1 | 0) = (−4 | 2 | 0). What follows?' },
      options: [
        { de: 'Eigenvektor mit λ = −2', zh: '是特征向量，λ = −2', en: 'An eigenvector with λ = −2' },
        { de: 'Eigenvektor mit λ = 2', zh: '是特征向量，λ = 2', en: 'An eigenvector with λ = 2' },
        { de: 'Kein Eigenvektor, weil sich der Richtungssinn umkehrt', zh: '不是特征向量，因为指向反了', en: 'Not an eigenvector, because the arrow is reversed' }
      ],
      answer: 0,
      explain: { de: '(−4 | 2 | 0) = −2 · (2 | −1 | 0). Beide liegen auf derselben Geraden, λ ist negativ.', zh: '(−4 | 2 | 0) = −2 · (2 | −1 | 0)。两者在同一直线上，λ 为负数。', en: '(−4 | 2 | 0) = −2 · (2 | −1 | 0). Both lie on the same line, and λ is negative.' }
    },
    {
      q: { de: 'Welcher Vektor ist ein Eigenvektor der Drehung um 90° um die x₃-Achse?', zh: '哪个向量是绕 x₃ 轴旋转 90° 的特征向量？', en: 'Which vector is an eigenvector of the rotation by 90° about the x₃-axis?' },
      options: [
        { de: '(0 | 0 | −2)', zh: '(0 | 0 | −2)', en: '(0 | 0 | −2)' },
        { de: '(1 | 0 | 0)', zh: '(1 | 0 | 0)', en: '(1 | 0 | 0)' },
        { de: '(1 | 1 | 0)', zh: '(1 | 1 | 0)', en: '(1 | 1 | 0)' },
        { de: '(1 | 0 | 1)', zh: '(1 | 0 | 1)', en: '(1 | 0 | 1)' }
      ],
      answer: 0,
      explain: { de: 'Nur Vektoren auf der Drehachse bleiben auf ihrer Geraden. (0 | 0 | −2) bleibt unverändert, λ = 1.', zh: '只有旋转轴上的向量留在原直线上。(0 | 0 | −2) 保持不变，λ = 1。', en: 'Only vectors on the axis stay on their line. (0 | 0 | −2) is unchanged, λ = 1.' }
    }
  ],
  ledger: [
    { v: 3, calc: () => (2 * 1 + 1 * 1) / 1, note: 'sym·(1,1,0) first component = lambda' },
    { v: 1, calc: () => 2 * 1 + 1 * -1, note: 'sym·(1,-1,0) first component = lambda' },
    { v: 0, calc: () => (1 - 3) * ((2 - 3) ** 2 - 1) + 0, note: 'det(sym - 3E)' },
    { v: -6, calc: () => 2 * -2 + 1 * -2, note: 'sym·(-2,-2,0)' },
    { v: 5, calc: () => 1 * 1 + 2 * 2, note: 'sym·(1,2,0) second component' },
    { v: -2, calc: () => -4 / 2, note: 'quiz lambda' },
    { v: 90, calc: () => Math.atan2(1, 0) * 180 / Math.PI, note: 'rotation angle: image of e1 is e2' }
  ]
});
