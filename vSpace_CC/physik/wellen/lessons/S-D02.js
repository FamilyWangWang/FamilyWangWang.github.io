/* S-D02 · Mechanische Wellen / 机械波 / Mechanical waves */
Lab.lesson({
  id: 'S-D02',
  requires: ['sims/oscillator.js', { src: 'sims/oscillator3d.js', module: true }],
  sim: () => Sims.oscillator3d({ mode: 'wave', modes: ['wave'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'wave', modes: ['wave'], wf: 1, tension: 'low', kind: 'trans', reset: true, records: [], locked: ['mode', 'wf', 'tension', 'kind', 'run', 'record'] },
      text: {
        de: 'Eine Wellenmaschine besteht aus vielen kleinen Pendeln, die miteinander gekoppelt sind. Bewegt man das erste auf und ab, zieht es das nächste mit, dieses das übernächste und so weiter – jedes etwas später als sein Vorgänger. So läuft eine [[welle]] durch die Kette.\n\nDie Maschine ist 3 m lang. Ein Teilchen ist rot markiert.',
        zh: '波动演示仪由许多相互耦合的小摆组成。让第一个摆上下运动，它会带动下一个，下一个又带动再下一个，依此类推——每一个都比前一个晚一点。这样，一列[[welle]]就沿着这串摆传播开来。\n\n演示仪长 3 m，其中一个质点用红色标出。',
        en: 'A wave machine consists of many small pendulums coupled together. If you move the first one up and down, it drags the next one along, that one the one after, and so on – each a little later than the one before. That is how a [[welle]] travels along the chain.\n\nThe machine is 3 m long. One particle is marked in red.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'wf', 'tension', 'kind', 'record'] },
      text: {
        de: 'Starte die Welle (1 Hz) und warte, bis sie am Ende angekommen ist. Beobachte dabei das rote Teilchen.',
        zh: '开始产生波（1 Hz），等波传到末端。同时观察红色的质点。',
        en: 'Start the wave (1 Hz) and wait until it has reached the end. Watch the red particle meanwhile.'
      },
      goal: s => s.seen.includes('wave|1|low|trans'),
      done: {
        de: 'Die Wellenberge wandern nach rechts, aber das rote Teilchen bewegt sich nur **auf und ab** – es wandert nicht mit. Eine Welle transportiert **Energie**, aber keine Materie. Schwingen die Teilchen quer zur Ausbreitungsrichtung, heißt sie [[transversalwelle]].',
        zh: '波峰向右移动，但红色质点只是**上下**运动——它并不随波前进。波传递的是**能量**，而不是物质。质点的振动方向与传播方向垂直的波叫做[[transversalwelle]]。',
        en: 'The crests travel to the right, but the red particle only moves **up and down** – it does not travel along. A wave carries **energy**, not matter. If the particles oscillate across the direction of travel, it is called a [[transversalwelle]].'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['wf', 'lambda', 'lf'], locked: ['mode', 'tension', 'kind'] },
      text: {
        de: 'Erzeuge Wellen mit **0,5 Hz, 1 Hz und 2 Hz**. Trage jeweils die [[wellenlaenge]] λ ein (Abstand zweier Wellenberge), sobald die Welle das Ende erreicht hat.',
        zh: '分别产生 **0.5 Hz、1 Hz 和 2 Hz** 的波。每次等波传到末端后，记录[[wellenlaenge]] λ（相邻两个波峰之间的距离）。',
        en: 'Make waves at **0.5 Hz, 1 Hz and 2 Hz**. Once the wave has reached the end, record the [[wellenlaenge]] λ (distance between two crests) each time.'
      },
      goal: s => [0.5, 1, 2].every(f => s.records.some(r => r.wf === f && r.c === 1.2)),
      done: {
        de: '0,5 Hz: λ = 2,4 m · 1 Hz: 1,2 m · 2 Hz: 0,6 m. Doppelte Frequenz – halbe Wellenlänge. Das Produkt λ · f = 1,2 m/s bleibt gleich: Es ist die [[ausbreitungsgeschwindigkeit]] c.\n\n<span class="formula">c = λ · f</span>\n\nIn einer Periodendauer T läuft die Welle genau um eine Wellenlänge weiter.',
        zh: '0.5 Hz：λ = 2.4 m · 1 Hz：1.2 m · 2 Hz：0.6 m。频率加倍，波长减半。乘积 λ · f = 1.2 m/s 保持不变：这就是[[ausbreitungsgeschwindigkeit]] c。\n\n<span class="formula">c = λ · f</span>\n\n在一个周期 T 内，波正好向前传播一个波长。',
        en: '0.5 Hz: λ = 2.4 m · 1 Hz: 1.2 m · 2 Hz: 0.6 m. Twice the frequency – half the wavelength. The product λ · f = 1.2 m/s stays the same: it is the [[ausbreitungsgeschwindigkeit]] c.\n\n<span class="formula">c = λ · f</span>\n\nIn one period T, the wave moves on by exactly one wavelength.'
      }
    },
    {
      type: 'task',
      sim: { wf: 1, records: [], cols: ['wf', 'c', 'lambda', 'lf'], locked: ['mode', 'wf', 'kind'] },
      text: {
        de: 'Spanne die Wellenmaschine 4-mal so stark. Miss bei 1 Hz die Wellenlänge mit normaler und mit 4-facher Spannung.',
        zh: '把波动演示仪绷紧到原来的 4 倍。在 1 Hz 时，分别测量正常张紧和 4 倍张紧时的波长。',
        en: 'Tighten the wave machine to 4 times the tension. At 1 Hz, measure the wavelength with normal and with 4 times the tension.'
      },
      goal: s => ['low', 'high'].every(t => s.records.some(r => r.wf === 1 && r.c === (t === 'low' ? 1.2 : 2.4))),
      done: {
        de: 'Normal: λ = 1,2 m, 4-fache Spannung: λ = 2,4 m – die Welle läuft jetzt mit 2,4 m/s. Die Ausbreitungsgeschwindigkeit hängt vom **Wellenträger** ab (Spannung, Masse der Teilchen), nicht von der Frequenz. Bei einem Seil gilt c = √(F/μ) (F: Spannkraft, μ: Masse pro Länge).',
        zh: '正常：λ = 1.2 m，4 倍张紧：λ = 2.4 m——现在波以 2.4 m/s 的速度传播。波速取决于**传播波的介质**（张紧程度、质点的质量），而与频率无关。对于绳子，c = √(F/μ)（F：张力，μ：单位长度的质量）。',
        en: 'Normal: λ = 1.2 m, 4 times the tension: λ = 2.4 m – the wave now travels at 2.4 m/s. The wave speed depends on the **medium** (tension, mass of the particles), not on the frequency. For a rope, c = √(F/μ) (F: tension, μ: mass per length).'
      }
    },
    {
      type: 'task',
      sim: { wf: 1, tension: 'low', kind: 'long', locked: ['mode', 'wf', 'tension', 'kind', 'record'] },
      text: {
        de: 'Jetzt wird der Anfang **längs** hin und her bewegt. Starte die Welle und warte, bis sie das Ende erreicht.',
        zh: '现在起端沿着**长度方向**来回运动。开始产生波，等它传到末端。',
        en: 'Now the start is moved to and fro **along** the chain. Start the wave and wait until it reaches the end.'
      },
      goal: s => s.seen.includes('wave|1|low|long'),
      done: {
        de: 'Die Teilchen schwingen in Ausbreitungsrichtung. Es entstehen abwechselnd Verdichtungen und Verdünnungen, die durch die Kette laufen: eine [[longitudinalwelle]]. **Schall** in Luft ist eine solche Welle – Druckschwankungen, die sich mit 343 m/s ausbreiten.',
        zh: '质点沿传播方向振动，形成交替出现的密部和疏部，沿着这串质点传播：这是[[longitudinalwelle]]。空气中的**声音**就是这样的波——以 343 m/s 传播的压强变化。',
        en: 'The particles oscillate along the direction of travel. Regions of compression and rarefaction form and run along the chain: a [[longitudinalwelle]]. **Sound** in air is such a wave – pressure changes travelling at 343 m/s.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine [[welle]] ist eine sich ausbreitende Schwingung gekoppelter Teilchen. Sie transportiert Energie, aber keine Materie.</li><li>[[transversalwelle]]: Teilchen schwingen quer zur Ausbreitungsrichtung (Seil, Wasserwellen ungefähr).</li><li>[[longitudinalwelle]]: Teilchen schwingen längs (Schall in Luft).</li><li>[[wellenlaenge]] λ: Abstand zweier benachbarter Teilchen im gleichen Schwingungszustand.</li><li>c = λ · f; c hängt vom Wellenträger ab, nicht von f.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[welle]]是相互耦合的质点的振动的传播。它传递能量，但不传递物质。</li><li>[[transversalwelle]]：质点的振动方向与传播方向垂直（绳波，水波近似如此）。</li><li>[[longitudinalwelle]]：质点沿传播方向振动（空气中的声音）。</li><li>[[wellenlaenge]] λ：振动状态相同的两个相邻质点之间的距离。</li><li>c = λ · f；c 取决于介质，与 f 无关。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[welle]] is a travelling oscillation of coupled particles. It carries energy but no matter.</li><li>[[transversalwelle]]: particles oscillate across the direction of travel (rope, roughly water waves).</li><li>[[longitudinalwelle]]: particles oscillate along it (sound in air).</li><li>[[wellenlaenge]] λ: distance between two neighbouring particles in the same state of oscillation.</li><li>c = λ · f; c depends on the medium, not on f.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Ton von 440 Hz in Luft (c = 343 m/s). Wie groß ist seine Wellenlänge?', zh: '空气中一个 440 Hz 的声音（c = 343 m/s）。它的波长是多少？', en: 'A 440 Hz tone in air (c = 343 m/s). What is its wavelength?' },
          options: [{ de: 'etwa 0,78 m', zh: '约 0.78 m', en: 'about 0.78 m' }, { de: 'etwa 1,28 m', zh: '约 1.28 m', en: 'about 1.28 m' }, { de: 'etwa 151 km', zh: '约 151 km', en: 'about 151 km' }],
          answer: 0,
          explain: { de: 'λ = c/f = 343 m/s / 440 Hz ≈ 0,78 m.', zh: 'λ = c/f = 343 m/s ÷ 440 Hz ≈ 0.78 m。', en: 'λ = c/f = 343 m/s ÷ 440 Hz ≈ 0.78 m.' }
        },
        {
          q: { de: 'Was transportiert eine Wasserwelle über den See?', zh: '水波在湖面上传递的是什么？', en: 'What does a water wave carry across a lake?' },
          options: [{ de: 'Energie', zh: '能量', en: 'Energy' }, { de: 'Wasser', zh: '水', en: 'Water' }, { de: 'Gar nichts', zh: '什么也不传递', en: 'Nothing at all' }],
          answer: 0,
          explain: { de: 'Die Wasserteilchen schwingen nur auf und ab (genauer: auf kleinen Kreisen) und bleiben im Mittel an ihrem Platz. Weitergegeben wird die Schwingung – also Energie. Ein Korken auf dem Wasser hüpft auf und ab, wandert aber nicht mit.', zh: '水的粒子只是上下振动（更准确地说是沿小圆周运动），平均来说留在原处。传递下去的是振动——也就是能量。水面上的软木塞只是上下跳动，并不随波前进。', en: 'The water particles only move up and down (more precisely: in small circles) and on average stay where they are. What is passed on is the oscillation – that is, energy. A cork on the water bobs up and down but does not travel along.' }
        },
        {
          q: { de: 'Man verdoppelt die Frequenz am Anfang eines Seils. Was passiert?', zh: '把绳子起端的频率加倍。会怎样？', en: 'You double the frequency at the start of a rope. What happens?' },
          options: [{ de: 'Die Wellenlänge halbiert sich, c bleibt gleich.', zh: '波长减半，c 不变。', en: 'The wavelength halves; c stays the same.' }, { de: 'Die Welle wird doppelt so schnell.', zh: '波速加倍。', en: 'The wave becomes twice as fast.' }, { de: 'Die Wellenlänge verdoppelt sich.', zh: '波长加倍。', en: 'The wavelength doubles.' }],
          answer: 0,
          explain: { de: 'Die Ausbreitungsgeschwindigkeit c hängt vom Seil ab (Spannung, Masse), nicht von der Frequenz. Aus c = λ · f folgt: doppelte Frequenz, halbe Wellenlänge.', zh: '传播速度 c 由绳子决定（张力、质量），与频率无关。由 c = λ · f 得：频率加倍，波长减半。', en: 'The wave speed c depends on the rope (tension, mass), not on the frequency. From c = λ · f: double the frequency, half the wavelength.' }
        }
      ]
    }
  ]
});
