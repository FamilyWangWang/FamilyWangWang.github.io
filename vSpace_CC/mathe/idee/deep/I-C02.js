/* I-C02 · Wissen: Warum die Kreisfläche πr² ist / 圆面积为什么是 πr² / Why the area of a circle is πr² */
Lab.deep({
  id: 'I-C02',
  lead: {
    de: 'Die [[kreisflaeche]] ist **A = πr²**. Man sieht warum, wenn man die Scheibe in viele schmale Teile zerschneidet und diese neu hinlegt: Die Fläche bleibt gleich, aber es entsteht eine Form, die man schon berechnen kann.',
    zh: '[[kreisflaeche]]是 **A = πr²**。把圆片切成许多窄小的部分，再重新摆放，就能看出原因：面积不变，却得到一个我们已经会计算的图形。',
    en: 'The [[kreisflaeche]] is **A = πr²**. You can see why by cutting the disc into many narrow pieces and laying them out anew: the area stays the same, but you get a shape whose area you already know how to find.'
  },
  seen: {
    de: `Auf dem Tisch lag eine Scheibe mit r = 3 cm, zerschnitten in 8 Ringe. Ihren [[kreisumfang]] hat das Labor angezeigt: U = 2πr ≈ 18,85 cm. Bei der Fläche stand nur „A = ?“.

Du hast vermutet, wie lang der äußerste Ring als gerader Streifen wird, und dann auf **▶ Ringe aufbiegen** gedrückt. Die Ringe wurden zu Streifen, außen lange, innen ganz kurze. Übereinander bildeten sie eine Treppe. Das kleine Bild darunter zeigte die Form, der sich die Treppe nähert: ein Dreieck mit der Grundseite 2πr ≈ 18,85 cm und der Höhe r = 3 cm.

Danach hast du mit dem Regler **Anzahl Ringe** mindestens 20 Ringe eingestellt und noch einmal aufgebogen. Die Stufen der Treppe wurden viel kleiner.

Dann kam der zweite Weg: 8 [[kreissektor|Kreisausschnitte]] wie Pizzastücke. Mit **▶ Ausschnitte umlegen** legten sie sich abwechselnd nach oben und nach unten nebeneinander. Es entstand eine wellige Form, ungefähr ein Parallelogramm. Bei mindestens 40 Ausschnitten sah sie fast wie ein Rechteck aus, mit der Länge πr ≈ 9,42 cm und der Höhe r = 3 cm.

<table><tr><th>Zerlegung</th><th>Form im Grenzfall</th><th>Maße</th><th>Fläche</th></tr><tr><td>Ringe</td><td>Dreieck</td><td>18,85 cm und 3 cm</td><td>≈ 28,27 cm²</td></tr><tr><td>Ausschnitte</td><td>Rechteck</td><td>9,42 cm und 3 cm</td><td>≈ 28,27 cm²</td></tr></table>`,
    zh: `桌上放着一个 r = 3 cm 的圆片，切成了 8 个圆环。实验室给出了它的[[kreisumfang|周长]]：C = 2πr ≈ 18.85 cm。而面积处只写着“A = ?”。

你先猜了最外面的圆环拉直后有多长，然后按下 **▶ 把圆环拉直**。圆环变成了带子，外面的很长，里面的很短。它们叠在一起像台阶。下面的小图画出了台阶所接近的图形：一个底为 2πr ≈ 18.85 cm、高为 r = 3 cm 的三角形。

接着你用**圆环数**滑块设了至少 20 个圆环，再拉直一次。台阶的梯级小多了。

然后是第二种方法：像比萨块一样的 8 个[[kreissektor]]。按 **▶ 重新摆放扇形** 后，它们一上一下交替地排在一起，得到一个边缘起伏、大致是平行四边形的图形。扇形至少有 40 个时，它看起来几乎就是长方形，长 πr ≈ 9.42 cm，高 r = 3 cm。

<table><tr><th>切法</th><th>极限时的图形</th><th>尺寸</th><th>面积</th></tr><tr><td>圆环</td><td>三角形</td><td>18.85 cm 和 3 cm</td><td>≈ 28.27 cm²</td></tr><tr><td>扇形</td><td>长方形</td><td>9.42 cm 和 3 cm</td><td>≈ 28.27 cm²</td></tr></table>`,
    en: `On the table lay a disc with r = 3 cm, cut into 8 rings. The lab showed its [[kreisumfang]]: C = 2πr ≈ 18.85 cm. For the area it only said “A = ?”.

You guessed how long the outermost ring becomes as a straight strip, then pressed **▶ Straighten the rings**. The rings turned into strips, long ones outside, very short ones inside. Stacked, they formed a staircase. The small picture below showed the shape the staircase approaches: a triangle with base 2πr ≈ 18.85 cm and height r = 3 cm.

Next you used the **Number of rings** slider to set at least 20 rings and straightened them again. The steps of the staircase became much smaller.

Then came the second way: 8 [[kreissektor|sectors]] like pizza slices. With **▶ Rearrange the sectors** they moved side by side, alternately pointing up and down. This gave a wavy shape, roughly a parallelogram. With at least 40 sectors it looked almost like a rectangle, of length πr ≈ 9.42 cm and height r = 3 cm.

<table><tr><th>Cut into</th><th>Shape in the limit</th><th>Sizes</th><th>Area</th></tr><tr><td>Rings</td><td>triangle</td><td>18.85 cm and 3 cm</td><td>≈ 28.27 cm²</td></tr><tr><td>Sectors</td><td>rectangle</td><td>9.42 cm and 3 cm</td><td>≈ 28.27 cm²</td></tr></table>`
  },
  why: {
    de: `Die Begründung hat drei Schritte: Fläche erhalten, neue Form erkennen, immer feiner schneiden.

**Schritt 1: Die Fläche bleibt gleich.** Wenn du Teile nur verschiebst oder drehst, ist das klar. Beim Aufbiegen eines Rings muss man genauer hinsehen, denn sein äußerer Rand ist länger als sein innerer. Nimm einen Ring mit dem mittleren Radius ρ (sprich „rho“) und der Breite w. Er ist ein großer Kreis ohne einen kleinen:

π(ρ + w/2)² − π(ρ − w/2)² = 2πρ · w

Das ist genau die Fläche eines Rechtecks mit der Länge 2πρ und der Breite w. Der Streifen ist also so lang wie die **Mittellinie** des Rings. Was außen gestaucht wird, gleicht aus, was innen gedehnt wird.

**Schritt 2: Die neue Form.** Ein Streifen aus dem Abstand ρ von der Mitte ist 2πρ lang. Die Länge wächst gleichmäßig mit ρ: doppelter Abstand, doppelte Länge. Legt man die Streifen mittig übereinander, liegen die Mitten ihrer Enden auf zwei Geraden, und es entsteht ein Dreieck: Spitze in der Kreismitte (Länge 0), Grundseite 2πr am Rand, Höhe r. Seine Fläche ist halbe Grundseite mal Höhe, denn es füllt genau die Hälfte des Rechtecks, das es umschließt. Das ergibt ½ · 2πr · r = πr². Die 2 aus dem Umfang hebt sich also gegen das ½ auf, und r kommt zweimal vor: in der Grundseite und als Höhe.

Bei den Ausschnitten liegt die Hälfte aller Bögen oben und die andere Hälfte unten. Jede Seite bekommt also den halben Umfang πr. Die schrägen Ränder sind Radien und haben die Länge r.

**Schritt 3: Immer feiner.** Bei wenigen Teilen stimmt die Form noch nicht: Die Treppe hat Stufen, die Ausschnitte haben Buckel. Bei 8 Ausschnitten ist der seitliche Rand um 22,5° gegen die Senkrechte geneigt, und jeder Bogen wölbt sich etwa 0,23 cm vor. Bei 40 Ausschnitten sind es nur noch 4,5° und etwa 0,01 cm. Mit noch mehr Teilen werden diese Abweichungen kleiner als jede Grenze, die du dir vorgibst. Die Form nähert sich dem Rechteck beliebig genau, und ihre Fläche ist die ganze Zeit die Kreisfläche. Deshalb kann die Kreisfläche nur die Fläche dieses Rechtecks sein. Man sagt: Das Rechteck ist der [[grenzwert|Grenzwert]].

Vergleiche es mit einem runden Untersetzer aus einer spiralförmig gewickelten Schnur: Jede Windung weiter außen ist länger, und die ganze Fläche besteht aus diesen schmalen Streifen.`,
    zh: `论证分三步：面积不变，认出新图形，越切越细。

**第 1 步：面积不变。**如果只是平移或旋转各个部分，这一点很清楚。拉直圆环时就要仔细看了，因为它的外缘比内缘长。取一个中间半径为 ρ（读作“柔”）、宽为 w 的圆环。它是一个大圆去掉一个小圆：

π(ρ + w/2)² − π(ρ − w/2)² = 2πρ · w

这正好是长 2πρ、宽 w 的长方形的面积。所以带子的长度等于圆环**中线**的长度。外侧被压缩的部分，正好抵消内侧被拉伸的部分。

**第 2 步：新图形。**离圆心距离为 ρ 的带子长 2πρ。长度随 ρ 均匀增加：距离加倍，长度也加倍。把带子居中叠放，两端的中点就落在两条直线上，得到一个三角形：顶点在圆心（长度为 0），底边 2πr 在外缘，高为 r。三角形面积是底乘高的一半，因为它正好占包住它的长方形的一半。于是得到 ½ · 2πr · r = πr²。周长里的 2 和 ½ 抵消了，而 r 出现了两次：一次在底边里，一次作为高。

扇形的情况是：全部圆弧的一半在上面，另一半在下面。所以每条边分到周长的一半 πr。两端的斜边是半径，长度为 r。

**第 3 步：越切越细。**块数少的时候，图形还不够准：台阶有梯级，扇形有鼓包。8 个扇形时，侧边相对竖直方向倾斜 22.5°，每段圆弧向外凸出约 0.23 cm。40 个扇形时，只有 4.5° 和约 0.01 cm。切得再多，这些偏差可以小于你事先给定的任何界限。图形可以任意接近长方形，而它的面积自始至终都是圆的面积。所以圆的面积只能是这个长方形的面积。我们说：这个长方形是[[grenzwert]]。

生活中可以想象一块用绳子盘成的圆杯垫：越往外，一圈绳子越长，整个面都由这些窄条组成。`,
    en: `The argument has three steps: the area is kept, a new shape appears, and the cuts get finer and finer.

**Step 1: the area stays the same.** If you only shift or turn pieces, this is clear. When straightening a ring you have to look more closely, because its outer edge is longer than its inner edge. Take a ring with middle radius ρ (say “rho”) and width w. It is a big circle minus a small one:

π(ρ + w/2)² − π(ρ − w/2)² = 2πρ · w

This is exactly the area of a rectangle with length 2πρ and width w. So the strip is as long as the **middle line** of the ring. What gets squeezed outside makes up for what gets stretched inside.

**Step 2: the new shape.** A strip from distance ρ from the centre is 2πρ long. The length grows evenly with ρ: double the distance, double the length. If you stack the strips centred, the midpoints of their ends lie on two straight lines, and a triangle appears: apex at the centre of the circle (length 0), base 2πr at the rim, height r. Its area is half the base times the height, because it fills exactly half of the rectangle around it. This gives ½ · 2πr · r = πr². So the 2 from the circumference cancels against the ½, and r occurs twice: in the base and as the height.

With the sectors, half of all the arcs lie at the top and the other half at the bottom. So each side gets half the circumference, πr. The slanted edges are radii of length r.

**Step 3: finer and finer.** With few pieces the shape is not yet right: the staircase has steps, the sectors have bumps. With 8 sectors the side edge slants by 22.5° from the vertical, and each arc bulges out by about 0.23 cm. With 40 sectors it is only 4.5° and about 0.01 cm. With even more pieces these deviations become smaller than any bound you choose. The shape comes as close to the rectangle as you like, and its area is the area of the circle all the time. So the area of the circle can only be the area of this rectangle. We say: the rectangle is the [[grenzwert|limit]].

Compare it with a round coaster coiled from a cord: each turn further out is longer, and the whole surface is made of these narrow strips.`
  },
  formula: {
    intro: {
      de: 'Beide Wege führen zur selben Formel. Du brauchst nur den Radius.',
      zh: '两种方法得到同一个公式。只需要知道半径。',
      en: 'Both ways lead to the same formula. All you need is the radius.'
    },
    eq: { de: 'A = ½ · 2πr · r = πr²    A = πr · r = πr²', zh: 'A = ½ · 2πr · r = πr²    A = πr · r = πr²', en: 'A = ½ · 2πr · r = πr²    A = πr · r = πr²' },
    read: {
      de: '„A gleich Pi r Quadrat“: Zuerst wird r quadriert, dann mit π malgenommen.',
      zh: '“A 等于派 r 平方”：先算 r 的平方，再乘以 π。',
      en: '“A equals pi r squared”: first square r, then multiply by π.'
    },
    symbols: [
      ['A', { de: 'Flächeninhalt des Kreises, z. B. in cm²', zh: '圆的面积，例如单位 cm²', en: 'area of the circle, e.g. in cm²' }],
      ['r', { de: 'Radius, z. B. in cm', zh: '半径，例如单位 cm', en: 'radius, e.g. in cm' }],
      ['π', { de: 'Kreiszahl ≈ 3,14: Umfang geteilt durch Durchmesser', zh: '圆周率 ≈ 3.14：周长除以直径', en: 'the number pi ≈ 3.14: circumference divided by diameter' }]
    ],
    example: {
      de: 'Scheibe aus dem Labor, r = 3 cm: A = π · (3 cm)² = π · 9 cm² ≈ 28,27 cm². Probe mit dem Rechteck: 9,42 cm · 3 cm ≈ 28,27 cm² (mit ungerundetem πr gerechnet).',
      zh: '实验室里的圆片，r = 3 cm：A = π · (3 cm)² = π · 9 cm² ≈ 28.27 cm²。用长方形验算：9.42 cm · 3 cm ≈ 28.27 cm²（计算时用未舍入的 πr）。',
      en: 'The disc from the lab, r = 3 cm: A = π · (3 cm)² = π · 9 cm² ≈ 28.27 cm². Check with the rectangle: 9.42 cm · 3 cm ≈ 28.27 cm² (calculated with the unrounded πr).'
    },
    deeper: {
      de: `Schon 8 Streifen haben zusammen genau die Fläche πr². Jeder ist w = r : 8 breit, ihre mittleren Radien sind 0,5w, 1,5w, …, 7,5w. Die Summe dieser Radien ist 32w. Also ist die Gesamtfläche 2πw · 32w = 64πw² = π(8w)² = πr². Die Stufen ragen an den Ecken genau so viel über das Dreieck hinaus, wie daneben fehlt.`,
      zh: `仅 8 条带子的面积之和就正好是 πr²。每条宽 w = r ÷ 8，中间半径依次是 0.5w、1.5w、…、7.5w，它们的和是 32w。所以总面积是 2πw · 32w = 64πw² = π(8w)² = πr²。台阶在角上超出三角形的部分，正好等于旁边缺少的部分。`,
      en: `Even 8 strips together have exactly the area πr². Each is w = r ÷ 8 wide, their middle radii are 0.5w, 1.5w, …, 7.5w. These radii add up to 32w. So the total area is 2πw · 32w = 64πw² = π(8w)² = πr². At the corners the steps stick out beyond the triangle by exactly as much as is missing next to them.`
    }
  },
  mistakes: [
    {
      claim: { de: '„r² ist dasselbe wie 2r.“', zh: '“r² 和 2r 是一回事。”', en: '“r² is the same as 2r.”' },
      fix: { de: 'r² heißt r · r. Für r = 3 cm ist r² = 9 cm², aber 2r = 6 cm. 2πr ist eine Länge (der Umfang), πr² eine Fläche.', zh: 'r² 表示 r · r。r = 3 cm 时，r² = 9 cm²，而 2r = 6 cm。2πr 是长度（周长），πr² 是面积。', en: 'r² means r · r. For r = 3 cm, r² = 9 cm², but 2r = 6 cm. 2πr is a length (the circumference), πr² is an area.' }
    },
    {
      claim: { de: '„Doppelter Radius, doppelte Fläche.“', zh: '“半径加倍，面积也加倍。”', en: '“Double the radius, double the area.”' },
      fix: { de: 'Im Dreieck verdoppeln sich Grundseite und Höhe. Die Fläche wird also viermal so groß, denn (2r)² = 4r².', zh: '三角形的底和高都加倍，所以面积变成 4 倍，因为 (2r)² = 4r²。', en: 'In the triangle both base and height double. So the area becomes four times as large, since (2r)² = 4r².' }
    },
    {
      claim: { de: '„Das Rechteck ist nur fast richtig, also ist πr² nur ungefähr.“', zh: '“长方形只是近似的，所以 πr² 也只是近似值。”', en: '“The rectangle is only almost right, so πr² is only approximate.”' },
      fix: { de: 'Jede Figur mit endlich vielen Ausschnitten ist nur fast ein Rechteck. Der Grenzwert ist aber exakt: A = πr². Gerundet wird erst, wenn man für π eine Dezimalzahl einsetzt.', zh: '扇形个数有限时，图形确实只是近似长方形。但极限是精确的：A = πr²。只有把 π 换成小数时才会舍入。', en: 'With finitely many sectors the shape is only almost a rectangle. But the limit is exact: A = πr². Rounding only happens when you put in a decimal number for π.' }
    },
    {
      claim: { de: '„Die lange Seite des Rechtecks ist der ganze Umfang.“', zh: '“长方形的长边是整个周长。”', en: '“The long side of the rectangle is the whole circumference.”' },
      fix: { de: 'Die Bögen verteilen sich auf zwei gegenüberliegende Seiten. Jede ist nur πr lang, für r = 3 cm etwa 9,42 cm.', zh: '圆弧分在相对的两条边上，每边只有 πr，当 r = 3 cm 时约 9.42 cm。', en: 'The arcs are shared between two opposite sides. Each is only πr long, about 9.42 cm for r = 3 cm.' }
    }
  ],
  life: {
    de: `Die Kreisfläche brauchst du überall, wo etwas rund ist. Eine Pizza mit 30 cm Durchmesser hat etwa 707 cm², eine mit 20 cm Durchmesser etwa 314 cm². Die große ist also 2,25-mal so groß, obwohl ihr Durchmesser nur 1,5-mal so groß ist. Ein Rasensprenger, der rundum 4 m weit spritzt, erreicht rund 50 m².

Die Idee „immer feiner zerlegen“ führt in der nächsten Lektion weiter: „Unendlich viele Teile, endliche Summe“.`,
    zh: `凡是圆形的东西，都会用到圆面积。直径 30 cm 的比萨面积约 707 cm²，直径 20 cm 的约 314 cm²。大的面积是小的 2.25 倍，而直径只是 1.5 倍。一个向四周喷 4 m 远的草坪洒水器，能浇到约 50 m²。

“越切越细”的想法在下一课继续：“无穷多块，有限的和”。`,
    en: `You need the area of a circle wherever something is round. A pizza 30 cm across has about 707 cm², one 20 cm across about 314 cm². So the large one is 2.25 times as big, although its diameter is only 1.5 times as big. A lawn sprinkler that sprays 4 m far all around reaches about 50 m².

The idea of cutting ever finer continues in the next lesson: “Infinitely many pieces, a finite sum”.`
  },
  quiz: [
    {
      q: { de: 'Ein Kreis hat den Durchmesser 8 cm. Wie groß ist seine Fläche ungefähr?', zh: '一个圆的直径是 8 cm。它的面积大约是多少？', en: 'A circle has a diameter of 8 cm. About how large is its area?' },
      options: [{ de: '50,3 cm²', zh: '50.3 cm²', en: '50.3 cm²' }, { de: '201 cm²', zh: '201 cm²', en: '201 cm²' }, { de: '25,1 cm²', zh: '25.1 cm²', en: '25.1 cm²' }],
      answer: 0,
      explain: { de: 'Der Radius ist die Hälfte: r = 4 cm. A = π · 16 cm² ≈ 50,3 cm².', zh: '半径是直径的一半：r = 4 cm。A = π · 16 cm² ≈ 50.3 cm²。', en: 'The radius is half: r = 4 cm. A = π · 16 cm² ≈ 50.3 cm².' }
    },
    {
      q: { de: 'Ein Ring hat den mittleren Radius 5 cm und ist 1 cm breit. Wie groß ist seine Fläche ungefähr?', zh: '一个圆环的中间半径是 5 cm，宽 1 cm。它的面积大约是多少？', en: 'A ring has a middle radius of 5 cm and is 1 cm wide. About how large is its area?' },
      options: [{ de: '31,4 cm²', zh: '31.4 cm²', en: '31.4 cm²' }, { de: '78,5 cm²', zh: '78.5 cm²', en: '78.5 cm²' }, { de: '15,7 cm²', zh: '15.7 cm²', en: '15.7 cm²' }],
      answer: 0,
      explain: { de: 'Als Streifen ist er 2π · 5 cm lang und 1 cm breit: etwa 31,4 cm².', zh: '拉直成带子后长 2π · 5 cm、宽 1 cm：约 31.4 cm²。', en: 'As a strip it is 2π · 5 cm long and 1 cm wide: about 31.4 cm².' }
    },
    {
      q: { de: 'Du zerlegst denselben Kreis in 100 statt in 40 gleiche Ausschnitte und legst sie um. Was stimmt?', zh: '把同一个圆不分成 40 个、而是分成 100 个相等的扇形，再重新摆放。哪个说法正确？', en: 'You cut the same circle into 100 instead of 40 equal sectors and rearrange them. What is true?' },
      options: [
        { de: 'Die Fläche bleibt gleich, die Form wird dem Rechteck ähnlicher.', zh: '面积不变，图形更接近长方形。', en: 'The area stays the same, the shape gets closer to the rectangle.' },
        { de: 'Die Fläche wird größer, weil es mehr Teile sind.', zh: '部分更多，所以面积变大。', en: 'The area gets larger because there are more pieces.' },
        { de: 'Die lange Seite nähert sich dem ganzen Umfang 2πr.', zh: '长边接近整个周长 2πr。', en: 'The long side approaches the whole circumference 2πr.' }
      ],
      answer: 0,
      explain: { de: 'Es ist immer dieselbe Scheibe. Nur die Buckel und die Schräge werden kleiner; die lange Seite nähert sich πr.', zh: '始终是同一个圆片。只是鼓包和倾斜变小了；长边接近 πr。', en: 'It is always the same disc. Only the bumps and the slant get smaller; the long side approaches πr.' }
    }
  ],
  ledger: [
    { v: 18.85, calc: () => 2 * Math.PI * 3, note: 'circumference r = 3' },
    { v: 9.42, calc: () => Math.PI * 3, note: 'half circumference' },
    { v: 28.27, calc: () => Math.PI * 9, note: 'area r = 3' },
    { v: 9, calc: () => 3 * 3, note: 'r squared' },
    { v: 6, calc: () => 2 * 3, note: '2r' },
    { v: 22.5, calc: () => 180 / 8, note: 'side slant in degrees, 8 sectors' },
    { v: 4.5, calc: () => 180 / 40, note: 'side slant, 40 sectors' },
    { v: 0.23, calc: () => 3 * (1 - Math.cos(Math.PI / 8)), note: 'arc bulge, 8 sectors (cm)' },
    { v: 0.01, calc: () => 3 * (1 - Math.cos(Math.PI / 40)), note: 'arc bulge, 40 sectors (cm)' },
    { v: 32, calc: () => [0, 1, 2, 3, 4, 5, 6, 7].reduce((s, i) => s + i + 0.5, 0), note: 'sum of middle radii in w' },
    { v: 64, calc: () => 2 * 32, note: '2 · 32' },
    { v: 707, calc: () => Math.PI * 15 * 15, note: 'pizza 30 cm' },
    { v: 314, calc: () => Math.PI * 10 * 10, note: 'pizza 20 cm' },
    { v: 2.25, calc: () => (30 / 20) ** 2, note: 'pizza area ratio' },
    { v: 1.5, calc: () => 30 / 20, note: 'diameter ratio' },
    { v: 50, calc: () => Math.PI * 16, note: 'sprinkler r = 4 m' },
    { v: 50.3, calc: () => Math.PI * 16, note: 'quiz d = 8' },
    { v: 201, calc: () => Math.PI * 64, note: 'quiz distractor: d used as r' },
    { v: 25.1, calc: () => Math.PI * 8, note: 'quiz distractor: circumference' },
    { v: 78.5, calc: () => Math.PI * 25, note: 'quiz distractor: disc r = 5' },
    { v: 15.7, calc: () => Math.PI * 5, note: 'quiz distractor: half ring' },
    { v: 31.4, calc: () => 2 * Math.PI * 5, note: 'quiz ring' }
  ]
});
