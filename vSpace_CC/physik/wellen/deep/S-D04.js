/* S-D04 · Wissen: Der Dopplereffekt / 多普勒效应 / The Doppler effect */
Lab.deep({
  id: 'S-D04',
  lead: {
    de: 'Bewegt sich eine Schallquelle auf dich zu, kommen ihre Wellenberge in kürzeren Abständen an: Du hörst eine höhere [[frequenz]]. Entfernt sie sich, ist die Frequenz niedriger. Das ist der [[dopplereffekt]] – die Quelle selbst schwingt dabei ganz unverändert.',
    zh: '声源朝你运动时，它发出的波峰到达的时间间隔变短：你听到的[[frequenz]]变高。声源远离时，频率变低。这就是[[dopplereffekt]]——声源本身的振动一点也没有改变。',
    en: 'When a sound source moves towards you, its crests arrive at shorter intervals: you hear a higher [[frequenz]]. When it moves away, the frequency is lower. This is the [[dopplereffekt]] – the source itself keeps vibrating exactly as before.'
  },
  seen: {
    de: `In der Wellenwanne erzeugt ein Tauchkörper 2 Wellenberge pro Sekunde (f = 2 Hz). Sie laufen mit c = 10 cm/s, also beträgt die [[wellenlaenge]] λ = 5 cm. Zwei Beobachter rechts („vorn“) und links („hinten“) zählen die ankommenden Berge.

Zuerst **stand die Quelle still** (v = 0): Die Berge waren Kreise um denselben Mittelpunkt, überall 5 cm voneinander entfernt, und beide Beobachter maßen 2 Hz. Beim Beobachter vorn erschien die Zahl später, weil die Quelle links in der Wanne steht und die Wellen bis zu ihm länger unterwegs sind.

Dann **fuhr die Quelle nach rechts**. Die Kreise hatten nun verschiedene Mittelpunkte: vorn gedrängt, hinten auseinandergezogen. Du hast die Werte eingetragen (λ′ ist der Abstand der Berge, f′ die gezählte Frequenz):

<table><tr><th>v</th><th>λ′ vorn</th><th>f′ vorn</th><th>λ′ hinten</th><th>f′ hinten</th></tr><tr><td>6 cm/s</td><td>2 cm</td><td>5 Hz</td><td>8 cm</td><td>1,25 Hz</td></tr><tr><td>3 cm/s</td><td>3,5 cm</td><td>2,86 Hz</td><td>6,5 cm</td><td>1,54 Hz</td></tr></table>

Zum Schluss war die Quelle mit 13 cm/s **schneller als die Wellen**. Sie lief ihren eigenen Wellen davon, und hinter ihr entstand ein keilförmiger Rand: der [[machkegel]], in der flachen Wanne ein „V“.`,
    zh: `在水波槽里，一个振子每秒产生 2 个波峰（f = 2 Hz）。水波以 c = 10 cm/s 传播，所以[[wellenlaenge]] λ = 5 cm。右边（“前方”）和左边（“后方”）各有一个观察者在数到达的波峰。

起初**波源静止不动**（v = 0）：波峰是同一个圆心的圆，处处相距 5 cm，两个观察者测到的都是 2 Hz。前方观察者的读数出现得晚一些，因为波源停在水槽左侧，水波传到前方要走更久。

然后**波源向右运动**。这时各个圆的圆心不再相同：前方挤在一起，后方拉得很开。你记录了这些数据（λ′ 是波峰间距，f′ 是数到的频率）：

<table><tr><th>v</th><th>前方 λ′</th><th>前方 f′</th><th>后方 λ′</th><th>后方 f′</th></tr><tr><td>6 cm/s</td><td>2 cm</td><td>5 Hz</td><td>8 cm</td><td>1.25 Hz</td></tr><tr><td>3 cm/s</td><td>3.5 cm</td><td>2.86 Hz</td><td>6.5 cm</td><td>1.54 Hz</td></tr></table>

最后波源以 13 cm/s 运动，**比水波还快**。它跑在自己发出的波前面，身后形成一个楔形的边界：[[machkegel]]，在平的水槽里看上去是一个“V”形。`,
    en: `In the ripple tank a dipper makes 2 crests per second (f = 2 Hz). They travel at c = 10 cm/s, so the [[wellenlaenge]] is λ = 5 cm. Two observers, on the right ("in front") and on the left ("behind"), count the arriving crests.

First the **source stood still** (v = 0): the crests were circles around the same centre, 5 cm apart everywhere, and both observers measured 2 Hz. The reading of the observer in front appeared later, because the source sits on the left of the tank and the waves take longer to get to that observer.

Then the **source moved to the right**. Now the circles had different centres: crowded in front, stretched apart behind. You recorded the values (λ′ is the distance between crests, f′ the counted frequency):

<table><tr><th>v</th><th>λ′ in front</th><th>f′ in front</th><th>λ′ behind</th><th>f′ behind</th></tr><tr><td>6 cm/s</td><td>2 cm</td><td>5 Hz</td><td>8 cm</td><td>1.25 Hz</td></tr><tr><td>3 cm/s</td><td>3.5 cm</td><td>2.86 Hz</td><td>6.5 cm</td><td>1.54 Hz</td></tr></table>

At the end the source moved at 13 cm/s, **faster than the waves**. It ran ahead of its own waves, and a wedge-shaped edge formed behind it: the [[machkegel]], a "V" in the flat tank.`
  },
  why: {
    de: `Entscheidend ist: Ist ein Wellenberg erst einmal ausgesendet, gehört er dem Wasser. Er breitet sich mit c = 10 cm/s als Kreis um den Ort aus, **an dem er entstanden ist** – egal, was die Quelle danach tut. Die Bewegung der Quelle ändert also nicht die Wellengeschwindigkeit, sondern nur die Startorte der Kreise.

Zwischen zwei Bergen vergeht T = 0,5 s. In dieser Zeit läuft der erste Berg 5 cm weit. Die Quelle fährt ihm bei v = 6 cm/s aber 3 cm hinterher und startet dort den nächsten. Vorn bleiben nur 5 cm − 3 cm = 2 cm Abstand, hinten sind es 5 cm + 3 cm = 8 cm. Weil alle Berge gleich schnell laufen, kommen dicht liegende Berge oft an, weit auseinanderliegende selten.

Ein Vergleich: Du wirfst beim Gehen jede Sekunde einen Ball zu einem Freund, alle Bälle fliegen gleich schnell. Gehst du auf den Freund zu, hat jeder neue Ball einen kürzeren Weg als der vorige, und die Bälle treffen in kürzeren Abständen als einer Sekunde ein.

Bewegt sich stattdessen der **Beobachter**, bleiben die Kreise unverändert. Läuft er aber genau auf die ruhende Quelle zu, trifft er pro Sekunde mehr Berge; läuft er von ihr weg (langsamer als die Wellen), weniger. Dann gilt f′ = f · (c ± u) / c, mit u als Geschwindigkeit des Beobachters.

Ist die Quelle schneller als die Wellen, kann kein Berg sie überholen. Alle Kreise bleiben zurück, und ihre gemeinsame Einhüllende ist der Kegel.`,
    zh: `关键在于：波峰一旦发出，就“交给”水了。它以 c = 10 cm/s 作为圆向外扩展，圆心是**它产生的那个位置**——不管波源之后做什么。所以波源的运动并不改变波速，只改变各个圆的起点。

相邻两个波峰之间经过 T = 0.5 s。在这段时间里，第一个波峰走了 5 cm。当 v = 6 cm/s 时，波源却跟着它走了 3 cm，在那里发出下一个波峰。于是前方只剩 5 cm − 3 cm = 2 cm 的间距，后方则是 5 cm + 3 cm = 8 cm。由于所有波峰跑得一样快，挨得近的波峰到达得频繁，离得远的到达得稀疏。

打个比方：你一边走一边每秒向朋友扔一个球，所有球飞得一样快。如果你朝朋友走去，每个新球要飞的路程都比前一个短，球到达的时间间隔就小于一秒。

如果运动的是**观察者**，这些圆本身不变。但观察者正对着静止的波源走去，每秒碰到的波峰就更多；背离波源走开（比波慢），碰到的就更少。这时 f′ = f · (c ± u) / c，其中 u 是观察者的速度。

波源比波快时，没有任何波峰能超过它。所有的圆都落在后面，它们共同的包络线就是那个锥面。`,
    en: `The key point: once a crest has been sent out, it belongs to the water. It spreads at c = 10 cm/s as a circle around the place **where it was made** – whatever the source does afterwards. So the motion of the source does not change the wave speed, only the starting points of the circles.

Between two crests T = 0.5 s passes. In this time the first crest travels 5 cm. At v = 6 cm/s, however, the source follows it for 3 cm and starts the next one there. In front only 5 cm − 3 cm = 2 cm of spacing remain, behind it is 5 cm + 3 cm = 8 cm. Since all crests travel equally fast, closely spaced crests arrive often and widely spaced ones rarely.

A comparison: while walking, you throw a ball to a friend every second, and all balls fly equally fast. If you walk towards the friend, each new ball has a shorter way than the one before, and the balls arrive less than a second apart.

If the **observer** moves instead, the circles stay as they are. But an observer walking straight towards the resting source meets more crests per second, and one walking away from it (more slowly than the waves) meets fewer. Then f′ = f · (c ± u) / c, where u is the speed of the observer.

If the source is faster than the waves, no crest can overtake it. All circles fall behind, and their common envelope is the cone.`
  },
  formula: {
    intro: {
      de: 'Für eine bewegte Quelle und einen ruhenden Beobachter (Medium in Ruhe, Bewegung genau auf ihn zu oder von ihm weg, v kleiner als c) folgt aus λ′ = (c ∓ v) / f und f′ = c / λ′:',
      zh: '对于运动的波源和静止的观察者（介质静止，波源正对着他靠近或远离，v 小于 c），由 λ′ = (c ∓ v) / f 和 f′ = c / λ′ 得到：',
      en: 'For a moving source and an observer at rest (medium at rest, motion straight towards or away, v less than c), λ′ = (c ∓ v) / f and f′ = c / λ′ give:'
    },
    eq: 'f′ = f · c / (c ∓ v)',
    read: {
      de: 'f Strich gleich f mal c durch c minus v beim Näherkommen, durch c plus v beim Entfernen.',
      zh: 'f 撇等于 f 乘以 c，靠近时除以 c 减 v，远离时除以 c 加 v。',
      en: 'f prime equals f times c over c minus v when approaching, over c plus v when receding.'
    },
    symbols: [
      ['f′', { de: 'wahrgenommene Frequenz (Hz)', zh: '接收到的频率（Hz）', en: 'received frequency (Hz)' }],
      ['f', { de: 'Frequenz der Quelle (Hz)', zh: '波源的频率（Hz）', en: 'frequency of the source (Hz)' }],
      ['c', { de: 'Geschwindigkeit der Welle im Medium (cm/s oder m/s)', zh: '波在介质中的速度（cm/s 或 m/s）', en: 'speed of the wave in the medium (cm/s or m/s)' }],
      ['v', { de: 'Geschwindigkeit der Quelle (gleiche Einheit wie c)', zh: '波源的速度（单位与 c 相同）', en: 'speed of the source (same unit as c)' }]
    ],
    example: {
      de: `Dein Versuch mit v = 6 cm/s:

Vorn: f′ = 2 Hz · 10 / (10 − 6) = 2 Hz · 10 / 4 = **5 Hz**.

Hinten: f′ = 2 Hz · 10 / (10 + 6) = 2 Hz · 10 / 16 = **1,25 Hz**.

Probe über die Wellenlänge: vorn λ′ = c / f′ = 10 cm/s : 5 Hz = 2 cm – genau wie in der Tabelle.

Beachte: Vorn steigt die Frequenz um 3 Hz, hinten sinkt sie nur um 0,75 Hz. Die beiden Änderungen sind nicht gleich groß.`,
      zh: `你在 v = 6 cm/s 时的实验：

前方：f′ = 2 Hz × 10 / (10 − 6) = 2 Hz × 10 / 4 = **5 Hz**。

后方：f′ = 2 Hz × 10 / (10 + 6) = 2 Hz × 10 / 16 = **1.25 Hz**。

用波长检验：前方 λ′ = c / f′ = 10 cm/s ÷ 5 Hz = 2 cm——和表格里一致。

注意：前方频率升高了 3 Hz，后方只降低了 0.75 Hz。两个变化量并不相等。`,
      en: `Your experiment with v = 6 cm/s:

In front: f′ = 2 Hz × 10 / (10 − 6) = 2 Hz × 10 / 4 = **5 Hz**.

Behind: f′ = 2 Hz × 10 / (10 + 6) = 2 Hz × 10 / 16 = **1.25 Hz**.

Check with the wavelength: in front λ′ = c / f′ = 10 cm/s ÷ 5 Hz = 2 cm – just as in the table.

Note: in front the frequency rises by 3 Hz, behind it falls by only 0.75 Hz. The two changes are not equally large.`
    },
    deeper: {
      de: 'Der Machkegel: In der Zeit t kommt die Quelle um v · t voran, der Berg, den sie am Anfang ausgesendet hat, hat dann den Radius c · t. Die Tangente von der Quelle an diesen Kreis bildet ein rechtwinkliges Dreieck, deshalb gilt sin α = c · t / (v · t) = c / v. α ist der halbe Öffnungswinkel. Bei 13 cm/s ist sin α = 10 / 13, also α ≈ 50,3°. Je schneller die Quelle, desto spitzer der Kegel.',
      zh: '马赫锥：在时间 t 内，波源前进了 v · t，而它起初发出的波峰此时半径为 c · t。从波源向这个圆作切线，得到一个直角三角形，所以 sin α = c · t / (v · t) = c / v。α 是锥的半顶角。在 13 cm/s 时 sin α = 10 / 13，即 α ≈ 50.3°。波源越快，锥越尖。',
      en: 'The Mach cone: in a time t the source moves on by v · t, and the crest it sent out at the start then has the radius c · t. The tangent from the source to this circle makes a right-angled triangle, so sin α = c · t / (v · t) = c / v. α is half the opening angle. At 13 cm/s, sin α = 10 / 13, so α ≈ 50.3°. The faster the source, the sharper the cone.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Sirene ändert beim Vorbeifahren ihren Ton.“', zh: '“救护车开过去时，警笛改变了自己的音调。”', en: '"The siren changes its tone as it drives past."' },
      fix: {
        de: 'Die Sirene sendet die ganze Zeit dasselbe aus. Nur die Abstände der Wellenberge, die bei dir ankommen, sind vorn kürzer und hinten länger. Wer im Krankenwagen mitfährt, hört keine Änderung durch den Dopplereffekt.',
        zh: '警笛自始至终发出的声音都一样。只是传到你那里的波峰间距，在车前方较短、在车后方较长。坐在救护车里的人听不到多普勒效应造成的变化。',
        en: 'The siren sends out the same thing all the time. Only the spacing of the crests reaching you is shorter in front and longer behind. Someone riding in the ambulance hears no change from the Doppler effect.'
      }
    },
    {
      claim: { de: '„Die bewegte Quelle schiebt die Wellen an, sodass sie schneller laufen.“', zh: '“运动的波源推了波一把，使波跑得更快。”', en: '"The moving source pushes the waves, so they travel faster."' },
      fix: {
        de: 'Die Wellengeschwindigkeit bestimmt das Medium, hier das Wasser: c = 10 cm/s, egal wie schnell die Quelle ist. Die Quelle ändert nur die Wellenlänge, und deshalb ändert sich die Frequenz beim Beobachter.',
        zh: '波速由介质决定，这里是水：c = 10 cm/s，与波源多快无关。波源改变的只是波长，因此观察者那里的频率才改变。',
        en: 'The wave speed is set by the medium, here water: c = 10 cm/s, however fast the source is. The source only changes the wavelength, and that is why the frequency at the observer changes.'
      }
    },
    {
      claim: { de: '„Je näher das Fahrzeug kommt, desto höher wird der Ton immer weiter.“', zh: '“车离得越近，音调就越来越高。”', en: '"The closer the vehicle comes, the higher and higher the tone gets."' },
      fix: {
        de: 'Näher kommen macht den Ton vor allem lauter. Fährt das Fahrzeug mit gleichbleibender Geschwindigkeit genau auf dich zu, bleibt f′ konstant. Fährt es knapp an dir vorbei, sinkt der Ton beim Vorbeifahren rasch vom höheren zum tieferen Wert.',
        zh: '靠近主要让声音变响。如果车以不变的速度正对着你开来，f′ 保持不变。如果它从你身旁很近处开过，音调会在经过的瞬间迅速从较高值降到较低值。',
        en: 'Coming closer mainly makes the sound louder. If the vehicle drives straight at you at constant speed, f′ stays constant. If it passes close by you, the tone drops quickly from the higher to the lower value as it goes past.'
      }
    },
    {
      claim: { de: '„Der Überschallknall entsteht nur einmal, beim Durchbrechen der Schallmauer.“', zh: '“音爆只在突破音障的那一刻产生一次。”', en: '"The sonic boom happens only once, when the sound barrier is broken."' },
      fix: {
        de: 'Solange ein Flugzeug schneller als der Schall fliegt, zieht es seinen Machkegel mit sich. Wo der Kegel am Boden ankommt, hört man den Knall.',
        zh: '只要飞机飞得比声音快，它就一直拖着自己的马赫锥。锥面扫到地面的哪里，哪里就听到轰响。',
        en: 'As long as a plane flies faster than sound, it drags its Mach cone along. Wherever the cone reaches the ground, the bang is heard.'
      }
    }
  ],
  life: {
    de: `**Martinshorn:** Ein Horn mit 700 Hz an einem Krankenwagen mit 25 m/s (Schall c = 343 m/s, windstill) klingt für dich, wenn du stillstehst und der Wagen genau auf dich zufährt, wie 700 Hz · 343 / 318 ≈ 755 Hz, danach wie 700 Hz · 343 / 368 ≈ 652 Hz.

**Verkehr:** Radar-Messgeräte schicken Radiowellen auf ein Auto und bestimmen aus der Frequenzverschiebung des Echos seine Geschwindigkeit.

**Medizin:** Bei der Doppler-Sonografie wird [[ultraschall]] an den Blutzellen reflektiert; die Frequenzverschiebung des Echos verrät, wie schnell das Blut fließt.

**Sterne:** Auch Licht zeigt den Effekt, obwohl es kein Medium braucht (dafür gilt eine andere Formel). Nähert sich ein Stern, sind seine Spektrallinien zu kürzeren Wellenlängen verschoben, entfernt er sich, zu längeren. Schwankt die Verschiebung regelmäßig, kann ein Planet dahinterstecken, der den Stern hin und her zieht.

In der nächsten Lektion geht es um die **Resonanz**: Was passiert, wenn man ein schwingfähiges System genau im richtigen Takt anstößt?`,
    zh: `**警笛：** 救护车以 25 m/s 行驶，喇叭为 700 Hz（声速 c = 343 m/s，无风）。你站着不动、车正对着你开来时，听起来是 700 Hz × 343 / 318 ≈ 755 Hz，开过去后是 700 Hz × 343 / 368 ≈ 652 Hz。

**交通：** 雷达测速仪向汽车发射无线电波，根据回波的频率变化确定车速。

**医学：** 多普勒超声检查中，[[ultraschall]]被血细胞反射回来；回波的频率变化能显示血液流得多快。

**恒星：** 光也有这种效应，尽管光不需要介质（所用公式也不同）。恒星靠近时，它的光谱线向短波方向移动；远离时向长波方向移动。如果这种移动有规律地来回变化，可能是一颗行星在拉着恒星来回晃动。

下一课讲的是**共振**：如果恰好按合适的节拍去推一个能振动的系统，会发生什么？`,
    en: `**Sirens:** a 700 Hz horn on an ambulance at 25 m/s (sound c = 343 m/s, no wind) sounds to you, standing still with the ambulance coming straight at you, like 700 Hz × 343 / 318 ≈ 755 Hz, afterwards like 700 Hz × 343 / 368 ≈ 652 Hz.

**Traffic:** radar speed meters send radio waves at a car and find its speed from the frequency shift of the echo.

**Medicine:** in Doppler ultrasound [[ultraschall]] is reflected by the blood cells; the frequency shift of the echo reveals how fast the blood is flowing.

**Stars:** light shows the effect too, although it needs no medium (a different formula applies). If a star approaches, its spectral lines shift to shorter wavelengths; if it moves away, to longer ones. If the shift swings back and forth regularly, a planet tugging on the star may be the cause.

The next lesson is about **Resonance**: what happens when you push a system that can vibrate exactly in the right rhythm?`
  },
  quiz: [
    {
      q: { de: 'In der Wellenwanne (f = 2 Hz, c = 10 cm/s) fährt die Quelle mit 5 cm/s genau auf einen ruhenden Beobachter zu. Welche Frequenz zählt er?', zh: '在水波槽中（f = 2 Hz，c = 10 cm/s），波源以 5 cm/s 正对着一个静止的观察者运动。观察者数到的频率是多少？', en: 'In the ripple tank (f = 2 Hz, c = 10 cm/s) the source moves at 5 cm/s straight towards an observer at rest. Which frequency does the observer count?' },
      options: [
        { de: '4 Hz', zh: '4 Hz', en: '4 Hz' },
        { de: '3 Hz', zh: '3 Hz', en: '3 Hz' },
        { de: '2 Hz', zh: '2 Hz', en: '2 Hz' },
        { de: '1,33 Hz', zh: '1.33 Hz', en: '1.33 Hz' }
      ],
      answer: 0,
      explain: { de: 'f′ = 2 Hz · 10 / (10 − 5) = 4 Hz. 3 Hz käme heraus, wenn sich der Beobachter mit 5 cm/s bewegte; 1,33 Hz gilt für eine sich entfernende Quelle.', zh: 'f′ = 2 Hz × 10 / (10 − 5) = 4 Hz。如果是观察者以 5 cm/s 运动，才会得到 3 Hz；1.33 Hz 对应波源远离的情况。', en: 'f′ = 2 Hz × 10 / (10 − 5) = 4 Hz. 3 Hz would result if the observer moved at 5 cm/s; 1.33 Hz applies to a receding source.' }
    },
    {
      q: { de: 'Die Quelle (f = 2 Hz) ruht. Ein Beobachter bewegt sich mit 3 cm/s auf sie zu (c = 10 cm/s). Was zählt er?', zh: '波源（f = 2 Hz）静止。一个观察者以 3 cm/s 向它走近（c = 10 cm/s）。他数到多少？', en: 'The source (f = 2 Hz) is at rest. An observer moves towards it at 3 cm/s (c = 10 cm/s). What does the observer count?' },
      options: [
        { de: '2,6 Hz', zh: '2.6 Hz', en: '2.6 Hz' },
        { de: '2,86 Hz', zh: '2.86 Hz', en: '2.86 Hz' },
        { de: '2 Hz', zh: '2 Hz', en: '2 Hz' },
        { de: '1,4 Hz', zh: '1.4 Hz', en: '1.4 Hz' }
      ],
      answer: 0,
      explain: { de: 'Für einen bewegten Beobachter gilt f′ = 2 Hz · (10 + 3) / 10 = 2,6 Hz. 2,86 Hz wäre der Wert für eine bewegte Quelle.', zh: '观察者运动时 f′ = 2 Hz × (10 + 3) / 10 = 2.6 Hz。2.86 Hz 是波源运动时的值。', en: 'For a moving observer f′ = 2 Hz × (10 + 3) / 10 = 2.6 Hz. 2.86 Hz would be the value for a moving source.' }
    },
    {
      q: { de: 'Die Quelle in der Wanne fährt nun schneller als vorher, aber noch langsamer als die Wellen. Was ändert sich bei den Wellen, die sie nun aussendet?', zh: '水槽中的波源比原来开得快了，但仍比水波慢。它发出的波发生了什么变化？', en: 'The source in the tank now moves faster than before, but still more slowly than the waves. What changes for the waves it sends out?' },
      options: [
        { de: 'Vorn wird die Wellenlänge kürzer, die Wellengeschwindigkeit bleibt gleich.', zh: '前方波长变短，波速不变。', en: 'In front the wavelength gets shorter, the wave speed stays the same.' },
        { de: 'Vorn laufen die Wellen schneller, die Wellenlänge bleibt gleich.', zh: '前方的波跑得更快，波长不变。', en: 'In front the waves travel faster, the wavelength stays the same.' },
        { de: 'Die Quelle schwingt öfter pro Sekunde.', zh: '波源每秒振动的次数变多。', en: 'The source vibrates more times per second.' }
      ],
      answer: 0,
      explain: { de: 'Die Geschwindigkeit legt das Wasser fest und die Schwingungsfrequenz der Tauchkörper selbst (2 Hz). Die Fahrt verändert nur die Abstände zwischen den Startorten.', zh: '波速由水决定，振动频率由振子本身决定（2 Hz）。波源的运动只改变各个发波位置之间的距离。', en: 'The water sets the speed, and the dipper itself sets its vibration frequency (2 Hz). The motion only changes the distances between the starting points.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => 10 / 2, note: 'wavelength λ = c / f in cm' },
    { v: 0.5, calc: () => 1 / 2, note: 'period T in s' },
    { v: 3, calc: () => 6 * 0.5, note: 'source travel in one period at v = 6' },
    { v: 2, calc: () => (10 - 6) / 2, note: 'λ′ front, v = 6' },
    { v: 8, calc: () => (10 + 6) / 2, note: 'λ′ behind, v = 6' },
    { v: 5, calc: () => 2 * 10 / (10 - 6), note: 'f′ front, v = 6' },
    { v: 1.25, calc: () => 2 * 10 / (10 + 6), note: 'f′ behind, v = 6' },
    { v: 3.5, calc: () => (10 - 3) / 2, note: 'λ′ front, v = 3' },
    { v: 6.5, calc: () => (10 + 3) / 2, note: 'λ′ behind, v = 3' },
    { v: 2.86, calc: () => 2 * 10 / (10 - 3), note: 'f′ front, v = 3' },
    { v: 1.54, calc: () => 2 * 10 / (10 + 3), note: 'f′ behind, v = 3' },
    { v: 3, calc: () => 2 * 10 / (10 - 6) - 2, note: 'rise in front, Hz' },
    { v: 0.75, calc: () => 2 - 2 * 10 / (10 + 6), note: 'fall behind, Hz' },
    { v: 50.3, calc: () => Math.asin(10 / 13) * 180 / Math.PI, note: 'Mach half angle at 13 cm/s' },
    { v: 755, calc: () => 700 * 343 / (343 - 25), note: 'siren approaching' },
    { v: 652, calc: () => 700 * 343 / (343 + 25), note: 'siren receding' },
    { v: 318, calc: () => 343 - 25, note: 'c − v' },
    { v: 368, calc: () => 343 + 25, note: 'c + v' },
    { v: 4, calc: () => 2 * 10 / (10 - 5), note: 'quiz 1' },
    { v: 3, calc: () => 2 * (10 + 5) / 10, note: 'quiz 1 distractor: moving observer' },
    { v: 1.33, calc: () => 2 * 10 / (10 + 5), note: 'quiz 1 distractor: receding source' },
    { v: 2.6, calc: () => 2 * (10 + 3) / 10, note: 'quiz 2' },
    { v: 1.4, calc: () => 2 * (10 - 3) / 10, note: 'quiz 2 distractor: observer moving away' },
    { v: 16, calc: () => 10 + 6, note: 'c + v in the formula example' }
  ]
});
