/* Y-B01 · Atmen: Wie kommt die Luft in die Lunge? / 呼吸：空气怎样进入肺？ / Breathing: how does air get into the lungs? */
Lab.lesson({
  id: 'Y-B01',
  requires: [{ src: 'sims/atmung3d.js', module: true }],
  sim: () => Sims.atmung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'glocke', bild: 'modell', z: 0, loch: false, reset: true, locked: ['bild', 'z', 'loch'] },
      text: {
        de: 'Deine Lunge hat keine Muskeln, mit denen sie sich selbst aufblasen könnte. Wie kommt dann Luft hinein?\n\nEin Modell hilft: Die Glasglocke steht für den Brustkorb, die beiden Ballons für die Lunge und das Rohr für die Luftröhre. Unten schließt eine Gummihaut die Glocke dicht ab. Sie steht für das [[zwerchfell]], einen flachen Muskel unter der Lunge.',
        zh: '你的肺没有肌肉，不能自己鼓起来。那么空气是怎样进去的？\n\n用模型来看：玻璃罩代表胸廓，两个气球代表肺，管子代表气管。下面用一张橡皮膜把玻璃罩封严，它代表[[zwerchfell]]，也就是肺下方一块扁平的肌肉。',
        en: 'Your lungs have no muscles with which they could inflate themselves. So how does air get in?\n\nA model helps: the glass jar stands for the rib cage, the two balloons for the lungs and the tube for the windpipe. At the bottom a rubber sheet seals the jar. It stands for the [[zwerchfell]], a flat muscle below the lungs.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'glocke', bild: 'modell', z: 0, loch: false, hide: true, locked: ['bild', 'z', 'loch'] },
      text: {
        de: 'Das Rohr ist oben offen, die Glocke ist sonst dicht. Du ziehst die Gummihaut nach unten. Was machen die Ballons?',
        zh: '管子上端开着，玻璃罩其他地方都密封。你把橡皮膜向下拉，气球会怎样？',
        en: 'The tube is open at the top, otherwise the jar is airtight. You pull the rubber sheet down. What do the balloons do?'
      },
      options: [
        { de: 'Sie werden größer.', zh: '变大。', en: 'They get larger.' },
        { de: 'Sie werden kleiner.', zh: '变小。', en: 'They get smaller.' },
        { de: 'Sie bleiben gleich, denn niemand bläst hinein.', zh: '不变，因为没有人往里吹气。', en: 'They stay the same, because nobody blows into them.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'glocke', bild: 'modell', z: 0, loch: false, reset: true, locked: ['loch'] },
      text: {
        de: 'Ziehe die Gummihaut 5 cm nach unten. Schalte dann die Ansicht auf „Körper“ um und vergleiche.',
        zh: '把橡皮膜向下拉 5 cm。然后把视图切换到“身体”，比较一下。',
        en: 'Pull the rubber sheet down by 5 cm. Then switch the view to "body" and compare.'
      },
      goal: s => s.seen.includes('z:5:0') && s.seen.includes('k:5'),
      done: {
        de: 'Der Raum in der Glocke wächst, der Druck darin sinkt etwas. Von oben strömt Luft in die Ballons, bis der Unterschied ausgeglichen ist. Beim Einatmen spannt sich dein Zwerchfell an und wird flacher. Auch die Rippen heben sich.',
        zh: '罩内空间变大，里面的气压略微下降。空气从上面流进气球，直到差别消除。吸气时，你的膈肌收缩、变平，肋骨也会抬起。',
        en: 'The space in the jar grows, the pressure in it falls a little. Air flows into the balloons from above until the difference is evened out. When you breathe in, your diaphragm tightens and flattens. The ribs rise too.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'glocke', bild: 'modell', z: 0, loch: true, hide: true, locked: ['bild', 'z', 'loch'] },
      text: {
        de: 'Jetzt ist ein Loch in der Glaswand. Du ziehst wieder langsam an der Gummihaut. Was machen die Ballons?',
        zh: '现在玻璃壁上有一个小孔。你再次慢慢地拉橡皮膜。气球会怎样？',
        en: 'Now there is a hole in the glass wall. You slowly pull the rubber sheet again. What do the balloons do?'
      },
      options: [
        { de: 'Sie werden so groß wie vorher.', zh: '和刚才一样变大。', en: 'They get as large as before.' },
        { de: 'Sie bleiben schlaff.', zh: '仍然是瘪的。', en: 'They stay limp.' },
        { de: 'Sie werden noch größer.', zh: '变得更大。', en: 'They get even larger.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'glocke', bild: 'modell', z: 0, loch: true, reset: true, locked: ['bild'] },
      text: {
        de: 'Prüfe es: Ziehe die Gummihaut mit Loch 5 cm nach unten.',
        zh: '检验一下：在有小孔的情况下，把橡皮膜向下拉 5 cm。',
        en: 'Check it: with the hole, pull the rubber sheet down by 5 cm.'
      },
      goal: s => s.seen.includes('z:5:1'),
      done: {
        de: 'Die Luft nimmt den leichteren Weg durch das Loch, und die Ballons bleiben schlaff. Beim Menschen ist das ein Notfall: Gelangt Luft zwischen Lunge und Brustwand, fällt der Lungenflügel auf dieser Seite zusammen.',
        zh: '空气从小孔这条更容易的路进来，气球仍是瘪的。对人来说，这是紧急情况：如果空气进入肺和胸壁之间，这一侧的肺就会塌陷。',
        en: 'The air takes the easier way through the hole, and the balloons stay limp. In a human this is an emergency: if air gets between the lung and the chest wall, the lung on that side collapses.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zug', v: 0.5, f: 12, reset: true, locked: ['v', 'f'] },
      text: {
        de: 'In Ruhe atmet ein Erwachsener etwa 12-mal pro Minute, jedes Mal rund 0,5 L.\n\nAber nicht alles davon nützt. Von jedem Atemzug bleiben etwa 0,15 L in Luftröhre und Bronchien stecken und werden gleich wieder ausgeatmet. Das ist der [[totraum]]. Nur der Rest erreicht frisch die [[lungenblaeschen]], wo der Sauerstoff ins Blut übergeht.',
        zh: '成年人安静时每分钟大约呼吸 12 次，每次约 0.5 L。\n\n但并不是全部都有用。每次呼吸约有 0.15 L 停在气管和支气管里，随即又被呼出。这部分空间叫[[totraum]]。只有剩下的新鲜空气到达[[lungenblaeschen]]，氧气在那里进入血液。',
        en: 'At rest an adult breathes about 12 times a minute, about 0.5 L each time.\n\nBut not all of it is useful. Of each breath about 0.15 L stay in the windpipe and the bronchi and are breathed out again straight away. This is the [[totraum]]. Only the rest reaches the [[lungenblaeschen]] fresh, where the oxygen passes into the blood.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zug', v: 0.5, f: 12, hide: true, locked: ['v', 'f'] },
      text: {
        de: 'Anna atmet 12-mal pro Minute je 0,5 L ein. Ben atmet flach und schnell: 24-mal je 0,25 L. Beide bewegen 6 L Luft pro Minute. Bei beiden beträgt der Totraum 0,15 L. Wer bekommt mehr frische Luft in die Lungenbläschen?',
        zh: '安娜每分钟呼吸 12 次，每次 0.5 L。本呼吸又浅又快：24 次，每次 0.25 L。两人每分钟都吸入 6 L 空气，无效腔都是 0.15 L。谁的肺泡得到更多新鲜空气？',
        en: 'Anna breathes in 0.5 L 12 times a minute. Ben breathes fast and shallow: 0.25 L 24 times. Both move 6 L of air per minute. Both have a dead space of 0.15 L. Who gets more fresh air into the alveoli?'
      },
      options: [{ de: 'beide gleich viel', zh: '两人一样多', en: 'both the same' }, { de: 'Ben', zh: '本', en: 'Ben' }, { de: 'Anna', zh: '安娜', en: 'Anna' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zug', v: 0.5, f: 12, reset: true, locked: [] },
      text: {
        de: 'Stelle beide Atemweisen ein und vergleiche die frische Luft pro Minute.',
        zh: '分别调出这两种呼吸方式，比较每分钟的新鲜空气。',
        en: 'Set both ways of breathing and compare the fresh air per minute.'
      },
      goal: s => s.seen.includes('0.5x12') && s.seen.includes('0.25x24'),
      done: {
        de: 'Anna: 0,35 L · 12 = 4,2 L. Ben: 0,10 L · 24 = 2,4 L. Der Totraum fällt bei jedem Atemzug an, bei Ben also doppelt so oft. Ruhig und tief zu atmen bringt mehr.',
        zh: '安娜：0.35 L · 12 = 4.2 L。本：0.10 L · 24 = 2.4 L。每次呼吸都要损失一次无效腔的空气，本的次数多一倍。所以平稳而深的呼吸更有效。',
        en: 'Anna: 0.35 L · 12 = 4.2 L. Ben: 0.10 L · 24 = 2.4 L. The dead space is lost with every breath, so twice as often for Ben. Breathing calmly and deeply gives you more.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum strömt beim Einatmen Luft in die Lunge?', zh: '吸气时，空气为什么会流进肺里？', en: 'Why does air flow into the lungs when you breathe in?' },
          options: [
            { de: 'Weil die Lunge sich mit eigenen Muskeln aufbläst.', zh: '因为肺用自己的肌肉把自己鼓起来。', en: 'Because the lungs inflate themselves with their own muscles.' },
            {
              de: 'Weil der Brustraum größer wird und der Druck in der Lunge sinkt.',
              zh: '因为胸腔变大，肺内气压降低。',
              en: 'Because the chest space gets larger and the pressure in the lungs falls.'
            },
            { de: 'Weil die Nase die Luft hineinpresst.', zh: '因为鼻子把空气压进去。', en: 'Because the nose presses the air in.' }
          ],
          answer: 1,
          explain: { de: 'Luft strömt von selbst dorthin, wo der Druck kleiner ist.', zh: '空气会自己流向气压较低的地方。', en: 'Air flows by itself to where the pressure is lower.' }
        },
        {
          q: {
            de: 'Jemand atmet 10-mal pro Minute je 0,6 L. Der Totraum ist 0,15 L. Wie viel frische Luft erreicht pro Minute die Lungenbläschen?',
            zh: '某人每分钟呼吸 10 次，每次 0.6 L，无效腔为 0.15 L。每分钟有多少新鲜空气到达肺泡？',
            en: 'Someone breathes 0.6 L 10 times a minute. The dead space is 0.15 L. How much fresh air reaches the alveoli per minute?'
          },
          options: [{ de: '4,5 L', zh: '4.5 L', en: '4.5 L' }, { de: '6 L', zh: '6 L', en: '6 L' }, { de: '7,5 L', zh: '7.5 L', en: '7.5 L' }],
          answer: 0,
          explain: {
            de: '0,6 L − 0,15 L = 0,45 L, und 0,45 L · 10 = 4,5 L.',
            zh: '0.6 L − 0.15 L = 0.45 L，0.45 L · 10 = 4.5 L。',
            en: '0.6 L − 0.15 L = 0.45 L, and 0.45 L · 10 = 4.5 L.'
          }
        },
        {
          q: { de: 'Was macht das Zwerchfell beim Einatmen?', zh: '吸气时膈肌做什么？', en: 'What does the diaphragm do when you breathe in?' },
          options: [
            { de: 'Es erschlafft und wölbt sich nach oben.', zh: '放松并向上拱起。', en: 'It relaxes and domes upwards.' },
            { de: 'Es bewegt sich nicht.', zh: '不动。', en: 'It does not move.' },
            { de: 'Es spannt sich an und wird flacher.', zh: '收缩并变平。', en: 'It tightens and flattens.' }
          ],
          answer: 2,
          explain: { de: 'Dadurch hat die Lunge nach unten mehr Platz.', zh: '这样，肺向下就有了更多空间。', en: 'This gives the lungs more room below.' }
        }
      ]
    }
  ]
});
