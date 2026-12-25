/* N-D06 · Wissen: Die Riemannsche Zahlenkugel / 黎曼球面 / The Riemann sphere */
Lab.deep({
  id: 'N-D06',
  lead: {
    de: 'Die ganze [[gauss_ebene|Gaußsche Zahlenebene]] lässt sich auf eine Kugel abbilden. Nur ein Kugelpunkt bleibt übrig, der Nordpol, und er bekommt den Namen **∞**. Auf dieser [[zahlenkugel|Riemannschen Zahlenkugel]] werden Geraden und Kreise beide zu Kreisen, und z ↦ 1/z wird zu einer einfachen Drehung.',
    zh: '整个[[gauss_ebene]]可以映射到一个球面上。球面上只多出一个点，即北极，我们称它为 **∞**。在这个[[zahlenkugel]]上，直线和圆都变成圆，而 z ↦ 1/z 变成一个简单的转动。',
    en: 'The whole [[gauss_ebene|Gauss plane]] can be mapped onto a sphere. Only one point of the sphere is left over, the north pole, and it gets the name **∞**. On this [[zahlenkugel|Riemann sphere]] lines and circles both become circles, and z ↦ 1/z becomes a simple turn.'
  },
  seen: {
    de: `Die Ebene ging durch den Mittelpunkt einer Kugel vom Radius 1. Die Gerade vom Nordpol N durch den Punkt z traf die Kugel noch einmal. Dieser Treffpunkt ist das Bild von z, angegeben als (X | Y | Z), wobei Z nach oben zeigt. Für z = 1,5 + i war es (0,71 | 0,47 | 0,53).

Du hast vorhergesagt, welche Punkte auf dem Äquator landen, und einen gefunden, zum Beispiel z = 1 mit dem Bild (1,00 | 0,00 | 0,00). Allgemein sind es die Punkte mit |z| = 1. Den Kreis |z| = 2 sahst du als Breitenkreis in der Höhe Z = 0,60.

Die Gerade Re z = 1 wurde zu einem Kreis durch den Nordpol. Als du sie auf Re z = 0 verschoben hast, ging der Bildkreis auch durch den Südpol.

Dann kam z ↦ 1/z dazu, in Orange. Für z = 2 + i ist 1/z = 0,4 − 0,2i:

<table><tr><th>Punkt</th><th>Kugelpunkt (X | Y | Z)</th></tr><tr><td>z = 2 + i</td><td>(0,67 | 0,33 | 0,67)</td></tr><tr><td>1/z = 0,4 − 0,2i</td><td>(0,67 | −0,33 | −0,67)</td></tr></table>

X bleibt gleich, Y und Z wechseln das Vorzeichen. Nur bei z = 1 und z = −1 fielen z und 1/z auf denselben Kugelpunkt. Zuletzt hast du die Gerade gesucht, deren Bild unter 1/z ein Kreis mit Radius 1 ist: Re z = 0,5 oder Re z = −0,5.`,
    zh: `平面经过一个半径为 1 的球的球心。从北极 N 经过点 z 的直线与球面还有一个交点。这个交点就是 z 的像，用 (X | Y | Z) 表示，其中 Z 向上。对 z = 1.5 + i，它是 (0.71 | 0.47 | 0.53)。

你先预测哪些点落在赤道上，然后找到了一个，例如 z = 1，它的像是 (1.00 | 0.00 | 0.00)。一般地，这就是 |z| = 1 的点。圆 |z| = 2 则是高度 Z = 0.60 处的纬线圈。

直线 Re z = 1 变成经过北极的圆。把它平移到 Re z = 0 后，像圆也经过南极。

接着加入了橙色的 z ↦ 1/z。对 z = 2 + i，1/z = 0.4 − 0.2i：

<table><tr><th>点</th><th>球面点 (X | Y | Z)</th></tr><tr><td>z = 2 + i</td><td>(0.67 | 0.33 | 0.67)</td></tr><tr><td>1/z = 0.4 − 0.2i</td><td>(0.67 | −0.33 | −0.67)</td></tr></table>

X 不变，Y 和 Z 变号。只有当 z = 1 和 z = −1 时，z 和 1/z 落在同一个球面点上。最后你寻找在 1/z 下的像是半径为 1 的圆的直线：Re z = 0.5 或 Re z = −0.5。`,
    en: `The plane passed through the centre of a sphere of radius 1. The line from the north pole N through the point z met the sphere once more. This meeting point is the image of z, given as (X | Y | Z), where Z points upwards. For z = 1.5 + i it was (0.71 | 0.47 | 0.53).

You predicted which points land on the equator and found one, for example z = 1 with the image (1.00 | 0.00 | 0.00). In general these are the points with |z| = 1. You saw the circle |z| = 2 as a circle of latitude at height Z = 0.60.

The line Re z = 1 became a circle through the north pole. When you moved it to Re z = 0, the image circle also passed through the south pole.

Then z ↦ 1/z joined in, in orange. For z = 2 + i we have 1/z = 0.4 − 0.2i:

<table><tr><th>Point</th><th>Sphere point (X | Y | Z)</th></tr><tr><td>z = 2 + i</td><td>(0.67 | 0.33 | 0.67)</td></tr><tr><td>1/z = 0.4 − 0.2i</td><td>(0.67 | −0.33 | −0.67)</td></tr></table>

X stays the same, Y and Z change sign. Only for z = 1 and z = −1 did z and 1/z fall on the same point of the sphere. Finally you looked for the line whose image under 1/z is a circle of radius 1: Re z = 0.5 or Re z = −0.5.`
  },
  why: {
    de: `**Warum gehört zu jedem z genau ein Kugelpunkt?** Die Gerade durch N und z trifft die Kugel in N und, weil sie schräg nach unten läuft, in genau einem weiteren Punkt. Umgekehrt bestimmt jeder Kugelpunkt außer N eine Gerade durch N, die die Ebene genau einmal trifft. Nur für N selbst gibt es kein z. Wandert z immer weiter hinaus, in welche Richtung auch immer, so nähert sich das Bild N. Deshalb ist **ein einziger** Punkt ∞ sinnvoll. Stell dir ein kreisförmiges Tuch vor, das man um einen Ball legt und dessen Rand man oben zusammenzieht: Der ganze Rand wird zu einem Punkt.

**Woran erkennt man die Halbkugel?** Die Höhe des Bildpunkts ist Z = (q − 1)/(q + 1) mit q = |z|². Der Nenner ist immer positiv, also entscheidet der Zähler: Für |z| kleiner als 1 ist Z negativ (Südhalbkugel), für |z| = 1 ist Z null (Äquator), für |z| größer als 1 ist Z positiv (Nordhalbkugel). Weil Z nur von |z| abhängt, wird jeder Kreis um den Nullpunkt zu einem Breitenkreis. Und für sehr großes q liegt Z dicht bei 1, also nahe am Nordpol.

**Warum werden Kreise und Geraden zu Kreisen?** Beide erfüllen eine Gleichung der Form

α(x² + y²) + βx + γy + δ = 0

mit α ≠ 0 bei Kreisen und α = 0 bei Geraden. Für einen Kugelpunkt gilt x = X/(1 − Z), y = Y/(1 − Z) und x² + y² = (1 + Z)/(1 − Z). Setzt man das ein und multipliziert mit 1 − Z, folgt

α(1 + Z) + βX + γY + δ(1 − Z) = 0

Das ist eine **Ebenengleichung** im Raum. Eine Ebene schneidet die Kugel in einem Kreis. Der Nordpol (0 | 0 | 1) liegt genau dann darauf, wenn 2α = 0 ist, also bei Geraden.

**Warum ist 1/z eine Drehung?** Mit q = x² + y² ist 1/z = (x − iy)/q, und |1/z|² = 1/q. In die Formeln eingesetzt und mit q erweitert, ergibt sich für 1/z der Kugelpunkt (X | −Y | −Z). Genau das macht eine Drehung um 180° um die X-Achse, die reelle Achse. Für z = 0 und ∞ setzt man 1/0 = ∞ und 1/∞ = 0: Süd- und Nordpol tauschen.

Außerdem ist die Projektion [[winkeltreu]]: Kurven schneiden sich auf der Kugel unter demselben Winkel wie in der Ebene. Das beweisen wir hier nicht.`,
    zh: `**为什么每个 z 恰好对应一个球面点？** 经过 N 和 z 的直线与球面交于 N，又因为它斜着向下，所以还恰好交于另一个点。反过来，除 N 以外的每个球面点都确定一条经过 N 的直线，它与平面恰好交一次。只有 N 本身没有对应的 z。让 z 越走越远，不管朝哪个方向，像都趋近 N。所以只设**一个**点 ∞ 是合理的。想象用一块圆形的布包住一个球，在顶部把布边收拢：整条边缘变成一个点。

**怎样判断在哪个半球？** 像点的高度是 Z = (q − 1)/(q + 1)，其中 q = |z|²。分母总是正的，所以由分子决定：|z| 小于 1 时 Z 为负（南半球），|z| = 1 时 Z 为零（赤道），|z| 大于 1 时 Z 为正（北半球）。由于 Z 只取决于 |z|，每个以原点为圆心的圆都变成一条纬线圈。当 q 很大时，Z 非常接近 1，也就靠近北极。

**为什么圆和直线都变成圆？** 两者都满足如下形式的方程

α(x² + y²) + βx + γy + δ = 0

圆时 α ≠ 0，直线时 α = 0。对球面点有 x = X/(1 − Z)、y = Y/(1 − Z) 以及 x² + y² = (1 + Z)/(1 − Z)。代入并乘以 1 − Z，得

α(1 + Z) + βX + γY + δ(1 − Z) = 0

这是空间中的一个**平面方程**。平面与球面相交成圆。北极 (0 | 0 | 1) 在这个平面上当且仅当 2α = 0，即对应直线时。

**为什么 1/z 是转动？** 令 q = x² + y²，则 1/z = (x − iy)/q，且 |1/z|² = 1/q。代入公式并上下同乘 q，得到 1/z 的球面点为 (X | −Y | −Z)。这正是绕 X 轴（实轴）转 180° 的效果。对 z = 0 和 ∞，规定 1/0 = ∞、1/∞ = 0：南极和北极互换。

此外，这个投影是[[winkeltreu]]的：曲线在球面上相交的角度与在平面上相同。这里不作证明。`,
    en: `**Why does every z have exactly one point on the sphere?** The line through N and z meets the sphere in N and, because it runs obliquely downwards, in exactly one further point. Conversely, every point of the sphere except N fixes a line through N which meets the plane exactly once. Only N itself has no z. If z moves further and further out, in whatever direction, the image approaches N. That is why **a single** point ∞ makes sense. Imagine a round cloth laid around a ball, with its rim gathered at the top: the whole rim becomes one point.

**How do you tell the hemisphere?** The height of the image point is Z = (q − 1)/(q + 1) with q = |z|². The denominator is always positive, so the numerator decides: for |z| less than 1, Z is negative (southern hemisphere), for |z| = 1, Z is zero (equator), for |z| greater than 1, Z is positive (northern hemisphere). Because Z depends only on |z|, every circle around the origin becomes a circle of latitude. And for very large q, Z is close to 1, that is near the north pole.

**Why do circles and lines become circles?** Both satisfy an equation of the form

α(x² + y²) + βx + γy + δ = 0

with α ≠ 0 for circles and α = 0 for lines. For a point of the sphere we have x = X/(1 − Z), y = Y/(1 − Z) and x² + y² = (1 + Z)/(1 − Z). Insert this and multiply by 1 − Z:

α(1 + Z) + βX + γY + δ(1 − Z) = 0

This is the **equation of a plane** in space. A plane cuts the sphere in a circle. The north pole (0 | 0 | 1) lies on it exactly when 2α = 0, that is for lines.

**Why is 1/z a turn?** With q = x² + y² we have 1/z = (x − iy)/q, and |1/z|² = 1/q. Inserting into the formulas and expanding by q gives the point (X | −Y | −Z) for 1/z. This is exactly what a 180° turn about the X-axis, the real axis, does. For z = 0 and ∞ one sets 1/0 = ∞ and 1/∞ = 0: south and north pole swap.

The projection is also [[winkeltreu|conformal]]: curves meet on the sphere at the same angle as in the plane. We do not prove this here.`
  },
  formula: {
    intro: {
      de: 'Die Gerade von N = (0 | 0 | 1) zu (x | y | 0) hat die Punkte (tx | ty | 1 − t). Auf der Kugel gilt X² + Y² + Z² = 1, also t²(x² + y²) + (1 − t)² = 1. Die Lösung t = 0 ist N selbst; die andere ist t = 2/(x² + y² + 1). Damit folgt für z = x + iy:',
      zh: '从 N = (0 | 0 | 1) 到 (x | y | 0) 的直线上的点为 (tx | ty | 1 − t)。在球面上 X² + Y² + Z² = 1，即 t²(x² + y²) + (1 − t)² = 1。解 t = 0 就是 N 本身；另一个解是 t = 2/(x² + y² + 1)。于是对 z = x + iy 有：',
      en: 'The line from N = (0 | 0 | 1) to (x | y | 0) has the points (tx | ty | 1 − t). On the sphere X² + Y² + Z² = 1, so t²(x² + y²) + (1 − t)² = 1. The solution t = 0 is N itself; the other is t = 2/(x² + y² + 1). Hence for z = x + iy:'
    },
    eq: 'X = 2x/(x² + y² + 1)    Y = 2y/(x² + y² + 1)    Z = (x² + y² − 1)/(x² + y² + 1)',
    read: {
      de: 'X ist zwei x durch Betrag z Quadrat plus eins, Y entsprechend mit y, Z ist Betrag z Quadrat minus eins durch Betrag z Quadrat plus eins.',
      zh: 'X 等于两倍的 x 除以（z 的模的平方加一），Y 同理用 y，Z 等于（模的平方减一）除以（模的平方加一）。',
      en: 'X is two x over mod z squared plus one, Y likewise with y, Z is mod z squared minus one over mod z squared plus one.'
    },
    symbols: [
      ['x, y', { de: 'Real- und Imaginärteil von z', zh: 'z 的实部和虚部', en: 'real and imaginary part of z' }],
      ['X, Y, Z', { de: 'Koordinaten des Bildpunkts auf der Kugel, Z nach oben', zh: '球面上像点的坐标，Z 向上', en: 'coordinates of the image point on the sphere, Z upwards' }],
      ['t', { de: 'Parameter auf der Geraden durch N', zh: '经过 N 的直线上的参数', en: 'parameter on the line through N' }]
    ],
    example: {
      de: 'Für z = 2 + i ist x² + y² = 5. Also X = 4/6 ≈ 0,67, Y = 2/6 ≈ 0,33 und Z = 4/6 ≈ 0,67. Z ist positiv, denn |z| ist größer als 1: Der Punkt liegt auf der Nordhalbkugel.',
      zh: '对 z = 2 + i，x² + y² = 5。所以 X = 4/6 ≈ 0.67，Y = 2/6 ≈ 0.33，Z = 4/6 ≈ 0.67。Z 为正，因为 |z| 大于 1：该点在北半球。',
      en: 'For z = 2 + i we have x² + y² = 5. So X = 4/6 ≈ 0.67, Y = 2/6 ≈ 0.33 and Z = 4/6 ≈ 0.67. Z is positive because |z| is greater than 1: the point lies on the northern hemisphere.'
    },
    deeper: {
      de: 'Bild der Geraden Re z = a (a ≠ 0) unter w = 1/z: Es ist z = 1/w. Mit w = u + iv gilt Re(1/w) = u/(u² + v²) = a. Umstellen und quadratisch ergänzen ergibt (u − 1/(2a))² + v² = 1/(4a²). Das ist der Kreis mit Mittelpunkt 1/(2a) und Radius 1/(2|a|), ohne den Punkt 0, der das Bild von ∞ ist. Radius 1 verlangt |a| = 0,5.',
      zh: '直线 Re z = a（a ≠ 0）在 w = 1/z 下的像：有 z = 1/w。设 w = u + iv，则 Re(1/w) = u/(u² + v²) = a。整理并配方得 (u − 1/(2a))² + v² = 1/(4a²)。这是圆心为 1/(2a)、半径为 1/(2|a|) 的圆，但要去掉点 0，它是 ∞ 的像。半径为 1 要求 |a| = 0.5。',
      en: 'Image of the line Re z = a (a ≠ 0) under w = 1/z: we have z = 1/w. With w = u + iv, Re(1/w) = u/(u² + v²) = a. Rearranging and completing the square gives (u − 1/(2a))² + v² = 1/(4a²). This is the circle with centre 1/(2a) and radius 1/(2|a|), without the point 0, which is the image of ∞. Radius 1 requires |a| = 0.5.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Es gibt +∞ und −∞, also zwei unendlich ferne Punkte.“', zh: '“有 +∞ 和 −∞，所以有两个无穷远点。”', en: '"There are +∞ and −∞, so two points at infinity."' },
      fix: { de: 'Auf der reellen Zahlengeraden unterscheidet man die beiden Richtungen. Auf der Zahlenkugel führen alle Richtungen, auch +x und −x, zum selben Punkt, dem Nordpol.', zh: '在实数轴上区分两个方向。在数球上，所有方向（包括 +x 和 −x）都通向同一个点：北极。', en: 'On the real number line one distinguishes the two directions. On the Riemann sphere all directions, including +x and −x, lead to the same point, the north pole.' }
    },
    {
      claim: { de: '„∞ ist jetzt eine Zahl, mit der man wie gewohnt rechnen darf.“', zh: '“∞ 现在是一个可以照常运算的数。”', en: '"∞ is now a number you can calculate with as usual."' },
      fix: { de: '∞ ist ein zusätzlicher Punkt. Festlegungen wie 1/0 = ∞ und 1/∞ = 0 sind sinnvoll, aber Ausdrücke wie ∞ − ∞ oder 0 · ∞ bleiben unbestimmt.', zh: '∞ 是一个附加的点。规定 1/0 = ∞、1/∞ = 0 是合理的，但 ∞ − ∞ 或 0 · ∞ 这样的式子仍然没有定义。', en: '∞ is an additional point. Rules such as 1/0 = ∞ and 1/∞ = 0 make sense, but expressions like ∞ − ∞ or 0 · ∞ remain undefined.' }
    },
    {
      claim: { de: '„z ↦ 1/z spiegelt die Kugel am Äquator.“', zh: '“z ↦ 1/z 是把球面关于赤道面反射。”', en: '"z ↦ 1/z reflects the sphere in the equator."' },
      fix: { de: 'Eine Spiegelung am Äquator ändert nur Z. Bei 1/z wechseln aber Y **und** Z das Vorzeichen: Es ist eine Drehung um die reelle Achse.', zh: '关于赤道面反射只改变 Z。而 1/z 使 Y **和** Z 都变号：它是绕实轴的转动。', en: 'A reflection in the equator changes only Z. With 1/z, however, Y **and** Z change sign: it is a turn about the real axis.' }
    },
    {
      claim: { de: '„Die Projektion zeigt alle Längen richtig.“', zh: '“这个投影保持所有长度。”', en: '"The projection shows all lengths correctly."' },
      fix: { de: 'Sie erhält Winkel, aber keine Längen. Weit entfernte Teile der Ebene werden in eine kleine Kappe um N zusammengedrängt.', zh: '它保持角度，但不保持长度。平面上很远的部分被挤进北极 N 周围的一个小球冠里。', en: 'It preserves angles but not lengths. Distant parts of the plane are squeezed into a small cap around N.' }
    }
  ],
  life: {
    de: `Die stereographische Projektion ist sehr alt. Das Astrolabium, ein historisches Messgerät der Astronomie, bildet damit den Himmel auf eine Scheibe ab. Karten der Polargebiete verwenden sie häufig, weil sie winkeltreu ist. In der Kristallographie stellt man mit ihr Richtungen von Kristallflächen als Punkte in einer Kreisscheibe dar.

Als Nächstes folgt die Lektion **Komplexe Funktionen als Flächen: Höhenlinien und Winkeltreue**: Du siehst Funktionen wie z² als Gebirge und erkennst, wo sich die Höhenlinien von Realteil und Imaginärteil rechtwinklig schneiden.`,
    zh: `球极投影历史悠久。星盘（一种古老的天文仪器）就是用它把天空画到圆盘上。极地地图常使用它，因为它保角。晶体学里用它把晶面的方向表示成圆盘上的点。

下一课是**复变函数的曲面：等高线与保角性**：你会把 z² 这样的函数看成起伏的地形，并发现实部与虚部的等高线在哪里垂直相交。`,
    en: `Stereographic projection is very old. The astrolabe, a historical astronomical instrument, uses it to draw the sky on a disc. Maps of the polar regions often use it because it is conformal. In crystallography it shows the directions of crystal faces as points on a circular disc.

Next comes the lesson **Complex functions as surfaces: level lines and conformality**: you will see functions such as z² as mountain landscapes and find where the level lines of the real and imaginary parts cross at right angles.`
  },
  quiz: [
    {
      q: { de: 'Auf welchen Kugelpunkt (X | Y | Z) fällt z = −i?', zh: 'z = −i 落在哪个球面点 (X | Y | Z) 上？', en: 'Onto which point (X | Y | Z) of the sphere does z = −i fall?' },
      options: [
        { de: '(0 | −1 | 0)', zh: '(0 | −1 | 0)', en: '(0 | −1 | 0)' },
        { de: '(0 | 0 | −1)', zh: '(0 | 0 | −1)', en: '(0 | 0 | −1)' },
        { de: '(0 | 1 | 0)', zh: '(0 | 1 | 0)', en: '(0 | 1 | 0)' }
      ],
      answer: 0,
      explain: { de: '|−i| = 1, also liegt das Bild auf dem Äquator und fällt mit z selbst zusammen: x = 0, y = −1.', zh: '|−i| = 1，所以像在赤道上，并与 z 本身重合：x = 0，y = −1。', en: '|−i| = 1, so the image lies on the equator and coincides with z itself: x = 0, y = −1.' }
    },
    {
      q: { de: 'In welcher Höhe Z liegt das Bild des Kreises |z| = 3?', zh: '圆 |z| = 3 的像位于什么高度 Z？', en: 'At which height Z does the image of the circle |z| = 3 lie?' },
      options: [
        { de: 'Z = 0,8', zh: 'Z = 0.8', en: 'Z = 0.8' },
        { de: 'Z = −0,8', zh: 'Z = −0.8', en: 'Z = −0.8' },
        { de: 'Z = 3', zh: 'Z = 3', en: 'Z = 3' },
        { de: 'Z = 0', zh: 'Z = 0', en: 'Z = 0' }
      ],
      answer: 0,
      explain: { de: 'Z = (9 − 1)/(9 + 1) = 0,8. Außerhalb des Einheitskreises ist Z positiv, und auf der Kugel ist stets |Z| höchstens 1.', zh: 'Z = (9 − 1)/(9 + 1) = 0.8。单位圆外部 Z 为正，且球面上总有 |Z| 不超过 1。', en: 'Z = (9 − 1)/(9 + 1) = 0.8. Outside the unit circle Z is positive, and on the sphere |Z| is never more than 1.' }
    },
    {
      q: { de: 'Bei welcher dieser Figuren kommt das Bild auf der Kugel dem Nordpol beliebig nahe?', zh: '下列哪个图形在球面上的像可以任意接近北极？', en: 'For which of these figures does the image on the sphere come arbitrarily close to the north pole?' },
      options: [
        { de: 'die Gerade Im z = 2', zh: '直线 Im z = 2', en: 'the line Im z = 2' },
        { de: 'der Kreis |z| = 2', zh: '圆 |z| = 2', en: 'the circle |z| = 2' },
        { de: 'der Kreis |z − 1| = 1', zh: '圆 |z − 1| = 1', en: 'the circle |z − 1| = 1' }
      ],
      answer: 0,
      explain: { de: 'Nur eine Gerade läuft nach ∞. Die beiden Kreise bleiben in einem begrenzten Gebiet, ihre Bilder halten Abstand von N.', zh: '只有直线延伸到 ∞。两个圆都在有界区域内，它们的像与 N 保持距离。', en: 'Only a line runs off to ∞. The two circles stay in a bounded region, so their images keep away from N.' }
    }
  ],
  ledger: [
    { v: 1.5, calc: () => 1.5, note: 'Re z of the first lesson point' },
    { v: 0.71, calc: () => 3 / (1.5 ** 2 + 1 + 1), note: 'X for z = 1.5 + i' },
    { v: 0.47, calc: () => 2 / (1.5 ** 2 + 1 + 1), note: 'Y for z = 1.5 + i' },
    { v: 0.53, calc: () => (1.5 ** 2 + 1 - 1) / (1.5 ** 2 + 1 + 1), note: 'Z for z = 1.5 + i' },
    { v: 0.6, calc: () => (4 - 1) / (4 + 1), note: 'height of |z| = 2' },
    { v: 0.4, calc: () => 2 / 5, note: 'Re 1/(2+i)' },
    { v: 0.2, calc: () => 1 / 5, note: '|Im 1/(2+i)|' },
    { v: 0.67, calc: () => 4 / 6, note: 'X and Z for z = 2 + i' },
    { v: 0.33, calc: () => 2 / 6, note: 'Y for z = 2 + i' },
    { v: 0.5, calc: () => 1 / (2 * 1), note: '|a| with image radius 1' },
    { v: 0.8, calc: () => (9 - 1) / (9 + 1), note: 'height of |z| = 3' }
  ]
});
