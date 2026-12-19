/* M-C08 · Wissen: Schweredruck in Flüssigkeiten / 液体压强 / Pressure in liquids */
Lab.deep({
  id: 'M-C08',
  lead: {
    de: 'Wasser hat ein Gewicht, und das Wasser über dir drückt auf alles, was tiefer liegt. Dieser [[schweredruck]] wächst mit der Tiefe h und mit der Dichte ρ der Flüssigkeit: **p = ρ · g · h**. In einer bestimmten Tiefe wirkt er in alle Richtungen gleich stark.',
    zh: '水有重量，你上方的水压在所有更深处的东西上。这种[[schweredruck]]随深度 h 和液体密度 ρ 增大：**p = ρ · g · h**。在某一深度，它向各个方向都一样大。',
    en: 'Water has weight, and the water above you presses on everything deeper down. This [[schweredruck]] grows with the depth h and with the density ρ of the liquid: **p = ρ · g · h**. At a given depth it acts equally in all directions.'
  },
  seen: {
    de: `Du hast eine [[drucksonde]] ins Wasser getaucht: einen Trichter, den eine rote Gummihaut verschließt. Das Wasser drückt auf die Haut, die Luft im Schlauch wird zusammengedrückt, und das gefärbte Wasser im [[u_rohr]] verschiebt sich. Der Höhenunterschied Δh der beiden Wassersäulen zeigt den Druck.

Mit der Öffnung nach unten hast du drei Tiefen gemessen:

<table><tr><th>Tiefe h</th><th>Δh am U-Rohr</th><th>Druck p</th></tr><tr><td>5 cm</td><td>5,0 cm</td><td>490,5 Pa</td></tr><tr><td>10 cm</td><td>10,0 cm</td><td>981 Pa</td></tr><tr><td>20 cm</td><td>20,0 cm</td><td>1962 Pa</td></tr></table>

Doppelte Tiefe – doppelter Druck. Im Diagramm liegen die Punkte auf einer Ursprungsgeraden: **p ~ h**.

Dann blieb die Sonde in 10 cm Tiefe, und du hast die Öffnung zur Seite und nach oben gedreht. Jedes Mal zeigte das U-Rohr wieder Δh = 10,0 cm. In einer Tiefe hängt der Druck also nicht von der Richtung ab.

Zuletzt hast du in 10 cm Tiefe die Flüssigkeit gewechselt: Salzwasser (ρ = 1,2 g/cm³) zeigte Δh = 12,0 cm, das sind 11,8 hPa; Spiritus (ρ = 0,8 g/cm³) zeigte Δh = 8,0 cm, das sind 7,8 hPa. Der Druck ist proportional zur Dichte. Das U-Rohr ist mit Wasser gefüllt, es zeigt also die Höhe einer Wassersäule mit demselben Druck.`,
    zh: `你把[[drucksonde]]放进了水里：一个用红色橡皮膜封住的漏斗。水压在橡皮膜上，软管里的空气被压缩，[[u_rohr]]中染色的水随之移动。两边水柱的高度差 Δh 就显示出压强的大小。

开口向下，你测了三个深度：

<table><tr><th>深度 h</th><th>U 形管 Δh</th><th>压强 p</th></tr><tr><td>5 cm</td><td>5.0 cm</td><td>490.5 Pa</td></tr><tr><td>10 cm</td><td>10.0 cm</td><td>981 Pa</td></tr><tr><td>20 cm</td><td>20.0 cm</td><td>1962 Pa</td></tr></table>

深度加倍，压强也加倍。图像中的点落在一条过原点的直线上：**p ∝ h**。

接着探头留在 10 cm 深处，你把开口转向侧面和向上。每次 U 形管又显示 Δh = 10.0 cm。可见在同一深度，压强与方向无关。

最后你在 10 cm 深处更换了液体：盐水（ρ = 1.2 g/cm³）显示 Δh = 12.0 cm，即 11.8 hPa；酒精（ρ = 0.8 g/cm³）显示 Δh = 8.0 cm，即 7.8 hPa。压强与密度成正比。U 形管里装的是水，所以它显示的是一段水柱的高度，这段水柱产生的压强与测得的相同。`,
    en: `You lowered a [[drucksonde]] into the water: a funnel closed with a red rubber membrane. The water presses on the membrane, the air in the hose is compressed, and the coloured water in the [[u_rohr]] moves. The height difference Δh of the two water columns shows you the pressure.

With the opening facing down you measured three depths:

<table><tr><th>depth h</th><th>Δh on the U-tube</th><th>pressure p</th></tr><tr><td>5 cm</td><td>5.0 cm</td><td>490.5 Pa</td></tr><tr><td>10 cm</td><td>10.0 cm</td><td>981 Pa</td></tr><tr><td>20 cm</td><td>20.0 cm</td><td>1962 Pa</td></tr></table>

Twice the depth – twice the pressure. In the graph the points lie on a straight line through the origin: **p ~ h**.

Then the probe stayed at a depth of 10 cm and you turned the opening sideways and up. Each time the U-tube showed Δh = 10.0 cm again. So at one depth the pressure does not depend on the direction.

Finally, at 10 cm depth you changed the liquid: salt water (ρ = 1.2 g/cm³) showed Δh = 12.0 cm, that is 11.8 hPa; spirit (ρ = 0.8 g/cm³) showed Δh = 8.0 cm, that is 7.8 hPa. The pressure is proportional to the density. The U-tube is filled with water, so it shows the height of a water column with the same pressure.`
  },
  why: {
    de: `Stell dir eine Säule aus Wasser vor, die senkrecht über einer Fläche A steht, h hoch. Sie hat das Volumen V = A · h, die Masse m = ρ · A · h und die Gewichtskraft G = ρ · A · h · g. Diese Kraft drückt auf die Fläche A. Der Druck ist Kraft durch Fläche: p = G / A. Die Fläche kürzt sich heraus, und es bleibt **p = ρ · g · h**.

Deshalb zählt nur, wie hoch das Wasser über dir steht, nicht wie viel Wasser im Gefäß ist. Ein dünnes, hohes Rohr erzeugt am Boden denselben Druck wie ein breites Becken mit gleicher Füllhöhe (hydrostatisches Paradoxon).

Warum wirkt der Druck auch zur Seite und nach oben? Die Teilchen einer Flüssigkeit sind frei gegeneinander verschiebbar und geben den Druck deshalb nach allen Seiten weiter, ähnlich wie in einer dicht gedrängten Menschenmenge, in der man von allen Seiten geschoben wird. Darum spritzt Wasser aus einem Loch in der Seitenwand.

Die Dichte steht in der Formel direkt als Faktor. Salzwasser ist 1,2-mal so dicht wie Wasser, also ist der Druck in gleicher Tiefe 1,2-mal so groß: 12,0 statt 10,0 cm. Spiritus hat nur das 0,8-Fache der Dichte und liefert 8,0 cm.

Weil der Druck mit der Tiefe wächst, ist er an der Unterseite eines eingetauchten Körpers größer als an der Oberseite. Die Kräfte von unten und von oben heben sich nicht auf: Der Rest ist der [[auftrieb]].`,
    zh: `想象一根水柱，竖直立在面积 A 上方，高 h。它的体积 V = A · h，质量 m = ρ · A · h，重力 G = ρ · A · h · g。这个力压在面积 A 上。压强等于力除以面积：p = G / A。面积 A 被约掉，剩下 **p = ρ · g · h**。

所以只有你上方的水有多高才重要，而不是容器里一共有多少水。细而高的管子，底部压强与同样水位的宽水池相同（液体压强佯谬）。

为什么压强也会朝侧面和向上？液体的粒子可以自由地相互滑动，因此会把压强向四面八方传递，就像挤得紧紧的人群，从各个方向都被推。所以水会从侧壁的孔里喷出来。

密度在公式里直接是一个因子。盐水的密度是水的 1.2 倍，所以同一深度的压强也是 1.2 倍：12.0 cm 而不是 10.0 cm。酒精的密度只有水的 0.8 倍，得到 8.0 cm。

由于压强随深度增大，浸没物体下表面的压强比上表面大。下面向上的力和上面向下的力不能抵消，剩下的就是[[auftrieb]]。`,
    en: `Imagine a column of water standing vertically on an area A, h high. It has the volume V = A · h, the mass m = ρ · A · h and the weight G = ρ · A · h · g. This force presses on the area A. Pressure is force divided by area: p = G / A. The area cancels, and what is left is **p = ρ · g · h**.

That is why only the height of the water above you counts, not how much water the vessel holds in total. A thin tall tube produces the same pressure at the bottom as a wide basin with the same filling height (hydrostatic paradox).

Why does the pressure also act sideways and upwards? The particles of a liquid can slide freely past each other. So they pass the pressure on to all sides, a bit like a tightly packed crowd in which you are pushed from every direction. That is why water spurts from a hole in a side wall.

The density is a direct factor in the formula. Salt water is 1.2 times as dense as water, so the pressure at the same depth is 1.2 times as big: 12.0 instead of 10.0 cm. Spirit is only 0.8 times as dense and gives 8.0 cm.

Because the pressure grows with depth, it is bigger on the underside of a submerged body than on its top. The forces from below and from above do not cancel: what is left is the [[auftrieb]].`
  },
  formula: {
    intro: {
      de: 'Die Formel entsteht aus dem Gewicht der Flüssigkeitssäule über der Messstelle. Sie gilt für eine ruhende Flüssigkeit mit überall gleicher Dichte, wenn h die Tiefe unter der Oberfläche ist. p ist der Druck allein durch die Flüssigkeit (Überdruck), der Luftdruck kommt nicht dazu.',
      zh: '公式来自测量点上方液柱的重力。它适用于静止、密度处处相同的液体，h 是液面以下的深度。p 只是液体产生的压强（超出大气压的部分），不含大气压。',
      en: 'The formula comes from the weight of the column of liquid above the measuring point. It holds for a liquid at rest with the same density everywhere, where h is the depth below the surface. p is the pressure due to the liquid alone (gauge pressure), without the air pressure.'
    },
    eq: 'p = ρ · g · h',
    read: {
      de: 'Druck gleich Dichte mal Ortsfaktor mal Tiefe.',
      zh: '压强等于密度乘以 g 再乘以深度。',
      en: 'pressure equals density times g times depth.'
    },
    symbols: [
      ['p', { de: 'Schweredruck in Pascal (Pa): 1 Pa = 1 N/m²; 1 hPa = 100 Pa; 1 bar = 100 000 Pa', zh: '液体压强，单位帕斯卡（Pa）：1 Pa = 1 N/m²；1 hPa = 100 Pa；1 bar = 100 000 Pa', en: 'pressure due to the liquid in pascal (Pa): 1 Pa = 1 N/m²; 1 hPa = 100 Pa; 1 bar = 100,000 Pa' }],
      ['ρ', { de: 'Dichte der Flüssigkeit in kg/m³ (Wasser: 1000 kg/m³)', zh: '液体的密度，单位 kg/m³（水：1000 kg/m³）', en: 'density of the liquid in kg/m³ (water: 1000 kg/m³)' }],
      ['g', { de: 'Ortsfaktor, 9,81 N/kg', zh: '重力系数 g，9.81 N/kg', en: 'gravitational field strength, 9.81 N/kg' }],
      ['h', { de: 'Tiefe unter der Flüssigkeitsoberfläche in m', zh: '液面以下的深度，单位 m', en: 'depth below the liquid surface in m' }]
    ],
    example: {
      de: `Wasser, 20 cm = 0,2 m: p = 1000 kg/m³ · 9,81 N/kg · 0,2 m = **1962 Pa**, der Wert aus deiner Tabelle.

Salzwasser, 10 cm = 0,1 m: p = 1200 kg/m³ · 9,81 N/kg · 0,1 m ≈ 1177 Pa ≈ **11,8 hPa**. Das ist das 1,2-Fache der 981 Pa von Wasser.

Tiefe 10 m: p = 1000 kg/m³ · 9,81 N/kg · 10 m = 98 100 Pa ≈ **1 bar** (nur vom Wasser, ohne Luftdruck). Etwa alle 10 m Wassertiefe kommt also 1 bar dazu.

Wichtig: Rechne Zentimeter in Meter um und die Dichte in kg/m³ (1 g/cm³ = 1000 kg/m³).`,
      zh: `水，深度 20 cm = 0.2 m：p = 1000 kg/m³ × 9.81 N/kg × 0.2 m = **1962 Pa**——这就是你表格里的数值。

盐水，10 cm = 0.1 m：p = 1200 kg/m³ × 9.81 N/kg × 0.1 m ≈ 1177 Pa ≈ **11.8 hPa**。这是水的 981 Pa 的 1.2 倍。

深度 10 m：p = 1000 kg/m³ × 9.81 N/kg × 10 m = 98 100 Pa ≈ **1 bar**（只是水产生的，不含大气压）。水深每增加约 10 m，压强增加约 1 bar。

注意：代入公式前，要把厘米换算成米，密度用 kg/m³（1 g/cm³ = 1000 kg/m³）。`,
      en: `Water, depth 20 cm = 0.2 m: p = 1000 kg/m³ · 9.81 N/kg · 0.2 m = **1962 Pa** – that is the value in your table.

Salt water, 10 cm = 0.1 m: p = 1200 kg/m³ · 9.81 N/kg · 0.1 m ≈ 1177 Pa ≈ **11.8 hPa**. That is 1.2 times the value for water, 981 Pa.

Depth 10 m: p = 1000 kg/m³ · 9.81 N/kg · 10 m = 98,100 Pa ≈ **1 bar** (from the water alone, without air pressure). So about every 10 m of water depth adds 1 bar.

Important: convert centimetres to metres before you put them in, and use the density in kg/m³ (1 g/cm³ = 1000 kg/m³).`
    },
    deeper: {
      de: 'Zum Schweredruck der Flüssigkeit kommt an der Oberfläche eines offenen Gefäßes noch der Luftdruck dazu, etwa 1 bar. Die Sonde im U-Rohr misst nur den Überdruck durch das Wasser, weil auf der offenen Seite des U-Rohrs derselbe Luftdruck wirkt. Ein Taucher in 10 m Tiefe spürt daher insgesamt etwa 2 bar (absolut).',
      zh: '在敞口容器的液面上，除了液体压强之外还有大气压，约 1 bar。U 形管上的探头只测出水产生的那部分压强，因为 U 形管开口一侧受到的是同样的大气压。因此 10 m 深处的潜水员总共承受约 2 bar。',
      en: 'At the surface of an open vessel the air pressure of about 1 bar comes on top of the pressure due to the liquid. The probe with the U-tube only measures the part due to the water, because the same air pressure acts on the open side of the U-tube. A diver at 10 m depth therefore feels about 2 bar in total.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wasser drückt nur nach unten, weil es von der Schwerkraft nach unten gezogen wird.“', zh: '“水只向下压，因为重力把它往下拉。”', en: '"Water only presses downwards, because gravity pulls it down."' },
      fix: {
        de: 'Die Schwerkraft erzeugt den Druck, aber die Flüssigkeit gibt ihn in alle Richtungen weiter. In 10 cm Tiefe hast du nach unten, zur Seite und nach oben Δh = 10,0 cm gemessen.',
        zh: '重力使压强产生，但液体会把压强向各个方向传递。在 10 cm 深处，你向下、向侧面、向上测得的都是 Δh = 10.0 cm。',
        en: 'Gravity causes the pressure, but the liquid passes it on in all directions. At 10 cm depth you measured Δh = 10.0 cm downwards, sideways and upwards.'
      }
    },
    {
      claim: { de: '„In einem breiten Becken ist der Druck am Boden größer, weil mehr Wasser darin ist.“', zh: '“宽水池里水更多，所以底部压强更大。”', en: '"In a wide basin the pressure at the bottom is bigger, because there is more water in it."' },
      fix: {
        de: 'Im Becken ruht zwar mehr Gewicht auf dem Boden, aber die Bodenfläche ist auch größer. Der Druck ist Kraft pro Fläche und hängt nur von der Höhe ab: p = ρ · g · h. Bei gleicher Füllhöhe ist er in schmalem und breitem Gefäß gleich.',
        zh: '水池里虽然整个池底上承受的重量更大，但池底面积也更大。压强是单位面积上的力，只取决于液体的高度：p = ρ · g · h。水位相同时，细容器和粗容器底部的压强相同。',
        en: 'In the basin more weight does rest on the whole bottom, but the bottom area is bigger too. Pressure is force per area, and it depends only on the height of the liquid: p = ρ · g · h. With the same filling height it is the same in a narrow and a wide vessel.'
      }
    },
    {
      claim: { de: '„In 20 cm Tiefe ist der Druck 20 Pa, denn Druck = Tiefe in cm.“', zh: '“20 cm 深处的压强是 20 Pa，因为压强等于深度的厘米数。”', en: '"At a depth of 20 cm the pressure is 20 Pa, because pressure = depth in cm."' },
      fix: {
        de: 'Das U-Rohr zeigt Δh in cm an, das ist eine Länge und kein Druck. Der Druck ist p = ρ · g · h = 1000 kg/m³ · 9,81 N/kg · 0,2 m = 1962 Pa. Δh und p sind proportional, aber nicht gleich.',
        zh: 'U 形管显示的 Δh 以 cm 为单位，那是长度，不是压强。压强是 p = ρ · g · h = 1000 kg/m³ × 9.81 N/kg × 0.2 m = 1962 Pa。Δh 与 p 成正比，但并不相等。',
        en: 'The U-tube shows Δh in cm, which is a length, not a pressure. The pressure is p = ρ · g · h = 1000 kg/m³ · 9.81 N/kg · 0.2 m = 1962 Pa. Δh and p are proportional, but not equal.'
      }
    },
    {
      claim: { de: '„Eine dichtere Flüssigkeit macht den Druck nur dann größer, wenn mehr davon da ist.“', zh: '“密度大的液体只有数量更多时，压强才更大。”', en: '"A denser liquid only gives a bigger pressure if there is more of it."' },
      fix: {
        de: 'Die Menge ist egal, es zählt die Dichte. In 10 cm Tiefe war Δh bei Salzwasser 12,0 cm und bei Spiritus 8,0 cm, obwohl die Wanne gleich voll war: Der Druck ist proportional zur Dichte.',
        zh: '与数量无关，起作用的是密度。在 10 cm 深处，盐水的 Δh 是 12.0 cm，酒精是 8.0 cm，水槽装得一样满：压强与密度成正比。',
        en: 'The amount does not matter, the density does. At 10 cm depth Δh was 12.0 cm for salt water and 8.0 cm for spirit, although the tank was equally full: the pressure is proportional to the density.'
      }
    }
  ],
  life: {
    de: `**Staudamm:** Der Druck wächst mit der Tiefe, deshalb ist die Mauer unten am dicksten. Ein Stausee mit 100 m Wassertiefe erzeugt am Grund (mit g ≈ 10 N/kg) etwa 10 bar Überdruck, das sind rund 1 000 000 Pa.

**Tauchen:** Wer 10 m tief taucht, spürt zum Luftdruck von etwa 1 bar noch etwa 1 bar durch das Wasser, zusammen also etwa 2 bar. Beim Druckausgleich pustet man Luft ins Mittelohr, damit hinter dem Trommelfell derselbe Druck herrscht. Wer schnell aufsteigt, riskiert Gasbläschen im Blut.

**Gießkanne und Schlauchwaage:** In verbundenen Gefäßen steht die Flüssigkeit überall gleich hoch, weil sonst der Druck am tiefsten Punkt nicht überall gleich wäre. Das nutzt die Schlauchwaage auf der Baustelle: Das Wasser in einem durchsichtigen Schlauch steht an beiden Enden gleich hoch.

**Auftrieb:** Der Druckunterschied zwischen Unter- und Oberseite erklärt, warum Schiffe schwimmen.

**Wasserturm:** In der nächsten Lektion, „Der Wasserturm: Wasserdruck in jedem Stockwerk“, wendest du die Formel auf eine ganze Stadt an: Wie viel Druck kommt aus dem Hahn im Erdgeschoss, wie viel im obersten Stock?`,
    zh: `**水坝：** 压强随深度增大，所以坝体下部最厚。水深 100 m 的水库，坝底（取 g ≈ 10 N/kg）水产生的压强约 10 bar，也就是约 1 000 000 Pa。

**潜水：** 潜到 10 m 深处时，除了约 1 bar 的大气压，水还产生约 1 bar 的压强，合计约 2 bar。做压力平衡时，要把空气吹进中耳，使鼓膜后面有同样的压强。快速上浮的人，血液中会形成气泡。

**浇花壶与软管水平仪：** 在连通器中，液体到处一样高，否则最深处的压强就不会处处相等。工地上的软管水平仪利用了这一点：透明软管两端的水面一样高。

**浮力：** 物体上下表面的压强差，说明了船为什么能浮起来。

**水塔：** 下一课“水塔：每层楼的水压”里，你会把公式用到整座城市：一楼的水龙头出水压强多大，顶楼多大？`,
    en: `**Dam:** the pressure grows with depth, so the wall is thickest at the bottom. A reservoir 100 m deep produces about 10 bar of gauge pressure at the bottom (with g ≈ 10 N/kg), that is around 1,000,000 Pa.

**Diving:** at 10 m depth you feel about 1 bar from the water on top of the air pressure of about 1 bar, so about 2 bar altogether. When you equalise, you blow air into the middle ear so that the same pressure is behind the eardrum. Someone who rises quickly risks gas bubbles in the blood.

**Watering can and hose level:** in connected vessels the liquid stands equally high everywhere, because otherwise the pressure at the deepest point would not be the same everywhere. A hose level on a building site uses this: the water in a clear hose stands at the same height at both ends.

**Buoyancy:** the pressure difference between the underside and the top of a body explains why ships float.

**Water tower:** in the next lesson, "The water tower: water pressure on every floor", you apply the formula to a whole town: how much pressure comes from the tap on the ground floor, and how much on the top floor?`
  },
  quiz: [
    {
      q: { de: 'Wie groß ist der Schweredruck in Salzwasser (ρ = 1200 kg/m³) in 30 cm Tiefe? Rechne mit g = 10 N/kg und ohne Luftdruck.', zh: '盐水（ρ = 1200 kg/m³）中 30 cm 深处的液体压强是多少？取 g = 10 N/kg，不计大气压。', en: 'How large is the pressure due to salt water (ρ = 1200 kg/m³) at a depth of 30 cm? Use g = 10 N/kg and ignore the air pressure.' },
      options: [
        { de: '3600 Pa', zh: '3600 Pa', en: '3600 Pa' },
        { de: '360 Pa', zh: '360 Pa', en: '360 Pa' },
        { de: '36 Pa', zh: '36 Pa', en: '36 Pa' },
        { de: '36 000 Pa', zh: '36 000 Pa', en: '36,000 Pa' }
      ],
      answer: 0,
      explain: { de: '30 cm = 0,3 m, also p = 1200 kg/m³ · 10 N/kg · 0,3 m = 3600 Pa. Wer die Tiefe in cm einsetzt, liegt um den Faktor 100 daneben.', zh: '30 cm = 0.3 m，所以 p = 1200 kg/m³ × 10 N/kg × 0.3 m = 3600 Pa。把深度直接按厘米代入，结果就差了 100 倍。', en: '30 cm = 0.3 m, so p = 1200 kg/m³ · 10 N/kg · 0.3 m = 3600 Pa. Putting in the depth in cm puts you off by a factor of 100.' }
    },
    {
      q: { de: 'Ein Taucher ist in einem See 20 m tief. Wie groß ist der Gesamtdruck auf ihn? Rechne mit ρ = 1000 kg/m³, g = 10 N/kg und einem Luftdruck von 1 bar an der Oberfläche.', zh: '一名潜水员在湖中 20 m 深处。他受到的总压强是多少？取 ρ = 1000 kg/m³，g = 10 N/kg，水面上的大气压为 1 bar。', en: 'A diver is 20 m deep in a lake. How large is the total pressure on them? Use ρ = 1000 kg/m³, g = 10 N/kg and an air pressure of 1 bar at the surface.' },
      options: [
        { de: '3 bar', zh: '3 bar', en: '3 bar' },
        { de: '2 bar', zh: '2 bar', en: '2 bar' },
        { de: '1 bar', zh: '1 bar', en: '1 bar' },
        { de: '20 bar', zh: '20 bar', en: '20 bar' }
      ],
      answer: 0,
      explain: { de: 'Das Wasser erzeugt p = 1000 kg/m³ · 10 N/kg · 20 m = 200 000 Pa = 2 bar. Dazu kommt der Luftdruck von 1 bar: zusammen 3 bar.', zh: '水产生的压强 p = 1000 kg/m³ × 10 N/kg × 20 m = 200 000 Pa = 2 bar。再加上 1 bar 的大气压：合计 3 bar。', en: 'The water produces p = 1000 kg/m³ · 10 N/kg · 20 m = 200,000 Pa = 2 bar. On top comes the air pressure of 1 bar: 3 bar altogether.' }
    },
    {
      q: { de: 'Die Sonde liegt in Wasser 20 cm tief. Die Öffnung zeigt zuerst nach unten, dann nach oben. Was ändert sich am U-Rohr?', zh: '探头在水中 20 cm 深处。开口先朝下，再朝上。U 形管上有什么变化？', en: 'The probe is 20 cm deep in water. The opening first faces down, then up. What changes on the U-tube?' },
      options: [
        { de: 'Nichts: Beide Male zeigt es Δh = 20,0 cm.', zh: '没有变化：两次都显示 Δh = 20.0 cm。', en: 'Nothing: both times it shows Δh = 20.0 cm.' },
        { de: 'Nach oben ist Δh kleiner, weil das Wasser dort nur von oben kommt.', zh: '朝上时 Δh 更小，因为水只从上面来。', en: 'Facing up Δh is smaller, because the water only comes from above.' },
        { de: 'Nach oben ist Δh größer, weil dort weniger Wasser steht.', zh: '朝上时 Δh 更大，因为那边的水更少。', en: 'Facing up Δh is bigger, because there is less water there.' }
      ],
      answer: 0,
      explain: { de: 'Der Druck hängt nur von der Tiefe ab (hier 20 cm), nicht von der Richtung der Öffnung. Die Flüssigkeit gibt den Druck in alle Richtungen gleich weiter.', zh: '压强只取决于深度（这里是 20 cm），与开口方向无关。液体把压强向各个方向同样地传递。', en: 'The pressure depends only on the depth (here 20 cm), not on the direction of the opening. The liquid passes the pressure on equally in all directions.' }
    }
  ],
  ledger: [
    { v: 490.5, calc: () => 1000 * 9.81 * 0.05, note: 'p at 5 cm water in Pa' },
    { v: 981, calc: () => 1000 * 9.81 * 0.1, note: 'p at 10 cm water in Pa' },
    { v: 1962, calc: () => 1000 * 9.81 * 0.2, note: 'p at 20 cm water in Pa' },
    { v: 12, calc: () => 10 * 1200 / 1000, note: 'dh salt water at 10 cm' },
    { v: 8, calc: () => 10 * 800 / 1000, note: 'dh spirit at 10 cm' },
    { v: 11.8, calc: () => 1200 * 9.81 * 0.1 / 100, note: 'p salt water at 10 cm in hPa' },
    { v: 7.8, calc: () => 800 * 9.81 * 0.1 / 100, note: 'p spirit at 10 cm in hPa' },
    { v: 1177, calc: () => 1200 * 9.81 * 0.1, approx: true, note: 'p salt water at 10 cm in Pa' },
    { v: 98100, calc: () => 1000 * 9.81 * 10, note: 'p at 10 m depth in Pa' },
    { v: 1.2, calc: () => 1200 / 1000, note: 'salt/water density ratio' },
    { v: 0.8, calc: () => 800 / 1000, note: 'spirit/water density ratio' },
    { v: 1000000, calc: () => 1000 * 10 * 100, note: 'dam 100 m, g=10, Pa' },
    { v: 100000, calc: () => 1 * 100000, note: '1 bar in Pa' },
    { v: 0.2, calc: () => 20 / 100, note: '20 cm in m' },
    { v: 0.1, calc: () => 10 / 100, note: '10 cm in m' },
    { v: 0.3, calc: () => 30 / 100, note: '30 cm in m' },
    { v: 360, calc: () => 1200 * 10 * 0.03, note: 'quiz 1 wrong option (cm as m/10)' },
    { v: 36, calc: () => 1200 * 10 * 0.003, note: 'quiz 1 wrong option' },
    { v: 36000, calc: () => 1200 * 10 * 3, note: 'quiz 1 wrong option' },
    { v: 3600, calc: () => 1200 * 10 * 0.3, note: 'quiz 1' },
    { v: 200000, calc: () => 1000 * 10 * 20, note: 'quiz 2: water pressure at 20 m in Pa' }
  ]
});
