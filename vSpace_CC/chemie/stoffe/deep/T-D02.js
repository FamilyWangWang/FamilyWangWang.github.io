/* T-D02 · Wissen: Phasendiagramme von Wasser und Kohlenstoffdioxid / 水和二氧化碳的相图 / Phase diagrams of water and carbon dioxide */
Lab.deep({
  id: 'T-D02',
  lead: {
    de: 'Ob ein Stoff fest, flüssig oder gasförmig ist, legen **Temperatur und Druck gemeinsam** fest. Das Phasendiagramm ist die Landkarte dazu: Jeder Punkt ist ein Zustand, und die Linien sind die Grenzen, an denen sich der [[aggregatzustand]] ändert.',
    zh: '物质是固态、液态还是气态，由**温度和压强共同**决定。相图就是这件事的“地图”：图上每一点是一个状态，线则是[[aggregatzustand]]发生改变的边界。',
    en: 'Whether a substance is solid, liquid or gaseous is decided by **temperature and pressure together**. The phase diagram is the map for this: every point is a state, and the lines are the borders at which the [[aggregatzustand]] changes.'
  },
  seen: {
    de: `Im Labor liegt die Temperatur auf der waagrechten Achse und der Druck auf der senkrechten. Die Druckachse ist logarithmisch: Ein Teilstrich nach oben bedeutet das Zehnfache. Ein roter Punkt zeigt deinen Zustand, daneben bewegen sich die Teilchen im Zylinder: als fester Block, der nur zittert, als langsame Teilchen unten oder als schnelle Teilchen im ganzen Raum.

**Wasser bei 1 bar:** Bis 273 K (0 °C) liest du „fest“, ab 274 K „flüssig“ und ab 373 K (100 °C) „gasförmig“.

**Kohlenstoffdioxid bei 1 bar:** Hier gibt es nur zwei Zustände. Bis 194 K ist es fest, ab 195 K (−78 °C) gasförmig. Deine Vorhersage konntest du so prüfen: Trockeneis **sublimiert**, es schmilzt nicht.

**Flüssiges CO₂:** Dafür musstest du den Druck erhöhen. Bei 250 K ist es zum Beispiel bei 15,8 bar noch gasförmig, bei 17,8 bar flüssig.

**Eis zusammendrücken:** Bei 271 K (−2 °C) war Wasser bei 282 bar noch fest, beim nächsten Reglerschritt, 316 bar, flüssig. Die Grenze selbst liegt im Modell bei etwa 292 bar.

<table><tr><th>Stoff</th><th>Tripelpunkt</th><th>kritischer Punkt</th></tr><tr><td>H₂O</td><td>273,2 K; 0,0061 bar</td><td>647 K; 221 bar</td></tr><tr><td>CO₂</td><td>216,6 K; 5,2 bar</td><td>304 K; 74 bar</td></tr></table>`,
    zh: `实验中，横轴是温度，纵轴是压强。压强轴是对数坐标：向上一格表示十倍。红点表示你当前的状态，旁边气缸里的粒子同时在运动：要么是只会颤动的固体块，要么是下部缓慢运动的粒子，要么是充满整个空间的快速粒子。

**1 bar 下的水：** 到 273 K（0 °C）为止显示“固态”，从 274 K 起是“液态”，从 373 K（100 °C）起是“气态”。

**1 bar 下的二氧化碳：** 这里只有两种状态。到 194 K 为止是固态，从 195 K（−78 °C）起是气态。你的预测就这样得到了检验：干冰**升华**，并不熔化。

**液态 CO₂：** 要得到它，必须增大压强。例如在 250 K 时，15.8 bar 下仍是气态，17.8 bar 下已是液态。

**给冰加压：** 在 271 K（−2 °C）时，282 bar 下水仍是固态，滑块再走一格到 316 bar 就变成液态。模型中的分界线本身大约在 292 bar。

<table><tr><th>物质</th><th>三相点</th><th>临界点</th></tr><tr><td>H₂O</td><td>273.2 K；0.0061 bar</td><td>647 K；221 bar</td></tr><tr><td>CO₂</td><td>216.6 K；5.2 bar</td><td>304 K；74 bar</td></tr></table>`,
    en: `In the lab, temperature is on the horizontal axis and pressure on the vertical one. The pressure axis is logarithmic: one tick up means ten times as much. A red dot shows your state, and next to it the particles move in the cylinder: as a solid block that only trembles, as slow particles at the bottom or as fast particles filling the whole space.

**Water at 1 bar:** up to 273 K (0 °C) you read "solid", from 274 K "liquid" and from 373 K (100 °C) "gas".

**Carbon dioxide at 1 bar:** here there are only two states. Up to 194 K it is solid, from 195 K (−78 °C) gaseous. This is how you could check your prediction: dry ice **sublimes**, it does not melt.

**Liquid CO₂:** for this you had to raise the pressure. At 250 K, for example, it is still gaseous at 15.8 bar and liquid at 17.8 bar.

**Compressing ice:** at 271 K (−2 °C) water was still solid at 282 bar and liquid at the next slider step, 316 bar. In the model the border itself lies at about 292 bar.

<table><tr><th>Substance</th><th>Triple point</th><th>Critical point</th></tr><tr><td>H₂O</td><td>273.2 K; 0.0061 bar</td><td>647 K; 221 bar</td></tr><tr><td>CO₂</td><td>216.6 K; 5.2 bar</td><td>304 K; 74 bar</td></tr></table>`
  },
  why: {
    de: `Zwischen Teilchen wirken Anziehungskräfte, gleichzeitig bewegen sie sich. Eine **höhere Temperatur** bedeutet heftigere Bewegung: Die Teilchen lösen sich eher aus ihren Plätzen und voneinander. Ein **höherer Druck** drängt sie zusammen und begünstigt den Zustand, der weniger Platz braucht, also die größere [[dichte]] hat.

**Die Linien:** Auf einer Grenzlinie bestehen zwei Phasen nebeneinander im [[gleichgewicht]]. Auf der Linie zwischen flüssig und gasförmig wechseln pro Sekunde ebenso viele Teilchen in den Dampf wie zurück. Der zugehörige Druck heißt Dampfdruck. Eine Flüssigkeit siedet, wenn ihr Dampfdruck so groß ist wie der äußere Druck. Darum hängt die [[siedetemperatur]] vom Druck ab.

**Der [[tripelpunkt]]:** Hier treffen die Schmelz-, die Dampfdruck- und die Sublimationslinie zusammen. Nur bei genau dieser Temperatur und diesem Druck bestehen fest, flüssig und gasförmig nebeneinander. Liegt der Druck darunter, gibt es keine Flüssigkeit. Bei CO₂ liegt der Tripelpunkt bei 5,2 bar, also über dem normalen Luftdruck.

**Der [[kritischer_punkt|kritische Punkt]]:** Geht man die Dampfdrucklinie hinauf, wird die Flüssigkeit durch die Wärme immer weniger dicht und der Dampf durch den Druck immer dichter. Am kritischen Punkt sind beide gleich. Liegen Temperatur und Druck höher als dort, gibt es nur noch eine einzige, **überkritische** Phase.

**Die Besonderheit des Wassers:** Im Eis bilden Wasserstoffbrücken ein weitmaschiges Gitter. Flüssiges Wasser ist dichter. Druck begünstigt deshalb die Flüssigkeit, und die Schmelzlinie kippt nach links. Bei CO₂ ist der Feststoff dichter, die Linie kippt nach rechts.

**Vergleich:** Stell dir Menschen in einem Saal vor. Laute Tanzmusik (Temperatur) treibt sie aus der Ordnung, enge Wände (Druck) zwingen sie in die Anordnung, die am wenigsten Platz braucht.`,
    zh: `粒子之间有吸引力，同时它们又在运动。**温度越高**，运动越剧烈：粒子越容易离开固定位置、彼此分开。**压强越高**，粒子被挤得越紧，有利于占地方更少、也就是[[dichte]]更大的状态。

**那些线：** 在分界线上，两相共存并处于[[gleichgewicht]]。在液态与气态的分界线上，每秒进入蒸气的粒子和返回液体的粒子一样多。此时的压强叫作蒸气压。当液体的蒸气压等于外界压强时，液体沸腾。所以[[siedetemperatur]]随压强而变。

**[[tripelpunkt]]：** 熔化线、蒸气压线和升华线在这里相交。只有在恰好这个温度和压强下，固、液、气三相才能共存。压强低于它，就没有液体。CO₂ 的三相点在 5.2 bar，高于通常的大气压。

**[[kritischer_punkt]]：** 沿蒸气压线向上走，液体受热后密度越来越小，蒸气受压后密度越来越大。到临界点时两者相等。当温度和压强都高于临界点时，就只剩下唯一的一种**超临界**相。

**水的特别之处：** 冰里的氢键形成一种疏松的晶格，液态水反而更密。因此压强有利于液态，熔化线向左倾斜。CO₂ 的固体更密，熔化线向右倾斜。

**比方：** 想象大厅里的人。劲爆的舞曲（温度）让人们打乱队形，逼近的墙壁（压强）迫使他们采用最省地方的站法。`,
    en: `Particles attract each other, and at the same time they move. A **higher temperature** means more violent motion: the particles break away from their places and from each other more easily. A **higher pressure** pushes them together and favours the state that needs less room, that is, has the larger [[dichte]].

**The lines:** on a border line two phases exist side by side in [[gleichgewicht]]. On the line between liquid and gas, as many particles per second pass into the vapour as return. The corresponding pressure is called the vapour pressure. A liquid boils when its vapour pressure is as large as the external pressure. That is why the [[siedetemperatur]] depends on the pressure.

**The [[tripelpunkt]]:** here the melting line, the vapour pressure line and the sublimation line meet. Only at exactly this temperature and pressure do solid, liquid and gas exist side by side. If the pressure is lower, there is no liquid. For CO₂ the triple point is at 5.2 bar, above normal air pressure.

**The [[kritischer_punkt]]:** going up the vapour pressure line, heating makes the liquid less and less dense and pressure makes the vapour denser and denser. At the critical point the two are equal. When temperature and pressure are both higher than there, there is only a single, **supercritical** phase.

**What is special about water:** in ice, hydrogen bonds form an open lattice. Liquid water is denser. So pressure favours the liquid, and the melting line tilts to the left. In CO₂ the solid is denser, and the line tilts to the right.

**Comparison:** picture people in a hall. Loud dance music (temperature) drives them out of their order, closing walls (pressure) force them into the arrangement that needs the least room.`
  },
  formula: {
    intro: {
      de: 'Die Schmelzlinie ist im Modell des Labors eine Gerade, die am Tripelpunkt beginnt:',
      zh: '在实验的模型中，熔化线是一条从三相点出发的直线：',
      en: 'In the model of the lab, the melting line is a straight line starting at the triple point:'
    },
    eq: { de: 'p = p_Tp + k · (T − T_Tp)', zh: 'p = p_Tp + k · (T − T_Tp)', en: 'p = p_Tp + k · (T − T_Tp)' },
    read: {
      de: 'Schmelzdruck gleich Tripelpunktdruck plus Steigung mal Temperaturabstand zum Tripelpunkt.',
      zh: '熔化压强等于三相点压强加上斜率乘以与三相点的温度差。',
      en: 'Melting pressure equals triple-point pressure plus slope times the temperature distance from the triple point.'
    },
    symbols: [
      ['p', { de: 'Druck, bei dem fest und flüssig im Gleichgewicht sind, in bar', zh: '固液两相平衡时的压强，单位 bar', en: 'pressure at which solid and liquid are in equilibrium, in bar' }],
      ['T', { de: 'Temperatur in K', zh: '温度，单位 K', en: 'temperature in K' }],
      ['p_Tp', { de: 'Druck am Tripelpunkt in bar', zh: '三相点压强，单位 bar', en: 'pressure at the triple point in bar' }],
      ['T_Tp', { de: 'Temperatur am Tripelpunkt in K', zh: '三相点温度，单位 K', en: 'temperature at the triple point in K' }],
      ['k', { de: 'Steigung in bar/K (Wasser: −135, CO₂: +52)', zh: '斜率，单位 bar/K（水：−135，CO₂：+52）', en: 'slope in bar/K (water: −135, CO₂: +52)' }]
    ],
    example: {
      de: 'Eis bei 271 K: T − T_Tp = 271 K − 273,16 K = −2,16 K. Also p = 0,006 bar + (−135 bar/K) · (−2,16 K) ≈ 292 bar. Darum war bei 282 bar noch Eis da, bei 316 bar nicht mehr.',
      zh: '271 K 的冰：T − T_Tp = 271 K − 273.16 K = −2.16 K。于是 p = 0.006 bar + (−135 bar/K) · (−2.16 K) ≈ 292 bar。所以 282 bar 时还是冰，316 bar 时就不是了。',
      en: 'Ice at 271 K: T − T_Tp = 271 K − 273.16 K = −2.16 K. So p = 0.006 bar + (−135 bar/K) · (−2.16 K) ≈ 292 bar. That is why there was still ice at 282 bar, but no longer at 316 bar.'
    },
    deeper: {
      de: 'Woher kommt die Steigung? Die Gleichung von Clausius und Clapeyron lautet dp/dT = ΔH / (T · ΔV). Für das Schmelzen von Eis ist ΔH = 6010 J/mol und ΔV = −1,63 cm³/mol = −1,63 · 10⁻⁶ m³/mol, weil das Volumen beim Schmelzen abnimmt. Bei T = 273,15 K folgt dp/dT ≈ −135 · 10⁵ Pa/K = −135 bar/K. Das Minuszeichen kommt allein von ΔV.',
      zh: '斜率从哪里来？克拉佩龙–克劳修斯方程为 dp/dT = ΔH / (T · ΔV)。冰熔化时 ΔH = 6010 J/mol，ΔV = −1.63 cm³/mol = −1.63 · 10⁻⁶ m³/mol，因为熔化时体积减小。在 T = 273.15 K 时得 dp/dT ≈ −135 · 10⁵ Pa/K = −135 bar/K。负号完全来自 ΔV。',
      en: 'Where does the slope come from? The Clausius–Clapeyron equation reads dp/dT = ΔH / (T · ΔV). For melting ice, ΔH = 6010 J/mol and ΔV = −1.63 cm³/mol = −1.63 · 10⁻⁶ m³/mol, because the volume decreases on melting. At T = 273.15 K this gives dp/dT ≈ −135 · 10⁵ Pa/K = −135 bar/K. The minus sign comes from ΔV alone.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wasser siedet immer bei 100 °C.“', zh: '“水总是在 100 °C 沸腾。”', en: '"Water always boils at 100 °C."' },
      fix: {
        de: 'Nur beim Druck von etwa 1 bar. Bei höherem Druck siedet es heißer, bei niedrigerem, etwa auf einem hohen Berg, schon unter 100 °C.',
        zh: '只有在压强约为 1 bar 时才如此。压强高，沸点就高；压强低，比如在高山上，不到 100 °C 就沸腾。',
        en: 'Only at a pressure of about 1 bar. At higher pressure it boils hotter, at lower pressure, for instance on a high mountain, already below 100 °C.'
      }
    },
    {
      claim: { de: '„Der weiße Nebel über Trockeneis ist gasförmiges CO₂.“', zh: '“干冰上方的白雾就是气态 CO₂。”', en: '"The white fog above dry ice is gaseous CO₂."' },
      fix: {
        de: 'CO₂-Gas ist unsichtbar. Der Nebel besteht vor allem aus winzigen Wassertröpfchen und Eiskristallen: Das kalte Gas kühlt die feuchte Luft ab.',
        zh: 'CO₂ 气体是看不见的。白雾主要是微小的水滴和冰晶：冰冷的气体使潮湿的空气降温。',
        en: 'CO₂ gas is invisible. The fog consists mainly of tiny water droplets and ice crystals: the cold gas cools the moist air.'
      }
    },
    {
      claim: { de: '„Am Tripelpunkt von Wasser herrschen 0 °C und normaler Luftdruck.“', zh: '“水的三相点就是 0 °C 和正常大气压。”', en: '"At the triple point of water it is 0 °C and normal air pressure."' },
      fix: {
        de: 'Der Tripelpunkt liegt bei 273,16 K (0,01 °C) und nur etwa 6 mbar. Bei 1 bar und 0 °C liegen Eis und Wasser auf der Schmelzlinie, der Dampf ist dort nicht die dritte Phase.',
        zh: '三相点在 273.16 K（0.01 °C），压强只有约 6 mbar。在 1 bar 和 0 °C 时，冰和水位于熔化线上，水蒸气在那里并不是第三相。',
        en: 'The triple point is at 273.16 K (0.01 °C) and only about 6 mbar. At 1 bar and 0 °C ice and water lie on the melting line; vapour is not a third phase there.'
      }
    },
    {
      claim: { de: '„Schlittschuhe gleiten nur, weil ihr Druck das Eis schmilzt.“', zh: '“冰鞋能滑行，只是因为压力把冰压化了。”', en: '"Skates glide only because their pressure melts the ice."' },
      fix: {
        de: 'Der Effekt ist zu klein. Selbst 70 bar (etwa 700 N auf 1 cm²) senken die Schmelztemperatur nur um rund 0,5 K. Man kann aber auch bei viel kälterem Eis laufen. Wichtiger sind Reibungswärme und eine von Natur aus bewegliche Oberflächenschicht.',
        zh: '这个效应太小了。即使是 70 bar（约 700 N 压在 1 cm² 上），也只能使熔点降低约 0.5 K。可是冰冷得多时照样能滑。更重要的是摩擦生热，以及冰表面本来就有的一层活动性很强的分子。',
        en: 'The effect is too small. Even 70 bar (about 700 N on 1 cm²) lowers the melting temperature by only about 0.5 K. Yet you can skate on much colder ice. More important are frictional heat and a surface layer that is naturally mobile.'
      }
    }
  ],
  life: {
    de: `**Schnellkochtopf:** Bei etwa 2 bar siedet Wasser erst bei rund 120 °C, die Speisen garen schneller.

**Gefriertrocknen:** Gefrorene Lebensmittel, etwa Kaffee-Extrakt, kommen ins Vakuum, unterhalb des Tripelpunktdrucks. Das Eis sublimiert, ohne dass etwas auftaut.

**Trockeneis** kühlt Transportgut und hinterlässt keine Pfütze. In engen, schlecht belüfteten Räumen ist das entstehende CO₂ allerdings gefährlich, und Berührung mit bloßer Haut verursacht Kälteverbrennungen.

**Überkritisches CO₂** dient als Lösungsmittel, zum Beispiel um Kaffee zu entkoffeinieren. Nach dem Entspannen ist es als Gas einfach weg.

**Wie geht es weiter?** Hier ging es um reine Stoffe. Was beim Sieden eines Gemisches aus zwei Flüssigkeiten passiert, zeigt das nächste Experiment: „Siedediagramm und fraktionierte Destillation“.`,
    zh: `**高压锅：** 压强约 2 bar 时，水到约 120 °C 才沸腾，食物熟得更快。

**冷冻干燥：** 冷冻的食品，例如咖啡浓缩液，放进真空中，压强低于三相点压强。冰直接升华，什么都不会化冻。

**干冰**用来给运输的货物降温，而且不会留下一摊水。不过在狭小、通风差的空间里，产生的 CO₂ 有危险；裸露皮肤直接接触会造成冻伤。

**超临界 CO₂** 可用作溶剂，例如给咖啡脱去咖啡因。减压之后它变成气体，自己就跑掉了。

**接下来：** 这里讲的是纯物质。两种液体的混合物沸腾时会发生什么，下一个实验会讲：“沸点图与分馏”。`,
    en: `**Pressure cooker:** at about 2 bar water boils only at around 120 °C, and food cooks faster.

**Freeze-drying:** frozen food, for example coffee extract, is put into a vacuum, below the triple-point pressure. The ice sublimes without anything thawing.

**Dry ice** cools goods in transport and leaves no puddle. In small, poorly ventilated rooms, however, the CO₂ formed is dangerous, and touching it with bare skin causes cold burns.

**Supercritical CO₂** serves as a solvent, for example to decaffeinate coffee. After the pressure is released it is simply gone as a gas.

**What next?** Here it was about pure substances. What happens when a mixture of two liquids boils is shown in the next experiment: "Boiling diagram and fractional distillation".`
  },
  quiz: [
    {
      q: { de: 'Welchen Zustand hat CO₂ bei 250 K und 30 bar?', zh: '250 K、30 bar 时 CO₂ 处于什么状态？', en: 'What state is CO₂ in at 250 K and 30 bar?' },
      options: [
        { de: 'flüssig', zh: '液态', en: 'liquid' },
        { de: 'gasförmig', zh: '气态', en: 'gas' },
        { de: 'fest', zh: '固态', en: 'solid' },
        { de: 'überkritisch', zh: '超临界', en: 'supercritical' }
      ],
      answer: 0,
      explain: {
        de: '30 bar liegen über dem Dampfdruck bei 250 K (knapp 18 bar) und weit unter der Schmelzlinie. 250 K liegt unter der kritischen Temperatur von 304 K.',
        zh: '30 bar 高于 250 K 时的蒸气压（接近 18 bar），又远低于熔化线。250 K 低于临界温度 304 K。',
        en: '30 bar is above the vapour pressure at 250 K (just under 18 bar) and far below the melting line. 250 K is below the critical temperature of 304 K.'
      }
    },
    {
      q: { de: 'Eis wird bei konstant 1 mbar von 250 K auf 300 K erwärmt. Was geschieht?', zh: '在恒定的 1 mbar 下把冰从 250 K 加热到 300 K。会发生什么？', en: 'Ice is warmed from 250 K to 300 K at a constant 1 mbar. What happens?' },
      options: [
        { de: 'Es sublimiert.', zh: '它升华。', en: 'It sublimes.' },
        { de: 'Es schmilzt bei 273 K und siedet dann bei 373 K.', zh: '它在 273 K 熔化，然后在 373 K 沸腾。', en: 'It melts at 273 K and then boils at 373 K.' },
        { de: 'Es bleibt die ganze Zeit fest.', zh: '它始终保持固态。', en: 'It stays solid all the time.' }
      ],
      answer: 0,
      explain: {
        de: '1 mbar liegt unter dem Tripelpunktdruck von 6,1 mbar. Dort führt der Weg nach rechts direkt vom festen in den gasförmigen Bereich.',
        zh: '1 mbar 低于三相点压强 6.1 mbar。在那里，向右走直接从固态区进入气态区。',
        en: '1 mbar is below the triple-point pressure of 6.1 mbar. There the path to the right leads straight from the solid to the gas region.'
      }
    },
    {
      q: { de: 'Bei einem Stoff ist der Feststoff dichter als die Flüssigkeit. Wie ändert sich seine Schmelztemperatur, wenn der Druck stark steigt?', zh: '某物质的固体比液体密度大。当压强大幅升高时，它的熔点如何变化？', en: 'For a substance the solid is denser than the liquid. How does its melting temperature change when the pressure rises a lot?' },
      options: [
        { de: 'Sie steigt.', zh: '升高。', en: 'It rises.' },
        { de: 'Sie sinkt.', zh: '降低。', en: 'It falls.' },
        { de: 'Sie bleibt genau gleich.', zh: '完全不变。', en: 'It stays exactly the same.' }
      ],
      answer: 0,
      explain: {
        de: 'Druck begünstigt die dichtere Phase, hier den Feststoff. Er schmilzt erst bei höherer Temperatur: Die Schmelzlinie kippt nach rechts, wie bei CO₂.',
        zh: '压强有利于密度大的相，这里是固体。它要在更高温度才熔化：熔化线向右倾斜，和 CO₂ 一样。',
        en: 'Pressure favours the denser phase, here the solid. It melts only at a higher temperature: the melting line tilts to the right, as for CO₂.'
      }
    }
  ],
  ledger: [
    { v: 273, calc: () => Math.floor(273.16 - (1 - 0.00612) / 135), note: 'last solid slider value of water at 1 bar' },
    { v: 274, calc: () => Math.ceil(273.16), note: 'first liquid slider value at 1 bar' },
    { v: 373, calc: () => 373, note: 'first gas slider value at 1 bar' },
    { v: 194, calc: () => Math.floor(1 / (1 / 216.58 + Math.log(5.185) / (Math.log(5.185 / 1.01325) / (1 / 194.65 - 1 / 216.58)))), note: 'last solid slider value of CO2 at 1 bar' },
    { v: 195, calc: () => 194 + 1, note: 'first gas slider value of CO2' },
    { v: -78, calc: () => Math.round(195 - 273.15), note: '195 K in °C' },
    { v: -2, calc: () => Math.round(271 - 273.15), note: '271 K in °C' },
    { v: 15.8, calc: () => Math.pow(10, 1.2), note: 'slider pressure, CO2 gas at 250 K' },
    { v: 17.8, calc: () => Math.pow(10, 1.25), note: 'slider pressure, CO2 liquid at 250 K' },
    { v: 282, calc: () => Math.pow(10, 2.45), note: 'slider pressure, ice still solid' },
    { v: 316, calc: () => Math.pow(10, 2.5), note: 'slider pressure, water liquid' },
    { v: 292, calc: () => 0.00612 + (-135) * (271 - 273.16), note: 'melting pressure at 271 K' },
    { v: 273.2, calc: () => 273.16, note: 'triple point T water' },
    { v: 0.0061, calc: () => 0.00612, note: 'triple point p water' },
    { v: 647, calc: () => 647.1, note: 'critical T water' },
    { v: 221, calc: () => 220.6, note: 'critical p water' },
    { v: 216.6, calc: () => 216.58, note: 'triple point T CO2' },
    { v: 5.2, calc: () => 5.185, note: 'triple point p CO2' },
    { v: 304, calc: () => 304.13, note: 'critical T CO2' },
    { v: 74, calc: () => 73.77, note: 'critical p CO2' },
    { v: -2.16, calc: () => 271 - 273.16, note: 'temperature distance' },
    { v: 0.006, calc: () => 0.00612, note: 'triple pressure rounded' },
    { v: 6010, calc: () => 6010, note: 'molar enthalpy of fusion (literature)' },
    { v: -1.63, calc: () => 18.02 - 19.65, note: 'molar volume change in cm³/mol' },
    { v: -135, calc: () => 6010 / (273.15 * (-1.63e-6)) / 1e5, note: 'Clausius-Clapeyron slope bar/K' },
    { v: 0.5, calc: () => 70 / 135, note: 'melting point lowering at 70 bar' },
    { v: 70, calc: () => 700 / 1e-4 / 1e5, note: 'pressure of 700 N on 1 cm²' },
    { v: 273.16, calc: () => 273.16, note: 'triple point' },
    { v: 6.1, calc: () => 6.12, note: 'triple point in mbar' },
    { v: 120, calc: () => 393.4 - 273.15, approx: true, note: 'boiling at 2 bar' },
    { v: 18, calc: () => 17.68, approx: true, note: 'vapour pressure CO2 at 250 K' }
  ]
});
