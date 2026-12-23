/* E-D19 · Wissen: Wirbelströme / 涡流 / Eddy currents */
Lab.deep({
  id: 'E-D19',
  lead: {
    de: 'Bewegt sich ein Metallstück durch ein Magnetfeld, ändert sich der [[magnetischer_fluss|magnetische Fluss]] durch Teile des Metalls. Dort wird eine Spannung [[induktion|induziert]], und weil das Metall leitet, fließen kreisförmige Ströme: die [[wirbelstrom|Wirbelströme]]. Nach der [[lenzsche_regel|lenzschen Regel]] bremsen sie die Bewegung – ganz ohne Berührung und ohne dass das Metall magnetisch sein muss.',
    zh: '金属块在磁场中运动时，穿过金属各部分的[[magnetischer_fluss]]发生变化。那里会产生[[induktion|感应]]电压，金属又能导电，于是出现环形电流，即[[wirbelstrom]]。根据[[lenzsche_regel]]，它们阻碍运动——无需接触，金属也不必有磁性。',
    en: 'When a piece of metal moves through a magnetic field, the [[magnetischer_fluss|magnetic flux]] through parts of the metal changes. A voltage is [[induktion|induced]] there, and because the metal conducts, circular currents flow: the [[wirbelstrom|eddy currents]]. By [[lenzsche_regel|Lenz’s law]] they brake the motion – without any contact, and the metal need not be magnetic.'
  },
  seen: {
    de: `**Pendel.** Eine Kupferplatte hing am Pendel, Periodendauer 1,2 s, Startwinkel 30°. Ohne Magnet bremst nur die Luft: Nach 4 s war die Amplitude noch 26,6°, also 89 % des Anfangswerts. Mit dem Magneten, durch dessen Spalt die Platte schwingt, ging es schnell:

<table><tr><th>Platte (Magnet an)</th><th>Amplitude nach 2 s</th><th>nach 3 s</th></tr><tr><td>Kupfer</td><td>7,9° (26 %)</td><td>4,0° (13 %)</td></tr><tr><td>Aluminium</td><td>1,8° (6 %)</td><td>–</td></tr><tr><td>Kupfer, geschlitzt</td><td>–</td><td>25,1° (84 %)</td></tr></table>

Kupfer ist nicht magnetisch, und trotzdem schrumpfte die Amplitude in 2 s auf ein Viertel. Die geschlitzte Platte schwang dagegen fast so frei wie ohne Magnet. Die Aluminiumplatte kam sogar noch schneller zur Ruhe als die Kupferplatte.

**Fallrohr.** Ein starker Magnet fiel 1 m tief durch ein senkrechtes Rohr. Im Kunststoffrohr war er nach 0,45 s unten (freier Fall, Aufprallgeschwindigkeit 4,4 m/s). Im Kupferrohr sank er nur mit 0,1 m/s (10 cm/s) und brauchte 10 s. Im längs geschlitzten Kupferrohr fiel er mit 0,8 m/s und kam nach 1,3 s unten an.`,
    zh: `**摆。** 一块铜板挂在摆上，周期 1.2 s，起始角 30°。没有磁铁时只有空气阻力：4 s 后振幅仍有 26.6°，即初始值的 89%。铜板摆过磁铁缝隙时，情况就大不相同：

<table><tr><th>摆片（磁铁开）</th><th>2 s 后的振幅</th><th>3 s 后</th></tr><tr><td>铜</td><td>7.9°（26%）</td><td>4.0°（13%）</td></tr><tr><td>铝</td><td>1.8°（6%）</td><td>–</td></tr><tr><td>开槽的铜</td><td>–</td><td>25.1°（84%）</td></tr></table>

铜没有磁性，振幅却在 2 s 内降到了四分之一。开槽的铜板则几乎像没有磁铁时一样自由摆动。铝板甚至比铜板停得更快。

**落管。** 一块强磁铁从竖直管中落下 1 m。在塑料管里它 0.45 s 就到底（自由落体，到底时速度 4.4 m/s）。在铜管里它只以 0.1 m/s（10 cm/s）下沉，用了 10 s。在沿长度方向开缝的铜管里，它以 0.8 m/s 下落，1.3 s 后到底。`,
    en: `**Pendulum.** A copper plate hung on the pendulum, period 1.2 s, starting angle 30°. Without the magnet only the air brakes it: after 4 s the amplitude was still 26.6°, i.e. 89 % of the initial value. With the magnet, through whose gap the plate swings, things went fast:

<table><tr><th>Plate (magnet on)</th><th>Amplitude after 2 s</th><th>after 3 s</th></tr><tr><td>copper</td><td>7.9° (26 %)</td><td>4.0° (13 %)</td></tr><tr><td>aluminium</td><td>1.8° (6 %)</td><td>–</td></tr><tr><td>copper, slotted</td><td>–</td><td>25.1° (84 %)</td></tr></table>

Copper is not magnetic, yet the amplitude fell to a quarter within 2 s. The slotted plate, in contrast, swung almost as freely as without the magnet. The aluminium plate even came to rest faster than the copper one.

**Drop tube.** A strong magnet fell 1 m through a vertical tube. In the plastic tube it was at the bottom after 0.45 s (free fall, impact speed 4.4 m/s). In the copper tube it sank at only 0.1 m/s (10 cm/s) and needed 10 s. In the copper tube slit lengthwise it fell at 0.8 m/s and arrived after 1.3 s.`
  },
  why: {
    de: `Alles beginnt mit dem [[induktionsgesetz|Induktionsgesetz]]: Ändert sich der Fluss durch eine Schleife, entsteht eine Spannung. Im Metall gibt es keine vorgegebene Drahtschleife, aber jeder geschlossene Weg im Material ist eine. Taucht die Platte in das Feld ein oder verlässt sie es, ändert sich der Fluss durch solche Wege, und im Metall kreisen Ströme – wie Strudel in einem Bach.

Diese Ströme sitzen im Magnetfeld, auf sie wirkt also eine Kraft. Die Lenz-Regel sagt, in welche Richtung: Sie wirkt der Ursache der Induktion entgegen, und das ist die Bewegung. Deshalb bremst die Kraft immer. Dabei gilt: Je schneller die Bewegung, desto schneller ändert sich der Fluss, desto größer die Spannung, der Strom und die Bremskraft. Die Bremskraft wächst also mit der Geschwindigkeit; steht das Metall still, gibt es keine Induktion und keine Kraft.

Das erklärt beide Versuche. Beim Pendel ist die Bremskraft proportional zur Geschwindigkeit, so nimmt die Amplitude exponentiell ab, jeweils um denselben Bruchteil pro Sekunde. Im Fallrohr beschleunigt die Schwerkraft den Magneten, bis die Bremskraft der Gewichtskraft gleich ist. Dann ist die Summe der Kräfte null, und der Magnet sinkt mit konstanter Geschwindigkeit. Die Einstellzeit ist winzig: etwa 0,01 s.

Die Energie geht nicht verloren: Die Ströme erhitzen das Metall, denn jeder Strom in einem Leiter mit Widerstand erzeugt Wärme. Die Lageenergie des Magneten und die Bewegungsenergie des Pendels werden so zu thermischer Energie.

Die Schlitze zeigen, worauf es ankommt: auf **geschlossene** Strombahnen. Ein Schlitz nimmt kaum Metall weg, aber er schneidet die großen Kreise durch, sodass nur kleine, schwache Wirbel bleiben. Aluminium leitet nur etwa 60 % so gut wie Kupfer, hat aber nur etwa ein Drittel der Dichte. Die Wirbelströme sind schwächer, doch die Platte ist viel leichter. Entscheidend ist die Leitfähigkeit geteilt durch die Dichte; sie ist bei Aluminium rund doppelt so groß wie bei Kupfer.`,
    zh: `一切都从[[induktionsgesetz]]开始：穿过回路的磁通量变化，就产生电压。金属里没有事先绕好的导线回路，但材料中每一条闭合路径都相当于一个回路。铜板进入或离开磁场时，穿过这些路径的磁通量发生变化，金属中就有电流环绕流动——像小溪里的漩涡。

这些电流处在磁场中，所以受到力。楞次定律说明了力的方向：它阻碍引起感应的原因，也就是运动。所以这个力总是起制动作用。而且运动越快，磁通量变化越快，电压、电流和制动力就越大。制动力随速度增大；金属静止时，没有感应，也没有力。

这就解释了两个实验。摆的制动力与速度成正比，于是振幅按指数规律衰减，每秒减少同一个比例。在落管中，重力使磁铁加速，直到制动力等于重力。这时合力为零，磁铁以恒定速度下沉。达到这个状态所需的时间极短：约 0.01 s。

能量没有消失：电流使金属发热，因为有电阻的导体中的任何电流都会产生热。磁铁的势能和摆的动能就这样变成了热能。

槽说明了关键所在：**闭合的**电流路径。一道槽几乎不去掉金属，但它切断了大的环路，只剩下小而弱的涡流。铝的导电性只有铜的约 60%，但密度只有铜的约三分之一。涡流虽然较弱，铝板却轻得多。起决定作用的是电导率除以密度；铝的这个值约是铜的两倍。`,
    en: `Everything begins with the [[induktionsgesetz|law of induction]]: if the flux through a loop changes, a voltage appears. There is no ready-made wire loop in the metal, but every closed path in the material is one. When the plate dips into the field or leaves it, the flux through such paths changes, and currents circle in the metal – like eddies in a stream.

These currents sit in the magnetic field, so a force acts on them. Lenz’s law gives its direction: it opposes the cause of the induction, which is the motion. So the force always brakes. And the faster the motion, the faster the flux changes, the larger the voltage, the current and the braking force. The braking force grows with speed; if the metal is at rest there is no induction and no force.

This explains both experiments. For the pendulum the braking force is proportional to the speed, so the amplitude decays exponentially, by the same fraction every second. In the drop tube gravity accelerates the magnet until the braking force equals its weight. Then the net force is zero and the magnet sinks at constant speed. The time to get there is tiny: about 0.01 s.

The energy is not lost: the currents heat the metal, because any current in a conductor with resistance produces heat. The potential energy of the magnet and the kinetic energy of the pendulum become thermal energy this way.

The slots show what matters: **closed** current paths. A slot removes hardly any metal, but it cuts through the large loops, so only small, weak eddies remain. Aluminium conducts only about 60 % as well as copper, but has only about a third of the density. The eddy currents are weaker, but the plate is much lighter. What counts is the conductivity divided by the density; for aluminium it is about twice that of copper.`
  },
  formula: {
    intro: {
      de: 'Die Simulation beschreibt das Pendel mit einer Bremskraft proportional zur Geschwindigkeit. Dann sinkt die Amplitude A nach einem e-Gesetz mit der Dämpfungskonstante γ (Einheit 1 / s). Der Wert von γ hängt vom Material ab.',
      zh: '模拟用与速度成正比的制动力来描述摆。这时振幅 A 按指数规律下降，阻尼常数为 γ（单位 1 / s）。γ 的大小取决于材料。',
      en: 'The simulation describes the pendulum with a braking force proportional to the speed. Then the amplitude A falls by an exponential law with the damping constant γ (unit 1 / s). The value of γ depends on the material.'
    },
    eq: 'A(t) = A₀ · e^(−γ · t)',
    read: {
      de: 'A von t gleich A null mal e hoch minus Gamma mal t. Die Halbwertszeit ist t½ = ln 2 / γ.',
      zh: 'A(t) 等于 A₀ 乘 e 的负 γt 次方。半衰时间为 t½ = ln 2 / γ。',
      en: 'A of t equals A zero times e to the minus gamma t. The half-time is t½ = ln 2 / γ.'
    },
    symbols: [
      ['A₀', { de: 'Amplitude zu Beginn in Grad (30°)', zh: '初始振幅，单位度（30°）', en: 'initial amplitude in degrees (30°)' }],
      ['γ', { de: 'Dämpfungskonstante in 1 / s; Kupfer mit Magnet 0,67 / s, Aluminium 1,4 / s, Kupfer geschlitzt 0,06 / s, ohne Magnet 0,03 / s', zh: '阻尼常数，单位 1 / s；铜（有磁铁）0.67 / s，铝 1.4 / s，开槽的铜 0.06 / s，无磁铁 0.03 / s', en: 'damping constant in 1 / s; copper with magnet 0.67 / s, aluminium 1.4 / s, slotted copper 0.06 / s, without magnet 0.03 / s' }],
      ['t', { de: 'Zeit in Sekunden (s)', zh: '时间，单位秒（s）', en: 'time in seconds (s)' }]
    ],
    example: {
      de: `Kupfer, Magnet an, t = 2 s: A = 30° · e^(−0,67 · 2) = 30° · 0,26 = **7,9°**. Das ist der Wert aus der Tabelle.

Halbwertszeit: t½ = ln 2 / 0,67 = **1,0 s**. Etwa alle 1,0 s halbiert sich die Amplitude. Bei Aluminium (γ = 1,4 / s) sind es nur **0,5 s**.

Ohne Magnet, t = 4 s: A = 30° · e^(−0,03 · 4) = 30° · 0,89 = **26,6°**.`,
      zh: `铜，磁铁开，t = 2 s：A = 30° · e^(−0.67 · 2) = 30° · 0.26 = **7.9°**。这就是表格里的数值。

半衰时间：t½ = ln 2 / 0.67 = **1.0 s**。每过约 1.0 s，振幅减半。铝（γ = 1.4 / s）只需 **0.5 s**。

无磁铁，t = 4 s：A = 30° · e^(−0.03 · 4) = 30° · 0.89 = **26.6°**。`,
      en: `Copper, magnet on, t = 2 s: A = 30° · e^(−0.67 · 2) = 30° · 0.26 = **7.9°**. That is the value in the table.

Half-time: t½ = ln 2 / 0.67 = **1.0 s**. Every 1.0 s or so the amplitude halves. For aluminium (γ = 1.4 / s) it is only **0.5 s**.

Without the magnet, t = 4 s: A = 30° · e^(−0.03 · 4) = 30° · 0.89 = **26.6°**.`
    },
    deeper: {
      de: 'Im Fallrohr gilt F = k · v, im Endzustand m · g = k · v. Die Geschwindigkeit nähert sich v_t mit der Zeitkonstante v_t / g: v(t) = v_t · (1 − e^(−g·t / v_t)). Für v_t = 0,1 m/s ist v_t / g = 0,01 s. Die Leistung der Bremse ist F · v = m · g · v_t: Genau diese Leistung wird im Rohr zu Wärme.',
      zh: '在落管中 F = k · v，终态时 m · g = k · v。速度以时间常数 v_t / g 趋近 v_t：v(t) = v_t · (1 − e^(−g·t / v_t))。当 v_t = 0.1 m/s 时，v_t / g = 0.01 s。制动功率为 F · v = m · g · v_t：这份功率恰好在管中变成热。',
      en: 'In the drop tube F = k · v, and in the final state m · g = k · v. The speed approaches v_t with the time constant v_t / g: v(t) = v_t · (1 − e^(−g·t / v_t)). For v_t = 0.1 m/s, v_t / g = 0.01 s. The power of the brake is F · v = m · g · v_t: exactly this power becomes heat in the tube.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Kupfer ist nicht magnetisch, also kann ein Magnet es nicht bremsen.“', zh: '“铜没有磁性，所以磁铁无法使它减速。”', en: '"Copper is not magnetic, so a magnet cannot brake it."' },
      fix: {
        de: 'Der Magnet zieht das Kupfer nicht an. Die Bremsung beruht auf Induktion: Sobald sich das Metall bewegt, entstehen Wirbelströme, und auf diese wirkt das Feld. Dazu muss das Metall nur leiten. Ruht es, gibt es keine Kraft.',
        zh: '磁铁并不吸引铜。制动来自感应：金属一运动就产生涡流，磁场对涡流施力。金属只需要能导电即可。它静止时就没有力。',
        en: 'The magnet does not attract the copper. The braking rests on induction: as soon as the metal moves, eddy currents arise, and the field acts on them. The metal only has to conduct. If it is at rest there is no force.'
      }
    },
    {
      claim: { de: '„Beim Abbremsen geht die Bewegungsenergie einfach verloren.“', zh: '“减速时，动能就这样消失了。”', en: '"When it slows down, the kinetic energy is simply lost."' },
      fix: {
        de: 'Energie geht nie verloren. Sie wird über die Wirbelströme in Wärme umgewandelt, das Metall erwärmt sich. Im Fallrohr sinkt der Magnet mit konstanter Geschwindigkeit; die frei werdende Lageenergie erhitzt das Rohr.',
        zh: '能量绝不会消失。它通过涡流转化为热，金属会变热。在落管中磁铁以恒定速度下沉；释放出的势能使管发热。',
        en: 'Energy is never lost. It is turned into heat via the eddy currents, and the metal warms up. In the drop tube the magnet sinks at constant speed; the released potential energy heats the tube.'
      }
    },
    {
      claim: { de: '„Aluminium leitet schlechter, also bremst es auch schlechter als Kupfer.“', zh: '“铝导电性较差，所以制动效果也比铜差。”', en: '"Aluminium conducts worse, so it also brakes less than copper."' },
      fix: {
        de: 'Die Wirbelströme sind in Aluminium zwar schwächer, aber die Platte ist viel leichter. Bei gleicher Größe war γ = 1,4 / s gegenüber 0,67 / s: Die Aluminiumplatte kam schneller zur Ruhe. Es kommt auf die Leitfähigkeit geteilt durch die Dichte an.',
        zh: '铝中的涡流确实较弱，但铝板轻得多。同样大小时 γ = 1.4 / s，铜为 0.67 / s：铝板停得更快。关键是电导率除以密度。',
        en: 'The eddy currents in aluminium are indeed weaker, but the plate is much lighter. At the same size γ was 1.4 / s versus 0.67 / s: the aluminium plate came to rest faster. What counts is the conductivity divided by the density.'
      }
    },
    {
      claim: { de: '„Ein Schlitz macht die Bremsung schwächer, weil er Metall wegnimmt.“', zh: '“开槽削弱制动，是因为去掉了金属。”', en: '"A slot weakens the braking because it removes metal."' },
      fix: {
        de: 'Der Schlitz nimmt kaum Metall weg. Er unterbricht die **geschlossenen** Strombahnen. Ein Strom kann nicht über den Schlitz fließen, und es bleiben nur kleine Wirbel mit schwachem Strom. Darum nimmt γ von 0,67 / s auf 0,06 / s ab.',
        zh: '槽几乎不去掉金属，它切断的是**闭合的**电流路径。电流无法越过槽，只剩下小而弱的涡流。所以 γ 从 0.67 / s 降到 0.06 / s。',
        en: 'The slot removes hardly any metal. It interrupts the **closed** current paths. A current cannot cross the slot, and only small eddies with weak currents remain. That is why γ drops from 0.67 / s to 0.06 / s.'
      }
    }
  ],
  life: {
    de: `**Bremsen:** Wirbelstrombremsen wirken berührungslos und verschleißfrei, und sie bremsen umso stärker, je schneller das Metall ist. In manchen Hochgeschwindigkeitszügen und in Achterbahnen werden sie genutzt; bei kleiner Geschwindigkeit bremsen sie kaum, deshalb braucht es zum Stillstand meist noch eine andere Bremse.

**Induktionsherd:** Eine Spule unter der Glaskeramik erzeugt ein schnell wechselndes Magnetfeld. Im Boden des Topfs entstehen Wirbelströme, die ihn erhitzen. Der Topfboden muss elektrisch leiten, meist ist er aus magnetischem Stahl (Kupfer- und Aluminiumtöpfe heizen schlecht oder gar nicht). Die Platte selbst wird nur durch den heißen Topf warm.

**Transformatoren:** Dort sind Wirbelströme unerwünscht, sie würden den Kern erhitzen und Energie kosten. Darum besteht der Kern aus vielen dünnen, gegeneinander isolierten Blechen, genau wie die Schlitze in deiner Platte.

**Metalldetektoren:** Viele Geräte erkennen Metall daran, dass sein Wirbelstrom auf die Suchspule zurückwirkt.

Im nächsten Thema, **Der Satz von Gauß**, wechselst du von bewegten Ladungen zu ruhenden und fragst, wie viel Ladung ein elektrisches Feld verrät.`,
    zh: `**制动：** 涡流制动无接触、无磨损，而且金属越快，制动越强。一些高速列车和过山车用到了它；速度很小时它几乎不起作用，所以要完全停下来通常还需要别的制动器。

**电磁炉：** 玻璃陶瓷面板下的线圈产生快速变化的磁场。锅底中出现涡流，使锅发热。锅底必须导电，通常用磁性钢制成（铜锅、铝锅加热效果差或根本不热）。面板本身只是被热锅加热。

**变压器：** 那里不希望有涡流，它会使铁芯发热并耗费能量。所以铁芯由许多相互绝缘的薄片叠成，就像你的铜板上的槽一样。

**金属探测器：** 很多探测器是通过金属中的涡流反过来作用于探测线圈而发现金属的。

下一个主题是**高斯定理**：你将从运动的电荷转到静止的电荷，并探究电场能透露多少电荷的信息。`,
    en: `**Brakes:** eddy current brakes act without contact and without wear, and the faster the metal, the stronger they brake. Some high-speed trains and roller coasters use them; at low speed they hardly brake, so another brake is usually needed for the final stop.

**Induction hob:** a coil under the glass ceramic produces a rapidly alternating magnetic field. Eddy currents arise in the bottom of the pan and heat it. The pan bottom must conduct electricity, and is usually made of magnetic steel (copper and aluminium pans heat poorly or not at all). The plate itself only gets warm from the hot pan.

**Transformers:** there eddy currents are unwanted, they would heat the core and waste energy. That is why the core consists of many thin sheets insulated from each other, just like the slots in your plate.

**Metal detectors:** many devices find metal because its eddy currents act back on the search coil.

The next topic, **Gauss’s law**, moves from moving charges to resting ones and asks how much charge an electric field reveals.`
  },
  quiz: [
    {
      q: { de: 'Der Magnet sinkt im Kupferrohr (Länge 1 m) mit der konstanten Geschwindigkeit 0,1 m/s. Wie lange braucht er etwa von oben bis unten?', zh: '磁铁在铜管（长 1 m）中以恒定速度 0.1 m/s 下沉。从顶到底大约需要多久？', en: 'The magnet sinks in the copper tube (length 1 m) at the constant speed 0.1 m/s. About how long does it take from top to bottom?' },
      options: [
        { de: '10 s', zh: '10 s', en: '10 s' },
        { de: '1 s', zh: '1 s', en: '1 s' },
        { de: '0,1 s', zh: '0.1 s', en: '0.1 s' },
        { de: '100 s', zh: '100 s', en: '100 s' }
      ],
      answer: 0,
      explain: { de: 't = s / v = 1 m / (0,1 m/s) = 10 s. Die kurze Anlaufphase (etwa 0,01 s) fällt nicht ins Gewicht.', zh: 't = s / v = 1 m / (0.1 m/s) = 10 s。短暂的加速阶段（约 0.01 s）可以忽略。', en: 't = s / v = 1 m / (0.1 m/s) = 10 s. The short start-up phase (about 0.01 s) hardly matters.' }
    },
    {
      q: { de: 'Der Magnet sinkt im Kupferrohr mit konstanter Geschwindigkeit nach unten. Wie groß ist die bremsende Kraft im Vergleich zur Gewichtskraft des Magneten?', zh: '磁铁在铜管中以恒定速度下沉。制动力与磁铁的重力相比有多大？', en: 'The magnet sinks in the copper tube at constant speed. How large is the braking force compared with the weight of the magnet?' },
      options: [
        { de: 'Beide sind gleich groß.', zh: '两者一样大。', en: 'Both are equal.' },
        { de: 'Die Bremskraft ist größer.', zh: '制动力更大。', en: 'The braking force is larger.' },
        { de: 'Die Bremskraft ist kleiner.', zh: '制动力更小。', en: 'The braking force is smaller.' },
        { de: 'Die Bremskraft ist null.', zh: '制动力为零。', en: 'The braking force is zero.' }
      ],
      answer: 0,
      explain: { de: 'Konstante Geschwindigkeit heißt: Die Kräfte heben sich auf. Wäre die Bremskraft größer, würde der Magnet langsamer, wäre sie kleiner, schneller.', zh: '速度恒定意味着合力为零。制动力若更大，磁铁会变慢；若更小，则会变快。', en: 'Constant speed means the forces cancel. If the braking force were larger, the magnet would slow down; if smaller, speed up.' }
    },
    {
      q: { de: 'Ein Transformatorkern wird bei sonst gleichen Bedingungen statt aus isolierten dünnen Blechen aus einem massiven Block gleichen Materials gefertigt. Was ist die Folge?', zh: '其他条件相同，把变压器铁芯由相互绝缘的薄片改为同种材料的整块。结果如何？', en: 'Under otherwise equal conditions a transformer core is made from one solid block of the same material instead of thin insulated sheets. What is the result?' },
      options: [
        { de: 'Größere Wirbelströme, der Kern erwärmt sich stärker.', zh: '涡流更大，铁芯发热更多。', en: 'Larger eddy currents, the core heats up more.' },
        { de: 'Es entstehen keine Wirbelströme mehr.', zh: '不再产生涡流。', en: 'No eddy currents arise any more.' },
        { de: 'Der Kern erwärmt sich weniger.', zh: '铁芯发热更少。', en: 'The core heats up less.' }
      ],
      answer: 0,
      explain: { de: 'Im Block können große Stromkreise fließen, so wie in der ungeschlitzten Platte. Isolierte Bleche unterbrechen sie, wie die Schlitze.', zh: '整块中可以形成大的电流回路，就像没有开槽的铜板一样。绝缘薄片像槽一样把它们切断。', en: 'In the block large current loops can flow, as in the unslotted plate. Insulated sheets interrupt them, like the slots.' }
    }
  ],
  ledger: [
    { v: 26.6, calc: () => 30 * Math.exp(-0.03 * 4), note: 'amplitude without magnet after 4 s (deg)' },
    { v: 89, calc: () => 100 * Math.exp(-0.03 * 4), note: 'percent of initial amplitude after 4 s' },
    { v: 7.9, calc: () => 30 * Math.exp(-0.67 * 2), note: 'Cu, magnet, 2 s (deg)' },
    { v: 26, calc: () => 100 * Math.exp(-0.67 * 2), note: 'Cu, magnet, 2 s (%)' },
    { v: 4.0, calc: () => 30 * Math.exp(-0.67 * 3), note: 'Cu, magnet, 3 s (deg)' },
    { v: 13, calc: () => 100 * Math.exp(-0.67 * 3), note: 'Cu, magnet, 3 s (%)' },
    { v: 1.8, calc: () => 30 * Math.exp(-1.4 * 2), note: 'Al, magnet, 2 s (deg)' },
    { v: 6, calc: () => 100 * Math.exp(-1.4 * 2), note: 'Al, magnet, 2 s (%)' },
    { v: 25.1, calc: () => 30 * Math.exp(-0.06 * 3), note: 'slotted Cu, magnet, 3 s (deg)' },
    { v: 84, calc: () => 100 * Math.exp(-0.06 * 3), note: 'slotted Cu, magnet, 3 s (%)' },
    { v: 0.26, calc: () => Math.exp(-0.67 * 2), note: 'factor in example' },
    { v: 0.89, calc: () => Math.exp(-0.03 * 4), note: 'factor in example' },
    { v: 1.0, calc: () => Math.LN2 / 0.67, note: 'half-time Cu (s)' },
    { v: 0.5, calc: () => Math.LN2 / 1.4, note: 'half-time Al (s)' },
    { v: 0.45, calc: () => Math.sqrt(2 / 9.81), note: 'free fall 1 m (s)' },
    { v: 4.4, calc: () => 9.81 * Math.sqrt(2 / 9.81), note: 'impact speed (m/s)' },
    { v: 0.01, calc: () => 0.1 / 9.81, approx: true, note: 'time constant v_t/g (s)' },
    { v: 10, calc: () => 1 / 0.1, note: 'Cu tube fall time (s)' },
    { v: 1.3, calc: () => 1 / 0.8 + 0.8 / 9.81, note: 'slotted tube fall time (s)' }
  ]
});
