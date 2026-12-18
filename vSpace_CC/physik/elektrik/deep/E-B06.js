/* E-B06 · Wissen: Widerstand und ohmsches Gesetz / 电阻与欧姆定律 / Resistance and Ohm's law */
Lab.deep({
  id: 'E-B06',
  lead: {
    de: 'Ein [[widerstand|Widerstand]] bremst den Strom. Wie stark, sagt der Quotient **R = U / I**: Spannung am Bauteil geteilt durch Stromstärke durch das Bauteil. Bleibt R bei jeder Spannung gleich, gilt das [[ohmsches_gesetz|ohmsche Gesetz]]: Doppelte Spannung – doppelter Strom.',
    zh: '[[widerstand]]阻碍电流。阻碍多强，由比值 **R = U / I** 表示：元件两端的电压除以通过元件的电流。如果在任何电压下 R 都相同，就满足[[ohmsches_gesetz]]：电压加倍，电流也加倍。',
    en: 'A [[widerstand|resistor]] holds back the current. How strongly is given by the ratio **R = U / I**: the voltage across the component divided by the current through it. If R stays the same at every voltage, [[ohmsches_gesetz|Ohm\'s law]] holds: twice the voltage – twice the current.'
  },
  seen: {
    de: `Das Netzgerät lieferte 0 bis 12 V. Das [[amperemeter]] (**in Reihe**) zeigte den Strom durch das Bauteil, das [[voltmeter]] (**parallel**) die Spannung am Bauteil.

Zuerst steckte ein Widerstand mit 100 Ω im Halter. Du hast mehrere Spannungen eingestellt und jedes Mal die Messwerte eingetragen:

<table><tr><th>U</th><th>I</th><th>R = U / I</th></tr><tr><td>2 V</td><td>20 mA</td><td>100 Ω</td></tr><tr><td>4 V</td><td>40 mA</td><td>100 Ω</td></tr><tr><td>12 V</td><td>120 mA</td><td>100 Ω</td></tr></table>

Die Punkte lagen auf einer **Geraden durch den Ursprung**. Mit dem 50-Ω-Widerstand fließt bei 12 V doppelt so viel Strom, 240 mA; seine Gerade ist doppelt so steil.

Dann kam die Glühlampe (12 V / 0,1 A). Hier blieb U / I nicht gleich:

<table><tr><th>U</th><th>I</th><th>R = U / I</th></tr><tr><td>1 V</td><td>25,5 mA</td><td>39 Ω</td></tr><tr><td>6 V</td><td>68,3 mA</td><td>88 Ω</td></tr><tr><td>12 V</td><td>100,0 mA</td><td>120 Ω</td></tr></table>

Die [[kennlinie|Kennlinie]] der Lampe ist gekrümmt: Der Strom wächst langsamer als die Spannung.`,
    zh: `电源输出 0 到 12 V。[[amperemeter]]**串联**在电路中，显示通过元件的电流；[[voltmeter]]与元件**并联**，显示元件两端的电压。

一开始支架上插着 100 Ω 的电阻。你调出了几个不同的电压，每次都记录数据：

<table><tr><th>U</th><th>I</th><th>R = U / I</th></tr><tr><td>2 V</td><td>20 mA</td><td>100 Ω</td></tr><tr><td>4 V</td><td>40 mA</td><td>100 Ω</td></tr><tr><td>12 V</td><td>120 mA</td><td>100 Ω</td></tr></table>

这些点落在一条**过原点的直线**上。换成 50 Ω 的电阻后，12 V 时电流是原来的两倍，即 240 mA；它的直线也陡了一倍。

接着是灯泡（12 V / 0.1 A）。这时 U / I 不再保持不变：

<table><tr><th>U</th><th>I</th><th>R = U / I</th></tr><tr><td>1 V</td><td>25.5 mA</td><td>39 Ω</td></tr><tr><td>6 V</td><td>68.3 mA</td><td>88 Ω</td></tr><tr><td>12 V</td><td>100.0 mA</td><td>120 Ω</td></tr></table>

灯泡的[[kennlinie]]是弯曲的：电流增大得比电压慢。`,
    en: `The power supply gave 0 to 12 V. The [[amperemeter|ammeter]] was connected **in series** and showed the current through the component; the [[voltmeter]] was connected **in parallel** and showed the voltage across it.

First a 100 Ω resistor sat in the holder. You set several voltages and recorded the readings each time:

<table><tr><th>U</th><th>I</th><th>R = U / I</th></tr><tr><td>2 V</td><td>20 mA</td><td>100 Ω</td></tr><tr><td>4 V</td><td>40 mA</td><td>100 Ω</td></tr><tr><td>12 V</td><td>120 mA</td><td>100 Ω</td></tr></table>

The points lay on a **straight line through the origin**. With the 50 Ω resistor, twice the current flows at 12 V, 240 mA; its line is twice as steep.

Then came the bulb (12 V / 0.1 A). Here U / I did not stay the same:

<table><tr><th>U</th><th>I</th><th>R = U / I</th></tr><tr><td>1 V</td><td>25.5 mA</td><td>39 Ω</td></tr><tr><td>6 V</td><td>68.3 mA</td><td>88 Ω</td></tr><tr><td>12 V</td><td>100.0 mA</td><td>120 Ω</td></tr></table>

The bulb's [[kennlinie|characteristic curve]] is bent: the current grows more slowly than the voltage.`
  },
  why: {
    de: `Stell dir ein Rohr vor, durch das Wasser strömt: Der Druckunterschied entspricht der Spannung, der Wasserstrom der Stromstärke. Ist das Rohr eng oder mit Kies gefüllt, fließt bei gleichem Druck weniger Wasser – großer Widerstand.

Im Metalldraht stoßen die frei beweglichen Elektronen immer wieder an Metallatome. Das bremst sie. Eine größere Spannung treibt die Elektronen stärker an, und sie kommen entsprechend schneller voran: Doppelte Spannung ergibt doppelt so viel Strom. Solange sich nichts anderes ändert, bleibt R gleich: Die Kennlinie ist eine Ursprungsgerade.

Beim Glühdraht der Lampe ändert sich etwas anderes: Der Strom heizt ihn auf. Bei 12 V glüht er, und seine Atome schwingen viel stärker als im kalten Zustand. Die Elektronen stoßen dadurch öfter an – der Widerstand steigt, hier von 39 Ω auf 120 Ω. Deshalb gilt das ohmsche Gesetz nur **bei konstanter Temperatur**. Die Lampe ist ein Gegenbeispiel, kein Fehler im Versuch.

Beachte: R ist eine Eigenschaft des **Bauteils**, nicht der Spannung. Beim ohmschen Widerstand wächst bei mehr Spannung nur der Strom im gleichen Verhältnis.`,
    zh: `想象一根有水流过的管子。压力差相当于电压，水流量相当于电流。管子很窄或者塞满碎石时，在相同压力下通过的水就少：它的阻力大。

金属导线里，可以自由移动的电子不断撞到金属的原子上，这使它们受到阻碍。电压越大，对电子的推动越强，电子相应地走得更快：电压加倍，电流也加倍。只要别的条件不变，R 就保持不变，特性曲线是一条过原点的直线。

灯丝的情况则不同：电流使它发热。12 V 时它发出白光，原子的振动比冷的时候强烈得多。电子因此更频繁地碰撞——电阻增大，这里从 39 Ω 增大到 120 Ω。所以欧姆定律只适用于**温度不变**的导体。灯泡不是实验的失误，而是一个反例。

还要注意：R 是**元件**本身的性质，并不取决于电压。你加大电压，电阻并不会变大。对于遵从欧姆定律的电阻，电流只是按同样的比例增大。`,
    en: `Picture a pipe with water flowing through it. The pressure difference corresponds to the voltage, the water flow to the current. If the pipe is narrow or filled with gravel, less water flows at the same pressure: it has a large resistance.

In a metal wire the free electrons keep bumping into the atoms of the metal. That holds them back. A bigger voltage pushes the electrons harder, and they move on correspondingly faster: twice the voltage gives twice the current. As long as nothing else changes, R therefore stays the same, and the characteristic curve is a straight line through the origin.

In the bulb's filament something else changes: the current heats it. At 12 V it glows, and its atoms vibrate much more than when cold. The electrons collide more often – the resistance rises, here from 39 Ω to 120 Ω. That is why Ohm's law holds only for a conductor **at constant temperature**. The bulb is not a mistake in the experiment but a counter-example.

Note also: R is a property of the **component**, not of the voltage. The resistance does not grow when you apply more voltage. For an ohmic resistor the current simply grows in the same proportion.`
  },
  formula: {
    intro: {
      de: 'Der Widerstand sagt, wie viel Spannung an einem Bauteil nötig ist, damit 1 A fließt. Man rechnet ihn aus Spannung und Stromstärke aus.',
      zh: '电阻表示：要让 1 A 的电流通过元件，元件两端需要多大的电压。它由电压和电流计算得出。',
      en: 'The resistance tells how much voltage across a component is needed for a current of 1 A to flow. You work it out from voltage and current.'
    },
    eq: 'R = U / I',
    read: {
      de: 'Widerstand gleich Spannung durch Stromstärke. Umgestellt: U = R · I und I = U / R.',
      zh: '电阻等于电压除以电流。变形后：U = R · I，I = U / R。',
      en: 'resistance equals voltage divided by current. Rearranged: U = R · I and I = U / R.'
    },
    symbols: [
      ['R', { de: 'Widerstand in Ohm (Ω): 1 Ω = 1 V / 1 A', zh: '电阻，单位欧姆（Ω）：1 Ω = 1 V / 1 A', en: 'resistance in ohms (Ω): 1 Ω = 1 V / 1 A' }],
      ['U', { de: 'Spannung am Bauteil in Volt (V)', zh: '元件两端的电压，单位伏特（V）', en: 'voltage across the component in volts (V)' }],
      ['I', { de: 'Stromstärke durch das Bauteil in Ampere (A); 1 mA = 0,001 A', zh: '通过元件的电流，单位安培（A）；1 mA = 0.001 A', en: 'current through the component in amperes (A); 1 mA = 0.001 A' }]
    ],
    example: {
      de: `Zum Mitrechnen: 100-Ω-Widerstand bei 4 V, Strom 40 mA = 0,04 A. Also R = 4 V / 0,04 A = **100 Ω**.

Mit dem 50-Ω-Widerstand bei 12 V: I = U / R = 12 V / 50 Ω = 0,24 A = **240 mA** – der Wert aus dem Versuch.

Bei der Lampe und 12 V: R = 12 V / 0,1 A = **120 Ω**. Bei 1 V waren es nur 39 Ω – darum ist die Lampe kein ohmscher Widerstand.

Rechne mA zuerst in A um, sonst liegt das Ergebnis um den Faktor 1000 daneben.`,
      zh: `一起算一算：100 Ω 的电阻在 4 V 时，电流是 40 mA = 0.04 A。所以 R = 4 V / 0.04 A = **100 Ω**。

50 Ω 的电阻在 12 V 时：I = U / R = 12 V / 50 Ω = 0.24 A = **240 mA**——正是实验里的数值。

灯泡在 12 V 时：R = 12 V / 0.1 A = **120 Ω**。1 V 时只有 39 Ω——所以灯泡不是欧姆电阻。

注意：要先把 mA 换算成 A，否则结果会差 1000 倍。`,
      en: `Work it through: the 100 Ω resistor at 4 V. The current was 40 mA = 0.04 A. So R = 4 V / 0.04 A = **100 Ω**.

With the 50 Ω resistor at 12 V: I = U / R = 12 V / 50 Ω = 0.24 A = **240 mA** – exactly the value from the experiment.

For the bulb at 12 V: R = 12 V / 0.1 A = **120 Ω**. At 1 V it was only 39 Ω – so the bulb is not an ohmic resistor.

Important: convert the current from mA to A first, or the result is off by a factor of 1000.`
    },
    deeper: {
      de: 'Wie kann man R = U / I für die Lampe berechnen, obwohl das ohmsche Gesetz nicht gilt? Die Formel R = U / I ist nur die **Definition** des Widerstands und gilt für jeden Messpunkt. Das ohmsche Gesetz sagt mehr: dass dieser Quotient bei jeder Spannung **derselbe** ist. Bei der Lampe liefert jeder Punkt einen eigenen Wert (39 Ω, 88 Ω, 120 Ω).',
      zh: '欧姆定律不成立时，为什么还能对灯泡计算 R = U / I？因为 R = U / I 只是电阻的**定义**，对每个测量点都成立。欧姆定律说的更多：这个比值在任何电压下都**相同**。灯泡的每个点给出各自的值（39 Ω、88 Ω、120 Ω）。',
      en: 'How can you work out R = U / I for the bulb although Ohm\'s law does not hold? The formula R = U / I is only the **definition** of resistance and works for every data point. Ohm\'s law says more: that this ratio is the **same** at every voltage. For the bulb each point gives its own value (39 Ω, 88 Ω, 120 Ω).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Widerstand verbraucht den Strom.“', zh: '“电阻把电流用掉了。”', en: '"The resistor uses up the current."' },
      fix: {
        de: 'Der Strom wird nicht verbraucht: Es fließt genauso viel Strom hinein wie heraus. Der Widerstand **begrenzt**, wie viel Strom überhaupt fließt. Darum steht das Amperemeter in Reihe.',
        zh: '电流不会被用掉。流进电阻的电流和流出的一样多。电阻只是**限制**能有多少电流通过。所以电流表要串联：它测的就是通过元件的那股电流。',
        en: 'The current is not used up. As much current flows out of a resistor as flows in. The resistor **limits** how much current flows at all. That is why the ammeter is in series: it measures the current that goes through the component.'
      }
    },
    {
      claim: { de: '„R = U / I: Bei mehr Spannung wird der Widerstand also größer.“', zh: '“R = U / I，所以电压越大，电阻就越大。”', en: '"R = U / I, so with more voltage the resistance gets bigger."' },
      fix: {
        de: 'Beim 100-Ω-Widerstand steigt mit U auch I im gleichen Verhältnis, der Quotient bleibt 100 Ω. R gehört zum Bauteil, nicht zur Spannung. Nur wenn sich das Bauteil selbst ändert – wie der heiß werdende Glühdraht –, ändert sich R.',
        zh: '100 Ω 的电阻，U 增大时 I 按同样比例增大，比值始终是 100 Ω。R 是元件的性质，不是电压的性质。只有元件本身发生变化——比如灯丝变热——R 才会变。',
        en: 'For the 100 Ω resistor, I grows in the same proportion as U, so the quotient stays 100 Ω. R is a property of the component, not of the voltage. Only when the component itself changes – like the filament getting hot – does R change.'
      }
    },
    {
      claim: { de: '„Eine steile Kennlinie bedeutet einen großen Widerstand.“', zh: '“特性曲线陡，说明电阻大。”', en: '"A steep characteristic curve means a large resistance."' },
      fix: {
        de: 'Es ist umgekehrt, wenn I über U aufgetragen ist wie im Versuch: Bei gleicher Spannung fließt durch den 50-Ω-Widerstand mehr Strom als durch den 100-Ω-Widerstand, seine Gerade ist steiler. Steil heißt **kleiner** Widerstand.',
        zh: '在像实验这样把 I 画在 U 上时，情况正好相反。相同电压下，通过 50 Ω 电阻的电流比通过 100 Ω 的大，所以它的直线更陡。陡表示电阻**小**。',
        en: 'It is exactly the other way round when I is plotted against U as in the experiment. At the same voltage more current flows through the 50 Ω resistor than through the 100 Ω one, so its line rises more steeply. Steep means **small** resistance.'
      }
    }
  ],
  life: {
    de: `**Heizen und Glühen:** Toaster, Wasserkocher und Glühlampe enthalten einen Draht, den der Strom aufheizt. Beim Glühdraht der Lampe steigt der Widerstand dabei stark an: Im Moment des Einschaltens (Draht noch kalt) fließt deutlich mehr Strom als danach.

**Regler:** Ein Schiebe- oder Drehwiderstand ändert seinen Widerstand und damit den Strom. Eine Lampe in Reihe dazu wird dunkler, wenn der Widerstand wächst.

**Messen:** Mit R = U / I bestimmst du einen unbekannten Widerstand – das Multimeter tut genau das, wenn du es auf Ω stellst.

Wie sich die Lampe genau verhält, untersuchst du in der nächsten Stunde: Dort geht es um die I-U-Kennlinien von Widerstand, Glühlampe und LED.`,
    zh: `**加热与发光：**烤面包机、电水壶和白炽灯里都有一根被电流加热的导线。灯泡的灯丝在变热时电阻增大得很多：刚接通的那一刻（灯丝还是冷的），电流明显比之后大。

**调节器：**滑动变阻器或旋钮式变阻器可以改变自身的电阻，从而改变电流。与它串联的灯泡，在电阻变大时变暗。

**测量：**利用 R = U / I 可以测出未知的电阻——万用表调到 Ω 档时做的就是这件事。

灯泡到底怎样变化，你会在下一节课更仔细地研究：电阻、白炽灯和 LED 的 I-U 特性曲线。`,
    en: `**Heating and glowing:** a toaster, a kettle and a filament bulb all contain a wire that the current heats up. In the bulb's filament the resistance rises a lot as it heats: at the moment of switching on (filament still cold) clearly more current flows than afterwards.

**Controls:** a slide or rotary rheostat changes its resistance and so the current. A bulb in series with it gets dimmer as the resistance grows.

**Measuring:** with R = U / I you can find an unknown resistance – the multimeter does exactly that when you set it to Ω.

How the bulb behaves you will study more closely in the next lesson, the I-U characteristics of resistor, filament lamp and LED.`
  },
  quiz: [
    {
      q: { de: 'Durch einen 100-Ω-Widerstand (ohmsch, Temperatur konstant) fließen 35 mA. Welche Spannung liegt an ihm?', zh: '通过一个 100 Ω 的电阻（欧姆电阻，温度不变）的电流为 35 mA。它两端的电压是多少？', en: 'A current of 35 mA flows through a 100 Ω resistor (ohmic, temperature constant). What voltage is across it?' },
      options: [
        { de: '3,5 V', zh: '3.5 V', en: '3.5 V' },
        { de: '0,35 V', zh: '0.35 V', en: '0.35 V' },
        { de: '35 V', zh: '35 V', en: '35 V' },
        { de: '2,9 V', zh: '2.9 V', en: '2.9 V' }
      ],
      answer: 0,
      explain: { de: 'U = R · I = 100 Ω · 0,035 A = 3,5 V. Mit 35 V hätte man die mA nicht in A umgerechnet.', zh: 'U = R · I = 100 Ω × 0.035 A = 3.5 V。得到 35 V 是因为没有把 mA 换算成 A。', en: 'U = R · I = 100 Ω · 0.035 A = 3.5 V. 35 V would come from not converting mA to A.' }
    },
    {
      q: { de: 'Ein ohmscher Widerstand (Temperatur konstant) lässt bei 4 V einen Strom von 80 mA fließen. Welcher Strom fließt bei 12 V?', zh: '一个欧姆电阻（温度不变）在 4 V 时通过 80 mA 的电流。12 V 时电流是多少？', en: 'An ohmic resistor (temperature constant) lets 80 mA flow at 4 V. What current flows at 12 V?' },
      options: [
        { de: '240 mA', zh: '240 mA', en: '240 mA' },
        { de: '80 mA', zh: '80 mA', en: '80 mA' },
        { de: '26,7 mA', zh: '26.7 mA', en: '26.7 mA' }
      ],
      answer: 0,
      explain: { de: 'Das ohmsche Gesetz sagt I ~ U. Dreifache Spannung (12 V statt 4 V) ergibt dreifachen Strom: 3 · 80 mA = 240 mA. (Kontrolle: R = 4 V / 0,08 A = 50 Ω, I = 12 V / 50 Ω = 0,24 A.)', zh: '欧姆定律给出 I ∝ U。电压变为 3 倍（12 V 代替 4 V），电流也变为 3 倍：3 × 80 mA = 240 mA。（验算：R = 4 V / 0.08 A = 50 Ω，I = 12 V / 50 Ω = 0.24 A。）', en: 'Ohm\'s law gives I ∝ U. Three times the voltage (12 V instead of 4 V) gives three times the current: 3 · 80 mA = 240 mA. (Check: R = 4 V / 0.08 A = 50 Ω, I = 12 V / 50 Ω = 0.24 A.)' }
    },
    {
      q: { de: 'Bei der Lampe aus dem Versuch ist U / I bei 12 V größer als bei 1 V. Warum?', zh: '实验中的灯泡在 12 V 时的 U / I 比 1 V 时大。为什么？', en: 'For the bulb from the experiment, U / I is greater at 12 V than at 1 V. Why?' },
      options: [
        { de: 'Der Glühdraht ist bei 12 V viel heißer, daher ist sein Widerstand größer.', zh: '12 V 时灯丝热得多，所以它的电阻更大。', en: 'The filament is much hotter at 12 V, so its resistance is greater.' },
        { de: 'Das Voltmeter misst bei hoher Spannung falsch.', zh: '电压高时电压表测得不准。', en: 'The voltmeter reads wrongly at high voltage.' },
        { de: 'Bei hoher Spannung fließt weniger Strom als bei niedriger.', zh: '电压高时的电流比电压低时小。', en: 'At high voltage less current flows than at low voltage.' }
      ],
      answer: 0,
      explain: { de: 'Der Strom heizt den Draht auf; heißere Metallatome schwingen stärker und behindern die Elektronen mehr. Der Strom steigt trotzdem mit der Spannung (25,5 mA bei 1 V, 100 mA bei 12 V), nur langsamer – darum wächst U / I von 39 Ω auf 120 Ω.', zh: '电流使灯丝发热；更热的金属原子振动更强，对电子的阻碍更大。电流仍然随电压增大（1 V 时 25.5 mA，12 V 时 100 mA），只是增得更慢——所以 U / I 从 39 Ω 增大到 120 Ω。', en: 'The current heats the wire; hotter metal atoms vibrate more and hinder the electrons more. The current still rises with the voltage (25.5 mA at 1 V, 100 mA at 12 V), only more slowly – so U / I grows from 39 Ω to 120 Ω.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 2 / 100 * 1000, note: 'I of 100 Ω at 2 V in mA' },
    { v: 40, calc: () => 4 / 100 * 1000, note: 'I of 100 Ω at 4 V in mA' },
    { v: 120, calc: () => 12 / 100 * 1000, note: 'I of 100 Ω at 12 V in mA' },
    { v: 240, calc: () => 12 / 50 * 1000, note: 'I of 50 Ω at 12 V in mA' },
    { v: 100, calc: () => 4 / 0.04, note: 'R from 4 V and 0.04 A' },
    { v: 0.04, calc: () => 40 / 1000, note: '40 mA in A' },
    { v: 0.24, calc: () => 12 / 50, note: 'I of 50 Ω at 12 V in A' },
    { v: 25.5, calc: () => Math.round(0.1 * Math.pow(1 / 12, 0.55) * 10000) / 10, note: 'lamp I at 1 V in mA (0.1 decimals)' },
    { v: 68.3, calc: () => Math.round(0.1 * Math.pow(6 / 12, 0.55) * 10000) / 10, note: 'lamp I at 6 V in mA' },
    { v: 100, calc: () => Math.round(0.1 * 10000) / 10, note: 'lamp I at 12 V in mA' },
    { v: 39, calc: () => Math.round(1 / (0.1 * Math.pow(1 / 12, 0.55))), note: 'lamp R at 1 V in Ω' },
    { v: 88, calc: () => Math.round(6 / (0.1 * Math.pow(6 / 12, 0.55))), note: 'lamp R at 6 V in Ω' },
    { v: 120, calc: () => 12 / 0.1, note: 'lamp R at 12 V in Ω' },
    { v: 0.1, calc: () => 0.1 * Math.pow(12 / 12, 0.55), note: 'lamp I at 12 V in A' },
    { v: 0.035, calc: () => 35 / 1000, note: 'quiz 1: 35 mA in A' },
    { v: 3.5, calc: () => 100 * 0.035, note: 'quiz 1: U = R·I' },
    { v: 0.08, calc: () => 80 / 1000, note: 'quiz 2: 80 mA in A' },
    { v: 50, calc: () => 4 / 0.08, note: 'quiz 2: R' },
    { v: 240, calc: () => 3 * 80, note: 'quiz 2: I at 12 V in mA' },
    { v: 26.7, calc: () => Math.round(80 / 3 * 10) / 10, note: 'quiz 2 wrong option 80/3' }
  ]
});
