/* U-B07 · Wissen: Mondlandung: bremsen ohne Luft */
Lab.deep({
  id: 'U-B07',
  lead: {
    de: 'Auf dem Mond hilft kein Fallschirm und kein Flügel. Wer dort landet, reitet auf einem Feuerstrahl nach unten.',
    zh: '在月球上，降落伞和机翼都没用。要在那里着陆，只能骑着火焰降下去。',
    en: 'On the Moon neither parachute nor wing helps. Whoever lands there rides down on a jet of fire.'
  },
  seen: {
    de: 'Hammer und Feder kamen auf dem Mond gleichzeitig an. Der Fallschirm hing schlaff. Unsere Fähre fiel aus 1500 m:\n\n<table><tr><th>gezündet in</th><th>Ergebnis</th></tr><tr><td>600 m</td><td>steht schon 150 m über dem Boden still</td></tr><tr><td>500 m</td><td>weiche Landung</td></tr><tr><td>400 m</td><td>Aufprall mit 112 km/h</td></tr></table>',
    zh: '锤子和羽毛在月球上同时落地。降落伞软软地垂着。我们的登月舱从 1500 m 落下：\n\n<table><tr><th>点火高度</th><th>结果</th></tr><tr><td>600 m</td><td>在离地 150 m 处就停住了</td></tr><tr><td>500 m</td><td>软着陆</td></tr><tr><td>400 m</td><td>以 112 km/h 撞上</td></tr></table>',
    en: 'Hammer and feather arrived on the Moon at the same time. The parachute hung limp. Our lander fell from 1500 m:\n\n<table><tr><th>ignited at</th><th>result</th></tr><tr><td>600 m</td><td>already stands still 150 m above the ground</td></tr><tr><td>500 m</td><td>soft landing</td></tr><tr><td>400 m</td><td>impact at 112 km/h</td></tr></table>'
  },
  why: {
    de: '**Warum fallen auf dem Mond alle Dinge gleich?** Ein Hammer wird stärker angezogen als eine Feder, aber er ist auch schwerer in Bewegung zu setzen. Beides gleicht sich genau aus. Auf der Erde sieht man das nicht, weil die Luft die Feder bremst.\n\n**Wie bremst ein Triebwerk?** Es stößt heißes Gas nach unten aus. Das Gas drückt die Fähre im Gegenzug nach oben. Luft braucht es dafür nicht, denn die Fähre stößt sich an ihrem eigenen Gas ab.\n\n**Warum kostet Schweben so viel?** Wer schwebt, muss ständig so viel Schub geben, wie die Fähre wiegt. Der Tank wird leerer, aber man kommt dem Boden nicht näher. Bei Apollo 11 blieb nach der Suche nach einem ebenen Platz nur noch Treibstoff für weniger als eine Minute.\n\n**Warum gibt man nicht erst im letzten Moment Vollgas?** Rechnerisch wäre das am sparsamsten. Aber zündet das Triebwerk eine Sekunde zu spät, ist die Fähre verloren. Deshalb beginnt man früher, regelt den Schub und lässt sich zum Schluss langsam sinken.\n\n**Warum hat die Fähre so breite Beine?** Der Boden kann schräg oder steinig sein. Breite Beine verhindern das Umkippen. In ihnen steckt zusammendrückbares Material, das den letzten Stoß schluckt.\n\n**Wie fliegt man wieder weg?** Der untere Teil der Fähre blieb als Startrampe stehen. Nur die kleine Kabine flog zurück. Wegen der geringen Schwerkraft genügte dafür ein kleines Triebwerk.',
    zh: '**在月球上为什么一切下落得一样快？** 锤子受到的引力比羽毛大，但也更难被推动。两者正好抵消。在地球上看不出来，因为空气让羽毛变慢。\n\n**发动机怎样减速？** 它向下喷出炽热的气体，气体反过来把登月舱往上推。这不需要空气，因为登月舱是靠自己的气体来推的。\n\n**悬停为什么这么费燃料？** 悬停时，推力必须一直等于登月舱的重量。燃料越来越少，却没有离地面更近。阿波罗 11 号为了找平坦的地方，最后剩下的燃料不够用一分钟。\n\n**为什么不等到最后一刻再开足马力？** 计算上那样最省。可发动机只要晚一秒点火，登月舱就完了。所以要早些开始，调节推力，最后慢慢降落。\n\n**登月舱的腿为什么张得那么开？** 地面可能倾斜或有石头。宽宽的腿能防止翻倒。腿里还有可以压扁的材料，吸收最后的冲击。\n\n**怎么再飞走？** 登月舱的下半部分留在月面当发射台，只有小小的座舱飞回去。因为引力小，一台小发动机就够了。',
    en: '**Why does everything fall equally on the Moon?** A hammer is pulled more strongly than a feather, but it is also harder to set in motion. The two cancel exactly. On the Earth you do not see this because the air slows the feather.\n\n**How does an engine brake?** It throws hot gas downwards. In return the gas pushes the lander upwards. It needs no air for that, because the lander pushes itself off from its own gas.\n\n**Why does hovering cost so much?** If you hover you must constantly give as much thrust as the lander weighs. The tank gets emptier, but you do not get any closer to the ground. On Apollo 11, after the search for a level place, fuel was left for less than a minute.\n\n**Why not give full thrust only at the last moment?** By calculation that would be the thriftiest way. But if the engine ignites one second late, the lander is lost. So one begins earlier, controls the thrust and sinks slowly at the end.\n\n**Why does the lander have such wide legs?** The ground may be sloping or stony. Wide legs prevent it from tipping over. Inside them is material that can be crushed and swallows the last bump.\n\n**How do you fly away again?** The lower part of the lander stayed behind as a launch pad. Only the small cabin flew back. Because of the low gravity a small engine was enough.'
  },
  formula: {
    intro: {
      de: 'Wie schnell ist etwas nach einem Fall ohne Luft? Entscheidend sind Fallhöhe und Schwerkraft.',
      zh: '没有空气时，下落后速度是多少？取决于下落高度和引力。',
      en: 'How fast is something after a fall without air? What matters is the height of the fall and gravity.'
    },
    eq: 'v = √(2 · g · h)',
    read: { de: 'v gleich Wurzel aus zwei g h', zh: 'v 等于根号 2 g h', en: 'v equals the square root of two g h' },
    symbols: [
      [
        'g',
        {
          de: 'Fallbeschleunigung: Mond 1,62 m/s², Erde 9,81 m/s²',
          zh: '重力加速度：月球 1.62 m/s²，地球 9.81 m/s²',
          en: 'acceleration of free fall: Moon 1.62 m/s², Earth 9.81 m/s²'
        }
      ],
      ['h', { de: 'Fallhöhe', zh: '下落高度', en: 'height of the fall' }]
    ],
    example: {
      de: 'Unsere Fähre fällt von 1500 m bis 500 m, also h = 1000 m:\n\n1. 2 · 1,62 · 1000 = 3240\n2. √3240 ≈ 57 m/s, das sind 205 km/h\n\nZum Bremsen hat sie 500 m. Das Triebwerk drückt mit dem Dreifachen ihres Gewichts: Einmal das Gewicht hebt die Schwerkraft auf, der Rest bremst doppelt so stark, wie der Mond beschleunigt. Darum genügt die halbe Strecke.',
      zh: '登月舱从 1500 m 落到 500 m，即 h = 1000 m：\n\n1. 2 · 1.62 · 1000 = 3240\n2. √3240 ≈ 57 m/s，也就是 205 km/h\n\n它有 500 m 用来减速。发动机的推力是重量的三倍：一倍抵消引力，其余两倍用来减速，效果是月球加速的两倍。所以一半的距离就够了。',
      en: 'Our lander falls from 1500 m to 500 m, so h = 1000 m:\n\n1. 2 · 1.62 · 1000 = 3240\n2. √3240 ≈ 57 m/s, that is 205 km/h\n\nIt has 500 m for braking. The engine pushes with three times its weight: one part cancels gravity, the rest brakes twice as strongly as the Moon speeds it up. That is why half the distance is enough.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Schwere Dinge fallen schneller.“', zh: '“重的东西落得更快。”', en: '"Heavy things fall faster."' },
      fix: {
        de: 'Ohne Luft fallen alle gleich schnell, auch auf der Erde in einer luftleeren Röhre.',
        zh: '没有空气时一切下落得一样快，在地球上抽空的管子里也是。',
        en: 'Without air everything falls equally fast, on the Earth too inside a tube without air.'
      }
    },
    {
      claim: { de: '„Ein Triebwerk braucht Luft, um sich abzustoßen.“', zh: '“发动机要靠推空气。”', en: '"An engine needs air to push against."' },
      fix: {
        de: 'Es stößt sich am eigenen Gas ab. Im leeren Raum klappt das sogar besser.',
        zh: '它推的是自己的气体。在真空里效果甚至更好。',
        en: 'It pushes against its own gas. In empty space this even works better.'
      }
    },
    {
      claim: { de: '„Auf dem Mond gibt es keine Schwerkraft.“', zh: '“月球上没有引力。”', en: '"There is no gravity on the Moon."' },
      fix: {
        de: 'Es ist ein Sechstel der irdischen. Ein Sturz aus 500 m wäre tödlich.',
        zh: '有地球的六分之一。从 500 m 摔下来是致命的。',
        en: 'It is one sixth of that on the Earth. A fall from 500 m would be deadly.'
      }
    }
  ],
  life: {
    de: '**Papierversuch.** Lass ein Buch und ein Blatt nebeneinander fallen. Lege dann das Blatt oben auf das Buch: Nun fallen beide zusammen, denn das Buch räumt die Luft weg.\n\n**Luftballon.** Lass einen aufgeblasenen Ballon los. Er fliegt, weil er Luft nach hinten ausstößt.\n\n**Mars.** Dort gibt es dünne Luft. Sonden nutzen erst einen Hitzeschild, dann einen Schirm und zuletzt Triebwerke.\n\n**Raketenstufen.** Manche Raketen landen heute auch auf der Erde auf ihrem Feuerstrahl.',
    zh: '**纸的实验。** 让一本书和一张纸并排落下。再把纸平放在书上面：现在一起落下，因为书替纸挡开了空气。\n\n**气球。** 放开一个吹好的气球，它会飞，因为它向后喷出空气。\n\n**火星。** 那里有稀薄的空气。探测器先用隔热罩，再用降落伞，最后用发动机。\n\n**火箭级。** 现在有些火箭在地球上也能靠自己的火焰着陆。',
    en: '**Paper experiment.** Let a book and a sheet of paper fall side by side. Then lay the sheet on top of the book: now both fall together, because the book clears the air out of the way.\n\n**Balloon.** Let go of a blown-up balloon. It flies because it throws out air backwards.\n\n**Mars.** There is thin air there. Probes first use a heat shield, then a parachute and finally engines.\n\n**Rocket stages.** Today some rockets also land on the Earth on their jet of fire.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Astronaut wiegt auf der Erde 90 kg mit Anzug. Was zeigt eine Erdwaage auf dem Mond ungefähr?',
        zh: '宇航员连同宇航服在地球上称 90 kg。把同一台秤拿到月球上，大约显示多少？',
        en: 'An astronaut weighs 90 kg on the Earth with the suit. About what does a scale from the Earth show on the Moon?'
      },
      options: [{ de: '90 kg', zh: '90 kg', en: '90 kg' }, { de: '15 kg', zh: '15 kg', en: '15 kg' }, { de: '0 kg', zh: '0 kg', en: '0 kg' }],
      answer: 1,
      explain: { de: '90 : 6 = 15', zh: '90 : 6 = 15', en: '90 : 6 = 15' }
    },
    {
      q: {
        de: 'Eine Fähre schwebt regungslos über dem Mond. Wie groß ist der Schub?',
        zh: '登月舱静止悬停在月面上方。推力多大？',
        en: 'A lander hovers motionless above the Moon. How large is the thrust?'
      },
      options: [
        { de: 'genau so groß wie ihr Gewicht dort', zh: '正好等于它在那里的重量', en: 'exactly as large as its weight there' },
        { de: 'null', zh: '零', en: 'zero' },
        { de: 'doppelt so groß wie ihr Gewicht dort', zh: '是它在那里重量的两倍', en: 'twice as large as its weight there' }
      ],
      answer: 0,
      explain: { de: 'Beide Kräfte heben sich auf.', zh: '两个力互相抵消。', en: 'The two forces cancel.' }
    },
    {
      q: {
        de: 'Man lässt auf dem Mond einen Amboss und ein Blatt Papier fallen. Was stimmt?',
        zh: '在月球上放开一个铁砧和一张纸。哪个说法对？',
        en: 'On the Moon you drop an anvil and a sheet of paper. What is right?'
      },
      options: [
        { de: 'Der Amboss kommt zuerst an.', zh: '铁砧先落地。', en: 'The anvil arrives first.' },
        { de: 'Das Papier segelt hin und her.', zh: '纸会左右飘。', en: 'The paper sails to and fro.' },
        { de: 'Beide kommen gleichzeitig an.', zh: '两者同时落地。', en: 'Both arrive at the same time.' }
      ],
      answer: 2,
      explain: { de: 'Ohne Luft wird nichts gebremst.', zh: '没有空气，什么都不会被减速。', en: 'Without air nothing is slowed down.' }
    }
  ],
  ledger: [
    { v: 3240, calc: () => 2 * 1.62 * 1000, note: '' },
    { v: 57, calc: () => Math.round(Math.sqrt(3240)), note: '' },
    { v: 205, calc: () => Math.round(57 * 3.6), note: '' },
    { v: 1000, calc: () => 1500 - 500, note: '' },
    { v: 15, calc: () => 90 / 6, note: '' },
    { v: 112, calc: () => Math.round(31.18 * 3.6), note: '' }
  ]
});
