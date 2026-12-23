/* U-D06 · Wissen: Exoplaneten aufspüren / 寻找系外行星 / Finding exoplanets */
Lab.deep({
  id: 'U-D06',
  lead: {
    de: 'Ein [[exoplanet]] geht neben seinem hellen Stern fast immer unter. Er verrät sich aber am Sternlicht, zum Beispiel auf zwei wichtige Arten: Beim **Transit** wird der Stern etwas dunkler, und bei der **Radialgeschwindigkeitsmethode** verschiebt das Wackeln des Sterns sein [[spektrum]]. Kennt man den Stern gut, liefert die erste Methode den Radius des Planeten und die zweite seine Masse (ohne Kenntnis der Bahnneigung nur eine Mindestmasse).',
    zh: '[[exoplanet]]几乎总是被它明亮的恒星淹没。但恒星的光能暴露它，两种重要的方式是：发生**凌星**时恒星会变暗一点；用**视向速度法**时，恒星的摆动使它的[[spektrum]]发生移动。如果对恒星了解得足够清楚，第一种方法给出行星的半径，第二种给出它的质量（不知道轨道倾角时只能得到质量的下限）。',
    en: 'An [[exoplanet]] is almost always lost in the glare of its star. But the starlight can give it away, for example in two important ways: during a **transit** the star gets a little dimmer, and in the **radial-velocity method** the wobble of the star shifts its [[spektrum|spectrum]]. If the star is well known, the first method gives the radius of the planet and the second its mass (only a minimum mass if the inclination is unknown).'
  },
  seen: {
    de: `Du hast einen „heißen Jupiter“ betrachtet: jupitergroß, 0,05 [[astronomische_einheit|AE]] von einem sonnenähnlichen Stern entfernt. Das obere Diagramm zeigt die Helligkeit des Sterns, das untere seine Radialgeschwindigkeit.

Dann hast du die Bahnneigung i verkleinert. Bei 90° zieht der Planet mitten über die Sternscheibe. Mit kleinerem i wandert sein Weg zum Rand; bei 84,1° zeigte die Anzeige „kein Transit (b = 1,11)“.

Beim Wechsel der Planetengröße bei i = 90° änderte sich die Transittiefe stark:

<table><tr><th>Planet</th><th>Tiefe</th><th>K</th></tr><tr><td>Jupitergröße</td><td>1,01 %</td><td>127 m/s</td></tr><tr><td>Erdgröße</td><td>0,0084 %</td><td>0,40 m/s</td></tr></table>

Der Transit dauerte beim Jupiter 3,2 h. Achtung: Das Diagramm passt seine Skala an. Die Delle der Erde sieht deshalb genauso tief aus – nur die Beschriftung verrät den Unterschied (98,99 % gegen 99,9916 %).

Zuletzt hast du den Jupiter von 0,05 AE auf 1 AE gesetzt: K sank von 127 m/s auf 28 m/s, der Pfeil am Stern wurde kürzer. Bei Bahnposition 90° kommt der Stern mit vollem Tempo auf uns zu (negatives Vorzeichen, blauer Pfeil), bei −90° entfernt er sich (positiv, rot).`,
    zh: `你观察了一颗“热木星”：和木星一样大，距一颗类太阳恒星 0.05 [[astronomische_einheit|AU]]。上方图表是恒星的亮度，下方图表是它的视向速度。

然后你减小了轨道倾角 i。90° 时行星从恒星圆面正中经过。i 越小，它的路径越靠近边缘；到 84.1° 时，读数显示“没有凌星（b = 1.11）”。

在 i = 90° 时改变行星大小，凌星深度变化很大：

<table><tr><th>行星</th><th>深度</th><th>K</th></tr><tr><td>木星大小</td><td>1.01%</td><td>127 m/s</td></tr><tr><td>地球大小</td><td>0.0084%</td><td>0.40 m/s</td></tr></table>

木星大小的行星凌星持续 3.2 小时。注意：图表会自动调整刻度，所以地球大小行星造成的凹陷看起来一样深——只有坐标标注显示出差别（98.99% 对 99.9916%）。

最后你把木星从 0.05 AU 移到 1 AU：K 从 127 m/s 降到 28 m/s，恒星上的箭头变短。轨道位置 90° 时，恒星以最大速度朝我们运动（负号，蓝色箭头）；−90° 时它远离我们（正号，红色）。`,
    en: `You looked at a "hot Jupiter": Jupiter-sized, 0.05 [[astronomische_einheit|AU]] from a Sun-like star. The upper diagram shows the brightness of the star, the lower one its radial velocity.

Then you decreased the inclination i. At 90° the planet crosses the middle of the stellar disc. With smaller i its path moves towards the edge; at 84.1° the readout said "no transit (b = 1.11)".

Changing the planet size at i = 90° changed the transit depth a lot:

<table><tr><th>Planet</th><th>Depth</th><th>K</th></tr><tr><td>Jupiter-size</td><td>1.01 %</td><td>127 m/s</td></tr><tr><td>Earth-size</td><td>0.0084 %</td><td>0.40 m/s</td></tr></table>

For the Jupiter the transit lasted 3.2 h. Careful: the diagram adjusts its scale. So the dip of the Earth looks just as deep – only the labels show the difference (98.99 % against 99.9916 %).

Finally you moved the Jupiter from 0.05 AU to 1 AU: K fell from 127 m/s to 28 m/s, and the arrow on the star got shorter. At orbital position 90° the star comes towards us at full speed (negative sign, blue arrow), at −90° it moves away (positive, red).`
  },
  why: {
    de: `**Transit.** Von uns aus ist der Stern eine leuchtende Scheibe. Schiebt sich der dunkle Planet davor, fehlt bei gleichmäßig heller Scheibe genau das Licht der verdeckten Fläche. Stell dir eine Mücke vor einer runden Lampe vor: Entscheidend ist, welchen Teil der Lampenfläche sie abdeckt. Beide Flächen sind Kreise, deshalb zählt das Quadrat des Radienverhältnisses.

Ein Transit entsteht nur, wenn die Bahn fast genau von der Kante gesehen wird. Schon eine kleine Kippung lässt den Planeten über oder unter dem Stern vorbeilaufen. Je weiter außen er kreist, desto genauer muss die Ausrichtung passen.

**Mehrmals hinschauen.** Eine einzelne Delle beweist noch keinen Planeten: Auch Sternflecken oder ein zweiter Stern können das Licht schwächen. Deshalb prüft man, ob sich die Delle in gleichen Zeitabständen wiederholt. Dieser Abstand ist die Umlaufzeit. Beim heißen Jupiter sind das etwa 4,1 Tage, bei 1 AE dagegen ein ganzes Jahr. Nahe Planeten findet man also viel schneller.

**Wackelnder Stern.** Nicht nur der Stern zieht am Planeten, der Planet zieht genauso stark am Stern. Beide kreisen um den gemeinsamen [[schwerpunkt|Schwerpunkt]]. Weil der Stern viel schwerer ist, bleibt sein Kreis winzig: beim heißen Jupiter nur etwa 7 100 km Radius, rund ein Hundertstel des Sternradius.

Bewegt sich der Stern auf uns zu, sind seine Spektrallinien durch den [[dopplereffekt|Dopplereffekt]] zu kürzeren Wellenlängen verschoben (Blauverschiebung), bewegt er sich weg, zu längeren ([[rotverschiebung]]). Gemessen wird nur der Anteil der Bewegung **entlang der Sichtlinie**. Deshalb ist die Geschwindigkeit beim Transit null: Der Stern läuft dann quer zu uns.

**Warum weiter außen langsamer?** In größerem Abstand zieht der Stern schwächer, der Planet kreist gemächlicher. Damit der Schwerpunkt in Ruhe bleibt, muss auch der Stern langsamer laufen.`,
    zh: `**凌星。** 从我们看去，恒星是一个发光的圆面。当暗的行星移到它前面时，如果圆面亮度均匀，缺少的正是被遮住那部分面积发出的光。想象圆形灯前的一只蚊子：关键在于它遮住了灯面的多大一部分。两个面积都是圆，所以起作用的是半径之比的平方。

只有几乎正好从轨道侧面看过去时才会有凌星。轨道稍微倾斜一点，行星就从恒星上方或下方掠过。行星离得越远，方向就必须对得越准。

**要多看几次。** 单独一次凹陷还不能证明有行星：星斑或另一颗恒星也可能使光变暗。因此要检查凹陷是否以相同的时间间隔重复出现。这个间隔就是公转周期。热木星大约是 4.1 天，而在 1 AU 处则是整整一年。所以近处的行星发现起来快得多。

**摆动的恒星。** 不只是恒星在吸引行星，行星也以同样大小的力吸引恒星。两者绕共同的[[schwerpunkt|质心]]运动。由于恒星重得多，它的圆轨道极小：对热木星来说，半径只有大约 7100 km，约为恒星半径的百分之一。

恒星朝我们运动时，[[dopplereffekt]]使它的光谱线移向较短的波长（蓝移）；远离时移向较长的波长（[[rotverschiebung]]）。能测到的只是**沿视线方向**的速度分量。所以凌星时速度为零：此时恒星横着经过我们的视线。

**为什么离得远就慢？** 距离越大，恒星的引力越弱，行星公转得越慢。为了让质心保持静止，恒星也必须运动得更慢。`,
    en: `**Transit.** Seen from us, the star is a glowing disc. When the dark planet moves in front of it, then for a uniformly bright disc exactly the light of the covered area is missing. Picture a gnat in front of a round lamp: what matters is how much of the lamp's area it covers. Both areas are circles, so the square of the ratio of the radii counts.

A transit happens only if the orbit is seen almost exactly edge-on. Even a small tilt lets the planet pass above or below the star. The farther out it orbits, the more precise the alignment must be.

**Look more than once.** A single dip does not yet prove a planet: starspots or a second star can also dim the light. So one checks whether the dip repeats at equal time intervals. This interval is the orbital period. For the hot Jupiter it is about 4.1 days, but at 1 AU a whole year. So close planets are found much faster.

**The wobbling star.** It is not just the star pulling on the planet: the planet pulls on the star just as strongly. Both orbit their common [[schwerpunkt|centre of mass]]. Because the star is far heavier, its circle stays tiny: for the hot Jupiter only about 7,100 km in radius, roughly a hundredth of the star's radius.

If the star moves towards us, the [[dopplereffekt|Doppler effect]] shifts its spectral lines to shorter wavelengths (blueshift); if it moves away, to longer ones ([[rotverschiebung|redshift]]). Only the part of the motion **along the line of sight** is measured. That is why the velocity is zero at transit: the star is then moving across our view.

**Why slower farther out?** At a larger distance the star pulls more weakly and the planet orbits more slowly. For the centre of mass to stay at rest, the star must move more slowly too.`
  },
  formula: {
    intro: {
      de: 'Drei Beziehungen reichen für das Experiment: wie tief der Transit ist, wann es überhaupt einen gibt und wie schnell der Stern wackelt (Kreisbahn, Stern mit Masse und Radius der Sonne).',
      zh: '实验只需要三个关系式：凌星有多深、什么时候才会出现凌星、恒星摆动得多快（圆轨道，恒星的质量和半径与太阳相同）。',
      en: 'Three relations are enough for the experiment: how deep the transit is, when there is one at all, and how fast the star wobbles (circular orbit, star with the mass and radius of the Sun).'
    },
    eq: {
      de: 'ΔF / F = (Rp / R★)²    b = (a / R★) · cos i    K = 28,4 m/s · (Mp / MJ) · sin i / √(a / AE)',
      zh: 'ΔF / F = (Rp / R★)²    b = (a / R★) · cos i    K = 28.4 m/s · (Mp / MJ) · sin i / √(a / AU)',
      en: 'ΔF / F = (Rp / R★)²    b = (a / R★) · cos i    K = 28.4 m/s · (Mp / MJ) · sin i / √(a / AU)'
    },
    read: {
      de: 'Die relative Abdunklung ist das Quadrat des Radienverhältnisses. Einen Transit gibt es, wenn b kleiner als 1 + Rp/R★ ist. K ist die größte Radialgeschwindigkeit des Sterns.',
      zh: '相对变暗量等于半径之比的平方。当 b 小于 1 + Rp/R★ 时出现凌星。K 是恒星视向速度的最大值。',
      en: 'The relative dimming is the square of the ratio of the radii. There is a transit if b is less than 1 + Rp/R★. K is the largest radial velocity of the star.'
    },
    symbols: [
      ['ΔF / F', { de: 'relative Abnahme der Helligkeit (ohne Einheit), Planet ganz vor der Scheibe', zh: '亮度的相对减少量（无单位），行星整个在圆面前', en: 'relative drop in brightness (no unit), planet fully in front of the disc' }],
      ['Rp, R★', { de: 'Radius des Planeten und des Sterns (km)', zh: '行星和恒星的半径（km）', en: 'radius of the planet and of the star (km)' }],
      ['a', { de: 'Bahnradius (km bzw. AE)', zh: '轨道半径（km 或 AU）', en: 'orbital radius (km or AU)' }],
      ['i', { de: 'Bahnneigung; 90° = genau von der Kante', zh: '轨道倾角；90° = 正好侧对', en: 'inclination; 90° = exactly edge-on' }],
      ['b', { de: 'kleinster scheinbarer Abstand vom Sternmittelpunkt, in Sternradien', zh: '到恒星中心的最小视距离，以恒星半径为单位', en: 'smallest apparent distance from the star\'s centre, in stellar radii' }],
      ['K', { de: 'Amplitude der Radialgeschwindigkeit (m/s)', zh: '视向速度的振幅（m/s）', en: 'amplitude of the radial velocity (m/s)' }],
      ['Mp, MJ', { de: 'Masse des Planeten und des Jupiter', zh: '行星和木星的质量', en: 'mass of the planet and of Jupiter' }]
    ],
    example: {
      de: `**Tiefe:** Rp = 69 911 km, R★ = 695 700 km. ΔF / F = (69 911 / 695 700)² = 0,0101 = **1,01 %**.

**Neigung:** Bei 0,05 AE ist a / R★ = 10,75. Für i = 88° wird b = 10,75 · cos 88° = **0,38** – noch ein Transit. Die Grenze b = 1 + 0,10 = 1,10 liegt bei i ≈ **84,1°**.

**Wackeln:** a = 0,05 AE, i = 90°: K = 28,4 m/s / √0,05 = **127 m/s**. Bei a = 1 AE sind es **28 m/s**.`,
      zh: `**深度：** Rp = 69 911 km，R★ = 695 700 km。ΔF / F = (69 911 / 695 700)² = 0.0101 = **1.01%**。

**倾角：** 在 0.05 AU 处 a / R★ = 10.75。i = 88° 时 b = 10.75 · cos 88° = **0.38**——仍有凌星。界限 b = 1 + 0.10 = 1.10 对应 i ≈ **84.1°**。

**摆动：** a = 0.05 AU，i = 90°：K = 28.4 m/s / √0.05 = **127 m/s**。a = 1 AU 时为 **28 m/s**。`,
      en: `**Depth:** Rp = 69,911 km, R★ = 695,700 km. ΔF / F = (69,911 / 695,700)² = 0.0101 = **1.01 %**.

**Inclination:** at 0.05 AU, a / R★ = 10.75. For i = 88°, b = 10.75 · cos 88° = **0.38** – still a transit. The limit b = 1 + 0.10 = 1.10 is at i ≈ **84.1°**.

**Wobble:** a = 0.05 AU, i = 90°: K = 28.4 m/s / √0.05 = **127 m/s**. At a = 1 AU it is **28 m/s**.`
    },
    deeper: {
      de: 'Woher kommt K ∝ 1/√a? Gravitation als Zentripetalkraft liefert für den Planeten v = √(G·M★ / a). Im Schwerpunktsystem gilt M★·v★ = Mp·v, also v★ = (Mp / M★)·v ∝ Mp / √a. Von der Bewegung sehen wir nur den Anteil entlang der Sichtlinie, deshalb der Faktor sin i. Nahe am Rand (b > 1 − Rp/R★) bedeckt der Planet die Sternscheibe nur teilweise: Die echte Delle ist dann flacher als (Rp/R★)². Die Anzeige nennt trotzdem diesen Wert; die Kurve zeigt die flachere Delle. Das Modell vernachlässigt außerdem, dass echte Sterne zum Rand hin dunkler sind.',
      zh: 'K ∝ 1/√a 从何而来？引力提供向心力，得到行星的速度 v = √(G·M★ / a)。在质心系中 M★·v★ = Mp·v，所以 v★ = (Mp / M★)·v ∝ Mp / √a。我们只能看到沿视线方向的分量，所以有因子 sin i。靠近边缘时（b > 1 − Rp/R★），行星只遮住恒星圆面的一部分：实际的凹陷比 (Rp/R★)² 浅。读数仍给出这个值，曲线则显示较浅的凹陷。模型还忽略了真实恒星边缘较暗这一点。',
      en: 'Where does K ∝ 1/√a come from? Gravity as the centripetal force gives the planet v = √(G·M★ / a). In the centre-of-mass frame M★·v★ = Mp·v, so v★ = (Mp / M★)·v ∝ Mp / √a. We see only the part of the motion along the line of sight, hence the factor sin i. Close to the edge (b > 1 − Rp/R★) the planet covers the stellar disc only partly: the real dip is then shallower than (Rp/R★)². The readout still states this value; the curve shows the shallower dip. The model also neglects that real stars are darker towards the edge.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Planet mit 11-mal kleinerem Radius dunkelt den Stern 11-mal weniger ab.“', zh: '“半径小 11 倍的行星，使恒星变暗的程度也少 11 倍。”', en: '"A planet with an 11 times smaller radius dims the star 11 times less."' },
      fix: {
        de: 'Es zählt die Fläche, also das Quadrat des Radius: rund 120-mal weniger. Aus 1,01 % werden 0,0084 %.',
        zh: '起作用的是面积，也就是半径的平方：大约少 120 倍。1.01% 变成 0.0084%。',
        en: 'What counts is the area, the square of the radius: about 120 times less. 1.01 % becomes 0.0084 %.'
      }
    },
    {
      claim: { de: '„Findet man keinen Transit, hat der Stern keinen Planeten.“', zh: '“没发现凌星，说明这颗恒星没有行星。”', en: '"If there is no transit, the star has no planet."' },
      fix: {
        de: 'Ein Planet kann trotzdem da sein: Die meisten Bahnen sind so geneigt, dass der Planet von uns aus nie vor seinem Stern vorbeizieht. Für eine zufällig ausgerichtete Bahn in 1 AE um einen sonnenähnlichen Stern liegt die Transitchance bei etwa 0,5 %.',
        zh: '仍然可能有行星：大多数轨道的倾斜方向使行星从我们看去从不经过恒星前面。对绕类太阳恒星、距离 1 AU 且取向随机的轨道，出现凌星的概率只有大约 0.5%。',
        en: 'A planet may well be there: most orbits are tilted so that the planet never passes in front of its star as seen from us. For a randomly oriented orbit at 1 AU around a Sun-like star, the chance of a transit is only about 0.5 %.'
      }
    },
    {
      claim: { de: '„Der Stern steht still, nur der Planet kreist.“', zh: '“恒星不动，只有行星在转。”', en: '"The star stands still, only the planet orbits."' },
      fix: {
        de: 'Beide kreisen um den gemeinsamen Schwerpunkt. Der Stern bewegt sich immer entgegengesetzt zum Planeten, nur viel langsamer.',
        zh: '两者都绕共同质心运动。恒星的运动方向总与行星相反，只是慢得多。',
        en: 'Both orbit the common centre of mass. The star always moves opposite to the planet, only much more slowly.'
      }
    },
    {
      claim: { de: '„Die Radialgeschwindigkeit liefert immer die genaue Masse.“', zh: '“视向速度法总能给出准确的质量。”', en: '"Radial velocity always gives the exact mass."' },
      fix: {
        de: 'Ohne Kenntnis der Neigung erhält man nur m·sin i, also eine Mindestmasse. Zeigt der Planet auch Transits, lässt sich i bestimmen, und mit der Masse des Sterns folgt die Planetenmasse.',
        zh: '不知道倾角时，只能得到 m·sin i，也就是质量的下限。如果行星还有凌星现象，i 就可以确定，再加上恒星的质量，就能得出行星质量。',
        en: 'Without knowing the inclination you only get m·sin i, a minimum mass. If the planet also shows transits, i can be determined, and with the mass of the star the planet mass follows.'
      }
    }
  ],
  life: {
    de: `**Forschung:** 1995 fanden Michel Mayor und Didier Queloz mit der Radialgeschwindigkeitsmethode 51 Pegasi b, den ersten bekannten Planeten um einen sonnenähnlichen Stern – einen heißen Jupiter. Dafür erhielten sie 2019 den Physik-Nobelpreis. Das Weltraumteleskop Kepler (2009–2018) hat nach Transits bei sehr vielen Sternen gleichzeitig gesucht, seit 2018 tut das auch TESS.

**Steckbrief:** Radius und Masse zusammen ergeben die mittlere [[dichte]]. Jupiter hat 1,3 g/cm³ (Gasplanet), die Erde 5,5 g/cm³ (Gesteinsplanet).

**Alltag:** Auch Radarmessgeräte im Straßenverkehr bestimmen die Geschwindigkeit von Fahrzeugen mit dem Dopplereffekt.

Verschobene Spektrallinien verraten noch viel Größeres: Darum geht es als Nächstes in „Das expandierende Weltall: Hubble-Gesetz und Rotverschiebung“.`,
    zh: `**科研：** 1995 年，米歇尔·马约尔和迪迪埃·奎洛兹用视向速度法发现了飞马座 51b——第一颗已知的绕类太阳恒星运行的行星，是一颗热木星。他们因此获得 2019 年诺贝尔物理学奖。开普勒太空望远镜（2009–2018）曾同时在大量恒星中搜寻凌星，TESS 从 2018 年起也在做这件事。

**行星档案：** 半径和质量结合起来得到平均[[dichte]]。木星是 1.3 g/cm³（气态行星），地球是 5.5 g/cm³（岩质行星）。

**日常生活：** 道路上的雷达测速仪同样利用多普勒效应测量车辆速度。

移动的光谱线还能揭示宏大得多的事情：下一课“膨胀的宇宙：哈勃定律与红移”就讲这个。`,
    en: `**Research:** in 1995 Michel Mayor and Didier Queloz used the radial-velocity method to find 51 Pegasi b, the first known planet around a Sun-like star – a hot Jupiter. They received the 2019 Nobel Prize in Physics for it. The Kepler space telescope (2009–2018) searched for transits in very many stars at once; TESS has been doing so too since 2018.

**Profile of a planet:** radius and mass together give the mean [[dichte|density]]. Jupiter has 1.3 g/cm³ (gas planet), the Earth 5.5 g/cm³ (rocky planet).

**Everyday life:** radar speed guns on the road also measure the speed of vehicles with the Doppler effect.

Shifted spectral lines reveal something far bigger: that is next, in "The expanding universe: Hubble law and redshift".`
  },
  quiz: [
    {
      q: { de: 'Ein dunkler Planet steht ganz vor der gleichmäßig hellen Sternscheibe und macht den Stern um 4 % dunkler. Wie groß ist sein Radius?', zh: '一颗暗的行星整个位于亮度均匀的恒星圆面前，使恒星变暗 4%。它的半径有多大？', en: 'A dark planet is completely in front of a uniformly bright stellar disc and dims the star by 4 %. How large is its radius?' },
      options: [
        { de: '20 % des Sternradius', zh: '恒星半径的 20%', en: '20 % of the star\'s radius' },
        { de: '4 % des Sternradius', zh: '恒星半径的 4%', en: '4 % of the star\'s radius' },
        { de: '2 % des Sternradius', zh: '恒星半径的 2%', en: '2 % of the star\'s radius' },
        { de: '0,16 % des Sternradius', zh: '恒星半径的 0.16%', en: '0.16 % of the star\'s radius' }
      ],
      answer: 0,
      explain: { de: '(Rp/R★)² = 0,04, also Rp/R★ = √0,04 = 0,2.', zh: '(Rp/R★)² = 0.04，所以 Rp/R★ = √0.04 = 0.2。', en: '(Rp/R★)² = 0.04, so Rp/R★ = √0.04 = 0.2.' }
    },
    {
      q: { de: 'Derselbe Planet kreist um denselben Stern, aber mit 4-fachem Bahnradius (gleiche Neigung, Kreisbahn). Was wird aus K?', zh: '同一颗行星绕同一颗恒星，但轨道半径变为 4 倍（倾角相同，圆轨道）。K 会怎样？', en: 'The same planet orbits the same star, but with 4 times the orbital radius (same inclination, circular orbit). What happens to K?' },
      options: [
        { de: 'K halbiert sich.', zh: 'K 减半。', en: 'K is halved.' },
        { de: 'K sinkt auf ein Viertel.', zh: 'K 降到四分之一。', en: 'K falls to a quarter.' },
        { de: 'K verdoppelt sich.', zh: 'K 加倍。', en: 'K doubles.' },
        { de: 'K bleibt gleich.', zh: 'K 不变。', en: 'K stays the same.' }
      ],
      answer: 0,
      explain: { de: 'K ∝ 1/√a, und √4 = 2.', zh: 'K ∝ 1/√a，而 √4 = 2。', en: 'K ∝ 1/√a, and √4 = 2.' }
    },
    {
      q: { de: 'Aus der Radialgeschwindigkeit folgt m·sin i = 0,5 Jupitermassen. Die Neigung i ist unbekannt. Was weiß man über die Masse m?', zh: '由视向速度得到 m·sin i = 0.5 个木星质量，倾角 i 未知。关于质量 m 能知道什么？', en: 'The radial velocity gives m·sin i = 0.5 Jupiter masses. The inclination i is unknown. What do we know about the mass m?' },
      options: [
        { de: 'Sie ist mindestens 0,5 Jupitermassen.', zh: '它至少是 0.5 个木星质量。', en: 'It is at least 0.5 Jupiter masses.' },
        { de: 'Sie ist höchstens 0,5 Jupitermassen.', zh: '它最多是 0.5 个木星质量。', en: 'It is at most 0.5 Jupiter masses.' },
        { de: 'Sie ist genau 0,5 Jupitermassen.', zh: '它正好是 0.5 个木星质量。', en: 'It is exactly 0.5 Jupiter masses.' }
      ],
      answer: 0,
      explain: { de: 'Weil sin i höchstens 1 ist, gilt m = 0,5 MJ / sin i ≥ 0,5 MJ.', zh: '因为 sin i 最大为 1，所以 m = 0.5 MJ / sin i ≥ 0.5 MJ。', en: 'Because sin i is at most 1, m = 0.5 MJ / sin i ≥ 0.5 MJ.' }
    }
  ],
  ledger: [
    { v: 1.11, calc: () => 0.05 * 149.598e6 / 695700 * Math.cos(84.1 * Math.PI / 180), note: 'b at i = 84.1°' },
    { v: 1.01, calc: () => 100 * (69911 / 695700) ** 2, note: 'depth Jupiter in %' },
    { v: 0.0084, calc: () => 100 * (6371 / 695700) ** 2, note: 'depth Earth in %' },
    { v: 127, calc: () => 28.43 / Math.sqrt(0.05), note: 'K Jupiter 0.05 AU' },
    { v: 0.40, calc: () => 28.43 / 317.83 / Math.sqrt(0.05), note: 'K Earth 0.05 AU' },
    { v: 3.2, calc: () => 365.25 * 0.05 ** 1.5 * 24 / Math.PI * Math.asin((1 + 69911 / 695700) / (0.05 * 149.598e6 / 695700)), note: 'transit duration h' },
    { v: 98.99, calc: () => 100 - 100 * (69911 / 695700) ** 2, note: 'axis label Jupiter' },
    { v: 99.9916, calc: () => 100 - 100 * (6371 / 695700) ** 2, note: 'axis label Earth' },
    { v: 28, calc: () => 28.43, note: 'K Jupiter 1 AU' },
    { v: 7100, calc: () => 0.05 * 149.598e6 / (1047.6 + 1), approx: true, note: 'star orbit radius km (M_sun/M_J = 1047.6)' },
    { v: 0.0101, calc: () => (69911 / 695700) ** 2, note: 'depth as number' },
    { v: 10.75, calc: () => 0.05 * 149.598e6 / 695700, note: 'a/R at 0.05 AU' },
    { v: 0.38, calc: () => 0.05 * 149.598e6 / 695700 * Math.cos(88 * Math.PI / 180), note: 'b at 88°' },
    { v: 1.10, calc: () => 1 + 69911 / 695700, note: 'transit limit' },
    { v: 0.10, calc: () => 69911 / 695700, note: 'Rp/R' },
    { v: 84.1, calc: () => Math.acos((1 + 69911 / 695700) / (0.05 * 149.598e6 / 695700)) * 180 / Math.PI, note: 'limit inclination' },
    { v: 120, calc: () => (69911 / 6371) ** 2, approx: true, note: 'dimming ratio' },
    { v: 0.5, calc: () => 100 * 695700 / 149.598e6, approx: true, note: 'transit probability at 1 AU in %' },
    { v: 4.1, calc: () => 365.25 * 0.05 ** 1.5, note: 'period at 0.05 AU in days' },
    { v: 0.04, calc: () => 4 / 100, note: 'quiz 1' },
    { v: 0.2, calc: () => Math.sqrt(0.04), note: 'quiz 1' }
  ]
});
