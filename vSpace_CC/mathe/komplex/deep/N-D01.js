/* N-D01 · Wissen: Die Gaußsche Zahlenebene / 复平面 / The Gauss plane */
Lab.deep({
  id: 'N-D01',
  lead: {
    de: 'Eine [[komplexe_zahl|komplexe Zahl]] z = a + b·i besteht aus zwei reellen Zahlen. Darum reicht die Zahlengerade nicht aus: Die Zahl ist ein Punkt in einer Ebene, der [[gauss_ebene|Gaußschen Zahlenebene]]. Dort kann man mit Zahlen rechnen und gleichzeitig **Geometrie** sehen.',
    zh: '[[komplexe_zahl]] z = a + b·i 由两个实数组成。因此数轴不够用了：它是平面上的一个点——这个平面就是[[gauss_ebene]]。在那里，做数的运算的同时还能看到**几何**。',
    en: 'A [[komplexe_zahl]] z = a + b·i consists of two real numbers. So the number line is not enough: the number is a point in a plane, the [[gauss_ebene]]. There you calculate with numbers and see **geometry** at the same time.'
  },
  seen: {
    de: `Zuerst hast du z = 3 + 2i als Punkt und als roten Pfeil gesehen: 3 Einheiten nach rechts, 2 nach hinten. Die Anzeige nannte |z| = 3,61 und arg z = 33,7°.

Dann hast du z = −2 + 3i eingestellt und danach z = 3 + 4i geprüft. Beim Betrag von 3 + 4i kommt 5 heraus, nicht 7. So sehen die Messwerte aus:

<table><tr><th>z</th><th>Betrag</th><th>Argument</th></tr><tr><td>3 + 2i</td><td>3,61</td><td>33,7°</td></tr><tr><td>−2 + 3i</td><td>3,61</td><td>123,7°</td></tr><tr><td>3 + 4i</td><td>5</td><td>53,1°</td></tr></table>

Bei der Addition kam w (blau) dazu. Für z = 3 + 2i und w = 1 − 3i solltest du z + w vorhersagen; die Rechnung ergibt 4 − i. In der nächsten Aufgabe war z = 1 + i fest, z + w erschien violett, und du hast mit w = −3 + 2i die Summe −2 + 3i erreicht.

Zuletzt war die konjugierte Zahl z̄ (grau) eingeblendet, das Spiegelbild von z an der reellen Achse. Für z = 3 + 2i ist z̄ = 3 − 2i und z · z̄ = 13. Gesucht war ein z mit b ≠ 0 und z · z̄ = 25, etwa 3 + 4i oder −4 + 3i.`,
    zh: `一开始，你看到 z = 3 + 2i 既是一个点，又是一个红色箭头：向右 3 个单位，向后 2 个单位。读数显示 |z| = 3.61，arg z = 33.7°。

接着你设置了 z = −2 + 3i，后来又验证了 z = 3 + 4i。3 + 4i 的模是 5，而不是 7。测量值如下：

<table><tr><th>z</th><th>模</th><th>辐角</th></tr><tr><td>3 + 2i</td><td>3.61</td><td>33.7°</td></tr><tr><td>−2 + 3i</td><td>3.61</td><td>123.7°</td></tr><tr><td>3 + 4i</td><td>5</td><td>53.1°</td></tr></table>

做加法时又加入了 w（蓝色）。对 z = 3 + 2i 和 w = 1 − 3i，你要先预测 z + w；计算结果是 4 − i。下一个任务中 z = 1 + i 固定不变，z + w 以紫色显示，你用 w = −3 + 2i 得到了和 −2 + 3i。

最后显示了共轭复数 z̄（灰色），它是 z 关于实轴的镜像。z = 3 + 2i 时，z̄ = 3 − 2i，z · z̄ = 13。任务是找一个 b ≠ 0 且 z · z̄ = 25 的 z，例如 3 + 4i 或 −4 + 3i。`,
    en: `First you saw z = 3 + 2i as a point and as a red arrow: 3 units to the right, 2 backwards. The readout showed |z| = 3.61 and arg z = 33.7°.

Then you set z = −2 + 3i and later checked z = 3 + 4i. The modulus of 3 + 4i is 5, not 7. The measured values:

<table><tr><th>z</th><th>modulus</th><th>argument</th></tr><tr><td>3 + 2i</td><td>3.61</td><td>33.7°</td></tr><tr><td>−2 + 3i</td><td>3.61</td><td>123.7°</td></tr><tr><td>3 + 4i</td><td>5</td><td>53.1°</td></tr></table>

For addition, w (blue) was added. For z = 3 + 2i and w = 1 − 3i you had to predict z + w; the calculation gives 4 − i. In the next task z = 1 + i was fixed, z + w appeared in purple, and with w = −3 + 2i you reached the sum −2 + 3i.

Finally the conjugate z̄ (grey) was shown, the mirror image of z in the real axis. For z = 3 + 2i it is z̄ = 3 − 2i and z · z̄ = 13. You looked for a z with b ≠ 0 and z · z̄ = 25, for example 3 + 4i or −4 + 3i.`
  },
  why: {
    de: `**Warum eine neue Zahl?** Das Quadrat einer reellen Zahl ist nie negativ: plus mal plus ist plus, minus mal minus auch. Also hat x² = −1 keine reelle Lösung. Man nimmt die [[imaginaere_einheit|imaginäre Einheit]] i mit i² = −1 hinzu und rechnet sonst wie gewohnt.

**Warum eine Ebene?** Die Zahlen a und b kann man unabhängig voneinander wählen. Außerdem ist die Darstellung eindeutig: Angenommen, a + b·i = c + d·i mit b ≠ d. Dann wäre i = (c − a) / (b − d), also reell, und das geht nicht. Deshalb ist b = d und dann auch a = c. Jede komplexe Zahl gehört also zu genau einem Punkt (a | b), wie ein Ort auf dem Stadtplan zu zwei Koordinaten.

**Warum addiert man wie bei [[vektor|Vektoren]]?** Man fasst zusammen: (a + bi) + (c + di) = (a + c) + (b + d)i. Die Teile werden getrennt addiert, genau wie Vektorkoordinaten. Geometrisch hängst du den Pfeil von w an die Spitze von z, und es entsteht ein Parallelogramm.

**Warum Pythagoras?** Der Weg von 0 zu z geht a in Richtung der reellen und dann b in Richtung der imaginären Achse. Beide Wege stehen senkrecht aufeinander, der Pfeil ist die Hypotenuse. Negative Werte stören nicht, weil sie quadriert werden.

**Warum ist z · z̄ reell?** Nach der dritten binomischen Formel ist (a + bi)(a − bi) = a² − b²·i² = a² + b². Die Anteile mit i heben sich weg.

**Wie rechnet man mit i?** Man multipliziert Klammern aus wie in der Algebra und ersetzt jedes i² durch −1. So folgt i³ = i²·i = −i und i⁴ = (i²)² = 1. Danach wiederholen sich die Potenzen in einem Viererzyklus: i, −1, −i, 1. Jede Rechnung endet wieder bei der Form a + b·i, man braucht also keine weiteren neuen Zahlen.

**Wie findet man das Argument?** Zeichne den Pfeil und sieh zuerst nach, in welchem Quadranten er liegt. Im rechtwinkligen Dreieck gilt für den Winkel zur reellen Achse tan α = |b| / |a| (falls a ≠ 0). Im ersten Quadranten ist arg z = α, im zweiten 180° − α, im dritten 180° + α und im vierten 360° − α. Auf den Achsen liest man 0°, 90°, 180° oder 270° direkt ab.

**Was geht verloren?** Reelle Zahlen kann man nach der Größe ordnen, komplexe nicht so, dass die üblichen Rechenregeln erhalten bleiben. Wäre nämlich i > 0, so wäre auch i·i = −1 > 0. Wäre i < 0, so wäre −i > 0 und (−i)² = −1 > 0. Beides ist falsch. Sätze wie „z ist größer als w“ sind deshalb sinnlos; vergleichen kann man aber die Beträge.`,
    zh: `**为什么需要新的数？** 实数的平方从不为负：正乘正得正，负乘负也得正。所以 x² = −1 没有实数解。于是加入[[imaginaere_einheit]] i，规定 i² = −1，其余照常运算。

**为什么是一个平面？** a 和 b 可以彼此独立地选取。而且这种表示是唯一的：假设 a + b·i = c + d·i 且 b ≠ d，那么 i = (c − a) / (b − d) 就是实数，这不可能。所以 b = d，进而 a = c。每个复数恰好对应一个点 (a | b)，就像城市地图上的一个地点对应两个坐标。

**为什么加法和[[vektor]]一样？** 合并同类项：(a + bi) + (c + di) = (a + c) + (b + d)i。两部分分别相加，和向量坐标完全一样。几何上，把 w 的箭头接到 z 的箭头末端，就得到一个平行四边形。

**为什么用勾股定理？** 从 0 走到 z，先沿实轴方向走 a，再沿虚轴方向走 b。这两段互相垂直，箭头就是斜边。负值不影响结果，因为要平方。

**为什么 z · z̄ 是实数？** 由平方差公式，(a + bi)(a − bi) = a² − b²·i² = a² + b²。含 i 的项互相抵消。

**怎样用 i 做运算？** 像代数中一样展开括号，并把每个 i² 换成 −1。于是 i³ = i²·i = −i，i⁴ = (i²)² = 1。之后幂以四为周期重复：i、−1、−i、1。每次运算结果仍是 a + b·i 的形式，所以不需要再引入别的新数。

**怎样求辐角？** 画出箭头，先看它在第几象限。在直角三角形中，箭头与实轴的夹角满足 tan α = |b| / |a|（当 a ≠ 0）。第一象限 arg z = α，第二象限 180° − α，第三象限 180° + α，第四象限 360° − α。在坐标轴上可直接读出 0°、90°、180° 或 270°。

**失去了什么？** 实数可以按大小排序，复数则无法在保持通常运算规则的前提下排序。假如 i > 0，就会有 i·i = −1 > 0；假如 i < 0，则 −i > 0，从而 (−i)² = −1 > 0。两者都不成立。所以“z 比 w 大”这样的说法没有意义；但可以比较它们的模。`,
    en: `**Why a new number?** The square of a real number is never negative: plus times plus is plus, and so is minus times minus. So x² = −1 has no real solution. We add the [[imaginaere_einheit]] i with i² = −1 and otherwise calculate as usual.

**Why a plane?** a and b can be chosen independently of each other. The representation is also unique: suppose a + b·i = c + d·i with b ≠ d. Then i = (c − a) / (b − d) would be real, which is impossible. So b = d, and then a = c. Every complex number belongs to exactly one point (a | b), just as a place on a city map belongs to two coordinates.

**Why add like [[vektor|vectors]]?** Collect terms: (a + bi) + (c + di) = (a + c) + (b + d)i. The parts are added separately, exactly like vector coordinates. Geometrically you attach the arrow of w to the tip of z, and a parallelogram appears.

**Why Pythagoras?** The way from 0 to z goes a in the direction of the real axis and then b in the direction of the imaginary axis. The two legs are perpendicular, and the arrow is the hypotenuse. Negative values do no harm because they are squared.

**Why is z · z̄ real?** By the difference of two squares, (a + bi)(a − bi) = a² − b²·i² = a² + b². The terms with i cancel.

**How do you calculate with i?** You expand brackets as in algebra and replace every i² by −1. So i³ = i²·i = −i and i⁴ = (i²)² = 1. After that the powers repeat in a cycle of four: i, −1, −i, 1. Every calculation ends in the form a + b·i again, so no further new numbers are needed.

**How do you find the argument?** Draw the arrow and first see which quadrant it is in. In the right triangle the angle to the real axis satisfies tan α = |b| / |a| (if a ≠ 0). In the first quadrant arg z = α, in the second 180° − α, in the third 180° + α and in the fourth 360° − α. On the axes you read 0°, 90°, 180° or 270° directly.

**What gets lost?** Real numbers can be ordered by size; complex numbers cannot be ordered in a way that keeps the usual rules of arithmetic. If i > 0, then i·i = −1 > 0. If i < 0, then −i > 0 and (−i)² = −1 > 0. Both are false. So statements like "z is greater than w" make no sense; you can, however, compare the moduli.`
  },
  formula: {
    intro: {
      de: 'Drei Beziehungen fassen die Lektion zusammen: die Form der Zahl, die Länge ihres Pfeils und das Produkt mit der Konjugierten.',
      zh: '三个关系式概括了这一课：数的形式、箭头的长度，以及它与共轭复数的乘积。',
      en: 'Three relations sum up the lesson: the form of the number, the length of its arrow and the product with the conjugate.'
    },
    eq: 'z = a + b·i    |z| = √(a² + b²)    z · z̄ = |z|²',
    read: {
      de: 'z ist a plus b mal i. Der Betrag von z ist die Wurzel aus a-Quadrat plus b-Quadrat. z mal z-quer ist der Betrag von z zum Quadrat.',
      zh: 'z 等于 a 加 b 乘 i。z 的模等于 a 平方加 b 平方的平方根。z 乘 z 的共轭等于 z 的模的平方。',
      en: 'z is a plus b times i. The modulus of z is the square root of a squared plus b squared. z times z bar is the modulus of z squared.'
    },
    symbols: [
      ['a', { de: 'Realteil von z (reelle Zahl, ohne Einheit)', zh: 'z 的实部（实数，无单位）', en: 'real part of z (real number, no unit)' }],
      ['b', { de: 'Imaginärteil von z (reelle Zahl, ohne i)', zh: 'z 的虚部（实数，不含 i）', en: 'imaginary part of z (real number, without i)' }],
      ['|z|', { de: 'Betrag: Abstand des Punktes z vom Ursprung', zh: '模：点 z 到原点的距离', en: 'modulus: distance of the point z from the origin' }],
      ['arg z', { de: 'Argument: Winkel von der positiven reellen Achse, gegen den Uhrzeigersinn (im Labor 0° bis unter 360°; für z = 0 nicht definiert)', zh: '辐角：从正实轴起逆时针量的角（实验中为 0° 到小于 360°；z = 0 时无定义）', en: 'argument: angle from the positive real axis, anticlockwise (in the lab 0° to below 360°; undefined for z = 0)' }],
      ['z̄', { de: 'konjugierte Zahl a − b·i', zh: '共轭复数 a − b·i', en: 'conjugate a − b·i' }]
    ],
    example: {
      de: `Für z = 3 + 2i: |z| = √(9 + 4) = √13 ≈ **3,61**, und z · z̄ = (3 + 2i)(3 − 2i) = 9 + 4 = **13**.

Für z = −2 + 3i: |z| = √(4 + 9) = √13. Derselbe Betrag, aber ein anderer Winkel: Beide Punkte liegen auf demselben Kreis um den Ursprung.`,
      zh: `z = 3 + 2i 时：|z| = √(9 + 4) = √13 ≈ **3.61**，z · z̄ = (3 + 2i)(3 − 2i) = 9 + 4 = **13**。

z = −2 + 3i 时：|z| = √(4 + 9) = √13。模相同，角度不同：两点位于以原点为圆心的同一个圆上。`,
      en: `For z = 3 + 2i: |z| = √(9 + 4) = √13 ≈ **3.61**, and z · z̄ = (3 + 2i)(3 − 2i) = 9 + 4 = **13**.

For z = −2 + 3i: |z| = √(4 + 9) = √13. The same modulus but a different angle: both points lie on the same circle around the origin.`
    },
    deeper: {
      de: 'Mit z̄ kann man **dividieren** (z ≠ 0): Erweitere 1 / z mit z̄, dann ist 1 / z = z̄ / |z|². Beispiel: 1 / (3 + 4i) = (3 − 4i) / 25 = 0,12 − 0,16i. Außerdem hat jetzt auch x² − 2x + 2 = 0 Lösungen: (x − 1)² = −1, also x = 1 ± i.',
      zh: '利用 z̄ 可以做**除法**（z ≠ 0）：把 1 / z 的分子分母同乘 z̄，得 1 / z = z̄ / |z|²。例如 1 / (3 + 4i) = (3 − 4i) / 25 = 0.12 − 0.16i。另外，x² − 2x + 2 = 0 现在也有解了：(x − 1)² = −1，所以 x = 1 ± i。',
      en: 'With z̄ you can **divide** (z ≠ 0): multiply numerator and denominator of 1 / z by z̄, giving 1 / z = z̄ / |z|². Example: 1 / (3 + 4i) = (3 − 4i) / 25 = 0.12 − 0.16i. Also, x² − 2x + 2 = 0 now has solutions: (x − 1)² = −1, so x = 1 ± i.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Imaginärteil von 3 + 4i ist 4i.“', zh: '“3 + 4i 的虚部是 4i。”', en: '"The imaginary part of 3 + 4i is 4i."' },
      fix: {
        de: 'Der Imaginärteil ist die **reelle** Zahl 4, also der Faktor vor i. Er sagt, wie weit der Punkt in Richtung der imaginären Achse liegt.',
        zh: '虚部是**实数** 4，即 i 前面的系数。它表示点沿虚轴方向有多远。',
        en: 'The imaginary part is the **real** number 4, the factor in front of i. It says how far the point lies in the direction of the imaginary axis.'
      }
    },
    {
      claim: { de: '„|3 + 4i| = 3 + 4 = 7.“', zh: '“|3 + 4i| = 3 + 4 = 7。”', en: '"|3 + 4i| = 3 + 4 = 7."' },
      fix: {
        de: '7 wäre der Weg um die Ecke. Der Betrag ist die gerade Strecke: √(9 + 16) = 5. Auch beim Addieren darf man Beträge nicht einfach addieren: |3 + 2i| + |1 − 3i| ≈ 3,61 + 3,16 = 6,77, aber |4 − i| ≈ 4,12.',
        zh: '7 是拐着直角走的路程。模是直线距离：√(9 + 16) = 5。加法时也不能直接把模相加：|3 + 2i| + |1 − 3i| ≈ 3.61 + 3.16 = 6.77，而 |4 − i| ≈ 4.12。',
        en: '7 would be the way around the corner. The modulus is the straight distance: √(9 + 16) = 5. Nor may you simply add moduli when adding numbers: |3 + 2i| + |1 − 3i| ≈ 3.61 + 3.16 = 6.77, but |4 − i| ≈ 4.12.'
      }
    },
    {
      claim: { de: '„arg(−2 + 3i) = arctan(3 / (−2)) ≈ −56,3°.“', zh: '“arg(−2 + 3i) = arctan(3 / (−2)) ≈ −56.3°。”', en: '"arg(−2 + 3i) = arctan(3 / (−2)) ≈ −56.3°."' },
      fix: {
        de: 'Der Arkustangens liefert nur Winkel zwischen −90° und 90°. Der Punkt −2 + 3i liegt aber im zweiten Quadranten. Also: 180° − 56,3° = 123,7°. Immer zuerst den Quadranten ansehen.',
        zh: '反正切只给出 −90° 到 90° 之间的角。而点 −2 + 3i 在第二象限。所以应为 180° − 56.3° = 123.7°。一定要先看象限。',
        en: 'The arctangent only gives angles between −90° and 90°. But the point −2 + 3i lies in the second quadrant. So: 180° − 56.3° = 123.7°. Always check the quadrant first.'
      }
    }
  ],
  life: {
    de: `**Elektrotechnik:** Wechselspannungen und Wechselströme werden mit komplexen Zahlen berechnet. Ein Pfeil in der Ebene enthält Scheitelwert und Phase zugleich. Weil i dort schon für die Stromstärke steht, schreibt man j.

**Physik und Technik:** Die Quantenmechanik beschreibt Teilchen mit komplexwertigen Wellenfunktionen, und in der Signalverarbeitung zerlegt die Fourier-Transformation Töne und Bilder mithilfe komplexer Zahlen in Schwingungen.

In der nächsten Lektion „Multiplikation als Drehstreckung“ siehst du, was beim Multiplizieren in der Ebene passiert.`,
    zh: `**电工学：** 交流电压和交流电流用复数来计算。平面上的一个箭头同时包含峰值和相位。由于在那里 i 已经表示电流，人们改写作 j。

**物理与技术：** 量子力学用复值波函数描述粒子；信号处理中的傅里叶变换借助复数把声音和图像分解成振动。

在下一课《乘法：旋转加伸缩》中，你会看到平面里做乘法时发生了什么。`,
    en: `**Electrical engineering:** alternating voltages and currents are calculated with complex numbers. One arrow in the plane holds peak value and phase at once. Since i already stands for current there, people write j.

**Physics and technology:** quantum mechanics describes particles with complex-valued wave functions, and in signal processing the Fourier transform uses complex numbers to split sounds and images into oscillations.

In the next lesson, "Multiplication as rotation and stretching", you will see what happens when you multiply in the plane.`
  },
  quiz: [
    {
      q: { de: 'Was ist z · z̄ für z = 4 − 3i?', zh: 'z = 4 − 3i 时，z · z̄ 等于多少？', en: 'What is z · z̄ for z = 4 − 3i?' },
      options: [
        { de: '25', zh: '25', en: '25' },
        { de: '7', zh: '7', en: '7' },
        { de: '5', zh: '5', en: '5' },
        { de: '16 − 9i', zh: '16 − 9i', en: '16 − 9i' }
      ],
      answer: 0,
      explain: { de: 'z · z̄ = a² + b² = 16 + 9 = 25. Die 5 ist der Betrag |z|, nicht sein Quadrat.', zh: 'z · z̄ = a² + b² = 16 + 9 = 25。5 是模 |z|，不是它的平方。', en: 'z · z̄ = a² + b² = 16 + 9 = 25. 5 is the modulus |z|, not its square.' }
    },
    {
      q: { de: 'Welche Zahl hat denselben Betrag wie 3 + 2i?', zh: '哪个数与 3 + 2i 的模相同？', en: 'Which number has the same modulus as 3 + 2i?' },
      options: [
        { de: '−2 + 3i', zh: '−2 + 3i', en: '−2 + 3i' },
        { de: '3 + 3i', zh: '3 + 3i', en: '3 + 3i' },
        { de: '4 + i', zh: '4 + i', en: '4 + i' },
        { de: '5', zh: '5', en: '5' }
      ],
      answer: 0,
      explain: { de: '|−2 + 3i| = √(4 + 9) = √13 = |3 + 2i|. Die anderen haben die Beträge √18, √17 und 5.', zh: '|−2 + 3i| = √(4 + 9) = √13 = |3 + 2i|。其余的模分别是 √18、√17 和 5。', en: '|−2 + 3i| = √(4 + 9) = √13 = |3 + 2i|. The others have moduli √18, √17 and 5.' }
    },
    {
      q: { de: 'Welches Argument hat z = −1 + i, gemessen von 0° bis unter 360° gegen den Uhrzeigersinn?', zh: 'z = −1 + i 的辐角是多少（逆时针量，0° 到小于 360°）？', en: 'What is the argument of z = −1 + i, measured anticlockwise from 0° to below 360°?' },
      options: [
        { de: '135°', zh: '135°', en: '135°' },
        { de: '45°', zh: '45°', en: '45°' },
        { de: '315°', zh: '315°', en: '315°' },
        { de: '225°', zh: '225°', en: '225°' }
      ],
      answer: 0,
      explain: { de: 'Der Punkt liegt im zweiten Quadranten auf der Winkelhalbierenden: 180° − 45° = 135°.', zh: '该点在第二象限的角平分线上：180° − 45° = 135°。', en: 'The point lies in the second quadrant on the angle bisector: 180° − 45° = 135°.' }
    }
  ],
  ledger: [
    { v: 3.61, calc: () => Math.hypot(3, 2), note: '|3+2i| = |−2+3i|' },
    { v: 33.7, calc: () => Math.atan2(2, 3) * 180 / Math.PI, note: 'arg(3+2i)' },
    { v: 123.7, calc: () => Math.atan2(3, -2) * 180 / Math.PI, note: 'arg(−2+3i)' },
    { v: 5, calc: () => Math.hypot(3, 4), note: '|3+4i|' },
    { v: 53.1, calc: () => Math.atan2(4, 3) * 180 / Math.PI, note: 'arg(3+4i)' },
    { v: 13, calc: () => 3 * 3 + 2 * 2, note: 'z·z̄ for 3+2i' },
    { v: 25, calc: () => 3 * 3 + 4 * 4, note: 'task value; |3+4i|²; quiz 1' },
    { v: 0.12, calc: () => 3 / 25, note: 'deeper: Re of 1/(3+4i)' },
    { v: 0.16, calc: () => 4 / 25, note: 'deeper: Im of 1/(3+4i)' },
    { v: 7, calc: () => 3 + 4, note: 'wrong claim' },
    { v: 3.16, calc: () => Math.hypot(1, 3), note: '|1−3i|' },
    { v: 6.77, calc: () => Math.hypot(3, 2) + Math.hypot(1, 3), note: 'sum of moduli' },
    { v: 4.12, calc: () => Math.hypot(4, 1), note: '|4−i|' },
    { v: 56.3, calc: () => -Math.atan(3 / -2) * 180 / Math.PI, note: 'arctan value (magnitude)' },
    { v: 18, calc: () => 3 * 3 + 3 * 3, note: 'quiz 2: |3+3i|²' },
    { v: 17, calc: () => 4 * 4 + 1, note: 'quiz 2: |4+i|²' },
    { v: 135, calc: () => Math.atan2(1, -1) * 180 / Math.PI, note: 'quiz 3' }
  ]
});
