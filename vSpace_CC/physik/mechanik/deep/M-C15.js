/* M-C15 · Wissen: Das Wasserrad / 水车 / The water wheel */
Lab.deep({
  id: 'M-C15',
  lead: {
    de: 'Ein oberschlächtiges Wasserrad holt sich seine Energie aus der [[lageenergie|Lageenergie]] des Wassers: Das Wasser sinkt mit dem Rad um die Fallhöhe H nach unten. Die [[leistung|Leistung]] wächst mit dem Wasserstrom **und** mit der Fallhöhe, und das Rad nutzt davon etwa 70 %: **P = 0,7 · m · g · H** (m = Wassermasse pro Sekunde).',
    zh: '上射式水车的能量来自水的[[lageenergie]]：水随水车下降落差 H。[[leistung]]随水流量增大，也随落差增大，水车能利用其中约 70%：**P = 0.7 · m · g · H**（m 为每秒的水的质量）。',
    en: 'An overshot water wheel gets its energy from the [[lageenergie|potential energy]] of the water: the water sinks with the wheel through the fall height H. The [[leistung|power]] grows with the flow **and** with the fall height, and the wheel uses about 70 % of it: **P = 0.7 · m · g · H** (m = mass of water per second).'
  },
  seen: {
    de: `Im Labor siehst du ein Wasserrad, über dem eine Rinne das Wasser einfüllt. Der Regler **Q** stellt den Wasserstrom in Litern pro Sekunde ein, der Regler **H** die Fallhöhe in Metern. Über dem Rad steht die Leistung in kW.

Am Anfang war Q = 200 L/s und H = 3 m. Das sind 200 kg Wasser pro Sekunde, denn 1 Liter Wasser hat 1 kg. Das Rad leistet dann **4,12 kW**; auf einen ganzen Tag gerechnet sind das 99 kWh.

Dann solltest du vorhersagen, was bei doppelter Fallhöhe passiert: Bei H = 6 m und gleichem Q sind es **8,24 kW** – genau das Doppelte, nicht das Vierfache.

Danach hast du zwei Aufgaben gelöst. Erst blieb H = 3 m, und du hast Q in 50-L/s-Schritten erhöht:

<table><tr><th>Q</th><th>H</th><th>P</th></tr><tr><td>200 L/s</td><td>3 m</td><td>4,12 kW</td></tr><tr><td>250 L/s</td><td>3 m</td><td>5,15 kW</td></tr></table>

250 L/s sind die erste Stufe über 5 kW, 200 L/s reichen nicht. Dann blieb Q = 100 L/s, und du hast H in 0,5-m-Schritten erhöht: Bei 2,5 m sind es nur 1,72 kW, bei **3 m** erst 2,06 kW – damit sind die 2 kW erreicht. Bei nur 1 m Fallhöhe liefert dasselbe Rad gerade einmal 0,69 kW.

Im Diagramm der Leistung über dem Wasserstrom ist die Kurve für eine feste Fallhöhe eine Gerade durch den Nullpunkt, und dein Messpunkt wandert auf ihr: doppelter Wasserstrom, doppelte Leistung.`,
    zh: `在实验室里你看到一个水车，水槽把水倒到水车上方。调节器 **Q** 设置水流量（单位：升每秒），调节器 **H** 设置落差（单位：米）。水车上方显示功率，单位 kW。

一开始 Q = 200 L/s，H = 3 m。也就是每秒 200 kg 水，因为 1 升水的质量是 1 kg。这时水车的功率是 **4.12 kW**；按一整天计算是 99 kWh。

接着你要预测落差加倍会怎样：H = 6 m、Q 不变时是 **8.24 kW**——正好是两倍，而不是四倍。

然后你做了两个任务。第一个任务中 H 保持 3 m，Q 每次增加 50 L/s：

<table><tr><th>Q</th><th>H</th><th>P</th></tr><tr><td>200 L/s</td><td>3 m</td><td>4.12 kW</td></tr><tr><td>250 L/s</td><td>3 m</td><td>5.15 kW</td></tr></table>

250 L/s 是第一个超过 5 kW 的档位，200 L/s 不够。第二个任务中 Q 保持 100 L/s，H 每次增加 0.5 m：2.5 m 时只有 1.72 kW，**3 m** 时才有 2.06 kW——达到了 2 kW。落差只有 1 m 时，同一个水车只有 0.69 kW。

在功率与水流量的图中，落差固定时曲线是一条过原点的直线，你的测量点沿着它移动：水流量加倍，功率加倍。`,
    en: `In the lab you see a water wheel with a channel filling water in from above. The slider **Q** sets the flow in litres per second, the slider **H** the fall height in metres. Above the wheel the power is shown in kW.

At the start Q was 200 L/s and H = 3 m. That is 200 kg of water per second, because 1 litre of water has a mass of 1 kg. The wheel then delivers **4.12 kW**; over a whole day that is 99 kWh.

Then you had to predict what happens when the fall height is doubled: at H = 6 m and the same Q it is **8.24 kW** – exactly double, not four times.

After that you solved two tasks. First H stayed at 3 m and you raised Q in steps of 50 L/s:

<table><tr><th>Q</th><th>H</th><th>P</th></tr><tr><td>200 L/s</td><td>3 m</td><td>4.12 kW</td></tr><tr><td>250 L/s</td><td>3 m</td><td>5.15 kW</td></tr></table>

250 L/s is the first step above 5 kW; 200 L/s is not enough. Then Q stayed at 100 L/s and you raised H in steps of 0.5 m: at 2.5 m it is only 1.72 kW, at **3 m** just 2.06 kW – so 2 kW is reached. With a fall height of only 1 m the same wheel gives just 0.69 kW.

In the diagram of power against flow, the curve for a fixed fall height is a straight line through the origin, and your measuring point moves along it: double the flow, double the power.`
  },
  why: {
    de: `Wasser oben hat Lageenergie, so wie ein Stein auf dem Tisch. Fällt eine Masse m um die Höhe H, gibt sie die Energie **m · g · H** ab. Beim Wasserrad fließt ständig neues Wasser nach. Deshalb rechnest du mit der Masse, die **pro Sekunde** ankommt: Das ergibt Energie pro Sekunde, also Leistung.

Warum doppelte Fallhöhe nur doppelte Leistung bringt, nicht vierfache: In der Formel steht H nur **einmal** – zweimal so hoch fallen heißt zweimal so viel Energie pro Kilogramm. Dasselbe gilt für den Wasserstrom: Doppelt so viele Kilogramm pro Sekunde bringen doppelt so viel Energie pro Sekunde. Man sagt: Die Leistung ist **proportional** zu Q und zu H.

Das Wasser fällt dabei nicht frei, sondern sitzt in den Kammern des Rades und sinkt langsam mit ihm nach unten. Es drückt mit seinem Gewicht auf das Rad, und das Rad dreht sich. Unten läuft das Wasser aus den Kammern.

Wieso nutzt das Rad nur etwa 70 %? Energie geht nie verloren, aber nicht alles kommt als Drehung an: Ein Teil wird in den Lagern und im Getriebe durch Reibung zu Wärme, etwas Wasser spritzt oder läuft schon früh aus den Kammern, und das ablaufende Wasser trägt noch Bewegungsenergie davon. Das Verhältnis von nutzbarer Leistung zu eingesetzter Leistung heißt [[wirkungsgrad|Wirkungsgrad]] η. In der Simulation ist er fest auf 0,7 gesetzt.

Ein Vergleich: Ein Rucksack mit Wasserflaschen, den du eine Treppe hinunterträgst, hat oben mehr Lageenergie als unten – und je mehr Flaschen und je höher die Treppe, desto mehr Lageenergie geben die Flaschen auf dem Weg nach unten ab.`,
    zh: `高处的水有势能，就像桌上的石头。质量 m 下降高度 H 时，放出的能量是 **m · g · H**。水车处不断有新的水流来，所以要用**每秒**到达的质量来计算：得到每秒的能量，也就是功率。

为什么落差加倍只让功率加倍，而不是四倍：公式中 H 只出现**一次**——下落得高一倍，每千克水放出的能量就多一倍。水流量也一样：每秒多一倍的千克数，每秒的能量也多一倍。我们说：功率与 Q 和 H **成正比**。

水并不是自由下落，而是待在水车的水斗里，慢慢随水车下降。它的重力压着水车，水车就转动起来。到了下方，水从水斗里流出。

为什么水车只能利用约 70%？能量从不消失，但并非全部变成转动：一部分在轴承和传动装置中因摩擦变成热，有些水过早溅出或漏出水斗，流走的水还带走一部分动能。可用功率与投入功率之比叫作[[wirkungsgrad]] η。在模拟中它固定为 0.7。

打个比方：你背着一包水瓶走下楼梯，在楼上比在楼下有更多势能——瓶子越多、楼梯越高，瓶子在下楼途中放出的势能就越多。`,
    en: `Water up high has potential energy, like a stone on a table. When a mass m falls through a height H, it gives up the energy **m · g · H**. At a water wheel new water keeps arriving. So you calculate with the mass that arrives **per second**: that gives energy per second, which is power.

Why double the fall height gives only double the power, not four times: in the formula H appears only **once** – falling twice as far means twice as much energy per kilogram. The same is true for the flow: twice as many kilograms per second bring twice as much energy per second. We say: the power is **proportional** to Q and to H.

The water does not fall freely; it sits in the buckets of the wheel and sinks slowly with it. It presses on the wheel with its weight, and the wheel turns. At the bottom the water runs out of the buckets.

Why does the wheel use only about 70 %? Energy is never lost, but not all of it arrives as rotation: part of it becomes heat by friction in the bearings and gears, some water splashes or runs out of the buckets too early, and the outflowing water still carries away some kinetic energy. The ratio of useful power to power put in is called [[wirkungsgrad|efficiency]] η. In the simulation it is fixed at 0.7.

A comparison: if you carry a backpack of water bottles down a staircase, it has more potential energy at the top than at the bottom – and the more bottles and the higher the stairs, the more potential energy the bottles give up on the way down.`
  },
  formula: {
    intro: {
      de: 'Jede Sekunde sinkt die Wassermasse m um H. Die abgegebene Lageenergie pro Sekunde ist die Leistung des Wassers; das Rad nutzt den Anteil η davon.',
      zh: '每秒有质量为 m 的水下降 H。每秒放出的势能就是水的功率；水车利用其中的 η 倍。',
      en: 'Every second the mass of water m sinks through H. The potential energy given up per second is the power of the water; the wheel uses the fraction η of it.'
    },
    eq: 'P = η · m · g · H',
    read: {
      de: 'Leistung gleich Wirkungsgrad mal Wassermasse pro Sekunde mal Ortsfaktor mal Fallhöhe.',
      zh: '功率等于效率乘以每秒的水的质量，再乘以重力系数，再乘以落差。',
      en: 'power equals efficiency times mass of water per second times gravitational field strength times fall height.'
    },
    symbols: [
      ['P', { de: 'Leistung in Watt (W); 1 kW = 1000 W', zh: '功率，单位瓦特（W）；1 kW = 1000 W', en: 'power in watts (W); 1 kW = 1000 W' }],
      ['η', { de: 'Wirkungsgrad, hier 0,7 (ohne Einheit)', zh: '效率，这里为 0.7（无单位）', en: 'efficiency, here 0.7 (no unit)' }],
      ['m', { de: 'Wassermasse pro Sekunde in kg/s; bei Wasser ist sie in kg/s gleich Q in L/s', zh: '每秒的水的质量，单位 kg/s；对水来说，以 kg/s 为单位的数值等于以 L/s 为单位的 Q', en: 'mass of water per second in kg/s; for water it equals Q in L/s in value' }],
      ['g', { de: 'Ortsfaktor, 9,81 N/kg', zh: '重力系数，9.81 N/kg', en: 'gravitational field strength, 9.81 N/kg' }],
      ['H', { de: 'Fallhöhe in Metern (m)', zh: '落差，单位米（m）', en: 'fall height in metres (m)' }]
    ],
    example: {
      de: `Q = 200 L/s und H = 3 m, also m = 200 kg/s:

P = 0,7 · 200 kg/s · 9,81 N/kg · 3 m = 4120 W ≈ **4,12 kW** – die Zahl aus dem Labor.

Ohne Verluste (η = 1) wären es 200 · 9,81 · 3 W = 5886 W ≈ 5,89 kW. Das Rad nutzt davon 0,7 · 5,89 kW = 4,12 kW.

Und die Energie: Läuft das Rad einen Tag (24 h), liefert es E = P · t = 4,12 kW · 24 h ≈ **99 kWh**.`,
      zh: `Q = 200 L/s，H = 3 m，所以 m = 200 kg/s：

P = 0.7 · 200 kg/s · 9.81 N/kg · 3 m = 4120 W ≈ **4.12 kW**——和实验室里的数字一致。

没有损失（η = 1）时是 200 · 9.81 · 3 W = 5886 W ≈ 5.89 kW。水车利用其中的 0.7 · 5.89 kW = 4.12 kW。

再算能量：水车运转一天（24 h），提供 E = P · t = 4.12 kW · 24 h ≈ **99 kWh**。`,
      en: `Q = 200 L/s and H = 3 m, so m = 200 kg/s:

P = 0.7 · 200 kg/s · 9.81 N/kg · 3 m = 4120 W ≈ **4.12 kW** – the number from the lab.

Without losses (η = 1) it would be 200 · 9.81 · 3 W = 5886 W ≈ 5.89 kW. The wheel uses 0.7 · 5.89 kW = 4.12 kW of it.

And the energy: if the wheel runs for a day (24 h), it supplies E = P · t = 4.12 kW · 24 h ≈ **99 kWh**.`
    },
    deeper: {
      de: 'Warum ist m in kg/s dasselbe wie Q in L/s? Ein Kubikmeter Wasser hat 1000 kg und fasst 1000 Liter, also ist 1 L = 1 kg. Rechnet man mit Q in m³/s, kommt die Dichte dazu: m = 1000 kg/m³ · Q. Für Q = 0,2 m³/s ergibt das wieder 200 kg/s.',
      zh: '为什么以 kg/s 为单位的 m 和以 L/s 为单位的 Q 数值相同？1 立方米水的质量是 1000 kg，容积是 1000 升，所以 1 L = 1 kg。如果用 m³/s 作为 Q 的单位，就要乘上密度：m = 1000 kg/m³ · Q。Q = 0.2 m³/s 时，同样得到 200 kg/s。',
      en: 'Why is m in kg/s the same number as Q in L/s? One cubic metre of water has 1000 kg and holds 1000 litres, so 1 L = 1 kg. If Q is in m³/s, the density comes in: m = 1000 kg/m³ · Q. For Q = 0.2 m³/s that again gives 200 kg/s.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelte Fallhöhe bringt vierfache Leistung.“', zh: '“落差加倍，功率变为四倍。”', en: '"Double the fall height gives four times the power."' },
      fix: {
        de: 'In P = η · m · g · H steht H nur einmal, nicht im Quadrat. Bei 200 L/s sind es bei 3 m 4,12 kW und bei 6 m 8,24 kW – genau das Doppelte. Ein Quadrat kommt bei der Bewegungsenergie vor (v²), aber nicht hier.',
        zh: 'P = η · m · g · H 中 H 只出现一次，不是平方。Q = 200 L/s 时，3 m 为 4.12 kW，6 m 为 8.24 kW——正好是两倍。平方出现在动能里（v²），这里没有。',
        en: 'In P = η · m · g · H the H appears only once, not squared. At 200 L/s it is 4.12 kW at 3 m and 8.24 kW at 6 m – exactly double. A square appears in kinetic energy (v²), but not here.'
      }
    },
    {
      claim: { de: '„Das Wasserrad erzeugt Energie aus dem Wasser.“', zh: '“水车是从水里“制造”出能量的。”', en: '"The water wheel creates energy from the water."' },
      fix: {
        de: 'Energie wird nicht erzeugt, nur umgewandelt: Lageenergie des Wassers wird zu Bewegungsenergie des Rades. Das Wasser ist unten genauso viel wie oben – es hat nur Höhe verloren, und diese Lageenergie steckt jetzt im Rad (und zu einem Teil in Wärme).',
        zh: '能量不是“制造”出来的，只是被转化：水的势能变成水车的动能。水在下面和上面一样多（水量不变），只是高度降低了；这部分势能现在在水车里（一部分变成了热）。',
        en: 'Energy is not created, only converted: the potential energy of the water becomes kinetic energy of the wheel. There is as much water at the bottom as at the top – it has only lost height, and that energy is now in the wheel (and partly in heat).'
      }
    },
    {
      claim: { de: '„Die 70 % sind das Wasser, das verloren geht.“', zh: '“那 70% 指的是损失掉的水。”', en: '"The 70 % is the water that is lost."' },
      fix: {
        de: '0,7 ist der Wirkungsgrad: 70 % der Lageenergie kommen als nutzbare Leistung an, 30 % gehen als Wärme und Restbewegung des Wassers verloren. Mit der Wassermenge hat die Zahl nichts zu tun.',
        zh: '0.7 是效率：70% 的势能变成可用功率，30% 以热和水的剩余运动形式损失。这个数字与水量无关。',
        en: '0.7 is the efficiency: 70 % of the potential energy arrives as useful power, 30 % is lost as heat and leftover motion of the water. The number has nothing to do with the amount of water.'
      }
    },
    {
      claim: { de: '„Ein Rad mit 4 kW liefert pro Tag 4 kWh.“', zh: '“4 kW 的水车每天提供 4 kWh。”', en: '"A wheel with 4 kW supplies 4 kWh per day."' },
      fix: {
        de: 'kW ist eine Leistung, kWh eine Energie. Energie = Leistung · Zeit: Läuft das Rad 24 h lang durch, sind es 4 kW · 24 h = 96 kWh.',
        zh: 'kW 是功率，kWh 是能量。能量 = 功率 · 时间：水车连续运转 24 h，就是 4 kW · 24 h = 96 kWh。',
        en: 'kW is a power, kWh is an energy. Energy = power · time: if the wheel runs through 24 h, that is 4 kW · 24 h = 96 kWh.'
      }
    }
  ],
  life: {
    de: `**Mühlen:** Über Jahrhunderte trieben Wasserräder Getreidemühlen, Sägewerke und Hammerwerke an. Wer wenig Wasser, aber ein Gefälle hatte, baute ein oberschlächtiges Rad und leitete das Wasser in einer Rinne hoch über das Rad – genau das, was dein 100-L/s-Bach in der Aufgabe brauchte: Fallhöhe statt Wassermenge.

**Unterschlächtige Räder:** Bei flachen Flüssen fehlt die Höhe. Dort schiebt das fließende Wasser unten gegen die Schaufeln; dieses Rad nutzt hauptsächlich die Bewegungsenergie des Wassers.

**Moderne Wasserkraft:** Heutige Wasserkraftwerke ersetzen das Rad durch Turbinen, die den Wasserstrom besser nutzen. Prinzip und Rechnung bleiben: Leistung ≈ Wirkungsgrad · Wassermasse pro Sekunde · g · Fallhöhe. Deshalb baut man Staumauern – sie schaffen Fallhöhe.

**Energie pro Tag:** Mit E = P · t kannst du abschätzen, was ein Kraftwerk liefert. Ein Rad mit 4 kW, das einen Tag lang läuft, liefert 96 kWh.

Im nächsten Experiment, **„Auftrieb und Schwimmen“**, bleibst du beim Wasser, fragst aber nicht mehr, wie es Energie abgibt, sondern warum ein Schiff darauf nicht untergeht.`,
    zh: `**磨坊：** 几百年来，水车驱动着磨粉坊、锯木厂和锻锤。水量小、但有落差的地方，人们就建上射式水车，用水槽把水引到水车上方很高的地方——正是你任务中 100 L/s 的小溪所需要的：靠落差来弥补水量。

**下射式水车：** 在平缓的河流上没有落差。那里流动的水在下方推动叶片；这种水车主要利用水的动能。

**现代水电：** 今天的水电站用涡轮机代替水车，更好地利用水流。原理和计算不变：功率 ≈ 效率 · 每秒的水的质量 · g · 落差。所以人们要修拦河坝——它创造落差。

**每天的能量：** 用 E = P · t 可以估算一个电站的产出。一个 4 kW 的水车运转一天，提供 96 kWh。

在下一个实验**“浮力与沉浮”**中，你仍然和水打交道，但问的不再是水如何放出能量，而是船为什么不会沉下去。`,
    en: `**Mills:** For centuries water wheels drove grain mills, sawmills and hammer works. Where there was little water but a slope, people built an overshot wheel and led the water in a channel high over the wheel – exactly what your 100 L/s stream needed in the task: fall height instead of amount of water.

**Undershot wheels:** On flat rivers the height is missing. There the flowing water pushes against the paddles at the bottom; this wheel mainly uses the kinetic energy of the water.

**Modern hydropower:** Today's hydroelectric plants replace the wheel with turbines that use the flow better. The principle and the calculation stay: power ≈ efficiency · mass of water per second · g · fall height. That is why dams are built – they create fall height.

**Energy per day:** With E = P · t you can estimate what a power plant supplies. A wheel of 4 kW running for a day supplies 96 kWh.

In the next experiment, **"Buoyancy and floating"**, you stay with water, but you no longer ask how it gives up energy – you ask why a ship does not sink in it.`
  },
  quiz: [
    {
      q: {
        de: 'Ein Wasserrad mit dem Wirkungsgrad 0,7 bekommt 120 L Wasser pro Sekunde, die Fallhöhe beträgt 5 m (g = 9,81 N/kg, 1 L Wasser = 1 kg). Welche Leistung hat das Rad?',
        zh: '一个效率为 0.7 的水车，每秒得到 120 L 水，落差为 5 m（g = 9.81 N/kg，1 L 水 = 1 kg）。水车的功率是多少？',
        en: 'A water wheel with efficiency 0.7 gets 120 L of water per second, the fall height is 5 m (g = 9.81 N/kg, 1 L of water = 1 kg). What is the power of the wheel?'
      },
      options: [
        { de: 'etwa 4,12 kW', zh: '约 4.12 kW', en: 'about 4.12 kW' },
        { de: 'etwa 5,89 kW', zh: '约 5.89 kW', en: 'about 5.89 kW' },
        { de: 'etwa 600 kW', zh: '约 600 kW', en: 'about 600 kW' }
      ],
      answer: 0,
      explain: {
        de: 'P = 0,7 · 120 kg/s · 9,81 N/kg · 5 m = 4120 W ≈ 4,12 kW. Die 5,89 kW ergeben sich, wenn man den Wirkungsgrad vergisst.',
        zh: 'P = 0.7 · 120 kg/s · 9.81 N/kg · 5 m = 4120 W ≈ 4.12 kW。忘了效率就会得到 5.89 kW。',
        en: 'P = 0.7 · 120 kg/s · 9.81 N/kg · 5 m = 4120 W ≈ 4.12 kW. You get 5.89 kW if you forget the efficiency.'
      }
    },
    {
      q: {
        de: 'Bei einem Wasserrad (gleicher Wirkungsgrad) wird der Wasserstrom halbiert und gleichzeitig die Fallhöhe verdoppelt. Was passiert mit der Leistung?',
        zh: '对一个水车（效率不变），把水流量减半，同时把落差加倍。功率会怎样？',
        en: 'For a water wheel (same efficiency) the flow is halved and at the same time the fall height is doubled. What happens to the power?'
      },
      options: [
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie vervierfacht sich.', zh: '变为四倍。', en: 'It quadruples.' }
      ],
      answer: 0,
      explain: {
        de: 'P ist proportional zu Q · H. Der Faktor ½ vom Wasserstrom und der Faktor 2 von der Fallhöhe heben sich auf: ½ · 2 = 1.',
        zh: 'P 与 Q · H 成正比。水流量的因子 ½ 和落差的因子 2 相互抵消：½ · 2 = 1。',
        en: 'P is proportional to Q · H. The factor ½ from the flow and the factor 2 from the fall height cancel: ½ · 2 = 1.'
      }
    },
    {
      q: {
        de: 'Ein Wasserrad liefert 2 kW und läuft 10 Stunden lang gleichmäßig. Wie viel Energie liefert es in dieser Zeit?',
        zh: '一个水车功率为 2 kW，均匀运转 10 小时。这段时间里它提供多少能量？',
        en: 'A water wheel delivers 2 kW and runs steadily for 10 hours. How much energy does it supply in that time?'
      },
      options: [
        { de: '20 kWh', zh: '20 kWh', en: '20 kWh' },
        { de: '2 kWh', zh: '2 kWh', en: '2 kWh' },
        { de: '5 kWh', zh: '5 kWh', en: '5 kWh' },
        { de: '12 kWh', zh: '12 kWh', en: '12 kWh' }
      ],
      answer: 0,
      explain: {
        de: 'E = P · t = 2 kW · 10 h = 20 kWh. 5 kWh käme von 10 h geteilt durch 2.',
        zh: 'E = P · t = 2 kW · 10 h = 20 kWh。5 kWh 是把 10 h 除以 2 得到的，是错的。',
        en: 'E = P · t = 2 kW · 10 h = 20 kWh. 5 kWh would come from dividing 10 h by 2.'
      }
    }
  ],
  ledger: [
    { v: 200, calc: () => 200, note: 'Q at start in L/s = kg/s' },
    { v: 4.12, calc: () => 0.7 * 200 * 9.81 * 3 / 1000, note: 'P at Q=200, H=3 in kW' },
    { v: 99, calc: () => Math.round(0.7 * 200 * 9.81 * 3 / 1000 * 24), note: 'kWh per day at 4.12 kW (sim rounds)' },
    { v: 8.24, calc: () => 0.7 * 200 * 9.81 * 6 / 1000, note: 'P at Q=200, H=6 in kW' },
    { v: 5.15, calc: () => 0.7 * 250 * 9.81 * 3 / 1000, note: 'P at Q=250, H=3' },
    { v: 1.72, calc: () => 0.7 * 100 * 9.81 * 2.5 / 1000, note: 'P at Q=100, H=2.5' },
    { v: 2.06, calc: () => 0.7 * 100 * 9.81 * 3 / 1000, note: 'P at Q=100, H=3' },
    { v: 0.69, calc: () => 0.7 * 100 * 9.81 * 1 / 1000, note: 'P at Q=100, H=1' },
    { v: 4120, calc: () => 0.7 * 200 * 9.81 * 3, approx: true, note: 'P in W (4120.2)' },
    { v: 5886, calc: () => 200 * 9.81 * 3, note: 'P without losses in W' },
    { v: 5.89, calc: () => 200 * 9.81 * 3 / 1000, note: 'P without losses in kW' },
    { v: 0.2, calc: () => 200 / 1000, note: 'Q in m3/s' },
    { v: 96, calc: () => 4 * 24, note: '4 kW for 24 h' },
    { v: 4.12, calc: () => 0.7 * 120 * 9.81 * 5 / 1000, note: 'quiz 1' },
    { v: 4120, calc: () => 0.7 * 120 * 9.81 * 5, approx: true, note: 'quiz 1 in W' },
    { v: 5.89, calc: () => 120 * 9.81 * 5 / 1000, note: 'quiz 1 without efficiency' },
    { v: 600, calc: () => 120 * 5, note: 'quiz 1 wrong option (units mixed)' },
    { v: 20, calc: () => 2 * 10, note: 'quiz 3' },
    { v: 5, calc: () => 10 / 2, note: 'quiz 3 wrong option' }
  ]
});
