/* M-C42 · Rauchfahne und Regenspur: den Wind aus einem Bild lesen / 烟迹和雨痕：从图里读出风 / Smoke trail and rain streaks: reading the wind from a picture */
Lab.lesson({
  id: 'M-C42',
  requires: [{ src: 'sims/wind3d.js', module: true }],
  sim: () => Sims.wind3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'rauch', wx: 0, wy: 0, b: 1 },
      text: {
        de: 'Ein Schiff fährt mit **4 m/s** nach Osten. Es ist windstill. Die Rauchwolken bleiben in der Luft stehen, das Schiff fährt unter ihnen weg. Darum zieht die Fahne nach **hinten**.\n\nJetzt kommt Wind dazu. Jede Wolke fliegt mit dem Wind, das Schiff fährt weiter.',
        zh: '一艘船以 **4 m/s** 向东行驶，没有风。烟团停在空中，船从下面开走，所以烟迹拖在**后面**。\n\n现在加上风。每个烟团随风飘，船继续开。',
        en: 'A ship sails east at **4 m/s**. There is no wind. The puffs of smoke stay in the air, the ship moves away below them. So the trail points **backwards**.\n\nNow wind is added. Every puff flies with the wind, the ship sails on.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rauch', wx: 4, wy: 0, b: 1, hide: true, locked: ['wx', 'wy', 'b'] },
      text: {
        de: 'Das Schiff fährt mit 4 m/s nach Osten, der Wind weht mit 4 m/s **ebenfalls nach Osten**. Wie sieht der Rauch vom Ufer aus?',
        zh: '船以 4 m/s 向东，风也以 4 m/s **向东**吹。从岸上看，烟是什么样？',
        en: 'The ship sails east at 4 m/s, the wind also blows **towards the east** at 4 m/s. What does the smoke look like from the shore?'
      },
      options: [
        { de: 'Er zieht doppelt so weit nach hinten.', zh: '向后拖得两倍远。', en: 'It trails back twice as far.' },
        { de: 'Er steigt senkrecht über dem Schiff auf.', zh: '在船的正上方笔直上升。', en: 'It rises straight up above the ship.' },
        { de: 'Er zieht nach vorn.', zh: '飘向前方。', en: 'It points forwards.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rauch', wx: 0, wy: 0, b: 1, reset: true },
      text: {
        de: 'Die Fahne zeigt also **Wind minus Schiff**. Stelle Wind mit **4 m/s nach Osten** ein. Ändere dann zusätzlich den Anteil nach Norden auf **6 m/s**.',
        zh: '所以烟迹表示**风减去船**。先设风**向东 4 m/s**，再把向北的分量也调到 **6 m/s**。',
        en: 'So the trail shows **wind minus ship**. Set wind of **4 m/s towards the east**. Then also change the part towards the north to **6 m/s**.'
      },
      goal: s => s.seen.includes('w:4:0') && s.seen.includes('w:4:6'),
      done: {
        de: 'Mit 4 m/s nach Osten und 6 m/s nach Norden zeigt die Fahne genau nach **Norden**, obwohl der Wind schräg weht: 4 − 4 = 0 nach Osten, 6 nach Norden.\n\nAus **einer** Fahne kennt man nur ihre Richtung. Viele Winde passen dazu.',
        zh: '向东 4 m/s、向北 6 m/s 时，烟迹正指**北方**，而风其实是斜的：向东 4 − 4 = 0，向北 6。\n\n从**一条**烟迹只知道方向，符合的风有许多种。',
        en: 'With 4 m/s towards the east and 6 m/s towards the north the trail points exactly **north**, although the wind blows at a slant: 4 − 4 = 0 towards the east, 6 towards the north.\n\nFrom **one** trail you only know its direction. Many winds fit.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'rauch', wx: 0, wy: 0, b: 2, reset: true },
      text: {
        de: 'Ein Luftbild zeigt **zwei** Schiffe. Rot fährt mit 4 m/s nach Osten, Gelb mit 4 m/s nach Westen. Die rote Fahne zeigt genau nach **Norden**, die gelbe genau nach **Nordosten** (45°).\n\nFinde den Wind.',
        zh: '航拍图上有**两艘**船。红船以 4 m/s 向东，黄船以 4 m/s 向西。红船的烟迹正指**北**，黄船的正指**东北**（45°）。\n\n找出风。',
        en: 'An aerial photo shows **two** ships. Red sails east at 4 m/s, yellow sails west at 4 m/s. The red trail points exactly **north**, the yellow one exactly **north-east** (45°).\n\nFind the wind.'
      },
      goal: s => s.seen.includes('w:4:8'),
      done: {
        de: 'Aus der roten Fahne folgt: 4 m/s nach Osten. Für Gelb sind es dann 4 + 4 = 8 m/s nach Osten, und 45° verlangen ebenso viel nach Norden: **8 m/s**.\n\nDer Wind hat die Stärke 8,9 m/s. Zwei Bilder zusammen legen ihn eindeutig fest.',
        zh: '由红船的烟迹得：向东 4 m/s。对黄船就是向东 4 + 4 = 8 m/s，45° 要求向北也一样多：**8 m/s**。\n\n风速是 8.9 m/s。两幅图合起来就唯一确定了风。',
        en: 'From the red trail follows: 4 m/s towards the east. For yellow this is 4 + 4 = 8 m/s towards the east, and 45° requires just as much towards the north: **8 m/s**.\n\nThe wind has a speed of 8.9 m/s. Two pictures together fix it uniquely.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'regen', u: 8, w: 0 },
      text: {
        de: 'Dieselbe Idee hilft im Zug. Die Tropfen fallen im Modell mit **8 m/s** senkrecht. Wer mit 8 m/s fährt, sieht sie ebenso schnell nach hinten fliegen. Die Spuren sind um **45°** geneigt.\n\nWeht der Wind längs der Strecke, nimmt er die Tropfen mit.',
        zh: '同样的想法在火车里也管用。模型中雨滴以 **8 m/s** 竖直下落。以 8 m/s 行驶的人看到它们同样快地向后飞，所以雨痕倾斜 **45°**。\n\n如果风沿着铁路吹，就会带着雨滴走。',
        en: 'The same idea helps in a train. In the model the drops fall vertically at **8 m/s**. If you travel at 8 m/s, you see them fly backwards just as fast. The streaks are tilted by **45°**.\n\nIf the wind blows along the track, it carries the drops with it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'regen', u: 16, w: 0, hide: true, locked: ['u', 'w'] },
      text: {
        de: 'Der Zug fährt jetzt doppelt so schnell, mit **16 m/s**, ohne Wind. Um welchen Winkel sind die Spuren gegen die Senkrechte geneigt?',
        zh: '火车现在快一倍，**16 m/s**，没有风。雨痕与竖直方向成多大角？',
        en: 'The train now goes twice as fast, at **16 m/s**, without wind. By which angle are the streaks tilted from the vertical?'
      },
      options: [{ de: 'um etwa 63°', zh: '约 63°', en: 'by about 63°' }, { de: 'um 90°', zh: '90°', en: 'by 90°' }, { de: 'um etwa 55°', zh: '约 55°', en: 'by about 55°' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'regen', u: 10, w: 0, reset: true },
      text: {
        de: 'Ein Zug fährt mit **10 m/s** hin und mit 10 m/s zurück. Hin sind die Spuren um **27°** nach hinten geneigt, zurück um **63°**. Der Wind blieb gleich.\n\nFinde den Wind auf der **Hinfahrt**.',
        zh: '一列火车以 **10 m/s** 去，又以 10 m/s 回。去时雨痕向后倾斜 **27°**，回时 **63°**。风一直没变。\n\n找出**去程**时的风。',
        en: 'A train travels there at **10 m/s** and back at 10 m/s. On the way there the streaks are tilted back by **27°**, on the way back by **63°**. The wind stayed the same.\n\nFind the wind on the way **there**.'
      },
      goal: s => s.seen.includes('r:10:6'),
      done: {
        de: 'Rückenwind mit **6 m/s**: hin 10 − 6 = 4 m/s, zurück 10 + 6 = 16 m/s. 4 : 8 und 16 : 8 gehören zu 27° und 63°.\n\nAuch hier lösen zwei Messungen, was eine allein nicht kann.',
        zh: '顺风 **6 m/s**：去时 10 − 6 = 4 m/s，回时 10 + 6 = 16 m/s。4 : 8 和 16 : 8 正好对应 27° 和 63°。\n\n这里也是两次测量解决了一次做不到的事。',
        en: 'Tailwind of **6 m/s**: there 10 − 6 = 4 m/s, back 10 + 6 = 16 m/s. 4 : 8 and 16 : 8 belong to 27° and 63°.\n\nHere too two measurements solve what one alone cannot.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rauch', wx: -8, wy: 0, b: 2, hide: true, locked: ['wx', 'wy', 'b'] },
      text: {
        de: 'Der Wind weht mit **8 m/s nach Westen**. Rot fährt mit 4 m/s nach Osten, Gelb mit 4 m/s nach Westen. Wohin zeigt die Fahne von **Gelb**?',
        zh: '风以 **8 m/s 向西**吹。红船以 4 m/s 向东，黄船以 4 m/s 向西。**黄船**的烟迹指向哪里？',
        en: 'The wind blows **towards the west at 8 m/s**. Red sails east at 4 m/s, yellow west at 4 m/s. Where does the trail of **yellow** point?'
      },
      options: [
        { de: 'nach Osten, also nach hinten', zh: '向东，也就是向后', en: 'east, so backwards' },
        { de: 'sie steigt senkrecht auf', zh: '笔直上升', en: 'it rises straight up' },
        { de: 'nach Westen, also nach vorn', zh: '向西，也就是向前', en: 'west, so forwards' }
      ],
      answer: 2
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Radfahrer fährt mit 5 m/s nach Norden. Der Wind weht mit 5 m/s nach Osten. Aus welcher Richtung spürt er den Fahrtwind?',
            zh: '骑车人以 5 m/s 向北，风以 5 m/s 向东吹。他感到风从哪个方向来？',
            en: 'A cyclist rides north at 5 m/s. The wind blows towards the east at 5 m/s. From which direction does the rider feel the air coming?'
          },
          options: [
            { de: 'von links vorn', zh: '左前方', en: 'from the front left' },
            { de: 'von rechts hinten', zh: '右后方', en: 'from the back right' },
            { de: 'genau von vorn', zh: '正前方', en: 'exactly from the front' }
          ],
          answer: 0,
          explain: {
            de: 'Die Luft kommt ihm mit 5 m/s entgegen und gleichzeitig mit 5 m/s von Westen, also von links.',
            zh: '空气迎面以 5 m/s 来，同时从西边（左边）以 5 m/s 来。',
            en: 'The air comes towards the rider at 5 m/s and at the same time at 5 m/s from the west, so from the left.'
          }
        },
        {
          q: {
            de: 'Die Rauchfahne eines Schiffes zeigt genau nach hinten. Was weiß man sicher?',
            zh: '一艘船的烟迹正指向后方。能肯定什么？',
            en: 'The smoke trail of a ship points exactly backwards. What do you know for certain?'
          },
          options: [
            { de: 'Es ist windstill.', zh: '没有风。', en: 'There is no wind.' },
            { de: 'Es gibt keinen Wind quer zur Fahrt.', zh: '没有横向的风。', en: 'There is no wind across the direction of travel.' },
            { de: 'Der Wind kommt von vorn.', zh: '风从前面来。', en: 'The wind comes from the front.' }
          ],
          answer: 1,
          explain: {
            de: 'Auch Gegenwind oder schwacher Rückenwind lässt die Fahne nach hinten zeigen.',
            zh: '逆风或较弱的顺风也会让烟迹指向后方。',
            en: 'A headwind or a weak tailwind also lets the trail point backwards.'
          }
        },
        {
          q: {
            de: 'Regen fällt mit 6 m/s senkrecht, ein Auto fährt mit 6 m/s. Wie sieht die Fahrerin die Tropfen auf sich zukommen?',
            zh: '雨以 6 m/s 竖直落下，车以 6 m/s 行驶。司机看到雨滴怎样过来？',
            en: 'Rain falls vertically at 6 m/s, a car travels at 6 m/s. How does the driver see the drops coming?'
          },
          options: [
            { de: 'senkrecht von oben', zh: '从正上方', en: 'vertically from above' },
            { de: 'waagerecht von vorn', zh: '从正前方水平而来', en: 'horizontally from the front' },
            { de: 'schräg von vorn, um 45° geneigt', zh: '从前方斜着来，倾斜 45°', en: 'slanted from the front, tilted by 45°' }
          ],
          answer: 2,
          explain: { de: 'Abwärts und auf das Auto zu sind die Geschwindigkeiten gleich.', zh: '向下和迎面的速度相等。', en: 'Downwards and towards the car the speeds are equal.' }
        },
        {
          q: {
            de: 'Ein Zug fährt so, dass die Regenspuren trotz Wind senkrecht stehen. Was folgt?',
            zh: '有风时，火车上看到的雨痕却是竖直的。说明什么？',
            en: 'A train travels so that the rain streaks are vertical in spite of wind. What follows?'
          },
          options: [
            { de: 'Der Zug steht.', zh: '火车停着。', en: 'The train stands still.' },
            { de: 'Der Zug fährt so schnell wie der Wind längs der Strecke.', zh: '火车与沿铁路方向的风一样快。', en: 'The train is as fast as the wind along the track.' },
            { de: 'Die Tropfen fallen sehr langsam.', zh: '雨滴落得很慢。', en: 'The drops fall very slowly.' }
          ],
          answer: 1,
          explain: { de: 'Dann bewegen sich Zug und Tropfen waagerecht gleich schnell.', zh: '这时火车和雨滴在水平方向上一样快。', en: 'Then train and drops move equally fast horizontally.' }
        }
      ]
    }
  ]
});
