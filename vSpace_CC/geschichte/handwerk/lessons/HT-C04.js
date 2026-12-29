/* HT-C04 · Su Songs Uhrturm: Wasser, das ein Rad anhält / 苏颂的水运仪象台：能让轮子停下的水 / Su Song’s clock tower: water that stops a wheel */
Lab.lesson({
  id: 'HT-C04',
  requires: [{ src: 'sims/wasseruhr3d.js', module: true }],
  sim: () => Sims.wasseruhr3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'takt', n: 0, fuell: 0, hide: true, locked: ['n', 'fuell'] },
      text: {
        de: 'Kaifeng, Hauptstadt der Song-Dynastie, um **1090**. Der Gelehrte **Su Song** lässt einen etwa 12 m hohen Turm bauen. Oben dreht sich ein Beobachtungsgerät mit dem Himmel mit, innen ein Himmelsglobus, und Figuren melden mit Glocken, Trommeln und Tafeln die Zeit.\n\nAlles treibt **ein** Wasserrad an. Es hat **36** Schöpfer. Doch wie dreht sich ein Wasserrad gleichmäßig?',
        zh: '开封，宋朝都城，**1090 年**前后。学者**苏颂**主持建造了一座约 12 m 高的塔。塔顶的浑仪随着天空转动，里面有浑象，还有小木人敲钟、击鼓、举牌报时。\n\n这一切都由**一个**水轮带动，轮上有 **36** 个水斗。可是，水轮怎样才能转得均匀？',
        en: 'Kaifeng, capital of the Song dynasty, around **1090**. The scholar **Su Song** has a tower about 12 m high built. At the top an observing instrument turns along with the sky, inside there is a celestial globe, and figures announce the time with bells, drums and tablets.\n\nAll of this is driven by **one** water wheel. It has **36** scoops. But how does a water wheel turn evenly?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'takt', n: 0, fuell: 75, hide: true, locked: ['n', 'fuell'] },
      text: {
        de: 'Ein Hebel sperrt das Rad. Er gibt es erst frei, wenn der Schöpfer unter dem Wasserstrahl **voll** ist. Gerade ist der Schöpfer zu drei Vierteln gefüllt. Was macht das Rad?',
        zh: '一根杠杆卡住轮子，只有当水流下的水斗**装满**时才放开。现在水斗装了四分之三。轮子在做什么？',
        en: 'A lever locks the wheel. It releases the wheel only when the scoop under the jet of water is **full**. At the moment the scoop is three quarters full. What does the wheel do?'
      },
      options: [
        { de: 'Es steht still.', zh: '停着不动。', en: 'It stands still.' },
        { de: 'Es dreht sich langsam.', zh: '慢慢转动。', en: 'It turns slowly.' },
        { de: 'Es dreht sich rückwärts.', zh: '倒着转。', en: 'It turns backwards.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'takt', n: 0, fuell: 0, reset: true },
      text: {
        de: 'Fülle den Schöpfer, bis das Rad **springt**. Stelle danach **36** gefüllte Schöpfer ein.',
        zh: '给水斗加水，直到轮子**跳动**。然后把已装满的水斗调到 **36** 个。',
        en: 'Fill the scoop until the wheel **jumps**. Then set **36** filled scoops.'
      },
      goal: s => s.seen.includes('f:100') && s.seen.includes('t:36'),
      done: {
        de: 'Jeder volle Schöpfer rückt das Rad um 10° weiter, dann sperrt der Hebel wieder. Im Modell dauert ein Schöpfer 24 s, eine ganze Drehung also **14 min 24 s**. Aus fließendem Wasser werden so gleiche Schritte. Diese **Hemmung** ist das Herz jeder mechanischen Uhr.',
        zh: '每装满一个水斗，轮子转过 10°，然后杠杆又把它卡住。模型里装满一斗要 24 秒，转一整圈就是 **14 分 24 秒**。流动的水就这样变成了一步步相等的节拍。这种**擒纵装置**是一切机械钟的心脏。',
        en: 'Every full scoop moves the wheel on by 10°, then the lever locks it again. In the model a scoop takes 24 s, so one whole turn takes **14 min 24 s**. In this way flowing water becomes equal steps. This **escapement** is the heart of every mechanical clock.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pegel', p: 100, hide: true, locked: ['p'] },
      text: {
        de: 'Das Wasser läuft aus einem Rohr am **Boden** des oberen Beckens. Niemand füllt nach, der Wasserstand **sinkt**. Was macht die Uhr?',
        zh: '水从上水箱**底部**的管子流出。没有人加水，水位**下降**。钟会怎样？',
        en: 'The water runs out of a pipe at the **bottom** of the upper tank. Nobody tops it up, the water level **falls**. What does the clock do?'
      },
      options: [
        { de: 'Sie geht schneller.', zh: '走得更快。', en: 'It runs faster.' },
        { de: 'Sie geht gleich schnell.', zh: '快慢不变。', en: 'It runs at the same speed.' },
        { de: 'Sie geht langsamer.', zh: '走得更慢。', en: 'It runs more slowly.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'pegel', p: 100, reset: true },
      text: {
        de: 'Bei welchem Wasserstand zeigt die Uhr nach einem Tag nur noch **19,2 Stunden**?',
        zh: '水位是多少时，过了一天，钟只走了 **19.2 小时**？',
        en: 'At what water level does the clock show only **19.2 hours** after one day?'
      },
      goal: s => s.seen.includes('p:64'),
      done: {
        de: 'Bei **64 %**: Das Wasser fließt dann nur noch mit 80 % der Geschwindigkeit, denn 0,8 · 0,8 = 0,64. Su Songs Turm hatte deshalb ein zweites Becken, dessen Wasserstand gleich blieb. Es wurde ständig nachgefüllt.',
        zh: '**64 %**：这时水流速度只剩 80 %，因为 0.8 × 0.8 = 0.64。所以苏颂的塔里还有第二个水箱，不断补水，让水位保持不变。',
        en: 'At **64%**: the water then flows at only 80% of the speed, for 0.8 · 0.8 = 0.64. That is why Su Song’s tower had a second tank whose water level stayed the same. It was topped up all the time.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'himmel', d: 0, hide: true, locked: ['d'] },
      text: {
        de: 'Der Turm soll auch die **Sterne** zeigen. Die Erde wandert in einem Jahr einmal um die Sonne. Du schaust 30 Tage später zur selben Uhrzeit an den Himmel. Wie stehen die Sterne?',
        zh: '这座塔还要显示**星星**。地球一年绕太阳一圈。30 天后，你在同一钟点看天空，星星的位置怎样？',
        en: 'The tower is also to show the **stars**. The Earth travels once around the Sun in a year. You look at the sky 30 days later at the same clock time. How do the stars stand?'
      },
      options: [
        { de: 'genau wie vorher', zh: '和以前完全一样', en: 'exactly as before' },
        { de: 'etwa 30° weiter', zh: '前移了大约 30°', en: 'about 30° further on' },
        { de: 'etwa 180° weiter', zh: '前移了大约 180°', en: 'about 180° further on' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'himmel', d: 0, reset: true },
      text: { de: 'Lass **30** und dann **90** Tage vergehen.', zh: '先过 **30** 天，再过 **90** 天。', en: 'Let **30** and then **90** days pass.' },
      goal: s => s.seen.includes('h:30') && s.seen.includes('h:90'),
      done: {
        de: '30° und 89°. Jeden Tag rücken die Sterne knapp ein Grad vor. Ein Himmelsglobus muss sich deshalb in einem Jahr einmal **öfter** drehen als die Sonnenuhr anzeigt: 366-mal statt 365-mal. Zahnräder im Turm mussten beides liefern.',
        zh: '30° 和 89°。星星每天前移将近一度。所以浑象一年要比太阳**多**转一圈：366 圈，而不是 365 圈。塔里的齿轮必须两样都做到。',
        en: '30° and 89°. Every day the stars move on by almost one degree. So a celestial globe must turn once **more** in a year than the Sun goes round: 366 times instead of 365. Gear wheels in the tower had to provide both.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'takt', n: 36, fuell: 0 },
      text: {
        de: 'Su Song beschrieb den Turm in einem Buch mit vielen Zeichnungen. Darum wissen wir so viel darüber. Auf Vorgänger baute er auf: Schon im 8. Jahrhundert schufen der Mönch **Yi Xing** und Liang Lingzan ein Gerät mit Wasserantrieb und Sperrwerk.\n\n**1127** eroberten die Jurchen Kaifeng und nahmen den Turm auseinander. Wieder aufbauen ließ er sich nicht: Das nötige Können war verloren.\n\nIn Europa kamen mechanische Uhren mit Gewichten um 1300 auf. Ob es eine Verbindung nach China gab, weiß man nicht. Heute stehen Nachbauten des Turms in mehreren Museen.',
        zh: '苏颂写了一本配有许多图的书来说明这座塔，所以我们今天知道得这么多。他也继承了前人：早在 8 世纪，僧人**一行**和梁令瓒就造出了由水驱动、带有控制装置的仪器。\n\n**1127 年**，女真人攻占开封，拆走了这座塔。后来再也没能重新装好：所需的技艺已经失传。\n\n欧洲在 1300 年前后出现了用重锤驱动的机械钟。它与中国有没有联系，还不清楚。如今，好几座博物馆里都有这座塔的复制品。',
        en: 'Su Song described the tower in a book with many drawings. That is why we know so much about it. He built on predecessors: as early as the 8th century the monk **Yi Xing** and Liang Lingzan made a device with water drive and a locking mechanism.\n\nIn **1127** the Jurchen conquered Kaifeng and took the tower apart. It could not be set up again: the skill needed was lost.\n\nIn Europe mechanical clocks with weights appeared around 1300. Whether there was a connection to China is not known. Today replicas of the tower stand in several museums.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Rad hat 36 Schöpfer. Um wie viel Grad dreht es sich, wenn 9 davon nacheinander voll werden?',
            zh: '一个轮子有 36 个水斗。有 9 个依次装满，轮子转过多少度？',
            en: 'A wheel has 36 scoops. By how many degrees does it turn when 9 of them become full one after another?'
          },
          options: [{ de: '90°', zh: '90°', en: '90°' }, { de: '9°', zh: '9°', en: '9°' }, { de: '36°', zh: '36°', en: '36°' }],
          answer: 0,
          explain: { de: '360° : 36 = 10° je Schöpfer.', zh: '360° ÷ 36 = 10°，每斗 10°。', en: '360° : 36 = 10° per scoop.' }
        },
        {
          q: {
            de: 'Welches Bauteil einer Pendeluhr hat dieselbe Aufgabe wie Su Songs Sperrhebel?',
            zh: '摆钟里哪个部件的作用和苏颂的杠杆一样？',
            en: 'Which part of a pendulum clock has the same job as Su Song’s locking lever?'
          },
          options: [
            { de: 'das Gewicht, das sie antreibt', zh: '驱动它的重锤', en: 'the weight that drives it' },
            { de: 'der Zeiger', zh: '指针', en: 'the hand' },
            { de: 'der Anker, der das Zahnrad immer wieder anhält', zh: '一次次卡住齿轮的擒纵叉', en: 'the anchor that keeps stopping the gear wheel' }
          ],
          answer: 2,
          explain: { de: 'Beide lassen den Antrieb nur schrittweise weiter.', zh: '两者都让驱动力只能一步一步前进。', en: 'Both let the drive go on only step by step.' }
        },
        {
          q: {
            de: 'Warum lief das Wasser aus einem Becken mit gleichbleibendem Wasserstand?',
            zh: '为什么要让水从一个水位不变的水箱流出？',
            en: 'Why did the water run out of a tank with a constant water level?'
          },
          options: [
            { de: 'damit das Wasser nicht gefriert', zh: '防止水结冰', en: 'so that the water does not freeze' },
            { de: 'damit in jeder Minute gleich viel ausfließt', zh: '让每分钟流出的水一样多', en: 'so that the same amount flows out every minute' },
            { de: 'damit das Rad leichter wird', zh: '让轮子变轻', en: 'so that the wheel gets lighter' }
          ],
          answer: 1,
          explain: { de: 'Die Ausflussgeschwindigkeit hängt vom Wasserstand ab.', zh: '流出的速度取决于水位。', en: 'The speed of the outflow depends on the water level.' }
        }
      ]
    }
  ]
});
