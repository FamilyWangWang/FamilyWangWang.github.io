/* M-B21 · Das Lineal auf der Dose: Warum läuft es doppelt so weit? / 罐子上的尺子：为什么走了两倍远？ / The ruler on the can: why does it go twice as far? */
Lab.lesson({
  id: 'M-B21',
  requires: [{ src: 'sims/lineal3d.js', module: true }],
  sim: () => Sims.lineal3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'dose', s: 0 },
      text: {
        de: 'Ein Lineal liegt auf einer Dose. Du schiebst das Lineal, die Dose **rollt** mit, ohne zu rutschen.\n\nBlau ist das Lineal mit seiner weißen Marke, golden die Dose. Auf dem Tisch stehen Zentimeter.',
        zh: '一把尺子放在罐子上。你推尺子，罐子跟着**滚**，不打滑。\n\n蓝色是尺子，上面有白色标记；金色是罐子。桌上标着厘米。',
        en: 'A ruler lies on a can. You push the ruler, the can **rolls** along without slipping.\n\nBlue is the ruler with its white mark, golden the can. Centimetres are marked on the table.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dose', s: 20, hide: true, locked: ['s'] },
      text: {
        de: 'Die Dose ist um **20 cm** weitergerollt. Wie weit ist das Lineal gekommen?',
        zh: '罐子滚了 **20 cm**。尺子走了多远？',
        en: 'The can has rolled on by **20 cm**. How far has the ruler come?'
      },
      options: [
        { de: '20 cm', zh: '20 cm', en: '20 cm' },
        { de: '40 cm', zh: '40 cm', en: '40 cm' },
        { de: 'hängt von der Dicke der Dose ab', zh: '取决于罐子有多粗', en: 'depends on how thick the can is' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'dose', s: 0, reset: true },
      text: { de: 'Prüfe es bei **10 cm** und bei **30 cm**.', zh: '在 **10 cm** 和 **30 cm** 处检验。', en: 'Check it at **10 cm** and at **30 cm**.' },
      goal: s => s.seen.includes('d:10') && s.seen.includes('d:30'),
      done: {
        de: '20 cm und 60 cm, immer das **Doppelte**. Die Dose kommt 10 cm voran. Zusätzlich dreht sie sich unter dem Lineal und schiebt es noch einmal 10 cm weiter.\n\nIm Bild unten: Der Berührpunkt am Tisch **ruht** einen Augenblick, die Achse hat das Tempo v, oben sind es 2 v. Die Dicke spielt keine Rolle.',
        zh: '20 cm 和 60 cm，总是**两倍**。罐子前进 10 cm，同时在尺子下面转动，又把尺子多推了 10 cm。\n\n看下面的图：与桌面接触的点瞬间**静止**，轴心速度是 v，顶端是 2 v。粗细没有影响。',
        en: '20 cm and 60 cm, always **twice** as much. The can moves forward by 10 cm. In addition it turns under the ruler and pushes it on by another 10 cm.\n\nIn the picture below: the point touching the table is **at rest** for a moment, the axis has the speed v, the top has 2 v. The thickness does not matter.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bau', p: 20 },
      text: {
        de: 'So bewegte man früher schwere Lasten: Die Kiste liegt auf **Rollen**. Sie ist das Lineal, die Rollen sind die Dosen.\n\nDer blaue Strich zeigt, wo die Kiste vorn begonnen hat.',
        zh: '从前人们就这样搬重物：箱子压在**滚木**上。箱子相当于尺子，滚木相当于罐子。\n\n蓝线表示箱子前端出发的位置。',
        en: 'This is how heavy loads were moved in the past: the crate lies on **rollers**. It is the ruler, the rollers are the cans.\n\nThe blue line shows where the front of the crate started.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', p: 40, hide: true, locked: ['p'] },
      text: {
        de: 'Die Kiste wird **40 cm** weit geschoben. Was machen die Rollen darunter?',
        zh: '箱子被推了 **40 cm**。下面的滚木怎么样？',
        en: 'The crate is pushed **40 cm**. What do the rollers under it do?'
      },
      options: [
        { de: 'Sie bleiben an ihrem Platz und drehen sich nur.', zh: '留在原地，只是转动。', en: 'They stay in place and only turn.' },
        { de: 'Sie laufen 40 cm mit.', zh: '跟着走 40 cm。', en: 'They move along by 40 cm.' },
        { de: 'Sie laufen nur 20 cm und bleiben hinter der Kiste zurück.', zh: '只走 20 cm，落在箱子后面。', en: 'They only move 20 cm and fall behind the crate.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bau', p: 0, reset: true },
      text: {
        de: 'Schiebe die Kiste bis **60 cm** und beobachte die hinterste Rolle.',
        zh: '把箱子推到 **60 cm**，观察最后一根滚木。',
        en: 'Push the crate to **60 cm** and watch the last roller.'
      },
      goal: s => s.seen.includes('p:60'),
      done: {
        de: 'Die Rollen sind 30 cm zurückgeblieben, die hinterste liegt schon **hinter** der Kiste.\n\nDarum mussten Helfer die frei gewordenen Rollen ständig nach vorn tragen. Auf Rädern mit fester Achse ist das nicht nötig, denn die Achse fährt mit dem Wagen mit.',
        zh: '滚木落后了 30 cm，最后一根已经在箱子**后面**了。\n\n所以要有人不断把空出来的滚木搬到前面。有固定轮轴的车就不需要，因为轴跟着车走。',
        en: 'The rollers have fallen back by 30 cm, the last one already lies **behind** the crate.\n\nSo helpers had to carry the freed rollers to the front all the time. With wheels on a fixed axle this is not necessary, because the axle travels with the cart.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'stufe', q: 1, s: 15, reset: true },
      text: {
        de: 'Eine Rolle mit **Stufe**: Die graue Achse rollt auf Schienen, das Brett liegt auf der goldenen Scheibe. Vergleiche **Scheibe doppelt so groß (2)** und **halb so groß (0,5)** wie die Achse.',
        zh: '一个**阶梯**滚筒：灰色轴在轨道上滚，木板放在金色圆盘上。比较圆盘半径是轴的**两倍（2）**和**一半（0.5）**。',
        en: 'A **stepped** roller: the grey axle rolls on rails, the board lies on the golden disc. Compare a **disc twice as large (2)** and **half as large (0.5)** as the axle.'
      },
      goal: s => s.seen.includes('q:2:15') && s.seen.includes('q:0.5:15'),
      done: {
        de: 'Die Achse kommt 15 cm weit, das Brett 45 cm oder 22,5 cm.\n\nDie Scheibe schiebt das Brett zusätzlich, und zwar umso mehr, je größer sie ist: **Weg des Brettes = Weg der Achse · (1 + Scheibe : Achse)**.',
        zh: '轴心走 15 cm，木板走 45 cm 或 22.5 cm。\n\n圆盘额外推动木板，圆盘越大推得越多：**木板的路程 = 轴心的路程 ×（1 + 圆盘 ÷ 轴）**。',
        en: 'The axle moves 15 cm, the board 45 cm or 22.5 cm.\n\nThe disc pushes the board in addition, the more the larger it is: **distance of the board = distance of the axle · (1 + disc : axle)**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stufe', q: 2, s: 20, hide: true, locked: ['s', 'q'] },
      text: {
        de: 'Die Scheibe ist doppelt so groß wie die Achse. Das Brett soll **90 cm** weit kommen. Wie weit muss die Achse rollen?',
        zh: '圆盘是轴的两倍大。木板要走 **90 cm**，轴心要滚多远？',
        en: 'The disc is twice as large as the axle. The board is to move **90 cm**. How far must the axle roll?'
      },
      options: [{ de: '30 cm', zh: '30 cm', en: '30 cm' }, { de: '45 cm', zh: '45 cm', en: '45 cm' }, { de: '60 cm', zh: '60 cm', en: '60 cm' }],
      answer: 0
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Auto fährt mit 100 km/h. Wie schnell ist der oberste Punkt eines Reifens über der Straße?',
            zh: '汽车以 100 km/h 行驶。轮胎最高点相对路面有多快？',
            en: 'A car travels at 100 km/h. How fast is the topmost point of a tyre relative to the road?'
          },
          options: [{ de: '100 km/h', zh: '100 km/h', en: '100 km/h' }, { de: '0 km/h', zh: '0 km/h', en: '0 km/h' }, { de: '200 km/h', zh: '200 km/h', en: '200 km/h' }],
          answer: 2,
          explain: {
            de: 'Oben ist es das Doppelte der Achse, unten am Boden für einen Augenblick null.',
            zh: '顶端是轴心的两倍，接触地面的点瞬间为零。',
            en: 'At the top it is twice the axle, at the ground it is zero for a moment.'
          }
        },
        {
          q: {
            de: 'Das Lineal soll auf einer Dose 50 cm weit kommen. Wie weit rollt die Dose?',
            zh: '尺子要在罐子上走 50 cm。罐子滚多远？',
            en: 'The ruler is to move 50 cm on a can. How far does the can roll?'
          },
          options: [{ de: '25 cm', zh: '25 cm', en: '25 cm' }, { de: '50 cm', zh: '50 cm', en: '50 cm' }, { de: '100 cm', zh: '100 cm', en: '100 cm' }],
          answer: 0,
          explain: { de: 'Das Lineal kommt doppelt so weit wie die Dose.', zh: '尺子走的是罐子的两倍。', en: 'The ruler moves twice as far as the can.' }
        },
        {
          q: {
            de: 'Man nimmt statt der Dose eine doppelt so dicke. Die Achse rollt wieder 20 cm. Was ändert sich am Weg des Lineals?',
            zh: '换成两倍粗的罐子，轴心仍滚 20 cm。尺子的路程会变吗？',
            en: 'Instead of the can you take one twice as thick. The axis again rolls 20 cm. What changes about the distance of the ruler?'
          },
          options: [
            { de: 'Es kommt doppelt so weit.', zh: '变成两倍。', en: 'It moves twice as far.' },
            { de: 'Nichts, es sind wieder 40 cm.', zh: '不变，仍是 40 cm。', en: 'Nothing, it is 40 cm again.' },
            { de: 'Es kommt halb so weit.', zh: '变成一半。', en: 'It moves half as far.' }
          ],
          answer: 1,
          explain: { de: 'Die dicke Dose dreht sich dafür nur halb so oft.', zh: '粗罐子转的圈数只有一半。', en: 'In return the thick can only turns half as often.' }
        },
        {
          q: {
            de: 'Warum muss man beim Transport auf losen Rollen die Rollen umlegen?',
            zh: '用散放的滚木运东西时，为什么要不断搬动滚木？',
            en: 'Why must the rollers be moved when you transport something on loose rollers?'
          },
          options: [
            { de: 'Weil sie nur halb so weit kommen wie die Last.', zh: '因为它们只走重物一半的路程。', en: 'Because they only move half as far as the load.' },
            { de: 'Weil sie sich abnutzen.', zh: '因为它们会磨损。', en: 'Because they wear out.' },
            { de: 'Weil sie schneller sind als die Last.', zh: '因为它们比重物快。', en: 'Because they are faster than the load.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Last läuft ihnen davon, hinten werden Rollen frei.',
            zh: '重物跑到前面去了，后面的滚木就空出来了。',
            en: 'The load runs away from them, and rollers become free at the back.'
          }
        }
      ]
    }
  ]
});
