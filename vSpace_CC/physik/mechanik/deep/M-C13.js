/* M-C13 · Wissen: Das Pumpspeicherkraftwerk / 抽水蓄能电站 / The pumped-storage power station */
Lab.deep({
  id: 'M-C13',
  lead: {
    de: 'Ein Pumpspeicherkraftwerk speichert elektrische Energie als [[lageenergie]] von Wasser: Überschüssiger Strom pumpt Wasser nach oben, bei Bedarf fließt es durch Turbinen wieder hinab. Die gespeicherte Energie berechnest du mit **E = m · g · h**.',
    zh: '抽水蓄能电站把电能储存为水的[[lageenergie]]：多余的电把水抽到高处，需要时水再流下来推动水轮机。储存的能量用 **E = m · g · h** 计算。',
    en: 'A pumped-storage power station stores electrical energy as the [[lageenergie]] of water: surplus electricity pumps water uphill, and when power is needed the water flows back down through turbines. You calculate the stored energy with **E = m · g · h**.'
  },
  seen: {
    de: `Im Labor siehst du zwei Becken: unten das Unterbecken, oben das Oberbecken. Du kannst die Höhe h (Fallhöhe) und das Wasservolumen V in Millionen m³ einstellen. Das Programm rechnet daraus die gespeicherte Energie in MWh aus.

Bei deiner Vorhersage ging es um 1 Mio. m³ Wasser. Das sind 1 000 000 000 kg, also 1 Million Tonnen. Du hast die Fallhöhe 200 m und 400 m eingestellt und abgelesen:

<table><tr><th>Fallhöhe h</th><th>gespeichert</th><th>kommt zurück (75 %)</th></tr><tr><td>200 m</td><td>545 MWh</td><td>409 MWh</td></tr><tr><td>400 m</td><td>1090 MWh</td><td>818 MWh</td></tr></table>

Doppelte Höhe – doppelte Energie, nicht vierfache. Bei gleicher Wassermenge ist die Energie **proportional** zur Höhe.

Danach solltest du ein Kraftwerk planen, das mindestens 1000 MWh speichert. Das geht zum Beispiel mit 1 Mio. m³ bei 400 m (1090 MWh) oder mit 2 Mio. m³ bei 200 m (1090 MWh). Es zählt nur das Produkt aus Wassermasse und Höhe: Ein höherer Berg braucht weniger Wasser.`,
    zh: `在实验里你看到两个水库：下面是下水库，上面是上水库。你可以调节落差 h 和水量 V（单位：百万 m³），程序据此算出储存的能量，单位是 MWh。

预测题里的水量是 100 万 m³，也就是 1 000 000 000 kg，即 100 万吨。你把落差调到 200 m 和 400 m，读到：

<table><tr><th>落差 h</th><th>储存的能量</th><th>可回收（75 %）</th></tr><tr><td>200 m</td><td>545 MWh</td><td>409 MWh</td></tr><tr><td>400 m</td><td>1090 MWh</td><td>818 MWh</td></tr></table>

高度加倍，能量加倍，而不是四倍。水量相同时，能量与高度**成正比**。

接着你要设计一座至少能储存 1000 MWh 的电站。例如 100 万 m³、400 m（1090 MWh），或者 200 万 m³、200 m（1090 MWh）都可以。起作用的只是水的质量与高度的乘积：山越高，需要的水就越少。`,
    en: `In the lab you see two reservoirs: the lower one at the bottom, the upper one on top. You can set the head h (height difference) and the water volume V in millions of m³. The program works out the stored energy in MWh.

Your prediction was about 1 million m³ of water. That is 1,000,000,000 kg, so 1 million tonnes. You set the head to 200 m and 400 m and read off:

<table><tr><th>head h</th><th>stored</th><th>comes back (75 %)</th></tr><tr><td>200 m</td><td>545 MWh</td><td>409 MWh</td></tr><tr><td>400 m</td><td>1090 MWh</td><td>818 MWh</td></tr></table>

Double the height – double the energy, not four times. For the same amount of water the energy is **proportional** to the height.

Then you planned a station that stores at least 1000 MWh. That works with, for example, 1 million m³ at 400 m (1090 MWh) or 2 million m³ at 200 m (1090 MWh). Only the product of water mass and height counts: a higher mountain needs less water.`
  },
  why: {
    de: `Wer einen schweren Gegenstand hochhebt, muss Arbeit verrichten. Diese Arbeit ist nicht verschwunden: Sie steckt jetzt als Lageenergie im Gegenstand. Lässt du ihn fallen, wird sie wieder frei. Bei Wasser ist das genauso – nur dass die Pumpen das Heben übernehmen.

Die Lageenergie hängt von drei Größen ab: von der Masse m, von der Höhe h und vom Ortsfaktor g. Verdoppelst du eine dieser Größen und lässt die anderen gleich, verdoppelt sich die Energie. Darum gleichen sich in der Planung Masse und Höhe aus: halbe Höhe, doppelte Wassermenge, gleiche Energie.

Warum braucht man so unvorstellbar viel Wasser? Weil eine Tonne Wasser auf 100 m Höhe nur etwa 0,27 kWh speichert – so viel, wie ein Wasserkocher mit 2000 W in gut acht Minuten verbraucht. Mechanische Energie ist im Vergleich zur elektrischen „dünn“. Erst die Million Tonnen macht aus der kleinen Zahl eine große.

Die Gesamtbilanz folgt dem Gesetz der [[energieerhaltung]]: Es geht keine Energie verloren, aber ein Teil wird in nutzlose Wärme umgewandelt. Beim Pumpen und beim Zurückfließen erwärmen sich Pumpen, Turbinen, Generatoren und Leitungen etwas, und das Wasser reibt in den Rohren. Im Labor kommen etwa 75 % der eingesetzten Energie zurück. Das ist der [[wirkungsgrad]] der ganzen Anlage: 0,75.

Der Sinn der Anlage liegt nicht darin, Energie zu gewinnen – sie verliert sogar ein Viertel. Der Sinn liegt in der **Zeit**: Strom aus Sonne und Wind fällt dann an, wenn es hell oder windig ist, nicht dann, wenn man ihn braucht. Das Wasser verschiebt die Energie von der Zeit des Überflusses in die Zeit des Mangels.`,
    zh: `把重物举高，需要做功。这份功并没有消失，而是作为势能储存在物体里。放手让它落下，能量又释放出来。水也一样，只不过举高的工作由水泵完成。

势能取决于三个量：质量 m、高度 h 和重力系数 g。其中一个量加倍、其他不变，能量就加倍。所以设计时质量和高度可以互相补偿：高度减半，水量加倍，能量不变。

为什么需要这么多水？因为一吨水在 100 m 高处只储存约 0.27 kWh——差不多是一个 2000 W 的电热水壶八分多钟用的电。与电能相比，机械能“很稀薄”。要靠上百万吨水，这个小数字才变得可观。

整体的能量账遵循[[energieerhaltung]]定律：能量不会丢失，但有一部分变成了无用的热。抽水和放水时，水泵、水轮机、发电机和输电线都会发热，水在管道里也有摩擦。实验里约 75 % 的投入能量能够回收，这就是整座电站的[[wirkungsgrad]]：0.75。

这种电站的意义不在于“生产”能量——它反而损失四分之一。意义在于**时间**：太阳能和风能在有光、有风时才出电，不一定在需要电的时候。水把能量从富余的时刻挪到短缺的时刻。`,
    en: `Lifting a heavy object takes work. That work has not vanished: it now sits in the object as potential energy. Let it fall and the energy is released again. Water is no different – except that pumps do the lifting.

Potential energy depends on three quantities: the mass m, the height h and the gravitational field strength g. Double one of them and keep the others, and the energy doubles. That is why mass and height can trade off in planning: half the height, double the water, same energy.

Why is such an enormous amount of water needed? Because a tonne of water at 100 m stores only about 0.27 kWh – roughly what a 2000 W kettle uses in just over eight minutes. Mechanical energy is "thin" compared with electrical energy. Only a million tonnes turn the small number into a large one.

The overall balance follows the law of [[energieerhaltung]]: no energy is lost, but part of it is turned into useless heat. While pumping and while flowing back, pumps, turbines, generators and cables warm up a little, and the water rubs in the pipes. In the lab about 75 % of the energy put in comes back. That is the [[wirkungsgrad]] of the whole station: 0.75.

The point of the station is not to gain energy – it even loses a quarter. The point is **time**: electricity from sun and wind arrives when it is bright or windy, not when it is needed. The water moves energy from the time of plenty to the time of shortage.`
  },
  formula: {
    intro: {
      de: 'Die Lageenergie des Wassers im Oberbecken gegenüber dem Unterbecken ist das Produkt aus drei Größen.',
      zh: '上水库的水相对于下水库的势能，是三个量的乘积。',
      en: 'The potential energy of the water in the upper reservoir relative to the lower one is the product of three quantities.'
    },
    eq: 'E = m · g · h',
    read: {
      de: 'Energie gleich Masse mal Ortsfaktor mal Höhe.',
      zh: '能量等于质量乘重力系数再乘高度。',
      en: 'energy equals mass times gravitational field strength times height.'
    },
    symbols: [
      ['E', { de: 'Lageenergie in Joule (J); 1 kWh = 3 600 000 J, 1 MWh = 3 600 000 000 J', zh: '势能，单位焦耳（J）；1 kWh = 3 600 000 J，1 MWh = 3 600 000 000 J', en: 'potential energy in joules (J); 1 kWh = 3,600,000 J, 1 MWh = 3,600,000,000 J' }],
      ['m', { de: 'Masse des Wassers in Kilogramm (kg); 1 m³ Wasser hat 1000 kg', zh: '水的质量，单位千克（kg）；1 m³ 水的质量是 1000 kg', en: 'mass of the water in kilograms (kg); 1 m³ of water has 1000 kg' }],
      ['g', { de: 'Ortsfaktor, hier 9,81 N/kg', zh: '重力系数，这里取 9.81 N/kg', en: 'gravitational field strength, here 9.81 N/kg' }],
      ['h', { de: 'Höhenunterschied (Fallhöhe) in Metern (m)', zh: '高度差（落差），单位米（m）', en: 'height difference (head) in metres (m)' }]
    ],
    example: {
      de: `Das Labor mit 1 Mio. m³ und h = 200 m:

m = 1 000 000 000 kg, also E = 1 000 000 000 kg · 9,81 N/kg · 200 m = 1 962 000 000 000 J.

Umrechnung: 1 962 000 000 000 J : 3 600 000 000 J/MWh = **545 MWh** – genau der Wert im Labor.

Bei h = 400 m ist die Höhe doppelt so groß, also kommt **1090 MWh** heraus. Mit dem Wirkungsgrad 0,75 gewinnst du davon wieder 0,75 · 1090 MWh ≈ 818 MWh zurück.

Wichtig: Rechne Masse in kg und Höhe in m, dann kommt die Energie in J heraus. Wer mit Tonnen oder Millionen m³ rechnet, ohne umzurechnen, liegt um Zehnerpotenzen daneben.`,
      zh: `实验里 100 万 m³、h = 200 m 的情形：

m = 1 000 000 000 kg，所以 E = 1 000 000 000 kg · 9.81 N/kg · 200 m = 1 962 000 000 000 J。

换算：1 962 000 000 000 J ÷ 3 600 000 000 J/MWh = **545 MWh**——与实验中的数值完全一致。

h = 400 m 时高度是两倍，所以结果是 **1090 MWh**。效率为 0.75 时，其中可回收 0.75 · 1090 MWh ≈ 818 MWh。

注意：质量要用 kg、高度要用 m，得到的能量才是 J。如果直接用吨或百万 m³ 代入而不换算，结果会差好几个数量级。`,
      en: `The lab with 1 million m³ and h = 200 m:

m = 1,000,000,000 kg, so E = 1,000,000,000 kg · 9.81 N/kg · 200 m = 1,962,000,000,000 J.

Converting: 1,962,000,000,000 J : 3,600,000,000 J/MWh = **545 MWh** – exactly the value in the lab.

At h = 400 m the height is twice as large, so the result is **1090 MWh**. With the efficiency 0.75 you get back 0.75 · 1090 MWh ≈ 818 MWh of it.

Important: use the mass in kg and the height in m, then the energy comes out in J. If you put in tonnes or millions of m³ without converting, you are off by powers of ten.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelte Höhe heißt vierfache Energie.“', zh: '“高度加倍，能量就变成四倍。”', en: '"Double the height means four times the energy."' },
      fix: {
        de: 'In E = m · g · h steht h nur einmal und ohne Quadrat. Doppelte Höhe ergibt doppelte Energie: 545 MWh bei 200 m, 1090 MWh bei 400 m. Vierfach wäre es nur, wenn h quadriert würde.',
        zh: 'E = m · g · h 中 h 只出现一次，没有平方。高度加倍，能量加倍：200 m 时 545 MWh，400 m 时 1090 MWh。只有 h 带平方时才会变成四倍。',
        en: 'In E = m · g · h the h appears once, without a square. Double the height gives double the energy: 545 MWh at 200 m, 1090 MWh at 400 m. It would be four times only if h were squared.'
      }
    },
    {
      claim: { de: '„Ein Pumpspeicherkraftwerk erzeugt Strom, also neue Energie.“', zh: '“抽水蓄能电站发电，就是产生了新的能量。”', en: '"A pumped-storage station produces electricity, so it creates new energy."' },
      fix: {
        de: 'Es erzeugt keine Energie, es speichert sie nur. Beim Hochpumpen wird Strom verbraucht, beim Zurückfließen kommt ein Teil wieder heraus: im Labor etwa 75 %. Die übrigen 25 % wandeln sich in Wärme um, sie gehen nicht „verloren“, sind aber nicht mehr nutzbar.',
        zh: '它并不产生能量，只是储存能量。抽水时消耗电，水流回来时再放出一部分：实验里约 75 %。其余 25 % 变成了热，并没有“消失”，只是不能再用。',
        en: 'It does not create energy, it only stores it. Pumping up uses electricity, and flowing back returns part of it: in the lab about 75 %. The other 25 % turns into heat – not "lost", but no longer usable.'
      }
    },
    {
      claim: { de: '„Das Wasser im Oberbecken hat nur dann Energie, wenn es fließt.“', zh: '“上水库的水只有在流动时才有能量。”', en: '"The water in the upper reservoir only has energy when it flows."' },
      fix: {
        de: 'Auch ruhendes Wasser oben hat Lageenergie, allein wegen seiner Höhe. Das ist ja der Speicher: Die Energie liegt bereit, bis die Schieber geöffnet werden. Erst beim Hinabfließen wird sie in Bewegungsenergie und dann im Generator in elektrische Energie umgewandelt.',
        zh: '静止在高处的水同样有势能，仅仅因为它所处的高度。这正是“储存”的意思：能量一直待命，直到阀门打开。水流下来时，势能才变成动能，再经发电机变成电能。',
        en: 'Water at rest up there also has potential energy, simply because of its height. That is the storage: the energy waits until the valves are opened. Only when the water flows down is it turned into kinetic energy and then, in the generator, into electrical energy.'
      }
    },
    {
      claim: { de: '„Eine Million Tonnen Wasser müssen doch riesige Energiemengen enthalten.“', zh: '“一百万吨水一定蕴含着巨大的能量。”', en: '"A million tonnes of water must contain huge amounts of energy."' },
      fix: {
        de: 'Die Zahl täuscht. Bei 400 m sind es 1090 MWh – ein Kraftwerk mit 1000 MW Leistung würde das in gut einer Stunde abgeben. Mechanische Speicher brauchen deshalb sehr große Massen und Höhen, um nur eine begrenzte Energie zu speichern.',
        zh: '这个数字有欺骗性。400 m 落差时是 1090 MWh——一座功率 1000 MW 的电站一个多小时就能输出这么多。所以机械储能需要非常大的质量和落差，才能储存有限的能量。',
        en: 'The number is misleading. At 400 m it is 1090 MWh – a station with a power of 1000 MW would deliver that in just over an hour. Mechanical storage therefore needs very large masses and heights to store only a limited amount of energy.'
      }
    }
  ],
  life: {
    de: `**Netz ausgleichen:** Mittags liefern Solaranlagen oft mehr Strom, als gerade verbraucht wird; abends ist es umgekehrt. Ein Pumpspeicherkraftwerk pumpt in der Überschusszeit hoch und erzeugt in der Mangelzeit wieder Strom. Es reagiert innerhalb weniger Minuten, wenn Bedarf entsteht.

**Landschaft und Gestein:** Man braucht zwei Becken mit großem Höhenunterschied – deshalb stehen solche Anlagen in Bergregionen. Je größer die Fallhöhe, desto weniger Wasser ist nötig, und desto kleiner können die Becken sein.

**Andere Speicher:** Ein Akku speichert Energie chemisch, ein Pumpspeicher mechanisch. Der Akku ist handlich, aber teuer; das Wasser ist billig, braucht aber Berge und Platz.

**Wie geht es weiter?** Im Pumpspeicherkraftwerk nutzt eine Turbine die Lageenergie des Wassers. Schon vor Jahrhunderten bauten Menschen etwas Ähnliches in klein: In der nächsten Lektion „Das Wasserrad“ siehst du, wie ein Wasserrad die Energie von herabfließendem Wasser in Drehbewegung umsetzt.`,
    zh: `**平衡电网：** 中午太阳能电站发的电常常多于当时的用电量，到了晚上则相反。抽水蓄能电站在富余时把水抽上去，在短缺时再发电。需要时它在几分钟内就能响应。

**地形与岩石：** 需要两个落差很大的水库，所以这类电站建在山区。落差越大，需要的水越少，水库也可以越小。

**其他储能方式：** 蓄电池以化学方式储能，抽水蓄能以机械方式储能。电池小巧但昂贵；水便宜，但需要山地和空间。

**接下来：** 抽水蓄能电站里由水轮机利用水的势能。几百年前，人们就造出了小型的类似装置：在下一课“水车”里，你会看到水车如何把流下的水的能量变成转动。`,
    en: `**Balancing the grid:** at noon solar plants often deliver more electricity than is being used; in the evening it is the other way round. A pumped-storage station pumps up in times of surplus and generates electricity again in times of shortage. When demand appears it responds within a few minutes.

**Landscape and rock:** you need two reservoirs with a large height difference – so such stations are built in mountain regions. The larger the head, the less water is needed and the smaller the reservoirs can be.

**Other storage:** a battery stores energy chemically, a pumped-storage station mechanically. The battery is handy but expensive; water is cheap but needs mountains and space.

**What comes next?** In a pumped-storage station a turbine uses the potential energy of the water. People built something similar on a small scale centuries ago: in the next lesson, "The water wheel", you will see how a water wheel turns the energy of flowing water into rotation.`
  },
  quiz: [
    {
      q: { de: 'Ein Speicherbecken fasst 2 Mio. m³ Wasser und liegt 100 m über dem Unterbecken (g = 9,81 N/kg, 1 m³ Wasser = 1000 kg). Wie viel Energie speichert es ungefähr?', zh: '一个蓄水池容纳 200 万 m³ 的水，位于下水库上方 100 m 处（g = 9.81 N/kg，1 m³ 水的质量为 1000 kg）。它大约储存多少能量？', en: 'A reservoir holds 2 million m³ of water and lies 100 m above the lower reservoir (g = 9.81 N/kg, 1 m³ of water = 1000 kg). Roughly how much energy does it store?' },
      options: [
        { de: '545 MWh', zh: '545 MWh', en: '545 MWh' },
        { de: '1090 MWh', zh: '1090 MWh', en: '1090 MWh' },
        { de: '273 MWh', zh: '273 MWh', en: '273 MWh' },
        { de: '5450 MWh', zh: '5450 MWh', en: '5450 MWh' }
      ],
      answer: 0,
      explain: { de: '2 Mio. m³ · 100 m ist dasselbe Produkt wie 1 Mio. m³ · 200 m. Das ergibt 545 MWh.', zh: '200 万 m³ · 100 m 与 100 万 m³ · 200 m 的乘积相同，结果是 545 MWh。', en: '2 million m³ · 100 m is the same product as 1 million m³ · 200 m. That gives 545 MWh.' }
    },
    {
      q: { de: 'Beim Hochpumpen werden 400 MWh Strom verbraucht. Das Kraftwerk hat insgesamt einen Wirkungsgrad von 75 %. Wie viel elektrische Energie liefert es beim vollständigen Zurückfließen des Wassers?', zh: '抽水时消耗了 400 MWh 的电。电站的总效率为 75 %。水完全流回时，它输出多少电能？', en: 'Pumping up uses 400 MWh of electricity. The station has an overall efficiency of 75 %. How much electrical energy does it deliver when all the water has flowed back?' },
      options: [
        { de: '300 MWh', zh: '300 MWh', en: '300 MWh' },
        { de: '400 MWh', zh: '400 MWh', en: '400 MWh' },
        { de: '100 MWh', zh: '100 MWh', en: '100 MWh' },
        { de: '533 MWh', zh: '533 MWh', en: '533 MWh' }
      ],
      answer: 0,
      explain: { de: '75 % von 400 MWh = 0,75 · 400 MWh = 300 MWh. Die übrigen 100 MWh werden in Wärme umgewandelt.', zh: '400 MWh 的 75 % = 0.75 · 400 MWh = 300 MWh。其余 100 MWh 变成了热。', en: '75 % of 400 MWh = 0.75 · 400 MWh = 300 MWh. The other 100 MWh are turned into heat.' }
    },
    {
      q: { de: 'Dieselbe Wassermenge wird einmal 300 m und einmal 150 m hoch gepumpt. Wie verhalten sich die gespeicherten Energien (g gleich)?', zh: '同样多的水，一次抽高 300 m，一次抽高 150 m。储存的能量之比是多少（g 相同）？', en: 'The same amount of water is pumped up once 300 m and once 150 m. How do the stored energies compare (g the same)?' },
      options: [
        { de: '300 m: doppelt so viel wie bei 150 m', zh: '300 m 时的能量是 150 m 时的两倍', en: '300 m: twice as much as at 150 m' },
        { de: '300 m: viermal so viel wie bei 150 m', zh: '300 m 时的能量是 150 m 时的四倍', en: '300 m: four times as much as at 150 m' },
        { de: 'beide gleich viel', zh: '两者一样多', en: 'both the same' }
      ],
      answer: 0,
      explain: { de: 'E ist proportional zu h bei gleicher Masse: 300 m ist das Doppelte von 150 m, also ist die Energie doppelt so groß.', zh: '质量相同时 E 与 h 成正比：300 m 是 150 m 的两倍，所以能量也是两倍。', en: 'With the same mass E is proportional to h: 300 m is twice 150 m, so the energy is twice as large.' }
    }
  ],
  ledger: [
    { v: 1000000000, calc: () => 1e6 * 1000, note: '1 million m³ of water in kg' },
    { v: 545, calc: () => 1e9 * 9.81 * 200 / 3.6e9, note: 'E at h = 200 m, V = 1 million m³ in MWh' },
    { v: 1090, calc: () => 1e9 * 9.81 * 400 / 3.6e9, note: 'E at h = 400 m in MWh' },
    { v: 409, calc: () => Math.round(1e9 * 9.81 * 200 / 3.6e9 * 0.75), note: '75 % of 545 MWh, rounded as sim' },
    { v: 818, calc: () => Math.round(1e9 * 9.81 * 400 / 3.6e9 * 0.75), note: '75 % of 1090 MWh, rounded as sim' },
    { v: 1962000000000, calc: () => 1e9 * 9.81 * 200, note: 'E in J at 200 m' },
    { v: 3600000000, calc: () => 3.6e9, note: '1 MWh in J' },
    { v: 3600000, calc: () => 3.6e6, note: '1 kWh in J' },
    { v: 0.27, calc: () => 1000 * 9.81 * 100 / 3.6e6, note: 'E of 1 t at 100 m in kWh' },
    { v: 545, calc: () => 2e9 * 9.81 * 100 / 3.6e9, note: 'quiz 1: 2 million m³ at 100 m' },
    { v: 1090, calc: () => 2e9 * 9.81 * 200 / 3.6e9, note: 'E at 2 million m³, 200 m' },
    { v: 300, calc: () => 0.75 * 400, note: 'quiz 2' },
    { v: 100, calc: () => 400 - 0.75 * 400, note: 'quiz 2: heat' },
    { v: 533, calc: () => Math.round(400 / 0.75), note: 'quiz 2 wrong option' },
    { v: 2000, calc: () => 2000, note: 'kettle power in W (given)' },
    { v: 8, calc: () => Math.floor(0.27278 * 1000 / 2000 * 60), note: 'minutes a 2000 W kettle needs for 0.27 kWh (8.2)' },
    { v: 5450, calc: () => 10 * 545, note: 'quiz 1 wrong option' },
    { v: 273, calc: () => Math.round(545 / 2), note: 'quiz 1 wrong option' }
  ]
});
