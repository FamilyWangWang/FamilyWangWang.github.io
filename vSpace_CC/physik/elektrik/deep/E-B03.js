/* E-B03 · Wissen: Reihen- und Parallelschaltung / 串联与并联 / Series and parallel circuits */
Lab.deep({
  id: 'E-B03',
  lead: {
    de: 'Mehrere Lampen kannst du an einer Spannungsquelle auf zwei Arten anschließen. In der [[reihe]] gibt es nur **einen** Weg für den Strom, die [[spannung]] teilt sich auf. In der [[parallel]] hat jede Lampe ihren **eigenen** Weg, jede liegt an der vollen Spannung, und die Ströme der Zweige addieren sich.',
    zh: '用一个电源点亮几个灯泡，有两种接法。在[[reihe]]里电流只有**一条**路，[[spannung]]被分给各个灯泡。在[[parallel]]里每个灯泡有**自己的**一条路，每个灯泡都接在完整的电压上，各支路的电流相加。',
    en: 'You can connect several bulbs to one voltage source in two ways. In a [[reihe]] there is only **one** path for the current and the [[spannung]] is shared. In a [[parallel]] each bulb has its **own** path, each sits at the full voltage, and the branch currents add up.'
  },
  seen: {
    de: `Zuerst war eine Reihenschaltung mit zwei Lampen aufgebaut, das Netzgerät lieferte 6 V. Bei offenem [[schalter]] fließt nichts. Nach dem Schließen leuchteten beide Lampen: Der Stromkreis war geschlossen.

Dann hast du eine Lampe herausgedreht – und die andere ging auch aus. Mit **3 Lampen** in Reihe wurden alle dunkler, und die Punkte liefen langsamer.

Danach die Parallelschaltung: Beim Herausdrehen einer Lampe ging die andere nicht aus. Mit **3 Lampen** parallel und eingeschalteten Messwerten zeigte jede Lampe 0,5 A bei 6 V, das Netzgerät 1,5 A.

Die Tabelle nennt die Stromstärke, die die rote Anzeige des Netzgeräts bei den Schaltungen zeigt. Die Spannung je Lampe zeigt die Lampenanzeige bei eingeschalteten Messwerten; in der Reihe ergibt sie sich aus 6 V : Lampenzahl.

<table><tr><th>Schaltung</th><th>Lampen</th><th>Spannung je Lampe</th><th>Stromstärke gesamt</th></tr><tr><td>Reihe</td><td>2</td><td>3 V</td><td>0,25 A</td></tr><tr><td>Reihe</td><td>3</td><td>2 V</td><td>0,17 A</td></tr><tr><td>parallel</td><td>2</td><td>6 V</td><td>1,00 A</td></tr><tr><td>parallel</td><td>3</td><td>6 V</td><td>1,50 A</td></tr></table>

In der Reihe sinkt der Gesamtstrom mit jeder Lampe, parallel steigt er. Die Lampen sind gleich und die Spannung beträgt immer 6 V; nur dann gelten diese Zahlen.`,
    zh: `一开始搭好的是有两个灯泡的串联电路，学生电源输出 6 V。[[schalter]]断开时没有电流。合上以后两个灯泡都亮了：电路闭合了。

然后你拧下一个灯泡——另一个也灭了。串联 **3 个灯泡**时，灯泡都变暗，小点也跑得更慢。

接着是并联电路：拧下一个灯泡，另一个并没有灭。并联 **3 个灯泡**并打开测量值后，每个灯泡显示 6 V 时 0.5 A，电源显示 1.5 A。

下表给出电源的红色数字在这几种电路中显示的电流。每个灯泡的电压，打开测量值后看灯泡旁的显示；串联时可由 6 V ÷ 灯泡数得到。

<table><tr><th>电路</th><th>灯泡数</th><th>每个灯泡的电压</th><th>总电流</th></tr><tr><td>串联</td><td>2</td><td>3 V</td><td>0.25 A</td></tr><tr><td>串联</td><td>3</td><td>2 V</td><td>0.17 A</td></tr><tr><td>并联</td><td>2</td><td>6 V</td><td>1.00 A</td></tr><tr><td>并联</td><td>3</td><td>6 V</td><td>1.50 A</td></tr></table>

串联时，灯泡每多一个总电流就更小；并联时总电流更大。灯泡都相同，电压始终是 6 V；只有在这种条件下这些数才成立。`,
    en: `First a series circuit with two bulbs was set up, and the power supply gave 6 V. With the [[schalter]] open nothing flows. After closing it, both bulbs lit up: the circuit was closed.

Then you unscrewed one bulb – and the other went out too. With **3 bulbs** in series all of them got dimmer, and the dots moved more slowly.

Then the parallel circuit: unscrewing one bulb did not turn the other one off. With **3 bulbs** in parallel and the readings switched on, each bulb showed 0.5 A at 6 V and the power supply showed 1.5 A.

The table gives the current shown by the red display of the power supply in these circuits. The voltage per bulb is shown by the bulb display when the readings are on; in series it follows from 6 V : number of bulbs.

<table><tr><th>Circuit</th><th>Bulbs</th><th>Voltage per bulb</th><th>Total current</th></tr><tr><td>series</td><td>2</td><td>3 V</td><td>0.25 A</td></tr><tr><td>series</td><td>3</td><td>2 V</td><td>0.17 A</td></tr><tr><td>parallel</td><td>2</td><td>6 V</td><td>1.00 A</td></tr><tr><td>parallel</td><td>3</td><td>6 V</td><td>1.50 A</td></tr></table>

In series the total current falls with every bulb, in parallel it rises. The bulbs are identical and the voltage is always 6 V; these numbers hold only under those conditions.`
  },
  why: {
    de: `Denk an Wasser in Rohren. In der **Reihenschaltung** gibt es nur ein Rohr: Das Wasser muss nacheinander durch jede Engstelle. Jede weitere Engstelle macht den Durchfluss kleiner – darum wird der Strom kleiner und die Lampen werden dunkler. Die Gesamtspannung verteilt sich auf die Lampen: Bei gleichen Lampen bekommt jede gleich viel, bei zwei Lampen 3 V, bei dreien 2 V. Weniger Spannung und weniger Strom bedeuten eine schwächer leuchtende Lampe.

In der **Parallelschaltung** zweigt das Rohr an einem [[knoten]] in mehrere Rohre ab, die danach wieder zusammenlaufen. Jede Lampe hängt direkt an beiden Polen des Netzgeräts, hat also die volle Spannung von 6 V – egal, wie viele andere Zweige es gibt. Darum leuchtet sie so hell wie allein und bleibt an, wenn ein anderer Zweig unterbrochen wird.

Der Preis: Alle Zweigströme müssen durch die [[hauptleitung]] und das Netzgerät. Mit jeder Lampe mehr muss die Quelle mehr Strom liefern; eine Batterie wäre schneller leer.

Der Strom geht nirgends „verloren“: Was an einem Knoten hineinfließt, fließt auch wieder heraus.`,
    zh: `想一想水管里的水。在**串联电路**里只有一根管子：水要依次通过每个狭窄处。每多一个狭窄处，水流就更小——所以电流变小，灯泡变暗。总电压分给各个灯泡：灯泡相同时，每个分到一样多，两个灯泡时每个 3 V，三个灯泡时每个 2 V。电压更小、电流更小，灯泡就亮得更弱。

在**并联电路**里，管子在[[knoten]]处分成几根，之后又汇合。每个灯泡直接接在电源的两极上，所以得到完整的 6 V 电压——不管还有多少条支路。因此它和单独一个灯泡时一样亮，别的支路断了它也不会灭。

代价是：所有支路电流都要通过[[hauptleitung]]和电源。电流相加。每多一个灯泡，电源就要多提供电流；电池会用得更快。

电流不会在任何地方“消失”：流进节点的电流，也同样流出节点。`,
    en: `Think of water in pipes. In a **series circuit** there is only one pipe: the water has to pass each narrow point in turn. Every extra narrow point makes the flow smaller – so the current gets smaller and the bulbs get dimmer. The total voltage is shared between the bulbs: with identical bulbs each gets the same, 3 V with two bulbs, 2 V with three. Less voltage and less current mean a bulb that shines more weakly.

In a **parallel circuit** the pipe splits at a [[knoten]] into several pipes that later join again. Each bulb is connected straight to both poles of the power supply, so it has the full 6 V – no matter how many other branches there are. That is why it shines as brightly as on its own and stays on when another branch is broken.

The price: all branch currents have to go through the [[hauptleitung]] and the power supply. The currents add up. With every extra bulb the source has to deliver more current; a battery would run down faster.

Current is not "lost" anywhere: what flows into a junction also flows out again.`
  },
  formula: {
    intro: {
      de: 'Für die beiden Schaltungen gelten feste Regeln. Wichtig ist, **was** gleich bleibt und **was** sich aufteilt.',
      zh: '这两种电路各有固定的规律。关键是：**什么**保持相等，**什么**被分开。',
      en: 'Fixed rules hold for the two circuits. What matters is **what** stays the same and **what** is split up.'
    },
    eq: 'Reihe: I = I₁ = I₂ und U = U₁ + U₂ + …   |   parallel: U = U₁ = U₂ und I = I₁ + I₂ + …',
    read: {
      de: 'In Reihe ist die Stromstärke überall gleich, die Spannungen addieren sich. Parallel ist die Spannung an jedem Zweig gleich, die Stromstärken addieren sich.',
      zh: '串联时各处电流相等，电压相加。并联时每条支路的电压相等，电流相加。',
      en: 'In series the current is the same everywhere and the voltages add up. In parallel the voltage is the same across each branch and the currents add up.'
    },
    symbols: [
      ['I', { de: 'Stromstärke in Ampere (A); I₁, I₂ … in den einzelnen Lampen bzw. Zweigen', zh: '电流，单位安培（A）；I₁、I₂……是各个灯泡或支路中的电流', en: 'current in amperes (A); I₁, I₂ … in the individual bulbs or branches' }],
      ['U', { de: 'Spannung in Volt (V); U₁, U₂ … an den einzelnen Lampen', zh: '电压，单位伏特（V）；U₁、U₂……是各个灯泡两端的电压', en: 'voltage in volts (V); U₁, U₂ … across the individual bulbs' }]
    ],
    example: {
      de: `Reihe, 3 gleiche Lampen an 6 V: U = U₁ + U₂ + U₃, also 6 V = 2 V + 2 V + 2 V. Jede Lampe bekommt **2 V**.

Parallel, 3 gleiche Lampen an 6 V, jede mit 0,5 A: I = I₁ + I₂ + I₃ = 0,5 A + 0,5 A + 0,5 A = **1,5 A**. Jede Lampe liegt an 6 V.

Ein Zahlenvergleich: Im Lab hat eine Lampe 12 Ω (6 V : 0,5 A). Drei in Reihe haben zusammen 36 Ω, also fließen 6 V : 36 Ω ≈ **0,17 A**.`,
      zh: `串联，3 个相同的灯泡接 6 V：U = U₁ + U₂ + U₃，也就是 6 V = 2 V + 2 V + 2 V。每个灯泡得到 **2 V**。

并联，3 个相同的灯泡接 6 V，每个 0.5 A：I = I₁ + I₂ + I₃ = 0.5 A + 0.5 A + 0.5 A = **1.5 A**。每个灯泡都接在 6 V 上。

做个数值对照：实验里一个灯泡是 12 Ω（6 V ÷ 0.5 A）。三个串联共 36 Ω，所以电流是 6 V ÷ 36 Ω ≈ **0.17 A**。`,
      en: `Series, 3 identical bulbs at 6 V: U = U₁ + U₂ + U₃, so 6 V = 2 V + 2 V + 2 V. Each bulb gets **2 V**.

Parallel, 3 identical bulbs at 6 V, each with 0.5 A: I = I₁ + I₂ + I₃ = 0.5 A + 0.5 A + 0.5 A = **1.5 A**. Each bulb is at 6 V.

A numerical comparison: in the lab one bulb is 12 Ω (6 V : 0.5 A). Three in series are 36 Ω together, so 6 V : 36 Ω ≈ **0.17 A** flows.`
    }
  },
  mistakes: [
    {
      claim: { de: '„In der Reihenschaltung wird der Strom von der ersten Lampe verbraucht, die letzte bekommt weniger.“', zh: '“串联时第一个灯泡把电流用掉了，最后一个得到的电流更少。”', en: '"In a series circuit the first bulb uses up the current, so the last one gets less."' },
      fix: {
        de: 'Die Stromstärke ist in der ganzen Reihe gleich – an jeder Stelle fließt dieselbe Zahl Ladungen pro Sekunde. Nicht der Strom wird aufgeteilt, sondern die Spannung.',
        zh: '整条串联电路里各处的电流相等——每个位置每秒通过的电荷一样多。被分开的不是电流，而是电压。',
        en: 'The current is the same all along the series – the same amount of charge passes every point each second. It is not the current that is split, but the voltage.'
      }
    },
    {
      claim: { de: '„In der Parallelschaltung teilt sich die Spannung auf die Lampen auf.“', zh: '“并联时电压被分给各个灯泡。”', en: '"In a parallel circuit the voltage is shared between the bulbs."' },
      fix: {
        de: 'Umgekehrt: Parallel liegt jede Lampe an der vollen Spannung (hier 6 V). Es teilt sich der **Strom** an den Knoten auf.',
        zh: '恰好相反：并联时每个灯泡都接在完整的电压上（这里是 6 V）。分开的是**电流**，在节点处分成各支路电流，它们加起来等于干路电流。',
        en: 'The other way round: in parallel each bulb sits at the full voltage (here 6 V). It is the **current** that splits at the junctions; the branch currents together make the current of the main line.'
      }
    },
    {
      claim: { de: '„Mehr Lampen parallel machen jede Lampe dunkler.“', zh: '“并联的灯泡越多，每个灯泡越暗。”', en: '"More bulbs in parallel make each bulb dimmer."' },
      fix: {
        de: 'Nicht, solange die Quelle die Spannung hält (wie das Netzgerät im Experiment mit 6 V): Jede Lampe hat weiter 6 V und 0,5 A. Nur der Gesamtstrom wächst.',
        zh: '只要电源的电压保持不变（像实验里 6 V 的学生电源），就不会：每个灯泡仍是 6 V、0.5 A，只有总电流变大。',
        en: 'Not as long as the source holds its voltage (like the 6 V power supply in the experiment): each bulb still has 6 V and 0.5 A. Only the total current grows.'
      }
    },
    {
      claim: { de: '„Bei zwei Lampen in Reihe bekommt jede 6 V, weil das Netzgerät 6 V liefert.“', zh: '“两个灯泡串联，每个都是 6 V，因为电源输出 6 V。”', en: '"With two bulbs in series each gets 6 V, because the power supply delivers 6 V."' },
      fix: {
        de: 'Die 6 V sind die Spannung über die **ganze** Reihe. Zwei gleiche Lampen teilen sie sich: 3 V + 3 V = 6 V.',
        zh: '6 V 是加在**整串**灯泡上的电压。两个相同的灯泡分摊：3 V + 3 V = 6 V。',
        en: 'The 6 V is the voltage across the **whole** series. Two identical bulbs share it: 3 V + 3 V = 6 V.'
      }
    }
  ],
  life: {
    de: `**Wohnung:** Lampen und Steckdosen sind parallel geschaltet. Jedes Gerät bekommt die volle Netzspannung und lässt sich einzeln ein- und ausschalten. Hängen viele Geräte an einer Leitung, addieren sich ihre Ströme – deshalb gibt es Sicherungen.

**Lichterketten:** Bei manchen älteren Ketten sind die Lämpchen in Reihe geschaltet. Fällt eines aus, geht die ganze Kette aus.

**Weiter:** In der nächsten Lektion misst du die Stromstärke mit dem Amperemeter und überprüfst die Regeln selbst.`,
    zh: `**家里：** 电灯和插座是并联的。每个电器都得到完整的电网电压，可以单独开关。一条线路上接的电器多了，它们的电流会相加——所以才有保险丝。

**彩灯串：** 有些较老的彩灯串里，小灯泡是串联的。一个坏了，整串都灭。

**接下来：** 下一课你要用电流表测量电流，亲自检验这些规律。`,
    en: `**At home:** Lights and sockets are connected in parallel. Each device gets the full mains voltage and can be switched on and off on its own. If many devices hang on one line, their currents add up – that is why there are fuses.

**Fairy lights:** In some older strings the little bulbs are in series. If one fails, the whole string goes out.

**Next:** In the next lesson you measure the current with an ammeter and check the rules yourself.`
  },
  quiz: [
    {
      q: { de: 'Drei gleiche Lampen sind in Reihe an 6 V angeschlossen. Welche Spannung liegt an jeder Lampe?', zh: '三个相同的灯泡串联接在 6 V 上。每个灯泡两端的电压是多少？', en: 'Three identical bulbs are connected in series to 6 V. What voltage is across each bulb?' },
      options: [
        { de: '2 V', zh: '2 V', en: '2 V' },
        { de: '6 V', zh: '6 V', en: '6 V' },
        { de: '18 V', zh: '18 V', en: '18 V' },
        { de: '0,5 V', zh: '0.5 V', en: '0.5 V' }
      ],
      answer: 0,
      explain: { de: 'In der Reihe teilt sich die Spannung gleichmäßig auf: 6 V : 3 = 2 V.', zh: '串联时电压平均分配：6 V ÷ 3 = 2 V。', en: 'In series the voltage is shared equally: 6 V : 3 = 2 V.' }
    },
    {
      q: { de: 'Drei gleiche Lampen sind parallel an 6 V angeschlossen, in jeder fließen 0,5 A. Wie groß ist die Stromstärke im Netzgerät?', zh: '三个相同的灯泡并联接在 6 V 上，每个灯泡中的电流是 0.5 A。电源中的电流是多少？', en: 'Three identical bulbs are connected in parallel to 6 V, with 0.5 A in each. What is the current in the power supply?' },
      options: [
        { de: '1,5 A', zh: '1.5 A', en: '1.5 A' },
        { de: '0,5 A', zh: '0.5 A', en: '0.5 A' },
        { de: '0,17 A', zh: '0.17 A', en: '0.17 A' },
        { de: '18 A', zh: '18 A', en: '18 A' }
      ],
      answer: 0,
      explain: { de: 'Die Zweigströme addieren sich: 0,5 A + 0,5 A + 0,5 A = 1,5 A.', zh: '各支路电流相加：0.5 A + 0.5 A + 0.5 A = 1.5 A。', en: 'The branch currents add up: 0.5 A + 0.5 A + 0.5 A = 1.5 A.' }
    },
    {
      q: { de: 'In einer Reihenschaltung aus zwei Lampen ist ein Draht durchgetrennt. Was passiert?', zh: '两个灯泡串联的电路中有一根导线被剪断了。会发生什么？', en: 'A wire is cut in a series circuit with two lamps. What happens?' },
      options: [
        { de: 'Beide Lampen gehen aus, weil der einzige Weg unterbrochen ist.', zh: '两个灯泡都灭，因为唯一的通路断了。', en: 'Both lamps go out, because the only path is broken.' },
        { de: 'Nur die Lampe direkt hinter der Schnittstelle geht aus.', zh: '只有紧挨着断点的那个灯泡灭。', en: 'Only the lamp right after the cut goes out.' },
        { de: 'Beide Lampen leuchten heller.', zh: '两个灯泡都更亮。', en: 'Both lamps shine brighter.' }
      ],
      answer: 0,
      explain: { de: 'Ohne geschlossenen Weg fließt nirgends in der Reihe Strom.', zh: '没有闭合的通路，串联电路里哪里都没有电流。', en: 'Without a closed path no current flows anywhere in the series.' }
    }
  ],
  ledger: [
    { v: 3, calc: () => 6 / 2, note: 'series 2 bulbs: voltage per bulb in V' },
    { v: 0.25, calc: () => 6 / (2 * 12), note: 'series 2 bulbs: current in A' },
    { v: 2, calc: () => 6 / 3, note: 'series 3 bulbs: voltage per bulb in V' },
    { v: 0.17, calc: () => 6 / (3 * 12), note: 'series 3 bulbs: current in A (2 decimals)' },
    { v: 0.5, calc: () => 6 / 12, note: 'current per bulb at 6 V, R = 12 ohm' },
    { v: 1.0, calc: () => 2 * 6 / 12, note: 'parallel 2 bulbs: main current' },
    { v: 1.5, calc: () => 3 * 6 / 12, note: 'parallel 3 bulbs: main current' },
    { v: 12, calc: () => 6 / 0.5, note: 'resistance of one bulb in ohm' },
    { v: 36, calc: () => 3 * 12, note: 'three bulbs in series in ohm' },
    { v: 18, calc: () => 3 * 6, note: 'quiz 1 wrong option' }
  ]
});
