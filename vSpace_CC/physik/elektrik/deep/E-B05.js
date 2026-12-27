/* E-B05 · Wissen: Die Spannung messen / 测量电压 / Measuring voltage */
Lab.deep({
  id: 'E-B05',
  lead: {
    de: 'Die [[spannung]] U ist der „Antrieb“ des Stroms. Du misst sie mit dem [[voltmeter]], das **parallel** zum Bauteil angeschlossen wird. In der Reihenschaltung teilt sich die Spannung auf (**U = U₁ + U₂**), in der Parallelschaltung liegt an jedem Zweig die volle Spannung (**U = U₁ = U₂**).',
    zh: '[[spannung]] U 是电流的“推动力”。你用[[voltmeter]]测量它，电压表要与元件**并联**。串联电路中电压被分配（**U = U₁ + U₂**），并联电路中每条支路两端都是全部电压（**U = U₁ = U₂**）。',
    en: 'The [[spannung]] U is what "drives" the current. You measure it with the [[voltmeter]], which is connected **in parallel** with the part. In a series circuit the voltage is shared (**U = U₁ + U₂**); in a parallel circuit every branch has the full voltage (**U = U₁ = U₂**).'
  },
  seen: {
    de: `Zuerst war eine 6-V-Lampe an das Netzgerät angeschlossen. Das Voltmeter am Netzgerät und an der Lampe zeigte beide Male **6,00 V**: Die ganze Spannung des Netzgeräts liegt an der Lampe.

Dann hast du zwei gleiche Lampen (6 V / 3 W) in Reihe an 12 V gelegt. Deine Messwerte:

<table><tr><th>Voltmeter an …</th><th>U</th></tr><tr><td>Netzgerät</td><td>12,00 V</td></tr><tr><td>L₁</td><td>6,00 V</td></tr><tr><td>L₂</td><td>6,00 V</td></tr><tr><td>Verbindungskabel</td><td>0,00 V</td></tr></table>

Die Spannung teilt sich: 12 V = 6 V + 6 V.

Bei **verschiedenen** Lampen in Reihe an 12 V – Lampe 6 V / 3 W (etwa 12 Ω) und Lampe 12 V / 3 W (etwa 48 Ω) – bekam die 6-V-Lampe nur **1,49 V**, die 12-V-Lampe dagegen **10,51 V**. Der Strom war in beiden gleich groß (232,4 mA). Die 6-V-Lampe glimmte nur schwach.

In der **Parallelschaltung** (6 V, beide Lampen) zeigte das Voltmeter am Netzgerät und an beiden Lampen immer **6,00 V**.

Zum Schluss war in der Reihenschaltung an 12 V die Lampe L₂ herausgeschraubt. An der **Lücke** (Halter 2) lagen **12 V**, an L₁ dagegen **0 V** – obwohl kein Strom floss.`,
    zh: `一开始电源上接着一个 6 V 灯泡。电压表接在电源和灯泡两端，两次都显示 **6.00 V**：电源的全部电压都加在灯泡上。

然后你把两个相同的灯泡（6 V / 3 W）串联接到 12 V 上。你的测量值：

<table><tr><th>电压表接在……</th><th>U</th></tr><tr><td>电源</td><td>12.00 V</td></tr><tr><td>L₁</td><td>6.00 V</td></tr><tr><td>L₂</td><td>6.00 V</td></tr><tr><td>连接导线</td><td>0.00 V</td></tr></table>

电压被分配：12 V = 6 V + 6 V。

把**不同**的灯泡串联接到 12 V 上——6 V / 3 W 灯泡（约 12 Ω）和 12 V / 3 W 灯泡（约 48 Ω）——6 V 灯泡只分到 **1.49 V**，12 V 灯泡却分到 **10.51 V**。两个灯泡里的电流相同（232.4 mA）。6 V 灯泡只发出微弱的光。

在**并联电路**（6 V，两个灯泡）中，电压表接在电源和两个灯泡两端，读数始终是 **6.00 V**。

最后，在 12 V 的串联电路中，灯泡 L₂ 被拧下来了。**断开处**（支架 2）有 **12 V**，而 L₁ 两端是 **0 V**——尽管没有电流。`,
    en: `First a 6 V bulb was connected to the power supply. The voltmeter across the supply and across the bulb read **6.00 V** both times: the whole supply voltage is across the bulb.

Then you put two identical bulbs (6 V / 3 W) in series on 12 V. Your readings:

<table><tr><th>Voltmeter across …</th><th>U</th></tr><tr><td>supply</td><td>12.00 V</td></tr><tr><td>L₁</td><td>6.00 V</td></tr><tr><td>L₂</td><td>6.00 V</td></tr><tr><td>connecting lead</td><td>0.00 V</td></tr></table>

The voltage is shared: 12 V = 6 V + 6 V.

With **different** bulbs in series on 12 V – bulb 6 V / 3 W (about 12 Ω) and bulb 12 V / 3 W (about 48 Ω) – the 6 V bulb got only **1.49 V**, the 12 V bulb **10.51 V**. The current was the same in both (232.4 mA). The 6 V bulb glowed only faintly.

In the **parallel circuit** (6 V, both bulbs) the voltmeter across the supply and across both bulbs always read **6.00 V**.

Finally, in the series circuit on 12 V, bulb L₂ was unscrewed. Across the **gap** (holder 2) there were **12 V**, across L₁ **0 V** – although no current flowed.`
  },
  why: {
    de: `Stell dir das Netzgerät als Pumpe vor, die ein „Gefälle“ aufrechterhält. Die Spannung sagt, wie groß dieses Gefälle zwischen zwei Punkten ist. Darum misst man sie **zwischen** zwei Punkten: Das Voltmeter wird parallel an beide Anschlüsse geklemmt.

In der Reihenschaltung muss der Strom nacheinander durch beide Lampen. Das Gesamtgefälle wird auf die Bauteile verteilt. Welchen Anteil ein Bauteil bekommt, hängt von seinem [[widerstand|elektrischen Widerstand]] ab: Durch beide fließt derselbe Strom, also braucht der größere Widerstand das größere „Gefälle“, um diesen Strom durchzulassen. Deshalb hatte die 12-V-Lampe mit 10,51 V den Löwenanteil.

Ein dickes Kabel hat fast keinen Widerstand. Für denselben Strom braucht es kaum Gefälle, darum zeigt das Voltmeter dort etwa 0 V.

In der Parallelschaltung ist jeder Zweig direkt mit beiden Buchsen des Netzgeräts verbunden. Jeder sieht dasselbe Gefälle, egal was im anderen Zweig steckt.

Bei der Lücke ist es genau umgekehrt: Ohne Strom fällt an L₁ nichts ab: An ihr liegen 0 V, das ganze Gefälle sitzt an der offenen Stelle.`,
    zh: `把电源想象成一个维持“落差”的水泵。电压就表示两点之间的这个落差有多大。所以电压要在两点**之间**测量——这就是电压表要并联在元件两个接线端上的原因。

在串联电路中，电流必须依次流过两个灯泡。总的落差被分配给各个元件。每个元件分到多少，取决于它的[[widerstand]]：两者中的电流相同，所以电阻较大的元件需要较大的“落差”才能让这个电流通过。因此 12 V 灯泡以 10.51 V 分得了大头。

粗导线的电阻几乎为零。同样的电流几乎不需要落差，所以电压表在那里读到的约为 0 V。

在并联电路中，每条支路都直接连在电源的两个插孔上。不管另一条支路里是什么，每条支路看到的落差都一样。

断开处恰好相反：没有电流，L₁ 上就没有落差：它两端是 0 V，全部落差都在断开的地方。`,
    en: `Picture the power supply as a pump that keeps up a "drop". The voltage says how big this drop is between two points. That is why you measure it **between** two points – and why you clip the voltmeter in parallel across the two terminals.

In a series circuit the current has to pass through both bulbs one after the other. The total drop is divided among the parts. How much a part gets depends on its [[widerstand]]: the same current flows through both, so the larger resistance needs the larger "drop" to let that current through. That is why the 12 V bulb took the lion's share with 10.51 V.

A thick lead has almost no resistance. For the same current it needs hardly any drop, so the voltmeter shows about 0 V there.

In a parallel circuit every branch is connected directly to both sockets of the supply. Each sees the same drop, whatever is in the other branch.

At the gap it is the other way round: without current nothing drops across L₁: it has 0 V across it, and the whole drop sits at the open spot.`
  },
  formula: {
    intro: {
      de: 'Für die Reihenschaltung gibt es eine einfache Regel, die [[maschenregel]]: Die Teilspannungen ergeben zusammen die Spannung der Quelle. Wenn du alle bis auf eine kennst, kannst du die letzte ausrechnen.',
      zh: '串联电路有一条简单的规则，叫[[maschenregel]]：各个分电压加起来等于电源电压。只要知道其中除一个以外的所有电压，就能算出最后一个。',
      en: 'For the series circuit there is a simple rule, the [[maschenregel]]: the partial voltages add up to the voltage of the source. If you know all but one, you can calculate the last.'
    },
    eq: 'U = U₁ + U₂',
    read: {
      de: 'U gleich U eins plus U zwei. In der Parallelschaltung gilt dagegen U = U₁ = U₂.',
      zh: 'U 等于 U₁ 加 U₂。并联电路中则是 U = U₁ = U₂。',
      en: 'U equals U one plus U two. In a parallel circuit, however, U = U₁ = U₂.'
    },
    symbols: [
      ['U', { de: 'Spannung der Quelle in Volt (V)', zh: '电源电压，单位伏特（V）', en: 'voltage of the source in volts (V)' }],
      ['U₁, U₂', { de: 'Teilspannungen an Bauteil 1 und Bauteil 2 in Volt (V)', zh: '元件 1 和元件 2 两端的分电压，单位伏特（V）', en: 'partial voltages across part 1 and part 2 in volts (V)' }]
    ],
    example: {
      de: `Reihenschaltung mit zwei verschiedenen Lampen an U = 12 V. Das Voltmeter zeigt an der 6-V-Lampe U₁ = 1,49 V. Dann bleibt für die andere: U₂ = U − U₁ = 12,00 V − 1,49 V = **10,51 V** – genau der Wert, den du gemessen hast.

Parallelschaltung an 6 V: Hier gilt nicht die Summe, sondern U = U₁ = U₂ = **6,00 V**.`,
      zh: `两个不同灯泡串联接在 U = 12 V 上。电压表在 6 V 灯泡两端读到 U₁ = 1.49 V。那么另一个灯泡分到：U₂ = U − U₁ = 12.00 V − 1.49 V = **10.51 V**——正是你测到的值。

并联接在 6 V 上：这里不是求和，而是 U = U₁ = U₂ = **6.00 V**。`,
      en: `Series circuit with two different bulbs on U = 12 V. The voltmeter shows U₁ = 1.49 V across the 6 V bulb. Then the other gets: U₂ = U − U₁ = 12.00 V − 1.49 V = **10.51 V** – exactly the value you measured.

Parallel circuit on 6 V: here it is not a sum but U = U₁ = U₂ = **6.00 V**.`
    },
    deeper: {
      de: 'Die Werte „etwa 12 Ω“ und „etwa 48 Ω“ gelten für eine Lampe, die mit ihrer Nennspannung hell leuchtet. Der Glühfaden einer Glühlampe hat im heißen Zustand mehr Widerstand als im kalten. Die 6-V-Lampe bekam hier nur 1,49 V und blieb kühl – ihr Widerstand war deshalb kleiner als 12 Ω. Die Spannungen 1,49 V und 10,51 V stellen sich so ein, dass in beiden Lampen derselbe Strom fließt und die Summe 12 V ergibt.',
      zh: '“约 12 Ω”和“约 48 Ω”是指灯泡在额定电压下正常发亮时的值。白炽灯的灯丝热的时候电阻比冷的时候大。这里 6 V 灯泡只分到 1.49 V，灯丝几乎不热，所以它的电阻比 12 Ω 小。1.49 V 和 10.51 V 是这样自行调整出来的：两个灯泡中的电流相同，而两者之和为 12 V。',
      en: 'The values "about 12 Ω" and "about 48 Ω" hold for a bulb glowing brightly at its rated voltage. The filament of an incandescent bulb has more resistance hot than cold. Here the 6 V bulb got only 1.49 V and stayed cool – so its resistance was smaller than 12 Ω. The voltages 1.49 V and 10.51 V settle so that the same current flows in both bulbs and they add up to 12 V.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Kein Strom – also auch keine Spannung.“', zh: '“没有电流，就没有电压。”', en: '"No current – so no voltage either."' },
      fix: {
        de: 'Spannung kann es auch ohne Strom geben. An der Lücke im offenen Stromkreis lagen die vollen 12 V, obwohl nichts floss. Strom kann erst fließen, wenn der Kreis geschlossen ist.',
        zh: '没有电流时也可以有电压。在断开的电路里，断开处有全部的 12 V，尽管什么都没有流动。只有电路闭合时电流才能流动。',
        en: 'There can be voltage without current. At the gap in the open circuit there were the full 12 V although nothing flowed. Current can flow only once the circuit is closed.'
      }
    },
    {
      claim: { de: '„Das Voltmeter wird wie das Amperemeter in den Stromkreis eingebaut.“', zh: '“电压表和电流表一样，要接入电路中。”', en: '"The voltmeter is built into the circuit like the ammeter."' },
      fix: {
        de: 'Das Amperemeter sitzt in Reihe, damit der Strom hindurchfließt. Das Voltmeter misst den Unterschied zwischen zwei Punkten und wird deshalb parallel an die Anschlüsse des Bauteils geklemmt.',
        zh: '电流表测量电流，要串联，让电流从中流过。电压表测量两点之间的差，所以用两根导线并联在元件的两个接线端上。',
        en: 'The ammeter measures the current and sits in series so that the current flows through it. The voltmeter measures the difference between two points and is therefore clipped with both leads in parallel across the terminals of the part.'
      }
    },
    {
      claim: { de: '„In der Reihenschaltung bekommt jede Lampe immer die Hälfte.“', zh: '“串联时每个灯泡总是分到一半。”', en: '"In a series circuit each bulb always gets half."' },
      fix: {
        de: 'Nur bei zwei gleichen Lampen. Bei verschiedenen Lampen bekommt die mit dem größeren Widerstand die größere Teilspannung: 10,51 V statt 1,49 V. Immer gleich ist nur die Summe: U = U₁ + U₂.',
        zh: '只有两个灯泡相同时才是这样。灯泡不同时，电阻较大的分到较大的分电压：10.51 V 而不是 1.49 V。始终不变的只是总和：U = U₁ + U₂。',
        en: 'Only with two identical bulbs. With different bulbs the one with the larger resistance gets the larger partial voltage: 10.51 V instead of 1.49 V. Only the sum is always the same: U = U₁ + U₂.'
      }
    },
    {
      claim: { de: '„In der Parallelschaltung teilt sich die Spannung auf die Zweige auf.“', zh: '“并联时电压被分配到各条支路上。”', en: '"In a parallel circuit the voltage is shared between the branches."' },
      fix: {
        de: 'Das gilt für die Reihenschaltung. In der Parallelschaltung liegt an jedem Zweig die volle Spannung (hier 6,00 V). Aufgeteilt wird dort der Strom.',
        zh: '这是串联电路的规则。并联电路中，每条支路两端都是全部电压（这里是 6.00 V）。被分配的是电流。',
        en: 'That holds for the series circuit. In a parallel circuit every branch has the full voltage (here 6.00 V). It is the current that gets divided.'
      }
    }
  ],
  life: {
    de: `**Steckdose:** Alle Geräte im Haus hängen parallel an der Steckdose und bekommen jeweils die volle Netzspannung von 230 V – egal, wie viele andere eingesteckt sind.

**Batterie und Akku:** Eine Mignonzelle (AA) liefert 1,5 V. Wie sich mehrere Batterien zusammen verhalten, untersuchst du in der nächsten Lektion.

**Fehlersuche:** Mit dem Voltmeter findet man Unterbrechungen: Wo bei einem Stromkreis ohne Strom die volle Spannung liegt, ist die Stelle, an der er offen ist.`,
    zh: `**插座：** 家里所有电器都并联在插座上，每个都得到完整的 230 V 电网电压——不管同时还插着多少别的电器。

**电池：** 一节五号（AA）电池提供 1.5 V。几节电池连在一起时会怎样，你将在下一课中研究。

**查找故障：** 用电压表可以找到断点：在没有电流的电路中，哪里有全部电压，哪里就是电路断开的地方。`,
    en: `**Wall socket:** all devices in a house hang in parallel on the socket and each gets the full mains voltage of 230 V – no matter how many others are plugged in.

**Batteries:** an AA cell gives 1.5 V. How several batteries behave together is what you investigate in the next lesson.

**Fault finding:** with a voltmeter you can find breaks: in a circuit with no current, the place where the full voltage sits is where it is open.`
  },
  quiz: [
    {
      q: { de: 'Vier gleiche Lampen sind in Reihe an 8 V angeschlossen. Welche Spannung liegt an jeder Lampe?', zh: '四个相同的灯泡串联接在 8 V 电源上。每个灯泡两端的电压是多少？', en: 'Four identical bulbs are connected in series to 8 V. What is the voltage across each bulb?' },
      options: [
        { de: '2 V', zh: '2 V', en: '2 V' },
        { de: '8 V', zh: '8 V', en: '8 V' },
        { de: '32 V', zh: '32 V', en: '32 V' },
        { de: '4 V', zh: '4 V', en: '4 V' }
      ],
      answer: 0,
      explain: { de: 'Bei gleichen Lampen teilt sich die Spannung gleichmäßig auf: 8 V : 4 = 2 V.', zh: '灯泡相同时电压平均分配：8 V ÷ 4 = 2 V。', en: 'With identical bulbs the voltage is shared equally: 8 V : 4 = 2 V.' }
    },
    {
      q: { de: 'Zwei verschiedene Lampen sind parallel an ein Netzgerät mit 3 V angeschlossen. Welche Spannung liegt an jeder Lampe?', zh: '两个不同的灯泡并联接在 3 V 的电源上。每个灯泡两端的电压是多少？', en: 'Two different bulbs are connected in parallel to a 3 V power supply. What is the voltage across each bulb?' },
      options: [
        { de: 'An jeder 3 V', zh: '每个都是 3 V', en: '3 V across each' },
        { de: 'An jeder 1,5 V', zh: '每个都是 1.5 V', en: '1.5 V across each' },
        { de: 'An der Lampe mit dem größeren Widerstand mehr als 3 V', zh: '电阻较大的灯泡两端大于 3 V', en: 'More than 3 V across the bulb with the larger resistance' }
      ],
      answer: 0,
      explain: { de: 'Jeder Zweig der Parallelschaltung ist direkt mit dem Netzgerät verbunden und bekommt dessen volle Spannung, unabhängig vom Widerstand: U = U₁ = U₂ = 3 V.', zh: '并联电路的每条支路都直接接在电源上，得到电源的全部电压，与电阻大小无关：U = U₁ = U₂ = 3 V。', en: 'Each branch of the parallel circuit is connected directly to the supply and gets its full voltage, independent of the resistance: U = U₁ = U₂ = 3 V.' }
    },
    {
      q: { de: 'Zwei Lampen sind in Reihe an 9 V angeschlossen, die Lampe 2 ist herausgeschraubt. Welche Spannung zeigt das Voltmeter an den Anschlüssen des leeren Halters 2?', zh: '两个灯泡串联接在 9 V 电源上，灯泡 2 被拧下来了。电压表接在空支架 2 的两端，读数是多少？', en: 'Two bulbs are connected in series to 9 V, bulb 2 is unscrewed. What voltage does the voltmeter show across the terminals of the empty holder 2?' },
      options: [
        { de: '9 V', zh: '9 V', en: '9 V' },
        { de: '0 V', zh: '0 V', en: '0 V' },
        { de: '4,5 V', zh: '4.5 V', en: '4.5 V' }
      ],
      answer: 0,
      explain: { de: 'Der Kreis ist offen, es fließt kein Strom, und an Lampe 1 liegt 0 V. Nach U = U₁ + U₂ bleibt die gesamte Spannung für die Lücke: 9 V − 0 V = 9 V.', zh: '电路断开，没有电流，灯泡 1 两端是 0 V。根据 U = U₁ + U₂，全部电压都落在断开处：9 V − 0 V = 9 V。', en: 'The circuit is open, no current flows, and bulb 1 has 0 V across it. By U = U₁ + U₂ the whole voltage is left for the gap: 9 V − 0 V = 9 V.' }
    }
  ],
  ledger: [
    { v: 12, calc: () => 6 / 0.5, note: 'R of 6 V / 3 W bulb at rating in Ω (Un/In)' },
    { v: 48, calc: () => 12 / 0.25, note: 'R of 12 V / 3 W bulb at rating in Ω' },
    { v: 12, calc: () => 6 + 6, note: 'series sum 6 V + 6 V' },
    { v: 1.49, calc: () => { const vol = (Un, In, I) => Un * Math.pow(I / In, 1 / 0.55); let lo = 0, hi = 2; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (vol(6, 0.5, m) + vol(12, 0.25, m) > 12) hi = m; else lo = m; } return Math.round(vol(6, 0.5, (lo + hi) / 2) * 100) / 100; }, note: 'U across 6 V bulb in series with 12 V / 3 W bulb on 12 V' },
    { v: 10.51, calc: () => { const vol = (Un, In, I) => Un * Math.pow(I / In, 1 / 0.55); let lo = 0, hi = 2; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (vol(6, 0.5, m) + vol(12, 0.25, m) > 12) hi = m; else lo = m; } return Math.round((12 - vol(6, 0.5, (lo + hi) / 2)) * 100) / 100; }, note: 'U across 12 V bulb = 12 V − U1' },
    { v: 232.4, calc: () => { const vol = (Un, In, I) => Un * Math.pow(I / In, 1 / 0.55); let lo = 0, hi = 2; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (vol(6, 0.5, m) + vol(12, 0.25, m) > 12) hi = m; else lo = m; } return Math.round((lo + hi) / 2 * 10000) / 10; }, note: 'series current in mA (sim shows 0.1 mA)' },
    { v: 10.51, calc: () => 12 - 1.49, note: 'example: 12.00 V − 1.49 V' },
    { v: 2, calc: () => 8 / 4, note: 'quiz 1: 8 V shared by four identical bulbs' },
    { v: 4, calc: () => 8 / 2, note: 'quiz 1 wrong option: half of 8 V' },
    { v: 32, calc: () => 8 * 4, note: 'quiz 1 wrong option' },
    { v: 9, calc: () => 9 - 0, note: 'quiz 3: whole voltage at the gap' },
    { v: 4.5, calc: () => 9 / 2, note: 'quiz 3 wrong option' },
    { v: 1.5, calc: () => 3 / 2, note: 'quiz 2 wrong option' }
  ]
});
