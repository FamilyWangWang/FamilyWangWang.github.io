/* HT-C01 · Antikythera: ein Computer aus Zahnrädern / 安提基特拉：齿轮做的计算机 / Antikythera: a computer made of gears */
Lab.lesson({
  id: 'HT-C01',
  requires: [{ src: 'sims/antikythera3d.js', module: true }],
  sim: () => Sims.antikythera3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'paar', z: '48', u: 0, reset: true, locked: ['z', 'u'] },
      text: {
        de: '1901 holten Taucher vor der griechischen Insel **Antikythera** einen grünen Klumpen Bronze aus einem Schiffswrack. Erst Röntgenbilder zeigten, was darin steckt: mindestens **30 Zahnräder** mit winzigen dreieckigen Zähnen.\n\nDas Gerät ist über 2000 Jahre alt. Drehte man an einer Kurbel, zeigten Zeiger, wo Sonne und Mond stehen und wann eine Finsternis droht.',
        zh: '1901 年，潜水员在希腊的**安提基特拉**岛附近，从沉船里捞出一团发绿的青铜。后来用 X 光才看清里面是什么：至少 **30 个齿轮**，长着细小的三角形齿。\n\n这台仪器有两千多年历史。摇动手柄，指针就会显示太阳和月亮的位置，以及什么时候可能发生日食、月食。',
        en: 'In 1901 divers brought up a green lump of bronze from a shipwreck off the Greek island of **Antikythera**. Only X-ray pictures showed what is inside: at least **30 gear wheels** with tiny triangular teeth.\n\nThe device is more than 2000 years old. When somebody turned a crank, pointers showed where Sun and Moon stand and when an eclipse threatens.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'paar', z: '24', u: 0, hide: true, locked: ['z', 'u'] },
      text: {
        de: 'Ein Rad mit **48** Zähnen greift in eines mit **24** Zähnen. Das große Rad dreht sich **einmal**. Was macht das kleine?',
        zh: '一个 **48** 齿的齿轮带动一个 **24** 齿的齿轮。大轮转**一圈**，小轮怎样？',
        en: 'A wheel with **48** teeth meshes with one with **24** teeth. The large wheel turns **once**. What does the small one do?'
      },
      options: [
        { de: 'eine halbe Umdrehung', zh: '转半圈', en: 'half a turn' },
        { de: 'zwei Umdrehungen in Gegenrichtung', zh: '反方向转两圈', en: 'two turns the other way round' },
        { de: 'zwei Umdrehungen in dieselbe Richtung', zh: '同方向转两圈', en: 'two turns in the same direction' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'paar', z: '48', u: 0, reset: true },
      text: {
        de: 'Drehe die Kurbel **einmal** herum, mit dem Rad mit **24** Zähnen und mit dem mit **96**.',
        zh: '把手柄转**一圈**：一次带动 **24** 齿的轮，一次带动 **96** 齿的轮。',
        en: 'Turn the crank **once**, with the wheel of **24** teeth and with the one of **96**.'
      },
      goal: s => s.seen.includes('p:24:1') && s.seen.includes('p:96:1'),
      done: {
        de: '2 Umdrehungen und 0,5 Umdrehungen. An der Berührstelle laufen immer gleich viele Zähne vorbei. Darum gilt: Umdrehungen rechts = Umdrehungen links **· 48 : Zähnezahl rechts**.',
        zh: '2 圈和 0.5 圈。在接触处，两边走过的齿数总是一样多。所以：右边圈数 = 左边圈数 **× 48 ÷ 右边齿数**。',
        en: '2 turns and 0.5 turns. At the point of contact the same number of teeth always passes on both sides. So: turns on the right = turns on the left **· 48 : number of teeth on the right**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zug', n: 3, j: 1, hide: true, locked: ['n', 'j'] },
      text: {
        de: 'Zum Mondzeiger führen drei Paare hintereinander: **64 : 38**, **48 : 24** und **127 : 32**. Einzeln machen sie aus einer Umdrehung etwa 1,7, dann 2, dann 4. Wie oft dreht sich das letzte Rad in **einem Jahr**, also bei einer Umdrehung vorn?',
        zh: '通向月亮指针的有依次相连的三对齿轮：**64 : 38**、**48 : 24** 和 **127 : 32**。它们单独分别把一圈变成约 1.7 圈、2 圈和 4 圈。前面转一圈是**一年**，最后一个轮子转几圈？',
        en: 'Three pairs in a row lead to the Moon pointer: **64 : 38**, **48 : 24** and **127 : 32**. On their own they turn one turn into about 1.7, then 2, then 4. How often does the last wheel turn in **one year**, that is for one turn at the front?'
      },
      options: [
        { de: 'etwa 4-mal', zh: '约 4 圈', en: 'about 4 times' },
        { de: 'etwa 7,7-mal', zh: '约 7.7 圈', en: 'about 7.7 times' },
        { de: 'etwa 13,4-mal', zh: '约 13.4 圈', en: 'about 13.4 times' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zug', n: 1, j: 1, reset: true },
      text: {
        de: 'Schalte alle **drei** Paare ein und kurble dann bis **19 Jahre**.',
        zh: '接上全部**三**对齿轮，然后摇到 **19 年**。',
        en: 'Switch on all **three** pairs and then crank up to **19 years**.'
      },
      goal: s => s.seen.includes('z:3:1') && s.seen.includes('z:3:19'),
      done: {
        de: 'Die Übersetzungen werden **malgenommen**: 13,37 Umdrehungen im Jahr. So oft läuft der Mond vor den Sternen herum. Nach 19 Jahren sind es genau **254**, eine ganze Zahl. Diesen Zusammenhang hatten Himmelsbeobachter über Generationen gefunden. Hier steckt er in Zähnen aus Bronze.',
        zh: '传动比是**相乘**的：一年 13.37 圈，正是月亮相对于星星一年绕的圈数。19 年后正好 **254** 圈，是个整数。这个规律，是一代代观天者发现的，在这里变成了青铜的齿。',
        en: 'The ratios are **multiplied**: 13.37 turns a year. That is how often the Moon goes around against the stars. After 19 years it is exactly **254**, a whole number. Sky watchers had found this relation over generations. Here it is stored in teeth of bronze.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'saros', k: 0, hide: true, locked: ['k'] },
      text: {
        de: 'Auf der Rückseite zählt eine Spirale **223 Monate**. Nach dieser Zeit wiederholt sich eine Sonnenfinsternis fast genau. Es sind 6585 Tage **und etwa ein Drittel Tag**. Wo ist die nächste Finsternis dann zu sehen?',
        zh: '背面有一条螺旋刻度，数着 **223 个月**。过了这么久，日食几乎会原样重演。这段时间是 6585 天**又约三分之一天**。那么下一次日食会在哪里看到？',
        en: 'On the back a spiral counts **223 months**. After this time an eclipse of the Sun repeats almost exactly. It is 6585 days **and about a third of a day**. Where is the next eclipse seen then?'
      },
      options: [
        { de: 'wieder am selben Ort', zh: '还在原地', en: 'at the same place again' },
        { de: 'ein Drittel der Erdumdrehung weiter westlich', zh: '向西三分之一圈的地方', en: 'a third of a turn of the Earth further west' },
        { de: 'genau auf der anderen Seite der Erde', zh: '正好在地球另一面', en: 'exactly on the other side of the Earth' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'saros', k: 0, reset: true },
      text: { de: 'Gehe **drei** Perioden weiter.', zh: '往后推**三**个周期。', en: 'Go **three** periods further.' },
      goal: s => s.seen.includes('s:3'),
      done: {
        de: 'In einem Drittel Tag dreht sich die Erde um ein Drittel weiter. Nach drei Perioden, etwa 54 Jahren, liegt die Finsternis wieder in der Nähe. Auch dafür hatte das Gerät eine eigene kleine Anzeige.',
        zh: '三分之一天里，地球又转了三分之一圈。三个周期之后，约 54 年，日食又回到附近。仪器上还专门有一个小表盘来显示这一点。',
        en: 'In a third of a day the Earth turns on by a third. After three periods, about 54 years, the eclipse lies nearby again. The device even had a small dial of its own for this.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zug', n: 3, j: 19 },
      text: {
        de: 'Wer das Gerät baute, ist unbekannt. Es muss Vorgänger gegeben haben, denn so etwas gelingt nicht beim ersten Versuch. Gefunden hat man keinen.\n\nWarum? Bronze war wertvoll und wurde **eingeschmolzen**. Dieses eine Stück blieb übrig, weil es auf dem Meeresgrund lag. Ähnlich feine Räderwerke kennen wir in Europa erst wieder von den großen Uhren des 14. Jahrhunderts.\n\nUnser Modell zeigt nur die drei Paare für den Mond.',
        zh: '仪器是谁做的，没有人知道。它之前一定有过更早的作品，因为这种东西不可能一次成功，可是一件也没有找到。\n\n为什么？青铜很值钱，会被**熔掉**重用。这一件能留下来，是因为它沉在海底。在欧洲，同样精细的齿轮装置，要到 14 世纪的大钟才重新出现。\n\n我们的模型只做了月亮的那三对齿轮。',
        en: 'Who built the device is unknown. There must have been earlier ones, since something like this does not succeed at the first attempt. None has been found.\n\nWhy? Bronze was valuable and was **melted down**. This one piece remained because it lay on the sea floor. In Europe we know gear trains of similar fineness again only from the great clocks of the 14th century.\n\nOur model shows only the three pairs for the Moon.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Rad mit 60 Zähnen treibt eines mit 20 Zähnen. Auf dessen Achse sitzt ein Rad mit 40 Zähnen, das eines mit 10 Zähnen treibt. Das erste dreht sich einmal. Wie oft dreht sich das letzte?',
            zh: '60 齿的轮带动 20 齿的轮；同一根轴上还有一个 40 齿的轮，带动 10 齿的轮。第一个转一圈，最后一个转几圈？',
            en: 'A wheel with 60 teeth drives one with 20 teeth. On the axle of that one sits a wheel with 40 teeth that drives one with 10 teeth. The first turns once. How often does the last one turn?'
          },
          options: [{ de: '7-mal', zh: '7 圈', en: '7 times' }, { de: '12-mal', zh: '12 圈', en: '12 times' }, { de: '4-mal', zh: '4 圈', en: '4 times' }],
          answer: 1,
          explain: { de: '3 · 4 = 12', zh: '3 × 4 = 12', en: '3 · 4 = 12' }
        },
        {
          q: { de: 'Warum fand man bisher nur dieses eine Gerät?', zh: '为什么至今只找到这一台？', en: 'Why has only this one device been found so far?' },
          options: [
            { de: 'Es wurde sicher nur eines gebaut.', zh: '肯定只造过一台。', en: 'Certainly only one was built.' },
            { de: 'Alte Bronze wurde meist eingeschmolzen.', zh: '旧青铜大多被熔掉了。', en: 'Old bronze was mostly melted down.' },
            { de: 'Bronze löst sich an der Luft auf.', zh: '青铜在空气中会溶解。', en: 'Bronze dissolves in air.' }
          ],
          answer: 1,
          explain: { de: 'Im Wrack kam niemand mehr daran.', zh: '沉船里的，谁也拿不到。', en: 'In the wreck nobody could get at it any more.' }
        },
        {
          q: {
            de: 'Drei Räder greifen in einer Reihe ineinander. Das erste dreht sich im Uhrzeigersinn. Wie dreht sich das dritte?',
            zh: '三个齿轮排成一排，依次啮合。第一个顺时针转，第三个怎么转？',
            en: 'Three wheels mesh in a row. The first turns clockwise. How does the third one turn?'
          },
          options: [
            { de: 'gegen den Uhrzeigersinn', zh: '逆时针', en: 'anticlockwise' },
            { de: 'gar nicht', zh: '不转', en: 'not at all' },
            { de: 'im Uhrzeigersinn', zh: '顺时针', en: 'clockwise' }
          ],
          answer: 2,
          explain: {
            de: 'Jede Berührung kehrt die Richtung um, zweimal umkehren ergibt wieder dieselbe.',
            zh: '每啮合一次，方向就反一次；反两次又一样了。',
            en: 'Every contact reverses the direction, reversing twice gives the same one again.'
          }
        }
      ]
    }
  ]
});
