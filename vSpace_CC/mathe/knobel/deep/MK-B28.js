/* MK-B28 · Wissen: Zerlegen: Flächenformeln mit der Schere */
Lab.deep({
  id: 'MK-B28',
  lead: {
    de: 'Parallelogramm, Dreieck, Trapez: Alle Flächenformeln lassen sich mit einem einzigen Schnitt beweisen. Mit zwei Schnitten bekommt man sogar den Satz des Pythagoras.',
    zh: '平行四边形、三角形、梯形：所有面积公式只剪一刀就能证明。剪两刀，甚至能得到勾股定理。',
    en: 'Parallelogram, triangle, trapezium: all area formulas can be proved with a single cut. With two cuts you even get Pythagoras’ theorem.'
  },
  seen: {
    de: '<table><tr><th>Figur</th><th>Schnitte</th><th>neue Figur</th><th>Fläche</th></tr><tr><td>Parallelogramm, 8 und Höhe 5</td><td>1</td><td>Rechteck 8 × 5</td><td>40</td></tr><tr><td>Dreieck, 10 und Höhe 6</td><td>1</td><td>Parallelogramm, 10 und Höhe 3</td><td>30</td></tr><tr><td>Trapez, 8 und 4, Höhe 5</td><td>1</td><td>Parallelogramm, 12 und Höhe 2,5</td><td>30</td></tr><tr><td>Quadrate 4 und 3</td><td>2</td><td>Quadrat 5 × 5</td><td>25</td></tr></table>',
    zh: '<table><tr><th>图形</th><th>剪几刀</th><th>新图形</th><th>面积</th></tr><tr><td>平行四边形，底 8 高 5</td><td>1</td><td>长方形 8 × 5</td><td>40</td></tr><tr><td>三角形，底 10 高 6</td><td>1</td><td>平行四边形，底 10 高 3</td><td>30</td></tr><tr><td>梯形，8 和 4，高 5</td><td>1</td><td>平行四边形，底 12 高 2.5</td><td>30</td></tr><tr><td>边长 4 和 3 的正方形</td><td>2</td><td>正方形 5 × 5</td><td>25</td></tr></table>',
    en: '<table><tr><th>figure</th><th>cuts</th><th>new figure</th><th>area</th></tr><tr><td>parallelogram, 8 and height 5</td><td>1</td><td>rectangle 8 × 5</td><td>40</td></tr><tr><td>triangle, 10 and height 6</td><td>1</td><td>parallelogram, 10 and height 3</td><td>30</td></tr><tr><td>trapezium, 8 and 4, height 5</td><td>1</td><td>parallelogram, 12 and height 2.5</td><td>30</td></tr><tr><td>squares 4 and 3</td><td>2</td><td>square 5 × 5</td><td>25</td></tr></table>'
  },
  why: {
    de: '**Worauf beruht das Ganze?** Auf zwei Regeln. Bewegt man ein Stück, ändert sich seine Fläche nicht. Und die Fläche einer Figur ist die Summe ihrer Teile, wenn sie sich nicht überlappen. Mehr braucht man nicht.\n\n**Warum passt das Dreieck beim Parallelogramm?** Gegenüberliegende Seiten sind gleich lang und parallel. Verschiebt man das abgeschnittene Dreieck um die Länge der Grundseite, so fällt die linke Schräge genau auf die rechte. Unten und rechts bleiben rechte Winkel. Es ist also wirklich ein Rechteck.\n\n**Warum muss man beim Dreieck genau auf halber Höhe schneiden?** Die Spitze wird um das Ende des Schnitts gedreht, um 180°. Dabei klappt ihre schräge Kante auf den unteren Teil derselben Seite. Beide Stücke der Seite müssen gleich lang sein. Der Drehpunkt ist also die Seitenmitte, und der Schnitt ist die Mittellinie. Sie ist halb so lang wie die Grundseite, und die gedrehte Spitze ergänzt oben genau die fehlende Hälfte.\n\n**Was ist beim Trapez anders?** Nichts. Auch hier dreht man den oberen Teil um eine Seitenmitte. Unten liegen dann die lange und die kurze parallele Seite hintereinander. Ein Dreieck ist ein Trapez, dessen kurze Seite die Länge 0 hat.\n\n**Warum entsteht aus zwei Quadraten ein Quadrat?** Man trägt auf der Unterseite links die Strecke b ab. So entstehen zwei rechtwinklige Dreiecke mit den Katheten a und b. Sie sind deckungsgleich, also haben beide dieselbe Hypotenuse c. Nach dem Drehen hat die neue Figur vier Seiten der Länge c.\n\n**Und die rechten Winkel?** An der Schnittstelle unten treffen sich die beiden spitzen Winkel der Dreiecke. Zusammen sind sie 90°, denn in jedem rechtwinkligen Dreieck gilt das. Auf der geraden Linie bleiben also 180° − 90° = 90° für die Ecke des neuen Quadrats. Die beiden gedrehten Dreiecke drehen sich um genau 90°, darum sind auch die Ecken dort rechte Winkel.\n\n**Musterlösung: ein Viereck mit senkrechten Diagonalen.** „Ein Drachen hat die Diagonalen e = 10 cm und f = 6 cm. Zeige, dass seine Fläche 30 cm² ist. Wir zeichnen durch die Ecken Parallelen zu den Diagonalen. Es entsteht ein Rechteck mit den Seiten 10 cm und 6 cm. Die Diagonalen teilen es in vier kleinere Rechtecke. Jedes davon wird von einer Drachenseite in zwei deckungsgleiche Dreiecke zerlegt, eines innen und eines außen. Also ist innen genauso viel wie außen, und der Drachen hat die Hälfte von 60 cm², das sind 30 cm².“',
    zh: '**一切的基础是什么？** 两条规则。移动一块，它的面积不变。图形的面积是各部分面积之和，只要它们不重叠。不需要别的。\n\n**平行四边形中三角形为什么正好吻合？** 对边平行且相等。把剪下的三角形平移一个底边的长度，左边的斜边正好落到右边的斜边上。下面和右边仍是直角，所以确实是长方形。\n\n**三角形为什么必须在一半高度处剪？** 尖角绕切口的一端旋转 180°，它的斜边就翻到同一条边的下半段上。这条边的两段必须一样长，所以旋转中心是边的中点，切口就是中位线。它是底边的一半，翻下来的尖角正好补上上面缺的另一半。\n\n**梯形有什么不同？** 没有。同样把上面部分绕边的中点旋转。这时下面是长的和短的平行边首尾相接。三角形就是短边长度为 0 的梯形。\n\n**为什么两个正方形能变成一个？** 在底边从左边量出 b，就得到两个直角边为 a 和 b 的直角三角形。它们全等，所以斜边 c 相同。旋转之后，新图形有四条长为 c 的边。\n\n**直角从哪里来？** 在底边的切点处，两个三角形的两个锐角相遇。它们之和是 90°，因为每个直角三角形都如此。直线上就剩下 180° − 90° = 90° 给新正方形的角。两个三角形正好旋转 90°，所以那里的角也是直角。\n\n**标准解答：对角线垂直的四边形。** “筝形的对角线 e = 10 cm，f = 6 cm。证明它的面积是 30 cm²。过各顶点作对角线的平行线，得到边长 10 cm 和 6 cm 的长方形。对角线把它分成四个小长方形。每个小长方形又被筝形的一条边分成两个全等的三角形，一个在里面，一个在外面。所以里外一样多，筝形是 60 cm² 的一半，即 30 cm²。”',
    en: '**What is it all based on?** On two rules. If you move a piece, its area does not change. And the area of a figure is the sum of its parts if they do not overlap. You need no more than that.\n\n**Why does the triangle of the parallelogram fit?** Opposite sides are equally long and parallel. If you shift the triangle that was cut off by the length of the base, the left slant falls exactly onto the right one. At the bottom and on the right there are still right angles. So it really is a rectangle.\n\n**Why do you have to cut the triangle exactly at half the height?** The tip is turned around the end of the cut, by 180°. Its slanting edge then folds onto the lower part of the same side. Both pieces of the side have to be equally long. So the centre of rotation is the midpoint of the side, and the cut is the midline. It is half as long as the base, and the turned tip adds exactly the missing half at the top.\n\n**What is different in the trapezium?** Nothing. Here too you turn the upper part around a midpoint of a side. At the bottom the long and the short parallel side then lie one after the other. A triangle is a trapezium whose short side has the length 0.\n\n**Why does one square arise from two?** You mark off the length b on the base from the left. In this way two right-angled triangles with the short sides a and b arise. They are congruent, so both have the same hypotenuse c. After turning, the new figure has four sides of length c.\n\n**And the right angles?** At the cutting point at the bottom the two acute angles of the triangles meet. Together they are 90°, because that is so in every right-angled triangle. On the straight line 180° − 90° = 90° are left for the corner of the new square. The two triangles turn by exactly 90°, so the corners there are right angles too.\n\n**Model solution: a quadrilateral with diagonals at right angles.** “A kite has the diagonals e = 10 cm and f = 6 cm. Show that its area is 30 cm². We draw parallels to the diagonals through the corners. A rectangle with the sides 10 cm and 6 cm arises. The diagonals divide it into four smaller rectangles. Each of them is divided by a side of the kite into two congruent triangles, one inside and one outside. So there is as much inside as outside, and the kite has half of 60 cm², that is 30 cm².”'
  },
  formula: {
    intro: { de: 'Trapez mit den parallelen Seiten a und c und der Höhe h:', zh: '平行边为 a 和 c、高为 h 的梯形：', en: 'Trapezium with the parallel sides a and c and the height h:' },
    eq: { de: 'A = (a + c) · h : 2', zh: 'A = (a + c) × h ÷ 2', en: 'A = (a + c) · h : 2' },
    read: {
      de: 'Lege beide parallelen Seiten hintereinander und nimm die halbe Höhe.',
      zh: '把两条平行边接起来，再乘半高。',
      en: 'Put both parallel sides one after the other and take half the height.'
    },
    symbols: [
      ['a, c', { de: 'parallele Seiten', zh: '平行的两边', en: 'parallel sides' }],
      ['h', { de: 'Abstand der parallelen Seiten', zh: '平行边之间的距离', en: 'distance between the parallel sides' }]
    ],
    example: { de: 'a = 8, c = 4, h = 5: A = 12 · 5 : 2 = 30.', zh: 'a = 8，c = 4，h = 5：A = 12 × 5 ÷ 2 = 30。', en: 'a = 8, c = 4, h = 5: A = 12 · 5 : 2 = 30.' },
    deeper: {
      de: 'Für c = 0 wird daraus die Dreiecksformel, für c = a die des Parallelogramms. Es gilt sogar allgemein: **Je zwei Vielecke mit gleicher Fläche** lassen sich in endlich viele Stücke zerlegen, die zu beiden passen. Das wurde im 19. Jahrhundert bewiesen. Bei Körpern stimmt es nicht: Max Dehn zeigte 1900, dass man ein regelmäßiges Tetraeder nicht in einen Würfel mit gleichem Volumen umbauen kann.',
      zh: '当 c = 0 时就是三角形公式，c = a 时是平行四边形公式。甚至一般地成立：**任意两个面积相等的多边形**都能剪成有限多块，使它们拼成其中任何一个。这在 19 世纪得到证明。对立体则不成立：马克斯·德恩在 1900 年证明，正四面体不能切开重拼成体积相等的正方体。',
      en: 'For c = 0 it becomes the triangle formula, for c = a that of the parallelogram. It even holds in general: **any two polygons with equal area** can be cut into finitely many pieces that fit both. This was proved in the 19th century. For solids it is not true: in 1900 Max Dehn showed that a regular tetrahedron cannot be rebuilt into a cube of equal volume.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Umlegen bleibt auch der Umfang gleich.“', zh: '“移动之后周长也不变。”', en: '“In relaying the perimeter stays the same too.”' },
      fix: {
        de: 'Nein. Alte Kanten verschwinden im Inneren, und neue kommen an den Rand.',
        zh: '不。旧的边藏到里面，新的边露到外面。',
        en: 'No. Old edges vanish inside, and new ones come to the border.'
      }
    },
    {
      claim: { de: '„Fläche des Parallelogramms: Seite mal Seite.“', zh: '“平行四边形面积：边乘边。”', en: '“Area of the parallelogram: side times side.”' },
      fix: {
        de: 'Es zählt die Höhe, nicht die schräge Seite. Ein flach gedrücktes hat bei gleichen Seiten viel weniger Fläche.',
        zh: '要用高，不是斜边。同样的边长，压扁后面积小得多。',
        en: 'The height counts, not the slanting side. A flattened one has much less area with the same sides.'
      }
    },
    {
      claim: { de: '„Es sieht genau aus, also ist es bewiesen.“', zh: '“看上去正好，所以证明了。”', en: '“It looks exact, so it is proved.”' },
      fix: {
        de: 'Kleine Lücken sieht man nicht. Man muss Winkel und Längen begründen.',
        zh: '小缝隙看不出来。角度和长度都要说明理由。',
        en: 'Small gaps cannot be seen. You have to give reasons for angles and lengths.'
      }
    }
  ],
  life: {
    de: '**Schnittmuster:** Beim Schneidern dreht man Stoffteile, damit sie sich ergänzen und wenig Abfall entsteht.\n\n**Dächer:** Ein Walmdach besteht aus Trapezen und Dreiecken. Die Zahl der Ziegel berechnet man über ihre Flächen.\n\n**Zum Ausprobieren:** Schneide zwei verschieden große Quadrate aus Papier, lege sie nebeneinander und führe die beiden Schnitte selbst aus. Miss danach die vier Winkel der neuen Figur.\n\n**Aufgabe zum Weiterdenken:** Ein Rechteck ist 9 cm lang und 4 cm breit. Zerschneide es in zwei deckungsgleiche **Treppenstücke**, die zusammen ein Quadrat ergeben. Tipp: Wie lang ist die Seite des Quadrats, und um wie viel muss das Rechteck kürzer werden?',
    zh: '**裁剪：** 裁衣服时把布块转个方向，让它们互相补足，减少浪费。\n\n**屋顶：** 四坡屋顶由梯形和三角形组成，瓦片的数量就由面积算出。\n\n**动手试试：** 用纸剪两个大小不同的正方形，并排放好，自己剪这两刀。然后量一量新图形的四个角。\n\n**思考题：** 一个长方形长 9 cm、宽 4 cm。把它剪成两块全等的**阶梯形**，使它们拼成正方形。提示：正方形边长是多少？长方形要缩短多少？',
    en: '**Sewing patterns:** in tailoring you turn pieces of cloth so that they complement each other and little is wasted.\n\n**Roofs:** a hipped roof consists of trapeziums and triangles. The number of tiles is calculated from their areas.\n\n**Try it out:** cut two squares of different size from paper, put them next to each other and make the two cuts yourself. Then measure the four angles of the new figure.\n\n**A problem to think about:** a rectangle is 9 cm long and 4 cm wide. Cut it into two congruent **stair-shaped pieces** that together make a square. Hint: how long is the side of the square, and by how much does the rectangle have to become shorter?'
  },
  quiz: [
    {
      q: {
        de: 'Welche Höhe hat ein Dreieck mit 24 cm² Fläche über der Grundseite 8 cm?',
        zh: '面积 24 cm²、底 8 cm 的三角形，高是多少？',
        en: 'What height does a triangle with an area of 24 cm² have on the base 8 cm?'
      },
      options: [{ de: '3 cm', zh: '3 cm', en: '3 cm' }, { de: '12 cm', zh: '12 cm', en: '12 cm' }, { de: '6 cm', zh: '6 cm', en: '6 cm' }],
      answer: 2,
      explain: {
        de: '8 mal halbe Höhe ist 24, also ist die halbe Höhe 3 und die ganze 6.',
        zh: '8 乘半高等于 24，半高是 3，高是 6。',
        en: '8 times half the height is 24, so half the height is 3 and the whole is 6.'
      }
    },
    {
      q: {
        de: 'Ein Quadrat mit 100 cm² und eines mit 576 cm² werden zu einem gelegt. Wie lang ist die neue Seite?',
        zh: '面积 100 cm² 和 576 cm² 的两个正方形拼成一个。新边长是多少？',
        en: 'A square of 100 cm² and one of 576 cm² are made into one. How long is the new side?'
      },
      options: [{ de: '34 cm', zh: '34 cm', en: '34 cm' }, { de: '26 cm', zh: '26 cm', en: '26 cm' }, { de: '338 cm', zh: '338 cm', en: '338 cm' }],
      answer: 1,
      explain: { de: '100 + 576 = 676 = 26 · 26.', zh: '100 + 576 = 676 = 26 × 26。', en: '100 + 576 = 676 = 26 · 26.' }
    },
    {
      q: {
        de: 'Warum gilt die Regel „Fläche = halbes Produkt der Diagonalen“ auch für die Raute?',
        zh: '为什么“面积 = 对角线乘积的一半”对菱形也成立？',
        en: 'Why does the rule “area = half the product of the diagonals” also hold for the rhombus?'
      },
      options: [
        { de: 'weil ihre Diagonalen senkrecht sind', zh: '因为它的对角线互相垂直', en: 'because its diagonals are at right angles' },
        { de: 'weil sie vier Ecken hat', zh: '因为它有四个顶点', en: 'because it has four corners' },
        { de: 'weil ihre Winkel gleich sind', zh: '因为它的角都相等', en: 'because its angles are equal' }
      ],
      answer: 0,
      explain: { de: 'Der Beweis in der Musterlösung benutzt genau das.', zh: '标准解答的证明用的正是这一点。', en: 'The proof in the model solution uses exactly that.' }
    }
  ],
  ledger: [
    { v: 40, calc: () => 8 * 5, note: '' },
    { v: 30, calc: () => 10 * 6 / 2, note: '' },
    { v: 25, calc: () => 16 + 9, note: '' },
    { v: 60, calc: () => 10 * 6, note: '' },
    { v: 26, calc: () => Math.sqrt(676), note: '' },
    { v: 676, calc: () => 100 + 576, note: '' },
    { v: 6, calc: () => 24 * 2 / 8, note: '' }
  ]
});
