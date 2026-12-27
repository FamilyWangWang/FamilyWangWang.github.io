/* S-C04 · Ultraschall / 超声波 / Ultrasound */
Lab.lesson({
  id: 'S-C04',
  requires: ['sims/echo.js', { src: 'sims/echo3d.js', module: true }],
  sim: () => Sims.echo3d({ mode: 'echo', s: 0.8, sig: 'us' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'echo', s: 0.8, temp: 20, sig: 'us', med: 'air', wall: 'hard', showSig: true, showMed: false, records: [], cols: ['med', 's', 'dt', 've'], locked: ['mode', 's', 'temp', 'sig', 'med', 'wall', 'fire', 'record'] },
      text: {
        de: '[[ultraschall]] ist Schall mit Frequenzen über 20 kHz – für Menschen unhörbar. Er breitet sich genauso aus wie hörbarer Schall, mit derselben Geschwindigkeit, und wird ebenso reflektiert.\n\nWeil die Wellenlänge sehr klein ist (bei 40 kHz in Luft: 343 m/s / 40 000 Hz ≈ 8,6 mm), werden auch kleine Gegenstände gut „gesehen“, und der Schall lässt sich als schmaler Strahl aussenden.\n\nHier sendet ein Ultraschall-Wandler (wie in einer Einparkhilfe) kurze 40-kHz-Pulse aus und empfängt das Echo.',
        zh: '[[ultraschall]]是频率高于 20 kHz 的声音——人耳听不到。它和能听到的声音一样传播，速度相同，也同样会被反射。\n\n因为它的波长很短（40 kHz 在空气中：343 m/s ÷ 40 000 Hz ≈ 8.6 mm），很小的物体也能被“看见”，而且声音可以集中成一束发出去。\n\n这里一个超声波探头（就像倒车雷达里的那种）发出很短的 40 kHz 脉冲，并接收回声。',
        en: '[[ultraschall]] is sound with frequencies above 20 kHz – inaudible to humans. It travels just like audible sound, at the same speed, and is reflected in the same way.\n\nBecause its wavelength is very small (at 40 kHz in air: 343 m/s / 40,000 Hz ≈ 8.6 mm), even small objects are "seen" well, and the sound can be sent out as a narrow beam.\n\nHere an ultrasonic transducer (as in a parking sensor) sends short 40 kHz pulses and receives the echo.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 's', 'temp', 'sig', 'med', 'wall'] },
      text: {
        de: 'Sende einen Ultraschallpuls und trage den Wert ein. Berechne daraus den Abstand zur Wand.',
        zh: '发出一个超声波脉冲并记录数据。由此算出到墙的距离。',
        en: 'Send an ultrasound pulse and record the value. Work out the distance to the wall from it.'
      },
      goal: s => s.records.some(r => r.med === 'air' && r.s === 0.8),
      done: {
        de: 'Δt = **4,66 ms**. s = v · Δt / 2 = 343,5 m/s · 0,00466 s / 2 = **0,80 m**. Genau so rechnet die Einparkhilfe – und piept umso schneller, je kleiner Δt wird.',
        zh: 'Δt = **4.66 ms**。s = v · Δt / 2 = 343.5 m/s × 0.00466 s ÷ 2 = **0.80 m**。倒车雷达就是这样计算的——Δt 越小，它的提示音响得越急。',
        en: 'Δt = **4.66 ms**. s = v · Δt / 2 = 343.5 m/s × 0.00466 s / 2 = **0.80 m**. That is exactly how a parking sensor calculates – and it beeps faster the smaller Δt gets.'
      }
    },
    {
      type: 'predict',
      sim: { s: 3, med: 'water', showMed: true, hideAxis: true, locked: ['mode', 's', 'temp', 'sig', 'med', 'wall', 'fire', 'record'] },
      text: {
        de: 'Jetzt liegt die Anordnung in einem langen Wassertank, die Wand steht 3 m entfernt. In Wasser ist der Schall 1480 m/s schnell. Wie lange braucht das Echo?',
        zh: '现在整套装置放在一个长水槽里，墙在 3 m 远处。声音在水中的速度是 1480 m/s。回声需要多长时间？',
        en: 'Now the set-up lies in a long water tank and the wall is 3 m away. In water sound travels at 1480 m/s. How long does the echo take?'
      },
      options: [
        { de: 'etwa 4 ms', zh: '大约 4 ms', en: 'about 4 ms' },
        { de: 'etwa 17 ms, wie in Luft', zh: '大约 17 ms，和在空气中一样', en: 'about 17 ms, as in air' },
        { de: 'etwa 2 ms', zh: '大约 2 ms', en: 'about 2 ms' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'temp', 'sig', 'wall'] },
      text: {
        de: 'Miss im Wasser bei **3 m** und bei **1,5 m** und trage beide Werte ein.',
        zh: '在水中分别在 **3 m** 和 **1.5 m** 处测量，并记录两个数值。',
        en: 'Measure in water at **3 m** and at **1.5 m** and record both values.'
      },
      goal: s => [3, 1.5].every(d => s.records.some(r => r.med === 'water' && r.s === d)),
      done: {
        de: '3 m: **4,05 ms**, 1,5 m: **2,03 ms**. v = 2 s / Δt ergibt etwa **1480 m/s** – mehr als viermal so schnell wie in Luft.',
        zh: '3 m：**4.05 ms**，1.5 m：**2.03 ms**。v = 2 s / Δt 算出约 **1480 m/s**——是空气中的四倍多。',
        en: '3 m: **4.05 ms**, 1.5 m: **2.03 ms**. v = 2 s / Δt gives about **1480 m/s** – more than four times as fast as in air.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**Anwendungen**\n\n<ul><li>[[echolot]]: Ein Schiff sendet Ultraschall zum Meeresgrund. Kommt das Echo nach 0,135 s zurück, ist das Wasser 1480 m/s · 0,135 s / 2 ≈ 100 m tief.</li><li>**Medizin**: Bei der Sonografie wird Ultraschall an Grenzflächen im Körper reflektiert; aus den Laufzeiten entsteht ein Bild, z. B. vom Baby im Mutterleib – ohne schädliche Strahlung.</li><li>**Tiere**: Fledermäuse orientieren sich mit Ultraschall-Rufen (bis über 100 kHz) und fangen so im Dunkeln Insekten; Delfine ebenso unter Wasser.</li><li>**Technik**: Einparkhilfen, Füllstandsmesser, Reinigungsbäder, Werkstoffprüfung (Risse in Bauteilen).</li></ul>',
        zh: '**应用**\n\n<ul><li>[[echolot]]：船向海底发出超声波。如果回声 0.135 s 后返回，水深就是 1480 m/s × 0.135 s ÷ 2 ≈ 100 m。</li><li>**医学**：做 B 超时，超声波在体内各组织的分界面上反射；由传播时间得到图像，例如母亲腹中的胎儿——没有有害的辐射。</li><li>**动物**：蝙蝠发出超声波叫声（可达 100 kHz 以上）来辨别方向，在黑暗中捕捉昆虫；海豚在水下也是这样。</li><li>**技术**：倒车雷达、液位计、超声波清洗、材料探伤（检查零件里的裂缝）。</li></ul>',
        en: '**Applications**\n\n<ul><li>[[echolot]]: a ship sends ultrasound to the sea floor. If the echo returns after 0.135 s, the water is 1480 m/s × 0.135 s / 2 ≈ 100 m deep.</li><li>**Medicine**: in sonography ultrasound is reflected at boundaries inside the body; the travel times build an image, e.g. of a baby in the womb – without harmful radiation.</li><li>**Animals**: bats find their way with ultrasound calls (up to over 100 kHz) and catch insects in the dark; dolphins do the same under water.</li><li>**Technology**: parking sensors, level gauges, cleaning baths, material testing (cracks in parts).</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[ultraschall]]: Schall über 20 kHz, unhörbar; gleiche Geschwindigkeit wie hörbarer Schall.</li><li>Abstandsmessung mit dem Echo: **s = v · Δt / 2**.</li><li>In Wasser: v = 1480 m/s ([[echolot]]).</li><li>Wegen der kleinen Wellenlänge lassen sich auch kleine Dinge abbilden – Sonografie, Werkstoffprüfung.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[ultraschall]]：频率高于 20 kHz 的声音，人耳听不到；速度和能听到的声音相同。</li><li>用回声测距：**s = v · Δt / 2**。</li><li>水中：v = 1480 m/s（[[echolot]]）。</li><li>由于波长很短，小物体也能成像——B 超、材料探伤。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[ultraschall]]: sound above 20 kHz, inaudible; same speed as audible sound.</li><li>Measuring distance with the echo: **s = v · Δt / 2**.</li><li>In water: v = 1480 m/s ([[echolot]]).</li><li>Because of the small wavelength even small things can be imaged – sonography, material testing.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Echolot empfängt das Echo nach 0,4 s. Wie tief ist das Meer?', zh: '回声测深仪在 0.4 s 后接收到回声。海有多深？', en: 'An echo sounder receives the echo after 0.4 s. How deep is the sea?' },
          options: [{ de: '296 m', zh: '296 m', en: '296 m' }, { de: '592 m', zh: '592 m', en: '592 m' }, { de: '68 m', zh: '68 m', en: '68 m' }],
          answer: 0,
          explain: { de: 's = 1480 m/s · 0,4 s / 2 = 296 m.', zh: 's = 1480 m/s × 0.4 s ÷ 2 = 296 m。', en: 's = 1480 m/s × 0.4 s / 2 = 296 m.' }
        },
        {
          q: { de: 'Warum hört man eine Einparkhilfe nicht direkt, nur ihr Warnpiepen?', zh: '为什么听不到倒车雷达本身发出的声音，只能听到它的提示音？', en: 'Why can\'t you hear a parking sensor itself, only its warning beep?' },
          options: [{ de: 'Sie sendet Ultraschall über 20 kHz.', zh: '它发出的是高于 20 kHz 的超声波。', en: 'It sends ultrasound above 20 kHz.' }, { de: 'Sie sendet Licht.', zh: '它发出的是光。', en: 'It sends light.' }, { de: 'Ihr Schall ist zu langsam.', zh: '它的声音太慢了。', en: 'Its sound is too slow.' }],
          answer: 0,
          explain: { de: 'Die Sensoren senden Ultraschall (meist etwa 40 kHz) – über unserer Hörgrenze von 20 kHz. Ultraschall ist genauso schnell wie hörbarer Schall. Das Piepen ist ein eigener, hörbarer Warnton.', zh: '传感器发出超声波（通常约 40 kHz）——高于我们 20 kHz 的听觉上限。超声波和可听声传播得一样快。我们听到的“嘀嘀”声是另外发出的、可以听见的提示音。', en: 'The sensors send out ultrasound (usually about 40 kHz) – above our hearing limit of 20 kHz. Ultrasound is just as fast as audible sound. The beeping is a separate, audible warning tone.' }
        },
        {
          q: { de: 'Welche Wellenlänge hat 40-kHz-Ultraschall in Luft (343 m/s)?', zh: '40 kHz 的超声波在空气中（343 m/s）的波长是多少？', en: 'What is the wavelength of 40 kHz ultrasound in air (343 m/s)?' },
          options: [{ de: 'etwa 8,6 mm', zh: '大约 8.6 mm', en: 'about 8.6 mm' }, { de: 'etwa 8,6 m', zh: '大约 8.6 m', en: 'about 8.6 m' }, { de: 'etwa 86 cm', zh: '大约 86 cm', en: 'about 86 cm' }],
          answer: 0,
          explain: { de: 'λ = c / f = 343 m/s : 40 000 Hz ≈ 0,0086 m = 8,6 mm.', zh: 'λ = c / f = 343 m/s ÷ 40 000 Hz ≈ 0.0086 m = 8.6 mm。', en: 'λ = c / f = 343 m/s ÷ 40 000 Hz ≈ 0.0086 m = 8.6 mm.' }
        }
      ]
    }
  ]
});
