/* W-C01 · Wissen: Wärme und spezifische Wärmekapazität / 热量与比热容 / Heat and specific heat capacity */
Lab.deep({
  id: 'W-C01',
  lead: {
    de: 'Wie viel [[waerme]] ein Körper aufnehmen muss, um wärmer zu werden, hängt von drei Dingen ab: von seiner Masse, von der gewünschten Temperaturerhöhung und vom Stoff. Der Stoff steckt in der [[waermekapazitaet|spezifischen Wärmekapazität]] c. Alles zusammen steht in **Q = c · m · ΔT**.',
    zh: '一个物体要变热需要吸收多少[[waerme]]，取决于三件事：质量、想要升高的温度，以及物质的种类。物质的种类体现在[[waermekapazitaet]] c 中。三者合在一起就是 **Q = c · m · ΔT**。',
    en: 'How much [[waerme]] a body must take in to get warmer depends on three things: its mass, the temperature rise you want, and the substance. The substance is contained in the [[waermekapazitaet]] c. All together this is **Q = c · m · ΔT**.'
  },
  seen: {
    de: `Ein [[tauchsieder]] mit 200 W gab dem Wasser Energie, ein Energiemessgerät zählte sie in kJ mit. Weil der Becher gut isoliert war und gerührt wurde, haben wir angenommen: Die ganze Energie E landet im Wasser, also Q = E. Das Thermometer zeigte die [[temperatur]], daraus ergibt sich ΔT.

Bei 200 g Wasser lief der Tauchsieder etwa 84 s, bis die Temperatur um 20 K gestiegen war. Das T–t-Diagramm war eine Gerade: Der Heizer liefert in jeder Sekunde gleich viel Energie, und das Wasser wird in jeder Sekunde gleich viel wärmer. Also gilt **Q ~ ΔT**.

Danach hast du die Masse halbiert und den Stoff gewechselt. So könnte deine Tabelle aussehen (jeweils um 20 K erwärmt):

<table><tr><th>Inhalt</th><th>m</th><th>E</th><th>ΔT</th><th>c = E / (m · ΔT)</th></tr><tr><td>Wasser</td><td>200 g</td><td>16,8 kJ</td><td>20,0 K</td><td>4,20 kJ/(kg·K)</td></tr><tr><td>Wasser</td><td>100 g</td><td>8,40 kJ</td><td>20,0 K</td><td>4,20 kJ/(kg·K)</td></tr><tr><td>Speiseöl</td><td>200 g</td><td>8,00 kJ</td><td>20,0 K</td><td>2,00 kJ/(kg·K)</td></tr></table>

Warum steht dort 4,20 und nicht der Tabellenwert 4,19? Das Labor rechnet intern mit 4,19. Nach 84 s hat das Wasser 16,8 kJ aufgenommen und ist um etwa 20,05 K wärmer, doch die Anzeige rundet auf 20,0 K. Mit diesem gerundeten ΔT ergibt 16,8 kJ / (0,2 kg · 20,0 K) genau 4,20. Das ist nur Rundung (unter 0,3 %), kein Widerspruch.

Halbe Masse Wasser braucht halbe Energie: **Q ~ m**. Und das Öl braucht für dieselbe Erwärmung weniger als die Hälfte der Energie wie das Wasser. Heizt man dagegen beide gleich lange, also mit gleicher Energie, wird das Öl heißer als das Wasser.`,
    zh: `一个 200 W 的[[tauchsieder]]向水传递能量，电能表以 kJ 为单位计数。杯子隔热良好并且一直在搅拌，所以我们假设：全部能量 E 都进入了水中，即 Q = E。温度计显示[[temperatur]]，由此得到 ΔT。

对于 200 g 水，电热器工作了大约 84 s，温度才升高 20 K。T–t 图像是一条直线：电热器每秒提供的能量一样多，水每秒升高的温度也一样多。所以 **Q ∝ ΔT**。

接着你把质量减半，又换了物质。你的表格大概是这样的（每次都升高 20 K）：

<table><tr><th>杯中物质</th><th>m</th><th>E</th><th>ΔT</th><th>c = E / (m · ΔT)</th></tr><tr><td>水</td><td>200 g</td><td>16.8 kJ</td><td>20.0 K</td><td>4.20 kJ/(kg·K)</td></tr><tr><td>水</td><td>100 g</td><td>8.40 kJ</td><td>20.0 K</td><td>4.20 kJ/(kg·K)</td></tr><tr><td>食用油</td><td>200 g</td><td>8.00 kJ</td><td>20.0 K</td><td>2.00 kJ/(kg·K)</td></tr></table>

为什么这里是 4.20，而不是表中的 4.19？实验室内部用的是 4.19。84 s 后水吸收了 16.8 kJ，实际升温约 20.05 K，但显示值四舍五入成了 20.0 K。用这个取整后的 ΔT 计算，16.8 kJ / (0.2 kg · 20.0 K) 恰好得 4.20。这只是取整造成的（偏差不到 0.3 %），并不矛盾。

水的质量减半，所需能量也减半：**Q ∝ m**。而油升高同样的温度，所需能量不到水的一半。反过来，如果两者加热同样长的时间，也就是能量相同，油会比水热得多。`,
    en: `A 200 W [[tauchsieder]] gave the water energy, and an energy meter counted it in kJ. Because the beaker was well insulated and stirred, we assumed all the energy E ends up in the water, so Q = E. The thermometer showed the [[temperatur]], which gives ΔT.

For 200 g of water the heater ran for about 84 s until the temperature had risen by 20 K. The T–t graph was a straight line: the heater delivers the same energy every second, and the water gets warmer by the same amount every second. So **Q ~ ΔT**.

Then you halved the mass and changed the substance. Your table could look like this (each heated by 20 K):

<table><tr><th>Contents</th><th>m</th><th>E</th><th>ΔT</th><th>c = E / (m · ΔT)</th></tr><tr><td>water</td><td>200 g</td><td>16.8 kJ</td><td>20.0 K</td><td>4.20 kJ/(kg·K)</td></tr><tr><td>water</td><td>100 g</td><td>8.40 kJ</td><td>20.0 K</td><td>4.20 kJ/(kg·K)</td></tr><tr><td>cooking oil</td><td>200 g</td><td>8.00 kJ</td><td>20.0 K</td><td>2.00 kJ/(kg·K)</td></tr></table>

Why does it say 4.20 and not the table value 4.19? The lab calculates internally with 4.19. After 84 s the water has taken in 16.8 kJ and is about 20.05 K warmer, but the display rounds this to 20.0 K. With this rounded ΔT, 16.8 kJ / (0.2 kg · 20.0 K) gives exactly 4.20. It is only rounding (a difference of under 0.3 %), not a contradiction.

Half the mass of water needs half the energy: **Q ~ m**. And the oil needs less than half the energy of the water for the same temperature rise. If you heat both for the same time instead, i.e. with the same energy, the oil gets hotter than the water.`
  },
  why: {
    de: `Wärme ist Energie, die wegen eines Temperaturunterschieds übergeht (Einheit J). Die Temperatur dagegen sagt nur, wie warm ein Körper ist (Einheit °C oder K). Im Teilchenmodell kommt sie als Bewegungsenergie der Teilchen an: Je wärmer ein Stoff, desto heftiger bewegen sich seine Teilchen.

Dass **Q ~ m** gilt, ist leicht einzusehen: Doppelt so viel Wasser bedeutet doppelt so viele Teilchen, und jedes muss dieselbe zusätzliche Bewegungsenergie bekommen. Auch **Q ~ ΔT** leuchtet ein: Für die zweiten 10 K braucht man genauso viel Energie wie für die ersten 10 K.

Warum aber hat der Stoff so einen großen Einfluss? Die Energie verteilt sich nicht nur auf die Bewegung der Teilchen, sondern auch auf Eigenschaften der Teilchen selbst (zum Beispiel Schwingungen und Drehungen der Moleküle) und auf die Kräfte zwischen ihnen. Nur der Teil, der die Teilchenbewegung erhöht, zeigt sich als höhere Temperatur. Bei Wasser geht von der zugeführten Energie ein großer Teil „woandershin“; darum muss man viel zuführen, bis das Thermometer steigt. Das Öl braucht dafür weniger.

Man kann sich das wie zwei Eimer vorstellen, die man mit demselben Wasserstrahl füllt: Ein breiter Eimer (großes c) füllt sich langsam, ein schmaler (kleines c) schnell. Die Füllhöhe entspricht der Temperaturänderung.

Die [[waermekapazitaet]] c sagt also: Wie viel Wärme braucht **1 kg** dieses Stoffs für **1 K**? Bei Wasser sind es 4,19 kJ, bei Öl nur etwa 2,0 kJ.`,
    zh: `热量是由于温度差而传递的能量（单位 J）。温度则只说明物体有多热（单位 °C 或 K）。用粒子模型来说，它以粒子运动能量的形式到达：物质越热，粒子运动得越剧烈。

**Q ∝ m** 很容易理解：水多一倍，粒子就多一倍，每个粒子都要得到同样多的额外运动能量。**Q ∝ ΔT** 也不难懂：升高第二个 10 K 所需的能量，和升高第一个 10 K 一样多。

那么为什么物质的种类影响这么大？因为能量并不只是用来增加粒子的运动，还会分配到粒子本身的特性上（例如分子的振动和转动），以及粒子之间的作用力上。只有使粒子运动增强的那一部分，才表现为温度升高。对水来说，输入的能量有很大一部分“流到别处去了”，所以要输入很多能量，温度计才会上升。油需要的就少一些。

你可以把它想成用同一股水流注满两个桶：宽桶（c 大）注得慢，窄桶（c 小）注得快。水位的高度就相当于温度的变化。

所以[[waermekapazitaet]] c 说的是：**1 kg** 这种物质升高 **1 K** 需要多少热量？水是 4.19 kJ，油只有大约 2.0 kJ。`,
    en: `Heat is energy that passes because of a temperature difference (unit J). Temperature, by contrast, only tells how warm a body is (unit °C or K). In the particle model it arrives as kinetic energy of the particles: the warmer a substance, the more violently its particles move.

**Q ~ m** is easy to see: twice as much water means twice as many particles, and each must receive the same extra kinetic energy. **Q ~ ΔT** also makes sense: the second 10 K need just as much energy as the first 10 K.

But why does the substance matter so much? The energy is not spent only on the motion of the particles, but also on properties of the particles themselves (for example vibrations and rotations of the molecules) and on the forces between them. Only the part that increases the particle motion shows up as a higher temperature. In water a large part of the supplied energy goes "elsewhere", so you must supply a lot before the thermometer rises. The oil needs less for the same.

Think of two buckets filled by the same stream of water: a wide bucket (large c) fills slowly, a narrow one (small c) fills fast. The water level corresponds to the temperature change.

So the [[waermekapazitaet]] c says: how much heat does **1 kg** of this substance need for **1 K**? For water it is 4.19 kJ, for oil only about 2.0 kJ.`
  },
  formula: {
    intro: {
      de: 'Aus den drei Proportionalitäten Q ~ m, Q ~ ΔT und „abhängig vom Stoff“ wird eine Gleichung, wenn man den Stoffwert c als Faktor einsetzt.',
      zh: '把三个关系 Q ∝ m、Q ∝ ΔT 以及“与物质有关”合起来，再加上物质常量 c 作为系数，就得到一个等式。',
      en: 'The three relations Q ~ m, Q ~ ΔT and "depends on the substance" become one equation when you put in the material value c as a factor.'
    },
    eq: 'Q = c · m · ΔT',
    read: {
      de: 'Wärme gleich spezifische Wärmekapazität mal Masse mal Temperaturänderung. Umgestellt: c = Q / (m · ΔT) und ΔT = Q / (c · m).',
      zh: '热量等于比热容乘质量乘温度变化。变形后：c = Q / (m · ΔT)，ΔT = Q / (c · m)。',
      en: 'heat equals specific heat capacity times mass times temperature change. Rearranged: c = Q / (m · ΔT) and ΔT = Q / (c · m).'
    },
    symbols: [
      ['Q', { de: 'zugeführte Wärme in Joule (J) oder Kilojoule (kJ)', zh: '吸收的热量，单位焦耳（J）或千焦（kJ）', en: 'heat supplied in joules (J) or kilojoules (kJ)' }],
      ['c', { de: 'spezifische Wärmekapazität in kJ / (kg · K): Wärme für 1 kg und 1 K', zh: '比热容，单位 kJ / (kg · K)：1 kg 升高 1 K 所需的热量', en: 'specific heat capacity in kJ / (kg · K): heat for 1 kg and 1 K' }],
      ['m', { de: 'Masse in Kilogramm (kg) – 200 g sind 0,2 kg', zh: '质量，单位千克（kg）——200 g 就是 0.2 kg', en: 'mass in kilograms (kg) – 200 g is 0.2 kg' }],
      ['ΔT', { de: 'Temperaturänderung in Kelvin (K): Endtemperatur minus Anfangstemperatur', zh: '温度变化，单位开尔文（K）：末温减初温', en: 'temperature change in kelvin (K): final minus initial temperature' }]
    ],
    example: {
      de: `Die Rechnungen gelten ohne Wärmeverlust, wie im Versuch.

**Wasser, 200 g, +20 K:** Q = 4,19 kJ/(kg·K) · 0,2 kg · 20 K = **16,76 kJ**. Das Energiemessgerät zählt in Schritten von 0,5 s · 200 W = 100 J und zeigte deshalb 16,8 kJ.

**Speiseöl, 200 g, +20 K:** Q = 2,0 kJ/(kg·K) · 0,2 kg · 20 K = **8,0 kJ**.

**Beide mit 16,8 kJ geheizt:** Für das Öl gilt ΔT = Q / (c · m) = 16,8 kJ / (2,0 kJ/(kg·K) · 0,2 kg) = **42 K**, es steigt also von 20 °C auf 62 °C. Das Wasser steigt nur um 20 K, also auf 40 °C.

Immer zuerst Gramm in Kilogramm umrechnen, sonst stimmt die Einheit von c nicht.`,
      zh: `这些计算和实验一样，都不计热损失。

**水，200 g，升高 20 K：** Q = 4.19 kJ/(kg·K) × 0.2 kg × 20 K = **16.76 kJ**。电能表按 0.5 s · 200 W = 100 J 的步长计数，所以显示 16.8 kJ。

**食用油，200 g，升高 20 K：** Q = 2.0 kJ/(kg·K) × 0.2 kg × 20 K = **8.0 kJ**。

**两者都用 16.8 kJ 加热：** 对油有 ΔT = Q / (c · m) = 16.8 kJ / (2.0 kJ/(kg·K) × 0.2 kg) = **42 K**，也就是从 20 °C 升到 62 °C。而水只升高 20 K，即升到 40 °C。

一定要先把克换成千克，否则 c 的单位对不上。`,
      en: `These calculations assume no heat loss, as in the experiment.

**Water, 200 g, +20 K:** Q = 4.19 kJ/(kg·K) · 0.2 kg · 20 K = **16.76 kJ**. The energy meter counts in steps of 0.5 s · 200 W = 100 J, so it showed 16.8 kJ.

**Cooking oil, 200 g, +20 K:** Q = 2.0 kJ/(kg·K) · 0.2 kg · 20 K = **8.0 kJ**.

**Both heated with 16.8 kJ:** for the oil ΔT = Q / (c · m) = 16.8 kJ / (2.0 kJ/(kg·K) · 0.2 kg) = **42 K**, so it rises from 20 °C to 62 °C. The water rises only 20 K, to 40 °C.

Always convert grams to kilograms first, otherwise the unit of c does not fit.`
    },
    deeper: {
      de: 'Wie lange dauert das Heizen? Der Tauchsieder gibt P = 200 W ab, also 200 J pro Sekunde. Dann ist t = Q / P = 16 760 J / 200 W = 83,8 s – die etwa 84 s aus dem Versuch. Für das Öl: t = 8000 J / 200 W = 40 s.',
      zh: '加热要多久？电热器的功率 P = 200 W，即每秒 200 J。所以 t = Q / P = 16 760 J / 200 W = 83.8 s——就是实验中的大约 84 s。对油：t = 8000 J / 200 W = 40 s。',
      en: 'How long does heating take? The heater gives P = 200 W, i.e. 200 J per second. So t = Q / P = 16,760 J / 200 W = 83.8 s – the roughly 84 s of the experiment. For the oil: t = 8000 J / 200 W = 40 s.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wärme steckt als Vorrat im Körper: Ein heißer Stein hat viel Wärme.“', zh: '“热量是储存在物体里的：烫的石头含有很多热量。”', en: '"Heat is a stock inside a body: a hot stone contains a lot of heat."' },
      fix: {
        de: 'Wärme Q ist Energie, die übertragen wird, solange ein Temperaturunterschied besteht. Der Körper selbst hat Temperatur und Energie, aber „Wärme“ bezeichnet nur den Übergang. In der Rechnung steht Q für die Menge, die zugeführt wurde.',
        zh: '热量 Q 是在存在温度差时被传递的能量。物体本身有温度和能量，而“热量”只指传递的那部分。公式里的 Q 表示被传入的量。',
        en: 'Heat Q is energy that is transferred while a temperature difference exists. The body itself has temperature and energy, but "heat" only names the transfer. In the formula Q is the amount that was supplied.'
      }
    },
    {
      claim: { de: '„Wasser hat ein großes c, also erwärmt es sich schnell.“', zh: '“水的 c 大，所以升温快。”', en: '"Water has a large c, so it heats up quickly."' },
      fix: {
        de: 'Es ist umgekehrt: Bei gleicher Energie und Masse ist ΔT = Q / (c · m) umso kleiner, je größer c ist. Wasser erwärmt sich langsam und kühlt langsam ab. Im Versuch brauchte 200 g Wasser etwa 84 s für 20 K, 200 g Öl nur etwa 40 s.',
        zh: '恰好相反：能量和质量相同时，c 越大，ΔT = Q / (c · m) 就越小。水升温慢，降温也慢。实验中 200 g 水升高 20 K 用了大约 84 s，200 g 油只用了大约 40 s。',
        en: 'It is the other way round: with the same energy and mass, the larger c is, the smaller ΔT = Q / (c · m). Water heats up slowly and cools down slowly. In the experiment 200 g of water needed about 84 s for 20 K, 200 g of oil only about 40 s.'
      }
    },
    {
      claim: { de: '„Doppelt so viel Wasser, gleiche Energie – dann wird es auch doppelt so warm.“', zh: '“水多一倍、能量不变——也会热一倍。”', en: '"Twice as much water, same energy – then it gets twice as warm."' },
      fix: {
        de: 'Bei gleicher Energie wird doppelt so viel Wasser nur halb so stark erwärmt: ΔT ~ 1 / m. Darum braucht man für doppelte Masse doppelt so viel Energie, um dieselben 20 K zu erreichen.',
        zh: '能量相同时，水多一倍，升高的温度只有一半：ΔT ∝ 1 / m。所以质量加倍，就要用加倍的能量才能升高同样的 20 K。',
        en: 'With the same energy, twice as much water is warmed only half as much: ΔT ~ 1 / m. So double the mass needs double the energy to reach the same 20 K.'
      }
    },
    {
      claim: { de: '„Von 20 °C auf 30 °C sind das ΔT = 303 K.“', zh: '“从 20 °C 到 30 °C，ΔT = 303 K。”', en: '"From 20 °C to 30 °C that is ΔT = 303 K."' },
      fix: {
        de: 'In die Formel gehört der Temperaturunterschied, nicht eine Temperatur: 30 °C − 20 °C = 10 K. Ein Unterschied von 1 K ist genauso groß wie ein Unterschied von 1 °C; umrechnen muss man hier nichts.',
        zh: '公式里要代入的是温度差，不是某个温度：30 °C − 20 °C = 10 K。1 K 的温差和 1 °C 的温差一样大，这里不需要换算。',
        en: 'The formula needs the temperature difference, not a temperature: 30 °C − 20 °C = 10 K. A difference of 1 K is exactly as large as a difference of 1 °C; nothing needs converting here.'
      }
    }
  ],
  life: {
    de: `**Wärmflasche und Heizung:** Wasser nimmt je Kilogramm viel Energie auf und gibt sie beim Abkühlen wieder ab. Deshalb wärmt eine Wärmflasche lange, und deshalb transportiert das Wasser im Heizkreislauf viel Wärme zu den Heizkörpern.

**Kühlung:** Wegen seines großen c nimmt Wasser viel Wärme auf, bevor es heiß wird – darum besteht die Kühlflüssigkeit im Auto zum großen Teil aus Wasser (mit Frostschutzmittel gemischt).

**Küste und Meer:** Das Meer erwärmt sich im Sommer langsam und kühlt im Herbst langsam ab, darum bleibt es an der Küste länger mild als im Landesinneren.

Wie man diese Rechnung für die Sonne nutzt, zeigt die nächste Lektion „Der Sonnenkollektor: warmes Wasser vom Dach“.`,
    zh: `**热水袋与暖气：** 每千克水能吸收很多能量，降温时又放出来。所以热水袋能暖很久，暖气管道里的水也能把大量热量输送到暖气片。

**冷却：** 水的 c 很大，吸收很多热量才会变热——所以汽车的冷却液大部分是水（再掺入防冻剂）。

**海岸与海洋：** 海水夏天升温慢，秋天降温也慢，所以沿海地区比内陆暖和得更久。

怎样把这个计算用到太阳能上，下一课“太阳能集热器：屋顶上的热水”会告诉你。`,
    en: `**Hot-water bottle and heating:** per kilogram, water takes in a lot of energy and gives it back when it cools. That is why a hot-water bottle keeps you warm for long, and why the water in a heating circuit carries a lot of heat to the radiators.

**Cooling:** thanks to its large c, water absorbs a lot of heat before it gets hot – that is why a car's coolant is mostly water (mixed with antifreeze).

**Coast and sea:** the sea warms up slowly in summer and cools down slowly in autumn, so the coast stays mild for longer than inland areas.

How to use this calculation for the sun is shown in the next lesson, "The solar collector: hot water from the roof".`
  },
  quiz: [
    {
      q: { de: '500 g Wasser (c = 4,19 kJ/(kg·K)) werden um 10 K erwärmt. Wie viel Wärme braucht man (ohne Verluste)?', zh: '把 500 g 水（c = 4.19 kJ/(kg·K)）加热 10 K。需要多少热量（不计损失）？', en: '500 g of water (c = 4.19 kJ/(kg·K)) are heated by 10 K. How much heat is needed (no losses)?' },
      options: [
        { de: 'etwa 21 kJ', zh: '大约 21 kJ', en: 'about 21 kJ' },
        { de: 'etwa 2,1 kJ', zh: '大约 2.1 kJ', en: 'about 2.1 kJ' },
        { de: 'etwa 42 kJ', zh: '大约 42 kJ', en: 'about 42 kJ' },
        { de: 'etwa 210 kJ', zh: '大约 210 kJ', en: 'about 210 kJ' }
      ],
      answer: 0,
      explain: { de: 'Q = 4,19 kJ/(kg·K) · 0,5 kg · 10 K = 20,95 kJ ≈ 21 kJ. Die Masse muss in kg eingesetzt werden: 500 g = 0,5 kg.', zh: 'Q = 4.19 kJ/(kg·K) × 0.5 kg × 10 K = 20.95 kJ ≈ 21 kJ。质量要用 kg：500 g = 0.5 kg。', en: 'Q = 4.19 kJ/(kg·K) × 0.5 kg × 10 K = 20.95 kJ ≈ 21 kJ. The mass must be put in in kg: 500 g = 0.5 kg.' }
    },
    {
      q: { de: '200 g Wasser und 200 g Speiseöl (c = 2,0 kJ/(kg·K)), beide bei 20 °C, bekommen je 8,0 kJ Wärme (ohne Verluste). Was passiert?', zh: '200 g 水和 200 g 食用油（c = 2.0 kJ/(kg·K)），初温都是 20 °C，各吸收 8.0 kJ 热量（不计损失）。结果如何？', en: '200 g of water and 200 g of cooking oil (c = 2.0 kJ/(kg·K)), both at 20 °C, each receive 8.0 kJ of heat (no losses). What happens?' },
      options: [
        { de: 'Das Öl steigt um 20 K, das Wasser nur um etwa 10 K.', zh: '油升高 20 K，水只升高大约 10 K。', en: 'The oil rises by 20 K, the water by only about 10 K.' },
        { de: 'Beide steigen um 20 K.', zh: '两者都升高 20 K。', en: 'Both rise by 20 K.' },
        { de: 'Das Wasser steigt um 20 K, das Öl nur um etwa 10 K.', zh: '水升高 20 K，油只升高大约 10 K。', en: 'The water rises by 20 K, the oil by only about 10 K.' }
      ],
      answer: 0,
      explain: { de: 'Öl: ΔT = 8,0 kJ / (2,0 kJ/(kg·K) · 0,2 kg) = 20 K. Wasser: ΔT = 8,0 kJ / (4,19 kJ/(kg·K) · 0,2 kg) ≈ 9,5 K. Bei gleichem Q und m wird der Stoff mit kleinerem c wärmer.', zh: '油：ΔT = 8.0 kJ / (2.0 kJ/(kg·K) × 0.2 kg) = 20 K。水：ΔT = 8.0 kJ / (4.19 kJ/(kg·K) × 0.2 kg) ≈ 9.5 K。Q 和 m 相同时，c 较小的物质升温更多。', en: 'Oil: ΔT = 8.0 kJ / (2.0 kJ/(kg·K) · 0.2 kg) = 20 K. Water: ΔT = 8.0 kJ / (4.19 kJ/(kg·K) · 0.2 kg) ≈ 9.5 K. With the same Q and m, the substance with the smaller c gets warmer.' }
    },
    {
      q: { de: 'Ein Körper wird von 20 °C auf 30 °C erwärmt. Welchen Wert setzt man in Q = c · m · ΔT für ΔT ein?', zh: '一个物体从 20 °C 加热到 30 °C。在 Q = c · m · ΔT 中，ΔT 应代入什么数值？', en: 'A body is heated from 20 °C to 30 °C. What value goes in for ΔT in Q = c · m · ΔT?' },
      options: [
        { de: '10 K', zh: '10 K', en: '10 K' },
        { de: '30 K', zh: '30 K', en: '30 K' },
        { de: '293 K', zh: '293 K', en: '293 K' },
        { de: '50 K', zh: '50 K', en: '50 K' }
      ],
      answer: 0,
      explain: { de: 'ΔT ist die Differenz: 30 °C − 20 °C = 10 K. 30 K wäre die Endtemperatur als Zahl, 293 K eine Temperatur auf der Kelvin-Skala, keine Differenz.', zh: 'ΔT 是温度差：30 °C − 20 °C = 10 K。30 K 只是把末温的数字照抄，293 K 是开尔文温标上的一个温度，不是温度差。', en: 'ΔT is the difference: 30 °C − 20 °C = 10 K. 30 K would just copy the final temperature, and 293 K is a temperature on the kelvin scale, not a difference.' }
    }
  ],
  ledger: [
    { v: 84, calc: () => Math.round(0.2 * 4190 * 20 / 200), note: 'heating time for 200 g water, 20 K at 200 W (s, sim step 0.5 s)' },
    { v: 16.8, calc: () => Math.round(84 * 200 / 10) / 100, note: 'meter reading at t = 84 s (kJ)' },
    { v: 20.0, calc: () => Math.round(16800 / (0.2 * 4190) * 10) / 10, note: 'dT shown for 16.8 kJ on 200 g water (true 20.05, shown rounded to 0.1)' },
    { v: 20.05, calc: () => Math.round(16800 / (0.2 * 4190) * 100) / 100, note: 'true dT after 84 s' },
    { v: 4.20, calc: () => Math.round(16.8 / 0.2 / (Math.round(16800 / (0.2 * 4190) * 10) / 10) * 100) / 100, note: 'c shown from rounded dT, 2 decimals' },
    { v: 100, calc: () => 0.5 * 200, note: 'meter step in J (0.5 s at 200 W)' },
    { v: 8.40, calc: () => 8400 / 1000, note: '100 g water at t = 42 s: 8.40 kJ' },
    { v: 8.00, calc: () => 2000 * 0.2 * 20 / 1000, note: 'oil 200 g, 20 K (kJ)' },
    { v: 2.00, calc: () => 8.0 / 0.2 / 20, note: 'c oil shown' },
    { v: 0.01, calc: () => 0.01, note: 'readout resolution kJ' },
    { v: 16.76, calc: () => 4.19 * 0.2 * 20, note: 'Q water exact' },
    { v: 8.0, calc: () => 2.0 * 0.2 * 20, note: 'Q oil' },
    { v: 42, calc: () => 16.8 / (2.0 * 0.2), note: 'oil dT with 16.8 kJ' },
    { v: 62, calc: () => 20 + 42, note: 'oil final temperature' },
    { v: 16760, calc: () => 16.76 * 1000, note: 'Q in J' },
    { v: 83.8, calc: () => 16760 / 200, note: 'time in s' },
    { v: 40, calc: () => 8000 / 200, note: 'oil time in s' },
    { v: 20.95, calc: () => 4.19 * 0.5 * 10, note: 'quiz 1' },
    { v: 21, calc: () => Math.round(4.19 * 0.5 * 10), note: 'quiz 1 rounded' },
    { v: 9.5, calc: () => 8.0 / (4.19 * 0.2), approx: true, note: 'quiz 2 water dT' },
    { v: 10, calc: () => 30 - 20, note: 'quiz 3 dT' }
  ]
});
