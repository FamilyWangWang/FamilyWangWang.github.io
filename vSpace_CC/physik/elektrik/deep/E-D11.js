/* E-D11 · Wissen: Der Hertzsche Dipol / 赫兹偶极子 / The Hertzian dipole */
Lab.deep({
  id: 'E-D11',
  lead: {
    de: 'Ein [[hertzdipol]] ist ein gerader Stab, in dem Ladungen hin und her schwingen. Er verliert dabei Energie nicht nur als Wärme, sondern strahlt sie als [[em_welle]] in den Raum ab. Die Welle ist linear polarisiert, und ihre Leistung hängt von der Richtung (∝ sin²θ), vom Empfängerwinkel (∝ cos²α) und vom Abstand (∝ 1 / r²) ab.',
    zh: '[[hertzdipol]]是一根直棒，棒中的电荷来回振荡。它损失的能量不只变成热，还以[[em_welle]]的形式辐射到空间中。这种波是线偏振的，其功率取决于方向（∝ sin²θ）、接收器的转角（∝ cos²α）和距离（∝ 1 / r²）。',
    en: 'A [[hertzdipol]] is a straight rod in which charges oscillate back and forth. It loses energy not only as heat but radiates it into space as an [[em_welle]]. The wave is linearly polarised, and its power depends on the direction (∝ sin²θ), on the receiver angle (∝ cos²α) and on the distance (∝ 1 / r²).'
  },
  seen: {
    de: `Im Labor steht links der Sendestab, senkrecht und fest. Seine beiden Enden sind abwechselnd positiv (rot) und negativ (blau) geladen. Die braunen Feldlinien des elektrischen Feldes lösen sich vom Stab ab und wandern nach außen. Rechts steht der Empfangsdipol mit einem Lämpchen. Die Anzeige gibt die Helligkeit des Lämpchens in Prozent an – bezogen auf den Ausgangszustand: Empfänger seitlich (θ = 90°), Abstand 1 λ, nicht gedreht = 100 %.

**Empfänger drehen** (θ = 90°, r = 1 λ): Du hast ihn um die Verbindungslinie zum Sender gedreht.

<table><tr><th>Drehung α</th><th>Lampe</th></tr><tr><td>0°</td><td>100 %</td></tr><tr><td>45°</td><td>50 %</td></tr><tr><td>90°</td><td>0 %</td></tr></table>

**Empfänger um den Sender bewegen** (gleicher Abstand 1 λ, Drehung 0°): θ ist der Winkel zur Dipolachse.

<table><tr><th>Winkel θ</th><th>Lampe</th></tr><tr><td>90°</td><td>100 %</td></tr><tr><td>60°</td><td>75 %</td></tr><tr><td>30°</td><td>25 %</td></tr><tr><td>0°</td><td>0 %</td></tr></table>

**Abstand ändern** (θ = 90°, Drehung 0°): bei 2 λ zeigt die Lampe 25 %, bei 3 λ 11 %.

Zuletzt hast du die Abstrahlcharakteristik eingeschaltet: Sie sieht aus wie ein Donut um den Stab, in der Achse ist sie null.`,
    zh: `实验室里左边是发射棒，竖直固定。它的两端交替带正电（红）和负电（蓝）。棕色的电场线脱离棒向外传播。右边是带小灯泡的接收偶极子。显示的是小灯泡的亮度百分比——以初始状态为参照：接收器在侧面（θ = 90°）、距离 1 λ、不转动 = 100 %。

**转动接收器**（θ = 90°，r = 1 λ）：你让它绕着与发射天线的连线转动。

<table><tr><th>转角 α</th><th>灯</th></tr><tr><td>0°</td><td>100 %</td></tr><tr><td>45°</td><td>50 %</td></tr><tr><td>90°</td><td>0 %</td></tr></table>

**让接收器绕发射天线移动**（距离不变 1 λ，转角 0°）：θ 是与偶极子轴的夹角。

<table><tr><th>夹角 θ</th><th>灯</th></tr><tr><td>90°</td><td>100 %</td></tr><tr><td>60°</td><td>75 %</td></tr><tr><td>30°</td><td>25 %</td></tr><tr><td>0°</td><td>0 %</td></tr></table>

**改变距离**（θ = 90°，转角 0°）：2 λ 时灯显示 25 %，3 λ 时显示 11 %。

最后你打开了辐射方向图：它像围着棒的一个甜甜圈，沿轴方向为零。`,
    en: `In the lab the transmitting rod stands on the left, vertical and fixed. Its two ends are alternately positively (red) and negatively (blue) charged. The brown field lines of the electric field detach from the rod and travel outwards. On the right is the receiving dipole with a lamp. The display shows the lamp's brightness in percent – relative to the starting state: receiver at the side (θ = 90°), distance 1 λ, not turned = 100 %.

**Turning the receiver** (θ = 90°, r = 1 λ): you turned it about the line to the transmitter.

<table><tr><th>Turn α</th><th>Lamp</th></tr><tr><td>0°</td><td>100 %</td></tr><tr><td>45°</td><td>50 %</td></tr><tr><td>90°</td><td>0 %</td></tr></table>

**Moving the receiver around the transmitter** (same distance 1 λ, turn 0°): θ is the angle to the dipole axis.

<table><tr><th>Angle θ</th><th>Lamp</th></tr><tr><td>90°</td><td>100 %</td></tr><tr><td>60°</td><td>75 %</td></tr><tr><td>30°</td><td>25 %</td></tr><tr><td>0°</td><td>0 %</td></tr></table>

**Changing the distance** (θ = 90°, turn 0°): at 2 λ the lamp shows 25 %, at 3 λ 11 %.

Finally you switched on the radiation pattern: it looks like a doughnut around the rod, and it is zero along the axis.`
  },
  why: {
    de: `Im [[schwingkreis]] bleibt das elektrische Feld im Kondensator, das magnetische in der Spule. Beim Dipol ist das Feld offen: Es füllt den Raum um den Stab. Wenn die Ladung an den Enden ihr Vorzeichen wechselt, kann sich das Feld nicht beliebig schnell mitändern. Die Feldlinien schnüren sich ab und laufen als geschlossene Schleifen davon. Ein sich änderndes E-Feld erzeugt ein B-Feld, ein sich änderndes B-Feld wieder ein E-Feld – so trägt sich die Welle selbst durch den leeren Raum, mit der Lichtgeschwindigkeit c.

**Warum null in Achsenrichtung?** Eine Welle ist transversal: Das E-Feld steht senkrecht zur Ausbreitungsrichtung. Der Stab erzeugt ein Feld, das in der Ebene durch die Stabachse liegt, parallel zur Stabrichtung. Schaust du genau in Richtung der Stabachse, wäre „senkrecht zur Ausbreitung“ und „parallel zum Stab“ unmöglich – dort kann keine Welle laufen. Seitlich, bei θ = 90°, ist die Anordnung am günstigsten. Dazwischen zählt nur die Komponente des Stabes quer zur Blickrichtung, und die ist ∝ sin θ. Die Leistung ist das Quadrat: ∝ sin²θ.

**Warum cos α beim Empfänger?** Der Empfangsstab spürt nur den Teil des E-Feldes, der entlang seiner Achse wirkt. Bei einer Drehung um α bleibt die Komponente E · cos α. Die Leistung ist das Quadrat der Amplitude, also ∝ cos²α. Bei 45° ist cos²45° = 0,5, bei 90° null.

**Warum 1 / r²?** Die Feldstärke der Welle nimmt mit 1 / r ab. Die abgestrahlte Leistung verteilt sich auf eine Kugelfläche mit der Fläche 4π r². Verdoppelst du den Abstand, ist die Fläche viermal so groß und die Leistung pro Fläche nur noch ein Viertel. Das gilt im **Fernfeld**, also weit vom Sender weg (hier ab etwa 1 λ). Dicht am Stab überlagern sich zusätzliche Anteile, die schneller abfallen.`,
    zh: `在[[schwingkreis]]中，电场留在电容器里，磁场留在线圈里。偶极子的场是开放的：它充满棒周围的空间。当两端电荷改变符号时，场不可能任意快地跟着变化。电场线收缩断开，成为闭合的环向外跑去。变化的电场产生磁场，变化的磁场又产生电场——这样波靠自己穿过真空，速度为光速 c。

**为什么沿轴方向为零？**波是横波：电场垂直于传播方向。棒产生的电场位于通过棒轴的平面内，方向与棒平行。如果你正对着棒的轴线方向看，“垂直于传播方向”和“平行于棒”就无法同时成立——那个方向上不可能有波传播。在侧面，即 θ = 90° 时，条件最有利。在两者之间，起作用的只是棒垂直于视线方向的分量，它 ∝ sin θ。功率是它的平方：∝ sin²θ。

**为什么接收器上是 cos α？**接收棒只感受到沿其轴线方向的那部分电场。转过 α 角后，剩下的分量是 E · cos α。功率是振幅的平方，所以 ∝ cos²α。45° 时 cos²45° = 0.5，90° 时为零。

**为什么是 1 / r²？**波的电场强度随 1 / r 减小。辐射功率分布在面积为 4π r² 的球面上。距离加倍，面积变为 4 倍，单位面积上的功率只剩四分之一。这在**远场**成立，即离发射天线较远处（这里大约从 1 λ 起）。靠近棒的地方还叠加有衰减更快的成分。`,
    en: `In the [[schwingkreis]] the electric field stays in the capacitor and the magnetic field in the coil. With the dipole the field is open: it fills the space around the rod. When the charge at the ends changes sign, the field cannot follow arbitrarily fast. The field lines pinch off and travel away as closed loops. A changing E-field produces a B-field, a changing B-field produces an E-field again – so the wave carries itself through empty space at the speed of light c.

**Why zero along the axis?** A wave is transverse: the E-field is perpendicular to the direction of travel. The rod produces a field that lies in the plane through the rod axis, parallel to the rod. Looking exactly along the rod axis, "perpendicular to the direction of travel" and "parallel to the rod" cannot both hold – no wave can travel there. At the side, at θ = 90°, the arrangement is most favourable. In between, only the component of the rod across the line of sight counts, and that is ∝ sin θ. The power is its square: ∝ sin²θ.

**Why cos α at the receiver?** The receiving rod feels only the part of the E-field that acts along its axis. After a turn by α the component E · cos α remains. The power is the square of the amplitude, so ∝ cos²α. At 45° cos²45° = 0.5, at 90° zero.

**Why 1 / r²?** The field strength of the wave falls as 1 / r. The radiated power spreads over a spherical surface of area 4π r². Doubling the distance makes the area four times as large, so the power per area is only a quarter. This holds in the **far field**, far from the transmitter (here from about 1 λ on). Close to the rod there are extra parts that fall off faster.`
  },
  formula: {
    intro: {
      de: 'Zwei Gesetze beschreiben, was die Lampe zeigt: das Abstrahlungsgesetz des Dipols und die Wellenbeziehung, die seine Länge festlegt.',
      zh: '两个定律描述了灯所显示的内容：偶极子的辐射定律，以及决定其长度的波的关系式。',
      en: 'Two laws describe what the lamp shows: the radiation law of the dipole and the wave relation that fixes its length.'
    },
    eq: 'P ∝ sin²θ · cos²α / r²;  c = λ · f;  L = λ / 2',
    read: {
      de: 'Die empfangene Leistung ist proportional zu sin²θ mal cos²α durch r². Die Lichtgeschwindigkeit ist Wellenlänge mal Frequenz. Ein λ/2-Dipol ist eine halbe Wellenlänge lang.',
      zh: '接收到的功率正比于 sin²θ 乘 cos²α 再除以 r²。光速等于波长乘频率。λ/2 偶极子的长度是半个波长。',
      en: 'The received power is proportional to sin²θ times cos²α divided by r². The speed of light is wavelength times frequency. A λ/2 dipole is half a wavelength long.'
    },
    symbols: [
      ['P', { de: 'empfangene Leistung (hier relativ in Prozent angegeben)', zh: '接收到的功率（这里以相对百分比表示）', en: 'received power (given here relatively, in percent)' }],
      ['θ', { de: 'Winkel zwischen Dipolachse und Richtung zum Empfänger', zh: '偶极子轴与指向接收器方向之间的夹角', en: 'angle between dipole axis and direction to the receiver' }],
      ['α', { de: 'Drehung des Empfängers gegen die Feldrichtung', zh: '接收器相对电场方向的转角', en: 'turn of the receiver away from the field direction' }],
      ['r', { de: 'Abstand vom Sender (Fernfeld)', zh: '到发射天线的距离（远场）', en: 'distance from the transmitter (far field)' }],
      ['c', { de: 'Lichtgeschwindigkeit, 3,0 · 10⁸ m/s', zh: '光速，3.0 × 10⁸ m/s', en: 'speed of light, 3.0 × 10⁸ m/s' }],
      ['λ, f', { de: 'Wellenlänge in m, Frequenz in Hz', zh: '波长（m），频率（Hz）', en: 'wavelength in m, frequency in Hz' }]
    ],
    example: {
      de: `Beispiel aus dem Labor: θ = 30°, α = 0°, r = 1 λ. Dann ist sin²30° = 0,5² = **0,25**, also **25 %** – wie die Lampe zeigt.

Mit Drehung und Abstand zugleich: θ = 90°, α = 45°, r = 2 λ. Dann gilt sin²90° = 1, cos²45° = 0,5 und 1 / 2² = 0,25. Das Produkt ist 0,5 · 0,25 = 0,125, also 12,5 % der Ausgangsleistung.

Länge: Ein UKW-Sender mit f = 100 MHz hat λ = c / f = 3 · 10⁸ m/s ÷ 10⁸ Hz = **3 m**. Der λ/2-Dipol ist dann ungefähr **1,5 m** lang.`,
      zh: `实验室中的例子：θ = 30°，α = 0°，r = 1 λ。则 sin²30° = 0.5² = **0.25**，即 **25 %**——和灯显示的一样。

同时转动并改变距离：θ = 90°，α = 45°，r = 2 λ。则 sin²90° = 1，cos²45° = 0.5，1 / 2² = 0.25。乘积为 0.5 × 0.25 = 0.125，即初始功率的 12.5 %。

长度：f = 100 MHz 的调频电台，λ = c / f = 3 × 10⁸ m/s ÷ 10⁸ Hz = **3 m**。λ/2 偶极子大约长 **1.5 m**。`,
      en: `Example from the lab: θ = 30°, α = 0°, r = 1 λ. Then sin²30° = 0.5² = **0.25**, so **25 %** – as the lamp shows.

With turn and distance together: θ = 90°, α = 45°, r = 2 λ. Then sin²90° = 1, cos²45° = 0.5 and 1 / 2² = 0.25. The product is 0.5 · 0.25 = 0.125, so 12.5 % of the starting power.

Length: an FM transmitter with f = 100 MHz has λ = c / f = 3 × 10⁸ m/s ÷ 10⁸ Hz = **3 m**. The λ/2 dipole is then about **1.5 m** long.`
    },
    deeper: {
      de: 'Warum genau λ/2? Die Ladung läuft im Stab hin und her wie eine stehende Welle auf einer Saite. Der Strom ist in der Mitte am größten und an den Enden null, weil dort keine Ladung weiterfließen kann; die Ladung (und die Spannung) ist dafür an den Enden am größten, in der Mitte null. Das passt zu einer halben Wellenlänge. Genau dann schwingt der Stab in Resonanz, und der Strom, der die Strahlung erzeugt, ist bei gleicher Speisung am größten.',
      zh: '为什么恰好是 λ/2？电荷在棒中来回运动，就像琴弦上的驻波。电流在中间最大，在两端为零，因为那里电荷无法继续流动；电荷（和电压）则在两端最大，在中间为零。这正好对应半个波长。此时棒处于共振状态，在相同的激励下，产生辐射的电流最大。',
      en: 'Why exactly λ/2? The charge moves back and forth in the rod like a standing wave on a string. The current is largest in the middle and zero at the ends, because no charge can flow on from there; the charge (and voltage) is largest at the ends and zero in the middle. That fits half a wavelength. Exactly then the rod oscillates in resonance, and the current that produces the radiation is largest for the same drive.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Sender strahlt in alle Richtungen gleich stark.“', zh: '“发射天线向各个方向辐射得一样强。”', en: '"A transmitter radiates equally strongly in all directions."' },
      fix: {
        de: 'Der Dipol strahlt am stärksten senkrecht zu seinem Stab (θ = 90°) und in Achsenrichtung gar nicht (θ = 0°). Die Charakteristik hat die Form eines Donuts. Nur eine gedachte Kugelquelle strahlt überall gleich.',
        zh: '偶极子在垂直于棒的方向辐射最强（θ = 90°），沿轴方向完全不辐射（θ = 0°）。方向图的形状像甜甜圈。只有想象中的点状球对称辐射源才在各方向辐射一样强。',
        en: 'The dipole radiates most strongly perpendicular to its rod (θ = 90°) and not at all along the axis (θ = 0°). The pattern has the shape of a doughnut. Only an imagined spherical source radiates equally everywhere.'
      }
    },
    {
      claim: { de: '„Gedreht um 90° ist der Empfang nur etwas schwächer.“', zh: '“转过 90° 后，接收只是稍微弱一点。”', en: '"Turned by 90° the reception is only a little weaker."' },
      fix: {
        de: 'Der Empfang bricht ganz zusammen: cos 90° = 0. Das E-Feld hat dann keine Komponente entlang des Empfangsstabes. Schon bei 45° bleiben nur 50 % der Leistung übrig – die Leistung fällt mit cos²α, nicht mit cos α.',
        zh: '接收会完全消失：cos 90° = 0。这时电场沿接收棒方向没有分量。即使在 45° 时，也只剩 50 % 的功率——功率随 cos²α 变化，而不是 cos α。',
        en: 'Reception collapses completely: cos 90° = 0. The E-field then has no component along the receiving rod. Even at 45° only 50 % of the power is left – the power falls with cos²α, not cos α.'
      }
    },
    {
      claim: { de: '„Im doppelten Abstand kommt noch die Hälfte der Leistung an.“', zh: '“距离加倍后，还能收到一半的功率。”', en: '"At double the distance half the power still arrives."' },
      fix: {
        de: 'Die Leistung verteilt sich auf eine Kugelfläche, deren Fläche mit r² wächst. Im Fernfeld sinkt sie daher mit 1 / r²: im doppelten Abstand ein Viertel, im dreifachen ein Neuntel (11 %). Die Feldstärke dagegen fällt nur mit 1 / r.',
        zh: '功率分布在一个面积随 r² 增大的球面上。在远场它因此随 1 / r² 减小：距离加倍时为四分之一，三倍时为九分之一（11 %）。电场强度则只按 1 / r 减小。',
        en: 'The power spreads over a spherical surface whose area grows with r². In the far field it therefore falls with 1 / r²: a quarter at double the distance, a ninth (11 %) at triple. The field strength, in contrast, falls only with 1 / r.'
      }
    },
    {
      claim: { de: '„Eine Welle braucht ein Material, in dem sie sich ausbreitet.“', zh: '“波需要一种物质才能传播。”', en: '"A wave needs a material to travel in."' },
      fix: {
        de: 'Schall braucht Luft, die elektromagnetische Welle nicht. Sie läuft durch das Vakuum, weil sich E- und B-Feld gegenseitig erzeugen. Auch die Sonne erreicht uns so durch den leeren Weltraum.',
        zh: '声波需要空气，电磁波不需要。它能穿过真空，因为电场和磁场相互产生。太阳的光也是这样穿过空旷的宇宙空间到达我们的。',
        en: 'Sound needs air, the electromagnetic wave does not. It travels through vacuum because E- and B-field generate each other. The light of the Sun reaches us through empty space in the same way.'
      }
    }
  ],
  life: {
    de: `**Rundfunk:** Ein senkrechter Sendemast strahlt rundherum waagerecht ab und nicht nach oben. Wer im Auto UKW hört, hat meist eine senkrechte Stabantenne: Sie nimmt die senkrecht polarisierte Welle gut auf. Bei Sendern mit waagerechter Polarisation ist es umgekehrt. Deshalb haben manche Fernsehantennen waagerechte Stäbe.

**Handy, WLAN, Radar:** Auch sie senden und empfangen mit Antennen, die auf dem Dipolprinzip beruhen oder daraus abgeleitet sind. Radar sendet gebündelt, damit die Leistung nicht gleichmäßig in alle Richtungen verloren geht.

**Reichweite:** Weil die Leistung mit 1 / r² abnimmt, braucht ein doppelt so weit entfernter Empfänger bei gleicher Empfindlichkeit ungefähr den vierfachen Sendeaufwand.

**Geschichte:** Heinrich Hertz wies 1886 in Karlsruhe diese Wellen im Labor nach. Er sah kleine Funken im Empfangsring. Sein Aufbau war nichts anderes als dein Experiment: ein Sendestab, ein Empfangsstab, dazwischen ein paar Meter Luft – und die Erkenntnis, dass Licht und diese Wellen von derselben Art sind.

Im nächsten Experiment geht es um ein ganz anderes Magnetfeld: **Magnetfeld einer Spule und Erdmagnetfeld**.`,
    zh: `**广播：**竖直的发射塔向四周水平辐射，而不向正上方辐射。在汽车里听调频广播，一般用竖直的杆状天线：它能很好地接收竖直偏振的波。对水平偏振的电台则相反。因此有些电视天线的杆是水平的。

**手机、无线网、雷达：**它们也用天线收发，原理基于偶极子或由它衍生而来。雷达把信号聚成一束发射，使功率不致均匀地损失在所有方向上。

**距离：**因为功率按 1 / r² 减小，接收器距离加倍、灵敏度不变时，大约需要四倍的发射功率。

**历史：**海因里希·赫兹于 1886 年在卡尔斯鲁厄的实验室里证实了这种波。他在接收环中看到了小小的火花。他的装置和你的实验本质上一样：一根发射棒、一根接收棒、中间隔着几米空气——并由此认识到光和这些波属于同一类。

下一个实验讲的是完全不同的磁场：**通电线圈的磁场与地磁场**。`,
    en: `**Radio:** a vertical transmitter mast radiates horizontally all round and not upwards. In the car, FM radio usually uses a vertical rod antenna: it picks up the vertically polarised wave well. For transmitters with horizontal polarisation it is the other way round. That is why some television antennas have horizontal rods.

**Mobile phone, Wi-Fi, radar:** they also send and receive with antennas based on the dipole principle or derived from it. Radar transmits in a beam, so that the power is not lost evenly in all directions.

**Range:** because the power falls with 1 / r², a receiver twice as far away needs about four times the transmitting effort at the same sensitivity.

**History:** Heinrich Hertz detected these waves in the lab in Karlsruhe in 1886. He saw tiny sparks in the receiving ring. His setup was essentially your experiment: a transmitting rod, a receiving rod, a few metres of air between them – and the insight that light and these waves are of the same kind.

The next experiment is about a very different magnetic field: **The field of a coil and Earth's magnetic field**.`
  },
  quiz: [
    {
      q: {
        de: 'Ein Empfangsdipol steht seitlich vom Sender (θ = 90°), im Abstand 1 λ, im Fernfeld. Er ist um 60° aus der Feldrichtung gedreht. Wie viel Prozent der Leistung im Vergleich zur nicht gedrehten Stellung kommen an?',
        zh: '接收偶极子位于发射天线侧面（θ = 90°），距离 1 λ，处于远场。它相对于电场方向转过了 60°。与不转动时相比，接收到的功率是多少百分比？',
        en: 'A receiving dipole is at the side of the transmitter (θ = 90°), at a distance of 1 λ, in the far field. It is turned by 60° away from the field direction. What percentage of the power compared with the unturned position arrives?'
      },
      options: [
        { de: '25 %', zh: '25 %', en: '25 %' },
        { de: '50 %', zh: '50 %', en: '50 %' },
        { de: '75 %', zh: '75 %', en: '75 %' },
        { de: '87 %', zh: '87 %', en: '87 %' }
      ],
      answer: 0,
      explain: { de: 'P ∝ cos²60° = 0,5² = 0,25, also 25 %. 50 % wäre cos 60° (Amplitude), nicht das Quadrat.', zh: 'P ∝ cos²60° = 0.5² = 0.25，即 25 %。50 % 是 cos 60°（振幅），不是平方。', en: 'P ∝ cos²60° = 0.5² = 0.25, so 25 %. 50 % would be cos 60° (the amplitude), not the square.' }
    },
    {
      q: {
        de: 'Der Empfänger steht bei θ = 30° und ist nicht gedreht, im Abstand 2 λ (Fernfeld). Welche Leistung zeigt die Lampe, bezogen auf θ = 90°, 1 λ, nicht gedreht?',
        zh: '接收器位于 θ = 30°，不转动，距离 2 λ（远场）。灯显示的功率是多少？（以 θ = 90°、1 λ、不转动为参照。）',
        en: 'The receiver is at θ = 30° and not turned, at a distance of 2 λ (far field). What power does the lamp show relative to θ = 90°, 1 λ, not turned?'
      },
      options: [
        { de: '6,25 %', zh: '6.25 %', en: '6.25 %' },
        { de: '25 %', zh: '25 %', en: '25 %' },
        { de: '12,5 %', zh: '12.5 %', en: '12.5 %' },
        { de: '50 %', zh: '50 %', en: '50 %' }
      ],
      answer: 0,
      explain: { de: 'sin²30° = 0,25 und 1 / 2² = 0,25. Das Produkt ist 0,0625, also 6,25 %.', zh: 'sin²30° = 0.25，1 / 2² = 0.25。乘积为 0.0625，即 6.25 %。', en: 'sin²30° = 0.25 and 1 / 2² = 0.25. The product is 0.0625, so 6.25 %.' }
    },
    {
      q: {
        de: 'Ein Sender arbeitet mit f = 300 MHz (c = 3 · 10⁸ m/s). Wie lang ist ein passender λ/2-Dipol ungefähr?',
        zh: '一个发射机的频率 f = 300 MHz（c = 3 × 10⁸ m/s）。合适的 λ/2 偶极子大约有多长？',
        en: 'A transmitter works at f = 300 MHz (c = 3 × 10⁸ m/s). About how long is a matching λ/2 dipole?'
      },
      options: [
        { de: '0,5 m', zh: '0.5 m', en: '0.5 m' },
        { de: '1 m', zh: '1 m', en: '1 m' },
        { de: '2 m', zh: '2 m', en: '2 m' },
        { de: '0,25 m', zh: '0.25 m', en: '0.25 m' }
      ],
      answer: 0,
      explain: { de: 'λ = c / f = 3 · 10⁸ m/s ÷ 3 · 10⁸ Hz = 1 m. Die Hälfte davon ist 0,5 m. 1 m wäre die ganze Wellenlänge.', zh: 'λ = c / f = 3 × 10⁸ m/s ÷ 3 × 10⁸ Hz = 1 m，一半是 0.5 m。1 m 是整个波长。', en: 'λ = c / f = 3 × 10⁸ m/s ÷ 3 × 10⁸ Hz = 1 m. Half of it is 0.5 m. 1 m would be the whole wavelength.' }
    }
  ],
  ledger: [
    { v: 100, calc: () => 100 * rx(90, 1, 0), note: 'reference: 100 %' },
    { v: 50, calc: () => 100 * rx(90, 1, 45), note: '45° turn → 50 %' },
    { v: 0, calc: () => Math.round(100 * rx(90, 1, 90)), note: '90° turn → 0 %' },
    { v: 75, calc: () => 100 * rx(60, 1, 0), note: 'θ 60° → 75 %' },
    { v: 25, calc: () => 100 * rx(30, 1, 0), note: 'θ 30° → 25 %' },
    { v: 25, calc: () => 100 * rx(90, 2, 0), note: 'r 2 λ → 25 %' },
    { v: 11, calc: () => 100 * rx(90, 3, 0), approx: true, note: 'r 3 λ → 11 %' },
    { v: 0.25, calc: () => Math.sin(30 * Math.PI / 180) ** 2, note: 'sin² 30°' },
    { v: 0.5, calc: () => Math.cos(45 * Math.PI / 180) ** 2, note: 'cos² 45°' },
    { v: 0.125, calc: () => rx(90, 2, 45), note: 'combined example' },
    { v: 12.5, calc: () => 100 * rx(90, 2, 45), note: 'combined example in %' },
    { v: 3, calc: () => 3e8 / 1e8, note: 'λ at 100 MHz in m' },
    { v: 1.5, calc: () => 3e8 / 1e8 / 2, note: 'λ/2 at 100 MHz in m' },
    { v: 0.0625, calc: () => rx(30, 2, 0), note: 'quiz 2' },
    { v: 6.25, calc: () => 100 * rx(30, 2, 0), note: 'quiz 2 in %' },
    { v: 0.5, calc: () => 3e8 / 3e8 / 2, note: 'quiz 3 dipole length' },
    { v: 1, calc: () => 3e8 / 3e8, note: 'quiz 3 λ' }
  ]
});

function rx(th, rr, rot) {
  return Math.sin(th * Math.PI / 180) ** 2 * Math.cos(rot * Math.PI / 180) ** 2 / (rr * rr);
}
