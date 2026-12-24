/* H-D06 · Wissen: Aminosäuren und isoelektrischer Punkt / 氨基酸与等电点 / Amino acids and the isoelectric point */
Lab.deep({
  id: 'H-D06',
  lead: {
    de: 'Eine [[aminosaeure|Aminosäure]] trägt eine saure und eine basische Gruppe zugleich. Deshalb hängt ihre **elektrische Ladung** vom pH-Wert ab. Beim **isoelektrischen Punkt** pI ist sie im Mittel genau null.',
    zh: '[[aminosaeure|氨基酸]]同时带有酸性基团和碱性基团。因此它的**电荷**取决于 pH。在**等电点** pI，平均电荷正好为零。',
    en: 'An [[aminosaeure|amino acid]] carries an acidic and a basic group at the same time. So its **electric charge** depends on the pH. At the **isoelectric point** pI the mean charge is exactly zero.'
  },
  seen: {
    de: `Zuerst hast du Glycin in einem Becherglas mit 120 Kugeln gesehen. Die Farbe jeder Kugel steht für eine der drei Formen, die Anzeige nennt ihre Anteile und die mittlere Ladung. Bei pH 1 waren 96 % der Teilchen Kationen und die mittlere Ladung war +0,96. Dann hast du den pH-Wert hochgefahren:

<table><tr><th>pH</th><th>Kation</th><th>Zwitterion</th><th>Anion</th><th>mittlere Ladung</th></tr><tr><td>1,0</td><td>96 %</td><td>4 %</td><td>0 %</td><td>+0,96</td></tr><tr><td>6,0</td><td>0 %</td><td>100 %</td><td>0 %</td><td>±0,00</td></tr><tr><td>12,0</td><td>0 %</td><td>0 %</td><td>100 %</td><td>−1,00</td></tr></table>

Die Prozentwerte und die Ladung sind gerundet. 0 % heißt also „fast nichts“, nicht „gar nichts“.

Danach kam das Gel. In der Mitte starteten drei Aminosäuren: Glycin, Asparaginsäure und Lysin. Links liegt der Minuspol (Kathode), rechts der Pluspol (Anode). Das Modell zeigt jedes Band umso weiter vom Start, je größer der Betrag seiner mittleren Ladung ist. Bei pH 6 war Lysin mit +1,00 nach links gerückt, Asparaginsäure mit −1,00 nach rechts, und Glycin lag mit ±0,00 am Start.

Zum Schluss hast du den pH-Wert gesucht, bei dem Lysin liegen bleibt, und es so zum Stehen gebracht. Der Regler geht in Schritten von 0,25. Bei pH 9,75 zeigt Lysin nur noch −0,01 und liegt praktisch am Start. Glycin (−0,59) und Asparaginsäure (−1,59) sind dort beide negativ und auf der Seite der Anode.`,
    zh: `首先你在一个装有 120 个小球的烧杯里观察甘氨酸。每个球的颜色代表三种形式中的一种，读数给出各形式的比例和平均电荷。pH 1 时 96 % 的粒子是阳离子，平均电荷为 +0.96。然后你把 pH 调高：

<table><tr><th>pH</th><th>阳离子</th><th>两性离子</th><th>阴离子</th><th>平均电荷</th></tr><tr><td>1.0</td><td>96 %</td><td>4 %</td><td>0 %</td><td>+0.96</td></tr><tr><td>6.0</td><td>0 %</td><td>100 %</td><td>0 %</td><td>±0.00</td></tr><tr><td>12.0</td><td>0 %</td><td>0 %</td><td>100 %</td><td>−1.00</td></tr></table>

百分数和电荷都经过取整。所以 0 % 的意思是“几乎没有”，而不是“完全没有”。

接着是凝胶。三种氨基酸从中间出发：甘氨酸、天冬氨酸和赖氨酸。左边是负极（阴极），右边是正极（阳极）。模型中，平均电荷的绝对值越大，条带离起点越远。pH 6 时，赖氨酸（+1.00）移到了左侧，天冬氨酸（−1.00）移到了右侧，甘氨酸（±0.00）留在起点。

最后你寻找让赖氨酸不动的 pH，使它停了下来。滑块每步 0.25。在 pH 9.75，赖氨酸只显示 −0.01，几乎就在起点。甘氨酸（−0.59）和天冬氨酸（−1.59）在这里都带负电，位于阳极一侧。`,
    en: `First you saw glycine in a beaker with 120 balls. The colour of each ball stands for one of the three forms, and the read-out gives their fractions and the mean charge. At pH 1, 96 % of the particles were cations and the mean charge was +0.96. Then you raised the pH:

<table><tr><th>pH</th><th>cation</th><th>zwitterion</th><th>anion</th><th>mean charge</th></tr><tr><td>1.0</td><td>96 %</td><td>4 %</td><td>0 %</td><td>+0.96</td></tr><tr><td>6.0</td><td>0 %</td><td>100 %</td><td>0 %</td><td>±0.00</td></tr><tr><td>12.0</td><td>0 %</td><td>0 %</td><td>100 %</td><td>−1.00</td></tr></table>

The percentages and the charge are rounded. So 0 % means "almost nothing", not "nothing at all".

Then came the gel. Three amino acids started in the middle: glycine, aspartic acid and lysine. The negative pole (cathode) is on the left, the positive pole (anode) on the right. The model shows each band farther from the start the larger the magnitude of its mean charge. At pH 6 lysine (+1.00) had moved to the left, aspartic acid (−1.00) to the right, and glycine (±0.00) stayed at the start.

Finally you searched for the pH at which lysine stays put, and so brought it to a standstill. The slider moves in steps of 0.25. At pH 9.75 lysine shows only −0.01 and lies practically at the start. Glycine (−0.59) and aspartic acid (−1.59) are both negative there and on the anode side.`
  },
  why: {
    de: `**Zwei Gruppen, zwei Schalter.** Glycin, H₂N–CH₂–COOH, hat eine saure Carboxygruppe (–COOH) und eine basische Aminogruppe (–NH₂). Die Aminogruppe kann ein [[proton|Proton]] aufnehmen und wird zu –NH₃⁺. Jede Gruppe hat ihren eigenen [[pks_wert|pK_S-Wert]]: 2,34 für –COOH und 9,60 für –NH₃⁺. Liegt der pH-Wert unter dem pK_S-Wert, behält die Gruppe ihr Proton meistens. Liegt er darüber, gibt sie es meistens ab. Stell dir zwei Schalter vor, die bei verschiedenen pH-Werten umlegen.

**Drei Formen.** Im stark Sauren sind beide Gruppen protoniert: H₃N⁺–CH₂–COOH mit der Ladung +1. Zwischen den beiden pK_S-Werten hat die Carboxygruppe ihr Proton schon abgegeben, die Aminogruppe hält ihres noch: H₃N⁺–CH₂–COO⁻. Dieses **Zwitterion** trägt eine positive und eine negative Ladung, insgesamt also null. Im stark Basischen ist auch das zweite Proton weg: H₂N–CH₂–COO⁻ mit der Ladung −1. Das Zwitterion kann ein Proton abgeben oder aufnehmen, es ist ein [[ampholyt|Ampholyt]].

**Mittlere Ladung.** Ein einzelnes Teilchen hat immer die Ladung +1, 0 oder −1. Es tauscht aber ständig Protonen aus. Die mittlere Ladung ist der Durchschnitt über alle Teilchen (und über die Zeit). Deshalb kann sie auch +0,18 betragen.

**Seitenketten zählen mit.** Asparaginsäure hat eine zweite COOH-Gruppe, Lysin eine zweite Aminogruppe. Damit hat Asparaginsäure die pK_S-Werte 1,88, 3,65 und 9,60, Lysin 2,18, 8,95 und 10,53. Die zusätzliche saure Gruppe verschiebt den pI ins Saure (2,77), die zusätzliche basische ins Basische (9,74).

**Wandern im Feld.** Das elektrische Feld zieht Kationen zur Kathode und Anionen zur Anode. Teilchen mit der mittleren Ladung null kommen insgesamt nicht vom Fleck. Der Puffer im Gel hält den pH-Wert überall gleich.

**Grenzen des Modells.** Im Modell hängt die Lage eines Bandes nur von der Ladung ab. In einem echten Gel zählen auch Größe und Form der Teilchen, die Spannung und die Laufzeit. Die Aminosäuren sind außerdem farblos und müssen erst angefärbt werden.`,
    zh: `**两个基团，两个开关。** 甘氨酸 H₂N–CH₂–COOH 有一个酸性的羧基（–COOH）和一个碱性的氨基（–NH₂）。氨基可以接收一个[[proton]]，变成 –NH₃⁺。每个基团都有自己的 [[pks_wert|pK_S 值]]：–COOH 为 2.34，–NH₃⁺ 为 9.60。pH 低于 pK_S 时，基团大多保留质子；高于 pK_S 时，大多给出质子。可以想象成两个在不同 pH 下扳动的开关。

**三种形式。** 在强酸性中两个基团都带着质子：H₃N⁺–CH₂–COOH，电荷 +1。在两个 pK_S 之间，羧基已经给出质子，氨基还保留着：H₃N⁺–CH₂–COO⁻。这个**两性离子**带一个正电荷和一个负电荷，总电荷为零。在强碱性中第二个质子也没有了：H₂N–CH₂–COO⁻，电荷 −1。两性离子既能给出质子也能接收质子，它是[[ampholyt]]。

**平均电荷。** 单个粒子的电荷总是 +1、0 或 −1。但它不断交换质子。平均电荷是对所有粒子（以及对时间）取的平均值，所以它可以是 +0.18。

**侧链也要算。** 天冬氨酸多一个 COOH 基团，赖氨酸多一个氨基。因此天冬氨酸的 pK_S 为 1.88、3.65 和 9.60，赖氨酸的为 2.18、8.95 和 10.53。多出的酸性基团把 pI 移向酸性（2.77），多出的碱性基团把它移向碱性（9.74）。

**在电场中迁移。** 电场把阳离子拉向阴极，把阴离子拉向阳极。平均电荷为零的粒子总体上原地不动。凝胶中的缓冲液使各处的 pH 相同。

**模型的局限。** 模型中条带的位置只取决于电荷。在真实的凝胶里，粒子的大小和形状、电压和电泳时间也有影响。此外，氨基酸是无色的，需要先染色才能看见。`,
    en: `**Two groups, two switches.** Glycine, H₂N–CH₂–COOH, has an acidic carboxyl group (–COOH) and a basic amino group (–NH₂). The amino group can take up a [[proton]] and becomes –NH₃⁺. Each group has its own [[pks_wert|pK_a value]]: 2.34 for –COOH and 9.60 for –NH₃⁺. Below its pK_a a group mostly keeps its proton. Above it, it mostly gives the proton off. Imagine two switches that flip at different pH values.

**Three forms.** In strong acid both groups carry their protons: H₃N⁺–CH₂–COOH with charge +1. Between the two pK_a values the carboxyl group has already given off its proton while the amino group still holds its own: H₃N⁺–CH₂–COO⁻. This **zwitterion** carries one positive and one negative charge, so zero in total. In strong base the second proton is gone too: H₂N–CH₂–COO⁻ with charge −1. The zwitterion can give off or take up a proton; it is an [[ampholyt|ampholyte]].

**Mean charge.** A single particle always has the charge +1, 0 or −1. But it keeps exchanging protons. The mean charge is the average over all particles (and over time). That is why it can be +0.18.

**Side chains count too.** Aspartic acid has a second COOH group, lysine a second amino group. So aspartic acid has the pK_a values 1.88, 3.65 and 9.60, lysine 2.18, 8.95 and 10.53. The extra acidic group shifts the pI into the acidic range (2.77), the extra basic group into the basic range (9.74).

**Moving in the field.** The electric field pulls cations to the cathode and anions to the anode. Particles with zero mean charge get nowhere overall. The buffer in the gel keeps the pH the same everywhere.

**Limits of the model.** In the model the position of a band depends only on the charge. In a real gel the size and shape of the particles, the voltage and the running time matter too. Amino acids are also colourless and have to be stained first.`
  },
  formula: {
    intro: {
      de: 'Der pI liegt in der Mitte zwischen den beiden pK_S-Werten, die das Zwitterion einrahmen: Bei dem einen entsteht es aus dem Kation, bei dem anderen wird es zum Anion.',
      zh: 'pI 位于“夹住”两性离子的两个 pK_S 的正中间：在一个 pK_S 处它由阳离子生成，在另一个处它变成阴离子。',
      en: 'The pI lies midway between the two pK_a values that frame the zwitterion: at one of them it forms from the cation, at the other it turns into the anion.'
    },
    eq: { de: 'pI = (pK_S1 + pK_S2) : 2', zh: 'pI = (pK_S1 + pK_S2) ÷ 2', en: 'pI = (pK_a1 + pK_a2) ÷ 2' },
    read: {
      de: 'pI gleich pK_S1 plus pK_S2, geteilt durch zwei.',
      zh: 'pI 等于 pK_S1 加 pK_S2，再除以二。',
      en: 'pI equals pK_a1 plus pK_a2, divided by two.'
    },
    symbols: [
      ['pI', { de: 'isoelektrischer Punkt: pH-Wert mit mittlerer Ladung null (ohne Einheit)', zh: '等电点：平均电荷为零时的 pH（无单位）', en: 'isoelectric point: pH with zero mean charge (no unit)' }],
      [{ de: 'pK_S1, pK_S2', zh: 'pK_S1、pK_S2', en: 'pK_a1, pK_a2' }, { de: 'die beiden pK_S-Werte rechts und links vom Zwitterion (ohne Einheit)', zh: '两性离子两侧的两个 pK_S（无单位）', en: 'the two pK_a values on either side of the zwitterion (no unit)' }]
    ],
    example: {
      de: `**Glycin:** (2,34 + 9,60) : 2 = 5,97.

**Asparaginsäure:** Hier liegt das Zwitterion zwischen den beiden COOH-Werten: (1,88 + 3,65) : 2 ≈ 2,77.

**Lysin:** Hier liegt es zwischen den beiden NH₃⁺-Werten: (8,95 + 10,53) : 2 = 9,74. Am Regler kommt pH 9,75 diesem Wert am nächsten.

Man darf also nicht einfach irgendwelche zwei Werte mitteln, sondern muss zuerst das Zwitterion suchen.`,
      zh: `**甘氨酸：** (2.34 + 9.60) ÷ 2 = 5.97。

**天冬氨酸：** 两性离子位于两个 COOH 数值之间：(1.88 + 3.65) ÷ 2 ≈ 2.77。

**赖氨酸：** 它位于两个 NH₃⁺ 数值之间：(8.95 + 10.53) ÷ 2 = 9.74。滑块上 pH 9.75 最接近这个值。

所以不能随便取两个数值求平均，必须先找到两性离子。`,
      en: `**Glycine:** (2.34 + 9.60) ÷ 2 = 5.97.

**Aspartic acid:** here the zwitterion lies between the two COOH values: (1.88 + 3.65) ÷ 2 ≈ 2.77.

**Lysine:** here it lies between the two NH₃⁺ values: (8.95 + 10.53) ÷ 2 = 9.74. On the slider, pH 9.75 comes closest to this value.

So you cannot just average any two values; you have to find the zwitterion first.`
    },
    deeper: {
      de: 'Herleitung für Glycin: Die mittlere Ladung ist null, wenn Kation und Anion gleich häufig sind. Mit K_S1 = c(H₃O⁺) · c(Z) : c(K) und K_S2 = c(H₃O⁺) · c(A) : c(Z) (K Kation, Z Zwitterion, A Anion) folgt K_S1 · K_S2 = c²(H₃O⁺) · c(A) : c(K). Mit c(A) = c(K) bleibt c²(H₃O⁺) = K_S1 · K_S2, also pH = (pK_S1 + pK_S2) : 2. Bei Asparaginsäure und Lysin ist die Formel eine sehr gute Näherung, weil die vierte Form dort kaum vorkommt.',
      zh: '甘氨酸的推导：当阳离子和阴离子一样多时，平均电荷为零。由 K_S1 = c(H₃O⁺) · c(Z) ÷ c(K) 和 K_S2 = c(H₃O⁺) · c(A) ÷ c(Z)（K 阳离子，Z 两性离子，A 阴离子）得 K_S1 · K_S2 = c²(H₃O⁺) · c(A) ÷ c(K)。代入 c(A) = c(K)，得 c²(H₃O⁺) = K_S1 · K_S2，即 pH = (pK_S1 + pK_S2) ÷ 2。对天冬氨酸和赖氨酸，这个公式是很好的近似，因为第四种形式在那里几乎不存在。',
      en: 'Derivation for glycine: the mean charge is zero when cation and anion are equally common. From K_a1 = c(H₃O⁺) · c(Z) ÷ c(K) and K_a2 = c(H₃O⁺) · c(A) ÷ c(Z) (K cation, Z zwitterion, A anion) follows K_a1 · K_a2 = c²(H₃O⁺) · c(A) ÷ c(K). With c(A) = c(K) this leaves c²(H₃O⁺) = K_a1 · K_a2, so pH = (pK_a1 + pK_a2) ÷ 2. For aspartic acid and lysine the formula is a very good approximation, because the fourth form hardly occurs there.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der isoelektrische Punkt liegt immer bei pH 7.“', zh: '“等电点总是在 pH 7。”', en: '"The isoelectric point is always at pH 7."' },
      fix: {
        de: 'pH 7 ist nur der Neutralpunkt von Wasser bei 25 °C. Der pI hängt von den pK_S-Werten der Aminosäure ab: 2,77 bei Asparaginsäure, 5,97 bei Glycin, 9,74 bei Lysin.',
        zh: 'pH 7 只是 25 °C 时水的中性点。pI 取决于氨基酸的 pK_S：天冬氨酸为 2.77，甘氨酸为 5.97，赖氨酸为 9.74。',
        en: 'pH 7 is only the neutral point of water at 25 °C. The pI depends on the pK_a values of the amino acid: 2.77 for aspartic acid, 5.97 for glycine, 9.74 for lysine.'
      }
    },
    {
      claim: { de: '„Am pI trägt das Teilchen keine Ladungen.“', zh: '“在等电点时粒子不带任何电荷。”', en: '"At the pI the particle carries no charges."' },
      fix: {
        de: 'Das Zwitterion trägt sogar zwei: –NH₃⁺ und –COO⁻. Sie heben sich nur in der Summe auf.',
        zh: '两性离子其实带着两个电荷：–NH₃⁺ 和 –COO⁻。它们只是总和相互抵消。',
        en: 'The zwitterion even carries two: –NH₃⁺ and –COO⁻. They only cancel in the sum.'
      }
    },
    {
      claim: { de: '„In Wasser liegt Glycin als H₂N–CH₂–COOH vor.“', zh: '“甘氨酸在水中以 H₂N–CH₂–COOH 的形式存在。”', en: '"In water glycine exists as H₂N–CH₂–COOH."' },
      fix: {
        de: 'Diese Schreibweise zeigt nur den Aufbau. Damit die Aminogruppe frei ist, müsste der pH-Wert hoch sein. Damit die Carboxygruppe ihr Proton behält, müsste er dagegen niedrig sein. Beides zugleich geht praktisch nicht: Es überwiegt das Zwitterion.',
        zh: '这种写法只表示结构。要让氨基不带质子，pH 必须高；要让羧基保留质子，pH 又必须低。两者实际上无法同时满足，占多数的是两性离子。',
        en: 'This way of writing only shows the structure. For the amino group to be free the pH would have to be high; for the carboxyl group to keep its proton it would have to be low. Both at once practically cannot happen: the zwitterion dominates.'
      }
    },
    {
      claim: { de: '„Bei pH 3 wandert Glycin gar nicht, weil fast alles Zwitterion ist.“', zh: '“pH 3 时甘氨酸完全不迁移，因为几乎全是两性离子。”', en: '"At pH 3 glycine does not move at all, because almost all of it is zwitterion."' },
      fix: {
        de: 'Bei pH 3 sind noch 18 % Kationen dabei. Die mittlere Ladung ist +0,18, deshalb wandert Glycin langsam zur Kathode.',
        zh: 'pH 3 时还有 18 % 是阳离子。平均电荷为 +0.18，所以甘氨酸缓慢地移向阴极。',
        en: 'At pH 3 there are still 18 % cations. The mean charge is +0.18, so glycine moves slowly towards the cathode.'
      }
    }
  ],
  life: {
    de: `**[[protein|Proteine]]** sind lange Ketten aus Aminosäuren. Viele ihrer Seitenketten sind je nach pH-Wert geladen oder ungeladen, deshalb hat auch jedes Protein einen pI. **Sauer gewordene Milch** gerinnt, weil der pH-Wert bis in die Nähe des pI von Casein (etwa 4,6) sinkt. Die Teilchen stoßen sich dann kaum noch ab und flocken aus.

**In der Medizin** trennt man die Eiweiße im Blutserum durch Elektrophorese. Verschiebt sich das Muster, kann das auf eine Krankheit hinweisen.

**Im Forschungslabor** gibt es die isoelektrische Fokussierung: Das Gel hat dort einen pH-Gradienten, und jedes Protein wandert, bis es seinen pI erreicht und liegen bleibt.

In der nächsten Lektion geht es um „Leitfähigkeitstitration“: Dort verraten die Ionen durch die elektrische Leitfähigkeit, wann eine Säure neutralisiert ist.`,
    zh: `**[[protein]]**是由氨基酸连成的长链。许多侧链是否带电取决于 pH，所以每种蛋白质也有自己的 pI。**变酸的牛奶**会凝结，是因为 pH 降到了酪蛋白的等电点（约 4.6）附近。这时粒子之间几乎不再排斥，就聚成絮状沉淀。

**医学上**用电泳分离血清中的蛋白质。图谱发生变化可能提示某种疾病。

**研究实验室里**有一种方法叫等电聚焦：凝胶中设有 pH 梯度，每种蛋白质一直迁移到它的 pI 处，然后停住。

下一课是“电导滴定”：那里离子通过导电能力告诉我们，酸什么时候被中和完了。`,
    en: `**[[protein|Proteins]]** are long chains of amino acids. Many of their side chains are charged or uncharged depending on the pH, so every protein has a pI too. **Milk that has turned sour** curdles because the pH falls to near the pI of casein (about 4.6). The particles then hardly repel each other and form flakes.

**In medicine** the proteins in blood serum are separated by electrophoresis. A change in the pattern can point to a disease.

**In research labs** there is isoelectric focusing: the gel there has a pH gradient, and each protein moves until it reaches its pI and stops.

The next lesson is "Conductometric titration": there the ions reveal through the electrical conductivity when an acid has been neutralised.`
  },
  quiz: [
    {
      q: { de: 'Glycin (pK_S 2,34 und 9,60) wird in einem Puffer mit pH 9,60 gelöst. Was liegt vor?', zh: '甘氨酸（pK_S 2.34 和 9.60）溶于 pH 9.60 的缓冲液。溶液中是什么？', en: 'Glycine (pK_a 2.34 and 9.60) is dissolved in a buffer of pH 9.60. What is present?' },
      options: [
        { de: 'Zwitterion und Anion je etwa zur Hälfte', zh: '两性离子和阴离子各约一半', en: 'zwitterion and anion about half each' },
        { de: 'Kation und Zwitterion je etwa zur Hälfte', zh: '阳离子和两性离子各约一半', en: 'cation and zwitterion about half each' },
        { de: 'fast nur Zwitterion', zh: '几乎全是两性离子', en: 'almost only zwitterion' },
        { de: 'fast nur Anion', zh: '几乎全是阴离子', en: 'almost only anion' }
      ],
      answer: 0,
      explain: { de: 'Bei pH = pK_S der –NH₃⁺-Gruppe haben die Hälfte der Teilchen dieses Proton abgegeben. Die mittlere Ladung ist −0,50.', zh: 'pH 等于 –NH₃⁺ 基团的 pK_S 时，一半粒子给出了这个质子。平均电荷为 −0.50。', en: 'At pH = pK_a of the –NH₃⁺ group, half of the particles have given off this proton. The mean charge is −0.50.' }
    },
    {
      q: { de: 'Eine Aminosäure ohne saure oder basische Gruppe in der Seitenkette hat die pK_S-Werte 2,20 und 9,20. Wo liegt ihr pI?', zh: '某种侧链没有酸性或碱性基团的氨基酸，pK_S 为 2.20 和 9.20。它的 pI 是多少？', en: 'An amino acid with no acidic or basic group in its side chain has the pK_a values 2.20 and 9.20. Where is its pI?' },
      options: [
        { de: 'bei 5,70', zh: '5.70', en: 'at 5.70' },
        { de: 'bei 7,00', zh: '7.00', en: 'at 7.00' },
        { de: 'bei 9,20', zh: '9.20', en: 'at 9.20' },
        { de: 'bei 11,40', zh: '11.40', en: 'at 11.40' }
      ],
      answer: 0,
      explain: { de: '(2,20 + 9,20) : 2 = 5,70.', zh: '(2.20 + 9.20) ÷ 2 = 5.70。', en: '(2.20 + 9.20) ÷ 2 = 5.70.' }
    },
    {
      q: { de: 'Ein Protein hat den pI 4,6. Die Elektrophorese läuft bei pH 8. Wohin wandert es?', zh: '某蛋白质的 pI 为 4.6。电泳在 pH 8 下进行。它向哪里迁移？', en: 'A protein has the pI 4.6. The electrophoresis runs at pH 8. Where does it move?' },
      options: [
        { de: 'zur Anode (Pluspol)', zh: '移向阳极（正极）', en: 'to the anode (positive pole)' },
        { de: 'zur Kathode (Minuspol)', zh: '移向阴极（负极）', en: 'to the cathode (negative pole)' },
        { de: 'Es bleibt am Start.', zh: '停在起点', en: 'It stays at the start.' }
      ],
      answer: 0,
      explain: { de: 'Oberhalb des pI ist die Gesamtladung negativ, und Negatives wandert zum Pluspol.', zh: '高于 pI 时总电荷为负，带负电的粒子移向正极。', en: 'Above the pI the net charge is negative, and negative particles move to the positive pole.' }
    }
  ],
  ledger: [
    { v: 120, calc: () => 120, note: 'balls in the beaker' },
    { v: 2.34, calc: () => 2.34, note: 'pKs COOH glycine' },
    { v: 9.60, calc: () => 9.6, note: 'pKs NH3+ glycine' },
    { v: 96, calc: () => Math.round(100 / (1 + 10 ** (1 - 2.34))), note: 'cation at pH 1' },
    { v: 4, calc: () => 100 - Math.round(100 / (1 + 10 ** (1 - 2.34))), note: 'zwitterion at pH 1' },
    { v: 0.96, calc: () => Math.round(100 / (1 + 10 ** (1 - 2.34))) / 100, note: 'mean charge at pH 1' },
    { v: 0.18, calc: () => Math.round(100 / (1 + 10 ** (3 - 2.34))) / 100, note: 'mean charge at pH 3' },
    { v: 18, calc: () => Math.round(100 / (1 + 10 ** (3 - 2.34))), note: 'cation at pH 3' },
    { v: 0.25, calc: () => 0.25, note: 'slider step' },
    { v: 9.75, calc: () => 9.75, note: 'slider value' },
    { v: 0.01, calc: () => Math.round(100 * Math.abs(1 / (1 + 10 ** (9.75 - 8.95)) + 1 / (1 + 10 ** (9.75 - 10.53)) - 1 / (1 + 10 ** (2.18 - 9.75)))) / 100, note: 'lysine charge at pH 9.75' },
    { v: 0.59, calc: () => Math.round(100 * (1 / (1 + 10 ** (2.34 - 9.75)) - 1 / (1 + 10 ** (9.75 - 9.6)))) / 100, note: 'glycine charge at pH 9.75' },
    { v: 1.59, calc: () => -Math.round(100 * (1 / (1 + 10 ** (9.75 - 9.6)) - 1 / (1 + 10 ** (1.88 - 9.75)) - 1 / (1 + 10 ** (3.65 - 9.75)))) / 100, note: 'aspartic acid charge at pH 9.75' },
    { v: 1.88, calc: () => 1.88, note: 'pKs asp' },
    { v: 3.65, calc: () => 3.65, note: 'pKs asp side' },
    { v: 2.18, calc: () => 2.18, note: 'pKs lys COOH' },
    { v: 8.95, calc: () => 8.95, note: 'pKs lys' },
    { v: 10.53, calc: () => 10.53, note: 'pKs lys side' },
    { v: 2.77, calc: () => Math.round((1.88 + 3.65) * 50 + 1e-6) / 100, note: 'pI asp' },
    { v: 9.74, calc: () => (8.95 + 10.53) / 2, note: 'pI lys' },
    { v: 5.97, calc: () => (2.34 + 9.6) / 2, note: 'pI gly' },
    { v: 4.6, calc: () => 4.6, note: 'pI casein' },
    { v: 25, calc: () => 25, note: 'temperature' },
    { v: 0.50, calc: () => Math.round(100 / (1 + 10 ** (9.6 - 9.6))) / 100, note: 'quiz 1 mean charge (negative)' },
    { v: 100, calc: () => 100, note: 'per cent in the table' },
    { v: 2.20, calc: () => 2.2, note: 'quiz 2 given' },
    { v: 9.20, calc: () => 9.2, note: 'quiz 2 given' },
    { v: 5.70, calc: () => (2.2 + 9.2) / 2, note: 'quiz 2 pI' },
    { v: 11.40, calc: () => 2.2 + 9.2, note: 'quiz 2 wrong option (sum)' }
  ]
});
