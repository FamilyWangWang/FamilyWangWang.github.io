/* G-C15 · Wissen: Der Kegelmantel / 圆锥的侧面 / The lateral surface of a cone */
Lab.deep({
  id: 'G-C15',
  lead: {
    de: 'Schneidet man den Mantel eines geraden [[kegel|Kegels]] von der Spitze zum Rand auf, lässt er sich ohne Dehnen und Reißen flach ausbreiten. Dabei entsteht ein [[kreisausschnitt|Kreisausschnitt]]. Aus seinem Radius und seinem Winkel kannst du den ganzen Kegel berechnen: Grundkreisradius, Höhe und [[mantelflaeche|Mantelfläche]].',
    zh: '把直[[kegel|圆锥]]的侧面从顶点到底面边缘剪开，就能不拉伸、不撕裂地摊平，摊平后是一个[[kreisausschnitt|扇形]]。只要知道扇形的半径和圆心角，就能算出整个圆锥：底面半径、高和[[mantelflaeche|侧面积]]。',
    en: 'If you cut the lateral surface of a right [[kegel|cone]] open from the tip to the rim, you can spread it out flat without stretching or tearing. The result is a [[kreisausschnitt|sector]]. From its radius and its angle you can calculate the whole cone: base radius, height and [[mantelflaeche|lateral area]].'
  },
  seen: {
    de: `Am Anfang lag ein flacher Kreisausschnitt aus Karton vor dir, mit dem Radius s = 20 cm und dem Mittelpunktswinkel φ = 180°, also ein Halbkreis. Der gestrichelte Kreis zeigte, zu welchem ganzen Kreis er gehört.

Mit dem Schalter **zum Kegel rollen** hast du daraus einen Kegel gemacht. Der Radius s des Ausschnitts wurde zur **Mantellinie**, also zur geraden Strecke von der Spitze zum Rand. Der Bogen wurde zum Rand des Grundkreises. Das Labor zeigte r = 10 cm und h = 17,3 cm.

Dann solltest du vorhersagen, wie der Kegel bei φ = 270° aussieht, und hast es mit 270° und 90° am Regler **Mittelpunktswinkel φ** geprüft:

<table><tr><th>φ</th><th>r</th><th>h</th><th>M</th></tr><tr><td>90°</td><td>5 cm</td><td>19,4 cm</td><td>314 cm²</td></tr><tr><td>180°</td><td>10 cm</td><td>17,3 cm</td><td>628 cm²</td></tr><tr><td>270°</td><td>15 cm</td><td>13,2 cm</td><td>942 cm²</td></tr></table>

Die Mantellinie blieb immer 20 cm lang. Mit größerem Winkel wurde der Kegel breiter und flacher.

Zuletzt ging es rückwärts: Aus einem Kreis mit s = 30 cm sollte ein Hut mit r = 10 cm entstehen. Mit φ = 120° gelingt das. Er hat die Höhe h = 28,3 cm und die Mantelfläche M = 942 cm².`,
    zh: `一开始，你面前是一块平放的扇形纸板，半径 s = 20 cm，圆心角 φ = 180°，也就是一个半圆。虚线圆表示它是哪个整圆的一部分。

打开开关**卷成圆锥**，它就变成了一个圆锥。扇形的半径 s 成为**母线**，也就是从顶点到底面边缘的线段。扇形的弧成为底面圆的边。实验室显示 r = 10 cm，h = 17.3 cm。

接着你要预测 φ = 270° 时圆锥的样子，并用滑块**圆心角 φ** 检验了 270° 和 90°：

<table><tr><th>φ</th><th>r</th><th>h</th><th>M</th></tr><tr><td>90°</td><td>5 cm</td><td>19.4 cm</td><td>314 cm²</td></tr><tr><td>180°</td><td>10 cm</td><td>17.3 cm</td><td>628 cm²</td></tr><tr><td>270°</td><td>15 cm</td><td>13.2 cm</td><td>942 cm²</td></tr></table>

母线始终是 20 cm。角度越大，圆锥就越宽越扁。

最后反过来做：要用 s = 30 cm 的圆做一顶 r = 10 cm 的帽子。取 φ = 120° 就可以。这顶帽子高 h = 28.3 cm，侧面积 M = 942 cm²。`,
    en: `At the start a flat sector of card lay in front of you, with radius s = 20 cm and central angle φ = 180°, so a semicircle. The dashed circle showed which full circle it belongs to.

With the switch **Roll into a cone** you made a cone out of it. The radius s of the sector became the **slant height**, the straight line from the tip to the rim. The arc became the edge of the base circle. The lab showed r = 10 cm and h = 17.3 cm.

Then you had to predict what the cone looks like at φ = 270°, and you checked 270° and 90° with the slider **Central angle φ**:

<table><tr><th>φ</th><th>r</th><th>h</th><th>M</th></tr><tr><td>90°</td><td>5 cm</td><td>19.4 cm</td><td>314 cm²</td></tr><tr><td>180°</td><td>10 cm</td><td>17.3 cm</td><td>628 cm²</td></tr><tr><td>270°</td><td>15 cm</td><td>13.2 cm</td><td>942 cm²</td></tr></table>

The slant height always stayed 20 cm. With a larger angle the cone became wider and flatter.

Finally you worked backwards: a hat with r = 10 cm was to be made from a circle with s = 30 cm. φ = 120° does it. The hat has height h = 28.3 cm and lateral area M = 942 cm².`
  },
  why: {
    de: `**Ein Bogen, zwei Namen.** Beim Zusammenrollen wird nichts gedehnt und nichts abgeschnitten. Der Bogen des Ausschnitts und der Rand des Grundkreises sind deshalb dieselbe Linie und gleich lang. Diese eine Überlegung liefert alles Weitere.

Der ganze Kreis mit Radius s hat den [[kreisumfang|Umfang]] 2π · s. Zum Winkel φ gehört davon der Anteil φ : 360°. Der Grundkreis hat den Umfang 2π · r. Gleichsetzen ergibt:

2π · r = φ : 360° · 2π · s

Teilt man beide Seiten durch 2π, bleibt r = s · φ : 360°. Anders gesagt: r : s ist derselbe Anteil wie φ : 360°.

**Die Höhe.** Beim geraden Kegel liegt die Spitze senkrecht über dem Mittelpunkt des Grundkreises. Höhe h, Radius r und Mantellinie s bilden deshalb ein rechtwinkliges Dreieck. Der rechte Winkel liegt in diesem Mittelpunkt, also ist s die längste Seite. Nach dem [[satz_des_pythagoras|Satz des Pythagoras]] gilt h² + r² = s².

**Die Mantelfläche.** Gleich große Winkel schneiden aus einem Kreis gleich große Stücke. Der Ausschnitt hat deshalb den Anteil φ : 360° der [[kreisflaeche|Kreisfläche]] π · s². Dieser Anteil ist gleich r : s. Also gilt M = r : s · π · s² = π · r · s.

**Eine zweite Beweisidee.** Zerschneide den Ausschnitt wie eine Torte in viele sehr schmale Stücke. Jedes ist fast ein Dreieck mit der Höhe s und einem kurzen Stück Bogen als Grundseite. Ein Dreieck hat die Fläche ½ · Grundseite · Höhe. Addiert man alle, ergeben die Grundseiten den ganzen Bogen 2π · r. Zusammen also ½ · 2π · r · s = π · r · s. Je schmaler die Stücke sind, desto genauer stimmt das.

**Grenzfälle als Probe.** Der Winkel φ kann höchstens 360° sein, also ist r nie größer als s. Geht φ gegen 360°, nähert sich r der Mantellinie s und h der Null: Der Kegel wird fast zu einer flachen Scheibe, und M nähert sich der ganzen Kreisfläche π · s². Ein sehr kleiner Winkel ergibt dagegen eine lange, dünne Spitze mit kleiner Mantelfläche. Beides passt zu den Formeln.`,
    zh: `**同一段弧，两个身份。** 卷起来的时候，纸板既没有被拉长，也没有被剪掉。所以扇形的弧和底面圆的边是同一条线，长度相等。后面的一切都由这一点推出。

半径为 s 的整圆[[kreisumfang|周长]]是 2π · s。圆心角 φ 对应其中的 φ ÷ 360°。底面圆的周长是 2π · r。两者相等：

2π · r = φ ÷ 360° · 2π · s

两边同除以 2π，得到 r = s · φ ÷ 360°。换句话说，r ÷ s 和 φ ÷ 360° 是同一个比例。

**高。** 直圆锥的顶点在底面圆圆心的正上方。因此高 h、半径 r 和母线 s 组成一个直角三角形。直角在这个圆心处，所以 s 是最长的边。由[[satz_des_pythagoras|勾股定理]]得 h² + r² = s²。

**侧面积。** 相等的圆心角从圆中切出同样大的部分。所以扇形占[[kreisflaeche|圆面积]] π · s² 的 φ ÷ 360°。这个比例等于 r ÷ s。因此 M = r ÷ s · π · s² = π · r · s。

**另一种证明思路。** 像切蛋糕那样，把扇形切成许多非常窄的小块。每一块都近似一个三角形，高是 s，底边是一小段弧。三角形面积是 ½ · 底 · 高。全部加起来，这些底边合成整段弧 2π · r。所以总面积是 ½ · 2π · r · s = π · r · s。小块切得越窄，结果越精确。

**用极端情形检验。** 圆心角 φ 最大是 360°，所以 r 不会大于 s。当 φ 接近 360° 时，r 接近母线 s，h 接近零：圆锥几乎变成一个平的圆盘，M 接近整个圆面积 π · s²。相反，角度很小时得到一个细长的尖筒，侧面积很小。这两种情形都和公式相符。`,
    en: `**One arc, two names.** When you roll the card up, nothing is stretched and nothing is cut off. So the arc of the sector and the edge of the base circle are the same line and equally long. Everything else follows from this one idea.

The full circle with radius s has the [[kreisumfang|circumference]] 2π · s. The angle φ takes the share φ ÷ 360° of it. The base circle has the circumference 2π · r. Setting them equal gives:

2π · r = φ ÷ 360° · 2π · s

Divide both sides by 2π and you get r = s · φ ÷ 360°. In other words, r ÷ s is the same share as φ ÷ 360°.

**The height.** In a right cone the tip is vertically above the centre of the base circle. So height h, radius r and slant height s form a right-angled triangle. The right angle is at this centre, so s is the longest side. By [[satz_des_pythagoras|Pythagoras’ theorem]], h² + r² = s².

**The lateral area.** Equal angles cut equally large pieces out of a circle. So the sector has the share φ ÷ 360° of the [[kreisflaeche|area of the circle]] π · s². This share equals r ÷ s. Therefore M = r ÷ s · π · s² = π · r · s.

**A second proof idea.** Cut the sector like a cake into many very narrow pieces. Each one is almost a triangle with height s and a short piece of the arc as its base. A triangle has the area ½ · base · height. Add them all up: the bases together make the whole arc 2π · r. So the total is ½ · 2π · r · s = π · r · s. The narrower the pieces, the more exact this is.

**Check with extreme cases.** The angle φ is at most 360°, so r is never larger than s. As φ approaches 360°, r approaches the slant height s and h approaches zero: the cone becomes almost a flat disc, and M approaches the whole circle area π · s². A very small angle, on the other hand, gives a long thin point with a small lateral area. Both agree with the formulas.`
  },
  formula: {
    intro: {
      de: 'Für einen geraden Kreiskegel, dessen Mantel abgewickelt ein Ausschnitt mit Radius s und Winkel φ ist, gilt:',
      zh: '对于一个直圆锥，如果它的侧面展开是半径为 s、圆心角为 φ 的扇形，则有：',
      en: 'For a right circular cone whose lateral surface unrolls into a sector with radius s and angle φ:'
    },
    eq: {
      de: 'r = s · φ : 360°    h = √(s² − r²)    M = π · r · s',
      zh: 'r = s · φ ÷ 360°    h = √(s² − r²)    M = π · r · s',
      en: 'r = s · φ ÷ 360°    h = √(s² − r²)    M = π · r · s'
    },
    read: {
      de: 'r ist s mal φ durch 360 Grad. h ist die Wurzel aus s Quadrat minus r Quadrat. M ist Pi mal r mal s.',
      zh: 'r 等于 s 乘以 φ 除以 360 度。h 等于 s 平方减 r 平方的算术平方根。M 等于派乘以 r 乘以 s。',
      en: 'r is s times φ divided by 360 degrees. h is the square root of s squared minus r squared. M is pi times r times s.'
    },
    symbols: [
      ['s', { de: 'Mantellinie = Radius des Ausschnitts (cm)', zh: '母线 = 扇形半径（cm）', en: 'slant height = radius of the sector (cm)' }],
      ['φ', { de: 'Mittelpunktswinkel des Ausschnitts (°)', zh: '扇形的圆心角（°）', en: 'central angle of the sector (°)' }],
      ['r', { de: 'Radius des Grundkreises (cm)', zh: '底面圆半径（cm）', en: 'radius of the base circle (cm)' }],
      ['h', { de: 'Höhe des Kegels (cm)', zh: '圆锥的高（cm）', en: 'height of the cone (cm)' }],
      ['M', { de: 'Mantelfläche (cm²)', zh: '侧面积（cm²）', en: 'lateral area (cm²)' }]
    ],
    example: {
      de: `**Hut mit s = 30 cm und r = 10 cm:**

Winkel: φ = 360° · r : s = 360° · 10 : 30 = 120°.

Höhe: h = √(30² − 10²) cm = √800 cm ≈ 28,3 cm.

Mantelfläche: M = π · 10 cm · 30 cm ≈ 942 cm². Das ist ein Drittel der ganzen Kreisfläche.`,
      zh: `**s = 30 cm、r = 10 cm 的帽子：**

圆心角：φ = 360° · r ÷ s = 360° · 10 ÷ 30 = 120°。

高：h = √(30² − 10²) cm = √800 cm ≈ 28.3 cm。

侧面积：M = π · 10 cm · 30 cm ≈ 942 cm²，正好是整个圆面积的三分之一。`,
      en: `**Hat with s = 30 cm and r = 10 cm:**

Angle: φ = 360° · r ÷ s = 360° · 10 ÷ 30 = 120°.

Height: h = √(30² − 10²) cm = √800 cm ≈ 28.3 cm.

Lateral area: M = π · 10 cm · 30 cm ≈ 942 cm². This is one third of the whole circle area.`
    },
    deeper: {
      de: 'Die ganze Oberfläche eines geschlossenen Kegels besteht aus Mantel und Grundkreis: O = π · r · s + π · r² = π · r · (s + r). Ein Partyhut ist unten offen, deshalb braucht man für ihn nur den Mantel (ohne Klebefalz).',
      zh: '封闭圆锥的全部表面包括侧面和底面圆：O = π · r · s + π · r² = π · r · (s + r)。派对帽底部是开口的，所以做帽子只需要侧面（不算粘贴边）。',
      en: 'The whole surface of a closed cone consists of the lateral surface and the base circle: O = π · r · s + π · r² = π · r · (s + r). A party hat is open at the bottom, so you only need the lateral surface for it (without a glue flap).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Radius des Ausschnitts ist auch der Radius des Kegels.“', zh: '“扇形的半径也就是圆锥的底面半径。”', en: '"The radius of the sector is also the radius of the cone."' },
      fix: {
        de: 'Der Radius s des Ausschnitts wird zur Mantellinie. Der Grundkreisradius r ist kleiner, denn nur ein Teil des großen Kreisumfangs steht für den Rand zur Verfügung. Beim Halbkreis ist r halb so groß wie s.',
        zh: '扇形的半径 s 成为母线。底面半径 r 更小，因为大圆周长只有一部分用来做底面的边。扇形是半圆时，r 是 s 的一半。',
        en: 'The radius s of the sector becomes the slant height. The base radius r is smaller, because only part of the large circumference is available for the rim. For a semicircle, r is half of s.'
      }
    },
    {
      claim: { de: '„Die Mantelfläche ist M = π · r · h.“', zh: '“侧面积是 M = π · r · h。”', en: '"The lateral area is M = π · r · h."' },
      fix: {
        de: 'In die Formel gehört die schräge Mantellinie s, nicht die senkrechte Höhe h. Die Fläche liegt ja schräg. Beim Halbkreis mit s = 20 cm käme mit h nur etwa 544 cm² heraus statt 628 cm².',
        zh: '公式里要用斜着的母线 s，而不是竖直的高 h，因为侧面本身是斜的。s = 20 cm 的半圆，如果代入 h，只得到约 544 cm²，而正确值是 628 cm²。',
        en: 'The formula needs the sloping slant height s, not the vertical height h, because the surface is sloping. For the semicircle with s = 20 cm, using h would give only about 544 cm² instead of 628 cm².'
      }
    },
    {
      claim: { de: '„Doppelter Winkel heißt, der Kegel wird in allem doppelt so groß.“', zh: '“圆心角加倍，圆锥的各个量都会加倍。”', en: '"Twice the angle means everything about the cone doubles."' },
      fix: {
        de: 'Bei gleichem s verdoppeln sich r und M, die Höhe aber nicht. Von 90° auf 180° wächst r von 5 cm auf 10 cm, während h von 19,4 cm auf 17,3 cm sinkt.',
        zh: 's 不变时，r 和 M 加倍，但高并不加倍。圆心角从 90° 变到 180°，r 从 5 cm 增大到 10 cm，而 h 从 19.4 cm 减小到 17.3 cm。',
        en: 'With the same s, r and M double, but the height does not. From 90° to 180°, r grows from 5 cm to 10 cm while h falls from 19.4 cm to 17.3 cm.'
      }
    }
  ],
  life: {
    de: `**Hüte und Tüten:** Einen spitzen Partyhut oder eine runde Schultüte kann man aus einem Kreisausschnitt basteln. In der Praxis gibt man an einer geraden Kante noch einen schmalen Streifen zum Kleben dazu.

**Rundfilter:** Faltet man ein rundes Filterpapier zweimal nacheinander zur Hälfte und öffnet es so, dass auf einer Seite drei Lagen und auf der anderen eine liegen, entsteht ein Kegel. Der Umfang seines Grundkreises ist der halbe Umfang des Papiers, also gilt wie beim Halbkreis r = s : 2.

**Kegeldächer:** Wer ein spitzes Turmdach decken will, braucht die Mantelfläche π · r · s. Die Mantellinie s erhält man aus Radius und Höhe mit Pythagoras.

Als Nächstes geht es darum, was passiert, wenn man die Spitze abschneidet: in der Lektion **Pyramidenstumpf und Kegelstumpf**.`,
    zh: `**帽子和纸筒：** 尖顶派对帽，或者德国孩子入学时拿的圆锥形“入学礼筒”，都可以用扇形纸板做出来。实际制作时，还要沿一条直边多留一窄条用来粘贴。

**圆形滤纸：** 把圆形滤纸连续对折两次，再打开成一边三层、另一边一层，就得到一个圆锥。它的底面圆周长是滤纸周长的一半，所以和半圆一样，r = s ÷ 2。

**圆锥形屋顶：** 要给尖尖的塔顶铺瓦，需要知道侧面积 π · r · s。母线 s 可以用勾股定理从半径和高算出。

下一课研究把尖顶切掉以后会怎样：**棱台与圆台**。`,
    en: `**Hats and cones:** a pointed party hat, or the cone of sweets that German children get on their first day of school, can be made from a sector. In practice you add a narrow strip along one straight edge for gluing.

**Round filter paper:** fold a round filter paper in half twice and open it with three layers on one side and one on the other, and you get a cone. The circumference of its base circle is half that of the paper, so as with the semicircle, r = s ÷ 2.

**Conical roofs:** to cover a pointed tower roof you need the lateral area π · r · s. You get the slant height s from radius and height with Pythagoras.

Next we look at what happens when you cut off the tip: in the lesson **Frustums of pyramids and cones**.`
  },
  quiz: [
    {
      q: { de: 'Ein Kegel soll den Grundkreisradius r = 6 cm und die Mantellinie s = 18 cm haben. Welchen Winkel φ braucht der Ausschnitt?', zh: '要做一个底面半径 r = 6 cm、母线 s = 18 cm 的圆锥，扇形的圆心角 φ 应是多少？', en: 'A cone is to have base radius r = 6 cm and slant height s = 18 cm. What angle φ does the sector need?' },
      options: [
        { de: '120°', zh: '120°', en: '120°' },
        { de: '60°', zh: '60°', en: '60°' },
        { de: '180°', zh: '180°', en: '180°' }
      ],
      answer: 0,
      explain: { de: 'φ = 360° · r : s = 360° · 6 : 18 = 120°.', zh: 'φ = 360° · r ÷ s = 360° · 6 ÷ 18 = 120°。', en: 'φ = 360° · r ÷ s = 360° · 6 ÷ 18 = 120°.' }
    },
    {
      q: { de: 'Ein gerader Kreiskegel hat r = 6 cm und die Höhe h = 8 cm. Wie groß ist seine Mantelfläche (ohne Grundfläche)?', zh: '一个直圆锥 r = 6 cm，高 h = 8 cm。它的侧面积（不含底面）是多少？', en: 'A right circular cone has r = 6 cm and height h = 8 cm. What is its lateral area (without the base)?' },
      options: [
        { de: 'etwa 188 cm²', zh: '约 188 cm²', en: 'about 188 cm²' },
        { de: 'etwa 151 cm²', zh: '约 151 cm²', en: 'about 151 cm²' },
        { de: 'etwa 302 cm²', zh: '约 302 cm²', en: 'about 302 cm²' }
      ],
      answer: 0,
      explain: { de: 'Zuerst s = √(6² + 8²) cm = 10 cm, dann M = π · 6 cm · 10 cm ≈ 188 cm². Mit h statt s käme etwa 151 cm² heraus, und etwa 302 cm² wäre die ganze Oberfläche mit Grundkreis.', zh: '先求 s = √(6² + 8²) cm = 10 cm，再算 M = π · 6 cm · 10 cm ≈ 188 cm²。用 h 代替 s 会得到约 151 cm²；约 302 cm² 是连底面在内的全部表面积。', en: 'First s = √(6² + 8²) cm = 10 cm, then M = π · 6 cm · 10 cm ≈ 188 cm². Using h instead of s would give about 151 cm², and about 302 cm² would be the whole surface including the base.' }
    },
    {
      q: { de: 'Zwei Kreisausschnitte haben denselben Radius s. Der eine hat φ = 100°, der andere φ = 200°. Was gilt für die beiden Kegel?', zh: '两个扇形半径 s 相同，一个 φ = 100°，另一个 φ = 200°。两个圆锥有什么关系？', en: 'Two sectors have the same radius s. One has φ = 100°, the other φ = 200°. What is true for the two cones?' },
      options: [
        { de: 'Beim zweiten sind r und M doppelt so groß.', zh: '第二个圆锥的 r 和 M 都是第一个的两倍。', en: 'The second has twice the r and twice the M.' },
        { de: 'Beim zweiten ist r doppelt und M viermal so groß.', zh: '第二个圆锥的 r 是两倍，M 是四倍。', en: 'The second has twice the r and four times the M.' },
        { de: 'Beim zweiten ist auch die Höhe doppelt so groß.', zh: '第二个圆锥的高也是两倍。', en: 'The second also has twice the height.' }
      ],
      answer: 0,
      explain: { de: 'r = s · φ : 360° wächst proportional zu φ, und M = π · r · s bei festem s proportional zu r. Die Höhe wird bei größerem r kleiner.', zh: 'r = s · φ ÷ 360° 与 φ 成正比；s 固定时 M = π · r · s 与 r 成正比。r 越大，高反而越小。', en: 'r = s · φ ÷ 360° is proportional to φ, and with fixed s, M = π · r · s is proportional to r. The height gets smaller as r grows.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 20 * 180 / 360, note: 'r at 180°' },
    { v: 17.3, calc: () => Math.sqrt(20 ** 2 - 10 ** 2), note: 'h at 180°' },
    { v: 628, calc: () => Math.PI * 10 * 20, note: 'M at 180°' },
    { v: 5, calc: () => 20 * 90 / 360, note: 'r at 90°' },
    { v: 19.4, calc: () => Math.sqrt(20 ** 2 - 5 ** 2), note: 'h at 90°' },
    { v: 314, calc: () => Math.PI * 5 * 20, note: 'M at 90°' },
    { v: 15, calc: () => 20 * 270 / 360, note: 'r at 270°' },
    { v: 13.2, calc: () => Math.sqrt(20 ** 2 - 15 ** 2), note: 'h at 270°' },
    { v: 942, calc: () => Math.PI * 15 * 20, note: 'M at 270°; also s=30, r=10' },
    { v: 120, calc: () => 360 * 10 / 30, note: 'angle for s=30, r=10' },
    { v: 800, calc: () => 30 ** 2 - 10 ** 2, note: 'h² for s=30' },
    { v: 28.3, calc: () => Math.sqrt(30 ** 2 - 10 ** 2), note: 'h for s=30' },
    { v: 942, calc: () => Math.PI * 10 * 30, note: 'M for s=30' },
    { v: 544, calc: () => Math.PI * 10 * Math.sqrt(300), note: 'wrong value with h' },
    { v: 120, calc: () => 360 * 6 / 18, note: 'quiz 1' },
    { v: 10, calc: () => Math.hypot(6, 8), note: 'quiz 2 s' },
    { v: 188, calc: () => Math.PI * 6 * 10, note: 'quiz 2' },
    { v: 151, calc: () => Math.PI * 6 * 8, note: 'quiz 2 wrong' },
    { v: 302, calc: () => Math.PI * 6 * 16, note: 'quiz 2 wrong (surface)' }
  ]
});
