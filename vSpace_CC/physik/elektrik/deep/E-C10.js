/* E-C10 · Wissen: Die Windkraftanlage / 风力发电机 / The wind turbine */
Lab.deep({
  id: 'E-C10',
  lead: {
    de: 'Eine [[windkraftanlage]] entzieht der strömenden Luft [[bewegungsenergie]] und wandelt sie mit einem [[generator]] in elektrische Energie um. Ihre [[leistung]] wächst mit der **dritten Potenz der Windgeschwindigkeit** (P ~ v³) und mit der **Rotorfläche**, also mit dem Quadrat des Durchmessers (P ~ d²). Das gilt im Modell: bei gleichem Nutzanteil und ohne Leistungsbegrenzung.',
    zh: '[[windkraftanlage]]从流动的空气中获取[[bewegungsenergie]]，再通过[[generator]]把它转化为电能。它的[[leistung]]与**风速的三次方**成正比（P ~ v³），也与**风轮扫掠面积**成正比，即与直径的平方成正比（P ~ d²）。这在模型中成立：利用份额不变，且没有功率上限。',
    en: 'A [[windkraftanlage|wind turbine]] takes [[bewegungsenergie|kinetic energy]] from the moving air and turns it into electrical energy with a [[generator]]. Its [[leistung|power]] grows with the **cube of the wind speed** (P ~ v³) and with the **swept area**, i.e. with the square of the diameter (P ~ d²). This holds in the model: same share used, no power limit.'
  },
  seen: {
    de: `Im Labor stand eine kleine Windkraftanlage mit 80 m Rotordurchmesser. Über dem Rotor zeigte das Labor die Leistung als Zahl an, in der Anzeige darunter die Rotorfläche: bei 80 m sind das 5027 m², bei 40 m nur 1257 m². Das Modell ist vereinfacht: Es nutzt immer 40 % der Windleistung und hat keine Leistungsbegrenzung.

Zuerst solltest du vorhersagen, was bei doppelter Windgeschwindigkeit passiert. Dann hast du gemessen, immer mit 80 m Durchmesser:

<table><tr><th>Wind</th><th>Rotor</th><th>Leistung</th></tr><tr><td>4 m/s</td><td>80 m</td><td>77 kW</td></tr><tr><td>8 m/s</td><td>80 m</td><td>618 kW</td></tr></table>

Der Wind war doppelt so schnell, die Leistung aber **achtmal** so groß – nicht doppelt und nicht viermal.

Im zweiten Versuch hast du die Geschwindigkeit bei 6 m/s festgehalten und den Durchmesser verändert:

<table><tr><th>Wind</th><th>Rotor</th><th>Leistung</th></tr><tr><td>6 m/s</td><td>40 m</td><td>65 kW</td></tr><tr><td>6 m/s</td><td>80 m</td><td>261 kW</td></tr></table>

Doppelter Durchmesser: vierfache Fläche (1257 m² → 5027 m²), vierfache Leistung.

Das Ergebnis ist in beiden Versuchen dasselbe Muster: Verdoppelst du **eine** Größe und hältst die andere fest, ändert sich die Leistung nicht einfach auf das Doppelte. Wie stark sie reagiert, hängt davon ab, in welcher Potenz die Größe in der Formel steht. Beim Wind ist es die dritte, beim Durchmesser die zweite.`,
    zh: `实验室里有一台风轮直径 80 m 的小型风力发电机。实验室在风轮上方用数字显示功率，在下方的显示栏里给出扫掠面积：直径 80 m 时是 5027 m²，直径 40 m 时只有 1257 m²。这个模型是简化的：它始终利用风功率的 40 %，并且没有功率上限。

首先你要预测风速加倍时会发生什么。然后你做了测量，直径始终是 80 m：

<table><tr><th>风速</th><th>风轮</th><th>功率</th></tr><tr><td>4 m/s</td><td>80 m</td><td>77 kW</td></tr><tr><td>8 m/s</td><td>80 m</td><td>618 kW</td></tr></table>

风速加倍，功率却变成了**八倍**——不是两倍，也不是四倍。

第二个实验中，你把风速固定在 6 m/s，改变直径：

<table><tr><th>风速</th><th>风轮</th><th>功率</th></tr><tr><td>6 m/s</td><td>40 m</td><td>65 kW</td></tr><tr><td>6 m/s</td><td>80 m</td><td>261 kW</td></tr></table>

直径加倍，面积变为四倍（1257 m² → 5027 m²），功率也变为四倍。

两个实验呈现同一个规律：只把**一个**量加倍、另一个保持不变时，功率并不是简单地变成两倍。它变化多大，取决于这个量在公式中是几次方。风速是三次方，直径是二次方。`,
    en: `In the lab stood a small wind turbine with a rotor diameter of 80 m. Above the rotor the lab showed the power as a number, and in the display below the swept area: 5027 m² at 80 m, only 1257 m² at 40 m. The model is simplified: it always uses 40 % of the wind power and has no power limit.

First you predicted what happens at double the wind speed. Then you measured, always with 80 m diameter:

<table><tr><th>Wind</th><th>Rotor</th><th>Power</th></tr><tr><td>4 m/s</td><td>80 m</td><td>77 kW</td></tr><tr><td>8 m/s</td><td>80 m</td><td>618 kW</td></tr></table>

The wind was twice as fast, but the power was **eight times** as large – not double and not four times.

In the second experiment you kept the speed at 6 m/s and changed the diameter:

<table><tr><th>Wind</th><th>Rotor</th><th>Power</th></tr><tr><td>6 m/s</td><td>40 m</td><td>65 kW</td></tr><tr><td>6 m/s</td><td>80 m</td><td>261 kW</td></tr></table>

Double the diameter: four times the area (1257 m² → 5027 m²), four times the power.

Both experiments show the same pattern: if you double **one** quantity and keep the other fixed, the power does not simply double. How strongly it reacts depends on the power in which the quantity appears in the formula. For the wind it is the third, for the diameter the second.`
  },
  why: {
    de: `Der Wind ist bewegte Luft, und bewegte Luft hat Bewegungsenergie. Der Rotor bremst die Luft ein Stück ab und nimmt ihr dabei Energie weg. Wie viel pro Sekunde möglich ist, hängt von zwei Dingen ab: Wie viel Luft kommt in jeder Sekunde an? Und wie viel Energie steckt in jedem Kilogramm dieser Luft?

**Die Luftmenge.** Stell dir den Rotorkreis als Tür vor, durch die der Wind strömt. Bei doppelter Geschwindigkeit strömt in jeder Sekunde die doppelte Luftmenge durch. Auch mit der Fläche wächst die Menge: Eine doppelt so große Tür lässt doppelt so viel Luft durch. Bei der Kreisfläche bedeutet das: Verdoppelst du den Durchmesser, wird die Tür nicht doppelt, sondern viermal so groß, weil Breite und Höhe wachsen.

**Die Energie pro Kilogramm.** Für Bewegungsenergie gilt W = ½ · m · v². Ein Kilogramm Luft hat bei 4 m/s also 8 J, bei 8 m/s aber 32 J – viermal so viel, weil die Geschwindigkeit **quadriert** wird.

Beides zusammen ergibt: doppelte Geschwindigkeit bedeutet doppelte Luftmenge **mal** vierfache Energie pro Kilogramm, also 2 · 4 = 8. Deshalb steht in der Leistung v³. Bei der Fläche gibt es nur einen Faktor: Der Kreis wächst mit d², die Leistung ebenso.

**Warum nur 40 %?** Der Rotor kann den Wind nicht ganz abbremsen. Stünde die Luft hinter dem Rotor still, würde sie sich dort stauen und neue Luft könnte nicht nachströmen. Der Wind muss also mit Restgeschwindigkeit weiterziehen und nimmt Energie mit. Unser Modell rechnet pauschal mit 40 %.`,
    zh: `风是流动的空气，流动的空气具有动能。风轮使空气减速一些，同时拿走它的一部分能量。每秒能拿走多少，取决于两件事：每秒有多少空气到达？每千克这样的空气含有多少能量？

**空气量。** 把风轮扫过的圆面想成一扇门，风从门里吹过。风速加倍，每秒通过的空气量也加倍。空气量也随面积增大：门大一倍，通过的空气就多一倍。对圆面积来说：直径加倍，门不是大一倍而是大四倍，因为宽和高都在增大。

**每千克的能量。** 动能满足 W = ½ · m · v²。所以每千克空气在 4 m/s 时有 8 J，在 8 m/s 时却有 32 J——是四倍，因为速度要**平方**。

两者合起来：风速加倍，意味着空气量加倍**乘以**每千克能量变为四倍，即 2 · 4 = 8。所以功率中出现 v³。面积只带来一个因子：圆面积与 d² 成正比，功率也一样。

**为什么只有 40 %？** 风轮不可能把风完全拦停。如果风轮后面的空气静止不动，它就会堵在那里，新的空气就流不过来。所以风必须带着剩余速度继续流走，也就带走了一部分能量。我们的模型统一按 40 % 计算。`,
    en: `Wind is moving air, and moving air has kinetic energy. The rotor slows the air down a little and takes some of its energy. How much per second is possible depends on two things: how much air arrives every second? And how much energy does each kilogram of that air carry?

**The amount of air.** Think of the rotor circle as a door the wind flows through. At double the speed, double the amount of air flows through every second. The amount also grows with the area: a door twice as big lets twice as much air through. For the circle this means: double the diameter and the door does not become twice but four times as large, because width and height both grow.

**The energy per kilogram.** For kinetic energy W = ½ · m · v². So one kilogram of air has 8 J at 4 m/s, but 32 J at 8 m/s – four times as much, because the speed is **squared**.

Together: double the speed means double the amount of air **times** four times the energy per kilogram, so 2 · 4 = 8. That is why the power contains v³. For the area there is only one factor: the circle grows with d², and so does the power.

**Why only 40 %?** The rotor cannot stop the wind completely. If the air behind the rotor stood still, it would pile up there and no new air could flow in. The wind has to move on with some speed left and takes energy with it. Our model simply uses 40 %.`
  },
  formula: {
    intro: {
      de: 'Die Überlegungen von eben lassen sich in eine Formel packen: Luftmenge pro Sekunde mal Energie pro Kilogramm mal Nutzanteil.',
      zh: '上面的思路可以写成一个公式：每秒空气量乘以每千克的能量，再乘以可利用的份额。',
      en: 'The reasoning above fits into one formula: amount of air per second times energy per kilogram times the usable share.'
    },
    eq: 'P = ½ · ρ · A · v³ · c    mit A = π · (d / 2)²',
    read: {
      de: 'P gleich ein halb mal Luftdichte mal Rotorfläche mal v hoch drei mal Leistungsbeiwert.',
      zh: 'P 等于二分之一乘以空气密度、乘以风轮面积、乘以 v 的三次方、再乘以功率系数。',
      en: 'P equals one half times air density times rotor area times v cubed times the power coefficient.'
    },
    symbols: [
      ['P', { de: 'Leistung der Anlage in Watt (W)', zh: '风机的功率，单位瓦（W）', en: 'power of the turbine in watts (W)' }],
      ['ρ', { de: 'Dichte der Luft: im Modell 1,2 kg/m³', zh: '空气密度：模型中为 1.2 kg/m³', en: 'density of the air: 1.2 kg/m³ in the model' }],
      ['A', { de: 'Rotorfläche in m²', zh: '风轮扫掠面积，单位 m²', en: 'swept rotor area in m²' }],
      ['v', { de: 'Windgeschwindigkeit in m/s', zh: '风速，单位 m/s', en: 'wind speed in m/s' }],
      ['c', { de: 'Leistungsbeiwert, der genutzte Anteil: im Modell 0,4 (= 40 %)', zh: '功率系数，即被利用的份额：模型中为 0.4（= 40 %）', en: 'power coefficient, the share used: 0.4 (= 40 %) in the model' }],
      ['d', { de: 'Rotordurchmesser in m', zh: '风轮直径，单位 m', en: 'rotor diameter in m' }]
    ],
    example: {
      de: `Wind 4 m/s, Rotor 80 m:

Fläche: A = π · (40 m)² = 5027 m².

Windleistung durch den Rotorkreis: ½ · 1,2 kg/m³ · 5027 m² · (4 m/s)³ = **193 kW**.

Davon nutzt das Modell 40 %: 0,4 · 193 kW = **77 kW** – genau der Wert aus dem Labor.

Probe mit doppeltem Wind: (4 m/s)³ = 64, (8 m/s)³ = 512, das Verhältnis ist 512 / 64 = 8. Das passt zu 618 kW : 77 kW.`,
      zh: `风速 4 m/s，风轮 80 m：

面积：A = π · (40 m)² = 5027 m²。

通过风轮圆面的风功率：½ · 1.2 kg/m³ · 5027 m² · (4 m/s)³ = **193 kW**。

模型利用其中的 40 %：0.4 · 193 kW = **77 kW**——正是实验室显示的值。

用风速加倍来验证：(4 m/s)³ = 64，(8 m/s)³ = 512，比值为 512 / 64 = 8。这与 618 kW : 77 kW 相符。`,
      en: `Wind 4 m/s, rotor 80 m:

Area: A = π · (40 m)² = 5027 m².

Wind power through the rotor circle: ½ · 1.2 kg/m³ · 5027 m² · (4 m/s)³ = **193 kW**.

The model uses 40 % of it: 0.4 · 193 kW = **77 kW** – exactly the value from the lab.

Check with double the wind: (4 m/s)³ = 64, (8 m/s)³ = 512, the ratio is 512 / 64 = 8. That fits 618 kW : 77 kW.`
    },
    deeper: {
      de: 'Der Physiker Albert Betz hat 1919 gezeigt, dass eine ideale Windturbine höchstens 16/27 der Windleistung nutzen kann, das sind etwa 59 %. Echte Anlagen erreichen noch weniger. Der Wert 40 % im Modell ist also eine realistische Größenordnung, aber kein fester Wert für jede Anlage.',
      zh: '物理学家阿尔伯特·贝茨在 1919 年证明，理想的风力机最多只能利用风功率的 16/27，约 59 %。真实的风机还要低一些。所以模型中的 40 % 是符合实际的数量级，但并不是每台风机的固定值。',
      en: 'The physicist Albert Betz showed in 1919 that an ideal wind turbine can use at most 16/27 of the wind power, about 59 %. Real turbines reach even less. So the 40 % in the model is a realistic order of magnitude, but not a fixed value for every turbine.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelter Wind, doppelte Leistung.“', zh: '“风速加倍，功率加倍。”', en: '"Double the wind, double the power."' },
      fix: {
        de: 'Das wäre nur die halbe Wahrheit. Mit der Geschwindigkeit wächst die Luftmenge (Faktor 2) **und** die Energie jedes Kilogramms (Faktor 4). Das Labor zeigt es: 77 kW werden zu 618 kW, also der Faktor 8.',
        zh: '这只说对了一半。风速增大时，空气量增大（因子 2），**同时**每千克空气的能量也增大（因子 4）。实验室显示：77 kW 变成 618 kW，即因子 8。',
        en: 'That is only half the truth. With speed, the amount of air grows (factor 2) **and** the energy of each kilogram (factor 4). The lab shows it: 77 kW becomes 618 kW, a factor of 8.'
      }
    },
    {
      claim: { de: '„Doppelter Rotordurchmesser, doppelte Leistung.“', zh: '“风轮直径加倍，功率加倍。”', en: '"Double the rotor diameter, double the power."' },
      fix: {
        de: 'Die Leistung folgt der Fläche, und die wächst mit d². Aus 40 m werden 80 m, die Fläche wird vierfach, aus 65 kW werden 261 kW.',
        zh: '功率取决于面积，而面积与 d² 成正比。40 m 变为 80 m，面积变为四倍，65 kW 变成 261 kW。',
        en: 'The power follows the area, and that grows with d². 40 m becomes 80 m, the area becomes four times as large, and 65 kW becomes 261 kW.'
      }
    },
    {
      claim: { de: '„Eine Windkraftanlage könnte die ganze Windenergie in Strom umwandeln.“', zh: '“风力发电机可以把风的全部能量变成电。”', en: '"A wind turbine could turn all of the wind\'s energy into electricity."' },
      fix: {
        de: 'Der Rotor kann den Wind nicht ganz anhalten, sonst staut sich die Luft hinter ihm. Schon im Modell werden nur 40 % genutzt; auch ein ideal gebauter Rotor schafft theoretisch nur etwa 59 %.',
        zh: '风轮不可能把风完全拦停，否则空气会堵在它后面。模型中就只利用了 40 %；即使是理想的风轮，理论上也只能达到约 59 %。',
        en: 'The rotor cannot stop the wind completely, or the air would pile up behind it. The model already uses only 40 %; even an ideal rotor can in theory reach only about 59 %.'
      }
    },
    {
      claim: { de: '„Je stärker der Sturm, desto mehr Strom liefert jede Anlage.“', zh: '“风暴越强，每台风机发的电越多。”', en: '"The stronger the storm, the more electricity every turbine delivers."' },
      fix: {
        de: 'Nur in unserem vereinfachten Modell, das keine Leistungsbegrenzung hat. Echte Anlagen werden bei starkem Wind in ihrer Leistung begrenzt und bei Sturm abgeschaltet, damit nichts beschädigt wird.',
        zh: '只有在我们这个没有功率上限的简化模型里才是这样。真实的风机在大风时会被限制功率，遇到风暴就停机，以免损坏。',
        en: 'Only in our simplified model, which has no power limit. Real turbines are limited in strong wind and shut down in a storm so that nothing gets damaged.'
      }
    }
  ],
  life: {
    de: `**Immer größer, immer höher:** Weil die Leistung mit d² wächst, lohnen sich große Rotoren: Moderne Anlagen haben Durchmesser von weit über 100 m. Auch die Türme werden höher, denn der Wind weht dort stärker und gleichmäßiger – und wegen v³ zählt jeder zusätzliche Meter pro Sekunde.

**Standortwahl:** Ein Platz mit etwas mehr Wind bringt überproportional viel mehr Strom (bis eine echte Anlage ihre Höchstleistung erreicht). Darum stehen viele Anlagen an Küsten, auf Hügeln oder auf dem Meer.

**Schwankender Strom:** Weil die Leistung so stark vom Wind abhängt, liefert eine Anlage mal viel, mal wenig. Stromnetze brauchen deshalb Speicher und andere Kraftwerke zum Ausgleich. Halbiert sich der Wind von 8 auf 4 m/s, sinkt die Leistung schon auf ein Achtel. Wegen dieser starken Abhängigkeit lässt sich die Ausbeute einer Anlage nur mit guten Windmessungen vorhersagen.

**Weiter im Netz:** Der Generator liefert Strom mit einer bestimmten Spannung. Bevor er über weite Strecken zu den Städten fließt, wird die Spannung umgewandelt. Wie das geht, lernst du in der nächsten Lektion: **Der Transformator**.`,
    zh: `**越造越大、越造越高：** 功率与 d² 成正比，所以大风轮很划算：现代风机的直径远超 100 m。塔也越来越高，因为高处的风更强、更稳定——而由于有 v³，每多一米每秒都很重要。

**选址：** 风稍微大一点的地方，发电量会成倍增加（直到真实风机达到它的最大功率为止）。所以很多风机建在海岸、山丘或海上。

**电力波动：** 功率强烈依赖风速，所以一台风机时而发得多、时而发得少。电网因此需要储能设施和其他发电厂来平衡。风速减半，从 8 m/s 降到 4 m/s，功率就降到八分之一。由于依赖性这么强，只有靠可靠的风速测量才能预测一台风机的发电量。

**继续进入电网：** 发电机输出一定电压的电。在它远距离送往城市之前，电压要先被转换。怎么做到，你会在下一课学到：**变压器**。`,
    en: `**Bigger and taller:** since the power grows with d², large rotors pay off: modern turbines have diameters of well over 100 m. Towers keep getting taller too, because the wind blows stronger and more steadily up there – and because of v³ every extra metre per second counts.

**Choosing a site:** a place with a little more wind brings disproportionately more electricity (until a real turbine reaches its maximum power). That is why many turbines stand on coasts, on hills or at sea.

**Fluctuating output:** since the power depends so strongly on the wind, a turbine delivers a lot at times and little at others. Power grids therefore need storage and other power plants to balance this. If the wind halves from 8 to 4 m/s, the power already drops to one eighth. Because the dependence is so strong, a turbine's yield can only be predicted with good wind measurements.

**On into the grid:** the generator delivers electricity at a certain voltage. Before it flows over long distances to the cities, the voltage is converted. How that works you will learn in the next lesson: **The transformer**.`
  },
  quiz: [
    {
      q: { de: 'Im vereinfachten Modell steigt die Windgeschwindigkeit bei derselben Anlage auf das Dreifache. Wie ändert sich die Leistung?', zh: '在简化模型中，同一台风机的风速变为三倍。功率怎样变化？', en: 'In the simplified model the wind speed triples for the same turbine. How does the power change?' },
      options: [
        { de: 'Sie wird 27-mal so groß.', zh: '变为 27 倍。', en: 'It becomes 27 times as large.' },
        { de: 'Sie wird 3-mal so groß.', zh: '变为 3 倍。', en: 'It becomes 3 times as large.' },
        { de: 'Sie wird 9-mal so groß.', zh: '变为 9 倍。', en: 'It becomes 9 times as large.' },
        { de: 'Sie wird 6-mal so groß.', zh: '变为 6 倍。', en: 'It becomes 6 times as large.' }
      ],
      answer: 0,
      explain: { de: 'P ~ v³, also 3³ = 27.', zh: 'P ~ v³，所以 3³ = 27。', en: 'P ~ v³, so 3³ = 27.' }
    },
    {
      q: { de: 'Eine Anlage mit 80 m Durchmesser liefert bei 8 m/s 618 kW. Welche Leistung liefert im Modell eine Anlage mit 40 m Durchmesser bei 4 m/s?', zh: '一台直径 80 m 的风机在 8 m/s 时输出 618 kW。在模型中，直径 40 m 的风机在 4 m/s 时输出多少功率？', en: 'A turbine with 80 m diameter delivers 618 kW at 8 m/s. In the model, what power does a turbine with 40 m diameter deliver at 4 m/s?' },
      options: [
        { de: 'etwa 19 kW', zh: '约 19 kW', en: 'about 19 kW' },
        { de: 'etwa 39 kW', zh: '约 39 kW', en: 'about 39 kW' },
        { de: 'etwa 77 kW', zh: '约 77 kW', en: 'about 77 kW' },
        { de: 'etwa 309 kW', zh: '约 309 kW', en: 'about 309 kW' }
      ],
      answer: 0,
      explain: { de: 'Der halbe Durchmesser gibt ein Viertel der Fläche, der halbe Wind ein Achtel der Leistung: 618 kW / 4 / 8 ≈ 19 kW. 77 kW hätte man, wenn man die Fläche vergessen hätte.', zh: '直径减半，面积为四分之一；风速减半，功率为八分之一：618 kW / 4 / 8 ≈ 19 kW。如果忘了面积的影响，就会得到 77 kW。', en: 'Half the diameter gives a quarter of the area, half the wind an eighth of the power: 618 kW / 4 / 8 ≈ 19 kW. 77 kW would come from forgetting the area.' }
    },
    {
      q: { de: 'Warum wächst die Leistung mit v³ und nicht nur mit v?', zh: '为什么功率与 v³ 而不只是与 v 成正比？', en: 'Why does the power grow with v³ and not just with v?' },
      options: [
        { de: 'Die Luftmenge pro Sekunde wächst mit v und die Bewegungsenergie jedes Kilogramms mit v².', zh: '每秒的空气量与 v 成正比，每千克空气的动能与 v² 成正比。', en: 'The amount of air per second grows with v and the kinetic energy of each kilogram with v².' },
        { de: 'Der Rotor dreht sich dreimal so schnell wie der Wind.', zh: '风轮的转速是风速的三倍。', en: 'The rotor turns three times as fast as the wind.' },
        { de: 'Der Wirkungsgrad wächst mit v³.', zh: '效率与 v³ 成正比。', en: 'The efficiency grows with v³.' }
      ],
      answer: 0,
      explain: { de: 'Im Modell ist der Anteil konstant 40 %. Die Potenz kommt allein daher, dass v einmal in die Luftmenge und zweimal in die Energie pro Kilogramm eingeht.', zh: '模型中的利用份额恒为 40 %。三次方完全来自于：v 一次出现在空气量中，两次出现在每千克的能量中。', en: 'In the model the share is a constant 40 %. The power comes solely from v entering once in the amount of air and twice in the energy per kilogram.' }
    }
  ],
  ledger: [
    { v: 5027, calc: () => Math.round(Math.PI * 80 * 80 / 4), note: 'swept area at d = 80 m (sim rounds)' },
    { v: 1257, calc: () => Math.round(Math.PI * 40 * 40 / 4), note: 'swept area at d = 40 m' },
    { v: 77, calc: () => 0.5 * 1.2 * Math.PI * 40 ** 2 * 4 ** 3 * 0.4 / 1000, note: 'P at 4 m/s, 80 m in kW' },
    { v: 618, calc: () => 0.5 * 1.2 * Math.PI * 40 ** 2 * 8 ** 3 * 0.4 / 1000, note: 'P at 8 m/s, 80 m in kW' },
    { v: 65, calc: () => 0.5 * 1.2 * Math.PI * 20 ** 2 * 6 ** 3 * 0.4 / 1000, note: 'P at 6 m/s, 40 m in kW' },
    { v: 261, calc: () => 0.5 * 1.2 * Math.PI * 40 ** 2 * 6 ** 3 * 0.4 / 1000, note: 'P at 6 m/s, 80 m in kW' },
    { v: 8, calc: () => 0.5 * 4 ** 2, note: 'kinetic energy per kg at 4 m/s in J' },
    { v: 32, calc: () => 0.5 * 8 ** 2, note: 'kinetic energy per kg at 8 m/s in J' },
    { v: 193, calc: () => 0.5 * 1.2 * Math.PI * 40 ** 2 * 4 ** 3 / 1000, note: 'wind power through rotor circle at 4 m/s, 80 m in kW' },
    { v: 64, calc: () => 4 ** 3, note: '4³' },
    { v: 512, calc: () => 8 ** 3, note: '8³' },
    { v: 27, calc: () => 3 ** 3, note: 'tripled speed, quiz 1' },
    { v: 19, calc: () => 0.5 * 1.2 * Math.PI * 20 ** 2 * 4 ** 3 * 0.4 / 1000, note: 'quiz 2: P at 4 m/s, 40 m in kW' },
    { v: 39, calc: () => 0.5 * 1.2 * Math.PI * 40 ** 2 * 8 ** 3 * 0.4 / 1000 / 16, note: 'quiz 2 wrong option (618 / 16)' },
    { v: 309, calc: () => 0.5 * 1.2 * Math.PI * 40 ** 2 * 8 ** 3 * 0.4 / 1000 / 2, note: 'quiz 2 wrong option (618 / 2)' },
    { v: 59, calc: () => 16 / 27 * 100, approx: true, note: 'Betz limit in %' }
  ]
});
