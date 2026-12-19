/* E-C09 · Wissen: Die Solarzelle / 太阳能电池 / The solar cell */
Lab.deep({
  id: 'E-C09',
  lead: {
    de: 'Eine [[solarzelle|Solarzelle]] wandelt Licht direkt in elektrische Energie um, aber nur einen Teil davon: im Labor sind es 20 %, ein Wert wie bei guten Modulen. Wie viel Leistung ein Modul liefert, hängt von der [[bestrahlungsstaerke|Bestrahlungsstärke]], von der Fläche und vom Einfallswinkel ab: **P = 20 % · E · A · cos w**.',
    zh: '[[solarzelle]]把光直接转化为电能，但只转化其中一部分：实验室里是 20 %，与好的组件相当。组件能提供多大功率，取决于[[bestrahlungsstaerke]]、面积和入射角：**P = 20 % · E · A · cos w**。',
    en: 'A [[solarzelle|solar cell]] converts light directly into electrical energy, but only a part of it: in the lab 20 %, a value like that of good modules. How much power a module delivers depends on the [[bestrahlungsstaerke|irradiance]], the area and the angle of incidence: **P = 20 % · E · A · cos w**.'
  },
  seen: {
    de: `Am Anfang stand die Bestrahlungsstärke auf 1000 W/m², die Fläche auf 2 m², und das Licht fiel senkrecht ein (w = 0°). Auf das Modul trafen also 1000 W/m² · 2 m² = 2000 W Lichtleistung. Davon wurden 20 % elektrisch nutzbar: Das Labor zeigte **P = 400 W**.

Dann hast du den Einfallswinkel w verändert. Er wird zur Senkrechten auf der Platte gemessen (zum [[lot|Lot]]). Rechts im Diagramm siehst du, wie viel Prozent der Höchstleistung übrig bleiben. So könnte deine Tabelle aussehen (E = 1000 W/m², A = 2 m²):

<table><tr><th>w</th><th>Anteil</th><th>P</th></tr><tr><td>0°</td><td>100 %</td><td>400 W</td></tr><tr><td>30°</td><td>87 %</td><td>346 W</td></tr><tr><td>45°</td><td>71 %</td><td>283 W</td></tr><tr><td>60°</td><td>50 %</td><td>200 W</td></tr><tr><td>75°</td><td>26 %</td><td>104 W</td></tr></table>

Die größte Leistung gab es bei 0°. Schon bei 60° war es nur noch die Hälfte. Der Regler reicht nur bis 75° (dort 26 %, 104 W). Die Kurve läuft bis 90°, dort wäre P = 0 W.

Dann kam der Winter: E = 400 W/m². Bei 2 m² wären es nur 160 W. Erst bei **A = 5 m²** kamen wieder 20 % · 400 W/m² · 5 m² = 400 W heraus – senkrechten Einfall vorausgesetzt.`,
    zh: `一开始辐照度是 1000 W/m²，面积是 2 m²，光垂直入射（w = 0°）。照到组件上的光功率是 1000 W/m² · 2 m² = 2000 W。其中 20 % 成为可用的电能：实验室显示 **P = 400 W**。

然后你改变了入射角 w。它是相对于板面的垂线（[[lot]]）来量的。右边的图显示还剩下最大功率的百分之几。你的表格大概是这样的（E = 1000 W/m²，A = 2 m²）：

<table><tr><th>w</th><th>比例</th><th>P</th></tr><tr><td>0°</td><td>100 %</td><td>400 W</td></tr><tr><td>30°</td><td>87 %</td><td>346 W</td></tr><tr><td>45°</td><td>71 %</td><td>283 W</td></tr><tr><td>60°</td><td>50 %</td><td>200 W</td></tr><tr><td>75°</td><td>26 %</td><td>104 W</td></tr></table>

功率最大出现在 0°。到 60° 时就只剩一半了。滑块只能调到 75°（此时 26 %，104 W）。曲线画到 90°，那里 P = 0 W。

接着是冬天：E = 400 W/m²。面积 2 m² 时只有 160 W。直到 **A = 5 m²**，才又得到 20 % · 400 W/m² · 5 m² = 400 W——前提是光垂直入射。`,
    en: `At the start the irradiance was 1000 W/m², the area 2 m², and the light fell perpendicularly (w = 0°). So 1000 W/m² · 2 m² = 2000 W of light power hit the module. 20 % of it became usable electrically: the lab showed **P = 400 W**.

Then you changed the angle of incidence w. It is measured to the perpendicular on the panel (to the [[lot|normal]]). In the diagram on the right you see what percentage of the maximum power is left. Your table could look like this (E = 1000 W/m², A = 2 m²):

<table><tr><th>w</th><th>share</th><th>P</th></tr><tr><td>0°</td><td>100 %</td><td>400 W</td></tr><tr><td>30°</td><td>87 %</td><td>346 W</td></tr><tr><td>45°</td><td>71 %</td><td>283 W</td></tr><tr><td>60°</td><td>50 %</td><td>200 W</td></tr><tr><td>75°</td><td>26 %</td><td>104 W</td></tr></table>

The most power came at 0°. At 60° it was only half. The slider only goes up to 75° (there 26 %, 104 W). The curve runs to 90°, where P would be 0 W.

Then came winter: E = 400 W/m². With 2 m² that would be only 160 W. Only at **A = 5 m²** did you get 20 % · 400 W/m² · 5 m² = 400 W again – assuming perpendicular light.`
  },
  why: {
    de: `Licht transportiert Energie. Wie viel davon pro Sekunde auf einen Quadratmeter trifft, sagt die Bestrahlungsstärke E. Die Solarzelle fängt einen Teil dieses Lichts ein und setzt ihn in elektrische Energie um. Mehr Fläche fängt mehr Licht ein, stärkeres Licht liefert mehr Energie pro Sekunde – darum steht E · A in der Formel.

Die Zahl 20 % ist der [[wirkungsgrad|Wirkungsgrad]]. Der Rest verschwindet nicht, denn Energie geht nie verloren ([[energieerhaltung|Energieerhaltung]]). Er wird nur nicht elektrisch nutzbar: Ein großer Teil erwärmt das Modul, ein kleinerer Teil wird zurückgeworfen.

So funktioniert die Zelle: Sie besteht meist aus Silizium mit einem p-n-Übergang. Trifft Licht auf das Silizium, gibt es seine Energie an Elektronen ab und macht sie frei beweglich. Am Übergang herrscht ein eingebautes elektrisches Feld, das die freien Ladungen in eine Richtung trennt. So entsteht eine Spannung, und durch einen angeschlossenen Verbraucher fließt Strom. Zu energiearmes Licht wird nicht genutzt, überschüssige Energie wird zu Wärme.

**Was das Labor annimmt:** Der feste Wert 0,2 und der glatte Kosinus-Verlauf sind Modellannahmen. Echte Module liegen je nach Bauart etwa bei 15 bis 23 % und bei sehr flachem Einfall wird mehr Licht reflektiert, als der Kosinus allein sagt.

Warum zählt der Winkel? Stell dir ein Lichtbündel vor, das wie ein Scheinwerferstrahl 1 m² breit ist. Fällt es senkrecht auf die Platte, deckt es genau 1 m² ab. Fällt es schräg ein, wird derselbe Strahl auf eine größere Fläche **verschmiert**. Bei 60° ist diese Fläche doppelt so groß. Auf jeden Quadratmeter der Platte kommt dann nur noch halb so viel Licht, und die Leistung halbiert sich. Das beschreibt der Faktor cos w. Bei 90° streift das Licht nur noch an der Platte entlang, und es kommt nichts an.

Ein Vergleich: Eine Taschenlampe senkrecht auf die Wand gibt einen hellen Kreis. Schräg gehalten wird der Fleck länglich und blasser: dasselbe Licht, mehr Wand.

Nachts, bei Wolken oder im Winter ist E klein, und die Leistung sinkt mit. Eine Solarzelle liefert also nicht immer gleich viel. Darum braucht man Speicher oder andere Kraftwerke.`,
    zh: `光携带能量。每秒有多少光能照到一平方米上，由辐照度 E 表示。太阳能电池截获其中一部分光，并把它转化为电能。面积越大，截获的光越多；光越强，每秒得到的能量越多——所以公式里有 E · A。

20 % 这个数是[[wirkungsgrad]]。其余部分并没有消失，因为能量不会丢失（[[energieerhaltung]]）。它只是不能作为电能使用：大部分使组件发热，较小一部分被反射回去。

电池是这样工作的：它通常由硅制成，带有 p-n 结。光照到硅上，把能量交给电子，使它们成为可以自由移动的电荷。结处有一个内建电场，把自由电荷朝不同方向分开。于是产生电压，接上用电器就有电流通过。能量太低的光用不上，多余的能量变成热。

**实验室的假设：** 固定的 0.2 和平滑的余弦变化都是模型假设。真实组件按类型大约在 15 % 到 23 % 之间；入射非常斜时，被反射的光比单用余弦算出的更多。

为什么角度重要？想象一束像探照灯那样宽 1 m² 的光。它垂直照到板上时，正好盖住 1 m²。斜射时，同一束光被**摊开**到更大的面积上。60° 时这个面积是原来的两倍。板上每平方米得到的光只有原来的一半，功率就减半。这就是因子 cos w 的含义。90° 时光只是擦着板面过去，什么也照不到。

打个比方：手电筒垂直对着墙，会得到一个明亮的圆。斜着拿，光斑变成长条，也变暗了。光还是那些光，只是摊在更多的墙面上。

夜里、有云或冬天时，E 很小，功率也随之下降。所以太阳能电池提供的功率并不总是一样多。因此需要储能或其他发电厂。`,
    en: `Light carries energy. How much of it hits one square metre every second is given by the irradiance E. The solar cell catches part of this light and converts it into electrical energy. More area catches more light, stronger light delivers more energy per second – that is why E · A is in the formula.

The 20 % is the [[wirkungsgrad|efficiency]]. The rest does not vanish, because energy is never lost ([[energieerhaltung|conservation of energy]]). It just cannot be used electrically: a large part warms the module, a smaller part is reflected.

How the cell works: it is usually made of silicon with a p-n junction. When light hits the silicon it gives its energy to electrons and sets them free to move. At the junction there is a built-in electric field that separates the free charges in one direction. This creates a voltage, and current flows through a connected consumer. Light with too little energy is not used, and surplus energy turns into heat.

**What the lab assumes:** the fixed value 0.2 and the smooth cosine curve are model assumptions. Real modules are roughly 15 to 23 %, depending on type and at very flat incidence more light is reflected than the cosine alone says.

Why does the angle matter? Imagine a beam of light 1 m² wide, like a searchlight. If it falls perpendicularly on the panel, it covers exactly 1 m². If it falls at a slant, the same beam is **smeared** over a larger area. At 60° this area is twice as large. Each square metre of the panel then gets only half as much light, and the power halves. That is what the factor cos w describes. At 90° the light only grazes along the panel and nothing arrives.

A comparison: point a torch straight at a wall and you get a bright circle. Hold it at a slant and the spot becomes long and paler. It is the same light, just spread over more wall.

At night, under clouds or in winter E is small and the power drops with it. So a solar cell does not always deliver the same. That is why you need storage or other power plants.`
  },
  formula: {
    intro: {
      de: 'Die Formel baut sich aus den drei Überlegungen von oben auf: Licht auf der Fläche, davon der Wirkungsgrad, dazu der Schrägfaktor.',
      zh: '公式由上面的三点考虑组合而成：照到板面上的光、其中的效率部分，再乘上斜射因子。',
      en: 'The formula is built from the three ideas above: light on the area, the efficiency part of it, and the slant factor.'
    },
    eq: 'P = η · E · A · cos w',
    read: {
      de: 'Leistung gleich Wirkungsgrad mal Bestrahlungsstärke mal Fläche mal Kosinus des Einfallswinkels. Im Labor ist η = 20 % = 0,2.',
      zh: '功率等于效率乘辐照度乘面积乘入射角的余弦。实验室里 η = 20 % = 0.2。',
      en: 'power equals efficiency times irradiance times area times cosine of the angle of incidence. In the lab η = 20 % = 0.2.'
    },
    symbols: [
      ['P', { de: 'elektrische Leistung in Watt (W)', zh: '电功率，单位瓦（W）', en: 'electric power in watts (W)' }],
      ['η', { de: 'Wirkungsgrad (hier 20 % = 0,2), eine Zahl ohne Einheit', zh: '效率（这里 20 % = 0.2），没有单位的数', en: 'efficiency (here 20 % = 0.2), a number without unit' }],
      ['E', { de: 'Bestrahlungsstärke in W/m²', zh: '辐照度，单位 W/m²', en: 'irradiance in W/m²' }],
      ['A', { de: 'Fläche des Moduls in m²', zh: '组件面积，单位 m²', en: 'area of the module in m²' }],
      ['w', { de: 'Einfallswinkel zur Senkrechten auf der Platte; cos 0° = 1, cos 60° = 0,5, cos 90° = 0', zh: '光线与板面法线的夹角；cos 0° = 1，cos 60° = 0.5，cos 90° = 0', en: 'angle of incidence to the perpendicular on the panel; cos 0° = 1, cos 60° = 0.5, cos 90° = 0' }]
    ],
    example: {
      de: `**Senkrecht:** E = 1000 W/m², A = 2 m², w = 0°. P = 0,2 · 1000 W/m² · 2 m² · 1 = **400 W**.

**Schräg, 45°:** cos 45° ≈ 0,707. P = 400 W · 0,707 ≈ **283 W**, das sind 71 % der Höchstleistung. Der Winkel ist nur auf die Hälfte von 90° gestiegen, aber der Verlust beträgt schon fast ein Drittel.

**Winter:** Gesucht ist A für P = 400 W bei E = 400 W/m² und w = 0°. Umstellen: A = P / (η · E) = 400 W / (0,2 · 400 W/m²) = **5 m²**.`,
      zh: `**垂直入射：** E = 1000 W/m²，A = 2 m²，w = 0°。P = 0.2 · 1000 W/m² · 2 m² · 1 = **400 W**。

**斜射 45°：** cos 45° ≈ 0.707。P = 400 W · 0.707 ≈ **283 W**，是最大功率的 71 %。角度只增加到 90° 的一半，损失却已近三分之一。余弦并不是均匀下降的。

**冬天：** 求 E = 400 W/m²、w = 0° 时要得到 P = 400 W 所需的 A。变形：A = P / (η · E) = 400 W / (0.2 · 400 W/m²) = **5 m²**。`,
      en: `**Perpendicular:** E = 1000 W/m², A = 2 m², w = 0°. P = 0.2 · 1000 W/m² · 2 m² · 1 = **400 W**.

**Slanted, 45°:** cos 45° ≈ 0.707. P = 400 W · 0.707 ≈ **283 W**, which is 71 % of the maximum. The angle has only risen to half of 90°, but the loss is already almost a third. The cosine does not fall evenly.

**Winter:** we want A for P = 400 W at E = 400 W/m² and w = 0°. Rearranged: A = P / (η · E) = 400 W / (0.2 · 400 W/m²) = **5 m²**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei 60° scheint die Sonne genauso stark, also kommen weiter 400 W heraus.“', zh: '“60° 时太阳照得一样强，所以仍然是 400 W。”', en: '"At 60° the Sun shines just as strongly, so you still get 400 W."' },
      fix: {
        de: 'Die Sonne strahlt gleich stark, aber dasselbe Lichtbündel verteilt sich auf die doppelte Fläche. Pro Quadratmeter Platte kommt nur halb so viel Licht an: 200 W.',
        zh: '太阳照射的强度没变，但同一束光被摊到了两倍的面积上。板上每平方米只得到一半的光：200 W。',
        en: 'The Sun shines equally strongly, but the same beam of light spreads over twice the area. Each square metre of the panel gets only half as much light: 200 W.'
      }
    },
    {
      claim: { de: '„20 % Wirkungsgrad heißt: 80 % der Energie sind einfach weg.“', zh: '“效率 20 % 就是说 80 % 的能量凭空消失了。”', en: '"20 % efficiency means 80 % of the energy is simply gone."' },
      fix: {
        de: 'Energie geht nie verloren. Die übrigen 80 % werden nicht elektrisch nutzbar; ein großer Teil erwärmt das Modul, ein kleinerer wird zurückgeworfen.',
        zh: '能量从不会丢失。其余 80 % 不能作为电能使用；大部分使组件发热，较小一部分被反射。',
        en: 'Energy is never lost. The other 80 % cannot be used electrically; a large part warms the module, a smaller part is reflected.'
      }
    },
    {
      claim: { de: '„Im Winter reichen 2 m² weiter für 400 W – es ist ja nur etwas kälter.“', zh: '“冬天 2 m² 仍够 400 W——不过是冷一点而已。”', en: '"In winter 2 m² still give 400 W – it is just a bit colder."' },
      fix: {
        de: 'Entscheidend ist nicht die Kälte, sondern das schwächere Licht. Bei E = 400 W/m² liefern 2 m² (senkrecht) nur 160 W. Für 400 W brauchst du 5 m².',
        zh: '起决定作用的不是冷，而是光变弱了。E = 400 W/m² 时，2 m²（垂直入射）只提供 160 W。要得到 400 W 需要 5 m²。',
        en: 'What counts is not the cold but the weaker light. At E = 400 W/m², 2 m² (perpendicular) deliver only 160 W. For 400 W you need 5 m².'
      }
    },
    {
      claim: { de: '„Bei 45° geht genau die Hälfte der Leistung verloren, weil 45° die Hälfte von 90° ist.“', zh: '“45° 是 90° 的一半，所以正好损失一半功率。”', en: '"At 45° exactly half the power is lost, because 45° is half of 90°."' },
      fix: {
        de: 'Der Zusammenhang ist nicht linear, sondern folgt dem Kosinus. Bei 45° sind es noch 71 % (283 W), bei 60° erst 50 %.',
        zh: '这个关系不是线性的，而是按余弦变化。45° 时还剩 71 %（283 W），60° 时才降到 50 %。',
        en: 'The relation is not linear but follows the cosine. At 45° there is still 71 % (283 W); only at 60° it is 50 %.'
      }
    }
  ],
  life: {
    de: `**Dachanlagen:** Bei uns steht die Sonne mittags im Süden und nicht senkrecht über uns. Ein schräges, nach Süden ausgerichtetes Modul fängt dann mehr Licht pro Quadratmeter ein als ein flach liegendes. Manche große Solarparks haben Module, die der Sonne nachgeführt werden, damit w möglichst klein bleibt.

**Tag und Jahr:** Die Leistung folgt dem Sonnenstand und dem Wetter: mittags mehr als morgens, im Sommer mehr als im Winter, nachts null. Darum sind Speicher, etwa Akkus, so wichtig. Die Energie, die ein Modul von 400 W in 2,5 h liefert, ist eine Kilowattstunde. Über ein ganzes Jahr treffen in Deutschland grob 1000 kWh Sonnenenergie auf jeden Quadratmeter (ungefährer Richtwert); mit 20 % sind das nur etwa 200 kWh elektrisch.

**Gleichstrom:** Eine Solarzelle liefert Gleichstrom. Für das Haushaltsnetz wird er mit einem Wechselrichter umgewandelt.

**Weiter geht es** mit der nächsten Lektion, „Ladung und elektrisches Feld“: Was ist elektrische Ladung, und wie wirkt sie im Raum um sich herum?`,
    zh: `**屋顶光伏：** 在我们这里，中午太阳在南方，而不是在头顶正上方。倾斜且朝南的组件每平方米截获的光比平放的多。有些大型太阳能电站的组件会跟着太阳转动，使 w 尽量小。

**一天与一年：** 功率随太阳高度和天气变化：中午比早晨多，夏天比冬天多，夜里为零。所以储能（例如蓄电池）很重要。一块 400 W 的组件在 2.5 h 内提供的能量是一千瓦时。在德国，一年里每平方米大约接收 1000 kWh 的太阳能（近似参考值）；按 20 % 计只有约 200 kWh 成为电能。

**直流电：** 太阳能电池提供直流电。要接入家庭电网，需要用逆变器把它转换成交流电。

**接下来**是下一课“电荷与电场”：什么是电荷，它如何在周围的空间中起作用？`,
    en: `**Rooftop systems:** where we live the Sun is in the south at noon, not directly overhead. A tilted module facing south then catches more light per square metre than a flat one. Some large solar parks have modules that follow the Sun so that w stays as small as possible.

**Day and year:** the power follows the position of the Sun and the weather: more at noon than in the morning, more in summer than in winter, zero at night. That is why storage, such as batteries, is so important. The energy that a 400 W module delivers in 2.5 h is one kilowatt-hour. Over a whole year roughly 1000 kWh of solar energy falls on each square metre in Germany (approximate guide value); at 20 % that is only about 200 kWh of electricity.

**Direct current:** a solar cell delivers direct current. For the household grid it is converted by an inverter.

**Next up** is the lesson "Charge and electric field": what is electric charge, and how does it act in the space around it?`
  },
  quiz: [
    {
      q: { de: 'Ein Modul mit 3 m² und 20 % Wirkungsgrad wird senkrecht mit 300 W/m² beschienen. Welche Leistung liefert es?', zh: '一块 3 m²、效率 20 % 的组件被 300 W/m² 的光垂直照射。它提供多大功率？', en: 'A module of 3 m² with 20 % efficiency is lit perpendicularly with 300 W/m². What power does it deliver?' },
      options: [
        { de: '180 W', zh: '180 W', en: '180 W' },
        { de: '900 W', zh: '900 W', en: '900 W' },
        { de: '300 W', zh: '300 W', en: '300 W' },
        { de: '60 W', zh: '60 W', en: '60 W' }
      ],
      answer: 0,
      explain: { de: 'Licht auf dem Modul: 300 W/m² · 3 m² = 900 W. Davon 20 %: 180 W. Die 900 W sind die Lichtleistung, nicht die elektrische.', zh: '照到组件上的光功率：300 W/m² · 3 m² = 900 W。其中 20 %：180 W。900 W 是光功率，不是电功率。', en: 'Light on the module: 300 W/m² · 3 m² = 900 W. 20 % of it: 180 W. The 900 W is the light power, not the electric power.' }
    },
    {
      q: { de: 'Ein Modul (2 m², 20 %) wird bei E = 1000 W/m² so gedreht, dass das Licht genau entlang der Plattenoberfläche streift (w = 90°). Welche Leistung liefert es?', zh: '一块组件（2 m²，20 %）在 E = 1000 W/m² 下被转到光线恰好沿板面擦过（w = 90°）。它提供多大功率？', en: 'A module (2 m², 20 %) at E = 1000 W/m² is turned so that the light just grazes along the panel surface (w = 90°). What power does it deliver?' },
      options: [
        { de: '0 W', zh: '0 W', en: '0 W' },
        { de: '200 W', zh: '200 W', en: '200 W' },
        { de: '400 W', zh: '400 W', en: '400 W' }
      ],
      answer: 0,
      explain: { de: 'cos 90° = 0. Das Lichtbündel trifft die Platte nicht mehr, es streift nur an ihr entlang. P = 0 W.', zh: 'cos 90° = 0。光束不再照到板上，只是擦着板面过去。P = 0 W。', en: 'cos 90° = 0. The beam of light no longer hits the panel, it only grazes along it. P = 0 W.' }
    },
    {
      q: { de: 'Ein Modul liefert gleichbleibend 200 W (E = 1000 W/m², A = 2 m², w = 60°). Welche Energie erzeugt es in 3 Stunden?', zh: '一块组件持续提供 200 W（E = 1000 W/m²，A = 2 m²，w = 60°）。它在 3 小时内产生多少能量？', en: 'A module delivers a constant 200 W (E = 1000 W/m², A = 2 m², w = 60°). What energy does it produce in 3 hours?' },
      options: [
        { de: '0,6 kWh', zh: '0.6 kWh', en: '0.6 kWh' },
        { de: '1,2 kWh', zh: '1.2 kWh', en: '1.2 kWh' },
        { de: '0,067 kWh', zh: '0.067 kWh', en: '0.067 kWh' },
        { de: '200 kWh', zh: '200 kWh', en: '200 kWh' }
      ],
      answer: 0,
      explain: { de: 'W = P · t = 0,2 kW · 3 h = 0,6 kWh. Bei 400 W (senkrecht) wären es 1,2 kWh.', zh: 'W = P · t = 0.2 kW · 3 h = 0.6 kWh。若是 400 W（垂直入射），则是 1.2 kWh。', en: 'W = P · t = 0.2 kW · 3 h = 0.6 kWh. At 400 W (perpendicular) it would be 1.2 kWh.' }
    }
  ],
  ledger: [
    { v: 2000, calc: () => 1000 * 2, note: 'light power on the module, W' },
    { v: 400, calc: () => 0.2 * 1000 * 2, note: 'P at 1000 W/m2, 2 m2, 0 deg' },
    { v: 87, calc: () => Math.round(Math.cos(30 * Math.PI / 180) * 100), note: 'share at 30 deg, % (sim rounds)' },
    { v: 346, calc: () => Math.round(0.2 * 1000 * 2 * Math.cos(30 * Math.PI / 180)), note: 'P at 30 deg, W' },
    { v: 71, calc: () => Math.round(Math.cos(45 * Math.PI / 180) * 100), note: 'share at 45 deg, %' },
    { v: 283, calc: () => Math.round(0.2 * 1000 * 2 * Math.cos(45 * Math.PI / 180)), note: 'P at 45 deg, W' },
    { v: 50, calc: () => Math.round(Math.cos(60 * Math.PI / 180) * 100), note: 'share at 60 deg, %' },
    { v: 200, calc: () => Math.round(0.2 * 1000 * 2 * Math.cos(60 * Math.PI / 180)), note: 'P at 60 deg, W' },
    { v: 0.5, calc: () => Math.round(Math.cos(60 * Math.PI / 180) * 10) / 10, note: 'cos 60 deg' },
    { v: 160, calc: () => 0.2 * 400 * 2, note: 'winter, 2 m2' },
    { v: 5, calc: () => 400 / (0.2 * 400), note: 'winter area, m2' },
    { v: 0.707, calc: () => Math.cos(45 * Math.PI / 180), approx: true, note: 'cos 45 deg' },
    { v: 26, calc: () => Math.round(Math.cos(75 * Math.PI / 180) * 100), note: 'share at 75 deg, % (slider max)' },
    { v: 104, calc: () => Math.round(0.2 * 1000 * 2 * Math.cos(75 * Math.PI / 180)), note: 'P at 75 deg, W' },
    { v: 2.5, calc: () => 1000 / 400, note: 'h for 1 kWh at 400 W' },
    { v: 900, calc: () => 300 * 3, note: 'quiz 1 light power' },
    { v: 180, calc: () => 0.2 * 300 * 3, note: 'quiz 1' },
    { v: 0.6, calc: () => 0.2 * 3, note: 'quiz 3 kWh' },
    { v: 1.2, calc: () => 0.4 * 3, note: 'quiz 3 at 400 W' }
  ]
});
