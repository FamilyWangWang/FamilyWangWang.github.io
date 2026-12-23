/* W-D03 · Wissen: Hauptsätze der Thermodynamik / 热力学定律 / Laws of thermodynamics */
Lab.deep({
  id: 'W-D03',
  lead: {
    de: 'Energie geht nie verloren: Wärme und Arbeit ändern die [[innere_energie]] eines Gases, und die Bilanz geht immer auf. Das ist der [[erster_hauptsatz|erste Hauptsatz der Thermodynamik]]. In welche Richtung Vorgänge von selbst laufen, sagt erst der [[zweiter_hauptsatz|zweite Hauptsatz]].',
    zh: '能量永远不会消失：热和功改变气体的[[innere_energie]]，这本账总是对得上。这就是[[erster_hauptsatz]]。至于过程自发地朝哪个方向进行，要由[[zweiter_hauptsatz]]来回答。',
    en: 'Energy is never lost: heat and work change the [[innere_energie]] of a gas, and the balance always adds up. That is the [[erster_hauptsatz]]. In which direction processes run by themselves is told only by the [[zweiter_hauptsatz]].'
  },
  seen: {
    de: `Im Zylinder waren 0,04 mol Luft eingeschlossen. Jeder Versuch begann beim selben Zustand: V = 1,0 L, T = 300 K, p ≈ 1,0 bar. Mit dem Schieberegler hast du den Zustand verändert, im p-V-Diagramm lief der Punkt mit, und du hast Q, W und ΔU in die Tabelle eingetragen.

<ul><li>**[[isochor]]:** Der Kolben war festgeklemmt. Beim Erwärmen auf 400 K stieg der Druck auf 1,33 bar, Arbeit wurde keine verrichtet.</li><li>**[[isobar]]:** Ein Gewicht lag auf dem Kolben. Beim Erwärmen auf 400 K dehnte sich das Gas auf 1,33 L aus und hob das Gewicht. Dafür war **mehr** Wärme nötig als vorher.</li><li>**[[isotherm]]:** Der Zylinder stand im Wasserbad. Das Gas dehnte sich auf 2,0 L aus, der Druck halbierte sich auf 0,50 bar, T blieb 300 K.</li><li>**[[adiabatisch]]:** Der Zylinder war wärmeisoliert. Beim Ausdehnen auf 2,0 L sank die Temperatur auf 227 K, der Druck sogar auf 0,38 bar.</li></ul>

<table><tr><th>Vorgang</th><th>Q</th><th>W</th><th>ΔU</th></tr><tr><td>isochor</td><td>+83,1 J</td><td>0 J</td><td>+83,1 J</td></tr><tr><td>isobar</td><td>+116,4 J</td><td>−33,3 J</td><td>+83,1 J</td></tr><tr><td>isotherm</td><td>+69,2 J</td><td>−69,2 J</td><td>0 J</td></tr><tr><td>adiabatisch</td><td>0 J</td><td>−60,4 J</td><td>−60,4 J</td></tr></table>

Zum Schluss durftest du mit **Neuer Startpunkt** mehrere Schritte zu einem Kreisprozess verbinden, also zu einem Weg, der wieder bei 1 L und 300 K endet.`,
    zh: `气缸里封闭着 0.04 mol 空气。每次实验都从同一个状态开始：V = 1.0 L，T = 300 K，p ≈ 1.0 bar。你用滑块改变气体的状态，p-V 图中的点随之移动，然后把 Q、W 和 ΔU 记进表格。

<ul><li>**[[isochor]]：** 活塞被卡住。加热到 400 K 时，压强升到 1.33 bar，气体没有做功。</li><li>**[[isobar]]：** 活塞上压着一个重物。加热到 400 K 时，气体膨胀到 1.33 L，把重物抬了起来。这次需要的热量比前一次**多**。</li><li>**[[isotherm]]：** 气缸放在水槽中。气体膨胀到 2.0 L，压强减半到 0.50 bar，T 保持 300 K。</li><li>**[[adiabatisch]]：** 气缸是隔热的。膨胀到 2.0 L 时，温度降到 227 K，压强甚至降到 0.38 bar。</li></ul>

<table><tr><th>过程</th><th>Q</th><th>W</th><th>ΔU</th></tr><tr><td>等容</td><td>+83.1 J</td><td>0 J</td><td>+83.1 J</td></tr><tr><td>等压</td><td>+116.4 J</td><td>−33.3 J</td><td>+83.1 J</td></tr><tr><td>等温</td><td>+69.2 J</td><td>−69.2 J</td><td>0 J</td></tr><tr><td>绝热</td><td>0 J</td><td>−60.4 J</td><td>−60.4 J</td></tr></table>

最后，你可以用**设为新的起点**把几个步骤连成一个循环过程，也就是一条最后回到 1 L、300 K 的路线。`,
    en: `The cylinder held 0.04 mol of air. Every experiment started from the same state: V = 1.0 L, T = 300 K, p ≈ 1.0 bar. You changed the state with the slider, the dot in the p-V diagram moved along, and you entered Q, W and ΔU in the table.

<ul><li>**[[isochor]]:** the piston was clamped. On heating to 400 K the pressure rose to 1.33 bar, and no work was done.</li><li>**[[isobar]]:** a weight rested on the piston. On heating to 400 K the gas expanded to 1.33 L and lifted the weight. This needed **more** heat than before.</li><li>**[[isotherm]]:** the cylinder stood in a water bath. The gas expanded to 2.0 L, the pressure halved to 0.50 bar, T stayed at 300 K.</li><li>**[[adiabatisch]]:** the cylinder was insulated. On expanding to 2.0 L the temperature fell to 227 K, the pressure even to 0.38 bar.</li></ul>

<table><tr><th>Process</th><th>Q</th><th>W</th><th>ΔU</th></tr><tr><td>isochoric</td><td>+83.1 J</td><td>0 J</td><td>+83.1 J</td></tr><tr><td>isobaric</td><td>+116.4 J</td><td>−33.3 J</td><td>+83.1 J</td></tr><tr><td>isothermal</td><td>+69.2 J</td><td>−69.2 J</td><td>0 J</td></tr><tr><td>adiabatic</td><td>0 J</td><td>−60.4 J</td><td>−60.4 J</td></tr></table>

At the end you could use **New start point** to join several steps into a cycle, that is, a path that ends again at 1 L and 300 K.`
  },
  why: {
    de: `Stell dir die innere Energie wie den Stand eines Kontos vor. Es gibt zwei Wege, Geld zu überweisen: **Wärme** Q und **Arbeit** W. Am Kontostand sieht man hinterher nicht mehr, auf welchem Weg die Energie kam.

Wärme ist Energie, die allein wegen eines Temperaturunterschieds fließt. Arbeit wird verrichtet, wenn sich der Kolben bewegt: Drückst du ihn hinein, stößt er die Teilchen an und macht sie schneller. Weicht er nach außen zurück, prallen die Teilchen langsamer von ihm ab – das Gas gibt Energie ab.

Bei einem idealen Gas steckt die innere Energie allein in der Bewegung der Teilchen. Darum hängt sie nur von T ab: Von 300 K auf 400 K wächst U um 83,1 J, egal ob isochor oder isobar.

Isobar muss man aber zusätzlich den Kolben anheben. Diese 33,3 J fehlen im Gas, also muss die Flamme sie mitliefern. Isotherm liefert das Wasserbad laufend so viel Wärme nach, wie das Gas als Arbeit abgibt. Adiabatisch kommt nichts nach: Das Gas bezahlt aus eigener Tasche und kühlt ab.

**Die Richtung.** Eine heiße Tasse Tee wird im Zimmer von selbst kälter. Dass sie sich Wärme aus der Luft holt und zu kochen beginnt, würde die Energiebilanz nicht verbieten – trotzdem passiert es nie. Das verbietet erst der zweite Hauptsatz. Er verbietet auch eine Maschine, die periodisch arbeitet, Wärme aus nur einem Behälter holt und vollständig in Arbeit verwandelt.

Beim isothermen Ausdehnen wird Wärme zwar vollständig zu Arbeit, aber nur **einmal**: Danach ist das Volumen groß. Um von vorn zu beginnen, muss man das Gas wieder zusammendrücken. Geschieht das langsam bei derselben Temperatur, kostet es genau die gewonnene Arbeit. Nur wenn man das Gas vorher abkühlt, bleibt etwas übrig – und dabei geht Wärme an den kälteren Körper.`,
    zh: `可以把内能想象成一个账户的余额。往账户里转账有两条途径：**热量** Q 和**功** W。事后只看余额，已经分不出能量是从哪条途径进来的。

热量是仅仅由于温度差而传递的能量。活塞移动时就有功：你把活塞往里推，它撞击气体粒子，使它们变快；活塞向外退让时，粒子从它上面弹回后变慢——气体付出了能量。

理想气体的内能全部在粒子的运动中，所以它只取决于 T：从 300 K 到 400 K，U 增加 83.1 J，无论是等容还是等压。

但在等压过程中，气体还要把活塞顶起来。这 33.3 J 没有留在气体里，只能由火焰一并提供。在等温过程中，气体做多少功，水槽就随时补给多少热量。在绝热过程中则没有任何补给：气体只能自掏腰包，于是冷下来。

**方向。** 一杯热茶放在房间里会自己变凉。如果它反过来从空气中吸热、自己沸腾起来，能量守恒并不禁止——可这种事从来不会发生。禁止它的是第二定律。第二定律还禁止这样的机器：它循环工作，只从一个热源吸热，并把热量全部变成功。

等温膨胀时，热量确实全部变成了功，但只有**这一次**：之后气体的体积已经变大。要想从头再来，就得把气体压回去。如果在同一温度下缓慢压缩，花掉的功正好等于刚才得到的功。只有先让气体冷却再压缩，才能有盈余——而这时就有热量交给了较冷的物体。`,
    en: `Think of the internal energy as the balance of a bank account. There are two ways of paying energy in: **heat** Q and **work** W. Looking at the balance afterwards, you cannot tell which way the energy came.

Heat is energy that flows only because of a temperature difference. Work is done when the piston moves: if you push it in, it hits the particles and speeds them up. If it gives way outwards, the particles bounce off it more slowly – the gas gives away energy.

In an ideal gas the internal energy sits entirely in the motion of the particles. So it depends only on T: from 300 K to 400 K, U grows by 83.1 J, whether isochoric or isobaric.

In the isobaric case, however, the piston also has to be lifted. Those 33.3 J are missing in the gas, so the flame has to supply them too. In the isothermal case the water bath keeps supplying as much heat as the gas gives off as work. In the adiabatic case nothing is supplied: the gas pays out of its own pocket and cools down.

**The direction.** A hot cup of tea gets colder by itself in a room. If it instead took heat from the air and started to boil, the energy balance would not forbid it – yet it never happens. Only the second law forbids that. It also forbids a machine that works in cycles, takes heat from only one reservoir and turns it completely into work.

In the isothermal expansion, heat does turn completely into work, but only **once**: afterwards the volume is large. To start over, you have to compress the gas again. Done slowly at the same temperature, this costs exactly the work you gained. Only if you cool the gas first is something left over – and in doing so heat goes to the colder body.`
  },
  formula: {
    intro: {
      de: 'Der erste Hauptsatz ist eine Bilanz: Was an Wärme und Arbeit in das Gas hineingeht, erhöht seine innere Energie. Was hinausgeht, zählt negativ.',
      zh: '第一定律是一本收支账：进入气体的热量和功使内能增加；从气体出去的记为负值。',
      en: 'The first law is a balance sheet: heat and work going into the gas raise its internal energy. What goes out counts as negative.'
    },
    eq: 'ΔU = Q + W',
    read: {
      de: 'Delta U gleich Q plus W.',
      zh: 'ΔU 等于 Q 加 W。',
      en: 'delta U equals Q plus W.'
    },
    symbols: [
      ['ΔU', { de: 'Änderung der inneren Energie in Joule (J); ideales Gas: ΔU = n · C_V · ΔT', zh: '内能的变化量，单位焦耳（J）；理想气体：ΔU = n · C_V · ΔT', en: 'change of internal energy in joules (J); ideal gas: ΔU = n · C_V · ΔT' }],
      ['Q', { de: 'zugeführte Wärme in J (abgegebene Wärme: negativ)', zh: '吸收的热量，单位 J（放出热量时为负）', en: 'heat supplied in J (heat given off: negative)' }],
      ['W', { de: 'am Gas verrichtete Arbeit in J (beim Ausdehnen negativ)', zh: '外界对气体做的功，单位 J（气体膨胀时为负）', en: 'work done on the gas in J (negative on expansion)' }],
      ['n', { de: 'Stoffmenge in mol', zh: '物质的量，单位 mol', en: 'amount of substance in mol' }],
      ['C_V', { de: 'molare Wärmekapazität bei konstantem Volumen, für Luft 20,8 J/(mol·K)', zh: '摩尔定容热容，空气为 20.8 J/(mol·K)', en: 'molar heat capacity at constant volume, for air 20.8 J/(mol·K)' }]
    ],
    example: {
      de: `Von 300 K auf 400 K ist ΔT = 100 K. Also ΔU = 0,04 mol · 20,8 J/(mol·K) · 100 K ≈ **83,1 J** (mit dem ungerundeten C_V gerechnet).

Isobar hat die Tabelle Q = +116,4 J und W = −33,3 J gezeigt. Probe: ΔU = 116,4 J − 33,3 J = **83,1 J**. Die Bilanz stimmt.

Adiabatisch ist Q = 0, also ΔU = W = −60,4 J.`,
      zh: `从 300 K 到 400 K，ΔT = 100 K。所以 ΔU = 0.04 mol · 20.8 J/(mol·K) · 100 K ≈ **83.1 J**（计算时用了未舍入的 C_V）。

等压过程中表格显示 Q = +116.4 J，W = −33.3 J。检验：ΔU = 116.4 J − 33.3 J = **83.1 J**。账对上了。

绝热过程中 Q = 0，所以 ΔU = W = −60.4 J。`,
      en: `From 300 K to 400 K, ΔT = 100 K. So ΔU = 0.04 mol · 20.8 J/(mol·K) · 100 K ≈ **83.1 J** (calculated with the unrounded C_V).

In the isobaric case the table showed Q = +116.4 J and W = −33.3 J. Check: ΔU = 116.4 J − 33.3 J = **83.1 J**. The balance is right.

In the adiabatic case Q = 0, so ΔU = W = −60.4 J.`
    },
    deeper: {
      de: `Ein Kreisprozess zum Nachrechnen: isotherm bei 300 K von 1 L auf 2 L (W = −69,2 J), isochor auf 200 K abkühlen (W = 0), isotherm bei 200 K zurück auf 1 L (W = +46,1 J), isochor auf 300 K erwärmen (W = 0). Am Ende ist ΔU = 0. Netto gibt das Gas 23,1 J als Arbeit ab. Aufgenommen hat es 69,2 J + 83,1 J = 152,3 J, wieder abgegeben 83,1 J + 46,1 J = 129,2 J. Nur die Differenz wurde zu Arbeit.`,
      zh: `一个可以动手算的循环：在 300 K 等温地从 1 L 膨胀到 2 L（W = −69.2 J），等容冷却到 200 K（W = 0），在 200 K 等温压回 1 L（W = +46.1 J），等容加热到 300 K（W = 0）。最后 ΔU = 0。气体净对外做功 23.1 J。它一共吸收了 69.2 J + 83.1 J = 152.3 J，又放出了 83.1 J + 46.1 J = 129.2 J。只有两者之差变成了功。`,
      en: `A cycle to work through: isothermally at 300 K from 1 L to 2 L (W = −69.2 J), cool isochorically to 200 K (W = 0), isothermally at 200 K back to 1 L (W = +46.1 J), heat isochorically to 300 K (W = 0). At the end ΔU = 0. Net, the gas gives off 23.1 J as work. It took in 69.2 J + 83.1 J = 152.3 J and gave back 83.1 J + 46.1 J = 129.2 J. Only the difference became work.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Wer einem Gas Wärme zuführt, erhöht immer seine Temperatur.“', zh: '“给气体加热，它的温度一定升高。”', en: '"Supplying heat to a gas always raises its temperature."' },
      fix: {
        de: 'Beim isothermen Ausdehnen hast du 69,2 J Wärme zugeführt, und T blieb 300 K. Die Energie ging vollständig als Arbeit wieder hinaus. Wärme und Temperatur sind verschiedene Größen.',
        zh: '等温膨胀时，气体吸收了 69.2 J 热量，T 却保持 300 K。这些能量全部以做功的形式又出去了。热量和温度是两个不同的物理量。',
        en: 'In the isothermal expansion 69.2 J of heat went in, and T stayed at 300 K. The energy went out again completely as work. Heat and temperature are different quantities.'
      }
    },
    {
      claim: { de: '„Ohne Wärmeaustausch bleibt die Temperatur gleich.“', zh: '“没有热交换，温度就不变。”', en: '"Without heat exchange the temperature stays the same."' },
      fix: {
        de: 'Das verwechselt adiabatisch mit isotherm. Adiabatisch heißt Q = 0. Die Temperatur ändert sich trotzdem, weil Arbeit die innere Energie ändert: Beim Ausdehnen sank T auf 227 K.',
        zh: '这是把绝热和等温弄混了。绝热指 Q = 0。温度仍然会变，因为做功改变了内能：膨胀时 T 降到了 227 K。',
        en: 'This mixes up adiabatic and isothermal. Adiabatic means Q = 0. The temperature still changes, because work changes the internal energy: on expansion T fell to 227 K.'
      }
    },
    {
      claim: { de: '„In einem Gas steckt eine bestimmte Menge Wärme.“', zh: '“气体里储存着一定数量的热量。”', en: '"A gas contains a certain amount of heat."' },
      fix: {
        de: 'Ein Gas besitzt innere Energie. Wärme und Arbeit sind nur die Wege, auf denen Energie hinein- oder hinausgeht. Von 300 K auf 400 K brauchte man isochor 83,1 J Wärme und isobar 116,4 J – obwohl ΔU gleich ist.',
        zh: '气体拥有的是内能。热量和功只是能量进出的途径。同样从 300 K 到 400 K，等容需要 83.1 J 热量，等压需要 116.4 J——而 ΔU 却相同。',
        en: 'A gas has internal energy. Heat and work are only the ways by which energy goes in or out. From 300 K to 400 K you needed 83.1 J of heat isochorically and 116.4 J isobarically – although ΔU is the same.'
      }
    },
    {
      claim: { de: '„Der Kühlschrank widerlegt den zweiten Hauptsatz, denn er befördert Wärme vom Kalten ins Warme.“', zh: '“冰箱推翻了第二定律，因为它把热量从冷处搬到了热处。”', en: '"A fridge disproves the second law, because it moves heat from cold to warm."' },
      fix: {
        de: 'Der Satz sagt: nicht **von selbst**. Ein Kühlschrank braucht dafür Energie von außen: Beim üblichen Gerät treibt Strom einen Kompressor an. Ziehst du den Stecker, fließt Wärme durch die Wände nur noch nach innen, und es wird dort langsam warm.',
        zh: '定律说的是不会**自发地**发生。冰箱必须从外界获得能量才能做到：常见的冰箱是用电驱动压缩机。拔掉插头，热量就只会透过箱壁流向内部，里面慢慢变暖。',
        en: 'The law says: not **by itself**. A fridge needs energy from outside to do this: in the usual kind, electricity drives a compressor. Pull the plug and heat only flows inwards through the walls, so the inside slowly warms up.'
      }
    }
  ],
  life: {
    de: `**Luftpumpe und Dieselmotor:** Beim schnellen Zusammendrücken bleibt kaum Zeit für Wärmeaustausch. Die Arbeit erhöht die innere Energie, die Luft wird heiß. Im Dieselmotor so heiß, dass sich der eingespritzte Kraftstoff von selbst entzündet.

**Wetter:** Steigt feuchte Luft auf, dehnt sie sich aus und kühlt fast adiabatisch ab. Wird sie dabei kalt genug, kondensiert ein Teil des Wasserdampfs, und es entstehen Wolken.

**Abwärme:** Der zweite Hauptsatz erklärt, warum Wärmekraftwerke und Verbrennungsmotoren immer Abwärme abgeben müssen. Wie viel Arbeit dabei höchstens herauskommt, untersuchst du in der nächsten Lektion „Wärmekraftmaschinen“.`,
    zh: `**打气筒和柴油机：** 快速压缩时几乎来不及交换热量。外界做的功使内能增加，空气变热。柴油机里的空气热到能让喷入的燃料自己着火。

**天气：** 潮湿的空气上升时会膨胀，并近似绝热地冷却。当温度降得足够低时，一部分水蒸气凝结，于是形成了云。

**废热：** 第二定律解释了为什么火力发电厂和内燃机总要排出废热。最多能得到多少功，你将在下一课“热机”里研究。`,
    en: `**Bicycle pump and diesel engine:** in a quick compression there is hardly any time for heat exchange. The work raises the internal energy and the air gets hot. In a diesel engine it gets so hot that the injected fuel ignites by itself.

**Weather:** when moist air rises, it expands and cools almost adiabatically. Once it is cold enough, some of the water vapour condenses, and clouds form.

**Waste heat:** the second law explains why thermal power stations and combustion engines must always give off waste heat. How much work you can get at most is what you investigate in the next lesson, "Heat engines".`
  },
  quiz: [
    {
      q: { de: 'An einem Gas werden 150 J Arbeit verrichtet, gleichzeitig gibt es 40 J Wärme ab. Wie ändert sich die innere Energie?', zh: '外界对气体做功 150 J，同时气体放出 40 J 热量。内能怎样变化？', en: '150 J of work is done on a gas while it gives off 40 J of heat. How does the internal energy change?' },
      options: [
        { de: 'Sie steigt um 110 J.', zh: '增加 110 J。', en: 'It rises by 110 J.' },
        { de: 'Sie steigt um 190 J.', zh: '增加 190 J。', en: 'It rises by 190 J.' },
        { de: 'Sie sinkt um 110 J.', zh: '减少 110 J。', en: 'It falls by 110 J.' },
        { de: 'Sie sinkt um 190 J.', zh: '减少 190 J。', en: 'It falls by 190 J.' }
      ],
      answer: 0,
      explain: { de: 'W = +150 J (am Gas), Q = −40 J (abgegeben). ΔU = Q + W = −40 J + 150 J = 110 J.', zh: 'W = +150 J（外界对气体做功），Q = −40 J（放热）。ΔU = Q + W = −40 J + 150 J = 110 J。', en: 'W = +150 J (on the gas), Q = −40 J (given off). ΔU = Q + W = −40 J + 150 J = 110 J.' }
    },
    {
      q: { de: 'Ein ideales Gas wird einmal isochor und einmal isobar um dieselbe Temperatur erwärmt (gleiche Stoffmenge). Was gilt?', zh: '等量的理想气体，一次等容、一次等压加热，温度升高相同。下列哪项正确？', en: 'The same amount of an ideal gas is heated by the same temperature step, once isochorically and once isobarically. Which is true?' },
      options: [
        { de: 'ΔU ist gleich, aber isobar braucht man mehr Wärme.', zh: 'ΔU 相同，但等压过程需要更多热量。', en: 'ΔU is the same, but the isobaric case needs more heat.' },
        { de: 'Q ist gleich, aber isobar ist ΔU größer.', zh: 'Q 相同，但等压过程的 ΔU 更大。', en: 'Q is the same, but ΔU is larger in the isobaric case.' },
        { de: 'ΔU und Q sind beide gleich.', zh: 'ΔU 和 Q 都相同。', en: 'ΔU and Q are both the same.' }
      ],
      answer: 0,
      explain: { de: 'U hängt nur von T ab, also ist ΔU gleich. Isobar dehnt sich das Gas aus und verrichtet Arbeit; diese Energie muss zusätzlich als Wärme kommen.', zh: 'U 只取决于 T，所以 ΔU 相同。等压时气体膨胀并对外做功，这部分能量还要额外以热量的形式提供。', en: 'U depends only on T, so ΔU is the same. Isobarically the gas expands and does work; that energy has to come as extra heat.' }
    },
    {
      q: { de: 'Welcher Vorgang würde dem ersten Hauptsatz genügen, ist aber nach dem zweiten unmöglich?', zh: '下列哪个过程满足第一定律，却被第二定律所禁止？', en: 'Which process would satisfy the first law but is impossible by the second?' },
      options: [
        { de: 'Ein kalter Löffel in heißem Tee wird von selbst noch kälter und der Tee noch heißer, bei gleicher Energiesumme.', zh: '热茶里的冷勺子自发地变得更冷，茶变得更热，总能量不变。', en: 'A cold spoon in hot tea gets even colder by itself and the tea even hotter, with the same total energy.' },
        { de: 'Eine Maschine liefert Arbeit, ohne irgendwoher Energie zu bekommen und ohne sich selbst zu verändern.', zh: '一台机器不从任何地方获得能量，自身也不发生变化，却不断输出功。', en: 'A machine delivers work without getting energy from anywhere and without changing itself.' },
        { de: 'Ein ideales Gas dehnt sich einmal isotherm aus und gibt die aufgenommene Wärme vollständig als Arbeit ab.', zh: '理想气体等温膨胀一次，把吸收的热量全部以功的形式输出。', en: 'An ideal gas expands isothermally once and gives off all the heat it takes in as work.' }
      ],
      answer: 0,
      explain: { de: 'Wärme fließt nie von selbst vom Kälteren zum Wärmeren. Die Maschine ohne Energiequelle verletzt schon den ersten Hauptsatz. Das einmalige isotherme Ausdehnen ist erlaubt, denn das Gas arbeitet nicht in einem Kreislauf.', zh: '热量决不会自发地从较冷处流向较热处。没有能量来源的机器连第一定律都违反了。一次性的等温膨胀是允许的，因为气体并没有做循环工作。', en: 'Heat never flows by itself from colder to warmer. The machine with no energy source already breaks the first law. A single isothermal expansion is allowed, because the gas is not working in a cycle.' }
    }
  ],
  ledger: [
    { v: 1.33, calc: () => 0.04 * 8.314 * 400 / 0.001 / 1e5, note: 'p isochoric at 400 K in bar; also V isobaric = 400/300 L' },
    { v: 0.50, calc: () => 0.04 * 8.314 * 300 / 0.002 / 1e5, note: 'p after isothermal expansion' },
    { v: 227, calc: () => 300 * Math.pow(0.5, 0.4), note: 'T adiabatic' },
    { v: 0.38, calc: () => 0.04 * 8.314 * 300 * Math.pow(0.5, 0.4) / 0.002 / 1e5, note: 'p adiabatic' },
    { v: 83.1, calc: () => 0.04 * 2.5 * 8.314 * 100, note: 'dU for 100 K' },
    { v: 116.4, calc: () => 0.04 * 3.5 * 8.314 * 100, note: 'Q isobaric' },
    { v: 33.3, calc: () => 0.04 * 8.314 * 100, note: 'work isobaric' },
    { v: 69.2, calc: () => 0.04 * 8.314 * 300 * Math.log(2), note: 'isothermal' },
    { v: 60.4, calc: () => 0.04 * 2.5 * 8.314 * 300 * (1 - Math.pow(0.5, 0.4)), note: 'adiabatic' },
    { v: 20.8, calc: () => 2.5 * 8.314, note: 'C_V' },
    { v: 100, calc: () => 400 - 300, note: 'dT' },
    { v: 46.1, calc: () => 0.04 * 8.314 * 200 * Math.log(2), note: 'compression at 200 K' },
    { v: 23.1, calc: () => 0.04 * 8.314 * 100 * Math.log(2), note: 'net work of cycle' },
    { v: 152.3, calc: () => 0.04 * 8.314 * (300 * Math.log(2) + 250), note: 'heat in' },
    { v: 129.2, calc: () => 0.04 * 8.314 * (200 * Math.log(2) + 250), note: 'heat out' },
    { v: 110, calc: () => 150 - 40, note: 'quiz 1' },
    { v: 190, calc: () => 150 + 40, note: 'quiz 1 wrong option' }
  ]
});
