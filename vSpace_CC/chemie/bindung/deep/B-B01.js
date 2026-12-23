/* B-B01 · Wissen: Atombau: Kern und Schalen / 原子结构：原子核和电子层 / Atomic structure: nucleus and shells */
Lab.deep({
  id: 'B-B01',
  lead: {
    de: 'Jedes [[atom]] hat einen winzigen [[atomkern]] und eine große [[atomhuelle]]. Die Zahl der [[proton]]en legt fest, welches Element es ist. Wie die [[elektron_chem|Elektronen]] auf die Schalen verteilt sind, bestimmt den Platz im [[periodensystem]].',
    zh: '每个[[atom]]都有一个极小的[[atomkern]]和一个很大的[[atomhuelle]]。[[proton]]数决定它是哪种元素。[[elektron_chem]]在各电子层上的分布决定它在[[periodensystem]]里的位置。',
    en: 'Every [[atom]] has a tiny [[atomkern]] and a large [[atomhuelle|electron shell region]]. The number of [[proton]]s decides which element it is. How the [[elektron_chem]]s are spread over the shells fixes its place in the [[periodensystem]].'
  },
  seen: {
    de: `**Kohlenstoff.** Zuerst schwebte ein Kohlenstoffatom über dem Tisch. Im Kern lagen 6 rote Protonen und 6 graue Neutronen dicht beisammen. Außen kreisten 6 blaue Elektronen: 2 auf der Schale K und 4 auf der Schale L. Durch Ziehen konntest du das Modell drehen.

**Von Wasserstoff bis Natrium.** Mit dem Zähler „Ordnungszahl Z“ hast du Z Schritt für Schritt erhöht. Jedes Mal kamen ein Proton und ein Elektron dazu. War eine Schale voll, kam mit dem nächsten Elektron ein neuer Ring dazu.

**Chlor und die Edelgase.** Bei Z = 17 zeigte das Labor: 17 Protonen, 18 Neutronen, 17 Elektronen, Schalen K2 L8 M7. Danach hast du Helium, Neon und Argon gesucht.

<table><tr><th>Z</th><th>Element</th><th>Schalen</th><th>Hauptgruppe</th><th>Periode</th></tr><tr><td>1</td><td>Wasserstoff</td><td>K1</td><td>I</td><td>1</td></tr><tr><td>2</td><td>Helium</td><td>K2</td><td>VIII</td><td>1</td></tr><tr><td>3</td><td>Lithium</td><td>K2 L1</td><td>I</td><td>2</td></tr><tr><td>10</td><td>Neon</td><td>K2 L8</td><td>VIII</td><td>2</td></tr><tr><td>11</td><td>Natrium</td><td>K2 L8 M1</td><td>I</td><td>3</td></tr><tr><td>17</td><td>Chlor</td><td>K2 L8 M7</td><td>VII</td><td>3</td></tr><tr><td>18</td><td>Argon</td><td>K2 L8 M8</td><td>VIII</td><td>3</td></tr></table>`,
    zh: `**碳。** 一开始，一个碳原子悬浮在桌面上方。原子核里 6 个红色质子和 6 个灰色中子紧紧挤在一起。外面有 6 个蓝色电子在转：K 层 2 个，L 层 4 个。拖动鼠标可以旋转模型。

**从氢到钠。** 你用计数器“原子序数 Z”把 Z 一步一步增大。每一步多一个质子和一个电子。一层填满后，再加一个电子就会多出一个新的圆环。

**氯和稀有气体。** 在 Z = 17 时，实验室显示：17 个质子，18 个中子，17 个电子，电子层 K2 L8 M7。之后你找出了氦、氖和氩。

<table><tr><th>Z</th><th>元素</th><th>电子层</th><th>主族</th><th>周期</th></tr><tr><td>1</td><td>氢</td><td>K1</td><td>I</td><td>1</td></tr><tr><td>2</td><td>氦</td><td>K2</td><td>VIII</td><td>1</td></tr><tr><td>3</td><td>锂</td><td>K2 L1</td><td>I</td><td>2</td></tr><tr><td>10</td><td>氖</td><td>K2 L8</td><td>VIII</td><td>2</td></tr><tr><td>11</td><td>钠</td><td>K2 L8 M1</td><td>I</td><td>3</td></tr><tr><td>17</td><td>氯</td><td>K2 L8 M7</td><td>VII</td><td>3</td></tr><tr><td>18</td><td>氩</td><td>K2 L8 M8</td><td>VIII</td><td>3</td></tr></table>`,
    en: `**Carbon.** First a carbon atom floated above the table. In the nucleus 6 red protons and 6 grey neutrons sat closely together. Outside, 6 blue electrons circled: 2 on shell K and 4 on shell L. By dragging you could rotate the model.

**From hydrogen to sodium.** With the counter "Atomic number Z" you raised Z step by step. Each step added one proton and one electron. When a shell was full, the next electron brought a new ring.

**Chlorine and the noble gases.** At Z = 17 the lab showed: 17 protons, 18 neutrons, 17 electrons, shells K2 L8 M7. After that you looked for helium, neon and argon.

<table><tr><th>Z</th><th>element</th><th>shells</th><th>main group</th><th>period</th></tr><tr><td>1</td><td>hydrogen</td><td>K1</td><td>I</td><td>1</td></tr><tr><td>2</td><td>helium</td><td>K2</td><td>VIII</td><td>1</td></tr><tr><td>3</td><td>lithium</td><td>K2 L1</td><td>I</td><td>2</td></tr><tr><td>10</td><td>neon</td><td>K2 L8</td><td>VIII</td><td>2</td></tr><tr><td>11</td><td>sodium</td><td>K2 L8 M1</td><td>I</td><td>3</td></tr><tr><td>17</td><td>chlorine</td><td>K2 L8 M7</td><td>VII</td><td>3</td></tr><tr><td>18</td><td>argon</td><td>K2 L8 M8</td><td>VIII</td><td>3</td></tr></table>`
  },
  why: {
    de: `**Drei Bausteine.** Protonen sind positiv geladen, Elektronen negativ, [[neutron]]en gar nicht. Ein Proton und ein Elektron tragen gleich große Ladungen mit entgegengesetztem Vorzeichen. Hat ein Atom gleich viele von beiden, ist es nach außen ungeladen. Fast die ganze Masse steckt im Kern, denn Elektronen sind sehr leicht.

**Die Ordnungszahl.** Die [[ordnungszahl]] Z zählt die Protonen. Ändert sich Z, ist es ein anderes Element: Mit 6 Protonen ist es Kohlenstoff, mit 7 Stickstoff. Die Neutronenzahl im Labor gehört zur häufigsten Atomsorte des Elements.

**Die Schalen.** Im [[schalenmodell]] hat jede Schale nur begrenzt Platz. **Vergleich:** In einem runden Theater füllen sich zuerst die Plätze ganz innen. Sind sie besetzt, geht es eine Reihe weiter außen weiter. Für die ersten 20 Elemente gilt: K fasst 2 Elektronen, L und M nehmen je bis zu 8 auf, dann beginnt die nächste Schale.

**Die Ordnung im Periodensystem.** Die Zahl der Schalen ergibt die [[periode]]. Die Elektronen auf der äußersten Schale heißen [[valenzelektron]]en. Bei den Hauptgruppen ist ihre Zahl gleich der Gruppennummer, nur Helium hat 2 und steht in Gruppe VIII. Elemente derselben Gruppe verhalten sich oft ähnlich.

**Edelgase.** Helium, Neon und Argon haben eine volle Außenschale, die [[edelgaskonfiguration]]. Sie ist besonders stabil, deshalb gehen [[edelgas]]e kaum Verbindungen ein.

**Modell und Wirklichkeit.** Echte Elektronen laufen nicht wie Planeten auf festen Bahnen. Die Ringe zeigen nur, wie viele Elektronen zu welcher Schale gehören. Auch die Größen stimmen nicht: Wäre der Kern ein 1 mm großes Sandkorn, wäre das Atom einige zehn Meter groß.`,
    zh: `**三种基本粒子。** 质子带正电，电子带负电，[[neutron]]不带电。一个质子和一个电子所带电荷大小相等、符号相反。如果原子里两者一样多，它对外就不带电。几乎全部质量都在原子核里，因为电子非常轻。

**原子序数。** [[ordnungszahl]] Z 就是质子的个数。Z 变了，就是另一种元素：6 个质子是碳，7 个是氮。实验室里的中子数属于该元素最常见的那种原子。

**电子层。** 在[[schalenmodell]]中，每一层的位置是有限的。**比方：** 在圆形剧场里，最里面的座位先坐满。坐满以后，就往外一排接着坐。对前 20 种元素：K 层容纳 2 个电子，L 层和 M 层各最多 8 个，然后开始下一层。

**元素周期表的排列。** 电子层数就是[[periode]]数。最外层的电子叫[[valenzelektron]]。对主族元素，它们的个数等于族序数，只有氦例外：它有 2 个，却排在第 VIII 族。同一族的元素性质常常相似。

**稀有气体。** 氦、氖和氩的最外层是满的，叫[[edelgaskonfiguration]]。它特别稳定，所以[[edelgas]]几乎不和别的物质化合。

**模型与实际。** 真实的电子并不像行星那样沿固定轨道运行。圆环只表示各层有多少个电子。大小也不按比例：如果原子核是一粒 1 mm 大的沙子，原子就有几十米大。`,
    en: `**Three building blocks.** Protons are positively charged, electrons negatively, [[neutron]]s not at all. A proton and an electron carry charges of equal size and opposite sign. If an atom has equally many of both, it is uncharged as a whole. Almost all the mass sits in the nucleus, because electrons are very light.

**The atomic number.** The [[ordnungszahl]] Z counts the protons. If Z changes, it is a different element: with 6 protons it is carbon, with 7 nitrogen. The neutron number in the lab belongs to the most common kind of atom of the element.

**The shells.** In the [[schalenmodell]] each shell has only limited room. **Comparison:** in a round theatre the innermost seats fill first. When they are taken, people carry on one row further out. For the first 20 elements: K holds 2 electrons, L and M take up to 8 each, then the next shell begins.

**The order in the periodic table.** The number of shells gives the [[periode|period]]. The electrons on the outermost shell are called [[valenzelektron]]s. In the main groups their number equals the group number; only helium has 2 and stands in group VIII. Elements of the same group often behave alike.

**Noble gases.** Helium, neon and argon have a full outer shell, the [[edelgaskonfiguration]]. It is especially stable, so [[edelgas]]es hardly form compounds.

**Model and reality.** Real electrons do not run on fixed tracks like planets. The rings only show how many electrons belong to which shell. The sizes are not right either: if the nucleus were a 1 mm grain of sand, the atom would be some tens of metres across.`
  },
  formula: {
    intro: {
      de: 'Die Außenelektronen findest du durch Abzählen: Ziehe von Z alle Elektronen auf den inneren Schalen ab. Das gilt für ungeladene Atome.',
      zh: '数一数就能得到最外层电子数：从 Z 中减去内层的全部电子。这适用于不带电的原子。',
      en: 'You find the outer electrons by counting: subtract from Z all the electrons on the inner shells. This holds for uncharged atoms.'
    },
    eq: {
      de: 'Außenelektronen = Z − innere Elektronen',
      zh: '最外层电子数 = Z − 内层电子数',
      en: 'outer electrons = Z − inner electrons'
    },
    read: {
      de: '„Außenelektronen gleich Ordnungszahl minus innere Elektronen.“',
      zh: '“最外层电子数等于原子序数减去内层电子数。”',
      en: '"Outer electrons equal atomic number minus inner electrons."'
    },
    symbols: [
      ['Z', { de: 'Ordnungszahl: Zahl der Protonen, beim ungeladenen Atom auch der Elektronen', zh: '原子序数：质子数，在不带电的原子中也等于电子数', en: 'atomic number: number of protons, in an uncharged atom also of electrons' }]
    ],
    example: {
      de: 'Chlor: Auf K und L sitzen 2 + 8 = 10 Elektronen. Es bleiben 17 − 10 = 7 Außenelektronen.',
      zh: '氯：K 层和 L 层共有 2 + 8 = 10 个电子。剩下 17 − 10 = 7 个最外层电子。',
      en: 'Chlorine: shells K and L hold 2 + 8 = 10 electrons. That leaves 17 − 10 = 7 outer electrons.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Zahl der Neutronen legt fest, welches Element es ist.“', zh: '“中子数决定是哪种元素。”', en: '"The number of neutrons decides which element it is."' },
      fix: { de: 'Das Element legt allein die Zahl der Protonen fest. Atome desselben Elements können verschieden viele Neutronen haben.', zh: '元素只由质子数决定。同一种元素的原子可以有不同数目的中子。', en: 'The element is fixed by the number of protons alone. Atoms of the same element can have different numbers of neutrons.' }
    },
    {
      claim: { de: '„Die Elektronen kreisen wie kleine Planeten auf festen Bahnen.“', zh: '“电子像小行星一样沿固定轨道转圈。”', en: '"The electrons circle like little planets on fixed paths."' },
      fix: { de: 'Das Kreisen im Labor ist nur Darstellung. Das Schalenmodell hilft beim Zählen, zeigt aber nicht, wie sich Elektronen wirklich bewegen.', zh: '实验室里的转动只是一种画法。电子层模型便于计数，但并不表示电子真正怎样运动。', en: 'The circling in the lab is only a way of drawing. The shell model helps with counting but does not show how electrons really move.' }
    },
    {
      claim: { de: '„Eine Außenschale ist immer erst mit 8 Elektronen voll.“', zh: '“最外层总是要有 8 个电子才算满。”', en: '"An outer shell is always full only with 8 electrons."' },
      fix: { de: 'Die Schale K fasst nur 2. Helium hat deshalb schon mit 2 Elektronen eine volle Außenschale.', zh: 'K 层只能容纳 2 个。所以氦有 2 个电子时最外层就已经满了。', en: 'Shell K holds only 2. So helium already has a full outer shell with 2 electrons.' }
    }
  ],
  life: {
    de: `**Ballons:** Viele Ballons sind mit Helium gefüllt. Es ist leichter als Luft und brennt nicht, denn als Edelgas geht es kaum Verbindungen ein.

**Leuchtröhren:** Fließt Strom durch Neon, leuchtet es orangerot.

**Glühlampen:** Viele alte Glühlampen sind mit Argon gefüllt. Der heiße Draht kann darin nicht verbrennen.

**Kochsalz:** Es ist eine Verbindung aus Natrium und Chlor. Natrium hat 1 Außenelektron, Chlor 7.

**Wie geht es weiter?** In der nächsten Lektion „Isotope: gleiches Element, verschieden schwer“ untersuchst du Atome mit gleich vielen Protonen, aber verschieden vielen Neutronen.`,
    zh: `**气球：** 许多气球里充的是氦气。它比空气轻，而且不会燃烧，因为稀有气体几乎不和别的物质化合。

**霓虹灯管：** 电流通过氖气时，它发出橙红色的光。

**白炽灯：** 许多老式白炽灯里充有氩气。灼热的灯丝在里面不会烧掉。

**食盐：** 它是钠和氯组成的化合物。钠最外层有 1 个电子，氯有 7 个。

**接下来学什么？** 在下一课“同位素：同一元素，质量不同”中，你会研究质子数相同、中子数不同的原子。`,
    en: `**Balloons:** Many balloons are filled with helium. It is lighter than air and does not burn, because as a noble gas it hardly forms compounds.

**Neon tubes:** When a current flows through neon, it glows orange-red.

**Light bulbs:** Many old filament bulbs are filled with argon. The hot wire cannot burn in it.

**Table salt:** It is a compound of sodium and chlorine. Sodium has 1 outer electron, chlorine 7.

**What comes next?** In the next lesson, "Isotopes: same element, different mass", you examine atoms with the same number of protons but different numbers of neutrons.`
  },
  quiz: [
    {
      q: { de: 'Ein ungeladenes Atom hat 13 Protonen. Wie viele Elektronen sitzen auf seiner äußersten Schale?', zh: '一个不带电的原子有 13 个质子。它最外层有几个电子？', en: 'An uncharged atom has 13 protons. How many electrons are on its outermost shell?' },
      options: [
        { de: '3', zh: '3 个', en: '3' },
        { de: '5', zh: '5 个', en: '5' },
        { de: '13', zh: '13 个', en: '13' }
      ],
      answer: 0,
      explain: { de: '13 Elektronen verteilen sich als K2 L8 M3. Es ist Aluminium.', zh: '13 个电子按 K2 L8 M3 分布。这是铝。', en: 'The 13 electrons are arranged as K2 L8 M3. It is aluminium.' }
    },
    {
      q: { de: 'Welches dieser Elemente hat so viele Außenelektronen wie Sauerstoff (Z = 8)?', zh: '下列哪种元素的最外层电子数和氧（Z = 8）一样？', en: 'Which of these elements has as many outer electrons as oxygen (Z = 8)?' },
      options: [
        { de: 'Schwefel (Z = 16)', zh: '硫（Z = 16）', en: 'sulfur (Z = 16)' },
        { de: 'Stickstoff (Z = 7)', zh: '氮（Z = 7）', en: 'nitrogen (Z = 7)' },
        { de: 'Neon (Z = 10)', zh: '氖（Z = 10）', en: 'neon (Z = 10)' }
      ],
      answer: 0,
      explain: { de: 'Sauerstoff hat K2 L6, Schwefel K2 L8 M6: je 6 Außenelektronen. Stickstoff hat 5, Neon 8.', zh: '氧是 K2 L6，硫是 K2 L8 M6：最外层都是 6 个。氮是 5 个，氖是 8 个。', en: 'Oxygen has K2 L6, sulfur K2 L8 M6: 6 outer electrons each. Nitrogen has 5, neon 8.' }
    },
    {
      q: { de: 'Welche Angabe allein legt fest, um welches Element es sich handelt?', zh: '单凭哪一个数就能确定是哪种元素？', en: 'Which number on its own decides which element it is?' },
      options: [
        { de: 'die Zahl der Protonen', zh: '质子数', en: 'the number of protons' },
        { de: 'die Zahl der Neutronen', zh: '中子数', en: 'the number of neutrons' },
        { de: 'die Zahl der Schalen', zh: '电子层数', en: 'the number of shells' }
      ],
      answer: 0,
      explain: { de: 'Die Protonenzahl ist die Ordnungszahl. Viele Elemente haben gleich viele Schalen, und auch die Neutronenzahl kann bei verschiedenen Elementen gleich sein.', zh: '质子数就是原子序数。很多元素的电子层数相同，不同元素的中子数也可能相同。', en: 'The proton number is the atomic number. Many elements have the same number of shells, and different elements can also have the same number of neutrons.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => 6, note: 'carbon Z: protons, electrons, neutrons (6 in CHEM data)' },
    { v: 4, calc: () => 6 - 2, note: 'carbon electrons on L' },
    { v: 7, calc: () => 17 - 2 - 8, note: 'chlorine outer electrons; also N has Z = 7' },
    { v: 17, calc: () => 17, note: 'chlorine protons/electrons' },
    { v: 18, calc: () => 18, note: 'chlorine neutrons (CHEM data); argon Z' },
    { v: 10, calc: () => 2 + 8, note: 'inner electrons of chlorine; neon Z' }
  ]
});
