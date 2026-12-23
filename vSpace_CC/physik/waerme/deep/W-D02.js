/* W-D02 · Wissen: Kinetische Gastheorie / 分子动理论 / Kinetic theory of gases */
Lab.deep({
  id: 'W-D02',
  lead: {
    de: 'Ein Gas besteht aus sehr vielen winzigen Teilchen, die ungeordnet umherfliegen. Ihre Stöße gegen die Wände ergeben den [[druck|Druck]], und die mittlere Bewegungsenergie ihrer Fortbewegung legt die [[absolute_temperatur|absolute Temperatur]] fest. So werden aus Gasgesetzen Aussagen über bewegte Teilchen.',
    zh: '气体由数量极多、做无规则飞行的微小粒子组成。它们对器壁的撞击形成了[[druck|压强]]，它们的平均平动动能决定了[[absolute_temperatur|热力学温度]]。这样，气体定律就变成了关于运动粒子的结论。',
    en: 'A gas consists of a huge number of tiny particles flying about at random. Their collisions with the walls make up the [[druck|pressure]], and their mean translational kinetic energy fixes the [[absolute_temperatur|absolute temperature]]. In this way gas laws become statements about moving particles.'
  },
  seen: {
    de: `Im Zylinder war Stickstoff bei festem Volumen 1 L eingeschlossen. Du hast nacheinander 200 K, 300 K, 400 K und 500 K eingestellt und jedes Mal „Messwerte eintragen“ gedrückt. Die blauen Teilchen flogen bei höherer Temperatur sichtbar schneller. Angezeigt wurde v<sub>rms</sub>, die quadratisch gemittelte Geschwindigkeit: die Wurzel aus dem Mittelwert von v². Das Bild zeigt nur 70 Teilchen als Stellvertreter; wirklich sind es rund 2,4 · 10²².

<table><tr><th>T</th><th>v<sub>rms</sub></th><th>v² / T</th><th>p</th></tr><tr><td>200 K</td><td>422 m/s</td><td>891 m²/(s²·K)</td><td>0,67 bar</td></tr><tr><td>300 K</td><td>517 m/s</td><td>891 m²/(s²·K)</td><td>1,00 bar</td></tr><tr><td>400 K</td><td>597 m/s</td><td>891 m²/(s²·K)</td><td>1,33 bar</td></tr><tr><td>500 K</td><td>667 m/s</td><td>891 m²/(s²·K)</td><td>1,66 bar</td></tr></table>

Von 200 K auf 400 K verdoppelt sich T, v<sub>rms</sub> wächst aber nur von 422 auf 597 m/s, also etwa um den Faktor 1,41 = √2. Der Quotient v² / T bleibt gleich.

Danach hast du bei 300 K den Kolben bewegt. Bei 1 L zeigte das Manometer 1,00 bar, bei 0,5 L waren es 2,00 bar. v<sub>rms</sub> blieb in beiden Fällen 517 m/s. Das ist das Gesetz von Boyle-Mariotte, diesmal aus dem Teilchenbild verstanden: halber Raum, gleich schnelle Teilchen, pro Sekunde doppelt so viele Stöße auf jedes Wandstück.`,
    zh: `气缸中封闭着氮气，体积固定为 1 L。你依次调到 200 K、300 K、400 K 和 500 K，每次按下“记录这组数据”。温度越高，蓝色粒子飞得越快，肉眼可见。读数 v<sub>rms</sub> 是方均根速率，即 v² 平均值的平方根。画面中只画了 70 个粒子作代表，实际约有 2.4 × 10²² 个。

<table><tr><th>T</th><th>v<sub>rms</sub></th><th>v² / T</th><th>p</th></tr><tr><td>200 K</td><td>422 m/s</td><td>891 m²/(s²·K)</td><td>0.67 bar</td></tr><tr><td>300 K</td><td>517 m/s</td><td>891 m²/(s²·K)</td><td>1.00 bar</td></tr><tr><td>400 K</td><td>597 m/s</td><td>891 m²/(s²·K)</td><td>1.33 bar</td></tr><tr><td>500 K</td><td>667 m/s</td><td>891 m²/(s²·K)</td><td>1.66 bar</td></tr></table>

从 200 K 到 400 K，T 变为两倍，v<sub>rms</sub> 却只从 422 m/s 增大到 597 m/s，约为 1.41 = √2 倍。比值 v² / T 保持不变。

接着你在 300 K 下移动活塞：体积 1 L 时压强表显示 1.00 bar，0.5 L 时为 2.00 bar。两种情况下 v<sub>rms</sub> 都是 517 m/s。这就是玻意耳定律，这一次是从粒子图像来理解的：空间减半，粒子快慢不变，器壁每一小块每秒受到的撞击次数加倍。`,
    en: `Nitrogen was enclosed in the cylinder at a fixed volume of 1 L. You set 200 K, 300 K, 400 K and 500 K one after another and pressed "Record values" each time. At higher temperature the blue particles visibly flew faster. The value shown was v<sub>rms</sub>, the rms speed: the square root of the mean of v². The picture shows only 70 particles as stand-ins; in reality there are about 2.4 × 10²².

<table><tr><th>T</th><th>v<sub>rms</sub></th><th>v² / T</th><th>p</th></tr><tr><td>200 K</td><td>422 m/s</td><td>891 m²/(s²·K)</td><td>0.67 bar</td></tr><tr><td>300 K</td><td>517 m/s</td><td>891 m²/(s²·K)</td><td>1.00 bar</td></tr><tr><td>400 K</td><td>597 m/s</td><td>891 m²/(s²·K)</td><td>1.33 bar</td></tr><tr><td>500 K</td><td>667 m/s</td><td>891 m²/(s²·K)</td><td>1.66 bar</td></tr></table>

From 200 K to 400 K, T doubles, but v<sub>rms</sub> grows only from 422 to 597 m/s, a factor of about 1.41 = √2. The quotient v² / T stays the same.

Then you moved the piston at 300 K. At 1 L the gauge showed 1.00 bar, at 0.5 L it was 2.00 bar. v<sub>rms</sub> stayed 517 m/s in both cases. This is Boyle's law, now understood from the particle picture: half the space, equally fast particles, twice as many hits per second on every part of the wall.`
  },
  why: {
    de: `Im [[teilchenmodell|Teilchenmodell]] eines idealen Gases sind die Teilchen winzig gegenüber ihren Abständen, ziehen sich nicht an und stoßen elastisch. Daraus lässt sich der Druck berechnen.

**Ein Teilchen, eine Wand.** In einem Quader der Länge L fliegt ein Teilchen auf eine glatte Wand zu; v<sub>x</sub> ist die Geschwindigkeitskomponente senkrecht zu dieser Wand. Es prallt ab, v<sub>x</sub> kehrt sich um. Sein [[impuls|Impuls]] ändert sich um 2 m v<sub>x</sub>, und diesen Betrag nimmt die Wand auf.

**Wie oft?** Bis zur nächsten Berührung derselben Wand legt es die Strecke 2 L zurück und braucht dafür Δt = 2 L / v<sub>x</sub>. Die mittlere Kraft ist F = 2 m v<sub>x</sub> / Δt = m v<sub>x</sub>² / L.

**Viele Teilchen.** Für N Teilchen addiert man: F = N m ⟨v<sub>x</sub>²⟩ / L, wobei ⟨ ⟩ den Mittelwert bedeutet. Keine Raumrichtung ist bevorzugt, also ist ⟨v<sub>x</sub>²⟩ = ⅓ ⟨v²⟩. Teilt man durch die Wandfläche A und beachtet A · L = V, folgt p = ⅓ (N / V) m ⟨v²⟩. Die Wurzel aus ⟨v²⟩ heißt v<sub>rms</sub>.

Stell dir Hagel auf einem Blechdach vor: Jedes Korn gibt nur einen kurzen Schlag, sehr viele Körner zusammen drücken scheinbar gleichmäßig. Halbiert man das Volumen bei gleicher Temperatur, sind doppelt so viele Teilchen in jedem Liter, und jedes Wandstück wird doppelt so oft getroffen. Erhöht man die Temperatur, kommen die Stöße häufiger **und** jeder ist heftiger. Darum steckt im Ergebnis das Quadrat der Geschwindigkeit.`,
    zh: `在理想气体的[[teilchenmodell|粒子模型]]中，粒子的大小远小于它们之间的距离，彼此不吸引，碰撞是弹性的。由此可以算出压强。

**一个粒子，一面器壁。** 在长为 L 的长方体中，一个粒子飞向一面光滑的器壁，v<sub>x</sub> 是垂直于这面器壁的速度分量。它反弹回来，v<sub>x</sub> 反向。它的[[impuls|动量]]改变了 2 m v<sub>x</sub>，器壁得到同样大小的动量。

**多久撞一次？** 到下一次撞上同一面器壁，它要走 2 L 的路程，用时 Δt = 2 L / v<sub>x</sub>。平均作用力为 F = 2 m v<sub>x</sub> / Δt = m v<sub>x</sub>² / L。

**很多粒子。** 对 N 个粒子求和：F = N m ⟨v<sub>x</sub>²⟩ / L，其中 ⟨ ⟩ 表示平均值。没有哪个空间方向特殊，所以 ⟨v<sub>x</sub>²⟩ = ⅓ ⟨v²⟩。除以器壁面积 A，并注意 A · L = V，就得到 p = ⅓ (N / V) m ⟨v²⟩。⟨v²⟩ 的平方根叫做 v<sub>rms</sub>。

想象冰雹打在铁皮屋顶上：每一粒只敲一下，无数粒合起来就好像在均匀地压着屋顶。温度不变时把体积减半，每升里的粒子数加倍，器壁每一小块被撞击的次数就加倍。温度升高，撞击更频繁，**而且**每一次更猛烈。所以结果里出现的是速度的平方。`,
    en: `In the [[teilchenmodell|particle model]] of an ideal gas the particles are tiny compared with their spacing, do not attract each other and collide elastically. From this the pressure can be calculated.

**One particle, one wall.** In a box of length L a particle flies towards a smooth wall; v<sub>x</sub> is its velocity component perpendicular to that wall. It bounces off and v<sub>x</sub> reverses. Its [[impuls|momentum]] changes by 2 m v<sub>x</sub>, and the wall takes up this amount.

**How often?** Before it touches the same wall again it covers the distance 2 L, which takes Δt = 2 L / v<sub>x</sub>. The mean force is F = 2 m v<sub>x</sub> / Δt = m v<sub>x</sub>² / L.

**Many particles.** For N particles you add up: F = N m ⟨v<sub>x</sub>²⟩ / L, where ⟨ ⟩ means the average. No direction in space is preferred, so ⟨v<sub>x</sub>²⟩ = ⅓ ⟨v²⟩. Dividing by the wall area A and using A · L = V gives p = ⅓ (N / V) m ⟨v²⟩. The square root of ⟨v²⟩ is called v<sub>rms</sub>.

Picture hail on a tin roof: each stone gives only a brief knock, but very many together seem to press evenly. Halve the volume at the same temperature and there are twice as many particles in every litre, so every part of the wall is hit twice as often. Raise the temperature and the hits come more often **and** each is harder. That is why the square of the speed appears in the result.`
  },
  formula: {
    intro: {
      de: 'Setzt man die Grundgleichung p · V = ⅓ N m v²<sub>rms</sub> mit der Gasgleichung p · V = N · k · T gleich (k: [[boltzmann]]), erhält man den Zusammenhang zwischen Teilchenbewegung und Temperatur.',
      zh: '把基本方程 p · V = ⅓ N m v²<sub>rms</sub> 与气体状态方程 p · V = N · k · T（k 为[[boltzmann]]）联立，就得到粒子运动与温度的关系。',
      en: 'Equating the basic equation p · V = ⅓ N m v²<sub>rms</sub> with the gas law p · V = N · k · T (k: [[boltzmann]]) gives the link between particle motion and temperature.'
    },
    eq: { de: '½ · m · v²_rms = ³⁄₂ · k · T,  also  v_rms = √(3 · k · T / m)', zh: '½ · m · v²_rms = ³⁄₂ · k · T，即  v_rms = √(3 · k · T / m)', en: '½ · m · v²_rms = ³⁄₂ · k · T,  so  v_rms = √(3 · k · T / m)' },
    read: {
      de: 'Ein halb m mal v-rms-Quadrat gleich drei halbe k mal T.',
      zh: '二分之一 m 乘 v-rms 的平方，等于二分之三 k 乘 T。',
      en: 'One half m times v-rms squared equals three halves k times T.'
    },
    symbols: [
      ['m', { de: 'Masse eines Teilchens (N₂: 4,65 · 10⁻²⁶ kg), in kg', zh: '一个粒子的质量（N₂：4.65 × 10⁻²⁶ kg），单位 kg', en: 'mass of one particle (N₂: 4.65 × 10⁻²⁶ kg), in kg' }],
      ['v_rms', { de: 'Wurzel aus dem Mittelwert von v², in m/s', zh: 'v² 平均值的平方根，单位 m/s', en: 'square root of the mean of v², in m/s' }],
      ['k', { de: 'Boltzmann-Konstante 1,38 · 10⁻²³ J/K', zh: '玻尔兹曼常量 1.38 × 10⁻²³ J/K', en: 'Boltzmann constant 1.38 × 10⁻²³ J/K' }],
      ['T', { de: 'absolute Temperatur, in K', zh: '热力学温度，单位 K', en: 'absolute temperature, in K' }],
    ],
    example: {
      de: `Stickstoff bei 300 K: v<sub>rms</sub> = √(3 · 1,38 · 10⁻²³ J/K · 300 K / 4,65 · 10⁻²⁶ kg) ≈ 517 m/s.

Die mittlere Bewegungsenergie der Fortbewegung (Translation) eines Teilchens ist ³⁄₂ · k · T ≈ 6,2 · 10⁻²¹ J. Bei 1 L sind rund 2,4 · 10²² Moleküle im Zylinder, und p = ⅓ · (N / V) · m · v²<sub>rms</sub> ergibt etwa 1,00 bar, genau die Anzeige des Manometers.`,
      zh: `300 K 的氮气：v<sub>rms</sub> = √(3 × 1.38 × 10⁻²³ J/K × 300 K / 4.65 × 10⁻²⁶ kg) ≈ 517 m/s。

一个粒子的平均平动动能是 ³⁄₂ · k · T ≈ 6.2 × 10⁻²¹ J。体积 1 L 时气缸中约有 2.4 × 10²² 个分子，由 p = ⅓ · (N / V) · m · v²<sub>rms</sub> 算出约 1.00 bar，正是压强表的读数。`,
      en: `Nitrogen at 300 K: v<sub>rms</sub> = √(3 × 1.38 × 10⁻²³ J/K × 300 K / 4.65 × 10⁻²⁶ kg) ≈ 517 m/s.

The mean translational kinetic energy of one particle is ³⁄₂ · k · T ≈ 6.2 × 10⁻²¹ J. At 1 L there are about 2.4 × 10²² molecules in the cylinder, and p = ⅓ · (N / V) · m · v²<sub>rms</sub> gives about 1.00 bar, exactly what the gauge shows.`
    },
    deeper: {
      de: 'Genau genommen ist ³⁄₂ k T die mittlere Energie der **Fortbewegung** (Translation). Ein Stickstoffmolekül rotiert außerdem, was bei Zimmertemperatur im Mittel weitere k T ausmacht. Für den Druck zählt nur die Fortbewegung. Außerdem haben nicht alle Teilchen dieselbe Geschwindigkeit: Sie sind breit verteilt (Maxwell-Boltzmann-Verteilung), und die Stöße untereinander mischen diese Werte ständig neu.',
      zh: '严格地说，³⁄₂ k T 是**平动**的平均动能。氮气分子还会转动，室温下平均还有 k T 的转动能量。只有平动对压强有贡献。另外，并非所有粒子速率都相同：速率分布很宽（麦克斯韦-玻尔兹曼分布），粒子间的碰撞不断重新分配这些数值。',
      en: 'Strictly speaking, ³⁄₂ k T is the mean energy of **translation**. A nitrogen molecule also rotates, which at room temperature adds another k T on average. Only the translation counts for the pressure. Also, not all particles have the same speed: the speeds are widely spread (Maxwell–Boltzmann distribution), and collisions between particles keep reshuffling them.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei doppelter Temperatur fliegen die Teilchen doppelt so schnell.“', zh: '“温度加倍，粒子速度就加倍。”', en: '"At twice the temperature the particles fly twice as fast."' },
      fix: { de: 'Proportional zu T ist die mittlere Translationsenergie, also der Mittelwert von v². Die Geschwindigkeit v<sub>rms</sub> wächst nur mit √T: von 200 K auf 400 K von 422 auf 597 m/s. Das gilt für die Kelvinskala, nicht für Grad Celsius.', zh: '与 T 成正比的是平均平动动能，也就是 v² 的平均值。速率 v<sub>rms</sub> 只按 √T 增大：从 200 K 到 400 K，由 422 m/s 增到 597 m/s。这里的温度是热力学温度，不是摄氏温度。', en: 'What is proportional to T is the mean translational kinetic energy, that is, the mean of v². The speed v<sub>rms</sub> grows only with √T: from 200 K to 400 K it goes from 422 to 597 m/s. This holds on the kelvin scale, not in degrees Celsius.' }
    },
    {
      claim: { de: '„Alle Teilchen sind genau 517 m/s schnell.“', zh: '“所有粒子的速度都恰好是 517 m/s。”', en: '"All particles move at exactly 517 m/s."' },
      fix: { de: 'v<sub>rms</sub> ist nur ein bestimmter Mittelwert. Manche Teilchen sind fast in Ruhe, andere viel schneller, und jeder Stoß ändert die einzelnen Geschwindigkeiten. Bei Stickstoff von 300 K ist die häufigste Geschwindigkeit etwa 422 m/s, der gewöhnliche Durchschnitt etwa 476 m/s und v<sub>rms</sub> etwa 517 m/s. Weil beim Quadrieren schnelle Teilchen stärker zählen, liegt v<sub>rms</sub> am höchsten.', zh: 'v<sub>rms</sub> 只是某一种平均值。有的粒子几乎静止，有的快得多，每次碰撞都会改变单个粒子的速度。300 K 的氮气中，最概然速率约为 422 m/s，通常的平均速率约为 476 m/s，v<sub>rms</sub> 约为 517 m/s。平方时快粒子所占分量更大，所以 v<sub>rms</sub> 最大。', en: 'v<sub>rms</sub> is only one particular kind of average. Some particles are almost at rest, others much faster, and every collision changes the individual speeds. In nitrogen at 300 K the most probable speed is about 422 m/s, the ordinary mean speed about 476 m/s and v<sub>rms</sub> about 517 m/s. Squaring gives fast particles more weight, so v<sub>rms</sub> is the highest.' }
    },
    {
      claim: { de: '„Beim Zusammendrücken werden die Teilchen schneller, deshalb steigt der Druck.“', zh: '“压缩时粒子变快了，所以压强升高。”', en: '"Compression makes the particles faster, so the pressure rises."' },
      fix: { de: 'Bei konstanter Temperatur bleibt v<sub>rms</sub> gleich. Der Druck steigt, weil die Wände öfter getroffen werden. Anders ist es, wenn die Wärme nicht entweichen kann, etwa bei sehr schnellem Zusammendrücken: Dann gibt der bewegte Kolben den Teilchen Energie, und das Gas erwärmt sich zusätzlich.', zh: '温度不变时 v<sub>rms</sub> 不变。压强升高是因为器壁被撞击得更频繁。如果热量来不及散出（例如极快地压缩），情况就不同了：运动的活塞把能量传给粒子，气体还会升温。', en: 'At constant temperature v<sub>rms</sub> stays the same. The pressure rises because the walls are hit more often. It is different if the heat cannot escape, as in very fast compression: then the moving piston gives energy to the particles and the gas also warms up.' }
    },
    {
      claim: { de: '„Bei gleicher Temperatur sind alle Gasteilchen gleich schnell, egal welches Gas.“', zh: '“温度相同时，不论哪种气体，粒子都一样快。”', en: '"At the same temperature all gas particles are equally fast, whatever the gas."' },
      fix: { de: 'Gleich ist die mittlere Translationsenergie ³⁄₂ k T, nicht die Geschwindigkeit. Leichte Teilchen müssen für dieselbe Energie schneller sein: Wasserstoffmoleküle (2 u) haben ein 4-mal so großes v<sub>rms</sub> wie Sauerstoffmoleküle (32 u).', zh: '相同的是平均平动动能 ³⁄₂ k T，而不是速率。轻的粒子要有同样的能量就必须更快：氢分子（2 u）的 v<sub>rms</sub> 是氧分子（32 u）的 4 倍。', en: 'What is equal is the mean translational energy ³⁄₂ k T, not the speed. Light particles must be faster to have the same energy: hydrogen molecules (2 u) have 4 times the v<sub>rms</sub> of oxygen molecules (32 u).' }
    }
  ],
  life: {
    de: `**Reifendruck:** Nach längerer Fahrt sind die Reifen warm. Bei fast gleichem Volumen ist der Druck dann höher, weil die Luftteilchen öfter und heftiger gegen die Innenwand stoßen. Deshalb misst man am kalten Reifen.

**Spraydosen** dürfen nicht stark erhitzt werden: Im geschlossenen Gefäß steigt der Druck, und die Dose kann platzen.

**Thermoskanne:** Zwischen den Wänden ist fast alle Luft entfernt. Wo kaum Teilchen sind, kann kaum Bewegungsenergie durch Stöße weitergegeben werden. Gegen Wärmestrahlung hilft zusätzlich die Verspiegelung.

**Schall in Gasen:** Eine Schallwelle wird von den Stößen der Teilchen weitergereicht. Darum ist die Schallgeschwindigkeit ähnlich groß wie die Teilchengeschwindigkeit, aber kleiner: In Luft von 20 °C sind es etwa 343 m/s, während v<sub>rms</sub> rund 500 m/s beträgt. Beide wachsen mit √T.

Wie Wärme und Arbeit die innere Energie eines Gases ändern, beschreibt die nächste Lektion „Hauptsätze der Thermodynamik“.`,
    zh: `**胎压：**长时间行驶后轮胎变热。轮胎体积几乎不变，空气粒子撞击内壁更频繁、更猛烈，胎压因此升高。所以胎压要在轮胎冷的时候测量。

**喷雾罐**不能强烈受热：在密闭容器中压强会升高，罐体可能爆裂。

**保温瓶：**两层瓶壁之间的空气几乎被抽光。粒子很少的地方，很难靠碰撞传递动能。另外，瓶壁上的镀银层用来减少热辐射。

**气体中的声音：**声波靠粒子之间的碰撞传递。所以声速与粒子速率大小相近，但要小一些：20 °C 的空气中声速约 343 m/s，而 v<sub>rms</sub> 约为 500 m/s。两者都随 √T 增大。

热和功怎样改变气体的内能，下一课“热力学定律”会讲到。`,
    en: `**Tyre pressure:** after a long drive the tyres are warm. Their volume is almost unchanged, so the pressure is higher because the air particles hit the inside more often and harder. That is why you check it on cold tyres.

**Spray cans** must not be heated strongly: in a closed container the pressure rises and the can may burst.

**Vacuum flask:** almost all the air between the walls has been removed. Where there are hardly any particles, hardly any kinetic energy can be passed on by collisions. In addition, the silvered walls reduce thermal radiation.

**Sound in gases:** a sound wave is passed on by the collisions of the particles. That is why the speed of sound is similar in size to the particle speed, but smaller: in air at 20 °C it is about 343 m/s, while v<sub>rms</sub> is around 500 m/s. Both grow with √T.

How heat and work change the internal energy of a gas is described in the next lesson, "Laws of thermodynamics".`
  },
  quiz: [
    {
      q: { de: 'In einem starren Gefäß wird die Teilchenzahl verdoppelt, Teilchenart und Temperatur bleiben gleich. Was passiert mit Druck und v_rms eines idealen Gases?', zh: '在刚性容器中把粒子数加倍，粒子种类和温度不变。理想气体的压强和 v_rms 怎样变化？', en: 'In a rigid container the number of particles is doubled, with the same kind of particle and the same temperature. What happens to the pressure and v_rms of an ideal gas?' },
      options: [
        { de: 'Der Druck verdoppelt sich, v_rms bleibt gleich.', zh: '压强加倍，v_rms 不变。', en: 'The pressure doubles, v_rms stays the same.' },
        { de: 'Beide verdoppeln sich.', zh: '两者都加倍。', en: 'Both double.' },
        { de: 'Der Druck bleibt gleich, v_rms halbiert sich.', zh: '压强不变，v_rms 减半。', en: 'The pressure stays the same, v_rms is halved.' }
      ],
      answer: 0,
      explain: { de: 'v_rms hängt nur von T und m ab. In p = ⅓ (N/V) m v² verdoppelt sich N/V, also auch p.', zh: 'v_rms 只取决于 T 和 m。在 p = ⅓ (N/V) m v² 中 N/V 加倍，所以 p 也加倍。', en: 'v_rms depends only on T and m. In p = ⅓ (N/V) m v² the ratio N/V doubles, and so does p.' }
    },
    {
      q: { de: 'Warum steht in p = ⅓ (N/V) m v² der Faktor ⅓?', zh: '为什么 p = ⅓ (N/V) m v² 中有因子 ⅓？', en: 'Why is there a factor ⅓ in p = ⅓ (N/V) m v²?' },
      options: [
        { de: 'Von den drei Raumrichtungen trägt im Mittel jede gleich viel zu v² bei, eine Wand „spürt“ nur die senkrechte.', zh: '三个空间方向对 v² 的平均贡献相同，而一面器壁只“感受到”与它垂直的那个方向。', en: 'Each of the three directions in space contributes equally to v² on average, and a wall "feels" only the perpendicular one.' },
        { de: 'Nur jedes dritte Teilchen bewegt sich.', zh: '只有三分之一的粒子在运动。', en: 'Only every third particle moves.' },
        { de: 'Zwei Drittel des Impulses gehen bei jedem Stoß verloren.', zh: '每次碰撞都损失三分之二的动量。', en: 'Two thirds of the momentum are lost in each collision.' }
      ],
      answer: 0,
      explain: { de: 'v² = v_x² + v_y² + v_z², und die drei Mittelwerte sind gleich groß. Deshalb ist ⟨v_x²⟩ = ⅓ ⟨v²⟩.', zh: 'v² = v_x² + v_y² + v_z²，三个分量的平均值相等，所以 ⟨v_x²⟩ = ⅓ ⟨v²⟩。', en: 'v² = v_x² + v_y² + v_z², and the three averages are equal. Hence ⟨v_x²⟩ = ⅓ ⟨v²⟩.' }
    },
    {
      q: { de: 'Ein ideales Gas wird von 300 K auf 1200 K erwärmt. Um welchen Faktor ändert sich die mittlere Translationsenergie eines Teilchens?', zh: '理想气体从 300 K 加热到 1200 K。一个粒子的平均平动动能变为原来的多少倍？', en: 'An ideal gas is heated from 300 K to 1200 K. By what factor does the mean translational energy of a particle change?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '2', zh: '2', en: '2' },
        { de: '16', zh: '16', en: '16' }
      ],
      answer: 0,
      explain: { de: 'Die Energie ³⁄₂ k T ist proportional zu T: 1200 K / 300 K = 4. Die Geschwindigkeit v_rms verdoppelt sich dabei nur.', zh: '能量 ³⁄₂ k T 与 T 成正比：1200 K / 300 K = 4。而速度 v_rms 只变为两倍。', en: 'The energy ³⁄₂ k T is proportional to T: 1200 K / 300 K = 4. The speed v_rms only doubles.' }
    }
  ],
  ledger: [
    { v: 2.4e22, calc: () => Math.round(0.040 * 6.02214e23 / 1e21) * 1e21, note: 'number of molecules, n = 0.040 mol' },
    { v: 422, calc: () => Math.sqrt(3 * 1.380649e-23 * 200 / 4.65e-26), note: 'v_rms 200 K (m/s)' },
    { v: 517, calc: () => Math.sqrt(3 * 1.380649e-23 * 300 / 4.65e-26), note: 'v_rms 300 K (m/s)' },
    { v: 597, calc: () => Math.sqrt(3 * 1.380649e-23 * 400 / 4.65e-26), note: 'v_rms 400 K (m/s)' },
    { v: 667, calc: () => Math.sqrt(3 * 1.380649e-23 * 500 / 4.65e-26), note: 'v_rms 500 K (m/s)' },
    { v: 891, calc: () => 3 * 1.380649e-23 / 4.65e-26, note: 'v²/T (m²/(s²·K))' },
    { v: 0.67, calc: () => 0.040 * 8.314 * 200 / 0.001 / 1e5, note: 'p 200 K, 1 L (bar)' },
    { v: 1.00, calc: () => 0.040 * 8.314 * 300 / 0.001 / 1e5, note: 'p 300 K, 1 L (bar)' },
    { v: 1.33, calc: () => 0.040 * 8.314 * 400 / 0.001 / 1e5, note: 'p 400 K, 1 L (bar)' },
    { v: 1.66, calc: () => 0.040 * 8.314 * 500 / 0.001 / 1e5, note: 'p 500 K, 1 L (bar)' },
    { v: 2.00, calc: () => 0.040 * 8.314 * 300 / 0.0005 / 1e5, note: 'p 300 K, 0.5 L (bar)' },
    { v: 1.41, calc: () => Math.sqrt(400 / 200), note: 'ratio v_rms 400 K / 200 K' },
    { v: 6.2e-21, calc: () => 1.5 * 1.380649e-23 * 300, note: 'mean translational energy at 300 K (J)' },
    { v: 422, calc: () => Math.sqrt(2 * 1.380649e-23 * 300 / 4.65e-26), note: 'most probable speed 300 K (m/s)' },
    { v: 476, calc: () => Math.sqrt(8 * 1.380649e-23 * 300 / (Math.PI * 4.65e-26)), note: 'mean speed 300 K (m/s)' },
    { v: 4, calc: () => Math.sqrt(32 / 2), note: 'v_rms ratio H2 / O2' },
    { v: 500, calc: () => Math.round(Math.sqrt(3 * 8.314 * 293.15 / 0.02897) / 10) * 10, note: 'v_rms of air at 20 °C, rounded (m/s)' }
  ]
});
