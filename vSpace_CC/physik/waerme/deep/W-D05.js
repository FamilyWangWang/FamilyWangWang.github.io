/* W-D05 · Wissen: Die Zustandsfläche des idealen Gases / 理想气体的状态曲面 / The state surface of the ideal gas */
Lab.deep({
  id: 'W-D05',
  lead: {
    de: 'Druck p, Volumen V und Temperatur T eines Gases sind nicht unabhängig: Sind bei fester Gasmenge zwei davon gewählt, liegt die dritte fest. Für ein [[ideales_gas]] bilden alle möglichen Zustände deshalb eine **Fläche** im Raum – und die bekannten Gasgesetze sind Schnitte durch diese Fläche.',
    zh: '气体的压强 p、体积 V 和温度 T 并不是互相独立的：气体的量一定时，选定其中两个，第三个就确定了。因此[[ideales_gas]]的所有可能状态构成空间中的一个**曲面**——我们熟悉的气体定律都是这个曲面的截线。',
    en: 'Pressure p, volume V and temperature T of a gas are not independent: for a fixed amount of gas, once two are chosen, the third is fixed. So all possible states of an [[ideales_gas]] form a **surface** in space – and the familiar gas laws are sections through that surface.'
  },
  seen: {
    de: `Im Raum siehst du drei Achsen: V nach rechts, T nach hinten, p nach oben. Dazwischen spannt sich eine gekrümmte Fläche für 0,04 mol Luft. Der rote Punkt ist der augenblickliche Zustand. Am Start, bei V = 1,00 L und T = 300 K, zeigt das Labor p = 0,998 bar, also fast genau 1 bar.

Dann hast du die Temperatur fest gelassen und das Volumen geändert. Bei 300 K zeigt das Labor zum Beispiel:

<table><tr><th>V</th><th>T</th><th>p</th></tr><tr><td>0,50 L</td><td>300 K</td><td>1,995 bar</td></tr><tr><td>1,00 L</td><td>300 K</td><td>0,998 bar</td></tr><tr><td>2,00 L</td><td>300 K</td><td>0,499 bar</td></tr></table>

Halbes Volumen gibt doppelten Druck (gerundet 2 bar), doppeltes Volumen den halben.

Danach hast du unter **Zustandsänderung durch den Punkt** Linien auf die Fläche gezeichnet. „isotherm“ (rot) ist gekrümmt und liegt bei höherer Temperatur weiter oben: Bei 1,00 L steigt der Druck von 0,998 bar bei 300 K auf 1,995 bar bei 600 K. „isobar“ (blau) und „isochor“ (grün) sind gerade Linien.

In jeder Anzeige stand außerdem p·V / T = 0,3326 J/K – an jedem Punkt der Fläche dieselbe Zahl.

Auch deine Vorhersage zur Isobare lässt sich nachprüfen: Stellst du 1,00 L und 300 K ein und danach 2,00 L und 600 K, zeigt das Labor beide Male 0,998 bar. Bei festem Druck gehört zur doppelten Temperatur also das doppelte Volumen. Beim Wechsel zwischen den Punkten wandert der rote Punkt immer nur auf der Fläche, nie daneben.`,
    zh: `空间里有三条坐标轴：V 向右，T 向后，p 向上。其间展开着一个弯曲的曲面，它属于 0.04 mol 空气。红点是当前状态。开始时 V = 1.00 L、T = 300 K，实验室显示 p = 0.998 bar，几乎正好是 1 bar。

接着你保持温度不变，只改变体积。在 300 K 时，实验室的显示例如：

<table><tr><th>V</th><th>T</th><th>p</th></tr><tr><td>0.50 L</td><td>300 K</td><td>1.995 bar</td></tr><tr><td>1.00 L</td><td>300 K</td><td>0.998 bar</td></tr><tr><td>2.00 L</td><td>300 K</td><td>0.499 bar</td></tr></table>

体积减半，压强加倍（约 2 bar）；体积加倍，压强减半。

然后你在**通过该点的状态变化**里在曲面上画线。“等温”线（红色）是弯的，温度越高位置越靠上：在 1.00 L 处，压强从 300 K 时的 0.998 bar 升到 600 K 时的 1.995 bar。“等压”线（蓝色）和“等容”线（绿色）都是直线。

每次读数里还写着 p·V / T = 0.3326 J/K——曲面上任何一点都是同一个数。

你对等压线的预测也可以验证：先设 1.00 L、300 K，再设 2.00 L、600 K，实验室两次都显示 0.998 bar。可见压强不变时，温度加倍对应体积加倍。在这些点之间切换时，红点始终只在曲面上移动，从不离开曲面。`,
    en: `In space you see three axes: V to the right, T to the back, p upwards. Between them stretches a curved surface for 0.04 mol of air. The red point is the current state. At the start, with V = 1.00 L and T = 300 K, the lab shows p = 0.998 bar, almost exactly 1 bar.

Then you kept the temperature fixed and changed the volume. At 300 K the lab shows, for example:

<table><tr><th>V</th><th>T</th><th>p</th></tr><tr><td>0.50 L</td><td>300 K</td><td>1.995 bar</td></tr><tr><td>1.00 L</td><td>300 K</td><td>0.998 bar</td></tr><tr><td>2.00 L</td><td>300 K</td><td>0.499 bar</td></tr></table>

Half the volume gives double the pressure (rounded, 2 bar); double the volume gives half.

After that you drew lines on the surface with **Change of state through the point**. "isothermal" (red) is curved and lies higher at a higher temperature: at 1.00 L the pressure rises from 0.998 bar at 300 K to 1.995 bar at 600 K. "isobaric" (blue) and "isochoric" (green) are straight lines.

Every readout also showed p·V / T = 0.3326 J/K – the same number at every point of the surface.

You can check your prediction about the isobar too: set 1.00 L and 300 K, then 2.00 L and 600 K, and the lab shows 0.998 bar both times. So at fixed pressure, double the temperature goes with double the volume. As you switch between points, the red point only ever moves on the surface, never off it.`
  },
  why: {
    de: `Ein Gas besteht aus sehr vielen Teilchen, die wild umherfliegen. Der [[druck]] entsteht, weil sie ständig gegen die Wände prallen. Das Modell „ideales Gas“ vereinfacht: Die Teilchen haben kein Eigenvolumen und ziehen sich nicht an. Für Luft bei Zimmertemperatur und etwa 1 bar passt das sehr gut.

**Kleineres Volumen:** Bei gleicher Temperatur sind die Teilchen gleich schnell, sitzen aber dichter. Halbierst du V, trifft jedes Stück Wand doppelt so oft ein Teilchen – der Druck verdoppelt sich.

**Höhere Temperatur:** Die [[absolute_temperatur]] in [[kelvin]] ist ein Maß für die mittlere Bewegungsenergie der Teilchen. Schnellere Teilchen prallen öfter **und** heftiger auf. Bei festem Volumen wächst der Druck deshalb proportional zu T.

Warum eine **Fläche**? Stell dir eine Hügellandschaft auf einer Landkarte vor: Zu jedem Ort auf der Karte gehört genau eine Höhe. Hier ist die „Karte“ die Ebene aus V und T, und die Höhe ist p. Ein Punkt über oder unter der Fläche wäre ein Druck, den dieses Gas bei diesem V und T im Gleichgewicht nicht haben kann.

Die Gasgesetze entstehen, wenn man eine Größe festhält. Dann bleibt von der Fläche nur eine Linie übrig:

<ul><li>T fest ([[isotherm]]): eine Hyperbel, p ~ 1/V (Boyle-Mariotte)</li><li>p fest ([[isobar]]): eine Gerade, V ~ T (Gay-Lussac)</li><li>V fest ([[isochor]]): eine Gerade, p ~ T (Amontons)</li></ul>

Drei Gesetze, die zu verschiedenen Zeiten gefunden wurden, sind also nur drei Blickrichtungen auf dasselbe Gebilde. Wer die Fläche kennt, braucht sie nicht einzeln auswendig zu lernen.`,
    zh: `气体由数量极多、到处乱飞的粒子组成。[[druck]]来自粒子不断撞击器壁。“理想气体”模型做了简化：粒子本身不占体积，彼此不吸引。对室温、约 1 bar 的空气，这个模型非常合适。

**体积变小：** 温度相同时，粒子的快慢一样，但挤得更密。V 减半，每一小块器壁受到撞击的次数就加倍——压强加倍。

**温度升高：** 用[[kelvin]]表示的[[absolute_temperatur]]反映粒子的平均动能。粒子越快，撞得越频繁，**而且**越猛。所以体积固定时，压强与 T 成正比。

为什么是**曲面**？想象地图上的丘陵地形：地图上每个地点对应唯一的一个高度。这里的“地图”是由 V 和 T 构成的平面，高度就是 p。曲面上方或下方的点，代表一个在这样的 V 和 T 下、平衡时这份气体不可能具有的压强。

固定一个量，就得到气体定律。这时曲面只剩下一条线：

<ul><li>T 不变（[[isotherm]]）：双曲线，p ~ 1/V（玻意耳–马略特）</li><li>p 不变（[[isobar]]）：直线，V ~ T（盖-吕萨克）</li><li>V 不变（[[isochor]]）：直线，p ~ T（查理定律）</li></ul>

这三条定律是在不同时期发现的，其实只是从三个方向看同一个图形。认识了这个曲面，就不必把它们一条条分开死记。`,
    en: `A gas consists of very many particles flying around wildly. The [[druck]] arises because they keep hitting the walls. The "ideal gas" model simplifies: the particles take up no volume of their own and do not attract each other. For air at room temperature and about 1 bar this fits very well.

**Smaller volume:** at the same temperature the particles are equally fast but packed more closely. Halve V and each patch of wall is hit twice as often – the pressure doubles.

**Higher temperature:** the [[absolute_temperatur]] in [[kelvin]] measures the average energy of motion of the particles. Faster particles hit more often **and** harder. So at fixed volume the pressure grows in proportion to T.

Why a **surface**? Imagine hilly country on a map: every place on the map has exactly one height. Here the "map" is the plane of V and T, and the height is p. A point above or below the surface would be a pressure that this gas cannot have at that V and T in equilibrium.

The gas laws appear when you hold one quantity fixed. Then only a line is left of the surface:

<ul><li>T fixed ([[isotherm]]): a hyperbola, p ~ 1/V (Boyle)</li><li>p fixed ([[isobar]]): a straight line, V ~ T (Gay-Lussac)</li><li>V fixed ([[isochor]]): a straight line, p ~ T (Amontons)</li></ul>

So three laws found at different times are just three ways of looking at one and the same shape. If you know the surface, you need not memorise them one by one.`
  },
  formula: {
    intro: {
      de: 'Alle Gasgesetze stecken in einer einzigen Gleichung, der [[zustandsgleichung]]. Sie verbindet die drei Zustandsgrößen mit der [[stoffmenge]] n.',
      zh: '所有气体定律都包含在一个方程里，即[[zustandsgleichung]]。它把三个状态量和[[stoffmenge]] n 联系起来。',
      en: 'All the gas laws are contained in a single equation, the [[zustandsgleichung]]. It links the three state quantities with the [[stoffmenge]] n.'
    },
    eq: 'p · V = n · R · T',
    read: {
      de: 'Druck mal Volumen gleich Stoffmenge mal Gaskonstante mal Temperatur.',
      zh: '压强乘体积等于物质的量乘气体常数乘温度。',
      en: 'pressure times volume equals amount of substance times gas constant times temperature.'
    },
    symbols: [
      ['p', { de: 'Druck in Pascal (1 bar = 100 000 Pa)', zh: '压强，单位帕斯卡（1 bar = 100 000 Pa）', en: 'pressure in pascals (1 bar = 100,000 Pa)' }],
      ['V', { de: 'Volumen in Kubikmetern (1 L = 0,001 m³)', zh: '体积，单位立方米（1 L = 0.001 m³）', en: 'volume in cubic metres (1 L = 0.001 m³)' }],
      ['n', { de: 'Stoffmenge in mol', zh: '物质的量，单位 mol', en: 'amount of substance in mol' }],
      ['R', { de: 'Gaskonstante, R = 8,314 J/(mol·K)', zh: '气体常数，R = 8.314 J/(mol·K)', en: 'gas constant, R = 8.314 J/(mol·K)' }],
      ['T', { de: 'absolute Temperatur in Kelvin (K)', zh: '热力学温度，单位开尔文（K）', en: 'absolute temperature in kelvin (K)' }]
    ],
    example: {
      de: `Zuerst die Konstante für dieses Gas: n · R = 0,04 mol · 8,314 J/(mol·K) = 0,3326 J/K. Genau diese Zahl zeigt das Labor als p·V / T.

Dann der Startpunkt: p = n · R · T / V = 0,3326 J/K · 300 K / 0,001 m³ ≈ 99 800 Pa = **0,998 bar**.

Bei halbem Volumen (0,0005 m³) verdoppelt sich das Ergebnis: **1,995 bar**.`,
      zh: `先算这份气体的常数：n · R = 0.04 mol × 8.314 J/(mol·K) = 0.3326 J/K。实验室显示的 p·V / T 正是这个数。

再算起点：p = n · R · T / V = 0.3326 J/K × 300 K / 0.001 m³ ≈ 99 800 Pa = **0.998 bar**。

体积减半（0.0005 m³）时，结果加倍：**1.995 bar**。`,
      en: `First the constant for this gas: n · R = 0.04 mol · 8.314 J/(mol·K) = 0.3326 J/K. This is exactly the number the lab shows as p·V / T.

Then the starting point: p = n · R · T / V = 0.3326 J/K · 300 K / 0.001 m³ ≈ 99,800 Pa = **0.998 bar**.

At half the volume (0.0005 m³) the result doubles: **1.995 bar**.`
    },
    deeper: {
      de: 'Für eine feste Gasmenge gilt zwischen zwei beliebigen Zuständen p₁ · V₁ / T₁ = p₂ · V₂ / T₂, denn beide Seiten sind gleich n · R. Beispiel: Von (1,00 L; 300 K) nach (1,50 L; 450 K) wachsen V und T beide um den Faktor 1,5 – der Druck bleibt 0,998 bar. Die beiden Punkte liegen auf derselben Isobare.',
      zh: '对一定量的气体，任意两个状态之间有 p₁ · V₁ / T₁ = p₂ · V₂ / T₂，因为两边都等于 n · R。例如：从（1.00 L，300 K）到（1.50 L，450 K），V 和 T 都变为 1.5 倍——压强仍是 0.998 bar。这两个点在同一条等压线上。',
      en: 'For a fixed amount of gas, p₁ · V₁ / T₁ = p₂ · V₂ / T₂ holds between any two states, since both sides equal n · R. Example: from (1.00 L; 300 K) to (1.50 L; 450 K), V and T both grow by a factor of 1.5 – the pressure stays 0.998 bar. The two points lie on the same isobar.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Von 27 °C auf 54 °C verdoppelt sich die Temperatur, also auch der Druck in der Flasche.“', zh: '“从 27 °C 到 54 °C，温度翻了一倍，所以瓶内压强也翻倍。”', en: '"From 27 °C to 54 °C the temperature doubles, so the pressure in the bottle does too."' },
      fix: {
        de: 'In der Gasgleichung steht die Temperatur in Kelvin. 27 °C sind rund 300 K, 54 °C rund 327 K. In einer dichten, starren Flasche wächst der Druck also nur um den Faktor 1,09.',
        zh: '气体方程里的温度要用开尔文。27 °C 约为 300 K，54 °C 约为 327 K。所以在密闭的刚性瓶中，压强只增大到 1.09 倍。',
        en: 'The gas equation needs the temperature in kelvin. 27 °C is about 300 K, 54 °C about 327 K. So in a sealed, rigid bottle the pressure grows only by a factor of 1.09.'
      }
    },
    {
      claim: { de: '„Vergrößert man V bei fester Temperatur in gleichen Schritten, sinkt p auch in gleichen Schritten.“', zh: '“温度不变时，V 每次增加同样多，p 每次也减少同样多。”', en: '"If V grows in equal steps at fixed temperature, p falls in equal steps too."' },
      fix: {
        de: 'Die Isotherme ist eine Hyperbel, keine Gerade. Bei 300 K fällt p von 0,50 L auf 1,00 L um rund 1 bar (1,995 auf 0,998 bar), von 1,00 L auf 1,50 L nur noch um 0,333 bar (auf 0,665 bar).',
        zh: '等温线是双曲线，不是直线。300 K 时，从 0.50 L 到 1.00 L，p 下降约 1 bar（从 1.995 到 0.998 bar）；从 1.00 L 到 1.50 L 只下降 0.333 bar（降到 0.665 bar）。',
        en: 'The isotherm is a hyperbola, not a straight line. At 300 K, p falls by about 1 bar from 0.50 L to 1.00 L (1.995 to 0.998 bar), but only by 0.333 bar from 1.00 L to 1.50 L (to 0.665 bar).'
      }
    },
    {
      claim: { de: '„p · V ist bei einem Gas immer konstant.“', zh: '“气体的 p · V 总是常数。”', en: '"p · V is always constant for a gas."' },
      fix: {
        de: 'Nur wenn Temperatur und Gasmenge gleich bleiben. Erwärmst du das Gas, wird p · V größer. Immer gleich ist hier p · V / T.',
        zh: '只有温度和气体的量都不变时才成立。气体受热，p · V 就变大。在这里始终不变的是 p · V / T。',
        en: 'Only if temperature and amount of gas stay the same. Heat the gas and p · V gets bigger. What always stays the same here is p · V / T.'
      }
    }
  ],
  life: {
    de: `**Tauchen:** In etwa 10 m Wassertiefe herrschen rund 2 bar. Steigt eine Luftblase von dort bei etwa gleicher Temperatur zur Oberfläche, verdoppelt sich ungefähr ihr Volumen. Auch die Luft in der Lunge dehnt sich aus. Darum darf man beim Tauchen mit Pressluftflasche während des Aufstiegs nie die Luft anhalten.

**Autoreifen:** Beim Fahren wird die Luft im Reifen warm. Das Volumen ändert sich kaum, also steigt der Druck. Deshalb prüft man den Reifendruck am besten am kalten Reifen.

**Spraydosen:** Sie dürfen nicht in die pralle Sonne. Beim Erwärmen steigt der Druck in der geschlossenen Dose, und sie kann platzen.

**Ausblick:** Im nächsten Experiment, **Der Carnot-Prozess**, läuft ein Gas auf genau dieser Fläche im Kreis und verrichtet dabei Arbeit.`,
    zh: `**潜水：** 水下约 10 m 处的压强大约是 2 bar。气泡从那里升到水面，若温度大致不变，体积约增大一倍。肺里的空气同样会膨胀。所以背气瓶潜水时，上浮过程中绝不能屏住呼吸。

**汽车轮胎：** 行驶时轮胎里的空气变热。体积几乎不变，所以压强升高。因此胎压最好在轮胎冷的时候检查。

**喷雾罐：** 不能放在烈日下暴晒。受热时密闭罐内的压强升高，罐子可能爆裂。

**下一步：** 在下一个实验**卡诺循环**中，气体就在这个曲面上绕一圈，同时对外做功。`,
    en: `**Diving:** at about 10 m depth the pressure is roughly 2 bar. If an air bubble rises from there to the surface at about the same temperature, its volume roughly doubles. The air in the lungs expands too. That is why scuba divers must never hold their breath while ascending.

**Car tyres:** while driving, the air in the tyre warms up. The volume hardly changes, so the pressure rises. That is why tyre pressure is best checked on cold tyres.

**Spray cans:** they must be kept out of blazing sun. Heating raises the pressure in the closed can, and it can burst.

**Looking ahead:** in the next experiment, **The Carnot cycle**, a gas goes round in a loop on exactly this surface and does work as it does so.`
  },
  quiz: [
    {
      q: { de: 'Ein ideales Gas (feste Menge) hat 1,00 L, 300 K und etwa 1 bar. Danach hat es 2,00 L und 600 K. Wie groß ist jetzt der Druck?', zh: '一定量的理想气体：1.00 L、300 K、约 1 bar。之后变为 2.00 L、600 K。现在压强是多少？', en: 'A fixed amount of ideal gas has 1.00 L, 300 K and about 1 bar. Later it has 2.00 L and 600 K. What is the pressure now?' },
      options: [
        { de: 'etwa 1 bar', zh: '约 1 bar', en: 'about 1 bar' },
        { de: 'etwa 2 bar', zh: '约 2 bar', en: 'about 2 bar' },
        { de: 'etwa 4 bar', zh: '约 4 bar', en: 'about 4 bar' },
        { de: 'etwa 0,5 bar', zh: '约 0.5 bar', en: 'about 0.5 bar' }
      ],
      answer: 0,
      explain: { de: 'p ~ T / V. T und V haben sich beide verdoppelt, die Wirkungen heben sich auf.', zh: 'p ~ T / V。T 和 V 都变为两倍，两种影响互相抵消。', en: 'p ~ T / V. T and V have both doubled, so the effects cancel.' }
    },
    {
      q: { de: 'Ein starrer, dichter Behälter mit idealem Gas hat bei 27 °C (rund 300 K) einen Druck von 1 bar. Er wird auf 327 °C (rund 600 K) erhitzt. Welcher Druck stellt sich ein?', zh: '密闭刚性容器中的理想气体在 27 °C（约 300 K）时压强为 1 bar。把它加热到 327 °C（约 600 K）。压强变为多少？', en: 'A rigid, sealed container of ideal gas is at 1 bar at 27 °C (about 300 K). It is heated to 327 °C (about 600 K). What pressure results?' },
      options: [
        { de: 'etwa 2 bar', zh: '约 2 bar', en: 'about 2 bar' },
        { de: 'etwa 12 bar', zh: '约 12 bar', en: 'about 12 bar' },
        { de: 'etwa 1 bar', zh: '约 1 bar', en: 'about 1 bar' }
      ],
      answer: 0,
      explain: { de: 'V ist fest, also p ~ T in Kelvin: 600 K / 300 K = 2. Wer mit Celsius rechnet, kommt fälschlich auf etwa 12.', zh: 'V 固定，所以 p 与热力学温度成正比：600 K / 300 K = 2。用摄氏度计算会错误地得到约 12 倍。', en: 'V is fixed, so p ~ T in kelvin: 600 K / 300 K = 2. Using Celsius wrongly gives a factor of about 12.' }
    },
    {
      q: { de: 'Im p-V-Diagramm (V nach rechts, p nach oben) siehst du eine waagerechte Strecke. Welche Zustandsänderung eines idealen Gases ist das?', zh: '在 p-V 图（V 向右，p 向上）中有一条水平线段。这是理想气体的哪一种状态变化？', en: 'In a p-V diagram (V to the right, p upwards) you see a horizontal line segment. Which change of state of an ideal gas is this?' },
      options: [
        { de: 'eine isobare', zh: '等压变化', en: 'isobaric' },
        { de: 'eine isochore', zh: '等容变化', en: 'isochoric' },
        { de: 'eine isotherme', zh: '等温变化', en: 'isothermal' }
      ],
      answer: 0,
      explain: { de: 'Waagerecht heißt: p bleibt gleich, also isobar. Eine Isochore wäre senkrecht, eine Isotherme des idealen Gases eine Hyperbel.', zh: '水平表示 p 不变，即等压。等容线是竖直的，理想气体的等温线是双曲线。', en: 'Horizontal means p stays the same: isobaric. An isochore would be vertical, an ideal-gas isotherm a hyperbola.' }
    }
  ],
  ledger: [
    { v: 0.998, calc: () => 0.04 * 0.08314 * 300 / 1, note: 'p at 1 L, 300 K (3 decimals)' },
    { v: 1.995, calc: () => 0.04 * 0.08314 * 300 / 0.5, note: 'p at 0.5 L, 300 K' },
    { v: 0.499, calc: () => 0.04 * 0.08314 * 300 / 2, note: 'p at 2 L, 300 K' },
    { v: 1.995, calc: () => 0.04 * 0.08314 * 600 / 1, note: 'p at 1 L, 600 K' },
    { v: 0.3326, calc: () => 0.04 * 8.314, note: 'n·R in J/K' },
    { v: 99800, calc: () => 0.04 * 8.314 * 300 / 0.001, approx: true, note: 'p in Pa' },
    { v: 0.0005, calc: () => 0.001 / 2, note: 'half of 1 L in m³' },
    { v: 1.09, calc: () => 327 / 300, note: 'factor 327 K / 300 K' },
    { v: 0.665, calc: () => 0.04 * 0.08314 * 300 / 1.5, note: 'p at 1.5 L, 300 K' },
    { v: 0.333, calc: () => 0.998 - 0.665, note: 'drop from 1 L to 1.5 L' },
    { v: 1.5, calc: () => 450 / 300, note: 'factor in deeper' },
    { v: 2, calc: () => 600 / 300, note: 'quiz 2 factor' },
    { v: 12, calc: () => 327 / 27, approx: true, note: 'quiz 2 wrong Celsius factor' }
  ]
});
