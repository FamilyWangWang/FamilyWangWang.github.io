/* E-C12 · Wissen: Der Heißleiter als Feuermelder / 用作火灾报警器的热敏电阻 / The thermistor as a fire alarm */
const ntcR = t => 10 * Math.exp(3500 * (1 / (t + 273.15) - 1 / 298.15));
const ntcI = t => 9 / (ntcR(t) + 1);
const r1 = x => Math.round(x * 10) / 10;
const r2 = x => Math.round(x * 100) / 100;
Lab.deep({
  id: 'E-C12',
  lead: {
    de: 'Ein **Heißleiter** (NTC) ist ein Widerstand, der beim Erwärmen **kleiner** wird. Schaltet man ihn mit einem festen Widerstand an eine Batterie, wird aus „wärmer“ ein größerer Strom – und ein Bauteil kann ab einer bestimmten Stromstärke Alarm schlagen.',
    zh: '**热敏电阻**（NTC）是一种受热时电阻**变小**的电阻。把它和一个固定电阻串联接到电池上，“变热”就变成了电流变大——元件在电流达到某个值时就可以报警。',
    en: 'A **thermistor** (NTC) is a resistor whose resistance gets **smaller** when it is heated. Connected with a fixed resistor to a battery, "warmer" turns into a larger current – and a device can raise the alarm from a certain current on.'
  },
  seen: {
    de: `Der Aufbau im Labor: eine 9-V-Batterie, der Heißleiter und ein fester Widerstand von 1 kΩ hintereinander. Die Alarmglocke schlägt an, sobald die [[stromstaerke]] mindestens 2 mA erreicht. Mit dem Regler „Temperatur am Fühler“ hast du den Heißleiter in Schritten von 10 °C erwärmt. Das Labor zeigt R und I an:

<table><tr><th>Temperatur</th><th>R des Heißleiters</th><th>Stromstärke I</th><th>Glocke</th></tr><tr><td>20 °C</td><td>12,2 kΩ</td><td>0,68 mA</td><td>kein Alarm</td></tr><tr><td>30 °C</td><td>8,2 kΩ</td><td>0,97 mA</td><td>kein Alarm</td></tr><tr><td>40 °C</td><td>5,7 kΩ</td><td>1,34 mA</td><td>kein Alarm</td></tr><tr><td>50 °C</td><td>4 kΩ</td><td>1,79 mA</td><td>kein Alarm</td></tr><tr><td>60 °C</td><td>2,9 kΩ</td><td>2,30 mA</td><td>ALARM</td></tr><tr><td>70 °C</td><td>2,1 kΩ</td><td>2,86 mA</td><td>ALARM</td></tr><tr><td>80 °C</td><td>1,6 kΩ</td><td>3,45 mA</td><td>ALARM</td></tr></table>

Der Alarm kommt also zwischen 50 °C und 60 °C – in deinen 10-°C-Schritten bei **60 °C**. Schon bei 20 °C fließen 0,68 mA; der Strom wird nicht erst beim Alarm „eingeschaltet“, er wächst die ganze Zeit.

Beim zweiten Auftrag hast du gesehen: Bei 40 °C sind es 5,7 kΩ, also weniger als die Hälfte von 12,2 kΩ. Dafür genügten 20 K Erwärmung.`,
    zh: `实验室里的电路：一节 9 V 电池、热敏电阻和一个 1 kΩ 的固定电阻串联。只要[[stromstaerke]]达到至少 2 mA，报警铃就响。你用“传感器处的温度”调节器，以 10 °C 为一档给热敏电阻加热。实验室显示 R 和 I：

<table><tr><th>温度</th><th>热敏电阻的 R</th><th>电流 I</th><th>报警铃</th></tr><tr><td>20 °C</td><td>12.2 kΩ</td><td>0.68 mA</td><td>不报警</td></tr><tr><td>30 °C</td><td>8.2 kΩ</td><td>0.97 mA</td><td>不报警</td></tr><tr><td>40 °C</td><td>5.7 kΩ</td><td>1.34 mA</td><td>不报警</td></tr><tr><td>50 °C</td><td>4 kΩ</td><td>1.79 mA</td><td>不报警</td></tr><tr><td>60 °C</td><td>2.9 kΩ</td><td>2.30 mA</td><td>报警</td></tr><tr><td>70 °C</td><td>2.1 kΩ</td><td>2.86 mA</td><td>报警</td></tr><tr><td>80 °C</td><td>1.6 kΩ</td><td>3.45 mA</td><td>报警</td></tr></table>

所以报警出现在 50 °C 和 60 °C 之间——按你的 10 °C 一档，是在 **60 °C**。20 °C 时就已经有 0.68 mA 的电流；电流不是到报警时才“接通”的，而是一直在增大。

第二个任务里你看到：40 °C 时是 5.7 kΩ，不到 12.2 kΩ 的一半。只需升温 20 K。`,
    en: `The setup in the lab: a 9 V battery, the thermistor and a fixed 1 kΩ resistor in a row. The alarm bell rings as soon as the [[stromstaerke|current]] reaches at least 2 mA. With the "Temperature at the sensor" control you heated the thermistor in steps of 10 °C. The lab shows R and I:

<table><tr><th>Temperature</th><th>R of the thermistor</th><th>Current I</th><th>Bell</th></tr><tr><td>20 °C</td><td>12.2 kΩ</td><td>0.68 mA</td><td>no alarm</td></tr><tr><td>30 °C</td><td>8.2 kΩ</td><td>0.97 mA</td><td>no alarm</td></tr><tr><td>40 °C</td><td>5.7 kΩ</td><td>1.34 mA</td><td>no alarm</td></tr><tr><td>50 °C</td><td>4 kΩ</td><td>1.79 mA</td><td>no alarm</td></tr><tr><td>60 °C</td><td>2.9 kΩ</td><td>2.30 mA</td><td>ALARM</td></tr><tr><td>70 °C</td><td>2.1 kΩ</td><td>2.86 mA</td><td>ALARM</td></tr><tr><td>80 °C</td><td>1.6 kΩ</td><td>3.45 mA</td><td>ALARM</td></tr></table>

So the alarm comes between 50 °C and 60 °C – in your steps of 10 °C at **60 °C**. Even at 20 °C 0.68 mA flow; the current is not "switched on" at the alarm, it grows all the time.

In the second task you saw: at 40 °C it is 5.7 kΩ, less than half of 12.2 kΩ. Only 20 K of warming was needed.`
  },
  why: {
    de: `Im Halbleitermaterial des Heißleiters sind bei Kälte nur wenige Ladungsträger frei beweglich; die meisten sitzen fest an ihren Atomen. Wird es wärmer, bekommen mehr von ihnen genug Energie, sich zu lösen. Mehr bewegliche Ladungsträger bedeuten: Der Strom findet mehr „Fahrer“, der [[widerstand|elektrische Widerstand]] sinkt.

Bei einem Metall ist es umgekehrt: Dort sind die Elektronen immer frei, aber die Atome schwingen bei Wärme stärker und stoßen die Elektronen öfter an. Der Widerstand steigt. Metalle heißen deshalb Kaltleiter, der Heißleiter leitet **heiß** besser.

Warum braucht die Schaltung noch den festen 1-kΩ-Widerstand? Beide hängen in Reihe an den 9 V, ihre Widerstände addieren sich. Ohne den festen Widerstand ginge der Gesamtwiderstand bei hoher Temperatur gegen null und der Strom würde sehr groß. Mit ihm kann der Strom höchstens 9 V : 1 kΩ = 9 mA erreichen.

Die Schwelle: Bei 2 mA muss der Gesamtwiderstand 9 V : 2 mA = 4,5 kΩ sein. Davon gehören 1 kΩ dem festen Widerstand, also muss der Heißleiter auf **3,5 kΩ** oder weniger fallen. Bei 50 °C hat er noch 4,0 kΩ, bei 60 °C nur 2,9 kΩ – dazwischen wird die Schwelle gekreuzt.

Die Kurve ist keine Gerade: Von 20 °C auf 30 °C sinkt R um 4,0 kΩ, von 70 °C auf 80 °C nur noch um 0,5 kΩ. Am Anfang reagiert der Heißleiter also besonders kräftig auf Temperaturänderungen.`,
    zh: `热敏电阻的半导体材料在低温时，只有很少的载流子能自由移动，大多数被束缚在原子上。温度升高，更多载流子获得足够的能量挣脱出来。可移动的载流子多了，电流就有了更多“搬运者”，[[widerstand]]就变小。

金属正好相反：那里的电子始终是自由的，但温度升高时原子振动得更厉害，更频繁地撞到电子，电阻变大。所以金属叫“正温度系数导体”，而热敏电阻是**热**的时候导电更好。

电路里为什么还要那个 1 kΩ 的固定电阻？两者串联在 9 V 上，电阻相加。没有固定电阻，高温时总电阻会趋近于零，电流会变得非常大。有了它，电流最多只能达到 9 V ÷ 1 kΩ = 9 mA。

阈值：电流为 2 mA 时，总电阻必须是 9 V ÷ 2 mA = 4.5 kΩ。其中 1 kΩ 属于固定电阻，所以热敏电阻必须降到 **3.5 kΩ** 或更低。50 °C 时它还有 4.0 kΩ，60 °C 时只有 2.9 kΩ——阈值就在这两者之间被越过。

曲线不是直线：从 20 °C 到 30 °C，R 减小 4.0 kΩ；从 70 °C 到 80 °C，只减小 0.5 kΩ。所以一开始热敏电阻对温度变化的反应特别强烈。`,
    en: `In the semiconductor material of the thermistor only a few charge carriers are free to move when it is cold; most sit tightly at their atoms. When it gets warmer, more of them get enough energy to break free. More mobile charge carriers mean: the current finds more "carriers", and the [[widerstand|resistance]] falls.

In a metal it is the other way round: there the electrons are always free, but with heat the atoms vibrate harder and bump into the electrons more often. The resistance rises. Metals are therefore called PTC conductors; the thermistor conducts better when **hot**.

Why does the circuit also need the fixed 1 kΩ resistor? Both sit in series on the 9 V, their resistances add up. Without the fixed resistor the total resistance would head for zero at high temperature and the current would become very large. With it the current can reach at most 9 V : 1 kΩ = 9 mA.

The threshold: at 2 mA the total resistance must be 9 V : 2 mA = 4.5 kΩ. 1 kΩ of that belongs to the fixed resistor, so the thermistor must fall to **3.5 kΩ** or less. At 50 °C it still has 4.0 kΩ, at 60 °C only 2.9 kΩ – the threshold is crossed in between.

The curve is not a straight line: from 20 °C to 30 °C R falls by 4.0 kΩ, from 70 °C to 80 °C only by 0.5 kΩ. At the start the thermistor reacts especially strongly to changes in temperature.`
  },
  formula: {
    intro: {
      de: 'Es gilt das [[ohmsches_gesetz|ohmsche Gesetz]] für die ganze Reihenschaltung. Der Gesamtwiderstand ist die Summe aus Heißleiter und festem Widerstand.',
      zh: '整个串联电路适用[[ohmsches_gesetz]]。总电阻是热敏电阻与固定电阻之和。',
      en: "[[ohmsches_gesetz|Ohm's law]] applies to the whole series circuit. The total resistance is the sum of thermistor and fixed resistor."
    },
    eq: 'I = U / (R_NTC + R_V)',
    read: {
      de: 'Stromstärke gleich Spannung durch die Summe aus Heißleiter-Widerstand und Vorwiderstand. Mit U in V und R in kΩ kommt I in mA heraus.',
      zh: '电流等于电压除以热敏电阻与串联电阻之和。U 用 V、R 用 kΩ 时，I 的单位是 mA。',
      en: 'current equals voltage divided by the sum of thermistor resistance and series resistor. With U in V and R in kΩ you get I in mA.'
    },
    symbols: [
      ['I', { de: 'Stromstärke in Milliampere (mA)', zh: '电流，单位毫安（mA）', en: 'current in milliamperes (mA)' }],
      ['U', { de: 'Spannung der Batterie, hier 9 V', zh: '电池电压，这里是 9 V', en: 'battery voltage, here 9 V' }],
      ['R_NTC', { de: 'Widerstand des Heißleiters in Kiloohm (kΩ), hängt von der Temperatur ab', zh: '热敏电阻的阻值，单位千欧（kΩ），随温度变化', en: 'resistance of the thermistor in kilohms (kΩ), depends on the temperature' }],
      ['R_V', { de: 'fester Widerstand in Reihe, hier 1 kΩ', zh: '串联的固定电阻，这里是 1 kΩ', en: 'fixed series resistor, here 1 kΩ' }]
    ],
    example: {
      de: `Bei 50 °C: R_NTC ≈ 4,0 kΩ, Gesamtwiderstand 5,0 kΩ, also I = 9 V : 5,0 kΩ ≈ **1,8 mA**. Das Labor zeigt 1,79 mA, weil es mit dem ungerundeten Widerstand rechnet. Das ist unter 2 mA: kein Alarm.

Bei 60 °C: R_NTC ≈ 2,9 kΩ, Gesamtwiderstand 3,9 kΩ, also I = 9 V : 3,9 kΩ ≈ **2,3 mA**. Das ist über 2 mA: Alarm.

Spannung am festen Widerstand genau an der Schwelle: U = 2 mA · 1 kΩ = **2 V**. Der Heißleiter bekommt dann die restlichen **7 V**. Sinkt sein Widerstand weiter, wandert mehr Spannung auf den festen Widerstand.`,
      zh: `50 °C 时：R_NTC ≈ 4.0 kΩ，总电阻 5.0 kΩ，所以 I = 9 V ÷ 5.0 kΩ ≈ **1.8 mA**。实验室显示 1.79 mA，因为它用的是未取整的电阻值。这低于 2 mA：不报警。

60 °C 时：R_NTC ≈ 2.9 kΩ，总电阻 3.9 kΩ，所以 I = 9 V ÷ 3.9 kΩ ≈ **2.3 mA**。这高于 2 mA：报警。

恰好在阈值时固定电阻上的电压：U = 2 mA · 1 kΩ = **2 V**。热敏电阻得到剩下的 **7 V**。它的电阻继续变小，就有更多电压转移到固定电阻上。`,
      en: `At 50 °C: R_NTC ≈ 4.0 kΩ, total resistance 5.0 kΩ, so I = 9 V : 5.0 kΩ ≈ **1.8 mA**. The lab shows 1.79 mA because it calculates with the unrounded resistance. That is below 2 mA: no alarm.

At 60 °C: R_NTC ≈ 2.9 kΩ, total resistance 3.9 kΩ, so I = 9 V : 3.9 kΩ ≈ **2.3 mA**. That is above 2 mA: alarm.

Voltage across the fixed resistor exactly at the threshold: U = 2 mA · 1 kΩ = **2 V**. The thermistor then gets the remaining **7 V**. If its resistance falls further, more voltage moves to the fixed resistor.`
    },
    deeper: {
      de: 'Der Heißleiter im Labor folgt dem Modell R(T) = 10 kΩ · e^(3500 · (1/T − 1/298,15)) mit T in Kelvin (T = Celsius + 273,15). Bei 25 °C hat er genau 10 kΩ. Die Temperatur steht im Exponenten, deshalb fällt R zuerst steil und dann immer flacher – wie die Kurve im Labor.',
      zh: '实验室里的热敏电阻遵循模型 R(T) = 10 kΩ · e^(3500 · (1/T − 1/298.15))，T 为开尔文温度（T = 摄氏温度 + 273.15）。25 °C 时它恰好是 10 kΩ。温度在指数里，所以 R 先陡峭下降，然后越来越平缓——就像实验室里的曲线。',
      en: 'The thermistor in the lab follows the model R(T) = 10 kΩ · e^(3500 · (1/T − 1/298.15)) with T in kelvin (T = Celsius + 273.15). At 25 °C it is exactly 10 kΩ. The temperature is in the exponent, so R falls steeply at first and then ever more gently – like the curve in the lab.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Erwärmen werden alle Leiter schlechter.“', zh: '“所有导体受热后导电都会变差。”', en: '"When heated, all conductors get worse."' },
      fix: {
        de: 'Das gilt für Metalle, etwa den Draht einer Glühlampe: Ihr Widerstand steigt mit der Temperatur. Der Heißleiter besteht aus einem Halbleiter und verhält sich umgekehrt: Bei Wärme sinkt sein Widerstand.',
        zh: '这只适用于金属，例如灯泡里的灯丝：它们的电阻随温度升高。热敏电阻由半导体制成，情况相反：受热时电阻减小。',
        en: 'That holds for metals, such as the wire of a light bulb: their resistance rises with temperature. The thermistor is made of a semiconductor and behaves the other way round: its resistance falls when it is warm.'
      }
    },
    {
      claim: { de: '„Unter 60 °C fließt gar kein Strom.“', zh: '“60 °C 以下根本没有电流。”', en: '"Below 60 °C no current flows at all."' },
      fix: {
        de: 'Der Stromkreis ist geschlossen, es fließt immer Strom: 0,68 mA bei 20 °C, 1,79 mA bei 50 °C. Nur die Glocke braucht mindestens 2 mA. Der Alarm ist eine Schwelle, nicht der Beginn des Stroms.',
        zh: '电路是闭合的，始终有电流：20 °C 时 0.68 mA，50 °C 时 1.79 mA。只是报警铃需要至少 2 mA。报警是一个阈值，不是电流的开始。',
        en: 'The circuit is closed, current always flows: 0.68 mA at 20 °C, 1.79 mA at 50 °C. Only the bell needs at least 2 mA. The alarm is a threshold, not the start of the current.'
      }
    },
    {
      claim: { de: '„Bei doppelter Temperatur ist der Widerstand halb so groß.“', zh: '“温度加倍，电阻就减半。”', en: '"At double the temperature the resistance is half as large."' },
      fix: {
        de: 'So einfach ist der Zusammenhang nicht. Die Kurve ist keine Gerade, und eine Verdopplung der Celsius-Zahl hat ohnehin keine physikalische Bedeutung. Im Labor: 20 K mehr (20 °C → 40 °C) senken R von 12,2 kΩ auf 5,7 kΩ; die nächsten 20 K senken R nur noch um 2,8 kΩ auf 2,9 kΩ.',
        zh: '关系没有这么简单。曲线不是直线，而且摄氏温度数值加倍本身就没有物理意义。在实验室里：多升 20 K（20 °C → 40 °C）使 R 从 12.2 kΩ 降到 5.7 kΩ；再升 20 K，R 只再降 2.8 kΩ，到 2.9 kΩ。',
        en: 'The relation is not that simple. The curve is not a straight line, and doubling a Celsius number has no physical meaning anyway. In the lab: 20 K more (20 °C → 40 °C) lowers R from 12.2 kΩ to 5.7 kΩ; the next 20 K lower R by only 2.8 kΩ to 2.9 kΩ.'
      }
    },
    {
      claim: { de: '„Der Strom wächst, weil die Batterie bei Hitze mehr Spannung liefert.“', zh: '“电流变大，是因为电池在热的时候提供更高的电压。”', en: '"The current grows because the battery supplies more voltage when it is hot."' },
      fix: {
        de: 'Im Experiment bleibt die Spannung bei 9 V. Der Strom wächst allein, weil der Widerstand des Heißleiters sinkt: I = U : R_gesamt mit gleichem U und kleinerem R.',
        zh: '在实验里电压始终是 9 V。电流变大仅仅是因为热敏电阻的电阻变小：I = U ÷ R总，U 不变，R 变小。',
        en: 'In the experiment the voltage stays at 9 V. The current grows only because the thermistor’s resistance falls: I = U : R_total with the same U and a smaller R.'
      }
    }
  ],
  life: {
    de: `**Wärmemelder:** Der Aufbau im Labor ist das Prinzip eines Wärmemelders: Ein Heißleiter, ein fester Widerstand und eine Schaltung, die auf einen bestimmten Strom reagiert. Rauchmelder in Wohnungen arbeiten meist anders: Sie reagieren auf Rauch, nicht auf Temperatur.

**Thermometer und Sensoren:** Aus dem Widerstand lässt sich die Temperatur ablesen. Heißleiter dienen deshalb als Temperaturfühler, zum Beispiel in vielen digitalen Fieberthermometern oder im Kühlwasser-Sensor eines Automotors.

**Spannung teilen:** Heißleiter und fester Widerstand teilen sich die 9 V. Beim Alarm liegen 2 V am festen Widerstand und 7 V am Heißleiter. Dieses Aufteilen ist ein eigenes Prinzip, der [[spannungsteiler]] – das ist das Thema der nächsten Stunde, „Der Spannungsteiler: Dimmer und Lautstärkeregler“.`,
    zh: `**热报警器：** 实验室里的电路就是热报警器的原理：一个热敏电阻、一个固定电阻，再加一个对特定电流作出反应的电路。住宅里的烟雾报警器大多以别的方式工作：它们对烟雾作出反应，而不是对温度。

**温度计与传感器：** 从电阻可以读出温度。所以热敏电阻被用作温度传感器，例如在许多数字体温计里，或汽车发动机的冷却水传感器里。

**分压：** 热敏电阻和固定电阻分享这 9 V。报警时固定电阻上是 2 V，热敏电阻上是 7 V。这种分配本身是一个独立的原理，叫[[spannungsteiler]]——这正是下一课的主题：“分压器：调光器与音量调节”。`,
    en: `**Heat detector:** the setup in the lab is the principle of a heat detector: a thermistor, a fixed resistor and a circuit that reacts to a certain current. Smoke detectors in homes mostly work differently: they react to smoke, not to temperature.

**Thermometers and sensors:** from the resistance you can read off the temperature. Thermistors are therefore used as temperature sensors, for example in many digital fever thermometers or in the coolant sensor of a car engine.

**Sharing voltage:** thermistor and fixed resistor share the 9 V. At the alarm 2 V lie across the fixed resistor and 7 V across the thermistor. This sharing is a principle of its own, the [[spannungsteiler|voltage divider]] – the topic of the next lesson, "The voltage divider: dimmers and volume controls".`
  },
  quiz: [
    {
      q: { de: 'Der Melder aus dem Labor (9 V, Heißleiter in Reihe mit 1 kΩ) zeigt bei 70 °C R ≈ 2,1 kΩ. Welche Stromstärke fließt ungefähr?', zh: '实验室里的报警器（9 V，热敏电阻与 1 kΩ 串联）在 70 °C 时显示 R ≈ 2.1 kΩ。大约有多大电流？', en: 'The detector from the lab (9 V, thermistor in series with 1 kΩ) shows R ≈ 2.1 kΩ at 70 °C. About what current flows?' },
      options: [
        { de: 'etwa 2,9 mA', zh: '约 2.9 mA', en: 'about 2.9 mA' },
        { de: 'etwa 0,7 mA', zh: '约 0.7 mA', en: 'about 0.7 mA' },
        { de: 'etwa 4,3 mA', zh: '约 4.3 mA', en: 'about 4.3 mA' },
        { de: 'etwa 9 mA', zh: '约 9 mA', en: 'about 9 mA' }
      ],
      answer: 0,
      explain: { de: 'Gesamtwiderstand 2,1 kΩ + 1 kΩ = 3,1 kΩ, also I = 9 V : 3,1 kΩ ≈ 2,9 mA (Anzeige im Labor: 2,86 mA). 4,3 mA käme heraus, wenn man den festen Widerstand vergisst (9 V : 2,1 kΩ); 9 mA gäbe es nur bei 0 kΩ am Heißleiter.', zh: '总电阻 2.1 kΩ + 1 kΩ = 3.1 kΩ，所以 I = 9 V ÷ 3.1 kΩ ≈ 2.9 mA（实验室显示：2.86 mA）。忘了固定电阻（9 V ÷ 2.1 kΩ）才会得到 4.3 mA；只有热敏电阻为 0 kΩ 时才会有 9 mA。', en: 'Total resistance 2.1 kΩ + 1 kΩ = 3.1 kΩ, so I = 9 V : 3.1 kΩ ≈ 2.9 mA (lab display: 2.86 mA). You get 4.3 mA if you forget the fixed resistor (9 V : 2.1 kΩ); 9 mA would only occur with 0 kΩ at the thermistor.' }
    },
    {
      q: { de: 'In derselben Schaltung (9 V, 1 kΩ in Reihe, Alarm ab 2 mA) hat der Heißleiter gerade 3 kΩ. Was geschieht?', zh: '在同一个电路中（9 V，串联 1 kΩ，电流 ≥ 2 mA 时报警），热敏电阻此刻是 3 kΩ。会怎样？', en: 'In the same circuit (9 V, 1 kΩ in series, alarm from 2 mA) the thermistor has just 3 kΩ. What happens?' },
      options: [
        { de: 'Alarm: I = 9 V : 4 kΩ = 2,25 mA ist größer als 2 mA.', zh: '报警：I = 9 V ÷ 4 kΩ = 2.25 mA，大于 2 mA。', en: 'Alarm: I = 9 V : 4 kΩ = 2.25 mA is more than 2 mA.' },
        { de: 'Kein Alarm: 3 kΩ ist größer als 1 kΩ.', zh: '不报警：3 kΩ 大于 1 kΩ。', en: 'No alarm: 3 kΩ is larger than 1 kΩ.' },
        { de: 'Kein Alarm: I = 9 V : 4 kΩ = 2,25 mA ist kleiner als 2 mA.', zh: '不报警：I = 9 V ÷ 4 kΩ = 2.25 mA，小于 2 mA。', en: 'No alarm: I = 9 V : 4 kΩ = 2.25 mA is less than 2 mA.' }
      ],
      answer: 0,
      explain: { de: 'Die Schwelle liegt bei 3,5 kΩ am Heißleiter. 3 kΩ liegt darunter, der Strom beträgt 2,25 mA und die Glocke schlägt an. Der Vergleich der beiden Widerstände miteinander sagt nichts über den Alarm; entscheidend ist der Strom.', zh: '阈值在热敏电阻为 3.5 kΩ 处。3 kΩ 低于它，电流为 2.25 mA，铃就响。把两个电阻互相比较，对报警没有说明；起决定作用的是电流。', en: 'The threshold is at 3.5 kΩ for the thermistor. 3 kΩ is below it, the current is 2.25 mA and the bell rings. Comparing the two resistances with each other says nothing about the alarm; the current decides.' }
    },
    {
      q: { de: 'Rechenaufgabe (das Labor kann den festen Widerstand nicht ändern): Denke dir die Schaltung mit 9 V, Alarm ab 2 mA, aber mit 2 kΩ statt 1 kΩ als festem Widerstand. Der Heißleiter verhält sich wie im Labor: 50 °C 4,0 kΩ, 60 °C 2,9 kΩ, 70 °C 2,1 kΩ. Ab welcher Temperatur (in 10-°C-Schritten) schlägt der Melder an?', zh: '计算题（实验室不能更改固定电阻）：设想 9 V、电流 ≥ 2 mA 时报警的电路，但固定电阻是 2 kΩ 而不是 1 kΩ。热敏电阻与实验室中一样：50 °C 时 4.0 kΩ，60 °C 时 2.9 kΩ，70 °C 时 2.1 kΩ。报警器从哪个温度（每档 10 °C）开始报警？', en: 'Calculation task (the lab cannot change the fixed resistor): imagine the circuit with 9 V, alarm from 2 mA, but with 2 kΩ instead of 1 kΩ as the fixed resistor. The thermistor behaves as in the lab: 4.0 kΩ at 50 °C, 2.9 kΩ at 60 °C, 2.1 kΩ at 70 °C. From which temperature (in steps of 10 °C) does the detector raise the alarm?' },
      options: [
        { de: 'ab 70 °C', zh: '从 70 °C 起', en: 'from 70 °C' },
        { de: 'ab 60 °C', zh: '从 60 °C 起', en: 'from 60 °C' },
        { de: 'ab 50 °C', zh: '从 50 °C 起', en: 'from 50 °C' }
      ],
      answer: 0,
      explain: { de: 'Gesamtwiderstand bei 2 mA: 4,5 kΩ, davon 2 kΩ fest, also muss der Heißleiter höchstens 2,5 kΩ haben. Bei 50 °C (4,0 kΩ) und 60 °C (2,9 kΩ) ist das nicht erreicht, bei 70 °C (2,1 kΩ) schon. Ein größerer Vorwiderstand macht den Melder also weniger empfindlich.', zh: '2 mA 时的总电阻是 4.5 kΩ，其中 2 kΩ 是固定的，所以热敏电阻最多可以有 2.5 kΩ。50 °C（4.0 kΩ）和 60 °C（2.9 kΩ）时都没有达到，70 °C（2.1 kΩ）时达到了。更大的串联电阻使报警器不那么灵敏。', en: 'Total resistance at 2 mA: 4.5 kΩ, of which 2 kΩ are fixed, so the thermistor may have at most 2.5 kΩ. At 50 °C (4.0 kΩ) and 60 °C (2.9 kΩ) that is not reached, at 70 °C (2.1 kΩ) it is. A larger series resistor makes the detector less sensitive.' }
    }
  ],
  ledger: [
    { v: 12.2, calc: () => r1(ntcR(20)), note: 'R at 20 °C in kΩ (1 decimal)' },
    { v: 0.68, calc: () => r2(ntcI(20)), note: 'I at 20 °C in mA' },
    { v: 8.2, calc: () => r1(ntcR(30)), note: 'R at 30 °C' },
    { v: 0.97, calc: () => r2(ntcI(30)), note: 'I at 30 °C' },
    { v: 5.7, calc: () => r1(ntcR(40)), note: 'R at 40 °C' },
    { v: 1.34, calc: () => r2(ntcI(40)), note: 'I at 40 °C' },
    { v: 4.0, calc: () => r1(ntcR(50)), note: 'R at 50 °C' },
    { v: 1.79, calc: () => r2(ntcI(50)), note: 'I at 50 °C' },
    { v: 2.9, calc: () => r1(ntcR(60)), note: 'R at 60 °C' },
    { v: 2.30, calc: () => r2(ntcI(60)), note: 'I at 60 °C' },
    { v: 2.1, calc: () => r1(ntcR(70)), note: 'R at 70 °C' },
    { v: 2.86, calc: () => r2(ntcI(70)), note: 'I at 70 °C' },
    { v: 1.6, calc: () => r1(ntcR(80)), note: 'R at 80 °C' },
    { v: 3.45, calc: () => r2(ntcI(80)), note: 'I at 80 °C' },
    { v: 9, calc: () => 9 / 1, note: 'max current in mA with 1 kΩ only' },
    { v: 4.5, calc: () => 9 / 2, note: 'total R at 2 mA in kΩ' },
    { v: 3.5, calc: () => 9 / 2 - 1, note: 'NTC R at threshold in kΩ' },
    { v: 5.0, calc: () => r1(ntcR(50)) + 1, note: 'total R at 50 °C' },
    { v: 1.8, calc: () => r1(9 / (r1(ntcR(50)) + 1)), note: 'I at 50 °C from rounded R' },
    { v: 3.9, calc: () => r1(ntcR(60)) + 1, note: 'total R at 60 °C' },
    { v: 2.3, calc: () => r1(9 / (r1(ntcR(60)) + 1)), note: 'I at 60 °C from rounded R' },
    { v: 2, calc: () => 2 * 1, note: 'voltage at 1 kΩ at threshold in V' },
    { v: 7, calc: () => 9 - 2, note: 'voltage at thermistor at threshold in V' },
    { v: 0.5, calc: () => r1(ntcR(70) - ntcR(80)), note: 'R drop 70→80 °C in kΩ' },
    { v: 4.0, calc: () => r1(r1(ntcR(20)) - r1(ntcR(30))), note: 'R drop 20→30 °C in kΩ' },
    { v: 2.8, calc: () => r1(ntcR(40) - ntcR(60)), note: 'R drop 40→60 °C in kΩ' },
    { v: 10, calc: () => ntcR(25), note: 'R at 25 °C in kΩ' },
    { v: 3.1, calc: () => r1(r1(ntcR(70)) + 1), note: 'quiz 1: total R at 70 °C' },
    { v: 4.3, calc: () => r1(9 / r1(ntcR(70))), note: 'quiz 1: wrong, without fixed resistor' },
    { v: 0.7, calc: () => r1(ntcI(20)), note: 'quiz 1: wrong option, current at 20 °C rounded' },
    { v: 2.25, calc: () => 9 / 4, note: 'quiz 2: I with 3 kΩ' },
    { v: 4, calc: () => 3 + 1, note: 'quiz 2: total R in kΩ' },
    { v: 2.5, calc: () => 9 / 2 - 2, note: 'quiz 3: max NTC R with 2 kΩ' }
  ]
});
