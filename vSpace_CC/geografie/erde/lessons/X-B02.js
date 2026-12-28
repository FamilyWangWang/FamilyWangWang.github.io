/* X-B02 · Vulkane / 火山 / Volcanoes */
Lab.lesson({
  id: 'X-B02',
  requires: [{ src: 'sims/vulkan3d.js', module: true }],
  sim: () => Sims.vulkan3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'ausbruch', lava: 'duenn', gas: 'wenig', reset: true, locked: ['lava', 'gas'] },
      text: {
        de: 'Tief unter einem Vulkan liegt geschmolzenes Gestein, das [[magma]]. Es ist leichter als das feste Gestein ringsum und steigt auf. Tritt es aus, heißt es [[lava]].\n\nIm Magma ist Gas gelöst, vor allem Wasserdampf, wie Kohlensäure in einer Sprudelflasche. Beim Aufsteigen sinkt der Druck, und es bilden sich Blasen. Hier fließt dünnflüssige Lava mit wenig Gas ruhig den Hang hinab.',
        zh: '火山深处有熔化的岩石，叫[[magma]]。它比周围的固态岩石轻，所以会上升。流出地面后就叫[[lava]]。\n\n岩浆里溶有气体，主要是水蒸气，就像汽水里的二氧化碳。上升时压强减小，就冒出气泡。这里是气体少的稀熔岩，平静地流下山坡。',
        en: 'Deep below a volcano there is molten rock, the [[magma]]. It is lighter than the solid rock around it and rises. When it comes out, it is called [[lava]].\n\nGas is dissolved in the magma, mainly water vapour, like the carbon dioxide in a bottle of fizzy water. On the way up the pressure drops and bubbles form. Here runny lava with little gas flows calmly down the slope.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ausbruch', lava: 'zaeh', gas: 'viel', hide: true, locked: ['lava', 'gas'] },
      text: {
        de: 'Zwei Vulkane haben Magma mit gleich viel Gas, und zwar viel. Beim einen ist es dünnflüssig wie warmer Honig, beim anderen zäh wie kalte Knete. Welcher bricht gefährlicher aus?',
        zh: '两座火山的岩浆都含有同样多的大量气体。一座的岩浆稀得像温热的蜂蜜，另一座黏得像冷橡皮泥。哪座喷发更危险？',
        en: 'Two volcanoes have magma with the same large amount of gas. In one it is runny like warm honey, in the other thick like cold modelling clay. Which one erupts more dangerously?'
      },
      options: [
        { de: 'der mit dem zähen Magma', zh: '岩浆黏稠的那座', en: 'the one with the thick magma' },
        { de: 'der mit dem dünnflüssigen Magma', zh: '岩浆稀的那座', en: 'the one with the runny magma' },
        { de: 'beide gleich, denn sie haben gleich viel Gas', zh: '两座一样，因为气体一样多', en: 'both the same, because they have the same amount of gas' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ausbruch', lava: 'duenn', gas: 'wenig', reset: true, locked: [] },
      text: {
        de: 'Löse alle vier Ausbrüche aus. Achte auf die Gasblasen im Schlot.',
        zh: '让四种喷发都发生一次。注意看火山通道里的气泡。',
        en: 'Set off all four eruptions. Watch the gas bubbles in the vent.'
      },
      goal: s => ['duenn:wenig', 'duenn:viel', 'zaeh:wenig', 'zaeh:viel'].every(x => s.seen.includes('v:' + x)),
      done: {
        de: 'In dünnflüssigem Magma steigen die Blasen schnell auf und entweichen. In zähem bleiben sie stecken. Kommt viel Gas dazu, steigt der Druck, bis das Magma zu Asche zerfetzt wird: eine Explosion.',
        zh: '在稀的岩浆里，气泡很快上升并逸出；在黏稠的岩浆里，它们被卡住。如果气体又多，压强就不断升高，直到岩浆被炸成火山灰：这就是爆炸。',
        en: 'In runny magma the bubbles rise fast and escape. In thick magma they get stuck. If there is also a lot of gas, the pressure rises until the magma is torn into ash: an explosion.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', lava: 'duenn', menge: 0, hide: true, locked: ['lava', 'menge'] },
      text: {
        de: 'Ein Vulkan fördert über lange Zeit nur dünnflüssige Lava. Welche Form bekommt er?',
        zh: '一座火山长期只喷出稀的熔岩。它会变成什么形状？',
        en: 'Over a long time a volcano produces only runny lava. What shape does it get?'
      },
      options: [
        { de: 'hoch und spitz', zh: '又高又尖', en: 'high and pointed' },
        { de: 'ein tiefes Loch ohne Berg', zh: '一个没有山的深坑', en: 'a deep hole without a mountain' },
        { de: 'flach und sehr breit', zh: '又平又宽', en: 'flat and very wide' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bau', lava: 'duenn', menge: 0, reset: true, locked: [] },
      text: {
        de: 'Baue beide Vulkane aus je 200 km³ Gestein und vergleiche Höhe und Breite.',
        zh: '用各 200 km³ 的岩石堆出两座火山，比较高度和宽度。',
        en: 'Build both volcanoes from 200 km³ of rock each and compare height and width.'
      },
      goal: s => ['duenn', 'zaeh'].every(x => s.seen.includes('b:' + x + ':200')),
      done: {
        de: 'Gleich viel Gestein, ganz verschiedene Berge: Der [[schildvulkan]] ist 1,1 km hoch und 26 km breit, der [[schichtvulkan]] 4 km hoch und nur 14 km breit. Beim zweiten wechseln sich Lava und Asche ab.',
        zh: '岩石一样多，山却完全不同：[[schildvulkan]]高 1.1 km、宽 26 km；[[schichtvulkan]]高 4 km，却只有 14 km 宽。后者由熔岩和火山灰交替堆成。',
        en: 'The same amount of rock, quite different mountains: the [[schildvulkan]] is 1.1 km high and 26 km wide, the [[schichtvulkan]] is 4 km high and only 14 km wide. In the second one lava and ash alternate.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was macht einen Ausbruch explosiv?', zh: '什么会使喷发变得爆炸？', en: 'What makes an eruption explosive?' },
          options: [
            { de: 'dünnflüssiges Magma mit wenig Gas', zh: '气体少的稀岩浆', en: 'runny magma with little gas' },
            { de: 'zähes Magma mit viel Gas', zh: '气体多的黏稠岩浆', en: 'thick magma with a lot of gas' },
            { de: 'zähes Magma ganz ohne Gas', zh: '完全没有气体的黏稠岩浆', en: 'thick magma without any gas' }
          ],
          answer: 1,
          explain: {
            de: 'Das Gas liefert den Druck, und das zähe Magma lässt es nicht entweichen. Beides muss zusammenkommen.',
            zh: '气体提供压强，黏稠的岩浆又不让它逸出。两者缺一不可。',
            en: 'The gas supplies the pressure, and the thick magma does not let it escape. Both have to come together.'
          }
        },
        {
          q: {
            de: 'Auf Hawaii kann man manchmal aus sicherem Abstand zusehen, wie Lava ins Meer fließt. Was für ein Vulkan ist das?',
            zh: '在夏威夷，有时可以在安全距离外看熔岩流进大海。这是哪种火山？',
            en: 'In Hawaii you can sometimes watch from a safe distance as lava flows into the sea. What kind of volcano is this?'
          },
          options: [
            { de: 'ein Schildvulkan', zh: '盾状火山', en: 'a shield volcano' },
            { de: 'ein Schichtvulkan', zh: '层状火山', en: 'a stratovolcano' },
            { de: 'ein erloschener Vulkan', zh: '死火山', en: 'an extinct volcano' }
          ],
          answer: 0,
          explain: {
            de: 'Die Lava ist dünnflüssig und legt weite Wege zurück. So entsteht ein flacher, breiter Berg.',
            zh: '熔岩很稀，能流很远，形成又平又宽的山。',
            en: 'The lava is runny and travels a long way. This builds a flat, wide mountain.'
          }
        },
        {
          q: {
            de: 'Warum schäumt eine Sprudelflasche, wenn du sie öffnest? Es ist derselbe Grund wie bei Magma, das aufsteigt.',
            zh: '打开汽水瓶时为什么会冒泡？原因和岩浆上升时一样。',
            en: 'Why does a bottle of fizzy water foam when you open it? It is the same reason as with rising magma.'
          },
          options: [
            { de: 'Die Flüssigkeit wird wärmer.', zh: '液体变热了。', en: 'The liquid gets warmer.' },
            { de: 'Von außen dringt Luft ein.', zh: '外面的空气进去了。', en: 'Air gets in from outside.' },
            { de: 'Der Druck sinkt, und gelöstes Gas bildet Blasen.', zh: '压强减小，溶解的气体形成气泡。', en: 'The pressure drops, and dissolved gas forms bubbles.' }
          ],
          answer: 2,
          explain: {
            de: 'Unter hohem Druck bleibt viel Gas gelöst. Fällt der Druck, kommt es heraus.',
            zh: '压强大时，许多气体能保持溶解；压强一降，气体就跑出来。',
            en: 'Under high pressure a lot of gas stays dissolved. When the pressure falls, it comes out.'
          }
        }
      ]
    }
  ]
});
