/* E-C13 · Wissen: Der Spannungsteiler / 分压器 / The voltage divider */
Lab.deep({
  id: 'E-C13',
  lead: {
    de: 'Zwei Widerstände in Reihe teilen eine Spannung im Verhältnis ihrer Widerstände auf. Mit einem Potentiometer als [[spannungsteiler]] stellst du jede Teilspannung zwischen 0 V und der Batteriespannung ein. Schließt du am Ausgang eine Last an, sinkt die Ausgangsspannung – denn die Last liegt parallel zum unteren Teil.',
    zh: '两个串联的电阻按电阻之比分配电压。把电位器当作[[spannungsteiler]]，就能在 0 V 到电池电压之间调出任意的分电压。在输出端接上负载，输出电压就会降低——因为负载与下部电阻并联。',
    en: 'Two resistors in series share a voltage in the ratio of their resistances. With a potentiometer as a [[spannungsteiler|voltage divider]] you can set any partial voltage between 0 V and the battery voltage. If you connect a load to the output, the output voltage falls – because the load is in parallel with the lower part.'
  },
  seen: {
    de: `Im Labor lag ein Schiebe-Potentiometer von 10 kΩ an 12 V. Der Schieber teilt den Widerstandsstreifen in einen oberen und einen unteren Teil. Bei 50 % sind beide Teile 5 kΩ groß, und am Ausgang (am unteren Teil) standen 6 V.

Dann hast du den Schieber ohne Last verstellt. Für 4,8 V musste er auf **40 %** stehen: Der untere Teil hat 4 kΩ von 10 kΩ, also 12 V · 0,4 = 4,8 V. Die Ausgangsspannung wächst gleichmäßig mit der Schieberstellung.

Bei der Vorhersage hast du eine Lampe an den Ausgang gehängt, der Schieber blieb bei 50 %. Im Labor ist die Lampe ein fester Widerstand von 10 kΩ (eine echte Glühlampe ändert ihren Widerstand mit der Temperatur). Die Anzeige fiel auf **4,8 V** statt 6 V. Danach hast du in 10-%-Schritten verglichen:

<table><tr><th>Schieber</th><th>ohne Last</th><th>mit Lampe</th></tr><tr><td>50 %</td><td>6 V</td><td>4,8 V</td></tr><tr><td>60 %</td><td>7,2 V</td><td>5,81 V</td></tr><tr><td>70 %</td><td>8,4 V</td><td>6,94 V</td></tr></table>

Mit Lampe liegt die Ausgangsspannung immer niedriger. Mindestens 6 V erreichst du (in 10-%-Schritten) erst bei **70 %**; bei 60 % sind es nur 5,81 V. In den Endstellungen gibt es keinen Unterschied: bei 0 % sind es 0 V, bei 100 % die vollen 12 V, mit und ohne Lampe.`,
    zh: `实验室里有一个 10 kΩ 的滑动电位器，接在 12 V 上。滑片把电阻条分成上、下两部分。在 50 % 时两部分各为 5 kΩ，输出端（下部两端）显示 6 V。

然后你在不接负载的情况下移动滑片。要得到 4.8 V，滑片要放在 **40 %**：下部是 10 kΩ 中的 4 kΩ，所以 12 V · 0.4 = 4.8 V。输出电压随滑片位置均匀增大。

做预测时，你把一盏灯接到输出端，滑片仍在 50 %。在实验室里这盏灯是一个固定的 10 kΩ 电阻（真实的白炽灯电阻会随温度变化）。显示从 6 V 降到了 **4.8 V**。接着你以每档 10 % 作比较：

<table><tr><th>滑片</th><th>不接负载</th><th>接灯</th></tr><tr><td>50 %</td><td>6 V</td><td>4.8 V</td></tr><tr><td>60 %</td><td>7.2 V</td><td>5.81 V</td></tr><tr><td>70 %</td><td>8.4 V</td><td>6.94 V</td></tr></table>

接灯后输出电压总是更低。要达到至少 6 V，按每档 10 % 要到 **70 %**；60 % 时只有 5.81 V。在两个端点位置没有差别：0 % 时是 0 V，100 % 时是完整的 12 V，接灯与否都一样。`,
    en: `In the lab a slide potentiometer of 10 kΩ was across 12 V. The slider divides the resistive strip into an upper and a lower part. At 50 % both parts are 5 kΩ, and the output (across the lower part) showed 6 V.

Then you moved the slider with no load. For 4.8 V it had to be at **40 %**: the lower part has 4 kΩ of 10 kΩ, so 12 V · 0.4 = 4.8 V. The output voltage grows evenly with the slider position.

For the prediction you connected a lamp to the output, the slider stayed at 50 %. In the lab the lamp is a fixed resistance of 10 kΩ (a real filament lamp changes its resistance with temperature). The display fell to **4.8 V** instead of 6 V. Then you compared in steps of 10 %:

<table><tr><th>Slider</th><th>no load</th><th>with lamp</th></tr><tr><td>50 %</td><td>6 V</td><td>4.8 V</td></tr><tr><td>60 %</td><td>7.2 V</td><td>5.81 V</td></tr><tr><td>70 %</td><td>8.4 V</td><td>6.94 V</td></tr></table>

With the lamp the output is always lower. In steps of 10 % you only reach at least 6 V at **70 %**; at 60 % it is only 5.81 V. At the two end positions there is no difference: at 0 % it is 0 V, at 100 % the full 12 V, with or without the lamp.`
  },
  why: {
    de: `Oberer und unterer Teil des Potentiometers sind in Reihe geschaltet. In einer Reihenschaltung fließt überall derselbe [[stromstaerke|Strom]]. Nach U = R · I fällt dann an dem größeren Widerstand auch die größere [[spannung|Spannung]] ab – die Spannungen verhalten sich wie die Widerstände. Zusammen ergeben sie immer die 12 V der Batterie. Wie bei einer Treppe: Die Gesamthöhe ist fest, und jede Stufe nimmt davon ein Stück, das zu ihrer Höhe passt.

Mit Lampe ändert sich die Rechnung. Die Lampe hängt zwischen Schieber und unterem Ende, also **parallel** zum unteren Teil. Im Schaltbild fließt der Strom vom Schieber nun auf zwei Wegen nach unten: durch den unteren Teil des Potentiometers und durch die Lampe. Zwei parallele Wege lassen mehr Strom durch als einer allein – ihr gemeinsamer [[widerstand|Widerstand]] ist kleiner als jeder einzelne. Der untere Teil „sieht“ also weniger Widerstand, bekommt nach dem Teilerprinzip einen kleineren Anteil der 12 V, und die Ausgangsspannung sinkt.

Je größer der Widerstand der Last gegenüber dem unteren Teil ist, desto weniger spielt sie eine Rolle. Ein sehr großer Lastwiderstand zieht fast keinen Strom, der Teiler bleibt nahezu „unbelastet“. Dafür fließt durch das Potentiometer selbst mehr Strom, wenn man es niederohmiger wählt.

Die Endstellungen sind Sonderfälle: Bei 0 % ist der Ausgang direkt mit dem Minuspol verbunden (0 V, unabhängig von der Last), bei 100 % direkt mit dem Pluspol (12 V). Da gibt es nichts zu teilen.`,
    zh: `电位器的上、下两部分是串联的。串联电路中处处[[stromstaerke|电流]]相同。根据 U = R · I，电阻大的部分分到的[[spannung|电压]]也大——电压之比等于电阻之比。两者之和始终等于电池的 12 V。就像一段楼梯：总高度是固定的，每级台阶分到的高度与它自身的高度相称。

接上灯后情况变了。灯接在滑片与下端之间，也就是与下部**并联**。电流从滑片往下走有两条路：经过电位器的下部和经过灯。两条并联的路比一条路通过的电流更多——它们的合[[widerstand|电阻]]比其中任何一个都小。于是下部“看到”的电阻变小，按分压原理它分到的 12 V 的份额变小，输出电压就降低了。

负载电阻比下部电阻大得越多，影响就越小。很大的负载电阻几乎不取电流，分压器几乎不受影响。代价是：电位器本身的电阻选得较小时，其中流过的电流更大。

两个端点位置是特例：0 % 时输出端直接接负极（0 V，与负载无关），100 % 时直接接正极（12 V）。这时没有什么可分的。`,
    en: `The upper and lower parts of the potentiometer are in series. In a series circuit the same [[stromstaerke|current]] flows everywhere. By U = R · I the larger resistance then gets the larger [[spannung|voltage]] – the voltages are in the ratio of the resistances. Together they always add up to the 12 V of the battery. Think of a staircase: the total height is fixed, and each step takes a share that matches its own height.

With the lamp the calculation changes. The lamp sits between the slider and the lower end, so it is **in parallel** with the lower part. The current coming from the slider now has two ways down: through the lower part of the potentiometer and through the lamp. Two parallel paths let more current through than one alone – their combined [[widerstand|resistance]] is smaller than either one. So the lower part "sees" less resistance, gets a smaller share of the 12 V by the divider rule, and the output voltage falls.

The larger the load's resistance compared with the lower part, the less it matters. A very large load resistance draws almost no current, and the divider stays almost "unloaded". The price: if you choose a potentiometer of low resistance, more current flows through the potentiometer itself.

The end positions are special cases: at 0 % the output is connected directly to the negative terminal (0 V, whatever the load), at 100 % directly to the positive terminal (12 V). There is nothing to divide.`
  },
  formula: {
    intro: {
      de: 'Bei zwei Widerständen in Reihe an der Spannung U gilt: Die Ausgangsspannung ist derselbe Bruchteil von U, den der untere Widerstand am Gesamtwiderstand hat.',
      zh: '两个电阻串联在电压 U 上：输出电压是 U 的一部分，这部分等于下部电阻在总电阻中所占的份额。',
      en: 'For two resistors in series across the voltage U: the output voltage is the same fraction of U as the lower resistor is of the total resistance.'
    },
    eq: 'U_aus = U · R_unten / (R_oben + R_unten)',
    read: {
      de: 'U aus gleich U mal R unten durch (R oben plus R unten). Gilt ohne Last. Mit Last setzt du überall für R_unten den Ersatzwiderstand der Parallelschaltung von R_unten und R_Last ein, also auch im Nenner: U_aus = U · R_p / (R_oben + R_p) mit R_p = R_unten · R_Last / (R_unten + R_Last).',
      zh: 'U 出等于 U 乘以 R 下除以（R 上加 R 下）。此式适用于不接负载的情况。接负载时，处处（包括分母）用 R 下与 R 负载并联后的等效电阻代替 R 下：U_出 = U · R_p / (R_上 + R_p)，其中 R_p =R_下 · R_负载 / (R_下 + R_负载)。',
      en: 'U out equals U times R lower divided by (R upper plus R lower). Valid with no load. With a load, put in everywhere (also in the denominator) for R_lower the equivalent resistance of R_lower in parallel with R_load: U_out = U · R_p / (R_upper + R_p) with R_p =R_lower · R_load / (R_lower + R_load).'
    },
    symbols: [
      ['U_aus', { de: 'Ausgangsspannung in Volt (V), am unteren Teil', zh: '输出电压，单位伏（V），在下部两端', en: 'output voltage in volts (V), across the lower part' }],
      ['U', { de: 'Gesamtspannung der Batterie in V (hier 12 V)', zh: '电池的总电压，单位 V（这里为 12 V）', en: 'total battery voltage in V (here 12 V)' }],
      ['R_oben, R_unten', { de: 'Widerstand des oberen bzw. unteren Teils in Kiloohm (kΩ)', zh: '上部、下部的电阻，单位千欧（kΩ）', en: 'resistance of the upper and lower part in kilohms (kΩ)' }],
      ['R_Last', { de: 'Widerstand der angeschlossenen Last in kΩ (hier die Lampe mit 10 kΩ)', zh: '所接负载的电阻，单位 kΩ（这里是 10 kΩ 的灯）', en: 'resistance of the connected load in kΩ (here the lamp with 10 kΩ)' }]
    ],
    example: {
      de: `**Ohne Last, 40 %:** R_unten = 4 kΩ, R_oben = 6 kΩ. U_aus = 12 V · 4 kΩ / 10 kΩ = **4,8 V**.

**Mit Lampe, 50 %:** R_unten = 5 kΩ, R_oben = 5 kΩ, R_Last = 10 kΩ. Zuerst die Parallelschaltung: R_p = 5 · 10 / 15 kΩ ≈ **3,33 kΩ**. Gesamtwiderstand: 5 kΩ + 3,33 kΩ ≈ 8,33 kΩ. U_aus = 12 V · 3,33 kΩ / 8,33 kΩ = **4,8 V** – genau der Wert aus dem Experiment.

Die Rechnung gilt für jede Stellung. Prüfe zum Beispiel 70 % mit Lampe: R_unten = 7 kΩ, R_oben = 3 kΩ, R_p = 7 · 10 / 17 kΩ ≈ 4,12 kΩ, U_aus = 12 V · 4,12 / (4,12 + 3) ≈ 6,94 V.`,
      zh: `**不接负载，40 %：** R_下 = 4 kΩ，R_上 = 6 kΩ。U_出 = 12 V · 4 kΩ / 10 kΩ = **4.8 V**。

**接灯，50 %：** R_下 = 5 kΩ，R_上 = 5 kΩ，R_负载 = 10 kΩ。先算并联：R_p = 5 · 10 / 15 kΩ ≈ **3.33 kΩ**。总电阻：5 kΩ + 3.33 kΩ ≈ 8.33 kΩ。U_出 = 12 V · 3.33 kΩ / 8.33 kΩ = **4.8 V**——正是实验里的数值。

这个算法适用于每个位置。例如检验 70 % 接灯：R_下 = 7 kΩ，R_上 = 3 kΩ，R_p = 7 · 10 / 17 kΩ ≈ 4.12 kΩ，U_出 = 12 V · 4.12 / (4.12 + 3) ≈ 6.94 V。`,
      en: `**No load, 40 %:** R_lower = 4 kΩ, R_upper = 6 kΩ. U_out = 12 V · 4 kΩ / 10 kΩ = **4.8 V**.

**With lamp, 50 %:** R_lower = 5 kΩ, R_upper = 5 kΩ, R_load = 10 kΩ. First the parallel part: R_p = 5 · 10 / 15 kΩ ≈ **3.33 kΩ**. Total resistance: 5 kΩ + 3.33 kΩ ≈ 8.33 kΩ. U_out = 12 V · 3.33 kΩ / 8.33 kΩ = **4.8 V** – exactly the value from the experiment.

The calculation works at every position. Check 70 % with lamp, for example: R_lower = 7 kΩ, R_upper = 3 kΩ, R_p = 7 · 10 / 17 kΩ ≈ 4.12 kΩ, U_out = 12 V · 4.12 / (4.12 + 3) ≈ 6.94 V.`
    },
    deeper: {
      de: 'Ströme bei 50 % mit Lampe: Gesamtstrom I = 12 V / 8,33 kΩ ≈ 1,44 mA. Durch die Lampe fließen 4,8 V / 10 kΩ = 0,48 mA, durch den unteren Teil 4,8 V / 5 kΩ = 0,96 mA. Zusammen 1,44 mA – so wie es die Knotenregel verlangt. Der obere Teil trägt den Gesamtstrom.',
      zh: '50 % 接灯时的电流：总电流 I = 12 V / 8.33 kΩ ≈ 1.44 mA。流过灯的是 4.8 V / 10 kΩ = 0.48 mA，流过下部的是 4.8 V / 5 kΩ = 0.96 mA。两者之和 1.44 mA——符合节点定律。上部承担的是总电流。',
      en: 'Currents at 50 % with the lamp: total current I = 12 V / 8.33 kΩ ≈ 1.44 mA. Through the lamp flow 4.8 V / 10 kΩ = 0.48 mA, through the lower part 4.8 V / 5 kΩ = 0.96 mA. Together 1.44 mA – as the junction rule demands. The upper part carries the total current.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Lampe hängt nur dran. Die Ausgangsspannung bleibt 6 V.“', zh: '“灯只是挂在那里。输出电压仍是 6 V。”', en: '"The lamp just hangs there. The output stays 6 V."' },
      fix: {
        de: 'Die Lampe ist ein zusätzlicher Stromweg parallel zum unteren Teil. Das senkt dessen Gesamtwiderstand und damit seinen Spannungsanteil. Im Experiment fielen bei 50 % die 6 V auf 4,8 V.',
        zh: '灯是与下部并联的一条额外电流通路。这使下部的总电阻变小，它分到的电压份额也随之变小。实验中 50 % 时 6 V 降到了 4.8 V。',
        en: 'The lamp is an extra current path in parallel with the lower part. That lowers its total resistance and so its share of the voltage. In the experiment, at 50 % the 6 V fell to 4.8 V.'
      }
    },
    {
      claim: { de: '„Die Lampe liegt an der Batterie, also hat sie immer 12 V.“', zh: '“灯接在电池上，所以总是 12 V。”', en: '"The lamp is on the battery, so it always gets 12 V."' },
      fix: {
        de: 'Die Lampe ist nur mit dem unteren Teil des Potentiometers verbunden, nicht mit beiden Batteriepolen. Sie bekommt genau die Ausgangsspannung, bei 50 % also 4,8 V, bei 70 % 6,94 V.',
        zh: '灯只与电位器的下部相连，并没有接到电池的两极。它得到的恰好是输出电压：50 % 时是 4.8 V，70 % 时是 6.94 V。',
        en: 'The lamp is connected only to the lower part of the potentiometer, not to both battery terminals. It gets exactly the output voltage: 4.8 V at 50 %, 6.94 V at 70 %.'
      }
    },
    {
      claim: { de: '„Oben und unten fällt immer gleich viel Spannung ab.“', zh: '“上面和下面分到的电压总是一样多。”', en: '"The same voltage always drops at the top and the bottom."' },
      fix: {
        de: 'Nur wenn beide Teile gleich groß sind. Sonst teilt sich die Spannung im Verhältnis der Widerstände: Bei 70 % ohne Last liegen unten 8,4 V und oben 3,6 V.',
        zh: '只有两部分相等时才如此。否则电压按电阻之比分配：70 % 不接负载时，下部 8.4 V，上部 3.6 V。',
        en: 'Only if both parts are equal. Otherwise the voltage divides in the ratio of the resistances: at 70 % with no load, 8.4 V is across the bottom and 3.6 V across the top.'
      }
    },
    {
      claim: { de: '„Mit Last gilt die Teilerformel mit R_unten nicht mehr.“', zh: '“接了负载，用 R_下 的分压公式就不再适用。”', en: '"With a load, the divider formula with R_lower no longer applies."' },
      fix: {
        de: 'Sie gilt weiter – aber mit dem richtigen Widerstand: Für „unten“ ist jetzt der Ersatzwiderstand der Parallelschaltung einzusetzen, bei 50 % also ≈ 3,33 kΩ statt 5 kΩ.',
        zh: '公式依然适用——但要代入正确的电阻：“下部”现在应取并联后的等效电阻，50 % 时是 ≈ 3.33 kΩ，而不是 5 kΩ。',
        en: 'It still applies – but with the right resistance: for "lower" you now put in the equivalent resistance of the parallel connection, at 50 % that is ≈ 3.33 kΩ instead of 5 kΩ.'
      }
    }
  ],
  life: {
    de: `**Lautstärkeregler:** In vielen Verstärkern und Radios ist der Drehknopf ein Potentiometer, das als Spannungsteiler das Tonsignal abschwächt. Dort ist die Last meist so hochohmig gewählt, dass sie die Teilung kaum stört – genau die Bedingung aus dem Quiz.

**Sensoren:** Ändert sich der Widerstand eines Bauteils in einem Teiler, ändert sich die Teilspannung. So verwandeln Schaltungen mit Heißleiter oder lichtabhängigem Widerstand (LDR) Temperatur oder Helligkeit in eine Spannung, die ein Messgerät oder ein Mikrocontroller messen kann.

**Messen und Schaltungen:** Wer aus einer festen Spannung eine kleinere braucht, baut sich einen Teiler aus zwei Widerständen. Ist der Verbraucher aber niederohmig im Vergleich zum Teiler, bricht die Spannung ein, wie im Experiment. Für größere Ströme taugt ein Teiler deshalb nicht.

Im nächsten Experiment wechselst du das Thema: Bei **Ørsteds Versuch** zeigt eine Kompassnadel, dass ein Strom ein Magnetfeld erzeugt.`,
    zh: `**音量调节：** 在许多放大器和收音机里，旋钮就是一个电位器，它作为分压器削弱音频信号。那里的负载通常选得电阻很大，几乎不影响分压——正是测验里的那个条件。

**传感器：** 分压器中某个元件的电阻变化，分电压就跟着变化。含热敏电阻或光敏电阻（LDR）的电路就这样把温度或亮度变成电压，供测量仪器或微控制器读取。

**测量与电路：** 如果想从一个固定电压得到较小的电压，可以用两个电阻搭一个分压器。但如果用电器的电阻与分压器相比很小，电压就会塌下来，就像实验中那样。所以分压器不适合提供大电流。

下一个实验换了主题：在**奥斯特实验**里，一根小磁针显示出电流会产生磁场。`,
    en: `**Volume controls:** in many amplifiers and radios the knob is a potentiometer that attenuates the audio signal as a voltage divider. There the load is usually chosen so high in resistance that it hardly disturbs the division – exactly the condition from the quiz.

**Sensors:** if the resistance of one component in a divider changes, the partial voltage changes. This is how circuits with a thermistor or a light-dependent resistor (LDR) turn temperature or brightness into a voltage that a meter or a microcontroller can measure.

**Circuits:** if you need a smaller voltage from a fixed one, you build a divider from two resistors. But if the consumer has a low resistance compared with the divider, the voltage collapses, as in the experiment. A divider is therefore no good for larger currents.

In the next experiment you change topic: in **Ørsted's experiment** a compass needle shows that a current produces a magnetic field.`
  },
  quiz: [
    {
      q: { de: 'Zwei Widerstände, oben 3 kΩ und unten 1 kΩ, liegen in Reihe an 12 V. Der Ausgang ist unbelastet. Welche Spannung liegt am unteren Widerstand?', zh: '两个电阻，上面 3 kΩ，下面 1 kΩ，串联在 12 V 上。输出端不接负载。下面的电阻两端电压是多少？', en: 'Two resistors, 3 kΩ on top and 1 kΩ at the bottom, are in series across 12 V. The output is unloaded. What voltage is across the lower resistor?' },
      options: [
        { de: '3 V', zh: '3 V', en: '3 V' },
        { de: '9 V', zh: '9 V', en: '9 V' },
        { de: '4 V', zh: '4 V', en: '4 V' },
        { de: '6 V', zh: '6 V', en: '6 V' }
      ],
      answer: 0,
      explain: { de: 'U_aus = 12 V · 1 kΩ / 4 kΩ = 3 V. Die 9 V liegen am oberen Widerstand; zusammen ergeben sie 12 V.', zh: 'U_出 = 12 V · 1 kΩ / 4 kΩ = 3 V。9 V 在上面的电阻上；两者之和为 12 V。', en: 'U_out = 12 V · 1 kΩ / 4 kΩ = 3 V. The 9 V is across the upper resistor; together they make 12 V.' }
    },
    {
      q: { de: 'Das 10-kΩ-Potentiometer an 12 V steht auf 50 %. Am Ausgang hängt eine Last mit 10 kΩ. Welche Spannung zeigt der Ausgang?', zh: '12 V 上的 10 kΩ 电位器在 50 % 位置。输出端接一个 10 kΩ 的负载。输出端显示多少电压？', en: 'The 10 kΩ potentiometer across 12 V is at 50 %. A 10 kΩ load is connected to the output. What voltage does the output show?' },
      options: [
        { de: '4,8 V', zh: '4.8 V', en: '4.8 V' },
        { de: '6 V', zh: '6 V', en: '6 V' },
        { de: '7,2 V', zh: '7.2 V', en: '7.2 V' },
        { de: '3 V', zh: '3 V', en: '3 V' }
      ],
      answer: 0,
      explain: { de: 'Unten liegen 5 kΩ und 10 kΩ parallel: ≈ 3,33 kΩ. U_aus = 12 V · 3,33 / (3,33 + 5) = 4,8 V. Ohne Last wären es 6 V.', zh: '下部 5 kΩ 与 10 kΩ 并联：≈ 3.33 kΩ。U_出 = 12 V · 3.33 / (3.33 + 5) = 4.8 V。不接负载时是 6 V。', en: 'At the bottom 5 kΩ and 10 kΩ are in parallel: ≈ 3.33 kΩ. U_out = 12 V · 3.33 / (3.33 + 5) = 4.8 V. With no load it would be 6 V.' }
    },
    {
      q: { de: 'Das Potentiometer steht auf 50 %. Welche Last verändert die Ausgangsspannung am wenigsten?', zh: '电位器在 50 % 位置。接哪种负载对输出电压的改变最小？', en: 'The potentiometer is at 50 %. Which load changes the output voltage the least?' },
      options: [
        { de: 'Eine Last mit 1 MΩ.', zh: '1 MΩ 的负载。', en: 'A load of 1 MΩ.' },
        { de: 'Eine Last mit 10 kΩ.', zh: '10 kΩ 的负载。', en: 'A load of 10 kΩ.' },
        { de: 'Eine Last mit 1 kΩ.', zh: '1 kΩ 的负载。', en: 'A load of 1 kΩ.' }
      ],
      answer: 0,
      explain: { de: 'Je größer der Lastwiderstand im Vergleich zum unteren Teil (5 kΩ), desto weniger Strom zieht die Last und desto geringer die Veränderung. Mit 1 MΩ bleiben es fast 6 V; mit 1 kΩ bricht die Spannung stark ein.', zh: '负载电阻比下部（5 kΩ）大得越多，负载取的电流越小，变化也越小。接 1 MΩ 时几乎仍是 6 V；接 1 kΩ 时电压大幅下降。', en: 'The larger the load resistance compared with the lower part (5 kΩ), the less current the load draws and the smaller the change. With 1 MΩ it stays almost 6 V; with 1 kΩ the voltage collapses.' }
    }
  ],
  ledger: [
    { v: 4.8, calc: () => 12 * 0.4, note: '40 % no load' },
    { v: 0.4, calc: () => 4 / 10, note: 'fraction of lower part at 40 %' },
    { v: 6, calc: () => 12 * 0.5, note: '50 % no load' },
    { v: 7.2, calc: () => 12 * 0.6, note: '60 % no load' },
    { v: 8.4, calc: () => 12 * 0.7, note: '70 % no load' },
    { v: 3.6, calc: () => 12 - 12 * 0.7, note: 'upper part at 70 % no load' },
    { v: 4.8, calc: () => { const p = 5 * 10 / 15; return 12 * p / (p + 5); }, note: '50 % with lamp (sim uOut)' },
    { v: 5.81, calc: () => { const p = 6 * 10 / 16; return 12 * p / (p + 4); }, note: '60 % with lamp, 2 decimals' },
    { v: 6.94, calc: () => { const p = 7 * 10 / 17; return 12 * p / (p + 3); }, note: '70 % with lamp, 2 decimals' },
    { v: 3.33, calc: () => 5 * 10 / 15, note: 'R_p at 50 % in kOhm' },
    { v: 8.33, calc: () => 5 + 5 * 10 / 15, note: 'total resistance at 50 % with lamp in kOhm' },
    { v: 4.12, calc: () => 7 * 10 / 17, note: 'R_p at 70 % in kOhm' },
    { v: 1.44, calc: () => 12 / (5 + 5 * 10 / 15), note: 'total current in mA at 50 % with lamp' },
    { v: 0.48, calc: () => 4.8 / 10, note: 'lamp current in mA' },
    { v: 0.96, calc: () => 4.8 / 5, note: 'lower-part current in mA' },
    { v: 3, calc: () => 12 * 1 / 4, note: 'quiz 1' },
    { v: 9, calc: () => 12 * 3 / 4, note: 'quiz 1 upper resistor' }
  ]
});
