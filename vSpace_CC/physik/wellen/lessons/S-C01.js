/* S-C01 · Schwingungen beschreiben / 描述振动 / Describing oscillations */
Lab.lesson({
  id: 'S-C01',
  requires: ['sims/swing.js', { src: 'sims/swing3d.js', module: true }],
  sim: () => Sims.swing3d({ l: 1, m: 100, amp: 10 }),
  steps: [
    {
      type: 'explain',
      sim: { l: 1, m: 100, amp: 10, speed: 1, reset: true, records: [], cols: ['l', 'amp', 'A', 't10', 'T', 'f'], locked: ['l', 'm', 'amp', 'run', 'record'] },
      text: {
        de: 'Eine [[schwingung]] ist eine Bewegung, die sich immer wieder gleich wiederholt: hin und her um eine Mittellage, die [[ruhelage]]. Beispiele: ein Pendel, eine Schaukel, eine Gitarrensaite, das Herz.\n\nUm eine Schwingung zu beschreiben, misst man die [[auslenkung]] s – den Abstand von der Ruhelage – und trägt sie über der Zeit t auf. Hier zeichnet das Diagramm die waagerechte Auslenkung eines Fadenpendels (l = 1 m) auf.',
        zh: '[[schwingung]]是一种不断重复的运动：在一个中间位置——[[ruhelage]]——附近来回运动。例如：单摆、秋千、吉他弦、心脏的跳动。\n\n描述振动时，要测量[[auslenkung]] s——到平衡位置的距离——并画出它随时间 t 变化的图像。这里的图像记录的是一个单摆（l = 1 m）在水平方向上的位移。',
        en: 'An [[schwingung]] is a motion that repeats itself again and again: to and fro about a middle position, the [[ruhelage]]. Examples: a pendulum, a swing, a guitar string, the heart.\n\nTo describe an oscillation you measure the [[auslenkung]] s – the distance from the equilibrium position – and plot it against time t. Here the graph records the horizontal displacement of a pendulum (l = 1 m).'
      }
    },
    {
      type: 'task',
      sim: { locked: ['l', 'm', 'amp', 'record'] },
      text: {
        de: 'Lass das Pendel los und beobachte das s–t-Diagramm mindestens **7 Sekunden** lang.',
        zh: '释放单摆，观察 s–t 图像至少 **7 秒**。',
        en: 'Release the pendulum and watch the s–t graph for at least **7 seconds**.'
      },
      goal: s => s.phase === 'swing' && s.t >= 7,
      done: {
        de: 'Die Kurve sieht aus wie eine **Sinuskurve**. Sie schwankt zwischen +17,4 cm und −17,4 cm und wiederholt sich alle 2 Sekunden. Eine Schwingung mit sinusförmigem s–t-Diagramm heißt **harmonische Schwingung**.',
        zh: '曲线看起来像一条**正弦曲线**。它在 +17.4 cm 和 −17.4 cm 之间变化，每 2 秒重复一次。s–t 图像是正弦曲线的振动叫做**简谐振动**。',
        en: 'The curve looks like a **sine curve**. It swings between +17.4 cm and −17.4 cm and repeats every 2 seconds. An oscillation with a sine-shaped s–t graph is called a **harmonic oscillation**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['l', 'm', 'amp', 'record'] },
      text: {
        de: 'Drei Größen beschreiben eine Schwingung:\n\n<ul><li>[[amplitude]] ŝ: die größte Auslenkung, hier ŝ = 17,4 cm.</li><li>[[periodendauer]] T: die Zeit für eine ganze Schwingung (hin und zurück), hier T = 2,01 s.</li><li>[[frequenz]] f: die Zahl der Schwingungen pro Sekunde, gemessen in [[hertz]]: <span class="formula">f = 1 / T</span> hier f = 1 / 2,01 s = 0,50 Hz.</li></ul>\n\nAn den **Umkehrpunkten** (s = ±ŝ) steht der Pendelkörper kurz still; durch die Ruhelage (s = 0) läuft er am schnellsten.',
        zh: '描述振动的三个物理量：\n\n<ul><li>[[amplitude]] ŝ：最大位移，这里 ŝ = 17.4 cm。</li><li>[[periodendauer]] T：完成一次全振动（来回一次）所用的时间，这里 T = 2.01 s。</li><li>[[frequenz]] f：每秒振动的次数，单位是[[hertz]]：<span class="formula">f = 1 / T</span> 这里 f = 1 / 2.01 s = 0.50 Hz。</li></ul>\n\n在**最大位移处**（s = ±ŝ），摆球瞬间静止；经过平衡位置（s = 0）时速度最大。',
        en: 'Three quantities describe an oscillation:\n\n<ul><li>[[amplitude]] ŝ: the largest displacement, here ŝ = 17.4 cm.</li><li>[[periodendauer]] T: the time for one complete oscillation (there and back), here T = 2.01 s.</li><li>[[frequenz]] f: the number of oscillations per second, measured in [[hertz]]: <span class="formula">f = 1 / T</span> here f = 1 / 2.01 s = 0.50 Hz.</li></ul>\n\nAt the **turning points** (s = ±ŝ) the bob stops for a moment; it is fastest when passing the equilibrium position (s = 0).'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['l', 'm', 'amp', 'run', 'record'] },
      text: {
        de: 'Jetzt wird das Pendel doppelt so weit ausgelenkt (20° statt 10°). Was ändert sich im s–t-Diagramm?',
        zh: '现在把单摆拉开两倍远（20° 而不是 10°）。s–t 图像会有什么变化？',
        en: 'Now the pendulum is pulled out twice as far (20° instead of 10°). What changes in the s–t graph?'
      },
      options: [
        { de: 'Die Amplitude wird etwa doppelt so groß, die Periodendauer bleibt fast gleich.', zh: '振幅大约变为两倍，周期几乎不变。', en: 'The amplitude roughly doubles, the period stays almost the same.' },
        { de: 'Beides verdoppelt sich.', zh: '两者都变为两倍。', en: 'Both double.' },
        { de: 'Die Periodendauer halbiert sich.', zh: '周期减半。', en: 'The period halves.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['l', 'm'] },
      text: {
        de: 'Miss bei **10°** und bei **20°** jeweils 10 Schwingungen und trage beide Werte ein.',
        zh: '分别在摆角 **10°** 和 **20°** 时测量 10 次全振动，并记录两个数值。',
        en: 'Time 10 oscillations at **10°** and at **20°** and record both values.'
      },
      goal: s => [10, 20].every(a => s.records.some(r => r.l === 1 && r.amp === a)),
      done: {
        de: '10°: ŝ = 17,4 cm, T = 2,010 s, f = 0,498 Hz. 20°: ŝ = 34,2 cm, T = 2,021 s, f = 0,495 Hz. Amplitude und Periodendauer sind voneinander (fast) unabhängig.',
        zh: '10°：ŝ = 17.4 cm，T = 2.010 s，f = 0.498 Hz。20°：ŝ = 34.2 cm，T = 2.021 s，f = 0.495 Hz。振幅和周期（几乎）互不相关。',
        en: '10°: ŝ = 17.4 cm, T = 2.010 s, f = 0.498 Hz. 20°: ŝ = 34.2 cm, T = 2.021 s, f = 0.495 Hz. Amplitude and period are (almost) independent of each other.'
      }
    },
    {
      type: 'predict',
      sim: { amp: 10, locked: ['l', 'm', 'amp', 'run', 'record'] },
      text: {
        de: 'Der Faden wird auf **25 cm** gekürzt. Was passiert mit der Frequenz?',
        zh: '把线缩短到 **25 cm**。频率会怎样？',
        en: 'The thread is shortened to **25 cm**. What happens to the frequency?'
      },
      options: [
        { de: 'Sie verdoppelt sich auf etwa 1 Hz.', zh: '变为两倍，约 1 Hz。', en: 'It doubles to about 1 Hz.' },
        { de: 'Sie halbiert sich auf etwa 0,25 Hz.', zh: '减半，约 0.25 Hz。', en: 'It halves to about 0.25 Hz.' },
        { de: 'Sie bleibt 0,5 Hz.', zh: '仍然是 0.5 Hz。', en: 'It stays 0.5 Hz.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['m', 'amp'] },
      text: {
        de: 'Stelle **25 cm** ein, miss 10 Schwingungen und trage den Wert ein. Vergleiche auch das s–t-Diagramm.',
        zh: '调到 **25 cm**，测量 10 次全振动并记录。也比较一下 s–t 图像。',
        en: 'Set **25 cm**, time 10 oscillations and record the value. Compare the s–t graph too.'
      },
      goal: s => s.records.some(r => r.l === 0.25 && r.amp === 10),
      done: {
        de: 'T = 1,005 s, f = **0,995 Hz** – fast genau 1 Hz, doppelt so viel wie beim 1-m-Pendel. Im Diagramm liegen die Schwingungen doppelt so dicht. Die Amplitude ist kleiner (4,3 cm), weil der kurze Faden bei 10° weniger weit ausschlägt.',
        zh: 'T = 1.005 s，f = **0.995 Hz**——几乎正好 1 Hz，是 1 m 单摆的两倍。图像上的振动密了一倍。振幅变小了（4.3 cm），因为短线在 10° 时摆得没有那么远。',
        en: 'T = 1.005 s, f = **0.995 Hz** – almost exactly 1 Hz, twice that of the 1 m pendulum. In the graph the oscillations are twice as close together. The amplitude is smaller (4.3 cm) because the short thread swings out less far at 10°.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['m', 'record'] },
      text: {
        de: 'Für eine harmonische Schwingung, die beim Durchgang durch die Ruhelage beginnt, gilt:\n\n<span class="formula">s(t) = ŝ · sin(2π · f · t)</span>\n\nNach der Zeit T ist 2π · f · T = 2π – die Sinuskurve beginnt von vorn.\n\nViele Schwingungen in Natur und Technik sind (nahezu) harmonisch: Federpendel, Stimmgabeln, Saiten, Schwingquarze in Uhren. Wichtig sind immer dieselben Größen: ŝ, T und f.',
        zh: '对于从平衡位置开始计时的简谐振动：\n\n<span class="formula">s(t) = ŝ · sin(2π · f · t)</span>\n\n经过时间 T 后 2π · f · T = 2π——正弦曲线从头开始重复。\n\n自然界和技术中的许多振动都（近似）是简谐振动：弹簧振子、音叉、琴弦、钟表里的石英晶体。描述它们的总是同样的物理量：ŝ、T 和 f。',
        en: 'For a harmonic oscillation that starts as it passes the equilibrium position:\n\n<span class="formula">s(t) = ŝ · sin(2π · f · t)</span>\n\nAfter the time T, 2π · f · T = 2π – the sine curve starts again.\n\nMany oscillations in nature and technology are (nearly) harmonic: springs, tuning forks, strings, quartz crystals in watches. They are always described by the same quantities: ŝ, T and f.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine [[schwingung]] ist eine periodische Bewegung um die [[ruhelage]].</li><li>[[auslenkung]] s: Abstand von der Ruhelage; [[amplitude]] ŝ: größte Auslenkung.</li><li>[[periodendauer]] T: Dauer einer ganzen Schwingung; [[frequenz]] **f = 1 / T** in [[hertz]].</li><li>Harmonische Schwingung: s(t) = ŝ · sin(2π f t), das s–t-Diagramm ist eine Sinuskurve.</li><li>Beim Fadenpendel hängt T (fast) nur von der Länge ab, nicht von der Amplitude.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[schwingung]]是在[[ruhelage]]附近的周期性运动。</li><li>[[auslenkung]] s：到平衡位置的距离；[[amplitude]] ŝ：最大位移。</li><li>[[periodendauer]] T：完成一次全振动的时间；[[frequenz]] **f = 1 / T**，单位[[hertz]]。</li><li>简谐振动：s(t) = ŝ · sin(2π f t)，s–t 图像是正弦曲线。</li><li>单摆的 T（几乎）只与摆长有关，而与振幅无关。</li></ul>',
        en: '**Summary**\n\n<ul><li>An [[schwingung]] is a periodic motion about the [[ruhelage]].</li><li>[[auslenkung]] s: distance from the equilibrium position; [[amplitude]] ŝ: largest displacement.</li><li>[[periodendauer]] T: time of one complete oscillation; [[frequenz]] **f = 1 / T** in [[hertz]].</li><li>Harmonic oscillation: s(t) = ŝ · sin(2π f t), the s–t graph is a sine curve.</li><li>For a pendulum, T depends (almost) only on the length, not on the amplitude.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Schaukel braucht für 5 Schwingungen 15 s. Welche Frequenz hat sie?', zh: '秋千 5 次全振动用时 15 s。它的频率是多少？', en: 'A swing takes 15 s for 5 oscillations. What is its frequency?' },
          options: [{ de: '0,33 Hz', zh: '0.33 Hz', en: '0.33 Hz' }, { de: '3 Hz', zh: '3 Hz', en: '3 Hz' }, { de: '75 Hz', zh: '75 Hz', en: '75 Hz' }],
          answer: 0,
          explain: { de: 'T = 15 s / 5 = 3 s, f = 1 / 3 s ≈ 0,33 Hz.', zh: 'T = 15 s / 5 = 3 s，f = 1 / 3 s ≈ 0.33 Hz。', en: 'T = 15 s / 5 = 3 s, f = 1 / 3 s ≈ 0.33 Hz.' }
        },
        {
          q: { de: 'Wo ist ein schwingender Körper am schnellsten?', zh: '振动的物体在哪里速度最大？', en: 'Where is an oscillating body fastest?' },
          options: [{ de: 'In der Ruhelage', zh: '在平衡位置', en: 'At the equilibrium position' }, { de: 'An den Umkehrpunkten', zh: '在最大位移处', en: 'At the turning points' }, { de: 'Überall gleich schnell', zh: '处处一样快', en: 'Equally fast everywhere' }],
          answer: 0,
          explain: { de: 'An den Umkehrpunkten bleibt der Körper kurz stehen und kehrt um. Zur Ruhelage hin wird er immer schneller und schießt dort mit der größten Geschwindigkeit hindurch.', zh: '在转折点，物体短暂停住并折返。向平衡位置运动时它越来越快，经过平衡位置时速度最大。', en: 'At the turning points the body stops briefly and turns round. Towards the rest position it gets faster and faster and passes through it at its greatest speed.' }
        },
        {
          q: { de: 'Eine Saite schwingt mit 200 Hz. Wie groß ist ihre Periodendauer?', zh: '一根弦以 200 Hz 振动。它的周期是多少？', en: 'A string vibrates at 200 Hz. What is its period?' },
          options: [{ de: '5 ms', zh: '5 ms', en: '5 ms' }, { de: '0,2 s', zh: '0.2 s', en: '0.2 s' }, { de: '200 s', zh: '200 s', en: '200 s' }],
          answer: 0,
          explain: { de: 'T = 1 / f = 1 / 200 Hz = 0,005 s = 5 ms.', zh: 'T = 1 / f = 1 ÷ 200 Hz = 0.005 s = 5 ms。', en: 'T = 1 / f = 1 ÷ 200 Hz = 0.005 s = 5 ms.' }
        },
        {
          q: { de: 'Was bedeutet ŝ = 3 cm bei einem Federpendel?', zh: '弹簧振子的 ŝ = 3 cm 表示什么？', en: 'What does ŝ = 3 cm mean for a spring pendulum?' },
          options: [{ de: 'Es schwingt bis 3 cm über und 3 cm unter die Ruhelage.', zh: '它在平衡位置上下各 3 cm 之间振动。', en: 'It swings up to 3 cm above and 3 cm below the equilibrium position.' }, { de: 'Es legt pro Schwingung 3 cm zurück.', zh: '它每振动一次走过 3 cm。', en: 'It travels 3 cm per oscillation.' }, { de: 'Es schwingt 3-mal pro Sekunde.', zh: '它每秒振动 3 次。', en: 'It oscillates 3 times per second.' }],
          answer: 0,
          explain: { de: 'Die Amplitude ŝ ist die größte Auslenkung aus der Ruhelage – nach oben wie nach unten. Pro Schwingung legt das Pendel also 4 · 3 cm = 12 cm zurück. Wie oft es pro Sekunde schwingt, gibt die Frequenz an.', zh: '振幅 ŝ 是偏离平衡位置的最大位移——向上和向下都是这么多。所以弹簧振子每振动一次走过 4 × 3 cm = 12 cm。每秒振动几次由频率表示。', en: 'The amplitude ŝ is the largest displacement from the rest position – upwards as well as downwards. So in each oscillation the pendulum travels 4 × 3 cm = 12 cm. How often it oscillates per second is given by the frequency.' }
        }
      ]
    }
  ]
});
