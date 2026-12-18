/* E-B07 · Wissen: Kurzschluss und Sicherung / 短路与保险丝 / Short circuit and fuse */
Lab.deep({
  id: 'E-B07',
  lead: {
    de: 'Bei einem [[kurzschluss]] findet der Strom einen Weg fast ohne Widerstand. Dann wird er riesig, und die Leitungen erhitzen sich. Eine [[sicherung]] in der Hauptleitung unterbricht den Stromkreis, bevor es gefährlich wird.',
    zh: '发生[[kurzschluss]]时，电流找到了一条几乎没有电阻的通路。电流因此变得极大，导线会发热。接在干路上的[[sicherung]]会在危险出现之前切断电路。',
    en: 'In a [[kurzschluss]] the current finds a path with almost no resistance. It then becomes huge and the leads heat up. A [[sicherung]] in the main line breaks the circuit before it gets dangerous.'
  },
  seen: {
    de: `Zuerst leuchtete eine Lampe (6 V / 3 W) am Netzgerät mit 6 V. Das Netzgerät hat einen [[innenwiderstand]] von 0,5 Ω. Das Amperemeter zeigte **0,49 A**, das Voltmeter an der Lampe 5,76 V: Ein kleiner Teil der Spannung geht schon im Netzgerät verloren.

Dann hast du den **dicken Draht** parallel zur Lampe in Halter 2 gesteckt. Das war der Kurzschluss:

<table><tr><th></th><th>Strom</th><th>Spannung an der Lampe</th><th>Lampe</th></tr><tr><td>ohne Draht</td><td>0,49 A</td><td>5,76 V</td><td>leuchtet</td></tr><tr><td>mit Draht</td><td>10,9 A</td><td>0,54 V</td><td>aus</td></tr></table>

Der Strom ist auf etwa das 22-Fache gestiegen (10,9 : 0,49 ≈ 22). Von den 6 V des Netzgeräts liegen nur noch 0,54 V an der Lampe, die übrigen 5,46 V fallen im Innenwiderstand ab. Ohne Sicherung warnte das Programm: Die Leitungen werden heiß.

Im zweiten Versuch war eine **2-A-Sicherung** in der Hauptleitung. Sie ließ die 0,49 A durch. Beim Kurzschluss wäre der Strom weit über 2 A gestiegen, doch die Sicherung brannte sofort durch. Danach war der Strom null, nichts wurde heiß. Nach dem Entfernen des Drahtes hast du eine **neue Sicherung** eingesetzt, und die Lampe leuchtete wieder.`,
    zh: `一开始，一个灯泡（6 V / 3 W）接在 6 V 的电源上发光。电源有 0.5 Ω 的[[innenwiderstand]]。电流表显示 **0.49 A**，灯泡两端的电压表显示 5.76 V。灯泡得到的电压比 6 V 稍小：有一小部分电压已经在电源内部损失了。

然后你把**粗导线**与灯泡并联，插进支架 2。这就是短路：

<table><tr><th></th><th>电流</th><th>灯泡两端电压</th><th>灯泡</th></tr><tr><td>没有导线</td><td>0.49 A</td><td>5.76 V</td><td>亮</td></tr><tr><td>有导线</td><td>10.9 A</td><td>0.54 V</td><td>灭</td></tr></table>

电流增大到了原来的约 22 倍（10.9 ∶ 0.49 ≈ 22）。电源的 6 V 中，只剩 0.54 V 加在灯泡上，其余 5.46 V 降在电源的内电阻上。没有保险丝时，程序显示了警告：导线会发烫。

第二次实验中，干路上有一个 **2 A 的保险丝**。它让 0.49 A 的电流顺利通过。短路时电流本会远超 2 A，但保险丝立刻熔断了。之后电流为零，什么也没有发热。你先拿掉导线，再换上**新的保险丝**，灯泡才重新亮起来。`,
    en: `At the start a bulb (6 V / 3 W) shone on the power supply set to 6 V. The supply has an [[innenwiderstand]] of 0.5 Ω. The ammeter showed **0.49 A**, the voltmeter at the bulb 5.76 V. So the bulb got slightly less than its 6 V: a small part of the voltage is already lost inside the supply itself.

Then you plugged the **thick wire** into holder 2, in parallel with the bulb. That was the short circuit:

<table><tr><th></th><th>current</th><th>voltage at the bulb</th><th>bulb</th></tr><tr><td>without wire</td><td>0.49 A</td><td>5.76 V</td><td>on</td></tr><tr><td>with wire</td><td>10.9 A</td><td>0.54 V</td><td>off</td></tr></table>

The current rose to about 22 times its value (10.9 : 0.49 ≈ 22). Of the supply's 6 V only 0.54 V is left across the bulb; the other 5.46 V drop across the internal resistance of the supply. Without a fuse the program showed a warning: the leads get hot.

In the second try a **2 A fuse** was in the main line. It let the 0.49 A pass without trouble. In the short circuit the current would have risen far above 2 A, but the fuse blew at once. Afterwards the current was zero and nothing got hot. Only when you had removed the wire did you fit a **new fuse**, and the bulb shone again.`
  },
  why: {
    de: `Wie groß der Strom wird, hängt vom Widerstand ab, den er überwinden muss. Die Lampe bremst den Strom, ein dicker Draht fast gar nicht. Liegt der Draht parallel zur Lampe, wählt der Strom den bequemen Weg, wie Wasser, das lieber durch ein weites als durch ein enges Rohr fließt. Fast alles fließt durch den Draht, die Lampe geht aus.

Weil der Draht kaum bremst, bleibt als Bremse fast nur der Innenwiderstand des Netzgeräts. Der ist klein, deshalb ist der Strom groß: 10,9 A statt 0,49 A. Fast die ganze Spannung fällt dabei im Netzgerät selbst ab. An einer Steckdose (230 V) wäre ein Kurzschlussstrom noch viel größer und könnte Leitungen stark erhitzen.

Warum werden die Leitungen heiß? Jeder Strom erwärmt eine Leitung ein wenig, und bei größerem Strom entsteht viel mehr Wärme (bei derselben Leitung vierfach bei doppeltem Strom). Beim Kurzschluss entsteht die Wärme schneller, als die Leitung sie abgeben kann. Sie wird heiß, die Isolierung schmilzt, es kann brennen.

Die Sicherung ist absichtlich die Schwachstelle: Ihr dünner Draht erwärmt sich bei gleichem Strom viel stärker als dicke Leitungen. Er schmilzt, wenn mehr als 2 A fließen, lange bevor die Leitung gefährlich heiß wird. Sie muss **in der Hauptleitung** sitzen, damit der gesamte Strom durch sie fließt. In einem einzelnen Zweig sähe sie den Strom der anderen nicht.`,
    zh: `电流有多大，取决于它要克服多少电阻。灯泡会阻碍电流，粗导线几乎不阻碍。导线与灯泡并联时，电流选择了容易走的路：就像水宁愿流过粗管而不愿流过细管。几乎所有电流都从导线通过，灯泡几乎得不到电流，于是熄灭。

因为导线几乎没有阻碍，剩下的阻碍几乎只有电源的内电阻。它很小，所以电流很大：10.9 A，而不是 0.49 A。此时几乎全部电压都降在电源内部。真实的电源不能提供无限大的电流，在家里的插座（230 V）上，短路电流还要大得多，会使导线严重发热。

导线为什么会发热？任何电流都会使导线稍微变热，电流越大，产生的热多得多（同一根导线，电流加倍则热量变为四倍）。短路时产生热的速度比导线散热的速度快。导线变得很烫，绝缘层熔化，可能起火。

保险丝是有意设置的“薄弱环节”。它的细丝在同样的电流下比粗导线热得多，在电流超过 2 A 时就熔断，远在导线变得危险之前。它必须接在**干路上**，让全部电流都流过它。接在某一条支路上的保险丝看不到其他支路的电流。`,
    en: `How large the current gets depends on how much resistance it has to overcome. A bulb slows the current down, a thick wire hardly at all. With the wire in parallel with the bulb the current takes the easy path: like water that prefers to flow through a wide pipe rather than a narrow one. Almost everything flows through the wire, the bulb gets hardly any and goes out.

Because the wire hardly slows the current, almost only the internal resistance of the supply is left. It is small, so the current is large: 10.9 A instead of 0.49 A. Almost the whole voltage drops inside the supply. A real supply cannot deliver unlimited current, but at a household socket (230 V) a short-circuit current would be far larger and could heat wiring severely.

Why do the leads get hot? Every current warms a lead a little, and a larger current gives much more heat (for the same lead, four times as much at double the current). In a short circuit heat is produced faster than the lead can give it off. It gets hot, the insulation melts, and it can catch fire.

The fuse is a deliberate weak spot. Its thin wire warms far more than the thick leads at the same current. It melts when more than 2 A flow, long before the lead gets dangerously hot. It must sit **in the main line** so that the total current flows through it. A fuse in a single branch would not see the current of the others.`
  },
  mistakes: [
    {
      claim: { de: '„Die Lampe ist aus, also fließt kein Strom mehr.“', zh: '“灯泡灭了，所以没有电流了。”', en: '"The bulb is off, so no current flows any more."' },
      fix: {
        de: 'Gerade umgekehrt: Das Amperemeter zeigte 10,9 A, etwa das 22-Fache. Die Lampe ist aus, weil der Strom am Draht vorbeiläuft und an ihr nur 0,54 V liegen.',
        zh: '恰恰相反：电流表显示 10.9 A，是原来的约 22 倍。灯泡熄灭，是因为电流绕过它从导线通过，灯泡两端只有 0.54 V。',
        en: 'Just the opposite: the ammeter showed 10.9 A, about 22 times as much. The bulb is off because the current bypasses it through the wire and only 0.54 V is left across it.'
      }
    },
    {
      claim: { de: '„Beim Kurzschluss steigt die Spannung, deshalb wird der Strom so groß.“', zh: '“短路时电压升高，所以电流才这么大。”', en: '"In a short circuit the voltage rises, that is why the current gets so large."' },
      fix: {
        de: 'Die Spannung am Verbraucher sinkt (hier auf 0,54 V). Der Strom wird groß, weil der Widerstand des Weges fast verschwindet.',
        zh: '用电器两端的电压是下降的（这里降到 0.54 V）。电流变大，是因为这条通路的电阻几乎消失了。',
        en: 'The voltage at the load falls (here to 0.54 V). The current gets large because the resistance of the path almost vanishes.'
      }
    },
    {
      claim: { de: '„Die Sicherung verhindert den Kurzschluss.“', zh: '“保险丝可以防止短路发生。”', en: '"The fuse prevents the short circuit."' },
      fix: {
        de: 'Der Kurzschluss entsteht trotzdem, etwa durch einen Defekt. Die Sicherung schaltet ihn nur sofort ab. Der Fehler muss danach beseitigt werden.',
        zh: '短路照样会发生，比如因为某处损坏。保险丝只是立刻把它切断，使得什么也不会发热。之后还必须排除故障。',
        en: 'The short circuit still happens, for example because of a defect. The fuse only switches it off at once so that nothing gets hot. The fault must be removed afterwards.'
      }
    },
    {
      claim: { de: '„Eine durchgebrannte Sicherung kann man mit einem Draht überbrücken.“', zh: '“熔断的保险丝可以用一根金属丝代替。”', en: '"A blown fuse can be bridged with a wire."' },
      fix: {
        de: 'Dann ist der Schutz weg: Beim nächsten Fehler schmilzt nichts, die Leitung wird heiß. Ersetze eine Sicherung nur durch eine neue, und erst nach dem Beseitigen der Ursache.',
        zh: '这样保护就没有了。下次出现故障时什么也不会熔断，导线会发烫。保险丝只能换新的，而且要等到原因排除之后。',
        en: 'Then the protection is gone. At the next fault nothing melts and the lead gets hot. A fuse may only be replaced by a new one, and only when the cause has been removed.'
      }
    }
  ],
  life: {
    de: `**Im Haus:** Jeder Stromkreis hat einen Sicherungsautomaten, meist 16 A. Er schaltet bei Kurzschluss und [[ueberlastung]] ab, etwa wenn Wasserkocher, Föhn und Heizlüfter gleichzeitig an einer Mehrfachsteckdose laufen. Anders als die Schmelzsicherung lässt er sich wieder einschalten, aber erst nach dem Beseitigen des Fehlers.

**Sicher bleiben:** Keine beschädigten Kabel benutzen, nicht an Steckdosen basteln, Geräte fern vom Wasser halten. Einen Menschen, der Strom abbekommt, schützt die Sicherung nicht, das übernimmt der FI-Schalter. Darum geht es in der nächsten Lektion „Schutzleiter und FI-Schalter“.`,
    zh: `**在家里：** 每条电路都有自动空气开关，通常是 16 A。它在短路和[[ueberlastung]]时跳闸，例如电水壶、电吹风和暖风机同时在一个插线板上工作。与熔丝不同，它可以事后重新合上，但必须在故障排除之后。

**保持安全：** 不使用破损的电线，不摆弄插座，让用电器远离水。保险丝做不到的事——保护触电的人——由漏电保护器完成。这就是下一课“保护地线与漏电保护器”的内容。`,
    en: `**At home:** every circuit has a circuit breaker, usually for 16 A. It trips in a short circuit and in an [[ueberlastung]], for example when kettle, hairdryer and fan heater run at once on one power strip. Unlike a melting fuse it can be switched on again, but only when the fault has been removed.

**Staying safe:** do not use damaged cables, do not tinker with sockets, keep appliances away from water. What a fuse cannot do, namely protect a person who gets a shock, is done by the RCD. That is the topic of the next lesson, "Protective earth and RCD".`
  },
  quiz: [
    {
      q: { de: 'Ein Netzgerät (6 V, Innenwiderstand 0,5 Ω) wird durch einen dicken Draht kurzgeschlossen. Warum fließt ein so großer Strom?', zh: '一个电源（6 V，内电阻 0.5 Ω）被一根粗导线短路。为什么电流这么大？', en: 'A power supply (6 V, internal resistance 0.5 Ω) is short-circuited by a thick wire. Why does such a large current flow?' },
      options: [
        { de: 'Der Strom muss fast nur den kleinen Innenwiderstand überwinden.', zh: '电流几乎只需克服很小的内电阻。', en: 'The current has almost only the small internal resistance to overcome.' },
        { de: 'Die Spannung des Netzgeräts steigt auf ein Vielfaches.', zh: '电源的电压升高到原来的许多倍。', en: 'The voltage of the supply rises to a multiple.' },
        { de: 'Der Draht erzeugt selbst Strom.', zh: '导线自己产生电流。', en: 'The wire produces current itself.' }
      ],
      answer: 0,
      explain: { de: 'Der dicke Draht bremst kaum, nur der Innenwiderstand von 0,5 Ω bleibt. Die Spannung des Netzgeräts bleibt 6 V, und ein Draht erzeugt keinen Strom, er leitet ihn nur.', zh: '粗导线几乎不阻碍电流，只剩 0.5 Ω 的内电阻。电源电压仍是 6 V，导线不产生电流，只是导电。', en: 'The thick wire hardly slows the current, only the internal resistance of 0.5 Ω is left. The supply voltage stays 6 V, and a wire does not produce current, it only conducts it.' }
    },
    {
      q: { de: 'In der Hauptleitung sitzt eine 2-A-Sicherung. Fünf gleiche Lampen sind parallel angeschlossen, jede nimmt 0,5 A auf. Die Sicherung löst bei mehr als 2 A aus. Was passiert beim Einschalten aller fünf?', zh: '干路上有一个 2 A 的保险丝。五个相同的灯泡并联，每个取用 0.5 A。保险丝在电流超过 2 A 时熔断。五个全部打开时会发生什么？', en: 'A 2 A fuse sits in the main line. Five identical bulbs are connected in parallel, each drawing 0.5 A. The fuse blows above 2 A. What happens when all five are switched on?' },
      options: [
        { de: 'Die Sicherung brennt durch, denn die Ströme addieren sich zu 2,5 A.', zh: '保险丝熔断，因为电流相加为 2.5 A。', en: 'The fuse blows, because the currents add up to 2.5 A.' },
        { de: 'Nichts, denn jede Lampe nimmt weniger als 2 A auf.', zh: '什么也不发生，因为每个灯泡的电流都小于 2 A。', en: 'Nothing, because each bulb draws less than 2 A.' },
        { de: 'Die Lampen leuchten nur schwächer, die Sicherung bleibt heil.', zh: '灯泡只是变暗，保险丝完好。', en: 'The bulbs only shine more dimly, the fuse stays intact.' }
      ],
      answer: 0,
      explain: { de: 'In der Hauptleitung fließt die Summe aller Ströme: 5 · 0,5 A = 2,5 A. Das ist mehr als 2 A, die Sicherung schmilzt und unterbricht den Kreis.', zh: '干路上流过所有电流之和：5 · 0.5 A = 2.5 A。这超过 2 A，保险丝熔断，电路被切断。', en: 'The main line carries the sum of all currents: 5 · 0.5 A = 2.5 A. That is more than 2 A, so the fuse melts and breaks the circuit.' }
    },
    {
      q: { de: 'Die Sicherung ist durch einen Kurzschluss durchgebrannt, der dicke Draht steckt noch. Du setzt eine neue 2-A-Sicherung ein. Was passiert?', zh: '保险丝因短路熔断了，粗导线仍然插着。你换上一个新的 2 A 保险丝。会发生什么？', en: 'The fuse blew in a short circuit and the thick wire is still in place. You fit a new 2 A fuse. What happens?' },
      options: [
        { de: 'Die neue Sicherung brennt sofort wieder durch.', zh: '新的保险丝立刻又熔断。', en: 'The new fuse blows again at once.' },
        { de: 'Die Lampe leuchtet normal weiter.', zh: '灯泡正常发光。', en: 'The bulb shines normally.' },
        { de: 'Die Sicherung hält jetzt, weil sie neu ist.', zh: '保险丝现在能撑住，因为它是新的。', en: 'The fuse now holds, because it is new.' }
      ],
      answer: 0,
      explain: { de: 'Der Kurzschluss besteht noch, der Strom wäre wieder weit über 2 A. Erst die Ursache, hier der Draht, beseitigen.', zh: '短路仍然存在，电流又会远超 2 A。所以必须先排除原因，这里就是导线。', en: 'The short circuit is still there, the current would again be far above 2 A. So the cause, here the wire, must be removed first.' }
    }
  ],
  ledger: [
    { v: 0.5, calc: () => 0.5, note: 'internal resistance (Ω), given' },
    { v: 230, calc: () => 230, note: 'household voltage, given' },
    { v: 16, calc: () => 16, note: 'breaker rating, given' },
    { v: 0.49, calc: () => { const ri = 0.5, U = 6, In = 0.5, Un = 6, e = 0.55; let lo = 0, hi = U; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((U - m) / ri > In * Math.pow(m / Un, e)) lo = m; else hi = m; } return In * Math.pow(((lo + hi) / 2) / Un, e); }, note: 'current with bulb only (A)' },
    { v: 5.76, calc: () => { const ri = 0.5, U = 6, In = 0.5, Un = 6, e = 0.55; let lo = 0, hi = U; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((U - m) / ri > In * Math.pow(m / Un, e)) lo = m; else hi = m; } return (lo + hi) / 2; }, note: 'terminal voltage at the bulb without wire (V)' },
    { v: 10.9, calc: () => { const ri = 0.5, U = 6, In = 0.5, Un = 6, e = 0.55, R = 0.05; let lo = 0, hi = U; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((U - m) / ri > In * Math.pow(m / Un, e) + m / R) lo = m; else hi = m; } const V = (lo + hi) / 2; return In * Math.pow(V / Un, e) + V / R; }, note: 'short-circuit current with thick wire (A)' },
    { v: 0.54, calc: () => { const ri = 0.5, U = 6, In = 0.5, Un = 6, e = 0.55, R = 0.05; let lo = 0, hi = U; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((U - m) / ri > In * Math.pow(m / Un, e) + m / R) lo = m; else hi = m; } return (lo + hi) / 2; }, note: 'voltage at the bulb with wire (V)' },
    { v: 5.46, calc: () => 6 - 0.54, note: 'voltage dropping in the internal resistance (V)' },
    { v: 22, approx: true, calc: () => 10.9 / 0.49, note: 'ratio of currents with/without wire (approx.)' },
    { v: 2.5, calc: () => 5 * 0.5, note: 'quiz 2: five bulbs in parallel (A)' }
  ]
});
