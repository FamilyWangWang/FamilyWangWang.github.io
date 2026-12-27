/* E-B05 · Die Spannung messen / 测量电压 / Measuring voltage */
Lab.lesson({
  id: 'E-B05',
  requires: ['sims/network.js', { src: 'sims/network3d.js', module: true }],
  sim: () => Sims.network3d({ topo: 'single', c1: 'l6', U: 6, vAt: 'src' }),
  steps: [
    {
      type: 'explain',
      sim: { topo: 'single', topos: ['single'], c1: 'l6', c2: 'l6', comps: ['l6'], U: 6, vAt: 'src', cols: ['circ', 'vAt', 'Uv'], records: [], locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: 'Die [[spannung]] ist der „Antrieb“ für den elektrischen Strom: Das Netzgerät hält an seinen beiden Buchsen eine Spannung bereit, und erst dadurch fließt Strom durch die Lampe.\n\nDie Spannung wird in [[volt]] (V) gemessen, mit einem [[voltmeter]]. Anders als das Amperemeter wird es **nicht** in den Stromkreis eingebaut, sondern mit seinen zwei Kabeln **parallel** an die beiden Anschlüsse des Bauteils geklemmt – das rote Kabel an die Seite, die zum Pluspol führt.\n\nIm Bild misst das Voltmeter gerade die Spannung am Netzgerät.',
        zh: '[[spannung]]是电流的“推动力”：电源的两个插孔之间保持着电压，正因为有电压，电流才会流过灯泡。\n\n电压的单位是[[volt]]（V），用[[voltmeter]]来测量。电压表和电流表不同，它**不**接入电路中，而是用两根导线**并联**夹在元件的两个接线端上——红色导线接在通向正极的那一端。\n\n画面中的电压表现在测的是电源两端的电压。',
        en: 'The [[spannung]] is what "drives" the current: the power supply keeps a voltage between its two sockets, and only because of it does current flow through the bulb.\n\nVoltage is measured in [[volt]]s (V), with a [[voltmeter]]. Unlike the ammeter it is **not** built into the circuit; its two leads are clipped **in parallel** across the two terminals of the part – the red lead on the side that leads to the positive terminal.\n\nIn the picture the voltmeter is measuring the voltage of the power supply.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'c2', 'U'] },
      text: {
        de: 'Miss die Spannung **am Netzgerät** und **an der Lampe** und trage beide Werte ein. (Im 3D-Bild auf das Netzgerät bzw. die Lampe klicken – oder unten wählen.)',
        zh: '测量**电源两端**和**灯泡两端**的电压，并把两个数值都记录下来。（在 3D 画面中点击电源或灯泡，也可以在下面选择。）',
        en: 'Measure the voltage **across the power supply** and **across the bulb** and record both values. (Click the supply or the bulb in the 3D view – or choose below.)'
      },
      goal: s => ['src', 's1'].every(v => s.records.some(r => r.topo === 'single' && r.vAt === v)),
      done: {
        de: 'Beide Male zeigt das Voltmeter **6,00 V**: Die Spannung des Netzgeräts liegt vollständig an der Lampe.',
        zh: '两次电压表都显示 **6.00 V**：电源的电压全部加在灯泡两端。',
        en: 'Both times the voltmeter reads **6.00 V**: the whole supply voltage is across the bulb.'
      }
    },
    {
      type: 'predict',
      sim: { topo: 'series', topos: ['series'], c1: 'l6', c2: 'l6', U: 12, vAt: 'src', locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: 'Jetzt sind zwei gleiche Lampen (6 V / 3 W) **in Reihe** geschaltet, das Netzgerät liefert 12 V. Welche Spannung misst du an **einer** Lampe?',
        zh: '现在把两个相同的灯泡（6 V / 3 W）**串联**，电源电压为 12 V。在**其中一个**灯泡两端测得的电压是多少？',
        en: 'Now two identical bulbs (6 V / 3 W) are connected **in series** and the supply gives 12 V. What voltage do you measure across **one** bulb?'
      },
      options: [
        { de: '6 V', zh: '6 V', en: '6 V' },
        { de: '12 V', zh: '12 V', en: '12 V' },
        { de: '24 V', zh: '24 V', en: '24 V' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'c2', 'U'] },
      text: {
        de: 'Miss nacheinander am **Netzgerät**, an **L₁** und an **L₂** und trage die Werte ein. Klemme das Voltmeter auch einmal an das grüne **Verbindungskabel** zwischen den Lampen.',
        zh: '依次测量**电源**、**L₁** 和 **L₂** 两端的电压并记录。也试着把电压表夹在两个灯泡之间的绿色**连接导线**两端。',
        en: 'Measure in turn across the **supply**, across **L₁** and across **L₂** and record the values. Also clip the voltmeter once across the green **connecting lead** between the bulbs.'
      },
      goal: s => ['src', 's1', 's2'].every(v => s.records.some(r => r.topo === 'series' && r.c1 === 'l6' && r.c2 === 'l6' && r.vAt === v)) && s.vAt === 'w',
      done: {
        de: 'Netzgerät 12,00 V, L₁ 6,00 V, L₂ 6,00 V: Die Spannung **teilt sich** auf die beiden Lampen auf, **12 V = 6 V + 6 V**. Am Kabel liegen 0 V – über einem Draht „fällt“ praktisch keine Spannung ab.',
        zh: '电源 12.00 V，L₁ 6.00 V，L₂ 6.00 V：电压**分配**到两个灯泡上，**12 V = 6 V + 6 V**。导线两端是 0 V——导线上几乎没有电压。',
        en: 'Supply 12.00 V, L₁ 6.00 V, L₂ 6.00 V: the voltage is **shared** between the two bulbs, **12 V = 6 V + 6 V**. The lead shows 0 V – practically no voltage is "used up" along a wire.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['topo', 'c1', 'c2', 'U', 'record'] },
      text: {
        de: 'In der [[reihe]] gilt die [[maschenregel]]:\n\n<span class="formula">U = U₁ + U₂</span>\n\nDie Spannung der Quelle ist so groß wie die Summe der Spannungen an den einzelnen Bauteilen. Jede davon heißt [[teilspannung]]. Wähle unten „L₁ + L₂“: Über beide Lampen zusammen misst du wieder 12 V.\n\nBei zwei **gleichen** Lampen bekommt jede die Hälfte. Was passiert bei zwei **verschiedenen** Lampen?',
        zh: '在[[reihe]]中满足[[maschenregel]]：\n\n<span class="formula">U = U₁ + U₂</span>\n\n电源电压等于各个元件两端电压之和。每个元件两端的电压叫做[[teilspannung]]。在下面选择“L₁ + L₂”：两个灯泡合起来测得的电压又是 12 V。\n\n两个**相同**的灯泡各分得一半。如果是两个**不同**的灯泡呢？',
        en: 'In a [[reihe]] the [[maschenregel]] holds:\n\n<span class="formula">U = U₁ + U₂</span>\n\nThe source voltage equals the sum of the voltages across the single parts. Each of them is called a [[teilspannung]]. Choose "L₁ + L₂" below: across both bulbs together you measure 12 V again.\n\nTwo **identical** bulbs get half each. What happens with two **different** bulbs?'
      }
    },
    {
      type: 'predict',
      sim: { c1: 'l6', c2: 'l12h', comps: ['l6', 'l12h'], U: 12, vAt: 'src', locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: 'Halter 1: Lampe **6 V / 3 W** (kleiner Widerstand, bei Nennspannung etwa 12 Ω). Halter 2: Lampe **12 V / 3 W** (großer Widerstand, bei Nennspannung etwa 48 Ω). Beide in Reihe an 12 V. An welcher Lampe liegt die größere Spannung?',
        zh: '支架 1：**6 V / 3 W** 灯泡（电阻小，额定电压下约 12 Ω）。支架 2：**12 V / 3 W** 灯泡（电阻大，额定电压下约 48 Ω）。两者串联接在 12 V 上。哪个灯泡两端的电压更大？',
        en: 'Holder 1: bulb **6 V / 3 W** (small resistance, about 12 Ω at rated voltage). Holder 2: bulb **12 V / 3 W** (large resistance, about 48 Ω at rated voltage). Both in series on 12 V. Which bulb has the larger voltage across it?'
      },
      options: [
        { de: 'An der 12-V-Lampe mit dem größeren Widerstand', zh: '电阻较大的 12 V 灯泡', en: 'The 12 V bulb with the larger resistance' },
        { de: 'An der 6-V-Lampe mit dem kleineren Widerstand', zh: '电阻较小的 6 V 灯泡', en: 'The 6 V bulb with the smaller resistance' },
        { de: 'An beiden gleich viel: je 6 V', zh: '两个一样：各 6 V', en: 'The same at both: 6 V each' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'c2', 'U'] },
      text: {
        de: 'Miss die Spannung an **L₁** und an **L₂** und trage beide ein. Vergleiche die Helligkeit.',
        zh: '测量 **L₁** 和 **L₂** 两端的电压并记录。比较两个灯泡的亮度。',
        en: 'Measure the voltage across **L₁** and across **L₂** and record both. Compare how bright they are.'
      },
      goal: s => ['s1', 's2'].every(v => s.records.some(r => r.topo === 'series' && r.c1 === 'l6' && r.c2 === 'l12h' && r.vAt === v)),
      done: {
        de: 'L₁ (6 V / 3 W): **1,49 V**, L₂ (12 V / 3 W): **10,51 V** – zusammen wieder **12,00 V**. Der Strom ist in beiden gleich (232 mA), aber am größeren Widerstand liegt die größere Teilspannung. Die 6-V-Lampe glimmt nur schwach.',
        zh: 'L₁（6 V / 3 W）：**1.49 V**，L₂（12 V / 3 W）：**10.51 V**——加起来又是 **12.00 V**。两个灯泡中的电流相同（232 mA），但电阻较大的那个分得的电压较大。6 V 灯泡只发出微弱的光。',
        en: 'L₁ (6 V / 3 W): **1.49 V**, L₂ (12 V / 3 W): **10.51 V** – together again **12.00 V**. The current is the same in both (232 mA), but the larger resistance gets the larger partial voltage. The 6 V bulb only glows faintly.'
      }
    },
    {
      type: 'task',
      sim: { topo: 'parallel', topos: ['parallel'], c1: 'l6', c2: 'l12h', comps: ['l6', 'l12h'], U: 6, vAt: 'src', locked: ['topo', 'c1', 'c2', 'U'] },
      text: {
        de: 'Jetzt sind die beiden Lampen **parallel** geschaltet, das Netzgerät liefert 6 V. Miss am **Netzgerät**, an **L₁** und an **L₂**.',
        zh: '现在两个灯泡**并联**，电源电压为 6 V。分别测量**电源**、**L₁** 和 **L₂** 两端的电压。',
        en: 'Now the two bulbs are connected **in parallel** and the supply gives 6 V. Measure across the **supply**, across **L₁** and across **L₂**.'
      },
      goal: s => ['src', 's1', 's2'].every(v => s.records.some(r => r.topo === 'parallel' && r.vAt === v)),
      done: {
        de: 'Überall **6,00 V**: In der [[parallel]] liegt an jedem Zweig die **volle Spannung** der Quelle, ganz gleich, welche Lampe darin steckt: U = U₁ = U₂.',
        zh: '处处都是 **6.00 V**：在[[parallel]]中，每条支路两端都是电源的**全部电压**，不管支路里是哪个灯泡：U = U₁ = U₂。',
        en: '**6.00 V** everywhere: in a [[parallel]] every branch has the **full voltage** of the source, whichever bulb is in it: U = U₁ = U₂.'
      }
    },
    {
      type: 'predict',
      sim: { topo: 'series', topos: ['series'], c1: 'l6', c2: 'none', comps: ['l6', 'none'], U: 12, vAt: 'src', locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
      text: {
        de: 'Wieder die Reihenschaltung an 12 V – aber die Lampe L₂ ist **herausgeschraubt**, Halter 2 ist leer. Kein Strom fließt, L₁ bleibt dunkel. Was zeigt das Voltmeter an den Anschlüssen des **leeren Halters**?',
        zh: '又回到接在 12 V 上的串联电路——但灯泡 L₂ 被**拧下来**了，支架 2 是空的。没有电流，L₁ 不亮。把电压表接在**空支架**的两端，读数是多少？',
        en: 'The series circuit on 12 V again – but bulb L₂ has been **unscrewed**, holder 2 is empty. No current flows, L₁ stays dark. What does the voltmeter show across the **empty holder**?'
      },
      options: [
        { de: '12 V', zh: '12 V', en: '12 V' },
        { de: '0 V, weil kein Strom fließt', zh: '0 V，因为没有电流', en: '0 V, because no current flows' },
        { de: '6 V', zh: '6 V', en: '6 V' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['topo', 'c1', 'c2', 'U'] },
      text: {
        de: 'Prüfe es nach: Miss an der Lücke (**Halter 2**) und an der Lampe **L₁** und trage beide Werte ein.',
        zh: '验证一下：测量断开处（**支架 2**）和灯泡 **L₁** 两端的电压，并记录两个数值。',
        en: 'Check it: measure across the gap (**holder 2**) and across bulb **L₁** and record both values.'
      },
      goal: s => ['s1', 's2'].every(v => s.records.some(r => r.topo === 'series' && r.c2 === 'none' && r.vAt === v)),
      done: {
        de: 'An der Lücke liegen die vollen **12 V**, an L₁ dagegen **0 V**. Spannung gibt es auch ohne Strom! So findet man eine Unterbrechung im Stromkreis: Die ganze Spannung liegt an der Stelle, an der der Kreis offen ist. Deshalb: Vor dem Lampenwechsel immer abschalten.',
        zh: '断开处有全部的 **12 V**，而 L₁ 两端是 **0 V**。没有电流时也可以有电压！用这种方法可以找到电路中的断点：全部电压都加在电路断开的地方。所以：换灯泡之前一定要先断电。',
        en: 'The gap has the full **12 V**, while L₁ has **0 V**. There can be voltage without current! This is how you find a break in a circuit: the whole voltage sits where the circuit is open. That is why you always switch off before changing a bulb.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['record'] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[spannung]] U ist der Antrieb des Stroms; Einheit 1 [[volt]] (1 V).</li><li>Das [[voltmeter]] wird **parallel** zum Bauteil angeschlossen, Rot zur Plus-Seite.</li><li>[[reihe]]: U = U₁ + U₂ ([[maschenregel]]). Am größeren Widerstand liegt die größere [[teilspannung]].</li><li>[[parallel]]: An jedem Zweig liegt die volle Spannung, U = U₁ = U₂.</li><li>An einem Kabel liegen fast 0 V; an einer Unterbrechung liegt die ganze Spannung.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[spannung]] U 是电流的推动力；单位是 1 [[volt]]（1 V）。</li><li>[[voltmeter]]与元件**并联**，红色导线接正极一侧。</li><li>[[reihe]]：U = U₁ + U₂（[[maschenregel]]）。电阻较大的元件分得的[[teilspannung]]较大。</li><li>[[parallel]]：每条支路两端都是全部电压，U = U₁ = U₂。</li><li>导线两端几乎是 0 V；电路断开处有全部电压。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[spannung]] U drives the current; unit 1 [[volt]] (1 V).</li><li>The [[voltmeter]] is connected **in parallel** with the part, red to the positive side.</li><li>[[reihe]]: U = U₁ + U₂ ([[maschenregel]]). The larger resistance gets the larger [[teilspannung]].</li><li>[[parallel]]: every branch has the full voltage, U = U₁ = U₂.</li><li>A lead has almost 0 V across it; a break in the circuit has the whole voltage.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Drei gleiche Lampen sind in Reihe an 9 V angeschlossen. Welche Spannung liegt an jeder Lampe?', zh: '三个相同的灯泡串联接在 9 V 电源上。每个灯泡两端的电压是多少？', en: 'Three identical bulbs are connected in series to 9 V. What is the voltage across each bulb?' },
          options: [{ de: '3 V', zh: '3 V', en: '3 V' }, { de: '9 V', zh: '9 V', en: '9 V' }, { de: '27 V', zh: '27 V', en: '27 V' }],
          answer: 0,
          explain: { de: 'In der Reihenschaltung teilt sich die Spannung auf: U = U₁ + U₂ + U₃. Bei drei gleichen Lampen bekommt jede ein Drittel: 9 V : 3 = 3 V.', zh: '串联电路中电压被分配：U = U₁ + U₂ + U₃。三盏相同的灯各分到三分之一：9 V ÷ 3 = 3 V。', en: 'In a series circuit the voltage is shared: U = U₁ + U₂ + U₃. With three identical lamps each gets a third: 9 V ÷ 3 = 3 V.' }
        },
        {
          q: { de: 'Zwei Lampen sind parallel an eine 4,5-V-Batterie angeschlossen. Wie groß ist die Spannung an jeder Lampe?', zh: '两个灯泡并联接在 4.5 V 电池上。每个灯泡两端的电压是多少？', en: 'Two bulbs are connected in parallel to a 4.5 V battery. What is the voltage across each bulb?' },
          options: [{ de: '4,5 V', zh: '4.5 V', en: '4.5 V' }, { de: '2,25 V', zh: '2.25 V', en: '2.25 V' }, { de: '9 V', zh: '9 V', en: '9 V' }],
          answer: 0,
          explain: { de: 'In der Parallelschaltung liegt jedes Bauteil direkt an der Spannungsquelle: Jede Lampe bekommt die vollen 4,5 V.', zh: '并联电路中每个元件都直接接在电源两端：每盏灯都得到完整的 4.5 V。', en: 'In a parallel circuit each component is connected directly across the source: each lamp gets the full 4.5 V.' }
        },
        {
          q: { de: 'In einer Reihenschaltung an 12 V misst du an der ersten Lampe 8 V. Wie groß ist die Spannung an der zweiten?', zh: '在接在 12 V 上的串联电路中，第一个灯泡两端测得 8 V。第二个灯泡两端的电压是多少？', en: 'In a series circuit on 12 V you measure 8 V across the first bulb. What is the voltage across the second?' },
          options: [{ de: '4 V', zh: '4 V', en: '4 V' }, { de: '8 V', zh: '8 V', en: '8 V' }, { de: '20 V', zh: '20 V', en: '20 V' }],
          answer: 0,
          explain: { de: 'Die Teilspannungen addieren sich zur Gesamtspannung: 12 V − 8 V = 4 V.', zh: '各部分电压之和等于总电压：12 V − 8 V = 4 V。', en: 'The partial voltages add up to the total voltage: 12 V − 8 V = 4 V.' }
        },
        {
          q: { de: 'Wie wird ein Voltmeter richtig angeschlossen?', zh: '电压表应该怎样正确连接？', en: 'How is a voltmeter connected correctly?' },
          options: [{ de: 'Parallel zu dem Bauteil, dessen Spannung man messen will', zh: '与要测电压的元件并联', en: 'In parallel with the part whose voltage you want' }, { de: 'In Reihe mit dem Bauteil', zh: '与元件串联', en: 'In series with the part' }, { de: 'Nur an den Pluspol', zh: '只接在正极上', en: 'Only to the positive terminal' }],
          answer: 0,
          explain: { de: 'Ein Voltmeter misst den Unterschied zwischen zwei Punkten. Darum klemmt man es mit seinen zwei Kabeln parallel an die beiden Anschlüsse des Bauteils – es wird nicht in den Stromkreis eingebaut.', zh: '电压表测量的是两点之间的电压。所以要用它的两根导线并联在元件的两个接线端上——而不是串联接入电路。', en: 'A voltmeter measures the difference between two points. So it is clipped with its two leads in parallel across the two terminals of the component – it is not built into the circuit.' }
        }
      ]
    }
  ]
});
