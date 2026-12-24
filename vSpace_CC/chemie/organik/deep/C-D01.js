/* C-D01 · Wissen: Chiralität – Moleküle und ihr Spiegelbild / 手性：分子和它的镜像 / Chirality: molecules and their mirror images */
Lab.deep({
  id: 'C-D01',
  lead: {
    de: 'Manche Moleküle lassen sich durch keine Drehung mit ihrem Spiegelbild zur Deckung bringen – wie linke und rechte Hand. Sie heißen [[chiral]]. Meist liegt das an einem C-Atom mit **vier verschiedenen** Substituenten.',
    zh: '有些分子无论怎样旋转都不能与它的镜像重合——就像左手和右手。这样的分子叫作[[chiral|手性]]分子。原因通常是有一个 C 原子连着**四个各不相同**的取代基。',
    en: 'Some molecules cannot be brought into coincidence with their mirror image by any rotation – like a left and a right hand. They are called [[chiral]]. Usually the reason is a C atom with **four different** substituents.'
  },
  seen: {
    de: `Links stand das Original von Bromchlorfluormethan CHBrClF, rechts hinter dem Spiegel sein Spiegelbild. Die vier Atome am C-Atom sitzen in den Ecken eines [[tetraeder|Tetraeders]]: Br oben, H hinten, Cl vorne rechts, F vorne links. Im Spiegelbild haben Cl und F die Plätze getauscht.

Dann lag das Spiegelbild über dem Original, und du hast es in 30°-Schritten gedreht und gekippt. Ohne Kippen liegt Br bei diesen drei Drehungen immer richtig:

<table><tr><th>Drehung</th><th>auch deckungsgleich</th><th>vertauscht</th></tr><tr><td>0°</td><td>H</td><td>Cl und F</td></tr><tr><td>120°</td><td>Cl</td><td>H und F</td></tr><tr><td>240°</td><td>F</td><td>H und Cl</td></tr></table>

Die Anzeige blieb immer bei „nicht deckungsgleich“. Die beiden Regler haben je 12 Stellungen, zusammen also 144. Keine davon passt.

Danach war ein F durch ein zweites H ersetzt: **CH₂BrCl**. Jetzt klappt es: Bei **Drehung 120°** und Kippung 0° meldet die Anzeige „deckungsgleich: Alle Atome liegen aufeinander!“.

Zuletzt kam die Milchsäure. Dort zeigte die Zeichnung zwei Formen: **L-Milchsäure (S)** als Original mit HO links und **D-Milchsäure (R)** als Spiegelbild mit OH rechts. Auch hier passte keine deiner Stellungen.`,
    zh: `左边是溴氯氟甲烷 CHBrClF 的原分子，镜子右边是它的镜像。C 原子上的四个原子位于一个[[tetraeder|四面体]]的四个顶角：Br 在上，H 在后，Cl 在右前，F 在左前。在镜像中，Cl 和 F 互换了位置。

接着镜像叠放到了原分子上，你以每档 30° 旋转、翻转它。不翻转时，在下面三个旋转角度下 Br 总是位置正确：

<table><tr><th>旋转</th><th>另一个重合的原子</th><th>位置互换</th></tr><tr><td>0°</td><td>H</td><td>Cl 和 F</td></tr><tr><td>120°</td><td>Cl</td><td>H 和 F</td></tr><tr><td>240°</td><td>F</td><td>H 和 Cl</td></tr></table>

读数一直是“不能重合”。两个滑块各有 12 个位置，一共 144 种组合。没有一种能重合。

然后把 F 换成了第二个 H：**CH₂BrCl**。这次成功了：**旋转 120°**、翻转 0° 时，读数显示“完全重合：所有原子都重叠在一起！”。

最后是乳酸。图中画出两种形式：原分子是 **L-乳酸 (S)**，HO 在左；镜像是 **D-乳酸 (R)**，OH 在右。这里你试过的位置也没有一个能重合。`,
    en: `On the left stood the original of bromochlorofluoromethane CHBrClF, on the right, behind the mirror, its mirror image. The four atoms on the C atom sit at the corners of a [[tetraeder|tetrahedron]]: Br at the top, H at the back, Cl front right, F front left. In the mirror image Cl and F have swapped places.

Then the mirror image lay over the original, and you turned and tilted it in 30° steps. Without tilting, Br is always in the right place at these three turns:

<table><tr><th>turn</th><th>also coinciding</th><th>swapped</th></tr><tr><td>0°</td><td>H</td><td>Cl and F</td></tr><tr><td>120°</td><td>Cl</td><td>H and F</td></tr><tr><td>240°</td><td>F</td><td>H and Cl</td></tr></table>

The display kept saying "not superimposable". The two sliders have 12 positions each, 144 together. None of them fits.

After that one F was replaced by a second H: **CH₂BrCl**. Now it works: at **turn 120°** and tilt 0° the display says "superimposable: all atoms coincide!".

Last came lactic acid. There the drawing showed two forms: **L-lactic acid (S)** as the original with HO on the left and **D-lactic acid (R)** as the mirror image with OH on the right. Here, too, none of your positions fitted.`
  },
  why: {
    de: `**Drehen ist nicht Spiegeln.** Beim Drehen bleibt die Anordnung der Atome zueinander erhalten. Ein Spiegel kehrt die Reihenfolge um: Was im Uhrzeigersinn angeordnet war, läuft im Spiegelbild gegen den Uhrzeigersinn. Ob man beides durch Drehen wieder zusammenbringt, hängt vom Molekül ab.

**Vier verschiedene Substituenten.** Hält man das C-Atom so, dass zwei Substituenten passen, dann sind die beiden anderen genau vertauscht. Sind alle vier verschieden, stört das immer: Das Molekül ist chiral. Ein solches C-Atom heißt [[stereozentrum]] und wird oft als C* markiert. Die beiden Formen heißen [[enantiomer|Enantiomere]]. Um eine in die andere zu verwandeln, müsste man Bindungen lösen und neu knüpfen.

**Zwei gleiche Substituenten.** Sind zwei vertauschte Atome beide H, merkt man den Tausch nicht. CH₂BrCl besitzt selbst eine **Spiegelebene** durch C, Br und Cl. Ein Molekül mit einer Spiegelebene ist nie chiral.

**Die Fischer-Projektion** ist eine Zeichenregel, damit die räumliche Anordnung auch auf dem Papier eindeutig bleibt: Die Kette steht senkrecht, das am höchsten oxidierte C-Atom (hier COOH) oben. Senkrechte Bindungen zeigen nach hinten, waagerechte nach vorn. Steht die OH-Gruppe am Stereozentrum links, ist es die L-Form, steht sie rechts, die D-Form. Die Buchstaben (S) und (R) folgen aus einem anderen Verfahren, den [[cip_regeln|CIP-Regeln]].

**Gleich und doch verschieden.** In zwei Enantiomeren sind alle Abstände zwischen den Atomen gleich. Darum haben sie dieselbe Schmelztemperatur, dieselbe Siedetemperatur und dieselbe Dichte. Ein Unterschied zeigt sich erst gegenüber etwas, das selbst chiral ist. Denk an Hände und Handschuhe: Einen geraden Stab greifen beide Hände gleich gut, aber in den rechten Handschuh passt nur die rechte Hand bequem. Auch [[polarisation|polarisiertes Licht]] unterscheidet die beiden: Das eine Enantiomer dreht seine Schwingungsebene nach rechts, das andere unter gleichen Bedingungen gleich weit nach links ([[optische_aktivitaet|optische Aktivität]]).

**Modell und Wirklichkeit:** Das Labor vergleicht starre Molekülmodelle. Echte Moleküle drehen sich ständig um ihre Einfachbindungen. Bei der Milchsäure ändert das aber nichts: Durch solches Drehen wird aus der L-Form nie die D-Form.`,
    zh: `**旋转不等于照镜子。** 旋转时，原子之间的相对排列保持不变。镜子却把顺序反过来：原来按顺时针排列的，在镜像中变成逆时针。能不能靠旋转让两者再次重合，取决于分子本身。

**四个不同的取代基。** 把 C 原子摆到有两个取代基对上的位置，另外两个就恰好互换了。如果四个都不相同，这种互换总是看得出来：分子就是手性的。这样的 C 原子叫作[[stereozentrum]]，常标记为 C*。两种形式互为[[enantiomer]]。要把一种变成另一种，必须断开化学键再重新连接。

**两个相同的取代基。** 如果互换的两个原子都是 H，就看不出换过。CH₂BrCl 自身有一个通过 C、Br、Cl 的**对称面**。有对称面的分子一定不是手性分子。

**费歇尔投影式**是一种画图规则，使空间排列在纸上也能唯一地表示出来：碳链竖直放置，氧化程度最高的 C 原子（这里是 COOH）在上。竖直的键指向纸后，水平的键指向纸前。手性中心上的 OH 基团在左边是 L 型，在右边是 D 型。字母 (S) 和 (R) 则来自另一套方法，即[[cip_regeln]]。

**相同却又不同。** 两种对映异构体中，原子之间的所有距离都相同。所以它们的熔点、沸点和密度都相同。只有面对本身也有手性的东西时，差别才显现出来。想想手和手套：一根直棒，两只手握起来一样顺手；但右手手套只有右手戴着舒服。[[polarisation|偏振光]]也能区分两者：一种对映异构体使振动面向右旋转，另一种在相同条件下向左旋转同样的角度（[[optische_aktivitaet]]）。

**模型与现实：** 实验室比较的是刚性的分子模型。真实分子不断地绕单键转动。但对乳酸来说这改变不了结论：靠这种转动，L 型永远变不成 D 型。`,
    en: `**Rotating is not mirroring.** A rotation keeps the arrangement of the atoms relative to each other. A mirror reverses the order: what was arranged clockwise runs anticlockwise in the mirror image. Whether rotating can bring the two together again depends on the molecule.

**Four different substituents.** Hold the C atom so that two substituents fit, and the other two are exactly swapped. If all four are different, this always matters: the molecule is chiral. Such a C atom is called a [[stereozentrum]] and is often marked C*. The two forms are called [[enantiomer]]s. To turn one into the other you would have to break bonds and make new ones.

**Two identical substituents.** If the two swapped atoms are both H, you cannot notice the swap. CH₂BrCl has a **mirror plane** of its own through C, Br and Cl. A molecule with a mirror plane is never chiral.

**The Fischer projection** is a drawing rule that keeps the spatial arrangement unambiguous on paper: the chain stands vertically, with the most highly oxidised C atom (here COOH) at the top. Vertical bonds point backwards, horizontal ones forwards. If the OH group on the stereocentre is on the left, it is the L form; on the right, the D form. The letters (S) and (R) come from a different procedure, the [[cip_regeln|CIP rules]].

**The same and yet different.** In two enantiomers all distances between the atoms are equal. So they have the same melting point, the same boiling point and the same density. A difference shows only towards something that is itself chiral. Think of hands and gloves: both hands grip a straight stick equally well, but only the right hand fits a right glove comfortably. [[polarisation|Polarised light]] tells them apart too: one enantiomer turns its plane of vibration to the right, the other turns it just as far to the left under the same conditions ([[optische_aktivitaet|optical activity]]).

**Model and reality:** the lab compares rigid molecular models. Real molecules keep rotating about their single bonds. For lactic acid this changes nothing: such rotation never turns the L form into the D form.`
  },
  mistakes: [
    {
      claim: { de: '„L bedeutet, dass der Stoff polarisiertes Licht nach links dreht.“', zh: '“L 表示该物质使偏振光向左旋转。”', en: '"L means that the substance turns polarised light to the left."' },
      fix: {
        de: 'L und D beschreiben nur den Bau in der Fischer-Projektion. Die Drehrichtung muss man messen; man schreibt sie als (+) für rechts und (−) für links. L-Milchsäure in Wasser dreht sogar nach rechts.',
        zh: 'L 和 D 只描述费歇尔投影式中的结构。旋光方向必须通过测量得到，用 (+) 表示右旋、(−) 表示左旋。L-乳酸在水溶液中实际上是右旋的。',
        en: 'L and D only describe the structure in the Fischer projection. The direction of rotation has to be measured; it is written (+) for right and (−) for left. L-lactic acid in water actually turns to the right.'
      }
    },
    {
      claim: { de: '„Ein Spiegelbild ist immer ein anderes Molekül.“', zh: '“镜像总是另一种分子。”', en: '"A mirror image is always a different molecule."' },
      fix: {
        de: 'Jedes Molekül hat ein Spiegelbild. Nur bei chiralen Molekülen ist es ein anderes. Bei CH₂BrCl reicht eine Drehung um 120°, und beide sind gleich.',
        zh: '每个分子都有镜像。只有手性分子的镜像才是另一种分子。对 CH₂BrCl，旋转 120° 后两者就完全一样。',
        en: 'Every molecule has a mirror image. Only for chiral molecules is it a different one. For CH₂BrCl a turn of 120° is enough, and the two are the same.'
      }
    },
    {
      claim: { de: '„An einem Stereozentrum müssen die vier direkt gebundenen Atome verschieden sein.“', zh: '“手性中心直接相连的四个原子必须各不相同。”', en: '"At a stereocentre the four directly bonded atoms must all be different."' },
      fix: {
        de: 'Verglichen werden die ganzen Gruppen. In der Milchsäure sind zwei der direkt gebundenen Atome Kohlenstoff, doch COOH und CH₃ sind verschiedene Substituenten. Also ist das C-Atom ein Stereozentrum.',
        zh: '要比较的是整个基团。乳酸中直接相连的原子里有两个都是碳，但 COOH 和 CH₃ 是不同的取代基。所以这个 C 原子是手性中心。',
        en: 'Whole groups are compared. In lactic acid two of the directly bonded atoms are carbon, but COOH and CH₃ are different substituents. So the C atom is a stereocentre.'
      }
    },
    {
      claim: { de: '„Eine Fischer-Projektion darf man auf dem Papier beliebig drehen.“', zh: '“费歇尔投影式可以在纸面上随意旋转。”', en: '"You may turn a Fischer projection on paper any way you like."' },
      fix: {
        de: 'Eine Drehung um 180° in der Papierebene ist erlaubt. Nach 90° würden die hinteren Bindungen waagerecht liegen und damit als vordere gelesen: Die Zeichnung stellt dann das Enantiomer dar.',
        zh: '在纸面内旋转 180° 是允许的。旋转 90° 后，原来指向后方的键变成水平的，会被读成指向前方：这张图表示的就成了对映异构体。',
        en: 'A turn of 180° in the plane of the paper is allowed. After 90° the bonds pointing backwards would lie horizontally and be read as pointing forwards: the drawing then shows the enantiomer.'
      }
    }
  ],
  life: {
    de: `**In deinem Körper:** Die [[aminosaeure|Aminosäuren]] in deinen Eiweißen sind L-Formen (Glycin ist nicht chiral). Darum sind auch Enzyme chiral gebaut und unterscheiden oft scharf zwischen zwei Enantiomeren.

**In der Nase:** Das eine Enantiomer des Stoffes Carvon riecht nach Krauseminze, das andere nach Kümmel. Die Riechrezeptoren sind selbst chiral.

**Im Joghurt:** Mit „rechtsdrehender Milchsäure“ ist L-(+)-Milchsäure gemeint.

**Bei Medikamenten:** Beim Wirkstoff Thalidomid (Contergan) gilt eine Form als beruhigend, die andere als Ursache schwerer Fehlbildungen bei ungeborenen Kindern. Im Körper wandeln sich beide ineinander um, deshalb hätte auch die reine „gute“ Form nicht geschützt. Heute werden bei neuen chiralen Wirkstoffen die Enantiomere auch einzeln untersucht.

Ein ganz anderes Rätsel über den Bau eines Moleküls löst die nächste Lektion **Benzol und die Aromaten**.`,
    zh: `**在你体内：** 蛋白质中的[[aminosaeure]]是 L 型的（甘氨酸没有手性）。因此酶本身也是手性结构，常常能严格区分两种对映异构体。

**在鼻子里：** 香芹酮这种物质的一种对映异构体闻起来像留兰香，另一种像葛缕子。嗅觉受体本身就是手性的。

**在酸奶里：** 所谓“右旋乳酸”指的是 L-(+)-乳酸。

**在药物中：** 药物沙利度胺（反应停）的一种形式被认为有镇静作用，另一种则被认为会导致胎儿严重畸形。两者在体内会相互转化，所以即使只服用纯的“好”形式也无法避免危害。如今对新的手性药物，各对映异构体还要分别接受研究。

关于分子结构的另一个大不相同的谜题，将在下一课**苯与芳香族化合物**中解开。`,
    en: `**In your body:** the [[aminosaeure|amino acids]] in your proteins are L forms (glycine is not chiral). So enzymes are built chirally too and often distinguish sharply between two enantiomers.

**In your nose:** one enantiomer of the substance carvone smells of spearmint, the other of caraway. The smell receptors are chiral themselves.

**In yoghurt:** "dextrorotatory lactic acid" means L-(+)-lactic acid.

**In medicines:** in the drug thalidomide one form is considered calming, the other the cause of severe malformations in unborn children. In the body the two turn into each other, so even the pure "good" form would not have protected. Today the enantiomers of a new chiral drug are also studied separately.

A very different puzzle about the structure of a molecule is solved in the next lesson **Benzene and aromatic compounds**.`
  },
  quiz: [
    {
      q: { de: 'Ein C-Atom trägt H, Cl, CH₃ und C₂H₅. Was gilt?', zh: '一个 C 原子连着 H、Cl、CH₃ 和 C₂H₅。下列哪项正确？', en: 'A C atom carries H, Cl, CH₃ and C₂H₅. Which is true?' },
      options: [
        { de: 'Es ist ein Stereozentrum, das Molekül ist chiral.', zh: '它是手性中心，分子有手性。', en: 'It is a stereocentre, the molecule is chiral.' },
        { de: 'Es ist kein Stereozentrum, weil CH₃ und C₂H₅ beide mit C beginnen.', zh: '它不是手性中心，因为 CH₃ 和 C₂H₅ 都以 C 开头。', en: 'It is not a stereocentre, because CH₃ and C₂H₅ both begin with C.' },
        { de: 'Das Molekül besitzt eine Spiegelebene und ist nicht chiral.', zh: '分子有对称面，没有手性。', en: 'The molecule has a mirror plane and is not chiral.' }
      ],
      answer: 0,
      explain: { de: 'Die vier Gruppen als Ganzes sind verschieden. Damit gibt es zwei Enantiomere (2-Chlorbutan).', zh: '四个基团作为整体各不相同。因此存在两种对映异构体（2-氯丁烷）。', en: 'The four groups as a whole are different. So there are two enantiomers (2-chlorobutane).' }
    },
    {
      q: { de: 'Reine L-Milchsäure dreht in einer Messanordnung polarisiertes Licht um +α. Was zeigt reine D-Milchsäure unter genau gleichen Bedingungen?', zh: '在某一测量装置中，纯 L-乳酸使偏振光旋转 +α。纯 D-乳酸在完全相同的条件下显示什么？', en: 'In a measuring set-up pure L-lactic acid turns polarised light by +α. What does pure D-lactic acid show under exactly the same conditions?' },
      options: [
        { de: '−α', zh: '−α', en: '−α' },
        { de: '+α', zh: '+α', en: '+α' },
        { de: '0°', zh: '0°', en: '0°' }
      ],
      answer: 0,
      explain: { de: 'Enantiomere drehen gleich weit in entgegengesetzte Richtungen. 0° ergäbe erst ein 1 : 1-Gemisch, das [[racemat|Racemat]].', zh: '对映异构体旋转的角度相同、方向相反。只有两者 1 : 1 的混合物（[[racemat]]）才显示 0°。', en: 'Enantiomers turn it equally far in opposite directions. 0° would only come from a 1 : 1 mixture, the [[racemat|racemate]].' }
    },
    {
      q: { de: 'Du drehst die Fischer-Projektion der L-Milchsäure in der Papierebene um 180°. Was stellt die neue Zeichnung dar?', zh: '把 L-乳酸的费歇尔投影式在纸面内旋转 180°。新的图表示什么？', en: 'You turn the Fischer projection of L-lactic acid by 180° in the plane of the paper. What does the new drawing show?' },
      options: [
        { de: 'dasselbe Molekül, L-Milchsäure', zh: '同一种分子，L-乳酸', en: 'the same molecule, L-lactic acid' },
        { de: 'D-Milchsäure, weil die OH-Gruppe jetzt rechts steht', zh: 'D-乳酸，因为 OH 基团现在在右边', en: 'D-lactic acid, because the OH group is now on the right' },
        { de: 'ein anderes Molekül mit einer anderen Summenformel', zh: '分子式不同的另一种分子', en: 'a different molecule with another molecular formula' }
      ],
      answer: 0,
      explain: { de: 'Bei 180° bleiben senkrechte Bindungen senkrecht und waagerechte waagerecht, der Raumbau ist derselbe. Zwar steht OH jetzt rechts, aber COOH ist unten: Die L/D-Regel gilt nur mit COOH oben.', zh: '旋转 180° 后，竖直的键仍竖直，水平的键仍水平，空间结构不变。虽然 OH 现在在右边，但 COOH 在下面：L/D 规则只适用于 COOH 在上的画法。', en: 'At 180° vertical bonds stay vertical and horizontal ones horizontal, so the spatial structure is the same. OH is now on the right, but COOH is at the bottom: the L/D rule only holds with COOH at the top.' }
    }
  ],
  ledger: [
    { v: 12, calc: () => 360 / 30, note: 'positions per slider' },
    { v: 144, calc: () => (360 / 30) * (360 / 30), note: 'all slider combinations' },
    { v: 120, calc: () => 360 / 3, note: 'turn that superimposes CH2BrCl' },
    { v: 240, calc: () => 2 * 360 / 3, note: 'third turn in the table' }
  ]
});
