/* D-C06 · El Niño / 厄尔尼诺 / El Niño */
Lab.lesson({
  id: 'D-C06',
  requires: [{ src: 'sims/nino3d.js', module: true }],
  sim: () => Sims.nino3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'pazifik', passat: 100, reset: true, locked: ['passat'] },
      text: {
        de: 'Du siehst den Pazifik am Äquator, von Indonesien bis Peru. In Wirklichkeit sind das über 15 000 km, die Tiefe ist stark überhöht.\n\nNormalerweise schiebt der [[passat]] warmes Wasser nach Westen. Dort ist die warme Schicht 150 m dick, und der Meeresspiegel steht etwa 40 cm höher. Vor Peru steigt kaltes, nährstoffreiches [[tiefenwasser]] auf. Dort leben riesige Fischschwärme.',
        zh: '你看到的是赤道附近的太平洋，从印度尼西亚到秘鲁。实际上有 15 000 多公里，深度被大大夸张了。\n\n平时[[passat]]把暖水推向西边。那里的暖水层厚 150 m，海面高出约 40 cm。秘鲁近海有寒冷而富含养分的[[tiefenwasser]]涌上来，那里有巨大的鱼群。',
        en: 'You see the Pacific at the equator, from Indonesia to Peru. In reality this is more than 15,000 km, and the depth is greatly exaggerated.\n\nNormally the [[passat]] pushes warm water to the west. There the warm layer is 150 m thick, and the sea level is about 40 cm higher. Off Peru cold [[tiefenwasser]] rich in nutrients rises. Huge shoals of fish live there.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pazifik', passat: 100, hide: true, locked: ['passat'] },
      text: {
        de: 'Alle paar Jahre wird der Passat schwach. Was macht das aufgestaute warme Wasser?',
        zh: '每隔几年，信风会变弱。堆在西边的暖水会怎样？',
        en: 'Every few years the trade wind weakens. What does the piled-up warm water do?'
      },
      options: [
        { de: 'Es bleibt bei Indonesien.', zh: '留在印度尼西亚附近。', en: 'It stays near Indonesia.' },
        { de: 'Es sinkt auf den Meeresgrund.', zh: '沉到海底。', en: 'It sinks to the sea floor.' },
        { de: 'Es schwappt nach Osten zurück.', zh: '向东回流。', en: 'It sloshes back to the east.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'pazifik', passat: 100, reset: true },
      text: {
        de: 'Lass den Passat Schritt für Schritt auf **0 %** sinken. Achte auf die warme Schicht, die Wolken und die Fische vor Peru.',
        zh: '让信风一步一步减弱到 **0 %**。注意暖水层、云和秘鲁近海的鱼。',
        en: 'Let the trade wind drop step by step to **0 %**. Watch the warm layer, the clouds and the fish off Peru.'
      },
      goal: s => s.seen.includes('p:0') && s.seen.includes('p:50'),
      done: {
        de: 'Das warme Wasser verteilt sich nach Osten. Vor Peru wird das Meer 6 °C wärmer, das kalte Tiefenwasser kommt nicht mehr an die Oberfläche, und die Fische verschwinden. Mit dem warmen Wasser wandern auch die Regenwolken. Diese Lage heißt **[[elnino|El Niño]]**. Ganz auf null fällt der Wind in Wirklichkeit selten.',
        zh: '暖水向东散开。秘鲁近海升温 6 °C，寒冷的深层水再也到不了海面，鱼也不见了。雨云跟着暖水一起移动。这种情况叫**[[elnino]]**。现实中信风很少完全停止。',
        en: 'The warm water spreads to the east. Off Peru the sea becomes 6 °C warmer, the cold deep water no longer reaches the surface, and the fish disappear. The rain clouds move with the warm water. This situation is called **[[elnino]]**. In reality the wind rarely drops to zero.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'pazifik', passat: 25, locked: ['passat'] },
      text: {
        de: 'Warum wird aus einer kleinen Störung so viel? Weil sich Meer und Luft gegenseitig antreiben. Wird der Osten wärmer, schrumpft der Temperaturunterschied zwischen Ost und West. Dann weht der Passat noch schwächer, und noch mehr warmes Wasser fließt nach Osten.\n\nDen Namen gaben peruanische Fischer: **El Niño**, das Christkind. Die Erwärmung fiel ihnen immer um Weihnachten auf.',
        zh: '为什么小小的变化会闹得这么大？因为海洋和大气互相推动。东部变暖，东西之间的温差就变小，信风更弱，于是更多暖水流向东边。\n\n这个名字来自秘鲁渔民：**El Niño** 意思是“圣婴”，因为他们总是在圣诞节前后发现海水变暖。',
        en: 'Why does a small disturbance become so big? Because sea and air drive each other. If the east gets warmer, the temperature difference between east and west shrinks. Then the trade wind blows even more weakly, and even more warm water flows east.\n\nPeruvian fishermen gave it its name: **El Niño**, the Christ Child. They always noticed the warming around Christmas.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pazifik', passat: 100, reset: true },
      text: {
        de: 'Es gibt auch das Gegenteil. Stelle einen **besonders starken** Passat ein und vergleiche mit normal.',
        zh: '也有相反的情况。把信风调到**特别强**，和正常情况比较。',
        en: 'There is an opposite, too. Set an **especially strong** trade wind and compare with normal.'
      },
      goal: s => s.seen.includes('p:125') && s.seen.includes('p:100'),
      done: {
        de: 'Das ist **[[lanina|La Niña]]**, das Mädchen: Der Westen wird noch wärmer und nasser, vor Peru ist das Wasser kälter als sonst. El Niño und La Niña wechseln sich unregelmäßig ab, meist im Abstand von zwei bis sieben Jahren.',
        zh: '这就是**[[lanina]]**（“小女孩”）：西部更暖、雨更多，秘鲁近海比平时更冷。厄尔尼诺和拉尼娜不规则地交替出现，大多相隔两到七年。',
        en: 'This is **[[lanina]]**, the girl: the west becomes even warmer and wetter, and off Peru the water is colder than usual. El Niño and La Niña alternate irregularly, mostly two to seven years apart.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'folgen', ort: 'peru', hide: true, locked: ['ort'] },
      text: {
        de: 'Die Küste von Nordperu ist eine Wüste. Was passiert dort bei einem starken El Niño?',
        zh: '秘鲁北部海岸是沙漠。强厄尔尼诺时那里会怎样？',
        en: 'The coast of northern Peru is a desert. What happens there during a strong El Niño?'
      },
      options: [
        { de: 'Es wird noch trockener.', zh: '更加干旱。', en: 'It gets even drier.' },
        { de: 'Es gibt heftigen Regen und Überschwemmungen.', zh: '下暴雨，发洪水。', en: 'There is heavy rain and flooding.' },
        { de: 'Es schneit.', zh: '下雪。', en: 'It snows.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'folgen', ort: 'peru', reset: true },
      text: {
        de: 'El Niño verändert das Wetter weit über den Pazifik hinaus. Besuche **alle vier Regionen**.',
        zh: '厄尔尼诺影响的范围远远超出太平洋。访问**四个地区**。',
        en: 'El Niño changes the weather far beyond the Pacific. Visit **all four regions**.'
      },
      goal: s => ['peru', 'indonesien', 'australien', 'kenia'].every(o => s.seen.includes('f:' + o)),
      done: {
        de: 'Wo sonst Regen fällt, wird es trocken, und umgekehrt. Weil man das warme Wasser mit Bojen und Satelliten früh erkennt, können Bauern und Behörden oft Monate vorher gewarnt werden. Auch die Erde insgesamt ist in El-Niño-Jahren etwas wärmer.',
        zh: '平时多雨的地方变干，平时干旱的地方反而多雨。浮标和卫星能很早发现暖水，所以常常可以提前几个月提醒农民和政府。厄尔尼诺年，全球平均气温也会略高一些。',
        en: 'Where it usually rains it becomes dry, and the other way round. Because buoys and satellites detect the warm water early, farmers and authorities can often be warned months ahead. The Earth as a whole is also slightly warmer in El Niño years.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum fangen peruanische Fischer bei El Niño kaum noch etwas?',
            zh: '厄尔尼诺时，秘鲁渔民为什么几乎捕不到鱼？',
            en: 'Why do Peruvian fishermen catch hardly anything during El Niño?'
          },
          options: [
            { de: 'Es steigt kein nährstoffreiches Tiefenwasser mehr auf.', zh: '富含养分的深层水不再涌上来。', en: 'Water rich in nutrients no longer rises from the deep.' },
            { de: 'Der Sturm ist zu stark.', zh: '风暴太大。', en: 'The storm is too strong.' },
            { de: 'Das Meer trocknet aus.', zh: '海水干了。', en: 'The sea dries up.' }
          ],
          answer: 0,
          explain: {
            de: 'Ohne Nährstoffe gibt es wenig Plankton, ohne Plankton wenig Fisch.',
            zh: '没有养分，浮游生物就少；没有浮游生物，鱼也就少。',
            en: 'Without nutrients there is little plankton, and without plankton few fish.'
          }
        },
        {
          q: {
            de: 'Im Westen des Pazifiks ist es sehr trocken, der Passat ist schwach. Welche Lage ist das?',
            zh: '太平洋西部非常干旱，信风很弱。这是哪种情况？',
            en: 'The western Pacific is very dry and the trade wind is weak. Which situation is this?'
          },
          options: [{ de: 'La Niña', zh: '拉尼娜', en: 'La Niña' }, { de: 'normal', zh: '正常', en: 'normal' }, { de: 'El Niño', zh: '厄尔尼诺', en: 'El Niño' }],
          answer: 2,
          explain: { de: 'Schwacher Passat, warmes Wasser und Regen weiter im Osten.', zh: '信风弱，暖水和雨移到东边。', en: 'Weak trade wind, with warm water and rain further east.' }
        },
        {
          q: {
            de: 'Warum steht das Meer normalerweise bei Indonesien höher als vor Peru?',
            zh: '为什么平时印度尼西亚附近的海面比秘鲁近海高？',
            en: 'Why is the sea normally higher near Indonesia than off Peru?'
          },
          options: [
            { de: 'Dort münden mehr Flüsse.', zh: '那里流入的河更多。', en: 'More rivers flow into it there.' },
            { de: 'Der Wind staut das Wasser dort auf.', zh: '风把海水堆到那里。', en: 'The wind piles the water up there.' },
            { de: 'Der Mond zieht dort stärker.', zh: '月球在那里的引力更大。', en: 'The Moon pulls harder there.' }
          ],
          answer: 1,
          explain: { de: 'Der Passat schiebt ständig Wasser nach Westen.', zh: '信风不断把水推向西边。', en: 'The trade wind constantly pushes water to the west.' }
        }
      ]
    }
  ]
});
