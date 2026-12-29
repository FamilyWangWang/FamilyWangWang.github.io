/* R-B14 · Die Brausetablette: Gas auffangen und messen / 泡腾片：收集并测量气体 / The effervescent tablet: collecting and measuring gas */
Lab.lesson({
  id: 'R-B14',
  requires: [{ src: 'sims/brause3d.js', module: true }],
  sim: () => Sims.brause3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { m: 1, T: 25, pulver: false, satt: false, t: 0, reset: true, locked: ['m', 'T', 'pulver', 'satt'] },
      text: {
        de: 'Eine Brausetablette enthält Natron und eine feste Säure. Trocken passiert nichts. Im Wasser reagieren beide und es entsteht **Kohlendioxid**.\n\nDas Gas strömt durch den Schlauch in einen umgedrehten, mit Wasser gefüllten Messzylinder und **verdrängt** dort das Wasser. So kann man das Volumen ablesen.',
        zh: '泡腾片里有小苏打和一种固体酸。干燥时什么也不发生；遇水后两者反应，生成**二氧化碳**。\n\n气体经软管进入一只倒置的、装满水的量筒，把水**排开**。这样就能读出体积。',
        en: 'An effervescent tablet contains baking soda and a solid acid. Dry, nothing happens. In water the two react and **carbon dioxide** forms.\n\nThe gas flows through the tube into an upturned measuring cylinder full of water and **displaces** the water there. So the volume can be read.'
      }
    },
    {
      type: 'predict',
      sim: { m: 1, T: 25, pulver: false, satt: false, t: 0, hide: true, reset: true, locked: ['m', 'T', 'pulver', 'satt', 't'] },
      text: {
        de: 'Die Tablette liegt im Wasser. In den ersten 30 Sekunden entsteht viel Gas. Wie geht es weiter?',
        zh: '药片放进水里。前 30 秒生成很多气体。接下来会怎样？',
        en: 'The tablet lies in the water. In the first 30 seconds much gas forms. How does it go on?'
      },
      options: [
        { de: 'Es wird immer langsamer und hört schließlich auf.', zh: '越来越慢，最后停止。', en: 'It gets slower and slower and finally stops.' },
        { de: 'Es entsteht jede Sekunde gleich viel, ohne Ende.', zh: '每秒生成一样多，永不停止。', en: 'The same amount forms every second, without end.' },
        { de: 'Es wird immer schneller.', zh: '越来越快。', en: 'It gets faster and faster.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { m: 1, T: 25, pulver: false, satt: false, t: 0, reset: true, locked: ['m', 'T', 'pulver', 'satt'] },
      text: { de: 'Miss, bis sich nichts mehr ändert, mindestens **120 s**.', zh: '一直测到不再变化，至少 **120 s**。', en: 'Measure until nothing changes any more, at least **120 s**.' },
      goal: s => s.seen.includes('e:1:25:0:0'),
      done: {
        de: 'Rund 70 mL. Die Kurve steigt steil und wird flach: Wenn Natron und Säure verbraucht sind, ist Schluss. Der **waagerechte** Teil verrät die gesamte Gasmenge.',
        zh: '约 70 mL。曲线先陡后平：小苏打和酸用完，反应就结束。**水平**的那一段告诉我们气体总量。',
        en: 'About 70 mL. The curve rises steeply and levels off: when baking soda and acid are used up, it is over. The **flat** part tells the total amount of gas.'
      }
    },
    {
      type: 'predict',
      sim: { m: 1, T: 25, pulver: true, satt: false, t: 0, hide: true, reset: true, locked: ['m', 'T', 'pulver', 'satt', 't'] },
      text: {
        de: 'Du nimmst wieder 1 g und Wasser von 25 °C, **zerstößt** die Tablette aber vorher zu Pulver. Was ändert sich?',
        zh: '仍然用 1 g 和 25 °C 的水，但先把药片**捣成粉**。什么会变？',
        en: 'You again take 1 g and water of 25 °C, but **crush** the tablet to powder first. What changes?'
      },
      options: [
        { de: 'Es entsteht mehr Gas.', zh: '气体更多。', en: 'More gas forms.' },
        { de: 'Es entsteht gleich viel Gas, aber schneller.', zh: '气体一样多，但更快。', en: 'The same amount of gas forms, but faster.' },
        { de: 'Es entsteht weniger Gas.', zh: '气体更少。', en: 'Less gas forms.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { m: 1, T: 25, pulver: false, satt: false, t: 0, reset: true, locked: ['m', 'satt'] },
      text: {
        de: 'Führe zwei weitere Versuche bis zum Ende durch: **Pulver** bei 25 °C und eine ganze Tablette bei **40 °C**.',
        zh: '再做两次实验，都测到结束：25 °C 的**粉末**，以及 **40 °C** 的整片。',
        en: 'Carry out two more experiments to the end: **powder** at 25 °C and a whole tablet at **40 °C**.'
      },
      goal: s => s.seen.includes('e:1:25:1:0') && s.seen.includes('e:1:40:0:0'),
      done: {
        de: 'Alle Kurven enden bei derselben Höhe. Pulver hat mehr **Oberfläche**, warme Teilchen bewegen sich schneller. Beides ändert die Geschwindigkeit, nicht die Gasmenge.',
        zh: '所有曲线最后都到同一高度。粉末的**表面积**更大；温度高，粒子运动更快。两者改变的是快慢，不是气体的量。',
        en: 'All curves end at the same height. Powder has more **surface**, warm particles move faster. Both change the speed, not the amount of gas.'
      }
    },
    {
      type: 'task',
      sim: { m: 0.5, T: 25, pulver: true, satt: false, t: 0, reset: true, locked: ['T', 'pulver', 'satt'] },
      text: {
        de: 'Jetzt die Masse: Miss mit Pulver die Endwerte für **0,5 g**, **1 g** und **1,5 g**.',
        zh: '现在改变质量：用粉末测出 **0.5 g**、**1 g** 和 **1.5 g** 的最终体积。',
        en: 'Now the mass: using powder, measure the final values for **0.5 g**, **1 g** and **1.5 g**.'
      },
      goal: s => ['0.5', '1', '1.5'].every(m => s.seen.includes('e:' + m + ':25:1:0')),
      done: {
        de: '20 mL, 70 mL, 120 mL. Seltsam: Doppelte Masse müsste doppelt so viel Gas geben, also 40 mL statt 70 mL. Es fehlt offenbar bei **jeder** Messung gleich viel Gas.',
        zh: '20 mL、70 mL、120 mL。奇怪：质量加倍，气体也该加倍，应是 40 mL 而不是 70 mL。看来**每次**测量都少了同样多的气体。',
        en: '20 mL, 70 mL, 120 mL. Strange: double the mass should give double the gas, so 40 mL instead of 70 mL. Apparently the same amount of gas is missing in **every** measurement.'
      }
    },
    {
      type: 'predict',
      sim: { m: 1, T: 25, pulver: true, satt: false, t: 0, hide: true, reset: true, locked: ['m', 'T', 'pulver', 'satt', 't'] },
      text: { de: 'Der Aufbau ist dicht. Wo ist das fehlende Gas geblieben?', zh: '装置不漏气。少掉的气体去哪儿了？', en: 'The set-up is airtight. Where has the missing gas gone?' },
      options: [
        { de: 'Es ist verbrannt.', zh: '烧掉了。', en: 'It has burned.' },
        { de: 'Es ist wieder zu Natron geworden.', zh: '又变回了小苏打。', en: 'It has turned back into baking soda.' },
        { de: 'Es hat sich im Wasser gelöst, wie in Sprudel.', zh: '溶在水里了，就像汽水。', en: 'It has dissolved in the water, as in sparkling water.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { m: 0.5, T: 25, pulver: true, satt: true, t: 0, reset: true, locked: ['T', 'pulver', 'satt'] },
      text: {
        de: 'Diesmal wurde das Wasser vorher mit CO₂ **gesättigt**, es nimmt nichts mehr auf. Miss wieder 0,5 g, 1 g und 1,5 g.',
        zh: '这次事先让水溶**满**了 CO₂，不能再溶了。再测 0.5 g、1 g 和 1.5 g。',
        en: 'This time the water was **saturated** with CO₂ beforehand, it takes up no more. Measure 0.5 g, 1 g and 1.5 g again.'
      },
      goal: s => ['0.5', '1', '1.5'].every(m => s.seen.includes('e:' + m + ':25:1:1')),
      done: {
        de: '50 mL, 100 mL, 150 mL: genau proportional. Jeder Wert ist um 30 mL größer. Einen Fehler, der immer in dieselbe Richtung wirkt, nennt man **systematisch**. Wiederholen allein hilft dagegen nicht.',
        zh: '50 mL、100 mL、150 mL：正好成正比。每个值都多了 30 mL。总往同一方向偏的误差叫**系统误差**，光靠重复测量是消除不了的。',
        en: '50 mL, 100 mL, 150 mL: exactly proportional. Each value is 30 mL greater. An error that always acts in the same direction is called **systematic**. Repeating alone does not help against it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Kurven enden beide bei 80 mL. Kurve A ist am Anfang steiler. Was weißt du?',
            zh: '两条曲线最后都是 80 mL，曲线 A 开始时更陡。由此可知什么？',
            en: 'Two curves both end at 80 mL. Curve A is steeper at the start. What do you know?'
          },
          options: [
            { de: 'Bei A entstand mehr Gas.', zh: 'A 生成的气体更多。', en: 'More gas formed with A.' },
            { de: 'A lief schneller, die Gasmenge war gleich.', zh: 'A 反应更快，气体的量相同。', en: 'A ran faster, the amount of gas was the same.' },
            { de: 'A wurde länger gemessen.', zh: 'A 测的时间更长。', en: 'A was measured for longer.' }
          ],
          answer: 1,
          explain: { de: 'Steigung zeigt Geschwindigkeit, Endhöhe zeigt Menge.', zh: '斜率表示快慢，最终高度表示多少。', en: 'Slope shows speed, final height shows amount.' }
        },
        {
          q: {
            de: 'Im gesättigten Wasser liefern 2 g einer Tablette 180 mL Gas. Wie viel liefern 3 g?',
            zh: '在溶满 CO₂ 的水里，2 g 药片放出 180 mL 气体。3 g 放出多少？',
            en: 'In saturated water 2 g of a tablet give 180 mL of gas. How much do 3 g give?'
          },
          options: [{ de: '210 mL', zh: '210 mL', en: '210 mL' }, { de: '360 mL', zh: '360 mL', en: '360 mL' }, { de: '270 mL', zh: '270 mL', en: '270 mL' }],
          answer: 2,
          explain: { de: '90 mL je Gramm, mal 3.', zh: '每克 90 mL，乘以 3。', en: '90 mL per gram, times 3.' }
        },
        {
          q: {
            de: 'Warum sind Brausetabletten in ein Röhrchen mit Trockenmittel verpackt?',
            zh: '泡腾片为什么装在带干燥剂的管子里？',
            en: 'Why are effervescent tablets packed in a tube with a drying agent?'
          },
          options: [
            { de: 'Schon Feuchtigkeit aus der Luft startet die Reaktion.', zh: '空气中的水汽就足以引发反应。', en: 'Even moisture from the air starts the reaction.' },
            { de: 'damit sie nicht zerbrechen', zh: '为了不碎', en: 'so that they do not break' },
            { de: 'damit sie kühl bleiben', zh: '为了保持凉爽', en: 'so that they stay cool' }
          ],
          answer: 0,
          explain: { de: 'Natron und Säure brauchen Wasser, um zu reagieren.', zh: '小苏打和酸需要水才能反应。', en: 'Baking soda and acid need water to react.' }
        }
      ]
    }
  ]
});
