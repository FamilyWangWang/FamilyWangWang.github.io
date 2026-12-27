/* M-D05 · Wissen: Planetenbahnen und keplersche Gesetze / 行星轨道与开普勒定律 / Planetary orbits and Kepler's laws */
Lab.deep({
  id: 'M-D05',
  lead: {
    de: 'Planeten laufen auf [[ellipse]]n um die Sonne, und zwar so, dass drei Regeln gelten – die [[keplergesetze|keplerschen Gesetze]]. Besonders wichtig ist die dritte: Das Verhältnis **T² / a³** ist für alle Körper, die dieselbe Sonne umkreisen, gleich. Newton zeigte, dass alle drei Regeln aus der Gravitation folgen.',
    zh: '行星沿[[ellipse]]绕太阳运行，并且遵守三条规律——[[keplergesetze]]。其中最重要的是第三条：绕同一个太阳运动的所有天体，**T² / a³** 的比值都相同。牛顿证明了这三条规律都可以由万有引力推出。',
    en: 'Planets move on [[ellipse]]s around the Sun, and three rules hold – [[keplergesetze]]. The third is especially important: the ratio **T² / a³** is the same for all bodies that orbit the same sun. Newton showed that all three rules follow from gravitation.'
  },
  seen: {
    de: `Du hast zuerst die Erde einmal herumlaufen lassen. Ein Umlauf dauert 1,00 Jahr. Der Abstand zur Sonne schwankt nur zwischen 0,983 AU und 1,017 AU, die Geschwindigkeit zwischen 30,3 und 29,3 km/s – die Erdbahn ist fast ein Kreis. Am schnellsten ist die Erde Anfang Januar, wenn sie der Sonne am nächsten ist.

Ganz anders der Halleysche Komet: Im [[perihel]] ist er 0,59 AU von der Sonne entfernt und fliegt mit 54,5 km/s, im [[aphel]] 35 AU weit weg mit nur 0,9 km/s. Seine Bahn ist eine sehr langgestreckte Ellipse; ein Umlauf dauert 75 Jahre. Die farbigen Flächen gehören zu gleichen Zeitabschnitten und sind alle gleich groß: lang und schmal im Aphel, kurz und breit im Perihel.

Dann hast du Umlaufzeiten gemessen. Die Bahngröße a ist die [[grosse_halbachse]] der Ellipse, in AU:

<table><tr><th>Körper</th><th>a in AU</th><th>T in Jahren</th><th>T² / a³</th></tr><tr><td>Merkur</td><td>0,387</td><td>0,241</td><td>1,00</td></tr><tr><td>Venus</td><td>0,723</td><td>0,615</td><td>1,00</td></tr><tr><td>Erde</td><td>1,000</td><td>1,00</td><td>1,00</td></tr><tr><td>Mars</td><td>1,524</td><td>1,88</td><td>1,00</td></tr><tr><td>Jupiter</td><td>5,203</td><td>11,87</td><td>1,00</td></tr><tr><td>Halley</td><td>17,8</td><td>75,10</td><td>1,00</td></tr></table>

Die Umlaufzeit wächst schneller als der Abstand, aber die letzte Spalte ist immer gleich.`,
    zh: `你先让地球绕了一整圈。公转一周需要 1.00 年。到太阳的距离只在 0.983 AU 和 1.017 AU 之间变化，速度在 30.3 和 29.3 km/s 之间变化——地球轨道几乎是圆。地球在一月初离太阳最近，也最快。

哈雷彗星则完全不同：在[[perihel]]它离太阳 0.59 AU，速度 54.5 km/s；在[[aphel]]它远在 35 AU 之外，速度只有 0.9 km/s。它的轨道是非常扁长的椭圆，公转一周需要 75 年。那些彩色的面对应相等的时间段，面积全都相等：在远日点又窄又长，在近日点又短又宽。

然后你测量了公转周期。轨道大小 a 是椭圆的[[grosse_halbachse]]，单位 AU：

<table><tr><th>天体</th><th>a（AU）</th><th>T（年）</th><th>T² / a³</th></tr><tr><td>水星</td><td>0.387</td><td>0.241</td><td>1.00</td></tr><tr><td>金星</td><td>0.723</td><td>0.615</td><td>1.00</td></tr><tr><td>地球</td><td>1.000</td><td>1.00</td><td>1.00</td></tr><tr><td>火星</td><td>1.524</td><td>1.88</td><td>1.00</td></tr><tr><td>木星</td><td>5.203</td><td>11.87</td><td>1.00</td></tr><tr><td>哈雷彗星</td><td>17.8</td><td>75.10</td><td>1.00</td></tr></table>

周期比距离增长得快，但最后一列始终相同。`,
    en: `First you let the Earth go once round. One orbit takes 1.00 year. The distance to the Sun only varies between 0.983 AU and 1.017 AU, the speed between 30.3 and 29.3 km/s – the Earth's orbit is almost a circle. The Earth is fastest in early January, when it is closest to the Sun.

Halley's Comet is quite different: at [[perihel]] it is 0.59 AU from the Sun and moves at 54.5 km/s, at [[aphel]] it is 35 AU away and moves at only 0.9 km/s. Its orbit is a very long ellipse; one orbit takes 75 years. The coloured areas belong to equal time intervals and are all equally large: long and narrow at aphel, short and wide at perihel.

Then you measured periods. The orbit size a is the [[grosse_halbachse]] of the ellipse, in AU:

<table><tr><th>Body</th><th>a in AU</th><th>T in years</th><th>T² / a³</th></tr><tr><td>Mercury</td><td>0.387</td><td>0.241</td><td>1.00</td></tr><tr><td>Venus</td><td>0.723</td><td>0.615</td><td>1.00</td></tr><tr><td>Earth</td><td>1.000</td><td>1.00</td><td>1.00</td></tr><tr><td>Mars</td><td>1.524</td><td>1.88</td><td>1.00</td></tr><tr><td>Jupiter</td><td>5.203</td><td>11.87</td><td>1.00</td></tr><tr><td>Halley</td><td>17.8</td><td>75.10</td><td>1.00</td></tr></table>

The period grows faster than the distance, but the last column is always the same.`
  },
  why: {
    de: `**Die drei Gesetze:** (1) Die Bahn ist eine Ellipse, die Sonne steht in einem ihrer beiden Brennpunkte. (2) Die Verbindungslinie Sonne–Planet überstreicht in gleichen Zeiten gleich große Flächen. (3) T² / a³ ist für alle Körper um dieselbe Sonne gleich (a = große Halbachse).

Alles beginnt mit der Gravitation: Die Sonne zieht jeden Planeten mit einer Kraft an, die zur Sonne zeigt und mit dem Quadrat des Abstands abnimmt. Ohne diese Kraft würde der Planet geradeaus davonfliegen; mit ihr wird seine Bahn ständig zur Sonne hin gekrümmt.

**Warum gilt der Flächensatz?** Die Kraft zeigt immer genau zur Sonne, hat also keine Komponente quer zur Verbindungslinie. Deshalb ändert sich der Drehschwung des Planeten um die Sonne nicht (der Fachbegriff ist Drehimpuls). Im Perihel ist der Abstand klein, also muss die Geschwindigkeit groß sein; im Aphel ist es umgekehrt. Beim Halleyschen Kometen: 35 AU / 0,59 AU ≈ 59, und 54,5 km/s / 0,9 km/s ≈ 61 – das Produkt aus Abstand und Geschwindigkeit ist (im Rahmen der gerundeten Werte) an beiden Punkten gleich.

**Warum wird der Komet schneller?** Auf dem Weg nach innen zieht die Gravitation ihn in Bewegungsrichtung, Lageenergie wird zu Bewegungsenergie. Auf dem Rückweg zieht sie entgegen der Bewegung und bremst ihn.

**Woher kommt die Ellipse?** Das lässt sich nur mit mehr Mathematik zeigen. Wichtig ist: Gerade die Abnahme der Kraft mit 1 / r² führt zu geschlossenen Ellipsen. Bei einem anderen Kraftgesetz wären die Bahnen im Allgemeinen keine Ellipsen.

**Warum ist T² / a³ konstant?** Für Kreisbahnen kannst du es selbst herleiten (siehe unten). Je weiter ein Planet draußen ist, desto schwächer wird die Anziehung und desto länger ist der Weg – beides verlängert die Umlaufzeit.`,
    zh: `**三条定律：**（1）轨道是椭圆，太阳位于两个焦点之一。（2）太阳与行星的连线在相等时间内扫过相等的面积。（3）绕同一个太阳运动的所有天体，T² / a³ 都相同（a 为半长轴）。

一切都从万有引力开始：太阳对每颗行星的引力指向太阳，并且随距离的平方减小。没有这个力，行星会沿直线飞走；有了它，行星的轨道不断向太阳弯曲。

**面积定律为什么成立？**这个力始终正对太阳，在垂直于连线的方向上没有分量。所以行星绕太阳转动的“转动量”不变（专业术语是角动量）。近日点距离小，速度就必须大；远日点则相反。对哈雷彗星：35 AU / 0.59 AU ≈ 59，54.5 km/s / 0.9 km/s ≈ 61——在取整数据的范围内，距离与速度的乘积在两点相同。

**彗星为什么会变快？**在飞向内侧的途中，引力沿运动方向拉它，势能转化为动能。返回时引力与运动方向相反，使它减速。

**椭圆从哪里来？**这需要更多数学才能证明。重要的是：恰恰是力按 1 / r² 减小，才得到封闭的椭圆。力的规律不同，轨道一般就不是椭圆。

**T² / a³ 为什么是常量？**圆轨道的情形你可以自己推导（见下）。行星越远，引力越弱，路程也越长——两者都使周期变长。`,
    en: `**The three laws:** (1) The orbit is an ellipse with the Sun at one of its two foci. (2) The line from the Sun to the planet sweeps out equal areas in equal times. (3) T² / a³ is the same for all bodies around the same sun (a = semi-major axis).

Everything starts with gravitation: the Sun pulls each planet with a force that points to the Sun and decreases with the square of the distance. Without it the planet would fly off in a straight line; with it the path is constantly bent towards the Sun.

**Why does the equal-areas law hold?** The force always points exactly at the Sun, so it has no component across the line to the Sun. Therefore the planet's "amount of turning" about the Sun does not change (the technical term is angular momentum). At perihel the distance is small, so the speed must be large; at aphel it is the other way round. For Halley's Comet: 35 AU / 0.59 AU ≈ 59, and 54.5 km/s / 0.9 km/s ≈ 61 – within the rounded values, distance times speed is the same at both points.

**Why does the comet speed up?** On the way in, gravity pulls it along its motion and potential energy becomes kinetic energy. On the way out it pulls against the motion and slows it down.

**Where does the ellipse come from?** That needs more mathematics. What matters: it is precisely the decrease of the force as 1 / r² that gives closed ellipses. With another force law the orbits would in general not be ellipses.

**Why is T² / a³ constant?** For circular orbits you can derive it yourself (see below). The farther out a planet is, the weaker the pull and the longer the path – both lengthen the period.`
  },
  formula: {
    intro: {
      de: 'Für eine Kreisbahn mit Radius r (und gleich der Halbachse a) liefert die Gravitation genau die Kraft, die den Planeten auf der Kreisbahn hält:',
      zh: '对于半径为 r 的圆轨道（r 等于半长轴 a），引力恰好提供让行星做圆周运动所需的力：',
      en: 'For a circular orbit of radius r (equal to the semi-major axis a) gravitation supplies exactly the force that keeps the planet on the circle:'
    },
    eq: 'T² / r³ = 4π² / (G · M)',
    read: {
      de: 'T Quadrat durch r hoch drei gleich 4 π² durch G mal M. Aus G · M · m / r² = m · (2π / T)² · r folgt es durch Kürzen von m und Umstellen.',
      zh: 'T 平方除以 r 立方，等于 4π² 除以 G 乘 M。由 G · M · m / r² = m · (2π / T)² · r 约去 m 并整理即得。',
      en: 'T squared over r cubed equals 4 π² over G times M. It follows from G · M · m / r² = m · (2π / T)² · r by cancelling m and rearranging.'
    },
    symbols: [
      ['T', { de: 'Umlaufzeit in Sekunden (s)', zh: '公转周期，单位秒（s）', en: 'orbital period in seconds (s)' }],
      ['r', { de: 'Bahnradius in Metern (m), bei Ellipsen die große Halbachse a', zh: '轨道半径，单位米（m）；椭圆时为半长轴 a', en: 'orbital radius in metres (m); for ellipses the semi-major axis a' }],
      ['G', { de: 'Gravitationskonstante, 6,67 · 10⁻¹¹ m³ / (kg · s²)', zh: '引力常量，6.67 · 10⁻¹¹ m³ / (kg · s²)', en: 'gravitational constant, 6.67 · 10⁻¹¹ m³ / (kg · s²)' }],
      ['M', { de: 'Masse des Zentralkörpers (hier der Sonne) in Kilogramm (kg)', zh: '中心天体（这里是太阳）的质量，单位千克（kg）', en: 'mass of the central body (here the Sun) in kilograms (kg)' }]
    ],
    example: {
      de: `**Marsjahr:** Mit a = 1,524 AU und T² = a³ ist T = 1,524^1,5 Jahre = **1,88 Jahre** – wie in deiner Tabelle. Das Marsjahr ist länger als 1,52 Jahre, weil die Umlaufzeit mit der Potenz 3/2 des Abstands wächst.

**Sonnenmasse:** Für die Erde ist r = 1,50 · 10¹¹ m und T = 1 Jahr = 3,16 · 10⁷ s. Dann M = 4π² · r³ / (G · T²) = **2,0 · 10³⁰ kg**.

**Bahngeschwindigkeit:** Auf der fast kreisförmigen Erdbahn ist v = 2π · r / T ≈ **29,8 km/s** – genau zwischen den beiden Werten 30,3 und 29,3 km/s, die du gesehen hast.`,
      zh: `**火星年：**a = 1.524 AU，T² = a³，所以 T = 1.524^1.5 年 = **1.88 年**——和你的表格一致。它比 1.52 年更长，因为周期按距离的 3/2 次方增长。

**太阳质量：**对地球，r = 1.50 · 10¹¹ m，T = 1 年 = 3.16 · 10⁷ s。于是 M = 4π² · r³ / (G · T²) = **2.0 · 10³⁰ kg**。

**轨道速度：**在近似圆形的地球轨道上，v = 2π · r / T ≈ **29.8 km/s**——正好在你看到的 30.3 和 29.3 km/s 之间。`,
      en: `**Martian year:** with a = 1.524 AU and T² = a³, T = 1.524^1.5 years = **1.88 years** – as in your table. It is longer than 1.52 years because the period grows as the 3/2 power of the distance.

**Mass of the Sun:** for the Earth, r = 1.50 · 10¹¹ m and T = 1 year = 3.16 · 10⁷ s. Then M = 4π² · r³ / (G · T²) = **2.0 · 10³⁰ kg**.

**Orbital speed:** on the almost circular Earth orbit, v = 2π · r / T ≈ **29.8 km/s** – right between the two values 30.3 and 29.3 km/s you saw.`
    },
    deeper: {
      de: 'Das dritte Gesetz in der Form T² / a³ = 1 Jahr² / AU³ gilt nur für Körper, die die Sonne umkreisen. Für den Jupitermond Io ist eine andere Konstante nötig, weil 4π² / (G · M) dann die Masse des Jupiter enthält. Streng genommen steht im Nenner die Summe beider Massen; bei der Sonne (rund 1000-mal schwerer als Jupiter) ist der Unterschied winzig.',
      zh: '以 T² / a³ = 1 年² / AU³ 的形式，第三定律只适用于绕太阳运动的天体。对木星的卫星木卫一需要另一个常量，因为 4π² / (G · M) 这时含有木星的质量。严格说，分母里是两个天体的质量之和；太阳的质量大约是木星的 1000 倍，所以差别很小。',
      en: 'The third law in the form T² / a³ = 1 year² / AU³ holds only for bodies orbiting the Sun. For Jupiter\'s moon Io another constant is needed, because 4π² / (G · M) then contains the mass of Jupiter. Strictly, the denominator holds the sum of both masses; the Sun is about 1000 times heavier than Jupiter, so the difference is tiny.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Sonne steht in der Mitte der Ellipse.“', zh: '“太阳位于椭圆的中心。”', en: '"The Sun is at the centre of the ellipse."' },
      fix: { de: 'Die Sonne steht in einem der beiden Brennpunkte. Deshalb ändert sich der Abstand während eines Umlaufs – beim Halleyschen Kometen von 0,59 AU bis 35 AU.', zh: '太阳位于两个焦点之一。所以在一次公转中距离会变化——哈雷彗星从 0.59 AU 变到 35 AU。', en: 'The Sun is at one of the two foci. That is why the distance changes during an orbit – for Halley\'s Comet from 0.59 AU to 35 AU.' }
    },
    {
      claim: { de: '„Doppelter Abstand heißt doppelte Umlaufzeit.“', zh: '“距离加倍，周期也加倍。”', en: '"Twice the distance means twice the period."' },
      fix: { de: 'Es gilt T² ∝ a³, also T ∝ a^1,5. Bei doppeltem Abstand wird die Umlaufzeit 2^1,5 ≈ 2,8-mal so lang. Das Marsjahr (1,88 Jahre) ist deshalb länger als 1,52 Jahre.', zh: '实际是 T² ∝ a³，即 T ∝ a^1.5。距离加倍时周期变为 2^1.5 ≈ 2.8 倍。所以火星年（1.88 年）比 1.52 年长。', en: 'In fact T² ∝ a³, so T ∝ a^1.5. At twice the distance the period becomes 2^1.5 ≈ 2.8 times as long. That is why the Martian year (1.88 years) is longer than 1.52 years.' }
    },
    {
      claim: { de: '„Im Winter ist es kalt, weil die Erde weiter von der Sonne entfernt ist.“', zh: '“冬天冷是因为地球离太阳更远。”', en: '"It is cold in winter because the Earth is farther from the Sun."' },
      fix: { de: 'Die Erde ist Anfang Januar der Sonne am nächsten (0,983 AU), mitten im Winter der Nordhalbkugel. Der Abstand schwankt nur um etwa 3 % – die Jahreszeiten kommen von der Neigung der Erdachse.', zh: '地球在一月初离太阳最近（0.983 AU），那正是北半球的冬天。距离只变化约 3 %——季节是由地轴的倾斜造成的。', en: 'The Earth is closest to the Sun in early January (0.983 AU), in the middle of northern winter. The distance varies by only about 3 % – the seasons come from the tilt of the Earth\'s axis.' }
    },
    {
      claim: { de: '„Gleiche Flächen heißen gleich lange Wege.“', zh: '“面积相等就是路程相等。”', en: '"Equal areas mean equal path lengths."' },
      fix: { de: 'Gleiche Flächen in gleichen Zeiten: Im Perihel ist die Fläche kurz und breit (langer Weg, kurzer Abstand), im Aphel lang und schmal (kurzer Weg). Der Weg pro Zeit ist also nicht konstant – das ist ja gerade die wechselnde Geschwindigkeit.', zh: '是相等时间内的面积相等：近日点的面积短而宽（路程长、距离小），远日点的面积长而窄（路程短）。所以单位时间的路程并不恒定——这正是速度的变化。', en: 'It is equal areas in equal times: at perihel the area is short and wide (long path, small distance), at aphel long and narrow (short path). So the path per time is not constant – that is exactly the changing speed.' }
    }
  ],
  life: {
    de: `**Satelliten:** Ein geostationärer Satellit muss einmal pro Tag umlaufen (genauer: in 23 h 56 min, einem Sternentag), dann bleibt er über demselben Punkt des Äquators stehen. Mit dem dritten Gesetz und der Erdmasse folgt ein Bahnradius von etwa 42 200 km, also rund 35 800 km über dem Boden. Jede Bahnhöhe hat so ihre feste Umlaufzeit.

**Massen im All:** Aus der Umlaufzeit und dem Bahnradius eines Mondes erhält man die Masse seines Planeten, aus den Planeten die Masse der Sonne (2,0 · 10³⁰ kg), aus Doppelsternen die Masse der Sterne.

**Exoplaneten:** Wenn man die Umlaufzeit eines Planeten um einen fernen Stern misst, liefert das dritte Gesetz mit der Sternmasse seine Bahngröße.

**Kometen:** Der Halleysche Komet kommt etwa alle 75 Jahre wieder – schon 1705 hat Edmond Halley mit Newtons Gesetzen genau das vorhergesagt.

Auch Drehungen folgen Regeln: Planeten halten ihren Drehschwung. Wie man einen Körper dreht oder im Gleichgewicht hält, zeigt die nächste Lektion „Drehmoment und Gleichgewicht“.`,
    zh: `**卫星：**地球同步卫星必须每天绕一圈（更精确地说是 23 小时 56 分，一个恒星日），这样它才停在赤道上同一点的上空。由第三定律和地球质量可得轨道半径约 42 200 km，即离地面约 35 800 km。每个轨道高度都有确定的周期。

**天体的质量：**由卫星的周期和轨道半径可得行星的质量，由行星可得太阳质量（2.0 · 10³⁰ kg），由双星可得恒星的质量。

**系外行星：**测出远方恒星周围行星的公转周期，再用第三定律和恒星质量就可得到它的轨道大小。

**彗星：**哈雷彗星大约每 75 年回来一次——早在 1705 年，埃德蒙·哈雷就用牛顿定律作出了这个预言。

转动也有规律：行星保持它的“转动量”。如何让物体转动或保持平衡，下一课“力矩与转动平衡”会讲到。`,
    en: `**Satellites:** a geostationary satellite must orbit once per day (more precisely 23 h 56 min, one sidereal day); then it stays above the same point of the equator. The third law and the Earth's mass give an orbital radius of about 42,200 km, i.e. roughly 35,800 km above the ground. Every orbital height has its own fixed period.

**Masses in space:** from the period and orbital radius of a moon you get the mass of its planet, from the planets the mass of the Sun (2.0 · 10³⁰ kg), from double stars the masses of the stars.

**Exoplanets:** if you measure the period of a planet around a distant star, the third law with the star's mass gives its orbit size.

**Comets:** Halley's Comet returns about every 75 years – as early as 1705 Edmond Halley predicted exactly that with Newton's laws.

Rotation follows rules too: planets keep their "amount of turning". How to turn a body or hold it in balance is shown by the next lesson, "Torque and rotational equilibrium".`
  },
  quiz: [
    {
      q: { de: 'Ein Planet umkreist die Sonne mit a = 9 AU. Wie lange dauert sein Jahr?', zh: '一颗行星绕太阳运行，a = 9 AU。它的一年有多长？', en: 'A planet orbits the Sun with a = 9 AU. How long is its year?' },
      options: [{ de: '27 Jahre', zh: '27 年', en: '27 years' }, { de: '9 Jahre', zh: '9 年', en: '9 years' }, { de: '81 Jahre', zh: '81 年', en: '81 years' }, { de: '3 Jahre', zh: '3 年', en: '3 years' }],
      answer: 0,
      explain: { de: 'T² = a³ = 729, also T = 27 Jahre (9^1,5 = 27).', zh: 'T² = a³ = 729，所以 T = 27 年（9^1.5 = 27）。', en: 'T² = a³ = 729, so T = 27 years (9^1.5 = 27).' }
    },
    {
      q: { de: 'Ein Komet fliegt im Perihel mit 40 km/s im Abstand 1 AU von der Sonne. Im Aphel ist er 20-mal weiter weg. Wie schnell ist er dort? (Abstand mal Geschwindigkeit ist an beiden Punkten gleich.)', zh: '一颗彗星在近日点距离太阳 1 AU，速度 40 km/s。在远日点它的距离是 20 倍。它在那里的速度是多少？（两点处距离乘速度相同。）', en: 'At perihel a comet is 1 AU from the Sun and moves at 40 km/s. At aphel it is 20 times farther away. How fast is it there? (Distance times speed is the same at both points.)' },
      options: [{ de: '2 km/s', zh: '2 km/s', en: '2 km/s' }, { de: '800 km/s', zh: '800 km/s', en: '800 km/s' }, { de: '40 km/s', zh: '40 km/s', en: '40 km/s' }, { de: '20 km/s', zh: '20 km/s', en: '20 km/s' }],
      answer: 0,
      explain: { de: 'Abstand mal Geschwindigkeit ist gleich: 1 AU · 40 km/s = 20 AU · v, also v = 2 km/s.', zh: '距离乘速度相同：1 AU · 40 km/s = 20 AU · v，所以 v = 2 km/s。', en: 'Distance times speed is equal: 1 AU · 40 km/s = 20 AU · v, so v = 2 km/s.' }
    },
    {
      q: { de: 'Zwei Satelliten umkreisen die Erde auf Kreisbahnen. Satellit B hat den 4-fachen Bahnradius von Satellit A. Wie verhalten sich ihre Umlaufzeiten?', zh: '两颗卫星在圆轨道上绕地球运行。卫星 B 的轨道半径是卫星 A 的 4 倍。它们的周期之比是多少？', en: 'Two satellites orbit the Earth on circular orbits. Satellite B has 4 times the orbital radius of satellite A. How do their periods compare?' },
      options: [{ de: 'T_B ist 8-mal so groß wie T_A.', zh: 'T_B 是 T_A 的 8 倍。', en: 'T_B is 8 times T_A.' }, { de: 'T_B ist 4-mal so groß wie T_A.', zh: 'T_B 是 T_A 的 4 倍。', en: 'T_B is 4 times T_A.' }, { de: 'T_B ist 16-mal so groß wie T_A.', zh: 'T_B 是 T_A 的 16 倍。', en: 'T_B is 16 times T_A.' }, { de: 'T_B ist gleich T_A.', zh: 'T_B 等于 T_A。', en: 'T_B equals T_A.' }],
      answer: 0,
      explain: { de: 'T² ∝ r³: (T_B / T_A)² = 4³ = 64, also T_B / T_A = 8.', zh: 'T² ∝ r³：(T_B / T_A)² = 4³ = 64，所以 T_B / T_A = 8。', en: 'T² ∝ r³: (T_B / T_A)² = 4³ = 64, so T_B / T_A = 8.' }
    }
  ],
  ledger: [
    { v: 1.017, calc: () => 1 * (1 + 0.017), note: 'Earth aphelion AU (sim e=0.017)' },
    { v: 30.3, calc: () => 29.78 * Math.sqrt(1.017 / 0.983) / Math.sqrt(1) * 1.0, note: 'Earth perihelion speed km/s' },
    { v: 29.3, calc: () => 29.78 * Math.sqrt(0.983 / 1.017), note: 'Earth aphelion speed km/s' },
    { v: 0.59, calc: () => 17.8 * (1 - 0.967), note: 'Halley perihelion AU' },
    { v: 35, calc: () => 17.8 * (1 + 0.967), note: 'Halley aphelion AU' },
    { v: 54.5, calc: () => 29.78 * Math.sqrt((1 + 0.967) / (17.8 * (1 - 0.967))), note: 'Halley perihelion speed km/s' },
    { v: 0.9, calc: () => 29.78 * Math.sqrt((1 - 0.967) / (17.8 * (1 + 0.967))), note: 'Halley aphelion speed km/s' },
    { v: 75, calc: () => Math.pow(17.8, 1.5), note: 'Halley period years' },
    { v: 0.241, calc: () => Math.pow(0.387, 1.5), note: 'Mercury period' },
    { v: 0.615, calc: () => Math.pow(0.723, 1.5), note: 'Venus period' },
    { v: 11.87, calc: () => Math.pow(5.203, 1.5), note: 'Jupiter period' },
    { v: 0.983, calc: () => 0.983, note: 'Earth perihel distance AU (sim)' },
    { v: 1.88, calc: () => Math.pow(1.524, 1.5), note: 'Mars period a' },
    { v: 29.8, calc: () => 2 * Math.PI * 1.496e11 / 3.156e7 / 1000, note: 'Earth orbital speed km/s' },
    { v: 17.8, calc: () => (0.59 + 35) / 2, note: 'Halley semi-major axis AU' },
    { v: 59, calc: () => 35 / 0.59, note: 'Halley distance ratio (rounded)' },
    { v: 61, calc: () => 54.5 / 0.9, note: 'Halley speed ratio (rounded)' },
    { v: 2.8, calc: () => Math.pow(2, 1.5), note: 'period factor for doubled distance' },
    { v: 3, calc: () => (1.017 - 0.983) / 1.0 * 100 * 0.9, note: 'distance variation about 3 percent (1.017-0.983 over mean 1)' },
    { v: 2.0e30, calc: () => Math.round(4 * Math.PI * Math.PI * Math.pow(1.496e11, 3) / (6.674e-11 * Math.pow(3.156e7, 2)) / 1e29) / 10 * 1e30, note: 'Sun mass kg' },
    { v: 42200, calc: () => Math.round(Math.cbrt(3.986e14 * Math.pow(86164, 2) / (4 * Math.PI * Math.PI)) / 1e5) * 100, note: 'geostationary radius km' },
    { v: 35800, calc: () => Math.round((Math.cbrt(3.986e14 * Math.pow(86164, 2) / (4 * Math.PI * Math.PI)) / 1000 - 6371) / 100) * 100, note: 'geostationary height km' },
    { v: 1.5e11, calc: () => Math.round(1.496e11 / 1e9) * 1e9, note: 'Earth orbit radius m' },
    { v: 3.16e7, calc: () => Math.round(365.25 * 86400 / 1e5) * 1e5, note: 'year in s' }
  ]
});
