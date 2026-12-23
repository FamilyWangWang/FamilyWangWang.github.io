/* T-D03 · Wissen: Siedediagramm und fraktionierte Destillation / 沸点图与分馏 / Boiling diagram and fractional distillation */
Lab.deep({
  id: 'T-D03',
  lead: {
    de: 'Siedet ein [[gemisch]] aus zwei Flüssigkeiten, dann enthält der Dampf mehr vom leichter siedenden Stoff als die Flüssigkeit. Kondensiert man den Dampf und verdampft das Kondensat erneut, wächst dieser Anteil Stufe für Stufe. Darauf beruht die fraktionierte [[destillation]].',
    zh: '两种液体的[[gemisch]]沸腾时，蒸气中易挥发（低沸点）组分的比例比液体中高。把蒸气冷凝，再把冷凝液重新蒸发，这个比例就一级一级地增大。分级[[destillation]]（即分馏）正是以此为基础。',
    en: 'When a [[gemisch]] of two liquids boils, the vapour contains more of the lower-boiling substance than the liquid does. If you condense the vapour and evaporate the condensate again, this share grows stage by stage. Fractional [[destillation]] is based on this.'
  },
  seen: {
    de: `Du hast mit Benzol ([[siedetemperatur]] 80,1 °C) und Toluol (110,6 °C) bei 1,013 bar gearbeitet. Die Zusammensetzung gibt der **Stoffmengenanteil x** von Benzol an: 30 % heißt, 30 von 100 Teilchen sind Benzolmoleküle.

Im Siedediagramm liegt die blaue **Siedekurve** unten und die rote **Taukurve** darüber. Das Gemisch mit x₀ = 30 % siedet bei 98,5 °C. Nach einer Stufe hatte der kondensierte Dampf 51,1 % Benzol, obwohl die Flüssigkeit nur 30 % enthielt.

Dann hast du den Regler **Zahl der Destillationsstufen (Böden)** höher gestellt, bis mindestens 95 % Benzol ankamen. Im Diagramm entstand eine Treppe, in der Kolonne erschien für jede Stufe ein Boden. Die Anzeige nennt jeweils den Benzolanteil und die Temperatur, bei der diese Flüssigkeit siedet:

<table><tr><th>Stufen n</th><th>x₀ = 30 %</th><th>Siedetemperatur</th><th>x₀ = 10 %</th></tr><tr><td>0</td><td>30,0 %</td><td>98,5 °C</td><td>10,0 %</td></tr><tr><td>1</td><td>51,1 %</td><td>91,8 °C</td><td>20,9 %</td></tr><tr><td>2</td><td>72,3 %</td><td>86,2 °C</td><td>39,0 %</td></tr><tr><td>3</td><td>86,9 %</td><td>82,8 °C</td><td>61,1 %</td></tr><tr><td>4</td><td>94,5 %</td><td>81,2 °C</td><td>79,8 %</td></tr><tr><td>5</td><td>97,8 %</td><td>80,5 °C</td><td>91,0 %</td></tr><tr><td>6</td><td>99,1 %</td><td>80,3 °C</td><td>96,3 %</td></tr></table>

Die Sprünge werden gegen Ende immer kleiner, weil sich Siede- und Taukurve nahe dem reinen Stoff einander nähern. Von 30 % aus reichten 5 Stufen (nach 4 Stufen fehlten noch 0,5 Prozentpunkte). Von 10 % aus brauchtest du 6.`,
    zh: `实验中用的是苯（[[siedetemperatur]] 80.1 °C）和甲苯（110.6 °C），压强为 1.013 bar。组成用苯的**摩尔分数 x** 表示：30 % 就是每 100 个粒子中有 30 个苯分子。

沸点图中，蓝色的**沸点线**在下，红色的**露点线**在上。x₀ = 30 % 的混合物在 98.5 °C 沸腾。经过一级后，冷凝下来的蒸气含苯 51.1 %，而原来的液体只含 30 %。

然后你把滑块**蒸馏级数（塔板数）**逐渐调高，直到得到至少 95 % 的苯。图中出现一段阶梯，塔里每增加一级就多一块塔板。读数给出苯的含量，以及这种组成的液体的沸点：

<table><tr><th>级数 n</th><th>x₀ = 30 %</th><th>沸点</th><th>x₀ = 10 %</th></tr><tr><td>0</td><td>30.0 %</td><td>98.5 °C</td><td>10.0 %</td></tr><tr><td>1</td><td>51.1 %</td><td>91.8 °C</td><td>20.9 %</td></tr><tr><td>2</td><td>72.3 %</td><td>86.2 °C</td><td>39.0 %</td></tr><tr><td>3</td><td>86.9 %</td><td>82.8 °C</td><td>61.1 %</td></tr><tr><td>4</td><td>94.5 %</td><td>81.2 °C</td><td>79.8 %</td></tr><tr><td>5</td><td>97.8 %</td><td>80.5 °C</td><td>91.0 %</td></tr><tr><td>6</td><td>99.1 %</td><td>80.3 °C</td><td>96.3 %</td></tr></table>

越接近末端，每一级的提升越小，因为在接近纯物质处沸点线和露点线彼此靠拢。从 30 % 出发，5 级就够了（4 级时还差 0.5 个百分点）。从 10 % 出发则需要 6 级。`,
    en: `You worked with benzene ([[siedetemperatur]] 80.1 °C) and toluene (110.6 °C) at 1.013 bar. The composition is given by the **mole fraction x** of benzene: 30 % means that 30 out of 100 particles are benzene molecules.

In the boiling diagram the blue **boiling curve** lies below and the red **dew curve** above it. The mixture with x₀ = 30 % boils at 98.5 °C. After one stage the condensed vapour had 51.1 % benzene, although the liquid contained only 30 %.

Then you raised the slider **Number of distillation stages (plates)** until at least 95 % benzene arrived. A staircase appeared in the diagram, and the column got one plate for every stage. The readout gives the benzene share and the temperature at which a liquid of that composition boils:

<table><tr><th>stages n</th><th>x₀ = 30 %</th><th>boiling temperature</th><th>x₀ = 10 %</th></tr><tr><td>0</td><td>30.0 %</td><td>98.5 °C</td><td>10.0 %</td></tr><tr><td>1</td><td>51.1 %</td><td>91.8 °C</td><td>20.9 %</td></tr><tr><td>2</td><td>72.3 %</td><td>86.2 °C</td><td>39.0 %</td></tr><tr><td>3</td><td>86.9 %</td><td>82.8 °C</td><td>61.1 %</td></tr><tr><td>4</td><td>94.5 %</td><td>81.2 °C</td><td>79.8 %</td></tr><tr><td>5</td><td>97.8 %</td><td>80.5 °C</td><td>91.0 %</td></tr><tr><td>6</td><td>99.1 %</td><td>80.3 °C</td><td>96.3 %</td></tr></table>

The jumps get smaller towards the end, because the boiling and dew curves come together near the pure substance. Starting from 30 %, 5 stages were enough (after 4 stages 0.5 percentage points were still missing). Starting from 10 % you needed 6.`
  },
  why: {
    de: `Jede Flüssigkeit hat einen **Dampfdruck**: Moleküle verlassen die Oberfläche, andere kehren zurück. Bei derselben Temperatur entweichen Benzolmoleküle leichter als Toluolmoleküle, denn zwischen den größeren Toluolmolekülen wirken stärkere Anziehungskräfte. Benzol hat deshalb den höheren Dampfdruck.

Im Gemisch ist nur ein Teil der Teilchen an der Oberfläche Benzol. Nach dem Gesetz von Raoult trägt jeder Stoff einen [[partialdruck]] bei, der zu seinem Stoffmengenanteil in der Flüssigkeit proportional ist. Das Gemisch siedet, wenn beide Partialdrücke zusammen den äußeren Druck erreichen. Deshalb liegt die Siedetemperatur zwischen 80,1 °C und 110,6 °C.

Im Dampf zählt aber, wie groß die Partialdrücke sind. Weil Benzol mehr beiträgt, als seinem Anteil in der Flüssigkeit entspricht, ist es im Dampf angereichert.

**So liest du das Diagramm:** Suche auf der Siedekurve den Punkt zu deiner Zusammensetzung. Gehe bei gleicher Temperatur **waagerecht** nach rechts zur Taukurve: Dort steht die Zusammensetzung des Dampfes. Gehe dann **senkrecht** nach unten zur Siedekurve: Das ist das Kondensieren. Du hast eine neue Flüssigkeit, die bei tieferer Temperatur siedet. Jede solche Stufe ist ein **theoretischer Boden**: Flüssigkeit und Dampf stehen dort im Gleichgewicht.

Vergleiche es mit einem Sieb, das nur grob trennt: Einmal sieben reicht nicht, aber mehrere Durchgänge nacheinander werden immer reiner. In der Kolonne laufen diese Durchgänge von selbst ab. Aufsteigender Dampf trifft auf zurücklaufende Flüssigkeit, gibt vor allem Toluol ab und nimmt vor allem Benzol auf. Oben ist es kühler und benzolreich, unten heißer und toluolreich.`,
    zh: `每种液体都有自己的**蒸气压**：分子不断离开液面，也有分子返回。在同一温度下，苯分子比甲苯分子更容易逸出，因为较大的甲苯分子之间吸引力更强。因此苯的蒸气压更高。

在混合物中，液面上只有一部分粒子是苯。按照拉乌尔定律，每种物质贡献的[[partialdruck]]与它在液体中的摩尔分数成正比。当两个分压之和达到外界压强时，混合物就沸腾。所以沸点介于 80.1 °C 和 110.6 °C 之间。

而蒸气的组成取决于两个分压的大小。苯的分压在总压中所占的比例大于它在液体中的摩尔分数，所以蒸气中苯富集。

**这样读图：** 在沸点线上找到与你的组成对应的点。保持温度不变，**水平**向右走到露点线：那里就是蒸气的组成。再**竖直**向下走到沸点线：这就是冷凝。你得到一份新的液体，它在更低的温度沸腾。每一级这样的台阶就是一块**理论塔板**：液体和蒸气在那里达到平衡。

可以比作一把只能粗略分开东西的筛子：筛一次不够，但一遍接一遍地筛，就会越来越纯。在分馏塔里，这些步骤自动进行。上升的蒸气遇到回流的液体，主要把甲苯交给液体，主要从液体中带走苯。塔顶较冷、富含苯，塔底较热、富含甲苯。`,
    en: `Every liquid has a **vapour pressure**: molecules leave the surface and others return. At the same temperature benzene molecules escape more easily than toluene molecules, because the attraction between the larger toluene molecules is stronger. So benzene has the higher vapour pressure.

In a mixture only some of the particles at the surface are benzene. According to Raoult's law each substance contributes a [[partialdruck]] proportional to its mole fraction in the liquid. The mixture boils when the two partial pressures together reach the outside pressure. That is why its boiling temperature lies between 80.1 °C and 110.6 °C.

The vapour, however, is set by how large the partial pressures are. Benzene contributes more than its share in the liquid, so it is enriched in the vapour.

**How to read the diagram:** find the point on the boiling curve for your composition. Keep the temperature and go **horizontally** to the right to the dew curve: that is the composition of the vapour. Then go **vertically** down to the boiling curve: this is condensing. You have a new liquid that boils at a lower temperature. Each such step is a **theoretical plate**: liquid and vapour are in equilibrium there.

Compare it with a sieve that only separates roughly: sieving once is not enough, but pass after pass gets purer. In a column these passes happen by themselves. Rising vapour meets liquid flowing back down, gives up mainly toluene and picks up mainly benzene. The top is cooler and rich in benzene, the bottom hotter and rich in toluene.`
  },
  formula: {
    intro: {
      de: 'Zwei Gesetze genügen für ein ideales Gemisch: das Gesetz von Raoult für die Partialdrücke und der Anteil am Gesamtdruck für den Dampf. Mit p*_B und p*_T als Dampfdrücken der reinen Stoffe:',
      zh: '对理想混合物，两条规律就够了：用拉乌尔定律求分压，再用分压占总压的比例求蒸气组成。p*_B 和 p*_T 是纯物质的蒸气压：',
      en: 'For an ideal mixture two laws are enough: Raoult\'s law for the partial pressures and the share of the total pressure for the vapour. With p*_B and p*_T as the vapour pressures of the pure substances:'
    },
    eq: 'p = x · p*_B + (1 − x) · p*_T    y = x · p*_B / p',
    read: {
      de: 'Gesamtdruck gleich x mal Dampfdruck von Benzol plus 1 minus x mal Dampfdruck von Toluol. Dampfanteil y gleich Partialdruck von Benzol durch Gesamtdruck.',
      zh: '总压等于 x 乘苯的蒸气压，加上 1 减 x 乘甲苯的蒸气压。蒸气中的摩尔分数 y 等于苯的分压除以总压。',
      en: 'Total pressure equals x times the vapour pressure of benzene plus 1 minus x times that of toluene. The vapour fraction y equals the partial pressure of benzene divided by the total pressure.'
    },
    symbols: [
      ['x', { de: 'Stoffmengenanteil von Benzol in der Flüssigkeit (ohne Einheit)', zh: '液体中苯的摩尔分数（无单位）', en: 'mole fraction of benzene in the liquid (no unit)' }],
      ['y', { de: 'Stoffmengenanteil von Benzol im Dampf (ohne Einheit)', zh: '蒸气中苯的摩尔分数（无单位）', en: 'mole fraction of benzene in the vapour (no unit)' }],
      ['p*_B, p*_T', { de: 'Dampfdrücke von reinem Benzol und Toluol bei der Siedetemperatur des Gemischs, in bar', zh: '纯苯和纯甲苯在混合物沸点下的蒸气压，单位 bar', en: 'vapour pressures of pure benzene and toluene at the boiling temperature of the mixture, in bar' }],
      ['p', { de: 'Gesamtdruck, hier 1,013 bar', zh: '总压强，此处为 1.013 bar', en: 'total pressure, here 1.013 bar' }]
    ],
    example: {
      de: `Bei 98,5 °C sind p*_B ≈ 1,73 bar und p*_T ≈ 0,71 bar. Für x = 0,30:

Partialdruck Benzol: 0,30 · 1,73 bar ≈ 0,52 bar

Partialdruck Toluol: 0,70 · 0,71 bar ≈ 0,50 bar

Zusammen ≈ 1,02 bar, also bis auf die Rundung der Außendruck: Das Gemisch siedet.

Dampf: y = 0,52 bar / 1,013 bar ≈ **0,51**, wie im Experiment.`,
      zh: `在 98.5 °C 时，p*_B ≈ 1.73 bar，p*_T ≈ 0.71 bar。当 x = 0.30 时：

苯的分压：0.30 · 1.73 bar ≈ 0.52 bar

甲苯的分压：0.70 · 0.71 bar ≈ 0.50 bar

两者之和 ≈ 1.02 bar，除舍入误差外等于外界压强：混合物沸腾。

蒸气：y = 0.52 bar / 1.013 bar ≈ **0.51**，与实验一致。`,
      en: `At 98.5 °C, p*_B ≈ 1.73 bar and p*_T ≈ 0.71 bar. For x = 0.30:

Partial pressure of benzene: 0.30 · 1.73 bar ≈ 0.52 bar

Partial pressure of toluene: 0.70 · 0.71 bar ≈ 0.50 bar

Together ≈ 1.02 bar, which apart from rounding is the outside pressure: the mixture boils.

Vapour: y = 0.52 bar / 1.013 bar ≈ **0.51**, as in the experiment.`
    },
    deeper: {
      de: 'Das Verhältnis α = p*_B / p*_T heißt relative Flüchtigkeit, hier ungefähr 2,3 bis 2,6. Damit gilt y / (1 − y) = α · x / (1 − x). Jede Stufe multipliziert also das Verhältnis Benzol zu Toluol mit etwa α. Nach n Stufen ist es ungefähr αⁿ-mal so groß wie am Anfang. Liegen die Siedetemperaturen nah beieinander, ist α nur wenig größer als 1 und man braucht sehr viele Stufen.',
      zh: '比值 α = p*_B / p*_T 称为相对挥发度，这里约为 2.3 到 2.6。于是 y / (1 − y) = α · x / (1 − x)。也就是说，每一级都使苯与甲苯之比乘以约 α。经过 n 级后，这个比值大约变为原来的 αⁿ 倍。如果两者沸点很接近，α 只比 1 略大，就需要非常多的级数。',
      en: 'The ratio α = p*_B / p*_T is called the relative volatility, here about 2.3 to 2.6. It gives y / (1 − y) = α · x / (1 − x). So every stage multiplies the ratio of benzene to toluene by about α. After n stages it is roughly αⁿ times as large as at the start. If the boiling temperatures are close together, α is only a little larger than 1 and very many stages are needed.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zuerst verdampft nur das Benzol, danach das Toluol.“', zh: '“先只有苯蒸发，然后才是甲苯。”', en: '"First only the benzene evaporates, then the toluene."' },
      fix: {
        de: 'Beide verdampfen gleichzeitig. Der Dampf über dem 30-%-Gemisch enthält etwa 51 % Benzol, aber auch 49 % Toluol. Nur das Verhältnis ist zugunsten von Benzol verschoben.',
        zh: '两者同时蒸发。含苯 30 % 的混合物上方的蒸气约含 51 % 苯，但也含 49 % 甲苯。只是比例向苯一方偏移了。',
        en: 'Both evaporate at the same time. The vapour above the 30 % mixture contains about 51 % benzene, but also 49 % toluene. Only the ratio is shifted towards benzene.'
      }
    },
    {
      claim: { de: '„Die Siedetemperatur eines Gemischs ist der gewichtete Mittelwert der beiden Siedetemperaturen.“', zh: '“混合物的沸点就是两个沸点的加权平均值。”', en: '"The boiling temperature of a mixture is the weighted average of the two boiling temperatures."' },
      fix: {
        de: 'Bei 30 % Benzol ergäbe der Mittelwert 0,3 · 80,1 °C + 0,7 · 110,6 °C ≈ 101,5 °C. Tatsächlich siedet das Gemisch bei 98,5 °C, weil beim Sieden nicht die Temperaturen gemittelt werden: Die beiden Partialdrücke müssen zusammen den Außendruck ergeben, und die Dampfdrücke steigen nicht linear mit der Temperatur.',
        zh: '含苯 30 % 时，按平均值算是 0.3 · 80.1 °C + 0.7 · 110.6 °C ≈ 101.5 °C。实际上混合物在 98.5 °C 沸腾，因为决定沸腾的不是两个温度的平均值：两个分压之和必须等于外界压强，而蒸气压并不随温度线性增大。',
        en: 'For 30 % benzene the average would be 0.3 · 80.1 °C + 0.7 · 110.6 °C ≈ 101.5 °C. In fact the mixture boils at 98.5 °C, because boiling does not average the temperatures: the two partial pressures together must equal the outside pressure, and vapour pressures do not rise linearly with temperature.'
      }
    },
    {
      claim: { de: '„Die Treppe zeigt genau, wie viele Böden eine echte Kolonne braucht.“', zh: '“阶梯准确给出真实分馏塔需要多少块塔板。”', en: '"The staircase shows exactly how many plates a real column needs."' },
      fix: {
        de: 'Sie zeigt das Minimum: Flüssigkeit und Dampf sind auf jedem Boden im Gleichgewicht, und das gesamte Kondensat fließt zurück. Wird oben Produkt entnommen oder sind die Böden nicht perfekt, braucht eine echte Kolonne mehr.',
        zh: '它给出的是最少级数：每块塔板上液气都达到平衡，而且冷凝液全部回流。如果从塔顶取出产品，或者塔板不理想，真实的塔就需要更多塔板。',
        en: 'It shows the minimum: liquid and vapour are in equilibrium on every plate, and all the condensate flows back. If product is taken off at the top or the plates are not perfect, a real column needs more.'
      }
    },
    {
      claim: { de: '„Mit genügend Stufen lässt sich jedes Gemisch vollständig trennen.“', zh: '“只要级数足够多，任何混合物都能完全分开。”', en: '"With enough stages every mixture can be separated completely."' },
      fix: {
        de: 'Manche Gemische bilden ein Azeotrop: Dampf und Flüssigkeit haben dann dieselbe Zusammensetzung. Ethanol und Wasser lassen sich bei Normaldruck durch einfache Destillation nur bis etwa 96 Massenprozent Ethanol anreichern. Benzol und Toluol bilden keines.',
        zh: '有些混合物会形成共沸物：这时蒸气和液体组成相同。在常压下，乙醇和水用普通蒸馏最多只能把乙醇提浓到质量分数约 96 %。苯和甲苯不形成共沸物。',
        en: 'Some mixtures form an azeotrope: vapour and liquid then have the same composition. At normal pressure ordinary distillation can enrich ethanol in water only to about 96 % ethanol by mass. Benzene and toluene form none.'
      }
    }
  ],
  life: {
    de: `**Raffinerie:** Erdöl ist ein Gemisch aus sehr vielen Kohlenwasserstoffen. In hohen Kolonnen trennt man es in Fraktionen mit verschiedenen Siedebereichen, zum Beispiel Benzin, Kerosin und Diesel. Leicht siedende Anteile steigen weiter nach oben. Jede Fraktion ist selbst noch ein Gemisch.

**Luftzerlegung:** Verflüssigte Luft wird bei sehr tiefen Temperaturen in Kolonnen destilliert. So gewinnt man Stickstoff (Siedetemperatur etwa −196 °C), Sauerstoff (etwa −183 °C) und Argon.

**Vorsicht:** Benzol ist krebserregend. Deshalb arbeitest du nur im virtuellen Labor damit.

In der nächsten Lektion geht es wieder um Gemische, aber ohne Sieden: **Osmose und osmotischer Druck**.`,
    zh: `**炼油厂：** 原油是由许多种烃组成的混合物。人们在高高的塔里把它分成沸程不同的馏分，例如汽油、煤油和柴油。低沸点部分上升得更高。每种馏分本身仍是混合物。

**空气分离：** 液化的空气在极低温度下于塔中精馏，从而得到氮气（沸点约 −196 °C）、氧气（约 −183 °C）和氩气。

**注意：** 苯是致癌物。所以你只在虚拟实验室里使用它。

下一课仍然研究混合物，但不涉及沸腾：**渗透与渗透压**。`,
    en: `**Refinery:** crude oil is a mixture of a great many hydrocarbons. Tall columns separate it into fractions with different boiling ranges, for example petrol, kerosene and diesel. The lower-boiling parts rise further up. Each fraction is itself still a mixture.

**Air separation:** liquefied air is distilled in columns at very low temperatures. This yields nitrogen (boiling temperature about −196 °C), oxygen (about −183 °C) and argon.

**Caution:** benzene causes cancer. That is why you use it only in the virtual lab.

The next lesson is about mixtures again, but without boiling: **Osmosis and osmotic pressure**.`
  },
  quiz: [
    {
      q: { de: 'Eine Benzol-Toluol-Lösung mit 20 % Benzol siedet bei 1,013 bar. Wie groß ist der Benzolanteil im Dampf, der zuerst entsteht?', zh: '含苯 20 % 的苯—甲苯溶液在 1.013 bar 下沸腾。最先产生的蒸气中苯的含量是多少？', en: 'A benzene–toluene solution with 20 % benzene boils at 1.013 bar. What is the benzene share in the first vapour formed?' },
      options: [
        { de: 'etwa 38 %', zh: '约 38 %', en: 'about 38 %' },
        { de: '20 %', zh: '20 %', en: '20 %' },
        { de: 'etwa 90 %', zh: '约 90 %', en: 'about 90 %' },
        { de: 'etwa 10 %', zh: '约 10 %', en: 'about 10 %' }
      ],
      answer: 0,
      explain: { de: 'Waagerecht von der Siedekurve zur Taukurve: y ≈ 37,6 %. Der Dampf ist angereichert, aber eine einzige Stufe reicht nicht für 90 %.', zh: '从沸点线水平走到露点线：y ≈ 37.6 %。蒸气中苯富集了，但一级远远达不到 90 %。', en: 'Go horizontally from the boiling curve to the dew curve: y ≈ 37.6 %. The vapour is enriched, but a single stage does not give 90 %.' }
    },
    {
      q: { de: 'Wie viele theoretische Stufen braucht man im Modell des Experiments mindestens, um von 10 % auf mindestens 90 % Benzol zu kommen?', zh: '按实验的模型，从 10 % 苯得到至少 90 % 的苯，最少需要多少级理论塔板？', en: 'In the model of the experiment, how many theoretical stages are needed at least to get from 10 % to at least 90 % benzene?' },
      options: [
        { de: '5', zh: '5', en: '5' },
        { de: '4', zh: '4', en: '4' },
        { de: '3', zh: '3', en: '3' },
        { de: '2', zh: '2', en: '2' }
      ],
      answer: 0,
      explain: { de: 'Nach 4 Stufen sind es 79,8 %, nach 5 Stufen 91,0 %.', zh: '4 级后是 79.8 %，5 级后是 91.0 %。', en: 'After 4 stages it is 79.8 %, after 5 stages 91.0 %.' }
    },
    {
      q: { de: 'Drei ideale Gemische enthalten je 50 % eines Stoffs mit 80 °C Siedetemperatur. Mit welchem Partner braucht man die wenigsten theoretischen Böden, um dieselbe Reinheit zu erreichen?', zh: '三种理想混合物中都含 50 % 沸点为 80 °C 的物质。要达到相同的纯度，与哪种组分混合时所需的理论塔板最少？', en: 'Three ideal mixtures each contain 50 % of a substance boiling at 80 °C. With which partner are the fewest theoretical plates needed to reach the same purity?' },
      options: [
        { de: 'ein Stoff, der bei 140 °C siedet', zh: '沸点 140 °C 的物质', en: 'a substance boiling at 140 °C' },
        { de: 'ein Stoff, der bei 110 °C siedet', zh: '沸点 110 °C 的物质', en: 'a substance boiling at 110 °C' },
        { de: 'ein Stoff, der bei 85 °C siedet', zh: '沸点 85 °C 的物质', en: 'a substance boiling at 85 °C' }
      ],
      answer: 0,
      explain: { de: 'Je weiter die Siedetemperaturen auseinanderliegen, desto stärker unterscheidet sich der Dampf von der Flüssigkeit und desto größer sind die Stufen der Treppe.', zh: '两者沸点相差越大，蒸气与液体的组成差别越大，阶梯的每一级就越宽。', en: 'The further apart the boiling temperatures, the more the vapour differs from the liquid and the bigger the steps of the staircase.' }
    }
  ],
  ledger: [
    { v: 51, calc: () => 0.3 * 10 ** (6.90565 - 1211.033 / (220.79 + 98.4565)) / 760 * 100, approx: true, note: 'y at x = 0.3, rounded' },
    { v: 38, calc: () => 0.2 * 10 ** (6.90565 - 1211.033 / (220.79 + 102.1032)) / 760 * 100, approx: true, note: 'quiz 1: y at x = 0.2, rounded' },
    { v: 80.1, calc: () => 1211.033 / (6.90565 - Math.log10(760)) - 220.79, note: 'boiling temperature benzene' },
    { v: 110.6, calc: () => 1344.8 / (6.95464 - Math.log10(760)) - 219.482, note: 'boiling temperature toluene' },
    { v: 91.8, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 1; i++) x = x * P(B, bT(x)) / 760; return bT(x); })(), note: 'T, x0 = 0.3, n = 1' },
    { v: 72.3, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 2; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.3, n = 2' },
    { v: 86.2, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 2; i++) x = x * P(B, bT(x)) / 760; return bT(x); })(), note: 'T, x0 = 0.3, n = 2' },
    { v: 86.9, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 3; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.3, n = 3' },
    { v: 82.8, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 3; i++) x = x * P(B, bT(x)) / 760; return bT(x); })(), note: 'T, x0 = 0.3, n = 3' },
    { v: 94.5, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 4; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.3, n = 4' },
    { v: 81.2, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 4; i++) x = x * P(B, bT(x)) / 760; return bT(x); })(), note: 'T, x0 = 0.3, n = 4' },
    { v: 97.8, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 5; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.3, n = 5' },
    { v: 80.5, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 5; i++) x = x * P(B, bT(x)) / 760; return bT(x); })(), note: 'T, x0 = 0.3, n = 5' },
    { v: 99.1, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 6; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.3, n = 6' },
    { v: 80.3, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.3; for (let i = 0; i < 6; i++) x = x * P(B, bT(x)) / 760; return bT(x); })(), note: 'T, x0 = 0.3, n = 6' },
    { v: 20.9, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.1; for (let i = 0; i < 1; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.1, n = 1' },
    { v: 39.0, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.1; for (let i = 0; i < 2; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.1, n = 2' },
    { v: 61.1, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.1; for (let i = 0; i < 3; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.1, n = 3' },
    { v: 79.8, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.1; for (let i = 0; i < 4; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.1, n = 4' },
    { v: 91.0, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.1; for (let i = 0; i < 5; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.1, n = 5' },
    { v: 96.3, calc: () => (() => { const P = (k, t) => 10 ** (k[0] - k[1] / (k[2] + t)), B = [6.90565, 1211.033, 220.79], T = [6.95464, 1344.8, 219.482]; const bT = x => { let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (x * P(B, m) + (1 - x) * P(T, m) > 760) h = m; else l = m; } return l; }; let x = 0.1; for (let i = 0; i < 6; i++) x = x * P(B, bT(x)) / 760; return x * 100; })(), note: 'x0 = 0.1, n = 6' },
    { v: 0.3, calc: () => 30 / 100, note: 'x0 as fraction' },
    { v: 0.7, calc: () => 1 - 0.3, note: 'toluene fraction' },
    { v: 98.5, calc: () => { const P = (A, B, C, t) => 10 ** (A - B / (C + t)); let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (0.3 * P(6.90565, 1211.033, 220.79, m) + 0.7 * P(6.95464, 1344.8, 219.482, m) > 760) h = m; else l = m; } return l; }, note: 'bubble point x = 0.3' },
    { v: 51.1, calc: () => 0.3 * 10 ** (6.90565 - 1211.033 / (220.79 + 98.4565)) / 760 * 100, note: 'x after 1 stage' },
    { v: 1.73, calc: () => 10 ** (6.90565 - 1211.033 / (220.79 + 98.4565)) / 750.062, note: 'p* benzene at 98.5 °C in bar' },
    { v: 0.71, calc: () => 10 ** (6.95464 - 1344.8 / (219.482 + 98.4565)) / 750.062, note: 'p* toluene at 98.5 °C in bar' },
    { v: 0.52, calc: () => 0.3 * 1.73, note: 'partial pressure benzene' },
    { v: 0.50, calc: () => 0.7 * 0.71, note: 'partial pressure toluene' },
    { v: 1.02, calc: () => 0.52 + 0.50, note: 'sum of rounded partial pressures' },
    { v: 0.51, calc: () => 0.52 / 1.013, note: 'y' },
    { v: 2.3, calc: () => 10 ** (6.90565 - 1211.033 / (220.79 + 110.6) - 6.95464 + 1344.8 / (219.482 + 110.6)), approx: true, note: 'alpha at 110.6 °C' },
    { v: 2.6, calc: () => 10 ** (6.90565 - 1211.033 / (220.79 + 80.1) - 6.95464 + 1344.8 / (219.482 + 80.1)), approx: true, note: 'alpha at 80.1 °C' },
    { v: 101.5, calc: () => 0.3 * 80.1 + 0.7 * 110.6, note: 'linear average' },
    { v: 49, calc: () => 100 - 51, note: 'toluene in vapour' },
    { v: 0.5, calc: () => 95 - 94.5, note: 'missing after 4 stages' },
    { v: 37.6, calc: () => { const P = (A, B, C, t) => 10 ** (A - B / (C + t)); let l = 70, h = 120; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; if (0.2 * P(6.90565, 1211.033, 220.79, m) + 0.8 * P(6.95464, 1344.8, 219.482, m) > 760) h = m; else l = m; } return 0.2 * P(6.90565, 1211.033, 220.79, l) / 760 * 100; }, note: 'quiz 1: y for x = 0.2' }
  ]
});
