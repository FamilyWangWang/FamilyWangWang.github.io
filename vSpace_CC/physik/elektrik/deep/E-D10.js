/* E-D10 · Wissen: Spule und Kondensator im Wechselstromkreis / 交流电路中的线圈与电容器 / Coil and capacitor in AC circuits */
Lab.deep({
  id: 'E-D10',
  lead: {
    de: 'Bei [[wechselstrom]] begrenzen auch Spule und Kondensator den Strom, obwohl sie keinen ohmschen Widerstand haben. Ihr Widerstand, der [[blindwiderstand]] X, hängt von der Frequenz ab: bei der Spule steigt er mit f, beim Kondensator sinkt er. Außerdem verschieben beide den Strom gegenüber der Spannung um 90°.',
    zh: '在[[wechselstrom]]电路中，线圈和电容器没有欧姆电阻，却同样会限制电流。它们的阻碍作用，即[[blindwiderstand]] X，与频率有关：线圈的 X 随 f 增大，电容器的 X 随 f 减小。此外，两者都使电流相对于电压移动 90°。',
    en: 'In [[wechselstrom]] circuits a coil and a capacitor also limit the current, although they have no ohmic resistance. Their opposition, the [[blindwiderstand|reactance]] X, depends on the frequency: for the coil it grows with f, for the capacitor it falls. Both also shift the current by 90° against the voltage.'
  },
  seen: {
    de: `Der Generator lieferte immer U_eff = 10 V; du hast nur die Frequenz verändert (25, 50, 100, 200 Hz) und das Bauteil gewechselt.

**Widerstand:** R = 100 Ω, also I_eff = 10 V / 100 Ω = 100 mA – bei jeder Frequenz. Strom- und Spannungskurve verlaufen gleichzeitig durch null und gleichzeitig durchs Maximum: Sie sind in Phase.

**Spule** (L = 0,318 H, Drahtwiderstand vernachlässigbar): Der Strom sank mit steigender Frequenz.

**Kondensator** (C = 31,8 μF): Der Strom stieg mit steigender Frequenz.

<table><tr><th>f</th><th>Spule: X_L</th><th>I_eff</th><th>Kondensator: X_C</th><th>I_eff</th></tr><tr><td>25 Hz</td><td>50 Ω</td><td>200 mA</td><td>200 Ω</td><td>50 mA</td></tr><tr><td>50 Hz</td><td>100 Ω</td><td>100 mA</td><td>100 Ω</td><td>100 mA</td></tr><tr><td>200 Hz</td><td>400 Ω</td><td>25 mA</td><td>25 Ω</td><td>400 mA</td></tr></table>

Bei 50 Hz sind beide Bauteile gleich „stark“ (100 Ω) – genau wie der Widerstand. Bei 25 Hz ist es umgekehrt: Die Spule lässt 4-mal so viel durch wie der Kondensator, bei 200 Hz der Kondensator 16-mal so viel wie die Spule.

Auf dem Oszilloskop siehst du zwei Kurven, u(t) gelb und i(t) blau. Beim Kondensator erreicht der Strom sein Maximum eine Viertelperiode **vor** der Spannung, bei der Spule eine Viertelperiode **danach**. Bei 50 Hz dauert eine Periode 20 ms, eine Viertelperiode also 5 ms; bei 25 Hz dauert die ganze Periode 40 ms, bei 200 Hz nur 5 ms.`,
    zh: `信号发生器始终输出 U_eff = 10 V；你只改变了频率（25、50、100、200 Hz）并更换了元件。

**电阻：** R = 100 Ω，所以 I_eff = 10 V / 100 Ω = 100 mA——在任何频率下都一样。电流曲线和电压曲线同时过零、同时达到最大值：它们同相。

**线圈**（L = 0.318 H，导线电阻可忽略）：频率升高，电流减小。

**电容器**（C = 31.8 μF）：频率升高，电流增大。

<table><tr><th>f</th><th>线圈：X_L</th><th>I_eff</th><th>电容器：X_C</th><th>I_eff</th></tr><tr><td>25 Hz</td><td>50 Ω</td><td>200 mA</td><td>200 Ω</td><td>50 mA</td></tr><tr><td>50 Hz</td><td>100 Ω</td><td>100 mA</td><td>100 Ω</td><td>100 mA</td></tr><tr><td>200 Hz</td><td>400 Ω</td><td>25 mA</td><td>25 Ω</td><td>400 mA</td></tr></table>

50 Hz 时两个元件一样“强”（100 Ω）——和那个电阻一样。25 Hz 时情形相反：线圈通过的电流是电容器的 4 倍；200 Hz 时电容器通过的电流是线圈的 16 倍。

示波器上有两条曲线：u(t) 为黄色，i(t) 为蓝色。接电容器时，电流比电压提前四分之一周期达到最大值；接线圈时，则晚四分之一周期。50 Hz 时一个周期是 20 ms，四分之一周期就是 5 ms；25 Hz 时整个周期长 40 ms，200 Hz 时整个周期只有 5 ms。`,
    en: `The generator always supplied U_eff = 10 V; you only changed the frequency (25, 50, 100, 200 Hz) and swapped the component.

**Resistor:** R = 100 Ω, so I_eff = 10 V / 100 Ω = 100 mA – at every frequency. The current and voltage curves cross zero together and reach their maxima together: they are in phase.

**Coil** (L = 0.318 H, wire resistance negligible): the current fell as the frequency rose.

**Capacitor** (C = 31.8 μF): the current rose as the frequency rose.

<table><tr><th>f</th><th>Coil: X_L</th><th>I_eff</th><th>Capacitor: X_C</th><th>I_eff</th></tr><tr><td>25 Hz</td><td>50 Ω</td><td>200 mA</td><td>200 Ω</td><td>50 mA</td></tr><tr><td>50 Hz</td><td>100 Ω</td><td>100 mA</td><td>100 Ω</td><td>100 mA</td></tr><tr><td>200 Hz</td><td>400 Ω</td><td>25 mA</td><td>25 Ω</td><td>400 mA</td></tr></table>

At 50 Hz both components are equally "strong" (100 Ω) – just like the resistor. At 25 Hz it is the other way round: the coil passes 4 times as much current as the capacitor; at 200 Hz the capacitor passes 16 times as much as the coil.

On the oscilloscope you see two curves, u(t) yellow and i(t) blue. With the capacitor the current reaches its maximum a quarter period **before** the voltage, with the coil a quarter period **after** it. At 50 Hz one period lasts 20 ms, so a quarter period is 5 ms; at 25 Hz the whole period lasts 40 ms, at 200 Hz only 5 ms.`
  },
  why: {
    de: `**Spule.** Ändert sich der Strom, ändert sich das Magnetfeld in der Spule, und nach dem Induktionsgesetz entsteht eine Gegenspannung (Selbstinduktion, [[selbstinduktion]]). Sie wirkt jeder Stromänderung entgegen. Je höher die Frequenz, desto schneller ändert sich der Strom und desto größer wird diese Gegenspannung – bei gleicher Generatorspannung bleibt dann nur ein kleiner Strom. Bei Gleichstrom ändert sich nichts mehr: Dann bremst nur der Drahtwiderstand.

Die Spannung an der idealen Spule ist dort am größten, wo sich der Strom am schnellsten ändert – das ist beim Nulldurchgang des Stroms. Hat der Strom sein Maximum, ändert er sich gerade nicht, und die Spannung ist null. Der Strom hinkt der Spannung also um eine Viertelperiode (90°) hinterher.

**Kondensator.** Ein Kondensator wird bei jeder Halbperiode umgeladen. Bei hoher Frequenz geschieht das sehr oft; in jeder Sekunde fließt mehr Ladung hin und her, also ist der Strom größer. Die Ladung auf den Platten ist proportional zur Spannung, der Strom ist die Änderung der Ladung. Er ist am größten, wenn sich die Spannung am schnellsten ändert (Nulldurchgang), und null, wenn die Spannung ihr Maximum erreicht hat und der Kondensator voll geladen ist. Der Strom eilt der Spannung um 90° voraus. Bei Gleichstrom fließt nach dem Aufladen kein Strom mehr.

**Warum „Blind“widerstand?** Spule und Kondensator speichern Energie und geben sie wieder ab: Die Spule im Magnetfeld, der Kondensator im elektrischen Feld. Im Mittel über eine Periode nehmen ideale Bauteile also keine Leistung auf, es wird keine Wärme erzeugt. Beim Widerstand dagegen wird dauernd elektrische Energie in Wärme umgewandelt.

Das gilt für ideale Bauteile. Eine echte Spule hat zusätzlich einen Drahtwiderstand; dann ist die Verschiebung kleiner als 90°.`,
    zh: `**线圈。** 电流变化时，线圈中的磁场随之变化，根据电磁感应定律会产生反向电压（自感，[[selbstinduktion]]）。它阻碍电流的任何变化。频率越高，电流变化得越快，这个反向电压就越大——发生器电压不变时，剩下的电流就很小。直流时电流不再变化：只有导线电阻起阻碍作用。

理想线圈上的电压在电流变化最快的地方最大——即电流过零的时刻。电流达到最大值时，它此刻没有变化，电压为零。所以电流比电压滞后四分之一周期（90°）。

**电容器。** 电容器在每个半周期都要反向充电。频率高时这发生得很频繁；每秒来回流动的电荷更多，电流也就更大。极板上的电荷与电压成正比，电流就是电荷的变化。电压变化最快（过零）时电流最大；电压达到最大值、电容器充满电时，电流为零。电流比电压超前 90°。直流时，充满电后不再有电流。

**为什么叫“无功”电阻？** 线圈和电容器储存能量，之后又释放出来：线圈储存在磁场中，电容器储存在电场中。所以理想元件在一个周期内平均不吸收功率，不产生热。而电阻则不断把电能转变成热。

以上适用于理想元件。真实的线圈还有导线电阻；这时相位移小于 90°。`,
    en: `**Coil.** When the current changes, the magnetic field in the coil changes, and by the law of induction a counter-voltage arises (self-induction, [[selbstinduktion]]). It opposes every change of current. The higher the frequency, the faster the current changes and the larger this counter-voltage – with the same generator voltage only a small current is left. With direct current nothing changes any more: then only the wire resistance holds the current back.

The voltage across an ideal coil is largest where the current changes fastest – at the zero crossing of the current. When the current is at its maximum it is not changing at that moment and the voltage is zero. So the current lags the voltage by a quarter period (90°).

**Capacitor.** A capacitor is recharged every half period. At high frequency this happens very often; more charge flows back and forth each second, so the current is larger. The charge on the plates is proportional to the voltage, and the current is the change of charge. It is largest when the voltage changes fastest (zero crossing) and zero when the voltage has reached its maximum and the capacitor is fully charged. The current leads the voltage by 90°. With direct current no current flows once it is charged.

**Why "reactive" resistance?** Coil and capacitor store energy and give it back: the coil in its magnetic field, the capacitor in its electric field. Averaged over a period, ideal components take up no power and produce no heat. A resistor, by contrast, constantly converts electrical energy into heat.

This holds for ideal components. A real coil also has wire resistance; then the shift is less than 90°.`
  },
  formula: {
    intro: {
      de: 'Für den Effektivwert gilt wie beim Ohmschen Gesetz **I_eff = U_eff / X**; nur wird für X der Blindwiderstand eingesetzt. Er hängt von f und vom Bauteil ab.',
      zh: '有效值同样适用类似欧姆定律的关系 **I_eff = U_eff / X**；只不过 X 要用电抗。它取决于 f 和元件。',
      en: 'For the effective values, as in Ohm\'s law, **I_eff = U_eff / X**; only X is now the reactance. It depends on f and on the component.'
    },
    eq: 'X_L = 2π · f · L     X_C = 1 / (2π · f · C)',
    read: {
      de: 'Induktiver Blindwiderstand gleich 2π mal Frequenz mal Induktivität. Kapazitiver Blindwiderstand gleich 1 durch 2π mal Frequenz mal Kapazität.',
      zh: '感抗等于 2π 乘以频率再乘以电感。容抗等于 1 除以（2π 乘以频率再乘以电容）。',
      en: 'The inductive reactance equals 2π times frequency times inductance. The capacitive reactance equals 1 over 2π times frequency times capacitance.'
    },
    symbols: [
      ['X_L, X_C', { de: 'Blindwiderstand von Spule bzw. Kondensator in Ohm (Ω)', zh: '线圈或电容器的电抗，单位欧姆（Ω）', en: 'reactance of coil or capacitor in ohms (Ω)' }],
      ['f', { de: 'Frequenz in Hertz (Hz)', zh: '频率，单位赫兹（Hz）', en: 'frequency in hertz (Hz)' }],
      ['L', { de: 'Induktivität der Spule in Henry (H)', zh: '线圈的电感，单位亨利（H）', en: 'inductance of the coil in henry (H)' }],
      ['C', { de: 'Kapazität des Kondensators in Farad (F); 1 μF = 0,000 001 F', zh: '电容器的电容，单位法拉（F）；1 μF = 0.000 001 F', en: 'capacitance of the capacitor in farad (F); 1 μF = 0.000 001 F' }]
    ],
    example: {
      de: `Spule bei 200 Hz: X_L = 2π · 200 Hz · 0,318 H ≈ **400 Ω**. Strom: I_eff = 10 V / 400 Ω = **25 mA** – wie im Experiment.

Kondensator bei 200 Hz: X_C = 1 / (2π · 200 Hz · 0,0000318 F) ≈ **25 Ω**. Strom: I_eff = 10 V / 25 Ω = **400 mA**.

Probe bei 50 Hz: X_L = 2π · 50 Hz · 0,318 H ≈ 100 Ω und X_C = 1 / (2π · 50 Hz · 0,0000318 F) ≈ 100 Ω. Beide stimmen mit dem Widerstand R = 100 Ω überein.

Wichtig: Die Kapazität muss in Farad stehen (31,8 μF = 0,0000318 F), sonst ist das Ergebnis um den Faktor 1 000 000 falsch.`,
      zh: `200 Hz 时的线圈：X_L = 2π × 200 Hz × 0.318 H ≈ **400 Ω**。电流：I_eff = 10 V / 400 Ω = **25 mA**——和实验一致。

200 Hz 时的电容器：X_C = 1 / (2π × 200 Hz × 0.0000318 F) ≈ **25 Ω**。电流：I_eff = 10 V / 25 Ω = **400 mA**。

50 Hz 时验算：X_L = 2π × 50 Hz × 0.318 H ≈ 100 Ω，X_C = 1 / (2π × 50 Hz × 0.0000318 F) ≈ 100 Ω。两者都与电阻 R = 100 Ω 相等。

注意：电容必须用法拉作单位（31.8 μF = 0.0000318 F），否则结果会差 1 000 000 倍。`,
      en: `Coil at 200 Hz: X_L = 2π · 200 Hz · 0.318 H ≈ **400 Ω**. Current: I_eff = 10 V / 400 Ω = **25 mA** – as in the experiment.

Capacitor at 200 Hz: X_C = 1 / (2π · 200 Hz · 0.0000318 F) ≈ **25 Ω**. Current: I_eff = 10 V / 25 Ω = **400 mA**.

Check at 50 Hz: X_L = 2π · 50 Hz · 0.318 H ≈ 100 Ω and X_C = 1 / (2π · 50 Hz · 0.0000318 F) ≈ 100 Ω. Both equal the resistor R = 100 Ω.

Important: the capacitance must be in farad (31.8 μF = 0.0000318 F), or the result is off by a factor of 1,000,000.`
    },
    deeper: {
      de: 'Woher kommt der Faktor 2π · f? Mit ω = 2π · f sei i(t) = Î · sin(ωt) durch die Spule. Dann ist u = L · di/dt = ω · L · Î · cos(ωt). Die Spannungsamplitude ist also Û = ω · L · Î, und der Quotient Û / Î = ω · L = X_L. Der Kosinus ist gegenüber dem Sinus um 90° verschoben – das ist die Phasenverschiebung. Beim Kondensator geht man von u = Û · sin(ωt) aus: i = C · du/dt = ω · C · Û · cos(ωt), also Î = ω · C · Û und X_C = Û / Î = 1 / (ω · C).',
      zh: '因子 2π · f 从哪里来？令 ω = 2π · f，通过线圈的电流为 i(t) = Î · sin(ωt)。则 u = L · di/dt = ω · L · Î · cos(ωt)。电压振幅是 Û = ω · L · Î，所以比值 Û / Î = ω · L = X_L。余弦相对于正弦移动了 90°——这就是相位差。对电容器，从 u = Û · sin(ωt) 出发：i = C · du/dt = ω · C · Û · cos(ωt)，所以 Î = ω · C · Û，X_C = Û / Î = 1 / (ω · C)。',
      en: 'Where does the factor 2π · f come from? With ω = 2π · f let the current through the coil be i(t) = Î · sin(ωt). Then u = L · di/dt = ω · L · Î · cos(ωt). The voltage amplitude is Û = ω · L · Î, so the quotient Û / Î = ω · L = X_L. The cosine is shifted by 90° against the sine – that is the phase shift. For the capacitor start from u = Û · sin(ωt): i = C · du/dt = ω · C · Û · cos(ωt), so Î = ω · C · Û and X_C = Û / Î = 1 / (ω · C).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Durch den Kondensator fließt der Strom hindurch, sonst könnte er ihn nicht leiten.“', zh: '“电流从电容器里穿过去，不然它就无法导电。”', en: '"The current flows through the capacitor, otherwise it could not conduct."' },
      fix: {
        de: 'Zwischen den Platten ist ein Isolator oder Vakuum, keine Ladung wandert hindurch. Aber die Platten werden abwechselnd aufgeladen und entladen, und dabei fließt in den Zuleitungen ein Wechselstrom. Bei Gleichstrom ist der Kondensator nach dem Aufladen eine Sperre.',
        zh: '两极板之间是绝缘体或真空，没有电荷穿过。但极板交替充电和放电，导线中因此有交变电流。直流时，电容器充满电后就把电流挡住。',
        en: 'Between the plates there is an insulator or vacuum; no charge passes through. But the plates are charged and discharged in turn, and an alternating current flows in the leads. With direct current the capacitor blocks once it is charged.'
      }
    },
    {
      claim: { de: '„Eine Spule hat bei Wechselstrom denselben Widerstand wie bei Gleichstrom.“', zh: '“线圈对交流的电阻和对直流的一样。”', en: '"A coil has the same resistance for AC as for DC."' },
      fix: {
        de: 'Bei Gleichstrom (f = 0) wirkt nur der Drahtwiderstand, X_L = 0. Bei Wechselstrom kommt der Blindwiderstand X_L = 2π · f · L hinzu und wächst mit der Frequenz. Im Versuch mit 200 Hz begrenzte die ideale Spule den Strom auf 25 mA, obwohl ihr Drahtwiderstand vernachlässigbar war.',
        zh: '直流（f = 0）时只有导线电阻起作用，X_L = 0。交流时还有电抗 X_L = 2π · f · L，并且随频率增大。实验中 200 Hz 时，理想线圈把电流限制在 25 mA，尽管它的导线电阻可以忽略。',
        en: 'With direct current (f = 0) only the wire resistance acts, X_L = 0. With alternating current the reactance X_L = 2π · f · L is added and grows with the frequency. In the experiment at 200 Hz the ideal coil limited the current to 25 mA although its wire resistance was negligible.'
      }
    },
    {
      claim: { de: '„Beim Kondensator ist der Strom null, wenn die Spannung null ist.“', zh: '“电容器上电压为零时，电流也为零。”', en: '"With a capacitor the current is zero when the voltage is zero."' },
      fix: {
        de: 'Es ist umgekehrt: Beim Nulldurchgang der Spannung ändert sie sich am schnellsten, also fließt der größte Strom. Ist die Spannung am größten, ist der Kondensator voll geladen und der Strom null. Strom und Spannung sind um 90° verschoben.',
        zh: '恰恰相反：电压过零时变化最快，所以电流最大。电压最大时电容器充满电，电流为零。电流与电压相差 90°。',
        en: 'It is the other way round: at the zero crossing the voltage changes fastest, so the current is largest. When the voltage is at its maximum, the capacitor is fully charged and the current is zero. Current and voltage are shifted by 90°.'
      }
    },
    {
      claim: { de: '„Blindwiderstände verbrauchen Energie wie ein Widerstand, nur ohne Wärme.“', zh: '“电抗像电阻一样消耗能量，只是不发热。”', en: '"Reactances use up energy like a resistor, just without heat."' },
      fix: {
        de: 'Ideale Spulen und Kondensatoren verbrauchen im Mittel gar keine Energie: Sie speichern sie in einer Viertelperiode und geben sie in der nächsten an den Generator zurück. Nur ein ohmscher Widerstand wandelt Energie dauerhaft in Wärme um.',
        zh: '理想的线圈和电容器平均下来根本不消耗能量：它们在四分之一周期里储存能量，在下一个四分之一周期里又还给发生器。只有欧姆电阻才持续地把能量转变成热。',
        en: 'Ideal coils and capacitors use up no energy on average: they store it in one quarter period and give it back to the generator in the next. Only an ohmic resistor permanently converts energy into heat.'
      }
    }
  ],
  life: {
    de: `**Lautsprecherbox:** In einer einfachen Frequenzweiche hängt vor dem Hochtöner ein Kondensator, der hohe Frequenzen durchlässt und tiefe sperrt. Vor dem Tieftöner sitzt eine Spule, die tiefe durchlässt und hohe dämpft. So bekommt jeder Lautsprecher den Frequenzbereich, für den er gebaut ist.

**Kopplung:** Ein Kondensator in Reihe lässt das Wechselsignal von Mikrofon oder Verstärker durch und hält eine Gleichspannung zurück.

**Funk:** Spule und Kondensator zusammen bilden einen Schwingkreis, in dem Energie zwischen magnetischem und elektrischem Feld hin- und herpendelt. Auf ihm beruht das Abstimmen eines Radios auf einen Sender.

Wie so ein Schwingkreis hochfrequente Wellen abstrahlen kann, zeigt die nächste Lektion: Der Hertzsche Dipol.`,
    zh: `**音箱：** 简单的分频器中，高音扬声器前面串联一个电容器，它让高频通过、挡住低频。低音扬声器前面是一个线圈，它让低频通过、削弱高频。这样每个扬声器得到的都是它所适合的频率范围。

**耦合：** 串联的电容器让话筒或放大器的交流信号通过，而挡住直流电压。

**无线电：** 线圈和电容器合在一起构成振荡电路，能量在磁场和电场之间来回摆动。收音机调台就是利用它。

这样的振荡电路如何发射高频电磁波，下一课会讲：赫兹偶极子。`,
    en: `**Loudspeaker box:** in a simple crossover a capacitor sits in front of the tweeter; it passes high frequencies and blocks low ones. In front of the woofer sits a coil, which passes low frequencies and damps high ones. So each loudspeaker gets the frequency range it is built for.

**Coupling:** a capacitor in series lets the alternating signal of a microphone or amplifier through and holds back a DC voltage.

**Radio:** a coil and a capacitor together form an oscillating circuit, in which energy swings back and forth between the magnetic and the electric field. Tuning a radio to a station relies on it.

How such an oscillating circuit can radiate high-frequency waves is shown in the next lesson: The Hertzian dipole.`
  },
  quiz: [
    {
      q: { de: 'Die ideale Spule (L = 0,318 H) liegt an U_eff = 10 V. Die Frequenz wird von 50 Hz auf 200 Hz erhöht. Wie ändert sich I_eff?', zh: '理想线圈（L = 0.318 H）接在 U_eff = 10 V 上。频率从 50 Hz 升到 200 Hz。I_eff 如何变化？', en: 'The ideal coil (L = 0.318 H) is connected to U_eff = 10 V. The frequency is raised from 50 Hz to 200 Hz. How does I_eff change?' },
      options: [
        { de: 'Von 100 mA auf 25 mA', zh: '从 100 mA 降到 25 mA', en: 'From 100 mA to 25 mA' },
        { de: 'Von 100 mA auf 400 mA', zh: '从 100 mA 升到 400 mA', en: 'From 100 mA to 400 mA' },
        { de: 'Er bleibt bei 100 mA', zh: '保持 100 mA 不变', en: 'It stays at 100 mA' }
      ],
      answer: 0,
      explain: { de: 'X_L ist proportional zu f: Die 4-fache Frequenz heißt 4-facher Blindwiderstand (100 Ω → 400 Ω), also fällt der Strom auf ein Viertel.', zh: 'X_L 与 f 成正比：频率变为 4 倍，电抗也变为 4 倍（100 Ω → 400 Ω），所以电流降到四分之一。', en: 'X_L is proportional to f: 4 times the frequency means 4 times the reactance (100 Ω → 400 Ω), so the current falls to a quarter.' }
    },
    {
      q: { de: 'Der ideale Kondensator (C = 31,8 μF) liegt an einer sinusförmigen Wechselspannung. Was gilt im Moment, in dem die Spannung gerade durch null geht?', zh: '理想电容器（C = 31.8 μF）接在正弦交流电压上。电压恰好过零的时刻，下列哪项成立？', en: 'The ideal capacitor (C = 31.8 μF) is connected to a sinusoidal AC voltage. What holds at the moment the voltage passes through zero?' },
      options: [
        { de: 'Der Strom hat sein Maximum.', zh: '电流达到最大值。', en: 'The current is at its maximum.' },
        { de: 'Der Strom ist null.', zh: '电流为零。', en: 'The current is zero.' },
        { de: 'Der Strom hat die Hälfte seines Maximums.', zh: '电流是最大值的一半。', en: 'The current is half its maximum.' }
      ],
      answer: 0,
      explain: { de: 'Beim Nulldurchgang ändert sich die Spannung am schnellsten, also ist die Umladung und damit der Strom am größten. Der Strom eilt der Spannung um 90° voraus.', zh: '过零时电压变化最快，充放电最强，电流因而最大。电流比电压超前 90°。', en: 'At the zero crossing the voltage changes fastest, so the recharging and therefore the current is largest. The current leads the voltage by 90°.' }
    },
    {
      q: { de: 'Bei welcher Frequenz haben die Spule (L = 0,318 H) und der Kondensator (C = 31,8 μF) denselben Blindwiderstand?', zh: '线圈（L = 0.318 H）和电容器（C = 31.8 μF）在哪个频率下电抗相同？', en: 'At which frequency do the coil (L = 0.318 H) and the capacitor (C = 31.8 μF) have the same reactance?' },
      options: [
        { de: 'Bei 50 Hz (je 100 Ω)', zh: '50 Hz（各 100 Ω）', en: 'At 50 Hz (100 Ω each)' },
        { de: 'Bei 25 Hz (je 50 Ω)', zh: '25 Hz（各 50 Ω）', en: 'At 25 Hz (50 Ω each)' },
        { de: 'Bei 200 Hz (je 400 Ω)', zh: '200 Hz（各 400 Ω）', en: 'At 200 Hz (400 Ω each)' }
      ],
      answer: 0,
      explain: { de: 'Bei 25 Hz ist X_L = 50 Ω, aber X_C = 200 Ω; bei 200 Hz ist X_L = 400 Ω, aber X_C = 25 Ω. Nur bei 50 Hz sind beide 100 Ω.', zh: '25 Hz 时 X_L = 50 Ω，但 X_C = 200 Ω；200 Hz 时 X_L = 400 Ω，但 X_C = 25 Ω。只有 50 Hz 时两者都是 100 Ω。', en: 'At 25 Hz X_L = 50 Ω but X_C = 200 Ω; at 200 Hz X_L = 400 Ω but X_C = 25 Ω. Only at 50 Hz are both 100 Ω.' }
    }
  ],
  ledger: [
    { v: 100, calc: () => 10 / 0.1, note: 'R in ohm = 10 V / 100 mA' },
    { v: 100, calc: () => 10 / 0.1, approx: true, note: 'I_eff in mA at R' },
    { v: 50, calc: () => 2 * Math.PI * 25 * 0.3183, approx: true, note: 'X_L at 25 Hz' },
    { v: 200, calc: () => 10 / (2 * Math.PI * 25 * 0.3183) * 1000, approx: true, note: 'I coil 25 Hz mA' },
    { v: 100, calc: () => 2 * Math.PI * 50 * 0.3183, approx: true, note: 'X_L at 50 Hz' },
    { v: 400, calc: () => 2 * Math.PI * 200 * 0.3183, approx: true, note: 'X_L at 200 Hz' },
    { v: 25, calc: () => 10 / (2 * Math.PI * 200 * 0.3183) * 1000, approx: true, note: 'I coil 200 Hz mA' },
    { v: 200, calc: () => 1 / (2 * Math.PI * 25 * 31.83e-6), approx: true, note: 'X_C at 25 Hz' },
    { v: 50, calc: () => 10 * 2 * Math.PI * 25 * 31.83e-6 * 1000, approx: true, note: 'I cap 25 Hz mA' },
    { v: 100, calc: () => 1 / (2 * Math.PI * 50 * 31.83e-6), approx: true, note: 'X_C at 50 Hz' },
    { v: 25, calc: () => 1 / (2 * Math.PI * 200 * 31.83e-6), approx: true, note: 'X_C at 200 Hz' },
    { v: 400, calc: () => 10 * 2 * Math.PI * 200 * 31.83e-6 * 1000, approx: true, note: 'I cap 200 Hz mA' },
    { v: 20, calc: () => 1000 / 50, note: 'period at 50 Hz in ms' },
    { v: 5, calc: () => 1000 / 50 / 4, note: 'quarter period at 50 Hz in ms' },
    { v: 40, calc: () => 1000 / 25, note: 'period at 25 Hz in ms' },
    { v: 4, calc: () => 200 / 50, note: 'coil/capacitor current ratio at 25 Hz' },
    { v: 16, calc: () => 400 / 25, note: 'capacitor/coil current ratio at 200 Hz (400/25)' },
    { v: 0.0000318, calc: () => 31.8e-6, note: 'C in farad' },
    { v: 0.000001, calc: () => 1e-6, note: '1 uF in F' },
    { v: 1000000, calc: () => 1 / 1e-6, note: 'wrong unit factor' },
    { v: 0.318, calc: () => 0.3183, approx: true, note: 'L in H' },
    { v: 31.8, calc: () => 31.83, approx: true, note: 'C in uF' },
    { v: 90, calc: () => 360 / 4, note: 'quarter period in degrees' }
  ]
});
