/* H-D05 · Wissen: Mehrprotonige Säuren / 多元酸 / Polyprotic acids */
Lab.deep({
  id: 'H-D05',
  lead: {
    de: 'Manche Säuren können mehr als ein [[proton|Proton]] abgeben – aber nicht alle auf einmal, sondern **Stufe für Stufe**. Welches Teilchen in der Lösung überwiegt, entscheidet allein der [[ph_wert|pH-Wert]].',
    zh: '有些酸能给出不止一个[[proton]]，但不是一下子全部给出，而是**一级一级**地给。溶液里哪种粒子占多数，只由[[ph_wert]]决定。',
    en: 'Some acids can give off more than one [[proton]] – not all at once, but **step by step**. Which particle dominates in the solution is decided by the [[ph_wert|pH]] alone.'
  },
  seen: {
    de: `Im Becherglas schwammen 120 Kugeln. Jede Farbe steht für ein Teilchen, und die Zahl der Kugeln einer Farbe entspricht seinem Anteil. Das Diagramm zeigt die Anteile für alle pH-Werte von 0 bis 14, die Anzeige nennt sie gerundet auf ganze Prozent.

Bei der Phosphorsäure hast du bei pH 1 angefangen: fast alles war noch H₃PO₄. Dann hast du den Punkt gleicher Anteile gesucht. Der Regler geht in Schritten von 0,1, deshalb liegt er zwischen pH 2,1 und 2,2.

<table><tr><th>pH</th><th>H₃PO₄</th><th>H₂PO₄⁻</th><th>HPO₄²⁻</th></tr><tr><td>1,0</td><td>93 %</td><td>7 %</td><td>0 %</td></tr><tr><td>2,1</td><td>53 %</td><td>47 %</td><td>0 %</td></tr><tr><td>2,2</td><td>47 %</td><td>53 %</td><td>0 %</td></tr><tr><td>4,7</td><td>0 %</td><td>99 %</td><td>0 %</td></tr><tr><td>7,2</td><td>0 %</td><td>50 %</td><td>50 %</td></tr></table>

Bei pH 4,7 hast du deine Vorhersage geprüft: Fast jede Kugel ist H₂PO₄⁻. Der zweite Punkt gleicher Anteile liegt bei pH 7,2.

Bei der Kohlensäure hast du pH 8,1 eingestellt, den Wert von Meerwasser. Die Anzeige nennt 2 % CO₂, 98 % HCO₃⁻ und 1 % CO₃²⁻. Durch das Runden ergibt die Summe 101 %. Hydrogencarbonat ist hier also das mit Abstand häufigste Teilchen, wie du es vorhersagen konntest: pH 8,1 liegt zwischen den beiden pK_S-Werten 6,35 und 10,33, und zwar deutlich von beiden entfernt. Nimmt das Meer zusätzliches CO₂ auf, sinkt der pH-Wert. Dann wird der Carbonat-Anteil noch kleiner, und Muscheln und Korallen bekommen schwerer Kalk für ihre Schalen.`,
    zh: `烧杯里浮着 120 个小球。每种颜色代表一种粒子，某种颜色的球数对应它所占的比例。图表显示 pH 从 0 到 14 时各粒子的比例，读数给出取整到百分之一的数值。

研究磷酸时，你从 pH 1 开始：几乎全部还是 H₃PO₄。然后你寻找两者比例相等的点。滑块每步 0.1，所以这一点落在 pH 2.1 和 2.2 之间。

<table><tr><th>pH</th><th>H₃PO₄</th><th>H₂PO₄⁻</th><th>HPO₄²⁻</th></tr><tr><td>1.0</td><td>93 %</td><td>7 %</td><td>0 %</td></tr><tr><td>2.1</td><td>53 %</td><td>47 %</td><td>0 %</td></tr><tr><td>2.2</td><td>47 %</td><td>53 %</td><td>0 %</td></tr><tr><td>4.7</td><td>0 %</td><td>99 %</td><td>0 %</td></tr><tr><td>7.2</td><td>0 %</td><td>50 %</td><td>50 %</td></tr></table>

在 pH 4.7 处你验证了预测：几乎每个球都是 H₂PO₄⁻。第二个比例相等的点在 pH 7.2。

研究碳酸时，你设定 pH 8.1，即海水的数值。读数为 2 % CO₂、98 % HCO₃⁻ 和 1 % CO₃²⁻。由于取整，三者之和是 101 %。可见碳酸氢根是遥遥领先的最主要粒子，这也正是可以预测的：pH 8.1 位于两个 pK_S 值 6.35 和 10.33 之间，并且离两者都相当远。如果海洋吸收更多的 CO₂，pH 就会下降，碳酸根的比例变得更小，贝类和珊瑚就更难获得造壳所需的碳酸钙。`,
    en: `120 balls floated in the beaker. Each colour stands for one particle, and the number of balls of a colour matches its fraction. The diagram shows the fractions for all pH values from 0 to 14; the read-out gives them rounded to whole per cent.

With phosphoric acid you started at pH 1: almost everything was still H₃PO₄. Then you looked for the point of equal fractions. The slider moves in steps of 0.1, so that point lies between pH 2.1 and 2.2.

<table><tr><th>pH</th><th>H₃PO₄</th><th>H₂PO₄⁻</th><th>HPO₄²⁻</th></tr><tr><td>1.0</td><td>93 %</td><td>7 %</td><td>0 %</td></tr><tr><td>2.1</td><td>53 %</td><td>47 %</td><td>0 %</td></tr><tr><td>2.2</td><td>47 %</td><td>53 %</td><td>0 %</td></tr><tr><td>4.7</td><td>0 %</td><td>99 %</td><td>0 %</td></tr><tr><td>7.2</td><td>0 %</td><td>50 %</td><td>50 %</td></tr></table>

At pH 4.7 you checked your prediction: almost every ball is H₂PO₄⁻. The second point of equal fractions is at pH 7.2.

With carbonic acid you set pH 8.1, the value of seawater. The read-out gives 2 % CO₂, 98 % HCO₃⁻ and 1 % CO₃²⁻. Because of rounding, the sum is 101 %. So hydrogen carbonate is by far the most common particle, just as you could predict: pH 8.1 lies between the two pK_a values 6.35 and 10.33, well away from both. If the sea takes up additional CO₂, the pH falls. The carbonate fraction then gets even smaller, and shellfish and corals find it harder to get lime for their shells.`
  },
  why: {
    de: `**Stufen statt alles auf einmal.** Phosphorsäure gibt ihre drei Protonen an Wassermoleküle ab, dabei entstehen [[oxonium|Oxonium-Ionen]] (in den Gleichungen der Lektion kurz H⁺). Jede Stufe ist ein eigenes [[gleichgewicht|Gleichgewicht]] mit eigenem [[pks_wert|pK_S-Wert]]. Je kleiner pK_S ist, desto leichter wird das Proton abgegeben.

**Warum jede Stufe schwerer ist.** Ein Proton ist positiv geladen. Beim ersten Schritt verlässt es ein neutrales Molekül. Beim zweiten muss es sich von einem einfach negativen Ion lösen, beim dritten sogar von einem doppelt negativen. Entgegengesetzte Ladungen ziehen sich an, also hält der Rest das Proton immer fester. Anschaulich gesagt: Jedes abgegebene Proton lässt eine negative Ladung zurück, und diese zusätzliche Ladung zieht auch am nächsten Proton. Deshalb steigen die Werte: 2,15, dann 7,20, dann 12,35.

**Der pH-Wert als Schiedsrichter.** Ist der pH-Wert niedrig, gibt es viele Oxonium-Ionen in der Lösung. Die Teilchen behalten ihre Protonen oder nehmen sie wieder auf. Ist der pH-Wert hoch, fehlen Oxonium-Ionen, und die Protonen werden abgegeben. Im Gleichgewicht laufen Abgabe und Aufnahme ständig weiter, nur die Anteile bleiben gleich.

**Das mittlere Teilchen.** H₂PO₄⁻ kann ein Proton abgeben oder eines aufnehmen. Solche Teilchen heißen [[ampholyt|Ampholyte]]. Zwischen zwei pK_S-Werten überwiegt ein Ampholyt: Für die erste Stufe ist der pH-Wert schon hoch genug, für die nächste noch zu niedrig. Weil pK_S1 und pK_S2 weit auseinander liegen, gibt es in der Mitte zwischen ihnen neben H₂PO₄⁻ fast nichts anderes.

**Grenzen des Modells.** Das Diagramm rechnet mit einer stark verdünnten Lösung und festen pK_S-Werten. In salzreichem Wasser verschieben sie sich. Echtes Meerwasser hat niedrigere Werte als 6,35 und 10,33, deshalb ist dort der Carbonat-Anteil deutlich größer als im Modell, nämlich etwa ein Zehntel. Hydrogencarbonat überwiegt aber auch dort klar. Außerdem fasst das Modell gelöstes CO₂ und die eigentliche Säure H₂CO₃ zusammen; der größte Teil davon ist einfach gelöstes CO₂.`,
    zh: `**分级进行，不是一次完成。** 磷酸把三个质子交给水分子，生成[[oxonium]]（课中的方程式简写为 H⁺）。每一级都是一个独立的[[gleichgewicht]]，有自己的 [[pks_wert|pK_S 值]]。pK_S 越小，质子越容易给出。

**为什么一级比一级难。** 质子带正电。第一步它离开的是中性分子；第二步必须从带一个负电荷的离子上脱离，第三步甚至要从带两个负电荷的离子上脱离。异种电荷相互吸引，所以剩下的部分把质子抓得越来越紧。形象地说：每给出一个质子，就留下一个负电荷，这个多出来的电荷也会拉住下一个质子。因此数值逐级增大：2.15、7.20、12.35。

**pH 当裁判。** pH 低时，溶液里水合氢离子很多，粒子保住自己的质子，或把质子接回来。pH 高时，缺少水合氢离子，质子就被给出。达到平衡后，给出和接收仍在不断进行，只是各自的比例保持不变。

**中间的粒子。** H₂PO₄⁻ 既能给出质子，也能接收质子，这样的粒子叫[[ampholyt]]。在两个 pK_S 之间，两性物质占多数：对第一级来说 pH 已经足够高，对下一级来说还太低。由于 pK_S1 和 pK_S2 相距很远，在两者中间除了 H₂PO₄⁻ 几乎没有别的粒子。

**模型的局限。** 图中按很稀的溶液和固定的 pK_S 值计算。在含盐多的水里这些值会移动。真实海水中的数值低于 6.35 和 10.33，所以那里碳酸根的比例比模型里大得多，约为十分之一。不过碳酸氢根在那里仍然明显占多数。另外，模型把溶解的 CO₂ 和真正的酸 H₂CO₃ 合在一起计算；其中绝大部分就是单纯溶解的 CO₂。`,
    en: `**Steps, not all at once.** Phosphoric acid passes its three protons to water molecules, forming [[oxonium|hydronium ions]] (written briefly as H⁺ in the lesson's equations). Each step is a separate [[gleichgewicht|equilibrium]] with its own [[pks_wert|pK_a value]]. The smaller pK_a is, the more easily the proton is given off.

**Why each step is harder.** A proton is positively charged. In the first step it leaves a neutral molecule. In the second it has to come off an ion with one negative charge, in the third even off one with two. Opposite charges attract, so the rest holds the proton ever more tightly. Put simply: each proton given off leaves a negative charge behind, and this extra charge pulls on the next proton too. That is why the values rise: 2.15, then 7.20, then 12.35.

**The pH as referee.** At low pH there are many hydronium ions in the solution. The particles keep their protons or take them back. At high pH hydronium ions are scarce, and the protons are given off. At equilibrium, giving and taking still go on all the time; only the fractions stay constant.

**The middle particle.** H₂PO₄⁻ can give off a proton or take one up. Such particles are called [[ampholyt|ampholytes]]. Between two pK_a values an ampholyte dominates: the pH is already high enough for the first step and still too low for the next. Because pK_a1 and pK_a2 are far apart, there is almost nothing but H₂PO₄⁻ midway between them.

**Limits of the model.** The diagram assumes a very dilute solution and fixed pK_a values. In salty water they shift. Real seawater has values lower than 6.35 and 10.33, so the carbonate fraction there is much larger than in the model, about a tenth. Hydrogen carbonate still clearly dominates there too. The model also lumps dissolved CO₂ together with the actual acid H₂CO₃; by far the largest part of it is simply dissolved CO₂.`
  },
  formula: {
    intro: {
      de: 'Für jede Stufe gilt die Henderson-Hasselbalch-Gleichung. HA ist das Teilchen mit dem Proton, A⁻ das Teilchen ohne dieses Proton. lg ist der Zehnerlogarithmus.',
      zh: '每一级都适用亨德森-哈塞尔巴尔赫方程。HA 是带着这个质子的粒子，A⁻ 是失去它以后的粒子。lg 是常用对数。',
      en: 'Each step obeys the Henderson–Hasselbalch equation. HA is the particle with the proton, A⁻ the particle without that proton. lg is the common logarithm.'
    },
    eq: { de: 'pH = pK_S + lg(c(A⁻) : c(HA))', zh: 'pH = pK_S + lg(c(A⁻) ÷ c(HA))', en: 'pH = pK_a + lg(c(A⁻) ÷ c(HA))' },
    read: {
      de: 'pH gleich pK_S plus Zehnerlogarithmus des Verhältnisses aus der Konzentration ohne Proton und der Konzentration mit Proton.',
      zh: 'pH 等于 pK_S 加上“失去质子的粒子浓度与带质子的粒子浓度之比”的常用对数。',
      en: 'pH equals pK_a plus the common logarithm of the ratio of the concentration without the proton to the concentration with it.'
    },
    symbols: [
      ['pH', { de: 'pH-Wert der Lösung (ohne Einheit)', zh: '溶液的 pH 值（无单位）', en: 'pH of the solution (no unit)' }],
      [{ de: 'pK_S', zh: 'pK_S', en: 'pK_a' }, { de: 'Kennzahl der jeweiligen Stufe (ohne Einheit)', zh: '该级的特征常数（无单位）', en: 'constant of the step in question (no unit)' }],
      ['c(HA)', { de: 'Konzentration des Teilchens mit Proton in mol/L', zh: '带质子粒子的浓度，单位 mol/L', en: 'concentration of the particle with the proton in mol/L' }],
      ['c(A⁻)', { de: 'Konzentration des Teilchens ohne dieses Proton in mol/L', zh: '失去该质子的粒子浓度，单位 mol/L', en: 'concentration of the particle without that proton in mol/L' }]
    ],
    example: {
      de: `**Gleiche Anteile:** Ist c(A⁻) = c(HA), so ist lg 1 = 0 und pH = pK_S. Für die zweite Stufe also pH 7,20.

**Eine Einheit weiter:** Bei pH 8,20 ist lg(c(HPO₄²⁻) : c(H₂PO₄⁻)) = 1, das Verhältnis ist 10 : 1. Die Anteile sind 10/11 ≈ 91 % und 1/11 ≈ 9 %.

**Das Maximum des Ampholyten:** Es liegt in der Mitte zwischen den beiden Nachbarwerten: (2,15 + 7,20) : 2 ≈ 4,68.`,
      zh: `**比例相等：** 当 c(A⁻) = c(HA) 时，lg 1 = 0，所以 pH = pK_S。第二级就是 pH 7.20。

**再高一个单位：** pH 8.20 时 lg(c(HPO₄²⁻) ÷ c(H₂PO₄⁻)) = 1，比值为 10 : 1。两者的比例是 10/11 ≈ 91 % 和 1/11 ≈ 9 %。

**两性物质的最大值：** 位于相邻两个数值的正中间：(2.15 + 7.20) ÷ 2 ≈ 4.68。`,
      en: `**Equal fractions:** if c(A⁻) = c(HA), then lg 1 = 0 and pH = pK_a. For the second step that is pH 7.20.

**One unit further:** at pH 8.20, lg(c(HPO₄²⁻) ÷ c(H₂PO₄⁻)) = 1, so the ratio is 10 : 1. The fractions are 10/11 ≈ 91 % and 1/11 ≈ 9 %.

**The maximum of the ampholyte:** it lies midway between the two neighbouring values: (2.15 + 7.20) ÷ 2 ≈ 4.68.`
    },
    deeper: {
      de: 'Warum genau die Mitte? Multipliziert man die beiden Säurekonstanten, kürzt sich der Ampholyt heraus: K_S1 · K_S2 = c²(H₃O⁺) · c(HPO₄²⁻) : c(H₃PO₄). Sein Anteil ist am größten, wenn seine beiden Nachbarn gleich häufig sind. Dann ist c²(H₃O⁺) = K_S1 · K_S2, also pH = (pK_S1 + pK_S2) : 2.',
      zh: '为什么恰好在中间？把两个酸常数相乘，两性物质就约掉了：K_S1 · K_S2 = c²(H₃O⁺) · c(HPO₄²⁻) ÷ c(H₃PO₄)。当它两侧的相邻粒子一样多时，它的比例最大。这时 c²(H₃O⁺) = K_S1 · K_S2，即 pH = (pK_S1 + pK_S2) ÷ 2。',
      en: 'Why exactly the middle? Multiplying the two acid constants makes the ampholyte cancel: K_a1 · K_a2 = c²(H₃O⁺) · c(HPO₄²⁻) ÷ c(H₃PO₄). Its fraction is greatest when its two neighbours are equally common. Then c²(H₃O⁺) = K_a1 · K_a2, so pH = (pK_a1 + pK_a2) ÷ 2.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Phosphorsäure gibt in Wasser gleich alle drei Protonen ab.“', zh: '“磷酸在水里一下子就给出全部三个质子。”', en: '"In water phosphoric acid gives off all three protons straight away."' },
      fix: {
        de: 'Die Stufen haben sehr verschiedene pK_S-Werte. Bei pH 1 sind noch 93 % der Teilchen unverändertes H₃PO₄. PO₄³⁻ überwiegt erst oberhalb von pH 12,35, also in stark alkalischer Lösung.',
        zh: '各级的 pK_S 相差很大。pH 1 时仍有 93 % 的粒子是没有变化的 H₃PO₄。要到 pH 12.35 以上，即强碱性溶液中，PO₄³⁻ 才占多数。',
        en: 'The steps have very different pK_a values. At pH 1, 93 % of the particles are still unchanged H₃PO₄. PO₄³⁻ dominates only above pH 12.35, that is, in a strongly alkaline solution.'
      }
    },
    {
      claim: { de: '„Bei pH = pK_S ist die Lösung neutral.“', zh: '“pH = pK_S 时溶液是中性的。”', en: '"At pH = pK_a the solution is neutral."' },
      fix: {
        de: 'pK_S gehört zur Säurestufe und sagt nur, bei welchem pH die beiden Teilchen je zur Hälfte vorliegen. Neutral ist eine wässrige Lösung bei 25 °C bei pH 7. Bei pH 2,15 ist die Lösung deutlich sauer.',
        zh: 'pK_S 是某一级酸的特征值，只说明在哪个 pH 下两种粒子各占一半。25 °C 时水溶液在 pH 7 才是中性。pH 2.15 的溶液明显呈酸性。',
        en: 'pK_a belongs to the acid step and only tells you at which pH the two particles are half and half. At 25 °C an aqueous solution is neutral at pH 7. At pH 2.15 the solution is clearly acidic.'
      }
    },
    {
      claim: { de: '„Unterhalb von pK_S gibt es das Teilchen ohne Proton gar nicht.“', zh: '“pH 低于 pK_S 时，根本不存在失去质子的粒子。”', en: '"Below pK_a the particle without the proton does not exist at all."' },
      fix: {
        de: 'Die Anteile ändern sich gleitend. Bei pH 1 liegt man gut eine Einheit unter pK_S1 = 2,15, und trotzdem sind 7 % schon H₂PO₄⁻. Die Anzeige rundet sehr kleine Anteile nur auf 0 %.',
        zh: '比例是连续变化的。pH 1 比 pK_S1 = 2.15 低一个多单位，却已经有 7 % 是 H₂PO₄⁻。读数只是把很小的比例取整成 0 %。',
        en: 'The fractions change gradually. pH 1 is more than one unit below pK_a1 = 2.15, and yet 7 % is already H₂PO₄⁻. The read-out merely rounds very small fractions to 0 %.'
      }
    },
    {
      claim: { de: '„Das zweite Proton ist schwerer abzugeben, weil es anders ist als das erste.“', zh: '“第二个质子更难给出，是因为它和第一个不一样。”', en: '"The second proton is harder to give off because it differs from the first."' },
      fix: {
        de: 'In der Phosphorsäure sind die drei OH-Gruppen gleichwertig. Der Unterschied entsteht durch die negative Ladung, die nach der ersten Stufe zurückbleibt.',
        zh: '磷酸中的三个 OH 基团是等同的。差别来自第一级之后留下的负电荷。',
        en: 'In phosphoric acid the three OH groups are equivalent. The difference comes from the negative charge left behind after the first step.'
      }
    }
  ],
  life: {
    de: `**Im Blut** hält vor allem das Paar aus Kohlensäure und Hydrogencarbonat den pH-Wert bei etwa 7,4 fest. Ein solches System heißt [[puffer|Puffer]]. Es wirkt auch deshalb so gut, weil wir über die Lunge CO₂ abatmen können.

**Im Labor** werden Zellen oft in einer Phosphatpufferlösung gewaschen, damit sich ihr pH-Wert kaum ändert.

**Im Lebensmittelregal:** Cola enthält Phosphorsäure (E 338) für den säuerlichen Geschmack.

In der nächsten Lektion geht es um „Aminosäuren und isoelektrischer Punkt“: Auch diese Moleküle wechseln mit dem pH-Wert stufenweise ihre Ladung.`,
    zh: `**血液中**主要靠碳酸与碳酸氢根这一对把 pH 稳定在约 7.4。这样的体系叫[[puffer]]。它效果好，还因为我们能通过肺呼出 CO₂。

**实验室里**常用磷酸盐缓冲溶液清洗细胞，使细胞所处的 pH 几乎不变。

**食品货架上：** 可乐含有磷酸（E 338），带来酸味。

下一课是“氨基酸与等电点”：这些分子的电荷同样随 pH 一级一级地改变。`,
    en: `**In the blood** it is mainly the pair of carbonic acid and hydrogen carbonate that holds the pH at about 7.4. Such a system is called a [[puffer|buffer]]. It also works so well because we can breathe out CO₂ through the lungs.

**In the lab** cells are often washed in a phosphate buffer solution so that their pH hardly changes.

**On the food shelf:** cola contains phosphoric acid (E 338) for its sour taste.

The next lesson is "Amino acids and the isoelectric point": these molecules, too, change their charge step by step with the pH.`
  },
  quiz: [
    {
      q: { de: 'Eine sehr verdünnte Kohlensäurelösung (pK_S1 = 6,35, pK_S2 = 10,33) wird auf pH 6,35 eingestellt. Wie sieht die Verteilung aus?', zh: '把很稀的碳酸溶液（pK_S1 = 6.35，pK_S2 = 10.33）调到 pH 6.35。粒子分布如何？', en: 'A very dilute carbonic acid solution (pK_a1 = 6.35, pK_a2 = 10.33) is set to pH 6.35. What is the distribution?' },
      options: [
        { de: 'CO₂ und HCO₃⁻ je etwa zur Hälfte', zh: 'CO₂ 和 HCO₃⁻ 各约一半', en: 'CO₂ and HCO₃⁻ about half each' },
        { de: 'HCO₃⁻ und CO₃²⁻ je etwa zur Hälfte', zh: 'HCO₃⁻ 和 CO₃²⁻ 各约一半', en: 'HCO₃⁻ and CO₃²⁻ about half each' },
        { de: 'fast nur CO₂', zh: '几乎全是 CO₂', en: 'almost only CO₂' },
        { de: 'fast nur HCO₃⁻', zh: '几乎全是 HCO₃⁻', en: 'almost only HCO₃⁻' }
      ],
      answer: 0,
      explain: { de: 'Bei pH = pK_S1 liegen die beiden Teilchen der ersten Stufe in gleichen Anteilen vor.', zh: '在 pH = pK_S1 时，第一级的两种粒子比例相等。', en: 'At pH = pK_a1 the two particles of the first step are present in equal fractions.' }
    },
    {
      q: { de: 'Bei welchem pH-Wert ist der Anteil von HCO₃⁻ am größten (pK_S1 = 6,35, pK_S2 = 10,33)?', zh: 'HCO₃⁻ 的比例在哪个 pH 下最大（pK_S1 = 6.35，pK_S2 = 10.33）？', en: 'At which pH is the fraction of HCO₃⁻ greatest (pK_a1 = 6.35, pK_a2 = 10.33)?' },
      options: [
        { de: 'bei 8,34', zh: '8.34', en: 'at 8.34' },
        { de: 'bei 6,35', zh: '6.35', en: 'at 6.35' },
        { de: 'bei 10,33', zh: '10.33', en: 'at 10.33' },
        { de: 'bei 7,00', zh: '7.00', en: 'at 7.00' }
      ],
      answer: 0,
      explain: { de: '(6,35 + 10,33) : 2 = 8,34. In der Mitte zwischen beiden Werten sind die Nachbarn zusammen am seltensten.', zh: '(6.35 + 10.33) ÷ 2 = 8.34。在两个数值正中间，两侧相邻粒子合起来最少。', en: '(6.35 + 10.33) ÷ 2 = 8.34. Midway between the two values the neighbours together are rarest.' }
    },
    {
      q: { de: 'In einer Phosphatlösung ist pH = 6,20 (pK_S2 = 7,20). Wie ist das Verhältnis c(HPO₄²⁻) : c(H₂PO₄⁻)?', zh: '某磷酸盐溶液 pH = 6.20（pK_S2 = 7.20）。c(HPO₄²⁻) : c(H₂PO₄⁻) 是多少？', en: 'In a phosphate solution pH = 6.20 (pK_a2 = 7.20). What is the ratio c(HPO₄²⁻) : c(H₂PO₄⁻)?' },
      options: [
        { de: '1 : 10', zh: '1 : 10', en: '1 : 10' },
        { de: '10 : 1', zh: '10 : 1', en: '10 : 1' },
        { de: '1 : 1', zh: '1 : 1', en: '1 : 1' },
        { de: '1 : 2', zh: '1 : 2', en: '1 : 2' }
      ],
      answer: 0,
      explain: { de: 'lg(Verhältnis) = pH − pK_S = −1, also ist das Verhältnis 0,1: Das Teilchen mit Proton überwiegt.', zh: 'lg(比值) = pH − pK_S = −1，所以比值为 0.1：带质子的粒子占多数。', en: 'lg(ratio) = pH − pK_a = −1, so the ratio is 0.1: the particle with the proton dominates.' }
    }
  ],
  ledger: [
    { v: 120, calc: () => 120, note: 'balls in the beaker' },
    { v: 2.15, calc: () => 2.15, note: 'pKs1' },
    { v: 7.20, calc: () => 7.2, note: 'pKs2' },
    { v: 12.35, calc: () => 12.35, note: 'pKs3' },
    { v: 6.35, calc: () => 6.35, note: 'pKs1 carbonic' },
    { v: 10.33, calc: () => 10.33, note: 'pKs2 carbonic' },
    { v: 93, calc: () => Math.round(100 / (1 + 10 ** (1 - 2.15))), note: 'H3PO4 at pH 1' },
    { v: 7, calc: () => Math.round(100 - 100 / (1 + 10 ** (1 - 2.15))), note: 'H2PO4- at pH 1' },
    { v: 53, calc: () => Math.round(100 / (1 + 10 ** (2.1 - 2.15))), note: 'H3PO4 at pH 2.1' },
    { v: 47, calc: () => Math.round(100 / (1 + 10 ** (2.2 - 2.15))), note: 'H3PO4 at pH 2.2' },
    { v: 99, calc: () => Math.round(100 / (1 + 10 ** (2.15 - 4.7) + 10 ** (4.7 - 7.2))), note: 'H2PO4- at pH 4.7' },
    { v: 50, calc: () => Math.round(100 / (1 + 1 + 10 ** (2.15 - 7.2))), note: 'at pH 7.2' },
    { v: 2, calc: () => Math.round(100 / (1 + 10 ** (8.1 - 6.35) + 10 ** (2 * 8.1 - 6.35 - 10.33))), note: 'CO2 at pH 8.1' },
    { v: 98, calc: () => Math.round(100 * 10 ** (8.1 - 6.35) / (1 + 10 ** (8.1 - 6.35) + 10 ** (2 * 8.1 - 6.35 - 10.33))), note: 'HCO3- at pH 8.1' },
    { v: 1, calc: () => Math.round(100 * 10 ** (2 * 8.1 - 6.35 - 10.33) / (1 + 10 ** (8.1 - 6.35) + 10 ** (2 * 8.1 - 6.35 - 10.33))), note: 'CO3-- at pH 8.1' },
    { v: 101, calc: () => 2 + 98 + 1, note: 'sum of rounded values' },
    { v: 91, calc: () => Math.round(1000 / 11), note: '10/11' },
    { v: 9, calc: () => Math.round(100 / 11), note: '1/11' },
    { v: 8.20, calc: () => 7.2 + 1, note: 'pKs2 + 1' },
    { v: 4.68, calc: () => Math.round((2.15 + 7.2) / 2 * 100 + 1e-6) / 100, note: 'ampholyte maximum' },
    { v: 8.34, calc: () => (6.35 + 10.33) / 2, note: 'HCO3- maximum' },
    { v: 14, calc: () => 14, note: 'upper end of pH scale' },
    { v: 0.1, calc: () => 0.1, note: 'slider step' },
    { v: 2.1, calc: () => 2.1, note: 'slider value' },
    { v: 2.2, calc: () => 2.2, note: 'slider value' },
    { v: 4.7, calc: () => Math.round((2.15 + 7.2) / 2 * 10) / 10, note: 'lesson pH' },
    { v: 8.1, calc: () => 8.1, note: 'seawater pH' },
    { v: 7.4, calc: () => 7.4, note: 'blood pH' },
    { v: 338, calc: () => 338, note: 'E number' },
    { v: 25, calc: () => 25, note: 'temperature in °C' },
    { v: 6.20, calc: () => 7.2 - 1, note: 'quiz 3 pH' }
  ]
});
