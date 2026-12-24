/* G-C21 · Wissen: Pyramide: Netz und Oberfläche / 棱锥：展开图与表面积 / Pyramid: net and surface area */
Lab.deep({
  id: 'G-C21',
  lead: {
    de: 'Eine quadratische [[pyramide|Pyramide]] lässt sich zu einem [[netz|Netz]] aufklappen: ein Quadrat und vier Dreiecke. Ihre [[oberflaeche|Oberfläche]] ist die Summe dieser fünf Flächen. Dafür brauchst du die [[seitenhoehe|Seitenhöhe]] h_s, und die findest du mit dem [[satz_des_pythagoras|Satz des Pythagoras]].',
    zh: '正四[[pyramide|棱锥]]可以展开成[[netz|展开图]]：一个正方形和四个三角形。它的[[oberflaeche|表面积]]就是这五个面的面积之和。为此需要[[seitenhoehe|侧面高]] h_s，而它要用[[satz_des_pythagoras|勾股定理]]求出。',
    en: 'A square [[pyramide|pyramid]] can be unfolded into a [[netz|net]]: one square and four triangles. Its [[oberflaeche|surface area]] is the sum of these five areas. For that you need the [[seitenhoehe|slant height]] h_s, and you find it with [[satz_des_pythagoras|Pythagoras’ theorem]].'
  },
  seen: {
    de: `Im Labor stand eine Pyramide mit blauer Grundfläche und vier ockergelben Seitenflächen. Die **Grundkante a** ist eine Seite des Quadrats. Die **Höhe h** führt von der Spitze senkrecht hinab zur Mitte der Grundfläche.

Am Anfang war das Netz zu sehen, bei a = 6 cm und h = 4 cm: in der Mitte das Quadrat, an jeder seiner Seiten ein gleichschenkliges Dreieck, wie bei einem Stern mit vier Zacken. Dann hast du geschätzt, ob h_s größer oder kleiner als h ist. Die Antwort: immer größer.

In der ersten Aufgabe hast du a = 6 cm und h = 4 cm eingestellt und mit **Netz aufklappen** die Dreiecke flach gelegt. Die Anzeige nannte h_s = 5 cm und O = 96 cm².

In der zweiten Aufgabe hast du a = 10 cm eingestellt und die Höhe gesucht, bei der h_s = 13 cm ist. Beim Verstellen von h ändern sich Seitenhöhe und Oberfläche (auf eine Nachkommastelle gerundet):

<table><tr><th>h</th><th>h_s</th><th>O</th></tr><tr><td>3 cm</td><td>5,8 cm</td><td>216,6 cm²</td></tr><tr><td>6 cm</td><td>7,8 cm</td><td>256,2 cm²</td></tr><tr><td>9 cm</td><td>10,3 cm</td><td>305,9 cm²</td></tr><tr><td>12 cm</td><td>13 cm</td><td>360 cm²</td></tr></table>

Gefunden hast du h = 12 cm. In jeder Zeile ist h_s größer als h. Im **Diagramm** unter der 3D-Ansicht siehst du einen Schnitt durch die Pyramide: Dort bilden h, a/2 und h_s ein rechtwinkliges Dreieck.`,
    zh: `实验室里有一个棱锥，底面是蓝色的，四个侧面是土黄色的。**底边 a** 是正方形的一条边。**高 h** 从顶点垂直向下，指向底面的中心。

开始时显示的是展开图（a = 6 cm，h = 4 cm）：中间是正方形，它的每条边上接着一个等腰三角形，像一颗四角星。然后你猜了 h_s 比 h 大还是小。答案是：总是更大。

第一个任务里，你设置 a = 6 cm、h = 4 cm，并用**展开成展开图**把三角形摊平。读数显示 h_s = 5 cm，O = 96 cm²。

第二个任务里，你设置 a = 10 cm，然后找出使 h_s = 13 cm 的高。调节 h 时，侧面高和表面积都跟着变化（保留一位小数）：

<table><tr><th>h</th><th>h_s</th><th>O</th></tr><tr><td>3 cm</td><td>5.8 cm</td><td>216.6 cm²</td></tr><tr><td>6 cm</td><td>7.8 cm</td><td>256.2 cm²</td></tr><tr><td>9 cm</td><td>10.3 cm</td><td>305.9 cm²</td></tr><tr><td>12 cm</td><td>13 cm</td><td>360 cm²</td></tr></table>

你找到的是 h = 12 cm。每一行里 h_s 都大于 h。在 3D 视图下方的**图表**里可以看到棱锥的截面：h、a/2 和 h_s 在那里组成一个直角三角形。`,
    en: `In the lab there was a pyramid with a blue base and four ochre side faces. The **base edge a** is one side of the square. The **height h** runs from the apex straight down to the centre of the base.

At the start you saw the net, with a = 6 cm and h = 4 cm: the square in the middle and an isosceles triangle on each of its sides, like a star with four points. Then you guessed whether h_s is larger or smaller than h. The answer: always larger.

In the first task you set a = 6 cm and h = 4 cm and laid the triangles flat with **Unfold the net**. The readout gave h_s = 5 cm and O = 96 cm².

In the second task you set a = 10 cm and looked for the height at which h_s = 13 cm. When you change h, the slant height and the surface change (rounded to one decimal place):

<table><tr><th>h</th><th>h_s</th><th>O</th></tr><tr><td>3 cm</td><td>5.8 cm</td><td>216.6 cm²</td></tr><tr><td>6 cm</td><td>7.8 cm</td><td>256.2 cm²</td></tr><tr><td>9 cm</td><td>10.3 cm</td><td>305.9 cm²</td></tr><tr><td>12 cm</td><td>13 cm</td><td>360 cm²</td></tr></table>

You found h = 12 cm. In every row h_s is larger than h. In the **Diagram** below the 3D view you see a section through the pyramid: there h, a/2 and h_s form a right-angled triangle.`
  },
  why: {
    de: `**Aufklappen ändert keine Fläche.** Beim Aufklappen drehst du jede Seitenfläche um eine Grundkante, bis sie flach liegt. Dabei wird nichts gedehnt und nichts abgeschnitten. Also ist die Oberfläche genau so groß wie die Fläche des Netzes.

**Die vier Dreiecke sind deckungsgleich.** Die Spitze liegt genau über der Mitte des Quadrats, und die Mitte ist von allen vier Ecken gleich weit entfernt. Nach Pythagoras sind deshalb auch die vier Kanten von der Spitze zu den Ecken gleich lang. Jedes Seitendreieck hat also zwei dieser Kanten und die Grundseite a.

**Wo liegt die Höhe eines Dreiecks?** Verbinde die Spitze mit dem Mittelpunkt einer Grundkante. So entstehen zwei Teildreiecke. Ihre Seiten sind paarweise gleich lang, also sind sie deckungsgleich. Ihre beiden Winkel am Mittelpunkt sind gleich groß und ergeben zusammen 180°, jeder ist also 90°. Diese Strecke steht senkrecht auf der Kante: Sie ist die Seitenhöhe h_s.

**Das versteckte Dreieck.** Im Inneren der Pyramide gehst du von der Mitte des Quadrats senkrecht hinauf zur Spitze (h). Von der Mitte gehst du auch waagerecht zum Mittelpunkt einer Kante. Dieser Weg ist halb so lang wie die Quadratseite, also a/2. Die Höhe steht senkrecht auf der Grundfläche, deshalb ist der Winkel in der Mitte ein rechter. Die dritte Seite ist h_s, die [[hypotenuse|Hypotenuse]]. Nach Pythagoras gilt h_s² = h² + (a/2)².

**Warum ist h_s immer größer als h?** Zu h² kommt (a/2)² hinzu, und das ist größer als null. Also ist h_s² größer als h², und damit h_s größer als h. Das ist wie bei einer schräg angelehnten Leiter: Sie muss länger sein als die Höhe, die sie erreicht.`,
    zh: `**展开不改变面积。** 展开时，你把每个侧面绕着底边转动，直到它摊平。这个过程中没有拉伸，也没有剪掉任何部分。所以表面积正好等于展开图的面积。

**四个三角形全等。** 顶点正好位于正方形中心的上方，而中心到四个角的距离相等。由勾股定理可知，从顶点到四个角的四条棱也一样长。所以每个侧面三角形都由两条这样的棱和底边 a 组成。

**三角形的高在哪里？** 把棱锥顶点和一条底边的中点连起来，得到两个小三角形，它们三边对应相等，所以全等。它们在中点处的两个角相等，合起来是 180°，因此每个都是 90°。这条线段垂直于底边：它就是侧面高 h_s。

**藏在里面的三角形。** 在棱锥内部，从正方形中心垂直向上走到顶点（h）。再从中心水平走到一条边的中点，这段路是正方形边长的一半，即 a/2。高垂直于底面，所以中心处的角是直角。第三条边是 h_s，也就是[[hypotenuse|斜边]]。由勾股定理：h_s² = h² + (a/2)²。

**为什么 h_s 总是大于 h？** 在 h² 上又加了 (a/2)²，而它大于零。所以 h_s² 大于 h²，从而 h_s 大于 h。这就像斜靠着的梯子：它必须比它够到的高度长。`,
    en: `**Unfolding changes no area.** When you unfold, you turn each side face about a base edge until it lies flat. Nothing is stretched and nothing is cut off. So the surface area is exactly the area of the net.

**The four triangles are congruent.** The apex lies exactly above the centre of the square, and the centre is equally far from all four corners. By Pythagoras, the four edges from the apex to the corners are therefore equally long too. So each side triangle has two of these edges and the base a.

**Where is the height of a triangle?** Join the apex to the midpoint of a base edge. This gives two smaller triangles. Their sides are equal in pairs, so they are congruent. Their two angles at the midpoint are equal and add up to 180°, so each is 90°. This segment is perpendicular to the edge: it is the slant height h_s.

**The hidden triangle.** Inside the pyramid, go from the centre of the square straight up to the apex (h). From the centre also go horizontally to the midpoint of an edge. This path is half as long as the side of the square, so a/2. The height is perpendicular to the base, so the angle at the centre is a right angle. The third side is h_s, the [[hypotenuse|hypotenuse]]. By Pythagoras h_s² = h² + (a/2)².

**Why is h_s always larger than h?** (a/2)² is added to h², and it is greater than zero. So h_s² is greater than h², and therefore h_s is greater than h. It is like a ladder leaning at a slant: it must be longer than the height it reaches.`
  },
  formula: {
    intro: {
      de: 'Für eine gerade quadratische Pyramide (die Spitze liegt über der Mitte des Quadrats) gilt:',
      zh: '对于正四棱锥（顶点在正方形中心的正上方）有：',
      en: 'For a right square pyramid (the apex lies above the centre of the square):'
    },
    eq: 'h_s = √(h² + (a/2)²)    M = 4 · ½ · a · h_s = 2 · a · h_s    O = a² + M',
    read: {
      de: 'h s ist die Wurzel aus h Quadrat plus a halbe zum Quadrat. M ist zwei mal a mal h s. O ist a Quadrat plus M.',
      zh: 'h s 等于 h 的平方加二分之 a 的平方，再开平方根。M 等于二乘 a 乘 h s。O 等于 a 的平方加 M。',
      en: 'h s is the square root of h squared plus a over two, squared. M is two times a times h s. O is a squared plus M.'
    },
    symbols: [
      ['a', { de: 'Grundkante, Seite des Quadrats (cm)', zh: '底边，正方形的边长（cm）', en: 'base edge, side of the square (cm)' }],
      ['h', { de: '[[koerperhoehe|Höhe]] der Pyramide (cm)', zh: '棱锥的[[koerperhoehe|高]]（cm）', en: '[[koerperhoehe|height]] of the pyramid (cm)' }],
      ['h_s', { de: 'Seitenhöhe, Höhe eines Seitendreiecks (cm)', zh: '侧面高，即侧面三角形的高（cm）', en: 'slant height, height of a side triangle (cm)' }],
      ['M', { de: '[[mantelflaeche|Mantelfläche]]: die vier Dreiecke zusammen (cm²)', zh: '[[mantelflaeche|侧面积]]：四个三角形之和（cm²）', en: '[[mantelflaeche|lateral surface]]: the four triangles together (cm²)' }],
      ['O', { de: 'Oberfläche: Grundfläche und Mantel (cm²)', zh: '表面积：底面积加侧面积（cm²）', en: 'surface area: base plus lateral surface (cm²)' }]
    ],
    example: {
      de: `**a = 6 cm, h = 4 cm**

1. Halbe Grundkante: a/2 = 3 cm.
2. h_s = √(4² + 3²) cm = √25 cm = 5 cm.
3. Ein Dreieck: ½ · 6 cm · 5 cm = 15 cm².
4. Mantel: M = 4 · 15 cm² = 60 cm².
5. Oberfläche: O = 36 cm² + 60 cm² = 96 cm².`,
      zh: `**a = 6 cm，h = 4 cm**

1. 底边的一半：a/2 = 3 cm。
2. h_s = √(4² + 3²) cm = √25 cm = 5 cm。
3. 一个三角形：½ · 6 cm · 5 cm = 15 cm²。
4. 侧面积：M = 4 · 15 cm² = 60 cm²。
5. 表面积：O = 36 cm² + 60 cm² = 96 cm²。`,
      en: `**a = 6 cm, h = 4 cm**

1. Half the base edge: a/2 = 3 cm.
2. h_s = √(4² + 3²) cm = √25 cm = 5 cm.
3. One triangle: ½ · 6 cm · 5 cm = 15 cm².
4. Lateral surface: M = 4 · 15 cm² = 60 cm².
5. Surface area: O = 36 cm² + 60 cm² = 96 cm².`
    },
    deeper: {
      de: 'Rückwärts gerechnet: Sind a und h_s bekannt, dann ist h = √(h_s² − (a/2)²). Für a = 10 cm und h_s = 13 cm ergibt das h = √(169 − 25) cm = 12 cm. Ist statt h_s die Oberfläche O gegeben, findest du zuerst h_s = (O − a²) : (2 · a).',
      zh: '反过来算：已知 a 和 h_s 时，h = √(h_s² − (a/2)²)。当 a = 10 cm、h_s = 13 cm 时，h = √(169 − 25) cm = 12 cm。如果给出的是 O，可以先求 h_s = (O − a²) ÷ (2 · a)。',
      en: 'Working backwards: if a and h_s are known, then h = √(h_s² − (a/2)²). For a = 10 cm and h_s = 13 cm this gives h = √(169 − 25) cm = 12 cm. If O is given instead of h_s, first find h_s = (O − a²) ÷ (2 · a).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Höhe eines Seitendreiecks ist die Höhe h der Pyramide.“', zh: '“侧面三角形的高就是棱锥的高 h。”', en: '"The height of a side triangle is the height h of the pyramid."' },
      fix: {
        de: 'h steht senkrecht im Inneren, h_s liegt schräg auf der Seitenfläche. Bei a = 6 cm und h = 4 cm käme mit h nur 84 cm² statt 96 cm² heraus.',
        zh: 'h 在内部竖直向上，h_s 斜着贴在侧面上。当 a = 6 cm、h = 4 cm 时，用 h 计算只得到 84 cm²，而正确值是 96 cm²。',
        en: 'h stands upright inside, h_s lies at a slant on the side face. With a = 6 cm and h = 4 cm, using h would give only 84 cm² instead of 96 cm².'
      }
    },
    {
      claim: { de: '„h_s ist die Kante von der Spitze zu einer Ecke.“', zh: '“h_s 就是从顶点到底面一个角的棱。”', en: '"h_s is the edge from the apex to a corner."' },
      fix: {
        de: 'h_s endet in der **Mitte** einer Grundkante. Die Seitenkante zur Ecke ist länger: Für a = 6 cm, h = 4 cm ist sie √(5² + 3²) cm ≈ 5,8 cm, h_s nur 5 cm.',
        zh: 'h_s 的终点是底边的**中点**。通向角的侧棱更长：当 a = 6 cm、h = 4 cm 时，侧棱是 √(5² + 3²) cm ≈ 5.8 cm，而 h_s 只有 5 cm。',
        en: 'h_s ends at the **midpoint** of a base edge. The side edge to a corner is longer: for a = 6 cm, h = 4 cm it is √(5² + 3²) cm ≈ 5.8 cm, while h_s is only 5 cm.'
      }
    },
    {
      claim: { de: '„Mantel und Oberfläche sind dasselbe.“', zh: '“侧面积和表面积是一回事。”', en: '"Lateral surface and surface area are the same."' },
      fix: {
        de: 'Zum Mantel gehören nur die vier Dreiecke, zur Oberfläche auch das Quadrat unten. Für a = 6 cm, h = 4 cm sind das 60 cm² und 96 cm².',
        zh: '侧面只包括四个三角形，表面积还要加上底下的正方形。当 a = 6 cm、h = 4 cm 时，分别是 60 cm² 和 96 cm²。',
        en: 'The lateral surface consists of the four triangles only; the surface area includes the square at the bottom too. For a = 6 cm, h = 4 cm these are 60 cm² and 96 cm².'
      }
    },
    {
      claim: { de: '„Doppelte Höhe bedeutet doppelte Oberfläche.“', zh: '“高加倍，表面积也加倍。”', en: '"Twice the height means twice the surface area."' },
      fix: {
        de: 'Das Quadrat bleibt gleich, und auch h_s verdoppelt sich nicht. Für a = 6 cm wächst O von 96 cm² (h = 4 cm) nur auf etwa 138,5 cm² (h = 8 cm).',
        zh: '正方形不变，h_s 也不会加倍。当 a = 6 cm 时，O 从 96 cm²（h = 4 cm）只增大到约 138.5 cm²（h = 8 cm）。',
        en: 'The square stays the same, and h_s does not double either. For a = 6 cm, O grows from 96 cm² (h = 4 cm) only to about 138.5 cm² (h = 8 cm).'
      }
    }
  ],
  life: {
    de: `**Zeltdächer:** Manche Türme und Pavillons haben ein Dach in Form einer quadratischen Pyramide. Wer es decken will, braucht nur die Mantelfläche, denn die Grundfläche wird nicht gedeckt. Ein Dach mit a = 8 m und h = 3 m hat h_s = 5 m und M = 80 m². Überstände und Verschnitt kommen noch dazu.

**Basteln und Verpacken:** Eine pyramidenförmige Schachtel entsteht aus einem flachen Stück Karton. Zeichne das Netz, gib Klebelaschen dazu, schneide es aus und falte es. Die Höhe der Dreiecke ist dabei h_s, nicht h.

Als Nächstes klappst du einen runden Körper mit Spitze auf, den Kegel: in der Lektion **Der Kegelmantel: ein Hut aus einem Kreisausschnitt**.`,
    zh: `**四角攒尖顶：** 有些塔楼和亭子的屋顶是正四棱锥形。铺屋顶只需要侧面积，因为底面不用铺。一个 a = 8 m、h = 3 m 的屋顶，h_s = 5 m，M = 80 m²。实际用料还要加上屋檐伸出部分和裁剪损耗。

**手工与包装：** 棱锥形的盒子是用一张平的硬纸板做成的。画出展开图，加上粘贴边，剪下来再折起。画三角形时用的高是 h_s，不是 h。

下一课要展开一个带尖顶的圆形立体——圆锥：**圆锥侧面：用扇形做帽子**。`,
    en: `**Pyramid roofs:** some towers and pavilions have a roof shaped like a square pyramid. To cover it you only need the lateral surface, because the base is not covered. A roof with a = 8 m and h = 3 m has h_s = 5 m and M = 80 m². Overhangs and offcuts come on top of that.

**Crafts and packaging:** a pyramid-shaped box is made from a flat piece of card. Draw the net, add glue tabs, cut it out and fold it. The height of the triangles is h_s, not h.

Next you unfold a round solid with a tip, the cone: in the lesson **The lateral surface of a cone: a hat from a sector**.`
  },
  quiz: [
    {
      q: { de: 'Eine quadratische Pyramide hat a = 12 cm und h = 8 cm, die Spitze liegt über der Mitte. Wie groß ist ihre Oberfläche?', zh: '一个正四棱锥 a = 12 cm，h = 8 cm，顶点在底面中心正上方。它的表面积是多少？', en: 'A square pyramid has a = 12 cm and h = 8 cm, with the apex above the centre. What is its surface area?' },
      options: [
        { de: '384 cm²', zh: '384 cm²', en: '384 cm²' },
        { de: '336 cm²', zh: '336 cm²', en: '336 cm²' },
        { de: '240 cm²', zh: '240 cm²', en: '240 cm²' }
      ],
      answer: 0,
      explain: { de: 'h_s = √(8² + 6²) cm = 10 cm; O = 144 cm² + 2 · 12 · 10 cm² = 384 cm². 240 cm² ist nur der Mantel, bei 336 cm² wurde mit h statt h_s gerechnet.', zh: 'h_s = √(8² + 6²) cm = 10 cm；O = 144 cm² + 2 · 12 · 10 cm² = 384 cm²。240 cm² 只是侧面积，336 cm² 是误用了 h。', en: 'h_s = √(8² + 6²) cm = 10 cm; O = 144 cm² + 2 · 12 · 10 cm² = 384 cm². 240 cm² is only the lateral surface, 336 cm² comes from using h instead of h_s.' }
    },
    {
      q: { de: 'Eine gerade quadratische Pyramide hat a = 16 cm und h_s = 17 cm. Wie hoch ist sie?', zh: '一个正四棱锥 a = 16 cm，h_s = 17 cm。它的高是多少？', en: 'A right square pyramid has a = 16 cm and h_s = 17 cm. How high is it?' },
      options: [
        { de: '15 cm', zh: '15 cm', en: '15 cm' },
        { de: '9 cm', zh: '9 cm', en: '9 cm' },
        { de: 'etwa 18,8 cm', zh: '约 18.8 cm', en: 'about 18.8 cm' }
      ],
      answer: 0,
      explain: { de: 'h_s ist die Hypotenuse: h = √(17² − 8²) cm = √225 cm = 15 cm. Längen darf man nicht einfach abziehen, und h muss kürzer als h_s sein.', zh: 'h_s 是斜边：h = √(17² − 8²) cm = √225 cm = 15 cm。长度不能直接相减，而且 h 必须比 h_s 短。', en: 'h_s is the hypotenuse: h = √(17² − 8²) cm = √225 cm = 15 cm. You cannot simply subtract the lengths, and h must be shorter than h_s.' }
    },
    {
      q: { de: 'Die Höhe h einer geraden quadratischen Pyramide bleibt gleich, die Grundkante a wird größer. Was passiert mit h_s?', zh: '正四棱锥的高 h 不变，底边 a 变大。h_s 会怎样？', en: 'The height h of a right square pyramid stays the same and the base edge a gets larger. What happens to h_s?' },
      options: [
        { de: 'h_s wird größer.', zh: 'h_s 变大。', en: 'h_s gets larger.' },
        { de: 'h_s bleibt gleich.', zh: 'h_s 不变。', en: 'h_s stays the same.' },
        { de: 'h_s wird kleiner.', zh: 'h_s 变小。', en: 'h_s gets smaller.' }
      ],
      answer: 0,
      explain: { de: 'In h_s² = h² + (a/2)² wächst der zweite Summand. Also wächst auch h_s.', zh: '在 h_s² = h² + (a/2)² 中第二项变大，所以 h_s 也变大。', en: 'In h_s² = h² + (a/2)² the second term grows. So h_s grows too.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => Math.hypot(4, 3), note: 'h_s a=6 h=4' },
    { v: 96, calc: () => 36 + 2 * 6 * 5, note: 'O a=6 h=4' },
    { v: 5.8, calc: () => Math.round(Math.hypot(3, 5) * 10) / 10, note: 'h_s a=10 h=3' },
    { v: 216.6, calc: () => Math.round((100 + 20 * Math.hypot(3, 5)) * 10) / 10, note: 'O a=10 h=3' },
    { v: 7.8, calc: () => Math.round(Math.hypot(6, 5) * 10) / 10, note: 'h_s a=10 h=6' },
    { v: 256.2, calc: () => Math.round((100 + 20 * Math.hypot(6, 5)) * 10) / 10, note: 'O a=10 h=6' },
    { v: 10.3, calc: () => Math.round(Math.hypot(9, 5) * 10) / 10, note: 'h_s a=10 h=9' },
    { v: 305.9, calc: () => Math.round((100 + 20 * Math.hypot(9, 5)) * 10) / 10, note: 'O a=10 h=9' },
    { v: 13, calc: () => Math.hypot(12, 5), note: 'h_s a=10 h=12' },
    { v: 360, calc: () => 100 + 2 * 10 * 13, note: 'O a=10 h=12' },
    { v: 25, calc: () => 4 ** 2 + 3 ** 2, note: 'under root' },
    { v: 15, calc: () => 0.5 * 6 * 5, note: 'one triangle' },
    { v: 60, calc: () => 4 * 15, note: 'M' },
    { v: 36, calc: () => 6 ** 2, note: 'base' },
    { v: 169, calc: () => 13 ** 2, note: 'deeper' },
    { v: 84, calc: () => 36 + 2 * 6 * 4, note: 'wrong O with h' },
    { v: 5.8, calc: () => Math.round(Math.hypot(5, 3) * 10) / 10, note: 'side edge' },
    { v: 138.5, calc: () => Math.round((36 + 12 * Math.hypot(8, 3)) * 10) / 10, note: 'O a=6 h=8' },
    { v: 80, calc: () => 2 * 8 * Math.hypot(3, 4), note: 'roof M' },
    { v: 10, calc: () => Math.hypot(8, 6), note: 'quiz 1 h_s' },
    { v: 144, calc: () => 12 ** 2, note: 'quiz 1 base' },
    { v: 384, calc: () => 144 + 2 * 12 * 10, note: 'quiz 1' },
    { v: 336, calc: () => 144 + 2 * 12 * 8, note: 'quiz 1 wrong' },
    { v: 240, calc: () => 2 * 12 * 10, note: 'quiz 1 wrong' },
    { v: 15, calc: () => Math.sqrt(17 ** 2 - 8 ** 2), note: 'quiz 2' },
    { v: 225, calc: () => 17 ** 2 - 8 ** 2, note: 'quiz 2' },
    { v: 9, calc: () => 17 - 8, note: 'quiz 2 wrong' },
    { v: 18.8, calc: () => Math.round(Math.hypot(17, 8) * 10) / 10, note: 'quiz 2 wrong' }
  ]
});
