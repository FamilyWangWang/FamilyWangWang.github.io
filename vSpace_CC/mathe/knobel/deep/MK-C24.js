/* MK-C24 · Wissen: Falten ist Spiegeln */
Lab.deep({
  id: 'MK-C24',
  lead: {
    de: 'Jede Faltaufgabe ist eine Spiegelung in Verkleidung. Der umgeklappte Teil behält alle Längen und Winkel, und die Faltlinie ist die Spiegelachse. Dazu kommt fast immer ein kleines rechtwinkliges Dreieck.',
    zh: '每道折纸题都是伪装起来的轴对称。翻过去的部分长度和角都不变，折痕就是对称轴。另外几乎总有一个小直角三角形。',
    en: 'Every folding problem is a reflection in disguise. The folded part keeps all lengths and angles, and the crease is the mirror line. In addition there is almost always a small right-angled triangle.'
  },
  seen: {
    de: '<table><tr><th>Blatt a × b</th><th>x = AS</th><th>doppelte Fläche</th><th>Faltlinie PQ (Ecke auf Ecke)</th></tr><tr><td>8 × 4</td><td>5</td><td>10</td><td>4,47</td></tr><tr><td>9 × 3</td><td>5</td><td>7,5</td><td>3,16</td></tr><tr><td>16 × 12</td><td>12,5</td><td>75</td><td>15</td></tr><tr><td>18 × 12</td><td>13</td><td>78</td><td>14,42</td></tr></table>',
    zh: '<table><tr><th>纸 a × b</th><th>x = AS</th><th>重叠面积</th><th>折痕 PQ（角对角）</th></tr><tr><td>8 × 4</td><td>5</td><td>10</td><td>4.47</td></tr><tr><td>9 × 3</td><td>5</td><td>7.5</td><td>3.16</td></tr><tr><td>16 × 12</td><td>12.5</td><td>75</td><td>15</td></tr><tr><td>18 × 12</td><td>13</td><td>78</td><td>14.42</td></tr></table>',
    en: '<table><tr><th>sheet a × b</th><th>x = AS</th><th>double area</th><th>crease PQ (corner on corner)</th></tr><tr><td>8 × 4</td><td>5</td><td>10</td><td>4.47</td></tr><tr><td>9 × 3</td><td>5</td><td>7.5</td><td>3.16</td></tr><tr><td>16 × 12</td><td>12.5</td><td>75</td><td>15</td></tr><tr><td>18 × 12</td><td>13</td><td>78</td><td>14.42</td></tr></table>'
  },
  why: {
    de: '**Warum ist die doppelte Stelle gleichschenklig?** Die Diagonale AC bildet mit AB und mit DC denselben Winkel, denn AB und DC sind parallel (Wechselwinkel). Beim Falten klappt AB um die Diagonale nach oben. Der Winkel zwischen der umgeklappten Seite und der Diagonale bleibt gleich groß. Im Dreieck ASC stehen also bei A und C gleiche Winkel, und AS = SC.\n\n**Warum genügt dann Pythagoras?** Wegen SC = x bleibt auf der Seite DC das Stück DS = a − x. Das Dreieck ASD hat bei D einen rechten Winkel, die Hypotenuse x und die Katheten b und a − x. Aus b² + (a − x)² = x² fällt beim Ausrechnen x² heraus. Übrig bleibt eine einfache Gleichung, und x = (a² + b²) : (2a). Dass das Quadrat verschwindet, ist typisch für Faltaufgaben.\n\n**Warum ist die doppelte Fläche ½ · x · b?** Nimm SC als Grundseite. Die Höhe dazu ist der Abstand der beiden langen Seiten, also b. Bei 8 × 4 ergibt das ½ · 5 · 4 = 10. Das Blatt hat 32, sichtbar sind danach 32 − 10 = 22.\n\n**Warum wird aus der doppelten Blattlänge die vierfache Fläche?** Vergrößert man beide Seiten auf das Doppelte, bleibt die Form gleich. Alle Längen verdoppeln sich, auch x. Flächen hängen von zwei Längen ab und werden viermal so groß: aus 10 wird 40.\n\n**Warum liegt die zweite Faltlinie auf der Mittelsenkrechten?** C soll auf A fallen. Jeder Punkt der Faltlinie bleibt beim Falten liegen, hat also von C denselben Abstand wie von A. Die Punkte mit dieser Eigenschaft bilden die Mittelsenkrechte von AC. Sie geht durch die Mitte des Blattes, aber nicht durch seine Ecken, außer beim Quadrat.\n\n**Warum kommt wieder dasselbe x heraus?** Für den Punkt P auf AB gilt PC = PA = x. Im rechtwinkligen Dreieck PBC sind die Katheten b und a − x. Das ist genau die Gleichung von vorhin. Auch die doppelte Fläche ist wieder ½ · x · b. Zwei verschiedene Faltungen, eine Rechnung.\n\n**Wie lang ist die Faltlinie PQ?** Q liegt auf DC, und zwar um a − x von D entfernt. P liegt um x von A entfernt. Waagerecht liegen sie also x − (a − x) = 2x − a auseinander, senkrecht b. Setzt man x ein, ist 2x − a = b² : a. Nach Pythagoras ist PQ = b : a mal der Länge der Diagonale. Bei 16 × 12 ist die Diagonale 20, also PQ = 15.\n\n**Wie findet man das richtige kleine Dreieck?** Suche nach dem Falten eine Ecke, an der noch ein rechter Winkel des Blattes liegt. Zwei ihrer Seiten sollen auf dem Rand liegen, und die dritte soll die umgeklappte Kante sein. Schreibe an jede Strecke, woher sie stammt: „war vorher PC, also gleich lang“. Nenne eine Länge x und drücke die anderen damit aus. Meist steht dann schon die Gleichung da.\n\n**Welche Länge darf man nicht abmessen?** Alle. Eine Zeichnung zeigt nur, wonach man suchen soll. Im Beweis zählt allein, dass die Spiegelung Längen und Winkel erhält.\n\n**Musterlösung: Ecke auf Ecke.** „Ein Blatt 12 × 9 wird so gefaltet, dass zwei gegenüberliegende Ecken aufeinanderliegen. Wie lang ist die Faltlinie? Falten ist eine Spiegelung an der Faltlinie. P sei ihr Schnittpunkt mit der langen Seite AB. Dann ist PA = PC = x und PB = 12 − x. Im rechtwinkligen Dreieck PBC gilt (12 − x)² + 9² = x², also 225 = 24x und x = 9,375. Ebenso liegt Q auf der Gegenseite um 12 − 9,375 = 2,625 von D entfernt. Waagerecht liegen P und Q um 9,375 − 2,625 = 6,75 auseinander, senkrecht um 9. Die Faltlinie ist √(6,75² + 9²) = √126,5625 = 11,25 lang.“\n\nKontrolle mit der Formel: 9 : 12 · 15 = 11,25. Ein Blatt Papier und ein Lineal bestätigen es in einer Minute.',
    zh: '**为什么重叠部分是等腰三角形？** 对角线 AC 与 AB、DC 所成的角相等，因为 AB 平行于 DC（内错角）。折叠时 AB 绕对角线翻上去，它与对角线的夹角不变。所以三角形 ASC 在 A 和 C 处的角相等，AS = SC。\n\n**为什么接下来用勾股定理就够了？** 因为 SC = x，DC 上剩下 DS = a − x。三角形 ASD 在 D 处是直角，斜边是 x，直角边是 b 和 a − x。由 b² + (a − x)² = x²，展开后 x² 消去，只剩一个简单的方程，x = (a² + b²) ÷ (2a)。平方项消失是折纸题的典型特点。\n\n**为什么重叠面积是 ½ × x × b？** 取 SC 为底，高就是两条长边之间的距离 b。8 × 4 时是 ½ × 5 × 4 = 10。纸的面积是 32，折后能看到 32 − 10 = 22。\n\n**为什么长宽加倍，面积变成四倍？** 两边都放大到两倍，形状不变，所有长度加倍，x 也一样。面积由两个长度决定，变成四倍：10 变成 40。\n\n**为什么第二种折痕在垂直平分线上？** C 要落到 A。折痕上的每一点在折叠时不动，所以到 C 和到 A 的距离相等。具有这种性质的点构成 AC 的垂直平分线。它经过纸的中心，但不经过纸的角，除非是正方形。\n\n**为什么又得到同一个 x？** 对 AB 上的点 P，有 PC = PA = x。直角三角形 PBC 的直角边是 b 和 a − x，正是刚才的方程。重叠面积也还是 ½ × x × b。两种折法，一种计算。\n\n**折痕 PQ 多长？** Q 在 DC 上，离 D 为 a − x；P 离 A 为 x。两者水平相距 x − (a − x) = 2x − a，竖直相距 b。代入 x，得 2x − a = b² ÷ a。由勾股定理，PQ 等于 b ÷ a 乘对角线的长。16 × 12 时对角线是 20，所以 PQ = 15。\n\n**怎样找到那个关键的小三角形？** 折好以后，找一个仍保留纸的直角的顶点，它的两边在纸边上，第三边是翻过去的那条边。在每条线段旁写明来历：“原来是 PC，所以一样长”。把一段设为 x，其余用 x 表示，方程往往就出来了。\n\n**哪些长度不能靠量？** 全都不能。图只告诉你该找什么，证明中只能依靠“轴对称保持长度和角不变”。\n\n**标准解答：角对角。** “一张 12 × 9 的纸折叠，使两个相对的角重合。折痕多长？折叠就是以折痕为轴的对称。设 P 是折痕与长边 AB 的交点，则 PA = PC = x，PB = 12 − x。在直角三角形 PBC 中，(12 − x)² + 9² = x²，所以 225 = 24x，x = 9.375。同样，Q 在对边上离 D 为 12 − 9.375 = 2.625。P 和 Q 水平相距 9.375 − 2.625 = 6.75，竖直相距 9。折痕长 √(6.75² + 9²) = √126.5625 = 11.25。”\n\n用公式验算：9 ÷ 12 × 15 = 11.25。拿一张纸和一把尺子，一分钟就能证实。',
    en: '**Why is the double part isosceles?** The diagonal AC forms the same angle with AB and with DC, because AB and DC are parallel (alternate angles). When folding, AB flips up about the diagonal. The angle between the flipped side and the diagonal keeps its size. So in the triangle ASC there are equal angles at A and C, and AS = SC.\n\n**Why is Pythagoras then enough?** Because of SC = x the piece DS = a − x remains on the side DC. The triangle ASD has a right angle at D, the hypotenuse x and the legs b and a − x. In b² + (a − x)² = x², x² drops out when you work it out. A simple equation remains, and x = (a² + b²) : (2a). That the square disappears is typical of folding problems.\n\n**Why is the double area ½ · x · b?** Take SC as the base. The height on it is the distance between the two long sides, so b. For 8 × 4 this gives ½ · 5 · 4 = 10. The sheet has 32, and afterwards 32 − 10 = 22 are visible.\n\n**Why does twice the size of the sheet give four times the area?** If you enlarge both sides to twice their length, the shape stays the same. All lengths double, x too. Areas depend on two lengths and become four times as large: 10 becomes 40.\n\n**Why does the second crease lie on the perpendicular bisector?** C is to fall on A. Every point of the crease stays in place when folding, so it has the same distance from C as from A. The points with this property form the perpendicular bisector of AC. It passes through the centre of the sheet but not through its corners, except for a square.\n\n**Why does the same x come out again?** For the point P on AB we have PC = PA = x. In the right-angled triangle PBC the legs are b and a − x. This is exactly the equation from before. The double area is again ½ · x · b too. Two different folds, one calculation.\n\n**How long is the crease PQ?** Q lies on DC, at the distance a − x from D. P lies at the distance x from A. So horizontally they are x − (a − x) = 2x − a apart, vertically b. Putting in x gives 2x − a = b² : a. By Pythagoras PQ is b : a times the length of the diagonal. For 16 × 12 the diagonal is 20, so PQ = 15.\n\n**How do you find the right small triangle?** After folding, look for a corner where a right angle of the sheet still lies. Two of its sides should lie on the edge, and the third should be the flipped edge. Write at every segment where it comes from: “was PC before, so equally long”. Call one length x and express the others with it. Usually the equation is then already there.\n\n**Which length may you not measure?** All of them. A drawing only shows what to look for. In the proof the only thing that counts is that the reflection preserves lengths and angles.\n\n**Model solution: corner on corner.** “A sheet 12 × 9 is folded so that two opposite corners lie on each other. How long is the crease? Folding is a reflection in the crease. Let P be its intersection with the long side AB. Then PA = PC = x and PB = 12 − x. In the right-angled triangle PBC we have (12 − x)² + 9² = x², so 225 = 24x and x = 9.375. In the same way Q lies on the opposite side at the distance 12 − 9.375 = 2.625 from D. Horizontally P and Q are 9.375 − 2.625 = 6.75 apart, vertically 9. The crease is √(6.75² + 9²) = √126.5625 = 11.25 long.”\n\nCheck with the formula: 9 : 12 · 15 = 11.25. A sheet of paper and a ruler confirm it in one minute.'
  },
  formula: {
    intro: {
      de: 'Ein Rechteck a × b (a ≥ b) wird entlang der Diagonale oder Ecke auf Ecke gefaltet:',
      zh: '长方形 a × b（a ≥ b）沿对角线折，或角对角折：',
      en: 'A rectangle a × b (a ≥ b) is folded along the diagonal or corner on corner:'
    },
    eq: { de: 'x = (a² + b²) / (2a),   doppelt = x · b / 2', zh: 'x = (a² + b²) / (2a)，重叠 = x × b / 2', en: 'x = (a² + b²) / (2a),   double = x · b / 2' },
    read: {
      de: 'x ist die lange Seite des doppelt liegenden Dreiecks auf dem Blattrand.',
      zh: 'x 是重叠三角形在纸边上的那条边。',
      en: 'x is the side of the double triangle on the edge of the sheet.'
    },
    symbols: [
      ['a, b', { de: 'lange und kurze Seite', zh: '长边和短边', en: 'long and short side' }],
      ['x', { de: 'Strecke AS = SC oder AP = PC', zh: '线段 AS = SC，或 AP = PC', en: 'segment AS = SC or AP = PC' }]
    ],
    example: { de: '18 × 12: x = (324 + 144) : 36 = 13, doppelt 78.', zh: '18 × 12：x = (324 + 144) ÷ 36 = 13，重叠 78。', en: '18 × 12: x = (324 + 144) : 36 = 13, double 78.' }
  },
  mistakes: [
    {
      claim: { de: '„Die Ecke B fällt beim Falten an der Diagonale auf D.“', zh: '“沿对角线折，角 B 会落到 D。”', en: '“When folding along the diagonal the corner B falls on D.”' },
      fix: {
        de: 'Nur beim Quadrat. Sonst liegt das Bild von B neben dem Blatt.',
        zh: '只有正方形才是。否则 B 的像在纸的外面。',
        en: 'Only for a square. Otherwise the image of B lies beside the sheet.'
      }
    },
    {
      claim: { de: '„Doppelt liegt immer die Hälfte.“', zh: '“重叠的总是一半。”', en: '“Half is always double.”' },
      fix: {
        de: 'Beim Quadrat die Hälfte, sonst weniger. Bei 8 × 4 sind es 10 von 32.',
        zh: '正方形是一半，其他的更少。8 × 4 时是 32 中的 10。',
        en: 'For a square half, otherwise less. For 8 × 4 it is 10 out of 32.'
      }
    },
    {
      claim: {
        de: '„Ecke auf Ecke heißt: Die Faltlinie ist die andere Diagonale.“',
        zh: '“角对角折，折痕就是另一条对角线。”',
        en: '“Corner on corner means: the crease is the other diagonal.”'
      },
      fix: {
        de: 'Die Diagonalen stehen beim Rechteck nicht senkrecht aufeinander. Die Faltlinie muss aber senkrecht zu AC sein.',
        zh: '长方形的两条对角线不垂直，而折痕必须垂直于 AC。',
        en: 'The diagonals of a rectangle are not perpendicular. But the crease must be perpendicular to AC.'
      }
    }
  ],
  life: {
    de: '**Briefumschläge und Schachteln:** Wer Verpackungen entwirft, rechnet mit Spiegelbildern von Kanten, damit am Ende alles aufeinanderpasst.\n\n**Geometrie mit Papier:** Durch Falten kann man Winkel halbieren, Lote fällen und sogar Winkel dritteln, was mit Zirkel und Lineal im Allgemeinen nicht geht.\n\n**DIN-Papier:** Seitenverhältnis 1,414 zu 1: Halbiert man das Blatt, bleibt die Form gleich.\n\n**Aufgabe zum Weiterdenken:** Ein Quadrat mit Seite 8 wird so gefaltet, dass eine Ecke genau auf die Mitte einer gegenüberliegenden Seite kommt. Welche Seiten hat das kleine rechtwinklige Dreieck, das an der Ecke daneben entsteht?',
    zh: '**信封和盒子：** 设计包装的人要用棱的镜像来计算，最后才能严丝合缝。\n\n**折纸几何：** 用折纸可以平分角、作垂线，甚至三等分角，而用尺规一般做不到三等分。\n\n**A 系列纸：** 长宽比 1.414 : 1，对折后形状不变。\n\n**思考题：** 边长 8 的正方形，折叠使一个角正好落在对边的中点。旁边那个角上出现的小直角三角形，三边各是多少？',
    en: '**Envelopes and boxes:** anyone who designs packaging calculates with mirror images of edges so that everything fits in the end.\n\n**Geometry with paper:** by folding you can bisect angles, drop perpendiculars and even trisect angles, which in general is not possible with compasses and ruler.\n\n**A-size paper:** ratio of the sides 1.414 to 1: if you halve the sheet, the shape stays the same.\n\n**A problem to think about:** a square with side 8 is folded so that one corner comes exactly onto the middle of an opposite side. Which sides does the small right-angled triangle have that arises at the neighbouring corner?'
  },
  quiz: [
    {
      q: {
        de: 'Blatt 16 × 8, entlang der Diagonale gefaltet. Wie groß ist die doppelte Fläche?',
        zh: '16 × 8 的纸沿对角线折。重叠面积是多少？',
        en: 'Sheet 16 × 8, folded along the diagonal. What is the double area?'
      },
      options: [{ de: '40', zh: '40', en: '40' }, { de: '64', zh: '64', en: '64' }, { de: '32', zh: '32', en: '32' }],
      answer: 0,
      explain: { de: 'x = 10, ½ · 10 · 8 = 40.', zh: 'x = 10，½ × 10 × 8 = 40。', en: 'x = 10, ½ · 10 · 8 = 40.' }
    },
    {
      q: {
        de: 'Warum fällt in der Gleichung b² + (a − x)² = x² das x² weg?',
        zh: '方程 b² + (a − x)² = x² 中，x² 为什么会消去？',
        en: 'Why does x² drop out of the equation b² + (a − x)² = x²?'
      },
      options: [
        { de: 'Weil x sehr klein ist.', zh: '因为 x 很小。', en: 'Because x is very small.' },
        { de: 'Weil a und b ganze Zahlen sind.', zh: '因为 a 和 b 是整数。', en: 'Because a and b are whole numbers.' },
        { de: 'Weil es nach dem Ausmultiplizieren auf beiden Seiten einmal steht.', zh: '因为展开后两边各有一个。', en: 'Because after expanding it stands once on each side.' }
      ],
      answer: 2,
      explain: { de: 'Links entsteht a² − 2ax + x².', zh: '左边展开是 a² − 2ax + x²。', en: 'On the left a² − 2ax + x² arises.' }
    },
    {
      q: {
        de: 'Ein Punkt der Faltlinie ist 6 von A entfernt, und C wird auf A gefaltet. Wie weit ist er von C entfernt?',
        zh: '把 C 折到 A 上，折痕上一点离 A 为 6。它离 C 多远？',
        en: 'A point of the crease is 6 away from A, and C is folded onto A. How far is it from C?'
      },
      options: [{ de: '12', zh: '12', en: '12' }, { de: '6', zh: '6', en: '6' }, { de: 'Das hängt vom Blatt ab.', zh: '取决于纸。', en: 'That depends on the sheet.' }],
      answer: 1,
      explain: { de: 'Die Spiegelung erhält den Abstand.', zh: '对称保持距离不变。', en: 'The reflection preserves the distance.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => 80 / 16, note: '' },
    { v: 10, calc: () => 5 * 4 / 2, note: '' },
    { v: 4.47, calc: () => 0.5 * Math.sqrt(80), note: '' },
    { v: 7.5, calc: () => 5 * 3 / 2, note: '' },
    { v: 3.16, calc: () => Math.sqrt(90) / 3, note: '' },
    { v: 12.5, calc: () => 400 / 32, note: '' },
    { v: 75, calc: () => 12.5 * 6, note: '' },
    { v: 15, calc: () => 12 / 16 * 20, note: '' },
    { v: 13, calc: () => 468 / 36, note: '' },
    { v: 78, calc: () => 13 * 6, note: '' },
    { v: 14.42, calc: () => 12 / 18 * Math.sqrt(468), note: '' },
    { v: 22, calc: () => 32 - 10, note: '' },
    { v: 40, calc: () => 4 * 10, note: '' },
    { v: 9.375, calc: () => 225 / 24, note: '' },
    { v: 2.625, calc: () => 12 - 9.375, note: '' },
    { v: 6.75, calc: () => 9.375 - 2.625, note: '' },
    { v: 126.5625, calc: () => 6.75 ** 2 + 81, note: '' },
    { v: 11.25, calc: () => Math.sqrt(126.5625), note: '' }
  ]
});
