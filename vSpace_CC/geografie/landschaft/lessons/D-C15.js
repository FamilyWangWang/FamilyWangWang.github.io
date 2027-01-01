/* D-C15 · Sturmflut: Wenn der Wind das Meer hebt / 风暴潮：当风把海水推高 / Storm surge: when the wind lifts the sea */
Lab.lesson({
  id: 'D-C15',
  requires: [{ src: 'sims/sturm3d.js', module: true }],
  sim: () => Sims.sturm3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stau', v: 0, h: '40', locked: ['v', 'h'] },
      text: {
        de: 'In der Nacht zum 17. Februar 1962 brachen in Hamburg die Deiche. 315 Menschen starben allein dort. Schuld war kein Erdbeben und kein Regen, sondern der **Wind**.\n\nIm Modell weht er über 400 km flaches Meer auf eine Küste zu. Das Wasser kann dort nicht weiter.',
        zh: '1962 年 2 月 17 日凌晨，汉堡的堤坝决口，仅在那里就有 315 人丧生。原因不是地震，也不是下雨，而是**风**。\n\n模型里，风吹过 400 km 的浅海，直对海岸。水到那里就走不动了。',
        en: 'In the night to 17 February 1962 the dykes broke in Hamburg. 315 people died there alone. The cause was no earthquake and no rain but the **wind**.\n\nIn the model it blows across 400 km of shallow sea towards a coast. There the water cannot go on.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stau', v: 20, h: '20', hide: true, locked: ['v', 'h'] },
      text: {
        de: 'Derselbe Sturm weht über zwei Meere: eines ist **20 m** tief, das andere **100 m**. Wo steigt das Wasser an der Küste höher?',
        zh: '同样的风暴吹过两片海：一片深 **20 m**，另一片深 **100 m**。哪边的岸边水位升得更高？',
        en: 'The same storm blows across two seas: one is **20 m** deep, the other **100 m**. Where does the water rise higher at the coast?'
      },
      options: [
        { de: 'im flachen Meer', zh: '浅海', en: 'in the shallow sea' },
        { de: 'im tiefen Meer, da ist mehr Wasser', zh: '深海，因为水更多', en: 'in the deep sea, there is more water' },
        { de: 'in beiden gleich', zh: '两边一样', en: 'the same in both' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stau', v: 0, h: '40', reset: true },
      text: {
        de: 'Stelle **40 m** Tiefe ein und vergleiche Wind von **15** und **30 m/s**. Prüfe dann **20 m** und **100 m** Tiefe bei 30 m/s.',
        zh: '把深度设为 **40 m**，比较 **15** 和 **30 m/s** 的风。再在 30 m/s 下试试 **20 m** 和 **100 m** 深。',
        en: 'Set a depth of **40 m** and compare wind of **15** and **30 m/s**. Then check depths of **20 m** and **100 m** at 30 m/s.'
      },
      goal: s => ['v:15:40', 'v:30:40', 'v:30:20', 'v:30:100'].every(x => s.seen.includes(x)),
      done: {
        de: '**Doppelter Wind, vierfacher Stau:** 0,7 m werden zu 2,8 m. Die Kraft des Windes wächst mit dem Quadrat der Geschwindigkeit.\n\nIn flachem Wasser ist der Stau größer: 5,6 m bei 20 m Tiefe, nur 1,1 m bei 100 m. Im tiefen Meer kann das Wasser unten leichter zurückströmen. Die südliche Nordsee ist flach und läuft auf die Deutsche Bucht zu. Das macht sie gefährlich.',
        zh: '**风速加倍，壅水变四倍：** 0.7 m 变成 2.8 m。风的作用力与速度的平方成正比。\n\n浅水里壅得更高：20 m 深时 5.6 m，100 m 深时只有 1.1 m。在深海里，水更容易从下面流回去。北海南部很浅，又向德国湾收拢，所以很危险。',
        en: '**Twice the wind, four times the set-up:** 0.7 m become 2.8 m. The force of the wind grows with the square of the speed.\n\nIn shallow water the set-up is larger: 5.6 m at a depth of 20 m, only 1.1 m at 100 m. In the deep sea the water can flow back below more easily. The southern North Sea is shallow and narrows towards the German Bight. That makes it dangerous.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'summe', d: 6, hide: true, locked: ['d'] },
      text: {
        de: 'Ein Sturm hebt das Wasser kurzzeitig um **3 m**. Dazu kommt die Gezeit, von 1,5 m unter bis 1,5 m über dem Mittelwasser. Wann ist die Gefahr am größten?',
        zh: '风暴在短时间内把水位抬高 **3 m**。再加上潮汐，从平均海面以下 1.5 m 到以上 1.5 m。什么时候最危险？',
        en: 'A storm lifts the water by **3 m** for a short time. Added to this is the tide, from 1.5 m below to 1.5 m above mean water. When is the danger greatest?'
      },
      options: [
        { de: 'wenn der Höhepunkt des Sturms auf Niedrigwasser fällt', zh: '风暴高峰正逢低潮时', en: 'when the peak of the storm falls on low tide' },
        { de: 'Die Uhrzeit spielt keine Rolle.', zh: '时间无关紧要。', en: 'The time does not matter.' },
        { de: 'wenn der Höhepunkt des Sturms auf Hochwasser fällt', zh: '风暴高峰正逢高潮时', en: 'when the peak of the storm falls on high tide' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'summe', d: 3, reset: true },
      text: {
        de: 'Verschiebe den Sturm: einmal **genau auf Hochwasser** (0 h), einmal **6 Stunden** später.',
        zh: '移动风暴：一次**正好在高潮**（0 h），一次晚 **6 小时**。',
        en: 'Shift the storm: once **exactly on high tide** (0 h), once **6 hours** later.'
      },
      goal: s => s.seen.includes('d:0') && s.seen.includes('d:6'),
      done: {
        de: 'Treffen beide zusammen, steht das Wasser **4,5 m** über dem Mittelwasser. Sechs Stunden später sind es höchstens 2,1 m. Derselbe Sturm, aber ein ganz anderer Ausgang.\n\nDeshalb rechnen die Warndienste beides zusammen. Von einer Sturmflut spricht man an der deutschen Nordseeküste ab 1,5 m über dem mittleren Hochwasser, von einer sehr schweren ab 3,5 m.',
        zh: '两者碰在一起，水位比平均海面高 **4.5 m**。晚六小时，最高只有 2.1 m。同样的风暴，结果完全不同。\n\n所以预警部门把两者加在一起计算。在德国北海沿岸，超过平均高潮位 1.5 m 就叫风暴潮，超过 3.5 m 叫特大风暴潮。',
        en: 'If both coincide, the water stands **4.5 m** above mean water. Six hours later it is at most 2.1 m. The same storm but quite a different outcome.\n\nThat is why the warning services add both. On the German North Sea coast people speak of a storm surge from 1.5 m above mean high water, of a very severe one from 3.5 m.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'deich', n: '3', hide: true, locked: ['n'] },
      text: {
        de: 'Das Wasser steht 5 m hoch, der Deich ist 8 m hoch. Trotzdem kann Wasser über die Krone kommen, denn **Wellen laufen** die Böschung hinauf. Welche Form hilft am besten bei gleicher Höhe?',
        zh: '水位 5 m，堤高 8 m。水仍可能漫过堤顶，因为**波浪会沿斜坡往上冲**。高度相同，哪种形状最有用？',
        en: 'The water stands 5 m high, the dyke is 8 m high. Water can still get over the crest, for **waves run up** the slope. Which shape helps best at the same height?'
      },
      options: [
        { de: 'möglichst steil, wie eine Mauer', zh: '尽量陡，像一堵墙', en: 'as steep as possible, like a wall' },
        { de: 'eine flache, lange Böschung', zh: '平缓的长斜坡', en: 'a gentle, long slope' },
        { de: 'Die Form ist egal, nur die Höhe zählt.', zh: '形状无所谓，只看高度。', en: 'The shape does not matter, only the height counts.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'deich', n: '3', reset: true },
      text: { de: 'Prüfe alle **drei** Böschungen. Welche hält dicht?', zh: '检查全部**三种**坡度。哪一种挡得住？', en: 'Check all **three** slopes. Which one keeps the water out?' },
      goal: s => ['n:3', 'n:4', 'n:6'].every(x => s.seen.includes(x)),
      done: {
        de: 'Im Modell laufen die Wellen bei 1 : 3 bis 10,3 m hinauf, bei 1 : 4 bis 9 m, bei 1 : 6 nur bis 7,7 m. Auf der langen Schräge verlieren sie ihre Kraft.\n\nAlte Deiche waren schmal und steil. 1962 lief Wasser über sie hinweg und weichte sie von **hinten** auf, bis sie brachen. Danach baute man sie höher **und** flacher. 1976 kam eine noch höhere Flut, und in Hamburg hielten die neuen Hauptdeiche.',
        zh: '模型里，坡度 1 : 3 时波浪冲到 10.3 m，1 : 4 时 9 m，1 : 6 时只到 7.7 m。波浪在长斜坡上失去力量。\n\n老堤又窄又陡。1962 年，水漫过堤顶，从**背面**把堤泡软，最后决口。此后堤坝建得更高，**也**更缓。1976 年来了更高的潮水，汉堡新的主堤顶住了。',
        en: 'In the model the waves run up to 10.3 m at 1 : 3, to 9 m at 1 : 4 and only to 7.7 m at 1 : 6. On the long slope they lose their power.\n\nOld dykes were narrow and steep. In 1962 water ran over them and softened them from **behind** until they broke. After that they were built higher **and** gentler. In 1976 an even higher surge came, and in Hamburg the new main dykes held.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'summe', d: 0 },
      text: {
        de: 'Steigt der Meeresspiegel, beginnt jede Sturmflut schon auf einer höheren Stufe. Neue Deiche bekommen deshalb eine breite Krone, auf die man später noch etwas aufsetzen kann.\n\n**Bei einer Warnung** gilt: weg vom Wasser, nicht in Keller und Tiefgaragen gehen, Radio hören, den Anweisungen der Feuerwehr folgen.',
        zh: '海平面上升后，每次风暴潮的起点就更高。所以新堤的堤顶做得很宽，以后还能再加高。\n\n**收到警报时**：远离水边，不要进地下室和地下车库，收听广播，听从消防人员的指挥。',
        en: 'If the sea level rises, every storm surge already starts on a higher step. So new dykes get a broad crest on which something can be added later.\n\n**In case of a warning:** get away from the water, do not go into cellars and underground car parks, listen to the radio and follow the instructions of the fire brigade.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Wind von 10 m/s staut das Wasser um 0,3 m. Wie viel etwa bei 30 m/s (sonst alles gleich)?',
            zh: '10 m/s 的风使水位壅高 0.3 m。其他条件相同，30 m/s 时约是多少？',
            en: 'A wind of 10 m/s sets the water up by 0.3 m. About how much at 30 m/s (all else equal)?'
          },
          options: [{ de: '0,9 m', zh: '0.9 m', en: '0.9 m' }, { de: '2,7 m', zh: '2.7 m', en: '2.7 m' }, { de: '0,3 m', zh: '0.3 m', en: '0.3 m' }],
          answer: 1,
          explain: { de: 'Dreifacher Wind, neunfacher Stau: 9 · 0,3 = 2,7.', zh: '风速三倍，壅水九倍：9 × 0.3 = 2.7。', en: 'Three times the wind, nine times the set-up: 9 · 0.3 = 2.7.' }
        },
        {
          q: {
            de: 'Der Wind weht kräftig vom Land aufs Meer hinaus. Was geschieht an dieser Küste?',
            zh: '强风从陆地吹向大海。这处海岸会怎样？',
            en: 'The wind blows strongly from the land out to sea. What happens at this coast?'
          },
          options: [
            { de: 'Eine Sturmflut droht.', zh: '可能有风暴潮。', en: 'A storm surge threatens.' },
            { de: 'Der Wasserstand ändert sich nie durch Wind.', zh: '风从不影响水位。', en: 'The water level never changes because of wind.' },
            { de: 'Das Wasser sinkt unter den normalen Stand.', zh: '水位低于正常。', en: 'The water sinks below the normal level.' }
          ],
          answer: 2,
          explain: { de: 'Der Wind schiebt das Wasser von der Küste weg.', zh: '风把水推离海岸。', en: 'The wind pushes the water away from the coast.' }
        },
        {
          q: {
            de: 'Warum kann die Uhrzeit, zu der ein Sturm ankommt, über Leben und Tod entscheiden?',
            zh: '为什么风暴到达的时刻可能决定生死？',
            en: 'Why can the time at which a storm arrives decide over life and death?'
          },
          options: [
            { de: 'Nachts weht kein Wind.', zh: '夜里没有风。', en: 'No wind blows at night.' },
            { de: 'Gezeit und Windstau addieren sich.', zh: '潮汐和风壅水会叠加。', en: 'Tide and wind set-up add up.' },
            { de: 'Deiche sind morgens härter.', zh: '堤坝早晨更硬。', en: 'Dykes are harder in the morning.' }
          ],
          answer: 1,
          explain: {
            de: 'Bei Hochwasser kommt der Stau auf einen schon hohen Stand obendrauf.',
            zh: '高潮时，风壅水叠加在本来就高的水位上。',
            en: 'At high tide the set-up comes on top of a level that is already high.'
          }
        },
        {
          q: {
            de: 'Wellen laufen am Deich 1 : 4 um 4 m hinauf. Wie viel wäre es nach dem Modell bei 1 : 8?',
            zh: '在 1 : 4 的堤坡上波浪爬高 4 m。按模型，1 : 8 时是多少？',
            en: 'Waves run up a dyke of 1 : 4 by 4 m. How much would it be at 1 : 8 according to the model?'
          },
          options: [{ de: '2 m', zh: '2 m', en: '2 m' }, { de: '8 m', zh: '8 m', en: '8 m' }, { de: '4 m', zh: '4 m', en: '4 m' }],
          answer: 0,
          explain: { de: 'Halb so steil, halb so hoher Auflauf.', zh: '坡度减半，爬高减半。', en: 'Half as steep, half the run-up.' }
        }
      ]
    }
  ]
});
