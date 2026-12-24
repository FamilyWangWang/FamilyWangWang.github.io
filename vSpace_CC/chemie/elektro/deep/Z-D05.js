/* Z-D05 · Wissen: Der Lithium-Ionen-Akku / 锂离子电池 / The lithium-ion battery */
Lab.deep({
  id: 'Z-D05',
  lead: {
    de: 'Ein Lithium-Ionen-Akku ist eine [[galvanische_zelle|galvanische Zelle]], die man wieder aufladen kann. Beim Entladen wandern **Li⁺-Ionen** innen vom Graphit zum Lithiumcobaltoxid, während die Elektronen außen durch den Draht fließen. Beim Laden erzwingt das Ladegerät den Rückweg.',
    zh: '锂离子电池是一种可以重新充电的[[galvanische_zelle]]。放电时，**Li⁺ 离子**在电池内部从石墨移向钴酸锂，电子则在外面经导线流动。充电时，充电器强迫它们沿原路返回。',
    en: 'A lithium-ion battery is a [[galvanische_zelle|galvanic cell]] that can be charged again. On discharging, **Li⁺ ions** move inside from the graphite to the lithium cobalt oxide while the electrons flow outside through the wire. On charging, the charger forces them back.'
  },
  seen: {
    de: `Im Modell stand links der Minuspol aus **Graphit**, rechts der Pluspol aus **LiCoO₂**, dazwischen der **Separator**. Beide Stoffe sind in Schichten gebaut. Der Akku war zuerst voll: Alle Lithium-Ionen (violette Kugeln) saßen zwischen den Graphit-Schichten.

Mit **▶ Entladen (Lampe)** leuchtete die Lampe. Gelbe Elektronen liefen durch den Draht vom Graphit zum LiCoO₂, und die violetten Kugeln wanderten durch den Separator nach rechts. Der Ladezustand sank von 100 % auf 0 %, die Spannung von etwa 4,2 V auf 3,0 V.

Mit **▶ Laden (Ladegerät)** ersetzte ein Ladegerät die Lampe. Jetzt lief alles rückwärts, bis der Akku wieder bei 100 % war. Die Anzeige und das Diagramm (Spannung über Ladezustand) zeigten diese Werte:

<table><tr><th>Ladezustand</th><th>Spannung</th></tr><tr><td>100 %</td><td>≈ 4,20 V</td></tr><tr><td>90 %</td><td>≈ 4,00 V</td></tr><tr><td>50 %</td><td>≈ 3,75 V</td></tr><tr><td>10 %</td><td>≈ 3,50 V</td></tr><tr><td>0 %</td><td>≈ 3,00 V</td></tr></table>

Die Kurve fällt am Anfang und am Ende steil, in der Mitte flach. Es sind typische Werte; jede echte Zelle weicht etwas ab. Auch die 24 Kugeln stehen nur stellvertretend für unvorstellbar viele Ionen.

Im letzten Schritt vor dem Quiz stand der Akku dann bei 60 %. Die Anzeige nannte dort ≈ 3,81 V.`,
    zh: `模型中左边是**石墨**负极，右边是 **LiCoO₂** 正极，中间是**隔膜**。两种材料都是层状结构。电池起初是满的：所有锂离子（紫色小球）都在石墨层之间。

按下 **▶ 放电（灯泡）**，灯泡发光。黄色电子经导线从石墨流向 LiCoO₂，紫色小球穿过隔膜向右移动。充电状态从 100% 降到 0%，电压从约 4.2 V 降到 3.0 V。

按下 **▶ 充电（充电器）**，充电器取代了灯泡。这时一切反向进行，直到电池回到 100%。读数和图（电压—充电状态）给出这些数值：

<table><tr><th>充电状态</th><th>电压</th></tr><tr><td>100%</td><td>≈ 4.20 V</td></tr><tr><td>90%</td><td>≈ 4.00 V</td></tr><tr><td>50%</td><td>≈ 3.75 V</td></tr><tr><td>10%</td><td>≈ 3.50 V</td></tr><tr><td>0%</td><td>≈ 3.00 V</td></tr></table>

曲线在开头和末尾下降很陡，中间较平。这些是典型值，每个真实电池都略有差别。那 24 个小球也只是代表数量极其庞大的离子。

测验前的最后一步，电池处于 60%，读数为 ≈ 3.81 V。`,
    en: `In the model the **graphite** negative pole was on the left, the **LiCoO₂** positive pole on the right, with the **separator** in between. Both materials are built in layers. At first the battery was full: all lithium ions (violet balls) sat between the graphite layers.

With **▶ Discharge (lamp)** the lamp lit up. Yellow electrons ran through the wire from the graphite to the LiCoO₂, and the violet balls moved through the separator to the right. The state of charge fell from 100 % to 0 %, the voltage from about 4.2 V to 3.0 V.

With **▶ Charge (charger)** a charger replaced the lamp. Now everything ran backwards until the battery was at 100 % again. The readout and the diagram (voltage against state of charge) showed these values:

<table><tr><th>State of charge</th><th>Voltage</th></tr><tr><td>100 %</td><td>≈ 4.20 V</td></tr><tr><td>90 %</td><td>≈ 4.00 V</td></tr><tr><td>50 %</td><td>≈ 3.75 V</td></tr><tr><td>10 %</td><td>≈ 3.50 V</td></tr><tr><td>0 %</td><td>≈ 3.00 V</td></tr></table>

The curve falls steeply at the beginning and the end and is flat in the middle. These are typical values; every real cell differs a little. The 24 balls, too, only stand for an unimaginably large number of ions.

In the last step before the quiz the battery was at 60 %. The readout there gave ≈ 3.81 V.`
  },
  why: {
    de: `Lithium-Atome geben ihr Außenelektron sehr leicht ab. Im geladenen Akku sitzen sie im Graphit (LiC₆), wo sie **energiereich** sind. Im Lithiumcobaltoxid haben sie weniger Energie. Deshalb „wollen“ sie dorthin, und die freiwerdende Energie kann man nutzen.

Der Trick des Akkus: Er trennt Ion und Elektron auf zwei Wege. Am Minuspol findet die [[oxidation|Oxidation]] statt:

LiC₆ → C₆ + Li⁺ + e⁻

Die Li⁺-Ionen wandern durch den Elektrolyten und den Separator. Elektronen können dort nicht durch, sie müssen den **Umweg durch den Draht** nehmen und bringen dabei die Lampe zum Leuchten. Am Pluspol treffen beide wieder zusammen. Dort findet die [[reduktion|Reduktion]] statt:

CoO₂ + Li⁺ + e⁻ → LiCoO₂

Das Cobalt wird dabei von +IV auf +III reduziert. Ein geladener Pluspol enthält also Cobalt in höherer [[oxidationszahl|Oxidationszahl]]. Die Gleichungen sind vereinfacht: In echten Akkus verlässt beim Laden nur ein Teil (etwa die Hälfte) des Lithiums das LiCoO₂, sonst würde das Schichtgitter instabil.

Beim Laden drückt das Ladegerät mit einer höheren Spannung die Elektronen zurück zum Graphit. Die Li⁺-Ionen folgen. Dieser erzwungene Vorgang ist eine [[elektrolyse|Elektrolyse]]. Elektrische Energie wird dabei wieder als chemische Energie gespeichert.

Weil die Ionen nur in die Schichten hinein- und herausrutschen und das Gerüst der Schichten erhalten bleibt, kann man den Akku oft wieder laden. Ein Vergleich: Bücher wandern zwischen zwei Regalen hin und her, die Regale selbst bleiben stehen. Wird Arbeit hineingesteckt, stellt man die Bücher ins hohe Regal; rutschen sie wieder herunter, gibt das Energie frei.

**Warum Lithium?** Es ist das leichteste Metall und hat das negativste Standardpotential aller Metalle, E⁰(Li/Li⁺) = −3,04 V. Das bringt viel Spannung und wenig Masse. Weil Wasser bei dieser Spannung zersetzt würde und Lithium mit Wasser reagiert, ist der Elektrolyt wasserfrei.`,
    zh: `锂原子很容易失去最外层的电子。充满电时，它们嵌在石墨里（LiC₆），处于**能量较高**的状态。在钴酸锂中它们能量较低。所以它们“想”到那里去，释放的能量可以加以利用。

电池的巧妙之处：它让离子和电子走两条不同的路。负极发生[[oxidation]]：

LiC₆ → C₆ + Li⁺ + e⁻

Li⁺ 离子穿过电解质和隔膜。电子过不去，只能**绕道走导线**，途中让灯泡发光。两者在正极重新会合，那里发生[[reduktion]]：

CoO₂ + Li⁺ + e⁻ → LiCoO₂

钴从 +IV 被还原为 +III。也就是说，充电状态的正极中钴的[[oxidationszahl]]更高。这些方程是简化的：在真实电池中，充电时只有一部分（大约一半）锂离开 LiCoO₂，否则层状晶格会不稳定。

充电时，充电器用更高的电压把电子推回石墨，Li⁺ 离子随之移动。这个被强迫进行的过程就是[[elektrolyse]]。电能重新以化学能的形式储存起来。

因为离子只是在层间嵌入和脱出，层状骨架保持不变，电池才能多次充电。打个比方：书在两个书架之间来回搬动，书架本身不动。做功把书搬到高的书架上；书再落下来就放出能量。

**为什么用锂？**它是最轻的金属，标准电极电势在所有金属中最负，E⁰(Li/Li⁺) = −3.04 V。这样电压高而质量小。由于水在这么高的电压下会被分解，锂又会与水反应，所以电解质不含水。`,
    en: `Lithium atoms give up their outer electron very easily. In the charged battery they sit in the graphite (LiC₆), where they are **rich in energy**. In lithium cobalt oxide they have less energy. So they "want" to go there, and the released energy can be used.

The trick of the battery: it sends ion and electron along two different paths. At the negative pole [[oxidation|oxidation]] takes place:

LiC₆ → C₆ + Li⁺ + e⁻

The Li⁺ ions move through the electrolyte and the separator. Electrons cannot get through there; they must take the **detour through the wire**, and on the way they make the lamp glow. At the positive pole the two meet again. There [[reduktion|reduction]] takes place:

CoO₂ + Li⁺ + e⁻ → LiCoO₂

The cobalt is reduced from +IV to +III. So a charged positive pole holds cobalt with a higher [[oxidationszahl|oxidation number]]. The equations are simplified: in real batteries only part (about half) of the lithium leaves the LiCoO₂ on charging, otherwise the layer lattice would become unstable.

On charging, the charger pushes the electrons back to the graphite with a higher voltage. The Li⁺ ions follow. This forced process is an [[elektrolyse|electrolysis]]. Electrical energy is stored as chemical energy again.

Because the ions only slip into and out of the layers and the framework of layers stays, the battery can be charged many times. A comparison: books are moved back and forth between two shelves, while the shelves themselves stay put. Work puts the books on the high shelf; when they come down again, energy is released.

**Why lithium?** It is the lightest metal and has the most negative standard potential of all metals, E⁰(Li/Li⁺) = −3.04 V. That gives a high voltage with little mass. Because water would be decomposed at this voltage and lithium reacts with water, the electrolyte contains no water.`
  },
  formula: {
    intro: {
      de: 'Addiert man beide Teilreaktionen, kürzen sich Li⁺ und e⁻ heraus. Die gespeicherte Energie ergibt sich aus Spannung und Ladung.',
      zh: '把两个半反应相加，Li⁺ 和 e⁻ 就消掉了。储存的能量由电压和电荷量决定。',
      en: 'If you add the two half-reactions, Li⁺ and e⁻ cancel. The stored energy follows from voltage and charge.'
    },
    eq: {
      de: 'LiC₆ + CoO₂ ⇌ C₆ + LiCoO₂    W = U · Q',
      zh: 'LiC₆ + CoO₂ ⇌ C₆ + LiCoO₂    W = U · Q',
      en: 'LiC₆ + CoO₂ ⇌ C₆ + LiCoO₂    W = U · Q'
    },
    read: {
      de: 'Nach rechts: entladen. Nach links: laden. Energie gleich Spannung mal Ladung.',
      zh: '向右：放电。向左：充电。能量等于电压乘以电荷量。',
      en: 'To the right: discharging. To the left: charging. Energy equals voltage times charge.'
    },
    symbols: [
      ['W', { de: 'Energie in J oder Wh (1 Wh = 3600 J)', zh: '能量，单位 J 或 Wh（1 Wh = 3600 J）', en: 'energy in J or Wh (1 Wh = 3600 J)' }],
      ['U', { de: 'mittlere Spannung beim Entladen in V', zh: '放电时的平均电压，单位 V', en: 'average voltage during discharge in V' }],
      ['Q', { de: 'Ladung in C oder Ah (1 Ah = 3600 C)', zh: '电荷量，单位 C 或 Ah（1 Ah = 3600 C）', en: 'charge in C or Ah (1 Ah = 3600 C)' }]
    ],
    example: {
      de: `Ein Handy-Akku mit 3 Ah und einer mittleren Spannung von 3,7 V:

W = 3,7 V · 3 Ah = 11,1 Wh ≈ 40 000 J.

Eine gleich große Ladung bei nur 1,5 V (wie bei einer Alkali-Mangan-Zelle) gäbe 1,5 V · 3 Ah = 4,5 Wh. Die höhere Spannung bringt also rund 2,5-mal so viel Energie.`,
      zh: `一块手机电池，容量 3 Ah，平均电压 3.7 V：

W = 3.7 V · 3 Ah = 11.1 Wh ≈ 40 000 J。

同样的电荷量如果电压只有 1.5 V（像碱性锌锰电池那样），得到 1.5 V · 3 Ah = 4.5 Wh。可见较高的电压带来大约 2.5 倍的能量。`,
      en: `A phone battery with 3 Ah and an average voltage of 3.7 V:

W = 3.7 V · 3 Ah = 11.1 Wh ≈ 40,000 J.

The same charge at only 1.5 V (as in an alkaline cell) would give 1.5 V · 3 Ah = 4.5 Wh. So the higher voltage brings about 2.5 times as much energy.`
    },
    deeper: {
      de: 'Wie viel Ladung passt in Graphit? Ein Li⁺ je C₆ bedeutet: 1 mol Elektronen (96 485 C) je 72,07 g Kohlenstoff. Das sind rund 1339 C/g oder 372 mAh/g. Diesen Wert nennt man die theoretische Kapazität von Graphit.',
      zh: '石墨能装多少电荷？每个 C₆ 容纳一个 Li⁺，即每 72.07 g 碳对应 1 mol 电子（96 485 C）。这大约是 1339 C/g，即 372 mAh/g。这个值称为石墨的理论容量。',
      en: 'How much charge fits into graphite? One Li⁺ per C₆ means 1 mol of electrons (96,485 C) per 72.07 g of carbon. That is about 1339 C/g or 372 mAh/g. This value is called the theoretical capacity of graphite.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Elektronen wandern durch den Akku von einem Pol zum anderen.“', zh: '“电子在电池内部从一极跑到另一极。”', en: '"The electrons travel through the battery from one pole to the other."' },
      fix: {
        de: 'Innen wandern **Ionen**, die Elektronen nehmen den Weg außen durch den Draht. Kämen sie durch den Separator, wäre das ein [[kurzschluss|Kurzschluss]].',
        zh: '电池内部移动的是**离子**，电子走外面的导线。如果电子能穿过隔膜，就是[[kurzschluss]]。',
        en: 'Inside, **ions** move; the electrons take the outer path through the wire. If they got through the separator, that would be a [[kurzschluss|short circuit]].'
      }
    },
    {
      claim: { de: '„Beim Entladen wird Lithium verbraucht.“', zh: '“放电时锂被消耗掉了。”', en: '"Lithium is used up on discharging."' },
      fix: {
        de: 'Die Lithium-Ionen ziehen nur vom Graphit ins LiCoO₂ um. Beim Laden kehren sie zurück. Mit der Zeit geht durch Nebenreaktionen ein kleiner Teil verloren, deshalb altert ein echter Akku.',
        zh: '锂离子只是从石墨“搬家”到 LiCoO₂，充电时又回来。时间长了，一小部分会因副反应而失去，所以真实电池会老化。',
        en: 'The lithium ions only move from the graphite into the LiCoO₂, and return on charging. Over time side reactions remove a small part, which is why a real battery ages.'
      }
    },
    {
      claim: { de: '„Die Spannung bleibt bis zum Ende bei 3,7 V.“', zh: '“电压一直保持 3.7 V，直到用完。”', en: '"The voltage stays at 3.7 V to the very end."' },
      fix: {
        de: '3,7 V ist nur ein Mittelwert. Im Modell sinkt die Spannung von etwa 4,2 V auf 3,0 V. In der Mitte ist die Kurve flach, deshalb lässt sich der Ladezustand dort schlecht aus der Spannung ablesen.',
        zh: '3.7 V 只是平均值。模型中电压从约 4.2 V 降到 3.0 V。曲线中间很平，所以在那里很难从电压读出充电状态。',
        en: '3.7 V is only an average. In the model the voltage falls from about 4.2 V to 3.0 V. The curve is flat in the middle, so there the state of charge is hard to read from the voltage.'
      }
    },
    {
      claim: { de: '„Im Akku steckt Lithiummetall.“', zh: '“电池里装着金属锂。”', en: '"The battery contains lithium metal."' },
      fix: {
        de: 'Im normalen Lithium-Ionen-Akku gibt es kein metallisches Lithium: Das Lithium ist im Graphit und im LiCoO₂ eingelagert. Metallisches Lithium kann sich aber beim falschen Laden (zu schnell oder zu kalt) abscheiden und ist gefährlich.',
        zh: '普通锂离子电池里没有金属锂块：锂嵌在石墨和 LiCoO₂ 中。不过充电不当（太快或温度太低）时可能析出金属锂，这很危险。',
        en: 'A normal lithium-ion battery holds no lithium metal: the lithium is stored in the graphite and in the LiCoO₂. But metallic lithium can be deposited by wrong charging (too fast or too cold), and that is dangerous.'
      }
    }
  ],
  life: {
    de: `**Handy und Laptop:** Eine Elektronik überwacht den Akku. Sie beendet das Laden, bevor die Zelle überladen wird, und schaltet ab, bevor sie zu tief entladen ist.

**Elektroautos:** Sie nutzen viele Zellen, oft mit anderen Pluspol-Materialien als LiCoO₂, etwa Lithiumeisenphosphat. Das spart Cobalt.

**Sicherheit und Entsorgung:** Beschädigte oder aufgeblähte Akkus nicht weiter benutzen. Sie gehören nicht in den Hausmüll, sondern zur Sammelstelle, denn sie können Brände auslösen und enthalten wertvolle Metalle.

Als Nächstes: **Elektrolyse quantitativ: die Faraday-Gesetze**, also wie viel Stoff eine bestimmte Ladung abscheidet.`,
    zh: `**手机和笔记本电脑：**电子电路监控着电池。它在电芯过充之前停止充电，在过度放电之前断电。

**电动汽车：**它们使用许多电芯，正极材料常常不是 LiCoO₂，例如磷酸铁锂。这样可以省下钴。

**安全与回收：**损坏或鼓包的电池不要继续使用。它们不能扔进生活垃圾，应交到回收点，因为它们可能引发火灾，而且含有贵重金属。

下一课是**定量电解：法拉第定律**，讲一定的电荷量能析出多少物质。`,
    en: `**Phones and laptops:** Electronics watch over the battery. They stop charging before the cell is overcharged and switch off before it is discharged too far.

**Electric cars:** They use many cells, often with other positive-pole materials than LiCoO₂, for example lithium iron phosphate. This saves cobalt.

**Safety and disposal:** Do not keep using damaged or swollen batteries. They do not belong in household waste but at a collection point, because they can start fires and contain valuable metals.

Next: **Quantitative electrolysis: Faraday’s laws**, that is, how much substance a given charge deposits.`
  },
  quiz: [
    {
      q: { de: 'Ein Lithium-Ionen-Akku wird geladen. Wohin wandern die Li⁺-Ionen?', zh: '锂离子电池充电时，Li⁺ 离子移向哪里？', en: 'A lithium-ion battery is being charged. Where do the Li⁺ ions move?' },
      options: [
        { de: 'aus dem LiCoO₂ durch den Elektrolyten in den Graphit', zh: '从 LiCoO₂ 经电解质进入石墨', en: 'out of the LiCoO₂ through the electrolyte into the graphite' },
        { de: 'aus dem Graphit in das LiCoO₂', zh: '从石墨进入 LiCoO₂', en: 'out of the graphite into the LiCoO₂' },
        { de: 'durch den Draht in den Graphit', zh: '经导线进入石墨', en: 'through the wire into the graphite' }
      ],
      answer: 0,
      explain: { de: 'Laden ist die Umkehrung des Entladens. Ionen wandern durch den Elektrolyten, nur Elektronen durch den Draht.', zh: '充电是放电的逆过程。离子经电解质移动，只有电子走导线。', en: 'Charging is the reverse of discharging. Ions move through the electrolyte; only electrons use the wire.' }
    },
    {
      q: { de: 'Ein Akku speichert 2 Ah bei einer mittleren Spannung von 3,7 V. Wie viel Energie ist das?', zh: '一块电池在 3.7 V 平均电压下储存 2 Ah。能量是多少？', en: 'A battery stores 2 Ah at an average voltage of 3.7 V. How much energy is that?' },
      options: [
        { de: '7,4 Wh', zh: '7.4 Wh', en: '7.4 Wh' },
        { de: '1,85 Wh', zh: '1.85 Wh', en: '1.85 Wh' },
        { de: '5,7 Wh', zh: '5.7 Wh', en: '5.7 Wh' }
      ],
      answer: 0,
      explain: { de: 'W = U · Q = 3,7 V · 2 Ah = 7,4 Wh.', zh: 'W = U · Q = 3.7 V · 2 Ah = 7.4 Wh。', en: 'W = U · Q = 3.7 V · 2 Ah = 7.4 Wh.' }
    },
    {
      q: { de: 'Welche Aufgabe hat der Separator?', zh: '隔膜起什么作用？', en: 'What is the job of the separator?' },
      options: [
        { de: 'Er lässt Li⁺-Ionen durch, trennt aber die Elektroden elektrisch.', zh: '让 Li⁺ 离子通过，同时使两个电极在电学上分开。', en: 'It lets Li⁺ ions through but keeps the electrodes electrically apart.' },
        { de: 'Er leitet die Elektronen vom Graphit zum LiCoO₂.', zh: '把电子从石墨导向 LiCoO₂。', en: 'It conducts the electrons from the graphite to the LiCoO₂.' },
        { de: 'Er hält die Li⁺-Ionen im Graphit fest, damit der Akku voll bleibt.', zh: '把 Li⁺ 离子困在石墨里，使电池保持满电。', en: 'It holds the Li⁺ ions in the graphite so that the battery stays full.' }
      ],
      answer: 0,
      explain: { de: 'Die Ionen müssen durch, die Elektronen dürfen nicht durch. So fließen die Elektronen durch den äußeren Stromkreis.', zh: '离子必须能通过，电子不能通过。这样电子就只能走外电路。', en: 'Ions must pass, electrons must not. So the electrons flow through the outer circuit.' }
    }
  ],
  ledger: [
    { v: 4.2, calc: () => 4.2, note: 'sim uLi(100 %)' },
    { v: 4.00, calc: () => 4.0, note: 'sim uLi(90 %)' },
    { v: 3.75, calc: () => 3.75, note: 'sim uLi(50 %)' },
    { v: 3.50, calc: () => 3.5, note: 'sim uLi(10 %)' },
    { v: 3.00, calc: () => 3.0, note: 'sim uLi(0 %)' },
    { v: 3.81, calc: () => 3.75 + (0.6 - 0.5) / 0.4 * 0.25, note: 'sim uLi(60 %)' },
    { v: 24, calc: () => 24, note: 'NLI in sim' },
    { v: 11.1, calc: () => 3.7 * 3, note: 'energy phone battery Wh' },
    { v: 40000, calc: () => 3.7 * 3 * 3600, approx: true, note: 'J (≈39 960)' },
    { v: 4.5, calc: () => 1.5 * 3, note: 'Wh at 1.5 V' },
    { v: 2.5, calc: () => 3.7 / 1.5, approx: true, note: 'ratio' },
    { v: 72.07, calc: () => 6 * 12.011, note: 'molar mass C6' },
    { v: 1339, calc: () => 96485 / (6 * 12.011), approx: true, note: 'C per g' },
    { v: 372, calc: () => 96485 / (6 * 12.011) / 3.6, approx: true, note: 'mAh per g' },
    { v: 7.4, calc: () => 3.7 * 2, note: 'quiz 2' },
    { v: 1.85, calc: () => 3.7 / 2, note: 'quiz 2 wrong' },
    { v: 5.7, calc: () => 3.7 + 2, note: 'quiz 2 wrong' }
  ]
});
