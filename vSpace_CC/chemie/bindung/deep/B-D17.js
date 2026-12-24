/* B-D17 · Wissen: Woodward-Hoffmann: die Diels-Alder-Reaktion / 伍德沃德–霍夫曼：狄尔斯–阿尔德反应 / Woodward–Hoffmann: the Diels–Alder reaction */
Lab.deep({
  id: 'B-D17',
  lead: {
    de: 'Ob zwei Moleküle in **einem** Schritt einen Ring schließen können, hängt an den Vorzeichen ihrer [[molekuelorbital|Molekülorbitale]]: An **beiden** Enden müssen Lappen mit gleichem Vorzeichen aufeinandertreffen. Darum klappt die Diels-Alder-Reaktion beim Erwärmen, die Vereinigung zweier Ethen-Moleküle aber erst mit UV-Licht.',
    zh: '两个分子能否**一步**闭合成环，取决于它们[[molekuelorbital]]的符号：**两端**都必须是同号的瓣相遇。所以狄尔斯–阿尔德反应加热就能进行，而两个乙烯分子的结合要靠紫外光。',
    en: 'Whether two molecules can close a ring in **one** step depends on the signs of their [[molekuelorbital|molecular orbitals]]: at **both** ends, lobes of the same sign must meet. That is why the Diels–Alder reaction works on heating, but the joining of two ethene molecules only with UV light.'
  },
  seen: {
    de: `Zu Beginn standen zwei Moleküle übereinander: oben Butadien mit seinem **HOMO** (dem höchsten besetzten Orbital), unten Ethen mit seinem **LUMO** (dem niedrigsten unbesetzten). Blaue Lappen bedeuten Vorzeichen +, rote −. Beim Butadien sind die Lappen an den Enden größer als in der Mitte: Die Rechnung im Modell gibt dort Koeffizienten vom Betrag 0,60, innen 0,37.

Dann hast du den Regler **Abstand** auf **Kontakt** geschoben und bei **Reaktion** und **Bedingung** verschiedene Fälle probiert. Bei erlaubten Reaktionen erscheinen zwei neue σ-Bindungen an den Enden. Bei verbotenen markiert ein rotes Kreuz das Ende, an dem die Vorzeichen nicht passen. Das Energieschema zeigt dazu „✓ erlaubt“ oder „✗ verboten“.

<table><tr><th>Reaktion</th><th>Bedingung</th><th>oberes Orbital</th><th>Ergebnis</th></tr><tr><td>Butadien + Ethen [4+2]</td><td>thermisch</td><td>HOMO</td><td>erlaubt</td></tr><tr><td>Ethen + Ethen [2+2]</td><td>thermisch</td><td>HOMO</td><td>verboten</td></tr><tr><td>Ethen + Ethen [2+2]</td><td>photochemisch</td><td>SOMO</td><td>erlaubt</td></tr><tr><td>Butadien + Ethen [4+2]</td><td>photochemisch</td><td>SOMO</td><td>verboten</td></tr></table>

Unten lag immer das LUMO von Ethen. Seine beiden Lappen auf der zugewandten Seite haben **entgegengesetzte** Farben. Also passt nur ein oberes Orbital, dessen zwei Enden ebenfalls entgegengesetzte Vorzeichen haben.`,
    zh: `一开始，两个分子上下排列：上面是丁二烯和它的 **HOMO**（最高占据轨道），下面是乙烯和它的 **LUMO**（最低未占轨道）。蓝色的瓣表示符号 +，红色表示 −。丁二烯两端的瓣比中间的大：模型的计算给出两端系数的绝对值为 0.60，中间为 0.37。

然后你把**距离**滑块推到**接触**，并在**反应**和**条件**中尝试了不同情形。允许的反应里，两端出现两个新的 σ 键。禁阻的反应里，一个红叉标出符号不匹配的那一端。能级图上同时显示“✓ 允许”或“✗ 禁阻”。

<table><tr><th>反应</th><th>条件</th><th>上方轨道</th><th>结果</th></tr><tr><td>丁二烯 + 乙烯 [4+2]</td><td>加热</td><td>HOMO</td><td>允许</td></tr><tr><td>乙烯 + 乙烯 [2+2]</td><td>加热</td><td>HOMO</td><td>禁阻</td></tr><tr><td>乙烯 + 乙烯 [2+2]</td><td>光化学</td><td>SOMO</td><td>允许</td></tr><tr><td>丁二烯 + 乙烯 [4+2]</td><td>光化学</td><td>SOMO</td><td>禁阻</td></tr></table>

下方始终是乙烯的 LUMO。它朝向对方一侧的两个瓣颜色**相反**。所以，只有两端符号同样相反的上方轨道才能匹配。`,
    en: `At the start, two molecules lay one above the other: at the top butadiene with its **HOMO** (highest occupied orbital), at the bottom ethene with its **LUMO** (lowest unoccupied orbital). Blue lobes mean sign +, red ones −. In butadiene the lobes at the ends are larger than in the middle: the model's calculation gives coefficients of size 0.60 there and 0.37 inside.

Then you moved the **Distance** slider to **contact** and tried different cases under **Reaction** and **Condition**. In allowed reactions two new σ bonds appear at the ends. In forbidden ones a red cross marks the end where the signs do not match. The energy diagram shows "✓ allowed" or "✗ forbidden".

<table><tr><th>Reaction</th><th>Condition</th><th>Top orbital</th><th>Result</th></tr><tr><td>butadiene + ethene [4+2]</td><td>thermal</td><td>HOMO</td><td>allowed</td></tr><tr><td>ethene + ethene [2+2]</td><td>thermal</td><td>HOMO</td><td>forbidden</td></tr><tr><td>ethene + ethene [2+2]</td><td>photochemical</td><td>SOMO</td><td>allowed</td></tr><tr><td>butadiene + ethene [4+2]</td><td>photochemical</td><td>SOMO</td><td>forbidden</td></tr></table>

At the bottom there was always the LUMO of ethene. Its two lobes on the facing side have **opposite** colours. So only a top orbital whose two ends also have opposite signs can fit.`
  },
  why: {
    de: `Ein Orbital ist eine Welle, und wie jede Welle hat es Bereiche mit verschiedenem Vorzeichen. Überlappen zwei Lappen mit **gleichem** Vorzeichen, verstärken sich die Wellen: Zwischen den Kernen sammeln sich Elektronen, eine Bindung entsteht. Bei **entgegengesetztem** Vorzeichen löschen sich die Wellen aus: Die Wechselwirkung ist antibindend. Die Farben bedeuten übrigens **keine** elektrische Ladung.

Stell dir zwei Personen vor, die sich mit beiden Händen gleichzeitig abklatschen: Es klappt nur, wenn beide Handpaare zueinander passen. Passt nur eines, gelingt der gemeinsame Schlag nicht.

Warum nur HOMO und LUMO? Bindungen entstehen vor allem dort, wo Elektronen eines Partners in ein freies Orbital des anderen fließen können. Am leichtesten geht das zwischen den energetisch nächsten Orbitalen: dem obersten besetzten und dem untersten freien. Kenichi Fukui nannte sie **Grenzorbitale**. Bei [4+2] kann man auch umgekehrt das HOMO von Ethen mit dem LUMO von Butadien vergleichen: Auch dann passen beide Enden. Die Antwort ist dieselbe.

**Licht ändert die Regel.** Ein UV-Photon hebt ein Elektron aus dem HOMO in das nächsthöhere Orbital. Dieses ist nun einfach besetzt (**SOMO**) und spielt die Rolle des obersten Orbitals. Dieses [[molekuelorbital]] hat eine Knotenebene mehr als das HOMO. Dadurch wechselt das Verhältnis der beiden Enden: aus „entgegengesetzt“ wird „gleich“ und umgekehrt. Deshalb ist bei Ethen + Ethen plötzlich alles passend, bei Butadien + Ethen nicht mehr.

**Was „verboten“ heißt:** Der gleichzeitige Ringschluss hätte eine sehr hohe [[aktivierungsenergie]]. Ein Umweg, etwa in zwei Schritten oder mit verdrehtem Angriff, ist dadurch nicht ausgeschlossen. Und „erlaubt“ heißt nicht „schnell“: Butadien und Ethen selbst reagieren nur träge: Trotz hoher Temperatur (rund 200 °C) und Druck entsteht wenig Produkt in vielen Stunden. Trägt der Partner des Butadiens Gruppen, die Elektronen anziehen (etwa Maleinsäureanhydrid), läuft die [[cycloaddition]] viel leichter.`,
    zh: `轨道是一种波，像任何波一样，它有符号不同的区域。两个**同号**的瓣重叠时，波相互加强：电子聚集在两核之间，形成化学键。**异号**时，波相互抵消：这种相互作用是反键的。顺便说一下，颜色**不**代表电荷。

想象两个人用双手同时击掌：只有两对手都对得上，才能成功。只对上一对，这一击就做不成。

为什么只看 HOMO 和 LUMO？成键主要发生在一方的电子能够流入另一方空轨道的地方。能量最接近的轨道之间最容易发生：最高的占据轨道和最低的空轨道。福井谦一称它们为**前线轨道**。对于 [4+2]，也可以反过来比较乙烯的 HOMO 与丁二烯的 LUMO：两端同样匹配。结论一样。

**光改变了规则。** 一个紫外光子把一个电子从 HOMO 提升到上一级轨道。这个轨道现在只有一个电子（**SOMO**），充当最高轨道的角色。这个[[molekuelorbital]]比 HOMO 多一个节面，于是两端的关系翻转：“相反”变为“相同”，反之亦然。所以乙烯 + 乙烯突然完全匹配了，而丁二烯 + 乙烯不再匹配。

**“禁阻”是什么意思：** 同时闭环需要很高的[[aktivierungsenergie]]。但并不排除绕道而行，例如分两步，或以扭转的方式进攻。而“允许”也不等于“快”：丁二烯和乙烯本身反应很迟缓：即使在高温（约 200 °C）和加压下，经过许多小时也只得到少量产物。如果丁二烯的反应伙伴带有吸电子基团（例如马来酸酐），[[cycloaddition]]就容易得多。`,
    en: `An orbital is a wave, and like every wave it has regions of different sign. When two lobes of the **same** sign overlap, the waves reinforce each other: electrons gather between the nuclei and a bond forms. With **opposite** signs the waves cancel: the interaction is antibonding. By the way, the colours do **not** mean electric charge.

Imagine two people clapping with both hands at once: it only works if both pairs of hands meet properly. If only one pair does, the joint clap fails.

Why only HOMO and LUMO? Bonds form above all where electrons of one partner can flow into an empty orbital of the other. This is easiest between the orbitals closest in energy: the highest occupied and the lowest empty one. Kenichi Fukui called them **frontier orbitals**. For [4+2] you can also compare the other way round, the HOMO of ethene with the LUMO of butadiene: again both ends match. The answer is the same.

**Light changes the rule.** A UV photon lifts an electron from the HOMO into the next orbital up. That one is now singly occupied (**SOMO**) and plays the role of the top orbital. This [[molekuelorbital]] has one more nodal plane than the HOMO. So the relation between the two ends flips: "opposite" becomes "same" and vice versa. That is why ethene + ethene suddenly fits, while butadiene + ethene no longer does.

**What "forbidden" means:** the simultaneous ring closure would need a very high [[aktivierungsenergie]]. A detour, for example in two steps or with a twisted approach, is not ruled out. And "allowed" does not mean "fast": butadiene and ethene themselves react only sluggishly: even at high temperature (about 200 °C) and under pressure, many hours give little product. If butadiene's partner carries electron-withdrawing groups (maleic anhydride, for example), the [[cycloaddition]] runs much more easily.`
  },
  formula: {
    intro: {
      de: 'Aus den Orbitalmustern folgt eine Abzählregel von Robert B. Woodward und Roald Hoffmann. Sie gilt für [[cycloaddition|Cycloadditionen]] in einem Schritt, bei denen jeder Partner beide neuen Bindungen auf **derselben Seite** knüpft. Du zählst nur die π-Elektronen, die am Ringschluss beteiligt sind, bei beiden Partnern zusammen.',
      zh: '从轨道图样可以得出罗伯特·伍德沃德和罗尔德·霍夫曼的一条计数规则。它适用于一步完成的[[cycloaddition]]，且每个反应物都在**同一侧**形成两个新键。只需把两个反应物中参与成环的 π 电子数加起来。',
      en: 'From the orbital patterns follows a counting rule by Robert B. Woodward and Roald Hoffmann. It holds for one-step [[cycloaddition|cycloadditions]] in which each partner forms both new bonds on the **same side**. You only count the π electrons taking part in the ring closure, for both partners together.'
    },
    eq: { de: '4n + 2 π-Elektronen: thermisch erlaubt    4n π-Elektronen: photochemisch erlaubt', zh: '4n + 2 个 π 电子：热反应允许    4n 个 π 电子：光化学允许', en: '4n + 2 π electrons: thermally allowed    4n π electrons: photochemically allowed' },
    read: {
      de: 'Vier n plus zwei Elektronen: mit Wärme. Vier n Elektronen: mit Licht.',
      zh: '四 n 加二个电子：靠热；四 n 个电子：靠光。',
      en: 'Four n plus two electrons: with heat. Four n electrons: with light.'
    },
    symbols: [
      ['n', { de: 'eine natürliche Zahl oder null (0, 1, 2, …)', zh: '零或正整数（0、1、2……）', en: 'zero or a positive whole number (0, 1, 2, …)' }],
      ['π', { de: 'Elektronen in den π-Orbitalen, je C=C-Doppelbindung zwei', zh: 'π 轨道中的电子，每个 C=C 双键两个', en: 'electrons in the π orbitals, two for each C=C double bond' }]
    ],
    example: {
      de: `Butadien hat zwei Doppelbindungen, also 4 π-Elektronen, Ethen 2. Zusammen **6 = 4 · 1 + 2**: thermisch erlaubt. Genau das hast du gesehen.

Ethen + Ethen: 2 + 2 = **4 = 4 · 1**: thermisch verboten, photochemisch erlaubt.

Die Elektronenbilanz stimmt auch mit den Bindungen: Aus drei π-Bindungen (6 Elektronen) werden bei [4+2] zwei neue σ-Bindungen und eine π-Bindung im Cyclohexen.`,
      zh: `丁二烯有两个双键，即 4 个 π 电子，乙烯有 2 个。合计 **6 = 4 · 1 + 2**：热反应允许。这正是你看到的结果。

乙烯 + 乙烯：2 + 2 = **4 = 4 · 1**：热反应禁阻，光化学允许。

电子数与化学键也对得上：在 [4+2] 中，三个 π 键（6 个电子）变成两个新的 σ 键和环己烯中的一个 π 键。`,
      en: `Butadiene has two double bonds, so 4 π electrons; ethene has 2. Together **6 = 4 · 1 + 2**: thermally allowed. Exactly what you saw.

Ethene + ethene: 2 + 2 = **4 = 4 · 1**: thermally forbidden, photochemically allowed.

The electron count also matches the bonds: in [4+2], three π bonds (6 electrons) turn into two new σ bonds and one π bond in cyclohexene.`
    },
    deeper: {
      de: 'Im einfachen Hückel-Modell hat ein Molekülorbital die Energie E = α + x · β, mit β < 0. Ein größeres x liegt also tiefer. Butadien hat die Werte 1,618; 0,618; −0,618; −1,618, Ethen 1 und −1. Das HOMO von Butadien (x = 0,618) liegt höher als das HOMO von Ethen (x = 1), sein LUMO (x = −0,618) tiefer als das LUMO von Ethen (x = −1). Darum ist der Abstand zwischen den Grenzorbitalen bei Butadien + Ethen kleiner als bei Ethen + Ethen.',
      zh: '在简单的休克尔模型中，分子轨道的能量为 E = α + x · β，其中 β < 0。所以 x 越大，能量越低。丁二烯的 x 值为 1.618、0.618、−0.618、−1.618，乙烯为 1 和 −1。丁二烯的 HOMO（x = 0.618）比乙烯的 HOMO（x = 1）高，它的 LUMO（x = −0.618）比乙烯的 LUMO（x = −1）低。因此丁二烯 + 乙烯的前线轨道能级差小于乙烯 + 乙烯。',
      en: 'In the simple Hückel model a molecular orbital has the energy E = α + x · β, with β < 0. So a larger x lies lower. Butadiene has the values 1.618, 0.618, −0.618, −1.618, ethene 1 and −1. The HOMO of butadiene (x = 0.618) lies higher than the HOMO of ethene (x = 1), and its LUMO (x = −0.618) lower than the LUMO of ethene (x = −1). So the gap between the frontier orbitals is smaller for butadiene + ethene than for ethene + ethene.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Blaue Lappen sind positiv geladen, rote negativ, darum ziehen sich Blau und Rot an.“', zh: '“蓝色瓣带正电，红色瓣带负电，所以蓝和红互相吸引。”', en: '"Blue lobes are positively charged, red ones negatively, so blue and red attract."' },
      fix: {
        de: 'Die Farben zeigen das **Vorzeichen der Wellenfunktion**, keine Ladung. In jedem Lappen sind Elektronen negativ. Bindend ist die Überlappung bei **gleicher** Farbe.',
        zh: '颜色表示**波函数的符号**，不是电荷。每个瓣里的电子都带负电。**同色**重叠才成键。',
        en: 'The colours show the **sign of the wave function**, not a charge. Electrons are negative in every lobe. Overlap is bonding when the colours are the **same**.'
      }
    },
    {
      claim: { de: '„Ein Ende passt, also bildet sich wenigstens eine Bindung in diesem Schritt und alles ist gut.“', zh: '“有一端匹配，至少能形成一个键，反应照样进行。”', en: '"One end matches, so at least one bond forms in this step and everything is fine."' },
      fix: {
        de: 'Die Regel fragt nach dem **gleichzeitigen** Ringschluss. Dafür müssen beide Enden passen. Passt nur eines, ist dieser Weg verboten; ein Weg in zwei Schritten über eine Zwischenstufe ist etwas anderes und von der Regel nicht erfasst.',
        zh: '这条规则讨论的是**同时**闭环，为此两端都必须匹配。只有一端匹配时，这条路径是禁阻的；经过中间体分两步进行则是另一回事，不在此规则范围内。',
        en: 'The rule asks about **simultaneous** ring closure. For that both ends must match. If only one does, this path is forbidden; a two-step path through an intermediate is something else and not covered by the rule.'
      }
    },
    {
      claim: { de: '„UV-Licht liefert einfach mehr Energie und macht darum jede Cycloaddition möglich.“', zh: '“紫外光只是提供更多能量，所以能让任何环加成都发生。”', en: '"UV light just delivers more energy and therefore makes every cycloaddition possible."' },
      fix: {
        de: 'Licht verändert, **welches Orbital** zählt. Dadurch wird [2+2] erlaubt, [4+2] aber verboten. Du hast beides im Labor gesehen.',
        zh: '光改变的是**起作用的轨道**。于是 [2+2] 变为允许，而 [4+2] 变为禁阻。实验室里两种情况你都看到了。',
        en: 'Light changes **which orbital** counts. So [2+2] becomes allowed, but [4+2] forbidden. You saw both in the lab.'
      }
    }
  ],
  life: {
    de: `**Sechsringe bauen:** Die Diels-Alder-Reaktion knüpft zwei Kohlenstoff-Kohlenstoff-Bindungen auf einmal. Deshalb nutzen Chemiker sie, um komplizierte Moleküle aufzubauen, etwa bei Synthesen von Steroiden.

**Vorwärts und zurück:** Cyclopentadien lagert sich schon bei Raumtemperatur selbst per Diels-Alder zu Dicyclopentadien zusammen. Erhitzt man das Produkt stark, zerfällt es wieder in zwei Moleküle Cyclopentadien.

**Sonne und Haut:** UV-Licht kann zwei benachbarte Thymin-Basen der DNA über einen Cyclobutanring verbinden. Die Zelle kann solche Schäden reparieren, aber nicht unbegrenzt: ein Grund, sich vor starker Sonne zu schützen. Auch bei der Bildung von Vitamin D in der Haut ist eine lichtgetriebene Ringreaktion beteiligt (eine Ringöffnung), für die Woodward und Hoffmann ebenfalls Regeln angaben.`,
    zh: `**构建六元环：** 狄尔斯–阿尔德反应一次形成两个碳–碳键。因此化学家用它来搭建复杂的分子，例如用于甾族化合物的合成。

**可进可退：** 环戊二烯在室温下就会自身发生狄尔斯–阿尔德反应，生成双环戊二烯。把产物强热，它又分解为两个环戊二烯分子。

**阳光与皮肤：** 紫外光可以使 DNA 中相邻的两个胸腺嘧啶碱基通过环丁烷环连接。细胞能修复这类损伤，但能力有限：这是要防护强烈日晒的原因之一。皮肤合成维生素 D 时也有一步由光驱动的环反应（开环），伍德沃德和霍夫曼同样给出了它的规则。`,
    en: `**Building six-membered rings:** the Diels–Alder reaction forms two carbon–carbon bonds at once. So chemists use it to build complicated molecules, for example in syntheses of steroids.

**Forwards and back:** cyclopentadiene joins with itself by Diels–Alder even at room temperature, giving dicyclopentadiene. Heat the product strongly and it splits into two cyclopentadiene molecules again.

**Sun and skin:** UV light can link two neighbouring thymine bases of DNA through a cyclobutane ring. The cell can repair such damage, but not without limit: one reason to protect yourself from strong sun. The formation of vitamin D in the skin also involves a light-driven ring reaction (a ring opening), for which Woodward and Hoffmann gave rules too.`
  },
  quiz: [
    {
      q: { de: 'Ein Dien (4 π-Elektronen) und ein zweites Dien (4 π-Elektronen) sollen in einem Schritt, beide von derselben Seite, eine [4+4]-Cycloaddition eingehen. Unter welcher Bedingung ist das symmetrieerlaubt?', zh: '一个二烯（4 个 π 电子）与另一个二烯（4 个 π 电子）要一步完成 [4+4] 环加成，且双方都从同一侧成键。什么条件下是对称性允许的？', en: 'A diene (4 π electrons) and a second diene (4 π electrons) are to undergo a one-step [4+4] cycloaddition, both bonding on the same side. Under which condition is this symmetry-allowed?' },
      options: [
        { de: 'photochemisch (UV-Licht)', zh: '光化学（紫外光）', en: 'photochemically (UV light)' },
        { de: 'thermisch (Wärme)', zh: '热反应（加热）', en: 'thermally (heat)' },
        { de: 'bei keiner der beiden', zh: '两种条件都不行', en: 'under neither' }
      ],
      answer: 0,
      explain: { de: '4 + 4 = 8 = 4 · 2 π-Elektronen: eine 4n-Zahl, also photochemisch erlaubt.', zh: '4 + 4 = 8 = 4 · 2 个 π 电子：是 4n 型，所以光化学允许。', en: '4 + 4 = 8 = 4 · 2 π electrons: a 4n number, so photochemically allowed.' }
    },
    {
      q: { de: 'Warum ist die photochemische [4+2]-Reaktion im Modell verboten?', zh: '模型中光化学 [4+2] 反应为什么是禁阻的？', en: 'Why is the photochemical [4+2] reaction forbidden in the model?' },
      options: [
        { de: 'Die Enden des SOMO von Butadien haben gleiches Vorzeichen, die Enden des LUMO von Ethen entgegengesetztes.', zh: '丁二烯 SOMO 的两端同号，而乙烯 LUMO 的两端异号。', en: 'The ends of the butadiene SOMO have the same sign, the ends of the ethene LUMO opposite signs.' },
        { de: 'Butadien verliert durch das Licht alle π-Elektronen.', zh: '丁二烯受光照后失去了全部 π 电子。', en: 'Butadiene loses all its π electrons in the light.' },
        { de: 'Ethen hat kein unbesetztes Orbital.', zh: '乙烯没有未占轨道。', en: 'Ethene has no unoccupied orbital.' }
      ],
      answer: 0,
      explain: { de: 'Bei ungleichem Muster passt höchstens ein Ende. Die Elektronen bleiben erhalten, eines ist nur angehoben.', zh: '图样不一致时最多只有一端匹配。电子并没有丢失，只是其中一个被提升了。', en: 'With unequal patterns at most one end fits. No electrons are lost, one is only raised.' }
    },
    {
      q: { de: 'Ein Kollege sagt: „Die Reaktion ist symmetrieerlaubt, also läuft sie bei Raumtemperatur schnell.“ Was ist richtig?', zh: '一位同事说：“反应对称性允许，所以室温下一定很快。”哪种说法正确？', en: 'A colleague says: "The reaction is symmetry-allowed, so it runs fast at room temperature." What is correct?' },
      options: [
        { de: 'Nicht unbedingt: Erlaubt sagt nichts Genaues über die Geschwindigkeit; die Aktivierungsenergie kann trotzdem groß sein.', zh: '未必：允许并不能说明反应速率；活化能仍可能很大。', en: 'Not necessarily: allowed says nothing exact about the rate; the activation energy can still be large.' },
        { de: 'Ja, erlaubte Reaktionen haben keine Aktivierungsenergie.', zh: '是的，允许的反应没有活化能。', en: 'Yes, allowed reactions have no activation energy.' },
        { de: 'Nein, erlaubte Reaktionen laufen nur mit UV-Licht.', zh: '不对，允许的反应只能在紫外光下进行。', en: 'No, allowed reactions only run with UV light.' }
      ],
      answer: 0,
      explain: { de: 'Butadien + Ethen ist thermisch erlaubt und braucht trotzdem hohe Temperatur und Druck.', zh: '丁二烯 + 乙烯热反应允许，但仍需要高温和压力。', en: 'Butadiene + ethene is thermally allowed and still needs high temperature and pressure.' }
    }
  ],
  ledger: [
    { v: 200, calc: () => 200, note: 'given: temperature for butadiene + ethene, °C' },
    { v: 0.6, calc: () => Math.sqrt(2 / 5) * Math.sin(2 * Math.PI / 5), note: 'HOMO butadiene end coefficient (Hückel, sim BUT[1][0])' },
    { v: 0.37, calc: () => Math.sqrt(2 / 5) * Math.sin(4 * Math.PI / 5), note: 'HOMO butadiene inner coefficient' },
    { v: 6, calc: () => 4 * 1 + 2, note: 'π electrons [4+2]' },
    { v: 4, calc: () => 2 + 2, note: 'π electrons [2+2]' },
    { v: 8, calc: () => 4 + 4, note: 'π electrons [4+4]' },
    { v: 1.618, calc: () => (1 + Math.sqrt(5)) / 2, note: 'Hückel x of butadiene' },
    { v: 0.618, calc: () => (Math.sqrt(5) - 1) / 2, note: 'Hückel x of butadiene' }
  ]
});
