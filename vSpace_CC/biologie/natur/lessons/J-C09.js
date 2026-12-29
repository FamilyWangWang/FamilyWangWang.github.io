/* J-C09 · Der Pottwal: 50 Minuten ohne Luft / 抹香鲸：50 分钟不呼吸 / The sperm whale: 50 minutes without air */
Lab.lesson({
  id: 'J-C09',
  requires: [{ src: 'sims/wal3d.js', module: true }],
  sim: () => Sims.wal3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'druck', tief: 0, reset: true, locked: ['tief'] },
      text: {
        de: 'Der Pottwal ist ein Säugetier wie du. Er hat eine Lunge und muss an der Oberfläche atmen. Trotzdem jagt er Tintenfische in **1000 m Tiefe** und bleibt oft 45 Minuten unten.\n\nWas macht der Druck dort unten mit der Luft?',
        zh: '抹香鲸和你一样是哺乳动物，有肺，必须到水面呼吸。可它能到 **1000 m 深**处捕食乌贼，常常一去 45 分钟。\n\n那里的压强会把空气变成什么样？',
        en: 'The sperm whale is a mammal like you. It has lungs and must breathe at the surface. Yet it hunts squid at a depth of **1000 m** and often stays down for 45 minutes.\n\nWhat does the pressure down there do to air?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'druck', tief: 1000, hide: true, locked: ['tief'] },
      text: {
        de: 'An der Oberfläche ist 1 Liter Luft in einem weichen Beutel. Wie viel Platz braucht diese Luft in 1000 m Tiefe?',
        zh: '水面上，软袋里有 1 升空气。到 1000 m 深处，这些空气占多大体积？',
        en: 'At the surface there is 1 litre of air in a soft bag. How much space does this air take at a depth of 1000 m?'
      },
      options: [
        { de: 'rund 500 ml', zh: '约 500 ml', en: 'about 500 ml' },
        { de: 'rund 100 ml', zh: '约 100 ml', en: 'about 100 ml' },
        { de: 'rund 10 ml', zh: '约 10 ml', en: 'about 10 ml' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'druck', tief: 0, reset: true },
      text: {
        de: 'Finde die Tiefe, in der die Luft auf die **Hälfte** geschrumpft ist. Tauche dann auf **1000 m**.',
        zh: '找出空气缩到**一半**的深度。然后潜到 **1000 m**。',
        en: 'Find the depth at which the air has shrunk to **half**. Then dive to **1000 m**.'
      },
      goal: s => s.seen.includes('d:10') && s.seen.includes('d:1000'),
      done: {
        de: 'Die Hälfte ist schon in 10 m Tiefe erreicht! In 1000 m sind es noch 10 ml. Die Lunge des Wals wird dort fast leer gedrückt. Sein Brustkorb ist beweglich und gibt einfach nach.',
        zh: '10 m 深就只剩一半！1000 m 处只剩 10 ml。鲸的肺在那里几乎被压空。它的胸廓很灵活，会顺势收缩。',
        en: 'Half is reached at a depth of only 10 m! At 1000 m there are 10 ml left. The lungs of the whale are pressed almost empty there. Its chest is flexible and simply gives way.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vorrat', wer: 'mensch', hide: true, locked: ['wer'] },
      text: { de: 'Wo nimmt der Pottwal den meisten Sauerstoff mit hinunter?', zh: '抹香鲸把大部分氧气带在哪里下潜？', en: 'Where does the sperm whale take most of its oxygen down?' },
      options: [
        { de: 'in Blut und Muskeln', zh: '血液和肌肉里', en: 'in blood and muscles' },
        { de: 'in einer riesigen Lunge', zh: '巨大的肺里', en: 'in giant lungs' },
        { de: 'in einer Luftblase im Kopf', zh: '头部的一个气泡里', en: 'in an air bubble in its head' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'vorrat', wer: 'mensch', reset: true },
      text: { de: 'Vergleiche **Mensch** und **Pottwal**.', zh: '比较**人**和**抹香鲸**。', en: 'Compare **human** and **sperm whale**.' },
      goal: s => s.seen.includes('w:mensch') && s.seen.includes('w:wal'),
      done: {
        de: 'Beim Menschen sind es 25 ml je Kilogramm, beim Wal 80 ml, und davon stecken nur 4 ml in der Lunge. Seine Muskeln enthalten so viel **Myoglobin**, dass sie fast schwarz aussehen. Dieser Stoff speichert Sauerstoff.',
        zh: '人每千克有 25 ml，鲸有 80 ml，其中只有 4 ml 在肺里。它的肌肉含有大量**肌红蛋白**，看上去几乎是黑的。这种物质能储存氧气。',
        en: 'In the human it is 25 ml per kilogram, in the whale 80 ml, and only 4 ml of this is in the lungs. Its muscles contain so much **myoglobin** that they look almost black. This substance stores oxygen.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', min: 0, hide: true, locked: ['min'] },
      text: {
        de: 'Je Kilogramm hat der Wal gut 3-mal so viel Sauerstoff wie ein Mensch. Er taucht aber 7-mal so lange. Wie geht das?',
        zh: '每千克体重，鲸的氧气是人的 3 倍多，潜水时间却是 7 倍。怎么做到的？',
        en: 'Per kilogram the whale has a good 3 times as much oxygen as a human. But it dives 7 times as long. How is that possible?'
      },
      options: [
        { de: 'Er nimmt unten Sauerstoff aus dem Wasser auf.', zh: '它在水下从水里吸收氧气。', en: 'It takes up oxygen from the water down there.' },
        { de: 'Er verbraucht je Kilogramm weniger Sauerstoff.', zh: '它每千克消耗的氧气更少。', en: 'It uses less oxygen per kilogram.' },
        { de: 'Er schläft unten.', zh: '它在下面睡觉。', en: 'It sleeps down there.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zeit', min: 0, reset: true },
      text: { de: 'Fahre die Zeit weiter, bis **auch der Wal atmen muss**.', zh: '拖动时间，直到**鲸也必须呼吸**。', en: 'Move the time on until **the whale has to breathe too**.' },
      goal: s => s.seen.some(x => x.startsWith('z:') && +x.slice(2) >= 50),
      done: {
        de: 'Beim Menschen ist im Modell nach gut 7 Minuten Schluss, beim Wal nach 50. Sein Herz schlägt beim Tauchen langsamer. Blut fließt vor allem zu Gehirn und Herz, die Muskeln leben von ihrem eigenen Vorrat.',
        zh: '模型里人 7 分多钟就到头，鲸能撑 50 分钟。潜水时它的心跳变慢，血液主要流向大脑和心脏，肌肉靠自己的储备。',
        en: 'In the model it is over for the human after a good 7 minutes, for the whale after 50. Its heart beats more slowly while diving. Blood flows mainly to brain and heart, the muscles live on their own store.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welchen Druck spürt ein Wal in 500 m Tiefe ungefähr?', zh: '鲸在 500 m 深处承受的压强大约是多少？', en: 'About what pressure does a whale feel at a depth of 500 m?' },
          options: [{ de: '5 bar', zh: '5 bar', en: '5 bar' }, { de: '51 bar', zh: '51 bar', en: '51 bar' }, { de: '500 bar', zh: '500 bar', en: '500 bar' }],
          answer: 1,
          explain: {
            de: 'Je 10 m kommt 1 bar dazu, plus 1 bar von der Luft darüber.',
            zh: '每 10 m 增加 1 bar，再加上空气的 1 bar。',
            en: 'For every 10 m 1 bar is added, plus 1 bar from the air above.'
          }
        },
        {
          q: {
            de: 'Fleisch von Walen und Robben ist viel dunkler als das von Rindern. Was sagt das?',
            zh: '鲸和海豹的肉比牛肉颜色深得多。这说明什么？',
            en: 'The meat of whales and seals is much darker than beef. What does this tell?'
          },
          options: [
            { de: 'Es enthält mehr Fett.', zh: '脂肪更多。', en: 'It contains more fat.' },
            { de: 'Es ist älter.', zh: '更老。', en: 'It is older.' },
            { de: 'Es enthält mehr Myoglobin, also mehr Sauerstoffspeicher.', zh: '肌红蛋白更多，也就是储氧更多。', en: 'It contains more myoglobin, so more oxygen store.' }
          ],
          answer: 2,
          explain: { de: 'Myoglobin ist rot und in großer Menge fast schwarz.', zh: '肌红蛋白是红色的，大量时近乎黑色。', en: 'Myoglobin is red and, in large amounts, almost black.' }
        },
        {
          q: {
            de: 'Warum würde eine viel größere Lunge dem Wal in 1000 m Tiefe wenig nützen?',
            zh: '为什么更大的肺对 1000 m 深处的鲸没什么用？',
            en: 'Why would much larger lungs be of little use to the whale at a depth of 1000 m?'
          },
          options: [
            { de: 'Weil die Luft darin auf ein Hundertstel zusammengedrückt wird.', zh: '因为里面的空气会被压到百分之一。', en: 'Because the air in them is pressed to a hundredth.' },
            { de: 'Weil dort unten kein Sauerstoff im Wasser ist.', zh: '因为深处的水里没有氧气。', en: 'Because there is no oxygen in the water down there.' },
            { de: 'Weil große Lungen langsamer atmen.', zh: '因为大肺呼吸更慢。', en: 'Because large lungs breathe more slowly.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Lungenbläschen fallen dort zusammen, und es geht kein Gas mehr ins Blut.',
            zh: '那里肺泡已经塌陷，气体不再进入血液。',
            en: 'The air sacs collapse there and no more gas gets into the blood.'
          }
        }
      ]
    }
  ]
});
