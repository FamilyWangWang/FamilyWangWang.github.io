/* E-D07 · Wissen: Der elektromagnetische Schwingkreis / LC 振荡电路 / The LC oscillator */
Lab.deep({
  id: 'E-D07',
  lead: {
    de: 'Ein [[schwingkreis]] aus Kondensator und Spule ist ein elektrisches Pendel: Die Energie pendelt zwischen dem elektrischen Feld des Kondensators und dem Magnetfeld der Spule hin und her. Wie schnell, sagt die [[thomson_gleichung]] **T = 2π · √(L · C)**.',
    zh: '由电容器和线圈组成的[[schwingkreis]]就是一个电学的摆：能量在电容器的电场和线圈的磁场之间来回转换。转换得多快，由[[thomson_gleichung]]给出：**T = 2π · √(L · C)**。',
    en: 'An [[schwingkreis|LC circuit]] made of a capacitor and a coil is an electrical pendulum: the energy swings back and forth between the electric field of the capacitor and the magnetic field of the coil. How fast is given by the [[thomson_gleichung]] **T = 2π · √(L · C)**.'
  },
  seen: {
    de: `Am Anfang war der Kondensator (C = 40 µF) auf U₀ = 10 V geladen. In ihm steckte die Energie W = ½ · C · U₀² = 2 mJ. Dann wurde er mit der Spule (L = 1 H, Eisenkern) verbunden; der Kreis hatte R = 10 Ω.

Das Oszilloskop zeigte die Kondensatorspannung (blau) und den Strom (gelb). Beide schwingen, aber **gegeneinander um eine Viertelperiode verschoben**: Wenn die blaue Kurve auf ihrem Maximum liegt, ist die gelbe bei null. Wenn die blaue durch null geht, hat die gelbe (bei kleinem R fast genau) ihren größten Betrag. Im 3D-Bild leuchtete erst der Kondensator hell, dann die Spule, dann wieder der Kondensator – in Zeitlupe 1 : 100, sonst wäre das Ganze für das Auge viel zu schnell.

Du hast die Periodendauer gemessen: von einem Maximum der blauen Kurve zum nächsten. Deine Tabelle sah etwa so aus:

<table><tr><th>L</th><th>C</th><th>R</th><th>T gemessen</th></tr><tr><td>1 H</td><td>40 µF</td><td>10 Ω</td><td>39,8 ms</td></tr><tr><td>0,25 H</td><td>40 µF</td><td>10 Ω</td><td>19,9 ms</td></tr><tr><td>1 H</td><td>10 µF</td><td>10 Ω</td><td>19,9 ms</td></tr><tr><td>0,25 H</td><td>10 µF</td><td>10 Ω</td><td>9,9 ms</td></tr><tr><td>1 H</td><td>40 µF</td><td>100 Ω</td><td>41,9 ms</td></tr></table>

Aus T = 39,8 ms folgt f ≈ 25 Hz. Ein Viertel von L oder von C halbiert T, beides zusammen viertelt T. Bei R = 100 Ω klang die Schwingung dagegen nach etwa zwei Schwingungen fast ganz ab, und T wurde sogar etwas **länger**.`,
    zh: `一开始电容器（C = 40 µF）充电到 U₀ = 10 V，其中储存的能量为 W = ½ · C · U₀² = 2 mJ。然后把它与线圈（L = 1 H，带铁芯）接通；回路的电阻为 R = 10 Ω。

示波器显示电容器电压（蓝色）和电流（黄色）。两者都在振荡，但**彼此相差四分之一周期**：蓝色曲线在极大值时，黄色曲线为零；蓝色曲线过零时，黄色曲线的绝对值（R 较小时几乎正好）最大。在 3D 画面中，先是电容器亮，然后是线圈亮，然后又是电容器亮——这是 1 : 100 的慢动作，否则对眼睛来说太快了。

你测量了周期：从蓝色曲线的一个极大值到下一个极大值。你的表格大致如下：

<table><tr><th>L</th><th>C</th><th>R</th><th>测得的 T</th></tr><tr><td>1 H</td><td>40 µF</td><td>10 Ω</td><td>39.8 ms</td></tr><tr><td>0.25 H</td><td>40 µF</td><td>10 Ω</td><td>19.9 ms</td></tr><tr><td>1 H</td><td>10 µF</td><td>10 Ω</td><td>19.9 ms</td></tr><tr><td>0.25 H</td><td>10 µF</td><td>10 Ω</td><td>9.9 ms</td></tr><tr><td>1 H</td><td>40 µF</td><td>100 Ω</td><td>41.9 ms</td></tr></table>

由 T = 39.8 ms 得 f ≈ 25 Hz。L 或 C 变为四分之一，T 减半；两者同时变为四分之一，T 变为四分之一。而 R = 100 Ω 时，振荡大约两次之后就几乎完全衰减了，T 反而略微**变长**。`,
    en: `At the start the capacitor (C = 40 µF) was charged to U₀ = 10 V. It held the energy W = ½ · C · U₀² = 2 mJ. Then it was connected to the coil (L = 1 H, iron core); the circuit had R = 10 Ω.

The oscilloscope showed the capacitor voltage (blue) and the current (yellow). Both oscillate, but **shifted against each other by a quarter period**: when the blue curve is at its maximum, the yellow one is at zero. When the blue one passes through zero, the yellow one has its largest magnitude (almost exactly so for small R). In the 3D view the capacitor glowed first, then the coil, then the capacitor again – in slow motion 1 : 100, otherwise it would be far too fast for the eye.

You measured the period: from one maximum of the blue curve to the next. Your table looked roughly like this:

<table><tr><th>L</th><th>C</th><th>R</th><th>T measured</th></tr><tr><td>1 H</td><td>40 µF</td><td>10 Ω</td><td>39.8 ms</td></tr><tr><td>0.25 H</td><td>40 µF</td><td>10 Ω</td><td>19.9 ms</td></tr><tr><td>1 H</td><td>10 µF</td><td>10 Ω</td><td>19.9 ms</td></tr><tr><td>0.25 H</td><td>10 µF</td><td>10 Ω</td><td>9.9 ms</td></tr><tr><td>1 H</td><td>40 µF</td><td>100 Ω</td><td>41.9 ms</td></tr></table>

From T = 39.8 ms follows f ≈ 25 Hz. A quarter of L or of C halves T, both together quarter T. With R = 100 Ω, on the other hand, the oscillation had almost completely died away after about two swings, and T even got a little **longer**.`
  },
  why: {
    de: `Stell dir ein Pendel vor. Ganz oben hat es keine Geschwindigkeit, aber viel Lageenergie. Unten ist es am schnellsten, und die Energie steckt in der Bewegung. Genau so arbeitet der Schwingkreis – nur sind die beiden Energiespeicher elektrisch:

**Kondensator voll:** U ist maximal, es fließt noch kein Strom. Die Energie ½ · C · U² steckt im elektrischen Feld.

**Der Kondensator entlädt sich** über die Spule. Der Strom steigt aber nicht sofort auf den vollen Wert: Wächst der Strom, wächst das Magnetfeld der Spule, und die Spule induziert eine Gegenspannung ([[selbstinduktion]]). Je größer L, desto stärker bremst sie jede Stromänderung.

**Kondensator leer:** U = 0, der Strom ist am größten. Die ganze Energie ½ · L · I² steckt im Magnetfeld. Jetzt kommt der entscheidende Punkt: Der Strom hört nicht schlagartig auf, denn die Spule wehrt sich auch gegen das Abnehmen. Sie treibt den Strom weiter und lädt den Kondensator **mit umgekehrter Polung** wieder auf. Danach läuft alles rückwärts – eine Schwingung.

Warum hängt T von L und C ab? Ein größeres L bremst die Stromänderung stärker, der Strom braucht länger zum Auf- und Abbau. Ein größeres C muss mehr Ladung aufnehmen, bis seine Spannung umkehrt. Beides macht die Schwingung langsamer. Die Wurzel in der Formel erklärt, warum du ein **Viertel** brauchtest, um T zu halbieren.

Der Widerstand R wandelt bei jedem Hin und Her etwas Energie in Wärme um. Die Gesamtenergie sinkt, die Amplitude wird kleiner: [[daempfung]]. Bei R = 10 Ω ist die Amplitude nach einer Periode noch bei etwa 82 % (sie sinkt also um etwa 18 %), bei R = 100 Ω nur noch bei etwa 12 %. Ohne Widerstand bliebe die Energie konstant, und die Schwingung ginge ewig weiter.`,
    zh: `想一想摆。在最高点它没有速度，但有很多势能；在最低点速度最大，能量储存在运动中。振荡电路的工作方式完全一样——只不过两个储能的地方是电学的：

**电容器充满电：** U 最大，还没有电流。能量 ½ · C · U² 储存在电场中。

**电容器通过线圈放电。** 但电流不会马上升到最大值：电流增大时，线圈的磁场也增大，线圈就感应出一个反向电压（[[selbstinduktion]]）。L 越大，它对电流变化的阻碍就越强。

**电容器放完电：** U = 0，电流最大。全部能量 ½ · L · I² 储存在磁场中。关键的一点来了：电流不会突然停止，因为线圈同样阻碍电流减小。它推动电流继续流动，并把电容器**反向**重新充电。之后一切倒过来进行——这就是一次振荡。

为什么 T 取决于 L 和 C？L 越大，对电流变化的阻碍越强，电流建立和消失所需的时间越长。C 越大，在电压反向之前要容纳的电荷越多。两者都使振荡变慢。公式中的平方根解释了：为什么要变成**四分之一**，T 才会减半。

电阻 R 在每次来回中把一部分能量转化为热。总能量减小，振幅变小：这就是[[daempfung]]。R = 10 Ω 时，一个周期之后振幅还剩约 82 %（即减小约 18 %）；R = 100 Ω 时只剩约 12 %。没有电阻的话，能量保持不变，振荡就会永远进行下去。`,
    en: `Picture a pendulum. At the top it has no speed but a lot of potential energy. At the bottom it is fastest, and the energy is in the motion. The LC circuit works in exactly this way – only its two energy stores are electrical:

**Capacitor full:** U is at its maximum, no current yet. The energy ½ · C · U² is in the electric field.

**The capacitor discharges** through the coil. But the current does not jump to its full value at once: as the current grows, the magnetic field of the coil grows, and the coil induces an opposing voltage ([[selbstinduktion]]). The larger L, the more strongly it resists every change of current.

**Capacitor empty:** U = 0, the current is largest. All the energy ½ · L · I² is in the magnetic field. Now comes the key point: the current does not stop abruptly, because the coil resists its decrease as well. It drives the current on and charges the capacitor again **with reversed polarity**. After that everything runs backwards – one oscillation.

Why does T depend on L and C? A larger L resists the change of current more, so the current needs longer to build up and die away. A larger C has to take up more charge before its voltage reverses. Both make the oscillation slower. The square root in the formula explains why you needed a **quarter** to halve T.

The resistance R turns a little energy into heat with every swing. The total energy falls, the amplitude gets smaller: [[daempfung]]. At R = 10 Ω the amplitude after one period is still about 82 % (so it falls by about 18 %), at R = 100 Ω only about 12 %. Without resistance the energy would stay constant and the oscillation would go on for ever.`
  },
  formula: {
    intro: {
      de: 'Die Schwingungsdauer eines **widerstandsfreien** Kreises hängt nur von L und C ab – nicht von der Anfangsspannung U₀. Das ist die thomsonsche Schwingungsgleichung.',
      zh: '**无电阻**回路的振荡周期只取决于 L 和 C，而与初始电压 U₀ 无关。这就是汤姆孙振荡公式。',
      en: 'The period of a circuit **without resistance** depends only on L and C – not on the initial voltage U₀. This is the Thomson oscillation formula.'
    },
    eq: 'T = 2π · √(L · C)     f = 1 / (2π · √(L · C))',
    read: {
      de: 'T gleich 2π mal Wurzel aus L mal C. Die Frequenz ist der Kehrwert von T.',
      zh: 'T 等于 2π 乘以 L 与 C 乘积的平方根。频率是 T 的倒数。',
      en: 'T equals 2π times the square root of L times C. The frequency is the reciprocal of T.'
    },
    symbols: [
      ['T', { de: 'Periodendauer in Sekunden (s)', zh: '周期，单位秒（s）', en: 'period in seconds (s)' }],
      ['f', { de: 'Frequenz in Hertz (Hz), f = 1 / T', zh: '频率，单位赫兹（Hz），f = 1 / T', en: 'frequency in hertz (Hz), f = 1 / T' }],
      ['L', { de: 'Induktivität der Spule in Henry (H)', zh: '线圈的自感系数，单位亨利（H）', en: 'inductance of the coil in henry (H)' }],
      ['C', { de: 'Kapazität des Kondensators in Farad (F); 1 µF = 10⁻⁶ F', zh: '电容器的电容，单位法拉（F）；1 µF = 10⁻⁶ F', en: 'capacitance of the capacitor in farad (F); 1 µF = 10⁻⁶ F' }]
    ],
    example: {
      de: `Mit L = 1 H und C = 40 µF = 4 · 10⁻⁵ F:

L · C = 1 H · 4 · 10⁻⁵ F = 4 · 10⁻⁵ s². Die Wurzel daraus ist 6,32 · 10⁻³ s.

T = 2π · 6,32 · 10⁻³ s ≈ **39,7 ms** und f = 1 / T ≈ **25 Hz**.

Gemessen hast du 39,8 ms: Bei R = 10 Ω ist der Unterschied zur Formel kleiner als 0,1 %. Bei R = 100 Ω zeigte die Messung 41,9 ms – etwa 5,4 % mehr als die Formel. Die Formel gilt eben exakt nur für R = 0.`,
      zh: `取 L = 1 H，C = 40 µF = 4 · 10⁻⁵ F：

L · C = 1 H · 4 · 10⁻⁵ F = 4 · 10⁻⁵ s²。开方得 6.32 · 10⁻³ s。

T = 2π · 6.32 · 10⁻³ s ≈ **39.7 ms**，f = 1 / T ≈ **25 Hz**。

你测得 39.8 ms：R = 10 Ω 时，与公式的差别小于 0.1 %。R = 100 Ω 时测得 41.9 ms——比公式值大约多 5.4 %。公式只在 R = 0 时才严格成立。`,
      en: `With L = 1 H and C = 40 µF = 4 · 10⁻⁵ F:

L · C = 1 H · 4 · 10⁻⁵ F = 4 · 10⁻⁵ s². The square root is 6.32 · 10⁻³ s.

T = 2π · 6.32 · 10⁻³ s ≈ **39.7 ms** and f = 1 / T ≈ **25 Hz**.

You measured 39.8 ms: at R = 10 Ω the difference from the formula is less than 0.1 %. At R = 100 Ω the measurement gave 41.9 ms – about 5.4 % more than the formula. The formula is exact only for R = 0.`
    },
    deeper: {
      de: 'Warum genau diese Formel? Maschenregel ohne R: Die Spannung am Kondensator U = Q / C plus die Induktionsspannung L · dI/dt ergibt null. Mit I = dQ/dt wird daraus d²Q/dt² = −Q / (L · C). Das ist dieselbe Gleichung wie beim Federpendel, d²x/dt² = −(D/m) · x. Ihre Lösung ist eine Sinusschwingung mit ω = 1 / √(L · C), und T = 2π / ω. L entspricht der trägen Masse m, 1/C der Federhärte D, der Strom I der Geschwindigkeit.',
      zh: '为什么恰好是这个公式？没有 R 的回路中，由回路定律：电容器电压 U = Q / C 加上自感电压 L · dI/dt 等于零。由 I = dQ/dt 得 d²Q/dt² = −Q / (L · C)。这与弹簧振子的方程 d²x/dt² = −(D/m) · x 完全相同。它的解是正弦振荡，ω = 1 / √(L · C)，T = 2π / ω。L 对应惯性质量 m，1/C 对应劲度系数 D，电流 I 对应速度。',
      en: 'Why exactly this formula? Loop rule without R: the capacitor voltage U = Q / C plus the induced voltage L · dI/dt gives zero. With I = dQ/dt this becomes d²Q/dt² = −Q / (L · C). This is the same equation as for a spring pendulum, d²x/dt² = −(D/m) · x. Its solution is a sine oscillation with ω = 1 / √(L · C), and T = 2π / ω. L corresponds to the inert mass m, 1/C to the spring constant D, the current I to the velocity.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Kondensator entlädt sich, der Strom wird null, und dann ist Schluss.“', zh: '“电容器放完电，电流变为零，然后就结束了。”', en: '"The capacitor discharges, the current drops to zero, and that is the end."' },
      fix: {
        de: 'Wenn der Kondensator leer ist, ist der Strom gerade am **größten**. Die Spule treibt ihn weiter und lädt den Kondensator umgekehrt wieder auf. Erst dann nimmt der Strom ab, und zwar genau in dem Augenblick auf null, in dem U maximal ist.',
        zh: '电容器放完电时，电流恰好**最大**。线圈推动电流继续流动，把电容器反向重新充电。只有这之后电流才减小，而且恰好在 U 最大的时刻降为零。',
        en: 'When the capacitor is empty, the current is at its **maximum**. The coil drives it on and charges the capacitor again the other way round. Only then does the current fall, reaching zero exactly when U is at its maximum.'
      }
    },
    {
      claim: { de: '„Ein größerer Kondensator macht die Schwingung schneller, er kann ja mehr Ladung liefern.“', zh: '“电容器越大，振荡越快，因为它能提供更多电荷。”', en: '"A bigger capacitor makes the oscillation faster, because it can supply more charge."' },
      fix: {
        de: 'Es ist umgekehrt: T = 2π · √(L · C) wächst mit C. Mehr Ladung muss hin- und hergeschoben werden, und das dauert bei gleicher L länger. Bei C = 40 µF war T doppelt so lang wie bei C = 10 µF.',
        zh: '恰好相反：T = 2π · √(L · C) 随 C 增大。要来回搬运的电荷更多，在 L 相同时需要的时间更长。C = 40 µF 时的 T 是 C = 10 µF 时的两倍。',
        en: 'It is the other way round: T = 2π · √(L · C) grows with C. More charge has to be moved back and forth, and with the same L that takes longer. At C = 40 µF the period was twice as long as at C = 10 µF.'
      }
    },
    {
      claim: { de: '„Mit mehr Widerstand schwingt der Kreis viel schneller.“', zh: '“电阻越大，回路振荡得越快。”', en: '"With more resistance the circuit oscillates much faster."' },
      fix: {
        de: 'Mehr Widerstand dämpft stärker, ändert T aber kaum: Bei 100 Ω war T mit 41,9 ms sogar etwas länger als die 39,7 ms der Formel. „Schneller“ klingt die Schwingung nur ab, nicht schneller schwingt sie.',
        zh: '电阻越大，阻尼越强，但对 T 几乎没有影响：R = 100 Ω 时 T = 41.9 ms，甚至比公式的 39.7 ms 略长。振荡只是衰减得更快，并不是振荡得更快。',
        en: 'More resistance damps more strongly but hardly changes T: at 100 Ω the period of 41.9 ms was even a little longer than the 39.7 ms from the formula. The oscillation dies away faster; it does not oscillate faster.'
      }
    },
    {
      claim: { de: '„Bei der Dämpfung verschwindet die Energie.“', zh: '“阻尼时能量消失了。”', en: '"With damping the energy disappears."' },
      fix: {
        de: 'Energie geht nie verloren. Der Widerstand wandelt sie in Wärme um; die Drahtwindungen und der Kreis werden minimal wärmer. Nur die **elektromagnetische** Energie nimmt ab.',
        zh: '能量从不会消失。电阻把它转化为热；导线和回路会变得稍微热一点。减小的只是**电磁**能。',
        en: 'Energy is never lost. The resistance turns it into heat; the wire and the circuit get minimally warmer. Only the **electromagnetic** energy decreases.'
      }
    }
  ],
  life: {
    de: `**Radio:** Ein einfacher Radioempfänger wählt einen Sender mit einem Schwingkreis aus. Eine Spule mit L = 200 µH und ein Drehkondensator mit etwa 127 pF schwingen mit rund 1,0 MHz. Wer am Knopf dreht, ändert C und damit die Eigenfrequenz des Kreises. Passt sie zur Sendefrequenz, kommt dieser Sender kräftig an – das ist [[resonanz]].

**Sender und Funkchips:** In Sendern und Funkchips (WLAN, Bluetooth) legen Schwingkreise die Frequenz fest. Weil sie gedämpft sind, muss ein Verstärker im Takt Energie nachliefern.

**Wirklichkeit:** Echte Spulen haben immer einen Widerstand; darum klingt jeder aufgeladene Schwingkreis nach einigen Perioden ab, wie bei R = 100 Ω im Experiment.

Wie ein Empfänger aus der schwingenden Hochfrequenz das Signal gewinnt und wie man Strom nur in einer Richtung durchlässt, zeigt die nächste Lektion: Halbleiter und Diode.`,
    zh: `**收音机：** 简单的收音机用振荡电路来选台。一个 L = 200 µH 的线圈和一个约 127 pF 的可变电容器，振荡频率约为 1.0 MHz。转动旋钮就改变了 C，也就改变了回路的固有频率。当它与发射频率吻合时，这个电台就会被强烈接收——这就是[[resonanz]]。

**发射机和无线通信芯片：** 在发射机和无线通信芯片（WLAN、蓝牙）中，振荡电路决定频率。由于有阻尼，需要放大器按节拍补充能量。

**现实情况：** 真实的线圈总有电阻；所以每个充了电的振荡电路在几个周期之后都会衰减，就像实验中 R = 100 Ω 的情形。

接收机怎样从高频振荡中得到信号，又怎样让电流只朝一个方向通过，下一课会讲：半导体与二极管。`,
    en: `**Radio:** a simple radio receiver picks a station with an LC circuit. A coil with L = 200 µH and a variable capacitor of about 127 pF oscillate at around 1.0 MHz. Turning the knob changes C and with it the natural frequency of the circuit. When it matches the transmitter frequency, that station comes in strongly – this is [[resonanz]].

**Transmitters and wireless chips:** in transmitters and wireless chips (Wi-Fi, Bluetooth) LC circuits fix the frequency. Because they are damped, an amplifier has to feed in energy at the right moments.

**Reality:** real coils always have some resistance; that is why every charged LC circuit dies away after a few periods, as with R = 100 Ω in the experiment.

How a receiver gets the signal out of the high-frequency oscillation, and how to let current pass in one direction only, is shown by the next lesson: Semiconductors and the diode.`
  },
  quiz: [
    {
      q: { de: 'Ein Schwingkreis (Widerstand vernachlässigt) hat L = 10 mH und C = 0,1 µF. Welche Frequenz hat er?', zh: '一个振荡电路（忽略电阻）的 L = 10 mH，C = 0.1 µF。它的频率是多少？', en: 'An LC circuit (resistance neglected) has L = 10 mH and C = 0.1 µF. What is its frequency?' },
      options: [
        { de: 'etwa 5,0 kHz', zh: '约 5.0 kHz', en: 'about 5.0 kHz' },
        { de: 'etwa 31,6 kHz', zh: '约 31.6 kHz', en: 'about 31.6 kHz' },
        { de: 'etwa 0,5 kHz', zh: '约 0.5 kHz', en: 'about 0.5 kHz' },
        { de: 'etwa 50 kHz', zh: '约 50 kHz', en: 'about 50 kHz' }
      ],
      answer: 0,
      explain: { de: 'L · C = 10⁻² H · 10⁻⁷ F = 10⁻⁹ s²; √ = 3,16 · 10⁻⁵ s; T = 2π · 3,16 · 10⁻⁵ s ≈ 0,199 ms; f = 1 / T ≈ 5,0 kHz. 31,6 kHz bekommt man, wenn man die 2π vergisst.', zh: 'L · C = 10⁻² H · 10⁻⁷ F = 10⁻⁹ s²；开方得 3.16 · 10⁻⁵ s；T = 2π · 3.16 · 10⁻⁵ s ≈ 0.199 ms；f = 1 / T ≈ 5.0 kHz。忘了 2π 就会得到 31.6 kHz。', en: 'L · C = 10⁻² H · 10⁻⁷ F = 10⁻⁹ s²; √ = 3.16 · 10⁻⁵ s; T = 2π · 3.16 · 10⁻⁵ s ≈ 0.199 ms; f = 1 / T ≈ 5.0 kHz. You get 31.6 kHz if you forget the 2π.' }
    },
    {
      q: { de: 'Der Kondensator (C = 40 µF) wurde auf 10 V geladen und mit der Spule (L = 1 H) verbunden. Der Widerstand sei vernachlässigbar. Wie groß ist der größte Strom?', zh: '电容器（C = 40 µF）充电到 10 V，与线圈（L = 1 H）接通。电阻可以忽略。最大电流是多少？', en: 'The capacitor (C = 40 µF) was charged to 10 V and connected to the coil (L = 1 H). The resistance is negligible. What is the largest current?' },
      options: [
        { de: 'etwa 63 mA', zh: '约 63 mA', en: 'about 63 mA' },
        { de: 'etwa 6,3 mA', zh: '约 6.3 mA', en: 'about 6.3 mA' },
        { de: 'etwa 0,4 A', zh: '约 0.4 A', en: 'about 0.4 A' },
        { de: 'etwa 2 mA', zh: '约 2 mA', en: 'about 2 mA' }
      ],
      answer: 0,
      explain: { de: 'Die ganze Energie ½ · C · U₀² = 2 mJ steckt beim größten Strom in der Spule: ½ · L · I² = 2 mJ, also I = √(2 · 2 mJ / 1 H) ≈ 63 mA.', zh: '电流最大时，全部能量 ½ · C · U₀² = 2 mJ 都在线圈中：½ · L · I² = 2 mJ，所以 I = √(2 · 2 mJ / 1 H) ≈ 63 mA。', en: 'At the largest current all the energy ½ · C · U₀² = 2 mJ is in the coil: ½ · L · I² = 2 mJ, so I = √(2 · 2 mJ / 1 H) ≈ 63 mA.' }
    },
    {
      q: { de: 'Bei einem Schwingkreis werden L und C beide verdoppelt (Widerstand vernachlässigt). Was passiert mit der Frequenz?', zh: '对一个振荡电路（忽略电阻），L 和 C 都加倍。频率会怎样？', en: 'In an LC circuit both L and C are doubled (resistance neglected). What happens to the frequency?' },
      options: [
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie sinkt auf ein Viertel.', zh: '减小到四分之一。', en: 'It falls to a quarter.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }
      ],
      answer: 0,
      explain: { de: 'L · C wird 4-mal so groß, die Wurzel also 2-mal so groß: T verdoppelt sich, f halbiert sich.', zh: 'L · C 变为 4 倍，平方根变为 2 倍：T 加倍，f 减半。', en: 'L · C becomes 4 times as large, so the square root becomes 2 times as large: T doubles, f halves.' }
    }
  ],
  ledger: [
    { v: 2, calc: () => 0.5 * 40e-6 * 100 * 1000, note: 'energy ½CU0² in mJ' },
    { v: 39.8, calc: () => { const L = 1, C = 40e-6, d = 10 / 2, w0 = 1 / Math.sqrt(L * C), w = Math.sqrt(w0 * w0 - d * d); return 2 * Math.PI / w * 1000; }, note: 'damped T (L=1,C=40µ,R=10) in ms' },
    { v: 19.9, calc: () => { const L = 0.25, C = 40e-6, d = 10 / (2 * L), w0 = 1 / Math.sqrt(L * C), w = Math.sqrt(w0 * w0 - d * d); return 2 * Math.PI / w * 1000; }, note: 'damped T (L=0.25,C=40µ) in ms' },
    { v: 9.9, calc: () => { const L = 0.25, C = 10e-6, d = 10 / (2 * L), w0 = 1 / Math.sqrt(L * C), w = Math.sqrt(w0 * w0 - d * d); return 2 * Math.PI / w * 1000; }, note: 'damped T (L=0.25,C=10µ) in ms' },
    { v: 41.9, calc: () => { const L = 1, C = 40e-6, d = 100 / 2, w0 = 1 / Math.sqrt(L * C), w = Math.sqrt(w0 * w0 - d * d); return 2 * Math.PI / w * 1000; }, note: 'damped T at R=100 in ms' },
    { v: 25, calc: () => 1 / (2 * Math.PI * Math.sqrt(1 * 40e-6)), note: 'f in Hz' },
    { v: 39.7, calc: () => 2 * Math.PI * Math.sqrt(1 * 40e-6) * 1000, note: 'Thomson T in ms' },
    { v: 4e-5, calc: () => 1 * 40e-5 / 10, note: 'L·C in s²' },
    { v: 6.32e-3, calc: () => Math.sqrt(4e-5), note: 'sqrt(LC) in s' },
    { v: 82, calc: () => 100 * Math.exp(-5 * 2 * Math.PI * Math.sqrt(40e-6)), note: 'amplitude after one period at R=10, %' },
    { v: 18, calc: () => 100 - 100 * Math.exp(-5 * 2 * Math.PI * Math.sqrt(40e-6)), note: 'amplitude loss per period at R=10, %' },
    { v: 12, calc: () => 100 * Math.exp(-50 * 2 * Math.PI / Math.sqrt(1 / 40e-6 - 2500)), note: 'amplitude after one period at R=100, %' },
    { v: 5.4, calc: () => (2 * Math.PI / 150 / (2 * Math.PI * Math.sqrt(40e-6)) - 1) * 100, note: 'deviation at R=100, %' },
    { v: 5.0, calc: () => 1 / (2 * Math.PI * Math.sqrt(1e-2 * 1e-7)) / 1000, note: 'quiz1 f in kHz' },
    { v: 31.6, calc: () => 1 / Math.sqrt(1e-2 * 1e-7) / 1000, note: 'quiz1 wrong f in kHz' },
    { v: 0.199, calc: () => 2 * Math.PI * Math.sqrt(1e-9) * 1000, note: 'quiz1 T in ms' },
    { v: 3.16e-5, calc: () => Math.sqrt(1e-9), note: 'quiz1 sqrt' },
    { v: 63, calc: () => Math.sqrt(2 * 0.002 / 1) * 1000, note: 'quiz2 Imax in mA' },
    { v: 127, calc: () => 1 / (4 * Math.PI * Math.PI * 1e12 * 200e-6) * 1e12, note: 'radio C in pF' },
    { v: 1.0, calc: () => 1 / (2 * Math.PI * Math.sqrt(200e-6 * 127e-12)) / 1e6, note: 'radio f in MHz' }
  ]
});
