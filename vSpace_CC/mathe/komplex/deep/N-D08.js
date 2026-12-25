/* N-D08 · Wissen: Mandelbrot- und Julia-Mengen / 曼德博集合与朱利亚集合 / Mandelbrot and Julia sets */
Lab.deep({
  id: 'N-D08',
  lead: {
    de: 'Die Vorschrift z ↦ z² + c ist kurz, aber immer wieder angewendet erzeugt sie erstaunlich verwickelte Bilder. Die einzige Frage lautet: Bleibt die Zahlenfolge **beschränkt** oder läuft sie davon? Fragt man das für alle c, entsteht die [[mandelbrot_menge]]; fragt man es bei festem c für alle Startwerte, entsteht eine [[julia_menge]].',
    zh: '规则 z ↦ z² + c 很短，但反复使用就会产生惊人复杂的图形。唯一的问题是：这个数列保持**有界**，还是跑向远方？对所有的 c 提这个问题，就得到[[mandelbrot_menge]]；固定 c、对所有初始值提这个问题，就得到[[julia_menge]]。',
    en: 'The rule z ↦ z² + c is short, but applied again and again it produces astonishingly intricate pictures. The only question is: does the sequence stay **bounded** or does it run away? Ask this for all c and you get the [[mandelbrot_menge|Mandelbrot set]]; fix c and ask it for all starting values and you get a [[julia_menge|Julia set]].'
  },
  seen: {
    de: `Über der Ebene der [[komplexe_zahl|komplexen Zahlen]] c lag eine Landschaft. Das dunkle Plateau ist die Mandelbrot-Menge. Außen zeigen Höhe und Farbe, wie schnell die **Bahn von 0** entweicht. Der orange Punkt markiert dein c, die weiße Linie die Bahn.

Bei **c = 0,5** beginnt die Bahn mit 0; 0,5; 0,75; 1,06; 1,63; 3,15. Die Anzeige meldet: |z| ist nach **5 Schritten** größer als 2. Auf der reellen Achse hast du die Grenze gesucht: Bei **c = 0,25** läuft die Bahn in einen Fixpunkt (sie kriecht auf 0,5 zu), bei **c = 0,3** entweicht sie nach 12 Schritten.

Dann hast du Zyklen gesucht:

<table><tr><th>c</th><th>Bahn von 0</th><th>Verhalten</th></tr><tr><td>0</td><td>0, 0, 0, …</td><td>Fixpunkt</td></tr><tr><td>−1</td><td>0, −1, 0, −1, …</td><td>2er-Zyklus</td></tr><tr><td>−0,1 + 0,75i</td><td>nähert sich drei Punkten</td><td>3er-Zyklus</td></tr></table>

In der Ansicht **Julia-Menge zu c** stand c fest, und jeder Punkt der Ebene war ein Startwert z₀. Für c = −1 sah das Plateau wie eine Kette aus Kugeln aus, die Anzeige meldete „Julia-Menge zusammenhängend“. Für c = 0,5 gab es kein Plateau mehr: „Julia-Menge zerfällt in Staub“.`,
    zh: `在[[komplexe_zahl]] c 的平面上方有一片地形。深色的高原就是曼德博集合。外部的高度和颜色表示 **0 的轨道**逃逸得有多快。橙色的点标出你选的 c，白线是轨道。

当 **c = 0.5** 时，轨道开头是 0；0.5；0.75；1.06；1.63；3.15。读数显示：**5 步**之后 |z| 大于 2。你在实轴上寻找边界：**c = 0.25** 时轨道趋于不动点（它慢慢爬向 0.5），**c = 0.3** 时 12 步后逃逸。

然后你寻找了周期：

<table><tr><th>c</th><th>0 的轨道</th><th>行为</th></tr><tr><td>0</td><td>0，0，0，…</td><td>不动点</td></tr><tr><td>−1</td><td>0，−1，0，−1，…</td><td>2 周期</td></tr><tr><td>−0.1 + 0.75i</td><td>趋近三个点</td><td>3 周期</td></tr></table>

在“**c 的朱利亚集合**”视图中，c 固定不变，平面上的每个点都是一个初始值 z₀。对 c = −1，高原像一串球，读数显示“朱利亚集合连通”。对 c = 0.5，高原消失了：“朱利亚集合碎成尘埃”。`,
    en: `Above the plane of the [[komplexe_zahl|complex numbers]] c lay a landscape. The dark plateau is the Mandelbrot set. Outside, height and colour show how fast the **orbit of 0** escapes. The orange point marks your c, the white line the orbit.

For **c = 0.5** the orbit starts 0; 0.5; 0.75; 1.06; 1.63; 3.15. The readout says: |z| is greater than 2 after **5 steps**. On the real axis you looked for the border: at **c = 0.25** the orbit runs into a fixed point (it creeps towards 0.5), at **c = 0.3** it escapes after 12 steps.

Then you looked for cycles:

<table><tr><th>c</th><th>orbit of 0</th><th>behaviour</th></tr><tr><td>0</td><td>0, 0, 0, …</td><td>fixed point</td></tr><tr><td>−1</td><td>0, −1, 0, −1, …</td><td>2-cycle</td></tr><tr><td>−0.1 + 0.75i</td><td>approaches three points</td><td>3-cycle</td></tr></table>

In the view **Julia set of c**, c was fixed and every point of the plane was a starting value z₀. For c = −1 the plateau looked like a chain of balls and the readout said "Julia set connected". For c = 0.5 there was no plateau any more: "Julia set falls apart into dust".`
  },
  why: {
    de: `**Warum reicht |z| > 2?** Ist |c| ≤ 2 und |z| > 2, so gilt nach der Dreiecksungleichung |z² + c| ≥ |z|² − |c| ≥ |z|² − 2. Daraus folgt |z² + c| − 2 ≥ |z|² − 4 = (|z| − 2)·(|z| + 2). Der zweite Faktor ist größer als 4. Der Abstand zur Marke 2 wird also in jedem Schritt mehr als viermal so groß: Die Bahn läuft nach ∞. Ist dagegen |c| > 2, so wachsen die Beträge ab z₁ = c ebenfalls unbegrenzt, denn |z² + c| ≥ |z|² − |c| ≥ |z|·(|c| − 1), solange |z| ≥ |c| ist.

**Warum endet die Menge rechts bei 0,25?** Für reelles c ist der Zuwachs z² + c − z = (z − 0,5)² + (c − 0,25). Ist c > 0,25, so wächst die Folge in jedem Schritt um mindestens c − 0,25 und überschreitet jede Schranke. Ist 0 ≤ c ≤ 0,25 und 0 ≤ z ≤ 0,5, so liegt z² + c wieder zwischen 0 und 0,5: Die Bahn ist gefangen. Ist −2 ≤ c < 0 und c ≤ z ≤ −c, so ist z² + c mindestens c und höchstens c² + c ≤ −c: wieder gefangen. Links von −2 ist |c| > 2. Auf der reellen Achse ist die Menge also genau das Intervall von −2 bis 0,25.

**Warum hängt die Julia-Menge an der Bahn von 0?** Hier nur die Beweisidee. Man beginnt mit einer großen Kreisscheibe und fragt, welche Startwerte nach einem, zwei, drei … Schritten noch darin liegen. Jeder Schritt zurück bedeutet, Wurzeln zu ziehen: z = ±√(w − c). Die beiden Wurzeln fallen nur bei w = c zusammen, nämlich im Punkt z = 0. Liegt c im vorigen Gebiet, ergibt das Zurückrechnen **ein** zusammenhängendes Stück. Liegt c außerhalb, zerfällt es in **zwei** getrennte Stücke, diese wieder in je zwei, und so fort: Staub. Ob c jemals herausfällt, entscheidet genau die Bahn von 0, denn 0 ↦ c ↦ c² + c ↦ …

Außerdem liefern z₀ und −z₀ dasselbe z₁. Deshalb ist jede Julia-Menge punktsymmetrisch zum Ursprung.`,
    zh: `**为什么只要 |z| > 2 就够了？** 设 |c| ≤ 2 且 |z| > 2，由三角不等式有 |z² + c| ≥ |z|² − |c| ≥ |z|² − 2。于是 |z² + c| − 2 ≥ |z|² − 4 = (|z| − 2)·(|z| + 2)。第二个因子大于 4。所以超出 2 的那一段每一步都变成原来的 4 倍以上：轨道跑向 ∞。反之若 |c| > 2，从 z₁ = c 起模长同样无限增大，因为只要 |z| ≥ |c|，就有 |z² + c| ≥ |z|² − |c| ≥ |z|·(|c| − 1)。

**为什么集合右端停在 0.25？** 对实数 c，增量是 z² + c − z = (z − 0.5)² + (c − 0.25)。若 c > 0.25，数列每一步至少增加 c − 0.25，会超过任何界限。若 0 ≤ c ≤ 0.25 且 0 ≤ z ≤ 0.5，则 z² + c 仍在 0 到 0.5 之间：轨道被困住了。若 −2 ≤ c < 0 且 c ≤ z ≤ −c，则 z² + c 至少是 c，至多是 c² + c ≤ −c：同样被困住。−2 左边则有 |c| > 2。所以在实轴上，该集合正好是从 −2 到 0.25 的区间。

**为什么朱利亚集合取决于 0 的轨道？** 这里只讲证明思路。从一个大圆盘出发，问哪些初始值走一步、两步、三步……之后仍在盘内。每倒退一步就要开方：z = ±√(w − c)。两个根只在 w = c 处重合，即在点 z = 0。如果 c 在前一个区域内，倒推得到**一块**连通区域。如果 c 在外面，它就分成**两块**，每块再分成两块，如此下去：尘埃。c 会不会掉出去，恰恰由 0 的轨道决定，因为 0 ↦ c ↦ c² + c ↦ …

另外，z₀ 和 −z₀ 给出相同的 z₁，所以每个朱利亚集合都关于原点中心对称。`,
    en: `**Why is |z| > 2 enough?** If |c| ≤ 2 and |z| > 2, the triangle inequality gives |z² + c| ≥ |z|² − |c| ≥ |z|² − 2. Hence |z² + c| − 2 ≥ |z|² − 4 = (|z| − 2)·(|z| + 2). The second factor is greater than 4. So the distance beyond the mark 2 becomes more than four times as large at every step: the orbit runs to ∞. If instead |c| > 2, the moduli also grow without limit from z₁ = c on, because |z² + c| ≥ |z|² − |c| ≥ |z|·(|c| − 1) as long as |z| ≥ |c|.

**Why does the set end on the right at 0.25?** For real c the increase is z² + c − z = (z − 0.5)² + (c − 0.25). If c > 0.25, the sequence grows by at least c − 0.25 at every step and passes every bound. If 0 ≤ c ≤ 0.25 and 0 ≤ z ≤ 0.5, then z² + c again lies between 0 and 0.5: the orbit is trapped. If −2 ≤ c < 0 and c ≤ z ≤ −c, then z² + c is at least c and at most c² + c ≤ −c: trapped again. Left of −2 we have |c| > 2. So on the real axis the set is exactly the interval from −2 to 0.25.

**Why does the Julia set depend on the orbit of 0?** Here is only the idea of the proof. Start with a large disc and ask which starting values are still inside it after one, two, three … steps. Each step backwards means taking roots: z = ±√(w − c). The two roots coincide only for w = c, namely at the point z = 0. If c lies in the previous region, calculating backwards gives **one** connected piece. If c lies outside, it splits into **two** separate pieces, each of these into two again, and so on: dust. Whether c ever drops out is decided exactly by the orbit of 0, because 0 ↦ c ↦ c² + c ↦ …

Also, z₀ and −z₀ give the same z₁. That is why every Julia set is point-symmetric about the origin.`
  },
  formula: {
    intro: {
      de: 'Alles beruht auf einer **Iteration**: Das Ergebnis jedes Schritts wird zum Eingangswert des nächsten.',
      zh: '一切都基于**迭代**：每一步的结果就是下一步的输入。',
      en: 'Everything rests on an **iteration**: the result of each step becomes the input of the next.'
    },
    eq: 'zₙ₊₁ = zₙ² + c',
    read: {
      de: 'z n plus eins gleich z n Quadrat plus c.',
      zh: '下一个 z 等于当前 z 的平方加 c。',
      en: 'z n plus one equals z n squared plus c.'
    },
    symbols: [
      ['zₙ', { de: 'komplexe Zahl nach n Schritten (ohne Einheit)', zh: '走了 n 步之后的复数（无单位）', en: 'complex number after n steps (no unit)' }],
      ['c', { de: 'feste komplexe Zahl, c = a + bi', zh: '固定的复数，c = a + bi', en: 'fixed complex number, c = a + bi' }],
      ['z₀', { de: 'Startwert: 0 bei der Mandelbrot-Menge, beliebig bei der Julia-Menge', zh: '初始值：曼德博集合取 0，朱利亚集合任意', en: 'starting value: 0 for the Mandelbrot set, any value for the Julia set' }]
    ],
    example: {
      de: `c = i, z₀ = 0: z₁ = i, z₂ = i² + i = −1 + i, z₃ = (−1 + i)² + i = −i, z₄ = (−i)² + i = −1 + i. Ab hier wiederholt sich alles. Der größte Betrag ist |−1 + i| = √2 ≈ 1,41: Die Bahn ist beschränkt, also gehört i zur Menge.

c = 0,5: z₃ = 0,75² + 0,5 = 1,06, z₄ = 1,63, z₅ = 3,15. Hier ist |z| > 2: c gehört nicht dazu.`,
      zh: `c = i，z₀ = 0：z₁ = i，z₂ = i² + i = −1 + i，z₃ = (−1 + i)² + i = −i，z₄ = (−i)² + i = −1 + i。从这里起开始重复。最大的模是 |−1 + i| = √2 ≈ 1.41：轨道有界，所以 i 属于该集合。

c = 0.5：z₃ = 0.75² + 0.5 = 1.06，z₄ = 1.63，z₅ = 3.15。这里 |z| > 2：c 不属于该集合。`,
      en: `c = i, z₀ = 0: z₁ = i, z₂ = i² + i = −1 + i, z₃ = (−1 + i)² + i = −i, z₄ = (−i)² + i = −1 + i. From here on everything repeats. The largest modulus is |−1 + i| = √2 ≈ 1.41: the orbit is bounded, so i belongs to the set.

c = 0.5: z₃ = 0.75² + 0.5 = 1.06, z₄ = 1.63, z₅ = 3.15. Here |z| > 2: c does not belong.`
    },
    deeper: {
      de: 'Woher kommen Herz und Kreis? Ein Fixpunkt z erfüllt z = z² + c. Ein kleiner Fehler e wird zu (z + e)² + c = z + 2z·e + e², also ungefähr mit 2z multipliziert. Der Fixpunkt zieht an, wenn |2z| < 1 ist. Der Rand |z| = 0,5 ergibt mit c = z − z² die herzförmige Kurve (bei z = 0,5 die Spitze c = 0,25, bei z = −0,5 der Punkt c = −0,75). Die beiden Punkte eines 2er-Zyklus lösen z² + z + c + 1 = 0, ihr Produkt ist c + 1. Über zwei Schritte wird ein kleiner Fehler ungefähr mit 4(c + 1) multipliziert. Der Zyklus zieht an, wenn |c + 1| < 0,25 ist: die Kreisscheibe um −1 mit Radius 0,25.',
      zh: '心形和圆是怎么来的？不动点 z 满足 z = z² + c。小误差 e 变成 (z + e)² + c = z + 2z·e + e²，即大约乘以 2z。当 |2z| < 1 时，不动点有吸引性。边界 |z| = 0.5 代入 c = z − z² 得到心形曲线（z = 0.5 对应尖点 c = 0.25，z = −0.5 对应点 c = −0.75）。2 周期的两个点是 z² + z + c + 1 = 0 的解，它们的积是 c + 1。走两步，小误差大约乘以 4(c + 1)。当 |c + 1| < 0.25 时周期有吸引性：即以 −1 为圆心、半径 0.25 的圆盘。',
      en: 'Where do the heart and the disc come from? A fixed point z satisfies z = z² + c. A small error e becomes (z + e)² + c = z + 2z·e + e², so it is multiplied by about 2z. The fixed point attracts if |2z| < 1. The border |z| = 0.5 gives with c = z − z² the heart-shaped curve (z = 0.5 gives the cusp c = 0.25, z = −0.5 the point c = −0.75). The two points of a 2-cycle solve z² + z + c + 1 = 0, and their product is c + 1. Over two steps a small error is multiplied by about 4(c + 1). The cycle attracts if |c + 1| < 0.25: the disc around −1 with radius 0.25.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beschränkt heißt, dass die Folge gegen einen Wert konvergiert.“', zh: '“有界就是说数列收敛到某个值。”', en: '"Bounded means the sequence converges to a value."' },
      fix: {
        de: 'Beschränkt heißt nur: Alle |zₙ| bleiben unter einer festen Schranke. Bei c = −1 springt die Bahn ewig zwischen 0 und −1. Sie konvergiert nicht und gehört trotzdem zur Menge.',
        zh: '有界只表示：所有的 |zₙ| 都不超过某个固定的界。c = −1 时轨道永远在 0 和 −1 之间跳动。它不收敛，却仍属于该集合。',
        en: 'Bounded only means: all |zₙ| stay below a fixed bound. For c = −1 the orbit jumps between 0 and −1 for ever. It does not converge and still belongs to the set.'
      }
    },
    {
      claim: { de: '„Sobald |z| größer als 1 ist, entweicht die Bahn, denn Quadrieren macht größer.“', zh: '“只要 |z| 大于 1，轨道就逃逸，因为平方会变大。”', en: '"As soon as |z| is greater than 1 the orbit escapes, because squaring makes it bigger."' },
      fix: {
        de: 'Die Addition von c kann den Zuwachs wieder aufheben. Bei c = i ist |−1 + i| ≈ 1,41, und die Bahn bleibt beschränkt; bei c = −2 bleibt sie sogar für immer bei 2. Sicher ist die Flucht erst bei |z| **größer** als 2.',
        zh: '加上 c 可以把增长抵消掉。c = i 时 |−1 + i| ≈ 1.41，轨道仍然有界；c = −2 时它甚至永远停在 2。只有 |z| **大于** 2 时逃逸才是确定的。',
        en: 'Adding c can cancel the growth. For c = i, |−1 + i| ≈ 1.41 and the orbit stays bounded; for c = −2 it even stays at 2 for ever. Escape is certain only when |z| is **greater** than 2.'
      }
    },
    {
      claim: { de: '„Jeder dunkle Punkt im Bild gehört sicher zur Menge.“', zh: '“图上每个深色的点都一定属于该集合。”', en: '"Every dark point in the picture certainly belongs to the set."' },
      fix: {
        de: 'Ein Rechner kann nur endlich viele Schritte prüfen. Die Landschaft bricht nach 80 Schritten ab: Ein Punkt knapp außerhalb, der länger braucht, erscheint dunkel. Darum ist der feine Rand im Bild nur angenähert.',
        zh: '计算机只能检查有限步。这片地形算到 80 步就停止：集合外紧挨着边界、需要更多步才逃逸的点也会显示为深色。因此图中精细的边界只是近似。',
        en: 'A computer can only check finitely many steps. The landscape stops after 80 steps: a point just outside that needs longer appears dark. So the fine boundary in the picture is only approximate.'
      }
    },
    {
      claim: { de: '„Mandelbrot- und Julia-Menge sind zwei Namen für dasselbe Bild.“', zh: '“曼德博集合和朱利亚集合是同一张图的两个名字。”', en: '"Mandelbrot set and Julia set are two names for the same picture."' },
      fix: {
        de: 'Im Mandelbrot-Bild ist jeder Punkt ein **c** (Start immer bei 0). Im Julia-Bild ist c fest, und jeder Punkt ist ein **Startwert** z₀. Es gibt nur eine Mandelbrot-Menge, aber zu jedem c eine eigene Julia-Menge.',
        zh: '在曼德博图中，每个点是一个 **c**（总从 0 出发）。在朱利亚图中，c 固定，每个点是一个**初始值** z₀。曼德博集合只有一个，而每个 c 都有自己的朱利亚集合。',
        en: 'In the Mandelbrot picture every point is a **c** (always starting at 0). In the Julia picture c is fixed and every point is a **starting value** z₀. There is only one Mandelbrot set, but every c has its own Julia set.'
      }
    }
  ],
  life: {
    de: `**Wachstumsmodelle:** Die logistische Abbildung x ↦ r·x·(1 − x) beschreibt vereinfacht, wie sich eine Population von Jahr zu Jahr ändert. Mit z = r·(0,5 − x) wird daraus genau z ↦ z² + c mit c = r/2 − r²/4. Stabile Bestände, Schwankungen im Zweierrhythmus und Chaos entsprechen Stellen auf der reellen Achse der Mandelbrot-Menge.

**Formen in der Natur:** Küstenlinien, Farnwedel oder Romanesco sehen in mehreren Vergrößerungsstufen ähnlich aus. Ein mathematisches [[fraktal]] treibt das unbegrenzt weiter, die Natur nur über einige Stufen.

**Computergrafik:** Gebirge und Wolken in Filmen und Spielen werden oft mit fraktalen Verfahren erzeugt: Eine einfache Regel wird auf immer kleineren Maßstäben wiederholt.`,
    zh: `**增长模型：** 逻辑斯谛映射 x ↦ r·x·(1 − x) 简化地描述种群数量逐年的变化。令 z = r·(0.5 − x)，它正好变成 z ↦ z² + c，其中 c = r/2 − r²/4。稳定的数量、隔年交替的波动和混沌，都对应曼德博集合实轴上的某些位置。

**自然界的形状：** 海岸线、蕨叶或宝塔花菜在几级放大下看起来都很相似。数学上的[[fraktal]]可以无限继续下去，自然界只能持续几级。

**计算机图形：** 电影和游戏中的山脉和云朵常用分形方法生成：一个简单的规则在越来越小的尺度上重复。`,
    en: `**Growth models:** the logistic map x ↦ r·x·(1 − x) describes in a simplified way how a population changes from year to year. With z = r·(0.5 − x) it becomes exactly z ↦ z² + c with c = r/2 − r²/4. Stable numbers, swings in a two-year rhythm and chaos correspond to places on the real axis of the Mandelbrot set.

**Shapes in nature:** coastlines, fern fronds or Romanesco look similar at several levels of magnification. A mathematical [[fraktal|fractal]] carries this on without limit, nature only over a few levels.

**Computer graphics:** mountains and clouds in films and games are often generated with fractal methods: a simple rule is repeated on smaller and smaller scales.`
  },
  quiz: [
    {
      q: { de: 'Gehört c = 1 zur Mandelbrot-Menge?', zh: 'c = 1 属于曼德博集合吗？', en: 'Does c = 1 belong to the Mandelbrot set?' },
      options: [
        { de: 'Nein: 0, 1, 2, 5, 26, … entweicht.', zh: '不属于：0，1，2，5，26，… 逃逸。', en: 'No: 0, 1, 2, 5, 26, … escapes.' },
        { de: 'Ja, weil |c| kleiner als 2 ist.', zh: '属于，因为 |c| 小于 2。', en: 'Yes, because |c| is less than 2.' },
        { de: 'Ja, die Bahn bleibt bei 2 stehen.', zh: '属于，轨道停在 2。', en: 'Yes, the orbit stops at 2.' }
      ],
      answer: 0,
      explain: { de: '2² + 1 = 5 ist größer als 2, also entweicht die Bahn. |c| < 2 reicht nicht. Außerdem liegt 1 rechts von 0,25.', zh: '2² + 1 = 5 大于 2，所以轨道逃逸。仅有 |c| < 2 是不够的。而且 1 在 0.25 的右边。', en: '2² + 1 = 5 is greater than 2, so the orbit escapes. |c| < 2 is not enough. Also, 1 lies to the right of 0.25.' }
    },
    {
      q: { de: 'Welche Menge bilden bei c = 0 alle Startwerte mit beschränkter Bahn?', zh: 'c = 0 时，轨道有界的全部初始值构成什么集合？', en: 'For c = 0, which set do all starting values with a bounded orbit form?' },
      options: [
        { de: 'Die Kreisscheibe |z₀| ≤ 1.', zh: '圆盘 |z₀| ≤ 1。', en: 'The disc |z₀| ≤ 1.' },
        { de: 'Die Kreisscheibe |z₀| ≤ 2.', zh: '圆盘 |z₀| ≤ 2。', en: 'The disc |z₀| ≤ 2.' },
        { de: 'Nur der Punkt z₀ = 0.', zh: '只有点 z₀ = 0。', en: 'Only the point z₀ = 0.' }
      ],
      answer: 0,
      explain: { de: 'Bei c = 0 wird in jedem Schritt quadriert, der Betrag also auch. Er bleibt genau dann beschränkt, wenn |z₀| ≤ 1 ist. Zum Beispiel wächst 1,5 über jede Schranke.', zh: 'c = 0 时每一步都是平方，模也随之平方。当且仅当 |z₀| ≤ 1 时它保持有界。例如 1.5 会超过任何界限。', en: 'With c = 0 each step squares the number, and so its modulus. It stays bounded exactly when |z₀| ≤ 1. For example, 1.5 grows beyond every bound.' }
    },
    {
      q: { de: 'Wie sieht die Julia-Menge zu c = 0,3 aus?', zh: 'c = 0.3 的朱利亚集合是什么样的？', en: 'What does the Julia set of c = 0.3 look like?' },
      options: [
        { de: 'Sie zerfällt in Staub.', zh: '它碎成尘埃。', en: 'It falls apart into dust.' },
        { de: 'Sie ist zusammenhängend, weil c nahe bei 0,25 liegt.', zh: '它是连通的，因为 c 靠近 0.25。', en: 'It is connected, because c is close to 0.25.' },
        { de: 'Sie ist leer.', zh: '它是空集。', en: 'It is empty.' }
      ],
      answer: 0,
      explain: { de: '0,3 ist größer als 0,25, die Bahn von 0 entweicht. Darum zerfällt die Julia-Menge, auch wenn c nur knapp außerhalb liegt. Leer ist sie nicht: Die Fixpunkte z = z² + 0,3 haben beschränkte Bahnen.', zh: '0.3 大于 0.25，0 的轨道逃逸。所以即使 c 只是稍稍在外面，朱利亚集合也会碎开。但它不是空集：满足 z = z² + 0.3 的不动点有有界的轨道。', en: '0.3 is greater than 0.25, so the orbit of 0 escapes. So the Julia set falls apart, even though c is only just outside. It is not empty: the fixed points z = z² + 0.3 have bounded orbits.' }
    }
  ],
  ledger: [
    { v: 0.75, calc: () => 0.5 * 0.5 + 0.5, note: 'c = 0.5: z2' },
    { v: 1.06, calc: () => 0.75 * 0.75 + 0.5, note: 'c = 0.5: z3' },
    { v: 1.63, calc: () => (0.75 ** 2 + 0.5) ** 2 + 0.5, note: 'c = 0.5: z4' },
    { v: 3.15, calc: () => ((0.75 ** 2 + 0.5) ** 2 + 0.5) ** 2 + 0.5, note: 'c = 0.5: z5' },
    { v: 5, calc: () => { let z = 0, k = 0; while (Math.abs(z) <= 2) { z = z * z + 0.5; k++; } return k; }, note: 'escape steps c = 0.5 (sim readout)' },
    { v: 12, calc: () => { let z = 0, k = 0; while (Math.abs(z) <= 2) { z = z * z + 0.3; k++; } return k; }, note: 'escape steps c = 0.3 (sim readout)' },
    { v: 1.41, calc: () => Math.hypot(-1, 1), note: '|−1 + i|' },
    { v: 80, calc: () => 80, note: 'MAXI in the sim landscape' },
    { v: 26, calc: () => 5 * 5 + 1, note: 'quiz 1: c = 1 orbit' }
  ]
});
