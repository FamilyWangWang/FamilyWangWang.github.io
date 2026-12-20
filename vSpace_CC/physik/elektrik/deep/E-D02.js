/* E-D02 · Wissen: Der Kondensator / 电容器 / The capacitor */
Lab.deep({
  id: 'E-D02',
  lead: {
    de: 'Ein [[kondensator]] speichert elektrische Ladung auf zwei Metallplatten. Wie viel Ladung bei welcher Spannung, sagt seine [[kapazitaet]]: **C = Q / U**. Beim Plattenkondensator hängt sie nur von der Bauform ab: **C = ε₀ · εr · A / d**. Entlädt er sich über einen Widerstand, sinkt die Spannung exponentiell mit der [[zeitkonstante]] τ = R · C.',
    zh: '[[kondensator]]把电荷储存在两块金属板上。在某一电压下能储存多少电荷，由它的[[kapazitaet]]决定：**C = Q / U**。平行板电容器的电容只取决于它的结构：**C = ε₀ · εr · A / d**。它通过电阻放电时，电压按指数规律下降，[[zeitkonstante]]为 τ = R · C。',
    en: 'A [[kondensator]] stores electric charge on two metal plates. How much charge at which voltage is given by its [[kapazitaet]]: **C = Q / U**. For a plate capacitor it depends only on its construction: **C = ε₀ · εr · A / d**. When it discharges through a resistor, the voltage falls exponentially with the [[zeitkonstante]] τ = R · C.'
  },
  seen: {
    de: `Du hast zwei große Platten im Abstand d mit einer Spannungsquelle verbunden. Kurz fließt ein Strom, dann trägt die eine Platte die Ladung +Q, die andere −Q. Zwischen ihnen herrscht ein [[homogenes_feld]] mit E = U / d. Das Messgerät zeigt Q. Die Quelle blieb in allen Messungen angeschlossen, U also konstant.

**Erste Messreihe** (A = 200 cm², d = 2 mm, Luft):

<table><tr><th>U</th><th>Q</th><th>Q / U</th></tr><tr><td>100 V</td><td>8,9 nC</td><td>88,5 pF</td></tr><tr><td>200 V</td><td>17,7 nC</td><td>88,5 pF</td></tr><tr><td>300 V</td><td>26,6 nC</td><td>88,5 pF</td></tr></table>

Doppelte Spannung – doppelte Ladung. Der Quotient C = Q / U bleibt gleich: 88,5 pF.

**Abstand** (U = 200 V): Bei d = 2 mm waren es 17,7 nC, bei 4 mm nur 8,9 nC, bei 8 mm 4,4 nC. Jede Verdopplung des Abstands halbiert die Ladung: C ∝ 1/d.

**Fläche** (d = 2 mm, U = 200 V): Bei 100 cm² maßt du 8,9 nC, bei 400 cm² 35,4 nC. Vierfache Fläche, vierfache Ladung: C ∝ A.

**Glasplatte** (A = 200 cm², d = 4 mm, U = 200 V): Mit Luft 8,9 nC, mit der Glasplatte (εr = 6), die den Zwischenraum ganz ausfüllt, 53,1 nC – sechsmal so viel.

**Entladung** (C = 100 µF, U₀ = 10 V): Bei R = 10 kΩ war nach 0,69 s die Hälfte der Spannung übrig (5 V), bei R = 20 kΩ erst nach 1,39 s. Die Kurve fällt anfangs steil und flacht dann immer weiter ab.`,
    zh: `你把两块间距为 d 的大极板接到电源上。电流短暂流过，然后一块板带电荷 +Q，另一块带 −Q。两板之间是 E = U / d 的[[homogenes_feld]]。仪器显示 Q。所有测量中电源都保持连接，所以 U 是恒定的。

**第一组测量**（A = 200 cm²，d = 2 mm，空气）：

<table><tr><th>U</th><th>Q</th><th>Q / U</th></tr><tr><td>100 V</td><td>8.9 nC</td><td>88.5 pF</td></tr><tr><td>200 V</td><td>17.7 nC</td><td>88.5 pF</td></tr><tr><td>300 V</td><td>26.6 nC</td><td>88.5 pF</td></tr></table>

电压加倍，电荷加倍。比值 C = Q / U 保持不变：88.5 pF。

**间距**（U = 200 V）：d = 2 mm 时是 17.7 nC，4 mm 时只有 8.9 nC，8 mm 时 4.4 nC。间距每加倍一次，电荷就减半：C ∝ 1/d。

**面积**（d = 2 mm，U = 200 V）：100 cm² 时你测到 8.9 nC，400 cm² 时 35.4 nC。面积变为四倍，电荷也变为四倍：C ∝ A。

**玻璃板**（A = 200 cm²，d = 4 mm，U = 200 V）：空气时 8.9 nC；插入正好填满空隙的玻璃板（εr = 6）后是 53.1 nC——是原来的六倍。

**放电**（C = 100 µF，U₀ = 10 V）：R = 10 kΩ 时，0.69 s 后电压剩下一半（5 V）；R = 20 kΩ 时要 1.39 s。曲线一开始下降很陡，然后越来越平缓。`,
    en: `You connected two large plates at distance d to a voltage source. A current flows briefly, then one plate carries the charge +Q and the other −Q. Between them there is a [[homogenes_feld]] with E = U / d. The meter shows Q. In all measurements the source stayed connected, so U was constant.

**First series** (A = 200 cm², d = 2 mm, air):

<table><tr><th>U</th><th>Q</th><th>Q / U</th></tr><tr><td>100 V</td><td>8.9 nC</td><td>88.5 pF</td></tr><tr><td>200 V</td><td>17.7 nC</td><td>88.5 pF</td></tr><tr><td>300 V</td><td>26.6 nC</td><td>88.5 pF</td></tr></table>

Double the voltage – double the charge. The ratio C = Q / U stays the same: 88.5 pF.

**Distance** (U = 200 V): at d = 2 mm it was 17.7 nC, at 4 mm only 8.9 nC, at 8 mm 4.4 nC. Every doubling of the distance halves the charge: C ∝ 1/d.

**Area** (d = 2 mm, U = 200 V): at 100 cm² you measured 8.9 nC, at 400 cm² 35.4 nC. Four times the area, four times the charge: C ∝ A.

**Glass plate** (A = 200 cm², d = 4 mm, U = 200 V): with air 8.9 nC; with the glass plate (εr = 6) filling the gap completely, 53.1 nC – six times as much.

**Discharge** (C = 100 µF, U₀ = 10 V): with R = 10 kΩ half of the voltage (5 V) was left after 0.69 s, with R = 20 kΩ only after 1.39 s. The curve starts steep and then flattens more and more.`
  },
  why: {
    de: `Warum nehmen die Platten bei fester Spannung gerade so viel Ladung auf? Die Quelle hält zwischen den Platten die Spannung U, und im homogenen Feld gilt E = U / d. Dieses Feld gehört zu einer bestimmten Flächenladungsdichte auf den Platten: Je stärker das Feld, desto mehr Ladung pro Fläche. Die Gesamtladung ist dann Q = ε₀ · E · A = ε₀ · A · U / d. Daraus liest man C = ε₀ · A / d ab.

Das erklärt deine drei Messungen. Mehr Fläche bietet mehr Platz für Ladung bei gleichem Feld. Größerer Abstand bedeutet bei gleicher Spannung ein schwächeres Feld, also weniger Ladung. Und Q ∝ U ist einfach das Feld: doppelte Spannung, doppeltes Feld, doppelte Ladung.

**Das Dielektrikum:** Glas ist ein Isolator, es leitet keinen Strom. Trotzdem wirkt es. Im Feld werden die Ladungen in seinen Molekülen ein wenig verschoben (Polarisation). An den Glasoberflächen entsteht so eine dünne Ladungsschicht, die der Ladung der Platten entgegengesetzt ist und das Feld im Glas schwächt. Die Quelle hält aber die Spannung und damit E = U / d fest und muss deshalb Ladung nachliefern. Beim Glas mit εr = 6 ist das sechsmal so viel Ladung wie bei Luft.

**Die Entladung:** Der geladene Kondensator treibt über R einen Strom I = U / R. Dieser Strom nimmt Ladung weg, damit sinkt U, damit sinkt wieder I. Je weniger Ladung noch da ist, desto langsamer geht die Entladung weiter – das ist die Eigenschaft einer Exponentialfunktion. Ein größerer Widerstand drosselt den Strom, also dauert alles länger; eine größere Kapazität bedeutet mehr Ladung zum Abtransportieren, also ebenfalls länger. Deshalb steht in τ = R · C das Produkt.

Ein Bild dazu: Ein Wassereimer mit Loch. Je weniger Wasser im Eimer, desto geringer der Druck am Loch und desto langsamer fließt es aus.`,
    zh: `为什么在电压固定时，极板恰好会接收这么多电荷？电源让两板之间保持电压 U，在匀强电场中 E = U / d。这个电场对应于极板上一定的面电荷密度：电场越强，单位面积上的电荷越多。总电荷于是为 Q = ε₀ · E · A = ε₀ · A · U / d。由此读出 C = ε₀ · A / d。

这解释了你的三组测量。面积越大，在同样的电场下能容纳的电荷越多。间距越大，在同样的电压下电场越弱，电荷就越少。而 Q ∝ U 其实就是电场的作用：电压加倍，电场加倍，电荷加倍。

**电介质：** 玻璃是绝缘体，不导电，但它依然有作用。在电场中，它分子里的电荷会稍微移动（极化）。于是在玻璃表面形成一层很薄的电荷，它与极板上的电荷符号相反，使玻璃内部的电场减弱。可是电源保持着电压，也就保持着 E = U / d，所以必须再补充电荷。对 εr = 6 的玻璃来说，电荷是空气时的六倍。

**放电：** 充电的电容器通过 R 驱动一个电流 I = U / R。这个电流带走电荷，U 因此下降，I 随之又变小。剩下的电荷越少，放电就越慢——这正是指数函数的特点。电阻越大，电流被限制得越厉害，所以一切都花更长时间；电容越大，要运走的电荷越多，同样更久。因此 τ = R · C 是一个乘积。

打个比方：一个底部有孔的水桶。桶里的水越少，孔处的压强就越小，水流出得就越慢。`,
    en: `Why do the plates take up exactly this much charge at a fixed voltage? The source holds the voltage U between the plates, and in the homogeneous field E = U / d. This field belongs to a certain surface charge density on the plates: the stronger the field, the more charge per area. The total charge is then Q = ε₀ · E · A = ε₀ · A · U / d. From this you read off C = ε₀ · A / d.

That explains your three measurements. More area gives more room for charge at the same field. A larger distance means a weaker field at the same voltage, so less charge. And Q ∝ U is simply the field: double the voltage, double the field, double the charge.

**The dielectric:** glass is an insulator, it conducts no current. Still it has an effect. In the field the charges in its molecules are shifted a little (polarisation). This forms a thin layer of charge on the glass surfaces, opposite to the charge on the plates, which weakens the field inside the glass. But the source holds the voltage, and with it E = U / d, so it has to supply more charge. For glass with εr = 6 that is six times as much charge as with air.

**The discharge:** the charged capacitor drives a current I = U / R through R. This current takes charge away, so U falls, so I falls again. The less charge is left, the slower the discharge goes on – this is the character of an exponential function. A larger resistance throttles the current, so everything takes longer; a larger capacitance means more charge to carry away, so it takes longer as well. That is why τ = R · C is a product.

A picture: a bucket with a hole. The less water in the bucket, the lower the pressure at the hole and the more slowly it runs out.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln reichen: die Definition der Kapazität und die Bauformel des Plattenkondensators. Dazu kommt für die Entladung die Zeitkonstante.',
      zh: '两个公式就够了：电容的定义和平行板电容器的结构公式。放电时再加上时间常数。',
      en: 'Two formulas are enough: the definition of capacitance and the construction formula of the plate capacitor. For the discharge there is also the time constant.'
    },
    eq: 'C = Q / U     C = ε₀ · εr · A / d     τ = R · C',
    read: {
      de: 'Kapazität gleich Ladung durch Spannung; Kapazität gleich Feldkonstante mal Permittivitätszahl mal Fläche durch Abstand; Zeitkonstante gleich Widerstand mal Kapazität.',
      zh: '电容等于电荷除以电压；电容等于真空介电常数乘相对介电常数乘面积再除以间距；时间常数等于电阻乘电容。',
      en: 'capacitance equals charge over voltage; capacitance equals vacuum permittivity times relative permittivity times area over distance; time constant equals resistance times capacitance.'
    },
    symbols: [
      ['C', { de: 'Kapazität in Farad (F): 1 F = 1 C/V', zh: '电容，单位法拉（F）：1 F = 1 C/V', en: 'capacitance in farad (F): 1 F = 1 C/V' }],
      ['Q', { de: 'Ladung auf einer Platte in Coulomb (C)', zh: '一块极板上的电荷，单位库仑（C）', en: 'charge on one plate in coulomb (C)' }],
      ['U', { de: 'Spannung zwischen den Platten in Volt (V)', zh: '两板之间的电压，单位伏特（V）', en: 'voltage between the plates in volt (V)' }],
      ['ε₀', { de: 'elektrische Feldkonstante, 8,85 · 10⁻¹² F/m', zh: '真空介电常数，8.85 × 10⁻¹² F/m', en: 'vacuum permittivity, 8.85 × 10⁻¹² F/m' }],
      ['εr', { de: 'Permittivitätszahl (ohne Einheit); Luft ≈ 1, Glas im Versuch 6', zh: '相对介电常数（无单位）；空气 ≈ 1，实验中的玻璃为 6', en: 'relative permittivity (no unit); air ≈ 1, glass in the experiment 6' }],
      ['A', { de: 'Plattenfläche in m²', zh: '极板面积，单位 m²', en: 'plate area in m²' }],
      ['d', { de: 'Plattenabstand in m', zh: '极板间距，单位 m', en: 'plate distance in m' }],
      ['R', { de: 'Widerstand in Ohm (Ω)', zh: '电阻，单位欧姆（Ω）', en: 'resistance in ohm (Ω)' }],
      ['τ', { de: 'Zeitkonstante in Sekunden (s)', zh: '时间常数，单位秒（s）', en: 'time constant in seconds (s)' }]
    ],
    example: {
      de: `**Kapazität:** A = 200 cm² = 0,02 m², d = 2 mm = 0,002 m, Luft. C = 8,85 · 10⁻¹² F/m · 0,02 m² / 0,002 m = 8,85 · 10⁻¹¹ F = **88,5 pF**. Bei U = 200 V ist Q = C · U = 8,85 · 10⁻¹¹ F · 200 V = 1,77 · 10⁻⁸ C = **17,7 nC**. Das steht im Messgerät.

**Glas:** Bei d = 4 mm ist C mit Luft 44,3 pF, mit Glas (εr = 6) das Sechsfache, 265,5 pF. Bei 200 V: Q = 265,5 pF · 200 V = **53,1 nC**.

**Entladung:** R = 10 kΩ, C = 100 µF: τ = 10 000 Ω · 0,0001 F = **1 s**. Die Spannung halbiert sich nach t½ = τ · ln 2 = 0,69 s. Nach τ = 1 s ist U auf 10 V · e⁻¹ ≈ 3,7 V gefallen, also auf rund 37 % von U₀ (63 % sind abgeflossen). Bei R = 20 kΩ ist τ = 2 s und t½ = **1,39 s**.`,
      zh: `**电容：** A = 200 cm² = 0.02 m²，d = 2 mm = 0.002 m，空气。C = 8.85 × 10⁻¹² F/m × 0.02 m² / 0.002 m = 8.85 × 10⁻¹¹ F = **88.5 pF**。在 U = 200 V 时 Q = C · U = 8.85 × 10⁻¹¹ F × 200 V = 1.77 × 10⁻⁸ C = **17.7 nC**。这就是仪器上的读数。

**玻璃：** d = 4 mm 时，空气的 C 为 44.3 pF，加玻璃（εr = 6）后是它的六倍，265.5 pF。在 200 V 时：Q = 265.5 pF × 200 V = **53.1 nC**。

**放电：** R = 10 kΩ，C = 100 µF：τ = 10 000 Ω × 0.0001 F = **1 s**。电压减半发生在 t½ = τ · ln 2 = 0.69 s。经过 τ = 1 s，U 降到 10 V · e⁻¹ ≈ 3.7 V，即约为 U₀ 的 37 %（已放掉 63 %）。R = 20 kΩ 时 τ = 2 s，t½ = **1.39 s**。`,
      en: `**Capacitance:** A = 200 cm² = 0.02 m², d = 2 mm = 0.002 m, air. C = 8.85 × 10⁻¹² F/m × 0.02 m² / 0.002 m = 8.85 × 10⁻¹¹ F = **88.5 pF**. At U = 200 V, Q = C · U = 8.85 × 10⁻¹¹ F × 200 V = 1.77 × 10⁻⁸ C = **17.7 nC**. That is what the meter shows.

**Glass:** at d = 4 mm, C with air is 44.3 pF, with glass (εr = 6) six times that, 265.5 pF. At 200 V: Q = 265.5 pF × 200 V = **53.1 nC**.

**Discharge:** R = 10 kΩ, C = 100 µF: τ = 10,000 Ω × 0.0001 F = **1 s**. The voltage halves after t½ = τ · ln 2 = 0.69 s. After τ = 1 s, U has fallen to 10 V · e⁻¹ ≈ 3.7 V, about 37 % of U₀ (63 % has flowed away). With R = 20 kΩ, τ = 2 s and t½ = **1.39 s**.`
    },
    deeper: {
      de: 'Woher kommt die e-Funktion? Es gilt I = −dQ/dt = U / R und Q = C · U. Daraus folgt dU/dt = −U / (R · C): Die Spannung nimmt in jedem Moment proportional zu sich selbst ab. Genau das leistet U(t) = U₀ · e^(−t/(RC)). Die Halbwertszeit folgt aus ½ = e^(−t½/τ), also t½ = τ · ln 2.',
      zh: '指数函数从何而来？I = −dQ/dt = U / R 且 Q = C · U。由此得 dU/dt = −U / (R · C)：电压在每一时刻的减小量都与它自身成正比。U(t) = U₀ · e^(−t/(RC)) 正好满足这一点。半衰期由 ½ = e^(−t½/τ) 得出，即 t½ = τ · ln 2。',
      en: 'Where does the exponential come from? I = −dQ/dt = U / R and Q = C · U. From this dU/dt = −U / (R · C): at every moment the voltage decreases in proportion to itself. This is exactly what U(t) = U₀ · e^(−t/(RC)) does. The half-life follows from ½ = e^(−t½/τ), so t½ = τ · ln 2.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Kondensator speichert Strom.“', zh: '“电容器储存电流。”', en: '"A capacitor stores current."' },
      fix: {
        de: 'Er speichert **Ladung** (und damit Energie im Feld). Strom ist die Bewegung von Ladung; er fließt nur, solange sich Q ändert – beim Laden und Entladen, nicht im geladenen Ruhezustand.',
        zh: '它储存的是**电荷**（以及电场中的能量）。电流是电荷的运动；只有在 Q 变化时才有电流——在充电和放电时，而不是在充好电的静止状态。',
        en: 'It stores **charge** (and with it energy in the field). Current is moving charge; it flows only while Q changes – during charging and discharging, not in the charged resting state.'
      }
    },
    {
      claim: { de: '„Verdoppelt man bei angeschlossener Quelle den Plattenabstand, bleibt die Ladung gleich, weil U gleich bleibt.“', zh: '“电源保持连接时把极板间距加倍，电荷不变，因为 U 不变。”', en: '"If you double the plate distance with the source connected, the charge stays the same because U stays the same."' },
      fix: {
        de: 'U bleibt gleich, aber C = ε₀ · A / d halbiert sich. Aus Q = C · U folgt, dass die Ladung halbiert wird: Bei d = 2 mm waren es 17,7 nC, bei 4 mm 8,9 nC. Ein Teil der Ladung fließt zur Quelle zurück.',
        zh: 'U 不变，但 C = ε₀ · A / d 减半。由 Q = C · U 知电荷减半：d = 2 mm 时是 17.7 nC，4 mm 时是 8.9 nC。一部分电荷流回了电源。',
        en: 'U stays the same, but C = ε₀ · A / d halves. From Q = C · U the charge halves: at d = 2 mm it was 17.7 nC, at 4 mm 8.9 nC. Part of the charge flows back to the source.'
      }
    },
    {
      claim: { de: '„Glas ist ein Isolator, also ändert es zwischen den Platten nichts.“', zh: '“玻璃是绝缘体，所以放在两板之间什么也不会改变。”', en: '"Glass is an insulator, so it changes nothing between the plates."' },
      fix: {
        de: 'Kein Strom fließt durch das Glas, aber es wird polarisiert und schwächt das Feld. Bei angeschlossener Quelle nimmt der Kondensator deshalb εr-mal so viel Ladung auf: 53,1 nC statt 8,9 nC.',
        zh: '没有电流穿过玻璃，但它会被极化并削弱电场。因此在电源连接时，电容器吸收的电荷变为 εr 倍：是 53.1 nC，而不是 8.9 nC。',
        en: 'No current flows through the glass, but it becomes polarised and weakens the field. With the source connected, the capacitor therefore takes up εr times as much charge: 53.1 nC instead of 8.9 nC.'
      }
    },
    {
      claim: { de: '„Mit größerem Widerstand entlädt sich der Kondensator schneller.“', zh: '“电阻越大，电容器放电越快。”', en: '"With a larger resistance the capacitor discharges faster."' },
      fix: {
        de: 'Umgekehrt: Der Widerstand begrenzt den Strom, I = U / R. Bei R = 20 kΩ dauerte es 1,39 s bis zur halben Spannung, bei 10 kΩ nur 0,69 s.',
        zh: '恰好相反：电阻限制电流，I = U / R。R = 20 kΩ 时电压降到一半用了 1.39 s，而 10 kΩ 时只要 0.69 s。',
        en: 'The other way round: the resistance limits the current, I = U / R. With R = 20 kΩ it took 1.39 s to reach half the voltage, with 10 kΩ only 0.69 s.'
      }
    }
  ],
  life: {
    de: `**Blitzgerät:** Ein Kondensator wird langsam geladen und gibt seine Ladung im Moment des Blitzes in sehr kurzer Zeit über die Blitzröhre ab. Dabei ist die Leistung weit größer, als die Batterie allein liefern könnte.

**Netzteile:** Aus gleichgerichtetem Wechselstrom entsteht eine pulsierende Spannung. Ein Kondensator liefert in den Lücken Ladung nach und glättet sie.

**Touchscreen:** Dein Finger verändert die Kapazität an der berührten Stelle ein wenig; die Elektronik misst das und erkennt, wo du tippst.

**Speicher in Computerchips:** Im Arbeitsspeicher (DRAM) hält ein winziger Kondensator pro Bit: geladen oder ungeladen. Weil die Ladung nach und nach abfließt, muss sie ständig aufgefrischt werden.

Im nächsten Experiment, Elektronen im elektrischen Feld, bewegen sich Ladungen im Feld zwischen zwei Platten – dem Feld, das du hier erzeugt hast.`,
    zh: `**闪光灯：** 电容器慢慢充电，在闪光的瞬间通过闪光灯管在极短时间内放出电荷。这样能在极短时间内提供比电池单独所能提供的大得多的功率。

**电源适配器：** 整流后的交流电得到的是脉动电压。电容器在间隙里补充电荷，把它抚平。

**触摸屏：** 你的手指会稍微改变被触摸位置的电容；电子电路测量这一变化，从而知道你点在哪里。

**计算机芯片中的存储器：** 在内存（DRAM）中，每一位由一个微小的电容器保存：充电或不充电。由于电荷会逐渐漏掉，必须不断刷新。

下一个实验“电场中的电子”中，电荷在两块板之间的电场里运动——正是你在这里产生的那种电场。`,
    en: `**Camera flash:** a capacitor is charged slowly and releases its charge through the flash tube in a very short time at the moment of the flash. This delivers a much larger power for a much shorter time than the battery alone could.

**Power supplies:** rectified alternating current gives a pulsating voltage. A capacitor supplies charge in the gaps and smooths it.

**Touch screen:** your finger changes the capacitance at the touched spot a little; the electronics measure this and find where you tap.

**Memory in computer chips:** in the main memory (DRAM) one tiny capacitor holds each bit: charged or uncharged. Because the charge leaks away bit by bit, it has to be refreshed constantly.

In the next experiment, Electrons in an electric field, charges move in the field between two plates – the kind of field you produced here.`
  },
  quiz: [
    {
      q: { de: 'Ein Luftkondensator (C = 88,5 pF) liegt an U = 100 V. Wie groß ist die Ladung auf einer Platte?', zh: '一个空气电容器（C = 88.5 pF）接在 U = 100 V 上。一块极板上的电荷是多少？', en: 'An air capacitor (C = 88.5 pF) is connected to U = 100 V. What is the charge on one plate?' },
      options: [
        { de: '8,9 nC', zh: '8.9 nC', en: '8.9 nC' },
        { de: '0,89 nC', zh: '0.89 nC', en: '0.89 nC' },
        { de: '8,9 µC', zh: '8.9 µC', en: '8.9 µC' }
      ],
      answer: 0,
      explain: { de: 'Q = C · U = 88,5 · 10⁻¹² F · 100 V = 8,85 · 10⁻⁹ C ≈ 8,9 nC.', zh: 'Q = C · U = 88.5 × 10⁻¹² F × 100 V = 8.85 × 10⁻⁹ C ≈ 8.9 nC。', en: 'Q = C · U = 88.5 × 10⁻¹² F × 100 V = 8.85 × 10⁻⁹ C ≈ 8.9 nC.' }
    },
    {
      q: { de: 'Ein Plattenkondensator mit Luft bleibt an der Quelle. Die Plattenfläche wird verdreifacht, der Abstand bleibt gleich. Was geschieht mit der Ladung Q?', zh: '一个空气平行板电容器始终接在电源上。极板面积变为三倍，间距不变。电荷 Q 会怎样？', en: 'An air plate capacitor stays connected to the source. The plate area is tripled, the distance stays the same. What happens to the charge Q?' },
      options: [
        { de: 'Sie wird dreimal so groß.', zh: '变为原来的三倍。', en: 'It becomes three times as large.' },
        { de: 'Sie sinkt auf ein Drittel.', zh: '减小到三分之一。', en: 'It falls to one third.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'C ∝ A, also verdreifacht sich C. U ist durch die Quelle fest, also Q = C · U ebenfalls dreimal so groß.', zh: 'C ∝ A，所以 C 变为三倍。电源使 U 固定，所以 Q = C · U 同样变为三倍。', en: 'C ∝ A, so C triples. U is fixed by the source, so Q = C · U triples too.' }
    },
    {
      q: { de: 'Ein Kondensator mit C = 200 µF entlädt sich über R = 5 kΩ. Wie groß ist die Zeitkonstante τ?', zh: '一个 C = 200 µF 的电容器通过 R = 5 kΩ 放电。时间常数 τ 是多少？', en: 'A capacitor with C = 200 µF discharges through R = 5 kΩ. What is the time constant τ?' },
      options: [
        { de: '1 s', zh: '1 s', en: '1 s' },
        { de: '1 ms', zh: '1 ms', en: '1 ms' },
        { de: '40 s', zh: '40 s', en: '40 s' }
      ],
      answer: 0,
      explain: { de: 'τ = R · C = 5000 Ω · 0,0002 F = 1 s.', zh: 'τ = R · C = 5000 Ω × 0.0002 F = 1 s。', en: 'τ = R · C = 5000 Ω × 0.0002 F = 1 s.' }
    }
  ],
  ledger: [
    { v: 88.5, calc: () => 8.85e-12 * 0.02 / 0.002 * 1e12, note: 'C in pF, A = 200 cm², d = 2 mm' },
    { v: 8.9, calc: () => 8.85e-12 * 0.02 / 0.002 * 100 * 1e9, note: 'Q at 100 V in nC' },
    { v: 17.7, calc: () => 8.85e-12 * 0.02 / 0.002 * 200 * 1e9, note: 'Q at 200 V in nC' },
    { v: 26.6, calc: () => 8.85e-12 * 0.02 / 0.002 * 300 * 1e9, note: 'Q at 300 V in nC' },
    { v: 4.4, calc: () => 8.85e-12 * 0.02 / 0.008 * 200 * 1e9, note: 'Q at d = 8 mm in nC' },
    { v: 35.4, calc: () => 8.85e-12 * 0.04 / 0.002 * 200 * 1e9, note: 'Q at A = 400 cm² in nC' },
    { v: 53.1, calc: () => 6 * 8.85e-12 * 0.02 / 0.004 * 200 * 1e9, note: 'Q with glass in nC' },
    { v: 44.3, calc: () => 8.85e-12 * 0.02 / 0.004 * 1e12, note: 'C with air at d = 4 mm in pF', approx: true },
    { v: 265.5, calc: () => 6 * 8.85e-12 * 0.02 / 0.004 * 1e12, note: 'C with glass at d = 4 mm in pF' },
    { v: 0.0002, calc: () => 200e-6, note: '200 µF in F' },
    { v: 0.0001, calc: () => 100e-6, note: '100 µF in F' },
    { v: 0.69, calc: () => Math.log(2) * 1, note: 't½ in s for tau = 1 s' },
    { v: 1.39, calc: () => Math.log(2) * 2, note: 't½ in s for tau = 2 s' },
    { v: 3.7, calc: () => 10 * Math.exp(-1), note: 'U after tau in V' },
    { v: 37, calc: () => 100 * Math.exp(-1), note: '% of U0 left after tau', approx: true },
    { v: 63, calc: () => 100 * (1 - Math.exp(-1)), note: '% flowed away after tau', approx: true },
    { v: 1.77e-8, calc: () => 8.85e-11 * 200, note: 'Q in C' },
    { v: 8.85e-11, calc: () => 8.85e-12 * 0.02 / 0.002, note: 'C in F' },
    { v: 8.85e-9, calc: () => 88.5e-12 * 100, note: 'quiz 1 Q in C' },
    { v: 1, calc: () => 5000 * 0.0002, note: 'quiz 3 tau in s' },
    { v: 1, calc: () => 10000 * 0.0001, note: 'tau for R = 10 kΩ' },
    { v: 2, calc: () => 20000 * 0.0001, note: 'tau for R = 20 kΩ' }
  ]
});
