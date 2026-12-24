/* H-D10 · Wissen: Der Farbwechsel von Phenolphthalein / 酚酞的变色 / The colour change of phenolphthalein */
Lab.deep({
  id: 'H-D10',
  lead: {
    de: '[[phenolphthalein|Phenolphthalein]] ändert seine Farbe, weil das Molekül seinen Bau ändert. Gibt es [[proton|Protonen]] ab, wird aus einem farblosen Molekül ein pinkfarbenes. Welcher Anteil schon umgebaut ist, legt der [[ph_wert|pH-Wert]] fest.',
    zh: '[[phenolphthalein]]变色，是因为分子的结构变了。它失去[[proton]]后，无色分子变成粉红色分子。已经转变的比例由[[ph_wert]]决定。',
    en: '[[phenolphthalein|Phenolphthalein]] changes colour because the molecule changes its structure. When it gives up [[proton|protons]], a colourless molecule turns into a pink one. What share has already changed is set by the [[ph_wert|pH]].'
  },
  seen: {
    de: `Bei **pH 7** war die Lösung in der Küvette farblos, und das 3D-Modell zeigte die **Lacton-Form**: Das mittlere Kohlenstoffatom hat vier Bindungen wie in einem Tetraeder, die drei Benzolringe stehen schräg zueinander.

Dann hast du den Regler **pH-Wert der Lösung** in Schritten von 0,2 erhöht. Unter dem Regler steht der Anteil der rosa Form, und im Diagramm wandert ein Punkt auf einer S-förmigen Kurve nach oben:

<table><tr><th>pH</th><th>rosa Form</th><th>Anzeige</th></tr><tr><td>7,0</td><td>0 %</td><td>Lösung farblos</td></tr><tr><td>8,2</td><td>6 %</td><td>Lösung farblos</td></tr><tr><td>8,4</td><td>9 %</td><td>Lösung rosa</td></tr><tr><td>9,4</td><td>50 %</td><td>Lösung rosa</td></tr><tr><td>10,2</td><td>86 %</td><td>Lösung kräftig pink</td></tr><tr><td>10,4</td><td>91 %</td><td>Lösung kräftig pink</td></tr></table>

Die „0 %“ sind gerundet: Ein winziger, unsichtbarer Teil ist auch bei pH 7 rosa.

**pH 8,4** war der niedrigste Wert, bei dem die Lösung rosa erschien. Bei **pH 9,4**, dem [[pks_wert|pKs-Wert]], lag genau die Hälfte der Moleküle in der rosa Form vor. Ab diesem Wert zeigt das 3D-Modell die **chinoide Form**: Das mittlere C-Atom hat nur noch drei Bindungen, und alles um es herum liegt flacher. Für mindestens 90 % brauchtest du **pH 10,4**.

Das Modell zeigt nur **ein** Molekül in der Form, die mindestens die Hälfte ausmacht. In der Lösung liegen beide Formen nebeneinander vor.`,
    zh: `在 **pH 7** 时，比色皿里的溶液无色，3D 模型显示的是**内酯式**：中心碳原子有四个呈四面体排列的键，三个苯环彼此倾斜。

然后你以 0.2 为一步，把滑块**溶液的 pH 值**往上调。滑块下方给出粉红色形式的比例，图表里一个点沿着 S 形曲线向上移动：

<table><tr><th>pH</th><th>粉红色形式</th><th>显示</th></tr><tr><td>7.0</td><td>0 %</td><td>溶液无色</td></tr><tr><td>8.2</td><td>6 %</td><td>溶液无色</td></tr><tr><td>8.4</td><td>9 %</td><td>溶液呈粉红色</td></tr><tr><td>9.4</td><td>50 %</td><td>溶液呈粉红色</td></tr><tr><td>10.2</td><td>86 %</td><td>溶液呈深粉红色</td></tr><tr><td>10.4</td><td>91 %</td><td>溶液呈深粉红色</td></tr></table>

“0 %”是四舍五入的结果：pH 7 时也有极小一部分分子呈粉红色，只是看不出来。

**pH 8.4** 是溶液呈现粉红色的最低值。在 **pH 9.4**，也就是[[pks_wert|pKs 值]]处，正好一半分子处于粉红色形式。从这个值起，3D 模型显示**醌式**：中心碳原子只剩三个键，周围的结构更平。要达到至少 90 %，需要 **pH 10.4**。

模型只画**一个**分子，即至少占一半的那种形式。溶液里两种形式同时存在。`,
    en: `At **pH 7** the solution in the cuvette was colourless, and the 3D model showed the **lactone form**: the central carbon atom has four bonds as in a tetrahedron, and the three benzene rings are tilted against each other.

Then you raised the slider **pH of the solution** in steps of 0.2. Below the slider you read the share of the pink form, and in the diagram a point moves up an S-shaped curve:

<table><tr><th>pH</th><th>pink form</th><th>display</th></tr><tr><td>7.0</td><td>0 %</td><td>solution colourless</td></tr><tr><td>8.2</td><td>6 %</td><td>solution colourless</td></tr><tr><td>8.4</td><td>9 %</td><td>solution pink</td></tr><tr><td>9.4</td><td>50 %</td><td>solution pink</td></tr><tr><td>10.2</td><td>86 %</td><td>solution strongly pink</td></tr><tr><td>10.4</td><td>91 %</td><td>solution strongly pink</td></tr></table>

The "0 %" is rounded: a tiny, invisible part is pink at pH 7 too.

**pH 8.4** was the lowest value at which the solution looked pink. At **pH 9.4**, the [[pks_wert|pKa]], exactly half of the molecules were in the pink form. From this value on the 3D model shows the **quinoid form**: the central C atom has only three bonds, and the structure around it is flatter. For at least 90 % you needed **pH 10.4**.

The model draws just **one** molecule, in the form that makes up at least half. In the solution both forms exist side by side.`
  },
  why: {
    de: `**Säure und Base als Paar.** Phenolphthalein ist eine schwache Säure. Die farblose Form (kurz HIn) kann Protonen abgeben, die rosa Form (In⁻) kann sie wieder aufnehmen. Beide bilden ein [[saeure_base_paar|Säure-Base-Paar]]. Ein [[indikator|Indikator]] ist also ein Säure-Base-Paar, dessen zwei Partner verschieden gefärbt sind (oder bei dem nur einer gefärbt ist). In basischer Lösung werden die Protonen von OH⁻-Ionen „abgeholt“, und das Gleichgewicht verschiebt sich zur rosa Form. Gibst du Säure dazu, läuft alles rückwärts.

**Warum entsteht Farbe?** Ein Stoff sieht farbig aus, wenn er einen Teil des sichtbaren Lichts absorbiert; du siehst den Rest. Elektronen in Doppelbindungen lassen sich besonders leicht anregen. Wechseln Doppel- und Einfachbindungen ab (konjugiertes System), sind diese Elektronen [[delokalisiert]]: Sie verteilen sich über viele Atome. Je größer dieser Bereich ist, desto weniger Energie braucht die Anregung und desto größer ist die Wellenlänge des absorbierten Lichts.

Als Bild: Eine lange Gitarrensaite schwingt tiefer als eine kurze. Genau erklärt das erst die Quantenphysik.

**Lacton-Form:** Das mittlere C-Atom bildet vier Einfachbindungen (sp³). Es trennt die drei Ringe voneinander. Jeder Ring ist nur für sich konjugiert. Solche kleinen Systeme absorbieren UV-Licht, das wir nicht sehen: Die Lösung ist farblos.

**Chinoide Form:** Der Lacton-Ring ist offen, es ist eine Carboxylatgruppe COO⁻ entstanden. Das mittlere C-Atom ist jetzt eben (sp²) und verbindet zwei Ringe zu einem großen System. Durch [[mesomerie|Mesomerie]] verteilt sich die negative Ladung auf beide Sauerstoffatome an diesen Ringen. Das System absorbiert grünes Licht, und übrig bleibt für dein Auge Pink, die Komplementärfarbe.

Im Modell liegen die zwei Ringe genau in einer Ebene. In Wirklichkeit sind sie etwas gegeneinander verdreht, wie die Blätter eines Propellers; die Konjugation reicht trotzdem über beide. Der dritte Ring mit der COO⁻-Gruppe steht quer und gehört nicht dazu.`,
    zh: `**分子里的酸和碱。** 酚酞是一种弱酸。无色形式（记作 HIn）可以释放质子，粉红色形式（In⁻）可以重新接受质子。两者组成一个[[saeure_base_paar]]。所以[[indikator]]就是一个两个成员颜色不同（或只有一个有颜色）的酸碱对。在碱性溶液中，OH⁻ 离子把质子“接走”，平衡向粉红色形式移动。加入酸，一切反向进行。

**颜色从哪里来？** 物质吸收一部分可见光时，看起来就有颜色，你看到的是剩下的光。双键中的电子特别容易被激发。当双键和单键交替排列（共轭体系）时，这些电子是[[delokalisiert]]：它们分布在许多原子上。这个范围越大，激发所需的能量越小，被吸收光的波长就越长。

打个比方：长的吉他弦比短弦振动得低。准确的解释要靠量子物理。

**内酯式：** 中心碳原子形成四个单键（sp³）。它把三个环彼此隔开，每个环只在自身内部共轭。这样的小体系吸收我们看不见的紫外光：溶液无色。

**醌式：** 内酯环打开，生成了羧酸根 COO⁻。中心碳原子现在是平面的（sp²），把两个环连成一个大体系。通过[[mesomerie|共振]]，负电荷分布在这两个环的两个氧原子上。这个体系吸收绿光，留给眼睛的是它的互补色——粉红色。

模型里这两个环正好处在同一平面。实际上它们彼此略有扭转，像螺旋桨的叶片；共轭仍然贯穿两个环。带 COO⁻ 基团的第三个环横在一边，不属于这个体系。`,
    en: `**Acid and base in one molecular pair.** Phenolphthalein is a weak acid. The colourless form (HIn for short) can give up protons, and the pink form (In⁻) can take them back. The two form a [[saeure_base_paar|conjugate acid–base pair]]. So an [[indikator|indicator]] is an acid–base pair whose two partners have different colours (or of which only one is coloured). In basic solution OH⁻ ions "collect" the protons, and the equilibrium shifts towards the pink form. Add acid and everything runs backwards.

**Where does colour come from?** A substance looks coloured when it absorbs part of the visible light. You then see the rest. Electrons in double bonds are particularly easy to excite. When double and single bonds alternate (a conjugated system), these electrons are [[delokalisiert|delocalised]]: they spread over many atoms. The larger this region, the less energy the excitation needs, and the longer the wavelength of the absorbed light.

As a picture: a long guitar string vibrates lower than a short one. The exact explanation needs quantum physics.

**Lactone form:** the central C atom makes four single bonds (sp³). It separates the three rings from each other. Each ring is conjugated only within itself. Such small systems absorb UV light, which we cannot see: the solution is colourless.

**Quinoid form:** the lactone ring is open, and a carboxylate group COO⁻ has formed. The central C atom is now planar (sp²) and links two rings into one large system. Through [[mesomerie|resonance]] the negative charge is shared between the two oxygen atoms on these rings. The system absorbs green light, and what remains for your eye is pink, the complementary colour.

In the model the two rings lie exactly in one plane. In reality they are slightly twisted against each other, like the blades of a propeller; the conjugation still reaches across both. The third ring with the COO⁻ group stands crosswise and is not part of it.`
  },
  formula: {
    intro: {
      de: 'Der Anteil der rosa Form folgt aus dem Säuregleichgewicht. Die Simulation rechnet vereinfacht mit **einem** Schritt HIn + H₂O ⇌ In⁻ + H₃O⁺ und **einem** pKs-Wert von 9,4. Aus Ks = c(H₃O⁺) · c(In⁻) / c(HIn) folgt durch Umstellen c(In⁻) / c(HIn) = Ks / c(H₃O⁺). Mit Ks = 10^(−pKs) und c(H₃O⁺) = 10^(−pH) (Zahlenwerte in mol/L) ergibt das Verhältnis r = 10^(pH − pKs). Der Anteil ist „rosa durch alle“, also f = r / (1 + r).',
      zh: '粉红色形式的比例可以由酸的平衡推出。模拟作了简化，只用**一步**反应 HIn + H₂O ⇌ In⁻ + H₃O⁺ 和**一个** pKs 值 9.4。由 Ks = c(H₃O⁺) · c(In⁻) / c(HIn) 移项得 c(In⁻) / c(HIn) = Ks / c(H₃O⁺)。代入 Ks = 10^(−pKs) 和 c(H₃O⁺) = 10^(−pH)（数值以 mol/L 计），得比值 r = 10^(pH − pKs)。比例是“粉红色的除以全部”，即 f = r / (1 + r)。',
      en: 'The share of the pink form follows from the acid equilibrium. The simulation simplifies to **one** step HIn + H₂O ⇌ In⁻ + H₃O⁺ with **one** pKa of 9.4. Rearranging Ks = c(H₃O⁺) · c(In⁻) / c(HIn) gives c(In⁻) / c(HIn) = Ks / c(H₃O⁺). With Ks = 10^(−pKa) and c(H₃O⁺) = 10^(−pH) (values in mol/L) the ratio is r = 10^(pH − pKa). The share is "pink divided by all", so f = r / (1 + r).'
    },
    eq: { de: 'r = 10^(pH − pKs)    f = r / (1 + r)', zh: 'r = 10^(pH − pKs)    f = r / (1 + r)', en: 'r = 10^(pH − pKa)    f = r / (1 + r)' },
    read: {
      de: 'r gleich zehn hoch pH minus pKs. f gleich r durch eins plus r.',
      zh: 'r 等于十的（pH 减 pKs）次方。f 等于 r 除以（一加 r）。',
      en: 'r equals ten to the power of pH minus pKa. f equals r over one plus r.'
    },
    symbols: [
      ['r', { de: 'Verhältnis rosa zu farblos, c(In⁻) / c(HIn) (ohne Einheit)', zh: '粉红色与无色之比 c(In⁻) / c(HIn)（无单位）', en: 'ratio of pink to colourless, c(In⁻) / c(HIn) (no unit)' }],
      ['f', { de: 'Anteil der rosa Form an allen Indikatormolekülen (0 bis 1)', zh: '粉红色形式占全部指示剂分子的比例（0 到 1）', en: 'share of the pink form among all indicator molecules (0 to 1)' }],
      ['pKs', { de: 'Maß für die Säurestärke des Indikators; hier 9,4', zh: '指示剂酸性强弱的量度；这里为 9.4', en: 'measure of the acid strength of the indicator (pKa); here 9.4' }]
    ],
    example: {
      de: `**pH 9,4:** r = 10^0 = 1, f = 1 / 2 = **50 %**.

**pH 10,4:** r = 10^1 = 10, f = 10 / 11 ≈ **91 %**.

**pH 8,4:** r = 10^(−1) = 0,1, f = 0,1 / 1,1 ≈ **9 %**.

**Ab welchem pH sind es 90 %?** Dann ist r = 90 : 10 = 9, also pH = 9,4 + lg 9 ≈ 10,35. Der Regler springt in Schritten von 0,2, darum ist 10,4 der erste passende Wert.`,
      zh: `**pH 9.4：** r = 10^0 = 1，f = 1 / 2 = **50 %**。

**pH 10.4：** r = 10^1 = 10，f = 10 / 11 ≈ **91 %**。

**pH 8.4：** r = 10^(−1) = 0.1，f = 0.1 / 1.1 ≈ **9 %**。

**pH 多大时达到 90 %？** 这时 r = 90 : 10 = 9，所以 pH = 9.4 + lg 9 ≈ 10.35。滑块以 0.2 为一步，因此第一个满足条件的值是 10.4。`,
      en: `**pH 9.4:** r = 10^0 = 1, f = 1 / 2 = **50 %**.

**pH 10.4:** r = 10^1 = 10, f = 10 / 11 ≈ **91 %**.

**pH 8.4:** r = 10^(−1) = 0.1, f = 0.1 / 1.1 ≈ **9 %**.

**From which pH is it 90 %?** Then r = 90 : 10 = 9, so pH = 9.4 + lg 9 ≈ 10.35. The slider moves in steps of 0.2, so 10.4 is the first value that fits.`
    },
    deeper: {
      de: 'In Wirklichkeit gibt Phenolphthalein **zwei** Protonen ab, und die Ringöffnung ist ein eigener Teil des Vorgangs. Die beiden Schritte liegen so eng beieinander, dass man sie in der Schule oft zu einem Umschlag mit einem wirksamen pKs-Wert zusammenfasst. Die Kurve im Diagramm ist deshalb ein Modell: Sie beschreibt den Umschlag gut genug, ist aber keine exakte Messkurve. In der Literatur findet man für den Umschlagbereich meist etwa pH 8,2 bis 10.',
      zh: '实际上酚酞失去**两个**质子，开环也是过程中的单独一环。两步非常接近，中学里常把它们合成一次变色，用一个有效的 pKs 值描述。因此图中的曲线是一个模型：它足以描述变色过程，但不是精确的实测曲线。文献中给出的变色范围通常约为 pH 8.2 到 10。',
      en: 'In reality phenolphthalein gives up **two** protons, and the ring opening is a part of the process in its own right. The two steps lie so close together that at school they are often combined into one change with one effective pKa. The curve in the diagram is therefore a model: it describes the change well enough, but it is not an exact measured curve. The literature usually gives a transition range of about pH 8.2 to 10.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Lösung ist farblos, also ist sie sauer.“', zh: '“溶液无色，所以它是酸性的。”', en: '"The solution is colourless, so it is acidic."' },
      fix: {
        de: 'Farblos heißt nur: Es liegt fast keine rosa Form vor. Das gilt für saure, neutrale und sogar schwach basische Lösungen. Bei pH 8 sind erst 4 % der Moleküle rosa.',
        zh: '无色只说明几乎没有粉红色形式。酸性、中性甚至弱碱性溶液都是这样。pH 8 时只有 4 % 的分子呈粉红色。',
        en: 'Colourless only means that there is almost no pink form. That is true for acidic, neutral and even weakly basic solutions. At pH 8 only 4 % of the molecules are pink.'
      }
    },
    {
      claim: { de: '„Bei pH 9,4 springen alle Moleküle auf einmal um.“', zh: '“到 pH 9.4 时，所有分子一下子全部转变。”', en: '"At pH 9.4 all molecules switch at once."' },
      fix: {
        de: 'Der Anteil ändert sich allmählich. Von etwa 10 % bis 90 % braucht es knapp zwei pH-Einheiten. Außerdem wechseln die Moleküle ständig hin und her; nur der Anteil bleibt bei festem pH gleich (dynamisches Gleichgewicht).',
        zh: '比例是逐渐变化的。从约 10 % 到 90 % 需要将近两个 pH 单位。而且分子不断来回转变，pH 固定时保持不变的只是比例（动态平衡）。',
        en: 'The share changes gradually. From about 10 % to 90 % takes almost two pH units. Moreover, the molecules keep switching back and forth; only the share stays the same at a fixed pH (dynamic equilibrium).'
      }
    },
    {
      claim: { de: '„Pinke Lösung bedeutet: Das Molekül absorbiert pinkes Licht.“', zh: '“溶液呈粉红色，说明分子吸收粉红色的光。”', en: '"A pink solution means the molecule absorbs pink light."' },
      fix: {
        de: 'Umgekehrt: Es absorbiert vor allem **grünes** Licht. Das übrige Licht gelangt in dein Auge und ergibt den Farbeindruck Pink.',
        zh: '正好相反：它主要吸收**绿**光。其余的光进入眼睛，形成粉红色的感觉。',
        en: 'The other way round: it mainly absorbs **green** light. The remaining light reaches your eye and gives the impression of pink.'
      }
    },
    {
      claim: { de: '„Je basischer, desto pinker – ohne Ende.“', zh: '“碱性越强，颜色越红，没有尽头。”', en: '"The more basic, the pinker – without end."' },
      fix: {
        de: 'Ab etwa pH 11 sind fast alle Moleküle schon rosa (98 %), mehr geht kaum. In sehr stark basischer Lösung (pH über 13) wird die Lösung sogar langsam wieder farblos: Ein OH⁻-Ion lagert sich an das mittlere C-Atom an und unterbricht die Konjugation. Diesen Bereich zeigt das Labor nicht.',
        zh: '到 pH 11 左右，几乎所有分子都已呈粉红色（98 %），再增加也多不了多少。在极强碱性溶液中（pH 高于 13），溶液甚至会慢慢重新变为无色：一个 OH⁻ 离子加到中心碳原子上，打断了共轭。实验室没有展示这个范围。',
        en: 'From about pH 11 almost all molecules are already pink (98 %), there is hardly any more to gain. In very strongly basic solution (pH above 13) the solution even slowly turns colourless again: an OH⁻ ion adds to the central C atom and interrupts the conjugation. The lab does not show this range.'
      }
    }
  ],
  life: {
    de: `**Beton prüfen:** Frischer Beton ist stark basisch. Mit der Zeit dringt CO₂ aus der Luft ein und senkt den pH-Wert von außen nach innen (Carbonatisierung). Sprüht man Phenolphthalein-Lösung auf eine frische Bruchfläche, bleibt die carbonatisierte Randschicht farblos und der Kern wird pink. So sieht man, ob die Carbonatisierung schon bis zum Stahl reicht, der dann leichter rostet.

**Titration:** Bestimmt man den Säuregehalt von Essig mit Natronlauge, liegt der Äquivalenzpunkt im schwach basischen Bereich. Dort passt Phenolphthalein gut: Das erste bleibende zarte Rosa zeigt das Ende an.

In der nächsten Lektion **„Saurer Regen“** geht es zur anderen Seite der pH-Skala: Dort untersuchst du, wie Säuren im Regen Seen verändern.`,
    zh: `**检查混凝土：** 新混凝土呈强碱性。时间一长，空气中的 CO₂ 渗入，pH 值从外向内降低（碳化）。把酚酞溶液喷到新鲜的断面上，碳化的外层保持无色，内芯变成粉红色。这样就能看出碳化是否已经深入到钢筋处；一旦到达，钢筋就更容易生锈。

**滴定：** 用氢氧化钠溶液测定食醋的酸含量时，化学计量点落在弱碱性范围。酚酞在这里很合适：第一次出现且不褪去的淡粉红色表示到达终点。

下一课**“酸雨”**转到 pH 标尺的另一端：你将研究雨水中的酸怎样改变湖泊。`,
    en: `**Testing concrete:** fresh concrete is strongly basic. Over time CO₂ from the air penetrates and lowers the pH from the outside inwards (carbonation). If phenolphthalein solution is sprayed on a freshly broken surface, the carbonated outer layer stays colourless and the core turns pink. This shows whether carbonation has already reached the steel, which then rusts more easily.

**Titration:** when the acid content of vinegar is determined with sodium hydroxide solution, the equivalence point lies in the weakly basic range. Phenolphthalein suits it well: the first faint pink that stays marks the end.

The next lesson, **"Acid rain"**, goes to the other side of the pH scale: there you study how acids in rain change lakes.`
  },
  quiz: [
    {
      q: { de: 'Im Modell mit pKs = 9,4: Welcher Anteil ist bei pH 9,0 rosa?', zh: '在 pKs = 9.4 的模型中：pH 9.0 时呈粉红色的比例是多少？', en: 'In the model with pKa = 9.4: what share is pink at pH 9.0?' },
      options: [
        { de: 'etwa 28 %', zh: '约 28 %', en: 'about 28 %' },
        { de: 'etwa 40 %', zh: '约 40 %', en: 'about 40 %' },
        { de: 'etwa 50 %', zh: '约 50 %', en: 'about 50 %' },
        { de: 'etwa 4 %', zh: '约 4 %', en: 'about 4 %' }
      ],
      answer: 0,
      explain: { de: 'r = 10^(9,0 − 9,4) ≈ 0,398, also f = 0,398 / 1,398 ≈ 28 %. Die 40 % sind das Verhältnis rosa zu farblos, nicht der Anteil.', zh: 'r = 10^(9.0 − 9.4) ≈ 0.398，所以 f = 0.398 / 1.398 ≈ 28 %。40 % 是粉红与无色之比，不是比例。', en: 'r = 10^(9.0 − 9.4) ≈ 0.398, so f = 0.398 / 1.398 ≈ 28 %. The 40 % is the ratio of pink to colourless, not the share.' }
    },
    {
      q: { de: 'Zu einer pinken Lösung (pH 11) gibst du Säure, bis pH 7 erreicht ist. Warum verschwindet die Farbe?', zh: '向粉红色溶液（pH 11）中加酸，直到 pH 7。颜色为什么消失？', en: 'You add acid to a pink solution (pH 11) until pH 7 is reached. Why does the colour vanish?' },
      options: [
        { de: 'Die Moleküle nehmen Protonen auf, der Lacton-Ring schließt sich, und das große konjugierte System wird unterbrochen.', zh: '分子接受质子，内酯环闭合，大的共轭体系被打断。', en: 'The molecules take up protons, the lactone ring closes and the large conjugated system is interrupted.' },
        { de: 'Die Säure zerstört die Benzolringe.', zh: '酸破坏了苯环。', en: 'The acid destroys the benzene rings.' },
        { de: 'Die Moleküle absorbieren jetzt alle Farben gleich stark.', zh: '分子现在同等强度地吸收所有颜色。', en: 'The molecules now absorb all colours equally strongly.' }
      ],
      answer: 0,
      explain: { de: 'Der Vorgang ist umkehrbar. Die Lacton-Form hat ein sp³-Atom in der Mitte und absorbiert nur UV-Licht.', zh: '这个过程是可逆的。内酯式中心是 sp³ 原子，只吸收紫外光。', en: 'The process is reversible. The lactone form has an sp³ atom in the middle and absorbs only UV light.' }
    },
    {
      q: { de: 'Eine frische Bruchfläche von Beton wird mit Phenolphthalein-Lösung besprüht: Außen bleibt sie farblos, innen wird sie pink. Was folgt daraus?', zh: '向混凝土的新鲜断面喷酚酞溶液：外层仍无色，内部变成粉红色。由此能得出什么？', en: 'A freshly broken concrete surface is sprayed with phenolphthalein solution: the outside stays colourless, the inside turns pink. What follows?' },
      options: [
        { de: 'Außen ist der pH-Wert gesunken (unter etwa 8,4), innen ist der Beton noch deutlich basisch.', zh: '外层的 pH 已经下降（低于约 8.4），内部混凝土仍明显呈碱性。', en: 'Outside the pH has dropped (below about 8.4), inside the concrete is still clearly basic.' },
        { de: 'Außen ist der Beton sicher sauer.', zh: '外层混凝土一定呈酸性。', en: 'The outer concrete is certainly acidic.' },
        { de: 'Innen beträgt der pH-Wert genau 9,4.', zh: '内部的 pH 值正好是 9.4。', en: 'Inside the pH is exactly 9.4.' }
      ],
      answer: 0,
      explain: { de: 'Farblos bedeutet nur „unterhalb des Umschlags“, das kann auch neutral oder schwach basisch sein. Pink zeigt einen pH-Wert darüber, aber keinen genauen Wert.', zh: '无色只表示“低于变色范围”，也可能是中性或弱碱性。粉红色表示 pH 高于变色点，但不给出准确数值。', en: 'Colourless only means "below the transition", which can also be neutral or weakly basic. Pink shows a pH above it, but not an exact value.' }
    }
  ],
  ledger: [
    { v: 0, calc: () => Math.round(100 / (1 + Math.pow(10, 9.4 - 7))), note: 'pink share at pH 7 (rounded)' },
    { v: 6, calc: () => Math.round(100 / (1 + Math.pow(10, 9.4 - 8.2))), note: 'share at pH 8.2' },
    { v: 9, calc: () => Math.round(100 / (1 + Math.pow(10, 9.4 - 8.4))), note: 'share at pH 8.4' },
    { v: 50, calc: () => 100 / (1 + Math.pow(10, 0)), note: 'share at pH 9.4' },
    { v: 86, calc: () => Math.round(100 / (1 + Math.pow(10, 9.4 - 10.2))), note: 'share at pH 10.2' },
    { v: 91, calc: () => Math.round(100 / (1 + Math.pow(10, 9.4 - 10.4))), note: 'share at pH 10.4' },
    { v: 98, calc: () => Math.round(100 / (1 + Math.pow(10, 9.4 - 11))), note: 'share at pH 11' },
    { v: 4, calc: () => Math.round(100 / (1 + Math.pow(10, 9.4 - 8))), note: 'share at pH 8' },
    { v: 90, calc: () => 100 * 9 / (1 + 9), note: '90 % at r = 9' },
    { v: 10, calc: () => Math.pow(10, 10.4 - 9.4), approx: true, note: 'r at pH 10.4' },
    { v: 0.1, calc: () => Math.pow(10, 8.4 - 9.4), approx: true, note: 'r at pH 8.4' },
    { v: 1.1, calc: () => 1 + 0.1, note: '1 + r at pH 8.4' },
    { v: 11, calc: () => 1 + 10, note: '1 + r at pH 10.4' },
    { v: 9, calc: () => 90 / 10, note: 'r for 90 %' },
    { v: 10.35, calc: () => 9.4 + Math.log10(9), approx: true, note: 'pH for 90 %' },
    { v: 28, calc: () => Math.round(100 / (1 + Math.pow(10, 0.4))), note: 'quiz 1: share at pH 9.0' },
    { v: 0.398, calc: () => Math.pow(10, -0.4), approx: true, note: 'quiz 1: r' },
    { v: 1.398, calc: () => 1 + Math.pow(10, -0.4), approx: true, note: 'quiz 1: 1 + r' },
    { v: 40, calc: () => Math.round(100 * Math.pow(10, -0.4)), note: 'quiz 1: ratio pink : colourless in %' }
  ]
});
