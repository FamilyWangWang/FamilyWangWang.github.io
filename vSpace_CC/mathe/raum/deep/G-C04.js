/* G-C04 · Wissen: Pythagoras im Raum / 空间中的勾股定理 / Pythagoras in space */
Lab.deep({
  id: 'G-C04',
  lead: {
    de: 'Die [[raumdiagonale]] d eines [[quader|Quaders]] läuft von einer Ecke quer durch das Innere zur gegenüberliegenden Ecke. Du berechnest sie, indem du den [[satz_des_pythagoras|Satz des Pythagoras]] **zweimal** anwendest: d = √(a² + b² + c²).',
    zh: '[[quader]]的[[raumdiagonale]] d 从一个顶点出发，穿过内部，到达相对的顶点。把[[satz_des_pythagoras]]**用两次**就能算出它：d = √(a² + b² + c²)。',
    en: 'The [[raumdiagonale]] d of a [[quader|cuboid]] runs from one corner through the inside to the opposite corner. You calculate it by using [[satz_des_pythagoras|Pythagoras’ theorem]] **twice**: d = √(a² + b² + c²).'
  },
  seen: {
    de: `Im Labor stand ein gläserner Quader: Länge a = 4 cm, Breite b = 3 cm, Höhe c = 2 cm. Rot war die Raumdiagonale d eingezeichnet, von der Ecke vorne links unten zur Ecke hinten rechts oben. Zuerst hast du ihre Länge geschätzt, noch stand dort „d = ?“.

Dann hast du den Schalter **Flächendiagonale e** eingeschaltet. Auf dem Boden erschien die blaue Strecke e. Der Boden ist ein Rechteck von 4 cm × 3 cm, also ist e = 5 cm.

Mit dem Schalter **Dreieck e, c, d** kam ein Dreieck dazu, das senkrecht im Quader steht. Seine Seiten sind die Bodendiagonale e, die senkrechte Kante c und die Raumdiagonale d. Die Anzeige nannte d ≈ 5,39 cm.

Danach hast du mit **Länge a**, **Breite b** und **Höhe c** einen Würfel mit 4 cm Kantenlänge eingestellt und d ≈ 6,93 cm abgelesen. Dann ging es um eine Schachtel von 4 cm × 3 cm × 4 cm: Ihre Raumdiagonale ist nur etwa 6,40 cm lang, ein dünner Bleistift von 6,5 cm passt also nicht hinein.

<table><tr><th>a × b × c</th><th>e (Boden)</th><th>d (Raum)</th></tr><tr><td>4 cm × 3 cm × 2 cm</td><td>5 cm</td><td>≈ 5,39 cm</td></tr><tr><td>4 cm × 4 cm × 4 cm</td><td>≈ 5,66 cm</td><td>≈ 6,93 cm</td></tr><tr><td>4 cm × 3 cm × 4 cm</td><td>5 cm</td><td>≈ 6,40 cm</td></tr></table>`,
    zh: `实验室里有一个玻璃长方体：长 a = 4 cm，宽 b = 3 cm，高 c = 2 cm。红色线段是体对角线 d，从左前下方的顶点到右后上方的顶点。你先猜它的长度，这时显示的还是“d = ?”。

接着你打开开关**面对角线 e**。底面上出现了蓝色线段 e。底面是 4 cm × 3 cm 的长方形，所以 e = 5 cm。

打开开关**三角形 e、c、d** 后，长方体里又出现一个竖直立着的三角形。它的三条边是底面对角线 e、竖直的棱 c 和体对角线 d。读数给出 d ≈ 5.39 cm。

接着你用**长 a**、**宽 b**、**高 c** 调出一个棱长 4 cm 的正方体，读出 d ≈ 6.93 cm。然后是一个 4 cm × 3 cm × 4 cm 的盒子：它的体对角线只有约 6.40 cm，所以一支 6.5 cm 长的细铅笔放不进去。

<table><tr><th>a × b × c</th><th>e（底面）</th><th>d（空间）</th></tr><tr><td>4 cm × 3 cm × 2 cm</td><td>5 cm</td><td>≈ 5.39 cm</td></tr><tr><td>4 cm × 4 cm × 4 cm</td><td>≈ 5.66 cm</td><td>≈ 6.93 cm</td></tr><tr><td>4 cm × 3 cm × 4 cm</td><td>5 cm</td><td>≈ 6.40 cm</td></tr></table>`,
    en: `In the lab there was a glass cuboid: length a = 4 cm, width b = 3 cm, height c = 2 cm. The red segment was the space diagonal d, from the front bottom left corner to the back top right corner. First you guessed its length, while the label still said "d = ?".

Then you turned on the switch **Face diagonal e**. The blue segment e appeared on the bottom. The bottom is a 4 cm × 3 cm rectangle, so e = 5 cm.

The switch **Triangle e, c, d** added a triangle that stands upright inside the cuboid. Its sides are the bottom diagonal e, the vertical edge c and the space diagonal d. The readout gave d ≈ 5.39 cm.

Next you used **Length a**, **Width b** and **Height c** to set up a cube with 4 cm edges and read d ≈ 6.93 cm. Then there was a box of 4 cm × 3 cm × 4 cm: its space diagonal is only about 6.40 cm long, so a thin pencil of 6.5 cm does not fit.

<table><tr><th>a × b × c</th><th>e (bottom)</th><th>d (space)</th></tr><tr><td>4 cm × 3 cm × 2 cm</td><td>5 cm</td><td>≈ 5.39 cm</td></tr><tr><td>4 cm × 4 cm × 4 cm</td><td>≈ 5.66 cm</td><td>≈ 6.93 cm</td></tr><tr><td>4 cm × 3 cm × 4 cm</td><td>5 cm</td><td>≈ 6.40 cm</td></tr></table>`
  },
  why: {
    de: `Der Satz des Pythagoras gilt für rechtwinklige Dreiecke, und die liegen in einer Ebene. Im Raum musst du also erst passende ebene Dreiecke finden.

**Schritt 1: auf dem Boden.** Der Boden ist ein Rechteck. Seine Kanten a und b stehen senkrecht aufeinander. Deshalb ist die [[flaechendiagonale]] e die [[hypotenuse]] eines rechtwinkligen Dreiecks mit den [[kathete|Katheten]] a und b: e² = a² + b².

**Schritt 2: nach oben.** Die Kante c steht senkrecht auf dem Boden. Eine Gerade, die senkrecht auf einer Ebene steht, steht senkrecht auf **jeder** Strecke dieser Ebene, die durch ihren Fußpunkt geht. Auch auf e, obwohl e schräg zu a und b liegt. Also hat das Dreieck aus e, c und d am Fußpunkt von c einen rechten Winkel, und d ist seine Hypotenuse: d² = e² + c².

In der 3D-Ansicht auf dem Bildschirm sieht dieser Winkel oft nicht wie 90° aus. Das liegt nur an der Blickrichtung. Drehe die Ansicht oder denke an ein Geodreieck, das du senkrecht auf den Tisch stellst: Egal in welche Richtung seine Grundkante zeigt, die andere Kathete steht immer senkrecht dazu.

**Zusammensetzen.** Setzt du e² = a² + b² in die zweite Gleichung ein, erhältst du d² = a² + b² + c². Die Zwischengröße e fällt heraus.

**Vergleich aus dem Alltag:** Du willst in einem Zimmer von einer Ecke am Boden zur gegenüberliegenden Ecke an der Decke. Eine Ameise muss über Boden und Wände laufen. Eine Fliege nimmt den geraden Weg: die Raumdiagonale.

**Warum ist d die längste Strecke im Quader?** Nimm zwei beliebige Punkte im Quader. In Längsrichtung liegen sie höchstens a auseinander, in der Breite höchstens b, in der Höhe höchstens c. Ihr Abstand ist die Raumdiagonale eines kleineren oder gleich großen Quaders mit diesen Unterschieden als Kanten. Die Quadrate dieser Unterschiede sind also höchstens so groß wie a², b² und c². Deshalb ist der Abstand nie größer als d.`,
    zh: `勾股定理说的是直角三角形，而三角形是平面图形。所以在空间里，要先找到合适的平面三角形。

**第 1 步：在底面上。** 底面是长方形，它的两条棱 a 和 b 互相垂直。所以[[flaechendiagonale]] e 是一个直角三角形的[[hypotenuse]]，两条[[kathete]]是 a 和 b：e² = a² + b²。

**第 2 步：往上走。** 棱 c 垂直于底面。垂直于一个平面的直线，垂直于平面内经过垂足的**每一条**线段。所以它也垂直于 e，尽管 e 相对 a 和 b 是斜的。因此由 e、c、d 组成的三角形在 c 的垂足处是直角，d 是它的斜边：d² = e² + c²。

在屏幕的 3D 视图上，这个角常常看起来不像 90°。这只是观察方向造成的。可以转动视角，或者想象把一把直角三角尺竖直立在桌上：不管它的底边指向哪里，另一条直角边总是与底边垂直。

**合起来。** 把 e² = a² + b² 代入第二个等式，就得到 d² = a² + b² + c²。中间量 e 消去了。

**生活中的比喻：** 要从房间地面的一个角到天花板上相对的角，蚂蚁只能沿地面和墙爬，苍蝇可以走直路：体对角线。

**为什么 d 是长方体里最长的线段？** 在长方体里任取两点。它们在长的方向最多相差 a，在宽的方向最多相差 b，在高的方向最多相差 c。两点的距离，就是以这三个差为棱长的小长方体（或一样大的长方体）的体对角线。这三个差的平方分别不超过 a²、b²、c²，所以距离永远不会超过 d。`,
    en: `Pythagoras’ theorem is about right triangles, and these are flat. So in space you first have to find suitable flat triangles.

**Step 1: on the bottom.** The bottom is a rectangle. Its edges a and b are perpendicular to each other. So the [[flaechendiagonale]] e is the [[hypotenuse]] of a right triangle whose [[kathete|legs]] are a and b: e² = a² + b².

**Step 2: going up.** The edge c is perpendicular to the bottom. A line perpendicular to a plane is perpendicular to **every** segment in that plane through its foot. That includes e, although e lies at a slant to a and b. So the triangle made of e, c and d has a right angle at the foot of c, and d is its hypotenuse: d² = e² + c².

In the 3D view on the screen this angle often does not look like 90°. That is only due to the viewing direction. Rotate the view, or think of a set square standing upright on a table: whichever way its bottom edge points, the other leg is always perpendicular to it.

**Putting it together.** Substitute e² = a² + b² into the second equation and you get d² = a² + b² + c². The intermediate quantity e drops out.

**Everyday comparison:** you want to get from a floor corner of a room to the opposite corner at the ceiling. An ant has to walk over floor and walls. A fly takes the straight way: the space diagonal.

**Why is d the longest segment in the cuboid?** Take any two points in the cuboid. Lengthwise they are at most a apart, widthwise at most b, in height at most c. Their distance is the space diagonal of a smaller or equally large cuboid with these differences as edges. So the squares of the three differences are at most a², b² and c². Hence the distance is never larger than d.`
  },
  formula: {
    intro: {
      de: 'Für jeden Quader mit den Kantenlängen a, b und c gilt:',
      zh: '对任何棱长为 a、b、c 的长方体，都有：',
      en: 'For every cuboid with edge lengths a, b and c:'
    },
    eq: 'e = √(a² + b²)    d = √(a² + b² + c²)',
    read: {
      de: 'd ist die Wurzel aus a Quadrat plus b Quadrat plus c Quadrat.',
      zh: 'd 等于 a 平方加 b 平方加 c 平方的平方根。',
      en: 'd is the square root of a squared plus b squared plus c squared.'
    },
    symbols: [
      ['a, b, c', { de: 'Länge, Breite und Höhe des Quaders (alle in derselben Einheit, z. B. cm)', zh: '长方体的长、宽、高（单位要相同，例如 cm）', en: 'length, width and height of the cuboid (all in the same unit, e.g. cm)' }],
      ['e', { de: 'Flächendiagonale des Bodens (cm)', zh: '底面的面对角线（cm）', en: 'face diagonal of the bottom (cm)' }],
      ['d', { de: 'Raumdiagonale (cm)', zh: '体对角线（cm）', en: 'space diagonal (cm)' }]
    ],
    example: {
      de: `**Quader aus dem Labor:** d = √(4² + 3² + 2²) cm = √(16 + 9 + 4) cm = √29 cm ≈ 5,39 cm.

**Schachtel für den Bleistift:** d = √(4² + 3² + 4²) cm = √41 cm ≈ 6,40 cm, also kürzer als 6,5 cm.

**Würfel:** Hier ist a = b = c, also d = √(3a²) = a · √3. Mit a = 4 cm: d = 4 cm · √3 ≈ 6,93 cm.`,
      zh: `**实验中的长方体：** d = √(4² + 3² + 2²) cm = √(16 + 9 + 4) cm = √29 cm ≈ 5.39 cm。

**放铅笔的盒子：** d = √(4² + 3² + 4²) cm = √41 cm ≈ 6.40 cm，比 6.5 cm 短。

**正方体：** 这时 a = b = c，所以 d = √(3a²) = a · √3。当 a = 4 cm 时：d = 4 cm · √3 ≈ 6.93 cm。`,
      en: `**Cuboid from the lab:** d = √(4² + 3² + 2²) cm = √(16 + 9 + 4) cm = √29 cm ≈ 5.39 cm.

**Box for the pencil:** d = √(4² + 3² + 4²) cm = √41 cm ≈ 6.40 cm, which is shorter than 6.5 cm.

**Cube:** here a = b = c, so d = √(3a²) = a · √3. With a = 4 cm: d = 4 cm · √3 ≈ 6.93 cm.`
    },
    deeper: {
      de: 'Du kannst die Formel auch umstellen. Kennst du d und zwei Kanten, so ist die dritte c = √(d² − a² − b²). Beispiel: a = 2 cm, b = 3 cm, d = 7 cm ergibt c = √(49 − 4 − 9) cm = √36 cm = 6 cm. Welche Fläche du als Boden wählst, ist egal: Die Summe a² + b² + c² bleibt dieselbe. Auch die vier Raumdiagonalen eines Quaders sind gleich lang, denn jede verbindet zwei Ecken, die sich in der Länge um a, in der Breite um b und in der Höhe um c unterscheiden.',
      zh: '公式也可以反过来用。已知 d 和两条棱，第三条棱是 c = √(d² − a² − b²)。例如 a = 2 cm、b = 3 cm、d = 7 cm，得到 c = √(49 − 4 − 9) cm = √36 cm = 6 cm。选哪个面当底面都可以：a² + b² + c² 的和不变。长方体的四条体对角线也一样长，因为每一条连接的两个顶点，在长的方向都相差 a，在宽的方向相差 b，在高的方向相差 c。',
      en: 'You can also rearrange the formula. If you know d and two edges, the third one is c = √(d² − a² − b²). Example: a = 2 cm, b = 3 cm, d = 7 cm gives c = √(49 − 4 − 9) cm = √36 cm = 6 cm. It does not matter which face you choose as the bottom: the sum a² + b² + c² stays the same. The four space diagonals of a cuboid are also equally long, because each of them joins two corners that differ by a in length, b in width and c in height.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Raumdiagonale ist a + b + c.“', zh: '“体对角线等于 a + b + c。”', en: '"The space diagonal is a + b + c."' },
      fix: {
        de: '4 cm + 3 cm + 2 cm = 9 cm ist der Weg entlang von drei Kanten, also ein Umweg. Die gerade Strecke ist kürzer: etwa 5,39 cm. Addiert werden die **Quadrate**, und erst zum Schluss ziehst du die Wurzel.',
        zh: '4 cm + 3 cm + 2 cm = 9 cm 是沿三条棱走的路，是绕远路。直线段更短：约 5.39 cm。相加的是**平方**，最后才开平方。',
        en: '4 cm + 3 cm + 2 cm = 9 cm is the way along three edges, a detour. The straight segment is shorter: about 5.39 cm. You add the **squares**, and take the root only at the end.'
      }
    },
    {
      claim: { de: '„Aus d² = e² + c² folgt d = e + c.“', zh: '“由 d² = e² + c² 得 d = e + c。”', en: '"From d² = e² + c² follows d = e + c."' },
      fix: {
        de: 'Die Wurzel aus einer Summe ist nicht die Summe der Wurzeln. Mit e = 5 cm und c = 2 cm wäre e + c = 7 cm, richtig ist aber √29 cm ≈ 5,39 cm.',
        zh: '和的平方根不等于平方根的和。e = 5 cm、c = 2 cm 时，e + c = 7 cm，而正确结果是 √29 cm ≈ 5.39 cm。',
        en: 'The root of a sum is not the sum of the roots. With e = 5 cm and c = 2 cm, e + c would be 7 cm, but the correct value is √29 cm ≈ 5.39 cm.'
      }
    },
    {
      claim: { de: '„Der längste Stab passt entlang der Bodendiagonale.“', zh: '“最长的棍子是沿底面对角线放的那根。”', en: '"The longest stick fits along the diagonal of the bottom."' },
      fix: {
        de: 'Noch länger darf er sein, wenn er vom Boden schräg zur gegenüberliegenden oberen Ecke reicht. Im Laborquader ist e = 5 cm, aber d ≈ 5,39 cm.',
        zh: '让棍子从底面斜着伸到对面的上顶点，它还可以更长。实验中的长方体 e = 5 cm，而 d ≈ 5.39 cm。',
        en: 'It may be even longer if it reaches from the bottom up to the opposite top corner. In the lab cuboid e = 5 cm, but d ≈ 5.39 cm.'
      }
    },
    {
      claim: { de: '„Beim Würfel ist die Raumdiagonale a · √2.“', zh: '“正方体的体对角线是 a · √2。”', en: '"The space diagonal of a cube is a · √2."' },
      fix: {
        de: 'a · √2 ≈ 1,41 · a ist die Diagonale einer Seitenfläche. Die Raumdiagonale enthält eine dritte Richtung: a · √3 ≈ 1,73 · a.',
        zh: 'a · √2 ≈ 1.41 · a 是面对角线。体对角线还多了第三个方向：a · √3 ≈ 1.73 · a。',
        en: 'a · √2 ≈ 1.41 · a is the diagonal of one face. The space diagonal includes a third direction: a · √3 ≈ 1.73 · a.'
      }
    }
  ],
  life: {
    de: `**Pakete packen:** Ein langer, dünner Gegenstand wie eine Stricknadel passt manchmal schräg in eine Schachtel, obwohl er länger als jede Kante ist. Die Raumdiagonale sagt dir vorher, ob es geht. Bei dicken Gegenständen reicht diese Rechnung allein nicht, weil sie nicht bis ganz in die Ecken kommen.

**Im Zimmer:** Ein Raum ist 4 m lang, 3 m breit und 2,5 m hoch. Eine straff von Ecke zu Gegenecke gespannte Schnur ist √(16 + 9 + 6,25) m ≈ 5,59 m lang.

**Computergrafik und Spiele:** Den Abstand zweier Punkte im Raum berechnet ein Programm genauso: Unterschiede in drei Richtungen quadrieren, addieren, Wurzel ziehen.

In der nächsten Lektion **Würfelschnitte** schaust du wieder ins Innere: Du schneidest einen Würfel mit einer Ebene und untersuchst, welche Formen dabei entstehen.`,
    zh: `**打包裹：** 毛衣针这样又长又细的东西，有时比每条棱都长，斜着却能放进盒子。算一下体对角线，就能事先知道行不行。粗的物品只靠这个计算还不够，因为它们伸不到角落的最里面。

**房间里：** 一个房间长 4 m、宽 3 m、高 2.5 m。从一个角拉到相对角的绷直细绳长 √(16 + 9 + 6.25) m ≈ 5.59 m。

**计算机图形和游戏：** 程序计算空间中两点的距离用的是同样的方法：三个方向的差分别平方，相加，再开平方。

下一课**正方体的截面**继续研究内部：用一个平面去切正方体，看看会切出哪些形状。`,
    en: `**Packing parcels:** a long, thin object such as a knitting needle sometimes fits diagonally into a box although it is longer than every edge. The space diagonal tells you in advance whether it will. For thick objects this calculation alone is not enough, because they cannot reach right into the corners.

**In a room:** a room is 4 m long, 3 m wide and 2.5 m high. A string stretched tight from one corner to the opposite one is √(16 + 9 + 6.25) m ≈ 5.59 m long.

**Computer graphics and games:** a program calculates the distance between two points in space in the same way: square the differences in three directions, add them, take the root.

In the next lesson, **Cross-sections of a cube**, you look inside again: you cut a cube with a plane and find out which shapes appear.`
  },
  quiz: [
    {
      q: { de: 'Ein Quader ist 6 cm lang, 6 cm breit und 7 cm hoch. Wie lang ist seine Raumdiagonale?', zh: '一个长方体长 6 cm、宽 6 cm、高 7 cm。它的体对角线有多长？', en: 'A cuboid is 6 cm long, 6 cm wide and 7 cm high. How long is its space diagonal?' },
      options: [
        { de: '11 cm', zh: '11 cm', en: '11 cm' },
        { de: '19 cm', zh: '19 cm', en: '19 cm' },
        { de: 'etwa 8,5 cm', zh: '约 8.5 cm', en: 'about 8.5 cm' }
      ],
      answer: 0,
      explain: { de: 'd = √(36 + 36 + 49) cm = √121 cm = 11 cm. 19 cm ist nur die Summe der Kanten, 8,5 cm die Diagonale des Bodens.', zh: 'd = √(36 + 36 + 49) cm = √121 cm = 11 cm。19 cm 只是三条棱长之和，8.5 cm 是底面对角线。', en: 'd = √(36 + 36 + 49) cm = √121 cm = 11 cm. 19 cm is only the sum of the edges, 8.5 cm the diagonal of the bottom.' }
    },
    {
      q: { de: 'Du verdoppelst alle Kanten eines Würfels. Was passiert mit seiner Raumdiagonale?', zh: '把正方体的棱长都变成两倍，它的体对角线会怎样？', en: 'You double all edges of a cube. What happens to its space diagonal?' },
      options: [
        { de: 'Sie wird doppelt so lang.', zh: '变为两倍。', en: 'It becomes twice as long.' },
        { de: 'Sie wird viermal so lang.', zh: '变为四倍。', en: 'It becomes four times as long.' },
        { de: 'Sie wird achtmal so lang.', zh: '变为八倍。', en: 'It becomes eight times as long.' }
      ],
      answer: 0,
      explain: { de: 'd = a · √3 ist proportional zu a. Aus 2a wird also 2a · √3. Viermal so groß werden die Flächen, achtmal so groß das Volumen.', zh: 'd = a · √3 与 a 成正比，所以 2a 对应 2a · √3。变为四倍的是面积，变为八倍的是体积。', en: 'd = a · √3 is proportional to a, so 2a gives 2a · √3. It is the areas that become four times and the volume that becomes eight times as large.' }
    },
    {
      q: { de: 'Eine Schachtel ist innen 12 cm lang, 4 cm breit und 3 cm hoch. Passt ein sehr dünner, gerader Draht von 12,8 cm Länge hinein, ohne ihn zu biegen?', zh: '一个盒子内部长 12 cm、宽 4 cm、高 3 cm。一根很细的直铁丝长 12.8 cm，不弯折能放进去吗？', en: 'A box is 12 cm long, 4 cm wide and 3 cm high inside. Does a very thin straight wire 12.8 cm long fit in without bending it?' },
      options: [
        { de: 'Ja, entlang der Raumdiagonale, denn sie ist 13 cm lang.', zh: '能，沿体对角线放，因为它长 13 cm。', en: 'Yes, along the space diagonal, which is 13 cm long.' },
        { de: 'Nein, denn die längste Kante ist nur 12 cm lang.', zh: '不能，因为最长的棱只有 12 cm。', en: 'No, because the longest edge is only 12 cm long.' },
        { de: 'Ja, flach auf dem Boden entlang der Bodendiagonale.', zh: '能，平放在底面上沿底面对角线放。', en: 'Yes, flat on the bottom along its diagonal.' }
      ],
      answer: 0,
      explain: { de: 'd = √(144 + 16 + 9) cm = √169 cm = 13 cm, länger als 12,8 cm. Die Bodendiagonale √160 cm ≈ 12,65 cm ist zu kurz.', zh: 'd = √(144 + 16 + 9) cm = √169 cm = 13 cm，比 12.8 cm 长。底面对角线 √160 cm ≈ 12.65 cm 不够长。', en: 'd = √(144 + 16 + 9) cm = √169 cm = 13 cm, longer than 12.8 cm. The bottom diagonal √160 cm ≈ 12.65 cm is too short.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => Math.hypot(4, 3), note: 'e of lab cuboid' },
    { v: 5.39, calc: () => Math.hypot(4, 3, 2), note: 'd of lab cuboid' },
    { v: 5.66, calc: () => Math.hypot(4, 4), note: 'e of cube 4' },
    { v: 6.93, calc: () => Math.hypot(4, 4, 4), note: 'd of cube 4' },
    { v: 6.40, calc: () => Math.hypot(4, 3, 4), note: 'd of pencil box' },
    { v: 29, calc: () => 16 + 9 + 4, note: 'sum of squares' },
    { v: 41, calc: () => 16 + 9 + 16, note: 'pencil box squares' },
    { v: 1.73, calc: () => Math.sqrt(3), note: 'sqrt 3' },
    { v: 1.41, calc: () => Math.sqrt(2), note: 'sqrt 2' },
    { v: 9, calc: () => 4 + 3 + 2, note: 'edge detour' },
    { v: 7, calc: () => 5 + 2, note: 'wrong e + c' },
    { v: 6, calc: () => Math.sqrt(49 - 4 - 9), note: 'third edge from d' },
    { v: 36, calc: () => 49 - 4 - 9, note: 'c squared' },
    { v: 5.59, calc: () => Math.hypot(4, 3, 2.5), note: 'room diagonal' },
    { v: 6.25, calc: () => 2.5 ** 2, note: 'room height squared' },
    { v: 11, calc: () => Math.hypot(6, 6, 7), note: 'quiz 1' },
    { v: 19, calc: () => 6 + 6 + 7, note: 'quiz 1 wrong sum' },
    { v: 8.5, calc: () => Math.hypot(6, 6), note: 'quiz 1 face diagonal' },
    { v: 121, calc: () => 36 + 36 + 49, note: 'quiz 1 squares' },
    { v: 13, calc: () => Math.hypot(12, 4, 3), note: 'quiz 3' },
    { v: 169, calc: () => 144 + 16 + 9, note: 'quiz 3 squares' },
    { v: 12.65, calc: () => Math.hypot(12, 4), note: 'quiz 3 bottom diagonal' },
    { v: 160, calc: () => 144 + 16, note: 'quiz 3 bottom squares' }
  ]
});
