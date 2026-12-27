/* M-B03 · Gewichtskraft und Masse / 重力与质量 / Weight and mass */
Lab.lesson({
  id: 'M-B03',
  requires: ['sims/springs.js', { src: 'sims/springs3d.js', module: true }],
  sim: () => Sims.springs3d({ mode: 'meter', range: 5, body: 'masses', n: 0, place: 'earth' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'meter', range: 5, body: 'masses', n: 0, place: 'earth', records: [], locked: ['n', 'body', 'range', 'place', 'record'] },
      text: {
        de: 'Im Alltag sagt man „Der Apfel wiegt 150 g“. In der Physik unterscheidet man aber zwei Dinge:\n\n<ul><li>Die [[masse]] **m** gibt an, wie viel Stoff ein Körper hat. Einheit: Kilogramm (kg). Sie ist **überall gleich** – auf der Erde wie auf dem Mond.</li><li>Die [[gewichtskraft]] **F<sub>G</sub>** ist die Kraft, mit der ein Himmelskörper den Körper anzieht. Einheit: Newton (N). Man misst sie mit dem Federkraftmesser.</li></ul>',
        zh: '平时我们说“这个苹果重 150 g”。但在物理学里要区分两个量：\n\n<ul><li>[[masse]] **m** 表示物体含有多少物质，单位是千克（kg）。它**在哪里都一样**——在地球上和在月球上都一样。</li><li>[[gewichtskraft]] **F<sub>G</sub>** 是天体吸引这个物体的力，单位是牛顿（N），用弹簧测力计来测量。</li></ul>',
        en: 'In everyday life we say "the apple weighs 150 g". In physics, though, we distinguish two things:\n\n<ul><li>The [[masse]] **m** tells how much matter a body has. Unit: kilogram (kg). It is **the same everywhere** – on the Earth as on the Moon.</li><li>The [[gewichtskraft]] **F<sub>G</sub>** is the force with which a celestial body pulls on the body. Unit: newton (N). It is measured with a spring balance.</li></ul>'
      }
    },
    {
      type: 'task',
      sim: { records: [], locked: ['body', 'range', 'place'] },
      text: {
        de: 'Hänge 2, 4 und 6 Massestücke (100 g, 200 g, 300 g) an und trage jeweils die Gewichtskraft in die Tabelle ein. Achte auf die Zeile **F / m**.',
        zh: '分别挂上 2、4、6 个钩码（100 g、200 g、300 g），每次都把重力记进表格。注意 **F / m** 那一行。',
        en: 'Hang 2, 4 and 6 weights (100 g, 200 g, 300 g) and enter the weight each time in the table. Watch the row **F / m**.'
      },
      goal: s => [2, 4, 6].every(n => s.records.some(r => r.place === 'earth' && Math.abs(r.m - n * 0.05) < 1e-9)),
      done: {
        de: 'Doppelte Masse → doppelte Gewichtskraft. Und **F / m** ist immer gleich: **9,81 N/kg**. Diese Zahl heißt [[ortsfaktor]] **g**. Damit gilt:\n\n<span class="formula">F<sub>G</sub> = m · g</span>\n\nAuf der Erde ist g ≈ 9,81 N/kg, zum Überschlagen oft ≈ 10 N/kg.',
        zh: '质量变成两倍，重力也变成两倍。而 **F / m** 始终相同：**9.81 N/kg**。这个数叫做[[ortsfaktor]] **g**。于是：\n\n<span class="formula">F<sub>G</sub> = m · g</span>\n\n在地球上 g ≈ 9.81 N/kg，估算时常取 10 N/kg。',
        en: 'Double the mass → double the weight. And **F / m** is always the same: **9.81 N/kg**. This number is the [[ortsfaktor]] **g**. So:\n\n<span class="formula">F<sub>G</sub> = m · g</span>\n\nOn the Earth g ≈ 9.81 N/kg, often rounded to 10 N/kg for estimates.'
      }
    },
    {
      type: 'predict',
      sim: { n: 6, locked: ['n', 'body', 'range', 'place', 'record'] },
      text: {
        de: 'Wir bringen das ganze Experiment auf den **Mond**. Was zeigt der Kraftmesser für die 300 g?',
        zh: '我们把整个实验搬到**月球**上。挂 300 g 的钩码，测力计会显示多少？',
        en: 'We take the whole experiment to the **Moon**. What does the balance show for the 300 g?'
      },
      options: [
        { de: 'Viel weniger, etwa 0,5 N', zh: '小得多，大约 0.5 N', en: 'Much less, about 0.5 N' },
        { de: 'Genauso viel: 2,94 N', zh: '一样：2.94 N', en: 'Just the same: 2.94 N' },
        { de: '0 N – auf dem Mond ist man schwerelos', zh: '0 N——在月球上会失重', en: '0 N – you are weightless on the Moon' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { n: 6, locked: ['n', 'body', 'range'] },
      text: {
        de: 'Wähle bei „Ort“ den **Mond** und trage den Messwert ein.',
        zh: '在“地点”里选择**月球**，把读数记进表格。',
        en: 'Choose the **Moon** under "Place" and enter the reading.'
      },
      goal: s => s.records.some(r => r.place === 'moon'),
      done: {
        de: 'Nur **0,49 N** – etwa ein Sechstel. Der Mond zieht viel schwächer: g<sub>Mond</sub> = 1,62 N/kg. Die **Masse** ist aber immer noch 300 g – es ist ja derselbe Stoff.',
        zh: '只有 **0.49 N**——大约是地球上的六分之一。月球的引力弱得多：g<sub>月</sub> = 1.62 N/kg。但**质量**仍然是 300 g——毕竟还是那么多物质。',
        en: 'Only **0.49 N** – about one sixth. The Moon pulls much more weakly: g<sub>Moon</sub> = 1.62 N/kg. But the **mass** is still 300 g – it is the same matter, after all.'
      }
    },
    {
      type: 'task',
      sim: { n: 6, locked: ['n', 'body'] },
      text: {
        de: 'Miss die 300 g auch auf dem **Mars** und dem **Jupiter**. Tipp: Auf dem Jupiter brauchst du einen größeren Messbereich.',
        zh: '再到**火星**和**木星**上测一测这 300 g。提示：在木星上需要更大的量程。',
        en: 'Also measure the 300 g on **Mars** and on **Jupiter**. Tip: on Jupiter you need a larger range.'
      },
      goal: s => s.records.some(r => r.place === 'mars') && s.records.some(r => r.place === 'jupiter'),
      done: {
        de: 'Mars: **1,11 N** (g = 3,71 N/kg). Jupiter: **7,44 N** (g = 24,79 N/kg) – dort wäre deine Gewichtskraft zweieinhalbmal so groß wie auf der Erde! In der Zeile F / m steht jeweils der Ortsfaktor dieses Himmelskörpers.',
        zh: '火星：**1.11 N**（g = 3.71 N/kg）。木星：**7.44 N**（g = 24.79 N/kg）——在那里你受到的重力是在地球上的两倍半！F / m 那一行显示的就是各个天体的 g 值。',
        en: 'Mars: **1.11 N** (g = 3.71 N/kg). Jupiter: **7.44 N** (g = 24.79 N/kg) – there your weight would be two and a half times as large as on the Earth! The row F / m shows the g of each body.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<table class="meter-table"><tr><th></th><th>Masse m</th><th>Gewichtskraft F<sub>G</sub></th></tr><tr><td>Einheit</td><td>kg</td><td>N</td></tr><tr><td>hängt vom Ort ab?</td><td>nein</td><td>ja</td></tr><tr><td>Messgerät</td><td>[[balkenwaage]]</td><td>Federkraftmesser</td></tr></table>\n\n<span class="formula">F<sub>G</sub> = m · g</span>\n\nEine Balkenwaage vergleicht zwei Massen. Auf dem Mond werden **beide** Seiten gleich schwächer angezogen – sie zeigt dort also dasselbe wie auf der Erde. Deshalb misst sie die Masse.',
        zh: '**小结**\n\n<table class="meter-table"><tr><th></th><th>质量 m</th><th>重力 F<sub>G</sub></th></tr><tr><td>单位</td><td>kg</td><td>N</td></tr><tr><td>与地点有关吗？</td><td>无关</td><td>有关</td></tr><tr><td>测量工具</td><td>[[balkenwaage]]</td><td>弹簧测力计</td></tr></table>\n\n<span class="formula">F<sub>G</sub> = m · g</span>\n\n天平比较的是两边的质量。在月球上，**两边**受到的引力同样变小——所以天平在月球上的结果和在地球上一样。因此天平测的是质量。',
        en: '**Summary**\n\n<table class="meter-table"><tr><th></th><th>Mass m</th><th>Weight F<sub>G</sub></th></tr><tr><td>Unit</td><td>kg</td><td>N</td></tr><tr><td>depends on the place?</td><td>no</td><td>yes</td></tr><tr><td>Instrument</td><td>[[balkenwaage]]</td><td>spring balance</td></tr></table>\n\n<span class="formula">F<sub>G</sub> = m · g</span>\n\nA beam balance compares two masses. On the Moon **both** sides are pulled equally more weakly – so it shows the same there as on the Earth. That is why it measures mass.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Astronaut hat auf der Erde die Masse 80 kg. Welche Masse hat er auf dem Mond?', zh: '一名宇航员在地球上的质量是 80 kg。他在月球上的质量是多少？', en: 'An astronaut has a mass of 80 kg on the Earth. What is his mass on the Moon?' },
          options: [{ de: '80 kg', zh: '80 kg', en: '80 kg' }, { de: 'etwa 13 kg', zh: '大约 13 kg', en: 'about 13 kg' }, { de: '0 kg', zh: '0 kg', en: '0 kg' }],
          answer: 0,
          explain: { de: 'Die Masse gibt an, wie viel Stoff ein Körper hat – sie ist überall gleich. Auf dem Mond ist nur die Gewichtskraft kleiner (etwa ein Sechstel).', zh: '质量表示物体所含物质的多少——在哪里都一样。在月球上只是重力变小了（约为六分之一）。', en: 'Mass tells how much matter a body has – it is the same everywhere. On the Moon only the weight is smaller (about a sixth).' }
        },
        {
          q: { de: 'Wie groß ist die Gewichtskraft eines 2-kg-Körpers auf der Erde?', zh: '一个 2 kg 的物体在地球上受到的重力是多少？', en: 'What is the weight of a 2 kg body on the Earth?' },
          options: [{ de: 'etwa 19,6 N', zh: '约 19.6 N', en: 'about 19.6 N' }, { de: '2 N', zh: '2 N', en: '2 N' }, { de: '2 kg', zh: '2 kg', en: '2 kg' }],
          answer: 0,
          explain: { de: 'F<sub>G</sub> = 2 kg · 9,81 N/kg ≈ 19,6 N.', zh: 'F<sub>G</sub> = 2 kg × 9.81 N/kg ≈ 19.6 N。', en: 'F<sub>G</sub> = 2 kg · 9.81 N/kg ≈ 19.6 N.' }
        },
        {
          q: { de: 'Warum zeigt eine Balkenwaage auf dem Mond dasselbe wie auf der Erde?', zh: '为什么天平在月球上的结果和在地球上一样？', en: 'Why does a beam balance show the same on the Moon as on the Earth?' },
          options: [{ de: 'Beide Seiten werden gleich stark schwächer angezogen.', zh: '两边受到的引力同样地变小了。', en: 'Both sides are pulled equally more weakly.' }, { de: 'Auf dem Mond gibt es keine Schwerkraft.', zh: '月球上没有引力。', en: 'There is no gravity on the Moon.' }, { de: 'Die Waage ist zu ungenau.', zh: '天平不够精确。', en: 'The balance is not precise enough.' }],
          answer: 0,
          explain: { de: 'Eine Balkenwaage vergleicht zwei Massen. Auf dem Mond werden Körper und Wägestücke gleichermaßen schwächer angezogen – das Gleichgewicht bleibt. Ein Federkraftmesser würde dagegen weniger anzeigen.', zh: '天平比较的是两个质量。在月球上，物体和砝码受到的引力同样地减小——平衡不变。而弹簧测力计的示数会变小。', en: 'A beam balance compares two masses. On the Moon the object and the weights are both attracted less strongly by the same factor – the balance stays. A spring balance, however, would show less.' }
        },
        {
          q: { de: 'Du weißt nicht, wo du bist. Ein Federkraftmesser zeigt für 1 kg etwa 3,7 N. Welcher Ort passt dazu?', zh: '你不知道自己在哪个天体上。1 kg 的物体在弹簧测力计上显示约 3.7 N。下面哪个地点符合？', en: 'You do not know where you are. A spring balance shows about 3.7 N for 1 kg. Which place fits?' },
          options: [{ de: 'Auf dem Mars', zh: '火星', en: 'On Mars' }, { de: 'Auf dem Jupiter', zh: '木星', en: 'On Jupiter' }, { de: 'Auf dem Mond', zh: '月球', en: 'On the Moon' }],
          answer: 0,
          explain: { de: 'F / m ist der Ortsfaktor g. 3,7 N/kg passt zum Mars (3,71 N/kg). Auf dem Mond wären es 1,6 N/kg, auf dem Jupiter etwa 24,8 N/kg.', zh: 'F / m 就是当地的 g 值。3.7 N/kg 与火星（3.71 N/kg）相符。月球上是 1.6 N/kg，木星上约为 24.8 N/kg。', en: 'F / m is the local value of g. 3.7 N/kg matches Mars (3.71 N/kg). On the Moon it would be 1.6 N/kg, on Jupiter about 24.8 N/kg.' }
        }
      ]
    }
  ]
});
