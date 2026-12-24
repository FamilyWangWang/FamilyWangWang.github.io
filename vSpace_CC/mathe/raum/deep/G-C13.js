/* G-C13 · Wissen: Der Satz des Pythagoras / 勾股定理 / Pythagoras’ theorem */
Lab.deep({
  id: 'G-C13',
  lead: {
    de: 'Im rechtwinkligen Dreieck sind die Quadrate über den beiden kurzen Seiten zusammen genauso groß wie das Quadrat über der längsten Seite: **a² + b² = c²**. Das ist der [[satz_des_pythagoras|Satz des Pythagoras]]. Mit ihm berechnest du eine fehlende Seite aus den beiden anderen.',
    zh: '在直角三角形中，两条短边上的正方形加起来，和最长边上的正方形一样大：**a² + b² = c²**。这就是[[satz_des_pythagoras|勾股定理]]。用它可以由两条边算出缺少的第三条边。',
    en: 'In a right-angled triangle the squares on the two short sides together are exactly as large as the square on the longest side: **a² + b² = c²**. This is [[satz_des_pythagoras|Pythagoras’ theorem]]. With it you calculate a missing side from the other two.'
  },
  seen: {
    de: `Im Labor lag ein Dreieck, und auf jeder Seite stand ein flacher Kasten mit quadratischer Grundfläche, 1 cm tief. Die Kästen auf a = 3 cm und b = 4 cm waren randvoll, zwischen beiden Seiten lag ein rechter Winkel: γ = 90°. Die längste Seite c liegt dem rechten Winkel gegenüber. Sie heißt [[hypotenuse|Hypotenuse]], die Seiten a und b heißen dann [[kathete|Katheten]].

Weil jeder Kasten 1 cm tief ist, gehört zu jedem Quadratzentimeter Grundfläche ein Kubikzentimeter Wasser. Deshalb kannst du Flächen vergleichen, indem du Wasser umgießt.

Du hast vorhergesagt, was beim Umgießen passiert, und dann gegossen: Der Kasten auf c wurde **genau voll**. Die Anzeige nannte a² = 9 cm², b² = 16 cm², c² = 25 cm², also c = 5 cm.

Danach hast du a und b geändert und γ = 90° gelassen. Auch bei a = 6 cm und b = 8 cm wird der große Kasten genau voll: 36 cm² + 64 cm² = 100 cm². Bei a = 5 cm und b = 5 cm ist c ≈ 7,1 cm keine ganze Zahl, trotzdem passt das Wasser genau: 25 cm² + 25 cm² = 50 cm².

Zum Schluss hast du den Winkel verändert. Für a = 3 cm und b = 4 cm zeigt das Labor:

<table><tr><th>γ</th><th>c</th><th>c²</th><th>a² + b²</th><th>Kasten auf c</th></tr><tr><td>60°</td><td>3,6 cm</td><td>13 cm²</td><td>25 cm²</td><td>läuft über</td></tr><tr><td>90°</td><td>5 cm</td><td>25 cm²</td><td>25 cm²</td><td>genau voll</td></tr><tr><td>120°</td><td>6,1 cm</td><td>37 cm²</td><td>25 cm²</td><td>nur 68 % voll</td></tr></table>`,
    zh: `实验室里放着一个三角形，每条边上立着一个 1 cm 深的扁平盒子，底面是正方形。a = 3 cm 和 b = 4 cm 边上的盒子装满了水，这两条边之间是直角：γ = 90°。最长的边 c 与直角相对，叫作[[hypotenuse|斜边]]，这时边 a 和边 b 叫作[[kathete|直角边]]。

每个盒子都是 1 cm 深，所以每 1 平方厘米底面积对应 1 立方厘米的水。因此只要把水倒来倒去，就能比较面积。

你先预测倒水的结果，然后倒水：c 边上的盒子**正好装满**。读数显示 a² = 9 cm²，b² = 16 cm²，c² = 25 cm²，所以 c = 5 cm。

接着你改变 a 和 b，保持 γ = 90°。a = 6 cm、b = 8 cm 时大盒子同样正好装满：36 cm² + 64 cm² = 100 cm²。a = 5 cm、b = 5 cm 时 c ≈ 7.1 cm 不是整数，但水还是正好装下：25 cm² + 25 cm² = 50 cm²。

最后你改变了角度。对 a = 3 cm、b = 4 cm，实验室显示：

<table><tr><th>γ</th><th>c</th><th>c²</th><th>a² + b²</th><th>c 边上的盒子</th></tr><tr><td>60°</td><td>3.6 cm</td><td>13 cm²</td><td>25 cm²</td><td>水溢出</td></tr><tr><td>90°</td><td>5 cm</td><td>25 cm²</td><td>25 cm²</td><td>正好装满</td></tr><tr><td>120°</td><td>6.1 cm</td><td>37 cm²</td><td>25 cm²</td><td>只装到 68 %</td></tr></table>`,
    en: `In the lab there was a triangle, and on each side stood a flat box 1 cm deep with a square base. The boxes on a = 3 cm and b = 4 cm were full to the brim, and between these two sides there was a right angle: γ = 90°. The longest side c lies opposite the right angle. It is called the [[hypotenuse]], and the sides a and b are then called the [[kathete|legs]].

Because every box is 1 cm deep, each square centimetre of base holds one cubic centimetre of water. That is why you can compare areas by pouring water.

You predicted what would happen and then poured: the box on c became **exactly full**. The readout showed a² = 9 cm², b² = 16 cm², c² = 25 cm², so c = 5 cm.

Then you changed a and b and kept γ = 90°. With a = 6 cm and b = 8 cm the large box also becomes exactly full: 36 cm² + 64 cm² = 100 cm². With a = 5 cm and b = 5 cm, c ≈ 7.1 cm is not a whole number, yet the water still fits exactly: 25 cm² + 25 cm² = 50 cm².

Finally you changed the angle. For a = 3 cm and b = 4 cm the lab shows:

<table><tr><th>γ</th><th>c</th><th>c²</th><th>a² + b²</th><th>box on c</th></tr><tr><td>60°</td><td>3.6 cm</td><td>13 cm²</td><td>25 cm²</td><td>overflows</td></tr><tr><td>90°</td><td>5 cm</td><td>25 cm²</td><td>25 cm²</td><td>exactly full</td></tr><tr><td>120°</td><td>6.1 cm</td><td>37 cm²</td><td>25 cm²</td><td>only 68 % full</td></tr></table>`
  },
  why: {
    de: `Das Wassermodell zeigt den Satz an einzelnen Beispielen. Ein Beweis muss aber für **jedes** rechtwinklige Dreieck gelten. Dafür genügen vier gleiche Kopien des Dreiecks und ein großes Quadrat mit der Seitenlänge a + b.

**Erste Lage:** Lege in jede Ecke des großen Quadrats ein Dreieck, immer mit der Kathete a an der Kathete b des nächsten entlang einer Quadratseite. In der Mitte bleibt ein Viereck frei, dessen vier Seiten alle c lang sind. Es ist sogar ein Quadrat: Jeder Eckpunkt des Vierecks liegt auf einer Seite des großen Quadrats. Dort treffen sich die zwei verschiedenen spitzen Winkel aus zwei benachbarten Dreiecken und der Winkel des Vierecks, zusammen 180°. Wegen der Winkelsumme 180° im Dreieck sind die beiden spitzen Winkel zusammen 90°, also bleiben für das Viereck 90°. Frei bleibt also die Fläche **c²**.

**Zweite Lage:** Schiebe dieselben vier Dreiecke im selben großen Quadrat so zusammen, dass je zwei ein Rechteck mit den Seiten a und b bilden. Lege die beiden Rechtecke in zwei gegenüberliegende Ecken, eines quer, eines hochkant. Frei bleiben jetzt zwei Quadrate mit den Flächen **a²** und **b²**.

Beide Male ist es dasselbe große Quadrat, und beide Male liegen dieselben vier Dreiecke darin. Also muss auch die freie Fläche gleich groß sein: **a² + b² = c²**.

Der rechte Winkel ist wirklich nötig. Halte a und b fest und öffne den Winkel γ wie bei einem Zirkel: Je größer γ wird, desto länger wird c. Nur bei genau 90° ist c² = a² + b². Deshalb gilt auch die Umkehrung: Stimmt a² + b² = c², dann liegt gegenüber von c ein rechter Winkel.`,
    zh: `水模型只在一个个例子上展示了这个定理。而证明必须对**每一个**直角三角形都成立。为此只需要四个完全相同的三角形和一个边长为 a + b 的大正方形。

**第一种摆法：** 在大正方形的每个角上放一个三角形，让每个三角形的直角边 a 和下一个三角形的直角边 b 沿着同一条边相接。中间空出一个四边形，四条边长都是 c。它确实是正方形：四边形的每个顶点都在大正方形的一条边上。在那里，相邻两个三角形的两个不同的锐角和四边形的一个内角合起来是 180°。由于三角形内角和是 180°，这两个锐角之和是 90°，所以四边形的内角是 90°。于是空出的面积是 **c²**。

**第二种摆法：** 在同样的大正方形里移动这四个三角形，让每两个拼成一个边长为 a 和 b 的长方形。把两个长方形放在两个相对的角上，一个横放，一个竖放。现在空出的是两个正方形，面积分别是 **a²** 和 **b²**。

两次用的是同一个大正方形，里面是同样的四个三角形。所以空出的面积也必然相等：**a² + b² = c²**。

直角这个条件确实不可缺少。固定 a 和 b，像张开圆规那样张大角 γ：γ 越大，c 越长。只有恰好 90° 时才有 c² = a² + b²。因此逆定理也成立：如果 a² + b² = c²，那么 c 所对的角就是直角。`,
    en: `The water model shows the theorem for single examples. A proof, however, has to work for **every** right-angled triangle. Four identical copies of the triangle and a large square with side length a + b are enough.

**First arrangement:** put one triangle into each corner of the large square, so that leg a of each one meets leg b of the next along a side of the square. In the middle a quadrilateral stays free, with all four sides of length c. It really is a square: each of its corners lies on a side of the large square. There the two different acute angles from two neighbouring triangles and the angle of the quadrilateral together make 180°. Since the angles of a triangle add up to 180°, the two acute angles make 90°, so 90° is left for the quadrilateral. The free area is therefore **c²**.

**Second arrangement:** move the same four triangles inside the same large square so that each two form a rectangle with sides a and b. Put the two rectangles into two opposite corners, one lying, one upright. Now two squares stay free, with areas **a²** and **b²**.

Both times it is the same large square, and both times the same four triangles lie inside. So the free area must be equal too: **a² + b² = c²**.

The right angle really is needed. Keep a and b fixed and open the angle γ like a pair of compasses: the larger γ gets, the longer c becomes. Only at exactly 90° is c² = a² + b². That is why the converse also holds: if a² + b² = c², the angle opposite c is a right angle.`
  },
  formula: {
    intro: {
      de: 'Die Formel gilt im rechtwinkligen Dreieck. Dabei ist c immer die Seite gegenüber dem rechten Winkel.',
      zh: '这个公式适用于直角三角形，其中 c 总是与直角相对的那条边。',
      en: 'The formula holds in a right-angled triangle, where c is always the side opposite the right angle.'
    },
    eq: 'a² + b² = c²',
    read: {
      de: 'a Quadrat plus b Quadrat gleich c Quadrat.',
      zh: 'a 的平方加 b 的平方等于 c 的平方。',
      en: 'a squared plus b squared equals c squared.'
    },
    symbols: [
      ['a, b', { de: 'Längen der Katheten, der beiden Seiten am rechten Winkel (in cm)', zh: '两条直角边的长度，即夹着直角的两条边（单位 cm）', en: 'lengths of the legs, the two sides at the right angle (in cm)' }],
      ['c', { de: 'Länge der Hypotenuse, der längsten Seite (in cm)', zh: '斜边的长度，即最长的边（单位 cm）', en: 'length of the hypotenuse, the longest side (in cm)' }]
    ],
    example: {
      de: `**Hypotenuse gesucht:** a = 3 cm, b = 4 cm. c² = 9 cm² + 16 cm² = 25 cm², also c = **5 cm**. Die [[quadratwurzel|Quadratwurzel]] macht aus der Fläche wieder eine Länge.

**Kathete gesucht:** c = 10 cm, a = 6 cm. Stelle um: b² = c² − a² = 100 cm² − 36 cm² = 64 cm², also b = **8 cm**.`,
      zh: `**求斜边：** a = 3 cm，b = 4 cm。c² = 9 cm² + 16 cm² = 25 cm²，所以 c = **5 cm**。[[quadratwurzel|开平方]]把面积重新变回长度。

**求直角边：** c = 10 cm，a = 6 cm。变形得 b² = c² − a² = 100 cm² − 36 cm² = 64 cm²，所以 b = **8 cm**。`,
      en: `**Finding the hypotenuse:** a = 3 cm, b = 4 cm. c² = 9 cm² + 16 cm² = 25 cm², so c = **5 cm**. The [[quadratwurzel|square root]] turns the area back into a length.

**Finding a leg:** c = 10 cm, a = 6 cm. Rearrange: b² = c² − a² = 100 cm² − 36 cm² = 64 cm², so b = **8 cm**.`
    },
    deeper: {
      de: 'Für beliebige Winkel γ gibt es den Kosinussatz: c² = a² + b² − 2ab · cos γ. Bei γ = 90° ist cos γ = 0, und es bleibt der Satz des Pythagoras. Bei γ = 60° ist cos γ = 0,5, also c² = 9 + 16 − 12 = 13 (in cm²) – genau der Wert aus der Tabelle.',
      zh: '对任意的角 γ，有余弦定理：c² = a² + b² − 2ab · cos γ。γ = 90° 时 cos γ = 0，剩下的就是勾股定理。γ = 60° 时 cos γ = 0.5，所以 c² = 9 + 16 − 12 = 13（单位 cm²）——正是表格里的数值。',
      en: 'For any angle γ there is the law of cosines: c² = a² + b² − 2ab · cos γ. At γ = 90°, cos γ = 0, and Pythagoras’ theorem remains. At γ = 60°, cos γ = 0.5, so c² = 9 + 16 − 12 = 13 (in cm²) – exactly the value in the table.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei den Katheten 3 cm und 4 cm ist c = 3 cm + 4 cm = 7 cm.“', zh: '“直角边是 3 cm 和 4 cm，所以 c = 3 cm + 4 cm = 7 cm。”', en: '"With legs of 3 cm and 4 cm, c = 3 cm + 4 cm = 7 cm."' },
      fix: {
        de: 'Addiert werden die **Quadrate**, nicht die Seiten: c² = 25 cm², also c = 5 cm. 7 cm wäre der Umweg entlang beider Katheten. Die Hypotenuse ist die direkte Strecke und darum kürzer.',
        zh: '相加的是**平方**，不是边长：c² = 25 cm²，所以 c = 5 cm。7 cm 是沿两条直角边绕过去的路程。斜边是直达的线段，所以更短。',
        en: 'You add the **squares**, not the sides: c² = 25 cm², so c = 5 cm. 7 cm would be the detour along both legs. The hypotenuse is the direct segment and therefore shorter.'
      }
    },
    {
      claim: { de: '„a² + b² = c² gilt in jedem Dreieck.“', zh: '“a² + b² = c² 对任何三角形都成立。”', en: '"a² + b² = c² holds in every triangle."' },
      fix: {
        de: 'Nur im rechtwinkligen. Bei γ = 60° lief der Kasten über, bei γ = 120° wurde er nicht voll. Prüfe also zuerst, ob ein rechter Winkel da ist.',
        zh: '只对直角三角形成立。γ = 60° 时水溢出来，γ = 120° 时盒子装不满。所以要先检查有没有直角。',
        en: 'Only in a right-angled one. At γ = 60° the box overflowed, at γ = 120° it did not fill up. So check first whether there is a right angle.'
      }
    },
    {
      claim: { de: '„Die beiden gegebenen Zahlen quadriere ich immer und addiere sie.“', zh: '“题目给的两个数，总是平方后相加。”', en: '"I always square the two given numbers and add them."' },
      fix: {
        de: 'Nur wenn beide Katheten sind. Ist die Hypotenuse gegeben, musst du subtrahieren: Bei c = 10 cm und a = 6 cm ist b² = 100 cm² − 36 cm², nicht 100 cm² + 36 cm².',
        zh: '只有当这两个数都是直角边时才行。如果给了斜边，就要相减：c = 10 cm、a = 6 cm 时，b² = 100 cm² − 36 cm²，而不是 100 cm² + 36 cm²。',
        en: 'Only if both are legs. If the hypotenuse is given, you have to subtract: with c = 10 cm and a = 6 cm, b² = 100 cm² − 36 cm², not 100 cm² + 36 cm².'
      }
    },
    {
      claim: { de: '„c² = 25 cm², also ist die Seite c 25 cm lang.“', zh: '“c² = 25 cm²，所以边 c 长 25 cm。”', en: '"c² = 25 cm², so side c is 25 cm long."' },
      fix: {
        de: 'c² ist die **Fläche** des Quadrats über c, gemessen in cm². Die Seitenlänge ist die Wurzel daraus: c = 5 cm.',
        zh: 'c² 是 c 边上正方形的**面积**，单位是 cm²。边长是它的平方根：c = 5 cm。',
        en: 'c² is the **area** of the square on c, measured in cm². The side length is its square root: c = 5 cm.'
      }
    }
  ],
  life: {
    de: `**Bildschirme:** Ein rechteckiger Bildschirm ist 80 cm breit und 45 cm hoch. Breite, Höhe und Diagonale bilden ein rechtwinkliges Dreieck, die Diagonale ist also √(80² + 45²) cm ≈ 92 cm.

**Luftlinie:** Gehst du auf ebenem Gelände 300 m nach Osten und dann 400 m nach Norden, bist du in gerader Linie 500 m vom Start entfernt.

**Rechte Ecke prüfen:** Miss an einer Ecke 60 cm an der einen und 80 cm an der anderen Kante ab. Liegen die beiden Marken genau 100 cm auseinander, ist die Ecke rechtwinklig. Das nutzt die Umkehrung des Satzes.

In der nächsten Lektion **„Die Knotenschnur: rechte Winkel mit Pythagoras“** spannst du mit diesem Gedanken selbst rechte Winkel aus einem Seil mit Knoten.`,
    zh: `**屏幕：** 一块长方形屏幕宽 80 cm、高 45 cm。宽、高和对角线组成一个直角三角形，所以对角线长 √(80² + 45²) cm ≈ 92 cm。

**直线距离：** 在平地上先向东走 300 m，再向北走 400 m，你离起点的直线距离是 500 m。

**检查直角：** 在一个墙角处，沿一条边量 60 cm，沿另一条边量 80 cm。如果两个记号之间正好相距 100 cm，这个角就是直角。这里用的是勾股定理的逆定理。

下一课**“绳结：用勾股定理作直角”**里，你将用这个想法，亲手拿打了结的绳子拉出直角。`,
    en: `**Screens:** a rectangular screen is 80 cm wide and 45 cm high. Width, height and diagonal form a right-angled triangle, so the diagonal is √(80² + 45²) cm ≈ 92 cm.

**Straight-line distance:** if you walk 300 m east and then 400 m north on level ground, you are 500 m from the start in a straight line.

**Checking a square corner:** at a corner, mark 60 cm along one edge and 80 cm along the other. If the two marks are exactly 100 cm apart, the corner is a right angle. This uses the converse of the theorem.

In the next lesson **"The knotted rope: right angles with Pythagoras"** you use this idea to stretch right angles yourself with a knotted rope.`
  },
  quiz: [
    {
      q: { de: 'Ein rechtwinkliges Dreieck hat die Katheten 8 cm und 15 cm. Wie lang ist die Hypotenuse?', zh: '一个直角三角形的两条直角边是 8 cm 和 15 cm。斜边多长？', en: 'A right-angled triangle has legs of 8 cm and 15 cm. How long is the hypotenuse?' },
      options: [
        { de: '17 cm', zh: '17 cm', en: '17 cm' },
        { de: '23 cm', zh: '23 cm', en: '23 cm' },
        { de: '289 cm', zh: '289 cm', en: '289 cm' }
      ],
      answer: 0,
      explain: { de: 'c² = 64 + 225 = 289, also c = 17 cm. 23 cm wäre die Summe der Seiten, 289 die Quadratzahl vor dem Wurzelziehen.', zh: 'c² = 64 + 225 = 289，所以 c = 17 cm。23 cm 是边长之和，289 是开平方之前的平方值。', en: 'c² = 64 + 225 = 289, so c = 17 cm. 23 cm would be the sum of the sides, 289 is the square before taking the root.' }
    },
    {
      q: { de: 'Welches Dreieck mit diesen Seitenlängen ist rechtwinklig?', zh: '下面哪组边长组成直角三角形？', en: 'Which triangle with these side lengths is right-angled?' },
      options: [
        { de: '9 cm, 12 cm, 15 cm', zh: '9 cm、12 cm、15 cm', en: '9 cm, 12 cm, 15 cm' },
        { de: '5 cm, 6 cm, 7 cm', zh: '5 cm、6 cm、7 cm', en: '5 cm, 6 cm, 7 cm' },
        { de: '4 cm, 5 cm, 6 cm', zh: '4 cm、5 cm、6 cm', en: '4 cm, 5 cm, 6 cm' }
      ],
      answer: 0,
      explain: { de: '81 + 144 = 225 = 15². Dagegen ist 25 + 36 = 61 und nicht 49, und 16 + 25 = 41 und nicht 36.', zh: '81 + 144 = 225 = 15²。而 25 + 36 = 61，不等于 49；16 + 25 = 41，不等于 36。', en: '81 + 144 = 225 = 15². But 25 + 36 = 61, not 49, and 16 + 25 = 41, not 36.' }
    },
    {
      q: { de: 'Im Wassermodell sind die Kästen auf a und b voll, und es ist γ = 100°. Was passiert beim Umgießen in den Kasten auf c?', zh: '在水模型中，a 和 b 边上的盒子装满水，γ = 100°。把水倒进 c 边上的盒子会怎样？', en: 'In the water model the boxes on a and b are full and γ = 100°. What happens when you pour into the box on c?' },
      options: [
        { de: 'Er wird nicht voll.', zh: '装不满。', en: 'It does not fill up.' },
        { de: 'Er läuft über.', zh: '水溢出来。', en: 'It overflows.' },
        { de: 'Er wird genau voll.', zh: '正好装满。', en: 'It becomes exactly full.' }
      ],
      answer: 0,
      explain: { de: 'Bei einem Winkel über 90° ist c länger als beim rechten Winkel. Darum ist c² größer als a² + b², und das Wasser reicht nicht.', zh: '角大于 90° 时，c 比直角时长。因此 c² 大于 a² + b²，水不够装满。', en: 'With an angle above 90°, c is longer than with a right angle. So c² is greater than a² + b², and the water is not enough.' }
    }
  ],
  ledger: [
    { v: 9, calc: () => 3 * 3, note: 'a²' },
    { v: 16, calc: () => 4 * 4, note: 'b²' },
    { v: 25, calc: () => 3 * 3 + 4 * 4, note: 'a² + b²' },
    { v: 5, calc: () => Math.sqrt(25), note: 'c for 3, 4' },
    { v: 36, calc: () => 6 * 6, note: '6²' },
    { v: 64, calc: () => 8 * 8, note: '8²' },
    { v: 100, calc: () => 36 + 64, note: '6² + 8²' },
    { v: 7.1, calc: () => Math.sqrt(50), approx: true, note: 'c for 5, 5' },
    { v: 50, calc: () => 25 + 25, note: '5² + 5²' },
    { v: 13, calc: () => 25 - 24 * Math.cos(Math.PI / 3), note: 'c² at 60°' },
    { v: 3.6, calc: () => Math.sqrt(13), approx: true, note: 'c at 60°' },
    { v: 37, calc: () => 25 - 24 * Math.cos(2 * Math.PI / 3), note: 'c² at 120°' },
    { v: 6.1, calc: () => Math.sqrt(37), approx: true, note: 'c at 120°' },
    { v: 68, calc: () => 100 * 25 / 37, approx: true, note: 'fill percent at 120°' },
    { v: 92, calc: () => Math.sqrt(80 * 80 + 45 * 45), approx: true, note: 'screen diagonal in cm' },
    { v: 500, calc: () => Math.hypot(300, 400), note: 'straight distance in m' },
    { v: 100, calc: () => Math.hypot(60, 80), note: 'corner check in cm' },
    { v: 17, calc: () => Math.sqrt(64 + 225), note: 'quiz 1' },
    { v: 289, calc: () => 64 + 225, note: 'quiz 1 c²' },
    { v: 23, calc: () => 8 + 15, note: 'quiz 1 wrong option: sum of legs' },
    { v: 81, calc: () => 9 * 9, note: 'quiz 2' },
    { v: 144, calc: () => 12 * 12, note: 'quiz 2' },
    { v: 225, calc: () => 81 + 144, note: 'quiz 2' },
    { v: 49, calc: () => 7 * 7, note: 'quiz 2' },
    { v: 61, calc: () => 25 + 36, note: 'quiz 2' },
    { v: 41, calc: () => 16 + 25, note: 'quiz 2' }
  ]
});
