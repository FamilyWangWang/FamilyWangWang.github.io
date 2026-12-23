/* W-D01 · Wissen: Die Gasgesetze / 气体定律 / The gas laws */
Lab.deep({
  id: 'W-D01',
  lead: {
    de: 'Druck p, Volumen V und [[absolute_temperatur]] T einer eingeschlossenen Gasmenge hängen fest zusammen. Ändert sich eine Größe, muss sich mindestens eine andere mitändern – und zwar so, dass **p · V / T** gleich bleibt. Exakt gilt das für ein [[ideales_gas]]; der Stickstoff im Versuch kommt dem sehr nahe.',
    zh: '一定量的封闭气体，它的压强 p、体积 V 和[[absolute_temperatur]] T 之间有确定的关系。一个量变了，至少还有一个量要跟着变，而且总是使 **p · V / T** 保持不变。严格说来，这只对[[ideales_gas]]成立；实验中的氮气与它非常接近。',
    en: 'The pressure p, volume V and [[absolute_temperatur]] T of an enclosed amount of gas are firmly linked. If one quantity changes, at least one other must change with it – in such a way that **p · V / T** stays the same. This holds exactly for an [[ideales_gas]]; the nitrogen in the experiment comes very close.'
  },
  seen: {
    de: `Im Zylinder waren 0,040 mol Stickstoff eingeschlossen. Bei drei Größen ist es klug, immer eine festzuhalten und zu sehen, wie die anderen beiden zusammenhängen. Genau das hast du dreimal getan und jeweils die Messwerte eingetragen.

**1. Temperatur fest (300 K):** Du hast mit dem Kolben das Volumen verändert. Das Manometer zeigte:

<table><tr><th>V</th><th>0,5 L</th><th>1 L</th><th>1,5 L</th><th>2 L</th></tr><tr><th>p</th><td>2,00 bar</td><td>1,00 bar</td><td>0,67 bar</td><td>0,50 bar</td></tr></table>

In jeder Spalte ergibt p · V dasselbe: 1,00 bar·L.

**2. Druck fest (1,00 bar):** Der Kolben war frei. Du hast mit der Heizplatte geheizt oder gekühlt, und das Gas hat den Kolben selbst verschoben:

<table><tr><th>T</th><th>200 K</th><th>300 K</th><th>400 K</th><th>500 K</th></tr><tr><th>V</th><td>0,67 L</td><td>1,00 L</td><td>1,33 L</td><td>1,67 L</td></tr></table>

Hier bleibt V / T gleich: 3,33 mL/K.

**3. Volumen fest (1 L):** Der Kolben war festgeklemmt. Jetzt stieg beim Heizen der Druck:

<table><tr><th>T</th><th>200 K</th><th>300 K</th><th>400 K</th><th>500 K</th></tr><tr><th>p</th><td>0,67 bar</td><td>1,00 bar</td><td>1,33 bar</td><td>1,66 bar</td></tr></table>

Hier bleibt p / T gleich: 3,33 mbar/K.`,
    zh: `气缸里封闭着 0.040 mol 氮气。面对三个量，聪明的做法是每次固定一个，看另外两个怎样联系。你正是这样做了三次，每次都记录了数据。

**1. 温度固定（300 K）：**你用活塞改变体积，压强计显示：

<table><tr><th>V</th><th>0.5 L</th><th>1 L</th><th>1.5 L</th><th>2 L</th></tr><tr><th>p</th><td>2.00 bar</td><td>1.00 bar</td><td>0.67 bar</td><td>0.50 bar</td></tr></table>

每一列的 p · V 都相同：1.00 bar·L。

**2. 压强固定（1.00 bar）：**活塞可以自由移动。你用加热板升温或降温，气体自己推动了活塞：

<table><tr><th>T</th><th>200 K</th><th>300 K</th><th>400 K</th><th>500 K</th></tr><tr><th>V</th><td>0.67 L</td><td>1.00 L</td><td>1.33 L</td><td>1.67 L</td></tr></table>

这次保持不变的是 V / T：3.33 mL/K。

**3. 体积固定（1 L）：**活塞被固定住了。这时一加热，压强就升高：

<table><tr><th>T</th><th>200 K</th><th>300 K</th><th>400 K</th><th>500 K</th></tr><tr><th>p</th><td>0.67 bar</td><td>1.00 bar</td><td>1.33 bar</td><td>1.66 bar</td></tr></table>

这次保持不变的是 p / T：3.33 mbar/K。`,
    en: `The cylinder held 0.040 mol of nitrogen. With three quantities, the clever thing is to fix one each time and see how the other two are linked. You did exactly that three times and recorded the readings.

**1. Temperature fixed (300 K):** you changed the volume with the piston. The gauge showed:

<table><tr><th>V</th><th>0.5 L</th><th>1 L</th><th>1.5 L</th><th>2 L</th></tr><tr><th>p</th><td>2.00 bar</td><td>1.00 bar</td><td>0.67 bar</td><td>0.50 bar</td></tr></table>

In every column p · V gives the same: 1.00 bar·L.

**2. Pressure fixed (1.00 bar):** the piston was free. You heated or cooled with the hot plate, and the gas moved the piston by itself:

<table><tr><th>T</th><th>200 K</th><th>300 K</th><th>400 K</th><th>500 K</th></tr><tr><th>V</th><td>0.67 L</td><td>1.00 L</td><td>1.33 L</td><td>1.67 L</td></tr></table>

Here V / T stays the same: 3.33 mL/K.

**3. Volume fixed (1 L):** the piston was clamped. Now heating raised the pressure:

<table><tr><th>T</th><th>200 K</th><th>300 K</th><th>400 K</th><th>500 K</th></tr><tr><th>p</th><td>0.67 bar</td><td>1.00 bar</td><td>1.33 bar</td><td>1.66 bar</td></tr></table>

Here p / T stays the same: 3.33 mbar/K.`
  },
  why: {
    de: `Das [[teilchenmodell]] erklärt alle drei Versuche. Ein Gas besteht aus sehr vielen winzigen Teilchen, die ungeordnet umherfliegen. Jeder Stoß gegen eine Wand gibt ihr einen kleinen Schubs. Alle Schubser zusammen spüren wir als [[druck]] – ähnlich wie ein Hagelschauer, der auf ein Dach prasselt.

**Halbes Volumen:** Gleich viele, gleich schnelle Teilchen haben nur noch halb so viel Platz. Auf jedes Stück Wand treffen pro Sekunde doppelt so viele. Der Druck verdoppelt sich.

**Höhere Temperatur bei festem Volumen:** Die Teilchen werden schneller. Sie treffen die Wände **öfter** und **heftiger**. Beides zusammen lässt den Druck proportional zu T wachsen.

**Höhere Temperatur bei freiem Kolben:** Die schnelleren Teilchen würden den Druck erhöhen. Der Kolben weicht aber nach außen aus, bis die Stöße wieder so viel Druck machen wie vorher. Das Gas braucht also mehr Raum.

Die Kelvin-Skala passt dazu: Die mittlere Bewegungsenergie der Teilchen eines idealen Gases ist proportional zu T. Am Nullpunkt der Skala hätte ein ideales Gas keine Bewegungsenergie mehr, die man ihm noch entziehen könnte. Deshalb gibt es keine tiefere Temperatur.`,
    zh: `[[teilchenmodell]]可以解释这三个实验。气体由数量极多的微小粒子组成，它们做无规则运动。每撞一次器壁，就给器壁轻轻一推。所有这些推力加在一起，我们感受到的就是[[druck]]——就像一阵冰雹噼里啪啦打在屋顶上。

**体积减半：**同样多、同样快的粒子，空间只剩一半。每一小块器壁上每秒受到的撞击次数加倍。压强加倍。

**体积不变、温度升高：**粒子运动得更快。它们撞击器壁**更频繁**，也**更猛烈**。两者合起来，使压强与 T 成正比地增大。

**活塞自由、温度升高：**更快的粒子本来会使压强升高。可是活塞向外退让，直到撞击产生的压强又和原来一样。所以气体需要更大的空间。

开尔文温标正好与此相配：理想气体粒子的平均动能与 T 成正比。在这个温标的零点，理想气体已经没有动能可以再被取走了，所以不存在更低的温度。`,
    en: `The [[teilchenmodell]] explains all three experiments. A gas consists of a huge number of tiny particles flying about at random. Every hit on a wall gives it a tiny push. All these pushes together are what we feel as [[druck]] – rather like a hailstorm drumming on a roof.

**Half the volume:** the same number of particles, just as fast, have only half the room. Each patch of wall is hit twice as often per second. The pressure doubles.

**Higher temperature, volume fixed:** the particles get faster. They hit the walls **more often** and **harder**. Together this makes the pressure grow in proportion to T.

**Higher temperature, piston free:** the faster particles would raise the pressure. But the piston gives way outwards until the hits make as much pressure as before. So the gas needs more room.

The kelvin scale fits this: the mean kinetic energy of the particles of an ideal gas is proportional to T. At the zero of the scale an ideal gas would have no kinetic energy left to be taken from it. That is why there is no lower temperature.`
  },
  formula: {
    intro: {
      de: `Aus zwei Gesetzen kannst du das allgemeine selbst bauen. Start ist der Zustand p₁, V₁, T₁, Ziel ist V₂ und T₂.

**Schritt 1:** Bei fester Temperatur T₁ auf das Volumen V₂ gehen. Nach dem [[boyle_mariotte]] ist dann der Zwischendruck p = p₁ · V₁ / V₂.

**Schritt 2:** Bei festem Volumen V₂ auf T₂ heizen. Nach dem [[amontons]] ist p₂ = p · T₂ / T₁.

Setzt man Schritt 1 ein und sortiert um, steht da: p₂ · V₂ / T₂ = p₁ · V₁ / T₁. Für eine feste Menge eines idealen Gases ändert sich der Ausdruck p · V / T also nie. Sein Wert ist n · R: doppelt so viel Gas, doppelt so großer Wert.`,
      zh: `用两个定律，你可以自己推出普遍的关系。起点是状态 p₁、V₁、T₁，目标是 V₂ 和 T₂。

**第 1 步：**保持温度 T₁ 不变，把体积变到 V₂。根据[[boyle_mariotte]]，中间压强为 p = p₁ · V₁ / V₂。

**第 2 步：**保持体积 V₂ 不变，加热到 T₂。根据[[amontons]]，p₂ = p · T₂ / T₁。

把第 1 步代入并整理，得到：p₂ · V₂ / T₂ = p₁ · V₁ / T₁。可见对一定量的理想气体，p · V / T 这个量始终不变。它的值是 n · R：气体多一倍，这个值也大一倍。`,
      en: `You can build the general law yourself from two laws. Start at the state p₁, V₁, T₁; the goal is V₂ and T₂.

**Step 1:** at fixed temperature T₁, go to the volume V₂. By [[boyle_mariotte]] the intermediate pressure is then p = p₁ · V₁ / V₂.

**Step 2:** at fixed volume V₂, heat to T₂. By [[amontons]], p₂ = p · T₂ / T₁.

Insert step 1 and rearrange: p₂ · V₂ / T₂ = p₁ · V₁ / T₁. So for a fixed amount of an ideal gas the expression p · V / T never changes. Its value is n · R: twice as much gas, twice the value.`
    },
    eq: 'p · V = n · R · T',
    read: {
      de: 'p mal V gleich n mal R mal T.',
      zh: 'p 乘 V 等于 n 乘 R 乘 T。',
      en: 'p times V equals n times R times T.'
    },
    symbols: [
      ['p', { de: 'absoluter Druck (ab Vakuum gemessen, so zeigt ihn auch das Manometer im Labor) in Pascal (Pa); 1 bar = 100 000 Pa', zh: '绝对压强（从真空算起，实验中的压强计显示的就是它），单位帕斯卡（Pa）；1 bar = 100 000 Pa', en: 'absolute pressure (measured from vacuum, which is also what the gauge in the lab shows) in pascal (Pa); 1 bar = 100,000 Pa' }],
      ['V', { de: 'Volumen in m³; 1 L = 0,001 m³', zh: '体积，单位 m³；1 L = 0.001 m³', en: 'volume in m³; 1 L = 0.001 m³' }],
      ['T', { de: 'absolute Temperatur in Kelvin (K)', zh: '热力学温度，单位开尔文（K）', en: 'absolute temperature in kelvin (K)' }],
      ['n', { de: 'Stoffmenge in mol', zh: '物质的量，单位 mol', en: 'amount of substance in mol' }],
      ['R', { de: 'universelle Gaskonstante, 8,314 J/(mol·K)', zh: '普适气体常量，8.314 J/(mol·K)', en: 'universal gas constant, 8.314 J/(mol·K)' }]
    ],
    example: {
      de: `Welchen Druck erwartest du bei **400 K** und **0,5 L**? Volumen umrechnen: 0,5 L = 0,0005 m³.

p = n · R · T / V = 0,040 mol · 8,314 J/(mol·K) · 400 K / 0,0005 m³ ≈ 266 000 Pa = **2,66 bar**.

In der Zusammenfassung der Lektion kannst du das prüfen: erst bei festem Volumen (1 L) 400 K einstellen, dann auf „Temperatur konstant“ umschalten und den Kolben auf 0,5 L schieben.

Warum stand bei 500 K und 1 L übrigens 1,66 bar und nicht 1,67 bar? Bei 300 K sind es genau genommen nur 0,998 bar, und 0,998 bar · 500 / 300 ≈ 1,66 bar.`,
      zh: `在 **400 K**、**0.5 L** 时，压强应该是多少？先换算体积：0.5 L = 0.0005 m³。

p = n · R · T / V = 0.040 mol × 8.314 J/(mol·K) × 400 K / 0.0005 m³ ≈ 266 000 Pa = **2.66 bar**。

在课程的“小结”那一步可以验证：先在体积固定（1 L）时调到 400 K，再切换到“温度不变”，把活塞推到 0.5 L。

顺便问一下：500 K、1 L 时为什么显示 1.66 bar，而不是 1.67 bar？因为 300 K 时的压强严格说来只有 0.998 bar，而 0.998 bar × 500 / 300 ≈ 1.66 bar。`,
      en: `What pressure do you expect at **400 K** and **0.5 L**? Convert the volume: 0.5 L = 0.0005 m³.

p = n · R · T / V = 0.040 mol × 8.314 J/(mol·K) × 400 K / 0.0005 m³ ≈ 266,000 Pa = **2.66 bar**.

You can check this in the summary step of the lesson: first set 400 K at fixed volume (1 L), then switch to "temperature constant" and push the piston to 0.5 L.

By the way, why did 500 K and 1 L show 1.66 bar and not 1.67 bar? Strictly, at 300 K it is only 0.998 bar, and 0.998 bar × 500 / 300 ≈ 1.66 bar.`
    },
    deeper: {
      de: 'Verlängert man die V-T-Gerade nach unten, trifft sie V = 0 bei T = 0 K. Ein echtes Gas kommt dort nie an: Stickstoff wird bei normalem Druck schon bei etwa 77 K flüssig. Der absolute Nullpunkt ist deshalb eine Verlängerung der Messgeraden, die für alle Gase (bei kleinem Druck) auf denselben Punkt zielt: −273,15 °C.',
      zh: '把 V-T 直线向下延长，它在 T = 0 K 处到达 V = 0。真实气体永远走不到那里：常压下氮气在大约 77 K 就液化了。所以绝对零度来自测量直线的延长线；对所有气体（在低压下），延长线都指向同一个点：−273.15 °C。',
      en: 'Extending the V-T line downwards, it reaches V = 0 at T = 0 K. A real gas never gets there: at normal pressure nitrogen already turns liquid at about 77 K. Absolute zero therefore comes from extending the measured line, which for all gases (at low pressure) points to the same spot: −273.15 °C.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zeigt das Prüfgerät am Reifen 2,0 bar, dann setze ich p = 2,0 bar in die Gasgleichung ein.“', zh: '“胎压表显示 2.0 bar，所以在气体方程里就代入 p = 2.0 bar。”', en: '"The tyre gauge reads 2.0 bar, so I put p = 2.0 bar into the gas equation."' },
      fix: {
        de: 'Ein Reifenprüfer zeigt den Überdruck gegenüber der Außenluft. In die Gasgesetze gehört der absolute Druck: Bei etwa 1 bar Luftdruck sind das rund 3,0 bar.',
        zh: '胎压表显示的是相对于外界空气的表压。气体定律里要用绝对压强：大气压约 1 bar 时，绝对压强大约是 3.0 bar。',
        en: 'A tyre gauge shows the gauge pressure, the excess over the surrounding air. The gas laws need the absolute pressure: with about 1 bar of air pressure that is roughly 3.0 bar.'
      }
    },
    {
      claim: { de: '„Von 20 °C auf 40 °C verdoppelt sich die Temperatur, also auch der Druck.“', zh: '“从 20 °C 到 40 °C，温度翻了一倍，所以压强也翻一倍。”', en: '"From 20 °C to 40 °C the temperature doubles, so the pressure does too."' },
      fix: {
        de: 'Proportional ist der Druck (bei festem Volumen) nur zur Kelvin-Temperatur. Aus 293 K werden 313 K, das sind nur etwa 7 % mehr.',
        zh: '（体积固定时）压强只与开尔文温度成正比。293 K 变成 313 K，只增加了大约 7%。',
        en: 'At fixed volume the pressure is proportional only to the kelvin temperature. 293 K becomes 313 K, only about 7% more.'
      }
    },
    {
      claim: { de: '„p · V bleibt bei einem Gas immer gleich.“', zh: '“气体的 p · V 永远不变。”', en: '"p · V always stays the same for a gas."' },
      fix: {
        de: 'Nur wenn Temperatur und Gasmenge gleich bleiben. Im Versuch mit festem Volumen blieb V gleich, p stieg – also wuchs auch p · V.',
        zh: '只有在温度和气体的量都不变时才成立。在体积固定的实验里，V 不变而 p 升高——所以 p · V 也变大了。',
        en: 'Only if the temperature and the amount of gas stay the same. In the fixed-volume experiment V stayed the same and p rose – so p · V grew too.'
      }
    },
    {
      claim: { de: '„Beim Erwärmen dehnen sich die Gasteilchen selbst aus.“', zh: '“加热时，是气体粒子本身膨胀了。”', en: '"On heating, the gas particles themselves expand."' },
      fix: {
        de: 'Die Teilchen bleiben gleich groß. Sie werden schneller, und dadurch vergrößern sich bei freiem Kolben die Abstände zwischen ihnen.',
        zh: '粒子的大小不变。它们运动得更快，因此在活塞自由时，粒子之间的距离变大了。',
        en: 'The particles stay the same size. They get faster, and so, with a free piston, the gaps between them grow.'
      }
    }
  ],
  life: {
    de: `**Tauchen:** In 10 m Wassertiefe ist der absolute Druck etwa doppelt so groß wie an der Oberfläche. Eine Luftblase, die von dort aufsteigt, hat oben bei gleicher Temperatur etwa das doppelte Volumen. Darum dürfen Taucher mit Pressluft beim Auftauchen nie die Luft anhalten.

**Spraydosen:** Die Dose ist starr, in der Sonne steigt der Druck. Enthält sie verflüssigtes Treibgas, steigt er sogar viel stärker als nach Amontons, weil zusätzlich Flüssigkeit verdampft. Deshalb steht auf den Dosen, dass man sie nicht über 50 °C erwärmen darf.

**Reifen:** Den Reifendruck prüft man am kalten Reifen, denn beim Fahren wird die Luft warm und der Druck höher.

**Heißluftballon:** Die Hülle ist unten offen. Die erhitzte Luft dehnt sich aus, ein Teil entweicht, die Füllung wird leichter als die gleich große Menge kalter Außenluft.

Wie schnell die Teilchen wirklich fliegen und wie daraus Druck entsteht, erfährst du als Nächstes in der Lektion „Kinetische Gastheorie“.`,
    zh: `**潜水：**水下 10 m 处的绝对压强大约是水面的两倍。从那里升起的气泡，若温度不变，到水面时体积大约变为两倍。所以使用压缩空气的潜水员在上浮时绝不能屏住呼吸。

**喷雾罐：**罐体是刚性的，在阳光下压强升高。如果里面装的是液化推进剂，压强升高得比查理定律预言的还要快得多，因为还有液体汽化。所以罐子上写着：不得受热超过 50 °C。

**轮胎：**胎压要在轮胎冷的时候检查，因为行驶时胎内空气变热，压强会升高。

**热气球：**球囊下方是敞开的。加热后的空气膨胀，一部分逸出，囊内的气体就比同样体积的外界冷空气轻。

粒子究竟飞得多快、压强怎样由此产生，你将在下一课“分子动理论”中看到。`,
    en: `**Diving:** at a depth of 10 m the absolute pressure is about twice that at the surface. An air bubble rising from there has about twice the volume at the top if its temperature stays the same. That is why divers breathing compressed air must never hold their breath while coming up.

**Spray cans:** the can is rigid, and in the sun the pressure rises. If it holds a liquefied propellant, the pressure rises even much faster than Amontons' law says, because more liquid evaporates. That is why the cans say not to heat them above 50 °C.

**Tyres:** tyre pressure is checked on cold tyres, because driving warms the air and raises the pressure.

**Hot-air balloon:** the envelope is open at the bottom. The heated air expands, some escapes, and the filling becomes lighter than the same volume of cold air outside.

How fast the particles really fly and how pressure arises from it is what you find out next in the lesson "Kinetic theory of gases".`
  },
  quiz: [
    {
      q: { de: 'Ein ideales Gas in einem Zylinder mit frei beweglichem Kolben (konstanter Druck) wird von 27 °C auf 327 °C erwärmt. Was passiert mit dem Volumen?', zh: '气缸中的理想气体，活塞可自由移动（压强不变），从 27 °C 加热到 327 °C。体积怎样变化？', en: 'An ideal gas in a cylinder with a freely moving piston (constant pressure) is heated from 27 °C to 327 °C. What happens to the volume?' },
      options: [
        { de: 'Es verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' },
        { de: 'Es wird etwa zwölfmal so groß.', zh: '变为大约十二倍。', en: 'It becomes about twelve times as large.' },
        { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Es halbiert sich.', zh: '变为一半。', en: 'It halves.' }
      ],
      answer: 0,
      explain: { de: 'In Kelvin: von 300 K auf 600 K. Bei konstantem Druck ist V proportional zu T, also doppeltes Volumen. „Zwölfmal“ entsteht, wenn man 327 durch 27 teilt.', zh: '换成开尔文：从 300 K 到 600 K。压强不变时 V 与 T 成正比，所以体积加倍。“十二倍”是用 327 除以 27 得出的错误结果。', en: 'In kelvin: from 300 K to 600 K. At constant pressure V is proportional to T, so the volume doubles. "Twelve times" comes from dividing 327 by 27.' }
    },
    {
      q: { de: 'Bei einer eingeschlossenen Menge eines idealen Gases wird das Volumen halbiert und die Kelvin-Temperatur verdoppelt. Der Druck …', zh: '一定量的封闭理想气体，体积减半，同时开尔文温度加倍。压强……', en: 'For an enclosed amount of an ideal gas the volume is halved and the kelvin temperature doubled. The pressure …' },
      options: [
        { de: 'wird viermal so groß.', zh: '变为四倍。', en: 'becomes four times as large.' },
        { de: 'wird doppelt so groß.', zh: '变为两倍。', en: 'doubles.' },
        { de: 'bleibt gleich.', zh: '不变。', en: 'stays the same.' }
      ],
      answer: 0,
      explain: { de: 'p = n · R · T / V: Das doppelte T verdoppelt p, das halbe V verdoppelt ihn noch einmal.', zh: 'p = n · R · T / V：T 加倍使 p 加倍，V 减半又使 p 再加倍。', en: 'p = n · R · T / V: doubling T doubles p, halving V doubles it again.' }
    },
    {
      q: { de: 'Ein eingeschlossenes Gas wird bei festem Volumen gekühlt und bleibt gasförmig. Warum sinkt der Druck?', zh: '一定量的封闭气体在体积固定时被冷却，并且始终是气态。压强为什么下降？', en: 'An enclosed gas is cooled at fixed volume and stays a gas. Why does the pressure drop?' },
      options: [
        { de: 'Die Teilchen sind langsamer: Sie stoßen seltener und schwächer gegen die Wände.', zh: '粒子变慢了：撞击器壁的次数更少、力度更弱。', en: 'The particles are slower: they hit the walls less often and more weakly.' },
        { de: 'Die Teilchen werden kleiner.', zh: '粒子变小了。', en: 'The particles get smaller.' },
        { de: 'Im Gefäß sind weniger Teilchen.', zh: '容器里的粒子变少了。', en: 'There are fewer particles in the container.' }
      ],
      answer: 0,
      explain: { de: 'Die Teilchenzahl und ihre Größe ändern sich nicht. Nur ihre Geschwindigkeit nimmt mit sinkender Temperatur ab.', zh: '粒子的数目和大小都没有变。只是温度降低时，它们的速率减小了。', en: 'The number of particles and their size do not change. Only their speed decreases as the temperature falls.' }
    }
  ],
  ledger: [
    { v: 2.00, calc: () => 0.040 * 8.314 * 300 / 0.0005 / 1e5, note: 'p at 300 K, 0.5 L in bar' },
    { v: 1.00, calc: () => 0.040 * 8.314 * 300 / 0.001 / 1e5, note: 'p at 300 K, 1 L' },
    { v: 0.67, calc: () => 0.040 * 8.314 * 300 / 0.0015 / 1e5, note: 'p at 300 K, 1.5 L' },
    { v: 0.50, calc: () => 0.040 * 8.314 * 300 / 0.002 / 1e5, note: 'p at 300 K, 2 L' },
    { v: 0.67, calc: () => 200 / 300, note: 'V at 200 K, free piston, L' },
    { v: 1.33, calc: () => 400 / 300, note: 'V at 400 K' },
    { v: 1.67, calc: () => 500 / 300, note: 'V at 500 K' },
    { v: 3.33, calc: () => 1 / 300 * 1000, note: 'V/T in mL/K' },
    { v: 0.67, calc: () => 0.040 * 8.314 * 200 / 0.001 / 1e5, note: 'p at 200 K, 1 L' },
    { v: 1.33, calc: () => 0.040 * 8.314 * 400 / 0.001 / 1e5, note: 'p at 400 K, 1 L' },
    { v: 1.66, calc: () => 0.040 * 8.314 * 500 / 0.001 / 1e5, note: 'p at 500 K, 1 L' },
    { v: 3.33, calc: () => 0.040 * 8.314 / 0.001 / 100, note: 'p/T in mbar/K' },
    { v: 266000, calc: () => 0.040 * 8.314 * 400 / 0.0005, approx: true, note: 'p at 400 K, 0.5 L in Pa' },
    { v: 2.66, calc: () => 0.040 * 8.314 * 400 / 0.0005 / 1e5, note: 'same in bar' },
    { v: 0.998, calc: () => 0.040 * 8.314 * 300 / 0.001 / 1e5, note: 'unrounded p at 300 K' },
    { v: 3.0, calc: () => 2.0 + 1.0, note: 'tyre: gauge 2.0 bar + about 1 bar air pressure' },
    { v: 293, calc: () => 20 + 273, note: '20 °C in K' },
    { v: 313, calc: () => 40 + 273, note: '40 °C in K' },
    { v: 7, calc: () => (313 / 293 - 1) * 100, approx: true, note: 'percent increase' }
  ]
});
