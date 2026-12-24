/* G-D08 · Wissen: Die 24 Drehungen des Würfels / 正方体的 24 种旋转 / The 24 rotations of the cube */
Lab.deep({
  id: 'G-D08',
  lead: {
    de: 'Ein Würfel lässt sich auf genau **24** Arten so drehen, dass er wieder denselben Platz einnimmt (die Drehung um 0° mitgezählt). Jede dieser [[deckdrehung|Deckdrehungen]] außer der Ruhelage hat eine [[drehachse]] durch Flächenmitten, Ecken oder Kantenmitten.',
    zh: '正方体恰好有 **24** 种旋转能使它重新占据原来的位置（包括转 0°）。除了不转以外，每一种[[deckdrehung]]的[[drehachse]]都通过面的中心、顶点或棱的中点。',
    en: 'A cube can be turned in exactly **24** ways so that it occupies the same place again (counting the rotation by 0°). Each of these [[deckdrehung|symmetry rotations]] except the one that does nothing has an [[drehachse]] through face centres, corners or edge midpoints.'
  },
  seen: {
    de: `Der Würfel hat sechs verschieden gefärbte Flächen, und ein grauer Rahmen markiert seinen ursprünglichen Platz. So siehst du beides: ob sich der Würfel bewegt hat und ob er wieder genau in den Rahmen passt. Eine Drehung zählt nur dann, wenn am Ende wieder ein Würfel genau im Rahmen liegt; die Farben dürfen dabei die Plätze getauscht haben. Bei der Vorhersage waren in der Tabelle die Anzahlen je Achse und die Summen noch durch Fragezeichen verdeckt.

Dann hast du den Schieberegler für den Drehwinkel in Schritten von 30° bewegt. Das Labor meldet dann entweder „Der Würfel deckt sich mit sich selbst (Deckdrehung).“ oder „keine Deckdrehung“.

<table><tr><th>Achse</th><th>Deckdrehung bei</th><th>Anzahl Achsen</th><th>zusammen</th></tr><tr><td>Flächenachse</td><td>90°, 180°, 270°</td><td>3</td><td>9</td></tr><tr><td>Raumdiagonale</td><td>120°, 240°</td><td>4</td><td>8</td></tr><tr><td>Kantenachse</td><td>180°</td><td>6</td><td>6</td></tr></table>

Bei 0° und 360° steht dort „keine Drehung (Identität)“: Der Würfel liegt so wie am Anfang. Diese eine Lage zählt nur **einmal**, egal um welche Achse man „gedreht“ hat. So kommt die Summe 1 + 9 + 8 + 6 = 24 zustande.`,
    zh: `正方体的六个面颜色各不相同，灰色框标出它原来的位置。这样你能同时看出两件事：正方体是否动过，以及它是否又正好落进框里。只有当最后正方体又恰好位于框内时，这个旋转才算数；颜色的位置可以互换。做预测时，表格里每条轴的个数和各项合计还用问号遮着。

然后你以 30° 为一步拖动旋转角滑块。实验室随后会显示“正方体与自身重合（对称旋转）。”或“不是对称旋转”。

<table><tr><th>旋转轴</th><th>成为对称旋转的角度</th><th>轴数</th><th>合计</th></tr><tr><td>面心轴</td><td>90°、180°、270°</td><td>3</td><td>9</td></tr><tr><td>体对角线</td><td>120°、240°</td><td>4</td><td>8</td></tr><tr><td>棱中点轴</td><td>180°</td><td>6</td><td>6</td></tr></table>

在 0° 和 360° 时显示“没有转动（恒等变换）”：正方体和开始时一样。不管是绕哪条轴“转”的，这一个位置只能算**一次**。于是总数是 1 + 9 + 8 + 6 = 24。`,
    en: `The cube has six differently coloured faces, and a grey frame marks its original place. So you can see two things: whether the cube has moved, and whether it fits exactly into the frame again. A rotation counts only if at the end a cube lies exactly in the frame again; the colours may have changed places. While you made your prediction, the counts per axis and the totals in the table were still hidden by question marks.

Then you moved the slider for the angle of rotation in steps of 30°. The lab then reports either "The cube coincides with itself (symmetry rotation)." or "not a symmetry rotation".

<table><tr><th>Axis</th><th>Symmetry rotation at</th><th>Number of axes</th><th>Total</th></tr><tr><td>face axis</td><td>90°, 180°, 270°</td><td>3</td><td>9</td></tr><tr><td>space diagonal</td><td>120°, 240°</td><td>4</td><td>8</td></tr><tr><td>edge axis</td><td>180°</td><td>6</td><td>6</td></tr></table>

At 0° and 360° it says "no rotation (identity)": the cube lies as it did at the start. This one position counts only **once**, no matter which axis you "turned" it about. That gives the sum 1 + 9 + 8 + 6 = 24.`
  },
  why: {
    de: `**Warum genau 24?** Stell dir vor, du legst einen Spielwürfel in eine passgenaue Schachtel. Zuerst wählst du, welche der 6 Flächen oben liegt. Dann kannst du den Würfel noch um die senkrechte Achse drehen und wählst so, welche der 4 Seitenflächen nach vorn zeigt. Sind oben und vorn festgelegt, ist alles festgelegt: Unten und hinten sind die jeweils gegenüberliegenden Flächen, und auch rechts und links stehen fest, weil eine Drehung sie nicht vertauschen kann, ohne oben oder vorn zu ändern. Jede der 6 · 4 = 24 Möglichkeiten ist auch erreichbar: Kippe die gewünschte Fläche nach oben und drehe dann um die senkrechte Achse. Zu jeder dieser Lagen gehört genau eine Deckdrehung.

**Warum nur diese drei Achsenarten?** Eine Drehung, die nicht die Identität ist, hat eine Achse durch den Würfelmittelpunkt. Sie durchstößt die Oberfläche in einem Punkt P, der fest bleibt.

<ul><li>Liegt P im Inneren einer Fläche, so liegt P nur auf dieser einen Fläche. Weil P fest bleibt, wird die Fläche auf sich abgebildet, also bleibt auch ihre Mitte fest. Fest bleiben nur Punkte der Achse, darum ist P die Flächenmitte.</li><li>Liegt P im Inneren einer Kante, so wird die Kante auf sich abgebildet, und mit derselben Überlegung ist P ihr Mittelpunkt.</li><li>Sonst ist P eine Ecke.</li></ul>

**Warum diese Winkel?** An der Achse durch eine Flächenmitte liegt ein Quadrat: Es passt nach je 90° auf sich. An einer Ecke treffen drei Kanten zusammen, die reihum vertauscht werden: 120°. An einer Kantenmitte werden die beiden Enden der Kante vertauscht: nur 180°.

Die Achsen verbinden gegenüberliegende Stellen, darum halbiert sich die Anzahl: 6 Flächen geben 3 Achsen, 8 Ecken geben 4 [[raumdiagonale|Raumdiagonalen]], 12 Kanten geben 6 Kantenachsen. Jede Drehung außer der Identität hat nur eine Achse, deshalb wird in der Summe nichts doppelt gezählt. Beide Zählwege liefern 24.

**Warum heißt das eine Gruppe?** Führst du zwei Deckdrehungen nacheinander aus, so passt der Würfel am Ende wieder in den Rahmen. Also ist das Ergebnis selbst eine der 24 Deckdrehungen, auch wenn man die beiden um verschiedene Achsen ausführt. Zu jeder Drehung gibt es außerdem eine Rückdrehung: Nach 90° um eine Flächenachse bringen weitere 270° alles zurück. Die Reihenfolge darf man dabei im Allgemeinen nicht vertauschen. Probiere es mit einem echten Würfel: erst nach vorn kippen und dann um die senkrechte Achse drehen ergibt eine andere Lage als in umgekehrter Reihenfolge.`,
    zh: `**为什么恰好是 24？**想象你把一个骰子放进一个大小刚好的盒子。先选 6 个面中哪一个朝上，然后还可以绕竖直轴转动，从而选定 4 个侧面中哪一个朝前。上面和前面一旦确定，一切就都确定了：下面和后面分别是它们的对面；左右两面也固定了，因为旋转无法只交换左右而不改变上面或前面。这 6 · 4 = 24 种可能也都能实现：先把想要的面翻到上面，再绕竖直轴转动。每一种摆法对应恰好一种对称旋转。

**为什么只有这三类轴？**不是恒等变换的旋转有一条通过正方体中心的轴。它与表面交于一点 P，这一点保持不动。

<ul><li>如果 P 在某个面的内部，那么 P 只属于这一个面。由于 P 不动，这个面被映到自身，所以它的中心也保持不动。保持不动的只有轴上的点，因此 P 就是面的中心。</li><li>如果 P 在某条棱的内部，那么这条棱被映到自身，同样的推理说明 P 是它的中点。</li><li>否则 P 是一个顶点。</li></ul>

**为什么是这些角度？**过面心的轴对着一个正方形：每转 90° 它与自身重合一次。在一个顶点处有三条棱相交，它们轮流交换位置：120°。在棱的中点处，棱的两端互换：只能是 180°。

轴把相对的部位连起来，所以个数要减半：6 个面给出 3 条轴，8 个顶点给出 4 条[[raumdiagonale]]，12 条棱给出 6 条棱中点轴。除恒等变换外，每种旋转只有一条轴，所以求和时没有重复计数。两种数法都得到 24。

**为什么叫做“群”？**接连做两次对称旋转，正方体最后仍然正好落在框里。所以结果本身也是这 24 种对称旋转之一，即使两次绕的是不同的轴。每一种旋转还有一个“转回去”的旋转：绕面心轴转 90° 后，再转 270° 就一切复原。不过一般来说两次旋转的顺序不能交换。用一个真的骰子试试：先向前翻倒、再绕竖直轴转，和按相反顺序做，得到的摆法不同。`,
    en: `**Why exactly 24?** Imagine putting a die into a box that fits it exactly. First you choose which of the 6 faces is on top. Then you can still turn the die about the vertical axis and so choose which of the 4 side faces points to the front. Once top and front are fixed, everything is fixed: bottom and back are the opposite faces, and right and left are settled too, because a rotation cannot swap them without changing the top or the front. Each of the 6 · 4 = 24 possibilities can really be reached: tip the face you want to the top, then turn about the vertical axis. Each of these positions belongs to exactly one symmetry rotation.

**Why only these three kinds of axes?** A rotation other than the identity has an axis through the centre of the cube. It pierces the surface at a point P, which stays fixed.

<ul><li>If P lies inside a face, P belongs to this face only. As P stays fixed, the face is mapped onto itself, so its centre stays fixed too. Only points on the axis stay fixed, so P is the face centre.</li><li>If P lies inside an edge, the edge is mapped onto itself, and by the same argument P is its midpoint.</li><li>Otherwise P is a corner.</li></ul>

**Why these angles?** The axis through a face centre points at a square: it fits onto itself after every 90°. At a corner three edges meet, and they are swapped round in turn: 120°. At an edge midpoint the two ends of the edge are swapped: only 180°.

The axes join opposite places, so the number is halved: 6 faces give 3 axes, 8 corners give 4 [[raumdiagonale|space diagonals]], 12 edges give 6 edge axes. Each rotation except the identity has only one axis, so nothing is counted twice in the sum. Both ways of counting give 24.

**Why is this called a group?** If you carry out two symmetry rotations one after the other, the cube fits into the frame again at the end. So the result is itself one of the 24 symmetry rotations, even if the two were about different axes. Every rotation also has one that undoes it: after 90° about a face axis, another 270° brings everything back. In general, though, you may not swap the order. Try it with a real die: tipping it forwards first and then turning it about the vertical axis gives a different position from doing it the other way round.`
  },
  formula: {
    intro: {
      de: 'Die Anzahl der Deckdrehungen kann man auf zwei unabhängige Arten berechnen.',
      zh: '对称旋转的个数可以用两种独立的方法计算。',
      en: 'The number of symmetry rotations can be calculated in two independent ways.'
    },
    eq: '|G| = 6 · 4 = 24    |G| = 1 + 3 · 3 + 4 · 2 + 6 · 1 = 24',
    read: {
      de: 'Die Anzahl der Drehungen ist sechs mal vier; und sie ist eins plus drei mal drei plus vier mal zwei plus sechs mal eins.',
      zh: '旋转的个数等于六乘四；也等于一加三乘三加四乘二加六乘一。',
      en: 'The number of rotations is six times four; and it is one plus three times three plus four times two plus six times one.'
    },
    symbols: [
      ['|G|', { de: 'Anzahl der Deckdrehungen des Würfels (ohne Einheit); G heißt Drehgruppe des Würfels', zh: '正方体对称旋转的个数（无单位）；G 称为正方体的旋转群', en: 'number of symmetry rotations of the cube (no unit); G is called the rotation group of the cube' }]
    ],
    example: {
      de: 'Probe über die Ecken: Eine bestimmte Ecke kann an jede der 8 Eckenplätze gelangen. Dort gibt es 3 Drehungen um die Raumdiagonale (0°, 120°, 240°). Also 8 · 3 = 24. Ebenso über die Kanten: 12 · 2 = 24.',
      zh: '用顶点来检验：某个指定的顶点可以转到 8 个顶点位置中的任何一个。在那里绕体对角线还有 3 种旋转（0°、120°、240°）。所以 8 · 3 = 24。用棱来数也一样：12 · 2 = 24。',
      en: 'Check using the corners: a particular corner can go to any of the 8 corner places. There you have 3 rotations about the space diagonal (0°, 120°, 240°). So 8 · 3 = 24. The same with the edges: 12 · 2 = 24.'
    },
    deeper: {
      de: `Jede Deckdrehung vertauscht die 4 Raumdiagonalen. Es gibt 4 · 3 · 2 · 1 = 24 Vertauschungen von 4 Dingen. Bleibt bei einer Drehung jede Diagonale an ihrem Platz, so geht jeder Richtungsvektor in sich oder sein Negatives über. Nimm d₁ = (1|1|1), d₂ = (1|1|−1), d₃ = (1|−1|1), d₄ = (−1|1|1). Es gilt d₁ = d₂ + d₃ + d₄, und d₂, d₃, d₄ sind linear unabhängig. Darum müssen alle vier Vorzeichen gleich sein. Überall Minus wäre eine Punktspiegelung, keine Drehung, also bleibt nur die Identität. Verschiedene Drehungen liefern deshalb verschiedene Vertauschungen, und weil es von beiden 24 gibt, kommt jede Vertauschung genau einmal vor.`,
      zh: `每种对称旋转都把 4 条体对角线重新排列。4 个对象共有 4 · 3 · 2 · 1 = 24 种排列。如果某个旋转使每条对角线都留在原处，那么每个方向向量变成它自身或它的相反向量。取 d₁ = (1|1|1)、d₂ = (1|1|−1)、d₃ = (1|−1|1)、d₄ = (−1|1|1)。有 d₁ = d₂ + d₃ + d₄，并且 d₂、d₃、d₄ 线性无关。因此四个符号必须相同。全取负号是点反射，不是旋转，所以只剩恒等变换。于是不同的旋转给出不同的排列；两者都是 24 个，所以每种排列恰好出现一次。`,
      en: `Every symmetry rotation rearranges the 4 space diagonals. There are 4 · 3 · 2 · 1 = 24 arrangements of 4 things. If a rotation keeps every diagonal in its place, each direction vector goes to itself or its negative. Take d₁ = (1|1|1), d₂ = (1|1|−1), d₃ = (1|−1|1), d₄ = (−1|1|1). We have d₁ = d₂ + d₃ + d₄, and d₂, d₃, d₄ are linearly independent. So all four signs must be equal. All minus would be a point reflection, not a rotation, so only the identity remains. Different rotations therefore give different arrangements, and as there are 24 of each, every arrangement occurs exactly once.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Würfel hat 48 Deckdrehungen.“', zh: '“正方体有 48 种对称旋转。”', en: '"The cube has 48 symmetry rotations."' },
      fix: {
        de: '48 ist die Zahl aller Symmetrien, wenn man Spiegelungen und die Kombinationen mit ihnen mitzählt. Ein Spiegelbild kann man mit einem festen Körper durch Drehen nicht herstellen. Reine Drehungen sind es 24.',
        zh: '48 是把镜像以及与镜像组合的变换也算进去后的全部对称个数。刚性的立体无法靠旋转变成自己的镜像。纯旋转只有 24 种。',
        en: '48 is the number of all symmetries if reflections and combinations with them are counted. A solid object cannot be turned into its mirror image by rotating it. There are 24 pure rotations.'
      }
    },
    {
      claim: { de: '„3 + 4 + 6 = 13 Achsen, also 13 Drehungen.“', zh: '“3 + 4 + 6 = 13 条轴，所以有 13 种旋转。”', en: '"3 + 4 + 6 = 13 axes, so 13 rotations."' },
      fix: {
        de: 'Eine Achse ist noch keine Drehung. Um eine Flächenachse gibt es 3 Drehungen außer der Identität, um eine Raumdiagonale 2, um eine Kantenachse 1.',
        zh: '一条轴还不是一种旋转。除恒等变换外，绕面心轴有 3 种旋转，绕体对角线有 2 种，绕棱中点轴有 1 种。',
        en: 'An axis is not yet a rotation. Apart from the identity there are 3 rotations about a face axis, 2 about a space diagonal and 1 about an edge axis.'
      }
    },
    {
      claim: { de: '„3 · 4 + 4 · 3 + 6 · 2 = 36 Drehungen.“', zh: '“共有 3 · 4 + 4 · 3 + 6 · 2 = 36 种旋转。”', en: '"There are 3 · 4 + 4 · 3 + 6 · 2 = 36 rotations."' },
      fix: {
        de: 'Hier wurde die Identität bei jeder der 13 Achsen mitgezählt. Sie ist aber nur eine einzige Drehung: 36 − 12 = 24.',
        zh: '这样把恒等变换在 13 条轴上各算了一次。可它只是同一种旋转：36 − 12 = 24。',
        en: 'Here the identity was counted once for each of the 13 axes. But it is only one rotation: 36 − 12 = 24.'
      }
    },
    {
      claim: { de: '„Nach einer Drehung um 90° passt der Würfel immer in den Rahmen, egal um welche Achse.“', zh: '“转 90° 以后正方体总能落进框里，不管绕哪条轴。”', en: '"After a rotation by 90° the cube always fits into the frame, whatever the axis."' },
      fix: {
        de: 'Das gilt nur für die Flächenachsen. Um eine Kantenachse stehen nach 90° die Flächen schräg zum Rahmen, und um eine Raumdiagonale braucht es 120°.',
        zh: '这只对面心轴成立。绕棱中点轴转 90° 后，各个面相对于框是斜的；绕体对角线则需要转 120°。',
        en: 'This is only true for the face axes. About an edge axis the faces are slanted relative to the frame after 90°, and about a space diagonal it takes 120°.'
      }
    }
  ],
  life: {
    de: `Einen Spielwürfel kannst du auf genau 24 Arten in eine passgenaue Schachtel legen. Weil jede Fläche eine andere Augenzahl trägt, kann man alle 24 Lagen unterscheiden: an der Zahl oben und der Zahl vorn. Einen gelösten Zauberwürfel kann man ebenfalls auf 24 Arten halten: 6 Farben für oben, dann 4 für vorn.

Kochsalzkristalle gehören zum kubischen Kristallsystem: Ihr innerer Aufbau besitzt alle diese Drehsymmetrien. Auch das Oktaeder hat dieselben 24 Drehungen, weil es der [[dual|duale Körper]] zum Würfel ist.

In der nächsten Lektion, „Der Schwerpunkt von Kegel und Pyramide“, geht es um den Punkt, an dem man einen Körper im Gleichgewicht halten kann.`,
    zh: `把一个骰子放进大小刚好的盒子里，恰好有 24 种放法。由于各面点数不同，这 24 种摆法都能区分开：看朝上的点数和朝前的点数就行。一个复原好的魔方同样有 24 种拿法：先从 6 种颜色里选朝上的面，再从 4 种里选朝前的面。

食盐晶体属于立方晶系：它的内部结构具有所有这些旋转对称性。八面体也有同样的 24 种旋转，因为它是正方体的[[dual]]。

下一课“圆锥和棱锥的重心”研究的是能让立体保持平衡的那个支撑点。`,
    en: `There are exactly 24 ways to put a die into a box that fits it exactly. Because every face has a different number of pips, all 24 positions can be told apart: by the number on top and the number in front. A solved Rubik's cube can also be held in 24 ways: 6 colours for the top, then 4 for the front.

Table salt crystals belong to the cubic crystal system: their inner structure has all these rotational symmetries. The octahedron has the same 24 rotations too, because it is the [[dual|dual solid]] of the cube.

The next lesson, "The centre of mass of cone and pyramid", is about the point at which a solid can be kept in balance.`
  },
  quiz: [
    {
      q: {
        de: 'Ein Würfel hat eine rote und fünf weiße Flächen (ohne Muster). Wie viele Deckdrehungen des Würfels, die Identität mitgezählt, lassen ihn danach genau gleich aussehen?',
        zh: '一个正方体有一个红色面和五个白色面（没有图案）。包括恒等变换在内，有多少种正方体的对称旋转能使它看上去和原来完全一样？',
        en: 'A cube has one red face and five white faces (no patterns). How many symmetry rotations of the cube, counting the identity, leave it looking exactly the same?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '1', zh: '1', en: '1' }, { de: '8', zh: '8', en: '8' }, { de: '24', zh: '24', en: '24' }],
      answer: 0,
      explain: {
        de: 'Die rote Fläche muss an ihrem Platz bleiben. Das geht nur mit Drehungen um die Achse durch ihre Mitte: 0°, 90°, 180°, 270°. Probe: 24 : 6 = 4.',
        zh: '红色面必须留在原处。只有绕过它中心的轴旋转才行：0°、90°、180°、270°。检验：24 : 6 = 4。',
        en: 'The red face has to stay where it is. Only rotations about the axis through its centre do that: 0°, 90°, 180°, 270°. Check: 24 : 6 = 4.'
      }
    },
    {
      q: {
        de: 'Wie viele der 24 Deckdrehungen des Würfels sind Drehungen um 180°?',
        zh: '正方体的 24 种对称旋转中，有多少种是转 180°？',
        en: 'How many of the 24 symmetry rotations of the cube are rotations by 180°?'
      },
      options: [{ de: '9', zh: '9', en: '9' }, { de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }, { de: '13', zh: '13', en: '13' }],
      answer: 0,
      explain: {
        de: 'Je eine um jede der 3 Flächenachsen und jede der 6 Kantenachsen: 3 + 6 = 9.',
        zh: '3 条面心轴和 6 条棱中点轴各有一种：3 + 6 = 9。',
        en: 'One about each of the 3 face axes and each of the 6 edge axes: 3 + 6 = 9.'
      }
    },
    {
      q: {
        de: 'Ein Quader hat eine quadratische Grundfläche, seine Höhe ist aber größer als die Grundkante. Wie viele Deckdrehungen hat er, die Identität mitgezählt?',
        zh: '一个长方体的底面是正方形，但高大于底边。包括恒等变换，它有多少种对称旋转？',
        en: 'A cuboid has a square base, but its height is greater than the base edge. How many symmetry rotations does it have, counting the identity?'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '4', zh: '4', en: '4' }, { de: '16', zh: '16', en: '16' }, { de: '24', zh: '24', en: '24' }],
      answer: 0,
      explain: {
        de: 'Nur die beiden quadratischen Flächen können oben liegen, und dann gibt es 4 Drehungen um die senkrechte Achse: 2 · 4 = 8.',
        zh: '只有两个正方形面能朝上，然后绕竖直轴有 4 种旋转：2 · 4 = 8。',
        en: 'Only the two square faces can be on top, and then there are 4 rotations about the vertical axis: 2 · 4 = 8.'
      }
    }
  ],
  ledger: [
    { v: 24, calc: () => 1 + 3 * 3 + 4 * 2 + 6 * 1, note: 'rotations of the cube' },
    { v: 9, calc: () => 3 * 3, note: 'face-axis rotations; also half turns 3+6' },
    { v: 8, calc: () => 4 * 2, note: 'diagonal rotations' },
    { v: 6, calc: () => 12 / 2, note: 'edge axes' },
    { v: 3, calc: () => 6 / 2, note: 'face axes' },
    { v: 4, calc: () => 8 / 2, note: 'space diagonals' },
    { v: 90, calc: () => 360 / 4, note: 'face axis step (degrees)' },
    { v: 120, calc: () => 360 / 3, note: 'diagonal step (degrees)' },
    { v: 180, calc: () => 360 / 2, note: 'edge axis step (degrees)' },
    { v: 270, calc: () => 3 * 90, note: 'face axis' },
    { v: 240, calc: () => 2 * 120, note: 'diagonal' },
    { v: 48, calc: () => 2 * 24, note: 'with reflections' },
    { v: 13, calc: () => 3 + 4 + 6, note: 'number of axes' },
    { v: 36, calc: () => 3 * 4 + 4 * 3 + 6 * 2, note: 'identity counted per axis' },
    { v: 12, calc: () => 36 - 24, note: 'overcount; also edges' }
  ]
});
