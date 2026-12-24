/* C-D26 · Wissen: Zwei Stereozentren – Diastereomere und die meso-Form / 两个手性中心：非对映体与内消旋体 / Two stereocentres: diastereomers and the meso form */
Lab.deep({
  id: 'C-D26',
  lead: {
    de: 'Ein Molekül mit zwei [[stereozentrum|Stereozentren]] kann mehr als nur ein Bild und sein Spiegelbild haben: Es gibt dann auch Stereoisomere, die **keine** Spiegelbilder voneinander sind. Und ein symmetrisches Molekül kann trotz zweier Stereozentren achiral sein.',
    zh: '有两个[[stereozentrum]]的分子，不只有“原分子和镜像”这两种可能：还会出现彼此**不是**镜像关系的立体异构体。而对称的分子即使有两个手性中心，也可能是非手性的。',
    en: 'A molecule with two [[stereozentrum|stereocentres]] can offer more than one image and its mirror image: there are then also stereoisomers that are **not** mirror images of each other. And a symmetrical molecule can be achiral despite having two stereocentres.'
  },
  seen: {
    de: `Du hast Weinsäure, HOOC–CH(OH)–CH(OH)–COOH, in 3D und als [[fischer_projektion|Fischer-Projektion]] gesehen: C2 oben, C3 unten, die COOH-Gruppen nach hinten, H und OH nach vorn. Jedes Zentrum ließ sich auf R oder S stellen.

Beim Start stand (2R,3R) da: in der Zeichnung oben OH rechts, unten HO links. Mit dem Schalter „Spiegelbild daneben zeigen“ erschien rechts (2S,3S). Dann hast du (2R,3S) geprüft: Beide OH-Gruppen stehen rechts, im Spiegelbild (2S,3R) beide links. Im 3D-Modell erschien zwischen C2 und C3 eine grüne Ebene, in der Zeichnung eine grüne gestrichelte Linie.

Die Anzeige liefert für die vier Einstellungen:

<table><tr><th>Einstellung</th><th>Name</th><th>Spiegelbild</th><th>spezifische Drehung</th></tr><tr><td>(2R,3R)</td><td>L-(+)-Weinsäure</td><td>(2S,3S)</td><td>+12°</td></tr><tr><td>(2S,3S)</td><td>D-(−)-Weinsäure</td><td>(2R,3R)</td><td>−12°</td></tr><tr><td>(2R,3S)</td><td>meso-Weinsäure</td><td>dasselbe Molekül</td><td>0°</td></tr><tr><td>(2S,3R)</td><td>meso-Weinsäure</td><td>dasselbe Molekül</td><td>0°</td></tr></table>

Vergleiche (2R,3R) mit (2R,3S): Oben bleibt OH rechts, nur unten wechselt OH die Seite. Das ist kein Spiegeln, denn ein Spiegel hätte beide Seiten zugleich vertauscht.

Vier Einstellungen, aber nur **drei** verschiedene Stoffe.`,
    zh: `你观察了酒石酸 HOOC–CH(OH)–CH(OH)–COOH 的三维模型和[[fischer_projektion]]：C2 在上，C3 在下，COOH 基团朝后，H 和 OH 朝前。每个中心都可以设为 R 或 S。

开始时显示的是 (2R,3R)：图中上面的 OH 在右，下面的 HO 在左。打开“在旁边显示镜像”开关后，右边出现 (2S,3S)。接着你检验了 (2R,3S)：两个 OH 都在右边，镜像 (2S,3R) 中两个都在左边。三维模型在 C2 和 C3 之间出现一个绿色平面，图中出现一条绿色虚线。

读数对四种设置给出如下结果：

<table><tr><th>设置</th><th>名称</th><th>镜像</th><th>比旋光度</th></tr><tr><td>(2R,3R)</td><td>L-(+)-酒石酸</td><td>(2S,3S)</td><td>+12°</td></tr><tr><td>(2S,3S)</td><td>D-(−)-酒石酸</td><td>(2R,3R)</td><td>−12°</td></tr><tr><td>(2R,3S)</td><td>内消旋酒石酸</td><td>同一个分子</td><td>0°</td></tr><tr><td>(2S,3R)</td><td>内消旋酒石酸</td><td>同一个分子</td><td>0°</td></tr></table>

把 (2R,3R) 和 (2R,3S) 比较一下：上面的 OH 仍在右边，只有下面的 OH 换了边。这不是照镜子，因为镜子会把两处同时换边。

四种设置，却只有**三种**不同的物质。`,
    en: `You saw tartaric acid, HOOC–CH(OH)–CH(OH)–COOH, in 3D and as a [[fischer_projektion|Fischer projection]]: C2 at the top, C3 at the bottom, the COOH groups pointing back, H and OH to the front. Each centre could be set to R or S.

At the start (2R,3R) was shown: in the drawing OH on the right at the top, HO on the left at the bottom. With the switch "Show the mirror image beside it", (2S,3S) appeared on the right. Then you checked (2R,3S): both OH groups are on the right, in the mirror image (2S,3R) both on the left. In the 3D model a green plane appeared between C2 and C3, in the drawing a green dashed line.

The display gives for the four settings:

<table><tr><th>setting</th><th>name</th><th>mirror image</th><th>specific rotation</th></tr><tr><td>(2R,3R)</td><td>L-(+)-tartaric acid</td><td>(2S,3S)</td><td>+12°</td></tr><tr><td>(2S,3S)</td><td>D-(−)-tartaric acid</td><td>(2R,3R)</td><td>−12°</td></tr><tr><td>(2R,3S)</td><td>meso-tartaric acid</td><td>the same molecule</td><td>0°</td></tr><tr><td>(2S,3R)</td><td>meso-tartaric acid</td><td>the same molecule</td><td>0°</td></tr></table>

Compare (2R,3R) with (2R,3S): at the top OH stays on the right, only at the bottom does OH change sides. That is not mirroring, because a mirror would have swapped both sides at once.

Four settings, but only **three** different substances.`
  },
  why: {
    de: `**Zählen.** Jedes Zentrum hat zwei Möglichkeiten, unabhängig vom anderen. Bei zwei Zentren sind das 2 · 2 = 4 Kombinationen. Ein Spiegel kehrt **jedes** Zentrum um: aus R wird S und umgekehrt. Deshalb sind (R,R) und (S,S) ein Paar von [[enantiomer|Enantiomeren]]. Kehrst du nur **ein** Zentrum um, entsteht kein Spiegelbild, sondern ein [[diastereomer|Diastereomer]].

**Warum Diastereomere verschieden sind.** In zwei Enantiomeren sind alle Abstände zwischen den Atomen gleich. In Diastereomeren nicht: Ob die beiden OH-Gruppen einander näher oder ferner sind, hängt davon ab, wie die Zentren zueinander stehen. Damit ändern sich auch die Kräfte zwischen den Molekülen im Kristall und zum Wasser. L-Weinsäure schmilzt bei rund 170 °C, meso-Weinsäure schon bei rund 145 °C (Literaturwerte). Vergleich mit dem Händeschütteln: Rechts mit rechts passt genauso gut wie links mit links, rechts mit links aber anders.

**Die meso-Form.** Beide Zentren der Weinsäure tragen die gleichen vier Arten von Gruppen: H, OH, COOH und den Rest der Kette. Deshalb kann die eine Molekülhälfte das Spiegelbild der anderen sein. Genau das ist bei (R,S) der Fall. Drehsinn oben und unten heben sich sozusagen auf, und (R,S) und (S,R) bezeichnen dasselbe Molekül, nur von zwei Enden aus gezählt. Eine [[meso_form|meso-Form]] ist achiral, obwohl sie zwei Stereozentren hat.

**Modell und Wirklichkeit.** Die Spiegelebene siehst du in der gezeigten Stellung, in der die Gruppen an C2 und C3 genau übereinander stehen. Echte Moleküle drehen sich um die Bindung C2–C3 und nehmen meist andere Stellungen ein. In vielen davon fehlt die Ebene. Trotzdem ist der Stoff achiral: Zu jeder solchen verdrehten Form kommt ihr Spiegelbild durch bloßes Drehen um Bindungen ebenso oft vor. Ihre Wirkungen auf polarisiertes Licht heben sich auf. Es genügt also, **eine** erreichbare Stellung mit Spiegelebene zu finden.

**Racemat ist etwas anderes.** Ein [[racemat|Racemat]] ist ein 1 : 1-Gemisch aus zwei Enantiomeren, hier Traubensäure. Es dreht auch nicht, weil sich zwei verschiedene Moleküle gegenseitig ausgleichen. Bei der meso-Form gleicht sich jedes Molekül schon selbst aus. Das Racemat kann man in zwei optisch aktive Stoffe trennen, die meso-Form nicht.`,
    zh: `**计数。** 每个中心有两种可能，彼此独立。两个中心就有 2 × 2 = 4 种组合。镜子会把**每一个**中心都反过来：R 变成 S，S 变成 R。因此 (R,R) 和 (S,S) 是一对[[enantiomer]]。如果只反转**一个**中心，得到的就不是镜像，而是[[diastereomer]]。

**为什么非对映体性质不同。** 两个对映体中，原子之间的所有距离都相同。非对映体则不然：两个 OH 基团离得近还是远，取决于两个中心彼此怎样排布。于是晶体中分子之间的作用力、分子与水之间的作用力也随之改变。L-酒石酸约在 170 °C 熔化，内消旋酒石酸约在 145 °C 就熔化了（文献值）。可以用握手来比喻：右手握右手和左手握左手一样合适，右手握左手就不一样了。

**内消旋体。** 酒石酸的两个中心带着同样的四类基团：H、OH、COOH 和链的其余部分。因此分子的一半可以是另一半的镜像。(R,S) 正是这种情况。可以说上下两个中心的旋向互相抵消，而 (R,S) 和 (S,R) 指的是同一个分子，只是从两端分别编号。[[meso_form]]虽有两个手性中心，却是非手性的。

**模型与现实。** 对称面出现在图中所示的姿态里，此时 C2 和 C3 上的基团恰好上下对齐。真实分子会绕 C2–C3 键转动，多数时候处于别的姿态，其中许多没有这个对称面。但这种物质仍然是非手性的：每一种扭转的姿态，它的镜像只靠绕键转动就能得到，出现的机会同样多。它们对偏振光的作用互相抵消。所以只要找到**一个**能达到的、带对称面的姿态就够了。

**外消旋体是另一回事。** [[racemat]]是两种对映体 1 : 1 的混合物，这里就是葡萄酸。它也不旋光，原因是两种不同的分子互相抵消。而内消旋体中每个分子自身就已抵消。外消旋体能分成两种有旋光性的物质，内消旋体则不能。`,
    en: `**Counting.** Each centre has two possibilities, independently of the other. With two centres that makes 2 · 2 = 4 combinations. A mirror reverses **every** centre: R becomes S and vice versa. So (R,R) and (S,S) are a pair of [[enantiomer|enantiomers]]. If you reverse only **one** centre, you get not a mirror image but a [[diastereomer|diastereomer]].

**Why diastereomers differ.** In two enantiomers all distances between the atoms are equal. In diastereomers they are not: whether the two OH groups are closer or farther apart depends on how the centres are arranged relative to each other. This also changes the forces between the molecules in the crystal and towards water. L-tartaric acid melts at about 170 °C, meso-tartaric acid already at about 145 °C (literature values). Compare shaking hands: right with right fits just as well as left with left, but right with left is different.

**The meso form.** Both centres of tartaric acid carry the same four kinds of groups: H, OH, COOH and the rest of the chain. So one half of the molecule can be the mirror image of the other. That is exactly the case for (R,S). The senses at top and bottom cancel, so to speak, and (R,S) and (S,R) denote the same molecule, just numbered from the two ends. A [[meso_form|meso form]] is achiral although it has two stereocentres.

**Model and reality.** You see the mirror plane in the arrangement shown, where the groups on C2 and C3 stand exactly one above the other. Real molecules rotate about the C2–C3 bond and mostly take other arrangements. Many of these lack the plane. The substance is nevertheless achiral: for every such twisted shape, its mirror image can be reached just by rotating about bonds and occurs equally often. Their effects on polarised light cancel. So it is enough to find **one** reachable arrangement with a mirror plane.

**A racemate is something else.** A [[racemat|racemate]] is a 1 : 1 mixture of two enantiomers, here racemic acid. It does not rotate light either, because two different molecules compensate each other. In the meso form each molecule already compensates itself. The racemate can be separated into two optically active substances, the meso form cannot.`
  },
  formula: {
    intro: {
      de: 'Die Zahl der Stereoisomere hat eine obere Grenze:',
      zh: '立体异构体的数目有一个上限：',
      en: 'The number of stereoisomers has an upper limit:'
    },
    eq: 'N ≤ 2ⁿ',
    read: { de: 'N ist höchstens zwei hoch n', zh: 'N 最多等于二的 n 次方', en: 'N is at most two to the power n' },
    symbols: [
      ['N', { de: 'Anzahl der Stereoisomere (ohne Einheit)', zh: '立体异构体的数目（无单位）', en: 'number of stereoisomers (no unit)' }],
      ['n', { de: 'Anzahl der Stereozentren (ohne Einheit)', zh: '手性中心的数目（无单位）', en: 'number of stereocentres (no unit)' }]
    ],
    example: {
      de: 'Weinsäure: n = 2, also N ≤ 2² = 4. Weil (2R,3S) und (2S,3R) zusammenfallen, sind es nur 4 − 1 = 3. Ein Zucker wie Glucose hat in der offenen Form 4 Stereozentren und zwei verschiedene Enden: 2⁴ = 16 Aldohexosen, also 8 Enantiomerenpaare.',
      zh: '酒石酸：n = 2，所以 N ≤ 2² = 4。由于 (2R,3S) 和 (2S,3R) 重合，实际只有 4 − 1 = 3 种。像葡萄糖这样的糖，开链形式有 4 个手性中心，且两端不同：2⁴ = 16 种己醛糖，即 8 对对映体。',
      en: 'Tartaric acid: n = 2, so N ≤ 2² = 4. Because (2R,3S) and (2S,3R) coincide, there are only 4 − 1 = 3. A sugar such as glucose has 4 stereocentres in its open form and two different ends: 2⁴ = 16 aldohexoses, that is 8 pairs of enantiomers.'
    },
    deeper: {
      de: 'Das Gleichheitszeichen gilt, wenn keine zwei Kombinationen dasselbe Molekül ergeben. Bei Verbindungen mit zwei verschiedenen Enden, etwa der Aminosäure Threonin, ist das so: (2S,3R) und (2R,3S) sind dort echte Enantiomere. Eine meso-Form braucht eine passende innere Symmetrie. Zwei Diastereomere, die sich an genau einem von mehreren Zentren unterscheiden, heißen Epimere.',
      zh: '当没有任何两种组合给出同一个分子时，等号成立。两端不同的化合物，例如氨基酸苏氨酸，就是这样：它的 (2S,3R) 和 (2R,3S) 是真正的对映体。要有内消旋体，分子必须具备相应的内部对称性。在多个中心中恰好只有一个不同的两个非对映体叫作差向异构体。',
      en: 'The equals sign holds when no two combinations give the same molecule. This is so for compounds with two different ends, such as the amino acid threonine: there (2S,3R) and (2R,3S) are true enantiomers. A meso form needs a suitable internal symmetry. Two diastereomers that differ at exactly one of several centres are called epimers.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die meso-Form ist ein Gemisch aus gleich viel Links- und Rechtsform.“', zh: '“内消旋体是左旋和右旋两种形式的等量混合物。”', en: '"The meso form is a mixture of equal amounts of the left and right forms."' },
      fix: {
        de: 'Sie ist ein einziger Stoff aus lauter gleichen Molekülen. Das 1 : 1-Gemisch heißt Racemat. Beide drehen nicht, aber aus verschiedenen Gründen.',
        zh: '它是由相同分子组成的单一物质。1 : 1 的混合物叫外消旋体。两者都不旋光，但原因不同。',
        en: 'It is a single substance made of identical molecules. The 1 : 1 mixture is called a racemate. Neither rotates light, but for different reasons.'
      }
    },
    {
      claim: { de: '„Zwei Stereozentren – also ist das Molekül chiral.“', zh: '“有两个手性中心——所以分子一定有手性。”', en: '"Two stereocentres – so the molecule is chiral."' },
      fix: {
        de: 'Entscheidend ist, ob sich das ganze Molekül mit seinem Spiegelbild decken lässt. Die meso-Weinsäure kann das.',
        zh: '决定性的是整个分子能否与它的镜像重合。内消旋酒石酸就能。',
        en: 'What counts is whether the whole molecule can be superimposed on its mirror image. meso-tartaric acid can.'
      }
    },
    {
      claim: { de: '„Diastereomere unterscheiden sich wie Enantiomere nur in der Drehrichtung.“', zh: '“非对映体和对映体一样，只是旋光方向不同。”', en: '"Like enantiomers, diastereomers differ only in the direction of rotation."' },
      fix: {
        de: 'Sie sind verschiedene Stoffe mit eigener Schmelztemperatur, Löslichkeit und eigenem Drehwert. Darum lassen sie sich oft durch Umkristallisieren oder Chromatografie trennen.',
        zh: '它们是不同的物质，各有自己的熔点、溶解度和旋光数值。因此常常可以用重结晶或色谱法分离。',
        en: 'They are different substances with their own melting point, solubility and rotation value. So they can often be separated by recrystallisation or chromatography.'
      }
    }
  ],
  life: {
    de: `**Im Wein** kann sich am Flaschenboden oder Korken **Weinstein** absetzen: Kristalle eines Salzes der natürlichen L-(+)-Weinsäure (Kaliumhydrogentartrat).

**Louis Pasteur** fand 1848 in einem Salz der Traubensäure zwei Sorten spiegelbildlicher Kristalle. Er sortierte sie mit der Pinzette, und ihre Lösungen drehten das Licht in entgegengesetzte Richtungen.

**Trennen mit Diastereomeren:** Setzt man ein racemisches Säuregemisch mit **einem** Enantiomer einer chiralen Base um, entstehen zwei diastereomere Salze. Weil sie verschieden löslich sein können, lässt sich oft eines zuerst auskristallisieren. So gewinnt auch die Industrie manche Wirkstoffe.

**Zucker:** Glucose und Galactose unterscheiden sich nur an C4. Sie sind Diastereomere und werden im Körper von verschiedenen Enzymen erkannt. Ein kleiner Unterschied an einem einzigen Zentrum macht also schon einen anderen Zucker.

Wie man die Drehwerte misst, zeigt die nächste Lektion **Optische Aktivität: das Polarimeter**.`,
    zh: `**葡萄酒中**，瓶底或软木塞上有时会析出**酒石**：天然 L-(+)-酒石酸的一种盐（酒石酸氢钾）的晶体。

**路易·巴斯德**于 1848 年在葡萄酸的一种盐里发现两种互为镜像的晶体。他用镊子把它们分开，两者的溶液使光向相反方向旋转。

**借非对映体来分离：** 让外消旋的酸与某种手性碱的**一种**对映体反应，会生成两种非对映的盐。由于它们的溶解度可能不同，常常能让其中一种先结晶出来。工业上也用这种方法制取一些药物成分。

**糖：** 葡萄糖和半乳糖只在 C4 上不同。它们是非对映体，在体内由不同的酶识别。可见仅仅一个中心上的小差别，就已经是另一种糖了。

旋光数值怎样测量，下一课**旋光性：旋光仪**会告诉你。`,
    en: `**In wine**, **tartar** may settle at the bottom of the bottle or on the cork: crystals of a salt of natural L-(+)-tartaric acid (potassium hydrogen tartrate).

**Louis Pasteur** found two kinds of mirror-image crystals in a salt of racemic acid in 1848. He sorted them with tweezers, and their solutions turned light in opposite directions.

**Separating with diastereomers:** if a racemic acid mixture is reacted with **one** enantiomer of a chiral base, two diastereomeric salts form. Because they may differ in solubility, one can often be crystallised out first. Industry also obtains some drug substances this way.

**Sugars:** glucose and galactose differ only at C4. They are diastereomers and are recognised by different enzymes in the body. So a small difference at a single centre already makes a different sugar.

How the rotation values are measured is shown in the next lesson **Optical activity: the polarimeter**.`
  },
  quiz: [
    {
      q: { de: 'Das Dibrombutan CH₃–CHBr–CHBr–CH₃ hat zwei Stereozentren mit je den gleichen Gruppen. Wie viele Stereoisomere gibt es?', zh: '二溴丁烷 CH₃–CHBr–CHBr–CH₃ 有两个手性中心，两者带有相同的基团。有几种立体异构体？', en: 'The dibromobutane CH₃–CHBr–CHBr–CH₃ has two stereocentres with the same groups each. How many stereoisomers are there?' },
      options: [
        { de: '3: ein Enantiomerenpaar und eine meso-Form', zh: '3 种：一对对映体和一个内消旋体', en: '3: a pair of enantiomers and a meso form' },
        { de: '4: zwei Enantiomerenpaare', zh: '4 种：两对对映体', en: '4: two pairs of enantiomers' },
        { de: '2: nur ein Enantiomerenpaar', zh: '2 种：只有一对对映体', en: '2: only a pair of enantiomers' }
      ],
      answer: 0,
      explain: { de: 'Wie bei der Weinsäure sind (R,S) und (S,R) dasselbe Molekül. Dazu kommen (R,R) und (S,S).', zh: '和酒石酸一样，(R,S) 与 (S,R) 是同一个分子。再加上 (R,R) 和 (S,S)。', en: 'As with tartaric acid, (R,S) and (S,R) are the same molecule. In addition there are (R,R) and (S,S).' }
    },
    {
      q: { de: 'Zwei Weinsäureproben drehen beide nicht. Die eine ist meso-Weinsäure, die andere das Racemat. Was gilt?', zh: '两份酒石酸样品都不旋光。一份是内消旋酒石酸，另一份是外消旋体。下列哪项正确？', en: 'Two tartaric acid samples both show no rotation. One is meso-tartaric acid, the other the racemate. Which is true?' },
      options: [
        { de: 'Nur das Racemat lässt sich in zwei optisch aktive Stoffe trennen.', zh: '只有外消旋体能分成两种有旋光性的物质。', en: 'Only the racemate can be separated into two optically active substances.' },
        { de: 'Beide enthalten dieselben Moleküle.', zh: '两者含有相同的分子。', en: 'Both contain the same molecules.' },
        { de: 'Nur die meso-Form lässt sich in zwei optisch aktive Stoffe trennen.', zh: '只有内消旋体能分成两种有旋光性的物质。', en: 'Only the meso form can be separated into two optically active substances.' }
      ],
      answer: 0,
      explain: { de: 'Das Racemat besteht aus (R,R)- und (S,S)-Molekülen. Die meso-Form besteht nur aus achiralen (R,S)-Molekülen.', zh: '外消旋体由 (R,R) 和 (S,S) 两种分子组成。内消旋体只由非手性的 (R,S) 分子组成。', en: 'The racemate consists of (R,R) and (S,S) molecules. The meso form consists only of achiral (R,S) molecules.' }
    },
    {
      q: { de: 'Ein Molekül mit drei Stereozentren hat keine innere Symmetrie. In welcher Beziehung stehen (R,R,R) und (R,R,S)?', zh: '一个有三个手性中心的分子没有内部对称性。(R,R,R) 与 (R,R,S) 是什么关系？', en: 'A molecule with three stereocentres has no internal symmetry. How are (R,R,R) and (R,R,S) related?' },
      options: [
        { de: 'Diastereomere', zh: '非对映体', en: 'diastereomers' },
        { de: 'Enantiomere', zh: '对映体', en: 'enantiomers' },
        { de: 'dasselbe Molekül', zh: '同一个分子', en: 'the same molecule' }
      ],
      answer: 0,
      explain: { de: 'Das Spiegelbild von (R,R,R) ist (S,S,S). (R,R,S) ist nur an einem Zentrum umgekehrt, also ein Diastereomer (ein Epimer).', zh: '(R,R,R) 的镜像是 (S,S,S)。(R,R,S) 只反转了一个中心，所以是非对映体（差向异构体）。', en: 'The mirror image of (R,R,R) is (S,S,S). (R,R,S) is reversed at only one centre, so it is a diastereomer (an epimer).' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 2 * 2, note: 'combinations of two centres' },
    { v: 3, calc: () => 2 ** 2 - 1, note: 'distinct tartaric acids' },
    { v: 12, calc: () => 12, note: 'specific rotation shown by the sim' },
    { v: 16, calc: () => 2 ** 4, note: 'aldohexoses' },
    { v: 8, calc: () => 2 ** 4 / 2, note: 'enantiomer pairs' }
  ]
});
