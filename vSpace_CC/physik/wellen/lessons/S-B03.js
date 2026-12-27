/* S-B03 · Schallausbreitung und Schallgeschwindigkeit / 声的传播与声速 / How sound travels and its speed */
Lab.lesson({
  id: 'S-B03',
  requires: ['sims/echo.js', { src: 'sims/echo3d.js', module: true }],
  sim: () => Sims.echo3d({ mode: 'speed', d: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'speed', d: 1, temp: 20, records: [], cols: ['d', 'temp', 'dt', 'v'], locked: ['mode', 'd', 'temp', 'fire', 'record'] },
      text: {
        de: '[[schall]] braucht einen [[schallmedium]] – Luft, Wasser oder einen festen Körper. Die schwingende Quelle stößt die Luftteilchen an, diese stoßen ihre Nachbarn an, und so wandert die Störung weiter. Im luftleeren Raum gibt es keinen Schall: Eine klingelnde Glocke unter einer Glasglocke wird unhörbar, wenn man die Luft abpumpt.\n\nWie schnell ist der Schall? Ein Knall startet am Mikrofon 1 eine elektronische Uhr, am Mikrofon 2 stoppt sie wieder. Sie misst die [[laufzeit]] Δt auf 0,01 ms genau.',
        zh: '[[schall]]需要[[schallmedium]]——空气、水或固体。振动的声源推动空气粒子，这些粒子又推动相邻的粒子，振动就这样传播出去。真空中没有声音：把正在响的电铃放在玻璃罩里，抽走空气后就听不到铃声了。\n\n声音传播得有多快？一声短促的声响到达话筒 1 时，电子计时器开始计时；到达话筒 2 时停止计时。它测出[[laufzeit]] Δt，精确到 0.01 ms。',
        en: '[[schall]] needs something to travel through, a [[schallmedium]]: air, water or a solid. The vibrating source pushes the air particles, they push their neighbours, and so the disturbance travels on. In a vacuum there is no sound: a ringing bell under a glass dome becomes silent when the air is pumped out.\n\nHow fast is sound? A bang starts an electronic timer at microphone 1 and stops it at microphone 2. It measures the [[laufzeit]] Δt to 0.01 ms.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'temp'] },
      text: {
        de: 'Miss die Laufzeit bei **d = 1 m, 2 m und 3 m** (Mikrofon 2 im 3D-Bild verschieben oder Schieberegler; dann Signal senden) und trage jedes Mal ein.',
        zh: '分别在 **d = 1 m、2 m 和 3 m** 时测量传播时间（在 3D 画面中移动话筒 2 或使用滑块，然后发出信号），每次都记录数据。',
        en: 'Measure the travel time at **d = 1 m, 2 m and 3 m** (move microphone 2 in the 3D view or use the slider, then send a signal) and record each time.'
      },
      goal: s => [1, 2, 3].every(d => s.records.some(r => r.mode === 'speed' && r.d === d && r.temp === 20)),
      done: {
        de: '1 m: **2,91 ms**, 2 m: **5,82 ms**, 3 m: **8,73 ms**. Doppelter Weg – doppelte Zeit. Der Schall bewegt sich **gleichförmig**; v = d / Δt ergibt jedes Mal etwa **344 m/s** (genau 343,5 m/s bei 20 °C).',
        zh: '1 m：**2.91 ms**，2 m：**5.82 ms**，3 m：**8.73 ms**。路程加倍，时间也加倍。声音做**匀速**传播；每次算出 v = d / Δt 都约为 **344 m/s**（20 °C 时准确值是 343.5 m/s）。',
        en: '1 m: **2.91 ms**, 2 m: **5.82 ms**, 3 m: **8.73 ms**. Twice the distance – twice the time. Sound moves at a **constant speed**; v = d / Δt gives about **344 m/s** each time (exactly 343.5 m/s at 20 °C).'
      }
    },
    {
      type: 'predict',
      sim: { d: 2, locked: ['mode', 'd', 'temp', 'fire', 'record'] },
      text: {
        de: 'Ändert sich die [[schallgeschwindigkeit]], wenn die Luft kälter oder wärmer ist?',
        zh: '空气变冷或变热时，[[schallgeschwindigkeit]]会改变吗？',
        en: 'Does the [[schallgeschwindigkeit]] change when the air is colder or warmer?'
      },
      options: [
        { de: 'Ja: In warmer Luft ist der Schall etwas schneller.', zh: '会：在热空气中声音稍快一些。', en: 'Yes: in warm air sound is a little faster.' },
        { de: 'Ja: In kalter Luft ist der Schall schneller.', zh: '会：在冷空气中声音更快。', en: 'Yes: in cold air sound is faster.' },
        { de: 'Nein, Schall ist immer gleich schnell.', zh: '不会，声速总是一样的。', en: 'No, sound always has the same speed.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'd'] },
      text: {
        de: 'Miss bei d = 2 m auch bei **0 °C** und bei **40 °C** und trage beide Werte ein.',
        zh: '在 d = 2 m 时，也分别在 **0 °C** 和 **40 °C** 下测量，并记录两个数值。',
        en: 'At d = 2 m also measure at **0 °C** and at **40 °C** and record both values.'
      },
      goal: s => [0, 40].every(t => s.records.some(r => r.mode === 'speed' && r.d === 2 && r.temp === t)),
      done: {
        de: '0 °C: 6,03 ms → **332 m/s**; 40 °C: 5,63 ms → **355 m/s**. Pro Grad Celsius wird der Schall in Luft um etwa 0,6 m/s schneller, denn in warmer Luft bewegen sich die Teilchen schneller.',
        zh: '0 °C：6.03 ms → **332 m/s**；40 °C：5.63 ms → **355 m/s**。气温每升高 1 °C，空气中的声速大约增加 0.6 m/s，因为热空气中粒子运动得更快。',
        en: '0 °C: 6.03 ms → **332 m/s**; 40 °C: 5.63 ms → **355 m/s**. For each degree Celsius sound in air gets about 0.6 m/s faster, because the particles in warm air move faster.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: 'In Wasser und vielen festen Stoffen ist der Schall viel schneller:\n\n<table class="meter-table"><tr><th>Stoff</th><th>v</th></tr><tr><td>Luft (20 °C)</td><td>343 m/s</td></tr><tr><td>Wasser</td><td>1480 m/s</td></tr><tr><td>Holz</td><td>≈ 4000 m/s</td></tr><tr><td>Stahl</td><td>≈ 5000 m/s</td></tr></table>\n\n**Gewitter:** Das Licht des Blitzes ist praktisch sofort da, der Donner braucht für 1 km etwa 3 s. Zählst du die Sekunden zwischen Blitz und Donner und teilst durch 3, weißt du, wie viele Kilometer das Gewitter entfernt ist.',
        zh: '在水和许多固体中，声音传播得快得多：\n\n<table class="meter-table"><tr><th>物质</th><th>v</th></tr><tr><td>空气（20 °C）</td><td>343 m/s</td></tr><tr><td>水</td><td>1480 m/s</td></tr><tr><td>木头</td><td>约 4000 m/s</td></tr><tr><td>钢</td><td>约 5000 m/s</td></tr></table>\n\n**雷雨：**闪电的光几乎瞬间就到，雷声传播 1 km 大约需要 3 s。数一数闪电和雷声之间隔了几秒，再除以 3，就知道雷雨离你有几千米。',
        en: 'In water and many solids sound is much faster:\n\n<table class="meter-table"><tr><th>Substance</th><th>v</th></tr><tr><td>air (20 °C)</td><td>343 m/s</td></tr><tr><td>water</td><td>1480 m/s</td></tr><tr><td>wood</td><td>≈ 4000 m/s</td></tr><tr><td>steel</td><td>≈ 5000 m/s</td></tr></table>\n\n**Thunderstorms:** the light of the lightning arrives practically at once; the thunder needs about 3 s per km. Count the seconds between lightning and thunder and divide by 3 – that is how many kilometres away the storm is.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[schall]] breitet sich nur in einem Stoff aus (Luft, Wasser, Festkörper), nicht im Vakuum.</li><li>Er bewegt sich mit konstanter [[schallgeschwindigkeit]]: v = s / t.</li><li>In Luft bei 20 °C: 343 m/s ≈ 1 km in 3 s; in warmer Luft etwas schneller.</li><li>In Wasser und festen Stoffen ist der Schall viel schneller.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[schall]]只能在物质（空气、水、固体）中传播，不能在真空中传播。</li><li>声音以恒定的[[schallgeschwindigkeit]]传播：v = s / t。</li><li>20 °C 的空气中：343 m/s，大约 3 s 传播 1 km；空气越热，声速稍大。</li><li>声音在水和固体中传播得快得多。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[schall]] only travels through a substance (air, water, solids), not through a vacuum.</li><li>It moves at a constant [[schallgeschwindigkeit]]: v = s / t.</li><li>In air at 20 °C: 343 m/s ≈ 1 km in 3 s; a little faster in warm air.</li><li>In water and solids sound is much faster.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Zwischen Blitz und Donner vergehen 9 s. Wie weit ist das Gewitter entfernt?', zh: '闪电和雷声之间相隔 9 s。雷雨离这里有多远？', en: '9 s pass between lightning and thunder. How far away is the storm?' },
          options: [{ de: 'etwa 3 km', zh: '大约 3 km', en: 'about 3 km' }, { de: 'etwa 9 km', zh: '大约 9 km', en: 'about 9 km' }, { de: 'etwa 300 m', zh: '大约 300 m', en: 'about 300 m' }],
          answer: 0,
          explain: { de: 'Das Licht kommt praktisch sofort an, der Schall legt etwa 1 km in 3 s zurück: 9 s · 343 m/s ≈ 3 km.', zh: '光几乎是瞬间到达的，声音大约每 3 s 传 1 km：9 s × 343 m/s ≈ 3 km。', en: 'The light arrives practically at once; sound travels about 1 km in 3 s: 9 s × 343 m/s ≈ 3 km.' }
        },
        {
          q: { de: 'Warum hört man auf dem Mond keinen Knall?', zh: '为什么在月球上听不到爆炸声？', en: 'Why can\'t you hear a bang on the Moon?' },
          options: [{ de: 'Dort gibt es keine Luft, die den Schall weiterträgt.', zh: '那里没有空气传播声音。', en: 'There is no air there to carry the sound.' }, { de: 'Es ist dort zu kalt.', zh: '那里太冷了。', en: 'It is too cold there.' }, { de: 'Der Mond ist zu klein.', zh: '月球太小了。', en: 'The Moon is too small.' }],
          answer: 0,
          explain: { de: 'Der Mond hat keine Lufthülle. Ohne Teilchen, die die Schwingung weitergeben, kann sich Schall nicht ausbreiten.', zh: '月球没有大气层。没有粒子传递振动，声音就无法传播。', en: 'The Moon has no atmosphere. Without particles to pass the vibration on, sound cannot travel.' }
        },
        {
          q: { de: 'Welche Laufzeit misst man für 68,7 m Luft bei 20 °C?', zh: '20 °C 时，声音在空气中传播 68.7 m 需要多长时间？', en: 'What travel time is measured for 68.7 m of air at 20 °C?' },
          options: [{ de: '0,2 s', zh: '0.2 s', en: '0.2 s' }, { de: '2 s', zh: '2 s', en: '2 s' }, { de: '0,02 s', zh: '0.02 s', en: '0.02 s' }],
          answer: 0,
          explain: { de: 't = s / v = 68,7 m : 343,5 m/s = 0,2 s.', zh: 't = s / v = 68.7 m ÷ 343.5 m/s = 0.2 s。', en: 't = s / v = 68.7 m ÷ 343.5 m/s = 0.2 s.' }
        },
        {
          q: { de: 'Ein Hammerschlag auf eine lange Stahlschiene: Was hört ein Beobachter am anderen Ende zuerst?', zh: '用锤子敲击一根长钢轨的一端。另一端的观察者先听到哪个声音？', en: 'A hammer strikes a long steel rail. What does an observer at the far end hear first?' },
          options: [{ de: 'Den Schall durch die Schiene', zh: '通过钢轨传来的声音', en: 'The sound through the rail' }, { de: 'Den Schall durch die Luft', zh: '通过空气传来的声音', en: 'The sound through the air' }, { de: 'Beide gleichzeitig', zh: '两个同时听到', en: 'Both at the same time' }],
          answer: 0,
          explain: { de: 'In Stahl ist Schall rund 15-mal so schnell wie in Luft (etwa 5000 m/s statt 343 m/s). Darum kommt der Schall durch die Schiene zuerst an, der durch die Luft erst danach.', zh: '声音在钢中的传播速度约为空气中的 15 倍（约 5000 m/s，而空气中是 343 m/s）。所以经铁轨传来的声音先到，经空气传来的声音后到。', en: 'In steel, sound is about 15 times as fast as in air (about 5000 m/s instead of 343 m/s). So the sound through the rail arrives first, the one through the air only afterwards.' }
        }
      ]
    }
  ]
});
