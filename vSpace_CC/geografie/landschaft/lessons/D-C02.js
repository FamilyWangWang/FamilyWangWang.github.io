/* D-C02 · Meeresströmungen / 洋流 / Ocean currents */
Lab.lesson({
  id: 'D-C02',
  requires: [{ src: 'sims/ozean3d.js', module: true }],
  sim: () => Sims.ozean3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'karte', zeit: 0, hide: true, reset: true, locked: ['zeit'] },
      text: {
        de: 'Das Meer steht nie still. Riesige [[meeresstroemung]]en tragen Wasser über ganze Ozeane. Hier siehst du den Nordatlantik als Modell. Die weißen Pfeile sind Winde, die fast das ganze Jahr wehen.\n\nIm Süden weht der **Passatwind** nach Westen, weiter nördlich der **Westwind** nach Osten. Wind reibt an der Oberfläche und schiebt das Wasser an. (Winde heißen nach der Richtung, aus der sie kommen: Der Westwind kommt aus dem Westen.)',
        zh: '海洋从不静止。巨大的[[meeresstroemung]]带着海水穿过整个大洋。这里是北大西洋的模型，白色箭头是几乎全年都在吹的风。\n\n南边的**信风**吹向西方，偏北处的**西风**吹向东方。风摩擦海面，推动海水。（风按它吹来的方向命名：西风来自西方。）',
        en: 'The sea never stands still. Huge [[meeresstroemung]]s carry water across whole oceans. Here you see the North Atlantic as a model. The white arrows are winds that blow almost all year round.\n\nIn the south the **trade wind** blows towards the west, further north the **westerly wind** blows towards the east. Wind rubs against the surface and pushes the water along. (Winds are named after the direction they come from: the westerly wind comes from the west.)'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'karte', zeit: 0, hide: true, locked: ['zeit'] },
      text: {
        de: 'Im Süden schiebt der Wind das Wasser nach Westen, im Norden nach Osten. Auf beiden Seiten versperrt eine Küste den Weg. Wie fließt das Wasser?',
        zh: '南边的风把水推向西，北边的风把水推向东。东西两侧都有海岸挡路。海水会怎样流？',
        en: 'In the south the wind pushes the water towards the west, in the north towards the east. On both sides a coast blocks the way. How does the water flow?'
      },
      options: [
        { de: 'hin und her, wie in einer Badewanne', zh: '来回晃动，像在浴缸里', en: 'back and forth, as in a bathtub' },
        { de: 'in einem großen Kreis im Uhrzeigersinn', zh: '绕一个大圈，顺时针方向', en: 'in one big circle, clockwise' },
        { de: 'in einem großen Kreis gegen den Uhrzeigersinn', zh: '绕一个大圈，逆时针方向', en: 'in one big circle, anticlockwise' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'karte', zeit: 0, reset: true },
      text: {
        de: 'Vor Florida fällt eine Flaschenpost ins Wasser. Schiebe die Zeit auf 28 Monate und verfolge die Flasche. Welche Strömung ist die schnellste?',
        zh: '一个漂流瓶在佛罗里达附近落入海中。把时间推到 28 个月，跟踪瓶子。哪条洋流最快？',
        en: 'A message in a bottle falls into the water off Florida. Move the time to 28 months and follow the bottle. Which current is the fastest?'
      },
      goal: s => s.seen.includes('k:28'),
      done: {
        de: 'Der [[golfstrom]] schafft 90 km am Tag, die anderen drei nur 12 bis 20 km. Nach gut zwei Jahren und 15 800 km ist die Flasche wieder am Start. Echte Flaschen brauchen sehr verschieden lang, denn Wirbel und Wind bringen sie vom Weg ab.',
        zh: '[[golfstrom]]每天走 90 km，另外三条只有 12 到 20 km。两年多以后，瓶子漂了 15 800 km，回到起点。真实的漂流瓶用时差别很大，因为漩涡和风会让它们偏离路线。',
        en: 'The [[golfstrom]] manages 90 km a day, the other three only 12 to 20 km. After a little more than two years and 15,800 km the bottle is back at the start. Real bottles take very different times, because eddies and wind push them off their path.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'karte', zeit: 0, hide: true, orte: true, locked: ['zeit'] },
      text: {
        de: 'Nain in Kanada und Glasgow in Schottland liegen beide am Meer und etwa gleich weit nördlich. Wie unterscheiden sich die Temperaturen im Januar?',
        zh: '加拿大的内恩和苏格兰的格拉斯哥都靠海，纬度也差不多。它们一月的气温有什么不同？',
        en: 'Nain in Canada and Glasgow in Scotland are both near the sea and about equally far north. How do their temperatures differ in January?'
      },
      options: [
        { de: 'Sie sind fast gleich, denn die Sonne steht gleich hoch.', zh: '几乎一样，因为太阳高度相同。', en: 'They are almost the same, because the sun is equally high.' },
        { de: 'In Nain ist es etwa 20 Grad wärmer.', zh: '内恩大约暖和 20 度。', en: 'It is about 20 degrees warmer in Nain.' },
        { de: 'In Glasgow ist es etwa 20 Grad wärmer.', zh: '格拉斯哥大约暖和 20 度。', en: 'It is about 20 degrees warmer in Glasgow.' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'karte', zeit: 0, orte: true, locked: ['zeit'] },
      text: {
        de: 'Glasgow hat im Januar im Mittel etwa 4 °C, Nain unter −15 °C. Zwei Dinge wirken zusammen: Der Westwind weht nach Glasgow über das Meer. Das Wasser hat im Sommer viel Wärme gespeichert und gibt sie im Winter an die Luft ab. Und warme Strömungen bringen aus dem Süden Nachschub.\n\nNach Nain weht der Wind dagegen meist vom eiskalten Festland her. Vor der Küste fließt außerdem eine kalte Strömung nach Süden.',
        zh: '格拉斯哥一月平均约 4 °C，内恩低于 −15 °C。这里有两个原因共同起作用：吹到格拉斯哥的西风经过海洋。海水在夏天储存了大量热量，冬天再把热量放给空气。同时，暖流不断从南方带来热量。\n\n而吹到内恩的风大多来自冰冷的大陆。海岸外还有一条寒流向南流。',
        en: 'In January Glasgow has an average of about 4 °C, Nain is below −15 °C. Two things work together: the westerly wind reaches Glasgow across the sea. In summer the water has stored a lot of heat, and in winter it gives this heat to the air. And warm currents bring fresh supplies from the south.\n\nThe wind in Nain, on the other hand, mostly comes from the ice-cold mainland. Off the coast there is also a cold current flowing south.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'becken', temp: 20, salz: 35, reset: true },
      text: {
        de: 'Nicht nur Wind bewegt das Meer, auch [[dichte]]. Kaltes Wasser ist schwerer als warmes, salziges schwerer als weniger salziges.\n\nFinde zwei Sonderfälle: **warmes** Wasser (mindestens 20 °C), das sinkt, und **eiskaltes** Wasser (höchstens 2 °C), das oben schwimmt.',
        zh: '推动海水的不只有风，还有[[dichte]]。冷水比暖水重，咸水比淡一些的水重。\n\n找出两种特殊情况：会下沉的**暖水**（至少 20 °C），和浮在上面的**冰冷的水**（最高 2 °C）。',
        en: 'It is not only wind that moves the sea, but also [[dichte]]. Cold water is heavier than warm water, and salty water is heavier than less salty water.\n\nFind two special cases: **warm** water (at least 20 °C) that sinks, and **ice-cold** water (at most 2 °C) that floats on top.'
      },
      goal: s => s.seen.includes('b:warm') && s.seen.includes('b:kalt'),
      done: {
        de: 'Es kommt auf beides an. 20 °C warmes Wasser sinkt hier erst mit 39 g Salz pro Kilogramm. Wasser von 0 °C schwimmt, wenn es nur 33 g oder weniger enthält. Am leichtesten sinkt Wasser, das kalt **und** salzig ist.',
        zh: '两者都重要。在这里，20 °C 的水每千克含盐 39 g 才会下沉；0 °C 的水只要含盐 33 g 或更少就会浮着。又冷**又**咸的水最容易下沉。',
        en: 'Both matter. Here water at 20 °C sinks only when it has 39 g of salt per kilogram. Water at 0 °C floats if it contains only 33 g or less. Water that is cold **and** salty sinks most easily.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schnitt', hide: true },
      text: {
        de: 'Das Modell zeigt jetzt den Atlantik im Schnitt, vom Äquator bis zum Nordmeer. In den Tropen ist das Wasser an der Oberfläche 27 °C warm. Wie warm ist es dort in 4000 m Tiefe?',
        zh: '现在模型显示的是大西洋的剖面，从赤道到北方海域。热带海面的水温是 27 °C。在那里 4000 m 深处，水温是多少？',
        en: 'The model now shows the Atlantic cut open, from the equator to the northern seas. In the tropics the water at the surface is 27 °C warm. How warm is it there at a depth of 4000 m?'
      },
      options: [
        { de: 'etwa 2 °C', zh: '约 2 °C', en: 'about 2 °C' },
        { de: 'etwa 27 °C, wie oben', zh: '约 27 °C，和海面一样', en: 'about 27 °C, as at the top' },
        {
          de: 'etwa 40 °C, weil es zum Erdinneren hin wärmer wird',
          zh: '约 40 °C，因为越靠近地球内部越热',
          en: 'about 40 °C, because it gets warmer towards the inside of the Earth'
        }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { teil: 'schnitt' },
      text: {
        de: 'Das kalte Wasser unter den Tropen kommt aus den Polargebieten. Warmes, salziges Wasser strömt nach Norden und gibt unterwegs seine Wärme an die Luft ab. Im Nordmeer ist es so kalt und schwer, dass es absinkt.\n\nAls [[tiefenwasser]] kriecht es am Grund zurück nach Süden. Es dauert Jahrhunderte, bis es wieder an die Oberfläche kommt. So hängen Wind, Wärme und Salz zusammen: Sie halten das ganze Meer in Bewegung.',
        zh: '热带海底的冷水来自极地。温暖的咸水向北流，一路上把热量放给空气。到了北方海域，它又冷又重，于是下沉。\n\n它变成[[tiefenwasser]]，沿着海底慢慢流回南方，要过几百年才会再回到海面。风、热量和盐就这样联系在一起，让整个海洋不停运动。',
        en: 'The cold water below the tropics comes from the polar regions. Warm, salty water flows north and gives its heat to the air on the way. In the northern seas it is so cold and heavy that it sinks.\n\nAs [[tiefenwasser]] it creeps back south along the bottom. It takes centuries until it returns to the surface. This is how wind, heat and salt belong together: they keep the whole sea moving.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was treibt den großen Strömungskreis an der Oberfläche des Nordatlantiks vor allem an?',
            zh: '北大西洋表面的大环流主要由什么推动？',
            en: 'What mainly drives the big circle of currents at the surface of the North Atlantic?'
          },
          options: [
            { de: 'die Flüsse, die ins Meer münden', zh: '流入大海的河流', en: 'the rivers that flow into the sea' },
            { de: 'der Wind', zh: '风', en: 'the wind' },
            { de: 'die Schiffe', zh: '船只', en: 'the ships' }
          ],
          answer: 1,
          explain: {
            de: 'Passat und Westwind schieben das Wasser an, die Küsten lenken es um.',
            zh: '信风和西风推动海水，海岸让它转向。',
            en: 'The trade wind and the westerly wind push the water, and the coasts turn it.'
          }
        },
        {
          q: {
            de: 'Wenn Meerwasser gefriert, bleibt das meiste Salz im flüssigen Wasser zurück. Was geschieht mit dem kalten Wasser direkt unter dem neuen Eis?',
            zh: '海水结冰时，大部分盐留在液态水里。新结的冰下面的冷水会怎样？',
            en: 'When sea water freezes, most of the salt stays behind in the liquid water. What happens to the cold water just below the new ice?'
          },
          options: [
            { de: 'Es wird salziger, schwerer und sinkt.', zh: '变得更咸、更重，于是下沉。', en: 'It becomes saltier and heavier and sinks.' },
            { de: 'Es wird süßer und steigt auf.', zh: '变得更淡，于是上升。', en: 'It becomes fresher and rises.' },
            { de: 'Es wird leichter und bleibt oben.', zh: '变得更轻，留在上面。', en: 'It becomes lighter and stays at the top.' }
          ],
          answer: 0,
          explain: {
            de: 'Kalt und salzig: Beides macht Wasser schwer. So entsteht ein Teil des Tiefenwassers.',
            zh: '又冷又咸，两者都让水变重。一部分深层水就是这样形成的。',
            en: 'Cold and salty: both make water heavy. Part of the deep water forms in this way.'
          }
        },
        {
          q: {
            de: 'Eine Flasche treibt jeden Tag 20 km weit. Wie lange braucht sie für 3000 km?',
            zh: '一个瓶子每天漂 20 km。漂 3000 km 需要多久？',
            en: 'A bottle drifts 20 km every day. How long does it take for 3000 km?'
          },
          options: [{ de: '15 Tage', zh: '15 天', en: '15 days' }, { de: '60 Tage', zh: '60 天', en: '60 days' }, { de: '150 Tage', zh: '150 天', en: '150 days' }],
          answer: 2,
          explain: { de: '3000 : 20 = 150 Tage, also rund fünf Monate.', zh: '3000 : 20 = 150 天，大约五个月。', en: '3000 : 20 = 150 days, that is about five months.' }
        }
      ]
    }
  ]
});
