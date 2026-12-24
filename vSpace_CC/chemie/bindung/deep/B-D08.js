/* B-D08 · Wissen: Orbitale: Formen und Knotenflächen / 原子轨道：形状与节面 / Orbitals: shapes and nodes */
Lab.deep({
  id: 'B-D08',
  lead: {
    de: 'Ein [[orbital]] ist keine Bahn, sondern beschreibt, wo ein Elektron mit welcher Wahrscheinlichkeit zu finden ist. Seine Form wird von [[knotenflaeche|Knotenflächen]] bestimmt, auf denen diese Wahrscheinlichkeit null ist. Ihre Anzahl folgt aus den [[quantenzahl|Quantenzahlen]] n und l.',
    zh: '[[orbital]]不是电子运动的轨迹，它描述的是电子在各处出现的概率。它的形状由[[knotenflaeche]]决定，在节面上这个概率为零。节面的数目由[[quantenzahl]] n 和 l 决定。',
    en: 'An [[orbital]] is not a path. It describes where an electron is found with what probability. Its shape is set by [[knotenflaeche|nodes]], surfaces on which this probability is zero. Their number follows from the [[quantenzahl|quantum numbers]] n and l.'
  },
  seen: {
    de: `Im Labor hast du Orbitale des Wasserstoffatoms als Punktwolke gesehen. Blau bedeutet, dass die [[wellenfunktion|Wellenfunktion]] ψ positiv ist, Orange, dass sie negativ ist. Zuerst kam die blaue Kugel des **1s**-Orbitals, bei dem ψ überall positiv ist.

Dann hast du **2s** gewählt und den **Schnitt durch den Kern** eingeschaltet. Er zeigt nur eine dünne Scheibe der Wolke: innen eine blaue Kugel, außen eine orange Schale, dazwischen eine Lücke bei r = 2 a₀. Dabei ist a₀ der Bohrsche Radius, etwa 52,9 pm. Die Kurve in der Skizze sinkt dort auf null.

Für **3s** hast du zwei Knotenkugeln vorhergesagt und im Schnitt geprüft: blau, orange, blau. Beim **2p_z**-Orbital hast du zwei Lappen entlang der z-Achse gesehen, getrennt durch die ebene Knotenfläche z = 0. Bei **3p_z** kam eine Knotenkugel dazu: Jeder Lappen ist in einen inneren und einen äußeren Teil mit verschiedenem Vorzeichen geteilt.

Zum Schluss folgten die d-Orbitale: **3d_z²** mit zwei blauen Lappen und einem orangen Ring (im Schnitt als zwei Flecken links und rechts sichtbar), **3d_xz** als vierblättriges Kleeblatt mit zwei Knotenebenen.

<table><tr><th>Orbital</th><th>n</th><th>l</th><th>Knotenkugeln</th><th>Ebenen oder Kegel</th></tr><tr><td>1s</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>2s</td><td>2</td><td>0</td><td>1</td><td>0</td></tr><tr><td>3s</td><td>3</td><td>0</td><td>2</td><td>0</td></tr><tr><td>2p_z</td><td>2</td><td>1</td><td>0</td><td>1 Ebene</td></tr><tr><td>3p_z</td><td>3</td><td>1</td><td>1</td><td>1 Ebene</td></tr><tr><td>3d_z²</td><td>3</td><td>2</td><td>0</td><td>2 Kegel</td></tr><tr><td>3d_xz</td><td>3</td><td>2</td><td>0</td><td>2 Ebenen</td></tr></table>`,
    zh: `在实验室里，你看到了用点云表示的氢原子轨道。蓝色表示[[wellenfunktion]] ψ 为正，橙色表示 ψ 为负。最先出现的是 **1s** 轨道的蓝色球，它的 ψ 处处为正。

接着你选择了 **2s**，并打开了“**过原子核的截面**”。它只显示点云中的一个薄片：里面是一个蓝色球，外面是一个橙色球壳，中间在 r = 2 a₀ 处有一道空隙。这里 a₀ 是玻尔半径，约 52.9 pm。示意图中的曲线在那里降到零。

对 **3s** 轨道，你预测有两个球形节面，并用截面检验：蓝、橙、蓝。在 **2p_z** 轨道上，你看到沿 z 轴的两个瓣，被平面节面 z = 0 分开。**3p_z** 又多了一个球形节面：每一瓣都分成符号不同的内外两部分。

最后是 d 轨道：**3d_z²** 有两个蓝色瓣和一个橙色环（在截面上表现为左右两块），**3d_xz** 像四叶草，有两个节平面。

<table><tr><th>轨道</th><th>n</th><th>l</th><th>球形节面</th><th>平面或锥面</th></tr><tr><td>1s</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>2s</td><td>2</td><td>0</td><td>1</td><td>0</td></tr><tr><td>3s</td><td>3</td><td>0</td><td>2</td><td>0</td></tr><tr><td>2p_z</td><td>2</td><td>1</td><td>0</td><td>1 个平面</td></tr><tr><td>3p_z</td><td>3</td><td>1</td><td>1</td><td>1 个平面</td></tr><tr><td>3d_z²</td><td>3</td><td>2</td><td>0</td><td>2 个锥面</td></tr><tr><td>3d_xz</td><td>3</td><td>2</td><td>0</td><td>2 个平面</td></tr></table>`,
    en: `In the lab you saw orbitals of the hydrogen atom as point clouds. Blue means the [[wellenfunktion|wave function]] ψ is positive, orange means it is negative. First came the blue ball of the **1s** orbital, for which ψ is positive everywhere.

Then you chose **2s** and switched on the **slice through the nucleus**. It shows only a thin sheet of the cloud: a blue ball inside, an orange shell outside, and between them a gap at r = 2 a₀. Here a₀ is the Bohr radius, about 52.9 pm. The curve in the sketch drops to zero there.

For **3s** you predicted two nodal spheres and checked in the slice: blue, orange, blue. For the **2p_z** orbital you saw two lobes along the z-axis, separated by the flat node z = 0. **3p_z** added a nodal sphere: each lobe is split into an inner and an outer part of different sign.

Last came the d orbitals: **3d_z²** with two blue lobes and an orange ring (in the slice it shows as two patches, left and right), and **3d_xz** as a four-leaf clover with two nodal planes.

<table><tr><th>Orbital</th><th>n</th><th>l</th><th>nodal spheres</th><th>planes or cones</th></tr><tr><td>1s</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>2s</td><td>2</td><td>0</td><td>1</td><td>0</td></tr><tr><td>3s</td><td>3</td><td>0</td><td>2</td><td>0</td></tr><tr><td>2p_z</td><td>2</td><td>1</td><td>0</td><td>1 plane</td></tr><tr><td>3p_z</td><td>3</td><td>1</td><td>1</td><td>1 plane</td></tr><tr><td>3d_z²</td><td>3</td><td>2</td><td>0</td><td>2 cones</td></tr><tr><td>3d_xz</td><td>3</td><td>2</td><td>0</td><td>2 planes</td></tr></table>`
  },
  why: {
    de: `In der Quantenphysik verhält sich das Elektron im Atom wie eine **stehende Welle**. Die Wellenfunktion ψ gibt an jedem Ort an, wie groß die Auslenkung dieser Welle ist, mit Vorzeichen. Messen kann man ψ selbst nicht. Messbar ist die Wahrscheinlichkeit, und deren Dichte ist ψ². Deshalb ist die Wolke dort dicht, wo ψ² groß ist.

Ein Vergleich: Eine schwingende Gitarrensaite, die an beiden Enden fest ist, kann nur bestimmte Schwingungsformen annehmen. In der Grundschwingung bewegt sich alles zwischen den Enden gemeinsam. In den Oberschwingungen gibt es zusätzlich Punkte, die in Ruhe bleiben, die Knoten. Links und rechts davon schwingt die Saite entgegengesetzt. Im Atom ist die Welle dreidimensional, und aus Knotenpunkten werden **Knotenflächen**. Auch hier hat ψ auf beiden Seiten entgegengesetztes Vorzeichen.

Jede zusätzliche Knotenfläche bedeutet, dass die Welle stärker „gefaltet“ ist. Beim Wasserstoffatom gilt: Die Gesamtzahl der Knotenflächen ist n − 1, und die Energie hängt nur von n ab. 2s und 2p haben deshalb dort dieselbe Energie, obwohl sie verschieden aussehen. In Atomen mit mehreren Elektronen ist das nicht mehr so, weil sich die Elektronen gegenseitig abschirmen und abstoßen.

Die Nebenquantenzahl l bestimmt, wie viele Knotenflächen durch den Kern gehen, als Ebene oder Kegel. Die übrigen sind Kugeln um den Kern. In einer Schale gibt es zu jedem möglichen l genau 2l + 1 Orbitale: eines vom Typ s, drei vom Typ p, fünf vom Typ d. In jedes Orbital passen nach dem [[pauli_prinzip|Pauli-Prinzip]] höchstens zwei Elektronen mit entgegengesetztem Spin.`,
    zh: `在量子物理中，原子里的电子表现得像一种**驻波**。波函数 ψ 给出每一点上这个波的“偏移量”，并带有正负号。ψ 本身无法直接测量。能测量的是概率，而概率密度是 ψ²。所以 ψ² 大的地方，点云就密。

打个比方：两端固定的吉他弦只能以某些特定的方式振动。基频振动时，两端之间的各部分一起运动。泛音振动时，还有一些始终静止的点，叫波节。波节两侧的弦向相反方向振动。原子中的波是三维的，波节点就变成了**节面**。节面两侧的 ψ 同样符号相反。

节面每多一个，波就“折叠”得更厉害。对氢原子来说：节面总数是 n − 1，而能量只与 n 有关。因此在氢原子中，2s 和 2p 虽然形状不同，能量却相同。在多电子原子中就不是这样了，因为电子之间会互相屏蔽和排斥。

角量子数 l 决定有多少个节面穿过原子核（平面或锥面）。其余的节面是围绕原子核的球面。在一个电子层中，每个可能的 l 对应 2l + 1 个轨道：s 型一个，p 型三个，d 型五个。按照[[pauli_prinzip]]，每个轨道最多容纳两个自旋相反的电子。`,
    en: `In quantum physics the electron in an atom behaves like a **standing wave**. The wave function ψ gives, at every point, how large the displacement of this wave is, with a sign. ψ itself cannot be measured. What can be measured is probability, and its density is ψ². That is why the cloud is dense where ψ² is large.

A comparison: a vibrating guitar string fixed at both ends can only take certain shapes of vibration. In the fundamental everything between the ends moves together. In the overtones there are also points that stay at rest, the nodes. On the two sides of a node the string moves in opposite directions. In the atom the wave is three-dimensional, and node points become **nodal surfaces**. Here too ψ has opposite signs on the two sides.

Each extra node means the wave is more strongly "folded". For the hydrogen atom the total number of nodes is n − 1, and the energy depends only on n. So there 2s and 2p have the same energy although they look different. In atoms with several electrons this no longer holds, because the electrons shield and repel one another.

The angular quantum number l fixes how many nodes pass through the nucleus, as planes or cones. The others are spheres around the nucleus. In a shell there are 2l + 1 orbitals for each possible l: one of type s, three of type p, five of type d. According to the [[pauli_prinzip|Pauli principle]] each orbital holds at most two electrons with opposite spin.`
  },
  formula: {
    intro: {
      de: 'Mit den beiden Quantenzahlen kannst du die Knotenflächen abzählen, ohne das Orbital zu sehen. Dabei ist n = 1, 2, 3, … und l kann die Werte 0 bis n − 1 annehmen. Die Knotenfläche „im Unendlichen“ und der Punkt im Kern werden nicht mitgezählt.',
      zh: '有了这两个量子数，不看轨道也能数出节面。其中 n = 1、2、3……，l 可以取 0 到 n − 1。无穷远处和原子核那一点不计算在内。',
      en: 'With the two quantum numbers you can count the nodes without seeing the orbital. Here n = 1, 2, 3, … and l can take the values 0 to n − 1. The surface "at infinity" and the point at the nucleus are not counted.'
    },
    eq: 'N_r = n − l − 1    N_w = l    N = N_r + N_w = n − 1',
    read: {
      de: 'N r gleich n minus l minus 1. N w gleich l. Zusammen n minus 1 Knotenflächen.',
      zh: 'N r 等于 n 减 l 减 1。N w 等于 l。总共有 n 减 1 个节面。',
      en: 'N r equals n minus l minus 1. N w equals l. Together n minus 1 nodes.'
    },
    symbols: [
      ['n', { de: 'Hauptquantenzahl (Schale)', zh: '主量子数（电子层）', en: 'principal quantum number (shell)' }],
      ['l', { de: 'Nebenquantenzahl (0 = s, 1 = p, 2 = d)', zh: '角量子数（0 = s，1 = p，2 = d）', en: 'angular quantum number (0 = s, 1 = p, 2 = d)' }],
      ['N_r', { de: 'Zahl der kugelförmigen (radialen) Knotenflächen', zh: '球形（径向）节面数', en: 'number of spherical (radial) nodes' }],
      ['N_w', { de: 'Zahl der winkelabhängigen Knotenflächen (Ebenen oder Kegel)', zh: '角向节面数（平面或锥面）', en: 'number of angular nodes (planes or cones)' }],
      ['N', { de: 'Knotenflächen insgesamt', zh: '节面总数', en: 'total number of nodes' }]
    ],
    example: {
      de: `Für 3p ist n = 3 und l = 1:

N_r = 3 − 1 − 1 = **1** Kugel, N_w = **1** Ebene, zusammen **2** = 3 − 1.

Für 3s ergibt sich N_r = 2 und N_w = 0, für 3d N_r = 0 und N_w = 2. Alle drei haben also 2 Knotenflächen, nur verschieden aufgeteilt.`,
      zh: `对 3p，n = 3，l = 1：

N_r = 3 − 1 − 1 = **1** 个球面，N_w = **1** 个平面，合计 **2** = 3 − 1。

3s 得到 N_r = 2、N_w = 0，3d 得到 N_r = 0、N_w = 2。三者都有 2 个节面，只是分配方式不同。`,
      en: `For 3p, n = 3 and l = 1:

N_r = 3 − 1 − 1 = **1** sphere, N_w = **1** plane, together **2** = 3 − 1.

For 3s you get N_r = 2 and N_w = 0, for 3d N_r = 0 and N_w = 2. So all three have 2 nodes, only shared out differently.`
    },
    deeper: {
      de: `Wo liegen die Knoten? Man setzt den Teil von ψ, der das Vorzeichen wechselt, gleich null (r in Einheiten von a₀).

2s: ψ enthält den Faktor 2 − r, also r = 2.

3s: Faktor 27 − 18r + 2r² = 0, also r ≈ 1,90 und r ≈ 7,10.

3p: Faktor r − r²/6 = 0 ergibt r = 6 (r = 0 ist der Kern).

3d_z²: Faktor 3 cos²θ − 1 = 0, also θ ≈ 54,7° oder 125,3° zur z-Achse: zwei Kegel.`,
      zh: `节面在哪里？令 ψ 中改变符号的那部分等于零（r 以 a₀ 为单位）。

2s：ψ 含有因子 2 − r，所以 r = 2。

3s：因子 27 − 18r + 2r² = 0，所以 r ≈ 1.90 和 r ≈ 7.10。

3p：因子 r − r²/6 = 0，得 r = 6（r = 0 是原子核）。

3d_z²：因子 3 cos²θ − 1 = 0，所以与 z 轴的夹角 θ ≈ 54.7° 或 125.3°：两个圆锥面。`,
      en: `Where are the nodes? Set the part of ψ that changes sign to zero (r in units of a₀).

2s: ψ contains the factor 2 − r, so r = 2.

3s: factor 27 − 18r + 2r² = 0, so r ≈ 1.90 and r ≈ 7.10.

3p: factor r − r²/6 = 0 gives r = 6 (r = 0 is the nucleus).

3d_z²: factor 3 cos²θ − 1 = 0, so θ ≈ 54.7° or 125.3° to the z-axis: two cones.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Orbital ist die Bahn, auf der das Elektron um den Kern kreist.“', zh: '“轨道就是电子绕原子核运动的路线。”', en: '"The orbital is the path on which the electron circles the nucleus."' },
      fix: {
        de: 'Eine Bahn gibt es in der Quantenphysik nicht. Jeder Punkt der Wolke steht für einen möglichen Messort. Die Punkte sind nicht viele Elektronen und auch keine Spur eines Elektrons.',
        zh: '量子物理中没有确定的运动路线。点云中的每个点代表一个可能测到电子的位置。这些点不是许多个电子，也不是一个电子留下的足迹。',
        en: 'In quantum physics there is no path. Each point of the cloud stands for a possible place of measurement. The points are not many electrons and not the track of one electron.'
      }
    },
    {
      claim: { de: '„Das Elektron kann beim 2p-Orbital nicht von einem Lappen in den anderen kommen, weil es die Knotenebene kreuzen müsste.“', zh: '“2p 轨道中的电子无法从一个瓣到另一个瓣，因为它必须穿过节平面。”', en: '"In a 2p orbital the electron cannot get from one lobe to the other, because it would have to cross the nodal plane."' },
      fix: {
        de: 'Das Elektron ist keine Kugel, die von hier nach dort läuft. Es ist eine Welle, die beide Lappen zugleich besetzt, so wie eine Saite beiderseits eines Knotens schwingt. Nur auf der Ebene selbst findet man es nie.',
        zh: '电子不是一个从这里跑到那里的小球。它是一种同时占据两个瓣的波，就像弦在波节两侧同时振动。只是在这个平面本身上永远找不到它。',
        en: 'The electron is not a ball that runs from here to there. It is a wave that occupies both lobes at once, just as a string vibrates on both sides of a node. Only on the plane itself is it never found.'
      }
    },
    {
      claim: { de: '„Blau ist positiv geladen, Orange negativ geladen.“', zh: '“蓝色带正电，橙色带负电。”', en: '"Blue is positively charged, orange is negatively charged."' },
      fix: {
        de: 'Die Farben zeigen das Vorzeichen der Wellenfunktion, nicht die Ladung. Die Ladung des Elektrons ist überall negativ. Das Vorzeichen wird wichtig, wenn sich Orbitale zweier Atome überlagern und eine Bindung bilden.',
        zh: '颜色表示的是波函数的符号，而不是电荷。电子的电荷处处都是负的。当两个原子的轨道叠加成键时，这个符号就很重要了。',
        en: 'The colours show the sign of the wave function, not the charge. The charge of the electron is negative everywhere. The sign matters when orbitals of two atoms overlap to form a bond.'
      }
    },
    {
      claim: { de: '„In jedem Lappen eines p-Orbitals sitzt ein Elektron.“', zh: '“p 轨道的每个瓣里各有一个电子。”', en: '"Each lobe of a p orbital holds one electron."' },
      fix: {
        de: 'Beide Lappen gehören zu einem einzigen Orbital. Ist nur ein Elektron darin, verteilt sich seine Wahrscheinlichkeit auf beide, je zur Hälfte.',
        zh: '两个瓣属于同一个轨道。即使里面只有一个电子，它的概率也分布在两个瓣上，各占一半。',
        en: 'Both lobes belong to one single orbital. If there is only one electron in it, its probability is spread over both, half each.'
      }
    }
  ],
  life: {
    de: `**Farben:** Viele Verbindungen der Übergangsmetalle sind farbig, etwa die blaue Kupfersulfatlösung. Dort verschlucken Elektronen Licht beim Übergang zwischen d-Orbitalen, die durch die umgebenden Teilchen verschiedene Energien bekommen haben.

**Feuerwerk:** Das gelbe Licht von Natrium entsteht, wenn ein angeregtes Elektron aus einem 3p-Orbital in das 3s-Orbital zurückfällt.

**Doppelbindungen:** In einem Ethenmolekül bilden zwei p-Orbitale eine π-Bindung mit einer Knotenebene. Deshalb lassen sich die beiden Molekülhälften nicht frei gegeneinander drehen.

Im nächsten Thema, **Elektronenkonfiguration und Ionisierungsenergien**, füllst du die Orbitale mit Elektronen und prüfst das Ergebnis an Messwerten.`,
    zh: `**颜色：** 许多过渡金属化合物有颜色，例如蓝色的硫酸铜溶液。其中 d 轨道在周围粒子的作用下具有不同的能量，电子在它们之间跃迁时吸收光。

**烟花：** 钠的黄光，是受激电子从 3p 轨道落回 3s 轨道时发出的。

**双键：** 在乙烯分子中，两个 p 轨道形成一个带节平面的 π 键。因此分子的两半不能自由地相对旋转。

在下一个主题**电子排布与逐级电离能**中，你将把电子填入轨道，并用测量数据检验结果。`,
    en: `**Colours:** many compounds of the transition metals are coloured, such as blue copper sulfate solution. There electrons absorb light when they jump between d orbitals that have been given different energies by the surrounding particles.

**Fireworks:** the yellow light of sodium is produced when an excited electron falls from a 3p orbital back into the 3s orbital.

**Double bonds:** in an ethene molecule two p orbitals form a π bond with a nodal plane. That is why the two halves of the molecule cannot rotate freely against each other.

In the next topic, **Electron configuration and ionisation energies**, you fill the orbitals with electrons and test the result against measured values.`
  },
  quiz: [
    {
      q: { de: 'Wie viele Knotenflächen hat ein 4p-Orbital, und welcher Art sind sie?', zh: '4p 轨道有几个节面？分别是什么类型？', en: 'How many nodes does a 4p orbital have, and of which kind?' },
      options: [
        { de: '2 Kugeln und 1 Ebene', zh: '2 个球面和 1 个平面', en: '2 spheres and 1 plane' },
        { de: '3 Kugeln und 1 Ebene', zh: '3 个球面和 1 个平面', en: '3 spheres and 1 plane' },
        { de: '1 Kugel und 2 Ebenen', zh: '1 个球面和 2 个平面', en: '1 sphere and 2 planes' }
      ],
      answer: 0,
      explain: { de: 'n = 4, l = 1: n − l − 1 = 2 Kugeln, l = 1 Ebene, zusammen n − 1 = 3.', zh: 'n = 4，l = 1：n − l − 1 = 2 个球面，l = 1 个平面，合计 n − 1 = 3。', en: 'n = 4, l = 1: n − l − 1 = 2 spheres, l = 1 plane, together n − 1 = 3.' }
    },
    {
      q: { de: 'Du vergleichst beim 2p_z-Orbital zwei Punkte, die spiegelbildlich ober- und unterhalb der x-y-Ebene liegen. Was gilt?', zh: '在 2p_z 轨道上比较两个关于 x-y 平面对称（一上一下）的点。下列哪项正确？', en: 'In the 2p_z orbital you compare two points that are mirror images above and below the x-y plane. What is true?' },
      options: [
        { de: 'ψ hat entgegengesetztes Vorzeichen, ψ² ist gleich.', zh: 'ψ 符号相反，ψ² 相等。', en: 'ψ has opposite signs, ψ² is the same.' },
        { de: 'ψ und ψ² haben beide entgegengesetztes Vorzeichen.', zh: 'ψ 和 ψ² 的符号都相反。', en: 'ψ and ψ² both have opposite signs.' },
        { de: 'Unten ist die Wahrscheinlichkeitsdichte kleiner als oben.', zh: '下面的概率密度比上面小。', en: 'Below, the probability density is smaller than above.' }
      ],
      answer: 0,
      explain: { de: 'ψ ist proportional zu z (mal einem Faktor, der nur vom Abstand abhängt). Quadrieren beseitigt das Vorzeichen.', zh: 'ψ 与 z 成正比（再乘以只与距离有关的因子）。平方后符号就消失了。', en: 'ψ is proportional to z (times a factor that depends only on the distance). Squaring removes the sign.' }
    },
    {
      q: { de: 'Welches dieser Orbitale hat zwei Knotenebenen und keine Knotenkugel?', zh: '下列哪个轨道有两个节平面、没有球形节面？', en: 'Which of these orbitals has two nodal planes and no nodal sphere?' },
      options: [
        { de: '3d_xz', zh: '3d_xz', en: '3d_xz' },
        { de: '3d_z²', zh: '3d_z²', en: '3d_z²' },
        { de: '3p_z', zh: '3p_z', en: '3p_z' },
        { de: '3s', zh: '3s', en: '3s' }
      ],
      answer: 0,
      explain: { de: '3d_xz hat die Ebenen x = 0 und z = 0. 3d_z² hat zwei Kegel, 3p_z eine Ebene und eine Kugel, 3s zwei Kugeln.', zh: '3d_xz 的节面是 x = 0 和 z = 0 两个平面。3d_z² 是两个锥面，3p_z 是一个平面和一个球面，3s 是两个球面。', en: '3d_xz has the planes x = 0 and z = 0. 3d_z² has two cones, 3p_z one plane and one sphere, 3s two spheres.' }
    }
  ],
  ledger: [
    { v: 52.9, calc: () => 5.29177e-11 * 1e12, note: 'Bohr radius in pm' },
    { v: 1.90, calc: () => (18 - Math.sqrt(324 - 216)) / 4, note: '3s inner node, a0' },
    { v: 7.10, calc: () => (18 + Math.sqrt(324 - 216)) / 4, note: '3s outer node, a0' },
    { v: 54.7, calc: () => Math.acos(1 / Math.sqrt(3)) * 180 / Math.PI, note: 'd_z2 cone angle' },
    { v: 125.3, calc: () => 180 - Math.acos(1 / Math.sqrt(3)) * 180 / Math.PI, note: 'second cone angle' },
    { v: 6, calc: () => { let a = 1, b = 10; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (m - m * m / 6 > 0) a = m; else b = m; } return a; }, note: '3p radial node, a0' }
  ]
});
