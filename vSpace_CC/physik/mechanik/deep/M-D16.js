/* M-D16 · Wissen: Satellitenbahnen und geostationäre Satelliten / 卫星轨道与地球静止卫星 / Satellite orbits and geostationary satellites */
Lab.deep({
  id: 'M-D16',
  lead: {
    de: 'Ein [[satellit|Satellit]] auf einer Kreisbahn fällt ständig um die Erde herum: Die Gravitation liefert genau die nötige [[zentripetalkraft|Zentripetalkraft]]. Daraus folgt **v = √(G·M / r)** – je höher die Bahn, desto langsamer der Satellit und desto länger die [[umlaufzeit|Umlaufzeit]]. Bei 35 790 km Höhe über dem Äquator dauert ein Umlauf so lange wie eine Erddrehung (ein Sterntag), und der Satellit steht scheinbar still am Himmel.',
    zh: '圆轨道上的[[satellit]]不停地绕着地球“下落”：万有引力恰好提供所需的[[zentripetalkraft]]。由此得出 **v = √(G·M / r)**——轨道越高，卫星越慢，[[umlaufzeit]]越长。在赤道上方 35 790 km 的高度，绕一圈的时间正好等于地球自转一周，卫星在天空中看起来就静止不动。',
    en: 'A [[satellit|satellite]] on a circular orbit keeps falling around the Earth: gravity supplies exactly the [[zentripetalkraft|centripetal force]] needed. This gives **v = √(G·M / r)** – the higher the orbit, the slower the satellite and the longer its [[umlaufzeit|period]]. At a height of 35,790 km above the equator one orbit takes as long as one turn of the Earth (one sidereal day), and the satellite seems to stand still in the sky.'
  },
  seen: {
    de: `Du hast drei Bahnen untersucht. Die Tabelle zeigt, was das Labor dafür anzeigt (Kreisbahnen um die Erde, Bahnradius r = 6371 km + Höhe):

<table><tr><th>Bahn</th><th>Höhe</th><th>v</th><th>Umlaufzeit</th></tr><tr><td>ISS</td><td>400 km</td><td>7,67 km/s</td><td>92,4 min</td></tr><tr><td>GPS</td><td>20 200 km</td><td>3,87 km/s</td><td>11,97 h</td></tr><tr><td>geostationär</td><td>35 790 km</td><td>3,07 km/s</td><td>23,93 h</td></tr></table>

Je höher die Bahn, desto langsamer fliegt der Satellit – und desto länger braucht er für eine Runde.

**ISS, Neigung 52°:** Nach einem Umlauf (92,4 min) kreuzte die ISS den Äquator nicht wieder über 0° O, sondern etwa 23° weiter westlich. Die Bahn selbst liegt im Raum fest; die Erde hat sich in dieser Zeit unter ihr um 1,54 h · 15,04°/h ≈ 23,2° nach Osten gedreht. Die [[bodenspur|Bodenspur]] rutscht deshalb mit jedem Umlauf nach Westen. In einem Tag schafft die ISS etwa 15,6 Umläufe.

**GPS:** Die Umlaufzeit ist fast genau ein halber Sterntag. Nach einem Umlauf hat sich die Erde um rund 180° gedreht, nach zwei Umläufen einmal ganz – die Bodenspur wiederholt sich täglich.

**Geostationär, Neigung 0°:** Die Bodenspur schrumpfte auf einen Punkt auf dem Äquator. Mit Neigung ab 15° zeichnete der Satellit dagegen im Lauf von 24 h eine schmale Acht.`,
    zh: `你研究了三条轨道。下表是实验室为它们显示的数值（绕地球的圆轨道，轨道半径 r = 6371 km + 高度）：

<table><tr><th>轨道</th><th>高度</th><th>v</th><th>周期</th></tr><tr><td>国际空间站</td><td>400 km</td><td>7.67 km/s</td><td>92.4 分钟</td></tr><tr><td>GPS</td><td>20 200 km</td><td>3.87 km/s</td><td>11.97 小时</td></tr><tr><td>地球静止</td><td>35 790 km</td><td>3.07 km/s</td><td>23.93 小时</td></tr></table>

轨道越高，卫星飞得越慢，绕一圈用的时间也越长。

**国际空间站，倾角 52°：**绕一圈（92.4 分钟）后，国际空间站并没有再次在东经 0° 上空穿过赤道，而是在偏西约 23° 处。轨道本身在空间中是固定的；这段时间里地球在它下方向东转了 1.54 h · 15.04°/h ≈ 23.2°。所以[[bodenspur]]每绕一圈就向西移动。国际空间站一天大约绕 15.6 圈。

**GPS：**周期几乎正好是半个恒星日。绕一圈后地球转了约 180°，绕两圈后正好转一整圈——星下点轨迹每天重复。

**地球静止轨道，倾角 0°：**星下点轨迹缩成赤道上的一个点。而倾角达到 15° 以上时，卫星在 24 小时里画出一个窄窄的八字形。`,
    en: `You examined three orbits. The table shows what the lab displays for them (circular orbits around the Earth, orbit radius r = 6371 km + height):

<table><tr><th>Orbit</th><th>Height</th><th>v</th><th>Period</th></tr><tr><td>ISS</td><td>400 km</td><td>7.67 km/s</td><td>92.4 min</td></tr><tr><td>GPS</td><td>20,200 km</td><td>3.87 km/s</td><td>11.97 h</td></tr><tr><td>geostationary</td><td>35,790 km</td><td>3.07 km/s</td><td>23.93 h</td></tr></table>

The higher the orbit, the slower the satellite flies – and the longer one lap takes.

**ISS, inclination 52°:** After one orbit (92.4 min) the ISS did not cross the equator above 0° E again but about 23° further west. The orbit itself is fixed in space; in this time the Earth turned eastwards under it by 1.54 h · 15.04°/h ≈ 23.2°. So the [[bodenspur|ground track]] slips west with every orbit. In one day the ISS makes about 15.6 orbits.

**GPS:** The period is almost exactly half a sidereal day. After one orbit the Earth has turned about 180°, after two orbits once completely – the ground track repeats every day.

**Geostationary, inclination 0°:** The ground track shrank to one point on the equator. With an inclination of 15° or more, the satellite instead drew a narrow figure eight during 24 h.`
  },
  why: {
    de: `Stell dir Newtons Kanone auf einem hohen Berg vor: Je schneller die Kugel abgefeuert wird, desto weiter fliegt sie, bevor sie aufschlägt. Ist sie schnell genug, fällt sie so weit, wie sich die Erdoberfläche unter ihr wegkrümmt – sie fällt für immer um die Erde herum. Genau das ist ein Satellit. Er wird nicht „von der Schwerkraft verschont“: Die Gravitation hält ihn auf der Kreisbahn.

Für eine Kreisbahn muss die Gravitationskraft gleich der Zentripetalkraft sein: G·m·M / r² = m·v² / r. Die Satellitenmasse m kürzt sich heraus – deshalb ist die Bahn für einen Satelliten von einer Tonne dieselbe wie für einen Satelliten von einem Kilogramm. Übrig bleibt v = √(G·M / r). Weiter außen ist die Gravitation schwächer (sie fällt mit 1/r²), also braucht es weniger Geschwindigkeit, um auf der Bahn zu bleiben. Dazu ist der Weg länger (2π·r). Beides zusammen macht die Umlaufzeit T = 2π·r / v = 2π·√(r³ / (G·M)) – sie wächst mit r^(3/2).

Die Bodenspur entsteht aus zwei Bewegungen: Der Satellit läuft auf seiner Bahnebene, und die Erde dreht sich darunter einmal pro Sterntag (23,93 h, also 15,04°/h) nach Osten. Ist die Umlaufzeit kürzer als ein Sterntag (ISS, GPS), hat der Satellit die Erde schon wieder umrundet, bevor sie sich ganz gedreht hat – die Spur wandert pro Umlauf nach Westen.

**Geostationär** heißt: Umlaufzeit gleich Sterntag, Umlaufsinn wie die Erddrehung (nach Osten) – und die Bahn **in der Äquatorebene**. Nur dann hängt der Satellit immer über demselben Punkt. Warum der Äquator? Die Gravitation zeigt zum Erdmittelpunkt, also muss jede Bahnebene durch den Erdmittelpunkt gehen. Eine Bahn über 52° N, die einmal pro Tag umläuft, ist geneigt und pendelt täglich nach Norden und Süden – das ist die Acht. Eine Bahn in der Äquatorebene ist aber nicht nur möglich, sondern auch die einzige, auf der die Bodenspur ein Punkt wird.`,
    zh: `想象牛顿的大炮架在一座高山上：炮弹射出的速度越大，落地前飞得越远。如果速度足够大，它下落的距离恰好等于地表在它下方向下弯曲的距离——它就永远绕着地球“下落”。这正是卫星。卫星并没有“摆脱引力”：是万有引力把它保持在圆轨道上。

圆轨道要求万有引力等于向心力：G·m·M / r² = m·v² / r。卫星质量 m 约掉了——所以一吨重的卫星和一千克重的卫星轨道相同。剩下 v = √(G·M / r)。越往外，引力越弱（按 1/r² 减小），所以留在轨道上所需的速度越小。同时路程也更长（2π·r）。两者合起来，周期是 T = 2π·r / v = 2π·√(r³ / (G·M))——它按 r^(3/2) 增长。

星下点轨迹由两种运动合成：卫星沿自己的轨道平面运行，而地球在它下方每个恒星日（23.93 小时，即 15.04°/小时）向东转一周。周期短于一个恒星日时（国际空间站、GPS），卫星绕完一圈时地球还没转完一周——所以轨迹每绕一圈就向西移动。

**地球静止**的意思是：周期等于恒星日，运行方向与地球自转相同（向东）——而且轨道**位于赤道平面内**。只有这样，卫星才始终停在同一点上空。为什么必须是赤道？引力指向地心，所以每个轨道平面都必须通过地心。一条每天绕一圈、却经过北纬 52° 上空的轨道是倾斜的，每天南北摆动——这就是八字形。而赤道平面内的轨道不仅可能，而且是星下点轨迹缩成一个点的唯一情形。`,
    en: `Picture Newton's cannon on a high mountain: the faster the ball is fired, the farther it flies before it hits the ground. If it is fast enough, it falls exactly as far as the Earth's surface curves away beneath it – it falls around the Earth forever. That is a satellite. It is not "spared by gravity": gravity holds it on the circular orbit.

For a circular orbit, gravity must equal the centripetal force: G·m·M / r² = m·v² / r. The satellite mass m cancels – so a one-tonne satellite has the same orbit as a one-kilogram satellite. What remains is v = √(G·M / r). Farther out, gravity is weaker (it falls off as 1/r²), so less speed is needed to stay on the orbit. The path is also longer (2π·r). Together this gives the period T = 2π·r / v = 2π·√(r³ / (G·M)) – it grows as r^(3/2).

The ground track results from two motions: the satellite runs along its orbital plane, and the Earth turns eastwards beneath it once per sidereal day (23.93 h, i.e. 15.04°/h). If the period is shorter than a sidereal day (ISS, GPS), the satellite has finished its lap before the Earth has finished turning – so the track moves west with every orbit.

**Geostationary** means: period equal to the sidereal day, same sense as the Earth's rotation (eastwards) – and the orbit **in the equatorial plane**. Only then does the satellite hang above the same point all the time. Why the equator? Gravity points to the centre of the Earth, so every orbital plane must pass through the centre. An orbit that circles once a day but passes above 52° N is inclined and swings north and south every day – that is the figure eight. An orbit in the equatorial plane is not only possible but also the only one whose ground track shrinks to a point.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen beschreiben jede Kreisbahn um die Erde. Beide folgen aus „Gravitationskraft = Zentripetalkraft“. Es gilt nur für Kreisbahnen, und r wird vom Erdmittelpunkt aus gemessen.',
      zh: '两个公式描述绕地球的每一条圆轨道。它们都来自“万有引力 = 向心力”。只适用于圆轨道，r 要从地心量起。',
      en: 'Two equations describe every circular orbit around the Earth. Both follow from "gravitational force = centripetal force". They hold for circular orbits only, and r is measured from the centre of the Earth.'
    },
    eq: 'v = √(G·M / r)     T = 2π · √(r³ / (G·M))',
    read: {
      de: 'v ist die Wurzel aus G·M durch r. T ist 2π mal die Wurzel aus r hoch drei durch G·M.',
      zh: 'v 等于 G·M 除以 r 的平方根。T 等于 2π 乘以 r 的三次方除以 G·M 的平方根。',
      en: 'v is the square root of G·M divided by r. T is 2π times the square root of r cubed divided by G·M.'
    },
    symbols: [
      ['v', { de: 'Bahngeschwindigkeit in km/s', zh: '轨道速度，单位 km/s', en: 'orbital speed in km/s' }],
      ['T', { de: 'Umlaufzeit (hier in s, dann umrechnen)', zh: '周期（这里用 s，再换算）', en: 'period (here in s, then convert)' }],
      ['r', { de: 'Bahnradius vom Erdmittelpunkt: 6371 km + Höhe', zh: '从地心量起的轨道半径：6371 km + 高度', en: 'orbit radius from the Earth\'s centre: 6371 km + height' }],
      ['G·M', { de: 'Gravitationskonstante mal Erdmasse: 398 600 km³/s²', zh: '引力常量乘以地球质量：398 600 km³/s²', en: 'gravitational constant times Earth mass: 398,600 km³/s²' }]
    ],
    example: {
      de: `**ISS:** r = 6371 km + 400 km = 6771 km. Dann ist v = √(398 600 / 6771) km/s = √58,87 km/s = **7,67 km/s**, das sind rund 27 600 km/h. Die Umlaufzeit ist T = 2π · √(6771³ / 398 600) s ≈ 5545 s ≈ **92,4 min**.

**Geostationär:** Hier ist T bekannt (23,934 h = 86 162 s), r gesucht. Umgestellt: r³ = G·M·T² / (4π²). Mit Zahlen: r = ∛(398 600 · 86 162² / (4π²)) km ≈ 42 164 km. Abzüglich Erdradius: Höhe ≈ 42 164 km − 6371 km ≈ 35 793 km, gerundet **35 790 km**. Die Geschwindigkeit ist v = √(398 600 / 42 164) km/s = **3,07 km/s**.`,
      zh: `**国际空间站：**r = 6371 km + 400 km = 6771 km。于是 v = √(398 600 / 6771) km/s = √58.87 km/s = **7.67 km/s**，约 27 600 km/h。周期 T = 2π · √(6771³ / 398 600) s ≈ 5545 s ≈ **92.4 分钟**。

**地球静止轨道：**这里 T 已知（23.934 h = 86 162 s），求 r。变形得 r³ = G·M·T² / (4π²)。代入数值：r = ∛(398 600 · 86 162² / (4π²)) km ≈ 42 164 km。减去地球半径：高度 ≈ 42 164 km − 6371 km ≈ 35 793 km，取整为 **35 790 km**。速度 v = √(398 600 / 42 164) km/s = **3.07 km/s**。`,
      en: `**ISS:** r = 6371 km + 400 km = 6771 km. Then v = √(398,600 / 6771) km/s = √58.87 km/s = **7.67 km/s**, about 27,600 km/h. The period is T = 2π · √(6771³ / 398,600) s ≈ 5545 s ≈ **92.4 min**.

**Geostationary:** Here T is known (23.934 h = 86,162 s) and r is wanted. Rearranged: r³ = G·M·T² / (4π²). With numbers: r = ∛(398,600 · 86,162² / (4π²)) km ≈ 42,164 km. Minus the Earth's radius: height ≈ 42,164 km − 6371 km ≈ 35,793 km, rounded **35,790 km**. The speed is v = √(398,600 / 42,164) km/s = **3.07 km/s**.`
    },
    deeper: {
      de: 'Die Gleichung T² ∝ r³ ist das dritte keplersche Gesetz – hier für Kreisbahnen aus dem Gravitationsgesetz hergeleitet. Aus T = 2π·√(r³/(G·M)) folgt T²/r³ = 4π²/(G·M): Dieser Wert ist für alle Satelliten um dieselbe Erde gleich. Wer den Bahnradius vervierfacht, braucht die 4^(3/2) = 8-fache Umlaufzeit.',
      zh: 'T² ∝ r³ 就是开普勒第三定律——这里由万有引力定律对圆轨道推导出来。由 T = 2π·√(r³/(G·M)) 得 T²/r³ = 4π²/(G·M)：这个值对绕同一地球的所有卫星都相同。轨道半径变为 4 倍，周期就变为 4^(3/2) = 8 倍。',
      en: 'The relation T² ∝ r³ is Kepler\'s third law – derived here for circular orbits from the law of gravitation. From T = 2π·√(r³/(G·M)) follows T²/r³ = 4π²/(G·M): this value is the same for all satellites around the same Earth. Quadruple the orbit radius and the period becomes 4^(3/2) = 8 times as long.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Weltraum gibt es keine Schwerkraft – deshalb schweben die Astronauten.“', zh: '“太空中没有重力，所以宇航员会漂浮。”', en: '"There is no gravity in space – that is why astronauts float."' },
      fix: {
        de: 'In 400 km Höhe beträgt die Gewichtskraft noch etwa 89 % des Werts am Boden. Die Astronauten schweben, weil sie mit der Station im freien Fall um die Erde herum sind: Beide fallen gleich schnell, also drückt nichts auf den Boden.',
        zh: '在 400 km 高度，重力仍有地面值的约 89 %。宇航员之所以漂浮，是因为他们和空间站一起绕地球自由下落：两者下落得一样快，所以没有东西压向地板。',
        en: 'At 400 km height the weight force is still about 89 % of its value on the ground. Astronauts float because they and the station are in free fall around the Earth: both fall equally fast, so nothing presses on the floor.'
      }
    },
    {
      claim: { de: '„Ein höherer Satellit muss schneller fliegen, um oben zu bleiben.“', zh: '“更高的卫星必须飞得更快才能留在上面。”', en: '"A higher satellite has to fly faster to stay up."' },
      fix: {
        de: 'Es ist umgekehrt: v = √(G·M/r) wird mit wachsendem r kleiner. Die ISS fliegt mit 7,67 km/s, ein geostationärer Satellit nur mit 3,07 km/s. Höher kommt man nur, wenn man zuerst Energie zuführt – auf der höheren Bahn ist man dann langsamer.',
        zh: '恰恰相反：v = √(G·M/r) 随 r 增大而减小。国际空间站速度为 7.67 km/s，地球静止卫星只有 3.07 km/s。要到更高的轨道，必须先增加能量——到了更高的轨道上，速度反而更小。',
        en: 'It is the other way round: v = √(G·M/r) gets smaller as r grows. The ISS flies at 7.67 km/s, a geostationary satellite at only 3.07 km/s. To get higher you first have to add energy – and on the higher orbit you are then slower.'
      }
    },
    {
      claim: { de: '„Ein geostationärer Satellit steht still.“', zh: '“地球静止卫星是静止不动的。”', en: '"A geostationary satellite stands still."' },
      fix: {
        de: 'Er steht nur im Vergleich zur Erdoberfläche still. In Wirklichkeit rast er mit 3,07 km/s um den Erdmittelpunkt und braucht für eine Runde 23,93 h – genau so lange wie die Erde für eine Drehung.',
        zh: '它只是相对于地面静止。实际上它以 3.07 km/s 绕地心飞行，绕一圈需要 23.93 小时——与地球自转一周的时间完全相同。',
        en: 'It stands still only relative to the Earth\'s surface. In reality it races around the centre of the Earth at 3.07 km/s and needs 23.93 h for one lap – exactly as long as the Earth needs for one turn.'
      }
    },
    {
      claim: { de: '„Die Bahn der ISS wandert nach Westen, weil die Station dorthin driftet.“', zh: '“国际空间站的轨道向西移动，是因为空间站在向西漂移。”', en: '"The ISS orbit moves west because the station drifts that way."' },
      fix: {
        de: 'Die Bahnebene bleibt im Raum fest. Es ist die Erde, die sich darunter nach Osten dreht – um etwa 23° pro Umlauf. Nur die Bodenspur, also die Projektion der Bahn auf die Erdoberfläche, wandert nach Westen.',
        zh: '轨道平面在空间中保持不动。是地球在它下方向东转——每绕一圈约转 23°。向西移动的只是星下点轨迹，也就是轨道在地表上的投影。',
        en: 'The orbital plane stays fixed in space. It is the Earth that turns eastwards beneath it – by about 23° per orbit. Only the ground track, i.e. the projection of the orbit onto the Earth\'s surface, moves west.'
      }
    }
  ],
  life: {
    de: `**Satellitenfernsehen:** Die Schüssel auf dem Hausdach ist fest montiert, weil das Ziel am Himmel still steht. Viele Fernseh- und Wettersatelliten sind geostationär. Das hat aber einen Preis: Aus 35 790 km Höhe ist die Fläche unter dem Satelliten riesig, doch Signale brauchen deutlich länger, und in Polnähe steht der Satellit knapp über dem Horizont oder ist gar nicht zu sehen.

**GPS:** Die Satelliten kreisen in 20 200 km Höhe und umrunden die Erde in knapp 12 h. Dadurch sind immer mehrere über dem Horizont, und die Spuren wiederholen sich täglich – nach zwei Umläufen steht jeder Satellit wieder am selben Ort über der Erde.

**Erdbeobachtung und Raumstationen:** Niedrige Bahnen wie die der ISS in 400 km Höhe bieten scharfe Bilder und kurze Signalwege. Wegen der Bahnneigung (52°) überfliegt die ISS alle Orte zwischen 52° N und 52° S.

Wie kommt ein Satellit überhaupt auf eine hohe Bahn, oder eine Sonde zu einem anderen Planeten? Das ist das Thema der nächsten Lektion: „Der Hohmann-Transfer: Flug zum Mars“.`,
    zh: `**卫星电视：**屋顶上的天线是固定安装的，因为天空中的目标静止不动。许多电视和气象卫星是地球静止的。但这有代价：从 35 790 km 高度看，卫星下方的覆盖区域非常大，可是信号要多花不少时间，而且在两极附近，卫星只在地平线附近，甚至根本看不到。

**GPS：**卫星在 20 200 km 高度运行，绕地球一圈不到 12 小时。因此总有好几颗在地平线以上，轨迹每天重复——绕两圈后，每颗卫星又回到地球上方的同一位置。

**对地观测与空间站：**像国际空间站（400 km 高度）这样的低轨道可以拍到清晰的图像，信号路程也短。由于轨道倾角为 52°，国际空间站飞越北纬 52° 到南纬 52° 之间的所有地方。

卫星究竟如何到达高轨道，探测器又如何飞往另一颗行星？这就是下一课的主题：“霍曼转移：飞往火星”。`,
    en: `**Satellite television:** The dish on the roof is mounted fixed because its target stands still in the sky. Many television and weather satellites are geostationary. This has a price, though: from 35,790 km height the area beneath the satellite is huge, but signals take noticeably longer, and near the poles the satellite is just above the horizon or not visible at all.

**GPS:** The satellites circle at 20,200 km height and go around the Earth in just under 12 h. So several are always above the horizon, and the tracks repeat every day – after two orbits each satellite is above the same place on Earth again.

**Earth observation and space stations:** Low orbits like that of the ISS at 400 km height give sharp images and short signal paths. Because of the orbit's inclination (52°), the ISS passes over all places between 52° N and 52° S.

How does a satellite get onto a high orbit in the first place, or a probe to another planet? That is the topic of the next lesson: "The Hohmann transfer: flight to Mars".`
  },
  quiz: [
    {
      q: {
        de: 'Ein Satellit fliegt auf einer Kreisbahn um die Erde. Sein Bahnradius wird verdoppelt (neue Kreisbahn). Wie ändert sich seine Bahngeschwindigkeit?',
        zh: '一颗卫星在绕地球的圆轨道上飞行。它的轨道半径变为原来的两倍（新的圆轨道）。它的轨道速度如何变化？',
        en: 'A satellite flies on a circular orbit around the Earth. Its orbit radius is doubled (new circular orbit). How does its orbital speed change?'
      },
      options: [
        { de: 'Sie sinkt auf etwa das 0,71-Fache.', zh: '降为约 0.71 倍。', en: 'It falls to about 0.71 times.' },
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: {
        de: 'v = √(G·M/r): Bei doppeltem r ist v um den Faktor 1/√2 ≈ 0,71 kleiner.',
        zh: 'v = √(G·M/r)：r 变为 2 倍时，v 变为原来的 1/√2 ≈ 0.71 倍。',
        en: 'v = √(G·M/r): with r doubled, v is smaller by the factor 1/√2 ≈ 0.71.'
      }
    },
    {
      q: {
        de: 'Bei Kreisbahnen um dieselbe Erde wird der Bahnradius vervierfacht. Um welchen Faktor wächst die Umlaufzeit?',
        zh: '在绕同一个地球的圆轨道上，轨道半径变为原来的四倍。周期增大为原来的多少倍？',
        en: 'For circular orbits around the same Earth the orbit radius is quadrupled. By what factor does the period grow?'
      },
      options: [
        { de: '8', zh: '8', en: '8' },
        { de: '4', zh: '4', en: '4' },
        { de: '16', zh: '16', en: '16' },
        { de: '2', zh: '2', en: '2' }
      ],
      answer: 0,
      explain: {
        de: 'T ∝ r^(3/2): 4^(3/2) = √64 = 8.',
        zh: 'T ∝ r^(3/2)：4^(3/2) = √64 = 8。',
        en: 'T ∝ r^(3/2): 4^(3/2) = √64 = 8.'
      }
    },
    {
      q: {
        de: 'Die ISS fliegt in 400 km Höhe. Wie groß ist dort die Gewichtskraft eines Astronauten im Vergleich zum Erdboden (Erdradius 6371 km, Kraft ∝ 1/r²)?',
        zh: '国际空间站在 400 km 高度飞行。与地面相比，那里宇航员所受的重力有多大（地球半径 6371 km，力 ∝ 1/r²）？',
        en: 'The ISS flies at 400 km height. How large is an astronaut\'s weight force there compared with the ground (Earth radius 6371 km, force ∝ 1/r²)?'
      },
      options: [
        { de: 'etwa 89 %', zh: '约 89 %', en: 'about 89 %' },
        { de: 'null', zh: '为零', en: 'zero' },
        { de: 'etwa 50 %', zh: '约 50 %', en: 'about 50 %' },
        { de: 'etwa 10 %', zh: '约 10 %', en: 'about 10 %' }
      ],
      answer: 0,
      explain: {
        de: '(6371 km / 6771 km)² ≈ 0,885, also etwa 89 %. Die Schwerelosigkeit kommt vom freien Fall, nicht von fehlender Gravitation.',
        zh: '(6371 km / 6771 km)² ≈ 0.885，约 89 %。失重来自自由下落，而不是没有引力。',
        en: '(6371 km / 6771 km)² ≈ 0.885, i.e. about 89 %. Weightlessness comes from free fall, not from missing gravity.'
      }
    }
  ],
  ledger: [
    { v: 6771, calc: () => 6371 + 400, note: 'ISS orbit radius km' },
    { v: 58.87, calc: () => 398600 / 6771, approx: true, note: 'GM/r for ISS' },
    { v: 7.67, calc: () => Math.sqrt(398600 / 6771), approx: true, note: 'ISS speed km/s' },
    { v: 27600, calc: () => Math.sqrt(398600 / 6771) * 3600, approx: true, note: 'ISS speed km/h' },
    { v: 5545, calc: () => 2 * Math.PI * Math.sqrt(6771 ** 3 / 398600), approx: true, note: 'ISS period s' },
    { v: 92.4, calc: () => 2 * Math.PI * Math.sqrt(6771 ** 3 / 398600) / 60, approx: true, note: 'ISS period min' },
    { v: 15.6, calc: () => 1440 / (2 * Math.PI * Math.sqrt(6771 ** 3 / 398600) / 60), approx: true, note: 'ISS orbits per day' },
    { v: 15.04, calc: () => 360 / 23.934, approx: true, note: 'Earth rotation deg/h' },
    { v: 1.54, calc: () => 2 * Math.PI * Math.sqrt(6771 ** 3 / 398600) / 3600, approx: true, note: 'ISS period h' },
    { v: 35793, calc: () => Math.cbrt(398600 * (23.934 * 3600) ** 2 / (4 * Math.PI ** 2)) - 6371, approx: true, note: 'geo height km unrounded' },
    { v: 23.2, calc: () => 2 * Math.PI * Math.sqrt(6771 ** 3 / 398600) / 3600 * 360 / 23.934, approx: true, note: 'Earth turn in one ISS orbit deg' },
    { v: 23, calc: () => 2 * Math.PI * Math.sqrt(6771 ** 3 / 398600) / 3600 * 360 / 23.934, approx: true, note: 'same, rounded' },
    { v: 3.87, calc: () => Math.sqrt(398600 / (6371 + 20200)), approx: true, note: 'GPS speed km/s' },
    { v: 11.97, calc: () => 2 * Math.PI * Math.sqrt((6371 + 20200) ** 3 / 398600) / 3600, approx: true, note: 'GPS period h' },
    { v: 180, calc: () => 2 * Math.PI * Math.sqrt((6371 + 20200) ** 3 / 398600) / 3600 * 360 / 23.934, approx: true, note: 'Earth turn in one GPS orbit deg' },
    { v: 3.07, calc: () => Math.sqrt(398600 / 42164), approx: true, note: 'geo speed km/s' },
    { v: 86162, calc: () => 23.934 * 3600, approx: true, note: 'sidereal day s' },
    { v: 42164, calc: () => Math.cbrt(398600 * (23.934 * 3600) ** 2 / (4 * Math.PI ** 2)), approx: true, note: 'geo orbit radius km' },
    { v: 35790, calc: () => Math.cbrt(398600 * (23.934 * 3600) ** 2 / (4 * Math.PI ** 2)) - 6371, approx: true, note: 'geo height km' },
    { v: 23.93, calc: () => 23.934, approx: true, note: 'sidereal day h' },
    { v: 0.71, calc: () => 1 / Math.SQRT2, approx: true, note: 'speed factor for doubled radius' },
    { v: 8, calc: () => Math.pow(4, 1.5), note: 'period factor for quadrupled radius' },
    { v: 89, calc: () => 100 * (6371 / 6771) ** 2, approx: true, note: 'gravity at ISS height in % of ground' },
    { v: 0.885, calc: () => (6371 / 6771) ** 2, approx: true, note: 'gravity ratio at ISS height' }
  ]
});
