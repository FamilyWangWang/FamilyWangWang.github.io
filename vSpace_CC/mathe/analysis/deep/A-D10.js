/* A-D10 · Wissen: Gradient und Richtungsableitung */
Lab.deep({
  id: 'A-D10',
  lead: {
    de: 'An einem Hang hängt die [[steigung|Steigung]] davon ab, in welche Richtung du gehst. Ein einziger Vektor, der **Gradient**, enthält die Antwort für alle Richtungen auf einmal.',
    zh: '在山坡上，[[steigung|斜率]]取决于你朝哪个方向走。只要一个向量，即**梯度**，就能一次回答所有方向的问题。',
    en: 'On a hillside the [[steigung|slope]] depends on the direction you walk. A single vector, the **gradient**, holds the answer for all directions at once.'
  },
  seen: {
    de: `Zuerst standest du am Hügel z = 2 · e^(−(x² + y²)/2) im Punkt P(1 | 0). Seine Höhe ist dort etwa 1,21. Mit dem Regler „Richtung φ“ hast du dich auf der Stelle gedreht. Der rosa Pfeil zeigte Richtung und Steigung, das Diagramm die Steigung D für alle Richtungen als Kosinuskurve.

<table><tr><th>Richtung φ</th><th>Steigung D</th><th>Bedeutung</th></tr><tr><td>0°</td><td>−1,21</td><td>steilstes Gefälle</td></tr><tr><td>90°</td><td>0,00</td><td>weder auf noch ab</td></tr><tr><td>180°</td><td>1,21</td><td>steilster Anstieg</td></tr><tr><td>270°</td><td>0,00</td><td>weder auf noch ab</td></tr></table>

Am Hügel hast du dann den grünen Gradientenpfeil am Boden gesehen: ∇f = (−1,21 | 0,00). Er zeigt von P aus genau zum Gipfel, in die Richtung 180°.

Danach kam eine längliche Mulde z = (x² + 4y²)/4 mit dem Punkt P(1 | 1). Du hast den Gradienten eingeschaltet: ∇f = (0,50 | 2,00), |∇f| = 2,06, Richtung etwa 76°. Auf den Schritten des Reglers lag die größte Steigung bei φ = 75° mit D = 2,06. Bei φ = 45°, also genau vom tiefsten Punkt weg, waren es nur 1,77.`,
    zh: `首先，你站在小山 z = 2 · e^(−(x² + y²)/2) 的点 P(1 | 0) 上，那里的高度约为 1.21。你用滑块“方向 φ”原地转身。粉色箭头显示方向和斜率，图表则把所有方向的斜率 D 画成一条余弦曲线。

<table><tr><th>方向 φ</th><th>斜率 D</th><th>含义</th></tr><tr><td>0°</td><td>−1.21</td><td>下坡最陡</td></tr><tr><td>90°</td><td>0.00</td><td>不升不降</td></tr><tr><td>180°</td><td>1.21</td><td>上坡最陡</td></tr><tr><td>270°</td><td>0.00</td><td>不升不降</td></tr></table>

然后，你在小山上看到了底面上的绿色梯度箭头：∇f = (−1.21 | 0.00)。它从 P 出发正对山顶，即 180° 方向。

接着是长条形凹槽 z = (x² + 4y²)/4 和点 P(1 | 1)。你打开了梯度：∇f = (0.50 | 2.00)，|∇f| = 2.06，方向约 76°。在滑块能取到的角度中，最大斜率出现在 φ = 75°，D = 2.06。而在 φ = 45°，也就是正好背离最低点的方向，只有 1.77。`,
    en: `First you stood on the hill z = 2 · e^(−(x² + y²)/2) at the point P(1 | 0). Its height there is about 1.21. With the slider "Direction φ" you turned on the spot. The pink arrow showed direction and slope, and the diagram showed the slope D for all directions as a cosine curve.

<table><tr><th>Direction φ</th><th>Slope D</th><th>Meaning</th></tr><tr><td>0°</td><td>−1.21</td><td>steepest descent</td></tr><tr><td>90°</td><td>0.00</td><td>neither up nor down</td></tr><tr><td>180°</td><td>1.21</td><td>steepest ascent</td></tr><tr><td>270°</td><td>0.00</td><td>neither up nor down</td></tr></table>

On the hill you then saw the green gradient arrow on the floor: ∇f = (−1.21 | 0.00). From P it points straight towards the summit, in the direction 180°.

Then came an elongated trough z = (x² + 4y²)/4 with the point P(1 | 1). You switched on the gradient: ∇f = (0.50 | 2.00), |∇f| = 2.06, direction about 76°. Among the slider steps the greatest slope was at φ = 75° with D = 2.06. At φ = 45°, that is exactly away from the lowest point, it was only 1.77.`
  },
  why: {
    de: `**Von zwei Variablen zu einer.** Wähle einen Einheitsvektor u = (cos φ | sin φ) und gehe von P(x₀ | y₀) geradeaus. Nach der Strecke t (in der x-y-Ebene gemessen) bist du in der Höhe g(t) = f(x₀ + t · cos φ, y₀ + t · sin φ). Das ist eine gewöhnliche Funktion einer Variablen. Ihre [[ableitung|Ableitung]] g′(0) ist die Steigung in Richtung u, die **Richtungsableitung** D_u f.

**Die Rechenregel.** Ist f differenzierbar, so sieht die Fläche nahe P fast wie ihre [[tangentialebene|Tangentialebene]] aus. Ein kleiner Schritt ändert die Höhe um etwa f_x · Δx + f_y · Δy, und der Fehler dabei ist klein im Vergleich zur Schrittlänge. Hier sind f_x und f_y die [[partielle_ableitung|partiellen Ableitungen]] an der Stelle P, außerdem ist Δx = t · cos φ und Δy = t · sin φ. Teilst du durch t und lässt t gegen 0 gehen, bleibt D_u f = f_x · cos φ + f_y · sin φ. Das ist die Kettenregel. Es ist ein [[skalarprodukt|Skalarprodukt]]: D_u f = ∇f · u mit dem Gradienten ∇f = (f_x | f_y).

**Warum der Gradient am steilsten zeigt.** Für das Skalarprodukt gilt ∇f · u = |∇f| · |u| · cos α, wobei α der Winkel zwischen ∇f und u ist. Wegen |u| = 1 bleibt D_u f = |∇f| · cos α. Der Kosinus ist höchstens 1, und das genau bei α = 0°. Ist ∇f nicht der Nullvektor, dann gilt also: In Richtung von ∇f steigt es am steilsten, mit der Steigung |∇f|. Bei α = 180° fällt es am steilsten, bei α = 90° ist D = 0.

**Warum senkrecht zur Höhenlinie.** Eine [[hoehenlinie|Höhenlinie]] besteht aus Punkten gleicher Höhe c. Durchläuft r(t) diese Linie, so ist f(r(t)) = c für alle t. Leitet man beide Seiten mit der Kettenregel nach t ab, so ergibt sich ∇f · r′(t) = 0. Sind ∇f und r′(t) nicht der Nullvektor, so steht der Gradient also senkrecht auf dem Tangentenvektor r′(t).

**Probe an der Mulde.** Die Höhenlinie durch P(1 | 1) ist die Ellipse x² + 4y² = 5. Leitet man die Gleichung implizit ab, so folgt: Für die Tangente in P gilt 2x · Δx + 8y · Δy = 0, also Δx + 4 · Δy = 0. Eine Tangentenrichtung ist damit (4 | −1). Das Skalarprodukt mit dem Gradienten ist 0,5 · 4 + 2 · (−1) = 0, der Gradient steht also wirklich senkrecht darauf. Der Strahl vom Tiefpunkt durch P hat dagegen die Richtung (1 | 1). Sein Skalarprodukt mit der Tangentenrichtung ist 1 · 4 + 1 · (−1) = 3, nicht 0: Er trifft die Ellipse nicht im rechten Winkel. Deshalb zeigt der Gradient dort nicht einfach vom Tiefpunkt weg.`,
    zh: `**从两个变量化为一个。** 取单位向量 u = (cos φ | sin φ)，从 P(x₀ | y₀) 笔直往前走。走过距离 t（在 x-y 平面内量）后，你所在的高度是 g(t) = f(x₀ + t · cos φ, y₀ + t · sin φ)。这是一个普通的一元函数。它的[[ableitung|导数]] g′(0) 就是沿 u 方向的斜率，即**方向导数** D_u f。

**计算法则。** 如果 f 可微，那么曲面在 P 附近几乎就像它的[[tangentialebene|切平面]]。走一小步，高度大约改变 f_x · Δx + f_y · Δy，而且误差与步长相比可以忽略。这里 f_x 和 f_y 是 P 处的[[partielle_ableitung|偏导数]]，并且 Δx = t · cos φ，Δy = t · sin φ。两边除以 t 再让 t 趋于 0，就得到 D_u f = f_x · cos φ + f_y · sin φ。这就是链式法则。它是一个[[skalarprodukt|数量积]]：D_u f = ∇f · u，其中梯度 ∇f = (f_x | f_y)。

**为什么梯度指向最陡处。** 数量积满足 ∇f · u = |∇f| · |u| · cos α，其中 α 是 ∇f 与 u 的夹角。因为 |u| = 1，所以 D_u f = |∇f| · cos α。余弦最大为 1，且恰好在 α = 0° 时取到。因此，只要 ∇f 不是零向量：沿 ∇f 方向上升最陡，斜率为 |∇f|。α = 180° 时下降最陡，α = 90° 时 D = 0。

**为什么垂直于等高线。** [[hoehenlinie|等高线]]由高度同为 c 的点组成。如果 r(t) 沿着这条线运动，那么对所有 t 都有 f(r(t)) = c。用链式法则对两边关于 t 求导，得 ∇f · r′(t) = 0。因此，只要 ∇f 和 r′(t) 都不是零向量，梯度就垂直于切向量 r′(t)。

**在凹槽上检验。** 过 P(1 | 1) 的等高线是椭圆 x² + 4y² = 5。隐函数求导可知，P 处的切线满足 2x · Δx + 8y · Δy = 0，即 Δx + 4 · Δy = 0。因此 (4 | −1) 是一个切线方向。它与梯度的数量积是 0.5 · 4 + 2 · (−1) = 0，可见梯度确实与切线垂直。而从最低点出发、经过 P 的射线方向为 (1 | 1)。它与切线方向的数量积是 1 · 4 + 1 · (−1) = 3，不等于 0，即它与椭圆并不垂直。所以那里的梯度并不是简单地背离最低点。`,
    en: `**From two variables to one.** Pick a unit vector u = (cos φ | sin φ) and walk straight ahead from P(x₀ | y₀). After the distance t (measured in the x-y plane) you are at the height g(t) = f(x₀ + t · cos φ, y₀ + t · sin φ). This is an ordinary function of one variable. Its [[ableitung|derivative]] g′(0) is the slope in direction u, the **directional derivative** D_u f.

**The rule for computing it.** If f is differentiable, the surface near P looks almost like its [[tangentialebene|tangent plane]]. A small step changes the height by about f_x · Δx + f_y · Δy, and the error is small compared with the step length. Here f_x and f_y are the [[partielle_ableitung|partial derivatives]] at P, and Δx = t · cos φ, Δy = t · sin φ. Divide by t and let t tend to 0, and what remains is D_u f = f_x · cos φ + f_y · sin φ. This is the chain rule. It is a [[skalarprodukt|dot product]]: D_u f = ∇f · u with the gradient ∇f = (f_x | f_y).

**Why the gradient points the steepest way.** For the dot product, ∇f · u = |∇f| · |u| · cos α, where α is the angle between ∇f and u. Since |u| = 1, D_u f = |∇f| · cos α. The cosine is at most 1, and exactly so at α = 0°. So if ∇f is not the zero vector: in the direction of ∇f the ascent is steepest, with slope |∇f|. At α = 180° the descent is steepest, at α = 90° D = 0.

**Why it is perpendicular to the contour line.** A [[hoehenlinie|contour line]] consists of points of equal height c. If r(t) runs along this line, then f(r(t)) = c for all t. Differentiating both sides with respect to t by the chain rule gives ∇f · r′(t) = 0. So if neither ∇f nor r′(t) is the zero vector, the gradient is perpendicular to the tangent vector r′(t).

**Checking it on the trough.** The contour line through P(1 | 1) is the ellipse x² + 4y² = 5. Implicit differentiation shows that the tangent at P satisfies 2x · Δx + 8y · Δy = 0, that is Δx + 4 · Δy = 0. So (4 | −1) is a tangent direction. Its dot product with the gradient is 0.5 · 4 + 2 · (−1) = 0, so the gradient really is perpendicular to it. The ray from the lowest point through P, however, has direction (1 | 1). Its dot product with the tangent direction is 1 · 4 + 1 · (−1) = 3, not 0, so it does not meet the ellipse at a right angle. That is why the gradient there does not simply point away from the lowest point.`
  },
  formula: {
    intro: {
      de: 'Für eine differenzierbare Funktion f(x, y) und einen Einheitsvektor u:',
      zh: '对可微函数 f(x, y) 和单位向量 u：',
      en: 'For a differentiable function f(x, y) and a unit vector u:'
    },
    eq: 'D_u f = f_x · cos φ + f_y · sin φ    D_u f = ∇f · u = |∇f| · cos α',
    read: {
      de: '„D u f ist gleich Gradient f mal u.“',
      zh: '“D u f 等于 f 的梯度点乘 u。”',
      en: '"D u f equals grad f dot u."'
    },
    symbols: [
      ['D_u f', { de: 'Richtungsableitung: Steigung in Richtung u', zh: '方向导数：沿 u 方向的斜率', en: 'directional derivative: slope in direction u' }],
      ['f_x, f_y', { de: 'partielle Ableitungen an der Stelle P', zh: 'P 处的偏导数', en: 'partial derivatives at P' }],
      ['∇f', { de: 'Gradient (f_x | f_y), ein Vektor in der x-y-Ebene', zh: '梯度 (f_x | f_y)，x-y 平面内的向量', en: 'gradient (f_x | f_y), a vector in the x-y plane' }],
      ['φ', { de: 'Winkel zwischen u und der x-Achse', zh: 'u 与 x 轴的夹角', en: 'angle between u and the x-axis' }],
      ['α', { de: 'Winkel zwischen ∇f und u', zh: '∇f 与 u 的夹角', en: 'angle between ∇f and u' }]
    ],
    example: {
      de: 'Mulde, P(1 | 1): f_x = x/2 = 0,5 und f_y = 2y = 2. Also |∇f| = √(0,5² + 2²) ≈ 2,06. Für φ = 45°: D = 0,5 · cos 45° + 2 · sin 45° ≈ 1,77, deutlich weniger als die größte Steigung 2,06.',
      zh: '凹槽，P(1 | 1)：f_x = x/2 = 0.5，f_y = 2y = 2。所以 |∇f| = √(0.5² + 2²) ≈ 2.06。当 φ = 45° 时：D = 0.5 · cos 45° + 2 · sin 45° ≈ 1.77，明显小于最大斜率 2.06。',
      en: 'Trough, P(1 | 1): f_x = x/2 = 0.5 and f_y = 2y = 2. So |∇f| = √(0.5² + 2²) ≈ 2.06. For φ = 45°: D = 0.5 · cos 45° + 2 · sin 45° ≈ 1.77, clearly less than the greatest slope 2.06.'
    },
    deeper: {
      de: 'Am Hügel liefert die Kettenregel f_x = −x · f(x, y) und f_y = −y · f(x, y). Also ist ∇f = −f(x, y) · (x | y): Der Gradient zeigt von jedem Punkt außer (0 | 0) genau zur Spitze, weil die Höhenlinien Kreise sind. In (0 | 0) selbst ist ∇f der Nullvektor. Dort ist die Steigung in jeder Richtung 0 und keine Richtung ausgezeichnet.',
      zh: '对小山，由链式法则得 f_x = −x · f(x, y)，f_y = −y · f(x, y)。因此 ∇f = −f(x, y) · (x | y)：由于等高线是圆，除 (0 | 0) 外任一点的梯度都正对山顶。在 (0 | 0) 处 ∇f 是零向量，那里各个方向的斜率都是 0，没有哪个方向特别。',
      en: 'For the hill the chain rule gives f_x = −x · f(x, y) and f_y = −y · f(x, y). So ∇f = −f(x, y) · (x | y): from every point except (0 | 0) the gradient points exactly to the summit, because the contour lines are circles. At (0 | 0) itself ∇f is the zero vector. There the slope is 0 in every direction and no direction stands out.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Gradient zeigt immer direkt zum Gipfel.“', zh: '“梯度总是直接指向山顶。”', en: '"The gradient always points straight to the summit."' },
      fix: { de: 'Er zeigt nur in die Richtung, in der es **hier an dieser Stelle** am steilsten steigt. Beim runden Hügel fällt das mit der Richtung zur Spitze zusammen. In der länglichen Mulde liegt in P(1 | 1) der steilste Anstieg bei etwa 76° statt bei 45° (direkt vom tiefsten Punkt weg).', zh: '它只指向**在当前这一点**上升最陡的方向。对圆形小山，这恰好就是朝向山顶。在长条形凹槽的 P(1 | 1) 处，最陡上升方向约为 76°，而不是 45°（正好背离最低点）。', en: 'It only points where the ascent is steepest **right here at this point**. On the round hill this happens to be the direction to the summit. In the elongated trough, at P(1 | 1), the steepest ascent is at about 76°, not 45° (directly away from the lowest point).' }
    },
    {
      claim: { de: '„Der Gradient ist ein Pfeil, der schräg am Hang nach oben zeigt.“', zh: '“梯度是沿山坡斜向上的箭头。”', en: '"The gradient is an arrow pointing obliquely up the slope."' },
      fix: { de: '∇f = (f_x | f_y) hat nur zwei Komponenten und liegt in der x-y-Ebene, wie der grüne Pfeil am Boden. Die Steigung steckt in seinem Betrag, nicht in einer z-Komponente.', zh: '∇f = (f_x | f_y) 只有两个分量，位于 x-y 平面内，就像底面上的绿色箭头。斜率体现在它的长度里，而不是某个 z 分量。', en: '∇f = (f_x | f_y) has only two components and lies in the x-y plane, like the green arrow on the floor. The steepness is in its magnitude, not in a z-component.' }
    },
    {
      claim: { de: '„Für die Richtung (3 | 4) rechne ich einfach ∇f · (3 | 4).“', zh: '“求 (3 | 4) 方向的斜率，直接算 ∇f · (3 | 4)。”', en: '"For the direction (3 | 4) I just compute ∇f · (3 | 4)."' },
      fix: { de: 'u muss die Länge 1 haben. (3 | 4) hat die Länge 5, richtig ist u = (0,6 | 0,8). Sonst wird das Ergebnis fünfmal so groß wie die Steigung.', zh: 'u 的长度必须为 1。(3 | 4) 的长度是 5，正确的是 u = (0.6 | 0.8)。否则结果会是斜率的五倍。', en: 'u must have length 1. (3 | 4) has length 5; the correct choice is u = (0.6 | 0.8). Otherwise the result is five times the slope.' }
    },
    {
      claim: { de: '„Wenn D = 0 ist, ist das Gelände dort flach.“', zh: '“D = 0 说明那里的地面是平的。”', en: '"If D = 0, the ground there is flat."' },
      fix: { de: 'Ist ∇f nicht der Nullvektor, so gilt D = 0 nur für eine Richtung und ihre Gegenrichtung, tangential zur Höhenlinie. Quer dazu kann es sehr steil sein. Waagerecht ist die Tangentialebene erst, wenn ∇f der Nullvektor ist. Außerdem beschreibt D nur den Moment des Losgehens: Wer am Hügel geradeaus weiterläuft, verlässt die kreisförmige Höhenlinie und steigt ab.', zh: '如果 ∇f 不是零向量，D = 0 只对一个方向及其反方向成立，即等高线的切线方向。垂直于它的方向可能很陡。只有当 ∇f 是零向量时，切平面才是水平的。此外，D 只描述起步的瞬间：在小山上继续直走，就会离开圆形等高线而下坡。', en: 'If ∇f is not the zero vector, D = 0 holds only for one direction and its opposite, tangent to the contour line. Across it the slope can be very steep. The tangent plane is horizontal only when ∇f is the zero vector. Also, D only describes the moment you set off: if you keep walking straight on the hill, you leave the circular contour line and go down.' }
    }
  ],
  life: {
    de: `**Wanderwege** führen oft in Serpentinen den Berg hinauf. Wer im Winkel α zur steilsten Richtung geht, erlebt nur die Steigung |∇f| · cos α. Bei α = 60° ist das die Hälfte, dafür wird der Weg länger. Auf **Wanderkarten** liest du den Gradienten ab: Wo die Höhenlinien dicht liegen, ist |∇f| groß, und die steilste Richtung läuft quer zu ihnen. Beim **maschinellen Lernen** sucht man kleine Werte einer Fehlerfunktion mit sehr vielen Variablen und geht dazu Schritt für Schritt in Richtung −∇f (Gradientenabstieg).

Als Nächstes geht es um **Das Doppelintegral als Volumen**: Du näherst das Volumen unter einer Fläche z = f(x, y) ≥ 0 durch viele Säulen an.`,
    zh: `**登山小路**常常以“之”字形盘旋上山。沿与最陡方向成 α 角的方向走，感受到的斜率只有 |∇f| · cos α。当 α = 60° 时是一半，代价是路变长了。在**地形图**上可以读出梯度：等高线密的地方 |∇f| 大，最陡的方向与等高线垂直。在**机器学习**中，人们要让一个含有极多变量的误差函数取到较小的值，做法是一步一步沿 −∇f 方向前进（梯度下降法）。

下一课是**二重积分与体积**：你将用许多柱体逼近曲面 z = f(x, y) ≥ 0 下方的体积。`,
    en: `**Hiking paths** often wind up a mountain in switchbacks. If you walk at an angle α to the steepest direction, you only feel the slope |∇f| · cos α. At α = 60° that is half, at the price of a longer path. On **topographic maps** you can read off the gradient: where contour lines are crowded, |∇f| is large, and the steepest direction runs across them. In **machine learning** one looks for small values of an error function with very many variables, going step by step in the direction −∇f (gradient descent).

Next comes **The double integral as volume**: you approximate the volume under a surface z = f(x, y) ≥ 0 by many columns.`
  },
  quiz: [
    {
      q: { de: 'Für f(x, y) = x² + y²: Wie groß ist die größte Steigung im Punkt P(1 | 2)?', zh: 'f(x, y) = x² + y²。在点 P(1 | 2) 处的最大斜率是多少？', en: 'For f(x, y) = x² + y²: what is the greatest slope at P(1 | 2)?' },
      options: [
        { de: '√20 ≈ 4,47', zh: '√20 ≈ 4.47', en: '√20 ≈ 4.47' },
        { de: '6', zh: '6', en: '6' },
        { de: '5', zh: '5', en: '5' },
        { de: '2', zh: '2', en: '2' }
      ],
      answer: 0,
      explain: { de: '∇f = (2x | 2y) = (2 | 4), also |∇f| = √(4 + 16) = √20. Die 5 ist der Funktionswert f(1, 2), nicht die Steigung.', zh: '∇f = (2x | 2y) = (2 | 4)，所以 |∇f| = √(4 + 16) = √20。5 是函数值 f(1, 2)，不是斜率。', en: '∇f = (2x | 2y) = (2 | 4), so |∇f| = √(4 + 16) = √20. The 5 is the function value f(1, 2), not the slope.' }
    },
    {
      q: { de: 'In P ist ∇f = (2 | −1). In welche Richtung geht es am steilsten **bergab**?', zh: '在 P 点 ∇f = (2 | −1)。哪个方向**下坡**最陡？', en: 'At P, ∇f = (2 | −1). In which direction is the **descent** steepest?' },
      options: [
        { de: '(−2 | 1)/√5', zh: '(−2 | 1)/√5', en: '(−2 | 1)/√5' },
        { de: '(2 | −1)/√5', zh: '(2 | −1)/√5', en: '(2 | −1)/√5' },
        { de: '(1 | 2)/√5', zh: '(1 | 2)/√5', en: '(1 | 2)/√5' }
      ],
      answer: 0,
      explain: { de: 'Steilstes Gefälle in Richtung −∇f. Die Richtung von ∇f selbst ist der steilste Anstieg, und (1 | 2) steht senkrecht dazu, dort ist D = 0.', zh: '下坡最陡的方向是 −∇f。∇f 本身的方向是上升最陡，而 (1 | 2) 与它垂直，该方向 D = 0。', en: 'The steepest descent is along −∇f. The direction of ∇f itself is the steepest ascent, and (1 | 2) is perpendicular to it, where D = 0.' }
    },
    {
      q: { de: 'In P ist ∇f = (0 | 3). Wie groß ist die Steigung in der Richtung φ = 30° (Winkel zur x-Achse)?', zh: '在 P 点 ∇f = (0 | 3)。沿 φ = 30°（与 x 轴的夹角）方向的斜率是多少？', en: 'At P, ∇f = (0 | 3). What is the slope in the direction φ = 30° (angle to the x-axis)?' },
      options: [
        { de: '1,5', zh: '1.5', en: '1.5' },
        { de: 'etwa 2,6', zh: '约 2.6', en: 'about 2.6' },
        { de: '3', zh: '3', en: '3' },
        { de: '0', zh: '0', en: '0' }
      ],
      answer: 0,
      explain: { de: 'D = 0 · cos 30° + 3 · sin 30° = 1,5. Der Winkel zum Gradienten ist hier 60°, nicht 30°.', zh: 'D = 0 · cos 30° + 3 · sin 30° = 1.5。这里与梯度的夹角是 60°，不是 30°。', en: 'D = 0 · cos 30° + 3 · sin 30° = 1.5. The angle to the gradient here is 60°, not 30°.' }
    }
  ],
  ledger: [
    { v: 1.21, calc: () => 2 * Math.exp(-0.5), note: 'hill height and max slope at (1|0)' },
    { v: -1.21, calc: () => -2 * Math.exp(-0.5), note: 'D at phi = 0' },
    { v: 0.5, calc: () => 1 / 2, note: 'f_x of trough at (1|1)' },
    { v: 2, calc: () => 2 * 1, note: 'f_y of trough at (1|1)' },
    { v: 2.06, calc: () => Math.hypot(0.5, 2), note: '|grad f| at (1|1)' },
    { v: 2.06, calc: () => 0.5 * Math.cos(75 * Math.PI / 180) + 2 * Math.sin(75 * Math.PI / 180), note: 'D at 75 deg' },
    { v: 76, calc: () => Math.atan2(2, 0.5) * 180 / Math.PI, note: 'gradient direction' },
    { v: 1.77, calc: () => 2.5 * Math.SQRT1_2, note: 'D at 45 deg' },
    { v: 4.47, calc: () => Math.sqrt(20), note: 'quiz 1' },
    { v: 2.6, calc: () => 3 * Math.cos(Math.PI / 6), note: 'quiz 3 wrong option' },
    { v: 1.5, calc: () => 3 * Math.sin(Math.PI / 6), note: 'quiz 3' }
  ]
});
