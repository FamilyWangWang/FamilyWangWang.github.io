/* S-B04 · Das Echo / 回声 / Echo */
Lab.lesson({
  id: 'S-B04',
  requires: ['sims/echo.js', { src: 'sims/echo3d.js', module: true }],
  sim: () => Sims.echo3d({ mode: 'echo', s: 1.5 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'echo', s: 1.5, temp: 20, sig: 'click', med: 'air', wall: 'hard', showSig: false, showMed: false, records: [], cols: ['s', 's2', 'dt', 've'], locked: ['mode', 's', 'temp', 'wall', 'fire', 'record'] },
      text: {
        de: 'Trifft Schall auf eine harte Wand, wird er zurückgeworfen ([[reflexion_schall]]) – ähnlich wie Licht an einem Spiegel. Den zurückkommenden Schall nennt man [[echo]].\n\nHier stehen Lautsprecher und Mikrofon nebeneinander am Anfang der Schiene, eine Wand steht in 1,5 m Abstand. Die Uhr startet beim Senden und stoppt, wenn das Echo zurück ist.',
        zh: '声音遇到坚硬的墙壁时会被反射回来（[[reflexion_schall]]）——就像光照到镜子上一样。反射回来的声音叫做[[echo]]。\n\n这里扬声器和话筒并排放在导轨起点，一面墙在 1.5 m 远处。发出声音时计时器开始计时，回声返回时停止。',
        en: 'When sound meets a hard wall it is thrown back ([[reflexion_schall]]) – much like light at a mirror. The sound that comes back is called an [[echo]].\n\nHere a loudspeaker and a microphone stand side by side at the start of the rail, and a wall stands 1.5 m away. The timer starts when the signal is sent and stops when the echo is back.'
      }
    },
    {
      type: 'predict',
      sim: { hideAxis: true, locked: ['mode', 's', 'temp', 'wall', 'fire', 'record'] },
      text: {
        de: 'Welche Laufzeit erwartest du bei s = 1,5 m? (In 1 ms legt der Schall etwa 34 cm zurück.)',
        zh: 's = 1.5 m 时，你预计传播时间是多少？（声音 1 ms 大约传播 34 cm。）',
        en: 'What travel time do you expect for s = 1.5 m? (In 1 ms sound covers about 34 cm.)'
      },
      options: [
        { de: 'etwa 8,7 ms', zh: '大约 8.7 ms', en: 'about 8.7 ms' },
        { de: 'etwa 4,4 ms', zh: '大约 4.4 ms', en: 'about 4.4 ms' },
        { de: 'etwa 0,44 s', zh: '大约 0.44 s', en: 'about 0.44 s' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 's', 'temp', 'wall'] },
      text: {
        de: 'Sende ein Signal (Knopf oder Klick auf den Lautsprecher) und trage die Messwerte ein.',
        zh: '发出信号（点击按钮或点击扬声器），并记录数据。',
        en: 'Send a signal (button or click the loudspeaker) and record the values.'
      },
      goal: s => s.records.some(r => r.mode === 'echo' && r.s === 1.5 && r.wall === 'hard'),
      done: {
        de: '**8,73 ms**. Der Schall muss zur Wand **und zurück**, also 2 · 1,5 m = 3 m. Daraus: v = 2 s / Δt = 344 m/s – das ist wieder die Schallgeschwindigkeit.',
        zh: '**8.73 ms**。声音要到墙**再返回**，所以路程是 2 × 1.5 m = 3 m。由此得到：v = 2 s / Δt = 344 m/s——又是声速。',
        en: '**8.73 ms**. The sound has to go to the wall **and back**, so 2 × 1.5 m = 3 m. From this: v = 2 s / Δt = 344 m/s – the speed of sound again.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'temp', 'wall'] },
      text: {
        de: 'Stelle die Wand auf **3 m** (im 3D-Bild ziehen oder Schieberegler), miss und trage ein.',
        zh: '把墙放到 **3 m** 处（在 3D 画面中拖动或使用滑块），测量并记录。',
        en: 'Move the wall to **3 m** (drag it in the 3D view or use the slider), measure and record.'
      },
      goal: s => s.records.some(r => r.mode === 'echo' && r.s === 3 && r.wall === 'hard'),
      done: {
        de: '**17,47 ms** – doppelt so lang. Umgekehrt kann man aus der Laufzeit die Entfernung berechnen: **s = v · Δt / 2**. So messen Fledermäuse, Schiffe und Einparkhilfen Abstände.',
        zh: '**17.47 ms**——是原来的两倍。反过来，可以由传播时间算出距离：**s = v · Δt / 2**。蝙蝠、轮船和倒车雷达都用这种方法测距离。',
        en: '**17.47 ms** – twice as long. The other way round, the distance can be worked out from the travel time: **s = v · Δt / 2**. Bats, ships and parking sensors measure distances like this.'
      }
    },
    {
      type: 'predict',
      sim: { s: 1.5, locked: ['mode', 's', 'temp', 'wall', 'fire', 'record'] },
      text: {
        de: 'Statt der harten Wand hängt jetzt ein **dicker Vorhang** in 1,5 m Abstand. Was passiert?',
        zh: '现在在 1.5 m 处挂的不是硬墙，而是一块**厚布帘**。会怎样？',
        en: 'Instead of the hard wall a **thick curtain** now hangs 1.5 m away. What happens?'
      },
      options: [
        { de: 'Das Echo ist so schwach, dass die Uhr nicht stoppt.', zh: '回声太弱，计时器停不下来。', en: 'The echo is so weak that the timer does not stop.' },
        { de: 'Das Echo kommt schneller zurück.', zh: '回声回来得更快。', en: 'The echo comes back faster.' },
        { de: 'Alles bleibt gleich.', zh: '一切都不变。', en: 'Nothing changes.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 's', 'temp', 'record'] },
      text: {
        de: 'Wähle den **Vorhang** als Hindernis und sende ein Signal.',
        zh: '选择**布帘**作为障碍物，然后发出信号。',
        en: 'Choose the **curtain** as the obstacle and send a signal.'
      },
      goal: s => s.wall === 'soft' && s.fired && s.dt == null,
      done: {
        de: 'Kaum ein Echo: Weiche, faserige Stoffe **schlucken** den Schall. Deshalb hallt ein leerer Raum, ein eingerichteter mit Vorhängen und Teppichen kaum. Konzertsäle und Tonstudios nutzen das gezielt.',
        zh: '几乎没有回声：柔软、多孔的材料会**吸收**声音。所以空房间里回声很大，而挂了窗帘、铺了地毯的房间几乎没有回声。音乐厅和录音棚就专门利用这一点。',
        en: 'Hardly any echo: soft, fibrous materials **swallow** the sound. That is why an empty room echoes while a furnished one with curtains and carpets hardly does. Concert halls and recording studios use this on purpose.'
      }
    },
    {
      type: 'explain',
      sim: { wall: 'hard', locked: ['mode', 'record'] },
      text: {
        de: 'Warum hören wir im Klassenzimmer kein getrenntes Echo? Unser Ohr kann zwei Schallereignisse nur unterscheiden, wenn sie mindestens etwa **0,1 s** auseinanderliegen. In 0,1 s legt der Schall 34 m zurück – hin und zurück. Die Wand muss also mindestens **17 m** entfernt sein.\n\nBei kleineren Abständen verschmilzt das Echo mit dem ursprünglichen Schall: Er klingt nach, das ist der [[nachhall]]. Im Gebirge oder vor einer großen Felswand hört man dagegen ein deutliches Echo.',
        zh: '为什么在教室里听不到单独的回声？人耳只有在两个声音相隔至少约 **0.1 s** 时才能把它们区分开。0.1 s 内声音传播 34 m——一来一回。所以墙至少要在 **17 m** 以外。\n\n距离更近时，回声和原来的声音混在一起，声音听起来拖长了，这就是[[nachhall]]。而在山里或者高大的岩壁前，就能听到清楚的回声。',
        en: 'Why don\'t we hear a separate echo in the classroom? Our ears can only tell two sounds apart if they are at least about **0.1 s** apart. In 0.1 s sound travels 34 m – there and back. So the wall has to be at least **17 m** away.\n\nAt shorter distances the echo merges with the original sound and makes it linger – this is [[nachhall]]. In the mountains or in front of a large rock face, on the other hand, you hear a clear echo.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Schall wird an harten Flächen reflektiert: [[echo]].</li><li>Der Schall legt den Weg zweimal zurück: **s = v · Δt / 2**.</li><li>Weiche Stoffe schlucken den Schall.</li><li>Ein getrenntes Echo hört man erst ab etwa 17 m Abstand; darunter gibt es [[nachhall]].</li></ul>',
        zh: '**小结**\n\n<ul><li>声音在坚硬的表面上被反射：[[echo]]。</li><li>声音把这段距离走了两遍：**s = v · Δt / 2**。</li><li>柔软的材料会吸收声音。</li><li>距离至少约 17 m 时才能听到单独的回声；更近时产生[[nachhall]]。</li></ul>',
        en: '**Summary**\n\n<ul><li>Sound is reflected by hard surfaces: an [[echo]].</li><li>The sound covers the distance twice: **s = v · Δt / 2**.</li><li>Soft materials swallow sound.</li><li>A separate echo is heard only from about 17 m; closer, there is [[nachhall]].</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Vor einer Felswand rufst du laut und hörst das Echo nach 2 s. Wie weit ist die Wand entfernt?', zh: '你对着一面岩壁大喊，2 s 后听到回声。岩壁离你有多远？', en: 'You shout at a rock face and hear the echo after 2 s. How far away is the wall?' },
          options: [{ de: 'etwa 340 m', zh: '大约 340 m', en: 'about 340 m' }, { de: 'etwa 680 m', zh: '大约 680 m', en: 'about 680 m' }, { de: 'etwa 170 m', zh: '大约 170 m', en: 'about 170 m' }],
          answer: 0,
          explain: { de: 'In 2 s läuft der Schall etwa 2 s · 343 m/s ≈ 690 m – hin zur Wand und wieder zurück. Die Wand ist also halb so weit weg: etwa 340 m.', zh: '2 s 内声音传播约 2 s × 343 m/s ≈ 690 m——到崖壁再返回。所以崖壁的距离是一半：约 340 m。', en: 'In 2 s sound travels about 2 s × 343 m/s ≈ 690 m – to the wall and back again. The wall is therefore half as far away: about 340 m.' }
        },
        {
          q: { de: 'Warum klingt ein leerer Raum hallig, ein möblierter nicht?', zh: '为什么空房间回声大，摆满家具的房间却不明显？', en: 'Why does an empty room sound echoey but a furnished one does not?' },
          options: [{ de: 'Möbel, Vorhänge und Teppiche schlucken den Schall.', zh: '家具、窗帘和地毯吸收了声音。', en: 'Furniture, curtains and carpets swallow the sound.' }, { de: 'In einem möblierten Raum ist der Schall langsamer.', zh: '在摆满家具的房间里声速更小。', en: 'Sound is slower in a furnished room.' }, { de: 'Leere Räume sind kälter.', zh: '空房间更冷。', en: 'Empty rooms are colder.' }],
          answer: 0,
          explain: { de: 'Glatte, harte Wände werfen den Schall viele Male hin und her – er klingt lange nach. Weiche Stoffe wie Vorhänge, Teppiche und Polster schlucken bei jedem Auftreffen einen großen Teil. Die Schallgeschwindigkeit ist in beiden Räumen gleich.', zh: '光滑坚硬的墙壁把声音来回反射许多次——余音很长。窗帘、地毯和软垫这类柔软的材料每次都会吸收很大一部分声音。两个房间里的声速是一样的。', en: 'Smooth, hard walls bounce the sound back and forth many times – it rings on for a long time. Soft materials such as curtains, carpets and cushions absorb a large part each time it hits them. The speed of sound is the same in both rooms.' }
        },
        {
          q: { de: 'Ab welchem Abstand zur Wand hört man ein getrenntes Echo?', zh: '离墙多远时才能听到单独的回声？', en: 'From what distance to the wall do you hear a separate echo?' },
          options: [{ de: 'ab etwa 17 m', zh: '大约 17 m 以上', en: 'from about 17 m' }, { de: 'ab etwa 1 m', zh: '大约 1 m 以上', en: 'from about 1 m' }, { de: 'ab etwa 340 m', zh: '大约 340 m 以上', en: 'from about 340 m' }],
          answer: 0,
          explain: { de: 'Das Ohr trennt zwei Schallereignisse nur, wenn mindestens etwa 0,1 s dazwischen liegen. In 0,1 s läuft der Schall 34 m – hin und zurück. Die Wand muss also mindestens etwa 17 m entfernt sein.', zh: '只有两个声音至少相隔约 0.1 s，耳朵才能把它们分开。0.1 s 内声音传播 34 m——去和回。所以墙至少要在约 17 m 之外。', en: 'The ear only separates two sounds if at least about 0.1 s lies between them. In 0.1 s sound travels 34 m – there and back. So the wall must be at least about 17 m away.' }
        }
      ]
    }
  ]
});
