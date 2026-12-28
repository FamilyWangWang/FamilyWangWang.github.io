/* TM-C06 · Das Strahltriebwerk: saugen, pressen, brennen, blasen / 喷气发动机：吸气、压缩、燃烧、喷出 / The jet engine: suck, squeeze, burn, blow */
Lab.lesson({
  id: 'TM-C06',
  requires: [{ src: 'sims/trieb3d.js', module: true }],
  sim: () => Sims.trieb3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'weg', ort: 0, reset: true, locked: ['ort'] },
      text: {
        de: 'Ein Triebwerk schiebt ein Flugzeug, indem es **Luft nach hinten wirft**. Hier ist eines aufgeschnitten. Links der große **Fan**, dann der blaue **Verdichter**, in der Mitte die orangen **Brennkammern** und rechts die braune **Turbine**.\n\nAlles, was sich dreht, sitzt in unserem Modell auf einer einzigen Welle.',
        zh: '发动机靠**把空气往后抛**来推动飞机。这里剖开了一台。左边是大**风扇**，然后是蓝色的**压气机**，中间是橙色的**燃烧室**，右边是棕色的**涡轮**。\n\n在我们的模型里，所有转动的部件都装在同一根轴上。',
        en: 'An engine pushes an aircraft by **throwing air backwards**. Here is one cut open. On the left the large **fan**, then the blue **compressor**, in the middle the orange **combustion chambers** and on the right the brown **turbine**.\n\nIn our model everything that turns sits on one single shaft.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'weg', ort: 0, reset: true },
      text: {
        de: 'Begleite die Luft durch das Triebwerk, von Messstelle zu Messstelle bis zur **Düse**. Wo ist der Druck am höchsten, wo die Temperatur?',
        zh: '跟着空气穿过发动机，一站一站走到**喷口**。哪里压力最高，哪里温度最高？',
        en: 'Follow the air through the engine, from measuring point to measuring point to the **nozzle**. Where is the pressure highest, where the temperature?'
      },
      goal: s => [1, 2, 3, 4, 5].every(i => s.seen.includes('o:' + i)),
      done: {
        de: 'Der Verdichter presst die Luft auf 30 bar, dabei wird sie von allein 570 °C heiß. In der Brennkammer steigt nur die Temperatur, auf 1500 °C, der Druck nicht. In der Turbine fällt beides stark: Dort gibt das Gas seine Energie an die Schaufeln ab.',
        zh: '压气机把空气压到 30 bar，它自己就热到 570 °C。燃烧室里只有温度上升，到 1500 °C，压力并不升高。在涡轮里两者都大幅下降：燃气把能量交给了叶片。',
        en: 'The compressor squeezes the air to 30 bar, and it becomes 570 °C hot all by itself. In the combustion chamber only the temperature rises, to 1500 °C, not the pressure. In the turbine both fall strongly: there the gas gives its energy to the blades.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'start', starter: false, sprit: false, an: false, hide: true, locked: ['starter', 'sprit'] },
      text: {
        de: 'Die Turbine treibt den Verdichter an, und der Verdichter liefert der Turbine die Druckluft. Nun **steht** das Triebwerk still. Der Pilot spritzt nur Kerosin ein und zündet es. Was passiert?',
        zh: '涡轮带动压气机，压气机又给涡轮供应压缩空气。现在发动机**停着**。飞行员只喷入煤油并点火。会怎样？',
        en: 'The turbine drives the compressor, and the compressor supplies the turbine with compressed air. Now the engine is **standing still**. The pilot only injects fuel and ignites it. What happens?'
      },
      options: [
        { de: 'Es brennt, aber das Triebwerk läuft nicht an.', zh: '会燃烧，但发动机转不起来。', en: 'It burns, but the engine does not start up.' },
        { de: 'Das Triebwerk läuft sofort an.', zh: '发动机立刻启动。', en: 'The engine starts up at once.' },
        { de: 'Das Triebwerk dreht sich rückwärts.', zh: '发动机反转。', en: 'The engine turns backwards.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'start', starter: false, sprit: false, an: false, reset: true },
      text: {
        de: 'Probiere es aus. Bringe das Triebwerk dann so zum Laufen, dass es **ohne Anlasser** weiterdreht.',
        zh: '试一试。然后让发动机运转起来，**关掉启动机**后仍继续转。',
        en: 'Try it out. Then get the engine running so that it goes on turning **without the starter**.'
      },
      goal: s => s.seen.includes('f:nur') && s.seen.includes('f:an'),
      done: {
        de: 'Erst der Anlasser, dann Kerosin, dann Anlasser aus. Ohne Drehung presst nichts die Luft, und das Feuer schlägt nur nach hinten heraus. Einmal in Schwung, hält sich der Kreis selbst: Die Turbine gibt den größten Teil ihrer Kraft an Verdichter und Fan zurück.',
        zh: '先开启动机，再喷煤油，然后关掉启动机。不转动就没有东西压缩空气，火只会从后面喷出来。一旦转起来，循环就能自己维持：涡轮把大部分动力还给压气机和风扇。',
        en: 'First the starter, then fuel, then the starter off. Without turning nothing compresses the air, and the fire only shoots out at the back. Once in motion, the cycle keeps itself going: the turbine returns most of its power to the compressor and fan.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strahl', m: 200, hide: true, locked: ['m'] },
      text: {
        de: '120 kN Schub kann man auf zwei Arten erreichen: **wenig Luft sehr schnell** ausstoßen oder **viermal so viel Luft mit einem Viertel der Geschwindigkeit**. Wie viel Leistung muss das Triebwerk im zweiten Fall in den Luftstrahl stecken?',
        zh: '产生 120 kN 推力有两种办法：把**少量空气很快地**喷出，或者喷出**四倍的空气，速度只有四分之一**。第二种情况，发动机要往气流里投入多少功率？',
        en: 'A thrust of 120 kN can be reached in two ways: expel **a little air very fast** or **four times as much air at a quarter of the speed**. How much power does the engine have to put into the air jet in the second case?'
      },
      options: [
        { de: 'viermal so viel', zh: '四倍', en: 'four times as much' },
        { de: 'gleich viel, der Schub ist ja gleich', zh: '一样多，因为推力相同', en: 'the same, for the thrust is the same' },
        { de: 'nur ein Viertel', zh: '只要四分之一', en: 'only a quarter' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'strahl', m: 100, reset: true },
      text: { de: 'Vergleiche alle vier Triebwerke. Der Schub ist immer gleich.', zh: '比较这四台发动机。推力都一样。', en: 'Compare all four engines. The thrust is always the same.' },
      goal: s => [100, 200, 400, 800].every(m => s.seen.includes('l:' + m)),
      done: {
        de: '72, 36, 18, 9 MW: Jede Verdopplung der Luftmenge halbiert die nötige Leistung. Darum haben moderne Triebwerke so riesige Fans, und der größte Teil der Luft strömt außen an der Brennkammer vorbei. Das spart Kerosin, und ein langsamer Strahl ist auch viel leiser.',
        zh: '72、36、18、9 MW：空气量每加倍一次，需要的功率就减半。所以现代发动机的风扇特别大，大部分空气从燃烧室外面流过。这样省煤油，而且慢的气流也安静得多。',
        en: '72, 36, 18, 9 MW: every doubling of the amount of air halves the power needed. That is why modern engines have such huge fans, and most of the air flows past the combustion chamber on the outside. This saves fuel, and a slow jet is also much quieter.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'start', starter: false, sprit: true, an: true, locked: ['starter', 'sprit'] },
      text: {
        de: 'Saugen, pressen, brennen, blasen: dieselben vier Takte wie im **Automotor**. Nur geschehen sie hier gleichzeitig und hintereinander statt nacheinander im selben Zylinder.\n\nDie Turbinenschaufeln stehen in Gas, das heißer ist, als ihr Metall schmilzt. Sie überleben, weil kühlere Luft aus dem Verdichter durch feine Kanäle in ihrem Inneren strömt und sie wie ein Schleier umhüllt.',
        zh: '吸气、压缩、燃烧、喷出：和**汽车发动机**的四个冲程一样。只不过在这里，它们同时在前后不同的位置进行，而不是在同一个气缸里依次进行。\n\n涡轮叶片所处的燃气，比叶片金属的熔点还热。它们之所以没事，是因为压气机送来的较冷空气流过叶片内部的细孔道，再像一层薄纱裹住它们。',
        en: 'Suck, squeeze, burn, blow: the same four strokes as in a **car engine**. Only here they happen at the same time and one behind the other instead of one after the other in the same cylinder.\n\nThe turbine blades stand in gas that is hotter than the melting point of their metal. They survive because cooler air from the compressor flows through fine channels inside them and wraps them like a veil.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu dient die Turbine in erster Linie?', zh: '涡轮的主要作用是什么？', en: 'What is the turbine mainly for?' },
          options: [
            { de: 'Sie kühlt die Abgase.', zh: '给废气降温。', en: 'It cools the exhaust gases.' },
            { de: 'Sie treibt Verdichter und Fan an.', zh: '带动压气机和风扇。', en: 'It drives the compressor and fan.' },
            { de: 'Sie zündet das Kerosin.', zh: '点燃煤油。', en: 'It ignites the fuel.' }
          ],
          answer: 1,
          explain: { de: 'Sie sitzt mit ihnen auf derselben Welle.', zh: '它和它们装在同一根轴上。', en: 'It sits on the same shaft with them.' }
        },
        {
          q: {
            de: 'Ein Triebwerk stößt 500 kg Luft pro Sekunde mit 200 m/s aus (im Stand). Wie groß ist der Schub?',
            zh: '一台发动机（静止时）每秒以 200 m/s 喷出 500 kg 空气。推力多大？',
            en: 'An engine expels 500 kg of air per second at 200 m/s (standing still). How large is the thrust?'
          },
          options: [{ de: '100 kN', zh: '100 kN', en: '100 kN' }, { de: '2,5 kN', zh: '2.5 kN', en: '2.5 kN' }, { de: '700 kN', zh: '700 kN', en: '700 kN' }],
          answer: 0,
          explain: { de: '500 · 200 = 100 000 N', zh: '500 · 200 = 100 000 N', en: '500 · 200 = 100,000 N' }
        },
        {
          q: { de: 'Warum kann ein Strahltriebwerk nicht im Weltall arbeiten?', zh: '喷气发动机为什么不能在太空工作？', en: 'Why can a jet engine not work in space?' },
          options: [
            { de: 'Weil es dort zu kalt ist.', zh: '因为那里太冷。', en: 'Because it is too cold there.' },
            { de: 'Weil es sich dort nirgends abstoßen kann.', zh: '因为那里没有东西可以推。', en: 'Because there is nothing to push against there.' },
            { de: 'Weil ihm die Luft fehlt.', zh: '因为没有空气。', en: 'Because it lacks air.' }
          ],
          answer: 2,
          explain: {
            de: 'Es braucht sie zum Verbrennen und zum Wegschleudern. Eine Rakete bringt beides selbst mit.',
            zh: '燃烧和喷出都需要空气。火箭则自带这两样。',
            en: 'It needs air for burning and for throwing backwards. A rocket brings both along itself.'
          }
        }
      ]
    }
  ]
});
