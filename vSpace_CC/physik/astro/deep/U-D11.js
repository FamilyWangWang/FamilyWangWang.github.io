/* U-D11 · Wissen: Die Rotationskurve: Hinweis auf Dunkle Materie / 旋转曲线 / The rotation curve */
(() => {
const G = 4.3e-6, mv = r => 9e10 * (1 - Math.exp(-r / 3) * (1 + r / 3)), vv = r => Math.sqrt(G * mv(r) / r),
  vo = r => Math.hypot(vv(r), 200 * Math.sqrt(1 - 5 / r * Math.atan(r / 5))), mt = r => vo(r) ** 2 * r / G;
Lab.deep({
  id: 'U-D11',
  lead: {
    de: 'Wie schnell Sterne und Gas um das Zentrum einer Galaxie laufen, verrät, wie viel Masse innerhalb ihrer Bahn steckt. Außen laufen sie viel schneller, als die sichtbare Masse erlaubt. Die übliche Erklärung: Es gibt zusätzlich unsichtbare [[dunkle_materie|Dunkle Materie]].',
    zh: '恒星和气体绕星系中心运行得有多快，能告诉我们它们轨道以内有多少质量。在外围，它们跑得比可见质量所允许的快得多。通常的解释是：另外还存在看不见的[[dunkle_materie]]。',
    en: 'How fast stars and gas orbit the centre of a galaxy reveals how much mass lies inside their orbit. Far out they move much faster than the visible mass allows. The usual explanation: there is additional, invisible [[dunkle_materie|dark matter]].'
  },
  seen: {
    de: `Im Modell siehst du die Milchstraße als flache, sich drehende Scheibe. Die Sonne ist 8 kpc vom Zentrum entfernt. Im Diagramm zeigt die blaue Linie, welche Geschwindigkeit die sichtbare Masse (Sterne und Gas) erwarten lässt. Zuerst hast du vorhergesagt, wie schnell Sterne und Gas in 30 kpc Abstand umlaufen – rund 98 000 [[lichtjahr|Lichtjahre]] vom Zentrum.

Dann hast du den Regler nach außen geschoben. Die orangen Punkte sind die Messwerte: Sie fallen außen kaum ab. Bei 30 kpc zeigt die Anzeige 209 km/s gemessen, erwartet wären nur 114 km/s.

Zuletzt hast du den **Halo aus Dunkler Materie** eingeschaltet. Nun läuft eine grüne Linie durch die Messpunkte, und die Anzeige nennt auch die Masse innerhalb von r:

<table><tr><th>r</th><th>gemessen</th><th>erwartet</th><th>sichtbare Masse</th><th>gesamte Masse</th></tr><tr><td>8 kpc</td><td>225 km/s</td><td>190 km/s</td><td>6,7</td><td>9,4</td></tr><tr><td>16 kpc</td><td>218 km/s</td><td>153 km/s</td><td>8,7</td><td>17,7</td></tr><tr><td>30 kpc</td><td>209 km/s</td><td>114 km/s</td><td>9,0</td><td>30,4</td></tr></table>

Die Massen stehen in 10¹⁰ Sonnenmassen. Alle Werte sind Modellwerte; auch die „Messwerte“ sind so berechnet, dass sie das typische Verhalten zeigen.`,
    zh: `模型中的银河系是一个旋转的扁平圆盘。太阳距中心 8 kpc。图中的蓝线表示按可见质量（恒星和气体）预期的速度。你先预测了 30 kpc 处的情况——距中心约 98 000 [[lichtjahr]]。

然后你把滑块向外移。橙色的点是测量值：它们在外围几乎不下降。在 30 kpc 处，读数显示测得 209 km/s，而预期只有 114 km/s。

最后你打开了**暗物质晕**。这时一条绿线穿过测量点，读数还给出 r 以内的质量：

<table><tr><th>r</th><th>测得</th><th>预期</th><th>可见质量</th><th>总质量</th></tr><tr><td>8 kpc</td><td>225 km/s</td><td>190 km/s</td><td>6.7</td><td>9.4</td></tr><tr><td>16 kpc</td><td>218 km/s</td><td>153 km/s</td><td>8.7</td><td>17.7</td></tr><tr><td>30 kpc</td><td>209 km/s</td><td>114 km/s</td><td>9.0</td><td>30.4</td></tr></table>

质量单位是 10¹⁰ 个太阳质量。所有数值都是模型值；“测量值”也是按照能表现典型行为的方式计算出来的。`,
    en: `In the model the Milky Way is a flat, rotating disc. The Sun is 8 kpc from the centre. In the diagram the blue line shows the speed to be expected from the visible mass (stars and gas). First you predicted what happens at 30 kpc – about 98,000 [[lichtjahr|light years]] from the centre.

Then you moved the slider outwards. The orange dots are the measured values: far out they hardly fall. At 30 kpc the readout shows 209 km/s measured, while only 114 km/s would be expected.

Finally you switched on the **dark-matter halo**. Now a green line runs through the measured points, and the readout also gives the mass inside r:

<table><tr><th>r</th><th>measured</th><th>expected</th><th>visible mass</th><th>total mass</th></tr><tr><td>8 kpc</td><td>225 km/s</td><td>190 km/s</td><td>6.7</td><td>9.4</td></tr><tr><td>16 kpc</td><td>218 km/s</td><td>153 km/s</td><td>8.7</td><td>17.7</td></tr><tr><td>30 kpc</td><td>209 km/s</td><td>114 km/s</td><td>9.0</td><td>30.4</td></tr></table>

The masses are in units of 10¹⁰ solar masses. All values are model values; the "measured" ones are also calculated so that they show the typical behaviour.`
  },
  why: {
    de: `Ein Stern auf einer Kreisbahn wird ständig zum Zentrum hin beschleunigt. Die nötige [[zentripetalkraft|Zentripetalkraft]] liefert allein die Gravitation. Ist die Masse kugelsymmetrisch verteilt, zieht nur der Teil **innerhalb** der Bahn, und zwar so, als säße er im Mittelpunkt. Die Schalen außerhalb heben sich in ihrer Wirkung auf. Für eine flache Scheibe gilt das nur näherungsweise; das Modell rechnet vereinfacht kugelsymmetrisch.

Gleichsetzen ergibt:

G·M·m / r² = m·v² / r

Die Sternmasse m kürzt sich, und es bleibt v² = G·M / r.

Im Sonnensystem sitzt fast die ganze Masse in der Sonne. M ist dort für jede Planetenbahn praktisch gleich, deshalb gilt v ∼ 1/√r: Neptun ist 30-mal so weit von der Sonne entfernt wie die Erde und läuft mit nur etwa 5,4 km/s, die Erde mit 29,8 km/s. Das passt zu den [[keplergesetze|keplerschen Gesetzen]].

In der Galaxie ist es innen anders: Geht man nach außen, kommt neue Masse in die Bahn hinein, und v kann steigen. Weit draußen leuchtet aber kaum noch etwas. Im Modell liegen bei 30 kpc schon 9,0·10¹⁰ Sonnenmassen an sichtbarer Materie innen, mehr kommt praktisch nicht hinzu. Dort müsste die Kurve also wie bei den Planeten fallen: von 153 km/s bei 16 kpc auf 114 km/s bei 30 kpc.

Gemessen wird stattdessen fast dieselbe Geschwindigkeit. Dann muss M annähernd im gleichen Maß wachsen wie r. Alltagsvergleich: Auf einem Karussell musst du dich bei gleichem Abstand umso stärker festhalten, je schneller du bist. Bei den Sternen übernimmt die Gravitation das Festhalten – und für ihr Tempo reicht die sichtbare Masse nicht.

Eine andere Möglichkeit wäre, dass das Gravitationsgesetz bei sehr kleinen Beschleunigungen nicht stimmt (Hypothese MOND). Die meisten Forscher halten Dunkle Materie für wahrscheinlicher, weil sie auch andere Beobachtungen erklärt. Woraus sie besteht, ist offen.`,
    zh: `做圆周运动的恒星不断向中心加速。所需的[[zentripetalkraft]]完全由引力提供。如果质量呈球对称分布，那么只有轨道**以内**的部分起作用，而且效果如同全部集中在中心；轨道以外各球壳的引力互相抵消。对扁平圆盘，这只是近似成立；模型为简化起见按球对称计算。

让两者相等：

G·M·m / r² = m·v² / r

恒星质量 m 约去，得到 v² = G·M / r。

在太阳系中，几乎全部质量都在太阳里。对每条行星轨道，M 实际上都相同，所以 v ∼ 1/√r：海王星到太阳的距离是地球的 30 倍，速度只有约 5.4 km/s，而地球是 29.8 km/s。这符合[[keplergesetze]]。

星系内部则不同：向外走时，又有新的质量进入轨道以内，v 可以增大。但在很远的外围几乎没有发光物质了。模型中，30 kpc 以内的可见物质已达 9.0·10¹⁰ 个太阳质量，再往外几乎不再增加。所以那里的曲线应当像行星那样下降：从 16 kpc 处的 153 km/s 降到 30 kpc 处的 114 km/s。

实际测到的速度却几乎不变。那么 M 必须大致和 r 同比例增长。生活中的比喻：坐旋转木马时，在同样的半径处，速度越快就要抓得越紧。对恒星来说，“抓住”它们的是引力——而按它们的速度，可见质量是不够的。

还有一种可能是：在加速度极小时，引力定律并不正确（MOND 假说）。多数研究者认为暗物质更有可能，因为它还能解释其他观测。暗物质由什么组成，仍是未解之谜。`,
    en: `A star on a circular orbit is constantly accelerated towards the centre. The necessary [[zentripetalkraft|centripetal force]] is supplied by gravity alone. If the mass is distributed with spherical symmetry, only the part **inside** the orbit pulls, and it does so as if it sat at the centre. The effects of the shells outside cancel. For a flat disc this holds only approximately; the model simplifies and calculates with spherical symmetry.

Setting the two equal gives:

G·M·m / r² = m·v² / r

The mass m of the star cancels, leaving v² = G·M / r.

In the solar system almost all the mass is in the Sun. There M is practically the same for every planetary orbit, so v ∼ 1/√r: Neptune is 30 times as far from the Sun as the Earth and moves at only about 5.4 km/s, the Earth at 29.8 km/s. This agrees with [[keplergesetze|Kepler's laws]].

Inside a galaxy things differ: going outwards, new mass comes inside the orbit, and v can rise. But far out hardly anything shines any more. In the model 9.0·10¹⁰ solar masses of visible matter already lie inside 30 kpc, and practically no more is added. So the curve there should fall as for the planets: from 153 km/s at 16 kpc to 114 km/s at 30 kpc.

Instead, almost the same speed is measured. Then M must grow roughly in the same proportion as r. An everyday comparison: on a merry-go-round, at the same distance, the faster you go the harder you must hold on. For the stars gravity does the holding – and for their speed the visible mass is not enough.

Another possibility would be that the law of gravity is wrong at very small accelerations (the MOND hypothesis). Most researchers consider dark matter more likely, because it also explains other observations. What it consists of is open.`
  },
  formula: {
    intro: {
      de: 'Aus der gemessenen Bahngeschwindigkeit folgt die eingeschlossene Masse. Man stellt dazu v² = G·M / r nach M um.',
      zh: '由测得的轨道速度可以得出轨道以内的质量：只需把 v² = G·M / r 解出 M。',
      en: 'The measured orbital speed gives the enclosed mass. Solve v² = G·M / r for M.'
    },
    eq: 'v = √(G·M / r)    M = v²·r / G',
    read: {
      de: 'v gleich Wurzel aus G mal M durch r. Umgestellt: M gleich v Quadrat mal r durch G.',
      zh: 'v 等于根号下 G 乘 M 除以 r。变形后：M 等于 v 的平方乘 r 除以 G。',
      en: 'v equals the square root of G times M over r. Rearranged: M equals v squared times r over G.'
    },
    symbols: [
      ['v', { de: 'Bahngeschwindigkeit in km/s', zh: '轨道速度，单位 km/s', en: 'orbital speed in km/s' }],
      ['M', { de: 'Masse innerhalb des Bahnradius, in Sonnenmassen', zh: '轨道半径以内的质量，单位为太阳质量', en: 'mass inside the orbital radius, in solar masses' }],
      ['r', { de: 'Abstand vom Zentrum in kpc (1 kpc ≈ 3260 Lichtjahre)', zh: '到中心的距离，单位 kpc（1 kpc ≈ 3260 光年）', en: 'distance from the centre in kpc (1 kpc ≈ 3260 light years)' }],
      ['G', { de: 'Gravitationskonstante, hier 4,30·10⁻⁶ kpc·(km/s)² je Sonnenmasse', zh: '引力常量，这里取 4.30·10⁻⁶ kpc·(km/s)²/太阳质量', en: 'gravitational constant, here 4.30·10⁻⁶ kpc·(km/s)² per solar mass' }]
    ],
    example: {
      de: `Bei r = 30 kpc ist v = 209 km/s:

M = 209² · 30 / (4,30·10⁻⁶) Sonnenmassen ≈ 30·10¹⁰ Sonnenmassen.

Sichtbar sind nur 9,0·10¹⁰. Es fehlen also etwa 21·10¹⁰ Sonnenmassen, rund 70 % der gesamten Masse.

Gegenprobe mit der sichtbaren Masse allein: v = √(4,30·10⁻⁶ · 9,0·10¹⁰ / 30) km/s ≈ 114 km/s.`,
      zh: `在 r = 30 kpc 处，v = 209 km/s：

M = 209² · 30 / (4.30·10⁻⁶) 个太阳质量 ≈ 30·10¹⁰ 个太阳质量。

可见的只有 9.0·10¹⁰。缺少约 21·10¹⁰ 个太阳质量，大约占总质量的 70 %。

只用可见质量反过来验算：v = √(4.30·10⁻⁶ · 9.0·10¹⁰ / 30) km/s ≈ 114 km/s。`,
      en: `At r = 30 kpc, v = 209 km/s:

M = 209² · 30 / (4.30·10⁻⁶) solar masses ≈ 30·10¹⁰ solar masses.

Only 9.0·10¹⁰ are visible. So about 21·10¹⁰ solar masses are missing, roughly 70 % of the total mass.

Cross-check with the visible mass alone: v = √(4.30·10⁻⁶ · 9.0·10¹⁰ / 30) km/s ≈ 114 km/s.`
    },
    deeper: {
      de: 'Flache Kurve heißt: M ist proportional zu r. Eine Kugelschale mit Radius r und Dicke Δr hat das Volumen 4π·r²·Δr und muss für jedes gleiche Δr gleich viel Masse enthalten. Die Dichte des Halos nimmt also weit außen etwa wie 1/r² ab. Der Halo kann nicht unendlich weit reichen, sonst wäre seine Masse unbegrenzt.',
      zh: '曲线平坦意味着 M 与 r 成正比。半径为 r、厚度为 Δr 的球壳体积是 4π·r²·Δr，而每个厚度相同的球壳必须含有相同的质量。所以在远处，暗物质晕的密度大致按 1/r² 减小。暗物质晕不可能无限延伸，否则它的质量就没有上限了。',
      en: 'A flat curve means M is proportional to r. A spherical shell of radius r and thickness Δr has the volume 4π·r²·Δr, and every shell of the same Δr must contain the same mass. So far out the density of the halo falls roughly like 1/r². The halo cannot extend for ever, or its mass would be unlimited.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine flache Rotationskurve heißt, dass alle Sterne gleich lange für einen Umlauf brauchen.“', zh: '“旋转曲线平坦，说明所有恒星绕一圈用的时间相同。”', en: '"A flat rotation curve means that all stars take the same time for one orbit."' },
      fix: { de: 'Gleich ist ungefähr die Geschwindigkeit, nicht die Umlaufzeit. Außen ist der Weg 2π·r länger, also dauert ein Umlauf länger.', zh: '大致相同的是速度，而不是周期。外围的路程 2π·r 更长，所以绕一圈用时更久。', en: 'What is roughly equal is the speed, not the period. Further out the path 2π·r is longer, so one orbit takes longer.' }
    },
    {
      claim: { de: '„Die fehlende Masse ist das große Schwarze Loch im Zentrum.“', zh: '“缺少的质量就是中心的那个大黑洞。”', en: '"The missing mass is the big black hole at the centre."' },
      fix: { de: 'Eine Masse im Zentrum ergäbe außen wieder v ∼ 1/√r. Außerdem hat das zentrale Schwarze Loch der Milchstraße nur etwa 4 Millionen Sonnenmassen. Die fehlende Masse muss weit außen verteilt sein.', zh: '集中在中心的质量只会让外围重新满足 v ∼ 1/√r。而且银河系中心黑洞只有约 400 万个太阳质量。缺少的质量必须分布在很远的外围。', en: 'A mass at the centre would again give v ∼ 1/√r far out. Besides, the central black hole of the Milky Way has only about 4 million solar masses. The missing mass must be spread far out.' }
    },
    {
      claim: { de: '„Dunkle Materie ist einfach dunkles Gas oder Staub.“', zh: '“暗物质不过是不发光的气体或尘埃。”', en: '"Dark matter is simply dark gas or dust."' },
      fix: { de: 'Gas und Staub verraten sich durch Strahlung: Kalter atomarer Wasserstoff sendet Radiowellen aus, Staub verschluckt Sternlicht und strahlt im Infraroten. Dunkle Materie sendet nach heutigem Wissen kein Licht aus und verschluckt auch keines; sie verrät sich durch ihre Gravitation.', zh: '气体和尘埃会通过辐射暴露自己：冷的原子氢气体发射无线电波，尘埃吸收星光并发出红外辐射。按目前的认识，暗物质既不发光也不吸收光；它是通过引力暴露自己的。', en: 'Gas and dust give themselves away by radiation: cold atomic hydrogen emits radio waves, dust absorbs starlight and radiates in the infrared. As far as we know, dark matter neither emits nor absorbs light; it gives itself away through its gravity.' }
    }
  ],
  life: {
    de: `**Messen aus der Ferne:** Die Geschwindigkeiten liefert der [[dopplereffekt|Dopplereffekt]]. Nähert sich eine Gaswolke, ist ihr Licht zu kürzeren, entfernt sie sich, zu längeren Wellen verschoben. Auf demselben Prinzip beruht die Radarmessung der Polizei.

**Entdeckungsgeschichte:** Fritz Zwicky fand 1933, dass Galaxien in einem Haufen zu schnell sind. Vera Rubin und Kent Ford maßen ab 1970 Rotationskurven von Galaxien. Auch die [[gravitationslinse|Gravitationslinse]] zeigt Masse, die man nicht sieht.

Als Nächstes geht es um „Die Roche-Grenze: warum Saturn Ringe hat“ – wieder entscheidet die Gravitation, diesmal ganz nah an einem Planeten.`,
    zh: `**远距离测量：** 速度是利用[[dopplereffekt]]得到的。气体云靠近时，它的光向短波方向移动；远离时向长波方向移动。交警的雷达测速用的是同一原理。

**发现历程：** 弗里茨·兹威基在 1933 年发现星系团中的星系运动得太快。薇拉·鲁宾和肯特·福特从 1970 年起测量星系的旋转曲线。[[gravitationslinse]]同样显示出看不见的质量。

下一课是“洛希极限：土星为什么有光环”——起决定作用的仍是引力，不过这次是在行星近旁。`,
    en: `**Measuring from afar:** the speeds come from the [[dopplereffekt|Doppler effect]]. If a gas cloud approaches, its light is shifted to shorter wavelengths; if it recedes, to longer ones. Police radar speed checks rely on the same principle.

**History:** in 1933 Fritz Zwicky found that galaxies in a cluster move too fast. From 1970 Vera Rubin and Kent Ford measured rotation curves of galaxies. A [[gravitationslinse|gravitational lens]] also reveals mass that cannot be seen.

Next comes "The Roche limit: why Saturn has rings" – again gravity decides, this time very close to a planet.`
  },
  quiz: [
    {
      q: { de: 'Fast die ganze Masse eines Systems sitzt im Zentrum. Zwei Körper laufen auf Kreisbahnen um dieses Zentrum; die Bahn des ersten hat den 4-fachen Radius. Wie groß ist seine Geschwindigkeit im Vergleich zum zweiten?', zh: '某系统几乎全部质量都在中心。两个物体绕该中心做圆周运动，第一个的轨道半径是第二个的 4 倍。第一个的速度与第二个相比如何？', en: 'Almost all the mass of a system sits at the centre. Two bodies move on circular orbits around this centre; the orbit of the first has 4 times the radius. How large is its speed compared with that of the second?' },
      options: [
        { de: 'halb so groß', zh: '一半', en: 'half as large' },
        { de: 'ein Viertel', zh: '四分之一', en: 'a quarter' },
        { de: 'gleich groß', zh: '一样大', en: 'the same' },
        { de: 'doppelt so groß', zh: '两倍', en: 'twice as large' }
      ],
      answer: 0,
      explain: { de: 'Bei festem M gilt v ∼ 1/√r, und 1/√4 = 1/2.', zh: 'M 固定时 v ∼ 1/√r，而 1/√4 = 1/2。', en: 'With fixed M, v ∼ 1/√r, and 1/√4 = 1/2.' }
    },
    {
      q: { de: 'In einer kugelsymmetrischen Modellgalaxie bleibt v von 10 kpc bis 30 kpc gleich. Wie ändert sich die Masse innerhalb der Bahn?', zh: '在一个球对称的模型星系中，从 10 kpc 到 30 kpc，v 保持不变。轨道以内的质量如何变化？', en: 'In a spherically symmetric model galaxy v stays the same from 10 kpc to 30 kpc. How does the mass inside the orbit change?' },
      options: [
        { de: 'Sie wird 3-mal so groß.', zh: '变为 3 倍。', en: 'It becomes 3 times as large.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie wird 9-mal so groß.', zh: '变为 9 倍。', en: 'It becomes 9 times as large.' }
      ],
      answer: 0,
      explain: { de: 'M = v²·r/G: bei gleichem v ist M proportional zu r, und r wird 3-mal so groß.', zh: 'M = v²·r/G：v 不变时 M 与 r 成正比，而 r 变为 3 倍。', en: 'M = v²·r/G: with the same v, M is proportional to r, and r becomes 3 times as large.' }
    },
    {
      q: { de: 'Warum kann man die Rotationsgeschwindigkeit weit entfernter Gaswolken messen, ohne ihre Bewegung am Himmel zu sehen?', zh: '为什么不必看到遥远气体云在天空中的移动，就能测出它的旋转速度？', en: 'Why can one measure the rotation speed of distant gas clouds without seeing them move across the sky?' },
      options: [
        { de: 'Die Bewegung entlang der Blickrichtung verschiebt die Wellenlänge (Dopplereffekt).', zh: '沿视线方向的运动会使波长发生移动（多普勒效应）。', en: 'Motion along the line of sight shifts the wavelength (Doppler effect).' },
        { de: 'Schnellere Wolken leuchten immer heller.', zh: '运动得越快的气体云总是越亮。', en: 'Faster clouds always shine more brightly.' },
        { de: 'Ihr Licht kommt umso früher bei uns an, je schneller sie sich bewegen.', zh: '它们运动得越快，光到达我们这里就越早。', en: 'Their light reaches us sooner the faster they move.' }
      ],
      answer: 0,
      explain: { de: 'Die Verschiebung der Wellenlänge gibt die Geschwindigkeit entlang der Sichtlinie an; mit der Neigung der Galaxie folgt daraus die Bahngeschwindigkeit. Die Lichtgeschwindigkeit hängt nicht von der Quelle ab.', zh: '波长的移动给出沿视线方向的速度；再结合星系的倾角就得到轨道速度。光速与光源的运动无关。', en: 'The wavelength shift gives the speed along the line of sight; with the tilt of the galaxy this yields the orbital speed. The speed of light does not depend on the source.' }
    }
  ],
  ledger: [
    { v: 98000, calc: () => Math.round(30 * 3260 / 1000) * 1000, note: '30 kpc in light years' },
    { v: 209, calc: () => Math.round(vo(30)), note: 'measured at 30' },
    { v: 114, calc: () => Math.round(vv(30)), note: 'visible at 30' },
    { v: 225, calc: () => Math.round(vo(8)), note: 'measured at 8' },
    { v: 190, calc: () => Math.round(vv(8)), note: 'visible at 8' },
    { v: 218, calc: () => Math.round(vo(16)), note: 'measured at 16' },
    { v: 153, calc: () => Math.round(vv(16)), note: 'visible at 16' },
    { v: 6.7, calc: () => mv(8) / 1e10, note: 'visible mass 8' },
    { v: 9.4, calc: () => mt(8) / 1e10, note: 'total mass 8' },
    { v: 8.7, calc: () => mv(16) / 1e10, note: 'visible mass 16' },
    { v: 17.7, calc: () => mt(16) / 1e10, note: 'total mass 16' },
    { v: 9.0, calc: () => mv(30) / 1e10, note: 'visible mass 30' },
    { v: 30.4, calc: () => mt(30) / 1e10, note: 'total mass 30' },
    { v: 30, calc: () => Math.round(209 * 209 * 30 / 4.3e-6 / 1e10), note: 'M from v = 209' },
    { v: 21, calc: () => Math.round((mt(30) - mv(30)) / 1e10), note: 'dark mass at 30' },
    { v: 70, calc: () => Math.round((1 - mv(30) / mt(30)) * 100), note: 'dark share %' },
    { v: 5.4, calc: () => 29.8 / Math.sqrt(30), note: 'Neptune speed' }
  ]
});
})();
