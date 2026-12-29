/* EX-C03 · Einen Versuch planen: sechs Messungen, klug verteilt / 设计实验：六次测量怎样分配 / Planning an experiment: six measurements, cleverly placed */
Lab.lesson({
  id: 'EX-C03',
  requires: [{ src: 'sims/plan3d.js', module: true }],
  sim: () => Sims.plan3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { art: 'feder', plan: 'eng', zahl: 1, hide: true, reset: true, locked: ['art', 'plan', 'zahl'] },
      text: {
        de: 'Du sollst herausfinden, wie hart eine **Feder** ist: Wie viel Newton braucht jeder Zentimeter Dehnung? Gesucht ist also die Steigung der Geraden.\n\nDu hast Zeit für genau **sechs Messungen**. Jede Kraft kannst du nur ungefähr ablesen, meist auf 0,05 N genau. Bei welchen Dehnungen misst du?',
        zh: '你要弄清一根**弹簧**有多硬：每伸长一厘米需要多少牛？要求的就是直线的斜率。\n\n你的时间只够测**六次**。每次读力都不太准，误差通常约 0.05 N。你会选哪些伸长量来测？',
        en: 'You are to find out how stiff a **spring** is: how many newtons does each centimetre of stretch need? So the slope of the line is wanted.\n\nYou have time for exactly **six measurements**. Each force can only be read roughly, mostly to within 0.05 N. At which stretches do you measure?'
      }
    },
    {
      type: 'predict',
      sim: { art: 'feder', plan: 'eng', zahl: 1, hide: true, locked: ['art', 'plan', 'zahl'] },
      text: {
        de: 'Plan 1: sechs Messungen dicht beieinander, von 4 bis 6 cm. Plan 2: sechs Messungen verteilt von 0 bis 10 cm. Womit wird die **Steigung** genauer?',
        zh: '方案 1：六次测量挤在 4 到 6 cm 之间。方案 2：六次测量分散在 0 到 10 cm。哪个方案的**斜率**更准？',
        en: 'Plan 1: six measurements close together, from 4 to 6 cm. Plan 2: six measurements spread from 0 to 10 cm. Which gives the more accurate **slope**?'
      },
      options: [
        { de: 'mit Plan 1', zh: '方案 1', en: 'plan 1' },
        { de: 'mit Plan 2', zh: '方案 2', en: 'plan 2' },
        { de: 'mit beiden gleich, es sind ja je sechs', zh: '一样，因为都是六次', en: 'both the same, as there are six in each' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { art: 'feder', plan: 'eng', zahl: 1, reset: true, locked: ['art'] },
      text: {
        de: 'Mache den ganzen Versuch **20-mal**, einmal mit Plan „**eng beieinander**“, einmal mit „**weit verteilt**“. Jede blaue Stange ist ein ganzer Versuch.',
        zh: '把整个实验做 **20 次**，一次用“**挤在一起**”，一次用“**分散开**”。每根蓝杆代表一整个实验。',
        en: 'Do the whole experiment **20 times**, once with the plan “**close together**”, once with “**spread out**”. Every blue rod is one whole experiment.'
      },
      goal: s => s.seen.includes('feder:eng:20') && s.seen.includes('feder:weit:20'),
      done: {
        de: 'Eng: Die Stangen wackeln wie ein Fächer, von 0,43 bis 0,58 N/cm. Weit: Alle liegen zwischen 0,49 und 0,52 N/cm. Dieselbe Mühe, dieselbe Ablesung, und doch rund fünfmal genauer!',
        zh: '挤在一起：杆子像扇子一样散开，从 0.43 到 0.58 N/cm。分散开：全都在 0.49 到 0.52 N/cm 之间。同样费力，同样的读数误差，却准了大约五倍！',
        en: 'Close: the rods wobble like a fan, from 0.43 to 0.58 N/cm. Spread: all lie between 0.49 and 0.52 N/cm. The same effort, the same reading, and yet about five times more accurate!'
      }
    },
    {
      type: 'explain',
      sim: { art: 'feder', plan: 'weit', zahl: 20, locked: ['art', 'plan', 'zahl'] },
      text: {
        de: 'Stell dir vor, du legst ein Lineal auf zwei wacklige Klötze. Stehen sie dicht zusammen, kippt es stark. Stehen sie weit auseinander, liegt es ruhig.\n\nBei einer Geraden ist es genauso: Dieselbe Ableseunsicherheit dreht sie viel weniger, wenn die Punkte weit auseinanderliegen.',
        zh: '想象把直尺放在两块不稳的积木上。积木挨得近，直尺就晃得厉害；离得远，就很稳。\n\n直线也一样：各点离得远时，同样的读数误差引起的转动小得多。',
        en: 'Imagine laying a ruler on two wobbly blocks. If they stand close together, it tilts a lot. If they stand far apart, it lies steady.\n\nIt is the same with a straight line: the same uncertainty in reading turns it much less if the points lie far apart.'
      }
    },
    {
      type: 'task',
      sim: { art: 'feder', plan: 'weit', zahl: 20, reset: true, locked: ['art', 'zahl'] },
      text: {
        de: 'Geht es noch besser? Probiere „**nur an den Enden**“: dreimal bei 0 cm und dreimal bei 10 cm.',
        zh: '还能更好吗？试试“**只在两端**”：0 cm 处测三次，10 cm 处测三次。',
        en: 'Can it be even better? Try “**only at the ends**”: three times at 0 cm and three times at 10 cm.'
      },
      goal: s => s.seen.includes('feder:enden:20'),
      done: {
        de: 'Tatsächlich: 0,49 bis 0,51 N/cm. Für die Steigung einer Geraden ist das der beste Plan. Aber er hat einen Haken …',
        zh: '果然：0.49 到 0.51 N/cm。只求直线的斜率，这是最好的方案。但它有个隐患……',
        en: 'Indeed: 0.49 to 0.51 N/cm. For the slope of a straight line this is the best plan. But it has a catch …'
      }
    },
    {
      type: 'predict',
      sim: { art: 'gummi', plan: 'enden', zahl: 1, reset: true, locked: ['art', 'plan', 'zahl'] },
      text: {
        de: 'Nun hängt statt der Feder ein **Gummiband** da, wieder nur an den Enden gemessen. Die Punkte passen genau zur Geraden. Weiß man jetzt, dass beim Gummiband Kraft und Dehnung **proportional** sind?',
        zh: '现在把弹簧换成**橡皮筋**，还是只在两端测量。各点与直线吻合得很好。这样就能说橡皮筋的力和伸长量**成正比**吗？',
        en: 'Now a **rubber band** hangs there instead of the spring, again measured only at the ends. The points fit the line exactly. Do we now know that force and stretch are **proportional** for the rubber band?'
      },
      options: [
        { de: 'Ja, denn die Punkte liegen auf der Geraden.', zh: '能，因为各点都在直线上。', en: 'Yes, because the points lie on the line.' },
        { de: 'Ja, wenn man noch öfter an den Enden misst.', zh: '能，只要在两端再多测几次。', en: 'Yes, if one measures at the ends even more often.' },
        { de: 'Nein, dazwischen hat niemand gemessen.', zh: '不能，中间没有人测过。', en: 'No, nobody has measured in between.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { art: 'gummi', plan: 'enden', zahl: 1, reset: true, locked: ['art'] },
      text: { de: 'Sieh nach: Miss das Gummiband „**weit verteilt**“.', zh: '看一看：对橡皮筋用“**分散开**”的方案。', en: 'Have a look: measure the rubber band “**spread out**”.' },
      goal: s => s.seen.includes('gummi:weit:1') || s.seen.includes('gummi:weit:20'),
      done: {
        de: 'Die Punkte bilden eine geschwungene Linie: erst steil, dann flach, dann wieder steil. Ein Gummiband folgt dem [[hooke|hookeschen Gesetz]] nicht. Mit Messungen nur an den Enden hätten wir das nie bemerkt.',
        zh: '各点连成一条弯曲的线：先陡，再平，然后又陡。橡皮筋不遵守[[hooke|胡克定律]]。如果只在两端测量，我们永远不会发现。',
        en: 'The points form a curved line: first steep, then flat, then steep again. A rubber band does not follow [[hooke|Hooke’s law]]. With measurements only at the ends we would never have noticed.'
      }
    },
    {
      type: 'explain',
      sim: { art: 'gummi', plan: 'weit', zahl: 1, locked: ['art', 'plan', 'zahl'] },
      text: {
        de: 'Ein guter Plan beantwortet vor der ersten Messung diese Fragen:\n\n- **Was ändere ich**, was messe ich, was halte ich fest?\n- **Welcher Bereich?** So weit wie möglich, ohne etwas zu beschädigen.\n- **Wie viele Punkte?** Mindestens fünf bis sechs, auch in der Mitte.\n- **Wie oft wiederholen?** Dort, wo die Werte stark streuen.\n- **Probelauf:** Miss zuerst grob die beiden Enden.',
        zh: '好的方案在第一次测量之前就回答了这些问题：\n\n- **改变什么**，测量什么，保持什么不变？\n- **什么范围？** 尽量宽，但不能损坏东西。\n- **测几个点？** 至少五六个，中间也要有。\n- **重复几次？** 数值分散大的地方多测几次。\n- **预实验：** 先粗略测一下两端。',
        en: 'A good plan answers these questions before the first measurement:\n\n- **What do I change**, what do I measure, what do I keep the same?\n- **Which range?** As wide as possible without damaging anything.\n- **How many points?** At least five to six, in the middle as well.\n- **How often to repeat?** Where the values scatter strongly.\n- **Trial run:** first measure the two ends roughly.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du suchst die Steigung einer Geraden und kannst zwischen 0 und 20 cm messen. Welche fünf Messstellen sind am schlechtesten?',
            zh: '你要求直线的斜率，可以在 0 到 20 cm 之间测量。哪五个测量点最差？',
            en: 'You are looking for the slope of a straight line and can measure between 0 and 20 cm. Which five places are the worst?'
          },
          options: [
            { de: '0, 5, 10, 15, 20 cm', zh: '0、5、10、15、20 cm', en: '0, 5, 10, 15, 20 cm' },
            { de: '0, 1, 10, 19, 20 cm', zh: '0、1、10、19、20 cm', en: '0, 1, 10, 19, 20 cm' },
            { de: '8, 9, 10, 11, 12 cm', zh: '8、9、10、11、12 cm', en: '8, 9, 10, 11, 12 cm' }
          ],
          answer: 2,
          explain: { de: 'Dicht beieinander wackelt die Gerade am meisten.', zh: '挤在一起时，直线晃得最厉害。', en: 'Close together the line wobbles the most.' }
        },
        {
          q: { de: 'Warum misst man auch in der Mitte des Bereichs?', zh: '为什么范围中间也要测？', en: 'Why does one also measure in the middle of the range?' },
          options: [
            { de: 'Damit man eine Krümmung bemerkt.', zh: '为了发现有没有弯曲。', en: 'So that a bend is noticed.' },
            { de: 'Weil dort die Ablesung genauer ist.', zh: '因为那里读数更准。', en: 'Because the reading is more accurate there.' },
            { de: 'Damit die Gerade steiler wird.', zh: '为了让直线更陡。', en: 'So that the line becomes steeper.' }
          ],
          answer: 0,
          explain: { de: 'Durch zwei Enden passt immer eine Gerade.', zh: '两个端点之间总能连一条直线。', en: 'A straight line always fits through two ends.' }
        },
        {
          q: {
            de: 'Du untersuchst, wie schnell Brausetabletten sich bei verschiedenen Temperaturen auflösen. Was ist ein sinnvoller Plan?',
            zh: '你研究泡腾片在不同温度下溶解得多快。哪个方案合理？',
            en: 'You examine how fast effervescent tablets dissolve at different temperatures. What is a sensible plan?'
          },
          options: [
            { de: 'sechsmal bei 20 °C', zh: '在 20 °C 测六次', en: 'six times at 20 °C' },
            {
              de: 'bei 10, 20, 30, 40, 50 und 60 °C, immer mit gleich viel Wasser',
              zh: '在 10、20、30、40、50 和 60 °C 各测一次，水量始终相同',
              en: 'at 10, 20, 30, 40, 50 and 60 °C, always with the same amount of water'
            },
            { de: 'bei 10 °C mit wenig und bei 60 °C mit viel Wasser', zh: '10 °C 用少量水，60 °C 用大量水', en: 'at 10 °C with little and at 60 °C with much water' }
          ],
          answer: 1,
          explain: {
            de: 'Weiter Bereich, Punkte in der Mitte, nur eine Größe geändert.',
            zh: '范围宽，中间有点，只改变一个量。',
            en: 'Wide range, points in the middle, only one quantity changed.'
          }
        }
      ]
    }
  ]
});
