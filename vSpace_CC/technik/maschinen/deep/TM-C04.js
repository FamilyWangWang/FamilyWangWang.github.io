/* TM-C04 · Wissen: Planetengetriebe */
Lab.deep({
  id: 'TM-C04',
  lead: {
    de: 'Drei Achsen auf einer Linie, ein Dutzend Bremsen und Kupplungen: So schaltet ein Automatikgetriebe neun Gänge, ohne dass je zwei Zahnräder getrennt werden.',
    zh: '三根轴在同一条线上，再加几个制动器和离合器：自动变速箱就这样换九个挡，齿轮却从不分开。',
    en: 'Three axles on one line plus a few brakes and clutches: this is how an automatic gearbox shifts nine gears without two gears ever being separated.'
  },
  seen: {
    de: 'Sonne 24, Planeten 18, Hohlrad 60 Zähne, immer 7 Umdrehungen am Antrieb:\n\n<table><tr><th>festgehalten</th><th>Antrieb</th><th>Abtrieb</th><th>Übersetzung</th></tr><tr><td>Hohlrad</td><td>Sonne 7</td><td>Träger 2</td><td>3,5</td></tr><tr><td>Sonne</td><td>Hohlrad 7</td><td>Träger 5</td><td>1,4</td></tr><tr><td>nichts, verriegelt</td><td>7</td><td>7</td><td>1</td></tr><tr><td>Träger</td><td>Sonne 7</td><td>Hohlrad 2,8 rückwärts</td><td>2,5 rückwärts</td></tr></table>',
    zh: '太阳轮 24 齿，行星轮 18 齿，齿圈 60 齿，输入总是 7 圈：\n\n<table><tr><th>固定</th><th>输入</th><th>输出</th><th>传动比</th></tr><tr><td>齿圈</td><td>太阳轮 7</td><td>行星架 2</td><td>3.5</td></tr><tr><td>太阳轮</td><td>齿圈 7</td><td>行星架 5</td><td>1.4</td></tr><tr><td>不固定，锁在一起</td><td>7</td><td>7</td><td>1</td></tr><tr><td>行星架</td><td>太阳轮 7</td><td>齿圈反向 2.8</td><td>反向 2.5</td></tr></table>',
    en: 'Sun 24, planets 18, ring 60 teeth, always 7 turns at the input:\n\n<table><tr><th>held</th><th>input</th><th>output</th><th>ratio</th></tr><tr><td>ring</td><td>sun 7</td><td>carrier 2</td><td>3.5</td></tr><tr><td>sun</td><td>ring 7</td><td>carrier 5</td><td>1.4</td></tr><tr><td>nothing, locked</td><td>7</td><td>7</td><td>1</td></tr><tr><td>carrier</td><td>sun 7</td><td>ring 2.8 backwards</td><td>2.5 backwards</td></tr></table>'
  },
  why: {
    de: '**Warum heißen die Räder Planeten?** Sie drehen sich um sich selbst und kreisen zugleich um die Sonne, wie die Erde. Das Hohlrad ist der Rand dieses kleinen Sonnensystems.\n\n**Warum kreist der Träger langsamer als die Sonne?** Ein Planet rollt wie ein Rad zwischen zwei Bahnen. Außen steht das Hohlrad still, innen schiebt die Sonne. Seine Mitte bewegt sich mit dem halben Tempo des Sonnenrands, und sie hat auch noch einen weiteren Kreis vor sich.\n\n**Woher kommt die Zahl 3,5?** Halte in Gedanken zuerst den Träger fest: Dreht sich die Sonne 60-mal, dreht sich das Hohlrad 24-mal rückwärts. Nun drehe alles zusammen 24-mal vorwärts. Das Hohlrad steht jetzt still, der Träger hat 24 Umdrehungen gemacht, die Sonne 60 + 24 = 84. Und 84 : 24 = 3,5.\n\n**Warum spielen die Zähne der Planeten keine Rolle?** Ein Planet gibt nur weiter, was die Sonne ihm gibt: Jeder Zahn hinein ist ein Zahn hinaus. Seine Größe ist trotzdem nicht frei: Zwei Planeten und die Sonne müssen nebeneinander ins Hohlrad passen, also 24 + 2 · 18 = 60.\n\n**Warum läuft es bei festem Träger rückwärts?** Dann sind die Planeten ganz normale Zwischenräder. Zwei Räder, die außen ineinandergreifen, drehen sich entgegengesetzt. Planet und Hohlrad drehen sich dagegen gleich herum, denn das Hohlrad hat seine Zähne innen. Übrig bleibt eine Umkehr.\n\n**Was passiert, wenn man gar nichts festhält?** Dann ist die Bewegung nicht festgelegt. Treibt man die Sonne an, bewegt sich das, was sich am leichtesten bewegen lässt. Beim Auto heißt das: Leerlauf. Das [[differential_getriebe|Differential]] nutzt genau diese Freiheit.\n\n**Warum gleich drei Planeten?** Jeder überträgt nur ein Drittel der Kraft. So dürfen die Zähne kleiner sein. Außerdem heben sich die Kräfte auf die mittlere Welle auf, weil die Planeten gleichmäßig verteilt sind. Die Lager dieser Welle haben fast nichts zu tun.\n\n**Wie schaltet das Auto?** Bremsen halten ein Teil am Gehäuse fest, Kupplungen verbinden zwei Teile miteinander. Ein Öldruck, den ein Computer steuert, schließt die eine, während die andere sich löst. Deshalb bleibt der Zug beim Schalten fast ohne Unterbrechung erhalten.\n\n**Wie kommt man auf neun Gänge?** Man setzt mehrere Planetensätze hintereinander und verbindet ihre Teile geschickt. Mit vier Sätzen und sechs Schaltelementen sind neun oder zehn Vorwärtsgänge möglich.\n\n**Wer hält die Kraft am festen Teil aus?** Das Gehäuse. Kommt aus dem Getriebe mehr [[drehmoment|Drehmoment]] heraus, als hineingeht, muss der Unterschied irgendwo abgestützt werden. Beim Akkuschrauber spürst du ihn: Es ist deine Hand.\n\n**Warum nutzt man es in Windrädern?** Die Flügel drehen sich nur etwa 15-mal pro Minute, viele Generatoren brauchen 1500. Ein Planetensatz mit etwa 5 und weitere Stufen dahinter schaffen das. Der erste Satz muss ein riesiges Drehmoment aushalten, und das können drei oder mehr Planeten besser als ein einzelnes Zahnradpaar.\n\n**Wie viel geht durch Reibung verloren?** An jeder Stelle, wo Zähne aneinander abwälzen, etwa ein Prozent. Eine Stufe kommt also auf rund 97 Prozent [[wirkungsgrad|Wirkungsgrad]]. Verriegelt man das Getriebe, wälzt gar nichts mehr ab, und der Verlust ist fast null. Deshalb legt man den am häufigsten benutzten Gang gern auf 1 : 1. Das spart Kraftstoff auf langen Autobahnfahrten.\n\n**Und am Fahrrad?** In der Nabenschaltung steckt dasselbe Getriebe in der Hinterradnabe, gut vor Schmutz geschützt. Dort ist die Sonne fest auf der Achse. Treibt die Kette den Träger an, dreht sich das Hohlrad schneller: ein Berggang rückwärts gelesen.',
    zh: '**为什么叫行星轮？** 它们一边自转，一边绕着太阳轮公转，就像地球。齿圈就是这个小太阳系的边界。\n\n**行星架为什么比太阳轮慢？** 行星轮像轮子一样在两条轨道之间滚动。外面的齿圈不动，里面的太阳轮在推。它的中心以太阳轮边缘一半的速度移动，而且要走的圆还更大。\n\n**3.5 是怎么来的？** 先设想固定行星架：太阳轮转 60 圈，齿圈就反转 24 圈。再让整个机构一起正转 24 圈。这时齿圈不动了，行星架转了 24 圈，太阳轮转了 60 + 24 = 84 圈。84 : 24 = 3.5。\n\n**行星轮的齿数为什么不影响结果？** 行星轮只是把太阳轮给它的传出去：进一个齿，出一个齿。不过它的大小也不能随便选：两个行星轮加太阳轮要正好并排放进齿圈，所以 24 + 2 · 18 = 60。\n\n**固定行星架时为什么反转？** 这时行星轮就是普通的中间轮。两个外齿啮合的齿轮转向相反。而行星轮和齿圈转向相同，因为齿圈的齿在里面。结果剩下一次反向。\n\n**如果什么都不固定呢？** 那运动就不确定了。转动太阳轮，哪个部件最容易动，就动哪个。对汽车来说，这就是空挡。[[differential_getriebe|差速器]]利用的正是这种自由。\n\n**为什么用三个行星轮？** 每个只传递三分之一的力，齿就可以做得小一些。而且行星轮分布均匀，作用在中心轴上的力互相抵消，轴承几乎不受力。\n\n**汽车怎样换挡？** 制动器把某个部件固定在外壳上，离合器把两个部件连在一起。计算机控制油压，一个接合的同时另一个松开。所以换挡时动力几乎不中断。\n\n**怎样做到九个挡？** 把几组行星齿轮串起来，巧妙地连接各部件。用四组齿轮和六个换挡元件，就能有九个或十个前进挡。\n\n**固定部件上的力由谁承受？** 由外壳承受。输出的[[drehmoment|力矩]]比输入的大，差额总得有地方撑住。用电动螺丝刀时你能感觉到：撑住它的就是你的手。\n\n**为什么用在风力发电机上？** 叶片每分钟只转大约 15 圈，许多发电机需要 1500 圈。先用一组传动比约为 5 的行星齿轮，后面再加几级。第一级要承受巨大的力矩，三个或更多行星轮比一对普通齿轮更能胜任。\n\n**摩擦损失有多少？** 每一处齿面啮合大约损失百分之一，所以一级的[[wirkungsgrad|效率]]约为 97 %。把整个机构锁在一起，齿面之间不再有相对运动，损失几乎为零。因此常把最常用的挡设计成 1 : 1，长途高速行驶时更省油。\n\n**自行车上呢？** 内变速花鼓把同样的机构装在后轮花鼓里，不怕脏。太阳轮固定在轴上。链条带动行星架时，齿圈转得更快：相当于把减速挡反过来用。',
    en: '**Why are the wheels called planets?** They turn about themselves and at the same time circle around the sun, like the Earth. The ring is the edge of this little solar system.\n\n**Why does the carrier circle more slowly than the sun?** A planet rolls like a wheel between two tracks. On the outside the ring stands still, on the inside the sun pushes. Its middle moves at half the speed of the rim of the sun, and it also has a wider circle ahead of it.\n\n**Where does the number 3.5 come from?** In your mind first hold the carrier: if the sun turns 60 times, the ring turns 24 times backwards. Now turn everything together 24 times forwards. The ring now stands still, the carrier has made 24 turns, the sun 60 + 24 = 84. And 84 : 24 = 3.5.\n\n**Why do the teeth of the planets play no part?** A planet only passes on what the sun gives it: every tooth in is a tooth out. Its size is not free all the same: two planets and the sun have to fit side by side into the ring, so 24 + 2 · 18 = 60.\n\n**Why does it run backwards when the carrier is held?** Then the planets are quite ordinary idler gears. Two wheels that mesh on the outside turn in opposite directions. Planet and ring, on the other hand, turn the same way round, for the ring has its teeth on the inside. One reversal remains.\n\n**What happens if nothing is held at all?** Then the movement is not determined. If the sun is driven, whatever moves most easily moves. In a car this means: neutral. The [[differential_getriebe|differential]] uses exactly this freedom.\n\n**Why three planets?** Each passes on only a third of the force. So the teeth may be smaller. Besides, the forces on the central shaft cancel because the planets are evenly spread. The bearings have almost nothing to do.\n\n**How does the car shift?** Brakes hold a part fast to the housing, clutches join two parts together. An oil pressure controlled by a computer closes one while the other is released. That is why the pull is kept almost without interruption when shifting.\n\n**How do you get nine gears?** Several planetary sets are placed one after the other and their parts are cleverly connected. With four sets and six shifting elements nine or ten forward gears are possible.\n\n**Who withstands the force on the held part?** The housing. If more [[drehmoment|torque]] comes out of the gearbox than goes in, the difference has to be supported somewhere. With a cordless screwdriver you feel it: it is your hand.\n\n**Why is it used in wind turbines?** The blades turn only about 15 times a minute, many generators need 1500. A planetary set with about 5 and further stages behind it manage this. The first set has to withstand a huge torque, and three or more planets can do this better than a single pair of gears.\n\n**How much is lost through friction?** At every place where teeth roll on each other, about one per cent. So one stage reaches an [[wirkungsgrad|efficiency]] of roughly 97 per cent. If the gearbox is locked, nothing rolls any more, and the loss is almost zero. That is why the most frequently used gear is often set to 1 : 1. This saves fuel on long motorway journeys.\n\n**And on a bicycle?** A hub gear has the same mechanism in the hub of the rear wheel, well protected from dirt. There the sun is fixed to the axle. If the chain drives the carrier, the ring turns faster: a reduction read backwards.'
  },
  formula: {
    intro: { de: 'Wie langsam dreht sich der Träger, wenn das Hohlrad fest ist?', zh: '齿圈固定时，行星架慢多少？', en: 'How slowly does the carrier turn when the ring is held?' },
    eq: { de: 'i = 1 + z(Hohlrad) : z(Sonne)', zh: 'i = 1 + z(齿圈) : z(太阳轮)', en: 'i = 1 + z(ring) : z(sun)' },
    read: {
      de: 'Teile die Zähnezahl des Hohlrads durch die der Sonne und addiere 1. So viele Umdrehungen der Sonne braucht der Träger für eine eigene.',
      zh: '齿圈齿数除以太阳轮齿数，再加 1。行星架转一圈，太阳轮就要转这么多圈。',
      en: 'Divide the number of teeth of the ring by that of the sun and add 1. The carrier needs this many turns of the sun for one of its own.'
    },
    symbols: [
      ['i', { de: 'Übersetzung: Umdrehungen hinein pro Umdrehung heraus', zh: '传动比：输出一圈需要输入的圈数', en: 'ratio: turns in per turn out' }],
      ['z', { de: 'Zähnezahl', zh: '齿数', en: 'number of teeth' }]
    ],
    example: {
      de: 'Akkuschrauber mit zwei gleichen Stufen: Sonne 12, Hohlrad 48 Zähne. Der Motor dreht 20 000-mal pro Minute.\n\n1. Eine Stufe: 1 + 48 : 12 = 5\n\n2. Zwei Stufen hintereinander: 5 · 5 = 25\n\n3. Bohrfutter: 20 000 : 25 = 800 Umdrehungen pro Minute\n\n4. Der Motor liefert 0,3 Nm. Ohne Reibung kommen 25 · 0,3 = 7,5 Nm heraus\n\n5. Größe der Planeten: (48 − 12) : 2 = 18 Zähne',
      zh: '一把电动螺丝刀有两级同样的齿轮：太阳轮 12 齿，齿圈 48 齿。电机每分钟 20 000 转。\n\n1. 一级：1 + 48 : 12 = 5\n\n2. 两级串联：5 · 5 = 25\n\n3. 夹头：20 000 : 25 = 每分钟 800 转\n\n4. 电机提供 0.3 Nm。不计摩擦，输出 25 · 0.3 = 7.5 Nm\n\n5. 行星轮的大小：(48 − 12) : 2 = 18 齿',
      en: 'A cordless screwdriver with two equal stages: sun 12, ring 48 teeth. The motor turns 20,000 times a minute.\n\n1. One stage: 1 + 48 : 12 = 5\n\n2. Two stages one after the other: 5 · 5 = 25\n\n3. Chuck: 20,000 : 25 = 800 turns per minute\n\n4. The motor supplies 0.3 Nm. Without friction 25 · 0.3 = 7.5 Nm come out\n\n5. Size of the planets: (48 − 12) : 2 = 18 teeth'
    }
  },
  mistakes: [
    {
      claim: { de: '„Größere Planeten ergeben einen anderen Gang.“', zh: '“行星轮大一些，就是另一个挡。”', en: '"Larger planets give a different gear."' },
      fix: {
        de: 'Nur Sonne und Hohlrad bestimmen die Übersetzung. Die Planeten müssen dazwischenpassen.',
        zh: '传动比只取决于太阳轮和齿圈，行星轮只需刚好放得进去。',
        en: 'Only sun and ring determine the ratio. The planets have to fit in between.'
      }
    },
    {
      claim: { de: '„Die Übersetzung ist einfach 60 : 24 = 2,5.“', zh: '“传动比就是 60 : 24 = 2.5。”', en: '"The ratio is simply 60 : 24 = 2.5."' },
      fix: {
        de: 'Das gilt nur bei festem Träger. Kreist er mit, kommt 1 dazu: 3,5.',
        zh: '这只适用于固定行星架的情况。行星架也在转时，要再加 1：3.5。',
        en: 'This holds only when the carrier is held. If it circles along, 1 is added: 3.5.'
      }
    },
    {
      claim: { de: '„Beim Schalten rutschen Zahnräder ineinander.“', zh: '“换挡时齿轮要滑进去啮合。”', en: '"When shifting, gears slide into each other."' },
      fix: {
        de: 'So ist es bei manchen anderen Getrieben. Hier greifen alle Zähne ständig ineinander.',
        zh: '有些别的变速箱是这样。这里所有的齿始终啮合。',
        en: 'It is like that in some other gearboxes. Here all the teeth are always in mesh.'
      }
    },
    {
      claim: { de: '„Mehr Drehmoment heißt mehr Leistung.“', zh: '“力矩大就是功率大。”', en: '"More torque means more power."' },
      fix: {
        de: 'Die Drehzahl sinkt im gleichen Maß. Die Leistung bleibt gleich, abzüglich der Reibung.',
        zh: '转速按同样的比例降低，功率不变，还要减去摩擦的损失。',
        en: 'The speed falls to the same extent. The power stays the same, less the friction.'
      }
    }
  ],
  life: {
    de: '**Bleistiftspitzer mit Kurbel.** In vielen läuft ein Fräser als Planet in einem Hohlrad. Schraube ihn auf und drehe langsam.\n\n**Akkuschrauber.** Stelle vom ersten auf den zweiten Gang: Meist wird dabei ein Hohlrad freigegeben oder festgehalten.\n\n**Münzenversuch.** Halte eine Münze fest und rolle eine gleiche außen herum. Wie oft dreht sie sich um sich selbst? Zweimal, nicht einmal: Auch hier kommt die 1 vom Kreisen dazu.\n\n**Hybridauto.** Bei manchen Modellen sitzen Benzinmotor, Generator und Elektromotor an den drei Teilen eines einzigen Planetengetriebes. So mischen sie ihre Leistung ohne Gangschaltung.',
    zh: '**手摇卷笔刀。** 很多卷笔刀里，铣刀就像行星轮一样在齿圈里转。拆开慢慢摇一摇。\n\n**电动螺丝刀。** 从一挡换到二挡：通常就是放开或固定某个齿圈。\n\n**硬币实验。** 按住一枚硬币，让另一枚同样的沿着它外缘滚一圈。它自转了几圈？两圈，不是一圈：这里也因为公转多出了 1。\n\n**混合动力汽车。** 有些车型把汽油机、发电机和电动机分别接在同一套行星齿轮的三个部件上。它们就这样混合动力，不需要换挡。',
    en: '**Pencil sharpener with a crank.** In many of them a cutter runs as a planet in a ring. Unscrew it and turn slowly.\n\n**Cordless screwdriver.** Switch from first to second gear: usually a ring is released or held in doing so.\n\n**Coin experiment.** Hold one coin and roll an equal one around its outside. How often does it turn about itself? Twice, not once: here too the 1 from the circling is added.\n\n**Hybrid car.** In some models petrol engine, generator and electric motor sit on the three parts of a single planetary gear. So they mix their power without a gear change.'
  },
  quiz: [
    {
      q: {
        de: 'Sonne 30, Hohlrad 90 Zähne, das Hohlrad ist fest. Die Übersetzung von der Sonne zum Träger ist …',
        zh: '太阳轮 30 齿，齿圈 90 齿，齿圈固定。从太阳轮到行星架的传动比是……',
        en: 'Sun 30, ring 90 teeth, the ring is held. The ratio from the sun to the carrier is …'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '2', zh: '2', en: '2' }],
      answer: 1,
      explain: { de: '1 + 90 : 30 = 4', zh: '1 + 90 : 30 = 4', en: '1 + 90 : 30 = 4' }
    },
    {
      q: {
        de: 'Wie viele Zähne haben die Planeten zu Sonne 30 und Hohlrad 90?',
        zh: '太阳轮 30 齿、齿圈 90 齿，行星轮有几个齿？',
        en: 'How many teeth do the planets for sun 30 and ring 90 have?'
      },
      options: [{ de: '60', zh: '60', en: '60' }, { de: '45', zh: '45', en: '45' }, { de: '30', zh: '30', en: '30' }],
      answer: 2,
      explain: { de: '(90 − 30) : 2 = 30', zh: '(90 − 30) : 2 = 30', en: '(90 − 30) : 2 = 30' }
    },
    {
      q: { de: 'Was muss man tun, um rückwärts zu fahren?', zh: '要倒车，该怎么做？', en: 'What do you have to do to drive backwards?' },
      options: [
        { de: 'den Träger festhalten', zh: '固定行星架', en: 'hold the carrier' },
        { de: 'das Hohlrad festhalten', zh: '固定齿圈', en: 'hold the ring' },
        { de: 'alles verriegeln', zh: '全部锁在一起', en: 'lock everything together' }
      ],
      answer: 0,
      explain: { de: 'Dann kehren die Planeten die Drehrichtung um.', zh: '这时行星轮会把转向反过来。', en: 'Then the planets reverse the direction of rotation.' }
    }
  ],
  ledger: [
    { v: 3.5, calc: () => 1 + 60 / 24, note: '' },
    { v: 2.5, calc: () => 60 / 24, note: '' },
    { v: 1.4, calc: () => 1 + 24 / 60, note: '' },
    { v: 2.8, calc: () => 7 * 24 / 60, note: '' },
    { v: 84, calc: () => 60 + 24, note: '' },
    { v: 60, calc: () => 24 + 2 * 18, note: '' },
    { v: 5, calc: () => 1 + 48 / 12, note: '' },
    { v: 25, calc: () => 5 * 5, note: '' },
    { v: 800, calc: () => 20000 / 25, note: '' },
    { v: 7.5, calc: () => 25 * 0.3, note: '' },
    { v: 18, calc: () => (48 - 12) / 2, note: '' },
    { v: 4, calc: () => 1 + 90 / 30, note: '' },
    { v: 30, calc: () => (90 - 30) / 2, note: '' }
  ]
});
