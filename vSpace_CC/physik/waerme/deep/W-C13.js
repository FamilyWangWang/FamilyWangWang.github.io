/* W-C13 · Wissen: Duschen oder Baden / 淋浴还是泡澡 / Shower or bath */
Lab.deep({
  id: 'W-C13',
  lead: {
    de: 'Warmes Wasser ist gespeicherte [[energie]]: Um Wasser zu erwärmen, braucht man **Q = c · m · ΔT**. Die Energie wächst mit der Wassermenge – und bei der Dusche ist die Wassermenge **Durchfluss mal Zeit**. Deshalb entscheidet die Dauer, ob Duschen oder Baden günstiger ist.',
    zh: '热水就是储存起来的[[energie]]：加热水需要 **Q = c · m · ΔT**。能量随水量增大——而淋浴的水量等于**流量乘以时间**。所以淋浴和泡澡哪个更省，取决于淋浴要多久。',
    en: 'Hot water is stored [[energie|energy]]: heating water takes **Q = c · m · ΔT**. The energy grows with the amount of water – and for a shower the amount is **flow rate times time**. So the duration decides whether showering or bathing is cheaper.'
  },
  seen: {
    de: `In der Simulation wird Leitungswasser von 10 °C auf 40 °C erwärmt, also um ΔT = 30 K. Die Wanne fasst 150 L. Eine normale Dusche liefert 12 L pro Minute, der Sparduschkopf 6 L pro Minute.

Zuerst solltest du schätzen: Eine 5-Minuten-Dusche mit normalem Kopf verbraucht 5 · 12 L = **60 L**. Das sind 2,10 kWh – das Vollbad braucht dagegen 5,24 kWh. Die Dusche liegt also bei weniger als der Hälfte (genau 40 %). Das passt zur ersten Antwortmöglichkeit: „weniger als die Hälfte“.

Dann hast du die Zeit verlängert und beide Duschköpfe geprüft:

<table><tr><th>Duschkopf</th><th>Zeit</th><th>Wasser</th><th>Energie</th></tr><tr><td>normal</td><td>12 min</td><td>144 L</td><td>5,03 kWh</td></tr><tr><td>normal</td><td>13 min</td><td>156 L</td><td>5,45 kWh</td></tr><tr><td>Spar</td><td>24 min</td><td>144 L</td><td>5,03 kWh</td></tr><tr><td>Spar</td><td>25 min</td><td>150 L</td><td>5,24 kWh</td></tr></table>

Mit dem normalen Kopf wird das Bad bei 13 Minuten erreicht und überschritten, bei 12 Minuten sind es erst 144 L. Mit dem Sparduschkopf dauert es doppelt so lang: Bei 25 Minuten sind es genau 150 L, also so viel wie das Vollbad.`,
    zh: `模拟中，自来水从 10 °C 加热到 40 °C，即 ΔT = 30 K。浴缸容量为 150 L。普通淋浴每分钟出水 12 L，节水淋浴头每分钟 6 L。

你先做了估计：用普通淋浴头淋浴 5 分钟，用水 5 · 12 L = **60 L**，对应 2.10 kWh；而满浴缸需要 5.24 kWh。所以淋浴不到一半（准确说是 40 %）。

然后你延长时间，检验了两种淋浴头：

<table><tr><th>淋浴头</th><th>时间</th><th>水量</th><th>能量</th></tr><tr><td>普通</td><td>12 min</td><td>144 L</td><td>5.03 kWh</td></tr><tr><td>普通</td><td>13 min</td><td>156 L</td><td>5.45 kWh</td></tr><tr><td>节水</td><td>24 min</td><td>144 L</td><td>5.03 kWh</td></tr><tr><td>节水</td><td>25 min</td><td>150 L</td><td>5.24 kWh</td></tr></table>

用普通淋浴头，13 分钟时达到并超过浴缸用量，12 分钟时只有 144 L。用节水淋浴头要花两倍的时间：25 分钟时正好是 150 L，与满浴缸一样多。`,
    en: `In the simulation, tap water is heated from 10 °C to 40 °C, so ΔT = 30 K. The tub holds 150 L. A normal shower delivers 12 L per minute, the water-saving head 6 L per minute.

First you estimated: a 5-minute shower with the normal head uses 5 · 12 L = **60 L**. That is 2.10 kWh – the full bath needs 5.24 kWh. So the shower is below half (exactly 40 %).

Then you lengthened the time and tested both heads:

<table><tr><th>Head</th><th>Time</th><th>Water</th><th>Energy</th></tr><tr><td>normal</td><td>12 min</td><td>144 L</td><td>5.03 kWh</td></tr><tr><td>normal</td><td>13 min</td><td>156 L</td><td>5.45 kWh</td></tr><tr><td>saving</td><td>24 min</td><td>144 L</td><td>5.03 kWh</td></tr><tr><td>saving</td><td>25 min</td><td>150 L</td><td>5.24 kWh</td></tr></table>

With the normal head the bath amount is reached and passed at 13 minutes; at 12 minutes it is only 144 L. With the water-saving head it takes twice as long: at 25 minutes it is exactly 150 L, the same as the full bath.`
  },
  why: {
    de: `Wasser nimmt beim Erwärmen sehr viel Energie auf. Das sagt die [[waermekapazitaet|spezifische Wärmekapazität]] c = 4190 J/(kg · K): Man muss 4190 J zuführen, damit 1 kg Wasser um 1 K wärmer wird. Das ist etwa zehnmal so viel wie bei Eisen. Wasser ist also ein guter Energiespeicher – und warmes Wasser ist deshalb teuer.

Die Energie hängt von drei Dingen ab: von der Wassermenge m, vom Stoff (c) und von der Temperaturdifferenz ΔT. Entscheidend ist der **Unterschied** zwischen Start und Ziel, nicht die Endtemperatur allein. In der Simulation ist ΔT immer 30 K, und c ändert sich nicht. Dann bleibt nur noch die Masse: Doppelte Wassermenge heißt doppelte Energie.

Bei der Dusche ist die Masse Durchfluss mal Zeit. Der Sparduschkopf halbiert den Durchfluss. Bei gleicher Duschzeit spart er also die Hälfte der Energie; will man dieselbe Energie wie vorher, kann man doppelt so lange duschen.

Ein Vergleich: Die Wanne ist ein Eimer mit festem Inhalt. Die Dusche ist ein Hahn, der den Eimer Liter für Liter füllt – irgendwann ist er so voll wie die Wanne, und danach läuft er „über“. Dieser Zeitpunkt hängt nur davon ab, wie schnell der Hahn läuft.

Warum Kilowattstunden? Die Haushaltsenergie wird in kWh abgerechnet. Eine Kilowattstunde ist die Energie, die ein Gerät mit 1 kW Leistung in einer Stunde umsetzt – das sind 3,6 MJ. Ein Liter erwärmtes Wasser braucht also nur etwa 0,035 kWh, 150 Liter dagegen mehr als 5 kWh. Erst die große Menge macht das Bad so energiehungrig.

Wichtig: Die Rechnung gilt für die Wassermenge, die tatsächlich warm wird. Sie sagt nichts über das Wasser, das beim Warten auf warmes Wasser kalt im Rohr abläuft.`,
    zh: `水在升温时要吸收很多能量。这由[[waermekapazitaet|比热容]] c = 4190 J/(kg · K) 表示：要让 1 kg 水升高 1 K，必须供给 4190 J。这大约是铁的十倍。所以水是很好的储能物质——也正因为如此，热水很“贵”。

能量取决于三个量：水量 m、物质种类（c）和温度差 ΔT。起决定作用的是起点与终点之间的**差**，而不是终点温度本身。在模拟中 ΔT 始终是 30 K，c 也不变。于是只剩质量：水量加倍，能量就加倍。

淋浴时，质量等于流量乘以时间。节水淋浴头使流量减半。淋浴时间相同，它就节省一半能量；若想用掉和以前一样多的能量，则可以淋浴两倍长的时间。

打个比方：浴缸是容积固定的桶，淋浴则是一个水龙头，一升一升往桶里灌——总有一刻桶和浴缸一样满，之后就“溢出”了。这一刻只取决于水龙头流得多快。

为什么用千瓦时？家庭用能按 kWh 计费。1 千瓦时是功率 1 kW 的设备工作一小时所转化的能量，即 3.6 MJ。所以加热一升水只需约 0.035 kWh，而 150 升却需要超过 5 kWh。正是水量大，才让泡澡这么耗能。

要注意：这个计算针对的是真正被加热的水量。至于等热水时从水管里白白流走的冷水，它并没有说明。`,
    en: `Water takes up a great deal of energy when it is heated. That is what the [[waermekapazitaet|specific heat capacity]] c = 4190 J/(kg · K) says: 4190 J must be supplied to make 1 kg of water warmer by 1 K. That is about ten times as much as for iron. So water is a good energy store – and that is why hot water is expensive.

The energy depends on three things: the amount of water m, the substance (c) and the temperature difference ΔT. What counts is the **difference** between start and target, not the final temperature alone. In the simulation ΔT is always 30 K and c does not change. Only the mass is left: twice the water means twice the energy.

For a shower the mass is flow rate times time. The water-saving head halves the flow rate. For the same shower time it saves half the energy; if you want the same energy as before, you can shower twice as long.

A comparison: the tub is a bucket of fixed size. The shower is a tap that fills the bucket litre by litre – at some point it is as full as the tub, and after that it "overflows". That moment depends only on how fast the tap runs.

Why kilowatt hours? Household energy is billed in kWh. One kilowatt hour is the energy a device of 1 kW converts in one hour – that is 3.6 MJ. So heating one litre takes only about 0.035 kWh, while 150 litres take more than 5 kWh. Only the large amount makes the bath so energy-hungry.

Important: the calculation covers the water that is actually heated. It says nothing about the cold water that runs off in the pipe while you wait for warm water.`
  },
  formula: {
    intro: {
      de: 'Dieselbe Formel wie in der Lektion zur Wärmekapazität: die Energie, die man braucht, um eine Wassermenge um ΔT zu erwärmen. Sie gilt, wenn keine Wärme verloren geht und c im ganzen Bereich als konstant gilt. Für den Vergleich muss man sie nur noch von Joule in Kilowattstunden umrechnen.',
      zh: '这与比热容那一课中的公式相同：把一定量的水升温 ΔT 所需的能量。它的前提是没有热量损失，且 c 在整个温度范围内视为常数。比较时只需再把焦耳换算成千瓦时。',
      en: 'The same formula as in the lesson on heat capacity: the energy needed to warm an amount of water by ΔT. It holds if no heat is lost and c is taken as constant over the whole range. For the comparison you only have to convert joules to kilowatt hours.'
    },
    eq: 'Q = c · m · ΔT',
    read: {
      de: 'Q gleich c mal m mal Delta T. Umrechnung: 1 kWh = 3,6 MJ = 3 600 000 J.',
      zh: 'Q 等于 c 乘 m 乘 ΔT。换算：1 kWh = 3.6 MJ = 3 600 000 J。',
      en: 'Q equals c times m times delta T. Conversion: 1 kWh = 3.6 MJ = 3,600,000 J.'
    },
    symbols: [
      ['Q', { de: 'zugeführte Wärme (Energie) in Joule (J) oder Kilowattstunden (kWh)', zh: '吸收的热量（能量），单位焦耳（J）或千瓦时（kWh）', en: 'heat (energy) supplied in joules (J) or kilowatt hours (kWh)' }],
      ['c', { de: 'spezifische Wärmekapazität von Wasser: 4190 J/(kg · K)', zh: '水的比热容：4190 J/(kg · K)', en: 'specific heat capacity of water: 4190 J/(kg · K)' }],
      ['m', { de: 'Masse des Wassers in kg (1 L Wasser ≈ 1 kg)', zh: '水的质量，单位 kg（1 L 水 ≈ 1 kg）', en: 'mass of the water in kg (1 L of water ≈ 1 kg)' }],
      ['ΔT', { de: 'Temperaturänderung in Kelvin (K): hier 40 °C − 10 °C = 30 K', zh: '温度变化，单位开尔文（K）：这里是 40 °C − 10 °C = 30 K', en: 'temperature change in kelvin (K): here 40 °C − 10 °C = 30 K' }]
    ],
    example: {
      de: `**Ein Liter:** Q = 4190 J/(kg · K) · 1 kg · 30 K = 125 700 J ≈ 126 kJ. Durch 3 600 000 J/kWh geteilt: ≈ **0,035 kWh**.

**Dusche, 5 min, normal:** m = 5 · 12 kg = 60 kg. Q = 4190 · 60 · 30 J = 7 542 000 J ≈ 7,5 MJ = **2,10 kWh**.

**Vollbad:** m = 150 kg. Q = 4190 · 150 · 30 J = 18 855 000 J ≈ 18,9 MJ ≈ **5,24 kWh**. Das ist 2,5-mal so viel wie die 5-Minuten-Dusche (150 : 60 = 2,5).`,
      zh: `**一升水：**Q = 4190 J/(kg · K) · 1 kg · 30 K = 125 700 J ≈ 126 kJ。除以 3 600 000 J/kWh：≈ **0.035 kWh**。

**淋浴 5 min，普通淋浴头：**m = 5 · 12 kg = 60 kg。Q = 4190 · 60 · 30 J = 7 542 000 J ≈ 7.5 MJ = **2.10 kWh**。

**满浴缸：**m = 150 kg。Q = 4190 · 150 · 30 J = 18 855 000 J ≈ 18.9 MJ ≈ **5.24 kWh**。这是 5 分钟淋浴的 2.5 倍（150 : 60 = 2.5）。`,
      en: `**One litre:** Q = 4190 J/(kg · K) · 1 kg · 30 K = 125,700 J ≈ 126 kJ. Divided by 3,600,000 J/kWh: ≈ **0.035 kWh**.

**Shower, 5 min, normal:** m = 5 · 12 kg = 60 kg. Q = 4190 · 60 · 30 J = 7,542,000 J ≈ 7.5 MJ = **2.10 kWh**.

**Full bath:** m = 150 kg. Q = 4190 · 150 · 30 J = 18,855,000 J ≈ 18.9 MJ ≈ **5.24 kWh**. That is 2.5 times the 5-minute shower (150 : 60 = 2.5).`
    }
  },
  mistakes: [
    {
      claim: { de: '„Duschen spart immer Energie gegenüber Baden.“', zh: '“淋浴总比泡澡省能量。”', en: '"Showering always saves energy compared with bathing."' },
      fix: {
        de: 'Das gilt nur für kurze Duschen. Mit dem normalen Kopf braucht man ab 13 Minuten mehr Wasser (156 L) als für das Vollbad (150 L). Entscheidend ist die verbrauchte Wassermenge, nicht die Art des Waschens.',
        zh: '只有淋浴时间短时才成立。用普通淋浴头，从 13 分钟起用水（156 L）就超过满浴缸（150 L）。关键是用水量，而不是洗澡的方式。',
        en: 'That is only true for short showers. With the normal head you use more water from 13 minutes on (156 L) than for the full bath (150 L). What counts is the amount of water used, not the way of washing.'
      }
    },
    {
      claim: { de: '„Erwärmt man auf 40 °C, braucht man 40 K mal c mal m.“', zh: '“加热到 40 °C，就是 40 K 乘 c 乘 m。”', en: '"Heating to 40 °C takes 40 K times c times m."' },
      fix: {
        de: 'In die Formel gehört die Temperatur**änderung**. Das Wasser startet bei 10 °C, also ist ΔT = 40 °C − 10 °C = 30 K. Mit 40 K wäre der Wert um ein Drittel zu groß.',
        zh: '公式里要代入的是温度的**变化量**。水从 10 °C 开始，所以 ΔT = 40 °C − 10 °C = 30 K。若用 40 K，结果会偏大三分之一。',
        en: 'The formula needs the temperature **change**. The water starts at 10 °C, so ΔT = 40 °C − 10 °C = 30 K. With 40 K the result would be a third too large.'
      }
    },
    {
      claim: { de: '„Der Sparduschkopf spart Energie, egal wie lange man duscht.“', zh: '“不管淋浴多久，节水淋浴头都能省能量。”', en: '"The water-saving head saves energy no matter how long you shower."' },
      fix: {
        de: 'Er halbiert nur den Durchfluss. Duscht man dadurch doppelt so lange, ist der Verbrauch wieder gleich: 12 min normal und 24 min Spar brauchen beide 144 L.',
        zh: '它只是把流量减半。如果因此淋浴时间加倍，用量又一样了：普通头 12 min 和节水头 24 min 都用 144 L。',
        en: 'It only halves the flow rate. If you then shower twice as long, the use is the same again: 12 min with the normal head and 24 min with the saving head both use 144 L.'
      }
    },
    {
      claim: { de: '„Die doppelte Wassermenge braucht dieselbe Energie, sie wird ja gleich warm.“', zh: '“水量加倍，能量不变，因为升高的温度一样。”', en: '"Twice the water needs the same energy, since it gets equally warm."' },
      fix: {
        de: 'Bei gleichem ΔT ist Q proportional zu m. Doppelte Masse heißt doppelte Energie: 2 L brauchen 0,07 kWh, 1 L nur 0,035 kWh.',
        zh: 'ΔT 相同时，Q 与 m 成正比。质量加倍，能量也加倍：2 L 需要 0.07 kWh，1 L 只需 0.035 kWh。',
        en: 'For the same ΔT, Q is proportional to m. Twice the mass means twice the energy: 2 L need 0.07 kWh, 1 L only 0.035 kWh.'
      }
    }
  ],
  life: {
    de: 'Im Haushalt macht warmes Wasser einen großen Teil des Energiebedarfs aus – ob die Wärme aus Gas, Öl, Strom oder einer Wärmepumpe kommt. Kürzere Duschen, Sparduschköpfe und eine etwas niedrigere Wassertemperatur senken Q direkt, denn m und ΔT stehen in der Formel. Wärme kann man auch gezielt verschieben: Im nächsten Thema, dem Kühlschrank (Lektion „Der Kühlschrank: Wärme wird nach hinten gepumpt“), wird Wärme aus dem Innenraum nach hinten gepumpt.',
    zh: '在家庭里，热水占了能源需求的很大一部分——不管热量来自燃气、燃油、电还是热泵。缩短淋浴时间、使用节水淋浴头、把水温调低一点，都会直接减小 Q，因为 m 和 ΔT 都在公式里。热量还可以被有意地“搬运”：下一课“冰箱：把热量泵到背面”中，热量就从冰箱内部被泵到背面。',
    en: 'In a household, hot water makes up a large part of the energy demand – whether the heat comes from gas, oil, electricity or a heat pump. Shorter showers, water-saving heads and a slightly lower water temperature reduce Q directly, because m and ΔT are in the formula. Heat can also be moved on purpose: in the next lesson, the fridge ("The fridge: heat is pumped to the back"), heat is pumped from the inside to the back.'
  },
  quiz: [
    {
      q: {
        de: 'Wasser von 10 °C wird auf 40 °C erwärmt (c = 4190 J/(kg · K), 1 L ≈ 1 kg, 1 L braucht 0,035 kWh). Wie viel Energie braucht man für 90 L?',
        zh: '水从 10 °C 加热到 40 °C（c = 4190 J/(kg · K)，1 L ≈ 1 kg，1 L 需要 0.035 kWh）。90 L 需要多少能量？',
        en: 'Water of 10 °C is heated to 40 °C (c = 4190 J/(kg · K), 1 L ≈ 1 kg, 1 L needs 0.035 kWh). How much energy does 90 L need?'
      },
      options: [
        { de: 'etwa 3,1 kWh', zh: '约 3.1 kWh', en: 'about 3.1 kWh' },
        { de: 'etwa 0,3 kWh', zh: '约 0.3 kWh', en: 'about 0.3 kWh' },
        { de: 'etwa 31 kWh', zh: '约 31 kWh', en: 'about 31 kWh' },
        { de: 'etwa 5,2 kWh', zh: '约 5.2 kWh', en: 'about 5.2 kWh' }
      ],
      answer: 0,
      explain: {
        de: '90 · 0,035 kWh ≈ 3,1 kWh. Das ist weniger als beim Vollbad mit 150 L (5,2 kWh), weil m kleiner ist.',
        zh: '90 · 0.035 kWh ≈ 3.1 kWh。比 150 L 的满浴缸（5.2 kWh）少，因为 m 更小。',
        en: '90 · 0.035 kWh ≈ 3.1 kWh. That is less than the full bath with 150 L (5.2 kWh), because m is smaller.'
      }
    },
    {
      q: {
        de: 'Eine Person duscht 10 Minuten mit dem Sparduschkopf (6 L/min), eine andere 5 Minuten mit dem normalen Kopf (12 L/min). Das Wasser wird in beiden Fällen von 10 °C auf 40 °C erwärmt. Wie verhalten sich die Energien?',
        zh: '一个人用节水淋浴头（6 L/min）淋浴 10 分钟，另一个人用普通淋浴头（12 L/min）淋浴 5 分钟。两种情况下水都从 10 °C 加热到 40 °C。两者的能量关系如何？',
        en: 'One person showers 10 minutes with the water-saving head (6 L/min), another 5 minutes with the normal head (12 L/min). In both cases the water is heated from 10 °C to 40 °C. How do the energies compare?'
      },
      options: [
        { de: 'Beide brauchen gleich viel (je 60 L).', zh: '两者一样多（各 60 L）。', en: 'Both need the same (60 L each).' },
        { de: 'Die Sparduschkopf-Dusche braucht die Hälfte.', zh: '节水淋浴头只需一半。', en: 'The water-saving shower needs half.' },
        { de: 'Die Sparduschkopf-Dusche braucht doppelt so viel.', zh: '节水淋浴头需要两倍。', en: 'The water-saving shower needs double.' }
      ],
      answer: 0,
      explain: {
        de: '10 · 6 L = 60 L und 5 · 12 L = 60 L. Bei gleichem ΔT ist Q nur von m abhängig, und m ist gleich.',
        zh: '10 · 6 L = 60 L，5 · 12 L = 60 L。ΔT 相同时 Q 只取决于 m，而 m 相同。',
        en: '10 · 6 L = 60 L and 5 · 12 L = 60 L. For the same ΔT, Q depends only on m, and m is the same.'
      }
    },
    {
      q: {
        de: 'Man will dieselbe Wassermenge statt von 10 °C auf 40 °C nur von 10 °C auf 25 °C erwärmen. Wie groß ist die nötige Energie im Vergleich?',
        zh: '同样多的水，不是从 10 °C 加热到 40 °C，而是只从 10 °C 加热到 25 °C。所需能量相比如何？',
        en: 'The same amount of water is heated only from 10 °C to 25 °C instead of from 10 °C to 40 °C. How does the energy needed compare?'
      },
      options: [
        { de: 'halb so groß (ΔT = 15 K statt 30 K)', zh: '一半（ΔT = 15 K，而不是 30 K）', en: 'half as large (ΔT = 15 K instead of 30 K)' },
        { de: 'ein Viertel so groß', zh: '四分之一', en: 'a quarter as large' },
        { de: 'gleich groß', zh: '一样大', en: 'the same' }
      ],
      answer: 0,
      explain: {
        de: 'Q ist proportional zu ΔT: 15 K : 30 K = 1 : 2. Nicht die Endtemperatur zählt, sondern der Temperaturunterschied.',
        zh: 'Q 与 ΔT 成正比：15 K : 30 K = 1 : 2。起作用的不是终点温度，而是温度差。',
        en: 'Q is proportional to ΔT: 15 K : 30 K = 1 : 2. What counts is not the final temperature but the temperature difference.'
      }
    }
  ],
  ledger: [
    { v: 30, calc: () => 40 - 10, note: 'ΔT in K' },
    { v: 60, calc: () => 5 * 12, note: 'L in 5 min normal' },
    { v: 2.10, calc: () => 60 * 4190 * 30 / 3.6e6, note: 'kWh for 60 L (sim shows 2 decimals)' },
    { v: 5.24, calc: () => 150 * 4190 * 30 / 3.6e6, note: 'kWh of full bath (sim: 2 decimals)' },
    { v: 40, calc: () => 60 / 150 * 100, note: 'shower share of bath in %' },
    { v: 144, calc: () => 12 * 12, note: 'L normal 12 min' },
    { v: 5.03, calc: () => 144 * 4190 * 30 / 3.6e6, note: 'kWh for 144 L' },
    { v: 156, calc: () => 13 * 12, note: 'L normal 13 min' },
    { v: 5.45, calc: () => 156 * 4190 * 30 / 3.6e6, note: 'kWh for 156 L' },
    { v: 144, calc: () => 24 * 6, note: 'L spar 24 min' },
    { v: 150, calc: () => 25 * 6, note: 'L spar 25 min' },
    { v: 125700, calc: () => 4190 * 1 * 30, note: 'J per litre' },
    { v: 126, calc: () => Math.round(4190 * 30 / 1000), note: 'kJ per litre' },
    { v: 0.035, calc: () => Math.round(4190 * 30 / 3.6e6 * 1000) / 1000, note: 'kWh per litre' },
    { v: 0.0349, calc: () => Math.round(4190 * 30 / 3.6e6 * 10000) / 10000, note: 'kWh per litre, 4 decimals' },
    { v: 7542000, calc: () => 4190 * 60 * 30, note: 'J for 60 kg' },
    { v: 7.5, calc: () => Math.round(4190 * 60 * 30 / 1e5) / 10, note: 'MJ for 60 kg' },
    { v: 18855000, calc: () => 4190 * 150 * 30, note: 'J for 150 kg' },
    { v: 18.9, calc: () => Math.round(4190 * 150 * 30 / 1e5) / 10, note: 'MJ for 150 kg' },
    { v: 2.5, calc: () => 150 / 60, note: 'bath : shower ratio' },
    { v: 0.07, calc: () => Math.round(2 * 4190 * 30 / 3.6e6 * 100) / 100, note: 'kWh for 2 L' },
    { v: 3.6, calc: () => 3600000 / 1e6, note: 'MJ per kWh' },
    { v: 3.1, calc: () => Math.round(90 * 4190 * 30 / 3.6e6 * 10) / 10, note: 'kWh for 90 L' },
    { v: 5.2, calc: () => Math.round(150 * 4190 * 30 / 3.6e6 * 10) / 10, note: 'kWh for 150 L' }
  ]
});
