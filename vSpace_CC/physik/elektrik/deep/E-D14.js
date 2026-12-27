/* E-D14 · Wissen: Die elektromagnetische Welle und ihre Polarisation / 电磁波及其偏振 / The electromagnetic wave and its polarisation */
Lab.deep({
  id: 'E-D14',
  lead: {
    de: 'In einer [[em_welle|elektromagnetischen Welle]] schwingen das elektrische Feld E und das magnetische Feld B senkrecht zueinander und senkrecht zur Ausbreitungsrichtung, im Gleichtakt. Die Schwingungsrichtung von E heißt [[polarisation|Polarisation]]. Setzt man zwei senkrechte Komponenten zusammen, entsteht je nach Amplituden und Phasenverschiebung Δφ eine Gerade, ein Kreis oder eine Ellipse.',
    zh: '在[[em_welle]]中，电场 E 与磁场 B 互相垂直，并且都垂直于传播方向，同步振动。E 的振动方式称为[[polarisation]]。把两个互相垂直的分量叠加，根据振幅和相位差 Δφ 的不同，E 矢量末端的轨迹可以是直线、圆或椭圆。',
    en: 'In an [[em_welle|electromagnetic wave]] the electric field E and the magnetic field B oscillate perpendicular to each other and to the direction of travel, in step. The way E oscillates is called [[polarisation]]. If you combine two perpendicular components, the result is a line, a circle or an ellipse, depending on the amplitudes and the phase shift Δφ.'
  },
  seen: {
    de: `Das Labor hat eine feste Anordnung: Die Welle läuft in **z-Richtung**, x zeigt waagerecht, y nach oben. E ist rot, B blau. Am Ende der Strecke steht ein dunkler Schirm, der zeigt, welche Bahn die Spitze von E durchläuft – von vorn gesehen, die Welle kommt auf dich zu.

Zuerst schwingt E nur in x-Richtung (Ax = 1, Ay = 0): Die Anzeige meldet „linear polarisiert, Schwingungsrichtung 0° gegen die x-Achse“. Dann hast du Ax = 0 und Ay = 1 gestellt: E schwingt nur senkrecht, die Richtung ist **90°**, und B schwingt dazu waagerecht.

Danach hast du zwei gleich starke Komponenten in x und y überlagert (Ax = Ay = 1) und Δφ = 0 gelassen. Die Spitze von E läuft auf einer Geraden unter **45°** hin und her. Die beiden Komponenten wachsen und schrumpfen gemeinsam.

Schließlich hast du die y-Komponente um eine Viertelperiode verschoben, Δφ = 90°. Die Anzeige meldet „zirkular polarisiert“: Die Spitze von E läuft auf einem Kreis, in der Welle bildet sie eine Schraube. Andere Werte von Δφ zwischen 0° und 180° (der Regler springt in 15°-Schritten) oder, bei Δφ = 90°, ungleiche Amplituden (Schritte von 0,25) geben eine Ellipse. Mit Δφ = 180° und Ax = Ay wird es wieder eine Gerade, jetzt unter **135°**.

<table><tr><th>Ax</th><th>Ay</th><th>Δφ</th><th>Bahn der E-Spitze</th></tr><tr><td>1</td><td>0</td><td>beliebig</td><td>Gerade, 0°</td></tr><tr><td>0</td><td>1</td><td>beliebig</td><td>Gerade, 90°</td></tr><tr><td>1</td><td>1</td><td>0°</td><td>Gerade, 45°</td></tr><tr><td>1</td><td>1</td><td>180°</td><td>Gerade, 135°</td></tr><tr><td>1</td><td>1</td><td>90°</td><td>Kreis</td></tr><tr><td>0,75</td><td>1</td><td>45°</td><td>Ellipse</td></tr></table>`,
    zh: `实验室的布置是固定的：波沿 **z 方向**传播，x 水平，y 向上。E 为红色，B 为蓝色。传播路径末端有一块深色屏幕，显示 E 矢量末端所走的轨迹——迎着波看，波向你迎面而来。

一开始 E 只在 x 方向振动（Ax = 1，Ay = 0）：读数显示“线偏振，振动方向与 x 轴成 0°”。然后你设 Ax = 0、Ay = 1：E 只在竖直方向振动，方向为 **90°**，B 则相应地在水平方向振动。

接着你把 x 和 y 两个同样强的分量叠加（Ax = Ay = 1），Δφ 保持为 0。E 的末端沿一条 **45°** 的直线来回运动。两个分量同时增大、同时减小。

最后你把 y 分量移动四分之一周期，即 Δφ = 90°。读数显示“圆偏振”：E 的末端沿圆周运动，在空间中形成一条螺旋线。0° 与 180° 之间的其他 Δφ（滑块以 15° 为步长），或 Δφ = 90° 时不相等的振幅（步长 0.25），给出椭圆。Ax = Ay 且 Δφ = 180° 时又得到一条直线，这次是 **135°**。

<table><tr><th>Ax</th><th>Ay</th><th>Δφ</th><th>E 末端的轨迹</th></tr><tr><td>1</td><td>0</td><td>任意</td><td>直线，0°</td></tr><tr><td>0</td><td>1</td><td>任意</td><td>直线，90°</td></tr><tr><td>1</td><td>1</td><td>0°</td><td>直线，45°</td></tr><tr><td>1</td><td>1</td><td>180°</td><td>直线，135°</td></tr><tr><td>1</td><td>1</td><td>90°</td><td>圆</td></tr><tr><td>0.75</td><td>1</td><td>45°</td><td>椭圆</td></tr></table>`,
    en: `The lab has a fixed set-up: the wave travels in the **z direction**, x points horizontally, y upwards. E is red, B blue. At the end of the path a dark screen shows the path traced by the tip of E – seen head-on, the wave coming towards you.

First E oscillates only in the x direction (Ax = 1, Ay = 0): the readout says "linearly polarised, direction 0° from the x axis". Then you set Ax = 0 and Ay = 1: E oscillates only vertically, the direction is **90°**, and B oscillates horizontally.

Next you superposed two equally strong components in x and y (Ax = Ay = 1) and left Δφ = 0. The tip of E moves back and forth along a line at **45°**. The two components grow and shrink together.

Finally you shifted the y component by a quarter period, Δφ = 90°. The readout says "circularly polarised": the tip of E runs round a circle, and in the wave it forms a helix. Other values of Δφ between 0° and 180° (the slider moves in steps of 15°), or unequal amplitudes at Δφ = 90° (steps of 0.25), give an ellipse. With Δφ = 180° and Ax = Ay you get a line again, now at **135°**.

<table><tr><th>Ax</th><th>Ay</th><th>Δφ</th><th>path of the tip of E</th></tr><tr><td>1</td><td>0</td><td>any</td><td>line, 0°</td></tr><tr><td>0</td><td>1</td><td>any</td><td>line, 90°</td></tr><tr><td>1</td><td>1</td><td>0°</td><td>line, 45°</td></tr><tr><td>1</td><td>1</td><td>180°</td><td>line, 135°</td></tr><tr><td>1</td><td>1</td><td>90°</td><td>circle</td></tr><tr><td>0.75</td><td>1</td><td>45°</td><td>ellipse</td></tr></table>`
  },
  why: {
    de: `Ein sich änderndes Magnetfeld erzeugt ein elektrisches Feld (Induktion), und ein sich änderndes elektrisches Feld erzeugt ein Magnetfeld. So tragen sich beide Felder gegenseitig weiter, auch durch den leeren Raum – ohne Material, das schwingt. Das Ergebnis ist eine **Transversalwelle**: E und B stehen senkrecht auf der Ausbreitungsrichtung. Außerdem stehen sie senkrecht aufeinander und haben ihre Maxima gleichzeitig. Ist E gerade +y und läuft die Welle in +z, dann zeigt B in −x: E, B und Ausbreitungsrichtung bilden ein Rechtssystem (B ∝ ẑ × E).

Im Vakuum läuft jede elektromagnetische Welle mit der Lichtgeschwindigkeit c = 3 · 10⁸ m/s, und es gilt wie bei jeder Welle c = λ · f. Radiowellen, Mikrowellen und Licht unterscheiden sich nur in der Frequenz.

**Polarisation** beschreibt, wie E schwingt. Weil E ein Vektor ist, kann man ihn in zwei senkrechte Komponenten zerlegen, hier Ex und Ey. Entscheidend ist die Phasenverschiebung Δφ:

• Δφ = 0 oder 180°: Beide erreichen ihre Maxima gleichzeitig (oder genau gegensinnig). Die Spitze bleibt auf einer Geraden, deren Winkel zur x-Achse vom Verhältnis Ay / Ax abhängt: bei gleichen Amplituden 45° (bei Δφ = 180° 135°).

• Δφ = 90° und Ax = Ay: Wenn Ex maximal ist, ist Ey null und umgekehrt. Das ist wie Kosinus und Sinus: Die Spitze läuft auf einem Kreis, E behält seine Länge und dreht sich einmal pro Periode.

• Alles dazwischen: eine Ellipse.

Die Überlagerung ist eine Vektoraddition. Deshalb löschen sich senkrecht zueinander schwingende Wellen nie aus; Auslöschung gibt es nur bei gleicher Schwingungsrichtung.

Ein **Polarisationsfilter** lässt nur die Komponente von E in seiner Durchlassrichtung durch. Die Energie einer Welle ist proportional zum Quadrat der Feldstärke. Bei zirkularem Licht (gleiche Amplituden) trägt jede Komponente die Hälfte, also kommt hinter dem Filter linear polarisiertes Licht mit halber Intensität an.`,
    zh: `变化的磁场产生电场（电磁感应），变化的电场产生磁场。两种场就这样相互接力，即使穿过真空也能传播——不需要有物质来振动。结果是一种**横波**：E 和 B 垂直于传播方向，彼此也垂直，并且同时达到最大值。如果 E 此刻指向 +y，波沿 +z 传播，那么 B 指向 −x：E、B 与传播方向构成右手系（B ∝ ẑ × E）。

在真空中，任何电磁波都以光速 c = 3 · 10⁸ m/s 传播，和所有波一样满足 c = λ · f。无线电波、微波和光只是频率不同。

**偏振**描述 E 怎样振动。因为 E 是矢量，可以分解成两个互相垂直的分量，这里是 Ex 和 Ey。关键在于相位差 Δφ：

• Δφ = 0 或 180°：两个分量同时达到最大值（或恰好反向）。末端始终在一条直线上，这条直线与 x 轴的夹角由 Ay / Ax 的比值决定：振幅相等时为 45°（Δφ = 180° 时为 135°）。

• Δφ = 90° 且 Ax = Ay：Ex 最大时 Ey 为零，反之亦然。这就像余弦和正弦：末端沿圆周运动，E 的大小不变，每个周期转一圈。

• 介于其间的所有情形：椭圆。

叠加就是矢量相加。所以互相垂直振动的波永远不会相互抵消；只有振动方向相同的波才会抵消。

**偏振片**只让 E 在其透光方向上的分量通过。波的能量与场强的平方成正比。对圆偏振光（两分量振幅相等），每个分量各携带一半，所以通过偏振片后得到强度减半的线偏振光。`,
    en: `A changing magnetic field creates an electric field (induction), and a changing electric field creates a magnetic field. In this way the two fields carry each other along, even through empty space – no material has to oscillate. The result is a **transverse wave**: E and B are perpendicular to the direction of travel. They are also perpendicular to each other and reach their maxima at the same moment. If E points in +y right now and the wave travels in +z, then B points in −x: E, B and the direction of travel form a right-handed system (B ∝ ẑ × E).

In vacuum every electromagnetic wave travels at the speed of light c = 3 · 10⁸ m/s, and as for every wave c = λ · f. Radio waves, microwaves and light differ only in frequency.

**Polarisation** describes how E oscillates. Since E is a vector, you can split it into two perpendicular components, here Ex and Ey. The phase shift Δφ decides:

• Δφ = 0 or 180°: both reach their maxima at the same moment (or exactly in opposition). The tip stays on a line whose angle to the x axis depends on the ratio Ay / Ax: for equal amplitudes 45° (135° for Δφ = 180°).

• Δφ = 90° and Ax = Ay: when Ex is at its maximum, Ey is zero and vice versa. This is like cosine and sine: the tip runs round a circle, E keeps its length and turns once per period.

• Everything in between: an ellipse.

The superposition is a vector addition. That is why waves oscillating perpendicular to each other never cancel; cancellation needs the same direction of oscillation.

A **polarising filter** lets through only the component of E along its transmission direction. The energy of a wave is proportional to the square of the field strength. For circularly polarised light (equal amplitudes) each component carries half, so linearly polarised light with half the intensity comes out behind the filter.`
  },
  formula: {
    intro: {
      de: 'Zwei Beziehungen reichen für diese Lektion: die Wellengleichung für die Länge der Welle und die Zerlegung von E in zwei Komponenten.',
      zh: '这一课只需要两个关系：求波长的波动方程，以及把 E 分解成两个分量。',
      en: 'Two relations are enough for this lesson: the wave equation for the wavelength and the splitting of E into two components.'
    },
    eq: 'c = λ · f     Ex = Ax · cos(ωt)     Ey = Ay · cos(ωt + Δφ)',
    read: {
      de: 'Lichtgeschwindigkeit gleich Wellenlänge mal Frequenz; die beiden Komponenten schwingen mit derselben Kreisfrequenz, nur um Δφ gegeneinander verschoben.',
      zh: '光速等于波长乘以频率；两个分量以相同的角频率振动，只是相差 Δφ。',
      en: 'speed of light equals wavelength times frequency; the two components oscillate at the same angular frequency, shifted against each other by Δφ.'
    },
    symbols: [
      ['c', { de: 'Lichtgeschwindigkeit im Vakuum in m/s (hier 3 · 10⁸ m/s)', zh: '真空中的光速，单位 m/s（这里取 3 · 10⁸ m/s）', en: 'speed of light in vacuum in m/s (here 3 · 10⁸ m/s)' }],
      ['λ', { de: 'Wellenlänge in m', zh: '波长，单位 m', en: 'wavelength in m' }],
      ['f', { de: 'Frequenz in Hz', zh: '频率，单位 Hz', en: 'frequency in Hz' }],
      ['Ax, Ay', { de: 'Amplituden der x- und y-Komponente (im Labor 0 bis 1 in Schritten von 0,25)', zh: 'x 和 y 分量的振幅（实验中为 0 到 1，步长 0.25）', en: 'amplitudes of the x and y component (in the lab 0 to 1 in steps of 0.25)' }],
      ['Δφ', { de: 'Phasenverschiebung zwischen y- und x-Komponente in Grad', zh: 'y 分量与 x 分量之间的相位差，单位度', en: 'phase shift between the y and x component in degrees' }]
    ],
    example: {
      de: `**Wellenlänge:** Ein UKW-Sender mit f = 100 MHz = 10⁸ Hz hat λ = c / f = 3 · 10⁸ m/s / 10⁸ Hz = **3 m**. Ein Mikrowellenherd mit f = 2,45 GHz hat dagegen λ = 3 · 10⁸ m/s / 2,45 · 10⁹ Hz ≈ **12,2 cm**.

**Gerade unter 45°:** Mit Ax = Ay = 1 und Δφ = 0 ist Ex = Ey, die Spitze von E liegt immer auf der Winkelhalbierenden. Der Winkel ist arctan(Ay / Ax) = arctan(1) = **45°**.

**Kreis:** Mit Δφ = 90° ist Ey = cos(ωt + 90°) = −sin(ωt). Dann gilt Ex² + Ey² = cos²(ωt) + sin²(ωt) = 1: Der Abstand der Spitze von der Mitte ist immer 1 – ein Kreis.

**Filter:** Bei Ax = Ay = 1 ist die Gesamtenergie ∝ 1² + 1² = 2. Die y-Komponente allein trägt ∝ 1² = 1, also **1/2** davon.`,
      zh: `**波长：** 调频电台 f = 100 MHz = 10⁸ Hz，λ = c / f = 3 · 10⁸ m/s ÷ 10⁸ Hz = **3 m**。而微波炉 f = 2.45 GHz，λ = 3 · 10⁸ m/s ÷ 2.45 · 10⁹ Hz ≈ **12.2 cm**。

**45° 直线：** Ax = Ay = 1 且 Δφ = 0 时，Ex = Ey，E 的末端始终在角平分线上。角度为 arctan(Ay / Ax) = arctan(1) = **45°**。

**圆：** Δφ = 90° 时，Ey = cos(ωt + 90°) = −sin(ωt)。于是 Ex² + Ey² = cos²(ωt) + sin²(ωt) = 1：末端到中心的距离始终是 1——一个圆。

**偏振片：** Ax = Ay = 1 时，总能量 ∝ 1² + 1² = 2。仅 y 分量携带 ∝ 1² = 1，即其中的 **1/2**。`,
      en: `**Wavelength:** an FM radio station with f = 100 MHz = 10⁸ Hz has λ = c / f = 3 · 10⁸ m/s / 10⁸ Hz = **3 m**. A microwave oven with f = 2.45 GHz has λ = 3 · 10⁸ m/s / 2.45 · 10⁹ Hz ≈ **12.2 cm**.

**Line at 45°:** with Ax = Ay = 1 and Δφ = 0 we have Ex = Ey, so the tip of E is always on the bisector. The angle is arctan(Ay / Ax) = arctan(1) = **45°**.

**Circle:** with Δφ = 90°, Ey = cos(ωt + 90°) = −sin(ωt). Then Ex² + Ey² = cos²(ωt) + sin²(ωt) = 1: the distance of the tip from the centre is always 1 – a circle.

**Filter:** with Ax = Ay = 1 the total energy is ∝ 1² + 1² = 2. The y component alone carries ∝ 1² = 1, so **1/2** of it.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Zwei Wellen, die senkrecht zueinander schwingen, löschen sich aus.“', zh: '“两个互相垂直振动的波会相互抵消。”', en: '"Two waves oscillating perpendicular to each other cancel."' },
      fix: {
        de: 'Auslöschen kann sich nur, was in dieselbe Richtung schwingt. Senkrechte Komponenten addieren sich als Vektoren: Bei Δφ = 0 gibt das eine Gerade unter 45°, bei Δφ = 90° einen Kreis.',
        zh: '只有沿同一方向振动的波才会抵消。垂直的分量按矢量相加：Δφ = 0 时得到 45° 的直线，Δφ = 90° 时得到圆。',
        en: 'Only waves oscillating in the same direction can cancel. Perpendicular components add as vectors: at Δφ = 0 you get a line at 45°, at Δφ = 90° a circle.'
      }
    },
    {
      claim: { de: '„Bei zirkularer Polarisation dreht sich die Welle um die eigene Achse, oder E wird abwechselnd stärker und schwächer.“', zh: '“圆偏振时波绕自己的轴旋转，或者 E 时强时弱。”', en: '"With circular polarisation the wave spins about its own axis, or E alternately gets stronger and weaker."' },
      fix: {
        de: 'Die Länge von E bleibt konstant, nur die Richtung ändert sich: Die Spitze läuft auf einem Kreis. Die Welle selbst läuft weiter geradeaus in z-Richtung; im Raum bildet die Spitze eine Schraube.',
        zh: 'E 的大小保持不变，只有方向在变：末端沿圆周运动。波本身仍然沿 z 方向直线前进；在空间中，末端形成一条螺旋线。',
        en: 'The length of E stays constant, only its direction changes: the tip runs round a circle. The wave itself keeps travelling straight in the z direction; in space the tip forms a helix.'
      }
    },
    {
      claim: { de: '„E und B schwingen in Phase, also zeigen sie in dieselbe Richtung.“', zh: '“E 和 B 同相，所以指向同一个方向。”', en: '"E and B oscillate in step, so they point in the same direction."' },
      fix: {
        de: '„Im Gleichtakt“ heißt: Beide sind gleichzeitig maximal und gleichzeitig null. Ihre Richtungen stehen aber senkrecht aufeinander. Zeigt E nach +y und läuft die Welle in +z, zeigt B nach −x.',
        zh: '“同步”的意思是：两者同时达到最大值、同时为零。但它们的方向互相垂直。E 指向 +y、波沿 +z 传播时，B 指向 −x。',
        en: '"In step" means both are at their maximum at the same moment and zero at the same moment. Their directions, however, are perpendicular. If E points to +y and the wave travels in +z, B points to −x.'
      }
    },
    {
      claim: { de: '„Ein Polarisationsfilter lässt bei zirkularem Licht gar nichts durch, weil sich das Licht ja dreht.“', zh: '“圆偏振光的方向在转，所以偏振片什么都挡住了。”', en: '"A polarising filter blocks circularly polarised light completely, because the light rotates."' },
      fix: {
        de: 'Zirkulares Licht hat in jeder Richtung eine Komponente. Der Filter lässt die Komponente in seiner Durchlassrichtung durch: Es bleibt linear polarisiertes Licht mit halber Intensität.',
        zh: '圆偏振光在每个方向上都有分量。偏振片让其透光方向上的分量通过：剩下的是强度减半的线偏振光。',
        en: 'Circularly polarised light has a component in every direction. The filter lets through the component along its transmission direction: linearly polarised light with half the intensity remains.'
      }
    }
  ],
  life: {
    de: `**Antennen:** Eine Stabantenne empfängt am besten, wenn sie parallel zu E steht. Bei einer senkrecht polarisierten Welle muss der Stab senkrecht stehen.

**Satellitenfernsehen:** Zwei Programme können auf derselben Frequenz gesendet werden, eines waagerecht, eines senkrecht polarisiert. Der Empfänger am Schüsselarm filtert die gewünschte Polarisation heraus.

**Sonnenbrillen:** Das Licht, das an einer waagerechten Fläche wie Wasser oder einer nassen Straße reflektiert wird, ist überwiegend waagerecht polarisiert. Polarisationsfilter in Sonnenbrillen, die senkrecht durchlassen, schwächen diese Blendung stark ab.

**3D-Kino:** Viele Kinos senden die Bilder für das linke und rechte Auge mit links- und rechtsdrehend zirkular polarisiertem Licht. Jedes Brillenglas lässt nur seine Drehrichtung durch. Der Vorteil gegenüber linearer Polarisation: Du darfst den Kopf neigen.

**Flüssigkristallbildschirme:** Hinter dem ersten Filter ist das Licht im Display linear polarisiert; die Flüssigkristalle drehen die Polarisation pixelweise, und ein zweiter Filter macht daraus Hell und Dunkel.

Die nächste Lektion heißt Drehstrom und das magnetische Drehfeld: drei Spulen erzeugen ein sich drehendes Magnetfeld. Auch dort überlagern sich Felder verschiedener Richtung mit Phasenverschiebung – nur sind es drei statt zwei.`,
    zh: `**天线：** 棒状天线与 E 平行时接收效果最好。对竖直偏振的波，棒必须竖直放置。

**卫星电视：** 两个节目可以在同一频率上发送，一个水平偏振，一个竖直偏振。碟形天线馈源上的接收器滤出所需的偏振。

**太阳镜：** 水面或湿路面这样的水平面反射出的光，主要是水平偏振的。太阳镜里允许竖直方向通过的偏振片会大大减弱这种眩光。

**3D 电影：** 许多影院用左旋和右旋圆偏振光分别传送给左眼和右眼的画面。每片镜片只让对应旋向的光通过。相对于线偏振的好处是：你可以歪着头看。

**液晶显示屏：** 穿过第一块偏振片后，显示屏内的光是线偏振的；液晶逐个像素地旋转偏振方向，再由第二块偏振片变成亮和暗。

下一课是三相电与旋转磁场：三个线圈产生一个旋转的磁场。那里同样是不同方向的场带着相位差叠加——只不过是三个，而不是两个。`,
    en: `**Antennas:** A rod antenna receives best when it is parallel to E. For a vertically polarised wave the rod must stand vertically.

**Satellite television:** Two programmes can be sent on the same frequency, one horizontally and one vertically polarised. The receiver on the dish arm filters out the polarisation it wants.

**Sunglasses:** Light reflected from a horizontal surface such as water or a wet road is mostly horizontally polarised. Polarising filters in sunglasses that let the vertical direction through reduce this glare strongly.

**3D cinema:** Many cinemas send the pictures for the left and right eye with left- and right-handed circularly polarised light. Each lens passes only its own handedness. The advantage over linear polarisation: you may tilt your head.

**Liquid-crystal displays:** Behind the first filter the light in the display is linearly polarised; the liquid crystals turn the polarisation pixel by pixel, and a second filter turns that into bright and dark.

The next lesson is Three-phase current and the rotating magnetic field: three coils that create a rotating magnetic field. There too, fields pointing in different directions add up with phase shifts – only there are three of them, not two.`
  },
  quiz: [
    {
      q: { de: 'Ax = Ay = 1, Δφ = 0. Wie schwingt E?', zh: 'Ax = Ay = 1，Δφ = 0。E 怎样振动？', en: 'Ax = Ay = 1, Δφ = 0. How does E oscillate?' },
      options: [
        { de: 'Linear unter 45° zur x-Achse', zh: '沿与 x 轴成 45° 的直线', en: 'Linearly at 45° to the x axis' },
        { de: 'Auf einem Kreis', zh: '沿圆周', en: 'Round a circle' },
        { de: 'Gar nicht, die Komponenten löschen sich aus', zh: '不振动，两个分量相互抵消', en: 'Not at all, the components cancel' },
        { de: 'Linear in y-Richtung', zh: '沿 y 方向的直线', en: 'Linearly in the y direction' }
      ],
      answer: 0,
      explain: { de: 'Ex = Ey in jedem Moment: Die Spitze liegt auf der Winkelhalbierenden, arctan(1) = 45°. Senkrechte Komponenten löschen sich nicht aus.', zh: '每一时刻 Ex = Ey：末端在角平分线上，arctan(1) = 45°。垂直的分量不会相互抵消。', en: 'Ex = Ey at every moment: the tip is on the bisector, arctan(1) = 45°. Perpendicular components do not cancel.' }
    },
    {
      q: { de: 'Eine Welle hat Ax = Ay = 1 und Δφ = 90°. Was ändert sich, wenn man Δφ auf 180° stellt?', zh: '一个波有 Ax = Ay = 1，Δφ = 90°。把 Δφ 改成 180° 会怎样？', en: 'A wave has Ax = Ay = 1 and Δφ = 90°. What changes when you set Δφ to 180°?' },
      options: [
        { de: 'Aus dem Kreis wird eine Gerade unter 135°.', zh: '圆变成 135° 的直线。', en: 'The circle becomes a line at 135°.' },
        { de: 'Der Kreis wird größer.', zh: '圆变大。', en: 'The circle gets bigger.' },
        { de: 'Aus dem Kreis wird eine Gerade unter 45°.', zh: '圆变成 45° 的直线。', en: 'The circle becomes a line at 45°.' }
      ],
      answer: 0,
      explain: { de: 'Bei Δφ = 180° ist Ey = −Ex: Die Spitze liegt auf der Geraden unter 180° − 45° = 135°. Die Amplituden ändern sich nicht, also wird nichts größer.', zh: 'Δφ = 180° 时 Ey = −Ex：末端在 180° − 45° = 135° 的直线上。振幅没有变，所以圆不会变大。', en: 'At Δφ = 180°, Ey = −Ex: the tip lies on the line at 180° − 45° = 135°. The amplitudes do not change, so nothing gets bigger.' }
    },
    {
      q: { de: 'Eine Welle ist linear unter 45° polarisiert, ihre Gesamtintensität ist 1. Ein Filter lässt nur die y-Komponente durch. Welche Intensität kommt hinter dem Filter an?', zh: '一个波在 45° 方向线偏振，总强度为 1。偏振片只让 y 分量通过。通过后的强度是多少？', en: 'A wave is linearly polarised at 45°, its total intensity is 1. A filter lets only the y component through. What intensity comes out behind the filter?' },
      options: [
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '1', zh: '1', en: '1' },
        { de: '0', zh: '0', en: '0' },
        { de: '1/4', zh: '1/4', en: '1/4' }
      ],
      answer: 0,
      explain: { de: 'Unter 45° sind Ex und Ey gleich groß, jede Komponente trägt die Hälfte der Energie. Die y-Komponente allein hat also 1/2 der Intensität.', zh: '在 45° 时 Ex 和 Ey 大小相等，每个分量携带一半的能量。所以只有 y 分量时强度为 1/2。', en: 'At 45°, Ex and Ey are equal and each component carries half the energy. The y component alone therefore has 1/2 of the intensity.' }
    }
  ],
  ledger: [
    { v: 45, calc: () => Math.round(Math.atan2(1, 1) * 180 / Math.PI), note: 'angle at Ax=Ay=1, dp=0 (sim polType)' },
    { v: 135, calc: () => Math.round(180 - Math.atan2(1, 1) * 180 / Math.PI), note: 'angle at Ax=Ay=1, dp=180' },
    { v: 90, calc: () => 180 / 2, note: 'Ax=0 -> 90 deg; also dp for circular' },
    { v: 3, calc: () => 3e8 / 1e8, note: 'wavelength at 100 MHz in m' },
    { v: 12.2, calc: () => Math.round(3e8 / 2.45e9 * 1000) / 10, note: 'wavelength at 2.45 GHz in cm' },
    { v: 1, calc: () => Math.tan(Math.PI / 4), approx: true, note: 'arctan(1)=45deg' },
    { v: 2, calc: () => 1 + 1, note: 'total energy 1^2+1^2' },
    { v: 0.5, calc: () => 1 / 2, note: 'half intensity' },
    { v: 0.25, calc: () => 1 / 4, note: 'amplitude step; wrong quiz option 1/4' }
  ]
});
