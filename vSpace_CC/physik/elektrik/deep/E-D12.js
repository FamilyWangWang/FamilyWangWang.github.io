/* E-D12 · Wissen: Magnetfeld einer Spule und Erdmagnetfeld / 通电线圈的磁场与地磁场 / The field of a coil and Earth's magnetic field */
Lab.deep({
  id: 'E-D12',
  lead: {
    de: 'Ein Strom erzeugt ein Magnetfeld. Wickelt man den Draht zu einer langen [[spule|Spule]], addieren sich die Beiträge aller Windungen zu einem fast gleichmäßigen Feld im Innern: **B = μ₀ · N · I / l**. Eine Kompassnadel zeigt die Richtung der **Summe** aus diesem Feld und dem [[erdmagnetfeld|Erdmagnetfeld]] – und daraus lässt sich das Erdfeld sogar ausmessen.',
    zh: '电流会产生磁场。把导线绕成长[[spule|线圈]]，各匝的贡献叠加，在内部形成近似均匀的磁场：**B = μ₀ · N · I / l**。指南针的磁针指向这个磁场与[[erdmagnetfeld|地磁场]]的**合场**方向——由此甚至可以测出地磁场。',
    en: 'A current creates a magnetic field. If you wind the wire into a long [[spule|coil]], the contributions of all turns add up to an almost uniform field inside: **B = μ₀ · N · I / l**. A compass needle shows the direction of the **sum** of this field and [[erdmagnetfeld|Earth\'s magnetic field]] – and this even lets you measure Earth\'s field.'
  },
  seen: {
    de: `Am Anfang floss kein Strom. Die Nadel zeigte nach Norden, weil das Erdfeld sie ausrichtet. Für die Nadel zählt nur der waagerechte Teil des Erdfeldes: B_h = 20 µT. Die Spule (N = 100 Windungen, Länge l = 30 cm) lag mit ihrer Achse von West nach Ost, also senkrecht zu B_h.

Bei I = 20 mA drehte sich die Nadel um φ = 22,7° nach Osten. Das Spulenfeld im Innern betrug B_Spule = 8,4 µT. Danach hast du die Spule verändert. So sieht die Tabelle aus:

<table><tr><th>N</th><th>I</th><th>l</th><th>B_Spule</th><th>tan φ</th><th>φ</th></tr><tr><td>100</td><td>20 mA</td><td>30 cm</td><td>8,4 µT</td><td>0,42</td><td>22,7°</td></tr><tr><td>200</td><td>20 mA</td><td>30 cm</td><td>16,8 µT</td><td>0,84</td><td>40,0°</td></tr><tr><td>100</td><td>20 mA</td><td>15 cm</td><td>16,8 µT</td><td>0,84</td><td>40,0°</td></tr><tr><td>100</td><td>60 mA</td><td>30 cm</td><td>25,1 µT</td><td>1,26</td><td>51,5°</td></tr></table>

Doppelte Windungszahl und halbe Länge wirken gleich: Das Feld wird doppelt so groß. Es kommt auf die Windungen **pro Länge** an. Der Winkel wächst dabei aber nicht auf das Doppelte: Von 22,7° auf 40,0° – verdoppelt wird tan φ, nicht φ.

Dann solltest du die Nadel auf 45° bringen. Das gelingt bei etwa 48 mA. Bei 45° ist tan φ = 1, also B_Spule = B_h. Zum Schluss hast du den Strom umgepolt: Die Nadel schlug nach Westen aus, das Spulenfeld zeigt dann in die Gegenrichtung.`,
    zh: `一开始没有电流。磁针指向北方，因为地磁场使它定向。对磁针起作用的只有地磁场的水平部分：B_h = 20 µT。线圈（N = 100 匝，长 l = 30 cm）的轴沿西—东方向，因此与 B_h 垂直。

I = 20 mA 时，磁针向东偏转 φ = 22.7°。线圈内部的磁场为 B_线圈 = 8.4 µT。然后你改变了线圈。表格如下：

<table><tr><th>N</th><th>I</th><th>l</th><th>B_线圈</th><th>tan φ</th><th>φ</th></tr><tr><td>100</td><td>20 mA</td><td>30 cm</td><td>8.4 µT</td><td>0.42</td><td>22.7°</td></tr><tr><td>200</td><td>20 mA</td><td>30 cm</td><td>16.8 µT</td><td>0.84</td><td>40.0°</td></tr><tr><td>100</td><td>20 mA</td><td>15 cm</td><td>16.8 µT</td><td>0.84</td><td>40.0°</td></tr><tr><td>100</td><td>60 mA</td><td>30 cm</td><td>25.1 µT</td><td>1.26</td><td>51.5°</td></tr></table>

匝数加倍与长度减半效果相同：磁场都加倍。关键是**单位长度的匝数**。但偏角并没有加倍：从 22.7° 到 40.0°——加倍的是 tan φ，而不是 φ。

接着要求你把磁针调到 45°。电流约 48 mA 时可以做到。45° 时 tan φ = 1，即 B_线圈 = B_h。最后你把电流反向：磁针向西偏转，线圈磁场指向相反方向。`,
    en: `At the start no current flowed. The needle pointed north because Earth's field lines it up. Only the horizontal part of Earth's field matters for the needle: B_h = 20 µT. The coil (N = 100 turns, length l = 30 cm) lay with its axis west to east, at right angles to B_h.

At I = 20 mA the needle turned by φ = 22.7° towards the east. The coil field inside was B_coil = 8.4 µT. Then you changed the coil. This is the table:

<table><tr><th>N</th><th>I</th><th>l</th><th>B_coil</th><th>tan φ</th><th>φ</th></tr><tr><td>100</td><td>20 mA</td><td>30 cm</td><td>8.4 µT</td><td>0.42</td><td>22.7°</td></tr><tr><td>200</td><td>20 mA</td><td>30 cm</td><td>16.8 µT</td><td>0.84</td><td>40.0°</td></tr><tr><td>100</td><td>20 mA</td><td>15 cm</td><td>16.8 µT</td><td>0.84</td><td>40.0°</td></tr><tr><td>100</td><td>60 mA</td><td>30 cm</td><td>25.1 µT</td><td>1.26</td><td>51.5°</td></tr></table>

Double the turns and half the length have the same effect: the field becomes twice as large. What matters is the number of turns **per length**. The angle, however, does not double: from 22.7° to 40.0° – it is tan φ that doubles, not φ.

Then you had to bring the needle to 45°. That works at about 48 mA. At 45°, tan φ = 1, so B_coil = B_h. Finally you reversed the current: the needle swung towards the west, so the coil field points the other way.`
  },
  why: {
    de: `Jede Windung erzeugt in ihrem Innern ein Feld in dieselbe Richtung. In einer langen Spule liegen viele Windungen hintereinander, ihre Felder addieren sich. Außerhalb der Spule laufen die Feldlinien weit auseinander und heben sich im Innern kaum noch auf – deshalb ist das Feld im Innern kräftig und fast gleichmäßig. Bei doppelt so vielen Windungen gibt es auch doppelt so viele Beiträge. Schiebt man dieselben Windungen auf die halbe Länge zusammen, sitzen auf jedem Zentimeter doppelt so viele – das Feld verdoppelt sich ebenfalls. Der Durchmesser spielt in der Formel keine Rolle, solange die Spule viel länger als breit ist und im Innern nur Luft liegt.

Die Richtung gibt die Rechte-Hand-Regel: Krümmen sich die Finger in Stromrichtung um die Spule, zeigt der Daumen in Richtung des Feldes im Innern. Polst du den Strom um, kehrt sich das Feld um.

Magnetfelder sind Vektoren. Am Ort des Kompasses gibt es zwei Felder: B_h nach Norden und B_Spule nach Osten (oder Westen). Weil die Spulenachse West–Ost liegt, stehen beide senkrecht aufeinander. Die Nadel stellt sich in Richtung der Summe ein. Das ergibt ein rechtwinkliges Dreieck mit den Katheten B_Spule und B_h, und für den Ausschlagwinkel gilt tan φ = B_Spule / B_h.

Daraus folgt ein häufiger Irrtum-Auslöser: B_Spule ist proportional zu I, aber der Winkel nicht. tan φ ist proportional zu I, und der Winkel nähert sich nur langsam 90°, ohne ihn je zu erreichen. Das Erdfeld bleibt ja immer da und hält die Nadel zurück.

Das ist der Grund, warum man Spulen mit sehr vielen Windungen wickelt, wenn man bei kleinem Strom ein kräftiges Feld braucht: Die Windungszahl ersetzt den Strom. Gleichzeitig erwärmt sich der Draht bei großem Strom, und das setzt dem Feld praktische Grenzen.

Das Erdfeld selbst kommt aus dem flüssigen Eisen im Erdkern; für diese Lektion genügt: Es wirkt am Kompass als ein festes Feld, dessen waagerechter Teil in Deutschland etwa 20 µT beträgt.`,
    zh: `每一匝导线在其内部产生同方向的磁场。长线圈里有很多匝依次排列，它们的磁场叠加。在线圈外部，磁感线向四周散开，内部几乎不会被抵消——所以线圈内部的磁场很强，而且近似均匀。匝数加倍，贡献也加倍。把同样的匝数压缩到一半长度，每厘米上的匝数就多一倍，磁场同样加倍。只要线圈比直径长得多、内部只有空气，公式里就不出现直径。

方向由右手定则给出：四指沿电流方向绕线圈弯曲，拇指指向线圈内部的磁场方向。电流反向，磁场也反向。

磁场是矢量。在指南针所在处有两个磁场：向北的 B_h 和向东（或向西）的 B_线圈。因为线圈轴沿西—东方向，两者互相垂直。磁针指向合场方向。这样就得到一个以 B_线圈 和 B_h 为直角边的直角三角形，偏角满足 tan φ = B_线圈 / B_h。

由此容易产生一个误解：B_线圈 与 I 成正比，但偏角并不成正比。成正比的是 tan φ，偏角只是缓慢趋近 90°，却永远达不到。因为地磁场始终存在，一直拉着磁针。

这就是为什么需要小电流产生强磁场时，要绕很多匝：匝数可以代替电流。同时，电流大时导线会发热，这给磁场的大小设置了实际限制。

地磁场本身来自地核中流动的液态铁；这节课只需知道：对指南针来说它是一个固定的磁场，其水平部分在德国约为 20 µT。`,
    en: `Every turn creates a field in the same direction inside it. In a long coil many turns sit one behind the other, and their fields add up. Outside the coil the field lines spread far apart, and inside they hardly cancel – so the field inside is strong and almost uniform. With twice as many turns there are twice as many contributions. If you push the same turns together to half the length, every centimetre carries twice as many – the field doubles as well. The diameter does not appear in the formula as long as the coil is much longer than wide and holds only air.

The direction comes from the right-hand rule: if your fingers curl round the coil in the direction of the current, your thumb points along the field inside. Reverse the current and the field reverses.

Magnetic fields are vectors. At the compass there are two fields: B_h towards the north and B_coil towards the east (or west). Because the coil axis lies west–east, they are perpendicular. The needle lines up with the sum. This gives a right-angled triangle with the legs B_coil and B_h, and for the deflection angle tan φ = B_coil / B_h.

That explains a common trap: B_coil is proportional to I, but the angle is not. It is tan φ that is proportional to I, and the angle approaches 90° only slowly without ever reaching it. Earth's field is always there and holds the needle back.

This is why coils with very many turns are wound when a strong field is needed at a small current: the number of turns replaces the current. At the same time the wire heats up at a large current, which sets practical limits to the field.

Earth's field itself comes from the liquid iron in Earth's core; for this lesson it is enough that at the compass it acts as a fixed field whose horizontal part in Germany is about 20 µT.`
  },
  formula: {
    intro: {
      de: 'Für eine **lange** Spule mit Luft im Innern hängt das Feld nur von der Windungszahl pro Länge und vom Strom ab. Der Kompass liefert dazu den Winkel.',
      zh: '对内部为空气的**长**线圈，磁场只取决于单位长度的匝数和电流。指南针则给出偏角。',
      en: 'For a **long** coil with air inside, the field depends only on the turns per length and on the current. The compass supplies the angle.'
    },
    eq: 'B = μ₀ · N · I / l      tan φ = B_Spule / B_h',
    read: {
      de: 'B gleich μ null mal N mal I durch l. Der Tangens des Ausschlagwinkels ist B Spule durch B h.',
      zh: 'B 等于 μ₀ 乘 N 乘 I 除以 l。偏角的正切等于 B_线圈 除以 B_h。',
      en: 'B equals mu-zero times N times I over l. The tangent of the deflection angle is B coil over B h.'
    },
    symbols: [
      ['B', { de: 'Magnetische Flussdichte im Innern der Spule in Tesla (T); hier in µT: 1 µT = 10⁻⁶ T', zh: '线圈内部的磁感应强度，单位特斯拉（T）；这里用 µT：1 µT = 10⁻⁶ T', en: 'magnetic flux density inside the coil in tesla (T); here in µT: 1 µT = 10⁻⁶ T' }],
      ['μ₀', { de: 'magnetische Feldkonstante, 4π · 10⁻⁷ T·m/A', zh: '真空磁导率，4π × 10⁻⁷ T·m/A', en: 'magnetic constant, 4π · 10⁻⁷ T·m/A' }],
      ['N', { de: 'Windungszahl der Spule', zh: '线圈匝数', en: 'number of turns' }],
      ['I', { de: 'Stromstärke in Ampere (A); 20 mA = 0,020 A', zh: '电流，单位安培（A）；20 mA = 0.020 A', en: 'current in amperes (A); 20 mA = 0.020 A' }],
      ['l', { de: 'Länge der Spule in Metern; 30 cm = 0,30 m', zh: '线圈长度，单位米；30 cm = 0.30 m', en: 'length of the coil in metres; 30 cm = 0.30 m' }],
      ['φ', { de: 'Ausschlagwinkel der Nadel aus der Nordrichtung', zh: '磁针偏离北向的偏角', en: 'deflection angle of the needle from north' }],
      ['B_h', { de: 'Horizontalkomponente des Erdfeldes, hier 20 µT', zh: '地磁场的水平分量，这里为 20 µT', en: 'horizontal component of Earth\'s field, here 20 µT' }]
    ],
    example: {
      de: `**Spulenfeld:** N = 100, I = 0,020 A, l = 0,30 m:

B = 4π · 10⁻⁷ T·m/A · 100 · 0,020 A / 0,30 m = 8,4 · 10⁻⁶ T = **8,4 µT**

**Winkel:** tan φ = 8,4 µT / 20 µT = 0,42, also φ = **22,7°** – wie im Experiment.

**Erdfeld messen:** Bei φ = 45° ist B_h = B_Spule. Mit I = 0,048 A: B = 4π · 10⁻⁷ · 100 · 0,048 / 0,30 T = 20 µT. Genau so wurde das Erdfeld früher mit der Tangentenbussole bestimmt.`,
      zh: `**线圈磁场：** N = 100，I = 0.020 A，l = 0.30 m：

B = 4π × 10⁻⁷ T·m/A × 100 × 0.020 A / 0.30 m = 8.4 × 10⁻⁶ T = **8.4 µT**

**偏角：** tan φ = 8.4 µT / 20 µT = 0.42，所以 φ = **22.7°**——与实验一致。

**测量地磁场：** φ = 45° 时 B_h = B_线圈。取 I = 0.048 A：B = 4π × 10⁻⁷ × 100 × 0.048 / 0.30 T = 20 µT。过去正是这样用正切电流计测定地磁场的。`,
      en: `**Coil field:** N = 100, I = 0.020 A, l = 0.30 m:

B = 4π · 10⁻⁷ T·m/A · 100 · 0.020 A / 0.30 m = 8.4 · 10⁻⁶ T = **8.4 µT**

**Angle:** tan φ = 8.4 µT / 20 µT = 0.42, so φ = **22.7°** – as in the experiment.

**Measuring Earth's field:** at φ = 45°, B_h = B_coil. With I = 0.048 A: B = 4π · 10⁻⁷ · 100 · 0.048 / 0.30 T = 20 µT. This is how Earth's field was once determined with the tangent galvanometer.`
    },
    deeper: {
      de: 'Das Erdfeld zeigt in Deutschland nicht waagerecht, sondern schräg nach unten (Inklination etwa 66°). Der Kompass sieht nur den waagerechten Teil B_h = B · cos(Inklination). Mit B ≈ 48 µT ergibt das etwa 20 µT. Die Formel B = μ₀ · N · I / l gilt außerdem nur in der Mitte einer langen Spule; an den Enden ist das Feld auf der Achse nur etwa halb so groß. Übrigens: Der Nordpol der Nadel zeigt zum geografischen Norden – dort liegt also ein magnetischer **Südpol** des Erdfeldes.',
      zh: '在德国，地磁场不是水平的，而是斜向下（磁倾角约 66°）。指南针只“看到”水平部分 B_h = B · cos（磁倾角）。B ≈ 48 µT 时，这约为 20 µT。此外，公式 B = μ₀ · N · I / l 只在长线圈的中部成立；在轴线上的两端，磁场只有中部的一半左右。顺便一提：磁针的北极指向地理北方——所以那里是地磁场的**南极**。',
      en: 'In Germany Earth\'s field does not run horizontally but slopes downwards (inclination about 66°). The compass sees only the horizontal part B_h = B · cos(inclination). With B ≈ 48 µT this gives about 20 µT. The formula B = μ₀ · N · I / l also holds only in the middle of a long coil; at the ends, on the axis, the field is only about half as large. By the way: the needle\'s north pole points to geographic north – so a magnetic **south** pole of Earth\'s field lies there.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelter Strom, doppelter Winkel.“', zh: '“电流加倍，偏角也加倍。”', en: '"Double the current, double the angle."' },
      fix: {
        de: 'Doppelt wird das Feld B_Spule und damit tan φ. Bei 20 mA ist φ = 22,7°, bei 40 mA nur etwa 40,0°, nicht 45,4°. Der Winkel selbst ist nicht proportional zum Strom.',
        zh: '加倍的是磁场 B_线圈，从而是 tan φ。20 mA 时 φ = 22.7°，40 mA 时只有约 40.0°，而不是 45.4°。偏角本身与电流不成正比。',
        en: 'What doubles is the field B_coil and hence tan φ. At 20 mA φ = 22.7°, at 40 mA only about 40.0°, not 45.4°. The angle itself is not proportional to the current.'
      }
    },
    {
      claim: { de: '„Eine dickere Spule hat ein stärkeres Feld.“', zh: '“线圈越粗，磁场越强。”', en: '"A wider coil has a stronger field."' },
      fix: {
        de: 'Für eine lange Spule steht kein Durchmesser in der Formel. Entscheidend sind die Windungen pro Länge N / l und der Strom I.',
        zh: '对长线圈，公式里没有直径。起决定作用的是单位长度的匝数 N / l 和电流 I。',
        en: 'For a long coil there is no diameter in the formula. What counts are the turns per length N / l and the current I.'
      }
    },
    {
      claim: { de: '„Die Nadel zeigt in Richtung des Spulenfeldes.“', zh: '“磁针指向线圈磁场的方向。”', en: '"The needle points along the coil field."' },
      fix: {
        de: 'Sie zeigt in Richtung der Summe aus Spulenfeld **und** Erdfeld. Weil das Erdfeld immer mitwirkt, bleibt φ kleiner als 90°.',
        zh: '磁针指向线圈磁场**与**地磁场的合场方向。因为地磁场始终起作用，φ 总小于 90°。',
        en: 'It points along the sum of the coil field **and** Earth\'s field. Because Earth\'s field always acts too, φ stays below 90°.'
      }
    },
    {
      claim: { de: '„Es ist egal, wie die Spulenachse liegt.“', zh: '“线圈轴怎么放都无所谓。”', en: '"It does not matter how the coil axis lies."' },
      fix: {
        de: 'Die einfache Beziehung tan φ = B_Spule / B_h gilt nur, wenn die beiden Felder senkrecht aufeinander stehen, die Achse also West–Ost liegt.',
        zh: '简单关系 tan φ = B_线圈 / B_h 只在两个磁场互相垂直时成立，也就是线圈轴沿西—东方向。',
        en: 'The simple relation tan φ = B_coil / B_h holds only if the two fields are perpendicular, that is, if the axis lies west–east.'
      }
    }
  ],
  life: {
    de: `**Elektromagnete:** Kräne auf dem Schrottplatz, Türöffner und Relais nutzen das Feld von Spulen – es lässt sich mit dem Strom ein- und ausschalten und über N und I einstellen.

**Medizin:** Ein Magnetresonanztomograph (MRT) hat eine große Spule aus supraleitendem Draht, die ein starkes, gleichmäßiges Feld von mehreren Tesla erzeugt – hunderttausendmal so stark wie die 20 µT des Erdfeldes am Kompass.

**Kompass und Technik:** Wer einen Kompass neben ein Kabel mit starkem Strom hält, sieht die Nadel abweichen. Auch deshalb sind Kompasse auf Schiffen und in Flugzeugen sorgfältig von Stromleitungen abgeschirmt oder kompensiert.

**Wie geht es weiter?** In der nächsten Lektion geht es um ein ganz anderes Feld, das elektrische: Potential und Äquipotentiallinien.`,
    zh: `**电磁铁：** 废品场的起重机、门锁电磁铁和继电器都利用线圈的磁场——它可以用电流开关，并通过 N 和 I 来调节。

**医学：** 磁共振成像仪（MRI）有一个由超导导线绕成的大线圈，产生几特斯拉的强而均匀的磁场——是指南针处 20 µT 地磁场的几十万倍。

**指南针与技术：** 把指南针靠近通有强电流的电缆，会看到磁针偏转。所以船舶和飞机上的指南针要仔细远离电线或加以补偿。

**接下来：** 下一课讲一种完全不同的场，即电场：电势与等势线。`,
    en: `**Electromagnets:** cranes at scrapyards, door openers and relays use the field of coils – it can be switched on and off with the current and set through N and I.

**Medicine:** a magnetic resonance scanner (MRI) has a large coil of superconducting wire that produces a strong, uniform field of several tesla – hundreds of thousands of times the 20 µT of Earth's field at the compass.

**Compass and technology:** hold a compass next to a cable carrying a strong current and the needle deviates. That is also why compasses on ships and aircraft are carefully kept away from power lines or compensated.

**What comes next?** The next lesson deals with a very different field, the electric one: Potential and equipotential lines.`
  },
  quiz: [
    {
      q: { de: 'Eine lange Spule hat N = 200 Windungen, l = 15 cm, I = 10 mA (Luft im Innern). Wie groß ist B im Innern?', zh: '一个长线圈 N = 200 匝，l = 15 cm，I = 10 mA（内部为空气）。内部的 B 是多大？', en: 'A long coil has N = 200 turns, l = 15 cm, I = 10 mA (air inside). How large is B inside?' },
      options: [
        { de: '16,8 µT', zh: '16.8 µT', en: '16.8 µT' },
        { de: '8,4 µT', zh: '8.4 µT', en: '8.4 µT' },
        { de: '33,5 µT', zh: '33.5 µT', en: '33.5 µT' },
        { de: '25,1 µT', zh: '25.1 µT', en: '25.1 µT' }
      ],
      answer: 0,
      explain: { de: 'B = 4π · 10⁻⁷ · 200 · 0,010 / 0,15 T = 16,8 µT. Gegenüber dem Experiment (100 Windungen, 30 cm, 20 mA) ist N doppelt, l halb, I halb: insgesamt Faktor 2.', zh: 'B = 4π × 10⁻⁷ × 200 × 0.010 / 0.15 T = 16.8 µT。与实验（100 匝、30 cm、20 mA）相比，N 加倍，l 减半，I 减半：总共是 2 倍。', en: 'B = 4π · 10⁻⁷ · 200 · 0.010 / 0.15 T = 16.8 µT. Compared with the experiment (100 turns, 30 cm, 20 mA), N is doubled, l halved, I halved: overall a factor of 2.' }
    },
    {
      q: { de: 'Am Kompass wirken B_h = 20 µT nach Norden und B_Spule = 15 µT nach Osten (senkrecht zueinander). Wie groß ist der Ausschlagwinkel?', zh: '指南针处有向北的 B_h = 20 µT 和向东的 B_线圈 = 15 µT（互相垂直）。偏角是多大？', en: 'At the compass B_h = 20 µT acts towards the north and B_coil = 15 µT towards the east (perpendicular). How large is the deflection angle?' },
      options: [
        { de: '36,9°', zh: '36.9°', en: '36.9°' },
        { de: '53,1°', zh: '53.1°', en: '53.1°' },
        { de: '75°', zh: '75°', en: '75°' },
        { de: '45°', zh: '45°', en: '45°' }
      ],
      answer: 0,
      explain: { de: 'tan φ = 15 / 20 = 0,75, also φ = 36,9°. Die Summe der Felder beträgt nach Pythagoras 25 µT. 53,1° wäre der Winkel zur Ostrichtung.', zh: 'tan φ = 15 / 20 = 0.75，所以 φ = 36.9°。由勾股定理，合场为 25 µT。53.1° 是与东向的夹角。', en: 'tan φ = 15 / 20 = 0.75, so φ = 36.9°. By Pythagoras the sum of the fields is 25 µT. 53.1° would be the angle from the east direction.' }
    },
    {
      q: { de: 'Was geschieht mit B_Spule im Innern einer langen Spule (Luft innen), wenn man nur den Durchmesser verdoppelt und N, l und I gleich lässt?', zh: '长线圈（内部为空气）只把直径加倍，N、l、I 不变，内部的 B_线圈 会怎样？', en: 'What happens to B_coil inside a long coil (air inside) if only the diameter is doubled and N, l and I stay the same?' },
      options: [
        { de: 'Es bleibt (fast) gleich.', zh: '（几乎）不变。', en: 'It stays (almost) the same.' },
        { de: 'Es verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Es halbiert sich.', zh: '减半。', en: 'It halves.' }
      ],
      answer: 0,
      explain: { de: 'In B = μ₀ · N · I / l kommt der Durchmesser nicht vor – solange die Spule lang im Vergleich zum Durchmesser bleibt.', zh: 'B = μ₀ · N · I / l 中没有直径——只要线圈相对于直径仍然够长。', en: 'The diameter does not appear in B = μ₀ · N · I / l – as long as the coil stays long compared with its diameter.' }
    }
  ],
  ledger: [
    { v: 0.15, calc: () => 15 / 100, note: '15 cm in m' },
    { v: 0.01, calc: () => 10 / 1000, note: '10 mA in A' },
    { v: 8.4, calc: () => 4e-7 * Math.PI * 100 * 0.02 / 0.3 * 1e6, note: 'B_coil in µT at N=100, 20 mA, 30 cm' },
    { v: 22.7, calc: () => Math.atan(4e-7 * Math.PI * 100 * 0.02 / 0.3 / 20e-6) * 180 / Math.PI, note: 'phi in deg' },
    { v: 0.42, calc: () => 4e-7 * Math.PI * 100 * 0.02 / 0.3 / 20e-6, note: 'tan phi at 20 mA' },
    { v: 16.8, calc: () => 4e-7 * Math.PI * 200 * 0.02 / 0.3 * 1e6, note: 'B_coil N=200' },
    { v: 0.84, calc: () => 4e-7 * Math.PI * 200 * 0.02 / 0.3 / 20e-6, note: 'tan phi N=200' },
    { v: 40.0, calc: () => Math.atan(4e-7 * Math.PI * 200 * 0.02 / 0.3 / 20e-6) * 180 / Math.PI, note: 'phi N=200' },
    { v: 25.1, calc: () => 4e-7 * Math.PI * 100 * 0.06 / 0.3 * 1e6, note: 'B_coil at 60 mA' },
    { v: 1.26, calc: () => 4e-7 * Math.PI * 100 * 0.06 / 0.3 / 20e-6, note: 'tan phi at 60 mA' },
    { v: 51.5, calc: () => Math.atan(4e-7 * Math.PI * 100 * 0.06 / 0.3 / 20e-6) * 180 / Math.PI, note: 'phi at 60 mA' },
    { v: 45.4, calc: () => 2 * 22.7, note: 'wrong doubled angle' },
    { v: 20, calc: () => 4e-7 * Math.PI * 100 * 0.048 / 0.3 * 1e6, approx: true, note: 'B at 48 mA in µT (≈ B_h)' },
    { v: 36.9, calc: () => Math.atan(15 / 20) * 180 / Math.PI, note: 'quiz 2 angle' },
    { v: 53.1, calc: () => Math.atan(20 / 15) * 180 / Math.PI, note: 'quiz 2 wrong option' },
    { v: 25, calc: () => Math.hypot(15, 20), note: 'quiz 2 sum of fields' },
    { v: 0.75, calc: () => 15 / 20, note: 'quiz 2 tan phi' },
    { v: 33.5, calc: () => 4e-7 * Math.PI * 200 * 0.02 / 0.15 * 1e6, note: 'quiz 1 wrong option' },
    { v: 0.048, calc: () => 48 / 1000, note: '48 mA in A' },
    { v: 0.02, calc: () => 20 / 1000, note: '20 mA in A' },
    { v: 0.3, calc: () => 30 / 100, note: '30 cm in m' }
  ]
});
