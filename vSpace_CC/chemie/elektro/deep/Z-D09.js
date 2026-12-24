/* Z-D09 · Wissen: Aluminium aus der Schmelze / 从熔体中制铝 / Aluminium from the melt */
Lab.deep({
  id: 'Z-D09',
  lead: {
    de: 'Aluminium ist zu [[unedel]], um es mit Kohlenstoff im Hochofen oder aus einer wässrigen Lösung zu gewinnen. Man löst Aluminiumoxid in geschmolzenem [[kryolith|Kryolith]] und zerlegt es mit sehr viel Strom: durch [[schmelzflusselektrolyse|Schmelzflusselektrolyse]].',
    zh: '铝太[[unedel|活泼]]，既不能在高炉中用碳还原，也不能从水溶液中制取。人们把氧化铝溶解在熔融的[[kryolith]]中，再用大量电能把它分解：这就是[[schmelzflusselektrolyse]]。',
    en: 'Aluminium is too [[unedel|base]] to be won with carbon in a blast furnace or from an aqueous solution. Aluminium oxide is dissolved in molten [[kryolith|cryolite]] and split with a great deal of electricity: by [[schmelzflusselektrolyse|molten-salt electrolysis]].'
  },
  seen: {
    de: `Zuerst stand in der Zelle reines Aluminiumoxid Al₂O₃ ohne Kryolith. Es war keine glühende Schmelze zu sehen, und die Anzeige meldete: Reines Oxid schmilzt erst bei 2050 °C, so heiß lässt sich keine Zelle betreiben.

Dann hast du den Schalter **„Aluminiumoxid in Kryolith gelöst“** eingeschaltet. Die Masse in der Wanne glühte orange, und die Anzeige nannte 960 °C. Im Diagramm steht ein niedriger Balken für die Kryolith-Schmelze neben dem hohen Balken für das reine Oxid.

Danach lief die Zelle mit 300 000 A. Mit dem Regler **„Laufzeit der Zelle (h)“** wuchs unten die Schicht aus flüssigem Aluminium, die Kohleanoden wurden kürzer, und an ihnen stiegen Gasblasen auf. Das Modell zeigt diese Werte:

<table><tr><th>Laufzeit</th><th>Aluminium</th><th>Anodenkohle</th><th>Energie</th></tr><tr><td>6 h</td><td>0,57 t</td><td>0,19 t</td><td>8 MWh</td></tr><tr><td>12 h</td><td>1,15 t</td><td>0,38 t</td><td>15 MWh</td></tr><tr><td>24 h</td><td>2,30 t</td><td>0,77 t</td><td>30 MWh</td></tr></table>

Doppelte Laufzeit bedeutet doppelt so viel Aluminium, Kohle und Energie. Nach einem Tag sind es gut 13 kWh pro Kilogramm Aluminium.`,
    zh: `起初槽里是不含冰晶石的纯氧化铝 Al₂O₃。看不到炽热的熔体，读数提示：纯氧化铝要到 2050 °C 才熔化，任何电解槽都无法在这么高的温度下运行。

然后你打开了开关**“氧化铝溶于冰晶石”**。槽中的物料发出橙色的光，读数显示 960 °C。图表中，代表冰晶石熔体的矮柱立在代表纯氧化铝的高柱旁边。

接着电解槽以 300 000 A 运行。拖动滑块**“电解槽运行时间（h）”**，底部的液态铝层变厚，碳阳极变短，阳极处冒出气泡。模型给出这些数值：

<table><tr><th>运行时间</th><th>铝</th><th>阳极碳</th><th>电能</th></tr><tr><td>6 h</td><td>0.57 t</td><td>0.19 t</td><td>8 MWh</td></tr><tr><td>12 h</td><td>1.15 t</td><td>0.38 t</td><td>15 MWh</td></tr><tr><td>24 h</td><td>2.30 t</td><td>0.77 t</td><td>30 MWh</td></tr></table>

时间加倍，铝、碳和电能也都加倍。运行一天后，每千克铝用电 13 kWh 多。`,
    en: `At first the cell held pure aluminium oxide Al₂O₃ without cryolite. There was no glowing melt, and the readout said: pure oxide only melts at 2050 °C, and no cell can be run that hot.

Then you switched on **“Alumina dissolved in cryolite”**. The material in the tank glowed orange, and the readout showed 960 °C. In the diagram, a low bar for the cryolite melt stands beside the tall bar for the pure oxide.

After that the cell ran at 300,000 A. With the slider **“Running time of the cell (h)”** the layer of liquid aluminium at the bottom grew, the carbon anodes became shorter, and gas bubbles rose at them. The model shows these values:

<table><tr><th>Running time</th><th>Aluminium</th><th>Anode carbon</th><th>Energy</th></tr><tr><td>6 h</td><td>0.57 t</td><td>0.19 t</td><td>8 MWh</td></tr><tr><td>12 h</td><td>1.15 t</td><td>0.38 t</td><td>15 MWh</td></tr><tr><td>24 h</td><td>2.30 t</td><td>0.77 t</td><td>30 MWh</td></tr></table>

Twice the running time means twice as much aluminium, carbon and energy. After one day it is just over 13 kWh per kilogram of aluminium.`
  },
  why: {
    de: `**Warum keine wässrige Lösung?** Das [[standardpotential|Standardpotential]] von Al³⁺/Al ist E⁰ = −1,66 V. Wasser lässt sich viel leichter zu Wasserstoff reduzieren (in neutraler Lösung bei etwa −0,41 V). An der [[kathode|Kathode]] bekäme man also Wasserstoff, kein Aluminium. Kohlenstoff im Hochofen reicht als Reduktionsmittel ebenfalls nicht aus.

**Warum Kryolith?** Bei der [[elektrolyse|Elektrolyse]] müssen die Ionen wandern können, der Stoff muss also flüssig oder gelöst sein. Reines Al₂O₃ hält wegen der starken Anziehung zwischen seinen Ionen bis 2050 °C zusammen. Geschmolzener Kryolith (Na₃AlF₆) löst das Oxid schon bei etwa 960 °C. Vergleich: Zucker muss man nicht schmelzen, um ihn flüssig zu verteilen; man löst ihn in Tee. Der Kryolith ist hier das Lösemittel und wird im Idealfall nicht verbraucht.

**Was passiert an den Elektroden?** Vereinfacht wandern Al³⁺ zum Kohleboden, der Kathode, und nehmen Elektronen auf ([[reduktion|Reduktion]]). Das Aluminium ist bei 960 °C flüssig, etwas dichter als die Schmelze und sammelt sich deshalb unten. O²⁻ geben an der [[anode|Anode]] Elektronen ab ([[oxidation|Oxidation]]). Der Sauerstoff reagiert sofort mit dem heißen Kohlenstoff zu CO₂. Deshalb werden die Anoden verbraucht und laufend ersetzt.

**Wohin geht die Energie?** Ein Teil steckt danach chemisch im Aluminium. Die Zellspannung ist aber viel größer als zum Zerlegen nötig. Der Überschuss wird vor allem im Widerstand der Schmelze zu Wärme und hält die Zelle flüssig. Die große Stromstärke ist also doppelt wichtig: Sie bestimmt, wie viel Aluminium in einer Stunde entsteht, und sie liefert zusammen mit der Spannung die Wärme. Eine zusätzliche Heizung mit einer Flamme ist im Betrieb nicht nötig.

**Modell und Wirklichkeit:** Das Modell hält Temperatur, Spannung und Stromausbeute konstant. In einer echten Hütte muss man ständig Oxidpulver nachfüllen, das flüssige Aluminium von Zeit zu Zeit absaugen und die Anoden nachstellen und austauschen. Auch liegen in der Schmelze nicht einfach freie Al³⁺- und O²⁻-Ionen vor, sondern größere Ionen, die Fluor enthalten. Die Bilanz an den Elektroden ändert das nicht.`,
    zh: `**为什么不用水溶液？**Al³⁺/Al 的[[standardpotential]]是 E⁰ = −1.66 V。水被还原成氢气要容易得多（在中性溶液中约 −0.41 V）。所以在[[kathode]]上得到的是氢气，而不是铝。高炉里的碳作为还原剂也不够强。

**为什么用冰晶石？**[[elektrolyse]]时离子必须能够移动，所以物质必须是液态的或溶解的。纯 Al₂O₃ 的离子之间吸引很强，直到 2050 °C 才熔化。熔融的冰晶石（Na₃AlF₆）在约 960 °C 就能溶解氧化铝。打个比方：要让糖分散在液体里，不必把糖熔化，放进茶里溶解即可。冰晶石在这里是溶剂，理想情况下不被消耗。

**电极上发生什么？**简单地说，Al³⁺ 移向作为阴极的碳底，得到电子（[[reduktion]]）。铝在 960 °C 时是液态，密度比熔体略大，因此沉在底部。O²⁻ 在[[anode]]上失去电子（[[oxidation]]）。生成的氧立刻与炽热的碳反应生成 CO₂。所以阳极被消耗，需要不断更换。

**能量去了哪里？**一部分以化学能的形式储存在铝中。但槽电压远大于分解所需的电压。多余的能量主要在熔体的电阻上变成热，使电解槽保持液态。所以大电流有双重作用：它决定一小时能生成多少铝，又与电压一起提供热量。运行时不需要另外用火焰加热。

**模型与现实：**模型让温度、电压和电流效率保持不变。在真正的铝厂里，需要不断添加氧化铝粉末，定时抽出液态铝，并调整和更换阳极。熔体中也不是简单的自由 Al³⁺ 和 O²⁻ 离子，而是含氟的较大离子。但电极上的总账并不因此改变。`,
    en: `**Why not an aqueous solution?** The [[standardpotential|standard electrode potential]] of Al³⁺/Al is E⁰ = −1.66 V. Water is much easier to reduce to hydrogen (at about −0.41 V in neutral solution). So at the [[kathode|cathode]] you would get hydrogen, not aluminium. Carbon in a blast furnace is not a strong enough reducing agent either.

**Why cryolite?** In [[elektrolyse|electrolysis]] the ions must be able to move, so the substance has to be liquid or dissolved. Pure Al₂O₃ holds together up to 2050 °C because of the strong attraction between its ions. Molten cryolite (Na₃AlF₆) dissolves the oxide at about 960 °C. A comparison: you need not melt sugar to spread it through a liquid; you dissolve it in tea. Here cryolite is the solvent and, ideally, is not used up.

**What happens at the electrodes?** Put simply, Al³⁺ moves to the carbon floor, the cathode, and takes up electrons ([[reduktion|reduction]]). At 960 °C aluminium is liquid and a little denser than the melt, so it collects at the bottom. O²⁻ gives up electrons at the [[anode|anode]] ([[oxidation|oxidation]]). The oxygen reacts at once with the hot carbon to CO₂. That is why the anodes are used up and replaced continually.

**Where does the energy go?** Part of it is then stored chemically in the aluminium. But the cell voltage is much larger than splitting the oxide requires. The surplus turns into heat, mainly in the resistance of the melt and keeps the cell liquid. So the large current matters twice: it determines how much aluminium forms in an hour, and together with the voltage it supplies the heat. No extra heating with a flame is needed during operation.

**Model and reality:** the model keeps temperature, voltage and current efficiency constant. In a real smelter, oxide powder has to be fed in all the time, the liquid aluminium is siphoned off now and then, and the anodes are adjusted and replaced. Nor does the melt simply contain free Al³⁺ and O²⁻ ions; it contains larger ions that include fluorine. This does not change the balance at the electrodes.`
  },
  formula: {
    intro: {
      de: 'Nach Faraday ist die abgeschiedene [[stoffmenge|Stoffmenge]] proportional zur geflossenen Ladung. In der Praxis liefert aber nicht die ganze Ladung Aluminium. Das Modell rechnet mit einer Stromausbeute von 95 % und mit der festen Zellspannung 4,2 V.',
      zh: '根据法拉第定律，析出的[[stoffmenge]]与通过的电荷量成正比。但实际上并非全部电荷都生成铝。模型按 95 % 的电流效率和 4.2 V 的固定槽电压计算。',
      en: 'By Faraday’s law the [[stoffmenge|amount of substance]] deposited is proportional to the charge that has flowed. In practice, however, not all the charge produces aluminium. The model uses a current efficiency of 95 % and a fixed cell voltage of 4.2 V.'
    },
    eq: 'm = η · M · I · t / (z · F)    W = U · I · t',
    read: {
      de: 'm gleich Eta mal M mal I mal t durch z mal F. W gleich U mal I mal t.',
      zh: 'm 等于 η 乘 M 乘 I 乘 t 除以 z 乘 F。W 等于 U 乘 I 乘 t。',
      en: 'm equals eta times M times I times t over z times F. W equals U times I times t.'
    },
    symbols: [
      ['m', { de: 'Masse des Aluminiums in g', zh: '铝的质量，单位 g', en: 'mass of aluminium in g' }],
      ['η', { de: 'Stromausbeute, hier 0,95', zh: '电流效率，此处为 0.95', en: 'current efficiency, here 0.95' }],
      ['M', { de: '[[molare_masse|molare Masse]], für Al 26,98 g/mol', zh: '[[molare_masse]]，Al 为 26.98 g/mol', en: '[[molare_masse|molar mass]], 26.98 g/mol for Al' }],
      ['I · t', { de: 'Stromstärke in A mal Zeit in s = Ladung Q in C', zh: '电流（A）乘时间（s）= 电荷量 Q（C）', en: 'current in A times time in s = charge Q in C' }],
      ['z', { de: 'Elektronen pro Ion, für Al³⁺ 3', zh: '每个离子得到的电子数，Al³⁺ 为 3', en: 'electrons per ion, 3 for Al³⁺' }],
      ['F', { de: 'Faraday-Konstante, 96 485 C/mol', zh: '法拉第常数，96 485 C/mol', en: 'Faraday constant, 96,485 C/mol' }],
      ['W, U', { de: 'elektrische Energie in J, Spannung in V', zh: '电能（J），电压（V）', en: 'electrical energy in J, voltage in V' }]
    ],
    example: {
      de: `Ein Tag sind 24 · 3600 s = 86 400 s.

Ladung: Q = 300 000 A · 86 400 s = 25,92 Milliarden C

Elektronen: Q / F ≈ 268 600 mol

Aluminium ohne Verluste: 268 600 mol / 3 · 26,98 g/mol ≈ 2,42 t

Mit 95 % Stromausbeute: **m ≈ 2,30 t**

Energie: W = 4,2 V · 25,92 Milliarden C ≈ 108,9 Milliarden J ≈ **30,2 MWh**

Pro Kilogramm: 30 240 kWh / 2295 kg ≈ **13,2 kWh/kg**`,
      zh: `一天有 24 · 3600 s = 86 400 s。

电荷量：Q = 300 000 A · 86 400 s = 259.2 亿 C

电子：Q / F ≈ 268 600 mol

无损失时的铝：268 600 mol / 3 · 26.98 g/mol ≈ 2.42 t

按 95 % 的电流效率：**m ≈ 2.30 t**

电能：W = 4.2 V · 259.2 亿 C ≈ 1089 亿 J ≈ **30.2 MWh**

每千克：30 240 kWh / 2295 kg ≈ **13.2 kWh/kg**`,
      en: `One day is 24 · 3600 s = 86,400 s.

Charge: Q = 300,000 A · 86,400 s = 25.92 billion C

Electrons: Q / F ≈ 268,600 mol

Aluminium without losses: 268,600 mol / 3 · 26.98 g/mol ≈ 2.42 t

With 95 % current efficiency: **m ≈ 2.30 t**

Energy: W = 4.2 V · 25.92 billion C ≈ 108.9 billion J ≈ **30.2 MWh**

Per kilogram: 30,240 kWh / 2295 kg ≈ **13.2 kWh/kg**`
    },
    deeper: {
      de: 'Anodenkohle: Aus C + 2 O²⁻ → CO₂ + 4 e⁻ folgt, dass 1 mol Kohlenstoff (12,01 g) zu 4 mol Elektronen gehört. Für das gebildete Aluminium sind das m(C) = 0,95 · 12,01 g/mol · Q / (4 F) ≈ 0,77 t pro Tag, also etwa 0,33 t pro Tonne Aluminium. Wirkliche Zellen verbrauchen mehr, weil Kohle auch durch Nebenreaktionen verloren geht.',
      zh: '阳极碳：由 C + 2 O²⁻ → CO₂ + 4 e⁻ 可知，1 mol 碳（12.01 g）对应 4 mol 电子。对应所生成的铝，m(C) = 0.95 · 12.01 g/mol · Q / (4 F) ≈ 每天 0.77 t，即每吨铝约 0.33 t。实际电解槽消耗更多，因为副反应也会损失碳。',
      en: 'Anode carbon: C + 2 O²⁻ → CO₂ + 4 e⁻ shows that 1 mol of carbon (12.01 g) goes with 4 mol of electrons. For the aluminium formed, m(C) = 0.95 · 12.01 g/mol · Q / (4 F) ≈ 0.77 t per day, about 0.33 t per tonne of aluminium. Real cells use more, because carbon is also lost in side reactions.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Kryolith senkt den Schmelzpunkt, weil er das Aluminiumoxid chemisch zu Aluminium reduziert.“', zh: '“冰晶石能降低熔化温度，是因为它把氧化铝化学还原成了铝。”', en: '"Cryolite lowers the melting temperature because it chemically reduces the oxide to aluminium."' },
      fix: { de: 'Kryolith ist das Lösemittel. Die Reduktion bewirkt der Strom: Die Elektronen kommen von der Kathode.', zh: '冰晶石是溶剂。还原是靠电流完成的：电子来自阴极。', en: 'Cryolite is the solvent. The current does the reducing: the electrons come from the cathode.' }
    },
    {
      claim: { de: '„Die Anoden schmelzen in der heißen Zelle weg.“', zh: '“阳极是在高温电解槽里熔掉的。”', en: '"The anodes melt away in the hot cell."' },
      fix: { de: 'Kohlenstoff schmilzt bei 960 °C nicht. Die Anoden reagieren mit dem Sauerstoff zu CO₂ und werden dadurch verbraucht.', zh: '碳在 960 °C 时不会熔化。阳极与氧反应生成 CO₂，因此被消耗。', en: 'Carbon does not melt at 960 °C. The anodes react with the oxygen to CO₂ and are used up in this way.' }
    },
    {
      claim: { de: '„Mit höherer Spannung allein entsteht in gleicher Zeit mehr Aluminium.“', zh: '“只要提高电压，同样时间里就能得到更多的铝。”', en: '"A higher voltage by itself gives more aluminium in the same time."' },
      fix: { de: 'Die Masse hängt nach Faraday von der Ladung I · t ab (und von der Stromausbeute). Bleibt die Stromstärke gleich, bringt mehr Spannung nur mehr Energieverbrauch und mehr Wärme.', zh: '根据法拉第定律，质量取决于电荷量 I · t（以及电流效率）。如果电流不变，提高电压只会多耗电、多发热。', en: 'By Faraday the mass depends on the charge I · t (and the current efficiency). If the current stays the same, more voltage only means more energy used and more heat.' }
    },
    {
      claim: { de: '„Im Salzwasser gelöst ginge es bei Raumtemperatur doch viel billiger.“', zh: '“把它溶在盐水里，在室温下电解不是便宜得多吗？”', en: '"Dissolved in salt water it would surely be much cheaper at room temperature."' },
      fix: { de: 'Aus Wasser lässt sich Aluminium nicht abscheiden: An der Kathode entsteht Wasserstoff, weil Wasser viel leichter Elektronen aufnimmt als Al³⁺.', zh: '无法从水中析出铝：阴极上生成的是氢气，因为水比 Al³⁺ 容易得到电子得多。', en: 'Aluminium cannot be deposited from water: hydrogen forms at the cathode, because water takes up electrons far more easily than Al³⁺.' }
    }
  ],
  life: {
    de: `Getränkedosen, Alufolie, Fensterrahmen und viele Teile von Flugzeugen bestehen aus Aluminium oder seinen Legierungen. Weil die Herstellung so viel Strom braucht, stehen große Hütten oft dort, wo Strom günstig ist, zum Beispiel in Island mit seiner Wasserkraft und Erdwärme.

Beim Recycling muss man das Metall nur umschmelzen und spart rund 95 % der Energie. Deshalb lohnt es sich, Aluminium getrennt zu sammeln.

In der nächsten Lektion **„Überspannung: Zink statt Wasserstoff“** siehst du, warum sich das unedle Zink trotzdem aus einer wässrigen Lösung abscheiden lässt.`,
    zh: `饮料罐、铝箔、窗框和飞机的许多部件都由铝或铝合金制成。由于生产铝非常耗电，大型铝厂常建在电价低的地方，例如拥有水电和地热的冰岛。

回收时只需把金属重新熔化，可节省约 95 % 的能量。所以把铝分类回收是值得的。

在下一课**“超电势：析出锌而不是氢气”**中，你会看到为什么活泼的锌却能从水溶液中析出。`,
    en: `Drink cans, kitchen foil, window frames and many aircraft parts are made of aluminium or its alloys. Because making it takes so much electricity, large smelters are often built where power is cheap, for example in Iceland with its hydropower and geothermal energy.

Recycling only requires remelting the metal and saves around 95 % of the energy. That is why it pays to collect aluminium separately.

In the next lesson, **“Overpotential: zinc instead of hydrogen”**, you will see why the base metal zinc can nevertheless be deposited from an aqueous solution.`
  },
  quiz: [
    {
      q: { de: 'Eine Zelle läuft mit 300 000 A statt 24 h nur 12 h; Stromausbeute und Spannung bleiben gleich. Was gilt?', zh: '电解槽以 300 000 A 只运行 12 h 而不是 24 h；电流效率和电压不变。哪一项正确？', en: 'A cell runs at 300,000 A for only 12 h instead of 24 h; current efficiency and voltage stay the same. What holds?' },
      options: [
        { de: 'Es entsteht halb so viel Aluminium, und die Energie pro Kilogramm bleibt gleich.', zh: '生成的铝减半，每千克的耗电量不变。', en: 'Half as much aluminium forms, and the energy per kilogram stays the same.' },
        { de: 'Es entsteht halb so viel Aluminium, und die Energie pro Kilogramm halbiert sich.', zh: '生成的铝减半，每千克的耗电量也减半。', en: 'Half as much aluminium forms, and the energy per kilogram is halved.' },
        { de: 'Es entsteht gleich viel Aluminium, weil die Stromstärke gleich ist.', zh: '生成的铝一样多，因为电流相同。', en: 'The same amount of aluminium forms, because the current is the same.' }
      ],
      answer: 0,
      explain: { de: 'Masse und Gesamtenergie sind beide proportional zu t; ihr Quotient hängt nicht von der Zeit ab.', zh: '质量和总电能都与 t 成正比，二者之比与时间无关。', en: 'Mass and total energy are both proportional to t; their ratio does not depend on time.' }
    },
    {
      q: { de: 'Wozu dient der Kryolith?', zh: '冰晶石有什么作用？', en: 'What is the cryolite for?' },
      options: [
        { de: 'Er löst das Aluminiumoxid, sodass die Ionen schon bei etwa 960 °C beweglich sind.', zh: '它溶解氧化铝，使离子在约 960 °C 就能移动。', en: 'It dissolves the aluminium oxide, so that the ions can move at about 960 °C already.' },
        { de: 'Er liefert den Kohlenstoff für die Anodenreaktion.', zh: '它为阳极反应提供碳。', en: 'It supplies the carbon for the anode reaction.' },
        { de: 'Er ersetzt den elektrischen Strom als Reduktionsmittel.', zh: '它代替电流起还原作用。', en: 'It replaces the electric current as the reducing agent.' }
      ],
      answer: 0,
      explain: { de: 'Kryolith (Na₃AlF₆) enthält keinen Kohlenstoff und ist hier Lösemittel; reduziert wird durch den Strom.', zh: '冰晶石（Na₃AlF₆）不含碳，在这里是溶剂；还原靠电流。', en: 'Cryolite (Na₃AlF₆) contains no carbon and is the solvent here; the current does the reducing.' }
    },
    {
      q: { de: 'Ohne Verluste (Stromausbeute 100 %): Wie viel Ladung braucht man für 2 mol Aluminium aus Al³⁺? (F ≈ 96 485 C/mol)', zh: '无损失（电流效率 100 %）时，由 Al³⁺ 制 2 mol 铝需要多少电荷量？（F ≈ 96 485 C/mol）', en: 'Without losses (current efficiency 100 %): how much charge is needed for 2 mol of aluminium from Al³⁺? (F ≈ 96,485 C/mol)' },
      options: [
        { de: 'etwa 579 000 C', zh: '约 579 000 C', en: 'about 579,000 C' },
        { de: 'etwa 193 000 C', zh: '约 193 000 C', en: 'about 193,000 C' },
        { de: 'etwa 289 000 C', zh: '约 289 000 C', en: 'about 289,000 C' }
      ],
      answer: 0,
      explain: { de: 'Q = n · z · F = 2 mol · 3 · 96 485 C/mol ≈ 579 000 C.', zh: 'Q = n · z · F = 2 mol · 3 · 96 485 C/mol ≈ 579 000 C。', en: 'Q = n · z · F = 2 mol · 3 · 96,485 C/mol ≈ 579,000 C.' }
    }
  ],
  ledger: [
    { v: 0.57, calc: () => 0.95 * 26.98 * 3e5 * 6 * 3600 / (3 * 96485) / 1e6, note: 'Al t after 6 h' },
    { v: 0.19, calc: () => 0.95 * 12.01 * 3e5 * 6 * 3600 / (4 * 96485) / 1e6, note: 'C t after 6 h' },
    { v: 8, calc: () => 4.2 * 3e5 * 6 * 3600 / 3.6e9, note: 'MWh after 6 h' },
    { v: 1.15, calc: () => 0.95 * 26.98 * 3e5 * 12 * 3600 / (3 * 96485) / 1e6, note: 'Al t after 12 h' },
    { v: 0.38, calc: () => 0.95 * 12.01 * 3e5 * 12 * 3600 / (4 * 96485) / 1e6, note: 'C t after 12 h' },
    { v: 15, calc: () => 4.2 * 3e5 * 12 * 3600 / 3.6e9, note: 'MWh after 12 h' },
    { v: 2.30, calc: () => 0.95 * 26.98 * 3e5 * 86400 / (3 * 96485) / 1e6, note: 'Al t after 24 h' },
    { v: 0.77, calc: () => 0.95 * 12.01 * 3e5 * 86400 / (4 * 96485) / 1e6, note: 'C t after 24 h' },
    { v: 30, calc: () => 4.2 * 3e5 * 86400 / 3.6e9, note: 'MWh after 24 h' },
    { v: 30.2, calc: () => 4.2 * 3e5 * 86400 / 3.6e9, note: 'MWh exact' },
    { v: 13, calc: () => (4.2 * 3e5 * 86400 / 3.6e6) / (0.95 * 26.98 * 3e5 * 86400 / (3 * 96485) / 1000), note: 'kWh/kg' },
    { v: 13.2, calc: () => (4.2 * 3e5 * 86400 / 3.6e6) / (0.95 * 26.98 * 3e5 * 86400 / (3 * 96485) / 1000), note: 'kWh/kg' },
    { v: 86400, calc: () => 24 * 3600, note: 's per day' },
    { v: 268600, calc: () => Math.round(3e5 * 86400 / 96485 / 100) * 100, note: 'mol electrons' },
    { v: 2.42, calc: () => 26.98 * 3e5 * 86400 / (3 * 96485) / 1e6, note: 'Al t without losses' },
    { v: 108900000000, calc: () => Math.round(4.2 * 3e5 * 86400 / 1e8) * 1e8, note: 'energy J' },
    { v: 25920000000, calc: () => 3e5 * 86400, note: 'charge C per day' },
    { v: 30240, calc: () => 4.2 * 3e5 * 86400 / 3.6e6, note: 'kWh per day' },
    { v: 2295, calc: () => 0.95 * 26.98 * 3e5 * 86400 / (3 * 96485) / 1000, note: 'kg per day' },
    { v: 0.33, calc: () => 12.01 * 3 / (4 * 26.98), note: 't C per t Al' },
    { v: 579000, calc: () => Math.round(2 * 3 * 96485 / 1000) * 1000, note: 'quiz charge' }
  ]
});
