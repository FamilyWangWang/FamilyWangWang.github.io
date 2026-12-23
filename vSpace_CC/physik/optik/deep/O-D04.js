/* O-D04 · Wissen: Das optische Gitter / 光栅 / The diffraction grating */
Lab.deep({
  id: 'O-D04',
  lead: {
    de: 'Ein [[gitterkonstante|Gitter]] ist ein Doppelspalt mit sehr vielen Spalten. Die Maxima liegen an denselben Stellen wie beim Doppelspalt, **g · sin α = k · λ**, werden aber extrem scharf und hell – und genau deshalb kann man damit Wellenlängen messen und Licht in Spektren zerlegen.',
    zh: '[[gitterkonstante|光栅]]就是有很多条缝的双缝。极大出现的位置和双缝一样，**g · sin α = k · λ**，但变得极窄、极亮——正因如此，用它可以测量波长，也可以把光分解成光谱。',
    en: 'A [[gitterkonstante|grating]] is a double slit with a great many slits. The maxima lie at the same places as for the double slit, **g · sin α = k · λ**, but they become extremely sharp and bright – and that is exactly why you can measure wavelengths with it and split light into spectra.'
  },
  seen: {
    de: `Dein Gitter hatte 300 Striche pro Millimeter, also g = 1 mm / 300 = 3,33 µm. Der Schirm stand a = 1 m dahinter. Du hast die Messmarke auf die 1. Ordnung geschoben und die Lage x₁ abgelesen. Aus tan α = x / a bekommst du den Winkel, aus λ = g · sin α die Wellenlänge (die Messmarke zeigt ganze mm, der Rechenwert weicht daher um 1–2 nm ab):

<table><tr><th>Laser</th><th>x₁</th><th>α</th><th>sin α</th><th>λ = g · sin α</th></tr><tr><td>rot, 650 nm</td><td>199 mm</td><td>11,2°</td><td>0,195</td><td>650 nm</td></tr><tr><td>grün, 532 nm</td><td>162 mm</td><td>9,2°</td><td>0,160</td><td>532 nm</td></tr><tr><td>violett, 405 nm</td><td>122 mm</td><td>7,0°</td><td>0,122</td><td>405 nm</td></tr></table>

Rot wird am stärksten abgelenkt, Violett am wenigsten. Danach hast du bei rotem Licht das Gitter gewechselt: Bei 100 Strichen pro mm (g = 10 µm) lag die 1. Ordnung bei 65 mm, bei 600 Strichen pro mm (g = 1,67 µm) bei 424 mm. Je feiner das Gitter, desto weiter laufen die Maxima auseinander. Beim 600er-Gitter liegt die 2. Ordnung schon bei α ≈ 51° – etwa 1,25 m neben der Mitte, weit außerhalb des Schirms.

Zum Schluss hast du weißes Licht eingestellt: In der Mitte blieb es weiß, daneben entstanden auf jeder Seite Spektren mit Violett innen und Rot außen.`,
    zh: `你的光栅每毫米 300 条刻线，所以 g = 1 mm / 300 = 3.33 µm。光屏在后面 a = 1 m 处。你把测量标记移到第 1 级上，读出位置 x₁。由 tan α = x / a 得到角度，再由 λ = g · sin α 得到波长（测量标记只显示整数 mm，所以算出的值会有 1–2 nm 的偏差）：

<table><tr><th>激光</th><th>x₁</th><th>α</th><th>sin α</th><th>λ = g · sin α</th></tr><tr><td>红，650 nm</td><td>199 mm</td><td>11.2°</td><td>0.195</td><td>650 nm</td></tr><tr><td>绿，532 nm</td><td>162 mm</td><td>9.2°</td><td>0.160</td><td>532 nm</td></tr><tr><td>紫，405 nm</td><td>122 mm</td><td>7.0°</td><td>0.122</td><td>405 nm</td></tr></table>

红光偏折最大，紫光最小。接着你用红光换了光栅：每毫米 100 条刻线（g = 10 µm）时第 1 级在 65 mm，每毫米 600 条刻线（g = 1.67 µm）时在 424 mm。光栅越密，极大离得越远。用 600 条的光栅时，第 2 级已经在 α ≈ 51° 处——离中央约 1.25 m，远在光屏之外。

最后你换成白光：中央仍是白色，两边各出现一组光谱，内侧紫色，外侧红色。`,
    en: `Your grating had 300 lines per millimetre, so g = 1 mm / 300 = 3.33 µm. The screen stood a = 1 m behind it. You moved the mark onto the 1st order and read the position x₁. From tan α = x / a you get the angle, from λ = g · sin α the wavelength (the mark shows whole mm, so the computed value is off by 1–2 nm):

<table><tr><th>Laser</th><th>x₁</th><th>α</th><th>sin α</th><th>λ = g · sin α</th></tr><tr><td>red, 650 nm</td><td>199 mm</td><td>11.2°</td><td>0.195</td><td>650 nm</td></tr><tr><td>green, 532 nm</td><td>162 mm</td><td>9.2°</td><td>0.160</td><td>532 nm</td></tr><tr><td>violet, 405 nm</td><td>122 mm</td><td>7.0°</td><td>0.122</td><td>405 nm</td></tr></table>

Red is deflected most, violet least. Then, with red light, you changed the grating: at 100 lines per mm (g = 10 µm) the 1st order lay at 65 mm, at 600 lines per mm (g = 1.67 µm) at 424 mm. The finer the grating, the farther apart the maxima. With the 600 grating the 2nd order is already at α ≈ 51° – about 1.25 m from the middle, far off the screen.

Finally you switched to white light: the middle stayed white, and on each side spectra appeared with violet inside and red outside.`
  },
  why: {
    de: `Jeder Spalt des Gitters sendet nach dem Prinzip von Huygens eine eigene Kreiswelle aus. Zwei **benachbarte** Spalte haben in Richtung α den Gangunterschied Δs = g · sin α. Ist er ein ganzes Vielfaches der Wellenlänge, Δs = k · λ, schwingen diese beiden Wellen im Takt. Dann gilt dasselbe für jedes andere Paar von Nachbarn – alle Hunderte Wellen kommen im Takt an und addieren sich zu einem hellen Maximum.

Weicht der Winkel nur ein wenig ab, passt der Gangunterschied zweier Nachbarn nicht mehr ganz. Beim Doppelspalt macht das wenig: Die zwei Wellen löschen sich erst weit neben dem Maximum aus. Beim Gitter wächst der Fehler aber von Spalt zu Spalt an: Spalt 1 und Spalt 300 liegen schon weit auseinander, ihre Wellen sind dann ganz verschoben. Zu jeder Welle findet sich eine „Gegenwelle“, die sie auslöscht. Darum ist es zwischen den Maxima fast überall dunkel. Je mehr Spalte beleuchtet sind, desto schmaler werden die Maxima.

Die Lage der Maxima hängt nur von g und λ ab: Kleineres g oder größeres λ ergibt größeres sin α. Rot (lang) wird deshalb stärker abgelenkt als Violett (kurz). Beim Prisma ist es umgekehrt, weil dort die Brechung stärker für kurze Wellen ist.

Warum rechnet man mit sin α und nicht mit x / a? Nur für kleine Winkel sind sin α, tan α und α fast gleich. Bei 600 Strichen pro mm wäre sin α · a = 390 mm, gemessen wurden aber 424 mm. Bei großen Winkeln muss man also über tan α = x / a erst den Winkel bestimmen.

Mit weißem Licht überlagern sich die Spektren verschiedener Ordnungen. Für Licht von 400 nm bis 700 nm liegt die 2. Ordnung von Violett (800 nm Gangunterschied) noch jenseits der 1. Ordnung von Rot (700 nm): Das 1. Spektrum ist rein. Die 3. Ordnung von Violett (1200 nm) fällt aber schon in die 2. Ordnung von Rot (1400 nm), die Spektren überlappen sich.`,
    zh: `根据惠更斯原理，光栅的每条缝都发出自己的圆形波。两条**相邻**的缝在 α 方向上的波程差是 Δs = g · sin α。如果它是波长的整数倍，Δs = k · λ，这两列波就同步振动。这时任何一对相邻的缝都是如此——成百上千列波同步到达，叠加成一个亮的极大。

如果角度稍有偏离，相邻两列波的波程差就不再正好合适。对双缝来说影响不大：两列波要偏离极大很远才会相消。但对光栅，误差会一条缝接一条缝地累积：第 1 条缝和第 300 条缝相距很远，它们的波完全错开。每一列波都能找到一列“对手”把它抵消。所以极大之间几乎处处是暗的。被照亮的缝越多，极大就越窄。

极大的位置只取决于 g 和 λ：g 越小或 λ 越大，sin α 就越大。所以红光（波长长）比紫光（波长短）偏折更大。棱镜正好相反，因为那里短波长的折射更强。

为什么用 sin α，而不用 x / a？只有角度很小时 sin α、tan α 和 α 才几乎相等。每毫米 600 条刻线时，sin α · a = 390 mm，而实测是 424 mm。所以角度大时，必须先用 tan α = x / a 求出角度。

用白光时，不同级次的光谱会叠在一起。对 400 nm 到 700 nm 的光，紫光的第 2 级（波程差 800 nm）还在红光的第 1 级（700 nm）之外：第 1 级光谱是纯净的。但紫光的第 3 级（1200 nm）已经落在红光的第 2 级（1400 nm）里面，光谱就重叠了。`,
    en: `By Huygens' principle every slit of the grating sends out its own circular wave. Two **neighbouring** slits have the path difference Δs = g · sin α in direction α. If it is a whole multiple of the wavelength, Δs = k · λ, these two waves vibrate in step. Then the same holds for every other pair of neighbours – all the hundreds of waves arrive in step and add up to a bright maximum.

If the angle is off by just a little, the path difference of two neighbours no longer fits exactly. With a double slit this matters little: the two waves cancel only far beside the maximum. With a grating the error builds up from slit to slit: slit 1 and slit 300 are far apart, so their waves are completely out of step. Every wave finds a "partner wave" that cancels it. That is why it is dark almost everywhere between the maxima. The more slits are lit, the narrower the maxima.

The position of the maxima depends only on g and λ: a smaller g or a larger λ gives a larger sin α. So red (long) is deflected more than violet (short). With a prism it is the other way round, because there refraction is stronger for short wavelengths.

Why do we calculate with sin α and not with x / a? Only for small angles are sin α, tan α and α almost equal. At 600 lines per mm, sin α · a would be 390 mm, but 424 mm was measured. For large angles you first have to find the angle from tan α = x / a.

With white light the spectra of different orders overlap. For light from 400 nm to 700 nm, the 2nd order of violet (path difference 800 nm) still lies beyond the 1st order of red (700 nm): the 1st spectrum is pure. But the 3rd order of violet (1200 nm) already falls into the 2nd order of red (1400 nm), so the spectra overlap.`
  },
  formula: {
    intro: {
      de: 'Die Gleichung folgt direkt aus dem Gangunterschied zweier Nachbarspalte: Bei senkrechtem Lichteinfall legt der Strahl vom einen Spalt bis zum Schirm den Weg g · sin α mehr zurück als der vom Nachbarspalt (Schirm sehr weit entfernt, Strahlen fast parallel).',
      zh: '这个公式直接来自相邻两条缝的波程差：光垂直入射时，从一条缝出来的光线到光屏要比从相邻那条缝出来的多走 g · sin α 的路程（光屏很远，光线近似平行）。',
      en: 'The equation follows directly from the path difference of two neighbouring slits: for light hitting the grating head-on, the ray from one slit has to travel g · sin α farther to the screen than the one from the neighbouring slit (screen very far away, rays almost parallel).'
    },
    eq: 'g · sin α = k · λ   mit   g = 1 / n,   tan α = x / a',
    read: {
      de: 'g mal Sinus alpha gleich k mal Lambda. Aufgelöst nach dem Winkel: sin α = k · λ / g.',
      zh: 'g 乘 sin α 等于 k 乘 λ。解出角度：sin α = k · λ / g。',
      en: 'g times sine alpha equals k times lambda. Solved for the angle: sin α = k · λ / g.'
    },
    symbols: [
      ['g', { de: 'Gitterkonstante in m: Abstand zweier benachbarter Spalte; g = 1 / n, n = Striche pro Länge', zh: '光栅常量，单位 m：相邻两条缝的间距；g = 1 / n，n 为单位长度上的刻线数', en: 'grating constant in m: distance between two neighbouring slits; g = 1 / n, n = lines per length' }],
      ['α', { de: 'Beugungswinkel, gemessen von der geraden Richtung (k = 0)', zh: '衍射角，从直进方向（k = 0）量起', en: 'diffraction angle, measured from the straight-on direction (k = 0)' }],
      ['k', { de: 'Ordnung des Maximums: 0, 1, 2, … (ganze Zahl, auf beiden Seiten)', zh: '极大的级次：0、1、2……（整数，两侧对称）', en: 'order of the maximum: 0, 1, 2, … (whole number, on both sides)' }],
      ['λ', { de: 'Wellenlänge in m (meist in nm angegeben)', zh: '波长，单位 m（通常用 nm）', en: 'wavelength in m (usually given in nm)' }],
      ['x, a', { de: 'Abstand des Maximums von der Mitte und Abstand Gitter–Schirm, beide in m', zh: '极大到中央的距离，以及光栅到光屏的距离，单位都是 m', en: 'distance of the maximum from the middle, and distance grating–screen, both in m' }]
    ],
    example: {
      de: `Rotes Licht, 600 Striche pro mm, a = 1 m. Zuerst g = 1 mm / 600 = 1,67 µm.

**1. Ordnung:** sin α = 650 nm / 1667 nm = 0,39, also α = 23,0°. Auf dem Schirm: x = a · tan α = 1 m · 0,4235 = **424 mm**.

**2. Ordnung:** sin α = 2 · 650 nm / 1667 nm = 0,78, also α = 51,3°. Dann ist x = 1 m · tan 51,3° ≈ 1,25 m.

**3. Ordnung:** sin α = 3 · 650 nm / 1667 nm = 1,17. Das ist größer als 1 – so einen Winkel gibt es nicht. Allgemein gibt es nur Ordnungen mit k · λ < g, also k < g / λ = 1667 nm / 650 nm = 2,56. Beim 600er-Gitter mit rotem Licht sind das k = 0, 1 und 2.`,
      zh: `红光，每毫米 600 条刻线，a = 1 m。先算 g = 1 mm / 600 = 1.67 µm。

**第 1 级：** sin α = 650 nm / 1667 nm = 0.39，所以 α = 23.0°。在光屏上：x = a · tan α = 1 m × 0.4235 = **424 mm**。

**第 2 级：** sin α = 2 × 650 nm / 1667 nm = 0.78，所以 α = 51.3°。于是 x = 1 m × tan 51.3° ≈ 1.25 m。

**第 3 级：** sin α = 3 × 650 nm / 1667 nm = 1.17。它大于 1——这样的角度不存在。一般地，只有满足 k · λ < g 的级次才存在，即 k < g / λ = 1667 nm / 650 nm = 2.56。对 600 条的光栅和红光，就是 k = 0、1 和 2。`,
      en: `Red light, 600 lines per mm, a = 1 m. First g = 1 mm / 600 = 1.67 µm.

**1st order:** sin α = 650 nm / 1667 nm = 0.39, so α = 23.0°. On the screen: x = a · tan α = 1 m · 0.4235 = **424 mm**.

**2nd order:** sin α = 2 · 650 nm / 1667 nm = 0.78, so α = 51.3°. Then x = 1 m · tan 51.3° ≈ 1.25 m.

**3rd order:** sin α = 3 · 650 nm / 1667 nm = 1.17. That is greater than 1 – no such angle exists. In general only orders with k · λ < g exist, i.e. k < g / λ = 1667 nm / 650 nm = 2.56. For the 600 grating with red light these are k = 0, 1 and 2.`
    },
    deeper: {
      de: 'Wie schmal sind die Maxima? Sind N Spalte beleuchtet, liegt das erste Minimum neben dem Maximum bei einer Änderung von sin α um etwa λ / (N · g) – dort ist der Gangunterschied zwischen erstem und letztem Spalt gerade eine Wellenlänge größer. Für rotes Licht (650 nm) und g = 3,33 µm: Bei N = 2 beträgt die Änderung 0,0975 (sehr breit), bei N = 1000 nur 0,000195. Das Maximum wird also etwa 500-mal schmaler, die Lage bleibt dieselbe.',
      zh: '极大有多窄？如果有 N 条缝被照亮，极大旁边的第一个极小出现在 sin α 变化约 λ / (N · g) 处——在那里，第一条和最后一条缝之间的波程差正好多了一个波长。对红光（650 nm）和 g = 3.33 µm：N = 2 时变化为 0.0975（很宽），N = 1000 时只有 0.000195。所以极大变窄约 500 倍，位置不变。',
      en: 'How narrow are the maxima? If N slits are lit, the first minimum beside a maximum lies where sin α changes by about λ / (N · g) – there the path difference between the first and the last slit is just one wavelength larger. For red light (650 nm) and g = 3.33 µm: at N = 2 the change is 0.0975 (very wide), at N = 1000 only 0.000195. So the maximum becomes about 500 times narrower, and its position stays the same.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Rot wird am Gitter am wenigsten abgelenkt, wie beim Prisma.“', zh: '“和棱镜一样，光栅对红光偏折最小。”', en: '"Red is deflected least by a grating, as with a prism."' },
      fix: {
        de: 'Beim Gitter ist es umgekehrt: sin α = k · λ / g, also wächst der Winkel mit der Wellenlänge. Rot (650 nm) liegt bei 11,2°, Violett (405 nm) bei 7,0°. Im Spektrum eines Gitters liegt Violett innen, Rot außen.',
        zh: '光栅正好相反：sin α = k · λ / g，所以角度随波长增大。红光（650 nm）在 11.2°，紫光（405 nm）在 7.0°。光栅光谱中紫色在内侧，红色在外侧。',
        en: 'With a grating it is the other way round: sin α = k · λ / g, so the angle grows with the wavelength. Red (650 nm) is at 11.2°, violet (405 nm) at 7.0°. In a grating spectrum violet is inside, red outside.'
      }
    },
    {
      claim: { de: '„Mit 1 m Abstand ist x = 1 m · sin α – das gilt immer.“', zh: '“a = 1 m，所以总有 x = 1 m · sin α。”', en: '"With a = 1 m, x = 1 m · sin α – always."' },
      fix: {
        de: 'Die Lage auf dem Schirm folgt aus **tan α = x / a**, nicht aus sin α. Beide Werte sind nur bei kleinen Winkeln fast gleich. Bei 600 Strichen pro mm gibt sin α = 0,39 → 390 mm, richtig sind 424 mm.',
        zh: '光屏上的位置由 **tan α = x / a** 决定，而不是 sin α。两者只在角度很小时几乎相等。每毫米 600 条刻线时，sin α = 0.39 → 390 mm，正确值是 424 mm。',
        en: 'The position on the screen follows from **tan α = x / a**, not from sin α. The two are almost equal only for small angles. At 600 lines per mm, sin α = 0.39 → 390 mm, but the correct value is 424 mm.'
      }
    },
    {
      claim: { de: '„Ein feineres Gitter bringt die Maxima näher zusammen.“', zh: '“光栅越密，极大靠得越近。”', en: '"A finer grating brings the maxima closer together."' },
      fix: {
        de: 'Ein feineres Gitter hat ein kleineres g, also ein größeres sin α = k · λ / g. Die Maxima rücken auseinander: 65 mm bei 100 Strichen pro mm, 199 mm bei 300, 424 mm bei 600.',
        zh: '更密的光栅 g 更小，所以 sin α = k · λ / g 更大。极大会离得更远：每毫米 100 条是 65 mm，300 条是 199 mm，600 条是 424 mm。',
        en: 'A finer grating has a smaller g, so a larger sin α = k · λ / g. The maxima move apart: 65 mm at 100 lines per mm, 199 mm at 300, 424 mm at 600.'
      }
    },
    {
      claim: { de: '„Mehr Spalte verschieben die Maxima.“', zh: '“缝多了，极大的位置就会移动。”', en: '"More slits move the maxima."' },
      fix: {
        de: 'Die Lage hängt nur von g und λ ab. Mehr beleuchtete Spalte machen die Maxima schmaler und heller, verschieben sie aber nicht.',
        zh: '位置只取决于 g 和 λ。被照亮的缝越多，极大越窄、越亮，但位置不会移动。',
        en: 'The position depends only on g and λ. More lit slits make the maxima narrower and brighter, but do not move them.'
      }
    }
  ],
  life: {
    de: `**Spektrometer:** In einem Gitterspektrometer zerlegt ein Gitter das Licht einer Quelle; aus den Winkeln der Linien liest man die Wellenlängen ab – wie du es mit dem Laser gemacht hast. So erkennt man, aus welchen Stoffen ein Stern oder eine Flamme besteht.

**CD und DVD:** Die Spuren einer CD haben einen Abstand von etwa 1,6 µm und wirken wie ein Gitter; im reflektierten Licht siehst du Regenbogenfarben. (Auch hier liegt Violett nahe der Mitte, Rot weiter außen.)

**Natürliche Gitter:** Auch Federn und Schmetterlingsflügel haben feine, regelmäßige Strukturen, die Farben wie ein Gitter erzeugen können.

Die nächste Lektion: Polarisation.`,
    zh: `**光谱仪：** 在光栅光谱仪里，光栅把光源的光分解开；根据谱线的角度读出波长——和你用激光做的一样。这样就能认出恒星或火焰由什么物质组成。

**CD 和 DVD：** CD 的轨道间距约为 1.6 µm，起着光栅的作用；在反射光里你会看到彩虹色。（同样是紫色靠近中央，红色在外侧。）

**自然界的光栅：** 羽毛和蝴蝶翅膀上也有细小而规则的结构，能像光栅一样产生颜色。

下一课：偏振。`,
    en: `**Spectrometer:** In a grating spectrometer a grating splits the light of a source; from the angles of the lines you read off the wavelengths – just as you did with the laser. This is how you can tell which substances a star or a flame consists of.

**CD and DVD:** The tracks of a CD are about 1.6 µm apart and act like a grating; in the reflected light you see rainbow colours. (Here too violet lies near the middle, red farther out.)

**Natural gratings:** Feathers and butterfly wings also have fine, regular structures that can produce colours like a grating.

The next lesson: Polarisation.`
  },
  quiz: [
    {
      q: { de: 'Ein Gitter hat 400 Striche pro mm. Es wird mit grünem Licht von 500 nm beleuchtet. Unter welchem Winkel liegt die 1. Ordnung?', zh: '光栅每毫米有 400 条刻线，用 500 nm 的绿光照射。第 1 级在什么角度？', en: 'A grating has 400 lines per mm. It is lit with green light of 500 nm. At what angle is the 1st order?' },
      options: [
        { de: 'etwa 11,5°', zh: '约 11.5°', en: 'about 11.5°' },
        { de: 'etwa 0,2°', zh: '约 0.2°', en: 'about 0.2°' },
        { de: 'etwa 23°', zh: '约 23°', en: 'about 23°' },
        { de: 'etwa 5,7°', zh: '约 5.7°', en: 'about 5.7°' }
      ],
      answer: 0,
      explain: { de: 'g = 1 mm / 400 = 2,5 µm. sin α = 500 nm / 2500 nm = 0,2, also α = 11,5°. 0,2° ergibt sich, wenn man sin α = 0,2 mit dem Winkel verwechselt.', zh: 'g = 1 mm / 400 = 2.5 µm。sin α = 500 nm / 2500 nm = 0.2，所以 α = 11.5°。0.2° 是把 sin α = 0.2 当成了角度。', en: 'g = 1 mm / 400 = 2.5 µm. sin α = 500 nm / 2500 nm = 0.2, so α = 11.5°. 0.2° comes from mistaking sin α = 0.2 for the angle.' }
    },
    {
      q: { de: 'Ein Gitter hat 500 Striche pro mm, beleuchtet wird mit Licht von 600 nm. Wie viele Maxima gibt es dann insgesamt (Mitte und beide Seiten zusammen)?', zh: '光栅每毫米有 500 条刻线，用 600 nm 的光照射。一共有多少个极大（中央和两侧合计）？', en: 'A grating has 500 lines per mm and is lit with light of 600 nm. How many maxima are there in total (middle and both sides together)?' },
      options: [
        { de: '7', zh: '7', en: '7' },
        { de: '3', zh: '3', en: '3' },
        { de: '5', zh: '5', en: '5' },
        { de: '9', zh: '9', en: '9' }
      ],
      answer: 0,
      explain: { de: 'g = 2 µm. Es gilt k · 600 nm < 2000 nm, also k < 3,33: k = 0, 1, 2, 3 – das sind auf beiden Seiten je 3 Maxima und die Mitte, zusammen 7. Für k = 4 wäre sin α = 1,2.', zh: 'g = 2 µm。要求 k × 600 nm < 2000 nm，即 k < 3.33：k = 0、1、2、3——两侧各 3 个，加上中央，一共 7 个。k = 4 时 sin α = 1.2。', en: 'g = 2 µm. We need k · 600 nm < 2000 nm, so k < 3.33: k = 0, 1, 2, 3 – that is 3 maxima on each side plus the middle, 7 in total. For k = 4 sin α would be 1.2.' }
    },
    {
      q: { de: 'Dasselbe Gitter wird mit demselben Laser beleuchtet, aber der Laserstrahl wird so aufgeweitet, dass doppelt so viele Spalte beleuchtet sind. Was ändert sich?', zh: '同一个光栅、同一个激光，但把激光束扩宽，使被照亮的缝数增加一倍。会发生什么变化？', en: 'The same grating is lit with the same laser, but the beam is widened so that twice as many slits are lit. What changes?' },
      options: [
        { de: 'Die Maxima bleiben an derselben Stelle, werden aber schmaler.', zh: '极大位置不变，但变得更窄。', en: 'The maxima stay in the same place but become narrower.' },
        { de: 'Die Maxima rücken näher zur Mitte.', zh: '极大向中央靠近。', en: 'The maxima move closer to the middle.' },
        { de: 'Die Maxima rücken weiter von der Mitte weg.', zh: '极大离中央更远。', en: 'The maxima move farther from the middle.' }
      ],
      answer: 0,
      explain: { de: 'Der Abstand g bleibt gleich, also bleibt g · sin α = k · λ unverändert und die Lage ändert sich nicht. Mit mehr Spalten löschen sich die Wellen schon bei kleineren Abweichungen aus, die Maxima werden schmaler.', zh: '间距 g 不变，所以 g · sin α = k · λ 不变，位置也不变。缝数更多时，稍有偏离就会相消，极大因此变窄。', en: 'The distance g stays the same, so g · sin α = k · λ is unchanged and the position does not change. With more slits the waves cancel already for smaller deviations, so the maxima become narrower.' }
    }
  ],
  ledger: [
    { v: 3.33, calc: () => 1000 / 300, note: 'g in µm at 300/mm' },
    { v: 0.195, calc: () => 650e-9 * 300e3, note: 'sin α red, 300/mm' },
    { v: 11.2, calc: () => Math.asin(0.195) * 180 / Math.PI, note: 'α red 1st order, deg' },
    { v: 199, calc: () => Math.tan(Math.asin(0.195)) * 1000, note: 'x1 red, mm' },
    { v: 0.16, calc: () => 532e-9 * 300e3, note: 'sin α green' },
    { v: 9.2, calc: () => Math.asin(532e-9 * 300e3) * 180 / Math.PI, note: 'α green, deg' },
    { v: 162, calc: () => Math.tan(Math.asin(532e-9 * 300e3)) * 1000, note: 'x1 green, mm' },
    { v: 0.122, calc: () => 405e-9 * 300e3, note: 'sin α violet' },
    { v: 7.0, calc: () => Math.asin(405e-9 * 300e3) * 180 / Math.PI, note: 'α violet, deg' },
    { v: 122, calc: () => Math.tan(Math.asin(405e-9 * 300e3)) * 1000, note: 'x1 violet, mm' },
    { v: 10, calc: () => 1000 / 100, note: 'g at 100/mm, µm' },
    { v: 65, calc: () => Math.tan(Math.asin(650e-9 * 100e3)) * 1000, note: 'x1 red 100/mm, mm' },
    { v: 1.67, calc: () => 1000 / 600, note: 'g at 600/mm, µm' },
    { v: 424, calc: () => Math.tan(Math.asin(650e-9 * 600e3)) * 1000, note: 'x1 red 600/mm, mm' },
    { v: 51, calc: () => Math.asin(2 * 650e-9 * 600e3) * 180 / Math.PI, note: 'α 2nd order 600/mm, deg' },
    { v: 1.25, calc: () => Math.tan(Math.asin(2 * 650e-9 * 600e3)), note: 'x2 600/mm in m' },
    { v: 800, calc: () => 2 * 400, note: '2nd order violet path diff, nm' },
    { v: 1200, calc: () => 3 * 400, note: '3rd order violet, nm' },
    { v: 1400, calc: () => 2 * 700, note: '2nd order red, nm' },
    { v: 390, calc: () => 0.39 * 1000, note: 'sin α · a at 600/mm, mm' },
    { v: 0.39, calc: () => 650e-9 * 600e3, note: 'sin α 1st order 600/mm' },
    { v: 1667, calc: () => 1e6 / 600, note: 'g in nm at 600/mm' },
    { v: 23.0, calc: () => Math.asin(0.39) * 180 / Math.PI, note: 'α 1st order 600/mm' },
    { v: 0.4235, calc: () => Math.tan(Math.asin(0.39)), note: 'tan α 1st order 600/mm' },
    { v: 0.78, calc: () => 2 * 650e-9 * 600e3, note: 'sin α 2nd order 600/mm' },
    { v: 51.3, calc: () => Math.asin(0.78) * 180 / Math.PI, note: 'α 2nd order, deg' },
    { v: 1.17, calc: () => 3 * 650e-9 * 600e3, note: 'sin α 3rd order 600/mm' },
    { v: 0.0975, calc: () => 650e-9 / (2 * 3.3333e-6), note: 'Δsin α, N = 2' },
    { v: 0.000195, calc: () => 650e-9 / (1000 * 3.3333e-6), note: 'Δsin α, N = 1000' },
    { v: 2.5, calc: () => 1000 / 400, note: 'quiz g at 400/mm, µm' },
    { v: 2500, calc: () => 1e6 / 400, note: 'quiz g in nm' },
    { v: 0.2, calc: () => 500e-9 * 400e3, note: 'quiz sin α' },
    { v: 11.5, calc: () => Math.asin(0.2) * 180 / Math.PI, note: 'quiz α' },
    { v: 3.33, calc: () => 2000 / 600, note: 'quiz k max' },
    { v: 1.2, calc: () => 4 * 600 / 2000, note: 'quiz sin α k=4' },
    { v: 5.7, calc: () => Math.asin(0.1) * 180 / Math.PI, note: 'quiz wrong option' },
    { v: 2.56, calc: () => 1e6 / 600 / 650, note: 'g / λ at 600/mm, red; k_max = floor = 2' },
    { v: 2000, calc: () => 1e6 / 500, note: 'quiz g in nm' }
  ]
});
