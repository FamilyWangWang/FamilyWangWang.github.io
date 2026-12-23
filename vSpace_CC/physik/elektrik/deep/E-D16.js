/* E-D16 · Wissen: Der Hall-Effekt / 霍尔效应 / The Hall effect */
Lab.deep({
  id: 'E-D16',
  lead: {
    de: 'Fließt ein Strom durch ein Plättchen, das von einem [[magnetfeld|Magnetfeld]] senkrecht durchsetzt wird, drückt die [[lorentzkraft|Lorentzkraft]] die Ladungsträger zu einer Kante. Quer zum Strom entsteht so die [[hallspannung|Hallspannung]] **U_H = I · B / (n · e · d)**. Ihre Größe verrät das Magnetfeld, ihr Vorzeichen die Art der Ladungsträger.',
    zh: '电流流过一片被[[magnetfeld]]垂直穿过的薄片时，[[lorentzkraft]]把载流子推向一个边缘。于是在垂直于电流的方向上产生[[hallspannung]] **U_H = I · B / (n · e · d)**。它的大小反映磁场的强弱，它的符号则说明载流子的种类。',
    en: 'If a current flows through a plate that a [[magnetfeld|magnetic field]] passes through at right angles, the [[lorentzkraft|Lorentz force]] pushes the charge carriers to one edge. Across the current a [[hallspannung|Hall voltage]] appears, **U_H = I · B / (n · e · d)**. Its size tells the magnetic field, its sign tells the kind of charge carriers.'
  },
  seen: {
    de: `Durch ein 1 mm dickes Plättchen aus n-Germanium flossen 30 mA nach rechts. Die Träger sind Elektronen, sie wandern also nach links. Ohne Magnetfeld zeigte das Voltmeter zwischen vorderer und hinterer Kante 0 V.

Bei B = 300 mT, senkrecht nach oben, lenkt die Lorentzkraft die Elektronen zur **vorderen** Kante. Dort sammelt sich negative Ladung, hinten bleibt positive zurück. Das Voltmeter zeigte **−28,1 mV**. Das Voltmeter bildet „vorn minus hinten“, das Minuszeichen heißt also: Die vordere Kante liegt auf dem niedrigeren Potential als die hintere.

Dann hast du Größen verändert:

<table><tr><th>Plättchen</th><th>I</th><th>B</th><th>U_H</th></tr><tr><td>n-Germanium</td><td>30 mA</td><td>300 mT</td><td>−28,1 mV</td></tr><tr><td>n-Germanium</td><td>15 mA</td><td>300 mT</td><td>−14,0 mV</td></tr><tr><td>Kupfer (0,1 mm dick)</td><td>30 mA</td><td>300 mT</td><td>−6,6 nV</td></tr><tr><td>p-Germanium</td><td>30 mA</td><td>300 mT</td><td>+28,1 mV</td></tr></table>

Halber Strom gab die halbe Spannung. Beim Kupferplättchen war die Spannung etwa 4,25 Millionen Mal kleiner, kaum messbar (1 nV ist ein Milliardstel Volt). Beim p-Germanium, wo positive „Löcher“ nach rechts wandern, hatte die Spannung denselben Betrag, aber das **entgegengesetzte Vorzeichen**: Vorn sammelt sich positive Ladung.`,
    zh: `电流 30 mA 向右流过一片 1 mm 厚的 n 型锗。载流子是电子，所以向左运动。没有磁场时，电压表测得前、后边缘之间的电压为 0 V。

在竖直向上的 B = 300 mT 下，洛伦兹力把电子推向**前**边缘。那里聚集负电荷，后面留下正电荷。电压表显示 **−28.1 mV**。电压表测的是“前减后”，所以负号表示前边缘的电势比后边缘低。

然后你改变了各个量：

<table><tr><th>薄片</th><th>I</th><th>B</th><th>U_H</th></tr><tr><td>n 型锗</td><td>30 mA</td><td>300 mT</td><td>−28.1 mV</td></tr><tr><td>n 型锗</td><td>15 mA</td><td>300 mT</td><td>−14.0 mV</td></tr><tr><td>铜（0.1 mm 厚）</td><td>30 mA</td><td>300 mT</td><td>−6.6 nV</td></tr><tr><td>p 型锗</td><td>30 mA</td><td>300 mT</td><td>+28.1 mV</td></tr></table>

电流减半，电压也减半。铜片的电压小了约 425 万倍，几乎测不出来（1 nV 是十亿分之一伏）。在 p 型锗中，带正电的“空穴”向右运动，电压的大小相同，但**符号相反**：前面聚集的是正电荷。`,
    en: `A current of 30 mA flowed to the right through a 1 mm thick plate of n-germanium. The carriers are electrons, so they move to the left. Without a magnetic field the voltmeter between the front and the back edge showed 0 V.

At B = 300 mT, pointing straight up, the Lorentz force pushes the electrons to the **front** edge. Negative charge collects there, positive charge is left at the back. The voltmeter showed **−28.1 mV**. The voltmeter forms "front minus back", so the minus sign means that the front edge is at a lower potential than the back edge.

Then you changed quantities:

<table><tr><th>plate</th><th>I</th><th>B</th><th>U_H</th></tr><tr><td>n-germanium</td><td>30 mA</td><td>300 mT</td><td>−28.1 mV</td></tr><tr><td>n-germanium</td><td>15 mA</td><td>300 mT</td><td>−14.0 mV</td></tr><tr><td>copper (0.1 mm thick)</td><td>30 mA</td><td>300 mT</td><td>−6.6 nV</td></tr><tr><td>p-germanium</td><td>30 mA</td><td>300 mT</td><td>+28.1 mV</td></tr></table>

Half the current gave half the voltage. With the copper plate the voltage was about 4.25 million times smaller, hardly measurable (1 nV is a billionth of a volt). In p-germanium, where positive "holes" move to the right, the voltage had the same size but the **opposite sign**: positive charge collects at the front.`
  },
  why: {
    de: `Ein einzelner Ladungsträger mit der Ladung q und der Geschwindigkeit v erfährt im Magnetfeld die Kraft F = q · v · B, senkrecht zu v und senkrecht zu B. Im Plättchen kann er nicht nach oben ausweichen, also wird er seitlich zur Kante gedrückt.

Die Ladungen, die sich dort ansammeln, bauen ein elektrisches Feld quer durch das Plättchen auf. Dieses Feld übt auf jeden weiteren Träger eine Kraft in die Gegenrichtung aus. Sobald diese elektrische Kraft genauso groß ist wie die Lorentzkraft, sind beide im **Gleichgewicht**. Danach fliegen die Träger wieder geradeaus durch das Plättchen, und die Spannung zwischen den Kanten bleibt konstant. Das ist die Hallspannung.

Warum steht n im Nenner? Der Strom ist festgelegt. Gibt es viele Träger pro m³, genügt jedem eine kleine Geschwindigkeit, um denselben Strom zu bilden. Eine kleine Geschwindigkeit bedeutet eine kleine Lorentzkraft und damit ein kleines Ausgleichsfeld. In Kupfer sind es etwa 8,5 · 10²⁸ Elektronen pro m³, im Germanium der Simulation nur 2 · 10²¹. Auch die Dicke d gehört in den Nenner: Bei gleichem Strom drängen sich in einem dünneren Plättchen die Träger dichter, ihre Geschwindigkeit ist größer, und die Spannung steigt.

Das Vorzeichen liefert die Ladung selbst. Wechselt man die Ladung von negativ zu positiv, kehrt sich aber auch die Bewegungsrichtung um, wenn der technische Strom gleich bleibt. Beides zusammen: Die Lorentzkraft zeigt bei Elektronen und bei Löchern zur selben Kante. Deshalb sammeln sich dort **verschiedene Ladungen**, und die Spannung wechselt ihr Vorzeichen. Damit kann man messen, ob ein Material von Elektronen oder von Löchern leitet.`,
    zh: `带电量 q、速度 v 的单个载流子在磁场中受到力 F = q · v · B，方向垂直于 v 也垂直于 B。在薄片里它不能向上偏离，所以被推向侧边缘。

聚集在那里的电荷在薄片内部建立起一个横向电场。这个电场对后来的每个载流子施加反方向的力。当这个电场力与洛伦兹力一样大时，二者处于**平衡**。之后载流子又沿直线穿过薄片，两个边缘之间的电压保持不变。这就是霍尔电压。

为什么 n 在分母？电流是确定的。每 m³ 里载流子很多时，每个只需很小的速度就能形成同样的电流。速度小，洛伦兹力就小，需要的平衡电场也小。铜中每 m³ 约有 8.5 · 10²⁸ 个电子，而模拟中的锗只有 2 · 10²¹ 个。厚度 d 也在分母里：电流相同时，较薄的薄片里载流子更拥挤，速度更大，电压更高。

符号取决于电荷本身。当规定的电流方向不变时，电荷由负变正，运动方向也随之反过来。两者合起来：对电子和空穴，洛伦兹力指向同一个边缘。因此那里聚集的是**不同的电荷**，电压的符号就变了。由此可以测出一种材料是靠电子还是靠空穴导电。`,
    en: `A single charge carrier with charge q and velocity v feels the force F = q · v · B in a magnetic field, perpendicular to v and perpendicular to B. In the plate it cannot escape upwards, so it is pushed sideways to the edge.

The charges that collect there build up an electric field across the plate. This field exerts a force on every further carrier in the opposite direction. As soon as this electric force is as large as the Lorentz force, the two are in **equilibrium**. After that the carriers fly straight through the plate again, and the voltage between the edges stays constant. That is the Hall voltage.

Why is n in the denominator? The current is fixed. If there are many carriers per m³, each needs only a small speed to make up the same current. A small speed means a small Lorentz force and therefore a small balancing field. Copper has about 8.5 · 10²⁸ electrons per m³, the germanium of the simulation only 2 · 10²¹. The thickness d belongs in the denominator too: at the same current the carriers crowd together in a thinner plate, their speed is greater, and the voltage rises.

The sign comes from the charge itself. If the charge changes from negative to positive, the direction of motion also reverses as long as the conventional current stays the same. Both together: the Lorentz force points to the same edge for electrons and for holes. So **different charges** collect there, and the voltage changes its sign. This lets you measure whether a material conducts by electrons or by holes.`
  },
  formula: {
    intro: {
      de: 'Aus dem Gleichgewicht von elektrischer Kraft und Lorentzkraft folgt die Hallspannung. Das Plättchen hat dabei die Dicke d in Feldrichtung.',
      zh: '由电场力与洛伦兹力的平衡可得霍尔电压。其中薄片的厚度 d 沿磁场方向。',
      en: 'The Hall voltage follows from the balance of electric force and Lorentz force. Here the plate has the thickness d in the direction of the field.'
    },
    eq: 'U_H = I · B / (n · e · d)',
    read: {
      de: 'Hallspannung gleich Stromstärke mal Flussdichte, geteilt durch Ladungsträgerdichte mal Elementarladung mal Dicke.',
      zh: '霍尔电压等于电流乘磁感应强度，除以载流子密度乘元电荷乘厚度。',
      en: 'Hall voltage equals current times flux density, divided by carrier density times elementary charge times thickness.'
    },
    symbols: [
      ['U_H', { de: 'Hallspannung in Volt (V)', zh: '霍尔电压，单位伏特（V）', en: 'Hall voltage in volts (V)' }],
      ['I', { de: 'Stromstärke in Ampere (A)', zh: '电流，单位安培（A）', en: 'current in amperes (A)' }],
      ['B', { de: 'magnetische Flussdichte in [[tesla|Tesla]] (T)', zh: '磁感应强度，单位[[tesla]]（T）', en: 'magnetic flux density in [[tesla]] (T)' }],
      ['n', { de: 'Ladungsträgerdichte: Träger pro m³, Einheit 1/m³', zh: '载流子密度：每 m³ 的载流子数，单位 1/m³', en: 'carrier density: carriers per m³, unit 1/m³' }],
      ['e', { de: '[[elementarladung|Elementarladung]] 1,602 · 10⁻¹⁹ C', zh: '[[elementarladung]] 1.602 · 10⁻¹⁹ C', en: '[[elementarladung|elementary charge]] 1.602 · 10⁻¹⁹ C' }],
      ['d', { de: 'Dicke des Plättchens in Feldrichtung in Metern (m)', zh: '薄片沿磁场方向的厚度，单位米（m）', en: 'thickness of the plate in the field direction in metres (m)' }]
    ],
    example: {
      de: `n-Germanium: I = 30 mA = 0,030 A, B = 300 mT = 0,30 T, n = 2 · 10²¹ 1/m³, d = 1 mm = 0,001 m.

Nenner: n · e · d = 2 · 10²¹ · 1,602 · 10⁻¹⁹ C · 0,001 m = 0,3204 C/m².
Zähler: I · B = 0,030 A · 0,30 T = 0,0090 A·T.
U_H = 0,0090 / 0,3204 V = 0,0281 V = **28,1 mV**, mit negativem Vorzeichen, da Elektronen.

Kupfer: n = 8,5 · 10²⁸ 1/m³, d = 0,1 mm: n · e · d = 1,36 · 10⁶ C/m², also U_H = 0,0090 / 1,36 · 10⁶ V ≈ **6,6 nV**. Das Produkt n · d ist etwa 4,25 Millionen Mal größer als beim Germanium.

Aufgabe aus dem Quiz: n-Germanium, I = 20 mA, B = 150 mT gibt 0,020 · 0,15 / 0,3204 V = 9,4 mV im Betrag.`,
      zh: `n 型锗：I = 30 mA = 0.030 A，B = 300 mT = 0.30 T，n = 2 · 10²¹ 1/m³，d = 1 mm = 0.001 m。

分母：n · e · d = 2 · 10²¹ · 1.602 · 10⁻¹⁹ C · 0.001 m = 0.3204 C/m²。
分子：I · B = 0.030 A · 0.30 T = 0.0090 A·T。
U_H = 0.0090 / 0.3204 V = 0.0281 V = **28.1 mV**，因为是电子，符号为负。

铜：n = 8.5 · 10²⁸ 1/m³，d = 0.1 mm：n · e · d = 1.36 · 10⁶ C/m²，所以 U_H = 0.0090 / 1.36 · 10⁶ V ≈ **6.6 nV**。乘积 n · d 比锗大约 425 万倍。

测验中的题目：n 型锗，I = 20 mA，B = 150 mT，得到 0.020 · 0.15 / 0.3204 V = 9.4 mV（取绝对值）。`,
      en: `n-germanium: I = 30 mA = 0.030 A, B = 300 mT = 0.30 T, n = 2 · 10²¹ 1/m³, d = 1 mm = 0.001 m.

Denominator: n · e · d = 2 · 10²¹ · 1.602 · 10⁻¹⁹ C · 0.001 m = 0.3204 C/m².
Numerator: I · B = 0.030 A · 0.30 T = 0.0090 A·T.
U_H = 0.0090 / 0.3204 V = 0.0281 V = **28.1 mV**, with a negative sign because they are electrons.

Copper: n = 8.5 · 10²⁸ 1/m³, d = 0.1 mm: n · e · d = 1.36 · 10⁶ C/m², so U_H = 0.0090 / 1.36 · 10⁶ V ≈ **6.6 nV**. The product n · d is about 4.25 million times larger than for germanium.

Quiz exercise: n-germanium, I = 20 mA, B = 150 mT gives 0.020 · 0.15 / 0.3204 V = 9.4 mV in magnitude.`
    },
    deeper: {
      de: 'Herleitung: Im Gleichgewicht gilt e · E_H = e · v · B, also E_H = v · B. Bei der Breite b des Plättchens ist U_H = E_H · b = v · B · b. Der Strom ist I = n · e · v · (b · d), also v = I / (n · e · b · d). Einsetzen: U_H = I · B / (n · e · d). Die Breite b kürzt sich heraus.',
      zh: '推导：平衡时 e · E_H = e · v · B，即 E_H = v · B。薄片宽度为 b 时，U_H = E_H · b = v · B · b。电流 I = n · e · v · (b · d)，即 v = I / (n · e · b · d)。代入得 U_H = I · B / (n · e · d)。宽度 b 约掉了。',
      en: 'Derivation: in equilibrium e · E_H = e · v · B, so E_H = v · B. For a plate of width b, U_H = E_H · b = v · B · b. The current is I = n · e · v · (b · d), so v = I / (n · e · b · d). Inserting gives U_H = I · B / (n · e · d). The width b cancels.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Hallspannung entsteht, weil das Magnetfeld die Ladungsträger beschleunigt und schneller macht.“', zh: '“霍尔电压的产生，是因为磁场使载流子加速、变快了。”', en: '"The Hall voltage arises because the magnetic field accelerates the carriers and makes them faster."' },
      fix: {
        de: 'Die Lorentzkraft steht immer senkrecht zur Bewegung. Sie lenkt die Träger nur ab und ändert ihren Betrag der Geschwindigkeit nicht. Die Spannung entsteht, weil sich Ladung an einer Kante ansammelt.',
        zh: '洛伦兹力总是垂直于运动方向。它只改变载流子的方向，不改变速度的大小。电压的产生，是因为电荷聚集在一个边缘。',
        en: 'The Lorentz force always points perpendicular to the motion. It only deflects the carriers and does not change the magnitude of their speed. The voltage arises because charge collects at one edge.'
      }
    },
    {
      claim: { de: '„Die Hallspannung wächst immer weiter, solange das Magnetfeld an ist.“', zh: '“只要磁场开着，霍尔电压就会一直增大。”', en: '"The Hall voltage keeps growing as long as the magnetic field is on."' },
      fix: {
        de: 'Sie wächst nur, bis das elektrische Feld der angesammelten Ladung die Lorentzkraft genau ausgleicht. Danach fliegen die Träger geradeaus, und die Spannung bleibt konstant bei I · B / (n · e · d).',
        zh: '它只增大到所积累电荷的电场恰好抵消洛伦兹力为止。之后载流子沿直线运动，电压保持为定值 I · B / (n · e · d)。',
        en: 'It grows only until the electric field of the collected charge exactly balances the Lorentz force. After that the carriers fly straight and the voltage stays constant at I · B / (n · e · d).'
      }
    },
    {
      claim: { de: '„In Metallen gibt es keinen Hall-Effekt.“', zh: '“金属中没有霍尔效应。”', en: '"There is no Hall effect in metals."' },
      fix: {
        de: 'Es gibt ihn, aber er ist winzig: Die Lorentzkraft wirkt auch in Kupfer. Mit n · d etwa 4,25 Millionen Mal größer als im Germanium betrug die Spannung im Experiment nur 6,6 nV. Darum nimmt man für Hallsonden Halbleiter.',
        zh: '有，只是极小：铜中同样有洛伦兹力。n · d 比锗大约 425 万倍，实验中的电压只有 6.6 nV。因此霍尔探头用半导体制成。',
        en: 'There is, but it is tiny: the Lorentz force acts in copper too. With n · d about 4.25 million times larger than in germanium, the voltage in the experiment was only 6.6 nV. That is why Hall probes use semiconductors.'
      }
    },
    {
      claim: { de: '„Das Vorzeichen der Hallspannung hängt nur von der Stromrichtung ab.“', zh: '“霍尔电压的符号只取决于电流方向。”', en: '"The sign of the Hall voltage depends only on the direction of the current."' },
      fix: {
        de: 'Bei gleicher Stromrichtung und gleichem Magnetfeld bestimmt die Art der Ladungsträger das Vorzeichen: −28,1 mV bei Elektronen, +28,1 mV bei Löchern. Auch das Umpolen von B kehrt das Vorzeichen um.',
        zh: '电流方向和磁场相同时，载流子的种类决定符号：电子为 −28.1 mV，空穴为 +28.1 mV。把 B 反向，符号同样反过来。',
        en: 'With the same current direction and the same field, the kind of carriers decides the sign: −28.1 mV for electrons, +28.1 mV for holes. Reversing B also reverses the sign.'
      }
    }
  ],
  life: {
    de: `**Hallsonden:** Weil U_H proportional zu B ist, misst eine Hallsonde aus einem Halbleiterplättchen Magnetfelder, zum Beispiel im Teslameter im Labor. Im Handy dient ein solcher Sensor als Kompass.

**Strommessung:** Sitzt eine Hallsonde im Spalt eines Eisenrings um einen Draht, zeigt ihre Spannung den Strom im Draht an, ohne dass man den Draht auftrennen muss.

**Motoren:** In vielen bürstenlosen Motoren melden Hallsensoren, wo der Rotor mit seinen Magneten gerade steht, damit die Elektronik die Spulen im richtigen Moment einschaltet.

**Materialforschung:** Aus dem Vorzeichen und der Größe der Hallspannung bestimmt man, ob ein Halbleiter n- oder p-leitend ist und wie viele Ladungsträger er hat.

Im nächsten Experiment, Das Zyklotron, steht dieselbe Lorentzkraft im Mittelpunkt, aber bei frei fliegenden Teilchen im Vakuum: Sie zwingt sie auf Kreisbahnen.`,
    zh: `**霍尔探头：** 因为 U_H 与 B 成正比，由半导体薄片制成的霍尔探头可用于测量磁场，例如实验室的特斯拉计。手机里这样的传感器用作指南针。

**测电流：** 把霍尔探头放进套在导线外的铁环缺口里，它的电压就显示导线中的电流，不必剪断导线。

**电机：** 在许多无刷电机中，霍尔传感器报告带磁铁的转子此刻的位置，使电子电路在恰当的时刻接通线圈。

**材料研究：** 由霍尔电压的符号和大小可以判断半导体是 n 型还是 p 型，以及它有多少载流子。

下一个实验是回旋加速器，其中同样是洛伦兹力在起主要作用，但作用于真空中自由飞行的粒子：它迫使粒子沿圆形轨道运动。`,
    en: `**Hall probes:** because U_H is proportional to B, a Hall probe made of a semiconductor plate measures magnetic fields, for example in laboratory teslameters. In a mobile phone such a sensor serves as a compass.

**Current measurement:** if a Hall probe sits in the gap of an iron ring around a wire, its voltage shows the current in the wire without having to cut the wire open.

**Motors:** in many brushless motors Hall sensors report where the rotor with its magnets currently is, so that the electronics switch the coils on at the right moment.

**Materials research:** from the sign and size of the Hall voltage one finds whether a semiconductor is n- or p-type and how many charge carriers it has.

In the next experiment, The cyclotron, the same Lorentz force is at the centre, but for freely flying particles in a vacuum: it forces them onto circular paths.`
  },
  quiz: [
    {
      q: { de: 'Ein n-Germanium-Plättchen (30 mA, 300 mT) zeigt 28,1 mV im Betrag. Ein zweites ist aus demselben Material und gleich gebaut, aber nur halb so dick; Strom und Magnetfeld bleiben gleich. Welchen Betrag zeigt das Voltmeter?', zh: '一片 n 型锗薄片（30 mA，300 mT）显示的电压绝对值为 28.1 mV。第二片材料相同、结构相同，但厚度只有一半；电流和磁场不变。电压表显示的绝对值是多少？', en: 'An n-germanium plate (30 mA, 300 mT) shows 28.1 mV in magnitude. A second one is made of the same material and built the same way but only half as thick; current and magnetic field stay the same. What magnitude does the voltmeter show?' },
      options: [
        { de: 'etwa 56,2 mV', zh: '约 56.2 mV', en: 'about 56.2 mV' },
        { de: 'etwa 14,0 mV', zh: '约 14.0 mV', en: 'about 14.0 mV' },
        { de: 'etwa 28,1 mV', zh: '约 28.1 mV', en: 'about 28.1 mV' },
        { de: 'etwa 112,4 mV', zh: '约 112.4 mV', en: 'about 112.4 mV' }
      ],
      answer: 0,
      explain: { de: 'd steht im Nenner: halbe Dicke, doppelte Spannung, also 2 · 28,1 mV = 56,2 mV.', zh: 'd 在分母：厚度减半，电压加倍，即 2 · 28.1 mV = 56.2 mV。', en: 'd is in the denominator: half the thickness, double the voltage, so 2 · 28.1 mV = 56.2 mV.' }
    },
    {
      q: { de: 'Ein Plättchen, Strom nach rechts, Feld nach oben, Voltmeter „vorn minus hinten“ wie im Experiment, zeigt +28,1 mV. Welche Ladungsträger tragen den Strom?', zh: '一片薄片，电流向右，磁场向上，电压表按实验中的“前减后”测量，显示 +28.1 mV。导电的是哪种载流子？', en: 'A plate, current to the right, field upwards, voltmeter "front minus back" as in the experiment, shows +28.1 mV. Which charge carriers carry the current?' },
      options: [
        { de: 'positive Löcher, die zur vorderen Kante gelenkt werden', zh: '带正电的空穴，被推向前边缘', en: 'positive holes, deflected to the front edge' },
        { de: 'Elektronen, die zur vorderen Kante gelenkt werden', zh: '电子，被推向前边缘', en: 'electrons, deflected to the front edge' },
        { de: 'Elektronen, die zur hinteren Kante gelenkt werden', zh: '电子，被推向后边缘', en: 'electrons, deflected to the back edge' }
      ],
      answer: 0,
      explain: { de: 'Ein positives Vorzeichen heißt: Vorn liegt positive Ladung. Elektronen würden vorn −28,1 mV erzeugen.', zh: '正号表示前面是正电荷。电子会在前面产生 −28.1 mV。', en: 'A positive sign means positive charge at the front. Electrons would give −28.1 mV at the front.' }
    },
    {
      q: { de: 'Bei n-Germanium (d = 1 mm, n = 2 · 10²¹ 1/m³) fließen 20 mA, das Feld beträgt 150 mT. Welchen Betrag hat U_H?', zh: 'n 型锗（d = 1 mm，n = 2 · 10²¹ 1/m³）中电流为 20 mA，磁场为 150 mT。U_H 的绝对值是多少？', en: 'In n-germanium (d = 1 mm, n = 2 · 10²¹ 1/m³) a current of 20 mA flows, the field is 150 mT. What is the magnitude of U_H?' },
      options: [
        { de: '9,4 mV', zh: '9.4 mV', en: '9.4 mV' },
        { de: '9,4 µV', zh: '9.4 µV', en: '9.4 µV' },
        { de: '18,7 mV', zh: '18.7 mV', en: '18.7 mV' },
        { de: '28,1 mV', zh: '28.1 mV', en: '28.1 mV' }
      ],
      answer: 0,
      explain: { de: 'U_H = 0,020 A · 0,15 T / 0,3204 C/m² = 9,4 mV. Gegenüber 30 mA und 300 mT sind Strom und Feld je kleiner (2/3 und 1/2), also U_H auf 1/3.', zh: 'U_H = 0.020 A · 0.15 T / 0.3204 C/m² = 9.4 mV。与 30 mA、300 mT 相比，电流和磁场分别变为 2/3 和 1/2，所以 U_H 变为 1/3。', en: 'U_H = 0.020 A · 0.15 T / 0.3204 C/m² = 9.4 mV. Compared with 30 mA and 300 mT, current and field shrink to 2/3 and 1/2, so U_H becomes 1/3.' }
    }
  ],
  ledger: [
    { v: 0.03, calc: () => 30 / 1000, note: 'I in A' },
    { v: 0.3, calc: () => 300 / 1000, note: 'B in T' },
    { v: 0.02, calc: () => 20 / 1000, note: 'I in A' },
    { v: 0.15, calc: () => 150 / 1000, note: 'B in T' },
    { v: 28.1, calc: () => 0.030 * 0.30 / (2e21 * 1.602e-19 * 1e-3) * 1e3, note: 'U_H n-Ge 30 mA 300 mT in mV' },
    { v: 14.0, calc: () => 0.015 * 0.30 / (2e21 * 1.602e-19 * 1e-3) * 1e3, note: 'U_H n-Ge 15 mA in mV' },
    { v: 6.6, calc: () => 0.030 * 0.30 / (8.5e28 * 1.602e-19 * 1e-4) * 1e9, note: 'U_H Cu in nV' },
    { v: 0.0281, calc: () => 0.030 * 0.30 / (2e21 * 1.602e-19 * 1e-3), note: 'U_H in V' },
    { v: 0.3204, calc: () => 2e21 * 1.602e-19 * 1e-3, note: 'n e d n-Ge in C/m²' },
    { v: 0.0090, calc: () => 0.030 * 0.30, note: 'I·B' },
    { v: 1.36e6, calc: () => 8.5e28 * 1.602e-19 * 1e-4, approx: true, note: 'n e d Cu in C/m²' },
    { v: 4.25e6, calc: () => 8.5e28 * 1e-4 / (2e21 * 1e-3), note: 'n·d ratio Cu/Ge' },
    { v: 9.4, calc: () => 0.020 * 0.15 / (2e21 * 1.602e-19 * 1e-3) * 1e3, note: 'quiz 3 U_H in mV' },
    { v: 56.2, calc: () => 2 * 0.030 * 0.30 / (2e21 * 1.602e-19 * 1e-3) * 1e3, note: 'quiz 1: half thickness in mV' },
    { v: 112.4, calc: () => 4 * 0.030 * 0.30 / (2e21 * 1.602e-19 * 1e-3) * 1e3, note: 'quiz 1 wrong option' },
    { v: 18.7, calc: () => 2 / 3 * 0.030 * 0.30 / (2e21 * 1.602e-19 * 1e-3) * 1e3, note: 'quiz 3 wrong option' }
  ]
});
