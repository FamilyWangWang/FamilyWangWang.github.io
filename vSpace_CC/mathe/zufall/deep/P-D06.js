/* P-D06 · Wissen: Zwei Merkmale: Korrelation / 两个变量：相关 / Two variables: correlation */
(() => {
// same 400 seeded pairs as in sims/stoch3d.js
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const sampleR = rho => {
  const g = rng(7), P = [];
  for (let i = 0; i < 400; i++) { const u1 = g() || 1e-9, u2 = g(), m = Math.sqrt(-2 * Math.log(u1)), u = m * Math.cos(2 * Math.PI * u2), v = m * Math.sin(2 * Math.PI * u2); P.push([u, rho * u + Math.sqrt(1 - rho * rho) * v]); }
  const mx = P.reduce((a, p) => a + p[0], 0) / 400, my = P.reduce((a, p) => a + p[1], 0) / 400;
  let xy = 0, xx = 0, yy = 0; P.forEach(([x, y]) => { xy += (x - mx) * (y - my); xx += (x - mx) ** 2; yy += (y - my) ** 2; });
  return xy / Math.sqrt(xx * yy);
};
const peak = rho => 1 / (2 * Math.PI * Math.sqrt(1 - rho * rho));

Lab.deep({
  id: 'P-D06',
  lead: {
    de: 'Zwei Größen an derselben Person oder Sache können gemeinsam steigen, gegenläufig sein oder nichts miteinander zu tun haben. Der [[korrelation|Korrelationskoeffizient]] fasst das in einer Zahl zwischen −1 und 1 zusammen: Das Vorzeichen gibt die Richtung an, der Betrag, wie eng die Punkte an einer Geraden liegen. Über Ursache und Wirkung sagt er nichts.',
    zh: '同一个人或同一事物的两个量，可能一起增大，可能一增一减，也可能毫无关系。[[korrelation]]系数用一个 −1 到 1 之间的数来概括：正负号表示方向，绝对值表示点靠近一条直线的紧密程度。它并不说明因果。',
    en: 'Two quantities of the same person or object may rise together, move in opposite directions or have nothing to do with each other. The [[korrelation|correlation]] coefficient sums this up in one number between −1 and 1: the sign gives the direction, the absolute value how closely the points follow a line. It says nothing about cause and effect.'
  },
  seen: {
    de: `Im Labor sind x und y **standardisiert** und gemeinsam [[normalverteilung|normalverteilt]]: beide mit [[erwartungswert|Erwartungswert]] 0 und [[standardabweichung|Standardabweichung]] 1. Der bunte Hügel ist die Dichte der gemeinsamen Verteilung, also das Modell. Die 400 Punkte darunter sind eine Stichprobe aus diesem Modell.

Bei **ρ = 0** war der Hügel rund und die Punktwolke ohne Richtung. Als du **ρ = 0,8** eingestellt hast, wurde daraus ein schmaler Rücken entlang der Diagonale. Bei **ρ = −0,8** lag derselbe Rücken quer: Er fällt von links oben nach rechts unten. Die rote Gerade y = ρ · x drehte sich jedes Mal mit. Du konntest die räumliche Ansicht mit der Maus drehen: Von oben erkennt man die Form der Punktwolke am besten, von der Seite die Höhe des Hügels. Die Farbe zeigt die Dichte: Blau bedeutet niedrig, Grün und Gelb bedeuten höher. Wo der Hügel hoch ist, liegen die Punkte im Mittel dichter.

Die Anzeige nennt neben dem eingestellten ρ auch den Wert r, der aus den 400 Punkten berechnet ist. Die Gipfelhöhe in der letzten Spalte zeigt das Labor nicht als Zahl; sie ist aus dem Modell berechnet:

<table><tr><th>ρ (Modell)</th><th>r (Stichprobe)</th><th>Gipfelhöhe des Hügels</th></tr><tr><td>0</td><td>−0,01</td><td>0,16</td></tr><tr><td>0,5</td><td>0,50</td><td>0,18</td></tr><tr><td>0,8</td><td>0,81</td><td>0,27</td></tr><tr><td>−0,8</td><td>−0,81</td><td>0,27</td></tr></table>

r liegt nahe bei ρ, muss aber nicht genau damit übereinstimmen. Eine andere Stichprobe ergäbe etwas andere Werte. Beachte auch: Die rote Gerade gehört zum Modell. Sie ist nicht nachträglich an die 400 Punkte angepasst.`,
    zh: `实验室中的 x 和 y 已经**标准化**，并且联合[[normalverteilung]]：两者的[[erwartungswert]]都是 0，[[standardabweichung]]都是 1。彩色小山是联合分布的密度，也就是模型。下面的 400 个点是从这个模型中抽取的样本。

**ρ = 0** 时小山是圆的，点云没有方向。把 ρ 设为 **0.8** 后，它变成沿对角线的窄山脊。**ρ = −0.8** 时，同样的山脊横了过来：从左上向右下倾斜。红色直线 y = ρ · x 每次都跟着转动。你可以旋转三维图：从上方看点云的形状最清楚，从侧面看小山的高度最清楚。颜色表示密度：蓝色低，绿色和黄色较高。小山高的地方，点平均来说更密。

读数区除了你设定的 ρ，还给出由 400 个点算出的值 r。最后一列的峰高在实验室中没有以数字显示，是由模型算出的：

<table><tr><th>ρ（模型）</th><th>r（样本）</th><th>小山峰高</th></tr><tr><td>0</td><td>−0.01</td><td>0.16</td></tr><tr><td>0.5</td><td>0.50</td><td>0.18</td></tr><tr><td>0.8</td><td>0.81</td><td>0.27</td></tr><tr><td>−0.8</td><td>−0.81</td><td>0.27</td></tr></table>

r 接近 ρ，但不一定完全相等。换一个样本，数值会略有不同。还要注意：红色直线属于模型，并不是事后根据这 400 个点拟合出来的。`,
    en: `In the lab x and y are **standardised** and jointly [[normalverteilung|normally distributed]]: both have [[erwartungswert|expected value]] 0 and [[standardabweichung|standard deviation]] 1. The coloured hill is the density of the joint distribution, that is the model. The 400 points below it are a sample from this model.

At **ρ = 0** the hill was round and the point cloud had no direction. When you set **ρ = 0.8** it became a narrow ridge along the diagonal. At **ρ = −0.8** the same ridge lay crosswise: it falls from top left to bottom right. The red line y = ρ · x turned with it each time. You could rotate the view in space: from above the shape of the point cloud is clearest, from the side the height of the hill. The colour shows the density: blue means low, green and yellow mean higher. Where the hill is high, the points are on average denser.

Besides the ρ you set, the readout also gives the value r calculated from the 400 points. The lab does not show the peak height in the last column as a number; it is calculated from the model:

<table><tr><th>ρ (model)</th><th>r (sample)</th><th>peak height of the hill</th></tr><tr><td>0</td><td>−0.01</td><td>0.16</td></tr><tr><td>0.5</td><td>0.50</td><td>0.18</td></tr><tr><td>0.8</td><td>0.81</td><td>0.27</td></tr><tr><td>−0.8</td><td>−0.81</td><td>0.27</td></tr></table>

r is close to ρ but need not be exactly equal to it. Another sample would give slightly different values. Note also: the red line belongs to the model. It has not been fitted to the 400 points afterwards.`
  },
  why: {
    de: `**Woher kommt die Punktwolke?** Man nimmt zwei unabhängige, standardnormalverteilte Zahlen u und v und setzt x = u und y = ρ · u + √(1 − ρ²) · v. Ein Teil von y ist also von x „geerbt“, der Rest ist eigener Zufall. Wegen der Unabhängigkeit addieren sich die Varianzen: ρ² + (1 − ρ²) = 1. So hat auch y die Standardabweichung 1. Außerdem haben beide den Erwartungswert 0. Der Erwartungswert des Produkts ist E(x · y) = ρ · E(u²) + √(1 − ρ²) · E(u · v) = ρ · 1 + 0 = ρ. Bei standardisierten Größen ist genau das der Korrelationskoeffizient.

**Warum wird der Hügel schmal?** Hältst du x fest, so schwankt y nur noch durch den zweiten Teil: um den Mittelwert ρ · x mit der Standardabweichung √(1 − ρ²). Bei ρ = 0,8 sind das nur 0,6 statt 1. Je näher |ρ| an 1 liegt, desto kleiner ist dieser Rest, desto enger liegen die Punkte an der Geraden. Weil die gesamte Wahrscheinlichkeit immer 1 bleibt, muss ein schmalerer Hügel höher werden.

**Warum liegt ein Korrelationskoeffizient immer zwischen −1 und 1?** Nimm zwei beliebige standardisierte Größen mit E(x · y) = ρ. Für jede Zahl b ist der Erwartungswert von (y − b · x)² nicht negativ, denn es ist ein Quadrat. Ausmultipliziert ergibt sich 1 − 2bρ + b² = (b − ρ)² + 1 − ρ². Setzt man b = ρ, bleibt 1 − ρ² ≥ 0, also |ρ| ≤ 1. Für r aus einer Stichprobe geht die Rechnung genauso, mit Mittelwerten über alle Paare statt Erwartungswerten.

**Dieselbe Rechnung erklärt die Gerade:** Der mittlere quadratische Fehler der Vorhersage y ≈ b · x ist am kleinsten, wenn die Klammer (b − ρ)² null ist, also für b = ρ.

**Warum „Regression zur Mitte“?** Vorhergesagt wird ρ · x, und wegen |ρ| < 1 ist das betragsmäßig kleiner als x (für x ≠ 0). Wer in einer Größe extrem ist, ist in der anderen **im Mittel** weniger extrem. Alltagsvergleich: Nach einer außergewöhnlich guten Klassenarbeit, bei der auch Glück im Spiel war, fällt die nächste meist etwas normaler aus. Im Einzelfall kann es anders kommen.`,
    zh: `**点云是怎么来的？** 取两个相互独立、服从标准正态分布的数 u 和 v，令 x = u，y = ρ · u + √(1 − ρ²) · v。也就是说，y 的一部分是从 x “继承”来的，其余是它自己的随机性。由于独立，方差可以相加：ρ² + (1 − ρ²) = 1，所以 y 的标准差也是 1。另外，两者的期望都是 0。乘积的期望是 E(x · y) = ρ · E(u²) + √(1 − ρ²) · E(u · v) = ρ · 1 + 0 = ρ。对标准化的量，这正是相关系数。

**小山为什么会变窄？** 固定 x，y 就只靠第二部分波动：以 ρ · x 为均值，标准差为 √(1 − ρ²)。ρ = 0.8 时它只有 0.6，而不是 1。|ρ| 越接近 1，这个剩余部分越小，点就越贴近直线。由于总概率始终为 1，小山变窄就必然变高。

**相关系数为什么总在 −1 和 1 之间？** 取任意两个标准化的量，记 E(x · y) = ρ。对任意数 b，(y − b · x)² 是平方，它的期望不会是负数。展开得 1 − 2bρ + b² = (b − ρ)² + 1 − ρ²。取 b = ρ，剩下 1 − ρ² ≥ 0，所以 |ρ| ≤ 1。对样本的 r，计算方法相同，只是用所有数据对的平均值代替期望。

**同一个计算也解释了那条直线：** 用 y ≈ b · x 做预测时，当括号项 (b − ρ)² 为零，即 b = ρ 时，均方误差最小。

**为什么叫“向均值回归”？** 预测值是 ρ · x，因为 |ρ| < 1，它的绝对值比 x 小（x ≠ 0 时）。一个量很极端的人，另一个量**平均来说**没有那么极端。生活中的比喻：某次考试发挥得特别好（其中有运气成分），下一次通常会回到比较平常的水平。个别情况当然可能不同。`,
    en: `**Where does the point cloud come from?** Take two independent standard normal numbers u and v and set x = u and y = ρ · u + √(1 − ρ²) · v. So one part of y is “inherited” from x, the rest is chance of its own. Because of independence the variances add: ρ² + (1 − ρ²) = 1. So y also has standard deviation 1. Moreover both have expected value 0. The expected value of the product is E(x · y) = ρ · E(u²) + √(1 − ρ²) · E(u · v) = ρ · 1 + 0 = ρ. For standardised quantities this is exactly the correlation coefficient.

**Why does the hill become narrow?** If you fix x, y varies only through the second part: around the mean ρ · x with standard deviation √(1 − ρ²). At ρ = 0.8 that is only 0.6 instead of 1. The closer |ρ| is to 1, the smaller this remainder and the closer the points lie to the line. Since the total probability always stays 1, a narrower hill has to be taller.

**Why is a correlation coefficient always between −1 and 1?** Take any two standardised quantities with E(x · y) = ρ. For every number b the expected value of (y − b · x)² is not negative, because it is a square. Expanding gives 1 − 2bρ + b² = (b − ρ)² + 1 − ρ². With b = ρ what remains is 1 − ρ² ≥ 0, so |ρ| ≤ 1. For r from a sample the calculation is the same, with averages over all pairs instead of expected values.

**The same calculation explains the line:** the mean squared error of the prediction y ≈ b · x is smallest when the term (b − ρ)² is zero, that is for b = ρ.

**Why “regression to the mean”?** The prediction is ρ · x, and since |ρ| < 1 its absolute value is smaller than that of x (for x ≠ 0). Someone extreme in one quantity is **on average** less extreme in the other. Everyday comparison: after an exceptionally good test, where luck also played a part, the next one usually turns out a bit more normal. In a single case it may go differently.`
  },
  formula: {
    intro: {
      de: 'Aus n Wertepaaren berechnet man zuerst beide Mittelwerte. Dann prüft man für jedes Paar, ob x und y auf derselben Seite ihres Mittelwerts liegen (Produkt positiv) oder auf verschiedenen Seiten (Produkt negativ).',
      zh: '对 n 对数据，先求出两个均值。然后逐对检查：x 和 y 是在各自均值的同一侧（乘积为正），还是在不同侧（乘积为负）。',
      en: 'From n pairs of values you first calculate both means. Then for each pair you check whether x and y lie on the same side of their mean (product positive) or on different sides (product negative).'
    },
    eq: 'r = Σ(xᵢ − x̄)(yᵢ − ȳ) / √( Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)² )    y = ρ · x',
    read: {
      de: 'r ist die Summe der Abweichungsprodukte, geteilt durch die Wurzel aus dem Produkt der beiden Quadratsummen. Im standardisierten Modell lautet die Ausgleichsgerade y gleich Rho mal x.',
      zh: 'r 等于离差乘积之和除以两个离差平方和之积的平方根。在标准化模型中，回归直线是 y 等于 ρ 乘 x。',
      en: 'r is the sum of the products of the deviations, divided by the square root of the product of the two sums of squares. In the standardised model the regression line is y equals rho times x.'
    },
    symbols: [
      ['xᵢ, yᵢ', { de: 'das i-te Wertepaar', zh: '第 i 对数据', en: 'the i-th pair of values' }],
      ['x̄, ȳ', { de: 'Mittelwerte der Stichprobe', zh: '样本均值', en: 'sample means' }],
      ['r', { de: 'Korrelationskoeffizient der Stichprobe, ohne Einheit', zh: '样本相关系数，无单位', en: 'correlation coefficient of the sample, no unit' }],
      ['ρ', { de: 'Korrelationskoeffizient des Modells, ohne Einheit', zh: '模型相关系数，无单位', en: 'correlation coefficient of the model, no unit' }],
      ['y = ρ · x', { de: 'Ausgleichsgerade für standardisierte Größen', zh: '标准化量的回归直线', en: 'regression line for standardised quantities' }]
    ],
    example: {
      de: 'Stelle ρ = 0,8 ein und nimm jemanden mit x = 2, also zwei Standardabweichungen über dem Mittel. Vorhersage: y = 0,8 · 2 = 1,6. Die Streuung um diesen Wert ist √(1 − 0,8²) = 0,6. Im Modell liegen deshalb rund 68 % der y-Werte zu x = 2 zwischen 1,0 und 2,2.',
      zh: '设 ρ = 0.8，某人的 x = 2，即比均值高两个标准差。预测值：y = 0.8 · 2 = 1.6。围绕它的离散程度是 √(1 − 0.8²) = 0.6。因此在模型中，x = 2 对应的 y 值约有 68 % 落在 1.0 与 2.2 之间。',
      en: 'Set ρ = 0.8 and take someone with x = 2, two standard deviations above the mean. Prediction: y = 0.8 · 2 = 1.6. The spread around this value is √(1 − 0.8²) = 0.6. So in the model about 68 % of the y values for x = 2 lie between 1.0 and 2.2.'
    },
    deeper: {
      de: 'Die Höhenlinien des Hügels erfüllen x² − 2ρxy + y² = const. Auf der Diagonale y = x wird daraus 2(1 − ρ) · x², auf y = −x dagegen 2(1 + ρ) · x². Es sind Ellipsen, deren Achsen auf diesen Diagonalen liegen. Die Länge der Achse auf y = x geteilt durch die der Achse auf y = −x ist √((1 + ρ) / (1 − ρ)), bei ρ = 0,8 also 3. Der Gipfel hat die Höhe 1 / (2π · √(1 − ρ²)).\n\nSind x und y noch nicht standardisiert, rechnet man z = (x − μ) / σ. In den ursprünglichen Einheiten hat die Gerade die Steigung ρ · σ_y / σ_x.',
      zh: '小山的等高线满足 x² − 2ρxy + y² = 常数。在对角线 y = x 上左边变为 2(1 − ρ) · x²，在 y = −x 上则变为 2(1 + ρ) · x²。等高线是椭圆，其轴位于这两条对角线上。y = x 上的轴长除以 y = −x 上的轴长等于 √((1 + ρ) / (1 − ρ))，ρ = 0.8 时为 3。峰高为 1 / (2π · √(1 − ρ²))。\n\n如果 x 和 y 尚未标准化，就先计算 z = (x − μ) / σ。在原来的单位中，直线的斜率是 ρ · σ_y / σ_x。',
      en: 'The contour lines of the hill satisfy x² − 2ρxy + y² = const. On the diagonal y = x this becomes 2(1 − ρ) · x², on y = −x it becomes 2(1 + ρ) · x². They are ellipses with their axes on these diagonals. The length of the axis on y = x divided by that of the axis on y = −x is √((1 + ρ) / (1 − ρ)), so 3 at ρ = 0.8. The peak has height 1 / (2π · √(1 − ρ²)).\n\nIf x and y are not yet standardised, calculate z = (x − μ) / σ. In the original units the line has slope ρ · σ_y / σ_x.'
    }
  },
  mistakes: [
    { claim: { de: '„Starke Korrelation beweist, dass x die Ursache von y ist.“', zh: '“强相关证明 x 是 y 的原因。”', en: '“A strong correlation proves that x causes y.”' },
      fix: { de: 'r beschreibt nur, wie die Werte zusammen auftreten, und ist in x und y symmetrisch. Ursache kann y sein, eine dritte Größe oder auch der Zufall einer kleinen Stichprobe.', zh: 'r 只描述数值如何一起出现，并且对 x 和 y 是对称的。原因可能是 y，可能是第三个量，也可能只是小样本带来的偶然。', en: 'r only describes how the values occur together and is symmetric in x and y. The cause may be y, a third quantity or just the chance of a small sample.' } },
    { claim: { de: '„r = 0 bedeutet, dass die Größen nichts miteinander zu tun haben.“', zh: '“r = 0 说明两个量毫无关系。”', en: '“r = 0 means the quantities have nothing to do with each other.”' },
      fix: { de: 'r misst nur den linearen Zusammenhang. Liegen Punkte symmetrisch auf einer Parabel, ist r = 0, obwohl y vollständig durch x bestimmt ist. Bei gemeinsam normalverteilten Größen wie im Labor folgt aus ρ = 0 dagegen die Unabhängigkeit; allgemein gilt das nicht.', zh: 'r 只衡量线性关系。如果点对称地分布在抛物线上，r = 0，尽管 y 完全由 x 决定。不过，对像实验室中那样联合正态分布的量，ρ = 0 确实意味着独立；一般情况下则不成立。', en: 'r only measures the linear relationship. If points lie symmetrically on a parabola, r = 0 although y is completely determined by x. For jointly normal quantities as in the lab, however, ρ = 0 does imply independence; in general it does not.' } },
    { claim: { de: '„ρ ist die Steigung der Ausgleichsgeraden, immer.“', zh: '“ρ 永远是回归直线的斜率。”', en: '“ρ is always the slope of the regression line.”' },
      fix: { de: 'Das gilt, wenn beide Größen dieselbe Standardabweichung haben, etwa nach dem Standardisieren. Sonst ist die Steigung ρ · σ_y / σ_x und hängt von den Einheiten ab, ρ selbst aber nicht.', zh: '当两个量的标准差相同时（例如标准化之后）才成立。否则斜率是 ρ · σ_y / σ_x，它随单位而变，而 ρ 本身不变。', en: 'This holds when both quantities have the same standard deviation, for instance after standardising. Otherwise the slope is ρ · σ_y / σ_x and depends on the units, while ρ itself does not.' } }
  ],
  life: {
    de: `Francis Galton untersuchte im 19. Jahrhundert Körpergrößen: Kinder sehr großer Eltern sind im Mittel auch groß, aber weniger extrem als die Eltern.

In der Medizin fällt oft auf, dass zwei Dinge zusammen auftreten. Ob eines das andere verursacht, prüft man möglichst mit Versuchen, bei denen der Zufall entscheidet, wer die Behandlung bekommt. Und bei der Geldanlage schwankt eine Mischung aus schwach korrelierten Anlagen weniger als eine aus Anlagen, die sich fast gleich bewegen (bei sonst gleichen Schwankungen und Anteilen).

Als Nächstes nutzt du Zufallspunkte zum Messen: in der Lektion „Monte-Carlo: Volumen durch Zufall“.`,
    zh: `19 世纪，弗朗西斯·高尔顿研究过身高：个子很高的父母，其子女平均来说也高，但没有父母那么极端。

医学中常常发现两件事一起出现。要判断其中一件是否导致另一件，最好做试验，由随机决定谁接受治疗。在投资中，弱相关资产的组合，其波动小于走势几乎相同的资产组合（在各自波动和占比相同的条件下）。

接下来你将用随机点来做测量：课程“蒙特卡罗：用随机求体积”。`,
    en: `In the 19th century Francis Galton studied body heights: children of very tall parents are on average tall too, but less extreme than their parents.

In medicine one often notices that two things occur together. Whether one causes the other is tested, where possible, with trials in which chance decides who gets the treatment. And in investing, a mix of weakly correlated assets fluctuates less than a mix of assets that move almost alike (with the same individual fluctuations and shares).

Next you will use random points to measure something: in the lesson “Monte Carlo: volume by chance”.`
  },
  quiz: [
    { q: { de: 'Im standardisierten Modell ist ρ = −0,8. Welchen y-Wert sagt die Ausgleichsgerade für x = 1,5 voraus?', zh: '在标准化模型中 ρ = −0.8。回归直线对 x = 1.5 预测的 y 值是多少？', en: 'In the standardised model ρ = −0.8. Which y value does the regression line predict for x = 1.5?' },
      options: [{ de: '−1,2', zh: '−1.2', en: '−1.2' }, { de: '1,2', zh: '1.2', en: '1.2' }, { de: '−1,5', zh: '−1.5', en: '−1.5' }],
      answer: 0, explain: { de: 'y = ρ · x = −0,8 · 1,5 = −1,2. Das Vorzeichen kehrt sich um, der Betrag wird kleiner.', zh: 'y = ρ · x = −0.8 · 1.5 = −1.2。符号反转，绝对值变小。', en: 'y = ρ · x = −0.8 · 1.5 = −1.2. The sign flips and the absolute value gets smaller.' } },
    { q: { de: 'Körpergröße und Gewicht haben r = 0,6. Nun gibt man die Größe in Metern statt in Zentimetern an. Was ist r jetzt?', zh: '身高与体重的 r = 0.6。现在身高改用米而不是厘米表示。r 变为多少？', en: 'Body height and weight have r = 0.6. Now height is given in metres instead of centimetres. What is r now?' },
      options: [{ de: '0,6', zh: '0.6', en: '0.6' }, { de: '0,006', zh: '0.006', en: '0.006' }, { de: '60', zh: '60', en: '60' }],
      answer: 0, explain: { de: 'Der Faktor 1/100 steht im Zähler und unter der Wurzel im Nenner und kürzt sich heraus. r hat keine Einheit.', zh: '因子 1/100 同时出现在分子和分母的根号中，可以约去。r 没有单位。', en: 'The factor 1/100 appears in the numerator and under the root in the denominator and cancels. r has no unit.' } },
    { q: { de: 'Fünf Punkte haben x = −2, −1, 0, 1, 2 und jeweils y = x². Wie groß ist r?', zh: '五个点的 x = −2、−1、0、1、2，且都满足 y = x²。r 是多少？', en: 'Five points have x = −2, −1, 0, 1, 2 and each y = x². What is r?' },
      options: [{ de: '0', zh: '0', en: '0' }, { de: '1', zh: '1', en: '1' }, { de: '−1', zh: '−1', en: '−1' }],
      answer: 0, explain: { de: 'x̄ = 0 und ȳ = 2. Die Abweichungsprodukte zu x und −x heben sich auf, die Summe ist 0. Der Zusammenhang ist da, aber nicht linear.', zh: 'x̄ = 0，ȳ = 2。x 与 −x 对应的离差乘积相互抵消，总和为 0。关系是存在的，但不是线性的。', en: 'x̄ = 0 and ȳ = 2. The products of deviations for x and −x cancel, the sum is 0. There is a relationship, but not a linear one.' } }
  ],
  ledger: [
    { v: 400, calc: () => 400, note: 'sample size' },
    { v: -0.01, calc: () => sampleR(0), note: 'r at rho 0' },
    { v: 0.50, calc: () => sampleR(0.5), note: 'r at rho 0.5' },
    { v: 0.81, calc: () => sampleR(0.8), note: 'r at rho 0.8' },
    { v: -0.81, calc: () => sampleR(-0.8), note: 'r at rho -0.8' },
    { v: 0.16, calc: () => peak(0), note: 'peak density rho 0' },
    { v: 0.18, calc: () => peak(0.5), note: 'peak density rho 0.5' },
    { v: 0.27, calc: () => peak(0.8), note: 'peak density rho 0.8' },
    { v: 0.6, calc: () => Math.sqrt(1 - 0.8 ** 2), note: 'conditional sd' },
    { v: 1.6, calc: () => 0.8 * 2, note: 'prediction at x = 2' },
    { v: 68, calc: () => 68.27, note: 'percent within one sd' },
    { v: 1.0, calc: () => 1.6 - 0.6, note: 'lower bound' },
    { v: 2.2, calc: () => 1.6 + 0.6, note: 'upper bound' },
    { v: 3, calc: () => Math.sqrt(1.8 / 0.2), note: 'axis ratio at rho 0.8' },
    { v: -1.2, calc: () => -0.8 * 1.5, note: 'quiz prediction' }
  ]
});
})();
