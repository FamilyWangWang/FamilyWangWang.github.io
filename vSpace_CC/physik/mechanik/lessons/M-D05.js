/* M-D05 · Planetenbahnen und keplersche Gesetze / 行星轨道与开普勒定律 / Planetary orbits and Kepler's laws */
Lab.lesson({
  id: 'M-D05',
  requires: ['sims/orbit.js', { src: 'sims/orbit3d.js', module: true }],
  sim: () => Sims.orbit3d({ mode: 'kepler', planet: 'earth' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'kepler', planet: 'earth', planets: ['earth'], speed: 1, reset: true, records: [], cols: ['planet', 'a', 'Ty', 'ka'], locked: ['mode', 'planet', 'speed', 'fire', 'record'] },
      text: {
        de: 'Um 1600 wertete Johannes Kepler die sehr genauen Beobachtungen von Tycho Brahe aus und fand drei Regeln für die Bahnen der Planeten – die [[keplergesetze|keplerschen Gesetze]]. Erst Newton konnte sie mit der Gravitation erklären.\n\nDie Simulation rechnet mit Newtons Gravitationsgesetz. Abstände misst man hier in der [[astronomische_einheit]] (AU): 1 AU = 150 Millionen km, der mittlere Abstand Erde–Sonne.',
        zh: '1600 年前后，开普勒分析了第谷·布拉赫极其精确的观测数据，找到了行星轨道的三条规律——[[keplergesetze]]。后来牛顿用万有引力解释了它们。\n\n这个模拟用牛顿的万有引力定律进行计算。距离用[[astronomische_einheit]]（AU）表示：1 AU = 1.5 亿 km，即地球到太阳的平均距离。',
        en: 'Around 1600 Johannes Kepler analysed Tycho Brahe\'s very precise observations and found three rules for the orbits of the planets – [[keplergesetze]]. Only Newton could explain them with gravitation.\n\nThe simulation calculates with Newton\'s law of gravitation. Distances are measured in the [[astronomische_einheit]] (AU): 1 AU = 150 million km, the mean Earth–Sun distance.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'planet', 'record'] },
      text: {
        de: 'Starte die Erde (Knopf unten oder Klick auf die Sonne) und lass sie **einmal ganz herum** laufen. Beobachte Abstand und Geschwindigkeit.',
        zh: '让地球开始运动（点击下面的按钮或者点击太阳），让它**完整地绕一圈**。观察距离和速度。',
        en: 'Start the Earth (button below or click the Sun) and let it go **once all the way round**. Watch the distance and the speed.'
      },
      goal: s => s.mode === 'kepler' && s.planet === 'earth' && s.Tm != null,
      done: {
        de: 'Ein Umlauf dauert **1,00 Jahr**. Der Abstand schwankt nur zwischen 0,983 AU (Anfang Januar) und 1,017 AU (Anfang Juli), die Geschwindigkeit zwischen 30,3 und 29,3 km/s. Die Erdbahn ist fast ein Kreis.',
        zh: '公转一周需要 **1.00 年**。距离只在 0.983 AU（一月初）和 1.017 AU（七月初）之间变化，速度在 30.3 和 29.3 km/s 之间变化。地球的轨道几乎是一个圆。',
        en: 'One orbit takes **1.00 year**. The distance only varies between 0.983 AU (early January) and 1.017 AU (early July), the speed between 30.3 and 29.3 km/s. The Earth\'s orbit is almost a circle.'
      }
    },
    {
      type: 'task',
      sim: { planet: 'halley', planets: ['earth', 'halley'], speed: 2, locked: ['mode', 'planet', 'record'] },
      text: {
        de: 'Ganz anders der **Halleysche Komet**. Starte ihn und beobachte einen ganzen Umlauf. Achte auf die farbigen Flächen: Jede gehört zu einem Zwölftel der Umlaufzeit.',
        zh: '**哈雷彗星**的情况完全不同。让它开始运动，观察完整的一圈。注意那些彩色的面：每一块对应十二分之一的周期。',
        en: '**Halley\'s Comet** is quite different. Start it and watch a whole orbit. Look at the coloured areas: each belongs to one twelfth of the period.'
      },
      goal: s => s.mode === 'kepler' && s.planet === 'halley' && s.Tm != null,
      done: {
        de: 'Die Bahn ist eine sehr langgestreckte [[ellipse]]. Im [[perihel]] (0,59 AU, innerhalb der Venusbahn) rast der Komet mit **54,5 km/s** an der Sonne vorbei, im [[aphel]] (35 AU, jenseits von Neptun) schleicht er mit **0,9 km/s**. Ein Umlauf dauert **75 Jahre**. Die schmalen langen und die breiten kurzen Flächen sind gleich groß.',
        zh: '轨道是一个非常扁长的[[ellipse]]。在[[perihel]]（0.59 AU，在金星轨道以内），彗星以 **54.5 km/s** 的速度飞掠太阳；在[[aphel]]（35 AU，在海王星之外），它只以 **0.9 km/s** 缓慢移动。公转一周需要 **75 年**。那些又窄又长的面和又宽又短的面面积相等。',
        en: 'The orbit is a very long [[ellipse]]. At [[perihel]] (0.59 AU, inside Venus\'s orbit) the comet races past the Sun at **54.5 km/s**; at [[aphel]] (35 AU, beyond Neptune) it creeps along at **0.9 km/s**. One orbit takes **75 years**. The narrow long areas and the wide short ones are equally large.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**1. keplersches Gesetz:** Jede Planetenbahn ist eine [[ellipse]]; in einem ihrer beiden Brennpunkte steht die Sonne.\n\n**2. keplersches Gesetz:** Die Verbindungslinie Sonne–Planet überstreicht in gleichen Zeiten gleich große Flächen. Darum ist ein Planet in Sonnennähe schneller als in Sonnenferne.\n\nNewton erklärte das so: In Sonnennähe ist die Gravitation stärker und beschleunigt den Planeten; auf dem Weg nach außen bremst sie ihn wieder ab.',
        zh: '**开普勒第一定律：**每个行星的轨道都是一个[[ellipse]]，太阳位于它的一个焦点上。\n\n**开普勒第二定律：**太阳和行星的连线在相等的时间内扫过相等的面积。所以行星在近日点附近比在远日点附近运动得快。\n\n牛顿是这样解释的：靠近太阳时引力更强，使行星加速；向外运动时引力又使它减速。',
        en: '**Kepler\'s 1st law:** every planetary orbit is an [[ellipse]], with the Sun at one of its two foci.\n\n**Kepler\'s 2nd law:** the line from the Sun to a planet sweeps out equal areas in equal times. That is why a planet is faster near the Sun than far from it.\n\nNewton explained it like this: near the Sun gravity is stronger and speeds the planet up; on the way out it slows it down again.'
      }
    },
    {
      type: 'predict',
      sim: { planet: 'mars', planets: ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'halley'], speed: 1, locked: ['mode', 'planet', 'speed', 'fire', 'record'] },
      text: {
        de: 'Der Mars ist im Mittel **1,52-mal** so weit von der Sonne entfernt wie die Erde. Wie lange dauert ein Marsjahr?',
        zh: '火星到太阳的平均距离是地球的 **1.52 倍**。火星上的一年有多长？',
        en: 'On average Mars is **1.52 times** as far from the Sun as the Earth. How long is a Martian year?'
      },
      options: [
        { de: 'Etwa 1,9 Erdjahre – länger als 1,52 Jahre', zh: '大约 1.9 个地球年——比 1.52 年更长', en: 'About 1.9 Earth years – longer than 1.52 years' },
        { de: 'Genau 1,52 Erdjahre', zh: '正好 1.52 个地球年', en: 'Exactly 1.52 Earth years' },
        { de: 'Ein Jahr wie auf der Erde', zh: '和地球一样，一年', en: 'One year, as on Earth' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { speed: 1, locked: ['mode'] },
      text: {
        de: 'Miss die Umlaufzeit von mindestens **vier** Himmelskörpern (jeweils einen ganzen Umlauf abwarten) und trage sie ein. Für Jupiter und den Kometen hilft der schnelle Zeitraffer.',
        zh: '测量至少**四个**天体的公转周期（每次都要等它绕完一整圈），并记录数据。测木星和彗星时可以用快速快进。',
        en: 'Measure the period of at least **four** bodies (wait for a whole orbit each time) and record them. For Jupiter and the comet the fast time-lapse helps.'
      },
      goal: s => new Set(s.records.map(r => r.planet)).size >= 4,
      done: {
        de: 'Merkur 0,241 a, Venus 0,615 a, Erde 1,00 a, Mars 1,88 a, Jupiter 11,87 a, Halley 75,10 a. Die Umlaufzeit wächst schneller als der Abstand – aber die letzte Zeile ist für alle gleich: **T² / a³ = 1,00 a²/AU³**.',
        zh: '水星 0.241 a，金星 0.615 a，地球 1.00 a，火星 1.88 a，木星 11.87 a，哈雷彗星 75.10 a。周期比距离增长得快——但最后一行对所有天体都相同：**T² / a³ = 1.00 a²/AU³**。',
        en: 'Mercury 0.241 a, Venus 0.615 a, Earth 1.00 a, Mars 1.88 a, Jupiter 11.87 a, Halley 75.10 a. The period grows faster than the distance – but the last row is the same for all: **T² / a³ = 1.00 a²/AU³**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**3. keplersches Gesetz:** Die Quadrate der Umlaufzeiten verhalten sich wie die Kuben der Bahngrößen a. Gemeint ist jeweils die [[grosse_halbachse]] (der halbe längste Durchmesser der Ellipse):\n\n<span class="formula">T² / a³ = konstant</span>\n\nFür eine Kreisbahn folgt es direkt aus der Gravitation: G · M · m / r² = m · (2π / T)² · r, also\n\n<span class="formula">T² / r³ = 4π² / (G · M)</span>\n\nDie Konstante hängt nur von der Masse des Zentralkörpers ab. So kann man aus Umlaufzeit und Bahnradius eines Mondes die Masse seines Planeten bestimmen – oder aus der Erdbahn die Masse der Sonne: 2,0 · 10³⁰ kg.',
        zh: '**开普勒第三定律：**行星公转周期的平方与轨道[[grosse_halbachse]]的立方成正比：\n\n<span class="formula">T² / a³ = 常量</span>\n\n对于圆轨道，这可以直接由万有引力推出：G · M · m / r² = m · (2π / T)² · r，所以\n\n<span class="formula">T² / r³ = 4π² / (G · M)</span>\n\n这个常量只与中心天体的质量有关。所以可以由卫星的周期和轨道半径求出行星的质量——或者由地球的轨道求出太阳的质量：2.0 × 10³⁰ kg。',
        en: '**Kepler\'s 3rd law:** the squares of the periods are proportional to the cubes of the orbit sizes a. In each case a is the [[grosse_halbachse]] (half the longest diameter of the ellipse):\n\n<span class="formula">T² / a³ = constant</span>\n\nFor a circular orbit it follows directly from gravitation: G · M · m / r² = m · (2π / T)² · r, so\n\n<span class="formula">T² / r³ = 4π² / (G · M)</span>\n\nThe constant depends only on the mass of the central body. So the period and orbit radius of a moon give the mass of its planet – or the Earth\'s orbit gives the mass of the Sun: 2.0 × 10³⁰ kg.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>1. Gesetz: Planetenbahnen sind Ellipsen, die Sonne steht in einem Brennpunkt.</li><li>2. Gesetz: gleiche Zeiten – gleiche Flächen; im [[perihel]] schnell, im [[aphel]] langsam.</li><li>3. Gesetz: **T² / a³** ist für alle Planeten einer Sonne gleich.</li><li>Alle drei Gesetze folgen aus Newtons Gravitationsgesetz.</li></ul>',
        zh: '**小结**\n\n<ul><li>第一定律：行星轨道是椭圆，太阳在一个焦点上。</li><li>第二定律：相等时间扫过相等面积；[[perihel]]附近快，[[aphel]]附近慢。</li><li>第三定律：绕同一个太阳运动的所有行星，**T² / a³** 都相同。</li><li>这三条定律都可以由牛顿的万有引力定律推出。</li></ul>',
        en: '**Summary**\n\n<ul><li>1st law: planetary orbits are ellipses with the Sun at one focus.</li><li>2nd law: equal times – equal areas; fast at [[perihel]], slow at [[aphel]].</li><li>3rd law: **T² / a³** is the same for all planets of one sun.</li><li>All three laws follow from Newton\'s law of gravitation.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann ist die Erde am schnellsten auf ihrer Bahn?', zh: '地球在轨道上什么时候运动得最快？', en: 'When is the Earth fastest on its orbit?' },
          options: [{ de: 'Anfang Januar, wenn sie der Sonne am nächsten ist', zh: '一月初，离太阳最近的时候', en: 'In early January, when it is closest to the Sun' }, { de: 'Anfang Juli', zh: '七月初', en: 'In early July' }, { de: 'Sie ist immer gleich schnell.', zh: '速度始终相同。', en: 'It is always equally fast.' }],
          answer: 0,
          explain: { de: 'Zweites Keplersches Gesetz: Die Verbindungslinie Sonne–Planet überstreicht in gleichen Zeiten gleiche Flächen. Nahe der Sonne muss die Erde deshalb schneller sein. Am nächsten ist sie Anfang Januar.', zh: '开普勒第二定律：太阳与行星的连线在相等的时间内扫过相等的面积。所以地球离太阳近时必须更快。地球在一月初离太阳最近。', en: 'Kepler\'s second law: the line from the Sun to the planet sweeps out equal areas in equal times. Near the Sun the Earth must therefore move faster. It is closest at the beginning of January.' }
        },
        {
          q: { de: 'Ein Planet hat a = 4 AU. Wie lange dauert sein Jahr?', zh: '一颗行星的 a = 4 AU。它的一年有多长？', en: 'A planet has a = 4 AU. How long is its year?' },
          options: [{ de: '8 Jahre', zh: '8 年', en: '8 years' }, { de: '4 Jahre', zh: '4 年', en: '4 years' }, { de: '16 Jahre', zh: '16 年', en: '16 years' }],
          answer: 0,
          explain: { de: 'T² = a³ = 64, also T = 8 Jahre.', zh: 'T² = a³ = 64，所以 T = 8 年。', en: 'T² = a³ = 64, so T = 8 years.' }
        },
        {
          q: { de: 'Wo steht die Sonne bei einer elliptischen Planetenbahn?', zh: '对于椭圆形的行星轨道，太阳在哪里？', en: 'Where is the Sun for an elliptical planetary orbit?' },
          options: [{ de: 'In einem Brennpunkt der Ellipse', zh: '在椭圆的一个焦点上', en: 'At one focus of the ellipse' }, { de: 'Genau im Mittelpunkt der Ellipse', zh: '正好在椭圆的中心', en: 'Exactly at the centre of the ellipse' }, { de: 'Auf der Ellipse selbst', zh: '在椭圆上', en: 'On the ellipse itself' }],
          answer: 0,
          explain: { de: 'Erstes Keplersches Gesetz: Die Planeten bewegen sich auf Ellipsen, in deren einem Brennpunkt die Sonne steht – nicht in der Mitte. Darum ändert sich der Abstand zur Sonne im Lauf eines Umlaufs.', zh: '开普勒第一定律：行星沿椭圆轨道运行，太阳位于椭圆的一个焦点上——而不是中心。所以行星绕行一周时，与太阳的距离会变化。', en: 'Kepler\'s first law: the planets move on ellipses with the Sun at one focus – not at the centre. That is why the distance to the Sun changes during an orbit.' }
        },
        {
          q: { de: 'Warum ist ein Komet in Sonnennähe viel schneller als weit draußen?', zh: '为什么彗星在太阳附近比在远处快得多？', en: 'Why is a comet much faster near the Sun than far out?' },
          options: [{ de: 'Die Gravitation hat ihn auf dem Weg nach innen beschleunigt.', zh: '它向内运动时被万有引力加速了。', en: 'Gravity has sped it up on its way in.' }, { de: 'Der Sonnenwind schiebt ihn an.', zh: '太阳风推动了它。', en: 'The solar wind pushes it.' }, { de: 'Er hat in Sonnennähe weniger Masse.', zh: '它在太阳附近质量变小。', en: 'It has less mass near the Sun.' }],
          answer: 0,
          explain: { de: 'Auf dem Weg zur Sonne zieht die Gravitation den Kometen in Bewegungsrichtung: Lageenergie wird in Bewegungsenergie umgewandelt, er wird schneller. Auf dem Rückweg bremst sie ihn wieder. Das ist dasselbe wie der Flächensatz.', zh: '在飞向太阳的途中，引力沿运动方向拉彗星：势能转化为动能，它越来越快。返回时引力又使它减速。这和开普勒第二定律（面积定律）说的是同一回事。', en: 'On the way towards the Sun, gravity pulls the comet in its direction of motion: potential energy is converted into kinetic energy, and it speeds up. On the way back gravity slows it down again. This is the same as the law of equal areas.' }
        }
      ]
    }
  ]
});
