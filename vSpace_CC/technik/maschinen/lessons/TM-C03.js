/* TM-C03 · Die Dampfmaschine: vom Hin und Her zur Drehung / 蒸汽机：从往复到旋转 / The steam engine: from to and fro to turning */
Lab.lesson({
  id: 'TM-C03',
  requires: [{ src: 'sims/dampf3d.js', module: true }],
  sim: () => Sims.dampf3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { winkel: 40, fuellung: 100, bild: 'moment', reset: true, locked: ['winkel', 'fuellung'] },
      text: {
        de: 'Wasser, das verdampft, braucht etwa 1700-mal so viel Platz, wenn der Dampf frei entweichen kann. Sperrt man ihn in einen Kessel, drückt er gewaltig.\n\nIn der **Dampfmaschine** schiebt dieser Druck einen **Kolben** im Zylinder. Eine Stange und eine **Kurbel** machen aus dem Hin und Her eine Drehung. Der gelbe Schieber oben lenkt den Dampf mal nach links, mal nach rechts.',
        zh: '水变成蒸汽，如果能自由散开，体积大约是原来的 1700 倍。把它关在锅炉里，就会产生巨大的压力。\n\n在**蒸汽机**里，这个压力推动汽缸里的**活塞**。连杆和**曲柄**把往复运动变成旋转。上面黄色的滑阀把蒸汽时而送到左边，时而送到右边。',
        en: 'Water that turns into steam needs about 1700 times as much room if the steam can escape freely. If it is locked in a boiler, it presses enormously.\n\nIn the **steam engine** this pressure pushes a **piston** in the cylinder. A rod and a **crank** turn the to and fro into a rotation. The yellow slide valve at the top directs the steam now to the left, now to the right.'
      }
    },
    {
      type: 'task',
      sim: { winkel: 40, fuellung: 100, bild: 'moment', reset: true, locked: ['fuellung'] },
      text: {
        de: 'Drehe das Schwungrad weiter bis **90°** und dann bis **270°**. Von welcher Seite drückt der Dampf (rot)?',
        zh: '把飞轮转到 **90°**，再转到 **270°**。蒸汽（红色）从哪一边推？',
        en: 'Turn the flywheel on to **90°** and then to **270°**. From which side does the steam (red) push?'
      },
      goal: s => s.seen.includes('w:90') && s.seen.includes('w:270'),
      done: {
        de: 'Bei 90° drückt er von links, bei 270° von rechts. So arbeitet der Kolben in **beide** Richtungen. Der verbrauchte Dampf (hellblau) entweicht auf der anderen Seite: Das ist das Tschu-tschu der Lokomotive.',
        zh: '90° 时从左边推，270° 时从右边推。这样活塞**两个**方向都在做功。用过的蒸汽（浅蓝）从另一边排出去：火车头的“呜嗤呜嗤”就是这么来的。',
        en: 'At 90° it pushes from the left, at 270° from the right. So the piston works in **both** directions. The used steam (light blue) escapes on the other side: this is the chuff-chuff of the locomotive.'
      }
    },
    {
      type: 'predict',
      sim: { winkel: 0, fuellung: 100, bild: 'moment', hide: true, locked: ['winkel', 'fuellung'] },
      text: {
        de: 'Die Maschine ist stehen geblieben, als der Kolben **ganz links** war. Kurbel, Stange und Kolben liegen genau auf einer Geraden. Nun kommt von links voller Dampfdruck. In welche Richtung läuft das Rad an?',
        zh: '机器停下时，活塞正好在**最左边**。曲柄、连杆和活塞恰好在一条直线上。现在左边通入全压的蒸汽。飞轮会朝哪个方向转起来？',
        en: 'The engine stopped when the piston was at the **far left**. Crank, rod and piston lie exactly on one straight line. Now full steam pressure comes from the left. In which direction does the wheel start?'
      },
      options: [
        { de: 'im Uhrzeigersinn', zh: '顺时针', en: 'clockwise' },
        { de: 'gegen den Uhrzeigersinn', zh: '逆时针', en: 'anticlockwise' },
        { de: 'gar nicht', zh: '根本不转', en: 'not at all' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { winkel: 40, fuellung: 100, bild: 'moment', reset: true, locked: ['fuellung'] },
      text: {
        de: 'Suche die beiden Stellungen, bei denen die Drehwirkung **0 %** ist, und eine, bei der sie über **100 %** liegt.',
        zh: '找出转动效果为 **0 %** 的两个位置，以及一个超过 **100 %** 的位置。',
        en: 'Look for the two positions in which the turning effect is **0 %** and one in which it is above **100 %**.'
      },
      goal: s => (s.seen.includes('w:0') || s.seen.includes('w:360')) && s.seen.includes('w:180') && ['w:60', 'w:65', 'w:70', 'w:75', 'w:80', 'w:85', 'w:275', 'w:280', 'w:285', 'w:290', 'w:295', 'w:300'].some(x => s.seen.includes(x)),
      done: {
        de: 'Bei 0° und 180° drückt die Stange genau durch die Achse. Da dreht sich nichts, das sind die **Totpunkte**. Am stärksten zieht die Maschine kurz vor 90°. Über die Totpunkte hilft das schwere **Schwungrad**: Es dreht sich einfach weiter.',
        zh: '在 0° 和 180°，连杆正对着轴心推，什么也转不动，这就是**死点**。接近 90° 时力量最大。沉重的**飞轮**帮忙冲过死点：它靠惯性接着转。',
        en: 'At 0° and 180° the rod pushes exactly through the axle. Nothing turns there, these are the **dead centres**. The engine pulls most strongly just before 90°. The heavy **flywheel** helps past the dead centres: it simply keeps turning.'
      }
    },
    {
      type: 'predict',
      sim: { winkel: 110, fuellung: 33, bild: 'pv', hide: true, locked: ['winkel', 'fuellung'] },
      text: {
        de: 'Kohle ist teuer. Man lässt den Dampf nur auf dem **ersten Drittel** des Weges einströmen und sperrt dann ab. Der eingeschlossene Dampf dehnt sich aus und schiebt weiter, immer schwächer. Wie viel Arbeit leistet ein Hub noch, verglichen mit vollem Dampf?',
        zh: '煤很贵。只在行程的**前三分之一**通入蒸汽，然后就切断。关在里面的蒸汽继续膨胀推动活塞，力量越来越小。和全程通汽相比，一个冲程还能做多少功？',
        en: 'Coal is expensive. Steam is let in only for the **first third** of the way and then shut off. The enclosed steam expands and goes on pushing, more and more weakly. How much work does a stroke still do, compared with full steam?'
      },
      options: [{ de: 'etwa 33 %', zh: '大约 33 %', en: 'about 33 %' }, { de: 'etwa 50 %', zh: '大约 50 %', en: 'about 50 %' }, { de: 'etwa 70 %', zh: '大约 70 %', en: 'about 70 %' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { winkel: 110, fuellung: 100, bild: 'pv', reset: true },
      text: {
        de: 'Die Fläche unter der Kurve ist die Arbeit pro Hub. Vergleiche **ganzen Weg**, **1/3** und **1/4**.',
        zh: '曲线下的面积就是每冲程做的功。比较**全程**、**1/3** 和 **1/4**。',
        en: 'The area under the curve is the work per stroke. Compare **the whole way**, **1/3** and **1/4**.'
      },
      goal: s => s.seen.includes('f:100') && s.seen.includes('f:33') && s.seen.includes('f:25'),
      done: {
        de: 'Mit einem Drittel des Dampfes schafft die Maschine noch 70 % der Arbeit. Aus jedem Kilogramm Dampf holt sie also rund doppelt so viel heraus. Vorher ist der Dampf mit vollem Druck einfach ins Freie gepufft, und seine Kraft war verschenkt.',
        zh: '只用三分之一的蒸汽，机器仍能做 70 % 的功。也就是说，每千克蒸汽做的功大约翻了一倍。以前蒸汽带着全部压力直接喷到外面，力量白白浪费了。',
        en: 'With a third of the steam the engine still manages 70 % of the work. So it gets about twice as much out of every kilogram of steam. Before, the steam simply puffed out into the open at full pressure, and its force was given away.'
      }
    },
    {
      type: 'explain',
      sim: { winkel: 60, fuellung: 50, bild: 'moment' },
      text: {
        de: 'James Watt hat die Dampfmaschine nicht erfunden, aber um 1770 so verbessert, dass sie viel weniger Kohle brauchte. Danach musste eine Fabrik nicht mehr am Fluss stehen. Das hat die Welt verändert.\n\nKolben, Stange und Kurbel findest du heute in jedem Verbrennungsmotor. Und Dampf macht noch immer einen großen Teil unseres Stroms: Er bläst dort allerdings gegen die Schaufeln von **Turbinen**.',
        zh: '蒸汽机不是詹姆斯·瓦特发明的，但他在 1770 年前后作了改进，耗煤大大减少。从此工厂不必再建在河边，世界因此改变。\n\n如今每台内燃机里都有活塞、连杆和曲柄。而且我们的电仍有很大一部分来自蒸汽，不过在那里，它吹动的是**汽轮机**的叶片。',
        en: 'James Watt did not invent the steam engine, but around 1770 he improved it so that it needed much less coal. After that a factory no longer had to stand by a river. This changed the world.\n\nToday you find piston, rod and crank in every combustion engine. And steam still makes a large part of our electricity: there, however, it blows against the blades of **turbines**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu dient das Schwungrad?', zh: '飞轮有什么用？', en: 'What is the flywheel for?' },
          options: [
            { de: 'Es erzeugt den Dampf.', zh: '产生蒸汽。', en: 'It produces the steam.' },
            { de: 'Es hilft der Kurbel über die Totpunkte.', zh: '帮助曲柄越过死点。', en: 'It helps the crank past the dead centres.' },
            { de: 'Es kühlt den Zylinder.', zh: '冷却汽缸。', en: 'It cools the cylinder.' }
          ],
          answer: 1,
          explain: { de: 'Es ist schwer und dreht sich darum gleichmäßig weiter.', zh: '它很重，所以能均匀地继续转。', en: 'It is heavy and therefore keeps turning evenly.' }
        },
        {
          q: {
            de: 'Bei Lokomotiven sind die Kurbeln links und rechts um 90° versetzt. Warum?',
            zh: '火车头左右两边的曲柄错开 90°。为什么？',
            en: 'On locomotives the cranks on the left and right are offset by 90°. Why?'
          },
          options: [
            { de: 'Damit nie beide Seiten zugleich im Totpunkt stehen.', zh: '这样两边绝不会同时处在死点。', en: 'So that both sides are never at dead centre at the same time.' },
            { de: 'Damit die Lokomotive leichter wird.', zh: '为了让火车头更轻。', en: 'So that the locomotive becomes lighter.' },
            { de: 'Damit sie rückwärts fahren kann.', zh: '为了能倒着开。', en: 'So that it can drive backwards.' }
          ],
          answer: 0,
          explain: { de: 'So kann sie aus jeder Stellung anfahren.', zh: '这样在任何位置都能起步。', en: 'So it can set off from any position.' }
        },
        {
          q: { de: 'Warum spart es Kohle, den Dampf früh abzusperren?', zh: '提前切断蒸汽为什么能省煤？', en: 'Why does it save coal to shut off the steam early?' },
          options: [
            { de: 'Weil der Kolben dann schneller läuft.', zh: '因为活塞跑得更快。', en: 'Because the piston then runs faster.' },
            { de: 'Weil kein Dampf mehr gebraucht wird.', zh: '因为不再需要蒸汽。', en: 'Because no steam is needed any more.' },
            {
              de: 'Weil der eingeschlossene Dampf sich ausdehnt und weiter Arbeit leistet.',
              zh: '因为关在里面的蒸汽膨胀，继续做功。',
              en: 'Because the enclosed steam expands and goes on doing work.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Er gibt seine Kraft im Zylinder ab, statt sie ins Freie zu pusten.',
            zh: '它在汽缸里就把力量用掉，而不是喷到外面。',
            en: 'It gives off its force in the cylinder instead of puffing it into the open.'
          }
        }
      ]
    }
  ]
});
