/* C-C01 · Wissen: Konformationen / 构象 / conformations */
Lab.deep({
  id: 'C-C01',
  lead: {
    de: 'Um eine Einfachbindung können sich die beiden Teile eines [[molekuel|Moleküls]] drehen wie um eine Achse. Dabei entstehen verschiedene räumliche Anordnungen, die [[konformation]]en. Manche sind etwas günstiger als andere, aber die Hürden dazwischen sind klein.',
    zh: '[[molekuel|分子]]的两部分可以绕一个单键转动，就像绕着一根轴。这样会得到不同的空间排列，即[[konformation]]。有些排列比另一些稍有利，但它们之间的能垒很小。',
    en: 'The two parts of a [[molekuel|molecule]] can turn about a single bond as about an axle. This gives different spatial arrangements, the [[konformation]]s. Some are a little better than others, but the hurdles between them are small.'
  },
  seen: {
    de: `Zuerst hast du Ethan C₂H₆ gesehen, bei θ = 60°. Rechts neben dem 3D-Modell stehen die **Newman-Projektion** und das Energiediagramm. In der Projektion blickst du genau entlang der C–C-Bindung: Die Bindungen des vorderen C-Atoms laufen vom Mittelpunkt aus, die des hinteren beginnen am Kreis. θ ist der Winkel zwischen den beiden farbig markierten H-Atomen.

Dann hast du die hintere Hälfte gedreht, in Schritten von 15°, und „Blick entlang der Bindung“ eingeschaltet. Die Anzeige nennt zu jeder Stellung die Energie über der stabilsten Form:

<table><tr><th>θ bei Ethan</th><th>Form</th><th>Energie in kJ/mol</th></tr><tr><td>0°, 120°, 240°</td><td>ekliptisch</td><td>12</td></tr><tr><td>30°</td><td>Zwischenstellung</td><td>6</td></tr><tr><td>60°, 180°, 300°</td><td>gestaffelt</td><td>0</td></tr></table>

Die Kurve sieht aus wie eine gleichmäßige Welle mit drei Bergen und drei Tälern. Bei ekliptischen Stellungen zeichnet die Projektion die hinteren Bindungen ein wenig verdreht, damit du sie überhaupt sehen kannst.

Beim Butan hast du erst vermutet, wo die Energie am niedrigsten ist; die Kurve war dabei noch versteckt. Gedreht wird um die mittlere C–C-Bindung, und vorn und hinten sitzt je eine CH₃-Gruppe. Jetzt sind die Berge und Täler nicht mehr gleich:

<table><tr><th>θ bei Butan</th><th>Form</th><th>Energie in kJ/mol</th></tr><tr><td>0°</td><td>syn</td><td>19</td></tr><tr><td>60°, 300°</td><td>gauche</td><td>3,8</td></tr><tr><td>120°, 240°</td><td>ekliptisch</td><td>16</td></tr><tr><td>180°</td><td>anti</td><td>0</td></tr></table>

In der Nähe der syn-Stellung erschien im 3D-Modell eine rote Wolke um die beiden CH₃-Gruppen: Sie zeigt an, dass sie sich zu nahe kommen.`,
    zh: `首先你看到的是乙烷 C₂H₆，θ = 60°。3D 模型旁边是**纽曼投影**和能量图。在投影中，你正好沿着 C–C 键看过去：前面碳原子的键从中心点出发，后面碳原子的键从圆圈开始。θ 是两个标了颜色的 H 原子之间的夹角。

然后你以 15° 为一步转动后面的一半，并打开了“沿着键的方向看”。读数给出每个位置比最稳定构象高出的能量：

<table><tr><th>乙烷的 θ</th><th>构象</th><th>能量（kJ/mol）</th></tr><tr><td>0°、120°、240°</td><td>重叠式</td><td>12</td></tr><tr><td>30°</td><td>中间位置</td><td>6</td></tr><tr><td>60°、180°、300°</td><td>交叉式</td><td>0</td></tr></table>

能量曲线像一条均匀的波浪，有三个峰和三个谷。在重叠式时，投影图把后面的键画得稍微偏转一点，好让你能看见它们。

到了丁烷，你先猜测能量在哪里最低，这时曲线还藏着。这次绕中间的 C–C 键旋转，前后各有一个 CH₃ 基团。现在峰和谷不再一样高了：

<table><tr><th>丁烷的 θ</th><th>构象</th><th>能量（kJ/mol）</th></tr><tr><td>0°</td><td>顺叠式</td><td>19</td></tr><tr><td>60°、300°</td><td>邻位交叉式</td><td>3.8</td></tr><tr><td>120°、240°</td><td>重叠式</td><td>16</td></tr><tr><td>180°</td><td>对位交叉式</td><td>0</td></tr></table>

在顺叠式附近，3D 模型里两个 CH₃ 基团周围出现了红色云团：它表示两个基团靠得太近了。`,
    en: `First you saw ethane C₂H₆ at θ = 60°. Next to the 3D model are the **Newman projection** and the energy diagram. In the projection you look exactly along the C–C bond: the bonds of the front C atom start at the centre, those of the back one start at the circle. θ is the angle between the two coloured H atoms.

Then you turned the back half in steps of 15° and switched on “Look along the bond”. The readout gives the energy of each position above the most stable form:

<table><tr><th>θ in ethane</th><th>form</th><th>energy in kJ/mol</th></tr><tr><td>0°, 120°, 240°</td><td>eclipsed</td><td>12</td></tr><tr><td>30°</td><td>in between</td><td>6</td></tr><tr><td>60°, 180°, 300°</td><td>staggered</td><td>0</td></tr></table>

The curve looks like an even wave with three hills and three valleys. In eclipsed positions the projection draws the back bonds slightly turned, so that you can see them at all.

With butane you first guessed where the energy is lowest, while the curve was still hidden. Now the turn is about the middle C–C bond, with one CH₃ group at the front and one at the back. The hills and valleys are no longer equal:

<table><tr><th>θ in butane</th><th>form</th><th>energy in kJ/mol</th></tr><tr><td>0°</td><td>syn</td><td>19</td></tr><tr><td>60°, 300°</td><td>gauche</td><td>3.8</td></tr><tr><td>120°, 240°</td><td>eclipsed</td><td>16</td></tr><tr><td>180°</td><td>anti</td><td>0</td></tr></table>

Near the syn position a red cloud appeared around the two CH₃ groups in the 3D model: it shows that they come too close.`
  },
  why: {
    de: `**Warum kann man überhaupt drehen?** Eine Einfachbindung ist ein gemeinsames Elektronenpaar, das sich zwischen den beiden C-Atomen befindet, und zwar rund um die Verbindungslinie gleich verteilt. Dreht sich eine Hälfte, bleibt diese Überlappung erhalten. Die Bindung muss also nicht reißen. Stell dir zwei Räder auf einer gemeinsamen Achse vor: Du kannst eines drehen, ohne die Achse zu zerbrechen.

**Warum sind nicht alle Stellungen gleich gut?** Jede C–H-Bindung ist selbst ein Elektronenpaar, und Elektronenpaare sind negativ geladen. In der ekliptischen Stellung stehen die Bindungen vorn und hinten genau hintereinander, also so nah, wie es bei dieser Drehung geht. Sie stoßen sich ab, die Energie ist höher. In der gestaffelten Stellung liegen die hinteren Bindungen in den Lücken der vorderen. Das ist ein einfaches Modell: Die genaue Rechnung zeigt, dass auch eine günstige Wechselwirkung zwischen benachbarten Bindungen die gestaffelte Form bevorzugt. Am Ergebnis ändert das nichts.

**Warum ist Butan anders?** Beim Ethan sind alle drei H-Atome einer Hälfte gleich. Deshalb wiederholt sich die Kurve alle 120°. Beim Butan sitzt an jedem der beiden mittleren C-Atome eine CH₃-Gruppe. Sie ist viel größer als ein H-Atom. Kommen sich die zwei CH₃-Gruppen nahe, behindern sie sich: **sterische Hinderung**. Das Wort „sterisch“ bedeutet „den Raum betreffend“. In der anti-Stellung sind die Gruppen so weit voneinander entfernt wie möglich. In der gauche-Stellung sind sie Nachbarn und stören sich schon ein wenig. In der syn-Stellung stehen sie genau hintereinander: Das ist die höchste Hürde.

**Warum merkt man davon im Alltag nichts?** Die Moleküle bewegen sich ständig und stoßen zusammen. Bei Zimmertemperatur reicht die Energie dieser Stöße leicht, um Hürden von 12 oder 19 kJ/mol zu überwinden, und zwar milliardenfach pro Sekunde. Eine C–C-Bindung zu trennen kostet dagegen rund 350 kJ/mol, viel mehr. Das Molekül dreht sich also dauernd, zerfällt aber nicht. Es hält sich nur etwas häufiger in den Tälern der Kurve auf als auf den Bergen. Beim Butan ist das anti-Tal das tiefste.

Die Kurve im Labor ist übrigens ein Modell mit gerundeten Lehrbuchwerten. Die Werte gelten für ein Mol Moleküle, deshalb steht dort kJ/mol.`,
    zh: `**为什么能够转动？**单键是一对共用电子，位于两个碳原子之间，并且围绕两原子的连线均匀分布。转动其中一半，这种重叠依然保持，所以键不需要断开。想象装在同一根轴上的两个轮子：你可以转动其中一个，而不必把轴弄断。

**为什么不是所有位置都一样好？**每个 C–H 键本身就是一对电子，而电子对带负电。在重叠式中，前后的键正好前后对齐，也就是在这种转动中靠得最近。它们相互排斥，能量较高。在交叉式中，后面的键位于前面键的空隙里。这是一个简单模型：更精确的计算表明，相邻化学键之间有利的相互作用也让交叉式更受青睐。结论不变。

**丁烷为什么不一样？**乙烷一半上的三个 H 原子完全相同，所以曲线每 120° 重复一次。丁烷中间的两个碳原子上各有一个 CH₃ 基团，它比 H 原子大得多。两个 CH₃ 靠近时会互相妨碍，这就是**位阻**。“位阻”中的“位”指的是空间位置。对位交叉式中，两个基团离得最远。邻位交叉式中，它们是邻居，已经有点互相干扰。顺叠式中，它们正好前后重叠：这是最高的能垒。

**为什么日常生活中察觉不到？**分子一直在运动，互相碰撞。在室温下，碰撞的能量很容易让分子越过 12 或 19 kJ/mol 的能垒，而且每秒数十亿次。相比之下，断开一个 C–C 键大约需要 350 kJ/mol，多得多。所以分子不停地转动，却不会散开。它只是在曲线的谷底停留得比在峰顶更多一些。丁烷中最深的谷是对位交叉式。

另外，实验室里的曲线是用教科书的近似数值建立的模型。这些数值是对一摩尔分子而言的，所以单位是 kJ/mol。`,
    en: `**Why can it turn at all?** A single bond is a shared electron pair located between the two C atoms, spread evenly all around the line joining them. When one half turns, this overlap stays. So the bond does not need to break. Think of two wheels on one axle: you can turn one without breaking the axle.

**Why are not all positions equally good?** Every C–H bond is itself an electron pair, and electron pairs are negatively charged. In the eclipsed position the front and back bonds are exactly behind each other, as close as this turn allows. They repel, and the energy is higher. In the staggered position the back bonds lie in the gaps of the front ones. This is a simple model: exact calculations show that a favourable interaction between neighbouring bonds also favours the staggered form. The result is the same.

**Why is butane different?** In ethane all three H atoms of one half are alike. So the curve repeats every 120°. In butane each of the two middle C atoms carries a CH₃ group, which is much larger than an H atom. When the two CH₃ groups come close, they get in each other's way: **steric hindrance**. “Steric” means “to do with space”. In the anti position the groups are as far apart as possible. In the gauche position they are neighbours and already disturb each other a little. In the syn position they are exactly behind each other: that is the highest hurdle.

**Why do you not notice any of this in daily life?** Molecules move all the time and collide. At room temperature the energy of these collisions is easily enough to get over hurdles of 12 or 19 kJ/mol, billions of times per second. Separating a C–C bond, by contrast, costs about 350 kJ/mol, far more. So the molecule keeps turning but does not fall apart. It just spends a little more time in the valleys of the curve than on the hills. In butane the anti valley is the deepest.

The curve in the lab is a model with rounded textbook values. The values refer to one mole of molecules, hence kJ/mol.`
  },
  mistakes: [
    {
      claim: { de: '„Gestaffeltes und ekliptisches Ethan sind zwei verschiedene Stoffe.“', zh: '“交叉式乙烷和重叠式乙烷是两种不同的物质。”', en: '"Staggered and eclipsed ethane are two different substances."' },
      fix: { de: 'Es ist dasselbe [[molekuel|Molekül]] in zwei Konformationen. Sie gehen durch bloßes Drehen ständig ineinander über. [[isomer]]e wie Butan und 2-Methylpropan unterscheiden sich dagegen darin, wie die Atome verknüpft sind.', zh: '它们是同一个[[molekuel|分子]]的两种构象，只靠转动就能不停地相互转换。而[[isomer]]（例如丁烷和 2-甲基丙烷）的区别在于原子的连接方式不同。', en: 'It is the same [[molekuel|molecule]] in two conformations. They keep changing into each other just by turning. [[isomer]]s such as butane and 2-methylpropane differ in how the atoms are connected.' }
    },
    {
      claim: { de: '„Beim Drehen bricht die Bindung und entsteht neu.“', zh: '“转动时化学键先断开再重新形成。”', en: '"When it turns, the bond breaks and forms again."' },
      fix: { de: 'Die C–C-Bindung bleibt die ganze Zeit bestehen. Die Hürden von höchstens 19 kJ/mol sind viel kleiner als die Energie, die zum Trennen der Bindung nötig wäre.', zh: 'C–C 键始终存在。最高 19 kJ/mol 的能垒远小于断开这个键所需的能量。', en: 'The C–C bond exists the whole time. Hurdles of at most 19 kJ/mol are far smaller than the energy needed to separate the bond.' }
    },
    {
      claim: { de: '„Alle gestaffelten Stellungen sind gleich günstig.“', zh: '“所有交叉式的位置都同样有利。”', en: '"All staggered positions are equally good."' },
      fix: { de: 'Das stimmt beim Ethan. Beim Butan sind anti und gauche beide gestaffelt, aber gauche liegt etwa 3,8 kJ/mol höher, weil die CH₃-Gruppen Nachbarn sind.', zh: '这对乙烷成立。丁烷的对位交叉式和邻位交叉式都是交叉式，但邻位交叉式高约 3.8 kJ/mol，因为两个 CH₃ 基团相邻。', en: 'That is true for ethane. In butane anti and gauche are both staggered, but gauche is about 3.8 kJ/mol higher because the CH₃ groups are neighbours.' }
    },
    {
      claim: { de: '„Jede Einfachbindung lässt sich ganz herumdrehen.“', zh: '“任何单键都可以转一整圈。”', en: '"Every single bond can be turned all the way round."' },
      fix: { de: 'Nicht in einem Ring. Im Cyclohexan hängen die C-Atome im Kreis aneinander. Die Bindungen können sich nur ein Stück verdrehen, der Ring klappt dabei zwischen Formen um. Eine ganze Umdrehung würde den Ring zerreißen.', zh: '环里的单键不行。环己烷的碳原子首尾相接成环，这些键只能扭转一部分，使环在不同形状之间翻转。要转一整圈，环就会断开。', en: 'Not in a ring. In cyclohexane the C atoms are joined in a circle. The bonds can only twist part of the way, and the ring flips between shapes. A full turn would tear the ring apart.' }
    }
  ],
  life: {
    de: `Lange Kohlenstoffketten begegnen dir ständig: in Kerzenwachs, in Speisefett und in der Plastiktüte aus Polyethylen. In den geordneten, festen Bereichen von Polyethylen liegen die Ketten gestreckt im Zickzack, also überall in der anti-Stellung, und lassen sich dicht packen. In der Schmelze drehen sich die Bindungen und die Ketten verknäueln sich.

Auch Gummi nutzt das: Die langen Ketten liegen als Knäuel vor. Ziehst du am Gummiband, strecken sie sich durch Drehen um Einfachbindungen, und beim Loslassen knäueln sie sich wieder. Ebenso falten sich die Eiweiße in deinem Körper zu ihrer Form, indem sie sich um einige Bindungen ihrer Kette drehen.

Als Nächstes folgt **„Vom Erdöl zum Benzin: Destillieren und Cracken“**: Dort werden Kohlenwasserstoffe nach ihrer Größe getrennt, und beim Cracken werden lange Ketten wirklich zerbrochen.`,
    zh: `长长的碳链你随处可见：蜡烛的蜡里、食用油脂里，还有聚乙烯塑料袋里。在聚乙烯有序的固态区域中，碳链伸直成锯齿形，也就是处处为对位交叉式，因而能够紧密排列。熔化后，各个键不停转动，碳链便缠成一团。

橡胶也利用了这一点：长链呈卷曲的线团状。拉伸橡皮筋时，链通过绕单键转动而伸直，松手后又重新卷曲起来。同样，你体内的蛋白质也是通过绕链上某些键转动而折叠成特定的形状。

下一课是**“从石油到汽油：蒸馏与裂化”**：那里把烃按分子大小分开，而裂化时长链是真的被打断了。`,
    en: `You meet long carbon chains all the time: in candle wax, in cooking fat and in the polyethylene carrier bag. In the ordered, solid regions of polyethylene the chains lie stretched in a zigzag, that is anti everywhere, and pack closely. In the melt the bonds turn and the chains become tangled.

Rubber uses this too: its long chains are coiled up. When you pull a rubber band, they stretch by turning about single bonds, and when you let go they coil up again. In the same way the proteins in your body fold into their shape by turning about some of the bonds in their chain.

Next comes **“From crude oil to petrol: distilling and cracking”**: there hydrocarbons are separated by size, and in cracking long chains really are broken.`
  },
  quiz: [
    {
      q: { de: 'Butan ist in der anti-Stellung (θ = 180°). Du drehst die hintere Hälfte um 120° weiter. Was ist dann richtig?', zh: '丁烷处于对位交叉式（θ = 180°）。你把后面的一半再转 120°。下列哪项正确？', en: 'Butane is in the anti position (θ = 180°). You turn the back half a further 120°. What is correct then?' },
      options: [
        { de: 'Es ist gauche, etwa 3,8 kJ/mol über anti.', zh: '它是邻位交叉式，比对位交叉式高约 3.8 kJ/mol。', en: 'It is gauche, about 3.8 kJ/mol above anti.' },
        { de: 'Es ist wieder anti, mit derselben Energie.', zh: '它又是对位交叉式，能量相同。', en: 'It is anti again, with the same energy.' },
        { de: 'Es ist ekliptisch, etwa 16 kJ/mol über anti.', zh: '它是重叠式，比对位交叉式高约 16 kJ/mol。', en: 'It is eclipsed, about 16 kJ/mol above anti.' }
      ],
      answer: 0,
      explain: { de: '180° + 120° = 300°. Dort stehen die CH₃-Gruppen gestaffelt und benachbart: gauche.', zh: '180° + 120° = 300°。此时两个 CH₃ 基团交叉且相邻：邻位交叉式。', en: '180° + 120° = 300°. There the CH₃ groups are staggered and next to each other: gauche.' }
    },
    {
      q: { de: 'Warum haben beim Ethan die Stellungen θ = 0°, 120° und 240° dieselbe Energie?', zh: '为什么乙烷在 θ = 0°、120° 和 240° 时能量相同？', en: 'Why do ethane’s positions θ = 0°, 120° and 240° have the same energy?' },
      options: [
        { de: 'Weil alle drei H-Atome einer Hälfte gleich sind: Jede dieser Stellungen ist ekliptisch.', zh: '因为一半上的三个 H 原子完全相同：这些位置都是重叠式。', en: 'Because all three H atoms of one half are alike: each of these positions is eclipsed.' },
        { de: 'Weil die Bindung dabei jedes Mal bricht.', zh: '因为每次键都断开了。', en: 'Because the bond breaks each time.' },
        { de: 'Weil die Energie beim Ethan bei jedem Winkel gleich ist.', zh: '因为乙烷在任何角度能量都一样。', en: 'Because ethane has the same energy at every angle.' }
      ],
      answer: 0,
      explain: { de: 'Nach 120° sieht das Molekül genauso aus, nur das markierte H-Atom steht an einer anderen Stelle. Die Energie ist aber nicht bei jedem Winkel gleich: Bei θ = 60° ist sie 0.', zh: '转过 120° 后分子看起来完全一样，只是标记的 H 原子换了位置。但能量并非任何角度都一样：θ = 60° 时为 0。', en: 'After 120° the molecule looks the same, only the marked H atom is in a different place. But the energy is not the same at every angle: at θ = 60° it is 0.' }
    },
    {
      q: { de: 'Welche Umwandlung ist nur möglich, wenn Bindungen getrennt und neu geknüpft werden?', zh: '下列哪种转化必须断开化学键并重新连接才能实现？', en: 'Which change is only possible if bonds are broken and newly formed?' },
      options: [
        { de: 'Butan in 2-Methylpropan', zh: '丁烷变成 2-甲基丙烷', en: 'butane into 2-methylpropane' },
        { de: 'anti-Butan in gauche-Butan', zh: '对位交叉式丁烷变成邻位交叉式丁烷', en: 'anti-butane into gauche-butane' },
        { de: 'gestaffeltes Ethan in ekliptisches Ethan', zh: '交叉式乙烷变成重叠式乙烷', en: 'staggered ethane into eclipsed ethane' }
      ],
      answer: 0,
      explain: { de: 'Butan und 2-Methylpropan sind Isomere: Ihre C-Atome sind anders verknüpft. Die anderen beiden Änderungen sind bloße Drehungen um eine Einfachbindung.', zh: '丁烷和 2-甲基丙烷是同分异构体：它们的碳原子连接方式不同。另外两种变化只是绕单键转动。', en: 'Butane and 2-methylpropane are isomers: their C atoms are connected differently. The other two changes are just turns about a single bond.' }
    }
  ],
  ledger: [
    { v: 12, calc: () => 6 * (1 + Math.cos(0)), note: 'ethane eclipsed, kJ/mol' },
    { v: 6, calc: () => 6 * (1 + Math.cos(Math.PI / 2)), note: 'ethane theta 30, kJ/mol' },
    { v: 0, calc: () => 6 * (1 + Math.cos(Math.PI)), note: 'ethane staggered' },
    { v: 19, calc: () => +((t => 2.267 * (1 + Math.cos(t)) + 0.267 * (1 - Math.cos(2 * t)) + 7.233 * (1 + Math.cos(3 * t)))(Math.PI / 180 * 0)).toFixed(1), note: 'butane syn' },
    { v: 3.8, calc: () => +((t => 2.267 * (1 + Math.cos(t)) + 0.267 * (1 - Math.cos(2 * t)) + 7.233 * (1 + Math.cos(3 * t)))(Math.PI / 180 * 60)).toFixed(1), note: 'butane gauche' },
    { v: 16, calc: () => +((t => 2.267 * (1 + Math.cos(t)) + 0.267 * (1 - Math.cos(2 * t)) + 7.233 * (1 + Math.cos(3 * t)))(Math.PI / 180 * 120)).toFixed(1), note: 'butane eclipsed 120' }
  ]
});
