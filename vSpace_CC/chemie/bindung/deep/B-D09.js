/* B-D09 · Wissen: Elektronenkonfiguration und Ionisierungsenergien / 电子排布与逐级电离能 / Electron configuration and ionisation energies */
Lab.deep({
  id: 'B-D09',
  lead: {
    de: 'Die **Elektronenkonfiguration** beschreibt, auf welche Orbitale sich die Elektronen eines Atoms verteilen. Im Grundzustand folgt sie meist aus drei Regeln, und die **Ionisierungsenergien** zeigen im Experiment, dass die Elektronen wirklich in Schalen angeordnet sind.',
    zh: '**电子排布**描述一个原子的电子分布在哪些轨道上。基态原子的排布大多可由三条规则推出，而**电离能**用实验表明：电子确实是分层排列的。',
    en: 'The **electron configuration** describes over which orbitals the electrons of an atom are distributed. In the ground state it mostly follows from three rules, and **ionisation energies** show experimentally that the electrons really are arranged in shells.'
  },
  seen: {
    de: `Zuerst hast du das Kästchenschema von Kohlenstoff (Z = 6) gesehen: 1s² 2s² 2p². Jedes Kästchen ist ein [[orbital]], jeder Pfeil ein Elektron. In zwei der drei 2p-Kästchen steht je ein Pfeil, das dritte ist leer. Beim Stickstoff (Z = 7) ging das neue Elektron in dieses leere Kästchen.

Bei Argon (Z = 18) solltest du vorhersagen, wohin beim Kalium (Z = 19) das nächste Elektron kommt. Es geht ins 4s-Orbital, obwohl 3d noch leer ist. Danach bist du von Vanadium über Chrom zu Mangan gegangen.

<table><tr><th>Element</th><th>Anzeige (Ende der Konfiguration)</th><th>ungepaarte Elektronen</th></tr><tr><td>C (6)</td><td>2p²</td><td>2</td></tr><tr><td>N (7)</td><td>2p³</td><td>3</td></tr><tr><td>K (19)</td><td>4s¹</td><td>1</td></tr><tr><td>V (23)</td><td>3d³ 4s²</td><td>3</td></tr><tr><td>Cr (24)</td><td>3d⁵ 4s¹</td><td>6</td></tr><tr><td>Mn (25)</td><td>3d⁵ 4s²</td><td>5</td></tr></table>

Im zweiten Teil hast du die Ionisierungsenergien als Säulen gesehen. Bei Natrium ist I₁ = 496 kJ/mol klein, I₂ = 4562 kJ/mol aber 9,2-mal so groß. Bei Magnesium liegt der größte Sprung zwischen I₂ = 1451 und I₃ = 7733 kJ/mol (Faktor 5,3). Schließlich hast du das Element mit drei [[valenzelektron|Valenzelektronen]] gesucht: Aluminium, mit dem Sprung von I₃ = 2745 auf I₄ = 11 577 kJ/mol (Faktor 4,2).`,
    zh: `你首先看到的是碳（Z = 6）的轨道表示式：1s² 2s² 2p²。每个方框是一个[[orbital]]，每个箭头是一个电子。三个 2p 方框中有两个各有一个箭头，第三个是空的。到了氮（Z = 7），新电子进入了这个空方框。

在氩（Z = 18）处，你要预测钾（Z = 19）的下一个电子去哪里。它进入 4s 轨道，尽管 3d 还空着。之后你从钒经过铬走到了锰。

<table><tr><th>元素</th><th>读数（排布的末尾部分）</th><th>未成对电子</th></tr><tr><td>C (6)</td><td>2p²</td><td>2</td></tr><tr><td>N (7)</td><td>2p³</td><td>3</td></tr><tr><td>K (19)</td><td>4s¹</td><td>1</td></tr><tr><td>V (23)</td><td>3d³ 4s²</td><td>3</td></tr><tr><td>Cr (24)</td><td>3d⁵ 4s¹</td><td>6</td></tr><tr><td>Mn (25)</td><td>3d⁵ 4s²</td><td>5</td></tr></table>

第二部分里，你看到了用柱子表示的电离能。钠的 I₁ = 496 kJ/mol 很小，而 I₂ = 4562 kJ/mol 是它的 9.2 倍。镁的最大跃升在 I₂ = 1451 与 I₃ = 7733 kJ/mol 之间（5.3 倍）。最后你寻找有三个[[valenzelektron|价电子]]的元素：铝，它从 I₃ = 2745 跃升到 I₄ = 11 577 kJ/mol（4.2 倍）。`,
    en: `First you saw the box diagram of carbon (Z = 6): 1s² 2s² 2p². Each box is an [[orbital]], each arrow an electron. Two of the three 2p boxes hold one arrow each, the third is empty. For nitrogen (Z = 7) the new electron went into this empty box.

At argon (Z = 18) you had to predict where the next electron goes for potassium (Z = 19). It goes into the 4s orbital, although 3d is still empty. Then you went from vanadium past chromium to manganese.

<table><tr><th>Element</th><th>readout (end of the configuration)</th><th>unpaired electrons</th></tr><tr><td>C (6)</td><td>2p²</td><td>2</td></tr><tr><td>N (7)</td><td>2p³</td><td>3</td></tr><tr><td>K (19)</td><td>4s¹</td><td>1</td></tr><tr><td>V (23)</td><td>3d³ 4s²</td><td>3</td></tr><tr><td>Cr (24)</td><td>3d⁵ 4s¹</td><td>6</td></tr><tr><td>Mn (25)</td><td>3d⁵ 4s²</td><td>5</td></tr></table>

In the second part you saw the ionisation energies as columns. For sodium I₁ = 496 kJ/mol is small, but I₂ = 4562 kJ/mol is 9.2 times as large. For magnesium the largest jump lies between I₂ = 1451 and I₃ = 7733 kJ/mol (factor 5.3). Finally you looked for the element with three [[valenzelektron|valence electrons]]: aluminium, with the jump from I₃ = 2745 to I₄ = 11,577 kJ/mol (factor 4.2).`
  },
  why: {
    de: `**So liest du die Schreibweise.** In 2p³ steht die 2 für die Schale, p für die Art der Unterschale und die hochgestellte 3 für die Zahl der Elektronen darin. Eine s-Unterschale besteht aus einem Orbital, eine p-Unterschale aus drei und eine d-Unterschale aus fünf. Sie fassen also höchstens 2, 6 und 10 Elektronen. Die Abkürzung [Ar] steht für alle 18 Elektronen, die wie beim Edelgas Argon angeordnet sind. Die Elektronen der äußersten Schale bestimmen bei Hauptgruppenelementen vor allem, welche Bindungen und Ionen entstehen.

**Energieprinzip.** Im Grundzustand hat das Atom die kleinstmögliche Energie. Deshalb werden die Orbitale in dieser Reihenfolge besetzt: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. Stell dir ein Haus vor, in dem die unteren Zimmer zuerst vermietet werden.

**Warum 4s vor 3d?** Ein 4s-Elektron hält sich zwar im Mittel weit außen auf, kommt aber mit einer kleinen Wahrscheinlichkeit auch sehr nahe an den Kern. Dort wird die Kernladung weniger durch andere Elektronen abgeschwächt. Bei Kalium und Calcium liegt 4s deshalb tiefer als 3d. Die Abstände sind aber klein. Ab Scandium liegt 3d etwas tiefer, und beim Ionisieren dieser Metalle gehen die 4s-Elektronen zuerst weg. Die Höhen der Kästchen im Labor sind nur schematisch.

**Pauli-Prinzip.** Ein Orbital fasst höchstens zwei Elektronen, und diese haben entgegengesetzten Spin. Deshalb sammeln sich nicht alle Elektronen im 1s-Orbital.

**Hundsche Regel.** Elektronen stoßen sich ab. In verschiedenen Orbitalen derselben Energie kommen sie sich weniger nahe als zu zweit in einem. Mit parallelem Spin ist die Energie noch etwas niedriger.

**Ausnahmen.** Bei Chrom und Kupfer liegen 4s und 3d so dicht beieinander, dass [Ar] 3d⁵ 4s¹ und [Ar] 3d¹⁰ 4s¹ günstiger sind. Die halb oder ganz gefüllte d-Unterschale ist eine hilfreiche Merkregel, erklärt aber nicht alle Ausnahmen bei schwereren Elementen.

**Warum wachsen die Ionisierungsenergien?** Nach jeder Abtrennung bleibt ein Ion zurück, das stärker positiv ist und die übrigen Elektronen stärker anzieht. Jede weitere Ionisierungsenergie ist daher größer. Ein **Sprung** entsteht, wenn das nächste Elektron aus einer inneren Schale kommen muss. Diese liegt viel näher am Kern, und weniger Elektronen schirmen die Kernladung ab. So verraten die Sprünge die Zahl der Valenzelektronen.

Weil die Werte von wenigen hundert bis über zehntausend reichen, sind die Säulen logarithmisch skaliert: Gleiche Höhenunterschiede bedeuten gleiche Faktoren.`,
    zh: `**怎样读这种写法。** 在 2p³ 中，2 表示电子层，p 表示亚层的类型，右上角的 3 表示其中的电子数。s 亚层有一个轨道，p 亚层有三个，d 亚层有五个，因此最多分别容纳 2、6、10 个电子。缩写 [Ar] 表示像稀有气体氩那样排布的全部 18 个电子。对主族元素来说，最外层电子主要决定形成什么键和什么离子。

**能量最低原理。** 基态原子的能量尽可能低。因此轨道按以下顺序填充：1s、2s、2p、3s、3p、4s、3d、4p。可以想象一栋房子，楼下的房间先租出去。

**为什么 4s 先于 3d？** 4s 电子平均说来离核较远，但也有一定的小概率非常靠近原子核。在那里，核电荷被其他电子削弱得较少。因此对钾和钙来说，4s 的能量低于 3d。不过两者相差很小。从钪开始 3d 略低一些，这些金属电离时先失去 4s 电子。实验室里方框的高低只是示意。

**泡利原理。** 一个轨道最多容纳两个电子，并且它们自旋相反。所以电子不会全都挤在 1s 轨道里。

**洪特规则。** 电子彼此排斥。分处能量相同的不同轨道时，它们靠得不像挤在同一轨道里那么近。自旋平行时能量还要低一些。

**例外。** 铬和铜的 4s 与 3d 能量非常接近，以致 [Ar] 3d⁵ 4s¹ 和 [Ar] 3d¹⁰ 4s¹ 更有利。“半充满或全充满的 d 亚层”是好用的记忆规则，但不能解释较重元素的所有例外。

**电离能为什么逐级增大？** 每移走一个电子，剩下的离子正电性更强，对其余电子吸引更强。所以下一级电离能总是更大。当下一个电子必须从内层移走时，就出现**跃升**。内层离核近得多，屏蔽核电荷的电子也更少。因此跃升的位置透露了价电子的数目。

由于数值从几百到一万以上，柱子按对数刻度绘制：相同的高度差表示相同的倍数。`,
    en: `**How to read the notation.** In 2p³ the 2 stands for the shell, p for the type of subshell and the raised 3 for the number of electrons in it. An s subshell consists of one orbital, a p subshell of three and a d subshell of five. So they hold at most 2, 6 and 10 electrons. The abbreviation [Ar] stands for all 18 electrons arranged as in the noble gas argon. In main-group elements the outermost electrons largely decide which bonds and ions form.

**Aufbau principle.** In the ground state the atom has the lowest possible energy. So the orbitals are filled in this order: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. Picture a house where the lower rooms are let first.

**Why 4s before 3d?** A 4s electron is on average far out, but with a small probability it also comes very close to the nucleus. There the nuclear charge is less weakened by other electrons. For potassium and calcium 4s therefore lies below 3d. The gaps are small, though. From scandium on 3d lies slightly lower, and when these metals are ionised the 4s electrons leave first. The heights of the boxes in the lab are only schematic.

**Pauli principle.** An orbital holds at most two electrons, and these have opposite spins. That is why the electrons do not all gather in the 1s orbital.

**Hund's rule.** Electrons repel each other. In different orbitals of the same energy they come less close than as a pair in one orbital. With parallel spins the energy is a little lower still.

**Exceptions.** In chromium and copper 4s and 3d lie so close together that [Ar] 3d⁵ 4s¹ and [Ar] 3d¹⁰ 4s¹ are more favourable. The half-filled or full d subshell is a helpful rule of thumb, but it does not explain all exceptions among heavier elements.

**Why do ionisation energies grow?** After each removal an ion remains that is more positive and attracts the other electrons more strongly. So each further ionisation energy is larger. A **jump** appears when the next electron has to come from an inner shell. That shell is much closer to the nucleus, and fewer electrons screen the nuclear charge. So the jumps reveal the number of valence electrons.

Because the values range from a few hundred to more than ten thousand, the columns use a logarithmic scale: equal height differences mean equal factors.`
  },
  formula: {
    intro: {
      de: 'Die Anzeige vergleicht benachbarte Ionisierungsenergien. Am größten Faktor erkennst du den Sprung.',
      zh: '读数比较相邻两级电离能。倍数最大处就是跃升。',
      en: 'The readout compares neighbouring ionisation energies. The largest factor marks the jump.'
    },
    eq: 'f = Iₙ₊₁ / Iₙ',
    read: {
      de: 'f ist gleich I n plus eins durch I n.',
      zh: 'f 等于 I n 加一除以 I n。',
      en: 'f equals I n plus one divided by I n.'
    },
    symbols: [
      ['Iₙ', { de: 'Energie, um nach den ersten n − 1 Elektronen das n-te abzutrennen, in kJ/mol', zh: '在移走 n − 1 个电子之后，再移走第 n 个电子所需的能量，单位 kJ/mol', en: 'energy needed to remove the n-th electron after the first n − 1, in kJ/mol' }],
      ['f', { de: 'Faktor zwischen zwei benachbarten Werten, ohne Einheit', zh: '相邻两个值之间的倍数，无单位', en: 'factor between two neighbouring values, no unit' }],
      ['n', { de: 'Liegt der größte Faktor zwischen Iₙ und Iₙ₊₁, hat ein Hauptgruppenelement n Valenzelektronen', zh: '若最大倍数出现在 Iₙ 与 Iₙ₊₁ 之间，该主族元素就有 n 个价电子', en: 'if the largest factor lies between Iₙ and Iₙ₊₁, a main-group element has n valence electrons' }]
    ],
    example: {
      de: 'Magnesium: I₃ / I₂ = 7733 / 1451 = 5,3. Dagegen ist I₂ / I₁ = 1451 / 738 nur 2,0. Der Sprung liegt nach I₂, also hat Magnesium 2 Valenzelektronen.',
      zh: '镁：I₃ / I₂ = 7733 / 1451 = 5.3。而 I₂ / I₁ = 1451 / 738 只有 2.0。跃升在 I₂ 之后，所以镁有 2 个价电子。',
      en: 'Magnesium: I₃ / I₂ = 7733 / 1451 = 5.3. In contrast, I₂ / I₁ = 1451 / 738 is only 2.0. The jump comes after I₂, so magnesium has 2 valence electrons.'
    },
    deeper: {
      de: 'Auch die anderen Elemente im Labor passen ins Bild: Bei Silicium liegt der größte Faktor (3,7) zwischen I₄ und I₅, bei Phosphor (3,4) zwischen I₅ und I₆.',
      zh: '实验室中的其他元素也符合这一规律：硅的最大倍数（3.7）在 I₄ 与 I₅ 之间，磷的（3.4）在 I₅ 与 I₆ 之间。',
      en: 'The other elements in the lab fit the picture too: for silicon the largest factor (3.7) lies between I₄ and I₅, for phosphorus (3.4) between I₅ and I₆.'
    }
  },
  mistakes: [
    {
      claim: { de: '„4s liegt immer unter 3d.“', zh: '“4s 的能量总是低于 3d。”', en: '"4s is always below 3d."' },
      fix: {
        de: 'Das gilt beim Auffüllen von Kalium und Calcium. Bei den Übergangsmetallen liegt 3d etwas tiefer, und beim Ionisieren verlassen zuerst die 4s-Elektronen das Atom. Fe²⁺ ist daher [Ar] 3d⁶.',
        zh: '这只适用于钾和钙的电子填充。在过渡金属中 3d 略低，电离时先离开原子的是 4s 电子。所以 Fe²⁺ 是 [Ar] 3d⁶。',
        en: 'That holds when potassium and calcium are filled. In the transition metals 3d lies slightly lower, and on ionisation the 4s electrons leave first. So Fe²⁺ is [Ar] 3d⁶.'
      }
    },
    {
      claim: { de: '„Die 2p-Orbitale werden eins nach dem anderen ganz gefüllt.“', zh: '“2p 轨道是填满一个再填下一个。”', en: '"The 2p orbitals are filled completely one after another."' },
      fix: {
        de: 'Nach der Hundschen Regel erhält zuerst jedes der drei Orbitale ein Elektron mit parallelem Spin. Erst beim Sauerstoff entsteht in 2p ein Paar.',
        zh: '按照洪特规则，三个轨道先各得到一个自旋平行的电子。到氧才在 2p 中出现一对电子。',
        en: 'By Hund\'s rule each of the three orbitals first gets one electron with parallel spin. A pair appears in 2p only for oxygen.'
      }
    },
    {
      claim: { de: '„Ein Orbital ist eine Kreisbahn, auf der das Elektron läuft.“', zh: '“轨道是电子绕圈运动的圆形路径。”', en: '"An orbital is a circular path the electron runs along."' },
      fix: {
        de: 'Ein Orbital beschreibt, mit welcher Wahrscheinlichkeit man ein Elektron wo findet. Das Kästchen ist nur ein Symbol dafür und zeigt keine Form.',
        zh: '轨道描述在各处找到电子的概率。方框只是它的符号，不表示形状。',
        en: 'An orbital describes how likely one is to find an electron at each place. The box is only a symbol for it and shows no shape.'
      }
    },
    {
      claim: { de: '„Ein Sprung entsteht einfach, weil jede Ionisierungsenergie größer ist als die vorige.“', zh: '“跃升不过是因为每一级电离能都比前一级大。”', en: '"A jump is simply due to each ionisation energy being larger than the one before."' },
      fix: {
        de: 'Größer wird jeder Wert, aber meist nur mäßig. Der auffällig große Faktor zeigt den Wechsel in eine innere Schale.',
        zh: '每一级确实都更大，但通常只是适度增大。特别大的倍数表示换到了内层。',
        en: 'Every value is larger, but mostly only moderately. The strikingly large factor shows the change to an inner shell.'
      }
    }
  ],
  life: {
    de: `Die Ionen, die du kennst, passen zu den Sprüngen: Im Kochsalz steckt Na⁺, in vielen Mineralwässern Mg²⁺, und die dünne schützende Oxidschicht auf Aluminium enthält Al³⁺. Ungepaarte Elektronen spielen auch beim Magnetismus eine Rolle: Eisen ist magnetisierbar, weil die ungepaarten 3d-Elektronen vieler Atome sich gleich ausrichten können.

In der nächsten Lektion, „Kohlenstoff: Diamant, Graphit, Fulleren“, siehst du, wie dieselben Kohlenstoffatome mit vier Valenzelektronen ganz verschiedene Stoffe bilden.`,
    zh: `你熟悉的离子与跃升的位置相符：食盐中有 Na⁺，许多矿泉水中有 Mg²⁺，铝表面那层薄薄的保护性氧化膜含有 Al³⁺。未成对电子与磁性也有关系：铁能被磁化，是因为许多原子的未成对 3d 电子可以朝同一方向排列。

下一课“碳：金刚石、石墨、富勒烯”中，你会看到同样是有四个价电子的碳原子，如何组成性质迥异的物质。`,
    en: `The ions you know fit the jumps: table salt contains Na⁺, many mineral waters contain Mg²⁺, and the thin protective oxide layer on aluminium contains Al³⁺. Unpaired electrons also matter for magnetism: iron can be magnetised because the unpaired 3d electrons of many atoms can line up in the same direction.

In the next lesson, "Carbon: diamond, graphite, fullerene", you will see how the same carbon atoms with four valence electrons form very different substances.`
  },
  quiz: [
    {
      q: { de: 'Wie viele ungepaarte Elektronen hat ein Eisenatom ([Ar] 3d⁶ 4s²) im Grundzustand?', zh: '基态铁原子（[Ar] 3d⁶ 4s²）有几个未成对电子？', en: 'How many unpaired electrons does an iron atom ([Ar] 3d⁶ 4s²) have in the ground state?' },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }, { de: '2', zh: '2', en: '2' }, { de: '0', zh: '0', en: '0' }],
      answer: 0,
      explain: { de: 'Fünf 3d-Orbitale mit sechs Elektronen: ein Paar und vier einzelne. 4s² ist gepaart.', zh: '五个 3d 轨道放六个电子：一对加四个单电子。4s² 是成对的。', en: 'Five 3d orbitals with six electrons: one pair and four single ones. 4s² is paired.' }
    },
    {
      q: { de: 'Ein Hauptgruppenelement hat I₁ = 590, I₂ = 1145, I₃ = 4912 kJ/mol. Wie viele Valenzelektronen hat es?', zh: '某主族元素的 I₁ = 590、I₂ = 1145、I₃ = 4912 kJ/mol。它有几个价电子？', en: 'A main-group element has I₁ = 590, I₂ = 1145, I₃ = 4912 kJ/mol. How many valence electrons does it have?' },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '1', zh: '1', en: '1' }, { de: '3', zh: '3', en: '3' }],
      answer: 0,
      explain: { de: 'I₂/I₁ ist etwa 2, I₃/I₂ etwa 4. Der große Sprung liegt nach I₂.', zh: 'I₂/I₁ 约为 2，I₃/I₂ 约为 4。大的跃升在 I₂ 之后。', en: 'I₂/I₁ is about 2, I₃/I₂ about 4. The big jump comes after I₂.' }
    },
    {
      q: { de: 'Welche Konfiguration hat ein Fe²⁺-Ion im Grundzustand?', zh: '基态 Fe²⁺ 离子的电子排布是什么？', en: 'What is the configuration of an Fe²⁺ ion in the ground state?' },
      options: [{ de: '[Ar] 3d⁶', zh: '[Ar] 3d⁶', en: '[Ar] 3d⁶' }, { de: '[Ar] 3d⁴ 4s²', zh: '[Ar] 3d⁴ 4s²', en: '[Ar] 3d⁴ 4s²' }, { de: '[Ar] 3d⁵ 4s¹', zh: '[Ar] 3d⁵ 4s¹', en: '[Ar] 3d⁵ 4s¹' }],
      answer: 0,
      explain: { de: 'Beim Ionisieren der Übergangsmetalle gehen zuerst die 4s-Elektronen weg.', zh: '过渡金属电离时先失去 4s 电子。', en: 'When transition metals are ionised, the 4s electrons leave first.' }
    }
  ],
  ledger: [
    { v: 496, calc: () => 496, note: 'I1 Na (sim table IE)' },
    { v: 4562, calc: () => 4562, note: 'I2 Na' },
    { v: 9.2, calc: () => 4562 / 496, note: 'factor Na I2/I1' },
    { v: 738, calc: () => 738, note: 'I1 Mg' },
    { v: 1451, calc: () => 1451, note: 'I2 Mg' },
    { v: 7733, calc: () => 7733, note: 'I3 Mg' },
    { v: 5.3, calc: () => 7733 / 1451, note: 'factor Mg I3/I2' },
    { v: 2.0, calc: () => 1451 / 738, note: 'factor Mg I2/I1' },
    { v: 2745, calc: () => 2745, note: 'I3 Al' },
    { v: 11577, calc: () => 11577, note: 'I4 Al' },
    { v: 4.2, calc: () => 11577 / 2745, note: 'factor Al I4/I3' },
    { v: 3.7, calc: () => 16091 / 4356, note: 'factor Si I5/I4' },
    { v: 3.4, calc: () => 21267 / 6274, note: 'factor P I6/I5' }
  ]
});
