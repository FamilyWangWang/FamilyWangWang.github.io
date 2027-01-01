/* TM-B09 · Wissen: Speichen und Freilauf */
Lab.deep({
  id: 'TM-B09',
  lead: {
    de: 'Ein Fahrradrad hält, weil alle Speichen schon im Stand kräftig ziehen. Die Last nimmt unten nur etwas von diesem Zug weg. Im Hinterrad sorgt eine Ratsche dafür, dass du rollen kannst, ohne zu treten.',
    zh: '自行车轮之所以结实，是因为所有辐条在没有负重时就已经用力拉着。重量只是让下面的拉力减少一点。后轮里的棘轮让你不蹬也能滑行。',
    en: 'A bicycle wheel holds because all its spokes already pull strongly at rest. The load only takes away some of this pull at the bottom. In the rear wheel a ratchet lets you roll without pedalling.'
  },
  seen: {
    de: 'Modellrad mit 32 Speichen. Die vier untersten teilen sich die Last.\n\n<table><tr><th>Spannung</th><th>Last</th><th>unterste Speichen</th></tr><tr><td>1000 N</td><td>400 N</td><td>900 N</td></tr><tr><td>1000 N</td><td>800 N</td><td>800 N</td></tr><tr><td>200 N</td><td>1200 N</td><td>schlaff</td></tr><tr><td>400 N</td><td>1200 N</td><td>100 N</td></tr></table>\n\nBeim Freilauf drehte sich das Rad 120-mal je Minute. Bei stehendem Ritzel klickte es 48-mal in der Sekunde, bei 60 Umdrehungen 24-mal, bei 120 gar nicht.',
    zh: '模型车轮有 32 根辐条，最下面四根分担重量。\n\n<table><tr><th>预紧力</th><th>重量</th><th>最下面的辐条</th></tr><tr><td>1000 N</td><td>400 N</td><td>900 N</td></tr><tr><td>1000 N</td><td>800 N</td><td>800 N</td></tr><tr><td>200 N</td><td>1200 N</td><td>松了</td></tr><tr><td>400 N</td><td>1200 N</td><td>100 N</td></tr></table>\n\n飞轮实验中，车轮每分钟转 120 圈。链轮不动时每秒响 48 下，链轮转 60 圈时响 24 下，转 120 圈时不响。',
    en: 'Model wheel with 32 spokes. The four lowest share the load.\n\n<table><tr><th>tension</th><th>load</th><th>lowest spokes</th></tr><tr><td>1000 N</td><td>400 N</td><td>900 N</td></tr><tr><td>1000 N</td><td>800 N</td><td>800 N</td></tr><tr><td>200 N</td><td>1200 N</td><td>slack</td></tr><tr><td>400 N</td><td>1200 N</td><td>100 N</td></tr></table>\n\nIn the freewheel the wheel turned 120 times a minute. With the cog at rest it clicked 48 times a second, at 60 turns 24 times, at 120 not at all.'
  },
  why: {
    de: '**Warum drückt keine Speiche?** Nimm ein Stück Draht und drücke es der Länge nach zusammen: Es weicht zur Seite aus. Ziehst du daran, hält es sehr viel aus. Die Konstrukteure nutzen nur diese starke Seite. Jede Speiche wird mit einer kleinen Mutter in der Felge, dem Nippel, auf Zug gebracht.\n\n**Wie kann ein Zug nach unten tragen helfen?** Stell dir die Nabe beim Tauziehen vor. Oben ziehen Speichen nach oben, unten ziehen Speichen nach unten, und beide Mannschaften sind gleich stark. Setzt du dich aufs Rad, kommt eine Kraft nach unten dazu. Die Felge wird unten ein winziges Stück flacher, und die untersten Speichen entspannen sich. Die untere Mannschaft lässt nach, und schon reicht die obere für dich mit.\n\n**Warum gerade unten?** Die Straße drückt nur an einer kleinen Stelle auf Reifen und Felge. Dort gibt die Felge am meisten nach. Weiter oben behält sie fast ihre Form. In echten Rädern steigt der Zug in den übrigen Speichen sogar ein klein wenig an. Im Modell lassen wir das weg.\n\n**Was passiert beim Fahren?** Das Rad dreht sich, also kommt jede Speiche einmal je Umdrehung unten an. Jedes Mal verliert sie kurz Zug und bekommt ihn wieder. Auf einem Kilometer geschieht das bei einem Radumfang von 2 m rund 500-mal. Dieses ständige Auf und Ab ermüdet das Metall. Deshalb reißen Speichen selten beim Schlagloch selbst, sondern oft irgendwann später.\n\n**Warum schadet zu wenig Spannung?** Eine schlaffe Speiche hält die Felge nicht mehr an ihrem Platz. Außerdem reibt sie im Loch der Nabe hin und her und ermüdet schneller. Zu viel Spannung ist auch nicht gut: Dann reißen Nippel aus der Felge. Gute Werkstätten messen die Spannung mit einem Gerät.\n\n**Wie lässt sich ein krummes Rad gerade richten?** Die Speichen laufen abwechselnd zur linken und zur rechten Seite der Nabe. Zieht man an einer Stelle die linken etwas fester, wandert die Felge dort nach links. So wird ein Rad Stück für Stück gerade gestellt. Man nennt das zentrieren.\n\n**Wie funktioniert der Freilauf?** Am Ritzel sitzen kleine Klinken, die von Federn nach außen gedrückt werden. Im Rad steckt ein Ring mit schrägen Zähnen. Ist das Rad schneller, gleiten die Klinken über die sanften Schrägen und schnappen hinter jedem Zahn zurück: klick. Trittst du schneller als das Rad, stoßen sie gegen die steile Seite. Dann geht es nicht weiter, ohne das Rad mitzunehmen.\n\n**Was wäre ohne Freilauf?** Dann drehten sich die Pedale immer mit, auch bergab. Kunsträder und Bahnräder sind so gebaut. Ihre Fahrer können mit den Beinen bremsen und sogar rückwärts fahren.',
    zh: '**为什么没有辐条受压？** 拿一段钢丝从两头往里压，它会往旁边弯。如果去拉，它能承受很大的力。设计者只利用它强的一面。每根辐条都用轮圈里的小螺帽（辐条帽）拉紧。\n\n**向下的拉力怎么能帮忙承重？** 把花鼓想象成拔河的绳子中点。上面的辐条往上拉，下面的辐条往下拉，两队一样强。你坐上去，就多了一个向下的力。轮圈底部变平了一点点，最下面的辐条就松了一些。下面那队力气小了，上面那队正好有余力托住你。\n\n**为什么偏偏是下面？** 路面只在一小块地方顶着轮胎和轮圈。那里轮圈变形最大，再往上几乎保持原形。在真实的车轮里，其余辐条的拉力甚至会略微增加，模型中忽略了这一点。\n\n**骑行时发生什么？** 车轮在转，每转一圈，每根辐条都会到最下面一次。每次它都短暂失去一些拉力，又恢复过来。车轮周长 2 m 时，每公里大约发生 500 次。这样不停地一松一紧会使金属疲劳。所以辐条很少在过坑时当场断掉，往往是以后某个时候才断。\n\n**拉得太松有什么坏处？** 松弛的辐条不能把轮圈固定在原位，还会在花鼓的孔里来回磨，更快疲劳。拉得太紧也不好：辐条帽会从轮圈上被扯出来。好的修车店会用仪器测量松紧。\n\n**歪了的车轮怎样校直？** 辐条交替连到花鼓的左侧和右侧。在某一处把左边的拉紧一点，那里的轮圈就向左移。这样一点一点就能把车轮调直，这叫调圈。\n\n**飞轮怎样工作？** 链轮上有几个小棘爪，被弹簧往外顶。车轮里有一个带斜齿的圈。车轮更快时，棘爪滑过平缓的斜面，在每个齿后面弹回：咔哒。你蹬得比车轮快时，棘爪顶住陡的一面，于是只能带着车轮一起转。\n\n**没有飞轮会怎样？** 那脚蹬就会一直跟着转，下坡也一样。花样自行车和场地赛车就是这样的，骑手可以用腿刹车，甚至倒着骑。',
    en: '**Why does no spoke push?** Take a piece of wire and press it together lengthwise: it gives way to the side. If you pull on it, it withstands a lot. The designers use only this strong side. Each spoke is put under tension with a small nut in the rim, the nipple.\n\n**How can a downward pull help to carry?** Imagine the hub in a tug of war. At the top spokes pull up, at the bottom spokes pull down, and both teams are equally strong. When you sit on the bike, a downward force is added. The rim becomes a tiny bit flatter at the bottom, and the lowest spokes relax. The lower team slackens, and at once the upper one is strong enough to hold you too.\n\n**Why just at the bottom?** The road presses on tyre and rim only at a small place. There the rim gives way most. Further up it almost keeps its shape. In real wheels the pull in the other spokes even rises a tiny bit. We leave this out in the model.\n\n**What happens while riding?** The wheel turns, so every spoke comes to the bottom once per turn. Each time it briefly loses pull and gets it back. With a wheel circumference of 2 m this happens about 500 times on one kilometre. This constant up and down tires the metal. That is why spokes rarely break in the pothole itself but often at some later time.\n\n**Why is too little tension harmful?** A slack spoke no longer holds the rim in place. It also rubs to and fro in the hole of the hub and tires faster. Too much tension is not good either: then nipples tear out of the rim. Good workshops measure the tension with a device.\n\n**How is a crooked wheel straightened?** The spokes run alternately to the left and to the right side of the hub. If you tighten the left ones a little at one place, the rim moves to the left there. So a wheel is straightened bit by bit. This is called truing.\n\n**How does the freewheel work?** On the cog there are small pawls that are pushed outwards by springs. In the wheel there is a ring with slanted teeth. If the wheel is faster, the pawls glide over the gentle slopes and snap back behind each tooth: click. If you pedal faster than the wheel, they hit the steep side. Then there is no going on without taking the wheel along.\n\n**What would it be like without a freewheel?** Then the pedals would always turn too, even downhill. Bikes for artistic cycling and track bikes are built like this. Their riders can brake with their legs and even ride backwards.'
  },
  formula: {
    intro: { de: 'Im Modell gilt für die vier untersten Speichen:', zh: '模型中，最下面四根辐条满足：', en: 'In the model, for the four lowest spokes:' },
    eq: 'Z = V − F : 4',
    read: {
      de: 'Der Zug ist die Spannung beim Bau minus ein Viertel der Last.',
      zh: '拉力等于装配时的预紧力减去重量的四分之一。',
      en: 'The pull is the tension from building minus a quarter of the load.'
    },
    symbols: [
      ['Z', { de: 'Zug in einer der untersten Speichen in N', zh: '最下面一根辐条的拉力，单位 N', en: 'pull in one of the lowest spokes in N' }],
      ['V', { de: 'Spannung beim Bau in N', zh: '装配时的预紧力，单位 N', en: 'tension from building in N' }],
      ['F', { de: 'Last auf der Nabe in N', zh: '花鼓上的重量，单位 N', en: 'load on the hub in N' }]
    ],
    example: {
      de: 'V = 1000 N, F = 800 N: 1000 N − 200 N = 800 N. Käme ein negatives Ergebnis heraus, wäre die Speiche schlaff, denn drücken kann sie nicht.',
      zh: 'V = 1000 N，F = 800 N：1000 N − 200 N = 800 N。如果结果是负数，说明辐条松了，因为它不能压。',
      en: 'V = 1000 N, F = 800 N: 1000 N − 200 N = 800 N. If the result were negative, the spoke would be slack, because it cannot push.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Rad steht auf den unteren Speichen wie auf Säulen.“', zh: '“车轮像站在柱子上一样站在下面的辐条上。”', en: '“The wheel stands on the lower spokes like on columns.”' },
      fix: {
        de: 'Auch die untersten Speichen ziehen. Sie ziehen nur weniger als die anderen.',
        zh: '最下面的辐条也在拉，只是拉得比别的小。',
        en: 'Even the lowest spokes pull. They just pull less than the others.'
      }
    },
    {
      claim: { de: '„Dickere Speichen machen ein Rad immer stabiler.“', zh: '“辐条越粗，车轮总是越结实。”', en: '“Thicker spokes always make a wheel more stable.”' },
      fix: {
        de: 'Wichtiger ist, dass alle gleichmäßig und stark genug gespannt sind.',
        zh: '更重要的是所有辐条拉得均匀而且够紧。',
        en: 'It is more important that all are tightened evenly and strongly enough.'
      }
    },
    {
      claim: { de: '„Wenn der Freilauf klickt, ist etwas kaputt.“', zh: '“飞轮咔哒响，就是坏了。”', en: '“If the freewheel clicks, something is broken.”' },
      fix: {
        de: 'Das Klicken sind die Klinken, die über die Zähne gleiten. Kritisch wird es, wenn das Ritzel beim Treten durchrutscht.',
        zh: '那是棘爪滑过齿的声音。如果蹬的时候链轮打滑，才是有问题。',
        en: 'The clicking is the pawls sliding over the teeth. It becomes critical when the cog slips through while you pedal.'
      }
    }
  ],
  life: {
    de: '**Riesenrad:** Viele große Räder sind wie Fahrradräder gebaut. Dünne Stahlseile ziehen die Achse nach allen Seiten.\n\n**Zeltstange und Leinen:** Auch ein Zelt steht, weil die Leinen schon vor dem Wind gespannt sind. Lockere Leinen nützen erst, wenn es zu spät ist.\n\n**Ratschen überall:** Schraubenschlüssel mit Umschalter, Spanngurte und Seilwinden nutzen dieselbe Sperre wie der Freilauf.\n\n**Zum Ausprobieren:** Zähle die Speichen an deinem Rad. Prüfe durch Zupfen, ob auf einer Seite alle etwa gleich klingen.',
    zh: '**摩天轮：** 许多大型摩天轮的结构就像自行车轮，细钢缆从四面八方拉住轴。\n\n**帐篷的拉绳：** 帐篷能站稳，也是因为拉绳在起风之前就绷紧了。松的绳子要等到来不及时才起作用。\n\n**到处都有棘轮：** 可换向的棘轮扳手、捆绑带和绞盘，用的都是和飞轮一样的锁止机构。\n\n**动手试试：** 数一数你车轮上的辐条。拨一拨，听听同一侧的声音是否差不多。',
    en: '**Ferris wheel:** many large wheels are built like bicycle wheels. Thin steel cables pull the axle in all directions.\n\n**Tent and guy lines:** a tent also stands because the lines are tight before the wind comes. Loose lines only help when it is too late.\n\n**Ratchets everywhere:** reversible spanners, lashing straps and winches use the same lock as the freewheel.\n\n**Try it out:** count the spokes on your wheel. Check by plucking whether all on one side sound about the same.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Last von 500 N liegt auf der Nabe. Die vier untersten Speichen teilen sie sich gleich. Wie viel Spannung muss jede beim Bau mindestens haben, damit sie nicht schlaff wird?',
        zh: '花鼓上压着 500 N，由最下面四根辐条平均分担。装配时每根至少要多大预紧力才不会变松？',
        en: 'A load of 500 N rests on the hub. The four lowest spokes share it equally. What tension must each have at least from building so as not to go slack?'
      },
      options: [
        { de: 'mehr als 125 N', zh: '大于 125 N', en: 'more than 125 N' },
        { de: 'mehr als 50 N', zh: '大于 50 N', en: 'more than 50 N' },
        { de: 'mehr als 20 N', zh: '大于 20 N', en: 'more than 20 N' }
      ],
      answer: 0,
      explain: { de: 'Jede verliert 500 N : 4 = 125 N.', zh: '每根减少 500 N ÷ 4 = 125 N。', en: 'Each loses 500 N : 4 = 125 N.' }
    },
    {
      q: { de: 'Warum reißen Speichen oft erst nach vielen Kilometern?', zh: '辐条为什么常常在骑了很多公里后才断？', en: 'Why do spokes often break only after many kilometres?' },
      options: [
        { de: 'Sie werden mit der Zeit länger und länger.', zh: '它们随时间越来越长。', en: 'They get longer and longer over time.' },
        {
          de: 'Ihr Zug ändert sich bei jeder Umdrehung, das ermüdet das Metall.',
          zh: '每转一圈拉力都变化，使金属疲劳。',
          en: 'Their pull changes with every turn, which tires the metal.'
        },
        { de: 'Die Luft im Reifen greift sie an.', zh: '轮胎里的空气腐蚀它们。', en: 'The air in the tyre attacks them.' }
      ],
      answer: 1,
      explain: { de: 'Viele kleine Wechsel schaden mehr als eine ruhige Last.', zh: '许多次小的变化比稳定的负荷更伤材料。', en: 'Many small changes do more harm than a steady load.' }
    },
    {
      q: {
        de: 'Das Rad dreht sich 90-mal je Minute, das Ritzel auch. Du trittst kräftig. Was hörst du vom Freilauf?',
        zh: '车轮每分钟转 90 圈，链轮也是。你正用力蹬。飞轮有什么声音？',
        en: 'The wheel turns 90 times a minute, and so does the cog. You are pedalling hard. What do you hear from the freewheel?'
      },
      options: [
        { de: 'schnelles Klicken', zh: '快速的咔哒声', en: 'fast clicking' },
        { de: 'langsames Klicken', zh: '缓慢的咔哒声', en: 'slow clicking' },
        { de: 'nichts', zh: '没有声音', en: 'nothing' }
      ],
      answer: 2,
      explain: { de: 'Gleiche Drehzahl: Die Klinken liegen fest an.', zh: '转速相同：棘爪牢牢顶住。', en: 'Same rotation speed: the pawls rest firmly.' }
    }
  ],
  ledger: [
    { v: 900, calc: () => 1000 - 400 / 4, note: 'N' },
    { v: 800, calc: () => 1000 - 800 / 4, note: 'N' },
    { v: 100, calc: () => 400 - 1200 / 4, note: 'N' },
    { v: 48, calc: () => 120 / 60 * 24, note: '1/s' },
    { v: 24, calc: () => 60 / 60 * 24, note: '1/s' },
    { v: 500, calc: () => 1000 / 2, note: 'turns per km' },
    { v: 200, calc: () => 800 / 4, note: 'N' },
    { v: 125, calc: () => 500 / 4, note: 'N' }
  ]
});
