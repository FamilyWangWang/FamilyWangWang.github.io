/* TM-C04 · Das Planetengetriebe: ein Satz Räder, viele Gänge / 行星齿轮：一组齿轮，多个挡位 / The planetary gear: one set of wheels, many gears */
Lab.lesson({
  id: 'TM-C04',
  requires: [{ src: 'sims/planet3d.js', module: true }],
  sim: () => Sims.planet3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { fest: 'ring', a: 0, reset: true, locked: ['fest', 'a'] },
      text: {
        de: 'In der Mitte sitzt die **Sonne** (24 Zähne). Um sie kreisen drei **Planeten**. Außen umschließt alles ein **Hohlrad** mit 60 Zähnen nach innen. Der rote **Träger** hält die Planeten zusammen.\n\nDas Besondere: Je nachdem, welches Teil man festhält, wird daraus ein anderes Getriebe. So schaltet ein Automatikauto, ohne Zahnräder auseinanderzuziehen.',
        zh: '中间是**太阳轮**（24 齿），三个**行星轮**绕着它转。外面包着一个**齿圈**，60 个齿朝里。红色的**行星架**把行星轮连在一起。\n\n特别之处在于：固定住不同的部件，就得到不同的变速器。自动挡汽车就这样换挡，不用把齿轮分开。',
        en: 'In the middle sits the **sun** (24 teeth). Three **planets** circle around it. Outside, a **ring** with 60 teeth pointing inwards encloses everything. The red **carrier** holds the planets together.\n\nThe special thing: depending on which part is held fast, it becomes a different gearbox. This is how a car with automatic transmission shifts without pulling gears apart.'
      }
    },
    {
      type: 'task',
      sim: { fest: 'ring', a: 0, reset: true, locked: ['fest'] },
      text: {
        de: 'Das Hohlrad ist festgehalten. Drehe die Sonne genau **7-mal**. Wie oft dreht sich der rote Träger?',
        zh: '齿圈固定住了。把太阳轮正好转 **7 圈**。红色行星架转几圈？',
        en: 'The ring is held fast. Turn the sun exactly **7 times**. How often does the red carrier turn?'
      },
      goal: s => s.seen.includes('v:ring'),
      done: {
        de: 'Nur **2-mal**, in dieselbe Richtung. 7 hinein, 2 heraus: 3,5-mal langsamer und dafür 3,5-mal so viel Drehmoment (ohne Reibung). Das ist ein kräftiger erster Gang. Er steckt auch in jedem Akkuschrauber.',
        zh: '只有 **2 圈**，方向相同。进 7 圈，出 2 圈：慢 3.5 倍，力矩却是 3.5 倍（不计摩擦）。这是个有力的一挡，每把电动螺丝刀里也有它。',
        en: 'Only **2 times**, in the same direction. 7 in, 2 out: 3.5 times slower and in return 3.5 times as much torque (without friction). This is a powerful first gear. It is also in every cordless screwdriver.'
      }
    },
    {
      type: 'predict',
      sim: { fest: 'traeger', a: 0, hide: true, locked: ['fest', 'a'] },
      text: {
        de: 'Nun halten wir den **Träger** fest. Die Planeten können sich nur noch auf der Stelle drehen. Du drehst die Sonne. Was macht das Hohlrad?',
        zh: '现在固定**行星架**，行星轮只能原地转动。你转动太阳轮，齿圈会怎样？',
        en: 'Now we hold the **carrier** fast. The planets can only turn on the spot. You turn the sun. What does the ring do?'
      },
      options: [
        { de: 'Es dreht sich in dieselbe Richtung.', zh: '朝同一方向转。', en: 'It turns in the same direction.' },
        { de: 'Es dreht sich in die andere Richtung.', zh: '朝相反方向转。', en: 'It turns in the other direction.' },
        { de: 'Es bleibt stehen.', zh: '不动。', en: 'It stands still.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { fest: 'traeger', a: 0, reset: true, locked: ['fest'] },
      text: { de: 'Drehe die Sonne **7-mal** und verfolge die weißen Striche.', zh: '把太阳轮转 **7 圈**，盯着白色标记看。', en: 'Turn the sun **7 times** and follow the white marks.' },
      goal: s => s.seen.includes('v:traeger'),
      done: {
        de: '2,8 Umdrehungen **rückwärts**. Das ist der Rückwärtsgang! Die Sonne dreht die Planeten andersherum, und die Planeten nehmen das Hohlrad in ihrer eigenen Richtung mit. 60 : 24 = 2,5-mal langsamer.',
        zh: '2.8 圈，**反向**。这就是倒挡！太阳轮让行星轮反着转，行星轮再按自己的方向带动齿圈。60 : 24，慢 2.5 倍。',
        en: '2.8 turns **backwards**. This is the reverse gear! The sun turns the planets the other way round, and the planets take the ring along in their own direction. 60 : 24 = 2.5 times slower.'
      }
    },
    {
      type: 'predict',
      sim: { fest: 'sonne', a: 0, hide: true, locked: ['fest', 'a'] },
      text: {
        de: 'Jetzt halten wir die **Sonne** fest und treiben das **Hohlrad** an. Der Träger ist der Ausgang. Wie dreht er sich?',
        zh: '现在固定**太阳轮**，由**齿圈**输入，行星架输出。它怎样转？',
        en: 'Now we hold the **sun** fast and drive the **ring**. The carrier is the output. How does it turn?'
      },
      options: [
        { de: 'schneller als das Hohlrad', zh: '比齿圈快', en: 'faster than the ring' },
        { de: 'etwas langsamer als das Hohlrad, in dieselbe Richtung', zh: '比齿圈稍慢，方向相同', en: 'somewhat slower than the ring, in the same direction' },
        { de: 'rückwärts', zh: '反向', en: 'backwards' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { fest: 'sonne', a: 0, reset: true },
      text: {
        de: 'Drehe **7-mal** bei festgehaltener **Sonne** und dann **7-mal**, wenn **alles verriegelt** ist.',
        zh: '固定**太阳轮**时转 **7 圈**，然后**全部锁在一起**再转 **7 圈**。',
        en: 'Turn **7 times** with the **sun** held and then **7 times** when **everything is locked together**.'
      },
      goal: s => s.seen.includes('v:sonne') && s.seen.includes('v:block'),
      done: {
        de: '7 hinein, 5 heraus: 1,4-mal langsamer, das ist ein mittlerer Gang. Verriegelt dreht sich alles wie ein einziges Stück: 7 hinein, 7 heraus. Mit denselben Rädern haben wir jetzt drei Vorwärtsgänge und einen Rückwärtsgang.',
        zh: '进 7 圈，出 5 圈：慢 1.4 倍，是个中间挡。锁在一起时，全部像一整块那样转：进 7，出 7。同样的齿轮，就有了三个前进挡和一个倒挡。',
        en: '7 in, 5 out: 1.4 times slower, this is a middle gear. Locked, everything turns like a single piece: 7 in, 7 out. With the same wheels we now have three forward gears and one reverse gear.'
      }
    },
    {
      type: 'explain',
      sim: { fest: 'ring', a: 3.5 },
      text: {
        de: 'Im Automatikgetriebe halten **Bremsbänder und Kupplungen** mal das eine, mal das andere Teil fest. Die Zähne bleiben dabei immer im Eingriff, deshalb ruckt es kaum.\n\nEin zweiter Vorteil: Drei Planeten teilen sich die Last. So bleibt das Getriebe klein und überträgt trotzdem viel Drehmoment. Darum findest du es in Fahrradnaben, Akkuschraubern, Windrädern und Baggern.',
        zh: '自动变速箱里，**制动带和离合器**时而固定这个部件，时而固定那个。齿始终啮合着，所以几乎没有顿挫。\n\n第二个好处：三个行星轮分担负载，体积小，却能传递很大的力矩。所以在自行车内变速花鼓、电动螺丝刀、风力发电机和挖掘机里都能找到它。',
        en: 'In an automatic gearbox **brake bands and clutches** hold now one part, now another. The teeth always stay in mesh, so there is hardly any jerk.\n\nA second advantage: three planets share the load. So the gearbox stays small and still passes on a lot of torque. That is why you find it in bicycle hubs, cordless screwdrivers, wind turbines and excavators.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Sonne 20 Zähne, Hohlrad 80 Zähne, der Träger ist fest. Die Sonne dreht sich 8-mal. Das Hohlrad dreht sich …',
            zh: '太阳轮 20 齿，齿圈 80 齿，行星架固定。太阳轮转 8 圈，齿圈转……',
            en: 'Sun 20 teeth, ring 80 teeth, the carrier is held. The sun turns 8 times. The ring turns …'
          },
          options: [
            { de: '32-mal rückwärts', zh: '反向 32 圈', en: '32 times backwards' },
            { de: '2-mal vorwärts', zh: '同向 2 圈', en: '2 times forwards' },
            { de: '2-mal rückwärts', zh: '反向 2 圈', en: '2 times backwards' }
          ],
          answer: 2,
          explain: {
            de: '8 · 20 : 80 = 2, und die Planeten drehen die Richtung um.',
            zh: '8 · 20 : 80 = 2，行星轮把方向反过来。',
            en: '8 · 20 : 80 = 2, and the planets reverse the direction.'
          }
        },
        {
          q: { de: 'Wie schaltet man ein Planetengetriebe?', zh: '行星齿轮怎样换挡？', en: 'How is a planetary gear shifted?' },
          options: [
            { de: 'Man hält ein anderes Teil fest.', zh: '固定住另一个部件。', en: 'By holding a different part.' },
            { de: 'Man tauscht die Räder aus.', zh: '更换齿轮。', en: 'By exchanging the wheels.' },
            { de: 'Man zieht die Planeten heraus.', zh: '把行星轮拔出来。', en: 'By pulling out the planets.' }
          ],
          answer: 0,
          explain: { de: 'Alle Zähne bleiben im Eingriff.', zh: '所有的齿都保持啮合。', en: 'All the teeth stay in mesh.' }
        },
        {
          q: {
            de: 'Im Akkuschrauber dreht der Motor schnell, das Bohrfutter langsam. Was gewinnt man dabei?',
            zh: '电动螺丝刀里电机转得快，夹头转得慢。这样得到了什么？',
            en: 'In a cordless screwdriver the motor turns fast, the chuck slowly. What is gained by this?'
          },
          options: [{ de: 'Energie', zh: '能量', en: 'energy' }, { de: 'Drehmoment', zh: '力矩', en: 'torque' }, { de: 'Drehzahl', zh: '转速', en: 'speed of rotation' }],
          answer: 1,
          explain: {
            de: 'Energie gewinnt man nie, aber mehr Drehmoment bei weniger Drehzahl.',
            zh: '能量不会变多，但转速降低，力矩增大。',
            en: 'Energy is never gained, but more torque at a lower speed.'
          }
        }
      ]
    }
  ]
});
