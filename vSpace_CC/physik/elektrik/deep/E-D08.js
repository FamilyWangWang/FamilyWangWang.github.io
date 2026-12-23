/* E-D08 · Wissen: Halbleiter und Diode / 半导体与二极管 / Semiconductors and the diode */
Lab.deep({
  id: 'E-D08',
  lead: {
    de: 'In einem [[halbleiter]] wie Silicium gibt es bei 20 °C nur sehr wenige freie Ladungsträger. Durch gezieltes Einbauen von Fremdatomen ([[dotierung]]) entstehen n-Gebiete mit beweglichen Elektronen und p-Gebiete mit beweglichen [[loch|Löchern]]. Grenzen beide aneinander, bildet sich eine [[diode]]: Sie leitet in Durchlassrichtung gut und sperrt in der anderen Richtung.',
    zh: '在[[halbleiter]]（如硅）中，20 °C 时自由载流子非常少。有目的地掺入其他原子（[[dotierung]]），就得到有可移动电子的 n 区和有可移动[[loch]]的 p 区。两者紧挨在一起就形成[[diode]]：正向导通良好，反向则截止。',
    en: 'In a [[halbleiter]] such as silicon there are very few free charge carriers at 20 °C. Building in foreign atoms on purpose ([[dotierung]]) creates n regions with mobile electrons and p regions with mobile [[loch|holes]]. Put both side by side and you get a [[diode]]: it conducts well in the forward direction and blocks in the other.'
  },
  seen: {
    de: `Zuerst war der Siliciumkristall ganz kalt (−200 °C): Jedes Atom teilte seine 4 Valenzelektronen mit 4 Nachbarn, alle Elektronen saßen in Bindungen, und es gab keine freien Ladungsträger. Beim Erwärmen auf 150 °C brachen immer mehr Bindungen auf, **jedes Mal** entstand ein freies Elektron **und** ein Loch. Die Zahl der Paare wuchs, die Leitfähigkeit auch. (Das Bild übertreibt: Bei 20 °C ist nur etwa 1 von 10¹² Bindungen gebrochen.)

Dann kam die Dotierung. Ein Phosphor-Atom (5 Valenzelektronen) liefert ein freies Elektron: n-Silicium. Ein Bor-Atom (3 Valenzelektronen) lässt eine Bindung unbesetzt: ein Loch, p-Silicium. Mit angelegter Spannung (+ rechts) wanderten die Löcher nach links zum Minuspol.

Zuletzt der pn-Übergang. Ohne Spannung bildete sich in der Mitte die Sperrschicht (100 % in der Anzeige). Danach hast du die Spannung U verändert und diese Werte abgelesen:

<table><tr><th>U</th><th>Strom I</th><th>Sperrschicht</th></tr><tr><td>−2 V (Sperrrichtung)</td><td>−2,5 nA</td><td>191 % (breit)</td></tr><tr><td>0,5 V</td><td>0,066 mA</td><td>58 %</td></tr><tr><td>0,6 V</td><td>0,51 mA</td><td>45 %</td></tr><tr><td>0,7 V</td><td>3,9 mA</td><td>26 %</td></tr><tr><td>0,8 V</td><td>30 mA</td><td>2 %</td></tr></table>

In Sperrrichtung fließen nur Nanoampere, in Durchlassrichtung schon bei 0,7 V Milliampere. Zwischen 0,6 V und 0,7 V wächst der Strom auf etwa das 7,7-Fache. Die Lampe leuchtet erst auf, wenn der Strom deutlich wächst.`,
    zh: `一开始硅晶体非常冷（−200 °C）：每个原子与 4 个相邻原子共用它的 4 个价电子，所有电子都在键中，没有自由载流子。加热到 150 °C 时，越来越多的键断开，**每断开一个**就产生一个自由电子**和**一个空穴。电子–空穴对增多，导电性也随之增强。（图中画得很夸张：20 °C 时大约只有 10¹² 个键中的 1 个是断开的。）

接着是掺杂。磷原子（5 个价电子）提供一个自由电子：n 型硅。硼原子（3 个价电子）使一个键缺一个电子：产生空穴，p 型硅。加上电压（右边为 +）后，空穴向左移向负极。

最后是 pn 结。没有电压时，中间形成耗尽层（显示为 100 %）。然后你改变电压 U，读到下面的数值：

<table><tr><th>U</th><th>电流 I</th><th>耗尽层</th></tr><tr><td>−2 V（反向）</td><td>−2.5 nA</td><td>191 %（变宽）</td></tr><tr><td>0.5 V</td><td>0.066 mA</td><td>58 %</td></tr><tr><td>0.6 V</td><td>0.51 mA</td><td>45 %</td></tr><tr><td>0.7 V</td><td>3.9 mA</td><td>26 %</td></tr><tr><td>0.8 V</td><td>30 mA</td><td>2 %</td></tr></table>

反向时只有几纳安，正向到 0.7 V 就已是几毫安。从 0.6 V 到 0.7 V，电流增大到大约 7.7 倍。电流明显增大时，灯泡才会亮起来。`,
    en: `At first the silicon crystal was very cold (−200 °C): each atom shared its 4 valence electrons with 4 neighbours, all electrons sat in bonds, and there were no free charge carriers. When heated to 150 °C more and more bonds broke, **each time** creating a free electron **and** a hole. The number of pairs grew, and so did the conductivity. (The picture exaggerates: at 20 °C only about 1 bond in 10¹² is broken.)

Then came doping. A phosphorus atom (5 valence electrons) supplies a free electron: n-silicon. A boron atom (3 valence electrons) leaves one bond short of an electron: a hole, p-silicon. With a voltage applied (+ on the right) the holes moved left, to the minus pole.

Finally the pn junction. Without voltage the depletion zone formed in the middle (100 % in the display). Then you changed the voltage U and read these values:

<table><tr><th>U</th><th>Current I</th><th>Depletion zone</th></tr><tr><td>−2 V (reverse)</td><td>−2.5 nA</td><td>191 % (wide)</td></tr><tr><td>0.5 V</td><td>0.066 mA</td><td>58 %</td></tr><tr><td>0.6 V</td><td>0.51 mA</td><td>45 %</td></tr><tr><td>0.7 V</td><td>3.9 mA</td><td>26 %</td></tr><tr><td>0.8 V</td><td>30 mA</td><td>2 %</td></tr></table>

In the reverse direction only nanoamperes flow, in the forward direction already milliamperes at 0.7 V. Between 0.6 V and 0.7 V the current grows to about 7.7 times. The lamp only lights up once the current has grown considerably.`
  },
  why: {
    de: `**Warum leitet reines Silicium schlecht?** In einem Metall sind schon bei Raumtemperatur sehr viele Elektronen frei. Im Siliciumkristall hält jede Bindung ihre zwei Elektronen fest. Nur wenn die Wärmebewegung gelegentlich genug Energie liefert, reißt eine Bindung auf. Je heißer, desto öfter geschieht das – darum sinkt der Widerstand eines Halbleiters mit der Temperatur, während er bei einem Metall steigt.

**Warum Löcher?** Fehlt in einer Bindung ein Elektron, springen Nachbarelektronen hinein und lassen dabei die Lücke weiterwandern. Die Atome bleiben an ihrem Platz. Das Loch verhält sich wie eine bewegliche **positive** Ladung und läuft in Feldrichtung, also entgegen den Elektronen. Wie bei einer Sitzreihe mit einem leeren Platz: Rücken alle nach rechts, wandert der leere Platz nach links.

**Warum bleibt ein dotierter Kristall neutral?** Jedes Phosphor-Atom hat im Kern ein Proton mehr als Silicium und deshalb auch ein Elektron mehr. Dieses Elektron ist beweglich, der Kristall als Ganzes bleibt ungeladen. Auch p-Silicium ist insgesamt neutral.

**Der pn-Übergang.** Am Rand diffundieren Elektronen vom n-Gebiet ins p-Gebiet und füllen dort Löcher. Es bleiben ortsfeste Ionen zurück: positive Phosphor-Ionen auf der n-Seite, negative Bor-Ionen auf der p-Seite. Diese Raumladung baut ein elektrisches Feld auf, das weitere Elektronen zurückhält. Sobald die Wanderung durch Diffusion und das Feld im Gleichgewicht sind, wächst die Zone nicht weiter. Dazwischen liegt die Sperrschicht ohne freie Ladungsträger.

**Sperrrichtung** (Plus am n-Gebiet): Die Spannung zieht Elektronen und Löcher vom Übergang weg. Die Sperrschicht wird breiter, der Strom ist winzig.

**Durchlassrichtung** (Plus am p-Gebiet): Die äußere Spannung wirkt dem Feld der Sperrschicht entgegen und senkt die Barriere. Sie wird schmaler, und immer mehr Ladungsträger schaffen den Übergang. Weil die Zahl der Ladungsträger, die eine Barriere überwinden, exponentiell mit der Absenkung wächst, steigt der Strom exponentiell. Eine „Schwelle“ bei 0,7 V gibt es also nicht: Der Strom wird ab etwa 0,6 V nur so groß, dass man ihn merkt.`,
    zh: `**为什么纯硅导电差？** 金属中，在室温下就有非常多的电子是自由的。而在硅晶体中，每个键牢牢抓住它的两个电子。只有当热运动偶尔提供足够的能量时，才会有一个键断开。温度越高，这种情况越常发生——所以半导体的电阻随温度下降，而金属的电阻随温度上升。

**为什么有空穴？** 键中缺少一个电子时，相邻的电子会跳进去，空位就跟着移动。原子始终留在原处。空穴的行为就像一个可移动的**正**电荷，沿电场方向运动，即与电子反方向。就像一排座位里有一个空位：大家都向右挪一个，空位就向左移。

**为什么掺杂后的晶体仍是电中性？** 每个磷原子的原子核比硅多一个质子，所以电子也多一个。这个电子可以移动，整块晶体仍不带电。p 型硅整体同样是电中性的。

**pn 结。** 在交界处，电子从 n 区扩散到 p 区，并填满那里的空穴。留下固定不动的离子：n 侧是带正电的磷离子，p 侧是带负电的硼离子。这些空间电荷建立起一个电场，阻止更多电子扩散过去。当扩散与电场作用达到平衡时，这个区域就不再变宽。中间就是没有自由载流子的耗尽层。

**反向**（正极接 n 区）：电压把电子和空穴从结处拉开。耗尽层变宽，电流极小。

**正向**（正极接 p 区）：外加电压与耗尽层的电场相反，降低了势垒。耗尽层变窄，越来越多的载流子越过结。能越过势垒的载流子数目随势垒降低量按指数增长，所以电流按指数增大。因此并不存在 0.7 V 的“门槛”：电流只是从约 0.6 V 起大到能被察觉。`,
    en: `**Why does pure silicon conduct poorly?** In a metal very many electrons are free even at room temperature. In the silicon crystal each bond holds on to its two electrons. Only when thermal motion happens to supply enough energy does a bond break. The hotter, the more often this happens – so the resistance of a semiconductor falls with temperature, while that of a metal rises.

**Why holes?** If a bond lacks an electron, neighbouring electrons jump in and the gap moves on. The atoms stay where they are. The hole behaves like a mobile **positive** charge and moves in the direction of the field, opposite to the electrons. Like a row of seats with one empty seat: if everybody shifts one place to the right, the empty seat moves to the left.

**Why does a doped crystal stay neutral?** Each phosphorus atom has one more proton in its nucleus than silicon, and therefore one more electron. That electron is mobile; the crystal as a whole stays uncharged. p-silicon is neutral overall too.

**The pn junction.** At the boundary electrons diffuse from the n region into the p region and fill holes there. Fixed ions remain: positive phosphorus ions on the n side, negative boron ions on the p side. This space charge builds up an electric field that holds back further electrons. Once diffusion and the field balance each other, the zone stops growing. Between them lies the depletion zone without free charge carriers.

**Reverse direction** (plus at the n region): the voltage pulls electrons and holes away from the junction. The depletion zone widens and the current is tiny.

**Forward direction** (plus at the p region): the external voltage opposes the field of the depletion zone and lowers the barrier. The zone narrows and more and more carriers cross the junction. Since the number of carriers that can climb a barrier grows exponentially with how much it is lowered, the current rises exponentially. So there is no sharp "threshold" at 0.7 V: from about 0.6 V on the current simply becomes large enough to notice.`
  },
  formula: {
    intro: {
      de: 'Die Kennlinie einer Diode beschreibt die Shockley-Gleichung. Die Simulation verwendet sie so:',
      zh: '二极管的伏安特性由肖克利方程描述。模拟中这样使用它：',
      en: 'The characteristic of a diode is described by the Shockley equation. The simulation uses it like this:'
    },
    eq: 'I = I_S · (e^(U / (n · U_T)) − 1)',
    read: {
      de: 'I gleich Sperrstrom mal (e hoch U durch n mal U_T, minus 1).',
      zh: 'I 等于反向饱和电流乘以（e 的 U 除以 n 乘 U_T 次方，减 1）。',
      en: 'I equals the saturation current times (e to the power U over n times U_T, minus 1).'
    },
    symbols: [
      ['I', { de: 'Strom durch die Diode in Ampere (A); positiv in Durchlassrichtung', zh: '通过二极管的电流，单位安培（A）；正向为正', en: 'current through the diode in amperes (A); positive in the forward direction' }],
      ['I_S', { de: 'Sperrsättigungsstrom: im Modell 2,5 nA', zh: '反向饱和电流：模型中为 2.5 nA', en: 'saturation current: 2.5 nA in the model' }],
      ['U', { de: 'Spannung an der Diode in Volt (V), positiv bei Plus am p-Gebiet', zh: '二极管两端的电压，单位伏特（V），正极接 p 区时为正', en: 'voltage across the diode in volts (V), positive with plus at the p region' }],
      ['n', { de: 'Idealitätsfaktor: im Modell 1,9', zh: '理想因子：模型中为 1.9', en: 'ideality factor: 1.9 in the model' }],
      ['U_T', { de: 'Temperaturspannung k·T/e: im Modell 25,85 mV', zh: '热电压 k·T/e：模型中为 25.85 mV', en: 'thermal voltage k·T/e: 25.85 mV in the model' }]
    ],
    example: {
      de: `Es ist n · U_T = 1,9 · 25,85 mV ≈ 49,1 mV.

**U = −2 V:** Der Exponent ist stark negativ, e^(…) ist praktisch 0. Also I ≈ −I_S = **−2,5 nA**. In Sperrrichtung sättigt der Strom bei I_S, egal wie groß die Spannung wird (bis zum Durchbruch).

**U = 0,6 V:** Exponent = 0,6 V / 0,0491 V ≈ 12,2. Dann ist e^12,2 ≈ 2,0 · 10⁵, also I ≈ 2,5 nA · 2,0 · 10⁵ ≈ 0,5 mA – die Anzeige zeigt 0,51 mA.

**Von 0,6 V auf 0,7 V:** Der Exponent wächst um 0,1 V / 0,0491 V ≈ 2,04, der Strom um den Faktor e^2,04 ≈ **7,7**. Das passt zu 0,51 mA → 3,9 mA.`,
      zh: `n · U_T = 1.9 · 25.85 mV ≈ 49.1 mV。

**U = −2 V：** 指数是很大的负数，e^(…) 几乎为 0。所以 I ≈ −I_S = **−2.5 nA**。反向时，不论电压多大（只要未击穿），电流都在 I_S 处饱和。

**U = 0.6 V：** 指数 = 0.6 V / 0.0491 V ≈ 12.2。于是 e^12.2 ≈ 2.0 · 10⁵，I ≈ 2.5 nA · 2.0 · 10⁵ ≈ 0.5 mA——显示屏上是 0.51 mA。

**从 0.6 V 到 0.7 V：** 指数增大 0.1 V / 0.0491 V ≈ 2.04，电流增大到 e^2.04 ≈ **7.7** 倍。这与 0.51 mA → 3.9 mA 相符。`,
      en: `We have n · U_T = 1.9 · 25.85 mV ≈ 49.1 mV.

**U = −2 V:** the exponent is strongly negative, e^(…) is practically 0. So I ≈ −I_S = **−2.5 nA**. In the reverse direction the current saturates at I_S, however large the voltage gets (up to breakdown).

**U = 0.6 V:** exponent = 0.6 V / 0.0491 V ≈ 12.2. Then e^12.2 ≈ 2.0 · 10⁵, so I ≈ 2.5 nA · 2.0 · 10⁵ ≈ 0.5 mA – the display shows 0.51 mA.

**From 0.6 V to 0.7 V:** the exponent grows by 0.1 V / 0.0491 V ≈ 2.04, the current by the factor e^2.04 ≈ **7.7**. That fits 0.51 mA → 3.9 mA.`
    },
    deeper: {
      de: 'Pro 0,1 V mehr wächst der Strom ungefähr auf das 8-Fache, ein Faktor 10 entspricht n · U_T · ln 10 ≈ 113 mV. Die Simulation ist ein Modell: Sie ignoriert den Durchbruch bei hoher Sperrspannung und den Bahnwiderstand, der bei großen Strömen die Kennlinie abflacht. Ihr Sperrstrom I_S ist größer als bei vielen echten Dioden.',
      zh: '每增加 0.1 V，电流大约增大到 8 倍；电流增大到 10 倍对应 n · U_T · ln 10 ≈ 113 mV。模拟只是一个模型：它忽略了高反向电压下的击穿，也忽略了在大电流时使特性曲线变平缓的体电阻。它的反向电流 I_S 比许多真实二极管的大。',
      en: 'Each extra 0.1 V multiplies the current by roughly 8; a factor of 10 corresponds to n · U_T · ln 10 ≈ 113 mV. The simulation is a model: it ignores breakdown at high reverse voltage and the bulk resistance that flattens the characteristic at large currents. Its saturation current I_S is larger than that of many real diodes.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Loch ist ein positives Teilchen, das durch den Kristall fliegt.“', zh: '“空穴是一个在晶体中飞行的带正电粒子。”', en: '"A hole is a positive particle flying through the crystal."' },
      fix: {
        de: 'Ein Loch ist eine **fehlende** Elektronenstelle in einer Bindung. Die Atome bleiben fest. Nur die Lücke wandert, weil Elektronen nacheinander hineinspringen. Sie verhält sich dabei wie eine positive Ladung.',
        zh: '空穴是键中**缺少**电子的位置。原子始终固定不动。只是因为电子一个接一个地跳进去，空位才在移动。它的行为就像一个正电荷。',
        en: 'A hole is a **missing** electron in a bond. The atoms stay fixed. Only the gap moves, because electrons jump in one after another. It behaves like a positive charge.'
      }
    },
    {
      claim: { de: '„n-Silicium ist negativ geladen, p-Silicium positiv.“', zh: '“n 型硅带负电，p 型硅带正电。”', en: '"n-silicon is negatively charged, p-silicon positively."' },
      fix: {
        de: 'Beide sind insgesamt **neutral**. Ein Phosphor-Atom bringt ein zusätzliches Proton und ein zusätzliches Elektron mit. Nur die **beweglichen** Ladungsträger sind verschieden: Elektronen (n) oder Löcher (p).',
        zh: '两者整体都是**电中性**的。一个磷原子既多带一个质子，也多带一个电子。不同的只是**可移动的**载流子：电子（n 型）或空穴（p 型）。',
        en: 'Both are **neutral** overall. A phosphorus atom brings one extra proton and one extra electron. Only the **mobile** carriers differ: electrons (n) or holes (p).'
      }
    },
    {
      claim: { de: '„Unter 0,7 V fließt gar kein Strom, bei 0,7 V geht es plötzlich los.“', zh: '“低于 0.7 V 时完全没有电流，到 0.7 V 突然导通。”', en: '"Below 0.7 V no current flows at all, at 0.7 V it suddenly starts."' },
      fix: {
        de: 'Der Strom steigt stetig und exponentiell. In der Simulation fließen bei 0,5 V schon 0,066 mA. Die 0,6 bis 0,7 V sind nur der Bereich, in dem der Strom für Lampen und Schaltungen groß genug wird.',
        zh: '电流是连续地、按指数规律增大的。模拟中 0.5 V 时就已有 0.066 mA。0.6 到 0.7 V 只是电流大到足以让灯泡和电路起作用的范围。',
        en: 'The current rises steadily and exponentially. In the simulation 0.066 mA already flows at 0.5 V. The 0.6 to 0.7 V is just the range where the current becomes large enough for lamps and circuits.'
      }
    },
    {
      claim: { de: '„In Sperrrichtung fließt exakt null Strom.“', zh: '“反向时电流恰好为零。”', en: '"In the reverse direction exactly zero current flows."' },
      fix: {
        de: 'Es fließt ein winziger Sperrstrom, in der Simulation −2,5 nA, weil immer ein paar Ladungsträger durch Wärme entstehen. Er ist aber mehr als eine Million Mal kleiner als der Durchlassstrom bei 0,7 V. Praktisch ist die Diode gesperrt.',
        zh: '会有一个极小的反向电流，模拟中是 −2.5 nA，因为热运动总会产生少量载流子。但它比 0.7 V 时的正向电流小一百多万倍。实际上二极管是截止的。',
        en: 'A tiny reverse current flows, −2.5 nA in the simulation, because heat always creates a few carriers. But it is more than a million times smaller than the forward current at 0.7 V. In practice the diode is blocked.'
      }
    }
  ],
  life: {
    de: `Die Diode als Ventil steckt in fast jedem Netzteil: Als **Gleichrichter** lässt sie von der Wechselspannung nur eine Stromrichtung durch. Auch die **Leuchtdiode (LED)** ist ein pn-Übergang, der im Durchlassbetrieb Licht abstrahlt; ihre Schwellenspannung liegt je nach Farbe deutlich höher als bei Silicium. Eine **Solarzelle** ist ebenfalls ein großer pn-Übergang: Licht erzeugt Elektron-Loch-Paare, die das Feld der Sperrschicht trennt. Und weil sich die Leitfähigkeit eines Halbleiters mit der Temperatur stark ändert, nutzt man **NTC-Widerstände** als Temperaturfühler.

Im nächsten Schritt, in der Lektion „Der Transistor als Schalter“, werden aus zwei pn-Übergängen mit einer dünnen Mittelschicht ein Bauteil, bei dem ein kleiner Strom einen großen steuert.`,
    zh: `二极管这个“单向阀”几乎出现在每个电源适配器里：作为**整流器**，它只让交流电压中的一个电流方向通过。**发光二极管（LED）**也是一个 pn 结，正向工作时会发光；它的阈值电压按颜色不同，明显比硅高。**太阳能电池**同样是一个大面积的 pn 结：光产生电子–空穴对，耗尽层的电场把它们分开。又因为半导体的导电性随温度变化很大，人们用 **NTC 电阻**作温度传感器。

在下一课“晶体管作开关”中，两个 pn 结加上一层很薄的中间层，就成了一个用小电流控制大电流的元件。`,
    en: `The diode as a valve sits in almost every power supply: as a **rectifier** it lets only one current direction of the alternating voltage through. The **light-emitting diode (LED)** is also a pn junction that radiates light when operated in the forward direction; its threshold voltage is, depending on colour, clearly higher than for silicon. A **solar cell** is likewise one large pn junction: light creates electron-hole pairs that the field of the depletion zone separates. And because the conductivity of a semiconductor changes strongly with temperature, **NTC resistors** are used as temperature sensors.

In the next lesson, The transistor as a switch, two pn junctions with a thin middle layer become a component in which a small current controls a large one.`
  },
  quiz: [
    {
      q: { de: 'Ein Kristall aus Silicium wird mit Arsen (5 Valenzelektronen) dotiert. Welche Aussage über ihn bei 20 °C stimmt?', zh: '硅晶体中掺入砷（5 个价电子）。关于它在 20 °C 时，下列哪项正确？', en: 'A silicon crystal is doped with arsenic (5 valence electrons). Which statement about it at 20 °C is correct?' },
      options: [
        { de: 'Er ist insgesamt elektrisch neutral und hat bewegliche Elektronen.', zh: '它整体是电中性的，有可移动的电子。', en: 'It is electrically neutral overall and has mobile electrons.' },
        { de: 'Er ist negativ geladen und hat bewegliche Elektronen.', zh: '它带负电，有可移动的电子。', en: 'It is negatively charged and has mobile electrons.' },
        { de: 'Er ist insgesamt elektrisch neutral und hat bewegliche Löcher.', zh: '它整体是电中性的，有可移动的空穴。', en: 'It is electrically neutral overall and has mobile holes.' },
        { de: 'Er ist positiv geladen und hat bewegliche Löcher.', zh: '它带正电，有可移动的空穴。', en: 'It is positively charged and has mobile holes.' }
      ],
      answer: 0,
      explain: { de: 'Arsen liefert wie Phosphor ein überzähliges, bewegliches Elektron (n-Dotierung). Das zusätzliche Elektron wird durch ein zusätzliches Proton im Kern ausgeglichen: neutral.', zh: '砷与磷一样提供一个多余的、可移动的电子（n 型掺杂）。多出的电子被原子核中多出的一个质子抵消：整体呈电中性。', en: 'Like phosphorus, arsenic supplies a surplus mobile electron (n-doping). The extra electron is balanced by an extra proton in the nucleus: neutral.' }
    },
    {
      q: { de: 'In der Simulation (Silicium-Diode, Durchlassrichtung) steigt U von 0,6 V auf 0,7 V. Wie ändert sich der Strom ungefähr?', zh: '在模拟中（硅二极管，正向），U 从 0.6 V 升到 0.7 V。电流大约怎样变化？', en: 'In the simulation (silicon diode, forward direction) U rises from 0.6 V to 0.7 V. Roughly how does the current change?' },
      options: [
        { de: 'Er wird etwa 8-mal so groß.', zh: '变为约 8 倍。', en: 'It becomes about 8 times as large.' },
        { de: 'Er wächst um etwa 17 %, proportional zur Spannung.', zh: '增大约 17 %，与电压成正比。', en: 'It grows by about 17 %, proportional to the voltage.' },
        { de: 'Er bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Der Strom wächst exponentiell: pro 0,1 V etwa um den Faktor 7,7 (0,51 mA → 3,9 mA). Eine Proportionalität wie beim ohmschen Widerstand gilt hier nicht.', zh: '电流按指数规律增大：每增加 0.1 V 约增大到 7.7 倍（0.51 mA → 3.9 mA）。这里不是像欧姆电阻那样的正比关系。', en: 'The current grows exponentially: by about a factor of 7.7 per 0.1 V (0.51 mA → 3.9 mA). Proportionality, as for an ohmic resistor, does not apply here.' }
    },
    {
      q: { de: 'Reines Silicium wird von 20 °C auf 150 °C erwärmt. Was passiert mit seinem elektrischen Widerstand?', zh: '把纯硅从 20 °C 加热到 150 °C。它的电阻会怎样？', en: 'Pure silicon is heated from 20 °C to 150 °C. What happens to its electrical resistance?' },
      options: [
        { de: 'Er sinkt, weil mehr Elektron-Loch-Paare entstehen.', zh: '下降，因为产生了更多电子–空穴对。', en: 'It falls, because more electron-hole pairs are created.' },
        { de: 'Er steigt, weil die Atome stärker schwingen und die Elektronen stören.', zh: '上升，因为原子振动加剧，阻碍电子运动。', en: 'It rises, because the atoms vibrate more and obstruct the electrons.' },
        { de: 'Er bleibt gleich, weil die Zahl der Elektronen gleich bleibt.', zh: '不变，因为电子数目不变。', en: 'It stays the same, because the number of electrons stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Bei einem Halbleiter überwiegt der Zuwachs an Ladungsträgern. Bei einem Metall dagegen ist die Zahl freier Elektronen fest, dort überwiegt die stärkere Gitterschwingung, und der Widerstand steigt.', zh: '对半导体来说，载流子数目的增加占主导。而在金属中，自由电子数目固定，起主导作用的是晶格振动的增强，所以电阻上升。', en: 'In a semiconductor the increase in carriers dominates. In a metal the number of free electrons is fixed, the stronger lattice vibration dominates there, and the resistance rises.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 4, note: 'valence electrons of Si' },
    { v: 150, calc: () => 150, note: 'max temperature in the task, °C' },
    { v: 100, calc: () => Math.round(Math.sqrt(Math.max(0.0004, 0.75 - 0) / 0.75) * 100), note: 'depletion width at 0 V, % (sim)' },
    { v: 58, calc: () => Math.round(Math.sqrt(Math.max(0.0004, 0.75 - 0.5) / 0.75) * 100), note: 'depletion width at 0.5 V, %' },
    { v: 45, calc: () => Math.round(Math.sqrt(Math.max(0.0004, 0.75 - 0.6) / 0.75) * 100), note: 'depletion width at 0.6 V, %' },
    { v: 26, calc: () => Math.round(Math.sqrt(Math.max(0.0004, 0.75 - 0.7) / 0.75) * 100), note: 'depletion width at 0.7 V, %' },
    { v: 2, calc: () => Math.round(Math.sqrt(Math.max(0.0004, 0.75 - 0.8) / 0.75) * 100), note: 'depletion width at 0.8 V, %' },
    { v: 191, calc: () => Math.round(Math.sqrt((0.75 + 2) / 0.75) * 100), note: 'depletion width at −2 V, % (sim)' },
    { v: 200, calc: () => 200, note: 'cold temperature in the sim, −200 °C' },
    { v: -2.5, calc: () => 2.5e-9 * (Math.exp(-2 / (1.9 * 0.02585)) - 1) * 1e9, approx: true, note: 'I at −2 V in nA' },
    { v: 0.066, calc: () => 2.5e-9 * (Math.exp(0.5 / (1.9 * 0.02585)) - 1) * 1e3, approx: true, note: 'I at 0.5 V in mA (sim shows 3 decimals)' },
    { v: 0.51, calc: () => 2.5e-9 * (Math.exp(0.6 / (1.9 * 0.02585)) - 1) * 1e3, approx: true, note: 'I at 0.6 V in mA' },
    { v: 0.5, calc: () => 2.5e-9 * (Math.exp(0.6 / (1.9 * 0.02585)) - 1) * 1e3, approx: true, note: 'I at 0.6 V in mA, rounded' },
    { v: 3.9, calc: () => 2.5e-9 * (Math.exp(0.7 / (1.9 * 0.02585)) - 1) * 1e3, approx: true, note: 'I at 0.7 V in mA' },
    { v: 30, calc: () => 2.5e-9 * (Math.exp(0.8 / (1.9 * 0.02585)) - 1) * 1e3, approx: true, note: 'I at 0.8 V in mA' },
    { v: 7.7, calc: () => (2.5e-9 * (Math.exp(0.7 / (1.9 * 0.02585)) - 1)) / (2.5e-9 * (Math.exp(0.6 / (1.9 * 0.02585)) - 1)), approx: true, note: 'current ratio 0.7 V / 0.6 V' },
    { v: 49.1, calc: () => 1.9 * 25.85, approx: true, note: 'n·U_T in mV' },
    { v: 0.0491, calc: () => 1.9 * 0.02585, approx: true, note: 'n·U_T in V' },
    { v: 12.2, calc: () => 0.6 / (1.9 * 0.02585), approx: true, note: 'exponent at 0.6 V' },
    { v: 2.0, calc: () => Math.exp(0.6 / (1.9 * 0.02585)) / 1e5, approx: true, note: 'e^exponent at 0.6 V' },
    { v: 2.04, calc: () => 0.1 / (1.9 * 0.02585), approx: true, note: 'exponent increase per 0.1 V' },
    { v: 8, calc: () => Math.exp(0.1 / (1.9 * 0.02585)), approx: true, note: 'factor per 0.1 V, rounded' },
    { v: 113, calc: () => 1.9 * 25.85 * Math.LN10, approx: true, note: 'mV per decade' },
    { v: 17, calc: () => (0.7 / 0.6 - 1) * 100, approx: true, note: 'quiz: proportional growth in %' }
  ]
});
