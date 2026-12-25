/* V-D20 · Wissen: Hauptachsentransformation / 主轴变换 / Principal axis transformation */
Lab.deep({
  id: 'V-D20',
  lead: {
    de: 'Stehen in der Gleichung einer Fläche zweiten Grades gemischte Terme wie xy, so liegt die Fläche schief im Koordinatensystem. Dreht man die Koordinatenachsen auf die [[eigenvektor|Eigenvektoren]] der zugehörigen symmetrischen [[matrix]], verschwinden die gemischten Terme. Das ist die [[hauptachsentransformation]].',
    zh: '如果二次曲面的方程里有 xy 这样的交叉项，曲面在坐标系中就是斜放的。把坐标轴旋转到对应对称[[matrix]]的[[eigenvektor]]方向上，交叉项就消失了。这就是[[hauptachsentransformation]]。',
    en: 'If the equation of a surface of degree two contains mixed terms such as xy, the surface lies tilted in the coordinate system. Rotate the coordinate axes onto the [[eigenvektor|eigenvectors]] of the corresponding symmetric [[matrix]], and the mixed terms disappear. This is the [[hauptachsentransformation]].'
  },
  seen: {
    de: `Zuerst hast du Fläche A gesehen: 2x² + 2y² + 1,5z² + 2xy = 1, ein schief liegendes Ellipsoid. Mit dem Regler **Drehung des Koordinatensystems φ** hast du die Achsen x′ (orange) und y′ (violett) um die z-Achse gedreht. Das Ellipsoid bleibt dabei liegen, nur seine Beschreibung ändert sich. Unter dem Regler steht jeweils die Gleichung im gedrehten System:

<table><tr><th>φ</th><th>x′²</th><th>y′²</th><th>x′y′</th></tr><tr><td>0°</td><td>2</td><td>2</td><td>2</td></tr><tr><td>15°</td><td>2,5</td><td>1,5</td><td>1,73</td></tr><tr><td>30°</td><td>2,87</td><td>1,13</td><td>1</td></tr><tr><td>45°</td><td>3</td><td>1</td><td>0</td></tr></table>

Der Koeffizient von z² bleibt immer 1,5. Bei **φ = 45°** lautet die Gleichung 3x′² + y′² + 1,5z² = 1, und das Labor zeigt die Halbachsen 0,58 · 1 · 0,82. Bei 135° ist der gemischte Term ebenfalls null: x′² + 3y′² + 1,5z² = 1. Es sind dieselben Zahlen, nur haben x′ und y′ die Rollen getauscht.

Bei Fläche B, 3,25x² + 1,75y² + 2z² + 2,6xy = 1, waren die Eigenwerte 4, 1 und 2 vorgegeben (2,6 ist ein gerundeter Wert). Bei **φ = 30°** verschwindet der gemischte Term: 4x′² + y′² + 2z² = 1 mit den Halbachsen 0,5 · 1 · 0,71. Auch bei 120° verschwindet er, nun mit vertauschten Rollen: x′² + 4y′² + 2z² = 1.

Im **Diagramm** siehst du den Schnitt in der Höhe z = 0: eine schiefe Ellipse. In der richtigen Stellung liegen x′ und y′ genau auf ihrer langen und kurzen Achse.`,
    zh: `首先你看到的是曲面 A：2x² + 2y² + 1.5z² + 2xy = 1，一个斜放的椭球。用滑块**坐标系的旋转角 φ**，你让 x′ 轴（橙色）和 y′ 轴（紫色）绕 z 轴旋转。椭球本身不动，改变的只是描述它的方式。滑块下方显示旋转后坐标系中的方程：

<table><tr><th>φ</th><th>x′²</th><th>y′²</th><th>x′y′</th></tr><tr><td>0°</td><td>2</td><td>2</td><td>2</td></tr><tr><td>15°</td><td>2.5</td><td>1.5</td><td>1.73</td></tr><tr><td>30°</td><td>2.87</td><td>1.13</td><td>1</td></tr><tr><td>45°</td><td>3</td><td>1</td><td>0</td></tr></table>

z² 的系数始终是 1.5。当 **φ = 45°** 时，方程为 3x′² + y′² + 1.5z² = 1，实验室显示半轴 0.58 · 1 · 0.82。在 135° 时交叉项同样为零：x′² + 3y′² + 1.5z² = 1。数字相同，只是 x′ 和 y′ 交换了角色。

曲面 B 为 3.25x² + 1.75y² + 2z² + 2.6xy = 1，题目给出特征值 4、1 和 2（2.6 是舍入值）。当 **φ = 30°** 时交叉项消失：4x′² + y′² + 2z² = 1，半轴为 0.5 · 1 · 0.71。在 120° 时交叉项同样消失，只是角色交换：x′² + 4y′² + 2z² = 1。

在**图表**中你看到 z = 0 处的截面：一个斜放的椭圆。转到正确的位置时，x′ 和 y′ 正好落在它的长轴和短轴上。`,
    en: `First you saw surface A: 2x² + 2y² + 1.5z² + 2xy = 1, a tilted ellipsoid. With the slider **Rotation of the coordinate system φ** you turned the axes x′ (orange) and y′ (purple) about the z-axis. The ellipsoid stays where it is; only its description changes. Below the slider you read the equation in the rotated system:

<table><tr><th>φ</th><th>x′²</th><th>y′²</th><th>x′y′</th></tr><tr><td>0°</td><td>2</td><td>2</td><td>2</td></tr><tr><td>15°</td><td>2.5</td><td>1.5</td><td>1.73</td></tr><tr><td>30°</td><td>2.87</td><td>1.13</td><td>1</td></tr><tr><td>45°</td><td>3</td><td>1</td><td>0</td></tr></table>

The coefficient of z² is always 1.5. At **φ = 45°** the equation reads 3x′² + y′² + 1.5z² = 1, and the lab shows the semi-axes 0.58 · 1 · 0.82. At 135° the mixed term is zero as well: x′² + 3y′² + 1.5z² = 1. These are the same numbers; only x′ and y′ have swapped roles.

For surface B, 3.25x² + 1.75y² + 2z² + 2.6xy = 1, the eigenvalues 4, 1 and 2 were given (2.6 is a rounded value). At **φ = 30°** the mixed term disappears: 4x′² + y′² + 2z² = 1 with the semi-axes 0.5 · 1 · 0.71. It also disappears at 120°, now with the roles swapped: x′² + 4y′² + 2z² = 1.

In the **Diagram** you see the section at height z = 0: a tilted ellipse. In the right position x′ and y′ lie exactly on its long and short axis.`
  },
  why: {
    de: `**Schritt 1: Die Gleichung als Matrix.** Mit dem Spaltenvektor x = (x | y | z) und einer symmetrischen Matrix S lässt sich die Gleichung als xᵀ · S · x = 1 schreiben. Auf der Diagonale stehen die Koeffizienten der Quadrate. Ein gemischter Koeffizient wird **halbiert** und auf zwei Plätze verteilt, denn xy und yx liefern zusammen den Term. Für Fläche A ist S = ((2, 1, 0), (1, 2, 0), (0, 0, 1,5)).

Diese Form hat keine linearen Terme wie 4x. Kommen solche vor, genügt Drehen nicht: Danach muss man die Fläche noch durch quadratische Ergänzung **verschieben**. Das beseitigt den linearen Term in jeder Richtung, deren Eigenwert nicht null ist. Bei Eigenwert null kann er bleiben, wie beim Paraboloid z = x² + y².

**Schritt 2: Eigenvektoren finden.** Gesucht sind Richtungen v mit S · v = λ · v. Aus det(S − λ · E) = 0 folgt hier (1,5 − λ) · ((2 − λ)² − 1) = 0, also λ = 3, 1 oder 1,5. Die zugehörigen Richtungen sind (1 | 1 | 0), (1 | −1 | 0) und (0 | 0 | 1). Die Probe geht schnell: S · (1 | 1 | 0) = (3 | 3 | 0), das ist das Dreifache des Vektors. S · (1 | −1 | 0) = (1 | −1 | 0), der Vektor bleibt unverändert. Die beiden ersten Richtungen sind die Winkelhalbierenden in der xy-Ebene, also gerade um 45° gegen die alten Achsen gedreht. Genau diesen Winkel hast du mit dem Regler gefunden.

**Schritt 3: Sie stehen senkrecht, und das ist kein Zufall.** Seien v₁ und v₂ Eigenvektoren zu den Eigenwerten λ₁ und λ₂. Weil S symmetrisch ist, darf man S im [[skalarprodukt]] auf die andere Seite schieben: (S · v₁) · v₂ = v₁ · (S · v₂). Links steht λ₁ · (v₁ · v₂), rechts λ₂ · (v₁ · v₂). Also ist (λ₁ − λ₂) · (v₁ · v₂) = 0. Sind die Eigenwerte verschieden, muss v₁ · v₂ = 0 sein: Die Vektoren sind [[orthogonal]]. Bei gleichen Eigenwerten kann man senkrechte Eigenvektoren auswählen. Dass es immer drei davon mit reellen Eigenwerten gibt, sagt der Spektralsatz.

**Schritt 4: Drehen.** Man normiert die drei Vektoren auf die Länge 1 und schreibt sie als Spalten in eine Matrix R. Bei passender Reihenfolge und Vorzeichen ist R eine Drehmatrix. Dann gilt x = R · x′ und damit xᵀ · S · x = x′ᵀ · (Rᵀ · S · R) · x′. Der Eintrag in Zeile i und Spalte j von Rᵀ · S · R ist vᵢ · (S · vⱼ) = λⱼ · (vᵢ · vⱼ). Das ist λⱼ für i = j und null sonst. Übrig bleibt λ₁x′² + λ₂y′² + λ₃z′² = 1, ohne gemischte Terme.

**Schritt 5: Halbachsen ablesen.** Auf der x′-Achse ist y′ = z′ = 0. Dann bleibt λ₁x′² = 1. Für λ₁ > 0 ist also x′ = ±1/√λ₁. Ein großer Eigenwert gehört deshalb zu einer kurzen Halbachse.

Stell dir ein schief hängendes Bild an der Wand vor: Du kannst das Bild gerade hängen oder den Kopf schief legen. Die Hauptachsentransformation legt den Kopf schief, das Bild bleibt, wie es ist.`,
    zh: `**第 1 步：把方程写成矩阵形式。** 用列向量 x = (x | y | z) 和对称矩阵 S，方程可以写成 xᵀ · S · x = 1。对角线上是平方项的系数。交叉项的系数要**减半**后分放在两个位置，因为 xy 和 yx 合起来才给出这一项。对曲面 A 有 S = ((2, 1, 0), (1, 2, 0), (0, 0, 1.5))。

这种形式不含 4x 之类的一次项。如果有一次项，只靠旋转是不够的：旋转之后还要用配方法把曲面**平移**。在特征值不为零的每个方向上，一次项都可以这样消去。特征值为零时一次项可能保留下来，例如抛物面 z = x² + y²。

**第 2 步：求特征向量。** 要找满足 S · v = λ · v 的方向 v。由 det(S − λ · E) = 0，这里得到 (1.5 − λ) · ((2 − λ)² − 1) = 0，即 λ = 3、1 或 1.5。对应的方向是 (1 | 1 | 0)、(1 | −1 | 0) 和 (0 | 0 | 1)。验算很快：S · (1 | 1 | 0) = (3 | 3 | 0)，是原向量的三倍；S · (1 | −1 | 0) = (1 | −1 | 0)，向量保持不变。前两个方向是 xy 平面内的角平分线，相对原坐标轴正好转了 45°，这就是你用滑块找到的角。

**第 3 步：它们互相垂直，这并非巧合。** 设 v₁ 和 v₂ 是特征值 λ₁ 和 λ₂ 的特征向量。因为 S 对称，在[[skalarprodukt]]中可以把 S 移到另一个因子上：(S · v₁) · v₂ = v₁ · (S · v₂)。左边是 λ₁ · (v₁ · v₂)，右边是 λ₂ · (v₁ · v₂)。所以 (λ₁ − λ₂) · (v₁ · v₂) = 0。如果两个特征值不同，就必有 v₁ · v₂ = 0：两个向量[[orthogonal]]。如果特征值相等，可以选取互相垂直的特征向量。总能找到三个这样的向量且特征值都是实数，这就是谱定理。

**第 4 步：旋转。** 把三个向量单位化，作为列写成矩阵 R。适当选择顺序和正负号，R 就是一个旋转矩阵。于是 x = R · x′，从而 xᵀ · S · x = x′ᵀ · (Rᵀ · S · R) · x′。Rᵀ · S · R 中第 i 行第 j 列的元素是 vᵢ · (S · vⱼ) = λⱼ · (vᵢ · vⱼ)。当 i = j 时它等于 λⱼ，否则为零。剩下的就是 λ₁x′² + λ₂y′² + λ₃z′² = 1，没有交叉项。

**第 5 步：读出半轴。** 在 x′ 轴上 y′ = z′ = 0，于是只剩 λ₁x′² = 1。当 λ₁ > 0 时，x′ = ±1/√λ₁。所以大的特征值对应短的半轴。

想象墙上挂歪了的一幅画：你可以把画扶正，也可以把头歪过去。主轴变换是把头歪过去，画本身保持原样。`,
    en: `**Step 1: The equation as a matrix.** With the column vector x = (x | y | z) and a symmetric matrix S the equation can be written as xᵀ · S · x = 1. The diagonal holds the coefficients of the squares. A mixed coefficient is **halved** and shared between two places, because xy and yx together give the term. For surface A, S = ((2, 1, 0), (1, 2, 0), (0, 0, 1.5)).

This form has no linear terms such as 4x. If there are any, rotating is not enough: afterwards you also have to **shift** the surface by completing the square. This removes the linear term in every direction whose eigenvalue is not zero. For eigenvalue zero it may remain, as with the paraboloid z = x² + y².

**Step 2: Find the eigenvectors.** We look for directions v with S · v = λ · v. Here det(S − λ · E) = 0 gives (1.5 − λ) · ((2 − λ)² − 1) = 0, so λ = 3, 1 or 1.5. The corresponding directions are (1 | 1 | 0), (1 | −1 | 0) and (0 | 0 | 1). The check is quick: S · (1 | 1 | 0) = (3 | 3 | 0), three times the vector. S · (1 | −1 | 0) = (1 | −1 | 0), the vector stays unchanged. The first two directions are the angle bisectors in the xy-plane, turned by exactly 45° against the old axes. This is the angle you found with the slider.

**Step 3: They are perpendicular, and that is no accident.** Let v₁ and v₂ be eigenvectors for the eigenvalues λ₁ and λ₂. Since S is symmetric, you may move S to the other factor of the [[skalarprodukt]]: (S · v₁) · v₂ = v₁ · (S · v₂). The left side is λ₁ · (v₁ · v₂), the right side λ₂ · (v₁ · v₂). So (λ₁ − λ₂) · (v₁ · v₂) = 0. If the eigenvalues differ, v₁ · v₂ = 0 must hold: the vectors are [[orthogonal]]. For equal eigenvalues you can choose perpendicular eigenvectors. That there are always three of them, with real eigenvalues, is the spectral theorem.

**Step 4: Rotate.** Scale the three vectors to length 1 and write them as the columns of a matrix R. With a suitable order and signs, R is a rotation matrix. Then x = R · x′ and therefore xᵀ · S · x = x′ᵀ · (Rᵀ · S · R) · x′. The entry in row i and column j of Rᵀ · S · R is vᵢ · (S · vⱼ) = λⱼ · (vᵢ · vⱼ). This is λⱼ for i = j and zero otherwise. What remains is λ₁x′² + λ₂y′² + λ₃z′² = 1, without mixed terms.

**Step 5: Read off the semi-axes.** On the x′-axis y′ = z′ = 0. Then λ₁x′² = 1 remains. So for λ₁ > 0, x′ = ±1/√λ₁. A large eigenvalue therefore belongs to a short semi-axis.

Think of a picture hanging crooked on the wall: you can straighten the picture or tilt your head. The principal axis transformation tilts your head; the picture stays as it is.`
  },
  formula: {
    intro: {
      de: 'Für eine symmetrische Matrix S mit den Eigenwerten λ₁, λ₂, λ₃ wird xᵀ · S · x = 1 im System aus drei zueinander senkrechten Eigenvektoren der Länge 1 zu:',
      zh: '对特征值为 λ₁、λ₂、λ₃ 的对称矩阵 S，在由三个互相垂直的单位特征向量构成的坐标系中，xᵀ · S · x = 1 变为：',
      en: 'For a symmetric matrix S with the eigenvalues λ₁, λ₂, λ₃, in the system of three mutually perpendicular eigenvectors of length 1, xᵀ · S · x = 1 becomes:'
    },
    eq: 'λ₁x′² + λ₂y′² + λ₃z′² = 1    rᵢ = 1/√λᵢ',
    read: {
      de: 'Lambda eins mal x Strich Quadrat plus die beiden anderen Terme gleich eins; die Halbachse ist eins durch Wurzel aus Lambda.',
      zh: 'λ₁ 乘 x′ 的平方加上另外两项等于一；半轴等于 λ 的平方根分之一。',
      en: 'Lambda one times x prime squared plus the two other terms equals one; the semi-axis is one over the square root of lambda.'
    },
    symbols: [
      ['λᵢ', { de: 'Eigenwerte von S (für ein Ellipsoid alle positiv)', zh: 'S 的特征值（椭球要求全部为正）', en: 'eigenvalues of S (all positive for an ellipsoid)' }],
      ['x′, y′, z′', { de: 'Koordinaten entlang der Eigenvektoren', zh: '沿特征向量方向的坐标', en: 'coordinates along the eigenvectors' }],
      ['rᵢ', { de: 'Länge der i-ten Halbachse (nur für λᵢ > 0)', zh: '第 i 个半轴的长度（仅当 λᵢ > 0）', en: 'length of the i-th semi-axis (only for λᵢ > 0)' }]
    ],
    example: {
      de: 'Fläche B hat die Eigenwerte 4, 1 und 2. Die Halbachsen sind 1/√4 = 0,5, 1/√1 = 1 und 1/√2 ≈ 0,71.',
      zh: '曲面 B 的特征值为 4、1 和 2。半轴为 1/√4 = 0.5、1/√1 = 1 和 1/√2 ≈ 0.71。',
      en: 'Surface B has the eigenvalues 4, 1 and 2. The semi-axes are 1/√4 = 0.5, 1/√1 = 1 and 1/√2 ≈ 0.71.'
    },
    deeper: {
      de: 'Für eine Drehung um die z-Achse lässt sich der Winkel direkt berechnen. Bei a x² + b y² + d xy mit a ≠ b gilt: tan(2φ) = d / (a − b). Bei a = b und d ≠ 0 ist φ = 45°. Für Fläche B: tan(2φ) = 2,6 / 1,5 ≈ 1,73, also 2φ ≈ 60° und φ ≈ 30°.',
      zh: '对于绕 z 轴的旋转，角度可以直接算出。对 a x² + b y² + d xy，当 a ≠ b 时有 tan(2φ) = d / (a − b)；当 a = b 且 d ≠ 0 时 φ = 45°。曲面 B：tan(2φ) = 2.6 / 1.5 ≈ 1.73，所以 2φ ≈ 60°，φ ≈ 30°。',
      en: 'For a rotation about the z-axis the angle can be computed directly. For a x² + b y² + d xy with a ≠ b: tan(2φ) = d / (a − b). For a = b and d ≠ 0, φ = 45°. For surface B: tan(2φ) = 2.6 / 1.5 ≈ 1.73, so 2φ ≈ 60° and φ ≈ 30°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„In die Matrix kommt der ganze Koeffizient des gemischten Terms.“', zh: '“交叉项的系数要整个写进矩阵。”', en: '"The whole coefficient of the mixed term goes into the matrix."' },
      fix: { de: 'Er wird halbiert: Aus 2xy wird zweimal die 1, oben und unten neben der Diagonale. Sonst zählt xᵀ · S · x den Term doppelt.', zh: '要减半：2xy 对应对角线两侧的两个 1。否则 xᵀ · S · x 会把这一项算两倍。', en: 'It is halved: 2xy becomes a 1 twice, on both sides of the diagonal. Otherwise xᵀ · S · x counts the term twice.' }
    },
    {
      claim: { de: '„Beim Drehen des Koordinatensystems ändert sich die Fläche.“', zh: '“旋转坐标系时曲面也跟着改变。”', en: '"Rotating the coordinate system changes the surface."' },
      fix: { de: 'Die Fläche bleibt genau gleich. Nur die Koordinaten ihrer Punkte, und damit die Koeffizienten, ändern sich. Bei Fläche A bleibt zum Beispiel die Summe der Koeffizienten von x′² und y′² immer 4.', zh: '曲面完全不变。改变的只是其上各点的坐标，因而系数改变。例如曲面 A 中，x′² 与 y′² 的系数之和始终为 4。', en: 'The surface stays exactly the same. Only the coordinates of its points, and hence the coefficients, change. For surface A, for example, the sum of the coefficients of x′² and y′² is always 4.' }
    },
    {
      claim: { de: '„Der größte Eigenwert gehört zur längsten Halbachse.“', zh: '“最大的特征值对应最长的半轴。”', en: '"The largest eigenvalue belongs to the longest semi-axis."' },
      fix: { de: 'Umgekehrt: r = 1/√λ. Bei Fläche B gehört λ = 4 zur kürzesten Halbachse 0,5 und λ = 1 zur längsten mit der Länge 1.', zh: '正好相反：r = 1/√λ。曲面 B 中 λ = 4 对应最短的半轴 0.5，λ = 1 对应最长的半轴 1。', en: 'The other way round: r = 1/√λ. For surface B, λ = 4 belongs to the shortest semi-axis 0.5 and λ = 1 to the longest, of length 1.' }
    },
    {
      claim: { de: '„Die Koeffizienten der schiefen Gleichung sind schon die Eigenwerte.“', zh: '“斜放方程的系数就是特征值。”', en: '"The coefficients of the tilted equation are already the eigenvalues."' },
      fix: { de: 'Sicher gilt das nur, wenn keine gemischten Terme da sind. Fläche A hat die Koeffizienten 2, 2 und 1,5, aber die Eigenwerte 3, 1 und 1,5.', zh: '只有没有交叉项时才能保证这一点。曲面 A 的系数是 2、2、1.5，特征值却是 3、1、1.5。', en: 'That is only guaranteed without mixed terms. Surface A has the coefficients 2, 2 and 1.5, but the eigenvalues 3, 1 and 1.5.' }
    }
  ],
  life: {
    de: `**Drehende Körper:** Der Trägheitstensor eines starren Körpers ist eine symmetrische Matrix. Seine Eigenvektoren sind die Hauptträgheitsachsen. Um eine solche Achse durch den Schwerpunkt kann ein freier Körper drehen, ohne zu taumeln. Sind die drei Trägheitsmomente verschieden, ist die Drehung um die Achse mit dem mittleren allerdings nicht stabil. Beim dynamischen Auswuchten eines Autorads sorgt man mit kleinen Gewichten dafür, dass die Radachse eine solche Hauptachse durch den Schwerpunkt ist.

**Bauteile:** In einem belasteten Bauteil beschreibt eine symmetrische Matrix die Spannungen in einem Punkt. Auf Schnittflächen senkrecht zu ihren Eigenvektoren wirkt nur Zug oder Druck, keine Schubspannung.

**Daten:** Bei der Hauptkomponentenanalyse dreht man das Koordinatensystem auf die Eigenvektoren der Kovarianzmatrix. So findet man die Richtung, in der die Messwerte am stärksten streuen.`,
    zh: `**转动的物体：** 刚体的惯性张量是一个对称矩阵，它的特征向量就是惯性主轴。自由物体绕过质心的主轴转动可以不摇晃。不过当三个转动惯量各不相同时，绕中间转动惯量对应主轴的转动是不稳定的。汽车车轮做动平衡时，就是用小配重让车轮的转轴成为过质心的主轴。

**构件：** 受力构件中一点的应力可以用对称矩阵描述。在垂直于其特征向量的截面上只有拉应力或压应力，没有切应力。

**数据：** 主成分分析把坐标系旋转到协方差矩阵的特征向量上，从而找出测量值分散得最厉害的方向。`,
    en: `**Spinning bodies:** The inertia tensor of a rigid body is a symmetric matrix. Its eigenvectors are the principal axes of inertia. A free body can spin about such an axis through its centre of mass without wobbling. If the three moments of inertia differ, however, rotation about the axis with the middle one is not stable. In dynamic balancing of a car wheel, small weights make sure that the axle is such a principal axis through the centre of mass.

**Structural parts:** In a loaded part a symmetric matrix describes the stresses at a point. On cuts perpendicular to its eigenvectors there is only tension or compression, no shear stress.

**Data:** Principal component analysis rotates the coordinate system onto the eigenvectors of the covariance matrix. This reveals the direction in which the measured values scatter most.`
  },
  quiz: [
    {
      q: { de: 'Welche Matrix gehört zu 5x² + 2y² + 3z² + 4xy = 1 (in der Form xᵀ · S · x = 1 mit symmetrischem S)?', zh: '哪个矩阵对应 5x² + 2y² + 3z² + 4xy = 1（写成 xᵀ · S · x = 1，S 对称）？', en: 'Which matrix belongs to 5x² + 2y² + 3z² + 4xy = 1 (written as xᵀ · S · x = 1 with symmetric S)?' },
      options: [
        { de: '((5, 2, 0), (2, 2, 0), (0, 0, 3))', zh: '((5, 2, 0), (2, 2, 0), (0, 0, 3))', en: '((5, 2, 0), (2, 2, 0), (0, 0, 3))' },
        { de: '((5, 4, 0), (4, 2, 0), (0, 0, 3))', zh: '((5, 4, 0), (4, 2, 0), (0, 0, 3))', en: '((5, 4, 0), (4, 2, 0), (0, 0, 3))' },
        { de: '((5, 0, 0), (0, 2, 0), (0, 0, 3))', zh: '((5, 0, 0), (0, 2, 0), (0, 0, 3))', en: '((5, 0, 0), (0, 2, 0), (0, 0, 3))' }
      ],
      answer: 0,
      explain: { de: 'Der gemischte Koeffizient 4 wird halbiert: zweimal die 2.', zh: '交叉项系数 4 要减半：两个 2。', en: 'The mixed coefficient 4 is halved: a 2 twice.' }
    },
    {
      q: { de: 'Eine symmetrische Matrix hat die Eigenwerte 9, 4 und 1. Wie lang ist die längste Halbachse des Ellipsoids xᵀ · S · x = 1?', zh: '某对称矩阵的特征值为 9、4 和 1。椭球 xᵀ · S · x = 1 最长的半轴有多长？', en: 'A symmetric matrix has the eigenvalues 9, 4 and 1. How long is the longest semi-axis of the ellipsoid xᵀ · S · x = 1?' },
      options: [
        { de: '1', zh: '1', en: '1' },
        { de: '9', zh: '9', en: '9' },
        { de: '3', zh: '3', en: '3' },
        { de: '1/3', zh: '1/3', en: '1/3' }
      ],
      answer: 0,
      explain: { de: 'Die Halbachsen sind 1/√λ, also 1/3, 1/2 und 1. Die längste gehört zum kleinsten Eigenwert.', zh: '半轴为 1/√λ，即 1/3、1/2 和 1。最长的对应最小的特征值。', en: 'The semi-axes are 1/√λ, that is 1/3, 1/2 and 1. The longest belongs to the smallest eigenvalue.' }
    },
    {
      q: { de: 'S = ((2, 1, 0), (1, 2, 0), (0, 0, 1,5)). Welcher Vektor ist ein Eigenvektor von S?', zh: 'S = ((2, 1, 0), (1, 2, 0), (0, 0, 1.5))。哪个向量是 S 的特征向量？', en: 'S = ((2, 1, 0), (1, 2, 0), (0, 0, 1.5)). Which vector is an eigenvector of S?' },
      options: [
        { de: '(1 | −1 | 0)', zh: '(1 | −1 | 0)', en: '(1 | −1 | 0)' },
        { de: '(1 | 0 | 0)', zh: '(1 | 0 | 0)', en: '(1 | 0 | 0)' },
        { de: '(0 | 1 | 0)', zh: '(0 | 1 | 0)', en: '(0 | 1 | 0)' },
        { de: '(1 | 2 | 0)', zh: '(1 | 2 | 0)', en: '(1 | 2 | 0)' }
      ],
      answer: 0,
      explain: { de: 'S · (1 | −1 | 0) = (1 | −1 | 0), also Eigenwert 1. Die anderen Vektoren ändern bei der Multiplikation ihre Richtung.', zh: 'S · (1 | −1 | 0) = (1 | −1 | 0)，特征值为 1。其他向量相乘后方向改变。', en: 'S · (1 | −1 | 0) = (1 | −1 | 0), so the eigenvalue is 1. The other vectors change direction when multiplied.' }
    }
  ],
  ledger: [
    { v: 2.5, calc: () => 3 * Math.cos(Math.PI / 6) ** 2 + Math.sin(Math.PI / 6) ** 2, note: 'A, φ = 15°: x′²' },
    { v: 1.5, calc: () => 3 * Math.sin(Math.PI / 6) ** 2 + Math.cos(Math.PI / 6) ** 2, note: 'A, φ = 15°: y′²' },
    { v: 1.73, calc: () => 4 * Math.cos(Math.PI / 6) * Math.sin(Math.PI / 6), note: 'A, φ = 15°: x′y′; also √3 ≈ tan 2φ for B' },
    { v: 2.87, calc: () => 3 * Math.cos(Math.PI / 12) ** 2 + Math.sin(Math.PI / 12) ** 2, note: 'A, φ = 30°: x′²' },
    { v: 1.13, calc: () => 3 * Math.sin(Math.PI / 12) ** 2 + Math.cos(Math.PI / 12) ** 2, note: 'A, φ = 30°: y′²' },
    { v: 0.58, calc: () => 1 / Math.sqrt(3), note: 'A semi-axis λ = 3' },
    { v: 0.82, calc: () => 1 / Math.sqrt(1.5), note: 'A semi-axis λ = 1.5' },
    { v: 3.25, calc: () => 4 * 0.75 + 0.25, note: 'B x²' },
    { v: 1.75, calc: () => 4 * 0.25 + 0.75, note: 'B y²' },
    { v: 2.6, calc: () => 3 * Math.sqrt(3) / 2, note: 'B xy (rounded)' },
    { v: 0.5, calc: () => 1 / Math.sqrt(4), note: 'B semi-axis λ = 4' },
    { v: 0.71, calc: () => 1 / Math.sqrt(2), note: 'B semi-axis λ = 2' },
    { v: 45, calc: () => Math.atan2(1, 1) * 180 / Math.PI, note: 'A angle' },
    { v: 135, calc: () => 45 + 90, note: 'A second angle' },
    { v: 120, calc: () => 30 + 90, note: 'B second angle' },
    { v: 15, calc: () => 15, note: 'slider step' },
    { v: 30, calc: () => Math.atan(Math.sqrt(3)) / 2 * 180 / Math.PI, note: 'B angle' }
  ]
});
