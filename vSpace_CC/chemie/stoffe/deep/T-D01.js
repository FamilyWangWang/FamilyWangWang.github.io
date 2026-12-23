/* T-D01 · Wissen: Massenspektrometrie und Isotope / 质谱法与同位素 / Mass spectrometry and isotopes */
Lab.deep({
  id: 'T-D01',
  lead: {
    de: 'Ein [[massenspektrometer|Massenspektrometer]] „wiegt“ Teilchen: Es macht aus Molekülen [[ion|Ionen]] und sortiert sie nach dem Verhältnis Masse zu Ladung m/z. Aus der Lage und der Höhe der Peaks liest man Molekülmasse, Bruchstücke und [[isotop|Isotope]] ab.',
    zh: '[[massenspektrometer]]能给微粒“称重”：它把分子变成[[ion]]，再按质量与电荷之比 m/z 分开。从峰的位置和高度可以读出分子质量、碎片和[[isotop]]。',
    en: 'A [[massenspektrometer|mass spectrometer]] "weighs" particles: it turns molecules into [[ion|ions]] and sorts them by their mass-to-charge ratio m/z. From the position and height of the peaks you read molecular mass, fragments and [[isotop|isotopes]].'
  },
  seen: {
    de: `Im Labor siehst du das schematische Modell eines Geräts, in dem die Ionen Halbkreise fliegen, und darunter das **Massenspektrum**: Balken über m/z. Der höchste Balken hat immer den Wert 100 %, die anderen werden daran gemessen.

Zuerst war **Ethanol** (M = 46 g/mol) eingestellt. Die Anzeige nennt sechs Peaks: 15 (8 %), 27 (22 %), 29 (25 %), 31 (100 %), 45 (50 %) und 46 (22 %). Der Peak bei 46 ist das Molekül-Ion, der höchste Peak bei 31 (CH₂OH⁺) der Basispeak.

Dann hast du Chlorwasserstoff HCl gewählt, für Cl₂ und Br₂ vorhergesagt und überprüft und zuletzt den unbekannten Stoff gefunden. Bei diesen vier Stoffen zeigt das Modell nur die Molekül-Ionen:

<table><tr><th>Stoff</th><th>Peaks: m/z (Höhe)</th><th>Muster</th></tr><tr><td>HCl</td><td>36 (100 %), 38 (32 %)</td><td>etwa 3 : 1</td></tr><tr><td>Cl₂</td><td>70 (100 %), 72 (64 %), 74 (10 %)</td><td>etwa 9 : 6 : 1</td></tr><tr><td>Br₂</td><td>158 (51 %), 160 (100 %), 162 (49 %)</td><td>etwa 1 : 2 : 1</td></tr><tr><td>CH₃Br</td><td>94 (100 %), 96 (97 %)</td><td>etwa 1 : 1</td></tr></table>

Der unbekannte Stoff mit zwei fast gleich hohen Peaks bei 94 und 96 war also Brommethan CH₃Br.`,
    zh: `实验室里是一台仪器的示意模型，离子在其中沿半圆飞行；下面是**质谱图**：以 m/z 为横轴的柱子。最高的柱子总是记为 100 %，其他柱子以它为标准。

起初选的是**乙醇**（M = 46 g/mol）。读数给出六个峰：15（8 %）、27（22 %）、29（25 %）、31（100 %）、45（50 %）和 46（22 %）。46 处是分子离子峰，最高的 31 处（CH₂OH⁺）是基峰。

接着你选了氯化氢 HCl，对 Cl₂ 和 Br₂ 先预测再检验，最后找出了未知物质。对这四种物质，模型只显示分子离子：

<table><tr><th>物质</th><th>峰：m/z（高度）</th><th>峰型</th></tr><tr><td>HCl</td><td>36（100 %）、38（32 %）</td><td>约 3 : 1</td></tr><tr><td>Cl₂</td><td>70（100 %）、72（64 %）、74（10 %）</td><td>约 9 : 6 : 1</td></tr><tr><td>Br₂</td><td>158（51 %）、160（100 %）、162（49 %）</td><td>约 1 : 2 : 1</td></tr><tr><td>CH₃Br</td><td>94（100 %）、96（97 %）</td><td>约 1 : 1</td></tr></table>

可见，在 94 和 96 处有两个几乎等高峰的未知物质就是溴甲烷 CH₃Br。`,
    en: `In the lab you see the schematic model of an instrument in which the ions fly along semicircles, and below it the **mass spectrum**: bars over m/z. The tallest bar is always set to 100 %, and the others are measured against it.

First **ethanol** (M = 46 g/mol) was selected. The readout lists six peaks: 15 (8 %), 27 (22 %), 29 (25 %), 31 (100 %), 45 (50 %) and 46 (22 %). The peak at 46 is the molecular ion, the tallest one at 31 (CH₂OH⁺) is the base peak.

Then you chose hydrogen chloride HCl, predicted and checked Cl₂ and Br₂, and finally found the unknown substance. For these four substances the model shows only the molecular ions:

<table><tr><th>Substance</th><th>Peaks: m/z (height)</th><th>Pattern</th></tr><tr><td>HCl</td><td>36 (100 %), 38 (32 %)</td><td>about 3 : 1</td></tr><tr><td>Cl₂</td><td>70 (100 %), 72 (64 %), 74 (10 %)</td><td>about 9 : 6 : 1</td></tr><tr><td>Br₂</td><td>158 (51 %), 160 (100 %), 162 (49 %)</td><td>about 1 : 2 : 1</td></tr><tr><td>CH₃Br</td><td>94 (100 %), 96 (97 %)</td><td>about 1 : 1</td></tr></table>

So the unknown substance with two almost equally tall peaks at 94 and 96 was bromomethane CH₃Br.`
  },
  why: {
    de: `**1. Ionisieren.** Im Vakuum treffen schnelle Elektronen auf die gasförmigen Moleküle und schlagen ein Elektron heraus. Es entsteht das Molekül-Ion M⁺ mit fast derselben Masse wie das Molekül. Oft bekommt es dabei so viel Energie, dass Bindungen brechen. Nur die geladenen Bruchstücke werden nachgewiesen, die ungeladenen nicht. Bei Ethanol passt das so: 45 ist M⁺ ohne ein H-Atom, 31 ist M⁺ ohne die CH₃-Gruppe, 15 ist CH₃⁺, und bei 29 liegen zwei Ionen: C₂H₅⁺ und CHO⁺.

**2. Beschleunigen.** Eine Spannung beschleunigt alle Ionen. Bei gleicher Ladung bekommen alle dieselbe Bewegungsenergie. Schwere Ionen sind deshalb langsamer.

**3. Ablenken.** Im [[magnetfeld|Magnetfeld]] wirkt die [[lorentzkraft|Lorentzkraft]] immer quer zur Bewegung und zwingt die Ionen auf eine Kreisbahn. Schwere Ionen sind zwar langsamer, ihr Impuls m · v ist aber trotzdem größer. Außerdem ist bei gleicher Ladung die Lorentzkraft q · v · B auf sie kleiner. Beides führt dazu, dass sie größere Kreise fliegen: r = m · v / (q · B).

**4. Zählen.** Ein Detektor misst, wie viele Ionen bei jedem m/z ankommen. Daraus entsteht das Spektrum.

**Wichtig zum Modell:** Die Halbkreise sind absichtlich auseinandergezogen. In Wirklichkeit unterscheiden sich die Radien für m/z = 36 und 38 nur um knapp 3 %.

**Isotope.** Isotope sind Atome desselben Elements mit gleich vielen Protonen, aber verschieden vielen Neutronen. ³⁵Cl und ³⁷Cl reagieren chemisch praktisch gleich, wiegen aber verschieden. Das Gerät sortiert einzelne Ionen und keine Mittelwerte, deshalb erscheinen beide getrennt. Weil ein Bromatom etwa gleich oft als ⁷⁹Br oder ⁸¹Br vorkommt, verrät das Höhenmuster der Peaks, wie viele solche Atome im Molekül stecken.`,
    zh: `**1. 电离。** 在真空中，高速电子撞击气态分子，打出一个电子，生成分子离子 M⁺，其质量与分子几乎相同。它常常因此获得很多能量，以致化学键断裂。只有带电的碎片能被检测到，不带电的不能。乙醇正是如此：45 是 M⁺ 少一个 H 原子，31 是 M⁺ 少一个 CH₃ 基团，15 是 CH₃⁺，而 29 处有两种离子：C₂H₅⁺ 和 CHO⁺。

**2. 加速。** 电压使所有离子加速。电荷相同时，它们获得相同的动能，所以重离子更慢。

**3. 偏转。** 在[[magnetfeld]]中，[[lorentzkraft]]总是垂直于运动方向，迫使离子做圆周运动。重离子虽然较慢，但动量 m · v 仍然更大；而且电荷相同时，它受到的洛伦兹力 q · v · B 更小。两者都使它的圆周更大：r = m · v / (q · B)。

**4. 计数。** 检测器测出每个 m/z 到达多少离子，由此得到质谱图。

**关于模型的要点：** 半圆是故意拉开的。实际上 m/z = 36 和 38 的半径只相差不到 3 %。

**同位素。** 同位素是同一元素的原子，质子数相同而中子数不同。³⁵Cl 和 ³⁷Cl 的化学反应几乎一样，质量却不同。仪器分拣的是单个离子而不是平均值，所以两者分开出现。由于一个溴原子是 ⁷⁹Br 或 ⁸¹Br 的机会差不多，峰高的样式就能说明分子中有几个这样的原子。`,
    en: `**1. Ionising.** In a vacuum, fast electrons hit the gaseous molecules and knock out one electron. This gives the molecular ion M⁺ with almost the same mass as the molecule. Often it gets so much energy that bonds break. Only the charged fragments are detected, not the uncharged ones. For ethanol this fits: 45 is M⁺ without one H atom, 31 is M⁺ without the CH₃ group, 15 is CH₃⁺, and at 29 there are two ions: C₂H₅⁺ and CHO⁺.

**2. Accelerating.** A voltage accelerates all ions. At equal charge they all get the same kinetic energy. Heavy ions are therefore slower.

**3. Deflecting.** In the [[magnetfeld|magnetic field]] the [[lorentzkraft|Lorentz force]] always acts at right angles to the motion and forces the ions onto a circular path. Heavy ions are slower, but their momentum m · v is still larger. In addition, at equal charge the Lorentz force q · v · B on them is smaller. Both make them fly larger circles: r = m · v / (q · B).

**4. Counting.** A detector measures how many ions arrive at each m/z. This gives the spectrum.

**Important about the model:** the semicircles are spread apart on purpose. In reality the radii for m/z = 36 and 38 differ by only just under 3 %.

**Isotopes.** Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. ³⁵Cl and ³⁷Cl react practically alike but have different masses. The instrument sorts single ions, not averages, so both appear separately. Since a bromine atom is about equally often ⁷⁹Br or ⁸¹Br, the pattern of peak heights reveals how many such atoms the molecule contains.`
  },
  formula: {
    intro: {
      de: 'Ein Ion mit Masse m und Ladung q wird mit der Spannung U aus der Ruhe beschleunigt: q · U = ½ · m · v². Im Magnetfeld B (senkrecht zur Bewegung) liefert die Lorentzkraft die Zentripetalkraft: q · v · B = m · v² / r. Löst man die zweite Gleichung nach v auf und setzt in die erste ein, erhält man das Verhältnis m/q. Für die Isotopenmuster gilt zusätzlich: Die Wahrscheinlichkeiten unabhängiger Atome werden multipliziert. Dabei ist a der Anteil des leichten und b der des schweren Isotops.',
      zh: '质量为 m、电荷为 q 的离子从静止经电压 U 加速：q · U = ½ · m · v²。在磁场 B（与运动方向垂直）中，洛伦兹力提供向心力：q · v · B = m · v² / r。由第二个方程解出 v，代入第一个方程，就得到 m/q。对同位素峰型还有一条：相互独立的原子，概率相乘。其中 a 是轻同位素的比例，b 是重同位素的比例。',
      en: 'An ion with mass m and charge q is accelerated from rest by the voltage U: q · U = ½ · m · v². In the magnetic field B (at right angles to the motion) the Lorentz force provides the centripetal force: q · v · B = m · v² / r. Solving the second equation for v and inserting it into the first gives m/q. For the isotope patterns there is one more rule: the probabilities of independent atoms are multiplied. Here a is the share of the light and b that of the heavy isotope.'
    },
    eq: 'm / q = B² · r² / (2 · U)    r = √(2 · m · U / q) / B    (a + b)² = a² + 2ab + b²',
    read: {
      de: 'm durch q gleich B Quadrat mal r Quadrat durch 2 U. r gleich Wurzel aus 2 m U durch q, geteilt durch B.',
      zh: 'm 除以 q 等于 B 的平方乘 r 的平方除以 2U。r 等于根号下 2mU 除以 q，再除以 B。',
      en: 'm over q equals B squared times r squared over 2 U. r equals the square root of 2 m U over q, divided by B.'
    },
    symbols: [
      ['m', { de: 'Masse des Ions in kg (1 u = 1,66 · 10⁻²⁷ kg)', zh: '离子质量，单位 kg（1 u = 1.66 × 10⁻²⁷ kg）', en: 'mass of the ion in kg (1 u = 1.66 · 10⁻²⁷ kg)' }],
      ['q = z · e', { de: 'Ladung des Ions in C; z = Ladungszahl, e = [[elementarladung|Elementarladung]]', zh: '离子电荷，单位 C；z 为电荷数，e 为[[elementarladung]]', en: 'charge of the ion in C; z = charge number, e = [[elementarladung|elementary charge]]' }],
      ['U', { de: 'Beschleunigungsspannung in V', zh: '加速电压，单位 V', en: 'accelerating voltage in V' }],
      ['B', { de: 'magnetische Flussdichte in T', zh: '磁感应强度，单位 T', en: 'magnetic flux density in T' }],
      ['r', { de: 'Bahnradius in m', zh: '轨道半径，单位 m', en: 'path radius in m' }],
      ['a, b', { de: 'Anteile der beiden Isotope (a + b = 1)', zh: '两种同位素的比例（a + b = 1）', en: 'shares of the two isotopes (a + b = 1)' }]
    ],
    example: {
      de: `**Radien** (angenommene Werte, nicht die des Modells): U = 2000 V, B = 0,20 T, z = 1. Für HCl⁺ mit m = 36 u ergibt sich r ≈ 19,3 cm, mit 38 u ist r ≈ 19,8 cm. Nach dem Halbkreis liegen die Auftreffpunkte (Abstand 2r) etwa 1,1 cm auseinander.

**Peakhöhen von Cl₂** mit a = 0,758 und b = 0,242:

a² = 0,575 · 2ab = 0,367 · b² = 0,059

Auf den höchsten Peak bezogen: 100 %, 0,367 / 0,575 ≈ **64 %** und 0,059 / 0,575 ≈ **10 %**. Die Regel 9 : 6 : 1 rundet a zu ¾ und b zu ¼ und ist deshalb nur eine Näherung.`,
      zh: `**半径**（假设的数值，并非模型的数值）：U = 2000 V，B = 0.20 T，z = 1。对 m = 36 u 的 HCl⁺，r ≈ 19.3 cm；38 u 时 r ≈ 19.8 cm。飞过半圆后，落点（距离 2r）大约相隔 1.1 cm。

**Cl₂ 的峰高**，a = 0.758，b = 0.242：

a² = 0.575 · 2ab = 0.367 · b² = 0.059

以最高峰为标准：100 %，0.367 / 0.575 ≈ **64 %**，0.059 / 0.575 ≈ **10 %**。“9 : 6 : 1”把 a 近似为 ¾、b 近似为 ¼，所以只是近似值。`,
      en: `**Radii** (assumed values, not those of the model): U = 2000 V, B = 0.20 T, z = 1. For HCl⁺ with m = 36 u you get r ≈ 19.3 cm, with 38 u it is r ≈ 19.8 cm. After the semicircle the landing points (distance 2r) are about 1.1 cm apart.

**Peak heights of Cl₂** with a = 0.758 and b = 0.242:

a² = 0.575 · 2ab = 0.367 · b² = 0.059

Relative to the tallest peak: 100 %, 0.367 / 0.575 ≈ **64 %** and 0.059 / 0.575 ≈ **10 %**. The rule 9 : 6 : 1 rounds a to ¾ and b to ¼ and is therefore only an approximation.`
    },
    deeper: {
      de: 'Die mittlere Atommasse ist ein gewichteter Mittelwert: 0,758 · 34,97 u + 0,242 · 36,97 u ≈ 35,45 u. Mit den gerundeten Massenzahlen 35 und 37 erhielte man 35,48. Die genaue Isotopenmasse ist keine ganze Zahl. Hochauflösende Geräte nutzen das und unterscheiden sogar CO und N₂, die beide bei m/z = 28 liegen.',
      zh: '平均原子质量是加权平均值：0.758 × 34.97 u + 0.242 × 36.97 u ≈ 35.45 u。用取整的质量数 35 和 37 会得到 35.48。同位素的精确质量并不是整数。高分辨仪器利用这一点，甚至能区分同在 m/z = 28 处的 CO 和 N₂。',
      en: 'The average atomic mass is a weighted mean: 0.758 · 34.97 u + 0.242 · 36.97 u ≈ 35.45 u. With the rounded mass numbers 35 and 37 you would get 35.48. The exact isotope mass is not a whole number. High-resolution instruments use this and can even tell CO and N₂ apart, which both lie at m/z = 28.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der höchste Peak gehört immer zum ganzen Molekül.“', zh: '“最高的峰总是整个分子的峰。”', en: '"The tallest peak always belongs to the whole molecule."' },
      fix: {
        de: 'Der höchste Peak ist der Basispeak, also das häufigste nachgewiesene Ion. Bei Ethanol ist das das Bruchstück bei 31 (100 %), das Molekül-Ion bei 46 erreicht nur 22 %.',
        zh: '最高的峰是基峰，即检测到数量最多的离子。乙醇的基峰是 31 处的碎片（100 %），46 处的分子离子只有 22 %。',
        en: 'The tallest peak is the base peak, the most frequent ion detected. For ethanol it is the fragment at 31 (100 %), while the molecular ion at 46 reaches only 22 %.'
      }
    },
    {
      claim: { de: '„Es gibt Chloratome mit der Masse 35,45 u.“', zh: '“存在质量为 35.45 u 的氯原子。”', en: '"There are chlorine atoms with a mass of 35.45 u."' },
      fix: {
        de: 'Jedes Chloratom ist entweder ³⁵Cl oder ³⁷Cl. 35,45 u ist nur der Mittelwert über sehr viele Atome. Deshalb hat das Spektrum von HCl Peaks bei 36 und 38, aber keinen dazwischen bei etwa 36,5.',
        zh: '每个氯原子不是 ³⁵Cl 就是 ³⁷Cl。35.45 u 只是大量原子的平均值。所以 HCl 的质谱在 36 和 38 处有峰，而中间约 36.5 处没有。',
        en: 'Every chlorine atom is either ³⁵Cl or ³⁷Cl. 35.45 u is only the average over very many atoms. That is why the spectrum of HCl has peaks at 36 and 38 but none in between at about 36.5.'
      }
    },
    {
      claim: { de: '„Cl₂ hat nur die Peaks 70 und 74, weil es zwei Isotope gibt.“', zh: '“有两种同位素，所以 Cl₂ 只有 70 和 74 两个峰。”', en: '"Cl₂ has only the peaks 70 and 74 because there are two isotopes."' },
      fix: {
        de: 'Ein Molekül hat zwei Atome, die verschieden sein dürfen. Die Mischung ³⁵Cl³⁷Cl liegt bei 72, und sie entsteht auf zwei Wegen.',
        zh: '一个分子有两个原子，它们可以不同。混合的 ³⁵Cl³⁷Cl 位于 72，而且有两种组成方式。',
        en: 'A molecule has two atoms, and they may differ. The mixed ³⁵Cl³⁷Cl lies at 72, and it can arise in two ways.'
      }
    },
    {
      claim: { de: '„m/z ist immer die Masse des Teilchens in u.“', zh: '“m/z 总是等于微粒以 u 为单位的质量。”', en: '"m/z is always the mass of the particle in u."' },
      fix: {
        de: 'Das stimmt nur für einfach geladene Ionen (z = 1). Ein zweifach geladenes Ion der Masse 46 u erscheint bei m/z = 23.',
        zh: '只有单电荷离子（z = 1）才是这样。质量为 46 u 的二价离子出现在 m/z = 23。',
        en: 'That is true only for singly charged ions (z = 1). A doubly charged ion of mass 46 u appears at m/z = 23.'
      }
    }
  ],
  life: {
    de: `**Dopingkontrolle und Umweltanalytik:** Oft trennt zuerst eine [[chromatographie|Chromatographie]] das Gemisch, dann erkennt das Massenspektrometer jeden Stoff an seinem Muster.

**Neugeborenenscreening:** Aus wenigen Tropfen Blut lassen sich mit Massenspektrometern mehrere angeborene Stoffwechselkrankheiten früh erkennen.

**Raumfahrt:** Die europäische Sonde Rosetta hatte Massenspektrometer an Bord. Sie bestimmten am Kometen 67P das Verhältnis von schwerem zu gewöhnlichem Wasserstoff.

**Altersbestimmung:** Bei der Radiokarbonmethode kann ein spezielles Massenspektrometer die seltenen ¹⁴C-Atome direkt zählen.

Im nächsten Thema, **Phasendiagramme von Wasser und Kohlenstoffdioxid**, geht es darum, bei welchem Druck und welcher Temperatur ein Stoff fest, flüssig oder gasförmig ist.`,
    zh: `**兴奋剂检测与环境分析：** 常常先用[[chromatographie]]分离混合物，再由质谱仪根据峰型识别每种物质。

**新生儿筛查：** 只需几滴血，用质谱仪就能及早发现多种先天性代谢疾病。

**航天：** 欧洲探测器“罗塞塔”载有质谱仪，在 67P 彗星上测定了重氢与普通氢的比例。

**年代测定：** 在放射性碳定年法中，一种特殊的质谱仪可以直接数出稀少的 ¹⁴C 原子。

下一个主题**水和二氧化碳的相图**讨论物质在什么压强和温度下是固态、液态或气态。`,
    en: `**Doping control and environmental analysis:** often [[chromatographie|chromatography]] first separates the mixture, then the mass spectrometer recognises each substance by its pattern.

**Newborn screening:** from a few drops of blood, mass spectrometers can detect several inborn metabolic diseases early.

**Space travel:** the European probe Rosetta carried mass spectrometers. At comet 67P they determined the ratio of heavy to ordinary hydrogen.

**Dating:** in radiocarbon dating, a special mass spectrometer can count the rare ¹⁴C atoms directly.

The next topic, **Phase diagrams of water and carbon dioxide**, is about the pressures and temperatures at which a substance is solid, liquid or gaseous.`
  },
  quiz: [
    {
      q: { de: 'Ein Stoff liefert nur Molekül-Ionen (einfach geladen) bei m/z = 50 und 52 im Verhältnis etwa 3 : 1. Er enthält C, H und Cl. Welcher ist es?', zh: '某物质只给出单电荷分子离子峰，m/z = 50 和 52，比例约 3 : 1。它含 C、H 和 Cl。它是什么？', en: 'A substance gives only molecular ions (singly charged) at m/z = 50 and 52 in a ratio of about 3 : 1. It contains C, H and Cl. Which is it?' },
      options: [
        { de: 'Chlormethan CH₃Cl', zh: '氯甲烷 CH₃Cl', en: 'Chloromethane CH₃Cl' },
        { de: 'Dichlormethan CH₂Cl₂', zh: '二氯甲烷 CH₂Cl₂', en: 'Dichloromethane CH₂Cl₂' },
        { de: 'Chlorethan C₂H₅Cl', zh: '氯乙烷 C₂H₅Cl', en: 'Chloroethane C₂H₅Cl' }
      ],
      answer: 0,
      explain: { de: '3 : 1 bedeutet ein Cl-Atom; 50 − 35 = 15, also CH₃. Chlorethan läge bei 64 und 66.', zh: '3 : 1 表示含一个 Cl 原子；50 − 35 = 15，即 CH₃。氯乙烷应在 64 和 66。', en: '3 : 1 means one Cl atom; 50 − 35 = 15, so CH₃. Chloroethane would be at 64 and 66.' }
    },
    {
      q: { de: 'Zwei einfach geladene Ionen mit 20 u und 80 u werden mit derselben Spannung beschleunigt und laufen im selben Magnetfeld. Wie groß ist der Radius des schweren Ions im Vergleich zum leichten?', zh: '质量 20 u 和 80 u 的两个单电荷离子经相同电压加速，在同一磁场中运动。重离子的半径是轻离子的几倍？', en: 'Two singly charged ions of 20 u and 80 u are accelerated by the same voltage and move in the same magnetic field. How large is the radius of the heavy ion compared with the light one?' },
      options: [
        { de: '2-mal so groß', zh: '2 倍', en: '2 times as large' },
        { de: '4-mal so groß', zh: '4 倍', en: '4 times as large' },
        { de: 'halb so groß', zh: '一半', en: 'half as large' }
      ],
      answer: 0,
      explain: { de: 'r ist proportional zu √m, und √(80/20) = 2.', zh: 'r 与 √m 成正比，√(80/20) = 2。', en: 'r is proportional to √m, and √(80/20) = 2.' }
    },
    {
      q: { de: 'Ein Element X hat zwei Isotope: ¹⁰X (20 %) und ¹¹X (80 %). Wie ist das Höhenverhältnis der Molekül-Ionen von X₂ bei m/z = 20, 21 und 22?', zh: '某元素 X 有两种同位素：¹⁰X（20 %）和 ¹¹X（80 %）。X₂ 的分子离子在 m/z = 20、21、22 处的高度之比是多少？', en: 'An element X has two isotopes: ¹⁰X (20 %) and ¹¹X (80 %). What is the height ratio of the molecular ions of X₂ at m/z = 20, 21 and 22?' },
      options: [
        { de: '1 : 8 : 16', zh: '1 : 8 : 16', en: '1 : 8 : 16' },
        { de: '1 : 4 : 16', zh: '1 : 4 : 16', en: '1 : 4 : 16' },
        { de: '1 : 2 : 1', zh: '1 : 2 : 1', en: '1 : 2 : 1' }
      ],
      answer: 0,
      explain: { de: '0,2² : 2 · 0,2 · 0,8 : 0,8² = 0,04 : 0,32 : 0,64 = 1 : 8 : 16. Bei 1 : 4 : 16 fehlt der Faktor 2.', zh: '0.2² : 2 × 0.2 × 0.8 : 0.8² = 0.04 : 0.32 : 0.64 = 1 : 8 : 16。1 : 4 : 16 漏掉了因子 2。', en: '0.2² : 2 · 0.2 · 0.8 : 0.8² = 0.04 : 0.32 : 0.64 = 1 : 8 : 16. In 1 : 4 : 16 the factor 2 is missing.' }
    }
  ],
  ledger: [
    { v: 32, calc: () => Math.round(24.2 / 75.8 * 100), note: 'HCl 38' },
    { v: 64, calc: () => Math.round(2 * 0.242 / 0.758 * 100), note: 'Cl2 72' },
    { v: 10, calc: () => Math.round((0.242 / 0.758) ** 2 * 100), note: 'Cl2 74' },
    { v: 51, calc: () => Math.round(0.5069 / (2 * 0.4931) * 100), note: 'Br2 158' },
    { v: 49, calc: () => Math.round(0.4931 / (2 * 0.5069) * 100), note: 'Br2 162' },
    { v: 97, calc: () => Math.round(0.4931 / 0.5069 * 100), note: 'CH3Br 96' },
    { v: 3, calc: () => (Math.sqrt(38 / 36) - 1) * 100, approx: true, note: 'radius difference in %' },
    { v: 19.3, calc: () => Math.sqrt(2 * 36 * 1.66054e-27 * 2000 / 1.60218e-19) / 0.2 * 100, note: 'r 36 u, cm' },
    { v: 19.8, calc: () => Math.sqrt(2 * 38 * 1.66054e-27 * 2000 / 1.60218e-19) / 0.2 * 100, note: 'r 38 u, cm' },
    { v: 1.1, calc: () => 2 * (Math.sqrt(38) - Math.sqrt(36)) * Math.sqrt(2 * 1.66054e-27 * 2000 / 1.60218e-19) / 0.2 * 100, note: 'landing distance cm' },
    { v: 0.575, calc: () => 0.758 ** 2, note: 'a²' },
    { v: 0.367, calc: () => 2 * 0.758 * 0.242, note: '2ab' },
    { v: 0.059, calc: () => 0.242 ** 2, note: 'b²' },
    { v: 35.45, calc: () => 0.758 * 34.969 + 0.242 * 36.966, note: 'mean atomic mass Cl' },
    { v: 35.48, calc: () => 0.758 * 35 + 0.242 * 37, note: 'with mass numbers' },
    { v: 36.5, calc: () => 35.45 + 1.008, approx: true, note: 'mean molar mass HCl' },
    { v: 23, calc: () => 46 / 2, note: 'doubly charged' }
  ]
});
