/* E-D03 · Wissen: Elektronen im elektrischen Feld / 电场中的电子 / Electrons in an electric field */
Lab.deep({
  id: 'E-D03',
  lead: {
    de: 'Ein elektrisches Feld verrichtet an einem Elektron Arbeit: Längs der Flugrichtung beschleunigt es das Elektron, quer dazu lenkt es es ab. Weil Masse und Ladung des Elektrons feststehen, lässt sich der Strahl allein mit **Spannungen** steuern – das ist das Prinzip der Elektronenstrahlröhre.',
    zh: '电场对电子做功：沿飞行方向它使电子加速，垂直于飞行方向它使电子偏转。由于电子的质量和电荷是固定的，只靠**电压**就能控制电子束——这就是电子束管的原理。',
    en: 'An electric field does work on an electron: along the direction of flight it accelerates the electron, across it it deflects the electron. Since the mass and charge of the electron are fixed, the beam can be controlled by **voltages** alone – that is the principle of the electron-beam tube.'
  },
  seen: {
    de: `In der luftleeren Röhre heizt ein Glühdraht die Kathode, Elektronen treten aus ([[gluehemission]]). Zwischen Kathode und Anode liegt die Beschleunigungsspannung U_B. Durch das Loch in der Anode fliegt ein feiner Strahl weiter und trifft den Leuchtschirm.

Zuerst hast du die Geschwindigkeit bei zwei Spannungen eingetragen:

<table><tr><th>U_B</th><th>v</th></tr><tr><td>1 kV</td><td>1,88 · 10⁷ m/s</td></tr><tr><td>4 kV</td><td>3,75 · 10⁷ m/s</td></tr></table>

Vierfache Spannung, doppelte Geschwindigkeit.

Dann hast du bei U_B = 2 kV die Ablenkspannung U_y verändert. Die obere Platte war positiv, und der Strahl ging nach **oben**:

<table><tr><th>U_y</th><th>Y</th></tr><tr><td>50 V</td><td>0,55 cm</td></tr><tr><td>100 V</td><td>1,09 cm</td></tr><tr><td>200 V</td><td>2,19 cm</td></tr></table>

Doppelte Spannung, doppelte Ablenkung. Zuletzt hast du U_B auf 4 kV verdoppelt und U_y = 200 V gelassen: Die Ablenkung sank von 2,19 cm auf 1,09 cm, also auf die Hälfte.`,
    zh: `在抽成真空的管子里，灯丝加热阴极，电子逸出（[[gluehemission]]）。阴极和阳极之间加有加速电压 U_B。电子穿过阳极上的小孔，形成一束细束继续飞行，打在荧光屏上。

你先在两个电压下记录了电子的速度：

<table><tr><th>U_B</th><th>v</th></tr><tr><td>1 kV</td><td>1.88 × 10⁷ m/s</td></tr><tr><td>4 kV</td><td>3.75 × 10⁷ m/s</td></tr></table>

电压变为四倍，速度加倍。

然后你在 U_B = 2 kV 时改变偏转电压 U_y。上板带正电，电子束向**上**偏：

<table><tr><th>U_y</th><th>Y</th></tr><tr><td>50 V</td><td>0.55 cm</td></tr><tr><td>100 V</td><td>1.09 cm</td></tr><tr><td>200 V</td><td>2.19 cm</td></tr></table>

电压加倍，偏移加倍。最后你把 U_B 加倍到 4 kV，U_y 仍为 200 V：偏移从 2.19 cm 减到 1.09 cm，只剩一半。`,
    en: `In the evacuated tube a filament heats the cathode and electrons leave the metal ([[gluehemission]]). The accelerating voltage U_B is applied between cathode and anode. Through the hole in the anode a narrow beam flies on and hits the fluorescent screen.

First you recorded the speed at two voltages:

<table><tr><th>U_B</th><th>v</th></tr><tr><td>1 kV</td><td>1.88 × 10⁷ m/s</td></tr><tr><td>4 kV</td><td>3.75 × 10⁷ m/s</td></tr></table>

Four times the voltage, twice the speed.

Then, at U_B = 2 kV, you changed the deflecting voltage U_y. The upper plate was positive, and the beam went **up**:

<table><tr><th>U_y</th><th>Y</th></tr><tr><td>50 V</td><td>0.55 cm</td></tr><tr><td>100 V</td><td>1.09 cm</td></tr><tr><td>200 V</td><td>2.19 cm</td></tr></table>

Double the voltage, double the deflection. Finally you doubled U_B to 4 kV and left U_y = 200 V: the deflection fell from 2.19 cm to 1.09 cm, to half.`
  },
  why: {
    de: `**Beschleunigung.** Zwischen Kathode und Anode herrscht ein elektrisches Feld. Es zieht das negativ geladene Elektron zur positiven Anode und verrichtet dabei die Arbeit W = e · U_B. Wenn das Elektron (praktisch ruhend) startet und keine Energie verloren geht, wird diese Arbeit vollständig zu Bewegungsenergie: ½ · m · v² = e · U_B. Daraus folgt v ∝ √U_B. Vierfache Spannung bedeutet also nur doppelte Geschwindigkeit – genau das hast du gemessen. (Das gilt nichtrelativistisch, also für v ≪ c. Bei 4 kV ist v schon etwa c/8, die genaue Rechnung weicht aber um weniger als 1 % ab.)

**Ablenkung.** Zwischen den Platten wirkt auf das Elektron die Kraft F = e · E mit E = U_y / d. Sie zeigt entgegen der Feldrichtung, also zur positiven Platte, und steht senkrecht zur Flugrichtung. In Flugrichtung wirkt keine Kraft, dort bleibt die Geschwindigkeit gleich. Das Elektron bewegt sich wie ein waagerecht geworfener Ball: gleichförmig nach vorn, gleichmäßig beschleunigt zur Seite. Die Bahn zwischen den Platten ist deshalb eine **Parabel**. Hinter den Platten wirkt keine Kraft mehr, das Elektron fliegt **geradeaus** weiter – tangential zur Parabel, wie ein Stein, der eine Schleuder verlässt.

**Warum halbiert doppeltes U_B die Ablenkung?** Mit doppeltem U_B ist das Elektron nur √2-mal schneller. Es braucht also 1/√2 der Zeit zwischen den Platten. Die Querbeschleunigung bleibt gleich, die Ablenkung wächst aber mit dem **Quadrat** der Zeit: (1/√2)² = 1/2. Wer das nicht merkt, schätzt „nur 71 %“ – das wäre richtig, wenn die Ablenkung nur linear von der Zeit abhinge.

**Gewichtskraft?** Sie spielt keine Rolle: Die elektrische Kraft ist hier rund 10¹⁴-mal größer. Deshalb sieht der Strahl so „gerade“ aus, obwohl er bei jedem waagerechten Wurf nach unten fiele.`,
    zh: `**加速。** 阴极和阳极之间有电场。它把带负电的电子拉向带正电的阳极，同时做功 W = e · U_B。如果电子（近似）从静止出发、没有能量损失，这份功就全部变成动能：½ · m · v² = e · U_B。由此得 v ∝ √U_B。电压变为四倍，速度只变为两倍——这正是你测到的。（这是非相对论的结果，要求 v ≪ c。U_B = 4 kV 时 v 已约为 c/8，但精确计算的结果与此相差不到 1 %。）

**偏转。** 在两板之间，电子受到力 F = e · E，其中 E = U_y / d。力的方向与电场方向相反，即指向正极板，并且垂直于飞行方向。沿飞行方向没有力，速度保持不变。电子的运动就像水平抛出的球：向前匀速，向侧面匀加速。所以电子在两板之间的轨迹是一条**抛物线**。出了偏转板就不再有力，电子沿**直线**继续飞行——沿抛物线的切线方向，就像从投石索里飞出的石头。

**为什么 U_B 加倍，偏移反而减半？** U_B 加倍时，电子的速度只增大到 √2 倍，所以它在两板之间停留的时间变为 1/√2。侧向加速度不变，但偏移与时间的**平方**成正比：(1/√2)² = 1/2。如果偏移只与时间成线性关系，才会得到“只减小到 71 %”。

**重力呢？** 它不起作用：这里电场力大约是重力的 10¹⁴ 倍。所以电子束看起来那么“直”，尽管任何水平抛出的物体都会下落。`,
    en: `**Acceleration.** Between cathode and anode there is an electric field. It pulls the negatively charged electron towards the positive anode and does the work W = e · U_B on it. If the electron starts (practically) at rest and no energy is lost, this work becomes kinetic energy entirely: ½ · m · v² = e · U_B. From this v ∝ √U_B. Four times the voltage therefore means only twice the speed – exactly what you measured. (This is the non-relativistic result, valid for v ≪ c. At 4 kV v is already about c/8, but the exact calculation differs by less than 1 %.)

**Deflection.** Between the plates the force F = e · E acts on the electron, with E = U_y / d. It points against the field, that is towards the positive plate, and is at right angles to the direction of flight. Along the direction of flight there is no force, so the speed there stays the same. The electron moves like a ball thrown horizontally: uniformly forward, uniformly accelerated sideways. The path between the plates is therefore a **parabola**. Behind the plates no force acts any more, and the electron flies on in a **straight line** – along the tangent of the parabola, like a stone leaving a sling.

**Why does doubling U_B halve the deflection?** With double U_B the electron is only √2 times faster. So it spends 1/√2 of the time between the plates. The sideways acceleration stays the same, but the deflection grows with the **square** of the time: (1/√2)² = 1/2. If the deflection depended on the time only linearly, you would get "only 71 %".

**And the weight?** It plays no part: here the electric force is about 10¹⁴ times larger. That is why the beam looks so "straight", although any horizontally thrown object would fall.`
  },
  formula: {
    intro: {
      de: 'Aus Beschleunigung und Ablenkung ergeben sich zwei Gleichungen. Die erste liefert die Geschwindigkeit, die zweite die Ablenkung auf dem Schirm.',
      zh: '由加速和偏转可以得到两个公式。第一个给出速度，第二个给出屏上的偏移。',
      en: 'Acceleration and deflection give two equations. The first gives the speed, the second the deflection on the screen.'
    },
    eq: 'v = √(2 · e · U_B / m)     Y = U_y · L · (L/2 + s) / (2 · d · U_B)',
    read: {
      de: 'v ist die Wurzel aus 2 e U_B durch m. Y ist U_y mal L mal (L halbe plus s) durch 2 d U_B.',
      zh: 'v 等于 2 e U_B / m 的平方根。Y 等于 U_y 乘 L 乘（L/2 加 s），再除以 2 d U_B。',
      en: 'v is the square root of 2 e U_B over m. Y is U_y times L times (L over 2 plus s), all over 2 d U_B.'
    },
    symbols: [
      ['e', { de: 'Elementarladung, 1,6 · 10⁻¹⁹ C', zh: '基本电荷，1.6 × 10⁻¹⁹ C', en: 'elementary charge, 1.6 × 10⁻¹⁹ C' }],
      ['m', { de: 'Elektronenmasse, 9,1 · 10⁻³¹ kg', zh: '电子质量，9.1 × 10⁻³¹ kg', en: 'electron mass, 9.1 × 10⁻³¹ kg' }],
      ['U_B', { de: 'Beschleunigungsspannung in Volt (V)', zh: '加速电压，单位伏特（V）', en: 'accelerating voltage in volts (V)' }],
      ['U_y', { de: 'Ablenkspannung in Volt (V)', zh: '偏转电压，单位伏特（V）', en: 'deflecting voltage in volts (V)' }],
      ['L, d, s', { de: 'Plattenlänge L = 5 cm, Plattenabstand d = 2 cm, Abstand vom Plattenende bis zum Schirm s = 15 cm', zh: '板长 L = 5 cm，板间距 d = 2 cm，从偏转板末端到屏的距离 s = 15 cm', en: 'plate length L = 5 cm, plate distance d = 2 cm, distance from the end of the plates to the screen s = 15 cm' }],
      ['Y', { de: 'Ablenkung auf dem Schirm (hier in cm)', zh: '屏上的偏移（这里以 cm 为单位）', en: 'deflection on the screen (here in cm)' }]
    ],
    example: {
      de: `Nimm U_B = 2 kV und U_y = 100 V.

**1. Geschwindigkeit:** v = √(2 · 1,6 · 10⁻¹⁹ C · 2000 V / 9,1 · 10⁻³¹ kg) = **2,65 · 10⁷ m/s**.

**2. Zeit zwischen den Platten:** t = L / v = 0,05 m / (2,65 · 10⁷ m/s) = 1,9 · 10⁻⁹ s.

**3. Querbeschleunigung:** E = U_y / d = 100 V / 0,02 m = 5000 V/m, also a = e · E / m = **8,8 · 10¹⁴ m/s²**.

**4. Austritt aus den Platten:** Seitlich ist das Elektron dann 0,156 cm abgelenkt, seine Quergeschwindigkeit ist 1,7 · 10⁶ m/s. Das Verhältnis von Quer- zu Längsgeschwindigkeit ist 0,0625.

**5. Bis zum Schirm:** Auf den 15 cm fliegt es geradeaus und gewinnt noch 15 cm · 0,0625 = 0,9375 cm dazu. Insgesamt: Y = 0,156 cm + 0,9375 cm = 1,094 cm ≈ **1,09 cm** – der Wert aus dem Experiment. Die Formel liefert dasselbe in einem Schritt: Y = 100 V · 5 cm · 17,5 cm / (2 · 2 cm · 2000 V) = 1,09 cm.`,
      zh: `取 U_B = 2 kV，U_y = 100 V。

**1. 速度：** v = √(2 · 1.6 × 10⁻¹⁹ C · 2000 V / 9.1 × 10⁻³¹ kg) = **2.65 × 10⁷ m/s**。

**2. 在两板之间的时间：** t = L / v = 0.05 m / (2.65 × 10⁷ m/s) = 1.9 × 10⁻⁹ s。

**3. 侧向加速度：** E = U_y / d = 100 V / 0.02 m = 5000 V/m，所以 a = e · E / m = **8.8 × 10¹⁴ m/s²**。

**4. 离开偏转板时：** 电子此时侧向偏移了 0.156 cm，侧向速度为 1.7 × 10⁶ m/s。侧向速度与前进速度之比为 0.0625。

**5. 到屏上：** 在这 15 cm 里电子沿直线飞行，再多偏移 15 cm · 0.0625 = 0.9375 cm。总共：Y = 0.156 cm + 0.9375 cm = 1.094 cm ≈ **1.09 cm**——与实验值相同。用公式一步就能得到同样的结果：Y = 100 V · 5 cm · 17.5 cm / (2 · 2 cm · 2000 V) = 1.09 cm。`,
      en: `Take U_B = 2 kV and U_y = 100 V.

**1. Speed:** v = √(2 · 1.6 × 10⁻¹⁹ C · 2000 V / 9.1 × 10⁻³¹ kg) = **2.65 × 10⁷ m/s**.

**2. Time between the plates:** t = L / v = 0.05 m / (2.65 × 10⁷ m/s) = 1.9 × 10⁻⁹ s.

**3. Sideways acceleration:** E = U_y / d = 100 V / 0.02 m = 5000 V/m, so a = e · E / m = **8.8 × 10¹⁴ m/s²**.

**4. Leaving the plates:** the electron is then 0.156 cm off to the side, and its sideways speed is 1.7 × 10⁶ m/s. The ratio of sideways to forward speed is 0.0625.

**5. On to the screen:** over the 15 cm it flies straight and gains another 15 cm · 0.0625 = 0.9375 cm. Altogether: Y = 0.156 cm + 0.9375 cm = 1.094 cm ≈ **1.09 cm** – the value from the experiment. The formula gives the same in one step: Y = 100 V · 5 cm · 17.5 cm / (2 · 2 cm · 2000 V) = 1.09 cm.`
    },
    deeper: {
      de: 'In der Formel für Y kürzen sich Masse und Ladung heraus: Die Ablenkung hängt nur von der Geometrie und dem Verhältnis U_y / U_B ab. Darum lenkt dieselbe Röhre auch andere Teilchen (z. B. einfach geladene Ionen) gleich stark ab, wenn sie dieselbe Spannung durchlaufen haben. Um e/m zu bestimmen, braucht man deshalb noch ein zweites Feld – das Magnetfeld der nächsten Lektionen.',
      zh: 'Y 的公式里质量和电荷都约掉了：偏移只取决于几何尺寸和比值 U_y / U_B。因此，只要经过相同的加速电压，同一根管子对其他粒子（例如带一个元电荷的离子）的偏转也一样大。要测定比荷 e/m，就还需要第二个场——后面几节课的磁场。',
      en: 'In the formula for Y mass and charge cancel: the deflection depends only on the geometry and on the ratio U_y / U_B. So the same tube deflects other particles (e.g. singly charged ions) just as much, if they have passed through the same voltage. To find e/m you therefore need a second field – the magnetic field of the next lessons.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Elektron wird zur negativen Platte gezogen.“', zh: '“电子被拉向负极板。”', en: '"The electron is pulled towards the negative plate."' },
      fix: {
        de: 'Entgegengesetzte Ladungen ziehen sich an: Das negative Elektron geht zur **positiven** Platte, wie im Experiment. Die Kraft zeigt entgegen der Feldrichtung.',
        zh: '异种电荷相互吸引：带负电的电子偏向**正**极板，实验里也是这样。力的方向与电场方向相反。',
        en: 'Opposite charges attract: the negative electron goes to the **positive** plate, as in the experiment. The force points against the field.'
      }
    },
    {
      claim: { de: '„Doppelte Beschleunigungsspannung – doppelte Geschwindigkeit.“', zh: '“加速电压加倍，速度也加倍。”', en: '"Double the accelerating voltage – double the speed."' },
      fix: {
        de: 'Die Spannung bestimmt die **Energie**: e · U_B = ½ m v². Die Geschwindigkeit wächst nur mit der Wurzel: Doppelte Spannung ergibt das √2-Fache, erst die vierfache Spannung die doppelte Geschwindigkeit.',
        zh: '电压决定的是**能量**：e · U_B = ½ m v²。速度只按平方根增长：电压加倍，速度是原来的 √2 倍；电压变为四倍，速度才加倍。',
        en: 'The voltage fixes the **energy**: e · U_B = ½ m v². The speed grows only with the square root: double the voltage gives √2 times the speed, only four times the voltage gives double the speed.'
      }
    },
    {
      claim: { de: '„Schnellere Elektronen werden stärker abgelenkt.“', zh: '“速度越快的电子，偏转越大。”', en: '"Faster electrons are deflected more."' },
      fix: {
        de: 'Es ist umgekehrt: Schnelle Elektronen sind kürzer zwischen den Platten, die Kraft hat weniger Zeit zu wirken. Bei doppeltem U_B und gleichem U_y halbiert sich die Ablenkung.',
        zh: '恰恰相反：速度快的电子在两板之间停留的时间短，力作用的时间也短。U_B 加倍而 U_y 不变时，偏移减半。',
        en: 'It is the other way round: fast electrons spend less time between the plates, so the force has less time to act. With double U_B and the same U_y the deflection halves.'
      }
    },
    {
      claim: { de: '„Hinter den Platten läuft die Parabel einfach weiter.“', zh: '“出了偏转板，抛物线轨迹继续延伸。”', en: '"Behind the plates the parabola simply continues."' },
      fix: {
        de: 'Nur zwischen den Platten wirkt eine Kraft. Danach fliegt das Elektron geradeaus, in der Richtung, die es am Plattenende hatte. Deshalb steht in der Formel (L/2 + s): Die Gerade scheint aus der Plattenmitte zu kommen.',
        zh: '只有在两板之间才有力的作用。之后电子沿出板时的方向做直线运动。所以公式里是 (L/2 + s)：这条直线看起来像是从偏转板的中点发出的。',
        en: 'A force acts only between the plates. After that the electron flies straight, in the direction it had at the end of the plates. That is why the formula has (L/2 + s): the straight line seems to come from the middle of the plates.'
      }
    }
  ],
  life: {
    de: `**Oszilloskop:** In der klassischen Oszilloskop-Röhre lenken zwei Plattenpaare den Strahl waagerecht und senkrecht ab. Weil Y proportional zu U_y ist, zeigt der Leuchtfleck die Spannung direkt an.

**Fernseher und Computerbildschirm von früher:** Die Bildröhre arbeitete mit demselben Prinzip – Elektronenkanone, Strahl, Leuchtschirm. Der Strahl wurde dort allerdings meist mit Magnetspulen abgelenkt, nicht mit Platten.

**Röntgenröhre und Elektronenmikroskop:** In beiden werden Elektronen im Vakuum durch eine hohe Spannung beschleunigt, in der Röntgenröhre treffen sie dann auf ein Metall. Je höher die Spannung, desto größer die Energie – bei Spannungen von mehreren Zehn Kilovolt und mehr muss man zunehmend relativistisch rechnen.

**Die Einheit eV:** Teilchenphysiker geben Energien in Elektronenvolt an. Ein Elektron, das 1 V durchläuft, hat 1 eV.

In der nächsten Lektion, **Der Millikan-Versuch**, misst du mit einem elektrischen Feld, wie groß die Ladung eines Elektrons ist.`,
    zh: `**示波器：** 经典示波管里，两对偏转板分别使电子束水平和竖直偏转。因为 Y 与 U_y 成正比，光点直接显示电压的大小。

**以前的电视机和电脑显示器：** 显像管的原理相同——电子枪、电子束、荧光屏。不过那里的电子束多半是用磁场线圈而不是偏转板来偏转的。

**X 射线管和电子显微镜：** 两者都是在真空中用高电压加速电子；在 X 射线管里，电子随后打在金属上。电压越高，能量越大——电压达到几十 kV 以上时，就越来越需要用相对论来计算。

**单位 eV：** 粒子物理学家用电子伏特表示能量。一个电子经过 1 V 的电压，就获得 1 eV。

下一课**密立根实验**里，你会用电场测出一个电子的电荷有多大。`,
    en: `**Oscilloscope:** in the classic oscilloscope tube two pairs of plates deflect the beam horizontally and vertically. Because Y is proportional to U_y, the spot shows the voltage directly.

**Old television sets and computer monitors:** the picture tube worked on the same principle – electron gun, beam, fluorescent screen. There the beam was usually deflected by magnetic coils, not by plates.

**X-ray tube and electron microscope:** in both, electrons are accelerated in a vacuum by a high voltage; in the X-ray tube they then hit a metal. The higher the voltage, the greater the energy – at voltages of several tens of kV and more, relativistic calculation becomes increasingly necessary.

**The unit eV:** particle physicists give energies in electron volts. An electron that passes through 1 V has 1 eV.

In the next lesson, **The Millikan experiment**, you use an electric field to measure how large the charge of an electron is.`
  },
  quiz: [
    {
      q: { de: 'Elektronen starten in einer Röhre aus der Ruhe und werden mit U_B = 1 kV beschleunigt. Danach wird U_B auf 9 kV erhöht (alles andere gleich, nichtrelativistisch gerechnet). Um welchen Faktor wächst die Endgeschwindigkeit?', zh: '电子在管中从静止开始，被 U_B = 1 kV 加速。之后把 U_B 提高到 9 kV（其他条件相同，按非相对论计算）。末速度增大到原来的多少倍？', en: 'Electrons in a tube start at rest and are accelerated with U_B = 1 kV. Then U_B is raised to 9 kV (everything else the same, non-relativistic calculation). By what factor does the final speed grow?' },
      options: [
        { de: '3', zh: '3', en: '3' },
        { de: '9', zh: '9', en: '9' },
        { de: '81', zh: '81', en: '81' },
        { de: '1,5', zh: '1.5', en: '1.5' }
      ],
      answer: 0,
      explain: { de: 'v ∝ √U_B, also √9 = 3. Die Energie wächst auf das 9-Fache, die Geschwindigkeit nur auf das 3-Fache.', zh: 'v ∝ √U_B，所以是 √9 = 3。能量增大到 9 倍，速度只增大到 3 倍。', en: 'v ∝ √U_B, so √9 = 3. The energy grows 9-fold, the speed only 3-fold.' }
    },
    {
      q: { de: 'In der Röhre des Experiments (L = 5 cm, d = 2 cm, s = 15 cm) ist U_B = 1 kV. Welche Ablenkspannung U_y führt zu einer Ablenkung von Y = 1,09 cm auf dem Schirm?', zh: '在实验用的管子里（L = 5 cm，d = 2 cm，s = 15 cm）U_B = 1 kV。要使屏上的偏移为 Y = 1.09 cm，偏转电压 U_y 应为多少？', en: 'In the tube of the experiment (L = 5 cm, d = 2 cm, s = 15 cm) U_B = 1 kV. Which deflecting voltage U_y gives a deflection of Y = 1.09 cm on the screen?' },
      options: [
        { de: '50 V', zh: '50 V', en: '50 V' },
        { de: '100 V', zh: '100 V', en: '100 V' },
        { de: '200 V', zh: '200 V', en: '200 V' }
      ],
      answer: 0,
      explain: { de: 'Bei U_B = 2 kV gehört zu 100 V die Ablenkung 1,09 cm. Halbe Beschleunigungsspannung verdoppelt Y bei gleichem U_y; also genügt die halbe Ablenkspannung, 50 V.', zh: 'U_B = 2 kV 时，100 V 对应偏移 1.09 cm。加速电压减半，在 U_y 相同时 Y 加倍；所以只需一半的偏转电压，即 50 V。', en: 'At U_B = 2 kV, 100 V gives the deflection 1.09 cm. Halving the accelerating voltage doubles Y for the same U_y; so half the deflecting voltage, 50 V, is enough.' }
    },
    {
      q: { de: 'Ein Proton startet in einem Vakuum aus der Ruhe und wird durch eine Spannung von 100 V in Feldrichtung beschleunigt. Es hat die gleiche Ladung wie ein Elektron, aber mit entgegengesetztem Vorzeichen, und eine viel größere Masse. Was gilt für seine Bewegungsenergie im Vergleich zu der eines Elektrons, das ebenfalls von der Ruhe aus durch 100 V beschleunigt wurde?', zh: '一个质子在真空中从静止开始，被 100 V 的电压沿电场方向加速。它的电荷量与电子相同、符号相反，质量则大得多。与同样从静止开始被 100 V 加速的电子相比，它的动能怎样？', en: 'A proton starts at rest in a vacuum and is accelerated along the field by a voltage of 100 V. It has the same amount of charge as an electron, with opposite sign, and a much larger mass. How does its kinetic energy compare with that of an electron that was also accelerated from rest through 100 V?' },
      options: [
        { de: 'Gleich groß, 100 eV – aber das Proton ist viel langsamer.', zh: '一样大，都是 100 eV——但质子慢得多。', en: 'Equal, 100 eV – but the proton is much slower.' },
        { de: 'Größer, weil das Proton schwerer ist.', zh: '更大，因为质子更重。', en: 'Greater, because the proton is heavier.' },
        { de: 'Kleiner, weil das Proton langsamer ist.', zh: '更小，因为质子更慢。', en: 'Smaller, because the proton is slower.' }
      ],
      answer: 0,
      explain: { de: 'Die Energie ist W = e · U = 100 eV, unabhängig von der Masse. Weil ½ m v² gleich bleibt, ist ein schwereres Teilchen langsamer.', zh: '能量为 W = e · U = 100 eV，与质量无关。因为 ½ m v² 相同，质量大的粒子速度就小。', en: 'The energy is W = e · U = 100 eV, independent of the mass. Since ½ m v² is the same, a heavier particle is slower.' }
    }
  ],
  ledger: [
    { v: 1.88, calc: () => Math.sqrt(2 * 1.602176634e-19 * 1000 / 9.1093837e-31) / 1e7, note: 'v at 1 kV in 1e7 m/s' },
    { v: 3.75, calc: () => Math.sqrt(2 * 1.602176634e-19 * 4000 / 9.1093837e-31) / 1e7, note: 'v at 4 kV in 1e7 m/s' },
    { v: 0.55, calc: () => 50 * 5 * 17.5 / (4 * 2000), note: 'Y at 50 V, 2 kV (cm)' },
    { v: 1.09, calc: () => 100 * 5 * 17.5 / (4 * 2000), note: 'Y at 100 V, 2 kV (cm)' },
    { v: 2.19, calc: () => 200 * 5 * 17.5 / (4 * 2000), note: 'Y at 200 V, 2 kV (cm)' },
    { v: 1.09, calc: () => 200 * 5 * 17.5 / (4 * 4000), note: 'Y at 200 V, 4 kV (cm)' },
    { v: 2.65, calc: () => Math.sqrt(2 * 1.602176634e-19 * 2000 / 9.1093837e-31) / 1e7, note: 'v at 2 kV in 1e7 m/s' },
    { v: 1.9, calc: () => 0.05 / Math.sqrt(2 * 1.602176634e-19 * 2000 / 9.1093837e-31) * 1e9, note: 't in 1e-9 s' },
    { v: 5000, calc: () => 100 / 0.02, note: 'E in V/m' },
    { v: 8.8, calc: () => 1.602176634e-19 * 5000 / 9.1093837e-31 / 1e14, note: 'a in 1e14 m/s^2' },
    { v: 0.156, calc: () => 0.5 * (1.602176634e-19 * 5000 / 9.1093837e-31) * Math.pow(0.05 / Math.sqrt(2 * 1.602176634e-19 * 2000 / 9.1093837e-31), 2) * 100, note: 'sideways offset at plate end (cm)', approx: true },
    { v: 1.7, calc: () => (1.602176634e-19 * 5000 / 9.1093837e-31) * (0.05 / Math.sqrt(2 * 1.602176634e-19 * 2000 / 9.1093837e-31)) / 1e6, note: 'sideways speed in 1e6 m/s' },
    { v: 0.0625, calc: () => ((1.602176634e-19 * 5000 / 9.1093837e-31) * (0.05 / Math.sqrt(2 * 1.602176634e-19 * 2000 / 9.1093837e-31))) / Math.sqrt(2 * 1.602176634e-19 * 2000 / 9.1093837e-31), note: 'vy/vx' },
    { v: 0.9375, calc: () => 15 * 0.0625, note: 'extra deflection over s (cm)' },
    { v: 1.094, calc: () => 100 * 5 * 17.5 / (4 * 2000), note: 'Y unrounded (cm)', approx: true },
    { v: 17.5, calc: () => 5 / 2 + 15, note: 'L/2 + s (cm)' },
    { v: 0.02, calc: () => 2 / 100, note: 'd in m' },
    { v: 0.05, calc: () => 5 / 100, note: 'L in m' },
    { v: 71, calc: () => 100 / Math.SQRT2, approx: true, note: '1/sqrt2 in %' },
    { v: 2000, calc: () => 2 * 1000, note: '2 kV in V' },
    { v: 3, calc: () => Math.sqrt(9), note: 'quiz 1' },
    { v: 9, calc: () => 9000 / 1000, note: 'quiz 1: energy factor' }
  ]
});
