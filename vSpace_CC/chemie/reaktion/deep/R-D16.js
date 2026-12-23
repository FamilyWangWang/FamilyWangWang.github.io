/* R-D16 · Wissen: Ozeanversauerung / 海洋酸化 / Ocean acidification */
(() => {
  /* same carbonate model as sims/umwelt3d.js, mode 'ocean' */
  const K1 = 10 ** -5.85, K2 = 10 ** -8.97, KB = 10 ** -8.60, KW = 10 ** -13.22, Ksp = 6.65e-7, Ca = 0.0103;
  const oc = ppm => {
    const co2 = 0.0284 * ppm * 1e-6;
    let lo = 6, hi = 10;
    for (let i = 0; i < 80; i++) {
      const m = (lo + hi) / 2, h = 10 ** -m, ta = co2 * K1 / h + 2 * co2 * K1 * K2 / (h * h) + 416e-6 * KB / (KB + h) + KW / h - h;
      if (ta > 2300e-6) hi = m; else lo = m;
    }
    const pH = (lo + hi) / 2, h = 10 ** -pH, hco3 = co2 * K1 / h, co3 = hco3 * K2 / h, dic = co2 + hco3 + co3;
    return { pH, h, co2: co2 * 1e6, hco3: hco3 * 1e6, co3: co3 * 1e6, dic: dic * 1e6, om: Ca * co3 / Ksp, fCO2: co2 / dic * 100, fH: hco3 / dic * 100, fC: co3 / dic * 100 };
  };

  Lab.deep({
    id: 'R-D16',
    lead: {
      de: 'Das Meer nimmt Kohlenstoffdioxid aus der Luft auf. Dabei entstehen H⁺-Ionen: Der [[ph_wert]] sinkt, und die Carbonat-Ionen werden knapp. Genau diese brauchen Korallen und Muscheln für ihre Kalkschalen.',
      zh: '海洋从空气中吸收二氧化碳。这一过程产生 H⁺ 离子：[[ph_wert]]下降，碳酸根离子变得紧缺。而珊瑚和贝类构建钙质外壳正需要它们。',
      en: 'The ocean takes up carbon dioxide from the air. This produces H⁺ ions: the [[ph_wert]] falls, and carbonate ions become scarce. Corals and mussels need exactly these for their lime shells.'
    },
    seen: {
      de: `**Der Aufbau.** Du hast ein Stück Meer mit CO₂-Molekülen in der Luft darüber und einer Kalkschale im Wasser gesehen. Der Regler **CO₂ in der Luft (ppm)** legt fest, wie viel CO₂ die Luft enthält. Das Modell rechnet mit Meerwasser bei 25 °C und einem Salzgehalt von 35 g/kg, das mit der Luft im [[gleichgewicht_chem|chemischen Gleichgewicht]] steht.

**Das Diagramm** zeigt die Anteile von CO₂, HCO₃⁻ und CO₃²⁻ in Abhängigkeit vom pH-Wert. Eine gestrichelte Linie markiert den aktuellen pH-Wert. Meerwasser liegt im Bereich, in dem HCO₃⁻ (Hydrogencarbonat) bei weitem überwiegt.

**Messwerte.** Begonnen hast du bei 280 ppm, dem Wert vor der Industrialisierung. Dann hast du 400 ppm und 1000 ppm eingestellt. Beim Quiz stand die Luft auf 560 ppm. Die Anzeige nannte:

<table><tr><th>CO₂ in der Luft</th><th>pH</th><th>CO₃²⁻ (µmol/kg)</th><th>Ω (Aragonit)</th></tr><tr><td>280 ppm</td><td>8,17</td><td>262</td><td>4,05</td></tr><tr><td>400 ppm</td><td>8,04</td><td>211</td><td>3,28</td></tr><tr><td>560 ppm</td><td>7,92</td><td>169</td><td>2,62</td></tr><tr><td>1000 ppm</td><td>7,70</td><td>110</td><td>1,70</td></tr></table>

**Zwei Vorhersagen.** Zuerst solltest du tippen, wie sich der pH-Wert ändert, wenn die Luft heute mehr CO₂ enthält: Er sinkt. Dann ging es um die Carbonat-Ionen: Obwohl mehr Kohlenstoff im Meer steckt, nehmen sie ab. Beides hast du mit dem Regler nachgeprüft. Die heutige Luft hat übrigens schon über 420 ppm; die 400 ppm sind ein gerundeter Wert.

Mehr CO₂ in der Luft bedeutet also: Der pH-Wert sinkt, das Carbonat nimmt ab und auch die Sättigung Ω. Im Bild wird die Kalkschale bei 1000 ppm kleiner gezeichnet. Das ist nur ein Sinnbild dafür, dass der Schalenbau schwerer wird.`,
      zh: `**实验装置。** 你看到一片海水，上方空气中有 CO₂ 分子，水里有一个钙质外壳。滑块**空气中的 CO₂（ppm）**决定空气中含多少 CO₂。模型按 25 °C、盐度 35 g/kg 的海水计算，海水与空气处于[[gleichgewicht_chem|化学平衡]]。

**图表**显示 CO₂、HCO₃⁻ 和 CO₃²⁻ 的比例随 pH 值的变化。一条虚线标出当前的 pH 值。海水处在 HCO₃⁻（碳酸氢根）占绝大部分的区域。

**测量值。** 你从 280 ppm（工业化以前的值）开始，然后设为 400 ppm 和 1000 ppm。做测验时空气中是 560 ppm。读数如下：

<table><tr><th>空气中的 CO₂</th><th>pH</th><th>CO₃²⁻（µmol/kg）</th><th>Ω（文石）</th></tr><tr><td>280 ppm</td><td>8.17</td><td>262</td><td>4.05</td></tr><tr><td>400 ppm</td><td>8.04</td><td>211</td><td>3.28</td></tr><tr><td>560 ppm</td><td>7.92</td><td>169</td><td>2.62</td></tr><tr><td>1000 ppm</td><td>7.70</td><td>110</td><td>1.70</td></tr></table>

**两个预测。** 首先要猜：如今空气中的 CO₂ 更多，pH 值怎样变化？它会降低。然后是碳酸根离子：尽管海里的碳更多了，碳酸根反而减少。这两点你都用滑块验证过。顺便说一下，如今空气中的 CO₂ 已超过 420 ppm；400 ppm 是取整的数值。

所以空气中 CO₂ 越多，pH 值越低，碳酸根越少，饱和度 Ω 也越小。图中 1000 ppm 时钙质外壳画得更小。这只是一个示意，表示构建外壳变难了。`,
      en: `**The set-up.** You saw a piece of ocean with CO₂ molecules in the air above it and a lime shell in the water. The slider **CO₂ in the air (ppm)** sets how much CO₂ the air contains. The model calculates seawater at 25 °C with a salinity of 35 g/kg, in [[gleichgewicht_chem|chemical equilibrium]] with the air.

**The diagram** shows the fractions of CO₂, HCO₃⁻ and CO₃²⁻ as a function of pH. A dashed line marks the current pH. Seawater lies in the range where HCO₃⁻ (hydrogencarbonate) dominates by far.

**Readings.** You started at 280 ppm, the value before industrialisation. Then you set 400 ppm and 1000 ppm. During the quiz the air was at 560 ppm. The display showed:

<table><tr><th>CO₂ in the air</th><th>pH</th><th>CO₃²⁻ (µmol/kg)</th><th>Ω (aragonite)</th></tr><tr><td>280 ppm</td><td>8.17</td><td>262</td><td>4.05</td></tr><tr><td>400 ppm</td><td>8.04</td><td>211</td><td>3.28</td></tr><tr><td>560 ppm</td><td>7.92</td><td>169</td><td>2.62</td></tr><tr><td>1000 ppm</td><td>7.70</td><td>110</td><td>1.70</td></tr></table>

**Two predictions.** First you had to guess how the pH changes when today's air contains more CO₂: it falls. Then came the carbonate ions: although more carbon is stored in the sea, they decrease. You checked both with the slider. By the way, today's air already holds more than 420 ppm; 400 ppm is a rounded value.

So more CO₂ in the air means: the pH falls, carbonate decreases and so does the saturation Ω. In the picture the lime shell is drawn smaller at 1000 ppm. That is only a symbol for the fact that building shells gets harder.`
    },
    why: {
      de: `**Schritt 1: Lösen.** CO₂ aus der Luft löst sich im Wasser. Je höher der CO₂-Anteil der Luft, desto mehr löst sich (Henry-Gesetz: Die [[konzentration]] ist proportional zum Partialdruck).

**Schritt 2: Reagieren.** Das gelöste CO₂ reagiert mit Wasser: CO₂ + H₂O ⇌ H⁺ + HCO₃⁻. Es entstehen H⁺-Ionen (genauer: Oxonium-Ionen), also sinkt der pH-Wert.

**Schritt 3: Abfangen.** Die meisten neuen H⁺-Ionen bleiben nicht frei. Carbonat-Ionen nehmen sie auf: H⁺ + CO₃²⁻ → HCO₃⁻. Addiert man beide Gleichungen, erhält man **CO₂ + CO₃²⁻ + H₂O → 2 HCO₃⁻**. Darum steigt die gesamte Menge an gelöstem Kohlenstoff, während die Carbonatmenge sinkt. Im Meerwasser fängt auch Borat einen Teil der H⁺-Ionen ab.

**Warum sinkt der pH-Wert trotzdem?** Das Abfangen ist ein Gleichgewicht, es ist nie vollständig. Ein kleiner Rest an zusätzlichen H⁺-Ionen bleibt. Die Carbonat-Ionen wirken wie ein [[puffer]]: ein Schwamm, der viel aufsaugt, aber dabei selbst voller wird.

**Warum ist das für die Schalen schlimm?** Korallen, Muscheln und Schnecken bauen ihren Kalk aus Ca²⁺ und CO₃²⁻. Calcium ist im Meer reichlich vorhanden, seine Konzentration ändert sich kaum. Knapp wird das Carbonat. Stell dir eine Baustelle vor, auf der es genug Mörtel gibt, aber immer weniger Steine: Man kann noch bauen, muss aber mehr Mühe aufwenden. In kaltem Wasser ist die Lage von Natur aus schwieriger, denn es löst mehr CO₂ und enthält weniger Carbonat. Darum trifft die Versauerung die Polarmeere zuerst.

**Die Rechnung dahinter.** Für das zweite Gleichgewicht gilt K₂ = c(H⁺) · c(CO₃²⁻) / c(HCO₃⁻), also c(CO₃²⁻) = K₂ · c(HCO₃⁻) / c(H⁺). Von 280 auf 1000 ppm steigt c(HCO₃⁻) nur auf das 1,23-Fache, c(H⁺) aber auf das 2,91-Fache. Deshalb sinkt das Carbonat auf das 0,42-Fache: von 262 auf 110 µmol/kg.`,
      zh: `**第 1 步：溶解。** 空气中的 CO₂ 溶入水中。空气中 CO₂ 的比例越高，溶解得越多（亨利定律：[[konzentration]]与分压成正比）。

**第 2 步：反应。** 溶解的 CO₂ 与水反应：CO₂ + H₂O ⇌ H⁺ + HCO₃⁻。生成 H⁺ 离子（更准确地说是水合氢离子），因此 pH 值下降。

**第 3 步：被接住。** 大部分新生成的 H⁺ 离子并不保持自由。碳酸根离子把它们接住：H⁺ + CO₃²⁻ → HCO₃⁻。两个方程相加得到 **CO₂ + CO₃²⁻ + H₂O → 2 HCO₃⁻**。所以溶解碳的总量增加，而碳酸根减少。海水中硼酸根也接住一部分 H⁺ 离子。

**为什么 pH 值仍然下降？** 接住 H⁺ 是一个平衡过程，永远不会彻底，总会剩下少量多出来的 H⁺ 离子。碳酸根离子起着[[puffer|缓冲]]作用：好比一块吸水很多的海绵，但吸的同时自己也越来越满。

**为什么这对外壳不利？** 珊瑚、贝类和螺类用 Ca²⁺ 和 CO₃²⁻ 构建石灰。海水中钙很充足，浓度几乎不变，紧缺的是碳酸根。可以想象一个工地：灰浆足够，砖却越来越少——还能盖房，但要花更多力气。冷水天然就更困难，因为它溶解更多 CO₂、含的碳酸根更少。所以酸化最先影响极地海洋。

**背后的计算。** 第二个平衡满足 K₂ = c(H⁺) · c(CO₃²⁻) / c(HCO₃⁻)，即 c(CO₃²⁻) = K₂ · c(HCO₃⁻) / c(H⁺)。从 280 ppm 到 1000 ppm，c(HCO₃⁻) 只增加到 1.23 倍，c(H⁺) 却增加到 2.91 倍。因此碳酸根降到原来的 0.42 倍：从 262 降到 110 µmol/kg。`,
      en: `**Step 1: dissolving.** CO₂ from the air dissolves in the water. The higher the CO₂ share of the air, the more dissolves (Henry's law: the [[konzentration]] is proportional to the partial pressure).

**Step 2: reacting.** The dissolved CO₂ reacts with water: CO₂ + H₂O ⇌ H⁺ + HCO₃⁻. H⁺ ions form (more precisely: hydronium ions), so the pH falls.

**Step 3: catching.** Most of the new H⁺ ions do not stay free. Carbonate ions take them up: H⁺ + CO₃²⁻ → HCO₃⁻. Adding both equations gives **CO₂ + CO₃²⁻ + H₂O → 2 HCO₃⁻**. That is why the total amount of dissolved carbon rises while the amount of carbonate falls. In seawater, borate also catches some of the H⁺ ions.

**Why does the pH fall anyway?** Catching is an equilibrium, it is never complete. A small remainder of extra H⁺ ions is left. The carbonate ions act as a [[puffer]]: a sponge that soaks up a lot but gets fuller as it does so.

**Why is that bad for shells?** Corals, mussels and snails build their lime from Ca²⁺ and CO₃²⁻. There is plenty of calcium in the sea, and its concentration hardly changes. It is carbonate that runs short. Picture a building site with enough mortar but fewer and fewer bricks: you can still build, but it takes more effort. In cold water the situation is harder by nature, because it dissolves more CO₂ and holds less carbonate. So acidification hits the polar seas first.

**The calculation behind it.** For the second equilibrium K₂ = c(H⁺) · c(CO₃²⁻) / c(HCO₃⁻), so c(CO₃²⁻) = K₂ · c(HCO₃⁻) / c(H⁺). From 280 to 1000 ppm, c(HCO₃⁻) rises only by a factor of 1.23, but c(H⁺) by a factor of 2.91. So carbonate falls to 0.42 times its value: from 262 to 110 µmol/kg.`
    },
    formula: {
      intro: {
        de: 'Ob eine Kalkschale wachsen kann oder sich löst, sagt die Sättigung Ω. Sie vergleicht das Ionenprodukt im Wasser mit dem [[loeslichkeitsprodukt]].',
        zh: '钙质外壳能生长还是会溶解，由饱和度 Ω 决定。它把水中的离子积与[[loeslichkeitsprodukt]]作比较。',
        en: 'Whether a lime shell can grow or dissolves is told by the saturation Ω. It compares the ion product in the water with the [[loeslichkeitsprodukt]].'
      },
      eq: {
        de: 'Ω = c(Ca²⁺) · c(CO₃²⁻) / K_L    c(H⁺) = 10^(−pH) mol/kg',
        zh: 'Ω = c(Ca²⁺) · c(CO₃²⁻) / K_L    c(H⁺) = 10^(−pH) mol/kg',
        en: 'Ω = c(Ca²⁺) · c(CO₃²⁻) / K_sp    c(H⁺) = 10^(−pH) mol/kg'
      },
      read: {
        de: 'Omega ist gleich Calciumkonzentration mal Carbonatkonzentration durch Löslichkeitsprodukt. Die H⁺-Konzentration ist zehn hoch minus pH.',
        zh: 'Ω 等于钙离子浓度乘碳酸根浓度除以溶度积。H⁺ 浓度等于十的负 pH 次方。',
        en: 'Omega equals calcium concentration times carbonate concentration divided by the solubility product. The H⁺ concentration is ten to the minus pH.'
      },
      symbols: [
        ['Ω', { de: 'Sättigung (ohne Einheit): über 1 kann Kalk entstehen, unter 1 löst er sich', zh: '饱和度（无单位）：大于 1 时石灰可以形成，小于 1 时溶解', en: 'saturation (no unit): above 1 lime can form, below 1 it dissolves' }],
        ['c(Ca²⁺)', { de: 'Calciumkonzentration, im Modell 10,3 mmol/kg (bleibt fast gleich)', zh: '钙离子浓度，模型中为 10.3 mmol/kg（几乎不变）', en: 'calcium concentration, 10.3 mmol/kg in the model (almost constant)' }],
        ['c(CO₃²⁻)', { de: 'Carbonatkonzentration in mol/kg', zh: '碳酸根浓度，单位 mol/kg', en: 'carbonate concentration in mol/kg' }],
        [{ de: 'K_L', zh: 'K_L', en: 'K_sp' }, { de: 'Löslichkeitsprodukt von Aragonit, 6,65 · 10⁻⁷ mol²/kg²', zh: '文石的溶度积，6.65 · 10⁻⁷ mol²/kg²', en: 'solubility product of aragonite, 6.65 · 10⁻⁷ mol²/kg²' }]
      ],
      example: {
        de: `Bei 1000 ppm: c(CO₃²⁻) = 110 µmol/kg = 0,000110 mol/kg. Also Ω = 0,0103 · 0,000110 / (6,65 · 10⁻⁷) ≈ 1,70.

Ω = 1 wäre erreicht bei c(CO₃²⁻) = K_L / c(Ca²⁺) ≈ 65 µmol/kg.

pH-Vergleich 280 → 400 ppm: Der pH-Wert sinkt von 8,17 auf 8,04, ungerundet um 0,124 Einheiten. c(H⁺) wird also 10^0,124 ≈ 1,33-mal so groß: 33 % mehr H⁺-Ionen.`,
        zh: `1000 ppm 时：c(CO₃²⁻) = 110 µmol/kg = 0.000110 mol/kg。于是 Ω = 0.0103 · 0.000110 / (6.65 · 10⁻⁷) ≈ 1.70。

当 c(CO₃²⁻) = K_L / c(Ca²⁺) ≈ 65 µmol/kg 时，Ω = 1。

pH 比较 280 → 400 ppm：pH 从 8.17 降到 8.04，未舍入的差值是 0.124 个单位。所以 c(H⁺) 变为 10^0.124 ≈ 1.33 倍：H⁺ 离子多了 33%。`,
        en: `At 1000 ppm: c(CO₃²⁻) = 110 µmol/kg = 0.000110 mol/kg. So Ω = 0.0103 · 0.000110 / (6.65 · 10⁻⁷) ≈ 1.70.

Ω = 1 would be reached at c(CO₃²⁻) = K_sp / c(Ca²⁺) ≈ 65 µmol/kg.

pH comparison 280 → 400 ppm: the pH falls from 8.17 to 8.04, unrounded by 0.124 units. So c(H⁺) becomes 10^0.124 ≈ 1.33 times as large: 33 % more H⁺ ions.`
      },
      deeper: {
        de: 'Die Anteile im Diagramm: Bei 280 ppm sind es etwa 0,4 % CO₂, 86,0 % HCO₃⁻ und 13,6 % CO₃²⁻, bei 1000 ppm 1,3 %, 93,6 % und 5,1 %. Der gesamte gelöste Kohlenstoff steigt von 1925 auf 2168 µmol/kg. Die Alkalinität (die Summe der Säurebindung) hält das Modell konstant: Das Lösen von CO₂ ändert sie nicht.',
        zh: '图中的比例：280 ppm 时约为 CO₂ 0.4%、HCO₃⁻ 86.0%、CO₃²⁻ 13.6%；1000 ppm 时为 1.3%、93.6% 和 5.1%。溶解碳总量从 1925 增加到 2168 µmol/kg。模型保持碱度（结合酸的总能力）不变：CO₂ 溶解不会改变它。',
        en: 'The fractions in the diagram: at 280 ppm about 0.4 % CO₂, 86.0 % HCO₃⁻ and 13.6 % CO₃²⁻, at 1000 ppm 1.3 %, 93.6 % and 5.1 %. The total dissolved carbon rises from 1925 to 2168 µmol/kg. The model keeps the alkalinity (the total acid-binding capacity) constant: dissolving CO₂ does not change it.'
      }
    },
    mistakes: [
      {
        claim: { de: '„Versauerung heißt, das Meer ist jetzt sauer.“', zh: '“酸化就是说海水现在是酸性的。”', en: '"Acidification means the ocean is acidic now."' },
        fix: { de: 'Der neutrale Punkt liegt bei 25 °C bei etwa pH 7, in salzigem Meerwasser sogar etwas darunter. Selbst bei 1000 ppm zeigt das Modell 7,70: leicht basisch. Gemeint ist die Richtung der Änderung.', zh: '25 °C 时中性点约在 pH 7，在含盐的海水中还要略低一些。即使在 1000 ppm，模型显示的也是 7.70：弱碱性。“酸化”指的是变化的方向。', en: 'At 25 °C the neutral point is at about pH 7, in salty seawater even slightly lower. Even at 1000 ppm the model shows 7.70: slightly basic. The word means the direction of the change.' }
      },
      {
        claim: { de: '„Mehr CO₂ im Meer liefert mehr Carbonat für die Schalen.“', zh: '“海里的 CO₂ 越多，构建外壳的碳酸根就越多。”', en: '"More CO₂ in the sea supplies more carbonate for shells."' },
        fix: { de: 'Der gesamte Kohlenstoff nimmt zu, aber als Hydrogencarbonat. Carbonat wird dabei verbraucht: CO₂ + CO₃²⁻ + H₂O → 2 HCO₃⁻.', zh: '碳的总量增加了，但是以碳酸氢根的形式。碳酸根反而被消耗：CO₂ + CO₃²⁻ + H₂O → 2 HCO₃⁻。', en: 'The total carbon increases, but as hydrogencarbonate. Carbonate is used up: CO₂ + CO₃²⁻ + H₂O → 2 HCO₃⁻.' }
      },
      {
        claim: { de: '„0,12 pH-Einheiten sind fast nichts.“', zh: '“0.12 个 pH 单位几乎可以忽略。”', en: '"0.12 pH units are next to nothing."' },
        fix: { de: 'Die pH-Skala ist logarithmisch. 0,12 Einheiten weniger bedeuten rund ein Drittel mehr H⁺-Ionen.', zh: 'pH 是对数标度。降低 0.12 个单位意味着 H⁺ 离子大约多了三分之一。', en: 'The pH scale is logarithmic. 0.12 units lower means about one third more H⁺ ions.' }
      },
      {
        claim: { de: '„Sobald das CO₂ steigt, lösen sich alle Muschelschalen auf.“', zh: '“CO₂ 一上升，所有贝壳就会溶解。”', en: '"As soon as CO₂ rises, all shells dissolve."' },
        fix: { de: 'Aragonit löst sich erst bei Ω unter 1. Im warmen Oberflächenwasser des Modells bleibt Ω selbst bei 1000 ppm bei 1,70. Schalenbau kostet dann aber mehr Energie. In kaltem Polarwasser ist Ω kleiner und kann schon heute zeitweise unter 1 liegen.', zh: '只有 Ω 小于 1 时文石才会溶解。模型中温暖的表层海水即使在 1000 ppm 时 Ω 仍为 1.70。但这时构建外壳要消耗更多能量。冷的极地海水 Ω 更小，如今有时已经低于 1。', en: 'Aragonite dissolves only when Ω is below 1. In the warm surface water of the model Ω is still 1.70 even at 1000 ppm. But building shells then costs more energy. In cold polar water Ω is smaller and can already drop below 1 at times today.' }
      }
    ],
    life: {
      de: `**Sprudelwasser** schmeckt leicht säuerlich, weil gelöstes CO₂ dort H⁺-Ionen bildet. Wer in einem Aquarium CO₂ für die Pflanzen zudosiert, senkt damit auch den pH-Wert und muss ihn im Auge behalten.

An der nordamerikanischen Pazifikküste starben in Austernzuchten um 2007 massenhaft Larven, als CO₂-reiches Tiefenwasser an die Küste stieg. Heute überwachen Züchter dort das Wasser und geben bei Bedarf Natriumcarbonat zu.

Als Nächstes geht es um die **Stoßtheorie: Energie und Orientierung**: wann ein Zusammenstoß von Teilchen wirklich zu einer Reaktion führt.`,
      zh: `**气泡水**尝起来微酸，因为其中溶解的 CO₂ 生成了 H⁺ 离子。在水族箱里为水草添加 CO₂ 的人，同时也降低了 pH 值，必须留意它。

2007 年前后，北美太平洋沿岸的牡蛎育苗场里，富含 CO₂ 的深层水上涌到岸边时，幼体大量死亡。如今那里的养殖者监测水质，需要时加入碳酸钠。

下一课是**碰撞理论：能量与取向**：粒子相撞在什么情况下才真正引发反应。`,
      en: `**Sparkling water** tastes slightly sour because dissolved CO₂ forms H⁺ ions there. Whoever adds CO₂ to an aquarium for the plants also lowers the pH and has to keep an eye on it.

On the North American Pacific coast, larvae died in large numbers in oyster hatcheries around 2007 when CO₂-rich deep water rose to the coast. Today the growers there monitor the water and add sodium carbonate when needed.

Next comes **Collision theory: energy and orientation**: when a collision of particles really leads to a reaction.`
    },
    quiz: [
      {
        q: { de: 'Wann löst sich eine Schale aus Aragonit im Meerwasser auf?', zh: '文石外壳在海水中什么时候会溶解？', en: 'When does an aragonite shell dissolve in seawater?' },
        options: [
          { de: 'Wenn Ω kleiner als 1 ist.', zh: '当 Ω 小于 1 时。', en: 'When Ω is less than 1.' },
          { de: 'Sobald Ω kleiner als 4 ist.', zh: '只要 Ω 小于 4。', en: 'As soon as Ω is less than 4.' },
          { de: 'Erst wenn der pH-Wert unter 7 liegt, vorher nie.', zh: '只有 pH 低于 7 时，之前绝不会。', en: 'Only once the pH is below 7, never before.' }
        ],
        answer: 0,
        explain: { de: 'Ω = 1 ist die Grenze: Darunter ist das Wasser untersättigt. Das kann auch in basischem Wasser der Fall sein.', zh: 'Ω = 1 是界限：低于它，水就是不饱和的。在碱性的水中也可能如此。', en: 'Ω = 1 is the limit: below it the water is undersaturated. That can happen in basic water too.' }
      },
      {
        q: { de: 'Die Carbonatkonzentration halbiert sich, c(Ca²⁺) und K_L bleiben gleich. Was geschieht mit Ω?', zh: '碳酸根浓度减半，c(Ca²⁺) 和 K_L 不变。Ω 会怎样？', en: 'The carbonate concentration halves, c(Ca²⁺) and K_sp stay the same. What happens to Ω?' },
        options: [
          { de: 'Es halbiert sich.', zh: '减半。', en: 'It halves.' },
          { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
          { de: 'Es verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
          { de: 'Es sinkt auf ein Viertel.', zh: '降到四分之一。', en: 'It falls to a quarter.' }
        ],
        answer: 0,
        explain: { de: 'Ω ist proportional zu c(CO₃²⁻).', zh: 'Ω 与 c(CO₃²⁻) 成正比。', en: 'Ω is proportional to c(CO₃²⁻).' }
      },
      {
        q: { de: 'Was zeigt das Modell, wenn das CO₂ in der Luft von 280 auf 1000 ppm steigt?', zh: '当空气中的 CO₂ 从 280 ppm 升到 1000 ppm 时，模型显示什么？', en: 'What does the model show when CO₂ in the air rises from 280 to 1000 ppm?' },
        options: [
          { de: 'Mehr gelöster Kohlenstoff insgesamt, aber weniger Carbonat.', zh: '溶解碳总量增加，但碳酸根减少。', en: 'More dissolved carbon in total, but less carbonate.' },
          { de: 'Mehr gelöster Kohlenstoff und mehr Carbonat.', zh: '溶解碳和碳酸根都增加。', en: 'More dissolved carbon and more carbonate.' },
          { de: 'Weniger gelöster Kohlenstoff und weniger Carbonat.', zh: '溶解碳和碳酸根都减少。', en: 'Less dissolved carbon and less carbonate.' }
        ],
        answer: 0,
        explain: { de: 'Der Kohlenstoff wandert vor allem ins Hydrogencarbonat; Carbonat wird verbraucht.', zh: '碳主要进入碳酸氢根；碳酸根被消耗。', en: 'The carbon goes mainly into hydrogencarbonate; carbonate is used up.' }
      }
    ],
    ledger: [
      { v: 8.17, calc: () => oc(280).pH, note: 'pH at 280 ppm' },
      { v: 8.04, calc: () => oc(400).pH, note: 'pH at 400 ppm' },
      { v: 7.92, calc: () => oc(560).pH, note: 'pH at 560 ppm' },
      { v: 7.70, calc: () => oc(1000).pH, note: 'pH at 1000 ppm' },
      { v: 262, calc: () => oc(280).co3, note: 'carbonate 280' },
      { v: 211, calc: () => oc(400).co3, note: 'carbonate 400' },
      { v: 169, calc: () => oc(560).co3, note: 'carbonate 560' },
      { v: 110, calc: () => oc(1000).co3, note: 'carbonate 1000' },
      { v: 4.05, calc: () => oc(280).om, note: 'Ω 280' },
      { v: 3.28, calc: () => oc(400).om, note: 'Ω 400' },
      { v: 2.62, calc: () => oc(560).om, note: 'Ω 560' },
      { v: 1.70, calc: () => oc(1000).om, note: 'Ω 1000' },
      { v: 1.23, calc: () => oc(1000).hco3 / oc(280).hco3, note: 'HCO3 ratio' },
      { v: 2.91, calc: () => oc(1000).h / oc(280).h, note: 'H+ ratio' },
      { v: 0.42, calc: () => oc(1000).co3 / oc(280).co3, note: 'carbonate ratio' },
      { v: 65, calc: () => Ksp / Ca * 1e6, note: 'carbonate at Ω = 1, µmol/kg' },
      { v: 0.000110, calc: () => oc(1000).co3 * 1e-6, note: 'carbonate in mol/kg' },
      { v: 0.12, calc: () => oc(280).pH - oc(400).pH, note: 'pH drop' },
      { v: 0.124, calc: () => oc(280).pH - oc(400).pH, note: 'pH drop, unrounded' },
      { v: 1.33, calc: () => oc(400).h / oc(280).h, note: 'H+ factor 280→400' },
      { v: 33, calc: () => (oc(400).h / oc(280).h - 1) * 100, note: 'H+ increase %' },
      { v: 0.4, calc: () => oc(280).fCO2, note: 'CO2 fraction 280' },
      { v: 86.0, calc: () => oc(280).fH, note: 'HCO3 fraction 280' },
      { v: 13.6, calc: () => oc(280).fC, note: 'CO3 fraction 280' },
      { v: 1.3, calc: () => oc(1000).fCO2, note: 'CO2 fraction 1000' },
      { v: 93.6, calc: () => oc(1000).fH, note: 'HCO3 fraction 1000' },
      { v: 5.1, calc: () => oc(1000).fC, note: 'CO3 fraction 1000' },
      { v: 1925, calc: () => oc(280).dic, note: 'total carbon 280' },
      { v: 2168, calc: () => oc(1000).dic, note: 'total carbon 1000' }
    ]
  });
})();
