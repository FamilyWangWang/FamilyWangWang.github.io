/* V-D13 · Wissen: Gleichungssysteme mit drei Ebenen / 三元方程组与三个平面 / Linear systems and three planes */
Lab.deep({
  id: 'V-D13',
  lead: {
    de: 'Jede lineare Gleichung ax₁ + bx₂ + cx₃ = d (a, b, c nicht alle null) beschreibt eine [[ebene]] im Raum. Die Lösungen eines [[lgs|linearen Gleichungssystems]] aus drei Gleichungen sind genau die Punkte, die auf **allen drei Ebenen** liegen: keiner, genau einer oder unendlich viele.',
    zh: '每个方程 ax₁ + bx₂ + cx₃ = d（a、b、c 不全为零）都表示空间中的一个[[ebene]]。由三个方程组成的[[lgs|线性方程组]]，它的解恰好就是同时位于**三个平面上**的点：没有、恰有一个，或者无穷多个。',
    en: 'Every linear equation ax₁ + bx₂ + cx₃ = d (a, b, c not all zero) describes a [[ebene]] in space. The solutions of a [[lgs|system of linear equations]] with three equations are exactly the points that lie on **all three planes**: none, exactly one or infinitely many.'
  },
  seen: {
    de: `Im Labor siehst du E1: x₁ + x₂ + x₃ = 4 (rot), E2: x₁ − x₂ + 2x₃ = 4 (blau) und eine dritte Ebene E3 (grün). Zuerst war das 2x₁ + x₂ − x₃ = 1. Die drei Ebenen treffen sich im Punkt S(1 | 1 | 2), die Anzeige lautet L = { (1 | 1 | 2) }.

Dann hast du mit dem Regler **rechte Seite d** die Ebene E3 parallel verschoben. Der Punkt S wandert mit, zum Beispiel so:

<table><tr><th>d</th><th>Lösung</th></tr><tr><td>1</td><td>(1 | 1 | 2)</td></tr><tr><td>8</td><td>(4 | 0 | 0)</td></tr><tr><td>−6</td><td>(−2 | 2 | 4)</td></tr></table>

Danach kam die dritte Gleichung x₁ + x₂ + x₃ = d. Bei d = 6 zeigt das Labor L = { }: E3 liegt parallel zu E1. Bei d = 4 ist E3 dieselbe Ebene wie E1, und eine dunkle Gerade erscheint: x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2).

Beim dritten System lautet E3: 2x₁ + 3x₃ = d. Bei d = 5 gibt es keine Lösung, obwohl keine zwei Ebenen parallel sind: Sie bilden ein **Prisma**. Bei d = 8 geht E3 durch die Schnittgerade von E1 und E2, und es gibt unendlich viele Lösungen.`,
    zh: `在实验室里你看到 E1：x₁ + x₂ + x₃ = 4（红色）、E2：x₁ − x₂ + 2x₃ = 4（蓝色）和第三个平面 E3（绿色）。开始时 E3 是 2x₁ + x₂ − x₃ = 1。三个平面交于点 S(1 | 1 | 2)，显示为 L = { (1 | 1 | 2) }。

接着你用滑块**右边 d** 让平面 E3 平行移动。点 S 跟着移动，例如：

<table><tr><th>d</th><th>解</th></tr><tr><td>1</td><td>(1 | 1 | 2)</td></tr><tr><td>8</td><td>(4 | 0 | 0)</td></tr><tr><td>−6</td><td>(−2 | 2 | 4)</td></tr></table>

之后第三个方程换成 x₁ + x₂ + x₃ = d。d = 6 时实验室显示 L = { }：E3 与 E1 平行。d = 4 时 E3 与 E1 是同一个平面，出现一条深色直线：x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2)。

在第三个方程组里，E3 是 2x₁ + 3x₃ = d。d = 5 时无解，尽管没有任何两个平面平行：它们围成一个**棱柱**。d = 8 时 E3 经过 E1 和 E2 的交线，于是有无穷多个解。`,
    en: `In the lab you see E1: x₁ + x₂ + x₃ = 4 (red), E2: x₁ − x₂ + 2x₃ = 4 (blue) and a third plane E3 (green). At first E3 was 2x₁ + x₂ − x₃ = 1. The three planes meet in the point S(1 | 1 | 2), and the display reads L = { (1 | 1 | 2) }.

Then you shifted the plane E3 parallel to itself with the slider **right-hand side d**. The point S moves along, for example like this:

<table><tr><th>d</th><th>solution</th></tr><tr><td>1</td><td>(1 | 1 | 2)</td></tr><tr><td>8</td><td>(4 | 0 | 0)</td></tr><tr><td>−6</td><td>(−2 | 2 | 4)</td></tr></table>

Next came the third equation x₁ + x₂ + x₃ = d. At d = 6 the lab shows L = { }: E3 is parallel to E1. At d = 4, E3 is the same plane as E1, and a dark line appears: x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2).

In the third system E3 reads 2x₁ + 3x₃ = d. At d = 5 there is no solution although no two planes are parallel: they form a **prism**. At d = 8, E3 passes through the line of intersection of E1 and E2, and there are infinitely many solutions.`
  },
  why: {
    de: `**Warum ist eine Gleichung eine Ebene?** Schreibe ax₁ + bx₂ + cx₃ = d als [[skalarprodukt]] n⃗ · x⃗ = d mit n⃗ = (a | b | c). Ist P ein Punkt, der die Gleichung erfüllt, so gilt für jeden weiteren Lösungspunkt X: n⃗ · (x⃗ − p⃗) = d − d = 0. Der Verbindungsvektor steht also senkrecht auf n⃗. Umgekehrt erfüllt jeder Punkt X mit n⃗ · (x⃗ − p⃗) = 0 auch die Gleichung. Alle diese Punkte bilden die Ebene durch P mit dem [[normalenvektor]] n⃗. Ein System aus drei Gleichungen fragt: Welche Punkte liegen auf allen drei Ebenen gleichzeitig?

**Schritt für Schritt: erst zwei Ebenen.** E1 und E2 sind nicht parallel, weil (1 | 1 | 1) kein Vielfaches von (1 | −1 | 2) ist. Sie schneiden sich also in einer Geraden g: x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2). Du kannst das prüfen: Setzt du x₁ = 4 − 3s, x₂ = s, x₃ = 2s in E1 und E2 ein, kommt für jedes s die 4 heraus. g liegt also in beiden Ebenen und ist darum ihre Schnittgerade. Jede Lösung des Systems muss auf g liegen. Nun setzt man den Punkt von g in die dritte Gleichung ein und erhält **eine** Gleichung mit der **einen** Unbekannten s.

• 2x₁ + x₂ − x₃ = d wird zu 8 − 7s = d. Die Unbekannte s bleibt übrig, also gibt es genau ein s: **ein Punkt**. Für d = 1 ist s = 1, und S ist (1 | 1 | 2). Darum gleitet S beim Verschieben von E3 auf der Geraden g.

• 2x₁ + 3x₃ = d wird zu 8 = d. Hier fällt s weg. Bei d = 8 stimmt das für jedes s (**ganz g**), bei d = 5 für keines (**keine Lösung**). Geometrisch: g ist parallel zu E3, liegt entweder darin oder daneben.

• x₁ + x₂ + x₃ = d wird zu 4 = d. Wieder fällt s weg: d = 4 liefert ganz g, jeder andere Wert nichts.

Die Normalenvektoren verraten den Unterschied: Genau dann gibt es genau einen Punkt, wenn die drei Normalenvektoren **nicht in einer Ebene** liegen. Dass keine zwei parallel sind, reicht nicht. Beim Prisma ist (2 | 0 | 3) die Summe der beiden anderen Normalenvektoren.

**Warum nie genau zwei Lösungen?** Angenommen, zwei verschiedene Punkte P und Q lösen alle drei Gleichungen. Für jeden Punkt X auf der Geraden PQ gilt x⃗ = p⃗ + t · (q⃗ − p⃗). Dann ist n⃗ · x⃗ = d + t · (d − d) = d, und zwar in jeder der drei Gleichungen. Also sind alle Punkte der Geraden Lösungen. Aus zwei Lösungen werden sofort unendlich viele.

Ein Bild aus dem Alltag: Wand, Seitenwand und Boden eines Zimmers treffen sich in genau einer Ecke. Die Seiten eines aufgeschlagenen Buches teilen sich eine Gerade, den Buchrücken.`,
    zh: `**为什么一个方程表示一个平面？** 把 ax₁ + bx₂ + cx₃ = d 写成[[skalarprodukt]] n⃗ · x⃗ = d，其中 n⃗ = (a | b | c)。设点 P 满足方程，那么对任何另一个解点 X 有：n⃗ · (x⃗ − p⃗) = d − d = 0。也就是说，连接向量垂直于 n⃗。反过来，凡满足 n⃗ · (x⃗ − p⃗) = 0 的点 X 也都满足方程。所有这些点组成过 P、以 n⃗ 为[[normalenvektor]]的平面。三个方程的方程组问的是：哪些点同时位于三个平面上？

**一步一步来：先看两个平面。** E1 和 E2 不平行，因为 (1 | 1 | 1) 不是 (1 | −1 | 2) 的倍数。所以它们交于一条直线 g：x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2)。你可以验证：把 x₁ = 4 − 3s、x₂ = s、x₃ = 2s 代入 E1 和 E2，对任何 s 都得到 4。所以 g 同时位于两个平面内，它就是两平面的交线。方程组的每个解都必须在 g 上。现在把 g 上的点代入第三个方程，就得到只含**一个**未知数 s 的**一个**方程。

• 2x₁ + x₂ − x₃ = d 变成 8 − 7s = d。未知数 s 保留下来，所以恰有一个 s：**一个点**。d = 1 时 s = 1，S 就是 (1 | 1 | 2)。因此移动 E3 时，S 沿直线 g 滑动。

• 2x₁ + 3x₃ = d 变成 8 = d。这里 s 消掉了。d = 8 时对任何 s 都成立（**整条 g**），d = 5 时对任何 s 都不成立（**无解**）。几何上：g 与 E3 平行，要么在 E3 内，要么在它旁边。

• x₁ + x₂ + x₃ = d 变成 4 = d。s 又消掉了：d = 4 得到整条 g，其他值什么也得不到。

法向量能说明区别：当且仅当三个法向量**不在同一个平面内**时，恰有一个交点。仅仅两两不平行是不够的。在棱柱的情况里，(2 | 0 | 3) 正是另外两个法向量之和。

**为什么绝不会恰好有两个解？** 假设两个不同的点 P 和 Q 都满足三个方程。直线 PQ 上任意一点 X 满足 x⃗ = p⃗ + t · (q⃗ − p⃗)。于是 n⃗ · x⃗ = d + t · (d − d) = d，三个方程都是如此。所以整条直线上的点都是解。有两个解，就立刻有无穷多个。

生活中的画面：房间的墙、侧墙和地板恰好交于一个墙角。翻开的书，各页共享一条直线——书脊。`,
    en: `**Why is one equation a plane?** Write ax₁ + bx₂ + cx₃ = d as a [[skalarprodukt]] n⃗ · x⃗ = d with n⃗ = (a | b | c). If P is a point satisfying the equation, then every further solution point X obeys n⃗ · (x⃗ − p⃗) = d − d = 0. So the connecting vector is perpendicular to n⃗. Conversely, every point X with n⃗ · (x⃗ − p⃗) = 0 also satisfies the equation. All these points form the plane through P with [[normalenvektor]] n⃗. A system of three equations asks: which points lie on all three planes at once?

**Step by step: two planes first.** E1 and E2 are not parallel, because (1 | 1 | 1) is not a multiple of (1 | −1 | 2). So they meet in a line g: x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2). You can check this: put x₁ = 4 − 3s, x₂ = s, x₃ = 2s into E1 and E2, and you get 4 for every s. So g lies in both planes and is therefore their line of intersection. Every solution of the system must lie on g. Now put the point of g into the third equation and you get **one** equation with the **one** unknown s.

• 2x₁ + x₂ − x₃ = d becomes 8 − 7s = d. The unknown s stays, so there is exactly one s: **one point**. For d = 1 we get s = 1, and S is (1 | 1 | 2). That is why S slides along the line g when you shift E3.

• 2x₁ + 3x₃ = d becomes 8 = d. Here s drops out. At d = 8 this is true for every s (**all of g**), at d = 5 for none (**no solution**). Geometrically: g is parallel to E3 and lies either in it or beside it.

• x₁ + x₂ + x₃ = d becomes 4 = d. Again s drops out: d = 4 gives all of g, any other value gives nothing.

The normal vectors show the difference: there is exactly one point precisely when the three normal vectors do **not lie in one plane**. It is not enough that no two are parallel. In the prism case, (2 | 0 | 3) is the sum of the other two normal vectors.

**Why never exactly two solutions?** Suppose two different points P and Q solve all three equations. Every point X on the line PQ has x⃗ = p⃗ + t · (q⃗ − p⃗). Then n⃗ · x⃗ = d + t · (d − d) = d, in each of the three equations. So all points of the line are solutions. Two solutions immediately turn into infinitely many.

An everyday picture: a wall, a side wall and the floor of a room meet in exactly one corner. The pages of an open book share one line, the spine.`
  },
  formula: {
    intro: {
      de: 'Jede Ebene hat eine [[koordinatenform]]. Die Koeffizienten vor x₁, x₂, x₃ bilden den Normalenvektor, die rechte Seite d bestimmt, wo die Ebene liegt.',
      zh: '每个平面都有[[koordinatenform]]。x₁、x₂、x₃ 前的系数组成法向量，右边的 d 决定平面的位置。',
      en: 'Every plane has a [[koordinatenform]]. The coefficients of x₁, x₂, x₃ form the normal vector, and the right-hand side d fixes where the plane lies.'
    },
    eq: 'ax₁ + bx₂ + cx₃ = d',
    read: {
      de: 'a mal x eins plus b mal x zwei plus c mal x drei gleich d.',
      zh: 'a 乘 x₁ 加 b 乘 x₂ 加 c 乘 x₃ 等于 d。',
      en: 'a times x one plus b times x two plus c times x three equals d.'
    },
    symbols: [
      ['x₁, x₂, x₃', { de: 'Koordinaten eines Punktes, die Unbekannten', zh: '点的坐标，即未知数', en: 'coordinates of a point, the unknowns' }],
      ['(a | b | c)', { de: 'Normalenvektor der Ebene, nicht der Nullvektor', zh: '平面的法向量，不能是零向量', en: 'normal vector of the plane, not the zero vector' }],
      ['d', { de: 'rechte Seite; ändert man nur d, verschiebt sich die Ebene parallel', zh: '右边；只改变 d，平面平行移动', en: 'right-hand side; changing only d shifts the plane parallel to itself' }]
    ],
    example: {
      de: `Probe für S(1 | 1 | 2): E1: 1 + 1 + 2 = 4, E2: 1 − 1 + 2 · 2 = 4, E3: 2 · 1 + 1 − 2 = 1. Alle drei stimmen, also ist S eine Lösung.

Für d = 8 liefert 8 − 7s = 8 den Wert s = 0, also S(4 | 0 | 0). Probe in E3: 2 · 4 + 0 − 0 = 8.`,
      zh: `验证 S(1 | 1 | 2)：E1：1 + 1 + 2 = 4，E2：1 − 1 + 2 · 2 = 4，E3：2 · 1 + 1 − 2 = 1。三个都成立，所以 S 是解。

d = 8 时，由 8 − 7s = 8 得 s = 0，即 S(4 | 0 | 0)。代入 E3 验证：2 · 4 + 0 − 0 = 8。`,
      en: `Check S(1 | 1 | 2): E1: 1 + 1 + 2 = 4, E2: 1 − 1 + 2 · 2 = 4, E3: 2 · 1 + 1 − 2 = 1. All three hold, so S is a solution.

For d = 8, 8 − 7s = 8 gives s = 0, so S(4 | 0 | 0). Check in E3: 2 · 4 + 0 − 0 = 8.`
    },
    deeper: {
      de: 'Eine Art von Lösungsmenge zeigt das Labor nicht: Sind alle drei Gleichungen Vielfache voneinander (samt rechter Seite), etwa x₁ + x₂ + x₃ = 4, 2x₁ + 2x₂ + 2x₃ = 8 und 3x₁ + 3x₂ + 3x₃ = 12, so ist es dreimal dieselbe Ebene. Die Lösungsmenge ist dann die ganze Ebene, mit zwei freien Parametern.',
      zh: '有一类解集是实验室没有展示的：如果三个方程（连同右边）互为倍数，例如 x₁ + x₂ + x₃ = 4、2x₁ + 2x₂ + 2x₃ = 8 和 3x₁ + 3x₂ + 3x₃ = 12，那么它们是同一个平面写了三次。解集就是整个平面，含两个自由参数。',
      en: 'One kind of solution set does not appear in the lab: if all three equations are multiples of one another (right-hand side included), such as x₁ + x₂ + x₃ = 4, 2x₁ + 2x₂ + 2x₃ = 8 and 3x₁ + 3x₂ + 3x₃ = 12, it is the same plane three times. The solution set is then the whole plane, with two free parameters.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wenn keine zwei Ebenen parallel sind, gibt es genau eine Lösung.“', zh: '“只要没有两个平面平行，就恰有一个解。”', en: '"If no two planes are parallel, there is exactly one solution."' },
      fix: {
        de: 'Das Prisma widerlegt das: 2x₁ + 3x₃ = 5 ist zu keiner der anderen Ebenen parallel, und doch ist L leer. Entscheidend ist, ob die drei Normalenvektoren in einer Ebene liegen.',
        zh: '棱柱就是反例：2x₁ + 3x₃ = 5 与另外两个平面都不平行，但 L 是空集。关键在于三个法向量是否在同一个平面内。',
        en: 'The prism disproves it: 2x₁ + 3x₃ = 5 is parallel to neither of the other planes, yet L is empty. What matters is whether the three normal vectors lie in one plane.'
      }
    },
    {
      claim: { de: '„Unendlich viele Lösungen heißt: Jeder Punkt löst das System.“', zh: '“无穷多个解意味着每个点都是解。”', en: '"Infinitely many solutions means every point solves the system."' },
      fix: {
        de: 'Nein. Mit E3: x₁ + x₂ + x₃ = d sind es bei d = 4 nur die Punkte der Geraden g. Der Ursprung (0 | 0 | 0) liefert in E1 den Wert 0 statt 4 und ist keine Lösung.',
        zh: '不是。当 E3 为 x₁ + x₂ + x₃ = d 且 d = 4 时，只有直线 g 上的点是解。原点 (0 | 0 | 0) 代入 E1 得 0 而不是 4，所以不是解。',
        en: 'No. With E3: x₁ + x₂ + x₃ = d and d = 4, only the points of the line g are solutions. The origin (0 | 0 | 0) gives 0 instead of 4 in E1 and is not a solution.'
      }
    },
    {
      claim: { de: '„Keine Lösung heißt: Die Ebenen schneiden sich gar nicht.“', zh: '“无解就说明平面之间根本不相交。”', en: '"No solution means the planes do not intersect at all."' },
      fix: {
        de: 'Beim Prisma schneidet sich jedes Paar in einer Geraden. Nur gibt es keinen Punkt, der auf allen dreien liegt. „L = { }“ spricht über alle drei Ebenen zusammen.',
        zh: '棱柱里每两个平面都交于一条直线，只是没有一个点同时在三个平面上。“L = { }”说的是三个平面合在一起的情况。',
        en: 'In the prism each pair meets in a line. There is just no point lying on all three. "L = { }" is a statement about all three planes together.'
      }
    },
    {
      claim: { de: '„Zwei Gleichungen mit gleicher linker Seite sind immer widersprüchlich.“', zh: '“两个方程左边相同就一定矛盾。”', en: '"Two equations with the same left side always contradict each other."' },
      fix: {
        de: 'Nur bei verschiedenen rechten Seiten. x₁ + x₂ + x₃ = 4 und = 6 schließen sich aus, x₁ + x₂ + x₃ = 4 zweimal ist dagegen dieselbe Ebene und kein Widerspruch.',
        zh: '只有右边不同时才矛盾。x₁ + x₂ + x₃ = 4 和 = 6 不能同时成立；而两次写 x₁ + x₂ + x₃ = 4 是同一个平面，并不矛盾。',
        en: 'Only with different right-hand sides. x₁ + x₂ + x₃ = 4 and = 6 exclude each other, whereas x₁ + x₂ + x₃ = 4 written twice is the same plane and no contradiction.'
      }
    }
  ],
  life: {
    de: `**Mischungen:** Wer drei Zutaten so mischen will, dass drei Vorgaben (etwa Masse, Fett und Zucker) genau erfüllt sind, erhält drei lineare Gleichungen mit drei Unbekannten. Nur Lösungen ohne negative Mengen sind dabei brauchbar.

**Stromnetze:** In einem Netz aus Widerständen und Spannungsquellen liefern die Kirchhoffschen Regeln ein lineares Gleichungssystem für die unbekannten Stromstärken.

**Statik:** Computerprogramme berechnen Verformungen von Brücken und Gebäuden, indem sie sehr große lineare Gleichungssysteme lösen. Statt drei Unbekannten können es Millionen sein.

Wie man solche Systeme systematisch löst, zeigt die nächste Lektion: **Das Gauß-Verfahren**.`,
    zh: `**配料：** 想把三种原料混合，使三项要求（比如质量、脂肪和糖）恰好满足，就会得到含三个未知数的三个一次方程。其中只有用量不为负的解才可用。

**电路：** 在由电阻和电源组成的网络中，基尔霍夫定律给出关于未知电流的线性方程组。

**结构力学：** 计算机程序通过求解非常大的线性方程组来计算桥梁和建筑的变形。未知数不是三个，而可能是几百万个。

怎样有条理地解这类方程组，下一课**高斯消元法**会讲。`,
    en: `**Mixtures:** to mix three ingredients so that three requirements (say mass, fat and sugar) are met exactly, you get three linear equations in three unknowns. Only solutions without negative amounts are usable.

**Electric circuits:** in a network of resistors and voltage sources, Kirchhoff's laws give a system of linear equations for the unknown currents.

**Structural engineering:** computer programs calculate how bridges and buildings deform by solving very large systems of linear equations. Instead of three unknowns there can be millions.

How to solve such systems systematically is shown in the next lesson: **Gaussian elimination**.`
  },
  quiz: [
    {
      q: { de: 'E1 und E2 wie im Labor, E3: 2x₁ + x₂ − x₃ = 15. Auf der Geraden g gilt für E3 die Gleichung 8 − 7s = d. Welches s und welche Lösung ergeben sich?', zh: 'E1、E2 同实验室，E3：2x₁ + x₂ − x₃ = 15。在直线 g 上，E3 化为 8 − 7s = d。由此得到哪个 s 和哪个解？', en: 'E1 and E2 as in the lab, E3: 2x₁ + x₂ − x₃ = 15. On the line g, E3 becomes 8 − 7s = d. Which s and which solution result?' },
      options: [
        { de: 's = −1, Lösung (7 | −1 | −2)', zh: 's = −1，解为 (7 | −1 | −2)', en: 's = −1, solution (7 | −1 | −2)' },
        { de: 's = 1, Lösung (1 | 1 | 2)', zh: 's = 1，解为 (1 | 1 | 2)', en: 's = 1, solution (1 | 1 | 2)' },
        { de: 's = 0, Lösung (4 | 0 | 0)', zh: 's = 0，解为 (4 | 0 | 0)', en: 's = 0, solution (4 | 0 | 0)' }
      ],
      answer: 0,
      explain: { de: '8 − 7s = 15 gibt s = −1, also x⃗ = (4 | 0 | 0) − (−3 | 1 | 2) = (7 | −1 | −2). Probe in E3: 14 − 1 + 2 = 15.', zh: '由 8 − 7s = 15 得 s = −1，所以 x⃗ = (4 | 0 | 0) − (−3 | 1 | 2) = (7 | −1 | −2)。代入 E3：14 − 1 + 2 = 15。', en: '8 − 7s = 15 gives s = −1, so x⃗ = (4 | 0 | 0) − (−3 | 1 | 2) = (7 | −1 | −2). Check in E3: 14 − 1 + 2 = 15.' }
    },
    {
      q: { de: 'Drei Ebenen: x₁ = 1, x₂ = 2 und x₁ + x₂ = 5. Wie viele Lösungen hat das System?', zh: '三个平面：x₁ = 1、x₂ = 2 和 x₁ + x₂ = 5。方程组有几个解？', en: 'Three planes: x₁ = 1, x₂ = 2 and x₁ + x₂ = 5. How many solutions does the system have?' },
      options: [
        { de: 'Keine', zh: '没有', en: 'None' },
        { de: 'Genau eine', zh: '恰有一个', en: 'Exactly one' },
        { de: 'Unendlich viele', zh: '无穷多个', en: 'Infinitely many' }
      ],
      answer: 0,
      explain: { de: 'Aus den ersten beiden folgt x₁ + x₂ = 3, nicht 5. Die Normalenvektoren liegen in einer Ebene, und die Ebenen bilden ein Prisma.', zh: '由前两个方程得 x₁ + x₂ = 3，不是 5。三个法向量在同一平面内，三个平面围成棱柱。', en: 'The first two give x₁ + x₂ = 3, not 5. The normal vectors lie in one plane, and the planes form a prism.' }
    },
    {
      q: { de: 'Ein lineares System aus drei Gleichungen hat die zwei Lösungen (1 | 0 | 0) und (3 | 2 | 0). Welcher Punkt ist sicher auch eine Lösung?', zh: '一个由三个方程组成的线性方程组有两个解 (1 | 0 | 0) 和 (3 | 2 | 0)。下列哪个点一定也是解？', en: 'A linear system of three equations has the two solutions (1 | 0 | 0) and (3 | 2 | 0). Which point is certainly also a solution?' },
      options: [
        { de: '(2 | 1 | 0)', zh: '(2 | 1 | 0)', en: '(2 | 1 | 0)' },
        { de: '(4 | 2 | 0)', zh: '(4 | 2 | 0)', en: '(4 | 2 | 0)' },
        { de: '(0 | 0 | 0)', zh: '(0 | 0 | 0)', en: '(0 | 0 | 0)' }
      ],
      answer: 0,
      explain: { de: 'Mit zwei Lösungen ist die ganze Gerade durch sie Lösung. (2 | 1 | 0) ist der Mittelpunkt von P und Q. Die anderen Punkte liegen nicht auf der Geraden PQ und sind deshalb nicht sicher Lösungen.', zh: '有两个解，过这两点的整条直线都是解。(2 | 1 | 0) 是这两点的中点。其他两点不在这条直线上，因此不一定是解。', en: 'With two solutions the whole line through them solves the system. (2 | 1 | 0) is the midpoint of the two solutions. The other points are not on this line, so they are not certain to be solutions.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 1 + 1 + 2, note: 'right side of E1, E2; also d for E3 = E1' },
    { v: 1, calc: () => 4 - (2 * (8 - 1) / 7) * 1.5, note: 'x1 (and x2) at d = 1, solA' },
    { v: 2, calc: () => 2 * (8 - 1) / 7, note: 'x3 at d = 1' },
    { v: 8, calc: () => 2 * 4 + 1 * 0 - 0, note: 'd with solution (4|0|0); for sys B the d with common line' },
    { v: -6, calc: () => 2 * -2 + 2 - 4, note: 'd for table row (-2|2|4)' },
    { v: -2, calc: () => 4 - (2 * (8 + 6) / 7) * 1.5, note: 'x1 at d = -6' },
    { v: 9, calc: () => 9, note: 'first d with x1 = 4 - 3(8-d)/7 > 4 (box limit)' },
    { v: 10, calc: () => 10, note: 'slider maximum' },
    { v: 6, calc: () => 6, note: 'lesson value d for parallel planes' },
    { v: 5, calc: () => 5, note: 'lesson value d for prism' },
    { v: 7, calc: () => -(2 * -3 + 1 * 1 - 1 * 2), note: 'coefficient of s in 8 - 7s' },
    { v: 8, calc: () => 2 * 1 + 2 * 1 + 2 * 1 + 2, note: 'deeper: twice 4' },
    { v: 12, calc: () => 3 * 4, note: 'deeper: three times 4' },
    { v: 15, calc: () => 8 - 7 * -1, note: 'quiz 1 d' },
    { v: 7, calc: () => 4 - 3 * -1, note: 'quiz 1 x1' },
    { v: 14, calc: () => 2 * 7, note: 'quiz 1 check' }
  ]
});
