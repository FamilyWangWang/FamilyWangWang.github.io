/* W-D15 · Wissen: Wärmedämmung: der U-Wert einer Wand / 保温：墙体的 U 值 / Insulation: the U-value of a wall */
Lab.deep({
  id: 'W-D15',
  lead: {
    de: 'Eine Wand hält Wärme nicht fest, sie bremst sie nur. Wie gut sie bremst, sagt der [[u_wert]]: Je kleiner er ist, desto weniger Wärme geht durch jeden Quadratmeter verloren.',
    zh: '墙并不能把热量关住，只能减慢它流出去。减慢得好不好，由[[u_wert]]表示：它越小，每平方米墙面损失的热量就越少。',
    en: 'A wall does not lock heat in, it only slows it down. How well it does so is given by the [[u_wert]]: the smaller it is, the less heat is lost through each square metre.'
  },
  seen: {
    de: `Im Labor waren es innen 20 °C und außen −5 °C, der Temperaturunterschied ist also 25 K. Zuerst hattest du eine 24 cm dicke Ziegelwand ohne Dämmung: U = 1,538 W/(m²·K), Wärmestrom 38,5 W pro Quadratmeter, Innenoberfläche 15,0 °C. In der 3D-Szene zeigen die roten Pfeile den Wärmestrom: je stärker er ist, desto länger und dicker sind sie.

Dann hast du getippt, was mehr spart: die ersten 2 cm Dämmung oder die 2 cm von 18 auf 20 cm. Mit dem Regler hast du es geprüft. Die Werte aus beiden Aufgaben:

<table><tr><th>Dämmung</th><th>U in W/(m²·K)</th><th>Wärmestrom in W/m²</th><th>Innenoberfläche</th></tr><tr><td>0 cm</td><td>1,538</td><td>38,5</td><td>15,0 °C</td></tr><tr><td>2 cm</td><td>0,819</td><td>20,5</td><td>17,3 °C</td></tr><tr><td>10 cm</td><td>0,285</td><td>7,1</td><td>19,1 °C</td></tr><tr><td>12 cm</td><td>0,245</td><td>6,1</td><td>19,2 °C</td></tr><tr><td>18 cm</td><td>0,173</td><td>4,3</td><td>19,4 °C</td></tr><tr><td>20 cm</td><td>0,157</td><td>3,9</td><td>19,5 °C</td></tr></table>

Die ersten 2 cm sparen rund 18 W pro Quadratmeter, die Schritte von 18 auf 20 cm nur etwa 0,4 W. In der zweiten Aufgabe hast du die dünnste Schicht gesucht, mit der U höchstens 0,28 W/(m²·K) ist: 10 cm reichen knapp nicht (0,285), 12 cm schaffen es (0,245).

Zum Schluss zeigte das Diagramm den Temperaturverlauf durch die Wand mit 12 cm Dämmung: Im Ziegel sinkt die Linie nur wenig, in der Dämmschicht stürzt sie fast bis zur Außentemperatur ab.`,
    zh: `实验室里室内是 20 °C，室外是 −5 °C，温差为 25 K。最先看到的是一面 24 cm 厚、没有保温层的砖墙：U = 1.538 W/(m²·K)，每平方米热流 38.5 W，内表面 15.0 °C。在 3D 场景里，红色箭头表示热流：热流越强，箭头越长、越粗。

接着你猜哪个更省热量：最初的 2 cm 保温层，还是从 18 cm 加到 20 cm 的那 2 cm。然后用滑块做了验证。两个任务中读到的数值：

<table><tr><th>保温层</th><th>U，W/(m²·K)</th><th>热流，W/m²</th><th>内表面</th></tr><tr><td>0 cm</td><td>1.538</td><td>38.5</td><td>15.0 °C</td></tr><tr><td>2 cm</td><td>0.819</td><td>20.5</td><td>17.3 °C</td></tr><tr><td>10 cm</td><td>0.285</td><td>7.1</td><td>19.1 °C</td></tr><tr><td>12 cm</td><td>0.245</td><td>6.1</td><td>19.2 °C</td></tr><tr><td>18 cm</td><td>0.173</td><td>4.3</td><td>19.4 °C</td></tr><tr><td>20 cm</td><td>0.157</td><td>3.9</td><td>19.5 °C</td></tr></table>

最初的 2 cm 每平方米大约省下 18 W，从 18 cm 到 20 cm 只省下大约 0.4 W。在第二个任务里，你寻找让 U 不超过 0.28 W/(m²·K) 的最薄保温层：10 cm 差一点（0.285），12 cm 达标（0.245）。

最后，图表显示了加 12 cm 保温层的墙内温度分布：在砖层里曲线只下降一点，在保温层里则几乎一直降到室外温度。`,
    en: `In the lab it was 20 °C inside and −5 °C outside, so the temperature difference is 25 K. First you had a 24 cm brick wall without insulation: U = 1.538 W/(m²·K), heat flow 38.5 W per square metre, inner surface 15.0 °C. In the 3D scene the red arrows show the heat flow: the stronger it is, the longer and thicker they are.

Then you guessed what saves more: the first 2 cm of insulation or the 2 cm from 18 to 20 cm. You checked it with the slider. The values from both tasks:

<table><tr><th>Insulation</th><th>U in W/(m²·K)</th><th>Heat flow in W/m²</th><th>Inner surface</th></tr><tr><td>0 cm</td><td>1.538</td><td>38.5</td><td>15.0 °C</td></tr><tr><td>2 cm</td><td>0.819</td><td>20.5</td><td>17.3 °C</td></tr><tr><td>10 cm</td><td>0.285</td><td>7.1</td><td>19.1 °C</td></tr><tr><td>12 cm</td><td>0.245</td><td>6.1</td><td>19.2 °C</td></tr><tr><td>18 cm</td><td>0.173</td><td>4.3</td><td>19.4 °C</td></tr><tr><td>20 cm</td><td>0.157</td><td>3.9</td><td>19.5 °C</td></tr></table>

The first 2 cm save about 18 W per square metre, the step from 18 to 20 cm only about 0.4 W. In the second task you looked for the thinnest layer that brings U down to at most 0.28 W/(m²·K): 10 cm just miss it (0.285), 12 cm achieve it (0.245).

Finally the diagram showed the temperature through the wall with 12 cm of insulation: in the brick the line falls only a little, in the insulation it plunges almost to the outside temperature.`
  },
  why: {
    de: `Wärme fließt von selbst vom Warmen zum Kalten. Durch die festen Schichten der Wand geschieht das vor allem durch [[waermeleitung]]. Jede Schicht bremst diesen Fluss. Wie stark, hängt von zwei Dingen ab: von ihrer Dicke d und von ihrer Wärmeleitfähigkeit λ. Dick und schlecht leitend heißt: großer **Wärmedurchlasswiderstand** R = d/λ.

Denk an Wasser, das durch mehrere Filter hintereinander gedrückt wird. Durch jeden Filter fließt dasselbe Wasser, und jeder braucht einen Teil des Drucks. Genauso ist es bei der Wand: Durch jede Schicht fließt dieselbe Wärme, jede braucht einen Teil des Temperaturunterschieds, und die Widerstände **addieren** sich. Dazu kommen zwei kleine Übergangswiderstände, weil auch der Weg von der Raumluft in die Wand und von der Wand in die Außenluft die Wärme etwas aufhält.

Warum ist Dämmstoff so wirksam? Er besteht zum größten Teil aus Luft, die in kleinen Poren festsitzt. Ruhende Luft leitet Wärme sehr schlecht, und in den engen Poren kann sie kaum strömen. Deshalb bringt 1 cm Dämmstoff hier so viel wie 14 cm Ziegel. Mit nur 12 cm Dämmung sinkt der Wärmestrom durch die Ziegelwand von 38,5 auf 6,1 W pro Quadratmeter, und die Heizung muss durch diese Wand viel weniger Wärme nachliefern.

Warum bringt jede weitere Schicht weniger? Jede 2 cm Dämmung vergrößern R um denselben Betrag, etwa 0,57 m²·K/W. U ist aber der **Kehrwert** der Summe. Ist die Summe klein, wie 0,65 bei der nackten Wand, verdoppelt ein Zusatz von 0,57 die Summe fast. Ist die Summe schon groß, wie 5,8 bei 18 cm, ändert derselbe Zusatz nur noch wenig.

Auch der Temperaturverlauf folgt daraus: Durch alle Schichten fließt derselbe Wärmestrom. Wo der Widerstand groß ist, muss die Temperatur stark abfallen, damit genauso viel Wärme hindurchkommt.`,
    zh: `热量会自发地从高温处流向低温处。在墙的固体层里，主要靠[[waermeleitung]]。每一层都阻碍这股热流。阻碍多大取决于两点：厚度 d 和导热系数 λ。又厚又不导热，就意味着**热阻** R = d/λ 很大。

想象水被压着依次流过几个过滤器。流过每个过滤器的是同样多的水，每个过滤器都要用掉一部分压力。墙也一样：穿过每一层的是同一股热量，每一层都要占去一部分温差，各层热阻**相加**。此外还有两个较小的换热热阻，因为热量从室内空气进入墙、再从墙传到室外空气时，也会受到一点阻碍。

保温材料为什么这么有效？它大部分是被困在小孔里的空气。静止的空气导热很差，而在细小的孔里空气几乎流动不起来。所以在这里，1 cm 保温材料顶得上 14 cm 砖。只要加 12 cm 保温层，穿过砖墙的热流就从每平方米 38.5 W 降到 6.1 W，暖气为这面墙补充的热量就少得多。

为什么每加一层效果越来越小？每加 2 cm 保温层，R 增加同样的数值，约 0.57 m²·K/W。但 U 是总热阻的**倒数**。总热阻小时，比如裸墙的 0.65，再加 0.57 几乎让它翻倍。总热阻已经很大时，比如 18 cm 时的 5.8，同样的增加就改变不了多少了。

温度分布也由此而来：穿过各层的是同一股热流。热阻大的地方，温度必须降得多，才能让同样多的热量通过。`,
    en: `Heat flows by itself from warm to cold. Through the solid layers of a wall this happens mainly by [[waermeleitung]]. Each layer slows the flow. How much depends on two things: its thickness d and its thermal conductivity λ. Thick and poorly conducting means a large **thermal resistance** R = d/λ.

Think of water being pushed through several filters one after the other. The same water flows through every filter, and each one uses up part of the pressure. It is the same with the wall: the same heat flows through every layer, each one takes part of the temperature difference, and the resistances **add**. On top come two small surface resistances, because the way from the room air into the wall and from the wall into the outside air also holds the heat up a little.

Why is insulation so effective? Most of it is air trapped in small pores. Still air conducts heat very poorly, and in the narrow pores it can hardly flow. So here 1 cm of insulation does as much as 14 cm of brick. With only 12 cm of insulation the heat flow through the brick wall falls from 38.5 to 6.1 W per square metre, and the heating has to replace much less heat through this wall.

Why does each further layer bring less? Every 2 cm of insulation raise R by the same amount, about 0.57 m²·K/W. But U is the **reciprocal** of the sum. If the sum is small, like 0.65 for the bare wall, adding 0.57 nearly doubles it. If the sum is already large, like 5.8 at 18 cm, the same addition changes little.

The temperature profile follows too: the same heat flow passes through all layers. Where the resistance is large, the temperature has to drop a lot so that the same amount of heat gets through.`
  },
  formula: {
    intro: {
      de: 'Die Rechnung hat drei Schritte: Widerstände addieren, Kehrwert bilden, mit Fläche und Temperaturunterschied malnehmen. Sie gilt für den gleichmäßigen Zustand: Die Temperaturen innen und außen bleiben konstant. Außerdem setzt sie ebene, durchgehende Schichten ohne Wärmebrücken voraus.',
      zh: '计算分三步：热阻相加，取倒数，再乘以面积和温差。它适用于稳定状态，即室内外温度保持不变。此外还假定各层是平整、连续的，没有热桥。',
      en: 'The calculation has three steps: add the resistances, take the reciprocal, multiply by area and temperature difference. It holds in the steady state: the temperatures inside and outside stay constant. It also assumes flat, continuous layers without thermal bridges.'
    },
    eq: 'U = 1 / (R_si + d₁/λ₁ + d₂/λ₂ + R_se)    P = U · A · ΔT',
    read: {
      de: 'U gleich eins durch die Summe aller Widerstände. Wärmeleistung gleich U mal Fläche mal Temperaturunterschied.',
      zh: 'U 等于一除以所有热阻之和。热流功率等于 U 乘以面积乘以温差。',
      en: 'U equals one over the sum of all resistances. Heat power equals U times area times temperature difference.'
    },
    symbols: [
      ['U', { de: 'U-Wert in W/(m²·K)', zh: 'U 值，单位 W/(m²·K)', en: 'U-value in W/(m²·K)' }],
      ['d, λ', { de: 'Dicke in m und Wärmeleitfähigkeit in W/(m·K) einer Schicht: Ziegel 0,5, Dämmstoff 0,035', zh: '某一层的厚度（m）和导热系数 W/(m·K)：砖 0.5，保温材料 0.035', en: 'thickness in m and thermal conductivity in W/(m·K) of a layer: brick 0.5, insulation 0.035' }],
      ['R_si, R_se', { de: 'Übergangswiderstände an den Oberflächen; Normwerte für eine Außenwand: innen 0,13, außen 0,04 m²·K/W', zh: '表面换热热阻；外墙的标准取值：内侧 0.13、外侧 0.04 m²·K/W', en: 'surface resistances; standard values for an outer wall: inside 0.13, outside 0.04 m²·K/W' }],
      ['A, ΔT', { de: 'Wandfläche in m² und Temperaturunterschied in K', zh: '墙面积（m²）和温差（K）', en: 'wall area in m² and temperature difference in K' }],
      ['P, q', { de: 'Wärmestrom in W; pro Quadratmeter q = U · ΔT in W/m²', zh: '热流功率（W）；每平方米 q = U · ΔT（W/m²）', en: 'heat flow in W; per square metre q = U · ΔT in W/m²' }]
    ],
    example: {
      de: `Ziegelwand mit 12 cm Dämmung, alle Dicken in Metern:

R = 0,13 + 0,24/0,5 + 0,12/0,035 + 0,04 = 0,13 + 0,48 + 3,43 + 0,04 = **4,08 m²·K/W**

U = 1 / 4,08 = **0,245 W/(m²·K)** und q = 0,245 · 25 = **6,1 W/m²**.

Für eine Wandfläche von 100 m² sind das P = 0,245 · 100 · 25 ≈ 613 W. Ohne Dämmung wären es etwa 3 846 W, also mehr als sechsmal so viel.

Auch die Innenoberfläche lässt sich berechnen. Am inneren Übergang fällt die Temperatur um q · R_si ab: 6,1 · 0,13 ≈ 0,8 K, also 19,2 °C.`,
      zh: `加 12 cm 保温层的砖墙，厚度全部用米：

R = 0.13 + 0.24/0.5 + 0.12/0.035 + 0.04 = 0.13 + 0.48 + 3.43 + 0.04 = **4.08 m²·K/W**

U = 1 / 4.08 = **0.245 W/(m²·K)**，q = 0.245 · 25 = **6.1 W/m²**。

墙面积为 100 m² 时，P = 0.245 · 100 · 25 ≈ 613 W。没有保温层时约为 3 846 W，是它的六倍多。

内表面温度也能算出来。在内侧换热处温度下降 q · R_si：6.1 · 0.13 ≈ 0.8 K，所以是 19.2 °C。`,
      en: `Brick wall with 12 cm of insulation, all thicknesses in metres:

R = 0.13 + 0.24/0.5 + 0.12/0.035 + 0.04 = 0.13 + 0.48 + 3.43 + 0.04 = **4.08 m²·K/W**

U = 1 / 4.08 = **0.245 W/(m²·K)** and q = 0.245 · 25 = **6.1 W/m²**.

For a wall area of 100 m² that is P = 0.245 · 100 · 25 ≈ 613 W. Without insulation it would be about 3,846 W, more than six times as much.

The inner surface can be calculated too. At the inner surface the temperature drops by q · R_si: 6.1 · 0.13 ≈ 0.8 K, giving 19.2 °C.`
    },
    deeper: {
      de: 'Die Temperatur fällt in jeder Schicht um q · R. Bei 12 cm Dämmung: innerer Übergang 0,8 K, Ziegel 2,9 K, Dämmung 21,0 K, äußerer Übergang 0,2 K, zusammen 25 K (die gerundeten Werte ergeben 24,9 K). Das ist wie bei einer Reihenschaltung im Stromkreis: q entspricht der Stromstärke, ΔT der Spannung, R dem Widerstand.',
      zh: '每一层的温降等于 q · R。加 12 cm 保温层时：内侧换热 0.8 K，砖层 2.9 K，保温层 21.0 K，外侧换热 0.2 K，合计 25 K（各舍入值相加为 24.9 K）。这和电路中的串联很像：q 相当于电流，ΔT 相当于电压，R 相当于电阻。',
      en: 'The temperature drops by q · R in each layer. With 12 cm of insulation: inner surface 0.8 K, brick 2.9 K, insulation 21.0 K, outer surface 0.2 K, 25 K in total (the rounded values add up to 24.9 K). This is like a series circuit: q corresponds to current, ΔT to voltage, R to resistance.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so dicke Dämmung halbiert den Wärmeverlust immer.“', zh: '“保温层加厚一倍，热损失总会减半。”', en: '"Twice as thick insulation always halves the heat loss."' },
      fix: {
        de: 'Nur der Widerstand der Dämmschicht verdoppelt sich. Die Wand und die Übergänge bleiben gleich. Von 10 auf 20 cm sinkt U von 0,285 auf 0,157, also nicht ganz auf die Hälfte.',
        zh: '翻倍的只是保温层的热阻，墙体和换热热阻不变。从 10 cm 加到 20 cm，U 从 0.285 降到 0.157，并没有降到一半。',
        en: 'Only the resistance of the insulation doubles. The wall and the surface resistances stay. From 10 to 20 cm U falls from 0.285 to 0.157, not quite to half.'
      }
    },
    {
      claim: { de: '„24 cm Ziegel dämmen viel besser als ein paar Zentimeter leichter Dämmstoff.“', zh: '“24 cm 厚的砖墙比几厘米轻飘飘的保温材料隔热好得多。”', en: '"24 cm of brick insulate much better than a few centimetres of light insulating material."' },
      fix: {
        de: 'Es zählt nicht die Masse, sondern d/λ. 24 cm Ziegel haben R = 0,48 m²·K/W, 2 cm Dämmstoff schon 0,57 m²·K/W. Schwere Wände speichern Wärme gut, leiten sie aber auch.',
        zh: '起作用的不是质量，而是 d/λ。24 cm 砖的 R = 0.48 m²·K/W，2 cm 保温材料已经有 0.57 m²·K/W。厚重的墙善于储热，但也会导热。',
        en: 'What counts is not mass but d/λ. 24 cm of brick have R = 0.48 m²·K/W, 2 cm of insulation already 0.57 m²·K/W. Heavy walls store heat well, but they conduct it too.'
      }
    },
    {
      claim: { de: '„Ein großer U-Wert ist gut.“', zh: '“U 值大是好事。”', en: '"A large U-value is good."' },
      fix: {
        de: 'Umgekehrt: U sagt, wie viel Wärme durch 1 m² bei 1 K Unterschied fließt. Für Dämmung soll U klein sein, der Widerstand R dagegen groß.',
        zh: '正好相反：U 表示温差 1 K 时有多少热量流过 1 m²。要保温，U 应当小，热阻 R 应当大。',
        en: 'It is the other way round: U tells how much heat flows through 1 m² at a difference of 1 K. For insulation U should be small and the resistance R large.'
      }
    },
    {
      claim: { de: '„Dämmstoff wärmt das Haus.“', zh: '“保温材料给房子加热。”', en: '"Insulation warms the house."' },
      fix: {
        de: 'Er erzeugt keine Wärme. Er verringert nur den Wärmestrom nach außen, sodass die Heizung weniger nachliefern muss.',
        zh: '它不产生热量，只是减小向外的热流，让暖气需要补充的热量更少。',
        en: 'It produces no heat. It only reduces the flow to the outside, so the heating has to supply less.'
      }
    }
  ],
  life: {
    de: `**Schimmel:** Feuchte Raumluft gibt an kalten Flächen Feuchtigkeit ab. Je wärmer die Innenoberfläche ist, desto seltener wird sie feucht und desto geringer ist die Schimmelgefahr. Lüften bleibt trotzdem nötig.

**Kleidung:** Daunenjacken und dicke Wollpullover nutzen denselben Trick wie Dämmplatten: Sie halten Luft fest.

**Wärme und die Erde:** Auch die Erde hat eine Art Dämmung, ihre Atmosphäre, die allerdings vor allem die [[waermestrahlung]] bremst. Darum geht es in der nächsten Lektion „Die Strahlungsbilanz der Erde“.`,
    zh: `**发霉：** 潮湿的室内空气会在冷的表面上析出水分。内表面越暖，就越不容易受潮，发霉的风险也越小。不过通风仍然是必要的。

**衣服：** 羽绒服和厚毛衣用的是和保温板一样的窍门：把空气留住。

**热量与地球：** 地球也有一种“保温层”，就是大气层，不过它主要阻挡的是[[waermestrahlung]]。下一课《地球的辐射平衡》就讲这个。`,
    en: `**Mould:** humid room air gives off moisture on cold surfaces. The warmer the inner surface, the less often it gets damp and the smaller the risk of mould. Airing the rooms is still necessary.

**Clothing:** down jackets and thick wool jumpers use the same trick as insulation boards: they hold air in place.

**Heat and the Earth:** the Earth has a kind of insulation too, its atmosphere, which however mainly holds back [[waermestrahlung]]. That is the topic of the next lesson, "The Earth's radiation balance".`
  },
  quiz: [
    {
      q: { de: 'Eine Wand hat U = 0,5 W/(m²·K) und 40 m² Fläche. Innen und außen unterscheiden sich um 20 K, gleichbleibend. Wie groß ist der Wärmestrom?', zh: '一面墙 U = 0.5 W/(m²·K)，面积 40 m²，室内外温差恒为 20 K。热流功率是多少？', en: 'A wall has U = 0.5 W/(m²·K) and an area of 40 m². Inside and outside differ by a constant 20 K. How large is the heat flow?' },
      options: [
        { de: '400 W', zh: '400 W', en: '400 W' },
        { de: '20 W', zh: '20 W', en: '20 W' },
        { de: '1600 W', zh: '1600 W', en: '1600 W' }
      ],
      answer: 0,
      explain: { de: 'P = U · A · ΔT = 0,5 · 40 · 20 W = 400 W.', zh: 'P = U · A · ΔT = 0.5 · 40 · 20 W = 400 W。', en: 'P = U · A · ΔT = 0.5 · 40 · 20 W = 400 W.' }
    },
    {
      q: { de: 'Die Widerstände einer Wand ergeben zusammen 2 m²·K/W. Eine zusätzliche Schicht bringt weitere 2 m²·K/W. Was passiert mit U?', zh: '一面墙的总热阻为 2 m²·K/W。再加一层，热阻又增加 2 m²·K/W。U 会怎样？', en: 'The resistances of a wall add up to 2 m²·K/W. An extra layer adds another 2 m²·K/W. What happens to U?' },
      options: [
        { de: 'U sinkt von 0,5 auf 0,25 W/(m²·K).', zh: 'U 从 0.5 降到 0.25 W/(m²·K)。', en: 'U falls from 0.5 to 0.25 W/(m²·K).' },
        { de: 'U steigt von 2 auf 4 W/(m²·K).', zh: 'U 从 2 升到 4 W/(m²·K)。', en: 'U rises from 2 to 4 W/(m²·K).' },
        { de: 'U wird null.', zh: 'U 变为零。', en: 'U becomes zero.' }
      ],
      answer: 0,
      explain: { de: 'U = 1/ΣR: vorher 1/2 = 0,5, nachher 1/4 = 0,25 W/(m²·K).', zh: 'U = 1/ΣR：之前 1/2 = 0.5，之后 1/4 = 0.25 W/(m²·K)。', en: 'U = 1/ΣR: before 1/2 = 0.5, afterwards 1/4 = 0.25 W/(m²·K).' }
    },
    {
      q: { de: 'Durch eine Wand aus Ziegel (R = 0,48 m²·K/W) und Dämmstoff (R = 3,43 m²·K/W) fließt gleichmäßig Wärme. In welcher der beiden Schichten fällt die Temperatur stärker?', zh: '热量稳定地流过由砖（R = 0.48 m²·K/W）和保温材料（R = 3.43 m²·K/W）组成的墙。两层中哪一层的温降更大？', en: 'Heat flows steadily through a wall of brick (R = 0.48 m²·K/W) and insulation (R = 3.43 m²·K/W). In which of the two layers does the temperature drop more?' },
      options: [
        { de: 'Im Dämmstoff, weil sein Widerstand größer ist.', zh: '保温材料，因为它的热阻更大。', en: 'In the insulation, because its resistance is larger.' },
        { de: 'Im Ziegel, weil er schwerer ist.', zh: '砖层，因为它更重。', en: 'In the brick, because it is heavier.' },
        { de: 'In beiden gleich, weil derselbe Wärmestrom hindurchfließt.', zh: '两层一样，因为通过的热流相同。', en: 'The same in both, because the same heat flows through.' }
      ],
      answer: 0,
      explain: { de: 'Der Temperaturabfall ist q · R. Bei gleichem q fällt die Temperatur dort am stärksten, wo R am größten ist.', zh: '温降等于 q · R。q 相同时，R 最大的地方温降最大。', en: 'The temperature drop is q · R. With the same q it is greatest where R is greatest.' }
    }
  ],
  ledger: [
    { v: 25, calc: () => 20 - (-5), note: 'ΔT' },
    { v: 1.538, calc: () => 1 / (0.13 + 0.24 / 0.5 + 0.04), note: 'U d=0' },
    { v: 38.5, calc: () => 25 / 0.65, note: 'q d=0' },
    { v: 15.0, calc: () => 20 - 25 / 0.65 * 0.13, note: 'inner surface d=0' },
    { v: 0.819, calc: () => 1 / (0.65 + 0.02 / 0.035), note: 'U d=2' },
    { v: 20.5, calc: () => 25 / (0.65 + 0.02 / 0.035), note: 'q d=2' },
    { v: 17.3, calc: () => 20 - 25 / (0.65 + 0.02 / 0.035) * 0.13, note: 'surface d=2' },
    { v: 0.285, calc: () => 1 / (0.65 + 0.10 / 0.035), note: 'U d=10' },
    { v: 7.1, calc: () => 25 / (0.65 + 0.10 / 0.035), note: 'q d=10' },
    { v: 19.1, calc: () => 20 - 25 / (0.65 + 0.10 / 0.035) * 0.13, note: 'surface d=10' },
    { v: 0.245, calc: () => 1 / (0.65 + 0.12 / 0.035), note: 'U d=12' },
    { v: 6.1, calc: () => 25 / (0.65 + 0.12 / 0.035), note: 'q d=12' },
    { v: 19.2, calc: () => 20 - 25 / (0.65 + 0.12 / 0.035) * 0.13, note: 'surface d=12' },
    { v: 0.173, calc: () => 1 / (0.65 + 0.18 / 0.035), note: 'U d=18' },
    { v: 4.3, calc: () => 25 / (0.65 + 0.18 / 0.035), note: 'q d=18' },
    { v: 19.4, calc: () => 20 - 25 / (0.65 + 0.18 / 0.035) * 0.13, note: 'surface d=18' },
    { v: 0.157, calc: () => 1 / (0.65 + 0.20 / 0.035), note: 'U d=20' },
    { v: 3.9, calc: () => 25 / (0.65 + 0.20 / 0.035), note: 'q d=20' },
    { v: 19.5, calc: () => 20 - 25 / (0.65 + 0.20 / 0.035) * 0.13, note: 'surface d=20' },
    { v: 18, calc: () => 25 / 0.65 - 25 / (0.65 + 0.02 / 0.035), approx: true, note: 'saving of first 2 cm' },
    { v: 0.4, calc: () => 25 / (0.65 + 0.18 / 0.035) - 25 / (0.65 + 0.20 / 0.035), approx: true, note: 'saving 18->20 cm' },
    { v: 14, calc: () => 0.5 / 0.035, approx: true, note: 'brick cm equal to 1 cm insulation' },
    { v: 0.57, calc: () => 0.02 / 0.035, note: 'R of 2 cm insulation' },
    { v: 0.65, calc: () => 0.13 + 0.48 + 0.04, note: 'R bare wall' },
    { v: 5.8, calc: () => 0.65 + 0.18 / 0.035, note: 'R at 18 cm' },
    { v: 0.48, calc: () => 0.24 / 0.5, note: 'R brick' },
    { v: 3.43, calc: () => 0.12 / 0.035, note: 'R 12 cm insulation' },
    { v: 4.08, calc: () => 0.65 + 0.12 / 0.035, note: 'R total d=12' },
    { v: 613, calc: () => 100 * 25 / (0.65 + 0.12 / 0.035), approx: true, note: 'P for 100 m²' },
    { v: 3846, calc: () => 100 * 25 / 0.65, approx: true, note: 'P without insulation' },
    { v: 0.8, calc: () => 0.13 * 25 / (0.65 + 0.12 / 0.035), note: 'drop inner surface' },
    { v: 2.9, calc: () => 0.48 * 25 / (0.65 + 0.12 / 0.035), note: 'drop brick' },
    { v: 21.0, calc: () => 0.12 / 0.035 * 25 / (0.65 + 0.12 / 0.035), note: 'drop insulation' },
    { v: 0.2, calc: () => 0.04 * 25 / (0.65 + 0.12 / 0.035), note: 'drop outer surface' },
    { v: 400, calc: () => 0.5 * 40 * 20, note: 'quiz 1' },
    { v: 1600, calc: () => 40 / 0.5 * 20, note: 'quiz 1 wrong' },
    { v: 0.25, calc: () => 1 / 4, note: 'quiz 2' },
    { v: 24.9, calc: () => 0.8 + 2.9 + 21.0 + 0.2, note: 'sum of rounded drops' }
  ]
});
