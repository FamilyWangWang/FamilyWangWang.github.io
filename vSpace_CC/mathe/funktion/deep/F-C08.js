/* F-C08 · Wissen: Die Parabolschüssel / 抛物面碟 / The parabolic dish */
Lab.deep({
  id: 'F-C08',
  lead: {
    de: 'Dreht man eine [[parabel|Parabel]] um ihre Symmetrieachse, entsteht eine Schüssel: ein **Paraboloid**. Mit der [[brennweite|Brennweite]] f und dem Durchmesser D kannst du ihre Tiefe und ihr Fassungsvermögen berechnen.',
    zh: '把[[parabel|抛物线]]绕对称轴旋转，就得到一个碟形：**旋转抛物面**。知道[[brennweite|焦距]] f 和直径 D，就能算出它的深度和容积。',
    en: 'If you rotate a [[parabel|parabola]] about its axis of symmetry, you get a dish: a **paraboloid**. With the [[brennweite|focal length]] f and the diameter D you can calculate its depth and its capacity.'
  },
  seen: {
    de: `Im Labor steht eine Schüssel. Eine orange Kugel markiert ihren [[brennpunkt|Brennpunkt]], und das Diagramm zeigt den Querschnitt. Unter den Reglern liest du Tiefe und Fassungsvermögen ab. Bei **Durchmesser der Schüssel** 80 cm und **Brennweite** 30 cm waren das 13,33 cm und 33,51 L.

Dann hast du vorhergesagt, was bei doppelter Brennweite und gleichem Durchmesser passiert: Die Tiefe **halbiert** sich. Das siehst du, wenn du f = 20 cm mit f = 40 cm vergleichst.

In der ersten Aufgabe durfte die Schüssel höchstens 10 cm tief sein. Du hast den Regler für die Brennweite verstellt:

<table><tr><th>D</th><th>f</th><th>Tiefe</th><th>Fassungsvermögen</th></tr><tr><td>80 cm</td><td>20 cm</td><td>20,00 cm</td><td>50,27 L</td></tr><tr><td>80 cm</td><td>35 cm</td><td>11,43 cm</td><td>28,72 L</td></tr><tr><td>80 cm</td><td>40 cm</td><td>10,00 cm</td><td>25,13 L</td></tr></table>

Erst ab f = 40 cm ist die Schüssel flach genug.

In der zweiten Aufgabe blieb f = 20 cm, und die Schale sollte mindestens 10 L Wasser fassen. Mit D = 50 cm ist sie 7,81 cm tief und fasst nur 7,67 L. Mit D = 55 cm ist sie 9,45 cm tief und fasst 11,23 L. Nur 5 cm mehr Durchmesser bringen also sehr viel mehr Wasser hinein.

Zum Schluss kommt eine große Schüssel mit D = 120 cm und f = 60 cm: Sie ist 15,00 cm tief und fasst 84,82 L.`,
    zh: `实验室里有一个碟。橙色小球标出它的[[brennpunkt|焦点]]，图表画出它的截面。滑块下面可以读出深度和容积。当**碟的直径**为 80 cm、**焦距**为 30 cm 时，读数是 13.33 cm 和 33.51 L。

接着你预测：直径不变、焦距加倍时会怎样？深度会**减半**。比较 f = 20 cm 和 f = 40 cm 就能看出来。

第一个任务中，碟最深只能 10 cm。你调节了焦距滑块：

<table><tr><th>D</th><th>f</th><th>深度</th><th>容积</th></tr><tr><td>80 cm</td><td>20 cm</td><td>20.00 cm</td><td>50.27 L</td></tr><tr><td>80 cm</td><td>35 cm</td><td>11.43 cm</td><td>28.72 L</td></tr><tr><td>80 cm</td><td>40 cm</td><td>10.00 cm</td><td>25.13 L</td></tr></table>

焦距至少 40 cm，碟才够浅。

第二个任务中 f = 20 cm 保持不变，碗至少要装 10 L 水。D = 50 cm 时，碗深 7.81 cm，只能装 7.67 L。D = 55 cm 时，碗深 9.45 cm，能装 11.23 L。直径只多了 5 cm，能装的水就多了很多。

最后出现一个大碟：D = 120 cm、f = 60 cm，深 15.00 cm，能装 84.82 L。`,
    en: `The lab shows a dish. An orange ball marks its [[brennpunkt|focus]], and the diagram shows the cross-section. Below the sliders you read off depth and capacity. With **Diameter of the dish** 80 cm and **Focal length** 30 cm these were 13.33 cm and 33.51 L.

Then you predicted what happens with twice the focal length at the same diameter: the depth is **halved**. You can see this by comparing f = 20 cm with f = 40 cm.

In the first task the dish was allowed to be at most 10 cm deep. You moved the focal length slider:

<table><tr><th>D</th><th>f</th><th>depth</th><th>capacity</th></tr><tr><td>80 cm</td><td>20 cm</td><td>20.00 cm</td><td>50.27 L</td></tr><tr><td>80 cm</td><td>35 cm</td><td>11.43 cm</td><td>28.72 L</td></tr><tr><td>80 cm</td><td>40 cm</td><td>10.00 cm</td><td>25.13 L</td></tr></table>

Only from f = 40 cm on is the dish flat enough.

In the second task f = 20 cm stayed fixed, and the bowl had to hold at least 10 L of water. With D = 50 cm it is 7.81 cm deep and holds only 7.67 L. With D = 55 cm it is 9.45 cm deep and holds 11.23 L. So just 5 cm more diameter lets in a lot more water.

Finally there is a large dish with D = 120 cm and f = 60 cm: it is 15.00 cm deep and holds 84.82 L.`
  },
  why: {
    de: `**Die Tiefe.** Schneide die Schüssel durch die Achse auf. Der Rand des Schnitts ist die Parabel y = x² : (4f), mit dem Scheitel im Ursprung. Der Rand der Schüssel liegt bei x = r = D : 2. Setzt du das ein, erhältst du die Tiefe t = r² : (4f). Weil f im Nenner steht, gilt: doppelte Brennweite, halbe Tiefe.

**Die Hälfte des Zylinders.** Stelle die Schüssel in einen Zylinder mit Radius r und Höhe t. In der Höhe y schneiden wir waagrecht. Im Inneren der Schüssel entsteht ein Kreis mit x² = 4f · y, also mit der Fläche 4π · f · y. Außen herum bleibt im Zylinder ein Ring: π · r² − 4π · f · y. Wegen r² = 4f · t ist das 4π · f · (t − y). So groß ist der Kreis in der Höhe t − y. Der Ringkörper hat also Schicht für Schicht dieselben Flächen wie die Schüssel, nur auf dem Kopf stehend. Nach dem Satz von Cavalieri haben beide dasselbe [[volumen|Volumen]]. Zusammen füllen sie den Zylinder, also ist jeder **genau die Hälfte**.

**Der Brennpunkt.** F liegt bei (0 | f). P(x | y) sei ein Punkt der Parabel. Mit x² = 4f · y folgt PF² = x² + (y − f)² = (y + f)². Also ist P von F so weit entfernt wie von der waagrechten Geraden y = −f. Senkrecht unter P liegt auf dieser Geraden der Punkt L. Deshalb ist die Mittelsenkrechte der Strecke FL (sie geht durch P) die Tangente in P: Jeder andere Punkt Q auf ihr hat QF = QL, und das schräge Stück QL ist länger als der senkrechte Abstand von Q zur Geraden. Also liegt Q unterhalb der Parabel, und die Mittelsenkrechte berührt sie nur in P. Im gleichschenkligen Dreieck FPL halbiert sie den Winkel zwischen PF und PL. Ein Lichtstrahl, der parallel zur Achse von oben kommt, ist die Verlängerung von LP. Er bildet mit der Tangente denselben Winkel wie PL, also auch wie PF. Nach dem Reflexionsgesetz läuft er deshalb genau durch F. Das gilt für **jeden** Punkt P.`,
    zh: `**深度。** 沿轴线把碟切开。切口的边线是抛物线 y = x² ÷ (4f)，顶点在原点。碟的边缘位于 x = r = D ÷ 2。代入后得到深度 t = r² ÷ (4f)。因为 f 在分母上，所以焦距加倍，深度减半。

**圆柱的一半。** 把碟放进一个半径 r、高 t 的圆柱里。在高度 y 处水平切一刀。碟的内部得到一个圆，x² = 4f · y，所以面积是 4π · f · y。圆柱里圆的外面剩下一个圆环：π · r² − 4π · f · y。由 r² = 4f · t 可知它等于 4π · f · (t − y)。这正是高度 t − y 处那个圆的面积。所以圆环部分组成的立体，一层一层的面积都和碟内部相同，只是倒了过来。根据卡瓦列里原理（祖暅原理），两者[[volumen|体积]]相同。它们合起来填满圆柱，因此各占**正好一半**。

**焦点。** F 位于 (0 | f)。设 P(x | y) 是抛物线上一点。由 x² = 4f · y 得 PF² = x² + (y − f)² = (y + f)²。所以 P 到 F 的距离等于它到水平直线 y = −f 的距离。这条直线上位于 P 正下方的点记为 L。因此线段 FL 的垂直平分线（它经过 P）就是 P 处的切线：它上面任何另一点 Q 都有 QF = QL，而斜线段 QL 比 Q 到那条水平直线的垂直距离长。所以 Q 在抛物线下方，这条垂直平分线与抛物线只在 P 处相接触。在等腰三角形 FPL 中，它平分 PF 与 PL 的夹角。从上方平行于轴射来的光线，就是 LP 的延长线。它与切线的夹角等于 PL 与切线的夹角，也就等于 PF 与切线的夹角。因此按照反射定律，它正好经过 F。这对抛物线上**每一个**点 P 都成立。`,
    en: `**The depth.** Cut the dish open through its axis. The edge of the cut is the parabola y = x² : (4f), with its vertex at the origin. The rim of the dish is at x = r = D : 2. Substituting this gives the depth t = r² : (4f). Because f is in the denominator: twice the focal length, half the depth.

**Half of the cylinder.** Put the dish into a cylinder with radius r and height t. Cut horizontally at height y. Inside the dish you get a circle with x² = 4f · y, so its area is 4π · f · y. Around it a ring remains in the cylinder: π · r² − 4π · f · y. Since r² = 4f · t, this is 4π · f · (t − y). That is the size of the circle at height t − y. So the ring-shaped solid has, layer by layer, the same areas as the dish, only upside down. By Cavalieri's principle both have the same [[volumen|volume]]. Together they fill the cylinder, so each is **exactly half**.

**The focus.** F is at (0 | f). Let P(x | y) be a point of the parabola. With x² = 4f · y it follows that PF² = x² + (y − f)² = (y + f)². So P is as far from F as from the horizontal line y = −f. Let L be the point on this line vertically below P. Therefore the perpendicular bisector of the segment FL (it passes through P) is the tangent at P: every other point Q on it has QF = QL, and the slanted segment QL is longer than the vertical distance from Q to the line. So Q lies below the parabola, and the bisector touches it only at P. In the isosceles triangle FPL it bisects the angle between PF and PL. A light ray coming from above, parallel to the axis, is the extension of LP. It makes the same angle with the tangent as PL, and therefore as PF. By the law of reflection it therefore passes exactly through F. This is true for **every** point P.`
  },
  formula: {
    intro: {
      de: 'Drei Gleichungen beschreiben die ganze Schüssel: ihr Profil, ihre Tiefe und ihr Volumen.',
      zh: '三个式子就能描述整个碟：它的截面、深度和容积。',
      en: 'Three equations describe the whole dish: its profile, its depth and its volume.'
    },
    eq: {
      de: 'y = x² : (4f)    t = r² : (4f)    V = ½ · π · r² · t',
      zh: 'y = x² ÷ (4f)    t = r² ÷ (4f)    V = ½ · π · r² · t',
      en: 'y = x² : (4f)    t = r² : (4f)    V = ½ · π · r² · t'
    },
    read: {
      de: 'y gleich x Quadrat durch vier f; t gleich r Quadrat durch vier f; V gleich ein halb mal Pi mal r Quadrat mal t.',
      zh: 'y 等于 x 的平方除以四 f；t 等于 r 的平方除以四 f；V 等于二分之一乘 π 乘 r 的平方乘 t。',
      en: 'y equals x squared divided by four f; t equals r squared divided by four f; V equals one half times pi times r squared times t.'
    },
    symbols: [
      ['x, y', { de: 'Abstand von der Achse und Höhe über dem Scheitel in cm', zh: '到轴的距离和顶点以上的高度（cm）', en: 'distance from the axis and height above the vertex in cm' }],
      ['f', { de: 'Brennweite in cm', zh: '焦距（cm）', en: 'focal length in cm' }],
      ['r', { de: 'Radius der Öffnung in cm, r = D : 2', zh: '开口半径（cm），r = D ÷ 2', en: 'radius of the opening in cm, r = D : 2' }],
      ['t', { de: 'Tiefe in cm', zh: '深度（cm）', en: 'depth in cm' }],
      ['V', { de: 'Volumen in cm³; 1000 cm³ = 1 L', zh: '容积（cm³）；1000 cm³ = 1 L', en: 'volume in cm³; 1000 cm³ = 1 L' }]
    ],
    example: {
      de: `Zweite Aufgabe: D = 55 cm, f = 20 cm, also r = 27,5 cm.

t = 27,5² : (4 · 20) = 756,25 : 80 ≈ 9,45 cm

V = ½ · π · 756,25 · 9,45 ≈ 11 230 cm³, also etwa **11,23 L**.

Setzt du t in V ein, erhältst du V = π · r⁴ : (8f). Bei festem f wächst das Volumen mit r⁴.`,
      zh: `第二个任务：D = 55 cm，f = 20 cm，所以 r = 27.5 cm。

t = 27.5² ÷ (4 · 20) = 756.25 ÷ 80 ≈ 9.45 cm

V = ½ · π · 756.25 · 9.45 ≈ 11 230 cm³，即约 **11.23 L**。

把 t 代入 V，得到 V = π · r⁴ ÷ (8f)。f 固定时，容积随 r⁴ 增长。`,
      en: `Second task: D = 55 cm, f = 20 cm, so r = 27.5 cm.

t = 27.5² : (4 · 20) = 756.25 : 80 ≈ 9.45 cm

V = ½ · π · 756.25 · 9.45 ≈ 11,230 cm³, that is about **11.23 L**.

Substituting t into V gives V = π · r⁴ : (8f). For fixed f the volume grows with r⁴.`
    },
    deeper: {
      de: 'Warum ist die Tangente in P(a | a² : (4f)) die Winkelhalbierende? Die Gerade y = a · x : (2f) − a² : (4f) hat mit der Parabel nur P gemeinsam, denn Gleichsetzen ergibt (x − a)² = 0. Sie ist also die Tangente. Ihre Steigung ist a : (2f), die Steigung von FL mit L(a | −f) ist −2f : a (für a ≠ 0). Das Produkt ist −1: Die Tangente steht senkrecht auf FL. Sie geht durch die Mitte (a : 2 | 0) von FL. Im gleichschenkligen Dreieck FPL ist sie damit die Symmetrieachse.',
      zh: '为什么 P(a | a² ÷ (4f)) 处的切线是角平分线？直线 y = a · x ÷ (2f) − a² ÷ (4f) 与抛物线只有公共点 P，因为联立后得到 (x − a)² = 0。所以它就是切线。它的斜率是 a ÷ (2f)，而 L(a | −f) 时直线 FL 的斜率是 −2f ÷ a（a ≠ 0）。两者之积为 −1：切线垂直于 FL。它还经过 FL 的中点 (a ÷ 2 | 0)。所以它是等腰三角形 FPL 的对称轴。',
      en: 'Why is the tangent at P(a | a² : (4f)) the angle bisector? The line y = a · x : (2f) − a² : (4f) has only P in common with the parabola, because setting them equal gives (x − a)² = 0. So it is the tangent. Its slope is a : (2f), and the slope of FL with L(a | −f) is −2f : a (for a ≠ 0). The product is −1: the tangent is perpendicular to FL. It passes through the midpoint (a : 2 | 0) of FL. So it is the axis of symmetry of the isosceles triangle FPL.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je größer die Brennweite, desto tiefer die Schüssel.“', zh: '“焦距越大，碟越深。”', en: '"The greater the focal length, the deeper the dish."' },
      fix: {
        de: 'Umgekehrt: f steht im Nenner von t = r² : (4f). Bei gleichem Durchmesser macht ein größeres f die Schüssel **flacher**, der Brennpunkt rückt höher.',
        zh: '正好相反：t = r² ÷ (4f) 中 f 在分母上。直径相同时，f 越大碟越**浅**，焦点越高。',
        en: 'The other way round: f is in the denominator of t = r² : (4f). At the same diameter a larger f makes the dish **flatter**, and the focus moves higher.'
      }
    },
    {
      claim: { de: '„Doppelter Durchmesser, doppelte Tiefe.“', zh: '“直径加倍，深度也加倍。”', en: '"Double the diameter, double the depth."' },
      fix: {
        de: 'Bei gleichem f wächst die Tiefe mit r². Doppelter Durchmesser heißt **vierfache** Tiefe und sogar sechzehnfaches Volumen.',
        zh: 'f 相同时，深度随 r² 增长。直径加倍，深度变为**四倍**，容积甚至变为十六倍。',
        en: 'At the same f the depth grows with r². Twice the diameter means **four times** the depth and even sixteen times the volume.'
      }
    },
    {
      claim: { de: '„Ein Paraboloid fasst ein Drittel des Zylinders, wie ein Kegel.“', zh: '“抛物面和圆锥一样，只装圆柱的三分之一。”', en: '"A paraboloid holds a third of the cylinder, like a cone."' },
      fix: {
        de: 'Die Schüssel ist bauchiger als der Kegel mit gleicher Öffnung und Höhe. Sie fasst die **Hälfte** des Zylinders.',
        zh: '与开口和高度相同的圆锥相比，碟更“鼓”。它装的是圆柱的**一半**。',
        en: 'The dish bulges more than the cone with the same opening and height. It holds **half** of the cylinder.'
      }
    },
    {
      claim: { de: '„Der Brennpunkt liegt immer auf Höhe des Randes.“', zh: '“焦点总是和碟口一样高。”', en: '"The focus is always level with the rim."' },
      fix: {
        de: 'Er liegt im Abstand f über dem Scheitel. Bei D = 80 cm und f = 20 cm ist die Tiefe auch 20 cm, da passt es. Bei f = 40 cm ist die Schüssel nur 10 cm tief, und der Brennpunkt liegt weit über dem Rand.',
        zh: '焦点位于顶点上方 f 处。D = 80 cm、f = 20 cm 时深度也是 20 cm，这时确实如此。f = 40 cm 时碟只有 10 cm 深，焦点远在碟口上方。',
        en: 'It is at a distance f above the vertex. With D = 80 cm and f = 20 cm the depth is also 20 cm, so there it fits. With f = 40 cm the dish is only 10 cm deep, and the focus is far above the rim.'
      }
    }
  ],
  life: {
    de: `**Satellitenschüssel:** Die Signale kommen fast parallel an und werden zum Empfänger im Brennpunkt reflektiert. Viele Schüsseln am Haus sind nur ein seitlich herausgeschnittenes Stück eines Paraboloids, damit der Empfänger nicht im Weg ist.

**Solarkocher:** Ein Parabolspiegel, der auf die Sonne gerichtet ist, sammelt das Licht am Brennpunkt. Dort kann man Wasser erhitzen.

**Radioteleskop:** Große Schüsseln sammeln schwache Radiowellen aus dem All.

**Taschenlampe mit Parabolspiegel:** Hier läuft das Licht umgekehrt. Sitzt die Lampe im Brennpunkt, verlassen die reflektierten Strahlen den Spiegel fast parallel.

In der nächsten Lektion **„Der Weg um das Beet: quadratische Gleichungen“** taucht x² wieder auf: Du suchst, wie breit ein Weg für eine bestimmte Fläche sein muss.`,
    zh: `**卫星天线：** 信号几乎平行地到达，反射后汇聚到焦点处的接收器上。很多家用天线只是抛物面偏一侧的一块，这样接收器就不会挡住信号。

**太阳灶：** 对准太阳的抛物面镜把阳光聚到焦点上，在那里可以烧水。

**射电望远镜：** 巨大的碟面收集来自太空的微弱无线电波。

**带抛物面反光镜的手电筒：** 这里光的走向正好相反。灯放在焦点处，反射出去的光线几乎是平行的。

下一课 **“花坛四周的小路：二次方程”** 中 x² 又会出现：你要找出小路多宽才能得到指定的面积。`,
    en: `**Satellite dish:** the signals arrive almost parallel and are reflected to the receiver at the focus. Many dishes on houses are only a piece cut from one side of a paraboloid, so that the receiver is not in the way.

**Solar cooker:** a parabolic mirror pointed at the Sun collects the light at the focus. There you can heat water.

**Radio telescope:** large dishes collect weak radio waves from space.

**Torch with a parabolic mirror:** here the light travels the other way. If the lamp sits at the focus, the reflected rays leave the mirror almost parallel.

In the next lesson **"The path round the flower bed: quadratic equations"** x² appears again: you look for how wide a path must be to have a given area.`
  },
  quiz: [
    {
      q: { de: 'Eine Schüssel in Form eines Paraboloids hat den Durchmesser D = 40 cm und die Brennweite f = 10 cm. Wie tief ist sie?', zh: '一个抛物面形的碟直径 D = 40 cm，焦距 f = 10 cm。它有多深？', en: 'A paraboloid-shaped dish has diameter D = 40 cm and focal length f = 10 cm. How deep is it?' },
      options: [
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '40 cm', zh: '40 cm', en: '40 cm' },
        { de: '20 cm', zh: '20 cm', en: '20 cm' }
      ],
      answer: 0,
      explain: { de: 'Mit dem Radius r = 20 cm rechnen: t = 20² : 40 = 10 cm. Wer den Durchmesser einsetzt, erhält fälschlich 40 cm.', zh: '要用半径 r = 20 cm：t = 20² ÷ 40 = 10 cm。若把直径代入，就会错得 40 cm。', en: 'Use the radius r = 20 cm: t = 20² : 40 = 10 cm. Using the diameter wrongly gives 40 cm.' }
    },
    {
      q: { de: 'Die Brennweite bleibt gleich, der Durchmesser wird verdoppelt. Das Fassungsvermögen wird …', zh: '焦距不变，直径加倍。容积变为原来的……', en: 'The focal length stays the same and the diameter is doubled. The capacity becomes …' },
      options: [
        { de: '16-mal so groß', zh: '16 倍', en: '16 times as large' },
        { de: '4-mal so groß', zh: '4 倍', en: '4 times as large' },
        { de: '8-mal so groß', zh: '8 倍', en: '8 times as large' }
      ],
      answer: 0,
      explain: { de: 'V = π · r⁴ : (8f), und 2⁴ = 16.', zh: 'V = π · r⁴ ÷ (8f)，而 2⁴ = 16。', en: 'V = π · r⁴ : (8f), and 2⁴ = 16.' }
    },
    {
      q: { de: 'Wo liegt der Brennpunkt bei D = 40 cm und f = 10 cm?', zh: 'D = 40 cm、f = 10 cm 时，焦点在哪里？', en: 'Where is the focus for D = 40 cm and f = 10 cm?' },
      options: [
        { de: 'In der Mitte der Öffnung, auf Höhe des Randes', zh: '在开口中心，与碟口一样高', en: 'In the middle of the opening, level with the rim' },
        { de: 'Oberhalb der Öffnung', zh: '在开口上方', en: 'Above the opening' },
        { de: 'Im Inneren, auf halber Tiefe', zh: '在碟内一半深度处', en: 'Inside, at half the depth' }
      ],
      answer: 0,
      explain: { de: 'Die Tiefe ist 10 cm und f ist auch 10 cm. Der Brennpunkt liegt also genau in der Ebene des Randes.', zh: '深度是 10 cm，f 也是 10 cm。所以焦点正好在碟口所在平面内。', en: 'The depth is 10 cm and f is also 10 cm. So the focus lies exactly in the plane of the rim.' }
    }
  ],
  ledger: [
    { v: 13.33, calc: () => 40 ** 2 / (4 * 30), note: 'depth D80 f30' },
    { v: 33.51, calc: () => Math.PI * 40 ** 4 / (8 * 30) / 1000, note: 'volume D80 f30' },
    { v: 20, calc: () => 40 ** 2 / (4 * 20), note: 'depth D80 f20' },
    { v: 50.27, calc: () => Math.PI * 40 ** 4 / (8 * 20) / 1000, note: 'volume D80 f20' },
    { v: 11.43, calc: () => 40 ** 2 / (4 * 35), note: 'depth D80 f35' },
    { v: 28.72, calc: () => Math.PI * 40 ** 4 / (8 * 35) / 1000, note: 'volume D80 f35' },
    { v: 10, calc: () => 40 ** 2 / (4 * 40), note: 'depth D80 f40' },
    { v: 25.13, calc: () => Math.PI * 40 ** 4 / (8 * 40) / 1000, note: 'volume D80 f40' },
    { v: 7.81, calc: () => 25 ** 2 / 80, note: 'depth D50 f20' },
    { v: 7.67, calc: () => Math.PI * 25 ** 4 / 160 / 1000, note: 'volume D50 f20' },
    { v: 9.45, calc: () => 27.5 ** 2 / 80, note: 'depth D55 f20' },
    { v: 11.23, calc: () => Math.PI * 27.5 ** 4 / 160 / 1000, note: 'volume D55 f20' },
    { v: 15, calc: () => 60 ** 2 / (4 * 60), note: 'depth D120 f60' },
    { v: 84.82, calc: () => Math.PI * 60 ** 4 / (8 * 60) / 1000, note: 'volume D120 f60' },
    { v: 27.5, calc: () => 55 / 2, note: 'radius D55' },
    { v: 756.25, calc: () => 27.5 ** 2, note: 'r squared' },
    { v: 11230, calc: () => Math.round(Math.PI * 27.5 ** 4 / 160 / 10) * 10, note: 'volume in cm3' }
  ]
});
