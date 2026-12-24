/* H-D11 · Wissen: Saurer Regen / 酸雨 / Acid rain */
Lab.deep({
  id: 'H-D11',
  lead: {
    de: 'Regen ist schon von Natur aus leicht sauer. Gelangen zusätzlich Schwefel- und Salpetersäure hinein, sinkt sein [[ph_wert|pH-Wert]] weiter. Was dann mit einem See geschieht, hängt vor allem vom **Gestein** ringsum ab: Es kann die Säure abfangen – oder eben nicht.',
    zh: '雨水天然就略呈酸性。如果其中再混入硫酸和硝酸，它的[[ph_wert]]就会进一步降低。湖泊接下来会怎样，主要取决于周围的**岩石**：它可能把酸拦截下来，也可能做不到。',
    en: 'Rain is slightly acidic by nature. If sulfuric and nitric acid get into it as well, its [[ph_wert|pH]] falls further. What then happens to a lake depends above all on the **rock** around it: it may catch the acid – or it may not.'
  },
  seen: {
    de: `Am Anfang stand der Regler „H₃O⁺ aus Schwefel- und Salpetersäure im Regen“ auf 0 µmol/L, das Gestein am See war Granit. Die Anzeige nannte für Regen und See pH 5,61, im See gediehen drei Fische.

Dann hast du die Säuremenge erhöht. Der Regler geht in Schritten von 2 µmol/L, die Anzeige nennt den pH-Wert mit zwei Nachkommastellen:

<table><tr><th>zusätzliches H₃O⁺</th><th>pH (Anzeige)</th><th>Fische</th></tr><tr><td>0 µmol/L</td><td>5,61</td><td>gedeihen</td></tr><tr><td>2 µmol/L</td><td>5,44</td><td>wenige</td></tr><tr><td>8 µmol/L</td><td>5,06</td><td>wenige</td></tr><tr><td>10 µmol/L</td><td>4,98</td><td>keine</td></tr><tr><td>20 µmol/L</td><td>4,69</td><td>keine</td></tr></table>

Bei 8 µmol/L liegt der pH-Wert noch über 5, bei 10 µmol/L zeigt die Anzeige 4,98, also unter 5. Deshalb ist der See im Modell dort fischleer. Das ist die kleinste einstellbare Menge ohne Fische.

Danach hast du vorhergesagt, was derselbe Regen mit 20 µmol/L über Kalkstein bewirkt, und es geprüft: Der Regen hat weiterhin pH 4,69, der See auf Kalkstein aber pH 7,80. Die drei Fische sind wieder da.`,
    zh: `开始时，滑块“雨水中来自硫酸和硝酸的 H₃O⁺”在 0 µmol/L，湖边的岩石是花岗岩。读数显示雨水和湖水的 pH 都是 5.61，湖里三条鱼生长良好。

接着你增加酸量。滑块每步 2 µmol/L，读数显示两位小数的 pH：

<table><tr><th>额外的 H₃O⁺</th><th>pH（读数）</th><th>鱼</th></tr><tr><td>0 µmol/L</td><td>5.61</td><td>生长良好</td></tr><tr><td>2 µmol/L</td><td>5.44</td><td>少数</td></tr><tr><td>8 µmol/L</td><td>5.06</td><td>少数</td></tr><tr><td>10 µmol/L</td><td>4.98</td><td>没有</td></tr><tr><td>20 µmol/L</td><td>4.69</td><td>没有</td></tr></table>

8 µmol/L 时 pH 还高于 5，10 µmol/L 时读数为 4.98，已经低于 5，所以模型中的湖在这里没有鱼了。这是能设定的、湖中无鱼的最小酸量。

之后你预测了同样含 20 µmol/L 的雨落在石灰岩地区会怎样，并做了验证：雨水的 pH 仍是 4.69，石灰岩地区的湖却是 pH 7.80。三条鱼又出现了。`,
    en: `At the start the slider "H₃O⁺ from sulfuric and nitric acid in the rain" was at 0 µmol/L, and the rock at the lake was granite. The read-out gave pH 5.61 for both rain and lake, and three fish thrived.

Then you increased the amount of acid. The slider moves in steps of 2 µmol/L, and the read-out gives the pH to two decimal places:

<table><tr><th>additional H₃O⁺</th><th>pH (read-out)</th><th>fish</th></tr><tr><td>0 µmol/L</td><td>5.61</td><td>thrive</td></tr><tr><td>2 µmol/L</td><td>5.44</td><td>few</td></tr><tr><td>8 µmol/L</td><td>5.06</td><td>few</td></tr><tr><td>10 µmol/L</td><td>4.98</td><td>none</td></tr><tr><td>20 µmol/L</td><td>4.69</td><td>none</td></tr></table>

At 8 µmol/L the pH is still above 5; at 10 µmol/L the read-out shows 4.98, which is below 5. So in the model the lake has no fish there. This is the smallest amount you can set that leaves no fish.

After that you predicted what the same rain with 20 µmol/L does over limestone, and checked it: the rain still has pH 4.69, but the lake on limestone has pH 7.80. The three fish are back.`
  },
  why: {
    de: `**Warum sauberer Regen sauer ist.** Kohlenstoffdioxid aus der Luft löst sich in den Tropfen. Ein kleiner Teil reagiert mit Wasser:

CO₂ + 2 H₂O ⇌ HCO₃⁻ + H₃O⁺

Dabei entstehen [[oxonium|Oxonium-Ionen]]. Kohlensäure ist eine schwache Säure, das [[gleichgewicht|Gleichgewicht]] liegt weit links. Trotzdem sinkt der pH-Wert von 7 auf etwa 5,6. Erst darunter spricht man von [[saurer_regen|saurem Regen]].

**Woher die starken Säuren kommen.** Schwefelhaltige Kohle und schwefelhaltiges Öl setzen beim Verbrennen Schwefeldioxid frei. In Motoren und Kraftwerken reagieren bei hoher Temperatur außerdem Stickstoff und Sauerstoff zu Stickoxiden. In der Luft geht es weiter:

2 SO₂ + O₂ → 2 SO₃ und SO₃ + H₂O → H₂SO₄

4 NO₂ + O₂ + 2 H₂O → 4 HNO₃

Schwefelsäure und Salpetersäure sind starke Säuren: Sie geben ihre Protonen an Wasser praktisch vollständig ab. Deshalb genügen wenige Millionstel Mol pro Liter. Von 0 auf 20 µmol/L steigt die Oxonium-Konzentration im Modell etwa auf das 8-Fache.

**Warum Kalkstein hilft.** Kalkstein besteht vor allem aus Calciumcarbonat. Das Carbonat-Ion ist eine Base und nimmt Protonen auf, das ist eine [[neutralisation|Neutralisation]]:

CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O

Solange genug Kalk da ist, wird die ankommende Säure verbraucht. Stell dir einen riesigen Vorrat an Gegenmittel im Boden vor, der erst nach sehr langer Zeit aufgebraucht wäre. In echtem Seewasser bleibt dabei vor allem Hydrogencarbonat (HCO₃⁻) gelöst. Zusammen mit dem CO₂ wirkt es als [[puffer|Puffer]]. Granit enthält dagegen kaum Stoffe, die schnell Protonen aufnehmen.

**Grenzen des Modells.** Im Modell hat der Granitsee genau den pH-Wert des Regens und der Kalksee immer 7,80. Auch die Fischzahl springt an festen Grenzen: drei ab pH 5,5, einer von 5 bis unter 5,5, keiner unter 5. In der Natur sind die Übergänge fließend, Fischarten sind verschieden empfindlich, und auch Boden, Zuflüsse und die Größe des Sees zählen.`,
    zh: `**为什么洁净的雨水也呈酸性。** 空气中的二氧化碳溶进雨滴，其中一小部分与水反应：

CO₂ + 2 H₂O ⇌ HCO₃⁻ + H₃O⁺

反应生成[[oxonium]]。碳酸是一种弱酸，[[gleichgewicht]]远远偏向左边。尽管如此，pH 仍从 7 降到约 5.6。只有低于这个值才叫[[saurer_regen]]。

**强酸从哪里来。** 含硫的煤和石油燃烧时放出二氧化硫。此外，在发动机和发电厂的高温下，氮气和氧气反应生成氮氧化物。进入空气后反应继续：

2 SO₂ + O₂ → 2 SO₃ 和 SO₃ + H₂O → H₂SO₄

4 NO₂ + O₂ + 2 H₂O → 4 HNO₃

硫酸和硝酸是强酸：它们几乎完全把质子交给水。所以每升只要百万分之几摩尔就够了。在模型中，从 0 增加到 20 µmol/L，水合氢离子浓度约变为原来的 8 倍。

**为什么石灰岩有帮助。** 石灰岩的主要成分是碳酸钙。碳酸根离子是碱，能接收质子，这就是[[neutralisation]]：

CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O

只要石灰够多，到来的酸就会被消耗掉。可以把它想象成地下储备着一大批“解药”，要很久很久才会用完。在真实的湖水中，留在溶液里的主要是碳酸氢根（HCO₃⁻）。它和 CO₂ 一起起[[puffer]]的作用。花岗岩则几乎不含能迅速接收质子的物质。

**模型的局限。** 模型中花岗岩湖的 pH 与雨水完全相同，石灰岩湖总是 7.80。鱼的数量也在固定界限处跳变：pH 5.5 及以上三条，5 到不足 5.5 一条，低于 5 没有。自然界里过渡是连续的，不同鱼种的敏感程度不同，土壤、入湖水流和湖的大小也有影响。`,
    en: `**Why clean rain is acidic.** Carbon dioxide from the air dissolves in the drops. A small part of it reacts with water:

CO₂ + 2 H₂O ⇌ HCO₃⁻ + H₃O⁺

This forms [[oxonium|hydronium ions]]. Carbonic acid is a weak acid, and the [[gleichgewicht|equilibrium]] lies far to the left. Still, the pH falls from 7 to about 5.6. Only below that does one speak of [[saurer_regen|acid rain]].

**Where the strong acids come from.** Coal and oil containing sulfur release sulfur dioxide when burnt. In engines and power stations, nitrogen and oxygen also react at high temperature to form nitrogen oxides. In the air it goes on:

2 SO₂ + O₂ → 2 SO₃ and SO₃ + H₂O → H₂SO₄

4 NO₂ + O₂ + 2 H₂O → 4 HNO₃

Sulfuric and nitric acid are strong acids: they pass their protons to water practically completely. So a few millionths of a mole per litre are enough. From 0 to 20 µmol/L the hydronium concentration in the model rises to about 8 times as much.

**Why limestone helps.** Limestone consists mainly of calcium carbonate. The carbonate ion is a base and takes up protons; this is a [[neutralisation]]:

CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O

As long as there is enough lime, the incoming acid is used up. Picture a huge stock of antidote in the ground that would only run out after a very long time. In real lake water it is mainly hydrogen carbonate (HCO₃⁻) that stays dissolved. Together with the CO₂ it acts as a [[puffer|buffer]]. Granite, by contrast, contains hardly any substances that take up protons quickly.

**Limits of the model.** In the model the granite lake has exactly the pH of the rain and the limestone lake always 7.80. The number of fish also jumps at fixed limits: three from pH 5.5, one from 5 to below 5.5, none below 5. In nature the transitions are gradual, fish species differ in sensitivity, and soil, inflows and the size of the lake matter too.`
  },
  formula: {
    intro: {
      de: 'So rechnet das Modell den pH-Wert des Regens aus. s ist die Konzentration der H₃O⁺-Ionen aus den starken Säuren. Jedes Teilchen CO₂, das reagiert, liefert zusätzlich je ein H₃O⁺ und ein HCO₃⁻. Also gilt x = s + c(HCO₃⁻). Aus dem Gleichgewicht folgt c(HCO₃⁻) = K : x. Eingesetzt ergibt das die quadratische Gleichung x² − s·x − K = 0 mit der positiven Lösung:',
      zh: '模型这样计算雨水的 pH。s 是来自强酸的 H₃O⁺ 浓度。每个发生反应的 CO₂ 还额外给出一个 H₃O⁺ 和一个 HCO₃⁻。所以 x = s + c(HCO₃⁻)。由平衡关系得 c(HCO₃⁻) = K ÷ x。代入后得到一元二次方程 x² − s·x − K = 0，它的正根是：',
      en: 'This is how the model calculates the pH of the rain. s is the concentration of H₃O⁺ ions from the strong acids. Each CO₂ particle that reacts supplies one more H₃O⁺ and one HCO₃⁻. So x = s + c(HCO₃⁻). The equilibrium gives c(HCO₃⁻) = K : x. Substituting leads to the quadratic equation x² − s·x − K = 0 with the positive solution:'
    },
    eq: { de: 'x = s/2 + √(s²/4 + K)    pH = −lg(x : (1 mol/L))', zh: 'x = s/2 + √(s²/4 + K)    pH = −lg(x ÷ (1 mol/L))', en: 'x = s/2 + √(s²/4 + K)    pH = −lg(x : (1 mol/L))' },
    read: {
      de: 'x gleich s halbe plus Wurzel aus s Quadrat Viertel plus K; pH gleich minus Zehnerlogarithmus des Zahlenwerts von x in mol pro Liter.',
      zh: 'x 等于二分之 s 加上根号下（四分之 s 平方加 K）；pH 等于以 mol/L 为单位的 x 的数值的常用对数的相反数。',
      en: 'x equals s over two plus the square root of s squared over four plus K; pH equals minus the common logarithm of the value of x in moles per litre.'
    },
    symbols: [
      ['x', { de: 'gesamte Konzentration c(H₃O⁺) in mol/L', zh: 'H₃O⁺ 的总浓度 c(H₃O⁺)，单位 mol/L', en: 'total concentration c(H₃O⁺) in mol/L' }],
      ['s', { de: 'H₃O⁺ aus Schwefel- und Salpetersäure in mol/L', zh: '来自硫酸和硝酸的 H₃O⁺，单位 mol/L', en: 'H₃O⁺ from sulfuric and nitric acid in mol/L' }],
      ['K', { de: 'Konstante für CO₂ aus der Luft: 5,9 · 10⁻¹² mol²/L²', zh: '空气中 CO₂ 对应的常数：5.9 · 10⁻¹² mol²/L²', en: 'constant for CO₂ from the air: 5.9 · 10⁻¹² mol²/L²' }],
      ['lg', { de: 'Zehnerlogarithmus', zh: '常用对数', en: 'common logarithm' }]
    ],
    example: {
      de: `Rechne in µmol/L, dann ist K = 5,9 (µmol/L)².

**Sauberer Regen** (s = 0): x = √5,9 ≈ 2,43 µmol/L = 2,43 · 10⁻⁶ mol/L, also pH ≈ 5,61.

**s = 8 µmol/L:** x = 4 + √(16 + 5,9) ≈ 8,68 µmol/L, pH ≈ 5,06.

**s = 10 µmol/L:** x = 5 + √(25 + 5,9) ≈ 10,56 µmol/L, pH ≈ 4,98.

Die Werte addieren sich also nicht einfach: Bei s = 10 µmol/L liefert das CO₂ nur noch etwa 0,56 µmol/L statt 2,43 µmol/L. Die zusätzlichen Oxonium-Ionen drängen sein Gleichgewicht zurück.

**Kalkbedarf:** Um 20 µmol H₃O⁺ zu verbrauchen, braucht man nach der Gleichung oben 10 µmol CaCO₃. Mit M = 100 g/mol ist das etwa 1 mg für jeden Liter dieses Regens.`,
      zh: `用 µmol/L 来算，这时 K = 5.9 (µmol/L)²。

**洁净雨水**（s = 0）：x = √5.9 ≈ 2.43 µmol/L = 2.43 · 10⁻⁶ mol/L，所以 pH ≈ 5.61。

**s = 8 µmol/L：** x = 4 + √(16 + 5.9) ≈ 8.68 µmol/L，pH ≈ 5.06。

**s = 10 µmol/L：** x = 5 + √(25 + 5.9) ≈ 10.56 µmol/L，pH ≈ 4.98。

可见这些数值并不是简单相加：s = 10 µmol/L 时，CO₂ 只贡献约 0.56 µmol/L，而不是 2.43 µmol/L。多出来的水合氢离子把它的平衡压了回去。

**需要多少石灰：** 按照上面的方程式，消耗 20 µmol H₃O⁺ 需要 10 µmol CaCO₃。取 M = 100 g/mol，即每升这样的雨水约需 1 mg。`,
      en: `Calculate in µmol/L; then K = 5.9 (µmol/L)².

**Clean rain** (s = 0): x = √5.9 ≈ 2.43 µmol/L = 2.43 · 10⁻⁶ mol/L, so pH ≈ 5.61.

**s = 8 µmol/L:** x = 4 + √(16 + 5.9) ≈ 8.68 µmol/L, pH ≈ 5.06.

**s = 10 µmol/L:** x = 5 + √(25 + 5.9) ≈ 10.56 µmol/L, pH ≈ 4.98.

So the values do not simply add up: at s = 10 µmol/L the CO₂ supplies only about 0.56 µmol/L instead of 2.43 µmol/L. The extra hydronium ions push its equilibrium back.

**Lime needed:** to use up 20 µmol of H₃O⁺, the equation above requires 10 µmol of CaCO₃. With M = 100 g/mol that is about 1 mg for every litre of this rain.`
    },
    deeper: {
      de: 'Woher kommt K? Für die Reaktion von CO₂ mit Wasser gilt K_S = c(H₃O⁺) · c(HCO₃⁻) : c(CO₂) mit pK_S ≈ 6,35. Die Konzentration von gelöstem CO₂ wird durch die Luft konstant gehalten. Deshalb fasst man K = K_S · c(CO₂) zusammen. Mit K_S ≈ 4,5 · 10⁻⁷ mol/L folgt c(CO₂) ≈ 13 µmol/L.',
      zh: 'K 从哪里来？CO₂ 与水的反应有 K_S = c(H₃O⁺) · c(HCO₃⁻) ÷ c(CO₂)，pK_S ≈ 6.35。溶解的 CO₂ 浓度由空气维持恒定，所以可以合并成 K = K_S · c(CO₂)。取 K_S ≈ 4.5 · 10⁻⁷ mol/L，得 c(CO₂) ≈ 13 µmol/L。',
      en: 'Where does K come from? For the reaction of CO₂ with water, K_a = c(H₃O⁺) · c(HCO₃⁻) : c(CO₂) with pK_a ≈ 6.35. The air keeps the concentration of dissolved CO₂ constant. So one combines K = K_a · c(CO₂). With K_a ≈ 4.5 · 10⁻⁷ mol/L this gives c(CO₂) ≈ 13 µmol/L.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Sauberer Regen ist neutral, er hat pH 7.“', zh: '“洁净的雨水是中性的，pH 为 7。”', en: '"Clean rain is neutral, it has pH 7."' },
      fix: {
        de: 'Regen steht mit dem CO₂ der Luft in Kontakt, und daraus entsteht Kohlensäure. Sein pH-Wert liegt deshalb bei etwa 5,6. Saurer Regen beginnt erst darunter.',
        zh: '雨水与空气中的 CO₂ 接触，由此生成碳酸，所以它的 pH 约为 5.6。低于这个值才算酸雨。',
        en: 'Rain is in contact with the CO₂ of the air, which forms carbonic acid. So its pH is about 5.6. Acid rain begins only below that.'
      }
    },
    {
      claim: { de: '„Von pH 5,6 auf 4,7 ist es weniger als eine Einheit, also kaum saurer.“', zh: '“pH 从 5.6 到 4.7 还不到一个单位，所以酸性几乎没变。”', en: '"From pH 5.6 to 4.7 is less than one unit, so it is hardly more acidic."' },
      fix: {
        de: 'Die pH-Skala ist logarithmisch: Eine Einheit bedeutet den Faktor 10. Von 5,61 auf 4,69 steigt c(H₃O⁺) von 2,43 µmol/L auf 20,3 µmol/L, also etwa auf das 8-Fache.',
        zh: 'pH 标度是对数的：相差一个单位就是 10 倍。从 5.61 到 4.69，c(H₃O⁺) 从 2.43 µmol/L 升到 20.3 µmol/L，约为原来的 8 倍。',
        en: 'The pH scale is logarithmic: one unit means a factor of 10. From 5.61 to 4.69, c(H₃O⁺) rises from 2.43 µmol/L to 20.3 µmol/L, about 8 times as much.'
      }
    },
    {
      claim: { de: '„Kalkstein macht den Regen weniger sauer.“', zh: '“石灰岩让雨水变得不那么酸。”', en: '"Limestone makes the rain less acidic."' },
      fix: {
        de: 'Der Regen fällt mit demselben pH-Wert. Erst beim Kontakt mit dem Kalk am Boden wird die Säure verbraucht. Im Versuch blieb der Regen bei 4,69, nur der See hatte 7,80.',
        zh: '雨落下时 pH 并没有变。只有接触到地面的石灰之后，酸才被消耗。实验中雨水仍是 4.69，只有湖水是 7.80。',
        en: 'The rain falls with the same pH. Only on contact with the lime in the ground is the acid used up. In the experiment the rain stayed at 4.69; only the lake had 7.80.'
      }
    },
    {
      claim: { de: '„Der Treibhauseffekt und der saure Regen haben dieselbe Ursache: CO₂.“', zh: '“温室效应和酸雨的原因相同：都是 CO₂。”', en: '"The greenhouse effect and acid rain have the same cause: CO₂."' },
      fix: {
        de: 'CO₂ macht Regen nur schwach sauer. Den sauren Regen verursachen vor allem Schwefeldioxid und Stickoxide, aus denen starke Säuren entstehen. Beide stammen zwar oft aus denselben Verbrennungen, sind aber verschiedene Probleme.',
        zh: 'CO₂ 只让雨水呈弱酸性。酸雨主要由二氧化硫和氮氧化物引起，它们生成强酸。这些物质和 CO₂ 虽然常来自同样的燃烧过程，但属于不同的问题。',
        en: 'CO₂ makes rain only weakly acidic. Acid rain is caused mainly by sulfur dioxide and nitrogen oxides, which form strong acids. They often come from the same combustion as CO₂, but these are different problems.'
      }
    }
  ],
  life: {
    de: `**Gebäude und Denkmäler** aus Kalkstein oder Marmor werden von saurem Regen angegriffen: Dieselbe Reaktion, die den See schützt, löst hier den Stein langsam auf.

**Im Wald** wäscht die Säure Nährstoffe aus dem Boden und setzt giftige Aluminium-Ionen frei. Deshalb werden manche Wälder und Seen gekalkt.

**In Kraftwerken** bindet die Rauchgasentschwefelung das Schwefeldioxid mit Kalk. Dabei entsteht Gips, der als Baustoff verwendet wird.

**Im Auto** wandelt der [[katalysator|Katalysator]] Stickoxide größtenteils in Stickstoff um. Die Schwefeldioxid-Emissionen in Deutschland sind vor allem durch die Entschwefelung und schwefelarme Brennstoffe stark gesunken.`,
    zh: `石灰石或大理石的**建筑和纪念碑**会受到酸雨侵蚀：保护湖泊的那个反应，在这里慢慢溶解石头。

**在森林里**，酸把养分从土壤中冲走，并释放出有毒的铝离子。因此有些森林和湖泊要撒石灰。

**在发电厂**，烟气脱硫装置用石灰类物质结合二氧化硫。生成的石膏可用作建筑材料。

**在汽车里**，[[katalysator]]装置把大部分氮氧化物转化为氮气。德国的二氧化硫排放已大大减少，主要靠烟气脱硫和低硫燃料。`,
    en: `**Buildings and monuments** of limestone or marble are attacked by acid rain: the same reaction that protects the lake slowly dissolves the stone here.

**In the forest** the acid washes nutrients out of the soil and releases toxic aluminium ions. That is why some forests and lakes are limed.

**In power stations** flue-gas desulfurisation binds sulfur dioxide with lime. This produces gypsum, which is used as a building material.

**In the car** the [[katalysator|catalytic converter]] turns most of the nitrogen oxides into nitrogen. Sulfur dioxide emissions in Germany have fallen sharply, mainly thanks to desulfurisation and low-sulfur fuels.`
  },
  quiz: [
    {
      q: { de: 'Regen enthält s = 6 µmol/L H₃O⁺ aus starken Säuren (K = 5,9 · 10⁻¹² mol²/L²). Wie groß ist sein pH-Wert etwa?', zh: '雨水含有来自强酸的 H₃O⁺ s = 6 µmol/L（K = 5.9 · 10⁻¹² mol²/L²）。它的 pH 大约是多少？', en: 'Rain contains s = 6 µmol/L H₃O⁺ from strong acids (K = 5.9 · 10⁻¹² mol²/L²). What is its pH, roughly?' },
      options: [
        { de: '5,16', zh: '5.16', en: '5.16' },
        { de: '5,61', zh: '5.61', en: '5.61' },
        { de: '4,69', zh: '4.69', en: '4.69' },
        { de: '6,00', zh: '6.00', en: '6.00' }
      ],
      answer: 0,
      explain: { de: 'x = 3 + √(9 + 5,9) ≈ 6,86 µmol/L, also pH = −lg(6,86 · 10⁻⁶) ≈ 5,16.', zh: 'x = 3 + √(9 + 5.9) ≈ 6.86 µmol/L，所以 pH = −lg(6.86 · 10⁻⁶) ≈ 5.16。', en: 'x = 3 + √(9 + 5.9) ≈ 6.86 µmol/L, so pH = −lg(6.86 · 10⁻⁶) ≈ 5.16.' }
    },
    {
      q: { de: 'Im Modell fällt Regen mit 30 µmol/L zusätzlichem H₃O⁺ auf einen See im Kalkstein. Was zeigt das Labor?', zh: '在模型中，含额外 H₃O⁺ 30 µmol/L 的雨落在石灰岩地区的湖上。实验室显示什么？', en: 'In the model, rain with 30 µmol/L additional H₃O⁺ falls on a lake in limestone. What does the lab show?' },
      options: [
        { de: 'Regen pH 4,52, See pH 7,80, Fische gedeihen', zh: '雨水 pH 4.52，湖水 pH 7.80，鱼生长良好', en: 'rain pH 4.52, lake pH 7.80, fish thrive' },
        { de: 'Regen pH 7,80, See pH 7,80, Fische gedeihen', zh: '雨水 pH 7.80，湖水 pH 7.80，鱼生长良好', en: 'rain pH 7.80, lake pH 7.80, fish thrive' },
        { de: 'Regen pH 4,52, See pH 4,52, keine Fische', zh: '雨水 pH 4.52，湖水 pH 4.52，没有鱼', en: 'rain pH 4.52, lake pH 4.52, no fish' },
        { de: 'Regen pH 4,52, See pH 5,61, Fische gedeihen', zh: '雨水 pH 4.52，湖水 pH 5.61，鱼生长良好', en: 'rain pH 4.52, lake pH 5.61, fish thrive' }
      ],
      answer: 0,
      explain: { de: 'Das Gestein ändert nichts am Regen. Der Kalk neutralisiert die Säure erst im Boden und im See; das Modell setzt dort pH 7,80 an.', zh: '岩石并不改变雨水。石灰是在土壤和湖里中和酸的；模型在那里取 pH 7.80。', en: 'The rock does not change the rain. The lime neutralises the acid only in the ground and the lake; the model sets pH 7.80 there.' }
    },
    {
      q: { de: 'Wie viel CaCO₃ verbraucht nach CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O genau 40 µmol H₃O⁺?', zh: '按照 CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O，40 µmol H₃O⁺ 恰好消耗多少 CaCO₃？', en: 'According to CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O, how much CaCO₃ is used up by exactly 40 µmol of H₃O⁺?' },
      options: [
        { de: '20 µmol', zh: '20 µmol', en: '20 µmol' },
        { de: '40 µmol', zh: '40 µmol', en: '40 µmol' },
        { de: '80 µmol', zh: '80 µmol', en: '80 µmol' },
        { de: '10 µmol', zh: '10 µmol', en: '10 µmol' }
      ],
      answer: 0,
      explain: { de: 'Ein CaCO₃ nimmt zwei Protonen auf, also braucht man halb so viele CaCO₃ wie H₃O⁺.', zh: '一个 CaCO₃ 接收两个质子，所以需要的 CaCO₃ 是 H₃O⁺ 的一半。', en: 'One CaCO₃ takes up two protons, so you need half as many CaCO₃ as H₃O⁺.' }
    }
  ],
  ledger: [
    { v: 0, calc: () => 0, note: 'slider start' },
    { v: 2, calc: () => 2, note: 'slider step' },
    { v: 8, calc: () => 8, note: 'slider value' },
    { v: 10, calc: () => 10, note: 'first setting without fish' },
    { v: 20, calc: () => 20, note: 'lesson setting' },
    { v: 5.6, calc: () => Math.round(-Math.log10(Math.sqrt(5.9e-12)) * 10) / 10, note: 'clean rain, rounded' },
    { v: 5.61, calc: () => Math.round(-Math.log10(Math.sqrt(5.9e-12)) * 100) / 100, note: 'clean rain' },
    { v: 5.44, calc: () => Math.round(-Math.log10(1e-6 + Math.sqrt(1e-12 + 5.9e-12)) * 100) / 100, note: 's=2' },
    { v: 5.06, calc: () => Math.round(-Math.log10(4e-6 + Math.sqrt(16e-12 + 5.9e-12)) * 100) / 100, note: 's=8' },
    { v: 4.98, calc: () => Math.round(-Math.log10(5e-6 + Math.sqrt(25e-12 + 5.9e-12)) * 100) / 100, note: 's=10' },
    { v: 4.7, calc: () => Math.round(-Math.log10(10e-6 + Math.sqrt(100e-12 + 5.9e-12)) * 10) / 10, note: 's=20, rounded' },
    { v: 4.69, calc: () => Math.round(-Math.log10(10e-6 + Math.sqrt(100e-12 + 5.9e-12)) * 100) / 100, note: 's=20' },
    { v: 7.8, calc: () => 7.8, note: 'limestone lake' },
    { v: 7, calc: () => 7, note: 'neutral pH' },
    { v: 5.5, calc: () => 5.5, note: 'fish limit' },
    { v: 5, calc: () => 5, note: 'fish limit' },
    { v: 8, calc: () => Math.round((10 + Math.sqrt(105.9)) / Math.sqrt(5.9)), note: 'factor s=20 vs clean' },
    { v: 5.9, calc: () => 5.9, note: 'K in (µmol/L)^2' },
    { v: 2.43, calc: () => Math.round(Math.sqrt(5.9) * 100) / 100, note: 'clean x in µmol/L' },
    { v: 8.68, calc: () => Math.round((4 + Math.sqrt(21.9)) * 100) / 100, note: 'x at s=8' },
    { v: 10.56, calc: () => Math.round((5 + Math.sqrt(30.9)) * 100) / 100, note: 'x at s=10' },
    { v: 0.56, calc: () => Math.round((Math.sqrt(30.9) - 5) * 100) / 100, note: 'CO2 share at s=10' },
    { v: 20.3, calc: () => Math.round((10 + Math.sqrt(105.9)) * 10) / 10, note: 'x at s=20' },
    { v: 100, calc: () => Math.round(40.08 + 12.01 + 3 * 16), note: 'molar mass CaCO3' },
    { v: 1, calc: () => Math.round(10e-6 * 100 * 1000), note: 'mg CaCO3 per litre' },
    { v: 6.35, calc: () => 6.35, note: 'pKs CO2' },
    { v: 4.5, calc: () => Math.round(10 ** -6.35 * 1e7 * 10) / 10, note: 'Ks in 1e-7' },
    { v: 13, calc: () => Math.round(5.9e-12 / 10 ** -6.35 * 1e6), note: 'dissolved CO2 µmol/L' },
    { v: 16, calc: () => 4 ** 2, note: 's²/4 at s=8' },
    { v: 25, calc: () => 5 ** 2, note: 's²/4 at s=10' },
    { v: 80, calc: () => 80, note: 'quiz 3 distractor' },
    { v: 6, calc: () => 6, note: 'quiz 1 given' },
    { v: 6.86, calc: () => Math.round((3 + Math.sqrt(14.9)) * 100) / 100, note: 'quiz 1 x' },
    { v: 5.16, calc: () => Math.round(-Math.log10((3 + Math.sqrt(14.9)) * 1e-6) * 100) / 100, note: 'quiz 1 pH' },
    { v: 30, calc: () => 30, note: 'quiz 2 given' },
    { v: 4.52, calc: () => Math.round(-Math.log10(15e-6 + Math.sqrt(225e-12 + 5.9e-12)) * 100) / 100, note: 'rain pH at s=30' },
    { v: 40, calc: () => 40, note: 'quiz 3 given' }
  ]
});
