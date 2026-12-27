/* Y-B03 · Gelenke / 关节 / Joints */
Lab.lesson({
  id: 'Y-B03',
  requires: [{ src: 'sims/gelenk3d.js', module: true }],
  sim: () => Sims.gelenk3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { typ: 'scharnier', a: 30, b: 0, c: 0, spur: false, reset: true, locked: ['typ', 'b', 'c', 'spur'] },
      text: {
        de: 'Knochen sind hart und biegen sich kaum. Beweglich wirst du erst durch [[gelenk]]e: die Stellen, an denen Knochen beweglich verbunden sind.\n\nNicht jedes Gelenk kann dasselbe. Hier siehst du ein **Scharniergelenk** wie am Ellenbogen. Der untere Knochen steht fest, der obere bewegt sich. Die blaue Schicht ist [[knorpel]]. Er ist glatt und federt.',
        zh: '骨头很硬，几乎不会弯。你能活动，靠的是[[gelenk]]，也就是骨头之间能动的连接处。\n\n不同的关节本领不同。这里是像肘部那样的**铰链关节**。下面的骨头固定，上面的可以动。蓝色的一层是[[knorpel]]，又光滑又有弹性。',
        en: 'Bones are hard and hardly bend. You can move only because of your [[gelenk]]s: the places where bones are connected so that they can move.\n\nNot every joint can do the same. Here you see a **hinge joint** as in the elbow. The lower bone is fixed, the upper one moves. The blue layer is [[knorpel]]. It is smooth and springy.'
      }
    },
    {
      type: 'predict',
      sim: { typ: 'scharnier', a: 0, b: 0, c: 0, spur: false, hide: true, locked: ['typ', 'a', 'b', 'c', 'spur'] },
      text: {
        de: 'Die Rolle dieses Gelenks liegt quer in einer passenden Rinne. In wie viele Richtungen lässt sich der obere Knochen kippen oder drehen?',
        zh: '这个关节的滚轴横放在正好吻合的凹槽里。上面的骨头能朝几种方向倾斜或转动？',
        en: 'The roller of this joint lies crosswise in a matching groove. In how many ways can the upper bone be tilted or turned?'
      },
      options: [
        { de: 'Nur auf eine Art: vor und zurück, wie eine Tür.', zh: '只有一种：前后，像门一样。', en: 'Only one way: to and fro, like a door.' },
        { de: 'Auf zwei Arten: vor und zurück und zur Seite.', zh: '两种：前后和左右。', en: 'Two ways: to and fro and sideways.' },
        { de: 'Auf alle drei Arten.', zh: '三种都可以。', en: 'All three ways.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { typ: 'scharnier', a: 0, b: 0, c: 0, spur: false, reset: true, locked: ['typ', 'spur'] },
      text: {
        de: 'Prüfe es: Bewege alle drei Regler und beobachte, was das Scharniergelenk mitmacht.',
        zh: '检验一下：移动三个滑块，看看铰链关节能做什么。',
        en: 'Check it: move all three sliders and watch what the hinge joint allows.'
      },
      goal: s => ['a', 'b', 'c'].every(x => s.seen.includes('scharnier:' + x)),
      done: {
        de: 'Nur eine Richtung ist frei, und auch die nur bis zum gestreckten Arm. Dort stößt ein Knochenhaken an. Darum kannst du den Unterarm nicht nach hinten klappen.',
        zh: '只有一个方向能动，而且手臂伸直时就到头了：骨头上的一个钩顶住了。所以前臂不能向后折。',
        en: 'Only one direction is free, and only until the arm is straight. There a bony hook stops it. That is why you cannot fold your forearm backwards.'
      }
    },
    {
      type: 'predict',
      sim: { typ: 'kugel', a: 0, b: 0, c: 0, spur: false, hide: true, locked: ['typ', 'a', 'b', 'c', 'spur'] },
      text: {
        de: 'Du streckst den Arm aus und malst mit der Hand einen großen Kreis in die Luft. Der Ellenbogen bleibt gestreckt. In welchem Gelenk geschieht diese Bewegung?',
        zh: '你伸直手臂，用手在空中画一个大圆，肘部始终伸直。这个动作是在哪个关节里完成的？',
        en: 'You stretch out your arm and draw a large circle in the air with your hand. The elbow stays straight. In which joint does this movement take place?'
      },
      options: [
        { de: 'im Handgelenk', zh: '腕关节', en: 'in the wrist' },
        { de: 'im Schultergelenk, einem Kugelgelenk', zh: '肩关节，它是球窝关节', en: 'in the shoulder, a ball-and-socket joint' },
        { de: 'im Ellenbogen, einem Scharniergelenk', zh: '肘关节，它是铰链关节', en: 'in the elbow, a hinge joint' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { typ: 'kugel', a: 0, b: 0, c: 0, spur: false, reset: true, locked: [] },
      text: {
        de: 'Untersuche das Kugelgelenk und das Sattelgelenk: Probiere bei beiden alle drei Regler aus.',
        zh: '研究球窝关节和鞍状关节：两种都试一试全部三个滑块。',
        en: 'Examine the ball-and-socket joint and the saddle joint: try all three sliders on both.'
      },
      goal: s => ['kugel', 'sattel'].every(g => ['a', 'b', 'c'].every(x => s.seen.includes(g + ':' + x))),
      done: {
        de: 'Das Kugelgelenk kann alles. Das Sattelgelenk kippt in zwei Richtungen, dreht sich aber nicht um sich selbst. So sitzt dein Daumen: Er kann jeder Fingerspitze gegenübertreten.',
        zh: '球窝关节什么都能做。鞍状关节能朝两个方向倾斜，但不能绕自身转动。你的拇指根部就是这样，所以拇指能碰到每个指尖。',
        en: 'The ball-and-socket joint can do everything. The saddle joint tilts in two directions but does not turn about itself. This is how your thumb is attached: it can meet every fingertip.'
      }
    },
    {
      type: 'explain',
      sim: { typ: 'kugel', a: 30, b: 20, c: 0, spur: true, locked: ['c'] },
      text: {
        de: 'Die violetten Punkte zeigen alle Orte, die die Knochenspitze erreicht. Beim Kugelgelenk ist es eine ganze Kappe, beim Sattelgelenk ein kleineres Feld, beim Scharnier nur ein Bogen.\n\nWechsle das Gelenk und vergleiche. Mehr Beweglichkeit hat einen Preis: Ein Gelenk, das viel zulässt, wird weniger vom Knochen geführt. Bänder und Muskeln müssen es halten.',
        zh: '紫色的点表示骨头末端能到达的所有位置。球窝关节是一整片球冠，鞍状关节是较小的一片，铰链关节只是一段弧线。\n\n切换关节，比较一下。灵活是有代价的：能动得多的关节，骨头本身的约束就少，要靠韧带和肌肉来稳住。',
        en: 'The violet dots show all places that the tip of the bone can reach. For the ball-and-socket joint it is a whole cap, for the saddle joint a smaller patch, for the hinge only an arc.\n\nChange the joint and compare. More freedom has a price: a joint that allows a lot is guided less by the bone. Ligaments and muscles have to hold it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Gelenk ist auch ein Kugelgelenk?', zh: '下面哪个关节也是球窝关节？', en: 'Which of these is also a ball-and-socket joint?' },
          options: [
            { de: 'das Kniegelenk', zh: '膝关节', en: 'the knee' },
            { de: 'das mittlere Fingergelenk', zh: '手指中间的关节', en: 'the middle joint of a finger' },
            { de: 'das Hüftgelenk', zh: '髋关节', en: 'the hip' }
          ],
          answer: 2,
          explain: {
            de: 'Der runde Kopf des Oberschenkelknochens sitzt in einer Pfanne im Becken. Das Bein lässt sich in alle Richtungen bewegen.',
            zh: '股骨的圆头位于骨盆的窝里，所以腿能朝各个方向动。',
            en: 'The round head of the thigh bone sits in a socket in the pelvis. The leg can be moved in all directions.'
          }
        },
        {
          q: { de: 'Was ist die Hauptaufgabe des Knorpels im Gelenk?', zh: '关节里软骨的主要作用是什么？', en: 'What is the main job of the cartilage in a joint?' },
          options: [
            { de: 'Er bewegt die Knochen.', zh: '使骨头运动。', en: 'It moves the bones.' },
            { de: 'Er lässt die Knochen glatt gleiten und dämpft Stöße.', zh: '让骨头顺滑地滑动，并缓冲撞击。', en: 'It lets the bones slide smoothly and cushions impacts.' },
            { de: 'Er leitet Signale zum Gehirn.', zh: '把信号传给大脑。', en: 'It carries signals to the brain.' }
          ],
          answer: 1,
          explain: {
            de: 'Bewegt werden Knochen von Muskeln. Knorpel hat nicht einmal Nerven.',
            zh: '使骨头运动的是肌肉。软骨里连神经都没有。',
            en: 'Bones are moved by muscles. Cartilage does not even have nerves.'
          }
        },
        {
          q: {
            de: 'Ein Roboterarm soll nur auf und zu klappen und dabei seitlich nicht wackeln. Welches Gelenk ist dafür am besten geeignet?',
            zh: '一只机械臂只需要开合，而且不能左右晃动。哪种关节最合适？',
            en: 'A robot arm should only fold open and shut and must not wobble sideways. Which joint suits best?'
          },
          options: [
            { de: 'ein Scharniergelenk', zh: '铰链关节', en: 'a hinge joint' },
            { de: 'ein Sattelgelenk', zh: '鞍状关节', en: 'a saddle joint' },
            { de: 'ein Kugelgelenk', zh: '球窝关节', en: 'a ball-and-socket joint' }
          ],
          answer: 0,
          explain: {
            de: 'Das Scharnier erlaubt genau diese eine Bewegung und sperrt alle anderen.',
            zh: '铰链只允许这一种运动，其他都挡住。',
            en: 'The hinge allows exactly this one movement and blocks all others.'
          }
        }
      ]
    }
  ]
});
