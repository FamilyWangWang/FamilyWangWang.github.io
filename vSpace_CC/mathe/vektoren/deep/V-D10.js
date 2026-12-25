/* V-D10 · Wissen: Spiegelungen im Raum / 空间中的对称变换 / Reflections in space */
Lab.deep({
  id: 'V-D10',
  lead: {
    de: 'Bei jeder Spiegelung im Raum liegt ein Punkt F **genau in der Mitte** zwischen P und seinem Bildpunkt P\'. Es gilt also immer p⃗\' = 2 · f⃗ − p⃗. Der Unterschied liegt nur darin, wo F ist: im Zentrum Z, auf der Spiegelachse oder auf der [[ebene|Spiegelebene]].',
    zh: '在空间中的每一种对称变换里，都有一个点 F **正好位于** P 与其像点 P\' 的**中间**。因此总有 p⃗\' = 2 · f⃗ − p⃗。区别只在于 F 在哪里：在对称中心 Z、在对称轴上，还是在对称[[ebene]]上。',
    en: 'In every reflection in space there is a point F lying **exactly in the middle** between P and its image P\'. So p⃗\' = 2 · f⃗ − p⃗ always holds. The only difference is where F is: at the centre Z, on the mirror axis or in the mirror [[ebene]].'
  },
  seen: {
    de: `Zuerst hast du die **Punktspiegelung** an Z(1 | 1 | 1) gesehen. Zu P(2 | 1 | 3) gehörte P'(0 | 1 | −1), und Z lag genau in der Mitte der gestrichelten Strecke. Du hast vorhergesagt und dann geprüft, dass P(3 | 2 | 1) auf (−1 | 0 | 1) abgebildet wird. Als du einen Punkt gesucht hast, der sich nicht bewegt, blieb nur P = Z = (1 | 1 | 1) übrig.

Danach kam die **Spiegelung an der x₃-Achse**. Aus P(2 | 1 | 3) wurde P'(−2 | −1 | 3), der Lotfußpunkt war F(0 | 0 | 3). Um das Bild P'(2 | −1 | 3) zu erhalten, musstest du P(−2 | 1 | 3) einstellen.

Zuletzt hast du an der **Ebene** E: x₁ + 2x₂ + 2x₃ = 6 gespiegelt:

<table><tr><th>P</th><th>n⃗ · p⃗</th><th>P'</th><th>Abstand zu E</th></tr><tr><td>(3 | 3 | 3)</td><td>15</td><td>(1 | −1 | −1)</td><td>3</td></tr><tr><td>(2 | 0 | 2)</td><td>6</td><td>(2 | 0 | 2)</td><td>0</td></tr></table>

Bei P(3 | 3 | 3) zeigte das Labor auch den Lotfußpunkt F(2 | 1 | 1) und den Abstand d = 3. Für P(2 | 0 | 2) solltest du das Bild vorhersagen. Dieser Punkt erfüllt die Ebenengleichung, also bleibt er fest. Stellst du einen solchen Punkt ein, meldet das Labor: P liegt auf dem Spiegelobjekt, P' = P.`,
    zh: `首先你看到了关于 Z(1 | 1 | 1) 的**点对称**。P(2 | 1 | 3) 对应 P'(0 | 1 | −1)，Z 正好在虚线段的中点。你先预测、再检验：P(3 | 2 | 1) 的像是 (−1 | 0 | 1)。寻找不动的点时，只有 P = Z = (1 | 1 | 1) 符合。

接着是**关于 x₃ 轴的对称**。P(2 | 1 | 3) 变成 P'(−2 | −1 | 3)，垂足是 F(0 | 0 | 3)。要得到像点 P'(2 | −1 | 3)，你必须调到 P(−2 | 1 | 3)。

最后你关于**平面** E：x₁ + 2x₂ + 2x₃ = 6 作对称：

<table><tr><th>P</th><th>n⃗ · p⃗</th><th>P'</th><th>到 E 的距离</th></tr><tr><td>(3 | 3 | 3)</td><td>15</td><td>(1 | −1 | −1)</td><td>3</td></tr><tr><td>(2 | 0 | 2)</td><td>6</td><td>(2 | 0 | 2)</td><td>0</td></tr></table>

对 P(3 | 3 | 3)，实验室还显示了垂足 F(2 | 1 | 1) 和距离 d = 3。接着请你预测 P(2 | 0 | 2) 的像：这个点满足平面方程，所以保持不动。调到这样的点时，实验室提示：“P 在对称中心（轴、面）上：P' = P”。`,
    en: `First you saw the **point reflection** in Z(1 | 1 | 1). P(2 | 1 | 3) belonged to P'(0 | 1 | −1), and Z lay exactly in the middle of the dashed segment. You predicted and then checked that P(3 | 2 | 1) is mapped to (−1 | 0 | 1). When you looked for a point that does not move, only P = Z = (1 | 1 | 1) was left.

Then came the **reflection in the x₃-axis**. P(2 | 1 | 3) became P'(−2 | −1 | 3), with the foot F(0 | 0 | 3). To obtain the image P'(2 | −1 | 3) you had to set P(−2 | 1 | 3).

Finally you reflected in the **plane** E: x₁ + 2x₂ + 2x₃ = 6:

<table><tr><th>P</th><th>n⃗ · p⃗</th><th>P'</th><th>distance to E</th></tr><tr><td>(3 | 3 | 3)</td><td>15</td><td>(1 | −1 | −1)</td><td>3</td></tr><tr><td>(2 | 0 | 2)</td><td>6</td><td>(2 | 0 | 2)</td><td>0</td></tr></table>

For P(3 | 3 | 3) the lab also showed the foot F(2 | 1 | 1) and the distance d = 3. Then you were asked to predict the image of P(2 | 0 | 2). This point satisfies the equation of the plane, so it stays put. When you set such a point, the lab reports: P lies on the mirror: P' = P.`
  },
  why: {
    de: `**Die Mittelpunktsidee.** F soll die Mitte von P und P' sein. Dann ist f⃗ = ½ (p⃗ + p⃗'). Nach p⃗' aufgelöst ergibt das p⃗' = 2 · f⃗ − p⃗. Anders gesagt: Du gehst von P zu F und dann noch einmal genauso weit.

**Wo liegt F?** Bei der Punktspiegelung ist F = Z, da ist nichts zu rechnen. Bei einer [[gerade_v|Geraden]] oder Ebene soll F der Punkt sein, an dem das Lot von P **senkrecht** auftrifft. Für die x₃-Achse hat F die Form (0 | 0 | t). Der Vektor von F zu P ist (p₁ | p₂ | p₃ − t). Er steht senkrecht auf der Achsenrichtung (0 | 0 | 1), wenn das [[skalarprodukt]] p₃ − t gleich 0 ist, also t = p₃. Damit ist 2 · f⃗ − p⃗ = (−p₁ | −p₂ | p₃).

**Ebene.** Die Lotgerade läuft in Richtung des [[normalenvektor|Normalenvektors]] n⃗: x⃗ = p⃗ + s · n⃗. Setzt du sie in n⃗ · x⃗ = 6 ein, erhältst du n⃗ · p⃗ + s · |n⃗|² = 6. Daraus folgt s = −(n⃗ · p⃗ − 6) / |n⃗|². Mit s kommst du bis F, mit 2s bis P'.

**Warum ist es eine echte Spiegelung?** Zweimal spiegeln führt zurück. Für P' gilt n⃗ · p⃗' − 6 = (n⃗ · p⃗ − 6) + 2s · 9. Mit n⃗ · p⃗ − 6 = −9s wird daraus 9s. Der Parameter von P' ist also −s. Das zweite Bild ist daher p⃗' − 2s · n⃗ = p⃗, der Ausgangspunkt.

**Abstände bleiben erhalten.** Sei d⃗ der Verbindungsvektor zweier Punkte. Bei der Punktspiegelung wird er zu −d⃗, bei der x₃-Achse zu (−d₁ | −d₂ | d₃). Beide haben dieselbe Länge wie d⃗. Bei der Ebene wird er zu d⃗ − 2k · n⃗ mit k = (n⃗ · d⃗) / |n⃗|². Multipliziere aus: |d⃗ − 2k · n⃗|² = |d⃗|² − 4k · (n⃗ · d⃗) + 4k² · |n⃗|². Wegen n⃗ · d⃗ = k · |n⃗|² heben sich die beiden letzten Terme auf. Figur und Bild sind also deckungsgleich, so wie du und dein Spiegelbild in Form und Größe übereinstimmen.

**Fixpunkte.** Aus p⃗ = 2 · f⃗ − p⃗ folgt p⃗ = f⃗: Ein Punkt bleibt genau dann fest, wenn P = F ist. Bei der Punktspiegelung ist das nur Z, bei der Achse die ganze Gerade und bei der Ebene die ganze Ebene.`,
    zh: `**中点的想法。** 要让 F 是 P 与 P' 的中点，就有 f⃗ = ½ (p⃗ + p⃗')。解出 p⃗'：p⃗' = 2 · f⃗ − p⃗。换句话说：从 P 走到 F，再走同样远。

**F 在哪里？** 点对称时 F = Z，不用计算。对[[gerade_v]]或平面，F 应该是从 P 作的垂线**垂直**落到的那个点。对 x₃ 轴，F 的形式是 (0 | 0 | t)。从 F 指向 P 的向量是 (p₁ | p₂ | p₃ − t)。当它与轴的方向 (0 | 0 | 1) 的[[skalarprodukt]] p₃ − t 等于 0 时，两者垂直，所以 t = p₃。于是 2 · f⃗ − p⃗ = (−p₁ | −p₂ | p₃)。

**平面。** 垂线沿[[normalenvektor]] n⃗ 的方向：x⃗ = p⃗ + s · n⃗。代入 n⃗ · x⃗ = 6 得 n⃗ · p⃗ + s · |n⃗|² = 6，于是 s = −(n⃗ · p⃗ − 6) / |n⃗|²。走 s 到达 F，走 2s 到达 P'。

**为什么这是真正的对称？** 对称两次就回到原处。对 P' 有 n⃗ · p⃗' − 6 = (n⃗ · p⃗ − 6) + 2s · 9。代入 n⃗ · p⃗ − 6 = −9s，结果是 9s。所以 P' 对应的参数是 −s。再对称一次得到 p⃗' − 2s · n⃗ = p⃗，即原来的点。

**距离保持不变。** 设 d⃗ 是两点之间的连接向量。点对称把它变成 −d⃗，关于 x₃ 轴的对称把它变成 (−d₁ | −d₂ | d₃)，长度都与 d⃗ 相同。关于平面的对称把它变成 d⃗ − 2k · n⃗，其中 k = (n⃗ · d⃗) / |n⃗|²。展开：|d⃗ − 2k · n⃗|² = |d⃗|² − 4k · (n⃗ · d⃗) + 4k² · |n⃗|²。由于 n⃗ · d⃗ = k · |n⃗|²，后两项互相抵消。所以图形与它的像全等，就像镜中的你和你本人形状、大小相同。

**不动点。** 由 p⃗ = 2 · f⃗ − p⃗ 得 p⃗ = f⃗：当且仅当 P = F 时，点保持不动。点对称只有 Z，关于轴的对称是整条直线，关于平面的对称是整个平面。`,
    en: `**The midpoint idea.** F is to be the midpoint of P and P'. Then f⃗ = ½ (p⃗ + p⃗'). Solving for p⃗' gives p⃗' = 2 · f⃗ − p⃗. In other words: walk from P to F and then the same distance again.

**Where is F?** In a point reflection F = Z, nothing to calculate. For a [[gerade_v|line]] or a plane, F should be the point where the perpendicular from P meets it **at a right angle**. For the x₃-axis F has the form (0 | 0 | t). The vector from F to P is (p₁ | p₂ | p₃ − t). It is perpendicular to the axis direction (0 | 0 | 1) when the [[skalarprodukt]] p₃ − t equals 0, so t = p₃. Hence 2 · f⃗ − p⃗ = (−p₁ | −p₂ | p₃).

**Plane.** The perpendicular line runs in the direction of the [[normalenvektor]] n⃗: x⃗ = p⃗ + s · n⃗. Put it into n⃗ · x⃗ = 6 and you get n⃗ · p⃗ + s · |n⃗|² = 6. Hence s = −(n⃗ · p⃗ − 6) / |n⃗|². With s you reach F, with 2s you reach P'.

**Why is it a true reflection?** Reflecting twice takes you back. For P' we have n⃗ · p⃗' − 6 = (n⃗ · p⃗ − 6) + 2s · 9. With n⃗ · p⃗ − 6 = −9s this becomes 9s. So the parameter of P' is −s. The second image is therefore p⃗' − 2s · n⃗ = p⃗, the starting point.

**Distances are preserved.** Let d⃗ be the vector joining two points. A point reflection turns it into −d⃗, the x₃-axis into (−d₁ | −d₂ | d₃). Both have the same length as d⃗. The plane turns it into d⃗ − 2k · n⃗ with k = (n⃗ · d⃗) / |n⃗|². Multiply out: |d⃗ − 2k · n⃗|² = |d⃗|² − 4k · (n⃗ · d⃗) + 4k² · |n⃗|². Since n⃗ · d⃗ = k · |n⃗|², the last two terms cancel. So a figure and its image are congruent, just as your mirror image matches you in shape and size.

**Fixed points.** From p⃗ = 2 · f⃗ − p⃗ follows p⃗ = f⃗: a point stays put exactly when P = F. For a point reflection that is only Z, for the axis the whole line, and for the plane the whole plane.`
  },
  formula: {
    intro: {
      de: 'Eine Regel für alle drei Fälle und die Rechnung für die Ebene:',
      zh: '三种情况通用的规则，以及平面情形的计算：',
      en: 'One rule for all three cases, and the calculation for the plane:'
    },
    eq: 'p⃗\' = 2 · f⃗ − p⃗    s = −(n⃗ · p⃗ − c) / |n⃗|²    f⃗ = p⃗ + s · n⃗    p⃗\' = p⃗ + 2s · n⃗',
    read: {
      de: 'p Strich ist zwei mal f minus p. Für die Ebene: Man rechnet n mal p minus c, teilt durch den Betrag von n zum Quadrat und dreht das Vorzeichen um, das ist s. Bis zum Fußpunkt geht man s mal n, bis zum Bild doppelt so weit.',
      zh: 'p 撇等于两倍的 f 减 p。对平面：s 等于负的（n 点乘 p 减 c）除以 n 的模的平方。到垂足走 s 倍的 n，到像点走两倍。',
      en: 'p prime equals two f minus p. For the plane: s is the negative of the quantity n dot p minus c, divided by the magnitude of n squared. Go s times n to reach the foot, twice as far to reach the image.'
    },
    symbols: [
      ['p⃗, p⃗\'', { de: 'Ortsvektoren von Punkt und Bildpunkt', zh: '原点与像点的位置向量', en: 'position vectors of the point and its image' }],
      ['f⃗', { de: 'Ortsvektor des Mittelpunkts (Zentrum Z oder Lotfußpunkt F)', zh: '中点的位置向量（中心 Z 或垂足 F）', en: 'position vector of the midpoint (centre Z or foot F)' }],
      ['n⃗, c', { de: 'Normalenvektor und rechte Seite der Ebenengleichung n⃗ · x⃗ = c', zh: '法向量与平面方程 n⃗ · x⃗ = c 的右端', en: 'normal vector and right-hand side of the plane equation n⃗ · x⃗ = c' }],
      ['s', { de: 'Parameter auf der Lotgeraden; Abstand von P zu E: |s| · |n⃗|', zh: '垂线上的参数；P 到 E 的距离：|s| · |n⃗|', en: 'parameter on the perpendicular line; distance from P to E: |s| · |n⃗|' }]
    ],
    example: {
      de: `E: x₁ + 2x₂ + 2x₃ = 6, also n⃗ = (1 | 2 | 2), |n⃗|² = 1 + 4 + 4 = 9, P(3 | 3 | 3).

n⃗ · p⃗ = 3 + 6 + 6 = 15, also s = −(15 − 6) / 9 = −1.

f⃗ = (3 | 3 | 3) − (1 | 2 | 2) = (2 | 1 | 1) und p⃗' = (3 | 3 | 3) − 2 · (1 | 2 | 2) = (1 | −1 | −1).

Probe: n⃗ · f⃗ = 2 + 2 + 2 = 6, F liegt auf E. Der Abstand ist |−1| · 3 = 3.`,
      zh: `E：x₁ + 2x₂ + 2x₃ = 6，所以 n⃗ = (1 | 2 | 2)，|n⃗|² = 1 + 4 + 4 = 9，P(3 | 3 | 3)。

n⃗ · p⃗ = 3 + 6 + 6 = 15，于是 s = −(15 − 6) / 9 = −1。

f⃗ = (3 | 3 | 3) − (1 | 2 | 2) = (2 | 1 | 1)，p⃗' = (3 | 3 | 3) − 2 · (1 | 2 | 2) = (1 | −1 | −1)。

验算：n⃗ · f⃗ = 2 + 2 + 2 = 6，F 在 E 上。距离是 |−1| · 3 = 3。`,
      en: `E: x₁ + 2x₂ + 2x₃ = 6, so n⃗ = (1 | 2 | 2), |n⃗|² = 1 + 4 + 4 = 9, P(3 | 3 | 3).

n⃗ · p⃗ = 3 + 6 + 6 = 15, so s = −(15 − 6) / 9 = −1.

f⃗ = (3 | 3 | 3) − (1 | 2 | 2) = (2 | 1 | 1) and p⃗' = (3 | 3 | 3) − 2 · (1 | 2 | 2) = (1 | −1 | −1).

Check: n⃗ · f⃗ = 2 + 2 + 2 = 6, so F lies in E. The distance is |−1| · 3 = 3.`
    },
    deeper: {
      de: `**Spiegelung an einer beliebigen Geraden** g: x⃗ = a⃗ + t · u⃗. Der Lotfußpunkt F liegt auf g, und f⃗ − p⃗ steht senkrecht auf u⃗. Das führt zu t = u⃗ · (p⃗ − a⃗) / |u⃗|².

Beispiel: a⃗ = o⃗, u⃗ = (1 | 1 | 0), P(3 | 1 | 2). Dann ist t = 4 / 2 = 2, F(2 | 2 | 0) und p⃗' = 2 · f⃗ − p⃗ = (1 | 3 | −2).`,
      zh: `**关于任意直线的对称**，直线 g：x⃗ = a⃗ + t · u⃗。垂足 F 在 g 上，且 f⃗ − p⃗ 垂直于 u⃗，由此得 t = u⃗ · (p⃗ − a⃗) / |u⃗|²。

例子：a⃗ = o⃗，u⃗ = (1 | 1 | 0)，P(3 | 1 | 2)。则 t = 4 / 2 = 2，F(2 | 2 | 0)，p⃗' = 2 · f⃗ − p⃗ = (1 | 3 | −2)。`,
      en: `**Reflection in any line** g: x⃗ = a⃗ + t · u⃗. The foot F lies on g, and f⃗ − p⃗ is perpendicular to u⃗. This leads to t = u⃗ · (p⃗ − a⃗) / |u⃗|².

Example: a⃗ = o⃗, u⃗ = (1 | 1 | 0), P(3 | 1 | 2). Then t = 4 / 2 = 2, F(2 | 2 | 0) and p⃗' = 2 · f⃗ − p⃗ = (1 | 3 | −2).`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Lotfußpunkt F ist schon der Bildpunkt.“', zh: '“垂足 F 就是像点。”', en: '"The foot F is already the image."' },
      fix: {
        de: 'F liegt erst auf halbem Weg. Bei P(3 | 3 | 3) ist F = (2 | 1 | 1), das Bild aber (1 | −1 | −1). Vom Fußpunkt aus musst du noch einmal so weit gehen.',
        zh: 'F 只在半路上。对 P(3 | 3 | 3)，F = (2 | 1 | 1)，而像点是 (1 | −1 | −1)。从垂足出发还要再走同样远。',
        en: 'F is only halfway. For P(3 | 3 | 3), F = (2 | 1 | 1), but the image is (1 | −1 | −1). From the foot you have to go the same distance once more.'
      }
    },
    {
      claim: { de: '„Wie in der Ebene ist die Punktspiegelung auch im Raum eine Drehung um 180°.“', zh: '“和平面上一样，空间中的点对称也是旋转 180°。”', en: '"As in the plane, a point reflection in space is also a rotation by 180°."' },
      fix: {
        de: 'Im Raum ist die Spiegelung an einer **Achse** eine Drehung um 180°, die Punktspiegelung dagegen nicht. Die Punktspiegelung lässt nur Z fest, eine Drehung eine ganze Achse. Außerdem macht die Punktspiegelung aus einer linken Hand eine rechte, was keine Drehung kann.',
        zh: '在空间中，关于**轴**的对称是旋转 180°，点对称则不是。点对称只让 Z 不动，旋转却让整条轴不动。而且点对称会把左手变成右手，任何旋转都做不到。',
        en: 'In space, reflection in an **axis** is a rotation by 180°, but point reflection is not. Point reflection fixes only Z, a rotation fixes a whole axis. Also, point reflection turns a left hand into a right hand, which no rotation can do.'
      }
    },
    {
      claim: { de: '„Der Abstand von P zur Ebene ist |s|.“', zh: '“P 到平面的距离就是 |s|。”', en: '"The distance from P to the plane is |s|."' },
      fix: {
        de: 's zählt, wie oft du n⃗ abträgst. Die Länge eines Schritts ist |n⃗|. Also ist der Abstand |s| · |n⃗|. Für P(3 | 3 | 3) sind es 1 · 3 = 3 und nicht 1.',
        zh: 's 表示走了几个 n⃗。每一步的长度是 |n⃗|，所以距离是 |s| · |n⃗|。对 P(3 | 3 | 3) 是 1 · 3 = 3，而不是 1。',
        en: 's counts how many times you lay off n⃗. One step has length |n⃗|. So the distance is |s| · |n⃗|. For P(3 | 3 | 3) it is 1 · 3 = 3, not 1.'
      }
    },
    {
      claim: { de: '„Bei jeder Ebenenspiegelung wechselt nur eine Koordinate das Vorzeichen.“', zh: '“任何关于平面的对称都只改变一个坐标的符号。”', en: '"In every plane reflection only one coordinate changes sign."' },
      fix: {
        de: 'Das gilt nur für die Koordinatenebenen wie x₃ = 0. Bei einer schrägen Ebene wie E ändern sich im Allgemeinen alle Koordinaten: (3 | 3 | 3) wird zu (1 | −1 | −1).',
        zh: '只有关于坐标平面（如 x₃ = 0）时才这样。对 E 这样的斜平面，一般所有坐标都会变：(3 | 3 | 3) 变成 (1 | −1 | −1)。',
        en: 'That holds only for coordinate planes such as x₃ = 0. For a slanted plane like E, in general all coordinates change: (3 | 3 | 3) becomes (1 | −1 | −1).'
      }
    }
  ],
  life: {
    de: `**Der ebene Spiegel:** Dein Spiegelbild liegt scheinbar so weit hinter der Spiegelfläche, wie du davor stehst. Geometrisch ist es eine Ebenenspiegelung. Darum wird aus deiner linken Hand im Bild eine rechte.

**Symmetrie:** Ein Würfel wird durch eine Punktspiegelung an seinem Mittelpunkt auf sich selbst abgebildet. Er hat auch Symmetrieebenen und Achsen, um die eine Drehung um 180° ihn wieder deckt. Chemiker untersuchen solche Symmetrien bei Molekülen und Kristallen.

**Computergrafik:** Für Spiegelungen auf einer ebenen Wasserfläche kann ein Programm die Szene an dieser Ebene spiegeln und dann noch einmal zeichnen.

In der nächsten Lektion **„Kugelgleichung und Tangentialebene“** brauchst du Abstände, Normalenvektoren und Ebenengleichungen wieder.`,
    zh: `**平面镜：** 你的像看起来位于镜面后方，距离与你在镜前的距离相同。从几何上看这就是关于平面的对称。所以镜中你的左手成了右手。

**对称性：** 立方体关于它的中心作点对称，会与自身重合。它还有对称面，以及旋转 180° 后能与自身重合的轴。化学家研究分子和晶体的这类对称性。

**计算机图形学：** 为了画出平静水面上的倒影，程序可以把场景关于水面这个平面作对称，再画一遍。

下一课**“球面方程与切平面”**中，你会再次用到距离、法向量和平面方程。`,
    en: `**The plane mirror:** your image appears as far behind the mirror surface as you stand in front of it. Geometrically this is a reflection in a plane. That is why your left hand becomes a right hand in the image.

**Symmetry:** a cube is mapped onto itself by a point reflection in its centre. It also has planes of symmetry and axes about which a turn of 180° makes it coincide with itself. Chemists study such symmetries in molecules and crystals.

**Computer graphics:** to draw reflections on a flat water surface, a program can reflect the scene in that plane and draw it once more.

In the next lesson, **"Sphere equation and tangent plane"**, you will need distances, normal vectors and plane equations again.`
  },
  quiz: [
    {
      q: { de: 'P(4 | 1 | −2) wird an der x₃-Achse gespiegelt. Wie lautet P\'?', zh: 'P(4 | 1 | −2) 关于 x₃ 轴对称。P\' 是什么？', en: 'P(4 | 1 | −2) is reflected in the x₃-axis. What is P\'?' },
      options: [
        { de: '(−4 | −1 | −2)', zh: '(−4 | −1 | −2)', en: '(−4 | −1 | −2)' },
        { de: '(4 | 1 | 2)', zh: '(4 | 1 | 2)', en: '(4 | 1 | 2)' },
        { de: '(−4 | −1 | 2)', zh: '(−4 | −1 | 2)', en: '(−4 | −1 | 2)' },
        { de: '(0 | 0 | −2)', zh: '(0 | 0 | −2)', en: '(0 | 0 | −2)' }
      ],
      answer: 0,
      explain: { de: 'Die ersten beiden Koordinaten wechseln das Vorzeichen, die dritte bleibt. (0 | 0 | −2) wäre nur der Lotfußpunkt.', zh: '前两个坐标变号，第三个不变。(0 | 0 | −2) 只是垂足。', en: 'The first two coordinates change sign, the third stays. (0 | 0 | −2) would only be the foot.' }
    },
    {
      q: { de: 'P(1 | 1 | 1) wird an der Ebene x₁ + x₂ + x₃ = 0 gespiegelt. Wie lautet P\'?', zh: 'P(1 | 1 | 1) 关于平面 x₁ + x₂ + x₃ = 0 对称。P\' 是什么？', en: 'P(1 | 1 | 1) is reflected in the plane x₁ + x₂ + x₃ = 0. What is P\'?' },
      options: [
        { de: '(−1 | −1 | −1)', zh: '(−1 | −1 | −1)', en: '(−1 | −1 | −1)' },
        { de: '(0 | 0 | 0)', zh: '(0 | 0 | 0)', en: '(0 | 0 | 0)' },
        { de: '(1 | 1 | −1)', zh: '(1 | 1 | −1)', en: '(1 | 1 | −1)' }
      ],
      answer: 0,
      explain: { de: 'n⃗ = (1 | 1 | 1), s = −3 / 3 = −1. Der Lotfußpunkt ist (0 | 0 | 0), das Bild liegt bei p⃗ − 2n⃗ = (−1 | −1 | −1).', zh: 'n⃗ = (1 | 1 | 1)，s = −3 / 3 = −1。垂足是 (0 | 0 | 0)，像点是 p⃗ − 2n⃗ = (−1 | −1 | −1)。', en: 'n⃗ = (1 | 1 | 1), s = −3 / 3 = −1. The foot is (0 | 0 | 0), the image is p⃗ − 2n⃗ = (−1 | −1 | −1).' }
    },
    {
      q: { de: 'Welche Spiegelung im Raum ist dasselbe wie eine Drehung um 180°?', zh: '空间中的哪种对称变换等同于旋转 180°？', en: 'Which reflection in space is the same as a rotation by 180°?' },
      options: [
        { de: 'Die Spiegelung an einer Geraden', zh: '关于直线的对称', en: 'Reflection in a line' },
        { de: 'Die Spiegelung an einer Ebene', zh: '关于平面的对称', en: 'Reflection in a plane' },
        { de: 'Die Spiegelung an einem Punkt', zh: '关于点的对称', en: 'Reflection in a point' }
      ],
      answer: 0,
      explain: { de: 'Die Gerade ist die Drehachse. Ebenen- und Punktspiegelung vertauschen links und rechts, das kann keine Drehung.', zh: '这条直线就是旋转轴。关于平面和关于点的对称会交换左右，旋转做不到。', en: 'The line is the axis of rotation. Plane and point reflections swap left and right, which no rotation can do.' }
    }
  ],
  ledger: [
    { v: -1, calc: () => 2 * 1 - 3, note: 'point image of (3|2|1), x1' },
    { v: -2, calc: () => -[2, 1, 3][0], note: 'line image x1 of (2|1|3)' },
    { v: -1, calc: () => 2 * 1 - 3, note: "point image of (2|1|3), x3" },
    { v: 2, calc: () => 3 - 1 * 1, note: 'foot F x1 of (3|3|3)' },
    { v: 15, calc: () => 3 + 2 * 3 + 2 * 3, note: 'n·p for (3|3|3)' },
    { v: 6, calc: () => 2 + 0 + 2 * 2, note: 'n·p for (2|0|2)' },
    { v: 9, calc: () => 1 + 4 + 4, note: '|n|^2' },
    { v: 3, calc: () => Math.abs(15 - 6) / 3, note: 'distance of (3|3|3)' },
    { v: -1, calc: () => -(15 - 6) / 9, note: 's' },
    { v: 1, calc: () => 3 - 2 * 1, note: "P' x1" },
    { v: 2, calc: () => 4 / 2, note: 'deeper: t' }
  ]
});
