/* E-B14 · Wissen: Elektronen im Draht / 导线中的电子 / Electrons in a wire */
Lab.deep({
  id: 'E-B14',
  lead: {
    de: 'In einem Kupferdraht bewegen sich freie Elektronen vom Minuspol zum Pluspol – aber **unglaublich langsam**: nur Bruchteile eines Millimeters pro Sekunde. Die [[stromrichtung]] (Plus → Minus) ist eine Vereinbarung und zeigt deshalb gegen die Bewegung der Elektronen. Die Lampe leuchtet trotzdem sofort, weil alle Elektronen gleichzeitig losgeschoben werden.',
    zh: '铜导线里的自由电子从负极向正极运动——但**慢得难以置信**：每秒只前进不到一毫米。[[stromrichtung]]（正 → 负）只是一种约定，所以它与电子的运动方向相反。灯依然立刻就亮，因为导线中所有电子是同时被推动的。',
    en: 'In a copper wire, free electrons move from the negative to the positive terminal – but **incredibly slowly**: only a fraction of a millimetre per second. The [[stromrichtung]] (plus → minus) is an agreement and therefore points against the motion of the electrons. The lamp still lights immediately, because all electrons in the wire are pushed at the same time.'
  },
  seen: {
    de: `Im Experiment sahst du einen Kupferdraht mit zwei Pfeilen: Die Elektronen wandern von Minus nach Plus, die technische Stromrichtung zeigt von Plus nach Minus. Beide beschreiben denselben Strom.

Dann hast du den Draht mit 1 mm² und 2 A betrachtet. Das Labor zeigt eine Driftgeschwindigkeit von **0,147 mm/s** – etwa 0,15 mm in jeder Sekunde. Dann hast du Stromstärke und Querschnitt verändert und die Zeit für 1 m abgelesen:

<table><tr><th>Querschnitt</th><th>Stromstärke</th><th>Geschwindigkeit</th><th>Zeit für 1 m</th></tr><tr><td>1 mm²</td><td>3,5 A</td><td>0,257 mm/s</td><td>64,8 min</td></tr><tr><td>1 mm²</td><td>4 A</td><td>0,294 mm/s</td><td>56,7 min</td></tr><tr><td>2,5 mm²</td><td>4,5 A</td><td>0,132 mm/s</td><td>125,9 min</td></tr><tr><td>2,5 mm²</td><td>5 A</td><td>0,147 mm/s</td><td>113,3 min</td></tr></table>

Im dünnen Draht schaffen die Elektronen erst ab 4 A einen Meter in weniger als einer Stunde, im dicken erst ab 5 A in weniger als zwei Stunden. Doppelter Strom heißt doppelte Geschwindigkeit (1 mm²: 2 A → 0,147 mm/s, 4 A → 0,294 mm/s).`,
    zh: `实验中你看到一根铜导线和两个箭头：电子从负极向正极移动，规定的电流方向则从正极指向负极。两个箭头描述的是同一个电流。

然后你观察了 1 mm²、2 A 的导线。实验室显示漂移速度为 **0.147 mm/s**——每秒大约 0.15 mm。接着你改变了电流和横截面积，还读出电子走完 1 m 导线所需的时间：

<table><tr><th>横截面积</th><th>电流</th><th>速度</th><th>走 1 m 的时间</th></tr><tr><td>1 mm²</td><td>3.5 A</td><td>0.257 mm/s</td><td>64.8 min</td></tr><tr><td>1 mm²</td><td>4 A</td><td>0.294 mm/s</td><td>56.7 min</td></tr><tr><td>2.5 mm²</td><td>4.5 A</td><td>0.132 mm/s</td><td>125.9 min</td></tr><tr><td>2.5 mm²</td><td>5 A</td><td>0.147 mm/s</td><td>113.3 min</td></tr></table>

细导线中，电流要到 4 A，电子才能在不到一小时内走完 1 m；粗导线要到 5 A，才能在不到两小时内走完。另外：电流加倍，速度也加倍（1 mm²：2 A → 0.147 mm/s，4 A → 0.294 mm/s）。`,
    en: `In the experiment you saw a copper wire with two arrows: the electrons travel from the negative to the positive terminal, the conventional current points from plus to minus. Both arrows describe the same current.

Then you looked at the 1 mm² wire with 2 A. The lab shows a drift speed of **0.147 mm/s** – about 0.15 mm every second. After that you changed current and cross-section and also read how long the electrons need for 1 m of wire:

<table><tr><th>Cross-section</th><th>Current</th><th>Speed</th><th>Time for 1 m</th></tr><tr><td>1 mm²</td><td>3.5 A</td><td>0.257 mm/s</td><td>64.8 min</td></tr><tr><td>1 mm²</td><td>4 A</td><td>0.294 mm/s</td><td>56.7 min</td></tr><tr><td>2.5 mm²</td><td>4.5 A</td><td>0.132 mm/s</td><td>125.9 min</td></tr><tr><td>2.5 mm²</td><td>5 A</td><td>0.147 mm/s</td><td>113.3 min</td></tr></table>

In the thin wire the electrons need 4 A to cover a metre in under an hour; in the thick wire they need 5 A to do it in under two hours. Also: double the current – double the speed (1 mm²: 2 A → 0.147 mm/s, 4 A → 0.294 mm/s).`
  },
  why: {
    de: `Ein Kupferdraht ist voll von frei beweglichen Elektronen – so voll, dass in jedem Kubikmeter etwa 8,5 · 10²⁸ davon stecken. Ohne Spannung zappeln sie ungeordnet, und es fließt kein Strom. Mit Spannung schiebt das elektrische Feld **alle** Elektronen gleichzeitig zum Pluspol. Zur ungeordneten Bewegung kommt eine kleine gemeinsame Drift – die misst das Labor.

Warum ist sie so klein? Weil es so unglaublich viele Elektronen gibt. [[stromstaerke]] bedeutet: Ladung pro Sekunde durch einen Querschnitt. Bei sehr vielen Ladungsträgern genügt eine winzige Geschwindigkeit für viel Ladung.

Mehr Strom heißt mehr Ladung pro Sekunde – die Elektronen müssen schneller werden. Ein dickerer Draht hat mehr Elektronen im Querschnitt – bei gleichem Strom reicht eine kleinere Geschwindigkeit.

Und das Licht? Stell dir einen vollen Wasserschlauch vor: Drehst du den Hahn auf, spritzt am anderen Ende sofort Wasser heraus – das, was schon im Schlauch war. Genauso ist der Draht schon voller Elektronen. Das elektrische Feld breitet sich fast mit Lichtgeschwindigkeit aus und setzt überall gleichzeitig Elektronen in Bewegung, auch die im Lämpchen.

Zur Richtung: Als man die Stromrichtung festlegte, kannte man keine Elektronen. Man einigte sich auf Plus → Minus. Später zeigte sich: Die beweglichen Ladungsträger im Metall sind negativ und wandern umgekehrt. Die Vereinbarung blieb.`,
    zh: `铜导线里充满了可以自由移动的电子——每立方米大约有 8.5 · 10²⁸ 个。没有电压时，它们杂乱无章地来回乱动，整体上没有电流。接上电压后，电场同时把**所有**电子推向同一个方向：正极。杂乱的运动依然存在，但叠加了一个很小的共同漂移。实验室测量的就是这个漂移。

为什么这个漂移这么小？因为电子实在太多了。[[stromstaerke]]的意思是：每秒通过某个横截面的电荷。载流子非常多时，只要很小的速度，就能输送大量电荷。

由此得到你的两个观察。电流越大，每秒的电荷越多——同一根导线中电子必须更快。导线越粗，横截面上的电子越多，大家分担电流——电流相同时，每个电子只需要更小的速度。

那灯为什么立刻亮？想象一根已经装满水的水管。拧开水龙头，另一端马上就有水喷出来——喷出来的不是龙头那边的水，而是水管里原来就有的水。导线也是一样，里面早就充满了电子。电场几乎以光速传播，同时推动导线各处的电子，包括灯泡里的。

关于方向：规定电流方向时，人们还不知道电子。大家约定为正 → 负。后来才发现，金属中可移动的载流子带负电，运动方向恰好相反。这个约定被保留下来，因为它对所有计算和电路符号都适用。`,
    en: `A copper wire is full of freely moving electrons – so full that every cubic metre holds about 8.5 · 10²⁸ of them. Without a voltage they jiggle about at random, and overall no current flows. When you apply a voltage, the electric field pushes **all** electrons in the same direction at the same time: towards the positive terminal. The random motion stays, but a small common drift is added on top. This drift is what the lab measures.

Why is it so small? Because there are so incredibly many electrons. [[stromstaerke]] means: charge per second through a cross-section. With a huge number of charge carriers, a tiny speed is enough to carry a lot of charge.

This gives your two observations. More current means more charge per second – in the same wire the electrons must go faster. A thicker wire has more electrons in its cross-section sharing the current – for the same current each one needs less speed.

And the light? Picture a hose that is already full of water. Turn on the tap and water sprays out at the other end at once – not the water from the tap, but the water that was already in the hose. In the same way the wire is already full of electrons. The electric field spreads almost at the speed of light and sets electrons moving everywhere in the wire at the same time, including those in the lamp.

About the direction: when the current direction was fixed, nobody knew about electrons. People agreed on plus → minus. Later it turned out that the mobile charge carriers in a metal are negative and travel exactly the other way. The agreement stayed – because it works for every calculation and circuit symbol.`
  },
  formula: {
    intro: {
      de: 'Im Experiment hast du zwei Zusammenhänge gefunden: Doppelter Strom bedeutet doppelte Geschwindigkeit. Und im 2,5-mal so dicken Draht ist die Geschwindigkeit bei gleichem Strom 2,5-mal kleiner. Zusammengefasst (für Kupferdraht):',
      zh: '实验中你发现了两个规律：电流加倍，速度加倍；电流相同时，2.5 倍粗的导线中速度只有原来的 2.5 分之一。合起来写成（铜导线）：',
      en: 'In the experiment you found two relations: double the current means double the speed. And in the wire that is 2.5 times as thick the speed is 2.5 times smaller for the same current. Combined (for a copper wire):'
    },
    eq: 'v ~ I / A',
    read: {
      de: 'Die Driftgeschwindigkeit ist proportional zur Stromstärke und umgekehrt proportional zum Querschnitt.',
      zh: '漂移速度与电流成正比，与横截面积成反比。',
      en: 'The drift speed is proportional to the current and inversely proportional to the cross-section.'
    },
    symbols: [
      ['v', { de: 'Driftgeschwindigkeit in mm/s', zh: '漂移速度，单位 mm/s', en: 'drift speed in mm/s' }],
      ['I', { de: 'Stromstärke in Ampere (A)', zh: '电流，单位安培（A）', en: 'current in amperes (A)' }],
      ['A', { de: 'Querschnitt in mm²', zh: '横截面积，单位 mm²', en: 'cross-section in mm²' }]
    ],
    example: {
      de: `Bei 5 A zeigt das Labor im 1-mm²-Draht 0,368 mm/s. Im 2,5-mm²-Draht ist der Querschnitt 2,5-mal so groß, die Geschwindigkeit also 2,5-mal kleiner:

0,368 / 2,5 ≈ **0,147 mm/s** – genau der Wert aus dem Labor.`,
      zh: `5 A 时，实验室显示 1 mm² 导线中是 0.368 mm/s。2.5 mm² 导线的横截面积是 2.5 倍，所以速度小到 1 / 2.5：

0.368 / 2.5 ≈ **0.147 mm/s**——正好是实验室的数值。`,
      en: `At 5 A the lab shows 0.368 mm/s in the 1 mm² wire. The 2.5 mm² wire has 2.5 times the cross-section, so the speed is 2.5 times smaller:

0.368 / 2.5 ≈ **0.147 mm/s** – exactly the lab value.`
    },
    deeper: {
      de: `Die genaue Formel lautet **v = I / (n · e · A)**. Dabei ist n = 8,5 · 10²⁸ 1/m³ die Elektronendichte von Kupfer, e = 1,6 · 10⁻¹⁹ C die Elementarladung und A der Querschnitt in m² (1 mm² = 10⁻⁶ m²). Für 1 mm² und 2 A: n · e · A = 13 600 C/m, also v = 2 / 13 600 m/s = 0,000147 m/s = 0,147 mm/s. Für 1 m = 1000 mm brauchen die Elektronen 1000 / 0,147 s ≈ 6800 s ≈ 113 min.`,
      zh: `精确的公式是 **v = I / (n · e · A)**。其中 n = 8.5 · 10²⁸ 1/m³ 是铜的电子密度，e = 1.6 · 10⁻¹⁹ C 是元电荷，A 是以 m² 为单位的横截面积（1 mm² = 10⁻⁶ m²）。对于 1 mm² 和 2 A：n · e · A = 13 600 C/m，所以 v = 2 / 13 600 m/s = 0.000147 m/s = 0.147 mm/s。走完 1 m = 1000 mm，电子需要 1000 / 0.147 s ≈ 6800 s ≈ 113 min。`,
      en: `The exact formula is **v = I / (n · e · A)**. Here n = 8.5 · 10²⁸ 1/m³ is the electron density of copper, e = 1.6 · 10⁻¹⁹ C the elementary charge and A the cross-section in m² (1 mm² = 10⁻⁶ m²). For 1 mm² and 2 A: n · e · A = 13,600 C/m, so v = 2 / 13,600 m/s = 0.000147 m/s = 0.147 mm/s. For 1 m = 1000 mm the electrons need 1000 / 0.147 s ≈ 6800 s ≈ 113 min.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Elektronen rasen mit Lichtgeschwindigkeit durch den Draht.“', zh: '“电子以光速在导线里飞奔。”', en: '"The electrons race through the wire at the speed of light."' },
      fix: {
        de: 'Nein: Sie driften mit Bruchteilen eines Millimeters pro Sekunde (0,147 mm/s bei 2 A im 1-mm²-Draht). Fast so schnell wie Licht breitet sich das elektrische Feld aus, das sie anschiebt.',
        zh: '不是这样：它们的漂移速度只有每秒不到一毫米（例如 1 mm² 导线、2 A 时为 0.147 mm/s）。以接近光速传播的是推动电子的电场。',
        en: 'They do not: their drift speed is a fraction of a millimetre per second (e.g. 0.147 mm/s at 2 A in the 1 mm² wire). What spreads at almost the speed of light is the electric field that pushes the electrons.'
      }
    },
    {
      claim: { de: '„Die Lampe leuchtet erst, wenn die Elektronen vom Schalter bei ihr angekommen sind.“', zh: '“要等电子从开关走到灯那里，灯才会亮。”', en: '"The lamp only lights once the electrons have travelled from the switch to it."' },
      fix: {
        de: 'Die Elektronen im Lämpchen waren schon da. Das Feld setzt alle gleichzeitig in Bewegung – wie das Wasser im vollen Schlauch.',
        zh: '灯泡里的电子本来就在那里。电场同时推动电路中所有的电子——就像装满水的水管里的水。',
        en: 'The electrons in the lamp were already there. The field sets all electrons in the circuit moving at the same time – like the water in a full hose.'
      }
    },
    {
      claim: { de: '„Im dickeren Draht fließen die Elektronen schneller, weil mehr Platz ist.“', zh: '“导线越粗，电子流得越快，因为空间更大。”', en: '"In the thicker wire the electrons flow faster because there is more room."' },
      fix: {
        de: 'Umgekehrt: Bei gleichem Strom teilen sich im dickeren Draht mehr Elektronen die Arbeit, jedes braucht weniger Geschwindigkeit. Bei 5 A sind es im 2,5-mm²-Draht 0,147 mm/s, im 1-mm²-Draht wären es 0,368 mm/s.',
        zh: '恰好相反：电流相同时，粗导线中有更多电子分担，每个电子只需要更小的速度。5 A 时，2.5 mm² 导线中是 0.147 mm/s，1 mm² 导线中则会是 0.368 mm/s。',
        en: 'It is the other way round: for the same current, more electrons share the work in the thicker wire, so each needs less speed. At 5 A it is 0.147 mm/s in the 2.5 mm² wire; in the 1 mm² wire it would be 0.368 mm/s.'
      }
    },
    {
      claim: { de: '„Die technische Stromrichtung ist falsch, weil Elektronen in die andere Richtung laufen.“', zh: '“规定的电流方向是错的，因为电子往另一个方向走。”', en: '"The conventional current direction is wrong, because electrons go the other way."' },
      fix: {
        de: 'Sie ist eine Vereinbarung, kein Fehler. Plus → Minus beschreibt denselben Strom wie Minus → Plus der Elektronen.',
        zh: '这是一种约定，不是错误。正 → 负与电子的负 → 正描述的是同一个电流，只是箭头方向的规定不同。',
        en: 'It is an agreement, not a mistake. Plus → minus describes the same current as the electrons going minus → plus; only the direction of the arrow is defined differently.'
      }
    }
  ],
  life: {
    de: `**Leitungen im Haus:** Für größere Ströme nimmt man dickere Leitungen. Ein Grund: Der Strom verteilt sich auf mehr Elektronen im Querschnitt. Für Steckdosen sind 1,5 mm² und 2,5 mm² üblich – letzteres ist der dicke Draht aus deinem Experiment.

**Wie geht es weiter?** Im nächsten Experiment misst du die Spannung – den „Antrieb“, der die Elektronen durch den Draht schiebt.`,
    zh: `**家里的电线：** 电流越大，就用越粗的导线。一个原因：电流分摊到横截面上更多的电子。家里插座线路常用 1.5 mm² 和 2.5 mm²——后者就是你实验中的粗导线。

**接下来：** 下一个实验中，你要测量电压——推动电子在导线中移动的“驱动力”。`,
    en: `**Wiring at home:** for larger currents, thicker wires are used. One reason: the current is then shared by more electrons in the cross-section. In-house socket circuits commonly use 1.5 mm² and 2.5 mm² – the latter is the thick wire from your experiment.

**What next?** In the next experiment you measure the voltage – the 'push' that drives the electrons through the wire.`
  },
  quiz: [
    {
      q: { de: 'Derselbe Strom von 4 A fließt zuerst durch einen Draht mit 1 mm², dann durch einen Kupferdraht mit 2,5 mm². Wie schnell driften die Elektronen im dickeren Draht?', zh: '同样 4 A 的电流先流过 1 mm² 的导线，再流过 2.5 mm² 的铜导线。粗导线中电子的漂移速度是多少？', en: 'The same current of 4 A flows first through a 1 mm² wire, then through a copper wire with 2.5 mm². How fast do the electrons drift in the thicker wire?' },
      options: [
        { de: '0,118 mm/s', zh: '0.118 mm/s', en: '0.118 mm/s' },
        { de: '0,294 mm/s', zh: '0.294 mm/s', en: '0.294 mm/s' },
        { de: '0,735 mm/s', zh: '0.735 mm/s', en: '0.735 mm/s' },
        { de: '0,118 m/s', zh: '0.118 m/s', en: '0.118 m/s' }
      ],
      answer: 0,
      explain: { de: 'Im 1-mm²-Draht sind es bei 4 A 0,294 mm/s. Bei 2,5-fachem Querschnitt und gleichem Strom ist die Geschwindigkeit nur 1 / 2,5 davon: 0,294 / 2,5 ≈ 0,118 mm/s. 0,735 mm/s wäre die 2,5-fache Geschwindigkeit, also der falsche Zusammenhang.', zh: '1 mm² 导线中 4 A 时是 0.294 mm/s。横截面积为 2.5 倍、电流不变时，速度只有原来的 1 / 2.5：0.294 / 2.5 ≈ 0.118 mm/s。0.735 mm/s 是 2.5 倍的速度，关系弄反了。', en: 'In the 1 mm² wire it is 0.294 mm/s at 4 A. With 2.5 times the cross-section and the same current the speed is only 1 / 2.5 of that: 0.294 / 2.5 ≈ 0.118 mm/s. 0.735 mm/s would be 2.5 times the speed, which gets the relation backwards.' }
    },
    {
      q: { de: 'Ein Stromkreis mit Batterie ist geschlossen. Was gilt für die Richtungen im äußeren Stromkreis?', zh: '带电池的电路已闭合。关于外电路中的方向，哪一项正确？', en: 'A circuit with a battery is closed. What is true for the directions in the external circuit?' },
      options: [
        { de: 'Elektronen wandern vom Minus- zum Pluspol, die technische Stromrichtung zeigt von Plus nach Minus.', zh: '电子从负极向正极移动，规定的电流方向从正极指向负极。', en: 'Electrons travel from the negative to the positive terminal, the conventional current points from plus to minus.' },
        { de: 'Elektronen und technische Stromrichtung zeigen beide von Plus nach Minus.', zh: '电子和规定的电流方向都是从正极指向负极。', en: 'Electrons and conventional current both point from plus to minus.' },
        { de: 'Elektronen wandern vom Plus- zum Minuspol, die technische Stromrichtung zeigt von Minus nach Plus.', zh: '电子从正极向负极移动，规定的电流方向从负极指向正极。', en: 'Electrons travel from the positive to the negative terminal, the conventional current points from minus to plus.' }
      ],
      answer: 0,
      explain: { de: 'Elektronen sind negativ und werden vom Pluspol angezogen. Die Vereinbarung für die Stromrichtung (Plus → Minus) wurde festgelegt, bevor man das wusste.', zh: '电子带负电，被正极吸引。电流方向的约定（正 → 负）是在人们知道这一点之前定下的。', en: 'Electrons are negative and are attracted by the positive terminal. The agreement for the current direction (plus → minus) was made before this was known.' }
    },
    {
      q: { de: 'Ein Elektron driftet mit 0,5 mm/s gleichmäßig durch einen Draht. Wie lange braucht es für 1 m?', zh: '一个电子以 0.5 mm/s 的速度匀速漂移通过导线。走 1 m 需要多长时间？', en: 'An electron drifts steadily through a wire at 0.5 mm/s. How long does it need for 1 m?' },
      options: [
        { de: 'etwa 33 Minuten', zh: '约 33 分钟', en: 'about 33 minutes' },
        { de: 'etwa 2 Sekunden', zh: '约 2 秒', en: 'about 2 seconds' },
        { de: 'etwa 0,5 Sekunden', zh: '约 0.5 秒', en: 'about 0.5 seconds' },
        { de: 'etwa 8 Minuten', zh: '约 8 分钟', en: 'about 8 minutes' }
      ],
      answer: 0,
      explain: { de: '1 m = 1000 mm. Zeit = Weg / Geschwindigkeit = 1000 mm / 0,5 mm/s = 2000 s ≈ 33 min. Wer Meter und Millimeter nicht umrechnet, kommt auf 2 s.', zh: '1 m = 1000 mm。时间 = 路程 / 速度 = 1000 mm / 0.5 mm/s = 2000 s ≈ 33 min。不换算米和毫米，就会得到 2 s。', en: '1 m = 1000 mm. Time = distance / speed = 1000 mm / 0.5 mm/s = 2000 s ≈ 33 min. Without converting metres and millimetres you get 2 s.' }
    }
  ],
  ledger: [
    { v: 0.147, calc: () => 2 / (8.5e28 * 1.6e-19 * 1e-6) * 1000, note: 'drift speed mm/s, 1 mm², 2 A' },
    { v: 0.257, calc: () => 3.5 / (8.5e28 * 1.6e-19 * 1e-6) * 1000, note: '1 mm², 3.5 A' },
    { v: 0.294, calc: () => 4 / (8.5e28 * 1.6e-19 * 1e-6) * 1000, note: '1 mm², 4 A' },
    { v: 0.132, calc: () => 4.5 / (8.5e28 * 1.6e-19 * 2.5e-6) * 1000, note: '2.5 mm², 4.5 A' },
    { v: 0.147, calc: () => 5 / (8.5e28 * 1.6e-19 * 2.5e-6) * 1000, note: '2.5 mm², 5 A' },
    { v: 64.8, calc: () => 1000 / (3.5 / (8.5e28 * 1.6e-19 * 1e-6) * 1000) / 60, note: 'min for 1 m, 1 mm², 3.5 A' },
    { v: 56.7, calc: () => 1000 / (4 / (8.5e28 * 1.6e-19 * 1e-6) * 1000) / 60, note: 'min for 1 m, 1 mm², 4 A' },
    { v: 125.9, calc: () => 1000 / (4.5 / (8.5e28 * 1.6e-19 * 2.5e-6) * 1000) / 60, note: 'min for 1 m, 2.5 mm², 4.5 A' },
    { v: 113.3, calc: () => 1000 / (5 / (8.5e28 * 1.6e-19 * 2.5e-6) * 1000) / 60, note: 'min for 1 m, 2.5 mm², 5 A' },
    { v: 13600, calc: () => 8.5e28 * 1.6e-19 * 1e-6, note: 'n e A for 1 mm²' },
    { v: 0.000147, calc: () => 2 / 13600, approx: true, note: 'v in m/s' },
    { v: 6800, calc: () => 1000 / 0.147, approx: true, note: 's for 1 m at 0.147 mm/s' },
    { v: 113, calc: () => 1000 / 0.147 / 60, approx: true, note: 'min for 1 m' },
    { v: 0.147, calc: () => 0.368 / 2.5, approx: true, note: 'example: 0.368 / 2.5' },
    { v: 0.368, calc: () => 5 / (8.5e28 * 1.6e-19 * 1e-6) * 1000, note: '1 mm², 5 A' },
    { v: 0.118, calc: () => 4 / (8.5e28 * 1.6e-19 * 2.5e-6) * 1000, approx: true, note: 'quiz 1: 2.5 mm², 4 A' },
    { v: 0.735, calc: () => 0.294 * 2.5, approx: true, note: 'quiz 1 wrong option' },
    { v: 2000, calc: () => 1000 / 0.5, note: 'quiz 3: s' },
    { v: 33, calc: () => 1000 / 0.5 / 60, approx: true, note: 'quiz 3: min' }
  ]
});
