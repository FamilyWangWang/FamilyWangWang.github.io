/* W-B02 · Wissen: Wärmeausdehnung / 热胀冷缩 / Thermal expansion */
Lab.deep({
  id: 'W-B02',
  lead: {
    de: 'Feste Körper werden beim Erwärmen etwas länger und beim Abkühlen wieder kürzer: das ist die [[waermeausdehnung]]. Die Verlängerung ist proportional zur Ausgangslänge und zur Temperaturänderung und hängt vom Stoff ab: **Δl = α · l₀ · ΔT**.',
    zh: '固体受热时会稍微变长，冷却时又变短：这就是[[waermeausdehnung]]。伸长量与原长和温度变化量成正比，并且与物质种类有关：**Δl = α · l₀ · ΔT**。',
    en: 'Solids get a little longer when heated and shorter again when cooled: this is [[waermeausdehnung]]. The extension is proportional to the original length and to the temperature change, and it depends on the substance: **Δl = α · l₀ · ΔT**.'
  },
  seen: {
    de: `Ein Aluminiumrohr war an der Klemme festgehalten, sein freies Ende drückte 60 cm weiter auf die [[messuhr]]. Der Thermostat pumpte Wasser durch das Rohr, das dessen Temperatur annahm. Am Anfang waren es 20 °C. Zum Erwärmen auf 40 °C, 60 °C und 80 °C kam diese Messreihe heraus:

<table><tr><th>Wassertemperatur</th><th>ΔT</th><th>Δl</th></tr><tr><td>40 °C</td><td>20 K</td><td>0,29 mm</td></tr><tr><td>60 °C</td><td>40 K</td><td>0,58 mm</td></tr><tr><td>80 °C</td><td>60 K</td><td>0,86 mm</td></tr></table>

Doppeltes ΔT – doppelte Verlängerung, dreifaches ΔT – dreifache. Beachte: ΔT ist der Unterschied zu 20 °C, nicht die Wassertemperatur selbst.

Dann saß die Klemme nur 30 cm vor der Messuhr. Bei 80 °C zeigte die Uhr **0,43 mm**: halb so viel wie bei 60 cm.

Zuletzt hast du bei 80 °C und 60 cm drei Stoffe verglichen: Aluminium 0,86 mm, Kupfer **0,61 mm**, Eisen **0,43 mm**. Gleiche Bedingungen, verschiedene Ergebnisse.

Beim [[bimetall]] (Kupfer unten, Eisen oben) bog sich die Spitze bei 150 °C um 19,5 mm nach oben, bei −20 °C nach unten.`,
    zh: `铝管被夹子固定，它的自由端在 60 cm 远处顶着[[messuhr]]。恒温器把水泵入管中，管子的温度随之变得和水温相同。开始时是 20 °C。依次加热到 40 °C、60 °C 和 80 °C，得到这样一组数据：

<table><tr><th>水温</th><th>ΔT</th><th>Δl</th></tr><tr><td>40 °C</td><td>20 K</td><td>0.29 mm</td></tr><tr><td>60 °C</td><td>40 K</td><td>0.58 mm</td></tr><tr><td>80 °C</td><td>60 K</td><td>0.86 mm</td></tr></table>

ΔT 加倍，伸长量加倍；ΔT 变为三倍，伸长量也变为三倍。注意：ΔT 是相对于 20 °C 的温度差，不是水温本身。

后来夹子离百分表只有 30 cm。80 °C 时表上显示 **0.43 mm**：是 60 cm 时的一半。

最后你在 80 °C、60 cm 的条件下比较了三种物质：铝 0.86 mm，铜 **0.61 mm**，铁 **0.43 mm**。条件相同，结果却不同。

对于[[bimetall]]（下层铜，上层铁），150 °C 时末端向上弯曲 19.5 mm，−20 °C 时向下弯曲。`,
    en: `An aluminium tube was held at the clamp, and its free end pressed on the [[messuhr]] 60 cm further on. The thermostat pumped water through the tube, and the tube took on its temperature. At the start it was 20 °C. Heating to 40 °C, 60 °C and 80 °C gave this series:

<table><tr><th>water temperature</th><th>ΔT</th><th>Δl</th></tr><tr><td>40 °C</td><td>20 K</td><td>0.29 mm</td></tr><tr><td>60 °C</td><td>40 K</td><td>0.58 mm</td></tr><tr><td>80 °C</td><td>60 K</td><td>0.86 mm</td></tr></table>

Twice the ΔT – twice the extension; three times the ΔT – three times the extension. Note: ΔT is the difference from 20 °C, not the water temperature itself.

Then the clamp sat only 30 cm from the gauge. At 80 °C the gauge showed **0.43 mm**: half as much as at 60 cm.

Finally, at 80 °C and 60 cm you compared three substances: aluminium 0.86 mm, copper **0.61 mm**, iron **0.43 mm**. Same conditions, different results.

With the [[bimetall]] (copper below, iron above) the tip bent 19.5 mm upwards at 150 °C and downwards at −20 °C.`
  },
  why: {
    de: `Alle Stoffe bestehen aus Teilchen, die ständig zittern. Je wärmer der Körper, desto heftiger zittern sie, und desto mehr Platz brauchen sie: Ihr mittlerer Abstand wächst. Die Teilchen selbst werden nicht größer. Die winzigen Abstandszuwächse addieren sich entlang des Rohrs zu einer messbaren Verlängerung.

Daraus folgen die beiden Proportionalitäten. Mehr Erwärmung – heftigeres Zittern, also mehr Abstand: **Δl ~ ΔT**. Ein doppelt so langes Rohr hat doppelt so viele Teilchen in einer Reihe, jede Strecke wächst gleich: **Δl ~ l₀**.

Warum zeigen Aluminium, Kupfer und Eisen verschiedene Werte? Die Teilchen sind verschieden stark aneinander gebunden. Wie stark sich ein Stoff ausdehnt, ist eine Stoffeigenschaft und wird durch die Zahl α angegeben.

Das Bimetall nutzt genau diesen Unterschied. Kupfer und Eisen sind fest verbunden. **Beide** Metalle werden beim Erwärmen länger, nur das Kupfer mehr. Der Streifen kann nicht gerade bleiben und krümmt sich so, dass das Kupfer außen liegt. Unter der Ausgangstemperatur zieht sich das Kupfer stärker zusammen und liegt innen.`,
    zh: `所有物质都由不停抖动的粒子构成。物体越热，粒子抖动得越剧烈，需要的空间也越大：它们之间的平均距离变大一些。粒子本身并不会变大。这些微小的距离增量沿管子累加起来，就成了可以测量的伸长。

由此得到两个正比关系。升温越多，抖动越剧烈，距离也越大：**Δl ∝ ΔT**。管子长一倍，一排里的粒子就多一倍，每一段增加得一样多：**Δl ∝ l₀**。

为什么铝、铜、铁的数值不同？因为粒子之间结合的强弱不同。物质膨胀的程度是物质的性质，用数 α 表示。

双金属片正是利用了这种差别。铜和铁牢固地结合在一起。加热时**两种**金属都变长，只是铜变得更多。金属片不能保持笔直，就弯曲成铜在外侧的形状。低于起始温度时，铜收缩得更多，位于内侧。`,
    en: `All substances consist of particles that are constantly jiggling. The warmer the body, the more violently they jiggle and the more room they need: their mean distance becomes a little larger. The particles themselves do not get bigger. The tiny gains in distance add up along the tube to a measurable extension.

The two proportionalities follow. More warming – more violent jiggling, so more distance: **Δl ∝ ΔT**. A tube twice as long has twice as many particles in a row, and every stretch grows equally: **Δl ∝ l₀**.

Why do aluminium, copper and iron show different values? Their particles are bound to each other with different strength. How much a substance expands is a property of the substance, given as the number α.

The bimetal uses exactly this difference. Copper and iron are firmly joined. When heated, **both** metals get longer, only the copper more. The strip cannot stay straight and curves so that the copper is on the outside. Below the starting temperature, the copper contracts more and is on the inside.`
  },
  formula: {
    intro: {
      de: 'Die drei Beobachtungen – Δl ~ ΔT, Δl ~ l₀ und „hängt vom Stoff ab“ – stecken in einer Formel. α sammelt, was vom Stoff abhängt.',
      zh: '三个观察——Δl ∝ ΔT、Δl ∝ l₀ 和“与物质有关”——都包含在一个公式里。α 汇集了与物质有关的部分。',
      en: 'The three observations – Δl ∝ ΔT, Δl ∝ l₀ and "depends on the substance" – are in one formula. α collects what depends on the substance.'
    },
    eq: 'Δl = α · l₀ · ΔT',
    read: {
      de: 'Delta l gleich Alpha mal l null mal Delta T.',
      zh: 'Δl 等于 α 乘 l₀ 乘 ΔT。',
      en: 'delta l equals alpha times l zero times delta T.'
    },
    symbols: [
      ['Δl', { de: 'Verlängerung in mm (oder m)', zh: '伸长量，单位 mm（或 m）', en: 'extension in mm (or m)' }],
      ['α', { de: '[[ausdehnungskoeffizient]] in mm/(m·K): Aluminium 0,024, Kupfer 0,017, Eisen 0,012', zh: '[[ausdehnungskoeffizient]]，单位 mm/(m·K)：铝 0.024，铜 0.017，铁 0.012', en: '[[ausdehnungskoeffizient]] in mm/(m·K): aluminium 0.024, copper 0.017, iron 0.012' }],
      ['l₀', { de: 'Ausgangslänge in m (hier: Abstand Klemme–Messuhr)', zh: '原长，单位 m（这里：夹子到百分表的距离）', en: 'original length in m (here: distance clamp to gauge)' }],
      ['ΔT', { de: 'Temperaturänderung in K (hier: T − 20 °C)', zh: '温度变化量，单位 K（这里：T − 20 °C）', en: 'temperature change in K (here: T − 20 °C)' }]
    ],
    example: {
      de: `Aluminiumrohr, l₀ = 0,6 m, Wasser mit 80 °C: ΔT = 80 °C − 20 °C = 60 K.

Δl = 0,024 mm/(m·K) · 0,6 m · 60 K = 0,864 mm ≈ **0,86 mm** – wie bei deiner Messung.

Bei Eisen: 0,012 mm/(m·K) · 0,6 m · 60 K = **0,43 mm** (gerundet), wie die Messuhr.`,
      zh: `铝管，l₀ = 0.6 m，水温 80 °C：ΔT = 80 °C − 20 °C = 60 K。

Δl = 0.024 mm/(m·K) × 0.6 m × 60 K = 0.864 mm ≈ **0.86 mm**——和你的测量一致。

铁：0.012 mm/(m·K) × 0.6 m × 60 K = **0.43 mm**（四舍五入）。与百分表相同。`,
      en: `Aluminium tube, l₀ = 0.6 m, water at 80 °C: ΔT = 80 °C − 20 °C = 60 K.

Δl = 0.024 mm/(m·K) · 0.6 m · 60 K = 0.864 mm ≈ **0.86 mm** – as in your measurement.

For iron: 0.012 mm/(m·K) · 0.6 m · 60 K = **0.43 mm** (rounded). Like the gauge.`
    },
    deeper: {
      de: 'Eine 100 m lange Eisen- oder Stahlbrücke (mit dem Wert von Eisen, α = 0,012 mm/(m·K)) ändert sich zwischen −20 °C und 40 °C, also um ΔT = 60 K, um Δl = 0,012 mm/(m·K) · 100 m · 60 K = 72 mm = 7,2 cm. Die Formel gilt als gute Näherung, wenn ΔT nicht zu groß ist.',
      zh: '一座 100 m 长的铁桥或钢桥（取铁的数值 α = 0.012 mm/(m·K)），在 −20 °C 到 40 °C 之间，即 ΔT = 60 K，长度变化为 Δl = 0.012 mm/(m·K) × 100 m × 60 K = 72 mm = 7.2 cm。当 ΔT 不太大时，这个公式是很好的近似。',
      en: 'A 100 m long iron or steel bridge (using the value for iron, α = 0.012 mm/(m·K)) changes between −20 °C and 40 °C, so by ΔT = 60 K, by Δl = 0.012 mm/(m·K) · 100 m · 60 K = 72 mm = 7.2 cm. The formula is a good approximation as long as ΔT is not too large.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Erwärmen werden die Teilchen selbst größer.“', zh: '“受热时粒子本身变大了。”', en: '"When heated, the particles themselves get bigger."' },
      fix: {
        de: 'Die Teilchen bleiben gleich groß. Sie zittern heftiger und halten im Mittel mehr Abstand. Darum wird der ganze Körper größer.',
        zh: '粒子大小不变。它们抖动得更剧烈，平均相互距离稍微变大。所以整个物体变大了。',
        en: 'The particles stay the same size. They jiggle more and keep a slightly larger mean distance from each other. That is why the whole body gets bigger.'
      }
    },
    {
      claim: { de: '„Bei gleicher Länge und gleicher Erwärmung dehnen sich alle Metalle gleich stark aus.“', zh: '“长度相同、升温相同，所有金属伸长得一样多。”', en: '"With the same length and the same warming, all metals expand equally."' },
      fix: {
        de: 'Nein. Bei 60 cm und ΔT = 60 K dehnt sich Aluminium um 0,86 mm aus, Kupfer um 0,61 mm, Eisen nur um 0,43 mm. Deswegen gibt es für jeden Stoff einen eigenen Wert α.',
        zh: '不对，这取决于物质。60 cm、ΔT = 60 K 时，铝伸长 0.86 mm，铜 0.61 mm，铁只有 0.43 mm。所以每种物质都有自己的 α 值。',
        en: 'No, it depends on the substance. At 60 cm and ΔT = 60 K aluminium extends by 0.86 mm, copper by 0.61 mm, iron only by 0.43 mm. That is why each substance has its own value α.'
      }
    },
    {
      claim: { de: '„Bei 80 °C Wassertemperatur ist ΔT = 80 K.“', zh: '“水温 80 °C 时 ΔT = 80 K。”', en: '"At a water temperature of 80 °C, ΔT = 80 K."' },
      fix: {
        de: 'ΔT ist die Änderung gegenüber dem Start. Das Rohr begann bei 20 °C, also ist ΔT = 80 °C − 20 °C = 60 K. Mit 80 K würdest du 1,15 mm statt 0,86 mm ausrechnen.',
        zh: 'ΔT 是相对起始温度的变化量。管子从 20 °C 开始，所以 ΔT = 80 °C − 20 °C = 60 K。如果用 80 K，就会算出 1.15 mm 而不是 0.86 mm。',
        en: 'ΔT is the change from the start. The tube began at 20 °C, so ΔT = 80 °C − 20 °C = 60 K. With 80 K you would calculate 1.15 mm instead of 0.86 mm.'
      }
    },
    {
      claim: { de: '„Das Bimetall biegt sich, weil sich das eine Metall ausdehnt und das andere nicht.“', zh: '“双金属片弯曲，是因为一种金属膨胀而另一种不膨胀。”', en: '"The bimetal bends because one metal expands and the other does not."' },
      fix: {
        de: 'Beide Metalle dehnen sich aus, nur verschieden stark. Kupfer dehnt sich stärker aus als Eisen (0,017 gegen 0,012 mm pro m und K). Weil sie fest verbunden sind, muss sich der Streifen krümmen.',
        zh: '两种金属都会膨胀，只是程度不同。铜比铁伸长得更多（每米每开 0.017 mm 对 0.012 mm）。因为两者牢固地结合在一起，金属片只能弯曲。',
        en: 'Both metals expand, just by different amounts. Copper gets longer than iron (0.017 versus 0.012 mm per m and K). Because they are firmly joined, the strip has to curve.'
      }
    }
  ],
  life: {
    de: `**Brücken:** Eine 100 m lange Eisen- oder Stahlbrücke ist im Sommer bei 40 °C etwa 7 cm länger als im Winter bei −20 °C. Damit sie nicht gegen ihre Widerlager drückt oder reißt, haben Brücken **Dehnungsfugen** – Lücken, die sich öffnen und schließen.

**Stromleitungen:** Der Draht zwischen zwei Masten ist im Sommer länger und hängt tiefer durch. Im Winter zieht er sich zusammen.

**Schienen:** Gleise werden mit Lücken verlegt oder unter Spannung verschweißt, damit sie sich bei Hitze nicht verbiegen.

**Bimetall:** Ein Bimetallstreifen krümmt sich bei Temperaturänderung und kann so einen Schalter bewegen. Das nutzt man in Thermostaten und Zeigerthermometern.

Im nächsten Experiment geht es um die [[aggregatzustand|Aggregatzustände]].`,
    zh: `**桥梁：** 一座 100 m 长的铁桥或钢桥，夏天 40 °C 时比冬天 −20 °C 时长约 7 cm。为了不顶住桥台或被拉断，桥梁设有**伸缩缝**：会张开和合拢的缝隙。

**输电线：** 两根电线杆之间的导线夏天较长，下垂得更低。冬天它会收缩。

**铁轨：** 铺设铁轨时留缝隙，或者在预拉状态下焊接，这样天热时它们不会弯曲变形。

**双金属片：** 双金属片在温度变化时会弯曲，可以推动开关。恒温器和指针式温度计就利用了这一点。

下一个实验讲[[aggregatzustand]]。`,
    en: `**Bridges:** a 100 m long iron or steel bridge is about 7 cm longer in summer at 40 °C than in winter at −20 °C. So that it does not push against its abutments or tear, bridges have **expansion joints** – gaps that open and close.

**Power lines:** the wire between two masts is longer in summer and sags lower. In winter it contracts.

**Rails:** tracks are laid with gaps or welded under tension, so that they do not buckle in the heat.

**Bimetal:** a bimetallic strip curves when its temperature changes and can move a switch. Thermostats and dial thermometers use this.

The next experiment is about the [[aggregatzustand|states of matter]].`
  },
  quiz: [
    {
      q: { de: 'Ein Kupferrohr ist 1 m lang und wird von 20 °C auf 70 °C erwärmt. Wie viel verlängert es sich? (α = 0,017 mm/(m·K))', zh: '一根铜管长 1 m，从 20 °C 加热到 70 °C。它伸长多少？（α = 0.017 mm/(m·K)）', en: 'A copper tube is 1 m long and is heated from 20 °C to 70 °C. How much does it extend? (α = 0.017 mm/(m·K))' },
      options: [
        { de: '0,85 mm', zh: '0.85 mm', en: '0.85 mm' },
        { de: '8,5 mm', zh: '8.5 mm', en: '8.5 mm' },
        { de: '0,017 mm', zh: '0.017 mm', en: '0.017 mm' },
        { de: '0,34 mm', zh: '0.34 mm', en: '0.34 mm' }
      ],
      answer: 0,
      explain: { de: 'ΔT = 70 °C − 20 °C = 50 K. Δl = 0,017 mm/(m·K) · 1 m · 50 K = 0,85 mm. 0,017 mm wäre die Verlängerung für nur 1 K, 0,34 mm für nur 20 K.', zh: 'ΔT = 70 °C − 20 °C = 50 K。Δl = 0.017 mm/(m·K) × 1 m × 50 K = 0.85 mm。0.017 mm 只是升温 1 K 的伸长量，0.34 mm 只是升温 20 K 的。', en: 'ΔT = 70 °C − 20 °C = 50 K. Δl = 0.017 mm/(m·K) · 1 m · 50 K = 0.85 mm. 0.017 mm would be the extension for only 1 K, 0.34 mm for only 20 K.' }
    },
    {
      q: { de: 'Ein Aluminiumrohr verlängert sich bei einer bestimmten Erwärmung um 0,86 mm. Wie stark verlängert sich ein Eisenrohr gleicher Länge bei derselben Erwärmung?', zh: '一根铝管在某次升温时伸长 0.86 mm。同样长度的铁管在相同升温时伸长多少？', en: 'An aluminium tube extends by 0.86 mm for a certain warming. How much does an iron tube of the same length extend for the same warming?' },
      options: [
        { de: '0,43 mm', zh: '0.43 mm', en: '0.43 mm' },
        { de: '0,86 mm', zh: '0.86 mm', en: '0.86 mm' },
        { de: '1,72 mm', zh: '1.72 mm', en: '1.72 mm' }
      ],
      answer: 0,
      explain: { de: 'Länge und ΔT sind gleich, nur α unterscheidet sich: Eisen hat 0,012, Aluminium 0,024 mm/(m·K), also die Hälfte. Die Verlängerung ist daher auch halb so groß.', zh: '长度和 ΔT 相同，只有 α 不同：铁是 0.012，铝是 0.024 mm/(m·K)，只有一半。所以伸长量也只有一半。', en: 'Length and ΔT are the same, only α differs: iron has 0.012, aluminium 0.024 mm/(m·K), half as much. So the extension is half as large too.' }
    },
    {
      q: { de: 'Ein gerader Bimetallstreifen mit Kupfer unten und Eisen oben hat 20 °C und wird dann auf −20 °C abgekühlt. Wohin biegt er sich?', zh: '一条平直的双金属片，下层铜、上层铁，温度为 20 °C，然后冷却到 −20 °C。它向哪边弯曲？', en: 'A straight bimetallic strip with copper below and iron above is at 20 °C and is then cooled to −20 °C. Which way does it bend?' },
      options: [
        { de: 'Nach unten, zum Kupfer hin', zh: '向下，朝铜的一侧', en: 'Downwards, towards the copper' },
        { de: 'Nach oben, zum Eisen hin', zh: '向上，朝铁的一侧', en: 'Upwards, towards the iron' },
        { de: 'Gar nicht, er bleibt gerade', zh: '不弯曲，保持平直', en: 'Not at all, it stays straight' }
      ],
      answer: 0,
      explain: { de: 'Beim Abkühlen zieht sich Kupfer stärker zusammen als Eisen, die Kupferseite wird die kürzere. Die kürzere Seite liegt innen, der Streifen biegt sich also nach unten. Beim Erwärmen wäre es umgekehrt.', zh: '冷却时铜比铁收缩得更多，铜的一侧变得更短。较短的一侧在内侧，所以金属片向下弯曲。加热时情况正好相反。', en: 'When cooled, copper contracts more than iron, so the copper side becomes the shorter one. The shorter side is on the inside, so the strip bends downwards. When heated it would be the other way round.' }
    }
  ],
  ledger: [
    { v: 0.29, calc: () => 0.024 * 0.6 * 20, note: 'Al 60 cm, ΔT 20 K, mm' },
    { v: 0.58, calc: () => 0.024 * 0.6 * 40, note: 'Al 60 cm, ΔT 40 K, mm' },
    { v: 0.86, calc: () => 0.024 * 0.6 * 60, note: 'Al 60 cm, ΔT 60 K, mm' },
    { v: 0.864, calc: () => 0.024 * 0.6 * 60, note: 'Al exact, mm' },
    { v: 0.43, calc: () => 0.024 * 0.3 * 60, note: 'Al 30 cm, ΔT 60 K, mm' },
    { v: 0.61, calc: () => 0.017 * 0.6 * 60, note: 'Cu 60 cm, ΔT 60 K, mm' },
    { v: 0.43, calc: () => 0.012 * 0.6 * 60, note: 'Fe 60 cm, ΔT 60 K, mm' },
    { v: 19.5, calc: () => 0.15 * (150 - 20), note: 'bimetal tip deflection at 150 °C, mm' },
    { v: 60, calc: () => 80 - 20, note: 'ΔT for 80 °C' },
    { v: 20, calc: () => 40 - 20, note: 'ΔT for 40 °C' },
    { v: 40, calc: () => 60 - 20, note: 'ΔT for 60 °C' },
    { v: 1.15, calc: () => 0.024 * 0.6 * 80, note: 'wrong calc with ΔT = 80 K, mm' },
    { v: 72, calc: () => 0.012 * 100 * 60, note: 'bridge 100 m, ΔT 60 K, mm' },
    { v: 7.2, calc: () => 0.012 * 100 * 60 / 10, note: 'bridge in cm' },
    { v: 7, calc: () => 0.012 * 100 * 60 / 10, approx: true, note: 'bridge in cm (≈)' },
    { v: 50, calc: () => 70 - 20, note: 'quiz 1 ΔT' },
    { v: 0.85, calc: () => 0.017 * 1 * 50, note: 'quiz 1' },
    { v: 0.34, calc: () => 0.017 * 1 * 20, note: 'quiz 1 wrong option, ΔT 20 K' },
    { v: 8.5, calc: () => 0.017 * 1 * 50 * 10, note: 'quiz 1 wrong option' },
    { v: 1.72, calc: () => 2 * 0.86, note: 'quiz 2 wrong option' }
  ]
});
