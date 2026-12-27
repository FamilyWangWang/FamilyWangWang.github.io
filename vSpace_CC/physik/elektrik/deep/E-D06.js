/* E-D06 · Wissen: Induktionsgesetz und lenzsche Regel / 法拉第电磁感应定律与楞次定律 / Faraday law and Lenz rule */
Lab.deep({
  id: 'E-D06',
  lead: {
    de: 'Eine Spannung wird induziert, wenn sich der [[magnetischer_fluss|magnetische Fluss]] durch eine Spule **ändert** – und zwar umso größer, je schneller er sich ändert und je mehr Windungen die Spule hat: **U = −N · dΦ/dt**. Das Minuszeichen ist die [[lenzsche_regel]]: Der Induktionsstrom wirkt seiner Ursache, der Flussänderung, entgegen.',
    zh: '当穿过线圈的[[magnetischer_fluss]]**发生变化**时，线圈中就会感应出电压——磁通量变化得越快、线圈匝数越多，电压就越大：**U = −N · dΦ/dt**。负号就是[[lenzsche_regel]]：感应电流总是阻碍引起它的原因，即磁通量的变化。',
    en: 'A voltage is induced when the [[magnetischer_fluss]] through a coil **changes** – the larger, the faster it changes and the more turns the coil has: **U = −N · dΦ/dt**. The minus sign is the [[lenzsche_regel]]: the induced current opposes its cause, the change of flux.'
  },
  seen: {
    de: `In der langen Feldspule (2000 Windungen pro Meter) war das Feld bei 1 A genau B = μ₀ · n · I = 2,51 mT. Der Generator ließ den Strom gleichmäßig von 0 auf 1 A steigen und wieder fallen. In der kleinen Induktionsspule in der Mitte stand dabei eine **konstante** Spannung; beim Fallen war sie gleich groß, aber umgekehrt gepolt.

Dann hast du jeweils nur eine Größe verändert (alle Werte sind die der Anzeige, bei einer Anstiegszeit von 0,1 s und A = 8 cm², wenn nichts anderes steht):

<table><tr><th>Änderung</th><th>U</th></tr><tr><td>N = 100</td><td>2,01 mV</td></tr><tr><td>N = 200</td><td>4,02 mV</td></tr><tr><td>N = 300</td><td>6,03 mV</td></tr><tr><td>N = 300, A = 4 cm²</td><td>3,02 mV</td></tr><tr><td>N = 300, A = 12 cm²</td><td>9,05 mV</td></tr><tr><td>N = 300, Anstiegszeit 0,2 s</td><td>3,02 mV</td></tr><tr><td>N = 300, Anstiegszeit 0,4 s</td><td>1,51 mV</td></tr></table>

Doppelte Windungszahl – doppelte Spannung. Dreifache Fläche – dreifache Spannung. Doppelte Anstiegszeit – halbe Spannung, denn das Feld ändert sich nur halb so schnell. Die letzte Tabellenzeile („Verhältnis“) zeigte: U / (N · A · dB/dt) ist immer 1.

Bei der **Sinuskurve** war U null, wenn der Strom gerade am Maximum oder Minimum war, und am größten, wo der Strom am steilsten verlief.

Zuletzt kam der Ring auf der Spule mit Eisenkern: Beim Einschalten von Gleichstrom sprang der **geschlossene** Aluminiumring hoch, der **geschlitzte** blieb liegen. Mit Wechselstrom schwebte der geschlossene Ring.`,
    zh: `在长长的螺线管（每米 2000 匝）中，电流为 1 A 时磁场恰好是 B = μ₀ · n · I = 2.51 mT。发生器使电流均匀地从 0 升到 1 A，再降回去。中间的小感应线圈里于是出现了**恒定**的电压；电流下降时，电压大小相同，但极性相反。

然后你每次只改变一个量（除非另有说明，表中数值都是显示屏上的读数，上升时间 0.1 s，A = 8 cm²）：

<table><tr><th>改变</th><th>U</th></tr><tr><td>N = 100</td><td>2.01 mV</td></tr><tr><td>N = 200</td><td>4.02 mV</td></tr><tr><td>N = 300</td><td>6.03 mV</td></tr><tr><td>N = 300，A = 4 cm²</td><td>3.02 mV</td></tr><tr><td>N = 300，A = 12 cm²</td><td>9.05 mV</td></tr><tr><td>N = 300，上升时间 0.2 s</td><td>3.02 mV</td></tr><tr><td>N = 300，上升时间 0.4 s</td><td>1.51 mV</td></tr></table>

匝数加倍——电压加倍。面积变为三倍——电压变为三倍。上升时间加倍——电压减半，因为磁场只有一半那么快地变化。表格最后一行（比值）表明：U / (N · A · dB/dt) 始终等于 1。

用**正弦波**时，电流恰好在最大值或最小值时 U 为零，电流变化最陡的地方 U 最大。

最后是带铁芯的线圈上的环：接通直流电时，**闭合的**铝环跳了起来，**开口的**环纹丝不动。用交流电时，闭合环悬浮在空中。`,
    en: `In the long field coil (2000 turns per metre) the field at 1 A was exactly B = μ₀ · n · I = 2.51 mT. The generator made the current rise steadily from 0 to 1 A and fall again. In the small induction coil in the middle there was a **constant** voltage; while falling it was just as large but reversed.

Then you changed only one quantity at a time (all values are the displayed ones, with a rise time of 0.1 s and A = 8 cm² unless stated otherwise):

<table><tr><th>Change</th><th>U</th></tr><tr><td>N = 100</td><td>2.01 mV</td></tr><tr><td>N = 200</td><td>4.02 mV</td></tr><tr><td>N = 300</td><td>6.03 mV</td></tr><tr><td>N = 300, A = 4 cm²</td><td>3.02 mV</td></tr><tr><td>N = 300, A = 12 cm²</td><td>9.05 mV</td></tr><tr><td>N = 300, rise time 0.2 s</td><td>3.02 mV</td></tr><tr><td>N = 300, rise time 0.4 s</td><td>1.51 mV</td></tr></table>

Double the turns – double the voltage. Three times the area – three times the voltage. Double the rise time – half the voltage, because the field changes only half as fast. The last row of the table (the ratio) showed: U / (N · A · dB/dt) is always 1.

With the **sine** curve, U was zero when the current was exactly at its maximum or minimum, and largest where the current was steepest.

Finally came the ring on the coil with the iron core: when direct current was switched on, the **closed** aluminium ring jumped up, the **slit** ring stayed where it was. With alternating current the closed ring floated.`
  },
  why: {
    de: `Entscheidend ist nicht das Magnetfeld selbst, sondern seine **Änderung**. Ein starkes, aber konstantes Feld induziert nichts. Der Fluss Φ = B · A zählt gewissermaßen die Feldlinien, die durch die Spulenfläche treten. Ändert sich diese Zahl pro Sekunde, entsteht eine Spannung.

Warum steht N im Gesetz? Jede Windung sieht denselben Flussverlauf und liefert dieselbe Spannung. Die Windungen sind hintereinandergeschaltet, also addieren sich die Spannungen – genau wie bei Batterien in Reihe. Daher U ∝ N.

Warum gehört A dazu? Bei größerer Fläche tritt bei gleichem B mehr Fluss durch, und er ändert sich entsprechend schneller. Und der Fluss kann sich auch ändern, wenn B gleich bleibt, aber die Fläche sich verändert oder sich dreht – so arbeitet jeder Generator.

**Das Minuszeichen:** Die lenzsche Regel sagt, in welche Richtung der Strom fließt. Wächst der Fluss durch den geschlossenen Ring, erzeugt der Ringstrom ein eigenes Feld, das dem Wachsen **entgegen** gerichtet ist. Weil der Ringstrom dem Spulenstrom entgegengesetzt fließt, stoßen sich beide ab – der Ring springt hoch. Sinkt der Fluss, kehrt sich alles um: Der Induktionsstrom versucht, das Feld zu stützen.

Das ist kein Zufall, sondern Energieerhaltung. Würde der Induktionsstrom die Änderung noch **verstärken**, entstünde aus nichts immer mehr Strom. Stattdessen muss man gegen die Induktion Arbeit verrichten – diese Arbeit wird zu elektrischer Energie (und im Ring zu Wärme).

Bei **gleichbleibendem** Strom ändert sich der Fluss nicht mehr: U = 0, der Ring fällt zurück. Im geschlitzten Ring wird zwar auch eine Spannung induziert, aber ohne geschlossenen Kreis fließt kein Strom – und ohne Strom gibt es keine Kraft.

Ein Vergleich: Die Induktion verhält sich wie ein träger Mensch, der sich jeder Veränderung widersetzt. Er hat nichts gegen eine ruhige Lage, aber wer ihn plötzlich schieben will, spürt Widerstand.`,
    zh: `起决定作用的不是磁场本身，而是它的**变化**。强但恒定的磁场不会感应出任何东西。磁通量 Φ = B · A 可以粗略地理解为穿过线圈面的磁感线条数。这个数目每秒变化多少，就产生多大的电压。

为什么定律中有 N？每一匝看到的磁通量变化都相同，因此提供相同的电压。各匝是串联的，电压相加——就像串联的电池。所以 U ∝ N。

为什么还有 A？B 相同时，面积越大，穿过的磁通量越多，它的变化也相应更快。而且即使 B 不变，只要面积变化或线圈转动，磁通量也会变化——每台发电机就是这样工作的。

**负号：** 楞次定律说明电流往哪个方向流。穿过闭合环的磁通量增大时，环中的电流产生自己的磁场，方向与这种增大**相反**。由于环电流与线圈电流方向相反，两者相互排斥——环就跳起来了。磁通量减小时，一切反过来：感应电流设法维持原来的磁场。

这并非巧合，而是能量守恒。如果感应电流还会使变化**加强**，就会无中生有地产生越来越大的电流。实际上，必须克服感应作用做功——这些功转化为电能（在环中则变成热）。

电流**保持不变**时，磁通量不再变化：U = 0，环落回去。开口的环中虽然也产生电压，但没有闭合回路就没有电流——没有电流，也就没有力。

打个比方：感应就像一个懒惰的人，抗拒任何变化。他不反对安静的状态，但谁要突然推他，就会感到阻力。`,
    en: `What matters is not the magnetic field itself but its **change**. A strong but constant field induces nothing. The flux Φ = B · A roughly counts the field lines that pass through the coil area. If this number changes per second, a voltage appears.

Why is N in the law? Every turn sees the same flux and delivers the same voltage. The turns are in series, so the voltages add up – just like batteries in series. Hence U ∝ N.

Why does A belong in it? For the same B, a larger area has more flux passing through it, and it changes correspondingly faster. The flux can also change while B stays the same, if the area changes or turns – that is how every generator works.

**The minus sign:** Lenz's rule says which way the current flows. If the flux through the closed ring grows, the ring current produces a field of its own that points **against** this growth. Because the ring current flows opposite to the coil current, the two repel – the ring jumps up. If the flux falls, everything is reversed: the induced current tries to support the field.

This is no accident but conservation of energy. If the induced current **strengthened** the change, ever more current would appear from nothing. Instead one has to do work against the induction – and this work becomes electrical energy (and heat in the ring).

With a **constant** current the flux no longer changes: U = 0, the ring falls back. A voltage is induced in the slit ring too, but without a closed circuit no current flows – and without current there is no force.

A comparison: induction behaves like a lazy person who resists every change. He has nothing against a calm situation, but whoever tries to push him suddenly feels resistance.`
  },
  formula: {
    intro: {
      de: 'Aus den drei Messreihen (U ∝ N, U ∝ A, U ∝ dB/dt) wird ein Gesetz. Allgemein ist Φ = B · A · cos α (α = Winkel zwischen B und der Flächennormalen); bei senkrecht durchsetzter Fläche ist α = 0 und Φ = B · A. N Windungen liefern N-mal so viel.',
      zh: '由三组测量（U ∝ N、U ∝ A、U ∝ dB/dt）得到一条定律。一般地 Φ = B · A · cos α（α 为 B 与面法线的夹角）；磁场垂直穿过线圈面时 α = 0，Φ = B · A。N 匝则提供 N 倍的电压。',
      en: 'The three series of measurements (U ∝ N, U ∝ A, U ∝ dB/dt) make one law. In general Φ = B · A · cos α (α = angle between B and the normal of the area); when the field crosses the area at right angles, α = 0 and Φ = B · A. N turns deliver N times as much.'
    },
    eq: 'U = −N · dΦ/dt = −N · A · dB/dt',
    read: {
      de: 'Die induzierte Spannung ist gleich minus Windungszahl mal zeitliche Änderung des Flusses. Bei gleichmäßiger Änderung: |U| = N · A · ΔB/Δt.',
      zh: '感应电压等于负的匝数乘以磁通量对时间的变化率。均匀变化时：|U| = N · A · ΔB/Δt。',
      en: 'The induced voltage equals minus the number of turns times the rate of change of the flux. For a steady change: |U| = N · A · ΔB/Δt.'
    },
    symbols: [
      ['U', { de: 'induzierte Spannung in Volt (V)', zh: '感应电压，单位伏特（V）', en: 'induced voltage in volts (V)' }],
      ['N', { de: 'Windungszahl der Induktionsspule (ohne Einheit)', zh: '感应线圈的匝数（无单位）', en: 'number of turns of the induction coil (no unit)' }],
      ['Φ', { de: 'magnetischer Fluss in Weber (Wb): 1 Wb = 1 T · m²', zh: '磁通量，单位韦伯（Wb）：1 Wb = 1 T · m²', en: 'magnetic flux in weber (Wb): 1 Wb = 1 T · m²' }],
      ['A', { de: 'von B senkrecht durchsetzte Fläche in m² (1 cm² = 0,0001 m²)', zh: 'B 垂直穿过的面积，单位 m²（1 cm² = 0.0001 m²）', en: 'area crossed by B at right angles in m² (1 cm² = 0.0001 m²)' }],
      ['dB/dt', { de: 'Änderungsrate des Feldes in T/s', zh: '磁场的变化率，单位 T/s', en: 'rate of change of the field in T/s' }]
    ],
    example: {
      de: `N = 300, A = 8 cm² = 0,0008 m², Anstiegszeit 0,1 s. Das Feld steigt von 0 auf 2,513 mT (μ₀ · n · 1 A, ungerundet), also ΔB/Δt = 0,002513 T / 0,1 s = 0,02513 T/s.

U = 300 · 0,0008 m² · 0,02513 T/s = 0,00603 V = **6,03 mV** – genau der Wert aus dem Experiment.

Bei Anstiegszeit 0,2 s ist ΔB/Δt nur halb so groß (0,01257 T/s), also U = **3,02 mV**.`,
      zh: `N = 300，A = 8 cm² = 0.0008 m²，上升时间 0.1 s。磁场从 0 升到 2.513 mT（μ₀ · n · 1 A，未四舍五入），所以 ΔB/Δt = 0.002513 T / 0.1 s = 0.02513 T/s。

U = 300 × 0.0008 m² × 0.02513 T/s = 0.00603 V = **6.03 mV**——正是实验中的数值。

上升时间为 0.2 s 时，ΔB/Δt 只有一半（0.01257 T/s），所以 U = **3.02 mV**。`,
      en: `N = 300, A = 8 cm² = 0.0008 m², rise time 0.1 s. The field rises from 0 to 2.513 mT (μ₀ · n · 1 A, unrounded), so ΔB/Δt = 0.002513 T / 0.1 s = 0.02513 T/s.

U = 300 · 0.0008 m² · 0.02513 T/s = 0.00603 V = **6.03 mV** – exactly the value from the experiment.

With a rise time of 0.2 s, ΔB/Δt is only half as large (0.01257 T/s), so U = **3.02 mV**.`
    },
    deeper: {
      de: 'Der **Spannungsstoß**: Integriert man U über die Zeit, kürzt sich die Geschwindigkeit der Änderung heraus: ∫U dt = −N · ΔΦ. Nur die gesamte Flussänderung zählt. Im Experiment: Bei 0,1 s ist 6,03 mV · 0,1 s = 0,603 mV·s, bei 0,4 s ist 1,51 mV · 0,4 s = 0,603 mV·s – gleich, denn in beiden Fällen steigt das Feld von 0 auf 2,513 mT (N · ΔΦ = 300 · 0,0008 m² · 0,002513 T = 0,603 mV·s). Schnelleres Ändern gibt eine höhere, aber kürzere Spannung.',
      zh: '**电压冲量**：把 U 对时间积分，变化快慢就被约掉了：∫U dt = −N · ΔΦ。只有磁通量的总变化量起作用。实验中：0.1 s 时 6.03 mV × 0.1 s = 0.603 mV·s，0.4 s 时 1.51 mV × 0.4 s = 0.603 mV·s——相同，因为两种情况下磁场都是从 0 升到 2.513 mT（N · ΔΦ = 300 × 0.0008 m² × 0.002513 T = 0.603 mV·s）。变化越快，电压越高，但持续时间越短。',
      en: 'The **voltage pulse**: integrating U over time cancels the speed of the change: ∫U dt = −N · ΔΦ. Only the total change of flux counts. In the experiment: at 0.1 s, 6.03 mV · 0.1 s = 0.603 mV·s; at 0.4 s, 1.51 mV · 0.4 s = 0.603 mV·s – equal, because in both cases the field rises from 0 to 2.513 mT (N · ΔΦ = 300 · 0.0008 m² · 0.002513 T = 0.603 mV·s). A faster change gives a higher but shorter voltage.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein starkes Magnetfeld induziert eine große Spannung.“', zh: '“强磁场会感应出大电压。”', en: '"A strong magnetic field induces a large voltage."' },
      fix: {
        de: 'Nur die **Änderung** des Flusses zählt. Ein konstantes Feld, wie stark es auch ist, induziert keine Spannung. Ein schwaches Feld, das sich schnell ändert, kann dagegen viel induzieren.',
        zh: '只有磁通量的**变化**才起作用。恒定的磁场不论多强，都不会感应出电压；而变化很快的弱磁场反而可能感应出很大的电压。',
        en: 'Only the **change** of the flux counts. A constant field, however strong, induces no voltage. A weak field that changes quickly can induce a lot.'
      }
    },
    {
      claim: { de: '„Die lenzsche Regel sagt: Der Induktionsstrom verhindert die Flussänderung.“', zh: '“楞次定律说：感应电流会阻止磁通量的变化。”', en: '"Lenz\'s rule says: the induced current prevents the change of flux."' },
      fix: {
        de: 'Er wirkt der Änderung nur **entgegen**, verhindert sie aber nicht. Der Fluss ändert sich trotzdem, nur etwas weniger stark, als er es ohne den Induktionsstrom täte. Sinkt der Fluss, hat das Feld des Induktionsstroms sogar dieselbe Richtung wie das ursprüngliche.',
        zh: '感应电流只是**阻碍**这种变化，并不能阻止它。磁通量照样变化，只是比没有感应电流时变化得小一些。磁通量减小时，感应电流的磁场甚至与原来的磁场方向相同。',
        en: 'It only **opposes** the change; it does not prevent it. The flux still changes, just a little less than it would without the induced current. If the flux falls, the field of the induced current even points the same way as the original.'
      }
    },
    {
      claim: { de: '„Im geschlitzten Ring wird keine Spannung induziert.“', zh: '“开口的环中不会产生感应电压。”', en: '"No voltage is induced in the slit ring."' },
      fix: {
        de: 'Die Spannung entsteht, weil sich der Fluss durch die Ringfläche ändert – ob der Ring geschlossen ist, spielt dafür keine Rolle. Nur der **Strom** und damit die Kraft fehlen, weil der Kreis unterbrochen ist.',
        zh: '电压是因为穿过环面的磁通量变化而产生的——环是否闭合对此没有影响。只是环有缺口，缺少**电流**，因此也就没有力。',
        en: 'The voltage appears because the flux through the ring area changes – whether the ring is closed does not matter for that. Only the **current**, and with it the force, is missing because the circuit is broken.'
      }
    },
    {
      claim: { de: '„Fließt ein konstanter Strom durch die Spule, wird dauernd Spannung induziert.“', zh: '“线圈中通有恒定电流时，会持续感应出电压。”', en: '"With a constant current through the coil, a voltage is induced all the time."' },
      fix: {
        de: 'Bei konstantem Strom ist B konstant, also dΦ/dt = 0 und U = 0. Der Ring sprang nur beim **Einschalten**; danach fiel er zurück.',
        zh: '电流恒定时 B 恒定，所以 dΦ/dt = 0，U = 0。环只是在**接通**的一瞬间跳起，随后又落了回去。',
        en: 'With a constant current B is constant, so dΦ/dt = 0 and U = 0. The ring jumped only on **switching on**; afterwards it fell back.'
      }
    }
  ],
  life: {
    de: `**Generator:** Im Kraftwerk und im Fahrraddynamo dreht sich ein Magnet gegenüber einer Spule (oder umgekehrt). Der Fluss durch die Spule wechselt ständig, und es entsteht eine Wechselspannung – nach dem Induktionsgesetz.

**Wirbelstrombremse:** Wird ein Metallstück durch ein Magnetfeld bewegt, entstehen darin Ströme, die der Bewegung nach der lenzschen Regel entgegenwirken. Das nutzen Bremsen an manchen Schnellzügen und an Fahrgeschäften – so, wie der Ring beim Einschalten abgestoßen wurde.

**Schwebender Ring:** Mit Wechselstrom kann der Ring aus dem Experiment dauerhaft schweben – dabei erwärmt er sich, weil der Induktionsstrom Wärme erzeugt.

Das nächste Thema schließt daran an: Eine Spule wehrt sich nach der lenzschen Regel gegen jede Änderung ihres Stroms. Zusammen mit einem Kondensator ergibt das **Der elektromagnetische Schwingkreis**.`,
    zh: `**发电机：** 在发电厂和自行车发电机中，磁铁相对于线圈旋转（或反过来）。穿过线圈的磁通量不断变化，于是依据电磁感应定律产生交流电压。

**涡流制动：** 金属块在磁场中运动时，其中会产生电流，按楞次定律，这些电流阻碍运动。有些高速列车和游乐设施的制动器就利用了这一点——就像接通时环被推开一样。

**悬浮的环：** 用交流电时，实验中的环可以持续悬浮——同时环会发热，因为感应电流产生热量。

下一个主题紧接着这里：线圈按楞次定律抵抗其电流的任何变化。与电容器一起，就构成了“LC 振荡电路”。`,
    en: `**Generator:** In a power station and in a bicycle dynamo a magnet turns relative to a coil (or the other way round). The flux through the coil keeps changing, and an alternating voltage appears – by the law of induction.

**Eddy-current brake:** If a piece of metal moves through a magnetic field, currents arise in it that, by Lenz's rule, oppose the motion. Brakes on some express trains and on fairground rides use this – just as the ring was repelled on switching on.

**Floating ring:** With alternating current the experiment's ring can float for as long as you like – while it warms up, because the induced current produces heat.

The next topic follows on: by Lenz's rule a coil resists every change of its current. Together with a capacitor this gives "The LC oscillator".`
  },
  quiz: [
    {
      q: { de: 'Die Spule (N = 300, A = 8 cm²) wird mit gleichmäßiger Änderung des Feldes betrieben. Die Änderungsrate dB/dt wird verdoppelt, alles andere bleibt gleich. Was geschieht mit dem Betrag der induzierten Spannung?', zh: '线圈（N = 300，A = 8 cm²）所处的磁场均匀变化。把变化率 dB/dt 加倍，其他条件不变。感应电压的大小如何变化？', en: 'The coil (N = 300, A = 8 cm²) sits in a field that changes steadily. The rate of change dB/dt is doubled, everything else stays the same. What happens to the size of the induced voltage?' },
      options: [{ de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }, { de: 'Sie halbiert sich.', zh: '减半。', en: 'It is halved.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
      answer: 0,
      explain: { de: 'Es gilt |U| = N · A · dB/dt, also U ∝ dB/dt.', zh: '|U| = N · A · dB/dt，所以 U ∝ dB/dt。', en: '|U| = N · A · dB/dt, so U ∝ dB/dt.' }
    },
    {
      q: { de: 'Durch eine Spule geht ein homogenes Feld senkrecht zur Fläche. Es wird zuerst gleichmäßig verstärkt und dann ab einem Zeitpunkt konstant gehalten. Was zeigt das Voltmeter an der Spule, nachdem das Feld konstant ist?', zh: '匀强磁场垂直穿过一个线圈。磁场先均匀增强，然后从某一时刻起保持不变。磁场不变之后，线圈上的电压表显示什么？', en: 'A uniform field passes through a coil at right angles to its area. It is first strengthened steadily and then, from some moment on, held constant. What does the voltmeter on the coil show once the field is constant?' },
      options: [{ de: 'null', zh: '零', en: 'zero' }, { de: 'denselben Wert wie vorher', zh: '与之前相同的值', en: 'the same value as before' }, { de: 'einen Wert mit umgekehrtem Vorzeichen', zh: '符号相反的值', en: 'a value with the opposite sign' }],
      answer: 0,
      explain: { de: 'Bei konstantem B ändert sich der Fluss nicht, also ist dΦ/dt = 0 und U = 0.', zh: 'B 不变时磁通量不变，所以 dΦ/dt = 0，U = 0。', en: 'With constant B the flux does not change, so dΦ/dt = 0 and U = 0.' }
    },
    {
      q: { de: 'Ein geschlossener Metallring liegt wie im Experiment auf einer Spule, durch die ein Gleichstrom eingeschaltet wird. Welche Richtung hat der Ringstrom beim Einschalten im Vergleich zum Spulenstrom?', zh: '和实验中一样，一个闭合的金属环放在线圈上，线圈中接通直流电。接通时环电流的方向与线圈电流相比如何？', en: 'As in the experiment, a closed metal ring lies on a coil in which a direct current is switched on. How does the direction of the ring current on switching on compare with the coil current?' },
      options: [{ de: 'entgegengesetzt', zh: '相反', en: 'opposite' }, { de: 'gleich', zh: '相同', en: 'the same' }, { de: 'Es fließt kein Ringstrom.', zh: '没有环电流。', en: 'No ring current flows.' }],
      answer: 0,
      explain: { de: 'Beim Einschalten wächst der Fluss. Nach der lenzschen Regel wirkt der Ringstrom dem entgegen – er fließt entgegengesetzt zum Spulenstrom, und der Ring wird abgestoßen.', zh: '接通时磁通量增大。按楞次定律，环电流阻碍这种增大——它与线圈电流方向相反，环因此被排斥。', en: 'On switching on, the flux grows. By Lenz\'s rule the ring current opposes this – it flows opposite to the coil current, and the ring is repelled.' }
    }
  ],
  ledger: [
    { v: 2.51, calc: () => 4e-7 * Math.PI * 2000 * 1 * 1000, note: 'B in mT at 1 A, n = 2000/m' },
    { v: 2.01, calc: () => 100 * 8e-4 * (4e-7 * Math.PI * 2000 / 0.1) * 1000, note: 'U in mV, N = 100' },
    { v: 4.02, calc: () => 200 * 8e-4 * (4e-7 * Math.PI * 2000 / 0.1) * 1000, note: 'U in mV, N = 200' },
    { v: 6.03, calc: () => 300 * 8e-4 * (4e-7 * Math.PI * 2000 / 0.1) * 1000, note: 'U in mV, N = 300' },
    { v: 3.02, calc: () => 300 * 4e-4 * (4e-7 * Math.PI * 2000 / 0.1) * 1000, note: 'U in mV, A = 4 cm² (also tr 0.2 s)' },
    { v: 9.05, calc: () => 300 * 12e-4 * (4e-7 * Math.PI * 2000 / 0.1) * 1000, note: 'U in mV, A = 12 cm²' },
    { v: 1.51, calc: () => 300 * 8e-4 * (4e-7 * Math.PI * 2000 / 0.4) * 1000, note: 'U in mV, tr 0.4 s' },
    { v: 0.0008, calc: () => 8 * 1e-4, note: '8 cm² in m²' },
    { v: 0.02513, calc: () => 4e-7 * Math.PI * 2000 / 0.1, note: 'dB/dt in T/s at tr 0.1 s' },
    { v: 0.01257, calc: () => 4e-7 * Math.PI * 2000 / 0.2, note: 'dB/dt in T/s at tr 0.2 s' },
    { v: 0.002513, calc: () => 4e-7 * Math.PI * 2000, note: 'B in T at 1 A' },
    { v: 2.513, calc: () => 4e-7 * Math.PI * 2000 * 1000, note: 'B in mT at 1 A, unrounded' },
    { v: 0.00603, calc: () => 300 * 8e-4 * 4e-7 * Math.PI * 2000 / 0.1, note: 'U in V, N = 300' },
    { v: 0.603, calc: () => 300 * 8e-4 * 4e-7 * Math.PI * 2000 * 1000, note: 'N·ΔΦ in mV·s (= U·tr)' },
    { v: 0.603, calc: () => 1.508 * 0.4, note: 'U·tr at 0.4 s (mV·s)' }
  ]
});
