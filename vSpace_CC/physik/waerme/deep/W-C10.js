/* W-C10 · Wissen: Eiswürfel im Getränk – die Schmelzwärme / 饮料中的冰块：熔化热 / Ice cubes in a drink: heat of fusion */
Lab.deep({
  id: 'W-C10',
  lead: {
    de: 'Um Eis zu schmelzen, muss man Energie zuführen – obwohl das Eis dabei nicht wärmer wird. Diese Energie heißt [[schmelzwaerme]]: Für jedes Gramm Eis sind es **334 J**. Deshalb kühlt ein Eiswürfel ein Getränk viel stärker als gleich viel Wasser von 0 °C.',
    zh: '要使冰熔化，必须供给能量——尽管冰的温度并不升高。这份能量叫[[schmelzwaerme]]：每克冰需要 **334 J**。所以一块冰使饮料降温的效果，远大于同样质量、0 °C 的水。',
    en: 'To melt ice you have to supply energy – even though the ice does not get warmer. This energy is called the [[schmelzwaerme|heat of fusion]]: **334 J** for every gram of ice. That is why an ice cube cools a drink much more than the same mass of water at 0 °C.'
  },
  seen: {
    de: `Im Labor steht ein Glas Cola: 300 g bei 25 °C. Dazu gibst du Würfel von je 20 g und 0 °C. Das Labor zeigt die [[mischtemperatur]], sobald sich alles ausgeglichen hat – und, falls Eis übrig bleibt, wie viele Gramm noch schwimmen. Alle Werte gelten unter diesen Bedingungen: Das Glas ist perfekt isoliert, Wärme tauscht also nur die Cola mit dem Eis bzw. Wasser aus; die Cola hat die [[waermekapazitaet|spezifische Wärmekapazität]] von Wasser (4,19 J pro Gramm und Kelvin).

Zuerst hast du die Würfelzahl verändert:

<table><tr><th>Würfel (je 20 g Eis)</th><th>Mischtemperatur</th></tr><tr><td>2</td><td>12,7 °C</td></tr><tr><td>3</td><td>7,5 °C</td></tr><tr><td>4</td><td>3 °C</td></tr><tr><td>5</td><td>0 °C, 6 g Eis schwimmen noch</td></tr><tr><td>6</td><td>0 °C, 26 g Eis schwimmen noch</td></tr></table>

Mindestens **4 Würfel** brauchst du also, um auf 5 °C oder kälter zu kommen; mit 3 Würfeln sind es nur 7,5 °C.

Dann hast du die Würfel durch Wasser von 0 °C ersetzt. Bei 4 „Würfeln“ aus Wasser (80 g) wird die Cola nur **19,7 °C** kalt – statt 3 °C mit Eis. Obwohl beides 0 °C hat, kühlt das Eis um fast 17 K stärker. Der Unterschied ist die Schmelzwärme.`,
    zh: `实验室里有一杯可乐：300 g，25 °C。你向里面加入每块 20 g、0 °C 的冰块。待一切达到平衡后，实验室显示[[mischtemperatur]]；如果还有冰剩下，还会显示还有多少克冰在漂浮。所有数值都在这些条件下成立：杯子完全隔热，只有可乐与冰（或水）之间交换热量；可乐的[[waermekapazitaet]]与水相同（每克每开 4.19 J）。

你先改变冰块数：

<table><tr><th>冰块数（每块 20 g）</th><th>混合温度</th></tr><tr><td>2</td><td>12.7 °C</td></tr><tr><td>3</td><td>7.5 °C</td></tr><tr><td>4</td><td>3 °C</td></tr><tr><td>5</td><td>0 °C，还有 6 g 冰漂着</td></tr><tr><td>6</td><td>0 °C，还有 26 g 冰漂着</td></tr></table>

要降到 5 °C 或更低，至少需要 **4 块**冰；3 块只有 7.5 °C。

然后你把冰块换成 0 °C 的水。4 “块”水（80 g）只能让可乐降到 **19.7 °C**，而用冰是 3 °C。两者都是 0 °C，冰的降温效果却多出近 17 K。差别就在熔化热。`,
    en: `In the lab there is a glass of cola: 300 g at 25 °C. You add cubes of 20 g each at 0 °C. The lab shows the [[mischtemperatur|mixing temperature]] once everything has settled – and, if ice is left over, how many grams are still floating. All values hold under these conditions: the glass is perfectly insulated, so heat is exchanged only between the cola and the ice or water, and the cola has the [[waermekapazitaet|specific heat capacity]] of water (4.19 J per gram and kelvin).

First you changed the number of cubes:

<table><tr><th>Cubes (20 g of ice each)</th><th>Mixing temperature</th></tr><tr><td>2</td><td>12.7 °C</td></tr><tr><td>3</td><td>7.5 °C</td></tr><tr><td>4</td><td>3 °C</td></tr><tr><td>5</td><td>0 °C, 6 g of ice still floating</td></tr><tr><td>6</td><td>0 °C, 26 g of ice still floating</td></tr></table>

So you need at least **4 cubes** to reach 5 °C or colder; 3 cubes give only 7.5 °C.

Then you replaced the cubes with water at 0 °C. With 4 "cubes" of water (80 g) the cola only gets down to **19.7 °C** – instead of 3 °C with ice. Both are at 0 °C, yet the ice cools almost 17 K more. The difference is the heat of fusion.`
  },
  why: {
    de: `Eis ist ein Kristall: Die Wasserteilchen sitzen auf festen Plätzen und halten einander fest. Beim [[schmelzen|Schmelzen]] werden diese Bindungen gelöst. Das kostet Energie, so wie du Kraft brauchst, um eine Kette aufzureißen. Die zugeführte Energie lockert die Ordnung – sie macht die Teilchen nicht schneller. Darum bleibt die Temperatur bei 0 °C, solange noch Eis da ist.

Die Energie kommt aus der Cola. Sie gibt Wärme ab und wird kälter. Zwei Posten müssen bezahlt werden: erst das Schmelzen (334 J je Gramm Eis), dann das Erwärmen des Schmelzwassers von 0 °C auf die Endtemperatur.

Wie groß der Posten „Schmelzen“ ist, zeigt der Vergleich: 20 g Eis nehmen 6680 J auf. Mit derselben Energie erwärmst du 20 g Wasser um etwa 80 K (6680 J : (20 g · 4,19 J/(g·K)) ≈ 80 K). Das Schmelzen von 1 g Eis „kostet“ also so viel wie das Erwärmen von 1 g Wasser von 0 °C auf fast 80 °C.

Die Cola kann höchstens 300 g · 4,19 J/(g·K) · 25 K = 31 425 J abgeben, bis sie 0 °C erreicht. Damit lassen sich 31 425 J : 334 J/g ≈ 94 g Eis schmelzen – knapp 5 Würfel. Bei 5 Würfeln (100 g) reicht es nicht mehr: Die Cola ist bei 0 °C „leer“, rund 6 g Eis bleiben. Jetzt schwimmen Eis und Wasser zusammen, und die Mischung bleibt bei 0 °C. Zusätzliches Eis kühlt sie nicht weiter.

Kaltes Wasser kennt nur den zweiten Posten: Es wird von 0 °C warm, mehr nicht. Darum die 19,7 °C.`,
    zh: `冰是晶体：水粒子待在固定的位置上，彼此牢牢束缚。[[schmelzen]]时这些束缚被打开。这需要能量，就像要拉断一条链子需要力气。吸收的能量用来松动这种有序排列，并不使粒子变得更快。所以只要还有冰，温度就一直保持 0 °C。

能量来自可乐。它放出热量，变得更凉。有两笔“账”要付：先是熔化（每克冰 334 J），然后是把融化的水从 0 °C 加热到最终温度。

“熔化”这一笔有多大，比一比就知道：20 g 冰吸收 6680 J。用同样的能量可以使 20 g 水升温约 80 K（6680 J ÷ (20 g · 4.19 J/(g·K)) ≈ 80 K）。也就是说，熔化 1 g 冰的“花费”，相当于把 1 g 0 °C 的水加热到将近 80 °C。

可乐降到 0 °C 之前最多能放出 300 g · 4.19 J/(g·K) · 25 K = 31 425 J。这些能量可以熔化 31 425 J ÷ 334 J/g ≈ 94 g 冰——不到 5 块。放 5 块（100 g）就不够了：可乐降到 0 °C 就“用完”了，还剩约 6 g 冰。这时冰和水共存，混合物保持 0 °C。再加冰也不会更凉。

冷水只有第二笔账：它从 0 °C 升温，仅此而已。所以结果是 19.7 °C。`,
    en: `Ice is a crystal: the water particles sit in fixed places and hold on to each other. When it [[schmelzen|melts]] these bonds are broken. That costs energy, just as it takes force to tear a chain apart. The energy supplied loosens the order – it does not make the particles faster. That is why the temperature stays at 0 °C as long as there is ice left.

The energy comes from the cola. It gives off heat and gets colder. Two items have to be paid: first the melting (334 J per gram of ice), then warming the meltwater from 0 °C to the final temperature.

How big the item "melting" is shows in a comparison: 20 g of ice take up 6680 J. With the same energy you can warm 20 g of water by about 80 K (6680 J : (20 g · 4.19 J/(g·K)) ≈ 80 K). So melting 1 g of ice "costs" as much as warming 1 g of water from 0 °C to almost 80 °C.

The cola can give off at most 300 g · 4.19 J/(g·K) · 25 K = 31,425 J before it reaches 0 °C. That melts 31,425 J : 334 J/g ≈ 94 g of ice – just under 5 cubes. With 5 cubes (100 g) it is no longer enough: the cola is "used up" at 0 °C and about 6 g of ice remain. Now ice and water float together and the mixture stays at 0 °C. More ice does not cool it further.

Cold water has only the second item: it warms up from 0 °C, nothing more. Hence the 19.7 °C.`
  },
  formula: {
    intro: {
      de: 'Die Energie zum Schmelzen ist proportional zur Masse des Eises: doppelt so viel Eis, doppelt so viel Energie. Der Faktor ist die spezifische Schmelzwärme L des Stoffes.',
      zh: '熔化所需的能量与冰的质量成正比：冰多一倍，能量也多一倍。比例系数是物质的比熔化热 L。',
      en: 'The energy for melting is proportional to the mass of the ice: twice as much ice, twice as much energy. The factor is the specific heat of fusion L of the substance.'
    },
    eq: 'Q = m · L',
    read: {
      de: 'Q gleich m mal L: Schmelzenergie gleich Masse mal spezifische Schmelzwärme.',
      zh: 'Q 等于 m 乘 L：熔化所需能量等于质量乘比熔化热。',
      en: 'Q equals m times L: melting energy equals mass times specific heat of fusion.'
    },
    symbols: [
      ['Q', { de: 'zugeführte Energie (Wärme) in Joule (J)', zh: '吸收的能量（热量），单位焦耳（J）', en: 'energy (heat) supplied in joules (J)' }],
      ['m', { de: 'Masse des Eises in Gramm (g) bzw. Kilogramm (kg)', zh: '冰的质量，单位克（g）或千克（kg）', en: 'mass of the ice in grams (g) or kilograms (kg)' }],
      ['L', { de: 'spezifische Schmelzwärme; für Eis 334 J/g = 334 kJ/kg', zh: '比熔化热；冰为 334 J/g = 334 kJ/kg', en: 'specific heat of fusion; for ice 334 J/g = 334 kJ/kg' }]
    ],
    example: {
      de: `Ein Würfel hat 20 g: Q = 20 g · 334 J/g = **6680 J**.

Vier Würfel: Q = 80 g · 334 J/g = 26 720 J. Die Cola gibt beim Abkühlen auf 0 °C höchstens 31 425 J ab, es bleiben also 31 425 J − 26 720 J = 4705 J übrig. Mit diesem Rest wird die gesamte Flüssigkeit – 300 g Cola und 80 g Schmelzwasser, zusammen 380 g – auf die Endtemperatur gebracht: 4705 J : (380 g · 4,19 J/(g·K)) ≈ **3 °C**. Das Labor zeigt dasselbe.

Mit Wasser statt Eis fällt der Schmelzposten weg. Die Cola gibt Wärme an die 80 g kaltes Wasser ab, bis beide gleich warm sind: T = (300 g · 25 °C) : 380 g ≈ **19,7 °C**.`,
      zh: `一块冰 20 g：Q = 20 g · 334 J/g = **6680 J**。

四块冰：Q = 80 g · 334 J/g = 26 720 J。可乐降到 0 °C 最多放出 31 425 J，所以还剩 31 425 J − 26 720 J = 4705 J。用这笔剩余的能量把全部液体——300 g 可乐加 80 g 融水，共 380 g——加热到最终温度：4705 J ÷ (380 g · 4.19 J/(g·K)) ≈ **3 °C**。实验室显示的也是这个值。

换成水就没有熔化这一项。可乐把热量传给 80 g 冷水，直到二者温度相同：T = (300 g · 25 °C) ÷ 380 g ≈ **19.7 °C**。`,
      en: `One cube has 20 g: Q = 20 g · 334 J/g = **6680 J**.

Four cubes: Q = 80 g · 334 J/g = 26,720 J. When cooling to 0 °C the cola gives off at most 31,425 J, so 31,425 J − 26,720 J = 4705 J are left. With this remainder all the liquid – 300 g of cola and 80 g of meltwater, 380 g together – is brought to the final temperature: 4705 J : (380 g · 4.19 J/(g·K)) ≈ **3 °C**. The lab shows the same.

With water instead of ice the melting item disappears. The cola gives heat to the 80 g of cold water until both are equally warm: T = (300 g · 25 °C) : 380 g ≈ **19.7 °C**.`
    },
    deeper: {
      de: 'Dieselbe Energie wird frei, wenn Wasser von 0 °C gefriert: Beim Erstarren gibt jedes Gramm 334 J ab. Schmelzen und Erstarren sind also umgekehrte Vorgänge mit demselben Energiebetrag. Das ist zugleich der Grund, warum die Temperatur beim Gefrieren eines Sees lange bei 0 °C bleibt.',
      zh: '水在 0 °C 凝固时释放同样多的能量：每克放出 334 J。熔化和凝固是相反的过程，能量数值相同。这也是为什么湖水结冰时温度会长时间停在 0 °C。',
      en: 'The same energy is released when water at 0 °C freezes: every gram gives off 334 J. Melting and freezing are opposite processes with the same amount of energy. That is also why the temperature stays at 0 °C for a long time while a lake freezes.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eis und Wasser von 0 °C kühlen gleich stark, beide sind ja gleich kalt.“', zh: '“冰和 0 °C 的水降温效果一样，它们温度相同。”', en: '"Ice and water at 0 °C cool equally, they are equally cold."' },
      fix: {
        de: 'Gleiche Temperatur heißt nicht gleicher Energieinhalt. Das Eis kann zusätzlich 334 J pro Gramm aufnehmen, bevor es überhaupt wärmer wird. Im Labor: 3 °C mit Eis gegen 19,7 °C mit Wasser.',
        zh: '温度相同不等于能量相同。冰在温度升高之前，每克还能再吸收 334 J。实验室里：用冰是 3 °C，用水是 19.7 °C。',
        en: 'The same temperature does not mean the same energy content. The ice can take up another 334 J per gram before it gets warmer at all. In the lab: 3 °C with ice versus 19.7 °C with water.'
      }
    },
    {
      claim: { de: '„Wenn man Eis von 0 °C Wärme zuführt, wird es sofort wärmer als 0 °C.“', zh: '“给 0 °C 的冰加热，它的温度马上就会超过 0 °C。”', en: '"If you heat ice at 0 °C, it immediately gets warmer than 0 °C."' },
      fix: {
        de: 'Solange noch Eis da ist, bleibt die Temperatur bei 0 °C; die Energie geht in das Lösen der Bindungen. Erst wenn alles geschmolzen ist, steigt die Temperatur.',
        zh: '只要还有冰，温度就保持 0 °C；能量用于破坏粒子间的结合。直到全部熔化，温度才会上升。',
        en: 'As long as ice is left, the temperature stays at 0 °C; the energy goes into breaking the bonds. Only when everything has melted does the temperature rise.'
      }
    },
    {
      claim: { de: '„Mehr Eis macht die Cola immer kälter.“', zh: '“冰越多，可乐总是越凉。”', en: '"More ice always makes the cola colder."' },
      fix: {
        de: 'Nur bis 0 °C. Ab 5 Würfeln bleibt Eis übrig, die Cola hat 0 °C, und weitere Würfel ändern nichts mehr an der Temperatur – sie schwimmen nur als Eis darin (bei 6 Würfeln 26 g).',
        zh: '只到 0 °C 为止。从 5 块开始会剩下冰，可乐是 0 °C，再多加冰块温度也不再变化——冰只是漂在里面（6 块时剩 26 g）。',
        en: 'Only down to 0 °C. From 5 cubes on, ice is left over, the cola is at 0 °C and further cubes no longer change the temperature – they just float in it as ice (26 g with 6 cubes).'
      }
    },
    {
      claim: { de: '„Das Eis schmilzt, weil es wärmer wird – das Schmelzen kostet keine Energie.“', zh: '“冰熔化只是因为变暖了，熔化本身不需要能量。”', en: '"The ice melts because it gets warmer – melting itself costs no energy."' },
      fix: {
        de: 'Schmelzen kostet viel Energie: 334 J je Gramm. Das ist so viel, wie 1 g Wasser braucht, um von 0 °C auf fast 80 °C zu kommen.',
        zh: '熔化需要很多能量：每克 334 J，相当于把 1 g 水从 0 °C 加热到近 80 °C 所需的能量。',
        en: 'Melting costs a lot of energy: 334 J per gram. That is as much as 1 g of water needs to go from 0 °C to almost 80 °C.'
      }
    }
  ],
  life: {
    de: `**Gekühlte Getränke:** Eiswürfel halten ein Getränk lange kalt, weil sie bei 0 °C beim Schmelzen viel Energie aufnehmen. Solange noch Eis im Glas schwimmt, bleibt das Getränk nahe 0 °C – sofern es nicht von außen stark erwärmt wird.

**Eis im Frühjahr:** Ein Schneehaufen schmilzt langsam, auch bei mildem Wetter. Jedes Gramm muss 334 J aufnehmen, und dieser Energiestrom aus der Umgebung ist begrenzt.

**Beregnung gegen Frost:** Wenn Obstbauern ihre Blüten bei Frost mit Wasser besprühen, gefriert das Wasser und gibt dabei pro Gramm 334 J frei. Das hält die Blüten in der Nähe von 0 °C.

Im nächsten Experiment, [[siedetemperatur|Siedetemperatur]] und Luftdruck, geht es um die nächste Zustandsänderung: vom Wasser zum Dampf.`,
    zh: `**冰镇饮料：** 冰块能让饮料保持凉爽很久，因为它们在 0 °C 熔化时吸收大量能量。只要杯里还有冰漂着，饮料就接近 0 °C——前提是外界没有强烈加热它。

**春天的积雪：** 一堆雪即使在温和的天气里也融得很慢。每克雪要吸收 334 J，而从环境流进来的能量是有限的。

**喷水防霜冻：** 果农在霜冻时向花蕾喷水，水结冰时每克放出 334 J，使花蕾保持在 0 °C 附近。

下一个实验[[siedetemperatur]]与气压，讲的是下一种物态变化：从水到水蒸气。`,
    en: `**Cooled drinks:** ice cubes keep a drink cold for a long time because they take up a lot of energy when melting at 0 °C. As long as ice is still floating in the glass, the drink stays close to 0 °C – provided it is not strongly heated from outside.

**Snow in spring:** a pile of snow melts slowly, even in mild weather. Every gram has to take up 334 J, and the flow of energy in from the surroundings is limited.

**Sprinkling against frost:** when fruit growers spray their blossoms with water during a frost, the water freezes and releases 334 J per gram. That keeps the blossoms near 0 °C.

The next experiment, [[siedetemperatur|boiling point]] and air pressure, is about the next change of state: from water to steam.`
  },
  quiz: [
    {
      q: { de: 'Wie viel Energie braucht man, um 50 g Eis von 0 °C zu schmelzen (L = 334 J/g)?', zh: '使 50 g 0 °C 的冰熔化需要多少能量（L = 334 J/g）？', en: 'How much energy is needed to melt 50 g of ice at 0 °C (L = 334 J/g)?' },
      options: [
        { de: '16,7 kJ', zh: '16.7 kJ', en: '16.7 kJ' },
        { de: '6,68 kJ', zh: '6.68 kJ', en: '6.68 kJ' },
        { de: '334 J', zh: '334 J', en: '334 J' },
        { de: '167 kJ', zh: '167 kJ', en: '167 kJ' }
      ],
      answer: 0,
      explain: { de: 'Q = m · L = 50 g · 334 J/g = 16 700 J = 16,7 kJ. 6,68 kJ wären 20 g.', zh: 'Q = m · L = 50 g · 334 J/g = 16 700 J = 16.7 kJ。6.68 kJ 对应的是 20 g。', en: 'Q = m · L = 50 g · 334 J/g = 16,700 J = 16.7 kJ. 6.68 kJ would be 20 g.' }
    },
    {
      q: { de: 'Mit der Energie, die 1 g Eis zum Schmelzen braucht (334 J), erwärmt man Wasser (4,19 J pro Gramm und Kelvin). Wie viel Wasser kann man damit um 1 K erwärmen?', zh: '1 g 冰熔化所需的能量（334 J）可以加热水（每克每开 4.19 J）。用它可以使多少克水升温 1 K？', en: 'The energy that 1 g of ice needs to melt (334 J) is used to warm water (4.19 J per gram and kelvin). How much water can it warm by 1 K?' },
      options: [
        { de: 'etwa 80 g', zh: '约 80 g', en: 'about 80 g' },
        { de: 'etwa 1 g', zh: '约 1 g', en: 'about 1 g' },
        { de: 'etwa 4 g', zh: '约 4 g', en: 'about 4 g' },
        { de: 'etwa 334 g', zh: '约 334 g', en: 'about 334 g' }
      ],
      answer: 0,
      explain: { de: '334 J : 4,19 J/(g·K) ≈ 80 g · K, also etwa 80 g um 1 K – oder 1 g um 80 K.', zh: '334 J ÷ 4.19 J/(g·K) ≈ 80 g·K，即约 80 g 水升温 1 K——或 1 g 水升温 80 K。', en: '334 J : 4.19 J/(g·K) ≈ 80 g·K, so about 80 g by 1 K – or 1 g by 80 K.' }
    },
    {
      q: { de: '300 g Cola von 25 °C, 8 Eiswürfel (je 20 g, 0 °C). Das Glas ist isoliert, Wärme tauscht nur die Cola mit dem Eis aus. Welche Temperatur stellt sich ein?', zh: '300 g、25 °C 的可乐，8 块冰（每块 20 g，0 °C）。杯子隔热，只有可乐与冰之间交换热量。最终温度是多少？', en: '300 g of cola at 25 °C, 8 ice cubes (20 g each, 0 °C). The glass is insulated; heat is exchanged only between the cola and the ice. Which temperature settles?' },
      options: [
        { de: '0 °C, es bleibt Eis übrig', zh: '0 °C，还剩下冰', en: '0 °C, ice is left over' },
        { de: '3 °C', zh: '3 °C', en: '3 °C' },
        { de: 'unter 0 °C', zh: '低于 0 °C', en: 'below 0 °C' },
        { de: '12,5 °C', zh: '12.5 °C', en: '12.5 °C' }
      ],
      answer: 0,
      explain: { de: '160 g Eis brauchen 53 440 J zum Schmelzen, die Cola kann aber nur 31 425 J abgeben. Es bleibt Eis, und die Mischung hat 0 °C. Kälter als 0 °C wird sie nicht, weil das Eis selbst schon 0 °C hat und die Cola nichts darunter kühlt.', zh: '160 g 冰熔化需要 53 440 J，可乐却最多只能放出 31 425 J。所以会剩下冰，混合物是 0 °C。不会低于 0 °C，因为冰本身已是 0 °C，可乐不会把它冷到 0 °C 以下。', en: '160 g of ice need 53,440 J to melt, but the cola can only give off 31,425 J. Ice is left, and the mixture is at 0 °C. It does not get colder than 0 °C, because the ice itself is already at 0 °C and the cola cannot cool it below that.' }
    }
  ],
  ledger: [
    { v: 334, calc: () => 334, note: 'heat of fusion J/g (sim LF)' },
    { v: 12.7, calc: () => (300 * 4.19 * 25 - 2 * 20 * 334) / (4.19 * (300 + 2 * 20)), note: 'mix T, 2 ice cubes (1 decimal)' },
    { v: 7.5, calc: () => (300 * 4.19 * 25 - 3 * 20 * 334) / (4.19 * (300 + 3 * 20)), note: 'mix T, 3 ice cubes' },
    { v: 3, calc: () => (300 * 4.19 * 25 - 4 * 20 * 334) / (4.19 * (300 + 4 * 20)), note: 'mix T, 4 ice cubes' },
    { v: 6, calc: () => 5 * 20 - 300 * 4.19 * 25 / 334, note: 'ice left with 5 cubes, g (rounded)' },
    { v: 26, calc: () => 6 * 20 - 300 * 4.19 * 25 / 334, note: 'ice left with 6 cubes, g (rounded)' },
    { v: 19.7, calc: () => 300 * 25 / (300 + 80), note: 'mix T with 80 g water at 0 °C' },
    { v: 17, calc: () => 19.7 - 3, note: 'difference water vs ice, K (≈)' },
    { v: 6680, calc: () => 20 * 334, note: 'melting 20 g ice, J' },
    { v: 80, calc: () => 6680 / (20 * 4.19), note: 'K warming of 20 g water by 6680 J (≈)' },
    { v: 31425, calc: () => 300 * 4.19 * 25, note: 'max heat from cola down to 0 °C, J' },
    { v: 94, calc: () => 31425 / 334, note: 'g ice melted by cola (≈)' },
    { v: 26720, calc: () => 80 * 334, note: 'melting 4 cubes, J' },
    { v: 4705, calc: () => 31425 - 26720, note: 'remainder after melting 4 cubes, J' },
    { v: 380, calc: () => 300 + 80, note: 'g liquid with 4 cubes' },
    { v: 16700, calc: () => 50 * 334, note: 'quiz 1: 50 g melting, J' },
    { v: 16.7, calc: () => 50 * 334 / 1000, note: 'quiz 1: kJ' },
    { v: 80, calc: () => 334 / 4.19, note: 'quiz 2: g water per 1 K (≈)' },
    { v: 160, calc: () => 8 * 20, note: 'quiz 3: g ice' },
    { v: 53440, calc: () => 160 * 334, note: 'quiz 3: J to melt 160 g' }
  ]
});
