/* Z-D07 · Wissen: Der Bleiakku / 铅酸蓄电池 / The lead–acid battery */
Lab.deep({
  id: 'Z-D07',
  lead: {
    de: 'Der Bleiakku ist ein [[akkumulator|Akkumulator]]: Beim Entladen liefert eine [[redoxreaktion|Redoxreaktion]] Strom, beim Laden wird sie durch Strom wieder rückgängig gemacht. Weil dabei die Schwefelsäure verbraucht und neu gebildet wird, verrät ihre **[[dichte|Dichte]]** den Ladezustand.',
    zh: '铅酸电池是一种[[akkumulator]]：放电时，一个[[redoxreaktion]]提供电流；充电时，电流又让这个反应倒回去。由于硫酸在此过程中被消耗、又重新生成，它的**[[dichte]]**能反映充电状态。',
    en: 'The lead–acid battery is an [[akkumulator|accumulator]]: during discharge a [[redoxreaktion|redox reaction]] supplies current, during charging current reverses it. Because sulfuric acid is used up and formed again in the process, its **[[dichte|density]]** reveals the state of charge.'
  },
  seen: {
    de: `Im Labor stand eine Zelle: ein Glasgefäß mit verdünnter Schwefelsäure und zwei Platten, links der Minuspol aus Blei (Pb), rechts der Pluspol aus Bleidioxid (PbO₂). Oben war eine Lampe angeschlossen.

Zuerst hast du vorhergesagt, was beim Entladen mit der Säuredichte geschieht. Dann hast du den Regler „Ladezustand (%)“ bis auf 0 gezogen. Dabei wuchs auf **beiden** Platten eine weiße Schicht aus Bleisulfat (PbSO₄), die Dichte sank, und bei 0 % ging die Lampe aus.

Danach hast du auf „Ladegerät (laden)“ umgeschaltet und den Regler wieder auf 100 gestellt. Die weiße Schicht verschwand, die Dichte stieg wieder. Die Anzeige unter den Reglern nennt Dichte, Zellspannung und die Spannung einer Batterie aus 6 Zellen:

<table><tr><th>Ladezustand</th><th>Säuredichte (g/cm³)</th><th>Zellspannung (V)</th><th>6 Zellen (V)</th></tr><tr><td>100 %</td><td>1,28</td><td>2,12</td><td>12,7</td></tr><tr><td>70 %</td><td>1,23</td><td>2,07</td><td>12,4</td></tr><tr><td>50 %</td><td>1,19</td><td>2,03</td><td>12,2</td></tr><tr><td>0 %</td><td>1,10</td><td>1,94</td><td>11,6</td></tr></table>

Im Diagramm „Zellspannung und Ladezustand“ liegt der rote Punkt auf einer Geraden. Das Labor ist ein Modell: Den Ladezustand stellst du selbst am Regler ein, und die Spannung ist eine Faustregel für die **Ruhespannung**, also ohne Stromfluss. Unter Belastung, etwa mit leuchtender Lampe, ist die wirkliche Klemmenspannung kleiner, beim Laden größer.`,
    zh: `实验室里有一个单格电池：一个装着稀硫酸的玻璃槽和两块极板，左边是铅（Pb）做的负极，右边是二氧化铅（PbO₂）做的正极。上面接着一个灯泡。

你先预测了放电时酸的密度会怎样变化。然后你把滑块“充电状态（%）”一直拉到 0。这时**两块**极板上都长出一层白色的硫酸铅（PbSO₄），密度下降，到 0 % 时灯泡熄灭。

之后你切换到“充电器（充电）”，把滑块调回 100。白色层消失了，密度重新上升。滑块下方的读数给出密度、单格电压和 6 格电池的电压：

<table><tr><th>充电状态</th><th>酸密度（g/cm³）</th><th>单格电压（V）</th><th>6 格（V）</th></tr><tr><td>100 %</td><td>1.28</td><td>2.12</td><td>12.7</td></tr><tr><td>70 %</td><td>1.23</td><td>2.07</td><td>12.4</td></tr><tr><td>50 %</td><td>1.19</td><td>2.03</td><td>12.2</td></tr><tr><td>0 %</td><td>1.10</td><td>1.94</td><td>11.6</td></tr></table>

在图“单格电压与充电状态”中，红点沿着一条直线移动。实验室是一个模型：充电状态由你用滑块直接设定，电压是**静置电压**（即没有电流时）的经验估算。带负载时，例如灯泡亮着时，实际的端电压较小；充电时则较大。`,
    en: `The lab showed one cell: a glass tank with dilute sulfuric acid and two plates, on the left the negative pole of lead (Pb), on the right the positive pole of lead dioxide (PbO₂). A lamp was connected on top.

First you predicted what happens to the acid density during discharge. Then you dragged the slider "State of charge (%)" down to 0. A white layer of lead sulfate (PbSO₄) grew on **both** plates, the density fell, and at 0 % the lamp went out.

After that you switched to "charger (charge)" and set the slider back to 100. The white layer vanished and the density rose again. The readout below the controls gives the density, the cell voltage and the voltage of a battery of 6 cells:

<table><tr><th>state of charge</th><th>acid density (g/cm³)</th><th>cell voltage (V)</th><th>6 cells (V)</th></tr><tr><td>100 %</td><td>1.28</td><td>2.12</td><td>12.7</td></tr><tr><td>70 %</td><td>1.23</td><td>2.07</td><td>12.4</td></tr><tr><td>50 %</td><td>1.19</td><td>2.03</td><td>12.2</td></tr><tr><td>0 %</td><td>1.10</td><td>1.94</td><td>11.6</td></tr></table>

In the diagram "Cell voltage and state of charge" the red dot moves along a straight line. The lab is a model: you set the state of charge yourself with the slider, and the voltage is a rule of thumb for the **open-circuit voltage**, that is with no current flowing. Under load, for example with the lamp lit, the real terminal voltage is lower, and during charging it is higher.`
  },
  why: {
    de: `Die Idee jeder Batterie: [[oxidation|Oxidation]] und [[reduktion|Reduktion]] laufen an getrennten Orten ab. Dann müssen die [[elektron_chem|Elektronen]] den Umweg durch den äußeren Draht nehmen, und dort können sie arbeiten.

**Minuspol, Entladen:** Blei gibt zwei Elektronen ab und wird zu Pb²⁺ (Oxidationszahl 0 → +II).

**Pluspol, Entladen:** Im Bleidioxid hat Blei die [[oxidationszahl|Oxidationszahl]] +IV. Es nimmt zwei Elektronen auf und wird ebenfalls zu Pb²⁺. Der Sauerstoff des Oxids verbindet sich mit H⁺ aus der Säure zu Wasser.

Pb²⁺ und SO₄²⁻ sind zusammen kaum löslich. Bleisulfat bleibt deshalb als fester Belag **auf den Platten** haften. Das ist der Trick des Akkus: Die Produkte sind noch genau dort, wo man sie beim Laden braucht.

Im Draht fließen die Elektronen vom Minus- zum Pluspol. In der Säure wandern keine Elektronen, sondern [[ion|Ionen]]. So ist der Stromkreis geschlossen.

Warum sinkt die Dichte? Für jeden Durchgang der Gesamtreaktion verschwinden zwei Teilchen H₂SO₄, und zwei Teilchen Wasser entstehen. Verdünnte Schwefelsäure ist umso dichter, je mehr Säure sie enthält. Weniger Säure und mehr Wasser bedeuten also eine kleinere Dichte.

Beim **Laden** zwingt eine äußere Spannungsquelle, die etwas mehr Spannung liefert als die Zelle, die Elektronen in die Gegenrichtung. Das ist eine [[elektrolyse|Elektrolyse]]: Aus Bleisulfat werden wieder Blei und Bleidioxid. Ein Vergleich: Entladen ist wie Wasser, das bergab fließt und ein Mühlrad treibt; Laden ist das Zurückpumpen nach oben.

Ist kaum noch Bleisulfat da, zersetzt der weitere Ladestrom Wasser zu Wasserstoff und Sauerstoff. Dieses Knallgas ist explosiv. Das Modell im Labor zeigt diese Gasbildung nicht.`,
    zh: `每个电池的思路都一样：[[oxidation]]和[[reduktion]]在分开的地方进行。这样[[elektron_chem]]就只能绕道外部导线，并在那里做功。

**负极，放电：**铅失去两个电子变成 Pb²⁺（氧化数 0 → +II）。

**正极，放电：**二氧化铅中铅的[[oxidationszahl]]是 +IV。它得到两个电子，同样变成 Pb²⁺。氧化物中的氧与酸中的 H⁺ 结合成水。

Pb²⁺ 和 SO₄²⁻ 结合后几乎不溶。因此硫酸铅以固体覆盖层的形式**留在极板上**。这正是蓄电池的妙处：产物还停在充电时需要它们的地方。

在导线中，电子从负极流向正极。在酸里移动的不是电子，而是[[ion]]。这样电路就闭合了。

密度为什么下降？总反应每进行一次，就有两个 H₂SO₄ 消失，同时生成两个水分子。稀硫酸含酸越多，密度越大。所以酸少了、水多了，密度就变小。

**充电**时，一个电压略高于电池的外部电源迫使电子反向流动。这是一种[[elektrolyse]]：硫酸铅又变回铅和二氧化铅。打个比方：放电像水往低处流、推动水车；充电就是把水重新抽回高处。

当硫酸铅所剩无几时，继续通入的充电电流会把水分解成氢气和氧气。这种爆鸣气会爆炸。实验室的模型没有显示这种气体。`,
    en: `The idea of every battery: [[oxidation|oxidation]] and [[reduktion|reduction]] happen in separate places. Then the [[elektron_chem|electrons]] have to take the detour through the external wire, and there they can do work.

**Negative pole, discharge:** lead gives up two electrons and becomes Pb²⁺ (oxidation number 0 → +II).

**Positive pole, discharge:** in lead dioxide, lead has the [[oxidationszahl|oxidation number]] +IV. It takes up two electrons and also becomes Pb²⁺. The oxygen of the oxide combines with H⁺ from the acid to form water.

Pb²⁺ and SO₄²⁻ together are hardly soluble. So lead sulfate stays as a solid coating **on the plates**. This is the trick of the accumulator: the products are still exactly where they are needed for charging.

In the wire the electrons flow from the negative to the positive pole. In the acid it is not electrons but [[ion|ions]] that move. This closes the circuit.

Why does the density fall? Each time the overall reaction happens, two particles of H₂SO₄ disappear and two water molecules are formed. Dilute sulfuric acid is denser the more acid it contains. So less acid and more water mean a lower density.

During **charging** an external source with a slightly higher voltage than the cell forces the electrons the opposite way. This is an [[elektrolyse|electrolysis]]: lead sulfate turns back into lead and lead dioxide. A comparison: discharging is like water flowing downhill and turning a mill wheel; charging is pumping it back up.

Once hardly any lead sulfate is left, further charging current splits water into hydrogen and oxygen. This mixture is explosive. The model in the lab does not show this gas.`
  },
  formula: {
    intro: {
      de: 'Die Gesamtreaktion gilt in beiden Richtungen (nach rechts: Entladen, nach links: Laden). Dazu kommen die beiden Modellgleichungen des Labors: Die Dichte ρ wächst gleichmäßig mit dem Ladezustand s, und die Ruhespannung U folgt einer Faustregel (nur Zahlenwerte einsetzen: ρ in g/cm³, U in V).',
      zh: '总反应可以双向进行（向右是放电，向左是充电）。另外还有实验室使用的两个模型公式：密度 ρ 随充电状态 s 均匀增大，静置电压 U 按经验规则估算（只代入数值：ρ 以 g/cm³ 为单位，U 以 V 为单位）。',
      en: 'The overall reaction holds in both directions (to the right: discharge, to the left: charge). In addition there are the two model equations of the lab: the density ρ grows evenly with the state of charge s, and the open-circuit voltage U follows a rule of thumb (insert numbers only: ρ in g/cm³, U in V).'
    },
    eq: {
      de: 'Pb + PbO₂ + 2 H₂SO₄ ⇌ 2 PbSO₄ + 2 H₂O    ρ = 1,10 + 0,18 · s    U ≈ ρ + 0,84    U_Batt = 6 · U',
      zh: 'Pb + PbO₂ + 2 H₂SO₄ ⇌ 2 PbSO₄ + 2 H₂O    ρ = 1.10 + 0.18 · s    U ≈ ρ + 0.84    U_电池组 = 6 · U',
      en: 'Pb + PbO₂ + 2 H₂SO₄ ⇌ 2 PbSO₄ + 2 H₂O    ρ = 1.10 + 0.18 · s    U ≈ ρ + 0.84    U_batt = 6 · U'
    },
    read: {
      de: 'Blei und Bleidioxid reagieren mit Schwefelsäure zu Bleisulfat und Wasser – und zurück. Die Ruhespannung einer Zelle in Volt ist ungefähr der Zahlenwert der Dichte plus 0,84.',
      zh: '铅和二氧化铅与硫酸反应生成硫酸铅和水——也能反过来。单格的静置电压（单位 V）约等于密度的数值加 0.84。',
      en: 'Lead and lead dioxide react with sulfuric acid to lead sulfate and water – and back. The open-circuit voltage of a cell in volts is roughly the numerical value of the density plus 0.84.'
    },
    symbols: [
      ['ρ', { de: 'Säuredichte in g/cm³', zh: '酸的密度，单位 g/cm³', en: 'acid density in g/cm³' }],
      ['s', { de: 'Ladezustand als Anteil von 0 (leer) bis 1 (voll)', zh: '充电状态，用 0（空）到 1（满）之间的比例表示', en: 'state of charge as a fraction from 0 (empty) to 1 (full)' }],
      ['U', { de: 'Ruhespannung einer Zelle in V', zh: '单格的静置电压，单位 V', en: 'open-circuit voltage of one cell in V' }]
    ],
    example: {
      de: 'Halb geladen ist s = 0,5: ρ = 1,10 + 0,18 · 0,5 = 1,19 g/cm³. Dann ist U ≈ 1,19 + 0,84 = 2,03 V. Sechs Zellen in Reihe ergeben 6 · 2,03 V ≈ 12,2 V.',
      zh: '充电一半时 s = 0.5：ρ = 1.10 + 0.18 · 0.5 = 1.19 g/cm³。于是 U ≈ 1.19 + 0.84 = 2.03 V。六格串联得 6 · 2.03 V ≈ 12.2 V。',
      en: 'Half charged means s = 0.5: ρ = 1.10 + 0.18 · 0.5 = 1.19 g/cm³. Then U ≈ 1.19 + 0.84 = 2.03 V. Six cells in series give 6 · 2.03 V ≈ 12.2 V.'
    },
    deeper: {
      de: `**Woher kommen die 2 V?** Die [[standardpotential|Standardpotentiale]] sind etwa +1,69 V für PbO₂/PbSO₄ und −0,36 V für PbSO₄/Pb. Die Differenz ist 1,69 V − (−0,36 V) = 2,05 V. Die wirkliche Spannung hängt nach Nernst von der Säurekonzentration ab: mehr Säure, höhere Spannung.

**Wie viel Säure verbraucht eine Autobatterie?** Entnimmt man 60 Ah, fließt die Ladung Q = 60 A · 3600 s = 216 000 C. Das sind n = Q / F = 216 000 C / 96 485 C/mol ≈ 2,24 mol Elektronen. Laut Gleichung gehört zu 2 mol Elektronen der Verbrauch von 2 mol H₂SO₄. Jede der 6 Zellen verbraucht also 2,24 mol Säure, rund 220 g, und bildet rund 40 g Wasser.`,
      zh: `**这 2 V 从何而来？**[[standardpotential]]约为：PbO₂/PbSO₄ 是 +1.69 V，PbSO₄/Pb 是 −0.36 V。两者之差为 1.69 V − (−0.36 V) = 2.05 V。根据能斯特方程，实际电压与酸的浓度有关：酸越多，电压越高。

**汽车电池消耗多少酸？**放出 60 Ah 时，通过的电荷为 Q = 60 A · 3600 s = 216 000 C。这相当于 n = Q / F = 216 000 C / 96 485 C/mol ≈ 2.24 mol 电子。按照方程式，每 2 mol 电子对应消耗 2 mol H₂SO₄。因此 6 格中的每一格都消耗 2.24 mol 酸，约 220 g，并生成约 40 g 水。`,
      en: `**Where do the 2 V come from?** The [[standardpotential|standard potentials]] are about +1.69 V for PbO₂/PbSO₄ and −0.36 V for PbSO₄/Pb. The difference is 1.69 V − (−0.36 V) = 2.05 V. According to Nernst, the real voltage depends on the acid concentration: more acid, higher voltage.

**How much acid does a car battery use up?** If you draw 60 Ah, the charge Q = 60 A · 3600 s = 216,000 C flows. That is n = Q / F = 216,000 C / 96,485 C/mol ≈ 2.24 mol of electrons. By the equation, 2 mol of electrons go with the use of 2 mol of H₂SO₄. So each of the 6 cells uses up 2.24 mol of acid, about 220 g, and forms about 40 g of water.`
    }
  },
  mistakes: [
    {
      claim: { de: '„In einem Akku ist Strom gespeichert wie Wasser in einem Kanister.“', zh: '“蓄电池里储存着电流，就像桶里装着水。”', en: '"An accumulator stores current like a can stores water."' },
      fix: { de: 'Gespeichert sind **Stoffe**, die freiwillig miteinander reagieren können, also chemische Energie. Beim Entladen fließen am einen Pol so viele Elektronen hinein, wie am anderen herauskommen. Die Batterie wird nicht leer an Elektronen, sondern an Ausgangsstoffen.', zh: '储存的是能够自发反应的**物质**，也就是化学能。放电时，从一极流出多少电子，另一极就流入多少。电池耗尽的不是电子，而是反应物。', en: 'What is stored are **substances** that can react on their own, that is chemical energy. During discharge, as many electrons flow into one pole as come out of the other. The battery does not run out of electrons but of reactants.' }
    },
    {
      claim: { de: '„Beim Entladen wird die Säuredichte kleiner, weil Wasser dazukommt – die Säure selbst bleibt gleich viel.“', zh: '“放电时密度变小只是因为加进了水——酸本身的量不变。”', en: '"The density falls during discharge only because water is added – the amount of acid stays the same."' },
      fix: { de: 'Beides geschieht: Wasser entsteht **und** Schwefelsäure wird verbraucht. Ihre Sulfat-Ionen stecken danach fest im Bleisulfat auf den Platten.', zh: '两件事同时发生：生成水，**并且**硫酸被消耗。硫酸根离子之后固定在极板上的硫酸铅里。', en: 'Both happen: water is formed **and** sulfuric acid is used up. Its sulfate ions are then locked in the lead sulfate on the plates.' }
    },
    {
      claim: { de: '„Der Minuspol ist immer die Anode.“', zh: '“负极永远是阳极。”', en: '"The negative pole is always the anode."' },
      fix: { de: 'Die [[anode|Anode]] ist die Elektrode, an der die Oxidation abläuft. Beim Entladen ist das die Bleiplatte (Minuspol). Beim Laden wird dort reduziert – dann ist sie die [[kathode|Kathode]]. Minus- und Pluspol bleiben dagegen dieselben.', zh: '[[anode]]是发生氧化反应的电极。放电时是铅板（负极）。充电时那里发生还原——这时它是[[kathode]]。而正负极本身保持不变。', en: 'The [[anode|anode]] is the electrode where oxidation takes place. During discharge that is the lead plate (negative pole). During charging reduction happens there – then it is the [[kathode|cathode]]. The negative and positive poles, however, stay the same.' }
    },
    {
      claim: { de: '„Man kann einen Bleiakku ruhig lange ganz leer stehen lassen.“', zh: '“铅酸电池放光电后长期搁置也没关系。”', en: '"A lead battery can safely be left completely flat for a long time."' },
      fix: { de: 'Das Bleisulfat bildet mit der Zeit grobe Kristalle, die sich beim Laden nur noch schwer umwandeln (Sulfatierung). Der Akku verliert Kapazität. Das vollständige Entladen im Labor ist nur ein Modellversuch.', zh: '时间一长，硫酸铅会结成粗大的晶体，充电时很难再转化（硫酸盐化），电池容量随之下降。实验室里的完全放电只是模型实验。', en: 'Over time the lead sulfate forms coarse crystals that are hard to convert back when charging (sulfation). The battery loses capacity. Discharging completely in the lab is only a model experiment.' }
    }
  ],
  life: {
    de: `Im Auto mit Verbrennungsmotor versorgt der Bleiakku den Anlasser, der kurzzeitig einen sehr großen Strom braucht. Während der Fahrt lädt die Lichtmaschine ihn wieder auf. Auch Notstromversorgungen und viele Gabelstapler nutzen Bleiakkus; beim Stapler dient das große Gewicht sogar als Gegengewicht.

Bei Akkus mit Verschlussstopfen kann die Werkstatt mit einem Aräometer die Säuredichte jeder Zelle prüfen. Alte Batterien gehören zurück in den Handel oder zur Sammelstelle: Blei ist giftig und lässt sich gut wiederverwerten, die Säure ist ätzend.

In der nächsten Lektion, **Die Chlor-Alkali-Elektrolyse**, treibt Strom ebenfalls eine Reaktion an, die nicht von selbst abläuft – diesmal, um Grundstoffe der Industrie herzustellen.`,
    zh: `在燃油汽车里，铅酸电池给起动机供电，起动机需要短时间内很大的电流。行驶中，发电机又给它充电。应急电源和许多叉车也使用铅酸电池；在叉车上，它的大重量还能兼作配重。

对于带加液盖的电池，修理厂可以用比重计检查每一格的酸密度。废电池应交回商店或回收点：铅有毒，而且很适合回收利用，酸有腐蚀性。

下一课**氯碱电解**里，电流同样驱动一个不会自发进行的反应——这次是为了生产工业基础原料。`,
    en: `In a car with a combustion engine the lead battery supplies the starter motor, which briefly needs a very large current. While driving, the alternator charges it again. Emergency power supplies and many forklift trucks also use lead batteries; in a forklift the great weight even serves as a counterweight.

For batteries with screw caps, a workshop can check the acid density of each cell with a hydrometer. Old batteries should go back to the shop or to a collection point: lead is toxic and can be recycled well, and the acid is corrosive.

In the next lesson, **Chlor-alkali electrolysis**, current also drives a reaction that does not happen on its own – this time to make basic chemicals for industry.`
  },
  quiz: [
    {
      q: { de: 'Eine Zelle hat im Modell des Labors die Säuredichte 1,23 g/cm³. Wie voll ist sie ungefähr?', zh: '在实验室的模型中，某单格的酸密度为 1.23 g/cm³。它大约充了多少电？', en: 'In the lab model a cell has an acid density of 1.23 g/cm³. Roughly how full is it?' },
      options: [{ de: 'etwa 70 %', zh: '约 70 %', en: 'about 70 %' }, { de: 'etwa 23 %', zh: '约 23 %', en: 'about 23 %' }, { de: 'etwa 100 %', zh: '约 100 %', en: 'about 100 %' }, { de: 'etwa 50 %', zh: '约 50 %', en: 'about 50 %' }],
      answer: 0,
      explain: { de: 's = (1,23 − 1,10) / 0,18 ≈ 0,7.', zh: 's = (1.23 − 1.10) / 0.18 ≈ 0.7。', en: 's = (1.23 − 1.10) / 0.18 ≈ 0.7.' }
    },
    {
      q: { de: 'Was geschieht beim Laden an der Platte, die den Minuspol bildet?', zh: '充电时，作为负极的那块极板上发生什么？', en: 'What happens during charging at the plate that forms the negative pole?' },
      options: [{ de: 'PbSO₄ wird zu Pb reduziert.', zh: 'PbSO₄ 被还原成 Pb。', en: 'PbSO₄ is reduced to Pb.' }, { de: 'Pb wird zu PbSO₄ oxidiert.', zh: 'Pb 被氧化成 PbSO₄。', en: 'Pb is oxidised to PbSO₄.' }, { de: 'PbSO₄ wird zu PbO₂ oxidiert.', zh: 'PbSO₄ 被氧化成 PbO₂。', en: 'PbSO₄ is oxidised to PbO₂.' }],
      answer: 0,
      explain: { de: 'Das Laden kehrt die Entladereaktion um: Pb²⁺ im Bleisulfat nimmt zwei Elektronen auf. PbO₂ entsteht am Pluspol.', zh: '充电使放电反应逆向进行：硫酸铅中的 Pb²⁺ 得到两个电子。PbO₂ 在正极生成。', en: 'Charging reverses the discharge reaction: Pb²⁺ in lead sulfate takes up two electrons. PbO₂ is formed at the positive pole.' }
    },
    {
      q: { de: 'Warum kann man den Bleiakku wieder aufladen?', zh: '为什么铅酸电池可以重新充电？', en: 'Why can the lead battery be recharged?' },
      options: [{ de: 'Das Bleisulfat bleibt auf den Platten haften und steht für die Rückreaktion bereit.', zh: '硫酸铅留在极板上，可供逆反应使用。', en: 'The lead sulfate stays on the plates and is available for the reverse reaction.' }, { de: 'Das Bleisulfat entweicht als Gas und kommt beim Laden zurück.', zh: '硫酸铅变成气体逸出，充电时又回来。', en: 'The lead sulfate escapes as a gas and returns during charging.' }, { de: 'Beim Entladen ändert sich an den Stoffen nichts.', zh: '放电时物质没有任何变化。', en: 'The substances do not change at all during discharge.' }],
      answer: 0,
      explain: { de: 'PbSO₄ ist fest und schwer löslich; es bleibt dort, wo die Elektronen beim Laden ankommen.', zh: 'PbSO₄ 是难溶固体，留在充电时电子到达的地方。', en: 'PbSO₄ is a sparingly soluble solid; it stays where the electrons arrive during charging.' }
    }
  ],
  ledger: [
    { v: 1.28, calc: () => 1.10 + 0.18, note: 'density at 100 %' },
    { v: 1.23, calc: () => 1.10 + 0.18 * 0.7, note: 'density at 70 %' },
    { v: 1.19, calc: () => 1.10 + 0.18 * 0.5, note: 'density at 50 %' },
    { v: 1.10, calc: () => 1.10, note: 'density empty' },
    { v: 2.12, calc: () => 1.28 + 0.84, note: 'cell voltage full' },
    { v: 2.07, calc: () => 1.226 + 0.84, note: 'cell voltage 70 %' },
    { v: 2.03, calc: () => 1.19 + 0.84, note: 'cell voltage 50 %' },
    { v: 1.94, calc: () => 1.10 + 0.84, note: 'cell voltage empty' },
    { v: 12.7, calc: () => 6 * 2.12, note: 'battery full' },
    { v: 12.4, calc: () => 6 * 2.066, note: 'battery 70 %' },
    { v: 12.2, calc: () => 6 * 2.03, note: 'battery 50 %' },
    { v: 11.6, calc: () => 6 * 1.94, note: 'battery empty' },
    { v: 2.05, calc: () => 1.69 + 0.36, note: 'standard cell voltage' },
    { v: 216000, calc: () => 60 * 3600, note: 'charge of 60 Ah in C' },
    { v: 2.24, calc: () => 216000 / 96485, note: 'mol electrons' },
    { v: 220, calc: () => Math.round(216000 / 96485 * 98.08 / 10) * 10, note: 'g H2SO4 per cell' },
    { v: 40, calc: () => Math.round(216000 / 96485 * 18.02), note: 'g water per cell' },
    { v: 70, calc: () => Math.round((1.23 - 1.10) / 0.18 * 10) * 10, note: 'state of charge at 1.23' }
  ]
});
