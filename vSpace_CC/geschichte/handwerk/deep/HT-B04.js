/* HT-B04 · Wissen: Der Südweiser */
Lab.deep({
  id: 'HT-B04',
  lead: {
    de: 'Eine Richtung behalten, ohne sie zu sehen: Der Wagen schaut weder zur Sonne noch zu einem Magneten. Er merkt sich nur, wie oft er abgebogen ist.',
    zh: '看不见方向，却能记住方向：这辆车既不看太阳，也不靠磁铁，只记得自己转过多少弯。',
    en: 'Keeping a direction without seeing it: the chariot looks neither at the sun nor at a magnet. It only remembers how often it has turned.'
  },
  seen: {
    de: 'Der Abstand der Räder beträgt im Modell 2 m.\n\n<table><tr><th>Vierteldrehung mit Radius</th><th>äußeres Rad</th><th>inneres Rad</th><th>Unterschied</th></tr><tr><td>3 m</td><td>6,28 m</td><td>3,14 m</td><td>3,14 m</td></tr><tr><td>10 m</td><td>17,28 m</td><td>14,14 m</td><td>3,14 m</td></tr></table>\n\nIst ein Rad um 0,1 % zu groß, zeigt die Figur nach 1000 m um 29° falsch. Bei 1 % ist es schon nach 100 m so weit.',
    zh: '模型里两轮间距是 2 m。\n\n<table><tr><th>转四分之一圈，半径</th><th>外轮</th><th>内轮</th><th>相差</th></tr><tr><td>3 m</td><td>6.28 m</td><td>3.14 m</td><td>3.14 m</td></tr><tr><td>10 m</td><td>17.28 m</td><td>14.14 m</td><td>3.14 m</td></tr></table>\n\n一个轮子大了 0.1 %，走 1000 m 后木人偏 29°。大了 1 %，走 100 m 就偏这么多。',
    en: 'In the model the wheels are 2 m apart.\n\n<table><tr><th>quarter turn with radius</th><th>outer wheel</th><th>inner wheel</th><th>difference</th></tr><tr><td>3 m</td><td>6.28 m</td><td>3.14 m</td><td>3.14 m</td></tr><tr><td>10 m</td><td>17.28 m</td><td>14.14 m</td><td>3.14 m</td></tr></table>\n\nIf one wheel is too large by 0.1%, the figure is wrong by 29° after 1000 m. With 1% this happens after only 100 m.'
  },
  why: {
    de: '**Warum ist der Unterschied in jeder Kurve gleich?** Stell dir zwei Kreise um denselben Punkt vor, der eine 2 m weiter außen. Der äußere ist immer um das gleiche Stück länger, egal ob der innere 3 m oder 3 km Radius hat. Das ist dieselbe Überraschung wie bei einem Seil um die Erde.\n\n**Wie machen Zahnräder daraus eine Drehung?** In vielen Nachbauten sitzt zwischen den Rädern ein **Differential**. Es bildet den Unterschied zweier Drehungen. Im Auto wird das gleiche Bauteil andersherum benutzt: Dort verteilt es die Kraft des Motors auf zwei verschieden schnelle Räder.\n\n**Hatte Ma Jun ein Differential?** Das weiß niemand. Der Bericht aus dem 3. Jahrhundert beschreibt das Innere nicht. In der Schrift aus der Song-Zeit greifen Zahnräder anders ineinander: Nur beim Abbiegen wird ein Rad mit der Figur verbunden.\n\n**Warum gerade nach Süden?** In China galt der Süden als die wichtigste Richtung. Der Kaiser saß mit dem Gesicht nach Süden. Auch manche alte chinesische Karten zeigen Süden oben, andere aber Norden. Der Kompass heißt auf Chinesisch bis heute „Süd-Zeige-Nadel“.\n\n**Warum wachsen die Fehler?** Der Wagen vergleicht nie mit der wirklichen Richtung. Jeder kleine Irrtum bleibt und der nächste kommt hinzu. Schon ein Stein unter einem Rad oder ein rutschendes Rad verstellt die Figur für immer.\n\n**Wozu gab es dann den Wagen?** Vor allem, um zu beeindrucken. Er fuhr bei Umzügen des Kaisers mit, oft neben einem zweiten Wunderwerk: einem Wagen, der nach jedem **Li**, etwa einem halben Kilometer, eine Trommel schlagen ließ.\n\n**Kannten sie den Kompass?** Magnetische Löffel und Nadeln waren in China schon früh bekannt. Als sichere Hilfe für Seeleute ist die Nadel erst um 1100 beschrieben.',
    zh: '**为什么每个弯的差都一样？** 想象绕同一个点画两个圆，一个比另一个往外 2 m。无论里面那个半径是 3 m 还是 3 km，外圈总是长出同样一段。这和“给地球围绳子”那道题的惊讶是一回事。\n\n**齿轮怎样把它变成转动？** 许多复原方案在两轮之间装了**差动器**，它算出两个转动之差。汽车里用的是同样的零件，只是反过来用：把发动机的力分给两个快慢不同的车轮。\n\n**马钧用了差动器吗？** 没有人知道。3 世纪的记载没有描写内部结构。宋代的记载里，齿轮的配合方式不一样：只有转弯时，车轮才与木人相连。\n\n**为什么偏偏指南？** 在中国，南方是最重要的方向，皇帝面朝南而坐。有些中国古地图也把南放在上方，另一些则把北放在上方。直到今天，这种仪器还叫“指南针”。\n\n**误差为什么会越来越大？** 车从不和真正的方向对照。每个小错都留着，下一个又加上来。轮下一块石头，或者车轮打滑一次，就会让木人永远偏掉。\n\n**那要这种车做什么？** 主要是为了气派。它走在皇帝的仪仗队里，旁边常有另一件奇巧之物：记里鼓车，每走一**里**（约半公里）就敲一下鼓。\n\n**当时有指南针吗？** 磁勺和磁针在中国很早就有人知道。但作为航海的可靠工具，磁针要到 1100 年前后才有明确记载。',
    en: '**Why is the difference the same in every bend?** Imagine two circles around the same point, one 2 m further out. The outer one is always longer by the same piece, no matter whether the inner one has a radius of 3 m or 3 km. It is the same surprise as with a rope around the Earth.\n\n**How do gears turn this into a rotation?** In many reconstructions a **differential** sits between the wheels. It forms the difference of two rotations. In a car the same part is used the other way round: there it shares the force of the engine between two wheels of different speed.\n\n**Did Ma Jun have a differential?** Nobody knows. The report from the 3rd century does not describe the inside. In the text from the Song period the gears mesh differently: a wheel is connected with the figure only while turning.\n\n**Why south of all directions?** In China south counted as the most important direction. The emperor sat facing south. Some old Chinese maps too show south at the top, but others north. In Chinese the compass is still called "south-pointing needle" today.\n\n**Why do the errors grow?** The chariot never compares with the real direction. Every small mistake stays and the next one is added. Even a stone under a wheel or a slipping wheel puts the figure wrong for ever.\n\n**What was the chariot for then?** Above all to impress. It took part in processions of the emperor, often next to a second marvel: a carriage that had a drum beaten after every **li**, about half a kilometre.\n\n**Did they know the compass?** Magnetic spoons and needles were known early in China. As a reliable aid for sailors the needle is described only around 1100.'
  },
  formula: {
    intro: { de: 'Der Drehwinkel folgt aus dem Unterschied der Radwege:', zh: '转过的角度由两轮路程的差得出：', en: 'The angle of the turn follows from the difference of the wheel paths:' },
    eq: {
      de: 'Unterschied = Umfang eines Kreises mit Radius „Radabstand“ · Drehung in Umläufen',
      zh: '路程差 = 以轮距为半径的圆周长 × 转过的圈数',
      en: 'difference = circumference of a circle with radius "wheel distance" · turn in full turns'
    },
    read: {
      de: 'Eine ganze Drehung macht immer denselben Unterschied, eine Vierteldrehung ein Viertel davon.',
      zh: '转一整圈的路程差总是一样；转四分之一圈，就是它的四分之一。',
      en: 'A full turn always makes the same difference, a quarter turn a quarter of it.'
    },
    symbols: [
      [
        { de: 'Radabstand', zh: '轮距', en: 'wheel distance' },
        {
          de: 'von der Mitte des linken bis zur Mitte des rechten Rads, im Modell 2 m',
          zh: '从左轮中央到右轮中央的距离，模型里是 2 m',
          en: 'from the middle of the left to the middle of the right wheel, 2 m in the model'
        }
      ]
    ],
    example: {
      de: 'Radabstand 2 m. Das rechte Rad ist 1,57 m weiter gerollt als das linke. Wie weit hat sich der Wagen gedreht?\n\n1. Unterschied bei einer ganzen Drehung: 2 · 3,14 · 2 = 12,56 m\n\n2. Anteil: 1,57 : 12,56 = 0,125, also ein Achtel\n\n3. Winkel: 360° : 8 = 45° nach links',
      zh: '轮距 2 m。右轮比左轮多滚了 1.57 m。车转了多少？\n\n1. 转一整圈的路程差：2 × 3.14 × 2 = 12.56 m\n\n2. 所占比例：1.57 ÷ 12.56 = 0.125，即八分之一\n\n3. 角度：360° ÷ 8 = 45°，向左',
      en: 'Wheel distance 2 m. The right wheel has rolled 1.57 m further than the left one. How far has the chariot turned?\n\n1. Difference for a full turn: 2 · 3.14 · 2 = 12.56 m\n\n2. Share: 1.57 : 12.56 = 0.125, so one eighth\n\n3. Angle: 360° : 8 = 45° to the left'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Wagen steckte ein Kompass.“', zh: '“车里装着指南针。”', en: '"There was a compass in the chariot."' },
      fix: {
        de: 'Nach den alten Texten waren es nur Räder. Er findet Süden nicht, er merkt es sich.',
        zh: '按古书的说法，里面只有齿轮。它不会找南，只会记住南。',
        en: 'According to the old texts there were only wheels. It does not find south, it remembers it.'
      }
    },
    {
      claim: { de: '„Eine enge Kurve bringt mehr Unterschied als eine weite.“', zh: '“急弯比大弯的路程差大。”', en: '"A tight bend gives more difference than a wide one."' },
      fix: { de: 'Bei gleichem Drehwinkel ist der Unterschied genau gleich.', zh: '转过的角度相同，路程差就完全一样。', en: 'For the same angle of turn the difference is exactly the same.' }
    },
    {
      claim: { de: '„Mit guter Arbeit wäre der Wagen genau.“', zh: '“只要做工好，这车就准。”', en: '"With good work the chariot would be exact."' },
      fix: {
        de: 'Selbst 0,1 % Fehler verderben die Richtung nach einem Kilometer.',
        zh: '哪怕误差只有 0.1 %，一公里后方向也就错了。',
        en: 'Even an error of 0.1% spoils the direction after a kilometre.'
      }
    }
  ],
  life: {
    de: '**Saugroboter.** Er zählt die Umdrehungen seiner beiden Räder. Weil das allein ungenau wird, schaut er zusätzlich mit Kamera oder Laser nach Wänden.\n\n**Handy im Tunnel.** Ohne Satelliten rechnet es mit Schritten und Drehungen weiter. Nach dem Tunnel springt der blaue Punkt dann oft ein Stück.\n\n**Probier es aus.** Schließ auf einer freien Wiese die Augen und geh 30 Schritte geradeaus. Jemand passt auf. Fast alle weichen zur Seite ab.',
    zh: '**扫地机器人。** 它数两个轮子转了多少圈。光靠这个会越来越不准，所以还要用摄像头或激光看墙。\n\n**隧道里的手机。** 没有卫星信号时，它靠步数和转弯继续推算。出了隧道，蓝点常常会跳一下。\n\n**试一试。** 在空旷的草地上闭上眼睛，往前直走 30 步，请人在旁边看着。几乎所有人都会走偏。',
    en: '**Robot vacuum cleaner.** It counts the turns of its two wheels. Because that alone becomes inexact, it also looks for walls with a camera or laser.\n\n**Phone in a tunnel.** Without satellites it goes on calculating with steps and turns. After the tunnel the blue dot then often jumps a little.\n\n**Try it out.** Close your eyes on an open meadow and walk 30 steps straight on. Someone keeps watch. Almost everyone drifts to one side.'
  },
  quiz: [
    {
      q: {
        de: 'Der Radabstand wird verdoppelt. Wie ändert sich der Unterschied der Radwege bei einer Vierteldrehung?',
        zh: '轮距加倍。转四分之一圈时，两轮的路程差怎样变化？',
        en: 'The wheel distance is doubled. How does the difference of the wheel paths change for a quarter turn?'
      },
      options: [
        { de: 'Er verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Er halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Der äußere Kreis liegt doppelt so weit draußen.', zh: '外圈比内圈多出的距离加倍了。', en: 'The outer circle lies twice as far out.' }
    },
    {
      q: {
        de: 'Beide Räder sind um genau 1 % zu groß. Der Wagen fährt geradeaus. Was macht die Figur?',
        zh: '两个轮子都正好大了 1 %。车直行。木人会怎样？',
        en: 'Both wheels are too large by exactly 1%. The chariot drives straight on. What does the figure do?'
      },
      options: [
        { de: 'Sie dreht sich nach links.', zh: '向左转。', en: 'It turns left.' },
        { de: 'Sie dreht sich nach rechts.', zh: '向右转。', en: 'It turns right.' },
        { de: 'Sie zeigt weiter richtig.', zh: '仍然指得对。', en: 'It still points correctly.' }
      ],
      answer: 2,
      explain: { de: 'Es zählt nur der Unterschied, und der ist null.', zh: '只看两轮之差，而差是零。', en: 'Only the difference counts, and that is zero.' }
    },
    {
      q: {
        de: 'Der Radabstand beträgt 2 m. Der Wagen fährt einen vollen Kreis. Wie viel weiter rollt das äußere Rad?',
        zh: '轮距 2 m。车开了一整圈。外轮多滚了多少？',
        en: 'The wheel distance is 2 m. The chariot drives a full circle. How much further does the outer wheel roll?'
      },
      options: [
        { de: '2 m', zh: '2 m', en: '2 m' },
        { de: 'etwa 12,6 m', zh: '约 12.6 m', en: 'about 12.6 m' },
        { de: 'Das hängt vom Radius der Kurve ab.', zh: '取决于弯道半径。', en: 'That depends on the radius of the bend.' }
      ],
      answer: 1,
      explain: { de: '2 · 3,14 · 2 = 12,56', zh: '2 × 3.14 × 2 = 12.56', en: '2 · 3.14 · 2 = 12.56' }
    }
  ],
  ledger: [
    { v: 6.28, calc: () => 4 * Math.PI / 2, note: '' },
    { v: 3.14, calc: () => 2 * Math.PI / 2, note: '' },
    { v: 17.28, calc: () => 11 * Math.PI / 2, note: '' },
    { v: 14.14, calc: () => 9 * Math.PI / 2, note: '' },
    { v: 29, calc: () => Math.round(1000 * 0.001 / 2 * 180 / Math.PI), note: '' },
    { v: 12.56, calc: () => 2 * 3.14 * 2, note: '' },
    { v: 0.125, calc: () => 1.57 / 12.56, note: '' }
  ]
});
