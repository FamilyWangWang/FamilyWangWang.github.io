/* HA-B02 · Der Aquädukt: Wasser, das 50 km bergab läuft / 罗马水道：一路下坡 50 千米的水 / The aqueduct: water running downhill for 50 km */
Lab.lesson({
  id: 'HA-B02',
  requires: [{ src: 'sims/aquaedukt3d.js', module: true }],
  sim: () => Sims.aquaedukt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gefaelle', i: '25', reset: true, locked: ['i'] },
      text: {
        de: 'Um die Mitte des 1. Jahrhunderts bauten die Römer eine Wasserleitung zur Stadt **Nîmes** im Süden Frankreichs. Sie ist 50 km lang und hat keine Pumpe.\n\nDas Wasser läuft in einer gemauerten Rinne, nur weil sie ein wenig **bergab** führt. Der größte Teil liegt unter der Erde.',
        zh: '公元 1 世纪中叶，罗马人给法国南部的**尼姆**城修了一条水道。它长 50 km，没有一台水泵。\n\n水在砌成的渠道里流动，只因为渠道一直稍稍**向下**倾斜。大部分渠道埋在地下。',
        en: 'Around the middle of the 1st century AD the Romans built a water supply for the town of **Nîmes** in the south of France. It is 50 km long and has no pump.\n\nThe water runs in a walled channel only because this leads slightly **downhill**. Most of it lies below the ground.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gefaelle', i: '25', hide: true, locked: ['i'] },
      text: {
        de: 'Die Quelle liegt nur **12,6 m** höher als das Ziel, und der Weg ist **50 km** lang. Wie viel darf die Rinne auf jedem Kilometer sinken, wenn sie überall gleich geneigt ist?',
        zh: '水源只比终点高 **12.6 m**，路程却有 **50 km**。如果坡度处处相同，每千米可以下降多少？',
        en: 'The spring lies only **12.6 m** higher than the end, and the way is **50 km** long. How much may the channel drop on each kilometre if it slopes equally everywhere?'
      },
      options: [
        { de: 'etwa 2,5 cm', zh: '约 2.5 cm', en: 'about 2.5 cm' },
        { de: 'etwa 25 cm', zh: '约 25 cm', en: 'about 25 cm' },
        { de: 'etwa 2,5 m', zh: '约 2.5 m', en: 'about 2.5 m' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'gefaelle', i: '50', reset: true },
      text: {
        de: 'Probiere **10**, **25** und **300** cm pro km. Was geschieht mit dem Wasser?',
        zh: '试试每千米 **10**、**25** 和 **300** cm。水会怎样？',
        en: 'Try **10**, **25** and **300** cm per km. What happens to the water?'
      },
      goal: s => ['g:10', 'g:25', 'g:300'].every(x => s.seen.includes(x)),
      done: {
        de: 'Bei 10 cm schleicht das Wasser, und Schlamm bleibt liegen. Bei 300 cm schießt es und schleift die Rinne aus. Außerdem käme die Leitung dann 150 m tiefer an, weit unter der Stadt. 25 cm pro km sind auf 4 m Länge nur **1 mm**!',
        zh: '10 cm 时水慢得像爬，泥沙会沉下来。300 cm 时水流太急，会磨坏渠道，而且终点会低 150 m，远在城市下面。每千米 25 cm，就是每 4 m 才下降 **1 mm**！',
        en: 'At 10 cm the water creeps, and mud stays behind. At 300 cm it shoots and wears the channel away. Besides, the water would then arrive 150 m lower, far below the town. 25 cm per km is only **1 mm** over a length of 4 m!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tal', hk: 48, hide: true, locked: ['hk'] },
      text: {
        de: 'Die offene Rinne kommt an ein tiefes Tal. Beide Ränder sind praktisch gleich hoch. Wie hoch muss die Rinne auf der Brücke liegen?',
        zh: '敞开的水渠来到一个深谷。两边谷沿几乎一样高。桥上的水渠应该在什么高度？',
        en: 'The open channel comes to a deep valley. Both rims are practically equally high. How high must the channel on the bridge lie?'
      },
      options: [
        { de: 'tiefer als beide Ränder', zh: '比两边都低', en: 'lower than both rims' },
        { de: 'so hoch wie die Ränder', zh: '和两边一样高', en: 'as high as the rims' },
        { de: 'höher als beide Ränder', zh: '比两边都高', en: 'higher than both rims' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tal', hk: 36, reset: true },
      text: { de: 'Baue die Brücke, bis das Wasser drüben ankommt.', zh: '调整桥的高度，直到水能流到对岸。', en: 'Build the bridge until the water arrives on the other side.' },
      goal: s => s.seen.includes('t:48'),
      done: {
        de: '48 m! So hoch ist der **Pont du Gard** wirklich, etwa wie ein Haus mit 16 Stockwerken. Mehrere Bogenreihen stehen übereinander: Bögen sparen Stein und lassen Wind und Hochwasser hindurch.',
        zh: '48 m！真正的**加尔桥**就差不多这么高，相当于 16 层楼。几排拱叠在一起：拱既省石料，又让风和洪水通过。',
        en: '48 m! The **Pont du Gard** really is about that high, like a house with 16 storeys. Several rows of arches stand on top of each other: arches save stone and let wind and floods pass through.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stadt', ew: 50, hide: true, locked: ['ew'] },
      text: {
        de: 'Die Leitung bringt jeden Tag gleich viel Wasser. Die Zahl der Einwohner wächst von 50 000 auf 100 000. Wie viel bleibt für jeden?',
        zh: '水道每天送来的水一样多。居民从 50 000 增加到 100 000。每人能分到多少？',
        en: 'The channel brings the same amount of water every day. The number of inhabitants grows from 50,000 to 100,000. How much is left for each?'
      },
      options: [{ de: 'ein Viertel', zh: '四分之一', en: 'a quarter' }, { de: 'die Hälfte', zh: '一半', en: 'half' }, { de: 'gleich viel', zh: '一样多', en: 'the same' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stadt', ew: 60, reset: true },
      text: { de: 'Vergleiche **20 000** mit **100 000** Einwohnern.', zh: '比较 **20 000** 和 **100 000** 名居民。', en: 'Compare **20,000** with **100,000** inhabitants.' },
      goal: s => s.seen.includes('s:20') && s.seen.includes('s:100'),
      done: {
        de: 'Fast 1900 Liter oder knapp 380 Liter. Beides ist mehr als die etwa 125 Liter, die heute in Deutschland jeder zu Hause verbraucht. Der Vergleich hinkt aber: Das Wasser lief Tag und Nacht, und das meiste floss durch Brunnen und Bäder.',
        zh: '将近 1900 升，或者不到 380 升。两者都超过今天德国每人在家约 125 升的用量。但这样比并不公平：那时的水日夜不停地流，大部分流过了喷泉和浴场。',
        en: 'Almost 1900 litres or just under 380 litres. Both are more than the roughly 125 litres that everyone in Germany uses at home today. But the comparison is not quite fair: the water ran day and night, and most of it flowed through fountains and baths.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tal', hk: 48 },
      text: {
        de: 'Wie misst man 25 cm auf einen Kilometer ohne Laser? Die Römer benutzten den **Chorobat**, einen etwa 6 m langen Tisch mit einer Wasserrinne obenauf. Wasser steht von selbst waagerecht.\n\nWie viele Menschen in Nîmes lebten, weiß niemand genau. Darum kannst du die Zahl hier verstellen.',
        zh: '没有激光，怎样在一千米上量出 25 cm？罗马人用一种叫 **chorobates** 的水准台：长约 6 m 的桌子，上面有一条水槽。水面自然是水平的。\n\n尼姆当时到底住了多少人，没人知道确切数字，所以这里可以让你自己调。',
        en: 'How do you measure 25 cm over a kilometre without a laser? The Romans used the **chorobates**, a table about 6 m long with a water groove on top. Water settles level by itself.\n\nNobody knows exactly how many people lived in Nîmes. That is why you can change the number here.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was treibt das Wasser in der Rinne an?', zh: '是什么推动水在渠道里流动？', en: 'What drives the water in the channel?' },
          options: [
            { de: 'Pumpen, die Sklaven drehen', zh: '奴隶转动的水泵', en: 'pumps turned by slaves' },
            { de: 'das Gefälle', zh: '坡度', en: 'the gradient' },
            { de: 'der Wind auf der Brücke', zh: '桥上的风', en: 'the wind on the bridge' }
          ],
          answer: 1,
          explain: { de: 'Es läuft einfach bergab.', zh: '它只是往低处流。', en: 'It simply runs downhill.' }
        },
        {
          q: {
            de: 'Eine Rinne sinkt 30 cm pro Kilometer. Wie viel sinkt sie auf 20 km?',
            zh: '一条渠道每千米下降 30 cm。20 km 下降多少？',
            en: 'A channel drops 30 cm per kilometre. How much does it drop over 20 km?'
          },
          options: [{ de: '0,6 m', zh: '0.6 m', en: '0.6 m' }, { de: '6 m', zh: '6 m', en: '6 m' }, { de: '60 m', zh: '60 m', en: '60 m' }],
          answer: 1,
          explain: { de: '20 · 30 cm = 600 cm', zh: '20 × 30 cm = 600 cm', en: '20 · 30 cm = 600 cm' }
        },
        {
          q: { de: 'Warum baute man keine steilere Rinne nach Nîmes?', zh: '去尼姆的渠道为什么不修得更陡？', en: 'Why was no steeper channel built to Nîmes?' },
          options: [
            {
              de: 'Weil das Wasser sonst unter der Höhe der Stadt angekommen wäre.',
              zh: '因为那样水到达时会低于城市。',
              en: 'Because the water would have arrived below the level of the town.'
            },
            { de: 'Weil steile Rinnen verboten waren.', zh: '因为禁止修陡的渠道。', en: 'Because steep channels were forbidden.' },
            { de: 'Weil Wasser in steilen Rinnen stehen bleibt.', zh: '因为水在陡的渠道里会停住。', en: 'Because water stands still in steep channels.' }
          ],
          answer: 0,
          explain: { de: 'Es gab nur 12,6 m Höhe zu verteilen.', zh: '总共只有 12.6 m 的高差可用。', en: 'There were only 12.6 m of height to share out.' }
        }
      ]
    }
  ]
});
