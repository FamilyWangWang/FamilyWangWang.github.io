/* K-D10 · Wissen: Kernspin und MRT / 核自旋与 MRT / Nuclear spin and MRI */
Lab.deep({
  id: 'K-D10',
  lead: {
    de: 'Protonen verhalten sich wie winzige Kreisel-Magnete. Im Magnetfeld B₀ kreiseln sie mit der [[larmorfrequenz]] **f = 42,58 MHz/T · B₀**. Ein Radiopuls in genau diesem Takt kippt sie, und ein Magnetfeld, das von Ort zu Ort verschieden stark ist, verrät, woher das Signal kommt.',
    zh: '质子像一个个带磁性的小陀螺。在磁场 B₀ 中，它们以[[larmorfrequenz]] **f = 42.58 MHz/T · B₀** 打转。节拍正好相同的射频脉冲能使它们翻转，而强弱随位置变化的磁场能告诉我们信号来自哪里。',
    en: 'Protons behave like tiny spinning magnets. In a magnetic field B₀ they circle at the [[larmorfrequenz]] **f = 42.58 MHz/T · B₀**. A radio pulse in exactly this rhythm tips them over, and a magnetic field whose strength differs from place to place reveals where the signal comes from.'
  },
  seen: {
    de: `Im Labor stehen sieben Pfeile für sieben [[kernspin|Kernspins]] entlang des Körpers, von x = −0,3 m bis x = +0,3 m. Ein gekippter Pfeil ist rot, die anderen sind blau. Die Anzeige nennt die Larmorfrequenz in der Mitte, die Zahl der gekippten Spins und das Signal in Prozent.

Zuerst hast du bei B₀ = 1,5 T die Frequenz des Radiopulses abgestimmt. Die Kerne reagieren nur in einem schmalen Bereich: Im Labor kippen sie von 63,6 bis 64,1 MHz, bei 63,5 oder 64,2 MHz geschieht nichts. Bei 3 T lag der Bereich bei 127,5 bis 128,0 MHz.

Dann hast du den Kippwinkel verändert. Am Ende hast du das **Gradientenfeld** eingeschaltet und nur die Kerne bei x = +0,2 m gekippt, und zwar mit 64,2 MHz.

<table><tr><th>B₀</th><th>Radiopuls</th><th>Kippwinkel, Gradient</th><th>gekippt</th><th>Signal</th></tr><tr><td>1,5 T</td><td>63,9 MHz</td><td>90°, aus</td><td>7 von 7</td><td>100 %</td></tr><tr><td>3 T</td><td>127,7 MHz</td><td>90°, aus</td><td>7 von 7</td><td>100 %</td></tr><tr><td>1,5 T</td><td>63,9 MHz</td><td>45°, aus</td><td>7 von 7</td><td>71 %</td></tr><tr><td>1,5 T</td><td>63,9 MHz</td><td>180°, aus</td><td>7 von 7</td><td>0 %</td></tr><tr><td>1,5 T</td><td>64,2 MHz</td><td>90°, an</td><td>1 von 7</td><td>14 %</td></tr></table>`,
    zh: `实验室里用七个箭头代表沿身体排列的七个[[kernspin]]，位置从 x = −0.3 m 到 x = +0.3 m。被翻转的箭头是红色的，其余是蓝色的。读数给出中心处的拉莫尔频率、被翻转的自旋个数和以百分数表示的信号。

首先，你在 B₀ = 1.5 T 时调节射频脉冲的频率。原子核只在很窄的范围内有反应：在实验室里，从 63.6 到 64.1 MHz 它们会翻转，63.5 或 64.2 MHz 时什么也不发生。在 3 T 下，这个范围是 127.5 到 128.0 MHz。

接着你改变了翻转角。最后你打开**梯度场**，用 64.2 MHz 只翻转了 x = +0.2 m 处的原子核。

<table><tr><th>B₀</th><th>射频脉冲</th><th>翻转角、梯度</th><th>已翻转</th><th>信号</th></tr><tr><td>1.5 T</td><td>63.9 MHz</td><td>90°，关</td><td>7 个中的 7 个</td><td>100 %</td></tr><tr><td>3 T</td><td>127.7 MHz</td><td>90°，关</td><td>7 个中的 7 个</td><td>100 %</td></tr><tr><td>1.5 T</td><td>63.9 MHz</td><td>45°，关</td><td>7 个中的 7 个</td><td>71 %</td></tr><tr><td>1.5 T</td><td>63.9 MHz</td><td>180°，关</td><td>7 个中的 7 个</td><td>0 %</td></tr><tr><td>1.5 T</td><td>64.2 MHz</td><td>90°，开</td><td>7 个中的 1 个</td><td>14 %</td></tr></table>`,
    en: `In the lab seven arrows stand for seven [[kernspin|nuclear spins]] along the body, from x = −0.3 m to x = +0.3 m. A tipped arrow is red, the others are blue. The readout gives the Larmor frequency at the centre, the number of tipped spins and the signal in per cent.

First you tuned the frequency of the radio pulse at B₀ = 1.5 T. The nuclei respond only in a narrow range: in the lab they tip from 63.6 to 64.1 MHz, and at 63.5 or 64.2 MHz nothing happens. At 3 T the range was 127.5 to 128.0 MHz.

Then you changed the flip angle. At the end you switched on the **gradient field** and tipped only the nuclei at x = +0.2 m, using 64.2 MHz.

<table><tr><th>B₀</th><th>Radio pulse</th><th>Flip angle, gradient</th><th>Tipped</th><th>Signal</th></tr><tr><td>1.5 T</td><td>63.9 MHz</td><td>90°, off</td><td>7 of 7</td><td>100 %</td></tr><tr><td>3 T</td><td>127.7 MHz</td><td>90°, off</td><td>7 of 7</td><td>100 %</td></tr><tr><td>1.5 T</td><td>63.9 MHz</td><td>45°, off</td><td>7 of 7</td><td>71 %</td></tr><tr><td>1.5 T</td><td>63.9 MHz</td><td>180°, off</td><td>7 of 7</td><td>0 %</td></tr><tr><td>1.5 T</td><td>64.2 MHz</td><td>90°, on</td><td>1 of 7</td><td>14 %</td></tr></table>`
  },
  why: {
    de: `**Kreiseln statt Umklappen.** Ein Proton hat einen Eigendrehimpuls und ist zugleich ein kleiner Magnet. Das Magnetfeld will diesen Magneten ausrichten. Weil er einen Drehimpuls hat, weicht er seitlich aus und läuft auf einem Kegel um die Feldrichtung. Das ist die [[praezession]], wie bei einem schrägen Spielzeugkreisel, den die Schwerkraft umwerfen will. Je stärker das Feld, desto schneller geht es herum.

**Nur ein winziger Überschuss.** Die Wärmebewegung wirbelt die Protonen ständig durcheinander. Bei Körpertemperatur und 1,5 T zeigen von einer Million Protonen nur etwa 5 mehr mit dem Feld als dagegen. Weil der Körper ungeheuer viele Protonen enthält, ergibt das trotzdem eine messbare **Magnetisierung** in Feldrichtung. Die Pfeile im Labor sind ein vereinfachtes Bild dafür.

**Resonanz.** Der Radiopuls ist ein schwaches, schnell wechselndes Magnetfeld quer zu B₀. Stimmt sein Takt mit der Präzession überein, stößt er immer im richtigen Augenblick an, und die Kippung wächst Schritt für Schritt. Das ist [[resonanz]], wie beim Anschubsen einer Schaukel. Passt der Takt nicht, heben sich die Stöße nach kurzer Zeit wieder auf.

**Das Signal.** Nur der Teil der Magnetisierung, der quer zu B₀ steht, dreht sich im Kreis. Er ändert das Magnetfeld in der Empfangsspule ständig und erzeugt dort eine [[induktionsspannung]]. Bei 90° liegt alles quer, bei 180° wieder nichts.

**Der Ort.** Die Spule selbst sieht einem Signal nicht an, aus welcher Schicht es stammt. Darum macht man B₀ entlang x ungleich. Dann gehört zu jedem Ort eine eigene Frequenz. Im Labor liegen benachbarte Schichten 10 cm auseinander, ihre Frequenzen unterscheiden sich um 0,17 MHz.

Nach dem Puls kehrt die Magnetisierung allmählich in die Ausgangslage zurück. Wie schnell das geschieht, hängt vom Gewebe ab. Daraus und aus der unterschiedlichen Zahl der Protonen entstehen im echten Bild die Helligkeitsunterschiede. Das Labor zeigt diesen Teil nicht.`,
    zh: `**打转而不是直接倒向一边。** 质子有自转角动量，同时又是一个小磁体。磁场想把这个磁体摆正。由于有角动量，它向侧面偏让，沿一个圆锥面绕磁场方向转动。这就是[[praezession]]，就像重力想把一个倾斜的玩具陀螺扳倒一样。磁场越强，转得越快。

**只有极小的富余。** 热运动不断把质子搅乱。在体温和 1.5 T 下，每一百万个质子中，顺着磁场的只比逆着磁场的多大约 5 个。由于人体内的质子多得惊人，这样仍然能在磁场方向上形成可测量的**磁化**。实验室里的箭头是对它的简化图示。

**共振。** 射频脉冲是一个垂直于 B₀、快速变化的弱磁场。它的节拍与进动一致时，每次都在恰当的时刻推一下，翻转角就一步步增大。这就是[[resonanz]]，就像推秋千。节拍不合时，推力很快就互相抵消了。

**信号。** 只有垂直于 B₀ 的那部分磁化在做圆周运动。它使接收线圈处的磁场不断变化，在线圈中产生[[induktionsspannung]]。90° 时全部磁化都在横向，180° 时横向部分又没有了。

**位置。** 线圈本身无法从信号看出它来自哪一层。因此让 B₀ 沿 x 方向各处不同，这样每个位置就有自己的频率。实验室里相邻层面相距 10 cm，频率相差 0.17 MHz。

脉冲过后，磁化逐渐回到原来的状态。回得多快取决于组织的种类。真实图像中的明暗差别就来自这一点以及各处质子数量的不同。实验室没有演示这一部分。`,
    en: `**Circling instead of just turning over.** A proton has an intrinsic angular momentum and is at the same time a small magnet. The magnetic field tries to line this magnet up. Because it has angular momentum, it gives way sideways and runs on a cone around the field direction. This is [[praezession]], as with a tilted toy top that gravity tries to tip over. The stronger the field, the faster it goes round.

**Only a tiny surplus.** Thermal motion keeps jumbling the protons. At body temperature and 1.5 T, out of a million protons only about 5 more point with the field than against it. Because the body contains an enormous number of protons, this still gives a measurable **magnetisation** along the field. The arrows in the lab are a simplified picture of it.

**Resonance.** The radio pulse is a weak, rapidly alternating magnetic field at right angles to B₀. If its rhythm matches the precession, it pushes at the right moment every time, and the tilt grows step by step. This is [[resonanz]], as when you push a swing. If the rhythm does not fit, the pushes soon cancel each other out.

**The signal.** Only the part of the magnetisation at right angles to B₀ goes round in a circle. It keeps changing the magnetic field in the receiver coil and produces an [[induktionsspannung]] there. At 90° all of it lies across the field, at 180° none of it again.

**The place.** The coil itself cannot tell from a signal which slice it comes from. So B₀ is made unequal along x. Then each place has its own frequency. In the lab neighbouring slices are 10 cm apart, and their frequencies differ by 0.17 MHz.

After the pulse the magnetisation gradually returns to where it started. How fast this happens depends on the tissue. In a real image the differences in brightness come from this and from the differing number of protons. The lab does not show this part.`
  },
  formula: {
    intro: {
      de: 'Die Larmorfrequenz ist proportional zum Magnetfeld am Ort des Protons. Mit Gradientenfeld hängt dieses Feld vom Ort x ab. Das Signal hängt vom Kippwinkel α ab.',
      zh: '拉莫尔频率与质子所在处的磁场成正比。开启梯度场后，这个磁场随位置 x 而变。信号的大小取决于翻转角 α。',
      en: 'The Larmor frequency is proportional to the magnetic field where the proton is. With a gradient field, this field depends on the position x. The signal depends on the flip angle α.'
    },
    eq: {
      de: 'f = 42,58 MHz/T · B    B = B₀ + G · x    S = S₉₀ · sin α',
      zh: 'f = 42.58 MHz/T · B    B = B₀ + G · x    S = S₉₀ · sin α',
      en: 'f = 42.58 MHz/T · B    B = B₀ + G · x    S = S₉₀ · sin α'
    },
    read: {
      de: 'Frequenz gleich 42,58 Megahertz pro Tesla mal Magnetfeld. Magnetfeld gleich Grundfeld plus Gradient mal Ort. Signal gleich Signal bei 90° mal Sinus alpha.',
      zh: '频率等于每特斯拉 42.58 兆赫乘以磁场强度。磁场等于主磁场加上梯度乘以位置。信号等于 90° 时的信号乘以 sin α。',
      en: 'Frequency equals 42.58 megahertz per tesla times magnetic field. Field equals main field plus gradient times position. Signal equals the signal at 90° times sine alpha.'
    },
    symbols: [
      ['f', { de: 'Larmorfrequenz in MHz', zh: '拉莫尔频率，单位 MHz', en: 'Larmor frequency in MHz' }],
      ['B, B₀', { de: 'Magnetfeld am Ort des Protons und Grundfeld in der Mitte, in Tesla (T)', zh: '质子所在处的磁场和中心处的主磁场，单位特斯拉（T）', en: 'field where the proton is and main field at the centre, in tesla (T)' }],
      ['G', { de: 'Gradient, im Labor 40 mT/m = 0,040 T/m', zh: '梯度，实验室中为 40 mT/m = 0.040 T/m', en: 'gradient, in the lab 40 mT/m = 0.040 T/m' }],
      ['x', { de: 'Ort entlang des Körpers in m, Mitte x = 0', zh: '沿身体方向的位置，单位 m，中心处 x = 0', en: 'position along the body in m, centre x = 0' }],
      ['α, S, S₉₀', { de: 'Kippwinkel; Signal und Signal bei 90°, bei gleicher Zahl gekippter Spins', zh: '翻转角；在被翻转自旋数相同时的信号和 90° 时的信号', en: 'flip angle; signal and signal at 90°, for the same number of tipped spins' }]
    ],
    example: {
      de: `Bei B₀ = 1,5 T: f = 42,58 · 1,5 MHz = **63,87 MHz**. Bei 3 T: f = **127,74 MHz**.

Mit Gradient an der Stelle x = 0,2 m: B = 1,5 T + 0,040 T/m · 0,2 m = 1,508 T, also f = 42,58 · 1,508 MHz ≈ **64,2 MHz**.

Kippwinkel 45°: S = 100 % · sin 45° ≈ **71 %**.`,
      zh: `B₀ = 1.5 T 时：f = 42.58 × 1.5 MHz = **63.87 MHz**。3 T 时：f = **127.74 MHz**。

开启梯度场，在 x = 0.2 m 处：B = 1.5 T + 0.040 T/m × 0.2 m = 1.508 T，所以 f = 42.58 × 1.508 MHz ≈ **64.2 MHz**。

翻转角 45°：S = 100 % × sin 45° ≈ **71 %**。`,
      en: `At B₀ = 1.5 T: f = 42.58 · 1.5 MHz = **63.87 MHz**. At 3 T: f = **127.74 MHz**.

With the gradient, at x = 0.2 m: B = 1.5 T + 0.040 T/m · 0.2 m = 1.508 T, so f = 42.58 · 1.508 MHz ≈ **64.2 MHz**.

Flip angle 45°: S = 100 % · sin 45° ≈ **71 %**.`
    },
    deeper: {
      de: 'Warum ionisiert der Radiopuls nicht? Ein Photon hat die Energie E = h · f. Bei 63,87 MHz sind das 6,626 · 10⁻³⁴ Js · 63,87 · 10⁶ Hz ≈ 4,23 · 10⁻²⁶ J, also etwa 2,6 · 10⁻⁷ eV. Um ein Elektron aus einem Molekül zu lösen, braucht man einige eV, mindestens zehnmillionenmal so viel.',
      zh: '射频脉冲为什么不会电离？一个光子的能量是 E = h · f。63.87 MHz 时为 6.626 × 10⁻³⁴ Js × 63.87 × 10⁶ Hz ≈ 4.23 × 10⁻²⁶ J，即约 2.6 × 10⁻⁷ eV。要把电子从分子中打出来需要几个 eV，至少是它的一千万倍。',
      en: 'Why does the radio pulse not ionise? A photon has the energy E = h · f. At 63.87 MHz this is 6.626 · 10⁻³⁴ Js · 63.87 · 10⁶ Hz ≈ 4.23 · 10⁻²⁶ J, that is about 2.6 · 10⁻⁷ eV. Freeing an electron from a molecule takes a few eV, at least ten million times as much.'
    }
  },
  mistakes: [
    {
      claim: { de: '„MRT hat mit dem Atomkern zu tun, also strahlt es radioaktiv.“', zh: '“MRT 和原子核有关，所以有放射性辐射。”', en: '"MRI has to do with the atomic nucleus, so it gives off radioactive radiation."' },
      fix: {
        de: 'Kein Kern zerfällt oder wird umgewandelt. Die Protonen ändern nur die Richtung ihrer Magnetisierung. Verwendet werden Magnetfelder und Radiowellen, keine [[ionisierende_strahlung]]. Ganz ohne Vorsichtsregeln ist MRT trotzdem nicht.',
        zh: '没有任何原子核发生衰变或转变，质子只是改变了磁化的方向。这里用的是磁场和无线电波，没有[[ionisierende_strahlung]]。不过，MRT 仍然有必须遵守的安全规定。',
        en: 'No nucleus decays or is transformed. The protons only change the direction of their magnetisation. Magnetic fields and radio waves are used, no [[ionisierende_strahlung]]. Even so, MRI does come with safety rules.'
      }
    },
    {
      claim: { de: '„Im Magnetfeld zeigen alle Protonen brav in Feldrichtung.“', zh: '“在磁场中，所有质子都整齐地指向磁场方向。”', en: '"In the magnetic field all protons point neatly along the field."' },
      fix: {
        de: 'Die Wärmebewegung verhindert das fast vollständig. Es gibt nur einen Überschuss von wenigen Protonen pro Million. Erst dieser Überschuss liefert das Signal.',
        zh: '热运动几乎完全阻止了这一点。每一百万个质子中只多出几个。正是这点富余提供了信号。',
        en: 'Thermal motion almost entirely prevents this. There is only a surplus of a few protons per million. This surplus alone provides the signal.'
      }
    },
    {
      claim: { de: '„Je größer der Kippwinkel, desto größer das Signal.“', zh: '“翻转角越大，信号越大。”', en: '"The larger the flip angle, the larger the signal."' },
      fix: {
        de: 'Das gilt nur bis 90°. Danach wird der Querteil wieder kleiner, und bei 180° ist er null. Die Magnetisierung ist dann nicht verschwunden, sie zeigt nur gegen B₀.',
        zh: '只在 90° 以内成立。超过 90° 后横向分量又变小，180° 时为零。磁化并没有消失，只是指向与 B₀ 相反的方向。',
        en: 'That holds only up to 90°. Beyond it the transverse part shrinks again, and at 180° it is zero. The magnetisation has not vanished then, it only points against B₀.'
      }
    },
    {
      claim: { de: '„Der große Magnet wird nur für die Aufnahme eingeschaltet.“', zh: '“大磁体只在扫描时才通电。”', en: '"The big magnet is only switched on for the scan."' },
      fix: {
        de: 'Bei den üblichen Geräten mit supraleitender Spule bleibt das Grundfeld auch zwischen den Untersuchungen und nachts bestehen. Gegenstände aus Eisen können deshalb jederzeit angezogen werden.',
        zh: '常见的超导线圈设备，主磁场在两次检查之间和夜间也一直存在。因此铁制物品随时都可能被吸过去。',
        en: 'In the usual scanners with a superconducting coil, the main field stays on between examinations and at night too. Objects made of iron can therefore be pulled in at any time.'
      }
    }
  ],
  life: {
    de: `**Im Krankenhaus:** MRT liefert Schnittbilder, auf denen sich Weichteile gut unterscheiden lassen, zum Beispiel Gehirn, Bandscheiben oder Knorpel im Knie.

**Sicherheit:** Vor der Untersuchung legt man alle losen Metallgegenstände ab. Dinge aus Eisen kann der Magnet mit großer Wucht anziehen. Wer einen Herzschrittmacher oder ein anderes Implantat hat, muss das vorher angeben. Das Fachpersonal prüft dann, ob und unter welchen Bedingungen untersucht werden darf. Die Radiowellen können Gewebe etwas erwärmen, deshalb wird ihre Leistung begrenzt.

**Lärm:** Das laute Klopfen entsteht, weil die Gradientenspulen rasch ein- und ausgeschaltet werden. Darum bekommt man einen Gehörschutz.

**Chemie:** Dasselbe Prinzip heißt dort Kernresonanzspektroskopie (NMR). Damit untersucht man, wie Moleküle aufgebaut sind.

In der nächsten Lektion, **Quarks**, schaust du in die Protonen und Neutronen selbst hinein.`,
    zh: `**在医院里：** MRT 得到的断层图像能很好地区分软组织，例如大脑、椎间盘或膝关节软骨。

**安全：** 检查前要取下身上所有可以取下的金属物品。铁制的东西会被磁体以很大的力量吸过去。装有心脏起搏器或其他植入物的人必须事先说明，由专业人员判断能否检查以及在什么条件下检查。无线电波会使组织略微升温，所以其功率受到限制。

**噪声：** 响亮的敲击声是因为梯度线圈在快速地接通和切断。所以检查时会发给护听用品。

**化学：** 同一原理在那里叫做核磁共振波谱（NMR），用来研究分子的结构。

下一课**夸克**里，你会看到质子和中子的内部。`,
    en: `**In hospital:** MRI gives sectional images in which soft tissues can be told apart well, for example the brain, the discs of the spine or the cartilage in the knee.

**Safety:** Before the scan you put aside all loose metal objects. The magnet can pull things made of iron in with great force. Anyone with a pacemaker or another implant has to say so beforehand. Specialist staff then check whether, and under what conditions, the scan may be done. The radio waves can warm tissue slightly, so their power is limited.

**Noise:** The loud knocking arises because the gradient coils are switched on and off rapidly. That is why you are given hearing protection.

**Chemistry:** There the same principle is called nuclear magnetic resonance (NMR) spectroscopy. It is used to find out how molecules are built.

In the next lesson, **Quarks**, you look inside the protons and neutrons themselves.`
  },
  quiz: [
    {
      q: { de: 'Protonen befinden sich in einem gleichmäßigen Feld von 1,0 T. Welche Radiofrequenz kippt sie?', zh: '质子处在 1.0 T 的均匀磁场中。哪个射频频率能使它们翻转？', en: 'Protons are in a uniform field of 1.0 T. Which radio frequency tips them?' },
      options: [
        { de: 'etwa 42,6 MHz', zh: '约 42.6 MHz', en: 'about 42.6 MHz' },
        { de: 'etwa 63,9 MHz', zh: '约 63.9 MHz', en: 'about 63.9 MHz' },
        { de: 'etwa 85,2 MHz', zh: '约 85.2 MHz', en: 'about 85.2 MHz' }
      ],
      answer: 0,
      explain: { de: 'f = 42,58 MHz/T · 1,0 T ≈ 42,6 MHz. 63,9 MHz gehört zu 1,5 T und 85,2 MHz zu 2 T.', zh: 'f = 42.58 MHz/T × 1.0 T ≈ 42.6 MHz。63.9 MHz 对应 1.5 T，85.2 MHz 对应 2 T。', en: 'f = 42.58 MHz/T · 1.0 T ≈ 42.6 MHz. 63.9 MHz belongs to 1.5 T and 85.2 MHz to 2 T.' }
    },
    {
      q: { de: 'B₀ = 1,5 T in der Mitte, das Feld wächst in Richtung positiver x um 40 mT pro Meter. Welche Frequenz trifft die Schicht bei x = −0,1 m?', zh: '中心处 B₀ = 1.5 T，磁场沿 x 正方向每米增加 40 mT。哪个频率对应 x = −0.1 m 处的层面？', en: 'B₀ = 1.5 T at the centre, and the field grows towards positive x by 40 mT per metre. Which frequency hits the slice at x = −0.1 m?' },
      options: [
        { de: 'etwa 63,7 MHz', zh: '约 63.7 MHz', en: 'about 63.7 MHz' },
        { de: 'etwa 64,0 MHz', zh: '约 64.0 MHz', en: 'about 64.0 MHz' },
        { de: 'etwa 63,9 MHz', zh: '约 63.9 MHz', en: 'about 63.9 MHz' }
      ],
      answer: 0,
      explain: { de: 'Bei x = −0,1 m ist B = 1,5 T − 0,004 T = 1,496 T, also f ≈ 63,7 MHz. 64,0 MHz liegt bei x = +0,1 m, 63,9 MHz in der Mitte.', zh: '在 x = −0.1 m 处，B = 1.5 T − 0.004 T = 1.496 T，所以 f ≈ 63.7 MHz。64.0 MHz 对应 x = +0.1 m，63.9 MHz 对应中心。', en: 'At x = −0.1 m, B = 1.5 T − 0.004 T = 1.496 T, so f ≈ 63.7 MHz. 64.0 MHz lies at x = +0.1 m, 63.9 MHz at the centre.' }
    },
    {
      q: { de: 'Bei 90° ist das Signal 100 %. Wie groß ist es bei 30°, wenn dieselben Spins im Resonanzbereich liegen?', zh: '90° 时信号为 100 %。若处于共振范围内的自旋相同，30° 时信号是多少？', en: 'At 90° the signal is 100 %. How large is it at 30° if the same spins are in resonance?' },
      options: [
        { de: '50 %', zh: '50 %', en: '50 %' },
        { de: 'etwa 33 %', zh: '约 33 %', en: 'about 33 %' },
        { de: '100 %', zh: '100 %', en: '100 %' }
      ],
      answer: 0,
      explain: { de: 'Das Signal folgt dem Querteil: sin 30° = 0,5. Es wächst nicht gleichmäßig mit dem Winkel, sonst wäre es ein Drittel.', zh: '信号由横向分量决定：sin 30° = 0.5。它并不随角度均匀增大，否则就会是三分之一。', en: 'The signal follows the transverse part: sin 30° = 0.5. It does not grow evenly with the angle, otherwise it would be one third.' }
    }
  ],
  ledger: [
    { v: 42.58, calc: () => 42.58, note: 'gamma/2pi proton, MHz/T' },
    { v: -0.3, calc: () => -0.3, note: 'first spin position' },
    { v: 0.3, calc: () => 0.3, note: 'last spin position' },
    { v: 1.5, calc: () => 1.5, note: 'B0 in lesson' },
    { v: 3, calc: () => 3, note: 'B0 high field' },
    { v: 63.6, calc: () => Math.ceil((42.58 * 1.5 - 0.3) * 10) / 10, note: 'lowest slider f that tips at 1.5 T' },
    { v: 64.1, calc: () => Math.floor((42.58 * 1.5 + 0.3) * 10) / 10, note: 'highest slider f that tips at 1.5 T' },
    { v: 63.5, calc: () => 63.6 - 0.1, note: 'just below' },
    { v: 64.2, calc: () => Math.round(42.58 * 1.508 * 10) / 10, note: 'slice x = 0.2 m' },
    { v: 127.5, calc: () => Math.ceil((42.58 * 3 - 0.3) * 10) / 10, note: 'lowest f at 3 T' },
    { v: 128.0, calc: () => Math.floor((42.58 * 3 + 0.3) * 10) / 10, note: 'highest f at 3 T' },
    { v: 63.9, calc: () => Math.round(42.58 * 1.5 * 10) / 10, note: 'f at 1.5 T' },
    { v: 127.7, calc: () => Math.round(42.58 * 3 * 10) / 10, note: 'f at 3 T' },
    { v: 7, calc: () => 7, note: 'number of spins' },
    { v: 100, calc: () => Math.round(100 * Math.sin(Math.PI / 2)), note: 'signal 90 deg' },
    { v: 71, calc: () => Math.round(100 * Math.sin(Math.PI / 4)), note: 'signal 45 deg' },
    { v: 0, calc: () => Math.round(100 * Math.sin(Math.PI)), note: 'signal 180 deg' },
    { v: 14, calc: () => Math.round(100 / 7), note: 'one of seven spins' },
    { v: 0.2, calc: () => 0.2, note: 'target position' },
    { v: 90, calc: () => 90, note: 'flip angle' },
    { v: 45, calc: () => 45, note: 'flip angle' },
    { v: 180, calc: () => 180, note: 'flip angle' },
    { v: 5, calc: () => Math.round(Math.tanh(6.626e-34 * 42.58e6 * 1.5 / (2 * 1.381e-23 * 310)) * 1e6), note: 'excess protons per million, 1.5 T, 310 K' },
    { v: 1000000, calc: () => 1e6, note: 'per million' },
    { v: 10, calc: () => 0.1 * 100, note: 'slice spacing in cm' },
    { v: 0.17, calc: () => Math.round(42.58 * 0.04 * 0.1 * 100) / 100, note: 'frequency step per 10 cm' },
    { v: 40, calc: () => 40, note: 'gradient mT/m' },
    { v: 0.040, calc: () => 40 / 1000, note: 'gradient T/m' },
    { v: 63.87, calc: () => 42.58 * 1.5, note: 'f at 1.5 T' },
    { v: 127.74, calc: () => 42.58 * 3, note: 'f at 3 T' },
    { v: 1.508, calc: () => 1.5 + 0.04 * 0.2, note: 'B at x = 0.2' },
    { v: 6.626, calc: () => 6.626, note: 'Planck constant 1e-34 Js' },
    { v: 4.23, calc: () => 6.626 * 63.87 / 100, note: 'photon energy 1e-26 J' },
    { v: 2.6, calc: () => 6.626e-34 * 63.87e6 / 1.602e-19 * 1e7, note: 'photon energy 1e-7 eV' },
    { v: 1.0, calc: () => 1.0, note: 'quiz field' },
    { v: 42.6, calc: () => Math.round(42.58 * 10) / 10, note: 'quiz f at 1 T' },
    { v: 85.2, calc: () => Math.round(42.58 * 2 * 10) / 10, note: 'quiz f at 2 T' },
    { v: 2, calc: () => 85.2 / 42.6, note: 'quiz field 2 T' },
    { v: -0.1, calc: () => -0.1, note: 'quiz position' },
    { v: 0.1, calc: () => 0.1, note: 'quiz position' },
    { v: 0.004, calc: () => 0.04 * 0.1, note: 'quiz field difference' },
    { v: 1.496, calc: () => 1.5 - 0.04 * 0.1, note: 'quiz field' },
    { v: 63.7, calc: () => Math.round(42.58 * 1.496 * 10) / 10, note: 'quiz f' },
    { v: 64.0, calc: () => Math.round(42.58 * 1.504 * 10) / 10, note: 'quiz wrong option' },
    { v: 50, calc: () => Math.round(100 * Math.sin(Math.PI / 6)), note: 'signal 30 deg' },
    { v: 30, calc: () => 30, note: 'quiz angle' },
    { v: 33, calc: () => Math.round(100 / 3), note: 'quiz wrong option' },
    { v: 0.5, calc: () => Math.sin(Math.PI / 6), note: 'sin 30' }
  ]
});
