/* Z-D02 · Wissen: Die Brennstoffzelle / 燃料电池 / The fuel cell */
Lab.deep({
  id: 'Z-D02',
  lead: {
    de: 'In der [[brennstoffzelle]] reagieren Wasserstoff und Sauerstoff zu Wasser, ohne sich als Gase zu berühren. [[oxidation|Oxidation]] und [[reduktion|Reduktion]] laufen an **getrennten Elektroden** ab. Die Elektronen müssen deshalb durch einen äußeren Draht, und so wird chemische Energie direkt in elektrische Energie umgewandelt.',
    zh: '在[[brennstoffzelle]]中，氢气和氧气反应生成水，但两种气体并不接触。[[oxidation]]和[[reduktion]]在**分开的两个电极**上进行。电子只能经过外部导线，于是化学能直接转化为电能。',
    en: 'In the [[brennstoffzelle]] hydrogen and oxygen react to form water without the two gases touching. [[oxidation|Oxidation]] and [[reduktion|reduction]] take place at **separate electrodes**. The electrons therefore have to go through an outer wire, and so chemical energy is converted directly into electrical energy.'
  },
  seen: {
    de: `Das Labor zeigt eine Zelle mit zwei Gaskammern. Links steht die Wasserstoffflasche, rechts die Sauerstoffflasche, in der Mitte sitzt der Elektrolyt zwischen zwei porösen Elektroden. Am Anfang waren beide Ventile geschlossen: kein Strom.

Dann hast du „Wasserstoff zuführen“ und „Sauerstoff zuführen“ eingeschaltet, zuerst mit der sauren Membran (PEM). Gelbe Elektronen liefen durch den Draht und den Motor, rote H⁺-Ionen wanderten durch die Membran von links nach rechts, der Propeller drehte sich, und auf der Sauerstoffseite tropfte Wasser heraus. Die Anzeige nennt die theoretische Spannung **1,23 V**.

Danach hast du das Sauerstoffventil geschlossen. Der Motor blieb sofort stehen, obwohl weiter Wasserstoff bereitstand. Die Anzeige erklärt: An der Kathode fehlt der Sauerstoff, der die Elektronen aufnehmen könnte.

Schließlich hast du auf Kalilauge umgeschaltet. Jetzt wanderten blaue OH⁻-Ionen von rechts nach links, und das Wasser tropfte auf der Wasserstoffseite heraus:

<table><tr><th>Zelle</th><th>Ion</th><th>Richtung</th><th>Wasser entsteht</th></tr><tr><td>sauer (PEM)</td><td>H⁺</td><td>Anode → Kathode</td><td>an der Kathode</td></tr><tr><td>alkalisch (KOH)</td><td>OH⁻</td><td>Kathode → Anode</td><td>an der Anode</td></tr></table>

Die Teilchenbewegung ist ein vereinfachtes Modell. Das Labor misst weder die Stromstärke noch die Spannung unter Last.`,
    zh: `实验室里是一个有两个气室的电池。左边是氢气瓶，右边是氧气瓶，中间是夹在两个多孔电极之间的电解质。开始时两个阀门都关着：没有电流。

然后你打开了“通入氢气”和“通入氧气”，先用酸性质子交换膜（PEM）。黄色的电子流过导线和电动机，红色的 H⁺ 离子从左向右穿过膜，螺旋桨转了起来，氧气一侧滴出水来。显示的理论电压是 **1.23 V**。

接着你关闭了氧气阀门。虽然氢气仍在供给，电动机立刻停了下来。提示说明：正极缺少能接受电子的氧气。

最后你换成了氢氧化钾溶液。这时蓝色的 OH⁻ 离子从右向左迁移，水从氢气一侧滴出：

<table><tr><th>电池</th><th>离子</th><th>方向</th><th>水生成于</th></tr><tr><td>酸性（PEM）</td><td>H⁺</td><td>阳极 → 阴极</td><td>阴极</td></tr><tr><td>碱性（KOH）</td><td>OH⁻</td><td>阴极 → 阳极</td><td>阳极</td></tr></table>

粒子的运动是一个简化的模型。实验室既不测电流，也不测带负载时的电压。`,
    en: `The lab shows a cell with two gas chambers. The hydrogen cylinder is on the left, the oxygen cylinder on the right, and in the middle the electrolyte sits between two porous electrodes. At first both valves were closed: no current.

Then you switched on "Supply hydrogen" and "Supply oxygen", first with the acidic membrane (PEM). Yellow electrons ran through the wire and the motor, red H⁺ ions moved through the membrane from left to right, the propeller turned, and water dripped out on the oxygen side. The display gives the theoretical voltage **1.23 V**.

After that you closed the oxygen valve. The motor stopped at once, although hydrogen was still available. The display explains: at the cathode there is no oxygen to take up the electrons.

Finally you switched to potassium hydroxide. Now blue OH⁻ ions moved from right to left, and the water dripped out on the hydrogen side:

<table><tr><th>cell</th><th>ion</th><th>direction</th><th>water forms</th></tr><tr><td>acidic (PEM)</td><td>H⁺</td><td>anode → cathode</td><td>at the cathode</td></tr><tr><td>alkaline (KOH)</td><td>OH⁻</td><td>cathode → anode</td><td>at the anode</td></tr></table>

The motion of the particles is a simplified model. The lab measures neither the current nor the voltage under load.`
  },
  why: {
    de: `Mischt man Wasserstoff und Sauerstoff und zündet, gehen die Elektronen direkt von einem Teilchen zum anderen. Die Energie wird als Wärme frei. In der Zelle ist dieselbe [[redoxreaktion]] in zwei **Halbreaktionen** an verschiedenen Orten zerlegt. Die Elektroden sind porös, damit Gas, Elektrolyt und Elektrodenoberfläche zusammenkommen, und mit Platin als [[katalysator]] beschichtet, damit die Reaktionen schnell genug ablaufen.

**Saure Zelle.** Die Oxidation findet an der [[anode]] statt (hier der Minuspol), die Reduktion an der [[kathode]] (Pluspol):

<ul><li>Anode: H₂ → 2 H⁺ + 2 e⁻</li><li>Kathode: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O</li></ul>

Beim Addieren müssen sich die Elektronen wegheben. Die Kathode nimmt 4 Elektronen auf, also nimmt man die Anodengleichung zweimal: 2 H₂ → 4 H⁺ + 4 e⁻. Nun streicht man auf beiden Seiten 4 H⁺ und 4 e⁻ und erhält **2 H₂ + O₂ → 2 H₂O**.

**Alkalische Zelle.**

<ul><li>Anode (zweimal): 2 H₂ + 4 OH⁻ → 4 H₂O + 4 e⁻</li><li>Kathode: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻</li></ul>

Nach dem Streichen von 4 OH⁻, 4 e⁻ und 2 H₂O bleibt wieder dieselbe Gesamtgleichung. An der Anode entstehen 4 Wassermoleküle, an der Kathode werden 2 verbraucht. Netto wächst das Wasser also auf der Wasserstoffseite.

**Warum ein Ionenleiter?** Ohne die wandernden Ionen würde sich eine Seite positiv und die andere negativ aufladen, und der Strom käme sofort zum Stillstand. Der Elektrolyt lässt Ionen durch, aber keine Elektronen. So ist der Stromkreis geschlossen, und der nutzbare Elektronenstrom läuft außen.

Ein Vergleich: Die Elektrode mit Wasserstoff ist wie ein Absender von Paketen, die Elektrode mit Sauerstoff wie der Empfänger. Fehlt der Absender oder der Empfänger, wird kein Paket verschickt. Deshalb stoppt der Motor, sobald eines der Gase fehlt.`,
    zh: `把氢气和氧气混合后点燃，电子直接从一种粒子转到另一种粒子，能量以热的形式放出。在电池里，同一个[[redoxreaktion]]被拆成两个在不同地点进行的**半反应**。电极是多孔的，使气体、电解质和电极表面能相互接触；表面涂有铂作[[katalysator]]，使反应足够快。

**酸性电池。**氧化发生在[[anode|阳极]]（这里是负极），还原发生在[[kathode|阴极]]（正极）：

<ul><li>阳极：H₂ → 2 H⁺ + 2 e⁻</li><li>阴极：O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O</li></ul>

相加时电子必须抵消。阴极接收 4 个电子，所以把阳极方程乘以二：2 H₂ → 4 H⁺ + 4 e⁻。然后两边消去 4 H⁺ 和 4 e⁻，得到 **2 H₂ + O₂ → 2 H₂O**。

**碱性电池。**

<ul><li>阳极（乘以二）：2 H₂ + 4 OH⁻ → 4 H₂O + 4 e⁻</li><li>阴极：O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻</li></ul>

消去 4 OH⁻、4 e⁻ 和 2 H₂O 后，总方程仍然相同。阳极生成 4 个水分子，阴极消耗 2 个，所以净增加的水在氢气一侧。

**为什么需要离子导体？**如果没有离子迁移，一侧会带正电，另一侧带负电，电流马上就停了。电解质让离子通过，却不让电子通过。这样电路闭合，可利用的电子流走在外面。

打个比方：氢气电极像寄出包裹的一方，氧气电极像收件人。寄件方和收件人缺了任何一方，包裹就寄不成。所以只要缺少任何一种气体，电动机就停。`,
    en: `If you mix hydrogen and oxygen and ignite them, the electrons pass directly from one particle to another. The energy is released as heat. In the cell the same [[redoxreaktion]] is split into two **half-reactions** in different places. The electrodes are porous so that gas, electrolyte and electrode surface can meet, and coated with platinum as a [[katalysator]] so that the reactions run fast enough.

**Acidic cell.** Oxidation takes place at the [[anode]] (here the negative pole), reduction at the [[kathode]] (positive pole):

<ul><li>Anode: H₂ → 2 H⁺ + 2 e⁻</li><li>Cathode: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O</li></ul>

When you add them, the electrons must cancel. The cathode takes up 4 electrons, so you take the anode equation twice: 2 H₂ → 4 H⁺ + 4 e⁻. Then you cancel 4 H⁺ and 4 e⁻ on both sides and get **2 H₂ + O₂ → 2 H₂O**.

**Alkaline cell.**

<ul><li>Anode (twice): 2 H₂ + 4 OH⁻ → 4 H₂O + 4 e⁻</li><li>Cathode: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻</li></ul>

After cancelling 4 OH⁻, 4 e⁻ and 2 H₂O, the same overall equation remains. The anode produces 4 water molecules and the cathode uses up 2. So the net gain of water is on the hydrogen side.

**Why an ion conductor?** Without the moving ions, one side would become positively charged and the other negatively charged, and the current would stop at once. The electrolyte lets ions pass but no electrons. So the circuit is closed, and the useful electron current runs outside.

A comparison: the hydrogen electrode is like a sender handing out parcels, the oxygen electrode is like the recipient. If either the sender or the recipient is missing, no parcel is sent. That is why the motor stops as soon as either gas is missing.`
  },
  formula: {
    intro: {
      de: 'Eine Zelle liefert theoretisch 1,23 V, unter Last nur etwa 0,6–0,9 V. Für höhere Spannungen schaltet man viele Zellen [[reihe|in Reihe]] zu einem **Stack**.',
      zh: '单个电池理论上提供 1.23 V，带负载时只有约 0.6–0.9 V。要得到更高的电压，就把许多电池[[reihe]]成**电堆**。',
      en: 'One cell theoretically gives 1.23 V, under load only about 0.6–0.9 V. For higher voltages many cells are connected in [[reihe|series]] to form a **stack**.'
    },
    eq: { de: 'U_Stack = N · U_Zelle', zh: 'U_电堆 = N · U_单个', en: 'U_stack = N · U_cell' },
    read: {
      de: 'Stackspannung gleich Zellenzahl mal Spannung einer Zelle.',
      zh: '电堆电压等于电池个数乘以单个电池的电压。',
      en: 'stack voltage equals the number of cells times the voltage of one cell.'
    },
    symbols: [
      ['U_Stack', { de: 'Spannung des Stacks in Volt (V)', zh: '电堆电压，单位伏特（V）', en: 'voltage of the stack in volts (V)' }],
      ['N', { de: 'Anzahl der gleichen Zellen in Reihe, ohne Einheit', zh: '串联的相同电池个数，没有单位', en: 'number of identical cells in series, no unit' }],
      ['U_Zelle', { de: 'Spannung einer Zelle unter Last in Volt (V)', zh: '带负载时单个电池的电压，单位伏特（V）', en: 'voltage of one cell under load in volts (V)' }]
    ],
    example: {
      de: `Ein Motor braucht mindestens 12 V, jede Zelle liefert unter Last 0,7 V. Dann ist N = 12 V : 0,7 V ≈ 17,1. Man muss **aufrunden**: 18 Zellen, zusammen 18 · 0,7 V = 12,6 V.

Mit der theoretischen Spannung von 1,23 V käme man auf nur 10 Zellen. Unter Last wären das aber bloß 7 V, also zu wenig.`,
      zh: `一台电动机至少需要 12 V，每个电池带负载时提供 0.7 V。于是 N = 12 V : 0.7 V ≈ 17.1。必须**向上取整**：18 个电池，合起来 18 · 0.7 V = 12.6 V。

如果按理论电压 1.23 V 算，只需要 10 个电池。但带负载时它们只有 7 V，不够用。`,
      en: `A motor needs at least 12 V, and each cell gives 0.7 V under load. Then N = 12 V ÷ 0.7 V ≈ 17.1. You have to **round up**: 18 cells, together 18 · 0.7 V = 12.6 V.

With the theoretical voltage of 1.23 V you would get only 10 cells. Under load, however, these would give just 7 V, which is too little.`
    },
    deeper: {
      de: `Woher kommt 1,23 V? Bei Standardbedingungen und flüssigem Wasser kann eine Zelle pro Mol H₂ höchstens 237,1 kJ elektrische Arbeit leisten (freie Reaktionsenthalpie). Pro Mol H₂ fließen 2 mol Elektronen, also die Ladung 2 · 96 485 C. Spannung = Arbeit : Ladung = 237 100 J : 192 970 C ≈ 1,23 V.

Die Reaktionsenthalpie ist mit 285,8 kJ größer. Selbst eine ideale Zelle gibt deshalb einen Teil als Wärme ab. Bei 0,7 V nutzt man 0,7 V · 192 970 C ≈ 135 kJ, also rund 47 % von 285,8 kJ, wenn der gesamte Wasserstoff reagiert.`,
      zh: `1.23 V 从哪里来？在标准状况下且生成液态水时，每摩尔 H₂ 最多能做 237.1 kJ 的电功（反应吉布斯自由能）。每摩尔 H₂ 有 2 mol 电子流过，即电荷量 2 · 96 485 C。电压 = 功 : 电荷量 = 237 100 J : 192 970 C ≈ 1.23 V。

反应焓是 285.8 kJ，比它大。所以即使是理想的电池也有一部分以热的形式放出。在 0.7 V 时能利用 0.7 V · 192 970 C ≈ 135 kJ，如果氢气全部反应，约为 285.8 kJ 的 47 %。`,
      en: `Where does 1.23 V come from? Under standard conditions and with liquid water, a cell can do at most 237.1 kJ of electrical work per mole of H₂ (Gibbs free energy of reaction). Per mole of H₂, 2 mol of electrons flow, a charge of 2 · 96,485 C. Voltage = work ÷ charge = 237,100 J ÷ 192,970 C ≈ 1.23 V.

The reaction enthalpy, 285.8 kJ, is larger. So even an ideal cell releases part as heat. At 0.7 V you use 0.7 V · 192,970 C ≈ 135 kJ, about 47 % of 285.8 kJ, if all the hydrogen reacts.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Elektronen wandern durch die Membran zum Sauerstoff.“', zh: '“电子穿过膜跑到氧气那边。”', en: '"The electrons travel through the membrane to the oxygen."' },
      fix: {
        de: 'Durch die Membran oder die Lauge wandern nur **Ionen**. Die Elektronen nehmen den Weg über den äußeren Draht. Würden sie direkt hindurchgehen, gäbe es keinen nutzbaren Strom.',
        zh: '穿过膜或碱液的只有**离子**。电子走的是外部导线。如果电子直接穿过去，就得不到可利用的电流。',
        en: 'Only **ions** move through the membrane or the alkali. The electrons take the route through the outer wire. If they went straight across, there would be no useful current.'
      }
    },
    {
      claim: { de: '„Mit nur Wasserstoff läuft die Zelle wenigstens schwach weiter.“', zh: '“只通氢气，电池至少还能微弱地工作。”', en: '"With hydrogen alone the cell keeps running at least weakly."' },
      fix: {
        de: 'Oxidation und Reduktion sind gekoppelt. Fehlt der Sauerstoff, nimmt niemand die Elektronen auf, und es fließt kein Dauerstrom.',
        zh: '氧化和还原是相互配合的。没有氧气，就没有物质接受电子，也就没有持续的电流。',
        en: 'Oxidation and reduction are coupled. Without oxygen nothing takes up the electrons, and no lasting current flows.'
      }
    },
    {
      claim: { de: '„Jede Zelle liefert immer 1,23 V.“', zh: '“每个电池总是提供 1.23 V。”', en: '"Every cell always delivers 1.23 V."' },
      fix: {
        de: '1,23 V ist der theoretische Wert bei Standardbedingungen ohne Strom. Unter Last sind es etwa 0,6–0,9 V, weil ein Teil der Energie als Wärme verloren geht.',
        zh: '1.23 V 是标准状况下没有电流时的理论值。带负载时约为 0.6–0.9 V，因为一部分能量以热的形式损失了。',
        en: '1.23 V is the theoretical value under standard conditions with no current. Under load it is about 0.6–0.9 V, because part of the energy is lost as heat.'
      }
    },
    {
      claim: { de: '„Wasserstoff ist eine Energiequelle, die immer sauber ist.“', zh: '“氢气是一种永远清洁的能源。”', en: '"Hydrogen is a source of energy that is always clean."' },
      fix: {
        de: 'Wasserstoff muss in der Regel erst hergestellt werden, er ist vor allem ein Energieträger. Wird er wie meist üblich durch Dampfreformierung aus Erdgas gewonnen, entsteht CO₂. „Grün“ heißt er, wenn er durch Elektrolyse mit erneuerbarem Strom erzeugt wird, etwa aus Wind oder Sonne.',
        zh: '氢气一般必须先制取出来，它主要是能量的载体。如果按最常见的方法，用天然气与水蒸气重整来制取，就会产生 CO₂。用可再生电力（如风电或太阳能发电）电解水制得的氢气才叫“绿氢”。',
        en: 'Hydrogen usually has to be produced first; it is mainly an energy carrier. If it is made in the most common way, by steam reforming of natural gas, CO₂ is released. It is called "green" when it is made by electrolysis with renewable electricity, for example from wind or sun.'
      }
    }
  ],
  life: {
    de: `**Fahrzeuge:** Brennstoffzellen treiben manche Autos, Busse und Züge an. Der Wasserstoff wird in Drucktanks mitgeführt, den Sauerstoff liefert die Luft. Als Abgas entsteht Wasser.

**Raumfahrt:** Alkalische Zellen versorgten die Apollo-Raumschiffe mit Strom, und das entstehende Wasser konnte die Besatzung trinken.

**U-Boote:** Manche U-Boote nutzen Brennstoffzellen, weil diese leise arbeiten. Den Sauerstoff führen die Boote mit, sodass sie dafür unter Wasser keine Luft von außen brauchen.

Wie groß die Spannung einer Zelle sein kann, hängt davon ab, wie stark die beiden Halbreaktionen Elektronen abgeben oder aufnehmen. Darum geht es in der nächsten Lektion: „Standardpotentiale und die Wasserstoffelektrode“.`,
    zh: `**交通工具：**燃料电池驱动一些汽车、公交车和火车。氢气储存在高压罐里随车携带，氧气来自空气。尾部排出的是水。

**航天：**碱性燃料电池为阿波罗飞船供电，生成的水还可以给航天员饮用。

**潜艇：**有些潜艇使用燃料电池，因为它运行安静。潜艇自带氧气，所以燃料电池在水下工作时不需要外界空气。

单个电池的电压能有多大，取决于两个半反应给出或接受电子的能力。这正是下一课的内容：“标准电极电势与氢电极”。`,
    en: `**Vehicles:** fuel cells drive some cars, buses and trains. The hydrogen is carried in pressure tanks, and the air supplies the oxygen. Water comes out at the back.

**Space travel:** alkaline cells supplied the Apollo spacecraft with electricity, and the crew could drink the water they produced.

**Submarines:** some submarines use fuel cells because these run quietly. The boats carry their own oxygen, so the cells need no air from outside under water.

How large the voltage of a cell can be depends on how strongly the two half-reactions give away or take up electrons. That is the topic of the next lesson: "Standard potentials and the hydrogen electrode".`
  },
  quiz: [
    {
      q: { de: 'Ein Stack soll mindestens 30 V liefern. Jede Zelle liefert unter Last 0,75 V. Wie viele Zellen in Reihe braucht man mindestens?', zh: '一个电堆要至少提供 30 V。带负载时每个电池提供 0.75 V。至少要串联多少个电池？', en: 'A stack is to deliver at least 30 V. Each cell gives 0.75 V under load. How many cells in series are needed at least?' },
      options: [
        { de: '40', zh: '40 个', en: '40' },
        { de: '25', zh: '25 个', en: '25' },
        { de: '23', zh: '23 个', en: '23' },
        { de: '30', zh: '30 个', en: '30' }
      ],
      answer: 0,
      explain: { de: 'N = 30 V : 0,75 V = 40. Mit 1,23 V zu rechnen (25 Zellen) wäre falsch, denn unter Last gelten 0,75 V.', zh: 'N = 30 V : 0.75 V = 40。用 1.23 V 来算（25 个）是错的，因为带负载时是 0.75 V。', en: 'N = 30 V ÷ 0.75 V = 40. Calculating with 1.23 V (25 cells) would be wrong, because under load the value is 0.75 V.' }
    },
    {
      q: { de: 'In einer Brennstoffzelle werden 10 H₂-Moleküle vollständig umgesetzt. Wie viele Elektronen fließen durch den Draht, und wie viele O₂-Moleküle werden verbraucht?', zh: '燃料电池中 10 个 H₂ 分子完全反应。有多少个电子流过导线？消耗多少个 O₂ 分子？', en: 'In a fuel cell 10 H₂ molecules react completely. How many electrons flow through the wire, and how many O₂ molecules are used up?' },
      options: [
        { de: '20 Elektronen und 5 O₂', zh: '20 个电子，5 个 O₂', en: '20 electrons and 5 O₂' },
        { de: '10 Elektronen und 5 O₂', zh: '10 个电子，5 个 O₂', en: '10 electrons and 5 O₂' },
        { de: '20 Elektronen und 10 O₂', zh: '20 个电子，10 个 O₂', en: '20 electrons and 10 O₂' },
        { de: '40 Elektronen und 20 O₂', zh: '40 个电子，20 个 O₂', en: '40 electrons and 20 O₂' }
      ],
      answer: 0,
      explain: { de: 'Jedes H₂ gibt 2 Elektronen ab, also 20. Jedes O₂ nimmt 4 auf, also 5 O₂.', zh: '每个 H₂ 给出 2 个电子，共 20 个。每个 O₂ 接收 4 个，所以需要 5 个 O₂。', en: 'Each H₂ gives 2 electrons, so 20. Each O₂ takes 4, so 5 O₂.' }
    },
    {
      q: { de: 'In der sauren Zelle ist nur das Sauerstoffventil offen, in den Anodenraum kommt kein Wasserstoff. Warum fließt kein Strom?', zh: '酸性电池中只打开了氧气阀门，阳极室里没有氢气。为什么没有电流？', en: 'In the acidic cell only the oxygen valve is open, and no hydrogen reaches the anode chamber. Why does no current flow?' },
      options: [
        { de: 'An der Anode gibt kein Stoff Elektronen ab.', zh: '阳极上没有物质给出电子。', en: 'Nothing at the anode gives away electrons.' },
        { de: 'Sauerstoff kann gar nicht reduziert werden.', zh: '氧气根本不能被还原。', en: 'Oxygen cannot be reduced at all.' },
        { de: 'Die Membran lässt ohne Wasserstoff Elektronen durch.', zh: '没有氢气时膜会让电子通过。', en: 'Without hydrogen the membrane lets electrons pass.' }
      ],
      answer: 0,
      explain: { de: 'Die Kathode kann nur Elektronen aufnehmen, die an der Anode geliefert werden. Ohne Wasserstoff fehlt der Elektronengeber.', zh: '阴极只能接收阳极提供的电子。没有氢气，就没有给电子的物质。', en: 'The cathode can only take up electrons supplied at the anode. Without hydrogen there is no electron donor.' }
    }
  ],
  ledger: [
    { v: 1.23, calc: () => 237100 / (2 * 96485), approx: true, note: 'U0, shown by sim' },
    { v: 0.6, calc: () => 0.6, note: 'load range, lesson' },
    { v: 0.9, calc: () => 0.9, note: 'load range, lesson' },
    { v: 0.7, calc: () => 0.7, note: 'assumed load voltage, inside 0.6-0.9' },
    { v: 18, calc: () => Math.ceil(12 / 0.7), note: 'cells rounded up' },
    { v: 40, calc: () => 30 / 0.75, note: 'quiz 1' },
    { v: 25, calc: () => Math.ceil(30 / 1.23), note: 'quiz 1 distractor' },
    { v: 17.1, calc: () => 12 / 0.7, approx: true, note: 'cells for 12 V' },
    { v: 12.6, calc: () => 18 * 0.7, note: '18 cells' },
    { v: 10, calc: () => Math.ceil(12 / 1.23), note: 'cells with U0' },
    { v: 7, calc: () => 10 * 0.7, note: '10 cells under load' },
    { v: 237.1, calc: () => 237.1, note: 'ΔG° per mol H2 (table value)' },
    { v: 285.8, calc: () => 285.8, note: 'ΔH° per mol H2 (table value)' },
    { v: 237100, calc: () => 237.1 * 1000, note: 'J' },
    { v: 192970, calc: () => 2 * 96485, note: 'C' },
    { v: 135, calc: () => 0.7 * 192970 / 1000, approx: true, note: 'kJ at 0.7 V' },
    { v: 47, calc: () => 100 * 0.7 * 192970 / 285800, approx: true, note: '% of ΔH' }
  ]
});
