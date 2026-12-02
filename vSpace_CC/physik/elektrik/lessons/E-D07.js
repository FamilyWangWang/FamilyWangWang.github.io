/* E-D07 · Der elektromagnetische Schwingkreis / LC 振荡电路 / The LC oscillator */
Lab.lesson({
  id: 'E-D07',
  requires: ['sims/emlab.js', { src: 'sims/emlab3d.js', module: true }],
  sim: () => Sims.emlab3d({ mode: 'lc', modes: ['lc'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'lc', modes: ['lc'], L: 1, C: 40, R: 10, t1: 0, t2: 50, records: [], locked: ['L', 'C', 'R', 't1', 't2', 'record'] },
      text: {
        de: 'Ein Kondensator (C = 40 µF) wird auf U₀ = 10 V aufgeladen und dann mit einer Spule mit Eisenkern verbunden. Die Spule hat die [[induktivitaet]] L = 1 [[henry]] (H): Sie wehrt sich gegen jede Stromänderung, weil sie dabei in sich selbst eine Gegenspannung induziert ([[selbstinduktion]]). Der ganze Kreis hat den kleinen Widerstand R = 10 Ω.\n\nDas Oszilloskop zeigt die Spannung am Kondensator (blau) und den Strom (gelb). Im 3D-Bild leuchten Kondensator und Spule in Zeitlupe (1 : 100) umso heller, je mehr Energie gerade in ihnen steckt.',
        zh: '一个电容器（C = 40 µF）充电到 U₀ = 10 V，然后与一个带铁芯的线圈接通。线圈的[[induktivitaet]]为 L = 1 [[henry]]（H）：它阻碍电流的任何变化，因为这时它在自身中感应出反向电压（[[selbstinduktion]]）。整个回路有一个很小的电阻 R = 10 Ω。\n\n示波器显示电容器两端的电压（蓝色）和电流（黄色）。在 3D 画面中，电容器和线圈以慢动作（1 : 100）发光，其中储存的能量越多，就越亮。',
        en: 'A capacitor (C = 40 µF) is charged to U₀ = 10 V and then connected to a coil with an iron core. The coil has the [[induktivitaet]] L = 1 [[henry]] (H): it resists every change of current, because it then induces an opposing voltage in itself ([[selbstinduktion]]). The whole circuit has the small resistance R = 10 Ω.\n\nThe oscilloscope shows the voltage across the capacitor (blue) and the current (yellow). In the 3D view, capacitor and coil glow in slow motion (1 : 100) – the more energy is stored in them at that moment, the brighter.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['L', 'C', 'dt'], locked: ['L', 'C', 'R'] },
      text: {
        de: 'Es entsteht eine elektromagnetische Schwingung. Miss ihre Periodendauer: Setze Messmarke 1 auf ein Maximum der blauen Kurve und Messmarke 2 auf das **nächste** Maximum. Trage Δt ein.',
        zh: '产生了电磁振荡。测量它的周期：把测量标记 1 放在蓝色曲线的一个极大值处，把测量标记 2 放在**下一个**极大值处。记录 Δt。',
        en: 'An electromagnetic oscillation arises. Measure its period: put cursor 1 on a maximum of the blue curve and cursor 2 on the **next** maximum. Record Δt.'
      },
      goal: s => s.records.some(r => r.L === 1 && r.C === 40 && r.R === 10 && Math.abs(r.dt - r.Td) <= 0.0006),
      done: {
        de: 'T ≈ 39,8 ms, also f ≈ 25 Hz. Spannung und Strom sind um eine Viertelperiode verschoben: Ist der Kondensator voll geladen (U maximal), fließt gerade kein Strom. Fließt der größte Strom, ist der Kondensator gerade leer – dann steckt die Energie im Magnetfeld der Spule. Die Energie pendelt zwischen\n\n<span class="formula">W_el = ½ · C · U²   und   W_mag = ½ · L · I²</span>\n\nDer Widerstand wandelt bei jeder Schwingung etwas Energie in Wärme um: Die Schwingung ist gedämpft.',
        zh: 'T ≈ 39.8 ms，即 f ≈ 25 Hz。电压和电流相差四分之一周期：电容器充满电时（U 最大），正好没有电流。电流最大时，电容器正好放完电——这时能量储存在线圈的磁场中。能量在下面两种形式之间来回转换：\n\n<span class="formula">W_el = ½ · C · U²   和   W_mag = ½ · L · I²</span>\n\n电阻在每次振荡中都把一部分能量转化为热：振荡是阻尼振荡。',
        en: 'T ≈ 39.8 ms, so f ≈ 25 Hz. Voltage and current are shifted by a quarter period: when the capacitor is fully charged (U at its maximum), no current is flowing. When the current is largest, the capacitor is empty – then the energy is in the magnetic field of the coil. The energy swings back and forth between\n\n<span class="formula">W_el = ½ · C · U²   and   W_mag = ½ · L · I²</span>\n\nThe resistance turns a little energy into heat in every swing: the oscillation is damped.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['L', 'C', 'R', 't1', 't2', 'record'] },
      text: {
        de: 'C = 40 µF bleibt gleich. Statt L = 1 H wird eine Spule mit **einem Viertel** der Induktivität (L = 0,25 H) eingebaut. Wie ändert sich die Periodendauer?',
        zh: 'C = 40 µF 不变。把 L = 1 H 的线圈换成自感系数只有**四分之一**的线圈（L = 0.25 H）。周期怎样变化？',
        en: 'C = 40 µF stays the same. Instead of L = 1 H, a coil with **a quarter** of the inductance (L = 0.25 H) is fitted. How does the period change?'
      },
      options: [
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie sinkt auf ein Viertel.', zh: '减小到四分之一。', en: 'It falls to a quarter.' },
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['L', 'C', 'dt', 'Tth'], locked: ['R'] },
      text: {
        de: 'Miss die Periodendauer (wie eben: zwei aufeinanderfolgende Maxima) für **L = 0,25 H, C = 40 µF**, für **L = 1 H, C = 10 µF** und für **L = 0,25 H, C = 10 µF**.',
        zh: '测量以下情况的周期（方法同上：两个相邻的极大值）：**L = 0.25 H，C = 40 µF**；**L = 1 H，C = 10 µF**；**L = 0.25 H，C = 10 µF**。',
        en: 'Measure the period (as before: two consecutive maxima) for **L = 0.25 H, C = 40 µF**, for **L = 1 H, C = 10 µF** and for **L = 0.25 H, C = 10 µF**.'
      },
      goal: s => [[0.25, 40], [1, 10], [0.25, 10]].every(([L, C]) => s.records.some(r => r.L === L && r.C === C && r.R === 10 && Math.abs(r.dt - r.Td) <= 0.0006)),
      done: {
        de: '19,9 ms, 19,9 ms und 9,9 ms. Ein Viertel von L oder ein Viertel von C halbiert jeweils T; beides zusammen viertelt T. Das ist die [[thomson_gleichung]]:\n\n<span class="formula">T = 2π · √(L · C)     f = 1 / (2π · √(L · C))</span>\n\nDie letzte Zeile der Tabelle zeigt den berechneten Wert – er stimmt mit der Messung überein.',
        zh: '19.9 ms、19.9 ms 和 9.9 ms。L 或 C 变为四分之一，T 都减半；两者同时变为四分之一，T 变为四分之一。这就是[[thomson_gleichung]]：\n\n<span class="formula">T = 2π · √(L · C)     f = 1 / (2π · √(L · C))</span>\n\n表格最后一行是计算值——它与测量值一致。',
        en: '19.9 ms, 19.9 ms and 9.9 ms. A quarter of L or a quarter of C each halves T; both together quarter T. This is the [[thomson_gleichung]]:\n\n<span class="formula">T = 2π · √(L · C)     f = 1 / (2π · √(L · C))</span>\n\nThe last row of the table shows the calculated value – it agrees with the measurement.'
      }
    },
    {
      type: 'predict',
      sim: { L: 1, C: 40, R: 10, locked: ['L', 'C', 'R', 't1', 't2', 'record'] },
      text: {
        de: 'L = 1 H, C = 40 µF. Der Widerstand im Kreis wird von 10 Ω auf 100 Ω erhöht. Was beobachtet man?',
        zh: 'L = 1 H，C = 40 µF。把回路中的电阻从 10 Ω 增大到 100 Ω。会观察到什么？',
        en: 'L = 1 H, C = 40 µF. The resistance in the circuit is increased from 10 Ω to 100 Ω. What do you observe?'
      },
      options: [
        { de: 'Die Schwingung klingt viel schneller ab.', zh: '振荡衰减得快得多。', en: 'The oscillation dies away much faster.' },
        { de: 'Die Schwingung klingt nicht mehr ab.', zh: '振荡不再衰减。', en: 'The oscillation no longer dies away.' },
        { de: 'Die Periodendauer halbiert sich.', zh: '周期减半。', en: 'The period halves.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { records: [], cols: ['L', 'C', 'dt', 'Tth'], locked: ['L', 'C'] },
      text: {
        de: 'Stelle R = 100 Ω ein, sieh dir die Kurve an und miss auch hier die Periodendauer.',
        zh: '把电阻调到 R = 100 Ω，观察曲线，并测量这时的周期。',
        en: 'Set R = 100 Ω, look at the curve and measure the period here as well.'
      },
      goal: s => s.records.some(r => r.R === 100 && Math.abs(r.dt - r.Td) <= 0.0008),
      done: {
        de: 'Nach zwei Schwingungen ist fast nichts mehr übrig – starke [[daempfung]]. Die Periodendauer ist mit 41,9 ms sogar etwas länger als nach Thomson (39,7 ms): Die thomsonsche Gleichung gilt genau nur für einen widerstandsfreien Kreis. Bei 10 Ω (L = 1 H, C = 40 µF) war der Unterschied kleiner als 0,1 %.\n\nWill man eine ungedämpfte Schwingung, muss man im richtigen Takt Energie nachliefern – das macht in Sendern eine Rückkopplungsschaltung mit einem Transistor.',
        zh: '两次振荡之后几乎什么都不剩了——[[daempfung]]很强。周期为 41.9 ms，甚至比按汤姆孙公式算出的（39.7 ms）略长一些：汤姆孙公式只对无电阻的回路严格成立。电阻为 10 Ω 时（L = 1 H，C = 40 µF），差别小于 0.1 %。\n\n要得到无阻尼振荡，就必须按正确的节拍补充能量——在发射机中，这是由晶体管反馈电路完成的。',
        en: 'After two swings almost nothing is left – strong [[daempfung]]. At 41.9 ms the period is even a little longer than Thomson gives (39.7 ms): the Thomson formula holds exactly only for a circuit without resistance. With 10 Ω (L = 1 H, C = 40 µF) the difference was less than 0.1 %.\n\nIf you want an undamped oscillation, you have to feed in energy at the right moments – in transmitters a feedback circuit with a transistor does this.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[schwingkreis]]: Kondensator und Spule. Die Energie pendelt zwischen dem elektrischen Feld (½ C U²) und dem magnetischen Feld (½ L I²).</li><li>Spannung und Strom sind um eine Viertelperiode verschoben.</li><li>[[thomson_gleichung]]: T = 2π √(L C).</li><li>Der Widerstand dämpft die Schwingung; ungedämpft wird sie nur mit Energiezufuhr im richtigen Takt.</li><li>Schwingkreise bestimmen die Frequenz in Radios, Sendern und Funkchips.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[schwingkreis]]：由电容器和线圈组成。能量在电场（½ C U²）和磁场（½ L I²）之间来回转换。</li><li>电压和电流相差四分之一周期。</li><li>[[thomson_gleichung]]：T = 2π √(L C)。</li><li>电阻使振荡衰减；只有按正确的节拍补充能量，才能得到无阻尼振荡。</li><li>振荡电路决定收音机、发射机和无线通信芯片的频率。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[schwingkreis]]: a capacitor and a coil. The energy swings between the electric field (½ C U²) and the magnetic field (½ L I²).</li><li>Voltage and current are shifted by a quarter period.</li><li>[[thomson_gleichung]]: T = 2π √(L C).</li><li>Resistance damps the oscillation; it stays undamped only if energy is fed in at the right moments.</li><li>LC circuits set the frequency in radios, transmitters and wireless chips.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Frequenz hat ein Schwingkreis mit L = 0,1 H und C = 10 µF (Widerstand vernachlässigt)?', zh: 'L = 0.1 H、C = 10 µF 的振荡电路（忽略电阻）频率是多少？', en: 'What is the frequency of an LC circuit with L = 0.1 H and C = 10 µF (resistance neglected)?' },
          options: [{ de: 'etwa 159 Hz', zh: '约 159 Hz', en: 'about 159 Hz' }, { de: 'etwa 1,59 kHz', zh: '约 1.59 kHz', en: 'about 1.59 kHz' }, { de: 'etwa 15,9 Hz', zh: '约 15.9 Hz', en: 'about 15.9 Hz' }],
          answer: 0,
          explain: { de: 'T = 2π √(0,1 H · 10⁻⁵ F) = 2π · 10⁻³ s ≈ 6,28 ms, f = 1/T ≈ 159 Hz.', zh: 'T = 2π √(0.1 H × 10⁻⁵ F) = 2π × 10⁻³ s ≈ 6.28 ms，f = 1/T ≈ 159 Hz。', en: 'T = 2π √(0.1 H × 10⁻⁵ F) = 2π × 10⁻³ s ≈ 6.28 ms, f = 1/T ≈ 159 Hz.' }
        },
        {
          q: { de: 'In einem Schwingkreis (Widerstand vernachlässigt) ist die Spannung am Kondensator gerade null. Wo steckt in diesem Augenblick die Energie?', zh: '在一个振荡电路中（忽略电阻），电容器两端的电压此刻恰好为零。这时能量在哪里？', en: 'In an LC circuit (resistance neglected) the voltage across the capacitor is zero at this moment. Where is the energy at this moment?' },
          options: [{ de: 'im Magnetfeld der Spule – der Strom ist gerade am größten', zh: '在线圈的磁场中——此时电流最大', en: 'in the magnetic field of the coil – the current is largest right now' }, { de: 'im elektrischen Feld des Kondensators', zh: '在电容器的电场中', en: 'in the electric field of the capacitor' }, { de: 'nirgends – sie ist verloren gegangen', zh: '哪里都没有——能量已经损失掉了', en: 'nowhere – it has been lost' }],
          answer: 0,
          explain: { de: 'Ohne Widerstand bleibt die Gesamtenergie erhalten; sie pendelt zwischen dem elektrischen Feld des Kondensators und dem Magnetfeld der Spule. Ist die Kondensatorspannung null, ist der Kondensator leer – die ganze Energie steckt im Magnetfeld, und der Strom ist gerade am größten.', zh: '没有电阻时总能量守恒；它在电容器的电场和线圈的磁场之间来回转换。电容器电压为零时，电容器没有储能——全部能量都在磁场中，此时电流正好最大。', en: 'Without resistance the total energy is conserved; it swings between the electric field of the capacitor and the magnetic field of the coil. When the capacitor voltage is zero the capacitor is empty – all the energy is in the magnetic field, and the current is at its maximum.' }
        },
        {
          q: { de: 'L bleibt gleich. Wie muss man C ändern, damit sich die Frequenz verdoppelt?', zh: 'L 不变。要使频率加倍，C 应怎样改变？', en: 'L stays the same. How must C be changed to double the frequency?' },
          options: [{ de: 'auf ein Viertel verkleinern', zh: '减小到四分之一', en: 'reduce it to a quarter' }, { de: 'halbieren', zh: '减半', en: 'halve it' }, { de: 'verdoppeln', zh: '加倍', en: 'double it' }],
          answer: 0,
          explain: { de: 'f ∝ 1/√C: Ein Viertel von C ergibt √4 = 2-fache Frequenz.', zh: 'f ∝ 1/√C：C 变为四分之一，频率变为 √4 = 2 倍。', en: 'f ∝ 1/√C: a quarter of C gives √4 = 2 times the frequency.' }
        }
      ]
    }
  ]
});
