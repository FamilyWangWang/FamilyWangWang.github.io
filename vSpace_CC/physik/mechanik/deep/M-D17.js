/* M-D17 · Wissen: Der Hohmann-Transfer: Flug zum Mars / 霍曼转移：飞往火星 / The Hohmann transfer: flight to Mars */
Lab.deep({
  id: 'M-D17',
  lead: {
    de: 'Eine Raumsonde fliegt nicht geradeaus zum Mars, sondern auf einer halben [[ellipse|Ellipse]] um die Sonne, die die Erdbahn und die Marsbahn berührt: dem [[hohmann_transfer|Hohmann-Transfer]]. Er braucht nur zwei kurze Schübe, und die Flugdauer folgt aus dem dritten keplerschen Gesetz. Weil der Mars unterwegs weiterwandert, muss man ihn nicht dort anpeilen, wo er beim Start steht, sondern dort, wo er in 259 Tagen ist.',
    zh: '探测器并不是径直飞向火星，而是沿着绕太阳的半个[[ellipse|椭圆]]飞行，这个椭圆与地球轨道和火星轨道相切：这就是[[hohmann_transfer]]。它只需要两次短暂的推进，飞行时间由开普勒第三定律得出。由于火星在途中不断前进，瞄准的不是它出发时所在的位置，而是它 259 天后所在的位置。',
    en: 'A space probe does not fly straight to Mars but on half an [[ellipse|ellipse]] around the Sun that touches the orbit of the Earth and the orbit of Mars: the [[hohmann_transfer|Hohmann transfer]]. It needs only two short burns, and the flight time follows from Kepler’s third law. Because Mars keeps moving on the way, you do not aim at where it is at launch but at where it will be in 259 days.'
  },
  seen: {
    de: `In der Simulation hast du Sonne, Erdbahn und Marsbahn von oben gesehen. Wir behandeln beide Bahnen als Kreise in derselben Ebene, die Erde im Abstand 1 [[astronomische_einheit|AE]] von der Sonne, den Mars bei 1,52 AE. Die Sonde hat die Erde schon verlassen und kreist zunächst mit ihr um die Sonne, mit 29,8 km/s.

Dann hast du am Triebwerk gedreht – in Flugrichtung. Die Bahn wurde zu einer Ellipse: Ihr sonnennächster Punkt liegt auf der Erdbahn, ihr sonnenfernster auf der Marsbahn. Ihre große Halbachse ist der Mittelwert der beiden Bahnradien, a = (1 + 1,52) / 2 ≈ 1,26 AE.

Beim ersten Versuch bist du gestartet, als Mars und Erde von der Sonne aus in dieselbe Richtung zeigten (Startwinkel 0°). Die Sonde flog 259 Tage und kam an einer leeren Stelle an: Sie hatte 180° der Ellipse geschafft, der Mars aber nur 136° auf seiner Bahn. Beim zweiten Versuch hast du den Mars passend vorausgeschickt, und zwar um 44° – dann trafen sich beide nach 259 Tagen am sonnenfernsten Punkt.

<table><tr><th></th><th>Start</th><th>Ankunft</th></tr><tr><td>Sonde auf der Ellipse</td><td>32,7 km/s</td><td>21,5 km/s</td></tr><tr><td>Planet auf seiner Kreisbahn</td><td>Erde 29,8 km/s</td><td>Mars 24,1 km/s</td></tr><tr><td>Unterschied</td><td>+2,9 km/s</td><td>+2,6 km/s</td></tr></table>

Am Ziel ist die Sonde also langsamer als der Mars. Sie muss ein zweites Mal beschleunigen, sonst fällt sie auf ihrer Ellipse zurück in Richtung Erdbahn.

Für die **Venus** (0,72 AE, innerhalb der Erdbahn) kehrt sich alles um: Die Sonde bremst gegen die Flugrichtung um 2,5 km/s, fällt in 146 Tagen auf die Venusbahn zu, und die schnellere Venus muss beim Start 54° **hinter** der Erde stehen.`,
    zh: `在模拟中你从上方看到了太阳、地球轨道和火星轨道。我们把两条轨道都看作同一平面内的圆：地球离太阳 1 [[astronomische_einheit|AU]]，火星为 1.52 AU。探测器已经离开了地球，起初和地球一起绕太阳运行，速度为 29.8 km/s。

然后你沿飞行方向点燃了发动机。轨道变成了椭圆：近日点在地球轨道上，远日点在火星轨道上。它的半长轴是两个轨道半径的平均值，a = (1 + 1.52) / 2 ≈ 1.26 AU。

第一次尝试时，你在火星和地球从太阳看去方向相同（出发角 0°）时出发。探测器飞了 259 天，到达的却是一个空位置：它沿椭圆走了 180°，而火星在自己的轨道上只走了 136°。第二次尝试时你让火星提前出发，领先 44°——于是两者在 259 天后于远日点相遇。

<table><tr><th></th><th>出发</th><th>到达</th></tr><tr><td>探测器在椭圆上</td><td>32.7 km/s</td><td>21.5 km/s</td></tr><tr><td>行星在圆轨道上</td><td>地球 29.8 km/s</td><td>火星 24.1 km/s</td></tr><tr><td>差值</td><td>+2.9 km/s</td><td>+2.6 km/s</td></tr></table>

所以到达时探测器比火星慢。它必须第二次加速，否则会沿椭圆落回地球轨道方向。

对于**金星**（0.72 AU，在地球轨道内侧），一切都反过来：探测器逆着飞行方向减速 2.5 km/s，用 146 天向金星轨道“下落”，而速度更快的金星在出发时必须位于地球**后方** 54°。`,
    en: `In the simulation you looked down on the Sun, the Earth’s orbit and the orbit of Mars. We treat both orbits as circles in the same plane, the Earth at a distance of 1 [[astronomische_einheit|AU]] from the Sun, Mars at 1.52 AU. The probe has already left the Earth and at first circles the Sun together with it, at 29.8 km/s.

Then you fired the engine – in the direction of flight. The orbit became an ellipse: its point nearest the Sun lies on the Earth’s orbit, its farthest point on the orbit of Mars. Its semi-major axis is the mean of the two orbital radii, a = (1 + 1.52) / 2 ≈ 1.26 AU.

On the first try you launched when Mars and the Earth pointed in the same direction as seen from the Sun (launch angle 0°). The probe flew for 259 days and arrived at an empty spot: it had covered 180° of the ellipse, but Mars only 136° on its orbit. On the second try you sent Mars ahead by the right amount, 44° – then the two met after 259 days at the point farthest from the Sun.

<table><tr><th></th><th>Launch</th><th>Arrival</th></tr><tr><td>Probe on the ellipse</td><td>32.7 km/s</td><td>21.5 km/s</td></tr><tr><td>Planet on its circular orbit</td><td>Earth 29.8 km/s</td><td>Mars 24.1 km/s</td></tr><tr><td>Difference</td><td>+2.9 km/s</td><td>+2.6 km/s</td></tr></table>

So at the target the probe is slower than Mars. It must speed up a second time, or it falls back along its ellipse towards the Earth’s orbit.

For **Venus** (0.72 AU, inside the Earth’s orbit) everything is reversed: the probe brakes against its direction of flight by 2.5 km/s, falls towards the orbit of Venus for 146 days, and the faster Venus must stand 54° **behind** the Earth at launch.`
  },
  why: {
    de: `Die Sonde wird nur von der Sonne gehalten: Die [[gravitation|Gravitation]] der Sonne zieht sie auf eine [[keplergesetze|Kepler-Bahn]], und die Schwerkraft von Erde und Mars lassen wir außer Acht. Auf einer Kreisbahn passt die Geschwindigkeit genau zum Abstand. Wird die Sonde in Flugrichtung schneller, reicht die Anziehung der Sonne nicht mehr, um sie auf dem Kreis zu halten: Sie steigt nach außen. Dabei tauscht sie Bewegungsenergie gegen Lagenergie, wird also langsamer, wie ein Stein, den du nach oben wirfst. Am höchsten Punkt, dem [[aphel]], ist sie am langsamsten. Genau dort, in 1,52 AE Abstand, soll sie den Mars treffen.

Warum nimmt man gerade diese Ellipse? Ein kleinerer Schub bringt die Sonde nicht bis zur Marsbahn. Ein größerer Schub gibt eine Ellipse, die weiter hinausreicht und die Marsbahn irgendwo unterwegs schneidet, aber das kostet mehr Treibstoff. Die Ellipse, die beide Kreise genau berührt, ist der sparsamste Weg mit zwei Schüben.

Die Flugdauer liefert das dritte keplersche Gesetz. Für Bahnen um die Sonne gilt T² ∝ a³. Misst man a in AE und T in Jahren, so ist für die Erde a = 1 und T = 1, und es gilt einfach T = a^1,5. Die Transferellipse hat a = 1,26 AE, also T = 1,26^1,5 ≈ 1,42 Jahre für einen vollen Umlauf. Die Sonde fliegt nur die halbe Ellipse, vom [[perihel]] zum Aphel, also die halbe Zeit: ≈ 0,71 Jahre = 259 Tage.

Die Geschwindigkeiten auf der Ellipse folgen aus der Energieerhaltung. Für einen Kreis mit Radius r ist v = v_E · √(1 / r), wobei v_E = 29,8 km/s die Bahngeschwindigkeit der Erde ist und r in AE steht. Für die Ellipse ersetzt man 1 / r durch 2 / r − 1 / a. Daraus ergeben sich 32,7 km/s beim Start und 21,5 km/s am Ziel.

Der Startwinkel folgt aus einer einfachen Überlegung: Der Mars schafft in 259 Tagen 360° · 259 / 687 ≈ 136° (seine Umlaufzeit beträgt 687 Tage). Die Sonde legt 180° zurück. Damit sie sich treffen, muss der Mars beim Start 180° − 136° = 44° vorn sein.`,
    zh: `探测器只受太阳约束：太阳的[[gravitation]]把它拉到一条[[keplergesetze|开普勒轨道]]上，地球和火星的引力我们忽略不计。在圆轨道上，速度恰好与距离相匹配。探测器沿飞行方向加速后，太阳的引力不足以把它留在圆上，于是它向外攀升。这时它把动能换成势能，速度变小，就像向上抛的石头。在最高点，即[[aphel]]，它最慢。就在那里，距离 1.52 AU 处，它要与火星相遇。

为什么偏偏选这个椭圆？推力小一点，探测器到不了火星轨道。推力大一点，椭圆伸得更远，会在途中某处与火星轨道相交，但要多耗燃料。恰好与两个圆相切的椭圆，是两次推进中最省的路线。

飞行时间由开普勒第三定律给出。对绕太阳的轨道有 T² ∝ a³。若 a 用 AU、T 用年，则地球 a = 1，T = 1，于是简单地有 T = a^1.5。转移椭圆的 a = 1.26 AU，所以绕完整一圈需要 T = 1.26^1.5 ≈ 1.42 年。探测器只飞半个椭圆，从[[perihel]]到远日点，所以只需一半时间：≈ 0.71 年 = 259 天。

椭圆上的速度由能量守恒得出。半径为 r 的圆轨道上 v = v_E · √(1 / r)，其中 v_E = 29.8 km/s 是地球的公转速度，r 以 AU 为单位。对椭圆，把 1 / r 换成 2 / r − 1 / a。由此得出出发时 32.7 km/s，到达时 21.5 km/s。

出发角由一个简单的想法得到：火星在 259 天里走 360° · 259 / 687 ≈ 136°（它的公转周期是 687 天）。探测器走 180°。要让它们相遇，火星在出发时必须领先 180° − 136° = 44°。`,
    en: `The probe is held only by the Sun: the Sun’s [[gravitation|gravity]] pulls it onto a [[keplergesetze|Kepler orbit]], and we neglect the gravity of Earth and Mars. On a circular orbit the speed fits the distance exactly. If the probe speeds up in its direction of flight, the Sun’s pull is no longer enough to keep it on the circle: it climbs outwards. On the way it trades kinetic energy for potential energy, so it slows down, like a stone thrown upwards. At the highest point, the [[aphel|aphelion]], it is slowest. Exactly there, at a distance of 1.52 AU, it is to meet Mars.

Why this ellipse? A smaller push does not carry the probe as far as the orbit of Mars. A bigger push gives an ellipse reaching further out that crosses Mars’s orbit somewhere on the way, but it costs more fuel. The ellipse that just touches both circles is the most economical route with two burns.

The flight time comes from Kepler’s third law. For orbits around the Sun, T² ∝ a³. If a is measured in AU and T in years, then for the Earth a = 1 and T = 1, and simply T = a^1.5. The transfer ellipse has a = 1.26 AU, so a full lap takes T = 1.26^1.5 ≈ 1.42 years. The probe flies only half the ellipse, from [[perihel|perihelion]] to aphelion, so half the time: ≈ 0.71 years = 259 days.

The speeds on the ellipse follow from conservation of energy. For a circle of radius r, v = v_E · √(1 / r), where v_E = 29.8 km/s is the Earth’s orbital speed and r is in AU. For the ellipse you replace 1 / r by 2 / r − 1 / a. This gives 32.7 km/s at launch and 21.5 km/s at the target.

The launch angle follows from a simple thought: in 259 days Mars covers 360° · 259 / 687 ≈ 136° (its orbital period is 687 days). The probe covers 180°. For them to meet, Mars must be 180° − 136° = 44° ahead at launch.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln reichen für den ganzen Flug: das dritte keplersche Gesetz für die Dauer und die Energiebilanz für die Geschwindigkeit.',
      zh: '整个飞行只需要两个公式：用开普勒第三定律求时间，用能量守恒求速度。',
      en: 'Two formulas are enough for the whole flight: Kepler’s third law for the duration and the energy balance for the speed.'
    },
    eq: 't = 0,5 · a^1,5   und   v = v_E · √(2 / r − 1 / a)',
    read: {
      de: 'Flugdauer gleich 0,5 mal große Halbachse hoch 1,5 (in Jahren, a in AE). Geschwindigkeit gleich Erdgeschwindigkeit mal Wurzel aus (2 / r − 1 / a).',
      zh: '飞行时间等于 0.5 乘以半长轴的 1.5 次方（单位年，a 以 AU 计）。速度等于地球速度乘以根号下（2 / r − 1 / a）。',
      en: 'Flight time equals 0.5 times the semi-major axis to the power 1.5 (in years, a in AU). Speed equals Earth’s speed times the square root of (2 / r − 1 / a).'
    },
    symbols: [
      ['a', { de: 'große Halbachse der Transferellipse in AE: a = (r₁ + r₂) / 2', zh: '转移椭圆的半长轴，单位 AU：a = (r₁ + r₂) / 2', en: 'semi-major axis of the transfer ellipse in AU: a = (r₁ + r₂) / 2' }],
      ['t', { de: 'Flugdauer in Jahren (halbe Umlaufzeit auf der Ellipse)', zh: '飞行时间，单位年（椭圆上半个周期）', en: 'flight time in years (half the period on the ellipse)' }],
      ['r', { de: 'Abstand von der Sonne in AE (Start: 1, Mars: 1,52)', zh: '到太阳的距离，单位 AU（出发：1，火星：1.52）', en: 'distance from the Sun in AU (launch: 1, Mars: 1.52)' }],
      ['v_E', { de: 'Bahngeschwindigkeit der Erde: 29,8 km/s', zh: '地球的公转速度：29.8 km/s', en: 'orbital speed of the Earth: 29.8 km/s' }]
    ],
    example: {
      de: `Mars: a = (1 + 1,52) / 2 = 1,26 AE. Dann ist a^1,5 ≈ 1,42 und t = 0,5 · 1,42 = 0,71 Jahre ≈ **259 Tage**.

Startgeschwindigkeit (r = 1): v = 29,8 · √(2 − 1 / 1,26) = 29,8 · √1,21 ≈ **32,7 km/s**, also 2,9 km/s mehr als die Erde.

Zielgeschwindigkeit (r = 1,52): v = 29,8 · √(2 / 1,52 − 1 / 1,26) = 29,8 · √0,52 ≈ **21,5 km/s**. Der Mars selbst fliegt mit 29,8 · √(1 / 1,52) ≈ 24,1 km/s, die Sonde braucht also noch 2,6 km/s mehr.`,
      zh: `火星：a = (1 + 1.52) / 2 = 1.26 AU。于是 a^1.5 ≈ 1.42，t = 0.5 · 1.42 = 0.71 年 ≈ **259 天**。

出发速度（r = 1）：v = 29.8 · √(2 − 1 / 1.26) = 29.8 · √1.21 ≈ **32.7 km/s**，比地球快 2.9 km/s。

到达速度（r = 1.52）：v = 29.8 · √(2 / 1.52 − 1 / 1.26) = 29.8 · √0.52 ≈ **21.5 km/s**。火星自己的速度是 29.8 · √(1 / 1.52) ≈ 24.1 km/s，所以探测器还需要再加 2.6 km/s。`,
      en: `Mars: a = (1 + 1.52) / 2 = 1.26 AU. Then a^1.5 ≈ 1.42 and t = 0.5 · 1.42 = 0.71 years ≈ **259 days**.

Launch speed (r = 1): v = 29.8 · √(2 − 1 / 1.26) = 29.8 · √1.21 ≈ **32.7 km/s**, which is 2.9 km/s more than the Earth.

Arrival speed (r = 1.52): v = 29.8 · √(2 / 1.52 − 1 / 1.26) = 29.8 · √0.52 ≈ **21.5 km/s**. Mars itself moves at 29.8 · √(1 / 1.52) ≈ 24.1 km/s, so the probe needs another 2.6 km/s.`
    },
    deeper: {
      de: 'Warum 26 Monate? Die Erde überholt den Mars mit der Winkelgeschwindigkeit 360° / 365 d − 360° / 687 d. Bis sie ihn wieder um denselben Winkel überholt hat, vergehen 1 / (1 / 365 − 1 / 687) ≈ 780 Tage – die synodische Periode. Genau alle 780 Tage ist der Mars der Erde wieder 44° voraus, also etwa 26 Monate.',
      zh: '为什么是 26 个月？地球追赶火星的角速度是 360° / 365 d − 360° / 687 d。地球再次以同样的角度超过火星，要经过 1 / (1 / 365 − 1 / 687) ≈ 780 天——这就是会合周期。每隔 780 天火星才又领先地球 44°，约合 26 个月。',
      en: 'Why 26 months? The Earth gains on Mars at the angular speed 360° / 365 d − 360° / 687 d. Until it has gained the same angle again, 1 / (1 / 365 − 1 / 687) ≈ 780 days pass – the synodic period. Only every 780 days is Mars 44° ahead of the Earth again, which is about 26 months.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Sonde zielt beim Start direkt auf den Mars.“', zh: '“探测器出发时直接瞄准火星。”', en: '"At launch the probe aims directly at Mars."' },
      fix: {
        de: 'Beim Start ist der Mars noch nicht dort, wo die Sonde ankommt. Beim Startwinkel 0° ging sie deshalb ins Leere: Der Mars war erst 136° weit, die Sonde schon 180°.',
        zh: '出发时火星还不在探测器将要到达的地方。所以出发角为 0° 时它扑了个空：火星才走了 136°，而探测器已走了 180°。',
        en: 'At launch Mars is not yet where the probe will arrive. With launch angle 0° it therefore went to nothing: Mars had covered only 136°, the probe already 180°.'
      }
    },
    {
      claim: { de: '„Der Hohmann-Transfer ist der schnellste Weg zum Mars.“', zh: '“霍曼转移是飞往火星最快的路线。”', en: '"The Hohmann transfer is the fastest way to Mars."' },
      fix: {
        de: 'Er ist der sparsamste Weg mit zwei Schüben, nicht der schnellste. Mit mehr Treibstoff gibt es kürzere Flüge. Die 259 Tage sind der Preis für den kleinen Schub.',
        zh: '它是两次推进里最省的路线，而不是最快的。燃料更多就能飞得更短。259 天是小推力的代价。',
        en: 'It is the most economical way with two burns, not the fastest. With more fuel, shorter flights exist. The 259 days are the price of the small push.'
      }
    },
    {
      claim: { de: '„Wer beim Start in Flugrichtung beschleunigt, ist danach immer schneller als die Erde.“', zh: '“出发时沿飞行方向加速，之后探测器总是比地球快。”', en: '"Whoever speeds up in the direction of flight at launch stays faster than the Earth from then on."' },
      fix: {
        de: 'Nur am Anfang: 32,7 km/s gegen 29,8 km/s. Beim Aufstieg weg von der Sonne wird die Sonde langsamer und hat am Ziel nur noch 21,5 km/s, weniger als der Mars mit 24,1 km/s.',
        zh: '只在开始时如此：32.7 km/s 对 29.8 km/s。远离太阳上升的过程中探测器越来越慢，到达时只有 21.5 km/s，比火星的 24.1 km/s 还慢。',
        en: 'Only at the start: 32.7 km/s against 29.8 km/s. While climbing away from the Sun the probe slows down, and at the target it has only 21.5 km/s, less than Mars with 24.1 km/s.'
      }
    }
  ],
  life: {
    de: `**Startfenster:** Weil der Mars nur etwa alle 780 Tage wieder richtig steht, brechen Marsmissionen in Wellen auf. Im Sommer 2020 starteten drei Sonden zum Mars, und alle brauchten rund sieben Monate. Reale Flüge weichen etwas ab: Die Bahnen sind keine perfekten Kreise in einer Ebene.

**Treibstoff:** Jedes Kilogramm Treibstoff muss selbst mitgeflogen werden, deshalb zählt bei einer Mission jedes Meter pro Sekunde. Darum gilt der sparsame Hohmann-Weg als Maßstab.

**Mehrere Planeten:** Für die äußeren Planeten wird die Ellipse sehr lang. Zum Jupiter (5,2 AE) wären es nach dem Hohmann-Plan etwa 2,7 Jahre. Dort hilft ein Trick: sich von einem Planeten Schwung geben zu lassen. Wie das geht, zeigt die nächste Lektion, **Swing-by: Schwung holen am Planeten**.`,
    zh: `**发射窗口：** 火星只有大约每 780 天才再次处于合适的位置，所以火星任务成批出发。2020 年夏天有三个探测器飞向火星，都飞了大约七个月。实际飞行与教科书数值略有出入，因为地球和火星的轨道并不是同一平面内的正圆。

**燃料：** 每一公斤燃料都要自己一起飞，所以任务里每一米每秒都很宝贵。所以省油的霍曼路线是航天的基准。

**更多行星：** 到外行星时椭圆会变得很长。按霍曼方案飞往木星（5.2 AU）大约要 2.7 年。这时有一个窍门：让行星给探测器“借力”。怎么做，下一课**引力弹弓：借行星加速**会展示。`,
    en: `**Launch windows:** Because Mars is in the right place only about every 780 days, Mars missions set off in waves. In summer 2020 three probes launched to Mars, and all took about seven months. Real flights differ a little from the textbook value, because the orbits of Earth and Mars are not perfect circles in one plane.

**Fuel:** Every kilogram of fuel has to be carried along itself, so on a mission every metre per second counts. That is why the economical Hohmann route is the yardstick.

**More planets:** For the outer planets the ellipse becomes very long. To Jupiter (5.2 AU) the Hohmann plan would take about 2.7 years. There a trick helps: letting a planet give you speed. How that works is shown by the next lesson, **Swing-by: gaining speed at a planet**.`
  },
  quiz: [
    {
      q: { de: 'Ein Planet kreist in 3 AE Abstand von der Sonne auf einer Kreisbahn. Wie lange fliegt eine Sonde auf der Hohmann-Bahn von der Erde dorthin? (Hinweis: a = 2 AE, 2^1,5 ≈ 2,83)', zh: '一颗行星在距太阳 3 AU 处沿圆轨道运行。探测器沿霍曼轨道从地球飞到那里需要多久？（提示：a = 2 AU，2^1.5 ≈ 2.83）', en: 'A planet circles the Sun on a circular orbit at a distance of 3 AU. How long does a probe on the Hohmann orbit take from the Earth to it? (Hint: a = 2 AU, 2^1.5 ≈ 2.83)' },
      options: [
        { de: 'etwa 1,4 Jahre', zh: '约 1.4 年', en: 'about 1.4 years' },
        { de: 'etwa 2,8 Jahre', zh: '约 2.8 年', en: 'about 2.8 years' },
        { de: 'etwa 0,7 Jahre', zh: '约 0.7 年', en: 'about 0.7 years' },
        { de: 'etwa 3 Jahre', zh: '约 3 年', en: 'about 3 years' }
      ],
      answer: 0,
      explain: { de: 'Ein voller Umlauf auf der Ellipse dauert 2,83 Jahre, die Sonde fliegt nur die Hälfte: 2,83 / 2 ≈ 1,4 Jahre. 2,8 Jahre wäre der volle Umlauf.', zh: '在椭圆上绕一整圈需要 2.83 年，探测器只飞一半：2.83 / 2 ≈ 1.4 年。2.8 年是整圈。', en: 'A full lap on the ellipse takes 2.83 years, the probe flies only half: 2.83 / 2 ≈ 1.4 years. 2.8 years would be the full lap.' }
    },
    {
      q: { de: 'Eine Sonde hat die Erde verlassen und soll zur Venus fliegen. Welche Bahngeschwindigkeit hat sie unmittelbar nach dem Bremsschub (Sonne als Bezug, Schwerkraft der Erde vernachlässigt)?', zh: '探测器已离开地球，要飞往金星。制动推进之后，它刚好具有多大的轨道速度（以太阳为参照，忽略地球引力）？', en: 'A probe has left the Earth and is to fly to Venus. What orbital speed does it have right after the braking burn (Sun as reference, Earth’s gravity neglected)?' },
      options: [
        { de: 'etwa 27,3 km/s, kleiner als die 29,8 km/s der Erde', zh: '约 27.3 km/s，比地球的 29.8 km/s 小', en: 'about 27.3 km/s, less than the Earth’s 29.8 km/s' },
        { de: 'etwa 32,3 km/s, größer als die 29,8 km/s der Erde', zh: '约 32.3 km/s，比地球的 29.8 km/s 大', en: 'about 32.3 km/s, more than the Earth’s 29.8 km/s' },
        { de: 'genau 29,8 km/s, die Geschwindigkeit der Erde', zh: '正好 29.8 km/s，即地球的速度', en: 'exactly 29.8 km/s, the speed of the Earth' }
      ],
      answer: 0,
      explain: { de: '29,8 km/s − 2,5 km/s ≈ 27,3 km/s. Wer nach innen will, muss langsamer werden als die Erde.', zh: '29.8 km/s − 2.5 km/s ≈ 27.3 km/s。想向内飞，就必须比地球慢。', en: '29.8 km/s − 2.5 km/s ≈ 27.3 km/s. Whoever wants to go inwards must become slower than the Earth.' }
    },
    {
      q: { de: 'Warum gibt es Marsstarts nur etwa alle 26 Monate im Hohmann-Plan?', zh: '为什么按霍曼方案，火星任务大约每 26 个月才有一次发射？', en: 'Why are there Mars launches in the Hohmann plan only about every 26 months?' },
      options: [
        { de: 'Erst alle 780 Tage ist der Mars der Erde wieder 44° voraus, und nur dann trifft die Sonde ihn.', zh: '火星每隔 780 天才又领先地球 44°，只有这时探测器才能与它相遇。', en: 'Only every 780 days is Mars 44° ahead of the Earth again, and only then does the probe meet it.' },
        { de: 'Das Triebwerk muss so lange abkühlen.', zh: '发动机需要冷却这么久。', en: 'The engine has to cool down that long.' },
        { de: 'Die Sonde fliegt 26 Monate lang.', zh: '探测器要飞 26 个月。', en: 'The probe flies for 26 months.' }
      ],
      answer: 0,
      explain: { de: 'Der Startwinkel muss 44° betragen, und dieselbe Stellung der beiden Planeten kehrt nach 780 Tagen wieder, gut zwei Jahren. Der Flug selbst dauert nur 259 Tage.', zh: '出发角必须是 44°，而两颗行星的这个相对位置每隔 780 天（两年多）才重复一次。飞行本身只需 259 天。', en: 'The launch angle must be 44°, and the same positions of the two planets come back after 780 days, a little over two years. The flight itself takes only 259 days.' }
    }
  ],
  ledger: [
    { v: 29.8, calc: () => 29.78, approx: true, note: 'Earth orbital speed km/s' },
    { v: 1.26, calc: () => (1 + 1.524) / 2, approx: true, note: 'semi-major axis in AU' },
    { v: 1.42, calc: () => Math.round(1.262 ** 1.5 * 100) / 100, note: 'full period on ellipse in years' },
    { v: 0.71, calc: () => Math.round(0.5 * 1.262 ** 1.5 * 100) / 100, note: 'flight time in years' },
    { v: 259, calc: () => Math.round(0.5 * 1.262 ** 1.5 * 365.25), note: 'flight days to Mars' },
    { v: 136, calc: () => Math.round(360 * 258.91 / 686.98), note: 'Mars angle in flight time' },
    { v: 44, calc: () => 180 - 136, note: 'launch angle' },
    { v: 32.7, calc: () => Math.round(29.78 * Math.sqrt(2 - 1 / 1.262) * 10) / 10, note: 'speed at launch km/s' },
    { v: 21.5, calc: () => Math.round(29.78 * Math.sqrt(2 / 1.524 - 1 / 1.262) * 10) / 10, note: 'speed at Mars orbit km/s' },
    { v: 24.1, calc: () => Math.round(29.78 / Math.sqrt(1.524) * 10) / 10, note: 'Mars orbital speed' },
    { v: 2.9, calc: () => Math.round((29.78 * Math.sqrt(2 - 1 / 1.262) - 29.78) * 10) / 10, note: 'launch dv' },
    { v: 2.6, calc: () => Math.round((29.78 / Math.sqrt(1.524) - 29.78 * Math.sqrt(2 / 1.524 - 1 / 1.262)) * 10) / 10, note: 'arrival dv' },
    { v: 1.21, calc: () => Math.round((2 - 1 / 1.262) * 100) / 100, note: 'radicand at launch' },
    { v: 0.52, calc: () => Math.round((2 / 1.524 - 1 / 1.262) * 100) / 100, note: 'radicand at Mars' },
    { v: 780, calc: () => Math.round(1 / (1 / 365.25 - 1 / 686.98)), note: 'synodic period days' },
    { v: 146, calc: () => Math.round(0.5 * ((1 + 0.7233) / 2) ** 1.5 * 365.25), note: 'flight days to Venus' },
    { v: 2.5, calc: () => Math.round((29.78 - 29.78 * Math.sqrt(2 - 1 / ((1 + 0.7233) / 2))) * 10) / 10, note: 'Venus braking dv' },
    { v: 27.3, calc: () => Math.round(29.78 * Math.sqrt(2 - 1 / ((1 + 0.7233) / 2)) * 10) / 10, note: 'speed after braking' },
    { v: 54, calc: () => Math.round(360 * 146.07 / 224.7 - 180), note: 'Venus behind Earth by 54 deg' },
    { v: 2.83, calc: () => Math.round(2 ** 1.5 * 100) / 100, note: 'full period quiz 1' },
    { v: 1.4, calc: () => Math.round(2 ** 1.5 / 2 * 10) / 10, note: 'quiz 1 answer' },
    { v: 2.7, calc: () => Math.round(0.5 * 3.1 ** 1.5 * 10) / 10, note: 'Jupiter transfer years' },
    { v: 0.72, calc: () => 0.7233, approx: true, note: 'Venus orbit radius AU' },
    { v: 687, calc: () => 686.98, approx: true, note: 'Mars period days' },
    { v: 1.52, calc: () => 1.524, approx: true, note: 'Mars orbit radius AU' },
    { v: 32.3, calc: () => 29.8 + 2.5, note: 'wrong option quiz 2' }
  ]
});
