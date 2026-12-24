/* C-D21 · Wissen: Polymerisation: der Mechanismus / 聚合反应的机理 / Polymerisation: the mechanism */
Lab.deep({
  id: 'C-D21',
  lead: {
    de: 'Bei der radikalischen [[polymerisation|Polymerisation]] hält **ein einzelnes ungepaartes Elektron** die Reaktion in Gang: Es wandert bei jedem Schritt ans neue Kettenende. Wie lang eine Kette wird, entscheidet der Wettlauf zwischen **Wachstum** und **Abbruch**.',
    zh: '在自由基[[polymerisation]]中，**一个未成对电子**让反应不断进行：每一步它都移到新的链端。链能长多长，取决于**增长**与**终止**之间的竞赛。',
    en: 'In radical [[polymerisation]], **a single unpaired electron** keeps the reaction going: at every step it moves to the new chain end. How long a chain gets is decided by the race between **growth** and **termination**.'
  },
  seen: {
    de: `Am Anfang standen im Modell vier Teilchen: zwei Startradikale R• (als CH₃ gezeichnet) und zwei Ethen-Moleküle. Die **gelben Punkte** waren die ungepaarten Elektronen. Mit **Weiter ▶** bist du Schritt für Schritt durch den Mechanismus gegangen, in der Liste „Ablauf“ unter dem Modell war der erreichte Schritt orange markiert.

<table><tr><th>Schritt</th><th>Name</th><th>Gleichung</th><th>Halbpfeile zum Schritt</th></tr><tr><td>1</td><td>Startradikal und Monomere</td><td>R• + 2 CH₂=CH₂ + •R</td><td>–</td></tr><tr><td>2</td><td>Kettenstart</td><td>R• + CH₂=CH₂ → R–CH₂–CH₂•</td><td>3</td></tr><tr><td>3</td><td>Kettenwachstum</td><td>R–CH₂–CH₂• + CH₂=CH₂ → R–(CH₂)₄•</td><td>3</td></tr><tr><td>4</td><td>Kettenabbruch</td><td>R–(CH₂)₄• + •R → R–(CH₂)₄–R</td><td>2</td></tr></table>

Vor dem letzten Schritt solltest du voraussagen, was beim Zusammentreffen der beiden Radikale geschieht. Danach verschwanden beide gelben Punkte. Weil R im Modell CH₃ ist, hat das Endprodukt CH₃–(CH₂)₄–CH₃ genau 6 C-Atome: Es ist Hexan. Echte Ketten sind viel länger.`,
    zh: `一开始模型中有四个粒子：两个引发自由基 R•（画成 CH₃）和两个乙烯分子。**黄点**表示未成对电子。你用**下一步 ▶**一步一步走完了机理，模型下方的“步骤”列表用橙色标出当前步骤。

<table><tr><th>步骤</th><th>名称</th><th>方程式</th><th>这一步的半箭头</th></tr><tr><td>1</td><td>引发剂自由基与单体</td><td>R• + 2 CH₂=CH₂ + •R</td><td>–</td></tr><tr><td>2</td><td>链引发</td><td>R• + CH₂=CH₂ → R–CH₂–CH₂•</td><td>3</td></tr><tr><td>3</td><td>链增长</td><td>R–CH₂–CH₂• + CH₂=CH₂ → R–(CH₂)₄•</td><td>3</td></tr><tr><td>4</td><td>链终止</td><td>R–(CH₂)₄• + •R → R–(CH₂)₄–R</td><td>2</td></tr></table>

最后一步之前，你要预测两个自由基相遇时会发生什么。之后两个黄点都消失了。由于模型中 R 是 CH₃，最终产物 CH₃–(CH₂)₄–CH₃ 正好有 6 个 C 原子：它是己烷。真实的链要长得多。`,
    en: `At the start the model held four particles: two starting radicals R• (drawn as CH₃) and two ethene molecules. The **yellow dots** were the unpaired electrons. With **Next ▶** you went through the mechanism step by step; the "Steps" list below the model marked the step you had reached in orange.

<table><tr><th>step</th><th>name</th><th>equation</th><th>half-arrows for the step</th></tr><tr><td>1</td><td>Start radical and monomers</td><td>R• + 2 CH₂=CH₂ + •R</td><td>–</td></tr><tr><td>2</td><td>Chain initiation</td><td>R• + CH₂=CH₂ → R–CH₂–CH₂•</td><td>3</td></tr><tr><td>3</td><td>Chain growth</td><td>R–CH₂–CH₂• + CH₂=CH₂ → R–(CH₂)₄•</td><td>3</td></tr><tr><td>4</td><td>Chain termination</td><td>R–(CH₂)₄• + •R → R–(CH₂)₄–R</td><td>2</td></tr></table>

Before the last step you had to predict what happens when the two radicals meet. Afterwards both yellow dots were gone. Because R is CH₃ in the model, the end product CH₃–(CH₂)₄–CH₃ has exactly 6 C atoms: it is hexane. Real chains are much longer.`
  },
  why: {
    de: `**Elektronen zählen.** Ein voller Pfeil verschiebt ein Elektronenpaar, ein **Halbpfeil** nur ein Elektron. Beim Start spaltet sich die schwache O–O-Bindung des Peroxids **homolytisch**: Jedes Sauerstoffatom behält eines der beiden Bindungselektronen, es entstehen zwei [[radikal|Radikale]].

Beim Angriff auf Ethen wirken drei Halbpfeile zusammen. Das Radikalelektron und **ein** Elektron der [[pi_bindung|π-Bindung]] bilden eine neue [[sigma_bindung|σ-Bindung]]. Das **zweite** π-Elektron bleibt am anderen C-Atom. Die Zahl der Radikale ändert sich dabei nicht: eines verschwindet, eines entsteht. Darum ist es eine Kettenreaktion. Die π-Bindung ist schwächer als die neue σ-Bindung, deshalb wird Energie frei.

**Welches Ende greift an?** Bei Propen CH₂=CH–CH₃ addiert sich das Radikal bevorzugt an die CH₂-Gruppe. Das neue ungepaarte Elektron sitzt dann am mittleren C-Atom, das zwei C-Nachbarn hat. Ein solches **sekundäres** Radikal ist stabiler als ein primäres. So entsteht überwiegend eine regelmäßige Kopf-Schwanz-Kette.

**Zwei Arten des Abbruchs.** Die **Kombination** hast du gesehen: Aus zwei Ketten wird eine. Bei der **Disproportionierung** holt ein Radikal ein H-Atom vom Nachbar-C-Atom des anderen. Es entstehen zwei Ketten: eine gesättigte und eine mit einer C=C-Doppelbindung am Ende.

**Übertragung.** Das Kettenende kann auch ein H-Atom abziehen, etwa aus der eigenen Kette einige Atome weiter hinten. Das Radikal sitzt dann mitten in der Kette, und dort wächst ein Seitenzweig. So entstehen Verzweigungen.

**Ionische Wege.** Statt eines Radikals kann eine Ladung am Kettenende sitzen. **Kationisch** (Start z. B. mit H⁺) geht es gut, wenn Alkylgruppen das Carbokation stabilisieren, wie bei Isobuten. **Anionisch** geht es gut, wenn elektronenziehende Gruppen die negative Ladung stabilisieren. Zwei gleich geladene Kettenenden stoßen sich ab und kombinieren nicht.

**Vergleich:** Stell dir einen Staffellauf vor. Der Stab ist das ungepaarte Elektron, jede Übergabe macht die Mannschaft um eine Person länger. Treffen sich zwei Stäbe, ist für beide Mannschaften Schluss.`,
    zh: `**数电子。**全箭头移动一对电子，**半箭头**只移动一个电子。引发时，过氧化物中较弱的 O–O 键发生**均裂**：每个氧原子保留一个成键电子，生成两个[[radikal]]。

进攻乙烯时，三个半箭头同时起作用。自由基电子与[[pi_bindung]]中的**一个**电子形成一个新的[[sigma_bindung]]。**另一个** π 电子留在另一个 C 原子上。自由基的数目没有变：消失一个，又生成一个。所以这是链式反应。π 键比新生成的 σ 键弱，因此放出能量。

**进攻哪一端？**丙烯 CH₂=CH–CH₃ 中，自由基优先加到 CH₂ 基团上。新的未成对电子于是位于中间的 C 原子上，它有两个相邻的 C。这样的**仲**自由基比伯自由基稳定。因此主要生成规则的头尾相接的链。

**两种终止方式。**你看到的是**偶合**：两条链变成一条。在**歧化**中，一个自由基从另一个自由基的相邻 C 原子上夺走一个 H 原子。生成两条链：一条饱和，另一条末端带一个 C=C 双键。

**链转移。**链端也可以夺取一个 H 原子，例如从自身链上靠后几个原子处夺取。自由基于是位于链的中间，并在那里长出侧链。支链就是这样产生的。

**离子途径。**链端也可以带电荷而不是带自由基。当烷基能稳定碳正离子时，**阳离子**聚合（例如用 H⁺ 引发）容易进行，如异丁烯。当吸电子基团能稳定负电荷时，**阴离子**聚合容易进行。两个带同种电荷的链端相互排斥，不会偶合。

**打个比方：**想象一场接力赛。接力棒是未成对电子，每传一次，队伍就长一个人。两根接力棒相遇时，两支队伍都结束了。`,
    en: `**Counting electrons.** A full arrow moves an electron pair, a **half-arrow** only one electron. At the start the weak O–O bond of the peroxide breaks **homolytically**: each oxygen atom keeps one of the two bonding electrons, giving two [[radikal|radicals]].

In the attack on ethene three half-arrows act together. The radical electron and **one** electron of the [[pi_bindung|π bond]] form a new [[sigma_bindung|σ bond]]. The **second** π electron stays on the other C atom. The number of radicals does not change: one disappears, one appears. That is why it is a chain reaction. The π bond is weaker than the new σ bond, so energy is released.

**Which end is attacked?** With propene CH₂=CH–CH₃ the radical adds preferably to the CH₂ group. The new unpaired electron then sits on the middle C atom, which has two C neighbours. Such a **secondary** radical is more stable than a primary one. So a mostly regular head-to-tail chain forms.

**Two kinds of termination.** You saw **combination**: two chains become one. In **disproportionation** one radical takes an H atom from the C atom next to the other radical centre. Two chains result: one saturated and one with a C=C double bond at its end.

**Chain transfer.** The chain end can also pull off an H atom, for instance from its own chain a few atoms further back. The radical then sits in the middle of the chain, and a side branch grows there. This is how branching arises.

**Ionic routes.** Instead of a radical, a charge can sit at the chain end. **Cationic** polymerisation (started e.g. with H⁺) works well when alkyl groups stabilise the carbocation, as in isobutene. **Anionic** polymerisation works well when electron-withdrawing groups stabilise the negative charge. Two chain ends with the same charge repel each other and do not combine.

**A comparison:** think of a relay race. The baton is the unpaired electron, and each handover makes the team one person longer. When two batons meet, it is over for both teams.`
  },
  formula: {
    intro: {
      de: 'Warum gibt **mehr Starter kürzere Ketten**? Ein vereinfachtes Modell: Abbruch nur durch Kombination, keine Übertragung, c(M) fast unverändert. Die Radikalkonzentration bleibt nach kurzer Zeit konstant, weil pro Sekunde so viele Radikale entstehen wie verschwinden (**Quasistationarität**).',
      zh: '为什么**引发剂越多，链越短**？用一个简化模型：终止只靠偶合，没有链转移，c(M) 几乎不变。很快自由基浓度就保持恒定，因为每秒生成的自由基与消失的一样多（**稳态近似**）。',
      en: 'Why does **more initiator give shorter chains**? A simplified model: termination only by combination, no transfer, c(M) almost unchanged. After a short time the radical concentration stays constant, because as many radicals form per second as disappear (**steady state**).'
    },
    eq: 'r_St = 2 · k_t · c(R•)²    v_w = k_w · c(M) · c(R•)    P = 2 · v_w / r_St',
    read: {
      de: 'Bildungsrate der Radikale gleich 2 mal k-t mal Radikalkonzentration zum Quadrat. Wachstumsgeschwindigkeit gleich k-w mal Monomer- mal Radikalkonzentration. Mittlerer Polymerisationsgrad gleich 2 mal Wachstumsgeschwindigkeit durch Bildungsrate.',
      zh: '自由基的生成速率等于 2 乘 k_t 乘自由基浓度的平方。增长速率等于 k_w 乘单体浓度乘自由基浓度。平均聚合度等于 2 乘增长速率除以生成速率。',
      en: 'The rate of radical formation equals 2 times k-t times the radical concentration squared. The growth rate equals k-w times monomer concentration times radical concentration. The mean degree of polymerisation equals 2 times the growth rate divided by the formation rate.'
    },
    symbols: [
      ['r_St', { de: 'Bildungsrate der startenden Radikale in mol/(L·s)', zh: '引发自由基的生成速率，单位 mol/(L·s)', en: 'rate of formation of starting radicals in mol/(L·s)' }],
      ['c(R•)', { de: 'Konzentration aller Kettenradikale in mol/L', zh: '全部链自由基的浓度，单位 mol/L', en: 'concentration of all chain radicals in mol/L' }],
      ['c(M)', { de: 'Konzentration des [[monomer|Monomers]] in mol/L', zh: '[[monomer]]的浓度，单位 mol/L', en: 'concentration of the [[monomer]] in mol/L' }],
      ['k_w, k_t', { de: 'Geschwindigkeitskonstanten für Wachstum und Abbruch in L/(mol·s)', zh: '增长和终止的速率常数，单位 L/(mol·s)', en: 'rate constants for growth and termination in L/(mol·s)' }],
      ['P', { de: 'mittlere Zahl der Monomere je fertigem Molekül', zh: '每个成品分子中单体的平均个数', en: 'mean number of monomers per finished molecule' }]
    ],
    example: {
      de: `Das Lab misst keine Geschwindigkeiten. Die folgenden Zahlen sind **gewählte Beispielwerte**: r_St = 0,0000002 mol/(L·s), k_t = 10 000 000 L/(mol·s), k_w = 200 L/(mol·s), c(M) = 5 mol/L.

c(R•) = √(r_St / (2 · k_t)) = 0,0000001 mol/L. Also v_w = 200 · 5 · 0,0000001 mol/(L·s) = 0,0001 mol/(L·s) und **P = 1000**.

**Doppelt so viel Starter:** r_St verdoppelt sich. c(R•) und v_w wachsen aber nur um den Faktor 1,41 (Wurzel aus 2). Dagegen sinkt P auf 707. Die Reaktion läuft schneller, die Ketten werden kürzer.`,
      zh: `实验室并不测量速率。下面是**自选的示例数值**：r_St = 0.0000002 mol/(L·s)，k_t = 10 000 000 L/(mol·s)，k_w = 200 L/(mol·s)，c(M) = 5 mol/L。

c(R•) = √(r_St / (2 · k_t)) = 0.0000001 mol/L。于是 v_w = 200 · 5 · 0.0000001 mol/(L·s) = 0.0001 mol/(L·s)，**P = 1000**。

**引发剂加倍：**r_St 加倍。但 c(R•) 和 v_w 只增大到 1.41 倍（2 的平方根），而 P 降到 707。反应更快，链更短。`,
      en: `The lab does not measure rates. The following numbers are **chosen example values**: r_St = 0.0000002 mol/(L·s), k_t = 10,000,000 L/(mol·s), k_w = 200 L/(mol·s), c(M) = 5 mol/L.

c(R•) = √(r_St / (2 · k_t)) = 0.0000001 mol/L. So v_w = 200 · 5 · 0.0000001 mol/(L·s) = 0.0001 mol/(L·s) and **P = 1000**.

**Twice as much initiator:** r_St doubles. But c(R•) and v_w grow only by a factor of 1.41 (square root of 2). P, on the other hand, falls to 707. The reaction runs faster and the chains get shorter.`
    },
    deeper: {
      de: 'Jedes Radikal lebt im Mittel c(R•) / r_St = 0,5 s. In dieser Zeit lagert es 500 Monomere an, denn k_w · c(M) = 1000 je Sekunde. Zwei solche Ketten kombinieren zu einem Molekül mit 1000 Bausteinen. Das passt zu P. Echte Konstanten hängen stark von Monomer und Temperatur ab.',
      zh: '每个自由基的平均寿命为 c(R•) / r_St = 0.5 s。在这段时间里它加成 500 个单体，因为 k_w · c(M) = 每秒 1000 个。两条这样的链偶合成一个含 1000 个单元的分子，与 P 相符。真实的速率常数在很大程度上取决于单体和温度。',
      en: 'Each radical lives on average c(R•) / r_St = 0.5 s. In that time it adds 500 monomers, since k_w · c(M) = 1000 per second. Two such chains combine into one molecule with 1000 units, which matches P. Real constants depend strongly on the monomer and the temperature.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Kettenstart wandert das ganze π-Elektronenpaar zum Radikal.“', zh: '“链引发时整对 π 电子都移向自由基。”', en: '"In chain initiation the whole π electron pair moves to the radical."' },
      fix: { de: 'Nur eines der π-Elektronen bildet mit dem Radikalelektron die neue Bindung. Das andere bleibt am zweiten C-Atom und macht es zum neuen Radikal. Darum zeichnet man Halbpfeile.', zh: '只有一个 π 电子与自由基电子组成新键。另一个留在第二个 C 原子上，使它成为新的自由基。所以要画半箭头。', en: 'Only one of the π electrons forms the new bond with the radical electron. The other stays on the second C atom and makes it the new radical. That is why half-arrows are drawn.' }
    },
    {
      claim: { de: '„Der Radikalstarter ist ein Katalysator und kommt unverändert wieder heraus.“', zh: '“自由基引发剂是催化剂，反应后原样出来。”', en: '"The radical initiator is a catalyst and comes out unchanged."' },
      fix: { de: 'Er wird verbraucht. Sein Bruchstück R sitzt am Ende der fertigen Kette, wie im Modell an beiden Enden von R–(CH₂)₄–R.', zh: '它是被消耗的。它的碎片 R 留在成品链的末端，就像模型中 R–(CH₂)₄–R 的两端。', en: 'It is used up. Its fragment R sits at the end of the finished chain, as at both ends of R–(CH₂)₄–R in the model.' }
    },
    {
      claim: { de: '„Doppelt so viel Starter halbiert die Kettenlänge.“', zh: '“引发剂加倍，链长就减半。”', en: '"Twice as much initiator halves the chain length."' },
      fix: { de: 'Im einfachen Modell sinkt sie nur auf das 1/√2-Fache, also etwa 71 %. Mehr Radikale erhöhen auch die Wachstumsgeschwindigkeit, aber nur mit der Wurzel.', zh: '在简单模型中，链长只降到原来的 1/√2，即约 71 %。自由基增多也使增长变快，但只按平方根增大。', en: 'In the simple model it only falls to 1/√2 of its value, about 71 %. More radicals also speed up growth, but only with the square root.' }
    },
    {
      claim: { de: '„Zwei Radikale, die sich treffen, ergeben immer ein einziges Molekül.“', zh: '“两个自由基相遇总是生成一个分子。”', en: '"Two radicals that meet always give one single molecule."' },
      fix: { de: 'Das gilt für die Kombination. Bei der Disproportionierung wird nur ein H-Atom übertragen, und es bleiben zwei Moleküle.', zh: '这只适用于偶合。歧化时只转移一个 H 原子，仍然是两个分子。', en: 'This holds for combination. In disproportionation only an H atom is transferred, and two molecules remain.' }
    }
  ],
  life: {
    de: `Plexiglas entsteht durch radikalische Polymerisation von Methacrylsäuremethylester. Zahnfüllungen aus Komposit härten unter blauem Licht: Das Licht erzeugt Radikale, und flüssige Methacrylate vernetzen in Sekunden. Sekundenkleber polymerisiert dagegen **anionisch**: Schon Spuren von Feuchtigkeit starten die Ketten.

In der nächsten Lektion, „IR-Spektroskopie“, lernst du, wie man Bindungen an ihren Schwingungen erkennt. So lässt sich etwa beim Aushärten von Methacrylaten verfolgen, wie die C=C-Bindungen verschwinden.`,
    zh: `有机玻璃由甲基丙烯酸甲酯经自由基聚合制得。牙科复合树脂填充物在蓝光下固化：光产生自由基，液态的甲基丙烯酸酯几秒内就交联。瞬干胶则是**阴离子**聚合：微量水分就能引发链。

下一课“红外光谱”中，你将学会根据振动识别化学键。例如可以用它跟踪甲基丙烯酸酯固化时 C=C 键怎样消失。`,
    en: `Plexiglas is made by radical polymerisation of methyl methacrylate. Composite tooth fillings harden under blue light: the light creates radicals, and liquid methacrylates cross-link within seconds. Superglue, by contrast, polymerises **anionically**: even traces of moisture start the chains.

In the next lesson, "IR spectroscopy", you will learn how to recognise bonds by their vibrations. This makes it possible, for example, to watch the C=C bonds disappear while methacrylates cure.`
  },
  quiz: [
    {
      q: { de: 'Ein Kettenradikal addiert Propen an die CH₂-Gruppe. Wo sitzt danach das ungepaarte Elektron?', zh: '链自由基加到丙烯的 CH₂ 基团上。之后未成对电子位于哪里？', en: 'A chain radical adds to the CH₂ group of propene. Where is the unpaired electron afterwards?' },
      options: [
        { de: 'am mittleren C-Atom, das auch die CH₃-Gruppe trägt', zh: '在带 CH₃ 基团的中间 C 原子上', en: 'on the middle C atom, which also carries the CH₃ group' },
        { de: 'am C-Atom der CH₃-Gruppe', zh: '在 CH₃ 基团的 C 原子上', en: 'on the C atom of the CH₃ group' },
        { de: 'am C-Atom der CH₂-Gruppe, an die sich die Kette gebunden hat', zh: '在与链成键的 CH₂ 基团的 C 原子上', en: 'on the C atom of the CH₂ group to which the chain has bonded' }
      ],
      answer: 0,
      explain: { de: 'Ein π-Elektron geht in die neue Bindung, das andere bleibt am zweiten C-Atom der früheren Doppelbindung. Dort entsteht ein sekundäres Radikal.', zh: '一个 π 电子进入新键，另一个留在原双键的第二个 C 原子上，在那里形成仲自由基。', en: 'One π electron goes into the new bond, the other stays on the second C atom of the former double bond. A secondary radical forms there.' }
    },
    {
      q: { de: 'Im einfachen Modell (Abbruch durch Kombination, keine Übertragung, gleiche Monomerkonzentration) wird die Bildungsrate der Startradikale vervierfacht. Was geschieht mit dem mittleren Polymerisationsgrad P?', zh: '在简单模型中（偶合终止、无链转移、单体浓度相同），引发自由基的生成速率增大到四倍。平均聚合度 P 怎样变化？', en: 'In the simple model (termination by combination, no transfer, same monomer concentration) the rate of formation of starting radicals is made four times as large. What happens to the mean degree of polymerisation P?' },
      options: [
        { de: 'Er halbiert sich.', zh: '减半。', en: 'It is halved.' },
        { de: 'Er sinkt auf ein Viertel.', zh: '降为四分之一。', en: 'It falls to a quarter.' },
        { de: 'Er verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }
      ],
      answer: 0,
      explain: { de: 'c(R•) und damit v_w verdoppeln sich (Wurzel aus 4). P = 2 · v_w / r_St wird also mit 2/4 = 1/2 multipliziert.', zh: 'c(R•) 进而 v_w 加倍（4 的平方根）。所以 P = 2 · v_w / r_St 乘以 2/4 = 1/2。', en: 'c(R•) and hence v_w double (square root of 4). So P = 2 · v_w / r_St is multiplied by 2/4 = 1/2.' }
    },
    {
      q: { de: 'Zwei Radikale R–CH₂–CH₂• reagieren durch Disproportionierung. Welche Produkte entstehen?', zh: '两个 R–CH₂–CH₂• 自由基发生歧化。生成什么产物？', en: 'Two radicals R–CH₂–CH₂• react by disproportionation. Which products form?' },
      options: [
        { de: 'R–CH₂–CH₃ und R–CH=CH₂', zh: 'R–CH₂–CH₃ 和 R–CH=CH₂', en: 'R–CH₂–CH₃ and R–CH=CH₂' },
        { de: 'R–CH₂–CH₂–CH₂–CH₂–R', zh: 'R–CH₂–CH₂–CH₂–CH₂–R', en: 'R–CH₂–CH₂–CH₂–CH₂–R' },
        { de: 'zweimal R–CH₂–CH₃', zh: '两个 R–CH₂–CH₃', en: 'two molecules of R–CH₂–CH₃' }
      ],
      answer: 0,
      explain: { de: 'Ein H-Atom wandert vom Nachbar-C-Atom des einen Radikals zum anderen. Das eine wird gesättigt, das andere bildet eine Doppelbindung. Die lange Kette wäre das Kombinationsprodukt.', zh: '一个 H 原子从一个自由基的相邻 C 原子转移到另一个自由基上。一个变为饱和，另一个形成双键。长链是偶合产物。', en: 'An H atom moves from the neighbouring C atom of one radical to the other. One becomes saturated, the other forms a double bond. The long chain would be the combination product.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => 4 + 2 * 1, note: 'C atoms of CH3-(CH2)4-CH3' },
    { v: 0.0000002, calc: () => 2e-7, note: 'chosen r_St' },
    { v: 10000000, calc: () => 1e7, note: 'chosen k_t' },
    { v: 200, calc: () => 200, note: 'chosen k_w' },
    { v: 0.0000001, calc: () => Math.sqrt(2e-7 / (2 * 1e7)), note: 'c(R)' },
    { v: 0.0001, calc: () => 200 * 5 * 1e-7, note: 'v_w' },
    { v: 1000, calc: () => 2 * 200 * 5 * 1e-7 / 2e-7, note: 'P' },
    { v: 1.41, calc: () => Math.SQRT2, note: 'factor' },
    { v: 707, calc: () => 1000 / Math.SQRT2, note: 'P with double initiator' },
    { v: 0.5, calc: () => 1e-7 / 2e-7, note: 'radical lifetime in s' },
    { v: 500, calc: () => 200 * 5 * 0.5, note: 'monomers per chain' },
    { v: 71, calc: () => 100 / Math.SQRT2, note: 'percent' }
  ]
});
