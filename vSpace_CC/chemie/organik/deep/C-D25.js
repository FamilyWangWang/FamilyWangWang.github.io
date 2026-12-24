/* C-D25 · Wissen: Die CIP-Regeln: R oder S? / CIP 规则：R 还是 S？ / The CIP rules: R or S? */
Lab.deep({
  id: 'C-D25',
  lead: {
    de: 'Ein Name soll den Raumbau eines Moleküls festlegen, ohne Zeichnung. Dafür geben die [[cip_regeln|CIP-Regeln]] den vier Substituenten eines [[stereozentrum|Stereozentrums]] eine **Rangfolge**. Der Umlaufsinn dieser Rangfolge entscheidet: **R** oder **S**.',
    zh: '一个名称要在没有图的情况下确定分子的空间结构。为此，[[cip_regeln]]给[[stereozentrum]]上的四个取代基排出**优先次序**。这个次序的旋转方向决定它是 **R** 还是 **S**。',
    en: 'A name is meant to fix the spatial structure of a molecule without a drawing. For this the [[cip_regeln|CIP rules]] put the four substituents of a [[stereozentrum|stereocentre]] in an **order of priority**. The direction in which this order runs decides: **R** or **S**.'
  },
  seen: {
    de: `Du hast an vier Molekülen immer dasselbe Verfahren benutzt. Mit dem Schalter „Rangfolge der Substituenten anzeigen“ bekamen die Gruppen die Nummern 1 bis 4. Mit „so drehen, dass Rang 4 nach hinten zeigt“ hast du dann von der Seite geschaut, die dem H-Atom gegenüberliegt. Das Diagramm zeigt diese Ansicht flach: Das H liegt hinter dem mittleren C-Atom, die drei anderen Gruppen stehen oben, unten rechts und unten links.

Bei der Original-Milchsäure sitzt COOH oben, OH unten rechts und CH₃ unten links. Der Weg von OH (1) über COOH (2) zu CH₃ (3) läuft **gegen den Uhrzeigersinn**. Bei richtiger Antwort erschien ein roter Pfeil. Im Spiegelbild tauschen OH und CH₃ die Plätze, und der Weg läuft andersherum.

<table><tr><th>Molekül</th><th>Rang 1 > 2 > 3 > 4</th><th>Ergebnis</th></tr><tr><td>CHBrClF, Original</td><td>Br > Cl > F > H</td><td>R</td></tr><tr><td>Milchsäure, Original</td><td>OH > COOH > CH₃ > H</td><td>S</td></tr><tr><td>Milchsäure, Spiegelbild</td><td>OH > COOH > CH₃ > H</td><td>R</td></tr><tr><td>Butan-2-ol, Original</td><td>OH > C₂H₅ > CH₃ > H</td><td>S</td></tr><tr><td>Alanin, Original</td><td>NH₂ > COOH > CH₃ > H</td><td>S</td></tr><tr><td>Alanin, Spiegelbild</td><td>NH₂ > COOH > CH₃ > H</td><td>R</td></tr></table>

Zwei Moleküle verlangten mehr als einen Blick auf die Nachbarn. Bei der Milchsäure sind COOH und CH₃ beide über ein C-Atom gebunden: (O, O, O) schlägt (H, H, H). Beim Butan-2-ol stehen sich (C, H, H) der Ethylgruppe und (H, H, H) der Methylgruppe gegenüber. Schon ein einziges C an der ersten Stelle genügt für den höheren Rang. Beim Alanin dagegen steht NH₂ sofort an der Spitze, weil Stickstoff vor Kohlenstoff kommt.

Die Rangfolge hängt also nur davon ab, **was** am C-Atom hängt. R oder S hängt zusätzlich davon ab, **wo** es hängt.`,
    zh: `你在四种分子上用了同一套步骤。打开开关“显示取代基的优先次序”后，各基团得到 1 到 4 的编号。再打开“转到优先级 4 朝后的方向”，你就从 H 原子的对面观察分子。图表以平面形式显示这个视角：H 位于中间 C 原子的后面，另外三个基团分别在上方、右下方和左下方。

原分子的乳酸中，COOH 在上，OH 在右下，CH₃ 在左下。从 OH（1）经 COOH（2）到 CH₃（3）的路径是**逆时针**的。回答正确时会出现一个红色箭头。在镜像中，OH 和 CH₃ 互换位置，路径就反过来了。

<table><tr><th>分子</th><th>优先级 1 > 2 > 3 > 4</th><th>结果</th></tr><tr><td>CHBrClF，原分子</td><td>Br > Cl > F > H</td><td>R</td></tr><tr><td>乳酸，原分子</td><td>OH > COOH > CH₃ > H</td><td>S</td></tr><tr><td>乳酸，镜像</td><td>OH > COOH > CH₃ > H</td><td>R</td></tr><tr><td>2-丁醇，原分子</td><td>OH > C₂H₅ > CH₃ > H</td><td>S</td></tr><tr><td>丙氨酸，原分子</td><td>NH₂ > COOH > CH₃ > H</td><td>S</td></tr><tr><td>丙氨酸，镜像</td><td>NH₂ > COOH > CH₃ > H</td><td>R</td></tr></table>

有两种分子只看相邻原子还不够。乳酸中 COOH 和 CH₃ 都通过 C 原子相连：(O, O, O) 胜过 (H, H, H)。2-丁醇中，乙基的 (C, H, H) 对上甲基的 (H, H, H)。第一位上只要有一个 C，就足以获得更高的优先级。而丙氨酸中 NH₂ 直接排在首位，因为氮排在碳前面。

可见，优先次序只取决于 C 原子上连着**什么**。是 R 还是 S，还要看它们连在**哪里**。`,
    en: `You used the same procedure on four molecules. With the switch "Show the priorities of the substituents" the groups got the numbers 1 to 4. With "turn so that rank 4 points backwards" you then looked from the side opposite the H atom. The diagram shows this view flat: the H lies behind the central C atom, the other three groups stand at the top, bottom right and bottom left.

In the original lactic acid COOH is at the top, OH at the bottom right and CH₃ at the bottom left. The path from OH (1) via COOH (2) to CH₃ (3) runs **anticlockwise**. With the right answer a red arrow appeared. In the mirror image OH and CH₃ swap places, and the path runs the other way round.

<table><tr><th>Molecule</th><th>Rank 1 > 2 > 3 > 4</th><th>Result</th></tr><tr><td>CHBrClF, original</td><td>Br > Cl > F > H</td><td>R</td></tr><tr><td>Lactic acid, original</td><td>OH > COOH > CH₃ > H</td><td>S</td></tr><tr><td>Lactic acid, mirror image</td><td>OH > COOH > CH₃ > H</td><td>R</td></tr><tr><td>Butan-2-ol, original</td><td>OH > C₂H₅ > CH₃ > H</td><td>S</td></tr><tr><td>Alanine, original</td><td>NH₂ > COOH > CH₃ > H</td><td>S</td></tr><tr><td>Alanine, mirror image</td><td>NH₂ > COOH > CH₃ > H</td><td>R</td></tr></table>

Two molecules needed more than a look at the neighbours. In lactic acid both COOH and CH₃ are bonded through a C atom: (O, O, O) beats (H, H, H). In butan-2-ol the (C, H, H) of the ethyl group faces the (H, H, H) of the methyl group. A single C at the first place is already enough for the higher rank. In alanine, however, NH₂ is at the top at once, because nitrogen comes before carbon.

So the order of priority depends only on **what** hangs on the C atom. R or S depends in addition on **where** it hangs.`
  },
  why: {
    de: `**Warum eine Rangfolge?** Vier verschiedene Gruppen lassen sich auf die vier Ecken eines Tetraeders in 4 · 3 · 2 · 1 = 24 Arten verteilen. Durch Drehen gehen davon je 12 ineinander über. Es bleiben genau zwei verschiedene Anordnungen, die beiden [[enantiomer|Enantiomere]]. Zwei Namen genügen also. Man braucht nur eine Vorschrift, die jeder gleich anwendet, so wie alle wissen, in welche Richtung eine Uhr läuft.

**Schritt 1: die Nachbarn.** Zuerst zählt nur die [[ordnungszahl|Ordnungszahl]] des direkt gebundenen Atoms: Br (35) vor Cl (17) vor F (9) vor O (8) vor N (7) vor C (6) vor H (1). H hat deshalb immer den letzten Rang. Bei Isotopen desselben Elements entscheidet die größere Massenzahl, also Deuterium vor normalem Wasserstoff.

**Schritt 2: bei Gleichstand.** Für jedes der gleichen Atome schreibt man seine weiteren Nachbarn auf (bei einem C-Atom sind es drei), nach Ordnungszahl geordnet. Dann vergleicht man die beiden Listen Stelle für Stelle. **Der erste Unterschied entscheidet**, alles Spätere zählt nicht mehr. Für –CH₂Cl lautet die Liste (Cl, H, H), für –COOH (O, O, O). Schon an der ersten Stelle gewinnt Cl gegen O, obwohl die Ordnungszahlen bei COOH zusammen 24 ergeben und bei CH₂Cl nur 19. Summen werden nicht gebildet. Sind die Listen völlig gleich, geht man eine Atomschicht weiter nach außen, zuerst entlang des ranghöchsten Zweigs.

**Schritt 3: Mehrfachbindungen.** Eine [[doppelbindung|Doppelbindung]] zählt, als hinge der Partner zweimal da. Ein Aldehyd –CHO hat daher (O, O, H) und steht zwischen –COOH (O, O, O) und –CH₂OH (O, H, H).

**Schritt 4: ablesen.** Zeigt Rang 4 vom Auge weg, liest du 1 → 2 → 3 wie auf einem Lenkrad: Rechtsdrehung ist R, Linksdrehung S.

**Kniff für Zeichnungen.** Liegt Rang 4 nicht hinten, musst du nicht im Kopf drehen. Einmal zwei Gruppen vertauschen kehrt die Konfiguration um, zweimal vertauschen stellt sie wieder her. Zeigt Rang 4 genau nach vorn, liest du einfach ab und kehrst das Ergebnis um.`,
    zh: `**为什么要排次序？** 四个不同的基团放到四面体的四个顶点上，有 4 · 3 · 2 · 1 = 24 种放法。通过旋转，其中每 12 种可以互相变换。剩下恰好两种不同的排布，即两种[[enantiomer]]。所以两个名称就够了。只需要一条人人用法相同的规定，就像大家都知道时钟朝哪个方向走。

**第 1 步：相邻原子。** 首先只看直接相连原子的[[ordnungszahl]]：Br（35）先于 Cl（17），先于 F（9），先于 O（8），先于 N（7），先于 C（6），先于 H（1）。因此 H 总是排在最后。同一元素的同位素则以质量数大者优先，即氘先于普通的氢。

**第 2 步：打平时。** 对每个相同的原子，写出它的其他相邻原子（C 原子有三个），按原子序数从大到小排列。然后逐位比较这两组。**第一个不同之处起决定作用**，后面的不再考虑。–CH₂Cl 的一组是 (Cl, H, H)，–COOH 的是 (O, O, O)。第一位上 Cl 就胜过 O，尽管 COOH 的原子序数加起来是 24，而 CH₂Cl 只有 19。这里不求和。如果两组完全相同，就向外再走一层原子，先沿优先级最高的分支比较。

**第 3 步：重键。** [[doppelbindung]]按对方原子连了两次计算。因此醛基 –CHO 是 (O, O, H)，排在 –COOH (O, O, O) 和 –CH₂OH (O, H, H) 之间。

**第 4 步：读方向。** 当优先级 4 背向眼睛时，像看方向盘一样读 1 → 2 → 3：向右转为 R，向左转为 S。

**看图的窍门。** 如果优先级 4 不在后面，不必在脑中旋转。交换两个基团一次，构型翻转；交换两次，构型复原。如果优先级 4 正好朝前，直接读出方向，再把结果反过来即可。`,
    en: `**Why an order?** Four different groups can be placed on the four corners of a tetrahedron in 4 · 3 · 2 · 1 = 24 ways. By turning, 12 of them at a time change into one another. Exactly two different arrangements remain, the two [[enantiomer|enantiomers]]. So two names are enough. All that is needed is a rule that everyone applies in the same way, just as everyone knows which way a clock runs.

**Step 1: the neighbours.** At first only the [[ordnungszahl|atomic number]] of the directly bonded atom counts: Br (35) before Cl (17) before F (9) before O (8) before N (7) before C (6) before H (1). So H always has the last rank. For isotopes of the same element the larger mass number decides, so deuterium comes before ordinary hydrogen.

**Step 2: in a tie.** For each of the equal atoms you write down its further neighbours (a C atom has three), ordered by atomic number. Then you compare the two lists place by place. **The first difference decides**, nothing after it counts. For –CH₂Cl the list is (Cl, H, H), for –COOH it is (O, O, O). Cl beats O at the very first place, although the atomic numbers in COOH add up to 24 and those in CH₂Cl only to 19. No sums are formed. If the lists are completely equal, you go one layer of atoms further out, first along the branch of highest rank.

**Step 3: multiple bonds.** A [[doppelbindung|double bond]] counts as if the partner were attached twice. So an aldehyde group –CHO has (O, O, H) and stands between –COOH (O, O, O) and –CH₂OH (O, H, H).

**Step 4: reading.** When rank 4 points away from your eye, read 1 → 2 → 3 as on a steering wheel: a turn to the right is R, a turn to the left S.

**A trick for drawings.** If rank 4 is not at the back, you need not rotate in your head. Swapping two groups once reverses the configuration, swapping twice restores it. If rank 4 points straight to the front, simply read the direction and reverse the result.`
  },
  mistakes: [
    {
      claim: { de: '„Die größere oder schwerere Gruppe hat immer den höheren Rang.“', zh: '“更大或更重的基团总是优先级更高。”', en: '"The bigger or heavier group always has the higher rank."' },
      fix: {
        de: 'Entschieden wird am ersten Unterschied, vom Stereozentrum aus nach außen. Eine –OH-Gruppe schlägt auch eine lange Alkylkette, denn O steht vor C. Wie viele Atome weiter außen folgen, spielt dann keine Rolle.',
        zh: '决定次序的是从手性中心向外遇到的第一个不同之处。–OH 基团也胜过很长的烷基链，因为 O 先于 C。再往外还有多少原子就无关紧要了。',
        en: 'The decision is made at the first difference, going outwards from the stereocentre. An –OH group beats even a long alkyl chain, because O comes before C. How many atoms follow further out then does not matter.'
      }
    },
    {
      claim: { de: '„R bedeutet rechtsdrehend, S linksdrehend.“', zh: '“R 表示右旋，S 表示左旋。”', en: '"R means dextrorotatory, S laevorotatory."' },
      fix: {
        de: 'R und S kommen aus der Regel auf dem Papier. Die Drehrichtung des polarisierten Lichts, (+) oder (−), ist ein Messwert. (S)-Milchsäure ist (+), ihr Salz, das (S)-Lactat, ist dagegen (−), obwohl sich am Stereozentrum räumlich nichts geändert hat.',
        zh: 'R 和 S 来自纸面上的规则。偏振光的旋转方向 (+) 或 (−) 是测量值。(S)-乳酸是 (+)，而它的盐 (S)-乳酸根却是 (−)，尽管手性中心的空间结构毫无变化。',
        en: 'R and S come from the rule on paper. The direction in which polarised light is turned, (+) or (−), is a measured value. (S)-lactic acid is (+), but its salt, (S)-lactate, is (−), although nothing has changed in space at the stereocentre.'
      }
    },
    {
      claim: { de: '„Alle L-Aminosäuren sind S.“', zh: '“所有 L-氨基酸都是 S 构型。”', en: '"All L amino acids are S."' },
      fix: {
        de: 'Beim L-Cystein trägt das C der Gruppe –CH₂SH die Liste (S, H, H). Schwefel schlägt Sauerstoff, also rückt diese Gruppe vor COOH. L-Cystein ist deshalb R, obwohl seine Atome genauso angeordnet sind wie beim L-Alanin.',
        zh: 'L-半胱氨酸中，–CH₂SH 基团的 C 对应 (S, H, H)。硫胜过氧，所以这个基团排到了 COOH 前面。因此 L-半胱氨酸是 R 构型，尽管它的原子排布方式与 L-丙氨酸相同。',
        en: 'In L-cysteine the C of the –CH₂SH group has the list (S, H, H). Sulfur beats oxygen, so this group moves ahead of COOH. L-cysteine is therefore R, although its atoms are arranged just as in L-alanine.'
      }
    }
  ],
  life: {
    de: `**In Arzneimittelbüchern und Chemikalienkatalogen** stehen Namen wie (S)-Ibuprofen. Die S-Form ist die, die im Körper die Schmerzbotenstoffe hemmt. Ein Teil der R-Form wird im Körper in die S-Form umgewandelt. Mit R und S sagt schon der Name eindeutig, welche Form gemeint ist.

**Beim Riechen:** (R)-Carvon riecht nach Krauseminze, (S)-Carvon nach Kümmel. Der Buchstabe gehört also zu einem ganz bestimmten Raumbau.

**In Datenbanken** lassen sich so Millionen Stoffe eindeutig beschreiben, ganz ohne Bild.

Viele Naturstoffe, etwa Zucker, haben mehr als ein Stereozentrum. Dann bekommt jedes seinen eigenen Buchstaben. Was dabei Neues passiert, zeigt die nächste Lektion **Zwei Stereozentren: Diastereomere und die meso-Form**.`,
    zh: `**在药学书籍和化学试剂目录里**能看到像 (S)-布洛芬这样的名称。S 型是在体内抑制疼痛信使物质生成的那一种。一部分 R 型在体内会转化为 S 型。有了 R 和 S，仅凭名称就能明确指的是哪一种。

**在嗅觉上：** (R)-香芹酮闻起来像留兰香，(S)-香芹酮像葛缕子。可见这个字母对应着一种确定的空间结构。

**在数据库里**，数以百万计的物质可以这样明确地描述，完全不需要图。

许多天然物质（例如糖）有不止一个手性中心。这时每个中心都有自己的字母。由此会出现什么新现象，请看下一课**两个手性中心：非对映体与内消旋体**。`,
    en: `**In pharmaceutical reference books and chemical catalogues** you find names such as (S)-ibuprofen. The S form is the one that inhibits the production of pain messengers in the body. Part of the R form is converted into the S form in the body. With R and S the name alone says clearly which form is meant.

**In smelling:** (R)-carvone smells of spearmint, (S)-carvone of caraway. So the letter belongs to one quite definite spatial structure.

**In databases** millions of substances can be described unambiguously in this way, without any picture.

Many natural substances, sugars for example, have more than one stereocentre. Then each gets its own letter. What new things happen there is shown in the next lesson **Two stereocentres: diastereomers and the meso form**.`
  },
  quiz: [
    {
      q: { de: 'Glycerinaldehyd trägt am Stereozentrum H, OH, CHO und CH₂OH. Welche Rangfolge ist richtig?', zh: '甘油醛的手性中心上连着 H、OH、CHO 和 CH₂OH。哪个优先次序正确？', en: 'Glyceraldehyde carries H, OH, CHO and CH₂OH at its stereocentre. Which order of priority is correct?' },
      options: [
        { de: 'OH > CHO > CH₂OH > H', zh: 'OH > CHO > CH₂OH > H', en: 'OH > CHO > CH₂OH > H' },
        { de: 'OH > CH₂OH > CHO > H', zh: 'OH > CH₂OH > CHO > H', en: 'OH > CH₂OH > CHO > H' },
        { de: 'CHO > OH > CH₂OH > H', zh: 'CHO > OH > CH₂OH > H', en: 'CHO > OH > CH₂OH > H' }
      ],
      answer: 0,
      explain: { de: 'O steht vor C, also ist OH Rang 1. Zwischen den beiden C-Atomen gewinnt CHO mit (O, O, H) gegen CH₂OH mit (O, H, H).', zh: 'O 先于 C，所以 OH 是第 1 位。两个 C 原子之间，CHO 的 (O, O, H) 胜过 CH₂OH 的 (O, H, H)。', en: 'O comes before C, so OH is rank 1. Between the two C atoms CHO with (O, O, H) beats CH₂OH with (O, H, H).' }
    },
    {
      q: { de: 'In einer Ansicht zeigt Rang 4 genau auf dich zu, und 1 → 2 → 3 läuft im Uhrzeigersinn. Welche Konfiguration liegt vor?', zh: '在某个视角中，优先级 4 正对着你，1 → 2 → 3 为顺时针。构型是什么？', en: 'In one view rank 4 points straight at you, and 1 → 2 → 3 runs clockwise. What is the configuration?' },
      options: [
        { de: 'S', zh: 'S', en: 'S' },
        { de: 'R', zh: 'R', en: 'R' },
        { de: 'Das lässt sich aus dieser Ansicht nicht bestimmen.', zh: '从这个视角无法确定。', en: 'It cannot be determined from this view.' }
      ],
      answer: 0,
      explain: { de: 'Von der richtigen Seite, also von gegenüber, läuft dieselbe Reihenfolge gegen den Uhrzeigersinn. Das ist S.', zh: '从正确的一侧（即对面）看，同样的次序是逆时针的，所以是 S。', en: 'From the correct side, that is from opposite, the same order runs anticlockwise. That is S.' }
    },
    {
      q: { de: 'Ein Stereozentrum trägt NH₂, COOH, CH₂SH und H. Welche Gruppe hat Rang 2?', zh: '一个手性中心连着 NH₂、COOH、CH₂SH 和 H。哪个基团排第 2？', en: 'A stereocentre carries NH₂, COOH, CH₂SH and H. Which group has rank 2?' },
      options: [
        { de: 'CH₂SH', zh: 'CH₂SH', en: 'CH₂SH' },
        { de: 'COOH', zh: 'COOH', en: 'COOH' },
        { de: 'NH₂', zh: 'NH₂', en: 'NH₂' }
      ],
      answer: 0,
      explain: { de: 'N hat als direktes Nachbaratom den höchsten Rang. Von den beiden C-Atomen gewinnt das mit (S, H, H): Schwefel (16) schlägt Sauerstoff (8) an der ersten Stelle.', zh: '作为直接相连原子，N 的优先级最高。两个 C 原子中，(S, H, H) 的那个胜出：第一位上硫（16）胜过氧（8）。', en: 'As a directly bonded atom N has the highest rank. Of the two C atoms the one with (S, H, H) wins: sulfur (16) beats oxygen (8) at the first place.' }
    }
  ],
  ledger: [
    { v: 24, calc: () => 4 * 3 * 2 * 1, note: 'arrangements of four groups on four corners' },
    { v: 12, calc: () => 24 / 2, note: 'arrangements related by rotation' },
    { v: 35, calc: () => 35, note: 'Z of Br' },
    { v: 17, calc: () => 17, note: 'Z of Cl' },
    { v: 9, calc: () => 9, note: 'Z of F' },
    { v: 8, calc: () => 8, note: 'Z of O' },
    { v: 7, calc: () => 7, note: 'Z of N' },
    { v: 6, calc: () => 6, note: 'Z of C' },
    { v: 16, calc: () => 16, note: 'Z of S' },
    { v: 24, calc: () => 8 + 8 + 8, note: 'sum of Z in the COOH list' },
    { v: 19, calc: () => 17 + 1 + 1, note: 'sum of Z in the CH2Cl list' }
  ]
});
