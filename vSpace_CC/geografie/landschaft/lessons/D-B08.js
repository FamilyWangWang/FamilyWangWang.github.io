/* D-B08 · Wanderdünen / 流动沙丘 / Wandering dunes */
Lab.lesson({
  id: 'D-B08',
  requires: [{ src: 'sims/duene3d.js', module: true }],
  sim: () => Sims.duene3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wind', v: 0, hide: true, reset: true, locked: ['v'] },
      text: {
        de: 'Dünen sind Hügel aus Sand, die der Wind baut. Es gibt sie in Wüsten und an der Nordsee.\n\nSchau dir die Form an. Die Seite, von der der Wind kommt, heißt **[[luv|Luv]]**. Die Seite im Windschatten heißt **[[lee|Lee]]**.',
        zh: '沙丘是风堆成的沙山，沙漠里有，北海边也有。\n\n看看它的形状。风吹来的一面叫**[[luv]]**，背风的一面叫**[[lee]]**。',
        en: 'Dunes are hills of sand built by the wind. They exist in deserts and on the North Sea coast.\n\nLook at the shape. The side the wind comes from is called the **[[luv]]**. The side sheltered from the wind is called the **[[lee]]**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wind', v: 0, hide: true, locked: ['v'] },
      text: { de: 'Der Wind wird langsam stärker. Wann bewegt sich trockener Sand?', zh: '风慢慢变大。干沙什么时候开始移动？', en: 'The wind slowly gets stronger. When does dry sand move?' },
      options: [
        { de: 'schon beim leisesten Hauch', zh: '有一点微风就动', en: 'at the slightest breath' },
        { de: 'nur bei Orkan', zh: '只有飓风才动', en: 'only in a hurricane' },
        { de: 'erst ab einem bestimmten Tempo, dann schnell immer mehr', zh: '超过某个风速才动，之后迅速增多', en: 'only above a certain speed, then rapidly more and more' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wind', v: 0, reset: true },
      text: {
        de: 'Finde das Tempo, bei dem der Sand **gerade noch liegen bleibt**, und das, bei dem er **losfliegt**. Teste danach auch 10 m/s.',
        zh: '找出沙子**刚好还不动**的风速和它**开始动**的风速。然后再试试 10 m/s。',
        en: 'Find the speed at which the sand **just stays put** and the one at which it **takes off**. Then test 10 m/s as well.'
      },
      goal: s => s.seen.includes('ruhig') && s.seen.includes('los') && s.seen.includes('v:10'),
      done: {
        de: 'Bis 5 m/s bleibt alles liegen, ab 6 m/s hüpfen die Körner in flachen Bögen über den Boden. Bei 10 m/s ist es im Modell schon 125-mal so viel Sand wie bei 6 m/s. Ein paar Sturmtage bewegen darum mehr als viele windige Wochen.',
        zh: '5 m/s 以下沙子都不动，从 6 m/s 起，沙粒贴着地面一跳一跳地前进。在模型里，10 m/s 时的沙量已经是 6 m/s 时的 125 倍。所以几天大风搬运的沙，比许多个有风的星期还多。',
        en: 'Up to 5 m/s everything stays put; from 6 m/s the grains hop over the ground in flat arcs. At 10 m/s the model already moves 125 times as much sand as at 6 m/s. That is why a few stormy days move more than many breezy weeks.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wind', v: 9, locked: ['v'] },
      text: {
        de: 'So wandert eine Düne: Der Wind treibt Körner den flachen Hang im Luv hinauf. Hinter dem Kamm ist es windstill, dort fallen sie herunter. Wird der Hang im Lee steiler als etwa **33°**, rutscht der Sand ab.\n\nIm Luv wird also Sand weggenommen und im Lee angelegt. Jedes Korn macht nur kleine Schritte, aber die ganze Düne rückt vor.',
        zh: '沙丘是这样移动的：风把沙粒沿平缓的迎风坡吹上去。翻过沙脊，那里没有风，沙粒就落下来。背风坡一旦超过约 **33°**，沙子就会滑下去。\n\n也就是说，沙从迎风坡被取走，堆到背风坡。每粒沙只走一小步，整座沙丘却在前进。',
        en: 'This is how a dune moves: the wind drives grains up the gentle windward slope. Behind the crest there is no wind, and they fall down there. If the lee slope becomes steeper than about **33°**, the sand slides down.\n\nSo sand is taken away on the windward side and added on the lee side. Each grain takes only small steps, but the whole dune advances.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wandern', hoehe: 5, jahre: 0, pflanzen: false, hide: true, locked: ['hoehe', 'jahre', 'pflanzen'] },
      text: {
        de: 'Eine Düne ist 5 m hoch, eine andere 20 m. Der Wind ist gleich. Welche wandert **schneller**?',
        zh: '一座沙丘高 5 m，另一座高 20 m，风一样大。哪一座移动得**更快**？',
        en: 'One dune is 5 m high, another 20 m. The wind is the same. Which one moves **faster**?'
      },
      options: [
        { de: 'die kleine', zh: '小的', en: 'the small one' },
        { de: 'die große', zh: '大的', en: 'the big one' },
        { de: 'beide gleich schnell', zh: '一样快', en: 'both equally fast' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'wandern', hoehe: 5, jahre: 0, pflanzen: false, reset: true, locked: ['pflanzen'] },
      text: {
        de: 'Lass **alle drei** Dünen jeweils 20 Jahre wandern und vergleiche die Wege.',
        zh: '让**三座**沙丘各移动 20 年，比较它们走过的路。',
        en: 'Let **all three** dunes move for 20 years each and compare the distances.'
      },
      goal: s => [5, 10, 20].every(h => s.seen.includes(`f:${h}:0`)),
      done: {
        de: 'Die kleine Düne schafft 400 m und erreicht das Dorf, die große nur 100 m. Der Wind bringt gleich viel Sand. Bei einer hohen Düne reicht er aber nur für eine dünne Lage: vierfache Höhe, ein Viertel des Tempos.',
        zh: '小沙丘走了 400 m，到了村庄；大沙丘只走了 100 m。风送来的沙一样多，但在高沙丘上只够铺薄薄一层：高度是四倍，速度就是四分之一。',
        en: 'The small dune covers 400 m and reaches the village, the big one only 100 m. The wind brings the same amount of sand. But on a high dune it is only enough for a thin layer: four times the height, a quarter of the speed.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wandern', hoehe: 5, jahre: 0, pflanzen: false, reset: true, locked: ['hoehe'] },
      text: {
        de: 'Rette das Dorf: Bepflanze die Düne mit **[[strandhafer|Strandhafer]]** und lass wieder 20 Jahre vergehen.',
        zh: '救救村庄：在沙丘上种**[[strandhafer]]**，再让 20 年过去。',
        en: 'Save the village: plant the dune with **[[strandhafer]]** and let 20 years pass again.'
      },
      goal: s => s.seen.includes('f:5:1'),
      done: {
        de: 'Die Halme bremsen den Wind am Boden unter das nötige Tempo, die langen Wurzeln halten den Sand fest. Darum darf man an der Küste nicht durch die Dünen laufen: Jeder Trampelpfad ist eine Lücke, in die der Wind greift.',
        zh: '草茎让贴近地面的风慢到吹不动沙，长长的根把沙固定住。所以在海边不能随便穿过沙丘：每条踩出来的小路都是一个缺口，风会从那里把沙掏走。',
        en: 'The stalks slow the wind near the ground below the speed it needs, and the long roots hold the sand. That is why you must not walk through the dunes at the coast: every trampled path is a gap the wind can attack.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du siehst eine Düne: links ein flacher Hang, rechts ein steiler. Woher weht der Wind meistens?',
            zh: '你看到一座沙丘：左边坡缓，右边坡陡。风大多从哪边吹来？',
            en: 'You see a dune with a gentle slope on the left and a steep one on the right. Where does the wind mostly blow from?'
          },
          options: [
            { de: 'von rechts', zh: '从右边', en: 'from the right' },
            { de: 'von links', zh: '从左边', en: 'from the left' },
            { de: 'das kann man nicht erkennen', zh: '看不出来', en: 'you cannot tell' }
          ],
          answer: 1,
          explain: { de: 'Die flache Seite ist das Luv, also die Windseite.', zh: '平缓的一面是迎风坡。', en: 'The gentle side is the windward side.' }
        },
        {
          q: {
            de: 'Im Modell wandert eine 10 m hohe Düne 10 m im Jahr. Wie schnell wäre bei gleichem Wind eine 50 m hohe Düne?',
            zh: '模型中，10 m 高的沙丘每年移动 10 m。同样的风，50 m 高的沙丘有多快？',
            en: 'In the model a dune 10 m high moves 10 m a year. How fast would a dune 50 m high be in the same wind?'
          },
          options: [
            { de: '50 m im Jahr', zh: '每年 50 m', en: '50 m a year' },
            { de: '10 m im Jahr', zh: '每年 10 m', en: '10 m a year' },
            { de: '2 m im Jahr', zh: '每年 2 m', en: '2 m a year' }
          ],
          answer: 2,
          explain: {
            de: 'Fünffache Höhe, ein Fünftel des Tempos: 10 : 5 = 2.',
            zh: '高度是五倍，速度是五分之一：10 : 5 = 2。',
            en: 'Five times the height, one fifth of the speed: 10 : 5 = 2.'
          }
        },
        {
          q: { de: 'Warum wandern Dünen nach einem Regen kaum?', zh: '为什么下雨后沙丘几乎不动？', en: 'Why do dunes hardly move after rain?' },
          options: [
            { de: 'Nasse Körner haften aneinander.', zh: '湿沙粒会粘在一起。', en: 'Wet grains stick together.' },
            { de: 'Nach Regen gibt es nie Wind.', zh: '雨后从来没有风。', en: 'There is never any wind after rain.' },
            { de: 'Der Sand löst sich im Wasser auf.', zh: '沙子溶解在水里了。', en: 'The sand dissolves in the water.' }
          ],
          answer: 0,
          explain: {
            de: 'Das Wasser zwischen den Körnern klebt sie zusammen, wie bei einer Sandburg.',
            zh: '颗粒之间的水把它们粘住，就像沙堡一样。',
            en: 'The water between the grains glues them together, as in a sandcastle.'
          }
        }
      ]
    }
  ]
});
