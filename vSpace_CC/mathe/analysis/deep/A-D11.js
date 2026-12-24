/* A-D11 · Wissen: Das Doppelintegral als Volumen / 二重积分即体积 / The double integral as a volume */
Lab.deep({
  id: 'A-D11',
  lead: {
    de: 'Das [[volumen|Volumen]] zwischen einem Rechteck und einer darüberliegenden Fläche z = f(x, y) nähert man mit vielen schmalen Säulen an. Werden sie immer dünner, entsteht das **Doppelintegral**. Ausrechnen kann man es Schicht für Schicht, also mit zwei gewöhnlichen [[integral|Integralen]] nacheinander.',
    zh: '矩形与它上方的曲面 z = f(x, y) 之间的[[volumen]]，可以用许多细柱子来近似。柱子越来越细，就得到**二重积分**。计算时可以一层一层地进行，也就是先后做两次普通的[[integral]]。',
    en: 'The [[volumen|volume]] between a rectangle and a surface z = f(x, y) above it is approximated with many thin columns. As they get thinner and thinner, you obtain the **double integral**. You can compute it slice by slice, that is, with two ordinary [[integral|integrals]] one after the other.'
  },
  seen: {
    de: `Zuerst ging es um die **Kuppel** z = 4 − x² − y² über dem Quadrat 0 ≤ x, y ≤ 1. Auf jedem kleinen Quadrat stand eine Säule, so hoch wie die Funktion in seiner Mitte. Bei n Säulen pro Richtung sind es n² Säulen. Du hast verfeinert, und das Labor zeigte die Summe V_n (exaktes Volumen 3,3333):

<table><tr><th>n</th><th>Säulen</th><th>V_n</th><th>Abweichung</th></tr><tr><td>1</td><td>1</td><td>3,5000</td><td>+0,1667</td></tr><tr><td>2</td><td>4</td><td>3,3750</td><td>+0,0417</td></tr><tr><td>4</td><td>16</td><td>3,3438</td><td>+0,0104</td></tr><tr><td>8</td><td>64</td><td>3,3359</td><td>+0,0026</td></tr></table>

Danach hast du den Körper bei festem x aufgeschnitten. Die Schnittfläche war am Rand x = 0 am größten, A(0) = 3,667, und am Rand x = 1 am kleinsten, A(1) = 2,667.

Bei der **Sattelfläche** z = 1 + x·y über [0; 2]² solltest du schätzen, wie gut eine einzige Säule ist. Sie hat die Höhe f(1, 1) = 2 und die Grundfläche 4, also das Volumen 8. Das ist genau das exakte Volumen, und auch mit n = 4 blieb die Summe 8,0000.

Im Schaubild „Säulensumme V_n gegen n“ liegen die Punkte der Kuppel von oben immer näher an der gestrichelten Linie, die Punkte des Sattels liegen von Anfang an darauf.`,
    zh: `首先研究的是正方形 0 ≤ x, y ≤ 1 上方的**穹顶** z = 4 − x² − y²。每个小正方形上立着一根柱子，高度等于函数在小正方形中心的值。每个方向 n 根柱子，一共就是 n² 根。你逐步细分，实验室显示出总和 V_n（精确体积 3.3333）：

<table><tr><th>n</th><th>柱子数</th><th>V_n</th><th>偏差</th></tr><tr><td>1</td><td>1</td><td>3.5000</td><td>+0.1667</td></tr><tr><td>2</td><td>4</td><td>3.3750</td><td>+0.0417</td></tr><tr><td>4</td><td>16</td><td>3.3438</td><td>+0.0104</td></tr><tr><td>8</td><td>64</td><td>3.3359</td><td>+0.0026</td></tr></table>

然后你在固定的 x 处把立体切开。截面在边缘 x = 0 处最大，A(0) = 3.667；在边缘 x = 1 处最小，A(1) = 2.667。

对 [0; 2]² 上的**马鞍面** z = 1 + x·y，你要估计一根柱子的效果如何。这根柱子高 f(1, 1) = 2，底面积 4，所以体积是 8。这正好是精确体积，而且 n = 4 时总和仍是 8.0000。

在图“柱体积之和 V_n 与 n 的关系”中，穹顶的点从上方越来越靠近虚线，马鞍面的点从一开始就落在虚线上。`,
    en: `First came the **dome** z = 4 − x² − y² above the square 0 ≤ x, y ≤ 1. A column stood on each small square, as high as the function at its centre. With n columns per direction there are n² columns. You refined, and the lab showed the sum V_n (exact volume 3.3333):

<table><tr><th>n</th><th>columns</th><th>V_n</th><th>difference</th></tr><tr><td>1</td><td>1</td><td>3.5000</td><td>+0.1667</td></tr><tr><td>2</td><td>4</td><td>3.3750</td><td>+0.0417</td></tr><tr><td>4</td><td>16</td><td>3.3438</td><td>+0.0104</td></tr><tr><td>8</td><td>64</td><td>3.3359</td><td>+0.0026</td></tr></table>

Then you cut the solid open at a fixed x. The cross-section was largest at the edge x = 0, A(0) = 3.667, and smallest at the edge x = 1, A(1) = 2.667.

For the **saddle surface** z = 1 + x·y over [0; 2]² you had to guess how good a single column is. It has height f(1, 1) = 2 and base area 4, so volume 8. That is exactly the true volume, and with n = 4 the sum was still 8.0000.

In the plot "Column sum V_n against n" the points of the dome approach the dashed line from above, while the points of the saddle lie on it from the start.`
  },
  why: {
    de: `**Warum streben die Säulen gegen das Volumen?** Die [[grundflaeche|Grundfläche]] wird in n² Quadrate der Seite h zerlegt. Nimmt man auf jedem Quadrat den kleinsten Funktionswert als Höhe, liegt die Summe höchstens beim wahren Volumen. Mit dem größten Wert liegt sie mindestens dort. Die Säulen mit der Höhe in der Mitte liegen dazwischen. Ist f stetig, so unterscheiden sich der kleinste und der größte Wert auf winzigen Quadraten beliebig wenig. Unter- und Obersumme rücken zusammen, und die Säulensumme wird mit eingeklemmt. Der gemeinsame Grenzwert ist das Doppelintegral.

**Warum darf man schichtweise rechnen?** Die Säulen lassen sich in Scheiben ordnen. Fasse alle Säulen zusammen, die zum selben x gehören. Ihre Grundflächen bilden einen Streifen der Breite h. Ihr gemeinsames Volumen ist „Fläche einer Schnittfigur mal Dicke h“, ungefähr A(x) · h. Addiert man alle Scheiben, ist das eine Säulensumme für ∫ A(x) dx. Man schneidet den Körper also wie ein Brot: Jede Scheibe hat eine Fläche, und die Scheiben aufsummiert ergeben das Volumen. Das ist der Kern des Satzes von Fubini. Für stetige Funktionen auf einem Rechteck darf man die Reihenfolge auch tauschen, also zuerst bei festem y schneiden.

**Warum traf beim Sattel schon eine Säule genau?** Gehe von der Mitte (a; b) eines Quadrats um u und v weiter. Dann ist f(a + u, b + v) = f(a, b) + b·u + a·v + u·v. Über das Quadrat hinweg heben sich b·u, a·v und u·v auf, weil jeder Beitrag auf der einen Seite ein gleich großes Gegenstück mit anderem Vorzeichen hat. Das Volumen unter der Fläche über diesem Quadrat ist also genau „Höhe in der Mitte mal Flächeninhalt“.

Bei der Kuppel ist dagegen f(a + u, b + v) = f(a, b) − 2a·u − 2b·v − u² − v². Die Glieder mit u und v allein heben sich wieder auf, −u² − v² aber nicht: Dieser Beitrag ist nie positiv. Deshalb hat jede Säule etwas mehr Volumen als der Körper unter der Fläche, und die Summe ist zu groß.`,
    zh: `**为什么柱子会趋向体积？** 把[[grundflaeche|底面]]正方形分成 n² 个边长为 h 的小正方形。如果在每个小正方形上取函数的最小值作为高度，总和不会超过真实体积；取最大值时，总和不会小于真实体积。以中心值为高的柱子则夹在两者之间。只要 f 连续，在极小的正方形上，最大值与最小值就可以相差任意小。下和与上和互相靠拢，柱体积之和也被夹住。共同的极限就是二重积分。

**为什么可以逐层计算？** 柱子可以按薄片来分组。把属于同一个 x 的柱子合在一起，它们的底面组成一条宽为 h 的长条。它们的总体积是“截面图形的面积乘以厚度 h”，约为 A(x) · h。把所有薄片相加，就是 ∫ A(x) dx 的柱形和。这就像切面包：每一片有一个面积，把各片累加起来就得到体积。这就是富比尼定理的核心。对矩形上的连续函数，还可以交换顺序，即先在固定的 y 处切。

**为什么马鞍面一根柱子就正好？** 从小正方形中心 (a; b) 出发再走 u 和 v，则 f(a + u, b + v) = f(a, b) + b·u + a·v + u·v。在整个正方形上，b·u、a·v 和 u·v 互相抵消，因为一侧的每份贡献在另一处都有大小相同、符号相反的对应部分。所以曲面在这个小正方形上方的体积正好等于“中心高度乘以面积”。

穹顶则是 f(a + u, b + v) = f(a, b) − 2a·u − 2b·v − u² − v²。只含 u 或 v 一次的项同样互相抵消，但 −u² − v² 不会：它从不为正。因此每根柱子的体积都略大于曲面下方对应部分的体积，总和偏大。`,
    en: `**Why do the columns approach the volume?** The [[grundflaeche|base]] is cut into n² squares of side h. If you take the smallest function value on each square as the height, the sum is at most the true volume. With the largest value it is at least the true volume. The columns with the height at the centre lie in between. If f is continuous, the smallest and largest values on tiny squares differ by as little as you like. Lower and upper sum close in on each other, and the column sum is squeezed between them. The common limit is the double integral.

**Why may we compute slice by slice?** The columns can be grouped into slices. Put together all columns belonging to the same x. Their bases form a strip of width h. Their total volume is "area of a cross-section times thickness h", about A(x) · h. Adding all slices gives a column sum for ∫ A(x) dx. So you cut the solid like a loaf of bread: each slice has an area, and adding up the slices gives the volume. This is the heart of Fubini's theorem. For continuous functions on a rectangle you may also swap the order, that is, cut at a fixed y first.

**Why was one column exact for the saddle?** Go from the centre (a; b) of a square by u and v. Then f(a + u, b + v) = f(a, b) + b·u + a·v + u·v. Across the square, b·u, a·v and u·v cancel, because every contribution on one side has an equal counterpart with the opposite sign. So the volume under the surface above this square is exactly "height at the centre times area".

For the dome, by contrast, f(a + u, b + v) = f(a, b) − 2a·u − 2b·v − u² − v². The terms with u or v alone cancel again, but −u² − v² does not: this contribution is never positive. So every column has slightly more volume than the solid under the surface, and the sum is too large.`
  },
  formula: {
    intro: {
      de: 'Für eine stetige Funktion auf dem Rechteck a ≤ x ≤ b, c ≤ y ≤ d rechnet man erst innen (nach y, x bleibt fest), dann außen (nach x).',
      zh: '对矩形 a ≤ x ≤ b，c ≤ y ≤ d 上的连续函数，先算内层（对 y 积分，x 固定），再算外层（对 x 积分）。',
      en: 'For a continuous function on the rectangle a ≤ x ≤ b, c ≤ y ≤ d, compute the inner integral first (with respect to y, x fixed), then the outer one (with respect to x).'
    },
    eq: 'V = ∫ₐᵇ A(x) dx    A(x) = ∫ f(x, y) dy (c ≤ y ≤ d)',
    read: {
      de: 'V ist das Integral von a bis b über A von x. Dabei ist A von x das Integral von c bis d über f von x und y nach y.',
      zh: 'V 等于 A(x) 从 a 到 b 的积分，其中 A(x) 是 f(x, y) 对 y 从 c 到 d 的积分。',
      en: 'V is the integral from a to b of A of x, where A of x is the integral from c to d of f of x and y with respect to y.'
    },
    symbols: [
      ['V', { de: 'Volumen unter der Fläche (wenn f ≥ 0), in Raumeinheiten', zh: '曲面下方的体积（当 f ≥ 0 时），单位为体积单位', en: 'volume under the surface (if f ≥ 0), in cubic units' }],
      ['f(x, y)', { de: 'Höhe der Fläche über dem Punkt (x; y)', zh: '点 (x; y) 上方曲面的高度', en: 'height of the surface above the point (x; y)' }],
      ['A(x)', { de: 'Schnittfläche bei festem x, in Flächeneinheiten', zh: '固定 x 处的截面面积，单位为面积单位', en: 'cross-section area at fixed x, in square units' }],
      ['a, b, c, d', { de: 'Grenzen des Rechtecks in x- und y-Richtung', zh: '矩形在 x 和 y 方向的边界', en: 'bounds of the rectangle in the x and y directions' }]
    ],
    example: {
      de: `Kuppel, x ist im inneren Integral eine Konstante:

A(x) = ∫₀¹ (4 − x² − y²) dy = 4 − x² − 1/3 = 11/3 − x²

V = ∫₀¹ (11/3 − x²) dx = 11/3 − 1/3 = 10/3 ≈ 3,3333

Sattel: A(x) = ∫₀² (1 + x·y) dy = 2 + 2x, also V = ∫₀² (2 + 2x) dx = 4 + 4 = 8.`,
      zh: `穹顶，在内层积分中 x 是常数：

A(x) = ∫₀¹ (4 − x² − y²) dy = 4 − x² − 1/3 = 11/3 − x²

V = ∫₀¹ (11/3 − x²) dx = 11/3 − 1/3 = 10/3 ≈ 3.3333

马鞍面：A(x) = ∫₀² (1 + x·y) dy = 2 + 2x，所以 V = ∫₀² (2 + 2x) dx = 4 + 4 = 8。`,
      en: `Dome, in the inner integral x is a constant:

A(x) = ∫₀¹ (4 − x² − y²) dy = 4 − x² − 1/3 = 11/3 − x²

V = ∫₀¹ (11/3 − x²) dx = 11/3 − 1/3 = 10/3 ≈ 3.3333

Saddle: A(x) = ∫₀² (1 + x·y) dy = 2 + 2x, so V = ∫₀² (2 + 2x) dx = 4 + 4 = 8.`
    },
    deeper: {
      de: 'Wie groß ist die Abweichung bei der Kuppel genau? Auf einem Quadrat der Seite h liefern die Glieder −u² − v² das Integral −h⁴/6. Die Säule ist also um h⁴/6 zu groß. Bei n² Säulen mit h = 1/n ergibt das V_n − 10/3 = 1/(6n²). Verdoppelt man n, wird der Fehler deshalb genau viermal kleiner. Für n = 16 ist V_n = 3,3340.',
      zh: '穹顶的偏差究竟有多大？在边长为 h 的正方形上，−u² − v² 两项的积分为 −h⁴/6，所以柱子多了 h⁴/6。共有 n² 根柱子且 h = 1/n，于是 V_n − 10/3 = 1/(6n²)。因此 n 加倍时，误差正好变为四分之一。n = 16 时 V_n = 3.3340。',
      en: 'How large exactly is the difference for the dome? On a square of side h the terms −u² − v² integrate to −h⁴/6, so the column is too large by h⁴/6. With n² columns and h = 1/n this gives V_n − 10/3 = 1/(6n²). So doubling n makes the error exactly four times smaller. For n = 16, V_n = 3.3340.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim inneren Integral nach y integriert man x gleich mit.“', zh: '“对 y 做内层积分时，x 也要一起积分。”', en: '"In the inner integral with respect to y you integrate x as well."' },
      fix: { de: 'Im inneren Integral ist x eine feste Zahl. Aus x² wird beim Integrieren nach y von 0 bis 1 einfach x² · 1 = x², nicht x³/3. Erst das äußere Integral läuft über x.', zh: '在内层积分中 x 是一个固定的数。x² 对 y 从 0 到 1 积分得到的就是 x² · 1 = x²，而不是 x³/3。到外层积分时才对 x 积分。', en: 'In the inner integral x is a fixed number. Integrating x² with respect to y from 0 to 1 gives simply x² · 1 = x², not x³/3. Only the outer integral runs over x.' }
    },
    {
      claim: { de: '„Das Doppelintegral ist immer ein Volumen, also nie negativ.“', zh: '“二重积分总是体积，所以不会是负数。”', en: '"The double integral is always a volume, so it is never negative."' },
      fix: { de: 'Ein Volumen ist es nur, wenn f ≥ 0 ist. Teile unterhalb der x-y-Ebene zählen negativ, wie bei der Fläche unter einer Kurve. Über einem Rechteck kann das Integral deshalb null sein, obwohl die Funktion nicht überall null ist.', zh: '只有当 f ≥ 0 时它才是体积。位于 xy 平面下方的部分按负值计，就像曲线下的面积一样。因此即使函数并非处处为零，矩形上的积分也可能为零。', en: 'It is a volume only if f ≥ 0. Parts below the x-y plane count negative, just like the area under a curve. So the integral over a rectangle can be zero although the function is not zero everywhere.' }
    },
    {
      claim: { de: '„n = 8 bedeutet 8 Säulen.“', zh: '“n = 8 表示有 8 根柱子。”', en: '"n = 8 means 8 columns."' },
      fix: { de: 'n zählt die Säulen pro Richtung. Insgesamt sind es n · n, bei n = 8 also 64.', zh: 'n 是每个方向的柱数。总数是 n · n，n = 8 时就是 64 根。', en: 'n counts the columns per direction. In total there are n · n, so 64 for n = 8.' }
    },
    {
      claim: { de: '„Eine Näherung mit endlich vielen Säulen ist nie genau.“', zh: '“用有限根柱子的近似永远不会精确。”', en: '"An approximation with finitely many columns is never exact."' },
      fix: { de: 'Beim Sattel z = 1 + x·y liefert die Höhe in der Mitte schon mit einer Säule genau 8. Der Grund ist die Symmetrie der Zusatzglieder. Im Allgemeinen ist das nicht so: Bei der Kuppel bleibt mit endlich vielen solchen Säulen immer ein Fehler.', zh: '对马鞍面 z = 1 + x·y，以中心值为高，仅一根柱子就正好得到 8。原因是多出的项具有对称性。一般情况下并非如此：对穹顶，用有限根这样的柱子总会留下误差。', en: 'For the saddle z = 1 + x·y the height at the centre gives exactly 8 with one column. The reason is the symmetry of the extra terms. In general this is not so: for the dome, finitely many such columns always leave an error.' }
    }
  ],
  life: {
    de: `Beim Erdbau misst man die Höhe eines Geländes in einem Raster von Punkten. Jeder Punkt steht für eine kleine Grundfläche, und „Höhe mal Fläche“, über alle Felder addiert, schätzt das Volumen, das abgetragen werden muss. Das ist eine Säulensumme wie im Labor. Auch die Regenmenge über einem Gebiet ergibt sich so: Niederschlagshöhe mal Fläche, über viele Teilgebiete summiert. Und die Masse einer Platte mit ortsabhängiger Masse pro Fläche ist ein Doppelintegral.

Als Nächstes folgt „Vektorfelder und Feldlinien“: Dort bekommt jeder Punkt statt einer Zahl einen Pfeil.`,
    zh: `土方工程中，人们在网格状的测点上测量地形高度。每个测点代表一小块底面积，把“高度乘面积”在所有格子上相加，就估算出需要挖走的体积。这正是实验室里的柱形和。一个地区的降雨量也这样得到：降水深度乘以面积，对许多小区域求和。面密度随位置变化的薄板，其质量则是一个二重积分。

下一节是“向量场与场线”：那里每个点上不再是一个数，而是一支箭头。`,
    en: `In earthworks the height of a terrain is measured at a grid of points. Each point stands for a small base area, and "height times area", added over all cells, estimates the volume to be removed. That is a column sum like in the lab. The amount of rain over a region is found in the same way: rainfall depth times area, summed over many parts. And the mass of a plate whose mass per area varies from place to place is a double integral.

Next comes "Vector fields and field lines": there every point gets an arrow instead of a number.`
  },
  quiz: [
    {
      q: { de: 'Was ist ∬ 6·x·y dx dy für 0 ≤ x ≤ 1, 0 ≤ y ≤ 1?', zh: '当 0 ≤ x ≤ 1，0 ≤ y ≤ 1 时，∬ 6·x·y dx dy 是多少？', en: 'What is ∬ 6·x·y dx dy for 0 ≤ x ≤ 1, 0 ≤ y ≤ 1?' },
      options: [{ de: '1,5', zh: '1.5', en: '1.5' }, { de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }],
      answer: 0,
      explain: { de: 'Innen: A(x) = 6x · 1/2 = 3x. Außen: ∫₀¹ 3x dx = 1,5.', zh: '内层：A(x) = 6x · 1/2 = 3x。外层：∫₀¹ 3x dx = 1.5。', en: 'Inner: A(x) = 6x · 1/2 = 3x. Outer: ∫₀¹ 3x dx = 1.5.' }
    },
    {
      q: { de: 'Bei der Kuppel ist die Abweichung bei n = 8 gleich +0,0026. Wie groß ist sie ungefähr bei n = 16?', zh: '穹顶在 n = 8 时偏差为 +0.0026。n = 16 时大约是多少？', en: 'For the dome the difference at n = 8 is +0.0026. About how large is it at n = 16?' },
      options: [{ de: '+0,0007', zh: '+0.0007', en: '+0.0007' }, { de: '+0,0013', zh: '+0.0013', en: '+0.0013' }, { de: '+0,0026', zh: '+0.0026', en: '+0.0026' }],
      answer: 0,
      explain: { de: 'Verdoppelt man n, wird der Fehler etwa viermal kleiner: 0,0026 / 4 ≈ 0,0007.', zh: 'n 加倍时误差约缩小为四分之一：0.0026 / 4 ≈ 0.0007。', en: 'Doubling n makes the error about four times smaller: 0.0026 / 4 ≈ 0.0007.' }
    },
    {
      q: { de: 'Für die Schnittfläche A(x) bei festem x in der Kuppel: Welcher Ausdruck ist richtig (y von 0 bis 1)?', zh: '穹顶在固定 x 处的截面面积 A(x)（y 从 0 到 1），哪个表达式正确？', en: 'For the cross-section A(x) of the dome at fixed x (y from 0 to 1), which expression is correct?' },
      options: [{ de: '11/3 − x²', zh: '11/3 − x²', en: '11/3 − x²' }, { de: '4 − x²', zh: '4 − x²', en: '4 − x²' }, { de: '11/3 − x³/3', zh: '11/3 − x³/3', en: '11/3 − x³/3' }],
      answer: 0,
      explain: { de: '∫₀¹ (4 − x² − y²) dy = 4 − x² − 1/3 = 11/3 − x². Das Glied −y² ergibt −1/3, x bleibt dabei konstant.', zh: '∫₀¹ (4 − x² − y²) dy = 4 − x² − 1/3 = 11/3 − x²。−y² 项给出 −1/3，x 在此保持不变。', en: '∫₀¹ (4 − x² − y²) dy = 4 − x² − 1/3 = 11/3 − x². The term −y² gives −1/3, while x stays constant.' }
    }
  ],
  ledger: [
    { v: 3.3333, calc: () => 10 / 3, note: 'exact dome volume' },
    { v: 3.5, calc: () => colS(1), note: 'V_1' },
    { v: 3.375, calc: () => colS(2), note: 'V_2' },
    { v: 3.3438, calc: () => colS(4), note: 'V_4' },
    { v: 3.3359, calc: () => colS(8), note: 'V_8' },
    { v: 3.334, calc: () => colS(16), note: 'V_16' },
    { v: 0.1667, calc: () => colS(1) - 10 / 3, note: 'difference n=1' },
    { v: 0.0417, calc: () => colS(2) - 10 / 3, note: 'difference n=2' },
    { v: 0.0104, calc: () => colS(4) - 10 / 3, note: 'difference n=4' },
    { v: 0.0026, calc: () => colS(8) - 10 / 3, note: 'difference n=8' },
    { v: 0.0007, calc: () => colS(16) - 10 / 3, note: 'difference n=16' },
    { v: 3.667, calc: () => 11 / 3 - 0, note: 'A(0)' },
    { v: 2.667, calc: () => 11 / 3 - 1, note: 'A(1)' },
    { v: 8, calc: () => { let s = 0; const h = 0.5; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += (1 + (i + 0.5) * h * (j + 0.5) * h) * h * h; return s; }, note: 'saddle V_4' },
    { v: 64, calc: () => 8 * 8, note: 'columns n=8' },
    { v: 1.5, calc: () => 6 / 4, note: 'quiz integral' }
  ]
});
function colS(n) { const h = 1 / n; let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += (4 - ((i + 0.5) * h) ** 2 - ((j + 0.5) * h) ** 2) * h * h; return s; }
