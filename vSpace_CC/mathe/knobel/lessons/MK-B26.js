/* MK-B26 · Die Mitten eines Vierecks / 四边形各边的中点 / The midpoints of a quadrilateral */
Lab.lesson({
  id: 'MK-B26',
  requires: [{ src: 'sims/mitten3d.js', module: true }],
  sim: () => Sims.mitten3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: {},
      text: {
        de: 'Ein Viereck ABCD aus Stäben. Auf jeder Seite ist die **Mitte** markiert, und ein Faden verbindet die vier Mitten der Reihe nach.\n\nTippe eine Ecke an und dann einen Stift auf dem Brett. So wandert die Ecke dorthin. Beobachte die goldene Figur innen.',
        zh: '一个用杆子拼成的四边形 ABCD。每条边上标出了**中点**，一根线依次连接四个中点。\n\n点一个顶点，再点板上的一颗钉子，顶点就移到那里。观察里面的金色图形。',
        en: 'A quadrilateral ABCD made of rods. On every side the **midpoint** is marked, and a thread joins the four midpoints in order.\n\nTap a corner and then a peg on the board. The corner moves there. Watch the golden figure inside.'
      }
    },
    {
      type: 'predict',
      sim: { P: [[0, 2], [6, 0], [8, 6], [1, 5]], hide: true, locked: ['h', 'diag', 'neu', 'tap'] },
      text: {
        de: 'Das Viereck außen ist ganz unregelmäßig. Was ist die Figur der vier Mitten?',
        zh: '外面的四边形很不规则。四个中点组成什么图形？',
        en: 'The quadrilateral outside is quite irregular. What is the figure of the four midpoints?'
      },
      options: [
        { de: 'auch ganz unregelmäßig', zh: '也很不规则', en: 'quite irregular too' },
        { de: 'immer ein Quadrat', zh: '总是正方形', en: 'always a square' },
        { de: 'immer ein Parallelogramm', zh: '总是平行四边形', en: 'always a parallelogram' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { diag: true, reset: true, locked: ['h'] },
      text: {
        de: 'Verschiebe die Ecken so, dass innen ein **Rechteck** entsteht. Achte auf die gestrichelten Diagonalen des äußeren Vierecks.',
        zh: '移动顶点，使里面出现**长方形**。注意外面四边形的虚线对角线。',
        en: 'Move the corners so that a **rectangle** arises inside. Watch the dashed diagonals of the outer quadrilateral.'
      },
      goal: s => s.seen.includes('i:r'),
      done: {
        de: 'Ein Rechteck entsteht genau dann, wenn die Diagonalen AC und BD **senkrecht** aufeinander stehen.\n\nDer Grund: Zwei Seiten der inneren Figur sind parallel zu AC, die anderen zwei parallel zu BD.',
        zh: '当且仅当对角线 AC 与 BD **互相垂直**时，里面是长方形。\n\n原因：内部图形有两条边平行于 AC，另两条平行于 BD。',
        en: 'A rectangle arises exactly if the diagonals AC and BD are **at right angles** to each other.\n\nThe reason: two sides of the inner figure are parallel to AC, the other two are parallel to BD.'
      }
    },
    {
      type: 'predict',
      sim: { P: [[0, 0], [8, 0], [8, 6], [0, 6]], diag: true, hide: true, locked: ['h', 'diag', 'neu', 'tap'] },
      text: {
        de: 'Außen liegt jetzt ein **Rechteck**, kein Quadrat. Seine Diagonalen sind gleich lang, aber nicht senkrecht. Was ist innen?',
        zh: '现在外面是**长方形**，不是正方形。它的对角线一样长，但不垂直。里面是什么？',
        en: 'Now there is a **rectangle** outside, not a square. Its diagonals are equally long but not at right angles. What is inside?'
      },
      options: [{ de: 'ein Rechteck', zh: '长方形', en: 'a rectangle' }, { de: 'eine Raute', zh: '菱形', en: 'a rhombus' }, { de: 'ein Quadrat', zh: '正方形', en: 'a square' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { diag: true, reset: true, locked: ['h'] },
      text: {
        de: 'Jetzt zwei Aufgaben:\n\n– Baue außen ein Viereck, das innen ein **Quadrat** ergibt.\n– Baue außen ein Viereck mit einer **Delle**, also einer Ecke, die nach innen zeigt. Bleibt innen ein Parallelogramm?',
        zh: '现在有两项任务：\n\n– 在外面搭一个四边形，使里面是**正方形**。\n– 在外面搭一个**有凹角**的四边形，即有一个顶点向里凹。里面还是平行四边形吗？',
        en: 'Now two tasks:\n\n– Build a quadrilateral outside that gives a **square** inside.\n– Build a quadrilateral with a **dent** outside, that is, with a corner pointing inwards. Does it stay a parallelogram inside?'
      },
      goal: s => s.seen.includes('i:q') && s.seen.includes('dell'),
      done: {
        de: 'Für ein Quadrat müssen die Diagonalen senkrecht **und** gleich lang sein. Das äußere Viereck muss dafür kein Quadrat sein!\n\nAuch mit Delle bleibt innen ein Parallelogramm. Seine Fläche ist immer genau die **Hälfte** der äußeren.',
        zh: '要得到正方形，对角线必须垂直**并且**一样长。外面的四边形不必是正方形！\n\n即使有凹角，里面仍是平行四边形。它的面积总是恰好为外面的**一半**。',
        en: 'For a square the diagonals have to be at right angles **and** equally long. The outer quadrilateral need not be a square for that!\n\nEven with a dent there is still a parallelogram inside. Its area is always exactly **half** of the outer one.'
      }
    },
    {
      type: 'task',
      sim: { h: 0, diag: true, reset: true },
      text: {
        de: 'Hebe Ecke **C** mit dem Regler hoch, bis ganz nach oben. Das Viereck ist dann nicht mehr eben. Drehe die Ansicht und schau dir die goldene Figur an.',
        zh: '用滑块把顶点 **C** 抬起来，直到最高。这时四边形不再在一个平面内。转动视角，看看金色图形。',
        en: 'Lift corner **C** with the slider, right to the top. The quadrilateral is then no longer flat. Turn the view and look at the golden figure.'
      },
      goal: s => s.seen.includes('h:5'),
      done: {
        de: 'Die vier Mitten liegen **immer noch in einer Ebene** und bilden ein Parallelogramm.\n\nDer Beweis benutzt nämlich nur Dreiecke: In ABC ist die Strecke zwischen den Mitten von AB und BC parallel zu AC und halb so lang. In ACD gilt dasselbe für die Mitten von CD und DA. Also sind beide Strecken parallel und gleich lang. Ein Dreieck ist auch im Raum flach.',
        zh: '四个中点**仍然在一个平面内**，并组成平行四边形。\n\n因为证明只用到三角形：在 ABC 中，AB 与 BC 中点的连线平行于 AC，长度是它的一半。在 ACD 中，CD 与 DA 的中点也一样。所以这两条线段平行且相等。三角形在空间里也是平的。',
        en: 'The four midpoints **still lie in one plane** and form a parallelogram.\n\nFor the proof uses only triangles: in ABC the line between the midpoints of AB and BC is parallel to AC and half as long. In ACD the same holds for the midpoints of CD and DA. So both lines are parallel and equally long. A triangle is flat in space too.'
      }
    },
    {
      type: 'explain',
      sim: { diag: true, P: [[1, 3], [5, 0], [8, 2], [4, 6]] },
      text: {
        de: '**Merke dir die Hilfslinie:** Die Diagonale kommt in der Aufgabe gar nicht vor. Erst wenn man sie einzeichnet, zerfällt das Viereck in zwei Dreiecke, und über Dreiecke weiß man viel.\n\nSie erklärt gleich alles: Die inneren Seiten sind parallel zu den Diagonalen und halb so lang. Darum entscheiden allein die **Diagonalen**, welche besondere Figur innen entsteht.',
        zh: '**记住这条辅助线：**题目里根本没有提到对角线。把它画出来，四边形才分成两个三角形，而关于三角形我们知道得很多。\n\n它一下子解释了一切：内部各边平行于对角线，长度是一半。所以里面出现什么特殊图形，只由**对角线**决定。',
        en: '**Remember the auxiliary line:** the diagonal does not occur in the problem at all. Only when you draw it does the quadrilateral fall into two triangles, and about triangles you know a lot.\n\nIt explains everything at once: the inner sides are parallel to the diagonals and half as long. So only the **diagonals** decide which special figure arises inside.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Diagonalen eines Vierecks sind 10 cm und 6 cm lang. Wie groß ist der **Umfang** der inneren Figur?',
            zh: '四边形的两条对角线长 10 cm 和 6 cm。内部图形的**周长**是多少？',
            en: 'The diagonals of a quadrilateral are 10 cm and 6 cm long. What is the **perimeter** of the inner figure?'
          },
          options: [{ de: '32 cm', zh: '32 cm', en: '32 cm' }, { de: '16 cm', zh: '16 cm', en: '16 cm' }, { de: '8 cm', zh: '8 cm', en: '8 cm' }],
          answer: 1,
          explain: { de: 'Die Seiten sind 5, 3, 5 und 3 cm lang, zusammen 16 cm.', zh: '各边长 5、3、5、3 cm，合计 16 cm。', en: 'The sides are 5, 3, 5 and 3 cm long, together 16 cm.' }
        },
        {
          q: {
            de: 'Außen ist eine **Raute**, die kein Quadrat ist. Was ist innen?',
            zh: '外面是**菱形**，但不是正方形。里面是什么？',
            en: 'Outside there is a **rhombus** that is not a square. What is inside?'
          },
          options: [{ de: 'ein Rechteck', zh: '长方形', en: 'a rectangle' }, { de: 'eine Raute', zh: '菱形', en: 'a rhombus' }, { de: 'ein Quadrat', zh: '正方形', en: 'a square' }],
          answer: 0,
          explain: {
            de: 'Die Diagonalen einer Raute sind senkrecht. Nur beim Quadrat sind sie auch gleich lang.',
            zh: '菱形的对角线互相垂直。只有正方形的对角线才同时相等。',
            en: 'The diagonals of a rhombus are at right angles. Only in a square are they also equally long.'
          }
        },
        {
          q: {
            de: 'Ein Garten hat die Form eines beliebigen Vierecks mit 200 m² Fläche. Zwischen den Mitten der Seiten wird ein Beet angelegt. Wie groß ist es?',
            zh: '一个花园是任意四边形，面积 200 m²。以各边中点为顶点修一个花坛。花坛多大？',
            en: 'A garden has the shape of any quadrilateral with an area of 200 m². A flower bed is laid out between the midpoints of the sides. How large is it?'
          },
          options: [
            { de: 'Das hängt von der Form ab.', zh: '取决于形状。', en: 'That depends on the shape.' },
            { de: '50 m²', zh: '50 m²', en: '50 m²' },
            { de: '100 m²', zh: '100 m²', en: '100 m²' }
          ],
          answer: 2,
          explain: { de: 'Es ist immer die Hälfte, egal welche Form der Garten hat.', zh: '不管花园是什么形状，总是一半。', en: 'It is always half, no matter what shape the garden has.' }
        },
        {
          q: {
            de: 'Innen ist ein **Quadrat**. Was folgt daraus für das äußere Viereck?',
            zh: '里面是**正方形**。由此可知外面的四边形怎样？',
            en: 'Inside there is a **square**. What follows for the outer quadrilateral?'
          },
          options: [
            { de: 'Es ist auch ein Quadrat.', zh: '它也是正方形。', en: 'It is a square too.' },
            { de: 'Alle seine Seiten sind gleich lang.', zh: '它的各边相等。', en: 'All its sides are equally long.' },
            { de: 'Seine Diagonalen sind senkrecht und gleich lang.', zh: '它的对角线垂直且相等。', en: 'Its diagonals are at right angles and equally long.' }
          ],
          answer: 2,
          explain: {
            de: 'Mehr folgt nicht. Auch ein schiefes Viereck mit solchen Diagonalen passt.',
            zh: '只能得出这些。具有这种对角线的歪斜四边形也符合。',
            en: 'Nothing more follows. A crooked quadrilateral with such diagonals fits too.'
          }
        }
      ]
    }
  ]
});
