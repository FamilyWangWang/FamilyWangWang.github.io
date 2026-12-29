/* HA-B09 · Stonehenge: 25 Tonnen ohne Rad und Kran / 巨石阵：没有车轮和起重机，怎样搬 25 吨 / Stonehenge: 25 tonnes without wheel or crane */
Lab.lesson({
  id: 'HA-B09',
  requires: [{ src: 'sims/henge3d.js', module: true }],
  sim: () => Sims.henge3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'sturz', arm: 2, locked: ['arm'] },
      text: {
        de: 'Um **2500 v. Chr.** stellten Menschen in Südengland gewaltige Steine auf: **Stonehenge**. Die großen Sarsensteine wiegen im Schnitt etwa **25 Tonnen**, so viel wie vier Elefanten. Sie kamen aus rund 25 km Entfernung.\n\nEs gab keine Kräne, keine Zugtiere mit Wagen auf Straßen und keine Schrift, die uns den Bau erklärt. Wir rechnen nach, was möglich war.',
        zh: '大约**公元前 2500 年**，人们在英格兰南部竖起了巨大的石头，这就是**巨石阵**。那些大的砂岩漂砾平均重约 **25 吨**，相当于四头大象，是从大约 25 km 外运来的。\n\n那时没有起重机，没有畜力拉车的道路，也没有文字告诉我们是怎么建的。我们来算一算，哪些办法行得通。',
        en: 'Around **2500 BC** people in southern England set up huge stones: **Stonehenge**. The large sarsen stones weigh about **25 tonnes** on average, as much as four elephants. They came from about 25 km away.\n\nThere were no cranes, no draught animals with carts on roads and no writing that explains the building to us. We work out what was possible.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zug', stein: 'sarsen', bo: 'gras', hide: true, locked: ['stein', 'bo'] },
      text: {
        de: 'Ein Stein von **25 t** liegt auf einem Schlitten im Gras. Im Modell zieht jeder Mensch mit 400 N, und die Reibung ist halb so groß wie das Gewicht. Wie viele Menschen braucht man etwa?',
        zh: '一块 **25 t** 的石头放在草地上的木橇上。模型里，每人的拉力是 400 N，摩擦力是重力的一半。大约需要多少人？',
        en: 'A stone of **25 t** lies on a sledge on grass. In the model every person pulls with 400 N, and the friction is half as large as the weight. About how many people are needed?'
      },
      options: [{ de: 'etwa 30', zh: '约 30 人', en: 'about 30' }, { de: 'etwa 300', zh: '约 300 人', en: 'about 300' }, { de: 'etwa 3000', zh: '约 3000 人', en: 'about 3000' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zug', stein: 'blau', bo: 'gras', reset: true },
      text: { de: 'Ziehe den **Sarsenstein** auf allen drei Untergründen.', zh: '在三种地面上都拉一拉**大砂岩**。', en: 'Pull the **sarsen** on all three kinds of ground.' },
      goal: s => ['gras', 'holz', 'fett'].every(b => s.seen.includes('z:sarsen:' + b)),
      done: {
        de: '313, 157, 94 Menschen: Das Gewicht bleibt gleich, nur die **Reibung** wird kleiner. Die Holzbahn verhindert außerdem, dass der Schlitten im weichen Boden einsinkt. Rollen aus Baumstämmen sieht man oft auf Bildern. Auf weichem Boden sinken sie aber leicht ein, darum halten viele Forschende Schlitten für wahrscheinlicher.',
        zh: '313、157、94 人：重量没变，变小的只是**摩擦**。木轨道还能防止木橇陷进软土。图画上常画着用圆木滚，但在软地上圆木很容易陷进去，所以许多研究者认为用木橇更有可能。',
        en: '313, 157, 94 people: the weight stays the same, only the **friction** gets smaller. The wooden track also keeps the sledge from sinking into soft ground. Rollers made of tree trunks are often seen in pictures. On soft ground, however, they sink in easily, so many researchers think sledges more likely.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'heben', wi: 0, hide: true, locked: ['wi'] },
      text: {
        de: 'Der Stein soll aufgerichtet werden. Man zieht oben am Stein, immer im rechten Winkel zu ihm. Wann ist die Kraft am größten?',
        zh: '现在要把石头立起来。绳子拉住石头的上端，始终与石头垂直。什么时候最费力？',
        en: 'The stone is to be raised. You pull at its top, always at right angles to it. When is the force greatest?'
      },
      options: [
        { de: 'ganz am Anfang, wenn er liegt', zh: '刚开始，石头平躺时', en: 'right at the start, when it is lying' },
        { de: 'auf halbem Weg, bei 45°', zh: '立到一半，45° 时', en: 'half way, at 45°' },
        { de: 'kurz bevor er steht', zh: '快要立直的时候', en: 'shortly before it stands' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'heben', wi: 0, reset: true },
      text: { de: 'Richte den Stein bis **75°** auf.', zh: '把石头一直立到 **75°**。', en: 'Raise the stone up to **75°**.' },
      goal: s => s.seen.includes('h:75'),
      done: {
        de: 'Zuerst 125 kN, bei 75° nur noch 32 kN. Je steiler der Stein, desto mehr Gewicht trägt der Boden. Die Baumeister hatten dafür einen Trick: Die Grube bekam eine **schräge Seite**. Der Stein kippte beim Hineinrutschen schon von selbst ein Stück auf, und man zog erst im leichteren Teil.',
        zh: '开始时要 125 kN，到 75° 时只要 32 kN。石头越陡，地面承担的重量越多。建造者有个窍门：坑的一边挖成**斜坡**，石头滑进坑里时自己就竖起了一截，人们只需拉后面比较轻松的一段。',
        en: 'First 125 kN, at 75° only 32 kN. The steeper the stone, the more of the weight the ground carries. The builders had a trick for this: the pit was given a **sloping side**. As the stone slid in it tipped up part of the way by itself, and people pulled only in the easier part.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'sturz', arm: 1, hide: true, locked: ['arm'] },
      text: {
        de: 'Oben auf zwei Steinen liegt ein Deckstein von **7 t**. Man hebt ihn mit einem Hebel ein Stück an und schiebt Balken darunter. Der kurze Arm ist 0,25 m lang. Was bringt es, den langen Arm von 1 m auf **2 m** zu verlängern?',
        zh: '两块立石上面横放着一块 **7 t** 的楣石。人们用杠杆把它撬起一点，再垫进木头。短臂长 0.25 m。把长臂从 1 m 加长到 **2 m**，会怎样？',
        en: 'On top of two stones lies a lintel of **7 t**. It is raised a little with a lever, and beams are pushed underneath. The short arm is 0.25 m long. What does it bring to lengthen the long arm from 1 m to **2 m**?'
      },
      options: [
        { de: 'nichts, der Stein bleibt gleich schwer', zh: '没有用，石头还是一样重', en: 'nothing, the stone is just as heavy' },
        { de: 'ein Viertel der Kraft genügt', zh: '只需四分之一的力', en: 'a quarter of the force is enough' },
        { de: 'die halbe Kraft genügt', zh: '只需一半的力', en: 'half the force is enough' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'sturz', arm: 1, reset: true },
      text: { de: 'Finde den Hebel, bei dem **6 Menschen** genügen.', zh: '找出只需要 **6 个人**的杠杆。', en: 'Find the lever with which **6 people** are enough.' },
      goal: s => s.seen.includes('s:4'),
      done: {
        de: 'Mit 4 m reichen 6 Menschen für eine Seite. Dann legt man einen Balken unter, geht auf die andere Seite und hebt dort. So wächst der Holzstapel Schicht für Schicht, und der Stein steigt mit. Man braucht dafür keine Riesen, aber viel Holz und Geduld.',
        zh: '长臂 4 m 时，6 个人就能撬起一头。垫进一根木头，再到另一头去撬。木垛就这样一层层升高，石头也跟着上去。不需要巨人，需要的是大量木材和耐心。',
        en: 'With 4 m, 6 people are enough for one side. Then a beam is laid underneath, and the other side is raised. So the stack of wood grows layer by layer, and the stone rises with it. No giants are needed for this, but much wood and patience.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'sturz', arm: 4 },
      text: {
        de: 'Die Decksteine liegen nicht einfach lose auf. Oben auf den Pfeilern sitzen **Zapfen** aus Stein, unten in den Decksteinen passende Löcher. Solche Verbindungen kennt man vom Zimmern mit Holz.\n\nDie kleineren **Blausteine** (2 bis 5 t) stammen aus Wales, über 200 km entfernt. Das zeigt ihr Gestein.\n\nZur Sommersonnenwende geht die Sonne in der Achse der Anlage auf. Wozu Stonehenge genau diente, ist trotzdem **nicht sicher bekannt**. Auch unsere Zahlen zeigen nur, dass es mit einfachen Mitteln ging, nicht, dass es genau so war.',
        zh: '楣石并不是随便搁在上面的。立石顶端凿有石头**榫头**，楣石底面有相配的榫眼，这种接法来自木工。\n\n较小的**蓝砂岩**（2～5 t）来自 200 多千米外的威尔士，岩石成分说明了这一点。\n\n夏至那天，太阳正好从巨石阵的轴线方向升起。但它到底做什么用，至今**没有定论**。我们的数字也只说明：用简单的办法做得到，并不说明当年一定就是这样做的。',
        en: 'The lintels do not simply lie loose. On top of the uprights there are **tenons** of stone, underneath in the lintels matching holes. Such joints are known from carpentry.\n\nThe smaller **bluestones** (2 to 5 t) come from Wales, more than 200 km away. Their rock shows this.\n\nAt the summer solstice the Sun rises along the axis of the monument. What exactly Stonehenge was for is **not known for certain** all the same. Our numbers too only show that it was possible with simple means, not that it was done exactly like this.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum hilft eine gefettete Holzbahn beim Ziehen?', zh: '为什么抹了油脂的木轨道拉起来省力？', en: 'Why does a greased wooden track help with hauling?' },
          options: [
            { de: 'Sie macht den Stein leichter.', zh: '它让石头变轻。', en: 'It makes the stone lighter.' },
            { de: 'Sie verkleinert die Reibung.', zh: '它减小了摩擦。', en: 'It reduces the friction.' },
            { de: 'Sie macht den Weg kürzer.', zh: '它缩短了路程。', en: 'It shortens the way.' }
          ],
          answer: 1,
          explain: { de: 'Das Gewicht bleibt gleich, die Reibungskraft sinkt.', zh: '重量不变，摩擦力变小。', en: 'The weight stays the same, the friction force drops.' }
        },
        {
          q: {
            de: 'Ein Hebel hat einen kurzen Arm von 0,5 m und einen langen von 2 m. Auf dem kurzen Arm lasten 800 N. Welche Kraft am langen Arm hält das Gleichgewicht?',
            zh: '一根杠杆，短臂 0.5 m，长臂 2 m。短臂端受力 800 N。长臂端要用多大的力才能平衡？',
            en: 'A lever has a short arm of 0.5 m and a long one of 2 m. 800 N press on the short arm. Which force on the long arm keeps the balance?'
          },
          options: [{ de: '200 N', zh: '200 N', en: '200 N' }, { de: '400 N', zh: '400 N', en: '400 N' }, { de: '1600 N', zh: '1600 N', en: '1600 N' }],
          answer: 0,
          explain: { de: '800 N · 0,5 m = 200 N · 2 m.', zh: '800 N × 0.5 m = 200 N × 2 m。', en: '800 N · 0.5 m = 200 N · 2 m.' }
        },
        {
          q: { de: 'Warum hatte die Grube für einen Stein eine schräge Seite?', zh: '竖石头的坑，为什么有一边是斜的？', en: 'Why did the pit for a stone have a sloping side?' },
          options: [
            { de: 'Damit Regenwasser ablaufen kann.', zh: '方便雨水流走。', en: 'So that rainwater can run off.' },
            { de: 'Damit der Stein tiefer steht.', zh: '让石头站得更深。', en: 'So that the stone stands deeper.' },
            {
              de: 'Damit der Stein beim Hineinrutschen schon ein Stück aufkippt.',
              zh: '让石头滑进去时自己先竖起一截。',
              en: 'So that the stone already tips up part of the way as it slides in.'
            }
          ],
          answer: 2,
          explain: { de: 'Der schwerste Teil des Aufrichtens fällt so weg.', zh: '这样就省掉了最费力的一段。', en: 'The hardest part of the raising is saved in this way.' }
        },
        {
          q: { de: 'Woher weiß man, dass die Blausteine aus Wales kommen?', zh: '怎么知道蓝砂岩来自威尔士？', en: 'How is it known that the bluestones come from Wales?' },
          options: [
            { de: 'Ihr Gestein stimmt mit Felsen dort überein.', zh: '它们的岩石与那里的山岩一致。', en: 'Their rock matches outcrops there.' },
            { de: 'Es steht in einer Inschrift.', zh: '有铭文记载。', en: 'It is written in an inscription.' },
            { de: 'Man fand dort die alten Straßen.', zh: '在那里找到了古代的道路。', en: 'The old roads were found there.' }
          ],
          answer: 0,
          explain: {
            de: 'Aus der Zeit gibt es dort keine Schrift. Minerale verraten die Herkunft.',
            zh: '那个时代当地没有文字，是矿物透露了来源。',
            en: 'There is no writing there from that time. Minerals give away the origin.'
          }
        }
      ]
    }
  ]
});
