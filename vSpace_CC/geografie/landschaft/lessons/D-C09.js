/* D-C09 · Permafrost: Boden aus Eis / 永久冻土：冰做的大地 / Permafrost: ground made of ice */
Lab.lesson({
  id: 'D-C09',
  requires: [{ src: 'sims/permafrost3d.js', module: true }],
  sim: () => Sims.permafrost3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'boden', zeit: 0, warm: 0, reset: true, locked: ['zeit', 'warm'] },
      text: {
        de: 'Sibirien im April: Der Boden ist gefroren, und zwar nicht nur oben. Hier geht das Eis Hunderte Meter tief, seit der letzten Eiszeit.\n\nBoden, der mindestens zwei Jahre am Stück gefroren bleibt, heißt **[[permafrost|Permafrost]]**. Er liegt unter etwa einem Zehntel bis einem Fünftel der Landfläche der Nordhalbkugel.',
        zh: '四月的西伯利亚：大地冻着，而且不只是表面。这里的冰深达几百米，从上一次冰期一直保存到现在。\n\n连续至少两年保持冻结的土地，叫**[[permafrost]]**。它分布在北半球大约十分之一到五分之一的陆地下面。',
        en: 'Siberia in April: the ground is frozen, and not only at the top. Here the ice goes hundreds of metres deep, dating from the last ice age.\n\nGround that stays frozen for at least two years in a row is called **[[permafrost]]**. It lies under roughly a tenth to a fifth of the land in the northern hemisphere.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'boden', zeit: 0, warm: 0, reset: true, locked: ['warm'] },
      text: {
        de: 'Geh durch das Jahr bis zum Dezember. Wie tief taut der Boden **höchstens** auf?',
        zh: '从四月走到十二月。土地**最多**融化到多深？',
        en: 'Go through the year until December. How deep does the ground thaw **at most**?'
      },
      goal: s => [1, 2, 3, 4].every(z => s.seen.includes(`b:${z}:0`)),
      done: {
        de: 'Im September sind es 1,1 m, danach friert alles wieder zu. Nur in dieser **Auftauschicht** können Pflanzen wurzeln. Das Schmelzwasser kann nicht versickern, denn darunter liegt Eis. Darum ist die Tundra im Sommer voller Tümpel, obwohl dort wenig Regen fällt.',
        zh: '九月最深，1.1 m，之后又全部冻上。植物只能在这层**活动层**里扎根。融水渗不下去，因为下面是冰。所以苔原虽然雨水很少，夏天却到处是水洼。',
        en: 'In September it is 1.1 m, then everything freezes again. Only in this **active layer** can plants take root. The meltwater cannot seep away, because there is ice underneath. That is why the tundra is full of ponds in summer although little rain falls there.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'haus', bau: 'b', jahre: 0, hide: true, locked: ['bau', 'jahre'] },
      text: {
        de: 'Jemand baut ein warmes Haus direkt auf den gefrorenen Boden. Was geschieht in 30 Jahren?',
        zh: '有人把一栋温暖的房子直接建在冻土上。30 年后会怎样？',
        en: 'Somebody builds a warm house directly on the frozen ground. What happens in 30 years?'
      },
      options: [
        { de: 'Es steht felsenfest, Eis ist ja hart.', zh: '稳如磐石，冰很硬嘛。', en: 'It stands like a rock, ice is hard after all.' },
        { de: 'Der Boden friert unter dem Haus noch tiefer.', zh: '房子下面冻得更深。', en: 'The ground under the house freezes even deeper.' },
        { de: 'Es sinkt ein und wird schief.', zh: '下沉并倾斜。', en: 'It sinks and tilts.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'haus', bau: 'b', jahre: 0, reset: true },
      text: {
        de: 'Lass das Haus **30 Jahre** auf dem Boden stehen. Baue es dann auf **Pfähle** und warte wieder 30 Jahre.',
        zh: '让房子在地面上待 **30 年**。然后把它建在**桩子**上，再等 30 年。',
        en: 'Let the house stand on the ground for **30 years**. Then build it on **piles** and wait another 30 years.'
      },
      goal: s => s.seen.includes('h:b:30') && s.seen.includes('h:p:30'),
      done: {
        de: 'Auf dem Boden taut die Heizung eine 5 m tiefe Schüssel auf, und das Haus sinkt 60 cm ein. Auf Pfählen bläst kalte Winterluft unter dem Haus hindurch, der Boden bleibt gefroren. So stehen in Sibirien ganze Städte auf Pfählen. Auch Leitungen laufen dort über der Erde.',
        zh: '建在地面上时，暖气把下面融出一个 5 m 深的“碗”，房子下沉 60 cm。建在桩子上时，冬天的冷风从房子底下吹过，地面一直冻着。西伯利亚有整座整座的城市建在桩子上，管道也架在地面以上。',
        en: 'On the ground the heating thaws a bowl 5 m deep, and the house sinks by 60 cm. On piles the cold winter air blows underneath the house, and the ground stays frozen. In Siberia whole cities stand on piles like this. Pipes run above the ground there too.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'boden', zeit: 3, warm: 0, hide: true, locked: ['zeit', 'warm'] },
      text: {
        de: 'Im Boden steckt altes Pflanzenmaterial, das seit Jahrtausenden tiefgekühlt ist. Was geschieht damit, wenn der Boden auftaut?',
        zh: '土里有几千年来一直冰冻着的古老植物残体。土地融化后，它们会怎样？',
        en: 'The ground contains old plant material that has been deep-frozen for thousands of years. What happens to it when the ground thaws?'
      },
      options: [
        { de: 'Bakterien zersetzen es, dabei entstehen Treibhausgase.', zh: '细菌把它分解，产生温室气体。', en: 'Bacteria decompose it, producing greenhouse gases.' },
        { de: 'Es wird zu Stein.', zh: '变成石头。', en: 'It turns to stone.' },
        { de: 'Es bleibt, wie es ist.', zh: '保持原样。', en: 'It stays as it is.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'boden', zeit: 3, warm: 0, reset: true, locked: ['zeit'] },
      text: {
        de: 'Es ist September. Vergleiche das Klima von früher mit **+2 °C** und **+4 °C**. Wie tief taut es jetzt?',
        zh: '现在是九月。比较从前的气候与 **+2 °C**、**+4 °C**。各融化到多深？',
        en: 'It is September. Compare the climate of the past with **+2 °C** and **+4 °C**. How deep does it thaw now?'
      },
      goal: s => [0, 2, 4].every(q => s.seen.includes('b:3:' + q)),
      done: {
        de: '1,1 m, dann 1,5 m, dann 2,2 m: Bei +4 °C taut doppelt so viel. Bakterien wachen auf und bilden [[co2]] und Methan. Diese Gase erwärmen die Erde weiter, und noch mehr Boden taut. So etwas heißt **Rückkopplung**: Die Folge verstärkt ihre eigene Ursache.',
        zh: '1.1 m、1.5 m、2.2 m：升温 4 °C 时，融化深度变成两倍。细菌苏醒，产生[[co2]]和甲烷。这些气体使地球继续变暖，更多的土地融化。这叫**反馈**：结果反过来加强了自己的原因。',
        en: '1.1 m, then 1.5 m, then 2.2 m: at +4 °C twice as much thaws. Bacteria wake up and produce [[co2]] and methane. These gases warm the Earth further, and even more ground thaws. This is called **feedback**: the effect strengthens its own cause.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'haus', bau: 'p', jahre: 30, locked: ['bau', 'jahre'] },
      text: {
        de: 'Permafrost gibt es auch in den Alpen. Auf der Zugspitze hält Eis in den Felsspalten den Gipfel zusammen. Wo es taut, können Felsen abstürzen. Fachleute messen deshalb die Temperatur tief im Berg.\n\nIn Sibirien gibt der Boden Mammuts frei, manche noch mit Fell. Sie lagen dort seit über 10 000 Jahren wie in einer Tiefkühltruhe.',
        zh: '阿尔卑斯山也有永久冻土。在楚格峰，岩石裂缝里的冰把山顶“粘”在一起。冰一融化，岩石就可能崩落，所以专家在山体深处测量温度。\n\n在西伯利亚，大地里露出了猛犸象，有的还带着毛。它们像在冷冻柜里一样，躺了一万多年。',
        en: 'There is permafrost in the Alps too. On the Zugspitze ice in the cracks of the rock holds the summit together. Where it thaws, rocks can fall. So experts measure the temperature deep inside the mountain.\n\nIn Siberia the ground releases mammoths, some still with their fur. They lay there for more than 10,000 years as if in a freezer.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum ist die Tundra im Sommer so nass, obwohl es wenig regnet?',
            zh: '苔原夏天雨水不多，为什么却那么湿？',
            en: 'Why is the tundra so wet in summer although it rains little?'
          },
          options: [
            { de: 'Das Meer dringt ein.', zh: '海水渗进来了。', en: 'The sea seeps in.' },
            { de: 'Das Eis im Boden lässt kein Wasser versickern.', zh: '地下的冰不让水渗下去。', en: 'The ice in the ground does not let water seep away.' },
            { de: 'Die Pflanzen geben Wasser ab.', zh: '植物放出水。', en: 'The plants give off water.' }
          ],
          answer: 1,
          explain: { de: 'Der Permafrost wirkt wie der Boden einer Badewanne.', zh: '永久冻土就像浴缸的底。', en: 'The permafrost acts like the bottom of a bathtub.' }
        },
        {
          q: { de: 'Warum stehen Häuser dort auf Pfählen?', zh: '那里的房子为什么建在桩子上？', en: 'Why do houses there stand on piles?' },
          options: [
            { de: 'damit die Hauswärme den Boden nicht auftaut', zh: '免得房子的热量把土地融化', en: 'so that the heat of the house does not thaw the ground' },
            { de: 'wegen der Bären', zh: '为了防熊', en: 'because of the bears' },
            { de: 'damit die Aussicht besser ist', zh: '为了视野更好', en: 'so that the view is better' }
          ],
          answer: 0,
          explain: { de: 'Kalte Luft strömt darunter hindurch und führt die Wärme ab.', zh: '冷空气从下面流过，把热量带走。', en: 'Cold air flows underneath and carries the heat away.' }
        },
        {
          q: { de: 'Welcher Ablauf ist eine Rückkopplung, die sich selbst verstärkt?', zh: '哪个过程是自我加强的反馈？', en: 'Which sequence is a feedback that strengthens itself?' },
          options: [
            { de: 'Es schneit, dann scheint die Sonne.', zh: '下雪，然后出太阳。', en: 'It snows, then the Sun shines.' },
            { de: 'Das Haus wird geheizt, dann wird das Fenster geöffnet.', zh: '给房子供暖，然后开窗。', en: 'The house is heated, then the window is opened.' },
            {
              de: 'Boden taut, Gase entweichen, es wird wärmer, mehr Boden taut.',
              zh: '土地融化、气体逸出、气温升高、更多土地融化。',
              en: 'Ground thaws, gases escape, it gets warmer, more ground thaws.'
            }
          ],
          answer: 2,
          explain: { de: 'Am Ende steht mehr von dem, womit es begann.', zh: '最后得到的，是更多的“开头那件事”。', en: 'At the end there is more of what it began with.' }
        }
      ]
    }
  ]
});
