/* E-C01 · Wissen: Elektrische Leistung und Energie / 电功率与电能 / Electric power and energy */
Lab.deep({
  id: 'E-C01',
  lead: {
    de: 'Die [[leistung]] P sagt, wie viel elektrische Energie ein Gerät in jeder Sekunde umsetzt. Sie ergibt sich aus Spannung und Stromstärke: **P = U · I**. Wie viel Energie insgesamt zusammenkommt, hängt auch von der Zeit ab: **E = P · t**.',
    zh: '[[leistung]] P 表示用电器每秒转化多少电能。它由电压和电流得到：**P = U · I**。总共转化多少能量，还与时间有关：**E = P · t**。',
    en: 'The [[leistung]] P tells how much electrical energy a device converts every second. It follows from voltage and current: **P = U · I**. How much energy adds up in total also depends on the time: **E = P · t**.'
  },
  seen: {
    de: `Auf den Lampen standen die [[nennwerte]], z. B. 12 V / 1,2 W. Du hast die Lampen bei 12 V eingebaut, den Strom am Amperemeter abgelesen und Spannung mal Stromstärke gerechnet:

<table><tr><th>Bauteil</th><th>U</th><th>I</th><th>U · I</th></tr><tr><td>Lampe 12 V / 1,2 W</td><td>12 V</td><td>100 mA</td><td>1,2 W</td></tr><tr><td>Lampe 12 V / 3 W</td><td>12 V</td><td>250 mA</td><td>3 W</td></tr><tr><td>Widerstand 50 Ω</td><td>6 V</td><td>120 mA</td><td>0,72 W</td></tr><tr><td>Widerstand 50 Ω</td><td>12 V</td><td>240 mA</td><td>2,88 W</td></tr></table>

Bei den Lampen kam genau die aufgedruckte Leistung heraus, und die 3-W-Lampe leuchtete heller. Beim Widerstand hast du die Spannung verdoppelt: Der Strom wurde doppelt so groß, die Leistung aber **viermal** so groß (0,72 W → 2,88 W).

Dann steckte die Lampe 6 V / 3 W im Halter. Bei 6 V fließen 500 mA, also 3 W. Bei 8 V waren es schon 585,7 mA und 4,69 W. Bei 9 V schmolz der Glühdraht durch, und der Strom fiel auf 0.

Zuletzt lief die Stoppuhr. Der Zähler addiert E = U · I · t auf: Bei der 3-W-Lampe zeigte er nach 10 s etwa 30 J (3 J in jeder Sekunde), nach 20 s etwa 60 J. Die Anzeige wächst gleichmäßig mit der Zeit.`,
    zh: `灯泡上标着[[nennwerte]]，例如 12 V / 1.2 W。你把灯泡接在 12 V 上，在电流表上读出电流，再计算电压乘以电流：

<table><tr><th>元件</th><th>U</th><th>I</th><th>U · I</th></tr><tr><td>灯泡 12 V / 1.2 W</td><td>12 V</td><td>100 mA</td><td>1.2 W</td></tr><tr><td>灯泡 12 V / 3 W</td><td>12 V</td><td>250 mA</td><td>3 W</td></tr><tr><td>电阻 50 Ω</td><td>6 V</td><td>120 mA</td><td>0.72 W</td></tr><tr><td>电阻 50 Ω</td><td>12 V</td><td>240 mA</td><td>2.88 W</td></tr></table>

两个灯泡算出的正是标出的功率，3 W 的灯泡更亮。对电阻你把电压加倍：电流变成两倍，功率却变成**四倍**（0.72 W → 2.88 W）。

接着支架上是 6 V / 3 W 的灯泡。6 V 时电流 500 mA，即 3 W。8 V 时已经是 585.7 mA 和 4.69 W。到 9 V 时灯丝熔断，电流降为 0。

最后是秒表。计数器把 E = U · I · t 累加起来：对 3 W 灯泡，10 s 后显示约 30 J（每秒 3 J），20 s 后约 60 J。读数随时间均匀增长。`,
    en: `The bulbs carried their [[nennwerte]], e.g. 12 V / 1.2 W. You put the bulbs on 12 V, read the current on the ammeter and multiplied voltage by current:

<table><tr><th>Part</th><th>U</th><th>I</th><th>U · I</th></tr><tr><td>bulb 12 V / 1.2 W</td><td>12 V</td><td>100 mA</td><td>1.2 W</td></tr><tr><td>bulb 12 V / 3 W</td><td>12 V</td><td>250 mA</td><td>3 W</td></tr><tr><td>resistor 50 Ω</td><td>6 V</td><td>120 mA</td><td>0.72 W</td></tr><tr><td>resistor 50 Ω</td><td>12 V</td><td>240 mA</td><td>2.88 W</td></tr></table>

For the bulbs exactly the printed power came out, and the 3 W bulb was brighter. For the resistor you doubled the voltage: the current doubled, but the power became **four times** as large (0.72 W → 2.88 W).

Then the 6 V / 3 W bulb sat in the holder. At 6 V, 500 mA flow, so 3 W. At 8 V it was already 585.7 mA and 4.69 W. At 9 V the filament melted through and the current dropped to 0.

Finally the stopwatch ran. The counter adds up E = U · I · t: for the 3 W bulb it showed about 30 J after 10 s (3 J every second) and about 60 J after 20 s. The reading grows steadily with time.`
  },
  why: {
    de: `Die Spannung sagt, wie viel Energie jede Ladung mitbringt: 12 V bedeuten 12 J pro Coulomb. Die Stromstärke sagt, wie viel Ladung pro Sekunde durch das Gerät fließt: 0,1 A sind 0,1 C pro Sekunde. Pro Sekunde werden also 12 J/C · 0,1 C/s = 1,2 J/s umgesetzt, das sind 1,2 W. Deshalb ist **P = U · I**, und 1 W = 1 V · 1 A = 1 J/s.

Vergleich: Ein Wasserrad. Wie viel Arbeit es pro Sekunde leistet, hängt davon ab, wie hoch das Wasser fällt (Spannung) und wie viel Wasser pro Sekunde fließt (Stromstärke).

An einem festen Widerstand R gilt U = R · I. Setzt man das in P = U · I ein, erhält man **P = U² / R** und **P = R · I²**. Verdoppelst du U, verdoppelt sich auch I, und beide Faktoren in U · I wachsen: Die Leistung wird viermal so groß. So erklärt sich der Sprung von 0,72 W auf 2,88 W.

Die Regel „doppelte Spannung, vierfache Leistung“ gilt aber nur, solange R konstant bleibt: Dann ist P proportional zu U². Bei der Glühlampe ist es anders, ihr Widerstand ist nicht konstant. Der Strom wächst langsamer als die Spannung, weil der Glühdraht mit der Leistung heißer wird und sein Widerstand steigt. Im Labor beträgt U / I bei 6 V genau 12 Ω, bei 8 V schon 13,7 Ω. Darum liegen die 4,69 W bei 8 V unter dem Wert, den ein fester Widerstand von 12 Ω hätte (5,33 W). Trotzdem ist die Lampe weit über ihrem Nennwert: Die [[nennwerte]] gelten bei der richtigen Spannung und sind zugleich eine Grenze. Ein zu heißer Glühdraht schmilzt.

Energie ist Leistung mal Zeit. Wer 3 W eine Sekunde lang bezieht, setzt 3 J um, nach 10 s sind es 30 J. Dieselbe Energie kann also von einem starken Gerät in kurzer Zeit oder von einem schwachen in langer Zeit umgesetzt werden.

Wohin geht die Energie? Beim Widerstand ganz in Wärme: Er wurde im Versuch spürbar warm. Bei 12 V wird pro Sekunde viermal so viel Wärme frei wie bei 6 V, weil seine Leistung viermal so groß ist. Die Lampe macht aus der Energie Licht und Wärme; der Glühdraht wird dabei so heiß, dass er leuchtet.`,
    zh: `电压表示每份电荷携带多少能量：12 V 就是每库仑 12 J。电流表示每秒有多少电荷流过用电器：0.1 A 就是每秒 0.1 C。所以每秒转化 12 J/C × 0.1 C/s = 1.2 J/s，也就是 1.2 W。因此 **P = U · I**，并且 1 W = 1 V · 1 A = 1 J/s。

打个比方：水车。它每秒做多少功，取决于水落下的高度（电压）和每秒流下多少水（电流）。

对固定电阻 R 有 U = R · I。代入 P = U · I，得到 **P = U² / R** 和 **P = R · I²**。电压加倍，电流也加倍，U · I 中的两个因数都变大：功率变成四倍。这就解释了从 0.72 W 到 2.88 W 的跳跃。

不过“电压加倍，功率四倍”只在 R 保持不变时成立：这时 P 与 U² 成正比。白炽灯就不同了，它的电阻并不恒定。电流增长得比电压慢，因为功率越大，灯丝越热，电阻也随之变大。在实验中，6 V 时 U / I 恰好是 12 Ω，8 V 时已是 13.7 Ω。所以 8 V 时的 4.69 W 低于 12 Ω 固定电阻会有的 5.33 W。尽管如此，灯泡已远超它的额定值：[[nennwerte]]在合适的电压下才成立，同时也是一条界限。灯丝过热就会熔断。

能量等于功率乘以时间。以 3 W 工作 1 秒，转化 3 J，10 s 后是 30 J。同样多的能量，可以由功率大的用电器在短时间内转化，也可以由功率小的用电器在长时间内转化。

能量去了哪里？电阻把它全部变成热：实验中它明显发热。12 V 时每秒放出的热量是 6 V 时的四倍，因为它的功率是四倍。灯泡把能量变成光和热；灯丝热到发出光来。`,
    en: `The voltage tells how much energy each charge carries: 12 V means 12 J per coulomb. The current tells how much charge flows through the device per second: 0.1 A is 0.1 C per second. So every second 12 J/C · 0.1 C/s = 1.2 J/s is converted, which is 1.2 W. That is why **P = U · I**, and 1 W = 1 V · 1 A = 1 J/s.

A comparison: a water wheel. How much work it does per second depends on how far the water falls (voltage) and how much water flows per second (current).

For a fixed resistor R we have U = R · I. Put this into P = U · I and you get **P = U² / R** and **P = R · I²**. If you double U, I doubles too, and both factors in U · I grow: the power becomes four times as large. That explains the jump from 0.72 W to 2.88 W.

The rule "double the voltage, four times the power" holds only as long as R stays constant: then P is proportional to U². A filament bulb is different, its resistance is not constant. The current grows more slowly than the voltage, because the filament gets hotter with more power and its resistance rises. In the lab U / I is exactly 12 Ω at 6 V, already 13.7 Ω at 8 V. That is why the 4.69 W at 8 V lie below the value a fixed 12 Ω resistor would have (5.33 W). Still, the bulb is far above its rated value: the [[nennwerte]] apply at the right voltage and are also a limit. A filament that gets too hot melts.

Energy is power times time. Drawing 3 W for one second converts 3 J, after 10 s it is 30 J. The same energy can be converted by a strong device in a short time or by a weak one in a long time.

Where does the energy go? In the resistor entirely into heat: in the experiment it got noticeably warm. At 12 V it gives off four times as much heat per second as at 6 V, because its power is four times as large. The bulb turns the energy into light and heat; the filament gets so hot that it glows.`
  },
  formula: {
    intro: {
      de: 'Aus Spannung und Stromstärke erhältst du die Leistung, aus der Leistung und der Zeit die Energie.',
      zh: '由电压和电流得到功率，由功率和时间得到能量。',
      en: 'From voltage and current you get the power, from power and time you get the energy.'
    },
    eq: 'P = U · I     E = P · t = U · I · t',
    read: {
      de: 'Leistung gleich Spannung mal Stromstärke. Energie gleich Leistung mal Zeit.',
      zh: '功率等于电压乘以电流。能量等于功率乘以时间。',
      en: 'power equals voltage times current. Energy equals power times time.'
    },
    symbols: [
      ['P', { de: 'elektrische Leistung in Watt (W): 1 W = 1 V · 1 A = 1 J/s', zh: '电功率，单位瓦特（W）：1 W = 1 V · 1 A = 1 J/s', en: 'electric power in watts (W): 1 W = 1 V · 1 A = 1 J/s' }],
      ['U', { de: 'Spannung in Volt (V)', zh: '电压，单位伏特（V）', en: 'voltage in volts (V)' }],
      ['I', { de: 'Stromstärke in Ampere (A); 1 mA = 0,001 A', zh: '电流，单位安培（A）；1 mA = 0.001 A', en: 'current in amperes (A); 1 mA = 0.001 A' }],
      ['E', { de: 'umgesetzte elektrische Energie in Joule (J); im Haushalt in Kilowattstunden (kWh)', zh: '转化的电能，单位焦耳（J）；家庭用电用千瓦时（kWh）', en: 'converted electrical energy in joules (J); at home in kilowatt-hours (kWh)' }],
      ['t', { de: 'Zeit in Sekunden (s) bzw. Stunden (h)', zh: '时间，单位秒（s）或小时（h）', en: 'time in seconds (s) or hours (h)' }]
    ],
    example: {
      de: `Lampe 12 V / 3 W: I = 250 mA = 0,25 A, also P = 12 V · 0,25 A = **3 W**. Rückwärts: I = P / U = 3 W : 12 V = 0,25 A.

In 10 s: E = 3 W · 10 s = **30 J**.

Im Haushalt: Ein Wasserkocher mit 2000 W läuft 3 Minuten, das sind 0,05 h. E = 2 kW · 0,05 h = **0,1 kWh**. Bei 0,35 € je kWh kostet das 3,5 Cent. Zum Vergleich: 1 kWh = 1000 W · 3600 s = 3 600 000 J.

Achtung: Rechne mA vor dem Einsetzen in A um, sonst liegst du um den Faktor 1000 daneben.`,
      zh: `灯泡 12 V / 3 W：I = 250 mA = 0.25 A，所以 P = 12 V × 0.25 A = **3 W**。反过来：I = P / U = 3 W ÷ 12 V = 0.25 A。

10 s 内：E = 3 W × 10 s = **30 J**。

家庭用电：2000 W 的电水壶烧 3 分钟，也就是 0.05 h。E = 2 kW × 0.05 h = **0.1 kWh**。每度电 0.35 欧元，就是 3.5 欧分。作比较：1 kWh = 1000 W × 3600 s = 3 600 000 J。

注意：代入之前先把 mA 换算成 A，否则结果会差 1000 倍。`,
      en: `Bulb 12 V / 3 W: I = 250 mA = 0.25 A, so P = 12 V · 0.25 A = **3 W**. The other way round: I = P / U = 3 W ÷ 12 V = 0.25 A.

In 10 s: E = 3 W · 10 s = **30 J**.

At home: a 2000 W kettle runs for 3 minutes, which is 0.05 h. E = 2 kW · 0.05 h = **0.1 kWh**. At €0.35 per kWh that costs 3.5 cents. For comparison: 1 kWh = 1000 W · 3600 s = 3,600,000 J.

Careful: convert mA to A before you put it in, or you are off by a factor of 1000.`
    },
    deeper: {
      de: 'Warum ist 1 W = 1 V · 1 A? 1 V heißt 1 J pro C, 1 A heißt 1 C pro s. Multipliziert: 1 J/C · 1 C/s = 1 J/s. Die Einheit stimmt also automatisch. Nebenbei: Eine Kilowattstunde ist keine Leistung, sondern eine Energie, weil „Kilowatt mal Stunde“ Leistung mal Zeit ist.',
      zh: '为什么 1 W = 1 V · 1 A？1 V 就是每 C 1 J，1 A 就是每 s 1 C。相乘：1 J/C × 1 C/s = 1 J/s。单位自然吻合。顺便说一下：千瓦时不是功率而是能量，因为“千瓦乘以小时”就是功率乘以时间。',
      en: 'Why is 1 W = 1 V · 1 A? 1 V means 1 J per C, 1 A means 1 C per s. Multiplied: 1 J/C · 1 C/s = 1 J/s. So the unit works out automatically. By the way: a kilowatt-hour is not a power but an energy, because "kilowatt times hour" is power times time.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelte Spannung heißt doppelte Leistung.“', zh: '“电压加倍，功率就加倍。”', en: '"Double the voltage means double the power."' },
      fix: {
        de: 'Bei einem festen Widerstand wächst auch der Strom mit. P = U · I wird daher viermal so groß: 0,72 W bei 6 V, 2,88 W bei 12 V.',
        zh: '对固定电阻，电流也跟着变大。所以 P = U · I 变成四倍：6 V 时 0.72 W，12 V 时 2.88 W。',
        en: 'With a fixed resistor the current grows too. So P = U · I becomes four times as large: 0.72 W at 6 V, 2.88 W at 12 V.'
      }
    },
    {
      claim: { de: '„Ein Gerät mit mehr Watt braucht auch mehr Energie.“', zh: '“瓦数大的用电器，消耗的能量一定多。”', en: '"A device with more watts also uses more energy."' },
      fix: {
        de: 'Watt sind Energie pro Sekunde. Die 3-W-Lampe setzt in 10 s 30 J um. Eine 1,2-W-Lampe, die 100 s leuchtet, setzt 120 J um, also mehr. Es kommt auf Leistung **und** Zeit an.',
        zh: '瓦特是每秒的能量。3 W 灯泡 10 s 转化 30 J。而 1.2 W 的灯泡亮 100 s 却转化 120 J，更多。要看功率**和**时间。',
        en: 'Watts are energy per second. The 3 W bulb converts 30 J in 10 s. A 1.2 W bulb that glows for 100 s converts 120 J, which is more. Power **and** time matter.'
      }
    },
    {
      claim: { de: '„Die Lampe 6 V / 3 W nimmt an 12 V einfach 12 W auf und leuchtet viermal so hell.“', zh: '“6 V / 3 W 的灯泡接 12 V，只是吸收 12 W，亮度变成四倍。”', en: '"The 6 V / 3 W bulb on 12 V simply takes 12 W and glows four times as bright."' },
      fix: {
        de: 'Das hält der Glühdraht nicht aus. Im Labor schmolz er schon bei 9 V durch. Außerdem wächst bei einer Lampe die Leistung langsamer als U², weil der Widerstand mit der Temperatur steigt.',
        zh: '灯丝承受不了。在实验中到 9 V 灯丝就熔断了。另外，灯泡的功率增长得比 U² 慢，因为电阻随温度升高。',
        en: 'The filament cannot stand that. In the lab it melted through already at 9 V. Besides, the power of a bulb grows more slowly than U², because its resistance rises with temperature.'
      }
    },
    {
      claim: { de: '„Eine Kilowattstunde ist eine Leistung.“', zh: '“千瓦时是一种功率。”', en: '"A kilowatt-hour is a power."' },
      fix: {
        de: 'Sie ist eine Energie: 1 kWh = 1000 W · 3600 s = 3 600 000 J. Die Leistung hat die Einheit Watt oder Kilowatt.',
        zh: '它是能量：1 kWh = 1000 W × 3600 s = 3 600 000 J。功率的单位是瓦特或千瓦。',
        en: 'It is an energy: 1 kWh = 1000 W · 3600 s = 3,600,000 J. Power has the unit watt or kilowatt.'
      }
    }
  ],
  life: {
    de: `**Typenschild:** Auf Geräten stehen Spannung und Leistung, z. B. 230 V und 1150 W beim Föhn. Daraus folgt der Strom: 1150 W : 230 V = 5 A.

**Stromrechnung:** Der Zähler zählt Kilowattstunden. Mit dem Preis je kWh kannst du die Kosten ausrechnen, wie beim Wasserkocher: 3,5 Cent für 3 Minuten.

**LED:** Eine LED-Lampe mit 8 W ist so hell wie eine alte Glühlampe mit 60 W. In 1000 Stunden spart sie 52 kWh: Der Unterschied von 52 W läuft 1000 h lang, und 0,052 kW · 1000 h = 52 kWh.

**Nächste Lektion:** In „Standby: Was kostet ein Gerät, das nur wartet?“ rechnest du mit kleinen Leistungen über sehr lange Zeiten.`,
    zh: `**铭牌：** 用电器上标有电压和功率，例如电吹风 230 V 和 1150 W。由此可得电流：1150 W ÷ 230 V = 5 A。

**电费：** 电表计量千瓦时。有了每度电的价格，就能算出费用，比如电水壶：3 分钟 3.5 欧分。

**LED：** 8 W 的 LED 灯和过去 60 W 的白炽灯一样亮。用 1000 小时可以节省 52 kWh：52 W 的差别持续 1000 h，0.052 kW × 1000 h = 52 kWh。

**下一课：** 在“待机：只是等待的电器要花多少钱？”中，你要计算很小的功率在很长时间里的耗电。`,
    en: `**Rating plate:** devices show voltage and power, e.g. 230 V and 1150 W on a hairdryer. The current follows: 1150 W ÷ 230 V = 5 A.

**Electricity bill:** the meter counts kilowatt-hours. With the price per kWh you can work out the cost, as for the kettle: 3.5 cents for 3 minutes.

**LED:** an 8 W LED lamp is as bright as an old 60 W bulb. Over 1000 hours it saves 52 kWh: the difference of 52 W runs for 1000 h, and 0.052 kW · 1000 h = 52 kWh.

**Next lesson:** in "Standby: what does a device cost that only waits?" you calculate small powers over very long times.`
  },
  quiz: [
    {
      q: { de: 'Ein Widerstand von 100 Ω liegt an 10 V. Welche Leistung setzt er um?', zh: '100 Ω 的电阻接在 10 V 上。它的功率是多少？', en: 'A 100 Ω resistor is on 10 V. What power does it convert?' },
      options: [
        { de: '1 W', zh: '1 W', en: '1 W' },
        { de: '0,1 W', zh: '0.1 W', en: '0.1 W' },
        { de: '10 W', zh: '10 W', en: '10 W' },
        { de: '1000 W', zh: '1000 W', en: '1000 W' }
      ],
      answer: 0,
      explain: { de: 'I = U / R = 10 V : 100 Ω = 0,1 A, also P = U · I = 10 V · 0,1 A = 1 W. Mit P = U² / R: 100 : 100 = 1 W.', zh: 'I = U / R = 10 V ÷ 100 Ω = 0.1 A，所以 P = U · I = 10 V × 0.1 A = 1 W。用 P = U² / R：100 ÷ 100 = 1 W。', en: 'I = U / R = 10 V ÷ 100 Ω = 0.1 A, so P = U · I = 10 V · 0.1 A = 1 W. With P = U² / R: 100 ÷ 100 = 1 W.' }
    },
    {
      q: { de: 'Ein fester Widerstand wird an die halbe Spannung gelegt. Wie ändert sich seine Leistung?', zh: '把一个固定电阻接到一半的电压上。它的功率怎样变化？', en: 'A fixed resistor is put on half the voltage. How does its power change?' },
      options: [
        { de: 'Sie wird ein Viertel so groß.', zh: '变为原来的四分之一。', en: 'It becomes a quarter as large.' },
        { de: 'Sie wird halb so groß.', zh: '变为原来的一半。', en: 'It becomes half as large.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie wird doppelt so groß.', zh: '变为原来的两倍。', en: 'It doubles.' }
      ],
      answer: 0,
      explain: { de: 'Halbe Spannung heißt halber Strom, also P = U · I mit beiden Faktoren halbiert: ein Viertel.', zh: '电压减半，电流也减半，U · I 的两个因数都减半：变成四分之一。', en: 'Half the voltage means half the current, so P = U · I with both factors halved: a quarter.' }
    },
    {
      q: { de: 'Ein Gerät mit 2000 W läuft 30 Minuten. Wie viel Energie setzt es um?', zh: '2000 W 的用电器工作 30 分钟。它转化多少电能？', en: 'A 2000 W device runs for 30 minutes. How much energy does it convert?' },
      options: [
        { de: '1 kWh', zh: '1 kWh', en: '1 kWh' },
        { de: '2 kWh', zh: '2 kWh', en: '2 kWh' },
        { de: '60 kWh', zh: '60 kWh', en: '60 kWh' },
        { de: '0,1 kWh', zh: '0.1 kWh', en: '0.1 kWh' }
      ],
      answer: 0,
      explain: { de: '30 min = 0,5 h, also E = 2 kW · 0,5 h = 1 kWh.', zh: '30 min = 0.5 h，所以 E = 2 kW × 0.5 h = 1 kWh。', en: '30 min = 0.5 h, so E = 2 kW · 0.5 h = 1 kWh.' }
    }
  ],
  ledger: [
    { v: 100, calc: () => 1000 * 0.1, note: 'I of 1.2 W bulb in mA' },
    { v: 250, calc: () => 1000 * 0.25, note: 'I of 3 W bulb in mA' },
    { v: 52, calc: () => 60 - 8, note: 'LED power difference in W' },
    { v: 0.052, calc: () => (60 - 8) / 1000, note: 'LED power difference in kW' },
    { v: 1.2, calc: () => 12 * 0.1, note: 'P of bulb 12 V / 1.2 W at 12 V, 100 mA' },
    { v: 3, calc: () => 12 * 0.25, note: 'P of bulb 12 V / 3 W at 12 V, 250 mA' },
    { v: 0.72, calc: () => 6 * (6 / 50), note: 'P of 50 ohm at 6 V' },
    { v: 2.88, calc: () => 12 * (12 / 50), note: 'P of 50 ohm at 12 V' },
    { v: 120, calc: () => 1000 * 6 / 50, note: 'I of 50 ohm at 6 V in mA' },
    { v: 240, calc: () => 1000 * 12 / 50, note: 'I of 50 ohm at 12 V in mA' },
    { v: 500, calc: () => 1000 * 0.5 * Math.pow(6 / 6, 0.55), note: 'I of 6 V bulb at 6 V in mA' },
    { v: 585.7, calc: () => 1000 * 0.5 * Math.pow(8 / 6, 0.55), note: 'I of 6 V bulb at 8 V in mA (1 decimal)' },
    { v: 4.69, calc: () => 8 * 0.5 * Math.pow(8 / 6, 0.55), note: 'P of 6 V bulb at 8 V' },
    { v: 12, calc: () => 6 / 0.5, note: 'R of 6 V bulb at 6 V' },
    { v: 13.7, calc: () => 8 / (0.5 * Math.pow(8 / 6, 0.55)), note: 'R of 6 V bulb at 8 V' },
    { v: 5.33, calc: () => 64 / 12, note: 'P at 8 V with fixed 12 ohm' },
    { v: 30, calc: () => 3 * 10, note: 'E of 3 W bulb in 10 s' },
    { v: 120, calc: () => 1.2 * 100, note: 'E of 1.2 W bulb in 100 s' },
    { v: 60, calc: () => 3 * 20, note: 'E of 3 W bulb in 20 s' },
    { v: 0.25, calc: () => 3 / 12, note: 'I of 3 W bulb at 12 V in A' },
    { v: 0.1, calc: () => 2 * 0.05, note: 'kettle: E in kWh' },
    { v: 0.05, calc: () => 3 / 60, note: '3 min in h' },
    { v: 3.5, calc: () => 0.1 * 0.35 * 100, note: 'kettle cost in cents' },
    { v: 3600000, calc: () => 1000 * 3600, note: '1 kWh in J' },
    { v: 1150, calc: () => 230 * 5, note: 'hairdryer power' },
    { v: 5, calc: () => 1150 / 230, note: 'hairdryer current' },
    { v: 52, calc: () => (60 - 8) * 1000 / 1000, note: 'LED saving in kWh over 1000 h' },
    { v: 0.1, calc: () => 10 / 100, note: 'quiz 1: current in A' },
    { v: 1, calc: () => 10 * 0.1, note: 'quiz 1: power in W' },
    { v: 1, calc: () => 2 * 0.5, note: 'quiz 3: energy in kWh' },
    { v: 0.5, calc: () => 30 / 60, note: 'quiz 3: 30 min in h' }
  ]
});
