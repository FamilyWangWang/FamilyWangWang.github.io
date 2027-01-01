/* MK-B16 · Wissen: Warum man Flächen durch Zählen bekommt */
Lab.deep({
  id: 'MK-B16',
  lead: {
    de: 'Nägel zählen statt messen: Die Formel von Pick klingt wie Zauberei. Dahinter steckt, dass sich die Nägelzahlen beim Zusammensetzen von Figuren genauso verhalten wie die Flächen.',
    zh: '用数钉子代替测量：皮克公式听起来像魔术。其实道理在于，拼接图形时，钉子数的变化与面积完全一致。',
    en: 'Counting nails instead of measuring: Pick’s formula sounds like magic. Behind it is the fact that, when figures are put together, the numbers of nails behave exactly like the areas.'
  },
  seen: {
    de: '<table><tr><th>Figur</th><th>innen</th><th>Rand</th><th>Fläche</th></tr><tr><td>Quadrat 2 × 2</td><td>1</td><td>8</td><td>4</td></tr><tr><td>schräges Quadrat</td><td>1</td><td>4</td><td>2</td></tr><tr><td>schiefes Dreieck</td><td>5</td><td>3</td><td>5,5</td></tr><tr><td>Rechteck 4 × 2</td><td>3</td><td>12</td><td>8</td></tr></table>',
    zh: '<table><tr><th>图形</th><th>内部</th><th>边上</th><th>面积</th></tr><tr><td>2 × 2 正方形</td><td>1</td><td>8</td><td>4</td></tr><tr><td>斜正方形</td><td>1</td><td>4</td><td>2</td></tr><tr><td>斜三角形</td><td>5</td><td>3</td><td>5.5</td></tr><tr><td>4 × 2 长方形</td><td>3</td><td>12</td><td>8</td></tr></table>',
    en: '<table><tr><th>figure</th><th>inside</th><th>rim</th><th>area</th></tr><tr><td>square 2 × 2</td><td>1</td><td>8</td><td>4</td></tr><tr><td>slanted square</td><td>1</td><td>4</td><td>2</td></tr><tr><td>skew triangle</td><td>5</td><td>3</td><td>5.5</td></tr><tr><td>rectangle 4 × 2</td><td>3</td><td>12</td><td>8</td></tr></table>'
  },
  why: {
    de: '**Der Plan.** Wir nennen die Zahl „innen + Rand : 2 − 1“ den **Zählwert** einer Figur. Zu zeigen ist: Der Zählwert ist immer die Fläche. Dazu prüfen wir einfache Figuren und dann das Zusammensetzen.\n\n**Schritt 1: Rechtecke.** Ein Rechteck mit den Seiten m und n längs der Nagelreihen hat (m − 1) · (n − 1) Nägel innen und 2 · (m + n) am Rand. Der Zählwert ist m · n − m − n + 1 + m + n − 1 = m · n. Das stimmt.\n\n**Schritt 2: Zusammensetzen.** Zwei Figuren werden entlang einer gemeinsamen Strecke aneinandergelegt. Auf dieser Strecke liegen zwei Endnägel und vielleicht k Nägel dazwischen. Die k mittleren Nägel zählten vorher in **beiden** Figuren als halbe Randnägel, zusammen also als ganze. Jetzt liegen sie innen und zählen auch als ganze. Die zwei Endnägel zählten vorher viermal halb, also 2, und jetzt nur noch zweimal halb, also 1. Dafür wurde vorher zweimal 1 abgezogen und jetzt nur einmal. Die Zählwerte addieren sich also genau wie die Flächen.\n\n**Schritt 3: rechtwinklige Dreiecke.** Ein Rechteck besteht aus zwei gleichen rechtwinkligen Dreiecken. Nach Schritt 2 hat jedes den halben Zählwert und auch die halbe Fläche.\n\n**Schritt 4: alle Dreiecke und Vielecke.** Jedes Dreieck auf dem Nagelbrett wird durch rechtwinklige Dreiecke und vielleicht ein Rechteck zu einem großen Rechteck ergänzt. Weil die Regel für das Ganze und für die Ergänzungen stimmt, stimmt sie auch für den Rest. Jedes Vieleck lässt sich schließlich in Dreiecke zerlegen.\n\n**Was folgt daraus?** Die Fläche ist immer eine ganze oder eine halbe Zahl. Das kleinste mögliche Dreieck hat die Fläche 1/2, und zwar **jedes** Dreieck ohne weitere Nägel, auch ein sehr langes und dünnes.\n\n**Wie viele Nägel liegen auf einer schrägen Strecke?** Geht sie von einem Nagel um a nach rechts und um b nach oben, dann liegen außer dem Startnagel genau ggT(a, b) Nägel darauf. Von (0, 0) nach (6, 4) sind es wegen ggT = 2 noch der Nagel (3, 2) und der Endnagel. So kann man Randnägel auch ohne Zeichnung zählen.\n\n**Musterlösung: das unmögliche Dreieck.** „Behauptung: Es gibt am quadratischen Nagelbrett kein gleichseitiges Dreieck mit allen Ecken auf Nägeln. Angenommen, es gäbe eines mit der Seite s. Nach Pythagoras ist s² eine ganze Zahl, denn s² = a² + b² mit ganzen Zahlen a und b. Die Fläche ist √3/4 · s². Das ist eine irrationale Zahl. Nach Pick ist die Fläche aber ganz oder halb. Widerspruch.“',
    zh: '**思路。** 把“内部 + 边上 ÷ 2 − 1”叫做图形的**计数值**。要证明计数值总等于面积。为此先检验简单图形，再看拼接。\n\n**第一步：长方形。** 边长 m 和 n、沿钉子方向放置的长方形，内部有 (m − 1) × (n − 1) 个钉子，边上有 2 × (m + n) 个。计数值为 m × n − m − n + 1 + m + n − 1 = m × n，正确。\n\n**第二步：拼接。** 两个图形沿一条公共线段拼在一起。这条线段上有两个端点钉子，中间可能还有 k 个。中间的 k 个钉子原来在**两个**图形中各算半个，合起来算一个；现在它们在内部，也算一个。两个端点原来一共算四个半个，即 2，现在只算两个半个，即 1。而原来减去了两次 1，现在只减一次。所以计数值的相加与面积完全一样。\n\n**第三步：直角三角形。** 长方形由两个相同的直角三角形组成。由第二步，每个的计数值是一半，面积也是一半。\n\n**第四步：所有三角形和多边形。** 钉板上的任何三角形都可以用直角三角形、也许再加一个长方形补成大长方形。整体和补上的部分都符合规律，剩下的也就符合。最后，每个多边形都能分成三角形。\n\n**由此得到什么？** 面积总是整数或半整数。最小的三角形面积是 1/2，而且**任何**不含其他钉子的三角形都是 1/2，哪怕它又长又细。\n\n**一条斜线段上有几个钉子？** 如果从一个钉子出发，向右 a、向上 b，那么除起点外，线段上正好有 (a, b) 的最大公因数那么多个钉子。从 (0, 0) 到 (6, 4)，最大公因数是 2，所以还有 (3, 2) 和终点。这样不画图也能数出边上的钉子。\n\n**标准解答：不可能的三角形。** “命题：在方格钉板上，不存在三个顶点都在钉子上的等边三角形。假设存在，边长为 s。由勾股定理，s² = a² + b²，a、b 是整数，所以 s² 是整数。面积是 √3/4 × s²，是无理数。但由皮克公式，面积是整数或半整数。矛盾。”',
    en: '**The plan.** We call the number “inside + rim : 2 − 1” the **count value** of a figure. To be shown: the count value is always the area. For this we check simple figures and then putting figures together.\n\n**Step 1: rectangles.** A rectangle with the sides m and n along the rows of nails has (m − 1) · (n − 1) nails inside and 2 · (m + n) on the rim. The count value is m · n − m − n + 1 + m + n − 1 = m · n. That is right.\n\n**Step 2: putting together.** Two figures are joined along a common segment. On this segment there are two end nails and perhaps k nails in between. The k middle nails counted as half rim nails in **both** figures before, so together as whole ones. Now they lie inside and also count as whole ones. The two end nails counted four times one half before, so 2, and now only twice one half, so 1. In return 1 was subtracted twice before and now only once. So the count values add exactly like the areas.\n\n**Step 3: right-angled triangles.** A rectangle consists of two equal right-angled triangles. By step 2 each has half the count value and also half the area.\n\n**Step 4: all triangles and polygons.** Every triangle on the geoboard can be completed to a large rectangle by right-angled triangles and perhaps a rectangle. Because the rule is right for the whole and for the added parts, it is right for the rest too. Finally, every polygon can be cut into triangles.\n\n**What follows from this?** The area is always a whole or a half number. The smallest possible triangle has the area 1/2, and this is true of **every** triangle without further nails, even a very long and thin one.\n\n**How many nails lie on a slanted segment?** If it goes from one nail by a to the right and by b upwards, then apart from the starting nail exactly gcd(a, b) nails lie on it. From (0, 0) to (6, 4), because the gcd is 2, there are the nail (3, 2) and the end nail. In this way you can count rim nails even without a drawing.\n\n**Model solution: the impossible triangle.** “Claim: on the square geoboard there is no equilateral triangle with all corners on nails. Suppose there were one with side s. By Pythagoras s² is a whole number, because s² = a² + b² with whole numbers a and b. The area is √3/4 · s². That is an irrational number. But by Pick the area is a whole or a half number. Contradiction.”'
  },
  formula: {
    intro: {
      de: 'Für jedes Vieleck mit Ecken auf Nägeln, dessen Rand sich nicht selbst berührt:',
      zh: '对顶点都在钉子上、边界不自交也不自碰的多边形：',
      en: 'For every polygon with corners on nails whose rim does not touch itself:'
    },
    eq: 'A = I + R/2 − 1',
    read: { de: 'Innere Nägel plus die Hälfte der Randnägel minus 1.', zh: '内部钉子数加上边上钉子数的一半，再减 1。', en: 'Nails inside plus half the nails on the rim minus 1.' },
    symbols: [
      ['A', { de: 'Fläche in Kästchen', zh: '面积（格）', en: 'area in unit squares' }],
      ['I', { de: 'Anzahl der Nägel ganz innen', zh: '完全在内部的钉子数', en: 'number of nails completely inside' }],
      ['R', { de: 'Anzahl der Nägel auf dem Rand', zh: '边上的钉子数', en: 'number of nails on the rim' }]
    ],
    example: { de: 'I = 5 und R = 3: A = 5 + 1,5 − 1 = 5,5.', zh: 'I = 5，R = 3：A = 5 + 1.5 − 1 = 5.5。', en: 'I = 5 and R = 3: A = 5 + 1.5 − 1 = 5.5.' },
    deeper: {
      de: 'Hat die Figur ein **Loch**, dessen Ecken auch auf Nägeln liegen, zieht man die Lochfläche ab. Dann lautet die Formel A = I + R/2, wenn R die Nägel beider Ränder zählt. Mit jedem weiteren Loch kommt noch 1 dazu. Die Zahl −1 merkt sich also, dass die Figur keine Löcher hat.',
      zh: '如果图形有一个**洞**，洞的顶点也在钉子上，就要减去洞的面积。这时公式变为 A = I + R/2，其中 R 是两条边界上的钉子总数。每多一个洞，再加 1。所以 −1 这个数记录着“图形没有洞”。',
      en: 'If the figure has a **hole** whose corners also lie on nails, you subtract the area of the hole. Then the formula is A = I + R/2, where R counts the nails of both rims. With every further hole another 1 is added. So the number −1 remembers that the figure has no holes.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine lange, dünne Figur hat mehr Fläche als eine kurze.“', zh: '“又长又细的图形面积比短的大。”', en: '“A long, thin figure has more area than a short one.”' },
      fix: {
        de: 'Es zählen nur die Nägel. Ein Dreieck mit 3 Randnägeln und keinem inneren hat immer die Fläche 1/2.',
        zh: '只看钉子数。边上 3 个、内部没有钉子的三角形面积总是 1/2。',
        en: 'Only the nails count. A triangle with 3 nails on the rim and none inside always has the area 1/2.'
      }
    },
    {
      claim: { de: '„Randnägel sind nur die Ecken.“', zh: '“边上的钉子只有顶点。”', en: '“Only the corners are nails on the rim.”' },
      fix: {
        de: 'Auch Nägel mitten auf einer Seite zählen. Bei schrägen Seiten übersieht man sie leicht.',
        zh: '边中间的钉子也算。斜边上的很容易漏掉。',
        en: 'Nails in the middle of a side count too. On slanted sides they are easily overlooked.'
      }
    },
    {
      claim: { de: '„Die Formel gilt auch für Kreise.“', zh: '“这个公式对圆也成立。”', en: '“The formula also holds for circles.”' },
      fix: {
        de: 'Sie gilt nur für Vielecke mit Ecken auf Nägeln. Für krumme Figuren liefert Zählen nur einen Näherungswert.',
        zh: '只适用于顶点在钉子上的多边形。对弯曲的图形，数数只能得到近似值。',
        en: 'It holds only for polygons with corners on nails. For curved figures counting gives only an approximate value.'
      }
    }
  ],
  life: {
    de: '**Karten und Bilder:** Die Fläche eines Sees schätzt man, indem man ein Gitter darüberlegt und die Gitterpunkte darin zählt. Je feiner das Gitter, desto genauer.\n\n**Im Wettbewerb:** Bei Aufgaben auf Karopapier spart die Formel oft viel Rechnung. Im Beweis solltest du sie mit Namen nennen: „nach dem Satz von Pick“.\n\n**Aufgabe zum Weiterdenken:** Welche Flächen zwischen 1 und 10 können **Quadrate** haben, deren vier Ecken auf Nägeln liegen? Auch schräge Quadrate sind erlaubt. (Tipp: Satz des Pythagoras.)',
    zh: '**地图与图像：** 估计湖的面积时，在上面放一个网格，数里面的格点。网格越细越准。\n\n**竞赛中：** 方格纸上的题，这个公式常能省去大量计算。证明时应写出名字：“由皮克定理”。\n\n**思考题：** 四个顶点都在钉子上的**正方形**，面积在 1 到 10 之间的可能是哪些？斜放的也可以。（提示：勾股定理。）',
    en: '**Maps and images:** the area of a lake is estimated by laying a grid over it and counting the grid points inside. The finer the grid, the more accurate.\n\n**In competitions:** for problems on squared paper the formula often saves much calculation. In a proof you should mention it by name: “by Pick’s theorem”.\n\n**A problem to think about:** which areas between 1 and 10 can **squares** have whose four corners lie on nails? Slanted squares are allowed too. (Hint: Pythagoras’ theorem.)'
  },
  quiz: [
    {
      q: {
        de: 'Ein Dreieck hat die Ecken (0, 0), (6, 0) und (0, 4). Wie viele Nägel liegen auf der schrägen Seite, **mit** beiden Ecken?',
        zh: '三角形的顶点是 (0, 0)、(6, 0) 和 (0, 4)。斜边上（**含**两端）有几个钉子？',
        en: 'A triangle has the corners (0, 0), (6, 0) and (0, 4). How many nails lie on the slanted side, **including** both corners?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }, { de: '5', zh: '5', en: '5' }],
      answer: 0,
      explain: {
        de: 'ggT(6, 4) = 2, dazu der Startnagel. Der mittlere Nagel ist (3, 2).',
        zh: '6 和 4 的最大公因数是 2，再加起点。中间的是 (3, 2)。',
        en: 'gcd(6, 4) = 2, plus the starting nail. The middle nail is (3, 2).'
      }
    },
    {
      q: {
        de: 'Dasselbe Dreieck hat die Fläche 12 und 12 Randnägel. Wie viele Nägel liegen innen?',
        zh: '同一个三角形面积 12，边上 12 个钉子。内部有几个？',
        en: 'The same triangle has the area 12 and 12 nails on the rim. How many nails lie inside?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '7', zh: '7', en: '7' }, { de: '5', zh: '5', en: '5' }],
      answer: 1,
      explain: { de: '12 = I + 6 − 1, also I = 7.', zh: '12 = I + 6 − 1，所以 I = 7。', en: '12 = I + 6 − 1, so I = 7.' }
    },
    {
      q: {
        de: 'Zwei Figuren haben gleich viele innere Nägel. Die zweite hat 6 Randnägel mehr. Um wie viel ist ihre Fläche größer?',
        zh: '两个图形内部钉子一样多，第二个边上多 6 个。它的面积大多少？',
        en: 'Two figures have equally many nails inside. The second has 6 more nails on the rim. By how much is its area larger?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }],
      answer: 2,
      explain: { de: 'Jeder Randnagel zählt 1/2.', zh: '边上每个钉子算 1/2。', en: 'Every nail on the rim counts 1/2.' }
    }
  ],
  ledger: [
    { v: 5.5, calc: () => 5 + 3 / 2 - 1, note: '' },
    { v: 12, calc: () => 7 + 12 / 2 - 1, note: '' },
    { v: 8, calc: () => 3 + 12 / 2 - 1, note: '' },
    { v: 4, calc: () => 1 + 8 / 2 - 1, note: '' },
    { v: 12, calc: () => 6 + 4 + 2, note: '' }
  ]
});
