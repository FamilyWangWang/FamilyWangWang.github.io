/* W-B03 · Wissen: Aggregatzustände / 物态变化 / States of matter */
Lab.deep({
  id: 'W-B03',
  lead: {
    de: 'Wenn ein Stoff [[schmelzen|schmilzt]] oder [[sieden|siedet]], bleibt seine Temperatur stehen, obwohl ständig Energie zufließt. Die Energie erwärmt dann nicht, sondern löst die Teilchen aus ihrer Ordnung: erst aus den festen Plätzen (fest → flüssig), dann ganz voneinander (flüssig → gasförmig).',
    zh: '物质在[[schmelzen]]或[[sieden]]时，虽然不断有能量流入，温度却停在原处。这时能量不是用来升温，而是用来拆散粒子的“队形”：先是离开固定的位置（固态 → 液态），再是彼此完全分开（液态 → 气态）。',
    en: 'While a substance is melting or boiling, its temperature stands still although energy keeps flowing in. The energy does not warm it then but breaks up the order of the particles: first out of their fixed places (solid → liquid), then completely apart (liquid → gas).'
  },
  seen: {
    de: `Im Becher lagen 200 g Eis von −20 °C, der Tauchsieder hat 200 W. Der Energiemesser zeigt die Energie E in kJ (E = P · t), das Thermometer die Temperatur. Die Zeiten in der Tabelle sind **berechnet** aus t = E / P, nicht abgelesen. So lief es ab (ohne Wärmeverluste, gut gerührt):

<table><tr><th>Abschnitt</th><th>Temperatur</th><th>Energie im Abschnitt</th><th>Zähler danach</th><th>Dauer (berechnet)</th></tr><tr><td>Eis erwärmt sich</td><td>−20 → 0 °C</td><td>8,4 kJ</td><td>8,4 kJ</td><td>42 s</td></tr><tr><td>Eis schmilzt</td><td>bleibt 0 °C</td><td>66,8 kJ</td><td>75,2 kJ</td><td>334 s</td></tr><tr><td>Wasser erwärmt sich</td><td>0 → 20 °C</td><td>16,76 kJ</td><td>91,96 kJ</td><td>83,8 s</td></tr></table>

Das Eis brauchte also nur 42 s, um 20 K wärmer zu werden – aber mehr als **fünf Minuten** (334 s), um bei 0 °C zu schmelzen. Der Zähler stieg dabei um 66,8 kJ, das Thermometer blieb auf 0 °C.

Danach stieg die Temperatur wieder, bis bei 100 °C (Zähler 159 kJ, also 795 s bei 200 W) das **Sieden** begann. Wieder blieb das Thermometer stehen, Blasen stiegen auf, der Wasserstand sank, und die Teilchen flogen weit auseinander.`,
    zh: `杯中有 200 g −20 °C 的冰，电热器功率 200 W。电能表显示能量 E（单位 kJ，E = P · t），温度计显示温度。表中的时间是由 t = E / P **算出来的**，不是读出来的。过程如下（无热损失，充分搅拌）：

<table><tr><th>阶段</th><th>温度</th><th>该阶段的能量</th><th>之后电能表示数</th><th>时间（计算值）</th></tr><tr><td>冰升温</td><td>−20 → 0 °C</td><td>8.4 kJ</td><td>8.4 kJ</td><td>42 s</td></tr><tr><td>冰熔化</td><td>保持 0 °C</td><td>66.8 kJ</td><td>75.2 kJ</td><td>334 s</td></tr><tr><td>水升温</td><td>0 → 20 °C</td><td>16.76 kJ</td><td>91.96 kJ</td><td>83.8 s</td></tr></table>

冰只用 42 s 就升高了 20 K，却用了**五分多钟**（334 s）才在 0 °C 熔化完。熔化时电能表增加了 66.8 kJ，温度计一直显示 0 °C。

之后温度又上升，到 100 °C（电能表 159 kJ，即 200 W 下 795 s）开始**沸腾**。温度计再次停住，气泡上升，水位下降，粒子飞得彼此很远。`,
    en: `The beaker held 200 g of ice at −20 °C, the heater has 200 W. The energy meter shows the energy E in kJ (E = P · t), the thermometer the temperature. The times in the table are **calculated** from t = E / P, not read off. This is how it went (no heat losses, well stirred):

<table><tr><th>Stage</th><th>Temperature</th><th>Energy in the stage</th><th>Meter afterwards</th><th>Time (calculated)</th></tr><tr><td>ice warms</td><td>−20 → 0 °C</td><td>8.4 kJ</td><td>8.4 kJ</td><td>42 s</td></tr><tr><td>ice melts</td><td>stays 0 °C</td><td>66.8 kJ</td><td>75.2 kJ</td><td>334 s</td></tr><tr><td>water warms</td><td>0 → 20 °C</td><td>16.76 kJ</td><td>91.96 kJ</td><td>83.8 s</td></tr></table>

So the ice needed only 42 s to get 20 K warmer – but more than **five minutes** (334 s) to melt at 0 °C. During melting the meter rose by 66.8 kJ while the thermometer showed 0 °C the whole time.

Then the temperature rose again until, at 100 °C (meter 159 kJ, i.e. 795 s at 200 W), **boiling** began. Again the thermometer stood still, bubbles rose, the water level dropped and the particles flew far apart.`
  },
  why: {
    de: `Temperatur misst, wie heftig die Teilchen zittern. Zwischen den Teilchen wirken aber Anziehungskräfte, die sie zusammenhalten. Um sie zu lösen, muss man gegen diese Kräfte arbeiten – das kostet Energie, macht die Teilchen aber nicht schneller. Die Energie steckt danach in der Anordnung der Teilchen, nicht in ihrem Zittern. Darum bleibt das Thermometer stehen.

Stell dir Leute vor, die sich an den Händen halten: Die Kette zu trennen (schmelzen) kostet Kraft, die Leute werden davon aber nicht zappeliger.

Beim Sieden ist es noch mehr: Die Teilchen müssen sich ganz voneinander entfernen und dabei auch den Platz im Gas „erobern“. Darum braucht Verdampfen viel mehr Energie als Schmelzen: 2257 kJ statt 334 kJ pro kg, fast siebenmal so viel.

Kühlst du um, läuft alles rückwärts: Beim [[erstarren|Erstarren]] bei 0 °C und beim [[kondensieren|Kondensieren]] bei 100 °C gibt der Stoff genau die Energie wieder ab, die er vorher aufgenommen hat.`,
    zh: `温度衡量的是粒子振动得有多剧烈。粒子之间还有吸引力把它们拉在一起。要拆开它们，就得克服这些力做功——这要消耗能量，却不会让粒子变快。能量之后储存在粒子的排列方式中，而不是在振动里。所以温度计停住了。

想象一群手拉手的人。你可以让他们乱动起来（升温）。可如果你想把这条人链拆开（熔化），就得用力拉——这并不会让人们动得更厉害。

沸腾时更是这样：粒子要彼此完全分开，还要“占领”气体所需的空间。所以汽化比熔化需要多得多的能量：每 kg 2257 kJ，而熔化是 334 kJ，几乎是七倍。

冷却时一切倒过来：在 0 °C [[erstarren]]、在 100 °C [[kondensieren]]时，物质会放出此前吸收的那么多能量。`,
    en: `Temperature measures how violently the particles jiggle. Between the particles, however, attractive forces hold them together. To free them you have to work against these forces – that costs energy but does not make the particles faster. Afterwards the energy is stored in the arrangement of the particles, not in their jiggling. That is why the thermometer stands still.

Picture a crowd holding hands. You can make the people fidget (warming). If you want to break the chain (melting), you have to pull – and that does not make the people fidget more.

Boiling takes even more: the particles must get completely apart and also "claim" the space in the gas. That is why evaporating needs far more energy than melting: 2257 kJ instead of 334 kJ per kg, almost seven times as much.

On cooling everything runs backwards: when [[erstarren|freezing]] at 0 °C and when [[kondensieren|condensing]] at 100 °C, the substance gives back exactly the energy it took in before.`
  },
  formula: {
    intro: {
      de: 'Wie viel Energie zum Schmelzen oder Verdampfen nötig ist, hängt von der Masse ab: doppelt so viel Eis braucht doppelt so viel Energie. Pro kg ist der Wert für jeden Stoff fest.',
      zh: '熔化或汽化需要多少能量，取决于质量：冰多一倍，能量也多一倍。每 kg 所需的能量对每种物质是固定的。',
      en: 'How much energy melting or evaporating takes depends on the mass: twice as much ice needs twice as much energy. Per kg the value is fixed for each substance.'
    },
    eq: 'Q = q · m',
    read: {
      de: 'Energie gleich spezifische Umwandlungswärme mal Masse. Beim Schmelzen ist q die spezifische [[schmelzwaerme]], beim Verdampfen die spezifische [[verdampfungswaerme]].',
      zh: '能量等于比潜热乘以质量。熔化时 q 是比熔化热（[[schmelzwaerme]]），汽化时是比汽化热（[[verdampfungswaerme]]）。',
      en: 'Energy equals specific latent heat times mass. For melting q is the specific [[schmelzwaerme|heat of fusion]], for evaporating the specific [[verdampfungswaerme|heat of vaporisation]].'
    },
    symbols: [
      ['Q', { de: 'zugeführte Energie in Kilojoule (kJ)', zh: '吸收的能量，单位千焦（kJ）', en: 'energy supplied in kilojoules (kJ)' }],
      ['q', { de: 'Wasser: 334 kJ/kg beim Schmelzen, 2257 kJ/kg beim Verdampfen', zh: '水：熔化 334 kJ/kg，汽化 2257 kJ/kg', en: 'water: 334 kJ/kg for melting, 2257 kJ/kg for evaporating' }],
      ['m', { de: 'Masse in Kilogramm (kg)', zh: '质量，单位千克（kg）', en: 'mass in kilograms (kg)' }]
    ],
    example: {
      de: `**Schmelzen:** m = 200 g = 0,2 kg. Q = 334 kJ/kg · 0,2 kg = **66,8 kJ**. Bei 200 W = 0,2 kJ/s dauert das 66,8 kJ / (0,2 kJ/s) = **334 s** – das zeigte das Experiment.

**Verdampfen:** Q = 2257 kJ/kg · 0,2 kg = **451,4 kJ**, also 2257 s, etwa 38 Minuten. Das ist **gerechnet**: Das Labor schaltet schon ab, wenn ein Viertel des Wassers verdampft ist. Verdampfen ist viel mühsamer als das Erhitzen von 0 °C auf 100 °C (83,8 kJ).`,
      zh: `**熔化：** m = 200 g = 0.2 kg。Q = 334 kJ/kg · 0.2 kg = **66.8 kJ**。功率 200 W = 0.2 kJ/s，所以需要 66.8 kJ / (0.2 kJ/s) = **334 s**——实验里正是这样。

**汽化：** Q = 2257 kJ/kg · 0.2 kg = **451.4 kJ**，即 2257 s，大约 38 分钟。这是**计算值**：实验中当四分之一的水汽化后，电热器就会自动断开。对同一杯水来说，把它汽化比把它从 0 °C 加热到 100 °C（83.8 kJ）费劲得多。`,
      en: `**Melting:** m = 200 g = 0.2 kg. Q = 334 kJ/kg · 0.2 kg = **66.8 kJ**. At 200 W = 0.2 kJ/s that takes 66.8 kJ / (0.2 kJ/s) = **334 s** – as the experiment showed.

**Evaporating:** Q = 2257 kJ/kg · 0.2 kg = **451.4 kJ**, i.e. 2257 s, about 38 minutes. This is **calculated**: the lab switches the heater off as soon as a quarter of the water has boiled away. For the same beaker of water, evaporating is far harder than heating it from 0 °C to 100 °C (83.8 kJ).`
    },
    deeper: {
      de: 'Die Formel Q = q · m gilt nur, solange die Temperatur gleich bleibt. Beim Erwärmen innerhalb eines Zustands rechnet man mit Q = c · m · ΔT. Die Werte hier gelten für Wasser bei normalem Luftdruck.',
      zh: '公式 Q = q · m 只在温度保持不变时适用。在同一物态内升温时，则用 Q = c · m · ΔT。这里的数值适用于标准大气压下的水。',
      en: 'The formula Q = q · m holds only while the temperature stays the same. For warming within one state you use Q = c · m · ΔT. The values here are for water at normal air pressure.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Tauchsieder heizt weiter, also muss die Temperatur auch beim Schmelzen steigen.“', zh: '“电热器一直在加热，所以熔化时温度也一定在上升。”', en: '"The heater keeps heating, so the temperature must rise during melting too."' },
      fix: {
        de: 'Die Temperatur steigt nur, wenn die Teilchen schneller zittern. Beim Schmelzen geht die Energie in das Lösen der Teilchen. Erst wenn das letzte Eis geschmolzen ist, steigt die Temperatur wieder.',
        zh: '只有粒子振动变快，温度才会上升。熔化时能量用来拆开粒子。直到最后一块冰熔化后，温度才会再上升。',
        en: 'The temperature rises only when the particles jiggle faster. During melting the energy goes into freeing the particles. Only when the last ice has melted does the temperature rise again.'
      }
    },
    {
      claim: { de: '„Stärkeres Sprudeln heißt: Das Wasser ist heißer als 100 °C.“', zh: '“沸腾得更猛，说明水温超过了 100 °C。”', en: '"More vigorous bubbling means the water is hotter than 100 °C."' },
      fix: {
        de: 'Bei offenem Topf und normalem Luftdruck bleibt kochendes Wasser bei etwa 100 °C. Mehr Heizleistung lässt nur mehr Wasser pro Sekunde verdampfen.',
        zh: '在敞口锅和标准大气压下，沸水的温度保持在约 100 °C。加大火力只会让每秒汽化的水更多。',
        en: 'In an open pot at normal air pressure, boiling water stays at about 100 °C. More heating power only makes more water evaporate per second.'
      }
    },
    {
      claim: { de: '„Die weiße Wolke über dem Topf ist Wasserdampf.“', zh: '“锅上方的白雾就是水蒸气。”', en: '"The white cloud above the pot is water vapour."' },
      fix: {
        de: 'Echter Wasserdampf (gasförmig) ist unsichtbar. Die weiße Wolke besteht aus winzigen Tröpfchen: Der Dampf ist in der kühleren Luft wieder kondensiert.',
        zh: '真正的水蒸气（气态）是看不见的。白雾是由微小的水珠组成的：水蒸气在较冷的空气中又液化了。',
        en: 'True water vapour (gas) is invisible. The white cloud consists of tiny droplets: the steam has condensed again in the cooler air.'
      }
    },
    {
      claim: { de: '„Die Energie beim Schmelzen ist verschwunden.“', zh: '“熔化时吸收的能量消失了。”', en: '"The energy used for melting has vanished."' },
      fix: {
        de: 'Sie ist in der Anordnung der Teilchen gespeichert und wird beim Erstarren wieder frei: Wasser von 0 °C gibt beim Gefrieren genau die Energie ab, die das Eis zum Schmelzen brauchte.',
        zh: '它储存在粒子的排列中，凝固时又被放出：0 °C 的水结冰时，放出的能量恰好等于冰熔化时吸收的能量。',
        en: 'It is stored in the arrangement of the particles and released again on freezing: water at 0 °C gives off exactly the energy the ice needed to melt.'
      }
    }
  ],
  life: {
    de: `**Eis im Getränk:** Solange Eiswürfel in gut umgerührtem Wasser schmelzen, bleibt es bei etwa 0 °C und kann nicht wärmer werden. Die Schmelzwärme von 334 kJ/kg kühlt sehr wirksam: 1 kg Eis nimmt so viel Energie auf, wie nötig wäre, um 1 kg Wasser um 80 K zu erwärmen.

**Verbrühung durch Dampf:** Dampf von 100 °C kondensiert auf der Haut und gibt dabei zusätzlich die Verdampfungswärme ab. Darum verbrennt er stärker als gleich viel Wasser von 100 °C.

Im nächsten Experiment (Verdunstungskälte) siehst du, warum Verdunsten kühlt.`,
    zh: `**饮料里的冰：** 只要冰块还在充分搅拌的水中熔化，水就保持在约 0 °C，不会更热。334 kJ/kg 的熔化热降温效果非常好：1 kg 冰吸收的能量，相当于把 1 kg 水加热 80 K 所需的能量。

**水蒸气烫伤：** 100 °C 的水蒸气在皮肤上液化，同时还放出汽化热。所以它比等量的 100 °C 的水烫伤更严重。

在下一个实验（蒸发致冷）中，你会看到蒸发为什么会致冷。`,
    en: `**Ice in a drink:** as long as ice cubes are melting in well-stirred water, it stays at about 0 °C and cannot get warmer. The heat of fusion of 334 kJ/kg cools very effectively: 1 kg of ice takes in as much energy as it would take to warm 1 kg of water by 80 K.

**Steam scalds:** steam at 100 °C condenses on the skin and releases the heat of vaporisation on top. That is why it burns worse than the same mass of water at 100 °C.

In the next experiment (cooling by evaporation) you will see why evaporating cools.`
  },
  quiz: [
    {
      q: { de: 'Wie viel Energie braucht man, um 200 g Eis von 0 °C vollständig zu schmelzen (334 kJ pro kg)?', zh: '要把 200 g 0 °C 的冰完全熔化（334 kJ/kg），需要多少能量？', en: 'How much energy is needed to melt 200 g of ice at 0 °C completely (334 kJ per kg)?' },
      options: [
        { de: '66,8 kJ', zh: '66.8 kJ', en: '66.8 kJ' },
        { de: '334 kJ', zh: '334 kJ', en: '334 kJ' },
        { de: '6,68 kJ', zh: '6.68 kJ', en: '6.68 kJ' },
        { de: '1670 kJ', zh: '1670 kJ', en: '1670 kJ' }
      ],
      answer: 0,
      explain: { de: 'Q = 334 kJ/kg · 0,2 kg = 66,8 kJ. 334 kJ wären es für 1 kg, 1670 kJ für 5 kg.', zh: 'Q = 334 kJ/kg · 0.2 kg = 66.8 kJ。334 kJ 是 1 kg 所需，1670 kJ 是 5 kg 所需。', en: 'Q = 334 kJ/kg · 0.2 kg = 66.8 kJ. 334 kJ would be for 1 kg, 1670 kJ for 5 kg.' }
    },
    {
      q: { de: 'Dieselbe Masse Wasserdampf von 100 °C und Wasser von 100 °C trifft die Haut. Warum verbrüht der Dampf stärker?', zh: '相同质量的 100 °C 水蒸气和 100 °C 的水落到皮肤上。为什么水蒸气烫伤更严重？', en: 'The same mass of steam at 100 °C and water at 100 °C lands on the skin. Why does the steam scald worse?' },
      options: [
        { de: 'Er kondensiert und gibt dabei zusätzlich die Verdampfungswärme ab.', zh: '它液化时还会额外放出汽化热。', en: 'It condenses and releases the heat of vaporisation as well.' },
        { de: 'Er hat eine höhere Temperatur als 100 °C.', zh: '它的温度高于 100 °C。', en: 'It has a temperature above 100 °C.' },
        { de: 'Er hat mehr Masse.', zh: '它的质量更大。', en: 'It has more mass.' }
      ],
      answer: 0,
      explain: { de: 'Temperatur (100 °C) und Masse sind gleich. Der Dampf gibt zusätzlich 2257 kJ pro kg beim Kondensieren ab.', zh: '温度（100 °C）和质量相同。水蒸气液化时每 kg 还会多放出 2257 kJ。', en: 'Temperature (100 °C) and mass are the same. The steam also gives off 2257 kJ per kg when it condenses.' }
    },
    {
      q: { de: 'Wasser von 0 °C gefriert. Wird dabei Energie aufgenommen oder abgegeben?', zh: '0 °C 的水结冰。这时是吸收能量还是放出能量？', en: 'Water at 0 °C freezes. Is energy taken in or given off?' },
      options: [
        { de: 'Es wird Energie abgegeben (334 kJ pro kg).', zh: '放出能量（每 kg 334 kJ）。', en: 'Energy is given off (334 kJ per kg).' },
        { de: 'Es wird Energie aufgenommen (334 kJ pro kg).', zh: '吸收能量（每 kg 334 kJ）。', en: 'Energy is taken in (334 kJ per kg).' },
        { de: 'Es wird keine Energie umgesetzt.', zh: '没有能量转换。', en: 'No energy is exchanged.' }
      ],
      answer: 0,
      explain: { de: 'Erstarren ist das Gegenteil von Schmelzen: Die Energie, die beim Schmelzen gebraucht wurde, wird wieder frei.', zh: '凝固是熔化的逆过程：熔化时吸收的能量会重新放出。', en: 'Freezing is the reverse of melting: the energy needed for melting is released again.' }
    }
  ],
  ledger: [
    { v: 8.4, calc: () => 2100 * 0.2 * 20 / 1000, note: 'kJ to warm 200 g ice by 20 K' },
    { v: 42, calc: () => 2100 * 0.2 * 20 / 200, note: 's for warming ice' },
    { v: 66.8, calc: () => 334 * 0.2, note: 'kJ to melt 200 g' },
    { v: 75.2, calc: () => 8.4 + 66.8, note: 'kJ meter after melting' },
    { v: 334, calc: () => 334 * 0.2 * 1000 / 200, note: 's for melting at 200 W' },
    { v: 16.76, calc: () => 4190 * 0.2 * 20 / 1000, note: 'kJ water 0 to 20 °C' },
    { v: 83.8, calc: () => 4190 * 0.2 * 20 / 200, note: 's water 0 to 20 °C' },
    { v: 91.96, calc: () => 8.4 + 66.8 + 16.76, note: 'kJ meter at 20 °C' },
    { v: 159, calc: () => 8.4 + 66.8 + 83.8, note: 'kJ at start of boiling' },
    { v: 795, calc: () => 159000 / 200, note: 's at start of boiling' },
    { v: 83.8, calc: () => 4190 * 0.2 * 100 / 1000, note: 'kJ water 0 to 100 °C' },
    { v: 0.2, calc: () => 200 / 1000, note: 'kg' },
    { v: 0.2, calc: () => 200 / 1000, note: 'kJ/s at 200 W' },
    { v: 451.4, calc: () => 2257 * 0.2, note: 'kJ to evaporate 200 g' },
    { v: 2257, calc: () => 2257 * 0.2 / 0.2, note: 's to evaporate' },
    { v: 38, calc: () => 2257 / 60, approx: true, note: 'min to evaporate (≈)' },
    { v: 80, calc: () => 334 / 4.19, approx: true, note: 'K for 1 kg water (≈)' },
    { v: 7, calc: () => 2257 / 334, approx: true, note: 'ratio Lv/Lf (≈)' },
    { v: 6.68, calc: () => 334 * 0.02, note: 'quiz wrong option' },
    { v: 1670, calc: () => 334 * 5, note: 'quiz wrong option 5 kg' },
    { v: 5, calc: () => 1000 / 200, note: 'kg ratio in quiz (5 kg)' }
  ]
});
