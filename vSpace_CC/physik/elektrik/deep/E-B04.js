/* E-B04 · Wissen: Die Stromstärke messen / 测量电流 / Measuring current */
Lab.deep({
  id: 'E-B04',
  lead: {
    de: 'Die [[stromstaerke]] I sagt, wie viel elektrische Ladung pro Sekunde an einer Stelle des Drahtes vorbeifließt; ihre Einheit ist das [[ampere]] (A). Man misst sie mit einem [[amperemeter]], das **in Reihe** in den Stromkreis geschaltet wird. In der Reihenschaltung ist die Stromstärke überall gleich, in der Parallelschaltung gilt die [[knotenregel]]: **I = I₁ + I₂**.',
    zh: '[[stromstaerke]] I 表示每秒有多少电荷流过导线的某一处；单位是[[ampere]]（A）。测量它要用[[amperemeter]]，并且必须**串联**接入电路。串联电路中各处电流相等；并联电路中遵守[[knotenregel]]：**I = I₁ + I₂**。',
    en: 'The [[stromstaerke]] I tells you how much electric charge passes a point of the wire every second; its unit is the [[ampere]] (A). You measure it with an [[amperemeter]] connected **in series** in the circuit. In a series circuit the current is the same everywhere; in a parallel circuit the [[knotenregel]] holds: **I = I₁ + I₂**.'
  },
  seen: {
    de: `Zuerst hast du das Amperemeter an der Messstelle **A** angeschlossen, den Schalter geschlossen und am Multimeter **0,25 A** abgelesen. Dort floss der Strom noch nicht durch die Lampen.

Dann hast du in der **Reihenschaltung** auch an **B** (zwischen den Lampen) und **C** (hinter den Lampen) gemessen:

<table><tr><th>Messstelle</th><th>A (vor L2)</th><th>B (zwischen den Lampen)</th><th>C (hinter L1)</th></tr><tr><td>I</td><td>0,25 A</td><td>0,25 A</td><td>0,25 A</td></tr></table>

Überall derselbe Wert. Die Lampen haben nichts „weggenommen“.

Danach hast du in der **Parallelschaltung** mit zwei Lampen an drei Stellen gemessen:

<table><tr><th>Messstelle</th><th>I (Hauptleitung)</th><th>I₁ (Zweig L1)</th><th>I₂ (Zweig L2)</th></tr><tr><td>Stromstärke</td><td>1,00 A</td><td>0,50 A</td><td>0,50 A</td></tr></table>

Die Zweigströme ergeben zusammen den Strom in der Hauptleitung. Das Netzgerät zeigt ebenfalls 1,00 A.

Zuletzt hast du die Lampe **L2** herausgedreht, während das Amperemeter **I₁** maß. I₁ blieb bei 0,50 A. In der Hauptleitung floss nur noch 0,50 A, denn I₂ war 0 A.`,
    zh: `首先你把电流表接在测量点 **A**，合上开关，在万用表上读到 **0.25 A**。那里的电流还没有流过灯泡。

接着在**串联电路**中，你又在 **B**（两灯之间）和 **C**（灯泡后面）测量：

<table><tr><th>测量点</th><th>A（L2 之前）</th><th>B（两灯之间）</th><th>C（L1 之后）</th></tr><tr><td>I</td><td>0.25 A</td><td>0.25 A</td><td>0.25 A</td></tr></table>

每处数值都一样。灯泡并没有“拿走”任何电流。

然后你研究了有两个灯泡的**并联电路**，在三处测量：

<table><tr><th>测量点</th><th>I（干路）</th><th>I₁（L1 支路）</th><th>I₂（L2 支路）</th></tr><tr><td>电流</td><td>1.00 A</td><td>0.50 A</td><td>0.50 A</td></tr></table>

两条支路的电流加起来，正好等于干路电流。学生电源上也显示 1.00 A。

最后你把灯泡 **L2** 拧下来，同时电流表在测 **I₁**。I₁ 仍是 0.50 A。干路里只剩 0.50 A，因为 I₂ 为 0 A。`,
    en: `First you connected the ammeter at measuring point **A**, closed the switch and read **0.25 A** on the multimeter. There the current had not yet passed through the bulbs.

Then, in the **series circuit**, you also measured at **B** (between the bulbs) and **C** (after the bulbs):

<table><tr><th>Measuring point</th><th>A (before L2)</th><th>B (between the bulbs)</th><th>C (after L1)</th></tr><tr><td>I</td><td>0.25 A</td><td>0.25 A</td><td>0.25 A</td></tr></table>

The same value everywhere. The bulbs did not "take away" anything.

After that you examined the **parallel circuit** with two bulbs and measured at three points:

<table><tr><th>Measuring point</th><th>I (main line)</th><th>I₁ (branch L1)</th><th>I₂ (branch L2)</th></tr><tr><td>Current</td><td>1.00 A</td><td>0.50 A</td><td>0.50 A</td></tr></table>

The two branch currents together make exactly the current in the main line. The power supply shows 1.00 A as well.

Finally you unscrewed bulb **L2** while the ammeter was measuring **I₁**. I₁ stayed at 0.50 A. Only 0.50 A flowed in the main line, because I₂ was 0 A.`
  },
  why: {
    de: `Denke an Wasser in einem geschlossenen Rohrkreislauf: Pro Sekunde fließt an jeder Stelle gleich viel Wasser vorbei, sonst würde es sich irgendwo stauen. Genauso geht elektrische Ladung im Stromkreis nicht verloren und entsteht nicht neu. Pro Sekunde fließt deshalb vor, zwischen und hinter den Lampen gleich viel Ladung vorbei – die Stromstärke ist überall gleich.

Eine Lampe verbraucht also keine Ladung. Sie wandelt **Energie** um: Die vom Strom transportierte Energie wird als Licht und Wärme abgegeben.

An einem **Knoten** teilt sich der Strom auf. Was pro Sekunde in den Knoten hineinfließt, muss auch wieder herausfließen: Der Hauptstrom ist so groß wie alle Zweigströme zusammen. Beide Lampen haben hier gleich viel Strom (je 0,50 A), deshalb teilt sich der Strom zu gleichen Teilen.

Warum blieb I₁ unverändert, als L2 herausgedreht wurde? Das Netzgerät hält seine Spannung, und der Zweig von L1 hängt weiter an dieser Spannung. Für seinen Strom ist es egal, ob nebenan ein zweiter Zweig besteht. Nur die Hauptleitung merkt es.

Das Amperemeter muss **in Reihe** liegen, weil der Strom hindurchfließen soll. Es hat fast keinen Widerstand und verändert den Strom kaum.`,
    zh: `想一想封闭水管循环里的水：每秒流过管子每一处的水量相同，否则某处的水会堆积。电路中的电荷也是这样：不会消失，也不会凭空产生。所以每秒流过灯泡前面、中间和后面的电荷一样多——各处电流相等。

因此灯泡并不消耗电荷。它转化的是**能量**：电流输送的能量以光和热的形式放出。

在**节点**处，电流分开。每秒流进节点的电荷，也必须流出去：干路电流等于各支路电流之和。这里两个灯泡的电流相同（各 0.50 A），所以电流平分。

L2 被拧下来时，为什么 I₁ 没有变化？电源保持电压不变，L1 的支路仍然接在这个电压上。对它的电流来说，旁边有没有另一条支路没有区别。只有干路会察觉。

电流表必须**串联**，因为电流要从它里面流过。它的电阻几乎为零，几乎不改变电流。`,
    en: `Think of water in a closed pipe loop: every second the same amount of water passes every point, otherwise it would pile up somewhere. Electric charge in a circuit is the same: it is not lost and not newly created. So every second the same amount of charge passes before, between and after the bulbs – the current is the same everywhere.

A bulb therefore does not use up charge. It converts **energy**: the energy the current carries is given off as light and heat.

At a **junction** the current splits. Whatever flows into the junction every second must flow out again: the main current is as big as all the branch currents together. Here both bulbs carry the same current (0.50 A each), so the current splits into equal parts.

Why did I₁ stay unchanged when L2 was unscrewed? The power supply keeps its voltage, and the branch of L1 is still connected to that voltage. For its current it makes no difference whether a second branch exists next to it. Only the main line notices.

The ammeter must be **in series** because the current has to flow through it. It has almost no resistance and hardly changes the current.`
  },
  formula: {
    intro: {
      de: 'Aus der Ladungserhaltung folgen zwei Regeln: In der Reihenschaltung ist die Stromstärke überall gleich. In der Parallelschaltung ist sie vor dem Knoten so groß wie die Summe der Zweigströme.',
      zh: '电荷守恒给出两条简单的规则。串联时各处电流相等。并联时，节点之前的电流等于各支路电流之和。',
      en: 'Conservation of charge gives two simple rules. In a series circuit every current is equal. In a parallel circuit the current before the junction equals the sum of the branch currents.'
    },
    eq: 'I = I₁ + I₂',
    read: {
      de: 'I gleich I eins plus I zwei. (Reihenschaltung: I = I₁ = I₂.)',
      zh: 'I 等于 I₁ 加 I₂。（串联：I = I₁ = I₂。）',
      en: 'I equals I one plus I two. (Series circuit: I = I₁ = I₂.)'
    },
    symbols: [
      ['I', { de: 'Stromstärke in der Hauptleitung in Ampere (A)', zh: '干路电流，单位安培（A）', en: 'current in the main line in amperes (A)' }],
      ['I₁, I₂', { de: 'Stromstärken in den beiden Zweigen in Ampere (A)', zh: '两条支路的电流，单位安培（A）', en: 'currents in the two branches in amperes (A)' }]
    ],
    example: {
      de: `Parallelschaltung aus dem Experiment: I = I₁ + I₂ = 0,50 A + 0,50 A = **1,00 A** – das zeigt auch das Netzgerät.

Mit herausgedrehter Lampe L2: I = 0,50 A + 0 A = **0,50 A**.`,
      zh: `实验中的并联电路：I = I₁ + I₂ = 0.50 A + 0.50 A = **1.00 A**——学生电源上也显示这个数。

拧下 L2 之后：I = 0.50 A + 0 A = **0.50 A**。`,
      en: `The parallel circuit from the experiment: I = I₁ + I₂ = 0.50 A + 0.50 A = **1.00 A** – the power supply shows this too.

With bulb L2 unscrewed: I = 0.50 A + 0 A = **0.50 A**.`
    },
    deeper: {
      de: 'Die Knotenregel gilt für jeden Knoten und auch für mehr als zwei Zweige: Die Summe der zufließenden Ströme ist gleich der Summe der abfließenden Ströme. Sie ist ein Spezialfall der Ladungserhaltung.',
      zh: '节点定律对每个节点都成立，支路多于两条时也成立：流入的电流之和等于流出的电流之和。它是电荷守恒的一个特例。',
      en: 'The junction rule holds for every junction and also for more than two branches: the sum of the currents flowing in equals the sum of the currents flowing out. It is a special case of conservation of charge.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Lampen verbrauchen Strom, hinter ihnen fließt weniger.“', zh: '“灯泡消耗电流，所以它们后面的电流变小。”', en: '"The bulbs use up current, so less flows after them."' },
      fix: {
        de: 'In der Reihenschaltung hast du überall 0,25 A gemessen. Verbraucht wird Energie, nicht Strom: Die Lampen wandeln sie in Licht und Wärme um.',
        zh: '在串联电路中你到处测到的都是 0.25 A。消耗的是能量而不是电流：灯泡把能量转化成光和热。',
        en: 'In the series circuit you measured 0.25 A everywhere. What is used up is energy, not current: the bulbs convert it into light and heat.'
      }
    },
    {
      claim: { de: '„Das Amperemeter kann man einfach parallel zur Lampe anschließen.“', zh: '“电流表可以直接和灯泡并联。”', en: '"You can simply connect the ammeter in parallel with the bulb."' },
      fix: {
        de: 'Das Amperemeter muss **in Reihe** liegen, damit der Strom hindurchfließt. Parallel zu einer Lampe oder direkt an der Quelle bietet es dem Strom einen Weg fast ohne Widerstand – ein [[kurzschluss]].',
        zh: '电流表必须**串联**，电流才会从中流过。如果与灯泡并联，甚至直接接在电源两端，它几乎没有电阻，就给电流提供了一条通路——这就是[[kurzschluss]]。',
        en: 'The ammeter has to be **in series** so that the current flows through it. In parallel with a bulb, or straight across the power source, it gives the current a path with almost no resistance – that is a [[kurzschluss]].'
      }
    },
    {
      claim: { de: '„Dreht man in der Parallelschaltung L2 heraus, wird der Strom durch L1 größer.“', zh: '“并联电路中拧下 L2，通过 L1 的电流会变大。”', en: '"In a parallel circuit, unscrewing L2 makes the current through L1 bigger."' },
      fix: {
        de: 'Nicht, wenn das Netzgerät seine Spannung hält (wie im Experiment): I₁ blieb bei 0,50 A. Nur die Stromstärke in der Hauptleitung sinkt von 1,00 A auf 0,50 A, weil der Zweig von L2 fehlt.',
        zh: '电源保持电压不变时（像实验中那样）并不会：I₁ 仍是 0.50 A。只有干路电流从 1.00 A 降到 0.50 A，因为 L2 那条支路没有了。',
        en: 'Not if the power supply keeps its voltage (as in the experiment): I₁ stayed at 0.50 A. Only the current in the main line drops from 1.00 A to 0.50 A, because the branch of L2 is missing.'
      }
    },
    {
      claim: { de: '„In der Parallelschaltung ist die Stromstärke überall gleich.“', zh: '“并联电路中各处电流相等。”', en: '"In a parallel circuit the current is the same everywhere."' },
      fix: {
        de: 'Das gilt für die Reihenschaltung. In der Parallelschaltung teilt sich der Strom am Knoten auf: In unserem Fall fließen 1,00 A in der Hauptleitung, aber nur je 0,50 A in den Zweigen.',
        zh: '这是串联电路的规律。并联电路中电流在节点处分开：我们的实验里干路是 1.00 A，每条支路只有 0.50 A。',
        en: 'That is the rule for the series circuit. In a parallel circuit the current splits at the junction: in our case 1.00 A flows in the main line, but only 0.50 A in each branch.'
      }
    }
  ],
  life: {
    de: `**Messgeräte:** Multimeter sind in Werkstätten und Elektroniklaboren Alltag. Wer einen Strom messen will, muss den Stromkreis auftrennen und das Messgerät dazwischen setzen – wie bei den Messstellen A, B und C.

**Sicherungen:** Eine Sicherung in der Hauptleitung wird von der Summe aller Zweigströme durchflossen. Schaltest du in einer Steckdosenleiste mehr Geräte parallel ein, wächst der Gesamtstrom, so wie I = I₁ + I₂ es sagt.

Im nächsten Experiment geht es darum, was im Draht fließt: Elektronen – und in welche Richtung.`,
    zh: `**测量仪器：** 万用表在工场和电子实验室里是日常用品。要测电流，就得把电路断开，把仪表接进去——就像测量点 A、B、C 那样。

**保险丝：** 干路里的保险丝要通过所有支路电流的总和。在插线板上并联的用电器越多，总电流就越大，正如 I = I₁ + I₂ 所说。

下一个实验要研究：导线里到底是什么在流动——电子，以及它们朝哪个方向流。`,
    en: `**Measuring instruments:** multimeters are everyday equipment in workshops and electronics labs. To measure a current you have to open the circuit and put the meter in between – just like at points A, B and C.

**Fuses:** a fuse in the main line carries the sum of all branch currents. If you switch on more devices in parallel on a power strip, the total current grows, just as I = I₁ + I₂ says.

The next experiment is about what actually flows in the wire: electrons – and in which direction.`
  },
  quiz: [
    {
      q: {
        de: 'In einer Reihenschaltung mit drei Lampen misst du hinter der ersten Lampe 0,3 A. Wie groß ist die Stromstärke hinter der dritten Lampe?',
        zh: '在有三个灯泡的串联电路中，你在第一个灯泡后面测得 0.3 A。第三个灯泡后面的电流是多少？',
        en: 'In a series circuit with three bulbs you measure 0.3 A after the first bulb. What is the current after the third bulb?'
      },
      options: [
        { de: '0,3 A', zh: '0.3 A', en: '0.3 A' },
        { de: '0,1 A', zh: '0.1 A', en: '0.1 A' },
        { de: '0,9 A', zh: '0.9 A', en: '0.9 A' },
        { de: '0 A', zh: '0 A', en: '0 A' }
      ],
      answer: 0,
      explain: { de: 'In der Reihenschaltung ist die Stromstärke an jeder Stelle gleich, auch hinter der dritten Lampe.', zh: '串联电路中各处电流相等，第三个灯泡后面也一样。', en: 'In a series circuit the current is the same at every point, also after the third bulb.' }
    },
    {
      q: {
        de: 'In einer Parallelschaltung aus zwei Lampen fließen in den Zweigen I₁ = 0,2 A und I₂ = 0,4 A. Wie groß ist die Stromstärke in der Hauptleitung?',
        zh: '在两个灯泡并联的电路中，两条支路的电流分别是 I₁ = 0.2 A 和 I₂ = 0.4 A。干路电流是多少？',
        en: 'In a parallel circuit of two bulbs the branch currents are I₁ = 0.2 A and I₂ = 0.4 A. What is the current in the main line?'
      },
      options: [
        { de: '0,6 A', zh: '0.6 A', en: '0.6 A' },
        { de: '0,2 A', zh: '0.2 A', en: '0.2 A' },
        { de: '0,4 A', zh: '0.4 A', en: '0.4 A' },
        { de: '0,3 A', zh: '0.3 A', en: '0.3 A' }
      ],
      answer: 0,
      explain: { de: 'Knotenregel: I = I₁ + I₂ = 0,2 A + 0,4 A = 0,6 A.', zh: '节点定律：I = I₁ + I₂ = 0.2 A + 0.4 A = 0.6 A。', en: 'Junction rule: I = I₁ + I₂ = 0.2 A + 0.4 A = 0.6 A.' }
    },
    {
      q: {
        de: 'Wie schließt man ein Amperemeter an, um den Strom durch eine Lampe zu messen?',
        zh: '要测量通过一个灯泡的电流，电流表应该怎样连接？',
        en: 'How do you connect an ammeter to measure the current through a bulb?'
      },
      options: [
        { de: 'In Reihe mit der Lampe, sodass der Strom hindurchfließt.', zh: '与灯泡串联，让电流从电流表中流过。', en: 'In series with the bulb, so that the current flows through it.' },
        { de: 'Parallel zur Lampe.', zh: '与灯泡并联。', en: 'In parallel with the bulb.' },
        { de: 'Direkt an die beiden Pole der Spannungsquelle.', zh: '直接接在电源的两极上。', en: 'Straight across the two terminals of the power source.' }
      ],
      answer: 0,
      explain: { de: 'Der Strom muss durch das Amperemeter fließen. Parallel oder direkt an der Quelle wäre es ein Kurzschluss.', zh: '电流必须流过电流表。并联或直接接电源会造成短路。', en: 'The current has to flow through the ammeter. In parallel or straight across the source it would be a short circuit.' }
    }
  ],
  ledger: [
    { v: 0.3, calc: () => 0.3, note: 'quiz 1 given' },
    { v: 0.1, calc: () => 0.3 / 3, note: 'quiz 1 wrong option' },
    { v: 0.9, calc: () => 0.3 * 3, note: 'quiz 1 wrong option' },
    { v: 0.2, calc: () => 0.2, note: 'quiz 2 given I1' },
    { v: 0.4, calc: () => 0.4, note: 'quiz 2 given I2' },
    { v: 0.25, calc: () => 6 / (2 * 12), note: 'series current at A, B, C (A): U/(2R), U = 6 V, R = 12 Ω' },
    { v: 0.5, calc: () => 6 / 12, note: 'branch current I1 = I2 = U/R (A), parallel' },
    { v: 1.0, calc: () => 6 / 12 + 6 / 12, note: 'main current I (A), = power supply display' },
    { v: 0.6, calc: () => 0.2 + 0.4, note: 'quiz 2 sum' },
    { v: 0.5, calc: () => 6 / 12 + 0, note: 'main current with L2 unscrewed (A)' }
  ]
});
