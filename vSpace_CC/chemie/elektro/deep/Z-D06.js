/* Z-D06 · Wissen: Elektrolyse quantitativ: die Faraday-Gesetze / 定量电解：法拉第定律 / Quantitative electrolysis: Faraday's laws */
Lab.deep({
  id: 'Z-D06',
  lead: {
    de: 'Bei der [[elektrolyse|Elektrolyse]] kann man vorausberechnen, wie viel Metall sich abscheidet. Entscheidend ist die [[ladung|elektrische Ladung]] **Q = I · t**, die durch den Stromkreis fließt – und wie viele [[elektron_chem|Elektronen]] ein einzelnes [[ion|Ion]] braucht, um zum Atom zu werden.',
    zh: '在[[elektrolyse]]中，可以事先算出会析出多少金属。关键是流过电路的[[ladung|电荷量]] **Q = I · t**，以及一个[[ion]]变成原子需要多少个[[elektron_chem|电子]]。',
    en: 'In [[elektrolyse|electrolysis]] you can calculate in advance how much metal is deposited. What counts is the [[ladung|electric charge]] **Q = I · t** flowing through the circuit – and how many [[elektron_chem|electrons]] a single [[ion|ion]] needs to become an atom.'
  },
  seen: {
    de: `Im Labor stand ein Becherglas mit zwei Elektroden an einer Stromquelle. Am Minuspol, der [[kathode|Kathode]], schied sich Metall ab. Die Gegenelektrode, die [[anode|Anode]], war inert, sie löst sich also nicht auf. Die gelben Elektronen wanderten im Draht von der Anode zur Kathode. Je größer die Stromstärke, desto schneller liefen sie, und desto mehr Ladung kam in jeder Sekunde an.

Am Anfang flossen 0,5 A für 10 min in die Kupfersulfat-Lösung. Die Anzeige nannte Q = 300 C und eine Masse von 0,099 g. Dann hast du I = 1,0 A und t = 30 min eingestellt und danach zur Silbernitrat-Lösung gewechselt:

<table><tr><th>Lösung</th><th>I</th><th>t</th><th>Q</th><th>n(e⁻)</th><th>n(Metall)</th><th>m</th></tr><tr><td>CuSO₄</td><td>0,5 A</td><td>10 min</td><td>300 C</td><td>0,0031 mol</td><td>0,0016 mol</td><td>0,099 g</td></tr><tr><td>CuSO₄</td><td>1,0 A</td><td>30 min</td><td>1800 C</td><td>0,0187 mol</td><td>0,0093 mol</td><td>0,593 g</td></tr><tr><td>AgNO₃</td><td>1,0 A</td><td>30 min</td><td>1800 C</td><td>0,0187 mol</td><td>0,0187 mol</td><td>2,012 g</td></tr></table>

In den letzten beiden Zeilen ist die Zahl der Elektronen gleich. Trotzdem entstehen doppelt so viele Mol Silber wie Kupfer, und die Silbermasse ist etwa 3,4-mal so groß.

Das Diagramm zeigt die abgeschiedene Masse über der Zeit: eine Gerade durch den Nullpunkt. Achte auf die Achse: Beim Wechsel zu Silber passt sie sich an. Gerade und Punkt sehen dann gleich aus, aber die Zahlen an der m-Achse sind größer.`,
    zh: `实验室里有一个烧杯，两个电极接在电源上。金属析出在负极，也就是[[kathode]]上。另一个电极是[[anode]]，它是惰性的，不会溶解。黄色的电子在导线中从阳极移向阴极。电流越大，它们走得越快，每秒到达的电荷量也越多。

开始时，0.5 A 的电流在硫酸铜溶液中通了 10 min。读数为 Q = 300 C，析出质量 0.099 g。然后你设定 I = 1.0 A、t = 30 min，再换成硝酸银溶液：

<table><tr><th>溶液</th><th>I</th><th>t</th><th>Q</th><th>n(e⁻)</th><th>n(金属)</th><th>m</th></tr><tr><td>CuSO₄</td><td>0.5 A</td><td>10 min</td><td>300 C</td><td>0.0031 mol</td><td>0.0016 mol</td><td>0.099 g</td></tr><tr><td>CuSO₄</td><td>1.0 A</td><td>30 min</td><td>1800 C</td><td>0.0187 mol</td><td>0.0093 mol</td><td>0.593 g</td></tr><tr><td>AgNO₃</td><td>1.0 A</td><td>30 min</td><td>1800 C</td><td>0.0187 mol</td><td>0.0187 mol</td><td>2.012 g</td></tr></table>

后两行中电子的数目相同，但生成的银的物质的量是铜的两倍，银的质量大约是铜的 3.4 倍。

图中画的是析出质量随时间的变化：一条过原点的直线。请注意纵轴：换成银时，纵轴会跟着调整。直线和点看上去没有变，但 m 轴上的数字变大了。`,
    en: `The lab showed a beaker with two electrodes connected to a power supply. Metal was deposited at the negative pole, the [[kathode|cathode]]. The other electrode, the [[anode|anode]], was inert, so it does not dissolve. The yellow electrons moved through the wire from the anode to the cathode. The larger the current, the faster they ran, and the more charge arrived each second.

At the start, 0.5 A flowed for 10 min in the copper sulfate solution. The readout gave Q = 300 C and a mass of 0.099 g. Then you set I = 1.0 A and t = 30 min and after that switched to the silver nitrate solution:

<table><tr><th>solution</th><th>I</th><th>t</th><th>Q</th><th>n(e⁻)</th><th>n(metal)</th><th>m</th></tr><tr><td>CuSO₄</td><td>0.5 A</td><td>10 min</td><td>300 C</td><td>0.0031 mol</td><td>0.0016 mol</td><td>0.099 g</td></tr><tr><td>CuSO₄</td><td>1.0 A</td><td>30 min</td><td>1800 C</td><td>0.0187 mol</td><td>0.0093 mol</td><td>0.593 g</td></tr><tr><td>AgNO₃</td><td>1.0 A</td><td>30 min</td><td>1800 C</td><td>0.0187 mol</td><td>0.0187 mol</td><td>2.012 g</td></tr></table>

In the last two rows the number of electrons is the same. Still, twice as many moles of silver form as of copper, and the mass of silver is about 3.4 times as large.

The diagram shows the deposited mass against time: a straight line through the origin. Watch the axis: when you switch to silver, it adjusts. Line and dot then look the same, but the numbers on the m axis are larger.`
  },
  why: {
    de: `Ein Metall-Ion ist positiv geladen. An der Kathode nimmt es Elektronen auf und wird zum Atom – eine [[reduktion|Reduktion]]:

Cu²⁺ + 2 e⁻ → Cu
Ag⁺ + e⁻ → Ag

An der inerten Anode läuft gleichzeitig eine [[oxidation|Oxidation]] ab: Aus dem Wasser entsteht dort Sauerstoff, und dabei werden Elektronen abgegeben. Im Draht fließen Elektronen, in der Lösung tragen Ionen den Strom.

Jedes Ion braucht eine feste Zahl z von Elektronen: z = 2 bei Cu²⁺, z = 1 bei Ag⁺. Wie beim Einkaufen mit festem Preis: Die Elektronen sind das Geld, die Ionen die Ware. Mit demselben Geldbetrag bekommst du vom halb so teuren Artikel doppelt so viele Stücke.

Die Zahl der Elektronen steckt in der Ladung. Ein Mol Elektronen trägt F = 96 485 C, die Faraday-Konstante. Also gilt n(e⁻) = Q / F. Daraus folgt die [[stoffmenge|Stoffmenge]] des Metalls, n = n(e⁻) / z, und mit der [[molare_masse|molaren Masse]] M die Masse m = n · M.

Daraus ergeben sich die beiden Faraday-Gesetze. **Erstes Gesetz:** Die abgeschiedene Masse ist [[proportional|proportional]] zur Ladung. **Zweites Gesetz:** Bei gleicher Ladung verhalten sich die Stoffmengen verschiedener Stoffe umgekehrt wie die Ionenladungen z.

Silber liefert aus zwei Gründen mehr Masse: Es braucht nur halb so viele Elektronen pro Atom, und ein Silber-Atom ist schwerer als ein Kupfer-Atom.

Das Modell nimmt an, dass **jedes** Elektron an der Kathode Metall abscheidet. In echten Zellen können Nebenreaktionen, etwa die Bildung von Wasserstoff, einen Teil der Ladung verbrauchen. Dann entsteht weniger Metall als berechnet.`,
    zh: `金属离子带正电。它在阴极得到电子，变成原子，这是一种[[reduktion]]：

Cu²⁺ + 2 e⁻ → Cu
Ag⁺ + e⁻ → Ag

同时，惰性阳极上发生[[oxidation]]：水在那里生成氧气，并放出电子。导线中是电子在流动，溶液中由离子传导电流。

每个离子需要固定数目 z 个电子：Cu²⁺ 的 z = 2，Ag⁺ 的 z = 1。这好比按固定价格买东西：电子是钱，离子是商品。用同样多的钱，买价格只有一半的东西，能得到两倍的件数。

电子的数目就藏在电荷量里。1 mol 电子所带电荷量为 F = 96 485 C，即法拉第常数。所以 n(e⁻) = Q / F。由此得到金属的[[stoffmenge]] n = n(e⁻) / z，再乘以[[molare_masse]] M，就得到质量 m = n · M。

由此得出法拉第的两条定律。**第一定律：**析出质量与电荷量[[proportional]]。**第二定律：**电荷量相同时，不同物质析出的物质的量与离子电荷数 z 成反比。

银的质量更大有两个原因：每个原子只需要一半的电子，而且银原子比铜原子重。

这个模型假设**每一个**电子都在阴极用于析出金属。在真实的电解池中，副反应（例如生成氢气）可能消耗一部分电荷量，那时得到的金属就比计算值少。`,
    en: `A metal ion is positively charged. At the cathode it takes up electrons and becomes an atom – a [[reduktion|reduction]]:

Cu²⁺ + 2 e⁻ → Cu
Ag⁺ + e⁻ → Ag

At the same time an [[oxidation|oxidation]] takes place at the inert anode: there water forms oxygen and gives up electrons. In the wire electrons flow; in the solution ions carry the current.

Each ion needs a fixed number z of electrons: z = 2 for Cu²⁺, z = 1 for Ag⁺. It is like shopping at fixed prices: the electrons are the money, the ions are the goods. With the same sum you get twice as many pieces of an item that costs half as much.

The number of electrons is contained in the charge. One mole of electrons carries F = 96,485 C, the Faraday constant. So n(e⁻) = Q / F. From this follows the [[stoffmenge|amount of substance]] of the metal, n = n(e⁻) / z, and with the [[molare_masse|molar mass]] M the mass m = n · M.

This gives Faraday’s two laws. **First law:** the deposited mass is [[proportional|proportional]] to the charge. **Second law:** for the same charge, the amounts of different substances are inversely proportional to the ion charges z.

Silver gives more mass for two reasons: it needs only half as many electrons per atom, and a silver atom is heavier than a copper atom.

The model assumes that **every** electron at the cathode deposits metal. In real cells side reactions, such as the formation of hydrogen, can use up part of the charge. Then less metal forms than calculated.`
  },
  formula: {
    intro: {
      de: 'Alle Schritte zusammen ergeben eine einzige Gleichung. Sie gilt, wenn die Stromstärke konstant ist und die ganze Ladung zur Abscheidung des Metalls dient.',
      zh: '把各步合起来就是一个公式。它的适用条件是：电流恒定，且全部电荷量都用于析出金属。',
      en: 'Putting all steps together gives a single equation. It holds if the current is constant and all the charge goes into depositing the metal.'
    },
    eq: 'Q = I · t    m = M · I · t / (z · F)',
    read: {
      de: '„Die Masse ist molare Masse mal Stromstärke mal Zeit, geteilt durch z mal Faraday-Konstante.“',
      zh: '“质量等于摩尔质量乘以电流乘以时间，再除以 z 与法拉第常数的乘积。”',
      en: '"The mass is molar mass times current times time, divided by z times the Faraday constant."'
    },
    symbols: [
      ['Q', { de: 'Ladung in C (1 C = 1 A · s)', zh: '电荷量，单位 C（1 C = 1 A · s）', en: 'charge in C (1 C = 1 A · s)' }],
      ['I', { de: 'Stromstärke in A', zh: '电流，单位 A', en: 'current in A' }],
      ['t', { de: 'Zeit in s', zh: '时间，单位 s', en: 'time in s' }],
      ['m', { de: 'abgeschiedene Masse in g', zh: '析出质量，单位 g', en: 'deposited mass in g' }],
      ['M', { de: 'molare Masse in g/mol', zh: '摩尔质量，单位 g/mol', en: 'molar mass in g/mol' }],
      ['z', { de: 'Zahl der Elektronen je Ion (ohne Einheit)', zh: '每个离子需要的电子数（无单位）', en: 'number of electrons per ion (no unit)' }],
      ['F', { de: 'Faraday-Konstante: 96 485 C/mol', zh: '法拉第常数：96 485 C/mol', en: 'Faraday constant: 96,485 C/mol' }]
    ],
    example: {
      de: `Kupfer mit I = 1,0 A und t = 30 min: Zuerst in Sekunden umrechnen, t = 1800 s. Dann Q = 1,0 A · 1800 s = 1800 C und m = 63,55 g/mol · 1800 C / (2 · 96 485 C/mol) ≈ 0,593 g.

Umgekehrt kannst du nach der Zeit fragen: Wie lange dauert es, bis bei 1,0 A genau 1 g Kupfer abgeschieden ist? t = m · z · F / (M · I) ≈ 3037 s, also rund 51 min.`,
      zh: `铜，I = 1.0 A，t = 30 min：先换算成秒，t = 1800 s。于是 Q = 1.0 A · 1800 s = 1800 C，m = 63.55 g/mol · 1800 C / (2 · 96 485 C/mol) ≈ 0.593 g。

也可以反过来求时间：在 1.0 A 下析出正好 1 g 铜需要多久？t = m · z · F / (M · I) ≈ 3037 s，约 51 min。`,
      en: `Copper with I = 1.0 A and t = 30 min: first convert to seconds, t = 1800 s. Then Q = 1.0 A · 1800 s = 1800 C and m = 63.55 g/mol · 1800 C / (2 · 96,485 C/mol) ≈ 0.593 g.

You can also ask for the time: how long does it take until exactly 1 g of copper is deposited at 1.0 A? t = m · z · F / (M · I) ≈ 3037 s, about 51 min.`
    },
    deeper: {
      de: `Woher kommt F? Ein Mol Elektronen sind N_A = 6,022 · 10²³ Stück ([[avogadro|Avogadro]]-Konstante), jedes trägt die [[elementarladung|Elementarladung]] e = 1,602 · 10⁻¹⁹ C. Also F = N_A · e ≈ 96 485 C/mol.`,
      zh: `F 从何而来？一摩尔电子有 N_A = 6.022 · 10²³ 个（[[avogadro]]常数），每个带一个[[elementarladung]] e = 1.602 · 10⁻¹⁹ C。所以 F = N_A · e ≈ 96 485 C/mol。`,
      en: `Where does F come from? One mole of electrons is N_A = 6.022 · 10²³ of them ([[avogadro|Avogadro]] constant), each carrying the [[elementarladung|elementary charge]] e = 1.602 · 10⁻¹⁹ C. So F = N_A · e ≈ 96,485 C/mol.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Gleiche Ladung scheidet bei jedem Metall gleich viel ab.“', zh: '“同样的电荷量，任何金属都析出一样多。”', en: '"The same charge deposits the same amount of every metal."' },
      fix: { de: 'Gleich ist nur die Zahl der Elektronen. Die Stoffmenge hängt von z ab, die Masse zusätzlich von M: 0,593 g Kupfer, aber 2,012 g Silber.', zh: '相同的只是电子数。物质的量还取决于 z，质量还取决于 M：铜 0.593 g，银却是 2.012 g。', en: 'Only the number of electrons is the same. The amount depends on z, the mass also on M: 0.593 g of copper but 2.012 g of silver.' }
    },
    {
      claim: { de: '„Kupfer braucht zwei Elektronen, also entsteht doppelt so viel Kupfer.“', zh: '“铜需要两个电子，所以生成的铜是两倍。”', en: '"Copper needs two electrons, so twice as much copper forms."' },
      fix: { de: 'Umgekehrt: Wer pro Atom mehr Elektronen braucht, bekommt bei gleicher Ladung weniger Atome, hier halb so viele wie bei Silber.', zh: '恰好相反：每个原子需要的电子越多，同样电荷量能得到的原子越少，这里只有银的一半。', en: 'The other way round: needing more electrons per atom gives fewer atoms for the same charge, here half as many as with silver.' }
    },
    {
      claim: { de: '„Die Elektronen aus dem Draht schwimmen durch die Lösung.“', zh: '“导线里的电子会游过溶液。”', en: '"The electrons from the wire swim through the solution."' },
      fix: { de: 'In der Lösung wandern Ionen. An der Kathode nehmen Teilchen Elektronen auf, an der Anode geben Teilchen Elektronen ab.', zh: '溶液中移动的是离子。在阴极，粒子得到电子；在阳极，粒子失去电子。', en: 'In the solution ions move. At the cathode particles take up electrons, at the anode particles give them up.' }
    },
    {
      claim: { de: '„Die Zeit kann man in Minuten in Q = I · t einsetzen.“', zh: '“Q = I · t 里的时间可以直接用分钟代入。”', en: '"You can put the time into Q = I · t in minutes."' },
      fix: { de: '1 C ist 1 A · s, die Zeit gehört also in Sekunden: 30 min sind 1800 s.', zh: '1 C = 1 A · s，所以时间必须用秒：30 min 是 1800 s。', en: '1 C is 1 A · s, so the time must be in seconds: 30 min are 1800 s.' }
    }
  ],
  life: {
    de: `Beim Versilbern und Verkupfern steuert man über Stromstärke und Zeit, wie dick die Schicht wird. Auch reines Kupfer für elektrische Leitungen wird durch Elektrolyse gewonnen. Bei Aluminium braucht jedes Ion sogar drei Elektronen, und ein Aluminium-Atom ist leicht. Für jedes Kilogramm ist deshalb viel Ladung nötig – ein Grund, warum die Herstellung sehr viel elektrische Energie verschlingt.

Früher hat man mit dem Faraday-Gesetz sogar Strom gemessen: Ein Strom von 1 A scheidet in jeder Sekunde etwa 1,118 mg Silber ab.

In der nächsten Lektion geht es um einen Akku, der sich immer wieder aufladen lässt und Energie chemisch speichert: **Der Bleiakku**.`,
    zh: `镀银和镀铜时，人们通过电流和时间来控制镀层的厚度。用于电线的纯铜也是靠电解得到的。铝的每个离子更需要三个电子，而铝原子又很轻。所以每生产一千克铝都需要很大的电荷量——这是炼铝消耗大量电能的原因之一。

从前人们甚至用法拉第定律来测量电流：1 A 的电流每秒析出约 1.118 mg 银。

下一课讲一种可以反复充电、以化学能形式储存能量的电池：**铅酸蓄电池**。`,
    en: `In silver and copper plating, current and time are used to control how thick the layer gets. Pure copper for electric wires is also obtained by electrolysis. For aluminium each ion even needs three electrons, and an aluminium atom is light. So every kilogram requires a lot of charge – one reason why producing it uses a great deal of electrical energy.

Faraday’s law was once even used to measure current: a current of 1 A deposits about 1.118 mg of silver every second.

The next lesson is about a battery that can be recharged again and again and stores energy chemically: **The lead–acid battery**.`
  },
  quiz: [
    {
      q: { de: 'Durch Silbernitrat-Lösung fließen 0,5 A für 20 min (M = 107,87 g/mol, die ganze Ladung scheidet Silber ab). Wie viel Silber entsteht?', zh: '0.5 A 的电流通过硝酸银溶液 20 min（M = 107.87 g/mol，全部电荷量用于析出银）。析出多少银？', en: '0.5 A flows through silver nitrate solution for 20 min (M = 107.87 g/mol, all the charge deposits silver). How much silver forms?' },
      options: [{ de: 'etwa 0,67 g', zh: '约 0.67 g', en: 'about 0.67 g' }, { de: 'etwa 0,34 g', zh: '约 0.34 g', en: 'about 0.34 g' }, { de: 'etwa 0,011 g', zh: '约 0.011 g', en: 'about 0.011 g' }],
      answer: 0,
      explain: { de: 'Q = 0,5 A · 1200 s = 600 C, z = 1: m = 107,87 g/mol · 600 C / 96 485 C/mol ≈ 0,67 g. 0,34 g entstünde mit z = 2, 0,011 g mit Minuten statt Sekunden.', zh: 'Q = 0.5 A · 1200 s = 600 C，z = 1：m = 107.87 g/mol · 600 C / 96 485 C/mol ≈ 0.67 g。若误用 z = 2 得 0.34 g，若用分钟代替秒得 0.011 g。', en: 'Q = 0.5 A · 1200 s = 600 C, z = 1: m = 107.87 g/mol · 600 C / 96,485 C/mol ≈ 0.67 g. Using z = 2 gives 0.34 g, using minutes instead of seconds gives 0.011 g.' }
    },
    {
      q: { de: 'Eine CuSO₄-Zelle und eine AgNO₃-Zelle sind hintereinander geschaltet, durch beide fließt dieselbe Ladung. Jede Zelle scheidet nur ihr Metall ab. Wie verhalten sich n(Ag) : n(Cu)?', zh: '一个 CuSO₄ 电解池和一个 AgNO₃ 电解池串联，通过两者的电荷量相同，每个池只析出自己的金属。n(Ag) : n(Cu) 是多少？', en: 'A CuSO₄ cell and an AgNO₃ cell are connected in series, so the same charge passes through both. Each cell deposits only its metal. What is n(Ag) : n(Cu)?' },
      options: [{ de: '2 : 1', zh: '2 : 1', en: '2 : 1' }, { de: '1 : 1', zh: '1 : 1', en: '1 : 1' }, { de: '1 : 2', zh: '1 : 2', en: '1 : 2' }],
      answer: 0,
      explain: { de: 'Ag⁺ braucht ein Elektron, Cu²⁺ braucht zwei. Mit denselben Elektronen entstehen doppelt so viele Silber-Atome.', zh: 'Ag⁺ 需要一个电子，Cu²⁺ 需要两个。同样多的电子能生成两倍的银原子。', en: 'Ag⁺ needs one electron, Cu²⁺ needs two. The same electrons produce twice as many silver atoms.' }
    },
    {
      q: { de: 'Du willst aus derselben Kupfersulfat-Lösung doppelt so viel Kupfer abscheiden (die ganze Ladung bildet Kupfer). Was tust du?', zh: '你想从同一硫酸铜溶液中析出两倍的铜（全部电荷量都生成铜）。该怎么做？', en: 'You want to deposit twice as much copper from the same copper sulfate solution (all the charge forms copper). What do you do?' },
      options: [{ de: 'die Zeit verdoppeln, die Stromstärke gleich lassen', zh: '时间加倍，电流不变', en: 'double the time, keep the current' }, { de: 'die Stromstärke verdoppeln, die Zeit halbieren', zh: '电流加倍，时间减半', en: 'double the current, halve the time' }, { de: 'die Stromstärke halbieren, die Zeit verdoppeln', zh: '电流减半，时间加倍', en: 'halve the current, double the time' }],
      answer: 0,
      explain: { de: 'Die Masse ist proportional zu Q = I · t. Nur im ersten Fall verdoppelt sich Q, in den anderen beiden bleibt Q gleich.', zh: '质量与 Q = I · t 成正比。只有第一种情况 Q 加倍，另外两种 Q 不变。', en: 'The mass is proportional to Q = I · t. Only in the first case does Q double; in the other two Q stays the same.' }
    }
  ],
  ledger: [
    { v: 300, calc: () => 0.5 * 10 * 60, note: 'Q at 0.5 A, 10 min (C)' },
    { v: 0.099, calc: () => 63.55 * 300 / (2 * 96485), note: 'Cu mass, start (g)' },
    { v: 0.0031, calc: () => 300 / 96485, note: 'n(e-) start' },
    { v: 0.0016, calc: () => 300 / 96485 / 2, note: 'n(Cu) start' },
    { v: 1800, calc: () => 1 * 30 * 60, note: 'Q at 1 A, 30 min' },
    { v: 0.0187, calc: () => 1800 / 96485, note: 'n(e-) and n(Ag)' },
    { v: 0.0093, calc: () => 1800 / 96485 / 2, note: 'n(Cu)' },
    { v: 0.593, calc: () => 63.55 * 1800 / (2 * 96485), note: 'Cu mass (g)' },
    { v: 2.012, calc: () => 107.87 * 1800 / 96485, note: 'Ag mass (g)' },
    { v: 3.4, calc: () => (107.87) / (63.55 / 2), note: 'Ag/Cu mass ratio' },
    { v: 3037, calc: () => 1 * 2 * 96485 / (63.55 * 1), note: 'time for 1 g Cu (s)' },
    { v: 51, calc: () => 1 * 2 * 96485 / 63.55 / 60, note: 'same in min' },
    { v: 96485, calc: () => 6.02214076e23 * 1.602176634e-19, note: 'F = N_A e' },
    { v: 1.118, calc: () => 107.87 / 96485 * 1000, note: 'Ag per second at 1 A (mg)' },
    { v: 1200, calc: () => 20 * 60, note: '20 min in s' },
    { v: 600, calc: () => 0.5 * 20 * 60, note: 'quiz Q' },
    { v: 0.67, calc: () => 107.87 * 600 / 96485, note: 'quiz Ag mass' },
    { v: 0.34, calc: () => 107.87 * 600 / 96485 / 2, note: 'quiz distractor z=2' },
    { v: 0.011, calc: () => 107.87 * 10 / 96485, note: 'quiz distractor minutes' }
  ]
});
