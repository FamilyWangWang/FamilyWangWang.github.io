/* T-C11 · Orangenduft aus der Schale: Wasserdampfdestillation / 从橙皮里取香气：水蒸气蒸馏 / Orange scent from peel: steam distillation */
Lab.lesson({
  id: 'T-C11',
  requires: [{ src: 'sims/dampfdest3d.js', module: true }],
  sim: () => Sims.dampfdest3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'anlage', art: 'dampf', t: 0, reset: true, locked: ['art', 'Te', 'zwei', 'ab'] },
      text: {
        de: 'Der Duft der Orange steckt als **ätherisches Öl** in winzigen Kammern der Schale. Das Öl siedet allein erst bei 176 °C.\n\nIm Labor kocht man die Schalen einfach mit **Wasser**. Der Dampf reißt das Öl mit, im Kühler wird beides wieder flüssig. Lass die Destillation 60 Minuten laufen.',
        zh: '橙子的香气是藏在果皮小油胞里的**精油**。单独加热，这种油要到 176 °C 才沸腾。\n\n实验室里只需把果皮和**水**一起煮。蒸气把油带走，在冷凝管里两者又变成液体。让蒸馏进行 60 分钟。',
        en: 'The scent of the orange sits as **essential oil** in tiny chambers of the peel. On its own the oil boils only at 176 °C.\n\nIn the lab one simply boils the peel with **water**. The steam carries the oil along, and in the condenser both become liquid again. Let the distillation run for 60 minutes.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'anlage', art: 'trocken', t: 0, hide: true, reset: true, locked: ['art', 't', 'Te', 'zwei', 'ab'] },
      text: {
        de: 'Warum erhitzt man die Schalen nicht einfach **trocken** auf 176 °C?',
        zh: '为什么不把果皮直接**干加热**到 176 °C？',
        en: 'Why does one not simply heat the peel **dry** to 176 °C?'
      },
      options: [
        { de: 'Trocken kann man nichts erhitzen.', zh: '干的东西没法加热。', en: 'Nothing can be heated dry.' },
        { de: 'Das Öl würde zu Wasser.', zh: '油会变成水。', en: 'The oil would turn into water.' },
        { de: 'Schale und Duftstoffe würden sich zersetzen.', zh: '果皮和香气物质会分解。', en: 'Peel and scents would decompose.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'anlage', art: 'dampf', t: 0, reset: true, locked: ['Te', 'zwei', 'ab'] },
      text: { de: 'Vergleiche beide Wege, jeweils mindestens **45 Minuten**.', zh: '比较两种方法，各至少 **45 分钟**。', en: 'Compare both ways, at least **45 minutes** each.' },
      goal: s => s.seen.includes('e:dampf') && s.seen.includes('e:trocken'),
      done: {
        de: 'Mit Wasser: rund 1,5 mL klares, duftendes Öl. Trocken: verkohlte Schalen und kein Öl. Die Ausbeute steigt zuerst schnell und nähert sich dann einer Grenze, denn die Schalen sind irgendwann leer.',
        zh: '加水：约 1.5 mL 清澈芳香的油。干加热：果皮烧焦，没有油。产量先快速上升，再接近一个极限，因为果皮里的油总会取完。',
        en: 'With water: about 1.5 mL of clear, fragrant oil. Dry: charred peel and no oil. The yield first rises quickly and then approaches a limit, because at some point the peel is empty.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'druck', Te: 60, zwei: true, hide: true, reset: true, locked: ['art', 't', 'Te', 'zwei', 'ab'] },
      text: {
        de: 'Wasser siedet bei 100 °C, das Öl bei 176 °C. Beide mischen sich nicht. Bei welcher Temperatur siedet **beides zusammen**?',
        zh: '水在 100 °C 沸腾，油在 176 °C 沸腾，两者不互溶。**放在一起**时，在什么温度沸腾？',
        en: 'Water boils at 100 °C, the oil at 176 °C. They do not mix. At what temperature do **both together** boil?'
      },
      options: [
        { de: 'in der Mitte, bei 138 °C', zh: '在中间，138 °C', en: 'in the middle, at 138 °C' },
        { de: 'knapp unter 100 °C', zh: '略低于 100 °C', en: 'just below 100 °C' },
        { de: 'knapp unter 176 °C', zh: '略低于 176 °C', en: 'just below 176 °C' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'druck', Te: 60, zwei: true, reset: true, locked: ['art', 't', 'zwei', 'ab'] },
      text: {
        de: 'Eine Flüssigkeit siedet, sobald ihr **Dampfdruck** den Luftdruck erreicht. Bei zwei Flüssigkeiten, die sich nicht mischen, **addieren** sich die Drücke. Finde die niedrigste Temperatur, bei der die rote Linie 1013 hPa erreicht.',
        zh: '液体的**蒸气压**达到大气压时就沸腾。两种不互溶的液体，蒸气压**相加**。找出红线达到 1013 hPa 的最低温度。',
        en: 'A liquid boils as soon as its **vapour pressure** reaches the air pressure. For two liquids that do not mix, the pressures **add up**. Find the lowest temperature at which the red line reaches 1013 hPa.'
      },
      goal: s => s.teil === 'druck' && s.zwei && s.Te === 98,
      done: {
        de: '98 °C: Wasser 943 hPa plus Öl 70 hPa ergibt 1013 hPa. Das Öl hilft dem Wasser also beim Sieden. Es muss nie heißer werden als 98 °C.',
        zh: '98 °C：水 943 hPa 加油 70 hPa，等于 1013 hPa。油帮了水一把，温度永远不用超过 98 °C。',
        en: '98 °C: water 943 hPa plus oil 70 hPa gives 1013 hPa. So the oil helps the water to boil. It never has to get hotter than 98 °C.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'druck', Te: 60, zwei: false, reset: true, locked: ['art', 't', 'zwei', 'ab'] },
      text: {
        de: 'Zum Vergleich **ohne Öl**: Bei welcher Temperatur siedet reines Wasser?',
        zh: '作为比较，**没有油**时：纯水在什么温度沸腾？',
        en: 'For comparison **without oil**: at what temperature does pure water boil?'
      },
      goal: s => s.teil === 'druck' && !s.zwei && s.Te === 100,
      done: {
        de: '100 °C. Zeigt das Thermometer beim Destillieren am Ende 100 °C statt 98 °C, geht nur noch Wasser über: Du kannst aufhören.',
        zh: '100 °C。蒸馏到最后，如果温度计由 98 °C 升到 100 °C，说明蒸出来的只剩水了：可以停止。',
        en: '100 °C. If the thermometer finally shows 100 °C instead of 98 °C during distillation, only water is passing over: you can stop.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'trichter', ab: 0, reset: true, locked: ['art', 't', 'Te', 'zwei', 'ab'] },
      text: {
        de: 'Im **Scheidetrichter** stehen 50 mL Wasser und 2 mL Öl übereinander. Was fließt zuerst heraus, wenn du den Hahn öffnest?',
        zh: '**分液漏斗**里有 50 mL 水和 2 mL 油，上下分层。打开活塞，先流出的是什么？',
        en: 'In the **separating funnel** 50 mL of water and 2 mL of oil stand one above the other. What flows out first when you open the tap?'
      },
      options: [
        { de: 'das Wasser, es hat die größere Dichte und ist unten', zh: '水，因为密度大，在下面', en: 'the water, it has the greater density and is at the bottom' },
        { de: 'das Öl, denn es ist weniger', zh: '油，因为它少', en: 'the oil, because there is less of it' },
        { de: 'ein Gemisch aus beidem', zh: '两者的混合物', en: 'a mixture of both' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'trichter', ab: 0, reset: true, locked: ['art', 't', 'Te', 'zwei'] },
      text: {
        de: 'Trenne die Schichten: Lass das Wasser ab und **schließe rechtzeitig**.',
        zh: '把两层分开：放掉水，并**及时关上活塞**。',
        en: 'Separate the layers: drain the water and **close the tap in time**.'
      },
      goal: s => s.teil === 'trichter' && s.ab === 50,
      done: {
        de: 'Genau 50 mL. Im Trichter bleibt reines Orangenöl. Man lässt vorher den Stopfen offen, sonst fließt nichts nach.',
        zh: '正好 50 mL。漏斗里剩下纯净的橙油。放液前要先打开上面的塞子，否则流不下来。',
        en: 'Exactly 50 mL. Pure orange oil stays in the funnel. One opens the stopper first, otherwise nothing flows.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Aus 100 g Schale (4 % Öl) gewinnst du 3 g Öl. Wie groß ist die Ausbeute?',
            zh: '100 g 果皮（含油 4 %），得到 3 g 油。产率是多少？',
            en: 'From 100 g of peel (4 % oil) you get 3 g of oil. What is the yield?'
          },
          options: [{ de: '3 %', zh: '3 %', en: '3 %' }, { de: '75 %', zh: '75 %', en: '75 %' }, { de: '25 %', zh: '25 %', en: '25 %' }],
          answer: 1,
          explain: { de: 'Es waren 4 g darin, 3 g hast du bekommen.', zh: '原有 4 g，得到 3 g。', en: 'There were 4 g in it, you got 3 g.' }
        },
        {
          q: {
            de: 'Auf einem Berg beträgt der Luftdruck 700 hPa. Wasser und Öl sieden zusammen dann …',
            zh: '山上气压只有 700 hPa。水和油一起沸腾的温度……',
            en: 'On a mountain the air pressure is 700 hPa. Water and oil then boil together …'
          },
          options: [
            { de: 'ebenfalls bei 98 °C', zh: '仍是 98 °C', en: 'at 98 °C as well' },
            { de: 'über 98 °C', zh: '高于 98 °C', en: 'above 98 °C' },
            { de: 'unter 98 °C', zh: '低于 98 °C', en: 'below 98 °C' }
          ],
          answer: 2,
          explain: { de: 'Die Summe der Drücke erreicht 700 hPa schon früher.', zh: '两个蒸气压之和更早就达到 700 hPa。', en: 'The sum of the pressures reaches 700 hPa earlier.' }
        },
        {
          q: {
            de: 'Welcher Stoff lässt sich so nicht aus einer Pflanze gewinnen?',
            zh: '哪种物质不能用这种方法从植物中取得？',
            en: 'Which substance cannot be obtained from a plant in this way?'
          },
          options: [
            { de: 'Zucker, er verdampft nicht und löst sich in Wasser', zh: '糖，它不挥发，又溶于水', en: 'sugar, it does not evaporate and dissolves in water' },
            { de: 'Lavendelöl', zh: '薰衣草精油', en: 'lavender oil' },
            { de: 'Pfefferminzöl', zh: '薄荷油', en: 'peppermint oil' }
          ],
          answer: 0,
          explain: {
            de: 'Nötig sind flüchtige Stoffe, die sich kaum in Wasser lösen.',
            zh: '需要的是易挥发、几乎不溶于水的物质。',
            en: 'One needs volatile substances that hardly dissolve in water.'
          }
        }
      ]
    }
  ]
});
