/* V-D04 · Wissen: Skalarprodukt und Winkel / 数量积与夹角 / Dot product and angles */
Lab.deep({
  id: 'V-D04',
  lead: {
    de: 'Das [[skalarprodukt]] macht aus zwei [[vektor|Vektoren]] eine einzige Zahl. Zusammen mit den Längen der Pfeile verrät diese Zahl, welchen Winkel die beiden Pfeile einschließen – man kann also Winkel im Raum ausrechnen, ohne etwas zu messen.',
    zh: '[[skalarprodukt]]把两个[[vektor]]变成一个数。再加上两个箭头的长度，这个数就能告诉我们它们的夹角是多少——不用测量就能算出空间中的角。',
    en: 'The [[skalarprodukt]] turns two [[vektor|vectors]] into a single number. Together with the lengths of the arrows, this number tells you which angle the two arrows enclose – so you can calculate angles in space without measuring anything.'
  },
  seen: {
    de: `Im Labor gehen zwei Pfeile vom Ursprung aus: der rote a⃗ = (2 | 1 | 2) und der blaue b⃗. Der orange Bogen markiert den Winkel φ zwischen ihnen. Am Anfang war b⃗ = (1 | 0 | 0). Die Anzeige rechnete koordinatenweise: 2 · 1 + 1 · 0 + 2 · 0 = 2, und nannte den Winkel φ ≈ 48,2°.

Dann hast du b⃗ mit den drei Reglern b₁, b₂, b₃ so eingestellt, dass das Skalarprodukt **0** wird. Der Winkel sprang dabei auf genau 90°. Danach hast du es **negativ** gemacht: Der Winkel wurde größer als 90°. Zuletzt hast du den Fall b⃗ = (2 | 2 | 1) mit φ ≈ 27,3° nachgerechnet gesehen. Solche Werte liefert das Labor:

<table><tr><th>b⃗</th><th>a⃗ · b⃗</th><th>|b⃗|</th><th>φ</th></tr><tr><td>(1 | 0 | 0)</td><td>2</td><td>1,00</td><td>48,2°</td></tr><tr><td>(2 | 2 | 1)</td><td>8</td><td>3,00</td><td>27,3°</td></tr><tr><td>(1 | 0 | −1)</td><td>0</td><td>1,41</td><td>90°</td></tr><tr><td>(−1 | 0 | 0)</td><td>−2</td><td>1,00</td><td>131,8°</td></tr></table>

Die Länge |a⃗| (Anzeige: 3,00) blieb immer gleich, weil du nur b⃗ verändert hast.

Am Schluss kam eine Anwendung: die Ebene E aus der Lektion über Ebenen mit den Richtungsvektoren u⃗ = (2 | 0 | −1) und v⃗ = (0 | 2 | −1). Der Vektor n⃗ = (1 | 1 | 2) steht auf beiden senkrecht, denn n⃗ · u⃗ = 2 + 0 − 2 = 0 und n⃗ · v⃗ = 0 + 2 − 2 = 0. Er ist ein [[normalenvektor]] von E. Seine Koordinaten sind genau die Zahlen vor x₁, x₂ und x₃ in der [[koordinatenform]] x₁ + x₂ + 2x₃ = 4.`,
    zh: `实验室里有两个从原点出发的箭头：红色的 a⃗ = (2 | 1 | 2) 和蓝色的 b⃗。橙色圆弧标出它们的夹角 φ。开始时 b⃗ = (1 | 0 | 0)。读数按坐标逐个计算：2 × 1 + 1 × 0 + 2 × 0 = 2，并给出夹角 φ ≈ 48.2°。

然后你用 b₁、b₂、b₃ 三个调节器设定 b⃗，使数量积变为 **0**。这时夹角正好变成 90°。接着你让它变成**负数**：夹角大于 90°。最后你看到了 b⃗ = (2 | 2 | 1)、φ ≈ 27.3° 这个例子的计算过程。实验室给出的数值如下：

<table><tr><th>b⃗</th><th>a⃗ · b⃗</th><th>|b⃗|</th><th>φ</th></tr><tr><td>(1 | 0 | 0)</td><td>2</td><td>1.00</td><td>48.2°</td></tr><tr><td>(2 | 2 | 1)</td><td>8</td><td>3.00</td><td>27.3°</td></tr><tr><td>(1 | 0 | −1)</td><td>0</td><td>1.41</td><td>90°</td></tr><tr><td>(−1 | 0 | 0)</td><td>−2</td><td>1.00</td><td>131.8°</td></tr></table>

长度 |a⃗|（读数 3.00）始终不变，因为你只改变了 b⃗。

最后是一个应用：关于平面的那一课中的平面 E，方向向量为 u⃗ = (2 | 0 | −1) 和 v⃗ = (0 | 2 | −1)。向量 n⃗ = (1 | 1 | 2) 与两者都垂直，因为 n⃗ · u⃗ = 2 + 0 − 2 = 0，n⃗ · v⃗ = 0 + 2 − 2 = 0。它是 E 的一个[[normalenvektor]]。它的坐标正好是[[koordinatenform]] x₁ + x₂ + 2x₃ = 4 中 x₁、x₂、x₃ 前面的系数。`,
    en: `In the lab two arrows start at the origin: the red one a⃗ = (2 | 1 | 2) and the blue one b⃗. The orange arc marks the angle φ between them. At the start b⃗ = (1 | 0 | 0). The readout calculated coordinate by coordinate: 2 · 1 + 1 · 0 + 2 · 0 = 2, and gave the angle φ ≈ 48.2°.

Then you set b⃗ with the three controls b₁, b₂, b₃ so that the dot product became **0**. The angle then jumped to exactly 90°. After that you made it **negative**: the angle became larger than 90°. Finally you saw the case b⃗ = (2 | 2 | 1) with φ ≈ 27.3° worked out. The lab gives values like these:

<table><tr><th>b⃗</th><th>a⃗ · b⃗</th><th>|b⃗|</th><th>φ</th></tr><tr><td>(1 | 0 | 0)</td><td>2</td><td>1.00</td><td>48.2°</td></tr><tr><td>(2 | 2 | 1)</td><td>8</td><td>3.00</td><td>27.3°</td></tr><tr><td>(1 | 0 | −1)</td><td>0</td><td>1.41</td><td>90°</td></tr><tr><td>(−1 | 0 | 0)</td><td>−2</td><td>1.00</td><td>131.8°</td></tr></table>

The length |a⃗| (readout: 3.00) always stayed the same, because you only changed b⃗.

At the end came an application: the plane E from the lesson on planes, with the direction vectors u⃗ = (2 | 0 | −1) and v⃗ = (0 | 2 | −1). The vector n⃗ = (1 | 1 | 2) is perpendicular to both, since n⃗ · u⃗ = 2 + 0 − 2 = 0 and n⃗ · v⃗ = 0 + 2 − 2 = 0. It is a [[normalenvektor]] of E. Its coordinates are exactly the numbers in front of x₁, x₂ and x₃ in the [[koordinatenform|coordinate form]] x₁ + x₂ + 2x₃ = 4.`
  },
  why: {
    de: `Warum liefert eine so einfache Rechnung mit Koordinaten etwas über einen Winkel? Betrachte das Dreieck mit den Seiten a⃗, b⃗ und a⃗ − b⃗. Die dritte Seite verbindet die beiden Pfeilspitzen. Ihre Länge kannst du auf zwei Arten berechnen.

**Erstens mit Geometrie.** Der Kosinussatz sagt: |a⃗ − b⃗|² = |a⃗|² + |b⃗|² − 2 · |a⃗| · |b⃗| · cos φ.

**Zweitens mit Koordinaten.** Die Länge eines Vektors ist die Wurzel aus der Summe der Quadrate. Also ist |a⃗ − b⃗|² = (a₁ − b₁)² + (a₂ − b₂)² + (a₃ − b₃)². Multiplizierst du die Klammern aus und sortierst, erhältst du |a⃗|² + |b⃗|² − 2 · (a₁b₁ + a₂b₂ + a₃b₃).

Beide Ausdrücke beschreiben dieselbe Seite. Vergleiche sie: |a⃗|² und |b⃗|² heben sich weg, danach teilst du durch −2. Übrig bleibt **a₁b₁ + a₂b₂ + a₃b₃ = |a⃗| · |b⃗| · cos φ**.

Anschaulich: Stell dir vor, Licht fällt senkrecht auf die Gerade durch a⃗ und b⃗ wirft darauf einen Schatten. Der Schatten hat die Länge |b⃗| · cos φ, mit Vorzeichen: Zeigt er in die Gegenrichtung von a⃗, zählt er negativ. Das Skalarprodukt ist „Länge von a⃗ mal Schatten von b⃗“. Bei 90° ist der Schatten nur ein Punkt, deshalb ist das Ergebnis 0.

Daraus folgt das Vorzeichen: Die Längen sind nie negativ, also entscheidet cos φ. Für Vektoren ungleich 0⃗ gilt: positiv bedeutet φ < 90°, null bedeutet φ = 90°, negativ bedeutet φ > 90°, also ein stumpfer Winkel oder, bei genau entgegengesetzten Richtungen, φ = 180°. Beispiel: b⃗ = −a⃗ = (−2 | −1 | −2) liefert a⃗ · b⃗ = −9 = −3 · 3, also cos φ = −1. Mit den Reglern im Labor lässt sich dieser Vektor nicht einstellen, weil b₃ nur bis −1 geht – rechnen kannst du ihn trotzdem.

Und der [[normalenvektor]]? Steht n⃗ senkrecht auf beiden [[richtungsvektor|Richtungsvektoren]] u⃗ und v⃗ (die nicht parallel sind), dann auch auf jeder Richtung in der Ebene. Denn n⃗ · (s · u⃗ + t · v⃗) = s · (n⃗ · u⃗) + t · (n⃗ · v⃗) = 0 + 0 = 0.

Beim Rechnen darfst du dabei wie gewohnt vorgehen: Die Reihenfolge ist egal (a⃗ · b⃗ = b⃗ · a⃗), du darfst Klammern ausmultiplizieren, und Zahlenfaktoren kannst du nach vorn ziehen. Das folgt direkt aus den Koordinaten, weil dort nur gewöhnliche Zahlen multipliziert und addiert werden.

Noch ein praktischer Trick: Willst du selbst einen Vektor finden, der auf a⃗ = (2 | 1 | 2) senkrecht steht, kannst du zwei Koordinaten frei wählen und die dritte aus der Gleichung 2b₁ + b₂ + 2b₃ = 0 bestimmen. Mit b₁ = 1 und b₃ = −1 folgt b₂ = 0. Es gibt also nicht nur eine Lösung, sondern unendlich viele: Alle diese Vektoren liegen in einer Ebene, die senkrecht zu a⃗ durch den Ursprung geht.`,
    zh: `为什么这么简单的坐标运算能告诉我们关于角的信息？考虑以 a⃗、b⃗ 和 a⃗ − b⃗ 为边的三角形。第三条边连接两个箭头的尖端。它的长度可以用两种方法计算。

**第一种用几何。** 余弦定理：|a⃗ − b⃗|² = |a⃗|² + |b⃗|² − 2 × |a⃗| × |b⃗| × cos φ。

**第二种用坐标。** 向量的长度是各坐标平方和的平方根。所以 |a⃗ − b⃗|² = (a₁ − b₁)² + (a₂ − b₂)² + (a₃ − b₃)²。展开括号并整理，得到 |a⃗|² + |b⃗|² − 2 × (a₁b₁ + a₂b₂ + a₃b₃)。

两个式子描述的是同一条边。比较它们：|a⃗|² 和 |b⃗|² 消去，再除以 −2。剩下的就是 **a₁b₁ + a₂b₂ + a₃b₃ = |a⃗| × |b⃗| × cos φ**。

直观地看：想象光垂直照向 a⃗ 所在的直线，b⃗ 在上面投下影子。影子的长度是 |b⃗| × cos φ，带正负号：如果影子指向 a⃗ 的反方向，就记为负。数量积就是“a⃗ 的长度乘以 b⃗ 的影子”。90° 时影子只是一个点，所以结果是 0。

由此得到符号的含义：长度从不为负，所以符号由 cos φ 决定。对非零向量：正表示 φ < 90°，零表示 φ = 90°，负表示 φ > 90°，即钝角，或者当两个向量方向正好相反时 φ = 180°。例如 b⃗ = −a⃗ = (−2 | −1 | −2) 给出 a⃗ · b⃗ = −9 = −3 × 3，所以 cos φ = −1。实验室的调节器设不出这个向量，因为 b₃ 最小只能到 −1，但照样可以计算。

那[[normalenvektor]]呢？如果 n⃗ 同时垂直于两个（不平行的）[[richtungsvektor]] u⃗ 和 v⃗，它就垂直于平面内的每一个方向。因为 n⃗ · (s · u⃗ + t · v⃗) = s × (n⃗ · u⃗) + t × (n⃗ · v⃗) = 0 + 0 = 0。

计算时可以照常运算：顺序无关（a⃗ · b⃗ = b⃗ · a⃗），可以展开括号，数字因子可以提到前面。这直接来自坐标表达式，因为那里只有普通数的乘法和加法。

还有一个实用技巧：想自己找一个垂直于 a⃗ = (2 | 1 | 2) 的向量，可以任意选两个坐标，再由方程 2b₁ + b₂ + 2b₃ = 0 求第三个。取 b₁ = 1、b₃ = −1，得 b₂ = 0。所以解不止一个，而是无穷多个：这些向量都位于过原点且垂直于 a⃗ 的平面内。`,
    en: `Why does such a simple calculation with coordinates tell us something about an angle? Look at the triangle with the sides a⃗, b⃗ and a⃗ − b⃗. The third side joins the two arrow tips. You can calculate its length in two ways.

**First with geometry.** The law of cosines says: |a⃗ − b⃗|² = |a⃗|² + |b⃗|² − 2 · |a⃗| · |b⃗| · cos φ.

**Second with coordinates.** The length of a vector is the square root of the sum of the squares. So |a⃗ − b⃗|² = (a₁ − b₁)² + (a₂ − b₂)² + (a₃ − b₃)². Expand the brackets and sort, and you get |a⃗|² + |b⃗|² − 2 · (a₁b₁ + a₂b₂ + a₃b₃).

Both expressions describe the same side. Compare them: |a⃗|² and |b⃗|² cancel, then you divide by −2. What remains is **a₁b₁ + a₂b₂ + a₃b₃ = |a⃗| · |b⃗| · cos φ**.

To picture it: imagine light falling at right angles onto the line through a⃗, and b⃗ casting a shadow on it. The shadow has the length |b⃗| · cos φ, with a sign: if it points opposite to a⃗, it counts as negative. The dot product is “length of a⃗ times shadow of b⃗”. At 90° the shadow is just a point, so the result is 0.

This gives the meaning of the sign: lengths are never negative, so cos φ decides. For vectors other than 0⃗: positive means φ < 90°, zero means φ = 90°, negative means φ > 90°, that is an obtuse angle or, for exactly opposite directions, φ = 180°. Example: b⃗ = −a⃗ = (−2 | −1 | −2) gives a⃗ · b⃗ = −9 = −3 · 3, so cos φ = −1. The controls in the lab cannot produce this vector, because b₃ only goes down to −1 – but you can still calculate it.

And the [[normalenvektor]]? If n⃗ is perpendicular to both [[richtungsvektor|direction vectors]] u⃗ and v⃗ (which are not parallel), it is perpendicular to every direction in the plane. For n⃗ · (s · u⃗ + t · v⃗) = s · (n⃗ · u⃗) + t · (n⃗ · v⃗) = 0 + 0 = 0.

You can calculate with it as usual: the order does not matter (a⃗ · b⃗ = b⃗ · a⃗), you may expand brackets, and number factors can be pulled to the front. This follows directly from the coordinates, because only ordinary numbers are multiplied and added there.

One more practical trick: if you want to find a vector perpendicular to a⃗ = (2 | 1 | 2) yourself, choose two coordinates freely and get the third from the equation 2b₁ + b₂ + 2b₃ = 0. With b₁ = 1 and b₃ = −1 you get b₂ = 0. So there is not just one solution but infinitely many: all these vectors lie in a plane through the origin, perpendicular to a⃗.`
  },
  formula: {
    intro: {
      de: 'Löst man die Gleichung nach cos φ auf, bekommt man das Rezept für jeden Winkel (beide Vektoren dürfen nicht 0⃗ sein).',
      zh: '把等式对 cos φ 解出来，就得到求任意夹角的方法（两个向量都不能是 0⃗）。',
      en: 'Solving the equation for cos φ gives the recipe for any angle (neither vector may be 0⃗).'
    },
    eq: 'a⃗ · b⃗ = a₁b₁ + a₂b₂ + a₃b₃    cos φ = (a⃗ · b⃗) / (|a⃗| · |b⃗|)',
    read: {
      de: '„Kosinus Phi gleich a Skalarprodukt b, geteilt durch Betrag a mal Betrag b.“',
      zh: '“cos φ 等于 a 与 b 的数量积除以 a 的模乘 b 的模。”',
      en: '“Cosine phi equals a dot b divided by the magnitude of a times the magnitude of b.”'
    },
    symbols: [
      ['a⃗ · b⃗', { de: 'Skalarprodukt, eine Zahl', zh: '数量积，是一个数', en: 'dot product, a number' }],
      ['|a⃗|, |b⃗|', { de: 'Längen (Beträge) der Vektoren, in Längeneinheiten', zh: '向量的长度（模），单位为长度单位', en: 'lengths (magnitudes) of the vectors, in units of length' }],
      ['φ', { de: 'Winkel zwischen den Vektoren, von 0° bis 180°', zh: '两向量的夹角，0° 到 180°', en: 'angle between the vectors, from 0° to 180°' }]
    ],
    example: {
      de: `Mit a⃗ = (2 | 1 | 2) und b⃗ = (2 | 2 | 1):

a⃗ · b⃗ = 2 · 2 + 1 · 2 + 2 · 1 = 8

|a⃗| = √(4 + 1 + 4) = 3 und |b⃗| = √(4 + 4 + 1) = 3

cos φ = 8 / 9, also φ ≈ 27,3°. Den Winkel findest du mit der Taste cos⁻¹ (arccos) am Taschenrechner, im Gradmaß.`,
      zh: `取 a⃗ = (2 | 1 | 2)，b⃗ = (2 | 2 | 1)：

a⃗ · b⃗ = 2 × 2 + 1 × 2 + 2 × 1 = 8

|a⃗| = √(4 + 1 + 4) = 3，|b⃗| = √(4 + 4 + 1) = 3

cos φ = 8 / 9，所以 φ ≈ 27.3°。用计算器的 cos⁻¹（arccos）键求角，注意用角度制。`,
      en: `With a⃗ = (2 | 1 | 2) and b⃗ = (2 | 2 | 1):

a⃗ · b⃗ = 2 · 2 + 1 · 2 + 2 · 1 = 8

|a⃗| = √(4 + 1 + 4) = 3 and |b⃗| = √(4 + 4 + 1) = 3

cos φ = 8 / 9, so φ ≈ 27.3°. You find the angle with the cos⁻¹ (arccos) key of your calculator, in degree mode.`
    },
    deeper: {
      de: 'Der Schatten von b⃗ auf a⃗ hat die Länge (a⃗ · b⃗) / |a⃗|. Für b⃗ = (2 | 2 | 1) sind das 8/3 ≈ 2,67. Außerdem ist a⃗ · a⃗ = |a⃗|², denn dann ist φ = 0°.',
      zh: 'b⃗ 在 a⃗ 上的影子长度是 (a⃗ · b⃗) / |a⃗|。对 b⃗ = (2 | 2 | 1)，它是 8/3 ≈ 2.67。另外 a⃗ · a⃗ = |a⃗|²，因为这时 φ = 0°。',
      en: 'The shadow of b⃗ on a⃗ has the length (a⃗ · b⃗) / |a⃗|. For b⃗ = (2 | 2 | 1) that is 8/3 ≈ 2.67. Also a⃗ · a⃗ = |a⃗|², because then φ = 0°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Skalarprodukt ist wieder ein Vektor: (a₁b₁ | a₂b₂ | a₃b₃).“', zh: '“数量积还是一个向量：(a₁b₁ | a₂b₂ | a₃b₃)。”', en: '“The dot product is again a vector: (a₁b₁ | a₂b₂ | a₃b₃).”' },
      fix: { de: 'Die drei Produkte müssen addiert werden. Heraus kommt **eine Zahl**. Sie hat keine Richtung.', zh: '三个乘积必须相加。结果是**一个数**，它没有方向。', en: 'The three products have to be added. The result is **one number**. It has no direction.' }
    },
    {
      claim: { de: '„Ist a⃗ · b⃗ = 0, dann ist einer der Vektoren der Nullvektor.“', zh: '“若 a⃗ · b⃗ = 0，则其中一个向量是零向量。”', en: '“If a⃗ · b⃗ = 0, then one of the vectors is the zero vector.”' },
      fix: { de: 'Nein. (2 | 1 | 2) · (1 | 0 | −1) = 0, und beide Vektoren sind nicht null. Sie sind [[orthogonal]]. Umgekehrt ergibt der Nullvektor zwar auch 0, hat aber keine Richtung und damit keinen Winkel.', zh: '不对。(2 | 1 | 2) · (1 | 0 | −1) = 0，而两个向量都不是零向量，它们[[orthogonal]]。反过来，零向量的数量积虽然也是 0，但它没有方向，因此没有夹角。', en: 'No. (2 | 1 | 2) · (1 | 0 | −1) = 0, and neither vector is zero. They are [[orthogonal]]. The zero vector also gives 0, but it has no direction and therefore no angle.' }
    },
    {
      claim: { de: '„Je größer das Skalarprodukt, desto kleiner ist immer der Winkel.“', zh: '“数量积越大，夹角一定越小。”', en: '“The larger the dot product, the smaller the angle – always.”' },
      fix: { de: 'Auch die Längen zählen. Mit a⃗ = (2 | 1 | 2) ergibt b⃗ = (2 | 1 | 2) den Wert 9 bei φ = 0°, b⃗ = (3 | 3 | 3) aber 15 bei φ ≈ 15,8°. Erst nach dem Teilen durch die Längen kann man Winkel vergleichen.', zh: '长度也起作用。对 a⃗ = (2 | 1 | 2)，b⃗ = (2 | 1 | 2) 得 9，φ = 0°；而 b⃗ = (3 | 3 | 3) 得 15，φ ≈ 15.8°。除以长度之后才能比较角度。', en: 'The lengths count too. With a⃗ = (2 | 1 | 2), b⃗ = (2 | 1 | 2) gives 9 at φ = 0°, but b⃗ = (3 | 3 | 3) gives 15 at φ ≈ 15.8°. Only after dividing by the lengths can you compare angles.' }
    },
    {
      claim: { de: '„cos φ ist einfach das Skalarprodukt.“', zh: '“cos φ 就是数量积。”', en: '“cos φ is simply the dot product.”' },
      fix: { de: 'Das stimmt, wenn beide Vektoren die Länge 1 haben. Im Allgemeinen musst du durch |a⃗| · |b⃗| teilen. Cosinuswerte liegen immer zwischen −1 und 1, das ist eine gute Kontrolle.', zh: '当两个向量长度都为 1 时成立。一般情况下必须除以 |a⃗| × |b⃗|。余弦值总在 −1 和 1 之间，可以用来检查。', en: 'That is true if both vectors have length 1. In general you have to divide by |a⃗| · |b⃗|. Cosine values always lie between −1 and 1, which is a good check.' }
    }
  ],
  life: {
    de: `In der Physik ist die **Arbeit** bei konstanter Kraft ein Skalarprodukt: W = F⃗ · s⃗. Ziehst du einen Schlitten an einer schrägen Schnur waagrecht, zählt nur der Teil der Kraft, der in Bewegungsrichtung zeigt.

In der **Computergrafik** wird die Helligkeit einer matten Fläche oft aus dem Skalarprodukt von Normalenvektor und Richtung zum Licht berechnet. Auf eine **Solarzelle** trifft die meiste direkte Sonnenstrahlung, wenn ihr Normalenvektor zur Sonne zeigt. Kippt sie um 60° weg, ist es nur noch die Hälfte.

In der nächsten Lektion **Lagebeziehungen und Abstände** untersuchst du, wie zwei Geraden im Raum zueinander liegen und wie weit sie voneinander entfernt sind.`,
    zh: `在物理中，恒力做的**功**就是一个数量积：W = F⃗ · s⃗。用斜向上的绳子水平拉雪橇时，只有沿运动方向的那部分力起作用。

在**计算机图形学**中，哑光表面的亮度常常由法向量与指向光源方向的数量积算出。**太阳能电池板**的法向量指向太阳时，照到它上面的直射阳光最多。偏开 60° 时，只剩一半。

下一课**位置关系与距离**中，你将研究空间中两条直线的位置关系以及它们相距多远。`,
    en: `In physics the **work** done by a constant force is a dot product: W = F⃗ · s⃗. When you pull a sledge horizontally with a slanted rope, only the part of the force pointing in the direction of motion counts.

In **computer graphics** the brightness of a matt surface is often calculated from the dot product of the normal vector and the direction to the light. A **solar cell** receives the most direct sunlight when its normal vector points to the Sun. Tilted 60° away, it receives only half as much.

In the next lesson **Relative positions and distances** you examine how two lines in space lie relative to each other and how far apart they are.`
  },
  quiz: [
    {
      q: { de: 'Welchen Winkel schließen (1 | 2 | 2) und (2 | −2 | 1) ein?', zh: '(1 | 2 | 2) 和 (2 | −2 | 1) 的夹角是多少？', en: 'What angle do (1 | 2 | 2) and (2 | −2 | 1) enclose?' },
      options: [
        { de: '90°', zh: '90°', en: '90°' },
        { de: '0°', zh: '0°', en: '0°' },
        { de: '45°', zh: '45°', en: '45°' },
        { de: '180°', zh: '180°', en: '180°' }
      ],
      answer: 0,
      explain: { de: 'Skalarprodukt: 1 · 2 + 2 · (−2) + 2 · 1 = 0. Beide Vektoren sind nicht null, also stehen sie senkrecht.', zh: '数量积：1 × 2 + 2 × (−2) + 2 × 1 = 0。两个向量都非零，所以互相垂直。', en: 'Dot product: 1 · 2 + 2 · (−2) + 2 · 1 = 0. Neither vector is zero, so they are perpendicular.' }
    },
    {
      q: { de: 'Wie groß ist der Winkel zwischen (1 | 1 | 0) und (0 | 1 | 1)?', zh: '(1 | 1 | 0) 和 (0 | 1 | 1) 的夹角是多大？', en: 'How large is the angle between (1 | 1 | 0) and (0 | 1 | 1)?' },
      options: [
        { de: '60°', zh: '60°', en: '60°' },
        { de: '30°', zh: '30°', en: '30°' },
        { de: '45°', zh: '45°', en: '45°' },
        { de: '90°', zh: '90°', en: '90°' }
      ],
      answer: 0,
      explain: { de: 'Das Skalarprodukt ist 1, beide Längen sind √2. Also cos φ = 1/2 und φ = 60°.', zh: '数量积为 1，两个长度都是 √2。所以 cos φ = 1/2，φ = 60°。', en: 'The dot product is 1, both lengths are √2. So cos φ = 1/2 and φ = 60°.' }
    },
    {
      q: { de: 'Für welches k ist (k | 4 | −3) orthogonal zu (2 | 1 | 2)?', zh: 'k 取何值时，(k | 4 | −3) 与 (2 | 1 | 2) 垂直？', en: 'For which k is (k | 4 | −3) orthogonal to (2 | 1 | 2)?' },
      options: [
        { de: 'k = 1', zh: 'k = 1', en: 'k = 1' },
        { de: 'k = −1', zh: 'k = −1', en: 'k = −1' },
        { de: 'k = 5', zh: 'k = 5', en: 'k = 5' }
      ],
      answer: 0,
      explain: { de: 'Bedingung: 2k + 1 · 4 + 2 · (−3) = 0, also 2k − 2 = 0 und k = 1.', zh: '条件：2k + 1 × 4 + 2 × (−3) = 0，即 2k − 2 = 0，k = 1。', en: 'Condition: 2k + 1 · 4 + 2 · (−3) = 0, so 2k − 2 = 0 and k = 1.' }
    }
  ],
  ledger: [
    { v: 48.2, calc: () => Math.acos(2 / 3) * 180 / Math.PI, note: 'angle b=(1,0,0)' },
    { v: 27.3, calc: () => Math.acos(8 / 9) * 180 / Math.PI, note: 'angle b=(2,2,1)' },
    { v: 1.41, calc: () => Math.SQRT2, note: '|(1,0,-1)|' },
    { v: 131.8, calc: () => Math.acos(-2 / 3) * 180 / Math.PI, note: 'angle b=(-1,0,0)' },
    { v: 8, calc: () => 2 * 2 + 1 * 2 + 2 * 1, note: 'dot' },
    { v: 9, calc: () => 4 + 1 + 4, note: 'a·a' },
    { v: 15, calc: () => 3 * (2 + 1 + 2), note: 'dot (3,3,3)' },
    { v: 15.8, calc: () => Math.acos(15 / (3 * Math.sqrt(27))) * 180 / Math.PI, note: 'angle (3,3,3)' },
    { v: 2.67, calc: () => 8 / 3, note: 'projection' },
    { v: -9, calc: () => 2 * -2 + 1 * -1 + 2 * -2, note: 'dot b=-a' },
    { v: 3, calc: () => Math.hypot(2, 1, 2), note: '|a|' }
  ]
});
