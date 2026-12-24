/* C-D16 · Wissen: Die Sekundärstruktur der Proteine / 蛋白质的二级结构 / The secondary structure of proteins */
Lab.deep({
  id: 'C-D16',
  lead: {
    de: 'Das Rückgrat eines [[protein|Proteins]] trägt in regelmäßigem Abstand C=O- und N–H-Gruppen. Bildet die Kette zwischen ihnen nach einem festen Muster [[wasserstoffbruecke|Wasserstoffbrücken]], so entstehen **α-Helix** oder **β-Faltblatt**. Ihre Maße kann man sogar berechnen.',
    zh: '[[protein]]的骨架上有规律地分布着 C=O 和 N–H 基团。如果肽链按固定的方式在它们之间形成[[wasserstoffbruecke]]，就得到 **α 螺旋**或 **β 折叠**。它们的尺寸甚至可以计算出来。',
    en: 'The backbone of a [[protein]] carries C=O and N–H groups at regular intervals. When the chain forms [[wasserstoffbruecke|hydrogen bonds]] between them in a fixed pattern, an **α-helix** or a **β-sheet** results. Their dimensions can even be calculated.'
  },
  seen: {
    de: `Zuerst sahst du die **α-Helix** ohne Wasserstoffbrücken: eine blaue Spur mit 15 Cα-Atomen, die sich wie eine Wendeltreppe rechtsherum nach oben windet. Die grünen Seitenketten stehen nach außen ab wie Stufen, die aus der Treppe herausragen.

Dann hast du **Wasserstoffbrücken zeigen** eingeschaltet. Gelbe gestrichelte Linien verbanden eine rote C=O-Gruppe mit einer blauen N–H-Gruppe weiter oben, fast parallel zur Achse. Unter dem Modell stand: 3,6 Aminosäuren pro Windung, Ganghöhe 0,54 nm, C=O (i) ··· H–N (i+4).

Beim **β-Faltblatt** hast du vorhergesagt, wo die Brücken liegen, und dann nachgesehen: Sie laufen **quer** zwischen benachbarten Strängen. Das Modell zeigt 3 antiparallele Stränge, erkennbar an den Pfeilspitzen, und Seitenketten, die abwechselnd nach oben und unten zeigen.

<table><tr><th></th><th>α-Helix</th><th>β-Faltblatt</th></tr><tr><td>Verlauf der Kette</td><td>Schraube</td><td>fast gestreckt, Zickzack</td></tr><tr><td>H-Brücken verbinden</td><td>i mit i + 4 derselben Kette</td><td>benachbarte Stränge</td></tr><tr><td>Richtung der Brücken</td><td>etwa parallel zur Achse</td><td>quer zum Strang</td></tr><tr><td>Seitenketten</td><td>nach außen</td><td>abwechselnd oben, unten</td></tr></table>

Das Modell ist vereinfacht, viele Atome fehlen. Wie im echten Faltblatt wechseln sich aber entlang eines Strangs C=O (rot, Empfänger) und N–H (blau, Geber) ab.`,
    zh: `首先你看到不显示氢键的 **α 螺旋**：一条带 15 个 Cα 原子的蓝色轨迹，像旋转楼梯一样沿右手方向盘旋上升。绿色的侧链向外伸出，就像从楼梯上探出的踏板。

然后你打开了**显示氢键**。黄色虚线把一个红色的 C=O 基团和上方的一个蓝色 N–H 基团连起来，几乎平行于螺旋轴。模型下方写着：每圈 3.6 个氨基酸，螺距 0.54 nm，C=O (i) ··· H–N (i+4)。

对于 **β 折叠**，你先预测氢键在哪里，再去查看：它们在相邻链之间**横向**延伸。模型展示了 3 条反平行的链（从箭头可以看出），侧链交替朝上和朝下。

<table><tr><th></th><th>α 螺旋</th><th>β 折叠</th></tr><tr><td>链的走向</td><td>螺旋</td><td>近乎伸展的锯齿形</td></tr><tr><td>氢键连接</td><td>同一条链的 i 与 i + 4</td><td>相邻的链段</td></tr><tr><td>氢键方向</td><td>大致平行于轴</td><td>垂直于链</td></tr><tr><td>侧链</td><td>朝外</td><td>交替朝上、朝下</td></tr></table>

这个模型是简化的，许多原子省略了。不过和真实的折叠片一样，沿着一条链，C=O（红色，受体）和 N–H（蓝色，给体）交替出现。`,
    en: `First you saw the **α-helix** without hydrogen bonds: a blue trace with 15 Cα atoms winding upwards like a right-handed spiral staircase. The green side chains stick outwards like steps jutting out of the staircase.

Then you switched on **Show hydrogen bonds**. Yellow dashed lines joined a red C=O group to a blue N–H group further up, almost parallel to the axis. Below the model you read: 3.6 amino acids per turn, pitch 0.54 nm, C=O (i) ··· H–N (i+4).

For the **β-sheet** you predicted where the bonds are and then checked: they run **across** between neighbouring strands. The model shows 3 antiparallel strands, as the arrowheads tell you, with side chains pointing alternately up and down.

<table><tr><th></th><th>α-helix</th><th>β-sheet</th></tr><tr><td>path of the chain</td><td>screw</td><td>almost stretched, zigzag</td></tr><tr><td>H bonds join</td><td>i with i + 4 of the same chain</td><td>neighbouring strands</td></tr><tr><td>direction of the bonds</td><td>roughly parallel to the axis</td><td>across the strand</td></tr><tr><td>side chains</td><td>outwards</td><td>alternately up, down</td></tr></table>

The model is simplified, and many atoms are missing. As in a real sheet, however, C=O (red, acceptor) and N–H (blue, donor) alternate along a strand.`
  },
  why: {
    de: `**Warum gerade diese Formen?** Die Peptidgruppe ist eben und starr. Beweglich ist das Rückgrat vor allem an den beiden Bindungen neben jedem Cα-Atom. Verdreht man diese bei jeder [[aminosaeure|Aminosäure]] um dieselben Winkel, entsteht automatisch eine regelmäßige Figur. Günstig sind nur solche Figuren, in denen die Atome nicht zusammenstoßen und die C=O- und N–H-Gruppen Partner finden. Helix und Faltblatt erfüllen beides besonders gut.

**Die Helix im Detail.** Jede Aminosäure ist gegenüber der vorigen um 100° weitergedreht und um 0,15 nm höher. Die Brücke von i nach i + 4 schließt einen Ring aus 13 Atomen; man spricht deshalb auch von der 3,6₁₃-Helix. Weil die Aminosäuren in Proteinen L-Formen sind, ist die rechtsgängige Schraube deutlich günstiger als die linksgängige.

**Wo stehen die Seitenketten?** Nach 7 Aminosäuren hat man sich um 700° gedreht, also fast genau zweimal. Die Seitenketten von i, i + 3, i + 4 und i + 7 liegen deshalb ungefähr auf derselben Seite. Sind dort lauter [[hydrophob|hydrophobe]] Reste und auf der Gegenseite wasserfreundliche, hat die Helix eine „wasserscheue“ und eine „wasserfreundliche“ Flanke. Mit der wasserscheuen lagert sie sich an andere Teile des Proteins.

**Das Faltblatt im Detail.** Ein Strang ist fast gestreckt: Er gewinnt je Aminosäure etwa 0,35 nm Länge, gut doppelt so viel wie die Helix. Ein einzelner Strang kann sich so nicht selbst festhalten, erst der Nachbar liefert die Partner. Die Nachbarstränge laufen **antiparallel** (entgegengesetzt) oder **parallel** (gleich gerichtet). Beides kommt vor; antiparallel liegen die Brücken gerader. Weil die Kette an jedem Cα-Atom knickt, sieht das Blatt wie gefaltetes Papier aus.

**Wer passt wohin?** In einer [[peptidbindung|Peptidbindung]] trägt der Stickstoff von **Prolin** kein H-Atom und kann deshalb keine Brücke als Geber bilden. Außerdem hält der Ring von Prolin das Rückgrat steif. Mitten in einer Helix stört Prolin deshalb. **Glycin** ist dagegen so beweglich, dass es oft in Schleifen sitzt. Welche Struktur ein Abschnitt annimmt, hängt also von seiner Aminosäurefolge ab.`,
    zh: `**为什么偏偏是这两种形状？** 肽基是平面的、刚性的。骨架主要能在每个 Cα 原子两侧的两个键上转动。如果每个[[aminosaeure]]处都按相同的角度扭转这两个键，就自然得到一个规则的形状。只有原子互不碰撞、C=O 与 N–H 又能找到配对的形状才有利。螺旋和折叠片在这两点上都做得特别好。

**螺旋的细节。** 每个氨基酸相对前一个转过 100°，升高 0.15 nm。从 i 到 i + 4 的氢键闭合成一个含 13 个原子的环，因此它也叫 3.6₁₃ 螺旋。由于蛋白质中的氨基酸是 L 型，右手螺旋明显比左手螺旋有利。

**侧链在哪里？** 经过 7 个氨基酸，共转过 700°，几乎正好两圈。因此 i、i + 3、i + 4 和 i + 7 的侧链大致位于同一侧。如果这些位置都是[[hydrophob]]基团，而对侧是亲水基团，螺旋就有一个“怕水”的侧面和一个“亲水”的侧面，它用怕水的一面贴靠蛋白质的其他部分。

**折叠片的细节。** 一条链几乎是伸展的：每个氨基酸约增加 0.35 nm 长度，是螺旋的两倍多。单独一条链无法靠自己固定，要靠相邻的链提供配对。相邻链可以**反平行**（方向相反），也可以**平行**（方向相同）。两种都存在；反平行时氢键更直。由于链在每个 Cα 原子处弯折，整个片层看起来像折纸。

**谁适合在哪里？** 在[[peptidbindung]]中，**脯氨酸**的氮原子上没有 H 原子，因此不能作为氢键给体。此外脯氨酸的环使骨架僵硬。所以脯氨酸处在螺旋中部会造成干扰。**甘氨酸**则非常灵活，常常位于环区。因此一段链采取什么结构，取决于它的氨基酸顺序。`,
    en: `**Why these shapes?** The peptide group is planar and stiff. The backbone can turn mainly at the two bonds next to each Cα atom. If these are twisted by the same angles at every [[aminosaeure|amino acid]], a regular figure results automatically. Only figures in which the atoms do not collide and the C=O and N–H groups find partners are favourable. Helix and sheet do both especially well.

**The helix in detail.** Each amino acid is turned by 100° relative to the one before and sits 0.15 nm higher. The bond from i to i + 4 closes a ring of 13 atoms, so it is also called the 3.6₁₃ helix. Because the amino acids in proteins are L forms, the right-handed screw is clearly more favourable than the left-handed one.

**Where are the side chains?** After 7 amino acids you have turned through 700°, almost exactly twice. The side chains of i, i + 3, i + 4 and i + 7 therefore lie roughly on the same side. If they are all [[hydrophob|hydrophobic]] and those on the opposite side water-loving, the helix has a "water-shy" and a "water-friendly" flank. With the water-shy one it packs against other parts of the protein.

**The sheet in detail.** A strand is almost stretched: it gains about 0.35 nm of length per amino acid, more than twice as much as the helix. A single strand cannot hold itself this way; only the neighbour supplies the partners. Neighbouring strands run **antiparallel** (in opposite directions) or **parallel** (in the same direction). Both occur; in antiparallel sheets the bonds lie straighter. Because the chain bends at every Cα atom, the sheet looks like folded paper.

**Who fits where?** In a [[peptidbindung|peptide bond]] the nitrogen of **proline** carries no H atom, so it cannot donate a hydrogen bond. Besides, the ring of proline keeps the backbone stiff. In the middle of a helix proline therefore gets in the way. **Glycine**, by contrast, is so flexible that it often sits in loops. So the structure a section adopts depends on its amino-acid sequence.`
  },
  formula: {
    intro: {
      de: 'Für eine ideale α-Helix aus n Aminosäuren (n mindestens 4) kann man Länge und Zahl der inneren Wasserstoffbrücken abschätzen. Gezählt werden nur Brücken, bei denen beide Partner zu diesen n Aminosäuren gehören.',
      zh: '对于由 n 个氨基酸（n 至少为 4）组成的理想 α 螺旋，可以估算它的长度和内部氢键数。只计算两个配对基团都属于这 n 个氨基酸的氢键。',
      en: 'For an ideal α-helix of n amino acids (n at least 4) you can estimate its length and the number of internal hydrogen bonds. Only bonds whose two partners both belong to these n amino acids are counted.'
    },
    eq: { de: 'p = 3,6 · 0,15 nm = 0,54 nm    L ≈ n · 0,15 nm    N = n − 4', zh: 'p = 3.6 · 0.15 nm = 0.54 nm    L ≈ n · 0.15 nm    N = n − 4', en: 'p = 3.6 · 0.15 nm = 0.54 nm    L ≈ n · 0.15 nm    N = n − 4' },
    read: {
      de: 'Die Ganghöhe ist 3,6 mal 0,15 Nanometer. Die Länge ist ungefähr n mal 0,15 Nanometer. Die Zahl der Brücken ist n minus vier.',
      zh: '螺距等于 3.6 乘 0.15 纳米。长度约为 n 乘 0.15 纳米。氢键数等于 n 减四。',
      en: 'The pitch is 3.6 times 0.15 nanometres. The length is about n times 0.15 nanometres. The number of bonds is n minus four.'
    },
    symbols: [
      ['p', { de: 'Ganghöhe: Höhe einer Windung, in nm', zh: '螺距：一圈升高的距离，单位 nm', en: 'pitch: height of one turn, in nm' }],
      ['n', { de: 'Zahl der Aminosäuren in der Helix (ohne Einheit)', zh: '螺旋中的氨基酸个数（无单位）', en: 'number of amino acids in the helix (no unit)' }],
      ['L', { de: 'Länge entlang der Achse, in nm', zh: '沿轴向的长度，单位 nm', en: 'length along the axis, in nm' }],
      ['N', { de: 'Zahl der Wasserstoffbrücken i → i + 4 (ohne Einheit)', zh: 'i → i + 4 氢键的个数（无单位）', en: 'number of i → i + 4 hydrogen bonds (no unit)' }]
    ],
    example: {
      de: `**Die Helix im Modell:** n = 15. Das sind 15 : 3,6 ≈ **4,2 Windungen**, die Länge ist L ≈ 15 · 0,15 nm = **2,25 nm**, und es gibt N = 15 − 4 = **11** Brücken. Als gestreckter Strang wären dieselben Aminosäuren etwa 15 · 0,35 nm = **5,25 nm** lang.

**Quer durch eine Membran:** Der fettartige Innenteil einer Zellmembran ist etwa 3 nm dick. Eine senkrecht stehende Helix braucht dafür etwa 3 nm : 0,15 nm = **20** Aminosäuren.`,
      zh: `**模型中的螺旋：** n = 15。共有 15 ÷ 3.6 ≈ **4.2 圈**，长度 L ≈ 15 · 0.15 nm = **2.25 nm**，氢键数 N = 15 − 4 = **11**。如果这些氨基酸形成一条伸展链，长度约为 15 · 0.35 nm = **5.25 nm**。

**穿过细胞膜：** 细胞膜内部类似油脂的部分约厚 3 nm。一个垂直穿过的螺旋约需 3 nm ÷ 0.15 nm = **20** 个氨基酸。`,
      en: `**The helix in the model:** n = 15. That makes 15 ÷ 3.6 ≈ **4.2 turns**, the length is L ≈ 15 · 0.15 nm = **2.25 nm**, and there are N = 15 − 4 = **11** bonds. As a stretched strand the same amino acids would be about 15 · 0.35 nm = **5.25 nm** long.

**Across a membrane:** the fatty interior of a cell membrane is about 3 nm thick. A helix standing upright needs about 3 nm ÷ 0.15 nm = **20** amino acids for it.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Seitenketten bilden die Brücken, die die α-Helix ausmachen.“', zh: '“构成 α 螺旋的氢键是由侧链形成的。”', en: '"The side chains form the bonds that make the α-helix."' },
      fix: {
        de: 'Das Muster der Helix entsteht nur aus C=O und N–H des Rückgrats. Seitenketten beeinflussen, wie gut ein Abschnitt eine Helix bildet, gehören aber nicht zum Brückenmuster.',
        zh: '螺旋的氢键样式只由骨架上的 C=O 和 N–H 构成。侧链会影响一段链形成螺旋的难易，但不属于这一氢键样式。',
        en: 'The pattern of the helix is made only by C=O and N–H of the backbone. Side chains influence how readily a section forms a helix, but they are not part of the bond pattern.'
      }
    },
    {
      claim: { de: '„In der Helix sind direkt benachbarte Aminosäuren durch Wasserstoffbrücken verbunden.“', zh: '“螺旋中是紧邻的氨基酸之间形成氢键。”', en: '"In the helix, directly neighbouring amino acids are hydrogen-bonded."' },
      fix: {
        de: 'Direkte Nachbarn verbindet die Peptidbindung. Die Brücke reicht von i bis i + 4, denn erst gut eine Windung weiter liegt der Partner passend darüber.',
        zh: '紧邻的氨基酸是靠肽键连接的。氢键从 i 连到 i + 4，因为要过了一圈多，配对基团才正好位于上方。',
        en: 'Direct neighbours are joined by the peptide bond. The hydrogen bond reaches from i to i + 4, because only a little over one turn further on does the partner sit suitably above.'
      }
    },
    {
      claim: { de: '„Die Stränge eines β-Faltblatts müssen aus verschiedenen Ketten stammen.“', zh: '“β 折叠的各条链段一定来自不同的肽链。”', en: '"The strands of a β-sheet must come from different chains."' },
      fix: {
        de: 'Oft macht eine einzige Kette eine enge Kehre und läuft zurück. So liegen zwei antiparallele Abschnitte derselben Kette nebeneinander. Stränge aus verschiedenen Ketten sind aber ebenfalls möglich.',
        zh: '常常是同一条肽链急转弯后折回，于是同一条链的两段反平行地并排在一起。不过来自不同肽链的链段也同样可以组成折叠片。',
        en: 'Often a single chain makes a tight turn and runs back, so two antiparallel sections of the same chain lie side by side. Strands from different chains are possible too.'
      }
    },
    {
      claim: { de: '„Jedes Protein ist entweder ganz Helix oder ganz Faltblatt.“', zh: '“每种蛋白质要么全是螺旋，要么全是折叠片。”', en: '"Every protein is either all helix or all sheet."' },
      fix: {
        de: 'Viele Proteine enthalten beides, dazu Schleifen und Kehren ohne sich wiederholendes Muster. Erst die Tertiärstruktur ordnet diese Stücke zueinander an.',
        zh: '许多蛋白质两者兼有，还有没有重复样式的环区和转角。这些部分之间如何排列，由三级结构决定。',
        en: 'Many proteins contain both, plus loops and turns without a repeating pattern. It is the tertiary structure that arranges these pieces relative to one another.'
      }
    }
  ],
  life: {
    de: `**Seide:** Der Seidenfaden des Maulbeerspinners ist reich an den kleinen Aminosäuren Glycin und Alanin. So können sich Faltblätter dicht stapeln. Das macht den Faden sehr zugfest.

**Zellmembranen:** Viele Membranproteine durchqueren die Membran mit Helices aus hydrophoben Aminosäuren. Die Rückgratgruppen sind dabei untereinander verbunden und brauchen dort kein Wasser als Partner.

**Medizin:** Bei der Alzheimer-Krankheit findet man im Gehirn Ablagerungen aus Fasern, die reich an β-Faltblättern sind. Auch bei Prionenkrankheiten faltet sich ein körpereigenes Protein falsch und enthält dann mehr Faltblatt.

**Werkstoffe:** Kevlar ist kein Protein. Seine Ketten enthalten aber ebenfalls C=O- und N–H-Gruppen, und Wasserstoffbrücken zwischen Nachbarketten tragen zu seiner Festigkeit bei.

Als Nächstes folgt **Stärke und Cellulose: die glykosidische Bindung**. Auch dort entscheidet die Art der Verknüpfung, ob eine Kette sich windet oder gestreckt bleibt.`,
    zh: `**蚕丝：** 家蚕的丝富含两种小氨基酸：甘氨酸和丙氨酸。这样折叠片能紧密堆叠，使丝的抗拉强度很高。

**细胞膜：** 许多膜蛋白用由疏水氨基酸组成的螺旋穿过细胞膜。骨架上的基团彼此成键，在那里不需要水作为配对。

**医学：** 阿尔茨海默病患者的脑中有由纤维构成的沉积物，这些纤维富含 β 折叠。朊病毒病中，也是体内自身的一种蛋白质发生错误折叠，之后含有更多的折叠片。

**材料：** 凯夫拉不是蛋白质。但它的分子链同样含有 C=O 和 N–H 基团，相邻链之间的氢键是它强度高的原因之一。

下一课是**淀粉与纤维素：糖苷键**。在那里，连接方式同样决定链是盘绕还是保持伸展。`,
    en: `**Silk:** the thread of the domestic silkworm is rich in the small amino acids glycine and alanine. This lets sheets stack closely, which gives the thread great tensile strength.

**Cell membranes:** many membrane proteins cross the membrane with helices of hydrophobic amino acids. The backbone groups are bonded to one another and need no water as a partner there.

**Medicine:** in Alzheimer's disease the brain contains deposits of fibres that are rich in β-sheets. In prion diseases, too, one of the body's own proteins folds wrongly and then contains more sheet.

**Materials:** Kevlar is not a protein. But its chains also contain C=O and N–H groups, and hydrogen bonds between neighbouring chains contribute to its strength.

Next comes **Starch and cellulose: the glycosidic bond**. There, too, the kind of linkage decides whether a chain coils or stays stretched.`
  },
  quiz: [
    {
      q: { de: 'Eine ideale α-Helix besteht aus 20 Aminosäuren. Wie viele Brücken i → i + 4 liegen ganz innerhalb dieser Helix?', zh: '一个理想的 α 螺旋由 20 个氨基酸组成。完全位于该螺旋内部的 i → i + 4 氢键有多少个？', en: 'An ideal α-helix consists of 20 amino acids. How many i → i + 4 bonds lie entirely within this helix?' },
      options: [{ de: '16', zh: '16', en: '16' }, { de: '20', zh: '20', en: '20' }, { de: '19', zh: '19', en: '19' }, { de: '5', zh: '5', en: '5' }],
      answer: 0,
      explain: { de: 'i läuft von 1 bis 16, denn der Partner i + 4 darf höchstens die Nummer 20 haben: 20 − 4 = 16.', zh: 'i 从 1 到 16，因为配对的 i + 4 最大只能是 20：20 − 4 = 16。', en: 'i runs from 1 to 16, because the partner i + 4 can be number 20 at most: 20 − 4 = 16.' }
    },
    {
      q: { de: 'In einer idealen α-Helix (100° pro Aminosäure): Welche Seitenkette zeigt von der Achse aus fast in dieselbe Richtung wie die von Aminosäure 1?', zh: '在理想的 α 螺旋中（每个氨基酸转 100°），从轴向看，哪个侧链的朝向与第 1 个氨基酸的侧链几乎相同？', en: 'In an ideal α-helix (100° per amino acid): seen from the axis, which side chain points in almost the same direction as that of amino acid 1?' },
      options: [{ de: 'die von Aminosäure 8', zh: '第 8 个氨基酸的', en: 'that of amino acid 8' }, { de: 'die von Aminosäure 3', zh: '第 3 个氨基酸的', en: 'that of amino acid 3' }, { de: 'die von Aminosäure 6', zh: '第 6 个氨基酸的', en: 'that of amino acid 6' }, { de: 'die von Aminosäure 10', zh: '第 10 个氨基酸的', en: 'that of amino acid 10' }],
      answer: 0,
      explain: { de: 'Von 1 bis 8 sind es 7 Schritte, also 700°. Das sind nur 20° weniger als zwei volle Umdrehungen. Die anderen weichen um mehr als 90° ab.', zh: '从 1 到 8 是 7 步，即 700°，只比两整圈少 20°。其他几个的偏差都超过 90°。', en: 'From 1 to 8 there are 7 steps, that is 700°, only 20° short of two full turns. The others deviate by more than 90°.' }
    },
    {
      q: { de: 'Warum kann Prolin mitten in einer Helix die Brücke zur C=O-Gruppe vier Stellen davor nicht bilden?', zh: '处在螺旋中部的脯氨酸，为什么不能与前面第四个位置的 C=O 基团形成氢键？', en: 'Why can proline in the middle of a helix not form the bond to the C=O group four positions earlier?' },
      options: [{ de: 'Sein N-Atom trägt in der Peptidbindung kein H-Atom.', zh: '它的 N 原子在肽键中不带 H 原子。', en: 'Its N atom carries no H atom in the peptide bond.' }, { de: 'Es hat keine C=O-Gruppe.', zh: '它没有 C=O 基团。', en: 'It has no C=O group.' }, { de: 'Es kann keine Peptidbindung eingehen.', zh: '它不能形成肽键。', en: 'It cannot form a peptide bond.' }, { de: 'Seine Seitenkette ist negativ geladen.', zh: '它的侧链带负电。', en: 'Its side chain is negatively charged.' }],
      answer: 0,
      explain: { de: 'Die Seitenkette von Prolin ist zum Ring mit dem N-Atom geschlossen. Nach der Verknüpfung bleibt am N kein H, das als Brückengeber dienen könnte.', zh: '脯氨酸的侧链与 N 原子闭合成环。成肽键后，N 上没有可以提供氢键的 H。', en: 'The side chain of proline is closed into a ring with the N atom. After linking, no H remains on the N that could donate a bond.' }
    }
  ],
  ledger: [
    { v: 15, calc: () => 15, note: 'residues in 3D helix (sim N)' },
    { v: 100, calc: () => Math.round(360 / 3.6), note: 'turn per residue in degrees' },
    { v: 0.54, calc: () => 3.6 * 0.15, note: 'pitch in nm' },
    { v: 13, calc: () => 2 + 3 * 3 + 2, note: 'atoms in H-bond ring: O, C, 3×(N, Cα, C), N, H' },
    { v: 700, calc: () => 7 * 100, note: 'angle over 7 residues' },
    { v: 4.2, calc: () => 15 / 3.6, note: 'turns of model helix' },
    { v: 2.25, calc: () => 15 * 0.15, note: 'length in nm' },
    { v: 11, calc: () => 15 - 4, note: 'H bonds in model helix' },
    { v: 5.25, calc: () => 15 * 0.35, note: 'stretched length in nm' },
    { v: 20, calc: () => 3 / 0.15, note: 'residues to cross membrane' },
    { v: 16, calc: () => 20 - 4, note: 'quiz 1' },
    { v: 20, calc: () => 720 - 700, note: 'quiz 2 deviation in degrees' }
  ]
});
