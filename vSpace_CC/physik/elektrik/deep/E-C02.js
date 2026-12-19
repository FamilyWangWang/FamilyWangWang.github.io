/* E-C02 · Wissen: Widerstände kombinieren / 电阻的串联与并联 / Combining resistors */
Lab.deep({
  id: 'E-C02',
  lead: {
    de: 'Zwei Widerstände kann man hintereinander ([[reihe]]) oder nebeneinander ([[parallel]]) schalten. Für das Netzgerät wirken sie dann zusammen wie **ein** Widerstand, der [[ersatzwiderstand]] R = U / I. In Reihe addieren sich die Widerstände, parallel addieren sich die Ströme – darum wird R dort **kleiner** als jeder Einzelwiderstand.',
    zh: '两个电阻可以一个接一个（[[reihe]]）或并排（[[parallel]]）连接。对电源来说，它们合起来就像**一个**电阻，即[[ersatzwiderstand]] R = U / I。串联时电阻相加，并联时电流相加——所以并联后的 R 比任何一个电阻都**小**。',
    en: 'Two resistors can be connected one after the other ([[reihe]]) or side by side ([[parallel]]). To the power supply they then act together like **one** resistor, the [[ersatzwiderstand]] R = U / I. In series the resistances add up, in parallel the currents add up – so there R becomes **smaller** than each single resistance.'
  },
  seen: {
    de: `Das Netzgerät stand die ganze Zeit auf 12 V. Du hast die Schaltungen aufgebaut und jedes Mal Spannung und Strom in der Hauptleitung gemessen. Der Ersatzwiderstand ergibt sich aus R = U / I. So sah deine Tabelle aus:

<table><tr><th>Schaltung</th><th>I</th><th>R = U / I</th></tr><tr><td>100 Ω + 50 Ω</td><td>80 mA</td><td>150 Ω</td></tr><tr><td>100 Ω + 100 Ω</td><td>60 mA</td><td>200 Ω</td></tr><tr><td>100 Ω ‖ 100 Ω</td><td>240 mA</td><td>50 Ω</td></tr><tr><td>100 Ω ‖ 50 Ω</td><td>360 mA</td><td>33,3 Ω</td></tr></table>

**In Reihe** fließt weniger Strom als durch einen einzelnen Widerstand, der Ersatzwiderstand ist größer. **Parallel** fließt mehr Strom, der Ersatzwiderstand ist kleiner – bei 100 Ω ‖ 50 Ω sogar kleiner als 50 Ω, dem kleinsten Einzelwiderstand.

Dann hast du bei 100 Ω + 50 Ω das Voltmeter an R₁ und R₂ gelegt: 8,00 V an 100 Ω und 4,00 V an 50 Ω. Zusammen sind das die 12 V vom Netzgerät. Das Verhältnis 8 : 4 ist genau das Verhältnis 100 : 50 der Widerstände. Wer also die Widerstände kennt, kann die Teilspannungen schon vor dem Messen vorhersagen.

Beim Aufbau der Parallelschaltung 100 Ω ‖ 50 Ω setzt sich die Hauptstromstärke aus zwei Zweigströmen zusammen: 120 mA durch den 100-Ω-Widerstand und 240 mA durch den 50-Ω-Widerstand, zusammen 360 mA.`,
    zh: `电源这一路一直是 12 V。你搭好电路，每次测量电源电压和干路电流。等效电阻由 R = U / I 得到。你的表格是这样的：

<table><tr><th>电路</th><th>I</th><th>R = U / I</th></tr><tr><td>100 Ω + 50 Ω</td><td>80 mA</td><td>150 Ω</td></tr><tr><td>100 Ω + 100 Ω</td><td>60 mA</td><td>200 Ω</td></tr><tr><td>100 Ω ‖ 100 Ω</td><td>240 mA</td><td>50 Ω</td></tr><tr><td>100 Ω ‖ 50 Ω</td><td>360 mA</td><td>33.3 Ω</td></tr></table>

**串联**时电流比单个电阻时小，等效电阻变大。**并联**时电流更大，等效电阻变小——100 Ω ‖ 50 Ω 甚至比最小的电阻 50 Ω 还小。

接着你在 100 Ω + 50 Ω 电路里把电压表接到 R₁ 和 R₂ 两端：100 Ω 两端 8.00 V，50 Ω 两端 4.00 V。合起来正好是电源的 12 V。比值 8 : 4 恰好等于电阻之比 100 : 50。所以只要知道电阻，测量之前就能预测分电压。

搭建并联 100 Ω ‖ 50 Ω 时，干路电流由两条支路电流组成：通过 100 Ω 电阻的 120 mA 和通过 50 Ω 电阻的 240 mA，合计 360 mA。`,
    en: `The supply stayed at 12 V the whole time. You built the circuits and each time measured the voltage and the current in the main line. The equivalent resistance follows from R = U / I. Your table looked like this:

<table><tr><th>Circuit</th><th>I</th><th>R = U / I</th></tr><tr><td>100 Ω + 50 Ω</td><td>80 mA</td><td>150 Ω</td></tr><tr><td>100 Ω + 100 Ω</td><td>60 mA</td><td>200 Ω</td></tr><tr><td>100 Ω ‖ 100 Ω</td><td>240 mA</td><td>50 Ω</td></tr><tr><td>100 Ω ‖ 50 Ω</td><td>360 mA</td><td>33.3 Ω</td></tr></table>

**In series** less current flows than through a single resistor, the equivalent resistance is larger. **In parallel** more current flows, the equivalent resistance is smaller – for 100 Ω ‖ 50 Ω even smaller than 50 Ω, the smallest single resistance.

Then, with 100 Ω + 50 Ω, you put the voltmeter across R₁ and R₂: 8.00 V across 100 Ω and 4.00 V across 50 Ω. Together that is the 12 V of the supply. The ratio 8 : 4 is exactly the ratio 100 : 50 of the resistances. So if you know the resistances, you can predict the partial voltages before measuring.

When building the parallel circuit 100 Ω ‖ 50 Ω the main current is made up of two branch currents: 120 mA through the 100 Ω resistor and 240 mA through the 50 Ω resistor, together 360 mA.`
  },
  why: {
    de: `**Reihe:** Es gibt nur einen Weg. Der Strom muss durch beide Widerstände hindurch, durch jeden fließt deshalb dieselbe Stromstärke. Jeder Widerstand „bremst“ den Strom, zusammen bremsen sie stärker – die Widerstände addieren sich. Die Spannung des Netzgeräts verteilt sich auf beide: Der größere Widerstand bekommt den größeren Anteil. Das nennt man [[spannungsteiler]].

**Parallel:** Hier gibt es zwei Wege, und an beiden liegt dieselbe Spannung, nämlich die vom Netzgerät. Jeder Zweig lässt so viel Strom durch, wie er allein auch durchlassen würde. In der Hauptleitung kommen beide Ströme zusammen, und das Netzgerät muss die Summe liefern. Fließt in einem Zweig weniger, bleibt der andere Zweig davon unberührt. Jeder neue Zweig ist ein zusätzlicher Weg – der Strom insgesamt wird größer, der Ersatzwiderstand kleiner. Der Strom teilt sich dabei so auf, dass der kleinere Widerstand mehr bekommt: durch 50 Ω fließen 240 mA, durch 100 Ω nur 120 mA – aber beide Zweige führen Strom.

Vergleich mit einer Straße: Eine Baustelle hintereinander an zwei Stellen hält den Verkehr stärker auf als eine. Zwei Spuren nebeneinander lassen mehr Autos pro Minute durch als eine. Der Vergleich passt gut für den Strom, nicht aber für die Spannung: Die Spannung ist nicht „verbraucht“, sie fällt nur an jedem Widerstand um einen bestimmten Betrag ab.

Wichtig: Die Aussagen gelten für das, was du im Labor gesehen hast – ideale Widerstände (50, 100, 200 Ω) und ein Netzgerät, das seine eingestellte Spannung hält.`,
    zh: `**串联：**只有一条路。电流必须依次通过两个电阻，所以通过每个电阻的电流大小相同。每个电阻都在“阻碍”电流，合起来阻碍更强——电阻相加。电源电压分配给两个电阻：电阻大的分到的电压也大。这就是[[spannungsteiler]]。

**并联：**有两条路，两条路两端的电压相同，都是电源电压。每条支路通过的电流，和它单独接在电源上时一样大。在干路里两股电流汇合，电源必须提供它们的总和。一条支路的电流变小，另一条支路不受影响。每多一条支路就多一条通路——总电流变大，等效电阻变小。电流这样分配：电阻较小的支路分到更多，50 Ω 中通过 240 mA，100 Ω 中只有 120 mA——但两条支路都有电流。

可以用公路来比喻：同一条路上前后有两处施工，比只有一处更耽误车流；并排两条车道，每分钟通过的车比一条车道多。这个比喻很适合电流，不适合电压：电压并没有被“用掉”，它只是在每个电阻上降低一定的数值。

注意：这些结论针对你在实验室里看到的情形——理想电阻（50、100、200 Ω）和一个能保持设定电压的电源。`,
    en: `**Series:** There is only one path. The current has to pass through both resistors, so the same current flows through each. Each resistor "holds back" the current, together they hold it back more – the resistances add up. The supply voltage is shared between the two: the larger resistor gets the larger share. This is called a [[spannungsteiler]].

**Parallel:** Here there are two paths, and both have the same voltage, namely that of the supply. Each branch lets through as much current as it would on its own. In the main line the two currents come together, and the supply has to deliver the sum. If less flows in one branch, the other branch is not affected. Every new branch is an extra path – the total current gets larger, the equivalent resistance smaller. The current divides so that the smaller resistor gets more: 240 mA flow through 50 Ω, only 120 mA through 100 Ω – but both branches carry current.

Compare it with a road: two roadworks one behind the other hold up traffic more than one. Two lanes side by side let more cars through per minute than one. The comparison fits the current well, but not the voltage: voltage is not "used up", it only drops by a certain amount across each resistor.

Important: these statements apply to what you saw in the lab – ideal resistors (50, 100, 200 Ω) and a supply that keeps its set voltage.`
  },
  formula: {
    intro: {
      de: 'Aus „gleicher Strom“ (Reihe) und „gleiche Spannung“ (parallel) lassen sich beide Formeln mit R = U / I herleiten.',
      zh: '由“电流相同”（串联）和“电压相同”（并联），再用 R = U / I，就能推出这两个公式。',
      en: 'From "same current" (series) and "same voltage" (parallel), both formulas follow with R = U / I.'
    },
    eq: 'Reihe: R = R₁ + R₂      Parallel: 1 / R = 1 / R₁ + 1 / R₂',
    read: {
      de: 'In Reihe: Ersatzwiderstand gleich R eins plus R zwei. Parallel: 1 / R gleich 1 / R₁ plus 1 / R₂. Für Spannungen in Reihe: U₁ / U₂ = R₁ / R₂.',
      zh: '串联：等效电阻等于 R₁ 加 R₂。并联：1 / R 等于 1 / R₁ 加 1 / R₂。串联时的电压：U₁ / U₂ = R₁ / R₂。',
      en: 'Series: equivalent resistance equals R one plus R two. Parallel: 1 / R equals 1 / R₁ plus 1 / R₂. For voltages in series: U₁ / U₂ = R₁ / R₂.'
    },
    symbols: [
      ['R', { de: 'Ersatzwiderstand in Ohm (Ω)', zh: '等效电阻，单位欧姆（Ω）', en: 'equivalent resistance in ohms (Ω)' }],
      ['R₁, R₂', { de: 'Einzelwiderstände in Ohm (Ω)', zh: '两个电阻，单位欧姆（Ω）', en: 'single resistances in ohms (Ω)' }],
      ['U, I', { de: 'Spannung am Netzgerät in Volt (V), Strom in der Hauptleitung in Ampere (A)', zh: '电源电压（V）与干路电流（A）', en: 'supply voltage in volts (V), main-line current in amperes (A)' }]
    ],
    example: {
      de: `**Reihe, 100 Ω + 50 Ω an 12 V:** R = 100 Ω + 50 Ω = **150 Ω**. Strom I = U / R = 12 V / 150 Ω = 0,08 A = **80 mA**. Teilspannungen: U₁ = 100 Ω · 0,08 A = **8 V**, U₂ = 50 Ω · 0,08 A = **4 V**.

**Parallel, 100 Ω ‖ 50 Ω an 12 V:** Zweigströme I₁ = 12 V / 100 Ω = 0,12 A = 120 mA und I₂ = 12 V / 50 Ω = 0,24 A = 240 mA. Zusammen I = **360 mA**, also R = 12 V / 0,36 A = **33,3 Ω**.

Mit der Formel: 1 / R = 1 / 100 Ω + 2 / 100 Ω = 3 / 100 Ω, also R = 100 Ω / 3 = 33,3 Ω – dasselbe Ergebnis.

**Probe an einem neuen Fall, 200 Ω ‖ 100 Ω:** 1 / R = 1 / 200 Ω + 2 / 200 Ω = 3 / 200 Ω, also R = 200 Ω / 3 = 66,7 Ω. Das ist kleiner als der kleinere Widerstand (100 Ω), wie es sein muss. Gerechnet wird mit konstanten Widerständen und Leitungen ohne eigenen Widerstand.`,
      zh: `**串联，100 Ω + 50 Ω 接 12 V：**R = 100 Ω + 50 Ω = **150 Ω**。电流 I = U / R = 12 V / 150 Ω = 0.08 A = **80 mA**。分电压：U₁ = 100 Ω · 0.08 A = **8 V**，U₂ = 50 Ω · 0.08 A = **4 V**。

**并联，100 Ω ‖ 50 Ω 接 12 V：**支路电流 I₁ = 12 V / 100 Ω = 0.12 A = 120 mA，I₂ = 12 V / 50 Ω = 0.24 A = 240 mA。合计 I = **360 mA**，所以 R = 12 V / 0.36 A = **33.3 Ω**。

用公式：1 / R = 1 / 100 Ω + 2 / 100 Ω = 3 / 100 Ω，所以 R = 100 Ω / 3 = 33.3 Ω——结果相同。

**再检验一个新例子，200 Ω ‖ 100 Ω：**1 / R = 1 / 200 Ω + 2 / 200 Ω = 3 / 200 Ω，所以 R = 200 Ω / 3 = 66.7 Ω。它比较小的那个电阻（100 Ω）还小，这正是应该有的结果。计算时假定电阻值不变，并且导线本身没有电阻。`,
      en: `**Series, 100 Ω + 50 Ω at 12 V:** R = 100 Ω + 50 Ω = **150 Ω**. Current I = U / R = 12 V / 150 Ω = 0.08 A = **80 mA**. Partial voltages: U₁ = 100 Ω · 0.08 A = **8 V**, U₂ = 50 Ω · 0.08 A = **4 V**.

**Parallel, 100 Ω ‖ 50 Ω at 12 V:** branch currents I₁ = 12 V / 100 Ω = 0.12 A = 120 mA and I₂ = 12 V / 50 Ω = 0.24 A = 240 mA. Together I = **360 mA**, so R = 12 V / 0.36 A = **33.3 Ω**.

With the formula: 1 / R = 1 / 100 Ω + 2 / 100 Ω = 3 / 100 Ω, so R = 100 Ω / 3 = 33.3 Ω – the same result.

**A check with a new case, 200 Ω ‖ 100 Ω:** 1 / R = 1 / 200 Ω + 2 / 200 Ω = 3 / 200 Ω, so R = 200 Ω / 3 = 66.7 Ω. That is smaller than the smaller resistor (100 Ω), as it must be. The calculation assumes constant resistances and wires with no resistance of their own.`
    },
    deeper: {
      de: 'Für genau zwei Widerstände gibt es eine Kurzform: R = (R₁ · R₂) / (R₁ + R₂), „Produkt durch Summe“. Mit 100 Ω und 50 Ω: 5000 Ω² / 150 Ω = 33,3 Ω. Für drei oder mehr Widerstände parallel addiert man einfach weitere Summanden 1 / R₃ …',
      zh: '恰好两个电阻时有一个简式：R = (R₁ · R₂) / (R₁ + R₂)，“积除以和”。用 100 Ω 和 50 Ω：5000 Ω² / 150 Ω = 33.3 Ω。三个或更多电阻并联时，只要继续加上 1 / R₃……',
      en: 'For exactly two resistors there is a short form: R = (R₁ · R₂) / (R₁ + R₂), "product over sum". With 100 Ω and 50 Ω: 5000 Ω² / 150 Ω = 33.3 Ω. For three or more resistors in parallel you simply add further terms 1 / R₃ …'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zwei 100-Ω-Widerstände parallel ergeben 200 Ω – es sind ja mehr Bauteile.“', zh: '“两个 100 Ω 电阻并联得 200 Ω——元件变多了嘛。”', en: '"Two 100 Ω resistors in parallel make 200 Ω – there are more parts."' },
      fix: {
        de: 'Es kommt nicht auf die Zahl der Bauteile an, sondern auf die Wege. Parallel hat der Strom zwei Wege, es fließen 240 mA statt 120 mA – der Ersatzwiderstand ist 50 Ω. Die 200 Ω gehören zur Reihenschaltung.',
        zh: '关键不在元件的数量，而在通路。并联时电流有两条路，流过的是 240 mA 而不是 120 mA——等效电阻是 50 Ω。200 Ω 是串联的结果。',
        en: 'What counts is not the number of parts but the number of paths. In parallel the current has two paths, 240 mA flow instead of 120 mA – the equivalent resistance is 50 Ω. The 200 Ω belongs to the series circuit.'
      }
    },
    {
      claim: { de: '„In Reihe wird der Strom nach dem ersten Widerstand kleiner – er wird ja verbraucht.“', zh: '“串联时电流经过第一个电阻后就变小了——被用掉了。”', en: '"In series the current gets smaller after the first resistor – it is used up."' },
      fix: {
        de: 'Strom wird nicht verbraucht. In der unverzweigten Reihenschaltung fließt an jeder Stelle dieselbe Stromstärke. Was sich ändert, ist die Spannung: Sie fällt an jedem Widerstand um einen Teil ab.',
        zh: '电流不会被用掉。在没有分支的串联电路里，每一处的电流大小都相同。变化的是电压：它在每个电阻上降低一部分。',
        en: 'Current is not used up. In the unbranched series circuit the same current flows everywhere. What changes is the voltage: it drops by a part across each resistor.'
      }
    },
    {
      claim: { de: '„Im Spannungsteiler bekommt der kleinere Widerstand die größere Spannung.“', zh: '“在分压电路里，较小的电阻分到较大的电压。”', en: '"In a voltage divider the smaller resistor gets the larger voltage."' },
      fix: {
        de: 'Es ist umgekehrt: Bei gleichem Strom ist U = R · I, also bekommt der **größere** Widerstand die größere Spannung. Bei dir waren es 8 V an 100 Ω und nur 4 V an 50 Ω.',
        zh: '恰好相反：电流相同时 U = R · I，所以**较大**的电阻分到较大的电压。在你的实验中，100 Ω 上是 8 V，50 Ω 上只有 4 V。',
        en: 'It is the other way round: with the same current U = R · I, so the **larger** resistor gets the larger voltage. In your experiment it was 8 V across 100 Ω and only 4 V across 50 Ω.'
      }
    },
    {
      claim: { de: '„Parallel braucht man keine Formel: R ist einfach der Mittelwert.“', zh: '“并联时不需要公式，R 就是两个电阻的平均值。”', en: '"In parallel you need no formula: R is just the average."' },
      fix: {
        de: 'Der Mittelwert von 100 Ω und 50 Ω wäre 75 Ω – gemessen hast du 33,3 Ω. Der Ersatzwiderstand einer Parallelschaltung liegt immer unter dem kleinsten Einzelwiderstand, ein Mittelwert läge dazwischen.',
        zh: '100 Ω 和 50 Ω 的平均值是 75 Ω——而你测得的是 33.3 Ω。并联电路的等效电阻总是小于最小的那个电阻，而平均值会落在两者之间。',
        en: 'The average of 100 Ω and 50 Ω would be 75 Ω – you measured 33.3 Ω. The equivalent resistance of a parallel circuit is always below the smallest single resistance, an average would lie between them.'
      }
    }
  ],
  life: {
    de: `**Steckdosen:** Die Geräte in einem Haus sind parallel geschaltet, damit jedes die volle Spannung der Steckdose bekommt. Jedes zusätzliche Gerät ist ein neuer Zweig, und der Strom in der Zuleitung steigt. Darum wird eine Mehrfachsteckdose mit sehr vielen Geräten zum Problem und die Sicherung löst aus. Ein Beispiel: Ein Wasserkocher mit 2 000 W zieht an 230 V etwa 8,7 A. Hängt ein zweiter gleicher Kocher parallel an derselben Leitung, verdoppelt sich der Strom in der Zuleitung auf etwa 17,4 A – mehr als die 16 A, für die eine übliche Haussicherung ausgelegt ist. Hält dieser Überstrom an, schaltet sie nach einiger Zeit ab.

**Bauteile aus der Bastelkiste:** Fehlt dir ein Widerstand mit einem bestimmten Wert, kannst du ihn aus zwei anderen zusammensetzen: zwei 100-Ω-Widerstände in Reihe geben 200 Ω, zwei gleiche parallel die Hälfte.

**Spannung aufteilen:** Mit zwei Widerständen in Reihe bekommt man aus einer Spannung einen Bruchteil davon – zum Beispiel 4 V aus 12 V: Das gelingt mit 100 Ω und 50 Ω, abgegriffen wird am 50-Ω-Widerstand. Das nutzen viele Messschaltungen.

**Nächste Stunde:** Im Heißleiter als Feuermelder geht es um einen Widerstand, dessen Wert von der Temperatur abhängt.`,
    zh: `**插座：**房子里的用电器是并联的，这样每个都能得到插座的全部电压。每多一个用电器就多一条支路，进线中的电流变大。所以一个插线板上插太多电器会出问题，保险丝会熔断。举个例子：一个 2 000 W 的电热水壶接在 230 V 上，电流约 8.7 A。如果同一条线路上再并联一个相同的水壶，进线中的电流就翻倍，约 17.4 A——超过了普通住宅保险装置的额定值 16 A。这样的过电流持续一段时间后，保险装置就会断开。

**手工箱里的元件：**缺一个特定阻值的电阻时，可以用两个别的电阻拼出来：两个 100 Ω 电阻串联得 200 Ω，两个相同电阻并联得一半。

**分配电压：**把两个电阻串联，就能从一个电压里得到其中一部分——例如从 12 V 得到 4 V：用 100 Ω 和 50 Ω，从 50 Ω 电阻两端取电压。许多测量电路都用到这一点。

**下一课：**在“用作火灾报警器的热敏电阻”里，我们研究一个阻值随温度变化的电阻。`,
    en: `**Sockets:** The devices in a house are connected in parallel so that each gets the full socket voltage. Every extra device is a new branch, and the current in the supply line rises. That is why a power strip with very many devices becomes a problem and the fuse trips. An example: a 2,000 W kettle draws about 8.7 A at 230 V. If a second identical kettle is connected in parallel on the same line, the current in the supply line doubles to about 17.4 A – more than the 16 A a typical household fuse is rated for. If this overcurrent lasts, the fuse cuts off after a while.

**Parts from the hobby box:** If you lack a resistor of a certain value, you can build it from two others: two 100 Ω resistors in series give 200 Ω, two identical ones in parallel give half.

**Dividing a voltage:** Two resistors in series give you a fraction of a voltage – for example 4 V out of 12 V: that works with 100 Ω and 50 Ω, taking the voltage across the 50 Ω resistor. Many measuring circuits use this.

**Next lesson:** The thermistor as a fire alarm is about a resistor whose value depends on the temperature.`
  },
  quiz: [
    {
      q: { de: 'Zwei Widerstände mit 47 Ω und 33 Ω sind in Reihe geschaltet. Wie groß ist der Ersatzwiderstand?', zh: '47 Ω 和 33 Ω 两个电阻串联。等效电阻是多少？', en: 'Two resistors of 47 Ω and 33 Ω are connected in series. What is the equivalent resistance?' },
      options: [
        { de: '80 Ω', zh: '80 Ω', en: '80 Ω' },
        { de: '19,4 Ω', zh: '19.4 Ω', en: '19.4 Ω' },
        { de: '40 Ω', zh: '40 Ω', en: '40 Ω' }
      ],
      answer: 0,
      explain: { de: 'In Reihe addieren sich die Widerstände: 47 Ω + 33 Ω = 80 Ω. 19,4 Ω wäre das Ergebnis der Parallelschaltung, 40 Ω der Mittelwert – beides passt nicht.', zh: '串联时电阻相加：47 Ω + 33 Ω = 80 Ω。19.4 Ω 是并联的结果，40 Ω 是平均值——都不对。', en: 'In series the resistances add: 47 Ω + 33 Ω = 80 Ω. 19.4 Ω would be the parallel result, 40 Ω the average – neither fits.' }
    },
    {
      q: { de: 'Zwei Widerstände mit je 200 Ω sind parallel geschaltet. Wie groß ist der Ersatzwiderstand?', zh: '两个各为 200 Ω 的电阻并联。等效电阻是多少？', en: 'Two resistors of 200 Ω each are connected in parallel. What is the equivalent resistance?' },
      options: [
        { de: '100 Ω', zh: '100 Ω', en: '100 Ω' },
        { de: '400 Ω', zh: '400 Ω', en: '400 Ω' },
        { de: '200 Ω', zh: '200 Ω', en: '200 Ω' }
      ],
      answer: 0,
      explain: { de: '1 / R = 1 / 200 Ω + 1 / 200 Ω = 2 / 200 Ω = 1 / 100 Ω. Zwei gleiche Widerstände parallel ergeben genau die Hälfte.', zh: '1 / R = 1 / 200 Ω + 1 / 200 Ω = 2 / 200 Ω = 1 / 100 Ω。两个相同的电阻并联，正好是一半。', en: '1 / R = 1 / 200 Ω + 1 / 200 Ω = 2 / 200 Ω = 1 / 100 Ω. Two identical resistors in parallel give exactly half.' }
    },
    {
      q: { de: 'Ein 300-Ω- und ein 100-Ω-Widerstand sind in Reihe an ein Netzgerät mit 12 V angeschlossen (sonst nichts weiter). Welche Spannung liegt am 100-Ω-Widerstand?', zh: '一个 300 Ω 和一个 100 Ω 的电阻串联接在 12 V 的电源上（没有其他元件）。100 Ω 电阻两端的电压是多少？', en: 'A 300 Ω and a 100 Ω resistor are connected in series to a 12 V supply (nothing else connected). What is the voltage across the 100 Ω resistor?' },
      options: [
        { de: '3 V', zh: '3 V', en: '3 V' },
        { de: '9 V', zh: '9 V', en: '9 V' },
        { de: '6 V', zh: '6 V', en: '6 V' },
        { de: '4 V', zh: '4 V', en: '4 V' }
      ],
      answer: 0,
      explain: { de: 'Gesamtwiderstand 400 Ω, Strom I = 12 V / 400 Ω = 0,03 A. Am 100-Ω-Widerstand: U = 100 Ω · 0,03 A = 3 V. Die 9 V liegen am 300-Ω-Widerstand. Kürzer: Die Spannungen verhalten sich wie 300 : 100 = 3 : 1.', zh: '总电阻 400 Ω，电流 I = 12 V / 400 Ω = 0.03 A。100 Ω 电阻上：U = 100 Ω · 0.03 A = 3 V。9 V 在 300 Ω 电阻上。更快：电压之比等于 300 : 100 = 3 : 1。', en: 'Total resistance 400 Ω, current I = 12 V / 400 Ω = 0.03 A. Across the 100 Ω resistor: U = 100 Ω · 0.03 A = 3 V. The 9 V are across the 300 Ω resistor. Quicker: the voltages are in the ratio 300 : 100 = 3 : 1.' }
    }
  ],
  ledger: [
    { v: 150, calc: () => 100 + 50, note: 'series 100+50, R in ohm' },
    { v: 80, calc: () => 12 / 150 * 1000, note: 'I in mA, series 100+50 at 12 V' },
    { v: 0.08, calc: () => 12 / 150, note: 'I in A, series 100+50' },
    { v: 200, calc: () => 100 + 100, note: 'series 100+100, R' },
    { v: 60, calc: () => 12 / 200 * 1000, note: 'I in mA, series 100+100' },
    { v: 240, calc: () => 12 / 50 * 1000, note: 'parallel 100||100: I = 2*120 mA; also branch of 50 ohm' },
    { v: 50, calc: () => 100 / 2, note: 'parallel 100||100, R' },
    { v: 360, calc: () => 12 / 100 * 1000 + 12 / 50 * 1000, note: 'parallel 100||50, I in mA' },
    { v: 0.36, calc: () => 0.12 + 0.24, note: 'I in A, parallel 100||50' },
    { v: 33.3, calc: () => 12 / 0.36, note: 'parallel 100||50, R' },
    { v: 120, calc: () => 12 / 100 * 1000, note: 'branch current through 100 ohm in mA' },
    { v: 0.12, calc: () => 12 / 100, note: 'I1 in A' },
    { v: 0.24, calc: () => 12 / 50, note: 'I2 in A' },
    { v: 8, calc: () => 100 * 0.08, note: 'U1 across 100 ohm' },
    { v: 4, calc: () => 50 * 0.08, note: 'U2 across 50 ohm' },
    { v: 3, calc: () => 100 * 12 / 400, note: 'quiz 3: voltage across 100 ohm; also 3 in 3/100' },
    { v: 5000, calc: () => 100 * 50, note: 'product R1*R2 in ohm squared' },
    { v: 66.7, calc: () => 200 * 100 / (200 + 100), note: 'parallel 200||100, R', approx: true },
    { v: 8.7, calc: () => 2000 / 230, note: 'kettle current in A at 230 V', approx: true },
    { v: 17.4, calc: () => 2 * 2000 / 230, note: 'two kettles, current in A', approx: true },
    { v: 75, calc: () => (100 + 50) / 2, note: 'wrong average of 100 and 50' },
    { v: 80, calc: () => 47 + 33, note: 'quiz 1' },
    { v: 19.4, calc: () => 47 * 33 / (47 + 33), note: 'quiz 1 wrong option parallel', approx: true },
    { v: 40, calc: () => (47 + 33) / 2, note: 'quiz 1 average' },
    { v: 400, calc: () => 300 + 100, note: 'quiz 3 total R; also wrong option 2*200' },
    { v: 0.03, calc: () => 12 / 400, note: 'quiz 3 current in A' },
    { v: 9, calc: () => 300 * 0.03, note: 'quiz 3 voltage across 300 ohm' }
  ]
});
