/* GM-C04 · Aralsee: ein See verschwindet / 咸海：消失的湖 / The Aral Sea: a lake disappears */
Lab.lesson({
  id: 'GM-C04',
  requires: [{ src: 'sims/aralsee3d.js', module: true }],
  sim: () => Sims.aralsee3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'jahre', jahr: 1960, reset: true, locked: ['jahr'] },
      text: {
        de: '1960 war der [[aralsee|Aralsee]] in Mittelasien der viertgrößte See der Welt: 68 000 km², fast so groß wie Bayern. Fischer fingen jedes Jahr rund 40 000 Tonnen Fisch.\n\nEr liegt mitten in der Wüste und hat keinen Abfluss. Zwei Flüsse speisen ihn, der **Amudarja** und der **Syrdarja**. Beide kommen aus fernen, hohen Gebirgen.',
        zh: '1960 年，中亚的[[aralsee]]是世界第四大湖：68 000 km²，几乎和巴伐利亚州一样大。渔民每年捕鱼约 4 万吨。\n\n它在沙漠中间，没有出水口。两条河给它供水：**阿姆河**和**锡尔河**，都来自遥远的高山。',
        en: 'In 1960 the [[aralsee]] in Central Asia was the fourth largest lake in the world: 68,000 km², almost as big as Bavaria. Fishermen caught about 40,000 tonnes of fish every year.\n\nIt lies in the middle of the desert and has no outlet. Two rivers feed it, the **Amu Darya** and the **Syr Darya**. Both come from high mountains far away.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bilanz', zufluss: 56, hide: true, locked: ['zufluss'] },
      text: {
        de: 'Die Flüsse brachten jedes Jahr 56 km³ Wasser, abfließen konnte nichts. Warum lief der See trotzdem nicht über?',
        zh: '两条河每年带来 56 km³ 水，湖水却没有出口。为什么湖没有溢出来？',
        en: 'The rivers brought 56 km³ of water every year, and nothing could flow out. Why did the lake not overflow all the same?'
      },
      options: [
        { de: 'Fische tranken das Wasser.', zh: '鱼把水喝掉了。', en: 'Fish drank the water.' },
        { de: 'Es verdunstete genauso viel.', zh: '蒸发掉的水一样多。', en: 'Just as much evaporated.' },
        { de: 'Der See wurde immer tiefer.', zh: '湖越来越深。', en: 'The lake got deeper and deeper.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bilanz', zufluss: 56, reset: true },
      text: {
        de: 'Verringere den Zufluss auf **24 km³** und dann auf **8 km³**. Wie groß bleibt der See?',
        zh: '把流入量减到 **24 km³**，再减到 **8 km³**。湖还剩多大？',
        en: 'Reduce the inflow to **24 km³** and then to **8 km³**. How large does the lake remain?'
      },
      goal: s => s.seen.includes('q:24') && s.seen.includes('q:8'),
      done: {
        de: '30 000 km² und 10 000 km². Aus jedem Quadratmeter verdunsten unterm Strich etwa 0,8 m Wasser im Jahr. Kommt weniger Wasser an, schrumpft der See so lange, bis die kleinere Fläche nur noch so viel verdunstet, wie hineinfließt. Dann steht er wieder im Gleichgewicht.',
        zh: '30 000 km² 和 10 000 km²。每平方米湖面每年净蒸发约 0.8 m 深的水。流入的水少了，湖就缩小，直到较小的湖面蒸发的水正好等于流入的水，这时又达到平衡。',
        en: '30,000 km² and 10,000 km². From every square metre a net 0.8 m or so of water evaporates per year. If less water arrives, the lake shrinks until the smaller area evaporates only as much as flows in. Then it is in balance again.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahre', jahr: 1960, locked: ['jahr'] },
      text: {
        de: 'Um 1960 beschloss die Regierung der Sowjetunion, in der Wüste **Baumwolle** anzubauen, im Riesenmaßstab. Man leitete das Wasser beider Flüsse über Tausende Kilometer Kanäle auf die Felder.\n\nViele Kanäle waren einfache Erdgräben. Ein großer Teil des Wassers versickerte oder verdunstete, bevor es eine Pflanze erreichte.',
        zh: '1960 年前后，苏联政府决定在沙漠里大规模种植**棉花**。两条河的水通过几千公里的水渠引到田里。\n\n许多水渠只是简单的土沟，大量的水还没到庄稼就渗掉或蒸发了。',
        en: 'Around 1960 the government of the Soviet Union decided to grow **cotton** in the desert, on a gigantic scale. The water of both rivers was led to the fields through thousands of kilometres of canals.\n\nMany canals were simple earth ditches. A large part of the water seeped away or evaporated before it reached a plant.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'jahre', jahr: 1980, hide: true, locked: ['jahr'] },
      text: { de: 'Der See wird kleiner. Was geschieht mit dem Salz im Wasser?', zh: '湖在变小。水里的盐会怎样？', en: 'The lake gets smaller. What happens to the salt in the water?' },
      options: [
        { de: 'Es verdunstet mit.', zh: '和水一起蒸发。', en: 'It evaporates too.' },
        { de: 'Es wird weniger.', zh: '变少。', en: 'There is less of it.' },
        { de: 'Es bleibt zurück, das Wasser wird salziger.', zh: '盐留下来，水越来越咸。', en: 'It stays behind, and the water gets saltier.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'jahre', jahr: 1960, reset: true },
      text: {
        de: 'Reise durch die Zeit bis **2020**. Achte auf die Fläche, das Salz und das Schiff.',
        zh: '穿越时间，一直到 **2020 年**。注意面积、盐分和那条船。',
        en: 'Travel through time to **2020**. Watch the area, the salt and the ship.'
      },
      goal: s => [1980, 2000, 2020].every(j => s.seen.includes('j:' + j)),
      done: {
        de: 'Von 68 000 km² sind rund 8000 übrig. Der Salzgehalt stieg von 10 auf über 100 g pro Liter, das Meer hat 35. Fast alle Fische starben. Schiffe liegen heute im Sand, viele Kilometer vom Wasser. Und der Wind trägt Salz und Pflanzengifte vom trockenen Seeboden in die Dörfer.',
        zh: '68 000 km² 只剩下约 8000。盐分从每升 10 g 升到 100 g 以上，而海水是 35 g。几乎所有的鱼都死了。船躺在沙地里，离水有许多公里。风还把干湖底的盐和农药吹进村庄。',
        en: 'Of 68,000 km² about 8000 are left. The salt content rose from 10 to over 100 g per litre, while the sea has 35. Almost all the fish died. Ships now lie in the sand, many kilometres from the water. And the wind carries salt and pesticides from the dry lake bed into the villages.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahre', jahr: 2020, locked: ['jahr'] },
      text: {
        de: 'Ganz verloren ist er nicht. Im Norden baute Kasachstan 2005 einen Damm. Der kleine **Nördliche Aralsee** hält seitdem das Wasser des Syrdarja fest, wird wieder weniger salzig, und die Fischer sind zurück.\n\nFür den großen Südteil reicht das Wasser nicht. Dort pflanzt man salzfeste Sträucher, die den Staub festhalten. Tropfbewässerung könnte viel Wasser sparen: Sie bringt es direkt an die Wurzel.',
        zh: '它并没有完全消失。2005 年，哈萨克斯坦在北部修了一道堤坝。小小的**北咸海**从此留住了锡尔河的水，盐分又降低了，渔民也回来了。\n\n但是南部大湖的水不够。那里种上耐盐的灌木来固定沙尘。滴灌可以省很多水：它把水直接送到根部。',
        en: 'It is not completely lost. In the north Kazakhstan built a dam in 2005. Since then the small **North Aral Sea** has held on to the water of the Syr Darya, it is getting less salty again, and the fishermen are back.\n\nFor the large southern part there is not enough water. Salt-resistant shrubs are planted there to hold the dust. Drip irrigation could save a lot of water: it brings it straight to the root.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein See ohne Abfluss verdunstet 1 m im Jahr und bekommt 5 km³ Zufluss. Wie groß wird er?',
            zh: '一个没有出口的湖每年蒸发 1 m，流入 5 km³。它会有多大？',
            en: 'A lake without an outlet evaporates 1 m a year and gets 5 km³ of inflow. How large does it become?'
          },
          options: [{ de: '5000 km²', zh: '5000 km²', en: '5000 km²' }, { de: '500 km²', zh: '500 km²', en: '500 km²' }, { de: '50 km²', zh: '50 km²', en: '50 km²' }],
          answer: 0,
          explain: { de: '5 km³ : 0,001 km = 5000 km².', zh: '5 km³ : 0.001 km = 5000 km²。', en: '5 km³ : 0.001 km = 5000 km².' }
        },
        {
          q: { de: 'Was war die Hauptursache für das Schrumpfen des Aralsees?', zh: '咸海缩小的主要原因是什么？', en: 'What was the main cause of the shrinking of the Aral Sea?' },
          options: [
            { de: 'zu viel Fischfang', zh: '捕鱼太多', en: 'too much fishing' },
            { de: 'ein Erdbeben', zh: '地震', en: 'an earthquake' },
            { de: 'die Bewässerung von Feldern', zh: '灌溉农田', en: 'the irrigation of fields' }
          ],
          answer: 2,
          explain: { de: 'Das Flusswasser kam auf die Felder statt in den See.', zh: '河水流到了田里，而不是湖里。', en: 'The river water went to the fields instead of the lake.' }
        },
        {
          q: { de: 'Warum starben fast alle Fische?', zh: '为什么几乎所有的鱼都死了？', en: 'Why did almost all the fish die?' },
          options: [
            { de: 'Das Wasser wurde zu kalt.', zh: '水太冷。', en: 'The water became too cold.' },
            { de: 'Das Wasser wurde zu salzig.', zh: '水太咸。', en: 'The water became too salty.' },
            { de: 'Sie wanderten in die Flüsse aus.', zh: '它们都游到河里去了。', en: 'They moved into the rivers.' }
          ],
          answer: 1,
          explain: {
            de: 'Süß- und Brackwasserfische ertragen so viel Salz nicht.',
            zh: '淡水和微咸水的鱼受不了这么多盐。',
            en: 'Freshwater and brackish water fish cannot stand that much salt.'
          }
        }
      ]
    }
  ]
});
