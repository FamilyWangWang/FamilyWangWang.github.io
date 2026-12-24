/* G-B01 · Wissen: Schrägbilder und Ansichten / 斜二测画法和三视图 / Oblique drawings and views */
Lab.deep({
  id: 'G-B01',
  lead: {
    de: 'Ein [[koerper]] hat drei Richtungen: Breite, Höhe und Tiefe. Das Papier hat nur zwei. Eine [[ansicht]] lässt deshalb eine Richtung weg, ein [[schraegbild]] zeichnet die Tiefe **schräg und verkürzt**.',
    zh: '一个[[koerper]]有三个方向：宽、高和深。纸面只有两个方向。所以一个[[ansicht]]会丢掉一个方向，而[[schraegbild]]把深度画得**倾斜并缩短**。',
    en: 'A [[koerper]] has three directions: width, height and depth. Paper has only two. So an [[ansicht]] leaves one direction out, while an [[schraegbild]] draws the depth **slanted and shortened**.'
  },
  seen: {
    de: `Zuerst stand auf der Platte ein Gebäude aus **6 Würfeln**. Der rote Pfeil zeigte nach vorn. Du hast es von vorn, von oben und von rechts angesehen. Darunter erschienen drei Zeichnungen:

<table><tr><th>Ansicht</th><th>zeigt</th><th>Quadrate</th></tr><tr><td>Vorderansicht</td><td>Breite und Höhe</td><td>5</td></tr><tr><td>Draufsicht</td><td>Breite und Tiefe</td><td>4</td></tr><tr><td>Seitenansicht</td><td>Tiefe und Höhe</td><td>4</td></tr></table>

Keine Ansicht zeigt 6 Quadrate: In jeder Blickrichtung liegen Würfel hintereinander.

Beim zweiten Gebäude aus **5 Würfeln** hast du die Draufsicht vorhergesagt: 4 Quadrate in Form eines auf den Kopf gestellten T (hinten ist oben).

Danach sahst du zum ersten Gebäude auch ein **Schrägbild**.

Dann kam die **Treppe**. Ihre Vorderansicht hat 6 Quadrate, in Stufen 3, 2 und 1 hoch. Beim Ansehen von oben und von rechts zeigt sich, dass die Treppe 2 Würfel tief ist. Beim freien Drehen erkennst du: Die hintere Reihe ist genauso gebaut wie die vordere, zusammen sind es **12 Würfel**.

Die Kamera in 3D sieht ein klein wenig perspektivisch. Genau flach sind die Zeichnungen darunter.`,
    zh: `一开始，底板上是一座由 **6 个小正方体**搭成的房子，红色箭头指向前方。你分别从前面、上面和右面看了它，下面出现了三幅图：

<table><tr><th>视图</th><th>显示</th><th>正方形个数</th></tr><tr><td>主视图</td><td>宽和高</td><td>5</td></tr><tr><td>俯视图</td><td>宽和深</td><td>4</td></tr><tr><td>右视图</td><td>深和高</td><td>4</td></tr></table>

没有一个视图显示出 6 个正方形：沿每个视线方向都有小正方体挡在一起。

第二座房子由 **5 个小正方体**搭成，你预测了它的俯视图：4 个正方形排成倒 T 形（后面画在上方）。

然后你看到了第一座房子的**斜二测图**。

接着是**台阶**。它的主视图有 6 个正方形，三级的高度是 3、2、1。从上面和右面看，会发现台阶有 2 个小正方体那么深。自由旋转后能看出：后面一排和前面一排搭得一样，一共 **12 个小正方体**。

三维画面里的相机看东西稍微带一点透视。下面的图才是完全平面的画法。`,
    en: `First there was a building of **6 cubes** on the board. The red arrow pointed to the front. You looked at it from the front, from above and from the right. Three drawings appeared below:

<table><tr><th>View</th><th>shows</th><th>squares</th></tr><tr><td>front view</td><td>width and height</td><td>5</td></tr><tr><td>top view</td><td>width and depth</td><td>4</td></tr><tr><td>side view</td><td>depth and height</td><td>4</td></tr></table>

No view shows 6 squares: in every direction of view some cubes are lined up one behind another.

For the second building of **5 cubes** you predicted the top view: 4 squares in the shape of an upside-down T (with the back at the top).

After that you also saw an **oblique drawing** of the first building.

Then came the **staircase**. Its front view has 6 squares, in steps 3, 2 and 1 high. Looking from above and from the right shows that the staircase is 2 cubes deep. Turning it freely, you can see that the back row is built just like the front row: **12 cubes** altogether.

The camera in 3D sees with a slight perspective. The drawings below are the exactly flat ones.`
  },
  why: {
    de: `Stell dir vor, jeder Punkt des Körpers wird **gerade** in Blickrichtung auf ein Blatt geschoben. Bei der Vorderansicht geht es von vorn nach hinten. Zwei Punkte, die sich **nur in der Tiefe** unterscheiden, landen an derselben Stelle. Darum sieht man die Tiefe nicht.

Daraus folgt sofort: Stellst du einen Würfel genau hinter einen anderen, ändert sich die Vorderansicht nicht. Also kann sie allein nie sagen, wie viele Würfel es sind.

Auch drei Ansichten reichen **nicht immer**. Beispiel: ein großer Würfel aus 2 · 2 · 2 = 8 kleinen. Nimmst du oben einen weg, sind es 7. Trotzdem zeigen alle drei Ansichten weiter 4 Quadrate, denn in jeder Blickrichtung liegt noch ein anderer Würfel. Dasselbe gilt für die Treppe: Die drei Zeichnungen würden auch zu 11 Würfeln passen. Sicher wirst du erst durch Drehen.

Das Schrägbild ist ein Kompromiss: Die Vorderfläche bleibt unverzerrt, und die Tiefe bekommt eine eigene, schräge Richtung. Dass man sie halb so lang zeichnet, ist eine Vereinbarung: So wirkt der Körper nicht zu tief.`,
    zh: `想象一下，立体上的每个点都沿着视线方向**笔直地**推到一张纸上。画主视图时是从前往后推。两个**只有前后位置不同**的点会落在同一处，所以看不出深度。

由此马上得到：把一个小正方体放在另一个的正后方，主视图不会改变。因此只凭主视图永远说不出一共有几个。

就算有三个视图，也**不一定**够。例如：由 2 × 2 × 2 = 8 个小正方体拼成的大正方体，从上层拿走一个，剩下 7 个。三个视图却仍然都是 4 个正方形，因为沿每个视线方向都还有另一个小正方体。台阶也是一样：那三幅图同样适用于 11 个小正方体的情况。要旋转着看才能确定。

斜二测图是一种折中：正面保持不变形，深度则用一个单独的倾斜方向来表示。深度只画一半长是一种约定：这样立体看起来不会显得太深。`,
    en: `Imagine every point of the solid being pushed **straight** along the direction of view onto a sheet. For the front view it goes from front to back. Two points that differ **only in depth** land on the same spot. That is why you cannot see depth.

It follows at once: put a cube exactly behind another one, and the front view does not change. So the front view alone can never tell how many cubes there are.

Even three views are **not always** enough. Example: a big cube made of 2 · 2 · 2 = 8 small ones. Take one away from the top layer and 7 remain. All three views still show 4 squares, because in each direction of view there is still another cube. The same goes for the staircase: the three drawings would also fit 11 cubes. Only turning it makes you sure.

The oblique drawing is a compromise: the front face stays undistorted, and depth gets its own slanted direction. Drawing it half as long is an agreed rule: this way the solid does not look too deep.`
  },
  formula: {
    intro: {
      de: 'Für das Schrägbild in dieser Stunde gilt: Breite und Höhe bleiben in wahrer Länge. Kanten nach hinten zeichnest du unter 45° und halb so lang.',
      zh: '本课的斜二测图规则是：宽和高按真实长度画；向后伸的棱按 45° 画，长度减半。',
      en: 'For the oblique drawing in this lesson: width and height keep their true length. Edges running backwards are drawn at 45° and half as long.'
    },
    eq: { de: 'gezeichnete Tiefe = wahre Tiefe : 2', zh: '画出的深度 = 实际深度 ÷ 2', en: 'drawn depth = true depth : 2' },
    read: {
      de: 'Die gezeichnete Tiefe ist die Hälfte der wahren Tiefe.',
      zh: '画出的深度是实际深度的一半。',
      en: 'The drawn depth is half of the true depth.'
    },
    symbols: [
      [{ de: 'wahre Tiefe', zh: '实际深度', en: 'true depth' }, { de: 'Länge der Kante am Körper, die nach hinten läuft, z. B. in cm', zh: '立体上向后伸的棱长，例如用 cm', en: 'length of the backward edge on the solid, e.g. in cm' }],
      [{ de: 'gezeichnete Tiefe', zh: '画出的深度', en: 'drawn depth' }, { de: 'Länge der schrägen Strecke auf dem Papier, in derselben Einheit', zh: '纸上斜线段的长度，单位相同', en: 'length of the slanted line on paper, in the same unit' }]
    ],
    example: {
      de: 'Ein Quader ist 5 cm breit, 3 cm hoch und 4 cm tief. Vorn zeichnest du ein Rechteck mit 5 cm und 3 cm. Nach hinten zeichnest du unter 45° Strecken von 4 cm : 2 = **2 cm**. Verdeckte Kanten strichelst du.',
      zh: '一个长方体宽 5 cm、高 3 cm、深 4 cm。正面画一个 5 cm × 3 cm 的长方形。向后按 45° 画 4 cm ÷ 2 = **2 cm** 的线段。看不见的棱画成虚线。',
      en: 'A cuboid is 5 cm wide, 3 cm high and 4 cm deep. At the front draw a rectangle of 5 cm by 3 cm. Backwards, at 45°, draw lines of 4 cm : 2 = **2 cm**. Draw hidden edges dashed.'
    }
  },
  mistakes: [
    {
      claim: { de: '„So viele Quadrate wie in der Ansicht, so viele Würfel.“', zh: '“视图里有几个正方形，就有几个小正方体。”', en: '"As many squares in the view, as many cubes."' },
      fix: {
        de: 'Ein Quadrat kann für mehrere Würfel stehen, die in Blickrichtung hintereinander liegen. Bei der Treppe stehen 6 Quadrate vorn für 12 Würfel.',
        zh: '一个正方形可能代表沿视线方向排在一起的好几个小正方体。台阶的主视图有 6 个正方形，实际是 12 个。',
        en: 'One square can stand for several cubes lined up along the direction of view. For the staircase, 6 squares in front stand for 12 cubes.'
      }
    },
    {
      claim: { de: '„Drei Ansichten legen jeden Körper eindeutig fest.“', zh: '“三个视图一定能唯一确定一个立体。”', en: '"Three views always pin down a solid."' },
      fix: {
        de: 'Meistens helfen sie viel, aber nicht immer. Der 2 · 2 · 2-Würfel mit 8 und mit 7 Würfeln hat dieselben drei Ansichten.',
        zh: '它们通常很有帮助，但不一定够。2 × 2 × 2 的大正方体，8 块和 7 块的三个视图完全相同。',
        en: 'They usually help a lot, but not always. The 2 · 2 · 2 cube with 8 and with 7 cubes has the same three views.'
      }
    },
    {
      claim: { de: '„Im Schrägbild sind alle Längen echt.“', zh: '“斜二测图里所有长度都是真实的。”', en: '"All lengths in an oblique drawing are true."' },
      fix: {
        de: 'Nur Strecken parallel zur Vorderseite. Kanten nach hinten sind halbiert. Auch rechte Winkel oben oder an der Seite erscheinen als 45° oder 135°.',
        zh: '只有与正面平行的线段是真实长度。向后的棱减了一半；顶面和侧面上的直角也会画成 45° 或 135°。',
        en: 'Only lengths parallel to the front face. Backward edges are halved. Right angles on the top or side also appear as 45° or 135°.'
      }
    }
  ],
  life: {
    de: `Bauzeichnungen zeigen ein Haus in mehreren Ansichten, etwa von vorn und von der Seite. Auch Werkstücke werden in der Technik so gezeichnet, damit man Maße ablesen kann. Ein Schrägbild hilft dir im Heft, dir einen Körper vorzustellen.

In der nächsten Lektion geht es um „Symmetrieebenen von Körpern“: Ebenen, die einen Körper in zwei spiegelgleiche Hälften teilen.`,
    zh: `建筑图纸用好几个视图来表示房子，比如从前面看和从侧面看。工业上的零件也这样画，方便读出尺寸。在练习本上画斜二测图，能帮你想象出立体的样子。

下一课是“立体的对称面”：把立体分成互为镜像的两半的平面。`,
    en: `Building drawings show a house in several views, for example from the front and from the side. Machine parts are drawn like this too, so that you can read off their sizes. In your exercise book an oblique drawing helps you picture a solid.

The next lesson is "Planes of symmetry of solids": planes that split a solid into two mirror-image halves.`
  },
  quiz: [
    {
      q: { de: '4 Würfel sind genau übereinander zu einem Turm gestapelt. Wie sieht die Draufsicht aus?', zh: '4 个小正方体正对着叠成一座塔。俯视图是什么样的？', en: '4 cubes are stacked exactly on top of each other to form a tower. What does the top view look like?' },
      options: [
        { de: 'ein Quadrat', zh: '一个正方形', en: 'one square' },
        { de: '4 Quadrate übereinander', zh: '上下排列的 4 个正方形', en: '4 squares one above another' },
        { de: '4 Quadrate nebeneinander', zh: '左右排列的 4 个正方形', en: '4 squares side by side' }
      ],
      answer: 0,
      explain: { de: 'Die Draufsicht lässt die Höhe weg. Alle 4 Würfel landen auf demselben Quadrat.', zh: '俯视图丢掉了高度，4 个小正方体都落在同一个正方形上。', en: 'The top view leaves out height. All 4 cubes land on the same square.' }
    },
    {
      q: { de: 'Welche Änderung lässt die Vorderansicht eines Würfelgebäudes sicher unverändert?', zh: '对一座小正方体房子做哪种改动，主视图一定不变？', en: 'Which change to a cube building certainly leaves the front view unchanged?' },
      options: [
        { de: 'einen Würfel direkt hinter einen vorhandenen stellen', zh: '在某个已有小正方体的正后方再放一个', en: 'putting a cube directly behind an existing one' },
        { de: 'einen Würfel auf den höchsten Turm setzen', zh: '在最高的塔顶上再放一个', en: 'putting a cube on top of the tallest tower' },
        { de: 'einen Würfel rechts an das ganze Gebäude anbauen', zh: '在整座房子的最右边再接一个', en: 'adding a cube to the right of the whole building' }
      ],
      answer: 0,
      explain: { de: 'Von vorn verdeckt der vordere Würfel den hinteren genau. Die anderen beiden Änderungen bringen ein neues Quadrat.', zh: '从前面看，前面那个正好挡住后面那个。另外两种改动都会多出一个正方形。', en: 'Seen from the front, the front cube hides the back one exactly. The other two changes add a new square.' }
    },
    {
      q: { de: 'Ein Quader ist 7 cm breit, 4 cm hoch und 10 cm tief. Wie lang zeichnest du im Schrägbild dieser Stunde eine Tiefenkante?', zh: '一个长方体宽 7 cm、高 4 cm、深 10 cm。按本课的斜二测画法，表示深度的棱画多长？', en: 'A cuboid is 7 cm wide, 4 cm high and 10 cm deep. In the oblique drawing of this lesson, how long do you draw a depth edge?' },
      options: [
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '3,5 cm', zh: '3.5 cm', en: '3.5 cm' },
        { de: '2 cm', zh: '2 cm', en: '2 cm' }
      ],
      answer: 0,
      explain: { de: 'Nur die Tiefe wird halbiert: 10 cm : 2 = 5 cm. Breite und Höhe bleiben 7 cm und 4 cm.', zh: '只有深度减半：10 cm ÷ 2 = 5 cm。宽和高仍是 7 cm 和 4 cm。', en: 'Only the depth is halved: 10 cm : 2 = 5 cm. Width and height stay 7 cm and 4 cm.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => 3 + 1 + 2, note: 'cubes of building P' },
    { v: 5, calc: () => 3 + 2, note: 'front view squares P; also 5 cubes of building T' },
    { v: 4, calc: () => 3 + 1, note: 'top/side view squares P, top view T' },
    { v: 12, calc: () => 2 * (3 + 2 + 1), note: 'staircase cubes' },
    { v: 8, calc: () => 2 * 2 * 2, note: '2x2x2 cube' },
    { v: 7, calc: () => 2 * 2 * 2 - 1, note: 'one removed' },
    { v: 11, calc: () => 2 * 3 + (2 + 1) + 2 * 1, note: 'fewest cubes with the staircase views' },
    { v: 2, calc: () => 4 / 2, note: 'example depth in cm' },
    { v: 5, calc: () => 10 / 2, note: 'quiz 3 depth in cm' }
  ]
});
