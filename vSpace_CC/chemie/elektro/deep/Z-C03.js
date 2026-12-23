/* Z-C03 · Wissen: Die galvanische Zelle: das Daniell-Element / 原电池：丹尼尔电池 / The galvanic cell: the Daniell cell */
Lab.deep({
  id: 'Z-C03',
  lead: {
    de: 'In einer [[galvanische_zelle|galvanischen Zelle]] laufen [[oxidation]] und [[reduktion]] an zwei getrennten Orten ab. Die Elektronen können deshalb nur durch einen Draht vom unedleren zum edleren Metall gelangen – und dieser Elektronenstrom kann Arbeit verrichten. So wird aus einer chemischen Reaktion elektrische Energie.',
    zh: '在[[galvanische_zelle]]中，[[oxidation]]和[[reduktion]]在两个分开的地方进行。因此电子只能通过导线从较活泼的金属到达较不活泼的金属——这股电子流可以做功。化学反应就这样变成了电能。',
    en: 'In a [[galvanische_zelle]], [[oxidation]] and [[reduktion]] take place at two separate places. The electrons can therefore only get from the less noble metal to the more noble one through a wire – and this stream of electrons can do work. That is how a chemical reaction becomes electrical energy.'
  },
  seen: {
    de: `Du hattest zwei [[halbzelle|Halbzellen]] vor dir: links ein Zinkblech in farbloser Zinksulfatlösung, rechts ein Kupferblech in blauer Kupfersulfatlösung. Dazwischen lagen die [[salzbruecke]] mit Kaliumnitrat (KNO₃) und ein Draht mit Messgerät. Das Messgerät zeigte **1,10 V**.

Dann hast du einen **Motor** eingebaut. Er drehte sich, und die gelben Elektronen wanderten im Draht vom Zink zum Kupfer. In der Salzbrücke bewegten sich violette K⁺-Ionen zur Kupferseite und orange NO₃⁻-Ionen zur Zinkseite. Mit der Zeit wurde das Zinkblech dünner, und auf dem Kupferblech wuchs neues Kupfer.

Ohne Salzbrücke blieb der Motor sofort stehen, und die Anzeige sprang auf **0,00 V**.

Zuletzt hast du andere Metalle kombiniert. Diese Spannungen liefert das Labor:

<table><tr><th>Halbzellen</th><th>Minuspol</th><th>U</th></tr><tr><td>Zn und Fe</td><td>Zn</td><td>0,32 V</td></tr><tr><td>Cu und Ag</td><td>Cu</td><td>0,46 V</td></tr><tr><td>Fe und Cu</td><td>Fe</td><td>0,78 V</td></tr><tr><td>Zn und Cu</td><td>Zn</td><td>1,10 V</td></tr><tr><td>Fe und Ag</td><td>Fe</td><td>1,24 V</td></tr><tr><td>Zn und Ag</td><td>Zn</td><td>1,56 V</td></tr></table>

Zink und Silber gewinnen. Stehen links und rechts dieselben Metalle, zeigt das Gerät 0,00 V.`,
    zh: `你面前有两个[[halbzelle]]：左边是插在无色硫酸锌溶液中的锌片，右边是插在蓝色硫酸铜溶液中的铜片。两者之间有装着硝酸钾（KNO₃）的[[salzbruecke]]，还有一根接着电压表的导线。电压表显示 **1.10 V**。

然后你接入了一个**电动机**。它转了起来，黄色的电子在导线中从锌移向铜。在盐桥中，紫色的 K⁺ 离子移向铜那一边，橙色的 NO₃⁻ 离子移向锌那一边。随着时间推移，锌片变薄，铜片上长出了新的铜。

拿走盐桥后，电动机立刻停下，读数变成 **0.00 V**。

最后你组合了其他金属。实验室给出的电压如下：

<table><tr><th>半电池</th><th>负极</th><th>U</th></tr><tr><td>Zn 和 Fe</td><td>Zn</td><td>0.32 V</td></tr><tr><td>Cu 和 Ag</td><td>Cu</td><td>0.46 V</td></tr><tr><td>Fe 和 Cu</td><td>Fe</td><td>0.78 V</td></tr><tr><td>Zn 和 Cu</td><td>Zn</td><td>1.10 V</td></tr><tr><td>Fe 和 Ag</td><td>Fe</td><td>1.24 V</td></tr><tr><td>Zn 和 Ag</td><td>Zn</td><td>1.56 V</td></tr></table>

锌和银胜出。如果左右两边是同一种金属，读数就是 0.00 V。`,
    en: `You had two [[halbzelle|half-cells]] in front of you: on the left a zinc plate in colourless zinc sulfate solution, on the right a copper plate in blue copper sulfate solution. Between them were the [[salzbruecke]] filled with potassium nitrate (KNO₃) and a wire with a voltmeter. The voltmeter showed **1.10 V**.

Then you put in a **motor**. It turned, and the yellow electrons travelled along the wire from the zinc to the copper. In the salt bridge violet K⁺ ions moved to the copper side and orange NO₃⁻ ions to the zinc side. Over time the zinc plate got thinner and new copper grew on the copper plate.

Without the salt bridge the motor stopped at once and the reading jumped to **0.00 V**.

Finally you combined other metals. These are the voltages the lab gives:

<table><tr><th>half-cells</th><th>negative pole</th><th>U</th></tr><tr><td>Zn and Fe</td><td>Zn</td><td>0.32 V</td></tr><tr><td>Cu and Ag</td><td>Cu</td><td>0.46 V</td></tr><tr><td>Fe and Cu</td><td>Fe</td><td>0.78 V</td></tr><tr><td>Zn and Cu</td><td>Zn</td><td>1.10 V</td></tr><tr><td>Fe and Ag</td><td>Fe</td><td>1.24 V</td></tr><tr><td>Zn and Ag</td><td>Zn</td><td>1.56 V</td></tr></table>

Zinc and silver win. With the same metal on the left and right the meter shows 0.00 V.`
  },
  why: {
    de: `Metalle geben ihre Elektronen unterschiedlich leicht ab. Ein **unedles** Metall wie Zink gibt sie bereitwillig her, ein **edles** wie Kupfer oder Silber hält sie fester. Ordnet man die Metalle danach, erhält man die [[redoxreihe]].

Stellst du Zink direkt in Kupfersulfatlösung, stoßen die Cu²⁺-[[ion|Ionen]] an das Zink und holen sich dort unmittelbar die Elektronen. Die Energie wird nur als Wärme frei. In der galvanischen Zelle sind die beiden Partner getrennt:

<ul><li>**Zinkseite:** Zn → Zn²⁺ + 2 e⁻. Zinkatome gehen als Ionen in die Lösung, ihre Elektronen bleiben im Blech zurück. Das ist die Oxidation. Diese Elektrode ist die [[anode]] und hier der **Minuspol**.</li><li>**Kupferseite:** Cu²⁺ + 2 e⁻ → Cu. Ionen aus der Lösung nehmen Elektronen auf und lagern sich als Metall ab. Das ist die Reduktion. Diese Elektrode ist die [[kathode]] und der **Pluspol**.</li></ul>

Zusammen: Zn + Cu²⁺ → Zn²⁺ + Cu. Es ist dieselbe Reaktion wie im Becherglas – nur nehmen die Elektronen jetzt den Umweg durch den Draht.

Warum braucht man die Salzbrücke? Links entstehen positive Zn²⁺-Ionen, rechts verschwinden positive Cu²⁺-Ionen. Ohne Ausgleich würde sich die linke Lösung positiv und die rechte negativ aufladen, und die Elektronen kämen nicht mehr weiter. Deshalb wandern aus der Salzbrücke NO₃⁻-Ionen nach links und K⁺-Ionen nach rechts. Im Draht fließen Elektronen, in den Lösungen wandern Ionen: Erst dann ist der Stromkreis geschlossen.

Die [[spannung]] kannst du dir wie einen Höhenunterschied beim Wasser vorstellen: Je größer das Gefälle, desto stärker der Antrieb. Bei den Elektronen ist das „Gefälle“ der Abstand der beiden Metalle in der Redoxreihe. Gleiche Metalle in gleich konzentrierten Lösungen bedeuten: kein Gefälle.

Auch die Bleche zeigen, was passiert: Jedes gelöste Zinkatom liefert zwei Elektronen, und genau diese zwei scheiden auf der anderen Seite ein Kupferatom ab. Darum nimmt das Zinkblech ab, während das Kupferblech zunimmt. Irgendwann sind das Zink oder die Cu²⁺-Ionen verbraucht – dann ist die Zelle „leer“.`,
    zh: `不同金属失去电子的难易程度不同。像锌这样**活泼**的金属很容易交出电子，像铜或银这样**不活泼**的金属则把电子抓得更牢。按这一点给金属排序，就得到[[redoxreihe]]。

如果把锌直接放进硫酸铜溶液，Cu²⁺ [[ion]]会撞到锌上，当场夺走电子。能量只以热的形式放出。在原电池里，这两个反应伙伴是分开的：

<ul><li>**锌这边：** Zn → Zn²⁺ + 2 e⁻。锌原子变成离子进入溶液，电子留在锌片上。这是氧化。这个电极是[[anode]]，在这里也就是**负极**。</li><li>**铜这边：** Cu²⁺ + 2 e⁻ → Cu。溶液中的离子得到电子，作为金属沉积下来。这是还原。这个电极是[[kathode]]，也就是**正极**。</li></ul>

合起来：Zn + Cu²⁺ → Zn²⁺ + Cu。这和烧杯里的反应是同一个——只是电子现在要绕道走导线。

为什么需要盐桥？左边不断产生带正电的 Zn²⁺ 离子，右边带正电的 Cu²⁺ 离子不断消失。如果不加以平衡，左边的溶液会带正电，右边的带负电，电子就走不动了。因此盐桥中的 NO₃⁻ 离子移向左边，K⁺ 离子移向右边。导线中电子流动，溶液中离子移动：这样电路才闭合。

[[spannung]]可以比作水的高度差：落差越大，推动力越强。对电子来说，这个“落差”就是两种金属在氧化还原顺序中的距离。金属相同、离子浓度也相同，就意味着没有落差。

从金属片上也能看出发生了什么：每溶解一个锌原子就交出两个电子，正是这两个电子在另一边析出一个铜原子。所以锌片变小，铜片变大。最终锌或 Cu²⁺ 离子会用完——这时电池就“没电”了。`,
    en: `Metals give up their electrons with different ease. A **less noble** metal such as zinc hands them over readily, a **noble** one such as copper or silver holds on to them more firmly. Ordering the metals by this gives the [[redoxreihe]].

If you put zinc straight into copper sulfate solution, the Cu²⁺ [[ion|ions]] hit the zinc and take the electrons right there. The energy is released only as heat. In the galvanic cell the two partners are separated:

<ul><li>**Zinc side:** Zn → Zn²⁺ + 2 e⁻. Zinc atoms go into the solution as ions, their electrons stay behind in the plate. This is oxidation. This electrode is the [[anode]] and here the **negative pole**.</li><li>**Copper side:** Cu²⁺ + 2 e⁻ → Cu. Ions from the solution take up electrons and settle as metal. This is reduction. This electrode is the [[kathode]] and the **positive pole**.</li></ul>

Together: Zn + Cu²⁺ → Zn²⁺ + Cu. It is the same reaction as in a beaker – only now the electrons take the detour through the wire.

Why is the salt bridge needed? On the left positive Zn²⁺ ions are formed, on the right positive Cu²⁺ ions disappear. Without compensation the left solution would become positively and the right one negatively charged, and the electrons could not move on. So NO₃⁻ ions move from the salt bridge to the left and K⁺ ions to the right. Electrons flow in the wire, ions move in the solutions: only then is the circuit closed.

You can picture the [[spannung]] like a difference in height for water: the bigger the drop, the stronger the push. For the electrons the "drop" is the distance between the two metals in the redox series. Equal metals in solutions of equal concentration mean no drop.

The plates show what happens, too: each dissolved zinc atom supplies two electrons, and exactly these two deposit one copper atom on the other side. That is why the zinc plate shrinks while the copper plate grows. Sooner or later the zinc or the Cu²⁺ ions are used up – then the cell is "flat".`
  },
  formula: {
    intro: {
      de: 'Jede Halbzelle bekommt eine Zahl, das [[standardpotential]] E⁰. Gemessen wird gegen eine Wasserstoff-Halbzelle mit E⁰ = 0 V. Die Werte im Labor: Zn −0,76 V, Fe −0,44 V, Cu +0,34 V, Ag +0,80 V. Sie gelten für Standardbedingungen (25 °C, Ionenkonzentration 1 mol/l).',
      zh: '每个半电池都有一个数值，即[[standardpotential]] E⁰。它是相对于 E⁰ = 0 V 的氢半电池测得的。实验室中的数值：Zn −0.76 V，Fe −0.44 V，Cu +0.34 V，Ag +0.80 V。它们适用于标准条件（25 °C，离子浓度 1 mol/L）。',
      en: 'Each half-cell gets a number, the [[standardpotential]] E⁰. It is measured against a hydrogen half-cell with E⁰ = 0 V. The values in the lab: Zn −0.76 V, Fe −0.44 V, Cu +0.34 V, Ag +0.80 V. They apply under standard conditions (25 °C, ion concentration 1 mol/l).'
    },
    eq: { de: 'U = E⁰(Kathode) − E⁰(Anode)', zh: 'U = E⁰（阴极） − E⁰（阳极）', en: 'U = E⁰(cathode) − E⁰(anode)' },
    read: {
      de: 'Zellspannung gleich Standardpotential der Kathode minus Standardpotential der Anode.',
      zh: '电池电压等于阴极的标准电极电势减去阳极的标准电极电势。',
      en: 'Cell voltage equals the standard potential of the cathode minus that of the anode.'
    },
    symbols: [
      ['U', { de: 'Spannung der Zelle in Volt (V)', zh: '电池的电压，单位伏特（V）', en: 'voltage of the cell in volts (V)' }],
      ['E⁰(Kathode)', { de: 'Standardpotential der Halbzelle mit dem größeren Wert (Pluspol), in V', zh: '数值较大的半电池（正极）的标准电极电势，单位 V', en: 'standard potential of the half-cell with the larger value (positive pole), in V' }],
      ['E⁰(Anode)', { de: 'Standardpotential der Halbzelle mit dem kleineren Wert (Minuspol), in V', zh: '数值较小的半电池（负极）的标准电极电势，单位 V', en: 'standard potential of the half-cell with the smaller value (negative pole), in V' }]
    ],
    example: {
      de: `**Daniell-Element:** U = 0,34 V − (−0,76 V) = 0,34 V + 0,76 V = **1,10 V**.

**Zink und Silber:** U = 0,80 V − (−0,76 V) = **1,56 V**.

**Kupfer und Silber:** U = 0,80 V − 0,34 V = **0,46 V**. Hier ist Kupfer der Minuspol, weil sein E⁰ kleiner ist.`,
      zh: `**丹尼尔电池：** U = 0.34 V − (−0.76 V) = 0.34 V + 0.76 V = **1.10 V**。

**锌和银：** U = 0.80 V − (−0.76 V) = **1.56 V**。

**铜和银：** U = 0.80 V − 0.34 V = **0.46 V**。这里铜是负极，因为它的 E⁰ 较小。`,
      en: `**Daniell cell:** U = 0.34 V − (−0.76 V) = 0.34 V + 0.76 V = **1.10 V**.

**Zinc and silver:** U = 0.80 V − (−0.76 V) = **1.56 V**.

**Copper and silver:** U = 0.80 V − 0.34 V = **0.46 V**. Here copper is the negative pole because its E⁰ is smaller.`
    },
    deeper: {
      de: 'Bei Zink und Silber gibt ein Zinkatom zwei Elektronen ab, ein Ag⁺-Ion nimmt aber nur eines auf. Die Gesamtgleichung lautet deshalb Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag. Das E⁰ von Silber wird trotzdem **nicht** verdoppelt: Die Spannung sagt, wie viel Energie jede einzelne Ladung bekommt, nicht, wie viele Ladungen fließen.',
      zh: '在锌和银的电池中，一个锌原子失去两个电子，而一个 Ag⁺ 离子只得到一个。所以总反应式是 Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag。但银的 E⁰ **不需要**乘以 2：电压表示的是每一份电荷得到多少能量，而不是有多少电荷流过。',
      en: 'With zinc and silver one zinc atom gives up two electrons, but an Ag⁺ ion takes up only one. So the overall equation is Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag. The E⁰ of silver is still **not** doubled: the voltage says how much energy each unit of charge gets, not how many charges flow.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Elektronen fließen durch die Salzbrücke zurück.“', zh: '“电子通过盐桥流回去。”', en: '"The electrons flow back through the salt bridge."' },
      fix: {
        de: 'Elektronen fließen nur durch den Draht. Durch Salzbrücke und Lösungen wandern **Ionen**. Beides zusammen schließt den Stromkreis.',
        zh: '电子只通过导线流动。在盐桥和溶液中移动的是**离子**。两者合起来才使电路闭合。',
        en: 'Electrons flow only through the wire. Through the salt bridge and the solutions it is **ions** that move. Both together close the circuit.'
      }
    },
    {
      claim: { de: '„Kupfer ist immer der Pluspol.“', zh: '“铜永远是正极。”', en: '"Copper is always the positive pole."' },
      fix: {
        de: 'Das hängt vom Partner ab. Gegen Zink oder Eisen ist Kupfer der Pluspol, gegen Silber aber der Minuspol, denn Silber ist noch edler.',
        zh: '这取决于和谁搭配。与锌或铁组合时铜是正极，但与银组合时铜是负极，因为银更不活泼。',
        en: 'It depends on the partner. Against zinc or iron copper is the positive pole, but against silver it is the negative pole, because silver is even more noble.'
      }
    },
    {
      claim: { de: '„Die Anode ist immer der Pluspol.“', zh: '“阳极总是正极。”', en: '"The anode is always the positive pole."' },
      fix: {
        de: 'Anode heißt: hier findet die Oxidation statt. In der galvanischen Zelle ist das der **Minuspol**. Bei der Elektrolyse ist die Anode dagegen der Pluspol.',
        zh: '阳极指的是发生氧化的电极。在原电池中它是**负极**。而在电解中，阳极是正极。',
        en: 'Anode means: oxidation takes place here. In a galvanic cell that is the **negative pole**. In electrolysis, however, the anode is the positive pole.'
      }
    },
    {
      claim: { de: '„Größere Bleche liefern eine größere Spannung.“', zh: '“金属片越大，电压越高。”', en: '"Bigger plates give a bigger voltage."' },
      fix: {
        de: 'Die Spannung hängt von den Metallen ab, außerdem von Konzentration und Temperatur, aber nicht von der Größe der Bleche. Größere Bleche können einen stärkeren Strom liefern.',
        zh: '电压取决于金属种类，也和浓度、温度有关，但与金属片的大小无关。金属片更大，可以提供更大的电流。',
        en: 'The voltage depends on the metals, and also on concentration and temperature, but not on the size of the plates. Bigger plates can deliver a larger current.'
      }
    }
  ],
  life: {
    de: `**Batterien** bestehen aus galvanischen Zellen. In der üblichen 1,5-V-Alkaline-Zelle ist Zink der Minuspol, auf der anderen Seite wird Mangandioxid (Braunstein) reduziert. Das Daniell-Element selbst versorgte im 19. Jahrhundert Telegrafen mit Strom.

**Reihenschaltung:** Eine 12-V-Autobatterie besteht aus sechs hintereinandergeschalteten Zellen mit je etwa 2 V.

**Rostschutz:** Verzinktes Eisen ist auch bei einem kleinen Kratzer geschützt, denn das unedlere Zink gibt zuerst seine Elektronen ab.

Die nächste Lektion **Elektrolyse** dreht den Vorgang um: Dort erzwingt eine Stromquelle eine Reaktion, die von allein nicht abläuft.`,
    zh: `**电池**由原电池组成。常见的 1.5 V 碱性电池中，锌是负极，另一边被还原的是二氧化锰。丹尼尔电池本身在 19 世纪曾为电报机供电。

**串联：** 12 V 的汽车蓄电池由六个串联的单元组成，每个约 2 V。

**防锈：** 镀锌铁即使划出一道小划痕也仍受保护，因为更活泼的锌会先交出电子。

下一课**电解**把这个过程反过来：在那里，电源迫使一个不会自发进行的反应发生。`,
    en: `**Batteries** are made of galvanic cells. In the common 1.5 V alkaline cell zinc is the negative pole, and on the other side manganese dioxide is reduced. The Daniell cell itself powered telegraphs in the 19th century.

**Series connection:** a 12 V car battery consists of six cells in series of about 2 V each.

**Rust protection:** galvanised iron stays protected even with a small scratch, because the less noble zinc gives up its electrons first.

The next lesson, **Electrolysis**, turns the process around: there a power supply forces a reaction that does not happen by itself.`
  },
  quiz: [
    {
      q: { de: 'Eine Zelle besteht aus einer Eisen- und einer Silber-Halbzelle. Was passiert an der Eisenelektrode, wenn Strom fließt?', zh: '一个电池由铁半电池和银半电池组成。有电流时，铁电极上发生什么？', en: 'A cell consists of an iron and a silver half-cell. What happens at the iron electrode when a current flows?' },
      options: [
        { de: 'Eisen wird oxidiert: Fe → Fe²⁺ + 2 e⁻.', zh: '铁被氧化：Fe → Fe²⁺ + 2 e⁻。', en: 'Iron is oxidised: Fe → Fe²⁺ + 2 e⁻.' },
        { de: 'Fe²⁺-Ionen werden reduziert: Fe²⁺ + 2 e⁻ → Fe.', zh: 'Fe²⁺ 离子被还原：Fe²⁺ + 2 e⁻ → Fe。', en: 'Fe²⁺ ions are reduced: Fe²⁺ + 2 e⁻ → Fe.' },
        { de: 'Nichts, Eisen leitet nur die Elektronen weiter.', zh: '什么也不发生，铁只是传导电子。', en: 'Nothing, iron only passes the electrons on.' }
      ],
      answer: 0,
      explain: { de: 'Eisen (−0,44 V) ist unedler als Silber (+0,80 V). Es ist die Anode und gibt Elektronen ab.', zh: '铁（−0.44 V）比银（+0.80 V）活泼。它是阳极，失去电子。', en: 'Iron (−0.44 V) is less noble than silver (+0.80 V). It is the anode and gives up electrons.' }
    },
    {
      q: { de: 'Im Daniell-Element entstehen links neue Zn²⁺-Ionen. Welche Ionen aus der KNO₃-Salzbrücke wandern zur Zinkseite?', zh: '在丹尼尔电池中，左边不断产生新的 Zn²⁺ 离子。KNO₃ 盐桥中的哪种离子移向锌这一边？', en: 'In the Daniell cell new Zn²⁺ ions are formed on the left. Which ions from the KNO₃ salt bridge move to the zinc side?' },
      options: [
        { de: 'die negativen NO₃⁻-Ionen', zh: '带负电的 NO₃⁻ 离子', en: 'the negative NO₃⁻ ions' },
        { de: 'die positiven K⁺-Ionen', zh: '带正电的 K⁺ 离子', en: 'the positive K⁺ ions' },
        { de: 'beide Sorten gleich stark', zh: '两种离子移动得一样多', en: 'both kinds equally' }
      ],
      answer: 0,
      explain: { de: 'Die zusätzliche positive Ladung wird durch negative Ionen ausgeglichen: NO₃⁻ wandert nach links, K⁺ nach rechts.', zh: '多出的正电荷由负离子来平衡：NO₃⁻ 向左移动，K⁺ 向右移动。', en: 'The extra positive charge is balanced by negative ions: NO₃⁻ moves left, K⁺ moves right.' }
    },
    {
      q: { de: 'Blei hat E⁰ = −0,13 V. Welche Spannung liefert unter Standardbedingungen eine Zelle aus Zink- und Blei-Halbzelle?', zh: '铅的 E⁰ = −0.13 V。在标准条件下，锌半电池和铅半电池组成的电池电压是多少？', en: 'Lead has E⁰ = −0.13 V. What voltage does a cell of a zinc and a lead half-cell give under standard conditions?' },
      options: [
        { de: '0,63 V', zh: '0.63 V', en: '0.63 V' },
        { de: '0,89 V', zh: '0.89 V', en: '0.89 V' },
        { de: '0,13 V', zh: '0.13 V', en: '0.13 V' }
      ],
      answer: 0,
      explain: { de: 'Blei hat den größeren Wert und ist die Kathode: U = −0,13 V − (−0,76 V) = 0,63 V. Bei 0,89 V wurden die Beträge addiert.', zh: '铅的数值较大，是阴极：U = −0.13 V − (−0.76 V) = 0.63 V。得到 0.89 V 是因为把两个绝对值相加了。', en: 'Lead has the larger value and is the cathode: U = −0.13 V − (−0.76 V) = 0.63 V. 0.89 V comes from adding the magnitudes.' }
    }
  ],
  ledger: [
    { v: 1.10, calc: () => 0.34 - (-0.76), note: 'U Zn/Cu' },
    { v: 0.00, calc: () => 0, note: 'no bridge or same metals' },
    { v: 0.32, calc: () => -0.44 - (-0.76), note: 'U Zn/Fe' },
    { v: 0.46, calc: () => 0.80 - 0.34, note: 'U Cu/Ag' },
    { v: 0.78, calc: () => 0.34 - (-0.44), note: 'U Fe/Cu' },
    { v: 1.24, calc: () => 0.80 - (-0.44), note: 'U Fe/Ag' },
    { v: 1.56, calc: () => 0.80 - (-0.76), note: 'U Zn/Ag' },
    { v: -0.76, calc: () => -0.76, note: 'E0 Zn' },
    { v: -0.44, calc: () => -0.44, note: 'E0 Fe' },
    { v: 0.34, calc: () => 0.34, note: 'E0 Cu' },
    { v: 0.80, calc: () => 0.80, note: 'E0 Ag' },
    { v: 0.63, calc: () => -0.13 - (-0.76), note: 'quiz Zn/Pb' },
    { v: 0.89, calc: () => 0.76 + 0.13, note: 'quiz wrong option' }
  ]
});
