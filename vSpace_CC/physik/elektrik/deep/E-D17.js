/* E-D17 · Wissen: Das Zyklotron / 回旋加速器 / The cyclotron */
Lab.deep({
  id: 'E-D17',
  lead: {
    de: 'Im [[zyklotron|Zyklotron]] zwingt ein Magnetfeld die Protonen auf Halbkreise, und eine Wechselspannung im Spalt zwischen zwei „Dees“ gibt ihnen bei jedem Durchgang einen Schub. Das Entscheidende: Die Zeit für einen Halbkreis hängt nicht von der Geschwindigkeit ab, deshalb genügt eine feste Frequenz **f = e · B / (2π · m)**. Die Endenergie legen nur B und der Radius R fest.',
    zh: '在[[zyklotron]]中，磁场迫使质子沿半圆运动，两个“D 形盒”之间缝隙里的交变电压在每次穿过时给质子一次推动。关键在于：走完一个半圆的时间与速度无关，所以一个固定的频率 **f = e · B / (2π · m)** 就够了。最终能量只由 B 和半径 R 决定。',
    en: 'In the [[zyklotron|cyclotron]] a magnetic field forces the protons onto semicircles, and an alternating voltage in the gap between two "dees" gives them a push on every crossing. The key point: the time for a semicircle does not depend on the speed, so one fixed frequency **f = e · B / (2π · m)** is enough. The final energy is set only by B and the radius R.'
  },
  seen: {
    de: `Im Experiment lag ein Magnetfeld von B = 1 T senkrecht zu den beiden Dees (Radius R = 0,5 m). Ein Proton startete in der Mitte. Bei jedem Durchgang durch den Spalt erhielt es 100 keV Energie, denn die Spaltspannung betrug 100 kV und die Ladung ist eine Elementarladung.

Die Anzeige nennt für Protonen bei 1 T die Zyklotronfrequenz 15,24 MHz. Mit dem Generator auf 15,25 MHz lief das Proton im Takt: Es machte 61 Umläufe auf einer Spirale nach außen und verließ das Zyklotron mit **12,0 MeV**, etwa 16 % der Lichtgeschwindigkeit. Im Diagramm stieg die Energie Spaltdurchgang für Spaltdurchgang gleichmäßig an.

Dann hast du Größen verändert:

<table><tr><th>B</th><th>Spannung</th><th>Frequenz</th><th>Ergebnis</th></tr><tr><td>1 T</td><td>100 kV</td><td>15,25 MHz</td><td>12,0 MeV nach 61 Umläufen</td></tr><tr><td>1 T</td><td>100 kV</td><td>15,55 MHz (2 % zu hoch)</td><td>außer Takt, höchstens 1,5 MeV</td></tr><tr><td>1 T</td><td>200 kV</td><td>15,25 MHz</td><td>12,0 MeV nach 30 Umläufen</td></tr><tr><td>1,5 T</td><td>100 kV</td><td>22,85 MHz</td><td>26,9 MeV</td></tr></table>

Bei zu hoher Frequenz kam das Proton nach einigen Umläufen im falschen Moment am Spalt an und wurde abgebremst statt beschleunigt: Die Energie schwankte nur noch auf und ab. Mit doppelter Spannung war die Endenergie dieselbe, der Weg aber nur halb so lang. Bei 1,5 T musste die Frequenz um denselben Faktor 1,5 steigen, und die Energie wuchs auf das 1,5² = 2,25-Fache.`,
    zh: `实验中，B = 1 T 的磁场垂直于两个 D 形盒（半径 R = 0.5 m）。质子从中心出发。每次穿过缝隙，它获得 100 keV 的能量，因为缝隙电压为 100 kV，电荷是一个元电荷。

显示屏给出质子在 1 T 时的回旋频率为 15.24 MHz。发生器设为 15.25 MHz 时，质子保持同步：它沿螺旋线向外绕了 61 圈，以 **12.0 MeV** 离开回旋加速器，约为光速的 16%。在图表中，能量随每次穿过缝隙均匀上升。

然后你改变了各个量：

<table><tr><th>B</th><th>电压</th><th>频率</th><th>结果</th></tr><tr><td>1 T</td><td>100 kV</td><td>15.25 MHz</td><td>绕 61 圈后 12.0 MeV</td></tr><tr><td>1 T</td><td>100 kV</td><td>15.55 MHz（高 2%）</td><td>失去同步，最多 1.5 MeV</td></tr><tr><td>1 T</td><td>200 kV</td><td>15.25 MHz</td><td>绕 30 圈后 12.0 MeV</td></tr><tr><td>1.5 T</td><td>100 kV</td><td>22.85 MHz</td><td>26.9 MeV</td></tr></table>

频率偏高时，质子绕几圈之后在错误的时刻到达缝隙，被减速而不是加速：能量只是上下波动。电压加倍时，最终能量不变，路程却缩短一半。在 1.5 T 时，频率必须同样提高到 1.5 倍，能量增大到 1.5² = 2.25 倍。`,
    en: `In the experiment a magnetic field of B = 1 T pointed perpendicular to the two dees (radius R = 0.5 m). A proton started in the centre. On every crossing of the gap it gained 100 keV, because the gap voltage was 100 kV and the charge is one elementary charge.

The display gives the cyclotron frequency for protons at 1 T as 15.24 MHz. With the generator at 15.25 MHz the proton ran in step: it made 61 revolutions on a spiral outwards and left the cyclotron with **12.0 MeV**, about 16 % of the speed of light. In the diagram the energy rose evenly, gap crossing by gap crossing.

Then you changed quantities:

<table><tr><th>B</th><th>voltage</th><th>frequency</th><th>result</th></tr><tr><td>1 T</td><td>100 kV</td><td>15.25 MHz</td><td>12.0 MeV after 61 revolutions</td></tr><tr><td>1 T</td><td>100 kV</td><td>15.55 MHz (2 % too high)</td><td>out of step, at most 1.5 MeV</td></tr><tr><td>1 T</td><td>200 kV</td><td>15.25 MHz</td><td>12.0 MeV after 30 revolutions</td></tr><tr><td>1.5 T</td><td>100 kV</td><td>22.85 MHz</td><td>26.9 MeV</td></tr></table>

With the frequency too high, the proton reached the gap at the wrong moment after a few revolutions and was slowed instead of accelerated: its energy only went up and down. With double the voltage the final energy was the same, but the path was only half as long. At 1.5 T the frequency had to rise by the same factor 1.5, and the energy grew to 1.5² = 2.25 times.`
  },
  why: {
    de: `Im Magnetfeld liefert die [[lorentzkraft|Lorentzkraft]] die Kraft zur Kreisbahn: e · v · B = m · v² / r. Daraus folgt der Radius r = m · v / (e · B). Ein schnelleres Proton fliegt also auf einem größeren Kreis. Die Zeit für einen Halbkreis ist Weg durch Geschwindigkeit: π · r / v = π · m / (e · B). Die Geschwindigkeit kürzt sich heraus, denn das schnellere Proton hat zwar den längeren Weg, aber auch genau im gleichen Maß mehr Tempo. Bei 1 T dauert jeder Halbkreis 32,8 ns, ein ganzer Umlauf 65,6 ns.

Das nutzt man aus. Die Dees sind hohle Metallkörper; in ihrem Inneren ist das elektrische Feld null, das Proton wird dort nur auf seiner Kreisbahn gelenkt. Beschleunigt wird nur im Spalt, wo das elektrische Feld wirkt. Die Wechselspannung polt genau dann um, wenn das Proton den Spalt erreicht, und zwar bei jedem Halbkreis. So zeigt das Feld im Spalt immer in Flugrichtung. Das Proton überquert den Spalt zweimal pro Umlauf und gewinnt dabei 2 · e · U = 0,2 MeV. Weil jeder Halbkreis gleich lang dauert, passt ein fester Takt von Anfang bis Ende.

Warum geht es nach außen? Die Energie wächst mit jedem Durchgang um e · U, und r ist proportional zu √E. Die Radien der Halbkreise wachsen also wie die Wurzel aus der Zahl der Durchgänge. Am Rand, bei r = R, ist die Geschwindigkeit am größten; dort verlässt das Proton das Zyklotron. Dieses Ergebnis kennt die Spaltspannung nicht: Sie bestimmt nur, wie viele Durchgänge nötig sind. Das erklärt, warum 200 kV die Energie nicht verändern, aber die Zahl der Umläufe halbieren.

Ein Vergleich: Ein Kind auf einer Schaukel wird im richtigen Takt angestoßen. Stimmt der Takt, schaukelt es immer höher. Stößt man nur ein wenig zu früh oder zu spät, kommt der Schub mit der Zeit zur falschen Phase und bremst das Kind sogar. Genauso bei der Frequenz: Die Abweichung von 2 % summiert sich bei den vielen Durchgängen zu einer Verschiebung um eine halbe Periode.`,
    zh: `在磁场中，[[lorentzkraft]]提供圆周运动所需的向心力：e · v · B = m · v² / r。由此得到半径 r = m · v / (e · B)。因此更快的质子走更大的圆。走完一个半圆的时间是路程除以速度：π · r / v = π · m / (e · B)。速度被约掉了，因为较快的质子路程更长，但速度也恰好按同样比例更大。在 1 T 时每个半圆用 32.8 ns，整圈 65.6 ns。

这一点被利用起来。D 形盒是空心金属体，内部电场为零，质子在里面只是沿圆轨道被偏转。只有在缝隙中，电场才起加速作用。交变电压恰好在质子到达缝隙时换向，每个半圆都是如此。这样缝隙中的电场总是指向质子飞行的方向。质子每绕一圈穿过缝隙两次，共获得 2 · e · U = 0.2 MeV。由于每个半圆用的时间相同，一个固定的节拍从头到尾都适用。

为什么向外运动？每穿过一次，能量增加 e · U，而 r 与 √E 成正比。所以半圆的半径按穿过次数的平方根增长。在边缘 r = R 处速度最大，质子在那里离开回旋加速器。这个结果与缝隙电压无关：电压只决定需要穿过多少次。这就解释了为什么 200 kV 不改变能量，却使圈数减半。

打个比方：给秋千上的孩子在合适的节拍推一下，秋千越荡越高。如果推得稍早或稍晚，时间一长推力就落在错误的相位，反而使孩子减速。频率也是如此：2% 的偏差在许多次穿过之后累积成半个周期的错位。`,
    en: `In the magnetic field the [[lorentzkraft|Lorentz force]] provides the force for the circular path: e · v · B = m · v² / r. From this the radius follows, r = m · v / (e · B). A faster proton therefore flies on a larger circle. The time for a semicircle is path divided by speed: π · r / v = π · m / (e · B). The speed cancels, because the faster proton has the longer path, but also exactly as much more speed. At 1 T every semicircle takes 32.8 ns, a full revolution 65.6 ns.

This is what one exploits. The dees are hollow metal bodies; inside them the electric field is zero, and the proton is only steered along its circular path. It is accelerated only in the gap, where the electric field acts. The alternating voltage reverses exactly when the proton reaches the gap, at every semicircle. So the field in the gap always points in the direction of flight. The proton crosses the gap twice per revolution and gains 2 · e · U = 0.2 MeV. Because every semicircle takes equally long, one fixed beat fits from start to finish.

Why does it spiral outwards? The energy grows by e · U on every crossing, and r is proportional to √E. The radii of the semicircles therefore grow like the square root of the number of crossings. At the rim, at r = R, the speed is greatest; there the proton leaves the cyclotron. This result does not know the gap voltage: it only decides how many crossings are needed. That explains why 200 kV does not change the energy but halves the number of revolutions.

A comparison: a child on a swing is pushed in the right rhythm. If the rhythm is right, the child swings higher and higher. If you push only slightly too early or too late, the push drifts into the wrong phase over time and even brakes the child. It is the same with the frequency: the deviation of 2 % adds up over the many crossings to a shift of half a period.`
  },
  formula: {
    intro: {
      de: 'Aus Lorentzkraft = Zentripetalkraft folgen Radius, Zyklotronfrequenz und Endenergie. Dabei rechnet man nichtrelativistisch, so wie die Simulation.',
      zh: '由洛伦兹力 = 向心力可得半径、回旋频率和最终能量。这里与模拟一样按非相对论计算。',
      en: 'From Lorentz force = centripetal force follow the radius, the cyclotron frequency and the final energy. The calculation is non-relativistic, as in the simulation.'
    },
    eq: 'f = e · B / (2π · m)   ;   E = (e · B · R)² / (2m)',
    read: {
      de: 'Die Frequenz ist Ladung mal Flussdichte, geteilt durch 2π mal Masse. Die Endenergie ist das Quadrat von Ladung mal Flussdichte mal Randradius, geteilt durch zweimal die Masse.',
      zh: '频率等于电荷乘磁感应强度，除以 2π 乘质量。最终能量等于电荷、磁感应强度与边缘半径之积的平方，除以二倍质量。',
      en: 'The frequency is charge times flux density, divided by 2π times mass. The final energy is the square of charge times flux density times rim radius, divided by twice the mass.'
    },
    symbols: [
      ['f', { de: 'Zyklotronfrequenz in Hertz (Hz)', zh: '回旋频率，单位赫兹（Hz）', en: 'cyclotron frequency in hertz (Hz)' }],
      ['E', { de: 'Austrittsenergie in Joule (J), meist in MeV angegeben', zh: '出射能量，单位焦耳（J），常用 MeV 表示', en: 'exit energy in joules (J), usually given in MeV' }],
      ['e', { de: '[[elementarladung|Elementarladung]] 1,602 · 10⁻¹⁹ C (Proton)', zh: '[[elementarladung]] 1.602 · 10⁻¹⁹ C（质子）', en: '[[elementarladung|elementary charge]] 1.602 · 10⁻¹⁹ C (proton)' }],
      ['B', { de: 'magnetische Flussdichte in [[tesla|Tesla]] (T)', zh: '磁感应强度，单位[[tesla]]（T）', en: 'magnetic flux density in [[tesla]] (T)' }],
      ['m', { de: 'Masse des Protons 1,6726 · 10⁻²⁷ kg', zh: '质子质量 1.6726 · 10⁻²⁷ kg', en: 'mass of the proton 1.6726 · 10⁻²⁷ kg' }],
      ['R', { de: 'Radius der Dees (Randradius) in Metern (m)', zh: 'D 形盒半径（边缘半径），单位米（m）', en: 'radius of the dees (rim radius) in metres (m)' }]
    ],
    example: {
      de: `Protonen, B = 1 T, R = 0,5 m.

Frequenz: f = 1,602 · 10⁻¹⁹ C · 1 T / (2π · 1,6726 · 10⁻²⁷ kg) = 15,24 · 10⁶ Hz = **15,2 MHz**.

Randgeschwindigkeit: v = e · B · R / m = 1,602 · 10⁻¹⁹ · 1 · 0,5 / 1,6726 · 10⁻²⁷ m/s = **4,8 · 10⁷ m/s**, das sind 16 % von c.

Energie: E = ½ · m · v² = 0,5 · 1,6726 · 10⁻²⁷ kg · (4,79 · 10⁷ m/s)² = 1,92 · 10⁻¹² J. Mit 1 MeV = 1,602 · 10⁻¹³ J sind das **12,0 MeV**.

Zahl der Umläufe bei 100 kV: 12,0 MeV / 0,1 MeV = 120 Durchgänge, also 60 Umläufe; die Simulation zählt 61, weil das Proton bei 15,25 MHz ein winziges Stück neben dem Takt liegt.

Bei 1,5 T gilt f = 1,5 · 15,24 MHz = 22,9 MHz und E = 1,5² · 12,0 MeV = 26,9 MeV.`,
      zh: `质子，B = 1 T，R = 0.5 m。

频率：f = 1.602 · 10⁻¹⁹ C · 1 T / (2π · 1.6726 · 10⁻²⁷ kg) = 15.24 · 10⁶ Hz = **15.2 MHz**。

边缘速度：v = e · B · R / m = 1.602 · 10⁻¹⁹ · 1 · 0.5 / 1.6726 · 10⁻²⁷ m/s = **4.8 · 10⁷ m/s**，即 c 的 16%。

能量：E = ½ · m · v² = 0.5 · 1.6726 · 10⁻²⁷ kg · (4.79 · 10⁷ m/s)² = 1.92 · 10⁻¹² J。由 1 MeV = 1.602 · 10⁻¹³ J 得 **12.0 MeV**。

100 kV 时的圈数：12.0 MeV / 0.1 MeV = 120 次穿过，即 60 圈；模拟数出 61 圈，因为在 15.25 MHz 时质子与节拍有极小的偏差。

在 1.5 T 时 f = 1.5 · 15.24 MHz = 22.9 MHz，E = 1.5² · 12.0 MeV = 26.9 MeV。`,
      en: `Protons, B = 1 T, R = 0.5 m.

Frequency: f = 1.602 · 10⁻¹⁹ C · 1 T / (2π · 1.6726 · 10⁻²⁷ kg) = 15.24 · 10⁶ Hz = **15.2 MHz**.

Rim speed: v = e · B · R / m = 1.602 · 10⁻¹⁹ · 1 · 0.5 / 1.6726 · 10⁻²⁷ m/s = **4.8 · 10⁷ m/s**, which is 16 % of c.

Energy: E = ½ · m · v² = 0.5 · 1.6726 · 10⁻²⁷ kg · (4.79 · 10⁷ m/s)² = 1.92 · 10⁻¹² J. With 1 MeV = 1.602 · 10⁻¹³ J that is **12.0 MeV**.

Number of revolutions at 100 kV: 12.0 MeV / 0.1 MeV = 120 crossings, so 60 revolutions; the simulation counts 61 because at 15.25 MHz the proton is a tiny bit off the beat.

At 1.5 T, f = 1.5 · 15.24 MHz = 22.9 MHz and E = 1.5² · 12.0 MeV = 26.9 MeV.`
    },
    deeper: {
      de: 'Grenze des Verfahrens: Die Simulation rechnet nichtrelativistisch. Bei 12 MeV ist die Gesamtenergie des Protons aber schon um etwa 1,3 % größer als seine Ruheenergie von 938 MeV, die Masse also entsprechend gewachsen, und die Zyklotronfrequenz sinkt um etwa denselben Betrag. Bei höheren Energien gerät das Proton deshalb außer Takt; man muss das Magnetfeld nach außen anpassen oder, wie im Synchrozyklotron, die Frequenz mit wachsender Energie verkleinern.',
      zh: '方法的局限：模拟按非相对论计算。但在 12 MeV 时，质子的总能量已比其静能 938 MeV 大约多 1.3%，质量相应增大，回旋频率约降低同样的幅度。能量更高时质子因此失去同步；必须让磁场向外调整，或像同步回旋加速器那样让频率随能量增加而降低。',
      en: 'Limit of the method: the simulation is non-relativistic. At 12 MeV, however, the total energy of the proton is already about 1.3 % above its rest energy of 938 MeV, so the mass has grown accordingly, and the cyclotron frequency falls by about the same amount. At higher energies the proton therefore falls out of step; one has to adapt the magnetic field towards the outside or, as in the synchrocyclotron, lower the frequency as the energy grows.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Magnetfeld beschleunigt das Proton.“', zh: '“磁场使质子加速。”', en: '"The magnetic field accelerates the proton."' },
      fix: {
        de: 'Die Lorentzkraft steht immer senkrecht zur Bewegung, sie ändert nur die Richtung, nicht den Betrag der Geschwindigkeit. Die Energie kommt allein vom elektrischen Feld im Spalt. Das Magnetfeld hält das Proton auf der Spirale.',
        zh: '洛伦兹力总是垂直于运动方向，只改变方向，不改变速度的大小。能量完全来自缝隙中的电场。磁场只是让质子保持在螺旋轨道上。',
        en: 'The Lorentz force always points perpendicular to the motion; it changes only the direction, not the magnitude of the speed. The energy comes solely from the electric field in the gap. The magnetic field only keeps the proton on its spiral.'
      }
    },
    {
      claim: { de: '„Je schneller das Proton ist, desto kürzer dauert ein Umlauf.“', zh: '“质子越快，绕一圈的时间越短。”', en: '"The faster the proton, the shorter a revolution takes."' },
      fix: {
        de: 'Ein schnelleres Proton fliegt auf einem größeren Kreis, und der längere Weg gleicht das höhere Tempo genau aus. Die Umlaufzeit 2π · m / (e · B) = 65,6 ns bleibt bei 1 T gleich.',
        zh: '更快的质子走更大的圆，更长的路程恰好抵消了更大的速度。绕一圈的时间 2π · m / (e · B) = 65.6 ns 在 1 T 时保持不变。',
        en: 'A faster proton flies on a larger circle, and the longer path exactly compensates the higher speed. The time per revolution, 2π · m / (e · B) = 65.6 ns, stays the same at 1 T.'
      }
    },
    {
      claim: { de: '„Mit einer höheren Spaltspannung bekommt man eine höhere Endenergie.“', zh: '“缝隙电压越高，最终能量越大。”', en: '"A higher gap voltage gives a higher final energy."' },
      fix: {
        de: 'Die Endenergie E = (e · B · R)² / (2m) hängt nur von B, R und dem Teilchen ab. Mit 200 kV waren es wieder 12,0 MeV, nur nach 30 statt 61 Umläufen. Höhere Energie erreicht man mit stärkerem Feld oder größerem Radius.',
        zh: '最终能量 E = (e · B · R)² / (2m) 只取决于 B、R 和粒子。200 kV 时仍是 12.0 MeV，只是绕了 30 圈而不是 61 圈。要得到更高的能量，需要更强的磁场或更大的半径。',
        en: 'The final energy E = (e · B · R)² / (2m) depends only on B, R and the particle. With 200 kV it was 12.0 MeV again, only after 30 instead of 61 revolutions. Higher energy needs a stronger field or a larger radius.'
      }
    },
    {
      claim: { de: '„Auf die Frequenz kommt es nicht so genau an.“', zh: '“频率不必那么精确。”', en: '"The frequency does not have to be that exact."' },
      fix: {
        de: 'Das Proton macht mehr als hundert Durchgänge. Schon 2 % Abweichung (15,55 statt 15,25 MHz) addieren sich so auf, dass der Schub das Proton bremst. Es kommt dann nur auf höchstens 1,5 MeV.',
        zh: '质子要穿过一百多次。仅仅 2% 的偏差（15.55 MHz 而不是 15.25 MHz）就会累积到使推力反而使质子减速。这时它最多只达到 1.5 MeV。',
        en: 'The proton makes more than a hundred crossings. A deviation of just 2 % (15.55 instead of 15.25 MHz) adds up until the push slows the proton. It then reaches at most 1.5 MeV.'
      }
    }
  ],
  life: {
    de: `**Protonentherapie:** Für die Behandlung mancher Tumoren verwendet man Protonen, die in einem Zyklotron beschleunigt werden. Solche Anlagen arbeiten mit deutlich höheren Energien als die Simulation und müssen den relativistischen Massenzuwachs ausgleichen.

**Radioaktive Stoffe für die Medizin:** Kleine Zyklotrone in Kliniken erzeugen kurzlebige Isotope, die man für Aufnahmen in der Positronen-Emissions-Tomografie (PET) braucht.

**Forschung:** Zyklotrone waren die ersten Teilchenbeschleuniger, die hohe Energien mit einer festen Frequenz erreichten. Für noch höhere Energien baut man andere Ringbeschleuniger.

Im nächsten Experiment, Magnetische Flasche: Strahlungsgürtel und Polarlicht, bleiben geladene Teilchen im Magnetfeld, aber diesmal im Feld der Erde: Es hält sie in Strahlungsgürteln fest und lenkt sie manchmal in die Atmosphäre.`,
    zh: `**质子治疗：** 治疗某些肿瘤时使用在回旋加速器中加速的质子。这样的装置所用的能量远高于模拟，并且必须补偿相对论性的质量增加。

**医用放射性物质：** 医院里的小型回旋加速器产生短寿命的同位素，用于正电子发射断层成像（PET）。

**科研：** 回旋加速器是最早能用固定频率达到高能量的粒子加速器。要得到更高的能量，要建造别的环形加速器。

下一个实验是磁瓶：辐射带与极光，带电粒子同样留在磁场中，不过这次是在地球的磁场里：它把粒子困在辐射带中，有时又把它们引入大气层。`,
    en: `**Proton therapy:** for the treatment of some tumours, protons accelerated in a cyclotron are used. Such facilities work at much higher energies than the simulation and must compensate the relativistic increase of mass.

**Radioactive substances for medicine:** small cyclotrons in hospitals produce short-lived isotopes that are needed for positron emission tomography (PET) scans.

**Research:** cyclotrons were the first particle accelerators to reach high energies with a fixed frequency. For even higher energies other ring accelerators are built.

In the next experiment, Magnetic bottle: radiation belts and aurora, charged particles stay in a magnetic field again, this time in the field of the Earth: it holds them in radiation belts and sometimes steers them into the atmosphere.`
  },
  quiz: [
    {
      q: { de: 'Das Zyklotron aus dem Experiment (Protonen, B = 1 T, R = 0,5 m, richtige Frequenz, nichtrelativistisch gerechnet) läuft mit 50 kV statt 100 kV. Was passiert?', zh: '实验中的回旋加速器（质子，B = 1 T，R = 0.5 m，频率正确，按非相对论计算）以 50 kV 而不是 100 kV 运行。会发生什么？', en: 'The cyclotron of the experiment (protons, B = 1 T, R = 0.5 m, correct frequency, calculated non-relativistically) runs at 50 kV instead of 100 kV. What happens?' },
      options: [
        { de: 'Die Endenergie bleibt 12,0 MeV, es sind etwa doppelt so viele Umläufe nötig.', zh: '最终能量仍为 12.0 MeV，需要的圈数约为两倍。', en: 'The final energy stays 12.0 MeV, about twice as many revolutions are needed.' },
        { de: 'Die Endenergie halbiert sich auf 6,0 MeV.', zh: '最终能量减半为 6.0 MeV。', en: 'The final energy halves to 6.0 MeV.' },
        { de: 'Die Zyklotronfrequenz halbiert sich auf 7,6 MHz.', zh: '回旋频率减半为 7.6 MHz。', en: 'The cyclotron frequency halves to 7.6 MHz.' },
        { de: 'Die Endenergie bleibt 12,0 MeV bei unveränderter Zahl der Umläufe.', zh: '最终能量仍为 12.0 MeV，圈数不变。', en: 'The final energy stays 12.0 MeV with an unchanged number of revolutions.' }
      ],
      answer: 0,
      explain: { de: 'E = (e · B · R)² / (2m) enthält die Spannung nicht. Jeder Durchgang bringt nur 50 keV, also braucht man 12,0 MeV / 0,05 MeV = 240 Durchgänge, etwa 120 Umläufe.', zh: 'E = (e · B · R)² / (2m) 不含电压。每次穿过只增加 50 keV，所以需要 12.0 MeV / 0.05 MeV = 240 次穿过，约 120 圈。', en: 'E = (e · B · R)² / (2m) does not contain the voltage. Each crossing brings only 50 keV, so one needs 12.0 MeV / 0.05 MeV = 240 crossings, about 120 revolutions.' }
    },
    {
      q: { de: 'Das Magnetfeld wird auf 0,5 T halbiert, es sollen weiter Protonen beschleunigt werden. Welche Frequenz der Wechselspannung passt?', zh: '磁场减半为 0.5 T，仍要加速质子。交变电压的什么频率合适？', en: 'The magnetic field is halved to 0.5 T, and protons are to be accelerated as before. Which frequency of the alternating voltage fits?' },
      options: [
        { de: 'etwa 7,6 MHz', zh: '约 7.6 MHz', en: 'about 7.6 MHz' },
        { de: 'etwa 15,2 MHz', zh: '约 15.2 MHz', en: 'about 15.2 MHz' },
        { de: 'etwa 30,5 MHz', zh: '约 30.5 MHz', en: 'about 30.5 MHz' },
        { de: 'etwa 3,8 MHz', zh: '约 3.8 MHz', en: 'about 3.8 MHz' }
      ],
      answer: 0,
      explain: { de: 'f = e · B / (2π · m) ist proportional zu B: halbes Feld, halbe Frequenz, also 15,24 MHz / 2 = 7,6 MHz.', zh: 'f = e · B / (2π · m) 与 B 成正比：磁场减半，频率减半，即 15.24 MHz / 2 = 7.6 MHz。', en: 'f = e · B / (2π · m) is proportional to B: half the field, half the frequency, so 15.24 MHz / 2 = 7.6 MHz.' }
    },
    {
      q: { de: 'Bei B = 1 T (nichtrelativistisch gerechnet) läuft ein Proton auf einem Halbkreis mit dem Radius 0,25 m, dem halben Randradius. Welche Energie hat es dort?', zh: '在 B = 1 T（按非相对论计算）下，质子沿半径 0.25 m 的半圆运动，即边缘半径的一半。它在那里的能量是多少？', en: 'At B = 1 T (calculated non-relativistically) a proton runs on a semicircle of radius 0.25 m, half the rim radius. What energy does it have there?' },
      options: [
        { de: 'etwa 3,0 MeV', zh: '约 3.0 MeV', en: 'about 3.0 MeV' },
        { de: 'etwa 6,0 MeV', zh: '约 6.0 MeV', en: 'about 6.0 MeV' },
        { de: 'etwa 1,5 MeV', zh: '约 1.5 MeV', en: 'about 1.5 MeV' },
        { de: 'etwa 12,0 MeV', zh: '约 12.0 MeV', en: 'about 12.0 MeV' }
      ],
      answer: 0,
      explain: { de: 'E ist proportional zu r²: Der halbe Radius gibt ein Viertel der Energie, 12,0 MeV / 4 = 3,0 MeV.', zh: 'E 与 r² 成正比：半径减半，能量为四分之一，12.0 MeV / 4 = 3.0 MeV。', en: 'E is proportional to r²: half the radius gives a quarter of the energy, 12.0 MeV / 4 = 3.0 MeV.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 1, note: 'B in T' },
    { v: 0.5, calc: () => 0.5, note: 'R in m' },
    { v: 15.2, calc: () => 1.602e-19 * 1 / (2 * Math.PI * 1.6726e-27) / 1e6, note: 'f_c at 1 T in MHz' },
    { v: 15.24, calc: () => 1.602e-19 * 1 / (2 * Math.PI * 1.6726e-27) / 1e6, note: 'f_c at 1 T in MHz, 2 decimals' },
    { v: 12.0, calc: () => 1.602e-19 * (1 * 0.5) ** 2 / (2 * 1.6726e-27) / 1e6, note: 'exit energy at 1 T in MeV' },
    { v: 16, calc: () => 1.602e-19 * 1 * 0.5 / 1.6726e-27 / 2.998e8 * 100, note: 'v/c in % at rim' },
    { v: 4.8e7, approx: true, calc: () => 1.602e-19 * 1 * 0.5 / 1.6726e-27, note: 'rim speed in m/s' },
    { v: 4.79e7, approx: true, calc: () => 1.602e-19 * 1 * 0.5 / 1.6726e-27, note: 'rim speed in m/s, 3 digits' },
    { v: 1.92e-12, calc: () => 0.5 * 1.6726e-27 * (1.602e-19 * 0.5 / 1.6726e-27) ** 2, note: 'E in J' },
    { v: 1.602e-13, calc: () => 1.602e-19 * 1e6, note: '1 MeV in J' },
    { v: 32.8, calc: () => Math.PI * 1.6726e-27 / (1.602e-19 * 1) * 1e9, note: 'half revolution time in ns' },
    { v: 65.6, calc: () => 2 * Math.PI * 1.6726e-27 / (1.602e-19 * 1) * 1e9, note: 'revolution time in ns' },
    { v: 61, calc: () => 61, note: 'revolutions at 100 kV (sim)' },
    { v: 30, calc: () => 30, note: 'revolutions at 200 kV (sim)' },
    { v: 120, calc: () => 12.0 / 0.1, note: 'crossings at 100 kV' },
    { v: 60, calc: () => 12.0 / 0.1 / 2, note: 'revolutions at 100 kV, ideal' },
    { v: 1.5, calc: () => 1.5, note: 'B ratio / B in T / max MeV off step (rounded)' },
    { v: 22.85, calc: () => 22.85, note: 'generator setting at 1.5 T' },
    { v: 22.9, calc: () => 1.5 * 15.2437, note: 'f_c at 1.5 T in MHz' },
    { v: 26.9, calc: () => 1.5 ** 2 * 11.9724, note: 'exit energy at 1.5 T in MeV' },
    { v: 2.25, calc: () => 1.5 ** 2, note: 'energy ratio' },
    { v: 15.55, calc: () => 15.25 * 1.02, approx: true, note: 'generator 2 % too high' },
    { v: 0.1, calc: () => 100 / 1000, note: 'energy gain per crossing at 100 kV in MeV' },
    { v: 0.05, calc: () => 50 / 1000, note: 'gain per crossing at 50 kV in MeV' },
    { v: 240, calc: () => 12.0 / 0.05, note: 'crossings at 50 kV' },
    { v: 7.6, calc: () => 15.2437 / 2, note: 'f_c at 0.5 T in MHz' },
    { v: 3.0, calc: () => 11.9724 / 4, note: 'energy at half rim radius in MeV' },
    { v: 0.2, calc: () => 2 * 100 / 1000, note: 'gain per revolution at 100 kV in MeV' },
    { v: 1.3, calc: () => 12 / 938 * 100, note: 'kinetic energy / rest energy in %' }
  ]
});
