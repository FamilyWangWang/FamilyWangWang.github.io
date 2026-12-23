/* Z-C04 · Wissen: Elektrolyse / 电解 / Electrolysis */
Lab.deep({
  id: 'Z-C04',
  lead: {
    de: 'Manche [[redoxreaktion|Redoxreaktionen]] laufen nicht von selbst ab. Bei der [[elektrolyse]] **erzwingt** eine äußere Spannungsquelle eine solche Reaktion: Elektrische Energie wird in chemische Energie umgewandelt. Dafür muss die Spannung aber groß genug sein.',
    zh: '有些[[redoxreaktion]]不会自发进行。在[[elektrolyse]]中，外加电源**迫使**这样的反应发生：电能转化为化学能。不过电压必须足够大才行。',
    en: 'Some [[redoxreaktion|redox reactions]] do not run by themselves. In [[elektrolyse]] an external voltage source **forces** such a reaction: electrical energy is turned into chemical energy. For this the voltage has to be large enough, though.'
  },
  seen: {
    de: `Im Becherglas war farblose Zinkiodid-Lösung ZnI₂ mit zwei Graphitstäben, die an einem Netzgerät angeschlossen waren. In der 3D-Ansicht siehst du die [[ion|Ionen]]: hellgrau die Zn²⁺-Ionen, violett die I⁻-Ionen.

Bei **3 V** passierte schnell etwas: Am Stab am Minuspol wuchsen graue Zinkkristalle, um den Stab am Pluspol wurde die Lösung braun – dort entstand Iod. Die Anzeige nannte dabei 77 mA.

Dann hast du eine **Kennlinie** aufgenommen, also für viele Spannungen U die Stromstärke I notiert. Das Modell im Labor liefert zum Beispiel diese Werte:

<table><tr><th>U</th><th>I</th><th>Beobachtung</th></tr><tr><td>0,8 V</td><td>0,3 mA</td><td>fast kein Strom</td></tr><tr><td>1,2 V</td><td>0,5 mA</td><td>fast kein Strom</td></tr><tr><td>1,4 V</td><td>5,0 mA</td><td>Strom fließt</td></tr><tr><td>2,0 V</td><td>32 mA</td><td>Strom fließt kräftig</td></tr><tr><td>3,0 V</td><td>77 mA</td><td>Strom fließt sehr kräftig</td></tr></table>

Die Punkte im Diagramm liegen zuerst fast auf der waagerechten Achse. Ab etwa **1,3 V** knickt die Kurve ab und steigt steil an.

Zum Schluss hast du nach der Elektrolyse das Netzgerät durch ein Messgerät ersetzt. Es zeigte **1,3 V**: Die beiden Elektroden mit Zink und Iod lieferten nun selbst eine Spannung.`,
    zh: `烧杯里是无色的碘化锌溶液 ZnI₂，插着两根与电源相连的石墨棒。在三维视图中可以看到[[ion]]：浅灰色的是 Zn²⁺ 离子，紫色的是 I⁻ 离子。

电压为 **3 V** 时很快就有了变化：负极的石墨棒上长出灰色的锌晶体，正极石墨棒周围的溶液变成棕色——那里生成了碘。此时显示的电流是 77 mA。

然后你测绘了一条**特性曲线**，也就是记录不同电压 U 下的电流 I。实验室里的模型给出的数值例如：

<table><tr><th>U</th><th>I</th><th>现象</th></tr><tr><td>0.8 V</td><td>0.3 mA</td><td>几乎没有电流</td></tr><tr><td>1.2 V</td><td>0.5 mA</td><td>几乎没有电流</td></tr><tr><td>1.4 V</td><td>5.0 mA</td><td>有电流通过</td></tr><tr><td>2.0 V</td><td>32 mA</td><td>电流很明显</td></tr><tr><td>3.0 V</td><td>77 mA</td><td>电流很大</td></tr></table>

图上的测量点起初几乎贴着横轴。到大约 **1.3 V** 处曲线出现转折，然后急剧上升。

最后，你在电解之后用电压表代替了电源。电压表显示 **1.3 V**：带有锌和碘的两个电极现在自己就能提供电压。`,
    en: `The beaker held colourless zinc iodide solution ZnI₂ with two graphite rods connected to a power supply. In the 3D view you can see the [[ion|ions]]: the Zn²⁺ ions in light grey, the I⁻ ions in violet.

At **3 V** something happened quickly: grey zinc crystals grew on the rod at the negative pole, and the solution around the rod at the positive pole turned brown – iodine formed there. The readout showed 77 mA.

Then you recorded a **characteristic curve**, that is, the current I for many voltages U. The model in the lab gives, for example, these values:

<table><tr><th>U</th><th>I</th><th>Observation</th></tr><tr><td>0.8 V</td><td>0.3 mA</td><td>hardly any current</td></tr><tr><td>1.2 V</td><td>0.5 mA</td><td>hardly any current</td></tr><tr><td>1.4 V</td><td>5.0 mA</td><td>current flows</td></tr><tr><td>2.0 V</td><td>32 mA</td><td>a strong current flows</td></tr><tr><td>3.0 V</td><td>77 mA</td><td>a very strong current flows</td></tr></table>

At first the points in the diagram lie almost on the horizontal axis. At about **1.3 V** the curve bends and rises steeply.

Finally, after the electrolysis you replaced the power supply by a voltmeter. It showed **1.3 V**: the two electrodes with zinc and iodine now delivered a voltage themselves.`
  },
  why: {
    de: `**Die Ionen sind schon da.** Beim Auflösen zerfällt Zinkiodid in Zn²⁺- und I⁻-Ionen, auch ohne Strom. Sie bewegen sich ungeordnet durch das Wasser. Erst die angelegte Spannung gibt ihnen eine Richtung: Die positiven Zn²⁺-Ionen wandern zum Minuspol, die negativen I⁻-Ionen zum Pluspol.

**An den Elektroden wechseln Elektronen den Besitzer.** Das Netzgerät wirkt wie eine Pumpe für Elektronen: Am Pluspol zieht es sie ab, am Minuspol drückt es sie hinein.

<ul><li>Minuspol: Zn²⁺ + 2 e⁻ → Zn. Elektronen werden aufgenommen, das ist eine [[reduktion]]. Diese Elektrode heißt [[kathode]].</li><li>Pluspol: 2 I⁻ → I₂ + 2 e⁻. Elektronen werden abgegeben, das ist eine [[oxidation]]. Diese Elektrode heißt [[anode]].</li></ul>

Im Draht fließen also Elektronen, in der Lösung wandern Ionen. So ist der Stromkreis geschlossen.

**Warum braucht man eine Mindestspannung?** Zink und Iod würden von selbst wieder zu Zinkiodid reagieren. Sobald an den Stäben Spuren davon entstanden sind, bilden sich dort die beiden Halbzellen einer [[galvanische_zelle|galvanischen Zelle]], die **gegen** das Netzgerät arbeitet. Das Netzgerät muss stärker sein als diese Gegenspannung. Die nötige Mindestspannung heißt [[zersetzungsspannung]].

Stell dir eine Pumpe vor, die Wasser in einen hohen Behälter drücken soll. Bergab fließt das Wasser von selbst. Bergauf kommt es nur, wenn die Pumpe mehr Druck erzeugt als das Wasser darüber dagegenhält. Eine zu schwache Pumpe füllt den Behälter nicht, auch wenn sie lange läuft.

**Die Energie bleibt gespeichert.** Zink und Iod enthalten nun mehr chemische Energie als das Zinkiodid. Nimmt man das Netzgerät weg und verbindet die Elektroden über einen Verbraucher, läuft die Reaktion rückwärts und gibt Energie ab. So arbeitet auch ein [[akkumulator]]: Laden ist eine Elektrolyse, Entladen eine galvanische Zelle.`,
    zh: `**离子本来就存在。** 碘化锌溶解时就分成了 Zn²⁺ 离子和 I⁻ 离子，不通电也是如此。它们在水中无规则地运动。施加电压以后，它们才有了方向：带正电的 Zn²⁺ 离子移向负极，带负电的 I⁻ 离子移向正极。

**在电极上，电子换了主人。** 电源就像一台电子泵：在正极把电子抽走，在负极把电子压进去。

<ul><li>负极：Zn²⁺ + 2 e⁻ → Zn。得到电子，这是[[reduktion]]。这个电极叫做[[kathode]]。</li><li>正极：2 I⁻ → I₂ + 2 e⁻。失去电子，这是[[oxidation]]。这个电极叫做[[anode]]。</li></ul>

所以导线里流动的是电子，溶液里移动的是离子。这样电路就闭合了。

**为什么需要一个最低电压？** 锌和碘本来会自发地重新反应生成碘化锌。只要两根石墨棒处生成了一点点这两种物质，两个电极就组成一个[[galvanische_zelle]]，其作用方向与电源**相反**。电源必须比这个反向电压更强。所需的最低电压叫做[[zersetzungsspannung]]。

想象一台要把水打进高处水箱的水泵。水往低处会自己流。要让水往高处走，水泵产生的压力必须大于上面的水顶回来的压力。太弱的水泵即使开很久，也灌不满水箱。

**能量被储存起来了。** 锌和碘含有的化学能比碘化锌多。拿走电源，把两个电极通过用电器连起来，反应就会逆向进行并释放能量。[[akkumulator]]也是这样工作的：充电是电解，放电是原电池。`,
    en: `**The ions are already there.** When zinc iodide dissolves, it splits into Zn²⁺ and I⁻ ions, even without a current. They move about at random in the water. Only the applied voltage gives them a direction: the positive Zn²⁺ ions move to the negative pole, the negative I⁻ ions to the positive pole.

**At the electrodes, electrons change owners.** The power supply works like a pump for electrons: it pulls them away at the positive pole and pushes them in at the negative pole.

<ul><li>Negative pole: Zn²⁺ + 2 e⁻ → Zn. Electrons are taken up, this is a [[reduktion]]. This electrode is called the [[kathode]].</li><li>Positive pole: 2 I⁻ → I₂ + 2 e⁻. Electrons are given up, this is an [[oxidation]]. This electrode is called the [[anode]].</li></ul>

So electrons flow in the wire, and ions move in the solution. That closes the circuit.

**Why is a minimum voltage needed?** Zinc and iodine would react back to zinc iodide by themselves. As soon as traces of them have formed at the rods, the rods form a [[galvanische_zelle]] that works **against** the power supply. The power supply has to be stronger than this counter-voltage. The minimum voltage needed is called the [[zersetzungsspannung]].

Picture a pump that has to push water into a high tank. Downhill, water flows by itself. It only goes uphill if the pump produces more pressure than the water above pushes back with. A pump that is too weak does not fill the tank, however long it runs.

**The energy stays stored.** Zinc and iodine now hold more chemical energy than the zinc iodide did. If you take the power supply away and connect the electrodes through a device, the reaction runs backwards and releases energy. A [[akkumulator]] works like this too: charging is an electrolysis, discharging a galvanic cell.`
  },
  formula: {
    intro: {
      de: 'Die Zersetzungsspannung lässt sich abschätzen: Sie ist so groß wie die Spannung der galvanischen Zelle aus den Produkten. Dafür nimmst du die [[standardpotential|Standardpotentiale]] E⁰ der beiden [[halbzelle|Halbzellen]] und bildest die Differenz. Das gilt unter Standardbedingungen und ohne [[ueberspannung]].',
      zh: '分解电压可以估算出来：它等于由产物组成的原电池的电压。取两个[[halbzelle]]的[[standardpotential]] E⁰，求它们的差。这适用于标准状态，并且不考虑[[ueberspannung]]。',
      en: 'The decomposition voltage can be estimated: it is as large as the voltage of the galvanic cell made of the products. Take the [[standardpotential|standard electrode potentials]] E⁰ of the two [[halbzelle|half-cells]] and form the difference. This holds under standard conditions and without [[ueberspannung]].'
    },
    eq: 'U_Z = E⁰(I₂/I⁻) − E⁰(Zn²⁺/Zn)',
    read: {
      de: 'Zersetzungsspannung gleich Standardpotential von Iod minus Standardpotential von Zink.',
      zh: '分解电压等于碘的标准电极电势减去锌的标准电极电势。',
      en: 'decomposition voltage equals the standard potential of iodine minus the standard potential of zinc.'
    },
    symbols: [
      ['U_Z', { de: 'Zersetzungsspannung in Volt (V)', zh: '分解电压，单位伏特（V）', en: 'decomposition voltage in volts (V)' }],
      ['E⁰(I₂/I⁻)', { de: 'Standardpotential der Iod-Halbzelle (Anode): +0,54 V', zh: '碘半电池（阳极）的标准电极电势：+0.54 V', en: 'standard potential of the iodine half-cell (anode): +0.54 V' }],
      ['E⁰(Zn²⁺/Zn)', { de: 'Standardpotential der Zink-Halbzelle (Kathode): −0,76 V', zh: '锌半电池（阴极）的标准电极电势：−0.76 V', en: 'standard potential of the zinc half-cell (cathode): −0.76 V' }]
    ],
    example: {
      de: `U_Z = 0,54 V − (−0,76 V) = 0,54 V + 0,76 V = **1,30 V**

Das passt zum Modellversuch im Labor: Unterhalb von etwa 1,3 V floss fast kein Strom, und das Messgerät zeigte nach der Elektrolyse 1,3 V. Achte auf das doppelte Minus: Wer 0,54 V − 0,76 V rechnet, erhält eine negative Zahl und hat ein Vorzeichen verloren.`,
      zh: `U_Z = 0.54 V − (−0.76 V) = 0.54 V + 0.76 V = **1.30 V**

这与实验室里的模型实验一致：低于大约 1.3 V 时几乎没有电流，电解之后电压表也显示 1.3 V。注意两个负号：如果算成 0.54 V − 0.76 V，会得到一个负数，那是丢掉了一个符号。`,
      en: `U_Z = 0.54 V − (−0.76 V) = 0.54 V + 0.76 V = **1.30 V**

This fits the model experiment in the lab: below about 1.3 V hardly any current flowed, and after the electrolysis the voltmeter showed 1.3 V. Watch the double minus: if you calculate 0.54 V − 0.76 V, you get a negative number and have lost a sign.`
    },
    deeper: {
      de: 'In der Lösung ist auch Wasser. Warum entstehen nicht Wasserstoff und Sauerstoff? Am Pluspol lassen sich I⁻-Ionen leichter oxidieren als Wasser, deshalb entsteht Iod. Am Minuspol wäre Wasserstoff nach den Potentialen eigentlich sogar leichter zu bilden als Zink. An Graphit braucht die Wasserstoffbildung aber eine große [[ueberspannung]], darum scheidet sich vor allem Zink ab. Die Potentiale allein sagen also nicht immer, was wirklich passiert.',
      zh: '溶液里还有水。为什么生成的不是氢气和氧气呢？在正极，I⁻ 离子比水更容易被氧化，所以生成碘。在负极，单看电极电势，生成氢气其实比析出锌还要容易。但是在石墨上产生氢气需要很大的[[ueberspannung]]，所以析出的主要是锌。可见单凭电极电势并不总能说明实际发生什么。',
      en: 'The solution also contains water. Why are no hydrogen and oxygen formed? At the positive pole I⁻ ions are oxidised more easily than water, so iodine forms. At the negative pole, judging by the potentials alone, hydrogen would actually be easier to form than zinc. But on graphite, forming hydrogen needs a large [[ueberspannung]], so mainly zinc is deposited. So the potentials alone do not always tell what really happens.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Anode ist immer der Minuspol.“', zh: '“阳极永远是负极。”', en: '"The anode is always the negative pole."' },
      fix: {
        de: 'Die Namen richten sich nach der Reaktion: An der Anode wird oxidiert, an der Kathode reduziert. In der galvanischen Zelle ist die Anode der Minuspol, bei der Elektrolyse ist sie der Pluspol.',
        zh: '电极的名称是按反应来定的：阳极上发生氧化，阴极上发生还原。在原电池中阳极是负极，在电解中阳极是正极。',
        en: 'The names follow the reaction: oxidation happens at the anode, reduction at the cathode. In a galvanic cell the anode is the negative pole, in electrolysis it is the positive pole.'
      }
    },
    {
      claim: { de: '„Die Elektronen schwimmen durch die Lösung von einem Stab zum anderen.“', zh: '“电子在溶液中从一根石墨棒游到另一根。”', en: '"The electrons swim through the solution from one rod to the other."' },
      fix: {
        de: 'Elektronen fließen nur in den Drähten und Elektroden. In der Lösung tragen die Ionen die Ladung: Zn²⁺ wandert in die eine Richtung, I⁻ in die andere.',
        zh: '电子只在导线和电极中流动。在溶液中传递电荷的是离子：Zn²⁺ 朝一个方向移动，I⁻ 朝另一个方向移动。',
        en: 'Electrons flow only in the wires and electrodes. In the solution the ions carry the charge: Zn²⁺ moves one way, I⁻ the other.'
      }
    },
    {
      claim: { de: '„Auch 0,8 V zerlegen das Zinkiodid, man muss nur lange genug warten.“', zh: '“0.8 V 也能分解碘化锌，只要等得够久。”', en: '"0.8 V also splits the zinc iodide, you just have to wait long enough."' },
      fix: {
        de: 'Unterhalb der Zersetzungsspannung ist die Gegenspannung der Produkte stärker, sobald sich erste Spuren gebildet haben. Dann fließt nur noch ein winziger Reststrom, und es ist nichts zu sehen. Die Spannung entscheidet, **ob** die Zersetzung merklich läuft; längeres Warten ersetzt sie nicht.',
        zh: '低于分解电压时，只要生成了最初的一点点产物，它们的反向电压就能顶住电源。此后只有极微小的剩余电流，看不到任何变化。分解**能不能**明显进行由电压决定，等得再久也代替不了。',
        en: 'Below the decomposition voltage, the counter-voltage of the products holds out as soon as the first traces have formed. Then only a tiny residual current flows, and nothing can be seen. The voltage decides **whether** the decomposition runs noticeably; waiting longer cannot replace it.'
      }
    },
    {
      claim: { de: '„Erst der Strom erzeugt die Ionen in der Lösung.“', zh: '“是电流在溶液中产生了离子。”', en: '"The current is what creates the ions in the solution."' },
      fix: {
        de: 'Die Ionen entstehen schon beim Auflösen des Salzes. Weil sie da sind, kann die Lösung überhaupt Strom leiten. Die Spannung bringt sie nur dazu, gerichtet zu den Elektroden zu wandern.',
        zh: '盐溶解时离子就已经产生了。正因为有离子，溶液才能导电。电压只是让它们定向地移向电极。',
        en: 'The ions already form when the salt dissolves. Because they are there, the solution can conduct at all. The voltage only makes them move in a direction, towards the electrodes.'
      }
    }
  ],
  life: {
    de: `**Akkus laden:** Wenn dein Handy am Ladegerät hängt, zwingt das Gerät die Reaktion im Akku rückwärts. Die Energie wird chemisch gespeichert.

**Metalle gewinnen:** Aluminium wird in großen Mengen durch Elektrolyse einer Schmelze hergestellt. Das braucht sehr viel elektrische Energie, deshalb lohnt sich das Recycling von Aluminium. Auch sehr reines Kupfer für Kabel wird elektrolytisch gewonnen.

**Wasserstoff herstellen:** Wasser lässt sich mit Strom in Wasserstoff und Sauerstoff zerlegen. Stammt der Strom aus Wind oder Sonne, spricht man von grünem Wasserstoff.

In der nächsten Lektion **„Verkupfern: Galvanisieren“** nutzt du die Elektrolyse, um einen Gegenstand mit einer dünnen Kupferschicht zu überziehen.`,
    zh: `**给蓄电池充电：** 手机接上充电器时，充电器迫使电池里的反应逆向进行。能量以化学能的形式储存起来。

**冶炼金属：** 铝是通过电解熔融物大量生产的。这需要非常多的电能，所以回收铝很划算。电缆用的高纯铜也是用电解法得到的。

**制取氢气：** 可以用电把水分解成氢气和氧气。如果电来自风能或太阳能，这样的氢气就叫“绿氢”。

下一课**“镀铜：电镀”**中，你将利用电解给一个物体镀上一层薄薄的铜。`,
    en: `**Charging batteries:** when your phone is on the charger, the charger forces the reaction in the battery backwards. The energy is stored as chemical energy.

**Obtaining metals:** aluminium is produced in large amounts by electrolysis of a melt. This takes a great deal of electrical energy, which is why recycling aluminium pays off. Very pure copper for cables is also obtained by electrolysis.

**Making hydrogen:** water can be split into hydrogen and oxygen with electricity. If the electricity comes from wind or sun, it is called green hydrogen.

In the next lesson, **"Copper plating: electroplating"**, you use electrolysis to coat an object with a thin layer of copper.`
  },
  quiz: [
    {
      q: { de: 'Frische Zinkiodid-Lösung und saubere Graphitstäbe wie im Labor: Bei welcher dieser Spannungen scheidet sich deutlich Zink ab?', zh: '新鲜的碘化锌溶液和干净的石墨棒（与实验室中相同）：在下列哪个电压下会明显析出锌？', en: 'Fresh zinc iodide solution and clean graphite rods as in the lab: at which of these voltages is zinc clearly deposited?' },
      options: [
        { de: '2,0 V', zh: '2.0 V', en: '2.0 V' },
        { de: '0,5 V', zh: '0.5 V', en: '0.5 V' },
        { de: '0,9 V', zh: '0.9 V', en: '0.9 V' },
        { de: '1,1 V', zh: '1.1 V', en: '1.1 V' }
      ],
      answer: 0,
      explain: { de: 'Nur 2,0 V liegt über der Zersetzungsspannung von etwa 1,3 V. Die anderen Spannungen können die Gegenspannung der Produkte nicht überwinden.', zh: '只有 2.0 V 高于约 1.3 V 的分解电压。其他电压都无法克服产物的反向电压。', en: 'Only 2.0 V is above the decomposition voltage of about 1.3 V. The other voltages cannot overcome the counter-voltage of the products.' }
    },
    {
      q: { de: 'Welche Reaktion läuft bei der Elektrolyse von Zinkiodid-Lösung an der Anode ab?', zh: '电解碘化锌溶液时，阳极上发生哪个反应？', en: 'Which reaction takes place at the anode in the electrolysis of zinc iodide solution?' },
      options: [
        { de: '2 I⁻ → I₂ + 2 e⁻', zh: '2 I⁻ → I₂ + 2 e⁻', en: '2 I⁻ → I₂ + 2 e⁻' },
        { de: 'Zn²⁺ + 2 e⁻ → Zn', zh: 'Zn²⁺ + 2 e⁻ → Zn', en: 'Zn²⁺ + 2 e⁻ → Zn' },
        { de: 'I₂ + 2 e⁻ → 2 I⁻', zh: 'I₂ + 2 e⁻ → 2 I⁻', en: 'I₂ + 2 e⁻ → 2 I⁻' },
        { de: 'Zn → Zn²⁺ + 2 e⁻', zh: 'Zn → Zn²⁺ + 2 e⁻', en: 'Zn → Zn²⁺ + 2 e⁻' }
      ],
      answer: 0,
      explain: { de: 'An der Anode wird oxidiert, also werden Elektronen abgegeben. Am Pluspol sind das die I⁻-Ionen, es entsteht Iod.', zh: '阳极上发生氧化，即失去电子。在正极失去电子的是 I⁻ 离子，生成碘。', en: 'Oxidation happens at the anode, so electrons are given up. At the positive pole it is the I⁻ ions that do so, and iodine forms.' }
    },
    {
      q: { de: 'Frische Lösung, saubere Graphitstäbe, noch keine Elektrolyse: Was zeigt das Messgerät zwischen den Stäben im Labor?', zh: '新鲜溶液、干净的石墨棒、还没有电解过：在实验室里，接在两棒之间的电压表显示多少？', en: 'Fresh solution, clean graphite rods, no electrolysis yet: what does the voltmeter between the rods show in the lab?' },
      options: [
        { de: '0,0 V', zh: '0.0 V', en: '0.0 V' },
        { de: '1,3 V', zh: '1.3 V', en: '1.3 V' },
        { de: '3,0 V', zh: '3.0 V', en: '3.0 V' }
      ],
      answer: 0,
      explain: { de: 'Beide Stäbe sind gleich und tauchen in dieselbe Lösung. Erst wenn Zink und Iod entstanden sind, gibt es zwei verschiedene Halbzellen und damit eine Spannung.', zh: '两根棒完全相同，插在同一种溶液里。只有生成了锌和碘，才有两个不同的半电池，从而产生电压。', en: 'Both rods are the same and dip into the same solution. Only once zinc and iodine have formed are there two different half-cells and hence a voltage.' }
    }
  ],
  ledger: [
    { v: 77, calc: () => 0.4 * 1.3 + 45 * (3 - 1.3), approx: true, note: 'I at 3 V in mA (sim shows 0 decimals)' },
    { v: 0.3, calc: () => 0.4 * 0.8, approx: true, note: 'I at 0.8 V in mA' },
    { v: 0.5, calc: () => 0.4 * 1.2, approx: true, note: 'I at 1.2 V in mA' },
    { v: 5.0, calc: () => 0.4 * 1.3 + 45 * (1.4 - 1.3), approx: true, note: 'I at 1.4 V in mA' },
    { v: 32, calc: () => 0.4 * 1.3 + 45 * (2 - 1.3), approx: true, note: 'I at 2 V in mA' },
    { v: 1.3, calc: () => 0.54 - (-0.76), note: 'UZ and voltmeter reading' },
    { v: 1.30, calc: () => 0.54 + 0.76, note: 'UZ from standard potentials' }
  ]
});
