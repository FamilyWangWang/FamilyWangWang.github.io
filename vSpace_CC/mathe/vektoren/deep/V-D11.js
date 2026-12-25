/* V-D11 · Wissen: Kugelgleichung und Tangentialebene / 球面方程与切平面 / Sphere equation and tangent plane */
Lab.deep({
  id: 'V-D11',
  lead: {
    de: 'Eine [[kugel]] enthält genau die Punkte, die von ihrem Mittelpunkt M den Abstand r haben. Mit dem [[skalarprodukt]] wird daraus **eine Gleichung**, mit der du Punkte prüfen, die [[tangentialebene]] in einem Kugelpunkt aufstellen und Schnitte mit Ebenen berechnen kannst.',
    zh: '[[kugel|球面]]由所有到球心 M 的距离等于 r 的点组成。用[[skalarprodukt]]可以把它写成**一个方程**，用它能判断点的位置、写出球面上一点处的[[tangentialebene]]，还能计算球与平面的截面。',
    en: 'A [[kugel]] (sphere) consists of exactly the points at distance r from its centre M. With the [[skalarprodukt]] this becomes **one equation** that lets you test points, set up the [[tangentialebene]] at a point of the sphere and calculate cuts with planes.'
  },
  seen: {
    de: `Im Labor lag die Kugel K mit dem Mittelpunkt M(0 | 0 | 2) und dem Radius r = 3. Zuerst hast du Q(3 | 0 | 2) gesehen: (q⃗ − m⃗)² = 9, der Punkt liegt auf der Kugel. Dann hast du selbst Kugelpunkte ohne eine Koordinate 0 gesucht, zum Beispiel (1 | 2 | 4) oder (2 | 2 | 1). Die Farbe von Q zeigte die Lage: grün auf der Kugel, blau innen, rot außen.

<table><tr><th>Q</th><th>(q⃗ − m⃗)²</th><th>Lage</th></tr><tr><td>(3 | 0 | 2)</td><td>9 + 0 + 0 = 9</td><td>auf K</td></tr><tr><td>(1 | 2 | 4)</td><td>1 + 4 + 4 = 9</td><td>auf K</td></tr><tr><td>(2 | 2 | 1)</td><td>4 + 4 + 1 = 9</td><td>auf K</td></tr><tr><td>(2 | 2 | 4)</td><td>4 + 4 + 4 = 12</td><td>außerhalb</td></tr></table>

Ob Q(2 | 2 | 4) innen, auf oder außerhalb liegt, hast du zuerst vorhergesagt und dann im Labor nachgeprüft.

Danach kam die Tangentialebene, die orange Fläche. In Q(−1 | 2 | 4) lautet sie −x₁ + 2x₂ + 2x₃ = 13. Du hast Q dann nach (2 | 1 | 0) geschoben und dort 2x₁ + x₂ − 2x₃ = 5 erhalten.

Zum Schluss hat die waagerechte Ebene x₃ = k die Kugel geschnitten. Auch hier hast du für x₃ = 4 erst vorhergesagt und dann nachgeprüft. Bei k = 4 entstand ein violetter Kreis mit dem Radius ρ ≈ 2,24. Bei k = 5 oder k = −1 blieb nur noch ein einziger Punkt: Die Ebene berührt die Kugel.`,
    zh: `实验室里的球 K 球心为 M(0 | 0 | 2)，半径 r = 3。一开始你看到 Q(3 | 0 | 2)：(q⃗ − m⃗)² = 9，这个点在球面上。接着你自己寻找没有坐标为 0 的球面点，例如 (1 | 2 | 4) 或 (2 | 2 | 1)。Q 的颜色表示位置：绿色在球面上，蓝色在球内，红色在球外。

<table><tr><th>Q</th><th>(q⃗ − m⃗)²</th><th>位置</th></tr><tr><td>(3 | 0 | 2)</td><td>9 + 0 + 0 = 9</td><td>在 K 上</td></tr><tr><td>(1 | 2 | 4)</td><td>1 + 4 + 4 = 9</td><td>在 K 上</td></tr><tr><td>(2 | 2 | 1)</td><td>4 + 4 + 1 = 9</td><td>在 K 上</td></tr><tr><td>(2 | 2 | 4)</td><td>4 + 4 + 4 = 12</td><td>在球外</td></tr></table>

对于 Q(2 | 2 | 4) 在球内、球面上还是球外，你先做了预测，再在实验室里检验。

然后是切平面，即橙色的面。在 Q(−1 | 2 | 4) 处，它是 −x₁ + 2x₂ + 2x₃ = 13。之后你把 Q 移到 (2 | 1 | 0)，在那里得到 2x₁ + x₂ − 2x₃ = 5。

最后，水平平面 x₃ = k 去截这个球。对 x₃ = 4 的截面，你同样先预测、再检验。k = 4 时出现一个紫色的圆，半径 ρ ≈ 2.24。k = 5 或 k = −1 时只剩下一个点：平面与球相切。`,
    en: `In the lab the sphere K had the centre M(0 | 0 | 2) and the radius r = 3. First you saw Q(3 | 0 | 2): (q⃗ − m⃗)² = 9, so the point lies on the sphere. Then you looked for sphere points with no coordinate equal to 0 yourself, for example (1 | 2 | 4) or (2 | 2 | 1). The colour of Q showed its position: green on the sphere, blue inside, red outside.

<table><tr><th>Q</th><th>(q⃗ − m⃗)²</th><th>position</th></tr><tr><td>(3 | 0 | 2)</td><td>9 + 0 + 0 = 9</td><td>on K</td></tr><tr><td>(1 | 2 | 4)</td><td>1 + 4 + 4 = 9</td><td>on K</td></tr><tr><td>(2 | 2 | 1)</td><td>4 + 4 + 1 = 9</td><td>on K</td></tr><tr><td>(2 | 2 | 4)</td><td>4 + 4 + 4 = 12</td><td>outside</td></tr></table>

Whether Q(2 | 2 | 4) lies inside, on or outside, you first predicted and then checked in the lab.

Next came the tangent plane, the orange surface. At Q(−1 | 2 | 4) it reads −x₁ + 2x₂ + 2x₃ = 13. You then moved Q to (2 | 1 | 0) and got 2x₁ + x₂ − 2x₃ = 5 there.

Finally the horizontal plane x₃ = k cut the sphere. Here too you first made a prediction for x₃ = 4 and then checked it. At k = 4 a purple circle with radius ρ ≈ 2.24 appeared. At k = 5 or k = −1 only a single point was left: the plane touches the sphere.`
  },
  why: {
    de: `**Warum diese Gleichung?** Der Abstand zweier Punkte im Raum ist die Länge des Verbindungsvektors. Gehst du von M nach X, so läufst du x₁ − m₁, x₂ − m₂ und x₃ − m₃ in drei Richtungen, die senkrecht aufeinander stehen. Zweimal der Satz des Pythagoras ergibt die Summe der drei Quadrate. Sie muss r² sein. Weil Abstände nie negativ sind, verliert man beim Quadrieren nichts und vermeidet die Wurzel. Ist die Summe kleiner als r², liegt der Punkt näher an M als r, also innen; ist sie größer, liegt er außen.

**Warum steht die Tangentialebene senkrecht zum Radius?** Sei B ein Kugelpunkt und E die Ebene durch B, die senkrecht auf MB steht. Für jeden Punkt X in E gilt (b⃗ − m⃗) · (x⃗ − b⃗) = 0, die Strecken MB und BX bilden also einen rechten Winkel. Nach Pythagoras ist dann

|MX|² = r² + |BX|².

Für X ≠ B ist |MX| größer als r: X liegt außerhalb der Kugel. Also hat E mit der Kugel **nur** den Punkt B gemeinsam. Stell dir einen Ball auf einem ebenen Tisch vor: Er berührt ihn (ideal, ohne Eindellen) in einem Punkt, und der Radius dorthin zeigt senkrecht nach unten.

**Woher kommt die Formel?** Zerlege x⃗ − m⃗ = (x⃗ − b⃗) + (b⃗ − m⃗). Für jeden Punkt X in E ist dann

(b⃗ − m⃗) · (x⃗ − m⃗) = (b⃗ − m⃗) · (x⃗ − b⃗) + (b⃗ − m⃗)² = 0 + r².

**Warum ist der Schnitt ein Kreis?** Sei F der Fußpunkt des Lotes von M auf die Ebene, und d = |MF|. Für jeden Punkt X der Ebene steht MF senkrecht auf FX, also |MX|² = d² + |FX|². X liegt genau dann auf der Kugel, wenn |FX|² = r² − d² ist. Alle diese Punkte haben von F denselben Abstand ρ = √(r² − d²): Für d < r ist das ein Kreis mit Mittelpunkt F. Ist d = r, bleibt nur F selbst. Ist d > r, wäre |FX|² negativ, also gibt es keinen gemeinsamen Punkt.`,
    zh: `**为什么是这个方程？** 空间中两点的距离是连接向量的长度。从 M 走到 X，要沿三个两两垂直的方向分别走 x₁ − m₁、x₂ − m₂ 和 x₃ − m₃。两次使用勾股定理，就得到三个平方之和，它必须等于 r²。距离不会是负数，所以两边平方不会丢失信息，还能去掉根号。若这个和小于 r²，点到 M 的距离小于 r，即在球内；若大于 r²，点在球外。

**为什么切平面垂直于半径？** 设 B 是球面上一点，E 是过 B 且垂直于 MB 的平面。对 E 中每一点 X 都有 (b⃗ − m⃗) · (x⃗ − b⃗) = 0，即线段 MB 与 BX 成直角。由勾股定理得

|MX|² = r² + |BX|²。

当 X ≠ B 时 |MX| 大于 r，X 在球外。所以 E 与球**只**有公共点 B。想象平桌面上的一个球：（理想情况下，球不变形）它只在一点接触桌面，指向该点的半径竖直向下。

**公式从哪里来？** 把 x⃗ − m⃗ 拆成 (x⃗ − b⃗) + (b⃗ − m⃗)，那么对 E 中的每一点 X 有

(b⃗ − m⃗) · (x⃗ − m⃗) = (b⃗ − m⃗) · (x⃗ − b⃗) + (b⃗ − m⃗)² = 0 + r²。

**为什么截面是圆？** 设 F 是 M 到平面的垂足，d = |MF|。平面上任一点 X 都满足 MF 垂直于 FX，所以 |MX|² = d² + |FX|²。X 在球面上，当且仅当 |FX|² = r² − d²。这些点到 F 的距离都等于同一个 ρ = √(r² − d²)：当 d < r 时，这是以 F 为圆心的圆。若 d = r，只剩下 F 本身。若 d > r，|FX|² 就得是负数，所以没有公共点。`,
    en: `**Why this equation?** The distance between two points in space is the length of the connecting vector. Going from M to X you walk x₁ − m₁, x₂ − m₂ and x₃ − m₃ in three directions that are perpendicular to each other. Using Pythagoras twice gives the sum of the three squares, and it must be r². Distances are never negative, so squaring loses nothing and avoids the square root. If the sum is smaller than r², the point is closer to M than r, so inside; if it is larger, it is outside.

**Why is the tangent plane perpendicular to the radius?** Let B be a point of the sphere and E the plane through B perpendicular to MB. For every point X of E, (b⃗ − m⃗) · (x⃗ − b⃗) = 0, so the segments MB and BX form a right angle. By Pythagoras

|MX|² = r² + |BX|².

For X ≠ B, |MX| is larger than r: X lies outside the sphere. So E has **only** the point B in common with the sphere. Picture a ball on a flat table: it touches it (ideally, without denting) at one point, and the radius to that point points straight down.

**Where does the formula come from?** Split x⃗ − m⃗ = (x⃗ − b⃗) + (b⃗ − m⃗). Then for every point X of E

(b⃗ − m⃗) · (x⃗ − m⃗) = (b⃗ − m⃗) · (x⃗ − b⃗) + (b⃗ − m⃗)² = 0 + r².

**Why is the cut a circle?** Let F be the foot of the perpendicular from M on the plane, and d = |MF|. For every point X of the plane MF is perpendicular to FX, so |MX|² = d² + |FX|². X lies on the sphere exactly when |FX|² = r² − d². All these points have the same distance ρ = √(r² − d²) from F: for d < r this is a circle with centre F. If d = r, only F itself remains. If d > r, |FX|² would have to be negative, so there is no common point.`
  },
  formula: {
    intro: {
      de: 'Drei Formeln tragen die ganze Lektion: die Gleichung der Kugel, die Tangentialebene in einem Kugelpunkt B und der Radius ρ des Schnittkreises.',
      zh: '整节课靠三个公式：球面方程、球面上点 B 处的切平面，以及截面圆的半径 ρ。',
      en: 'Three formulas carry the whole lesson: the equation of the sphere, the tangent plane at a point B of the sphere, and the radius ρ of the cut circle.'
    },
    eq: '(x⃗ − m⃗)² = r²    (b⃗ − m⃗) · (x⃗ − m⃗) = r²    ρ = √(r² − d²)',
    read: {
      de: 'x minus m im Quadrat gleich r Quadrat. b minus m mal x minus m gleich r Quadrat. Rho ist die Wurzel aus r Quadrat minus d Quadrat.',
      zh: 'x 减 m 的平方等于 r 的平方。b 减 m 点乘 x 减 m 等于 r 的平方。ρ 等于 r 平方减 d 平方的算术平方根。',
      en: 'x minus m squared equals r squared. b minus m dot x minus m equals r squared. Rho is the square root of r squared minus d squared.'
    },
    symbols: [
      ['x⃗, m⃗, b⃗', { de: 'Ortsvektoren eines beliebigen Punktes X, des Mittelpunktes M und des Berührpunktes B', zh: '任意点 X、球心 M 和切点 B 的位置向量', en: 'position vectors of an arbitrary point X, the centre M and the point of contact B' }],
      ['r', { de: 'Radius der Kugel (Längeneinheiten)', zh: '球的半径（长度单位）', en: 'radius of the sphere (units of length)' }],
      ['d', { de: 'Abstand des Mittelpunktes von der Schnittebene (nicht negativ)', zh: '球心到截平面的距离（非负）', en: 'distance from the centre to the cutting plane (not negative)' }],
      ['ρ', { de: 'Radius des Schnittkreises, für d < r', zh: '截面圆的半径（d < r 时）', en: 'radius of the cut circle, for d < r' }]
    ],
    example: {
      de: `**Tangentialebene in B(2 | 1 | 0):** B liegt auf K, denn 4 + 1 + (0 − 2)² = 9. Es ist b⃗ − m⃗ = (2 | 1 | −2), also 2x₁ + x₂ − 2 · (x₃ − 2) = 9, ausmultipliziert 2x₁ + x₂ − 2x₃ = 5. Probe mit B: 4 + 1 − 0 = 5.

**Schnitt mit x₃ = 4:** d = 4 − 2 = 2, also ρ = √(9 − 4) = √5 ≈ 2,24, Mittelpunkt (0 | 0 | 4).`,
      zh: `**B(2 | 1 | 0) 处的切平面：** B 在 K 上，因为 4 + 1 + (0 − 2)² = 9。b⃗ − m⃗ = (2 | 1 | −2)，所以 2x₁ + x₂ − 2 · (x₃ − 2) = 9，展开得 2x₁ + x₂ − 2x₃ = 5。代入 B 验证：4 + 1 − 0 = 5。

**与 x₃ = 4 的截面：** d = 4 − 2 = 2，所以 ρ = √(9 − 4) = √5 ≈ 2.24，圆心是 (0 | 0 | 4)。`,
      en: `**Tangent plane at B(2 | 1 | 0):** B lies on K, since 4 + 1 + (0 − 2)² = 9. b⃗ − m⃗ = (2 | 1 | −2), so 2x₁ + x₂ − 2 · (x₃ − 2) = 9, expanded 2x₁ + x₂ − 2x₃ = 5. Check with B: 4 + 1 − 0 = 5.

**Cut with x₃ = 4:** d = 4 − 2 = 2, so ρ = √(9 − 4) = √5 ≈ 2.24, centre (0 | 0 | 4).`
    },
    deeper: {
      de: 'Für eine beliebige Ebene n⃗ · x⃗ = c ist der Abstand von M gleich d = |n⃗ · m⃗ − c| / |n⃗|. Nimm 2x₁ + x₂ − 2x₃ = 5: n⃗ · m⃗ = −4 und |n⃗| = 3, also d = |−4 − 5| / 3 = 3 = r. Die Ebene berührt die Kugel, wie es sein muss. So prüfst du jede Ebene mit einer einzigen Rechnung.',
      zh: '对任意平面 n⃗ · x⃗ = c，M 到它的距离是 d = |n⃗ · m⃗ − c| / |n⃗|。取 2x₁ + x₂ − 2x₃ = 5：n⃗ · m⃗ = −4，|n⃗| = 3，所以 d = |−4 − 5| / 3 = 3 = r。平面与球相切，正该如此。这样一次计算就能判断任何平面。',
      en: 'For any plane n⃗ · x⃗ = c the distance from M is d = |n⃗ · m⃗ − c| / |n⃗|. Take 2x₁ + x₂ − 2x₃ = 5: n⃗ · m⃗ = −4 and |n⃗| = 3, so d = |−4 − 5| / 3 = 3 = r. The plane touches the sphere, as it must. One calculation tests any plane.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zur Kugel mit M(0 | 0 | 2) und r = 3 gehört x₁² + x₂² + (x₃ + 2)² = 3.“', zh: '“球心 M(0 | 0 | 2)、r = 3 的球面方程是 x₁² + x₂² + (x₃ + 2)² = 3。”', en: '"The sphere with M(0 | 0 | 2) and r = 3 has x₁² + x₂² + (x₃ + 2)² = 3."' },
      fix: {
        de: 'Es wird **x⃗ − m⃗** gebildet, also (x₃ − 2)², und rechts steht r² = 9. Die falsche Gleichung beschreibt eine Kugel um (0 | 0 | −2) mit dem Radius √3.',
        zh: '应该用 **x⃗ − m⃗**，即 (x₃ − 2)²，右边是 r² = 9。错误的方程描述的是球心 (0 | 0 | −2)、半径 √3 的球。',
        en: 'You form **x⃗ − m⃗**, so (x₃ − 2)², and the right side is r² = 9. The wrong equation describes a sphere around (0 | 0 | −2) with radius √3.'
      }
    },
    {
      claim: { de: '„(q⃗ − m⃗)² = 12 heißt: Q ist 12 Einheiten von M entfernt.“', zh: '“(q⃗ − m⃗)² = 12 表示 Q 到 M 的距离是 12。”', en: '"(q⃗ − m⃗)² = 12 means Q is 12 units from M."' },
      fix: {
        de: 'Das Quadrat ist das **Quadrat** des Abstands. Der Abstand ist √12 ≈ 3,46. Verglichen wird 12 mit r² = 9 oder 3,46 mit r = 3.',
        zh: '这个平方是距离的**平方**。距离是 √12 ≈ 3.46。比较时用 12 对 r² = 9，或用 3.46 对 r = 3。',
        en: 'The square is the **square** of the distance. The distance is √12 ≈ 3.46. Compare 12 with r² = 9, or 3.46 with r = 3.'
      }
    },
    {
      claim: { de: '„Die Tangentialebene ist (b⃗ − m⃗) · x⃗ = r².“', zh: '“切平面是 (b⃗ − m⃗) · x⃗ = r²。”', en: '"The tangent plane is (b⃗ − m⃗) · x⃗ = r²."' },
      fix: {
        de: 'Auch bei x⃗ muss man m⃗ abziehen. Für B(−1 | 2 | 4) gäbe die falsche Formel −x₁ + 2x₂ + 2x₃ = 9, aber B selbst liefert 13. Ist M der Ursprung, stimmt die kurze Form immer; sonst fehlt rechts im Allgemeinen der Summand (b⃗ − m⃗) · m⃗.',
        zh: 'x⃗ 也要减去 m⃗。对 B(−1 | 2 | 4)，错误公式给出 −x₁ + 2x₂ + 2x₃ = 9，但代入 B 得到的是 13。当 M 是原点时，简写形式总是正确的；否则右边一般还缺少一项 (b⃗ − m⃗) · m⃗。',
        en: 'You must subtract m⃗ from x⃗ as well. For B(−1 | 2 | 4) the wrong formula would give −x₁ + 2x₂ + 2x₃ = 9, but B itself gives 13. If M is the origin, the short form is always right; otherwise the right side is in general missing the term (b⃗ − m⃗) · m⃗.'
      }
    },
    {
      claim: { de: '„Jeder Schnittkreis hat den Radius r.“', zh: '“每个截面圆的半径都是 r。”', en: '"Every cut circle has radius r."' },
      fix: {
        de: 'Den Radius r hat nur der Kreis, dessen Ebene durch M geht (d = 0). Er heißt Großkreis. Je weiter die Ebene von M entfernt ist, desto kleiner ist ρ = √(r² − d²).',
        zh: '只有平面经过 M（d = 0）时，圆的半径才是 r，这种圆叫大圆。平面离 M 越远，ρ = √(r² − d²) 越小。',
        en: 'Only the circle whose plane passes through M (d = 0) has radius r. It is called a great circle. The farther the plane is from M, the smaller ρ = √(r² − d²).'
      }
    }
  ],
  life: {
    de: `**Satellitenortung:** Kennt ein Empfänger seinen Abstand zu einem Satelliten, so liegt er auf einer Kugel um diesen Satelliten. Aus mehreren solchen Kugelgleichungen berechnet er seinen Ort. Weil auch seine Uhr ungenau ist, braucht er dafür Signale von mindestens vier Satelliten.

**Globus:** Die Breitenkreise sind Schnitte der (als Kugel gedachten) Erde mit Ebenen parallel zum Äquator. Bei 60° Breite ist der Kreis nur halb so lang wie der Äquator.

**Computergrafik:** Um eine Kugel räumlich zu schattieren, berechnet ein Programm die Helligkeit in einem Punkt B aus dem [[normalenvektor]] b⃗ − m⃗, also genau dem der Tangentialebene.

In der nächsten Lektion **„Zentralprojektion: Schatten einer Lampe“** verfolgst du Lichtstrahlen als Geraden und berechnest, wo sie den Boden treffen.`,
    zh: `**卫星定位：** 接收机如果知道自己到某颗卫星的距离，就位于以该卫星为球心的球面上。由多个这样的球面方程可以算出它的位置。由于它的时钟也不够准，需要接收至少四颗卫星的信号。

**地球仪：** 纬线圈是（看作球体的）地球与平行于赤道的平面的截线。在纬度 60° 处，圆的周长只有赤道的一半。

**计算机图形学：** 要给球画出立体的明暗效果，程序用点 B 处的[[normalenvektor]] b⃗ − m⃗ 计算该点的亮度，它正是切平面的法向量。

在下一课**“中心投影：灯光下的影子”**里，你将把光线当作直线来追踪，计算它们落在地面的什么地方。`,
    en: `**Satellite positioning:** if a receiver knows its distance to a satellite, it lies on a sphere around that satellite. It calculates its position from several such sphere equations. Because its own clock is inaccurate too, it needs signals from at least four satellites.

**Globe:** circles of latitude are cuts of the Earth (thought of as a sphere) with planes parallel to the equator. At latitude 60° the circle is only half as long as the equator.

**Computer graphics:** to shade a sphere so that it looks three-dimensional, a program calculates the brightness at a point B from the [[normalenvektor]] b⃗ − m⃗, exactly that of the tangent plane.

In the next lesson, **"Central projection: shadows of a lamp"**, you will follow light rays as lines and calculate where they hit the ground.`
  },
  quiz: [
    {
      q: { de: 'Wo liegt P(3 | 4 | 1) bezüglich der Kugel x₁² + x₂² + x₃² = 25?', zh: '点 P(3 | 4 | 1) 相对于球面 x₁² + x₂² + x₃² = 25 在什么位置？', en: 'Where is P(3 | 4 | 1) relative to the sphere x₁² + x₂² + x₃² = 25?' },
      options: [
        { de: 'Außerhalb', zh: '球外', en: 'Outside' },
        { de: 'Auf der Kugel', zh: '球面上', en: 'On the sphere' },
        { de: 'Innerhalb', zh: '球内', en: 'Inside' }
      ],
      answer: 0,
      explain: { de: '9 + 16 + 1 = 26 ist größer als 25.', zh: '9 + 16 + 1 = 26 大于 25。', en: '9 + 16 + 1 = 26 is larger than 25.' }
    },
    {
      q: { de: 'Die Kugel hat M(1 | 1 | 1) und r = 3, B(3 | 2 | 3) liegt darauf. Wie lautet die Tangentialebene in B?', zh: '球心 M(1 | 1 | 1)，r = 3，B(3 | 2 | 3) 在球面上。B 处的切平面是什么？', en: 'The sphere has M(1 | 1 | 1) and r = 3, and B(3 | 2 | 3) lies on it. What is the tangent plane at B?' },
      options: [
        { de: '2x₁ + x₂ + 2x₃ = 14', zh: '2x₁ + x₂ + 2x₃ = 14', en: '2x₁ + x₂ + 2x₃ = 14' },
        { de: '2x₁ + x₂ + 2x₃ = 9', zh: '2x₁ + x₂ + 2x₃ = 9', en: '2x₁ + x₂ + 2x₃ = 9' },
        { de: '3x₁ + 2x₂ + 3x₃ = 22', zh: '3x₁ + 2x₂ + 3x₃ = 22', en: '3x₁ + 2x₂ + 3x₃ = 22' }
      ],
      answer: 0,
      explain: { de: 'b⃗ − m⃗ = (2 | 1 | 2), also 2(x₁ − 1) + (x₂ − 1) + 2(x₃ − 1) = 9, das ergibt 2x₁ + x₂ + 2x₃ = 14. Probe mit B: 6 + 2 + 6 = 14.', zh: 'b⃗ − m⃗ = (2 | 1 | 2)，所以 2(x₁ − 1) + (x₂ − 1) + 2(x₃ − 1) = 9，即 2x₁ + x₂ + 2x₃ = 14。代入 B 验证：6 + 2 + 6 = 14。', en: 'b⃗ − m⃗ = (2 | 1 | 2), so 2(x₁ − 1) + (x₂ − 1) + 2(x₃ − 1) = 9, giving 2x₁ + x₂ + 2x₃ = 14. Check with B: 6 + 2 + 6 = 14.' }
    },
    {
      q: { de: 'Eine Ebene hat vom Mittelpunkt einer Kugel mit r = 5 den Abstand 3. Welchen Radius hat der Schnittkreis?', zh: '某平面到半径 r = 5 的球的球心距离为 3。截面圆的半径是多少？', en: 'A plane is at distance 3 from the centre of a sphere with r = 5. What is the radius of the cut circle?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '5', zh: '5', en: '5' },
        { de: '2', zh: '2', en: '2' },
        { de: '√34', zh: '√34', en: '√34' }
      ],
      answer: 0,
      explain: { de: 'ρ = √(25 − 9) = √16 = 4. 2 wäre r − d, und √34 entsteht, wenn man die Quadrate addiert.', zh: 'ρ = √(25 − 9) = √16 = 4。2 是 r − d，√34 是把两个平方相加得到的。', en: 'ρ = √(25 − 9) = √16 = 4. 2 would be r − d, and √34 comes from adding the squares.' }
    }
  ],
  ledger: [
    { v: 9, calc: () => 3 * 3, note: 'r^2 = (q-m)^2 for points on K' },
    { v: 12, calc: () => 4 + 4 + (4 - 2) ** 2, note: '(q-m)^2 for Q(2|2|4)' },
    { v: 3.46, calc: () => Math.sqrt(12), note: 'distance of Q(2|2|4)' },
    { v: 13, calc: () => 9 + 2 * 2, note: 'tangent plane constant at (-1|2|4)' },
    { v: 5, calc: () => 9 + (-2) * 2, note: 'tangent plane constant at (2|1|0)' },
    { v: 2.24, calc: () => Math.sqrt(9 - 4), note: 'cut radius at k=4' },
    { v: 5, calc: () => 2 + 3, note: 'touching k' },
    { v: -1, calc: () => 2 - 3, note: 'touching k' },
    { v: -4, calc: () => -2 * 2, note: 'n.m in deeper' },
    { v: 26, calc: () => 9 + 16 + 1, note: 'quiz 1' },
    { v: 14, calc: () => 9 + 2 + 1 + 2, note: 'quiz 2 constant' },
    { v: 22, calc: () => 9 + 4 + 9, note: 'quiz 2 wrong option' },
    { v: 4, calc: () => Math.sqrt(25 - 9), note: 'quiz 3' },
    { v: 16, calc: () => 25 - 9, note: 'quiz 3 under the root' },
    { v: 34, calc: () => 25 + 9, note: 'quiz 3 wrong option' }
  ]
});
