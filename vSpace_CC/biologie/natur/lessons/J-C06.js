/* J-C06 · Der See im Jahreslauf: Atmen und Umkippen / 湖泊的一年：呼吸与“翻塘” / A lake through the year: breathing and dying */
Lab.lesson({
  id: 'J-C06',
  requires: [{ src: 'sims/see3d.js', module: true }],
  sim: () => Sims.see3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'jahr', zeit: 's', reset: true, locked: ['zeit'] },
      text: {
        de: 'Ein See, 20 m tief, aufgeschnitten. Es ist Sommer: Oben kannst du baden, unten ist es kalt wie im Kühlschrank.\n\nWarmes Wasser ist leichter und schwimmt auf dem kalten. Dazwischen liegt die **Sprungschicht**. Sie wirkt wie ein Deckel. Der Sauerstoff aus der Luft kommt nicht mehr nach unten.',
        zh: '一个 20 m 深的湖，切开来看。现在是夏天：上面可以游泳，下面冷得像冰箱。\n\n暖水较轻，浮在冷水上面。中间是**温跃层**，它像一个盖子，空气中的氧气到不了下面。',
        en: 'A lake, 20 m deep, cut open. It is summer: at the top you can swim, at the bottom it is as cold as in a fridge.\n\nWarm water is lighter and floats on the cold. Between them lies the **thermocline**. It works like a lid. Oxygen from the air no longer gets down.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'jahr', zeit: 's', reset: true },
      text: {
        de: 'Geh durch alle vier Jahreszeiten. Wann ist der See **überall gleich warm**?',
        zh: '把四个季节都看一遍。什么时候湖水**处处一样暖**？',
        en: 'Go through all four seasons. When is the lake **equally warm everywhere**?'
      },
      goal: s => ['w', 'f', 's', 'h'].every(x => s.seen.includes('j:' + x)),
      done: {
        de: 'Im Frühling und im Herbst. Dann fehlt der Deckel, und der Wind rührt das Wasser bis zum Grund um. Der See „atmet“: Sauerstoff kommt hinunter, Nährstoffe kommen herauf. Im Winter ist es unten am wärmsten, weil Wasser bei 4 °C am schwersten ist.',
        zh: '春天和秋天。那时没有“盖子”，风能把水一直搅到湖底。湖在“呼吸”：氧气下去，养分上来。冬天湖底最暖，因为水在 4 °C 时最重。',
        en: 'In spring and autumn. Then the lid is missing, and the wind stirs the water down to the bottom. The lake "breathes": oxygen goes down, nutrients come up. In winter it is warmest at the bottom because water is heaviest at 4 °C.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'jahr', zeit: 'w', hide: true, locked: ['zeit'] },
      text: {
        de: 'Es ist Winter, der See trägt Eis. Wo sammeln sich die Fische?',
        zh: '冬天，湖面结了冰。鱼聚集在哪里？',
        en: 'It is winter, the lake is covered with ice. Where do the fish gather?'
      },
      options: [
        { de: 'dicht unter dem Eis, wo Licht ist', zh: '紧贴冰下，因为有光', en: 'just below the ice, where there is light' },
        { de: 'nahe am Grund, dort sind es 4 °C', zh: '靠近湖底，那里有 4 °C', en: 'near the bottom, where it is 4 °C' },
        { de: 'Sie frieren ein und tauen im Frühling auf.', zh: '冻住，春天再化开', en: 'They freeze and thaw out in spring.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'duenger', naehr: 'k', reset: true },
      text: {
        de: 'Nun läuft **Dünger** von den Feldern in den See. Erhöhe die Nährstoffe Schritt für Schritt. Achte auf die weiße Scheibe: Bis dorthin kann man sehen.',
        zh: '现在田里的**肥料**流进湖里。一步步增加养分。注意那个白色圆盘：它表示能看到多深。',
        en: 'Now **fertiliser** runs from the fields into the lake. Raise the nutrients step by step. Watch the white disc: it shows how deep you can see.'
      },
      goal: s => ['k', 'm', 'v'].every(x => s.seen.includes('d:' + x)),
      done: {
        de: 'Aus klarem Wasser wird eine grüne Suppe. Die Algen nehmen den Pflanzen am Grund das Licht weg. Am Ende ist unten kein Sauerstoff mehr da, und die Fische sterben: Der See ist **umgekippt**.',
        zh: '清水变成了绿汤。藻类抢走了湖底植物的光。最后湖底没有氧气了，鱼死了：湖“**翻塘**”了。',
        en: 'Clear water turns into green soup. The algae take the light from the plants at the bottom. In the end there is no oxygen left down there, and the fish die: the lake has **collapsed**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'duenger', naehr: 'v', hide: true, locked: ['naehr'] },
      text: {
        de: 'Algen machen bei Tag selbst **Sauerstoff**. Trotzdem fehlt er am Ende am Grund. Wer hat ihn verbraucht?',
        zh: '藻类白天自己会制造**氧气**，可最后湖底却没有氧气。是谁用掉了它？',
        en: 'Algae make **oxygen** themselves during the day. Even so, in the end it is missing at the bottom. Who has used it up?'
      },
      options: [
        { de: 'Bakterien, die tote Algen zersetzen', zh: '分解死藻的细菌', en: 'bacteria that break down dead algae' },
        { de: 'die Fische, weil sie so viel fressen', zh: '鱼，因为它们吃得太多', en: 'the fish, because they eat so much' },
        { de: 'der Dünger selbst', zh: '肥料本身', en: 'the fertiliser itself' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'duenger', naehr: 'v', reset: true },
      text: {
        de: 'Rette den See: Senke die Nährstoffe wieder, bis man **8 m** tief sehen kann.',
        zh: '拯救这个湖：把养分降下来，直到能看到 **8 m** 深。',
        en: 'Save the lake: lower the nutrients again until you can see **8 m** deep.'
      },
      goal: s => s.seen.includes('d:v') && s.seen.includes('d:k'),
      done: {
        de: 'Im Modell geht das sofort. Ein echter See braucht Jahrzehnte, weil im Schlamm noch viel Phosphat steckt. Beim Bodensee hat es geklappt: Kläranlagen und Waschmittel ohne Phosphat machten ihn wieder klar.',
        zh: '模型里立刻见效。真正的湖需要几十年，因为淤泥里还存着很多磷酸盐。博登湖成功了：污水处理厂和无磷洗衣粉让它重新变清。',
        en: 'In the model this works at once. A real lake needs decades because a lot of phosphate is still stored in the mud. Lake Constance succeeded: sewage works and washing powder without phosphate made it clear again.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahr', zeit: 'f', locked: ['zeit'] },
      text: {
        de: 'Ein See ist ein **Ökosystem**: Lebewesen und ihre Umgebung hängen voneinander ab. Algen sind die Erzeuger, Wasserflöhe und Fische die Verbraucher, Bakterien am Grund die Zersetzer.\n\nVerändert man eine Stelle, reagiert das ganze Netz. Meist gibt es einen Punkt, ab dem es sehr schnell geht.',
        zh: '湖是一个**生态系统**：生物和环境互相依存。藻类是生产者，水蚤和鱼是消费者，湖底的细菌是分解者。\n\n改变一处，整张网都会有反应。通常有一个临界点，过了它，变化就非常快。',
        en: 'A lake is an **ecosystem**: living things and their surroundings depend on each other. Algae are the producers, water fleas and fish the consumers, bacteria at the bottom the decomposers.\n\nIf you change one place, the whole web reacts. Usually there is a point beyond which it goes very fast.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum mischt der Wind einen tiefen See im Sommer nicht bis zum Grund?',
            zh: '夏天，风为什么不能把深湖一直搅到底？',
            en: 'Why does the wind not mix a deep lake down to the bottom in summer?'
          },
          options: [
            { de: 'Im Sommer weht kein Wind.', zh: '夏天没有风。', en: 'There is no wind in summer.' },
            { de: 'Die Fische halten das Wasser fest.', zh: '鱼把水稳住了。', en: 'The fish hold the water in place.' },
            {
              de: 'Das leichte warme Wasser bleibt oben auf dem schweren kalten.',
              zh: '较轻的暖水一直浮在较重的冷水上面。',
              en: 'The light warm water stays on top of the heavy cold water.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Nur wenn alles gleich warm ist, lässt sich der See leicht umrühren.',
            zh: '只有处处温度相同时，湖水才容易被搅动。',
            en: 'Only when everything is equally warm can the lake be stirred easily.'
          }
        },
        {
          q: { de: 'Was ist die richtige Reihenfolge beim Umkippen?', zh: '“翻塘”的正确顺序是什么？', en: 'What is the correct order when a lake collapses?' },
          options: [
            {
              de: 'Dünger, viele Algen, tote Algen, Bakterien verbrauchen Sauerstoff, Fische sterben',
              zh: '肥料、大量藻类、藻类死亡、细菌耗尽氧气、鱼死亡',
              en: 'fertiliser, many algae, dead algae, bacteria use up oxygen, fish die'
            },
            { de: 'Fische sterben, Dünger, Bakterien, viele Algen', zh: '鱼死亡、肥料、细菌、大量藻类', en: 'fish die, fertiliser, bacteria, many algae' },
            { de: 'viele Algen, Dünger, viel Sauerstoff am Grund', zh: '大量藻类、肥料、湖底氧气充足', en: 'many algae, fertiliser, lots of oxygen at the bottom' }
          ],
          answer: 0,
          explain: {
            de: 'Der Dünger steht am Anfang, der Sauerstoffmangel am Ende der Kette.',
            zh: '链条的开头是肥料，结尾是缺氧。',
            en: 'The fertiliser stands at the start, the lack of oxygen at the end of the chain.'
          }
        },
        {
          q: { de: 'Warum gefriert ein tiefer See nicht von unten nach oben zu?', zh: '深湖为什么不会从下往上结冰？', en: 'Why does a deep lake not freeze from the bottom up?' },
          options: [
            { de: 'Unten ist es zu dunkel zum Gefrieren.', zh: '下面太暗，结不了冰。', en: 'It is too dark to freeze down there.' },
            {
              de: 'Wasser von 4 °C ist am schwersten und liegt unten, Eis schwimmt.',
              zh: '4 °C 的水最重，沉在下面，冰则浮起来。',
              en: 'Water at 4 °C is heaviest and lies at the bottom, ice floats.'
            },
            { de: 'Die Fische wärmen das Wasser.', zh: '鱼把水焐热了。', en: 'The fish warm the water.' }
          ],
          answer: 1,
          explain: { de: 'Darum überleben Fische den Winter unter dem Eis.', zh: '所以鱼能在冰下过冬。', en: 'That is why fish survive the winter under the ice.' }
        }
      ]
    }
  ]
});
