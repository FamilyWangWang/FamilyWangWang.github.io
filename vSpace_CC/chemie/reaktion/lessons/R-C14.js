/* R-C14 · Knicklichter: Kälte spart Licht / 荧光棒：低温能把光省下来 / Glow sticks: cold saves light */
Lab.lesson({
  id: 'R-C14',
  requires: [{ src: 'sims/knick3d.js', module: true }],
  sim: () => Sims.knick3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { T1: 20, T2: 20, t: 0, zwei: false, reset: true, locked: ['T1', 'T2'] },
      text: {
        de: 'Knickt man den Stab, zerbricht innen ein Glasröhrchen. Zwei Flüssigkeiten mischen sich, und ihre Reaktion sendet **Licht** aus, fast ohne Wärme.\n\nDie Helligkeit verrät direkt, wie **schnell** die Reaktion gerade läuft. Lass 24 Stunden vergehen.',
        zh: '一折荧光棒，里面的小玻璃管就断了。两种液体混合，反应时发**光**，几乎不发热。\n\n亮度直接告诉你反应此刻有多**快**。让 24 小时过去看看。',
        en: 'If one snaps the stick, a small glass tube breaks inside. Two liquids mix, and their reaction sends out **light**, almost without heat.\n\nThe brightness shows directly how **fast** the reaction is running at the moment. Let 24 hours pass.'
      }
    },
    {
      type: 'predict',
      sim: { T1: 20, T2: 20, t: 0, zwei: false, hide: true, reset: true, locked: ['T1', 'T2', 't'] },
      text: {
        de: 'Ein frisches Knicklicht kommt in Wasser von **40 °C** statt 20 °C. Was siehst du?',
        zh: '把刚折亮的荧光棒放进 **40 °C** 而不是 20 °C 的水里。你会看到什么？',
        en: 'A fresh glow stick goes into water of **40 °C** instead of 20 °C. What do you see?'
      },
      options: [
        { de: 'Es leuchtet schwächer.', zh: '变暗了。', en: 'It glows more weakly.' },
        { de: 'Es leuchtet viel heller.', zh: '亮得多。', en: 'It glows much brighter.' },
        { de: 'Es ändert nur die Farbe.', zh: '只改变颜色。', en: 'It only changes colour.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { T1: 20, T2: 20, t: 0, zwei: false, reset: true, locked: ['T2', 't'] },
      text: {
        de: 'Vergleiche frische Stäbe (0 h) bei **allen fünf** Temperaturen.',
        zh: '比较刚折亮（0 h）的荧光棒在**五种**温度下的亮度。',
        en: 'Compare fresh sticks (0 h) at **all five** temperatures.'
      },
      goal: s => [0, 10, 20, 30, 40].every(x => s.seen.includes('hell:' + x)),
      done: {
        de: '25 – 50 – 100 – 200 – 400. Alle 10 °C mehr **verdoppeln** die Helligkeit, also auch das Tempo der Reaktion. Diese Faustregel gilt für viele Reaktionen: das Zwei- bis Vierfache je 10 °C.',
        zh: '25、50、100、200、400。每升高 10 °C，亮度就**加倍**，反应速度也一样。许多反应都符合这条经验规律：每 10 °C 变为 2 到 4 倍。',
        en: '25 – 50 – 100 – 200 – 400. Every 10 °C more **double** the brightness, and so the pace of the reaction. This rule of thumb holds for many reactions: two to four times per 10 °C.'
      }
    },
    {
      type: 'predict',
      sim: { T1: 40, T2: 40, t: 0, zwei: false, hide: true, reset: true, locked: ['T1', 'T2', 't'] },
      text: {
        de: 'Der Stab bei 40 °C startet 16-mal so hell wie der bei 0 °C. Welcher ist nach **12 Stunden** heller?',
        zh: '40 °C 的荧光棒开始时亮度是 0 °C 的 16 倍。**12 小时**后，哪个更亮？',
        en: 'The stick at 40 °C starts 16 times as bright as the one at 0 °C. Which is brighter after **12 hours**?'
      },
      options: [
        { de: 'der bei 0 °C', zh: '0 °C 的', en: 'the one at 0 °C' },
        { de: 'der bei 40 °C', zh: '40 °C 的', en: 'the one at 40 °C' },
        { de: 'beide sind dunkel', zh: '两个都灭了', en: 'both are dark' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { T1: 40, T2: 40, t: 0, zwei: false, reset: true, locked: ['T2'] },
      text: { de: 'Prüfe beide nach **12 Stunden**: 40 °C und 0 °C.', zh: '**12 小时**后检查两者：40 °C 和 0 °C。', en: 'Check both after **12 hours**: 40 °C and 0 °C.' },
      goal: s => s.seen.includes('40:40:12') && s.seen.includes('0:0:12'),
      done: {
        de: 'Der heiße Stab hat fast alles verbraucht: Helligkeit 0,3. Der kalte leuchtet noch mit 16 und hat 64 % seines Vorrats. Insgesamt senden in unserem Modell beide **gleich viel Licht** aus, nur verschieden schnell.',
        zh: '热的几乎用完了：亮度 0.3。冷的亮度还有 16，存量还剩 64 %。在我们的模型里，两者发出的**总光量一样**，只是快慢不同。',
        en: 'The hot stick has used up almost everything: brightness 0.3. The cold one still glows with 16 and has 64 % of its supply. In our model both send out **the same amount of light** in total, only at a different pace.'
      }
    },
    {
      type: 'predict',
      sim: { T1: 0, T2: 20, t: 0, zwei: true, hide: true, reset: true, locked: ['T1', 'T2', 't'] },
      text: {
        de: 'Nach dem Fest willst du das Knicklicht morgen noch einmal benutzen. Was tust du über Nacht?',
        zh: '聚会后，你想明天再用一次荧光棒。夜里怎么存放？',
        en: 'After the party you want to use the glow stick again tomorrow. What do you do overnight?'
      },
      options: [
        { de: 'auf die Heizung legen', zh: '放在暖气上', en: 'put it on the radiator' },
        { de: 'in ein dunkles Tuch wickeln', zh: '用深色的布包起来', en: 'wrap it in a dark cloth' },
        { de: 'ins Eisfach legen', zh: '放进冰箱冷冻室', en: 'put it in the freezer' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { T1: 20, T2: 20, t: 0, zwei: true, reset: true, locked: ['T2'] },
      text: {
        de: 'Ein Stab liegt 12 Stunden bei **20 °C**, ein anderer bei **0 °C**. Danach kommen beide in Wasser von 20 °C. Miss beide bei **14 h**.',
        zh: '一根在 **20 °C** 放 12 小时，另一根在 **0 °C**。之后都放进 20 °C 的水。在 **14 h** 时测量两者。',
        en: 'One stick lies for 12 hours at **20 °C**, another at **0 °C**. Then both go into water of 20 °C. Measure both at **14 h**.'
      },
      goal: s => s.seen.includes('20:20:14') && s.seen.includes('0:20:14'),
      done: {
        de: '12 gegen 47: Nach der kalten Nacht leuchtet der Stab fast viermal so hell. Kälte **zerstört** die Stoffe nicht, sie bremst nur. Darum liegt auch Milch im Kühlschrank.',
        zh: '12 对 47：在低温中过夜的荧光棒几乎亮四倍。低温并不**破坏**这些物质，只是减慢反应。牛奶放冰箱也是同样的道理。',
        en: '12 against 47: after the cold night the stick glows almost four times as bright. Cold does not **destroy** the substances, it only slows down. That is why milk is kept in the fridge too.'
      }
    },
    {
      type: 'predict',
      sim: { T1: 20, T2: 20, t: 0, zwei: false, reset: true, locked: ['T1', 'T2', 't'] },
      text: {
        de: 'Ein frischer Stab in einem unbekannten Wasserbad hat die Helligkeit **141**. Bei 20 °C sind es 100, bei 30 °C 200. Welche Temperatur passt?',
        zh: '一根刚折亮的荧光棒放在未知水浴中，亮度为 **141**。20 °C 时是 100，30 °C 时是 200。水温大约是多少？',
        en: 'A fresh stick in an unknown water bath has a brightness of **141**. At 20 °C it is 100, at 30 °C 200. Which temperature fits?'
      },
      options: [
        { de: '24,1 °C, denn 41 ist 41 % von 100', zh: '24.1 °C，因为 41 是 100 的 41 %', en: '24.1 °C, since 41 is 41 % of 100' },
        { de: '25 °C, denn für 5 °C ist der Faktor √2', zh: '25 °C，因为 5 °C 对应的倍数是 √2', en: '25 °C, since the factor for 5 °C is √2' },
        { de: '28 °C', zh: '28 °C', en: '28 °C' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Reaktion verdoppelt ihr Tempo je 10 °C. Bei 20 °C dauert sie 8 Minuten. Wie lange bei 50 °C?',
            zh: '某反应每升 10 °C 速度加倍。20 °C 时要 8 分钟，50 °C 时要多久？',
            en: 'A reaction doubles its pace every 10 °C. At 20 °C it takes 8 minutes. How long at 50 °C?'
          },
          options: [{ de: '1 min', zh: '1 min', en: '1 min' }, { de: '2,7 min', zh: '2.7 min', en: '2.7 min' }, { de: '4 min', zh: '4 min', en: '4 min' }],
          answer: 0,
          explain: { de: 'Drei Verdopplungen: 8 : 2 : 2 : 2 = 1.', zh: '加倍三次：8 ÷ 2 ÷ 2 ÷ 2 = 1。', en: 'Three doublings: 8 : 2 : 2 : 2 = 1.' }
        },
        {
          q: { de: 'Warum läuft die Reaktion in der Wärme schneller?', zh: '为什么温度高时反应更快？', en: 'Why does the reaction run faster in the warm?' },
          options: [
            { de: 'Es gibt dann mehr Teilchen.', zh: '粒子变多了。', en: 'There are more particles then.' },
            { de: 'Mehr Stöße haben genug Energie für die Reaktion.', zh: '有足够能量发生反应的碰撞更多。', en: 'More collisions have enough energy for the reaction.' },
            { de: 'Der Kunststoff leitet das Licht besser.', zh: '塑料导光更好。', en: 'The plastic conducts light better.' }
          ],
          answer: 1,
          explain: { de: 'Die Teilchen sind schneller und stoßen heftiger zusammen.', zh: '粒子更快，碰撞更猛烈。', en: 'The particles are faster and collide harder.' }
        },
        {
          q: {
            de: 'Du willst die Helligkeit zweier Stäbe fair mit der Handykamera vergleichen. Was ist nötig?',
            zh: '想用手机相机公平地比较两根荧光棒的亮度，需要什么？',
            en: 'You want to compare the brightness of two sticks fairly with a phone camera. What is needed?'
          },
          options: [
            { de: 'Blitz einschalten', zh: '打开闪光灯', en: 'switch on the flash' },
            { de: 'jeden Stab aus anderer Entfernung aufnehmen', zh: '从不同距离拍每一根', en: 'photograph each stick from a different distance' },
            { de: 'beide auf einem Bild, im Dunkeln', zh: '在暗处把两根拍在同一张照片里', en: 'both in one picture, in the dark' }
          ],
          answer: 2,
          explain: { de: 'Sonst regelt die Kamera die Belichtung jedes Mal anders.', zh: '否则相机每次会自动改变曝光。', en: 'Otherwise the camera sets a different exposure each time.' }
        }
      ]
    }
  ]
});
