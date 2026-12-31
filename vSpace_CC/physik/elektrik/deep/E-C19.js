/* E-C19 · Wissen: Drei Heizdrähte, eine Sicherung */
Lab.deep({
  id: 'E-C19',
  lead: {
    de: 'Am stärksten heizt der kleinste Gesamtwiderstand, den die Sicherung noch erlaubt.',
    zh: '在保险丝允许的范围内，总电阻最小时发热最强。',
    en: 'The smallest total resistance that the fuse still permits heats most.'
  },
  seen: {
    de: 'Drei Drähte mit je 12 Ω an 12 V, Sicherung 2,5 A.\n\n<table><tr><th>Schaltung</th><th>Widerstand</th><th>Strom</th><th>Leistung</th></tr><tr><td>drei in Reihe</td><td>36 Ω</td><td>0,33 A</td><td>4 W</td></tr><tr><td>einer in Reihe mit zwei parallelen</td><td>18 Ω</td><td>0,67 A</td><td>8 W</td></tr><tr><td>nur einer</td><td>12 Ω</td><td>1 A</td><td>12 W</td></tr><tr><td>zwei in Reihe, dritter parallel dazu</td><td>8 Ω</td><td>1,5 A</td><td>18 W</td></tr><tr><td><strong>zwei parallel</strong></td><td>6 Ω</td><td>2 A</td><td><strong>24 W</strong></td></tr><tr><td>drei parallel</td><td>4 Ω</td><td>3 A</td><td>zu viel Strom</td></tr></table>',
    zh: '三根电热丝各 12 Ω，接 12 V，保险丝 2.5 A。\n\n<table><tr><th>接法</th><th>电阻</th><th>电流</th><th>功率</th></tr><tr><td>三个串联</td><td>36 Ω</td><td>0.33 A</td><td>4 W</td></tr><tr><td>一个与两个并联的再串联</td><td>18 Ω</td><td>0.67 A</td><td>8 W</td></tr><tr><td>只接一个</td><td>12 Ω</td><td>1 A</td><td>12 W</td></tr><tr><td>两个串联，第三个与它们并联</td><td>8 Ω</td><td>1.5 A</td><td>18 W</td></tr><tr><td><strong>两个并联</strong></td><td>6 Ω</td><td>2 A</td><td><strong>24 W</strong></td></tr><tr><td>三个并联</td><td>4 Ω</td><td>3 A</td><td>电流过大</td></tr></table>',
    en: 'Three coils of 12 Ω each at 12 V, fuse 2.5 A.\n\n<table><tr><th>circuit</th><th>resistance</th><th>current</th><th>power</th></tr><tr><td>three in series</td><td>36 Ω</td><td>0.33 A</td><td>4 W</td></tr><tr><td>one in series with two in parallel</td><td>18 Ω</td><td>0.67 A</td><td>8 W</td></tr><tr><td>only one</td><td>12 Ω</td><td>1 A</td><td>12 W</td></tr><tr><td>two in series, third in parallel</td><td>8 Ω</td><td>1.5 A</td><td>18 W</td></tr><tr><td><strong>two in parallel</strong></td><td>6 Ω</td><td>2 A</td><td><strong>24 W</strong></td></tr><tr><td>three in parallel</td><td>4 Ω</td><td>3 A</td><td>too much current</td></tr></table>'
  },
  why: {
    de: '**Woher kommt die Wärme?** Im Draht stoßen die bewegten Elektronen ständig mit den Atomen zusammen. Dabei geben sie Energie ab, und der Draht wird warm. Wie viel Energie das pro Sekunde ist, sagt die Leistung: Spannung mal Strom.\n\n**Warum heizt parallel stärker?** Jeder parallele Draht hängt direkt an den vollen 12 V. In jedem fließt 1 A, jeder liefert 12 W. Ein zweiter Draht nimmt dem ersten nichts weg, das Netzgerät liefert einfach mehr Strom. In Reihe dagegen müssen sich die Drähte die Spannung teilen. Jeder bekommt nur 4 V, und weil alle drei Drähte den Strom bremsen, fließt auch nur ein Drittel des Stroms. Ein Drittel mal ein Drittel ist ein Neuntel: Aus 12 W werden 1,33 W pro Draht.\n\n**Wird Wärme nicht durch großen Widerstand erzeugt?** Das kommt darauf an, was **fest** ist. Fließt durch mehrere Drähte **derselbe Strom**, wie in der Reihe, dann wird der mit dem größeren Widerstand heißer. Liegt an allen **dieselbe Spannung**, wie parallel, dann gewinnt der mit dem kleineren Widerstand. Frage dich deshalb immer zuerst: Was ist hier gleich, der Strom oder die Spannung?\n\n**Warum braucht man eine Grenze?** Ohne Grenze wäre die beste Lösung ein Kurzschluss. Widerstand fast null, Strom riesig. In Wirklichkeit hält kein Netzgerät und keine Batterie das aus: Die Spannung bricht ein, und Kabel können schmelzen. Die Sicherung ist absichtlich die schwächste Stelle. In ihr liegt ein dünner Draht, der als erster durchschmilzt und den Kreis öffnet.\n\n**Wie findet man alle Schaltungen?** Gehe der Reihe nach vor. **Ein** Draht: eine Möglichkeit. **Zwei** Drähte: in Reihe oder parallel. **Drei** Drähte: alle in Reihe, alle parallel, einer in Reihe mit zwei parallelen, zwei in Reihe und einer parallel dazu. Weil die Drähte gleich sind, ergibt das zusammen sieben Schaltungen. In der Tabelle stehen sechs davon. Die siebte, zwei in Reihe, hat 24 Ω und liefert 6 W.\n\n**Warum ist die Lösung mit zwei Drähten überraschend?** Viele glauben, eine gute Lösung müsse alles Material nutzen. Aber die Leistung hängt nur vom Gesamtwiderstand ab. Der kleinste erlaubte Wert ist 12 V : 2,5 A = 4,8 Ω. Genau diesen Wert kann man mit den drei Drähten nicht bauen. Der nächstgrößere ist 6 Ω, und dafür reichen zwei. Wer nur die Schaltungen mit drei Drähten prüft, bleibt bei 18 W stehen.\n\n**Gibt es noch eine zweite Grenze?** Oft ja. Jeder Draht verträgt nur eine bestimmte Leistung, sonst glüht er oder brennt durch. Zwei parallele Drähte geben je 12 W ab. Wäre für jeden Draht höchstens 10 W erlaubt, fiele diese Schaltung weg. Auch „nur einer“ und „zwei in Reihe, dritter parallel“ scheiden dann aus, denn dort hat ein Draht ebenfalls 12 W. Übrig bliebe als beste Schaltung die gemischte mit 8 W. Lies also alle Bedingungen, bevor du rechnest.\n\n**Wie prüft man die Rechnung im Versuch?** Miss Spannung und Strom gleichzeitig: Das Voltmeter liegt parallel zur ganzen Schaltung, das Amperemeter in Reihe davor. Vergleiche dann, wie schnell sich dieselbe kleine Wassermenge erwärmt. Bei doppelter Leistung steigt die Temperatur am Anfang doppelt so schnell.\n\n**Wo ist das Modell zu einfach?** Metall leitet heiß schlechter als kalt. Beim Einschalten fließt deshalb etwas mehr Strom als später. Hersteller nehmen für Heizdrähte besondere Legierungen wie Konstantan oder Chromnickel, bei denen das nur wenig ausmacht. Außerdem hat jedes echte Netzgerät und jede Batterie selbst einen kleinen Innenwiderstand.',
    zh: '**热从哪里来？** 在电热丝里，运动的电子不断与原子碰撞，把能量交给它们，电热丝就变热。每秒有多少能量，由功率表示：电压乘电流。\n\n**为什么并联发热更强？** 每根并联的电热丝都直接接在 12 V 上，每根流过 1 A，给出 12 W。第二根不会抢走第一根的什么，只是电源供给更多的电流。串联时，三根要分享电压，每根只有 4 V；而且三根一起阻碍电流，电流也只有三分之一。三分之一乘三分之一是九分之一：每根从 12 W 变成 1.33 W。\n\n**热不是由大电阻产生的吗？** 这要看什么是**固定**的。如果几根电热丝流过**相同的电流**，比如串联，电阻大的更热。如果它们两端是**相同的电压**，比如并联，电阻小的更热。所以总是先问自己：这里相同的是电流还是电压？\n\n**为什么需要一个限制？** 没有限制，最好的方案就是短路：电阻几乎为零，电流极大。实际上没有电源或电池能承受：电压会下降，导线可能熔化。保险丝是故意做成的最薄弱环节。里面有一根细丝，它最先熔断，把电路断开。\n\n**怎样找全所有接法？** 按顺序来。用**一根**：一种。用**两根**：串联或并联。用**三根**：全部串联、全部并联、一个与两个并联的再串联、两个串联后第三个并联。因为电热丝都相同，所以一共七种。表里列出六种。第七种是两个串联，24 Ω，功率 6 W。\n\n**为什么只用两根的答案让人意外？** 很多人以为好的方案一定要用上所有材料。但功率只取决于总电阻。允许的最小值是 12 V ÷ 2.5 A = 4.8 Ω。用这三根电热丝做不出正好 4.8 Ω。下一个更大的是 6 Ω，两根就够了。只检查用三根的接法，就会停在 18 W。\n\n**还有第二个限制吗？** 常常有。每根电热丝只能承受一定的功率，否则会发红或烧断。两根并联时，每根 12 W。如果每根最多允许 10 W，这种接法就不行了。“只接一个”和“两个串联、第三个并联”也要排除，因为其中也有一根是 12 W。剩下最好的是 8 W 的混合接法。所以计算之前，要读完所有条件。\n\n**怎样用实验检验计算？** 同时测电压和电流：电压表与整个电路并联，电流表串联在前面。然后比较同样少量的水升温有多快。功率加倍时，开始阶段温度上升也快一倍。\n\n**模型在哪里太简单？** 金属热的时候比冷的时候导电差。所以刚接通时电流比后来稍大。厂家用康铜、镍铬等特殊合金做电热丝，这种变化就很小。另外，每个真实的电源和电池自身也有一点内阻。',
    en: '**Where does the heat come from?** In the wire the moving electrons keep colliding with the atoms. They hand over energy, and the wire gets warm. How much energy this is per second is told by the power: voltage times current.\n\n**Why does parallel heat more?** Each parallel coil is connected directly to the full 12 V. 1 A flows in each, each gives 12 W. A second coil takes nothing away from the first, the supply simply delivers more current. In series, however, the coils have to share the voltage. Each gets only 4 V, and because all three coils hold back the current, only a third of the current flows. A third times a third is a ninth: 12 W become 1.33 W per coil.\n\n**Is heat not produced by a large resistance?** That depends on what is **fixed**. If **the same current** flows through several coils, as in series, the one with the greater resistance gets hotter. If **the same voltage** is across all of them, as in parallel, the one with the smaller resistance wins. So always ask yourself first: what is the same here, the current or the voltage?\n\n**Why do you need a limit?** Without a limit the best solution would be a short circuit. Resistance almost zero, current enormous. In reality no power supply and no battery can stand that: the voltage collapses, and cables can melt. The fuse is the weakest point on purpose. It contains a thin wire that melts first and opens the circuit.\n\n**How do you find all circuits?** Go step by step. **One** coil: one possibility. **Two** coils: in series or in parallel. **Three** coils: all in series, all in parallel, one in series with two in parallel, two in series and one in parallel with them. Because the coils are equal, this makes seven circuits altogether. Six of them are in the table. The seventh, two in series, has 24 Ω and gives 6 W.\n\n**Why is the solution with two coils surprising?** Many believe that a good solution must use all the material. But the power depends only on the total resistance. The smallest permitted value is 12 V : 2.5 A = 4.8 Ω. Exactly this value cannot be built with the three coils. The next larger one is 6 Ω, and two are enough for that. If you only check the circuits with three coils, you stop at 18 W.\n\n**Is there a second limit?** Often there is. Each coil withstands only a certain power, otherwise it glows or burns out. Two parallel coils give off 12 W each. If at most 10 W were allowed per coil, this circuit would drop out. “Only one” and “two in series, third in parallel” are then ruled out as well, because there too one coil has 12 W. What remains as the best circuit is the mixed one with 8 W. So read all conditions before you calculate.\n\n**How do you check the calculation in an experiment?** Measure voltage and current at the same time: the voltmeter is in parallel with the whole circuit, the ammeter in series before it. Then compare how fast the same small amount of water warms up. At twice the power the temperature rises twice as fast at the beginning.\n\n**Where is the model too simple?** Metal conducts worse when hot than when cold. So on switching on a little more current flows than later. Manufacturers use special alloys such as constantan or nickel-chromium for heating wires, in which this makes little difference. Besides, every real power supply and every battery has a small internal resistance of its own.'
  },
  formula: {
    intro: { de: 'Heizleistung bei fester Spannung:', zh: '电压固定时的发热功率：', en: 'Heating power at a fixed voltage:' },
    eq: 'P = U · I = U² / R',
    read: {
      de: 'Die Leistung ist das Quadrat der Spannung geteilt durch den Gesamtwiderstand.',
      zh: '功率等于电压的平方除以总电阻。',
      en: 'The power is the square of the voltage divided by the total resistance.'
    },
    symbols: [
      ['P', { de: 'Leistung in Watt', zh: '功率，单位瓦', en: 'power in watts' }],
      ['U', { de: 'Spannung in Volt', zh: '电压，单位伏', en: 'voltage in volts' }],
      ['I', { de: 'Strom in Ampere', zh: '电流，单位安', en: 'current in amperes' }],
      ['R', { de: 'Gesamtwiderstand in Ohm', zh: '总电阻，单位欧', en: 'total resistance in ohms' }]
    ],
    example: {
      de: 'Zwei parallel: R = 12 : 2 = 6 Ω. P = 12² : 6 = 24 W. Strom: 12 : 6 = 2 A, also unter 2,5 A.',
      zh: '两个并联：R = 12 ÷ 2 = 6 Ω。P = 12² ÷ 6 = 24 W。电流：12 ÷ 6 = 2 A，小于 2.5 A。',
      en: 'Two in parallel: R = 12 : 2 = 6 Ω. P = 12² : 6 = 24 W. Current: 12 : 6 = 2 A, so below 2.5 A.'
    },
    deeper: {
      de: 'Schwerer wird es mit **verschiedenen** Drähten. Du hast 10 Ω, 20 Ω und 30 Ω, dazu 12 V und höchstens 1 A. Erlaubt ist also jeder Gesamtwiderstand ab 12 Ω. Parallel ergeben 20 Ω und 30 Ω genau 20 · 30 : 50 = 12 Ω. Das trifft die Grenze ohne Verlust: 1 A und 12 W. Besser geht es nicht, denn mehr als 12 V mal 1 A kann nicht herauskommen. Der 10-Ω-Draht bleibt liegen.',
      zh: '换成**不同的**电热丝就更难了。你有 10 Ω、20 Ω 和 30 Ω，电压 12 V，电流最多 1 A。所以总电阻不小于 12 Ω 都允许。20 Ω 与 30 Ω 并联正好是 20 × 30 ÷ 50 = 12 Ω，恰好达到极限：1 A，12 W。不可能更好了，因为最多只能有 12 V 乘 1 A。10 Ω 的那根不用。',
      en: 'It gets harder with **different** coils. You have 10 Ω, 20 Ω and 30 Ω, along with 12 V and at most 1 A. So every total resistance from 12 Ω upwards is permitted. In parallel 20 Ω and 30 Ω give exactly 20 · 30 : 50 = 12 Ω. That meets the limit without any loss: 1 A and 12 W. It cannot get better, because no more than 12 V times 1 A can come out. The 10 Ω coil stays unused.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Drähte heizen immer mehr.“', zh: '“电热丝越多，发热越强。”', en: '“More coils always heat more.”' },
      fix: {
        de: 'Nur parallel. In Reihe sinkt die Gesamtleistung mit jedem Draht.',
        zh: '只有并联时如此。串联时，每加一根，总功率就减小。',
        en: 'Only in parallel. In series the total power falls with every coil.'
      }
    },
    {
      claim: { de: '„Großer Widerstand heißt viel Wärme.“', zh: '“电阻大，发热就多。”', en: '“A large resistance means a lot of heat.”' },
      fix: {
        de: 'Das gilt nur bei gleichem Strom. Bei gleicher Spannung ist es umgekehrt.',
        zh: '只有电流相同时才对。电压相同时正好相反。',
        en: 'That is true only for the same current. At the same voltage it is the other way round.'
      }
    },
    {
      claim: { de: '„Halbe Spannung, halbe Leistung.“', zh: '“电压减半，功率减半。”', en: '“Half the voltage, half the power.”' },
      fix: {
        de: 'Auch der Strom halbiert sich, bei festem Widerstand bleibt ein Viertel.',
        zh: '电流也减半，电阻不变时只剩四分之一。',
        en: 'The current halves too, with a fixed resistance a quarter remains.'
      }
    }
  ],
  life: {
    de: '**Alte Herdplatten:** In vielen gusseisernen Kochplatten liegen drei Heizdrähte. Der Drehschalter verbindet sie mal in Reihe, mal einzeln, mal parallel. So entstehen sechs Heizstufen ohne jede Elektronik.\n\n**Heckscheibe im Auto:** Die feinen Linien sind viele parallele Heizdrähte. Reißt einer, bleibt nur sein Streifen beschlagen, die anderen heizen weiter.\n\n**Mehrfachsteckdose:** Alle Geräte liegen parallel. Jedes weitere erhöht den Strom in der gemeinsamen Leitung. Darum darf man nicht mehrere Heizgeräte an eine Leiste hängen.\n\n**Zum Nachdenken:** Du hast vier gleiche 12-Ω-Drähte, 12 V und höchstens 3,5 A. Welche Schaltung ist die beste? Prüfe auch, ob alle vier zusammen etwas bringen.',
    zh: '**老式电炉：** 许多铸铁炉盘里有三根电热丝。旋钮开关把它们时而串联，时而单独，时而并联，这样不用任何电子元件就有六档火力。\n\n**汽车后窗：** 细细的线是许多并联的电热丝。断了一根，只有那一条还有雾，其他的继续加热。\n\n**插线板：** 所有电器都是并联的。每多接一个，公共导线里的电流就更大。所以不能把几个取暖器接在同一个插线板上。\n\n**想一想：** 你有四根相同的 12 Ω 电热丝，12 V，最多 3.5 A。哪种接法最好？也检查一下四根都用上是否有好处。',
    en: '**Old hotplates:** many cast-iron hotplates contain three heating coils. The rotary switch connects them sometimes in series, sometimes singly, sometimes in parallel. This gives six heat settings without any electronics.\n\n**Rear window of a car:** the fine lines are many parallel heating wires. If one breaks, only its strip stays misted, the others go on heating.\n\n**Extension lead:** all devices are in parallel. Every further one increases the current in the common cable. That is why you must not connect several heaters to one extension lead.\n\n**To think about:** you have four equal 12 Ω coils, 12 V and at most 3.5 A. Which circuit is best? Also check whether using all four together is of any use.'
  },
  quiz: [
    {
      q: {
        de: 'Vier gleiche Drähte mit je 12 Ω liegen parallel an 12 V. Wie groß ist die Gesamtleistung?',
        zh: '四根 12 Ω 的电热丝并联接在 12 V 上。总功率是多少？',
        en: 'Four equal coils of 12 Ω each are in parallel at 12 V. How great is the total power?'
      },
      options: [{ de: '3 W', zh: '3 W', en: '3 W' }, { de: '48 W', zh: '48 W', en: '48 W' }, { de: '12 W', zh: '12 W', en: '12 W' }],
      answer: 1,
      explain: { de: 'Jeder liefert 12 W, viermal also 48 W.', zh: '每根 12 W，四根共 48 W。', en: 'Each gives 12 W, so four give 48 W.' }
    },
    {
      q: {
        de: 'Ein Draht mit 10 Ω und einer mit 20 Ω liegen **in Reihe**. Welcher gibt mehr Wärme ab?',
        zh: '一根 10 Ω 和一根 20 Ω 的电热丝**串联**。哪根放热更多？',
        en: 'A coil of 10 Ω and one of 20 Ω are **in series**. Which gives off more heat?'
      },
      options: [
        { de: 'der mit 20 Ω', zh: '20 Ω 的', en: 'the one with 20 Ω' },
        { de: 'der mit 10 Ω', zh: '10 Ω 的', en: 'the one with 10 Ω' },
        { de: 'beide gleich viel', zh: '一样多', en: 'both the same' }
      ],
      answer: 0,
      explain: {
        de: 'Der Strom ist gleich, der größere Widerstand bekommt mehr Spannung.',
        zh: '电流相同，电阻大的分到更多电压。',
        en: 'The current is the same, the greater resistance gets more voltage.'
      }
    },
    {
      q: {
        de: 'Ein Heizer mit festem Widerstand gibt an 230 V genau 1000 W ab. Du nimmst ihn in ein Land mit 115 V mit. Wie viel gibt er dort ab?',
        zh: '一个电阻固定的取暖器在 230 V 下功率为 1000 W。你把它带到电压 115 V 的国家，功率是多少？',
        en: 'A heater with fixed resistance gives off exactly 1000 W at 230 V. You take it to a country with 115 V. How much does it give off there?'
      },
      options: [{ de: '1000 W', zh: '1000 W', en: '1000 W' }, { de: '500 W', zh: '500 W', en: '500 W' }, { de: '250 W', zh: '250 W', en: '250 W' }],
      answer: 2,
      explain: { de: 'Halbe Spannung und halber Strom ergeben ein Viertel.', zh: '电压减半，电流也减半，结果是四分之一。', en: 'Half the voltage and half the current give a quarter.' }
    }
  ],
  ledger: [
    { v: 0.33, calc: () => 12 / 36, note: 'A' },
    { v: 4, calc: () => 144 / 36, note: 'W' },
    { v: 0.67, calc: () => 12 / 18, note: 'A' },
    { v: 8, calc: () => 144 / 18, note: 'W' },
    { v: 18, calc: () => 144 / 8, note: 'W' },
    { v: 1.5, calc: () => 12 / 8, note: 'A' },
    { v: 24, calc: () => 144 / 6, note: 'W' },
    { v: 3, calc: () => 12 / 4, note: 'A' },
    { v: 1.33, calc: () => 4 / 3, note: 'W' },
    { v: 4.8, calc: () => 12 / 2.5, note: 'ohm' },
    { v: 6, calc: () => 144 / 24, note: 'W' },
    { v: 12, calc: () => 20 * 30 / 50, note: 'ohm' },
    { v: 50, calc: () => 20 + 30, note: 'ohm' },
    { v: 48, calc: () => 4 * 144 / 12, note: 'W' },
    { v: 250, calc: () => 1000 * 115 * 115 / 230 / 230, note: 'W' }
  ]
});
