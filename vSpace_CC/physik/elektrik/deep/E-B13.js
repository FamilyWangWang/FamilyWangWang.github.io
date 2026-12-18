/* E-B13 · Wissen: Batterien in Reihe und parallel / 电池的串联与并联 / Batteries in series and in parallel */
Lab.deep({
  id: 'E-B13',
  lead: {
    de: 'Eine einzelne Zelle liefert nur 1,5 V. Brauchst du mehr, schaltest du Zellen **in Reihe**: Dann addieren sich die [[spannung|Spannungen]]. Brauchst du mehr Ausdauer, schaltest du gleiche Zellen **parallel**: Dann bleibt die Spannung, aber die Kapazität wächst.',
    zh: '一节电池只提供 1.5 V。需要更高的电压时，就把电池**串联**：[[spannung|电压]]相加。需要用得更久时，就把相同的电池**并联**：电压不变，但容量增加。',
    en: 'A single cell delivers only 1.5 V. If you need more, connect cells **in series**: the [[spannung|voltages]] add up. If you need more endurance, connect identical cells **in parallel**: the voltage stays, but the capacity grows.'
  },
  seen: {
    de: `In der Werkstatt hast du Mignonzellen (AA) zu Batterien zusammengebaut. Jede Zelle hat in diesem Labor **1,5 V** und **2000 mAh**. Das Labor zeigt für jede Schaltung Spannung, Kapazität und Energie.

<table><tr><th>Schaltung</th><th>Zellen</th><th>Spannung</th><th>Kapazität</th><th>Energie</th></tr><tr><td>Reihe</td><td>2</td><td>3 V</td><td>2000 mAh</td><td>6 Wh</td></tr><tr><td>parallel</td><td>2</td><td>1,5 V</td><td>4000 mAh</td><td>6 Wh</td></tr><tr><td>Reihe</td><td>3</td><td>4,5 V</td><td>2000 mAh</td><td>9 Wh</td></tr><tr><td>parallel</td><td>3</td><td>1,5 V</td><td>6000 mAh</td><td>9 Wh</td></tr></table>

Bei deiner **Vorhersage** hast du zwei Zellen verglichen: Reihe und parallel speichern gleich viel Energie, nämlich 6 Wh. Nur die Verteilung ist anders: in Reihe mehr Spannung, parallel mehr Kapazität.

Die **Taschenlampe** brauchte 4,5 V. Das geht nur in Reihe: 3 · 1,5 V = 4,5 V. Parallel bleibt es bei 1,5 V, egal wie viele Zellen.

Die **Wanduhr** brauchte 1,5 V, aber mindestens 5000 mAh. Also parallel: Zwei Zellen ergeben nur 4000 mAh, erst drei Zellen schaffen 6000 mAh.`,
    zh: `在工作台上，你用 AA 电池组装了电池组。在这个实验室里，每节电池是 **1.5 V**、**2000 mAh**。图下方会显示每种接法的电压、容量和储存的能量。

<table><tr><th>接法</th><th>电池数</th><th>电压</th><th>容量</th><th>能量</th></tr><tr><td>串联</td><td>2</td><td>3 V</td><td>2000 mAh</td><td>6 Wh</td></tr><tr><td>并联</td><td>2</td><td>1.5 V</td><td>4000 mAh</td><td>6 Wh</td></tr><tr><td>串联</td><td>3</td><td>4.5 V</td><td>2000 mAh</td><td>9 Wh</td></tr><tr><td>并联</td><td>3</td><td>1.5 V</td><td>6000 mAh</td><td>9 Wh</td></tr></table>

在**预测**中你比较了两节电池：串联和并联储存的能量一样多，都是 6 Wh。只是数字的分配不同：串联电压更高，并联容量更大。

**手电筒**需要 4.5 V。只有串联才行：3 · 1.5 V = 4.5 V。并联时电压始终是 1.5 V，不管接多少节。

**挂钟**需要 1.5 V，但至少 5000 mAh。所以要并联：两节只有 4000 mAh，三节才能达到 6000 mAh。`,
    en: `In the workshop you built batteries from AA cells. In this lab each cell has **1.5 V** and **2000 mAh**. Below the picture the lab shows voltage, capacity and stored energy for each connection.

<table><tr><th>Connection</th><th>Cells</th><th>Voltage</th><th>Capacity</th><th>Energy</th></tr><tr><td>series</td><td>2</td><td>3 V</td><td>2000 mAh</td><td>6 Wh</td></tr><tr><td>parallel</td><td>2</td><td>1.5 V</td><td>4000 mAh</td><td>6 Wh</td></tr><tr><td>series</td><td>3</td><td>4.5 V</td><td>2000 mAh</td><td>9 Wh</td></tr><tr><td>parallel</td><td>3</td><td>1.5 V</td><td>6000 mAh</td><td>9 Wh</td></tr></table>

In your **prediction** you compared two cells: series and parallel store the same energy, 6 Wh. Only the numbers are distributed differently: more voltage in series, more capacity in parallel.

The **torch** needed 4.5 V. That works only in series: 3 · 1.5 V = 4.5 V. In parallel it stays at 1.5 V, however many cells you connect.

The **wall clock** needed 1.5 V but at least 5000 mAh. So parallel: two cells give only 4000 mAh, only three cells reach 6000 mAh.`
  },
  why: {
    de: `Denk an Wasser. Jede Zelle ist wie eine Pumpe mit einem Wasserbehälter. Die Spannung ist die „Pumpkraft“, die Kapazität ist der Inhalt des Behälters.

**In Reihe** stellst du die Pumpen hintereinander: Jede schiebt das Wasser ein Stück weiter, die Kräfte addieren sich. Aber das ganze Wasser muss durch jede Pumpe, deshalb fließt durch alle Zellen derselbe Strom. Ist eine Zelle nach 2000 mAh leer, ist die Reihe zu Ende: Die Kapazität bleibt 2000 mAh.

**Parallel** stellst du die Pumpen nebeneinander: Jede hat dieselbe Pumpkraft, die Kräfte addieren sich nicht. Dafür teilen sich die Zellen die Arbeit: Jede liefert nur einen Teil des Stroms, alle Behälter zusammen geben mehr her. Die Kapazität addiert sich.

Die gespeicherte Energie ist Spannung mal Ladung: **E = U · Q**. Das ist die Summe der Zellenergien, in beiden Schaltungen gleich, weil es dieselben Zellen sind.

**Falsch herum eingelegt:** Eine verkehrte Zelle in der Reihe arbeitet gegen die anderen. Bei drei Zellen ergibt sich 1,5 V + 1,5 V − 1,5 V = 1,5 V.

**Parallel nur mit gleichen Zellen:** Sind die Zellen verschieden voll, schickt die vollere Strom durch die leerere, auch ohne Gerät.`,
    zh: `想想水。每节电池就像一台带水箱的水泵。电压是水泵的“推力”，容量是水箱里的水量。

**串联**时，水泵一台接一台：每台把水再推一段，推力相加。但所有的水都要经过每台水泵，所以每节电池里流过的电流相同。只要有一节用完了它的 2000 mAh，整串就结束了。因此容量仍是 2000 mAh。

**并联**时，水泵并排放：每台的推力一样，推力不会相加。但电池们分担工作：每节只提供电流的一部分，所有水箱的水加在一起更多。容量相加。

储存的能量是电压乘电荷：**E = U · Q**。它等于所有电池能量之和，因为你用的是同样几节电池，所以两种接法的能量相同。这就是预测题选“一样多”的原因。

**装反：** 串联里装反的一节会和其他电池对着干。三节中有一节装反时，得到 1.5 V + 1.5 V − 1.5 V = 1.5 V。

**并联只能用相同的电池：** 如果电池电量不同，电量多的电池会通过电量少的电池放电，即使没有接用电器。`,
    en: `Think of water. Each cell is like a pump with a water tank. The voltage is the "pushing force" of the pump, the capacity is the content of the tank.

**In series** you put the pumps one behind the other: each pushes the water a bit further, the forces add up. But all the water has to pass through every pump, so the same current flows through all cells. When one cell is empty after 2000 mAh, the chain is finished. So the capacity stays 2000 mAh.

**In parallel** you put the pumps side by side: each has the same pushing force, and the forces do not add. Instead the cells share the work: each supplies only part of the current, and all tanks together hold more. The capacity adds up.

The stored energy is voltage times charge: **E = U · Q**. It is the sum of the energies of all cells, and it is the same for both connections because you use the same cells. That is why you chose "both the same" in the prediction.

**Inserted the wrong way round:** a reversed cell in a series chain works against the others. With three cells you get 1.5 V + 1.5 V − 1.5 V = 1.5 V.

**Parallel only with identical cells:** if the cells are charged differently, the fuller cell pushes current through the emptier one, even with no device connected.`
  },
  formula: {
    intro: {
      de: 'Für n gleiche Zellen mit je U₁ = 1,5 V und Q₁ = 2000 mAh gelten je nach Schaltung zwei Regeln. Die Energie ist immer E = U · Q.',
      zh: '对于 n 节相同的电池，每节 U₁ = 1.5 V、Q₁ = 2000 mAh，按接法有两套规则。两种情况下能量都用 E = U · Q 计算。',
      en: 'For n identical cells with U₁ = 1.5 V and Q₁ = 2000 mAh each, two rule sets apply – depending on the connection. In both cases you calculate the energy with E = U · Q.'
    },
    eq: 'Reihe: U = n · U₁, Q = Q₁ · parallel: U = U₁, Q = n · Q₁ · E = U · Q',
    read: {
      de: 'In Reihe ist die Spannung n-mal so groß, die Kapazität bleibt. Parallel bleibt die Spannung, die Kapazität ist n-mal so groß. Energie gleich Spannung mal Ladung.',
      zh: '串联时电压是 n 倍，容量不变。并联时电压不变，容量是 n 倍。能量等于电压乘电荷。',
      en: 'In series the voltage is n times as big, the capacity stays. In parallel the voltage stays, the capacity is n times as big. Energy equals voltage times charge.'
    },
    symbols: [
      ['U', { de: 'Spannung der Batterie in Volt (V)', zh: '电池组的电压，单位伏特（V）', en: 'voltage of the battery in volts (V)' }],
      ['Q', { de: 'Kapazität (gespeicherte Ladung) in Milliamperestunden (mAh) oder Amperestunden (Ah); 1 Ah = 1000 mAh', zh: '容量（储存的电荷），单位毫安时（mAh）或安时（Ah）；1 Ah = 1000 mAh', en: 'capacity (stored charge) in milliampere-hours (mAh) or ampere-hours (Ah); 1 Ah = 1000 mAh' }],
      ['n', { de: 'Anzahl der gleichen Zellen', zh: '相同电池的节数', en: 'number of identical cells' }],
      ['E', { de: 'gespeicherte Energie in Wattstunden (Wh)', zh: '储存的能量，单位瓦时（Wh）', en: 'stored energy in watt-hours (Wh)' }]
    ],
    example: {
      de: `Drei Zellen in Reihe: U = 3 · 1,5 V = **4,5 V**, Q = **2000 mAh** = 2 Ah. Energie: E = 4,5 V · 2 Ah = **9 Wh**.

Drei Zellen parallel: U = **1,5 V**, Q = 3 · 2000 mAh = **6000 mAh** = 6 Ah. Energie: E = 1,5 V · 6 Ah = **9 Wh** – dasselbe.

Rechne mAh vorher in Ah um (1000 mAh = 1 Ah), dann ergibt V · Ah genau Wh.`,
      zh: `三节串联：U = 3 · 1.5 V = **4.5 V**，Q = **2000 mAh** = 2 Ah。能量：E = 4.5 V · 2 Ah = **9 Wh**。

三节并联：U = **1.5 V**，Q = 3 · 2000 mAh = **6000 mAh** = 6 Ah。能量：E = 1.5 V · 6 Ah = **9 Wh**——一样。

计算前要把 mAh 换成 Ah（1000 mAh = 1 Ah），这样 V · Ah 才正好是 Wh。`,
      en: `Three cells in series: U = 3 · 1.5 V = **4.5 V**, Q = **2000 mAh** = 2 Ah. Energy: E = 4.5 V · 2 Ah = **9 Wh**.

Three cells in parallel: U = **1.5 V**, Q = 3 · 2000 mAh = **6000 mAh** = 6 Ah. Energy: E = 1.5 V · 6 Ah = **9 Wh** – the same.

Before calculating, convert mAh to Ah (1000 mAh = 1 Ah), so that V · Ah gives exactly Wh.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Parallel geschaltete Zellen haben mehr Spannung, weil es mehr Zellen sind.“', zh: '“并联的电池多了，所以电压更高。”', en: '"Cells in parallel have more voltage, because there are more cells."' },
      fix: {
        de: 'Nur in Reihe addieren sich die Spannungen. Parallel liegt an allen Zellen dieselbe Spannung, hier 1,5 V. Parallel gewinnst du Kapazität, nicht Spannung.',
        zh: '只有串联时电压才相加。并联时每节电池两端的电压都一样，这里是 1.5 V。并联得到的是容量，不是电压。',
        en: 'Only in series do the voltages add. In parallel the same voltage is across all cells, here 1.5 V. In parallel you gain capacity, not voltage.'
      }
    },
    {
      claim: { de: '„Vier Zellen in Reihe halten viermal so lange wie eine.“', zh: '“四节串联能用的时间是一节的四倍。”', en: '"Four cells in series last four times as long as one."' },
      fix: {
        de: 'In Reihe bleibt die Kapazität bei 2000 mAh, nur die Spannung wächst auf 6 V. Ein Gerät mit 1,5 V läuft länger nur an parallelen Zellen.',
        zh: '串联时容量仍是 2000 mAh，只是电压升到 6 V。需要 1.5 V 的用电器，只有接并联的电池才能用得更久。',
        en: 'In series the capacity stays at 2000 mAh, only the voltage rises to 6 V. A 1.5 V device runs longer only on cells in parallel.'
      }
    },
    {
      claim: { de: '„Eine Batterie aus mehr Zellen speichert auch mehr Energie als dieselben Zellen anders geschaltet.“', zh: '“同样的电池换一种接法，储存的能量就会变多。”', en: '"The same cells connected differently store more energy."' },
      fix: {
        de: 'Die Energie ist die Summe der Zellenergien: n · 3 Wh. Ob Reihe oder parallel, ändert nur, wie sie sich auf Spannung und Kapazität verteilt. Zwei Zellen ergeben immer 6 Wh.',
        zh: '能量是各节电池能量之和：n · 3 Wh。串联还是并联，只改变能量在电压和容量之间的分配。两节电池总是 6 Wh。',
        en: 'The energy is the sum of the cell energies: n · 3 Wh. Series or parallel only changes how it is split between voltage and capacity. Two cells always give 6 Wh.'
      }
    },
    {
      claim: { de: '„Parallel kann man jede Zelle dazuschalten, egal wie voll sie ist.“', zh: '“并联时不管电量多少，什么电池都可以接。”', en: '"In parallel you can add any cell, however full it is."' },
      fix: {
        de: 'Nur gleiche Zellen mit gleicher Ladung. Sonst fließt Strom von der volleren zur leereren Zelle, ohne Nutzen – Energie geht verloren, Zellen können Schaden nehmen.',
        zh: '只能并联相同、电量相同的电池。否则电流会从电量多的电池流向电量少的电池，用电器得不到好处——能量白白损失，电池还可能损坏。',
        en: 'Only identical cells with the same charge. Otherwise current flows from the fuller to the emptier cell without any device benefiting – energy is lost and the cells can be damaged.'
      }
    }
  ],
  life: {
    de: `**Fernbedienung und Taschenlampe:** Sie haben oft zwei oder drei Zellen hintereinander im Fach: Plus der einen an Minus der nächsten – eine Reihenschaltung. Darum musst du auf die Pole achten.

**Fahrradakku und Powerbank:** Ein Lithium-Ionen-Akku besteht aus vielen kleinen Zellen: für die Spannung mehrere in Reihe, für mehr Kapazität gruppenweise parallel. Beides steckt oft im selben Pack.`,
    zh: `**遥控器和手电筒：** 它们的电池仓里常常是两三节电池首尾相接：一节的正极接下一节的负极——串联。所以才会提醒你注意电极方向。

**自行车电池和充电宝：** 锂离子电池组由很多小电池单元组成。为了得到所需的电压，把若干单元串联；为了更大的容量，再把几组并联。这两种接法常常同时出现在同一个电池包里。`,
    en: `**Remote controls and torches:** they often have two or three cells one behind the other in the compartment: plus of one to minus of the next – a series connection. That is why you are told to watch the poles.

**E-bike batteries and power banks:** a lithium-ion battery pack consists of many small cells. For the required voltage several are connected in series, for more capacity groups of them in parallel. Both are often found in the same pack.`
  },
  quiz: [
    {
      q: { de: 'Drei gleiche Zellen (je 1,5 V, 2000 mAh) sind parallel geschaltet. Was liefert die Batterie?', zh: '三节相同的电池（每节 1.5 V，2000 mAh）并联。电池组提供什么？', en: 'Three identical cells (1.5 V, 2000 mAh each) are connected in parallel. What does the battery deliver?' },
      options: [
        { de: '1,5 V und 6000 mAh', zh: '1.5 V 和 6000 mAh', en: '1.5 V and 6000 mAh' },
        { de: '4,5 V und 6000 mAh', zh: '4.5 V 和 6000 mAh', en: '4.5 V and 6000 mAh' },
        { de: '4,5 V und 2000 mAh', zh: '4.5 V 和 2000 mAh', en: '4.5 V and 2000 mAh' },
        { de: '1,5 V und 2000 mAh', zh: '1.5 V 和 2000 mAh', en: '1.5 V and 2000 mAh' }
      ],
      answer: 0,
      explain: { de: 'Parallel bleibt die Spannung bei 1,5 V und die Kapazitäten addieren sich: 3 · 2000 mAh = 6000 mAh. 4,5 V und 2000 mAh wäre die Reihenschaltung.', zh: '并联时电压保持 1.5 V，容量相加：3 · 2000 mAh = 6000 mAh。4.5 V 和 2000 mAh 是串联的结果。', en: 'In parallel the voltage stays at 1.5 V and the capacities add: 3 · 2000 mAh = 6000 mAh. 4.5 V and 2000 mAh would be the series connection.' }
    },
    {
      q: { de: 'Ein Gerät braucht 6 V. Du hast nur Zellen mit 1,5 V. Wie viele Zellen brauchst du mindestens, und wie schaltest du sie?', zh: '一个用电器需要 6 V。你只有 1.5 V 的电池。至少需要几节，怎么连？', en: 'A device needs 6 V. You only have 1.5 V cells. How many cells do you need at least, and how do you connect them?' },
      options: [
        { de: '4 Zellen in Reihe', zh: '4 节串联', en: '4 cells in series' },
        { de: '4 Zellen parallel', zh: '4 节并联', en: '4 cells in parallel' },
        { de: '3 Zellen in Reihe', zh: '3 节串联', en: '3 cells in series' },
        { de: '6 Zellen parallel', zh: '6 节并联', en: '6 cells in parallel' }
      ],
      answer: 0,
      explain: { de: 'Nur die Reihenschaltung erhöht die Spannung: 6 V / 1,5 V = 4 Zellen. Drei Zellen in Reihe geben nur 4,5 V, und parallel bleibt es immer bei 1,5 V.', zh: '只有串联才能提高电压：6 V ÷ 1.5 V = 4 节。三节串联只有 4.5 V，并联则始终是 1.5 V。', en: 'Only the series connection raises the voltage: 6 V / 1.5 V = 4 cells. Three cells in series give only 4.5 V, and in parallel it always stays at 1.5 V.' }
    },
    {
      q: { de: 'Zwei Zellen (je 1,5 V, 2000 mAh) werden einmal in Reihe und einmal parallel geschaltet. Wie viel Energie speichert jede der beiden Batterien?', zh: '两节电池（每节 1.5 V，2000 mAh），一次串联、一次并联。这两组电池各储存多少能量？', en: 'Two cells (1.5 V, 2000 mAh each) are connected once in series and once in parallel. How much energy does each of the two batteries store?' },
      options: [
        { de: 'Jede 6 Wh', zh: '各 6 Wh', en: 'Each 6 Wh' },
        { de: 'Reihe 6 Wh, parallel 3 Wh', zh: '串联 6 Wh，并联 3 Wh', en: 'Series 6 Wh, parallel 3 Wh' },
        { de: 'Reihe 3 Wh, parallel 6 Wh', zh: '串联 3 Wh，并联 6 Wh', en: 'Series 3 Wh, parallel 6 Wh' },
        { de: 'Jede 12 Wh', zh: '各 12 Wh', en: 'Each 12 Wh' }
      ],
      answer: 0,
      explain: { de: 'Reihe: 3 V · 2 Ah = 6 Wh. Parallel: 1,5 V · 4 Ah = 6 Wh. Es sind dieselben zwei Zellen zu je 3 Wh.', zh: '串联：3 V · 2 Ah = 6 Wh。并联：1.5 V · 4 Ah = 6 Wh。都是同样的两节电池，每节 3 Wh。', en: 'Series: 3 V · 2 Ah = 6 Wh. Parallel: 1.5 V · 4 Ah = 6 Wh. They are the same two cells of 3 Wh each.' }
    }
  ],
  ledger: [
    { v: 3, calc: () => 2 * 1.5, note: '2 cells series voltage / energy of one cell Wh' },
    { v: 4000, calc: () => 2 * 2000, note: '2 cells parallel capacity mAh' },
    { v: 6, calc: () => 3 * 2000 / 1000, note: '2 cells energy Wh' },
    { v: 4.5, calc: () => 3 * 1.5, note: '3 cells series voltage' },
    { v: 6000, calc: () => 3 * 2000, note: '3 cells parallel capacity' },
    { v: 9, calc: () => 4.5 * 2000 / 1000, note: '3 cells energy Wh' },
    { v: 2, calc: () => 2000 / 1000, note: '2000 mAh in Ah' },
    { v: 6, calc: () => 3 * 2000 / 1000, note: '3 parallel: capacity in Ah' },
    { v: 4, calc: () => 6 / 1.5, note: 'quiz 2: cells for 6 V' },
    { v: 6, calc: () => 1.5 * 4, note: 'quiz 2: 4 cells series voltage' },
    { v: 4, calc: () => 2 * 2000 / 1000, note: 'quiz 3: parallel capacity Ah' },
    { v: 1.5, calc: () => 1.5 + 1.5 - 1.5, note: 'reversed cell' }
  ]
});
