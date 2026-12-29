/* U-B08 · Kometen und Sternschnuppen / 彗星与流星 / Comets and shooting stars */
Lab.lesson({
  id: 'U-B08',
  requires: [{ src: 'sims/komet3d.js', module: true }],
  sim: () => Sims.komet3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bahn', ort: -100, reset: true, locked: ['ort'] },
      text: {
        de: 'Ein **Komet** ist ein Klumpen aus Eis, Staub und Gestein, meist nur wenige Kilometer groß.\n\nDie meiste Zeit fliegt er weit draußen, dunkel und kalt. Hier siehst du eine lang gestreckte Bahn wie beim **Halleyschen Kometen**: Eine Runde dauert rund 76 Jahre.',
        zh: '**彗星**是由冰、尘埃和岩石组成的一团，通常只有几千米大。\n\n大部分时间它在远处飞，又黑又冷。这里是像**哈雷彗星**那样拉长的轨道：绕一圈约 76 年。',
        en: 'A **comet** is a lump of ice, dust and rock, mostly only a few kilometres in size.\n\nMost of the time it flies far out, dark and cold. Here you see a long stretched orbit like that of **Halley’s Comet**: one round takes about 76 years.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bahn', ort: -100, reset: true },
      text: {
        de: 'Lass den Kometen zur Sonne fliegen, bis zum **sonnennächsten Punkt**. Achte auf den Schweif und auf die Geschwindigkeit.',
        zh: '让彗星飞向太阳，直到**近日点**。注意彗尾和速度。',
        en: 'Let the comet fly to the Sun, up to the point **closest to the Sun**. Watch the tail and the speed.'
      },
      goal: s => s.seen.includes('o:0'),
      done: {
        de: 'In der Nähe der Sonne verdampft das Eis und reißt Staub mit. Erst jetzt wächst der Schweif. Und der Komet rast: 55 km pro Sekunde!',
        zh: '靠近太阳时，冰蒸发并带走尘埃。这时彗尾才长出来。彗星也飞得飞快：每秒 55 km！',
        en: 'Near the Sun the ice evaporates and carries dust along. Only now does the tail grow. And the comet races: 55 km per second!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bahn', ort: 20, hide: true, locked: ['ort'] },
      text: {
        de: 'Der Komet fliegt nun wieder **von der Sonne weg** (roter Pfeil). Wohin zeigt sein Schweif?',
        zh: '彗星现在又**飞离太阳**（红箭头）。彗尾指向哪里？',
        en: 'The comet is now flying **away from the Sun** again (red arrow). Where does its tail point?'
      },
      options: [
        { de: 'nach hinten, wie Rauch bei einer Dampflok', zh: '向后，像蒸汽机车的烟', en: 'backwards, like the smoke of a steam engine' },
        { de: 'von der Sonne weg, also voraus', zh: '背向太阳，也就是朝前', en: 'away from the Sun, that is ahead' },
        { de: 'zur Sonne hin', zh: '朝向太阳', en: 'towards the Sun' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bahn', ort: -20, reset: true },
      text: {
        de: 'Vergleiche die Stellung **vor** der Sonne (−20) mit der Stellung **danach**, gleich weit entfernt.',
        zh: '比较**到达前**（−20）和**离开后**、距离相同的两个位置。',
        en: 'Compare the position **before** the Sun (−20) with the one **after** it, equally far away.'
      },
      goal: s => s.seen.includes('o:-20') && s.seen.includes('o:20'),
      done: {
        de: 'Beide Male zeigt der Schweif von der Sonne weg. Im All gibt es keinen Fahrtwind. Sonnenlicht und **Sonnenwind** blasen den Schweif fort. Beim Wegfliegen eilt er dem Kometen voraus!',
        zh: '两次彗尾都背向太阳。太空里没有迎面风。是阳光和**太阳风**把彗尾吹开的。离开时，彗尾竟跑在彗星前面！',
        en: 'Both times the tail points away from the Sun. In space there is no headwind. Sunlight and the **solar wind** blow the tail away. When flying off it hurries ahead of the comet!'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bahn', ort: 10 },
      text: {
        de: 'Schau genau hin: Es sind **zwei** Schweife.\n\n• Der blaue aus elektrisch geladenem Gas ist fast gerade.\n• Der gelbliche aus Staub ist gekrümmt, denn die Staubkörner sind träger und bleiben auf ihren eigenen Bahnen etwas zurück.',
        zh: '仔细看：其实有**两条**彗尾。\n\n• 蓝色的由带电气体组成，几乎是直的。\n• 淡黄色的由尘埃组成，是弯的，因为尘粒反应较慢，在各自的轨道上稍稍落后。',
        en: 'Look closely: there are **two** tails.\n\n• The blue one of electrically charged gas is almost straight.\n• The yellowish one of dust is curved, because the grains of dust are more sluggish and lag behind a little on orbits of their own.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'strom', monat: 4, reset: true },
      text: {
        de: 'Der Staub verteilt sich mit der Zeit entlang der ganzen Bahn. Wann fliegt die Erde durch diese Spur? Schiebe die Erde durch das **Jahr**.',
        zh: '尘埃会慢慢散布在整条轨道上。地球什么时候穿过这条尘埃带？把地球推过**一年**。',
        en: 'In time the dust spreads along the whole orbit. When does the Earth fly through this trail? Push the Earth through the **year**.'
      },
      goal: s => s.seen.includes('m:8'),
      done: {
        de: 'Im August! Dann sieht man bei dunklem Himmel bis zu 80 Sternschnuppen in der Stunde: die **Perseiden**. Sie kommen jedes Jahr um den 12. August wieder.',
        zh: '八月！天空够黑时，每小时能看到多达 80 颗流星：**英仙座流星雨**。它每年 8 月 12 日前后都会回来。',
        en: 'In August! Then in a dark sky you see up to 80 shooting stars per hour: the **Perseids**. They come back every year around 12 August.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'strom', monat: 8 },
      text: {
        de: '**Zusammengefasst**\n\n• Kometen sind Klumpen aus Eis und Staub auf lang gestreckten Bahnen.\n• Der Schweif entsteht erst in Sonnennähe und zeigt immer von der Sonne weg.\n• Eine Sternschnuppe ist kein Stern: Ein Staubkorn rast in die Luft, und die Luft davor glüht auf.',
        zh: '**小结**\n\n• 彗星是冰和尘埃组成的团块，轨道拉得很长。\n• 彗尾只在靠近太阳时出现，总是背向太阳。\n• 流星不是星星：一粒尘埃冲进大气，前方的空气发光。',
        en: '**Summary**\n\n• Comets are lumps of ice and dust on long stretched orbits.\n• The tail forms only near the Sun and always points away from the Sun.\n• A shooting star is not a star: a grain of dust races into the air, and the air in front of it lights up.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wo ist ein Komet am schnellsten?', zh: '彗星在哪里飞得最快？', en: 'Where is a comet fastest?' },
          options: [
            { de: 'am weitesten weg von der Sonne', zh: '离太阳最远处', en: 'furthest from the Sun' },
            { de: 'ganz nah an der Sonne', zh: '离太阳最近处', en: 'closest to the Sun' },
            { de: 'Er ist überall gleich schnell.', zh: '各处一样快。', en: 'It is equally fast everywhere.' }
          ],
          answer: 1,
          explain: { de: 'Er fällt zur Sonne hin und wird dabei immer schneller.', zh: '它向太阳下落，越来越快。', en: 'It falls towards the Sun and gets faster and faster.' }
        },
        {
          q: {
            de: 'Du siehst am Abendhimmel einen Kometen. Die Sonne ist gerade im Westen untergegangen. Wohin zeigt der Schweif?',
            zh: '你在傍晚看到一颗彗星，太阳刚在西边落下。彗尾指向哪里？',
            en: 'You see a comet in the evening sky. The Sun has just set in the west. Where does the tail point?'
          },
          options: [
            { de: 'zum westlichen Horizont hinunter', zh: '向下指向西边地平线', en: 'down to the western horizon' },
            { de: 'vom westlichen Horizont weg nach oben', zh: '离开西边地平线，向上', en: 'up, away from the western horizon' },
            { de: 'in jede beliebige Richtung', zh: '任意方向', en: 'in any direction' }
          ],
          answer: 1,
          explain: {
            de: 'Die Sonne steht dort knapp unter dem Horizont, und der Schweif weist von ihr weg.',
            zh: '太阳就在那边地平线下，彗尾背向它。',
            en: 'The Sun is there just below the horizon, and the tail points away from it.'
          }
        },
        {
          q: { de: 'Was ist eine Sternschnuppe?', zh: '流星是什么？', en: 'What is a shooting star?' },
          options: [
            { de: 'ein herabfallender Stern', zh: '一颗掉下来的恒星', en: 'a star falling down' },
            { de: 'der Schweif eines Kometen', zh: '彗星的尾巴', en: 'the tail of a comet' },
            { de: 'ein Staubkorn, das in der Lufthülle verglüht', zh: '在大气中烧尽的尘粒', en: 'a grain of dust that burns up in the atmosphere' }
          ],
          answer: 2,
          explain: { de: 'Meist ist es kleiner als eine Erbse.', zh: '它通常比豌豆还小。', en: 'Mostly it is smaller than a pea.' }
        }
      ]
    }
  ]
});
