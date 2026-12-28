/* J-B13 · Das Spinnennetz: stärker als Stahl? / 蛛网：比钢还强？ / The spider web: stronger than steel? */
Lab.lesson({
  id: 'J-B13',
  requires: [{ src: 'sims/netz3d.js', module: true }],
  sim: () => Sims.netz3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', schritt: 1, reset: true, locked: ['schritt'] },
      text: {
        de: 'Eine **Kreuzspinne** baut ihr Radnetz in etwa einer Stunde, im Dunkeln und ohne es je gelernt zu haben. Sie verbraucht dabei rund **20 m** Faden, der weniger als ein Tausendstel Gramm wiegt.\n\nDen Anfang macht der Wind: Er trägt einen Faden zum nächsten Zweig.',
        zh: '一只**十字园蛛**大约一小时就能织好圆网，在黑暗中，而且从来没学过。它要用掉约 **20 m** 丝，重量却不到千分之一克。\n\n开头靠风：风把一根丝带到旁边的树枝上。',
        en: 'A **garden spider** builds its orb web in about an hour, in the dark and without ever having learnt it. It uses about **20 m** of thread, which weighs less than a thousandth of a gram.\n\nThe wind makes the start: it carries a thread to the next twig.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', schritt: 1, reset: true },
      text: {
        de: 'Baue das Netz in **allen sechs Schritten**. Welcher Teil entsteht zuletzt?',
        zh: '按**全部六个步骤**织网。最后完成的是哪一部分？',
        en: 'Build the web in **all six steps**. Which part is made last?'
      },
      goal: s => [1, 2, 3, 4, 5, 6].every(i => s.seen.includes('s:' + i)),
      done: {
        de: 'Die **Fangspirale**. Davor zieht die Spinne eine weite Hilfsspirale als Baugerüst. Beim Rückweg nach innen frisst sie das Gerüst wieder auf. So geht kein Eiweiß verloren.',
        zh: '是**捕捉螺旋线**。在它之前，蜘蛛先拉一条稀疏的辅助螺旋线当脚手架。往里走回来时，再把脚手架吃掉，这样蛋白质一点也不浪费。',
        en: 'The **catching spiral**. Before it the spider draws a wide auxiliary spiral as scaffolding. On the way back inwards it eats the scaffolding up again. In this way no protein is lost.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kleb', faden: 'speiche', hide: true, locked: ['faden'] },
      text: {
        de: 'Eine Fliege bleibt im Netz kleben, die Spinne läuft aber mühelos darüber. Sie tritt dabei vor allem auf die **Speichen**. Welche Fäden sind wohl klebrig?',
        zh: '苍蝇粘在网上，蜘蛛却轻松地在上面走，而且主要踩在**辐条**上。哪些丝是粘的？',
        en: 'A fly sticks to the web, but the spider walks over it with ease. It steps mainly on the **spokes**. Which threads are probably sticky?'
      },
      options: [
        { de: 'nur die Fangspirale', zh: '只有捕捉螺旋线', en: 'only the catching spiral' },
        { de: 'nur die Speichen', zh: '只有辐条', en: 'only the spokes' },
        { de: 'alle Fäden', zh: '所有的丝', en: 'all the threads' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kleb', faden: 'speiche', reset: true },
      text: { de: 'Teste **beide Fadenarten** mit einem Papierstreifen.', zh: '用纸条测试**两种丝**。', en: 'Test **both kinds of thread** with a strip of paper.' },
      goal: s => s.seen.includes('k:speiche') && s.seen.includes('k:spirale'),
      done: {
        de: 'Die Speichen sind trocken und straff. Die Fangspirale trägt Tausende winziger **Klebetröpfchen** und ist sehr dehnbar. Muss die Spinne doch einmal darauftreten, helfen ihr feine Haare und ein öliger Überzug an den Füßen.',
        zh: '辐条又干又紧。捕捉螺旋线上有成千上万个微小的**胶滴**，而且弹性很好。万一蜘蛛踩到它，脚上的细毛和油性涂层会帮忙。',
        en: 'The spokes are dry and taut. The catching spiral carries thousands of tiny **drops of glue** and is very stretchy. If the spider has to step on it after all, fine hairs and an oily coating on its feet help.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kraft', stoff: 'seide', tier: 'biene', hide: true, locked: ['stoff', 'tier'] },
      text: {
        de: 'Eine Biene fliegt in ein Netz. Daneben hängt ein zweites Netz aus **Stahldraht**, genauso dünn. Stahl lässt sich kaum dehnen, Spinnenseide um fast ein Drittel. Welches Netz fängt die Biene auf?',
        zh: '一只蜜蜂飞进蛛网。旁边挂着另一张同样细的**钢丝**网。钢丝几乎不能拉长，蛛丝却能拉长将近三分之一。哪张网能接住蜜蜂？',
        en: 'A bee flies into a web. Next to it hangs a second web of **steel wire**, just as thin. Steel can hardly be stretched, spider silk by almost a third. Which web stops the bee?'
      },
      options: [
        { de: 'nur das aus Stahl', zh: '只有钢丝网', en: 'only the steel one' },
        { de: 'nur das aus Seide', zh: '只有蛛丝网', en: 'only the silk one' },
        { de: 'keines von beiden', zh: '两张都不行', en: 'neither of them' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kraft', stoff: 'seide', tier: 'fliege', reset: true },
      text: {
        de: 'Lass die **Biene** in beide Netze fliegen. Findest du ein Insekt, das auch die **Seide** zerreißt?',
        zh: '让**蜜蜂**分别飞进两张网。你能找到一种连**蛛丝**也能撞破的昆虫吗？',
        en: 'Let the **bee** fly into both webs. Can you find an insect that tears even the **silk**?'
      },
      goal: s => s.seen.includes('f:seide:biene') && s.seen.includes('f:stahl:biene') && s.seen.includes('f:seide:hummel'),
      done: {
        de: 'Die Seide gibt nach und bremst die Biene auf einem langen Weg ab, wie ein Fangnetz im Zirkus. Der Stahl hält zwar ähnlich viel **Kraft** aus, schluckt aber 25-mal weniger **Energie**. Die Hummel ist zu schwer und zu schnell.',
        zh: '蛛丝会退让，让蜜蜂在较长的距离上慢慢停下来，就像马戏团的安全网。钢丝能承受的**力**差不多，但能吸收的**能量**只有它的 1/25。熊蜂又重又快，网撑不住。',
        en: 'The silk gives way and slows the bee down over a long distance, like a safety net in a circus. The steel withstands a similar **force** but absorbs 25 times less **energy**. The bumblebee is too heavy and too fast.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kraft', stoff: 'seide', tier: 'biene', locked: ['stoff', 'tier'] },
      text: {
        de: 'Das Netz ist auch ein **Sinnesorgan**. Die Spinne sitzt in der Mitte oder hält einen Signalfaden. Am Zittern der Speichen erkennt sie, wo etwas hängt und ob es sich lohnt.\n\nForscher versuchen, Spinnenseide künstlich herzustellen: für Operationsfäden, leichte Seile und Schutzwesten.',
        zh: '蛛网也是一种**感觉器官**。蜘蛛坐在中央，或者抓着一根信号线。凭辐条的抖动，它就知道猎物在哪里、值不值得去。\n\n研究人员正在尝试人工制造蛛丝，用来做手术缝线、轻便的绳索和防护背心。',
        en: 'The web is also a **sense organ**. The spider sits in the middle or holds a signal thread. From the trembling of the spokes it can tell where something is hanging and whether it is worth it.\n\nResearchers are trying to make spider silk artificially: for surgical threads, light ropes and protective vests.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum frisst die Spinne ihre alten Fäden auf?', zh: '蜘蛛为什么把旧的丝吃掉？', en: 'Why does the spider eat up its old threads?' },
          options: [
            { de: 'Weil sie giftig sind.', zh: '因为丝有毒。', en: 'Because they are poisonous.' },
            { de: 'Um das wertvolle Eiweiß wiederzuverwenden.', zh: '为了重新利用宝贵的蛋白质。', en: 'To use the valuable protein again.' },
            { de: 'Damit die Fliegen sie nicht sehen.', zh: '免得苍蝇看见。', en: 'So that the flies do not see them.' }
          ],
          answer: 1,
          explain: { de: 'Aus altem Faden wird schnell neuer.', zh: '旧丝很快变成新丝。', en: 'Old thread quickly becomes new thread.' }
        },
        {
          q: {
            de: 'Ein Kletterseil soll einen Sturz sanft abfangen. Welche Eigenschaft braucht es?',
            zh: '登山绳要能温和地接住坠落的人。它需要什么特性？',
            en: 'A climbing rope should stop a fall gently. Which property does it need?'
          },
          options: [
            { de: 'Es muss glatt sein.', zh: '必须光滑。', en: 'It must be smooth.' },
            { de: 'Es darf sich gar nicht dehnen.', zh: '完全不能拉长。', en: 'It must not stretch at all.' },
            { de: 'Es muss sich ein Stück dehnen.', zh: '必须能拉长一些。', en: 'It must stretch a little.' }
          ],
          answer: 2,
          explain: { de: 'Ein längerer Bremsweg macht die Kraft kleiner.', zh: '制动的距离越长，力就越小。', en: 'A longer braking distance makes the force smaller.' }
        },
        {
          q: {
            de: 'Woran merkt die Spinne in der Netzmitte, wo Beute hängt?',
            zh: '蜘蛛在网中央，怎么知道猎物挂在哪里？',
            en: 'How does the spider in the middle of the web notice where prey is hanging?'
          },
          options: [
            { de: 'am Zittern der Speichen', zh: '靠辐条的抖动', en: 'by the trembling of the spokes' },
            { de: 'am Geruch', zh: '靠气味', en: 'by the smell' },
            { de: 'am Geräusch der Flügel', zh: '靠翅膀的声音', en: 'by the sound of the wings' }
          ],
          answer: 0,
          explain: { de: 'Die Speichen führen von überall direkt zu ihr.', zh: '辐条从各处直通到它那里。', en: 'The spokes lead straight to it from everywhere.' }
        }
      ]
    }
  ]
});
