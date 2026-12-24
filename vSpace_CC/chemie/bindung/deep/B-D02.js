/* B-D02 · Wissen: Elementarzellen / 晶胞 / Unit cells */
Lab.deep({
  id: 'B-D02',
  lead: {
    de: 'Ein Kristall entsteht, indem man einen Baustein, die [[elementarzelle]], in alle drei Raumrichtungen immer wieder aneinandersetzt. Wer diese eine Zelle kennt, kennt die **Zahl der Teilchen**, die **Zahl der Nachbarn** und bei Salzen sogar die **Formel** des ganzen Kristalls.',
    zh: '把一个基本单元，即[[elementarzelle]]，沿空间的三个方向不断拼接，就得到晶体。了解了这一个晶胞，就知道了整个晶体的**粒子数**、**相邻粒子数**，对盐来说甚至知道它的**化学式**。',
    en: 'A crystal is made by joining one building block, the [[elementarzelle]], to copies of itself again and again in all three directions of space. If you know this one cell, you know the **number of particles**, the **number of neighbours** and, for salts, even the **formula** of the whole crystal.'
  },
  seen: {
    de: `Zuerst hast du Gitter aus 2 × 2 × 2 Würfeln gesehen und zwischen **kubisch-primitiv**, **kubisch-raumzentriert** und **kubisch-flächenzentriert** gewechselt. Mit der Maus konntest du die Modelle drehen. Die grauen Kugeln sind Metallteilchen, sie berühren sich so wie im echten Kristall.

Dann solltest du vorhersagen, wie viele Teilchen zu einer flächenzentrierten Zelle gehören, und es prüfen: Bei **eine Elementarzelle** wurden die Kugeln an den Würfelflächen abgeschnitten. Mit **Anteile färben** wurden Ecken rot, Kanten orange, Flächen blau und die Mitte grün. Die Tafel **Abzählen** stellte dazu die Rechnung 8 × ⅛ + 6 × ½ auf, das Ergebnis stand noch als Fragezeichen da: Es sind 1 + 3 = 4 Teilchen.

Mit **Nachbarn zeigen** wurde ein Teilchen in der Mitte rot markiert, seine nächsten Nachbarn leuchteten gelb, alle anderen wurden fast durchsichtig. Raumzentriert waren es 8, flächenzentriert 12.

Beim Kochsalz (grün Cl⁻, violett Na⁺) hast du 4 Na⁺ und 4 Cl⁻ pro Zelle gezählt. Beim Caesiumchlorid waren die Nachbarn schon eingeblendet: Um das rot markierte Cl⁻ leuchteten 8 Cs⁺ gelb. Jedes Ion hat dort 8 Gegenionen.

<table><tr><th>Gittertyp</th><th>Teilchen pro Zelle</th><th>[[koordinationszahl]]</th><th>Raumerfüllung</th></tr><tr><td>kubisch-primitiv</td><td>1</td><td>6</td><td>52 %</td></tr><tr><td>kubisch-raumzentriert</td><td>2</td><td>8</td><td>68 %</td></tr><tr><td>kubisch-flächenzentriert</td><td>4</td><td>12</td><td>74 %</td></tr><tr><td>NaCl-Typ</td><td>4 Na⁺ + 4 Cl⁻</td><td>6</td><td>–</td></tr><tr><td>CsCl-Typ</td><td>1 Cs⁺ + 1 Cl⁻</td><td>8</td><td>–</td></tr></table>`,
    zh: `你首先看到由 2 × 2 × 2 个立方体组成的晶格，并在**简单立方**、**体心立方**和**面心立方**之间切换。用鼠标可以转动模型。灰色球是金属粒子，它们的接触方式和真实晶体中一样。

接着你要预测一个面心立方晶胞拥有几个粒子，然后验证：在**一个晶胞**模式下，球在立方体的面处被切开。打开**按位置着色**后，顶点为红色，棱为橙色，面为蓝色，体心为绿色。**计数**面板列出算式 8 × ⅛ + 6 × ½，结果先用问号代替：答案是 1 + 3 = 4 个粒子。

打开**显示相邻粒子**后，中间的一个粒子标成红色，它最近的相邻粒子变成黄色，其余的几乎透明。体心立方有 8 个，面心立方有 12 个。

在食盐中（绿色 Cl⁻，紫色 Na⁺），你数出每个晶胞有 4 个 Na⁺ 和 4 个 Cl⁻。在氯化铯中，相邻粒子一开始就显示出来：红色标记的 Cl⁻ 周围有 8 个黄色的 Cs⁺。那里每个离子都有 8 个异号离子。

<table><tr><th>晶格类型</th><th>每个晶胞的粒子数</th><th>[[koordinationszahl]]</th><th>空间利用率</th></tr><tr><td>简单立方</td><td>1</td><td>6</td><td>52%</td></tr><tr><td>体心立方</td><td>2</td><td>8</td><td>68%</td></tr><tr><td>面心立方</td><td>4</td><td>12</td><td>74%</td></tr><tr><td>NaCl 型</td><td>4 个 Na⁺ + 4 个 Cl⁻</td><td>6</td><td>–</td></tr><tr><td>CsCl 型</td><td>1 个 Cs⁺ + 1 个 Cl⁻</td><td>8</td><td>–</td></tr></table>`,
    en: `First you saw lattices of 2 × 2 × 2 cubes and switched between **simple cubic**, **body-centred cubic** and **face-centred cubic**. You could turn the models with the mouse. The grey spheres are metal particles, and they touch as in the real crystal.

Then you had to predict how many particles belong to a face-centred cell, and check it: with **one unit cell** the spheres were cut off at the faces of the cube. With **Colour the parts** corners turned red, edges orange, faces blue and the centre green. The **Counting** panel set up the sum 8 × ⅛ + 6 × ½ but still showed a question mark as the result: it is 1 + 3 = 4 particles.

With **Show neighbours** one particle in the middle was marked red, its nearest neighbours lit up yellow and all the others became almost transparent. There were 8 in the body-centred and 12 in the face-centred lattice.

In table salt (green Cl⁻, violet Na⁺) you counted 4 Na⁺ and 4 Cl⁻ per cell. In caesium chloride the neighbours were already switched on: 8 Cs⁺ lit up yellow around the red-marked Cl⁻. There each ion has 8 counter-ions.

<table><tr><th>Lattice type</th><th>particles per cell</th><th>[[koordinationszahl]]</th><th>space filling</th></tr><tr><td>simple cubic</td><td>1</td><td>6</td><td>52 %</td></tr><tr><td>body-centred cubic</td><td>2</td><td>8</td><td>68 %</td></tr><tr><td>face-centred cubic</td><td>4</td><td>12</td><td>74 %</td></tr><tr><td>NaCl type</td><td>4 Na⁺ + 4 Cl⁻</td><td>6</td><td>–</td></tr><tr><td>CsCl type</td><td>1 Cs⁺ + 1 Cl⁻</td><td>8</td><td>–</td></tr></table>`
  },
  why: {
    de: `**Warum zählt man nur Bruchteile?** Eine Zelle steht nie allein. Sie grenzt auf allen Seiten an Nachbarzellen, und viele Kugeln liegen auf der Grenze. Stell dir eine geflieste Wand vor, bei der Kreise genau auf den Fugen sitzen: Ein Kreis an einer Kreuzung gehört zu vier Fliesen gleichermaßen. Im Raum stoßen an einer Ecke 8 Würfel zusammen, an einer Kante 4 und an einer Fläche 2. Nur ein Teilchen im Inneren gehört der Zelle ganz. So wird jedes Teilchen im Kristall genau einmal gezählt.

**Warum sind die Gitter unterschiedlich dicht?** Die Kugeln berühren sich auf verschiedenen Linien. Kubisch-primitiv liegen zwei Eckkugeln entlang der Kante aneinander, in der Würfelmitte bleibt ein großes Loch. Raumzentriert füllt eine Kugel diese Mitte, die Berührung läuft entlang der Raumdiagonale. Flächenzentriert berühren sich die Kugeln entlang der Flächendiagonale. So entstehen dicht gepackte Schichten senkrecht zur Raumdiagonale, die jeweils in den Mulden der nächsten liegen: die kubisch dichteste Packung. Dichter lassen sich gleich große Kugeln nicht stapeln.

**Warum haben Salze eigene Strukturen?** In einem [[ionengitter]] ziehen sich entgegengesetzte Ladungen an, gleiche stoßen sich ab. Günstig ist es, wenn ein [[ion|Ion]] möglichst viele Gegenionen berührt, ohne dass die gleich geladenen aneinanderstoßen. Entscheidend ist das [[radienverhaeltnis]] von Kation zu Anion. Im Modell harter Kugeln braucht die Koordinationszahl 8 ein Verhältnis von mindestens 0,73, die Koordinationszahl 6 mindestens 0,41. Na⁺ und Cl⁻ ergeben 0,56: Das reicht für 6, aber nicht für 8. Cs⁺ und Cl⁻ ergeben 0,92: Hier passen 8.

**Was bedeutet die Koordinationszahl?** Sie gibt an, wie viele nächste Nachbarn ein Teilchen im ganzen Kristall hat, auch die in den angrenzenden Zellen. Deshalb zeigt das Labor die Nachbarn im großen Gitter und nicht in einer einzelnen Zelle. Bei Metallen gilt: Je mehr Nachbarn, desto dichter sind in unseren drei Gittern die Kugeln gepackt.

**Modell und Wirklichkeit:** Ionen und Atome sind keine harten Kugeln mit scharfem Rand, und in Wirklichkeit schwingen sie um ihre Plätze. Die Radienregel ist deshalb nur eine Faustregel, es gibt Ausnahmen.`,
    zh: `**为什么只按几分之几计数？** 晶胞从来不是单独存在的。它的四面八方都挨着相邻晶胞，许多球正好位于分界处。想象一面贴瓷砖的墙，有些圆点恰好画在砖缝上：位于十字交叉处的圆点，由四块砖平分。在空间里，一个顶点处有 8 个立方体相接，一条棱处有 4 个，一个面处有 2 个。只有内部的粒子完全属于本晶胞。这样，晶体中的每个粒子恰好被数一次。

**为什么各种晶格的紧密程度不同？** 球沿不同的方向接触。简单立方中，两个顶点球沿棱相接，立方体中心留下一个大空洞。体心立方用一个球填住中心，接触沿体对角线。面心立方沿面对角线接触。这样就形成垂直于体对角线的密排层，每一层都嵌在相邻层的凹坑里：这就是立方最密堆积。等大的球不可能堆得更紧密了。

**为什么盐有自己的结构？** 在[[ionengitter]]中，异号电荷相吸，同号电荷相斥。一个[[ion|离子]]接触尽可能多的异号离子、而同号离子又不互相挤碰时最有利。关键是阳离子与阴离子的[[radienverhaeltnis]]。按硬球模型，配位数 8 要求半径比至少为 0.73，配位数 6 至少为 0.41。Na⁺ 与 Cl⁻ 之比为 0.56：够 6 配位，不够 8 配位。Cs⁺ 与 Cl⁻ 之比为 0.92：可以容纳 8 个。

**配位数表示什么？** 它是一个粒子在整个晶体中最近相邻粒子的个数，包括相邻晶胞里的那些。所以实验室在大晶格中显示相邻粒子，而不是在单个晶胞中。在这三种金属晶格里，相邻粒子越多，球堆得越紧密。

**模型与现实：** 离子和原子并不是边界分明的硬球，实际上它们还在平衡位置附近振动。所以半径比规则只是经验法则，存在例外。`,
    en: `**Why count only fractions?** A cell never stands alone. It borders on neighbouring cells on all sides, and many spheres lie on the boundary. Imagine a tiled wall with dots painted exactly on the joints: a dot at a crossing belongs equally to four tiles. In space 8 cubes meet at a corner, 4 at an edge and 2 at a face. Only a particle inside belongs entirely to the cell. In this way every particle of the crystal is counted exactly once.

**Why are the lattices packed differently?** The spheres touch along different lines. In the simple cubic lattice two corner spheres meet along the edge, leaving a large hole in the middle of the cube. In the body-centred one a sphere fills this middle, and contact runs along the body diagonal. In the face-centred one the spheres touch along the face diagonal. This gives tightly packed layers perpendicular to the body diagonal, each resting in the hollows of the next: cubic close packing. Spheres of equal size cannot be stacked more densely.

**Why do salts have their own structures?** In an [[ionengitter]] opposite charges attract and like charges repel. It is favourable for an [[ion|ion]] to touch as many counter-ions as possible without the like-charged ones bumping into each other. What matters is the [[radienverhaeltnis]] of cation to anion. In the hard-sphere model, coordination number 8 needs a ratio of at least 0.73, coordination number 6 at least 0.41. Na⁺ and Cl⁻ give 0.56: enough for 6, not for 8. Cs⁺ and Cl⁻ give 0.92: here 8 fit.

**What does the coordination number mean?** It says how many nearest neighbours a particle has in the whole crystal, including those in adjoining cells. That is why the lab shows the neighbours in the large lattice and not in a single cell. In our three metal lattices, the more neighbours, the more densely the spheres are packed.

**Model and reality:** Ions and atoms are not hard spheres with a sharp edge, and in reality they vibrate about their places. So the radius rule is only a rule of thumb, and there are exceptions.`
  },
  formula: {
    intro: {
      de: 'Zwei Rechnungen genügen: erst die Teilchen zählen, dann prüfen, wie viel vom Würfel sie ausfüllen.',
      zh: '两步计算就够了：先数粒子，再看它们占了立方体的多少。',
      en: 'Two calculations are enough: first count the particles, then check how much of the cube they fill.'
    },
    eq: {
      de: 'Z = n_Ecke/8 + n_Kante/4 + n_Fläche/2 + n_Mitte    φ = Z · (4/3) · π · r³ / a³',
      zh: 'Z = n_顶点/8 + n_棱/4 + n_面/2 + n_体心    φ = Z · (4/3) · π · r³ / a³',
      en: 'Z = n_corner/8 + n_edge/4 + n_face/2 + n_centre    φ = Z · (4/3) · π · r³ / a³'
    },
    read: {
      de: 'Z ist die Summe der Anteile. Die Raumerfüllung phi ist Z mal das Volumen einer Kugel, geteilt durch das Volumen des Würfels.',
      zh: 'Z 是各部分份额之和。空间利用率 φ 等于 Z 乘以一个球的体积，再除以立方体的体积。',
      en: 'Z is the sum of the shares. The space filling phi is Z times the volume of one sphere, divided by the volume of the cube.'
    },
    symbols: [
      ['Z', { de: 'Teilchen einer Sorte pro Elementarzelle', zh: '每个晶胞中某一种粒子的数目', en: 'particles of one kind per unit cell' }],
      ['n', { de: 'Zahl der Kugeln an Ecken, Kanten, Flächen oder in der Mitte', zh: '顶点、棱、面或体心处球的个数', en: 'number of spheres at corners, edges, faces or in the centre' }],
      ['φ', { de: 'Raumerfüllung, für gleich große Kugeln (ohne Einheit, oft in %)', zh: '空间利用率，用于等大的球（无单位，常用百分数）', en: 'space filling, for spheres of equal size (no unit, often in %)' }],
      ['r', { de: 'Kugelradius in pm', zh: '球的半径，单位 pm', en: 'sphere radius in pm' }],
      ['a', { de: 'Kantenlänge der Zelle in pm', zh: '晶胞的棱长，单位 pm', en: 'edge length of the cell in pm' }]
    ],
    example: {
      de: 'Flächenzentriert: Z = 8/8 + 6/2 = 4. Die Kugeln berühren sich auf der Flächendiagonale, also ist 4r = a · √2. Eingesetzt kürzt sich a heraus, und es bleibt φ = π · √2 / 6, also **74 %**.\n\nKochsalz: Z(Na⁺) = 12/4 + 1 = 4 und Z(Cl⁻) = 8/8 + 6/2 = 4, also NaCl.',
      zh: '面心立方：Z = 8/8 + 6/2 = 4。球沿面对角线接触，所以 4r = a · √2。代入后 a 被约去，得 φ = π · √2 / 6，即 **74%**。\n\n食盐：Z(Na⁺) = 12/4 + 1 = 4，Z(Cl⁻) = 8/8 + 6/2 = 4，所以是 NaCl。',
      en: 'Face-centred: Z = 8/8 + 6/2 = 4. The spheres touch along the face diagonal, so 4r = a · √2. On substituting, a cancels and φ = π · √2 / 6 remains, that is **74 %**.\n\nTable salt: Z(Na⁺) = 12/4 + 1 = 4 and Z(Cl⁻) = 8/8 + 6/2 = 4, hence NaCl.'
    },
    deeper: {
      de: 'Kubisch-primitiv: 2r = a, Z = 1, also φ = π/6, das sind 52 %. Raumzentriert: Die Raumdiagonale a · √3 ist 4r lang, Z = 2, also φ = π · √3 / 8, das sind 68 %. Aus Z, der molaren Masse M und a folgt auch die Dichte: ρ = Z · M / (N_A · a³).',
      zh: '简单立方：2r = a，Z = 1，所以 φ = π/6，即 52%。体心立方：体对角线 a · √3 等于 4r，Z = 2，所以 φ = π · √3 / 8，即 68%。由 Z、摩尔质量 M 和 a 还能求密度：ρ = Z · M / (N_A · a³)。',
      en: 'Simple cubic: 2r = a, Z = 1, so φ = π/6, which is 52 %. Body-centred: the body diagonal a · √3 is 4r long, Z = 2, so φ = π · √3 / 8, which is 68 %. From Z, the molar mass M and a you also get the density: ρ = Z · M / (N_A · a³).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine flächenzentrierte Zelle enthält 14 Atome, weil man 14 Kugeln sieht.“', zh: '“面心立方晶胞里能看到 14 个球，所以含有 14 个原子。”', en: '"A face-centred cell contains 14 atoms because you see 14 spheres."' },
      fix: { de: 'Von den 8 Eckkugeln liegt nur je ein Achtel in der Zelle, von den 6 Flächenkugeln je die Hälfte. Zusammen sind es 4.', zh: '8 个顶点球各只有八分之一在晶胞内，6 个面上的球各有一半。合计是 4 个。', en: 'Only an eighth of each of the 8 corner spheres lies in the cell, and half of each of the 6 face spheres. Together that is 4.' }
    },
    {
      claim: { de: '„Caesiumchlorid ist kubisch-raumzentriert.“', zh: '“氯化铯是体心立方结构。”', en: '"Caesium chloride is body-centred cubic."' },
      fix: { de: 'Im raumzentrierten Gitter sitzen an Ecke und Mitte gleiche Teilchen. Bei CsCl sitzen dort verschiedene Ionen: Die Cl⁻ allein bilden ein kubisch-primitives Gitter.', zh: '体心立方晶格的顶点和体心是同种粒子。CsCl 在这两处是不同的离子：单看 Cl⁻，它们构成简单立方晶格。', en: 'In a body-centred lattice, corner and centre hold the same kind of particle. In CsCl they hold different ions: the Cl⁻ alone form a simple cubic lattice.' }
    },
    {
      claim: { de: '„Im Kochsalz bildet je ein Na⁺ mit einem Cl⁻ ein Molekül NaCl.“', zh: '“食盐里一个 Na⁺ 和一个 Cl⁻ 组成一个 NaCl 分子。”', en: '"In table salt one Na⁺ and one Cl⁻ form a molecule of NaCl."' },
      fix: { de: 'Jedes Ion hat 6 gleich weit entfernte Gegenionen, kein Partner ist bevorzugt. Die Formel NaCl gibt nur das Zahlenverhältnis 1 : 1 an.', zh: '每个离子周围有 6 个距离相等的异号离子，没有哪个是专属伙伴。化学式 NaCl 只表示数目比 1 : 1。', en: 'Each ion has 6 counter-ions at the same distance, and no partner is preferred. The formula NaCl only gives the number ratio 1 : 1.' }
    },
    {
      claim: { de: '„Die Würfelzelle ist immer das kleinste Stück, aus dem man das Gitter bauen kann.“', zh: '“立方晶胞总是能拼出晶格的最小单元。”', en: '"The cube is always the smallest piece from which the lattice can be built."' },
      fix: { de: 'Beim raumzentrierten und flächenzentrierten Gitter gibt es kleinere, schiefe Zellen mit nur einem Teilchen. Man wählt trotzdem den Würfel, weil er die Symmetrie des Gitters zeigt: Er ist der kleinste **würfelförmige** Baustein.', zh: '体心立方和面心立方晶格还有更小的斜形晶胞，每个只含一个粒子。人们仍选用立方体，因为它能体现晶格的对称性：它是最小的**立方形**单元。', en: 'For the body-centred and face-centred lattices there are smaller, slanted cells with only one particle. The cube is still chosen because it shows the symmetry of the lattice: it is the smallest **cube-shaped** building block.' }
    }
  ],
  life: {
    de: `**Speisesalz:** Unter der Lupe sehen viele Salzkörner wie kleine Würfel aus. Die äußere Form passt zur würfelförmigen Zelle im Inneren.

**Stahl:** Eisen ist bei Raumtemperatur kubisch-raumzentriert, zwischen 912 °C und 1394 °C kubisch-flächenzentriert. In diese Form passt viel mehr Kohlenstoff hinein. Das nutzt man beim Härten von Stahl.

**Werkstoffe:** Kupfer, Aluminium und Gold sind flächenzentriert und lassen sich gut verformen, etwa zu Drähten oder dünner Folie. In ihrem Gitter gibt es viele Richtungen, in denen Schichten gleiten können.

**Forschung:** Mit Röntgenstrahlen misst man, wie groß Elementarzellen sind und wo die Teilchen sitzen.

Als Nächstes geht es in „Orbitalmodell und Hybridisierung“ darum, wie Elektronen die Form von Molekülen bestimmen.`,
    zh: `**食盐：** 在放大镜下，许多盐粒看起来像小立方体。外部形状与内部的立方晶胞相吻合。

**钢：** 铁在室温下是体心立方，在 912 °C 到 1394 °C 之间是面心立方。后一种结构能容纳多得多的碳。钢的淬火就利用了这一点。

**材料：** 铜、铝和金是面心立方结构，容易加工变形，例如拉成丝或压成薄箔。它们的晶格里有许多可供原子层滑动的方向。

**研究：** 用 X 射线可以测出晶胞的大小和粒子的位置。

下一课“轨道模型与杂化”将讨论电子如何决定分子的形状。`,
    en: `**Table salt:** Under a magnifying glass many grains of salt look like little cubes. The outer shape matches the cubic cell inside.

**Steel:** Iron is body-centred cubic at room temperature and face-centred cubic between 912 °C and 1394 °C. Much more carbon fits into the second form. This is used when steel is hardened.

**Materials:** Copper, aluminium and gold are face-centred and are easy to shape, for example into wires or thin foil. Their lattice offers many directions in which layers can slide.

**Research:** X-rays are used to measure how large unit cells are and where the particles sit.

Next, "Orbital model and hybridisation" is about how electrons determine the shape of molecules.`
  },
  quiz: [
    {
      q: { de: 'In einer Würfelzelle sitzen A-Teilchen an allen 8 Ecken und B-Teilchen in allen 6 Flächenmitten, sonst nirgends. Welche Formel hat der Stoff?', zh: '立方晶胞中，A 粒子位于全部 8 个顶点，B 粒子位于全部 6 个面心，别处没有粒子。该物质的化学式是什么？', en: 'In a cubic cell, A particles sit at all 8 corners and B particles in the middle of all 6 faces, and nowhere else. What is the formula?' },
      options: [{ de: 'AB₃', zh: 'AB₃', en: 'AB₃' }, { de: 'A₄B₃', zh: 'A₄B₃', en: 'A₄B₃' }, { de: 'AB', zh: 'AB', en: 'AB' }],
      answer: 0,
      explain: { de: 'A: 8 · ⅛ = 1. B: 6 · ½ = 3. Verhältnis 1 : 3, also AB₃.', zh: 'A：8 · ⅛ = 1。B：6 · ½ = 3。比例 1 : 3，即 AB₃。', en: 'A: 8 · ⅛ = 1. B: 6 · ½ = 3. Ratio 1 : 3, so AB₃.' }
    },
    {
      q: { de: 'Entlang welcher Linie berühren sich die Kugeln im kubisch-raumzentrierten Gitter?', zh: '体心立方晶格中，球沿哪条线接触？', en: 'Along which line do the spheres touch in the body-centred cubic lattice?' },
      options: [{ de: 'Raumdiagonale', zh: '体对角线', en: 'body diagonal' }, { de: 'Würfelkante', zh: '立方体的棱', en: 'edge of the cube' }, { de: 'Flächendiagonale', zh: '面对角线', en: 'face diagonal' }],
      answer: 0,
      explain: { de: 'Die mittlere Kugel berührt die Eckkugeln, und die Linie Ecke–Mitte–Ecke ist die Raumdiagonale.', zh: '体心球与顶点球接触，顶点–体心–顶点的连线就是体对角线。', en: 'The central sphere touches the corner spheres, and the line corner–centre–corner is the body diagonal.' }
    },
    {
      q: { de: 'In einem Salz ist das Radienverhältnis r(Kation) : r(Anion) = 0,50. Welche der genannten Koordinationszahlen ist nach dem Modell harter Kugeln die größte mögliche?', zh: '某种盐中 r(阳离子) : r(阴离子) = 0.50。按硬球模型，它最多可以达到哪种配位数？（从下列选项中选）', en: 'In a salt the radius ratio r(cation) : r(anion) is 0.50. According to the hard-sphere model, what is the largest coordination number among the options that is possible?' },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }, { de: '12', zh: '12', en: '12' }],
      answer: 0,
      explain: { de: '0,50 liegt über 0,41, aber unter 0,73. Für 6 Nachbarn reicht es, für 8 oder mehr nicht.', zh: '0.50 大于 0.41，但小于 0.73。够 6 个相邻离子，不够 8 个或更多。', en: '0.50 is above 0.41 but below 0.73. It is enough for 6 neighbours, not for 8 or more.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 8 / 8, note: 'sc particles per cell' },
    { v: 3, calc: () => 6 / 2, note: 'face share in the fcc cell' },
    { v: 6, calc: () => 3 * 2, note: 'CN of sc and NaCl: two neighbours per axis' },
    { v: 8, calc: () => 2 ** 3, note: 'CN of bcc and CsCl: corners round the cube centre' },
    { v: 12, calc: () => 3 * 4, note: 'CN of fcc: four face centres in each of three planes' },
    { v: 2, calc: () => 8 / 8 + 1, note: 'bcc particles per cell' },
    { v: 4, calc: () => 8 / 8 + 6 / 2, note: 'fcc particles / Cl per NaCl cell' },
    { v: 4, calc: () => 12 / 4 + 1, note: 'Na+ per NaCl cell' },
    { v: 52, calc: () => Math.round(100 * Math.PI / 6), note: 'space filling sc in %' },
    { v: 68, calc: () => Math.round(100 * Math.PI * Math.sqrt(3) / 8), note: 'space filling bcc in %' },
    { v: 74, calc: () => Math.round(100 * Math.PI * Math.sqrt(2) / 6), note: 'space filling fcc in %' },
    { v: 0.73, calc: () => Math.round(100 * (Math.sqrt(3) - 1)) / 100, note: 'minimum radius ratio for CN 8' },
    { v: 0.41, calc: () => Math.round(100 * (Math.sqrt(2) - 1)) / 100, note: 'minimum radius ratio for CN 6' },
    { v: 0.56, calc: () => Math.round(100 * 102 / 181) / 100, note: 'r(Na+)/r(Cl-)' },
    { v: 0.92, calc: () => Math.round(100 * 167 / 181) / 100, note: 'r(Cs+)/r(Cl-)' }
  ]
});
