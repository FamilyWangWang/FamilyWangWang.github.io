/* E-C16 · Wissen: Das Relais / 继电器 / The relay */
Lab.deep({
  id: 'E-C16',
  lead: {
    de: 'Ein Relais ist ein Schalter, den ein [[elektromagnet|Elektromagnet]] betätigt: Ein kleiner Strom im Steuerkreis schließt einen zweiten, getrennten Stromkreis, in dem ein großer Strom fließen darf. Ob der Magnet kräftig genug ist, entscheidet das Produkt aus [[windungszahl|Windungszahl]] N und Stromstärke I – beim Relais im Labor (ein vereinfachtes Modell) ab **N · I = 60 A**.',
    zh: '继电器是由[[elektromagnet]]操纵的开关：控制电路中的小电流接通另一个独立的电路，那里可以流过大电流。磁铁够不够强，取决于[[windungszahl]] N 与电流 I 的乘积——实验中的继电器（一个简化模型）在 **N · I = 60 A** 时吸合。',
    en: 'A relay is a switch operated by an [[elektromagnet|electromagnet]]: a small current in the control circuit closes a second, separate circuit in which a large current may flow. Whether the magnet is strong enough is decided by the product of the [[windungszahl|number of turns]] N and the current I – for the relay in the lab (a simplified model) from **N · I = 60 A**.'
  },
  seen: {
    de: `Zuerst hast du das Relais kennengelernt: links der Steuerkreis mit der [[spule|Spule]], rechts der Laststromkreis mit dem Motor. Bei 400 Windungen und 0,2 A zeigte das Labor „N · I = 80 A · Anker zieht an – der Motor läuft“.

Dann sollte die Spule mit 200 Windungen und 0,2 A nicht ausreichen: 200 · 0,2 A = 40 A, das liegt unter 60 A. Du hast vorhergesagt, dass mehr Windungen helfen.

Danach hast du den Strom in 0,05-A-Schritten erhöht (200 Windungen):

<table><tr><th>N</th><th>I</th><th>N · I</th><th>Anker</th></tr><tr><td>200</td><td>0,25 A</td><td>50 A</td><td>bleibt offen</td></tr><tr><td>200</td><td>0,3 A</td><td>60 A</td><td>zieht an</td></tr></table>

Erst bei 0,3 A läuft der Motor. Bei 0,25 A fehlen noch 10 A.

Zuletzt hast du den Strom auf 0,1 A festgehalten und die Windungen verändert: Mit 500 Windungen sind es 500 · 0,1 A = 50 A – zu wenig. Mit 600 Windungen sind es genau 60 A, und der Anker zieht an. Im Diagramm des Labors (Windungszahl N waagerecht, Strom I senkrecht) liegen alle Punkte, bei denen der Motor läuft, auf oder oberhalb der gestrichelten Kurve N · I = 60 A. Zum Schluss hast du 1000 Windungen bei 0,1 A gesehen: 100 A, weit über der Schwelle.`,
    zh: `一开始你认识了继电器：左边是带[[spule]]的控制电路，右边是带电动机的负载电路。400 匝、0.2 A 时，实验显示“N · I = 80 A · 衔铁被吸合——电动机运转”。

接着，200 匝、0.2 A 的线圈不够用：200 · 0.2 A = 40 A，低于 60 A。你预测增加匝数会有帮助。

然后你在 200 匝时以 0.05 A 为一档增大电流：

<table><tr><th>N</th><th>I</th><th>N · I</th><th>衔铁</th></tr><tr><td>200</td><td>0.25 A</td><td>50 A</td><td>未吸合</td></tr><tr><td>200</td><td>0.3 A</td><td>60 A</td><td>吸合</td></tr></table>

直到 0.3 A 电动机才转。0.25 A 时还差 10 A。

最后你把电流固定在 0.1 A，改变匝数：500 匝时 500 · 0.1 A = 50 A——不够；600 匝时正好 60 A，衔铁吸合。在实验的图中（匝数 N 为横轴，电流 I 为纵轴），电动机运转的点都位于虚线 N · I = 60 A 上或其上方。最后你看到 1000 匝、0.1 A：100 A，远高于门槛。`,
    en: `First you got to know the relay: on the left the control circuit with the [[spule|coil]], on the right the load circuit with the motor. At 400 turns and 0.2 A the lab showed "N · I = 80 A · armature pulls in – the motor runs".

Then the coil with 200 turns and 0.2 A was not enough: 200 · 0.2 A = 40 A, below 60 A. You predicted that more turns would help.

Next you raised the current in 0.05 A steps (200 turns):

<table><tr><th>N</th><th>I</th><th>N · I</th><th>armature</th></tr><tr><td>200</td><td>0.25 A</td><td>50 A</td><td>stays open</td></tr><tr><td>200</td><td>0.3 A</td><td>60 A</td><td>pulls in</td></tr></table>

Only at 0.3 A does the motor run. At 0.25 A there are still 10 A missing.

Finally you held the current at 0.1 A and changed the turns: with 500 turns it is 500 · 0.1 A = 50 A – too little. With 600 turns it is exactly 60 A and the armature pulls in. In the lab's diagram (turns N horizontal, current I vertical), every point at which the motor runs lies on or above the dashed curve N · I = 60 A. At the end you saw 1000 turns at 0.1 A: 100 A, far above the threshold.`
  },
  why: {
    de: `Fließt Strom durch eine Spule, entsteht in ihr ein [[magnetfeld|Magnetfeld]]. Jede Windung trägt etwas dazu bei. Bei sonst gleicher Spule verdoppelt sich das Feld, wenn du die Windungszahl verdoppelst; verdoppelst du den Strom, verdoppelt es sich ebenfalls. Darum zählt das Produkt N · I: 200 Windungen mit 0,3 A wirken so stark wie 600 Windungen mit 0,1 A. Mehr Windungen können also einen kleineren Strom ausgleichen.

Ein Eisenkern verstärkt das Feld stark, weil Eisen ein [[ferromagnetisch|ferromagnetischer]] Stoff ist. Aus dem gleichen Grund muss der Anker aus Eisen sein: Kupfer oder Kunststoff würde der Magnet nicht deutlich anziehen.

Der Anker ist beweglich und hält den Schalter im Laststromkreis offen, solange niemand zieht. Erst wenn die Anziehungskraft groß genug ist, kippt er und schließt die Kontakte. Das Labor zeigt das vereinfacht als feste Schwelle: ab 60 A „an“, darunter „aus“. Das ist ein Modell. Bei einem echten Relais wächst die Anziehungskraft stetig, und ob der Anker kippt, hängt auch von Bauform, Eisenkern und Feder ab. Das Prinzip ist aber dasselbe: Erst wenn die magnetische Kraft die Feder überwindet, schaltet das Relais.

Das Entscheidende: Steuerkreis und Laststromkreis sind elektrisch **nicht verbunden** (galvanisch getrennt). Übertragen wird nur die Bewegung des Ankers. Das Relais macht den Strom daher nicht größer – es erlaubt, mit einem kleinen, ungefährlichen Strom einen anderen Stromkreis zu schalten, der ganz andere Spannungen und Ströme haben darf.

Ein Vergleich: Mit einem Fingerdruck auf den Knopf eines Aufzugs setzt du einen starken Motor in Gang. Deine Kraft ist klein, die geschaltete Leistung groß – die Energie kommt aus dem Stromnetz, nicht aus deinem Finger.`,
    zh: `电流通过线圈时，线圈内产生[[magnetfeld]]。每一匝都有贡献。线圈其他条件不变时，匝数加倍，磁场加倍；电流加倍，磁场同样加倍。所以起作用的是乘积 N · I：200 匝、0.3 A 与 600 匝、0.1 A 的效果一样强。匝数多，就可以弥补电流小。

铁芯会大大增强磁场，因为铁是[[ferromagnetisch]]物质。同样的原因，衔铁必须用铁做：铜或塑料不会被磁铁明显吸引。

衔铁可以活动，没人拉它时，负载电路的开关保持断开。只有吸引力足够大，它才会翻转，把触点接通。实验把这简化成一个固定门槛：达到 60 A 就“通”，低于就“断”。这只是一个模型。真实的继电器，吸引力是连续增大的，衔铁是否翻转还与结构、铁芯和弹簧有关。但原理相同：磁力克服弹簧的力之后，继电器才动作。

关键在于：控制电路与负载电路在电气上**没有连接**（电气隔离）。传递的只是衔铁的运动。所以继电器并不会放大电流——它的作用是让一个小而安全的电流去控制另一个电路，而那个电路的电压和电流可以完全不同。

打个比方：你用手指按一下电梯按钮，就能让一台大功率电动机运转。你用的力很小，被控制的功率很大——能量来自电网，而不是你的手指。`,
    en: `When current flows through a coil, a [[magnetfeld|magnetic field]] forms inside it. Every turn contributes a little. With an otherwise identical coil, doubling the number of turns doubles the field; doubling the current doubles it as well. That is why the product N · I counts: 200 turns with 0.3 A act as strongly as 600 turns with 0.1 A. More turns can therefore make up for a smaller current.

An iron core strengthens the field a lot, because iron is a [[ferromagnetisch|ferromagnetic]] substance. For the same reason the armature must be made of iron: copper or plastic would not be clearly attracted by the magnet.

The armature is movable and keeps the switch in the load circuit open as long as nothing pulls it. Only when the attraction is strong enough does it tip over and close the contacts. The lab shows this in simplified form as a fixed threshold: "on" from 60 A, "off" below. That is a model. In a real relay the attraction grows smoothly, and whether the armature tips also depends on design, iron core and spring. The principle is the same, though: only when the magnetic force overcomes the spring does the relay switch.

The key point: the control circuit and the load circuit are **not electrically connected** (galvanically isolated). Only the movement of the armature is transferred. So a relay does not make the current bigger – it lets a small, safe current switch another circuit, which may have completely different voltages and currents.

An analogy: with one finger press on a lift button you start a powerful motor. Your force is small, the switched power is large – the energy comes from the mains, not from your finger.`
  },
  formula: {
    intro: {
      de: 'Die Anziehungskraft des Magneten wächst mit der Größe N · I. Das Labor verwendet dafür ein vereinfachtes Modell mit fester Schwelle: Der Anker zieht an, wenn N · I mindestens 60 A beträgt.',
      zh: '磁铁的吸引力随 N · I 增大。实验用的是带固定门槛的简化模型：N · I 至少为 60 A 时，衔铁吸合。',
      en: 'The attraction of the magnet grows with N · I. The lab uses a simplified model with a fixed threshold: the armature pulls in when N · I is at least 60 A.'
    },
    eq: 'N · I ≥ 60 A',
    read: {
      de: 'Windungszahl mal Stromstärke ist größer oder gleich 60 Ampere. Umgestellt: I ≥ 60 A / N und N ≥ 60 A / I.',
      zh: '匝数乘以电流大于或等于 60 安。变形：I ≥ 60 A / N，N ≥ 60 A / I。',
      en: 'number of turns times current is greater than or equal to 60 amperes. Rearranged: I ≥ 60 A / N and N ≥ 60 A / I.'
    },
    symbols: [
      ['N', { de: 'Windungszahl der Spule (hier 100 bis 1000), ohne Einheit', zh: '线圈匝数（这里为 100 到 1000），无单位', en: 'number of turns of the coil (here 100 to 1000), no unit' }],
      ['I', { de: 'Stromstärke im Steuerkreis in Ampere (A), hier 0 bis 0,5 A', zh: '控制电路中的电流，单位安（A），这里为 0 到 0.5 A', en: 'current in the control circuit in amperes (A), here 0 to 0.5 A' }],
      ['N · I', { de: 'Maß für die magnetische Wirkung der Spule; wird hier in A angegeben', zh: '线圈磁效应的量度；这里以 A 为单位', en: 'measure of the magnetic effect of the coil; given here in A' }]
    ],
    example: {
      de: `Mit 200 Windungen: Welcher Strom reicht mindestens? I = 60 A / 200 = **0,3 A**. Passend zu deiner Messung.

Mit nur 0,1 A: N = 60 A / 0,1 A = **600 Windungen**.

Mit 400 Windungen genügen schon 60 A / 400 = **0,15 A**. Im Labor lässt sich der Strom in 0,05-A-Schritten einstellen, also auch auf 0,15 A. Dort zeigt es genau 60 A an, und der Anker zieht an. Die 0,2 A vom Anfang (80 A) liegen mit Reserve darüber.`,
      zh: `200 匝时：至少需要多大电流？I = 60 A / 200 = **0.3 A**。与你的测量一致。

电流只有 0.1 A 时：N = 60 A / 0.1 A = **600 匝**。

400 匝时，60 A / 400 = **0.15 A** 就够了。实验中电流以 0.05 A 为一档，所以也可以设为 0.15 A。此时实验正好显示 60 A，衔铁吸合。开头用的 0.2 A（80 A）则有余量。`,
      en: `With 200 turns: what current is at least enough? I = 60 A / 200 = **0.3 A**. That matches your measurement.

With only 0.1 A: N = 60 A / 0.1 A = **600 turns**.

With 400 turns, 60 A / 400 = **0.15 A** is already enough. The current in the lab can be set in 0.05 A steps, so 0.15 A is possible too. There the lab shows exactly 60 A and the armature pulls in. The 0.2 A from the start (80 A) lies above it with some margin.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Relais macht aus einem kleinen Strom einen großen.“', zh: '“继电器把小电流变成大电流。”', en: '"A relay turns a small current into a large one."' },
      fix: {
        de: 'Der Steuerstrom fließt nur durch die Spule. Der große Strom stammt aus der Stromquelle des Laststromkreises. Das Relais schaltet ihn nur ein und aus.',
        zh: '控制电流只流过线圈。大电流来自负载电路自己的电源，继电器只负责把它接通或断开。',
        en: 'The control current only flows through the coil. The large current comes from the power source of the load circuit. The relay only switches it on and off.'
      }
    },
    {
      claim: { de: '„Nur der Strom zählt: Mit 0,1 A kann ich nie genug Magnetwirkung bekommen.“', zh: '“只有电流重要：0.1 A 永远不能产生足够的磁效应。”', en: '"Only the current counts: with 0.1 A I can never get enough magnetic effect."' },
      fix: {
        de: 'Es zählt N · I. Mit 600 Windungen ergibt 0,1 A genau 60 A, mit 1000 Windungen sogar 100 A. Viele Windungen gleichen den kleinen Strom aus.',
        zh: '起作用的是 N · I。600 匝时 0.1 A 正好是 60 A，1000 匝时甚至是 100 A。匝数多可以弥补电流小。',
        en: 'What counts is N · I. With 600 turns, 0.1 A gives exactly 60 A, with 1000 turns even 100 A. Many turns make up for the small current.'
      }
    },
    {
      claim: { de: '„Der Anker kann aus beliebigem Metall sein, Hauptsache er leitet.“', zh: '“衔铁用任何金属都行，只要导电。”', en: '"The armature can be any metal, as long as it conducts."' },
      fix: {
        de: 'Leiten hilft hier nicht. Der Magnet zieht nur ferromagnetische Stoffe wie Eisen deutlich an. Kupfer leitet sehr gut, wird aber nicht deutlich angezogen.',
        zh: '导电在这里没有用。磁铁只会明显吸引铁这样的铁磁性物质。铜导电很好，但不会被明显吸引。',
        en: 'Conducting does not help here. The magnet clearly attracts only ferromagnetic substances such as iron. Copper conducts very well but is not clearly attracted.'
      }
    },
    {
      claim: { de: '„Bei 0,25 A fehlt nur ein bisschen – der Anker zieht schon halb an.“', zh: '“0.25 A 只差一点点——衔铁已经吸合一半了。”', en: '"At 0.25 A only a little is missing – the armature is already half pulled in."' },
      fix: {
        de: 'Im Labor gilt eine feste Schwelle: Unter 60 A bleibt der Anker offen, ab 60 A zieht er an. Bei 200 Windungen und 0,25 A (50 A) steht der Motor still.',
        zh: '实验中的门槛是固定的：低于 60 A，衔铁保持断开；达到 60 A 才吸合。200 匝、0.25 A（50 A）时电动机不转。',
        en: 'In the lab a fixed threshold applies: below 60 A the armature stays open, from 60 A it pulls in. With 200 turns and 0.25 A (50 A) the motor stands still.'
      }
    }
  ],
  life: {
    de: `**Elektrische Klingel:** Der Klingelknopf schließt einen Stromkreis, die Spule zieht den Anker an. Dabei unterbricht der Anker den Strom selbst, fällt zurück, schließt ihn wieder – so schlägt der Klöppel viele Male pro Sekunde an die Glocke.

**Auto:** Das Zündschloss führt nur einen kleinen Steuerstrom. Ein Relais (Magnetschalter) schaltet damit den sehr großen Strom für den Anlasser, den dicke Kabel führen müssen. So bleiben die Leitungen am Schloss dünn.

**Haus und Technik:** Auch ein Bastelcomputer mit 5 V schaltet über ein Relais eine Last mit ganz anderer Spannung – Steuer- und Laststromkreis sind getrennt.

Im nächsten Experiment, dem **Elektromotor**, nutzt du wieder einen Elektromagneten – dort aber, um etwas dauerhaft zu drehen.`,
    zh: `**电铃：** 按下按钮接通电路，线圈吸引衔铁。这时衔铁自己把电流断开，弹回，再接通——铃锤每秒敲击铃很多次。

**汽车：** 点火开关只通过很小的控制电流。继电器（电磁开关）用它接通起动机所需的很大的电流，这个电流要由粗电缆承担。这样点火开关处的导线可以保持很细。

**家用与技术：** 5 V 的小电脑也可以通过继电器控制电压完全不同的负载——控制电路和负载电路是分开的。

在下一个实验**电动机**中，你会再次用到电磁铁——不过这次是用来让东西持续转动。`,
    en: `**Electric bell:** the push button closes a circuit and the coil attracts the armature. The armature then breaks the current itself, falls back and closes it again – so the clapper strikes the bell many times per second.

**Car:** the ignition lock carries only a small control current. A relay (solenoid switch) uses it to switch the very large current for the starter motor, which needs thick cables. This keeps the wires at the lock thin.

**House and technology:** even a 5 V hobby computer can switch a load with a completely different voltage through a relay – control and load circuits are separate.

In the next experiment, the **electric motor**, you use an electromagnet again – but there to keep something turning.`
  },
  quiz: [
    {
      q: { de: 'Das Relais des Labors zieht ab N · I = 60 A an. Die Spule hat 400 Windungen. Welcher Strom ist der kleinste, bei dem der Anker anzieht?', zh: '实验中的继电器在 N · I = 60 A 时吸合。线圈有 400 匝。衔铁吸合所需的最小电流是多少？', en: 'The lab\'s relay pulls in from N · I = 60 A. The coil has 400 turns. What is the smallest current at which the armature pulls in?' },
      options: [
        { de: '0,15 A', zh: '0.15 A', en: '0.15 A' },
        { de: '0,1 A', zh: '0.1 A', en: '0.1 A' },
        { de: '0,4 A', zh: '0.4 A', en: '0.4 A' },
        { de: '1,5 A', zh: '1.5 A', en: '1.5 A' }
      ],
      answer: 0,
      explain: { de: 'I = 60 A / 400 = 0,15 A. Bei 0,1 A sind es nur 40 A. 0,4 A würde reichen (160 A), ist aber nicht der kleinste Wert.', zh: 'I = 60 A / 400 = 0.15 A。0.1 A 时只有 40 A。0.4 A 也够（160 A），但不是最小值。', en: 'I = 60 A / 400 = 0.15 A. At 0.1 A it is only 40 A. 0.4 A would be enough (160 A) but is not the smallest value.' }
    },
    {
      q: { de: 'Beim Relais des Labors hat die Spule 1000 Windungen und der Steuerstrom beträgt 0,05 A. Was geschieht?', zh: '实验中的继电器，线圈 1000 匝，控制电流 0.05 A。会发生什么？', en: 'In the lab\'s relay the coil has 1000 turns and the control current is 0.05 A. What happens?' },
      options: [
        { de: 'Der Anker bleibt offen, denn N · I = 50 A liegt unter 60 A.', zh: '衔铁保持断开，因为 N · I = 50 A 低于 60 A。', en: 'The armature stays open, because N · I = 50 A is below 60 A.' },
        { de: 'Der Anker zieht an, denn 1000 Windungen sind sehr viele.', zh: '衔铁吸合，因为 1000 匝已经很多了。', en: 'The armature pulls in, because 1000 turns is a lot.' },
        { de: 'Der Anker zieht an, denn N · I = 100 A.', zh: '衔铁吸合，因为 N · I = 100 A。', en: 'The armature pulls in, because N · I = 100 A.' }
      ],
      answer: 0,
      explain: { de: '1000 · 0,05 A = 50 A < 60 A. Nicht die Windungszahl allein entscheidet, sondern das Produkt. 100 A erhält man erst bei 0,1 A.', zh: '1000 · 0.05 A = 50 A < 60 A。起决定作用的不是匝数本身，而是乘积。0.1 A 时才是 100 A。', en: '1000 · 0.05 A = 50 A < 60 A. Not the number of turns alone decides, but the product. 100 A is reached only at 0.1 A.' }
    },
    {
      q: { de: 'Bei gleicher Spule wird der Steuerstrom verdoppelt. Was gilt für das Produkt N · I?', zh: '线圈不变，控制电流加倍。乘积 N · I 怎样变化？', en: 'With the same coil the control current is doubled. What happens to the product N · I?' },
      options: [
        { de: 'Es verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Es halbiert sich.', zh: '减半。', en: 'It halves.' }
      ],
      answer: 0,
      explain: { de: 'N bleibt gleich, I wird doppelt so groß, also wird auch N · I doppelt so groß. Beispiel: 200 · 0,15 A = 30 A, 200 · 0,3 A = 60 A.', zh: 'N 不变，I 变为原来的两倍，所以 N · I 也变为两倍。例如：200 · 0.15 A = 30 A，200 · 0.3 A = 60 A。', en: 'N stays the same, I becomes twice as big, so N · I becomes twice as big too. Example: 200 · 0.15 A = 30 A, 200 · 0.3 A = 60 A.' }
    }
  ],
  ledger: [
    { v: 80, calc: () => 400 * 0.2, note: '400 turns, 0.2 A: N·I in A' },
    { v: 40, calc: () => 200 * 0.2, note: '200 turns, 0.2 A' },
    { v: 50, calc: () => 200 * 0.25, note: '200 turns, 0.25 A' },
    { v: 60, calc: () => 200 * 0.3, note: '200 turns, 0.3 A (threshold)' },
    { v: 10, calc: () => 60 - 50, note: 'missing at 0.25 A' },
    { v: 500, calc: () => 50 / 0.1, note: '500 turns give only 50 A at 0.1 A' },
    { v: 50, calc: () => 500 * 0.1, note: '500 turns, 0.1 A' },
    { v: 50, calc: () => 1000 * 0.05, note: 'quiz 2: 1000 turns, 0.05 A' },
    { v: 40, calc: () => 400 * 0.1, note: 'quiz 1: 400 turns, 0.1 A' },
    { v: 600, calc: () => 60 / 0.1, note: 'turns needed at 0.1 A' },
    { v: 100, calc: () => 1000 * 0.1, note: '1000 turns at 0.1 A' },
    { v: 0.3, calc: () => 60 / 200, note: 'min current at 200 turns' },
    { v: 0.15, calc: () => 60 / 400, note: 'min current at 400 turns' },
    { v: 160, calc: () => 400 * 0.4, note: 'quiz 1: 0.4 A option' },
    { v: 30, calc: () => 200 * 0.15, note: 'quiz 3 example' }
  ]
});
