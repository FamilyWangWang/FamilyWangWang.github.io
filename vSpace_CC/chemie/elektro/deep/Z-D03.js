/* Z-D03 · Wissen: Standardpotentiale und die Wasserstoffelektrode / 标准电极电势与氢电极 / Standard potentials and the hydrogen electrode */
Lab.deep({
  id: 'Z-D03',
  lead: {
    de: 'Eine einzelne [[halbzelle|Halbzelle]] hat keine messbare [[spannung]]: Man braucht immer eine zweite. Darum vergleicht man alle mit derselben Bezugs-Halbzelle, der **Standard-Wasserstoffelektrode**, und gibt ihr den Wert 0 V. So bekommt jede Halbzelle eine Zahl, das [[standardpotential|Standardpotential E⁰]]. Aus zwei solchen Zahlen folgt die Spannung einer ganzen Zelle.',
    zh: '单个[[halbzelle]]没有可以测量的[[spannung]]：总得有第二个半电池。因此人们把所有半电池都和同一个参比半电池——**标准氢电极**——相比较，并规定它为 0 V。这样每个半电池都得到一个数值，即[[standardpotential|标准电极电势 E⁰]]。由两个这样的数值就能得出整个电池的电压。',
    en: 'A single [[halbzelle|half-cell]] has no measurable [[spannung]]: you always need a second one. So all of them are compared with the same reference half-cell, the **standard hydrogen electrode**, which is given the value 0 V. In this way every half-cell gets a number, its [[standardpotential|standard potential E⁰]]. Two such numbers give the voltage of a whole cell.'
  },
  seen: {
    de: `Im Labor stehen zwei Halbzellen, verbunden durch eine [[salzbruecke|Salzbrücke]] und ein Voltmeter. Links ist die Wasserstoffelektrode: ein Platinblech in Säure mit c(H⁺) = 1 mol/L, das von Gasblasen aus Wasserstoff umspült wird. Rechts taucht ein Metallblech in eine Lösung seiner Ionen mit 1 mol/L. Zu Beginn war rechts Zink, und das Voltmeter zeigte noch „?“.

In der ersten Messaufgabe war zunächst Eisen eingestellt. Danach hast du Zink und Kupfer gewählt. Später kamen Silber (nach deiner Vorhersage), Magnesium und Blei dazu. Die Anzeige nennt die Spannung U, den Minuspol und daraus E⁰ mit Vorzeichen:

<table><tr><th>Halbzelle</th><th>U</th><th>Minuspol</th><th>E⁰</th></tr><tr><td>Mg / Mg²⁺</td><td>2,37 V</td><td>Mg</td><td>−2,37 V</td></tr><tr><td>Zn / Zn²⁺</td><td>0,76 V</td><td>Zn</td><td>−0,76 V</td></tr><tr><td>Fe / Fe²⁺</td><td>0,44 V</td><td>Fe</td><td>−0,44 V</td></tr><tr><td>Pb / Pb²⁺</td><td>0,13 V</td><td>Pb</td><td>−0,13 V</td></tr><tr><td>Cu / Cu²⁺</td><td>0,34 V</td><td>Pt (H₂)</td><td>+0,34 V</td></tr><tr><td>Ag / Ag⁺</td><td>0,80 V</td><td>Pt (H₂)</td><td>+0,80 V</td></tr></table>

Das Voltmeter zeigt nur den Betrag. Das Vorzeichen von E⁰ liest du aus den Polen: Ist das Metall der Minuspol, ist E⁰ negativ; ist es der Pluspol, ist E⁰ positiv. Im Diagramm „Redoxreihe“ hat sich jede gemessene Halbzelle an ihrem Platz auf der Skala eingetragen, mit der Wasserstoffelektrode bei 0,00. So bestätigt sich auch die Vorhersage zum Silber: Seine 0,80 V sind mehr als die 0,34 V des Kupfers, und es ist der Pluspol. Silber ist also edler als Kupfer.`,
    zh: `实验室里有两个半电池，用[[salzbruecke]]和电压表连接。左边是氢电极：一块铂片浸在 c(H⁺) = 1 mol/L 的酸里，周围冒着氢气泡。右边是一块金属片，浸在它自己的离子浓度为 1 mol/L 的溶液里。开始时右边是锌，电压表还显示“?”。

第一个测量任务开始时，右边是铁。随后你选了锌和铜。之后又加上了银（先做了预测）、镁和铅。读数依次给出电压 U、负极，以及由此得到的带符号的 E⁰：

<table><tr><th>半电池</th><th>U</th><th>负极</th><th>E⁰</th></tr><tr><td>Mg / Mg²⁺</td><td>2.37 V</td><td>Mg</td><td>−2.37 V</td></tr><tr><td>Zn / Zn²⁺</td><td>0.76 V</td><td>Zn</td><td>−0.76 V</td></tr><tr><td>Fe / Fe²⁺</td><td>0.44 V</td><td>Fe</td><td>−0.44 V</td></tr><tr><td>Pb / Pb²⁺</td><td>0.13 V</td><td>Pb</td><td>−0.13 V</td></tr><tr><td>Cu / Cu²⁺</td><td>0.34 V</td><td>Pt (H₂)</td><td>+0.34 V</td></tr><tr><td>Ag / Ag⁺</td><td>0.80 V</td><td>Pt (H₂)</td><td>+0.80 V</td></tr></table>

电压表只显示大小。E⁰ 的符号要从正负极看出来：金属是负极，E⁰ 为负；金属是正极，E⁰ 为正。在“电极电势序”图里，每个测过的半电池都标到了标尺上相应的位置，氢电极在 0.00 处。这也验证了对银的预测：它的 0.80 V 大于铜的 0.34 V，而且是正极，所以银比铜更不活泼。`,
    en: `In the lab there are two half-cells, joined by a [[salzbruecke|salt bridge]] and a voltmeter. On the left is the hydrogen electrode: a platinum plate in acid with c(H⁺) = 1 mol/L, with bubbles of hydrogen gas round it. On the right a metal plate dips into a 1 mol/L solution of its ions. At the start the right side held zinc, and the voltmeter still showed "?".

The first measuring task started with iron set. Then you chose zinc and copper. Later silver (after your prediction), magnesium and lead were added. The readout gives the voltage U, the negative pole and from these E⁰ with its sign:

<table><tr><th>half-cell</th><th>U</th><th>negative pole</th><th>E⁰</th></tr><tr><td>Mg / Mg²⁺</td><td>2.37 V</td><td>Mg</td><td>−2.37 V</td></tr><tr><td>Zn / Zn²⁺</td><td>0.76 V</td><td>Zn</td><td>−0.76 V</td></tr><tr><td>Fe / Fe²⁺</td><td>0.44 V</td><td>Fe</td><td>−0.44 V</td></tr><tr><td>Pb / Pb²⁺</td><td>0.13 V</td><td>Pb</td><td>−0.13 V</td></tr><tr><td>Cu / Cu²⁺</td><td>0.34 V</td><td>Pt (H₂)</td><td>+0.34 V</td></tr><tr><td>Ag / Ag⁺</td><td>0.80 V</td><td>Pt (H₂)</td><td>+0.80 V</td></tr></table>

The voltmeter shows only the size. You read the sign of E⁰ from the poles: if the metal is the negative pole, E⁰ is negative; if it is the positive pole, E⁰ is positive. In the "Redox series" diagram each measured half-cell has been entered at its place on the scale, with the hydrogen electrode at 0.00. This also confirms the prediction about silver: its 0.80 V is more than the 0.34 V of copper, and it is the positive pole. So silver is nobler than copper.`
  },
  why: {
    de: `An jedem Metallblech in seiner Lösung stellt sich ein Gleichgewicht ein: M ⇌ Mᶻ⁺ + z e⁻. Atome können als Ionen in Lösung gehen und lassen dabei Elektronen im Metall zurück; Ionen können Elektronen aufnehmen und sich als Atome abscheiden. Wo das Gleichgewicht liegt, hängt vom Metall ab. Ein [[unedel|unedles]] Metall wie Zink gibt leicht Elektronen ab, ein [[edel|edles]] wie Silber hält sie fest.

**Die Wasserstoffelektrode** nutzt das Gleichgewicht 2 H⁺ + 2 e⁻ ⇌ H₂. Wasserstoff ist ein Gas und leitet keinen Strom. Deshalb braucht man Platin: Es leitet die Elektronen, reagiert selbst nicht und wirkt als [[katalysator|Katalysator]]. Das „Platinieren“ (eine feine, schwarze Platinschicht) vergrößert die Oberfläche, damit sich das Gleichgewicht rasch einstellt.

**Die Messung:** Am Minuspol werden Elektronen leichter frei als am Pluspol. Diesen Unterschied misst das Voltmeter. Es lässt praktisch keinen Strom fließen, darum ändern sich die Konzentrationen nicht. Die Salzbrücke schließt den Stromkreis mit Ionen, ohne dass sich die Lösungen stark vermischen.

Am Zink gegen Wasserstoff ist Zink der Minuspol: Würde Strom fließen, würde Zink oxidiert (Zn → Zn²⁺ + 2 e⁻, [[anode|Anode]]) und H⁺ reduziert. Beim Kupfer ist es umgekehrt: H₂ würde oxidiert und Cu²⁺ reduziert.

**Ein Vergleich:** Die Höhe eines Berges gibt man „über dem Meeresspiegel“ an. Der Nullpunkt ist vereinbart, aber der Höhenunterschied zwischen zwei Bergen ist davon unabhängig. Genauso ist die 0 V der Wasserstoffelektrode eine Vereinbarung. Würde man eine andere Bezugselektrode wählen, verschöben sich alle Werte um denselben Betrag, und jede Zellspannung bliebe gleich.

**Modell und Wirklichkeit:** Das Labor zeigt Tabellenwerte. „Standard“ bedeutet 25 °C, 1013 hPa Wasserstoff und 1 mol/L; genau genommen müsste die wirksame Konzentration (Aktivität) 1 betragen. Manche Werte lassen sich nicht direkt so messen: Magnesium reagiert zum Beispiel selbst mit Wasser, sein Wert wird deshalb berechnet.`,
    zh: `在每一块浸在其离子溶液里的金属片上，都会建立一个平衡：M ⇌ Mᶻ⁺ + z e⁻。原子可以变成离子进入溶液，把电子留在金属里；离子也可以得到电子，以原子的形式析出。平衡偏向哪一边，取决于金属。锌这样[[unedel|活泼的]]金属容易失去电子，银这样[[edel|不活泼的]]金属则牢牢抓住电子。

**氢电极**利用的是平衡 2 H⁺ + 2 e⁻ ⇌ H₂。氢气是气体，不导电，所以需要铂：它传导电子，自身不反应，还起[[katalysator|催化剂]]的作用。“镀铂黑”（一层细密的黑色铂）增大了表面积，使平衡很快建立起来。

**测量：**负极一侧的电子比正极一侧更容易被释放出来，电压表测的就是这个差别。电压表几乎不让电流通过，所以浓度不会改变。盐桥靠离子使电路闭合，同时两种溶液不会大量混合。

锌对氢时，锌是负极：如果让电流流动，锌会被氧化（Zn → Zn²⁺ + 2 e⁻，[[anode]]），H⁺ 被还原。铜的情况相反：H₂ 被氧化，Cu²⁺ 被还原。

**打个比方：**山的高度用“海拔”表示。零点是约定的，但两座山的高度差与它无关。同样，氢电极的 0 V 也是一种约定。如果换一个参比电极，所有数值都平移同样的量，而每个电池的电压保持不变。

**模型与实际：**实验室显示的是表值。“标准”指 25 °C、氢气 1013 hPa、浓度 1 mol/L；严格说来应是有效浓度（活度）为 1。有些数值无法这样直接测得：例如镁本身就会与水反应，所以它的值是计算出来的。`,
    en: `At every metal plate in its solution an equilibrium sets in: M ⇌ Mᶻ⁺ + z e⁻. Atoms can go into solution as ions, leaving electrons behind in the metal; ions can take up electrons and deposit as atoms. Where the equilibrium lies depends on the metal. A [[unedel|base]] metal such as zinc gives up electrons easily, a [[edel|noble]] one such as silver holds on to them.

**The hydrogen electrode** uses the equilibrium 2 H⁺ + 2 e⁻ ⇌ H₂. Hydrogen is a gas and does not conduct. That is why platinum is needed: it conducts the electrons, does not react itself and acts as a [[katalysator|catalyst]]. "Platinising" (a fine black layer of platinum) enlarges the surface so that the equilibrium sets in quickly.

**The measurement:** at the negative pole electrons are released more readily than at the positive pole. The voltmeter measures this difference. It lets practically no current flow, so the concentrations do not change. The salt bridge closes the circuit with ions without the solutions mixing much.

With zinc against hydrogen, zinc is the negative pole: if current flowed, zinc would be oxidised (Zn → Zn²⁺ + 2 e⁻, [[anode]]) and H⁺ reduced. With copper it is the other way round: H₂ would be oxidised and Cu²⁺ reduced.

**A comparison:** the height of a mountain is given "above sea level". The zero is agreed on, but the difference in height between two mountains does not depend on it. In the same way the 0 V of the hydrogen electrode is a convention. With a different reference electrode all values would shift by the same amount, and every cell voltage would stay the same.

**Model and reality:** the lab shows table values. "Standard" means 25 °C, hydrogen at 1013 hPa and 1 mol/L; strictly speaking the effective concentration (activity) should be 1. Some values cannot be measured directly like this: magnesium, for example, itself reacts with water, so its value is calculated.`
  },
  formula: {
    intro: {
      de: 'Mit der Tabelle der Standardpotentiale lässt sich die Spannung jeder Zelle aus zwei dieser Halbzellen vorhersagen (unter Standardbedingungen, ohne Stromfluss).',
      zh: '有了标准电极电势表，就能预测由其中任意两个半电池组成的电池的电压（标准条件，不通电流）。',
      en: 'With the table of standard potentials you can predict the voltage of any cell made of two of these half-cells (under standard conditions, with no current).'
    },
    eq: { de: 'U⁰ = E⁰(Pluspol) − E⁰(Minuspol)', zh: 'U⁰ = E⁰(正极) − E⁰(负极)', en: 'U⁰ = E⁰(positive pole) − E⁰(negative pole)' },
    read: {
      de: 'Zellspannung gleich Standardpotential des Pluspols minus Standardpotential des Minuspols.',
      zh: '电池电压等于正极的标准电极电势减去负极的标准电极电势。',
      en: 'Cell voltage equals the standard potential of the positive pole minus that of the negative pole.'
    },
    symbols: [
      ['U⁰', { de: 'Spannung der Zelle unter Standardbedingungen in Volt (V)', zh: '标准条件下电池的电压，单位伏特（V）', en: 'cell voltage under standard conditions in volts (V)' }],
      ['E⁰(…)', { de: 'Standardpotential der Halbzelle in Volt (V), mit Vorzeichen', zh: '半电池的标准电极电势（带符号），单位伏特（V）', en: 'standard potential of the half-cell in volts (V), with its sign' }]
    ],
    example: {
      de: `**Zink/Kupfer** (Daniell-Element): Kupfer hat das größere Potential und ist der Pluspol. U⁰ = 0,34 V − (−0,76 V) = **1,10 V**.

**Zink/Silber:** U⁰ = 0,80 V − (−0,76 V) = **1,56 V**.

**Zwei negative Werte**, Magnesium/Eisen: Eisen ist der Pluspol, obwohl sein E⁰ negativ ist. U⁰ = −0,44 V − (−2,37 V) = **1,93 V**.`,
      zh: `**锌/铜**（丹尼尔电池）：铜的电势较高，是正极。U⁰ = 0.34 V − (−0.76 V) = **1.10 V**。

**锌/银：**U⁰ = 0.80 V − (−0.76 V) = **1.56 V**。

**两个负值**，镁/铁：铁的 E⁰ 虽然是负的，它仍是正极。U⁰ = −0.44 V − (−2.37 V) = **1.93 V**。`,
      en: `**Zinc/copper** (Daniell cell): copper has the higher potential and is the positive pole. U⁰ = 0.34 V − (−0.76 V) = **1.10 V**.

**Zinc/silver:** U⁰ = 0.80 V − (−0.76 V) = **1.56 V**.

**Two negative values**, magnesium/iron: iron is the positive pole although its E⁰ is negative. U⁰ = −0.44 V − (−2.37 V) = **1.93 V**.`
    },
    deeper: {
      de: 'Warum ein Potential nicht verdoppelt wird: In der Zelle Zink/Silber braucht ein Zn zwei Ag⁺, also Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag. Trotzdem bleibt E⁰(Ag/Ag⁺) = +0,80 V. Die Spannung gibt die Energie **pro Ladung** an. Doppelt so viele Elektronen bedeuten doppelt so viel Ladung und doppelt so viel Energie, der Quotient bleibt gleich.',
      zh: '为什么电势不乘以 2：在锌/银电池中，一个 Zn 对应两个 Ag⁺，即 Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag。尽管如此，E⁰(Ag/Ag⁺) 仍为 +0.80 V。电压表示的是**单位电荷**的能量。电子数加倍，电荷和能量都加倍，比值不变。',
      en: 'Why a potential is not doubled: in the zinc/silver cell one Zn needs two Ag⁺, so Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag. Still, E⁰(Ag/Ag⁺) stays +0.80 V. Voltage gives the energy **per charge**. Twice as many electrons mean twice the charge and twice the energy, so the ratio is unchanged.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Wasserstoffelektrode hat wirklich kein Potential.“', zh: '“氢电极本身确实没有电势。”', en: '"The hydrogen electrode really has no potential."' },
      fix: {
        de: 'Die 0 V sind eine **Festlegung**. Auch an dieser Elektrode gibt es ein Gleichgewicht mit Ladungstrennung. Messen kann man aber nur Unterschiede, und so darf man einen Nullpunkt wählen.',
        zh: '0 V 是**人为规定**的。这个电极上同样存在伴随电荷分离的平衡。只是能测量的只有差值，所以可以自由选定零点。',
        en: 'The 0 V is a **definition**. At this electrode, too, there is an equilibrium with separation of charge. But only differences can be measured, so a zero may be chosen.'
      }
    },
    {
      claim: { de: '„Die Zellspannung ist die Summe der beiden Standardpotentiale.“', zh: '“电池电压是两个标准电极电势之和。”', en: '"The cell voltage is the sum of the two standard potentials."' },
      fix: {
        de: 'Es ist die **Differenz** mit Vorzeichen. Für Magnesium/Eisen gilt −0,44 V − (−2,37 V) = 1,93 V. Wer die Beträge addiert, erhält fälschlich 2,81 V.',
        zh: '应该是带符号的**差值**。镁/铁电池：−0.44 V − (−2.37 V) = 1.93 V。把绝对值相加会错误地得到 2.81 V。',
        en: 'It is the **difference**, signs included. For magnesium/iron: −0.44 V − (−2.37 V) = 1.93 V. Adding the sizes wrongly gives 2.81 V.'
      }
    },
    {
      claim: { de: '„Kupfer ist immer der Pluspol.“', zh: '“铜永远是正极。”', en: '"Copper is always the positive pole."' },
      fix: {
        de: 'Der Pol hängt vom Partner ab. Gegen Wasserstoff oder Zink ist Kupfer der Pluspol, gegen Silber aber der Minuspol, denn 0,34 V ist kleiner als 0,80 V.',
        zh: '是正极还是负极取决于搭档。对氢或锌时铜是正极，对银时却是负极，因为 0.34 V 小于 0.80 V。',
        en: 'The pole depends on the partner. Against hydrogen or zinc copper is the positive pole, but against silver it is the negative pole, because 0.34 V is less than 0.80 V.'
      }
    },
    {
      claim: { de: '„Ein sehr negatives E⁰ bedeutet, dass das Metall sofort heftig reagiert.“', zh: '“E⁰ 很负就说明金属一定立刻剧烈反应。”', en: '"A very negative E⁰ means the metal reacts violently at once."' },
      fix: {
        de: 'E⁰ sagt, ob eine Reaktion unter Standardbedingungen von selbst ablaufen kann, nicht wie **schnell** sie abläuft. Blei hat ein negatives E⁰ und reagiert mit Salzsäure nur sehr langsam. Aluminium ist durch eine dünne Oxidschicht geschützt.',
        zh: 'E⁰ 说明在标准条件下反应能否自发进行，而不说明它有多**快**。铅的 E⁰ 为负，与盐酸反应却非常缓慢。铝则有一层很薄的氧化膜保护。',
        en: 'E⁰ tells you whether a reaction can happen by itself under standard conditions, not how **fast** it goes. Lead has a negative E⁰ and reacts only very slowly with hydrochloric acid. Aluminium is protected by a thin oxide layer.'
      }
    }
  ],
  life: {
    de: `**pH-Meter:** Auch hier kann man nur eine Spannung messen. Neben der Glasmembran steckt deshalb eine Bezugselektrode mit bekanntem Potential, meist Silber/Silberchlorid. Sie ist viel handlicher als die Wasserstoffelektrode mit ihrer Gasflasche.

**Korrosionsschutz:** Zinkklötze an Schiffsrümpfen aus Stahl sind „Opferanoden“. Zink (−0,76 V) liegt unter Eisen (−0,44 V), gibt also bevorzugt Elektronen ab.

**Batterien:** Wer eine hohe Spannung will, sucht zwei Partner, die in der Reihe weit auseinanderliegen.

In der nächsten Lektion „Die Nernst-Gleichung und Konzentrationszellen“ erfährst du, wie sich das Potential ändert, wenn die Lösung nicht 1 mol/L hat.`,
    zh: `**pH 计：**这里同样只能测电压。因此在玻璃膜旁边装有一个电势已知的参比电极，通常是银/氯化银电极。它比需要氢气瓶的氢电极方便得多。

**防腐蚀：**钢制船体上的锌块是“牺牲阳极”。锌（−0.76 V）排在铁（−0.44 V）之下，因此优先失去电子。

**电池：**想要高电压，就要找两个在电势序中相距很远的搭档。

在下一课“能斯特方程与浓差电池”中，你会了解当溶液浓度不是 1 mol/L 时电势如何变化。`,
    en: `**pH meters:** here, too, only a voltage can be measured. So next to the glass membrane there is a reference electrode of known potential, usually silver/silver chloride. It is far handier than the hydrogen electrode with its gas cylinder.

**Corrosion protection:** zinc blocks on steel ship hulls are "sacrificial anodes". Zinc (−0.76 V) lies below iron (−0.44 V), so it gives up electrons first.

**Batteries:** if you want a high voltage, look for two partners that are far apart in the series.

In the next lesson, "The Nernst equation and concentration cells", you will find out how the potential changes when the solution is not 1 mol/L.`
  },
  quiz: [
    {
      q: { de: 'Welche Spannung hat eine Zelle aus einer Eisen- und einer Silber-Halbzelle unter Standardbedingungen?', zh: '标准条件下，由铁半电池和银半电池组成的电池电压是多少？', en: 'What voltage does a cell of an iron and a silver half-cell have under standard conditions?' },
      options: [
        { de: '1,24 V', zh: '1.24 V', en: '1.24 V' },
        { de: '0,36 V', zh: '0.36 V', en: '0.36 V' },
        { de: '2,04 V', zh: '2.04 V', en: '2.04 V' }
      ],
      answer: 0,
      explain: { de: 'U⁰ = 0,80 V − (−0,44 V) = 1,24 V. Silber ist der Pluspol.', zh: 'U⁰ = 0.80 V − (−0.44 V) = 1.24 V。银是正极。', en: 'U⁰ = 0.80 V − (−0.44 V) = 1.24 V. Silver is the positive pole.' }
    },
    {
      q: { de: 'Eine Blei- und eine Eisen-Halbzelle werden unter Standardbedingungen verbunden. Welches Metall ist der Minuspol?', zh: '标准条件下把铅半电池和铁半电池连接起来。哪种金属是负极？', en: 'A lead and an iron half-cell are connected under standard conditions. Which metal is the negative pole?' },
      options: [
        { de: 'Eisen', zh: '铁', en: 'iron' },
        { de: 'Blei', zh: '铅', en: 'lead' },
        { de: 'keines, da beide E⁰ negativ sind', zh: '都不是，因为两个 E⁰ 都是负的', en: 'neither, since both E⁰ are negative' }
      ],
      answer: 0,
      explain: { de: '−0,44 V ist kleiner als −0,13 V. Die Halbzelle mit dem kleineren Potential ist der Minuspol.', zh: '−0.44 V 小于 −0.13 V。电势较低的半电池是负极。', en: '−0.44 V is less than −0.13 V. The half-cell with the lower potential is the negative pole.' }
    },
    {
      q: { de: 'Gegen die Standard-Wasserstoffelektrode zeigt das Voltmeter bei einer Standard-Halbzelle X 0,25 V, und X ist der Minuspol. Wie groß ist E⁰(X)?', zh: '一个标准半电池 X 对标准氢电极时电压表显示 0.25 V，且 X 是负极。E⁰(X) 是多少？', en: 'Against the standard hydrogen electrode the voltmeter shows 0.25 V for a standard half-cell X, and X is the negative pole. What is E⁰(X)?' },
      options: [
        { de: '−0,25 V', zh: '−0.25 V', en: '−0.25 V' },
        { de: '+0,25 V', zh: '+0.25 V', en: '+0.25 V' },
        { de: '0 V', zh: '0 V', en: '0 V' }
      ],
      answer: 0,
      explain: { de: 'U⁰ = E⁰(Pluspol) − E⁰(Minuspol), also 0,25 V = 0 V − E⁰(X). Damit ist E⁰(X) = −0,25 V.', zh: 'U⁰ = E⁰(正极) − E⁰(负极)，即 0.25 V = 0 V − E⁰(X)，所以 E⁰(X) = −0.25 V。', en: 'U⁰ = E⁰(positive) − E⁰(negative), so 0.25 V = 0 V − E⁰(X). Hence E⁰(X) = −0.25 V.' }
    }
  ],
  ledger: [
    { v: 2.37, calc: () => 2.37, note: '|E0 Mg| (sim)' },
    { v: 0.76, calc: () => 0.76, note: '|E0 Zn|' },
    { v: 0.44, calc: () => 0.44, note: '|E0 Fe|' },
    { v: 0.13, calc: () => 0.13, note: '|E0 Pb|' },
    { v: 0.34, calc: () => 0.34, note: 'E0 Cu' },
    { v: 0.80, calc: () => 0.80, note: 'E0 Ag' },
    { v: 1.10, calc: () => 0.34 - (-0.76), note: 'Daniell' },
    { v: 1.56, calc: () => 0.80 - (-0.76), note: 'Zn/Ag' },
    { v: 1.93, calc: () => -0.44 - (-2.37), note: 'Mg/Fe' },
    { v: 2.81, calc: () => 2.37 + 0.44, note: 'wrong sum in mistake' },
    { v: 1.24, calc: () => 0.80 - (-0.44), note: 'Fe/Ag quiz' },
    { v: 0.36, calc: () => 0.80 - 0.44, note: 'Fe/Ag quiz distractor: sizes subtracted' },
    { v: 2.04, calc: () => 0.80 + 0.44 + 0.80, note: 'Fe/Ag quiz distractor (wrong value)' },
    { v: 0.25, calc: () => 0.25, note: 'given reading of half-cell X (quiz)' },
    { v: 1013, calc: () => 1013, note: 'H2 pressure in hPa' },
    { v: 25, calc: () => 25, note: 'temperature' }
  ]
});
