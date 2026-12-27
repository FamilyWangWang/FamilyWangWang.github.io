/* E-B04 · Die Stromstärke messen / 测量电流 / Measuring current */
Lab.lesson({
  id: 'E-B04',
  requires: ['sims/circuit.js', { src: 'sims/circuit3d.js', module: true }],
  sim: () => Sims.circuit3d({ mode: 'series', n: 2, spots: true }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'series', n: 2, spots: true, meterAt: null, measured: {}, closed: false, meters: false, present: [true, true, true],
             locked: ['mode', 'n', 'meters', 'meter', 'switch', 'bulbs'] },
      text: {
        de: 'Wie viel Strom fließt in einem Stromkreis? Das gibt die [[stromstaerke]] an. Ihr Formelzeichen ist **I**, ihre Einheit ist das [[ampere]] (A).\n\nGemessen wird sie mit einem [[amperemeter]]. Rechts liegt ein [[multimeter]]; sein Drehschalter steht auf „A⎓“ (Gleichstrom).\n\nWichtig: Der Strom muss **durch** das Messgerät fließen. Deshalb trennt man den Stromkreis an einer [[messstelle]] auf und schaltet das Amperemeter **in Reihe** hinein. Auf der Steckplatte sind drei Messstellen vorbereitet: **A**, **B** und **C**. Solange dort kein Messgerät steckt, schließt ein schwarzer Brückenstecker die Lücke.',
        zh: '电路里流过多少电？这由[[stromstaerke]]来表示。它的符号是 **I**，单位是[[ampere]]（A）。\n\n测电流要用[[amperemeter]]。右边放着一台[[multimeter]]，旋钮已经拨到“A⎓”（直流电流）挡。\n\n关键是：电流必须**流过**电表。所以要在电路的某个[[messstelle]]把电路断开，把电流表**串联**接进去。插接板上预先留好了三个测量点：**A**、**B** 和 **C**。没有接电表时，测量点上插着一个黑色的短接插头，把缺口连通。',
        en: 'How much current flows in a circuit? That is the [[stromstaerke]]. Its symbol is **I** and its unit is the [[ampere]] (A).\n\nIt is measured with an [[amperemeter]]. On the right is a [[multimeter]]; its dial is set to “A⎓” (direct current).\n\nImportant: the current has to flow **through** the meter. So you open the circuit at a [[messstelle]] and connect the ammeter **in series**. Three measuring points are ready on the board: **A**, **B** and **C**. While no meter is plugged in, a black bridge plug closes the gap.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: 'Klicke auf die Messstelle **A**, um das Amperemeter dort anzuschließen. **Schließe dann den Schalter** und lies den Wert am Multimeter ab.',
        zh: '点击测量点 **A**，把电流表接到那里。然后**合上开关**，读出万用表上的数值。',
        en: 'Click measuring point **A** to connect the ammeter there. **Then close the switch** and read the value on the multimeter.'
      },
      goal: s => s.meterAt === 'A' && s.closed && 'A' in s.measured,
      done: {
        de: 'Das Multimeter zeigt **0,25 A**. An der Messstelle A – also **bevor** der Strom die Lampen erreicht – fließen 0,25 A. Der Wert steht jetzt auch in der Messtabelle.',
        zh: '万用表显示 **0.25 A**。在测量点 A——也就是电流**到达灯泡之前**——电流是 0.25 A。这个数值也记进了测量记录表。',
        en: 'The multimeter shows **0.25 A**. At point A – **before** the current reaches the bulbs – 0.25 A flows. The value is now in the table of readings too.'
      }
    },
    {
      type: 'predict',
      sim: { meterAt: 'A', closed: true, hideFlow: true, locked: ['mode', 'n', 'meters', 'meter', 'switch', 'bulbs'] },
      text: {
        de: 'Der Strom fließt von A aus durch L2, dann durch L1 und schließlich zum Minuspol. Was misst du **hinter** den Lampen, an der Messstelle **C**?',
        zh: '电流从 A 出发，先流过 L2，再流过 L1，最后回到负极。在灯泡**后面**的测量点 **C**，你会测到多少？',
        en: 'From A the current flows through L2, then through L1 and finally to the negative terminal. What do you measure **after** the bulbs, at point **C**?'
      },
      options: [
        { de: 'Weniger als 0,25 A – die Lampen verbrauchen Strom.', zh: '小于 0.25 A——灯泡把电流用掉了一部分。', en: 'Less than 0.25 A – the bulbs use up current.' },
        { de: 'Genauso viel: 0,25 A.', zh: '一样多：0.25 A。', en: 'The same: 0.25 A.' },
        { de: 'Mehr als 0,25 A.', zh: '大于 0.25 A。', en: 'More than 0.25 A.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'n', 'meters', 'bulbs'] },
      text: {
        de: 'Miss nacheinander an **B** (zwischen den Lampen) und an **C** (hinter den Lampen). Achte auf die Messtabelle.',
        zh: '依次在 **B**（两个灯泡之间）和 **C**（灯泡后面）测量。注意看测量记录表。',
        en: 'Measure at **B** (between the bulbs) and then at **C** (after the bulbs). Watch the table of readings.'
      },
      goal: s => s.mode === 'series' && ['A', 'B', 'C'].every(k => k in s.measured),
      done: {
        de: 'Überall **0,25 A**! In der Reihenschaltung ist die Stromstärke **an jeder Stelle gleich**.\n\nLampen „verbrauchen“ also keinen Strom. Sie wandeln **Energie** um – in Licht und Wärme. Der Strom selbst fließt vollständig weiter bis zum Minuspol.',
        zh: '每个位置都是 **0.25 A**！串联电路中，**各处的电流都相等**。\n\n所以灯泡并不会“用掉”电流。灯泡转化的是**能量**——变成光和热。电流本身会全部继续流回负极。',
        en: '**0.25 A** everywhere! In a series circuit the current is **the same at every point**.\n\nSo bulbs do not “use up” current. They convert **energy** – into light and heat. The current itself flows on, all of it, to the negative terminal.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'parallel', n: 2, spots: true, meterAt: null, measured: {}, closed: true, present: [true, true, true],
             locked: ['mode', 'n', 'meters', 'meter', 'switch', 'bulbs'] },
      text: {
        de: 'Jetzt eine Parallelschaltung mit zwei Lampen. Hier gibt es drei Messstellen:\n\n**I** in der [[hauptleitung]] (bevor sich der Strom aufteilt), **I₁** im Zweig von L1 und **I₂** im Zweig von L2.',
        zh: '现在是两个灯泡的并联电路。这里有三个测量点：\n\n**I** 在[[hauptleitung]]上（电流分开之前），**I₁** 在 L1 的支路上，**I₂** 在 L2 的支路上。',
        en: 'Now a parallel circuit with two bulbs. There are three measuring points:\n\n**I** in the [[hauptleitung]] (before the current splits), **I₁** in the branch of L1 and **I₂** in the branch of L2.'
      }
    },
    {
      type: 'predict',
      sim: { hideFlow: true, locked: ['mode', 'n', 'meters', 'meter', 'switch', 'bulbs'] },
      text: {
        de: 'Wie hängen die Stromstärke **I** in der Hauptleitung und die Ströme **I₁** und **I₂** in den Zweigen zusammen?',
        zh: '干路电流 **I** 和两条支路的电流 **I₁**、**I₂** 之间有什么关系？',
        en: 'How is the current **I** in the main line related to the branch currents **I₁** and **I₂**?'
      },
      options: [
        { de: 'I = I₁ = I₂ – überall gleich', zh: 'I = I₁ = I₂——处处相等', en: 'I = I₁ = I₂ – the same everywhere' },
        { de: 'I = I₁ + I₂', zh: 'I = I₁ + I₂', en: 'I = I₁ + I₂' },
        { de: 'I ist kleiner als I₁', zh: 'I 比 I₁ 小', en: 'I is smaller than I₁' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'n', 'meters', 'bulbs', 'switch'] },
      text: {
        de: 'Miss an allen drei Messstellen: **I**, **I₁** und **I₂**.',
        zh: '在三个测量点都测一下：**I**、**I₁** 和 **I₂**。',
        en: 'Measure at all three points: **I**, **I₁** and **I₂**.'
      },
      goal: s => s.mode === 'parallel' && ['main', 'b1', 'b2'].every(k => k in s.measured),
      done: {
        de: '**I₁ = I₂ = 0,50 A** und **I = 1,00 A**. Am Knoten teilt sich der Strom auf, danach fließt er wieder zusammen. Es gilt die [[knotenregel]]:\n\n<span class="formula">I = I₁ + I₂ = 0,50 A + 0,50 A = 1,00 A</span>\n\nEs geht kein Strom verloren, und es kommt keiner dazu. Vergleiche mit der roten Anzeige am Netzgerät – sie zeigt ebenfalls 1,00 A.',
        zh: '**I₁ = I₂ = 0.50 A**，**I = 1.00 A**。电流在节点处分开，之后又汇合在一起。这就是[[knotenregel]]：\n\n<span class="formula">I = I₁ + I₂ = 0.50 A + 0.50 A = 1.00 A</span>\n\n电流既不会消失，也不会凭空多出来。再看看学生电源上的红色数字——也是 1.00 A。',
        en: '**I₁ = I₂ = 0.50 A** and **I = 1.00 A**. At the junction the current splits and later joins again. This is the [[knotenregel]]:\n\n<span class="formula">I = I₁ + I₂ = 0.50 A + 0.50 A = 1.00 A</span>\n\nNo current is lost and none is added. Compare with the red display on the power supply – it shows 1.00 A as well.'
      }
    },
    {
      type: 'predict',
      sim: { meterAt: 'b1', measured: {}, locked: ['mode', 'n', 'meters', 'meter', 'switch', 'bulbs'] },
      text: {
        de: 'Das Amperemeter misst jetzt **I₁**. Was zeigt es, wenn du die Lampe **L2** herausdrehst? (Das Netzgerät hält seine Spannung.)',
        zh: '电流表现在测的是 **I₁**。如果把灯泡 **L2** 拧下来，电流表会显示多少？（电源电压保持不变。）',
        en: 'The ammeter is now measuring **I₁**. What does it show if you unscrew bulb **L2**? (The power supply keeps its voltage.)'
      },
      options: [
        { de: '0 A', zh: '0 A', en: '0 A' },
        { de: '0,50 A – unverändert', zh: '0.50 A——不变', en: '0.50 A – unchanged' },
        { de: '1,00 A', zh: '1.00 A', en: '1.00 A' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { meterAt: 'b1', locked: ['mode', 'n', 'meters', 'switch'] },
      text: {
        de: '**Drehe L2 heraus** und beobachte das Multimeter. Danach kannst du das Amperemeter auch an **I** anschließen.',
        zh: '**把 L2 拧下来**，观察万用表。然后也可以把电流表接到 **I** 处看看。',
        en: '**Unscrew L2** and watch the multimeter. Afterwards you can also connect the ammeter at **I**.'
      },
      goal: s => s.mode === 'parallel' && s.closed && !s.present[1] && s.present[0],
      done: {
        de: '**I₁ bleibt 0,50 A** – der Zweig von L1 merkt nichts davon. In der Hauptleitung fließen jetzt aber nur noch 0,50 A, weil **I₂ = 0 A** ist. Prüfe es nach: Klicke auf **I**.',
        zh: '**I₁ 仍然是 0.50 A**——L1 所在的支路完全不受影响。但干路电流现在只有 0.50 A，因为 **I₂ = 0 A**。点击 **I** 验证一下吧。',
        en: '**I₁ stays at 0.50 A** – the branch of L1 is not affected. But the main line now carries only 0.50 A, because **I₂ = 0 A**. Check it: click **I**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['n'] },
      text: {
        de: '**Zusammenfassung**\n\n<table><tr><th>Reihenschaltung</th><th>Parallelschaltung</th></tr><tr><td>Die Stromstärke ist überall gleich.</td><td>Knotenregel: I = I₁ + I₂</td></tr></table>\n\n**Regeln für das Amperemeter**\n\n<ul><li>Immer **in Reihe** schalten – der Strom muss hindurchfließen.</li><li>Rote Buchse (A) zur Seite des Pluspols, schwarze Buchse (COM) zur Seite des Minuspols.</li><li>Den [[messbereich]] zuerst groß wählen, dann verkleinern.</li><li>**Nie** direkt an die Spannungsquelle anschließen: Ein Amperemeter hat fast keinen Widerstand – das wäre ein [[kurzschluss]]!</li></ul>',
        zh: '**小结**\n\n<table><tr><th>串联</th><th>并联</th></tr><tr><td>各处电流都相等。</td><td>节点电流定律：I = I₁ + I₂</td></tr></table>\n\n**使用电流表的规则**\n\n<ul><li>一定要**串联**在电路中——电流必须流过它。</li><li>红色插孔（A）接靠近正极的一侧，黑色插孔（COM）接靠近负极的一侧。</li><li>先选大[[messbereich]]，再逐步换小。</li><li>**绝不能**直接接在电源两端：电流表几乎没有电阻——那会造成[[kurzschluss]]！</li></ul>',
        en: '**Summary**\n\n<table><tr><th>Series</th><th>Parallel</th></tr><tr><td>The current is the same everywhere.</td><td>Junction rule: I = I₁ + I₂</td></tr></table>\n\n**Rules for the ammeter**\n\n<ul><li>Always connect it **in series** – the current must flow through it.</li><li>Red socket (A) towards the positive side, black socket (COM) towards the negative side.</li><li>Choose a large [[messbereich]] first, then go smaller.</li><li>**Never** connect it straight across the power source: an ammeter has almost no resistance – that would be a [[kurzschluss]]!</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In einer Reihenschaltung misst du **vor** der ersten Lampe 0,3 A. Wie groß ist die Stromstärke **nach** der letzten Lampe?',
               zh: '在一个串联电路中，你在第一个灯泡**前面**测得 0.3 A。最后一个灯泡**后面**的电流是多少？',
               en: 'In a series circuit you measure 0.3 A **before** the first bulb. What is the current **after** the last bulb?' },
          options: [
            { de: '0,3 A', zh: '0.3 A', en: '0.3 A' },
            { de: 'Weniger als 0,3 A', zh: '小于 0.3 A', en: 'Less than 0.3 A' },
            { de: '0 A', zh: '0 A', en: '0 A' }
          ],
          answer: 0,
          explain: { de: 'In der Reihenschaltung ist die Stromstärke überall gleich.', zh: '串联电路中各处电流都相等。', en: 'In a series circuit the current is the same everywhere.' }
        },
        {
          q: { de: 'In einer Parallelschaltung fließen I₁ = 0,2 A und I₂ = 0,4 A. Wie groß ist I in der Hauptleitung?',
               zh: '并联电路中 I₁ = 0.2 A，I₂ = 0.4 A。干路电流 I 是多少？',
               en: 'In a parallel circuit I₁ = 0.2 A and I₂ = 0.4 A. What is I in the main line?' },
          options: [
            { de: '0,2 A', zh: '0.2 A', en: '0.2 A' },
            { de: '0,4 A', zh: '0.4 A', en: '0.4 A' },
            { de: '0,6 A', zh: '0.6 A', en: '0.6 A' }
          ],
          answer: 2,
          explain: { de: 'Knotenregel: I = I₁ + I₂ = 0,2 A + 0,4 A = 0,6 A.', zh: '节点电流定律：I = I₁ + I₂ = 0.2 A + 0.4 A = 0.6 A。', en: 'Junction rule: I = I₁ + I₂ = 0.2 A + 0.4 A = 0.6 A.' }
        },
        {
          q: { de: 'Wie schließt man ein Amperemeter an, um den Strom durch eine Lampe zu messen?',
               zh: '要测量通过一个灯泡的电流，电流表应该怎样连接？',
               en: 'How do you connect an ammeter to measure the current through a bulb?' },
          options: [
            { de: 'In Reihe mit der Lampe', zh: '与灯泡串联', en: 'In series with the bulb' },
            { de: 'Parallel zur Lampe', zh: '与灯泡并联', en: 'In parallel with the bulb' },
            { de: 'Das ist egal.', zh: '怎么接都可以。', en: 'It does not matter.' }
          ],
          answer: 0,
          explain: { de: 'Der Strom muss durch das Amperemeter fließen – also in Reihe.', zh: '电流必须流过电流表，所以要串联。', en: 'The current has to flow through the ammeter – so in series.' }
        }
      ]
    }
  ]
});
