/* U-D05 · Wissen: Ebbe und Flut: die Gezeiten / 潮汐 / Tides */
Lab.deep({
  id: 'U-D05',
  lead: {
    de: 'Die [[gezeiten|Gezeiten]] entstehen, weil der Mond (und die Sonne) nicht überall auf der Erde gleich stark zieht. Entscheidend ist der **Unterschied** der Anziehung gegenüber dem Erdmittelpunkt. Er erzeugt zwei Flutberge: einen unter dem Mond und einen auf der Gegenseite.',
    zh: '[[gezeiten]]的产生，是因为月球（以及太阳）对地球各处的吸引并不一样强。起决定作用的是各处引力与地心处引力之**差**。这个差产生两个潮峰：一个在月球下方，一个在背面。',
    en: 'The [[gezeiten|tides]] arise because the Moon (and the Sun) does not pull equally strongly everywhere on the Earth. What matters is the **difference** from the pull at the centre of the Earth. It creates two tidal bulges: one under the Moon and one on the opposite side.'
  },
  seen: {
    de: `Am Anfang hast du eine Erde gesehen, die ganz mit Wasser bedeckt ist, mit stark überhöhten Flutbergen. Die orangen Pfeile zeigen die Gezeitenkraft: unter dem Mond und gegenüber nach außen, dazwischen halb so lang nach innen. Die Sonne stand bei 0° ([[mondphase|Neumond]]).

Dann hast du die Uhrzeit am Hafen laufen lassen. Unter dem Diagramm steht der Wasserstand in der Einheit „Mondflut“: 1 ist die Höhe des Flutbergs, den der Mond allein erzeugt.

<table><tr><th>Uhrzeit (h)</th><th>Wasserstand</th><th></th></tr><tr><td>0,0</td><td>+1,46</td><td>Hochwasser</td></tr><tr><td>6,0</td><td>−1,45</td><td>Niedrigwasser</td></tr><tr><td>12,4</td><td>+1,46</td><td>Hochwasser</td></tr></table>

In einem Mondtag von 24 h 50 min gibt es also **zweimal Hochwasser** und zweimal Niedrigwasser.

Zuletzt hast du die Mondphase verändert. Der Tidenhub, also der Unterschied zwischen Hoch- und Niedrigwasser, betrug bei 180° (Vollmond) **2,92** (Springtide), bei 90° oder 270° (Halbmond) nur **1,08** (Nipptide). Bei 45° stand dort 2,20: dazwischen.`,
    zh: `一开始你看到的是一个完全被海水覆盖的地球，潮峰被大大夸张。橙色箭头表示引潮力：在月球下方和正对面向外，在两者之间向内，长度只有一半。太阳的角度是 0°（[[mondphase]]为新月）。

然后你拖动港口的时间。图下方显示的水位以“月球潮”为单位：1 就是月球单独产生的潮峰高度。

<table><tr><th>时间（h）</th><th>水位</th><th></th></tr><tr><td>0.0</td><td>+1.46</td><td>高潮</td></tr><tr><td>6.0</td><td>−1.45</td><td>低潮</td></tr><tr><td>12.4</td><td>+1.46</td><td>高潮</td></tr></table>

所以在 24 小时 50 分的一个太阴日里，有**两次高潮**和两次低潮。

最后你改变了月相。潮差（高潮与低潮之差）在 180°（满月）时是 **2.92**（大潮），在 90° 或 270°（半月）时只有 **1.08**（小潮）。45° 时显示 2.20：介于两者之间。`,
    en: `At the start you saw an Earth completely covered with water, with greatly exaggerated bulges. The orange arrows show the tidal force: outwards under the Moon and opposite, inwards and half as long in between. The Sun stood at 0° ([[mondphase|new moon]]).

Then you moved the time at the harbour on. Below the diagram the water level is given in the unit "lunar tide": 1 is the height of the bulge the Moon raises on its own.

<table><tr><th>time (h)</th><th>water level</th><th></th></tr><tr><td>0.0</td><td>+1.46</td><td>high water</td></tr><tr><td>6.0</td><td>−1.45</td><td>low water</td></tr><tr><td>12.4</td><td>+1.46</td><td>high water</td></tr></table>

So in one lunar day of 24 h 50 min there are **two high tides** and two low tides.

Finally you changed the phase of the Moon. The tidal range, the difference between high and low water, was **2.92** at 180° (full moon, spring tide) and only **1.08** at 90° or 270° (half moon, neap tide). At 45° it read 2.20: in between.`
  },
  why: {
    de: `Die [[gravitation|Gravitation]] wird mit dem Abstand schwächer. Die Erde ist aber kein Punkt: Die dem Mond zugewandte Seite ist ihm um einen Erdradius näher als der Mittelpunkt, die Gegenseite um einen Erdradius ferner. Pro Kilogramm ergibt das:

<table><tr><th>Ort</th><th>Anziehung durch den Mond</th></tr><tr><td>zugewandte Seite</td><td>3,43 · 10⁻⁵ m/s²</td></tr><tr><td>Erdmittelpunkt</td><td>3,32 · 10⁻⁵ m/s²</td></tr><tr><td>abgewandte Seite</td><td>3,21 · 10⁻⁵ m/s²</td></tr></table>

Die Erde als Ganzes „fällt“ ständig auf den Mond zu: Erde und Mond kreisen um ihren gemeinsamen [[schwerpunkt|Schwerpunkt]]. Die Beschleunigung der festen Erde ist die des Mittelpunkts. Von der Erde aus zählt deshalb nur, was davon **abweicht**: Das Wasser vorn wird stärker beschleunigt als die Erde und eilt ihr voraus. Das Wasser hinten wird schwächer beschleunigt und bleibt zurück. Beide Male hebt es sich vom Mittelpunkt weg.

Stell dir drei Läufer in einer Reihe vor: Der vordere ist etwas schneller als der mittlere, der hintere etwas langsamer. Vom mittleren aus gesehen entfernen sich **beide** anderen, einer nach vorn, einer nach hinten.

Der zweite Flutberg hat also **nichts** mit einer „Fliehkraft“ der Erddrehung zu tun. Die Eigendrehung wölbt die Erde rundherum am Äquator, egal wo der Mond steht. Sie sorgt nur dafür, dass sich der Hafen unter beiden Bergen hindurchdreht.

An den Seiten zeigt die Gezeitenkraft nach innen. Vor allem schiebt sie in den Bereichen dazwischen das Wasser schräg entlang der Oberfläche zu den beiden Bergen hin. So sammelt es sich dort.

**Modell und Wirklichkeit:** Das Labor zeigt eine Wassererde ohne Kontinente, mit Mond und Sonne über dem Äquator. In diesem Modell wäre der Tidenhub durch den Mond nur rund 0,54 m. Wirkliche Küstenwerte sind oft viel größer, weil Meeresbecken mitschwingen und Buchten das Wasser aufstauen.`,
    zh: `[[gravitation]]随距离增大而减弱。而地球并不是一个点：朝向月球的一侧比地心近了一个地球半径，背面则远了一个地球半径。每千克受到的引力是：

<table><tr><th>位置</th><th>月球的吸引</th></tr><tr><td>朝向月球的一侧</td><td>3.43 · 10⁻⁵ m/s²</td></tr><tr><td>地心</td><td>3.32 · 10⁻⁵ m/s²</td></tr><tr><td>背向月球的一侧</td><td>3.21 · 10⁻⁵ m/s²</td></tr></table>

整个地球一直在朝月球“下落”：地球和月球绕它们共同的[[schwerpunkt]]转动。固体地球的加速度就是地心处的加速度。因此从地球上看，只有与它**不同**的部分才起作用：前面的海水加速度比地球大，跑到了前头；后面的海水加速度较小，落在了后面。两种情况下，海水都朝远离地心的方向隆起。

设想三个排成一列的跑步者：前面的比中间的稍快，后面的稍慢。在中间那人看来，另外**两人**都在远离自己，一个向前，一个向后。

所以第二个潮峰和地球自转的“离心力”**毫无关系**。自转使地球沿整个赤道鼓起，与月球在哪里无关。它只是让港口依次从两个潮峰下面转过去。

在两侧，引潮力指向内部。更重要的是，在两者之间的区域，它沿着表面把海水斜向推向两个潮峰，海水就在那里堆积起来。

**模型与现实：** 实验室里是一个没有大陆的“水球”，月球和太阳都在赤道上空。在这个模型里，月球造成的潮差只有约 0.54 m。实际海岸的潮差常常大得多，因为海盆会跟着振荡，海湾还会把水堆高。`,
    en: `[[gravitation|Gravity]] gets weaker with distance. But the Earth is not a point: the side facing the Moon is one Earth radius closer to it than the centre, the far side one Earth radius farther. Per kilogram this gives:

<table><tr><th>place</th><th>pull of the Moon</th></tr><tr><td>side facing the Moon</td><td>3.43 · 10⁻⁵ m/s²</td></tr><tr><td>centre of the Earth</td><td>3.32 · 10⁻⁵ m/s²</td></tr><tr><td>far side</td><td>3.21 · 10⁻⁵ m/s²</td></tr></table>

The Earth as a whole is constantly "falling" towards the Moon: Earth and Moon orbit their common [[schwerpunkt|centre of mass]]. The acceleration of the solid Earth is that of its centre. Seen from the Earth, only what **differs** from it counts: the water in front is accelerated more than the Earth and runs ahead of it. The water behind is accelerated less and stays back. Both times it rises away from the centre.

Picture three runners in a line: the front one is a little faster than the middle one, the rear one a little slower. Seen from the middle one, **both** others move away, one ahead and one behind.

So the second bulge has **nothing** to do with a "centrifugal force" of the Earth's rotation. The spin makes the Earth bulge all round the equator, wherever the Moon is. It only carries the harbour round under both bulges.

At the sides the tidal force points inwards. Above all, in the regions in between it pushes the water at a slant along the surface towards the two bulges. That is how it piles up there.

**Model and reality:** the lab shows a water Earth without continents, with Moon and Sun over the equator. In this model the Moon's tidal range would be only about 0.54 m. Real coastal values are often much larger, because ocean basins oscillate along and bays pile up the water.`
  },
  formula: {
    intro: {
      de: `Wir berechnen den Unterschied für die zugewandte Seite. Dort ist der Abstand d − R:

Δa = G·M/(d − R)² − G·M/d² = (G·M/d²) · (1/(1 − R/d)² − 1).

Weil x = R/d klein ist (etwa 0,0166), gilt näherungsweise 1/(1 − x)² ≈ 1 + 2x. Daraus folgt Δa ≈ 2·G·M·R/d³. Auf der Gegenseite kommt fast derselbe Betrag mit umgekehrtem Vorzeichen heraus, also wieder vom Mittelpunkt weg.`,
      zh: `我们计算朝向月球一侧的差值。那里的距离是 d − R：

Δa = G·M/(d − R)² − G·M/d² = (G·M/d²) · (1/(1 − R/d)² − 1)。

由于 x = R/d 很小（约 0.0166），近似有 1/(1 − x)² ≈ 1 + 2x。于是 Δa ≈ 2·G·M·R/d³。在背面得到几乎同样大小、符号相反的值，也就是同样背离地心。`,
      en: `We calculate the difference for the side facing the Moon. There the distance is d − R:

Δa = G·M/(d − R)² − G·M/d² = (G·M/d²) · (1/(1 − R/d)² − 1).

Since x = R/d is small (about 0.0166), approximately 1/(1 − x)² ≈ 1 + 2x. Hence Δa ≈ 2·G·M·R/d³. On the far side almost the same amount comes out with the opposite sign, so again away from the centre.`
    },
    eq: { de: 'Δa ≈ 2·G·M·R / d³    h = cos 2φ + 0,46 · cos 2(φ + E)', zh: 'Δa ≈ 2·G·M·R / d³    h = cos 2φ + 0.46 · cos 2(φ + E)', en: 'Δa ≈ 2·G·M·R / d³    h = cos 2φ + 0.46 · cos 2(φ + E)' },
    read: {
      de: 'Die Gezeitenbeschleunigung nimmt mit der dritten Potenz des Abstands ab. Der Wasserstand im Modell ist die Summe aus Mondflut und Sonnenflut.',
      zh: '引潮加速度与距离的三次方成反比。模型中的水位是月球潮与太阳潮之和。',
      en: 'The tidal acceleration falls off with the cube of the distance. The water level in the model is the sum of the lunar and the solar tide.'
    },
    symbols: [
      ['Δa', { de: 'Unterschied der Beschleunigung zum Erdmittelpunkt (m/s²)', zh: '与地心处加速度之差（m/s²）', en: 'difference in acceleration from the centre of the Earth (m/s²)' }],
      ['G, M', { de: 'Gravitationskonstante; Masse des Mondes bzw. der Sonne (kg)', zh: '引力常量；月球或太阳的质量（kg）', en: 'gravitational constant; mass of the Moon or Sun (kg)' }],
      ['R, d', { de: 'Erdradius; Abstand der Mittelpunkte (m)', zh: '地球半径；两中心间的距离（m）', en: 'Earth radius; distance between the centres (m)' }],
      ['h', { de: 'Wasserstand am Hafen in „Mondfluten“', zh: '港口水位（单位：月球潮）', en: 'water level at the harbour in "lunar tides"' }],
      ['φ, E', { de: 'Winkel des Hafens zum Mond (φ = 360° · Uhrzeit / 24,84 h); Winkel Sonne–Erde–Mond', zh: '港口相对月球的角度（φ = 360° · 时间 / 24.84 h）；太阳–地球–月球的夹角', en: 'angle of the harbour from the Moon (φ = 360° · time / 24.84 h); angle Sun–Earth–Moon' }]
    ],
    example: {
      de: `Mond: M = 7,35 · 10²² kg, d = 384 400 km, R = 6371 km. Dann ist Δa ≈ **1,1 · 10⁻⁶ m/s²**, gerundet also der Unterschied 3,43 − 3,32 aus der Tabelle. Das ist etwa ein Neunmillionstel der Fallbeschleunigung.

Sonne: Sie zieht etwa 180-mal stärker, ist aber 390-mal weiter weg. Weil Δa noch einmal durch d geteilt ist, bleibt 180 / 390 ≈ **0,46** der Mondwirkung.

Springtide (E = 0°): Beide Kosinusse laufen im Gleichtakt, die Amplitude ist 1 + 0,46 = 1,46, der Tidenhub 2,92. Nipptide (E = 90°): Sie laufen gegeneinander, Amplitude 1 − 0,46 = 0,54, Tidenhub 1,08.`,
      zh: `月球：M = 7.35 · 10²² kg，d = 384 400 km，R = 6371 km。于是 Δa ≈ **1.1 · 10⁻⁶ m/s²**，舍入后即表中 3.43 与 3.32 之差。它大约只有重力加速度的九百万分之一。

太阳：它的吸引强约 180 倍，但远了 390 倍。因为 Δa 还要再除以一个 d，剩下 180 / 390 ≈ 月球作用的 **0.46** 倍。

大潮（E = 0°）：两个余弦步调一致，振幅为 1 + 0.46 = 1.46，潮差 2.92。小潮（E = 90°）：两者步调相反，振幅 1 − 0.46 = 0.54，潮差 1.08。`,
      en: `Moon: M = 7.35 · 10²² kg, d = 384,400 km, R = 6371 km. Then Δa ≈ **1.1 · 10⁻⁶ m/s²**, which after rounding is the difference 3.43 − 3.32 from the table. That is about one nine-millionth of the acceleration due to gravity.

Sun: it pulls about 180 times more strongly but is 390 times farther away. Because Δa is divided by d once more, 180 / 390 ≈ **0.46** of the Moon's effect remains.

Spring tide (E = 0°): the two cosines run in step, the amplitude is 1 + 0.46 = 1.46, the tidal range 2.92. Neap tide (E = 90°): they work against each other, amplitude 1 − 0.46 = 0.54, range 1.08.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der zweite Flutberg entsteht durch die Fliehkraft der Erddrehung.“', zh: '“第二个潮峰是地球自转的离心力造成的。”', en: '"The second bulge is caused by the centrifugal force of the Earth\'s rotation."' },
      fix: {
        de: 'Die Eigendrehung wirkt rund um den Äquator gleich und kann keinen Berg erzeugen, der sich nach dem Mond richtet. Der zweite Berg entsteht, weil der Mond die Gegenseite schwächer anzieht als den Erdmittelpunkt.',
        zh: '自转对整个赤道的作用都一样，不可能产生一个跟着月球走的潮峰。第二个潮峰的成因是：月球对背面的吸引比对地心弱。',
        en: 'The spin acts alike all round the equator and cannot raise a bulge that follows the Moon. The second bulge arises because the Moon pulls the far side less strongly than the centre of the Earth.'
      }
    },
    {
      claim: { de: '„Der Mond hebt das Wasser an, weil er stärker zieht als die Erde.“', zh: '“月球把海水吸起来，是因为它的引力比地球强。”', en: '"The Moon lifts the water because it pulls harder than the Earth does."' },
      fix: {
        de: 'Keineswegs: Der Unterschied Δa ist rund neunmillionenmal kleiner als die Fallbeschleunigung. Große Wassermassen verschieben sich aber vor allem seitlich, und schon diese kleine Kraft genügt dafür.',
        zh: '完全不是：差值 Δa 只有重力加速度的约九百万分之一。但大量海水主要是横向移动，这么小的力就足够了。',
        en: 'Not at all: the difference Δa is about nine million times smaller than the acceleration due to gravity. But large masses of water mainly shift sideways, and even this small force is enough for that.'
      }
    },
    {
      claim: { de: '„Weil die Sonne viel stärker zieht als der Mond, macht sie auch die größeren Gezeiten.“', zh: '“太阳的引力比月球强得多，所以它引起的潮汐也更大。”', en: '"Since the Sun pulls much harder than the Moon, it also makes the larger tides."' },
      fix: {
        de: 'Es zählt nicht die Stärke, sondern ihr Unterschied über den Erddurchmesser (∝ M/d³). Weil die Sonne so weit weg ist, ändert sich ihre Anziehung dabei kaum: nur 46 % der Mondwirkung.',
        zh: '起作用的不是引力本身的大小，而是它在地球直径两端的差（∝ M/d³）。太阳太远了，它的引力在这段距离上变化很小：只有月球作用的 46%。',
        en: 'What counts is not the strength but its difference across the Earth (∝ M/d³). Because the Sun is so far away, its pull hardly changes over that distance: only 46 % of the Moon\'s effect.'
      }
    }
  ],
  life: {
    de: `**Küste:** Wer an der Nordsee im Watt wandert, braucht den Gezeitenkalender: Das Hochwasser kommt jeden Tag rund 50 Minuten später. An der deutschen Nordseeküste liegt der Tidenhub bei etwa 2 bis 4 m, in der Bay of Fundy in Kanada bei bis zu 16 m.

**Technik:** Gezeitenkraftwerke wie an der Rance in Frankreich nutzen die Strömung zwischen Meer und Staubecken für Strom.

**Weltall:** Gezeitenkräfte wirken auch auf festes Gestein. Sie haben die Drehung des Mondes so gebremst, dass er uns immer dieselbe Seite zeigt, und sie kneten den Jupitermond Io so stark, dass er Vulkane hat.

Erde und Mond kreisen um einen gemeinsamen Schwerpunkt. Auch ein Stern wackelt, wenn ihn ein Planet umkreist. Das nutzt die nächste Lektion „Exoplaneten aufspüren: Transit und Radialgeschwindigkeit“.`,
    zh: `**海岸：** 在北海滩涂上徒步的人需要潮汐表：高潮每天大约推迟 50 分钟。德国北海沿岸的潮差约 2 到 4 m，加拿大芬迪湾可达 16 m。

**技术：** 法国朗斯河口等地的潮汐电站，利用大海与水库之间的水流发电。

**宇宙：** 引潮力也作用于固体岩石。它使月球的自转减慢，以至于月球总用同一面对着我们；它还强烈地揉捏木卫一，使那里有火山。

地球和月球绕共同的重心转动。恒星被行星环绕时也会轻轻摇摆。下一课“寻找系外行星：凌星与视向速度”就利用了这一点。`,
    en: `**Coast:** anyone walking on the mudflats of the North Sea needs a tide table: high water comes about 50 minutes later every day. On the German North Sea coast the tidal range is about 2 to 4 m, in the Bay of Fundy in Canada up to 16 m.

**Technology:** tidal power stations such as the one on the Rance in France use the flow between the sea and a basin to make electricity.

**Space:** tidal forces also act on solid rock. They slowed the Moon's rotation so that it always shows us the same side, and they knead Jupiter's moon Io so strongly that it has volcanoes.

Earth and Moon orbit a common centre of mass. A star too wobbles when a planet circles it. The next lesson, "Finding exoplanets: transit and radial velocity", makes use of this.`
  },
  quiz: [
    {
      q: { de: 'Angenommen, der Mond wäre doppelt so weit weg (Masse gleich). Wie groß wäre seine Gezeitenwirkung dann?', zh: '假设月球远一倍（质量不变）。它的潮汐作用会是多大？', en: 'Suppose the Moon were twice as far away (same mass). How large would its tidal effect be?' },
      options: [
        { de: 'ein Achtel', zh: '八分之一', en: 'one eighth' },
        { de: 'ein Viertel', zh: '四分之一', en: 'one quarter' },
        { de: 'die Hälfte', zh: '一半', en: 'one half' }
      ],
      answer: 0,
      explain: { de: 'Δa ∝ 1/d³, also 1/2³ = 1/8. Ein Viertel wäre die Anziehung selbst (1/d²).', zh: 'Δa ∝ 1/d³，即 1/2³ = 1/8。四分之一是引力本身的变化（1/d²）。', en: 'Δa ∝ 1/d³, so 1/2³ = 1/8. One quarter is how the pull itself changes (1/d²).' }
    },
    {
      q: { de: 'Im Modell steht die Mondphase auf 270° (Halbmond). Was gilt?', zh: '模型中月相为 270°（半月）。下列哪项正确？', en: 'In the model the phase is set to 270° (half moon). Which is true?' },
      options: [
        { de: 'Nipptide: Die Sonnenflut verringert die Mondflut, Tidenhub 1,08.', zh: '小潮：太阳潮削弱月球潮，潮差 1.08。', en: 'Neap tide: the solar tide reduces the lunar tide, range 1.08.' },
        { de: 'Springtide: Tidenhub 2,92.', zh: '大潮：潮差 2.92。', en: 'Spring tide: range 2.92.' },
        { de: 'Gar keine Gezeiten: Sonne und Mond heben sich auf.', zh: '完全没有潮汐：太阳和月球互相抵消。', en: 'No tides at all: Sun and Moon cancel.' }
      ],
      answer: 0,
      explain: { de: 'Bei rechtem Winkel wirkt die Sonne dem Mond entgegen. Sie ist aber schwächer (0,46), deshalb bleibt 1 − 0,46 = 0,54 als Amplitude.', zh: '成直角时太阳的作用与月球相反。但太阳较弱（0.46），所以还剩 1 − 0.46 = 0.54 的振幅。', en: 'At a right angle the Sun works against the Moon. But it is weaker (0.46), so an amplitude of 1 − 0.46 = 0.54 remains.' }
    },
    {
      q: { de: 'Wohin zeigt die Gezeitenkraft, gemessen relativ zum Erdmittelpunkt, auf der dem Mond abgewandten Seite?', zh: '在背向月球的一侧，相对于地心的引潮力指向哪里？', en: 'Which way does the tidal force, measured relative to the centre of the Earth, point on the far side from the Moon?' },
      options: [
        { de: 'Sie zeigt vom Mond weg, also nach außen.', zh: '背离月球，即向外。', en: 'Away from the Moon, that is outwards.' },
        { de: 'Sie zeigt zum Mond hin, also nach innen.', zh: '指向月球，即向内。', en: 'Towards the Moon, that is inwards.' },
        { de: 'Sie ist null, weil die Erde den Mond abschirmt.', zh: '为零，因为地球挡住了月球。', en: 'It is zero, because the Earth shields the Moon.' }
      ],
      answer: 0,
      explain: { de: 'Der Mond zieht dort zwar zu sich hin, aber schwächer als am Mittelpunkt. Die Differenz zeigt vom Mond weg. Gravitation lässt sich nicht abschirmen.', zh: '月球在那里仍然把物体拉向自己，但比在地心弱，两者之差背离月球。引力是无法屏蔽的。', en: 'The Moon does pull towards itself there, but less than at the centre. The difference points away from the Moon. Gravity cannot be shielded.' }
    }
  ],
  ledger: [
    { v: 1.46, calc: () => Math.cos(0) + 0.46 * Math.cos(0), note: 'level at 0 h, E = 0' },
    { v: -1.45, calc: () => 1.46 * Math.cos(2 * (6 / 24.84 * 360) * Math.PI / 180), note: 'level at 6.0 h' },
    { v: 1.46, calc: () => 1.46 * Math.cos(2 * (12.4 / 24.84 * 360) * Math.PI / 180), note: 'level at 12.4 h' },
    { v: 2.92, calc: () => 2 * Math.sqrt(1 + 0.46 * 0.46 + 2 * 0.46), note: 'range E = 0/180' },
    { v: 1.08, calc: () => 2 * Math.sqrt(1 + 0.46 * 0.46 - 2 * 0.46), note: 'range E = 90/270' },
    { v: 2.2, calc: () => 2 * Math.sqrt(1 + 0.46 * 0.46), note: 'range E = 45' },
    { v: 3.43, calc: () => 6.674e-11 * 7.35e22 / (3.844e8 - 6.371e6) ** 2 * 1e5, note: 'near side, 1e-5 m/s²' },
    { v: 3.32, calc: () => 6.674e-11 * 7.35e22 / 3.844e8 ** 2 * 1e5, note: 'centre' },
    { v: 3.21, calc: () => 6.674e-11 * 7.35e22 / (3.844e8 + 6.371e6) ** 2 * 1e5, note: 'far side' },
    { v: 0.54, calc: () => 1.5 * (7.35e22 / 5.972e24) * 6.371e6 / (3.844e8 / 6.371e6) ** 3, note: 'equilibrium lunar tidal range in m' },
    { v: 0.0166, calc: () => 6371 / 384400, note: 'R/d' },
    { v: 1.1, calc: () => 2 * 6.674e-11 * 7.35e22 * 6.371e6 / 3.844e8 ** 3 * 1e6, note: 'Δa in 1e-6 m/s²' },
    { v: 180, calc: () => Math.round(1.989e30 / 7.35e22 / (1.496e11 / 3.844e8) ** 2 / 10) * 10, note: 'pull of Sun / pull of Moon' },
    { v: 390, calc: () => Math.round(1.496e11 / 3.844e8 / 10) * 10, note: 'distance Sun / distance Moon' },
    { v: 0.46, calc: () => (1.989e30 / 7.35e22) * (3.844e8 / 1.496e11) ** 3, note: 'sun/moon tidal ratio' },
    { v: 0.54, calc: () => 1 - 0.46, note: 'neap amplitude' }
  ]
});
