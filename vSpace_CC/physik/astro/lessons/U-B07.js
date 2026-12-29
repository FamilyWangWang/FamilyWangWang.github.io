/* U-B07 · Mondlandung: bremsen ohne Luft / 登月：没有空气怎么刹车 / Landing on the Moon: braking without air */
Lab.lesson({
  id: 'U-B07',
  requires: [{ src: 'sims/landung3d.js', module: true }],
  sim: () => Sims.landung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fall', ort: 'erde', ding: 'feder', ab: false, reset: true, locked: ['ort', 'ding', 'los'] },
      text: {
        de: 'Auf dem Mond gibt es **keine Luft**. Und alles wiegt dort nur ein Sechstel so viel wie auf der Erde.\n\nWas heißt das für jemanden, der dort landen will? Zuerst ein kleiner Versuch mit Hammer und Feder.',
        zh: '月球上**没有空气**。而且所有东西的重量只有地球上的六分之一。\n\n想在那里着陆的人，会遇到什么？先用锤子和羽毛做个小实验。',
        en: 'On the Moon there is **no air**. And everything weighs only one sixth as much there as on the Earth.\n\nWhat does that mean for somebody who wants to land there? First a small experiment with hammer and feather.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fall', ort: 'mond', ding: 'feder', ab: false, hide: true, locked: ['ort', 'ding', 'los'] },
      text: {
        de: 'Hammer und Feder werden **auf dem Mond** gleichzeitig losgelassen. Was kommt zuerst an?',
        zh: '**在月球上**同时放开锤子和羽毛。哪个先落地？',
        en: 'Hammer and feather are let go at the same time **on the Moon**. Which arrives first?'
      },
      options: [
        { de: 'der Hammer', zh: '锤子', en: 'the hammer' },
        { de: 'beide gleichzeitig', zh: '同时', en: 'both at the same time' },
        { de: 'Beide bleiben oben.', zh: '都停在上面。', en: 'Both stay up.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fall', ort: 'erde', ding: 'feder', ab: false, reset: true },
      text: { de: 'Lass beide auf der **Erde** los und dann auf dem **Mond**.', zh: '先在**地球**上放开，再在**月球**上放开。', en: 'Let both go on the **Earth** and then on the **Moon**.' },
      goal: s => s.seen.includes('f:erde:feder') && s.seen.includes('f:mond:feder'),
      done: {
        de: 'Auf dem Mond bremst keine Luft die Feder. 1971 hat der Astronaut David Scott genau das vorgeführt. Auf der Erde trennt die beiden nur die Luft.',
        zh: '月球上没有空气阻挡羽毛。1971 年宇航员大卫·斯科特真的做过这个演示。在地球上，把两者分开的只是空气。',
        en: 'On the Moon no air slows the feather. In 1971 the astronaut David Scott showed exactly this. On the Earth only the air separates the two.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'fall', ort: 'erde', ding: 'schirm', ab: false, reset: true },
      text: {
        de: 'Könnte eine Mondfähre am **Fallschirm** landen? Teste ihn auf dem Mond.',
        zh: '登月舱能用**降落伞**着陆吗？在月球上试一试。',
        en: 'Could a lunar lander land by **parachute**? Test it on the Moon.'
      },
      goal: s => s.seen.includes('f:mond:schirm'),
      done: {
        de: 'Der Schirm hängt schlaff: Es gibt nichts, was ihn aufbläht. Auf dem Mond bremst nur ein **Triebwerk**, das Gas nach unten ausstößt.',
        zh: '伞软软地垂着：没有东西把它撑开。在月球上只能靠向下喷气的**发动机**减速。',
        en: 'The parachute hangs limp: there is nothing to fill it. On the Moon only an **engine** brakes that throws gas downwards.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zuenden', z: 600, ab: false, hide: true, locked: ['z', 'start'] },
      text: {
        de: 'Unsere Fähre fällt aus 1500 m. Das Triebwerk kennt nur volle Kraft, und der Treibstoff ist knapp. Wann ist es am besten, zu zünden?',
        zh: '我们的登月舱从 1500 m 落下。发动机只有全力一档，燃料又不多。什么时候点火最好？',
        en: 'Our lander falls from 1500 m. The engine knows only full power, and fuel is scarce. When is it best to ignite?'
      },
      options: [
        { de: 'sofort', zh: '立刻', en: 'at once' },
        { de: 'in der letzten Sekunde', zh: '最后一秒', en: 'in the last second' },
        { de: 'so spät, dass es gerade noch reicht', zh: '尽量晚，但刚好来得及', en: 'so late that it is just enough' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zuenden', z: 1000, ab: false, reset: true },
      text: { de: 'Finde die Zündhöhe für eine **weiche Landung**.', zh: '找出能**软着陆**的点火高度。', en: 'Find the ignition height for a **soft landing**.' },
      goal: s => s.seen.includes('l:weich'),
      done: {
        de: '500 m! Zündet man früher, bleibt die Fähre hoch über dem Boden stehen und verbraucht beim Schweben Treibstoff. Zündet man später, reicht die Strecke nicht.',
        zh: '500 m！点得早，登月舱会停在半空，悬停又白白耗燃料；点得晚，距离就不够了。',
        en: '500 m! If you ignite earlier the lander stops high above the ground and uses up fuel while hovering. If you ignite later the distance is not enough.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zuenden', z: 500, ab: false, reset: true },
      text: { de: 'Und wenn man nur 100 m später zündet? Teste **400 m**.', zh: '如果只晚 100 m 点火呢？试试 **400 m**。', en: 'And if you ignite only 100 m later? Test **400 m**.' },
      goal: s => s.seen.includes('l:hart'),
      done: {
        de: 'Aufprall mit 112 km/h! Schon kleine Fehler sind gefährlich. Echte Fähren regeln deshalb ihren Schub stufenlos und bremsen viel früher.',
        zh: '以 112 km/h 撞上去！一点小误差就很危险。所以真正的登月舱能连续调节推力，而且早得多就开始减速。',
        en: 'Impact at 112 km/h! Even small mistakes are dangerous. That is why real landers control their thrust smoothly and brake much earlier.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'hand', schub: 0, ab: false },
      text: {
        de: '**Jetzt du!** Drücke „Neuer Anflug“ und steuere mit dem Schub. Bei 1 × ist die Geschwindigkeit konstant, darüber bremst du, darunter wirst du schneller. Setze mit höchstens 3 m/s auf.\n\nWenn du genug geübt hast, geht es weiter.',
        zh: '**现在你来！**按“重新降落”，用推力操纵。推力为 1 × 时速度不变，大于 1 就减速，小于 1 就加速。以不超过 3 m/s 着陆。\n\n练够了就继续。',
        en: '**Now it is your turn!** Press "New approach" and steer with the thrust. At 1 × the speed stays constant, above it you brake, below it you get faster. Touch down at 3 m/s at most.\n\nWhen you have practised enough, go on.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum hatte die Mondfähre keinen Fallschirm?', zh: '登月舱为什么没有降落伞？', en: 'Why did the lunar lander have no parachute?' },
          options: [
            { de: 'Weil auf dem Mond die Luft fehlt, die ihn aufbläht.', zh: '因为月球上没有空气把它撑开。', en: 'Because on the Moon there is no air to fill it.' },
            { de: 'Weil die Schwerkraft dort zu groß ist.', zh: '因为那里引力太大。', en: 'Because gravity is too strong there.' },
            { de: 'Weil man auf dem Mond gar nicht fällt.', zh: '因为在月球上根本不会下落。', en: 'Because on the Moon you do not fall at all.' }
          ],
          answer: 0,
          explain: { de: 'Ohne Luft kein Bremsen am Schirm.', zh: '没有空气，伞就无法减速。', en: 'Without air a parachute cannot brake.' }
        },
        {
          q: {
            de: 'Eine Fähre sinkt mit 5 m/s. Der Schub ist genau so groß wie ihr Gewicht auf dem Mond. Was geschieht?',
            zh: '登月舱以 5 m/s 下降，推力正好等于它在月球上的重量。会怎样？',
            en: 'A lander sinks at 5 m/s. The thrust is exactly as large as its weight on the Moon. What happens?'
          },
          options: [
            { de: 'Sie bleibt sofort stehen.', zh: '立刻停住。', en: 'It stops at once.' },
            { de: 'Sie sinkt weiter mit 5 m/s.', zh: '继续以 5 m/s 下降。', en: 'It goes on sinking at 5 m/s.' },
            { de: 'Sie steigt.', zh: '上升。', en: 'It rises.' }
          ],
          answer: 1,
          explain: { de: 'Die Kräfte heben sich auf: Das Tempo ändert sich nicht.', zh: '力互相抵消，速度不变。', en: 'The forces cancel: the speed does not change.' }
        },
        {
          q: { de: 'Warum ist zu frühes Bremsen schlecht?', zh: '为什么太早刹车不好？', en: 'Why is braking too early bad?' },
          options: [
            { de: 'Weil die Fähre dann zu schnell wird.', zh: '因为登月舱会变得太快。', en: 'Because the lander then gets too fast.' },
            { de: 'Weil das Triebwerk einfriert.', zh: '因为发动机会冻住。', en: 'Because the engine freezes.' },
            { de: 'Weil das Schweben danach Treibstoff kostet.', zh: '因为之后的悬停要耗燃料。', en: 'Because the hovering afterwards costs fuel.' }
          ],
          answer: 2,
          explain: {
            de: 'Jede Sekunde in der Luft kostet Treibstoff, auch ohne Fortschritt.',
            zh: '每悬停一秒都要耗燃料，哪怕没有前进。',
            en: 'Every second of hovering costs fuel, even without any progress.'
          }
        }
      ]
    }
  ]
});
