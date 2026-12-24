/* G-C01 · Wissen: Zylinder: Oberfläche und Volumen / 圆柱：表面积和体积 / Cylinders: surface and volume */
Lab.deep({
  id: 'G-C01',
  lead: {
    de: 'Ein [[zylinder]] besteht aus zwei gleich großen Kreisen und einer gekrümmten [[mantelflaeche]]. Abgewickelt wird dieser Mantel zu einem **Rechteck**. Damit kannst du die [[oberflaeche]] berechnen, und für das [[volumen]] gilt wie beim Prisma: **Grundfläche mal Höhe**.',
    zh: '[[zylinder]]由两个一样大的圆和一个弯曲的[[mantelflaeche|侧面]]围成。把侧面展开，就得到一个**长方形**。这样就能算出[[oberflaeche]]；而[[volumen]]和棱柱一样：**底面积乘高**。',
    en: 'A [[zylinder]] consists of two equal circles and a curved [[mantelflaeche]]. Unrolled, it becomes a **rectangle**. With this you can work out the [[oberflaeche]], and for the [[volumen]] the rule is the same as for a prism: **base area times height**.'
  },
  seen: {
    de: `Im Labor stand ein Zylinder aus Karton mit dem Radius r = 2 cm und der Höhe h = 5 cm. Auf dem Karton ist ein Gitter im Abstand von 1 cm gezeichnet.

Mit dem Regler **Abwickeln**, dem Knopf oder einem Klick auf den Mantel hast du ihn geöffnet. Der Mantel bog sich immer flacher, die beiden Deckel klappten nach oben und unten. Am Ende lag das ganze [[netz]] flach da: ein Rechteck, oben und unten je ein Kreis. Das Rechteck ist 5 cm hoch und 2πr ≈ 12,57 cm breit, also viel breiter als hoch.

Danach hast du zwei Dosen eingestellt, die gleich viel fassen, und ihre Flächen verglichen. Die Anzeige nennt diese Werte:

<table><tr><th></th><th>schlanke Dose</th><th>breite Dose</th></tr><tr><td>r und h</td><td>1 cm und 8 cm</td><td>2 cm und 2 cm</td></tr><tr><td>ein Kreis G</td><td>3,14 cm²</td><td>12,57 cm²</td></tr><tr><td>Mantel M</td><td>50,27 cm²</td><td>25,13 cm²</td></tr><tr><td>Oberfläche O</td><td>56,55 cm²</td><td>50,27 cm²</td></tr><tr><td>Volumen V</td><td>25,13 cm³</td><td>25,13 cm³</td></tr></table>

Gleiches Volumen, aber verschiedene Oberfläche: Die schlanke Dose braucht mehr Blech.`,
    zh: `实验室里立着一个纸板圆柱，半径 r = 2 cm，高 h = 5 cm。纸板上画着间距为 1 cm 的方格。

你用**展开**滑块、按钮，或者点击侧面，把它打开了。侧面越来越平，两个盖子分别向上、向下翻开。最后整个[[netz]]平铺在面前：中间是一个长方形，上下各有一个圆。长方形高 5 cm，宽 2πr ≈ 12.57 cm，宽比高大得多。

接着你调出两个容积相同的罐子，比较它们的面积。读数显示：

<table><tr><th></th><th>细高的罐子</th><th>矮胖的罐子</th></tr><tr><td>r 和 h</td><td>1 cm 和 8 cm</td><td>2 cm 和 2 cm</td></tr><tr><td>一个圆 G</td><td>3.14 cm²</td><td>12.57 cm²</td></tr><tr><td>侧面 M</td><td>50.27 cm²</td><td>25.13 cm²</td></tr><tr><td>表面积 O</td><td>56.55 cm²</td><td>50.27 cm²</td></tr><tr><td>体积 V</td><td>25.13 cm³</td><td>25.13 cm³</td></tr></table>

体积相同，表面积却不同：细高的罐子需要更多铁皮。`,
    en: `In the lab stood a card cylinder with radius r = 2 cm and height h = 5 cm. A grid with 1 cm spacing is drawn on the card.

You opened it with the **Unroll** slider, the button or a click on the lateral surface. The lateral surface became flatter and flatter, and the two lids swung up and down. In the end the whole [[netz]] lay flat: a rectangle with one circle at the top and one at the bottom. The rectangle is 5 cm high and 2πr ≈ 12.57 cm wide, so much wider than it is high.

Then you set up two tins that hold the same amount and compared their areas. The readout gives these values:

<table><tr><th></th><th>slim tin</th><th>wide tin</th></tr><tr><td>r and h</td><td>1 cm and 8 cm</td><td>2 cm and 2 cm</td></tr><tr><td>one circle G</td><td>3.14 cm²</td><td>12.57 cm²</td></tr><tr><td>lateral surface M</td><td>50.27 cm²</td><td>25.13 cm²</td></tr><tr><td>surface area S</td><td>56.55 cm²</td><td>50.27 cm²</td></tr><tr><td>volume V</td><td>25.13 cm³</td><td>25.13 cm³</td></tr></table>

The same volume, but different surface areas: the slim tin needs more tin plate.`
  },
  why: {
    de: `**Warum ist der Mantel ein Rechteck?** Beim Abwickeln wird der Karton nur gebogen, nicht gedehnt. Alle Längen und Flächen bleiben also gleich. Der untere Rand des Mantels lief genau einmal um den Grundkreis. Flach ausgerollt ist er eine gerade Strecke, so lang wie der [[kreisumfang]] 2πr. Dasselbe gilt für den oberen Rand. Die Schnittlinie stand senkrecht auf beiden Rändern, deshalb entstehen rechte Winkel. Stell dir das Etikett einer Dose vor, das du senkrecht aufschneidest und glatt auf den Tisch legst.

**Warum hat ein Kreis die Fläche πr²?** Schneide ihn wie eine Torte in viele gleiche, schmale Stücke. Lege sie nebeneinander, abwechselnd mit der Spitze nach oben und nach unten. Es entsteht fast ein Parallelogramm. Seine Höhe ist ungefähr r. Unten liegt die Hälfte aller Bögen, oben die andere Hälfte, also ist es ungefähr πr lang. Je schmaler die Stücke, desto genauer passt es. Die Fläche ist dann πr · r = **πr²**.

**Warum ist V = G · h?** Eine Schicht von 1 cm Höhe über der [[grundflaeche]] G hat das Volumen G · 1 cm, denn über jedem cm² der Grundfläche steht 1 cm³. Bei unserem Zylinder liegen 5 solche gleichen Schichten übereinander. Für andere Höhen, etwa halbe Zentimeter, geht es genauso mit dünneren Schichten. Dass die Schicht rund ist, stört nicht: Ein Vieleck mit sehr vielen Ecken sieht fast wie ein Kreis aus, und das Prisma darüber fast wie ein Zylinder.`,
    zh: `**为什么侧面展开是长方形？** 展开时纸板只是改变弯曲程度，并没有被拉长，所以长度和面积都不变。侧面的下边正好绕底面圆一圈，铺平后是一条直线段，长度等于[[kreisumfang]] 2πr。上边也是一样。剪开的线和上下两边都垂直，所以出现直角。想象一下罐头的标签：竖直剪开，平铺在桌上。

**为什么圆的面积是 πr²？** 像切蛋糕一样把圆切成许多相等的窄扇形，再一正一反地拼在一起，让尖端交替朝上和朝下。拼出来的图形几乎是一个平行四边形。它的高大约是 r。一半的弧在下面，另一半在上面，所以它的长大约是 πr。扇形切得越窄，拼得越准。于是面积是 πr · r = **πr²**。

**为什么 V = G · h？** 在[[grundflaeche|底面]] G 上高 1 cm 的一层，体积是 G × 1 cm：底面的每 1 cm² 上面正好是 1 cm³。我们的圆柱就是 5 个这样相同的层叠起来的。对于别的高度，例如半厘米，用更薄的层也同样成立。层是圆的也没关系：边数很多的多边形看起来几乎就是圆，以它为底的棱柱几乎就是圆柱。`,
    en: `**Why is the lateral surface a rectangle?** When you unroll it, the card is only bent differently, not stretched. So all lengths and areas stay the same. The bottom edge of the lateral surface went exactly once round the base circle. Rolled out flat it is a straight line as long as the [[kreisumfang]] 2πr. The same holds for the top edge. The cut was at right angles to both edges, so right angles appear. Think of the label of a tin that you cut straight down and lay flat on the table.

**Why does a circle have the area πr²?** Cut it like a cake into many equal, narrow slices. Put them side by side, with the tips alternately up and down. You get almost a parallelogram. Its height is about r. Half of all the arcs lie at the bottom and the other half at the top, so it is about πr long. The narrower the slices, the better the fit. The area is then πr · r = **πr²**.

**Why is V = G · h?** A layer 1 cm high over the [[grundflaeche]] G has the volume G · 1 cm, because 1 cm³ stands on every cm² of the base. In our cylinder 5 such equal layers lie on top of each other. For other heights, such as half centimetres, it works the same way with thinner layers. It does not matter that the layer is round: a polygon with very many corners looks almost like a circle, and the prism on it almost like a cylinder.`
  },
  formula: {
    intro: {
      de: 'Die Oberfläche ist einfach die Summe der Teile im Netz: zwei Kreise und ein Rechteck.',
      zh: '表面积就是展开图中各部分面积之和：两个圆和一个长方形。',
      en: 'The surface area is simply the sum of the parts of the net: two circles and one rectangle.'
    },
    eq: 'M = 2πr · h    O = 2πr² + 2πr · h    V = πr² · h',
    read: {
      de: 'Mantel gleich Umfang mal Höhe. Oberfläche gleich zwei Kreise plus Mantel. Volumen gleich Grundfläche mal Höhe. Im Englischen heißt die Oberfläche S.',
      zh: '侧面积等于底面周长乘高。表面积等于两个圆加侧面。体积等于底面积乘高。英文里表面积记作 S。',
      en: 'Lateral surface equals circumference times height. Surface area equals two circles plus the lateral surface. Volume equals base area times height. In German the surface area is written O.'
    },
    symbols: [
      ['r', { de: 'Radius der Grundfläche (cm), halb so groß wie der Durchmesser d', zh: '底面半径（cm），是直径 d 的一半', en: 'radius of the base (cm), half of the diameter d' }],
      ['h', { de: 'Höhe des Zylinders (cm)', zh: '圆柱的高（cm）', en: 'height of the cylinder (cm)' }],
      ['G', { de: 'Grundfläche, G = πr² (cm²)', zh: '底面积，G = πr²（cm²）', en: 'base area, G = πr² (cm²)' }],
      ['M', { de: 'Mantelfläche (cm²)', zh: '侧面积（cm²）', en: 'lateral surface area (cm²)' }],
      ['O', { de: 'Oberfläche (cm²)', zh: '表面积（cm²），英文记作 S', en: 'surface area (cm²), written S in English' }],
      ['V', { de: 'Volumen (cm³)', zh: '体积（cm³）', en: 'volume (cm³)' }]
    ],
    example: {
      de: `Unser Zylinder mit r = 2 cm und h = 5 cm:

G = π · (2 cm)² = 4π cm² ≈ 12,57 cm²

M = 2π · 2 cm · 5 cm = 20π cm² ≈ 62,83 cm²

O = 2 · 4π cm² + 20π cm² = 28π cm² ≈ 87,96 cm²

V = 4π cm² · 5 cm = 20π cm³ ≈ 62,83 cm³

Tipp: Rechne so lange wie möglich mit π und runde erst am Ende. Dass M und V hier dieselbe Zahl haben, ist Zufall: Bei r = 2 cm sind 2πr · h und πr² · h gleich groß. Die Einheiten sind trotzdem verschieden.`,
      zh: `我们的圆柱，r = 2 cm，h = 5 cm：

G = π × (2 cm)² = 4π cm² ≈ 12.57 cm²

M = 2π × 2 cm × 5 cm = 20π cm² ≈ 62.83 cm²

O = 2 × 4π cm² + 20π cm² = 28π cm² ≈ 87.96 cm²

V = 4π cm² × 5 cm = 20π cm³ ≈ 62.83 cm³

提示：尽量一直带着 π 计算，最后才取近似值。这里 M 和 V 的数字相同只是巧合：当 r = 2 cm 时，2πr · h 和 πr² · h 正好相等。但它们的单位仍然不同。`,
      en: `Our cylinder with r = 2 cm and h = 5 cm:

G = π · (2 cm)² = 4π cm² ≈ 12.57 cm²

M = 2π · 2 cm · 5 cm = 20π cm² ≈ 62.83 cm²

S = 2 · 4π cm² + 20π cm² = 28π cm² ≈ 87.96 cm²

V = 4π cm² · 5 cm = 20π cm³ ≈ 62.83 cm³

Tip: keep π in your working as long as possible and round only at the end. That M and V have the same number here is a coincidence: for r = 2 cm, 2πr · h and πr² · h are equal. Their units are still different.`
    },
    deeper: {
      de: 'Du kannst ausklammern: O = 2πr · (r + h). Und welche Dose mit V = 8π cm³ braucht am wenigsten Blech? Aus πr² · h = 8π cm³ folgt h = 8 cm³ / r². Probiert man viele Radien durch, so ist die Oberfläche bei r ≈ 1,59 cm und h ≈ 3,17 cm am kleinsten, etwa 47,50 cm². Dort ist die Dose so hoch wie breit. Das ist noch weniger als bei beiden Dosen aus dem Experiment.',
      zh: '可以提取公因式：O = 2πr · (r + h)。那么体积为 V = 8π cm³ 的罐子中，哪一个最省铁皮？由 πr² · h = 8π cm³ 得 h = 8 cm³ / r²。试算许多半径可以发现，当 r ≈ 1.59 cm、h ≈ 3.17 cm 时表面积最小，约 47.50 cm²。这时罐子的高和直径一样。它比实验中的两个罐子都更省。',
      en: 'You can factorise: S = 2πr · (r + h). And which tin with V = 8π cm³ needs the least tin plate? From πr² · h = 8π cm³ you get h = 8 cm³ / r². Trying many radii shows that the surface area is smallest at r ≈ 1.59 cm and h ≈ 3.17 cm, about 47.50 cm². There the tin is as high as it is wide. That is even less than for both tins in the experiment.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Rechteck im Netz ist so breit wie der Durchmesser.“', zh: '“展开图里长方形的宽等于直径。”', en: '"The rectangle in the net is as wide as the diameter."' },
      fix: {
        de: 'Der Mantel lag rund um den Kreis, nicht quer darüber. Seine Breite ist der Umfang 2πr. Bei r = 2 cm sind das 12,57 cm und nicht 4 cm.',
        zh: '侧面是绕着圆围了一圈，而不是横跨在圆上。所以宽是周长 2πr。r = 2 cm 时是 12.57 cm，而不是 4 cm。',
        en: 'The lateral surface went round the circle, not across it. Its width is the circumference 2πr. For r = 2 cm that is 12.57 cm, not 4 cm.'
      }
    },
    {
      claim: { de: '„Die Oberfläche ist immer 2G + M, auch bei einem Becher.“', zh: '“表面积总是 2G + M，杯子也一样。”', en: '"The area is always 2G + M, even for a cup."' },
      fix: {
        de: 'Für den geschlossenen Zylinder stimmt das. Ein Becher hat aber keinen Deckel, also G + M. Eine Röhre, die an beiden Enden offen ist, hat nur M. Überlege zuerst, welche Teile wirklich da sind.',
        zh: '对封闭的圆柱来说是对的。但杯子没有盖，应该是 G + M。两端开口的管子只有 M。先想清楚到底有哪几个面。',
        en: 'This is right for a closed cylinder. But a cup has no lid, so G + M. A tube open at both ends has only M. First think about which parts are really there.'
      }
    },
    {
      claim: { de: '„Zwei Dosen mit gleichem Volumen haben auch die gleiche Oberfläche.“', zh: '“体积相同的两个罐子，表面积也相同。”', en: '"Two tins with the same volume also have the same surface area."' },
      fix: {
        de: 'Volumen und Oberfläche messen Verschiedenes. Beide Dosen im Experiment fassen 25,13 cm³, aber die schlanke hat 56,55 cm² Oberfläche und die breite nur 50,27 cm².',
        zh: '体积和表面积量的是不同的东西。实验中的两个罐子都能装 25.13 cm³，但细高的表面积是 56.55 cm²，矮胖的只有 50.27 cm²。',
        en: 'Volume and surface area measure different things. Both tins in the experiment hold 25.13 cm³, but the slim one has 56.55 cm² of surface and the wide one only 50.27 cm².'
      }
    },
    {
      claim: { de: '„Die Dose ist 4 cm breit, also setze ich r = 4 cm ein.“', zh: '“罐子宽 4 cm，所以代入 r = 4 cm。”', en: '"The tin is 4 cm wide, so I put in r = 4 cm."' },
      fix: {
        de: 'Die Breite ist der Durchmesser d. Der Radius ist die Hälfte: r = 2 cm. Weil r im Quadrat steht, wäre das Volumen mit r = 4 cm viermal zu groß.',
        zh: '宽度是直径 d，半径是它的一半：r = 2 cm。由于 r 是平方的，用 r = 4 cm 算出的体积会是正确值的 4 倍。',
        en: 'The width is the diameter d. The radius is half of it: r = 2 cm. Because r is squared, the volume with r = 4 cm would be 4 times too large.'
      }
    }
  ],
  life: {
    de: `**Etiketten:** Das Papier um eine Konservendose ist fast genau das Rechteck aus deinem Netz. Wer es plant, gibt noch einen schmalen Streifen zum Kleben dazu.

**Farbroller:** Rollt die Walze genau einmal ab, ohne zu rutschen, streicht sie ein Rechteck so groß wie ihr Mantel.

**Papprollen:** Viele haben eine schräge Klebenaht. Schneidest du entlang dieser Naht auf, bekommst du ein Parallelogramm statt eines Rechtecks. Die Fläche ist dieselbe.

**Messen:** 1 Liter sind 1000 cm³. So kannst du aus Radius und Höhe ausrechnen, wie viel in einen runden Topf passt.

Weiter geht es mit **Rohre: Hohlzylinder berechnen**: Dort hat der Zylinder in der Mitte ein Loch.`,
    zh: `**标签：** 罐头外面的标签纸几乎就是你展开图里的那个长方形。设计时还要多留一条窄边用来粘贴。

**油漆滚筒：** 滚筒不打滑地正好滚一圈，刷出的长方形面积就等于它的侧面积。

**纸筒：** 很多纸筒的接缝是斜的。沿着这条缝剪开，得到的是平行四边形而不是长方形。面积是一样的。

**量容积：** 1 升等于 1000 cm³。这样你就能用半径和高算出一个圆锅能装多少。

下一课是**管子：空心圆柱的计算**：那里的圆柱中间有一个洞。`,
    en: `**Labels:** the paper round a food tin is almost exactly the rectangle from your net. Whoever designs it adds a narrow strip for gluing.

**Paint rollers:** if the roller turns exactly once without slipping, it paints a rectangle as large as its lateral surface.

**Cardboard tubes:** many have a slanted seam. If you cut along this seam, you get a parallelogram instead of a rectangle. The area is the same.

**Measuring:** 1 litre is 1000 cm³. So from radius and height you can work out how much fits into a round pot.

Next comes **Pipes: calculating hollow cylinders**: there the cylinder has a hole in the middle.`
  },
  quiz: [
    {
      q: { de: 'Ein Zylinder hat den Durchmesser d = 8 cm und die Höhe h = 10 cm. Wie groß ist sein Volumen?', zh: '一个圆柱的直径 d = 8 cm，高 h = 10 cm。它的体积是多少？', en: 'A cylinder has diameter d = 8 cm and height h = 10 cm. What is its volume?' },
      options: [
        { de: '≈ 502,7 cm³', zh: '≈ 502.7 cm³', en: '≈ 502.7 cm³' },
        { de: '≈ 2010,6 cm³', zh: '≈ 2010.6 cm³', en: '≈ 2010.6 cm³' },
        { de: '≈ 251,3 cm³', zh: '≈ 251.3 cm³', en: '≈ 251.3 cm³' }
      ],
      answer: 0,
      explain: { de: 'r = 4 cm, also V = π · (4 cm)² · 10 cm = 160π cm³ ≈ 502,7 cm³. Wer r = 8 cm einsetzt, bekommt das Vierfache.', zh: 'r = 4 cm，所以 V = π × (4 cm)² × 10 cm = 160π cm³ ≈ 502.7 cm³。如果代入 r = 8 cm，结果会变成 4 倍。', en: 'r = 4 cm, so V = π · (4 cm)² · 10 cm = 160π cm³ ≈ 502.7 cm³. Putting in r = 8 cm gives four times as much.' }
    },
    {
      q: { de: 'Ein oben offener Becher hat r = 3 cm und h = 10 cm. Wie viel Fläche haben Boden und Mantel zusammen (ohne Wanddicke und Klebestreifen)?', zh: '一个上面开口的杯子，r = 3 cm，h = 10 cm。底面和侧面一共多大（不计壁厚和粘贴边）？', en: 'A cup open at the top has r = 3 cm and h = 10 cm. What is the total area of bottom and curved side (ignoring wall thickness and glue strips)?' },
      options: [
        { de: '≈ 216,8 cm²', zh: '≈ 216.8 cm²', en: '≈ 216.8 cm²' },
        { de: '≈ 245,0 cm²', zh: '≈ 245.0 cm²', en: '≈ 245.0 cm²' },
        { de: '≈ 188,5 cm²', zh: '≈ 188.5 cm²', en: '≈ 188.5 cm²' }
      ],
      answer: 0,
      explain: { de: 'G + M = 9π cm² + 60π cm² = 69π cm² ≈ 216,8 cm². Bei 245,0 cm² ist ein Deckel mitgezählt, bei 188,5 cm² fehlt der Boden.', zh: 'G + M = 9π cm² + 60π cm² = 69π cm² ≈ 216.8 cm²。245.0 cm² 多算了一个盖子，188.5 cm² 则漏了底面。', en: 'G + M = 9π cm² + 60π cm² = 69π cm² ≈ 216.8 cm². 245.0 cm² counts a lid as well, 188.5 cm² leaves out the bottom.' }
    },
    {
      q: { de: 'Zylinder A hat r = 2 cm und h = 4 cm, Zylinder B hat r = 4 cm und h = 2 cm. Was gilt für die Volumen?', zh: '圆柱 A：r = 2 cm，h = 4 cm；圆柱 B：r = 4 cm，h = 2 cm。它们的体积关系是什么？', en: 'Cylinder A has r = 2 cm and h = 4 cm, cylinder B has r = 4 cm and h = 2 cm. How do the volumes compare?' },
      options: [
        { de: 'B hat doppelt so viel Volumen wie A.', zh: 'B 的体积是 A 的两倍。', en: 'B has twice the volume of A.' },
        { de: 'Beide haben gleich viel Volumen.', zh: '两者体积相等。', en: 'Both have the same volume.' },
        { de: 'A hat doppelt so viel Volumen wie B.', zh: 'A 的体积是 B 的两倍。', en: 'A has twice the volume of B.' }
      ],
      answer: 0,
      explain: { de: 'A: π · 4 · 4 = 16π cm³. B: π · 16 · 2 = 32π cm³. Der Radius zählt im Quadrat. Die Mantelflächen sind dagegen gleich: je 16π cm².', zh: 'A：π × 4 × 4 = 16π cm³。B：π × 16 × 2 = 32π cm³。半径是平方起作用的。而两者的侧面积却相等：都是 16π cm²。', en: 'A: π · 4 · 4 = 16π cm³. B: π · 16 · 2 = 32π cm³. The radius counts squared. The lateral surfaces, however, are equal: 16π cm² each.' }
    }
  ],
  ledger: [
    { v: 12.57, calc: () => 2 * Math.PI * 2, note: 'circumference r = 2; also G' },
    { v: 3.14, calc: () => Math.PI * 1, note: 'G slim' },
    { v: 50.27, calc: () => 2 * Math.PI * 1 * 8, note: 'M slim; also S wide' },
    { v: 25.13, calc: () => 2 * Math.PI * 2 * 2, note: 'M wide; V both tins' },
    { v: 56.55, calc: () => 2 * Math.PI + 16 * Math.PI, note: 'S slim' },
    { v: 62.83, calc: () => 20 * Math.PI, note: 'M and V, r = 2 h = 5' },
    { v: 87.96, calc: () => 28 * Math.PI, note: 'S, r = 2 h = 5' },
    { v: 20, calc: () => 2 * 2 * 5, note: 'M = 20π' },
    { v: 28, calc: () => 2 * 4 + 20, note: 'S = 28π' },
    { v: 1.59, calc: () => Math.cbrt(4), note: 'optimal r for V = 8π' },
    { v: 3.17, calc: () => 2 * Math.cbrt(4), note: 'optimal h' },
    { v: 47.50, calc: () => 6 * Math.PI * Math.cbrt(4) ** 2, note: 'minimal S' },
    { v: 1000, calc: () => 10 * 10 * 10, note: 'cm³ in a litre' },
    { v: 502.7, calc: () => Math.PI * 16 * 10, note: 'quiz 1' },
    { v: 160, calc: () => 16 * 10, note: 'quiz 1' },
    { v: 2010.6, calc: () => Math.PI * 64 * 10, note: 'quiz 1 wrong r' },
    { v: 251.3, calc: () => 2 * Math.PI * 4 * 10, note: 'quiz 1 wrong option' },
    { v: 216.8, calc: () => 69 * Math.PI, note: 'quiz 2' },
    { v: 245.0, calc: () => 78 * Math.PI, note: 'quiz 2 with lid' },
    { v: 188.5, calc: () => 60 * Math.PI, note: 'quiz 2 without bottom' },
    { v: 60, calc: () => 2 * 3 * 10, note: 'quiz 2' },
    { v: 69, calc: () => 9 + 60, note: 'quiz 2' },
    { v: 16, calc: () => 2 * 2 * 4, note: 'quiz 3' },
    { v: 32, calc: () => 4 * 4 * 2, note: 'quiz 3' }
  ]
});
