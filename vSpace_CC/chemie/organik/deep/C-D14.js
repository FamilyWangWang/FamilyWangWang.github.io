/* C-D14 · Wissen: Enzyme: Biokatalysatoren / 酶：生物催化剂 / Enzymes: biological catalysts */
Lab.deep({
  id: 'C-D14',
  lead: {
    de: 'Enzyme sind [[protein|Proteine]], die als [[katalysator|Katalysatoren]] Reaktionen in Lebewesen enorm beschleunigen. Ihr Substrat muss an das **aktive Zentrum** binden. Weil es davon nur begrenzt viele gibt, kann ein Enzym gesättigt werden, und ähnliche Moleküle können es dort hemmen.',
    zh: '酶是起[[katalysator]]作用的[[protein]]，能大大加快生物体内的反应。底物必须结合到**活性中心**上。活性中心的数目有限，所以酶会饱和；与底物相似的分子还能占据它，使酶受到抑制。',
    en: 'Enzymes are [[protein|proteins]] that act as [[katalysator|catalysts]] and speed up reactions in living things enormously. Their substrate has to bind at the **active site**. Because there is only a limited number of these sites, an enzyme can become saturated, and similar molecules can inhibit it there.'
  },
  seen: {
    de: `Im Labor siehst du drei Enzyme mit einer keilförmigen Vertiefung. Orange Keile sind Substratmoleküle. Passt ein Keil in die Vertiefung, wird er umgesetzt, und zwei gelbe Produktteilchen werden frei. Zu Beginn war [S] = 4 mmol/L, und die Anzeige nannte v = 67 % von v_max. Als du ein **anders geformtes** Substrat angeboten hast (violette Würfel), passte nichts: v = 0.

Dann hast du die Substratkonzentration erhöht. Der gelbe Punkt lief die Kurve hinauf: erst steil, dann immer flacher. Ab 18 mmol/L waren 90 % des Höchstwerts erreicht. Bei jeder Einstellung zeigt der gelbe Punkt auf der Kurve, wo du gerade bist. Ein senkrechter gestrichelter Strich markiert K_M: Dort ist genau die Hälfte von v_max erreicht. Zum Schluss hast du den **kompetitiven Hemmstoff** zugegeben: Eine rote Kurve erschien, K_M sprang von 2 mmol/L auf 6 mmol/L, und manchmal saß ein rotes Molekül in einer Vertiefung. So sehen die Werte des Modells aus:

<table><tr><th>[S] in mmol/L</th><th>v ohne Hemmstoff</th><th>v mit Hemmstoff</th></tr><tr><td>2</td><td>50 %</td><td>25 %</td></tr><tr><td>4</td><td>67 %</td><td>40 %</td></tr><tr><td>10</td><td>83 %</td><td>63 %</td></tr><tr><td>18</td><td>90 %</td><td>75 %</td></tr><tr><td>40</td><td>95 %</td><td>87 %</td></tr></table>

Alle Prozentwerte beziehen sich auf v_max und sind in der Anzeige gerundet.`,
    zh: `实验室里有三个酶分子，每个都有一个楔形凹陷。橙色的楔形是底物分子。楔形进入凹陷后就被转化，放出两个黄色的产物粒子。开始时 [S] = 4 mmol/L，读数为 v = v_max 的 67%。当你换成**形状不同的**底物（紫色立方体）时，什么都进不去：v = 0。

接着你提高了底物浓度。黄点沿着曲线向上移动：起初很陡，后来越来越平。从 18 mmol/L 起达到了最大值的 90%。无论怎样设置，这个黄点都指示你当前所在的位置。一条竖直虚线标出 K_M：那里恰好达到 v_max 的一半。最后你加入了**竞争性抑制剂**：出现一条红色曲线，K_M 从 2 mmol/L 跳到 6 mmol/L，有时还能看到一个红色分子占在凹陷里。模型给出的数值如下：

<table><tr><th>[S] / (mmol/L)</th><th>无抑制剂时的 v</th><th>有抑制剂时的 v</th></tr><tr><td>2</td><td>50%</td><td>25%</td></tr><tr><td>4</td><td>67%</td><td>40%</td></tr><tr><td>10</td><td>83%</td><td>63%</td></tr><tr><td>18</td><td>90%</td><td>75%</td></tr><tr><td>40</td><td>95%</td><td>87%</td></tr></table>

所有百分数都是相对于 v_max 的，读数中已取整。`,
    en: `In the lab you see three enzymes, each with a wedge-shaped pocket. Orange wedges are substrate molecules. When a wedge fits into the pocket it is converted, and two yellow product particles are released. At the start [S] = 4 mmol/L, and the readout said v = 67 % of v_max. When you offered a substrate with a **different shape** (violet cubes), nothing fitted: v = 0.

Then you raised the substrate concentration. The yellow dot climbed the curve: steeply at first, then more and more gently. For every setting the yellow dot on the curve shows where you are. A vertical dashed line marks K_M: there exactly half of v_max is reached. From 18 mmol/L on, 90 % of the maximum was reached. Finally you added the **competitive inhibitor**: a red curve appeared, K_M jumped from 2 mmol/L to 6 mmol/L, and sometimes a red molecule sat in a pocket. These are the values of the model:

<table><tr><th>[S] in mmol/L</th><th>v without inhibitor</th><th>v with inhibitor</th></tr><tr><td>2</td><td>50 %</td><td>25 %</td></tr><tr><td>4</td><td>67 %</td><td>40 %</td></tr><tr><td>10</td><td>83 %</td><td>63 %</td></tr><tr><td>18</td><td>90 %</td><td>75 %</td></tr><tr><td>40</td><td>95 %</td><td>87 %</td></tr></table>

All percentages refer to v_max and are rounded in the readout.`
  },
  why: {
    de: `**Katalyse.** Ein Enzym senkt die [[aktivierungsenergie|Aktivierungsenergie]] einer Reaktion. Das Substrat bindet im aktiven Zentrum, es entsteht der **Enzym-Substrat-Komplex**. Dort werden bestimmte Bindungen gelockert, und die Reaktionspartner liegen günstig zueinander. Nach der Reaktion lösen sich die Produkte, und das Enzym ist unverändert wieder frei. An der Lage des chemischen Gleichgewichts ändert es nichts: Hin- und Rückreaktion werden gleichermaßen beschleunigt.

**Spezifität.** Das aktive Zentrum wird von wenigen [[aminosaeure|Aminosäuren]] gebildet, die durch die Faltung der Kette zusammenkommen. Form, Ladungen und [[wasserstoffbruecke|Wasserstoffbrücken]] müssen zum Substrat passen. Man unterscheidet die **Substratspezifität** (welcher Stoff gebunden wird) und die **Wirkungsspezifität** (welche Reaktion mit ihm abläuft).

**Sättigung.** Stell dir Kassen in einem Supermarkt vor. Kommen wenig Kunden, bringt jeder zusätzliche Kunde mehr Umsatz pro Minute. Stehen an jeder Kasse Schlangen, hilft ein weiterer Kunde nicht mehr: Die Kassen arbeiten schon fast ununterbrochen. Genauso begrenzt bei hoher Substratkonzentration die Zahl der Enzymmoleküle und ihr Arbeitstempo die Geschwindigkeit.

**Kompetitive Hemmung.** Der Hemmstoff ähnelt dem Substrat und besetzt vorübergehend das aktive Zentrum. Er löst sich wieder. Je mehr Substrat im Verhältnis zum Hemmstoff da ist, desto häufiger gewinnt das Substrat den freien Platz. Darum bleibt v_max gleich, man braucht aber mehr Substrat, um die Hälfte davon zu erreichen.

**Gestalt.** Schwache Bindungen halten das Protein gefaltet. Starke Hitze oder ein ungeeigneter [[ph_wert|pH-Wert]] stören sie, das aktive Zentrum verformt sich. Das Labor zeigt Temperatur und pH nicht; es zeigt nur, wie wichtig die passende Form ist.`,
    zh: `**催化。**酶能降低反应的[[aktivierungsenergie]]。底物结合到活性中心上，形成**酶—底物复合物**。在那里，某些化学键被削弱，反应物之间的相对位置也很有利。反应之后产物脱离，酶保持原样，重新空出来。酶不改变化学平衡的位置：正反应和逆反应被同样程度地加快。

**专一性。**活性中心由少数几个[[aminosaeure]]组成，它们因肽链折叠而聚到一起。形状、电荷和[[wasserstoffbruecke]]都必须与底物匹配。要区分**底物专一性**（结合哪种物质）和**作用专一性**（让它发生哪种反应）。

**饱和。**想象超市的收银台。顾客少时，每多来一位顾客，每分钟的营业额就增加。如果每个收银台都排着队，再来一位顾客也没有用：收银台几乎已经在不停地工作。同样，底物浓度高时，限制速率的是酶分子的数目和它们的工作快慢。

**竞争性抑制。**抑制剂与底物相似，会暂时占据活性中心，之后又脱离。底物相对于抑制剂越多，底物抢到空位的次数就越多。所以 v_max 不变，但要达到它的一半需要更多底物。

**空间结构。**弱相互作用维持着蛋白质的折叠。高温或不合适的[[ph_wert]]会破坏它们，使活性中心变形。本实验室不展示温度和 pH，只展示形状匹配有多重要。`,
    en: `**Catalysis.** An enzyme lowers the [[aktivierungsenergie|activation energy]] of a reaction. The substrate binds in the active site, forming the **enzyme–substrate complex**. There certain bonds are weakened, and the reacting partners are held in a favourable position. After the reaction the products leave, and the enzyme is free again, unchanged. It does not shift the position of the chemical equilibrium: forward and reverse reactions are speeded up equally.

**Specificity.** The active site is formed by a few [[aminosaeure|amino acids]] that are brought together by the folding of the chain. Shape, charges and [[wasserstoffbruecke|hydrogen bonds]] have to match the substrate. We distinguish **substrate specificity** (which substance is bound) and **reaction specificity** (which reaction it undergoes).

**Saturation.** Think of the tills in a supermarket. With few customers, each extra customer means more sales per minute. When there is a queue at every till, one more customer no longer helps: the tills are already working almost without a break. In the same way, at high substrate concentration the number of enzyme molecules and their working speed limit the rate.

**Competitive inhibition.** The inhibitor resembles the substrate and occupies the active site for a while. Then it leaves again. The more substrate there is compared with inhibitor, the more often the substrate wins the free place. So v_max stays the same, but more substrate is needed to reach half of it.

**Shape.** Weak bonds keep the protein folded. Strong heat or an unsuitable [[ph_wert|pH]] disturbs them, and the active site is deformed. The lab does not show temperature or pH; it only shows how important the matching shape is.`
  },
  formula: {
    intro: {
      de: 'Die Kurve im Labor folgt der **Michaelis-Menten-Gleichung**. Sie beschreibt die Anfangsgeschwindigkeit bei fester Enzymmenge und viel mehr Substrat als Enzym.',
      zh: '实验室里的曲线符合**米氏方程**。它描述酶量固定、底物远多于酶时的初始反应速率。',
      en: 'The curve in the lab follows the **Michaelis–Menten equation**. It describes the initial rate for a fixed amount of enzyme and far more substrate than enzyme.'
    },
    eq: 'v = v_max · [S] / (K_M + [S])',
    read: {
      de: 'v ist gleich v_max mal Substratkonzentration, geteilt durch die Summe aus Michaelis-Konstante und Substratkonzentration.',
      zh: 'v 等于 v_max 乘以底物浓度，再除以米氏常数与底物浓度之和。',
      en: 'v equals v_max times the substrate concentration, divided by the sum of the Michaelis constant and the substrate concentration.'
    },
    symbols: [
      ['v', { de: 'Reaktionsgeschwindigkeit (im Labor in % von v_max)', zh: '反应速率（实验室中以 v_max 的百分数表示）', en: 'rate of reaction (in the lab in % of v_max)' }],
      ['v_max', { de: 'Höchstgeschwindigkeit bei vollständiger Sättigung', zh: '完全饱和时的最大速率', en: 'maximum rate at complete saturation' }],
      ['[S]', { de: 'Substratkonzentration in mmol/L', zh: '底物浓度，单位 mmol/L', en: 'substrate concentration in mmol/L' }],
      ['K_M', { de: 'Michaelis-Konstante in mmol/L, die Konzentration bei halber Höchstgeschwindigkeit', zh: '米氏常数，单位 mmol/L，即达到最大速率一半时的浓度', en: 'Michaelis constant in mmol/L, the concentration at half the maximum rate' }]
    ],
    example: {
      de: `Ohne Hemmstoff, K_M = 2 mmol/L, [S] = 10 mmol/L:

v/v_max = 10 / (2 + 10) = 10 / 12, also etwa 83 %.

Welche Konzentration braucht man für 90 %? Aus [S] / (K_M + [S]) = 0,9 folgt [S] = 0,9 · K_M + 0,9 · [S], also 0,1 · [S] = 0,9 · K_M und damit [S] = 9 · K_M = 18 mmol/L. Mit Hemmstoff (K_M = 6 mmol/L) wären es 9 · 6 mmol/L = 54 mmol/L. Der Regler reicht nur bis 40 mmol/L, dort sind es 87 %.`,
      zh: `无抑制剂，K_M = 2 mmol/L，[S] = 10 mmol/L：

v/v_max = 10 / (2 + 10) = 10 / 12，约为 83%。

达到 90% 需要多大浓度？由 [S] / (K_M + [S]) = 0.9 得 [S] = 0.9 · K_M + 0.9 · [S]，即 0.1 · [S] = 0.9 · K_M，所以 [S] = 9 · K_M = 18 mmol/L。有抑制剂时（K_M = 6 mmol/L）则需要 9 · 6 mmol/L = 54 mmol/L。滑块最大只到 40 mmol/L，此时为 87%。`,
      en: `Without inhibitor, K_M = 2 mmol/L, [S] = 10 mmol/L:

v/v_max = 10 / (2 + 10) = 10 / 12, so about 83 %.

What concentration is needed for 90 %? From [S] / (K_M + [S]) = 0.9 it follows that [S] = 0.9 · K_M + 0.9 · [S], so 0.1 · [S] = 0.9 · K_M and therefore [S] = 9 · K_M = 18 mmol/L. With inhibitor (K_M = 6 mmol/L) it would be 9 · 6 mmol/L = 54 mmol/L. The slider only goes up to 40 mmol/L, where the value is 87 %.`
    },
    deeper: {
      de: 'Im einfachen Modell E + S ⇌ ES → E + P gibt der Bruch [S] / (K_M + [S]) den Anteil der Enzymmoleküle an, die gerade als Komplex ES vorliegen. Bei kompetitiver Hemmung wird K_M mit dem Faktor (1 + [I]/K_I) multipliziert; [I] ist die Konzentration des Hemmstoffs, K_I die Dissoziationskonstante des Enzym-Hemmstoff-Komplexes. Im Labor wird K_M 3-mal so groß, also ist [I]/K_I = 2.',
      zh: '在简单模型 E + S ⇌ ES → E + P 中，分式 [S] / (K_M + [S]) 表示此刻以复合物 ES 形式存在的酶分子所占的比例。竞争性抑制时，K_M 要乘以因子 (1 + [I]/K_I)；[I] 是抑制剂浓度，K_I 是酶—抑制剂复合物的解离常数。实验室中 K_M 变为原来的 3 倍，所以 [I]/K_I = 2。',
      en: 'In the simple model E + S ⇌ ES → E + P, the fraction [S] / (K_M + [S]) gives the share of enzyme molecules that are present as the complex ES at that moment. In competitive inhibition K_M is multiplied by the factor (1 + [I]/K_I); [I] is the inhibitor concentration and K_I the dissociation constant of the enzyme–inhibitor complex. In the lab K_M becomes 3 times as large, so [I]/K_I = 2.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Enzym wird bei der Reaktion verbraucht.“', zh: '“酶在反应中会被消耗掉。”', en: '"An enzyme is used up in the reaction."' },
      fix: { de: 'Es ist ein Katalysator: Nach dem Ablösen der Produkte ist es wieder frei und setzt das nächste Molekül um. Deshalb genügen sehr kleine Mengen.', zh: '酶是催化剂：产物脱离后它又空出来，继续转化下一个分子。所以很少的量就够了。', en: 'It is a catalyst: once the products have left, it is free again and converts the next molecule. That is why very small amounts are enough.' }
    },
    {
      claim: { de: '„Schloss und Schlüssel sind völlig starr.“', zh: '“锁和钥匙是完全刚性的。”', en: '"Lock and key are completely rigid."' },
      fix: { de: 'Das ist nur das Modell. Viele Enzyme ändern beim Binden ihre Form ein wenig und schmiegen sich an das Substrat an (**induzierte Passform**).', zh: '这只是模型。许多酶在结合底物时形状会略有改变，贴合到底物上（**诱导契合**）。', en: 'That is only the model. Many enzymes change their shape slightly on binding and mould themselves around the substrate (**induced fit**).' }
    },
    {
      claim: { de: '„Mehr Substrat macht die Reaktion immer proportional schneller.“', zh: '“底物越多，反应总是成正比地加快。”', en: '"More substrate always makes the reaction proportionally faster."' },
      fix: { de: 'Nur bei [S] viel kleiner als K_M gilt das näherungsweise. Bei hoher Konzentration sind die aktiven Zentren fast ständig besetzt, und v nähert sich v_max.', zh: '只有当 [S] 远小于 K_M 时才近似成立。浓度高时活性中心几乎一直被占据，v 趋近于 v_max。', en: 'That holds only approximately when [S] is much smaller than K_M. At high concentration the active sites are occupied almost all the time, and v approaches v_max.' }
    },
    {
      claim: { de: '„Ein Hemmstoff zerstört das Enzym immer.“', zh: '“抑制剂总是会破坏酶。”', en: '"An inhibitor always destroys the enzyme."' },
      fix: { de: 'Ein kompetitiver Hemmstoff wie im Labor bindet nur vorübergehend. Viel Substrat drängt ihn zurück. Schwermetall-Ionen dagegen können ein Enzym dauerhaft schädigen.', zh: '像实验室里那样的竞争性抑制剂只是暂时结合，大量底物可以把它挤下去。而重金属离子可能使酶永久受损。', en: 'A competitive inhibitor like the one in the lab binds only for a while. A lot of substrate pushes it back. Heavy-metal ions, by contrast, can damage an enzyme permanently.' }
    }
  ],
  life: {
    de: `Die Amylase in deinem Speichel beginnt schon im Mund, Stärke zu spalten: Brot schmeckt nach langem Kauen leicht süß. Wer das Enzym Lactase kaum bildet, verträgt Milchzucker schlecht; Lactase-Tabletten können helfen. Viele Waschmittel enthalten Enzyme, die Eiweiß- oder Fettflecken schon bei niedrigen Temperaturen abbauen.

In der Medizin nutzt man die kompetitive Hemmung: Bei einer Methanolvergiftung kann Ethanol gegeben werden. Es konkurriert mit Methanol um das Enzym Alkoholdehydrogenase, sodass das giftige Abbauprodukt viel langsamer entsteht.

Proteine sind nicht die einzigen wichtigen Riesenmoleküle der Zelle. Wie der Bauplan für die Enzyme gespeichert ist, erfährst du in der nächsten Lektion „Die DNA-Doppelhelix“.`,
    zh: `唾液中的淀粉酶在嘴里就开始分解淀粉：面包嚼久了会有点甜味。体内乳糖酶很少的人不容易消化乳糖，乳糖酶片可以帮忙。许多洗衣粉含有酶，在较低温度下就能分解蛋白质污渍或油脂污渍。

医学上会利用竞争性抑制：甲醇中毒时可以给予乙醇。它与甲醇争夺醇脱氢酶，使有毒的代谢产物生成得慢得多。

蛋白质并不是细胞里唯一重要的大分子。酶的“设计图”是怎样储存的，下一课“DNA 双螺旋”会告诉你。`,
    en: `The amylase in your saliva starts splitting starch in your mouth: bread tastes slightly sweet after long chewing. People who make very little of the enzyme lactase have trouble with milk sugar; lactase tablets can help. Many detergents contain enzymes that break down protein or fat stains even at low temperatures.

Medicine makes use of competitive inhibition: in methanol poisoning, ethanol can be given. It competes with methanol for the enzyme alcohol dehydrogenase, so that the poisonous breakdown product forms much more slowly.

Proteins are not the only important giant molecules in the cell. How the building plan for enzymes is stored you will learn in the next lesson, "The DNA double helix".`
  },
  quiz: [
    {
      q: { de: 'Ein Enzym folgt der Michaelis-Menten-Gleichung mit K_M = 2 mmol/L. Kein Hemmstoff. Wie schnell arbeitet es bei [S] = 6 mmol/L?', zh: '某酶符合米氏方程，K_M = 2 mmol/L，无抑制剂。[S] = 6 mmol/L 时速率是多少？', en: 'An enzyme follows the Michaelis–Menten equation with K_M = 2 mmol/L. No inhibitor. How fast does it work at [S] = 6 mmol/L?' },
      options: [
        { de: '75 % von v_max', zh: 'v_max 的 75%', en: '75 % of v_max' },
        { de: '50 % von v_max', zh: 'v_max 的 50%', en: '50 % of v_max' },
        { de: '100 % von v_max', zh: 'v_max 的 100%', en: '100 % of v_max' }
      ],
      answer: 0,
      explain: { de: 'v/v_max = 6 / (2 + 6) = 6/8, also 75 %.', zh: 'v/v_max = 6 / (2 + 6) = 6/8，即 75%。', en: 'v/v_max = 6 / (2 + 6) = 6/8, that is 75 %.' }
    },
    {
      q: { de: 'Ein Enzym folgt der Michaelis-Menten-Gleichung. Mit kompetitivem Hemmstoff ist K_M = 6 mmol/L. Welche Substratkonzentration braucht man für 75 % von v_max?', zh: '某酶符合米氏方程，加入竞争性抑制剂后 K_M = 6 mmol/L。要达到 v_max 的 75%，底物浓度需要多大？', en: 'An enzyme follows the Michaelis–Menten equation. With a competitive inhibitor K_M = 6 mmol/L. What substrate concentration is needed for 75 % of v_max?' },
      options: [
        { de: '18 mmol/L', zh: '18 mmol/L', en: '18 mmol/L' },
        { de: '6 mmol/L', zh: '6 mmol/L', en: '6 mmol/L' },
        { de: '54 mmol/L', zh: '54 mmol/L', en: '54 mmol/L' }
      ],
      answer: 0,
      explain: { de: 'Aus [S] / (6 + [S]) = 0,75 folgt [S] = 3 · K_M = 18 mmol/L.', zh: '由 [S] / (6 + [S]) = 0.75 得 [S] = 3 · K_M = 18 mmol/L。', en: 'From [S] / (6 + [S]) = 0.75 it follows that [S] = 3 · K_M = 18 mmol/L.' }
    },
    {
      q: { de: 'Man verdoppelt die Enzymmenge. Temperatur und pH bleiben gleich, es gibt viel mehr Substrat als Enzym und keinen Hemmstoff. Was folgt im Michaelis-Menten-Modell?', zh: '把酶量加倍。温度和 pH 不变，底物远多于酶，且没有抑制剂。按米氏模型会怎样？', en: 'The amount of enzyme is doubled. Temperature and pH stay the same, there is far more substrate than enzyme and no inhibitor. What follows in the Michaelis–Menten model?' },
      options: [
        { de: 'v_max verdoppelt sich, K_M bleibt gleich.', zh: 'v_max 加倍，K_M 不变。', en: 'v_max doubles, K_M stays the same.' },
        { de: 'v_max bleibt gleich, K_M halbiert sich.', zh: 'v_max 不变，K_M 减半。', en: 'v_max stays the same, K_M is halved.' },
        { de: 'v_max und K_M verdoppeln sich beide.', zh: 'v_max 和 K_M 都加倍。', en: 'v_max and K_M both double.' }
      ],
      answer: 0,
      explain: { de: 'Doppelt so viele aktive Zentren setzen bei Sättigung doppelt so viel um. K_M ist eine Eigenschaft des Enzyms und seines Substrats und hängt nicht von der Enzymmenge ab.', zh: '活性中心多一倍，饱和时转化量也多一倍。K_M 是酶和它的底物的特性，与酶量无关。', en: 'Twice as many active sites convert twice as much at saturation. K_M is a property of the enzyme and its substrate and does not depend on the amount of enzyme.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 4, note: 'start [S]' },
    { v: 100, calc: () => 100, note: 'maximum in %; quiz option' },
    { v: 67, calc: () => Math.round(100 * 4 / (2 + 4)), note: 'v at 4' },
    { v: 0, calc: () => 0, note: 'wrong substrate' },
    { v: 18, calc: () => 9 * 2, note: '[S] for 90 %' },
    { v: 90, calc: () => Math.round(100 * 18 / 20), note: 'v at 18' },
    { v: 2, calc: () => 2, note: 'K_M' },
    { v: 6, calc: () => 6, note: 'K_M inhibited' },
    { v: 50, calc: () => 100 * 2 / 4, note: 'v at 2' },
    { v: 25, calc: () => 100 * 2 / 8, note: 'v at 2 inh' },
    { v: 40, calc: () => 100 * 4 / 10, note: 'v at 4 inh; also slider max' },
    { v: 10, calc: () => 10, note: '[S]' },
    { v: 83, calc: () => Math.round(100 * 10 / 12), note: 'v at 10' },
    { v: 63, calc: () => Math.round(100 * 10 / 16), note: 'v at 10 inh' },
    { v: 75, calc: () => 100 * 18 / 24, note: 'v at 18 inh' },
    { v: 95, calc: () => Math.round(100 * 40 / 42), note: 'v at 40' },
    { v: 87, calc: () => Math.round(100 * 40 / 46), note: 'v at 40 inh' },
    { v: 12, calc: () => 2 + 10, note: 'denominator' },
    { v: 0.9, calc: () => 90 / 100, note: 'fraction' },
    { v: 0.1, calc: () => 1 - 0.9, note: '1 - 0.9' },
    { v: 9, calc: () => 0.9 / (1 - 0.9), note: 'factor' },
    { v: 54, calc: () => 9 * 6, note: '90 % with inhibitor' },
    { v: 3, calc: () => 6 / 2, note: 'K_M factor; 0.75/0.25' },
    { v: 8, calc: () => 2 + 6, note: 'quiz denominator' },
    { v: 0.75, calc: () => 75 / 100, note: 'quiz fraction' }
  ]
});
