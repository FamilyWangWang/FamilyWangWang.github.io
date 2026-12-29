/* HT-B05 · Der Rennofen: Eisen aus roter Erde / 块炼炉：从红土里炼铁 / The bloomery: iron from red earth */
Lab.lesson({
  id: 'HT-B05',
  requires: [{ src: 'sims/rennofen3d.js', module: true }],
  sim: () => Sims.rennofen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'temp', t: 900, hide: true, locked: ['t'] },
      text: {
        de: 'Eisenerz ist überall: rote und braune Steine, die eigentlich Rost sind, also **Eisen mit Sauerstoff**. Seit etwa 800 v. Chr. stellten auch Menschen in Mitteleuropa daraus Eisen her.\n\nSie füllten einen Schacht aus Lehm mit **Holzkohle** und **Erz** und bliesen Luft hinein. Die Kohle heizt und holt zugleich den Sauerstoff aus dem Erz.',
        zh: '铁矿石到处都有：红色、褐色的石头，其实就是铁锈，也就是**铁和氧**。大约从公元前 800 年起，中欧的人也开始用它炼铁。\n\n他们在黏土筑的炉筒里装上**木炭**和**矿石**，往里鼓风。木炭既提供热量，又把矿石里的氧夺走。',
        en: 'Iron ore is everywhere: red and brown stones that are really rust, that is **iron with oxygen**. From about 800 BC people in central Europe too made iron from it.\n\nThey filled a shaft of clay with **charcoal** and **ore** and blew air into it. The charcoal heats and at the same time takes the oxygen out of the ore.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'temp', t: 900, hide: true, locked: ['t'] },
      text: {
        de: 'Reines Eisen schmilzt erst bei **1538 °C**. Im Rennofen waren es etwa 1200 bis 1300 °C. In welchem Zustand entstand das Eisen?',
        zh: '纯铁要到 **1538 °C** 才熔化，而块炼炉里只有大约 1200 到 1300 °C。炼出的铁是什么状态？',
        en: 'Pure iron melts only at **1538 °C**. In the bloomery it was about 1200 to 1300 °C. In which state was the iron produced?'
      },
      options: [
        { de: 'fest, als schwammiger Klumpen', zh: '固体，像海绵一样的一团', en: 'solid, as a spongy lump' },
        { de: 'flüssig wie Wasser', zh: '像水一样的液体', en: 'liquid like water' },
        { de: 'als Dampf', zh: '蒸气', en: 'as vapour' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'temp', t: 900, reset: true },
      text: {
        de: 'Blase stärker, bis die Schlacke abfließt und das Eisen **fest** bleibt. Probiere dann aus, was bei **1500 °C** geschieht.',
        zh: '加强鼓风，直到炉渣流出、铁仍是**固体**。再试试 **1500 °C** 会怎样。',
        en: 'Blow harder until the slag runs off and the iron stays **solid**. Then try what happens at **1500 °C**.'
      },
      goal: s => (s.seen.includes('t:1200') || s.seen.includes('t:1300')) && s.seen.includes('t:1500'),
      done: {
        de: 'Das Fenster ist schmal: Bei 1200 bis 1300 °C fließt die **Schlacke** heraus („rinnt“, daher **Renn**ofen), und die **Luppe** bleibt zurück. Ist es viel heißer, saugt das Eisen Kohlenstoff auf und schmilzt schon weit unter 1538 °C. Solches Gusseisen zerspringt unter dem Hammer.',
        zh: '合适的范围很窄：1200 到 1300 °C 时，**炉渣**流出，留下一团**海绵铁**。再热得多，铁就会吸收碳，远不到 1538 °C 便熔化。这样的生铁一锤就碎。',
        en: 'The window is narrow: at 1200 to 1300 °C the **slag** runs out and the **bloom** stays behind. If it is much hotter, the iron soaks up carbon and melts far below 1538 °C. Such cast iron shatters under the hammer.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'erz', q: 10, hide: true, locked: ['q'] },
      text: {
        de: 'Im Erz steckt immer auch **Sand**. Er bindet Eisen und wird mit ihm zu Schlacke. Aus 100 kg Erz mit 10 kg Sand gewinnt das Modell 44 kg Eisen. Und bei **20 kg** Sand?',
        zh: '矿石里总混着**沙子**。沙子会抓住铁，一起变成炉渣。模型里，含 10 kg 沙的 100 kg 矿石能得 44 kg 铁。如果含 **20 kg** 沙呢？',
        en: 'There is always **sand** in the ore. It binds iron and turns into slag with it. From 100 kg of ore with 10 kg of sand the model gains 44 kg of iron. And with **20 kg** of sand?'
      },
      options: [
        { de: 'etwa 40 kg, kaum weniger', zh: '约 40 kg，差不多', en: 'about 40 kg, hardly less' },
        { de: 'genau 44 kg', zh: '正好 44 kg', en: 'exactly 44 kg' },
        { de: 'etwa 19 kg, weniger als die Hälfte', zh: '约 19 kg，不到一半', en: 'about 19 kg, less than half' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'erz', q: 10, reset: true },
      text: {
        de: 'Stelle **20 %** ein. Suche dann das Erz, das **gar kein** Eisen mehr liefert.',
        zh: '调到 **20 %**，然后找出**一点铁**都炼不出的矿石。',
        en: 'Set **20%**. Then look for the ore that yields **no** iron at all.'
      },
      goal: s => s.seen.includes('e:20') && s.seen.includes('e:30'),
      done: {
        de: 'Bei 30 % Sand ist alles verloren, obwohl fast die Hälfte des Erzes Eisen ist. Jedes Kilogramm Sand nimmt etwa 1,9 kg Eisen mit. Darum sortierten und wuschen die Menschen ihr Erz. In alten Schlackenhalden steckt noch heute viel Eisen.',
        zh: '含 30 % 沙子时，虽然矿石里近一半是铁，却全部损失掉了。每 1 kg 沙会带走约 1.9 kg 铁。所以人们要拣选、淘洗矿石。古老的炉渣堆里，至今还有很多铁。',
        en: 'With 30% sand everything is lost, although almost half of the ore is iron. Every kilogram of sand takes about 1.9 kg of iron with it. That is why people sorted and washed their ore. Old slag heaps still contain much iron today.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'holz', kg: 20, hide: true, locked: ['kg'] },
      text: {
        de: 'Im Modell braucht 1 kg fertiges Eisen **10 kg** Holzkohle, und 1 kg Holzkohle braucht **5 kg** Holz. Eine Buche wiegt 1 t. Wie viele Buchen kosten **100 kg** Eisen?',
        zh: '模型里，1 kg 成品铁要 **10 kg** 木炭，1 kg 木炭要 **5 kg** 木材。一棵山毛榉重 1 t。**100 kg** 铁要用掉几棵？',
        en: 'In the model 1 kg of finished iron needs **10 kg** of charcoal, and 1 kg of charcoal needs **5 kg** of wood. A beech weighs 1 t. How many beeches do **100 kg** of iron cost?'
      },
      options: [{ de: 'eine halbe', zh: '半棵', en: 'half a beech' }, { de: '5', zh: '5 棵', en: '5' }, { de: '50', zh: '50 棵', en: '50' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'holz', kg: 20, reset: true },
      text: { de: 'Prüfe **100 kg** und dann **200 kg**.', zh: '看看 **100 kg**，再看 **200 kg**。', en: 'Check **100 kg** and then **200 kg**.' },
      goal: s => s.seen.includes('h:100') && s.seen.includes('h:200'),
      done: {
        de: '100 · 10 · 5 = 5000 kg Holz, also 5 Bäume. Für 200 kg sind es 10. Wo lange Eisen gemacht wurde, fehlte irgendwann der Wald. Eisen war teuer, und man schmiedete altes immer wieder um.',
        zh: '100 × 10 × 5 = 5000 kg 木材，也就是 5 棵树。200 kg 就要 10 棵。长期炼铁的地方，树林迟早会用光。铁很贵，旧铁器总是一再重新打造。',
        en: '100 · 10 · 5 = 5000 kg of wood, so 5 trees. For 200 kg it is 10. Where iron was made for a long time, the forest was missing some day. Iron was expensive, and old iron was forged again and again.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'temp', t: 1300 },
      text: {
        de: 'Die Luppe ist noch kein Werkzeug. Glühend heiß schlug man mit Hämmern die restliche Schlacke heraus, Stunde um Stunde. Erst dann entstand ein Barren.\n\nIn **China** ging man einen anderen Weg: Dort baute man schon vor über 2000 Jahren so heiße Öfen, dass das Eisen flüssig wurde, und goss es in Formen. In Europa gelang das erst im späten Mittelalter.\n\nDie Mengen in unserem Modell sind gerundet. Echte Öfen schwankten stark.',
        zh: '海绵铁还不是工具。要趁它烧红，一锤一锤把剩下的炉渣打出来，一干就是几小时，然后才成为铁锭。\n\n**中国**走的是另一条路：两千多年前，那里的炉子就热到能把铁化成液体，再浇进模子里。欧洲到中世纪晚期才做到。\n\n模型里的数量是取整的，真实的炉子差别很大。',
        en: 'The bloom is not yet a tool. Glowing hot, the remaining slag was beaten out with hammers, hour after hour. Only then did a bar take shape.\n\n**China** took another way: more than 2000 years ago furnaces there were already so hot that the iron became liquid, and it was poured into moulds. In Europe this succeeded only in the late Middle Ages.\n\nThe amounts in our model are rounded. Real furnaces varied a lot.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche zwei Aufgaben hat die Holzkohle im Rennofen?', zh: '木炭在块炼炉里有哪两个作用？', en: 'Which two tasks does the charcoal have in the bloomery?' },
          options: [
            { de: 'kühlen und färben', zh: '降温和染色', en: 'cooling and colouring' },
            { de: 'Schlacke auflösen und Rauch verhindern', zh: '溶解炉渣、防止冒烟', en: 'dissolving slag and preventing smoke' },
            { de: 'heizen und dem Erz den Sauerstoff entziehen', zh: '加热，并夺走矿石里的氧', en: 'heating and taking the oxygen from the ore' }
          ],
          answer: 2,
          explain: { de: 'Aus Kohle und Sauerstoff werden Gase, das Eisen bleibt übrig.', zh: '碳和氧变成气体，铁留了下来。', en: 'Carbon and oxygen become gases, the iron is left.' }
        },
        {
          q: { de: 'Warum war es schlecht, den Ofen weit über 1400 °C zu bringen?', zh: '为什么炉温远超 1400 °C 不好？', en: 'Why was it bad to heat the furnace far above 1400 °C?' },
          options: [
            { de: 'Das Eisen nahm Kohlenstoff auf und wurde spröde.', zh: '铁吸收了碳，变脆了。', en: 'The iron took up carbon and became brittle.' },
            { de: 'Das Eisen verdampfte.', zh: '铁蒸发了。', en: 'The iron evaporated.' },
            { de: 'Das Eisen wurde wieder zu Rost.', zh: '铁又变回了锈。', en: 'The iron turned back into rust.' }
          ],
          answer: 0,
          explain: { de: 'Gusseisen lässt sich nicht schmieden.', zh: '生铁不能锻打。', en: 'Cast iron cannot be forged.' }
        },
        {
          q: {
            de: 'Rechne mit den Modellwerten: Eine Pflugschar wiegt 3 kg. Wie viel Holz steckt darin?',
            zh: '用模型的数值算：一个犁铧重 3 kg，用掉了多少木材？',
            en: 'Calculate with the model values: a ploughshare weighs 3 kg. How much wood is in it?'
          },
          options: [{ de: '15 kg', zh: '15 kg', en: '15 kg' }, { de: '150 kg', zh: '150 kg', en: '150 kg' }, { de: '30 kg', zh: '30 kg', en: '30 kg' }],
          answer: 1,
          explain: { de: '3 · 10 · 5 = 150', zh: '3 × 10 × 5 = 150', en: '3 · 10 · 5 = 150' }
        }
      ]
    }
  ]
});
