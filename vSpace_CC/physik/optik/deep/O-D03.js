/* O-D03 · Wissen: Interferenz am Doppelspalt / 双缝干涉 / Double-slit interference */
Lab.deep({
  id: 'O-D03',
  lead: {
    de: 'Zwei [[kohaerent]]e Wellen aus zwei Spalten überlagern sich auf dem Schirm: Wo der [[gangunterschied]] ein ganzes Vielfaches der Wellenlänge ist, verstärken sie sich (hell), wo er ein ungerades Vielfaches der halben Wellenlänge ist, löschen sie sich aus (dunkel). Das ist [[interferenz]]. Der Abstand benachbarter heller Streifen ist **Δx = λ · a / g**.',
    zh: '两个[[kohaerent]]光源（两条缝）发出的波在光屏上叠加：[[gangunterschied]]是波长的整数倍处，两列波相互加强（亮）；是半波长的奇数倍处，相互抵消（暗）。这就是[[interferenz]]。相邻亮纹的间距为 **Δx = λ · a / g**。',
    en: 'Two [[kohaerent]] waves from two slits overlap on the screen: where the [[gangunterschied]] is a whole multiple of the wavelength they reinforce (bright), where it is an odd multiple of half a wavelength they cancel (dark). That is [[interferenz]]. The spacing of neighbouring bright fringes is **Δx = λ · a / g**.'
  },
  seen: {
    de: `Der Laser beleuchtete einen Doppelspalt mit dem Spaltabstand g = 0,5 mm; der Schirm stand a = 2 m dahinter. Auf dem Schirm sahst du eine Folge heller und dunkler Streifen, in der Mitte das Maximum 0. Du hast es dreimal ausgemessen, immer am **3. hellen Streifen** rechts von der Mitte:

<table><tr><th>Laser</th><th>g</th><th>x₃</th><th>Δx = x₃ / 3</th></tr><tr><td>rot, λ = 650 nm</td><td>0,5 mm</td><td>7,8 mm</td><td>2,6 mm</td></tr><tr><td>rot, λ = 650 nm</td><td>0,25 mm</td><td>15,6 mm</td><td>5,2 mm</td></tr><tr><td>grün, λ = 532 nm</td><td>0,5 mm</td><td>6,4 mm</td><td>2,13 mm</td></tr></table>

Beim zweiten Versuch hast du den Spaltabstand halbiert: Die Streifen rückten auseinander, der Streifenabstand verdoppelte sich. Beim dritten Versuch hast du statt Rot Grün genommen: Die kürzere Wellenlänge ergab engere Streifen. Die Tabelle des Labors hat aus x₃ jeweils die Wellenlänge zurückgerechnet: λ = g · x₃ / (3a). Für Rot kam 650 nm heraus, für Grün 532 nm – mit einem Lineal am Schirm.

Die dunklen Streifen liegen genau in der Mitte zwischen zwei hellen. Der erste dunkle Streifen neben der Mitte läge bei x = 1,3 mm.`,
    zh: `激光照亮了双缝，双缝间距 g = 0.5 mm，光屏在后方 a = 2 m 处。光屏上出现一排明暗相间的条纹，中央是第 0 级极大。你测了三次，每次都测中央右侧的**第 3 条亮纹**：

<table><tr><th>激光</th><th>g</th><th>x₃</th><th>Δx = x₃ / 3</th></tr><tr><td>红光，λ = 650 nm</td><td>0.5 mm</td><td>7.8 mm</td><td>2.6 mm</td></tr><tr><td>红光，λ = 650 nm</td><td>0.25 mm</td><td>15.6 mm</td><td>5.2 mm</td></tr><tr><td>绿光，λ = 532 nm</td><td>0.5 mm</td><td>6.4 mm</td><td>2.13 mm</td></tr></table>

第二次你把双缝间距减半：条纹向外分开，条纹间距加倍。第三次你把红光换成绿光：波长更短，条纹更密。实验室的表格每次都由 x₃ 反算出波长：λ = g · x₃ / (3a)。红光得到 650 nm，绿光得到 532 nm——只用了光屏上的一把尺子。

暗纹正好位于两条亮纹的中间。紧挨中央的第一条暗纹在 x = 1.3 mm 处。`,
    en: `The laser lit a double slit with slit distance g = 0.5 mm; the screen stood a = 2 m behind it. On the screen you saw a row of bright and dark fringes, with maximum 0 in the middle. You measured three times, always at the **3rd bright fringe** to the right of the middle:

<table><tr><th>laser</th><th>g</th><th>x₃</th><th>Δx = x₃ / 3</th></tr><tr><td>red, λ = 650 nm</td><td>0.5 mm</td><td>7.8 mm</td><td>2.6 mm</td></tr><tr><td>red, λ = 650 nm</td><td>0.25 mm</td><td>15.6 mm</td><td>5.2 mm</td></tr><tr><td>green, λ = 532 nm</td><td>0.5 mm</td><td>6.4 mm</td><td>2.13 mm</td></tr></table>

In the second run you halved the slit distance: the fringes moved apart and the fringe spacing doubled. In the third run you took green instead of red: the shorter wavelength gave narrower fringes. The lab's table worked back from x₃ to the wavelength each time: λ = g · x₃ / (3a). Red gave 650 nm, green 532 nm – with a ruler at the screen.

The dark fringes lie exactly halfway between two bright ones. The first dark fringe next to the middle would be at x = 1.3 mm.`
  },
  why: {
    de: `Jeder der beiden Spalte sendet nach dem Prinzip von Huygens eine eigene Kreiswelle aus. Beide Spalte werden vom selben Laser beleuchtet, daher schwingen die beiden Wellen in einer festen Phasenbeziehung zueinander: Sie sind kohärent. Mit zwei getrennten Lampen gäbe es kein stehendes Streifenmuster, denn ihre Wellen haben keine feste Phasenbeziehung. So hat es auch Thomas Young 1802 gemacht: ein Lichtbündel, zwei Spalte.

Ein Punkt auf dem Schirm ist von den beiden Spalten verschieden weit entfernt. Dieser Unterschied der Weglängen ist der Gangunterschied Δs. Weil der Schirm 2 m entfernt ist, der Spaltabstand aber nur 0,5 mm beträgt, laufen beide Strahlen zum Schirmpunkt nahezu parallel; geometrisch ergibt sich dann Δs = g · sin α, wobei α der Winkel zur Mitte ist.

- Ist Δs = k · λ (k = 0, 1, 2, …), dann kommen die Wellen im Takt an: Berg trifft auf Berg, Tal auf Tal. Das Licht wird verstärkt, es entsteht ein **Maximum**.
- Ist Δs = (k + ½) · λ, dann kommt ein Berg zusammen mit einem Tal an. Die Wellen heben sich auf, es entsteht ein **Minimum**.

Beim 3. Maximum für rotes Licht ist der Gangunterschied 3 · 650 nm = 1950 nm, der Winkel nur sin α = 3 · 650 nm / 0,5 mm = 0,0039. Für so kleine Winkel ist sin α ≈ tan α = x / a, also x = k · λ · a / g. Benachbarte Maxima haben daher überall den gleichen Abstand Δx = λ · a / g.

Daraus folgen deine Beobachtungen: Ein kleineres g macht den Bruch größer, die Streifen laufen auseinander. Ein kleineres λ macht Δx kleiner, die Streifen rücken zusammen. Und ein größerer Schirmabstand a lässt die Streifen wie Strahlen von den Spalten aus weiter auseinanderlaufen.

**Wo bleibt die Energie?** In den dunklen Streifen kommt kein Licht an, dafür ist es in den hellen Streifen heller, als ein Spalt allein es machen würde. Die Gesamtenergie wird nur umverteilt, nicht vernichtet.`,
    zh: `根据惠更斯原理，两条缝各自发出一列圆形的波。两条缝被同一束激光照亮，所以两列波的相位关系固定：它们是相干的。若用两盏独立的灯，就得不到稳定的条纹，因为两盏灯的光波没有固定的相位关系。托马斯·杨 1802 年正是这样做的：一束光，两条缝。

光屏上的某一点到两条缝的距离不同。这两段路程之差就是光程差 Δs。光屏在 2 m 远处，而缝距只有 0.5 mm，所以到屏上同一点的两束光几乎平行；由几何关系得 Δs = g · sin α，其中 α 是该点相对中央的角度。

- 若 Δs = k · λ（k = 0, 1, 2, …），两列波步调一致地到达：波峰遇波峰，波谷遇波谷。光被加强，出现**极大**。
- 若 Δs = (k + ½) · λ，则一列波的波峰与另一列波的波谷同时到达。两者相互抵消，出现**极小**。

对红光的第 3 级极大，光程差是 3 · 650 nm = 1950 nm，角度只有 sin α = 3 · 650 nm / 0.5 mm = 0.0039。角度这么小时，sin α ≈ tan α = x / a，因此 x = k · λ · a / g。所以相邻极大之间的距离处处相同：Δx = λ · a / g。

你的观察由此得到解释：g 变小，分数变大，条纹向外分开；λ 变小，Δx 变小，条纹靠拢；屏的距离 a 变大，条纹就像从双缝发出的光线一样散得更开。

**能量去哪儿了？** 暗纹处没有光到达，而亮纹处比单缝单独照射时更亮。总能量只是被重新分配，并没有消失。`,
    en: `By Huygens' principle each of the two slits sends out its own circular wave. Both slits are lit by the same laser, so the two waves keep a fixed phase relation to each other: they are coherent. Two separate lamps would give no steady fringe pattern, because their waves have no fixed phase relation. This is how Thomas Young did it in 1802: one beam of light, two slits.

A point on the screen is at different distances from the two slits. This difference in path length is the path difference Δs. The screen is 2 m away but the slit distance only 0.5 mm, so the two rays to a screen point run almost parallel; geometry then gives Δs = g · sin α, where α is the angle from the middle.

- If Δs = k · λ (k = 0, 1, 2, …), the waves arrive in step: crest meets crest, trough meets trough. The light is reinforced – a **maximum**.
- If Δs = (k + ½) · λ, a crest arrives together with a trough. The waves cancel – a **minimum**.

At the 3rd maximum for red light the path difference is 3 · 650 nm = 1950 nm, and the angle is only sin α = 3 · 650 nm / 0.5 mm = 0.0039. For such small angles sin α ≈ tan α = x / a, so x = k · λ · a / g. Neighbouring maxima therefore have the same spacing everywhere: Δx = λ · a / g.

Your observations follow: a smaller g makes the fraction larger, so the fringes spread apart. A smaller λ makes Δx smaller, so the fringes move together. And a larger screen distance a lets the fringes spread out from the slits like rays.

**Where does the energy go?** No light arrives in the dark fringes, but the bright fringes are brighter than a single slit alone would make them. The total energy is only redistributed, not destroyed.`
  },
  formula: {
    intro: {
      de: 'Aus Δs = k · λ und sin α ≈ x / a (kleine Winkel) folgt die Lage der Maxima. Das ist nur eine Näherung für Winkel von wenigen Grad; hier ist sie hervorragend.',
      zh: '由 Δs = k · λ 和 sin α ≈ x / a（角度小）可得极大的位置。这只是对几度以内小角度的近似；在这里它非常准确。',
      en: 'From Δs = k · λ and sin α ≈ x / a (small angles) follows the position of the maxima. This is only an approximation for angles of a few degrees; here it is excellent.'
    },
    eq: 'Δx = λ · a / g',
    read: {
      de: 'Streifenabstand gleich Wellenlänge mal Schirmabstand durch Spaltabstand. Die Lage des k-ten Maximums: x_k = k · λ · a / g.',
      zh: '条纹间距等于波长乘以屏距再除以缝距。第 k 级极大的位置：x_k = k · λ · a / g。',
      en: 'fringe spacing equals wavelength times screen distance divided by slit distance. Position of the k-th maximum: x_k = k · λ · a / g.'
    },
    symbols: [
      ['Δx', { de: 'Abstand benachbarter heller Streifen in m (hier meist in mm)', zh: '相邻亮纹的间距，单位 m（这里多用 mm）', en: 'spacing of neighbouring bright fringes in m (here mostly in mm)' }],
      ['λ', { de: 'Wellenlänge des Lichts in m (hier in nm: 1 nm = 10⁻⁹ m)', zh: '光的波长，单位 m（这里用 nm：1 nm = 10⁻⁹ m）', en: 'wavelength of the light in m (here in nm: 1 nm = 10⁻⁹ m)' }],
      ['a', { de: 'Abstand Doppelspalt – Schirm in m', zh: '双缝到光屏的距离，单位 m', en: 'distance double slit – screen in m' }],
      ['g', { de: 'Abstand der beiden Spalte voneinander in m', zh: '两条缝之间的距离，单位 m', en: 'distance between the two slits in m' }]
    ],
    example: {
      de: `Rot, g = 0,5 mm = 5 · 10⁻⁴ m, a = 2 m, λ = 650 nm = 6,5 · 10⁻⁷ m:

Δx = 6,5 · 10⁻⁷ m · 2 m / (5 · 10⁻⁴ m) = 2,6 · 10⁻³ m = **2,6 mm**. Das 3. Maximum liegt bei 3 · 2,6 mm = 7,8 mm.

Umgekehrt: Aus Δx = 2,6 mm folgt λ = Δx · g / a = 2,6 · 10⁻³ m · 5 · 10⁻⁴ m / 2 m = 6,5 · 10⁻⁷ m = **650 nm**.

Für Blau (405 nm) bei gleichem g und a ergibt dieselbe Rechnung Δx = 1,62 mm.`,
      zh: `红光，g = 0.5 mm = 5 · 10⁻⁴ m，a = 2 m，λ = 650 nm = 6.5 · 10⁻⁷ m：

Δx = 6.5 · 10⁻⁷ m · 2 m / (5 · 10⁻⁴ m) = 2.6 · 10⁻³ m = **2.6 mm**。第 3 级极大位于 3 · 2.6 mm = 7.8 mm 处。

反过来：由 Δx = 2.6 mm 得 λ = Δx · g / a = 2.6 · 10⁻³ m · 5 · 10⁻⁴ m / 2 m = 6.5 · 10⁻⁷ m = **650 nm**。

对蓝光（405 nm），g 和 a 不变，同样的计算得 Δx = 1.62 mm。`,
      en: `Red, g = 0.5 mm = 5 · 10⁻⁴ m, a = 2 m, λ = 650 nm = 6.5 · 10⁻⁷ m:

Δx = 6.5 · 10⁻⁷ m · 2 m / (5 · 10⁻⁴ m) = 2.6 · 10⁻³ m = **2.6 mm**. The 3rd maximum lies at 3 · 2.6 mm = 7.8 mm.

The other way round: from Δx = 2.6 mm follows λ = Δx · g / a = 2.6 · 10⁻³ m · 5 · 10⁻⁴ m / 2 m = 6.5 · 10⁻⁷ m = **650 nm**.

For blue (405 nm) with the same g and a, the same calculation gives Δx = 1.62 mm.`
    },
    deeper: {
      de: 'Die Minima liegen bei g · sin α = (k + ½) · λ, also bei x = (k + ½) · λ · a / g. Das erste Minimum (k = 0) für Rot: 0,5 · 2,6 mm = 1,3 mm. Dass die Helligkeit der Maxima nach außen abnimmt, liegt an der Beugung am einzelnen Spalt: Jeder Spalt hat eine endliche Breite und strahlt nicht in alle Richtungen gleich stark.',
      zh: '极小位于 g · sin α = (k + ½) · λ，即 x = (k + ½) · λ · a / g。红光的第一个极小（k = 0）：0.5 · 2.6 mm = 1.3 mm。极大的亮度向外减弱，是因为单缝本身的衍射：每条缝都有一定宽度，向各个方向辐射的强度并不相同。',
      en: 'The minima lie at g · sin α = (k + ½) · λ, i.e. at x = (k + ½) · λ · a / g. The first minimum (k = 0) for red: 0.5 · 2.6 mm = 1.3 mm. That the maxima get dimmer towards the outside is due to diffraction at the single slit: each slit has a finite width and does not radiate equally strongly in all directions.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Streifen sind einfach die Schatten der Spaltränder.“', zh: '“条纹只是缝边缘的影子。”', en: '"The fringes are just the shadows of the slit edges."' },
      fix: {
        de: 'Schatten hätten keine regelmäßige Abfolge gleich breiter Streifen, und ihr Abstand würde nicht von der Wellenlänge abhängen. Hier ändert sich der Streifenabstand mit λ (Rot 2,6 mm, Grün 2,13 mm) – das ist typisch für Interferenz von Wellen.',
        zh: '影子不会形成等间距的规则条纹，其间距也不会依赖于波长。这里条纹间距随 λ 改变（红光 2.6 mm，绿光 2.13 mm）——这正是波的干涉的特征。',
        en: 'Shadows would not give a regular row of equally spaced fringes, and their spacing would not depend on the wavelength. Here the spacing changes with λ (red 2.6 mm, green 2.13 mm) – typical of interference of waves.'
      }
    },
    {
      claim: { de: '„x₃ = 7,8 mm ist der Streifenabstand.“', zh: '“x₃ = 7.8 mm 就是条纹间距。”', en: '"x₃ = 7.8 mm is the fringe spacing."' },
      fix: {
        de: 'x₃ ist der Abstand des 3. Maximums von der **Mitte**; er umfasst drei Streifenabstände. Der Streifenabstand ist Δx = 7,8 mm / 3 = 2,6 mm. Wer ihn mit x₃ verwechselt, rechnet für λ den dreifachen Wert aus.',
        zh: 'x₃ 是第 3 级极大到**中央**的距离，包含三个条纹间距。条纹间距是 Δx = 7.8 mm / 3 = 2.6 mm。把两者混淆，算出的 λ 会大三倍。',
        en: 'x₃ is the distance of the 3rd maximum from the **middle**; it contains three fringe spacings. The fringe spacing is Δx = 7.8 mm / 3 = 2.6 mm. Mixing them up gives a λ three times too large.'
      }
    },
    {
      claim: { de: '„Rückt man die Spalte näher zusammen, rücken auch die Streifen näher zusammen.“', zh: '“把两条缝靠近，条纹也跟着靠近。”', en: '"Moving the slits closer together moves the fringes closer together."' },
      fix: {
        de: 'Es ist umgekehrt: Δx = λ · a / g, g steht im Nenner. Halber Spaltabstand (0,25 mm statt 0,5 mm) verdoppelt Δx von 2,6 mm auf 5,2 mm.',
        zh: '恰恰相反：Δx = λ · a / g，g 在分母上。缝距减半（0.25 mm 而不是 0.5 mm），Δx 就从 2.6 mm 加倍为 5.2 mm。',
        en: 'It is the other way round: Δx = λ · a / g, with g in the denominator. Half the slit distance (0.25 mm instead of 0.5 mm) doubles Δx from 2.6 mm to 5.2 mm.'
      }
    },
    {
      claim: { de: '„In den dunklen Streifen geht die Lichtenergie verloren.“', zh: '“暗纹处光的能量消失了。”', en: '"In the dark fringes the light energy is lost."' },
      fix: {
        de: 'Die Energie wird nur umverteilt: Sie fehlt in den Minima und steckt in den Maxima, die heller sind als ohne Interferenz. Die Gesamtenergie bleibt erhalten.',
        zh: '能量只是被重新分配：极小处缺少的能量，出现在极大处，那里比没有干涉时更亮。总能量守恒。',
        en: 'The energy is only redistributed: it is missing in the minima and found in the maxima, which are brighter than without interference. The total energy is conserved.'
      }
    }
  ],
  life: {
    de: `**Wellenlängen messen:** Das Prinzip aus dem Labor funktioniert mit jeder Wellenart. Aus Streifenabstand, Spaltabstand und Schirmabstand erhält man die Wellenlänge – so wurden zuerst die Wellenlängen des sichtbaren Lichts bestimmt.

**Seifenblasen und Ölfilme:** Ihre Farben entstehen ebenfalls durch Interferenz, dort von Licht, das an Vorder- und Rückseite einer dünnen Schicht reflektiert wird.

**Beschichtete Brillengläser:** Eine dünne Schicht kann so gewählt werden, dass sich reflektiertes Licht einer Wellenlänge durch Interferenz abschwächt; das mindert Spiegelungen.

**Wellen allgemein:** Auch Wasserwellen und Schall zeigen Interferenz. Zwei Lautsprecher mit demselben Ton erzeugen im Raum laute und leise Stellen.

Mit mehr als zwei Spalten wird das Muster schärfer – davon handelt die nächste Lektion: Das optische Gitter.`,
    zh: `**测量波长：** 实验里的原理适用于任何波。由条纹间距、缝距和屏距可以得到波长——可见光的波长最初就是这样测定的。

**肥皂泡和油膜：** 它们的颜色同样来自干涉，只不过是薄层前后表面反射的光发生的干涉。

**镀膜眼镜片：** 薄膜的厚度可以这样选择：使某一波长的反射光因干涉而减弱，从而减少反光。

**各种波：** 水波和声波也有干涉。两个扬声器播放同一个音调，房间里会出现响的位置和轻的位置。

缝多于两条时，条纹图样会变得更清晰——这是下一课的内容：光栅。`,
    en: `**Measuring wavelengths:** The principle from the lab works for any kind of wave. From fringe spacing, slit distance and screen distance you get the wavelength – this is how the wavelengths of visible light were first determined.

**Soap bubbles and oil films:** Their colours also come from interference, there of light reflected from the front and back of a thin layer.

**Coated spectacle lenses:** A thin layer can be chosen so that reflected light of one wavelength is weakened by interference; this reduces reflections.

**Waves in general:** Water waves and sound also show interference. Two loudspeakers playing the same tone create loud and quiet places in a room.

With more than two slits the pattern becomes sharper – that is the topic of the next lesson: The diffraction grating.`
  },
  quiz: [
    {
      q: { de: 'Doppelspalt mit g = 0,5 mm, Schirm in a = 2 m Entfernung, grünes Licht mit λ = 532 nm. Wie groß ist der Abstand benachbarter heller Streifen?', zh: '双缝，g = 0.5 mm，光屏距离 a = 2 m，绿光 λ = 532 nm。相邻亮纹的间距是多少？', en: 'Double slit with g = 0.5 mm, screen at a = 2 m, green light with λ = 532 nm. What is the spacing of neighbouring bright fringes?' },
      options: [
        { de: '2,13 mm', zh: '2.13 mm', en: '2.13 mm' },
        { de: '6,38 mm', zh: '6.38 mm', en: '6.38 mm' },
        { de: '0,53 mm', zh: '0.53 mm', en: '0.53 mm' },
        { de: '1,06 mm', zh: '1.06 mm', en: '1.06 mm' }
      ],
      answer: 0,
      explain: { de: 'Δx = λ · a / g = 532 · 10⁻⁹ m · 2 m / (5 · 10⁻⁴ m) = 2,128 · 10⁻³ m ≈ 2,13 mm. 6,38 mm ist der Abstand des 3. Maximums von der Mitte, also drei Streifenabstände.', zh: 'Δx = λ · a / g = 532 · 10⁻⁹ m · 2 m / (5 · 10⁻⁴ m) = 2.128 · 10⁻³ m ≈ 2.13 mm。6.38 mm 是第 3 级极大到中央的距离，即三个条纹间距。', en: 'Δx = λ · a / g = 532 · 10⁻⁹ m · 2 m / (5 · 10⁻⁴ m) = 2.128 · 10⁻³ m ≈ 2.13 mm. 6.38 mm is the distance of the 3rd maximum from the middle, i.e. three fringe spacings.' }
    },
    {
      q: { de: 'Bei g = 0,5 mm und a = 2 m wird rotes (650 nm) durch blaues Laserlicht (405 nm) ersetzt. Was geschieht mit den Streifen?', zh: 'g = 0.5 mm、a = 2 m 不变，把红光（650 nm）换成蓝色激光（405 nm）。条纹会怎样？', en: 'With g = 0.5 mm and a = 2 m, red (650 nm) laser light is replaced by blue (405 nm). What happens to the fringes?' },
      options: [
        { de: 'Sie rücken zusammen (Δx = 1,62 mm).', zh: '条纹靠拢（Δx = 1.62 mm）。', en: 'They move closer together (Δx = 1.62 mm).' },
        { de: 'Sie rücken auseinander.', zh: '条纹分开。', en: 'They move apart.' },
        { de: 'Der Abstand bleibt gleich, nur die Farbe ändert sich.', zh: '间距不变，只有颜色改变。', en: 'The spacing stays the same, only the colour changes.' }
      ],
      answer: 0,
      explain: { de: 'Δx ist proportional zu λ. Blau hat die kleinere Wellenlänge, also einen kleineren Streifenabstand: 405 nm · 2 m / 0,5 mm = 1,62 mm statt 2,6 mm.', zh: 'Δx 与 λ 成正比。蓝光波长较短，条纹间距较小：405 nm · 2 m / 0.5 mm = 1.62 mm，而不是 2.6 mm。', en: 'Δx is proportional to λ. Blue has the smaller wavelength, so a smaller fringe spacing: 405 nm · 2 m / 0.5 mm = 1.62 mm instead of 2.6 mm.' }
    },
    {
      q: { de: 'Rotes Licht (λ = 650 nm) am Doppelspalt: Wie groß ist der Gangunterschied am 2. dunklen Streifen, vom Maximum 0 aus gezählt (der 1. dunkle Streifen liegt direkt neben der Mitte)?', zh: '红光（λ = 650 nm）通过双缝：从第 0 级极大向外数，第 2 条暗纹处的光程差是多少（第 1 条暗纹紧挨中央）？', en: 'Red light (λ = 650 nm) at a double slit: what is the path difference at the 2nd dark fringe, counted outwards from maximum 0 (the 1st dark fringe is right next to the middle)?' },
      options: [
        { de: '975 nm', zh: '975 nm', en: '975 nm' },
        { de: '650 nm', zh: '650 nm', en: '650 nm' },
        { de: '1300 nm', zh: '1300 nm', en: '1300 nm' },
        { de: '325 nm', zh: '325 nm', en: '325 nm' }
      ],
      answer: 0,
      explain: { de: 'Dunkel bei Δs = (k + ½) · λ. Der 1. dunkle Streifen hat k = 0 (325 nm), der 2. hat k = 1: 1,5 · 650 nm = 975 nm. 650 nm und 1300 nm gehören zu hellen Streifen.', zh: '暗纹出现在 Δs = (k + ½) · λ。第 1 条暗纹 k = 0（325 nm），第 2 条 k = 1：1.5 · 650 nm = 975 nm。650 nm 和 1300 nm 对应亮纹。', en: 'Dark at Δs = (k + ½) · λ. The 1st dark fringe has k = 0 (325 nm), the 2nd has k = 1: 1.5 · 650 nm = 975 nm. 650 nm and 1300 nm belong to bright fringes.' }
    }
  ],
  ledger: [
    { v: 7.8, calc: () => 3 * 650e-9 * 2 / 0.5e-3 * 1000, note: 'x3 red, g 0.5 mm, mm' },
    { v: 2.6, calc: () => 650e-9 * 2 / 0.5e-3 * 1000, note: 'Δx red g 0.5, mm' },
    { v: 15.6, calc: () => 3 * 650e-9 * 2 / 0.25e-3 * 1000, note: 'x3 red g 0.25, mm' },
    { v: 5.2, calc: () => 650e-9 * 2 / 0.25e-3 * 1000, note: 'Δx red g 0.25, mm' },
    { v: 6.4, calc: () => 3 * 532e-9 * 2 / 0.5e-3 * 1000, approx: true, note: 'x3 green (6.38), mm' },
    { v: 6.38, calc: () => 3 * 532e-9 * 2 / 0.5e-3 * 1000, note: 'x3 green, mm' },
    { v: 2.13, calc: () => 532e-9 * 2 / 0.5e-3 * 1000, approx: true, note: 'Δx green, mm' },
    { v: 2.128, calc: () => 532e-9 * 2 / 0.5e-3 * 1000, note: 'Δx green, mm exact' },
    { v: 1.3, calc: () => 0.5 * 650e-9 * 2 / 0.5e-3 * 1000, note: '1st dark fringe red, mm' },
    { v: 1950, calc: () => 3 * 650, note: 'path difference 3rd max red, nm' },
    { v: 0.0039, calc: () => 3 * 650e-9 / 0.5e-3, note: 'sin α at 3rd max red' },
    { v: 0.0005, calc: () => 0.5e-3 * 1, note: 'g in m (5·10⁻⁴)' },
    { v: 1.62, calc: () => 405e-9 * 2 / 0.5e-3 * 1000, note: 'Δx blue, mm' },
    { v: 975, calc: () => 1.5 * 650, note: '2nd dark fringe path diff, nm' },
    { v: 325, calc: () => 0.5 * 650, note: '1st dark fringe path diff, nm' },
    { v: 1300, calc: () => 2 * 650, note: 'quiz wrong option, nm' },
    { v: 0.53, calc: () => 532e-9 * 2 / 0.5e-3 * 1000 / 4, approx: true, note: 'quiz wrong option, mm' },
    { v: 1.06, calc: () => 532e-9 * 2 / 0.5e-3 * 1000 / 2, approx: true, note: 'quiz wrong option, mm' }
  ]
});
