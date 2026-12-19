/* E-C06 · Wissen: Generator und Wechselstrom / 发电机与交流电 / Generator and alternating current */
Lab.deep({
  id: 'E-C06',
  lead: {
    de: 'Dreht sich eine Spule im Magnetfeld, ändert sich der Fluss durch sie ständig – und die [[induktion]] liefert eine Spannung, die wie eine Sinuskurve hin- und herschwingt: [[wechselspannung]]. Ihr [[scheitelwert]] wächst mit Windungszahl, Feldstärke, Spulenfläche und Drehfrequenz: **Û = N · B · A · 2π · f**.',
    zh: '线圈在磁场中转动时，穿过它的磁通量不断变化——[[induktion]]就产生一个像正弦曲线那样来回摆动的电压：[[wechselspannung]]。它的[[scheitelwert]]随匝数、磁感应强度、线圈面积和转动频率增大：**Û = N · B · A · 2π · f**。',
    en: 'When a coil turns in a magnetic field, the flux through it changes all the time – and [[induktion]] delivers a voltage that swings to and fro like a sine curve: [[wechselspannung]]. Its [[scheitelwert]] grows with the number of turns, field strength, coil area and rotation frequency: **Û = N · B · A · 2π · f**.'
  },
  seen: {
    de: `Im Labor stand eine rechteckige Spule mit 200 Windungen und 16 cm² Fläche zwischen einem Nord- und einem Südpol (B = 0,1 T). Über zwei [[schleifring]]e und Kohlebürsten war sie mit einem Oszilloskop verbunden. Beim Drehen der Kurbel hast du gesehen: Die Spannung wird größer, sinkt auf null, kehrt ihre Richtung um und wiederholt das – eine Sinuskurve. Bei 1 Hz dauert eine Schwingung T = 1 s, der Höchstwert war Û = 0,20 V. Am größten war die Spannung, wenn die Spulenfläche parallel zum Feld stand.

Dann hast du die Drehfrequenz verändert (200 Windungen):

<table><tr><th>f</th><th>T</th><th>Û</th><th>Û / f</th></tr><tr><td>1 Hz</td><td>1 s</td><td>0,20 V</td><td>0,201 V/Hz</td></tr><tr><td>2 Hz</td><td>0,5 s</td><td>0,40 V</td><td>0,201 V/Hz</td></tr><tr><td>4 Hz</td><td>0,25 s</td><td>0,80 V</td><td>0,201 V/Hz</td></tr></table>

Doppelte Drehfrequenz – doppelte Spannung, halbe Periodendauer. Bei 2 Hz hast du außerdem die Windungszahl verglichen: 200 Windungen gaben 0,40 V, 400 Windungen 0,80 V.

Mit dem **Kommutator** statt der Schleifringe waren alle Bögen nach oben geklappt: Die Spannung wurde nie negativ, sie pulsierte nur zwischen null und Û.`,
    zh: `实验室里，一个 200 匝、面积 16 cm² 的矩形线圈放在 N 极和 S 极之间（B = 0.1 T）。线圈通过两个[[schleifring]]和碳刷接到示波器。转动手柄时你看到：电压变大，降到零，方向反过来，再重复——一条正弦曲线。在 1 Hz 时，一次振动要 T = 1 s，最大值是 Û = 0.20 V。线圈平面与磁场平行时电压最大。

然后你改变了转动频率（200 匝）：

<table><tr><th>f</th><th>T</th><th>Û</th><th>Û / f</th></tr><tr><td>1 Hz</td><td>1 s</td><td>0.20 V</td><td>0.201 V/Hz</td></tr><tr><td>2 Hz</td><td>0.5 s</td><td>0.40 V</td><td>0.201 V/Hz</td></tr><tr><td>4 Hz</td><td>0.25 s</td><td>0.80 V</td><td>0.201 V/Hz</td></tr></table>

转动频率加倍，电压加倍，周期减半。在 2 Hz 时你还比较了匝数：200 匝得到 0.40 V，400 匝得到 0.80 V。

用**换向器**代替滑环后，所有的弧线都翻到了上方：电压从不为负，只在零和 Û 之间脉动。`,
    en: `In the lab a rectangular coil with 200 turns and 16 cm² area stood between a north and a south pole (B = 0.1 T). Two [[schleifring]] contacts and carbon brushes connected it to an oscilloscope. Turning the crank, you saw: the voltage grows, falls to zero, reverses its direction and repeats – a sine curve. At 1 Hz one oscillation takes T = 1 s, and the highest value was Û = 0.20 V. The voltage was largest when the coil face was parallel to the field.

Then you changed the rotation frequency (200 turns):

<table><tr><th>f</th><th>T</th><th>Û</th><th>Û / f</th></tr><tr><td>1 Hz</td><td>1 s</td><td>0.20 V</td><td>0.201 V/Hz</td></tr><tr><td>2 Hz</td><td>0.5 s</td><td>0.40 V</td><td>0.201 V/Hz</td></tr><tr><td>4 Hz</td><td>0.25 s</td><td>0.80 V</td><td>0.201 V/Hz</td></tr></table>

Double the rotation frequency – double the voltage, half the period. At 2 Hz you also compared the number of turns: 200 turns gave 0.40 V, 400 turns 0.80 V.

With the **commutator** instead of the slip rings all the arches were flipped upwards: the voltage never became negative, it only pulsated between zero and Û.`
  },
  why: {
    de: `Die Spule hat zwei Stellungen, die du dir merken solltest. Steht ihre Fläche **quer** zum Feld, gehen die meisten Feldlinien hindurch: Der Fluss ist am größten. Steht sie **parallel** zum Feld, geht keine Feldlinie hindurch: Der Fluss ist null.

Die Spannung hängt aber nicht vom Fluss selbst ab, sondern davon, **wie schnell er sich ändert**. Zwischen den beiden Stellungen ändert sich der Fluss am schnellsten, wenn er gerade durch null geht – also bei paralleler Spule. Dort ist die Spannung am größten – ähnlich wie ein Kind auf der Schaukel in der Mitte am schnellsten ist, obwohl es dort am tiefsten hängt. Quer zum Feld erreicht der Fluss seinen Höchstwert und kehrt um; für einen Augenblick ändert er sich nicht, und die Spannung ist null. Nach einer halben Umdrehung durchdringt das Feld die Spule von der anderen Seite, die Spannung hat das umgekehrte Vorzeichen. Das ergibt die Sinuskurve. Wer sie als Bild im Kopf haben will: Die Kurve ist ein Abbild der Drehbewegung – nach einer ganzen Umdrehung ist sie genau einmal durchlaufen, darum gehören Drehfrequenz und Frequenz der Wechselspannung zusammen.

Warum steigt Û mit f? Bei doppelter Drehfrequenz läuft derselbe Flussverlauf in der halben Zeit ab, die Änderung ist doppelt so schnell. Mehr Windungen heißen: Jede Windung liefert ihren Teil, und die Teile addieren sich. Ein stärkeres Feld oder eine größere Fläche bedeuten mehr Fluss, der sich ändern kann.

Die Schleifringe schleifen dauernd am selben Anschluss und geben die Wechselspannung unverändert nach außen. Der Kommutator tauscht die Anschlüsse genau dann, wenn die Spannung ihr Vorzeichen wechselt. So bleibt die Richtung außen gleich – die Spannung pulsiert, ist aber keine konstante Gleichspannung.`,
    zh: `线圈有两个位置要记住。线圈平面与磁场**垂直**时，大部分磁感线穿过：磁通量最大。线圈平面与磁场**平行**时，没有磁感线穿过：磁通量为零。

但电压不取决于磁通量本身，而取决于它**变化得多快**。在两个位置之间，磁通量恰好经过零时变化最快——也就是线圈与磁场平行时。这时电压最大——就像秋千上的孩子在中间最快，尽管那里挂得最低。线圈与磁场垂直时，磁通量达到最大值然后反向；有一瞬间它不变化，电压为零。转过半圈后，磁场从另一面穿过线圈，电压的符号相反。这就形成了正弦曲线。你可以把曲线看作转动的图像：转完整整一圈，曲线恰好走完一遍，所以转动频率和交流电压的频率是一回事。

为什么 Û 随 f 增大？转动频率加倍时，同样的磁通变化过程只用一半的时间，变化快一倍。匝数多意味着每一匝都贡献一份，这些份相加。磁场更强或面积更大，意味着有更多的磁通量可以变化。

滑环始终接触同一个接线端，把交流电压原样传到外面。换向器恰好在电压改变符号的时刻交换接线。这样外面的方向保持不变——电压是脉动的，但不是恒定的直流电压。`,
    en: `The coil has two positions you should remember. When its face is **across** the field, most field lines pass through: the flux is greatest. When it is **parallel** to the field, no field line passes through: the flux is zero.

But the voltage does not depend on the flux itself, it depends on **how fast it changes**. Between the two positions the flux changes fastest just as it passes through zero – that is, with the coil parallel to the field. There the voltage is greatest – much as a child on a swing is fastest in the middle, although it hangs lowest there. Across the field the flux reaches its maximum and turns around; for a moment it does not change, and the voltage is zero. After half a turn the field passes through the coil from the other side, and the voltage has the opposite sign. That gives the sine curve. Think of the curve as a picture of the rotation: after one whole turn it has been run through exactly once, so the rotation frequency and the frequency of the alternating voltage belong together.

Why does Û rise with f? At double the rotation frequency the same flux pattern runs in half the time, so the change is twice as fast. More turns means each turn contributes its share, and the shares add up. A stronger field or a larger area means more flux that can change.

The slip rings keep rubbing on the same terminal and pass the alternating voltage on unchanged. The commutator swaps the connections exactly when the voltage changes sign. So the direction outside stays the same – the voltage pulsates, but it is not a constant direct voltage.`
  },
  formula: {
    intro: {
      de: 'Im Labor hast du Drehfrequenz und Windungszahl verändert und Proportionalität gefunden. B und A blieben fest; dass auch sie linear eingehen, folgt aus der Überlegung zum Fluss. Zusammen ergibt sich: Û ist proportional zu N, B, A und zur Winkelgeschwindigkeit ω der Spule. Die Formel gilt für ein gleichmäßiges Feld und eine Drehachse senkrecht zu den Feldlinien.',
      zh: '在实验室里你改变了转动频率和匝数，发现了正比关系。B 和 A 保持不变；它们同样成正比，则来自对磁通量的分析。合起来：Û 与 N、B、A 以及线圈的角速度 ω 都成正比。公式适用于均匀磁场、转轴垂直于磁感线的情形。',
      en: 'In the lab you changed the rotation frequency and the number of turns and found proportionality. B and A stayed fixed; that they enter linearly too follows from the reasoning about flux. Together: Û is proportional to N, B, A and to the angular velocity ω of the coil. The formula holds for a uniform field and an axis of rotation perpendicular to the field lines.'
    },
    eq: 'Û = N · B · A · ω   mit ω = 2π · f',
    read: {
      de: 'Scheitelwert gleich Windungszahl mal Flussdichte mal Fläche mal Winkelgeschwindigkeit. Die Periodendauer ist T = 1 / f.',
      zh: '峰值等于匝数乘磁感应强度乘面积乘角速度。周期为 T = 1 / f。',
      en: 'peak value equals number of turns times flux density times area times angular velocity. The period is T = 1 / f.'
    },
    symbols: [
      ['Û', { de: 'Scheitelwert der Spannung in Volt (V)', zh: '电压峰值，单位伏（V）', en: 'peak value of the voltage in volts (V)' }],
      ['N', { de: 'Windungszahl der Spule (ohne Einheit)', zh: '线圈匝数（无单位）', en: 'number of turns of the coil (no unit)' }],
      ['B', { de: 'magnetische Flussdichte in Tesla (T)', zh: '磁感应强度，单位特斯拉（T）', en: 'magnetic flux density in tesla (T)' }],
      ['A', { de: 'Fläche der Spule in m² (16 cm² = 0,0016 m²)', zh: '线圈面积，单位 m²（16 cm² = 0.0016 m²）', en: 'area of the coil in m² (16 cm² = 0.0016 m²)' }],
      ['ω', { de: 'Winkelgeschwindigkeit in 1/s; eine Umdrehung entspricht 2π', zh: '角速度，单位 1/s；转一圈对应 2π', en: 'angular velocity in 1/s; one turn corresponds to 2π' }],
      ['f', { de: 'Drehfrequenz in Hertz (Hz): Umdrehungen pro Sekunde', zh: '转动频率，单位赫兹（Hz）：每秒转数', en: 'rotation frequency in hertz (Hz): turns per second' }]
    ],
    example: {
      de: `Zuerst die Fläche in m² umrechnen: 16 cm² = 0,0016 m². Bei f = 2 Hz ist ω = 2π · 2 Hz ≈ 12,57 1/s.

Û = 200 · 0,1 T · 0,0016 m² · 12,57 1/s ≈ **0,40 V** – genau der Wert aus dem Labor.

Für 400 Windungen verdoppelt sich das Ergebnis: **0,80 V**.

Fürs Stromnetz gilt ein anderer Wert: Der [[effektivwert]] ist bei einer Sinusspannung Û / √2. Aus U<sub>eff</sub> = 230 V folgt Û = 230 V · √2 ≈ **325 V**. Bei 50 Hz ist T = 1 / 50 Hz = 0,02 s = 20 ms, und 100-mal pro Sekunde ist die Spannung kurz null.`,
      zh: `先把面积换成 m²：16 cm² = 0.0016 m²。f = 2 Hz 时 ω = 2π × 2 Hz ≈ 12.57 1/s。

Û = 200 × 0.1 T × 0.0016 m² × 12.57 1/s ≈ **0.40 V**——正是实验室里的值。

匝数为 400 时结果加倍：**0.80 V**。

电网的数值不同：正弦电压的[[effektivwert]]等于 Û / √2。由 U<sub>eff</sub> = 230 V 得 Û = 230 V × √2 ≈ **325 V**。50 Hz 时 T = 1 / 50 Hz = 0.02 s = 20 ms，每秒有 100 次电压短暂为零。`,
      en: `First convert the area to m²: 16 cm² = 0.0016 m². At f = 2 Hz, ω = 2π · 2 Hz ≈ 12.57 1/s.

Û = 200 · 0.1 T · 0.0016 m² · 12.57 1/s ≈ **0.40 V** – exactly the value from the lab.

For 400 turns the result doubles: **0.80 V**.

For the mains a different value applies: for a sine voltage the [[effektivwert]] is Û / √2. From U<sub>eff</sub> = 230 V follows Û = 230 V · √2 ≈ **325 V**. At 50 Hz, T = 1 / 50 Hz = 0.02 s = 20 ms, and 100 times a second the voltage is briefly zero.`
    },
    deeper: {
      de: 'Warum √2? Eine Lampe leuchtet nach der mittleren Leistung, und die ist proportional zu u². Bei u = Û · sin(ωt) ist der Mittelwert von sin² genau 1/2. Die Lampe verhält sich also wie an einer Gleichspannung U mit U² = Û² / 2, das heißt U = Û / √2 ≈ 0,707 · Û.',
      zh: '为什么是 √2？灯泡的亮度取决于平均功率，而功率与 u² 成正比。对 u = Û · sin(ωt)，sin² 的平均值恰好是 1/2。所以灯泡的表现就像接在直流电压 U 上，其中 U² = Û² / 2，即 U = Û / √2 ≈ 0.707 · Û。',
      en: 'Why √2? A lamp glows according to the average power, which is proportional to u². For u = Û · sin(ωt) the average of sin² is exactly 1/2. So the lamp behaves as on a direct voltage U with U² = Û² / 2, that is U = Û / √2 ≈ 0.707 · Û.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Spannung ist am größten, wenn die meisten Feldlinien durch die Spule gehen.“', zh: '“穿过线圈的磁感线最多时，电压最大。”', en: '"The voltage is largest when most field lines pass through the coil."' },
      fix: {
        de: 'Es kommt auf die **Änderung** des Flusses an, nicht auf seine Größe. Bei maximalem Fluss (Spule quer zum Feld) ist die Spannung null, bei paralleler Spule (Fluss null, aber am schnellsten wechselnd) ist sie am größten.',
        zh: '关键是磁通量的**变化**，不是它的大小。磁通量最大时（线圈与磁场垂直）电压为零；线圈与磁场平行时（磁通量为零，但变化最快）电压最大。',
        en: 'What counts is the **change** of the flux, not its size. At maximum flux (coil across the field) the voltage is zero; with the coil parallel to the field (flux zero but changing fastest) it is largest.'
      }
    },
    {
      claim: { de: '„Die Steckdose liefert 230 V als Höchstwert.“', zh: '“插座的 230 V 是最大值。”', en: '"The socket delivers 230 V as its peak value."' },
      fix: {
        de: '230 V ist der Effektivwert. Der Scheitelwert ist größer: Û = 230 V · √2 ≈ 325 V.',
        zh: '230 V 是有效值。峰值更大：Û = 230 V × √2 ≈ 325 V。',
        en: '230 V is the effective value. The peak value is larger: Û = 230 V · √2 ≈ 325 V.'
      }
    },
    {
      claim: { de: '„Mit dem Kommutator wird die Spannung konstant wie bei einer Batterie.“', zh: '“有了换向器，电压就像电池一样恒定。”', en: '"With the commutator the voltage becomes constant like a battery\'s."' },
      fix: {
        de: 'Sie behält nur ihre **Richtung**. Im Labor hast du gesehen, dass sie weiter zwischen null und Û pulsiert. Eine glatte Gleichspannung braucht zusätzliche Bauteile.',
        zh: '它只是保持**方向**不变。你在实验室里看到，电压仍在零和 Û 之间脉动。要得到平滑的直流电压，还需要其他元件。',
        en: 'It only keeps its **direction**. In the lab you saw that it still pulsates between zero and Û. A smooth direct voltage needs additional parts.'
      }
    },
    {
      claim: { de: '„Dreht man schneller, wird nur die Spannung größer.“', zh: '“转得更快，只是电压变大。”', en: '"Turn faster and only the voltage gets bigger."' },
      fix: {
        de: 'Auch die Periodendauer ändert sich: T = 1 / f. Bei 4 Hz dauert eine Schwingung nur 0,25 s statt 1 s. Die Wechselspannung schwingt schneller **und** höher.',
        zh: '周期也会变：T = 1 / f。4 Hz 时一次振动只要 0.25 s，而不是 1 s。交流电压既振荡得更快，**又**更高。',
        en: 'The period changes too: T = 1 / f. At 4 Hz one oscillation takes only 0.25 s instead of 1 s. The alternating voltage swings faster **and** higher.'
      }
    }
  ],
  life: {
    de: `**Fahrraddynamo:** Er dreht einen Magneten vor einer feststehenden Spule – das Prinzip ist dasselbe wie im Labor, nur dreht sich der Magnet statt der Spule. Fährst du schneller, wird die Spannung höher, und auch die Frequenz steigt – darum leuchtet die Lampe bei langsamer Fahrt schwächer.

**Kraftwerk:** Dampf-, Wasser- oder Windturbinen drehen riesige Generatoren. Meist dreht sich dort der Elektromagnet, und die Spulen stehen fest – so braucht man keine Schleifringe für die großen Ströme. Die Netzfrequenz von 50 Hz entspricht 50 Umdrehungen pro Sekunde bei einem Magnetpaar.

**Gleichstrom:** Eine Gleichstrommaschine wird mit einem Kommutator gebaut – als Generator wie als Motor. Der Kommutator macht die Spannung nicht kleiner oder größer, er sortiert nur die Richtung.

Wie Wind eine Turbine antreibt, die einen Generator dreht, untersuchst du in der nächsten Lektion: Die Windkraftanlage.`,
    zh: `**自行车发电机：**它让磁铁在固定线圈前转动——原理与实验室里的相同，只是转动的是磁铁而不是线圈。骑得越快，电压越高，频率也同时升高——所以慢骑时灯会更暗。

**发电厂：**蒸汽轮机、水轮机或风力涡轮机带动巨大的发电机。那里通常是电磁铁转动，线圈固定不动——这样大电流就不需要滑环。50 Hz 的电网频率对应于一对磁极每秒转 50 圈。

**直流电：**直流电机用换向器制造——作发电机和作电动机都是如此。换向器不会让电压变大或变小，它只是理顺方向。

风如何推动涡轮、再带动发电机，你将在下一课学习：风力发电机。`,
    en: `**Bicycle dynamo:** it turns a magnet in front of a fixed coil – the same principle as in the lab, only the magnet turns instead of the coil. Ride faster and the voltage rises, and the frequency rises too – so the lamp glows more weakly at slow speed.

**Power station:** steam, water or wind turbines drive huge generators. There it is usually the electromagnet that turns while the coils stay fixed – so the large currents need no slip rings. The mains frequency of 50 Hz corresponds to 50 turns per second with one pair of magnet poles.

**Direct current:** a DC machine is built with a commutator – as a generator and as a motor. The commutator does not make the voltage smaller or larger, it only sorts out the direction.

How wind drives a turbine that turns a generator is the topic of the next lesson: the wind turbine.`
  },
  quiz: [
    {
      q: { de: 'Ein Generator hat 200 Windungen und läuft mit 2 Hz, Û = 0,40 V. Dieselbe Spule dreht sich mit 4 Hz im selben Feld. Wie groß ist jetzt Û?', zh: '一台发电机有 200 匝，以 2 Hz 转动时 Û = 0.40 V。同一线圈在同一磁场中以 4 Hz 转动，现在 Û 是多少？', en: 'A generator has 200 turns and runs at 2 Hz, Û = 0.40 V. The same coil turns at 4 Hz in the same field. What is Û now?' },
      options: [
        { de: '0,80 V', zh: '0.80 V', en: '0.80 V' },
        { de: '0,20 V', zh: '0.20 V', en: '0.20 V' },
        { de: '0,40 V', zh: '0.40 V', en: '0.40 V' }
      ],
      answer: 0,
      explain: { de: 'Û ist proportional zu f. Doppelte Frequenz gibt doppeltes Û: 2 · 0,40 V = 0,80 V.', zh: 'Û 与 f 成正比。频率加倍，Û 也加倍：2 × 0.40 V = 0.80 V。', en: 'Û is proportional to f. Double the frequency gives double Û: 2 · 0.40 V = 0.80 V.' }
    },
    {
      q: { de: 'Wie lange dauert eine volle Schwingung der Netzspannung bei f = 50 Hz?', zh: '频率 f = 50 Hz 的电网电压，一次完整振动持续多久？', en: 'How long does one full oscillation of the mains voltage take at f = 50 Hz?' },
      options: [
        { de: '20 ms', zh: '20 ms', en: '20 ms' },
        { de: '50 ms', zh: '50 ms', en: '50 ms' },
        { de: '2 ms', zh: '2 ms', en: '2 ms' }
      ],
      answer: 0,
      explain: { de: 'T = 1 / f = 1 / 50 Hz = 0,02 s = 20 ms.', zh: 'T = 1 / f = 1 / 50 Hz = 0.02 s = 20 ms。', en: 'T = 1 / f = 1 / 50 Hz = 0.02 s = 20 ms.' }
    },
    {
      q: { de: 'Eine Wechselspannung hat den Effektivwert 12 V. Welchen Scheitelwert hat sie?', zh: '一个交流电压的有效值为 12 V，它的峰值是多少？', en: 'An alternating voltage has the effective value 12 V. What is its peak value?' },
      options: [
        { de: 'etwa 17 V', zh: '大约 17 V', en: 'about 17 V' },
        { de: '12 V', zh: '12 V', en: '12 V' },
        { de: 'etwa 8,5 V', zh: '大约 8.5 V', en: 'about 8.5 V' }
      ],
      answer: 0,
      explain: { de: 'Û = U<sub>eff</sub> · √2 = 12 V · 1,414 ≈ 17 V. Der Scheitelwert ist immer größer als der Effektivwert.', zh: 'Û = U<sub>eff</sub> × √2 = 12 V × 1.414 ≈ 17 V。峰值总是大于有效值。', en: 'Û = U<sub>eff</sub> · √2 = 12 V · 1.414 ≈ 17 V. The peak value is always larger than the effective value.' }
    }
  ],
  ledger: [
    { v: 0.20, calc: () => 200 * 0.1 * 0.0016 * 2 * Math.PI * 1, note: 'Uhat at 1 Hz, N = 200 (V)' },
    { v: 0.40, calc: () => 200 * 0.1 * 0.0016 * 2 * Math.PI * 2, note: 'Uhat at 2 Hz, N = 200 (V)' },
    { v: 0.80, calc: () => 200 * 0.1 * 0.0016 * 2 * Math.PI * 4, note: 'Uhat at 4 Hz, N = 200 (V)' },
    { v: 0.80, calc: () => 400 * 0.1 * 0.0016 * 2 * Math.PI * 2, note: 'Uhat at 2 Hz, N = 400 (V)' },
    { v: 0.201, calc: () => 200 * 0.1 * 0.0016 * 2 * Math.PI, note: 'Uhat / f in V/Hz' },
    { v: 0.0016, calc: () => 16e-4, note: '16 cm² in m²' },
    { v: 12.57, calc: () => 2 * Math.PI * 2, note: 'omega at 2 Hz in 1/s' },
    { v: 0.5, calc: () => 1 / 2, note: 'T at 2 Hz in s' },
    { v: 0.25, calc: () => 1 / 4, note: 'T at 4 Hz in s' },
    { v: 325, calc: () => 230 * Math.SQRT2, approx: true, note: 'peak of mains (V)' },
    { v: 0.02, calc: () => 1 / 50, note: 'T at 50 Hz in s' },
    { v: 20, calc: () => 1000 / 50, note: 'T at 50 Hz in ms' },
    { v: 100, calc: () => 2 * 50, note: 'zero crossings per second at 50 Hz' },
    { v: 0.707, calc: () => 1 / Math.SQRT2, approx: true, note: '1/sqrt2' },
    { v: 1.414, calc: () => Math.SQRT2, approx: true, note: 'sqrt2' },
    { v: 17, calc: () => 12 * Math.SQRT2, approx: true, note: 'quiz: peak for 12 V effective' },
    { v: 8.5, calc: () => 12 / Math.SQRT2, approx: true, note: 'quiz wrong option: 12/sqrt2' }
  ]
});
