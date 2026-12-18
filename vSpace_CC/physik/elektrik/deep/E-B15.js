/* E-B15 · Wissen: I-U-Kennlinien / I-U 特性曲线 / I-U characteristics */
Lab.deep({
  id: 'E-B15',
  lead: {
    de: 'Eine [[kennlinie|Kennlinie]] zeigt, welcher Strom I bei welcher Spannung U durch ein Bauteil fließt. Aus jedem Punkt der Kurve kannst du den Widerstand ausrechnen: **R = U : I**. Beim Widerstand bleibt R gleich, bei der Glühlampe wächst R, und die LED lässt unter etwa 2 V gar nichts durch.',
    zh: '[[kennlinie|特性曲线]]表示在什么电压 U 下有多大的电流 I 通过元件。曲线上的每个点都能算出电阻：**R = U ÷ I**。电阻的 R 不变，白炽灯的 R 会增大，LED 在约 2 V 以下完全不导电。',
    en: 'A [[kennlinie|characteristic curve]] shows which current I flows through a component at which voltage U. From every point of the curve you can work out the resistance: **R = U ÷ I**. For the resistor R stays the same, for the filament lamp R grows, and the LED lets nothing through below about 2 V.'
  },
  seen: {
    de: `Im Labor zeichnet das Diagramm für jedes Bauteil eine Kurve: Die Spannung U liegt waagerecht (0 bis 6 V, in 0,5-V-Schritten), der Strom I senkrecht. Unter dem Diagramm steht für deine Einstellung der Strom in mA und R = U : I.

Zuerst die Glühlampe. Du solltest vorhersagen, was passiert, wenn die Spannung von 1,5 V auf 6 V vervierfacht wird. Der Strom steigt von 125 mA auf 250 mA – er **verdoppelt** sich nur. Beim Widerstand hätte er sich vervierfacht.

<table><tr><th>Glühlampe: U</th><th>I</th><th>R = U : I</th></tr><tr><td>1,5 V</td><td>125 mA</td><td>12,0 Ω</td></tr><tr><td>3 V</td><td>177 mA</td><td>17,0 Ω</td></tr><tr><td>4 V</td><td>204 mA</td><td>19,6 Ω</td></tr><tr><td>4,5 V</td><td>217 mA</td><td>20,8 Ω</td></tr><tr><td>6 V</td><td>250 mA</td><td>24,0 Ω</td></tr></table>

R erreicht 20 Ω also ab 4,5 V (20,8 Ω); bei 4 V sind es erst 19,6 Ω.

Dann die LED:

<table><tr><th>LED: U</th><th>I</th><th>R = U : I</th></tr><tr><td>2 V</td><td>0 mA</td><td>kein Strom</td></tr><tr><td>2,5 V</td><td>10 mA</td><td>250 Ω</td></tr><tr><td>3 V</td><td>20 mA</td><td>150 Ω</td></tr><tr><td>6 V</td><td>80 mA</td><td>75 Ω</td></tr></table>

Bei 2 V fließt noch nichts, bei 2,5 V schon 10 mA. Der 20-Ω-Widerstand dagegen liegt auf einer Geraden: bei 6 V fließen 0,3 A.`,
    zh: `实验室的图表为每个元件画一条曲线：电压 U 在横轴（0 到 6 V，每档 0.5 V），电流 I 在纵轴。图表下方会给出你所调设置下的电流（单位 mA）和 R = U ÷ I。

先看白炽灯。你要预测电压从 1.5 V 变成 4 倍即 6 V 时会怎样。电流从 125 mA 增加到 250 mA——只**变成 2 倍**。如果是电阻，电流会变成 4 倍。

<table><tr><th>白炽灯：U</th><th>I</th><th>R = U ÷ I</th></tr><tr><td>1.5 V</td><td>125 mA</td><td>12.0 Ω</td></tr><tr><td>3 V</td><td>177 mA</td><td>17.0 Ω</td></tr><tr><td>4 V</td><td>204 mA</td><td>19.6 Ω</td></tr><tr><td>4.5 V</td><td>217 mA</td><td>20.8 Ω</td></tr><tr><td>6 V</td><td>250 mA</td><td>24.0 Ω</td></tr></table>

任务是找出 R 至少为 20 Ω 的位置：4.5 V 时是 20.8 Ω，4 V 时只有 19.6 Ω。

然后是 LED：

<table><tr><th>LED：U</th><th>I</th><th>R = U ÷ I</th></tr><tr><td>2 V</td><td>0 mA</td><td>无电流</td></tr><tr><td>2.5 V</td><td>10 mA</td><td>250 Ω</td></tr><tr><td>3 V</td><td>20 mA</td><td>150 Ω</td></tr><tr><td>6 V</td><td>80 mA</td><td>75 Ω</td></tr></table>

2 V 时还没有电流，2.5 V 时已有 10 mA。而 20 Ω 的电阻始终落在一条直线上：6 V 时电流为 0.3 A。`,
    en: `In the lab the diagram draws one curve for each component: the voltage U runs horizontally (0 to 6 V, in 0.5 V steps), the current I vertically. Below the diagram you see the current in mA and R = U ÷ I for your setting.

First the filament lamp. You predicted what happens when the voltage is quadrupled from 1.5 V to 6 V. The current rises from 125 mA to 250 mA – it only **doubles**. For a resistor it would have quadrupled.

<table><tr><th>Filament lamp: U</th><th>I</th><th>R = U ÷ I</th></tr><tr><td>1.5 V</td><td>125 mA</td><td>12.0 Ω</td></tr><tr><td>3 V</td><td>177 mA</td><td>17.0 Ω</td></tr><tr><td>4 V</td><td>204 mA</td><td>19.6 Ω</td></tr><tr><td>4.5 V</td><td>217 mA</td><td>20.8 Ω</td></tr><tr><td>6 V</td><td>250 mA</td><td>24.0 Ω</td></tr></table>

The task was to find where R reaches at least 20 Ω: at 4.5 V it is 20.8 Ω, at 4 V only 19.6 Ω.

Then the LED:

<table><tr><th>LED: U</th><th>I</th><th>R = U ÷ I</th></tr><tr><td>2 V</td><td>0 mA</td><td>no current</td></tr><tr><td>2.5 V</td><td>10 mA</td><td>250 Ω</td></tr><tr><td>3 V</td><td>20 mA</td><td>150 Ω</td></tr><tr><td>6 V</td><td>80 mA</td><td>75 Ω</td></tr></table>

At 2 V nothing flows yet, at 2.5 V already 10 mA. The 20 Ω resistor, in contrast, always lies on a straight line: at 6 V a current of 0.3 A flows.`
  },
  why: {
    de: `Beim **Widerstand** sind I und U proportional: doppelte Spannung, doppelter Strom. Deshalb ist die Kennlinie eine Gerade durch den Ursprung, und R = U : I hat überall denselben Wert. Das ist das [[ohmsches_gesetz|ohmsche Gesetz]]. Ein solches Bauteil heißt ohmsch.

Bei der **Glühlampe** wird der Draht umso heißer, je mehr Strom fließt. In einem heißen Metalldraht stoßen die Ladungsträger öfter mit den schwingenden Atomen zusammen und kommen schlechter durch – der Widerstand steigt. Darum wird die Kurve flacher: Mehr Spannung bringt weniger zusätzlichen Strom.

Die **LED** ist ein Halbleiter-Bauteil. Unter ihrer Schwellenspannung von etwa 2 V sperrt sie – in unserem Modell fließt dann gar kein Strom. Darüber steigt der Strom steil an: Schon 1 V mehr (von 2 auf 3 V) bringt 20 mA. Ohne Vorwiderstand würde ein kleiner Spannungsanstieg einen großen Strom auslösen. Deshalb braucht eine LED in der Praxis einen Vorwiderstand: Eine typische LED ist für etwa 20 mA gedacht (je nach Bauart verschieden, kein fester Wert), bei 6 V zeigt das Labor 80 mA.

Wichtig: R liest du an einem Punkt der Kurve ab. Bei Lampe und LED ändert es sich von Punkt zu Punkt, R = U : I gilt aber an jedem Punkt.`,
    zh: `**电阻**的 I 和 U 成正比：电压加倍，电流加倍。所以特性曲线是过原点的直线，R = U ÷ I 处处相同。这就是[[ohmsches_gesetz|欧姆定律]]。特性曲线是这样的元件叫欧姆元件。

**白炽灯**里电流越大，灯丝越热。在炽热的金属丝里，载流子更频繁地撞上振动着的原子，更难通过——电阻增大。所以曲线越来越平：电压增加得更多，多出来的电流却更少。这适用于灯丝这样的金属；其他元件可能不同。

**LED** 是半导体元件。低于约 2 V 的阈值电压时它不导通——在我们的模型里这时完全没有电流。高于阈值，电流急剧上升：只多 1 V（从 2 V 到 3 V）就有 20 mA。没有保护电阻时，电压稍有上升就会引起很大的电流。所以实际使用时 LED 需要保护电阻：典型的 LED 设计工作电流约为 20 mA（因型号而异，不是固定值），而实验室在 6 V 时显示 80 mA。

要注意：R 要在曲线的某一点上读出。电阻处处相同，白炽灯和 LED 则点点不同。但 R = U ÷ I 对每个点仍然成立。`,
    en: `For the **resistor**, I and U are proportional: double the voltage, double the current. That is why the curve is a straight line through the origin, and R = U ÷ I has the same value everywhere. This is [[ohmsches_gesetz|Ohm’s law]]. A component whose curve looks like this is called ohmic.

In the **filament lamp** the wire gets hotter the more current flows. In a hot metal wire the charge carriers collide more often with the vibrating atoms and get through less easily – the resistance rises. That is why the curve flattens: more voltage brings less additional current. This holds for metals like the filament; other components can behave differently.

The **LED** is a semiconductor component. Below its threshold voltage of about 2 V it blocks – in our model no current flows at all. Above it the current rises steeply: just 1 V more (from 2 to 3 V) brings 20 mA. Without a series resistor a small rise in voltage would cause a large current. That is why an LED needs a series resistor in practice: a typical LED is designed for about 20 mA (it varies with the type, not a fixed value), and at 6 V the lab shows 80 mA.

Important: you read R at one point of the curve. For the resistor it is the same everywhere, for lamp and LED it changes from point to point. R = U ÷ I still holds at every point.`
  },
  formula: {
    intro: {
      de: 'Der Widerstand an einem Punkt der Kennlinie ist das Verhältnis von Spannung und Strom an diesem Punkt.',
      zh: '特性曲线上某一点的电阻，就是该点电压与电流的比值。',
      en: 'The resistance at a point of the curve is the ratio of voltage to current at that point.'
    },
    eq: 'R = U / I',
    read: {
      de: 'R gleich U durch I. Umgestellt: I = U / R und U = R · I.',
      zh: 'R 等于 U 除以 I。变形：I = U / R，U = R · I。',
      en: 'R equals U divided by I. Rearranged: I = U / R and U = R · I.'
    },
    symbols: [
      ['R', { de: '[[widerstand|Widerstand]] in Ohm (Ω)', zh: '[[widerstand|电阻]]，单位欧姆（Ω）', en: '[[widerstand|resistance]] in ohm (Ω)' }],
      ['U', { de: '[[spannung|Spannung]] in Volt (V)', zh: '[[spannung|电压]]，单位伏特（V）', en: '[[spannung|voltage]] in volt (V)' }],
      ['I', { de: '[[stromstaerke|Stromstärke]] in Ampere (A); 1 A = 1000 mA', zh: '[[stromstaerke|电流]]，单位安培（A）；1 A = 1000 mA', en: '[[stromstaerke|current]] in ampere (A); 1 A = 1000 mA' }]
    ],
    example: {
      de: `Glühlampe bei 6 V: Das Labor zeigt 250 mA = 0,25 A. Also R = 6 V : 0,25 A = **24 Ω**.

Bei 1,5 V sind es 125 mA = 0,125 A, also R = 1,5 V : 0,125 A = **12 Ω**. Bei 6 V ist der Widerstand des Glühdrahts doppelt so groß wie bei 1,5 V.

Der 20-Ω-Widerstand an 6 V: I = U : R = 6 V : 20 Ω = **0,3 A**.

Wichtig: Rechne den Strom zuerst von mA in A um.`,
      zh: `白炽灯在 6 V：实验室显示 250 mA = 0.25 A。所以 R = 6 V ÷ 0.25 A = **24 Ω**。

1.5 V 时电流是 125 mA = 0.125 A，所以 R = 1.5 V ÷ 0.125 A = **12 Ω**。灯丝在 6 V 时的电阻是 1.5 V 时的两倍。

20 Ω 的电阻接 6 V：I = U ÷ R = 6 V ÷ 20 Ω = **0.3 A**。

注意：先把 mA 换算成 A（250 mA = 0.25 A），否则结果不对。`,
      en: `Filament lamp at 6 V: the lab shows 250 mA = 0.25 A. So R = 6 V ÷ 0.25 A = **24 Ω**.

At 1.5 V it is 125 mA = 0.125 A, so R = 1.5 V ÷ 0.125 A = **12 Ω**. The filament has twice the resistance at 6 V as at 1.5 V.

The 20 Ω resistor on 6 V: I = U ÷ R = 6 V ÷ 20 Ω = **0.3 A**.

Important: convert the current from mA to A first (250 mA = 0.25 A), or the result is wrong.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Widerstand hat einen festen Wert, also hat auch die Glühlampe einen festen Widerstand.“', zh: '“电阻有固定的值，所以白炽灯的电阻也是固定的。”', en: '"A resistance has a fixed value, so the filament lamp has a fixed resistance too."' },
      fix: {
        de: 'Ein **ohmscher** Widerstand ist fest. Bei der Glühlampe hängt R von der Temperatur ab: Im Labor sind es 12 Ω bei 1,5 V und 24 Ω bei 6 V. Man muss also immer dazusagen, bei welcher Spannung.',
        zh: '**欧姆**电阻才是固定的。白炽灯的 R 取决于温度：实验室里 1.5 V 时是 12 Ω，6 V 时是 24 Ω。所以必须说明是在哪个电压下。',
        en: 'An **ohmic** resistor is fixed. For the filament lamp R depends on the temperature: in the lab it is 12 Ω at 1.5 V and 24 Ω at 6 V. So you always have to say at which voltage.'
      }
    },
    {
      claim: { de: '„Die Kurve der LED ist steil, also hat die LED einen großen Widerstand.“', zh: '“LED 的曲线很陡，所以 LED 的电阻很大。”', en: '"The LED curve is steep, so the LED has a large resistance."' },
      fix: {
        de: 'Es ist umgekehrt: Mehr Strom bei gleicher Spannung heißt weniger Widerstand. Die LED hat bei 3 V noch 150 Ω, bei 6 V nur noch 75 Ω – der Widerstand sinkt, während der Strom steil steigt.',
        zh: '恰好相反。电压相同时，电流越大，电阻越小。LED 在 3 V 时是 150 Ω，6 V 时只有 75 Ω——电流陡增的同时电阻在减小。',
        en: 'It is the other way round. At the same voltage more current means less resistance. The LED has 150 Ω at 3 V, only 75 Ω at 6 V – the resistance falls while the current rises steeply.'
      }
    },
    {
      claim: { de: '„Bei der Glühlampe gilt R = U : I nicht, weil sie das ohmsche Gesetz nicht befolgt.“', zh: '“白炽灯不遵循欧姆定律，所以 R = U ÷ I 对它不成立。”', en: '"For the filament lamp R = U ÷ I does not hold, because it does not obey Ohm’s law."' },
      fix: {
        de: 'R = U : I berechnet bei jedem Bauteil den Widerstand an einem Punkt. Nur die Aussage „R ist überall gleich“ gilt bei der Lampe nicht.',
        zh: 'R = U ÷ I 对每个元件都可算出某一点的电阻。只有“R 处处相同”这句话对白炽灯不成立。',
        en: 'R = U ÷ I gives the resistance at one point for every component. Only the statement "R is the same everywhere" fails for the lamp.'
      }
    }
  ],
  life: {
    de: `**Glühlampe:** Ihr Draht hat kalt einen viel kleineren Widerstand als im Betrieb; das Labor zeigt nur den Betrieb bei 1,5 V bis 6 V.

**LED:** Eine LED wird nie direkt an eine Spannungsquelle gehängt, die deutlich über ihrer Schwelle liegt. Ein davorgeschalteter Widerstand begrenzt den Strom. In der nächsten Lektion rechnest du aus, wie groß er sein muss.

**Messen:** Man stellt Spannungen ein, misst die Ströme und trägt die Punkte ein. Liegen sie auf einer Geraden durch den Ursprung, ist das Bauteil ohmsch.`,
    zh: `**白炽灯：** 灯丝冷的时候电阻比工作时小得多；实验室里你看到的只是工作状态下从 1.5 V 到 6 V 的不同电压。

**LED：** LED 绝不能直接接到明显高于其阈值的电源上。要在前面串联一个限制电流的电阻。下一课你会算出它要多大。

**测量：** 调节电压，测出电流，把点画出来。若这些点落在过原点的直线上，元件就是欧姆元件。`,
    en: `**Filament lamp:** its wire has a much smaller resistance when cold than in operation; in the lab you only see operation at different voltages, from 1.5 V to 6 V.

**LED:** an LED is never connected directly to a voltage source well above its threshold. A resistor in front limits the current. In the next lesson you work out how large it must be.

**Measuring:** set voltages, measure the currents and plot the points. If they lie on a straight line through the origin, the component is ohmic.`
  },
  quiz: [
    {
      q: { de: 'Die Glühlampe zeigt im Labor bei 6 V einen Strom von 250 mA. Wie groß ist ihr Widerstand bei 6 V?', zh: '白炽灯在实验室里 6 V 时电流为 250 mA。它在 6 V 时的电阻多大？', en: 'In the lab the filament lamp shows a current of 250 mA at 6 V. What is its resistance at 6 V?' },
      options: [
        { de: '24 Ω', zh: '24 Ω', en: '24 Ω' },
        { de: '0,024 Ω', zh: '0.024 Ω', en: '0.024 Ω' },
        { de: '1500 Ω', zh: '1500 Ω', en: '1500 Ω' },
        { de: '12 Ω', zh: '12 Ω', en: '12 Ω' }
      ],
      answer: 0,
      explain: { de: '250 mA = 0,25 A, also R = 6 V : 0,25 A = 24 Ω. 12 Ω ist der Wert bei 1,5 V.', zh: '250 mA = 0.25 A，所以 R = 6 V ÷ 0.25 A = 24 Ω。12 Ω 是 1.5 V 时的值。', en: '250 mA = 0.25 A, so R = 6 V ÷ 0.25 A = 24 Ω. 12 Ω is the value at 1.5 V.' }
    },
    {
      q: { de: 'Die LED im Labor führt bei 3 V einen Strom von 20 mA. Wie groß ist ihr Widerstand bei 3 V?', zh: '实验室里的 LED 在 3 V 时电流为 20 mA。它在 3 V 时的电阻多大？', en: 'The LED in the lab carries a current of 20 mA at 3 V. What is its resistance at 3 V?' },
      options: [
        { de: '150 Ω', zh: '150 Ω', en: '150 Ω' },
        { de: '0,15 Ω', zh: '0.15 Ω', en: '0.15 Ω' },
        { de: '60 Ω', zh: '60 Ω', en: '60 Ω' }
      ],
      answer: 0,
      explain: { de: '20 mA = 0,02 A, also R = 3 V : 0,02 A = 150 Ω. Wer die mA nicht umrechnet, kommt auf 0,15 Ω.', zh: '20 mA = 0.02 A，所以 R = 3 V ÷ 0.02 A = 150 Ω。不换算 mA 就会得到 0.15 Ω。', en: '20 mA = 0.02 A, so R = 3 V ÷ 0.02 A = 150 Ω. Not converting the mA gives 0.15 Ω.' }
    },
    {
      q: { de: 'Ein Bauteil bleibt bei allen Messungen gleich warm. Es hat bei 2 V einen Strom von 100 mA, bei 4 V 200 mA und bei 6 V 300 mA. Was stimmt?', zh: '一个元件在所有测量中温度保持不变。2 V 时电流 100 mA，4 V 时 200 mA，6 V 时 300 mA。哪个说法正确？', en: 'A component stays equally warm in all measurements. It carries 100 mA at 2 V, 200 mA at 4 V and 300 mA at 6 V. What is true?' },
      options: [
        { de: 'Es verhält sich ohmsch, R beträgt überall 20 Ω.', zh: '它是欧姆元件，R 处处为 20 Ω。', en: 'It is ohmic, R is 20 Ω everywhere.' },
        { de: 'Es verhält sich nicht ohmsch, weil der Strom steigt.', zh: '它不是欧姆元件，因为电流在增大。', en: 'It is not ohmic, because the current rises.' },
        { de: 'Es verhält sich wie eine LED mit Schwelle bei 2 V.', zh: '它像阈值为 2 V 的 LED。', en: 'It behaves like an LED with a threshold at 2 V.' }
      ],
      answer: 0,
      explain: { de: 'Alle drei Messpunkte liefern R = U : I = 20 Ω. I und U sind proportional, die Punkte liegen auf einer Geraden durch den Ursprung.', zh: '三个测量点都得到 R = U ÷ I = 20 Ω。I 与 U 成正比，点落在过原点的直线上。', en: 'All three points give R = U ÷ I = 20 Ω. I and U are proportional, the points lie on a straight line through the origin.' }
    }
  ],
  ledger: [
    { v: 1.5, calc: () => 1.5, note: 'lamp low voltage' },
    { v: 125, calc: () => 0.25 * Math.sqrt(1.5 / 6) * 1000, note: 'lamp I at 1.5 V in mA' },
    { v: 250, calc: () => 0.25 * Math.sqrt(6 / 6) * 1000, note: 'lamp I at 6 V in mA' },
    { v: 0.25, calc: () => 0.25 * Math.sqrt(6 / 6), note: 'lamp I at 6 V in A' },
    { v: 0.125, calc: () => 0.25 * Math.sqrt(1.5 / 6), note: 'lamp I at 1.5 V in A' },
    { v: 12, calc: () => 1.5 / (0.25 * Math.sqrt(1.5 / 6)), note: 'lamp R at 1.5 V' },
    { v: 12.0, calc: () => 1.5 / (0.25 * Math.sqrt(1.5 / 6)), note: 'lamp R at 1.5 V (table)' },
    { v: 17.0, calc: () => 3 / (0.25 * Math.sqrt(3 / 6)), note: 'lamp R at 3 V' },
    { v: 177, calc: () => 0.25 * Math.sqrt(3 / 6) * 1000, note: 'lamp I at 3 V in mA' },
    { v: 204, calc: () => 0.25 * Math.sqrt(4 / 6) * 1000, note: 'lamp I at 4 V in mA' },
    { v: 19.6, calc: () => 4 / (0.25 * Math.sqrt(4 / 6)), note: 'lamp R at 4 V' },
    { v: 217, calc: () => 0.25 * Math.sqrt(4.5 / 6) * 1000, approx: true, note: 'lamp I at 4.5 V in mA (216.5 rounds)' },
    { v: 20.8, calc: () => 4.5 / (0.25 * Math.sqrt(4.5 / 6)), note: 'lamp R at 4.5 V' },
    { v: 24, calc: () => 6 / 0.25, note: 'lamp R at 6 V' },
    { v: 24.0, calc: () => 6 / 0.25, note: 'lamp R at 6 V (table)' },
    { v: 2, calc: () => 0.25 / (0.25 * Math.sqrt(1.5 / 6)), note: 'lamp current ratio 6 V / 1.5 V; also R ratio' },
    { v: 4, calc: () => 6 / 1.5, note: 'voltage ratio' },
    { v: 0, calc: () => 0, note: 'LED at 2 V' },
    { v: 10, calc: () => (2.5 - 2) / 50 * 1000, note: 'LED I at 2.5 V in mA' },
    { v: 250, calc: () => 2.5 / ((2.5 - 2) / 50), note: 'LED R at 2.5 V' },
    { v: 20, calc: () => (3 - 2) / 50 * 1000, note: 'LED I at 3 V in mA' },
    { v: 0.02, calc: () => (3 - 2) / 50, note: 'LED I at 3 V in A' },
    { v: 150, calc: () => 3 / ((3 - 2) / 50), note: 'LED R at 3 V' },
    { v: 0.15, calc: () => 3 / 20, note: 'quiz 2 wrong (mA not converted)' },
    { v: 80, calc: () => (6 - 2) / 50 * 1000, note: 'LED I at 6 V in mA' },
    { v: 75, calc: () => 6 / ((6 - 2) / 50), note: 'LED R at 6 V' },
    { v: 0.3, calc: () => 6 / 20, note: 'resistor I at 6 V in A' },
    { v: 1500, calc: () => 6 * 250, note: 'quiz 1 wrong' },
    { v: 0.024, calc: () => 6 / 250, note: 'quiz 1 wrong' },
    { v: 100, calc: () => 2 / 20 * 1000, note: 'quiz 3 I at 2 V' },
    { v: 200, calc: () => 4 / 20 * 1000, note: 'quiz 3 I at 4 V' },
    { v: 300, calc: () => 6 / 20 * 1000, note: 'quiz 3 I at 6 V' },
    { v: 0.5, calc: () => 0.5, note: 'step size' },
    { v: 4.5, calc: () => 4.5, note: 'lamp voltage' },
    { v: 2.5, calc: () => 2.5, note: 'LED voltage' },
    { v: 1000, calc: () => 1000, note: 'mA per A' },
    { v: 60, calc: () => 3 / 0.05, note: 'quiz 2 wrong option' }
  ]
});
