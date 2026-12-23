/* U-D02 · Wissen: Die Sternparallaxe / 恒星视差 / Stellar parallax */
/* same model as STARS / parShift in sims/cosmos3d.js: shift = −p · sin(30° · m), p = 1/d */
const DIST = { prox: 1.302, sir: 2.64, vega: 7.68 }, AS = Math.PI / 180 / 3600;
const shift = (s, m) => -(1 / DIST[s]) * Math.sin(30 * m * Math.PI / 180);
Lab.deep({
  id: 'U-D02',
  lead: {
    de: 'Im Lauf eines Jahres sehen wir einen nahen Stern von verschiedenen Punkten der Erdbahn aus. Deshalb verschiebt er sich scheinbar vor den sehr fernen Sternen. Aus dieser winzigen Verschiebung, der **Parallaxe**, folgt seine Entfernung allein mit Geometrie.',
    zh: '一年之中，我们从地球轨道的不同位置观看一颗近处的恒星。因此它在非常遥远的恒星背景上看起来会移动。由这个极小的位移，即**视差**，仅靠几何就能得到它的距离。',
    en: 'In the course of a year we see a nearby star from different points of the Earth\'s orbit. So it seems to shift against the very distant stars. From this tiny shift, the **parallax**, its distance follows by geometry alone.'
  },
  seen: {
    de: `Im Labor liegt die Sonne in der Mitte, die Erde läuft auf ihrer Bahn (Radius 1 [[astronomische_einheit|AE]]) um sie herum. Rechts steht der nahe Stern, dahinter eine Wand mit sehr fernen Sternen. Die gelbe Linie geht von der Erde durch den Stern bis zur Wand: Am gelben Punkt sehen wir ihn. Mit dem Regler **Monat** hast du die Erde in Schritten von 30° weitergesetzt.

Bei **Proxima Centauri** zeigte die Anzeige: Entfernung 1,30 pc = 4,2 [[lichtjahr|Lichtjahre]], Parallaxe p = 0,768″. Im 3. Monat war die Verschiebung −0,768″, im 9. Monat +0,768″. Das Vorzeichen gibt nur die Seite an.

<table><tr><th>Stern</th><th>Entfernung</th><th>Parallaxe p</th><th>Verschiebung im 3. / 9. Monat</th></tr><tr><td>Proxima Centauri</td><td>1,30 pc</td><td>0,768″</td><td>∓0,768″</td></tr><tr><td>Sirius</td><td>2,64 pc</td><td>0,379″</td><td>∓0,379″</td></tr><tr><td>Wega</td><td>7,68 pc</td><td>0,130″</td><td>∓0,130″</td></tr></table>

Sirius ist etwa doppelt so weit wie Proxima, seine Parallaxe ist etwa halb so groß. Bei Wega im 6. Monat war die Verschiebung wie im 0. Monat null. Im Diagramm darunter ergibt die Verschiebung über die zwölf Monate eine Sinuskurve. Ein voller Durchlauf entspricht einem Umlauf der Erde, also einem Jahr. Deshalb spricht man auch von der **jährlichen Parallaxe**. Die beiden bläulichen Punkte auf der Wand markieren die Stellen, an denen wir den Stern im 3. und im 9. Monat sehen. Zwischen ihnen wandert der gelbe Punkt hin und her.`,
    zh: `实验室里太阳位于中心，地球沿轨道（半径 1 [[astronomische_einheit|AU]]）绕它运行。右边是近处的恒星，它后面是一面布满极远恒星的“墙”。黄线从地球出发，穿过这颗恒星直到墙上：黄点就是我们看到它的位置。用**月份**滑块，你让地球每次前进 30°。

对**比邻星**，读数显示：距离 1.30 pc = 4.2 [[lichtjahr|光年]]，视差 p = 0.768″。第 3 个月位移是 −0.768″，第 9 个月是 +0.768″。正负号只表示在哪一侧。

<table><tr><th>恒星</th><th>距离</th><th>视差 p</th><th>第 3 / 9 个月的位移</th></tr><tr><td>比邻星</td><td>1.30 pc</td><td>0.768″</td><td>∓0.768″</td></tr><tr><td>天狼星</td><td>2.64 pc</td><td>0.379″</td><td>∓0.379″</td></tr><tr><td>织女星</td><td>7.68 pc</td><td>0.130″</td><td>∓0.130″</td></tr></table>

天狼星的距离约为比邻星的两倍，视差约为一半。织女星在第 6 个月的位移和第 0 个月一样，都是零。下面的图表中，位移在十二个月里画出一条正弦曲线。一个完整的周期对应地球公转一圈，即一年，所以也叫**周年视差**。墙上两个浅蓝色的点标出第 3 个月和第 9 个月我们看到恒星的位置，黄点就在它们之间来回移动。`,
    en: `In the lab the Sun is in the middle and the Earth goes round it on its orbit (radius 1 [[astronomische_einheit|AU]]). On the right is the nearby star, behind it a wall of very distant stars. The yellow line runs from the Earth through the star to the wall: the yellow dot is where we see it. With the **Month** slider you moved the Earth on in steps of 30°.

For **Proxima Centauri** the readout showed: distance 1.30 pc = 4.2 [[lichtjahr|light years]], parallax p = 0.768″. In month 3 the shift was −0.768″, in month 9 it was +0.768″. The sign only gives the side.

<table><tr><th>Star</th><th>Distance</th><th>Parallax p</th><th>Shift in month 3 / 9</th></tr><tr><td>Proxima Centauri</td><td>1.30 pc</td><td>0.768″</td><td>∓0.768″</td></tr><tr><td>Sirius</td><td>2.64 pc</td><td>0.379″</td><td>∓0.379″</td></tr><tr><td>Vega</td><td>7.68 pc</td><td>0.130″</td><td>∓0.130″</td></tr></table>

Sirius is about twice as far as Proxima, and its parallax is about half as large. For Vega the shift in month 6 was zero, just as in month 0. In the diagram below, the shift over the twelve months forms a sine curve. One full cycle corresponds to one orbit of the Earth, that is one year. That is why it is also called the **annual parallax**. The two bluish dots on the wall mark where we see the star in month 3 and month 9. The yellow dot moves to and fro between them.`
  },
  why: {
    de: `Halte den Daumen vor dein Gesicht und schließe abwechselnd ein Auge. Er springt vor dem Hintergrund, weil deine Augen an zwei verschiedenen Orten sind. Hältst du ihn weiter weg, springt er weniger. Beim Stern übernehmen zwei Punkte der Erdbahn die Rolle der Augen. Ihr Abstand, die **Grundlinie**, ist bis zu 2 AE groß.

Entscheidend ist, wie weit die Erde **quer** zur Blickrichtung versetzt ist. Im 0. und 6. Monat steht sie auf der Geraden durch Sonne und Stern. Von dort sieht man den Stern in derselben Richtung wie von der Sonne. Im 3. und 9. Monat ist der seitliche Versatz mit 1 AE am größten. Dazwischen ändert er sich wie der Sinus des Bahnwinkels, daher die Sinuskurve.

Die **Parallaxe p** ist der größte Winkel der Abweichung von der Mittellage, also der halbe Gesamtausschlag. Zwischen dem 3. und 9. Monat wandert Proxima demnach um 2p = 1,54″. Gemessen wird in **Bogensekunden**: 1″ ist der 3600ste Teil eines Grades. Unter diesem Winkel erscheint eine 1-Euro-Münze aus rund 4,8 km Entfernung. Selbst der nächste Stern verschiebt sich also kaum.

**Modell und Wirklichkeit:** Das Bild ist nicht maßstäblich, und der Stern liegt in der Ebene der Erdbahn. Deshalb pendelt er auf einer Strecke. Ein Stern außerhalb dieser Ebene beschreibt am Himmel eine kleine Ellipse. Die Hintergrundsterne gelten als unendlich fern. In Wirklichkeit bewegen sich Sterne außerdem selbst durch den Raum. Diese Eigenbewegung läuft stetig in eine Richtung weiter, die Parallaxe wiederholt sich jedes Jahr. So kann man beide trennen.`,
    zh: `把拇指举在脸前，交替闭上一只眼睛。它在背景前跳动，因为两只眼睛位于两个不同的地方。拇指举得越远，跳动越小。对恒星来说，地球轨道上的两个点扮演了两只眼睛。它们之间的距离，即**基线**，最大可达 2 AU。

关键是地球在**垂直于**视线的方向上偏移了多少。第 0 和第 6 个月，地球在太阳与恒星的连线上，从那里看恒星的方向和从太阳看相同。第 3 和第 9 个月，侧向偏移达到最大值 1 AU。在这之间，偏移按轨道转角的正弦变化，所以得到正弦曲线。

**视差 p** 是偏离中间位置的最大角度，即总摆幅的一半。因此从第 3 到第 9 个月，比邻星移动 2p = 1.54″。单位是**角秒**：1″ 是一度的 3600 分之一。一枚 1 欧元硬币在大约 4.8 千米外看起来就是这么大的角度。可见即使最近的恒星也几乎不动。

**模型与现实：** 画面未按比例，而且恒星位于地球轨道平面内，所以它在一条线段上来回摆动。这个平面以外的恒星在天上画出一个小椭圆。背景恒星被当作无限远。实际上恒星本身也在空间中运动。这种自行一直朝一个方向累积，而视差每年重复一次，因此两者可以区分开。`,
    en: `Hold your thumb in front of your face and close one eye after the other. It jumps against the background because your eyes are in two different places. Hold it further away and it jumps less. For a star, two points of the Earth's orbit play the role of the eyes. Their separation, the **baseline**, is up to 2 AU.

What matters is how far the Earth is displaced **across** the line of sight. In months 0 and 6 it is on the straight line through the Sun and the star. From there the star is seen in the same direction as from the Sun. In months 3 and 9 the sideways displacement is largest, 1 AU. In between it changes like the sine of the orbital angle, hence the sine curve.

The **parallax p** is the largest angle away from the middle position, that is, half the total swing. So between month 3 and month 9 Proxima moves by 2p = 1.54″. The unit is the **arcsecond**: 1″ is one 3600th of a degree. A 1 euro coin appears under this angle from about 4.8 km away. So even the nearest star hardly moves.

**Model and reality:** the picture is not to scale, and the star lies in the plane of the Earth's orbit. So it swings to and fro along a line. A star outside this plane traces a small ellipse in the sky. The background stars are treated as infinitely far away. In reality stars also move through space themselves. This proper motion keeps adding up in one direction, while the parallax repeats every year. That is how the two can be separated.`
  },
  formula: {
    intro: {
      de: 'Je größer die Entfernung, desto kleiner der Winkel. Misst man p in Bogensekunden und d in **Parsec** (pc), ist die Formel besonders einfach:',
      zh: '距离越远，角度越小。如果 p 用角秒、d 用**秒差距**（pc）为单位，公式特别简单：',
      en: 'The greater the distance, the smaller the angle. If p is measured in arcseconds and d in **parsecs** (pc), the formula is especially simple:'
    },
    eq: { de: 'd = 1 / p    (1 pc = 3,26 ly)', zh: 'd = 1 / p    (1 pc = 3.26 ly)', en: 'd = 1 / p    (1 pc = 3.26 ly)' },
    read: {
      de: 'Entfernung in Parsec gleich eins durch die Parallaxe in Bogensekunden.',
      zh: '以秒差距为单位的距离，等于以角秒为单位的视差的倒数。',
      en: 'Distance in parsecs equals one divided by the parallax in arcseconds.'
    },
    symbols: [
      ['d', { de: 'Entfernung des Sterns in Parsec (pc)', zh: '恒星的距离，单位秒差距（pc）', en: 'distance of the star in parsecs (pc)' }],
      ['p', { de: 'jährliche Parallaxe (halbe Gesamtverschiebung) in Bogensekunden', zh: '周年视差（总位移的一半），单位角秒', en: 'annual parallax (half the total shift) in arcseconds' }],
      ['ly', { de: '[[lichtjahr]]: die Strecke, die das Licht in einem Jahr zurücklegt', zh: '[[lichtjahr]]：光在一年中走过的路程', en: '[[lichtjahr]]: the distance light travels in one year' }]
    ],
    example: {
      de: `**Proxima Centauri:** d = 1 / 0,768 pc = 1,30 pc. In Lichtjahren: 1,30 · 3,26 = 4,2.

**Wega:** d = 1 / 0,130 pc ≈ 7,7 pc ≈ 25 Lichtjahre.`,
      zh: `**比邻星：** d = 1 / 0.768 pc = 1.30 pc。换成光年：1.30 · 3.26 = 4.2。

**织女星：** d = 1 / 0.130 pc ≈ 7.7 pc ≈ 25 光年。`,
      en: `**Proxima Centauri:** d = 1 / 0.768 pc = 1.30 pc. In light years: 1.30 · 3.26 = 4.2.

**Vega:** d = 1 / 0.130 pc ≈ 7.7 pc ≈ 25 light years.`
    },
    deeper: {
      de: `Sonne, Erde (im 3. Monat) und Stern bilden ein rechtwinkliges Dreieck mit dem rechten Winkel bei der Sonne. Am Stern liegt der Winkel p, ihm gegenüber die Strecke 1 AE. Also gilt tan p = 1 AE / d.

Für sehr kleine Winkel ist tan p ≈ p im Bogenmaß. 1″ sind π / (180 · 3600) ≈ 1 / 206 265. Daraus folgt d = 1 AE / p. Für p = 1″ ist d = 206 265 AE: Das ist die Definition des Parsec. Doppelte Entfernung bedeutet halben Winkel. Proxima ist mit 1,30 pc rund 270 000 AE entfernt.`,
      zh: `太阳、地球（第 3 个月）和恒星构成一个直角三角形，直角在太阳处。恒星处的角是 p，它的对边长 1 AU。所以 tan p = 1 AU / d。

角度很小时，tan p ≈ p（弧度）。1″ 等于 π / (180 · 3600) ≈ 1 / 206 265。由此 d = 1 AU / p。当 p = 1″ 时，d = 206 265 AU：这就是秒差距的定义。距离加倍，角度减半。比邻星距离 1.30 pc，约 270 000 AU。`,
      en: `The Sun, the Earth (in month 3) and the star form a right-angled triangle with the right angle at the Sun. The angle at the star is p, and the side opposite it is 1 AU long. So tan p = 1 AU / d.

For very small angles tan p ≈ p in radians. 1″ is π / (180 · 3600) ≈ 1 / 206,265. Hence d = 1 AU / p. For p = 1″, d = 206,265 AU: that is the definition of the parsec. Twice the distance means half the angle. At 1.30 pc, Proxima is about 270,000 AU away.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Parallaxe ist der ganze Winkel zwischen den Sternpositionen im 3. und im 9. Monat.“', zh: '“视差就是第 3 个月和第 9 个月两个位置之间的整个角度。”', en: '"The parallax is the whole angle between the star\'s positions in month 3 and month 9."' },
      fix: {
        de: 'Dieser ganze Winkel ist 2p. Die Parallaxe p gehört zur Grundlinie 1 AE, nicht 2 AE. Wer den ganzen Winkel in d = 1/p einsetzt, erhält nur die halbe Entfernung.',
        zh: '整个角度是 2p。视差 p 对应的基线是 1 AU，而不是 2 AU。如果把整个角度代入 d = 1/p，算出的距离只有一半。',
        en: 'That whole angle is 2p. The parallax p belongs to a baseline of 1 AU, not 2 AU. Putting the whole angle into d = 1/p gives only half the distance.'
      }
    },
    {
      claim: { de: '„Weiter entfernte Sterne haben die größere Parallaxe.“', zh: '“越远的恒星视差越大。”', en: '"More distant stars have the larger parallax."' },
      fix: {
        de: 'Umgekehrt: Die Parallaxe ist umgekehrt proportional zur Entfernung. Wega ist rund 6-mal so weit wie Proxima und hat nur etwa ein Sechstel der Parallaxe.',
        zh: '恰恰相反：视差与距离成反比。织女星的距离约为比邻星的 6 倍，视差只有约六分之一。',
        en: 'The other way round: parallax is inversely proportional to distance. Vega is about 6 times as far as Proxima and has only about one sixth of the parallax.'
      }
    },
    {
      claim: { de: '„Der Stern pendelt tatsächlich jedes Jahr hin und her.“', zh: '“恒星每年真的在来回摆动。”', en: '"The star really swings to and fro every year."' },
      fix: {
        de: 'Im Labor steht der Stern still. Nur die Erde bewegt sich, und mit ihr die Richtung, in der wir ihn sehen.',
        zh: '实验室里恒星静止不动。运动的只有地球，我们看它的方向也随之改变。',
        en: 'In the lab the star stands still. Only the Earth moves, and with it the direction in which we see the star.'
      }
    }
  ],
  life: {
    de: `**Deine Augen:** Aus dem kleinen Unterschied zwischen den Bildern beider Augen schätzt dein Gehirn, wie weit nahe Dinge entfernt sind.

**Geschichte:** Friedrich Wilhelm Bessel gelang 1838 die erste Messung einer Sternparallaxe, am Stern 61 Cygni mit etwa 0,3″. Vorher sprach die fehlende Parallaxe scheinbar gegen die Bewegung der Erde. In Wahrheit waren die Sterne nur viel weiter weg als gedacht.

**Heute:** Die europäische Raumsonde Gaia hat die Parallaxen von mehr als einer Milliarde Sterne gemessen. Auf solchen Entfernungen bauen die Verfahren für noch fernere Objekte auf. Man eicht zum Beispiel an nahen Sternen, wie hell ein bestimmter Sterntyp wirklich leuchtet. Findet man denselben Typ weit draußen, verrät seine scheinbare Helligkeit, wie fern er ist.

Von den Sternen zurück zum Mond: Die nächste Lektion fragt „Warum nicht jeden Monat eine Finsternis?“.`,
    zh: `**你的眼睛：** 大脑根据两只眼睛看到的画面之间的微小差别，估计近处物体的远近。

**历史：** 1838 年，弗里德里希·威廉·贝塞尔首次成功测出恒星视差：天鹅座 61 星，约 0.3″。在此之前，观测不到视差似乎是反对地球运动的理由。其实只是恒星比人们设想的远得多。

**今天：** 欧洲的盖亚（Gaia）探测器测量了十亿多颗恒星的视差。测量更遥远天体的方法，都建立在这类距离之上。例如，先用近处恒星标定某类恒星的真实发光强度；在远处发现同类恒星时，它看起来的亮度就能说明它有多远。

从恒星回到月球：下一课的问题是“为什么不是每个月都有交食？”。`,
    en: `**Your eyes:** from the small difference between the pictures of your two eyes, your brain judges how far away near objects are.

**History:** in 1838 Friedrich Wilhelm Bessel succeeded in measuring a stellar parallax for the first time, about 0.3″ for the star 61 Cygni. Before that, the missing parallax seemed to speak against the motion of the Earth. In truth the stars were just much further away than people had thought.

**Today:** the European spacecraft Gaia has measured the parallaxes of more than a billion stars. Methods for even more distant objects build on such distances. For example, nearby stars are used to calibrate how bright a certain type of star really is. If the same type is found far away, its apparent brightness tells how distant it is.

From the stars back to the Moon: the next lesson asks "Why not an eclipse every month?".`
  },
  quiz: [
    {
      q: { de: 'Ein Stern hat die Parallaxe p = 0,05″. Wie weit ist er entfernt?', zh: '某恒星的视差 p = 0.05″。它有多远？', en: 'A star has the parallax p = 0.05″. How far away is it?' },
      options: [
        { de: '20 pc, etwa 65 Lichtjahre', zh: '20 pc，约 65 光年', en: '20 pc, about 65 light years' },
        { de: '5 pc, etwa 16 Lichtjahre', zh: '5 pc，约 16 光年', en: '5 pc, about 16 light years' },
        { de: '0,05 pc, etwa 0,16 Lichtjahre', zh: '0.05 pc，约 0.16 光年', en: '0.05 pc, about 0.16 light years' }
      ],
      answer: 0,
      explain: { de: 'd = 1 / 0,05 pc = 20 pc, und 20 · 3,26 = 65,2 Lichtjahre.', zh: 'd = 1 / 0.05 pc = 20 pc，20 · 3.26 = 65.2 光年。', en: 'd = 1 / 0.05 pc = 20 pc, and 20 · 3.26 = 65.2 light years.' }
    },
    {
      q: { de: 'Im Modell des Labors hat ein Stern p = 0,4″. Wie groß ist der Betrag der Verschiebung im 1. Monat?', zh: '在实验室模型中，某恒星 p = 0.4″。第 1 个月位移的大小是多少？', en: 'In the lab\'s model a star has p = 0.4″. How large is the magnitude of the shift in month 1?' },
      options: [
        { de: '0,2″', zh: '0.2″', en: '0.2″' },
        { de: '0,4″', zh: '0.4″', en: '0.4″' },
        { de: '0,8″', zh: '0.8″', en: '0.8″' },
        { de: '0″', zh: '0″', en: '0″' }
      ],
      answer: 0,
      explain: { de: 'Der Betrag ist p · sin(30°) = 0,4″ · 0,5 = 0,2″.', zh: '大小为 p · sin(30°) = 0.4″ · 0.5 = 0.2″。', en: 'The magnitude is p · sin(30°) = 0.4″ · 0.5 = 0.2″.' }
    },
    {
      q: { de: 'Ein gedachter Beobachter läuft auf einer Kreisbahn mit 4 AE Radius um die Sonne. Er misst bei demselben Stern die größte Abweichung von der Mittellage. Wie groß ist sie im Vergleich zu p von der Erde aus?', zh: '假想一位观测者沿半径 4 AU 的圆轨道绕太阳运行。他对同一颗恒星测量偏离中间位置的最大角度。与从地球测得的 p 相比是多大？', en: 'An imagined observer moves round the Sun on a circular orbit of radius 4 AU. For the same star they measure the largest angle away from the middle position. How large is it compared with p measured from the Earth?' },
      options: [
        { de: 'etwa 4-mal so groß', zh: '约为 4 倍', en: 'about 4 times as large' },
        { de: 'etwa ein Viertel', zh: '约为四分之一', en: 'about a quarter' },
        { de: 'gleich groß', zh: '一样大', en: 'the same size' }
      ],
      answer: 0,
      explain: { de: 'Die Grundlinie ist 4-mal so lang, die Entfernung des Sterns bleibt. Bei so kleinen Winkeln wächst der Winkel im selben Verhältnis wie die Grundlinie.', zh: '基线长了 4 倍，恒星距离不变。角度这么小时，角度与基线成正比增大。', en: 'The baseline is 4 times as long and the star\'s distance stays the same. For such small angles the angle grows in the same ratio as the baseline.' }
    }
  ],
  ledger: [
    { v: 0.768, calc: () => 1 / DIST.prox, note: 'sim readout p Proxima' },
    { v: 4.2, calc: () => DIST.prox * 3.26, note: 'sim readout light years' },
    { v: 0.768, calc: () => Math.abs(shift('prox', 3)), note: 'shift month 3 / 9' },
    { v: 0.379, calc: () => 1 / DIST.sir, note: 'sim readout p Sirius' },
    { v: 0.130, calc: () => 1 / DIST.vega, note: 'sim readout p Vega' },
    { v: 1.54, calc: () => shift('prox', 9) - shift('prox', 3), note: 'total swing 2p' },
    { v: 4.8, calc: () => 0.02325 / AS / 1000, note: '1 euro coin (23.25 mm) under 1 arcsec, km' },
    { v: 7.7, calc: () => DIST.vega, note: 'Vega distance pc' },
    { v: 25, calc: () => Math.round(DIST.vega * 3.26), note: 'Vega light years' },
    { v: 206265, calc: () => Math.round(1 / AS), note: '1 pc in AU' },
    { v: 270000, calc: () => DIST.prox / AS, approx: true, note: 'Proxima in AU' },
    { v: 20, calc: () => 1 / 0.05, note: 'quiz 1 pc' },
    { v: 65.2, calc: () => 20 * 3.26, note: 'quiz 1 ly' },
    { v: 0.2, calc: () => 0.4 * Math.sin(Math.PI / 6), note: 'quiz 2' }
  ]
});
