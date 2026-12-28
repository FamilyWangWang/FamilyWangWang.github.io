/* J-B11 · Das Watt: Leben im Schlick / 滩涂：泥里的生命 / Tidal flats: life in the mud */
Lab.lesson({
  id: 'J-B11',
  requires: [{ src: 'sims/watt3d.js', module: true }],
  sim: () => Sims.watt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schnabel', hide: true, locked: ['vogel'] },
      text: {
        de: 'An der Nordsee fällt zweimal am Tag der Meeresboden trocken: das **Watt**. Es sieht leer aus, aber unter der Oberfläche wimmelt es. Jedes Tier hat seine eigene Tiefe.\n\nVon hier leben Millionen **Zugvögel**. In wenigen Wochen fressen sie sich im Wattenmeer Fett für den Flug nach Afrika oder in die Arktis an.',
        zh: '在北海边，海底每天两次露出水面，这就是**滩涂**（德语 Watt）。看上去空空的，泥下面却热闹非凡，每种动物都有自己的深度。\n\n几百万只**候鸟**靠它生活。它们在瓦登海用几周时间吃得胖胖的，好飞往非洲或北极。',
        en: 'On the North Sea the seabed falls dry twice a day: these are the **tidal flats**. They look empty, but below the surface they are teeming with life. Every animal has its own depth.\n\nMillions of **migratory birds** live on it. In a few weeks in the Wadden Sea they eat enough fat for the flight to Africa or the Arctic.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schnabel', vogel: 'regen', reset: true },
      text: {
        de: 'Vergleiche den **Sandregenpfeifer** und den **Rotschenkel**. Welche Beute erreicht nur der Rotschenkel?',
        zh: '比较**剑鸻**和**红脚鹬**。哪种猎物只有红脚鹬够得着？',
        en: 'Compare the **ringed plover** and the **redshank**. Which prey does only the redshank reach?'
      },
      goal: s => s.seen.includes('v:regen') && s.seen.includes('v:rot'),
      done: {
        de: 'Den **Schlickkrebs** in 3 cm Tiefe. Der Regenpfeifer pickt mit seinem kurzen Schnabel nur von der Oberfläche, dafür läuft er schnell und sieht gut.',
        zh: '**泥虾**，在 3 cm 深处。剑鸻喙短，只能啄表面的东西，但它跑得快、眼睛尖。',
        en: 'The **mud shrimp** at a depth of 3 cm. With its short bill the plover only picks from the surface, but it runs fast and sees well.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schnabel', vogel: 'auster', hide: true, locked: ['vogel'] },
      text: {
        de: 'Der Austernfischer hat einen kräftigen Schnabel von **8 cm**. Welches Tier erreicht er, das der Rotschenkel (4 cm) nicht bekommt?',
        zh: '蛎鹬有一根 **8 cm** 长的有力的喙。它能够到哪种红脚鹬（4 cm）够不着的动物？',
        en: 'The oystercatcher has a strong bill of **8 cm**. Which animal does it reach that the redshank (4 cm) does not get?'
      },
      options: [
        { de: 'die Herzmuschel in 5 cm Tiefe', zh: '5 cm 深处的鸟蛤', en: 'the cockle at a depth of 5 cm' },
        { de: 'den Wattwurm in 22 cm Tiefe', zh: '22 cm 深处的海蚯蚓', en: 'the lugworm at a depth of 22 cm' },
        { de: 'die Sandklaffmuschel in 30 cm Tiefe', zh: '30 cm 深处的砂海螂', en: 'the sand gaper at a depth of 30 cm' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'schnabel', vogel: 'auster', reset: true },
      text: {
        de: 'Prüfe den **Austernfischer** und den **Großen Brachvogel**. Welche beiden Tiere bleiben für alle Vögel zu tief?',
        zh: '看看**蛎鹬**和**白腰杓鹬**。哪两种动物对所有的鸟来说都太深？',
        en: 'Check the **oystercatcher** and the **curlew**. Which two animals stay too deep for all the birds?'
      },
      goal: s => s.seen.includes('v:auster') && s.seen.includes('v:brach'),
      done: {
        de: '**Wattwurm** und **Sandklaffmuschel**. So viele Vogelarten finden nebeneinander Futter, weil jede ein anderes „Stockwerk“ nutzt. Biologen nennen das eine **ökologische Nische**.',
        zh: '**海蚯蚓**和**砂海螂**。这么多种鸟能在一起觅食，是因为它们各用不同的“楼层”。生物学家把这叫作**生态位**。',
        en: '**Lugworm** and **sand gaper**. So many species of birds find food side by side because each uses a different "storey". Biologists call this an **ecological niche**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wurm', n: 15, monat: 0, hide: true, locked: ['n', 'monat'] },
      text: {
        de: 'Ein Wattwurm frisst Sand, verdaut die Algen daran und scheidet den Rest als Kringel aus: **25 kg im Jahr**. Auf 1 m² leben 15 Würmer. Die obersten 20 cm wiegen dort 375 kg. Wie lange brauchen die Würmer, um diese Menge einmal durch sich hindurchzuschicken?',
        zh: '海蚯蚓吞下沙子，消化上面的藻类，再把其余的排成一圈圈：**每年 25 kg**。1 m² 里住着 15 条。那里最上面 20 cm 的沙子重 375 kg。它们要多久才能让这么多沙子从体内过一遍？',
        en: 'A lugworm eats sand, digests the algae on it and passes out the rest as coils: **25 kg a year**. 15 worms live on 1 m². The top 20 cm there weigh 375 kg. How long do the worms need to send this amount through themselves once?'
      },
      options: [
        { de: 'etwa 15 Jahre', zh: '大约 15 年', en: 'about 15 years' },
        { de: 'etwa einen Monat', zh: '大约一个月', en: 'about a month' },
        { de: 'etwa ein Jahr', zh: '大约一年', en: 'about a year' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wurm', n: 0, monat: 0, reset: true },
      text: {
        de: 'Setze **15 Würmer** ein und lass **12 Monate** vergehen. Finde dann heraus, wie viele Würmer es in **6 Monaten** schaffen.',
        zh: '放入 **15 条虫**，让 **12 个月**过去。再找出多少条虫能在 **6 个月**里做到。',
        en: 'Put in **15 worms** and let **12 months** pass. Then find out how many worms manage it in **6 months**.'
      },
      goal: s => s.seen.includes('w:15:12') && s.seen.includes('w:30:6'),
      done: {
        de: '15 · 25 = **375 kg** im Jahr, bei 30 Würmern in der halben Zeit. Die Würmer pflügen also das ganze Watt um. Dabei gelangt Sauerstoff in den Schlick, wie bei Regenwürmern im Garten.',
        zh: '15 · 25 = 每年 **375 kg**；30 条虫只要一半时间。也就是说，这些虫把整片滩涂翻了一遍。氧气也随之进入泥里，就像花园里的蚯蚓一样。',
        en: '15 · 25 = **375 kg** a year, with 30 worms in half the time. So the worms plough the whole tidal flats. In doing so they bring oxygen into the mud, like earthworms in the garden.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wurm', n: 15, monat: 12, locked: ['n', 'monat'] },
      text: {
        de: 'Ganz sicher ist der Wattwurm nicht. Etwa alle 40 Minuten kriecht er rückwärts nach oben, um seinen Sandkringel abzusetzen. Darauf warten die Brachvögel. Oft erwischen sie nur das **Schwanzende**. Das kann der Wurm entbehren und mehrere Male abwerfen.\n\nDas Wattenmeer ist **Weltnaturerbe**. Geh dort nur mit einer Führung hinaus: Die Flut kommt schnell.',
        zh: '海蚯蚓也不是绝对安全。它大约每 40 分钟倒着爬上来，排出一圈沙子。白腰杓鹬就等着这一刻，但常常只咬到**尾巴尖**。这一截虫子可以不要，能丢掉好几次。\n\n瓦登海是**世界自然遗产**。只能跟着向导走进去：涨潮来得很快。',
        en: 'The lugworm is not completely safe. About every 40 minutes it crawls up backwards to leave its coil of sand. The curlews wait for this. Often they catch only the **tail end**. The worm can do without it and shed it several times.\n\nThe Wadden Sea is a **World Heritage Site**. Go out there only with a guide: the tide comes in fast.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum machen sich Regenpfeifer und Brachvogel kaum Konkurrenz?',
            zh: '剑鸻和白腰杓鹬为什么几乎不竞争？',
            en: 'Why do plover and curlew hardly compete with each other?'
          },
          options: [
            { de: 'Sie leben auf verschiedenen Kontinenten.', zh: '它们生活在不同的大陆。', en: 'They live on different continents.' },
            { de: 'Sie suchen ihre Nahrung in verschiedener Tiefe.', zh: '它们在不同的深度找食物。', en: 'They look for food at different depths.' },
            { de: 'Der Brachvogel frisst nur Pflanzen.', zh: '白腰杓鹬只吃植物。', en: 'The curlew eats only plants.' }
          ],
          answer: 1,
          explain: { de: 'Der Schnabel bestimmt, welche Beute erreichbar ist.', zh: '喙的长度决定了能吃到什么。', en: 'The bill decides which prey can be reached.' }
        },
        {
          q: {
            de: '20 Wattwürmer fressen je 25 kg Sand im Jahr. Wie viel ist das in einem halben Jahr zusammen?',
            zh: '20 条海蚯蚓每条每年吃 25 kg 沙子。半年一共多少？',
            en: '20 lugworms eat 25 kg of sand each in a year. How much is that together in half a year?'
          },
          options: [{ de: '250 kg', zh: '250 kg', en: '250 kg' }, { de: '500 kg', zh: '500 kg', en: '500 kg' }, { de: '45 kg', zh: '45 kg', en: '45 kg' }],
          answer: 0,
          explain: {
            de: '20 · 25 = 500 kg im Jahr, die Hälfte davon sind 250 kg.',
            zh: '20 · 25 = 每年 500 kg，一半是 250 kg。',
            en: '20 · 25 = 500 kg a year, half of that is 250 kg.'
          }
        },
        {
          q: { de: 'Was sind die kleinen Sandkringel auf dem Watt?', zh: '滩涂上一小圈一小圈的沙子是什么？', en: 'What are the little coils of sand on the tidal flats?' },
          options: [
            { de: 'Eier von Muscheln', zh: '贝类的卵', en: 'eggs of shellfish' },
            { de: 'Spuren von Regentropfen', zh: '雨滴的痕迹', en: 'marks of raindrops' },
            { de: 'Kot von Wattwürmern', zh: '海蚯蚓的粪便', en: 'droppings of lugworms' }
          ],
          answer: 2,
          explain: { de: 'Es ist fast reiner, sauberer Sand.', zh: '几乎是纯净的沙子。', en: 'It is almost pure, clean sand.' }
        }
      ]
    }
  ]
});
