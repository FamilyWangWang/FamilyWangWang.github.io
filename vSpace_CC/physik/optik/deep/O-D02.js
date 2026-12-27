/* O-D02 · Wissen: Beugung / 光的衍射 / Diffraction */
Lab.deep({
  id: 'O-D02',
  lead: {
    de: 'Licht, das durch einen sehr engen Spalt tritt, läuft nicht als schmaler Streifen weiter, sondern breitet sich dahinter aus: Es wird [[beugung|gebeugt]]. Das Beugungsbild eines Einzelspalts hat sein erstes Minimum bei **b · sin α = λ** – je enger der Spalt oder je länger die Wellenlänge, desto breiter das Bild.',
    zh: '光通过很窄的缝以后，并不是沿着一条窄带继续前进，而是在缝后散开：这就是[[beugung|衍射]]。单缝衍射图样的第一个极小在 **b · sin α = λ** 处——缝越窄或波长越长，图样就越宽。',
    en: 'Light that passes through a very narrow slit does not continue as a narrow strip but spreads out behind it: it is [[beugung|diffracted]]. The first minimum of the single-slit pattern is at **b · sin α = λ** – the narrower the slit or the longer the wavelength, the wider the pattern.'
  },
  seen: {
    de: `Ein roter Laser (λ = 650 nm) leuchtete durch einen Spalt der Breite b = 0,2 mm auf einen Schirm in a = 2 m Entfernung. Nach der Strahlenoptik müsste dort ein Streifen von 0,2 mm Breite liegen. Gesehen hast du einen breiten hellen Fleck, begleitet von dunklen Stellen und schwächeren Nebenmaxima.

Die gelbe Messmarke hast du auf das erste Minimum rechts vom Hauptfleck geschoben: x = 6,5 mm. Der Hauptfleck reicht also von −6,5 mm bis +6,5 mm und ist 13 mm breit – 65-mal so breit wie der Spalt.

Danach hast du einzeln verändert, was du verändern darfst:

<table><tr><th>Laser</th><th>Spalt b</th><th>Abstand a</th><th>erstes Minimum x</th></tr><tr><td>rot, 650 nm</td><td>0,2 mm</td><td>2 m</td><td>6,5 mm</td></tr><tr><td>rot, 650 nm</td><td>0,1 mm</td><td>2 m</td><td>13,0 mm</td></tr><tr><td>grün, 532 nm</td><td>0,2 mm</td><td>2 m</td><td>5,3 mm</td></tr></table>

Die Tabelle des Labors hat aus jeder Messung die Wellenlänge zurückgerechnet, und zwar mit λ = b · x / a.`,
    zh: `一束红色激光（λ = 650 nm）通过宽 b = 0.2 mm 的缝，照到 a = 2 m 远的光屏上。按照几何光学，那里应该是一条 0.2 mm 宽的亮带。你看到的却是一个很宽的亮斑，旁边有暗处和较弱的次极大。

你把黄色测量标记移到中央亮斑右边的第一个极小：x = 6.5 mm。所以中央亮斑从 −6.5 mm 延伸到 +6.5 mm，宽 13 mm——是缝宽的 65 倍。

之后你每次只改变一个允许改变的量：

<table><tr><th>激光</th><th>缝宽 b</th><th>距离 a</th><th>第一个极小 x</th></tr><tr><td>红光，650 nm</td><td>0.2 mm</td><td>2 m</td><td>6.5 mm</td></tr><tr><td>红光，650 nm</td><td>0.1 mm</td><td>2 m</td><td>13.0 mm</td></tr><tr><td>绿光，532 nm</td><td>0.2 mm</td><td>2 m</td><td>5.3 mm</td></tr></table>

实验室的表格根据每次测量用 λ = b · x / a 反算出了波长。`,
    en: `A red laser (λ = 650 nm) shone through a slit of width b = 0.2 mm onto a screen a = 2 m away. According to ray optics there should be a strip 0.2 mm wide. What you saw was a wide bright patch, accompanied by dark spots and weaker side maxima.

You moved the yellow mark onto the first minimum to the right of the central patch: x = 6.5 mm. So the central patch reaches from −6.5 mm to +6.5 mm and is 13 mm wide – 65 times as wide as the slit.

Then you changed one allowed quantity at a time:

<table><tr><th>Laser</th><th>slit b</th><th>distance a</th><th>first minimum x</th></tr><tr><td>red, 650 nm</td><td>0.2 mm</td><td>2 m</td><td>6.5 mm</td></tr><tr><td>red, 650 nm</td><td>0.1 mm</td><td>2 m</td><td>13.0 mm</td></tr><tr><td>green, 532 nm</td><td>0.2 mm</td><td>2 m</td><td>5.3 mm</td></tr></table>

The lab's table worked out the wavelength from every reading with λ = b · x / a.`
  },
  why: {
    de: `Nach dem [[huygens_prinzip|huygensschen Prinzip]] ist jeder Punkt im Spalt der Ausgangspunkt einer kreisförmigen Elementarwelle. Hinter dem Spalt überlagern sich alle diese Wellen. Was auf dem Schirm ankommt, hängt davon ab, wie sich die Wellen an einem Punkt addieren – also vom [[gangunterschied]] zwischen ihnen.

**Geradeaus (α = 0):** Alle Wege zur Schirmmitte sind gleich lang. Alle Elementarwellen kommen im Takt an und verstärken sich: das helle Hauptmaximum.

**Schräg unter dem Winkel α:** Der Weg von der unteren Spaltkante ist länger als der von der oberen, und zwar um b · sin α. Ist dieser Unterschied genau eine Wellenlänge, passiert Folgendes: Teile den Spalt in eine obere und eine untere Hälfte. Zu jedem Punkt der oberen Hälfte gibt es einen Punkt der unteren, der um b/2 tiefer liegt, und die beiden haben einen Gangunterschied von λ/2. Sie löschen sich gegenseitig aus. Weil das für jedes Paar gilt, kommt in dieser Richtung gar kein Licht an – das erste Minimum.

Daraus folgt die Rechnung der Messung: Der kleine Winkel ist sin α = x / a = 6,5 mm / 2000 mm = 0,00325. Damit ergibt b · sin α = 0,2 mm · 0,00325 = 0,00065 mm = 650 nm = λ.

Warum gibt ein engerer Spalt ein breiteres Bild? In sin α = λ / b steht b im Nenner. Halbiert man b, verdoppelt sich sin α – das Bild wird doppelt so breit. Genauso wächst das Bild, wenn λ größer wird. Der Winkel ist umso größer, je näher b an λ kommt. Im Labor ist b = 0,2 mm rund 308-mal so groß wie λ, der Winkel nur etwa 0,19° – sichtbar wird er erst durch die 2 m Abstand zum Schirm. Bei einer Tür (Meter) und Licht (unter 1 µm) ist der Winkel winzig, bei Schall (Zentimeter bis Meter) dagegen nicht.

**Nebenmaxima:** Zwischen den Minima liegen schwache helle Streifen. Das erste Nebenmaximum liegt nicht in der Mitte zwischen den Minima 6,5 mm und 13,0 mm, sondern bei etwa dem 1,43-Fachen von x₁, also bei ca. 9,3 mm. Es hat nur rund 4,7 % der Helligkeit der Mitte, die weiteren sind noch schwächer. Jedes Nebenmaximum ist nur halb so breit wie das Hauptmaximum (x₁ statt 2 · x₁).

Zum Vergleich: Wasserwellen laufen hinter einer schmalen Hafeneinfahrt in einem Fächer ins Becken. Licht tut dasselbe – nur ist seine Wellenlänge viel kleiner, also braucht man einen viel engeren Spalt.`,
    zh: `按照[[huygens_prinzip]]，缝中的每一点都是一个圆形子波的波源。缝后所有这些子波相互叠加。光屏上某一点收到什么，取决于这些波在那里如何相加——也就是它们之间的[[gangunterschied]]。

**正前方（α = 0）：** 到光屏中央的所有路程一样长。所有子波同步到达，相互加强：这就是明亮的中央主极大。

**斜向角度 α：** 从缝的下边缘出发的路程比上边缘出发的长，多出 b · sin α。当这个差恰好是一个波长时，情形如下：把缝分成上、下两半。上半部分的每一点，在下半部分都有一个低 b/2 的对应点，两者的波程差是 λ/2。它们相互抵消。因为每一对都是如此，这个方向上完全没有光到达——这就是第一个极小。

由此得到测量的计算：小角度时 sin α = x / a = 6.5 mm / 2000 mm = 0.00325。于是 b · sin α = 0.2 mm × 0.00325 = 0.00065 mm = 650 nm = λ。

为什么缝越窄，图样反而越宽？在 sin α = λ / b 中，b 在分母上。b 减半，sin α 就加倍——图样宽度加倍。同样，λ 变大，图样也变宽。b 越接近 λ，角度越大。实验室里 b = 0.2 mm 约是 λ 的 308 倍，角度只有约 0.19°——要靠 2 m 的光屏距离才看得出来。门（米的量级）和光（不到 1 µm）相比，角度小得微不足道；声波（几厘米到几米）则不然。

**次极大：** 极小之间还有较弱的亮纹。第一个次极大不在极小 6.5 mm 与 13.0 mm 的正中间，而在约 x₁ 的 1.43 倍处，即约 9.3 mm。它的亮度只有中央的约 4.7 %，更外面的更弱。每个次极大的宽度只有主极大的一半（x₁ 而不是 2 · x₁）。

比较一下：如果港口入口不比波长宽多少，水波就会扇形地进入港池。光也一样——只是光的波长小得多，所以需要窄得多的缝。`,
    en: `By [[huygens_prinzip]], every point in the slit is the source of a circular wavelet. Behind the slit all these wavelets overlap. What arrives at the screen depends on how the waves add up at a point – that is, on the [[gangunterschied]] between them.

**Straight ahead (α = 0):** all paths to the centre of the screen are equally long. All wavelets arrive in step and reinforce each other: the bright central maximum.

**Obliquely at angle α:** the path from the lower edge of the slit is longer than the one from the upper edge, by b · sin α. Suppose this difference is exactly one wavelength. Split the slit into an upper and a lower half. For every point in the upper half there is a point in the lower half b/2 further down, and the two have a path difference of λ/2. They cancel each other. Because this holds for every pair, no light at all arrives in this direction – the first minimum.

That gives the calculation for the measurement: for small angles sin α = x / a = 6.5 mm / 2000 mm = 0.00325. So b · sin α = 0.2 mm × 0.00325 = 0.00065 mm = 650 nm = λ.

Why does a narrower slit give a wider pattern? In sin α = λ / b, b is in the denominator. Halve b and sin α doubles – the pattern becomes twice as wide. It also grows when λ grows. The angle is larger the closer b comes to λ. In the lab b = 0.2 mm is about 308 times λ, the angle only about 0.19° – it becomes visible only through the 2 m to the screen. For a door (metres) and light (below 1 µm) the angle is tiny; for sound (centimetres to metres) it is not.

**Side maxima:** between the minima lie weak bright strips. The first side maximum is not midway between the minima at 6.5 mm and 13.0 mm but at about 1.43 times x₁, i.e. about 9.3 mm. It has only about 4.7 % of the brightness of the centre; the further ones are weaker still. Each side maximum is only half as wide as the central one (x₁ instead of 2 · x₁).

For comparison: water waves behind a harbour entrance spread in a fan into the harbour basin if the entrance is not much wider than the wavelength. Light does the same – only its wavelength is much smaller, so you need a much narrower slit.`
  },
  formula: {
    intro: {
      de: 'Die Bedingung für Auslöschung beim Einzelspalt: Teilt man den Spalt in 2k gleiche Streifen, löschen sich immer zwei benachbarte aus, sobald der Gangunterschied zwischen den Spaltkanten k Wellenlängen beträgt.',
      zh: '单缝的消光条件：把缝分成 2k 个相等的窄条，只要缝的两个边缘之间的波程差是 k 个波长，相邻的两条就总是相互抵消。',
      en: 'The condition for cancellation at a single slit: split the slit into 2k equal strips; whenever the path difference between the edges is k wavelengths, neighbouring strips always cancel in pairs.'
    },
    eq: 'b · sin α = k · λ    (k = 1, 2, 3, …)    für kleine α:  x_k = k · λ · a / b',
    read: {
      de: 'b mal Sinus alpha gleich k mal Lambda. Beim ersten Minimum ist k = 1.',
      zh: 'b 乘以 sin α 等于 k 乘以 λ。第一个极小时 k = 1。',
      en: 'b times sine alpha equals k times lambda. For the first minimum k = 1.'
    },
    symbols: [
      ['b', { de: 'Spaltbreite in m (oder mm)', zh: '缝宽，单位 m（或 mm）', en: 'slit width in m (or mm)' }],
      ['α', { de: 'Winkel zwischen Geradeausrichtung und der Richtung zum Minimum', zh: '正前方方向与极小方向之间的夹角', en: 'angle between straight ahead and the direction of the minimum' }],
      ['k', { de: 'Ordnung des Minimums: 1, 2, 3, … (k = 0 ist das Hauptmaximum, kein Minimum)', zh: '极小的级次：1、2、3……（k = 0 是主极大，不是极小）', en: 'order of the minimum: 1, 2, 3, … (k = 0 is the central maximum, not a minimum)' }],
      ['λ', { de: 'Wellenlänge in m (oder nm)', zh: '波长，单位 m（或 nm）', en: 'wavelength in m (or nm)' }],
      ['x_k', { de: 'Abstand des k-ten Minimums von der Schirmmitte in mm', zh: '第 k 个极小到屏中央的距离，单位 mm', en: 'distance of the k-th minimum from the centre of the screen in mm' }],
      ['a', { de: 'Abstand Spalt – Schirm in m (oder mm)', zh: '缝到光屏的距离，单位 m（或 mm）', en: 'distance slit – screen in m (or mm)' }]
    ],
    example: {
      de: `Rot (650 nm), b = 0,2 mm, a = 2 m: x₁ = λ · a / b = 650 nm · 2000 mm / 0,2 mm = 650 · 10⁻⁶ mm · 10 000 = **6,5 mm**.

Das zweite Minimum (k = 2) liegt doppelt so weit draußen, bei **13,0 mm**. Es zählt zu b = 0,2 mm, nicht zu der Messung mit b = 0,1 mm.

Grün (532 nm) mit b = 0,2 mm: x₁ = 532 nm · 2000 mm / 0,2 mm = 5,32 mm ≈ **5,3 mm**. Umgekehrt: λ = b · x / a = 0,2 mm · 5,32 mm / 2000 mm = 0,000532 mm = 532 nm.`,
      zh: `红光（650 nm），b = 0.2 mm，a = 2 m：x₁ = λ · a / b = 650 nm × 2000 mm / 0.2 mm = 650 × 10⁻⁶ mm × 10 000 = **6.5 mm**。

第二个极小（k = 2）在两倍远处，即 **13.0 mm**。它对应 b = 0.2 mm，而不是 b = 0.1 mm 的那次测量。

绿光（532 nm），b = 0.2 mm：x₁ = 532 nm × 2000 mm / 0.2 mm = 5.32 mm ≈ **5.3 mm**。反过来：λ = b · x / a = 0.2 mm × 5.32 mm / 2000 mm = 0.000532 mm = 532 nm。`,
      en: `Red (650 nm), b = 0.2 mm, a = 2 m: x₁ = λ · a / b = 650 nm · 2000 mm / 0.2 mm = 650 · 10⁻⁶ mm · 10,000 = **6.5 mm**.

The second minimum (k = 2) lies twice as far out, at **13.0 mm**. It belongs to b = 0.2 mm, not to the measurement with b = 0.1 mm.

Green (532 nm) with b = 0.2 mm: x₁ = 532 nm · 2000 mm / 0.2 mm = 5.32 mm ≈ **5.3 mm**. Conversely: λ = b · x / a = 0.2 mm · 5.32 mm / 2000 mm = 0.000532 mm = 532 nm.`
    },
    deeper: {
      de: 'Was ist, wenn b kleiner als λ ist? Dann wäre sin α = λ / b größer als 1 – das gibt es nicht. Es gibt kein Minimum mehr, das Licht breitet sich hinter dem Spalt über den ganzen Halbraum aus. Außerdem gilt x = a · tan α, nicht a · sin α. Bei den hier kleinen Winkeln (sin α = 0,00325) sind die Werte praktisch gleich. Für große Winkel muss man tan α verwenden – das Labor rechnet so.',
      zh: '如果 b 比 λ 还小会怎样？那么 sin α = λ / b 会大于 1——这是不可能的。于是不再有极小，光在缝后散布到整个半空间。另外严格地说 x = a · tan α，而不是 a · sin α。在这里的小角度（sin α = 0.00325）下，两者几乎相等。大角度时必须用 tan α——实验室就是这样计算的。',
      en: 'What if b is smaller than λ? Then sin α = λ / b would be greater than 1 – impossible. There is no minimum any more; the light spreads over the whole half-space behind the slit. Also, strictly x = a · tan α, not a · sin α. For the small angles here (sin α = 0.00325) the two are practically equal. For large angles you must use tan α – the lab does so.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beugung gibt es nur bei ganz engen Spalten.“', zh: '“只有很窄的缝才有衍射。”', en: '"Diffraction only happens at very narrow slits."' },
      fix: {
        de: 'Beugung tritt an jeder Öffnung und jeder Kante auf. Sie ist nur dann gut zu sehen, wenn die Öffnung nicht viel größer ist als die Wellenlänge. Bei breiten Öffnungen ist das Beugungsbild so schmal, dass man den Rand für scharf hält.',
        zh: '任何开口、任何边缘都会产生衍射。只有当开口比波长大不了多少时，它才容易看出来。开口很宽时，衍射图样非常窄，边缘看上去就像是清晰的。',
        en: 'Diffraction occurs at every opening and every edge. It is only easy to see when the opening is not much bigger than the wavelength. With wide openings the pattern is so narrow that the edge looks sharp.'
      }
    },
    {
      claim: { de: '„Ein engerer Spalt macht das Bild kleiner, weil weniger Licht durchkommt.“', zh: '“缝变窄，通过的光变少，所以图样变小。”', en: '"A narrower slit makes the pattern smaller, because less light gets through."' },
      fix: {
        de: 'Das Bild wird breiter und schwächer. Die Breite folgt aus sin α = λ / b: Halbe Spaltbreite heißt doppelte Breite – im Labor von 13 mm auf 26 mm. Dass weniger Licht durchkommt, macht das Bild nur dunkler.',
        zh: '图样变宽、变暗。宽度由 sin α = λ / b 决定：缝宽减半，图样宽度加倍——在实验室里从 13 mm 变成 26 mm。通过的光少了，只会让图样变暗。',
        en: 'The pattern becomes wider and dimmer. Its width follows from sin α = λ / b: half the slit width means double the width – in the lab from 13 mm to 26 mm. Less light getting through only makes it darker.'
      }
    },
    {
      claim: { de: '„Am Minimum kommt kein Licht durch den Spalt.“', zh: '“在极小处，没有光通过缝。”', en: '"At a minimum no light passes through the slit."' },
      fix: {
        de: 'Das Licht geht durch den ganzen Spalt. Die Elementarwellen aller Spaltpunkte treffen am Minimum aber so zusammen, dass sie sich paarweise auslöschen. Die Energie geht nicht verloren, sie landet an anderen Stellen.',
        zh: '光是通过整条缝的。但在极小处，来自各点的子波成对相遇并相互抵消。能量并没有消失，而是到了光屏上的其他位置。',
        en: 'The light goes through the whole slit. But at the minimum the wavelets from all points meet in such a way that they cancel in pairs. The energy is not destroyed; it ends up at other places on the screen.'
      }
    },
    {
      claim: { de: '„Alle Maxima sind etwa gleich hell.“', zh: '“所有极大的亮度差不多。”', en: '"All maxima are about equally bright."' },
      fix: {
        de: 'Beim Einzelspalt dominiert das Hauptmaximum. Das erste Nebenmaximum hat nur rund 4,7 % der Helligkeit, die weiteren sind noch schwächer.',
        zh: '单缝时中央主极大占主导。第一个次极大只有大约 4.7 % 的亮度，更外面的更弱。',
        en: 'At a single slit the central maximum dominates. The first side maximum has only about 4.7 % of the brightness; the further ones are weaker still.'
      }
    }
  ],
  life: {
    de: `**Mikroskop und Fernrohr:** Auch die kreisförmige Öffnung einer Linse beugt das Licht. Ein Punkt wird deshalb nie als Punkt abgebildet, sondern als kleiner Fleck mit Ringen. Zwei dicht benachbarte Punkte verschwimmen zu einem – so begrenzt die Beugung die Auflösung.

**Laser am Haar:** Hält man ein dünnes Haar in einen Laserstrahl, entsteht auf der Wand ein Muster mit Minima, ähnlich wie bei einem Spalt. Aus dem Abstand der Minima lässt sich die Dicke des Haars berechnen.

**Schall um die Ecke:** Schall hat Wellenlängen von einigen Zentimetern bis Metern, ähnlich groß wie Türen und Hausecken. Er wird dort stark gebeugt, deshalb hörst du jemanden um die Ecke. Licht dagegen hat unter 1 µm Wellenlänge, deshalb siehst du ihn nicht.

**Wie es weitergeht:** In der nächsten Lektion, „Interferenz am Doppelspalt“, sind es zwei Spalte, deren Wellen sich überlagern.`,
    zh: `**显微镜和望远镜：** 透镜的圆形开口同样会使光衍射。所以一个点不会成像为一个点，而是成一个带环的小亮斑。两个靠得很近的点就会模糊成一个——因此衍射限制了一切显微镜和望远镜的分辨本领。

**激光照在头发上：** 把一根细头发放进激光束里，墙上会出现带有极小的图样，类似于缝的衍射图样。根据极小的间距可以算出头发的粗细。

**拐角处的声音：** 声波的波长从几厘米到几米，与门和墙角差不多大。声波在那里强烈衍射，所以你能听到拐角那边的人说话。光的波长不到 1 µm，所以你看不到对方。

**接下来：** 下一课“双缝干涉”中，是两条缝，它们发出的波相互叠加。`,
    en: `**Microscope and telescope:** the circular opening of a lens also diffracts light. So a point is never imaged as a point but as a small spot with rings. Two points very close together then blur into one – this is why diffraction limits the resolution of every microscope and telescope.

**Laser on a hair:** hold a thin hair in a laser beam and a pattern with minima appears on the wall, similar to that of a slit. From the spacing of the minima you can calculate the thickness of the hair.

**Sound round the corner:** sound has wavelengths from a few centimetres to metres, similar in size to doors and house corners. It is strongly diffracted there, which is why you hear someone round the corner. Light has a wavelength below 1 µm, so you do not see them.

**What comes next:** in the next lesson, "Double-slit interference", there are two slits, and their waves overlap.`
  },
  quiz: [
    {
      q: { de: 'Ein Einzelspalt der Breite 0,05 mm wird mit rotem Laserlicht (650 nm) beleuchtet, der Schirm ist 2 m entfernt. Wie weit liegt das erste Minimum von der Mitte entfernt (kleine Winkel)?', zh: '宽 0.05 mm 的单缝用红色激光（650 nm）照射，光屏距离 2 m。第一个极小到中央的距离是多少（小角度）？', en: 'A single slit of width 0.05 mm is lit with red laser light (650 nm), the screen is 2 m away. How far from the centre is the first minimum (small angles)?' },
      options: [
        { de: '26 mm', zh: '26 mm', en: '26 mm' },
        { de: '6,5 mm', zh: '6.5 mm', en: '6.5 mm' },
        { de: '13 mm', zh: '13 mm', en: '13 mm' },
        { de: '1,6 mm', zh: '1.6 mm', en: '1.6 mm' }
      ],
      answer: 0,
      explain: { de: 'x₁ = λ · a / b = 650 nm · 2000 mm / 0,05 mm = 26 mm. Der Spalt ist ein Viertel so breit wie die 0,2 mm im Experiment, also ist das Bild viermal so breit: 4 · 6,5 mm = 26 mm.', zh: 'x₁ = λ · a / b = 650 nm × 2000 mm / 0.05 mm = 26 mm。这条缝的宽度是实验中 0.2 mm 的四分之一，所以图样宽四倍：4 × 6.5 mm = 26 mm。', en: 'x₁ = λ · a / b = 650 nm · 2000 mm / 0.05 mm = 26 mm. The slit is a quarter as wide as the 0.2 mm in the experiment, so the pattern is four times as wide: 4 · 6.5 mm = 26 mm.' }
    },
    {
      q: { de: 'Violettes Licht (405 nm) fällt auf einen Spalt mit b = 0,2 mm, Schirm 2 m entfernt. Wo liegt das erste Minimum (kleine Winkel)?', zh: '紫光（405 nm）照射 b = 0.2 mm 的缝，光屏距离 2 m。第一个极小在哪里（小角度）？', en: 'Violet light (405 nm) falls on a slit with b = 0.2 mm, screen 2 m away. Where is the first minimum (small angles)?' },
      options: [
        { de: 'Bei 4,05 mm', zh: '4.05 mm 处', en: 'At 4.05 mm' },
        { de: 'Bei 6,5 mm', zh: '6.5 mm 处', en: 'At 6.5 mm' },
        { de: 'Bei 10,6 mm', zh: '10.6 mm 处', en: 'At 10.6 mm' },
        { de: 'Bei 0,405 mm', zh: '0.405 mm 处', en: 'At 0.405 mm' }
      ],
      answer: 0,
      explain: { de: 'x₁ = 405 nm · 2000 mm / 0,2 mm = 4,05 mm. Violett ist kurzwelliger als Rot (6,5 mm) und Grün (5,3 mm), also liegt das Minimum näher an der Mitte.', zh: 'x₁ = 405 nm × 2000 mm / 0.2 mm = 4.05 mm。紫光波长比红光（6.5 mm）和绿光（5.3 mm）更短，所以极小更靠近中央。', en: 'x₁ = 405 nm · 2000 mm / 0.2 mm = 4.05 mm. Violet has a shorter wavelength than red (6.5 mm) and green (5.3 mm), so the minimum is closer to the centre.' }
    },
    {
      q: { de: 'Ein Einzelspalt wird mit demselben Laser beleuchtet. Was zeigt das Beugungsbild, wenn man den Schirm doppelt so weit weg stellt (b und λ gleich)?', zh: '同一个激光照射同一条单缝。把光屏移到两倍远处（b 和 λ 不变），衍射图样会怎样？', en: 'A single slit is lit by the same laser. What happens to the pattern if the screen is placed twice as far away (b and λ unchanged)?' },
      options: [
        { de: 'Alle Minima liegen doppelt so weit von der Mitte entfernt.', zh: '所有极小到中央的距离都变成两倍。', en: 'All minima lie twice as far from the centre.' },
        { de: 'Die Minima liegen halb so weit von der Mitte entfernt.', zh: '所有极小到中央的距离都变成一半。', en: 'All minima lie half as far from the centre.' },
        { de: 'Die Minima bleiben an derselben Stelle.', zh: '极小的位置不变。', en: 'The minima stay in the same place.' }
      ],
      answer: 0,
      explain: { de: 'Der Winkel α ist durch sin α = λ / b festgelegt und ändert sich nicht. Doppelter Abstand a ergibt x = a · tan α, also doppeltes x.', zh: '角度 α 由 sin α = λ / b 决定，不会改变。距离 a 加倍，则 x = a · tan α 也加倍。', en: 'The angle α is fixed by sin α = λ / b and does not change. Double the distance a gives x = a · tan α, so double x.' }
    }
  ],
  ledger: [
    { v: 6.5, calc: () => 2000 * Math.tan(Math.asin(650e-6 / 0.2)), note: 'first minimum, 650 nm, b = 0.2 mm, a = 2 m, in mm' },
    { v: 13, calc: () => 2 * 6.5, note: 'central patch width in mm' },
    { v: 65, calc: () => 13 / 0.2, note: 'patch width / slit width' },
    { v: 13, calc: () => 2000 * Math.tan(Math.asin(650e-6 / 0.1)), note: 'first minimum, b = 0.1 mm, in mm' },
    { v: 5.3, calc: () => 2000 * Math.tan(Math.asin(532e-6 / 0.2)), note: 'first minimum, 532 nm, in mm (sim shows 1 decimal)' },
    { v: 5.32, calc: () => 2000 * Math.tan(Math.asin(532e-6 / 0.2)), note: 'same with 2 decimals' },
    { v: 0.00325, calc: () => 6.5 / 2000, note: 'x / a' },
    { v: 0.00065, calc: () => 0.2 * 0.00325, note: 'b · sin α in mm' },
    { v: 9.3, calc: () => 6.5 * 4.4934 / Math.PI, note: 'first side maximum in mm' },
    { v: 1.43, calc: () => 4.4934 / Math.PI, note: 'first side maximum in units of x1 (not 1.5)' },
    { v: 308, calc: () => 0.2 / 650e-6, note: 'b / lambda (rounded)' },
    { v: 0.19, calc: () => Math.atan(6.5 / 2000) * 180 / Math.PI, note: 'angle of first minimum in degrees' },
    { v: 4.7, calc: () => 100 * (Math.sin(4.4934) / 4.4934) ** 2, note: 'first side maximum relative intensity in %' },
    { v: 0.000532, calc: () => 0.2 * 5.32 / 2000, note: 'lambda in mm' },
    { v: 26, calc: () => 2 * 13, note: 'pattern width at b = 0.1 mm in mm (twice 13 mm)' },
    { v: 4.05, calc: () => 405e-6 * 2000 / 0.2, note: 'quiz: violet first minimum in mm' },
    { v: 26, calc: () => 650e-6 * 2000 / 0.05, note: 'quiz: b = 0.05 mm, first minimum in mm' },
    { v: 1.6, calc: () => 6.5 / 4, note: 'quiz wrong option (distractor)' },
    { v: 10.6, calc: () => 2 * 5.32, note: 'quiz wrong option (distractor)' }
  ]
});
