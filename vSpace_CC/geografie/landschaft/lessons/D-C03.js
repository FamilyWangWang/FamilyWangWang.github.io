/* D-C03 · Passat und Regengürtel / 信风与热带雨带 / Trade winds and the rain belt */
Lab.lesson({
  id: 'D-C03',
  requires: [{ src: 'sims/passat3d.js', module: true }],
  sim: () => Sims.passat3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zelle', ort: 0, hide: true, reset: true, locked: ['ort'] },
      text: {
        de: 'Du siehst einen Streifen der Erde von 30° Süd über den Äquator bis 30° Nord, stark verkürzt.\n\nAm Äquator steht die Sonne mittags fast senkrecht. Sie heizt den Boden kräftig auf, und der Boden erwärmt die Luft. Warme Luft ist leichter und steigt auf. In der Höhe kühlt sie ab, der Wasserdampf wird zu Wolken.',
        zh: '你看到的是地球上从南纬 30° 经过赤道到北纬 30° 的一条带子，长度压缩了很多。\n\n在赤道，中午的太阳几乎直射。它把地面晒得很热，地面又加热空气。暖空气较轻，会上升，到高处变冷，水汽变成云。',
        en: 'You see a strip of the Earth from 30° south across the equator to 30° north, greatly shortened.\n\nAt the equator the midday Sun is almost overhead. It heats the ground strongly, and the ground warms the air. Warm air is lighter and rises. High up it cools, and the water vapour turns into clouds.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zelle', ort: 30, hide: true, locked: ['ort'] },
      text: {
        de: 'Am Äquator regnet es fast jeden Tag. Oben strömt die Luft nach Norden und Süden ab und sinkt bei etwa 30° wieder zu Boden. Welches Klima erwartest du dort?',
        zh: '赤道几乎每天下雨。高空的空气流向南北两边，在约 30° 处重新沉到地面。你觉得那里是什么气候？',
        en: 'At the equator it rains almost every day. High up the air flows away to the north and south and sinks back to the ground at about 30°. What climate do you expect there?'
      },
      options: [
        { de: 'sehr trocken', zh: '非常干燥', en: 'very dry' },
        { de: 'noch mehr Regen', zh: '雨更多', en: 'even more rain' },
        { de: 'viel Schnee', zh: '很多雪', en: 'a lot of snow' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zelle', ort: 15, reset: true },
      text: {
        de: 'Folge der Luft: Besuche **alle drei Orte** und lies ab, was dort geschieht.',
        zh: '跟着空气走：访问**三个地点**，看看那里发生了什么。',
        en: 'Follow the air: visit **all three places** and read what happens there.'
      },
      goal: s => [0, 15, 30].every(o => s.seen.includes('o:' + o)),
      done: {
        de: 'Absinkende Luft wird wärmer, und warme Luft kann mehr Wasserdampf halten. Wolken lösen sich darum auf. So entstehen bei etwa 30° die großen Wüsten, zum Beispiel die Sahara. Am Boden strömt die Luft zurück zum Äquator: Das ist der **[[passat|Passat]]**.',
        zh: '下沉的空气会变暖，暖空气能容纳更多水汽，所以云会消散。于是在约 30° 处形成了大沙漠，比如撒哈拉。空气再沿地面流回赤道，这就是**[[passat]]**。',
        en: 'Sinking air gets warmer, and warm air can hold more water vapour. So clouds dissolve. This is how the great deserts form at about 30°, for example the Sahara. Along the ground the air flows back to the equator: that is the **[[passat]]**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahr', stadt: 'kisangani', monat: 4, locked: ['monat', 'stadt'] },
      text: {
        de: 'Weil die Erde sich dreht, wird der Wind abgelenkt, auf der Nordhalbkugel nach rechts, auf der Südhalbkugel nach links. Der Passat kommt darum im Norden aus **Nordosten** und im Süden aus **Südosten**.\n\nWo beide zusammentreffen, liegt der Regengürtel. Der blaue Streifen auf dem Globus zeigt ihn. Der gelbe Pfeil zeigt, wo die Sonne mittags senkrecht steht.',
        zh: '因为地球自转，风会偏转：北半球向右偏，南半球向左偏。所以北边的信风来自**东北**，南边的来自**东南**。\n\n两股信风相遇的地方就是雨带，地球仪上用蓝色带子表示。黄色箭头表示中午太阳直射的位置。',
        en: 'Because the Earth rotates, the wind is deflected, to the right in the northern hemisphere and to the left in the southern hemisphere. So in the north the trade wind comes from the **north-east** and in the south from the **south-east**.\n\nWhere the two meet lies the rain belt. The blue strip on the globe shows it. The yellow arrow shows where the Sun is overhead at noon.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'jahr', stadt: 'kano', monat: 4, hide: true, locked: ['monat', 'stadt'] },
      text: {
        de: 'Im Juni steht die Sonne weit im Norden senkrecht, im Dezember weit im Süden. Der Regengürtel folgt ihr mit etwas Verspätung. Wann hat die Stadt Kano bei 12° **Nord** ihre Regenzeit?',
        zh: '六月太阳直射点在北边，十二月在南边。雨带跟着它移动，稍有延迟。位于**北纬** 12° 的卡诺什么时候是雨季？',
        en: 'In June the Sun is overhead far in the north, in December far in the south. The rain belt follows it with some delay. When does the city of Kano at 12° **north** have its rainy season?'
      },
      options: [
        { de: 'um Januar', zh: '一月前后', en: 'around January' },
        { de: 'um Juli und August', zh: '七八月前后', en: 'around July and August' },
        { de: 'das ganze Jahr', zh: '全年', en: 'all year round' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'jahr', stadt: 'kano', monat: 1, reset: true },
      text: {
        de: 'Vergleiche **Januar** und **Juli** in Kano und in Lusaka. Sieh dir danach Kisangani im **April** und im **Oktober** an.',
        zh: '比较卡诺和卢萨卡的**一月**和**七月**。再看看基桑加尼的**四月**和**十月**。',
        en: 'Compare **January** and **July** in Kano and in Lusaka. Then look at Kisangani in **April** and in **October**.'
      },
      goal: s => ['kano:1', 'kano:7', 'lusaka:1', 'lusaka:7', 'kisangani:4', 'kisangani:10'].every(x => s.seen.includes('m:' + x)),
      done: {
        de: 'Nördlich und südlich des Äquators wechseln Regenzeit und Trockenzeit, aber genau umgekehrt: Kano ist im Juli nass, Lusaka im Januar. Über Kisangani zieht der Gürtel zweimal im Jahr hinweg. Dort gibt es zwei Spitzen und keinen ganz trockenen Monat.',
        zh: '赤道南北两边都有雨季和旱季，但正好相反：卡诺七月多雨，卢萨卡一月多雨。雨带每年两次经过基桑加尼，所以那里有两个高峰，没有完全干旱的月份。',
        en: 'North and south of the equator rainy and dry seasons alternate, but exactly the other way round: Kano is wet in July, Lusaka in January. The belt passes over Kisangani twice a year. There are two peaks there and no completely dry month.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahr', stadt: 'kano', monat: 8, locked: ['monat', 'stadt'] },
      text: {
        de: 'So ordnen sich die Landschaften Afrikas fast spiegelbildlich: Regenwald am Äquator, dann Savanne mit Regen- und Trockenzeit, dann Wüste.\n\nIn der Savanne hängt alles davon ab, wie weit der Regengürtel wandert. Bleibt er in einem Jahr etwas weiter südlich, fällt in der **Sahelzone** am Rand der Sahara die Ernte aus. Unser Modell ist vereinfacht: Gebirge, Küsten und Meeresströmungen verschieben den Regen zusätzlich.',
        zh: '于是非洲的地貌几乎像照镜子一样排列：赤道是热带雨林，然后是有雨季和旱季的稀树草原，再往外是沙漠。\n\n在稀树草原，一切都取决于雨带移动多远。如果某一年它停在偏南的地方，撒哈拉边缘的**萨赫勒地区**就会歉收。我们的模型是简化的：山脉、海岸和洋流还会改变降雨。',
        en: 'So the landscapes of Africa are arranged almost like a mirror image: rainforest at the equator, then savanna with rainy and dry seasons, then desert.\n\nIn the savanna everything depends on how far the rain belt moves. If it stays a little further south one year, the harvest fails in the **Sahel** at the edge of the Sahara. Our model is simplified: mountains, coasts and ocean currents shift the rain as well.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum regnet es dort kaum, wo Luft absinkt?', zh: '为什么空气下沉的地方几乎不下雨？', en: 'Why does it hardly rain where air sinks?' },
          options: [
            { de: 'Weil dort kein Wind weht.', zh: '因为那里没有风。', en: 'Because no wind blows there.' },
            { de: 'Weil dort die Sonne nie scheint.', zh: '因为那里从来没有阳光。', en: 'Because the Sun never shines there.' },
            { de: 'Weil sie sich erwärmt und Wolken verdunsten.', zh: '因为空气变暖，云就蒸发了。', en: 'Because it warms up and clouds evaporate.' }
          ],
          answer: 2,
          explain: { de: 'Warme Luft kann mehr Wasserdampf aufnehmen.', zh: '暖空气能容纳更多水汽。', en: 'Warm air can take up more water vapour.' }
        },
        {
          q: {
            de: 'Du segelst bei 15° Nord mit dem Passat im Rücken. In welche Richtung fährst du?',
            zh: '你在北纬 15° 顺着信风航行。你往哪个方向去？',
            en: 'You are sailing at 15° north with the trade wind behind you. Which way are you going?'
          },
          options: [{ de: 'nach Südwesten', zh: '西南', en: 'south-west' }, { de: 'nach Nordosten', zh: '东北', en: 'north-east' }, { de: 'nach Norden', zh: '北', en: 'north' }],
          answer: 0,
          explain: {
            de: 'Der Passat kommt aus Nordosten, also schiebt er nach Südwesten.',
            zh: '信风来自东北，所以把船推向西南。',
            en: 'The trade wind comes from the north-east, so it pushes towards the south-west.'
          }
        },
        {
          q: { de: 'Eine Stadt liegt bei 14° Süd. Wann ist dort Trockenzeit?', zh: '一座城市位于南纬 14°。那里的旱季在什么时候？', en: 'A city lies at 14° south. When is its dry season?' },
          options: [{ de: 'um Januar', zh: '一月前后', en: 'around January' }, { de: 'um Juli', zh: '七月前后', en: 'around July' }, { de: 'nie', zh: '从来没有', en: 'never' }],
          answer: 1,
          explain: { de: 'Im Juli liegt der Regengürtel im Norden.', zh: '七月雨带在北边。', en: 'In July the rain belt is in the north.' }
        }
      ]
    }
  ]
});
