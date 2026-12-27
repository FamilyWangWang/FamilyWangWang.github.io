/* M-C03 · Der freie Fall / 自由落体 / Free fall */
Lab.lesson({
  id: 'M-C03',
  requires: ['sims/fall.js', { src: 'sims/fall3d.js', module: true }],
  sim: () => Sims.fall3d({ mode: 'gate', ball: 'steel', h: 100 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gate', ball: 'steel', h: 100, air: true, slow: false, records: [], locked: ['mode', 'ball', 'h', 'air', 'slow', 'start', 'record'] },
      text: {
        de: 'Fällt ein schwerer Körper schneller als ein leichter? Der griechische Gelehrte Aristoteles meinte: ja. Rund 2000 Jahre später hat Galileo Galilei das mit Experimenten überprüft.\n\nIm Fallgerät hält ein Elektromagnet eine Kugel (Durchmesser d = 4 cm). Schaltest du den Magneten aus, fällt die Kugel, und der Zeitmesser startet. Eine Lichtschranke im Abstand **h** darunter stoppt ihn. Sie misst auch, wie lange die Kugel den Lichtstrahl unterbricht (Δt).\n\nMit „Zeitlupe“ kannst du den Fall langsamer ansehen – der Zeitmesser zeigt trotzdem die echte Zeit.',
        zh: '重的物体比轻的物体下落得快吗？古希腊学者亚里士多德认为：是的。大约 2000 年后，伽利略用实验检验了这个说法。\n\n在落体装置中，电磁铁吸住一个小球（直径 d = 4 cm）。断开电磁铁，小球下落，同时计时器开始计时。下方距离 **h** 处的光电门让计时器停止。光电门还测量小球挡住光线的时间（Δt）。\n\n打开“慢动作”可以放慢观察下落过程——计时器显示的仍然是真实时间。',
        en: 'Does a heavy body fall faster than a light one? The Greek scholar Aristotle thought so. About 2000 years later Galileo Galilei tested it with experiments.\n\nIn the drop apparatus an electromagnet holds a ball (diameter d = 4 cm). When you switch the magnet off, the ball falls and the timer starts. A light gate a distance **h** below stops it. It also measures how long the ball interrupts the light beam (Δt).\n\nWith "slow motion" you can watch the fall more slowly – the timer still shows the real time.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['mode', 'ball', 'h', 'air', 'slow', 'start', 'record'] },
      text: {
        de: 'Eine Stahlkugel (260 g) und eine gleich große Holzkugel (20 g) fallen jeweils 100 cm tief. Welche braucht weniger Zeit?',
        zh: '一个钢球（260 g）和一个同样大的木球（20 g）分别下落 100 cm。哪个用的时间更短？',
        en: 'A steel ball (260 g) and a wooden ball of the same size (20 g) each fall 100 cm. Which one needs less time?'
      },
      options: [
        { de: 'Beide brauchen (fast) gleich lang.', zh: '两个（几乎）一样长。', en: 'Both need (almost) the same time.' },
        { de: 'Die Stahlkugel – sie ist 13-mal schwerer.', zh: '钢球——它重 13 倍。', en: 'The steel ball – it is 13 times heavier.' },
        { de: 'Die Holzkugel – sie ist leichter.', zh: '木球——它更轻。', en: 'The wooden ball – it is lighter.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'h', 'air'] },
      text: {
        de: 'Lass **beide Kugeln** aus h = 100 cm fallen und trage beide Messungen ein. (Klick auf die Kugel im 3D-Bild oder Knopf „Magnet aus“.)',
        zh: '让**两个小球**都从 h = 100 cm 处落下，并把两次测量都记录下来。（在 3D 画面里点击小球，或按“断开电磁铁”按钮。）',
        en: 'Drop **both balls** from h = 100 cm and record both measurements. (Click the ball in the 3D view or the button "Magnet off".)'
      },
      goal: s => ['steel', 'wood'].every(b => s.records.some(r => r.ball === b && r.h === 100)),
      done: {
        de: 'Beide Kugeln brauchen **0,4515 s**. Die Masse spielt keine Rolle: Ohne störenden Luftwiderstand fallen alle Körper gleich schnell. (Bei sehr leichten Körpern wie der Holzkugel bremst die Luft auf 1 m nur ganz wenig – das vernachlässigen wir hier.)',
        zh: '两个小球都用了 **0.4515 s**。质量对下落没有影响：如果没有空气阻力的干扰，所有物体下落得一样快。（对于木球这样较轻的物体，下落 1 m 时空气阻力的影响非常小——这里我们忽略它。）',
        en: 'Both balls need **0.4515 s**. The mass does not matter: without disturbing air resistance all bodies fall equally fast. (For light bodies like the wooden ball the air slows it down only very little over 1 m – we neglect that here.)'
      }
    },
    {
      type: 'predict',
      sim: { ball: 'steel', h: 80, locked: ['mode', 'ball', 'h', 'air', 'slow', 'start', 'record'] },
      text: {
        de: 'Für 20 cm braucht die Kugel 0,2019 s. Wie lange braucht sie für 80 cm – also den **vierfachen** Weg?',
        zh: '小球下落 20 cm 用时 0.2019 s。下落 80 cm——也就是**四倍**的距离——需要多长时间？',
        en: 'The ball needs 0.2019 s for 20 cm. How long does it need for 80 cm – four times the distance?'
      },
      options: [
        { de: 'Etwa doppelt so lange (0,40 s)', zh: '大约两倍长（0.40 s）', en: 'About twice as long (0.40 s)' },
        { de: 'Viermal so lange (0,81 s)', zh: '四倍长（0.81 s）', en: 'Four times as long (0.81 s)' },
        { de: 'Genauso lange (0,20 s)', zh: '一样长（0.20 s）', en: 'Just as long (0.20 s)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'air'] },
      text: {
        de: 'Miss mit der Stahlkugel für **h = 20 cm, 40 cm und 80 cm** und trage alles ein. Die Lichtschranke kannst du mit dem Regler oder im 3D-Bild verschieben. Schau dir die Zeile **2h / t²** an.',
        zh: '用钢球分别测量 **h = 20 cm、40 cm 和 80 cm**，把数据都记录下来。光电门可以用滑块移动，也可以在 3D 画面里拖动。看看表格中 **2h / t²** 这一行。',
        en: 'With the steel ball, measure for **h = 20 cm, 40 cm and 80 cm** and record everything. You can move the gate with the slider or in the 3D view. Look at the row **2h / t²**.'
      },
      goal: s => [20, 40, 80].every(h => s.records.some(r => r.ball === 'steel' && r.h === h)),
      done: {
        de: 'Vierfache Fallhöhe – doppelte Fallzeit. Und in jeder Spalte ist **2h / t² ≈ 9,81 m/s²**. Der freie Fall ist also eine gleichmäßig beschleunigte Bewegung mit h = ½ · a · t² – und die Beschleunigung ist immer gleich groß.',
        zh: '下落高度变成四倍，下落时间变成两倍。而且每一列都有 **2h / t² ≈ 9.81 m/s²**。可见自由落体是一种匀加速运动，h = ½ · a · t²——而且加速度总是一样大。',
        en: 'Four times the height – twice the time. And in every column **2h / t² ≈ 9.81 m/s²**. So free fall is a uniformly accelerated motion with h = ½ · a · t² – and the acceleration is always the same.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'air'] },
      text: {
        de: 'Ein Körper, der nur unter dem Einfluss der Gewichtskraft fällt, führt einen [[freier_fall|freien Fall]] aus. Seine Beschleunigung ist die [[fallbeschleunigung]]:\n\n<span class="formula">g = 9,81 m/s²</span>\n\nDas ist dieselbe Zahl wie der [[ortsfaktor]] 9,81 N/kg – kein Zufall: 1 N/kg ist dasselbe wie 1 m/s².\n\nAus der Ruhe gilt:\n\n<span class="formula">h = ½ · g · t²    und    v = g · t</span>\n\nDie Zeile v = d / Δt bestätigt das: Nach 80 cm (t ≈ 0,40 s) ist die Kugel 4,0 m/s schnell, das sind 14 km/h.',
        zh: '只在重力作用下下落的物体，做的是[[freier_fall]]。它的加速度就是[[fallbeschleunigung]]：\n\n<span class="formula">g = 9.81 m/s²</span>\n\n这和[[ortsfaktor]] 9.81 N/kg 是同一个数——这不是巧合：1 N/kg 和 1 m/s² 是一回事。\n\n从静止开始下落时：\n\n<span class="formula">h = ½ · g · t²    和    v = g · t</span>\n\n表格中 v = d / Δt 这一行也证实了这一点：下落 80 cm 后（t ≈ 0.40 s），小球的速度是 4.0 m/s，也就是 14 km/h。',
        en: 'A body that falls only under the influence of its weight is in [[freier_fall]]. Its acceleration is the [[fallbeschleunigung]]:\n\n<span class="formula">g = 9.81 m/s²</span>\n\nThis is the same number as the [[ortsfaktor]] 9.81 N/kg – no coincidence: 1 N/kg is the same as 1 m/s².\n\nFrom rest:\n\n<span class="formula">h = ½ · g · t²    and    v = g · t</span>\n\nThe row v = d / Δt confirms this: after 80 cm (t ≈ 0.40 s) the ball moves at 4.0 m/s, i.e. 14 km/h.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'tube', air: true, slow: true, locked: ['mode', 'ball', 'h', 'air', 'slow', 'start', 'record'] },
      text: {
        de: 'Warum fällt dann ein Blatt Papier oder eine Feder so langsam? In einem 1 m langen Glasrohr liegen eine Münze und eine Feder. Das Rohr wird umgedreht. Was passiert, solange **Luft** im Rohr ist?',
        zh: '那么，为什么一张纸或一根羽毛下落得那么慢呢？在一根 1 m 长的玻璃管里放着一枚硬币和一根羽毛。把管子倒过来。管内**有空气**时会怎样？',
        en: 'Why then does a sheet of paper or a feather fall so slowly? A coin and a feather lie in a 1 m long glass tube. The tube is turned over. What happens while there is **air** in the tube?'
      },
      options: [
        { de: 'Die Münze ist viel früher unten.', zh: '硬币先到达底部，早得多。', en: 'The coin reaches the bottom much earlier.' },
        { de: 'Beide sind gleichzeitig unten.', zh: '两者同时到达底部。', en: 'Both reach the bottom at the same time.' },
        { de: 'Die Feder ist früher unten.', zh: '羽毛先到达底部。', en: 'The feather reaches the bottom first.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'ball', 'h', 'air', 'record'] },
      text: {
        de: 'Lass Münze und Feder fallen (Knopf oder Klick auf das Rohr).',
        zh: '让硬币和羽毛下落（按按钮，或者点击管子）。',
        en: 'Let the coin and the feather fall (button or click the tube).'
      },
      goal: s => s.mode === 'tube' && s.air && s.res && s.res.phase === 'done',
      done: {
        de: 'Die Münze ist nach 0,46 s unten, die Feder erst nach etwa 2 s. Die Luft bremst die Feder stark: Der [[luftwiderstand]] ist bei ihr fast so groß wie ihre kleine Gewichtskraft.',
        zh: '硬币 0.46 s 就到了底部，羽毛却要大约 2 s。空气强烈地阻碍了羽毛：羽毛受到的[[luftwiderstand]]几乎和它很小的重力一样大。',
        en: 'The coin is at the bottom after 0.46 s, the feather only after about 2 s. The air slows the feather down strongly: its [[luftwiderstand]] is almost as large as its small weight.'
      }
    },
    {
      type: 'predict',
      sim: { air: false, locked: ['mode', 'ball', 'h', 'air', 'slow', 'start', 'record'] },
      text: {
        de: 'Jetzt wird die Luft mit der Pumpe aus dem Rohr gepumpt (Vakuum). Was erwartest du?',
        zh: '现在用抽气机把管内的空气抽出（真空）。你预计会怎样？',
        en: 'Now the air is pumped out of the tube (vacuum). What do you expect?'
      },
      options: [
        { de: 'Münze und Feder fallen gleich schnell.', zh: '硬币和羽毛下落得一样快。', en: 'Coin and feather fall equally fast.' },
        { de: 'Die Münze ist immer noch viel früher unten.', zh: '硬币仍然早得多到达底部。', en: 'The coin still arrives much earlier.' },
        { de: 'Ohne Luft fallen beide gar nicht.', zh: '没有空气，两者都不会下落。', en: 'Without air neither falls at all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'ball', 'h', 'air', 'record'] },
      text: {
        de: 'Lass Münze und Feder im Vakuum fallen.',
        zh: '让硬币和羽毛在真空中下落。',
        en: 'Let the coin and the feather fall in the vacuum.'
      },
      goal: s => s.mode === 'tube' && !s.air && s.res && s.res.phase === 'done',
      done: {
        de: 'Beide kommen nach **0,45 s** gleichzeitig unten an. Ohne Luft fallen Feder und Münze gleich schnell – genau wie Galilei behauptet hat. 1971 hat der Astronaut David Scott das auf dem Mond mit einem Hammer und einer Feder vorgeführt.',
        zh: '两者都在 **0.45 s** 后同时到达底部。没有空气时，羽毛和硬币下落得一样快——正如伽利略所说。1971 年，宇航员大卫·斯科特在月球上用一把锤子和一根羽毛演示了这个现象。',
        en: 'Both arrive together after **0.45 s**. Without air, feather and coin fall equally fast – just as Galileo claimed. In 1971 the astronaut David Scott showed this on the Moon with a hammer and a feather.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Im [[freier_fall|freien Fall]] (ohne Luftwiderstand) fallen alle Körper gleich schnell – unabhängig von ihrer Masse.</li><li>Der freie Fall ist gleichmäßig beschleunigt mit der [[fallbeschleunigung|Fallbeschleunigung]] **g = 9,81 m/s²**.</li><li>**h = ½ · g · t²** und **v = g · t**.</li><li>Der [[luftwiderstand]] bremst vor allem leichte Körper mit großer Fläche (Feder, Papier, Fallschirm).</li></ul>',
        zh: '**小结**\n\n<ul><li>做[[freier_fall]]时（没有空气阻力），所有物体下落得一样快——与质量无关。</li><li>自由落体是匀加速运动，加速度为[[fallbeschleunigung|重力加速度]] **g = 9.81 m/s²**。</li><li>**h = ½ · g · t²**，**v = g · t**。</li><li>[[luftwiderstand]]主要阻碍那些很轻而面积又大的物体（羽毛、纸、降落伞）。</li></ul>',
        en: '**Summary**\n\n<ul><li>In [[freier_fall]] (without air resistance) all bodies fall equally fast – whatever their mass.</li><li>Free fall is uniformly accelerated with the [[fallbeschleunigung|acceleration due to gravity]] **g = 9.81 m/s²**.</li><li>**h = ½ · g · t²** and **v = g · t**.</li><li>[[luftwiderstand]] slows down mainly light bodies with a large area (feather, paper, parachute).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Stein fällt 2 s lang in einen Brunnen. Wie tief ist der Brunnen (ohne Luftwiderstand)?', zh: '一块石头落入井中，下落了 2 s。（不计空气阻力）井有多深？', en: 'A stone falls into a well for 2 s. How deep is the well (without air resistance)?' },
          options: [{ de: 'etwa 19,6 m', zh: '约 19.6 m', en: 'about 19.6 m' }, { de: 'etwa 9,8 m', zh: '约 9.8 m', en: 'about 9.8 m' }, { de: 'etwa 39,2 m', zh: '约 39.2 m', en: 'about 39.2 m' }],
          answer: 0,
          explain: { de: 's = ½ · g · t² = ½ · 9,81 m/s² · (2 s)² ≈ 19,6 m.', zh: 's = ½ · g · t² = ½ × 9.81 m/s² × (2 s)² ≈ 19.6 m。', en: 's = ½ · g · t² = ½ × 9.81 m/s² × (2 s)² ≈ 19.6 m.' }
        },
        {
          q: { de: 'Wie schnell ist ein frei fallender Körper nach 3 s?', zh: '自由下落的物体 3 s 后的速度是多少？', en: 'How fast is a freely falling body after 3 s?' },
          options: [{ de: 'etwa 29,4 m/s', zh: '约 29.4 m/s', en: 'about 29.4 m/s' }, { de: 'etwa 9,81 m/s', zh: '约 9.81 m/s', en: 'about 9.81 m/s' }, { de: 'etwa 44,1 m/s', zh: '约 44.1 m/s', en: 'about 44.1 m/s' }],
          answer: 0,
          explain: { de: 'v = g · t = 9,81 m/s² · 3 s ≈ 29,4 m/s – pro Sekunde kommen etwa 9,81 m/s dazu.', zh: 'v = g · t = 9.81 m/s² × 3 s ≈ 29.4 m/s——每秒速度增加约 9.81 m/s。', en: 'v = g · t = 9.81 m/s² × 3 s ≈ 29.4 m/s – every second adds about 9.81 m/s.' }
        },
        {
          q: { de: 'Ein glattes Blatt Papier und ein zusammengeknülltes gleiches Blatt fallen. Welches ist zuerst unten – und warum?', zh: '一张平整的纸和一张同样的、揉成团的纸同时下落。哪个先落地？为什么？', en: 'A flat sheet of paper and an identical crumpled sheet fall. Which one lands first – and why?' },
          options: [{ de: 'Das geknüllte – es hat weniger Luftwiderstand.', zh: '纸团——它受到的空气阻力更小。', en: 'The crumpled one – it has less air resistance.' }, { de: 'Das glatte – es ist schwerer.', zh: '平整的纸——它更重。', en: 'The flat one – it is heavier.' }, { de: 'Beide gleichzeitig – sie sind gleich schwer.', zh: '同时落地——它们一样重。', en: 'Both together – they weigh the same.' }],
          answer: 0,
          explain: { de: 'Beide Blätter sind gleich schwer. Das glatte Blatt bietet der Luft aber eine große Fläche und wird stark gebremst; das geknüllte hat viel weniger Luftwiderstand und fällt fast frei.', zh: '两张纸一样重。但平展的纸迎风面积大，受到很大的阻力；揉成团的纸空气阻力小得多，几乎是自由下落。', en: 'Both sheets weigh the same. But the flat sheet presents a large area to the air and is strongly slowed; the crumpled one has much less air resistance and falls almost freely.' }
        },
        {
          q: { de: 'Auf dem Mond gibt es keine Luft. Ein Astronaut lässt einen Hammer und eine Feder gleichzeitig los. Was passiert?', zh: '月球上没有空气。宇航员同时松开一把锤子和一根羽毛。会怎样？', en: 'There is no air on the Moon. An astronaut drops a hammer and a feather at the same time. What happens?' },
          options: [{ de: 'Beide kommen gleichzeitig auf dem Boden an.', zh: '两者同时落到地面。', en: 'Both reach the ground at the same time.' }, { de: 'Der Hammer ist zuerst unten.', zh: '锤子先落地。', en: 'The hammer lands first.' }, { de: 'Die Feder schwebt davon.', zh: '羽毛飘走了。', en: 'The feather floats away.' }],
          answer: 0,
          explain: { de: 'Ohne Luftwiderstand fallen alle Körper gleich schnell, unabhängig von ihrer Masse. Das hat der Astronaut David Scott 1971 auf dem Mond genau so vorgeführt. Die Feder fällt auch – der Mond zieht sie an.', zh: '没有空气阻力时，所有物体下落得一样快，与质量无关。宇航员大卫·斯科特 1971 年在月球上正是这样演示的。羽毛也会下落——月球吸引它。', en: 'Without air resistance all bodies fall equally fast, whatever their mass. Astronaut David Scott demonstrated exactly this on the Moon in 1971. The feather falls too – the Moon attracts it.' }
        }
      ]
    }
  ]
});
