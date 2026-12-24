/* H-D07 · Wissen: Leitfähigkeitstitration / 电导滴定 / Conductometric titration */
Lab.deep({
  id: 'H-D07',
  lead: {
    de: 'Eine Lösung leitet den Strom durch ihre [[ion|Ionen]]. Bei einer [[titration|Titration]] ändern sich Art und Zahl der Ionen, und deshalb ändert sich die Leitfähigkeit. Am Knick der Messkurve liest man den [[aequivalenzpunkt|Äquivalenzpunkt]] ab, ganz ohne [[indikator|Indikator]].',
    zh: '溶液靠其中的[[ion]]导电。在[[titration]]过程中，离子的种类和数量发生变化，电导率也随之改变。从测量曲线的拐折处可以读出[[aequivalenzpunkt|当量点]]，完全不需要[[indikator]]。',
    en: 'A solution conducts electricity through its [[ion|ions]]. During a [[titration]] the kinds and numbers of ions change, so the conductivity changes too. The bend in the measured curve shows the [[aequivalenzpunkt|equivalence point]], without any [[indikator|indicator]].'
  },
  seen: {
    de: `Im Becherglas waren 100 mL Säure (0,01 mol/L). Aus der [[buerette|Bürette]] kam [[natronlauge|Natronlauge]] (0,1 mol/L), in Schritten von 0,5 mL. Die Anzeige nennt das zugegebene Volumen V, die Leitfähigkeit κ und den pH-Wert, das Diagramm trägt κ gegen V auf. Die Kugeln stehen für die Ionen: rot H₃O⁺, blau OH⁻, lila Na⁺, grün Cl⁻, orange Acetat. Weil die Kugeln nur eine Auswahl darstellen, zählen nicht einzelne Teilchen, sondern die Verhältnisse zwischen den Farben.

Zuerst hast du [[salzsaeure|Salzsäure]] bis 10 mL titriert. Am Anfang schwammen 30 rote und 30 grüne Kugeln im Glas. Die Leitfähigkeit fiel von 4,26 mS/cm auf 1,15 mS/cm. Am Ende waren die roten Kugeln verschwunden und lila Kugeln an ihre Stelle getreten: jetzt waren es 27 lila und 27 grüne. Bis 20 mL stieg κ wieder auf 3,12 mS/cm, und blaue Kugeln kamen hinzu.

Danach hast du Essigsäure gewählt. Sie beginnt bei nur 0,16 mS/cm. Wenn du genau hinschaust, sinkt κ beim ersten halben Milliliter sogar ein wenig auf 0,13 mS/cm, danach steigt die Kurve.

<table><tr><th>V in mL</th><th>κ Salzsäure in mS/cm</th><th>κ Essigsäure in mS/cm</th></tr><tr><td>0</td><td>4,26</td><td>0,16</td></tr><tr><td>0,5</td><td>4,09</td><td>0,13</td></tr><tr><td>5</td><td>2,63</td><td>0,44</td></tr><tr><td>10</td><td>1,15</td><td>0,83</td></tr><tr><td>15</td><td>2,18</td><td>1,87</td></tr><tr><td>20</td><td>3,12</td><td>2,83</td></tr></table>`,
    zh: `烧杯中有 100 mL 酸（0.01 mol/L）。[[buerette]]中加入[[natronlauge]]（0.1 mol/L），每步 0.5 mL。读数给出加入的体积 V、电导率 κ 和 pH 值，图表画出 κ 随 V 的变化。小球代表离子：红色 H₃O⁺，蓝色 OH⁻，紫色 Na⁺，绿色 Cl⁻，橙色乙酸根。小球只是示意性的取样，所以重要的不是单个粒子，而是各颜色之间的比例。

你先把[[salzsaeure]]滴定到 10 mL。开始时杯中有 30 个红球和 30 个绿球。电导率从 4.26 mS/cm 降到 1.15 mS/cm。最后红球消失了，紫球取代了它们：此时是 27 个紫球和 27 个绿球。滴到 20 mL 时，κ 又升到 3.12 mS/cm，并出现了蓝球。

然后你选了乙酸。它开始时只有 0.16 mS/cm。仔细看会发现，加入最初半毫升时 κ 甚至略降到 0.13 mS/cm，之后曲线才上升。

<table><tr><th>V（mL）</th><th>盐酸的 κ（mS/cm）</th><th>乙酸的 κ（mS/cm）</th></tr><tr><td>0</td><td>4.26</td><td>0.16</td></tr><tr><td>0.5</td><td>4.09</td><td>0.13</td></tr><tr><td>5</td><td>2.63</td><td>0.44</td></tr><tr><td>10</td><td>1.15</td><td>0.83</td></tr><tr><td>15</td><td>2.18</td><td>1.87</td></tr><tr><td>20</td><td>3.12</td><td>2.83</td></tr></table>`,
    en: `The beaker held 100 mL of acid (0.01 mol/L). [[natronlauge|Sodium hydroxide solution]] (0.1 mol/L) came from the [[buerette|burette]] in steps of 0.5 mL. The read-out gives the added volume V, the conductivity κ and the pH; the diagram plots κ against V. The balls stand for the ions: red H₃O⁺, blue OH⁻, lilac Na⁺, green Cl⁻, orange acetate. The balls are only a sample, so what counts is not single particles but the ratios between the colours.

First you titrated [[salzsaeure|hydrochloric acid]] up to 10 mL. At the start 30 red and 30 green balls floated in the beaker. The conductivity fell from 4.26 mS/cm to 1.15 mS/cm. By the end the red balls had gone and lilac balls had taken their place: now there were 27 lilac and 27 green ones. Up to 20 mL, κ rose again to 3.12 mS/cm, and blue balls appeared.

Then you chose acetic acid. It starts at only 0.16 mS/cm. If you look closely, κ even falls a little during the first half millilitre, to 0.13 mS/cm, and only then does the curve rise.

<table><tr><th>V in mL</th><th>κ hydrochloric acid in mS/cm</th><th>κ acetic acid in mS/cm</th></tr><tr><td>0</td><td>4.26</td><td>0.16</td></tr><tr><td>0.5</td><td>4.09</td><td>0.13</td></tr><tr><td>5</td><td>2.63</td><td>0.44</td></tr><tr><td>10</td><td>1.15</td><td>0.83</td></tr><tr><td>15</td><td>2.18</td><td>1.87</td></tr><tr><td>20</td><td>3.12</td><td>2.83</td></tr></table>`
  },
  why: {
    de: `**Ionen als Ladungsträger.** Legt man an zwei Elektroden eine Spannung an (in der Praxis eine Wechselspannung), wandern die positiven Ionen in die eine und die negativen in die andere Richtung. Die Leitfähigkeit ist umso größer, je mehr Ionen pro Volumen da sind und je beweglicher jedes ist. Stell dir Kuriere vor: Es zählt, wie viele unterwegs sind und wie schnell jeder ist.

**Warum H₃O⁺ und OH⁻ so schnell sind.** Ein [[oxonium|Oxonium-Ion]] muss sich nicht selbst durch das Wasser drängen. Ein Proton springt über eine [[wasserstoffbruecke|Wasserstoffbrücke]] zum Nachbarmolekül, von dort springt ein anderes Proton weiter. So wandert die Ladung wie bei einer Eimerkette. Beim [[hydroxid|Hydroxid-Ion]] läuft es entsprechend in umgekehrter Weise.

**Starke Säure.** Salzsäure liegt vollständig als H₃O⁺ und Cl⁻ vor. Die [[neutralisation|Neutralisation]] lautet H₃O⁺ + OH⁻ → 2 H₂O. Jedes zugegebene OH⁻ entfernt ein schnelles H₃O⁺, und dafür bleibt ein langsames Na⁺ zurück. Die Zahl der Ionen bleibt bis zum Äquivalenzpunkt gleich, aber ein schneller Träger wird durch einen langsamen ersetzt: κ fällt. Danach findet das OH⁻ keinen Partner mehr. Nun kommen Ionen zusätzlich hinzu, darunter das schnelle OH⁻: κ steigt.

**Schwache Säure.** Essigsäure ist eine [[schwache_saeure|schwache Säure]]: In dieser Lösung haben nur etwa 4 % der Moleküle ihr Proton abgegeben. Deshalb gibt es anfangs kaum Ionen. Die Lauge holt nach und nach auch die Protonen der übrigen Moleküle: Aus neutralen Molekülen und zugegebenem NaOH entstehen Na⁺ und Acetat-Ionen. Die Zahl der Ionen wächst, also steigt κ, aber flach, weil beide Ionen langsam sind. Ganz am Anfang überwiegt aber etwas anderes: Von den wenigen schnellen H₃O⁺ verschwindet schon beim ersten halben Milliliter fast die Hälfte, daher die kleine Delle. Nach dem Äquivalenzpunkt steigt die Kurve steiler, weil OH⁻ hinzukommt.

**Grenzen des Modells.** Die Lab-Werte rechnen mit Ionenleitfähigkeiten für sehr verdünnte Lösungen bei 25 °C. In echten Lösungen behindern sich die Ionen etwas, die Messwerte liegen ein wenig darunter. Die Form der Kurven bleibt aber gleich.`,
    zh: `**离子是电荷的载体。** 在两个电极之间加上电压（实际测量用交流电压），正离子朝一个方向移动，负离子朝另一个方向移动。单位体积里的离子越多、每个离子迁移越快，电导率就越大。想象一队快递员：既要看路上有多少人，也要看每个人跑得多快。

**为什么 H₃O⁺ 和 OH⁻ 特别快。** [[oxonium]]不需要自己挤过水分子。一个质子沿[[wasserstoffbruecke]]跳到相邻分子上，再由那里的另一个质子继续跳下去。电荷就像接力传水桶一样传递。[[hydroxid]]的情况类似，只是方式相反。

**强酸。** 盐酸完全以 H₃O⁺ 和 Cl⁻ 的形式存在。[[neutralisation]]为 H₃O⁺ + OH⁻ → 2 H₂O。每加入一个 OH⁻，就除去一个快速的 H₃O⁺，留下一个慢速的 Na⁺。到当量点为止离子数目不变，但快的载体被慢的取代：κ 下降。之后 OH⁻ 找不到反应对象了。此时离子是额外增加的，其中有快速的 OH⁻：κ 上升。

**弱酸。** 乙酸是[[schwache_saeure]]：在这种溶液里只有大约 4 % 的分子给出了质子。所以开始时几乎没有离子。碱液逐步把其余分子的质子也夺走：中性分子和加入的 NaOH 生成 Na⁺ 和乙酸根离子。离子数增加，κ 上升，但很平缓，因为这两种离子都慢。但最开始时另一种效应占上风：仅加入最初半毫升，本来就很少的快速 H₃O⁺ 就消失了将近一半，所以出现一个小凹陷。过了当量点后，因为加入了 OH⁻，曲线上升得更陡。

**模型的局限。** 实验室中的数值按 25 °C 极稀溶液的离子电导率计算。在真实溶液中离子会互相牵制，实测值略低一些。但曲线的形状相同。`,
    en: `**Ions carry the charge.** When a voltage is applied between two electrodes (in practice an alternating voltage), the positive ions move one way and the negative ions the other. The conductivity is larger the more ions there are per volume and the more mobile each one is. Think of couriers: it matters how many are on the road and how fast each one is.

**Why H₃O⁺ and OH⁻ are so fast.** A [[oxonium|hydronium ion]] does not have to push its way through the water. A proton hops along a [[wasserstoffbruecke|hydrogen bond]] to the neighbouring molecule, and from there another proton hops on. The charge travels like buckets along a chain of people. With the [[hydroxid|hydroxide ion]] it works in a similar way, but in reverse.

**Strong acid.** Hydrochloric acid exists completely as H₃O⁺ and Cl⁻. The [[neutralisation]] is H₃O⁺ + OH⁻ → 2 H₂O. Each OH⁻ added removes one fast H₃O⁺ and leaves a slow Na⁺ behind. Up to the equivalence point the number of ions stays the same, but a fast carrier is replaced by a slow one: κ falls. After that OH⁻ finds no partner any more. Now ions are added on top, among them the fast OH⁻: κ rises.

**Weak acid.** Acetic acid is a [[schwache_saeure|weak acid]]: in this solution only about 4 % of the molecules have given up their proton. So at first there are hardly any ions. The base gradually takes the protons of the other molecules too: neutral molecules and the added NaOH give Na⁺ and acetate ions. The number of ions grows, so κ rises, but gently, because both ions are slow. Right at the start, however, something else wins: already in the first half millilitre nearly half of the few fast H₃O⁺ disappear, hence the small dip. After the equivalence point the curve rises more steeply because OH⁻ is added.

**Limits of the model.** The lab values use ionic conductivities for very dilute solutions at 25 °C. In real solutions the ions hinder each other a little, so measured values are slightly lower. The shape of the curves stays the same.`
  },
  formula: {
    intro: {
      de: 'Zwei Rechnungen braucht man: die Leitfähigkeit aus den Ionenkonzentrationen und die Stoffmengen am Äquivalenzpunkt. Für die erste gilt die Näherung sehr verdünnter Lösungen: Jede Ionensorte trägt unabhängig bei.',
      zh: '需要两种计算：由离子浓度求电导率，以及当量点处的物质的量。第一种采用极稀溶液的近似：每种离子各自独立地作贡献。',
      en: 'You need two calculations: the conductivity from the ion concentrations, and the amounts at the equivalence point. The first uses the approximation for very dilute solutions: each kind of ion contributes independently.'
    },
    eq: { de: 'κ = Σ cᵢ · λᵢ    c(Säure) · V(Säure) = c(NaOH) · V_Ä', zh: 'κ = Σ cᵢ · λᵢ    c(酸) · V(酸) = c(NaOH) · V_当', en: 'κ = Σ cᵢ · λᵢ    c(acid) · V(acid) = c(NaOH) · V_eq' },
    read: {
      de: 'Kappa gleich Summe über c i mal Lambda i. Konzentration mal Volumen der Säure gleich Konzentration mal Äquivalenzvolumen der Natronlauge.',
      zh: 'κ 等于各 cᵢ 乘 λᵢ 之和。酸的浓度乘体积等于 NaOH 的浓度乘当量体积。',
      en: 'Kappa equals the sum of c i times lambda i. Concentration times volume of the acid equals concentration times equivalence volume of the sodium hydroxide solution.'
    },
    symbols: [
      ['κ', { de: 'Leitfähigkeit der Lösung, in mS/cm', zh: '溶液的电导率，单位 mS/cm', en: 'conductivity of the solution, in mS/cm' }],
      ['cᵢ', { de: 'Konzentration der Ionensorte i, in mol/L', zh: '第 i 种离子的浓度，单位 mol/L', en: 'concentration of ion kind i, in mol/L' }],
      ['λᵢ', { de: 'molare Ionenleitfähigkeit, in S·cm²/mol (c in mol/L mal λ ergibt direkt mS/cm)', zh: '离子摩尔电导率，单位 S·cm²/mol（以 mol/L 表示的 c 乘 λ 直接得到 mS/cm）', en: 'molar ionic conductivity, in S·cm²/mol (c in mol/L times λ gives mS/cm directly)' }],
      ['V_Ä', { de: 'Volumen der Natronlauge bis zum Äquivalenzpunkt', zh: '到当量点所用 NaOH 溶液的体积', en: 'volume of sodium hydroxide solution up to the equivalence point' }]
    ],
    example: {
      de: `Start mit Salzsäure: κ = 0,01 · 349,8 + 0,01 · 76,3 = 4,26 mS/cm.

Am Äquivalenzpunkt (10 mL) ist das Volumen 110 mL, also c(Na⁺) = c(Cl⁻) = 1 mmol / 110 mL = 0,00909 mol/L: κ = 0,00909 · (50,1 + 76,3) = 1,15 mS/cm.

Aus V_Ä = 10 mL folgt c(HCl) = 0,1 mol/L · 10 mL / 100 mL = 0,01 mol/L.`,
      zh: `盐酸起始时：κ = 0.01 × 349.8 + 0.01 × 76.3 = 4.26 mS/cm。

在当量点（10 mL）总体积为 110 mL，所以 c(Na⁺) = c(Cl⁻) = 1 mmol / 110 mL = 0.00909 mol/L：κ = 0.00909 × (50.1 + 76.3) = 1.15 mS/cm。

由 V_当 = 10 mL 得 c(HCl) = 0.1 mol/L × 10 mL / 100 mL = 0.01 mol/L。`,
      en: `Start with hydrochloric acid: κ = 0.01 · 349.8 + 0.01 · 76.3 = 4.26 mS/cm.

At the equivalence point (10 mL) the volume is 110 mL, so c(Na⁺) = c(Cl⁻) = 1 mmol / 110 mL = 0.00909 mol/L: κ = 0.00909 · (50.1 + 76.3) = 1.15 mS/cm.

From V_eq = 10 mL follows c(HCl) = 0.1 mol/L · 10 mL / 100 mL = 0.01 mol/L.`
    },
    deeper: {
      de: 'Bei 20 mL ist V = 120 mL. Dann gilt c(Na⁺) = 2 mmol / 120 mL = 0,01667 mol/L und c(Cl⁻) = c(OH⁻) = 1 mmol / 120 mL = 0,00833 mol/L. Also κ = 0,01667 · 50,1 + 0,00833 · 76,3 + 0,00833 · 198,0 = 3,12 mS/cm. Die beiden Äste sind nicht exakt gerade, weil das wachsende Volumen alle Ionen verdünnt. Deshalb nimmt man eine zehnmal konzentriertere Lauge: Das Volumen wächst dann nur wenig.',
      zh: '在 20 mL 时总体积 V = 120 mL。此时 c(Na⁺) = 2 mmol / 120 mL = 0.01667 mol/L，c(Cl⁻) = c(OH⁻) = 1 mmol / 120 mL = 0.00833 mol/L。所以 κ = 0.01667 × 50.1 + 0.00833 × 76.3 + 0.00833 × 198.0 = 3.12 mS/cm。两段并非严格的直线，因为体积增大会稀释所有离子。因此要用浓十倍的碱液：这样体积只增加一点。',
      en: 'At 20 mL the volume is 120 mL. Then c(Na⁺) = 2 mmol / 120 mL = 0.01667 mol/L and c(Cl⁻) = c(OH⁻) = 1 mmol / 120 mL = 0.00833 mol/L. So κ = 0.01667 · 50.1 + 0.00833 · 76.3 + 0.00833 · 198.0 = 3.12 mS/cm. The two branches are not exactly straight, because the growing volume dilutes all the ions. That is why a base ten times as concentrated is used: the volume then grows only a little.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wenn man Ionen dazugibt, muss die Leitfähigkeit steigen.“', zh: '“加入离子，电导率就一定上升。”', en: '"If you add ions, the conductivity must rise."' },
      fix: { de: 'Nicht unbedingt. Bei der Salzsäure entfernt jedes OH⁻ ein H₃O⁺. Ein schnelles Ion wird durch das langsame Na⁺ ersetzt, und κ fällt.', zh: '不一定。在盐酸中，每个 OH⁻ 除去一个 H₃O⁺。快离子被慢速的 Na⁺ 取代，κ 反而下降。', en: 'Not necessarily. In hydrochloric acid each OH⁻ removes an H₃O⁺. A fast ion is replaced by the slow Na⁺, and κ falls.' }
    },
    {
      claim: { de: '„Am Äquivalenzpunkt ist die Leitfähigkeit null, weil alles neutralisiert ist.“', zh: '“当量点处全部中和了，所以电导率为零。”', en: '"At the equivalence point the conductivity is zero because everything is neutralised."' },
      fix: { de: 'Bei der Salzsäure bleiben die Na⁺- und Cl⁻-Ionen in der Lösung. Die Salzlösung leitet noch mit 1,15 mS/cm.', zh: '滴定盐酸时，Na⁺ 和 Cl⁻ 仍留在溶液中。这时的食盐溶液仍有 1.15 mS/cm 的电导率。', en: 'With hydrochloric acid the Na⁺ and Cl⁻ ions stay in the solution. The salt solution still conducts with 1.15 mS/cm.' }
    },
    {
      claim: { de: '„Der Äquivalenzpunkt liegt immer beim Minimum der Kurve.“', zh: '“当量点总是曲线的最低点。”', en: '"The equivalence point is always at the minimum of the curve."' },
      fix: { de: 'Bei der starken Säure ja. Bei Essigsäure liegt das Minimum schon fast am Anfang. Der Äquivalenzpunkt bei 10 mL ist der Knick, wo der flache in den steilen Anstieg übergeht.', zh: '强酸是这样。乙酸的最低点几乎就在开头。当量点（10 mL）是拐折处，即平缓上升变为陡峭上升的地方。', en: 'For the strong acid, yes. For acetic acid the minimum is near the very start. The equivalence point at 10 mL is the kink, where the gentle rise turns into a steep one.' }
    },
    {
      claim: { de: '„Am Äquivalenzpunkt ist der pH-Wert immer 7.“', zh: '“当量点处 pH 总是 7。”', en: '"At the equivalence point the pH is always 7."' },
      fix: { de: 'Bei Salzsäure zeigt die Anzeige 7,00. Bei Essigsäure sind es 8,36, weil die Acetat-Ionen als Base mit Wasser reagieren.', zh: '盐酸时读数是 7.00。乙酸时是 8.36，因为乙酸根离子作为碱与水反应。', en: 'With hydrochloric acid the read-out shows 7.00. With acetic acid it is 8.36, because the acetate ions react with water as a base.' }
    }
  ],
  life: {
    de: `Leitfähigkeitsmessgeräte zeigen, wie viele Ionen gelöst sind. So prüft man, ob destilliertes oder entsalztes Wasser wirklich kaum noch Ionen enthält, und in Gewächshäusern überwacht man damit die Nährsalzmenge im Gießwasser. Auch Gärtnerinnen und Aquarienfreunde messen so den Gehalt gelöster Salze. Allerdings verrät die Leitfähigkeit nur, wie gut die Ionen zusammen leiten, nicht, welche Ionen es sind. In Labors nutzt man die Leitfähigkeitstitration besonders bei trüben oder farbigen Proben, in denen man den Farbumschlag eines Indikators schlecht sehen kann.

Dass die Essigsäure am Äquivalenzpunkt nicht neutral ist, führt zur nächsten Lektion: „Salzlösungen: sauer, neutral oder basisch?“`,
    zh: `电导率仪可以反映溶解了多少离子。人们用它检查蒸馏水或去离子水是否确实几乎不含离子了，温室里也用它监测浇灌水中养分盐的含量。园丁和养鱼爱好者也用这种方法测量溶解盐的含量。不过电导率只能说明所有离子合起来导电有多好，并不能说明是哪些离子。在实验室里，电导滴定特别适合浑浊或有色的样品，因为这类样品里指示剂的变色很难看清。

乙酸在当量点处并非中性，这就引出了下一课：“盐溶液：酸性、中性还是碱性？”`,
    en: `Conductivity meters show how many ions are dissolved. They are used to check whether distilled or deionised water really contains hardly any ions, and greenhouses use them to monitor the amount of nutrient salts in the watering water. Gardeners and aquarium keepers also measure the content of dissolved salts this way. However, conductivity only tells how well all the ions together conduct, not which ions they are. In laboratories, conductometric titration is especially useful for cloudy or coloured samples, where the colour change of an indicator is hard to see.

The fact that acetic acid is not neutral at the equivalence point leads to the next lesson: "Salt solutions: acidic, neutral or basic?"`
  },
  quiz: [
    {
      q: { de: 'Warum fällt die Leitfähigkeit der Salzsäure bis zum Äquivalenzpunkt?', zh: '盐酸的电导率为什么一直下降到当量点？', en: 'Why does the conductivity of hydrochloric acid fall up to the equivalence point?' },
      options: [
        { de: 'Schnelle H₃O⁺-Ionen werden durch langsame Na⁺-Ionen ersetzt.', zh: '快速的 H₃O⁺ 被慢速的 Na⁺ 取代。', en: 'Fast H₃O⁺ ions are replaced by slow Na⁺ ions.' },
        { de: 'Die Cl⁻-Ionen werden bei der Neutralisation verbraucht.', zh: 'Cl⁻ 在中和反应中被消耗。', en: 'The Cl⁻ ions are used up in the neutralisation.' },
        { de: 'Es entsteht festes Kochsalz, das ausfällt.', zh: '生成固体食盐并沉淀下来。', en: 'Solid salt forms and precipitates.' }
      ],
      answer: 0,
      explain: { de: 'Cl⁻ bleibt unverändert in Lösung, und das Salz fällt bei dieser Verdünnung nicht aus. Nur die Kationen werden ausgetauscht.', zh: 'Cl⁻ 原样留在溶液中，这样稀的溶液里食盐不会析出。只是阳离子发生了替换。', en: 'Cl⁻ stays in solution unchanged, and at this dilution no salt precipitates. Only the cations are exchanged.' }
    },
    {
      q: { de: 'Eine Salzsäure hat die Konzentration 0,001 mol/L. Welche Leitfähigkeit sagt das Modell voraus (λ(H₃O⁺) = 349,8, λ(Cl⁻) = 76,3 S·cm²/mol)?', zh: '某盐酸浓度为 0.001 mol/L。模型预测的电导率是多少（λ(H₃O⁺) = 349.8，λ(Cl⁻) = 76.3 S·cm²/mol）？', en: 'A hydrochloric acid has the concentration 0.001 mol/L. What conductivity does the model predict (λ(H₃O⁺) = 349.8, λ(Cl⁻) = 76.3 S·cm²/mol)?' },
      options: [
        { de: '0,43 mS/cm', zh: '0.43 mS/cm', en: '0.43 mS/cm' },
        { de: '4,26 mS/cm', zh: '4.26 mS/cm', en: '4.26 mS/cm' },
        { de: '0,27 mS/cm', zh: '0.27 mS/cm', en: '0.27 mS/cm' }
      ],
      answer: 0,
      explain: { de: 'κ = 0,001 · (349,8 + 76,3) = 0,43 mS/cm, ein Zehntel des Wertes bei 0,01 mol/L.', zh: 'κ = 0.001 × (349.8 + 76.3) = 0.43 mS/cm，是 0.01 mol/L 时数值的十分之一。', en: 'κ = 0.001 · (349.8 + 76.3) = 0.43 mS/cm, one tenth of the value at 0.01 mol/L.' }
    },
    {
      q: { de: 'Warum steigt die Leitfähigkeit beim Titrieren der Essigsäure (nach der kleinen Delle am Anfang) bis zum Äquivalenzpunkt?', zh: '滴定乙酸时（开头的小凹陷之后），电导率为什么一直上升到当量点？', en: 'Why does the conductivity rise when titrating acetic acid (after the small dip at the start) up to the equivalence point?' },
      options: [
        { de: 'Aus kaum protolysierten Molekülen entstehen Na⁺ und Acetat-Ionen, also immer mehr Ionen.', zh: '几乎不电离的分子变成 Na⁺ 和乙酸根离子，离子越来越多。', en: 'Hardly protolysed molecules turn into Na⁺ and acetate ions, so there are more and more ions.' },
        { de: 'Es sammeln sich immer mehr schnelle OH⁻-Ionen an.', zh: '快速的 OH⁻ 越积越多。', en: 'More and more fast OH⁻ ions accumulate.' },
        { de: 'Die Zahl der H₃O⁺-Ionen nimmt stark zu.', zh: 'H₃O⁺ 的数目大量增加。', en: 'The number of H₃O⁺ ions increases strongly.' }
      ],
      answer: 0,
      explain: { de: 'Vor dem Äquivalenzpunkt wird das zugegebene OH⁻ fast vollständig verbraucht, und die H₃O⁺-Menge sinkt. Neu entstehen Na⁺ und Acetat.', zh: '当量点之前，加入的 OH⁻ 几乎全部被消耗，H₃O⁺ 的量在减少。新生成的是 Na⁺ 和乙酸根。', en: 'Before the equivalence point the added OH⁻ is almost completely used up, and the amount of H₃O⁺ falls. What is newly formed is Na⁺ and acetate.' }
    }
  ],
  ledger: (() => {
    const KA = 1.74e-5;
    const st = (acid, v) => {
      const Vt = (100 + v) / 1000, Na = 0.1 * v / 1000 / Vt, C = 0.001 / Vt, Kw = 1e-14;
      const bal = h => h + Na - Kw / h - (acid === 'h' ? C : C * KA / (KA + h));
      let lo = -14, hi = 0; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; bal(10 ** m) > 0 ? hi = m : lo = m; }
      const h = 10 ** ((lo + hi) / 2), an = acid === 'h' ? C : C * KA / (KA + h);
      return { kap: h * 349.8 + Kw / h * 198 + Na * 50.1 + an * (acid === 'h' ? 76.3 : 40.9), pH: -Math.log10(h), alpha: an / C };
    };
    const k = (a, v) => () => st(a, v).kap;
    return [
      { v: 4.26, calc: k('h', 0), note: 'kappa HCl 0 mL' },
      { v: 4.09, calc: k('h', 0.5), note: 'kappa HCl 0.5 mL' },
      { v: 2.63, calc: k('h', 5), note: 'kappa HCl 5 mL' },
      { v: 1.15, calc: k('h', 10), note: 'kappa HCl 10 mL' },
      { v: 2.18, calc: k('h', 15), note: 'kappa HCl 15 mL' },
      { v: 3.12, calc: k('h', 20), note: 'kappa HCl 20 mL' },
      { v: 0.16, calc: k('a', 0), note: 'kappa acetic 0 mL' },
      { v: 0.13, calc: k('a', 0.5), note: 'kappa acetic 0.5 mL' },
      { v: 0.44, calc: k('a', 5), note: 'kappa acetic 5 mL' },
      { v: 0.83, calc: k('a', 10), note: 'kappa acetic 10 mL' },
      { v: 1.87, calc: k('a', 15), note: 'kappa acetic 15 mL' },
      { v: 2.83, calc: k('a', 20), note: 'kappa acetic 20 mL' },
      { v: 4, calc: () => st('a', 0).alpha * 100, note: 'degree of protolysis in %' },
      { v: 7.00, calc: () => st('h', 10).pH, note: 'pH HCl at equivalence' },
      { v: 8.36, calc: () => st('a', 10).pH, note: 'pH acetic at equivalence' },
      { v: 0.00909, calc: () => 0.001 / 0.11, note: 'c at 10 mL' },
      { v: 0.01667, calc: () => 0.002 / 0.12, note: 'c Na at 20 mL' },
      { v: 0.00833, calc: () => 0.001 / 0.12, note: 'c Cl, OH at 20 mL' },
      { v: 30, calc: () => Math.round(0.01 * 3000), note: 'balls H3O+ and Cl- at 0 mL' },
      { v: 27, calc: () => Math.round(0.001 / 0.11 * 3000), note: 'balls Na+ and Cl- at 10 mL' },
      { v: 0.43, calc: () => 0.001 * (349.8 + 76.3), note: 'quiz kappa' }
    ];
  })()
});
