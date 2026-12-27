/* M-D09 · Kreisel und Präzession / 陀螺与进动 / Gyroscope and precession */
Lab.lesson({
  id: 'M-D09',
  requires: [{ src: 'sims/rot3d.js', module: true }],
  sim: () => Sims.rot3d({ mode: 'gyro', f: 0, dir: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gyro', f: 0, dir: 1, hold: true, hideP: true, locked: ['f', 'dir', 'go'] },
      text: {
        de: 'Ein Fahrradrad (2 kg, Masse fast ganz im Reifen, Radius 0,3 m) sitzt auf einer Achse. Die Achse liegt nur an **einem** Ende auf einer Stütze, die Radmitte ist **d = 0,2 m** von der Stütze entfernt. Noch hält jemand das Rad waagerecht fest.\n\nDie Gewichtskraft des Rades (19,6 N) greift neben der Stütze an. Sie übt also ein [[drehmoment]] M = m · g · d = 3,92 N·m um die Stütze aus.',
        zh: '一个自行车轮（2 kg，质量几乎全部集中在轮胎上，半径 0.3 m）装在一根轴上。这根轴只有**一端**搁在支架上，轮心距支架 **d = 0.2 m**。现在还有人扶着轮子，使轴保持水平。\n\n轮子的重力（19.6 N）作用在支架旁边，因此它对支点产生一个[[drehmoment]] M = m · g · d = 3.92 N·m。',
        en: 'A bicycle wheel (2 kg, mass almost all in the tyre, radius 0.3 m) sits on an axle. The axle rests on a support at **one** end only; the centre of the wheel is **d = 0.2 m** from the support. Someone is still holding the wheel level.\n\nThe weight of the wheel (19.6 N) acts beside the support. So it exerts a [[drehmoment]] M = m · g · d = 3.92 N·m about the support.'
      }
    },
    {
      type: 'predict',
      sim: { f: 0, hold: true, hideP: true, locked: ['f', 'dir', 'go'] },
      text: {
        de: 'Das Rad dreht sich **nicht** (f = 0). Was passiert, wenn man es loslässt?',
        zh: '轮子**不转**（f = 0）。松手后会发生什么？',
        en: 'The wheel is **not** spinning (f = 0). What happens when it is let go?'
      },
      options: [
        { de: 'Es kippt nach unten.', zh: '它向下倒。', en: 'It tips down.' },
        { de: 'Die Achse bleibt waagerecht und wandert im Kreis um die Stütze.', zh: '轴保持水平，绕支架转圈。', en: 'The axle stays level and moves round the support in a circle.' },
        { de: 'Es bleibt waagerecht stehen.', zh: '它保持水平不动。', en: 'It stays level and still.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { f: 0, hold: true, hideP: false, locked: ['f', 'dir'] },
      text: {
        de: 'Lass das nicht drehende Rad los.',
        zh: '松开不转动的轮子。',
        en: 'Let go of the wheel that is not spinning.'
      },
      goal: s => s.seen.includes('fall'),
      done: {
        de: 'Wie erwartet kippt das Rad nach unten: Das Drehmoment der Gewichtskraft dreht es um die Stütze, bis die Achse an der Stütze anschlägt.',
        zh: '正如预料，轮子向下倒：重力的力矩使它绕支点转动，直到轴撞到支架上。',
        en: 'As expected, the wheel tips down: the torque of its weight turns it about the support until the axle hits the stand.'
      }
    },
    {
      type: 'predict',
      sim: { f: 4, dir: 1, hold: true, hideP: true, locked: ['f', 'dir', 'go'] },
      text: {
        de: 'Jetzt wird das Rad schnell gedreht: **f = 4 Umdrehungen pro Sekunde**. Dann lässt man es los. Die Gewichtskraft ist dieselbe wie vorher. Was passiert?',
        zh: '现在让轮子快速转动：**每秒 4 圈**（f = 4 Hz）。然后松手。重力和之前一样。会发生什么？',
        en: 'Now the wheel is spun fast: **f = 4 turns per second**. Then it is let go. The weight is the same as before. What happens?'
      },
      options: [
        { de: 'Die Achse bleibt waagerecht und wandert langsam im Kreis um die Stütze.', zh: '轴保持水平，慢慢地绕支架转圈。', en: 'The axle stays level and slowly moves round the support in a circle.' },
        { de: 'Es kippt genauso nach unten wie vorher.', zh: '它和之前一样向下倒。', en: 'It tips down just as before.' },
        { de: 'Es kippt nach oben.', zh: '它向上翘起。', en: 'It tips upwards.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { f: 4, dir: 1, hold: true, hideP: false, locked: ['f', 'dir'] },
      text: {
        de: 'Lass das drehende Rad (f = 4 Hz) los und beobachte es von oben. Achte in der Skizze auf die Pfeile L (Drehimpuls) und M (Drehmoment).',
        zh: '松开转动的轮子（f = 4 Hz），从上方观察。注意示意图中的箭头 L（角动量）和 M（力矩）。',
        en: 'Let go of the spinning wheel (f = 4 Hz) and watch it from above. In the sketch watch the arrows L (angular momentum) and M (torque).'
      },
      goal: s => s.seen.includes('g:4:1'),
      done: {
        de: 'Das Rad fällt nicht! Die Achse bleibt waagerecht und wandert langsam um die Stütze: einmal in 7,2 s. Diese Ausweichbewegung heißt [[praezession]]. Der Grund: Das Drehmoment M zeigt waagerecht, senkrecht zur Achse. Es ändert den [[drehimpuls]] L in **seine** Richtung, ΔL = M · Δt. Also dreht sich L – und mit ihm die Achse – waagerecht weiter, statt nach unten zu kippen.',
        zh: '轮子没有倒下！轴保持水平，慢慢绕支架转动：每 7.2 s 转一圈。这种“躲开”的运动叫做[[praezession]]。原因是：力矩 M 是水平的，垂直于轴。它使[[drehimpuls]] L 朝 M 的方向改变，ΔL = M · Δt。所以 L——连同轴——在水平面内转动，而不是向下倒。',
        en: 'The wheel does not fall! The axle stays level and moves slowly round the support: once in 7.2 s. This dodging motion is called [[praezession]]. The reason: the torque M points horizontally, perpendicular to the axle. It changes the [[drehimpuls]] L in **its** direction, ΔL = M · Δt. So L – and with it the axle – turns on horizontally instead of tipping down.'
      }
    },
    {
      type: 'predict',
      sim: { f: 4, dir: 1, hold: true, hideP: true, locked: ['f', 'dir', 'go'] },
      text: {
        de: 'Bei f = 4 Hz dauert ein Präzessionsumlauf 7,2 s. Wie ändert sich das, wenn das Rad **doppelt so schnell** dreht (f = 8 Hz)?',
        zh: 'f = 4 Hz 时，进动一圈需要 7.2 s。如果轮子转得**快一倍**（f = 8 Hz），会怎样？',
        en: 'At f = 4 Hz one precession turn takes 7.2 s. How does this change if the wheel spins **twice as fast** (f = 8 Hz)?'
      },
      options: [
        { de: 'Die Präzession wird langsamer.', zh: '进动变慢。', en: 'The precession gets slower.' },
        { de: 'Die Präzession wird schneller.', zh: '进动变快。', en: 'The precession gets faster.' },
        { de: 'Sie bleibt gleich, das Drehmoment ist ja dasselbe.', zh: '不变，因为力矩相同。', en: 'It stays the same, the torque is the same after all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { f: 4, dir: 1, hold: true, hideP: false, locked: ['dir'] },
      text: {
        de: 'Lass das Rad einmal mit **f = 8 Hz** und einmal mit **f = 2 Hz** los (vorher jeweils „Rad festhalten“ und neue Frequenz wählen). Vergleiche die Umlaufzeiten.',
        zh: '分别在 **f = 8 Hz** 和 **f = 2 Hz** 时松开轮子（每次先点“扶住轮子”，再选新的转速）。比较进动一圈的时间。',
        en: 'Let the wheel go once with **f = 8 Hz** and once with **f = 2 Hz** (each time "Hold the wheel" first and choose the new frequency). Compare the times for one turn.'
      },
      goal: s => s.seen.includes('g:8:1') && s.seen.includes('g:2:1'),
      done: {
        de: 'f = 8 Hz: 14,5 s pro Umlauf, f = 2 Hz: 3,6 s. Je größer der Drehimpuls, desto langsamer die Präzession: Ω = M / L. Ein großer Drehimpuls wird durch dasselbe Drehmoment nur wenig in seiner Richtung geändert – deshalb sind schnell drehende Kreisel so stabil.',
        zh: 'f = 8 Hz：每圈 14.5 s；f = 2 Hz：3.6 s。角动量越大，进动越慢：Ω = M / L。同样的力矩只能使大的角动量的方向改变一点点——所以快速转动的陀螺非常稳定。',
        en: 'f = 8 Hz: 14.5 s per turn, f = 2 Hz: 3.6 s. The larger the angular momentum, the slower the precession: Ω = M / L. The same torque changes the direction of a large angular momentum only a little – that is why fast-spinning tops are so stable.'
      }
    },
    {
      type: 'predict',
      sim: { f: 4, dir: -1, hold: true, hideP: true, locked: ['f', 'dir', 'go'] },
      text: {
        de: 'Mit f = 4 Hz und L nach außen (von der Stütze weg) präzediert das Rad – von oben gesehen – gegen den Uhrzeigersinn. Jetzt dreht das Rad mit 4 Hz **andersherum**, L zeigt also zur Stütze. In welche Richtung präzediert es jetzt?',
        zh: 'f = 4 Hz、L 指向外侧（背离支架）时，从上方看轮子逆时针进动。现在轮子以 4 Hz **反向**转动，即 L 指向支架。它现在朝哪个方向进动？',
        en: 'With f = 4 Hz and L pointing outwards (away from the support) the wheel precesses – seen from above – anticlockwise. Now the wheel spins at 4 Hz **the other way round**, so L points to the support. Which way does it precess now?'
      },
      options: [
        { de: 'Im Uhrzeigersinn', zh: '顺时针', en: 'Clockwise' },
        { de: 'Wieder gegen den Uhrzeigersinn', zh: '仍然逆时针', en: 'Anticlockwise again' },
        { de: 'Gar nicht, es kippt nach unten.', zh: '不进动，它会向下倒。', en: 'Not at all, it tips down.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { f: 4, dir: -1, hold: true, hideP: false, locked: ['f', 'dir'] },
      text: {
        de: 'Das Rad dreht jetzt mit 4 Hz andersherum. Lass es los und beobachte die Richtung der Präzession von oben.',
        zh: '轮子现在以 4 Hz 反向转动。松手，从上方观察进动的方向。',
        en: 'The wheel now spins at 4 Hz the other way round. Let it go and watch the direction of precession from above.'
      },
      goal: s => s.seen.includes('g:4:-1'),
      done: {
        de: 'Jetzt präzediert das Rad im Uhrzeigersinn. Das Drehmoment M zeigt in dieselbe Richtung wie vorher, aber L zeigt andersherum. Damit sich L in Richtung von M ändert, muss die Achse in die andere Richtung wandern.',
        zh: '现在轮子顺时针进动。力矩 M 的方向和之前一样，但 L 的方向反过来了。要使 L 朝 M 的方向改变，轴就必须朝另一个方向转。',
        en: 'Now the wheel precesses clockwise. The torque M points the same way as before, but L points the other way. For L to change in the direction of M, the axle must move round the other way.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Für die Drehung gilt das Gegenstück zu F = Δp / Δt:\n\n<span class="formula">M = ΔL / Δt</span>\n\nDas Drehmoment ändert den Drehimpuls in seine eigene Richtung. Steht M senkrecht auf L, ändert sich nur die **Richtung** von L, nicht sein Betrag: Die Achse präzediert mit\n\n<span class="formula">Ω = M / L = m · g · d / (I · ω)</span>\n\nHier: I = m · R² = 0,18 kg·m², bei f = 4 Hz ist ω = 25,1 1/s und L = 4,52 kg·m²/s, also Ω = 0,87 1/s.\n\nBeispiele:\n<ul><li>Ein schräg stehender Spielkreisel fällt nicht um, sondern seine Achse wandert langsam auf einem Kegel.</li><li>Die Erdachse ist gegen die Bahnebene geneigt. Sonne und Mond üben auf den abgeplatteten Erdball ein Drehmoment aus, die Erdachse präzediert in etwa 26 000 Jahren einmal herum.</li><li>Kreiselkompasse und Lagesensoren in Flugzeugen nutzen die Richtungsstabilität schnell drehender Kreisel.</li></ul>\n\n(Die Formel gilt, solange die Präzession viel langsamer ist als die Drehung des Rades.)',
        zh: '转动中与 F = Δp / Δt 对应的关系是：\n\n<span class="formula">M = ΔL / Δt</span>\n\n力矩使角动量朝力矩自己的方向改变。如果 M 垂直于 L，那么只有 L 的**方向**改变，大小不变：轴以如下角速度进动：\n\n<span class="formula">Ω = M / L = m · g · d / (I · ω)</span>\n\n这里 I = m · R² = 0.18 kg·m²，f = 4 Hz 时 ω = 25.1 1/s，L = 4.52 kg·m²/s，所以 Ω = 0.87 1/s。\n\n例子：\n<ul><li>倾斜的玩具陀螺不会倒下，它的轴沿着一个圆锥面慢慢转动。</li><li>地轴相对于公转轨道平面是倾斜的。太阳和月球对略扁的地球产生力矩，地轴大约每 26 000 年进动一周。</li><li>陀螺罗盘和飞机上的姿态传感器利用了快速转动的陀螺方向稳定的特点。</li></ul>\n\n（只要进动比轮子的转动慢得多，这个公式就成立。）',
        en: 'For rotation the counterpart of F = Δp / Δt holds:\n\n<span class="formula">M = ΔL / Δt</span>\n\nThe torque changes the angular momentum in its own direction. If M is perpendicular to L, only the **direction** of L changes, not its size: the axle precesses with\n\n<span class="formula">Ω = M / L = m · g · d / (I · ω)</span>\n\nHere: I = m · R² = 0.18 kg·m², at f = 4 Hz ω = 25.1 1/s and L = 4.52 kg·m²/s, so Ω = 0.87 1/s.\n\nExamples:\n<ul><li>A tilted spinning top does not fall over; its axis slowly moves round on a cone.</li><li>The Earth\'s axis is tilted against the plane of its orbit. Sun and Moon exert a torque on the flattened Earth, and the Earth\'s axis precesses once round in about 26 000 years.</li><li>Gyrocompasses and attitude sensors in aircraft use the directional stability of fast-spinning gyroscopes.</li></ul>\n\n(The formula holds as long as the precession is much slower than the spin of the wheel.)'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein Drehmoment ändert den Drehimpuls in Richtung des Drehmoments: M = ΔL / Δt.</li><li>Steht M senkrecht auf L, kippt der Kreisel nicht, sondern präzediert: Ω = M / L.</li><li>Doppelter Drehimpuls → halb so schnelle [[praezession]]. Umgekehrter Drehsinn → umgekehrte Präzessionsrichtung.</li></ul>',
        zh: '**小结**\n\n<ul><li>力矩使角动量朝力矩的方向改变：M = ΔL / Δt。</li><li>如果 M 垂直于 L，陀螺不会倒下，而是发生进动：Ω = M / L。</li><li>角动量加倍 → [[praezession]]速度减半。转动方向反过来 → 进动方向也反过来。</li></ul>',
        en: '**Summary**\n\n<ul><li>A torque changes the angular momentum in the direction of the torque: M = ΔL / Δt.</li><li>If M is perpendicular to L, the gyroscope does not tip over but precesses: Ω = M / L.</li><li>Twice the angular momentum → [[praezession]] half as fast. Opposite sense of spin → opposite direction of precession.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Das Rad präzediert bei f = 4 Hz einmal in 7,2 s. Man hängt ein Zusatzgewicht so an die Achse, dass das Drehmoment doppelt so groß wird (Drehung weiter 4 Hz). Wie lange dauert ein Umlauf jetzt?', zh: 'f = 4 Hz 时轮子每 7.2 s 进动一圈。在轴上加挂一个砝码，使力矩变为原来的两倍（仍以 4 Hz 转动）。现在进动一圈需要多久？', en: 'At f = 4 Hz the wheel precesses once in 7.2 s. An extra weight is hung on the axle so that the torque doubles (spin still 4 Hz). How long does one turn take now?' },
          options: [{ de: '3,6 s', zh: '3.6 s', en: '3.6 s' }, { de: '14,4 s', zh: '14.4 s', en: '14.4 s' }, { de: '7,2 s', zh: '7.2 s', en: '7.2 s' }],
          answer: 0,
          explain: { de: 'Ω = M / L: doppeltes Drehmoment bei gleichem L → doppelt so schnelle Präzession, also halbe Umlaufzeit: 3,6 s.', zh: 'Ω = M / L：L 不变、力矩加倍 → 进动快一倍，一圈的时间减半：3.6 s。', en: 'Ω = M / L: double the torque with the same L → precession twice as fast, so half the time per turn: 3.6 s.' }
        },
        {
          q: { de: 'In welche Richtung ändert sich der Drehimpuls L eines Kreisels in einer kurzen Zeit Δt?', zh: '在很短的时间 Δt 内，陀螺的角动量 L 朝哪个方向改变？', en: 'In which direction does the angular momentum L of a gyroscope change in a short time Δt?' },
          options: [{ de: 'In Richtung des Drehmoments M', zh: '朝力矩 M 的方向', en: 'In the direction of the torque M' }, { de: 'In Richtung der Gewichtskraft, also nach unten', zh: '朝重力的方向，即向下', en: 'In the direction of the weight, i.e. downwards' }, { de: 'Entgegen L, der Kreisel wird langsamer', zh: '与 L 相反，陀螺变慢', en: 'Opposite to L, the gyroscope slows down' }],
          answer: 0,
          explain: { de: 'ΔL = M · Δt: Die Änderung hat die Richtung des Drehmoments. Beim Rad zeigt M waagerecht und senkrecht zur Achse – deshalb weicht die Achse seitlich aus, statt nach unten zu fallen.', zh: 'ΔL = M · Δt：变化量的方向就是力矩的方向。对于这个轮子，M 是水平的且垂直于轴——所以轴向侧面偏转，而不是向下倒。', en: 'ΔL = M · Δt: the change has the direction of the torque. For the wheel M points horizontally and perpendicular to the axle – that is why the axle swerves sideways instead of falling down.' }
        },
        {
          q: { de: 'Warum kippt ein nicht drehendes Rad auf der Stütze sofort, ein schnell drehendes aber nicht?', zh: '为什么不转的轮子放在支架上会立即倒下，而快速转动的轮子却不会？', en: 'Why does a wheel on the support tip over at once when it is not spinning, but not when it spins fast?' },
          options: [{ de: 'Ohne Drehung ist L = 0, und das Drehmoment erzeugt einen Drehimpuls nach unten kippend; mit großem L ändert es nur dessen Richtung waagerecht.', zh: '不转时 L = 0，力矩产生使轮子向下倒的角动量；L 很大时，力矩只是在水平面内改变 L 的方向。', en: 'Without spin L = 0, and the torque builds up an angular momentum that tips it down; with a large L it only changes its direction horizontally.' }, { de: 'Das drehende Rad ist leichter.', zh: '转动的轮子更轻。', en: 'The spinning wheel is lighter.' }, { de: 'Beim drehenden Rad wirkt kein Drehmoment.', zh: '转动的轮子不受力矩。', en: 'No torque acts on the spinning wheel.' }],
          answer: 0,
          explain: { de: 'Gewicht und Drehmoment sind in beiden Fällen gleich (3,92 N·m). Ohne Drehimpuls baut das Drehmoment eine Kippbewegung auf. Mit einem großen Drehimpuls wird nur dessen Richtung verändert – die Achse präzediert.', zh: '两种情况下重力和力矩都相同（3.92 N·m）。没有角动量时，力矩使轮子产生倾倒运动；角动量大时，力矩只改变它的方向——轴发生进动。', en: 'Weight and torque are the same in both cases (3.92 N·m). Without angular momentum the torque builds up a tipping motion. With a large angular momentum only its direction is changed – the axle precesses.' }
        },
        {
          q: { de: 'Die Erdachse beschreibt in etwa 26 000 Jahren einen Kegel. Wie heißt diese Bewegung?', zh: '地轴大约每 26 000 年画出一个圆锥面。这种运动叫什么？', en: 'The Earth\'s axis traces out a cone in about 26 000 years. What is this motion called?' },
          options: [{ de: 'Präzession', zh: '进动', en: 'Precession' }, { de: 'Rotation', zh: '自转', en: 'Rotation' }, { de: 'Revolution', zh: '公转', en: 'Revolution' }],
          answer: 0,
          explain: { de: 'Sonne und Mond ziehen am Äquatorwulst der Erde und üben so ein Drehmoment auf die schräge, schnell rotierende Erde aus. Wie beim Rad präzediert die Achse. Rotation ist die tägliche Drehung um die Achse, Revolution der jährliche Umlauf um die Sonne.', zh: '太阳和月球吸引地球赤道附近的隆起部分，对倾斜且快速自转的地球产生力矩。和轮子一样，地轴发生进动。自转是地球每天绕地轴的转动，公转是每年绕太阳的运行。', en: 'Sun and Moon pull on the Earth\'s equatorial bulge and so exert a torque on the tilted, fast-spinning Earth. As with the wheel, the axis precesses. Rotation is the daily turn about the axis, revolution the yearly orbit round the Sun.' }
        }
      ]
    }
  ]
});
