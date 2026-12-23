/* W-D07 · Wissen: Die Wärmepumpe / 热泵 / The heat pump */
Lab.deep({
  id: 'W-D07',
  lead: {
    de: 'Eine [[waermepumpe]] erzeugt Wärme nicht einfach aus Strom, sondern **holt** den größten Teil aus der kalten Umgebung und „hebt“ ihn auf eine höhere Temperatur. Wie gut das gelingt, sagt die [[leistungszahl]] ε: die abgegebene Heizwärme geteilt durch die eingesetzte elektrische Energie.',
    zh: '[[waermepumpe]]并不只是用电来产生热量，而是从寒冷的环境中**取来**大部分热量，再把它“提升”到较高的温度。做得好不好，由[[leistungszahl]] ε 表示：放出的供暖热量除以消耗的电能。',
    en: 'A [[waermepumpe]] does not simply make heat out of electricity: it **fetches** most of it from the cold surroundings and "lifts" it to a higher temperature. How well this works is told by the [[leistungszahl]] ε: the heat delivered for heating divided by the electrical energy put in.'
  },
  seen: {
    de: `Im Labor steht links draußen der Verdampfer, rechts das Haus. In einem geschlossenen Rohr kreist das Kältemittel: oben durch den Verdichter, unten durch die Drossel. Drei Pfeile zeigen die Leistungen: Wärme aus der Luft, Strom und Heizung. Die Heizleistung ist in diesem Modell immer 6 kW. Je größer die Leistung aus der Luft oder aus dem Netz, desto dicker ist der zugehörige Pfeil.

Zuerst hast du vorhergesagt, was bei milderem Wetter passiert, und dann bei einem Vorlauf von 35 °C die Außentemperatur geändert. Bei −10 °C ist die realistische Leistungszahl nur 3,42. Erst ab 5 °C erreicht sie mindestens 5; bei 0 °C sind es noch 4,40.

Danach hast du bei −10 °C draußen die Vorlauftemperatur umgeschaltet. Die Tabelle stellt diese beiden Fälle und den Fall mit 5 °C aus der ersten Aufgabe zusammen:

<table><tr><th>außen / Vorlauf</th><th>ε ideal</th><th>ε real</th><th>Strom</th><th>aus der Luft</th></tr><tr><td>−10 °C / 35 °C</td><td>6,85</td><td>3,42</td><td>1,75 kW</td><td>4,25 kW</td></tr><tr><td>−10 °C / 55 °C</td><td>5,05</td><td>2,52</td><td>2,38 kW</td><td>3,62 kW</td></tr><tr><td>5 °C / 35 °C</td><td>10,27</td><td>5,14</td><td>1,17 kW</td><td>4,83 kW</td></tr></table>

In jeder Zeile ergeben Strom und Luftwärme zusammen 6 kW. Mit Heizkörpern (55 °C) braucht das Haus etwa 36 % mehr Strom als mit Fußbodenheizung (35 °C).

Die Ansicht „Diagramm“ im Labor zeigt ε über der Außentemperatur: drei Kurven für 35, 45 und 55 °C, die alle nach rechts ansteigen. Die gestrichelte Linie bei 1 bedeutet: aus 1 kW Strom wird nur 1 kW Wärme, wie bei einem elektrischen Heizstab. Alle drei Kurven liegen deutlich darüber.`,
    zh: `实验室里，左边室外是蒸发器，右边是房子。制冷剂在封闭的管道中循环：上面经过压缩机，下面经过节流阀。三个箭头表示功率：来自空气的热量、电和供暖。在这个模型里，供暖功率始终是 6 kW。来自空气或电网的功率越大，对应的箭头就越粗。

你先预测了天气变暖时会怎样，然后在供水温度 35 °C 下改变室外温度。−10 °C 时，实际能效比只有 3.42。从 5 °C 起它才至少达到 5；0 °C 时还只有 4.40。

接着你在室外 −10 °C 时切换供水温度。下表汇总了这两种情况，以及第一个任务中 5 °C 的情况：

<table><tr><th>室外 / 供水</th><th>理想 ε</th><th>实际 ε</th><th>电</th><th>来自空气</th></tr><tr><td>−10 °C / 35 °C</td><td>6.85</td><td>3.42</td><td>1.75 kW</td><td>4.25 kW</td></tr><tr><td>−10 °C / 55 °C</td><td>5.05</td><td>2.52</td><td>2.38 kW</td><td>3.62 kW</td></tr><tr><td>5 °C / 35 °C</td><td>10.27</td><td>5.14</td><td>1.17 kW</td><td>4.83 kW</td></tr></table>

每一行里，电和空气热量加起来都是 6 kW。用暖气片（55 °C）的房子比用地暖（35 °C）多用约 36 % 的电。

实验室里的“图表”视图画出 ε 随室外温度的变化：35、45 和 55 °C 三条曲线，都向右上升。高度为 1 的虚线表示：1 kW 电只变成 1 kW 热量，就像电加热棒。三条曲线都远远高于这条线。`,
    en: `In the lab the evaporator stands outside on the left and the house on the right. The refrigerant circulates in a closed pipe: through the compressor at the top, through the expansion valve at the bottom. Three arrows show the powers: heat from the air, electricity and heating. In this model the heating power is always 6 kW. The larger the power from the air or from the mains, the thicker the matching arrow.

First you predicted what happens in milder weather, then changed the outside temperature at a flow temperature of 35 °C. At −10 °C the realistic coefficient of performance is only 3.42. Only from 5 °C does it reach at least 5; at 0 °C it is still 4.40.

Next you switched the flow temperature with −10 °C outside. The table puts these two cases together with the 5 °C case from the first task:

<table><tr><th>outside / flow</th><th>ε ideal</th><th>ε real</th><th>electricity</th><th>from the air</th></tr><tr><td>−10 °C / 35 °C</td><td>6.85</td><td>3.42</td><td>1.75 kW</td><td>4.25 kW</td></tr><tr><td>−10 °C / 55 °C</td><td>5.05</td><td>2.52</td><td>2.38 kW</td><td>3.62 kW</td></tr><tr><td>5 °C / 35 °C</td><td>10.27</td><td>5.14</td><td>1.17 kW</td><td>4.83 kW</td></tr></table>

In every row, electricity and air heat add up to 6 kW. With radiators (55 °C) the house needs about 36 % more electricity than with underfloor heating (35 °C).

The "Diagram" view of the lab shows ε against the outside temperature: three curves for 35, 45 and 55 °C, all rising to the right. The dashed line at 1 means: 1 kW of electricity gives only 1 kW of heat, as in an electric heating rod. All three curves lie well above it.`
  },
  why: {
    de: `Von selbst fließt Wärme nur von warm nach kalt. Das sagt der [[zweiter_hauptsatz|zweite Hauptsatz]]. Soll sie in die andere Richtung, muss man Arbeit verrichten. Vergleiche es mit Wasser: Bergab fließt es von allein, bergauf brauchst du eine Pumpe – und je höher, desto mehr Arbeit kostet jeder Liter.

Der Trick liegt im Kältemittel. Bei welcher Temperatur eine Flüssigkeit siedet, hängt vom Druck ab.

<ul><li>**Niedriger Druck (außen):** Das Mittel siedet schon bei sehr tiefer Temperatur. Es ist im Verdampfer noch kälter als die Außenluft, also fließt Wärme von der Luft hinein. Beim [[verdampfen|Verdampfen]] nimmt es viel Energie auf.</li><li>**Verdichter:** Er presst den Dampf zusammen. Druck und Temperatur steigen.</li><li>**Hoher Druck (im Haus):** Der Dampf ist jetzt wärmer als das Heizwasser. Er gibt Wärme ab und [[kondensieren|kondensiert]] dabei.</li><li>**Drossel:** Der Druck fällt wieder, das Mittel wird kalt, und der Kreislauf beginnt neu.</li></ul>

So fließt Wärme an beiden Stellen „ganz normal“ von warm nach kalt. Nur zwischen den beiden Stellen hilft der Verdichter nach.

Warum spart ein kleiner Temperaturunterschied Strom? Liegen Außenluft und Heizwasser nah beieinander, muss der Verdichter den Druck weniger stark erhöhen. Für jedes Kilojoule Wärme reicht dann weniger Arbeit.

Reale Geräte bleiben unter dem idealen Wert: Es gibt Reibung und andere Verluste, und das Kältemittel muss außen kälter als die Luft und innen wärmer als das Heizwasser sein. Das Labor fasst das als Gütegrad 0,5 zusammen – eine Modellannahme, kein Naturgesetz.

Trotzdem lohnt sich das Ganze: Ein elektrischer Heizstab bräuchte für 6 kW Heizleistung auch 6 kW Strom. Die Wärmepumpe im Modell kommt selbst bei −10 °C und 35 °C Vorlauf mit weniger als einem Drittel davon aus.`,
    zh: `热量只会自发地从热处流向冷处，这是[[zweiter_hauptsatz]]告诉我们的。要让它反方向走，就必须做功。可以和水比较：下坡时水自己流，上坡就需要水泵——而且提得越高，每一升水要花的功越多。

窍门在制冷剂上。液体在什么温度沸腾，取决于压强。

<ul><li>**低压（室外）：** 制冷剂在很低的温度就沸腾。在蒸发器里它比室外空气还冷，所以热量从空气流进来。[[verdampfen]]时它吸收很多能量。</li><li>**压缩机：** 它压缩蒸气。压强和温度都升高。</li><li>**高压（室内）：** 这时蒸气比供暖水热。它放出热量，同时[[kondensieren]]。</li><li>**节流阀：** 压强重新降低，制冷剂变冷，循环重新开始。</li></ul>

这样，在两端热量都是“正常地”从热处流向冷处。只是在两端之间，压缩机帮了一把。

为什么温差小就省电？如果室外空气和供暖水的温度接近，压缩机只需把压强提高得少一些。每一千焦热量需要的功就少一些。

实际设备达不到理想值：有摩擦和其他损失，而且制冷剂在室外必须比空气冷、在室内必须比供暖水热。实验室把这些概括为效率系数 0.5——这是模型假设，不是自然定律。

尽管如此，这样做仍然很划算：电加热棒要提供 6 kW 供暖功率，就需要 6 kW 的电。模型中的热泵即使在室外 −10 °C、供水 35 °C 时，用电也不到它的三分之一。`,
    en: `By itself heat flows only from warm to cold. That is what the [[zweiter_hauptsatz|second law]] says. To move it the other way, work must be done. Compare it with water: downhill it flows by itself, uphill you need a pump – and the higher you go, the more work each litre costs.

The trick is in the refrigerant. The temperature at which a liquid boils depends on the pressure.

<ul><li>**Low pressure (outside):** the refrigerant boils even at a very low temperature. In the evaporator it is colder still than the outside air, so heat flows from the air into it. On [[verdampfen|evaporating]] it takes in a lot of energy.</li><li>**Compressor:** it squeezes the vapour. Pressure and temperature rise.</li><li>**High pressure (in the house):** the vapour is now warmer than the heating water. It gives off heat and [[kondensieren|condenses]] as it does so.</li><li>**Expansion valve:** the pressure drops again, the refrigerant turns cold, and the cycle starts over.</li></ul>

So at both ends heat flows "quite normally" from warm to cold. Only between the two ends does the compressor lend a hand.

Why does a small temperature difference save electricity? If the outside air and the heating water are close together, the compressor has to raise the pressure less. Less work is then enough for each kilojoule of heat.

Real devices stay below the ideal value: there is friction and other losses, and the refrigerant must be colder than the air outside and warmer than the heating water inside. The lab sums this up as an efficiency factor of 0.5 – a model assumption, not a law of nature.

It is still well worth it: an electric heating rod would need 6 kW of electricity for 6 kW of heating. Even at −10 °C outside and 35 °C flow, the heat pump in the model manages with less than a third of that.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen genügen: die Energiebilanz und die Definition der [[leistungszahl]]. Dazu kommt der ideale Grenzwert aus dem Carnot-Prozess.',
      zh: '两个关系就够了：能量平衡和[[leistungszahl]]的定义。再加上由卡诺循环得到的理想极限值。',
      en: 'Two equations are enough: the energy balance and the definition of the [[leistungszahl]]. To these is added the ideal limit from the Carnot cycle.'
    },
    eq: {
      de: 'Q_warm = Q_kalt + W_el     ε = Q_warm / W_el     ε_ideal = T_warm / (T_warm − T_kalt)',
      zh: 'Q_热 = Q_冷 + W_el     ε = Q_热 / W_el     ε_理想 = T_热 / (T_热 − T_冷)',
      en: 'Q_warm = Q_cold + W_el     ε = Q_warm / W_el     ε_ideal = T_warm / (T_warm − T_cold)'
    },
    read: {
      de: 'Heizwärme gleich Umgebungswärme plus elektrische Arbeit. Die Leistungszahl ist Heizwärme durch elektrische Arbeit; ideal ist sie T warm durch den Temperaturunterschied.',
      zh: '供暖热量等于环境热量加电功。能效比是供暖热量除以电功；理想值等于热端温度除以温差。',
      en: 'Heating heat equals heat from the surroundings plus electrical work. The coefficient of performance is heating heat over electrical work; ideally it is T warm over the temperature difference.'
    },
    symbols: [
      [{ de: 'Q_warm', zh: 'Q_热', en: 'Q_warm' }, { de:'an das Haus abgegebene Wärme in J oder kWh', zh: '传给房屋的热量，单位 J 或 kWh', en: 'heat given to the house, in J or kWh' }],
      [{ de: 'Q_kalt', zh: 'Q_冷', en: 'Q_cold' }, { de:'aus der Außenluft aufgenommene Wärme', zh: '从室外空气吸收的热量', en: 'heat taken from the outside air' }],
      ['W_el', { de: 'elektrische Arbeit für den Verdichter', zh: '压缩机消耗的电功', en: 'electrical work for the compressor' }],
      ['ε', { de: 'Leistungszahl, ohne Einheit', zh: '能效比，没有单位', en: 'coefficient of performance, no unit' }],
      [{ de: 'T_warm, T_kalt', zh: 'T_热, T_冷', en: 'T_warm, T_cold' }, { de:'Vorlauf- und Außentemperatur in Kelvin (K)', zh: '供水温度和室外温度，单位开尔文（K）', en: 'flow and outside temperature in kelvin (K)' }]
    ],
    example: {
      de: `Außen −10 °C, Vorlauf 35 °C. In Kelvin: T_kalt = 263,15 K, T_warm = 308,15 K, Unterschied 45 K.

Ideal: ε = 308,15 K / 45 K ≈ 6,85. Mit Gütegrad 0,5: ε ≈ **3,42**.

Für 6 kW Heizleistung braucht man dann P_el = 6 kW / 3,42 ≈ **1,75 kW**. Aus der Luft kommen 6 kW − 1,75 kW = **4,25 kW**.`,
      zh: `室外 −10 °C，供水 35 °C。换成开尔文：T_冷 = 263.15 K，T_热 = 308.15 K，温差 45 K。

理想值：ε = 308.15 K / 45 K ≈ 6.85。乘效率系数 0.5：ε ≈ **3.42**。

供暖功率 6 kW 时需要电功率 P_el = 6 kW / 3.42 ≈ **1.75 kW**。来自空气的是 6 kW − 1.75 kW = **4.25 kW**。`,
      en: `Outside −10 °C, flow 35 °C. In kelvin: T_cold = 263.15 K, T_warm = 308.15 K, difference 45 K.

Ideal: ε = 308.15 K / 45 K ≈ 6.85. With efficiency factor 0.5: ε ≈ **3.42**.

For 6 kW of heating you then need P_el = 6 kW / 3.42 ≈ **1.75 kW**. From the air come 6 kW − 1.75 kW = **4.25 kW**.`
    },
    deeper: {
      de: 'Woher kommt ε_ideal? Beim rückwärts laufenden Carnot-Prozess gilt Q_warm / T_warm = Q_kalt / T_kalt. Also ist W = Q_warm − Q_kalt = Q_warm · (1 − T_kalt / T_warm). Teilt man Q_warm durch W, folgt ε = 1 / (1 − T_kalt / T_warm) = T_warm / (T_warm − T_kalt). Das ist der Kehrwert des Carnot-Wirkungsgrads einer Wärmekraftmaschine zwischen denselben Temperaturen.',
      zh: 'ε 的理想值从何而来？对反向运行的卡诺循环有 Q_热 / T_热 = Q_冷 / T_冷。因此 W = Q_热 − Q_冷 = Q_热 · (1 − T_冷 / T_热)。用 Q_热 除以 W，得到 ε = 1 / (1 − T_冷 / T_热) = T_热 / (T_热 − T_冷)。它正是在同样两个温度之间工作的热机的卡诺效率的倒数。',
      en: 'Where does the ideal ε come from? For the Carnot cycle run backwards, Q_warm / T_warm = Q_cold / T_cold. So W = Q_warm − Q_cold = Q_warm · (1 − T_cold / T_warm). Dividing Q_warm by W gives ε = 1 / (1 − T_cold / T_warm) = T_warm / (T_warm − T_cold). This is the reciprocal of the Carnot efficiency of a heat engine between the same temperatures.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Leistungszahl über 1 bedeutet, dass Energie aus dem Nichts entsteht.“', zh: '“能效比大于 1 说明能量凭空产生了。”', en: '"A coefficient of performance above 1 means energy appears from nothing."' },
      fix: {
        de: 'ε ist kein Wirkungsgrad: Es vergleicht die Heizwärme nur mit dem Strom, für den man bezahlt, nicht mit der gesamten zugeführten Energie. Die zusätzliche Wärme wird der Umgebung entzogen. Zählt man sie mit, geht die Bilanz auf, bei −10 °C und 35 °C: 4,25 kW + 1,75 kW = 6 kW.',
        zh: 'ε 不是效率：它只把供暖热量和要付钱的电相比，而不是和输入的全部能量相比。多出来的热量是从环境中取走的。把它算进去，账目就平衡了，例如 −10 °C、35 °C 时：4.25 kW + 1.75 kW = 6 kW。',
        en: 'ε is not an efficiency: it compares the heating heat only with the electricity you pay for, not with all the energy put in. The extra heat is taken from the surroundings. Count it, and the balance comes out, at −10 °C and 35 °C: 4.25 kW + 1.75 kW = 6 kW.'
      }
    },
    {
      claim: { de: '„Luft von −10 °C ist kalt, darin steckt keine Wärme.“', zh: '“−10 °C 的空气是冷的，里面没有热量。”', en: '"Air at −10 °C is cold; there is no heat in it."' },
      fix: {
        de: 'Auch bei 263 K bewegen sich die Teilchen heftig, die Luft hat also viel innere Energie. Ein Teil davon fließt als Wärme in das Kältemittel, wenn es noch kälter ist als die Luft.',
        zh: '在 263 K 时，粒子仍在剧烈运动，所以空气有很多内能。只要制冷剂比空气更冷，其中一部分就会以热量的形式流进制冷剂。',
        en: 'Even at 263 K the particles move vigorously, so the air has plenty of internal energy. Part of it flows into the refrigerant as heat if the refrigerant is colder still than the air.'
      }
    },
    {
      claim: { de: '„In die Formel setze ich die Temperaturen in °C ein.“', zh: '“公式里直接代入摄氏温度就行。”', en: '"I can put the temperatures into the formula in °C."' },
      fix: {
        de: 'Im Zähler muss die [[absolute_temperatur]] stehen. Mit Celsius käme bei −10 °C und 35 °C als ideales ε heraus: 35 / 45 ≈ 0,78 – schlechter als ein Heizstab, also offensichtlich falsch.',
        zh: '分子上必须是[[absolute_temperatur]]。若用摄氏度，在 −10 °C 和 35 °C 时算出的理想 ε 是 35 / 45 ≈ 0.78——比电加热棒还差，显然是错的。',
        en: 'The numerator needs the [[absolute_temperatur]]. With Celsius, −10 °C and 35 °C would give an ideal ε of 35 / 45 ≈ 0.78 – worse than a heating rod, so obviously wrong.'
      }
    },
    {
      claim: { de: '„Mit offener Kühlschranktür kann man die Küche dauerhaft kühlen.“', zh: '“打开冰箱门，就能让厨房一直凉下去。”', en: '"With the fridge door open you can keep the kitchen cool."' },
      fix: {
        de: 'Vorne wird Wärme aufgenommen, aber hinten kommt mehr wieder heraus: Q_kalt plus die elektrische Arbeit. Insgesamt wird die Küche wärmer.',
        zh: '前面吸走热量，背面放出的却更多：Q_冷 再加上电功。总的来说厨房会变热。',
        en: 'Heat is taken in at the front, but more comes out at the back: Q_cold plus the electrical work. Overall the kitchen gets warmer.'
      }
    }
  ],
  life: {
    de: `**Heizen:** Bei vielen Luft-Wärmepumpen steht neben dem Haus ein Kasten mit Ventilator. Erdwärmepumpen holen die Wärme aus dem Boden. In einigen Metern Tiefe ist er an Frosttagen viel wärmer als die Luft; der Temperaturunterschied zum Heizwasser ist dann kleiner.

**Haushalt:** Übliche Kühl- und Gefrierschränke mit Kompressor sind Wärmepumpen, bei denen die kalte Seite der Nutzen ist. Auch Klimaanlagen und Wärmepumpentrockner arbeiten so.

**Ausblick:** Kältemittel werden in diesem Kreislauf immer wieder flüssig und gasförmig. Wann sich ein Gas überhaupt verflüssigen lässt, untersuchst du im nächsten Experiment, **Reale Gase und der kritische Punkt**.`,
    zh: `**供暖：** 很多空气源热泵在房子旁放着一个带风扇的箱子。地源热泵从土壤里取热。在几米深处，严寒天气里的土壤比空气暖和得多，这时它与供暖水的温差就更小。

**家用电器：** 常见的压缩机式冰箱和冷冻柜也是热泵，只是我们要用的是冷的那一端。空调和热泵式干衣机也是这样工作的。

**下一步：** 在这个循环里，制冷剂不断变成液体和气体。气体究竟在什么条件下才能液化，你将在下一个实验**真实气体与临界点**中研究。`,
    en: `**Heating:** many air-source heat pumps have a box with a fan standing beside the house. Ground-source heat pumps take the heat from the soil. A few metres down it is much warmer than the air on frosty days; the temperature difference to the heating water is then smaller.

**Household:** the usual compressor fridges and freezers are heat pumps in which the cold side is what we want. Air conditioners and heat-pump tumble dryers work this way too.

**Looking ahead:** in this cycle the refrigerant keeps turning into liquid and gas. When a gas can be liquefied at all is what you study in the next experiment, **Real gases and the critical point**.`
  },
  quiz: [
    {
      q: { de: 'Eine Wärmepumpe nimmt 6 kW Wärme aus der Luft auf und 2 kW elektrische Leistung. Alles kommt als Wärme im Haus an. Wie groß ist die Leistungszahl?', zh: '一台热泵从空气吸收 6 kW 热量，消耗 2 kW 电功率，全部以热量形式进入房屋。能效比是多少？', en: 'A heat pump takes 6 kW of heat from the air and 2 kW of electrical power. All of it arrives in the house as heat. What is the coefficient of performance?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '3', zh: '3', en: '3' },
        { de: '8', zh: '8', en: '8' }
      ],
      answer: 0,
      explain: { de: 'Ans Haus gehen 6 kW + 2 kW = 8 kW. ε = 8 kW / 2 kW = 4. Die 3 wäre nur Luftwärme durch Strom.', zh: '传给房屋的是 6 kW + 2 kW = 8 kW。ε = 8 kW / 2 kW = 4。3 只是空气热量除以电功率。', en: 'The house receives 6 kW + 2 kW = 8 kW. ε = 8 kW / 2 kW = 4. The value 3 is only air heat divided by electricity.' }
    },
    {
      q: { de: 'Drei Betriebsfälle derselben Wärmepumpe, der Gütegrad ist immer gleich. In welchem ist die Leistungszahl am größten?', zh: '同一台热泵的三种运行情况，效率系数都相同。哪一种能效比最大？', en: 'Three operating cases of the same heat pump, the efficiency factor always the same. In which is the coefficient of performance largest?' },
      options: [
        { de: 'außen 5 °C, Vorlauf 35 °C', zh: '室外 5 °C，供水 35 °C', en: 'outside 5 °C, flow 35 °C' },
        { de: 'außen −10 °C, Vorlauf 35 °C', zh: '室外 −10 °C，供水 35 °C', en: 'outside −10 °C, flow 35 °C' },
        { de: 'außen −10 °C, Vorlauf 55 °C', zh: '室外 −10 °C，供水 55 °C', en: 'outside −10 °C, flow 55 °C' }
      ],
      answer: 0,
      explain: { de: 'Hier ist der Temperaturunterschied mit 30 K am kleinsten (sonst 45 K und 65 K).', zh: '这种情况温差最小，只有 30 K（另外两种是 45 K 和 65 K）。', en: 'Here the temperature difference is smallest, 30 K (otherwise 45 K and 65 K).' }
    },
    {
      q: { de: 'In einem geschlossenen, gut wärmeisolierten Raum läuft ein Kühlschrank mit offener Tür. Was passiert mit der mittleren Raumtemperatur?', zh: '在一个密闭且隔热良好的房间里，一台冰箱开着门运行。房间的平均温度会怎样？', en: 'In a closed, well-insulated room a fridge runs with its door open. What happens to the average room temperature?' },
      options: [
        { de: 'Sie steigt.', zh: '升高。', en: 'It rises.' },
        { de: 'Sie sinkt.', zh: '降低。', en: 'It falls.' },
        { de: 'Sie bleibt genau gleich.', zh: '完全不变。', en: 'It stays exactly the same.' }
      ],
      answer: 0,
      explain: { de: 'Ständig fließt elektrische Energie in den Raum und kann nicht hinaus. Die aufgenommene Wärme wird nur innerhalb des Raums umgesetzt.', zh: '电能不断输入房间，却出不去。被吸收的热量只是在房间内部搬来搬去。', en: 'Electrical energy keeps flowing into the room and cannot get out. The heat taken in is only moved around inside the room.' }
    }
  ],
  ledger: [
    { v: 3.42, calc: () => 0.5 * 308.15 / 45, note: 'real COP −10/35' },
    { v: 4.40, calc: () => 0.5 * 308.15 / 35, note: 'real COP 0/35' },
    { v: 6.85, calc: () => 308.15 / 45, note: 'ideal COP −10/35' },
    { v: 5.05, calc: () => 328.15 / 65, note: 'ideal COP −10/55' },
    { v: 2.52, calc: () => 0.5 * 328.15 / 65, note: 'real COP −10/55' },
    { v: 10.27, calc: () => 308.15 / 30, note: 'ideal COP 5/35' },
    { v: 5.14, calc: () => 0.5 * 308.15 / 30, note: 'real COP 5/35' },
    { v: 1.75, calc: () => 6 / (0.5 * 308.15 / 45), note: 'Pel −10/35' },
    { v: 4.25, calc: () => 6 - 6 / (0.5 * 308.15 / 45), note: 'Qc −10/35' },
    { v: 2.38, calc: () => 6 / (0.5 * 328.15 / 65), note: 'Pel −10/55' },
    { v: 3.62, calc: () => 6 - 6 / (0.5 * 328.15 / 65), note: 'Qc −10/55' },
    { v: 1.17, calc: () => 6 / (0.5 * 308.15 / 30), note: 'Pel 5/35' },
    { v: 4.83, calc: () => 6 - 6 / (0.5 * 308.15 / 30), note: 'Qc 5/35' },
    { v: 36, calc: () => 100 * ((6 / (0.5 * 328.15 / 65)) / (6 / (0.5 * 308.15 / 45)) - 1), approx: true, note: 'percent more electricity' },
    { v: 263.15, calc: () => -10 + 273.15, note: 'T cold' },
    { v: 308.15, calc: () => 35 + 273.15, note: 'T warm' },
    { v: 45, calc: () => 35 - (-10), note: 'difference' },
    { v: 0.78, calc: () => 35 / 45, note: 'wrong Celsius result' },
    { v: 30, calc: () => 35 - 5, note: 'quiz difference' },
    { v: 65, calc: () => 55 - (-10), note: 'quiz difference' },
    { v: 8, calc: () => 6 + 2, note: 'quiz heat to house' },
    { v: 263, calc: () => -10 + 273.15, approx: true, note: 'T of air at −10 °C, rounded' }
  ]
});
