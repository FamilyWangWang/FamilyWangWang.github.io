/* TB-B04 · Die Tunnelbohrmaschine: ein Wurm, der sein Rohr mitbaut / 盾构机：边走边造管道的虫子 / The tunnel boring machine: a worm that builds its own tube */
Lab.lesson({
  id: 'TB-B04',
  requires: [{ src: 'sims/tbm3d.js', module: true }],
  sim: () => Sims.tbm3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'druck', h: 20, p: 3, reset: true, locked: ['h', 'p'] },
      text: {
        de: 'Unter der Stadt frisst sich eine Maschine durch weiche Erde: vorn ein Schneidrad so hoch wie ein Haus, dahinter ein Stahlrohr, der **Schild**. Oben fahren Autos, als wäre nichts.\n\nDas gelingt nur, weil direkt hinter dem Schneidrad eine **Kammer unter Druck** steht. Sie hält die Erde vorn fest.',
        zh: '城市地下，一台机器正在啃穿软土：前面是和房子一样高的刀盘，后面是一段钢筒，叫**盾壳**。地面上汽车照常行驶。\n\n能做到这一点，是因为刀盘后面有一个**加压的土仓**，它顶住了前面的土。',
        en: 'Under the city a machine eats its way through soft earth: in front a cutting wheel as tall as a house, behind it a steel tube, the **shield**. Above, cars drive as if nothing were happening.\n\nThis works only because directly behind the cutting wheel there is a **chamber under pressure**. It holds the earth in front.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'druck', h: 20, p: 0, reset: true, locked: ['h'] },
      text: {
        de: 'Der Tunnel liegt **20 m** tief. Finde den Druck, bei dem oben nichts passiert. Probiere auch **zu wenig** und **zu viel**.',
        zh: '隧道深 **20 m**。找出地面毫无变化的压力。也试试**太小**和**太大**。',
        en: 'The tunnel lies **20 m** deep. Find the pressure at which nothing happens above. Also try **too little** and **too much**.'
      },
      goal: s => ['gut', 'sinkt', 'hebt'].every(x => s.seen.includes('b:20:' + x)),
      done: {
        de: 'Bei **3 bar** ist alles im Gleichgewicht: Erde und Grundwasser drücken mit 3 bar herein, die Kammer mit 3 bar hinaus. Zu wenig, und die Straße sackt ab. Zu viel, und sie hebt sich.',
        zh: '**3 bar** 时一切平衡：土和地下水以 3 bar 往里压，土仓以 3 bar 往外顶。太小，路面下沉；太大，路面隆起。',
        en: 'At **3 bar** everything is in balance: earth and groundwater press in with 3 bar, the chamber presses out with 3 bar. Too little and the road sinks. Too much and it rises.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'druck', h: 10, p: 0, hide: true, locked: ['h', 'p'] },
      text: {
        de: 'An einer anderen Stelle liegt der Tunnel nur **10 m** tief, im gleichen Boden. Welcher Druck passt dort?',
        zh: '在另一处，隧道只有 **10 m** 深，土质相同。那里需要多大压力？',
        en: 'At another place the tunnel is only **10 m** deep, in the same ground. Which pressure is right there?'
      },
      options: [{ de: 'auch 3 bar', zh: '也是 3 bar', en: 'also 3 bar' }, { de: '1,5 bar', zh: '1.5 bar', en: '1.5 bar' }, { de: '6 bar', zh: '6 bar', en: '6 bar' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'druck', h: 10, p: 0, reset: true },
      text: {
        de: 'Finde den richtigen Druck für **10 m** und für **30 m**.',
        zh: '找出 **10 m** 和 **30 m** 处合适的压力。',
        en: 'Find the right pressure for **10 m** and for **30 m**.'
      },
      goal: s => s.seen.includes('b:10:gut') && s.seen.includes('b:30:gut'),
      done: {
        de: '1,5 bar und 4,5 bar: Der Druck wächst gleichmäßig mit der Tiefe, wie beim Tauchen. Weil ein Tunnel selten überall gleich tief liegt, wird der Druck während der Fahrt ständig nachgestellt.',
        zh: '1.5 bar 和 4.5 bar：压力随深度均匀增加，就像潜水。隧道很少到处一样深，所以掘进时要不断调整压力。',
        en: '1.5 bar and 4.5 bar: the pressure grows evenly with depth, as in diving. Because a tunnel is rarely equally deep everywhere, the pressure is constantly readjusted during the drive.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ring', schritt: 0, hide: true, locked: ['schritt'] },
      text: {
        de: 'Die Maschine muss sich mit Tausenden Tonnen nach vorn drücken. In der weichen Erde findet sie seitlich keinen Halt. Woran stößt sie sich ab?',
        zh: '机器要用几千吨的力向前推。软土两侧撑不住。它顶着什么往前推？',
        en: 'The machine has to push itself forwards with thousands of tonnes. In the soft earth it finds no hold at the sides. What does it push off from?'
      },
      options: [
        { de: 'an den fertigen Betonringen hinter sich', zh: '身后已经拼好的混凝土管环', en: 'from the finished concrete rings behind it' },
        { de: 'an Schienen auf der Straße', zh: '马路上的轨道', en: 'from rails on the road' },
        { de: 'an nichts, das Schneidrad zieht sie', zh: '什么都不顶，刀盘把它拉过去', en: 'from nothing, the cutting wheel pulls it' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ring', schritt: 0, reset: true },
      text: {
        de: 'Gehe Schritt für Schritt durch: bohren, Ring bauen, weiterbohren. (Bis Schritt **8**.)',
        zh: '一步一步来：掘进、拼环、再掘进。（到第 **8** 步。）',
        en: 'Go through it step by step: boring, building the ring, boring on. (Up to step **8**.)'
      },
      goal: s => s.seen.includes('r:0') && s.seen.includes('r:7') && s.seen.includes('r:8'),
      done: {
        de: 'Nach jeweils 2 m hält die Maschine an und setzt aus **sieben Betonteilen** einen Ring zusammen. Das letzte Teil ist ein schmaler Keil, der **Schlussstein**. Dann drücken die Pressen gegen den neuen Ring. Der Wurm baut sich sein Rohr also selbst.',
        zh: '每前进 2 m，机器就停下来，用**七块混凝土管片**拼成一环。最后一块是窄窄的楔形，叫**封顶块**。然后千斤顶顶着新的一环继续推。这条虫子自己造自己的管道。',
        en: 'After every 2 m the machine stops and puts together a ring of **seven concrete segments**. The last part is a narrow wedge, the **keystone**. Then the jacks push against the new ring. So the worm builds its own tube.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'ring', schritt: 8 },
      text: {
        de: 'Die abgegrabene Erde verlässt die Kammer über eine **Förderschnecke**. Dreht sie langsamer, staut sich Erde, und der Druck steigt. So wird er eingestellt.\n\nEin Laser zeigt der Maschine den Weg. In weichem Boden schafft sie 10 bis 15 m am Tag. Am Ziel trifft sie nach Kilometern auf wenige Zentimeter genau.',
        zh: '挖下来的土通过**螺旋输送机**离开土仓。螺旋转慢一点，土就堆积，压力上升。压力就是这样调节的。\n\n激光给机器指路。在软土里，它每天前进 10 到 15 m。走了几千米，到终点时误差只有几厘米。',
        en: 'The earth dug out leaves the chamber by a **screw conveyor**. If it turns more slowly, earth piles up and the pressure rises. This is how it is set.\n\nA laser shows the machine the way. In soft ground it manages 10 to 15 m a day. After kilometres it hits its goal to within a few centimetres.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Über dem Tunnel bilden sich in der Straße Mulden. Was sollte man tun?',
            zh: '隧道上方的路面出现凹陷。该怎么办？',
            en: 'Hollows form in the road above the tunnel. What should be done?'
          },
          options: [
            { de: 'den Druck in der Kammer senken', zh: '降低土仓压力', en: 'lower the pressure in the chamber' },
            { de: 'den Druck in der Kammer erhöhen', zh: '提高土仓压力', en: 'raise the pressure in the chamber' },
            { de: 'schneller Ringe bauen', zh: '更快拼环', en: 'build rings faster' }
          ],
          answer: 1,
          explain: { de: 'Es rutscht zu viel Erde nach.', zh: '塌进来的土太多了。', en: 'Too much earth is sliding in.' }
        },
        {
          q: { de: 'Wie viele Ringe von 2 m Länge braucht ein Tunnel von 3 km?', zh: '3 km 长的隧道需要多少个 2 m 长的管环？', en: 'How many rings 2 m long does a tunnel of 3 km need?' },
          options: [{ de: '150', zh: '150', en: '150' }, { de: '600', zh: '600', en: '600' }, { de: '1500', zh: '1500', en: '1500' }],
          answer: 2,
          explain: { de: '3000 : 2 = 1500', zh: '3000 : 2 = 1500', en: '3000 : 2 = 1500' }
        },
        {
          q: { de: 'Warum kann die Maschine nicht rückwärts wieder herausfahren?', zh: '为什么机器不能倒着开出来？', en: 'Why can the machine not drive back out again?' },
          options: [
            { de: 'Der Betonring hinter ihr ist enger als ihr Schild.', zh: '身后的混凝土环比盾壳窄。', en: 'The concrete ring behind it is narrower than its shield.' },
            { de: 'Das Schneidrad dreht sich nur vorwärts.', zh: '刀盘只能正转。', en: 'The cutting wheel turns only forwards.' },
            { de: 'Der Laser zeigt nur nach vorn.', zh: '激光只朝前照。', en: 'The laser points only forwards.' }
          ],
          answer: 0,
          explain: { de: 'Der Ring wird innerhalb des Schilds gebaut.', zh: '管环是在盾壳里面拼的。', en: 'The ring is built inside the shield.' }
        }
      ]
    }
  ]
});
