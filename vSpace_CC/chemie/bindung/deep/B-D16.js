/* B-D16 · Wissen: Benzol im MO-Bild / 分子轨道中的苯 / Benzene in the MO picture */
Lab.deep({
  id: 'B-D16',
  lead: {
    de: '[[benzol|Benzol]] ist ungewöhnlich stabil, weil sich seine sechs π-Elektronen über den ganzen Ring verteilen. Das **Hückel-Modell** erklärt das mit π-Molekülorbitalen und liefert eine einfache Regel: Ebene, durchkonjugierte Ringe mit **4n + 2** π-Elektronen sind **aromatisch**.',
    zh: '[[benzol|苯]]异常稳定，因为它的六个 π 电子分布在整个环上。**休克尔模型**用 π 分子轨道解释这一点，并给出一条简单的规则：平面的、完全共轭的环，含 **4n + 2** 个 π 电子时具有**芳香性**。',
    en: '[[benzol|Benzene]] is unusually stable because its six π electrons spread over the whole ring. The **Hückel model** explains this with π molecular orbitals and gives a simple rule: planar, fully conjugated rings with **4n + 2** π electrons are **aromatic**.'
  },
  seen: {
    de: `Zuerst hast du das tiefste π-[[molekuelorbital|Molekülorbital]] von Benzol gesehen: An allen sechs C-Atomen zeigt die gleiche Farbe (blau) nach oben. Dann bist du alle sechs MOs durchgegangen. Die violetten Flächen sind die [[knotenflaeche|Knotenflächen]] senkrecht zum Ring. Die Ringebene, die jedes π-MO als Knoten hat, wird dabei nicht mitgezählt.

<table><tr><th>MO</th><th>Energie</th><th>Knotenebenen</th><th>Elektronen</th></tr><tr><td>1</td><td>α + 2β</td><td>0</td><td>2</td></tr><tr><td>2 und 3</td><td>α + β</td><td>1</td><td>je 2</td></tr><tr><td>4 und 5</td><td>α − β</td><td>2</td><td>je 0</td></tr><tr><td>6</td><td>α − 2β</td><td>3</td><td>0</td></tr></table>

In den MOs 3 und 5 tragen zwei gegenüberliegende Atome gar keine Lappen: Dort geht eine Knotenebene mitten durch das Atom.

Im Energieschema stand: π-Energie 6α + 8β, für isolierte C=C-Bindungen 6α + 6β, Delokalisierung 2β.

Danach hast du vorhergesagt, was beim quadratischen Cyclobutadien passiert, und es geprüft: π-Energie 4α + 4β, Delokalisierung 0, und in zwei MOs mit der Energie α sitzt je ein einzelnes Elektron.

Zum Schluss kam das offenkettige Hexatrien: π-Energie 6α + 6,99β, Delokalisierung nur 0,99β.`,
    zh: `你首先看到了苯能量最低的 π [[molekuelorbital|分子轨道]]：六个碳原子朝上的瓣颜色相同（蓝色）。然后你逐一查看了全部六个分子轨道。紫色的面是垂直于环的[[knotenflaeche|节面]]。环平面是每个 π 分子轨道都有的节面，这里不计在内。

<table><tr><th>分子轨道</th><th>能量</th><th>节面数</th><th>电子数</th></tr><tr><td>1</td><td>α + 2β</td><td>0</td><td>2</td></tr><tr><td>2 和 3</td><td>α + β</td><td>1</td><td>各 2</td></tr><tr><td>4 和 5</td><td>α − β</td><td>2</td><td>各 0</td></tr><tr><td>6</td><td>α − 2β</td><td>3</td><td>0</td></tr></table>

在分子轨道 3 和 5 中，两个相对的原子上完全没有瓣：节面正好从这个原子中间穿过。

能级图中写着：π 能量 6α + 8β，孤立的 C=C 键为 6α + 6β，离域能 2β。

接着你预测了正方形的环丁二烯会怎样，并做了验证：π 能量 4α + 4β，离域能 0，两个能量为 α 的分子轨道中各有一个单电子。

最后是开链的己三烯：π 能量 6α + 6.99β，离域能只有 0.99β。`,
    en: `First you saw the lowest π [[molekuelorbital|molecular orbital]] of benzene: at all six C atoms the same colour (blue) points upwards. Then you went through all six MOs. The violet surfaces are the [[knotenflaeche|nodal planes]] perpendicular to the ring. The ring plane, which is a node of every π MO, is not counted.

<table><tr><th>MO</th><th>energy</th><th>nodal planes</th><th>electrons</th></tr><tr><td>1</td><td>α + 2β</td><td>0</td><td>2</td></tr><tr><td>2 and 3</td><td>α + β</td><td>1</td><td>2 each</td></tr><tr><td>4 and 5</td><td>α − β</td><td>2</td><td>0 each</td></tr><tr><td>6</td><td>α − 2β</td><td>3</td><td>0</td></tr></table>

In MOs 3 and 5 two opposite atoms carry no lobes at all: there a nodal plane goes right through the atom.

The energy diagram showed: π energy 6α + 8β, for isolated C=C bonds 6α + 6β, delocalisation 2β.

After that you predicted what happens in square cyclobutadiene and checked it: π energy 4α + 4β, delocalisation 0, and two MOs with energy α hold one single electron each.

Finally came open-chain hexatriene: π energy 6α + 6.99β, delocalisation only 0.99β.`
  },
  why: {
    de: `**Woher kommen die MOs?** Jedes C-Atom im Ring bindet über [[sigma_bindung|σ-Bindungen]] an drei Nachbarn. Ein p-Orbital bleibt übrig und steht senkrecht zur Ringebene. Weil jedes p-Orbital mit beiden Nachbarn gleich gut überlappt, gibt es keinen Grund, die Elektronen zu festen Paaren zwischen zwei Atomen zu ordnen. Aus sechs p-Orbitalen entstehen sechs MOs, die jeweils den ganzen Ring erfassen.

**Warum kostet ein Knoten Energie?** Haben zwei Nachbarn dasselbe Vorzeichen, verstärken sich die Wellenfunktionen zwischen den Kernen. Das wirkt bindend. Bei entgegengesetztem Vorzeichen löschen sie sich aus. Das wirkt antibindend. Mehr Knotenebenen bedeuten mehr solche Stellen und damit höhere Energie.

**α und β.** α ist die Energie eines Elektrons in einem einzelnen p-Orbital, β beschreibt die Wechselwirkung zweier Nachbarn. β ist negativ, deshalb liegt α + 2β **unten** und α − 2β oben.

**Besetzung.** Die Elektronen füllen die MOs von unten, höchstens zwei pro MO ([[pauli_prinzip|Pauli-Prinzip]]). Bei gleicher Energie verteilen sie sich zuerst einzeln ([[hundsche_regel|Hundsche Regel]]). Bei Benzol sind genau alle bindenden MOs voll: eine abgeschlossene Schale. Bei Cyclobutadien bleibt das mittlere Paar halb leer. Stell dir Sitzreihen vor: Die unterste hat zwei Plätze, jede weitere Reihe vier. Alle besetzten Reihen sind genau dann voll, wenn 2, 6, 10 … Gäste da sind.

**Womit wird verglichen?** Eine isolierte C=C-Bindung hat im Modell die π-Energie 2α + 2β. Die **Delokalisierungsenergie** ist der Gewinn gegenüber so vielen getrennten Doppelbindungen. Experimentell zeigt er sich beim Hydrieren: Benzol setzt 208 kJ/mol frei, drei [[doppelbindung|Doppelbindungen]] wie in Cyclohexen ergäben 3 · 120 = 360 kJ/mol. Die Differenz von 152 kJ/mol, also etwa 150 kJ/mol, ist die Stabilisierung.

**Grenzen des Modells.** Hückel betrachtet nur die π-Elektronen und nur direkte Nachbarn. Die Werte sind gute Näherungen, keine genauen Messgrößen.`,
    zh: `**分子轨道从哪里来？** 环上的每个碳原子通过 [[sigma_bindung|σ 键]]与三个相邻原子结合。还剩下一个 p 轨道，垂直于环平面。由于每个 p 轨道与两侧邻居的重叠一样好，电子没有理由固定地成对待在某两个原子之间。六个 p 轨道组成六个分子轨道，每一个都覆盖整个环。

**为什么节面要付出能量？** 如果相邻两个原子符号相同，波函数在两核之间相互加强，起成键作用。符号相反时相互抵消，起反键作用。节面越多，这样的位置越多，能量也就越高。

**α 和 β。** α 是单个 p 轨道中一个电子的能量，β 描述两个相邻原子之间的相互作用。β 是负值，所以 α + 2β 在**下面**，α − 2β 在上面。

**填充。** 电子从下往上填入分子轨道，每个最多两个（[[pauli_prinzip|泡利原理]]）。能量相同时先分别单个占据（[[hundsche_regel|洪特规则]]）。苯恰好把所有成键分子轨道填满：形成闭壳层。环丁二烯中间那一对轨道只填了一半。可以想象一个看台：最下面一排有两个座位，往上每排有四个。只有当客人数为 2、6、10……时，有人坐的各排才正好坐满。

**和什么比较？** 在模型中，一个孤立的 C=C 键的 π 能量是 2α + 2β。**离域能**就是相对于同样数目的独立双键所降低的能量。实验上它体现在氢化反应中：苯放出 208 kJ/mol，而三个像环己烯那样的[[doppelbindung|双键]]应放出 3 · 120 = 360 kJ/mol。两者之差 152 kJ/mol，即约 150 kJ/mol，就是稳定化的大小。

**模型的局限。** 休克尔只考虑 π 电子，并且只考虑直接相邻的原子。所得数值是很好的近似，而不是精确的测量值。`,
    en: `**Where do the MOs come from?** Each C atom in the ring bonds to three neighbours through [[sigma_bindung|σ bonds]]. One p orbital is left over and stands perpendicular to the ring plane. Because each p orbital overlaps equally well with both neighbours, there is no reason for the electrons to form fixed pairs between two atoms. Six p orbitals give six MOs, each covering the whole ring.

**Why does a node cost energy?** If two neighbours have the same sign, the wave functions reinforce each other between the nuclei. That is bonding. With opposite signs they cancel. That is antibonding. More nodal planes mean more such places and therefore higher energy.

**α and β.** α is the energy of an electron in a single p orbital, β describes the interaction of two neighbours. β is negative, so α + 2β lies at the **bottom** and α − 2β at the top.

**Filling.** The electrons fill the MOs from below, at most two per MO ([[pauli_prinzip|Pauli principle]]). At equal energy they first occupy them singly ([[hundsche_regel|Hund's rule]]). In benzene exactly all bonding MOs are full: a closed shell. In cyclobutadiene the middle pair stays half empty. Picture rows of seats: the bottom row has two seats, every further row four. All occupied rows are exactly full only with 2, 6, 10 … guests.

**Compared with what?** In the model an isolated C=C bond has the π energy 2α + 2β. The **delocalisation energy** is the gain compared with that many separate double bonds. In experiment it shows up on hydrogenation: benzene releases 208 kJ/mol, three [[doppelbindung|double bonds]] like the one in cyclohexene would give 3 · 120 = 360 kJ/mol. The difference of 152 kJ/mol, about 150 kJ/mol, is the stabilisation.

**Limits of the model.** Hückel looks only at the π electrons and only at direct neighbours. The values are good approximations, not exact measured quantities.`
  },
  formula: {
    intro: {
      de: 'Für einen ebenen, regelmäßigen Ring aus N gleichen Atomen liefert das Hückel-Modell alle Energien mit einer Kosinusformel. Sie ist die Rechnung zum Frost-Kreis: Die Ecken des Vielecks, mit einer Ecke nach unten, geben die Höhen an.',
      zh: '对于由 N 个相同原子组成的平面正多边形环，休克尔模型用一个余弦公式给出全部能量。它就是弗罗斯特圆的计算式：多边形一个顶点朝下，各顶点给出能级高度。',
      en: 'For a planar regular ring of N equal atoms the Hückel model gives all energies with a cosine formula. It is the calculation behind the Frost circle: the corners of the polygon, one corner pointing down, give the heights.'
    },
    eq: 'Eⱼ = α + 2β · cos(2π · j / N)    E_deloc = E_π − E_iso',
    read: {
      de: 'E j gleich Alpha plus zwei Beta mal Kosinus von zwei Pi j durch N. Die Delokalisierungsenergie ist die π-Energie des Rings minus die der isolierten Doppelbindungen.',
      zh: 'E j 等于 α 加两倍 β 乘以二 π j 除以 N 的余弦。离域能等于环的 π 能量减去孤立双键的 π 能量。',
      en: 'E j equals alpha plus two beta times the cosine of two pi j over N. The delocalisation energy is the π energy of the ring minus that of the isolated double bonds.'
    },
    symbols: [
      ['Eⱼ', { de: 'Energie eines π-MOs', zh: '一个 π 分子轨道的能量', en: 'energy of a π MO' }],
      ['α', { de: 'Energie eines einzelnen p-Orbitals', zh: '单个 p 轨道的能量', en: 'energy of a single p orbital' }],
      ['β', { de: 'Wechselwirkung benachbarter p-Orbitale (negativ)', zh: '相邻 p 轨道的相互作用（负值）', en: 'interaction of neighbouring p orbitals (negative)' }],
      ['N', { de: 'Zahl der Ringatome', zh: '环上原子数', en: 'number of ring atoms' }],
      ['j', { de: 'ganze Zahl 0, ±1, ±2, …, höchstens bis N/2; bei j = N/2 nur ein Vorzeichen (nicht die MO-Nummer des Reglers)', zh: '整数 0、±1、±2……最大到 N/2；j = N/2 只取一个符号（不是滑块上的分子轨道编号）', en: 'whole number 0, ±1, ±2, …, at most N/2; only one sign for j = N/2 (not the MO number on the slider)' }],
      ['E_π, E_iso', { de: 'Summe der π-Elektronenenergien: im Ring bzw. in isolierten C=C-Bindungen', zh: 'π 电子能量之和：分别对应环和孤立的 C=C 键', en: 'sum of the π electron energies: in the ring and in isolated C=C bonds' }]
    ],
    example: {
      de: `Benzol, N = 6: j = 0 gibt cos 0° = 1, also α + 2β. j = ±1 gibt cos 60° = 0,5, also zweimal α + β. j = ±2 gibt cos 120° = −0,5, also zweimal α − β. j = 3 gibt cos 180° = −1, also α − 2β.

Sechs Elektronen: E_π = 2 · (α + 2β) + 4 · (α + β) = 6α + 8β. Damit E_deloc = (6α + 8β) − (6α + 6β) = **2β**.

Cyclobutadien, N = 4: α + 2β, zweimal α, α − 2β. E_π = 2 · (α + 2β) + 2 · α = 4α + 4β, E_deloc = **0**.`,
      zh: `苯，N = 6：j = 0 时 cos 0° = 1，即 α + 2β。j = ±1 时 cos 60° = 0.5，即两个 α + β。j = ±2 时 cos 120° = −0.5，即两个 α − β。j = 3 时 cos 180° = −1，即 α − 2β。

六个电子：E_π = 2 · (α + 2β) + 4 · (α + β) = 6α + 8β。于是 E_deloc = (6α + 8β) − (6α + 6β) = **2β**。

环丁二烯，N = 4：α + 2β、两个 α、α − 2β。E_π = 2 · (α + 2β) + 2 · α = 4α + 4β，E_deloc = **0**。`,
      en: `Benzene, N = 6: j = 0 gives cos 0° = 1, so α + 2β. j = ±1 gives cos 60° = 0.5, so α + β twice. j = ±2 gives cos 120° = −0.5, so α − β twice. j = 3 gives cos 180° = −1, so α − 2β.

Six electrons: E_π = 2 · (α + 2β) + 4 · (α + β) = 6α + 8β. So E_deloc = (6α + 8β) − (6α + 6β) = **2β**.

Cyclobutadiene, N = 4: α + 2β, α twice, α − 2β. E_π = 2 · (α + 2β) + 2 · α = 4α + 4β, E_deloc = **0**.`
    },
    deeper: {
      de: 'Für eine offene Kette aus N Atomen gilt eine andere Formel: Eₖ = α + 2β · cos(k · π / (N + 1)) mit k = 1 bis N. Beim Hexatrien (N = 6) liegen die drei besetzten MOs bei α + 1,802β, α + 1,247β und α + 0,445β. Zweimal die Summe ergibt 6α + 6,99β.',
      zh: '对于 N 个原子组成的开链，公式不同：Eₖ = α + 2β · cos(k · π / (N + 1))，k 从 1 到 N。己三烯（N = 6）的三个占据分子轨道位于 α + 1.802β、α + 1.247β 和 α + 0.445β。总和的两倍即 6α + 6.99β。',
      en: 'For an open chain of N atoms a different formula holds: Eₖ = α + 2β · cos(k · π / (N + 1)) with k = 1 to N. In hexatriene (N = 6) the three occupied MOs lie at α + 1.802β, α + 1.247β and α + 0.445β. Twice their sum gives 6α + 6.99β.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Benzol hat drei Doppel- und drei Einfachbindungen, die schnell hin und her springen.“', zh: '“苯有三个双键和三个单键，它们在快速地来回跳动。”', en: '"Benzene has three double and three single bonds that quickly jump back and forth."' },
      fix: {
        de: 'Da springt nichts. Alle sechs C–C-Bindungen sind gleich lang (etwa 139 pm, zwischen Einfach- und Doppelbindung). Die zwei Strichformeln der [[mesomerie|Mesomerie]] sind nur Hilfszeichnungen für **einen** Zustand mit [[delokalisiert|delokalisierten]] Elektronen.',
        zh: '并没有什么在跳动。六个 C–C 键长度完全相同（约 139 pm，介于单键和双键之间）。[[mesomerie|共振]]的两个结构式只是用来描绘**同一个**电子[[delokalisiert|离域]]状态的辅助图。',
        en: 'Nothing jumps. All six C–C bonds have the same length (about 139 pm, between single and double bond). The two structural formulas of [[mesomerie|resonance]] are only drawing aids for **one** state with [[delokalisiert|delocalised]] electrons.'
      }
    },
    {
      claim: { de: '„Jeder Ring mit abwechselnden Doppel- und Einfachbindungen ist aromatisch.“', zh: '“凡是单双键交替的环都有芳香性。”', en: '"Every ring with alternating double and single bonds is aromatic."' },
      fix: {
        de: 'Es zählt die Zahl der π-Elektronen. Cyclobutadien hat abwechselnde Bindungen, aber nur 4 π-Elektronen und gewinnt nichts. Außerdem muss der Ring eben sein: Cyclooctatetraen ist wannenförmig gefaltet und daher nicht aromatisch.',
        zh: '关键是 π 电子的数目。环丁二烯单双键交替，但只有 4 个 π 电子，得不到任何稳定化。此外环必须是平面的：环辛四烯折成盆形，因此没有芳香性。',
        en: 'What counts is the number of π electrons. Cyclobutadiene has alternating bonds but only 4 π electrons and gains nothing. The ring must also be planar: cyclooctatetraene is folded into a tub shape and so is not aromatic.'
      }
    },
    {
      claim: { de: '„α + 2β ist das höchste Niveau, weil da am meisten addiert wird.“', zh: '“α + 2β 是最高能级，因为加得最多。”', en: '"α + 2β is the highest level because the most is added there."' },
      fix: {
        de: 'β ist eine negative Energie. Wird 2β addiert, sinkt die Energie. α + 2β ist darum das **tiefste** π-MO, das ohne Knotenebene.',
        zh: 'β 是负的能量。加上 2β，能量反而降低。所以 α + 2β 是**最低**的 π 分子轨道，即没有节面的那个。',
        en: 'β is a negative energy. Adding 2β lowers the energy. So α + 2β is the **lowest** π MO, the one without a nodal plane.'
      }
    }
  ],
  life: {
    de: `**Benzolringe sind überall:** Sie stecken im Wirkstoff Aspirin, im Kunststoff Polystyrol und in vielen Farbstoffen. Auch die Basen der DNA enthalten [[aromat|aromatische]] Ringe.

**Graphit**, das in Bleistiftminen steckt, besteht aus Schichten von Sechsecken. Dort sind die π-Elektronen über die ganze Schicht delokalisiert, deshalb leitet Graphit den Strom entlang der Schichten.

**Vorsicht:** Benzol selbst ist krebserregend. In der EU darf Benzin höchstens 1 % (Volumenanteil) davon enthalten.

Das Vorzeichen der Orbitale entscheidet auch mit, ob sich zwei Moleküle in einem Schritt zu einem Ring verbinden können. Das untersuchst du als Nächstes in der Lektion „Woodward-Hoffmann: die Diels-Alder-Reaktion“.`,
    zh: `**苯环无处不在：** 药物阿司匹林、塑料聚苯乙烯和许多染料中都有苯环。DNA 的碱基也含有[[aromat|芳香]]环。

铅笔芯的材料**石墨**由一层层六边形组成。其中 π 电子在整层内离域，所以石墨能沿着层的方向导电。

**注意：** 苯本身是致癌物。在欧盟，汽油中苯的体积分数最多为 1 %。

轨道的符号还关系到两个分子能否一步结合成环。下一课“伍德沃德–霍夫曼规则：狄尔斯–阿尔德反应”就研究这个问题。`,
    en: `**Benzene rings are everywhere:** they sit in the drug aspirin, in the plastic polystyrene and in many dyes. The bases of DNA contain [[aromat|aromatic]] rings too.

**Graphite**, the material of pencil leads, consists of layers of hexagons. There the π electrons are delocalised over the whole layer, which is why graphite conducts electricity along the layers.

**Caution:** benzene itself causes cancer. In the EU petrol may contain at most 1 % of it by volume.

The signs of the orbitals also help decide whether two molecules can join into a ring in a single step. You explore that next in the lesson "Woodward–Hoffmann: the Diels–Alder reaction".`
  },
  quiz: [
    {
      q: { de: 'Das Cyclopropenyl-Kation C₃H₃⁺ ist ein ebener, gleichseitiger Dreiring mit 2 π-Elektronen. Die Hückel-Niveaus sind α + 2β, α − β, α − β. Wie groß ist die Delokalisierungsenergie gegenüber einer isolierten C=C-Bindung?', zh: '环丙烯基正离子 C₃H₃⁺ 是含 2 个 π 电子的平面等边三元环。休克尔能级为 α + 2β、α − β、α − β。与一个孤立的 C=C 键相比，离域能是多少？', en: 'The cyclopropenyl cation C₃H₃⁺ is a planar equilateral three-membered ring with 2 π electrons. The Hückel levels are α + 2β, α − β, α − β. How large is the delocalisation energy compared with one isolated C=C bond?' },
      options: [
        { de: '2β', zh: '2β', en: '2β' },
        { de: '0', zh: '0', en: '0' },
        { de: '4β', zh: '4β', en: '4β' }
      ],
      answer: 0,
      explain: { de: '2 · (α + 2β) = 2α + 4β, minus 2α + 2β ergibt 2β. Mit 2 = 4n + 2 (n = 0) ist das Ion aromatisch.', zh: '2 · (α + 2β) = 2α + 4β，减去 2α + 2β 得 2β。2 = 4n + 2（n = 0），这个离子有芳香性。', en: '2 · (α + 2β) = 2α + 4β, minus 2α + 2β gives 2β. With 2 = 4n + 2 (n = 0) the ion is aromatic.' }
    },
    {
      q: { de: 'Angenommen, ein Achterring mit 8 π-Elektronen wäre eben, regelmäßig und durchkonjugiert. Was sagt das Hückel-Modell?', zh: '假设一个含 8 个 π 电子的八元环是平面、正八边形且完全共轭的。休克尔模型给出什么结论？', en: 'Suppose an eight-membered ring with 8 π electrons were planar, regular and fully conjugated. What does the Hückel model say?' },
      options: [
        { de: 'Zwei Elektronen sind ungepaart in entarteten MOs; der Ring ist antiaromatisch.', zh: '两个电子未成对地处于简并分子轨道中；该环为反芳香性。', en: 'Two electrons are unpaired in degenerate MOs; the ring is antiaromatic.' },
        { de: 'Alle MOs sind voll oder leer; der Ring ist aromatisch.', zh: '所有分子轨道要么全满要么全空；该环有芳香性。', en: 'All MOs are full or empty; the ring is aromatic.' },
        { de: 'Alle acht Elektronen sitzen im tiefsten MO.', zh: '八个电子全部位于最低的分子轨道中。', en: 'All eight electrons sit in the lowest MO.' }
      ],
      answer: 0,
      explain: { de: '8 = 4n mit n = 2. Nach α + 2β und dem Paar darüber bleiben 2 Elektronen für das Paar bei α: je eines.', zh: '8 = 4n，n = 2。填满 α + 2β 和其上的一对轨道后，剩下 2 个电子给能量为 α 的那一对：各占一个。', en: '8 = 4n with n = 2. After α + 2β and the pair above it, 2 electrons remain for the pair at α: one each.' }
    },
    {
      q: { de: 'Beim vollständigen Hydrieren zu Cyclohexan setzt Benzol weniger Wärme frei als drei getrennte Cyclohexen-Doppelbindungen. Was folgt daraus?', zh: '完全氢化生成环己烷时，苯放出的热量比三个独立的环己烯双键少。由此可知什么？', en: 'On complete hydrogenation to cyclohexane, benzene releases less heat than three separate cyclohexene double bonds. What follows?' },
      options: [
        { de: 'Benzol hat schon vorher eine tiefere Energie, ist also stabiler als „Cyclohexatrien“.', zh: '苯在反应前能量就更低，即比“环己三烯”更稳定。', en: 'Benzene already starts lower in energy, so it is more stable than "cyclohexatriene".' },
        { de: 'Benzol ist energiereicher und instabiler als „Cyclohexatrien“.', zh: '苯的能量比“环己三烯”高，更不稳定。', en: 'Benzene is higher in energy and less stable than "cyclohexatriene".' },
        { de: 'Benzol nimmt weniger Wasserstoff auf.', zh: '苯吸收的氢气更少。', en: 'Benzene takes up less hydrogen.' }
      ],
      answer: 0,
      explain: { de: 'Beide Wege enden beim selben Cyclohexan mit derselben Menge Wasserstoff. Wird weniger Wärme frei, lag der Ausgangsstoff tiefer.', zh: '两条路径用同样量的氢气，终点都是同一种环己烷。放热较少，说明起始物质的能量较低。', en: 'Both paths end in the same cyclohexane with the same amount of hydrogen. If less heat is released, the starting substance lay lower.' }
    }
  ],
  ledger: [
    { v: 8, calc: () => 2 * 2 + 4 * 1, note: 'benzene pi energy beta coefficient' },
    { v: 6, calc: () => 3 * 2, note: 'isolated 3 C=C beta coefficient' },
    { v: 2, calc: () => 8 - 6, note: 'benzene delocalisation' },
    { v: 4, calc: () => 2 * 2 + 2 * 0, note: 'cyclobutadiene pi energy' },
    { v: 6.99, calc: () => 2 * [1, 2, 3].reduce((s, k) => s + 2 * Math.cos(k * Math.PI / 7), 0), note: 'hexatriene pi energy' },
    { v: 0.99, calc: () => 2 * [1, 2, 3].reduce((s, k) => s + 2 * Math.cos(k * Math.PI / 7), 0) - 6, note: 'hexatriene delocalisation' },
    { v: 1.802, calc: () => 2 * Math.cos(Math.PI / 7), note: 'ht MO1' },
    { v: 1.247, calc: () => 2 * Math.cos(2 * Math.PI / 7), note: 'ht MO2' },
    { v: 0.445, calc: () => 2 * Math.cos(3 * Math.PI / 7), note: 'ht MO3' },
    { v: 208, calc: () => 208, note: 'hydrogenation benzene (lesson)' },
    { v: 120, calc: () => 120, note: 'hydrogenation cyclohexene (lesson)' },
    { v: 360, calc: () => 3 * 120, note: 'three double bonds' },
    { v: 152, calc: () => 3 * 120 - 208, note: 'stabilisation' },
    { v: 150, calc: () => Math.round((360 - 208) / 10) * 10, note: 'rounded' },
    { v: 60, calc: () => 360 / 6, note: 'angle j=1' },
    { v: 0.5, calc: () => Math.cos(Math.PI / 3), note: 'cos 60' },
    { v: 120, calc: () => 2 * 360 / 6, note: 'angle j=2' },
    { v: 180, calc: () => 3 * 360 / 6, note: 'angle j=3' },
    { v: 139, calc: () => 139, note: 'benzene C-C bond length in pm' }
  ]
});
