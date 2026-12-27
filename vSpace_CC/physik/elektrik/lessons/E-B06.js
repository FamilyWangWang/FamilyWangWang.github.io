/* E-B06 · Widerstand und ohmsches Gesetz / 电阻与欧姆定律 / Resistance and Ohm's law */
Lab.lesson({
  id: 'E-B06',
  requires: ['sims/ohm.js', { src: 'sims/ohm3d.js', module: true }],
  sim: () => Sims.ohm3d({ comp: 'r100', U: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { comp: 'r100', U: 0, records: [], locked: ['comp', 'U', 'record'] },
      text: {
        de: 'Je höher die [[spannung]], desto mehr Strom fließt – aber wie genau hängen Spannung und [[stromstaerke]] zusammen?\n\nEin Netzgerät liefert eine einstellbare Spannung von 0 bis 12 V. Ein [[amperemeter]] ist **in Reihe** geschaltet, es misst den Strom durch das Bauteil. Ein [[voltmeter]] ist **parallel** zum Bauteil geschaltet, es misst die Spannung am Bauteil.\n\nAuf dem Halter steckt zuerst ein Widerstand (ein Bauteil, das den Strom bremst).',
        zh: '[[spannung]]越高，电流就越大——但电压和[[stromstaerke]]之间到底是什么关系呢？\n\n电源可以输出 0 到 12 V 的可调电压。[[amperemeter]]**串联**在电路中，测量通过元件的电流。[[voltmeter]]和元件**并联**，测量元件两端的电压。\n\n支架上先插着一个电阻（一种阻碍电流的元件）。',
        en: 'The higher the [[spannung]], the more current flows – but how exactly are voltage and [[stromstaerke]] related?\n\nA power supply gives an adjustable voltage from 0 to 12 V. An [[amperemeter]] is connected **in series**; it measures the current through the component. A [[voltmeter]] is connected **in parallel** with the component; it measures the voltage across it.\n\nFirst, a resistor (a component that holds back the current) sits in the holder.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['comp'] },
      text: {
        de: 'Stelle nacheinander mindestens **fünf verschiedene Spannungen** ein (z. B. 2, 4, 6, 8 und 12 V; Drehknopf ziehen oder Schieberegler) und trage jedes Mal die Messwerte ein.',
        zh: '依次调出至少**五个不同的电压**（例如 2、4、6、8 和 12 V；拖动旋钮或使用滑块），每次都记录数据。',
        en: 'Set at least **five different voltages** one after the other (e.g. 2, 4, 6, 8 and 12 V; drag the knob or use the slider) and record the values each time.'
      },
      goal: s => new Set(s.records.filter(r => r.comp === 'r100' && r.U > 0).map(r => r.U)).size >= 5,
      done: {
        de: '2 V → 20 mA, 4 V → 40 mA, … 12 V → 120 mA: Doppelte Spannung – doppelter Strom. Die Messpunkte liegen auf einer **Geraden durch den Ursprung**: I ~ U. In der Tabelle ist U / I immer gleich: **100 Ω**.',
        zh: '2 V → 20 mA，4 V → 40 mA，……，12 V → 120 mA：电压加倍，电流也加倍。测量点落在一条**过原点的直线**上：I ∝ U。表格中 U / I 始终相同：**100 Ω**。',
        en: '2 V → 20 mA, 4 V → 40 mA, … 12 V → 120 mA: twice the voltage – twice the current. The points lie on a **straight line through the origin**: I ∝ U. In the table U / I is always the same: **100 Ω**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['comp', 'record'] },
      text: {
        de: 'Der Quotient aus Spannung und Stromstärke heißt [[widerstand]]:\n\n<span class="formula">R = U / I</span>\n\nEinheit: **1 Ω = 1 V / 1 A** ([[ohm]]). Ein Widerstand von 100 Ω lässt bei 1 V einen Strom von 10 mA fließen.\n\nIst R bei allen Spannungen gleich, gilt das [[ohmsches_gesetz|ohmsche Gesetz]]:\n\n<span class="formula">I ~ U    bzw.    U = R · I</span>\n\nDas gilt für Metalldrähte, solange sich ihre Temperatur nicht ändert.',
        zh: '电压与电流之比叫做[[widerstand]]：\n\n<span class="formula">R = U / I</span>\n\n单位：**1 Ω = 1 V / 1 A**（[[ohm]]）。100 Ω 的电阻在 1 V 电压下通过 10 mA 的电流。\n\n如果在各种电压下 R 都相同，就满足[[ohmsches_gesetz]]：\n\n<span class="formula">I ∝ U    即    U = R · I</span>\n\n只要温度不变，金属导线就遵从这个规律。',
        en: 'The ratio of voltage to current is called the [[widerstand]]:\n\n<span class="formula">R = U / I</span>\n\nUnit: **1 Ω = 1 V / 1 A** ([[ohm]]). A 100 Ω resistor lets a current of 10 mA flow at 1 V.\n\nIf R is the same at all voltages, [[ohmsches_gesetz]] holds:\n\n<span class="formula">I ∝ U    or    U = R · I</span>\n\nThis is true for metal wires as long as their temperature does not change.'
      }
    },
    {
      type: 'predict',
      sim: { comp: 'r50', U: 0, locked: ['comp', 'U', 'record'] },
      text: {
        de: 'Jetzt steckt ein Widerstand mit **50 Ω** im Halter. Wie groß ist der Strom bei 12 V?',
        zh: '现在支架上换成了一个 **50 Ω** 的电阻。在 12 V 时电流是多少？',
        en: 'Now a **50 Ω** resistor sits in the holder. How large is the current at 12 V?'
      },
      options: [
        { de: '240 mA', zh: '240 mA', en: '240 mA' },
        { de: '120 mA', zh: '120 mA', en: '120 mA' },
        { de: '60 mA', zh: '60 mA', en: '60 mA' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['comp'] },
      text: {
        de: 'Miss mit dem 50-Ω-Widerstand bei mindestens **drei** Spannungen und trage die Werte ein.',
        zh: '用 50 Ω 的电阻在至少**三个**电压下测量，并记录数据。',
        en: 'Measure with the 50 Ω resistor at at least **three** voltages and record the values.'
      },
      goal: s => new Set(s.records.filter(r => r.comp === 'r50' && r.U > 0).map(r => r.U)).size >= 3,
      done: {
        de: 'Bei gleicher Spannung fließt doppelt so viel Strom (12 V → 240 mA). Die Gerade ist doppelt so steil. Je **kleiner** der Widerstand, desto **steiler** die [[kennlinie]].',
        zh: '在相同电压下，电流是原来的两倍（12 V → 240 mA）。直线的倾斜程度也是两倍。电阻越**小**，[[kennlinie]]越**陡**。',
        en: 'At the same voltage twice as much current flows (12 V → 240 mA). The line is twice as steep. The **smaller** the resistance, the **steeper** the [[kennlinie]].'
      }
    },
    {
      type: 'predict',
      sim: { comp: 'lamp', U: 0, locked: ['comp', 'U', 'record'] },
      text: {
        de: 'Jetzt steckt eine kleine Glühlampe im Halter. Ihr Glühdraht wird mit steigender Spannung immer heißer. Bleibt U / I gleich?',
        zh: '现在支架上换成了一个小灯泡。电压升高时，灯丝会越来越热。U / I 会保持不变吗？',
        en: 'Now a small bulb sits in the holder. Its filament gets hotter and hotter as the voltage rises. Does U / I stay the same?'
      },
      options: [
        { de: 'Nein, der Widerstand wird größer.', zh: '不会，电阻变大。', en: 'No, the resistance increases.' },
        { de: 'Ja, wie beim Widerstand.', zh: '会，和电阻一样。', en: 'Yes, as for the resistor.' },
        { de: 'Nein, der Widerstand wird kleiner.', zh: '不会，电阻变小。', en: 'No, the resistance decreases.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['comp'] },
      text: {
        de: 'Miss die Lampe bei mindestens **vier** Spannungen, darunter eine kleine (1 oder 2 V) und 12 V. Beobachte dabei den Glühdraht.',
        zh: '在至少**四个**电压下测量灯泡，其中包括一个较小的电压（1 或 2 V）和 12 V。同时观察灯丝。',
        en: 'Measure the bulb at at least **four** voltages, including a small one (1 or 2 V) and 12 V. Watch the filament.'
      },
      goal: s => { const us = new Set(s.records.filter(r => r.comp === 'lamp' && r.U > 0).map(r => r.U)); return us.size >= 4 && us.has(12) && (us.has(1) || us.has(2)); },
      done: {
        de: 'Die Kennlinie der Lampe ist **gekrümmt**: Bei 1 V ist R = 39 Ω, bei 6 V 88 Ω, bei 12 V schon 120 Ω. Je heißer der Glühdraht, desto größer sein Widerstand. Für die Lampe gilt das ohmsche Gesetz also **nicht** – R = U / I kann man trotzdem für jeden Punkt berechnen.',
        zh: '灯泡的伏安特性曲线是**弯曲**的：1 V 时 R = 39 Ω，6 V 时 88 Ω，12 V 时已达到 120 Ω。灯丝越热，电阻越大。所以灯泡**不**遵从欧姆定律——不过对每一个点仍然可以算出 R = U / I。',
        en: 'The bulb\'s characteristic curve is **bent**: at 1 V R = 39 Ω, at 6 V 88 Ω, at 12 V already 120 Ω. The hotter the filament, the greater its resistance. So Ohm\'s law does **not** hold for the bulb – but R = U / I can still be worked out for every point.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[widerstand]]: **R = U / I**, Einheit 1 Ω = 1 V/A.</li><li>[[ohmsches_gesetz]]: Bei konstanter Temperatur ist I ~ U; die [[kennlinie]] ist eine Gerade durch den Ursprung.</li><li>Kleiner Widerstand → steile Kennlinie, großer Widerstand → flache Kennlinie.</li><li>Bei einer Glühlampe steigt R mit der Temperatur; ihre Kennlinie ist gekrümmt.</li><li>Amperemeter in Reihe, Voltmeter parallel zum Bauteil.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[widerstand]]：**R = U / I**，单位 1 Ω = 1 V/A。</li><li>[[ohmsches_gesetz]]：温度不变时 I ∝ U；[[kennlinie]]是一条过原点的直线。</li><li>电阻小 → 特性曲线陡；电阻大 → 特性曲线平。</li><li>灯泡的电阻随温度升高而增大；它的特性曲线是弯曲的。</li><li>电流表与元件串联，电压表与元件并联。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[widerstand]]: **R = U / I**, unit 1 Ω = 1 V/A.</li><li>[[ohmsches_gesetz]]: at constant temperature I ∝ U; the [[kennlinie]] is a straight line through the origin.</li><li>Small resistance → steep line, large resistance → flat line.</li><li>In a bulb R rises with temperature; its curve is bent.</li><li>Ammeter in series, voltmeter in parallel with the component.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'An einem Bauteil liegen 6 V, es fließen 0,3 A. Wie groß ist sein Widerstand?', zh: '某元件两端电压为 6 V，通过的电流为 0.3 A。它的电阻是多少？', en: 'A component has 6 V across it and 0.3 A flowing through it. What is its resistance?' },
          options: [{ de: '20 Ω', zh: '20 Ω', en: '20 Ω' }, { de: '1,8 Ω', zh: '1.8 Ω', en: '1.8 Ω' }, { de: '0,05 Ω', zh: '0.05 Ω', en: '0.05 Ω' }],
          answer: 0,
          explain: { de: 'R = U / I = 6 V : 0,3 A = 20 Ω.', zh: 'R = U / I = 6 V ÷ 0.3 A = 20 Ω。', en: 'R = U / I = 6 V ÷ 0.3 A = 20 Ω.' }
        },
        {
          q: { de: 'Welcher Strom fließt durch einen Widerstand von 1 kΩ bei 9 V?', zh: '1 kΩ 的电阻接在 9 V 电压上，通过的电流是多少？', en: 'What current flows through a 1 kΩ resistor at 9 V?' },
          options: [{ de: '9 mA', zh: '9 mA', en: '9 mA' }, { de: '9 A', zh: '9 A', en: '9 A' }, { de: '0,9 mA', zh: '0.9 mA', en: '0.9 mA' }],
          answer: 0,
          explain: { de: 'I = U / R = 9 V : 1000 Ω = 0,009 A = 9 mA.', zh: 'I = U / R = 9 V ÷ 1000 Ω = 0.009 A = 9 mA。', en: 'I = U / R = 9 V ÷ 1000 Ω = 0.009 A = 9 mA.' }
        },
        {
          q: { de: 'Wie wird ein Voltmeter angeschlossen?', zh: '电压表应该怎样连接？', en: 'How is a voltmeter connected?' },
          options: [{ de: 'Parallel zum Bauteil', zh: '与元件并联', en: 'In parallel with the component' }, { de: 'In Reihe mit dem Bauteil', zh: '与元件串联', en: 'In series with the component' }, { de: 'Direkt an die Steckdose', zh: '直接接到插座上', en: 'Straight into the mains socket' }],
          answer: 0,
          explain: { de: 'Parallel zum Bauteil: Das Voltmeter vergleicht die beiden Anschlüsse des Bauteils. In Reihe eingebaut würde es den Stromkreis praktisch unterbrechen, weil es einen sehr großen Widerstand hat.', zh: '与元件并联：电压表比较的是元件两端。如果串联接入，因为它的电阻很大，电路几乎就被断开了。', en: 'In parallel with the component: the voltmeter compares the two terminals of the component. Built in series it would practically break the circuit, because it has a very large resistance.' }
        },
        {
          q: { de: 'Die Kennlinie eines Bauteils ist eine Gerade durch den Ursprung. Was bedeutet das?', zh: '某元件的伏安特性曲线是一条过原点的直线。这说明什么？', en: 'The characteristic curve of a component is a straight line through the origin. What does that mean?' },
          options: [{ de: 'Sein Widerstand ist konstant – es gilt das ohmsche Gesetz.', zh: '它的电阻不变——遵从欧姆定律。', en: 'Its resistance is constant – Ohm\'s law holds.' }, { de: 'Sein Widerstand wächst mit der Spannung.', zh: '它的电阻随电压增大。', en: 'Its resistance grows with the voltage.' }, { de: 'Es fließt kein Strom.', zh: '没有电流通过。', en: 'No current flows.' }],
          answer: 0,
          explain: { de: 'Eine Ursprungsgerade heißt I ∝ U: Doppelte Spannung, doppelter Strom. Der Quotient R = U / I bleibt also gleich – das ist das ohmsche Gesetz. Bei einer Glühlampe wird die Kennlinie dagegen flacher, weil ihr Widerstand mit der Temperatur steigt.', zh: '过原点的直线表示 I ∝ U：电压加倍，电流也加倍。所以比值 R = U / I 不变——这就是欧姆定律。而白炽灯的特性曲线会越来越平，因为它的电阻随温度升高而增大。', en: 'A straight line through the origin means I ∝ U: double the voltage, double the current. So the ratio R = U / I stays the same – that is Ohm\'s law. For a filament lamp, by contrast, the curve flattens, because its resistance rises with temperature.' }
        }
      ]
    }
  ]
});
