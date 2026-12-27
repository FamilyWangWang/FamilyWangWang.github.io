/* S-C03 · Lärm und Lärmschutz / 噪声与防护 / Noise and noise protection */
Lab.lesson({
  id: 'S-C03',
  requires: ['sims/noise.js', { src: 'sims/noise3d.js', module: true }],
  sim: () => Sims.noise3d({ n: 1, r: 1, prot: 'none' }),
  steps: [
    {
      type: 'explain',
      sim: { n: 1, r: 1, prot: 'none', prots: ['none'], records: [], locked: ['n', 'r', 'prot', 'record'] },
      text: {
        de: '[[laerm]] ist Schall, der stört oder schadet. Wie laut ein Schall ist, gibt der [[schallpegel]] in [[dezibel]] (dB) an. Die Skala links zeigt einige Beispiele. Ab etwa 85 dB wird das Gehör geschädigt, wenn man den Lärm lange und oft hört; ab etwa 120 dB tut Schall weh ([[schmerzgrenze]]).\n\nUnser Versuch findet auf einer großen Wiese statt – es gibt keine Wände in der Nähe, die den Schall zurückwerfen. Ein Lautsprecher erzeugt in 1 m Abstand 90 dB. Ein [[schallpegelmesser]] im Ohr eines Kunstkopfs misst den Pegel.',
        zh: '[[laerm]]是干扰人或有害的声音。声音有多响，用以[[dezibel]]（dB）为单位的[[schallpegel]]来表示。左边的刻度给出了一些例子。如果长时间、经常听约 85 dB 以上的声音，听力就会受损；约 120 dB 以上，声音会让人感到疼痛（[[schmerzgrenze]]）。\n\n我们的实验在一大片草地上进行——附近没有会反射声音的墙。一个扬声器在 1 m 处产生 90 dB 的声音。人头模型耳朵里的[[schallpegelmesser]]测量声级。',
        en: '[[laerm]] is sound that disturbs or harms. How loud a sound is, is given by the [[schallpegel]] in [[dezibel]] (dB). The scale on the left shows some examples. From about 85 dB, hearing is damaged if you hear the noise for a long time and often; from about 120 dB sound hurts ([[schmerzgrenze]]).\n\nOur experiment takes place on a large meadow – there are no walls nearby to throw the sound back. A loudspeaker produces 90 dB at a distance of 1 m. A [[schallpegelmesser]] in the ear of a dummy head measures the level.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['r', 'L'], locked: ['n', 'prot'] },
      text: {
        de: 'Miss den Schallpegel in **1 m, 2 m und 4 m** Abstand und trage die Werte ein.',
        zh: '在 **1 m、2 m 和 4 m** 处测量声级并记录。',
        en: 'Measure the sound level at **1 m, 2 m and 4 m** and record the values.'
      },
      goal: s => [1, 2, 4].every(r => s.records.some(x => x.n === 1 && x.prot === 'none' && x.r === r)),
      done: {
        de: '90,0 dB, 84,0 dB, 78,0 dB: **Jede Verdopplung des Abstands senkt den Pegel um 6 dB.** Der Schall verteilt sich auf eine immer größere Fläche.',
        zh: '90.0 dB、84.0 dB、78.0 dB：**距离每增加一倍，声级降低 6 dB。**声音分布到越来越大的面积上。',
        en: '90.0 dB, 84.0 dB, 78.0 dB: **every doubling of the distance lowers the level by 6 dB.** The sound spreads over a larger and larger area.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['n', 'r', 'prot', 'record'] },
      text: {
        de: 'Welchen Pegel misst man in **8 m** Abstand (ein Lautsprecher, Wiese ohne Wände)?',
        zh: '在 **8 m** 处测得的声级是多少（一个扬声器，草地上没有墙）？',
        en: 'What level do you measure at a distance of **8 m** (one loudspeaker, meadow without walls)?'
      },
      options: [
        { de: 'etwa 72 dB', zh: '约 72 dB', en: 'about 72 dB' },
        { de: 'etwa 45 dB (die Hälfte von 90 dB)', zh: '约 45 dB（90 dB 的一半）', en: 'about 45 dB (half of 90 dB)' },
        { de: 'etwa 11 dB (90 dB / 8)', zh: '约 11 dB（90 dB 除以 8）', en: 'about 11 dB (90 dB divided by 8)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['r', 'L'], locked: ['n', 'prot'] },
      text: {
        de: 'Prüfe es: Miss in **8 m** Abstand.',
        zh: '检验一下：在 **8 m** 处测量。',
        en: 'Check it: measure at **8 m**.'
      },
      goal: s => s.records.some(x => x.n === 1 && x.prot === 'none' && x.r === 8),
      done: {
        de: '71,9 dB – dreimal verdoppelt, also 3 · 6 dB weniger. Der Pegel in dB halbiert sich **nicht**, wenn die Lautstärke abnimmt: Die dB-Skala ist eine logarithmische Skala.',
        zh: '71.9 dB——距离加倍了三次，所以少了 3 × 6 dB。声音变弱时，以 dB 表示的声级**不是**减半：dB 刻度是对数刻度。',
        en: '71.9 dB – doubled three times, so 3 × 6 dB less. The level in dB does **not** halve when the sound gets weaker: the dB scale is a logarithmic scale.'
      }
    },
    {
      type: 'predict',
      sim: { r: 1, locked: ['n', 'r', 'prot', 'record'] },
      text: {
        de: 'Jetzt wird ein **zweiter, gleicher** Lautsprecher dicht neben den ersten gestellt; beide rauschen gleichzeitig gleich laut, aber unabhängig voneinander (wie zwei Maschinen). Welchen Pegel misst man in 1 m Abstand?',
        zh: '现在在第一个扬声器旁边紧挨着放**第二个相同的**扬声器，两个同时发出同样响的噪声，但彼此独立（就像两台机器）。在 1 m 处测得的声级是多少？',
        en: 'Now a **second, identical** loudspeaker is put right next to the first; both give off equally loud noise at the same time, but independently of each other (like two machines). What level do you measure at 1 m?'
      },
      options: [
        { de: 'etwa 93 dB', zh: '约 93 dB', en: 'about 93 dB' },
        { de: '180 dB', zh: '180 dB', en: '180 dB' },
        { de: '90 dB – es bleibt gleich', zh: '90 dB——不变', en: '90 dB – it stays the same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['n', 'r', 'L'], locked: ['r', 'prot'] },
      text: {
        de: 'Prüfe es mit **zwei** Lautsprechern in 1 m Abstand.',
        zh: '用**两个**扬声器在 1 m 处检验。',
        en: 'Check it with **two** loudspeakers at 1 m.'
      },
      goal: s => s.records.some(x => x.n === 2 && x.r === 1 && x.prot === 'none'),
      done: {
        de: '93,0 dB. Doppelte Schallleistung bedeutet nur **3 dB mehr** – nicht das Doppelte. Umgekehrt: Wer den Pegel um 3 dB senkt, hat die Schallleistung schon halbiert.',
        zh: '93.0 dB。声功率加倍，声级只增加 **3 dB**——而不是加倍。反过来说：把声级降低 3 dB，就已经把声功率减半了。',
        en: '93.0 dB. Twice the sound power means only **3 dB more** – not twice as much. The other way round: lowering the level by 3 dB already halves the sound power.'
      }
    },
    {
      type: 'task',
      sim: { n: 2, r: 2, prots: ['none', 'wall', 'muffs'], cols: ['n', 'r', 'prot', 'L'], locked: ['n'] },
      text: {
        de: 'Zwei Lautsprecher, 2 m: 87 dB – auf Dauer gefährlich. Probiere die Schutzmaßnahmen in 2 m Abstand aus: Miss mit der **Lärmschutzwand** (sie dämpft hier um 15 dB) und mit **Gehörschutz** (25 dB).',
        zh: '两个扬声器，2 m：87 dB——长期听很危险。在 2 m 处试一试防护措施：分别在有**隔音墙**（这里减弱 15 dB）和戴**护耳器**（25 dB）时测量。',
        en: 'Two loudspeakers, 2 m: 87 dB – dangerous over time. Try the protective measures at 2 m: measure with the **noise barrier** (here it damps by 15 dB) and with **ear defenders** (25 dB).'
      },
      goal: s => ['wall', 'muffs'].every(p => s.records.some(x => x.prot === p && x.n === 2 && x.r === 2)),
      done: {
        de: 'Wand: 72,0 dB, Gehörschutz: 62,0 dB – beide unter der Gefahrengrenze von 85 dB. Lärmschutz hat drei Möglichkeiten: **an der Quelle** (leisere Geräte), **auf dem Weg** (Abstand, Wände, Schallschutzfenster) und **am Ohr** (Gehörschutz).',
        zh: '隔音墙：72.0 dB，护耳器：62.0 dB——都低于 85 dB 的危险界限。防噪声有三个途径：**在声源处**（更安静的设备）、**在传播途中**（距离、墙、隔音窗）和**在人耳处**（护耳器）。',
        en: 'Wall: 72.0 dB, ear defenders: 62.0 dB – both below the danger limit of 85 dB. Noise protection has three options: **at the source** (quieter machines), **on the way** (distance, walls, soundproof windows) and **at the ear** (ear defenders).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Du stehst im Freien (keine Wände in der Nähe) in 10 m Abstand von einer Schallquelle und misst 70 dB. Dann gehst du auf 20 m Abstand. Was misst du?', zh: '你在室外（附近没有墙）离声源 10 m，测得 70 dB。然后你走到离声源 20 m 处。测得多少？', en: 'You stand outdoors (no walls nearby) 10 m from a sound source and measure 70 dB. Then you move to 20 m. What do you measure?' },
          options: [{ de: 'etwa 64 dB', zh: '约 64 dB', en: 'about 64 dB' }, { de: '35 dB', zh: '35 dB', en: '35 dB' }, { de: 'etwa 67 dB', zh: '约 67 dB', en: 'about 67 dB' }],
          answer: 0,
          explain: { de: 'Im freien Feld senkt jede Verdopplung des Abstands den Pegel um 6 dB: 10 m → 20 m ergibt 70 dB − 6 dB = 64 dB. Der Pegel halbiert sich nicht.', zh: '在自由声场中，距离每加倍一次，声级降低 6 dB：10 m → 20 m 得 70 dB − 6 dB = 64 dB。声级并不是减半。', en: 'In the open, each doubling of distance lowers the level by 6 dB: 10 m → 20 m gives 70 dB − 6 dB = 64 dB. The level does not halve.' }
        },
        {
          q: { de: 'Zwei gleiche Maschinen erzeugen am selben Ort jede für sich 80 dB. Wie laut sind beide zusammen dort?', zh: '两台相同的机器在同一地点各自产生 80 dB。两台一起工作时那里的声级是多少？', en: 'Two identical machines each produce 80 dB at the same place on their own. How loud are both together there?' },
          options: [{ de: 'etwa 83 dB', zh: '约 83 dB', en: 'about 83 dB' }, { de: '160 dB', zh: '160 dB', en: '160 dB' }, { de: '80 dB', zh: '80 dB', en: '80 dB' }],
          answer: 0,
          explain: { de: 'Zwei unabhängige, gleich laute Quellen geben die doppelte Schallleistung. Doppelte Leistung bedeutet nur 3 dB mehr: 80 dB + 3 dB = 83 dB. Dezibel addiert man nicht einfach.', zh: '两个相互独立、同样响的声源，声功率加倍。功率加倍只增加 3 dB：80 dB + 3 dB = 83 dB。分贝不能直接相加。', en: 'Two independent, equally loud sources give double the sound power. Double the power means only 3 dB more: 80 dB + 3 dB = 83 dB. Decibels are not simply added.' }
        },
        {
          q: { de: 'Ab welchem Schallpegel schadet Lärm dem Gehör, wenn man ihn lange und oft hört?', zh: '长时间、经常听的话，多高的声级会损伤听力？', en: 'From what sound level does noise damage your hearing if you hear it for a long time and often?' },
          options: [{ de: 'ab etwa 85 dB', zh: '约 85 dB 以上', en: 'from about 85 dB' }, { de: 'ab etwa 30 dB', zh: '约 30 dB 以上', en: 'from about 30 dB' }, { de: 'erst ab etwa 140 dB', zh: '要到约 140 dB 以上', en: 'only from about 140 dB' }],
          answer: 0,
          explain: { de: 'Ab etwa 85 dB kann Lärm, den man lange und oft hört, die Sinneszellen im Innenohr dauerhaft schädigen. 30 dB ist sehr leise; ab etwa 120 dB tut Schall weh, und schon lange davor ist er schädlich.', zh: '大约 85 dB 起，长时间、经常听到的噪声会永久损伤内耳的感觉细胞。30 dB 非常安静；大约 120 dB 起声音就会让人疼痛，而在此之前很久就已经有害了。', en: 'From about 85 dB, noise heard long and often can permanently damage the sensory cells in the inner ear. 30 dB is very quiet; from about 120 dB sound hurts, and it is harmful long before that.' }
        }
      ]
    }
  ]
});
