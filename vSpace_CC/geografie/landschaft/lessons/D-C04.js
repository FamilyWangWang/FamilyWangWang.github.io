/* D-C04 · Monsun / 季风 / Monsoon */
Lab.lesson({
  id: 'D-C04',
  requires: [{ src: 'sims/monsun3d.js', module: true }],
  sim: () => Sims.monsun3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'jahr', monat: 1, hide: true, reset: true, locked: ['monat'] },
      text: {
        de: 'Das ist Indien, umgeben vom warmen Indischen Ozean. Im Norden steht der Himalaja wie eine Mauer.\n\nLand und Meer reagieren verschieden auf die Sonne. **Land** wird schnell heiß und kühlt schnell ab. Das **Meer** ändert seine Temperatur nur langsam, denn die Wärme verteilt sich auf viel Wasser.',
        zh: '这是印度，周围是温暖的印度洋。北边的喜马拉雅山像一堵墙。\n\n陆地和海洋对阳光的反应不同。**陆地**热得快，冷得也快。**海洋**的温度变化很慢，因为热量分散在大量的水里。',
        en: 'This is India, surrounded by the warm Indian Ocean. In the north the Himalayas stand like a wall.\n\nLand and sea react differently to the Sun. **Land** heats up quickly and cools down quickly. The **sea** changes its temperature only slowly, because the heat is spread over a lot of water.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'jahr', monat: 7, hide: true, locked: ['monat'] },
      text: {
        de: 'Im Sommer ist das Land viel heißer als das Meer. Warme Luft steigt über dem Land auf. Woher weht der Wind am Boden?',
        zh: '夏天陆地比海洋热得多，陆地上的暖空气上升。地面的风从哪里吹来？',
        en: 'In summer the land is much hotter than the sea. Warm air rises over the land. Where does the wind near the ground blow from?'
      },
      options: [
        { de: 'vom Land aufs Meer', zh: '从陆地吹向海洋', en: 'from the land to the sea' },
        { de: 'es bleibt windstill', zh: '没有风', en: 'it stays calm' },
        { de: 'vom Meer aufs Land', zh: '从海洋吹向陆地', en: 'from the sea to the land' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'jahr', monat: 1, reset: true },
      text: {
        de: 'Gehe durch das Jahr von Januar bis Dezember. Achte auf **Mai**, **Juli** und **Dezember**: Was ändert sich beim Wind und beim Regen?',
        zh: '从一月走到十二月。注意**五月**、**七月**和**十二月**：风和雨有什么变化？',
        en: 'Go through the year from January to December. Watch **May**, **July** and **December**: what changes about the wind and the rain?'
      },
      goal: s => [1, 5, 7, 12].every(m => s.seen.includes('m:' + m)),
      done: {
        de: 'Im Winter weht trockener Wind vom Land. Im Mai ist es am heißesten, aber noch trocken. Im Juni dreht der Wind, bringt feuchte Meeresluft, und es schüttet: im Juli rund 840 mm, in Berlin fällt in einem ganzen Jahr weniger. Ein Wind, der mit der Jahreszeit die Richtung wechselt, heißt **[[monsun|Monsun]]**.',
        zh: '冬天从陆地吹来干燥的风。五月最热，但仍然干旱。六月风向改变，带来潮湿的海洋空气，于是大雨倾盆：七月约 840 mm，柏林一整年都没有这么多。随季节改变方向的风叫**[[monsun]]**。',
        en: 'In winter dry wind blows from the land. May is the hottest month but still dry. In June the wind turns and brings moist sea air, and it pours: about 840 mm in July, more than Berlin gets in a whole year. A wind that changes its direction with the season is called a **[[monsun]]**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahr', monat: 6, locked: ['monat'] },
      text: {
        de: 'Warum kommt der Regen erst im Juni, wenn das Land schon im April heißer ist als das Meer? Erst muss sich die riesige Landmasse bis weit in den Norden aufheizen. Dann wandert auch der tropische Regengürtel nach Indien, und der Wind schlägt innerhalb weniger Tage um.\n\nRegnet es dann, wird es sogar etwas **kühler**: Wolken schirmen die Sonne ab, und Verdunstung kühlt den Boden.',
        zh: '四月陆地就比海洋热了，为什么六月才下雨？巨大的陆地要先一直热到很北的地方，热带雨带才会移到印度，风向在几天之内就转过来。\n\n下雨以后，天气反而**凉快**一些：云遮住太阳，蒸发使地面降温。',
        en: 'Why does the rain come only in June when the land is already hotter than the sea in April? First the huge land mass has to heat up far into the north. Then the tropical rain belt also moves to India, and the wind turns round within a few days.\n\nOnce it rains, it even gets a little **cooler**: clouds shield the Sun, and evaporation cools the ground.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stau', hoehe: 1000, hide: true, locked: ['hoehe'] },
      text: {
        de: 'Der feuchte Wind trifft auf ein Gebirge und muss darüber hinweg. Wo fällt der meiste Regen?',
        zh: '湿润的风遇到山脉，必须翻过去。哪里雨最多？',
        en: 'The moist wind hits a mountain range and has to cross it. Where does most of the rain fall?'
      },
      options: [
        { de: 'hinter dem Gebirge', zh: '山的背后', en: 'behind the mountains' },
        { de: 'auf der Seite, die zum Meer zeigt', zh: '面向大海的一侧', en: 'on the side facing the sea' },
        { de: 'auf beiden Seiten gleich viel', zh: '两边一样多', en: 'the same on both sides' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stau', hoehe: 0, reset: true },
      text: {
        de: 'Lass das Gebirge von **0** auf **2000 m** wachsen und vergleiche den Regen vorn und hinten.',
        zh: '让山脉从 **0** 长到 **2000 m**，比较迎风面和背风面的雨量。',
        en: 'Let the mountains grow from **0** to **2000 m** and compare the rain in front and behind.'
      },
      goal: s => s.seen.includes('h:0') && s.seen.includes('h:2000'),
      done: {
        de: 'Ohne Gebirge regnet es überall gleich: 1000 mm. Bei 2000 m sind es vorn 4000 mm und hinten nur 400 mm. Die Luft muss aufsteigen, kühlt ab und verliert ihr Wasser. Man nennt das **[[steigungsregen|Steigungsregen]]**. Dahinter sinkt trockene Luft ab, das Land liegt im **Regenschatten**.',
        zh: '没有山时，到处都是 1000 mm。山高 2000 m 时，前面有 4000 mm，后面只有 400 mm。空气被迫上升、变冷，把水分留下来，这叫**[[steigungsregen]]**。背后是下沉的干燥空气，那里处在**雨影区**。',
        en: 'Without mountains it rains the same everywhere: 1000 mm. At 2000 m it is 4000 mm in front and only 400 mm behind. The air has to rise, cools down and loses its water. This is called **[[steigungsregen]]**. Behind it dry air sinks, and the land lies in the **rain shadow**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahr', monat: 8, locked: ['monat'] },
      text: {
        de: 'Für mehr als eine Milliarde Menschen entscheidet der Monsun über das Jahr. Reisfelder, Brunnen und Stauseen füllen sich in nur vier Monaten.\n\nKommt er spät oder schwach, vertrocknen die Felder. Kommt er zu heftig, werden Städte überflutet. Darum wartet das ganze Land jeden Juni auf die Meldung: Der Monsun ist da!',
        zh: '对十多亿人来说，季风决定了这一年的好坏。稻田、水井和水库只在四个月里蓄满水。\n\n它来得晚或太弱，庄稼就会枯死；来得太猛，城市就会被淹。所以每年六月，全国都在等待那条消息：季风来了！',
        en: 'For more than a billion people the monsoon decides what the year will be like. Rice fields, wells and reservoirs fill up in only four months.\n\nIf it comes late or weak, the fields dry out. If it comes too strong, cities are flooded. That is why every June the whole country waits for the news: the monsoon has arrived!'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'An einem heißen Sommertag weht am Strand nachmittags ein Wind vom Meer. Was hat er mit dem Monsun gemeinsam?',
            zh: '炎热的夏日午后，海边吹来海风。它和季风有什么共同点？',
            en: 'On a hot summer afternoon a wind blows from the sea at the beach. What does it have in common with the monsoon?'
          },
          options: [
            { de: 'Das Land ist wärmer als das Meer.', zh: '陆地比海洋暖。', en: 'The land is warmer than the sea.' },
            { de: 'Beide dauern vier Monate.', zh: '都持续四个月。', en: 'Both last four months.' },
            { de: 'Beide kommen vom Gebirge.', zh: '都来自山上。', en: 'Both come from the mountains.' }
          ],
          answer: 0,
          explain: {
            de: 'Der Seewind ist ein kleiner Monsun, der jeden Tag umschlägt.',
            zh: '海风就像每天都换方向的小季风。',
            en: 'The sea breeze is a small monsoon that turns round every day.'
          }
        },
        {
          q: {
            de: 'Ein Gebirge verläuft von Nord nach Süd. Feuchter Wind kommt aus Westen. Wo ist es trocken?',
            zh: '一条山脉南北走向，湿润的风从西边来。哪里干燥？',
            en: 'A mountain range runs from north to south. Moist wind comes from the west. Where is it dry?'
          },
          options: [
            { de: 'auf der Westseite', zh: '西侧', en: 'on the west side' },
            { de: 'auf dem Kamm', zh: '山脊上', en: 'on the ridge' },
            { de: 'auf der Ostseite', zh: '东侧', en: 'on the east side' }
          ],
          answer: 2,
          explain: { de: 'Die Ostseite liegt im Regenschatten.', zh: '东侧在雨影区。', en: 'The east side lies in the rain shadow.' }
        },
        {
          q: { de: 'Warum ist der Wintermonsun in Indien trocken?', zh: '为什么印度的冬季风很干燥？', en: 'Why is the winter monsoon in India dry?' },
          options: [
            { de: 'Weil es im Winter keinen Wind gibt.', zh: '因为冬天没有风。', en: 'Because there is no wind in winter.' },
            { de: 'Weil er vom Land kommt.', zh: '因为它来自陆地。', en: 'Because it comes from the land.' },
            { de: 'Weil das Meer dann gefroren ist.', zh: '因为那时海水结冰了。', en: 'Because the sea is frozen then.' }
          ],
          answer: 1,
          explain: { de: 'Über Land nimmt die Luft kaum Feuchtigkeit auf.', zh: '在陆地上，空气几乎吸收不到水分。', en: 'Over land the air takes up hardly any moisture.' }
        }
      ]
    }
  ]
});
