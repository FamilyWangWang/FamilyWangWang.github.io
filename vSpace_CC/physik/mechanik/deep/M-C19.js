/* M-C19 · Wissen: Federn kombinieren: hintereinander und nebeneinander / 弹簧的串联与并联 / Combining springs: in a row and side by side */
Lab.deep({
  id: 'M-C19',
  lead: {
    de: 'Zwei gleiche Federn lassen sich auf zwei Arten kombinieren. **Hintereinander** wird das Paar weicher: Die [[federkonstante]] halbiert sich. **Nebeneinander** wird es härter: Die Federkonstante verdoppelt sich. Der Grund steht im [[hooke|hookeschen Gesetz]] s = F : D – es kommt darauf an, welche Kraft jede einzelne Feder trägt.',
    zh: '两根相同的弹簧有两种组合方式。**串联**时弹簧组变软：[[federkonstante]]减半。**并联**时弹簧组变硬：劲度系数加倍。原因就在[[hooke]] s = F ÷ D 里——关键是每一根弹簧各自承受多大的力。',
    en: 'Two identical springs can be combined in two ways. **In a row** the pair becomes softer: the [[federkonstante|spring constant]] halves. **Side by side** it becomes stiffer: the spring constant doubles. The reason lies in [[hooke|Hooke\'s law]] s = F ÷ D – what matters is which force each single spring carries.'
  },
  seen: {
    de: `Du hast mit einer einzelnen Feder angefangen: D = 20 N/m. Bei F = 2 N verlängert sie sich um s = 2 N : 20 N/m = 0,1 m = **10 cm**. Das ist der Vergleichswert für alles Weitere.

Dann kamen zwei gleiche Federn dazu, wieder bei 2 N:

<table><tr><th>Anordnung</th><th>D</th><th>s bei 2 N</th></tr><tr><td>eine Feder</td><td>20 N/m</td><td>10 cm</td></tr><tr><td>zwei hintereinander</td><td>10 N/m</td><td>20 cm</td></tr><tr><td>zwei nebeneinander</td><td>40 N/m</td><td>5 cm</td></tr></table>

**Hintereinander** hängt die untere Feder an der oberen. Jede Feder spürt die volle Kraft von 2 N und streckt sich um 10 cm, im Ganzen sind es 20 cm. **Nebeneinander** hängen beide Federn am selben Gewicht: Jede trägt nur 1 N und streckt sich um 1 N : 20 N/m = 5 cm. Das Paar verlängert sich dann insgesamt um 5 cm.

Bei der ersten Aufgabe hingen die Federn hintereinander (D = 10 N/m). Gesucht war die Kraft für 30 cm: F = D · s = 10 N/m · 0,3 m = **3 N**. Bei der zweiten Aufgabe hingen sie nebeneinander (D = 40 N/m), und für 10 cm brauchtest du F = 40 N/m · 0,1 m = **4 N** – doppelt so viel wie bei einer einzelnen Feder (2 N).

Im Schaubild des Labors liegen die drei Geraden s über F mit verschiedener Steigung: Die weichste Kombination (hintereinander) verläuft am steilsten, die härteste (nebeneinander) am flachsten.`,
    zh: `你先从一根弹簧开始：D = 20 N/m。F = 2 N 时它伸长 s = 2 N ÷ 20 N/m = 0.1 m = **10 cm**。这是后面所有比较的基准。

然后加上第二根相同的弹簧，仍然是 2 N：

<table><tr><th>排列方式</th><th>D</th><th>2 N 时的 s</th></tr><tr><td>一根弹簧</td><td>20 N/m</td><td>10 cm</td></tr><tr><td>两根串联</td><td>10 N/m</td><td>20 cm</td></tr><tr><td>两根并联</td><td>40 N/m</td><td>5 cm</td></tr></table>

**串联**时，下面的弹簧挂在上面的弹簧下端。每根弹簧都感受到全部的 2 N，各伸长 10 cm，合计 20 cm。**并联**时，两根弹簧挂在同一个重物上：每根只承受 1 N，伸长 1 N ÷ 20 N/m = 5 cm。于是整个弹簧组一共伸长 5 cm。

第一个任务里弹簧是串联的（D = 10 N/m）。要伸长 30 cm，所需的力是 F = D · s = 10 N/m · 0.3 m = **3 N**。第二个任务里弹簧是并联的（D = 40 N/m），伸长 10 cm 需要 F = 40 N/m · 0.1 m = **4 N**——是单根弹簧（2 N）的两倍。

在实验室的图中，三条 s–F 直线的斜率各不相同：最软的组合（串联）最陡，最硬的（并联）最平。`,
    en: `You started with a single spring: D = 20 N/m. At F = 2 N it stretches by s = 2 N ÷ 20 N/m = 0.1 m = **10 cm**. That is the reference value for everything else.

Then a second identical spring was added, again at 2 N:

<table><tr><th>Arrangement</th><th>D</th><th>s at 2 N</th></tr><tr><td>one spring</td><td>20 N/m</td><td>10 cm</td></tr><tr><td>two in a row</td><td>10 N/m</td><td>20 cm</td></tr><tr><td>two side by side</td><td>40 N/m</td><td>5 cm</td></tr></table>

**In a row**, the lower spring hangs from the upper one. Each spring feels the full 2 N and stretches by 10 cm, 20 cm in total. **Side by side**, both springs hang from the same weight: each carries only 1 N and stretches by 1 N ÷ 20 N/m = 5 cm. The pair as a whole then stretches by 5 cm.

In the first task the springs hung in a row (D = 10 N/m). For 30 cm you needed F = D · s = 10 N/m · 0.3 m = **3 N**. In the second task they hung side by side (D = 40 N/m), and for 10 cm you needed F = 40 N/m · 0.1 m = **4 N** – twice as much as for a single spring (2 N).

In the lab's graph the three straight lines of s against F have different slopes: the softest combination (in a row) is the steepest, the stiffest (side by side) the flattest.`
  },
  why: {
    de: `Alles folgt aus zwei einfachen Regeln. Wir nehmen an, dass die Federn selbst kaum etwas wiegen und das Gewicht ruhig hängt.

**Hintereinander** läuft die Kraft durch beide Federn hindurch. Die untere Feder muss das Gewicht halten, die obere muss das Gewicht **und** die untere Feder festhalten – also trägt jede die volle Kraft F. Die Verlängerungen **addieren** sich: s = s₁ + s₂. Bei gleichen Federn ist das doppelt so viel wie bei einer, also halb so große Federkonstante.

**Nebeneinander** teilt sich die Kraft auf. Beide Federn werden gleich weit gedehnt, denn sie hängen am selben Gewicht. Damit tragen gleiche Federn gleiche Anteile, jede F / 2. Die Kräfte **addieren** sich: F = F₁ + F₂. Für dieselbe Verlängerung braucht das Paar doppelt so viel Kraft, also doppelte Federkonstante.

Ein Bild dazu: Ein Seil trägt die ganze Last allein. Hängen zwei Seile nebeneinander, hat jedes weniger zu tragen und dehnt sich weniger. Reihst du dagegen zwei Seile hintereinander, dehnt sich die Kette stärker, denn jedes Stück wird gedehnt.

Auch das Halbieren einer Feder passt dazu: Eine ganze Feder verhält sich wie zwei Hälften hintereinander. Zwei Hälften hintereinander ergeben D, also hat jede Hälfte 2D. Eine kürzere Feder ist härter.`,
    zh: `一切都来自两条简单的规则。我们假设弹簧本身几乎没有重量，重物静止悬挂。

**串联**时，力要依次通过两根弹簧。下面的弹簧要托住重物，上面的弹簧要托住重物**和**下面的弹簧——所以每根弹簧都承受全部的力 F。伸长量**相加**：s = s₁ + s₂。弹簧相同时，总伸长量是单根的两倍，所以劲度系数减半。

**并联**时，力被分担。两根弹簧挂在同一个重物上，伸长得一样多。因此相同的弹簧承担相同的份额，每根 F / 2。力**相加**：F = F₁ + F₂。要达到同样的伸长，弹簧组需要两倍的力，所以劲度系数加倍。

打个比方：一根绳子独自承担全部重量。两根绳子并排挂时，每根承担得少，伸长得也少。而把两根绳子首尾相接时，整条绳子伸长得更多，因为每一段都被拉长。

把弹簧截成两半也符合这个道理：整根弹簧相当于两半串联。两半串联得到 D，所以每一半是 2D。更短的弹簧更硬。`,
    en: `Everything follows from two simple rules. We assume the springs themselves weigh almost nothing and the weight hangs at rest.

**In a row**, the force runs through both springs. The lower spring has to hold the weight, the upper one has to hold the weight **and** the lower spring – so each carries the full force F. The extensions **add**: s = s₁ + s₂. With identical springs that is twice as much as for one, so half the spring constant.

**Side by side**, the force is shared. Both springs are stretched equally far, because they hang from the same weight. So identical springs take equal parts, each F / 2. The forces **add**: F = F₁ + F₂. For the same extension the pair needs twice the force, so twice the spring constant.

A picture: one rope carries the whole load alone. Two ropes side by side each carry less and each stretches less. Put two ropes end to end instead, and the chain stretches more, because every piece is stretched.

Halving a spring fits this too: a whole spring behaves like two halves in a row. Two halves in a row give D, so each half has 2D. A shorter spring is stiffer.`
  },
  formula: {
    intro: {
      de: 'Das hookesche Gesetz verbindet Kraft, Federkonstante und Verlängerung. Für zwei **gleiche** Federn mit der Federkonstante D ergeben sich daraus zwei einfache Ergebnisse.',
      zh: '胡克定律把力、劲度系数和伸长量联系在一起。对于两根**相同的**、劲度系数为 D 的弹簧，由它得出两个简单的结果。',
      en: 'Hooke\'s law links force, spring constant and extension. For two **identical** springs with spring constant D it gives two simple results.'
    },
    eq: 's = F / D;   D_ges = D / 2 | D_ges = 2 · D',
    read: {
      de: 'Verlängerung gleich Kraft durch Federkonstante. Hintereinander ist die Gesamt-Federkonstante die Hälfte, nebeneinander das Doppelte.',
      zh: '伸长量等于力除以劲度系数。串联时总劲度系数是一半，并联时是两倍。',
      en: 'extension equals force divided by spring constant. In a row the total spring constant is half, side by side it is double.'
    },
    symbols: [
      ['s', { de: 'Verlängerung in Metern (m)', zh: '伸长量，单位米（m）', en: 'extension in metres (m)' }],
      ['F', { de: 'Kraft in Newton (N), die am Federpaar zieht', zh: '作用在弹簧组上的拉力，单位牛顿（N）', en: 'force in newtons (N) pulling on the spring pair' }],
      ['D', { de: 'Federkonstante einer einzelnen Feder in N/m', zh: '单根弹簧的劲度系数，单位 N/m', en: 'spring constant of one single spring in N/m' }],
      ['D_ges', { de: 'Federkonstante des Federpaars in N/m', zh: '弹簧组的劲度系数，单位 N/m', en: 'spring constant of the spring pair in N/m' }]
    ],
    example: {
      de: `Einzelne Feder: D = 20 N/m. Welche Verlängerung entsteht bei F = 3 N?

Hintereinander: D_ges = 20 N/m : 2 = 10 N/m, also s = 3 N : 10 N/m = 0,3 m = **30 cm** – das war deine erste Aufgabe.

Nebeneinander: D_ges = 2 · 20 N/m = 40 N/m, also s = 3 N : 40 N/m = 0,075 m = **7,5 cm**.

Eine einzelne Feder würde sich bei 3 N um 3 N : 20 N/m = 15 cm verlängern. Das Paar hintereinander dehnt sich also doppelt so weit, nebeneinander halb so weit wie eine einzelne Feder: 30 cm gegen 15 cm gegen 7,5 cm.`,
      zh: `单根弹簧：D = 20 N/m。F = 3 N 时伸长多少？

串联：D_ges = 20 N/m ÷ 2 = 10 N/m，所以 s = 3 N ÷ 10 N/m = 0.3 m = **30 cm**——这就是你的第一个任务。

并联：D_ges = 2 · 20 N/m = 40 N/m，所以 s = 3 N ÷ 40 N/m = 0.075 m = **7.5 cm**。

单根弹簧在 3 N 下会伸长 3 N ÷ 20 N/m = 15 cm。所以串联时伸长是单根的两倍，并联时是一半：30 cm、15 cm、7.5 cm。`,
      en: `A single spring: D = 20 N/m. What extension results at F = 3 N?

In a row: D_ges = 20 N/m ÷ 2 = 10 N/m, so s = 3 N ÷ 10 N/m = 0.3 m = **30 cm** – that was your first task.

Side by side: D_ges = 2 · 20 N/m = 40 N/m, so s = 3 N ÷ 40 N/m = 0.075 m = **7.5 cm**.

A single spring would stretch by 3 N ÷ 20 N/m = 15 cm at 3 N. So in a row the pair stretches twice as far as one spring, side by side half as far: 30 cm, 15 cm, 7.5 cm.`
    },
    deeper: {
      de: 'Für **verschiedene** Federn gilt allgemein: Hintereinander addieren sich die Kehrwerte, 1 / D_ges = 1 / D₁ + 1 / D₂. Nebeneinander addieren sich die Federkonstanten selbst, D_ges = D₁ + D₂. Beispiel mit D₁ = 20 N/m und D₂ = 60 N/m: hintereinander 1 / D_ges = 1/20 + 1/60 = 4/60, also D_ges = 15 N/m; nebeneinander D_ges = 80 N/m. Für gleiche Federn (D₁ = D₂ = D) ergibt das D / 2 und 2D.',
      zh: '对**不同的**弹簧，一般规律是：串联时倒数相加，1 / D_ges = 1 / D₁ + 1 / D₂；并联时劲度系数本身相加，D_ges = D₁ + D₂。例如 D₁ = 20 N/m、D₂ = 60 N/m：串联 1 / D_ges = 1/20 + 1/60 = 4/60，所以 D_ges = 15 N/m；并联 D_ges = 80 N/m。对相同的弹簧（D₁ = D₂ = D），得到 D / 2 和 2D。',
      en: 'For **different** springs the general rule is: in a row the reciprocals add, 1 / D_ges = 1 / D₁ + 1 / D₂. Side by side the spring constants themselves add, D_ges = D₁ + D₂. Example with D₁ = 20 N/m and D₂ = 60 N/m: in a row 1 / D_ges = 1/20 + 1/60 = 4/60, so D_ges = 15 N/m; side by side D_ges = 80 N/m. For identical springs (D₁ = D₂ = D) this gives D / 2 and 2D.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Hängen zwei Federn hintereinander, trägt jede nur die Hälfte der Kraft.“', zh: '“两根弹簧串联时，每根只承受一半的力。”', en: '"With two springs in a row, each carries only half the force."' },
      fix: {
        de: 'Das gilt nur für nebeneinander. Hintereinander läuft die Kraft durch beide Federn: Jede spürt die volle Kraft, darum addieren sich die Verlängerungen.',
        zh: '这只适用于并联。串联时力要依次通过两根弹簧：每根都感受到全部的力，所以伸长量相加。',
        en: 'That only holds side by side. In a row the force runs through both springs: each feels the full force, which is why the extensions add.'
      }
    },
    {
      claim: { de: '„Mehr Federn machen das Federpaar immer härter.“', zh: '“弹簧越多，弹簧组一定越硬。”', en: '"More springs always make the spring pair stiffer."' },
      fix: {
        de: 'Es kommt auf die Anordnung an. Nebeneinander wird es härter (2D), hintereinander weicher (D / 2). Aus drei gleichen Federn von je 30 N/m entsteht hintereinander nur 10 N/m, nebeneinander 90 N/m.',
        zh: '这取决于排列方式。并联变硬（2D），串联变软（D / 2）。三根各 30 N/m 的相同弹簧，串联只有 10 N/m，并联则是 90 N/m。',
        en: 'It depends on the arrangement. Side by side it gets stiffer (2D), in a row softer (D / 2). Three identical springs of 30 N/m each give only 10 N/m in a row, but 90 N/m side by side.'
      }
    },
    {
      claim: { de: '„Nebeneinander ist jede Feder nur halb so weit gedehnt wie das ganze Paar.“', zh: '“并联时，每根弹簧只被拉长整个弹簧组伸长量的一半。”', en: '"Side by side each spring is stretched only half as far as the whole pair."' },
      fix: {
        de: 'Beide Federn sind gleich weit gedehnt wie das ganze Paar – sie hängen ja am selben Gewicht. Nicht die Länge halbiert sich, sondern die Kraft pro Feder: Jede trägt F / 2 und streckt sich darum nur um die Hälfte dessen, was sie unter der vollen Kraft F täte.',
        zh: '每根弹簧伸长的长度都和整个弹簧组一样——它们挂在同一个重物上。减半的不是长度，而是每根弹簧承受的力：每根承受 F / 2，所以只伸长它在全力 F 下会伸长的一半。',
        en: 'Each spring is stretched exactly as far as the whole pair – they hang from the same weight. It is not the length that halves, but the force per spring: each carries F / 2 and therefore stretches only half as far as it would under the full force F.'
      }
    },
    {
      claim: { de: '„Eine halbierte Feder hat dieselbe Federkonstante wie die ganze.“', zh: '“截成两半的弹簧，劲度系数和整根相同。”', en: '"A spring cut in half has the same spring constant as the whole one."' },
      fix: {
        de: 'Eine halbe Feder ist doppelt so hart: Zwei Hälften hintereinander müssen zusammen wieder D ergeben, also hat jede Hälfte 2D. Bei derselben Kraft dehnt sich ein halb so langes Stück auch nur halb so weit.',
        zh: '半根弹簧的劲度系数是整根的两倍：两半串联必须重新得到 D，所以每一半是 2D。同样的力下，长度只有一半的一段也只伸长一半。',
        en: 'A half spring is twice as stiff: two halves in a row must give D again, so each half has 2D. Under the same force a piece half as long also stretches only half as far.'
      }
    }
  ],
  life: {
    de: `**Trampolin und Matratze:** Ein Trampolin hängt seine Sprungmatte an vielen Federn rundherum auf. Sie arbeiten nebeneinander und teilen sich das Gewicht der springenden Person; fällt eine Feder aus, tragen die übrigen mehr. Auch im Federkern einer Matratze stehen viele Federn nebeneinander.

**Expander:** Ein Expander mit mehreren Zugfedern wird härter, wenn du eine Feder mehr einhängst – zusätzliche Federn nebeneinander addieren ihre Federkonstanten. Das Training wird anstrengender.

**Weiche Federn:** Aus demselben Draht gewickelt, ist eine lange Feder weicher als eine kurze. Sie wirkt wie viele kurze Stücke hintereinander und hat darum eine kleine Federkonstante.

Federn zeigen dir die Kraft über die Verlängerung. In der nächsten Lektion, „Messpunkte und Ausgleichsgerade“, bestimmst du die Federkonstante aus vielen Messwerten, die nicht genau auf einer Linie liegen.`,
    zh: `**蹦床和床垫：** 蹦床的弹跳垫由四周许多弹簧悬挂着。它们是并联工作的，一起分担跳跃者的重量；如果有一根弹簧失效，其余的就要承受更多。床垫的弹簧芯里也有许多弹簧并排站立。

**拉力器：** 带有几根拉簧的拉力器，多挂一根弹簧就会变硬——并联的弹簧相加它们的劲度系数。练起来就更吃力。

**软的弹簧：** 用同样的钢丝绕制时，长弹簧比短弹簧更软。它相当于许多短的小段串联，所以劲度系数很小。

弹簧让你通过伸长量看到力。下一课“测量点与拟合直线”里，你要用许多并不正好在一条直线上的测量值来确定劲度系数。`,
    en: `**Trampoline and mattress:** a trampoline hangs its jumping mat from many springs all around the edge. They work side by side and share the weight of the person jumping; if one spring fails, the others carry more. In the spring core of a mattress, too, many springs stand side by side.

**Chest expander:** an expander with several extension springs gets stiffer when you hook in one more spring – extra springs side by side add their spring constants. The workout gets harder.

**Soft springs:** wound from the same wire, a long spring is softer than a short one. It acts like many short pieces in a row and therefore has a small spring constant.

Springs show you a force through the extension. In the next lesson, "Data points and the best-fit line", you find the spring constant from many measured values that do not lie exactly on a line.`
  },
  quiz: [
    {
      q: { de: 'Zwei gleiche Federn mit je 30 N/m hängen nebeneinander an einem Gewicht. Die Federn selbst wiegen nichts. Welche Federkonstante hat das Paar?', zh: '两根相同的弹簧（各 30 N/m）并排挂在同一个重物上，弹簧本身不计重量。弹簧组的劲度系数是多少？', en: 'Two identical springs of 30 N/m each hang side by side from one weight. The springs themselves weigh nothing. What is the spring constant of the pair?' },
      options: [
        { de: '60 N/m', zh: '60 N/m', en: '60 N/m' },
        { de: '15 N/m', zh: '15 N/m', en: '15 N/m' },
        { de: '30 N/m', zh: '30 N/m', en: '30 N/m' }
      ],
      answer: 0,
      explain: { de: 'Nebeneinander addieren sich die Federkonstanten: 30 N/m + 30 N/m = 60 N/m. 15 N/m wäre das Ergebnis für hintereinander.', zh: '并联时劲度系数相加：30 N/m + 30 N/m = 60 N/m。15 N/m 是串联的结果。', en: 'Side by side the spring constants add: 30 N/m + 30 N/m = 60 N/m. 15 N/m would be the result in a row.' }
    },
    {
      q: { de: 'Zwei gleiche Federn mit je 20 N/m hängen hintereinander; unten hängt ein Gewicht, das mit 4 N an ihnen zieht. Die Federn wiegen nichts. Um wie viel verlängert sich die Kette insgesamt?', zh: '两根相同的弹簧（各 20 N/m）串联，下端挂一个重物，以 4 N 的力拉它们，弹簧不计重量。整串弹簧一共伸长多少？', en: 'Two identical springs of 20 N/m each hang in a row; a weight pulling with 4 N hangs at the bottom. The springs weigh nothing. By how much does the chain stretch in total?' },
      options: [
        { de: '40 cm', zh: '40 cm', en: '40 cm' },
        { de: '20 cm', zh: '20 cm', en: '20 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '80 cm', zh: '80 cm', en: '80 cm' }
      ],
      answer: 0,
      explain: { de: 'Jede Feder trägt die volle Kraft 4 N und dehnt sich um 4 N : 20 N/m = 0,2 m = 20 cm; zusammen 40 cm. Mit D_ges = 10 N/m geht es ebenso: 4 N : 10 N/m = 0,4 m.', zh: '每根弹簧承受全部的 4 N，伸长 4 N ÷ 20 N/m = 0.2 m = 20 cm；合计 40 cm。用 D_ges = 10 N/m 算也一样：4 N ÷ 10 N/m = 0.4 m。', en: 'Each spring carries the full 4 N and stretches by 4 N ÷ 20 N/m = 0.2 m = 20 cm; 40 cm together. With D_ges = 10 N/m it is the same: 4 N ÷ 10 N/m = 0.4 m.' }
    },
    {
      q: { de: 'Zwei gleiche Federn hängen nebeneinander an einem Gewicht, das mit 4 N zieht (Federn ohne Gewicht). Welche Kraft trägt jede Feder?', zh: '两根相同的弹簧并排挂在一个以 4 N 的力拉它们的重物上（弹簧不计重量）。每根弹簧承受多大的力？', en: 'Two identical springs hang side by side from a weight pulling with 4 N (springs weightless). What force does each spring carry?' },
      options: [
        { de: '2 N', zh: '2 N', en: '2 N' },
        { de: '4 N', zh: '4 N', en: '4 N' },
        { de: '8 N', zh: '8 N', en: '8 N' }
      ],
      answer: 0,
      explain: { de: 'Gleiche Federn sind gleich weit gedehnt und teilen die Kraft gleichmäßig: F / 2 = 2 N je Feder. Zusammen ergibt das wieder 4 N.', zh: '相同的弹簧伸长一样多，平均分担力：每根 F / 2 = 2 N。合起来又是 4 N。', en: 'Identical springs stretch equally far and share the force equally: F / 2 = 2 N per spring. Together that is 4 N again.' }
    }
  ],
  ledger: [
    { v: 0.1, calc: () => 2 / 20, note: 'single spring s at 2 N in m' },
    { v: 10, calc: () => 2 / 20 * 100, note: 'single spring s at 2 N in cm' },
    { v: 20, calc: () => 2 / 10 * 100, note: 'row s at 2 N in cm' },
    { v: 10, calc: () => 20 / 2, note: 'row D = 20/2 in N/m' },
    { v: 10, calc: () => 30 / 3, note: 'mistakes: three 30 N/m springs in a row' },
    { v: 5, calc: () => 1 / 20 * 100, note: 'side by side: 1 N per spring / 20 N/m in cm' },
    { v: 40, calc: () => 2 * 20, note: 'parallel D' },
    { v: 5, calc: () => 2 / 40 * 100, note: 'parallel s at 2 N in cm; also 1 N / 20 N/m' },
    { v: 1, calc: () => 2 / 2, note: 'force per spring side by side at 2 N' },
    { v: 0.3, calc: () => 3 / 10, note: 'task 1 s in m' },
    { v: 3, calc: () => 10 * 0.3, note: 'task 1 F' },
    { v: 0.1, calc: () => 4 / 40, note: 'task 2 s in m' },
    { v: 4, calc: () => 40 * 0.1, note: 'task 2 F' },
    { v: 30, calc: () => 3 / 10 * 100, note: 'example in a row at 3 N in cm' },
    { v: 0.075, calc: () => 3 / 40, note: 'example side by side s in m' },
    { v: 7.5, calc: () => 3 / 40 * 100, note: 'example side by side s in cm' },
    { v: 15, calc: () => 3 / 20 * 100, note: 'single spring at 3 N in cm' },
    { v: 15, calc: () => 1 / (1 / 20 + 1 / 60), note: 'deeper: row of 20 and 60 N/m' },
    { v: 80, calc: () => 20 + 60, note: 'deeper: side by side of 20 and 60 N/m' },
    { v: 90, calc: () => 3 * 30, note: 'three 30 N/m springs side by side' },
    { v: 60, calc: () => 30 + 30, note: 'quiz 1' },
    { v: 0.2, calc: () => 4 / 20, note: 'quiz 2 each spring in m' },
    { v: 20, calc: () => 4 / 20 * 100, note: 'quiz 2 each spring in cm' },
    { v: 40, calc: () => 2 * 4 / 20 * 100, note: 'quiz 2 total in cm' },
    { v: 0.4, calc: () => 4 / 10, note: 'quiz 2 total in m' },
    { v: 2, calc: () => 4 / 2, note: 'quiz 3 force per spring' }
  ]
});
