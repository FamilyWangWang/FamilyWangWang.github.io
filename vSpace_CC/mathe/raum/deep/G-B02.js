/* G-B02 · Wissen: Prismen: Netz, Oberfläche, Volumen / 棱柱：展开图、表面积、体积 / Prisms: net, surface, volume */
Lab.deep({
  id: 'G-B02',
  lead: {
    de: 'Ein gerades [[prisma_k]] ist wie ein Stapel aus lauter gleichen Scheiben. Sein [[volumen]] ist **Grundfläche mal Höhe**. Seine [[oberflaeche]] besteht aus den beiden Grundflächen und einem Rechteckstreifen ringsherum.',
    zh: '直[[prisma_k]]就像一摞完全相同的薄片。它的[[volumen]]等于**底面积乘高**。它的[[oberflaeche]]由两个底面和绕一圈的长方形长条组成。',
    en: 'A right [[prisma_k]] is like a stack of identical slices. Its [[volumen]] is **base area times height**. Its [[oberflaeche]] is made of the two bases and a rectangular strip that goes all the way round.'
  },
  seen: {
    de: `Vor dir stand ein gläsernes Prisma. Boden und Deckel waren Dreiecke mit einem rechten Winkel und den Seiten 3 cm, 4 cm und 5 cm. Die Höhe war h = 6 cm. Die [[grundflaeche]] ist ein halbes Rechteck: G = 3 cm · 4 cm : 2 = 6 cm².

Du hast vorhergesagt, wie viel in das Prisma passt, und es dann mit dreieckigen Scheiben gefüllt, jede 1 cm dick. Jede Scheibe brachte 6 cm³ dazu:

<table><tr><th>Scheiben</th><th>Volumen bisher</th></tr><tr><td>1</td><td>6 cm³</td></tr><tr><td>2</td><td>12 cm³</td></tr><tr><td>3</td><td>18 cm³</td></tr><tr><td>6 (voll)</td><td>36 cm³</td></tr></table>

Danach lag das Prisma aus Pappe auf seiner Seitenfläche 3 cm × 6 cm. Du hast es ganz aufgeklappt. Nun lagen drei Rechtecke nebeneinander, 3 cm, 5 cm und 4 cm breit, alle 6 cm hoch. An dem 3 cm breiten Rechteck hingen die beiden Dreiecke. Das ist das [[netz]] des Prismas.

Die Anzeige rechnete: Mantel M = 72 cm², Oberfläche O = 84 cm².`,
    zh: `你面前是一个玻璃棱柱。底面和顶面是带直角的三角形，三边长 3 cm、4 cm 和 5 cm，高 h = 6 cm。底面三角形是半个长方形，所以[[grundflaeche]] G = 3 cm × 4 cm ÷ 2 = 6 cm²。

你先预测了棱柱能装多少，然后用三角形薄片把它装满，每片厚 1 cm。每放一片就多 6 cm³：

<table><tr><th>片数</th><th>目前体积</th></tr><tr><td>1</td><td>6 cm³</td></tr><tr><td>2</td><td>12 cm³</td></tr><tr><td>3</td><td>18 cm³</td></tr><tr><td>6（装满）</td><td>36 cm³</td></tr></table>

接着，纸板做的棱柱躺在它 3 cm × 6 cm 的侧面上。你把它完全展开，三个长方形并排摊开，宽分别是 3 cm、5 cm 和 4 cm，都是 6 cm 高。两个三角形连在 3 cm 宽的那个长方形上。这就是棱柱的[[netz]]。

屏幕上算出：侧面积 M = 72 cm²，表面积 O = 84 cm²。`,
    en: `In front of you stood a glass prism. Bottom and top were triangles with a right angle and sides of 3 cm, 4 cm and 5 cm. The height was h = 6 cm. The [[grundflaeche]] is half a rectangle: G = 3 cm · 4 cm ÷ 2 = 6 cm².

You predicted how much fits into the prism and then filled it with triangular slices, each 1 cm thick. Every slice added 6 cm³:

<table><tr><th>Slices</th><th>Volume so far</th></tr><tr><td>1</td><td>6 cm³</td></tr><tr><td>2</td><td>12 cm³</td></tr><tr><td>3</td><td>18 cm³</td></tr><tr><td>6 (full)</td><td>36 cm³</td></tr></table>

Then the cardboard prism lay on its 3 cm × 6 cm side face. You unfolded it completely. Now three rectangles lay side by side, 3 cm, 5 cm and 4 cm wide, all 6 cm high. The two triangles were attached to the 3 cm wide rectangle. This is the [[netz]] of the prism.

The display worked out: lateral area M = 72 cm², surface area S = 84 cm².`
  },
  why: {
    de: `**Warum V = G · h?** Auf jedem Quadratzentimeter der Grundfläche steht in einer 1 cm dicken Scheibe 1 cm³. Teile von Quadratzentimetern am schrägen Rand zählen mit ihrem Anteil. Eine Scheibe hat also so viele cm³, wie die Grundfläche cm² hat: hier 6. Alle Scheiben sind gleich, weil das Prisma überall denselben Querschnitt hat. Bei 6 Scheiben sind es 6 · 6 cm³ = 36 cm³. Allgemein: Ist das Prisma h cm hoch, stapeln sich h solche Scheiben. Daraus wird V = G · h.

Eine zweite Probe: Zwei unserer Prismen lassen sich zu einem [[quader]] 3 cm × 4 cm × 6 cm zusammensetzen. Der hat 72 cm³, also hat ein Prisma die Hälfte.

**Warum M = u · h?** Alle Seitenflächen sind Rechtecke mit derselben Höhe h. Ihre Breiten sind genau die Seiten der Grundfläche. Legt man sie nebeneinander, entsteht ein großes Rechteck. Seine Länge ist der Umfang u der Grundfläche: 3 cm + 5 cm + 4 cm = 12 cm.

Das ist wie beim Etikett, das man um eine eckige Schachtel legt: Abgewickelt ist es ein langes Rechteck. Für die ganze Oberfläche fehlen dann noch Boden und Deckel, also zweimal G.`,
    zh: `**为什么 V = G · h？** 在 1 cm 厚的薄片里，底面的每一平方厘米上面正好有 1 cm³。斜边上不完整的小格按它所占的比例计算。所以一片有多少 cm³，就等于底面有多少 cm²：这里是 6。棱柱处处横截面相同，因此每一片都一样。6 片就是 6 × 6 cm³ = 36 cm³。一般地，棱柱高 h cm，就叠 h 片这样的薄片，所以 V = G · h。

再检验一次：两个这样的棱柱可以拼成一个 3 cm × 4 cm × 6 cm 的[[quader]]。它的体积是 72 cm³，所以一个棱柱占一半。

**为什么 M = u · h？** 所有侧面都是长方形，高都是 h。它们的宽正好是底面的各条边。把它们并排放好，就成了一个大长方形，长就是底面的周长 u：3 cm + 5 cm + 4 cm = 12 cm。

这就像包在方盒子外面的一圈标签：取下来摊平是一个长长的长方形。要得到整个表面积，还差底面和顶面，也就是两个 G。`,
    en: `**Why V = G · h?** In a slice 1 cm thick, there is 1 cm³ above every square centimetre of the base. Parts of square centimetres along the slanted edge count with their share. So one slice has as many cm³ as the base has cm²: here 6. All slices are the same, because the prism has the same cross-section everywhere. With 6 slices that is 6 · 6 cm³ = 36 cm³. In general: if the prism is h cm high, h such slices are stacked. This gives V = G · h.

A second check: two of our prisms can be put together to make a [[quader]] 3 cm × 4 cm × 6 cm. It has 72 cm³, so one prism has half of that.

**Why M = u · h?** All side faces are rectangles with the same height h. Their widths are exactly the sides of the base. Placed next to each other, they make one big rectangle. Its length is the perimeter u of the base: 3 cm + 5 cm + 4 cm = 12 cm.

It is like a label wrapped round a box with flat sides: taken off and laid flat, it is one long rectangle. For the whole surface area, bottom and top are still missing, that is, two times G.`
  },
  formula: {
    intro: {
      de: 'Für jedes **gerade** Prisma gelten zwei Formeln, egal ob die Grundfläche ein Dreieck, ein Viereck oder ein Sechseck ist.',
      zh: '任何**直**棱柱都满足两个公式，不管底面是三角形、四边形还是六边形。',
      en: 'Two formulas hold for every **right** prism, whether the base is a triangle, a quadrilateral or a hexagon.'
    },
    eq: { de: 'V = G · h    O = 2 · G + u · h', zh: 'V = G · h    O = 2 · G + u · h', en: 'V = G · h    S = 2 · G + u · h' },
    read: {
      de: 'Volumen gleich Grundfläche mal Höhe. Oberfläche gleich zweimal Grundfläche plus Umfang mal Höhe.',
      zh: '体积等于底面积乘高。表面积等于两倍底面积加周长乘高。',
      en: 'Volume equals base area times height. Surface area equals twice the base area plus perimeter times height.'
    },
    symbols: [
      [{ de: 'V', zh: 'V', en: 'V' }, { de: 'Volumen, z. B. in cm³', zh: '体积，例如用 cm³', en: 'volume, e.g. in cm³' }],
      [{ de: 'G', zh: 'G', en: 'G' }, { de: 'Flächeninhalt einer Grundfläche, z. B. in cm²', zh: '一个底面的面积，例如用 cm²', en: 'area of one base, e.g. in cm²' }],
      [{ de: 'h', zh: 'h', en: 'h' }, { de: '[[koerperhoehe]] des Prismas: Abstand der beiden Grundflächen, z. B. in cm', zh: '棱柱的[[koerperhoehe]]：两个底面之间的距离，例如用 cm', en: '[[koerperhoehe]] of the prism: distance between the two bases, e.g. in cm' }],
      [{ de: 'u', zh: 'u', en: 'u' }, { de: 'Umfang der Grundfläche, z. B. in cm', zh: '底面的周长，例如用 cm', en: 'perimeter of the base, e.g. in cm' }],
      [{ de: 'O', zh: 'O', en: 'S' }, { de: 'Oberfläche, z. B. in cm²; darin steckt der Mantel M = u · h ([[mantel_prisma]])', zh: '表面积，例如用 cm²；其中包含侧面积 M = u · h（[[mantel_prisma]]）', en: 'surface area, e.g. in cm²; it contains the lateral area M = u · h ([[mantel_prisma]])' }]
    ],
    example: {
      de: 'Unser Prisma: G = 6 cm², h = 6 cm, u = 12 cm.\n\nV = 6 cm² · 6 cm = **36 cm³**\n\nO = 2 · 6 cm² + 12 cm · 6 cm = 12 cm² + 72 cm² = **84 cm²**',
      zh: '我们的棱柱：G = 6 cm²，h = 6 cm，u = 12 cm。\n\nV = 6 cm² × 6 cm = **36 cm³**\n\nO = 2 × 6 cm² + 12 cm × 6 cm = 12 cm² + 72 cm² = **84 cm²**',
      en: 'Our prism: G = 6 cm², h = 6 cm, u = 12 cm.\n\nV = 6 cm² · 6 cm = **36 cm³**\n\nS = 2 · 6 cm² + 12 cm · 6 cm = 12 cm² + 72 cm² = **84 cm²**'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Volumen ist 3 cm · 4 cm · 6 cm.“', zh: '“体积是 3 cm × 4 cm × 6 cm。”', en: '"The volume is 3 cm · 4 cm · 6 cm."' },
      fix: {
        de: 'Das ist der ganze Quader mit 72 cm³. Die Grundfläche unseres Prismas ist aber nur ein Dreieck, also das halbe Rechteck. Darum sind es 36 cm³.',
        zh: '这算的是整个长方体，72 cm³。我们棱柱的底面只是三角形，是长方形的一半，所以是 36 cm³。',
        en: 'That is the whole cuboid with 72 cm³. But the base of our prism is only a triangle, half of the rectangle. So it is 36 cm³.'
      }
    },
    {
      claim: { de: '„Die Höhe h zeigt immer nach oben.“', zh: '“高 h 一定是竖直向上的。”', en: '"The height h always points upwards."' },
      fix: {
        de: 'h ist der Abstand zwischen den beiden Grundflächen. Liegt das Prisma auf einer Seitenfläche, verläuft h waagerecht. Volumen und Oberfläche ändern sich durch das Hinlegen nicht.',
        zh: 'h 是两个底面之间的距离。棱柱躺在侧面上时，h 是水平方向的。把它放倒，体积和表面积都不变。',
        en: 'h is the distance between the two bases. If the prism lies on a side face, h runs horizontally. Laying it down does not change volume or surface area.'
      }
    },
    {
      claim: { de: '„Mantelfläche und Oberfläche sind dasselbe.“', zh: '“侧面积和表面积是一回事。”', en: '"Lateral area and surface area are the same."' },
      fix: {
        de: 'Der Mantel ist nur der Streifen aus den Seitenflächen: 72 cm². Zur Oberfläche gehören auch die beiden Dreiecke: 72 cm² + 12 cm² = 84 cm².',
        zh: '侧面只是侧面拼成的长条：72 cm²。表面积还包括两个三角形：72 cm² + 12 cm² = 84 cm²。',
        en: 'The lateral surface is only the strip of side faces: 72 cm². The surface area also includes the two triangles: 72 cm² + 12 cm² = 84 cm².'
      }
    },
    {
      claim: { de: '„Jedes Netz aus zwei Dreiecken und drei Rechtecken lässt sich zu einem Prisma falten.“', zh: '“只要有两个三角形和三个长方形，就一定能折成棱柱。”', en: '"Any net of two triangles and three rectangles can be folded into a prism."' },
      fix: {
        de: 'Die Teile müssen passen: Die Dreiecke müssen gleich sein. Die Rechtecke sind gleich hoch und haben die Seitenlängen des Dreiecks als Breiten. Außerdem müssen die Dreiecke richtig herum angesetzt sein und nach dem Falten an gegenüberliegenden Enden sitzen. Zwei Dreiecke an derselben Längsseite des Streifens würden beim Falten übereinander landen.',
        zh: '各部分必须配得上：两个三角形要完全一样；长方形的高要相同，宽要等于三角形的各边长。另外，三角形接的方向要对，折起来后分别在两端。如果两个三角形都接在长条的同一条长边上，折起来会重叠在一起。',
        en: 'The parts have to fit: the triangles must be identical. The rectangles are equally high and have the side lengths of the triangle as widths. The triangles must also be attached the right way round and sit at opposite ends after folding. Two triangles on the same long side of the strip would land on top of each other when folded.'
      }
    }
  ],
  life: {
    de: `Manche Schokoladenschachteln sind dreiseitige Prismen. Auch der Raum unter einem einfachen Satteldach und manche Zelte haben diese Form. Wer eine Schachtel herstellt, schneidet ein Netz aus Pappe aus. Dazu kommen noch Klebelaschen, man braucht also etwas mehr als O. Das Volumen sagt dagegen, wie viel hineinpasst.

In der nächsten Lektion „Volumen messen mit Wasser“ bestimmst du Volumen auch bei Körpern, für die es keine einfache Formel gibt.`,
    zh: `有些巧克力盒子是三棱柱。简单的人字形屋顶下面的空间和有些帐篷也是这个形状。做盒子时，要从纸板上剪下展开图，还要加上粘贴用的边，所以需要的纸板比 O 多一些。体积则告诉我们里面能装多少。

下一课“用水测体积”里，你还会测量那些没有简单公式的物体的体积。`,
    en: `Some chocolate boxes are triangular prisms. The space under a simple gable roof and some tents have this shape too. To make a box, a net is cut out of cardboard. Glue flaps are added, so you need a bit more than S. The volume, on the other hand, tells how much fits inside.

In the next lesson, "Measuring volume with water", you also find volumes of objects for which there is no simple formula.`
  },
  quiz: [
    {
      q: { de: 'Ein gerades Prisma hat als Grundfläche ein Dreieck mit rechtem Winkel. Die Seiten am rechten Winkel sind 6 cm und 4 cm lang, die Höhe des Prismas ist 10 cm. Wie groß ist sein Volumen?', zh: '一个直棱柱的底面是直角三角形，两条直角边长 6 cm 和 4 cm，棱柱高 10 cm。它的体积是多少？', en: 'A right prism has a right-angled triangle as its base. The sides at the right angle are 6 cm and 4 cm long, and the prism is 10 cm high. What is its volume?' },
      options: [
        { de: '120 cm³', zh: '120 cm³', en: '120 cm³' },
        { de: '240 cm³', zh: '240 cm³', en: '240 cm³' },
        { de: '100 cm³', zh: '100 cm³', en: '100 cm³' }
      ],
      answer: 0,
      explain: { de: 'G = 6 cm · 4 cm : 2 = 12 cm², V = 12 cm² · 10 cm = 120 cm³. 240 cm³ wäre der ganze Quader.', zh: 'G = 6 cm × 4 cm ÷ 2 = 12 cm²，V = 12 cm² × 10 cm = 120 cm³。240 cm³ 是整个长方体。', en: 'G = 6 cm · 4 cm ÷ 2 = 12 cm², V = 12 cm² · 10 cm = 120 cm³. 240 cm³ would be the whole cuboid.' }
    },
    {
      q: { de: 'Die Grundfläche eines geraden Prismas ist ein Dreieck mit den Seiten 5 cm, 5 cm und 6 cm. Das Prisma ist 10 cm hoch. Wie groß ist die Mantelfläche?', zh: '一个直棱柱的底面是三边长 5 cm、5 cm、6 cm 的三角形，棱柱高 10 cm。侧面积是多少？', en: 'The base of a right prism is a triangle with sides 5 cm, 5 cm and 6 cm. The prism is 10 cm high. What is its lateral area?' },
      options: [
        { de: '160 cm²', zh: '160 cm²', en: '160 cm²' },
        { de: '150 cm²', zh: '150 cm²', en: '150 cm²' },
        { de: '26 cm²', zh: '26 cm²', en: '26 cm²' }
      ],
      answer: 0,
      explain: { de: 'u = 5 cm + 5 cm + 6 cm = 16 cm, M = u · h = 16 cm · 10 cm = 160 cm².', zh: 'u = 5 cm + 5 cm + 6 cm = 16 cm，M = u · h = 16 cm × 10 cm = 160 cm²。', en: 'u = 5 cm + 5 cm + 6 cm = 16 cm, M = u · h = 16 cm · 10 cm = 160 cm².' }
    },
    {
      q: { de: 'Unser Prisma wird auf die Seitenfläche 5 cm × 6 cm gelegt. Welche Länge setzt du für h in V = G · h ein, wenn G das Dreieck ist?', zh: '把我们的棱柱放倒，让 5 cm × 6 cm 的侧面朝下。如果 G 是三角形，V = G · h 里的 h 应该代入多少？', en: 'Our prism is laid on its 5 cm × 6 cm side face. Which length do you use for h in V = G · h if G is the triangle?' },
      options: [
        { de: '6 cm', zh: '6 cm', en: '6 cm' },
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '4 cm', zh: '4 cm', en: '4 cm' }
      ],
      answer: 0,
      explain: { de: 'h ist immer der Abstand der beiden Dreiecke. Er bleibt 6 cm, egal wie das Prisma liegt.', zh: 'h 永远是两个三角形之间的距离。不管棱柱怎么放，它都是 6 cm。', en: 'h is always the distance between the two triangles. It stays 6 cm however the prism is placed.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => 3 * 4 / 2, note: 'base area G' },
    { v: 12, calc: () => 2 * 6, note: 'two slices; two triangles' },
    { v: 18, calc: () => 3 * 6, note: 'three slices' },
    { v: 36, calc: () => 3 * 4 / 2 * 6, note: 'volume' },
    { v: 72, calc: () => (3 + 4 + 5) * 6, note: 'lateral area; also cuboid 3*4*6' },
    { v: 84, calc: () => 2 * 6 + 12 * 6, note: 'surface area' },
    { v: 12, calc: () => 3 + 4 + 5, note: 'perimeter u' },
    { v: 120, calc: () => 6 * 4 / 2 * 10, note: 'quiz 1' },
    { v: 240, calc: () => 6 * 4 * 10, note: 'quiz 1 cuboid' },
    { v: 16, calc: () => 5 + 5 + 6, note: 'quiz 2 perimeter' },
    { v: 160, calc: () => (5 + 5 + 6) * 10, note: 'quiz 2' }
  ]
});
