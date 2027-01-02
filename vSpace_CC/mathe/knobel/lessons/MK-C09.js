/* MK-C09 · Vier Punkte auf einem Kreis / 圆上的四个点 / Four points on a circle */
Lab.lesson({
  id: 'MK-C09',
  requires: [{ src: 'sims/kreisviereck3d.js', module: true }],
  sim: () => Sims.kreisviereck3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: {},
      text: {
        de: 'Um einen Ring stehen 36 Pfosten. Vier davon sind die Ecken eines Vierecks ABCD. So ein Viereck, dessen Ecken alle auf einem Kreis liegen, heißt **Sehnenviereck**.\n\nTippe eine Ecke an und dann einen Pfosten zwischen ihren Nachbarn. Beobachte die vier Winkel.',
        zh: '环上有 36 根柱子，其中四根是四边形 ABCD 的顶点。四个顶点都在同一个圆上的四边形叫做**圆内接四边形**。\n\n点一个顶点，再点它两个邻居之间的一根柱子。观察四个角。',
        en: 'Around a ring there are 36 posts. Four of them are the corners of a quadrilateral ABCD. Such a quadrilateral, whose corners all lie on one circle, is called a **cyclic quadrilateral**.\n\nTap a corner and then a post between its neighbours. Watch the four angles.'
      }
    },
    {
      type: 'predict',
      sim: { E: [0, 8, 17, 29], hide: true, locked: ['r', 'mitte', 'tap'] },
      text: {
        de: 'Was gilt für **gegenüberliegende** Winkel, also A und C oder B und D, in jedem Sehnenviereck?',
        zh: '在每个圆内接四边形中，**相对**的角（A 与 C，或 B 与 D）有什么规律？',
        en: 'What is true for **opposite** angles, so A and C or B and D, in every cyclic quadrilateral?'
      },
      options: [
        { de: 'Sie sind gleich groß.', zh: '它们相等。', en: 'They are equal.' },
        { de: 'Zusammen ergeben sie 180°.', zh: '它们之和是 180°。', en: 'Together they make 180°.' },
        { de: 'Zusammen ergeben sie 90°.', zh: '它们之和是 90°。', en: 'Together they make 90°.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { reset: true, locked: ['r'] },
      text: {
        de: 'Baue ein Sehnenviereck mit **α = 70°** bei A und **β = 100°** bei B.\n\nTipp: Verschiebst du A selbst, ändert sich α gar nicht. Warum wohl?',
        zh: '搭一个圆内接四边形，使 A 处的角 **α = 70°**，B 处的角 **β = 100°**。\n\n提示：移动 A 自己，α 一点也不变。为什么呢？',
        en: 'Build a cyclic quadrilateral with **α = 70°** at A and **β = 100°** at B.\n\nHint: if you move A itself, α does not change at all. Why, do you think?'
      },
      goal: s => s.seen.includes('k:70:100'),
      done: {
        de: 'Der Winkel bei A hängt nur vom Bogen **gegenüber** ab, dem Bogen von B über C nach D. Er ist immer halb so groß wie dieser Bogen.\n\nDamit sind auch die anderen beiden festgelegt: 110° bei C und 80° bei D.',
        zh: 'A 处的角只取决于**对面**的弧，即从 B 经 C 到 D 的弧。它总是这段弧的一半。\n\n这样另外两个角也就定了：C 处 110°，D 处 80°。',
        en: 'The angle at A depends only on the arc **opposite**, the arc from B over C to D. It is always half as large as this arc.\n\nSo the other two are fixed as well: 110° at C and 80° at D.'
      }
    },
    {
      type: 'explain',
      sim: { E: [2, 10, 19, 30], mitte: true },
      text: {
        de: '**Der Beweis in drei Zeilen.** Der Winkel bei A ist die Hälfte des Bogens B–C–D. Der Winkel bei C ist die Hälfte des Bogens D–A–B.\n\nBeide Bögen zusammen sind der **ganze Kreis**, also 360°.\n\nDaher sind beide Winkel zusammen 360° : 2 = **180°**. Dass ein Winkel auf dem Kreis halb so groß ist wie sein Bogen, sagt der Umfangswinkelsatz.',
        zh: '**三行证明。** A 处的角是弧 B–C–D 的一半。C 处的角是弧 D–A–B 的一半。\n\n两段弧合起来就是**整个圆**，即 360°。\n\n所以两个角之和是 360° ÷ 2 = **180°**。圆上的角等于所对弧的一半，这就是圆周角定理。',
        en: '**The proof in three lines.** The angle at A is half of the arc B–C–D. The angle at C is half of the arc D–A–B.\n\nBoth arcs together are the **whole circle**, so 360°.\n\nTherefore both angles together are 360° : 2 = **180°**. That an angle on the circle is half as large as its arc is the inscribed angle theorem.'
      }
    },
    {
      type: 'predict',
      sim: { r: 10, hide: true, locked: ['r', 'mitte', 'tap'] },
      text: {
        de: 'Ecke D wird nach **außen** gezogen, weg vom Kreis. A, B und C bleiben. Was passiert mit der Summe der Winkel bei B und D?',
        zh: '把顶点 D 向圆**外**拉，A、B、C 不动。B 与 D 两角之和怎样变化？',
        en: 'Corner D is pulled **outwards**, away from the circle. A, B and C stay. What happens to the sum of the angles at B and D?'
      },
      options: [
        { de: 'Sie wird kleiner als 180°.', zh: '小于 180°。', en: 'It becomes smaller than 180°.' },
        { de: 'Sie bleibt 180°.', zh: '仍是 180°。', en: 'It stays 180°.' },
        { de: 'Sie wird größer als 180°.', zh: '大于 180°。', en: 'It becomes larger than 180°.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { reset: true },
      text: {
        de: 'Prüfe beides: Schiebe D nach **außen** und nach **innen** und vergleiche die Summe B + D.',
        zh: '两种都检验一下：把 D 移到圆**外**，再移到圆**内**，比较 B + D。',
        en: 'Check both: move D **outside** and **inside** and compare the sum B + D.'
      },
      goal: s => s.seen.includes('innen') && s.seen.includes('aussen'),
      done: {
        de: 'Außen ist die Summe kleiner, innen größer als 180°. Genau **180°** gibt es nur auf dem Kreis.\n\nDamit gilt auch die **Umkehrung**: Ergeben zwei gegenüberliegende Winkel 180°, so liegen alle vier Ecken auf einem Kreis. So kann man einen Kreis nachweisen, den niemand gezeichnet hat!',
        zh: '在圆外，和小于 180°；在圆内，和大于 180°。恰好 **180°** 只出现在圆上。\n\n所以**反过来**也成立：如果一组对角之和是 180°，四个顶点就在同一个圆上。这样可以证明一个谁也没画出来的圆存在！',
        en: 'Outside the sum is smaller, inside it is larger than 180°. Exactly **180°** occurs only on the circle.\n\nSo the **converse** holds as well: if two opposite angles make 180°, all four corners lie on one circle. In this way you can prove a circle that nobody has drawn!'
      }
    },
    {
      type: 'task',
      sim: { reset: true, locked: ['r'] },
      text: {
        de: 'Baue nun ein Viereck mit **rechten Winkeln bei A und C**. Welche besondere Lage hat die Strecke BD dann? Die Radien helfen.',
        zh: '现在搭一个 **A 和 C 处都是直角**的四边形。这时线段 BD 有什么特殊位置？显示半径会有帮助。',
        en: 'Now build a quadrilateral with **right angles at A and C**. What special position does the line BD then have? The radii help.'
      },
      goal: s => s.seen.some(x => x.startsWith('k:90:')),
      done: {
        de: 'BD ist dann ein **Durchmesser**. Das ist der Satz des Thales von beiden Seiten.\n\nUmgekehrt: Hat ein Viereck zwei rechte Winkel, die sich gegenüberliegen, so liegen seine Ecken **sicher** auf einem Kreis. Dieser Trick kommt in Wettbewerben ständig vor, denn rechte Winkel gibt es überall, wo Höhen oder Lote gezeichnet sind.',
        zh: '这时 BD 是**直径**。这就是从两侧看的泰勒斯定理。\n\n反过来：如果一个四边形有两个相对的直角，它的顶点**一定**在同一个圆上。这个窍门在竞赛中经常出现，因为只要画了高或垂线，就到处都有直角。',
        en: 'BD is then a **diameter**. This is Thales’ theorem from both sides.\n\nConversely: if a quadrilateral has two right angles opposite each other, its corners **certainly** lie on a circle. This trick occurs all the time in competitions, because there are right angles wherever heights or perpendiculars are drawn.'
      }
    },
    {
      type: 'explain',
      sim: { E: [1, 10, 19, 28], mitte: true },
      text: {
        de: '**Dein Werkzeugkasten für Winkel:**\n\n1. Winkel über demselben Bogen sind **gleich**.\n2. Gegenüberliegende Winkel im Sehnenviereck ergeben **180°**.\n3. Ergeben sie 180°, **gibt es** den Kreis, auch ohne dass er in der Aufgabe steht.\n\nOft führt der Weg erst zu 3 und dann zu 1: Man findet vier Punkte auf einem Kreis und darf danach Winkel an eine andere Stelle übertragen.',
        zh: '**你的角度工具箱：**\n\n1. 同弧所对的圆周角**相等**。\n2. 圆内接四边形的对角之和是 **180°**。\n3. 如果对角之和是 180°，那么这个圆**存在**，即使题目里没有提到。\n\n常常先用第 3 条，再用第 1 条：先找到共圆的四点，然后就可以把角搬到别处。',
        en: '**Your toolbox for angles:**\n\n1. Angles over the same arc are **equal**.\n2. Opposite angles in a cyclic quadrilateral make **180°**.\n3. If they make 180°, the circle **exists**, even if it is not mentioned in the problem.\n\nOften the way leads first to 3 and then to 1: you find four points on a circle and may then carry angles over to another place.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einem Sehnenviereck ist α = 85° bei A und β = 110° bei B. Wie groß ist der Winkel bei **D**?',
            zh: '圆内接四边形中，A 处 α = 85°，B 处 β = 110°。**D** 处的角是多少？',
            en: 'In a cyclic quadrilateral α = 85° at A and β = 110° at B. How large is the angle at **D**?'
          },
          options: [{ de: '95°', zh: '95°', en: '95°' }, { de: '70°', zh: '70°', en: '70°' }, { de: '110°', zh: '110°', en: '110°' }],
          answer: 1,
          explain: { de: 'D liegt B gegenüber: 180° − 110° = 70°.', zh: 'D 与 B 相对：180° − 110° = 70°。', en: 'D is opposite B: 180° − 110° = 70°.' }
        },
        {
          q: { de: 'Welches dieser Vierecke ist **immer** ein Sehnenviereck?', zh: '下面哪种四边形**总是**内接于圆？', en: 'Which of these quadrilaterals is **always** cyclic?' },
          options: [
            { de: 'das Parallelogramm', zh: '平行四边形', en: 'the parallelogram' },
            { de: 'die Raute', zh: '菱形', en: 'the rhombus' },
            { de: 'das Rechteck', zh: '长方形', en: 'the rectangle' }
          ],
          answer: 2,
          explain: {
            de: 'Dort sind gegenüberliegende Winkel zusammen 90° + 90° = 180°.',
            zh: '长方形的对角之和是 90° + 90° = 180°。',
            en: 'There opposite angles are 90° + 90° = 180° together.'
          }
        },
        {
          q: {
            de: 'In einem spitzwinkligen Dreieck ABC werden von B und C die Höhen gezeichnet. Ihre Fußpunkte heißen E und F. Warum liegen B, C, E und F auf einem Kreis?',
            zh: '在锐角三角形 ABC 中，从 B 和 C 作高，垂足是 E 和 F。为什么 B、C、E、F 在同一个圆上？',
            en: 'In an acute triangle ABC the heights from B and C are drawn. Their feet are called E and F. Why do B, C, E and F lie on one circle?'
          },
          options: [
            { de: 'Man sieht BC von E und von F aus unter 90°.', zh: '从 E 和 F 看 BC，视角都是 90°。', en: 'BC is seen from E and from F at 90°.' },
            { de: 'Die Höhen sind gleich lang.', zh: '两条高一样长。', en: 'The heights are equally long.' },
            { de: 'E und F sind Seitenmitten.', zh: 'E 和 F 是边的中点。', en: 'E and F are midpoints of sides.' }
          ],
          answer: 0,
          explain: {
            de: 'Nach Thales liegen beide auf dem Kreis mit dem Durchmesser BC.',
            zh: '由泰勒斯定理，两点都在以 BC 为直径的圆上。',
            en: 'By Thales both lie on the circle with the diameter BC.'
          }
        },
        {
          q: {
            de: 'Ein Viereck hat reihum die Winkel 70°, 95°, 110° und 85°. Liegen seine Ecken auf einem Kreis?',
            zh: '四边形的角依次是 70°、95°、110°、85°。它的顶点在同一个圆上吗？',
            en: 'Going round, a quadrilateral has the angles 70°, 95°, 110° and 85°. Do its corners lie on one circle?'
          },
          options: [
            { de: 'nein', zh: '不在', en: 'no' },
            { de: 'ja', zh: '在', en: 'yes' },
            { de: 'Dazu muss man die Seiten kennen.', zh: '还要知道边长。', en: 'For that you need to know the sides.' }
          ],
          answer: 1,
          explain: {
            de: '70° + 110° = 180°, und die Umkehrung des Satzes genügt.',
            zh: '70° + 110° = 180°，用定理的逆命题就够了。',
            en: '70° + 110° = 180°, and the converse of the theorem is enough.'
          }
        }
      ]
    }
  ]
});
