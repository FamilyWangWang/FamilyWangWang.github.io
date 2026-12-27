/* S-C02 · Das Fadenpendel / 单摆 / The pendulum */
Lab.lesson({
  id: 'S-C02',
  requires: ['sims/swing.js', { src: 'sims/swing3d.js', module: true }],
  sim: () => Sims.swing3d({ l: 1, m: 100, amp: 10 }),
  steps: [
    {
      type: 'explain',
      sim: { l: 1, m: 100, amp: 10, speed: 1, reset: true, records: [], cols: ['l', 'm', 'amp', 't10', 'T'], locked: ['l', 'm', 'amp', 'run', 'record'] },
      text: {
        de: 'Ein [[fadenpendel]] ist ein kleiner, schwerer Körper an einem dünnen Faden. Lenkt man ihn aus der [[ruhelage]] aus und lässt ihn los, schwingt er hin und her.\n\nDie Zeit für einmal hin **und** zurück ist die [[periodendauer]] T. Weil man eine einzelne Schwingung mit der Hand schlecht stoppen kann, misst man **10 Schwingungen** und teilt durch 10. Hier erledigt das eine Lichtschranke am tiefsten Punkt: Sie startet die Stoppuhr beim ersten Durchgang und stoppt sie nach 10 vollen Schwingungen.\n\nDie Fadenlänge l wird vom Aufhängepunkt bis zur Mitte des Pendelkörpers gemessen.',
        zh: '[[fadenpendel]]是用一根细线挂着的一个小而重的物体。把它拉离[[ruhelage]]再松开，它就会来回摆动。\n\n来回摆动一次所用的时间叫做[[periodendauer]] T。用手很难测准一次摆动的时间，所以要测 **10 次全振动**再除以 10。这里由最低点处的光电门来完成：摆球第一次经过时秒表开始计时，满 10 次全振动后停止。\n\n摆长 l 从悬点量到摆球的中心。',
        en: 'A [[fadenpendel]] is a small, heavy body on a thin thread. If you pull it away from its [[ruhelage]] and let go, it swings to and fro.\n\nThe time for one swing there **and** back is the [[periodendauer]] T. Because a single swing is hard to time by hand, you time **10 oscillations** and divide by 10. Here a light gate at the lowest point does this: it starts the stopwatch at the first passage and stops it after 10 full oscillations.\n\nThe length l is measured from the pivot to the centre of the bob.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['l', 'm', 'amp'] },
      text: {
        de: 'Lass das Pendel los (Knopf unten oder Pendelkörper im 3D-Bild zur Seite ziehen und loslassen), warte, bis 10 Schwingungen gemessen sind, und trage den Wert ein. Mit dem Zeitraffer ×4 geht es schneller.',
        zh: '释放单摆（点击下面的按钮，或者在 3D 画面中把摆球拉向一边再松开），等测完 10 次全振动后记录数据。用 ×4 快进会更快。',
        en: 'Release the pendulum (button below, or pull the bob aside in the 3D view and let go), wait until 10 oscillations have been timed and record the value. The ×4 time-lapse makes it quicker.'
      },
      goal: s => s.records.some(r => r.l === 1 && r.m === 100 && r.amp === 10),
      done: {
        de: '10 Schwingungen dauern **20,10 s**, eine Schwingung also **T = 2,01 s**. Ein 1 m langes Pendel braucht etwa 2 Sekunden für einmal hin und zurück.',
        zh: '10 次全振动用时 **20.10 s**，一次全振动 **T = 2.01 s**。1 m 长的单摆来回摆动一次大约需要 2 秒。',
        en: '10 oscillations take **20.10 s**, so one oscillation **T = 2.01 s**. A 1 m pendulum needs about 2 seconds for one swing there and back.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['l', 'm', 'amp', 'run', 'record'] },
      text: {
        de: 'Jetzt hängst du einen **doppelt so schweren** Pendelkörper (200 g) an denselben Faden. Was passiert mit der Periodendauer?',
        zh: '现在把一个**两倍重**的摆球（200 g）挂在同一根线上。周期会怎样？',
        en: 'Now you hang a bob **twice as heavy** (200 g) on the same thread. What happens to the period?'
      },
      options: [
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie wird kürzer, das Pendel schwingt schneller.', zh: '变短，单摆摆得更快。', en: 'It gets shorter, the pendulum swings faster.' },
        { de: 'Sie wird länger.', zh: '变长。', en: 'It gets longer.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['l', 'amp'] },
      text: {
        de: 'Miss mit **50 g** und mit **200 g** (Klick auf den ruhenden Pendelkörper wechselt die Masse) und trage beide Werte ein.',
        zh: '分别用 **50 g** 和 **200 g** 的摆球测量（点击静止的摆球可以更换质量），并记录两个数值。',
        en: 'Time it with **50 g** and with **200 g** (click the resting bob to change the mass) and record both values.'
      },
      goal: s => [50, 200].every(m => s.records.some(r => r.l === 1 && r.m === m && r.amp === 10)),
      done: {
        de: 'Jedes Mal **20,10 s**. Die Periodendauer hängt **nicht von der Masse** ab. Ein schwerer Körper wird zwar stärker zur Mitte gezogen, ist aber auch genauso viel träger – wie beim freien Fall.',
        zh: '每次都是 **20.10 s**。周期**与质量无关**。重的摆球受到的回复力虽然更大，但它的惯性也同样大——这和自由落体一样。',
        en: 'Each time **20.10 s**. The period does **not depend on the mass**. A heavier body is pulled back to the middle more strongly, but it is just as much more sluggish – as in free fall.'
      }
    },
    {
      type: 'predict',
      sim: { m: 100, locked: ['l', 'm', 'amp', 'run', 'record'] },
      text: {
        de: 'Wie ist es mit dem **Auslenkwinkel**? Lenkst du das Pendel nur 5° statt 20° aus, ist der Weg viel kürzer …',
        zh: '那么**摆角**呢？如果只把单摆拉开 5° 而不是 20°，它走的路程要短得多……',
        en: 'What about the **release angle**? If you pull the pendulum out only 5° instead of 20°, its path is much shorter …'
      },
      options: [
        { de: '… aber die Periodendauer ist fast gleich.', zh: '……但周期几乎一样。', en: '… but the period is almost the same.' },
        { de: '… also ist die Periodendauer viermal so kurz.', zh: '……所以周期只有四分之一。', en: '… so the period is four times shorter.' },
        { de: '… also ist die Periodendauer halb so lang.', zh: '……所以周期减半。', en: '… so the period is halved.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['l', 'm'] },
      text: {
        de: 'Miss bei **5°** und bei **20°** Auslenkung und trage beide Werte ein.',
        zh: '分别在摆角 **5°** 和 **20°** 时测量，并记录两个数值。',
        en: 'Time it at **5°** and at **20°** and record both values.'
      },
      goal: s => [5, 20].every(a => s.records.some(r => r.l === 1 && r.m === 100 && r.amp === a)),
      done: {
        de: '5°: **20,07 s**, 20°: **20,21 s**. Trotz vierfachem Weg ist das Pendel nur 0,7 % langsamer. Bei kleinen Auslenkungen (bis etwa 10°) hängt T praktisch nicht vom Winkel ab. Darum eignen sich Pendel als Taktgeber für Uhren.',
        zh: '5°：**20.07 s**，20°：**20.21 s**。虽然路程是四倍，单摆只慢了 0.7 %。摆角较小（约 10° 以内）时，T 几乎与摆角无关。所以单摆可以用来给钟表计时。',
        en: '5°: **20.07 s**, 20°: **20.21 s**. Although the path is four times as long, the pendulum is only 0.7 % slower. For small angles (up to about 10°) T hardly depends on the angle at all. That is why pendulums are good timekeepers for clocks.'
      }
    },
    {
      type: 'predict',
      sim: { amp: 10, locked: ['l', 'm', 'amp', 'run', 'record'] },
      text: {
        de: 'Nun wird der Faden auf **ein Viertel** gekürzt: 25 cm statt 1 m. Wie lang ist dann die Periodendauer?',
        zh: '现在把线缩短到**四分之一**：25 cm 而不是 1 m。周期会是多少？',
        en: 'Now the thread is shortened to **a quarter**: 25 cm instead of 1 m. How long is the period then?'
      },
      options: [
        { de: 'Etwa halb so lang: 1 s', zh: '大约一半：1 s', en: 'About half: 1 s' },
        { de: 'Ein Viertel: 0,5 s', zh: '四分之一：0.5 s', en: 'A quarter: 0.5 s' },
        { de: 'Gleich: 2 s', zh: '不变：2 s', en: 'The same: 2 s' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['l', 'amp', 't10', 'T', 'T2'], locked: ['m', 'amp'] },
      text: {
        de: 'Miss bei **25 cm, 50 cm und 1 m** Fadenlänge (Schieberegler oder Klick auf die Klemme) und trage alle drei Werte ein.',
        zh: '分别在摆长 **25 cm、50 cm 和 1 m** 时测量（使用滑块或点击夹子），并记录三个数值。',
        en: 'Time it at **25 cm, 50 cm and 1 m** (slider or click the clamp) and record all three values.'
      },
      goal: s => [0.25, 0.5, 1].every(l => s.records.some(r => r.l === l && r.amp === 10)),
      done: {
        de: '25 cm: T = **1,005 s**, 50 cm: **1,421 s**, 1 m: **2,010 s**. Viertel Länge – halbe Periodendauer. T wächst mit der **Wurzel** der Länge: T ~ √l. Die Spalte T² zeigt es noch deutlicher: T² ~ l (1,01 · 2,02 · 4,04 s²).',
        zh: '25 cm：T = **1.005 s**，50 cm：**1.421 s**，1 m：**2.010 s**。摆长变为四分之一，周期减半。T 与摆长的**平方根**成正比：T ∝ √l。T² 这一行更清楚：T² ∝ l（1.01 · 2.02 · 4.04 s²）。',
        en: '25 cm: T = **1.005 s**, 50 cm: **1.421 s**, 1 m: **2.010 s**. A quarter of the length – half the period. T grows with the **square root** of the length: T ∝ √l. The T² row shows it even more clearly: T² ∝ l (1.01 · 2.02 · 4.04 s²).'
      }
    },
    {
      type: 'explain',
      sim: { cols: ['l', 'amp', 't10', 'T', 'g'], locked: ['m', 'record'] },
      text: {
        de: 'Für kleine Auslenkungen gilt die Pendelformel\n\n<span class="formula">T = 2π · √(l / g)</span>\n\nmit der Fallbeschleunigung g = 9,81 m/s². Für l = 1 m: T = 2π · √(1 m / 9,81 m/s²) = 2,006 s.\n\nUmgekehrt kann man mit einem Pendel **g messen**: g = 4π² · l / T². Die letzte Zeile der Tabelle tut genau das. Mit kleinen Auslenkungen (5°) kommt man auf 9,80 m/s².',
        zh: '摆角较小时，单摆的周期公式为\n\n<span class="formula">T = 2π · √(l / g)</span>\n\n其中重力加速度 g = 9.81 m/s²。l = 1 m 时：T = 2π · √(1 m / 9.81 m/s²) = 2.006 s。\n\n反过来，可以用单摆**测量 g**：g = 4π² · l / T²。表格的最后一行就是这样计算的。摆角很小时（5°）得到 9.80 m/s²。',
        en: 'For small angles the pendulum formula holds:\n\n<span class="formula">T = 2π · √(l / g)</span>\n\nwith the gravitational acceleration g = 9.81 m/s². For l = 1 m: T = 2π · √(1 m / 9.81 m/s²) = 2.006 s.\n\nConversely, a pendulum lets you **measure g**: g = 4π² · l / T². The last row of the table does exactly that. With small angles (5°) you get 9.80 m/s².'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Beim [[fadenpendel]] hängt die [[periodendauer]] **nicht** von der Masse und (bei kleinen Winkeln) kaum von der Auslenkung ab.</li><li>Sie hängt nur von der Fadenlänge l und von g ab: **T = 2π · √(l / g)**.</li><li>Vierfache Länge – doppelte Periodendauer.</li><li>Man misst 10 Schwingungen und teilt durch 10, um genauer zu werden.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[fadenpendel]]的[[periodendauer]]与摆球的质量**无关**，（摆角小时）也几乎与摆角无关。</li><li>它只取决于摆长 l 和 g：**T = 2π · √(l / g)**。</li><li>摆长变为四倍，周期变为两倍。</li><li>测量 10 次全振动再除以 10，可以测得更准。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[periodendauer]] of a [[fadenpendel]] does **not** depend on the mass and (for small angles) hardly on the release angle.</li><li>It depends only on the length l and on g: **T = 2π · √(l / g)**.</li><li>Four times the length – twice the period.</li><li>Timing 10 oscillations and dividing by 10 makes the result more precise.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Pendel braucht für 10 Schwingungen 15 s. Wie groß ist T?', zh: '单摆 10 次全振动用时 15 s。T 是多少？', en: 'A pendulum takes 15 s for 10 oscillations. What is T?' },
          options: [{ de: '1,5 s', zh: '1.5 s', en: '1.5 s' }, { de: '150 s', zh: '150 s', en: '150 s' }, { de: '0,67 s', zh: '0.67 s', en: '0.67 s' }],
          answer: 0,
          explain: { de: 'T = 15 s / 10 = 1,5 s. Man misst mehrere Schwingungen und teilt, weil das genauer ist als eine einzige zu stoppen.', zh: 'T = 15 s ÷ 10 = 1.5 s。测量多次振动再相除，比只测一次振动更准确。', en: 'T = 15 s ÷ 10 = 1.5 s. You time several oscillations and divide because that is more accurate than timing a single one.' }
        },
        {
          q: { de: 'Wie lang muss ein Pendel sein, damit es doppelt so lange für eine Schwingung braucht?', zh: '单摆要多长，周期才会变为原来的两倍？', en: 'How long must a pendulum be to take twice as long for one oscillation?' },
          options: [{ de: 'Viermal so lang', zh: '四倍长', en: 'Four times as long' }, { de: 'Doppelt so lang', zh: '两倍长', en: 'Twice as long' }, { de: 'Halb so lang', zh: '一半长', en: 'Half as long' }],
          answer: 0,
          explain: { de: 'T = 2π · √(l / g): T wächst mit der Wurzel der Länge. Doppelte Periodendauer braucht √4 = 2, also die vierfache Länge.', zh: 'T = 2π · √(l / g)：T 随摆长的平方根增大。周期加倍需要 √4 = 2，也就是摆长变为四倍。', en: 'T = 2π · √(l / g): T grows with the square root of the length. Double the period needs √4 = 2, i.e. four times the length.' }
        },
        {
          q: { de: 'Auf dem Mond (g = 1,6 m/s²) schwingt ein Pendel …', zh: '在月球上（g = 1.6 m/s²），单摆……', en: 'On the Moon (g = 1.6 m/s²) a pendulum swings …' },
          options: [{ de: 'langsamer als auf der Erde.', zh: '比在地球上摆得慢。', en: 'more slowly than on Earth.' }, { de: 'schneller als auf der Erde.', zh: '比在地球上摆得快。', en: 'faster than on Earth.' }, { de: 'genauso schnell.', zh: '和在地球上一样快。', en: 'just as fast.' }],
          answer: 0,
          explain: { de: 'T = 2π · √(l / g): Kleineres g gibt größeres T. Auf dem Mond ist g etwa 6-mal kleiner, also T etwa √6 ≈ 2,5-mal größer – das Pendel schwingt langsamer.', zh: 'T = 2π · √(l / g)：g 越小，T 越大。月球上的 g 约为地球的六分之一，所以 T 约为 √6 ≈ 2.5 倍——摆动得更慢。', en: 'T = 2π · √(l / g): a smaller g gives a larger T. On the Moon g is about 6 times smaller, so T is about √6 ≈ 2.5 times larger – the pendulum swings more slowly.' }
        },
        {
          q: { de: 'Eine Pendeluhr geht im Sommer nach, weil sich die Pendelstange ausdehnt. Warum?', zh: '摆钟在夏天会走慢，因为摆杆受热伸长了。为什么会这样？', en: 'A pendulum clock runs slow in summer because the rod expands. Why?' },
          options: [{ de: 'Längeres Pendel – größere Periodendauer', zh: '摆长变长，周期变大', en: 'Longer pendulum – longer period' }, { de: 'Das Pendel wird schwerer.', zh: '摆变重了。', en: 'The pendulum gets heavier.' }, { de: 'Die Auslenkung wird kleiner.', zh: '摆角变小了。', en: 'The angle gets smaller.' }],
          answer: 0,
          explain: { de: 'Die Periodendauer hängt von l und g ab, nicht von der Masse und bei kleinen Winkeln kaum von der Auslenkung. Eine längere Stange gibt eine größere Periodendauer: Jeder Takt dauert etwas länger, die Uhr geht nach.', zh: '周期取决于 l 和 g，与质量无关，摆角小时也几乎与摆角无关。摆杆变长，周期就变大：每一拍都稍长一点，钟就走慢了。', en: 'The period depends on l and g, not on the mass and, for small angles, hardly on the amplitude. A longer rod gives a larger period: each tick lasts a little longer, so the clock runs slow.' }
        }
      ]
    }
  ]
});
