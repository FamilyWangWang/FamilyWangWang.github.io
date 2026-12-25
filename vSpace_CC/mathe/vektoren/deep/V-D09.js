/* V-D09 · Wissen: Kreuzprodukt und Spatprodukt / 向量积与混合积 / Cross product and triple product */
Lab.deep({
  id: 'V-D09',
  lead: {
    de: 'Das [[kreuzprodukt]] a⃗ × b⃗ macht aus zwei Vektoren einen dritten, der **senkrecht** auf beiden steht und dessen Länge der **Flächeninhalt** ihres Parallelogramms ist. Nimmst du mit dem [[skalarprodukt]] einen dritten Vektor c⃗ dazu, erhältst du das **Volumen** eines [[spat|Spats]].',
    zh: '[[kreuzprodukt]] a⃗ × b⃗ 由两个向量得到第三个向量：它与两者都**垂直**，长度等于两者所张成的平行四边形的**面积**。再用[[skalarprodukt]]引入第三个向量 c⃗，就得到一个[[spat]]的**体积**。',
    en: 'The [[kreuzprodukt]] a⃗ × b⃗ turns two vectors into a third one that is **perpendicular** to both and whose length is the **area** of their parallelogram. Bring in a third vector c⃗ with the [[skalarprodukt]] and you get the **volume** of a [[spat]].'
  },
  seen: {
    de: `Zuerst war a⃗ = (2 | 0 | 0) und b⃗ = (0 | 2 | 0). Das Labor zeigte das gelbe Quadrat, die Fläche 4 und den violetten Pfeil a⃗ × b⃗ = (0 | 0 | 4), der senkrecht nach oben steht.

Dann hast du die beiden Vektoren vertauscht: a⃗ = (0 | 2 | 0), b⃗ = (2 | 0 | 0). Das Quadrat blieb dasselbe, aber der Pfeil zeigte nach unten: (0 | 0 | −4).

Danach war a⃗ = (3 | 0 | 0), und du hast in b⃗ = (b₁ | 2 | 0) nur b₁ verändert. Das Parallelogramm änderte seine Form, doch das Ergebnis blieb gleich, zum Beispiel:

<table><tr><th>b⃗</th><th>a⃗ × b⃗</th><th>Fläche</th></tr><tr><td>(1 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr><tr><td>(3 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr><tr><td>(−3 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr></table>

Schließlich kam c⃗ dazu, und aus der Fläche wurde ein Körper. Mit a⃗ = (3 | 0 | 0), b⃗ = (0 | 2 | 0) und c⃗ = (1 | 1 | 2) war V = 12. Als du c⃗ verändert hast, um V = 18 zu erreichen, zählte nur die dritte Komponente: c₃ = 3 oder c₃ = −3. Bei c⃗ = (2 | 3 | 0) ist der Spat ganz flach. Das Labor meldet dann: c⃗ liegt in der Ebene von a⃗ und b⃗, V = 0.`,
    zh: `一开始 a⃗ = (2 | 0 | 0)，b⃗ = (0 | 2 | 0)。实验室显示出黄色的正方形、面积 4，以及竖直向上的紫色箭头 a⃗ × b⃗ = (0 | 0 | 4)。

然后你交换了两个向量：a⃗ = (0 | 2 | 0)，b⃗ = (2 | 0 | 0)。正方形还是那个正方形，箭头却指向下方：(0 | 0 | −4)。

接着 a⃗ = (3 | 0 | 0)，你在 b⃗ = (b₁ | 2 | 0) 中只改变 b₁。平行四边形的形状改变了，结果却一直不变，例如：

<table><tr><th>b⃗</th><th>a⃗ × b⃗</th><th>面积</th></tr><tr><td>(1 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr><tr><td>(3 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr><tr><td>(−3 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr></table>

最后加入了 c⃗，平面图形变成了立体。当 a⃗ = (3 | 0 | 0)、b⃗ = (0 | 2 | 0)、c⃗ = (1 | 1 | 2) 时，V = 12。你改变 c⃗ 使 V = 18 时，只有第三个分量起作用：c₃ = 3 或 c₃ = −3。当 c⃗ = (2 | 3 | 0) 时，平行六面体完全压扁，实验室提示：c⃗ 在 a⃗ 与 b⃗ 所在的平面内，V = 0。`,
    en: `At the start a⃗ = (2 | 0 | 0) and b⃗ = (0 | 2 | 0). The lab showed the yellow square, the area 4 and the purple arrow a⃗ × b⃗ = (0 | 0 | 4), pointing straight up.

Then you swapped the two vectors: a⃗ = (0 | 2 | 0), b⃗ = (2 | 0 | 0). The square stayed the same, but the arrow pointed down: (0 | 0 | −4).

Next a⃗ = (3 | 0 | 0), and in b⃗ = (b₁ | 2 | 0) you changed only b₁. The parallelogram changed its shape, yet the result stayed the same, for example:

<table><tr><th>b⃗</th><th>a⃗ × b⃗</th><th>area</th></tr><tr><td>(1 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr><tr><td>(3 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr><tr><td>(−3 | 2 | 0)</td><td>(0 | 0 | 6)</td><td>6</td></tr></table>

Finally c⃗ joined, and the flat figure became a solid. With a⃗ = (3 | 0 | 0), b⃗ = (0 | 2 | 0) and c⃗ = (1 | 1 | 2) you had V = 12. When you changed c⃗ to reach V = 18, only the third component counted: c₃ = 3 or c₃ = −3. For c⃗ = (2 | 3 | 0) the parallelepiped is completely flat. The lab then reports: c⃗ lies in the plane of a⃗ and b⃗, V = 0.`
  },
  why: {
    de: `**Warum senkrecht?** Zwei Vektoren stehen senkrecht aufeinander, wenn ihr Skalarprodukt 0 ist. Rechne a⃗ · (a⃗ × b⃗) aus:

a₁(a₂b₃ − a₃b₂) + a₂(a₃b₁ − a₁b₃) + a₃(a₁b₂ − a₂b₁)

Beim Ausmultiplizieren entstehen sechs Produkte, und jedes kommt einmal mit Plus und einmal mit Minus vor. Die Summe ist also immer 0. Für b⃗ geht es genauso. Senkrecht auf der Ebene gibt es aber zwei Richtungen. Welche gilt, legt die [[rechte_hand_regel]] fest. Vertauschst du a⃗ und b⃗, tauschen in jeder Komponente die beiden Produkte ihre Plätze: Jedes Vorzeichen kippt.

**Warum ist die Länge die Fläche?** Durch Ausmultiplizieren beider Seiten kann man nachprüfen:

|a⃗ × b⃗|² = |a⃗|² · |b⃗|² − (a⃗ · b⃗)²

Setzt du a⃗ · b⃗ = |a⃗| · |b⃗| · cos φ ein, wird daraus |a⃗|² · |b⃗|² · (1 − cos² φ) = |a⃗|² · |b⃗|² · sin² φ. Für den Winkel φ zwischen 0° und 180° ist sin φ nicht negativ, also |a⃗ × b⃗| = |a⃗| · |b⃗| · sin φ. Dabei ist |a⃗| die Grundseite und |b⃗| · sin φ die Höhe.

**Warum ändert das Scheren nichts?** Verschiebst du die Spitze von b⃗ parallel zu a⃗, bleibt die Höhe gleich. Mit der Formel: Die Komponenten von a⃗ × a⃗ sind alle 0, und man darf ausmultiplizieren. Also ist a⃗ × (b⃗ + t · a⃗) = a⃗ × b⃗.

**Warum gibt das Spatprodukt ein Volumen?** Nenne n⃗ = a⃗ × b⃗. Dann ist n⃗ · c⃗ = |n⃗| · |c⃗| · cos θ, wobei θ der Winkel zwischen n⃗ und c⃗ ist. |n⃗| ist die Grundfläche, und |c⃗| · |cos θ| ist die Höhe, denn n⃗ steht senkrecht auf der Grundfläche. Stell dir einen Stapel Papier vor: Schiebst du ihn schräg, bleibt sein Volumen gleich. Genauso verschieben c₁ und c₂ im Experiment den Deckel nur seitlich.

**Wann ist das Spatprodukt 0?** Liegt c⃗ in der Ebene von a⃗ und b⃗, so ist die Höhe 0 und n⃗ steht senkrecht auf c⃗. Umgekehrt gilt: Ist (a⃗ × b⃗) · c⃗ = 0, dann liegen die drei Vektoren in einer Ebene. Sie heißen dann **komplanar** und sind linear abhängig. So kannst du mit einer einzigen Zahl prüfen, ob vier Punkte in einer Ebene liegen: Bilde von einem Punkt aus die drei Vektoren zu den anderen und berechne ihr Spatprodukt.`,
    zh: `**为什么垂直？** 两个向量的数量积为 0，它们就互相垂直。计算 a⃗ · (a⃗ × b⃗)：

a₁(a₂b₃ − a₃b₂) + a₂(a₃b₁ − a₁b₃) + a₃(a₁b₂ − a₂b₁)

展开后得到六个乘积，每个乘积都一次带正号、一次带负号，所以总和永远是 0。对 b⃗ 也一样。不过垂直于平面的方向有两个，取哪一个由[[rechte_hand_regel]]决定。交换 a⃗ 和 b⃗ 时，每个分量里的两个乘积互换位置，所有符号都反过来。

**为什么长度就是面积？** 把两边展开就能验证：

|a⃗ × b⃗|² = |a⃗|² · |b⃗|² − (a⃗ · b⃗)²

代入 a⃗ · b⃗ = |a⃗| · |b⃗| · cos φ，右边变成 |a⃗|² · |b⃗|² · (1 − cos² φ) = |a⃗|² · |b⃗|² · sin² φ。夹角 φ 在 0° 到 180° 之间，sin φ 不是负数，所以 |a⃗ × b⃗| = |a⃗| · |b⃗| · sin φ。其中 |a⃗| 是底，|b⃗| · sin φ 是高。

**为什么错切不改变结果？** 让 b⃗ 的箭头尖平行于 a⃗ 移动，高不变。用公式看：a⃗ × a⃗ 的各分量都是 0，而且向量积可以按分配律展开，所以 a⃗ × (b⃗ + t · a⃗) = a⃗ × b⃗。

**为什么混合积给出体积？** 记 n⃗ = a⃗ × b⃗，则 n⃗ · c⃗ = |n⃗| · |c⃗| · cos θ，θ 是 n⃗ 与 c⃗ 的夹角。|n⃗| 是底面积；因为 n⃗ 垂直于底面，|c⃗| · |cos θ| 就是高。想象一叠纸：把它推斜，体积不变。同样，实验中的 c₁ 和 c₂ 只是把顶面侧向平移。

**混合积什么时候为 0？** 如果 c⃗ 在 a⃗ 和 b⃗ 所在的平面内，高就是 0，n⃗ 与 c⃗ 垂直。反过来，若 (a⃗ × b⃗) · c⃗ = 0，则三个向量在同一平面内，称为**共面**，它们线性相关。这样只用一个数就能检验四个点是否共面：从其中一点向另外三点作向量，计算它们的混合积。`,
    en: `**Why perpendicular?** Two vectors are perpendicular if their dot product is 0. Work out a⃗ · (a⃗ × b⃗):

a₁(a₂b₃ − a₃b₂) + a₂(a₃b₁ − a₁b₃) + a₃(a₁b₂ − a₂b₁)

Multiplying out gives six products, and each appears once with plus and once with minus. So the sum is always 0. The same works for b⃗. But there are two directions perpendicular to the plane. The [[rechte_hand_regel]] says which one counts. If you swap a⃗ and b⃗, the two products in every component change places: every sign flips.

**Why is the length the area?** Multiplying out both sides shows:

|a⃗ × b⃗|² = |a⃗|² · |b⃗|² − (a⃗ · b⃗)²

Put in a⃗ · b⃗ = |a⃗| · |b⃗| · cos φ and it becomes |a⃗|² · |b⃗|² · (1 − cos² φ) = |a⃗|² · |b⃗|² · sin² φ. For an angle φ between 0° and 180°, sin φ is not negative, so |a⃗ × b⃗| = |a⃗| · |b⃗| · sin φ. Here |a⃗| is the base and |b⃗| · sin φ is the height.

**Why does shearing change nothing?** If you move the tip of b⃗ parallel to a⃗, the height stays the same. With the formula: all components of a⃗ × a⃗ are 0, and you may multiply out brackets. So a⃗ × (b⃗ + t · a⃗) = a⃗ × b⃗.

**Why does the triple product give a volume?** Call n⃗ = a⃗ × b⃗. Then n⃗ · c⃗ = |n⃗| · |c⃗| · cos θ, where θ is the angle between n⃗ and c⃗. |n⃗| is the base area, and |c⃗| · |cos θ| is the height, because n⃗ is perpendicular to the base. Picture a stack of paper: push it slanted and its volume stays the same. In the same way, c₁ and c₂ in the experiment only shift the lid sideways.

**When is the triple product 0?** If c⃗ lies in the plane of a⃗ and b⃗, the height is 0 and n⃗ is perpendicular to c⃗. Conversely, if (a⃗ × b⃗) · c⃗ = 0, the three vectors lie in one plane. They are then called **coplanar** and are linearly dependent. So a single number tells you whether four points lie in one plane: form the three vectors from one point to the others and compute their triple product.`
  },
  formula: {
    intro: {
      de: 'Jede Komponente des Kreuzprodukts benutzt die **beiden anderen** Zeilen: erst „über Kreuz“ multiplizieren, dann subtrahieren. Die Reihenfolge der Zeilen läuft im Kreis: 2, 3 – 3, 1 – 1, 2.',
      zh: '向量积的每个分量用的都是**另外两行**：先“交叉”相乘，再相减。行号按循环顺序取：2、3——3、1——1、2。',
      en: 'Each component of the cross product uses the **other two** rows: multiply "crosswise", then subtract. The rows run in a cycle: 2, 3 – 3, 1 – 1, 2.'
    },
    eq: 'a⃗ × b⃗ = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)    A = |a⃗ × b⃗|    V = |(a⃗ × b⃗) · c⃗|',
    read: {
      de: 'a Kreuz b. Die Fläche ist der Betrag von a Kreuz b. Das Volumen ist der Betrag des Spatprodukts: a Kreuz b, skalar mal c.',
      zh: 'a 叉乘 b。面积是 a 叉乘 b 的模。体积是混合积的绝对值：先 a 叉乘 b，再点乘 c。',
      en: 'a cross b. The area is the magnitude of a cross b. The volume is the absolute value of the triple product: a cross b, then dot c.'
    },
    symbols: [
      ['a⃗, b⃗, c⃗', { de: 'Vektoren, die die Figur aufspannen (Komponenten in Längeneinheiten)', zh: '张成图形的向量（分量以长度单位计）', en: 'vectors spanning the figure (components in units of length)' }],
      ['A', { de: 'Flächeninhalt des Parallelogramms (Flächeneinheiten); Dreieck: A / 2', zh: '平行四边形的面积（面积单位）；三角形：A / 2', en: 'area of the parallelogram (square units); triangle: A / 2' }],
      ['V', { de: 'Volumen des Spats (Volumeneinheiten), nie negativ', zh: '平行六面体的体积（体积单位），不会是负数', en: 'volume of the parallelepiped (cubic units), never negative' }]
    ],
    example: {
      de: `a⃗ = (3 | 0 | 0), b⃗ = (1 | 2 | 0):

a⃗ × b⃗ = (0 · 0 − 0 · 2 | 0 · 1 − 3 · 0 | 3 · 2 − 0 · 1) = (0 | 0 | 6), also **A = 6**.

Probe mit den Beträgen: |a⃗|² = 9, |b⃗|² = 5, a⃗ · b⃗ = 3. Dann ist 9 · 5 − 3² = 36 = 6².

Mit b⃗ = (0 | 2 | 0) und c⃗ = (1 | 1 | 2): (0 | 0 | 6) · (1 | 1 | 2) = 0 + 0 + 12, also **V = 12**.`,
      zh: `a⃗ = (3 | 0 | 0)，b⃗ = (1 | 2 | 0)：

a⃗ × b⃗ = (0 · 0 − 0 · 2 | 0 · 1 − 3 · 0 | 3 · 2 − 0 · 1) = (0 | 0 | 6)，所以 **A = 6**。

用模来验算：|a⃗|² = 9，|b⃗|² = 5，a⃗ · b⃗ = 3。于是 9 · 5 − 3² = 36 = 6²。

当 b⃗ = (0 | 2 | 0)、c⃗ = (1 | 1 | 2) 时：(0 | 0 | 6) · (1 | 1 | 2) = 0 + 0 + 12，所以 **V = 12**。`,
      en: `a⃗ = (3 | 0 | 0), b⃗ = (1 | 2 | 0):

a⃗ × b⃗ = (0 · 0 − 0 · 2 | 0 · 1 − 3 · 0 | 3 · 2 − 0 · 1) = (0 | 0 | 6), so **A = 6**.

Check with the magnitudes: |a⃗|² = 9, |b⃗|² = 5, a⃗ · b⃗ = 3. Then 9 · 5 − 3² = 36 = 6².

With b⃗ = (0 | 2 | 0) and c⃗ = (1 | 1 | 2): (0 | 0 | 6) · (1 | 1 | 2) = 0 + 0 + 12, so **V = 12**.`
    },
    deeper: {
      de: 'Dreiseitige Pyramide: Spannen a⃗, b⃗, c⃗ von einer Ecke aus ein Tetraeder auf, so ist die Grundfläche ein Dreieck mit dem Inhalt A / 2. Eine Pyramide hat das Volumen ein Drittel mal Grundfläche mal Höhe. Die Höhe ist dieselbe wie beim Spat, also ist ihr Volumen ein Sechstel des Spatvolumens: V_Tetraeder = |(a⃗ × b⃗) · c⃗| / 6.',
      zh: '三棱锥：如果 a⃗、b⃗、c⃗ 从同一个顶点张成一个四面体，它的底面是面积为 A / 2 的三角形。棱锥的体积等于三分之一乘底面积乘高。高与平行六面体的高相同，所以它的体积是平行六面体的六分之一：V_四面体 = |(a⃗ × b⃗) · c⃗| / 6。',
      en: 'Triangular pyramid: if a⃗, b⃗, c⃗ span a tetrahedron from one corner, its base is the triangle with area A / 2. A pyramid has volume one third times base area times height. The height is the same as for the parallelepiped, so its volume is one sixth of it: V_tetrahedron = |(a⃗ × b⃗) · c⃗| / 6.'
    }
  },
  mistakes: [
    {
      claim: { de: '„a⃗ × b⃗ und b⃗ × a⃗ sind dasselbe, wie bei Zahlen.“', zh: '“a⃗ × b⃗ 和 b⃗ × a⃗ 是一样的，就像数的乘法。”', en: '"a⃗ × b⃗ and b⃗ × a⃗ are the same, as with numbers."' },
      fix: {
        de: 'Es gilt b⃗ × a⃗ = −(a⃗ × b⃗). Die Länge und damit die Fläche bleiben gleich, aber die Richtung dreht sich um. Im Experiment wurde aus (0 | 0 | 4) der Vektor (0 | 0 | −4).',
        zh: '实际上 b⃗ × a⃗ = −(a⃗ × b⃗)。长度（也就是面积）不变，但方向反过来了。实验中 (0 | 0 | 4) 变成了 (0 | 0 | −4)。',
        en: 'In fact b⃗ × a⃗ = −(a⃗ × b⃗). The length, and so the area, stays the same, but the direction reverses. In the experiment (0 | 0 | 4) became (0 | 0 | −4).'
      }
    },
    {
      claim: { de: '„Die Parallelogrammfläche ist immer |a⃗| · |b⃗|.“', zh: '“平行四边形的面积总是 |a⃗| · |b⃗|。”', en: '"The area of the parallelogram is always |a⃗| · |b⃗|."' },
      fix: {
        de: 'Das stimmt nur im Rechteck, also bei φ = 90° (oder wenn ein Vektor der Nullvektor ist). Allgemein kommt der Faktor sin φ dazu. Für a⃗ = (3 | 0 | 0), b⃗ = (1 | 2 | 0) ist |a⃗| · |b⃗| = 3 · √5 ≈ 6,71, die Fläche aber nur 6.',
        zh: '只有长方形时才成立，即 φ = 90°（或某个向量是零向量）。一般情况下还要乘 sin φ。对 a⃗ = (3 | 0 | 0)、b⃗ = (1 | 2 | 0)，|a⃗| · |b⃗| = 3 · √5 ≈ 6.71，而面积只有 6。',
        en: 'That is true only for a rectangle, i.e. φ = 90° (or if one vector is the zero vector). In general there is a factor sin φ. For a⃗ = (3 | 0 | 0), b⃗ = (1 | 2 | 0), |a⃗| · |b⃗| = 3 · √5 ≈ 6.71, but the area is only 6.'
      }
    },
    {
      claim: { de: '„Kreuzprodukt und Spatprodukt liefern beide einen Vektor.“', zh: '“向量积和混合积得到的都是向量。”', en: '"The cross product and the triple product both give a vector."' },
      fix: {
        de: 'Nur das Kreuzprodukt ist ein Vektor. Beim Spatprodukt folgt danach ein Skalarprodukt, und das Ergebnis ist eine Zahl. Außerdem muss zuerst das Kreuz und dann der Punkt gerechnet werden.',
        zh: '只有向量积是向量。混合积在它之后还要做一次数量积，结果是一个数。而且必须先算叉乘，再算点乘。',
        en: 'Only the cross product is a vector. In the triple product a dot product follows, and the result is a number. Also, you must do the cross first and then the dot.'
      }
    },
    {
      claim: { de: '„(a⃗ × b⃗) · c⃗ ist das Volumen, auch mit Minuszeichen.“', zh: '“(a⃗ × b⃗) · c⃗ 就是体积，带负号也算。”', en: '"(a⃗ × b⃗) · c⃗ is the volume, minus sign and all."' },
      fix: {
        de: 'Ein Volumen ist nie negativ, darum steht der Betrag da. Für a⃗ × b⃗ = (0 | 0 | 6) und c⃗ = (1 | 1 | −3) ergibt das Spatprodukt −18, das Volumen ist 18. Das Vorzeichen sagt nur, dass c⃗ auf die andere Seite der Grundfläche zeigt als a⃗ × b⃗.',
        zh: '体积不会是负数，所以要取绝对值。当 a⃗ × b⃗ = (0 | 0 | 6)、c⃗ = (1 | 1 | −3) 时，混合积是 −18，体积是 18。负号只说明 c⃗ 和 a⃗ × b⃗ 指向底面的两侧。',
        en: 'A volume is never negative, hence the absolute value. For a⃗ × b⃗ = (0 | 0 | 6) and c⃗ = (1 | 1 | −3) the triple product is −18, the volume is 18. The sign only says that c⃗ points to the other side of the base than a⃗ × b⃗.'
      }
    }
  ],
  life: {
    de: `**Schraubenschlüssel:** Das [[drehmoment]] ist in der Physik ein Kreuzprodukt, M⃗ = r⃗ × F⃗. Sein Betrag r · F · sin φ ist am größten, wenn du bei gleichem r und F senkrecht zum Hebel drückst. Drückst du in der Drehebene, so zeigt der Vektor M⃗ entlang der Drehachse.

**Computergrafik:** 3D-Modelle bestehen oft aus vielen Dreiecken. Das Kreuzprodukt zweier Kantenvektoren liefert den [[normalenvektor]] eines Dreiecks, und damit wird berechnet, wie hell es beleuchtet ist.

**Geometrie:** Für eine Ebene durch drei Punkte, die nicht auf einer Geraden liegen, findest du so sofort einen Normalenvektor. Den brauchst du auch in der nächsten Lektion **„Spiegelungen im Raum“**, wenn ein Punkt an einer Ebene gespiegelt wird.`,
    zh: `**扳手：** 物理中的[[drehmoment]]是一个向量积，M⃗ = r⃗ × F⃗。它的大小是 r · F · sin φ；当 r 和 F 一定时，垂直于杠杆用力最大。如果在转动平面内用力，向量 M⃗ 就沿转轴方向。

**计算机图形学：** 3D 模型常常由许多三角形组成。两条边向量的向量积给出三角形的[[normalenvektor]]，由此计算它被照得有多亮。

**几何：** 对于过不共线三点的平面，这样立刻就能找到法向量。下一课**“空间中的对称变换”**里，当一个点关于平面作对称时，你也会用到它。`,
    en: `**Spanner:** in physics the [[drehmoment]] is a cross product, M⃗ = r⃗ × F⃗. Its size r · F · sin φ is greatest, for the same r and F, when you push at right angles to the lever. If you push within the plane of rotation, the vector M⃗ points along the axis of rotation.

**Computer graphics:** 3D models often consist of many triangles. The cross product of two edge vectors gives the [[normalenvektor]] of a triangle, which is used to work out how brightly it is lit.

**Geometry:** for a plane through three points that are not on one line, this gives you a normal vector straight away. You will need it in the next lesson, **"Reflections in space"**, when a point is reflected in a plane.`
  },
  quiz: [
    {
      q: { de: 'Es ist a⃗ × b⃗ = (2 | −1 | 3). Was ist b⃗ × a⃗?', zh: '已知 a⃗ × b⃗ = (2 | −1 | 3)。b⃗ × a⃗ 是多少？', en: 'Given a⃗ × b⃗ = (2 | −1 | 3). What is b⃗ × a⃗?' },
      options: [
        { de: '(−2 | 1 | −3)', zh: '(−2 | 1 | −3)', en: '(−2 | 1 | −3)' },
        { de: '(2 | −1 | 3)', zh: '(2 | −1 | 3)', en: '(2 | −1 | 3)' },
        { de: '(3 | −1 | 2)', zh: '(3 | −1 | 2)', en: '(3 | −1 | 2)' }
      ],
      answer: 0,
      explain: { de: 'Beim Vertauschen kehrt sich jedes Vorzeichen um: b⃗ × a⃗ = −(a⃗ × b⃗).', zh: '交换顺序后每个符号都反过来：b⃗ × a⃗ = −(a⃗ × b⃗)。', en: 'Swapping the order reverses every sign: b⃗ × a⃗ = −(a⃗ × b⃗).' }
    },
    {
      q: { de: 'Welchen Flächeninhalt hat das Parallelogramm mit a⃗ = (2 | 0 | 0) und b⃗ = (2 | 3 | 0)?', zh: '由 a⃗ = (2 | 0 | 0) 和 b⃗ = (2 | 3 | 0) 张成的平行四边形面积是多少？', en: 'What is the area of the parallelogram with a⃗ = (2 | 0 | 0) and b⃗ = (2 | 3 | 0)?' },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '2 · √13', zh: '2 · √13', en: '2 · √13' },
        { de: '4', zh: '4', en: '4' },
        { de: '3', zh: '3', en: '3' }
      ],
      answer: 0,
      explain: { de: 'a⃗ × b⃗ = (0 | 0 | 6), also 6. 2 · √13 wäre |a⃗| · |b⃗|, aber die Vektoren stehen nicht senkrecht. 4 ist a⃗ · b⃗, und 3 wäre die Dreiecksfläche.', zh: 'a⃗ × b⃗ = (0 | 0 | 6)，所以面积是 6。2 · √13 是 |a⃗| · |b⃗|，但两个向量并不垂直。4 是 a⃗ · b⃗，3 是三角形的面积。', en: 'a⃗ × b⃗ = (0 | 0 | 6), so 6. 2 · √13 would be |a⃗| · |b⃗|, but the vectors are not perpendicular. 4 is a⃗ · b⃗, and 3 would be the triangle area.' }
    },
    {
      q: { de: 'a⃗ = (1 | 0 | 0), b⃗ = (0 | 1 | 0). Für welches c⃗ liegen alle drei Vektoren in einer Ebene?', zh: 'a⃗ = (1 | 0 | 0)，b⃗ = (0 | 1 | 0)。c⃗ 取哪一个时，三个向量共面？', en: 'a⃗ = (1 | 0 | 0), b⃗ = (0 | 1 | 0). For which c⃗ do all three vectors lie in one plane?' },
      options: [
        { de: '(4 | −2 | 0)', zh: '(4 | −2 | 0)', en: '(4 | −2 | 0)' },
        { de: '(0 | 0 | 1)', zh: '(0 | 0 | 1)', en: '(0 | 0 | 1)' },
        { de: '(1 | 1 | 1)', zh: '(1 | 1 | 1)', en: '(1 | 1 | 1)' },
        { de: '(2 | 0 | 3)', zh: '(2 | 0 | 3)', en: '(2 | 0 | 3)' }
      ],
      answer: 0,
      explain: { de: 'a⃗ × b⃗ = (0 | 0 | 1), das Spatprodukt ist also c₃. Es ist nur bei (4 | −2 | 0) gleich 0.', zh: 'a⃗ × b⃗ = (0 | 0 | 1)，所以混合积就是 c₃。只有 (4 | −2 | 0) 使它为 0。', en: 'a⃗ × b⃗ = (0 | 0 | 1), so the triple product is c₃. It is 0 only for (4 | −2 | 0).' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 2 * 2, note: 'area of the start square' },
    { v: -4, calc: () => 0 * 0 - 2 * 2, note: '3rd component after swapping' },
    { v: 6, calc: () => 3 * 2 - 0 * 1, note: 'a x b third component, any b1' },
    { v: 12, calc: () => 6 * 2, note: 'V for c = (1|1|2)' },
    { v: 3, calc: () => 18 / 6, note: 'c3 for V = 18' },
    { v: -3, calc: () => -18 / 6, note: 'c3 for V = 18' },
    { v: 9, calc: () => 3 * 3, note: '|a|^2' },
    { v: 5, calc: () => 1 + 4, note: '|b|^2' },
    { v: 36, calc: () => 9 * 5 - 9, note: 'Lagrange check' },
    { v: 6.71, calc: () => 3 * Math.sqrt(5), note: '|a||b|' },
    { v: -18, calc: () => 6 * -3, note: 'triple product for c3 = -3' },
    { v: 18, calc: () => Math.abs(6 * -3), note: 'its volume' },
    { v: 13, calc: () => 2 * 2 + 3 * 3, note: 'quiz 2: |b|^2' }
  ]
});
