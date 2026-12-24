/* A-D16 · Wissen: Chaos, der Lorenz-Attraktor / 混沌：洛伦兹吸引子 / Chaos: the Lorenz attractor */
/* twins as in sims/ode3d.js: RK4, dt 0.005, t = 0 … 40, sampled every 0.01; first time more than 1 apart */
function ad16Apart(le) {
  const F = ([x, y, z]) => [10 * (y - x), x * (28 - z) - y, x * y - 8 / 3 * z], add = (s, k, h) => s.map((v, i) => v + h * k[i]);
  const step = s => { const a = F(s), b = F(add(s, a, 0.0025)), c = F(add(s, b, 0.0025)), d = F(add(s, c, 0.005)); return s.map((v, i) => v + 0.005 / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };
  let p = [1, 1, 1], q = [1 + Math.pow(10, le), 1, 1];
  for (let i = 1; i <= 8000; i++) { p = step(p); q = step(q); if (i % 2 === 0 && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) > 1) return i * 0.005; }
  return -1;
}

Lab.deep({
  id: 'A-D16',
  lead: {
    de: 'Drei einfache [[differentialgleichung|Differentialgleichungen]] ohne jeden Zufall können Bahnen erzeugen, die man auf lange Sicht nicht vorhersagen kann. Der Grund: Winzige Unterschiede im Start wachsen immer weiter an. Das nennt man deterministisches [[chaos]].',
    zh: '三个简单的[[differentialgleichung]]，不含任何随机因素，却能产生长期无法预测的轨道。原因是：初值中极小的差别会不断放大。这叫做确定性[[chaos]]。',
    en: 'Three simple [[differentialgleichung|differential equations]] without any randomness can produce paths that cannot be predicted in the long run. The reason: tiny differences at the start keep growing. This is called deterministic [[chaos]].'
  },
  seen: {
    de: `Das Labor löst die drei Gleichungen x′ = 10 · (y − x), y′ = x · (ρ − z) − y und z′ = x · y − 8z/3. Du hast die Lösung als Bahn im Raum gesehen. Sie startet in (1 | 1 | 1) und läuft bis t = 40. Bei ρ = 28 kreist sie mal um den einen, mal um den anderen „Flügel“.

Dann hast du den Parameter ρ verändert:

• Für ρ < 1 läuft die Bahn in den Ursprung.
• Bei ρ = 10 spiralt sie in einen [[gleichgewicht|Fixpunkt]], nämlich in C₊ = (4,9 | 4,9 | 9).
• Bei ρ = 28 meldet das Labor: „kommt nicht zur Ruhe (chaotisch)“.

Zuletzt kam der **Zwilling**: eine zweite Bahn, die bei x(0) = 1 + ε startet. Das Labor meldet, ab wann die beiden mehr als 1 voneinander entfernt sind:

<table><tr><th>Startunterschied ε</th><th>Trennung ab t ≈</th></tr><tr><td>10⁻²</td><td>14,0</td></tr><tr><td>10⁻⁴</td><td>21,3</td></tr><tr><td>10⁻⁶</td><td>25,2</td></tr><tr><td>10⁻⁸</td><td>27,7</td></tr></table>

Im Diagramm x(t) liegen Blau und Orange lange genau übereinander, danach gehen sie völlig verschiedene Wege. Vor der Trennung ist der Abstand so klein, dass man ihn im Bild nicht sehen kann. Er ist aber da und wächst, mit Schwankungen, im Mittel immer weiter. Bei ρ = 10 dagegen bleiben die Zwillinge beieinander, auch mit einem großen ε wie 10⁻².`,
    zh: `实验室求解三个方程 x′ = 10 · (y − x)、y′ = x · (ρ − z) − y 和 z′ = x · y − 8z/3。你看到了解——空间中的一条轨道。它从 (1 | 1 | 1) 出发，一直计算到 t = 40。当 ρ = 28 时，它时而绕一个“翅膀”转，时而绕另一个转。

接着你改变了参数 ρ：

• ρ < 1 时，轨道趋于原点。
• ρ = 10 时，它螺旋地进入一个[[gleichgewicht|不动点]]，即 C₊ = (4.9 | 4.9 | 9)。
• ρ = 28 时，实验室显示：“不会静止（混沌）”。

最后出现了**双胞胎**：第二条轨道，从 x(0) = 1 + ε 出发。实验室会显示从什么时刻起两者相距超过 1：

<table><tr><th>初值差 ε</th><th>从 t ≈ 起分开</th></tr><tr><td>10⁻²</td><td>14.0</td></tr><tr><td>10⁻⁴</td><td>21.3</td></tr><tr><td>10⁻⁶</td><td>25.2</td></tr><tr><td>10⁻⁸</td><td>27.7</td></tr></table>

在 x(t) 图上，蓝线和橙线长时间完全重合，之后走向截然不同。分开之前距离太小，图上看不出来，但它确实存在，虽有起伏，平均来说却不断增长。相反，当 ρ = 10 时，即使 ε 大到 10⁻²，双胞胎也一直在一起。`,
    en: `The lab solves the three equations x′ = 10 · (y − x), y′ = x · (ρ − z) − y and z′ = x · y − 8z/3. You saw the solution as a path in space. It starts at (1 | 1 | 1) and runs until t = 40. At ρ = 28 it circles sometimes around one "wing", sometimes around the other.

Then you changed the parameter ρ:

• For ρ < 1 the path runs into the origin.
• At ρ = 10 it spirals into a [[gleichgewicht|fixed point]], namely C₊ = (4.9 | 4.9 | 9).
• At ρ = 28 the lab reports: "never comes to rest (chaotic)".

Finally came the **twin**: a second path that starts at x(0) = 1 + ε. The lab reports from which time on the two are more than 1 apart:

<table><tr><th>Start difference ε</th><th>apart from t ≈</th></tr><tr><td>10⁻²</td><td>14.0</td></tr><tr><td>10⁻⁴</td><td>21.3</td></tr><tr><td>10⁻⁶</td><td>25.2</td></tr><tr><td>10⁻⁸</td><td>27.7</td></tr></table>

In the graph of x(t), blue and orange lie exactly on top of each other for a long time, then they go completely different ways. Before they separate, the distance is too small to see in the picture. It is there, though, and, with some ups and downs, keeps growing on average. At ρ = 10, in contrast, the twins stay together, even with a large ε such as 10⁻².`
  },
  why: {
    de: `**Fixpunkte.** Dort bewegt sich nichts, also x′ = y′ = z′ = 0. Aus der ersten Gleichung folgt y = x. Die zweite wird zu x · (ρ − 1 − z) = 0, die dritte zu x² = 8z/3. Also ist entweder x = y = z = 0, oder z = ρ − 1 und x = y = ±√(8(ρ − 1)/3). Die zweite Möglichkeit gibt es nur für ρ > 1: die Punkte C₊ und C₋.

**Warum für ρ < 1 alles im Ursprung endet.** Betrachte V = x²/10 + y² + z², eine Art gewichteten Abstand zum Ursprung. Mit der Kettenregel und den drei Gleichungen ergibt sich

V′ = −2 · (x² − (1 + ρ) · xy + y²) − 16z²/3.

Für 0 < ρ < 1 ist (1 + ρ)/2 kleiner als 1. Dann ist die Klammer positiv, außer wenn x = y = 0 ist. Also nimmt V außerhalb des Ursprungs ständig ab, und die Bahn läuft in den Ursprung.

**Warum dann andere Verhaltensweisen?** Nahe am Ursprung darf man die Produkte x · z und x · y weglassen. Dann bleibt x′ = 10 · (y − x), y′ = ρx − y, und z klingt von selbst ab. Für die ersten beiden Gleichungen sucht man Lösungen der Form e^(μt). Das führt auf μ² + 11μ + 10 · (1 − ρ) = 0. Für ρ > 1 ist das Produkt der beiden Lösungen negativ, also ist eine von ihnen positiv: Eine kleine Abweichung wächst. Deshalb ist für ρ > 1 der Ursprung instabil. Für 1 < ρ < 24,74 sind C₊ und C₋ lokal stabil: Sie ziehen Bahnen an, die nahe genug bei ihnen verlaufen; das zeigt eine Untersuchung der linearisierten Gleichungen (mit [[eigenwert|Eigenwerten]]). Darüber stoßen auch sie ab.

**Warum keine Wiederholung und trotzdem eine Figur?** Die Bahn bleibt in einem beschränkten Bereich. Gleichzeitig schrumpfen Volumina im Raum der Zustände, deshalb sammeln sich die Bahnen auf einer dünnen Figur: dem Attraktor. Bei ρ = 28 ist kein Fixpunkt stabil. Benachbarte Bahnen werden auseinandergezogen und wieder zusammengefaltet, wie beim Teigkneten: Zwei Rosinen, die eng beieinander liegen, sind nach vielmaligem Falten weit getrennt. Würde eine Bahn exakt an einen früheren Punkt zurückkehren, wiederholte sie sich ab dort für immer, denn die Gleichungen legen den weiteren Weg eindeutig fest. Solche geschlossenen Bahnen gibt es zwar, sie sind aber alle instabil: Schon die kleinste Abweichung wächst. Deshalb bleibt eine typische Bahn auf keiner von ihnen.

**Warum braucht es drei Gleichungen?** Bahnen eines solchen Systems können sich nicht schneiden, weil von jedem Punkt nur ein Weg weiterführt. In der Ebene, also bei zwei Gleichungen, versperrt eine geschlossene Kurve anderen Bahnen den Weg; der Satz von Poincaré-Bendixson zeigt, dass dort kein Chaos möglich ist. Erst im Raum kann eine Bahn an einer anderen vorbeilaufen, über oder unter ihr, und sich immer neu verschlingen.

**Modell und Rechnung.** Das Labor rechnet die Bahn näherungsweise in kleinen Zeitschritten. Auch kleine Rechenfehler werden verstärkt. Die genaue Lage des Punktes spät in der Bahn ist deshalb nicht verlässlich, die Gestalt der Figur dagegen schon.`,
    zh: `**不动点。** 在那里什么都不动，即 x′ = y′ = z′ = 0。由第一个方程得 y = x。第二个方程变为 x · (ρ − 1 − z) = 0，第三个变为 x² = 8z/3。所以要么 x = y = z = 0，要么 z = ρ − 1 且 x = y = ±√(8(ρ − 1)/3)。第二种情况只在 ρ > 1 时出现：即点 C₊ 和 C₋。

**为什么 ρ < 1 时一切都归于原点。** 考察 V = x²/10 + y² + z²，它是一种到原点的加权距离。利用链式法则和三个方程可得

V′ = −2 · (x² − (1 + ρ) · xy + y²) − 16z²/3。

当 0 < ρ < 1 时，(1 + ρ)/2 小于 1，因此除 x = y = 0 外括号内为正。所以在原点以外 V 不断减小，轨道趋于原点。

**为什么之后会出现别的行为？** 在原点附近可以忽略乘积项 x · z 和 x · y。这样剩下 x′ = 10 · (y − x)，y′ = ρx − y，而 z 自行衰减。对前两个方程寻找形如 e^(μt) 的解，得到 μ² + 11μ + 10 · (1 − ρ) = 0。当 ρ > 1 时两根之积为负，所以其中一个根为正：微小的偏离会增长。因此 ρ > 1 时原点不稳定。当 1 < ρ < 24.74 时，C₊ 和 C₋ 是局部稳定的：足够靠近它们的轨道会被吸引过去；这可以通过研究线性化后的方程（用[[eigenwert]]）证明。超过这个值，它们也变为排斥。

**为什么永不重复，却仍形成一个图形？** 轨道停留在一个有界区域内。同时状态空间中的体积不断收缩，因此轨道聚集到一个很薄的图形上：吸引子。ρ = 28 时没有任何不动点是稳定的。相邻的轨道被拉开又折叠回来，就像揉面团：两粒紧挨着的葡萄干，经过多次折叠后会相距很远。假如一条轨道精确回到以前经过的某一点，它从那里起就会永远重复，因为方程唯一地确定了以后的路径。这样的闭合轨道确实存在，但全都不稳定：再小的偏离也会增长。所以一条典型的轨道不会停留在其中任何一条上。

**为什么需要三个方程？** 这类方程组的轨道不能相交，因为从每一点出发只有一条路径。在平面上（即两个方程时），闭合曲线会挡住其他轨道的去路；庞加莱–本迪克松定理表明那里不可能出现混沌。只有在空间中，一条轨道才能从另一条的上方或下方绕过，不断重新缠绕。

**模型与计算。** 实验室用很小的时间步长近似计算轨道。微小的计算误差同样会被放大。因此轨道后段某一点的确切位置并不可靠，但图形的整体形状是可靠的。`,
    en: `**Fixed points.** Nothing moves there, so x′ = y′ = z′ = 0. The first equation gives y = x. The second becomes x · (ρ − 1 − z) = 0, the third x² = 8z/3. So either x = y = z = 0, or z = ρ − 1 and x = y = ±√(8(ρ − 1)/3). The second case exists only for ρ > 1: the points C₊ and C₋.

**Why everything ends at the origin for ρ < 1.** Look at V = x²/10 + y² + z², a kind of weighted distance from the origin. The chain rule and the three equations give

V′ = −2 · (x² − (1 + ρ) · xy + y²) − 16z²/3.

For 0 < ρ < 1 the number (1 + ρ)/2 is smaller than 1. Then the bracket is positive unless x = y = 0. So away from the origin V keeps decreasing, and the path runs into the origin.

**Why other behaviour afterwards?** Close to the origin the products x · z and x · y may be neglected. What remains is x′ = 10 · (y − x), y′ = ρx − y, and z dies away by itself. For the first two equations one looks for solutions of the form e^(μt). This leads to μ² + 11μ + 10 · (1 − ρ) = 0. For ρ > 1 the product of the two roots is negative, so one of them is positive: a small deviation grows. That is why the origin is unstable for ρ > 1. For 1 < ρ < 24.74 the points C₊ and C₋ are locally stable: they attract paths that come close enough to them; this follows from studying the linearised equations (with [[eigenwert|eigenvalues]]). Above that value they repel as well.

**Why no repetition and still a figure?** The path stays in a bounded region. At the same time volumes in the space of states shrink, so the paths gather on a thin figure: the attractor. At ρ = 28 no fixed point is stable. Neighbouring paths are stretched apart and folded back, as in kneading dough: two raisins lying close together end up far apart after many folds. If a path returned exactly to an earlier point, it would repeat forever from there, because the equations fix the further way uniquely. Such closed paths do exist, but they are all unstable: even the smallest deviation grows. So a typical path does not stay on any of them.

**Why are three equations needed?** Paths of such a system cannot cross, because only one way leads on from each point. In the plane, that is with two equations, a closed curve blocks other paths; the Poincaré–Bendixson theorem shows that chaos is impossible there. Only in space can a path pass another one above or below and keep tangling anew.

**Model and calculation.** The lab computes the path approximately in small time steps. Small calculation errors are amplified too. The exact position of the point late in the path is therefore not reliable, but the shape of the figure is.`
  },
  formula: {
    intro: {
      de: 'Solange der Abstand δ der beiden Zwillinge klein ist, wächst er im Mittel ungefähr exponentiell. Diese Faustformel beschreibt das Mittel, nicht jeden einzelnen Augenblick.',
      zh: '只要两个双胞胎的距离 δ 还很小，它平均来说大致按指数增长。这个经验公式描述的是平均情况，而不是每一瞬间。',
      en: 'As long as the distance δ between the twins is small, it grows on average roughly exponentially. This rule of thumb describes the average, not every single moment.'
    },
    eq: { de: 'δ(t) ≈ δ₀ · e^(λt)    Δt = ln(k) / λ', zh: 'δ(t) ≈ δ₀ · e^(λt)    Δt = ln(k) / λ', en: 'δ(t) ≈ δ₀ · e^(λt)    Δt = ln(k) / λ' },
    read: {
      de: 'Der Abstand ist etwa der Anfangsabstand mal e hoch Lambda t. Wird der Anfangsfehler um den Faktor k kleiner, gewinnt man im Mittel die Zeit ln k durch Lambda.',
      zh: '距离约等于初始距离乘以 e 的 λt 次方。初始误差缩小为原来的 k 分之一，平均可多赢得 ln k 除以 λ 的时间。',
      en: 'The distance is about the start distance times e to the lambda t. Making the start error k times smaller gains on average the time ln k over lambda.'
    },
    symbols: [
      ['δ₀', { de: 'Anfangsabstand der Zwillinge (hier ε)', zh: '双胞胎的初始距离（这里是 ε）', en: 'start distance of the twins (here ε)' }],
      ['λ', { de: 'mittlere Wachstumsrate (Ljapunow-Exponent), für ρ = 28 etwa 0,9 pro Zeiteinheit', zh: '平均增长率（李雅普诺夫指数），ρ = 28 时约为每时间单位 0.9', en: 'mean growth rate (Lyapunov exponent), about 0.9 per time unit for ρ = 28' }],
      ['k', { de: 'Faktor, um den der Anfangsfehler kleiner wird', zh: '初始误差缩小的倍数', en: 'factor by which the start error is made smaller' }]
    ],
    example: {
      de: 'Von ε = 10⁻⁶ zu 10⁻⁸ ist k = 100. Im Mittel gewinnt man Δt = ln 100 / 0,9 ≈ 5,1 Zeiteinheiten. In deinem Versuch waren es 27,7 − 25,2 = 2,5. Von 10⁻⁴ zu 10⁻⁶ waren es 3,9. Einzelne Versuche streuen, weil die Wachstumsrate unterwegs schwankt. Auf jeden Fall gilt: 100-mal genauer bringt nur wenige Zeiteinheiten mehr, nicht 100-mal so viel Zeit.',
      zh: '从 ε = 10⁻⁶ 到 10⁻⁸，k = 100。平均可多赢得 Δt = ln 100 / 0.9 ≈ 5.1 个时间单位。在你的实验中是 27.7 − 25.2 = 2.5。从 10⁻⁴ 到 10⁻⁶ 是 3.9。单次实验会有起伏，因为增长率在途中不断变化。无论如何：精确 100 倍只多换来几个时间单位，而不是 100 倍的时间。',
      en: 'From ε = 10⁻⁶ to 10⁻⁸ we have k = 100. On average this gains Δt = ln 100 / 0.9 ≈ 5.1 time units. In your run it was 27.7 − 25.2 = 2.5. From 10⁻⁴ to 10⁻⁶ it was 3.9. Single runs scatter because the growth rate varies along the way. In any case: 100 times more precise buys only a few more time units, not 100 times as much time.'
    },
    deeper: {
      de: `**Volumenschrumpfung.** Ein kleines Volumen W von Startpunkten verändert sich mit der Rate W′ = div F · W, wobei div F die Summe der partiellen Ableitungen ∂x′/∂x + ∂y′/∂y + ∂z′/∂z ist. Hier ist div F = −10 − 1 − 8/3 = −41/3, also W(t) = W(0) · e^(−41t/3). Das Volumen wird sehr schnell fast null. Trotzdem können sich die Punkte in einer Richtung voneinander entfernen, wenn sie in einer anderen noch stärker zusammenrücken.`,
      zh: `**体积收缩。** 由一小块初值点组成的体积 W 按 W′ = div F · W 变化，其中 div F 是偏导数之和 ∂x′/∂x + ∂y′/∂y + ∂z′/∂z。这里 div F = −10 − 1 − 8/3 = −41/3，所以 W(t) = W(0) · e^(−41t/3)。体积很快几乎变为零。尽管如此，这些点仍可在一个方向上彼此远离，只要在另一个方向上靠得更紧。`,
      en: `**Shrinking volume.** A small volume W of start points changes at the rate W′ = div F · W, where div F is the sum of partial derivatives ∂x′/∂x + ∂y′/∂y + ∂z′/∂z. Here div F = −10 − 1 − 8/3 = −41/3, so W(t) = W(0) · e^(−41t/3). The volume quickly becomes almost zero. Still, the points can move apart in one direction if they move together even more strongly in another.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Chaos bedeutet Zufall.“', zh: '“混沌就是随机。”', en: '"Chaos means randomness."' },
      fix: {
        de: 'Die Gleichungen enthalten keinen Zufall. Aus exakt demselben Start folgt immer exakt dieselbe Bahn. Unvorhersagbar wird sie, weil man den Start nie beliebig genau kennt.',
        zh: '方程中没有任何随机因素。从完全相同的初值出发，总得到完全相同的轨道。它之所以不可预测，是因为初值永远无法无限精确地知道。',
        en: 'The equations contain no randomness. Exactly the same start always gives exactly the same path. It becomes unpredictable because the start is never known with unlimited precision.'
      }
    },
    {
      claim: { de: '„Unterhalb von ρ ≈ 24,7 kommt jede Bahn sofort zur Ruhe.“', zh: '“当 ρ 低于约 24.7 时，任何轨道都很快静止。”', en: '"Below ρ ≈ 24.7 every path comes to rest quickly."' },
      fix: {
        de: 'Für 1 < ρ < 24,7 sind C₊ und C₋ zwar stabil, aber nur lokal: Bahnen, die nahe genug bei ihnen verlaufen, laufen hinein. Von weiter weg kann eine Bahn aber lange umherirren. Bei ρ = 22 zeigt das Labor bis t = 40 noch „kommt nicht zur Ruhe“.',
        zh: '当 1 < ρ < 24.7 时，C₊ 和 C₋ 确实稳定，但只是局部稳定：足够靠近它们的轨道会进入其中。但从较远处出发的轨道可能长时间游荡。ρ = 22 时，直到 t = 40 实验室仍显示“不会静止”。',
        en: 'For 1 < ρ < 24.7, C₊ and C₋ are indeed stable, but only locally: paths close enough to them run in. From farther away, however, a path can wander for a long time. At ρ = 22 the lab still reports "never comes to rest" up to t = 40.'
      }
    },
    {
      claim: { de: '„Mit genug Rechenleistung kann man jede Vorhersage beliebig weit treiben.“', zh: '“只要算力足够，预测可以无限延长。”', en: '"With enough computing power any forecast can be pushed as far as you like."' },
      fix: {
        de: 'Rechenleistung hilft nur gegen Rechenfehler. Der Fehler in den Messwerten wächst trotzdem exponentiell. Für jede weitere gleich lange Zeitspanne muss man um denselben Faktor genauer messen.',
        zh: '算力只能减小计算误差。测量值中的误差仍然指数增长。每多预报一段同样长的时间，测量精度就要再提高同样的倍数。',
        en: 'Computing power only helps against calculation errors. The error in the measured values still grows exponentially. Every further time span of the same length requires measurements more precise by the same factor.'
      }
    },
    {
      claim: { de: '„Weil man die Bahn nicht vorhersagen kann, weiß man gar nichts über sie.“', zh: '“既然无法预测轨道，就对它一无所知。”', en: '"Since the path cannot be predicted, nothing is known about it."' },
      fix: {
        de: 'Man weiß nicht, wo der Punkt zu einer späten Zeit genau ist. Man weiß aber, dass er nahe dem Attraktor bleibt und wie dessen Form aussieht.',
        zh: '我们不知道很晚时刻该点的确切位置，但知道它停留在吸引子附近，也知道吸引子的形状。',
        en: 'We do not know exactly where the point is at a late time. But we know that it stays near the attractor and what its shape looks like.'
      }
    }
  ],
  life: {
    de: `Edward Lorenz beschrieb dieses Verhalten 1963 an einem stark vereinfachten Modell für aufsteigende warme Luft. Das echte Wetter ist viel komplizierter, aber ebenfalls empfindlich gegenüber dem Anfangszustand. Deshalb liegt die Grenze für Vorhersagen des Wetters an einem bestimmten Tag bei ungefähr zwei Wochen. Wetterdienste rechnen viele Zwillinge mit leicht veränderten Startwerten: Laufen sie zusammen, ist die Vorhersage sicherer; laufen sie auseinander, ist sie unsicher.

Auch ein Doppelpendel, das weit ausschwingt, kann sich chaotisch verhalten.

In der nächsten Lektion „Quadriken: Flächen zweiten Grades“ untersuchst du Flächen im Raum, die durch Gleichungen zweiten Grades beschrieben werden.`,
    zh: `1963 年，爱德华·洛伦兹用一个大大简化的上升暖空气模型描述了这种行为。真实的天气复杂得多，但同样对初始状态很敏感。因此，预报某一天具体天气的极限大约是两周。气象部门会用略微改变的初值计算许多“双胞胎”：如果它们彼此靠近，预报就比较可靠；如果它们分散开来，预报就不确定。

大幅摆动的双摆也可能表现出混沌行为。

在下一课“二次曲面”中，你将研究空间中由二次方程描述的曲面。`,
    en: `In 1963 Edward Lorenz described this behaviour using a strongly simplified model of rising warm air. Real weather is far more complicated, but it is also sensitive to the initial state. That is why the limit for forecasting the weather on a particular day is about two weeks. Weather services compute many twins with slightly changed start values: if they stay together, the forecast is more reliable; if they spread apart, it is uncertain.

A double pendulum swinging widely can also behave chaotically.

In the next lesson, "Quadrics: surfaces of degree two", you study surfaces in space described by equations of degree two.`
  },
  quiz: [
    {
      q: { de: 'Welche Punkte sind für ρ = 7 die Fixpunkte C₊ und C₋?', zh: 'ρ = 7 时，不动点 C₊ 和 C₋ 是哪两个点？', en: 'For ρ = 7, which points are the fixed points C₊ and C₋?' },
      options: [
        { de: '(4 | 4 | 6) und (−4 | −4 | 6)', zh: '(4 | 4 | 6) 和 (−4 | −4 | 6)', en: '(4 | 4 | 6) and (−4 | −4 | 6)' },
        { de: '(4 | 4 | 7) und (−4 | −4 | 7)', zh: '(4 | 4 | 7) 和 (−4 | −4 | 7)', en: '(4 | 4 | 7) and (−4 | −4 | 7)' },
        { de: '(4 | −4 | 6) und (−4 | 4 | 6)', zh: '(4 | −4 | 6) 和 (−4 | 4 | 6)', en: '(4 | −4 | 6) and (−4 | 4 | 6)' },
        { de: '(16 | 16 | 6) und (−16 | −16 | 6)', zh: '(16 | 16 | 6) 和 (−16 | −16 | 6)', en: '(16 | 16 | 6) and (−16 | −16 | 6)' }
      ],
      answer: 0,
      explain: { de: 'z = ρ − 1 = 6 und x = y = ±√(8 · 6/3) = ±√16 = ±4.', zh: 'z = ρ − 1 = 6，x = y = ±√(8 × 6/3) = ±√16 = ±4。', en: 'z = ρ − 1 = 6 and x = y = ±√(8 · 6/3) = ±√16 = ±4.' }
    },
    {
      q: { de: 'Bei ρ = 28 startet eine Bahn exakt in (0 | 0 | 5). Was passiert?', zh: 'ρ = 28 时，一条轨道恰好从 (0 | 0 | 5) 出发。会发生什么？', en: 'At ρ = 28 a path starts exactly at (0 | 0 | 5). What happens?' },
      options: [
        { de: 'Sie läuft entlang der z-Achse in den Ursprung.', zh: '它沿 z 轴趋于原点。', en: 'It runs along the z-axis into the origin.' },
        { de: 'Sie läuft chaotisch um beide Flügel.', zh: '它绕两个翅膀混沌地运动。', en: 'It circles chaotically around both wings.' },
        { de: 'Sie bleibt für immer in (0 | 0 | 5).', zh: '它永远停在 (0 | 0 | 5)。', en: 'It stays at (0 | 0 | 5) forever.' }
      ],
      answer: 0,
      explain: { de: 'Mit x = y = 0 ist x′ = 0, y′ = 0 und z′ = −8z/3. Also bleibt x = y = 0, und z = 5 · e^(−8t/3) geht gegen null. Das Chaos betrifft nicht jeden Startpunkt.', zh: '当 x = y = 0 时，x′ = 0，y′ = 0，z′ = −8z/3。所以始终 x = y = 0，而 z = 5 · e^(−8t/3) 趋于零。并非每个初始点都走向混沌。', en: 'With x = y = 0 we have x′ = 0, y′ = 0 and z′ = −8z/3. So x = y = 0 remains and z = 5 · e^(−8t/3) tends to zero. Not every start point leads to chaos.' }
    },
    {
      q: { de: 'Ein Modell hat δ(t) = δ₀ · e^(0,9t). Der Anfangsfehler δ₀ wird 1000-mal kleiner. Um wie viel später erreicht δ denselben Wert?', zh: '某模型中 δ(t) = δ₀ · e^(0.9t)。初始误差 δ₀ 缩小为原来的 1000 分之一。δ 达到同一数值的时间推迟多少？', en: 'A model has δ(t) = δ₀ · e^(0.9t). The start error δ₀ is made 1000 times smaller. How much later does δ reach the same value?' },
      options: [
        { de: 'um etwa 7,7 Zeiteinheiten', zh: '大约 7.7 个时间单位', en: 'about 7.7 time units' },
        { de: 'um etwa 1000 Zeiteinheiten', zh: '大约 1000 个时间单位', en: 'about 1000 time units' },
        { de: 'nach der 1000-fachen Zeit', zh: '需要原来 1000 倍的时间', en: 'after 1000 times the time' }
      ],
      answer: 0,
      explain: { de: 'Δt = ln 1000 / 0,9 ≈ 6,9 / 0,9 ≈ 7,7.', zh: 'Δt = ln 1000 / 0.9 ≈ 6.9 / 0.9 ≈ 7.7。', en: 'Δt = ln 1000 / 0.9 ≈ 6.9 / 0.9 ≈ 7.7.' }
    }
  ],
  ledger: [
    { v: 4.9, calc: () => Math.sqrt(8 / 3 * 9), note: 'C+ x,y at rho 10' },
    { v: 9, calc: () => 10 - 1, note: 'C+ z at rho 10' },
    { v: 14.0, calc: () => ad16Apart(-2), note: 'sim divergence time le=-2, rho 28' },
    { v: 21.3, calc: () => ad16Apart(-4), note: 'sim divergence time le=-4, rho 28' },
    { v: 25.2, calc: () => ad16Apart(-6), note: 'sim divergence time le=-6, rho 28' },
    { v: 27.7, calc: () => ad16Apart(-8), note: 'sim divergence time le=-8, rho 28' },
    { v: 24.74, calc: () => 10 * (10 + 8 / 3 + 3) / (10 - 8 / 3 - 1), note: 'Hopf value of rho' },
    { v: 5.1, calc: () => Math.log(100) / 0.9, note: 'mean gain for factor 100' },
    { v: 2.5, calc: () => ad16Apart(-8) - ad16Apart(-6), note: 'lab gain 1e-6 to 1e-8' },
    { v: 3.9, calc: () => ad16Apart(-6) - ad16Apart(-4), note: 'lab gain 1e-4 to 1e-6' },
    { v: 7.7, calc: () => Math.log(1000) / 0.9, note: 'quiz 3' },
    { v: 6.9, calc: () => Math.log(1000), note: 'ln 1000' }
  ]
});
