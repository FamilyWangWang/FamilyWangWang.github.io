/* U-D07 · Wissen: Das expandierende Weltall / 膨胀的宇宙 / The expanding universe */
/* same raisin-cake model as mode 'hub' in sims/sky3d.js: positions in units of 10 Mpc, stretch s */
const HG = { A: [0, 0, 0], B: [2, 0, 0], C: [0, 0, -4] };
const hd = (a, b) => Math.hypot(...HG[a].map((v, i) => v - HG[b][i])) * 10;
const HL = 656, H0 = 70, MPC = 3.086e19, YR = 3.156e7;
Lab.deep({
  id: 'U-D07',
  lead: {
    de: 'Das Weltall dehnt sich aus: Der Raum zwischen weit voneinander entfernten Galaxien wächst. Deshalb entfernt sich eine Galaxie umso schneller, je weiter sie weg ist, und ihr Licht kommt **rotverschoben** bei uns an.',
    zh: '宇宙在膨胀：彼此相距遥远的星系之间，空间在不断增大。因此，星系离得越远，退行得越快，它发出的光到达我们时还发生了**红移**。',
    en: 'The universe is expanding: the space between galaxies far apart is growing. So the farther away a galaxy is, the faster it recedes, and its light reaches us **redshifted**.'
  },
  seen: {
    de: `Im Labor ist das Weltall ein Rosinenkuchen: Die Kugeln sind Galaxien. Am Anfang ist B 20 Mpc und C 40 Mpc von A entfernt (1 Mpc = 3,26 Millionen [[lichtjahr|Lichtjahre]]). Der Regler „Streckung“ vergrößert **alle** Abstände um denselben Faktor s.

Von Galaxie A aus hast du auf ×1,5 gestreckt:

<table><tr><th>Strecke</th><th>Start</th><th>bei ×1,5</th><th>Zunahme</th></tr><tr><td>A → B</td><td>20 Mpc</td><td>30 Mpc</td><td>10 Mpc</td></tr><tr><td>A → C</td><td>40 Mpc</td><td>60 Mpc</td><td>20 Mpc</td></tr></table>

C war doppelt so weit weg und hat in derselben Zeit doppelt so viel dazugewonnen. Im Diagramm (Zunahme Δd gegen Anfangsentfernung d₀) liegen alle Punkte auf einer Geraden: Δd = 0,5 · d₀.

Dann hast du dich auf B und auf C gestellt. Bei ×1,5 zeigt die Anzeige von B aus zum Beispiel B→C: 45 → 67 Mpc. Auch dort liegen alle Galaxien auf derselben Geraden. Mit „Fluchtbewegung zeigen“ siehst du Striche, die vom eigenen Standort weg zeigen und umso länger sind, je weiter die Galaxie entfernt ist.

Zum Schluss hast du das Licht verfolgt. Die rote Hα-Linie des Wasserstoffs hat im Labor die [[wellenlaenge|Wellenlänge]] 656 nm. Bei ×1,5 kommt sie mit 984 nm an (z = 0,5), bei ×2 mit 1312 nm (z = 1), also im Infraroten.`,
    zh: `在实验室里，宇宙是一个葡萄干蛋糕：小球是星系。开始时 B 距 A 20 Mpc，C 距 A 40 Mpc（1 Mpc = 326 万[[lichtjahr]]）。“拉伸”滑块把**所有**距离按同一个倍数 s 放大。

从星系 A 出发，你把空间拉伸到 ×1.5：

<table><tr><th>距离</th><th>开始时</th><th>×1.5 时</th><th>增加量</th></tr><tr><td>A → B</td><td>20 Mpc</td><td>30 Mpc</td><td>10 Mpc</td></tr><tr><td>A → C</td><td>40 Mpc</td><td>60 Mpc</td><td>20 Mpc</td></tr></table>

C 原来的距离是 B 的两倍，在同样的时间里增加量也是两倍。在图表（增加量 Δd 对初始距离 d₀）中，所有点都在一条直线上：Δd = 0.5 · d₀。

然后你站到了 B 和 C 上。例如在 ×1.5 时，从 B 看，读数显示 B→C：45 → 67 Mpc。在那里，所有星系同样落在这一条直线上。打开“显示退行运动”，可以看到一些短线从自己所在处向外指，星系越远，短线越长。

最后你追踪了光。氢的红色 Hα 谱线在实验室里的[[wellenlaenge]]是 656 nm。×1.5 时它以 984 nm 到达（z = 0.5），×2 时以 1312 nm 到达（z = 1），已经进入红外区。`,
    en: `In the lab the universe is a raisin cake: the balls are galaxies. At the start B is 20 Mpc and C is 40 Mpc from A (1 Mpc = 3.26 million [[lichtjahr|light years]]). The "stretch" slider enlarges **all** distances by the same factor s.

From galaxy A you stretched to ×1.5:

<table><tr><th>Distance</th><th>Start</th><th>At ×1.5</th><th>Increase</th></tr><tr><td>A → B</td><td>20 Mpc</td><td>30 Mpc</td><td>10 Mpc</td></tr><tr><td>A → C</td><td>40 Mpc</td><td>60 Mpc</td><td>20 Mpc</td></tr></table>

C was twice as far away and gained twice as much in the same time. In the diagram (increase Δd against initial distance d₀) all points lie on one straight line: Δd = 0.5 · d₀.

Then you stood on B and on C. At ×1.5, for example, the readout from B shows B→C: 45 → 67 Mpc. There too, all galaxies lie on the same line. With "Show recession" you see short strokes that point away from your own position and are longer the farther away the galaxy is.

Finally you followed the light. The red Hα line of hydrogen has the [[wellenlaenge|wavelength]] 656 nm in the laboratory. At ×1.5 it arrives with 984 nm (z = 0.5), at ×2 with 1312 nm (z = 1), that is, in the infrared.`
  },
  why: {
    de: `**Warum wächst die Zunahme mit der Entfernung?** Stell dir ein Gummiband mit Marken alle 10 cm vor. Du ziehst es auf die doppelte Länge. Jeder Abschnitt wird 10 cm länger. Zwischen dir und der ersten Marke liegt ein Abschnitt, zwischen dir und der vierten liegen vier. Also rückt die vierte Marke viermal so weit weg, in derselben Zeit. Sie ist viermal so schnell.

Allgemein: Ist eine Entfernung am Anfang d₀ und wird alles um den Faktor s gestreckt, so ist sie danach s · d₀. Die Zunahme ist (s − 1) · d₀, also proportional zu d₀.

**Warum gibt es kein Zentrum?** Der Faktor s gilt für jedes Paar von Galaxien, egal von wo du misst. Jeder Beobachter sieht die anderen fliehen und könnte sich für den Mittelpunkt halten. Keiner ist es.

**Warum wird das Licht rot?** Eine Lichtwelle ist lange unterwegs, manchmal Milliarden Jahre. Währenddessen wächst der Raum, und mit ihm die Abstände zwischen den Wellenbergen. Die Wellenlänge wächst um genau den Faktor, um den alle großen Abstände seit der Aussendung gewachsen sind. Sichtbares Licht verschiebt sich dabei zum roten Ende und darüber hinaus. Astronomen erkennen die [[rotverschiebung|Rotverschiebung]] an bekannten Spektrallinien, die an „falscher“ Stelle erscheinen.

**Modell und Wirklichkeit:** Ein Kuchen hat einen Rand und eine Mitte, auch die Kiste im Labor. Beim Weltall ist weder das eine noch das andere bekannt. Die Modellgalaxien ruhen im „Teig“; echte Galaxien bewegen sich zusätzlich selbst. Die nahe Andromeda-Galaxie kommt sogar auf uns zu. Außerdem verlief die Ausdehnung nicht immer gleich schnell. Das Labor zeigt nur, um welchen Faktor gestreckt wurde, nicht wie lange das gedauert hat. Den Wert von H₀ liefern Messungen am Himmel.`,
    zh: `**为什么增加量随距离增大？** 想象一根橡皮筋，每隔 10 cm 做一个记号。你把它拉到两倍长。每一段都长了 10 cm。你和第一个记号之间有一段，和第四个记号之间有四段。所以在同样的时间里，第四个记号远离的距离是第一个的四倍：它快四倍。

一般地说：如果开始时距离为 d₀，一切都按倍数 s 拉伸，之后距离就是 s · d₀。增加量是 (s − 1) · d₀，与 d₀ 成正比。

**为什么没有中心？** 倍数 s 对任意一对星系都成立，不管你从哪里测量。每个观察者都看到别的星系在逃离，都可能以为自己是中心。其实谁都不是。

**为什么光会变红？** 光波要走很久，有时要几十亿年。在这期间空间在增大，相邻波峰之间的距离也随之增大。波长增大的倍数，恰好等于自光发出以来所有大尺度距离增大的倍数。可见光因此向红端移动，甚至移出红端。天文学家根据已知的谱线出现在“错误”的位置来认出[[rotverschiebung]]。

**模型与现实：** 蛋糕有边缘，也有中间，实验室里的方框也是。宇宙则既没有发现边缘，也没有发现中心。模型里的星系在“面团”中静止；真实星系还有自己的运动。近邻的仙女座星系甚至正朝我们靠近。此外，膨胀的快慢并非一直相同。实验室只显示拉伸了多少倍，不显示用了多长时间。H₀ 的数值来自对天空的测量。`,
    en: `**Why does the increase grow with distance?** Imagine a rubber band with marks every 10 cm. You pull it to twice its length. Every section gets 10 cm longer. Between you and the first mark there is one section, between you and the fourth there are four. So in the same time the fourth mark moves four times as far away: it is four times as fast.

In general: if a distance is d₀ at the start and everything is stretched by the factor s, it is s · d₀ afterwards. The increase is (s − 1) · d₀, proportional to d₀.

**Why is there no centre?** The factor s holds for every pair of galaxies, wherever you measure from. Every observer sees the others fleeing and could think they are at the middle. None is.

**Why does light turn red?** A light wave travels for a long time, sometimes billions of years. Meanwhile space grows, and with it the distances between the wave crests. The wavelength grows by exactly the factor by which all large distances have grown since the light was emitted. Visible light thus shifts towards the red end and beyond. Astronomers recognise the [[rotverschiebung|redshift]] from known spectral lines that appear in the "wrong" place.

**Model and reality:** a cake has an edge and a middle, and so does the box in the lab. For the universe neither is known. The model galaxies are at rest in the "dough"; real galaxies also move on their own. The nearby Andromeda galaxy is even coming towards us. Nor has the expansion always been equally fast. The lab shows only by what factor space was stretched, not how long it took. The value of H₀ comes from measurements of the sky.`
  },
  formula: {
    intro: {
      de: 'Zwei Beziehungen reichen: das [[hubble_gesetz|Hubble-Gesetz]] für die Fluchtgeschwindigkeit und die Rotverschiebung für das Licht.',
      zh: '两个关系式就够了：退行速度用[[hubble_gesetz]]，光用红移。',
      en: 'Two relations are enough: the [[hubble_gesetz|Hubble law]] for the recession velocity and the redshift for light.'
    },
    eq: 'v = H₀ · d    z = Δλ/λ₀ = s − 1',
    read: {
      de: 'v gleich H null mal d. z gleich Delta Lambda durch Lambda null, gleich s minus eins.',
      zh: 'v 等于 H 零乘以 d。z 等于 Δλ 除以 λ 零，等于 s 减一。',
      en: 'v equals H nought times d. z equals delta lambda over lambda nought, equals s minus one.'
    },
    symbols: [
      ['v', { de: 'Fluchtgeschwindigkeit der Galaxie in km/s', zh: '星系的退行速度，单位 km/s', en: 'recession velocity of the galaxy in km/s' }],
      ['H₀', { de: 'Hubble-Konstante (heutiger Wert), etwa 70 km/s pro Mpc', zh: '哈勃常数（今天的值），约 70 km/s 每 Mpc', en: 'Hubble constant (today\'s value), about 70 km/s per Mpc' }],
      ['d', { de: 'heutige Entfernung der Galaxie in Mpc', zh: '星系今天的距离，单位 Mpc', en: 'present distance of the galaxy in Mpc' }],
      ['λ₀, Δλ', { de: 'ausgesandte Wellenlänge und ihre Zunahme, in nm', zh: '发出时的波长及其增加量，单位 nm', en: 'emitted wavelength and its increase, in nm' }],
      ['s', { de: 'Faktor, um den die Abstände seit der Aussendung gewachsen sind', zh: '自光发出以来距离增大的倍数', en: 'factor by which distances have grown since emission' }],
      ['z', { de: 'Rotverschiebung, ohne Einheit', zh: '红移，无单位', en: 'redshift, no unit' }]
    ],
    example: {
      de: `**Galaxie in 40 Mpc Entfernung:** v = 70 · 40 km/s = 2800 km/s. In 100 Mpc Entfernung sind es 7000 km/s.

**Hα bei s = 1,5:** λ = 1,5 · 656 nm = 984 nm. Δλ = 984 nm − 656 nm = 328 nm, also z = 328 / 656 = 0,5.

**Alter grob:** Hätte sich jede Galaxie immer mit ihrer heutigen Geschwindigkeit entfernt, wären alle vor der Zeit d/v = 1/H₀ beisammen gewesen. 1 Mpc = 3,09 · 10¹⁹ km, also 1/H₀ = 3,09 · 10¹⁹ km : 70 km/s ≈ 4,4 · 10¹⁷ s ≈ 14 Milliarden Jahre.`,
      zh: `**距离 40 Mpc 的星系：** v = 70 × 40 km/s = 2800 km/s。距离 100 Mpc 时则是 7000 km/s。

**s = 1.5 时的 Hα：** λ = 1.5 × 656 nm = 984 nm。Δλ = 984 nm − 656 nm = 328 nm，所以 z = 328 / 656 = 0.5。

**粗略估计年龄：** 假如每个星系一直以今天的速度远离，那么在 d/v = 1/H₀ 这么久以前，它们都在一起。1 Mpc = 3.09 × 10¹⁹ km，所以 1/H₀ = 3.09 × 10¹⁹ km ÷ 70 km/s ≈ 4.4 × 10¹⁷ s ≈ 140 亿年。`,
      en: `**A galaxy 40 Mpc away:** v = 70 · 40 km/s = 2800 km/s. At 100 Mpc it is 7000 km/s.

**Hα at s = 1.5:** λ = 1.5 · 656 nm = 984 nm. Δλ = 984 nm − 656 nm = 328 nm, so z = 328 / 656 = 0.5.

**Rough age:** if every galaxy had always receded at its present speed, all would have been together a time d/v = 1/H₀ ago. 1 Mpc = 3.09 · 10¹⁹ km, so 1/H₀ = 3.09 · 10¹⁹ km : 70 km/s ≈ 4.4 · 10¹⁷ s ≈ 14 billion years.`
    },
    deeper: {
      de: `Für kleine Rotverschiebungen (z viel kleiner als 1) gilt näherungsweise v ≈ c · z mit der Lichtgeschwindigkeit c ≈ 300 000 km/s. Beispiel: z = 0,01 ergibt v ≈ 3000 km/s und damit d = v / H₀ ≈ 43 Mpc.

Bei großen z gilt diese Näherung nicht mehr. Dann braucht man ein Modell dafür, wie sich die Ausdehnung im Lauf der Zeit verändert hat.`,
      zh: `红移很小时（z 远小于 1），近似地有 v ≈ c · z，其中光速 c ≈ 30 万 km/s。例如 z = 0.01 给出 v ≈ 3000 km/s，于是 d = v / H₀ ≈ 43 Mpc。

z 很大时这个近似不再成立。那时需要一个描述膨胀快慢如何随时间变化的模型。`,
      en: `For small redshifts (z much smaller than 1) we have approximately v ≈ c · z with the speed of light c ≈ 300,000 km/s. Example: z = 0.01 gives v ≈ 3000 km/s and hence d = v / H₀ ≈ 43 Mpc.

For large z this approximation no longer holds. Then you need a model of how the expansion has changed over time.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Alle Galaxien fliehen von uns, also sind wir im Zentrum.“', zh: '“所有星系都在远离我们，所以我们在中心。”', en: '"All galaxies flee from us, so we are at the centre."' },
      fix: {
        de: 'Nein. Von B und C aus sah es im Labor genauso aus. Bei gleichmäßiger Streckung sieht jeder Beobachter dieses Bild.',
        zh: '不对。在实验室里，从 B 和 C 看也是一样。只要拉伸是均匀的，每个观察者看到的都是这幅景象。',
        en: 'No. In the lab it looked just the same from B and C. With a uniform stretch every observer sees this picture.'
      }
    },
    {
      claim: { de: '„Mit dem Raum wachsen auch die Galaxien, die Erde und wir selbst.“', zh: '“随着空间膨胀，星系、地球和我们自己也在变大。”', en: '"As space grows, the galaxies, the Earth and we ourselves grow too."' },
      fix: {
        de: 'Nein. Atome, Menschen, das Sonnensystem und Galaxien werden durch elektrische Kräfte oder durch [[gravitation|Gravitation]] zusammengehalten und behalten ihre Größe. Die Ausdehnung zeigt sich erst zwischen weit entfernten Galaxiengruppen und -haufen.',
        zh: '不对。原子、人、太阳系和星系分别由电的作用力或[[gravitation]]束缚在一起，大小保持不变。只有在相距遥远的星系群和星系团之间，膨胀才显现出来。',
        en: 'No. Atoms, people, the Solar System and galaxies are held together by electric forces or by [[gravitation]] and keep their size. The expansion shows up only between distant groups and clusters of galaxies.'
      }
    },
    {
      claim: { de: '„Die Rotverschiebung heißt, dass ferne Galaxien rot leuchten.“', zh: '“红移就是说遥远的星系发红光。”', en: '"Redshift means that distant galaxies glow red."' },
      fix: {
        de: 'Nein. Jede Wellenlänge wird um denselben Faktor länger, nicht nur rotes Licht. Aus Ultraviolett kann so sichtbares Licht werden, aus sichtbarem Infrarot. Gemessen wird die Verschiebung an Spektrallinien.',
        zh: '不对。每一种波长都按同一倍数变长，不只是红光。紫外光可能变成可见光，可见光可能变成红外光。红移是靠谱线的移动测出来的。',
        en: 'No. Every wavelength gets longer by the same factor, not just red light. Ultraviolet can thus become visible light, and visible light infrared. The shift is measured on spectral lines.'
      }
    },
    {
      claim: { de: '„Die Galaxien fliegen nach einer Explosion in einen schon vorhandenen leeren Raum hinaus.“', zh: '“星系是在一场爆炸后飞进原本就存在的空荡空间。”', en: '"After an explosion the galaxies fly out into empty space that was already there."' },
      fix: {
        de: 'Nein. Nach dem heutigen Modell gab es keinen Explosionsort: Der Raum selbst dehnt sich überall aus. Eine Explosion hätte eine Mitte, die Ausdehnung hat keine.',
        zh: '不对。按照今天的模型，并没有一个爆炸地点：是空间本身处处在膨胀。爆炸会有中心，而这种膨胀没有。',
        en: 'No. In today\'s model there was no place of explosion: space itself expands everywhere. An explosion would have a centre, the expansion has none.'
      }
    }
  ],
  life: {
    de: `**Karten des Weltalls:** Aus der Rotverschiebung schätzen Astronomen die Entfernung ferner Galaxien und bauen daraus dreidimensionale Karten.

**Infrarot-Teleskope:** Das Licht sehr ferner Galaxien wird weit ins Infrarote gestreckt. Das James-Webb-Teleskop ist deshalb vor allem für Infrarot gebaut.

**Echo des Anfangs:** Die kosmische Hintergrundstrahlung war beim Aussenden sichtbares und infrarotes Licht. Sie wurde seither etwa 1100-fach gestreckt und kommt heute als Mikrowellen an.

Licht wird unterwegs nicht nur gestreckt, sondern kann durch die Gravitation auch abgelenkt werden. Davon handelt die nächste Lektion „Gravitationslinsen und Einsteinringe“.`,
    zh: `**宇宙地图：** 天文学家根据红移估算遥远星系的距离，并由此绘制三维地图。

**红外望远镜：** 非常遥远的星系发出的光被大大拉伸到红外区。因此韦布望远镜主要是为观测红外光而建造的。

**起点的回声：** 宇宙微波背景辐射在发出时是可见光和红外光。此后它被拉伸了约 1100 倍，今天以微波的形式到达。

光在途中不仅会被拉伸，还可能被引力弯曲。这就是下一课“引力透镜与爱因斯坦环”的内容。`,
    en: `**Maps of the universe:** from the redshift astronomers estimate the distance of far galaxies and build three-dimensional maps from it.

**Infrared telescopes:** the light of very distant galaxies is stretched far into the infrared. That is why the James Webb telescope is built mainly for infrared.

**Echo of the beginning:** when it was emitted, the cosmic microwave background was visible and infrared light. Since then it has been stretched about 1100-fold and arrives today as microwaves.

Light can not only be stretched on its way but also deflected by gravity. That is the topic of the next lesson, "Gravitational lenses and Einstein rings".`
  },
  quiz: [
    {
      q: { de: 'Eine Galaxie entfernt sich allein durch die Expansion mit 3500 km/s. Wie weit ist sie nach dem Hubble-Gesetz mit H₀ = 70 km/s pro Mpc entfernt?', zh: '某星系仅因膨胀而以 3500 km/s 远离。按哈勃定律，取 H₀ = 70 km/s 每 Mpc，它有多远？', en: 'A galaxy recedes at 3500 km/s due to the expansion alone. How far away is it by the Hubble law with H₀ = 70 km/s per Mpc?' },
      options: [
        { de: '50 Mpc', zh: '50 Mpc', en: '50 Mpc' },
        { de: '3430 Mpc', zh: '3430 Mpc', en: '3430 Mpc' },
        { de: '245 000 Mpc', zh: '245 000 Mpc', en: '245,000 Mpc' }
      ],
      answer: 0,
      explain: { de: 'd = v / H₀ = 3500 / 70 Mpc = 50 Mpc.', zh: 'd = v / H₀ = 3500 / 70 Mpc = 50 Mpc。', en: 'd = v / H₀ = 3500 / 70 Mpc = 50 Mpc.' }
    },
    {
      q: { de: 'Eine Spektrallinie hat im Labor 500 nm und kommt von einer Galaxie mit 600 nm an. Die Verschiebung stammt allein von der Expansion. Um welchen Faktor sind die großen Abstände seit der Aussendung gewachsen?', zh: '一条谱线在实验室里是 500 nm，来自某星系时为 600 nm。移动完全由膨胀引起。自光发出以来，大尺度距离增大到原来的几倍？', en: 'A spectral line is at 500 nm in the laboratory and arrives from a galaxy at 600 nm. The shift is due to the expansion alone. By what factor have large distances grown since the light was emitted?' },
      options: [
        { de: '1,2', zh: '1.2', en: '1.2' },
        { de: '0,2', zh: '0.2', en: '0.2' },
        { de: '100', zh: '100', en: '100' }
      ],
      answer: 0,
      explain: { de: 's = 600 / 500 = 1,2. Die Rotverschiebung ist z = s − 1 = 0,2.', zh: 's = 600 / 500 = 1.2。红移 z = s − 1 = 0.2。', en: 's = 600 / 500 = 1.2. The redshift is z = s − 1 = 0.2.' }
    },
    {
      q: { de: 'Im Modell ist eine Galaxie beim Start 60 Mpc von deinem Standort entfernt. Du streckst auf ×1,5. Um wie viel wächst der Abstand?', zh: '模型中某星系开始时距你 60 Mpc。你把空间拉伸到 ×1.5。距离增加了多少？', en: 'In the model a galaxy is 60 Mpc from your position at the start. You stretch to ×1.5. By how much does the distance grow?' },
      options: [
        { de: 'um 30 Mpc', zh: '30 Mpc', en: 'by 30 Mpc' },
        { de: 'um 90 Mpc', zh: '90 Mpc', en: 'by 90 Mpc' },
        { de: 'um 10 Mpc, wie bei jeder Galaxie', zh: '10 Mpc，和任何星系一样', en: 'by 10 Mpc, as for every galaxy' }
      ],
      answer: 0,
      explain: { de: 'Δd = (1,5 − 1) · 60 Mpc = 30 Mpc. 90 Mpc ist der neue Abstand, nicht die Zunahme.', zh: 'Δd = (1.5 − 1) × 60 Mpc = 30 Mpc。90 Mpc 是新的距离，不是增加量。', en: 'Δd = (1.5 − 1) · 60 Mpc = 30 Mpc. 90 Mpc is the new distance, not the increase.' }
    }
  ],
  ledger: [
    { v: 3.26, calc: () => 3.086e22 / 9.461e15 / 1e6, note: 'million light years per Mpc' },
    { v: 20, calc: () => hd('A', 'B'), note: 'A–B at start' },
    { v: 40, calc: () => hd('A', 'C'), note: 'A–C at start' },
    { v: 30, calc: () => hd('A', 'B') * 1.5, note: 'A–B at x1.5' },
    { v: 60, calc: () => hd('A', 'C') * 1.5, note: 'A–C at x1.5' },
    { v: 10, calc: () => hd('A', 'B') * 0.5, note: 'increase A–B' },
    { v: 45, calc: () => Math.round(hd('B', 'C')), note: 'B–C at start, sim readout' },
    { v: 67, calc: () => Math.round(hd('B', 'C') * 1.5), note: 'B–C at x1.5, sim readout' },
    { v: 984, calc: () => HL * 1.5, note: 'Hα at x1.5' },
    { v: 1312, calc: () => HL * 2, note: 'Hα at x2' },
    { v: 328, calc: () => HL * 1.5 - HL, note: 'Δλ at x1.5' },
    { v: 0.5, calc: () => 1.5 - 1, note: 'z at x1.5' },
    { v: 2800, calc: () => H0 * 40, note: 'v at 40 Mpc' },
    { v: 7000, calc: () => H0 * 100, note: 'v at 100 Mpc' },
    { v: 4.4, calc: () => MPC / H0 / 1e17, note: '1/H0 in 1e17 s' },
    { v: 14, calc: () => Math.round(MPC / H0 / YR / 1e9), note: '1/H0 in billion years' },
    { v: 43, calc: () => Math.round(3000 / H0), note: 'd for z = 0.01' },
    { v: 3000, calc: () => 0.01 * 3e5, note: 'v = c z' }
  ]
});
