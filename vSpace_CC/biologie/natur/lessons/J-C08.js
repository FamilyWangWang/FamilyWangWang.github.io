/* J-C08 · Wie kommt das Wasser in den Wipfel? / 水怎样到达树梢？ / How does water get to the treetop? */
Lab.lesson({
  id: 'J-C08',
  requires: [{ src: 'sims/saft3d.js', module: true }],
  sim: () => Sims.saft3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zug', antrieb: 'kapillar', baum: 'buche', hide: true, locked: ['antrieb', 'baum'] },
      text: {
        de: 'Eine Buche verbraucht an einem heißen Tag rund **400 Liter** Wasser, mehr als zwei Badewannen. Alles muss von den Wurzeln in den Wipfel, 30 m hoch. Ein Herz oder eine Pumpe hat der Baum nicht.\n\nIm Holz laufen feine Röhren, die **Gefäße**, dünner als ein Haar. Wie steigt das Wasser darin hinauf?',
        zh: '一棵山毛榉在炎热的一天要用掉约 **400 升**水，比两浴缸还多。这些水都要从根部升到 30 m 高的树梢。树没有心脏，也没有水泵。\n\n木材里有许多细管，叫**导管**，比头发还细。水是怎样在里面上升的呢？',
        en: 'A beech uses about **400 litres** of water on a hot day, more than two bathtubs. All of it has to get from the roots to the top, 30 m up. The tree has no heart and no pump.\n\nFine tubes run through the wood, the **vessels**, thinner than a hair. How does the water rise in them?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zug', antrieb: 'kapillar', baum: 'apfel', reset: true, locked: ['antrieb'] },
      text: {
        de: 'In engen Röhren klettert Wasser von selbst ein Stück hoch. Reicht das für den **Apfelbaum**? Und für die **Buche**?',
        zh: '在细管里，水会自己往上爬一段。这对**苹果树**够吗？对**山毛榉**呢？',
        en: 'In narrow tubes water climbs up a little by itself. Is that enough for the **apple tree**? And for the **beech**?'
      },
      goal: s => s.seen.includes('z:kapillar:apfel') && s.seen.includes('z:kapillar:buche'),
      done: {
        de: 'Nein. In einer Röhre von 0,04 mm Durchmesser steigt Wasser nur etwa **0,7 m**, egal wie hoch der Baum ist. Das genügt einer Tulpe, aber keinem Baum.',
        zh: '不够。在直径 0.04 mm 的管子里，水只能升高约 **0.7 m**，和树有多高无关。郁金香够用，树可不行。',
        en: 'No. In a tube 0.04 mm across water rises only about **0.7 m**, no matter how tall the tree is. That is enough for a tulip but not for any tree.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zug', antrieb: 'pumpe', baum: 'buche', hide: true, locked: ['antrieb', 'baum'] },
      text: {
        de: 'Du setzt oben auf ein 30 m langes Rohr die **beste Vakuumpumpe** der Welt. Unten steht das Rohr in einem offenen Wasserbecken. Wie hoch steigt das Wasser?',
        zh: '你在 30 m 长的管子顶端装上世界上**最好的真空泵**，管子下端插在敞开的水池里。水能升多高？',
        en: 'On top of a pipe 30 m long you put the **best vacuum pump** in the world. At the bottom the pipe stands in an open basin of water. How high does the water rise?'
      },
      options: [
        { de: 'bis ganz nach oben, 30 m', zh: '一直到顶，30 m', en: 'right to the top, 30 m' },
        { de: 'nur etwa 10 m', zh: '只有大约 10 m', en: 'only about 10 m' },
        { de: 'gar nicht', zh: '完全不上升', en: 'not at all' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zug', antrieb: 'pumpe', baum: 'buche', reset: true },
      text: {
        de: 'Prüfe die **Pumpe an der Buche**. Teste danach die **verdunstenden Blätter** an der Buche und am **Mammutbaum**.',
        zh: '在**山毛榉上试试真空泵**。然后在山毛榉和**巨杉**上试试**叶子蒸腾**。',
        en: 'Check the **pump on the beech**. Then test the **evaporating leaves** on the beech and on the **redwood**.'
      },
      goal: s => s.seen.includes('z:pumpe:buche') && s.seen.includes('z:blatt:buche') && s.seen.includes('z:blatt:mammut'),
      done: {
        de: 'Die Pumpe schafft 10 m: Eigentlich drückt der **Luftdruck** das Wasser von unten hoch, und mehr als 10 m kann er nicht. Die Blätter dagegen **ziehen**. Die Wasserteilchen hängen in den feinen Röhren aneinander wie eine Kette. Verdunstet oben eines, rückt die ganze Kette nach.',
        zh: '真空泵只能到 10 m：其实是**大气压**从下面把水顶上去，它最多只能顶 10 m。叶子却是在**拉**。水分子在细管里手拉手，像一条链子。上面蒸发掉一个，整条链子就跟着往上移。',
        en: 'The pump manages 10 m: it is really the **air pressure** that pushes the water up from below, and it cannot do more than 10 m. The leaves, however, **pull**. In the fine tubes the water particles cling together like a chain. If one evaporates at the top, the whole chain moves up.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tag', uhr: 0, wetter: 'sonne', hide: true, locked: ['uhr', 'wetter'] },
      text: {
        de: 'Wird an einem Strohhalm sehr stark gezogen, zieht er sich zusammen. Wann ist ein Baumstamm im Sommer am **dünnsten**?',
        zh: '用力吸吸管，它会缩扁。夏天，树干什么时候**最细**？',
        en: 'If you suck very hard on a straw, it contracts. When is a tree trunk **thinnest** in summer?'
      },
      options: [
        { de: 'nachts um 3 Uhr', zh: '夜里 3 点', en: 'at 3 o’clock at night' },
        { de: 'mittags bei Sonne', zh: '晴天的中午', en: 'at midday in the sun' },
        { de: 'Er ist immer gleich dick.', zh: '粗细一直不变。', en: 'It is always equally thick.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tag', uhr: 0, wetter: 'sonne', reset: true },
      text: {
        de: 'Suche bei Sonne die Stunde mit dem **stärksten Wasserstrom**. Sieh dir dieselbe Stunde dann bei **Regen** an.',
        zh: '在晴天找出**水流最大**的时刻。然后看看**下雨**时的同一时刻。',
        en: 'In the sun, look for the hour with the **strongest water flow**. Then look at the same hour in the **rain**.'
      },
      goal: s => s.seen.includes('u:13:sonne') && s.seen.includes('u:13:regen'),
      done: {
        de: 'Um **13 Uhr** fließen 40 Liter pro Stunde, und der Stamm ist 0,2 mm dünner als nachts. Forscher messen das mit feinen Fühlern an der Rinde. Bei Regen ist die Luft feucht: Kaum etwas verdunstet, kaum etwas wird gezogen.',
        zh: '**13 点**时每小时流过 40 升，树干比夜里细 0.2 mm。研究人员用装在树皮上的精密探头测量这个变化。下雨时空气潮湿：几乎没有蒸发，也就几乎没有拉力。',
        en: 'At **1 p.m.** 40 litres per hour flow, and the trunk is 0.2 mm thinner than at night. Researchers measure this with fine sensors on the bark. In the rain the air is moist: hardly anything evaporates, hardly anything is pulled.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tag', uhr: 13, wetter: 'sonne', locked: ['uhr', 'wetter'] },
      text: {
        de: 'Die Sonne treibt also die Wasserleitung des Baums an, und das kostet ihn selbst keine Kraft. Ein Risiko bleibt: Bei großer Trockenheit kann die Kette **reißen**. Dann entsteht eine Luftblase, und die Röhre ist verstopft. Mit empfindlichen Mikrofonen kann man das Knacken hören.\n\nDeshalb schließen Bäume bei Dürre ihre Spaltöffnungen.',
        zh: '所以是太阳在驱动树的“自来水管”，树自己不用花力气。但有一个风险：特别干旱时，水链会**断裂**，管子里出现气泡，就堵住了。用灵敏的麦克风能听见断裂的咔哒声。\n\n因此，树在干旱时会关闭气孔。',
        en: 'So the Sun drives the water supply of the tree, and it costs the tree itself no effort. One risk remains: in a severe drought the chain can **break**. Then an air bubble forms, and the tube is blocked. With sensitive microphones you can hear the clicking.\n\nThat is why trees close their stomata in a drought.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was treibt das Wasser im Baum nach oben?', zh: '树里的水靠什么往上走？', en: 'What drives the water up in a tree?' },
          options: [
            { de: 'ein pumpendes Organ in der Wurzel', zh: '根里一个会泵水的器官', en: 'a pumping organ in the root' },
            { de: 'der Wind, der den Stamm bewegt', zh: '摇动树干的风', en: 'the wind that moves the trunk' },
            { de: 'die Verdunstung in den Blättern', zh: '叶子的蒸腾', en: 'the evaporation in the leaves' }
          ],
          answer: 2,
          explain: { de: 'Der Zug von oben überträgt sich bis in die Wurzeln.', zh: '上面的拉力一直传到根部。', en: 'The pull from above is passed on right down to the roots.' }
        },
        {
          q: { de: 'Warum verliert eine Buche im Winter kaum Wasser?', zh: '山毛榉冬天为什么几乎不失水？', en: 'Why does a beech lose hardly any water in winter?' },
          options: [
            { de: 'Weil sie keine Blätter hat.', zh: '因为没有叶子。', en: 'Because it has no leaves.' },
            { de: 'Weil ihre Wurzeln absterben.', zh: '因为根死了。', en: 'Because its roots die.' },
            { de: 'Weil das Holz im Winter dichter ist.', zh: '因为木材在冬天更密实。', en: 'Because the wood is denser in winter.' }
          ],
          answer: 0,
          explain: { de: 'Ohne Blätter gibt es fast keine Verdunstung.', zh: '没有叶子，几乎就没有蒸腾。', en: 'Without leaves there is almost no evaporation.' }
        },
        {
          q: {
            de: 'Ein Brunnen ist 15 m tief. Kann eine Saugpumpe oben am Rand das Wasser heben?',
            zh: '一口井深 15 m。装在井口的抽吸泵能把水抽上来吗？',
            en: 'A well is 15 m deep. Can a suction pump at the top edge lift the water?'
          },
          options: [
            { de: 'Ja, wenn der Motor stark genug ist.', zh: '能，只要电机够强。', en: 'Yes, if the motor is strong enough.' },
            { de: 'Nein, Saugen reicht höchstens 10 m weit.', zh: '不能，抽吸最多只能到 10 m。', en: 'No, suction reaches at most 10 m.' },
            { de: 'Ja, wenn das Rohr sehr dünn ist.', zh: '能，只要管子很细。', en: 'Yes, if the pipe is very thin.' }
          ],
          answer: 1,
          explain: {
            de: 'Man muss die Pumpe unten ins Wasser setzen, dann drückt sie.',
            zh: '得把泵放到下面的水里，让它往上压。',
            en: 'You have to put the pump down into the water, then it pushes.'
          }
        }
      ]
    }
  ]
});
