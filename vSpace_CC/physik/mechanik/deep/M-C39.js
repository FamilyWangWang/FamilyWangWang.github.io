/* M-C39 · Wissen: Autos je Stunde und Stauwellen */
Lab.deep({
  id: 'M-C39',
  lead: {
    de: 'Wie viele Autos eine Spur schafft, entscheidet vor allem der Abstand, nicht das Tempo. Und ein Stau kann rückwärts wandern, obwohl alle vorwärts fahren.',
    zh: '一条车道能通过多少车，主要取决于车距，而不是速度。堵车队伍还会向后移动，尽管所有车都向前开。',
    en: 'How many cars a lane can handle is decided mainly by the gap, not the speed. And a jam can move backwards although everyone drives forwards.'
  },
  seen: {
    de: 'Autos 5 m lang, alle gleich schnell, Zahlen gerundet.\n\n<table><tr><th>Tempo</th><th>2 Sekunden Abstand</th><th>ganzer Anhalteweg als Lücke</th></tr><tr><td>30 km/h</td><td>1380 Autos je Stunde</td><td>1700</td></tr><tr><td>50 km/h</td><td>1530</td><td>1620</td></tr><tr><td>100 km/h</td><td>1650</td><td>1230</td></tr><tr><td>150 km/h</td><td>1700</td><td>970</td></tr></table>\n\nIm Stau mit 7,5 m je Auto und 1,5 s Verzögerung wandert das vordere Ende mit 18 km/h nach hinten.',
    zh: '汽车长 5 m，速度都相同，数字已取整。\n\n<table><tr><th>速度</th><th>车距 2 秒</th><th>以整个停车距离为车距</th></tr><tr><td>30 km/h</td><td>每小时 1380 辆</td><td>1700</td></tr><tr><td>50 km/h</td><td>1530</td><td>1620</td></tr><tr><td>100 km/h</td><td>1650</td><td>1230</td></tr><tr><td>150 km/h</td><td>1700</td><td>970</td></tr></table>\n\n堵车时每辆车占 7.5 m，起步依次延迟 1.5 s，前端以 18 km/h 向后移动。',
    en: 'Cars 5 m long, all equally fast, numbers rounded.\n\n<table><tr><th>speed</th><th>2 seconds of gap</th><th>whole stopping distance as gap</th></tr><tr><td>30 km/h</td><td>1380 cars per hour</td><td>1700</td></tr><tr><td>50 km/h</td><td>1530</td><td>1620</td></tr><tr><td>100 km/h</td><td>1650</td><td>1230</td></tr><tr><td>150 km/h</td><td>1700</td><td>970</td></tr></table>\n\nIn the jam with 7.5 m per car and a delay of 1.5 s the front end moves backwards at 18 km/h.'
  },
  why: {
    de: '**Warum rechnet man mit Platz je Auto?** Stell dir die Kolonne als langes Band vor, das an dir vorbeizieht. In einer Stunde zieht bei 100 km/h ein Stück von 100 km vorbei. Auf diesem Band sitzt alle paar Meter ein Auto. Du musst nur noch zählen, wie viele darauf passen: Bandlänge geteilt durch Platz je Auto.\n\n**Warum bringt schneller fahren so wenig?** Mit der Zwei-Sekunden-Regel wird das Band zwar doppelt so lang, die Abstände aber auch fast. Nur die 5 m Blech bleiben gleich. Bei 50 km/h machen sie noch ein Siebtel des Platzes aus, bei 100 km/h ein Zwölftel. Mehr als diesen kleinen Rest kann man nicht einsparen.\n\n**Warum sind 1800 die Grenze?** Betrachte statt des Platzes die Zeit. Zwischen dem Heck des einen und der Front des nächsten Autos vergehen 2 s. In 3600 s passt das höchstens 1800-mal. Die Zeit, die das Auto selbst zum Vorbeifahren braucht, kommt noch dazu. Sie wird mit dem Tempo kleiner, aber nie null.\n\n**Warum gibt es beim Anhalteweg ein bestes Tempo?** Der Platz je Auto hat drei Teile. Die Autolänge ist fest. Der Reaktionsweg wächst wie das Tempo. Der Bremsweg wächst mit dem Quadrat. In Zeit umgerechnet wird der erste Teil bei höherem Tempo kürzer, der zweite bleibt gleich, der dritte wird länger. Am besten ist es dort, wo der erste und der dritte gleich groß sind. Das ist bei 32 km/h der Fall: Der reine Bremsweg ist dann gerade 5 m, so lang wie ein Auto.\n\n**Welche Regel stimmt denn nun?** Die Zwei-Sekunden-Regel setzt voraus, dass auch der Vordermann einen Bremsweg hat. Er bleibt ja nicht plötzlich stehen wie vor einer Mauer. Dann braucht man vor allem Zeit zum Reagieren. Der ganze Anhalteweg wäre nötig, wenn vorn jederzeit etwas Stehendes auftauchen kann, etwa im Nebel. Dort soll man auf Sicht fahren: Der Anhalteweg muss kürzer sein als die Sichtweite.\n\n**Was wandert im Stau nach hinten?** Kein Auto, sondern der Zustand „fährt jetzt los“. Jedes Auto gibt ihn an das nächste weiter, mit 1,5 s Verspätung. Wie bei der La-Ola-Welle im Stadion bewegt sich das Muster, nicht die Leute mit ihm. Das hintere Ende wandert ebenfalls, wenn neue Autos dazukommen. Kommen hinten mehr an, als vorn losfahren, wächst der Stau.\n\n**Wie entsteht ein Stau aus dem Nichts?** Ein Fahrer bremst kurz. Der nächste reagiert etwas später und muss stärker bremsen, der übernächste noch stärker. Nach zehn oder zwanzig Autos steht einer. Je kleiner die Lücken, desto leichter schaukelt sich das auf. Wer genug Abstand hält, kann die Störung sanft ausgleichen, statt sie weiterzugeben.\n\n**Warum sind die Zahlen nur ein Modell?** In Wirklichkeit fahren nicht alle gleich schnell, manche wechseln die Spur, und viele halten weniger als zwei Sekunden Abstand. Deshalb misst man auf vollen Autobahnspuren auch einmal über 2000 Fahrzeuge je Stunde. Das ist kein Lob, sondern ein Risiko. Gute Lösungen nennen so einen Vergleich mit der Wirklichkeit und erklären den Unterschied.\n\n**Was bedeutet „halber Tacho“?** Viele lernen: Der Abstand in Metern soll halb so groß sein wie die Zahl auf dem Tacho. Bei 100 km/h sind das 50 m, und die fährt man in 1,8 s. Die beiden Faustregeln sagen also fast dasselbe, nur misst die eine in Metern und die andere in Sekunden.',
    zh: '**为什么要算每辆车占的长度？** 把车队想成一条从你面前移过的长带子。速度 100 km/h 时，一小时移过 100 km。带子上每隔若干米有一辆车。只要数一数能放下多少辆：带子长度除以每辆车占的长度。\n\n**为什么开得快好处这么少？** 按两秒规则，带子虽然长了一倍，车距也几乎长了一倍，只有 5 m 的车身不变。50 km/h 时，车身占所需长度的七分之一，100 km/h 时只占十二分之一。能节省的只有这么一点。\n\n**为什么界限是 1800？** 不看长度，看时间。前车车尾到后车车头之间隔 2 s。3600 s 里最多放得下 1800 次。车身自己经过的时间还要另加，它随速度减小，却永远不为零。\n\n**以停车距离为车距时，为什么有最佳速度？** 每辆车占的长度有三部分。车长固定。反应距离与速度成正比。刹车距离随速度的平方增长。换算成时间，速度越高，第一部分越短，第二部分不变，第三部分越长。第一和第三部分相等时最好。这发生在 32 km/h：那时纯刹车距离正好是 5 m，等于一辆车的长度。\n\n**到底哪条规则对？** 两秒规则的前提是前车也有刹车距离，它不会像撞墙一样突然停住。这时需要的主要是反应时间。如果前方随时可能出现静止的东西，比如在雾里，就需要整个停车距离。那时应当按能见度行驶：停车距离必须小于看得见的距离。\n\n**堵车时向后移动的是什么？** 不是车，而是“现在起步”这个状态。每辆车把它传给下一辆，延迟 1.5 s。就像体育场里的人浪，移动的是图案，人并不跟着走。如果有新车不断加入，队伍的尾端也会移动。后面来的车比前面开走的多，堵车就变长。\n\n**堵车怎么会凭空出现？** 一个司机轻轻刹了一下车。后一个反应稍晚，必须刹得更重，再后一个更重。过了十辆或二十辆，就有一辆停住了。车距越小，越容易这样逐渐放大。保持足够车距的人可以把扰动慢慢抵消，而不是传下去。\n\n**为什么这些数字只是模型？** 现实中速度并不都相同，有人换道，很多人的车距不到两秒。所以在拥挤的高速公路车道上，有时每小时会测到 2000 多辆车。这不是值得夸奖的事，而是风险。好的解答会这样与现实比较，并解释差别。\n\n**“速度表的一半”是什么意思？** 德国驾校常教：车距的米数应为速度表读数的一半。100 km/h 时就是 50 m，行驶这段路需要 1.8 s。所以两条经验规则说的几乎是同一件事，只是一个用米，一个用秒。',
    en: '**Why do we calculate with the space per car?** Imagine the line of cars as a long belt moving past you. At 100 km/h a piece of 100 km moves past in one hour. On this belt there is a car every few metres. You only have to count how many fit on it: belt length divided by space per car.\n\n**Why does driving faster bring so little?** With the two-second rule the belt becomes twice as long, but the gaps almost do too. Only the 5 m of metal stay the same. At 50 km/h they still make up a seventh of the space, at 100 km/h a twelfth. You cannot save more than this small rest.\n\n**Why is 1800 the limit?** Look at the time instead of the space. Between the rear of one car and the front of the next 2 s pass. In 3600 s this fits at most 1800 times. The time the car itself needs to pass comes on top. It gets smaller with speed, but never zero.\n\n**Why is there a best speed with the stopping distance?** The space per car has three parts. The car length is fixed. The reaction distance grows like the speed. The braking distance grows with the square. Converted into time, the first part gets shorter at higher speed, the second stays the same, the third gets longer. It is best where the first and the third are equally large. This is the case at 32 km/h: the pure braking distance is then just 5 m, as long as a car.\n\n**So which rule is right?** The two-second rule assumes that the car in front has a braking distance too. It does not stop suddenly as if at a wall. Then you mainly need time to react. The whole stopping distance would be necessary if something standing can appear ahead at any time, for example in fog. There you should drive by sight: the stopping distance must be shorter than the distance you can see.\n\n**What moves backwards in the jam?** Not a car, but the state “starting now”. Each car passes it on to the next, with a delay of 1.5 s. As with a Mexican wave in a stadium, the pattern moves, and the people do not move with it. The rear end moves as well when new cars join. If more arrive at the back than leave at the front, the jam grows.\n\n**How does a jam arise from nothing?** A driver brakes briefly. The next one reacts a little later and has to brake harder, the one after that even harder. After ten or twenty cars one is standing. The smaller the gaps, the more easily this builds up. Anyone who keeps enough distance can smooth out the disturbance instead of passing it on.\n\n**Why are the numbers only a model?** In reality not everyone drives equally fast, some change lanes, and many keep less than two seconds of distance. That is why on full motorway lanes more than 2000 vehicles per hour are sometimes measured. That is no praise but a risk. Good solutions mention such a comparison with reality and explain the difference.\n\n**What does “half the speedometer” mean?** Many learners in Germany are told: the distance in metres should be half the number on the speedometer. At 100 km/h that is 50 m, and you drive this in 1.8 s. So the two rules of thumb say almost the same, only one measures in metres and the other in seconds.'
  },
  formula: {
    intro: { de: 'Die Zahl der Autos je Stunde auf einer Spur:', zh: '一条车道每小时通过的车辆数：', en: 'The number of cars per hour on one lane:' },
    eq: 'q = v · 3600 s / (d + l)',
    read: { de: 'Strecke in einer Stunde, geteilt durch Lücke plus Autolänge.', zh: '一小时行驶的路程，除以车距与车长之和。', en: 'Distance driven in one hour, divided by gap plus car length.' },
    symbols: [
      ['v', { de: 'Tempo in m/s', zh: '速度，单位 m/s', en: 'speed in m/s' }],
      ['d', { de: 'Lücke zwischen zwei Autos in m', zh: '两车之间的距离，单位 m', en: 'gap between two cars in m' }],
      ['l', { de: 'Länge eines Autos, hier 5 m', zh: '车长，这里 5 m', en: 'length of a car, here 5 m' }]
    ],
    example: {
      de: '90 km/h sind 25 m/s, die Lücke ist 50 m: 25 · 3600 : 55 ≈ 1636 Autos je Stunde.',
      zh: '90 km/h 是 25 m/s，车距 50 m：25 × 3600 ÷ 55 ≈ 1636 辆每小时。',
      en: '90 km/h is 25 m/s, the gap is 50 m: 25 · 3600 : 55 ≈ 1636 cars per hour.'
    },
    deeper: {
      de: 'Für die Lücke „ganzer Anhalteweg“ ist d = v · 1 s + v² : 16 (in m, v in m/s). Der Kehrwert von q ist die Zeit je Auto: 5 : v + 1 + v : 16 in Sekunden. Der erste Teil fällt, der letzte steigt. Ihre Summe ist am kleinsten, wenn beide gleich sind: 5 : v = v : 16, also v² = 80 und v ≈ 8,9 m/s. Das sind etwa 32 km/h. Die Zeit je Auto ist dann rund 2,12 s, das ergibt knapp 1700 Autos je Stunde.',
      zh: '车距为整个停车距离时，d = v × 1 s + v² ÷ 16（d 的单位 m，v 的单位 m/s）。q 的倒数是每辆车所需的时间：5 ÷ v + 1 + v ÷ 16，单位秒。第一部分下降，最后一部分上升。两者相等时和最小：5 ÷ v = v ÷ 16，所以 v² = 80，v ≈ 8.9 m/s，约 32 km/h。这时每辆车约需 2.12 s，每小时将近 1700 辆。',
      en: 'For the gap “whole stopping distance” d = v · 1 s + v² : 16 (in m, v in m/s). The reciprocal of q is the time per car: 5 : v + 1 + v : 16 in seconds. The first part falls, the last one rises. Their sum is smallest when both are equal: 5 : v = v : 16, so v² = 80 and v ≈ 8.9 m/s. That is about 32 km/h. The time per car is then about 2.12 s, which gives just under 1700 cars per hour.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppeltes Tempo, doppelt so viele Autos.“', zh: '“速度加倍，车辆数加倍。”', en: '“Twice the speed, twice as many cars.”' },
      fix: {
        de: 'Das gälte nur, wenn die Lücken gleich blieben. Sicher ist das nicht.',
        zh: '只有车距不变时才成立，而那样并不安全。',
        en: 'That would hold only if the gaps stayed the same. That is not safe.'
      }
    },
    {
      claim: {
        de: '„Im Stau wandert etwas nach hinten, also fährt jemand rückwärts.“',
        zh: '“堵车时有东西往后移，说明有人在倒车。”',
        en: '“Something moves backwards in the jam, so someone is reversing.”'
      },
      fix: {
        de: 'Es wandert nur die Grenze zwischen Stehen und Fahren. Alle Autos bewegen sich vorwärts.',
        zh: '移动的只是“停”与“开”的分界。所有车都向前行驶。',
        en: 'Only the boundary between standing and driving moves. All cars move forwards.'
      }
    },
    {
      claim: { de: '„Ein Stau braucht einen Unfall oder eine Baustelle.“', zh: '“堵车一定是因为事故或施工。”', en: '“A jam needs an accident or roadworks.”' },
      fix: {
        de: 'Bei dichtem Verkehr genügt ein kurzes Bremsen, das sich von Auto zu Auto verstärkt.',
        zh: '车流密集时，一次短暂刹车就够了，它会一辆接一辆地放大。',
        en: 'In dense traffic a short braking is enough, which grows from car to car.'
      }
    }
  ],
  life: {
    de: '**Wechselnde Tempolimits:** Bei dichtem Verkehr zeigen Anzeigen über der Autobahn oft 80 oder 100 km/h. Wenn alle ähnlich schnell fahren, wird weniger gebremst, und es entstehen weniger Stauwellen.\n\n**Rolltreppe:** Auch hier zählt der Platz je Person. Stehen alle, statt auf der linken Seite Platz zum Gehen zu lassen, kommen bei Andrang mehr Menschen nach oben.\n\n**Ampel:** Bei Grün fährt deine Reihe erst los, wenn die Welle bei dir ankommt. Das zehnte Auto wartet im Modell 13,5 s.\n\n**Zum Ausprobieren:** Zähle von einer Brücke aus 5 min lang die Autos einer Spur und rechne auf eine Stunde hoch.',
    zh: '**可变限速：** 车流密集时，高速公路上方的显示牌常显示 80 或 100 km/h。大家速度相近，刹车就少，堵车波也少。\n\n**自动扶梯：** 这里同样看每个人占多少地方。拥挤时，如果大家都站着，而不是在左边留出通道，上去的人更多。\n\n**红绿灯：** 绿灯亮了，要等波传到你这里，你才能起步。在模型中，第十辆车要等 13.5 s。\n\n**动手试试：** 站在天桥上，数一条车道 5 min 内的车辆数，再推算到一小时。',
    en: '**Variable speed limits:** in dense traffic displays above the motorway often show 80 or 100 km/h. If everyone drives at a similar speed, there is less braking and fewer jam waves arise.\n\n**Escalator:** the space per person counts here too. If everyone stands instead of leaving room for walking on the left, more people get to the top when it is crowded.\n\n**Traffic light:** at green your row starts only when the wave reaches you. In the model the tenth car waits 13.5 s.\n\n**Try it out:** from a bridge, count the cars on one lane for 5 min and scale it up to one hour.'
  },
  quiz: [
    {
      q: {
        de: 'Auf einer Spur fahren alle 30 m/s, der Platz je Auto samt Lücke ist 60 m. Wie oft kommt ein Auto vorbei?',
        zh: '一条车道上所有车以 30 m/s 行驶，每辆车连同车距占 60 m。多久经过一辆？',
        en: 'On one lane all drive at 30 m/s, the space per car including the gap is 60 m. How often does a car pass?'
      },
      options: [
        { de: 'alle 0,5 s', zh: '每 0.5 s 一辆', en: 'every 0.5 s' },
        { de: 'alle 30 s', zh: '每 30 s 一辆', en: 'every 30 s' },
        { de: 'alle 2 s', zh: '每 2 s 一辆', en: 'every 2 s' }
      ],
      answer: 2,
      explain: { de: '60 m : 30 m/s = 2 s.', zh: '60 m ÷ 30 m/s = 2 s。', en: '60 m : 30 m/s = 2 s.' }
    },
    {
      q: {
        de: 'Im Modellstau (7,5 m je Auto, 1,5 s Verzögerung) stehst du 300 m hinter der Spitze. Nach welcher Zeit kannst du losfahren?',
        zh: '在模型的堵车中（每辆车 7.5 m，延迟 1.5 s），你停在队首后面 300 m。多久以后你能起步？',
        en: 'In the model jam (7.5 m per car, 1.5 s delay) you are 300 m behind the front. After what time can you start?'
      },
      options: [
        { de: 'nach 1 min', zh: '1 min 后', en: 'after 1 min' },
        { de: 'nach 20 s', zh: '20 s 后', en: 'after 20 s' },
        { de: 'nach 5 min', zh: '5 min 后', en: 'after 5 min' }
      ],
      answer: 0,
      explain: { de: '300 m : 5 m/s = 60 s.', zh: '300 m ÷ 5 m/s = 60 s。', en: '300 m : 5 m/s = 60 s.' }
    },
    {
      q: {
        de: 'Alle halten statt zwei nur noch eine Sekunde Abstand. Was kann man über die Zahl der Autos je Stunde sagen?',
        zh: '大家只保持一秒而不是两秒的车距。每小时的车辆数怎样？',
        en: 'Everyone keeps only one second of distance instead of two. What can you say about the number of cars per hour?'
      },
      options: [
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie steigt, aber auf unsichere Weise.', zh: '增加，但不安全。', en: 'It rises, but in an unsafe way.' },
        { de: 'Sie sinkt.', zh: '减少。', en: 'It falls.' }
      ],
      answer: 1,
      explain: {
        de: 'Kleinere Lücken heißt mehr Autos auf demselben Stück, aber kaum Zeit zum Reagieren.',
        zh: '车距小，同一段路上车更多，但几乎没有时间反应。',
        en: 'Smaller gaps mean more cars on the same stretch, but hardly any time to react.'
      }
    }
  ],
  ledger: [
    { v: 1380, calc: () => Math.floor(30000 / (30 / 1.8 + 5) / 10) * 10, note: '' },
    {
      v: 1530,
      calc: function anonymous(
) {
return Math.round(100 * 50 / (50 / 1.8 + 5)) * 10
},
      note: ''
    },
    {
      v: 1650,
      calc: function anonymous(
) {
return Math.round(100 * 100 / (100 / 1.8 + 5)) * 10
},
      note: ''
    },
    {
      v: 1700,
      calc: function anonymous(
) {
return Math.round(100 * 150 / (150 / 1.8 + 5)) * 10
},
      note: ''
    },
    {
      v: 1700,
      calc: function anonymous(
) {
return Math.round(100 * 30 / (30 / 3.6 + (30 / 3.6) ** 2 / 16 + 5)) * 10
},
      note: ''
    },
    {
      v: 1620,
      calc: function anonymous(
) {
return Math.round(100 * 50 / (50 / 3.6 + (50 / 3.6) ** 2 / 16 + 5)) * 10
},
      note: ''
    },
    {
      v: 1230,
      calc: function anonymous(
) {
return Math.round(100 * 100 / (100 / 3.6 + (100 / 3.6) ** 2 / 16 + 5)) * 10
},
      note: ''
    },
    {
      v: 970,
      calc: function anonymous(
) {
return Math.round(100 * 150 / (150 / 3.6 + (150 / 3.6) ** 2 / 16 + 5)) * 10
},
      note: ''
    },
    { v: 18, calc: () => 7.5 / 1.5 * 3.6, note: 'km/h' },
    { v: 1800, calc: () => 3600 / 2, note: '' },
    { v: 32, calc: () => Math.sqrt(80) * 3.6, note: 'km/h' },
    { v: 1636, calc: () => 25 * 3600 / 55, note: '' },
    { v: 8.9, calc: () => Math.sqrt(80), note: 'm/s' },
    { v: 1.8, calc: () => 50 / (100 / 3.6), note: 's' },
    { v: 2.12, calc: () => 1 + 2 * 5 / Math.sqrt(80), note: 's' },
    { v: 13.5, calc: () => 9 * 1.5, note: 's' },
    { v: 60, calc: () => 300 / 5, note: 's' }
  ]
});
