/* O-D08 · Wissen: Das Michelson-Interferometer / 迈克耳孙干涉仪 / The Michelson interferometer */
Lab.deep({
  id: 'O-D08',
  lead: {
    de: 'Das Michelson-Interferometer teilt einen Laserstrahl in zwei Teilstrahlen und bringt sie nach verschiedenen Wegen wieder zusammen. Verschiebt man einen Spiegel um s, ändert sich der [[gangunterschied]] um **2s**, und pro Wellenlänge läuft ein Interferenzstreifen vorbei. So gilt **N = 2s / λ**: ein Maßband, dessen Teilung die Lichtwellenlänge ist.',
    zh: '迈克耳孙干涉仪把一束激光分成两束，让它们走过不同的路程后再会合。把一面反射镜移动 s，[[gangunterschied]]就改变 **2s**，每改变一个波长，就有一条干涉条纹经过。于是 **N = 2s / λ**：这是一把刻度就是光的波长的“尺子”。',
    en: 'The Michelson interferometer splits a laser beam into two partial beams and brings them together again after different paths. If one mirror is moved by s, the [[gangunterschied|path difference]] changes by **2s**, and one interference fringe passes for every wavelength. So **N = 2s / λ**: a measuring tape whose scale is the wavelength of light.'
  },
  seen: {
    de: `Der Aufbau: Der Laser sendet einen Strahl auf den Strahlteiler, einen halbdurchlässigen Spiegel. Die eine Hälfte geht geradeaus zu M2, die andere Hälfte seitlich zu M1. Beide werden zurückgeworfen, laufen wieder durch den Strahlteiler und treffen auf dem Schirm zusammen. M1 ist ganz leicht gekippt – darum zeigt der Schirm gerade helle und dunkle Streifen.

Mit dem roten Laser (633 nm) hast du M2 von s = 0 aus verschoben. Der Zähler zeigt, wie viele Streifen an der roten Marke vorbeigelaufen sind. So sieht eine Messreihe aus:

<table><tr><th>s</th><th>Gangunterschied 2s</th><th>Zähler N</th></tr><tr><td>0,32 µm</td><td>0,64 µm</td><td>1</td></tr><tr><td>0,64 µm</td><td>1,28 µm</td><td>2</td></tr><tr><td>0,95 µm</td><td>1,90 µm</td><td>3</td></tr><tr><td>1,27 µm</td><td>2,54 µm</td><td>4</td></tr><tr><td>1,59 µm</td><td>3,18 µm</td><td>5</td></tr></table>

Der Zähler springt erst auf 5, wenn 2s die Marke 5 · 633 nm = 3,165 µm überschreitet. Weil sich s in Schritten von 0,01 µm einstellen lässt, ist 1,59 µm der erste Wert, bei dem 5 dasteht. Pro Streifen wandert der Spiegel nur um λ/2 = 0,32 µm.

Dann hast du den grünen Laser (532 nm) gewählt, wieder mit s = 1,6 µm: 2s = 3,2 µm, und 3,2 µm / 0,532 µm = 6,0. Es laufen 6 Streifen vorbei – mehr als beim roten Licht, wo es bei 1,6 µm nur 5 waren.

Beim Laser unbekannter Wellenlänge zeigte der Zähler bei s = 2,97 µm genau 10 Streifen. Daraus folgt λ = 2s / N = 2 · 2,97 µm / 10 = 594 nm.

Mit weißem Licht war zunächst nichts zu sehen. Erst bei s nahe 0, wenn 2s unter etwa 1 µm liegt, erschienen farbige Streifen, und bei s = 0 lag der mittlere Streifen auf der Marke.`,
    zh: `装置：激光射到分束镜上，也就是一块半透半反镜。一半光直行到 M2，另一半光向侧面射到 M1。两束光都被反射回来，再穿过分束镜，在屏上会合。M1 稍微倾斜了一点，所以屏上出现笔直的明暗条纹。

用红色激光（633 nm）时，你把 M2 从 s = 0 开始移动。计数器显示有多少条条纹经过了红色标记。一组测量大致如下：

<table><tr><th>s</th><th>光程差 2s</th><th>计数 N</th></tr><tr><td>0.32 µm</td><td>0.64 µm</td><td>1</td></tr><tr><td>0.64 µm</td><td>1.28 µm</td><td>2</td></tr><tr><td>0.95 µm</td><td>1.90 µm</td><td>3</td></tr><tr><td>1.27 µm</td><td>2.54 µm</td><td>4</td></tr><tr><td>1.59 µm</td><td>3.18 µm</td><td>5</td></tr></table>

只有当 2s 超过 5 × 633 nm = 3.165 µm 时，计数器才跳到 5。由于 s 只能以 0.01 µm 为步长调节，1.59 µm 是第一个显示 5 的值。每过一条条纹，反射镜只移动 λ/2 = 0.32 µm。

接着你选了绿色激光（532 nm），同样取 s = 1.6 µm：2s = 3.2 µm，而 3.2 µm / 0.532 µm = 6.0。有 6 条条纹经过——比红光多，红光在 1.6 µm 时只有 5 条。

对未知波长的激光，s = 2.97 µm 时计数器正好显示 10 条。由此得 λ = 2s / N = 2 × 2.97 µm / 10 = 594 nm。

用白光时，一开始什么也看不到。只有 s 接近 0、2s 小于约 1 µm 时，才出现彩色条纹；在 s = 0 时，中央条纹正好落在标记上。`,
    en: `The set-up: the laser sends a beam onto the beam splitter, a half-silvered mirror. One half goes straight on to M2, the other half sideways to M1. Both are reflected, pass the beam splitter again and meet on the screen. M1 is tilted very slightly – that is why the screen shows straight bright and dark fringes.

With the red laser (633 nm) you moved M2 from s = 0. The counter shows how many fringes have passed the red mark. A series of measurements looks like this:

<table><tr><th>s</th><th>path difference 2s</th><th>counter N</th></tr><tr><td>0.32 µm</td><td>0.64 µm</td><td>1</td></tr><tr><td>0.64 µm</td><td>1.28 µm</td><td>2</td></tr><tr><td>0.95 µm</td><td>1.90 µm</td><td>3</td></tr><tr><td>1.27 µm</td><td>2.54 µm</td><td>4</td></tr><tr><td>1.59 µm</td><td>3.18 µm</td><td>5</td></tr></table>

The counter jumps to 5 only when 2s exceeds 5 · 633 nm = 3.165 µm. Since s can be set in steps of 0.01 µm, 1.59 µm is the first value that shows 5. Per fringe the mirror moves only λ/2 = 0.32 µm.

Then you chose the green laser (532 nm), again with s = 1.6 µm: 2s = 3.2 µm, and 3.2 µm / 0.532 µm = 6.0. Six fringes pass – more than with red light, where there were only 5 at 1.6 µm.

For the laser of unknown wavelength the counter showed exactly 10 fringes at s = 2.97 µm. So λ = 2s / N = 2 · 2.97 µm / 10 = 594 nm.

With white light nothing was visible at first. Only with s near 0, when 2s is below about 1 µm, did coloured fringes appear, and at s = 0 the central fringe lay on the mark.`
  },
  why: {
    de: `Am Schirm überlagern sich zwei Wellen, die aus demselben Laserstrahl stammen. Weil sie dieselbe Quelle haben, sind sie [[kohaerent]]: Ihr Phasenunterschied ist fest und hängt nur vom [[gangunterschied]] ab. Beträgt er ein ganzzahliges Vielfaches von λ, verstärken sich die Wellen (hell); bei einem halbzahligen Vielfachen löschen sie sich aus (dunkel).

Warum 2s? Der Strahl läuft zum Spiegel hin **und** zurück. Wird der Spiegel um s verschoben, ist der Hinweg s länger und der Rückweg s länger – zusammen 2s. Darum entspricht ein Streifen nur dem Spiegelweg λ/2, und der Gangunterschied wächst um λ pro Streifen.

Durch die leichte Kippung von M1 ist der Gangunterschied schon über den Schirm hinweg verschieden, deshalb sieht man nebeneinander viele Streifen. Verschiebt man M2, wandert das ganze Muster seitwärts, und der Zähler zählt die vorbeilaufenden Streifen. Von hell zu dunkel an der Marke ändert sich der Gangunterschied um λ/2, also der Spiegel um λ/4.

Ein Vergleich: Zwei Läufer starten gleichzeitig und bleiben im Gleichschritt. Muss einer eine halbe Schrittlänge mehr laufen, ist er genau im Gegentakt. Beim Licht ist der „Schritt“ die Wellenlänge, nur rund 0,5 µm lang, und darum reagiert das Muster auf winzige Verschiebungen.

Weißes Licht besteht aus vielen Wellenlängen. Jede Farbe macht ihr eigenes Streifenmuster, und die Muster haben nur bei Gangunterschied null einen gemeinsamen hellen Streifen. Je größer 2s, desto stärker verschieben sich die Muster der Farben gegeneinander, bis sie sich zu gleichmäßigem Weiß mischen. Darum sieht man die Streifen nur bei fast gleich langen Armen. Das nutzt man, um die exakt gleiche Armlänge zu finden.`,
    zh: `屏上叠加的是两列来自同一束激光的波。因为光源相同，它们是[[kohaerent]]的：相位差是固定的，只取决于[[gangunterschied]]。光程差是 λ 的整数倍时，两列波互相加强（亮）；是半整数倍时，互相抵消（暗）。

为什么是 2s？光束要射向反射镜，**再**返回来。把反射镜移动 s，去程多 s，回程也多 s——合起来是 2s。所以一条条纹只对应反射镜移动 λ/2，每过一条条纹，光程差增加 λ。

由于 M1 稍有倾斜，光程差本来就在屏上各处不同，所以并排能看到许多条纹。移动 M2 时，整个图样横向移动，计数器数出经过的条纹。标记处从亮变暗，光程差改变 λ/2，也就是反射镜移动 λ/4。

打个比方：两名跑步者同时出发，步调一致。如果其中一人多跑半步，他们就正好错开半拍。对光来说，“一步”就是波长，只有大约 0.5 µm，所以图样对极微小的位移也会有反应。

白光由许多波长组成。每种颜色各自形成条纹图样，这些图样只在光程差为零处共有一条亮纹。2s 越大，各种颜色的图样彼此错开得越多，最后混成均匀的白色。所以只有在两臂几乎等长时才看得到条纹。人们正是用这一点来找出完全相等的臂长。`,
    en: `On the screen two waves from the same laser beam overlap. Since they have the same source they are [[kohaerent|coherent]]: their phase difference is fixed and depends only on the [[gangunterschied|path difference]]. If it is a whole multiple of λ, the waves reinforce each other (bright); at a half-integer multiple they cancel (dark).

Why 2s? The beam travels to the mirror **and** back. If the mirror is moved by s, the way there is s longer and the way back is s longer – together 2s. So one fringe corresponds to a mirror movement of only λ/2, and the path difference grows by λ per fringe.

Because M1 is slightly tilted, the path difference already differs across the screen, so many fringes are seen side by side. If M2 is moved, the whole pattern slides sideways and the counter counts the fringes passing. From bright to dark at the mark the path difference changes by λ/2, so the mirror moves by λ/4.

A comparison: two runners start together and keep in step. If one has to run half a stride more, he is exactly out of step. For light the "stride" is the wavelength, only about 0.5 µm long, so the pattern reacts to tiny movements.

White light consists of many wavelengths. Each colour makes its own fringe pattern, and the patterns share a bright fringe only at path difference zero. The larger 2s, the more the colours' patterns shift against each other, until they blend into even white. So fringes are seen only when the arms are almost equally long. This is used to find exactly equal arm lengths.`
  },
  formula: {
    intro: {
      de: 'Jeder Streifen entspricht einem Gangunterschied von einer Wellenlänge. Der Gangunterschied ist 2s. Also passen 2s / λ Wellenlängen in die Verschiebung.',
      zh: '每一条条纹对应一个波长的光程差。光程差是 2s。所以移动中包含 2s / λ 个波长。',
      en: 'Each fringe corresponds to a path difference of one wavelength. The path difference is 2s. So 2s / λ wavelengths fit into the movement.'
    },
    eq: 'N = 2s / λ    bzw.    λ = 2s / N',
    read: {
      de: 'Streifenzahl gleich 2s durch Lambda. Umgestellt: Lambda gleich 2s durch N. Der Zähler zeigt nur ganze Streifen.',
      zh: '条纹数等于 2s 除以 λ。变形后：λ 等于 2s 除以 N。计数器只显示完整的条纹数。',
      en: 'number of fringes equals 2s over lambda. Rearranged: lambda equals 2s over N. The counter shows only whole fringes.'
    },
    symbols: [
      ['N', { de: 'Zahl der vorbeigelaufenen Streifen (ganzzahlig)', zh: '经过的条纹数（整数）', en: 'number of fringes that have passed (integer)' }],
      ['s', { de: 'Verschiebung des Spiegels M2 in µm oder nm', zh: '反射镜 M2 的位移，单位 µm 或 nm', en: 'shift of mirror M2 in µm or nm' }],
      ['2s', { de: 'Änderung des Gangunterschieds (Hin- und Rückweg)', zh: '光程差的改变量（去程和回程）', en: 'change of the path difference (way there and back)' }],
      ['λ', { de: 'Wellenlänge des Lichts in nm', zh: '光的波长，单位 nm', en: 'wavelength of the light in nm' }]
    ],
    example: {
      de: `Aufgabe 1 (rotes Licht): Wie viele Streifen laufen bei s = 1,6 µm vorbei? 2s = 3200 nm, 3200 nm / 633 nm = 5,06. Der Zähler zeigt also **5**. Mit dem grünen Laser: 3200 nm / 532 nm = 6,02, also **6**.

Aufgabe 2 (unbekannter Laser): 10 Streifen bei s = 2,97 µm. λ = 2 · 2,97 µm / 10 = 0,594 µm = **594 nm**. Weil nur ganze Streifen gezählt werden und s Messfehler hat, wählt man in der Praxis möglichst viele Streifen: Der Fehler von höchstens einem Streifen fällt dann kaum ins Gewicht.`,
      zh: `例 1（红光）：s = 1.6 µm 时有多少条条纹经过？2s = 3200 nm，3200 nm / 633 nm = 5.06。所以计数器显示 **5**。换成绿色激光：3200 nm / 532 nm = 6.02，即 **6**。

例 2（未知激光）：s = 2.97 µm 时有 10 条条纹。λ = 2 × 2.97 µm / 10 = 0.594 µm = **594 nm**。因为只数完整的条纹，而且 s 本身有测量误差，实际中会尽量多数一些条纹：这样最多相差一条的误差就几乎不起作用了。`,
      en: `Task 1 (red light): how many fringes pass at s = 1.6 µm? 2s = 3200 nm, 3200 nm / 633 nm = 5.06. So the counter shows **5**. With the green laser: 3200 nm / 532 nm = 6.02, so **6**.

Task 2 (unknown laser): 10 fringes at s = 2.97 µm. λ = 2 · 2.97 µm / 10 = 0.594 µm = **594 nm**. Since only whole fringes are counted and s has measurement error, in practice one counts as many fringes as possible: an error of at most one fringe then hardly matters.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Pro Streifen wandert der Spiegel um eine ganze Wellenlänge.“', zh: '“每过一条条纹，反射镜移动一个完整的波长。”', en: '"Per fringe the mirror moves by a whole wavelength."' },
      fix: {
        de: 'Das Licht läuft zum Spiegel hin und zurück, ein Spiegelweg s ändert den Gangunterschied um 2s. Pro Streifen bewegt sich der Spiegel nur um λ/2 – bei 633 nm sind das 0,32 µm.',
        zh: '光要射向反射镜再返回，反射镜移动 s，光程差改变 2s。每过一条条纹，反射镜只移动 λ/2——633 nm 时是 0.32 µm。',
        en: 'The light travels to the mirror and back, so a mirror movement s changes the path difference by 2s. Per fringe the mirror moves only λ/2 – at 633 nm that is 0.32 µm.'
      }
    },
    {
      claim: { de: '„Kürzere Wellenlänge heißt weniger Streifen.“', zh: '“波长越短，条纹越少。”', en: '"A shorter wavelength means fewer fringes."' },
      fix: {
        de: 'Es ist umgekehrt: N = 2s / λ. Bei gleicher Verschiebung von 1,6 µm zählt man mit grünem Licht (532 nm) 6 Streifen, mit rotem Licht (633 nm) nur 5.',
        zh: '恰好相反：N = 2s / λ。同样移动 1.6 µm，绿光（532 nm）数到 6 条，红光（633 nm）只有 5 条。',
        en: 'It is the other way round: N = 2s / λ. For the same shift of 1.6 µm you count 6 fringes with green light (532 nm), only 5 with red light (633 nm).'
      }
    },
    {
      claim: { de: '„Mit weißem Licht gibt es keine Interferenz.“', zh: '“白光不会发生干涉。”', en: '"With white light there is no interference."' },
      fix: {
        de: 'Jede Farbe interferiert für sich. Die Muster der Farben liegen aber nur bei fast gleich langen Armen (2s unter etwa 1 µm) übereinander. Bei größerem 2s mischen sie sich zu Weiß, und man sieht keine Streifen mehr.',
        zh: '每种颜色各自都会干涉。但只有两臂几乎等长（2s 小于约 1 µm）时，各颜色的图样才叠在一起。2s 更大时它们混成白色，就看不到条纹了。',
        en: 'Each colour interferes on its own. But the patterns of the colours lie on top of each other only when the arms are almost equally long (2s below about 1 µm). At larger 2s they blend to white and no fringes are seen.'
      }
    }
  ],
  life: {
    de: `**Längenmessung:** Mit Interferometern misst man Verschiebungen auf Bruchteile einer Wellenlänge genau, etwa bei der Kontrolle sehr glatter Oberflächen oder in der Positionierung von Werkzeugmaschinen. Der Zähler im Experiment arbeitet nach demselben Prinzip.

**Spektroskopie:** In vielen Infrarot-Spektrometern steckt ein Michelson-Interferometer. Man verschiebt einen Spiegel und zeichnet auf, wie sich die Helligkeit ändert; aus dieser Kurve lässt sich das Spektrum der Lichtquelle berechnen.

**Gravitationswellen:** LIGO nutzt Michelson-Interferometer mit 4 km langen Armen. Eine Gravitationswelle staucht einen Arm und dehnt den anderen nur um etwa ein Tausendstel eines Protonendurchmessers (rund 10⁻¹⁸ m), und das Streifenmuster verrät es.

**Geschichte:** Mit einem solchen Aufbau suchten Michelson und Morley 1887 vergeblich nach einem „Äther“, der das Licht tragen sollte: Die Streifen verschoben sich nicht, wie es bei einem Ätherwind zu erwarten gewesen wäre.

**Nächste Lektion:** Beugung an der Kreisblende und Auflösungsvermögen. Dort geht es darum, warum auch ein perfektes Fernrohr zwei dicht beieinanderliegende Sterne irgendwann nicht mehr trennen kann.`,
    zh: `**长度测量：** 干涉仪可以把位移测到波长的几分之一，例如检验非常光滑的表面，或用于机床的定位。实验里的计数器依据的是同一个原理。

**光谱学：** 许多红外光谱仪里都有一台迈克耳孙干涉仪。移动一面反射镜，记录亮度如何变化；由这条曲线可以算出光源的光谱。

**引力波：** LIGO 使用臂长 4 km 的迈克耳孙干涉仪。引力波使一条臂缩短、另一条臂伸长，变化只有质子直径的千分之一左右（约 10⁻¹⁸ m），而条纹图样会显示出来。

**历史：** 1887 年，迈克耳孙和莫雷用类似的装置寻找传播光的“以太”，结果一无所获：条纹并没有出现以太风所预期的移动。

**下一课：** 圆孔衍射与分辨本领。那里要讲的是，为什么即使是完美的望远镜，也会在两颗星靠得足够近时无法把它们分开。`,
    en: `**Length measurement:** interferometers measure shifts to a fraction of a wavelength, for example when checking very smooth surfaces or in positioning machine tools. The counter in the experiment works on the same principle.

**Spectroscopy:** many infrared spectrometers contain a Michelson interferometer. A mirror is moved and the change in brightness is recorded; from this curve the spectrum of the light source can be calculated.

**Gravitational waves:** LIGO uses Michelson interferometers with 4 km long arms. A gravitational wave squeezes one arm and stretches the other by only about a thousandth of a proton diameter (around 10⁻¹⁸ m), and the fringe pattern reveals it.

**History:** with a similar set-up Michelson and Morley searched in vain in 1887 for an "ether" that was supposed to carry light: the fringes did not shift as an ether wind would have required.

**Next lesson:** Diffraction at a circular aperture and resolving power. It asks why even a perfect telescope can no longer separate two stars once they are close enough together.`
  },
  quiz: [
    {
      q: { de: 'Ein Laser mit λ = 532 nm, M2 wird um s = 0,80 µm verschoben. Wie viele ganze Streifen laufen an der Marke vorbei?', zh: '激光波长 λ = 532 nm，M2 移动 s = 0.80 µm。有多少条完整的条纹经过标记？', en: 'A laser with λ = 532 nm, M2 is moved by s = 0.80 µm. How many whole fringes pass the mark?' },
      options: [
        { de: '3', zh: '3', en: '3' },
        { de: '1', zh: '1', en: '1' },
        { de: '6', zh: '6', en: '6' },
        { de: '2', zh: '2', en: '2' }
      ],
      answer: 0,
      explain: { de: '2s = 1600 nm und 1600 nm / 532 nm = 3,0, also 3 Streifen. Wer s statt 2s nimmt, kommt auf nur 1,5 und damit falsch auf 1 oder 2.', zh: '2s = 1600 nm，1600 nm / 532 nm = 3.0，所以是 3 条。如果用 s 代替 2s，只得到 1.5，从而错成 1 或 2。', en: '2s = 1600 nm and 1600 nm / 532 nm = 3.0, so 3 fringes. Using s instead of 2s gives only 1.5 and so wrongly 1 or 2.' }
    },
    {
      q: { de: 'Ein Spiegel wird um 1,20 µm verschoben, dabei laufen 4 Streifen vorbei. Welche Wellenlänge hat das Licht?', zh: '反射镜移动 1.20 µm，有 4 条条纹经过。光的波长是多少？', en: 'A mirror is moved by 1.20 µm and 4 fringes pass. What is the wavelength of the light?' },
      options: [
        { de: '600 nm', zh: '600 nm', en: '600 nm' },
        { de: '300 nm', zh: '300 nm', en: '300 nm' },
        { de: '4800 nm', zh: '4800 nm', en: '4800 nm' },
        { de: '1200 nm', zh: '1200 nm', en: '1200 nm' }
      ],
      answer: 0,
      explain: { de: 'λ = 2s / N = 2 · 1200 nm / 4 = 600 nm. 300 nm käme heraus, wenn man den Faktor 2 vergisst.', zh: 'λ = 2s / N = 2 × 1200 nm / 4 = 600 nm。忘记因子 2 就会得到 300 nm。', en: 'λ = 2s / N = 2 · 1200 nm / 4 = 600 nm. 300 nm results if the factor 2 is forgotten.' }
    },
    {
      q: { de: 'Wann zeigt das Michelson-Interferometer im Experiment mit weißem Licht Streifen?', zh: '在实验中用白光时，迈克耳孙干涉仪在什么情况下出现条纹？', en: 'When does the Michelson interferometer in the experiment show fringes with white light?' },
      options: [
        { de: 'Wenn beide Arme fast gleich lang sind (2s unter etwa 1 µm).', zh: '两臂几乎等长时（2s 小于约 1 µm）。', en: 'When both arms are almost equally long (2s below about 1 µm).' },
        { de: 'Nur wenn M2 um mehr als 10 µm verschoben ist.', zh: '只有 M2 移动超过 10 µm 时。', en: 'Only when M2 is moved by more than 10 µm.' },
        { de: 'Nie, weil weißes Licht nicht kohärent sein kann.', zh: '从不，因为白光不可能相干。', en: 'Never, because white light cannot be coherent.' }
      ],
      answer: 0,
      explain: { de: 'Nur bei fast gleichen Wegen passen die Wellenzüge der vielen Farben zusammen. Bei größerem Gangunterschied mischen sich die Farben zu Weiß, wie die Anzeige im Experiment sagt.', zh: '只有路程几乎相等时，各种颜色的波列才相互对应。光程差更大时各色混成白色，实验的读数栏里也是这么写的。', en: 'Only with almost equal paths do the wave trains of the many colours match. At a larger path difference the colours blend to white, as the readout in the experiment says.' }
    }
  ],
  ledger: [
    { v: 0.32, calc: () => 633 / 2 / 1000, approx: true, note: 'λ/2 in µm at 633 nm (rounded)' },
    { v: 0.64, calc: () => 2 * 0.32, note: '2s at s = 0.32 µm' },
    { v: 1.28, calc: () => 2 * 0.64, note: '2s at s = 0.64 µm' },
    { v: 1.9, calc: () => 2 * 0.95, note: '2s at s = 0.95 µm' },
    { v: 2.54, calc: () => 2 * 1.27, note: '2s at s = 1.27 µm' },
    { v: 3.18, calc: () => 2 * 1.59, note: '2s at s = 1.59 µm' },
    { v: 1, calc: () => Math.floor(2 * 0.32 * 1000 / 633 + 1e-9), note: 'counter at 0.32 µm' },
    { v: 2, calc: () => Math.floor(2 * 0.64 * 1000 / 633 + 1e-9), note: 'counter at 0.64 µm' },
    { v: 3, calc: () => Math.floor(2 * 0.95 * 1000 / 633 + 1e-9), note: 'counter at 0.95 µm' },
    { v: 4, calc: () => Math.floor(2 * 1.27 * 1000 / 633 + 1e-9), note: 'counter at 1.27 µm' },
    { v: 5, calc: () => Math.floor(2 * 1.59 * 1000 / 633 + 1e-9), note: 'counter at 1.59 µm' },
    { v: 3.165, calc: () => 5 * 633 / 1000, note: '5 · 633 nm in µm' },
    { v: 3.2, calc: () => 2 * 1.6, note: '2s at s = 1.6 µm' },
    { v: 6, calc: () => Math.floor(3200 / 532 + 1e-9), note: 'counter, green, 1.6 µm' },
    { v: 6.0, calc: () => 3.2 / 0.532, approx: true, note: '3.2 µm / 0.532 µm' },
    { v: 6.02, calc: () => 3200 / 532, approx: true, note: '3200/532' },
    { v: 5.06, calc: () => 3200 / 633, approx: true, note: '3200/633' },
    { v: 3200, calc: () => 2 * 1600, note: '2s in nm' },
    { v: 5.94, calc: () => 2 * 2.97, note: '2s at 2.97 µm in µm' },
    { v: 594, calc: () => 2 * 2970 / 10, note: 'unknown laser λ in nm' },
    { v: 0.594, calc: () => 2 * 2.97 / 10, note: 'λ in µm' },
    { v: 1.6, calc: () => 2 * 0.8, note: '2s at s = 0.80 µm in µm' },
    { v: 1600, calc: () => 2 * 800, note: '2s in nm quiz 1' },
    { v: 3.0, calc: () => 1600 / 532, approx: true, note: 'quiz 1 N' },
    { v: 1.5, calc: () => 800 / 532, approx: true, note: 'quiz 1 wrong (s instead of 2s)' },
    { v: 600, calc: () => 2 * 1200 / 4, note: 'quiz 2 λ' },
    { v: 300, calc: () => 1200 / 4, note: 'quiz 2 wrong (no factor 2)' },
    { v: 1200, calc: () => 1.2 * 1000, note: 'quiz 2 s in nm' },
    { v: 0.5, calc: () => 0.5, approx: true, note: 'typical wavelength in µm' }
  ]
});
