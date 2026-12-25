/* P-D07 · Wissen: Monte-Carlo – Volumen durch Zufall / 蒙特卡罗：用随机数求体积 / Monte Carlo: volume by chance */
/* same point sequence as sims/stoch3d.js (seed 12345) */
function hits(body, n) {
  let a = 12345, c = 0;
  const r = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  for (let i = 0; i < n; i++) { const x = 2 * r() - 1, y = 2 * r() - 1, z = 2 * r() - 1; if (body === 'kugel' ? x * x + y * y + z * z <= 1 : x * x + y * y <= 1 && x * x + z * z <= 1) c++; }
  return c;
}
Lab.deep({
  id: 'P-D07',
  lead: {
    de: 'Ein Volumen kann man durch **Zufall** bestimmen: Man wirft zufällige Punkte in einen Würfel mit bekanntem Volumen und zählt, welcher Anteil im Körper landet. Das ist die [[monte_carlo|Monte-Carlo-Methode]]. Ihre typische Abweichung schrumpft nur wie **1/√n**.',
    zh: '体积可以靠**随机**来确定：向一个体积已知的正方体里投随机点，数一数落在立体内的比例。这就是[[monte_carlo]]。它的典型偏差只按 **1/√n** 减小。',
    en: 'A volume can be found by **chance**: throw random points into a cube of known volume and count what fraction lands inside the solid. This is the [[monte_carlo|Monte Carlo method]]. Its typical deviation shrinks only like **1/√n**.'
  },
  seen: {
    de: `Im Labor sitzt ein Körper in einem Würfel mit der Kantenlänge 2, also dem [[volumen|Volumen]] 8. Punkte im Körper sind rot, Punkte außerhalb grau. Unter dem Bild stehen die Trefferzahl, die Schätzung 8 · Treffer / n, der exakte Wert und die Abweichung. Zuerst hast du bei der [[kugel|Kugel]] mit Radius 1 die **Anzahl der Zufallspunkte** schrittweise von 10 auf 10 000 erhöht. Dann hast du zum Steinmetz-Körper gewechselt, dem Schnitt zweier [[zylinder|Zylinder]]. Das Labor zeigt:

<table><tr><th>n</th><th>Treffer Kugel</th><th>Schätzung (exakt 4,189)</th><th>Treffer Steinmetz</th><th>Schätzung (exakt 5,333)</th></tr><tr><td>10</td><td>5</td><td>4,000</td><td>6</td><td>4,800</td></tr><tr><td>100</td><td>43</td><td>3,440</td><td>57</td><td>4,560</td></tr><tr><td>1000</td><td>507</td><td>4,056</td><td>654</td><td>5,232</td></tr><tr><td>10 000</td><td>5301</td><td>4,241</td><td>6716</td><td>5,373</td></tr></table>

Schau genau hin: Bei der Kugel liegt die Schätzung mit 100 Punkten **weiter** daneben (Abweichung 0,749) als mit 10 Punkten (0,189). Das ist kein Fehler, sondern Zufall. Mit 10 000 Punkten beträgt die Abweichung nur noch 0,052, beim Steinmetz-Körper 0,039.

Die Punkte kommen aus einem Zufallszahlengenerator mit festem Startwert. Deshalb siehst du bei jedem Besuch dieselben Zahlen, und die 1000 Punkte enthalten die 100 Punkte von vorher. Die Schätzungen für verschiedene n sind also keine unabhängigen Versuche: Du verfolgst, wie sich **eine** Punktfolge entwickelt, wenn immer mehr Punkte dazukommen.`,
    zh: `实验室里，一个立体放在棱长为 2、即[[volumen]]为 8 的正方体中。立体内的点是红色，外面的点是灰色。图下面给出命中数、估计值 8 · 命中数 / n、精确值和偏差。你先在半径为 1 的[[kugel]]上把**随机点个数**从 10 逐步增加到 10 000，然后换成牟合方盖，也就是两个[[zylinder]]的交集。实验室显示：

<table><tr><th>n</th><th>球的命中数</th><th>估计值（精确值 4.189）</th><th>方盖的命中数</th><th>估计值（精确值 5.333）</th></tr><tr><td>10</td><td>5</td><td>4.000</td><td>6</td><td>4.800</td></tr><tr><td>100</td><td>43</td><td>3.440</td><td>57</td><td>4.560</td></tr><tr><td>1000</td><td>507</td><td>4.056</td><td>654</td><td>5.232</td></tr><tr><td>10 000</td><td>5301</td><td>4.241</td><td>6716</td><td>5.373</td></tr></table>

仔细看：对球来说，100 个点的估计比 10 个点的估计偏得**更远**（偏差 0.749 对 0.189）。这不是出错，而是随机性。用 10 000 个点时，偏差只有 0.052，牟合方盖是 0.039。

这些点来自一个起始值固定的随机数发生器。所以你每次打开看到的数字都一样，而且 1000 个点里包含了前面那 100 个点。所以不同 n 的估计并不是相互独立的实验：你看到的是**同一串**随机点在不断增加时的变化。`,
    en: `In the lab a solid sits in a cube of edge length 2, so with [[volumen|volume]] 8. Points inside the solid are red, points outside grey. Below the picture you see the number of hits, the estimate 8 · hits / n, the exact value and the deviation. First you raised the **number of random points** step by step from 10 to 10,000 for the [[kugel|sphere]] of radius 1. Then you switched to the Steinmetz solid, the intersection of two [[zylinder|cylinders]]. The lab shows:

<table><tr><th>n</th><th>hits, sphere</th><th>estimate (exact 4.189)</th><th>hits, Steinmetz</th><th>estimate (exact 5.333)</th></tr><tr><td>10</td><td>5</td><td>4.000</td><td>6</td><td>4.800</td></tr><tr><td>100</td><td>43</td><td>3.440</td><td>57</td><td>4.560</td></tr><tr><td>1000</td><td>507</td><td>4.056</td><td>654</td><td>5.232</td></tr><tr><td>10,000</td><td>5301</td><td>4.241</td><td>6716</td><td>5.373</td></tr></table>

Look closely: for the sphere the estimate with 100 points is **further** off (deviation 0.749) than with 10 points (0.189). That is not a mistake but chance. With 10,000 points the deviation is only 0.052, and 0.039 for the Steinmetz solid.

The points come from a random number generator with a fixed starting value. So you see the same numbers on every visit, and the 1000 points contain the 100 points from before. So the estimates for different n are not independent runs: you follow how **one** sequence of points develops as more and more are added.`
  },
  why: {
    de: `**Warum schätzt der Anteil das Volumen?** Ein gleichmäßig verteilter Punkt fällt in jedes Gebiet des Würfels mit einer Wahrscheinlichkeit, die zum Volumen des Gebiets proportional ist. Für einen Körper mit dem Volumen V ist die Trefferwahrscheinlichkeit also p = V/8. Die Punkte sind unabhängig voneinander. Damit ist jeder Punkt ein Bernoulli-Versuch „innen oder außen“, und die Trefferzahl X ist eine [[binomialverteilung|binomialverteilte]] [[zufallsgroesse|Zufallsgröße]] mit den Parametern n und p.

**Warum wird es mit mehr Punkten besser?** Der [[erwartungswert|Erwartungswert]] von X ist n · p. Für die Schätzung S = 8 · X / n folgt E(S) = 8 · p = V: Im Mittel trifft sie genau, sie ist nicht systematisch zu groß oder zu klein. Ihre [[standardabweichung|Standardabweichung]] erhältst du aus der von X:

σ(X) = √(n · p · (1 − p))
σ(S) = 8/n · σ(X) = 8 · √(p · (1 − p) / n)

Im Zähler von σ(X) wächst die Streuung nur wie √n, geteilt wird aber durch n. Übrig bleibt 1/√n. Man kann es sich so vorstellen: Zu viele und zu wenige Treffer gleichen sich teilweise aus, aber eben nicht vollständig. Mit wachsendem n wird eine große Abweichung des Anteils von p immer unwahrscheinlicher. Das ist das Gesetz der großen Zahlen. Bemerkenswert ist: Von der Form des Körpers geht nur die eine Zahl p in die Formel ein. Man braucht keine Stammfunktion, sondern nur einen Test, ob ein Punkt innen liegt.

**Passt das zu den Daten?** Für die Kugel ist p = π/6 ≈ 0,524. Bei n = 100 ergibt die Formel σ ≈ 0,40, bei n = 10 000 nur σ ≈ 0,040. Die gemessenen Abweichungen 0,749 und 0,052 sind das knapp Doppelte und das 1,3-Fache davon. Das kommt vor: σ ist ein typisches Maß, keine obere Grenze.

**Woher kennt man die exakten Werte?** Schneide den Körper senkrecht zur x-Achse. Bei der Kugel ist der Querschnitt ein Kreis mit der Fläche π · (1 − x²). Beim Steinmetz-Körper gilt |y| ≤ √(1 − x²) und |z| ≤ √(1 − x²), der Querschnitt ist also ein Quadrat mit der Fläche 4 · (1 − x²). Integriert man von −1 bis 1, ergibt das Integral über (1 − x²) den Wert 4/3. Daraus folgt V = 4π/3 für die Kugel und V = 16/3 für den Steinmetz-Körper.`,
    zh: `**为什么命中比例能估计体积？**均匀分布的随机点落入正方体中某个区域的概率，与该区域的体积成正比。所以对体积为 V 的立体，命中概率是 p = V/8。各个点相互独立。于是每个点都是一次“在内还是在外”的伯努利试验，命中数 X 是一个服从[[binomialverteilung]]、参数为 n 和 p 的[[zufallsgroesse]]。

**为什么点越多越准？**X 的[[erwartungswert]]是 n · p。对估计值 S = 8 · X / n 就有 E(S) = 8 · p = V：平均来说它正好命中，不会系统地偏大或偏小。它的[[standardabweichung]]可以由 X 的得到：

σ(X) = √(n · p · (1 − p))
σ(S) = 8/n · σ(X) = 8 · √(p · (1 − p) / n)

X 的波动只按 √n 增长，却要除以 n，剩下的就是 1/√n。可以这样想：命中偏多和偏少会部分抵消，但并不完全抵消。n 越大，命中比例与 p 相差很多就越不可能。这就是大数定律。值得注意的是：立体的形状只通过 p 这一个数进入公式。不需要原函数，只需要能判断一个点是否在内部。

**和数据吻合吗？**对球来说 p = π/6 ≈ 0.524。由公式，n = 100 时 σ ≈ 0.40，n = 10 000 时只有 σ ≈ 0.040。测到的偏差 0.749 和 0.052 分别是它的将近两倍和 1.3 倍。这是会发生的：σ 是典型大小，不是上限。

**精确值从哪里来？**用垂直于 x 轴的平面去切立体。球的截面是面积为 π · (1 − x²) 的圆。牟合方盖满足 |y| ≤ √(1 − x²) 和 |z| ≤ √(1 − x²)，所以截面是面积为 4 · (1 − x²) 的正方形。从 −1 到 1 积分，(1 − x²) 的积分等于 4/3。于是球的 V = 4π/3，牟合方盖的 V = 16/3。`,
    en: `**Why does the fraction estimate the volume?** A uniformly distributed point falls into any region of the cube with a probability proportional to the volume of that region. So for a solid of volume V the probability of a hit is p = V/8. The points are independent of one another. Each point is therefore a Bernoulli trial "inside or outside", and the number of hits X is a [[binomialverteilung|binomially distributed]] [[zufallsgroesse|random variable]] with parameters n and p.

**Why do more points help?** The [[erwartungswert|expected value]] of X is n · p. For the estimate S = 8 · X / n it follows that E(S) = 8 · p = V: on average it is exactly right, not systematically too big or too small. You get its [[standardabweichung|standard deviation]] from that of X:

σ(X) = √(n · p · (1 − p))
σ(S) = 8/n · σ(X) = 8 · √(p · (1 − p) / n)

The spread of X grows only like √n, but we divide by n. What remains is 1/√n. You can picture it like this: too many and too few hits partly cancel, but not completely. As n grows, a large gap between the fraction of hits and p becomes less and less likely. This is the law of large numbers. Note that the shape of the solid enters the formula only through the single number p. You need no antiderivative, only a test whether a point lies inside.

**Does it fit the data?** For the sphere p = π/6 ≈ 0.524. For n = 100 the formula gives σ ≈ 0.40, for n = 10,000 only σ ≈ 0.040. The measured deviations 0.749 and 0.052 are nearly twice and 1.3 times that. This happens: σ is a typical size, not an upper limit.

**Where do the exact values come from?** Slice the solid perpendicular to the x-axis. For the sphere the cross-section is a disc of area π · (1 − x²). For the Steinmetz solid |y| ≤ √(1 − x²) and |z| ≤ √(1 − x²), so the cross-section is a square of area 4 · (1 − x²). Integrating from −1 to 1, the integral of (1 − x²) is 4/3. Hence V = 4π/3 for the sphere and V = 16/3 for the Steinmetz solid.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln gehören zusammen: die Schätzung selbst und ihre typische Abweichung. T ist die Zahl der Treffer.',
      zh: '两个公式配套使用：估计值本身和它的典型偏差。T 是命中数。',
      en: 'Two formulas belong together: the estimate itself and its typical deviation. T is the number of hits.'
    },
    eq: 'V ≈ 8 · T / n    σ = 8 · √(p · (1 − p) / n)',
    read: {
      de: 'Volumen ungefähr Würfelvolumen mal Trefferanteil; Sigma gleich acht mal Wurzel aus p mal eins minus p durch n.',
      zh: '体积约等于正方体体积乘以命中比例；σ 等于八乘以根号下 p 乘一减 p 除以 n。',
      en: 'volume is roughly cube volume times fraction of hits; sigma equals eight times the square root of p times one minus p over n.'
    },
    symbols: [
      ['V', { de: 'Volumen des Körpers (in Würfeln der Kantenlänge 1)', zh: '立体的体积（以棱长为 1 的单位正方体计）', en: 'volume of the solid (in cubes of edge length 1)' }],
      ['T', { de: 'Anzahl der Punkte im Körper (Treffer)', zh: '落在立体内的点数（命中数）', en: 'number of points inside the solid (hits)' }],
      ['n', { de: 'Anzahl aller Zufallspunkte', zh: '随机点总数', en: 'total number of random points' }],
      ['p', { de: 'Trefferwahrscheinlichkeit V/8', zh: '命中概率 V/8', en: 'probability of a hit, V/8' }],
      ['σ', { de: 'Standardabweichung der Schätzung', zh: '估计值的标准差', en: 'standard deviation of the estimate' }]
    ],
    example: {
      de: `Kugel mit 10 000 Punkten: V ≈ 8 · 5301 / 10 000 = **4,241**. Die typische Abweichung ist σ = 8 · √(0,524 · 0,476 / 10 000) ≈ **0,040**.

Steinmetz-Körper: p = 2/3, also σ = 8 · √(2/3 · 1/3 / 10 000) ≈ 0,038. Die Schätzung 5,373 weicht um 0,039 ab, ziemlich genau um ein σ.`,
      zh: `球，10 000 个点：V ≈ 8 · 5301 / 10 000 = **4.241**。典型偏差是 σ = 8 · √(0.524 · 0.476 / 10 000) ≈ **0.040**。

牟合方盖：p = 2/3，所以 σ = 8 · √(2/3 · 1/3 / 10 000) ≈ 0.038。估计值 5.373 偏了 0.039，差不多正好是一个 σ。`,
      en: `Sphere with 10,000 points: V ≈ 8 · 5301 / 10,000 = **4.241**. The typical deviation is σ = 8 · √(0.524 · 0.476 / 10,000) ≈ **0.040**.

Steinmetz solid: p = 2/3, so σ = 8 · √(2/3 · 1/3 / 10,000) ≈ 0.038. The estimate 5.373 is off by 0.039, almost exactly one σ.`
    },
    deeper: {
      de: 'Die Kugelschätzung enthält auch eine Schätzung von π: Aus V = 4π/3 folgt π = 3V/4. Mit V ≈ 4,241 erhält man π ≈ 3,18. Weil die typische Abweichung wie 1/√n schrumpft, ist das ein mühsamer Weg: Für eine weitere Dezimalstelle braucht man etwa hundertmal so viele Punkte.',
      zh: '球的估计值里也藏着对 π 的估计：由 V = 4π/3 得 π = 3V/4。用 V ≈ 4.241 得到 π ≈ 3.18。由于典型偏差按 1/√n 减小，这是一条很费力的路：每多一位小数，大约需要一百倍的点数。',
      en: 'The sphere estimate also contains an estimate of π: from V = 4π/3 it follows that π = 3V/4. With V ≈ 4.241 you get π ≈ 3.18. Because the typical deviation shrinks like 1/√n, this is a laborious route: one more decimal place needs about a hundred times as many points.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit mehr Punkten ist die Schätzung in jedem Versuch besser.“', zh: '“点越多，每一次的估计都一定更好。”', en: '"With more points the estimate is better in every run."' },
      fix: {
        de: 'Nur die typische Abweichung wird kleiner. Im Labor lag die Kugelschätzung mit 100 Punkten weiter daneben als mit 10 Punkten.',
        zh: '变小的只是典型偏差。在实验室里，球用 100 个点的估计就比用 10 个点偏得更远。',
        en: 'Only the typical deviation gets smaller. In the lab the sphere estimate with 100 points was further off than with 10 points.'
      }
    },
    {
      claim: { de: '„100-mal so viele Punkte machen das Ergebnis 100-mal genauer.“', zh: '“点数增加到 100 倍，结果就精确 100 倍。”', en: '"100 times as many points make the result 100 times more accurate."' },
      fix: {
        de: 'Die typische Abweichung enthält 1/√n. Wegen √100 = 10 wird sie nur auf ein Zehntel verkleinert.',
        zh: '典型偏差中含有 1/√n。因为 √100 = 10，它只缩小到十分之一。',
        en: 'The typical deviation contains 1/√n. Since √100 = 10, it shrinks only to a tenth.'
      }
    },
    {
      claim: { de: '„Der Trefferanteil ist schon das Volumen.“', zh: '“命中比例就是体积。”', en: '"The fraction of hits already is the volume."' },
      fix: {
        de: 'Der Anteil sagt nur, welcher Teil des Würfels gefüllt ist. Erst das Produkt mit dem Würfelvolumen 8 ergibt das Volumen: 0,5301 · 8 ≈ 4,241.',
        zh: '比例只说明正方体被填了多大一部分。再乘以正方体体积 8 才是体积：0.5301 · 8 ≈ 4.241。',
        en: 'The fraction only says what part of the cube is filled. Only multiplying by the cube volume 8 gives the volume: 0.5301 · 8 ≈ 4.241.'
      }
    },
    {
      claim: { de: '„Die Abweichung kann nie größer als σ sein.“', zh: '“偏差永远不会超过 σ。”', en: '"The deviation can never be larger than σ."' },
      fix: {
        de: 'σ ist ein typisches Maß der Streuung, keine Schranke. Bei der Kugel mit 100 Punkten war die Abweichung fast 2 σ.',
        zh: 'σ 是波动的典型大小，不是界限。球用 100 个点时，偏差将近 2σ。',
        en: 'σ is a typical measure of the spread, not a bound. For the sphere with 100 points the deviation was almost 2 σ.'
      }
    }
  ],
  life: {
    de: `**Forschung:** In den 1940er-Jahren entwickelten Stanisław Ulam und John von Neumann, die für das Forschungslabor Los Alamos arbeiteten, die Methode für die ersten elektronischen Computer, um den Weg von Neutronen durch Material zu berechnen. Heute simulieren Physiker so auch Teilchen in Detektoren.

**Computergrafik:** Viele Programme für Filmbilder verfolgen Lichtstrahlen auf zufälligen Wegen und mitteln die Ergebnisse. Bei wenigen Strahlen rauscht das Bild.

**Viele Dimensionen:** Auch bei Integralen mit vielen Variablen fällt der Fehler wie 1/√n, während gleichmäßige Gitter dort riesig werden: Schon 10 Werte je Variable sind bei 10 Variablen 10 Milliarden Gitterpunkte.

Zufall steckt auch im nächsten Thema „Irrfahrt im Raum: Findet sie heim?“: Dort geht ein Punkt Schritt für Schritt in zufällige Richtungen.`,
    zh: `**科研：**1940 年代，为洛斯阿拉莫斯实验室工作的乌拉姆（Stanisław Ulam）和冯·诺依曼（John von Neumann）为最早的电子计算机设计了这种方法，用来计算中子在材料中的运动路径。今天物理学家也用它模拟探测器中的粒子。

**计算机图形：**许多生成电影画面的程序让光线沿随机路径行进，再把结果取平均。光线太少时，画面就有噪点。

**高维问题：**对变量很多的积分，误差同样按 1/√n 下降，而均匀网格会变得巨大：10 个变量、每个变量只取 10 个值，就有 100 亿个格点。

随机性也出现在下一课“空间中的随机游走：能回家吗？”中：一个点一步一步地朝随机方向走。`,
    en: `**Research:** in the 1940s Stanisław Ulam and John von Neumann, working for the Los Alamos laboratory, worked out the method for the first electronic computers to calculate the paths of neutrons through material. Today physicists also simulate particles in detectors this way.

**Computer graphics:** many programs that render film images follow light rays along random paths and average the results. With few rays the picture is noisy.

**Many dimensions:** for integrals with many variables the error also falls like 1/√n, while regular grids become huge: just 10 values per variable give 10 billion grid points for 10 variables.

Chance also drives the next topic, "Random walk in space: does it find home?": there a point moves step by step in random directions.`
  },
  quiz: [
    {
      q: { de: 'Von 5000 gleichmäßig verteilten Zufallspunkten im Würfel [−1, 1]³ liegen 3000 in einem Körper. Welche Schätzung ergibt sich für sein Volumen?', zh: '正方体 [−1, 1]³ 中均匀分布的 5000 个随机点里，有 3000 个落在某立体内。它的体积估计是多少？', en: 'Of 5000 uniformly distributed random points in the cube [−1, 1]³, 3000 lie in a solid. What estimate of its volume follows?' },
      options: [
        { de: '4,8', zh: '4.8', en: '4.8' },
        { de: '0,6', zh: '0.6', en: '0.6' },
        { de: '3,2', zh: '3.2', en: '3.2' }
      ],
      answer: 0,
      explain: { de: 'Trefferanteil 3000/5000 = 0,6; mal Würfelvolumen 8 ergibt 4,8. 3,2 wäre das Volumen außerhalb des Körpers.', zh: '命中比例 3000/5000 = 0.6，乘以正方体体积 8 得 4.8。3.2 是立体外面部分的体积。', en: 'Fraction of hits 3000/5000 = 0.6; times the cube volume 8 gives 4.8. 3.2 would be the volume outside the solid.' }
    },
    {
      q: { de: 'Man nimmt für denselben Körper viermal so viele Punkte. Was passiert mit der Standardabweichung der Schätzung?', zh: '对同一个立体，点数增加到四倍。估计值的标准差怎样变化？', en: 'For the same solid you take four times as many points. What happens to the standard deviation of the estimate?' },
      options: [
        { de: 'Sie halbiert sich.', zh: '减为一半。', en: 'It is halved.' },
        { de: 'Sie sinkt auf ein Viertel.', zh: '减为四分之一。', en: 'It drops to a quarter.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'σ ist proportional zu 1/√n, und √4 = 2. Also halbiert sich σ.', zh: 'σ 与 1/√n 成正比，而 √4 = 2，所以 σ 减半。', en: 'σ is proportional to 1/√n, and √4 = 2. So σ is halved.' }
    },
    {
      q: { de: 'Drei Körper im selben Würfel werden mit gleich vielen Punkten geschätzt. Sie füllen 10 %, 50 % und 90 % des Würfels. Bei welchem ist die Standardabweichung der Schätzung am größten?', zh: '同一个正方体中的三个立体用同样多的点来估计，它们分别占正方体的 10 %、50 % 和 90 %。哪一个的估计值标准差最大？', en: 'Three solids in the same cube are estimated with the same number of points. They fill 10 %, 50 % and 90 % of the cube. For which is the standard deviation of the estimate largest?' },
      options: [
        { de: 'beim Körper mit 50 %', zh: '占 50 % 的那个', en: 'the one with 50 %' },
        { de: 'beim Körper mit 90 %', zh: '占 90 % 的那个', en: 'the one with 90 %' },
        { de: 'beim Körper mit 10 %', zh: '占 10 % 的那个', en: 'the one with 10 %' }
      ],
      answer: 0,
      explain: { de: 'σ hängt von p · (1 − p) ab: 0,5 · 0,5 = 0,25 ist größer als 0,1 · 0,9 = 0,09. Die Körper mit 10 % und 90 % haben dasselbe σ.', zh: 'σ 取决于 p · (1 − p)：0.5 · 0.5 = 0.25 大于 0.1 · 0.9 = 0.09。占 10 % 和 90 % 的两个立体 σ 相同。', en: 'σ depends on p · (1 − p): 0.5 · 0.5 = 0.25 is larger than 0.1 · 0.9 = 0.09. The solids with 10 % and 90 % have the same σ.' }
    }
  ],
  ledger: [
    { v: 43, calc: () => hits('kugel', 100), note: 'hits kugel n=100' },
    { v: 57, calc: () => hits('stein', 100), note: 'hits stein n=100' },
    { v: 507, calc: () => hits('kugel', 1000), note: 'hits kugel n=1000' },
    { v: 654, calc: () => hits('stein', 1000), note: 'hits stein n=1000' },
    { v: 5301, calc: () => hits('kugel', 10000), note: 'hits kugel n=10000' },
    { v: 6716, calc: () => hits('stein', 10000), note: 'hits stein n=10000' },
    { v: 4.189, calc: () => 4 * Math.PI / 3, note: 'exact sphere volume' },
    { v: 5.333, calc: () => 16 / 3, note: 'exact Steinmetz volume' },
    { v: 4.000, calc: () => 8 * 5 / 10, note: 'sphere n=10 (5 hits)' },
    { v: 4.800, calc: () => 8 * 6 / 10, note: 'Steinmetz n=10' },
    { v: 3.440, calc: () => 8 * 43 / 100, note: 'sphere n=100' },
    { v: 4.560, calc: () => 8 * 57 / 100, note: 'Steinmetz n=100' },
    { v: 4.056, calc: () => 8 * 507 / 1000, note: 'sphere n=1000' },
    { v: 5.232, calc: () => 8 * 654 / 1000, note: 'Steinmetz n=1000' },
    { v: 4.241, calc: () => 8 * 5301 / 10000, note: 'sphere n=10000' },
    { v: 5.373, calc: () => 8 * 6716 / 10000, note: 'Steinmetz n=10000' },
    { v: 0.749, calc: () => 4 * Math.PI / 3 - 8 * 43 / 100, note: 'deviation n=100' },
    { v: 0.189, calc: () => 4 * Math.PI / 3 - 4, note: 'deviation n=10' },
    { v: 0.052, calc: () => 8 * 5301 / 10000 - 4 * Math.PI / 3, note: 'deviation sphere n=10000' },
    { v: 0.039, calc: () => 8 * 6716 / 10000 - 16 / 3, note: 'deviation Steinmetz n=10000' },
    { v: 0.524, calc: () => Math.PI / 6, note: 'p sphere' },
    { v: 0.476, calc: () => 1 - Math.PI / 6, note: '1 - p sphere' },
    { v: 0.40, calc: () => 8 * Math.sqrt(Math.PI / 6 * (1 - Math.PI / 6) / 100), note: 'sigma sphere n=100' },
    { v: 0.040, calc: () => 8 * Math.sqrt(Math.PI / 6 * (1 - Math.PI / 6) / 10000), note: 'sigma sphere n=10000' },
    { v: 1.3, calc: () => (8 * 5301 / 10000 - 4 * Math.PI / 3) / (8 * Math.sqrt(Math.PI / 6 * (1 - Math.PI / 6) / 10000)), note: 'deviation in sigmas' },
    { v: 0.038, calc: () => 8 * Math.sqrt(2 / 9 / 10000), note: 'sigma Steinmetz n=10000' },
    { v: 0.5301, calc: () => 5301 / 10000, note: 'hit fraction' },
    { v: 3.18, calc: () => 3 * (8 * 5301 / 10000) / 4, note: 'pi estimate' },
    { v: 4.8, calc: () => 8 * 3000 / 5000, note: 'quiz 1' },
    { v: 0.6, calc: () => 3000 / 5000, note: 'quiz 1 fraction' },
    { v: 3.2, calc: () => 8 - 4.8, note: 'quiz 1 outside' },
    { v: 0.25, calc: () => 0.5 * 0.5, note: 'quiz 3' },
    { v: 0.09, calc: () => 0.1 * 0.9, note: 'quiz 3' }
  ]
});
