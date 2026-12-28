/* X-C04 · Erdwärme: Heizung aus der Tiefe / 地热：来自深处的暖气 / Geothermal energy: heating from the deep */
Lab.lesson({
  id: 'X-C04',
  requires: [{ src: 'sims/erdwaerme3d.js', module: true }],
  sim: () => Sims.erdwaerme3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bohren', ort: 'n', tiefe: 0, reset: true, locked: ['ort', 'tiefe'] },
      text: {
        de: 'Unter deinen Füßen ist es warm. In tiefen Bergwerken arbeiten Menschen bei 40 °C und mehr, obwohl keine Sonne hineinscheint.\n\nDie Wärme kommt aus dem Erdinneren: Ein Teil ist noch von der Entstehung der Erde übrig, ein Teil entsteht ständig neu, weil in den Gesteinen Uran und andere Stoffe zerfallen.',
        zh: '你脚下的大地是热的。在很深的矿井里，虽然照不到太阳，人们却要在 40 °C 以上的环境中工作。\n\n热量来自地球内部：一部分是地球形成时留下的，另一部分一直在产生，因为岩石里的铀等物质在衰变。',
        en: 'Under your feet it is warm. In deep mines people work at 40 °C and more, although no sunlight gets in.\n\nThe heat comes from inside the Earth: part of it is left over from the formation of the Earth, part is constantly being produced because uranium and other substances in the rocks decay.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bohren', ort: 'n', tiefe: 0, reset: true, locked: ['ort'] },
      text: {
        de: 'Bohre in Norddeutschland. Um wie viel Grad wird es **je Kilometer** wärmer? Ab welcher Tiefe sind es **100 °C**?',
        zh: '在德国北部钻孔。每深**一公里**升高多少度？多深能达到 **100 °C**？',
        en: 'Drill in northern Germany. By how many degrees does it get warmer **per kilometre**? From what depth is it **100 °C**?'
      },
      goal: s => [1, 2, 3].every(z => s.seen.includes('b:n:' + z)),
      done: {
        de: 'Je Kilometer kommen 30 °C dazu: 40, 70, 100 °C. Erst in 3 km Tiefe ist es so heiß wie kochendes Wasser. Diese Faustregel, 3 °C auf 100 m, gilt in vielen Gegenden der Erde.',
        zh: '每公里升高 30 °C：40、70、100 °C。要到 3 km 深，才和开水一样热。每 100 m 升高 3 °C，这条经验规律适用于世界许多地方。',
        en: 'Each kilometre adds 30 °C: 40, 70, 100 °C. Only at a depth of 3 km is it as hot as boiling water. This rule of thumb, 3 °C per 100 m, holds in many parts of the Earth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bohren', ort: 'i', tiefe: 0, hide: true, locked: ['ort', 'tiefe'] },
      text: {
        de: 'In Island heizt man fast alle Häuser mit Erdwärme. Was ist dort anders?',
        zh: '冰岛几乎所有房子都用地热供暖。那里有什么不同？',
        en: 'In Iceland almost all houses are heated with geothermal energy. What is different there?'
      },
      options: [
        { de: 'Die Sonne wärmt den Boden stärker.', zh: '太阳把地面晒得更热。', en: 'The Sun warms the ground more.' },
        { de: 'Island liegt näher am Erdkern.', zh: '冰岛离地核更近。', en: 'Iceland is closer to the Earth’s core.' },
        {
          de: 'Zwei Platten driften auseinander, heißes Gestein liegt dicht unter der Oberfläche.',
          zh: '两块板块正在分开，炽热的岩石离地表很近。',
          en: 'Two plates drift apart, and hot rock lies close below the surface.'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bohren', ort: 'r', tiefe: 0, reset: true },
      text: {
        de: 'Finde für den **Oberrheingraben** und für **Island** die geringste Tiefe, in der es 100 °C oder mehr hat.',
        zh: '找出**上莱茵裂谷**和**冰岛**达到 100 °C 或更高的最浅深度。',
        en: 'For the **Upper Rhine rift** and for **Iceland**, find the smallest depth at which it is 100 °C or more.'
      },
      goal: s => s.seen.includes('b:r:2') && s.seen.includes('b:i:1'),
      done: {
        de: 'Am Oberrhein reichen 2 km, in Island schon 1 km. Am Rhein ist die Erdkruste gedehnt und dünner, darum steigt mehr Wärme auf. Bohren ist teuer, und jeder weitere Kilometer kostet mehr als der davor. Deshalb baut man Kraftwerke dort, wo es früh heiß wird.',
        zh: '上莱茵只要 2 km，冰岛 1 km 就够。莱茵河一带的地壳被拉薄，更多热量涌上来。钻孔很贵，而且越往下，每公里花的钱越多。所以人们把发电站建在浅处就很热的地方。',
        en: 'On the Upper Rhine 2 km are enough, in Iceland just 1 km. Along the Rhine the crust is stretched and thinner, so more heat rises. Drilling is expensive, and every further kilometre costs more than the one before. So power stations are built where it gets hot early.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreis', rueck: false, jahre: 0, hide: true, locked: ['rueck', 'jahre'] },
      text: {
        de: 'Ein Kraftwerk holt heißes Wasser aus 3 km Tiefe. Das abgekühlte Wasser leitet es einfach in einen Teich. Was passiert über die Jahre?',
        zh: '发电站从 3 km 深处抽取热水，冷却后的水直接排进池塘。几年后会怎样？',
        en: 'A power station brings up hot water from a depth of 3 km. It simply lets the cooled water run into a pond. What happens over the years?'
      },
      options: [
        { de: 'Es kommt immer weniger Wasser nach.', zh: '涌出来的水越来越少。', en: 'Less and less water comes up.' },
        { de: 'Es kommt immer mehr Wasser.', zh: '水越来越多。', en: 'More and more water comes up.' },
        { de: 'Nichts, unten ist unendlich viel.', zh: '没变化，下面的水无穷无尽。', en: 'Nothing, there is an endless amount below.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kreis', rueck: false, jahre: 0, reset: true },
      text: {
        de: 'Lass das Kraftwerk **30 Jahre** laufen, einmal ohne und einmal mit Zurückpumpen.',
        zh: '让发电站运行 **30 年**，一次不回灌，一次回灌。',
        en: 'Let the power station run for **30 years**, once without and once with pumping the water back.'
      },
      goal: s => s.seen.includes('k:0:30') && s.seen.includes('k:1:30'),
      done: {
        de: 'Ohne Rückleitung sinkt der Druck auf 35 %, mit ihr bleibt er bei 95 %. Außerdem ist das Tiefenwasser oft salzig und gehört nicht in Bäche. Darum hat fast jede Anlage in Deutschland **zwei** Bohrungen: eine hinauf, eine hinunter. Das Gestein wirkt wie ein Heizkörper, das Wasser holt die Wärme nur ab.',
        zh: '不回灌时，压力降到 35 %；回灌时保持在 95 %。而且深处的水往往很咸，不能排进小溪。所以德国几乎每座地热站都有**两口**井：一口向上抽，一口向下灌。岩石就像暖气片，水只是把热量取走。',
        en: 'Without returning the water the pressure falls to 35 %, with it it stays at 95 %. Besides, deep water is often salty and does not belong in streams. That is why almost every plant in Germany has **two** boreholes: one up, one down. The rock acts like a radiator, and the water only collects the heat.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kreis', rueck: true, jahre: 30, locked: ['rueck', 'jahre'] },
      text: {
        de: 'Erdwärme gibt es Tag und Nacht, bei jedem Wetter. München heizt damit immer mehr Häuser, denn unter der Stadt liegt eine Schicht mit heißem Wasser.\n\nEs gibt auch Risiken: Wird Wasser mit hohem Druck in Risse gepresst, kann die Erde leicht beben. So geschah es 2006 in Basel, das Projekt wurde gestoppt. Heute überwacht man jede Anlage mit empfindlichen Messgeräten.',
        zh: '地热不分昼夜、不管天气，随时都有。慕尼黑用它给越来越多的房子供暖，因为城市下面有一层热水。\n\n它也有风险：用高压把水压进岩石裂缝，可能引起小地震。2006 年巴塞尔就发生过，项目因此停止。如今每座地热站都有灵敏的仪器监测。',
        en: 'Geothermal energy is there day and night, in any weather. Munich heats more and more houses with it, because a layer of hot water lies beneath the city.\n\nThere are risks too: if water is pressed into cracks at high pressure, the ground can shake slightly. That happened in Basel in 2006, and the project was stopped. Today every plant is monitored with sensitive instruments.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Oben sind es 10 °C, je Kilometer kommen 30 °C dazu. Wie warm ist es in 4 km Tiefe?',
            zh: '地面 10 °C，每公里升高 30 °C。4 km 深处有多热？',
            en: 'It is 10 °C at the top, and each kilometre adds 30 °C. How warm is it at a depth of 4 km?'
          },
          options: [{ de: '120 °C', zh: '120 °C', en: '120 °C' }, { de: '130 °C', zh: '130 °C', en: '130 °C' }, { de: '300 °C', zh: '300 °C', en: '300 °C' }],
          answer: 1,
          explain: { de: '10 + 4 · 30 = 130.', zh: '10 + 4 · 30 = 130。', en: '10 + 4 · 30 = 130.' }
        },
        {
          q: {
            de: 'Was ist der Vorteil der Erdwärme gegenüber Sonne und Wind?',
            zh: '和太阳能、风能相比，地热的优点是什么？',
            en: 'What is the advantage of geothermal energy over Sun and wind?'
          },
          options: [
            { de: 'Sie ist rund um die Uhr verfügbar.', zh: '一天二十四小时都有。', en: 'It is available around the clock.' },
            { de: 'Sie kostet nichts.', zh: '完全不花钱。', en: 'It costs nothing.' },
            { de: 'Man findet sie nur in Island.', zh: '只有冰岛才有。', en: 'It is found only in Iceland.' }
          ],
          answer: 0,
          explain: { de: 'Das Gestein bleibt auch nachts und bei Windstille heiß.', zh: '夜里和没有风的时候，岩石照样是热的。', en: 'The rock stays hot at night and when there is no wind.' }
        },
        {
          q: { de: 'Warum pumpt man das abgekühlte Wasser zurück?', zh: '为什么要把冷却的水压回地下？', en: 'Why is the cooled water pumped back?' },
          options: [
            { de: 'damit es unten gefriert', zh: '让它在下面结冰', en: 'so that it freezes down there' },
            { de: 'weil es zu warm für den Teich ist', zh: '因为对池塘来说太热', en: 'because it is too warm for the pond' },
            { de: 'damit der Druck im Gestein erhalten bleibt', zh: '为了保持岩层里的压力', en: 'so that the pressure in the rock is maintained' }
          ],
          answer: 2,
          explain: { de: 'So kann es sich wieder erwärmen und erneut genutzt werden.', zh: '这样水能再次变热，重复利用。', en: 'That way it can warm up again and be used once more.' }
        }
      ]
    }
  ]
});
