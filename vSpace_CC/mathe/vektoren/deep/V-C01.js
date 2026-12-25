/* V-C01 · Wissen: Punkte im räumlichen Koordinatensystem / 空间直角坐标系中的点 / Points in a 3D coordinate system */
Lab.deep({
  id: 'V-C01',
  lead: {
    de: 'In der Ebene reichen zwei Zahlen, um einen Punkt zu beschreiben. Im Raum braucht man **drei**: **P(x₁ | x₂ | x₃)**. Jede [[koordinate|Koordinate]] sagt, wie weit du in eine der drei Richtungen gehen musst.',
    zh: '在平面上，两个数就能确定一个点。在空间中需要**三个**数：**P(x₁ | x₂ | x₃)**。每个[[koordinate]]都说明你要沿三个方向中的一个走多远。',
    en: 'In the plane two numbers are enough to describe a point. In space you need **three**: **P(x₁ | x₂ | x₃)**. Each [[koordinate]] says how far you have to go in one of the three directions.'
  },
  seen: {
    de: `Am Anfang stand der rote Punkt bei **P(2 | 3 | 4)**. Die gestrichelte Linie zeigte den Weg vom [[ursprung|Ursprung]] dorthin: zuerst 2 Schritte entlang der x₁-Achse (rot, schräg auf dich zu), dann 3 Schritte parallel zur x₂-Achse (grün, nach rechts), zuletzt 4 Schritte nach oben (blau, x₃).

Danach hast du P mit den Reglern nach **A(3 | −2 | 1)** geschoben. Weil x₂ negativ ist, ging der zweite Teil des Weges nach **links**. Durch Drehen der Ansicht konntest du prüfen, ob P wirklich an der richtigen Stelle sitzt.

Beim blauen Punkt Q waren die Koordinaten versteckt: Es stand nur Q( ? | ? | ? ) da. Du hast die Ansicht gedreht, seinen grauen Weg verfolgt und dann P auf Q geschoben. Erst dann erschien **Q(1 | 4 | 2)** und „P liegt genau auf Q ✓“.

Später hast du vorhergesagt, wo alle Punkte mit x₃ = 0 liegen, nämlich in der x₁x₂-Ebene, und P auf **(0 | 3 | 0)** gesetzt. Unter P(…) sagt dir das Labor immer, wo P liegt:

<table><tr><th>Punkt</th><th>Anzahl Nullen</th><th>Lage</th></tr><tr><td>P(2 | 3 | 4)</td><td>keine</td><td>auf keiner Achse und in keiner Koordinatenebene</td></tr><tr><td>P(1 | 4 | 0)</td><td>eine</td><td>in der x₁x₂-Ebene, dem „Boden“</td></tr><tr><td>P(0 | 3 | 0)</td><td>zwei</td><td>auf der x₂-Achse</td></tr><tr><td>P(0 | 0 | 0)</td><td>drei</td><td>im Ursprung</td></tr></table>

Zum Schluss wurde auch der Abstand vom Ursprung angezeigt. Du hast einen Punkt gesucht, der genau 3 entfernt ist und auf keiner Achse liegt, zum Beispiel P(1 | 2 | 2). Dann steht dort |OP| = √(1² + 2² + 2²) = √9 ≈ 3,00. In der Zusammenfassung siehst du für P(2 | 3 | 4) den Wert √29 ≈ 5,39.`,
    zh: `一开始红色的点在 **P(2 | 3 | 4)**。虚线显示从[[ursprung]]走到它的路：先沿 x₁ 轴走 2 步（红色，斜着朝向你），再平行于 x₂ 轴走 3 步（绿色，向右），最后向上走 4 步（蓝色，x₃）。

接着你用调节器把 P 移到了 **A(3 | −2 | 1)**。因为 x₂ 是负数，路线的第二段是向**左**走的。转动视角可以检查 P 是否真的在正确的位置。

蓝色点 Q 的坐标是藏起来的：只显示 Q( ? | ? | ? )。你旋转视角，顺着它的灰色路线读，再把 P 移到 Q 上。这时才出现 **Q(1 | 4 | 2)** 和“P 正好在 Q 上 ✓”。

之后你预测了 x₃ = 0 的所有点在哪里（在 x₁x₂ 平面上），并把 P 放到了 **(0 | 3 | 0)**。实验室总会在 P(…) 下面告诉你 P 在什么位置：

<table><tr><th>点</th><th>0 的个数</th><th>位置</th></tr><tr><td>P(2 | 3 | 4)</td><td>没有</td><td>既不在坐标轴上，也不在坐标平面上</td></tr><tr><td>P(1 | 4 | 0)</td><td>一个</td><td>在 x₁x₂ 平面上，也就是“地面”</td></tr><tr><td>P(0 | 3 | 0)</td><td>两个</td><td>在 x₂ 轴上</td></tr><tr><td>P(0 | 0 | 0)</td><td>三个</td><td>在原点</td></tr></table>

最后还显示了到原点的距离。你要找一个距离正好是 3、又不在任何坐标轴上的点，例如 P(1 | 2 | 2)。这时显示 |OP| = √(1² + 2² + 2²) = √9 ≈ 3.00。在小结里，P(2 | 3 | 4) 对应的值是 √29 ≈ 5.39。`,
    en: `At the start the red point was at **P(2 | 3 | 4)**. The dashed line showed the way there from the [[ursprung]]: first 2 steps along the x₁-axis (red, diagonally towards you), then 3 steps parallel to the x₂-axis (green, to the right), finally 4 steps up (blue, x₃).

Then you used the controls to move P to **A(3 | −2 | 1)**. Because x₂ is negative, the second part of the way went to the **left**. By turning the view you could check that P really sits in the right place.

The coordinates of the blue point Q were hidden: you only saw Q( ? | ? | ? ). You turned the view, followed its grey way and then moved P onto Q. Only then did **Q(1 | 4 | 2)** appear, with "P sits exactly on Q ✓".

Later you predicted where all points with x₃ = 0 lie, namely in the x₁x₂-plane, and set P to **(0 | 3 | 0)**. Below P(…) the lab always tells you where P is:

<table><tr><th>Point</th><th>Number of zeros</th><th>Position</th></tr><tr><td>P(2 | 3 | 4)</td><td>none</td><td>on no axis and in no coordinate plane</td></tr><tr><td>P(1 | 4 | 0)</td><td>one</td><td>in the x₁x₂-plane, the "floor"</td></tr><tr><td>P(0 | 3 | 0)</td><td>two</td><td>on the x₂-axis</td></tr><tr><td>P(0 | 0 | 0)</td><td>three</td><td>at the origin</td></tr></table>

At the end the distance from the origin was shown too. You looked for a point that is exactly 3 away and lies on no axis, for example P(1 | 2 | 2). Then the display reads |OP| = √(1² + 2² + 2²) = √9 ≈ 3.00. In the summary you see the value √29 ≈ 5.39 for P(2 | 3 | 4).`
  },
  why: {
    de: `**Warum drei Zahlen?** Die drei Achsen stehen paarweise senkrecht aufeinander. Jede steht für eine eigene Richtung: vorn–hinten, rechts–links, oben–unten. Ein Schritt in eine Richtung lässt sich nicht durch Schritte in die beiden anderen ersetzen. Mit nur x₁ und x₂ kommst du nie vom Boden weg.

**Warum ist die Reihenfolge wichtig?** Die Stelle in der Klammer sagt, zu welcher Achse eine Zahl gehört. (1 | 4 | 2) heißt 1 nach vorn und 4 nach rechts. (4 | 1 | 2) heißt 4 nach vorn und 1 nach rechts: Das ist ein anderer Ort. Die drei Wegstücke darfst du zwar auch in anderer Reihenfolge ablaufen und kommst am selben Punkt an. Die Zahlen in der Klammer darfst du aber nicht vertauschen.

**Warum liegt ein Punkt bei einer Null in einer Ebene?** Ist x₃ = 0, gehst du überhaupt nicht nach oben oder unten. Du bleibst also auf dem Boden, egal wie groß x₁ und x₂ sind. Genauso gibt x₂ = 0 die x₁x₃-Ebene und x₁ = 0 die x₂x₃-Ebene. Sind zwei Koordinaten 0, bleibt nur noch eine Richtung übrig: Du läufst auf einer Achse.

**Warum musst du die Ansicht drehen?** Der Bildschirm ist flach. Hinter einer Stelle des Bildes liegen viele Punkte des Raumes hintereinander. Erst wenn du drehst oder den Weg entlang der Achsen verfolgst, erkennst du, welcher gemeint ist. Das ist wie bei einer Lampe im Zimmer: Aus nur einer Richtung schätzt man schwer, wie weit sie weg ist.`,
    zh: `**为什么要三个数？**三条坐标轴两两垂直。每条轴代表一个独立的方向：前后、左右、上下。一个方向上的一步，无法用另外两个方向上的步子代替。只有 x₁ 和 x₂，你永远离不开地面。

**为什么顺序很重要？**数在括号里的位置说明它属于哪条轴。(1 | 4 | 2) 表示向前 1、向右 4。(4 | 1 | 2) 表示向前 4、向右 1：这是另一个地方。三段路你可以换个先后顺序走，最后仍到达同一个点。但括号里的数不能对调。

**为什么有一个坐标是 0，点就在平面上？**如果 x₃ = 0，你根本不向上也不向下走。所以不管 x₁ 和 x₂ 多大，你都留在地面上。同样，x₂ = 0 对应 x₁x₃ 平面，x₁ = 0 对应 x₂x₃ 平面。如果两个坐标是 0，就只剩一个方向：你是在一条坐标轴上走。

**为什么要旋转视角？**屏幕是平的。画面上同一个位置的背后，前后排列着空间中的许多点。只有转动视角，或者顺着沿坐标轴的路线看，才能知道指的是哪一个。这就像房间里的一盏灯：只从一个方向看，很难估计它有多远。`,
    en: `**Why three numbers?** The three axes are perpendicular to each other in pairs. Each stands for a direction of its own: front–back, right–left, up–down. A step in one direction cannot be replaced by steps in the other two. With only x₁ and x₂ you never leave the floor.

**Why does the order matter?** The place in the bracket says which axis a number belongs to. (1 | 4 | 2) means 1 forward and 4 to the right. (4 | 1 | 2) means 4 forward and 1 to the right: that is a different place. You may walk the three parts of the way in another order and still arrive at the same point. But you must not swap the numbers in the bracket.

**Why does one zero put a point in a plane?** If x₃ = 0, you do not go up or down at all. So you stay on the floor, however large x₁ and x₂ are. In the same way x₂ = 0 gives the x₁x₃-plane and x₁ = 0 the x₂x₃-plane. If two coordinates are 0, only one direction is left: you are walking along an axis.

**Why do you have to turn the view?** The screen is flat. Behind one spot of the picture many points of space lie one behind another. Only when you turn the view or follow the way along the axes can you tell which one is meant. It is like a lamp in a room: from one direction only, it is hard to judge how far away it is.`
  },
  formula: {
    intro: {
      de: `Den Abstand zum Ursprung bekommst du mit dem Satz des Pythagoras, **zweimal** hintereinander angewendet.

**Erster Schritt, auf dem Boden:** Die Wegstücke x₁ und x₂ stehen senkrecht aufeinander. Die direkte Strecke d vom Ursprung zum Punkt unter (oder über) P erfüllt d² = x₁² + x₂².

**Zweiter Schritt, nach oben:** d liegt auf dem Boden. Das Stück x₃ steht senkrecht auf dem Boden, also auch senkrecht auf d. So ist wieder ein rechtwinkliges Dreieck da: |OP|² = d² + x₃². Setzt du d² ein, erhältst du die Formel.

Ein Minuszeichen ändert nur die Richtung eines Wegstücks, nicht seine Länge, und beim Quadrieren fällt es weg: (−2)² = 2². Darum gilt die Formel auch bei negativen Koordinaten. Sie stimmt auch dann, wenn ein Wegstück 0 ist und das Dreieck ganz flach wird.`,
      zh: `到原点的距离可以用勾股定理得到，要**连续用两次**。

**第一步，在地面上：**x₁ 和 x₂ 这两段路互相垂直。从原点直接到 P 正下方（或正上方）那一点的线段 d 满足 d² = x₁² + x₂²。

**第二步，向上：**d 在地面上。x₃ 这一段垂直于地面，所以也垂直于 d。于是又得到一个直角三角形：|OP|² = d² + x₃²。代入 d²，就得到公式。

负号只改变某段路的方向，不改变它的长度，而且平方后负号就消失了：(−2)² = 2²。所以坐标为负时公式同样成立。即使某一段是 0、三角形完全压扁了，公式也仍然正确。`,
      en: `You get the distance from the origin with Pythagoras' theorem, used **twice** in a row.

**First step, on the floor:** the pieces x₁ and x₂ are perpendicular to each other. The direct segment d from the origin to the point below (or above) P satisfies d² = x₁² + x₂².

**Second step, upwards:** d lies on the floor. The piece x₃ is perpendicular to the floor, so it is also perpendicular to d. So there is a right-angled triangle again: |OP|² = d² + x₃². Put in d² and you have the formula.

A minus sign only changes the direction of a piece, not its length, and squaring removes it: (−2)² = 2². So the formula also works with negative coordinates. It is still right when one piece is 0 and the triangle becomes completely flat.`
    },
    eq: '|OP| = √(x₁² + x₂² + x₃²)',
    read: {
      de: 'Die Länge der Strecke OP ist die Wurzel aus der Summe der drei quadrierten Koordinaten.',
      zh: '线段 OP 的长度等于三个坐标的平方和的平方根。',
      en: 'The length of the segment OP is the square root of the sum of the three squared coordinates.'
    },
    symbols: [
      ['|OP|', { de: 'Länge der Strecke vom Ursprung O zum Punkt P, in Längeneinheiten', zh: '从原点 O 到点 P 的线段长度，以长度单位计', en: 'length of the segment from the origin O to the point P, in units of length' }],
      ['x₁, x₂, x₃', { de: 'die Koordinaten von P', zh: 'P 的坐标', en: 'the coordinates of P' }]
    ],
    example: {
      de: `Für P(2 | 3 | 4): Auf dem Boden ist d² = 2² + 3² = 13. Nach oben kommt 4² = 16 dazu: |OP|² = 29. Also |OP| = √29 ≈ **5,39**.

Zum Vergleich: Der Weg entlang der Achsen ist 2 + 3 + 4 = 9 lang. Die direkte Strecke ist deutlich kürzer.`,
      zh: `对 P(2 | 3 | 4)：在地面上 d² = 2² + 3² = 13。向上再加 4² = 16：|OP|² = 29。所以 |OP| = √29 ≈ **5.39**。

作为比较：沿坐标轴走的路长 2 + 3 + 4 = 9。直线距离明显更短。`,
      en: `For P(2 | 3 | 4): on the floor d² = 2² + 3² = 13. Going up adds 4² = 16: |OP|² = 29. So |OP| = √29 ≈ **5.39**.

For comparison: the way along the axes is 2 + 3 + 4 = 9 long. The direct segment is clearly shorter.`
    },
    deeper: {
      de: 'Zwischen zwei beliebigen Punkten rechnest du mit den **Unterschieden** der Koordinaten. Für P(2 | 3 | 4) und Q(1 | 4 | 2) sind sie 1, −1 und 2. Also ist |PQ| = √(1² + (−1)² + 2²) = √6 ≈ 2,45.',
      zh: '任意两点之间的距离，用坐标的**差**来计算。对 P(2 | 3 | 4) 和 Q(1 | 4 | 2)，差是 1、−1 和 2。所以 |PQ| = √(1² + (−1)² + 2²) = √6 ≈ 2.45。',
      en: 'Between any two points you calculate with the **differences** of the coordinates. For P(2 | 3 | 4) and Q(1 | 4 | 2) they are 1, −1 and 2. So |PQ| = √(1² + (−1)² + 2²) = √6 ≈ 2.45.'
    }
  },
  mistakes: [
    {
      claim: { de: '„x₁ geht nach rechts, so wie die x-Achse im Heft.“', zh: '“x₁ 是向右的，就像练习本上的 x 轴。”', en: '"x₁ points to the right, like the x-axis in my exercise book."' },
      fix: {
        de: 'In der üblichen Schuldarstellung zeigt die **x₁-Achse nach vorn** auf dich zu, die x₂-Achse nach rechts und die x₃-Achse nach oben. Wer x₁ und x₂ vertauscht, landet bei Q(1 | 4 | 2) fälschlich bei (4 | 1 | 2).',
        zh: '在学校常用的画法里，**x₁ 轴朝前**指向你，x₂ 轴向右，x₃ 轴向上。如果把 x₁ 和 x₂ 搞反，就会把 Q(1 | 4 | 2) 错读成 (4 | 1 | 2)。',
        en: 'In the usual school drawing the **x₁-axis points forward** towards you, the x₂-axis to the right and the x₃-axis up. If you swap x₁ and x₂, you wrongly read Q(1 | 4 | 2) as (4 | 1 | 2).'
      }
    },
    {
      claim: { de: '„Ein Punkt mit x₃ = 0 liegt auf der x₃-Achse.“', zh: '“x₃ = 0 的点在 x₃ 轴上。”', en: '"A point with x₃ = 0 lies on the x₃-axis."' },
      fix: {
        de: 'Umgekehrt: Auf der x₃-Achse sind **x₁ und x₂** null, nur x₃ darf anders sein. Ist x₃ = 0, liegt der Punkt in der x₁x₂-Ebene.',
        zh: '正好反过来：在 x₃ 轴上的点，是 **x₁ 和 x₂** 为 0，只有 x₃ 可以不为 0。x₃ = 0 的点在 x₁x₂ 平面上。',
        en: 'It is the other way round: on the x₃-axis **x₁ and x₂** are zero, only x₃ may be different. If x₃ = 0, the point lies in the x₁x₂-plane.'
      }
    },
    {
      claim: { de: '„Der Abstand von P(2 | 3 | 4) zum Ursprung ist 2 + 3 + 4 = 9.“', zh: '“P(2 | 3 | 4) 到原点的距离是 2 + 3 + 4 = 9。”', en: '"The distance of P(2 | 3 | 4) from the origin is 2 + 3 + 4 = 9."' },
      fix: {
        de: '9 ist die Länge des Weges um die Ecken. Der Abstand ist die gerade Strecke: √(4 + 9 + 16) = √29 ≈ 5,39.',
        zh: '9 是拐弯走的路程。距离是直线段的长度：√(4 + 9 + 16) = √29 ≈ 5.39。',
        en: '9 is the length of the way round the corners. The distance is the straight segment: √(4 + 9 + 16) = √29 ≈ 5.39.'
      }
    },
    {
      claim: { de: '„Bei P(−2 | 1 | 2) wird der Abstand durch das Minus kleiner.“', zh: '“P(−2 | 1 | 2) 里有负号，所以距离会变小。”', en: '"In P(−2 | 1 | 2) the minus sign makes the distance smaller."' },
      fix: {
        de: 'Das Minus sagt nur die Richtung: nach hinten statt nach vorn. In der Formel wird quadriert, (−2)² = 4. Darum ist der Abstand √(4 + 1 + 4) = 3, genau wie bei P(2 | 1 | 2).',
        zh: '负号只表示方向：向后而不是向前。公式里要平方，(−2)² = 4。所以距离是 √(4 + 1 + 4) = 3，和 P(2 | 1 | 2) 完全一样。',
        en: 'The minus only gives the direction: backwards instead of forwards. The formula squares it, (−2)² = 4. So the distance is √(4 + 1 + 4) = 3, exactly as for P(2 | 1 | 2).'
      }
    }
  ],
  life: {
    de: `**3D-Drucker:** Die Steuerung gibt die Stellung der Düse gegenüber dem Drucktisch mit drei Koordinaten an.

**Computerspiele und 3D-Programme:** Jede Ecke einer Figur ist mit drei Zahlen gespeichert. Die Achsen heißen dort meist x, y, z, und je nach Programm zeigt y oder z nach oben. Man muss also immer zuerst nachsehen, welche Achse wohin zeigt.

**Lagerregale:** Ein Stellplatz lässt sich zum Beispiel durch Regalreihe, Fach und Etage angeben, also mit drei Zahlen wie bei Koordinaten.

In der nächsten Lektion, **„Vektoren als Verschiebungen“**, verschiebst du eine ganze Figur: Jeder ihrer Punkte bekommt dieselben drei Schritte.`,
    zh: `**3D 打印机：**控制系统用三个坐标给出喷嘴相对于打印平台的位置。

**电脑游戏和 3D 软件：**模型的每个顶点都用三个数存储。那里的坐标轴通常叫 x、y、z，向上的可能是 y，也可能是 z，因软件而异。所以总要先看清每条轴指向哪里。

**仓库货架：**一个货位可以用排号、格号和层号来表示，也就是像坐标那样用三个数。

下一课**《向量：平移》**里，你会移动整个图形：它的每个点都走同样的三步。`,
    en: `**3D printer:** the control system gives the position of the nozzle relative to the print bed with three coordinates.

**Computer games and 3D programs:** every corner of a model is stored as three numbers. There the axes are usually called x, y, z, and depending on the program y or z points up. So you always have to check first which axis points where.

**Warehouse shelving:** a storage place can be given, for example, by rack row, compartment and level, so by three numbers, like coordinates.

In the next lesson, **"Vectors as translations"**, you move a whole figure: each of its points takes the same three steps.`
  },
  quiz: [
    {
      q: { de: 'Welcher Punkt liegt in der x₂x₃-Ebene, aber auf keiner Achse?', zh: '哪个点在 x₂x₃ 平面上，但不在任何坐标轴上？', en: 'Which point lies in the x₂x₃-plane but on no axis?' },
      options: [
        { de: '(0 | 2 | −1)', zh: '(0 | 2 | −1)', en: '(0 | 2 | −1)' },
        { de: '(2 | 0 | −1)', zh: '(2 | 0 | −1)', en: '(2 | 0 | −1)' },
        { de: '(0 | 2 | 0)', zh: '(0 | 2 | 0)', en: '(0 | 2 | 0)' },
        { de: '(2 | −1 | 0)', zh: '(2 | −1 | 0)', en: '(2 | −1 | 0)' }
      ],
      answer: 0,
      explain: { de: 'In der x₂x₃-Ebene ist x₁ = 0. Abseits der Achsen müssen x₂ und x₃ beide von 0 verschieden sein. (0 | 2 | 0) liegt auf der x₂-Achse.', zh: '在 x₂x₃ 平面上要求 x₁ = 0。不在坐标轴上，则 x₂ 和 x₃ 都不能为 0。(0 | 2 | 0) 在 x₂ 轴上。', en: 'In the x₂x₃-plane x₁ = 0. Off the axes, x₂ and x₃ must both be different from 0. (0 | 2 | 0) lies on the x₂-axis.' }
    },
    {
      q: { de: 'x₁ zeigt nach vorn, x₂ nach rechts, x₃ nach oben. Wie kommst du vom Ursprung zu P(−2 | 3 | −1)?', zh: 'x₁ 朝前，x₂ 朝右，x₃ 朝上。怎样从原点走到 P(−2 | 3 | −1)？', en: 'x₁ points forward, x₂ to the right, x₃ up. How do you get from the origin to P(−2 | 3 | −1)?' },
      options: [
        { de: '2 nach hinten, 3 nach rechts, 1 nach unten', zh: '向后 2，向右 3，向下 1', en: '2 back, 3 right, 1 down' },
        { de: '2 nach links, 3 nach vorn, 1 nach unten', zh: '向左 2，向前 3，向下 1', en: '2 left, 3 forward, 1 down' },
        { de: '2 nach vorn, 3 nach rechts, 1 nach oben', zh: '向前 2，向右 3，向上 1', en: '2 forward, 3 right, 1 up' }
      ],
      answer: 0,
      explain: { de: 'Die erste Zahl gehört zu vorn/hinten, die zweite zu rechts/links, die dritte zu oben/unten. Ein Minus bedeutet die Gegenrichtung.', zh: '第一个数对应前后，第二个对应左右，第三个对应上下。负号表示反方向。', en: 'The first number belongs to front/back, the second to right/left, the third to up/down. A minus means the opposite direction.' }
    },
    {
      q: { de: 'Wie weit ist der Punkt (1 | −4 | 8) vom Ursprung entfernt?', zh: '点 (1 | −4 | 8) 到原点的距离是多少？', en: 'How far is the point (1 | −4 | 8) from the origin?' },
      options: [
        { de: '9', zh: '9', en: '9' },
        { de: '7', zh: '7', en: '7' },
        { de: '13', zh: '13', en: '13' },
        { de: '81', zh: '81', en: '81' }
      ],
      answer: 0,
      explain: { de: '√(1 + 16 + 64) = √81 = 9. Vorsicht: (−4)² = +16. 81 ist erst das Quadrat des Abstands.', zh: '√(1 + 16 + 64) = √81 = 9。注意：(−4)² = +16。81 只是距离的平方。', en: '√(1 + 16 + 64) = √81 = 9. Careful: (−4)² = +16. 81 is only the square of the distance.' }
    }
  ],
  ledger: [
    { v: 9, calc: () => 1 + 4 + 4, note: '1² + 2² + 2²' },
    { v: 3.00, calc: () => Math.hypot(1, 2, 2), note: '|OP| for (1|2|2), sim shows 2 decimals' },
    { v: 29, calc: () => 4 + 9 + 16, note: '|OP|² for (2|3|4)' },
    { v: 5.39, calc: () => Math.hypot(2, 3, 4), note: '|OP| for (2|3|4)' },
    { v: 13, calc: () => 4 + 9, note: 'd² on the floor' },
    { v: 16, calc: () => 4 ** 2, note: 'x3²' },
    { v: 9, calc: () => 2 + 3 + 4, note: 'way along the axes' },
    { v: 6, calc: () => 1 + 1 + 4, note: '|PQ|²' },
    { v: 2.45, calc: () => Math.hypot(1, -1, 2), note: '|PQ|' },
    { v: 3, calc: () => Math.hypot(-2, 1, 2), note: '|OP| for (−2|1|2)' },
    { v: 64, calc: () => 8 ** 2, note: 'quiz 3: 8²' },
    { v: 81, calc: () => 1 + 16 + 64, note: 'quiz 3' },
    { v: 9, calc: () => Math.hypot(1, -4, 8), note: 'quiz 3 distance' }
  ]
});
