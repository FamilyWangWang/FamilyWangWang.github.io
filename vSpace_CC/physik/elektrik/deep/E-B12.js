/* E-B12 · Wissen: Die LED braucht einen Vorwiderstand / LED 需要限流电阻 / The LED needs a series resistor */
Lab.deep({
  id: 'E-B12',
  lead: {
    de: 'Eine rote LED braucht nur etwa 2 V und verträgt höchstens 20 mA. Eine 9-V-Batterie liefert viel mehr Spannung. Darum schaltet man einen **Vorwiderstand** in Reihe: Er übernimmt die überschüssige Spannung und begrenzt so den Strom.',
    zh: '一个红色 LED 只需要约 2 V，最多能承受 20 mA。而 9 V 电池提供的电压要高得多。所以要串联一个**限流电阻**：它分担多余的电压，从而限制电流。',
    en: 'A red LED needs only about 2 V and can take at most 20 mA. A 9 V battery supplies much more voltage. That is why a **series resistor** is connected in series: it takes the surplus voltage and so limits the current.'
  },
  seen: {
    de: `Im Labor stand eine rote LED an einer Spannungsquelle, davor ein Widerstand. Unter dem Bild zeigt das Labor den Strom in mA und sagt, ob die LED leuchtet oder durchbrennt.

Bei der Vorhersage war der Widerstand 0 Ω: Die LED hängt direkt an den 9 V. Das Labor zeigt „riesiger Strom – die LED brennt sofort durch“.

Dann hast du bei 9 V den Widerstand in 50-Ω-Schritten verändert. So könnte deine Tabelle aussehen:

<table><tr><th>Widerstand</th><th>Strom</th><th>LED</th></tr><tr><td>600 Ω</td><td>11,7 mA</td><td>leuchtet</td></tr><tr><td>450 Ω</td><td>15,6 mA</td><td>leuchtet</td></tr><tr><td>400 Ω</td><td>17,5 mA</td><td>leuchtet</td></tr><tr><td>350 Ω</td><td>20 mA</td><td>leuchtet</td></tr><tr><td>300 Ω</td><td>23,3 mA</td><td>brennt durch</td></tr></table>

Kleiner Widerstand, großer Strom, hellere LED – bis 20 mA (der Regler reicht bis 600 Ω). Der kleinste sichere Widerstand ist **350 Ω**; schon 50 Ω weniger sind zu wenig.

Danach hast du die Quelle auf USB (5 V) umgestellt. Jetzt reichen **150 Ω** (20 mA); mit 100 Ω würden 30 mA fließen. Weil die Quelle weniger Spannung liefert, genügt ein kleinerer Widerstand.`,
    zh: `实验里，一个红色 LED 接在电源上，前面串着一个电阻。画面下方显示电流（mA），并告诉你 LED 是正常发光还是烧坏。

预测环节中电阻是 0 Ω：LED 直接接在 9 V 上。实验显示“电流极大——LED 立刻烧坏”。

然后你在 9 V 下以 50 Ω 为一档改变电阻。你的表格大概是这样的：

<table><tr><th>电阻</th><th>电流</th><th>LED</th></tr><tr><td>600 Ω</td><td>11.7 mA</td><td>发光</td></tr><tr><td>450 Ω</td><td>15.6 mA</td><td>发光</td></tr><tr><td>400 Ω</td><td>17.5 mA</td><td>发光</td></tr><tr><td>350 Ω</td><td>20 mA</td><td>发光</td></tr><tr><td>300 Ω</td><td>23.3 mA</td><td>烧坏</td></tr></table>

电阻越小，电流越大，LED 越亮——直到 20 mA（电阻调节最大到 600 Ω）。最小的安全电阻是 **350 Ω**；只要再小 50 Ω 就太小了。

接着你把电源换成 USB（5 V）。这时 **150 Ω** 就够了（20 mA）；用 100 Ω 会有 30 mA。因为电源电压较低，较小的电阻就够用。`,
    en: `In the lab a red LED sat on a voltage source with a resistor in front of it. Below the picture the lab shows the current in mA and tells you whether the LED lights up or burns out.

For the prediction the resistance was 0 Ω: the LED hangs directly on the 9 V. The lab shows "huge current – the LED burns out at once".

Then, at 9 V, you changed the resistance in 50 Ω steps. Your table could look like this:

<table><tr><th>Resistance</th><th>Current</th><th>LED</th></tr><tr><td>600 Ω</td><td>11.7 mA</td><td>lights</td></tr><tr><td>450 Ω</td><td>15.6 mA</td><td>lights</td></tr><tr><td>400 Ω</td><td>17.5 mA</td><td>lights</td></tr><tr><td>350 Ω</td><td>20 mA</td><td>lights</td></tr><tr><td>300 Ω</td><td>23.3 mA</td><td>burns out</td></tr></table>

Smaller resistance, bigger current, brighter LED – up to 20 mA (the resistor control goes up to 600 Ω). The smallest safe resistor is **350 Ω**; 50 Ω less is already too little.

After that you switched the source to USB (5 V). Now **150 Ω** is enough (20 mA); with 100 Ω, 30 mA would flow. Because the source supplies less voltage, a smaller resistor is enough.`
  },
  why: {
    de: `Eine LED ist kein gewöhnlicher Widerstand. Sobald sie leitet, fällt an ihr fast immer dieselbe Spannung ab – bei der roten LED im Labor etwa 2 V. Steigt die Spannung nur ein wenig darüber, wächst der Strom gewaltig. Eine LED kann ihren Strom nicht selbst begrenzen, und zu viel Strom macht sie kaputt.

Die Begrenzung muss deshalb von außen kommen. Das übernimmt der Vorwiderstand. Er sitzt **in Reihe** mit der LED, also fließt durch beide derselbe Strom. Und in einer Reihenschaltung teilen sich die Spannungen auf: Die Spannungen von LED und Widerstand ergeben zusammen die Batteriespannung. Bei 9 V bleiben für den Widerstand 9 V − 2 V = 7 V.

Jetzt gilt für den Widerstand das [[ohmsches_gesetz|ohmsche Gesetz]]: Strom = Spannung : Widerstand. Mit 7 V über dem Widerstand hängt der Strom nur noch von dessen Größe ab. Wählt man ihn passend, bekommt die LED genau die 20 mA, die sie verträgt.

Ein Bild dazu: Die Batterie ist ein hoher Wasserfall, die LED ein kleines Wasserrad, das nur wenig Gefälle braucht. Den Rest des Gefälles muss ein enger Kanal davor „verbrauchen“, damit das Rad nicht überspült wird. Der enge Kanal ist der Vorwiderstand.`,
    zh: `LED 不是普通的电阻。一旦导通，它两端的电压几乎总是同一个值——实验里的红色 LED 约为 2 V。电压只要比这高一点点，电流就会急剧增大。LED 自己无法限制电流，而电流过大会把它烧坏。

所以限制必须来自外部，这就是限流电阻的任务。它与 LED **串联**，因此流过两者的电流相同。而在串联电路中电压是分配的：LED 和电阻的电压加起来等于电池电压。在 9 V 时，留给电阻的是 9 V − 2 V = 7 V。

对电阻来说，这时适用[[ohmsches_gesetz|欧姆定律]]：电流 = 电压 ÷ 电阻。电阻两端是 7 V，电流就只取决于电阻的大小。选得合适，LED 得到的正好是它能承受的 20 mA。

打个比方：电池是一道很高的瀑布，LED 是只需要一点落差的小水车。多余的落差要由前面的一条窄水道“消耗掉”，水车才不会被冲坏。这条窄水道就是限流电阻。`,
    en: `An LED is not an ordinary resistor. Once it conducts, almost the same voltage always drops across it – about 2 V for the red LED in the lab. If the voltage rises only a little above that, the current grows enormously. An LED cannot limit its own current, and too much current destroys it.

So the limit has to come from outside. That is the job of the series resistor. It sits **in series** with the LED, so the same current flows through both. And in a series circuit the voltages divide: the voltages of the LED and the resistor add up to the battery voltage. At 9 V, 9 V − 2 V = 7 V is left for the resistor.

Now [[ohmsches_gesetz|Ohm's law]] applies to the resistor: current = voltage ÷ resistance. With 7 V across the resistor, the current depends only on its size. Choose it well and the LED gets exactly the 20 mA it can take.

A picture: the battery is a high waterfall, the LED a small water wheel that needs only a little drop. A narrow channel in front has to "use up" the rest of the drop so the wheel is not flooded. The narrow channel is the series resistor.`
  },
  formula: {
    intro: {
      de: 'Die Formel für den Vorwiderstand folgt aus zwei Schritten: Spannung am Widerstand bestimmen, dann das ohmsche Gesetz nach R umstellen.',
      zh: '限流电阻的公式分两步得到：先求出电阻两端的电压，再把欧姆定律变形求 R。',
      en: 'The formula for the series resistor follows in two steps: find the voltage across the resistor, then rearrange Ohm\'s law for R.'
    },
    eq: 'R = (U_B − U_LED) / I',
    read: {
      de: 'Widerstand gleich Batteriespannung minus LED-Spannung, geteilt durch den gewünschten Strom.',
      zh: '电阻等于电池电压减去 LED 电压，再除以想要的电流。',
      en: 'resistance equals battery voltage minus LED voltage, divided by the wanted current.'
    },
    symbols: [
      ['R', { de: 'Vorwiderstand in Ohm (Ω)', zh: '限流电阻，单位欧姆（Ω）', en: 'series resistor in ohms (Ω)' }],
      ['U_B', { de: 'Spannung der Batterie in Volt (V)', zh: '电池电压，单位伏特（V）', en: 'battery voltage in volts (V)' }],
      ['U_LED', { de: 'Spannung an der LED in V (hier 2 V)', zh: 'LED 两端的电压，单位 V（这里是 2 V）', en: 'voltage across the LED in V (here 2 V)' }],
      ['I', { de: 'Strom in Ampere (A); 20 mA = 0,02 A', zh: '电流，单位安培（A）；20 mA = 0.02 A', en: 'current in amperes (A); 20 mA = 0.02 A' }]
    ],
    example: {
      de: `Bei 9 V: R = (9 V − 2 V) : 0,02 A = 7 V : 0,02 A = **350 Ω** – genau der Wert aus deinem Versuch.

Bei USB: R = (5 V − 2 V) : 0,02 A = 3 V : 0,02 A = **150 Ω**.

Prüfung mit 300 Ω an 9 V: I = 7 V : 300 Ω = 0,0233 A = **23,3 mA**. Das ist mehr als 20 mA, also zu viel.

Wichtig: mA zuerst in A umrechnen (20 mA = 0,02 A), sonst ist das Ergebnis um den Faktor 1000 falsch.`,
      zh: `在 9 V 时：R = (9 V − 2 V) ÷ 0.02 A = 7 V ÷ 0.02 A = **350 Ω**——正是你实验中得到的值。

用 USB 时：R = (5 V − 2 V) ÷ 0.02 A = 3 V ÷ 0.02 A = **150 Ω**。

用 300 Ω 接 9 V 来检验：I = 7 V ÷ 300 Ω = 0.0233 A = **23.3 mA**。这比 20 mA 大，所以太大了。

注意：先把 mA 换算成 A（20 mA = 0.02 A），否则结果会差 1000 倍。`,
      en: `At 9 V: R = (9 V − 2 V) ÷ 0.02 A = 7 V ÷ 0.02 A = **350 Ω** – exactly the value from your experiment.

With USB: R = (5 V − 2 V) ÷ 0.02 A = 3 V ÷ 0.02 A = **150 Ω**.

Check with 300 Ω at 9 V: I = 7 V ÷ 300 Ω = 0.0233 A = **23.3 mA**. That is more than 20 mA, so too much.

Important: convert mA to A first (20 mA = 0.02 A), or the result is off by a factor of 1000.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die ganze Batteriespannung liegt an der LED.“', zh: '“整个电池电压都加在 LED 上。”', en: '"The whole battery voltage is across the LED."' },
      fix: {
        de: 'In der Reihenschaltung teilt sich die Spannung auf. Die LED bekommt etwa 2 V, der Vorwiderstand den Rest, bei 9 V also 7 V.',
        zh: '串联电路中电压是分配的。LED 得到约 2 V，其余由限流电阻承担，9 V 时就是 7 V。',
        en: 'In a series circuit the voltage divides. The LED gets about 2 V, the series resistor the rest, so 7 V at 9 V.'
      }
    },
    {
      claim: { de: '„Ein größerer Vorwiderstand macht die LED heller.“', zh: '“限流电阻越大，LED 越亮。”', en: '"A bigger series resistor makes the LED brighter."' },
      fix: {
        de: 'Es ist umgekehrt: Mehr Widerstand bedeutet weniger Strom, also eine schwächere LED. Im Labor sinkt der Strom von 20 mA bei 350 Ω auf 11,7 mA bei 600 Ω.',
        zh: '恰恰相反：电阻越大，电流越小，LED 就越暗。实验中电流从 350 Ω 时的 20 mA 降到 600 Ω 时的 11.7 mA。',
        en: 'It is the other way round: more resistance means less current, so a dimmer LED. In the lab the current falls from 20 mA at 350 Ω to 11.7 mA at 600 Ω.'
      }
    },
    {
      claim: { de: '„Der Widerstand passt für jede Batterie.“', zh: '“同一个电阻适用于任何电池。”', en: '"One resistor fits every battery."' },
      fix: {
        de: 'Der Wert hängt von der Spannung ab. 150 Ω sind an 5 V richtig; an 9 V flössen damit 7 V : 150 Ω = 46,7 mA, viel zu viel. Rechne R jedes Mal neu.',
        zh: '电阻值取决于电源电压。150 Ω 用在 5 V 上是对的；接在 9 V 上就会有 7 V ÷ 150 Ω = 46.7 mA，大得多。每次都要重新计算 R。',
        en: 'The value depends on the voltage. 150 Ω is right at 5 V; at 9 V it would let 7 V ÷ 150 Ω = 46.7 mA flow, far too much. Calculate R anew every time.'
      }
    },
    {
      claim: { de: '„Der Vorwiderstand verbraucht Strom, danach ist weniger da.“', zh: '“限流电阻会消耗电流，后面的电流就变少了。”', en: '"The series resistor uses up current, so less is left afterwards."' },
      fix: {
        de: 'In der Reihenschaltung ist der Strom überall gleich groß. Der Widerstand nimmt nicht Strom weg, sondern Spannung – und bestimmt dadurch, wie groß der Strom im ganzen Kreis ist.',
        zh: '串联电路中各处电流相等。电阻拿走的不是电流，而是电压——并由此决定整个回路的电流有多大。',
        en: 'In a series circuit the current is the same everywhere. The resistor does not take away current but voltage – and so decides how big the current is in the whole circuit.'
      }
    }
  ],
  life: {
    de: `**Kontrollleuchten:** Die kleine LED an Ladegeräten, Fernsehern oder Steckerleisten hat einen solchen Vorwiderstand – ohne ihn würde sie sofort durchbrennen. Auch bei LED-Lichterketten und Bastelschaltungen mit Batterie gehört er dazu.

**Spannung merken:** Der richtige Wert hängt von der LED-Farbe, der Batterie und dem Strom ab. Eine rote LED braucht etwa 2 V, andere Farben brauchen meist mehr; man liest den Wert im Datenblatt nach.

**Wie geht es weiter?** In der nächsten Lektion „Wovon hängt der Widerstand eines Drahtes ab?“ untersuchst du Länge, Querschnitt und Material.`,
    zh: `**指示灯：** 充电器、电视机或插线板上的小 LED 都有这样的限流电阻——没有它就会立刻烧坏。LED 灯串和用电池做的小制作电路里也少不了它。

**记住电压：** 合适的数值取决于 LED 的颜色、电池和电流。红色 LED 约需要 2 V，其他颜色通常需要更多；具体数值可以在数据表中查到。

**接下来：** 下一课“导线的电阻与什么有关？”中，你要研究长度、横截面积和材料。`,
    en: `**Indicator lights:** the small LED on chargers, TVs or power strips has such a series resistor – without it, it would burn out at once. LED fairy lights and hobby circuits with a battery need one too.

**Mind the voltage:** the right value depends on the LED colour, the battery and the current. A red LED needs about 2 V, other colours usually more; you look the value up in the datasheet.

**What next?** In the next lesson, "What does the resistance of a wire depend on?", you investigate length, cross-section and material.`
  },
  quiz: [
    {
      q: { de: 'Eine rote LED (2 V, höchstens 20 mA) soll an 12 V laufen, mit genau 20 mA (reine Rechenaufgabe, das Labor kennt nur 9 V und 5 V). Welchen Vorwiderstand braucht sie?', zh: '一个红色 LED（2 V，最多 20 mA）要接在 12 V 上，电流正好 20 mA（纯计算题，实验里只有 9 V 和 5 V）。需要多大的限流电阻？', en: 'A red LED (2 V, at most 20 mA) is to run on 12 V with exactly 20 mA (a pure calculation; the lab only has 9 V and 5 V). Which series resistor does it need?' },
      options: [
        { de: '500 Ω', zh: '500 Ω', en: '500 Ω' },
        { de: '600 Ω', zh: '600 Ω', en: '600 Ω' },
        { de: '100 Ω', zh: '100 Ω', en: '100 Ω' }
      ],
      answer: 0,
      explain: { de: 'Am Widerstand liegen 12 V − 2 V = 10 V. R = 10 V : 0,02 A = 500 Ω. Mit 600 Ω flössen nur 16,7 mA, mit 100 Ω dagegen 100 mA.', zh: '电阻两端是 12 V − 2 V = 10 V。R = 10 V ÷ 0.02 A = 500 Ω。用 600 Ω 只有 16.7 mA，用 100 Ω 则有 100 mA。', en: 'Across the resistor are 12 V − 2 V = 10 V. R = 10 V ÷ 0.02 A = 500 Ω. With 600 Ω only 16.7 mA would flow, with 100 Ω it would be 100 mA.' }
    },
    {
      q: { de: 'Die LED leuchtet an 9 V richtig. Welche Spannung liegt am Vorwiderstand?', zh: 'LED 在 9 V 下正常发光。限流电阻两端的电压是多少？', en: 'The LED lights properly at 9 V. What voltage is across the series resistor?' },
      options: [
        { de: '7 V', zh: '7 V', en: '7 V' },
        { de: '9 V', zh: '9 V', en: '9 V' },
        { de: '2 V', zh: '2 V', en: '2 V' }
      ],
      answer: 0,
      explain: { de: 'In der Reihenschaltung ergeben die Teilspannungen die Gesamtspannung: 9 V = 2 V (LED) + 7 V (Widerstand).', zh: '串联电路中各部分电压之和等于总电压：9 V = 2 V（LED）+ 7 V（电阻）。', en: 'In a series circuit the partial voltages add up to the total: 9 V = 2 V (LED) + 7 V (resistor).' }
    },
    {
      q: { de: 'Die LED (2 V) hängt mit 150 Ω an USB (5 V). Man ersetzt den Widerstand durch 300 Ω. Was ändert sich?', zh: 'LED（2 V）通过 150 Ω 接在 USB（5 V）上。把电阻换成 300 Ω，会怎样？', en: 'The LED (2 V) is on USB (5 V) with 150 Ω. The resistor is replaced by 300 Ω. What changes?' },
      options: [
        { de: 'Der Strom halbiert sich auf 10 mA, die LED wird schwächer.', zh: '电流减半为 10 mA，LED 变暗。', en: 'The current halves to 10 mA, the LED gets dimmer.' },
        { de: 'Der Strom verdoppelt sich auf 40 mA.', zh: '电流加倍为 40 mA。', en: 'The current doubles to 40 mA.' },
        { de: 'Der Strom bleibt bei 20 mA.', zh: '电流仍是 20 mA。', en: 'The current stays at 20 mA.' }
      ],
      answer: 0,
      explain: { de: 'Vorher: 3 V : 150 Ω = 20 mA. Jetzt: I = 3 V : 300 Ω = 10 mA. Doppelter Widerstand bei gleicher Spannung am Widerstand: halber Strom.', zh: '之前：3 V ÷ 150 Ω = 20 mA。现在：I = 3 V ÷ 300 Ω = 10 mA。电阻两端电压不变，电阻加倍，电流就减半。', en: 'Before: 3 V ÷ 150 Ω = 20 mA. Now: I = 3 V ÷ 300 Ω = 10 mA. Double the resistance with the same voltage across the resistor: half the current.' }
    }
  ],
  ledger: [
    { v: 7, calc: () => 9 - 2, note: 'voltage across resistor at 9 V' },
    { v: 11.7, calc: () => Math.round(7 / 600 * 10000) / 10, note: 'mA at 600 Ω, 9 V' },
    { v: 15.6, calc: () => Math.round(7 / 450 * 10000) / 10, note: 'mA at 450 Ω, 9 V' },
    { v: 17.5, calc: () => 7 / 400 * 1000, note: 'mA at 400 Ω, 9 V' },
    { v: 20, calc: () => 7 / 350 * 1000, note: 'mA at 350 Ω, 9 V' },
    { v: 23.3, calc: () => Math.round(7 / 300 * 10000) / 10, note: 'mA at 300 Ω, 9 V' },
    { v: 0.0233, calc: () => Math.round(7 / 300 * 10000) / 10000, note: 'A at 300 Ω' },
    { v: 30, calc: () => 3 / 100 * 1000, note: 'mA at 100 Ω, 5 V' },
    { v: 3, calc: () => 5 - 2, note: 'voltage across resistor at 5 V' },
    { v: 350, calc: () => 7 / 0.02, note: 'R at 9 V' },
    { v: 150, calc: () => 3 / 0.02, note: 'R at 5 V' },
    { v: 0.02, calc: () => 20 / 1000, note: '20 mA in A' },
    { v: 46.7, calc: () => Math.round(7 / 150 * 10000) / 10, note: 'mA at 150 Ω on 9 V' },
    { v: 10, calc: () => 12 - 2, note: 'voltage across resistor at 12 V' },
    { v: 500, calc: () => 10 / 0.02, note: 'R at 12 V' },
    { v: 16.7, calc: () => Math.round(10 / 600 * 10000) / 10, note: 'mA at 600 Ω, 12 V' },
    { v: 100, calc: () => 10 / 100 * 1000, note: 'mA at 100 Ω, 12 V' },
    { v: 10, calc: () => 3 / 300 * 1000, note: 'mA at 300 Ω, 5 V' },
    { v: 40, calc: () => 2 * 3 / 150 * 1000, note: 'doubled current' }
  ]
});
