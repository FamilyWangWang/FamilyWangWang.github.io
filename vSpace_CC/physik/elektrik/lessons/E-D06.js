/* E-D06 · Induktionsgesetz und lenzsche Regel / 法拉第电磁感应定律与楞次定律 / Faraday law and Lenz rule */
Lab.lesson({
  id: 'E-D06',
  requires: ['sims/emlab.js', { src: 'sims/emlab3d.js', module: true }],
  sim: () => Sims.emlab3d({ mode: 'ramp', modes: ['ramp'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'ramp', modes: ['ramp'], N: 300, A: 8, tr: 0.1, wave: 'tri', records: [], locked: ['N', 'A', 'tr', 'wave', 'record'] },
      text: {
        de: 'Du weißt schon: Ändert sich das Magnetfeld in einer Spule, wird eine Spannung induziert. Jetzt wird das genau gemessen.\n\nDer [[magnetischer_fluss|magnetische Fluss]] durch eine Fläche A, die das Feld B senkrecht durchsetzt, ist Φ = B · A (Einheit: 1 [[weber]] = 1 T·m²).\n\nIn der langen, durchsichtigen Feldspule (2000 Windungen pro Meter) herrscht ein homogenes Feld B = μ₀ · n · I, bei 1 A sind das 2,51 mT. Der Funktionsgenerator lässt den Strom **gleichmäßig** von 0 auf 1 A steigen und wieder sinken. In der Mitte der Feldspule steckt eine kleine Induktionsspule (Achse parallel zum Feld). Das Oszilloskop zeigt oben den Strom, unten die induzierte Spannung.',
        zh: '你已经知道：线圈中的磁场发生变化时，会产生感应电压。现在来精确地测量它。\n\n磁场 B 垂直穿过面积 A 时，穿过这个面的[[magnetischer_fluss]]为 Φ = B · A（单位：1 [[weber]] = 1 T·m²）。\n\n在长长的透明螺线管（每米 2000 匝）中有匀强磁场 B = μ₀ · n · I，电流为 1 A 时是 2.51 mT。函数发生器使电流**均匀地**从 0 上升到 1 A，再降回去。螺线管中间放着一个小的感应线圈（轴线与磁场平行）。示波器上方显示电流，下方显示感应电压。',
        en: 'You already know: if the magnetic field in a coil changes, a voltage is induced. Now this is measured exactly.\n\nThe [[magnetischer_fluss]] through an area A that the field B crosses at right angles is Φ = B · A (unit: 1 [[weber]] = 1 T·m²).\n\nInside the long, transparent field coil (2000 turns per metre) there is a uniform field B = μ₀ · n · I, 2.51 mT at 1 A. The function generator makes the current rise **steadily** from 0 to 1 A and fall again. In the middle of the field coil sits a small induction coil (axis parallel to the field). The oscilloscope shows the current at the top and the induced voltage at the bottom.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['N', 'A', 'tr', 'Uind'], locked: ['A', 'tr', 'wave'] },
      text: {
        de: 'Während der Strom gleichmäßig steigt, ist die induzierte Spannung **konstant**; beim Sinken ist sie genauso groß, aber umgekehrt gepolt. Miss jetzt mit A = 8 cm² und einer Anstiegszeit von 0,1 s die Spannung für **N = 100, 200 und 300** Windungen.',
        zh: '电流均匀上升时，感应电压**保持不变**；电流下降时，电压大小相同，但极性相反。现在在 A = 8 cm²、上升时间 0.1 s 的条件下，分别测量 **N = 100、200 和 300** 匝时的电压。',
        en: 'While the current rises steadily, the induced voltage is **constant**; while it falls, the voltage is just as large but reversed. Now, with A = 8 cm² and a rise time of 0.1 s, measure the voltage for **N = 100, 200 and 300** turns.'
      },
      goal: s => [100, 200, 300].every(n => s.records.some(r => r.N === n && r.A === 8 && r.tr === 0.1 && r.wave === 'tri')),
      done: {
        de: '2,01 mV, 4,02 mV, 6,03 mV: **U ∝ N**. Jede Windung liefert denselben Beitrag; die Windungen sind hintereinandergeschaltet, ihre Spannungen addieren sich.',
        zh: '2.01 mV、4.02 mV、6.03 mV：**U ∝ N**。每一匝提供相同的贡献；各匝是串联的，电压相加。',
        en: '2.01 mV, 4.02 mV, 6.03 mV: **U ∝ N**. Every turn contributes the same amount; the turns are in series, so their voltages add up.'
      }
    },
    {
      type: 'predict',
      sim: { N: 300, A: 4, locked: ['N', 'A', 'tr', 'wave', 'record'] },
      text: {
        de: 'N = 300, Anstiegszeit 0,1 s. Statt der Spule mit A = 4 cm² Querschnitt nimmt man eine mit dreifacher Fläche, A = 12 cm². Beide liegen ganz im homogenen Feld. Wie ändert sich die Spannung?',
        zh: 'N = 300，上升时间 0.1 s。把横截面积 A = 4 cm² 的线圈换成面积为它三倍的线圈，A = 12 cm²。两个线圈都完全处在匀强磁场中。电压怎样变化？',
        en: 'N = 300, rise time 0.1 s. Instead of the coil with a cross-section of A = 4 cm², you take one with three times the area, A = 12 cm². Both lie completely inside the uniform field. How does the voltage change?'
      },
      options: [
        { de: 'Sie wird dreimal so groß.', zh: '变为三倍。', en: 'It becomes three times as large.' },
        { de: 'Sie wird neunmal so groß.', zh: '变为九倍。', en: 'It becomes nine times as large.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['N', 'A', 'tr', 'Uind'], locked: ['N', 'tr', 'wave'] },
      text: {
        de: 'Miss mit N = 300 die Spannung für **A = 4 cm²** und **A = 12 cm²**.',
        zh: '在 N = 300 时，分别测量 **A = 4 cm²** 和 **A = 12 cm²** 时的电压。',
        en: 'With N = 300, measure the voltage for **A = 4 cm²** and **A = 12 cm²**.'
      },
      goal: s => [4, 12].every(a => s.records.some(r => r.N === 300 && r.A === a && r.tr === 0.1 && r.wave === 'tri')),
      done: {
        de: '3,02 mV und 9,05 mV: **U ∝ A**. Durch die größere Fläche tritt mehr Fluss, und der ändert sich entsprechend schneller.',
        zh: '3.02 mV 和 9.05 mV：**U ∝ A**。面积越大，穿过的磁通量越多，它的变化也相应地越快。',
        en: '3.02 mV and 9.05 mV: **U ∝ A**. More flux passes through the larger area, and it changes correspondingly faster.'
      }
    },
    {
      type: 'predict',
      sim: { N: 300, A: 8, tr: 0.1, locked: ['N', 'A', 'tr', 'wave', 'record'] },
      text: {
        de: 'N = 300, A = 8 cm². Der Strom steigt jetzt in **0,2 s** statt in 0,1 s von 0 auf 1 A – das Feld ändert sich halb so schnell. Wie groß ist die induzierte Spannung?',
        zh: 'N = 300，A = 8 cm²。现在电流用 **0.2 s**（而不是 0.1 s）从 0 升到 1 A——磁场变化的快慢只有原来的一半。感应电压有多大？',
        en: 'N = 300, A = 8 cm². The current now rises from 0 to 1 A in **0.2 s** instead of 0.1 s – the field changes half as fast. How large is the induced voltage?'
      },
      options: [
        { de: 'halb so groß', zh: '只有一半', en: 'half as large' },
        { de: 'gleich groß – das Feld erreicht ja denselben Endwert', zh: '一样大——磁场最终达到的值相同', en: 'the same – the field reaches the same final value after all' },
        { de: 'doppelt so groß', zh: '两倍', en: 'twice as large' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['tr', 'dB', 'Uind', 'ratio'], locked: ['N', 'A', 'wave'] },
      text: {
        de: 'Miss mit N = 300, A = 8 cm² die Spannung bei den Anstiegszeiten **0,2 s** und **0,4 s**.',
        zh: '在 N = 300、A = 8 cm² 时，分别测量上升时间为 **0.2 s** 和 **0.4 s** 时的电压。',
        en: 'With N = 300, A = 8 cm², measure the voltage for the rise times **0.2 s** and **0.4 s**.'
      },
      goal: s => [0.2, 0.4].every(t => s.records.some(r => r.N === 300 && r.A === 8 && r.tr === t && r.wave === 'tri')),
      done: {
        de: '3,02 mV und 1,51 mV: **U ∝ dB/dt**. Alles zusammen ergibt das [[induktionsgesetz]]:\n\n<span class="formula">U = −N · A · dB/dt = −N · dΦ/dt</span>\n\nDie letzte Tabellenzeile zeigt: U / (N · A · dB/dt) ist immer 1. Entscheidend ist nicht, wie groß das Feld ist, sondern **wie schnell sich der Fluss ändert**. Das Minuszeichen kommt gleich.',
        zh: '3.02 mV 和 1.51 mV：**U ∝ dB/dt**。综合起来就是[[induktionsgesetz]]：\n\n<span class="formula">U = −N · A · dB/dt = −N · dΦ/dt</span>\n\n表格最后一行表明：U / (N · A · dB/dt) 总是 1。关键不在于磁场有多强，而在于**磁通量变化得有多快**。负号的意义马上就会讲到。',
        en: '3.02 mV and 1.51 mV: **U ∝ dB/dt**. Taken together this is the [[induktionsgesetz]]:\n\n<span class="formula">U = −N · A · dB/dt = −N · dΦ/dt</span>\n\nThe last row of the table shows: U / (N · A · dB/dt) is always 1. What matters is not how strong the field is, but **how fast the flux changes**. The minus sign comes next.'
      }
    },
    {
      type: 'task',
      sim: { tr: 0.2, records: [], cols: ['N', 'A', 'tr', 'Uind'], locked: ['N', 'A', 'tr'] },
      text: {
        de: 'Stelle den Stromverlauf auf **Sinus** um und trage einen Messwert ein. Achte darauf, wann die induzierte Spannung am größten ist und wann sie null ist.',
        zh: '把电流波形改为**正弦波**，并记录一个测量值。注意感应电压什么时候最大，什么时候为零。',
        en: 'Switch the current waveform to **sine** and record a reading. Watch when the induced voltage is largest and when it is zero.'
      },
      goal: s => s.records.some(r => r.wave === 'sine'),
      done: {
        de: 'Wenn der Strom gerade seinen größten oder kleinsten Wert hat, ändert er sich einen Augenblick lang nicht – dann ist U = 0. Am größten ist U dort, wo der Strom **am steilsten** steigt oder fällt. Die induzierte Spannung zeigt die Änderungsrate (die Ableitung) des Flusses.',
        zh: '当电流正好处于最大值或最小值时，它在那一瞬间不变化——这时 U = 0。U 最大的地方是电流上升或下降**最陡**的地方。感应电压反映的是磁通量的变化率（导数）。',
        en: 'When the current is at its highest or lowest value, it does not change for a moment – then U = 0. U is largest where the current rises or falls **most steeply**. The induced voltage shows the rate of change (the derivative) of the flux.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ring', modes: ['ring'], src: 'dc', ring: 'closed', records: [], locked: ['src', 'ring', 'switch', 'record'] },
      text: {
        de: 'Ein neuer Versuch: Auf einer Spule mit Eisenkern liegt ein **geschlossener Aluminiumring** (Aluminium ist nicht magnetisch). Jetzt wird ein starker Gleichstrom durch die Spule eingeschaltet. Was passiert mit dem Ring?',
        zh: '一个新实验：带铁芯的线圈上放着一个**闭合的铝环**（铝不是磁性材料）。现在给线圈接通很强的直流电。环会怎样？',
        en: 'A new experiment: a **closed aluminium ring** rests on a coil with an iron core (aluminium is not magnetic). Now a strong direct current through the coil is switched on. What happens to the ring?'
      },
      options: [
        { de: 'Er springt hoch.', zh: '跳起来。', en: 'It jumps up.' },
        { de: 'Er wird fest auf die Spule gezogen.', zh: '被紧紧吸在线圈上。', en: 'It is pulled firmly onto the coil.' },
        { de: 'Nichts – Aluminium ist ja nicht magnetisch.', zh: '什么也不发生——铝不是磁性材料。', en: 'Nothing – aluminium is not magnetic, after all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['src', 'ring'] },
      text: {
        de: 'Schalte den Gleichstrom ein (Knopf oder Schalter am Netzgerät im 3D-Bild) und beobachte den Ring.',
        zh: '接通直流电（按钮或 3D 画面中电源上的开关），观察铝环。',
        en: 'Switch on the direct current (button, or the switch on the power supply in the 3D view) and watch the ring.'
      },
      goal: s => s.seen.includes('ring|dc|closed'),
      done: {
        de: 'Der Ring springt hoch! Beim Einschalten wächst der Fluss durch den Ring. Im Ring wird eine Spannung induziert, und weil er geschlossen ist, fließt ein Ringstrom – **entgegengesetzt** zum Spulenstrom (blaue Zeichen im Schnittbild). Entgegengesetzte Ströme stoßen sich ab. Das ist die [[lenzsche_regel]]:\n\n**Der Induktionsstrom ist so gerichtet, dass er seiner Ursache entgegenwirkt.**\n\nDas Minuszeichen im Induktionsgesetz drückt genau das aus. Sobald der Strom konstant ist, ändert sich der Fluss nicht mehr: kein Ringstrom, keine Kraft – der Ring fällt zurück.',
        zh: '环跳起来了！接通时，穿过环的磁通量增大。环中产生感应电压，由于环是闭合的，就有环形电流流过——方向与线圈电流**相反**（剖面图中蓝色的符号）。方向相反的电流相互排斥。这就是[[lenzsche_regel]]：\n\n**感应电流的方向总是使它阻碍引起它的原因。**\n\n电磁感应定律中的负号表达的正是这一点。一旦电流稳定不变，磁通量不再变化：没有环形电流，也没有力——环又落回去。',
        en: 'The ring jumps up! On switching on, the flux through the ring grows. A voltage is induced in the ring, and because it is closed, a current flows round it – **opposite** to the coil current (blue symbols in the cross-section). Opposite currents repel each other. This is [[lenzsche_regel]]:\n\n**The induced current flows in such a direction that it opposes its cause.**\n\nThe minus sign in the law of induction expresses exactly this. As soon as the current is constant, the flux no longer changes: no ring current, no force – the ring falls back.'
      }
    },
    {
      type: 'predict',
      sim: { ring: 'slit', locked: ['src', 'ring', 'switch', 'record'] },
      text: {
        de: 'Jetzt liegt ein **geschlitzter** Aluminiumring auf der Spule (sonst gleich, Gleichstrom). Was passiert beim Einschalten?',
        zh: '现在线圈上放的是一个**开口的**铝环（其他条件不变，直流电）。接通时会怎样？',
        en: 'Now a **slit** aluminium ring rests on the coil (otherwise the same, direct current). What happens on switching on?'
      },
      options: [
        { de: 'Er bleibt liegen.', zh: '保持不动。', en: 'It stays where it is.' },
        { de: 'Er springt genauso hoch.', zh: '跳得一样高。', en: 'It jumps just as high.' },
        { de: 'Er springt noch höher, weil er leichter ist.', zh: '跳得更高，因为它更轻。', en: 'It jumps even higher, because it is lighter.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['record'] },
      text: {
        de: 'Probiere den geschlitzten Ring mit Gleichstrom aus. Probiere dann den geschlossenen Ring mit **Wechselstrom**.',
        zh: '用直流电试一试开口环。然后再用**交流电**试一试闭合环。',
        en: 'Try the slit ring with direct current. Then try the closed ring with **alternating current**.'
      },
      goal: s => s.seen.includes('ring|dc|slit') && s.seen.includes('ring|ac|closed'),
      done: {
        de: 'Im geschlitzten Ring wird zwar eine Spannung induziert, aber es kann kein Strom im Kreis fließen – also keine Kraft. Mit Wechselstrom ändert sich der Fluss ständig: Der geschlossene Ring wird ständig abgestoßen und **schwebt**. (Er wird dabei warm.) Nach demselben Prinzip bremsen Wirbelströme Züge und Fallturm-Gondeln ab.',
        zh: '开口环中虽然产生了感应电压，但不能形成环形电流——所以不受力。用交流电时，磁通量不断变化：闭合环不断受到排斥而**悬浮**起来。（它同时会变热。）按照同样的原理，涡流可以使火车和跳楼机的座舱减速。',
        en: 'A voltage is induced in the slit ring, but no current can flow round it – so there is no force. With alternating current the flux changes all the time: the closed ring is repelled all the time and **floats**. (It also gets warm.) By the same principle, eddy currents brake trains and drop-tower rides.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[magnetischer_fluss]]: Φ = B · A (B senkrecht zu A), Einheit 1 Wb = 1 T·m².</li><li>[[induktionsgesetz]]: U = −N · dΦ/dt. Entscheidend ist die Änderungsgeschwindigkeit des Flusses.</li><li>Der Fluss kann sich ändern, weil sich B ändert oder weil sich die durchsetzte Fläche ändert (Generator).</li><li>[[lenzsche_regel]]: Der Induktionsstrom wirkt seiner Ursache entgegen (das Minuszeichen).</li><li>Ohne geschlossenen Stromkreis: Spannung, aber kein Strom und keine Kraft.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[magnetischer_fluss]]：Φ = B · A（B 垂直于 A），单位 1 Wb = 1 T·m²。</li><li>[[induktionsgesetz]]：U = −N · dΦ/dt。关键是磁通量变化的快慢。</li><li>磁通量可以因 B 变化而变化，也可以因穿过的面积变化而变化（发电机）。</li><li>[[lenzsche_regel]]：感应电流阻碍引起它的原因（负号）。</li><li>没有闭合回路时：有电压，但没有电流，也没有力。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[magnetischer_fluss]]: Φ = B · A (B at right angles to A), unit 1 Wb = 1 T·m².</li><li>[[induktionsgesetz]]: U = −N · dΦ/dt. What matters is how fast the flux changes.</li><li>The flux can change because B changes or because the area crossed by the field changes (generator).</li><li>[[lenzsche_regel]]: the induced current opposes its cause (the minus sign).</li><li>Without a closed circuit: a voltage, but no current and no force.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Spule (N = 500, A = 10 cm²) steht senkrecht in einem homogenen Feld, das in 0,1 s gleichmäßig von 0 auf 20 mT steigt. Welcher Betrag der Spannung wird induziert?', zh: '一个线圈（N = 500，A = 10 cm²）垂直于匀强磁场放置，磁场在 0.1 s 内均匀地从 0 增大到 20 mT。感应电压的大小是多少？', en: 'A coil (N = 500, A = 10 cm²) stands at right angles in a uniform field that rises steadily from 0 to 20 mT in 0.1 s. What size of voltage is induced?' },
          options: [{ de: '0,1 V', zh: '0.1 V', en: '0.1 V' }, { de: '1 V', zh: '1 V', en: '1 V' }, { de: '10 mV', zh: '10 mV', en: '10 mV' }],
          answer: 0,
          explain: { de: 'U = N · A · ΔB/Δt = 500 · 0,001 m² · 0,02 T / 0,1 s = 0,1 V.', zh: 'U = N · A · ΔB/Δt = 500 × 0.001 m² × 0.02 T / 0.1 s = 0.1 V。', en: 'U = N · A · ΔB/Δt = 500 × 0.001 m² × 0.02 T / 0.1 s = 0.1 V.' }
        },
        {
          q: { de: 'Ein geschlossener Aluminiumring hängt frei an einem Faden. Man nähert ihm schnell den Nordpol eines Stabmagneten (entlang der Ringachse). Was macht der Ring?', zh: '一个闭合的铝环用细线自由悬挂。把条形磁铁的 N 极沿环的轴线快速靠近它。环会怎样？', en: 'A closed aluminium ring hangs freely on a thread. The north pole of a bar magnet is moved quickly towards it (along the axis of the ring). What does the ring do?' },
          options: [{ de: 'Er weicht vor dem Magneten zurück.', zh: '向远离磁铁的方向退开。', en: 'It moves back, away from the magnet.' }, { de: 'Er wird zum Magneten hingezogen.', zh: '被吸向磁铁。', en: 'It is pulled towards the magnet.' }, { de: 'Er bleibt in Ruhe.', zh: '保持静止。', en: 'It stays at rest.' }],
          answer: 0,
          explain: { de: 'Der Fluss durch den Ring wächst. Der Ringstrom wirkt dem entgegen: Der Ring bildet an der Seite zum Magneten einen Nordpol und wird abgestoßen.', zh: '穿过环的磁通量增大。环形电流阻碍这种变化：环在靠近磁铁的一侧形成 N 极，因而受到排斥。', en: 'The flux through the ring grows. The ring current opposes this: the ring forms a north pole on the side facing the magnet and is repelled.' }
        },
        {
          q: { de: 'Warum springt der geschlitzte Ring beim Einschalten nicht hoch?', zh: '为什么开口环在接通时不会跳起来？', en: 'Why does the slit ring not jump when the current is switched on?' },
          options: [{ de: 'Es wird zwar eine Spannung induziert, aber es kann kein Ringstrom fließen.', zh: '虽然产生了感应电压，但不能形成环形电流。', en: 'A voltage is induced, but no current can flow round the ring.' }, { de: 'Im geschlitzten Ring wird keine Spannung induziert.', zh: '开口环中不产生感应电压。', en: 'No voltage is induced in the slit ring.' }, { de: 'Der Schlitz macht den Ring magnetisch.', zh: '开口使环具有了磁性。', en: 'The slit makes the ring magnetic.' }],
          answer: 0,
          explain: { de: 'Die Flussänderung induziert auch im geschlitzten Ring eine Spannung. Durch den Schlitz kann aber kein Strom im Kreis fließen – ohne Ringstrom kein Magnetfeld des Rings und keine abstoßende Kraft.', zh: '磁通量的变化在开口的环中也会产生感应电压。但由于有缺口，环中不能形成环形电流——没有环电流就没有环的磁场，也就没有排斥力。', en: 'The change in flux induces a voltage in the slotted ring too. But because of the slot no current can flow round the ring – without a ring current there is no magnetic field of the ring and no repelling force.' }
        }
      ]
    }
  ]
});
