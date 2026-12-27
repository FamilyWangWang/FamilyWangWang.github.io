/* Y-C05 · Blutzucker / 血糖 / Blood sugar */
Lab.lesson({
  id: 'Y-C05',
  requires: [{ src: 'sims/zucker3d.js', module: true }],
  sim: () => Sims.zucker3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { koerper: 'gesund', essen: 'brot', spritze: false, t: 60, reset: true, locked: ['koerper', 'essen', 'spritze', 't'] },
      text: {
        de: 'Unten fließt Blut durch ein Gefäß. Die gelben Sechsecke sind **Traubenzucker**, der Treibstoff deiner Zellen. Oben liegt eine Muskelzelle.\n\nZucker kommt nur durch besondere Tore in die Zelle (violett). Sie öffnen sich, wenn das Hormon [[insulin]] (blau) andockt. Insulin kommt aus der Bauchspeicheldrüse.',
        zh: '下面是一段血管，血液在里面流动。黄色六边形是**葡萄糖**，也就是细胞的燃料。上面是一个肌肉细胞。\n\n糖只能通过特殊的门（紫色）进入细胞。激素[[insulin]]（蓝色）结合上去时，门就会打开。胰岛素来自胰腺。',
        en: 'Below, blood flows through a vessel. The yellow hexagons are **glucose**, the fuel of your cells. Above lies a muscle cell.\n\nSugar gets into the cell only through special gates (violet). They open when the hormone [[insulin]] (blue) docks on. Insulin comes from the pancreas.'
      }
    },
    {
      type: 'task',
      sim: { koerper: 'gesund', essen: 'brot', spritze: false, t: 0, reset: true, locked: ['koerper', 'essen'] },
      text: {
        de: 'Eine gesunde Person isst nach 30 Minuten Vollkornbrot. Schiebe die Zeit bis 240 min und beobachte Zucker und Tore.',
        zh: '一个健康的人在 30 分钟时吃了全麦面包。把时间推到 240 min，观察糖和门。',
        en: 'A healthy person eats wholemeal bread after 30 minutes. Move the time to 240 min and watch the sugar and the gates.'
      },
      goal: s => s.seen.includes('z:gesund:brot:0'),
      done: {
        de: 'Der Blutzucker steigt von 90 auf etwa 125 und sinkt dann wieder. Mehr Zucker führt zu mehr Insulin, das öffnet Tore, und der Zucker sinkt. So bremst sich der Anstieg selbst. Das nennt man **Regelkreis**.',
        zh: '血糖从 90 升到约 125，然后又下降。糖多了，胰岛素就多，门打开，糖就降下来。上升自己给自己刹车，这叫**反馈调节**。',
        en: 'The blood sugar rises from 90 to about 125 and then falls again. More sugar leads to more insulin, this opens gates, and the sugar falls. So the rise slows itself down. This is called a **control loop**.'
      }
    },
    {
      type: 'predict',
      sim: { koerper: 'typ1', essen: 'brot', spritze: false, t: 0, hide: true, reset: true, locked: ['koerper', 'essen', 'spritze', 't'] },
      text: {
        de: 'Bei **[[diabetes]] Typ 1** stellt der Körper kein Insulin mehr her. Die Person isst dasselbe Brot und bekommt kein Insulin. Wie verläuft ihr Blutzucker in den nächsten Stunden?',
        zh: '患有 **1 型[[diabetes]]**的人，身体不再制造胰岛素。这个人吃同样的面包，也没有得到胰岛素。接下来几小时血糖会怎样变化？',
        en: 'In **type 1 [[diabetes]]** the body no longer makes insulin. The person eats the same bread and gets no insulin. How does their blood sugar develop in the next hours?'
      },
      options: [
        { de: 'Er steigt viel höher und bleibt hoch.', zh: '升得高得多，而且一直很高。', en: 'It rises much higher and stays high.' },
        {
          de: 'Er bleibt bei 90, weil ohne Insulin kein Zucker ins Blut kommt.',
          zh: '停在 90，因为没有胰岛素糖就进不了血液。',
          en: 'It stays at 90, because without insulin no sugar gets into the blood.'
        },
        { de: 'Er verläuft genauso wie bei der gesunden Person.', zh: '和健康的人完全一样。', en: 'It runs just as in the healthy person.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { koerper: 'typ1', essen: 'brot', spritze: false, t: 0, reset: true, locked: ['koerper', 'essen', 'spritze'] },
      text: { de: 'Prüfe es und gehe bis 240 min. Achte auf die Tore.', zh: '检验一下，一直看到 240 min。注意那些门。', en: 'Check it and go to 240 min. Watch the gates.' },
      goal: s => s.seen.includes('z:typ1:brot:0'),
      done: {
        de: 'Der Wert steigt auf etwa 230. Die Tore bleiben zu: Im Blut schwimmt viel Zucker, aber die Muskelzelle hungert. Über der roten Linie bei 180 gelangt Zucker in den Urin.',
        zh: '数值升到约 230。门一直关着：血液里有很多糖，肌肉细胞却在挨饿。超过 180 的红线，糖就会进入尿液。',
        en: 'The value rises to about 230. The gates stay shut: there is a lot of sugar in the blood, but the muscle cell is starving. Above the red line at 180 sugar gets into the urine.'
      }
    },
    {
      type: 'predict',
      sim: { koerper: 'typ1', essen: 'nichts', spritze: true, t: 0, hide: true, reset: true, locked: ['koerper', 'essen', 'spritze', 't'] },
      text: {
        de: 'Die Person spritzt sich Insulin für ein Essen, **isst dann aber nichts**. Was passiert mit dem Blutzucker?',
        zh: '这个人为一顿饭注射了胰岛素，**之后却什么也没吃**。血糖会怎样？',
        en: 'The person injects insulin for a meal **but then eats nothing**. What happens to the blood sugar?'
      },
      options: [
        {
          de: 'Er bleibt bei 90, denn Insulin wirkt nur auf Zucker aus dem Essen.',
          zh: '停在 90，因为胰岛素只对食物中的糖起作用。',
          en: 'It stays at 90, because insulin acts only on sugar from food.'
        },
        { de: 'Er steigt, denn eine Spritze liefert Zucker.', zh: '上升，因为注射带来了糖。', en: 'It rises, because an injection supplies sugar.' },
        { de: 'Er sinkt gefährlich tief.', zh: '降到危险的低水平。', en: 'It falls dangerously low.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { koerper: 'typ1', essen: 'brot', spritze: true, t: 0, reset: true, locked: ['koerper', 'spritze'] },
      text: {
        de: 'Probiere beides mit Spritze bis 240 min: zuerst mit Brot, dann mit „nichts essen“.',
        zh: '注射后两种情况都看到 240 min：先吃面包，再选“不吃东西”。',
        en: 'Try both with the injection up to 240 min: first with bread, then with “eat nothing”.'
      },
      goal: s => s.seen.includes('z:typ1:brot:1') && s.seen.includes('z:typ1:nichts:1'),
      done: {
        de: 'Mit Brot steigt der Zucker nur auf knapp 150. Ohne Essen fällt er auf etwa 50. Gespritztes Insulin wirkt einfach weiter, denn es richtet sich nicht nach dem Blutzucker. Deshalb müssen Essen und Insulin zusammenpassen.',
        zh: '吃面包时，血糖只升到将近 150。不吃东西，则降到约 50。注射的胰岛素会一直起作用，它不会根据血糖来调节。所以饮食和胰岛素必须配合好。',
        en: 'With bread the sugar rises only to just under 150. Without food it falls to about 50. Injected insulin simply keeps working, because it does not adapt to the blood sugar. That is why food and insulin have to match.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was tut Insulin?', zh: '胰岛素做什么？', en: 'What does insulin do?' },
          options: [
            { de: 'Es zerlegt Zucker im Magen.', zh: '在胃里分解糖。', en: 'It breaks down sugar in the stomach.' },
            { de: 'Es sorgt dafür, dass Zellen Zucker aus dem Blut aufnehmen.', zh: '让细胞从血液中吸收糖。', en: 'It makes cells take up sugar from the blood.' },
            { de: 'Es bringt Zucker aus der Leber ins Blut.', zh: '把肝脏里的糖送进血液。', en: 'It brings sugar from the liver into the blood.' }
          ],
          answer: 1,
          explain: {
            de: 'Das Gegenteil macht ein anderes Hormon, das Glukagon: Es holt Zucker aus der Leber.',
            zh: '作用相反的是另一种激素，胰高血糖素：它把糖从肝脏里调出来。',
            en: 'Another hormone, glucagon, does the opposite: it fetches sugar from the liver.'
          }
        },
        {
          q: {
            de: 'Eine Freundin mit Diabetes ist zittrig, blass und schwitzt. Sie ist wach, und ihr Messgerät zeigt 50. Was hilft?',
            zh: '一位患糖尿病的朋友发抖、脸色苍白、出汗。她清醒着，血糖仪显示 50。怎样帮助她？',
            en: 'A friend with diabetes is shaky, pale and sweating. She is awake, and her meter shows 50. What helps?'
          },
          options: [
            { de: 'sofort Insulin spritzen', zh: '马上注射胰岛素', en: 'inject insulin at once' },
            { de: 'Sport treiben', zh: '去运动', en: 'do sport' },
            { de: 'sofort Saft oder Traubenzucker geben', zh: '马上给她果汁或葡萄糖', en: 'give juice or glucose at once' }
          ],
          answer: 2,
          explain: {
            de: 'Der Wert ist zu niedrig, sie braucht schnell Zucker. Insulin oder Sport würden ihn weiter senken. Ist jemand bewusstlos: nichts in den Mund geben und 112 rufen.',
            zh: '血糖太低，需要快速补糖。胰岛素或运动会让它更低。如果人已昏迷：不要往嘴里放任何东西，拨打急救电话（德国 112）。',
            en: 'The value is too low, she needs sugar quickly. Insulin or sport would lower it further. If someone is unconscious: put nothing in the mouth and call 112.'
          }
        },
        {
          q: {
            de: 'Warum steigt der Blutzucker nach Saft schneller als nach Vollkornbrot?',
            zh: '喝果汁后血糖为什么比吃全麦面包升得快？',
            en: 'Why does the blood sugar rise faster after juice than after wholemeal bread?'
          },
          options: [
            {
              de: 'Der Zucker im Saft ist schon gelöst, die Stärke im Brot muss erst zerlegt werden.',
              zh: '果汁里的糖已经溶解，面包里的淀粉要先分解。',
              en: 'The sugar in juice is already dissolved, the starch in bread first has to be broken down.'
            },
            { de: 'Saft enthält Insulin.', zh: '果汁里含有胰岛素。', en: 'Juice contains insulin.' },
            { de: 'Brot enthält gar keine Kohlenhydrate.', zh: '面包完全不含碳水化合物。', en: 'Bread contains no carbohydrates at all.' }
          ],
          answer: 0,
          explain: {
            de: 'Im Modell liefern beide gleich viel Zucker, nur unterschiedlich schnell.',
            zh: '模型中两者提供的糖一样多，只是快慢不同。',
            en: 'In the model both supply the same amount of sugar, only at different speeds.'
          }
        }
      ]
    }
  ]
});
