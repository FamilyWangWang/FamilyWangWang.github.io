/* S-D16 · Wissen: Wellenpakete / 波包 / Wave packets */
Lab.deep({
  id: 'S-D16',
  lead: {
    de: 'In einem [[wellenpaket]] gibt es zwei Geschwindigkeiten: Ein einzelner Kamm läuft mit der [[phasengeschwindigkeit|Phasengeschwindigkeit]] v_p, die ganze Gruppe mit der [[gruppengeschwindigkeit|Gruppengeschwindigkeit]] v_g. Beide sind nur dann gleich, wenn alle [[wellenlaenge|Wellenlängen]] gleich schnell laufen.',
    zh: '[[wellenpaket]]里有两种速度：单个波峰以[[phasengeschwindigkeit]] v_p 前进，整个波群以[[gruppengeschwindigkeit]] v_g 前进。只有当所有[[wellenlaenge]]的波跑得一样快时，两者才相等。',
    en: 'A [[wellenpaket|wave packet]] has two speeds: a single crest moves at the [[phasengeschwindigkeit|phase velocity]] v_p, the whole group at the [[gruppengeschwindigkeit|group velocity]] v_g. The two are equal only if all [[wellenlaenge|wavelengths]] travel equally fast.'
  },
  seen: {
    de: `Du hast ein Paket aus wenigen Kämmen gesehen, als 3D-Bild und als Diagramm. Der grüne Strich markiert die Mitte der Gruppe, der rote Punkt den Ort eines bestimmten Kamms. Eine Längeneinheit ist hier eine Wellenlänge in der Paketmitte, eine Zeiteinheit die zugehörige Periodendauer. Darum ist v_p = 1. Die Zeit hast du mit dem Schieberegler **Zeit** verstellt.

Bei der **Seilwelle** blieb bis t = 8 alles beisammen: Gruppe und Kamm sind bei x = 8, und das Paket sieht aus wie am Anfang.

Vor der **Tiefwasserwelle** solltest du raten, wo die Gruppe bei t = 8 ist. Die Anzeige liefert: v_g = 0,5, die Gruppe ist nur bei x = 4. Der markierte Kamm läuft weiter bis x = 8. Dort ist das Wasser praktisch glatt: Der rote Punkt markiert nur noch die Stelle, an der der Kamm wäre. Schon bei t = 4 ist er nur noch etwa ein Viertel so hoch wie am Anfang.

Bei der **Kapillarwelle** war es umgekehrt: v_g = 1,5, die Gruppe ist bei t = 8 schon bei x = 12, der markierte Punkt erst bei x = 8.

<table><tr><th>Wellenart</th><th>v_g</th><th>Gruppe bei t = 8</th><th>Kamm bei t = 8</th></tr><tr><td>Seilwelle</td><td>1,0</td><td>x = 8</td><td>x = 8</td></tr><tr><td>Tiefwasserwelle</td><td>0,5</td><td>x = 4</td><td>x = 8</td></tr><tr><td>Kapillarwelle</td><td>1,5</td><td>x = 12</td><td>x = 8</td></tr></table>

Schiebe die Zeit langsam hin und her: So siehst du, wie die Kämme durch die Gruppe hindurchwandern.`,
    zh: `你看到了一个只有几个波峰的波包，既有 3D 画面，也有图表。绿线标记波群的中心，红点标记某一个波峰应在的位置。这里一个长度单位是波包中心处的一个波长，一个时间单位是相应的周期，所以 v_p = 1。时间是用滑块“**时间**”调节的。

**绳波**直到 t = 8 都保持在一起：波群和波峰都在 x = 8，波包的样子和开始时一样。

看**深水波**之前，你先猜了 t = 8 时波群在哪里。读数显示：v_g = 0.5，波群只到了 x = 4。标记的波峰却继续走到 x = 8。那里的水面几乎是平的：红点只标出波峰本该在的位置。早在 t = 4 时，这个波峰的高度就只剩开始时的大约四分之一了。

**毛细波**正好相反：v_g = 1.5，t = 8 时波群已经到了 x = 12，标记点才到 x = 8。

<table><tr><th>波的种类</th><th>v_g</th><th>t = 8 时波群</th><th>t = 8 时波峰</th></tr><tr><td>绳波</td><td>1.0</td><td>x = 8</td><td>x = 8</td></tr><tr><td>深水波</td><td>0.5</td><td>x = 4</td><td>x = 8</td></tr><tr><td>毛细波</td><td>1.5</td><td>x = 12</td><td>x = 8</td></tr></table>

慢慢来回拖动时间滑块，就能看到波峰怎样从波群中穿过。`,
    en: `You saw a packet of just a few crests, as a 3D picture and as a diagram. The green line marks the centre of the group, the red dot the place of one particular crest. One length unit here is one wavelength at the centre of the packet, one time unit the matching period. That is why v_p = 1. You set the time with the slider **Time**.

For the **rope wave** everything stayed together up to t = 8: group and crest are at x = 8, and the packet looks as it did at the start.

Before the **deep-water wave** you had to guess where the group is at t = 8. The readout gives: v_g = 0.5, the group is only at x = 4. The marked crest goes on to x = 8. There the water is practically flat: the red dot only marks the spot where the crest would be. Already at t = 4 it is only about a quarter as high as at the start.

For the **capillary wave** it was the other way round: v_g = 1.5, at t = 8 the group is already at x = 12, the marked point only at x = 8.

<table><tr><th>Kind of wave</th><th>v_g</th><th>Group at t = 8</th><th>Crest at t = 8</th></tr><tr><td>rope wave</td><td>1.0</td><td>x = 8</td><td>x = 8</td></tr><tr><td>deep-water wave</td><td>0.5</td><td>x = 4</td><td>x = 8</td></tr><tr><td>capillary wave</td><td>1.5</td><td>x = 12</td><td>x = 8</td></tr></table>

Move the time slowly back and forth: then you see the crests wandering through the group.`
  },
  why: {
    de: `Eine reine Sinuswelle ist unendlich lang. Ein begrenztes Paket entsteht erst, wenn man viele Sinuswellen mit etwas verschiedenen Wellenlängen addiert: In der Mitte sind sie im Takt und verstärken sich, weiter außen geraten sie aus dem Takt und löschen sich aus.

Am einfachsten sieht man das mit nur zwei Wellen. Ihre Wellenzahlen k = 2π / λ und [[kreisfrequenz|Kreisfrequenzen]] ω sollen fast gleich sein. Die Summe ist eine schnelle Welle mit den Mittelwerten von k und ω, deren Höhe langsam an- und abschwillt. Die schnelle Welle läuft mit ω / k. Die langsame Hüllkurve enthält nur die Unterschiede Δk und Δω und läuft mit Δω / Δk. Das sind zwei verschiedene Rechnungen, also im Allgemeinen zwei verschiedene Geschwindigkeiten.

Die Gruppe ist der Ort, an dem die Teilwellen gerade im Takt sind. Wandert diese Stelle langsamer als die Kämme, läuft jeder Kamm von hinten in sie hinein, wird groß und verschwindet vorn wieder. Ein Vergleich: Eine Stadionwelle ist ein Muster, das durch die Reihen läuft, während jede Person an ihrem Platz bleibt. Auch ein Kamm ist kein festes Stück Wasser, sondern nur eine Stelle in einem Muster.

Hängt v_p von der Wellenlänge ab, spricht man von [[dispersion|Dispersion]]. Dann verschieben sich die Teilwellen gegeneinander, und das Paket wird mit der Zeit länger und flacher. Bis t = 8 ist das bei der Tiefwasserwelle kaum zu sehen; bei der Kapillarwelle ist das Paket etwas breiter und rund 9 % niedriger.`,
    zh: `纯正弦波是无限长的。要得到长度有限的波包，需要把许多波长略有差别的正弦波叠加起来：在中间它们步调一致，互相加强；越往外步调越乱，互相抵消。

只用两列波最容易看清楚。设它们的波数 k = 2π / λ 和[[kreisfrequenz]] ω 都几乎相等。两者之和是一列以 k、ω 平均值振动的快波，而它的高度缓慢地时大时小。快波的速度是 ω / k。缓慢变化的包络只含有差值 Δk 和 Δω，速度是 Δω / Δk。这是两种不同的算法，所以一般也是两种不同的速度。

波群就是各分波此刻步调一致的地方。如果这个地方移动得比波峰慢，每个波峰就会从后面进入它，长高，再从前面消失。打个比方：体育场里的“人浪”是一个在看台上传播的图样，而每个人都留在自己的座位上。波峰也不是固定的一块水，只是图样中的一个位置。

如果 v_p 随波长而变，就叫[[dispersion]]。这时各分波彼此错开，波包随时间变长、变低。到 t = 8 时，深水波几乎看不出变化；毛细波的波包则略宽了一些，高度低了约 9%。`,
    en: `A pure sine wave is infinitely long. A limited packet only arises when many sine waves with slightly different wavelengths are added: in the middle they are in step and reinforce each other, further out they get out of step and cancel.

This is easiest to see with just two waves. Let their wavenumbers k = 2π / λ and [[kreisfrequenz|angular frequencies]] ω be almost equal. The sum is a fast wave with the mean values of k and ω, whose height slowly swells and fades. The fast wave moves at ω / k. The slow envelope contains only the differences Δk and Δω and moves at Δω / Δk. These are two different calculations, so in general two different speeds.

The group is the place where the partial waves are in step at that moment. If this place moves more slowly than the crests, each crest runs into it from behind, grows tall and vanishes again at the front. A comparison: a stadium wave is a pattern running through the stands while every person stays in their seat. A crest, too, is not a fixed piece of water, only a place in a pattern.

If v_p depends on the wavelength, this is called [[dispersion|dispersion]]. Then the partial waves shift against each other, and the packet grows longer and flatter with time. Up to t = 8 this is hardly visible for the deep-water wave; for the capillary wave the packet is a little wider and about 9 % lower.`
  },
  formula: {
    intro: {
      de: 'Aus zwei Wellen werden in einem echten Paket unendlich viele mit dicht benachbarten k-Werten. Dann wird aus dem Quotienten Δω / Δk die Ableitung dω / dk, gebildet in der Mitte des Pakets.',
      zh: '在真实的波包里，两列波变成了无穷多列、k 值紧挨着的波。于是差商 Δω / Δk 就变成导数 dω / dk，取波包中心处的值。',
      en: 'In a real packet the two waves become infinitely many with closely spaced k values. The quotient Δω / Δk then becomes the derivative dω / dk, taken at the centre of the packet.'
    },
    eq: 'v_p = ω / k    v_g = dω / dk',
    read: {
      de: 'v_p ist Omega durch k; v_g ist die Ableitung von Omega nach k.',
      zh: 'v_p 等于 ω 除以 k；v_g 等于 ω 对 k 的导数。',
      en: 'v_p is omega over k; v_g is the derivative of omega with respect to k.'
    },
    symbols: [
      ['ω', { de: 'Kreisfrequenz, ω = 2π · f, in 1/s', zh: '角频率，ω = 2π · f，单位 1/s', en: 'angular frequency, ω = 2π · f, in 1/s' }],
      ['k', { de: 'Wellenzahl, k = 2π / λ, in 1/m', zh: '波数，k = 2π / λ，单位 1/m', en: 'wavenumber, k = 2π / λ, in 1/m' }],
      ['v_p', { de: 'Phasengeschwindigkeit in m/s', zh: '相速度，单位 m/s', en: 'phase velocity in m/s' }],
      ['v_g', { de: 'Gruppengeschwindigkeit in m/s', zh: '群速度，单位 m/s', en: 'group velocity in m/s' }]
    ],
    example: {
      de: `Alle drei Wellenarten haben die Form ω = C · kⁿ mit einer Konstanten C. Ableiten ergibt dω / dk = n · C · kⁿ⁻¹ = n · ω / k, also **v_g = n · v_p**.

Seil: n = 1, also v_g = 1 · 1 = 1. Bei t = 8 ist die Gruppe bei x = 1 · 8 = 8.

Tiefes Wasser: n = 0,5, also v_g = 0,5 und x = 0,5 · 8 = **4**.

Kapillarwellen: n = 1,5, also v_g = 1,5 und x = 1,5 · 8 = **12**.

Der Kamm läuft jedes Mal mit v_p = 1 bis x = 8.`,
      zh: `三种波都可以写成 ω = C · kⁿ 的形式，C 是常量。求导得 dω / dk = n · C · kⁿ⁻¹ = n · ω / k，所以 **v_g = n · v_p**。

绳波：n = 1，v_g = 1 · 1 = 1。t = 8 时波群在 x = 1 · 8 = 8。

深水：n = 0.5，v_g = 0.5，x = 0.5 · 8 = **4**。

毛细波：n = 1.5，v_g = 1.5，x = 1.5 · 8 = **12**。

波峰每次都以 v_p = 1 走到 x = 8。`,
      en: `All three kinds of wave have the form ω = C · kⁿ with a constant C. Differentiating gives dω / dk = n · C · kⁿ⁻¹ = n · ω / k, so **v_g = n · v_p**.

Rope: n = 1, so v_g = 1 · 1 = 1. At t = 8 the group is at x = 1 · 8 = 8.

Deep water: n = 0.5, so v_g = 0.5 and x = 0.5 · 8 = **4**.

Capillary waves: n = 1.5, so v_g = 1.5 and x = 1.5 · 8 = **12**.

The crest moves at v_p = 1 every time, to x = 8.`
    },
    deeper: {
      de: 'Woher kommen die Exponenten? Auf tiefem Wasser (Tiefe größer als etwa λ/2) zieht vor allem die Schwerkraft die Oberfläche zurück: ω² = g · k, also ω ∝ k^0,5. Bei Wellenlängen weit unter etwa 1,7 cm wirkt vor allem die [[oberflaechenspannung|Oberflächenspannung]] σ: ω² = σ · k³ / ρ mit der Dichte ρ, also ω ∝ k^1,5. Dazwischen wirken beide, und dort gilt keine der zwei einfachen Regeln.',
      zh: '这些指数从哪里来？在深水上（水深大于约 λ/2），把水面拉回来的主要是重力：ω² = g · k，所以 ω ∝ k^0.5。波长远小于约 1.7 cm 时，起主要作用的是[[oberflaechenspannung]] σ：ω² = σ · k³ / ρ（ρ 为密度），所以 ω ∝ k^1.5。在两者之间，两种力都起作用，这两条简单规律都不适用。',
      en: 'Where do the exponents come from? On deep water (depth greater than about λ/2) it is mainly gravity that pulls the surface back: ω² = g · k, so ω ∝ k^0.5. For wavelengths far below about 1.7 cm mainly [[oberflaechenspannung|surface tension]] σ acts: ω² = σ · k³ / ρ with the density ρ, so ω ∝ k^1.5. In between both act, and neither of the two simple rules holds there.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Energie läuft mit dem Wellenkamm.“', zh: '“能量随波峰一起传播。”', en: '"The energy travels with the wave crest."' },
      fix: {
        de: 'Die Energie steckt dort, wo die Auslenkung groß ist, also in der Gruppe. Ein Kamm, der auf tiefem Wasser vorn aus der Gruppe läuft, wird flach; die Energie bleibt zurück.',
        zh: '能量在位移大的地方，也就是波群里。深水中从波群前端跑出去的波峰会变平，能量则留在后面。',
        en: 'The energy sits where the displacement is large, that is, in the group. A crest that runs out of the front of the group on deep water flattens; the energy stays behind.'
      }
    },
    {
      claim: { de: '„Die Gruppe ist immer langsamer als die Kämme.“', zh: '“波群总是比波峰慢。”', en: '"The group is always slower than the crests."' },
      fix: {
        de: 'Das gilt für Tiefwasserwellen, aber nicht allgemein. Bei reinen Kapillarwellen (viel kürzer als etwa 1,7 cm, auf tiefem Wasser) ist v_g = 1,5 · v_p: Die Gruppe ist schneller. Ohne Dispersion sind beide gleich.',
        zh: '深水波是这样，但并非普遍如此。纯毛细波（波长远小于约 1.7 cm，且在深水上）的 v_g = 1.5 · v_p，波群更快。没有色散时两者相等。',
        en: 'That is true for deep-water waves but not in general. For pure capillary waves (much shorter than about 1.7 cm, on deep water) v_g = 1.5 · v_p: the group is faster. Without dispersion the two are equal.'
      }
    },
    {
      claim: { de: '„Jeder Kamm bleibt erhalten und läuft ewig weiter.“', zh: '“每个波峰都会一直保留，永远向前跑。”', en: '"Every crest is preserved and runs on for ever."' },
      fix: {
        de: 'Nur ohne Dispersion behält das Paket seine Form. Sonst entstehen Kämme an einem Ende der Gruppe und verschwinden am anderen.',
        zh: '只有在没有色散时，波包才保持原形。否则波峰会在波群的一端产生，在另一端消失。',
        en: 'Only without dispersion does the packet keep its shape. Otherwise crests appear at one end of the group and vanish at the other.'
      }
    }
  ],
  life: {
    de: `**Dünung:** Eine Welle auf dem offenen, tiefen Ozean mit 10 s Periodendauer hat eine Gruppengeschwindigkeit von etwa 7,8 m/s. Für 1 000 km braucht ihre Gruppe rund 36 Stunden. Bei 15 s Periodendauer sind es nur etwa 24 Stunden. Darum kommen nach einem fernen Sturm zuerst die langen Wellen an.

**Teich:** Wirf einen größeren Stein in einen tiefen, ruhigen Teich und verfolge einen einzelnen Ring. Er taucht innen in der Ringgruppe auf, läuft nach außen und verschwindet an ihrem äußeren Rand.

**Glasfaser:** Ein kurzer Lichtpuls enthält mehrere Wellenlängen. Weil sie im Glas verschieden schnell sind, wird er auf langen Strecken in der Regel breiter. Folgen die Pulse zu dicht, verschwimmen sie ineinander.

In der nächsten Lektion, „Wie sich das Wasser in einer Welle bewegt“, schaust du unter die Oberfläche: Du verfolgst, welchen Weg die Wasserteilchen selbst nehmen.`,
    zh: `**涌浪：** 开阔的深海上，周期 10 s 的波，群速度约为 7.8 m/s。它的波群走完 1000 km 大约需要 36 小时。周期 15 s 时只需约 24 小时。所以远处风暴之后，先到岸的是长波。

**池塘：** 往一个又深又平静的池塘里扔一块较大的石头，盯住其中一个圆环。它在环状波群的内侧出现，向外移动，到波群外缘就消失了。

**光纤：** 一个短光脉冲含有多种波长。它们在玻璃中的速度不同，所以脉冲经过长距离后通常会变宽。如果脉冲排得太密，就会互相混在一起。

下一课“波中的水如何运动”要看水面以下：追踪水的粒子本身走过怎样的路线。`,
    en: `**Swell:** a wave on the open, deep ocean with a period of 10 s has a group velocity of about 7.8 m/s. Its group needs about 36 hours for 1,000 km. With a period of 15 s it takes only about 24 hours. That is why the long waves arrive first after a distant storm.

**Pond:** throw a larger stone into a deep, calm pond and follow a single ring. It appears on the inside of the group of rings, runs outwards and vanishes at its outer edge.

**Optical fibre:** a short light pulse contains several wavelengths. Because they travel at different speeds in glass, the pulse usually gets wider over long distances. If pulses follow each other too closely, they blur into one another.

In the next lesson, "How the water moves in a wave", you look below the surface: you follow the path the water particles themselves take.`
  },
  quiz: [
    {
      q: { de: 'Du verfolgst auf tiefem Wasser einen Kamm in einem Wellenpaket. Was passiert mit ihm?', zh: '你在深水上盯住波包里的一个波峰。它会怎样？', en: 'On deep water you follow one crest in a wave packet. What happens to it?' },
      options: [
        { de: 'Er läuft in der Gruppe nach vorn und verschwindet an ihrer Spitze.', zh: '它在波群中向前移动，在前端消失。', en: 'It moves forward through the group and vanishes at its head.' },
        { de: 'Er fällt in der Gruppe zurück und verschwindet an ihrem hinteren Ende.', zh: '它在波群中逐渐落后，在后端消失。', en: 'It drops back through the group and vanishes at its tail.' },
        { de: 'Er bleibt immer in der Mitte der Gruppe.', zh: '它一直停在波群中央。', en: 'It always stays in the middle of the group.' }
      ],
      answer: 0,
      explain: { de: 'Auf tiefem Wasser ist v_p = 2 · v_g. Der Kamm ist schneller als die Gruppe, holt sie von hinten ein und läuft vorn hinaus.', zh: '深水中 v_p = 2 · v_g。波峰比波群快，从后面追上来，又从前面跑出去。', en: 'On deep water v_p = 2 · v_g. The crest is faster than the group, catches up from behind and runs out at the front.' }
    },
    {
      q: { de: 'Ein Paket aus Kapillarwellen hat v_p = 30 cm/s. Es gilt v_g = 1,5 · v_p. Wie weit läuft die Gruppe in 10 s, wenn man die Dämpfung vernachlässigt?', zh: '某毛细波波包 v_p = 30 cm/s，且 v_g = 1.5 · v_p。忽略阻尼，波群 10 s 内走多远？', en: 'A packet of capillary waves has v_p = 30 cm/s. Here v_g = 1.5 · v_p. How far does the group travel in 10 s, ignoring damping?' },
      options: [
        { de: '4,5 m', zh: '4.5 m', en: '4.5 m' },
        { de: '3 m', zh: '3 m', en: '3 m' },
        { de: '2 m', zh: '2 m', en: '2 m' }
      ],
      answer: 0,
      explain: { de: 'v_g = 1,5 · 30 cm/s = 45 cm/s. In 10 s sind das 450 cm = 4,5 m.', zh: 'v_g = 1.5 · 30 cm/s = 45 cm/s。10 s 走 450 cm = 4.5 m。', en: 'v_g = 1.5 · 30 cm/s = 45 cm/s. In 10 s that is 450 cm = 4.5 m.' }
    },
    {
      q: { de: 'Für eine andere Wellenart gilt ω = C · k². Wie groß ist v_g?', zh: '另一种波满足 ω = C · k²。v_g 是多少？', en: 'For another kind of wave ω = C · k². What is v_g?' },
      options: [
        { de: '2 · v_p', zh: '2 · v_p', en: '2 · v_p' },
        { de: 'v_p', zh: 'v_p', en: 'v_p' },
        { de: 'v_p / 2', zh: 'v_p / 2', en: 'v_p / 2' }
      ],
      answer: 0,
      explain: { de: 'dω / dk = 2 · C · k, und ω / k = C · k. Also ist v_g = 2 · v_p.', zh: 'dω / dk = 2 · C · k，而 ω / k = C · k。所以 v_g = 2 · v_p。', en: 'dω / dk = 2 · C · k, and ω / k = C · k. So v_g = 2 · v_p.' }
    }
  ],
  ledger: [
    { v: 0.5, calc: () => 0.5 * 1, note: 'vg deep water (n = 0.5, vp = 1)' },
    { v: 1.5, calc: () => 1.5 * 1, note: 'vg capillary (n = 1.5)' },
    { v: 4, calc: () => 0.5 * 8, note: 'group x, deep water, t = 8' },
    { v: 12, calc: () => 1.5 * 8, note: 'group x, capillary, t = 8' },
    { v: 8, calc: () => 1 * 8, note: 'crest x at t = 8' },
    { v: 9, calc: () => { let re = 0, im = 0, w = 0; for (let i = 0; i < 81; i++) { const q = 0.55 + 0.9 * i / 80, k = 2 * Math.PI * q, a = Math.exp(-((k - 2 * Math.PI) ** 2) * 1.2 * 1.2 / 2), p = k * 12 - 2 * Math.PI * Math.pow(q, 1.5) * 8; re += a * Math.cos(p); im += a * Math.sin(p); w += a; } return Math.round((1 - Math.hypot(re, im) / w) * 100); }, note: 'capillary envelope peak drop at t = 8 in %' },
    { v: 7.8, calc: () => Math.round(9.81 * 10 / (4 * Math.PI) * 10) / 10, note: 'vg = gT/(4π), T = 10 s' },
    { v: 36, calc: () => Math.round(1e6 / (9.81 * 10 / (4 * Math.PI)) / 3600), note: 'hours for 1000 km, T = 10 s' },
    { v: 24, calc: () => Math.round(1e6 / (9.81 * 15 / (4 * Math.PI)) / 3600), note: 'hours for 1000 km, T = 15 s' },
    { v: 1.7, calc: () => Math.round(2 * Math.PI * Math.sqrt(0.072 / (1000 * 9.81)) * 1000) / 10, note: 'crossover wavelength in cm' },
    { v: 45, calc: () => 1.5 * 30, note: 'quiz 2 vg in cm/s' },
    { v: 450, calc: () => 45 * 10, note: 'quiz 2 distance in cm' },
    { v: 4.5, calc: () => 450 / 100, note: 'quiz 2 in m' }
  ]
});
