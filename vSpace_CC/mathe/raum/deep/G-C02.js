/* G-C02 · Wissen: Pyramide und Kegel: das Drittel / 棱锥和圆锥：三分之一 / Pyramid and cone: the one third */
Lab.deep({
  id: 'G-C02',
  lead: {
    de: 'Eine [[pyramide]] oder ein [[kegel]] fasst genau **ein Drittel** so viel wie das [[prisma_k|Prisma]] oder der [[zylinder]] mit derselben Grundfläche G und derselben Höhe h: V = ⅓ · G · h.',
    zh: '[[pyramide]]或[[kegel]]的体积，正好是同底面、同高的[[prisma_k]]或[[zylinder]]的**三分之一**：V = ⅓ · G · h。',
    en: 'A [[pyramide]] or a [[kegel]] holds exactly **one third** as much as the [[prisma_k|prism]] or [[zylinder]] with the same base area G and the same height h: V = ⅓ · G · h.'
  },
  seen: {
    de: `Im Labor stand rechts ein gläsernes Prisma mit quadratischer [[grundflaeche|Grundfläche]] von 6 cm × 6 cm und 10 cm Höhe. Sein Volumen ist V = 36 cm² · 10 cm = 360 cm³. Links hing eine hohle Pyramide mit derselben Grundfläche und derselben Höhe, umgedreht in einem Halter, mit der Öffnung nach oben.

Du hast geschätzt, wie oft man umschütten muss, und es dann ausprobiert: mit **Füllen** die Pyramide randvoll machen, mit **Umschütten** ins Prisma gießen. Nach dem ersten Mal zeigte die Anzeige 120 cm³ von 360 cm³, nach dem zweiten 240 cm³ und nach dem dritten war das Prisma voll.

Dann kamen die runden Körper: ein Zylinder mit r = 3 cm und h = 10 cm und ein Kegel mit gleichem Radius und gleicher Höhe. Wieder waren es genau drei Füllungen. Mit einem Kegel, der nur 5 cm hoch ist, brauchtest du sechs.

<table><tr><th>kleines Gefäß</th><th>eine Füllung</th><th>großes Gefäß</th><th>Umschüttungen</th></tr><tr><td>Pyramide, h = 10 cm</td><td>120 cm³</td><td>Prisma, 360 cm³</td><td>3</td></tr><tr><td>Kegel, h = 10 cm</td><td>≈ 94,2 cm³</td><td>Zylinder, ≈ 282,7 cm³</td><td>3</td></tr><tr><td>Kegel, h = 5 cm</td><td>≈ 47,1 cm³</td><td>Zylinder, ≈ 282,7 cm³</td><td>6</td></tr></table>`,
    zh: `实验室里，右边是一个玻璃棱柱，底面是 6 cm × 6 cm 的正方形，高 10 cm。它的体积是 V = 36 cm² · 10 cm = 360 cm³。左边挂着一个空心棱锥，[[grundflaeche|底面]]和高都与棱柱相同，倒放在支架上，开口朝上。

你先猜要倒几次，然后动手试：按**灌满**把棱锥装满，按**倒进去**倒进棱柱。第一次后，读数显示 360 cm³ 中有 120 cm³，第二次后是 240 cm³，第三次后棱柱满了。

接着换成圆形立体：一个 r = 3 cm、h = 10 cm 的圆柱和一个半径、高都相同的圆锥。又是正好三次。换成只有 5 cm 高的圆锥，就需要六次。

<table><tr><th>小容器</th><th>一次的水量</th><th>大容器</th><th>倒的次数</th></tr><tr><td>棱锥，h = 10 cm</td><td>120 cm³</td><td>棱柱，360 cm³</td><td>3</td></tr><tr><td>圆锥，h = 10 cm</td><td>≈ 94.2 cm³</td><td>圆柱，≈ 282.7 cm³</td><td>3</td></tr><tr><td>圆锥，h = 5 cm</td><td>≈ 47.1 cm³</td><td>圆柱，≈ 282.7 cm³</td><td>6</td></tr></table>`,
    en: `In the lab a glass prism stood on the right, with a square [[grundflaeche|base]] of 6 cm × 6 cm and a height of 10 cm. Its volume is V = 36 cm² · 10 cm = 360 cm³. On the left hung a hollow pyramid with the same base and the same height, turned upside down in a holder, with the opening at the top.

You guessed how often you would have to pour and then tried it: **Fill** fills the pyramid to the brim, **Pour in** pours it into the prism. After the first time the readout showed 120 cm³ of 360 cm³, after the second 240 cm³, and after the third the prism was full.

Then came the round solids: a cylinder with r = 3 cm and h = 10 cm and a cone with the same radius and height. Again it took exactly three fillings. With a cone only 5 cm high you needed six.

<table><tr><th>small vessel</th><th>one filling</th><th>big vessel</th><th>pourings</th></tr><tr><td>pyramid, h = 10 cm</td><td>120 cm³</td><td>prism, 360 cm³</td><td>3</td></tr><tr><td>cone, h = 10 cm</td><td>≈ 94.2 cm³</td><td>cylinder, ≈ 282.7 cm³</td><td>3</td></tr><tr><td>cone, h = 5 cm</td><td>≈ 47.1 cm³</td><td>cylinder, ≈ 282.7 cm³</td><td>6</td></tr></table>`
  },
  why: {
    de: `Das Umschütten zeigt das Drittel an einzelnen Körpern. Warum es immer gilt, zeigt eine Überlegung in vier Schritten.

**1. Der Würfel aus drei Pyramiden.** Nimm einen Würfel mit 6 cm Kantenlänge und wähle eine Ecke S. Drei Seitenflächen berühren S nicht. Verbinde jede von ihnen mit S: So entstehen drei Pyramiden mit der Spitze S. Sie füllen den Würfel lückenlos und sind deckungsgleich, denn eine Drehung um die Raumdiagonale durch S führt die eine in die nächste über. Jede hat also 216 cm³ : 3 = 72 cm³. Ihre Grundfläche ist 36 cm², ihre Höhe 6 cm, und tatsächlich ist ⅓ · 36 cm² · 6 cm = 72 cm³.

**2. Strecken.** Unsere Pyramide soll 10 cm hoch sein. Strecke die Würfelpyramide in Höhenrichtung mit dem Faktor 10/6. Jede dünne Schicht wird um diesen Faktor dicker, also wächst auch das Volumen so: 72 cm³ · 10/6 = 120 cm³.

**3. Die Spitze verschieben.** Die Spitze liegt jetzt noch über einer Ecke. Schneidest du die Pyramide in einer bestimmten Höhe waagerecht durch, erhältst du ein Quadrat: die Grundfläche, von der Spitze aus verkleinert. Wie stark, hängt nur davon ab, in welchem Teil der Höhe du schneidest, nicht davon, wo die Spitze liegt. Das **Prinzip von Cavalieri** sagt: Haben zwei Körper gleicher Höhe in jeder Höhe gleich große Querschnitte, dann haben sie gleiches Volumen. Denk an einen Stapel Papier: Schiebst du ihn schräg, bleibt es gleich viel Papier. Also fasst auch die Pyramide mit der Spitze über der Mitte 120 cm³.

**4. Andere Grundflächen.** In halber Höhe sind alle Längen des Querschnitts halb so groß wie unten, die Fläche also ein Viertel. Allgemein werden beim Verkleinern mit dem Faktor k die Flächen mit k² multipliziert, egal ob die Grundfläche ein Quadrat, ein Dreieck oder ein Kreis ist. Ein Kegel und eine quadratische Pyramide mit gleichem G und gleichem h haben deshalb in jeder Höhe gleich große Querschnitte und damit das gleiche Volumen. Die Schritte 1 bis 3 gehen mit jeder Kantenlänge und jeder Höhe, also gilt ⅓ · G · h auch für den Kegel.`,
    zh: `倒水实验在几个具体的立体上让我们看到了三分之一。为什么它总成立，可以分四步来说明。

**1. 正方体分成三个棱锥。** 取一个棱长 6 cm 的正方体，选定一个顶点 S。有三个面不经过 S。把这三个面分别与 S 连起来，就得到三个以 S 为顶点的棱锥。它们不留空隙地填满正方体，而且全等：绕过 S 的体对角线旋转，就能把一个转到下一个的位置。所以每个是 216 cm³ ÷ 3 = 72 cm³。它的底面积是 36 cm²，高是 6 cm，而 ⅓ · 36 cm² · 6 cm 正好等于 72 cm³。

**2. 拉伸。** 我们的棱锥高 10 cm。把正方体里的棱锥沿高的方向拉伸到 10/6 倍。每一薄层的厚度都变成 10/6 倍，体积也随之如此：72 cm³ · 10/6 = 120 cm³。

**3. 移动顶点。** 现在顶点还在底面一个角的正上方。在某一高度水平切开棱锥，截面是一个正方形，相当于从顶点出发把底面缩小。缩小多少只取决于在高的什么位置切，与顶点在哪里无关。**祖暅原理**（卡瓦列里原理）说：两个等高的立体，如果在每一高度的截面积都相等，体积就相等。想想一叠纸：把它推斜，纸还是那么多。所以顶点在中心正上方的棱锥也是 120 cm³。

**4. 其他形状的底面。** 在一半高度处，截面的所有长度都是底面的一半，面积就是四分之一。一般地，按比例 k 缩小时，面积要乘以 k²，不管底面是正方形、三角形还是圆。因此底面积 G 和高 h 都相同的圆锥与正方形底面的棱锥，在每一高度的截面积都相等，体积也就相等。第 1 到第 3 步对任何棱长和任何高都成立，所以圆锥的体积也是 ⅓ · G · h。`,
    en: `Pouring shows the one third for particular solids. Why it always holds can be seen in four steps.

**1. A cube made of three pyramids.** Take a cube with 6 cm edges and choose a corner S. Three faces do not touch S. Join each of them to S: this gives three pyramids with apex S. They fill the cube without gaps and are congruent, because a turn about the space diagonal through S carries one onto the next. So each has 216 cm³ ÷ 3 = 72 cm³. Its base area is 36 cm², its height 6 cm, and indeed ⅓ · 36 cm² · 6 cm = 72 cm³.

**2. Stretching.** Our pyramid is to be 10 cm high. Stretch the cube pyramid in the direction of the height by the factor 10/6. Every thin layer becomes thicker by this factor, so the volume grows in the same way: 72 cm³ · 10/6 = 120 cm³.

**3. Moving the apex.** The apex is still above a corner. If you cut the pyramid horizontally at some height, you get a square: the base, shrunk towards the apex. How much it shrinks depends only on how far up you cut, not on where the apex is. **Cavalieri's principle** says: if two solids of equal height have cross-sections of equal area at every height, they have equal volume. Think of a stack of paper: push it sideways and it is still the same amount of paper. So the pyramid with its apex above the centre also holds 120 cm³.

**4. Other bases.** At half height all lengths of the cross-section are half as long as at the bottom, so its area is one quarter. In general, shrinking by the factor k multiplies areas by k², whether the base is a square, a triangle or a circle. So a cone and a square pyramid with the same G and h have equal cross-sections at every height and therefore the same volume. Steps 1 to 3 work for any edge length and any height, so ⅓ · G · h holds for the cone too.`
  },
  formula: {
    intro: {
      de: 'Für jede Pyramide und jeden Kegel mit der Grundfläche G und der Höhe h gilt:',
      zh: '对任何底面积为 G、高为 h 的棱锥和圆锥，都有：',
      en: 'For every pyramid and every cone with base area G and height h:'
    },
    eq: 'V = ⅓ · G · h',
    read: {
      de: 'V ist ein Drittel mal G mal h.',
      zh: 'V 等于三分之一乘以 G 乘以 h。',
      en: 'V equals one third times G times h.'
    },
    symbols: [
      ['V', { de: 'Volumen (cm³, m³)', zh: '体积（cm³、m³）', en: 'volume (cm³, m³)' }],
      ['G', { de: 'Inhalt der Grundfläche (cm², m²); beim Kegel G = π · r²', zh: '底面积（cm²、m²）；圆锥的 G = π · r²', en: 'area of the base (cm², m²); for a cone G = π · r²' }],
      ['h', { de: 'Höhe: senkrechter Abstand der Spitze von der Ebene der Grundfläche (cm, m)', zh: '高：顶点到底面所在平面的垂直距离（cm、m）', en: 'height: perpendicular distance from the apex to the plane of the base (cm, m)' }]
    ],
    example: {
      de: `**Pyramide aus dem Labor:** V = ⅓ · 36 cm² · 10 cm = 120 cm³.

**Kegel aus dem Labor:** V = ⅓ · π · (3 cm)² · 10 cm = 30π cm³ ≈ 94,2 cm³. Halb so hoch: 15π cm³ ≈ 47,1 cm³.`,
      zh: `**实验中的棱锥：** V = ⅓ · 36 cm² · 10 cm = 120 cm³。

**实验中的圆锥：** V = ⅓ · π · (3 cm)² · 10 cm = 30π cm³ ≈ 94.2 cm³。高减半：15π cm³ ≈ 47.1 cm³。`,
      en: `**Pyramid from the lab:** V = ⅓ · 36 cm² · 10 cm = 120 cm³.

**Cone from the lab:** V = ⅓ · π · (3 cm)² · 10 cm = 30π cm³ ≈ 94.2 cm³. Half as high: 15π cm³ ≈ 47.1 cm³.`
    },
    deeper: {
      de: 'Querschnitte unserer Pyramide in der Höhe z über der Grundfläche: Die Seitenlänge ist 6 cm · (10 cm − z) / 10 cm. Bei z = 5 cm sind das 3 cm, die Fläche also 9 cm², ein Viertel von 36 cm². Allgemein gilt für die Querschnittsfläche A(z) = G · ((h − z) / h)². Sie hängt nur von G, h und z ab. Genau deshalb darf man nach Cavalieri Form und Lage der Spitze wechseln.',
      zh: '我们的棱锥在底面上方高度 z 处的截面：边长为 6 cm · (10 cm − z) / 10 cm。z = 5 cm 时是 3 cm，面积 9 cm²，即 36 cm² 的四分之一。一般地，截面积 A(z) = G · ((h − z) / h)²。它只取决于 G、h 和 z，所以按祖暅原理，可以改变底面形状和顶点的位置。',
      en: 'Cross-sections of our pyramid at height z above the base: the side length is 6 cm · (10 cm − z) / 10 cm. At z = 5 cm this is 3 cm, so the area is 9 cm², a quarter of 36 cm². In general the cross-section area is A(z) = G · ((h − z) / h)². It depends only on G, h and z. This is why, by Cavalieri, you may change the shape of the base and the position of the apex.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Dreieck ist halb so groß wie das Rechteck, also ist die Pyramide halb so groß wie das Prisma.“', zh: '“三角形是长方形的一半，所以棱锥是棱柱的一半。”', en: '"A triangle is half the rectangle, so the pyramid is half the prism."' },
      fix: {
        de: 'Das Dreieck mit ½ gehört zur Ebene. Im Raum verjüngt sich die Pyramide in zwei Richtungen zugleich, in Breite und Tiefe. Zur Spitze hin werden die Querschnitte also viel schneller klein, und es bleibt nur ein Drittel.',
        zh: '“一半”是平面上三角形的结论。在空间里，棱锥在宽和深两个方向同时收窄，越靠近顶点，截面积缩小得越厉害，所以只剩三分之一。',
        en: 'The half belongs to the triangle in the plane. In space the pyramid narrows in two directions at once, width and depth. So its cross-sections become small much faster towards the apex, and only one third is left.'
      }
    },
    {
      claim: { de: '„Für h nehme ich die schräge Linie an der Seite.“', zh: '“h 就用侧面上那条斜线的长度。”', en: '"For h I take the slanting line on the side."' },
      fix: {
        de: 'h steht senkrecht auf der Grundfläche. Bei der geraden Pyramide aus dem Labor ist h = 10 cm, die Höhe eines Seitendreiecks dagegen √(3² + 10²) cm ≈ 10,4 cm.',
        zh: 'h 要垂直于底面。实验中的正棱锥 h = 10 cm，而侧面三角形的高是 √(3² + 10²) cm ≈ 10.4 cm。',
        en: 'h is perpendicular to the base. For the right pyramid from the lab h = 10 cm, whereas the height of a side triangle is √(3² + 10²) cm ≈ 10.4 cm.'
      }
    },
    {
      claim: { de: '„Steht das Wasser in einem Kegel mit der Spitze nach unten halb so hoch, ist er halb voll.“', zh: '“尖朝下的圆锥里水面到一半高，就是装了一半。”', en: '"If the water in an upside-down cone reaches half the height, it is half full."' },
      fix: {
        de: 'Der Wasserkegel hat dann halbe Höhe **und** halben Radius. Sein Volumen ist nur (½)³ = ⅛ des ganzen Kegels. Anders in der Frage aus dem Labor: Dort war nur die Höhe halbiert, die Grundfläche blieb gleich.',
        zh: '这时水形成的小圆锥，高是一半，**而且**半径也是一半。它的体积只有整个圆锥的 (½)³ = ⅛。实验里的问题不同：那里只有高减半，底面不变。',
        en: 'The cone of water then has half the height **and** half the radius. Its volume is only (½)³ = ⅛ of the whole cone. The lab question was different: there only the height was halved and the base stayed the same.'
      }
    },
    {
      claim: { de: '„Doppelter Radius heißt beim Kegel doppeltes Volumen.“', zh: '“圆锥的半径加倍，体积就加倍。”', en: '"Twice the radius means twice the volume of a cone."' },
      fix: {
        de: 'Der Radius steht im Quadrat: (2r)² = 4r². Bei gleicher Höhe wird das Volumen viermal so groß. Proportional ist das Volumen zur Höhe (bei festem G), nicht zum Radius.',
        zh: '公式里是半径的平方：(2r)² = 4r²。高不变时，体积变为四倍。体积与高[[proportional]]（G 固定时），与半径并不成正比。',
        en: 'The radius is squared: (2r)² = 4r². At the same height the volume becomes four times as large. The volume is [[proportional]] to the height (for fixed G), not to the radius.'
      }
    }
  ],
  life: {
    de: `**Cheops-Pyramide:** Mit etwa 230 m Seitenlänge und ursprünglich etwa 146 m Höhe hatte sie ein Volumen von rund 2,6 Millionen m³.

**Sandhaufen:** Schüttet man Sand auf eine freie ebene Fläche, entsteht ungefähr ein Kegel. Mit r = 2 m und h = 1,2 m sind das ⅓ · π · 4 m² · 1,2 m ≈ 5,0 m³. So schätzt man Vorräte, ohne sie umzuschaufeln.

**Turmdächer:** Viele Kirchtürme tragen eine Pyramide oder einen Kegel. Wer wissen will, wie viel Luft darunter ist, rechnet mit dem Drittel. Für die Dachdecker zählt dagegen die Fläche außen.

Um diese Fläche geht es in der nächsten Lektion **Pyramide: Netz und Oberfläche**.`,
    zh: `**胡夫金字塔：** 底面边长约 230 m，原高约 146 m，体积约 260 万 m³。

**沙堆：** 把沙子倒在空旷的平地上，会堆成近似圆锥的形状。若 r = 2 m、h = 1.2 m，体积就是 ⅓ · π · 4 m² · 1.2 m ≈ 5.0 m³。这样不用一铲一铲地量，就能估计存量。

**塔顶：** 许多教堂的塔顶是棱锥或圆锥形。想知道下面有多少空间，就要用到三分之一。而铺屋顶的工人关心的是外面的面积。

这个面积正是下一课**棱锥：展开图与表面积**的内容。`,
    en: `**Great Pyramid of Giza:** with sides of about 230 m and an original height of about 146 m it had a volume of roughly 2.6 million m³.

**Sand heaps:** sand poured onto an open level surface forms roughly a cone. With r = 2 m and h = 1.2 m this is ⅓ · π · 4 m² · 1.2 m ≈ 5.0 m³. So you can estimate stocks without shovelling them over.

**Spires:** many church towers carry a pyramid or a cone. To find how much air is underneath, you use the one third. Roofers, however, care about the area outside.

That area is the topic of the next lesson, **Pyramid: net and surface**.`
  },
  quiz: [
    {
      q: { de: 'Eine Pyramide und ein Prisma haben dieselbe Grundfläche und dasselbe Volumen. Das Prisma ist 4 cm hoch. Wie hoch ist die Pyramide?', zh: '一个棱锥和一个棱柱的底面积相同，体积也相同。棱柱高 4 cm。棱锥有多高？', en: 'A pyramid and a prism have the same base area and the same volume. The prism is 4 cm high. How high is the pyramid?' },
      options: [
        { de: '12 cm', zh: '12 cm', en: '12 cm' },
        { de: '4 cm', zh: '4 cm', en: '4 cm' },
        { de: '8 cm', zh: '8 cm', en: '8 cm' }
      ],
      answer: 0,
      explain: { de: 'Aus ⅓ · G · h = G · 4 cm folgt h = 12 cm. Die dreifache Höhe gleicht das Drittel aus.', zh: '由 ⅓ · G · h = G · 4 cm 得 h = 12 cm。三倍的高抵消了三分之一。', en: 'From ⅓ · G · h = G · 4 cm follows h = 12 cm. Three times the height makes up for the one third.' }
    },
    {
      q: { de: 'Zwei Kegel haben die gleiche Höhe. Der eine hat den dreifachen Radius des anderen. Wie oft passt das Volumen des kleinen in den großen?', zh: '两个圆锥的高相同，一个的半径是另一个的三倍。大圆锥的体积是小圆锥的几倍？', en: 'Two cones have the same height. One has three times the radius of the other. How many times does the volume of the small one fit into the big one?' },
      options: [
        { de: '9-mal', zh: '9 倍', en: '9 times' },
        { de: '3-mal', zh: '3 倍', en: '3 times' },
        { de: '27-mal', zh: '27 倍', en: '27 times' }
      ],
      answer: 0,
      explain: { de: 'Der Radius steht im Quadrat: 3² = 9. 27-mal wäre es, wenn auch die Höhe verdreifacht wäre.', zh: '半径要平方：3² = 9。只有高也变成 3 倍时才是 27 倍。', en: 'The radius is squared: 3² = 9. It would be 27 times only if the height were tripled too.' }
    },
    {
      q: { de: 'Zwei Pyramiden haben gleich große quadratische Grundflächen und die gleiche Höhe. Bei der einen liegt die Spitze über der Mitte, bei der anderen über einer Ecke. Was gilt?', zh: '两个棱锥的正方形底面一样大，高也相同。一个的顶点在底面中心正上方，另一个在底面一个角的正上方。哪个说法正确？', en: 'Two pyramids have square bases of equal size and the same height. One has its apex above the centre, the other above a corner. Which is true?' },
      options: [
        { de: 'Beide haben das gleiche Volumen.', zh: '两者体积相同。', en: 'Both have the same volume.' },
        { de: 'Die mit der Spitze über der Mitte ist größer.', zh: '顶点在中心上方的更大。', en: 'The one with the apex above the centre is larger.' },
        { de: 'Die mit der Spitze über der Ecke ist größer.', zh: '顶点在角上方的更大。', en: 'The one with the apex above the corner is larger.' }
      ],
      answer: 0,
      explain: { de: 'In jeder Höhe sind die Querschnittsquadrate gleich groß. Nach Cavalieri sind dann auch die Volumina gleich.', zh: '在每一高度，两个截面正方形都一样大。按祖暅原理，体积相等。', en: 'At every height the cross-section squares are equally large. By Cavalieri the volumes are equal.' }
    }
  ],
  ledger: [
    { v: 360, calc: () => 6 * 6 * 10, note: 'prism' },
    { v: 36, calc: () => 6 * 6, note: 'base area' },
    { v: 120, calc: () => 360 / 3, note: 'pyramid' },
    { v: 240, calc: () => 2 * 120, note: 'after two pourings' },
    { v: 94.2, calc: () => Math.PI * 9 * 10 / 3, note: 'cone h = 10' },
    { v: 282.7, calc: () => Math.PI * 9 * 10, note: 'cylinder' },
    { v: 47.1, calc: () => Math.PI * 9 * 5 / 3, note: 'cone h = 5' },
    { v: 216, calc: () => 6 ** 3, note: 'cube' },
    { v: 72, calc: () => 6 ** 3 / 3, note: 'cube pyramid' },
    { v: 30, calc: () => 9 * 10 / 3, note: 'cone in multiples of pi' },
    { v: 15, calc: () => 9 * 5 / 3, note: 'half cone in multiples of pi' },
    { v: 9, calc: () => (6 * (10 - 5) / 10) ** 2, note: 'cross-section at z = 5' },
    { v: 10.4, calc: () => Math.sqrt(3 ** 2 + 10 ** 2), note: 'slant height of side triangle' },
    { v: 2600000, calc: () => Math.round(230 ** 2 * 146 / 3 / 1e5) * 1e5, note: 'Cheops, rounded' },
    { v: 230, calc: () => 230, note: 'Cheops side' },
    { v: 146, calc: () => 146, note: 'Cheops height' },
    { v: 1.2, calc: () => 1.2, note: 'sand cone height' },
    { v: 5.0, calc: () => Math.PI * 4 * 1.2 / 3, note: 'sand cone' },
    { v: 12, calc: () => 3 * 4, note: 'quiz 1' },
    { v: 9, calc: () => 3 ** 2, note: 'quiz 2' },
    { v: 27, calc: () => 3 ** 3, note: 'quiz 2 wrong' }
  ]
});
