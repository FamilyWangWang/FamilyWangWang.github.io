/* TM-C10 · Das Schaltgetriebe: Warum kracht es nicht? / 手动变速箱：换挡为什么不打齿？ / The manual gearbox: why does it not crunch? */
Lab.lesson({
  id: 'TM-C10',
  requires: [{ src: 'sims/schalt3d.js', module: true }],
  sim: () => Sims.schalt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gang', gang: 0, reset: true, locked: ['gang'] },
      text: {
        de: 'Ein Motor ist nur in einem bestimmten Drehzahlbereich kräftig. Ein Auto aber soll am Berg anfahren und auf der Autobahn rasen. Dazwischen vermittelt das **Getriebe**.\n\nOben dreht der Motor die eine Welle, unten geht es zu den Rädern. Für jeden Gang gibt es ein **Zahnradpaar**.',
        zh: '发动机只在一定转速范围内有劲。可汽车既要在坡上起步，又要在高速公路上飞驰。**变速箱**就在中间协调。\n\n上面的轴由发动机带动，下面的轴通向车轮。每个挡位有一**对齿轮**。',
        en: 'An engine is strong only within a certain range of speeds. But a car is to start on a hill and race on the motorway. The **gearbox** mediates between them.\n\nAt the top the engine turns one shaft, at the bottom it goes to the wheels. For every gear there is a **pair of gear wheels**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gang', gang: 1, hide: true, locked: ['gang'] },
      text: {
        de: 'Der Motor läuft immer mit 3000 Umdrehungen pro Minute und gleich viel Drehmoment. In welchem Gang ziehen die Räder am **stärksten**?',
        zh: '发动机始终以每分钟 3000 转、同样的扭矩运转。哪个挡位车轮的牵引力**最大**？',
        en: 'The engine always runs at 3000 revolutions a minute and with the same torque. In which gear do the wheels pull **most strongly**?'
      },
      options: [
        { de: 'im 1. Gang', zh: '1 挡', en: 'in 1st gear' },
        { de: 'im 5. Gang', zh: '5 挡', en: 'in 5th gear' },
        { de: 'in allen gleich', zh: '都一样', en: 'the same in all' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'gang', gang: 0, reset: true },
      text: {
        de: 'Schalte durch die Gänge und vergleiche den **1.**, den **3.** und den **5.** Gang.',
        zh: '逐个换挡，比较 **1** 挡、**3** 挡和 **5** 挡。',
        en: 'Change through the gears and compare **1st**, **3rd** and **5th**.'
      },
      goal: s => [1, 3, 5].every(g => s.seen.includes('g:' + g)),
      done: {
        de: 'Im 1. Gang treibt ein kleines Rad ein großes: langsam, aber mit 514 N·m kräftig. Im 5. ist es umgekehrt: schnell, aber nur 116 N·m. Drehzahl mal Drehmoment bleibt gleich, denn das ist die Leistung.',
        zh: '1 挡是小齿轮带大齿轮：慢，但有 514 N·m，很有劲。5 挡相反：快，但只有 116 N·m。转速乘扭矩不变，因为那就是功率。',
        en: 'In 1st gear a small wheel drives a large one: slow but strong with 514 N·m. In 5th it is the other way round: fast but only 116 N·m. Speed times torque stays the same, because that is the power.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gang', gang: 0 },
      text: {
        de: 'Hast du es bemerkt? Die Zahnräder werden beim Schalten **gar nicht verschoben**. Alle Paare greifen immer ineinander und drehen sich. Aber die unteren Räder sitzen lose auf ihrer Welle.\n\nErst eine **Muffe**, die sich mit der Welle dreht, verbindet eines davon fest mit ihr. Der Schalthebel schiebt nur diese Muffe.',
        zh: '发现了吗？换挡时，齿轮**根本没有移动**。所有的齿轮对一直啮合着、转动着，只是下面的齿轮松松地套在轴上。\n\n有一个和轴一起转的**接合套**，由它把其中一个齿轮和轴连牢。换挡杆推动的只是这个套。',
        en: 'Did you notice? The gear wheels are **not moved at all** when changing gear. All the pairs are always in mesh and turning. But the lower wheels sit loosely on their shaft.\n\nOnly a **sleeve** that turns with the shaft connects one of them firmly to it. The gear lever moves only this sleeve.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'synchron', sync: false, hide: true, locked: ['sync', 'ab'] },
      text: {
        de: 'Du schaltest vom 2. in den 3. Gang. Die Muffe dreht sich mit 1430 pro Minute, das Zahnrad des 3. Gangs mit 2170. Was passiert, wenn man die Zähne der Muffe **einfach hineinschiebt**?',
        zh: '你从 2 挡换到 3 挡。接合套每分钟 1430 转，3 挡齿轮 2170 转。如果**直接**把接合套的齿推进去，会怎样？',
        en: 'You change from 2nd to 3rd gear. The sleeve turns at 1430 a minute, the wheel of 3rd gear at 2170. What happens if you **simply push** the teeth of the sleeve in?'
      },
      options: [
        { de: 'Sie gleiten leise ineinander.', zh: '安静地滑进去。', en: 'They slide into each other quietly.' },
        { de: 'Die Zähne schlagen laut aufeinander.', zh: '齿互相撞击，发出巨响。', en: 'The teeth hit each other loudly.' },
        { de: 'Das Auto rollt rückwärts.', zh: '汽车往后滑。', en: 'The car rolls backwards.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'synchron', sync: false, reset: true },
      text: {
        de: 'Schalte einmal **ohne** und einmal **mit** Synchronring.',
        zh: '**不装**和**装上**同步环，各换一次挡。',
        en: 'Change gear once **without** and once **with** the synchroniser ring.'
      },
      goal: s => s.seen.includes('s:0') && s.seen.includes('s:1'),
      done: {
        de: 'Der Ring aus Messing reibt an einem Kegel des Zahnrads und bremst es, bis beide **gleich schnell** sind. Vorher lässt er die Muffe gar nicht durch. Damit das klappt, muss das Zahnrad frei sein: Dafür trittst du die **Kupplung**, die den Motor abtrennt.',
        zh: '黄铜环在齿轮的锥面上摩擦，让它减速，直到两者**一样快**。在此之前，它根本不让接合套通过。要做到这一点，齿轮必须是自由的：所以要踩**离合器**，把发动机断开。',
        en: 'The brass ring rubs on a cone of the gear wheel and brakes it until both are **equally fast**. Before that it does not let the sleeve through at all. For this to work the gear wheel has to be free: that is why you press the **clutch**, which separates the engine.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'rueck', zwischen: false, reset: true },
      text: {
        de: 'Fehlt noch der **Rückwärtsgang**. Der Motor dreht immer in dieselbe Richtung. Schiebe ein **drittes Rad** dazwischen.',
        zh: '还差**倒挡**。发动机总是朝同一方向转。在中间加上**第三个齿轮**。',
        en: 'Still missing is the **reverse gear**. The engine always turns in the same direction. Put a **third wheel** in between.'
      },
      goal: s => s.seen.includes('z:0') && s.seen.includes('z:1'),
      done: {
        de: 'Zwei Räder, die ineinandergreifen, drehen sich gegeneinander. Mit einem dritten dreht sich das letzte wieder wie das erste, und das Auto fährt rückwärts. Dieses Zwischenrad wird meist wirklich verschoben, oft ohne Synchronring: Darum kracht der Rückwärtsgang, wenn das Auto noch rollt.',
        zh: '两个啮合的齿轮转向相反。加上第三个，最后一个又和第一个同向，汽车就倒退。这个中间轮通常真的要移动，而且常常没有同步环：所以车还在滚动时挂倒挡，会咔咔响。',
        en: 'Two wheels in mesh turn against each other. With a third one the last turns like the first again, and the car goes backwards. This idler is usually really moved, often without a synchroniser ring: that is why reverse gear crunches if the car is still rolling.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Das Rad auf der Motorwelle hat 20 Zähne, das andere 60. Der Motor macht 3000 Umdrehungen pro Minute. Wie schnell dreht das andere?',
            zh: '发动机轴上的齿轮有 20 个齿，另一个有 60 个。发动机每分钟 3000 转，另一个每分钟多少转？',
            en: 'The wheel on the engine shaft has 20 teeth, the other 60. The engine makes 3000 revolutions a minute. How fast does the other turn?'
          },
          options: [{ de: '9000', zh: '9000', en: '9000' }, { de: '3000', zh: '3000', en: '3000' }, { de: '1000', zh: '1000', en: '1000' }],
          answer: 2,
          explain: { de: '3000 · 20 : 60 = 1000', zh: '3000 · 20 : 60 = 1000', en: '3000 · 20 : 60 = 1000' }
        },
        {
          q: { de: 'Was bewegt der Schalthebel bei den Vorwärtsgängen?', zh: '挂前进挡时，换挡杆移动的是什么？', en: 'What does the gear lever move in the forward gears?' },
          options: [
            { de: 'eine Muffe neben den Zahnrädern', zh: '齿轮旁边的接合套', en: 'a sleeve beside the gear wheels' },
            { de: 'die Zahnräder', zh: '齿轮', en: 'the gear wheels' },
            { de: 'den Motor', zh: '发动机', en: 'the engine' }
          ],
          answer: 0,
          explain: { de: 'Die Zahnräder bleiben an ihrem Platz und immer im Eingriff.', zh: '齿轮留在原处，始终啮合。', en: 'The gear wheels stay in place and always in mesh.' }
        },
        {
          q: {
            de: 'Zwischen Antrieb und Abtrieb sitzen zwei Zwischenräder hintereinander, zusammen sind es vier Räder. Wie dreht der Abtrieb?',
            zh: '主动轮和从动轮之间有两个中间轮，一共四个齿轮。从动轮怎样转？',
            en: 'Between input and output there are two idlers one after the other, four wheels altogether. How does the output turn?'
          },
          options: [
            { de: 'wie der Antrieb', zh: '和主动轮同向', en: 'like the input' },
            { de: 'gegen den Antrieb', zh: '和主动轮反向', en: 'against the input' },
            { de: 'gar nicht', zh: '不转', en: 'not at all' }
          ],
          answer: 1,
          explain: {
            de: 'Jeder Eingriff kehrt die Richtung um: dreimal umkehren heißt gegenläufig.',
            zh: '每啮合一次，方向反一次：反三次就是反向。',
            en: 'Every mesh reverses the direction: reversing three times means opposite.'
          }
        }
      ]
    }
  ]
});
