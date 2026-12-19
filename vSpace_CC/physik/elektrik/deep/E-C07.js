/* E-C07 · Wissen: Der Transformator / 变压器 / The transformer */
Lab.deep({
  id: 'E-C07',
  lead: {
    de: 'Ein [[transformator]] wandelt eine [[wechselspannung]] in eine höhere oder niedrigere um – ganz ohne leitende Verbindung zwischen den Spulen. Für den idealen, unbelasteten Transformator mit geschlossenem Eisenkern ist das Verhältnis der Spannungen das Verhältnis der Windungszahlen: **U₂ / U₁ = N₂ / N₁**. Die Leistung bleibt dabei (fast) gleich, darum verhalten sich die Ströme umgekehrt.',
    zh: '[[transformator]]可以把一个[[wechselspannung]]变成更高或更低的交流电压——两个线圈之间没有任何导线相连。对于理想的、空载的、铁芯闭合的变压器，电压之比等于匝数之比：**U₂ / U₁ = N₂ / N₁**。功率在此过程中（几乎）保持不变，所以电流之比正好相反。',
    en: 'A [[transformator]] turns an [[wechselspannung]] into a higher or lower one – with no conducting connection between the coils. For the ideal, unloaded transformer with a closed iron core the voltage ratio equals the turns ratio: **U₂ / U₁ = N₂ / N₁**. The power stays (almost) the same, so the currents are in the inverse ratio.'
  },
  seen: {
    de: `Im Versuch lag die [[primaerspule]] immer an U₁ = 6 V. Zuerst hast du Gleich- und Wechselspannung verglichen: Bei Gleichspannung zeigte der Spannungsmesser an der [[sekundaerspule]] 0 V, bei Wechselspannung 3 V (mit N₁ = 600, N₂ = 300).

Dann hast du die Sekundärspule gewechselt, N₁ = 600 blieb:

<table><tr><th>N₁</th><th>N₂</th><th>U₂</th><th>N₂ / N₁</th></tr><tr><td>600</td><td>300</td><td>3 V</td><td>0,5</td></tr><tr><td>600</td><td>600</td><td>6 V</td><td>1</td></tr><tr><td>600</td><td>1200</td><td>12 V</td><td>2</td></tr></table>

Danach blieb N₂ = 600 und du hast die Primärspule getauscht: Mit N₁ = 300 stieg U₂ auf 12 V (hochtransformiert), mit N₁ = 1200 sank es auf 3 V (heruntertransformiert).

Beim Joch-Versuch (N₁ = N₂ = 600) hat der Spannungsmesser mit Joch 6 V gezeigt, ohne Joch nur noch 2,1 V (angezeigt: 2,10 V) – also etwas mehr als ein Drittel. Der Faktor 0,35 ist ein Wert des Labormodells; wie viel Spannung ohne Joch wirklich ankommt, hängt vom Aufbau ab.

Zuletzt hing eine Lampe mit 10 Ω an der Sekundärspule:

<table><tr><th>N₁ / N₂</th><th>U₂</th><th>I₂</th><th>I₁</th><th>Leistung U₁·I₁ = U₂·I₂</th></tr><tr><td>600 / 300</td><td>3 V</td><td>0,30 A</td><td>0,15 A</td><td>0,90 W</td></tr><tr><td>300 / 600</td><td>12 V</td><td>1,20 A</td><td>2,40 A</td><td>14,40 W</td></tr></table>

Wo die Spannung steigt, sinkt der Strom – und umgekehrt.`,
    zh: `实验中原线圈始终接 U₁ = 6 V。你先比较了直流和交流：接直流时，副线圈上的电压表显示 0 V；接交流时显示 3 V（N₁ = 600，N₂ = 300）。

然后你更换副线圈，N₁ = 600 保持不变：

<table><tr><th>N₁</th><th>N₂</th><th>U₂</th><th>N₂ / N₁</th></tr><tr><td>600</td><td>300</td><td>3 V</td><td>0.5</td></tr><tr><td>600</td><td>600</td><td>6 V</td><td>1</td></tr><tr><td>600</td><td>1200</td><td>12 V</td><td>2</td></tr></table>

接着 N₂ = 600 保持不变，你更换了原线圈：N₁ = 300 时 U₂ 升到 12 V（升压），N₁ = 1200 时降到 3 V（降压）。

做铁轭实验时（N₁ = N₂ = 600），有铁轭时电压表显示 6 V，没有铁轭时只剩 2.1 V（显示为 2.10 V）——略多于三分之一。0.35 这个系数是实验室模型中设定的值；没有铁轭时真正剩下多少电压，取决于装置的构造。

最后，副线圈上接了一个 10 Ω 的灯泡：

<table><tr><th>N₁ / N₂</th><th>U₂</th><th>I₂</th><th>I₁</th><th>功率 U₁·I₁ = U₂·I₂</th></tr><tr><td>600 / 300</td><td>3 V</td><td>0.30 A</td><td>0.15 A</td><td>0.90 W</td></tr><tr><td>300 / 600</td><td>12 V</td><td>1.20 A</td><td>2.40 A</td><td>14.40 W</td></tr></table>

电压升高的地方，电流减小——反之亦然。`,
    en: `In the experiment the [[primaerspule]] was always connected to U₁ = 6 V. First you compared direct and alternating voltage: with direct voltage the voltmeter on the [[sekundaerspule]] showed 0 V, with alternating voltage 3 V (with N₁ = 600, N₂ = 300).

Then you changed the secondary coil, N₁ = 600 stayed:

<table><tr><th>N₁</th><th>N₂</th><th>U₂</th><th>N₂ / N₁</th></tr><tr><td>600</td><td>300</td><td>3 V</td><td>0.5</td></tr><tr><td>600</td><td>600</td><td>6 V</td><td>1</td></tr><tr><td>600</td><td>1200</td><td>12 V</td><td>2</td></tr></table>

After that N₂ = 600 stayed and you swapped the primary coil: with N₁ = 300, U₂ rose to 12 V (stepped up), with N₁ = 1200 it fell to 3 V (stepped down).

In the yoke experiment (N₁ = N₂ = 600) the voltmeter showed 6 V with the yoke and only 2.1 V without it (displayed: 2.10 V) – a little over a third. The factor 0.35 is a value of the lab model; how much voltage really arrives without a yoke depends on the set-up.

Finally a lamp of 10 Ω was connected to the secondary coil:

<table><tr><th>N₁ / N₂</th><th>U₂</th><th>I₂</th><th>I₁</th><th>power U₁·I₁ = U₂·I₂</th></tr><tr><td>600 / 300</td><td>3 V</td><td>0.30 A</td><td>0.15 A</td><td>0.90 W</td></tr><tr><td>300 / 600</td><td>12 V</td><td>1.20 A</td><td>2.40 A</td><td>14.40 W</td></tr></table>

Where the voltage goes up, the current goes down – and the other way round.`
  },
  why: {
    de: `Der Strom in der Primärspule macht den Eisenkern zu einem Elektromagneten. Bei Wechselspannung wechselt der Strom ständig Richtung und Stärke, also ändert sich auch das Magnetfeld im Kern ständig. Der Kern führt dieses Feld durch die Sekundärspule, und dort wirkt [[induktion]]: Ein sich änderndes Feld induziert eine Spannung. Bei Gleichspannung ist das Feld nach dem Einschalten konstant – es wird nichts induziert, U₂ bleibt 0 V.

Warum zählen die Windungen? Bei geschlossenem Kern geht dasselbe wechselnde Feld durch jede einzelne Windung beider Spulen, und jede Windung bekommt davon gleich viel Spannung ab. Die Spannungen aller Windungen einer Spule addieren sich, wie bei hintereinandergeschalteten Batterien. Doppelt so viele Windungen auf der Sekundärseite – doppelte Spannung.

Das Joch schließt den Eisenkern zum Ring. Ohne Joch geht ein großer Teil des Feldes an der Sekundärspule vorbei. Im Versuch kamen dann nur 35 % der Spannung an: 0,35 · 6 V = 2,1 V. Diese 0,35 sind ein Wert des Labormodells, kein Naturgesetz.

Nun zur Energie. Ein Transformator **erzeugt keine Energie**. Was die Sekundärseite abgibt, muss die Primärseite hineinstecken. Im idealen Fall (ohne Verluste) gilt U₁ · I₁ = U₂ · I₂. Steigt die Spannung auf das Doppelte, kann der Strom nur halb so groß sein. Das zeigt deine Messung: 6 V · 2,40 A = 14,4 W auf der Primärseite und 12 V · 1,20 A = 14,4 W auf der Sekundärseite.

Ein Vergleich: Ein Getriebe am Fahrrad tauscht Kraft gegen Weg, ein Transformator tauscht Spannung gegen Strom. Gewonnen wird dabei nichts, nur umgewandelt.`,
    zh: `原线圈中的电流使铁芯成为电磁铁。接交流电压时，电流的方向和大小不断变化，所以铁芯中的磁场也不断变化。铁芯把这个磁场引导着穿过副线圈，在那里发生[[induktion]]：变化的磁场感应出电压。接直流电压时，接通之后磁场保持不变——不会感应出电压，U₂ 始终是 0 V。

为什么匝数起作用？在铁芯闭合时，同一个变化的磁场穿过两个线圈的每一匝，每一匝得到的电压一样多。一个线圈里所有匝的电压相加，就像串联的电池。副线圈的匝数多一倍，电压就大一倍。

铁轭把铁芯连成一个闭合的环。没有铁轭时，有很大一部分磁场不经过副线圈。实验中这时只剩 35 % 的电压：0.35 × 6 V = 2.1 V。这个 0.35 是实验室模型中的设定值，不是自然规律。

再来说能量。变压器**不会产生能量**。副线圈一侧输出多少，原线圈一侧就必须输入多少。在理想情况下（没有损失）：U₁ · I₁ = U₂ · I₂。电压升高到两倍，电流就只能是一半。你的测量说明了这一点：原线圈一侧 6 V × 2.40 A = 14.4 W，副线圈一侧 12 V × 1.20 A = 14.4 W。

打个比方：自行车的变速器是用力换距离，变压器是用电压换电流。什么也没有多出来，只是换了一种形式。`,
    en: `The current in the primary coil turns the iron core into an electromagnet. With alternating voltage the current keeps changing direction and size, so the magnetic field in the core keeps changing too. The core guides this field through the secondary coil, where [[induktion]] takes over: a changing field induces a voltage. With direct voltage the field is constant after switching on – nothing is induced, U₂ stays 0 V.

Why do the turns count? With a closed core the same changing field passes through every single turn of both coils, and every turn gets the same voltage from it. The voltages of all turns of a coil add up, like batteries in series. Twice as many turns on the secondary side – twice the voltage.

The yoke closes the iron core into a ring. Without it a large part of the field misses the secondary coil. In the experiment only 35 % of the voltage arrived then: 0.35 · 6 V = 2.1 V. This 0.35 is a value of the lab model, not a law of nature.

Now the energy. A transformer **does not create energy**. What the secondary side delivers, the primary side must put in. In the ideal case (no losses) U₁ · I₁ = U₂ · I₂. If the voltage doubles, the current can only be half as large. Your measurement shows it: 6 V · 2.40 A = 14.4 W on the primary side and 12 V · 1.20 A = 14.4 W on the secondary side.

A comparison: a bicycle gear trades force for distance, a transformer trades voltage for current. Nothing is gained, only converted.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen beschreiben den idealen (verlustfreien) Transformator mit aufgelegtem Joch: eine für die Spannungen, eine für die Ströme. Die Stromgleichung folgt aus der Energieerhaltung; die Spannungsgleichung gilt, solange das Feld ganz durch beide Spulen geht.',
      zh: '两个等式描述装有铁轭的理想（无损失）变压器：一个关于电压，一个关于电流。电流公式来自能量守恒；只要磁场完全穿过两个线圈，电压公式就成立。',
      en: 'Two equations describe the ideal (loss-free) transformer with the yoke on: one for the voltages, one for the currents. The current equation follows from conservation of energy; the voltage equation holds as long as the field passes completely through both coils.'
    },
    eq: 'U₂ / U₁ = N₂ / N₁   und   I₁ / I₂ = N₂ / N₁',
    read: {
      de: 'Das Spannungsverhältnis ist gleich dem Windungsverhältnis; das Stromverhältnis I₁ zu I₂ ist ebenfalls N₂ zu N₁ – die Ströme verhalten sich umgekehrt wie die Windungszahlen. Aufgelöst: U₂ = U₁ · N₂ / N₁.',
      zh: '电压之比等于匝数之比；电流之比 I₁ 比 I₂ 同样等于 N₂ 比 N₁——电流之比与匝数之比相反。变形：U₂ = U₁ · N₂ / N₁。',
      en: 'The voltage ratio equals the turns ratio; the current ratio I₁ to I₂ is also N₂ to N₁ – the currents are in the inverse ratio of the turns. Rearranged: U₂ = U₁ · N₂ / N₁.'
    },
    symbols: [
      ['U₁, U₂', { de: 'Spannung an Primär- bzw. Sekundärspule in Volt (V)', zh: '原线圈、副线圈的电压，单位伏特（V）', en: 'voltage at primary / secondary coil in volts (V)' }],
      ['N₁, N₂', { de: 'Windungszahl von Primär- bzw. Sekundärspule (ohne Einheit)', zh: '原线圈、副线圈的匝数（无单位）', en: 'number of turns of primary / secondary coil (no unit)' }],
      ['I₁, I₂', { de: 'Stromstärke in Primär- bzw. Sekundärspule in Ampere (A)', zh: '原线圈、副线圈中的电流，单位安培（A）', en: 'current in primary / secondary coil in amperes (A)' }]
    ],
    example: {
      de: `Mit den Zahlen aus dem Versuch: N₁ = 300, N₂ = 600, U₁ = 6 V.

Spannung: U₂ = 6 V · 600 / 300 = **12 V**.

Die Lampe hat 10 Ω, also I₂ = U₂ / R = 12 V / 10 Ω = **1,20 A**.

Strom auf der Primärseite: I₁ = I₂ · N₂ / N₁ = 1,20 A · 600 / 300 = **2,40 A**.

Probe mit der Leistung: P₁ = 6 V · 2,40 A = **14,4 W** und P₂ = 12 V · 1,20 A = **14,4 W**. Beide Werte sind gleich.`,
      zh: `用实验中的数据：N₁ = 300，N₂ = 600，U₁ = 6 V。

电压：U₂ = 6 V × 600 / 300 = **12 V**。

灯泡是 10 Ω，所以 I₂ = U₂ / R = 12 V / 10 Ω = **1.20 A**。

原线圈一侧的电流：I₁ = I₂ · N₂ / N₁ = 1.20 A × 600 / 300 = **2.40 A**。

用功率检验：P₁ = 6 V × 2.40 A = **14.4 W**，P₂ = 12 V × 1.20 A = **14.4 W**。两者相等。`,
      en: `With the numbers from the experiment: N₁ = 300, N₂ = 600, U₁ = 6 V.

Voltage: U₂ = 6 V · 600 / 300 = **12 V**.

The lamp has 10 Ω, so I₂ = U₂ / R = 12 V / 10 Ω = **1.20 A**.

Current on the primary side: I₁ = I₂ · N₂ / N₁ = 1.20 A · 600 / 300 = **2.40 A**.

Check with the power: P₁ = 6 V · 2.40 A = **14.4 W** and P₂ = 12 V · 1.20 A = **14.4 W**. Both are equal.`
    },
    deeper: {
      de: 'Aus U₂ / U₁ = N₂ / N₁ und U₁ · I₁ = U₂ · I₂ folgt die Stromgleichung: I₁ / I₂ = U₂ / U₁ = N₂ / N₁. Beide Gleichungen gelten nur für den idealen Transformator. Bei einem echten gehen einige Prozent als Wärme in Spulen und Kern verloren, dann ist P₂ etwas kleiner als P₁.',
      zh: '由 U₂ / U₁ = N₂ / N₁ 和 U₁ · I₁ = U₂ · I₂ 得到电流公式：I₁ / I₂ = U₂ / U₁ = N₂ / N₁。两个等式都只适用于理想变压器。真实变压器中有百分之几的能量以热的形式损失在线圈和铁芯中，此时 P₂ 略小于 P₁。',
      en: 'From U₂ / U₁ = N₂ / N₁ and U₁ · I₁ = U₂ · I₂ follows the current equation: I₁ / I₂ = U₂ / U₁ = N₂ / N₁. Both equations hold only for the ideal transformer. In a real one a few percent are lost as heat in the coils and the core, so P₂ is a little smaller than P₁.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Transformator funktioniert auch an einer Batterie.“', zh: '“变压器也可以接在电池上使用。”', en: '"A transformer also works on a battery."' },
      fix: {
        de: 'Eine Batterie liefert Gleichspannung. Das Feld im Kern ist dann konstant, und die Sekundärspule zeigt 0 V. Nur beim Ein- und Ausschalten ändert sich das Feld kurz. Dauerhaft braucht der Transformator Wechselspannung.',
        zh: '电池提供的是直流电压。此时铁芯中的磁场恒定，副线圈上是 0 V。只有在接通和断开的瞬间磁场才短暂变化。要持续工作，变压器需要交流电压。',
        en: 'A battery supplies direct voltage. The field in the core is then constant and the secondary coil shows 0 V. Only when switching on and off does the field change briefly. For lasting operation a transformer needs alternating voltage.'
      }
    },
    {
      claim: { de: '„Ein Transformator, der die Spannung verdoppelt, liefert auch doppelt so viel Strom.“', zh: '“把电压加倍的变压器，输出的电流也加倍。”', en: '"A transformer that doubles the voltage also delivers double the current."' },
      fix: {
        de: 'Dann hätte die Sekundärseite viermal so viel Leistung wie die Primärseite – Energie aus dem Nichts. Im Versuch war bei doppelter Spannung (12 V statt 6 V) der Strom auf der Sekundärseite nur halb so groß wie auf der Primärseite (1,20 A statt 2,40 A).',
        zh: '那样的话，副线圈一侧的功率就是原线圈一侧的四倍——能量凭空出现了。实验中，电压加倍（12 V 对 6 V）时，副线圈一侧的电流只有原线圈一侧的一半（1.20 A 对 2.40 A）。',
        en: 'Then the secondary side would have four times the power of the primary side – energy from nothing. In the experiment, with double the voltage (12 V instead of 6 V), the current on the secondary side was only half of that on the primary side (1.20 A instead of 2.40 A).'
      }
    },
    {
      claim: { de: '„Ohne Joch funktioniert der Transformator gar nicht.“', zh: '“没有铁轭，变压器根本不能工作。”', en: '"Without the yoke the transformer does not work at all."' },
      fix: {
        de: 'Er funktioniert schlechter: Im Versuch kamen ohne Joch noch 2,1 V an statt 6 V (Labormodell: Faktor 0,35). Ein Teil des Feldes geht an der Sekundärspule vorbei. Das Joch macht den Transformator wirksam, aber nicht erst möglich.',
        zh: '只是效果变差：实验中没有铁轭时仍有 2.1 V，而不是 6 V（实验室模型：系数 0.35）。一部分磁场没有经过副线圈。铁轭使变压器更有效，而不是使它成为可能的前提。',
        en: 'It works worse: in the experiment 2.1 V still arrived without the yoke instead of 6 V (lab model: factor 0.35). Part of the field misses the secondary coil. The yoke makes the transformer effective, but is not what makes it possible in the first place.'
      }
    },
    {
      claim: { de: '„Die Spannung der Sekundärspule hängt nur von N₂ ab.“', zh: '“副线圈的电压只取决于 N₂。”', en: '"The voltage of the secondary coil depends only on N₂."' },
      fix: {
        de: 'Es zählt das Verhältnis N₂ / N₁. Mit N₂ = 600 gab es bei N₁ = 300 12 V, bei N₁ = 600 6 V und bei N₁ = 1200 nur 3 V.',
        zh: '起作用的是比值 N₂ / N₁。N₂ = 600 时，N₁ = 300 得到 12 V，N₁ = 600 得到 6 V，N₁ = 1200 只有 3 V。',
        en: 'What counts is the ratio N₂ / N₁. With N₂ = 600 you got 12 V at N₁ = 300, 6 V at N₁ = 600 and only 3 V at N₁ = 1200.'
      }
    }
  ],
  life: {
    de: `**Hochspannungsleitungen:** Ein Kraftwerk liefert viel Leistung. Transformiert man die Spannung auf das 1000-Fache, braucht man für dieselbe Leistung nur ein Tausendstel des Stroms (P = U · I). Bei gleicher Leitung sinken die Leitungsverluste P = I² · R dann auf ein Millionstel, weil der Strom quadriert wird. Darum arbeiten die Höchstspannungsleitungen des Übertragungsnetzes mit bis zu 380 000 V, und vor den Städten transformieren Umspannwerke die Spannung wieder herunter.

**Netzteile:** Viele Geräte brauchen viel weniger als 230 V. Ein Netzteil mit Transformator setzt die Spannung herunter, bevor sie das Gerät erreicht. Das geht nur, weil das Stromnetz Wechselspannung liefert.

**Schutz:** Primär- und Sekundärseite sind nur durch das Magnetfeld verbunden, nicht durch einen Draht. Wegen dieser Trennung nutzt man Transformatoren auch dort, wo ein Gerät keine leitende Verbindung zum Netz haben soll.

Im Versuch hat ein sich änderndes Magnetfeld die Spannung erzeugt. Die nächste Lektion zeigt, wie Licht direkt Spannung und Strom erzeugt: **Die Solarzelle**.`,
    zh: `**高压输电线：** 发电厂输出很大的功率。把电压升高到 1000 倍，输送同样的功率只需要千分之一的电流（P = U · I）。线路不变时，线路损失 P = I² · R 就降到百万分之一，因为电流是平方。因此输电网的高压线路最高使用 380 000 V，到了城市附近，变电站再把电压降下来。

**电源适配器：** 许多电器需要的电压远低于 230 V。带变压器的电源适配器在电压进入电器之前先把它降低。这只有在电网提供交流电压时才行得通。

**安全：** 原线圈和副线圈之间只靠磁场联系，没有导线。由于这种隔离，在不希望电器与电网有导线相连的场合，也会使用变压器。

实验中，是变化的磁场产生了电压。下一课将看到光怎样直接产生电压和电流：**太阳能电池**。`,
    en: `**High-voltage lines:** A power station delivers a lot of power. If you step the voltage up 1000 times, you need only a thousandth of the current for the same power (P = U · I). For the same line the losses P = I² · R then drop to a millionth, because the current is squared. That is why the extra-high-voltage lines of the grid work at up to 380,000 V, and before the towns, substations step the voltage down again.

**Power supplies:** Many devices need much less than 230 V. A power supply with a transformer lowers the voltage before it reaches the device. This only works because the mains supply alternating voltage.

**Protection:** The primary and secondary sides are linked only by the magnetic field, not by a wire. Because of this separation, transformers are also used where a device should have no conducting connection to the mains.

In the experiment a changing magnetic field produced the voltage. The next lesson shows how light produces voltage and current directly: **The solar cell**.`
  },
  quiz: [
    {
      q: { de: 'Ein Transformator hat 1200 Windungen auf der Primärseite und 300 auf der Sekundärseite. An der Primärspule liegen 6 V Wechselspannung. Welche Spannung zeigt der Spannungsmesser an der Sekundärspule (Joch aufgelegt, ideal, ohne Lampe)?', zh: '变压器的原线圈有 1200 匝，副线圈有 300 匝。原线圈接 6 V 交流电压。装上铁轭、理想情况下、不接灯泡时，副线圈上的电压表显示多少？', en: 'A transformer has 1200 turns on the primary side and 300 on the secondary side. 6 V of alternating voltage is applied to the primary coil. What voltage does the voltmeter on the secondary coil show (yoke on, ideal, no lamp)?' },
      options: [
        { de: '1,5 V', zh: '1.5 V', en: '1.5 V' },
        { de: '24 V', zh: '24 V', en: '24 V' },
        { de: '6 V', zh: '6 V', en: '6 V' },
        { de: '0 V', zh: '0 V', en: '0 V' }
      ],
      answer: 0,
      explain: { de: 'U₂ = U₁ · N₂ / N₁ = 6 V · 300 / 1200 = 1,5 V. 24 V käme heraus, wenn man das Verhältnis falsch herum nimmt. 0 V gäbe es nur bei Gleichspannung.', zh: 'U₂ = U₁ · N₂ / N₁ = 6 V × 300 / 1200 = 1.5 V。把比值颠倒就会得到 24 V。只有接直流电压时才会是 0 V。', en: 'U₂ = U₁ · N₂ / N₁ = 6 V · 300 / 1200 = 1.5 V. You get 24 V if you turn the ratio upside down. 0 V would only occur with direct voltage.' }
    },
    {
      q: { de: 'Ein idealer Transformator (ohne Verluste) setzt 6 V auf 12 V herauf. Auf der Sekundärseite fließen 1,20 A. Wie groß ist die Stromstärke auf der Primärseite?', zh: '一个理想变压器（没有损失）把 6 V 升到 12 V。副线圈一侧的电流是 1.20 A。原线圈一侧的电流是多大？', en: 'An ideal transformer (no losses) steps 6 V up to 12 V. On the secondary side 1.20 A flows. How large is the current on the primary side?' },
      options: [
        { de: '2,40 A', zh: '2.40 A', en: '2.40 A' },
        { de: '0,60 A', zh: '0.60 A', en: '0.60 A' },
        { de: '1,20 A', zh: '1.20 A', en: '1.20 A' },
        { de: '12 A', zh: '12 A', en: '12 A' }
      ],
      answer: 0,
      explain: { de: 'Ohne Verluste ist U₁ · I₁ = U₂ · I₂ = 12 V · 1,20 A = 14,4 W. Also I₁ = 14,4 W / 6 V = 2,40 A. Die Primärseite muss denselben Strom-mal-Spannung-Wert liefern, hat aber nur die halbe Spannung.', zh: '没有损失时，U₁ · I₁ = U₂ · I₂ = 12 V × 1.20 A = 14.4 W。所以 I₁ = 14.4 W / 6 V = 2.40 A。原线圈一侧要提供同样的功率，但电压只有一半。', en: 'Without losses U₁ · I₁ = U₂ · I₂ = 12 V · 1.20 A = 14.4 W. So I₁ = 14.4 W / 6 V = 2.40 A. The primary side must supply the same power but has only half the voltage.' }
    },
    {
      q: { de: 'Eine Überlandleitung überträgt eine feste Leistung. Die Spannung wird auf das 10-Fache erhöht. Um welchen Faktor sinkt die Verlustleistung P = I² · R in der Leitung (gleiche Leitung, ideale Transformation)?', zh: '一条输电线传输固定的功率。电压升高到原来的 10 倍。输电线中的损失功率 P = I² · R 减小到原来的多少（同一条输电线，理想变压）？', en: 'An overhead line transmits a fixed power. The voltage is raised 10 times. By what factor does the loss P = I² · R in the line drop (same line, ideal transformation)?' },
      options: [
        { de: 'auf 1/100', zh: '减小到 1/100', en: 'to 1/100' },
        { de: 'auf 1/10', zh: '减小到 1/10', en: 'to 1/10' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie steigt auf das 100-Fache.', zh: '增大到 100 倍。', en: 'It rises 100 times.' }
      ],
      answer: 0,
      explain: { de: 'Bei gleicher Leistung wird der Strom auf 1/10 kleiner (P = U · I). Wegen I² sinken die Verluste auf (1/10)² = 1/100.', zh: '功率相同时，电流减小到原来的 1/10（P = U · I）。由于 P = I² · R 中电流是平方，损失降到 (1/10)² = 1/100。', en: 'For the same power the current falls to 1/10 (P = U · I). Because of the I², the losses fall to (1/10)² = 1/100.' }
    }
  ],
  ledger: [
    { v: 0.35, calc: () => 2.1 / 6, note: 'lab-model factor without yoke' },
    { v: 35, calc: () => 0.35 * 100, note: 'percent' },
    { v: 3, calc: () => 6 * 300 / 600, note: 'U2 at N1 600, N2 300 (V)' },
    { v: 6, calc: () => 6 * 600 / 600, note: 'U2 at N1 = N2 = 600' },
    { v: 12, calc: () => 6 * 1200 / 600, note: 'U2 at N1 600, N2 1200' },
    { v: 0.5, calc: () => 300 / 600, note: 'N2/N1 = 0.5' },
    { v: 2, calc: () => 1200 / 600, note: 'N2/N1 = 2' },
    { v: 2.1, calc: () => 6 * 0.35, note: 'U2 without yoke (35 %)' },
    { v: 0.30, calc: () => 3 / 10, note: 'I2 at 3 V, 10 ohm' },
    { v: 0.15, calc: () => 3 * 0.3 / 6, note: 'I1 at N1 600, N2 300' },
    { v: 1.20, calc: () => 12 / 10, note: 'I2 at 12 V' },
    { v: 2.40, calc: () => 12 * 1.2 / 6, note: 'I1 at N1 300, N2 600' },
    { v: 0.9, calc: () => 3 * 0.3, note: 'P2 = P1 in W' },
    { v: 14.4, calc: () => 12 * 1.2, note: 'P2 in W' },
    { v: 14.4, calc: () => 6 * 2.4, note: 'P1 in W' },
    { v: 1.5, calc: () => 6 * 300 / 1200, note: 'quiz 1' },
    { v: 24, calc: () => 6 * 1200 / 300, note: 'quiz 1 wrong option (inverted ratio)' },
    { v: 0.01, calc: () => 1 / 100, note: 'loss factor 1/100 as (1/10)^2' },
    { v: 100, calc: () => 10 * 10, note: 'quiz 3 wrong option' },
    { v: 1000000, calc: () => 1000 * 1000, note: 'losses drop to a millionth' }
  ]
});
