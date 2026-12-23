/* E-D15 · Wissen: Drehstrom und das magnetische Drehfeld / 三相电与旋转磁场 / Three-phase current and the rotating magnetic field */
Lab.deep({
  id: 'E-D15',
  lead: {
    de: 'Drei Spulen, die im Winkel von 120° stehen und von drei gegeneinander verschobenen Wechselströmen durchflossen werden, erzeugen in der Mitte ein Magnetfeld, das sich dreht – ohne dass sich irgendein Teil bewegt. Dieses [[drehfeld]] hat immer die Stärke **1,5 B₀** und läuft einmal pro Periode herum.',
    zh: '三个以 120° 夹角排列的线圈，通入三个彼此错开的交流电，就会在中心产生一个转动的磁场——而没有任何部件在动。这个[[drehfeld]]的大小始终是 **1.5 B₀**，每个周期转一圈。',
    en: 'Three coils standing at 120° to one another, carrying three alternating currents shifted against each other, produce a magnetic field at the centre that turns – without any part moving. This [[drehfeld|rotating field]] always has the strength **1.5 B₀** and goes round once per period.'
  },
  seen: {
    de: `Das Stromnetz liefert [[drehstrom|Drehstrom]]: drei Wechselströme mit 50 Hz. Im Diagramm sind es drei Kosinuskurven, die um 120° gegeneinander verschoben sind. Die Phase φ = ωt läuft von 0° bis 360° und entspricht einer Periode, bei 50 Hz also 20 ms. Pro Millisekunde schreitet φ um 18° voran.

Jede der drei Spulen erzeugt in der Mitte ein Feld längs ihrer Achse, proportional zu ihrem Strom: B₀ · I. Ist der Strom negativ, zeigt das Feld entgegengesetzt. Der schwarze Pfeil ist die Vektorsumme der drei farbigen Pfeile.

Du hast die Phase einmal herumlaufen lassen. Die Anzeige nennt jeweils φ, die Stärke des Gesamtfeldes und seine Richtung. So könnte deine Tabelle aussehen:

<table><tr><th>φ</th><th>Strom 1</th><th>Strom 2</th><th>Strom 3</th><th>Gesamtfeld</th></tr><tr><td>0°</td><td>1,00</td><td>−0,50</td><td>−0,50</td><td>1,5 B₀ in Richtung 0°</td></tr><tr><td>30°</td><td>0,87</td><td>0,00</td><td>−0,87</td><td>1,5 B₀ in Richtung 30°</td></tr><tr><td>90°</td><td>0,00</td><td>0,87</td><td>−0,87</td><td>1,5 B₀ in Richtung 90°</td></tr><tr><td>180°</td><td>−1,00</td><td>0,50</td><td>0,50</td><td>1,5 B₀ in Richtung 180°</td></tr></table>

Die drei Ströme addieren sich in jeder Zeile zu null, trotzdem ist das Gesamtfeld nie null. Es hat immer die Stärke 1,5 B₀, und seine Richtung ist gleich der Phase φ.

Dann hast du die Anschlüsse 2 und 3 vertauscht: Das Feld lief andersherum. Zuletzt hast du auf eine einzige Spule umgeschaltet: Der Pfeil blieb auf einer Linie, wurde bei φ = 90° null und kehrte dann um.`,
    zh: `电网提供[[drehstrom]]：三个 50 Hz 的交流电。图表中是三条彼此相差 120° 的余弦曲线。相位 φ = ωt 从 0° 走到 360°，对应一个周期，在 50 Hz 时即 20 ms。每过 1 ms，φ 前进 18°。

三个线圈各自在中心产生沿其轴线方向的磁场，大小与电流成正比：B₀ · I。电流为负时，磁场方向相反。黑色箭头是三个彩色箭头的矢量和。

你让相位转了一整圈。显示区每次给出 φ、合磁场的大小和方向。你的表格大概是这样的：

<table><tr><th>φ</th><th>电流 1</th><th>电流 2</th><th>电流 3</th><th>合磁场</th></tr><tr><td>0°</td><td>1.00</td><td>−0.50</td><td>−0.50</td><td>1.5 B₀，方向 0°</td></tr><tr><td>30°</td><td>0.87</td><td>0.00</td><td>−0.87</td><td>1.5 B₀，方向 30°</td></tr><tr><td>90°</td><td>0.00</td><td>0.87</td><td>−0.87</td><td>1.5 B₀，方向 90°</td></tr><tr><td>180°</td><td>−1.00</td><td>0.50</td><td>0.50</td><td>1.5 B₀，方向 180°</td></tr></table>

每一行里三个电流之和都是零，但合磁场从不为零。它的大小始终是 1.5 B₀，方向就等于相位 φ。

接着你交换了第 2 和第 3 相的接线：磁场反向转动。最后你切换到只有一个线圈：箭头始终在一条直线上，在 φ = 90° 时为零，然后反向。`,
    en: `The power grid supplies [[drehstrom|three-phase current]]: three alternating currents at 50 Hz. In the diagram they are three cosine curves shifted by 120° against each other. The phase φ = ωt runs from 0° to 360° and stands for one period, which at 50 Hz is 20 ms. Every millisecond φ advances by 18°.

Each of the three coils produces a field at the centre along its axis, proportional to its current: B₀ · I. If the current is negative, the field points the opposite way. The black arrow is the vector sum of the three coloured arrows.

You let the phase run all the way round. The display gives φ, the strength of the total field and its direction each time. Your table could look like this:

<table><tr><th>φ</th><th>current 1</th><th>current 2</th><th>current 3</th><th>total field</th></tr><tr><td>0°</td><td>1.00</td><td>−0.50</td><td>−0.50</td><td>1.5 B₀ in direction 0°</td></tr><tr><td>30°</td><td>0.87</td><td>0.00</td><td>−0.87</td><td>1.5 B₀ in direction 30°</td></tr><tr><td>90°</td><td>0.00</td><td>0.87</td><td>−0.87</td><td>1.5 B₀ in direction 90°</td></tr><tr><td>180°</td><td>−1.00</td><td>0.50</td><td>0.50</td><td>1.5 B₀ in direction 180°</td></tr></table>

In every row the three currents add up to zero, yet the total field is never zero. It always has the strength 1.5 B₀, and its direction equals the phase φ.

Then you swapped connections 2 and 3: the field ran the other way. Finally you switched to a single coil: the arrow stayed on one line, became zero at φ = 90° and then reversed.`
  },
  why: {
    de: `Strom ist eine Zahl mit Vorzeichen, ein Magnetfeld dagegen ein Vektor mit Richtung. Dass die drei Ströme zusammen null ergeben, sagt nichts über die Summe der drei Felder: Die Spulen stehen in verschiedenen Richtungen, und jede Feldrichtung wird mit ihrem eigenen Strom gewichtet.

Anschaulich: Das Feld wird von Spule zu Spule weitergereicht wie ein Staffelstab. Weil die Spulen genau 120° auseinanderstehen und die Ströme genau 120° versetzt sind, geht die Übergabe glatt, ohne Schwankung der Stärke.

Das Drehfeld ist der Antrieb der Drehstrommotoren. Beim **Synchronmotor** stellt sich ein Magnet im Inneren auf das Feld ein und dreht sich im Gleichtakt mit. Beim **Asynchronmotor** besteht der Läufer aus Kupfer- oder Aluminiumstäben. Das umlaufende Feld induziert in ihnen Spannungen und damit Ströme, und das Feld übt auf diese Ströme Kräfte aus. Der Läufer wird mitgezogen, muss aber etwas langsamer laufen als das Feld: Liefe er genauso schnell, gäbe es keine Flussänderung und keine Induktion mehr.

Die Drehrichtung hängt von der Reihenfolge ab, in der die Maxima der Ströme an den Spulen nacheinander auftreten. Vertauscht man zwei Anschlüsse, kehrt sich diese Reihenfolge um, und das Feld dreht sich andersherum. Mit **einer** Spule bekommt man dagegen nur ein Wechselfeld auf einer festen Linie: Es lässt sich als Überlagerung von zwei gegenläufigen Drehfeldern halber Stärke verstehen, und ein ruhender Läufer erfährt zu keiner Seite eine bevorzugte Kraft.

Zur Spannung: Zwischen einem Außenleiter und dem Neutralleiter liegen 230 V. Zwischen zwei Außenleitern liegt die Differenz zweier um 120° verschobener Spannungen, und die ist um den Faktor √3 größer: etwa 400 V.`,
    zh: `电流是带符号的数，磁场却是有方向的矢量。三个电流之和为零，并不表示三个磁场之和为零：线圈指向不同的方向，每个方向的磁场由各自的电流加权。

形象地说：磁场像接力棒一样在线圈之间传递。因为线圈恰好相隔 120°、电流恰好错开 120°，交接平滑，大小不起伏。

旋转磁场是三相电动机的动力来源。在**同步电动机**里，内部的磁铁对准磁场，同步转动。在**异步电动机**里，转子由铜条或铝条构成。旋转磁场在其中感应出电压，进而产生电流，磁场对这些电流施加力。转子被带动，但必须比磁场转得稍慢：如果转得一样快，就不再有磁通变化，也就没有感应了。

转动方向取决于各线圈电流最大值依次出现的顺序。交换两根接线，这个顺序反过来，磁场就反向转动。只有**一个**线圈时，得到的只是固定直线上的交变磁场：它可以看成两个方向相反、强度各为一半的旋转磁场的叠加，静止的转子不会受到偏向某一侧的力。

关于电压：相线与零线之间为 230 V。两根相线之间是两个相差 120° 的电压之差，它大了 √3 倍：约 400 V。`,
    en: `Current is a number with a sign; a magnetic field is a vector with a direction. That the three currents add up to zero says nothing about the sum of the three fields: the coils point in different directions, and each field direction is weighted with its own current.

Picture it like this: the field is passed from coil to coil like a baton. Because the coils stand exactly 120° apart and the currents are shifted by exactly 120°, the hand-over is smooth and the strength does not fluctuate.

The rotating field drives three-phase motors. In a **synchronous motor** a magnet inside lines up with the field and turns in step with it. In an **induction motor** the rotor consists of copper or aluminium bars. The rotating field induces voltages in them and therefore currents, and the field exerts forces on these currents. The rotor is dragged along, but must run slightly slower than the field: if it ran just as fast, there would be no change of flux and no induction any more.

The direction of rotation depends on the order in which the maxima of the currents occur at the coils. Swapping two connections reverses this order, and the field turns the other way. With **one** coil you only get an alternating field on a fixed line: it can be seen as a superposition of two counter-rotating fields of half the strength, and a rotor at rest feels no preferred force to either side.

On voltage: between one phase conductor and the neutral there are 230 V. Between two phase conductors you get the difference of two voltages shifted by 120°, and that is larger by a factor √3: about 400 V.`
  },
  formula: {
    intro: {
      de: 'Das Ergebnis lässt sich nachrechnen. Spule k (k = 0, 1, 2) steht im Winkel k · 120° und führt den Strom I_k = cos(φ − k · 120°). Ihr Feld ist B₀ · I_k in Richtung ihrer Achse. Die Summe der x-Komponenten ist:',
      zh: '这个结果可以算出来。线圈 k（k = 0, 1, 2）位于 k · 120° 的方向，电流为 I_k = cos(φ − k · 120°)。它的磁场是 B₀ · I_k，沿其轴线方向。x 分量之和为：',
      en: 'The result can be calculated. Coil k (k = 0, 1, 2) stands at the angle k · 120° and carries the current I_k = cos(φ − k · 120°). Its field is B₀ · I_k along its axis. The sum of the x components is:'
    },
    eq: 'B_x = B₀ · Σ cos(φ − a) · cos(a) = 1,5 · B₀ · cos φ   (a = 0°, 120°, 240°);  entsprechend B_y = 1,5 · B₀ · sin φ',
    read: {
      de: 'Mit cos(φ − a) · cos a = ½ [cos φ + cos(φ − 2a)] liefert der erste Summand 3 · ½ cos φ, der zweite Summand summiert sich über die drei Winkel zu null. Entsprechend ergibt sich B_y = 1,5 B₀ sin φ. Betrag √(B_x² + B_y²) = 1,5 B₀, Richtung φ.',
      zh: '用 cos(φ − a) · cos a = ½ [cos φ + cos(φ − 2a)]，第一项给出 3 · ½ cos φ，第二项对三个角求和为零。同理 B_y = 1.5 B₀ sin φ。大小 √(B_x² + B_y²) = 1.5 B₀，方向为 φ。',
      en: 'With cos(φ − a) · cos a = ½ [cos φ + cos(φ − 2a)], the first term gives 3 · ½ cos φ, and the second term sums to zero over the three angles. Likewise B_y = 1.5 B₀ sin φ. Magnitude √(B_x² + B_y²) = 1.5 B₀, direction φ.'
    },
    symbols: [
      ['B₀', { de: 'Feld einer Spule bei dem Strom I = 1 (Einheit der Anzeige)', zh: '线圈在电流 I = 1 时产生的磁场（显示所用的单位）', en: 'field of one coil at the current I = 1 (unit of the display)' }],
      ['φ', { de: 'Phase φ = ωt in Grad; eine Periode = 360°', zh: '相位 φ = ωt，单位度；一个周期 = 360°', en: 'phase φ = ωt in degrees; one period = 360°' }],
      ['a', { de: 'Winkel der Spulenachse: 0°, 120°, 240°', zh: '线圈轴线的方向角：0°、120°、240°', en: 'angle of the coil axis: 0°, 120°, 240°' }],
      ['I_k', { de: 'Strom in Spule k, auf den Höchstwert 1 bezogen', zh: '线圈 k 中的电流，以最大值 1 为单位', en: 'current in coil k, in units of the maximum 1' }]
    ],
    example: {
      de: `Bei φ = 30°: I₁ = cos 30° = 0,87, I₂ = cos(−90°) = 0, I₃ = cos(−210°) = −0,87. Spule 3 steht bei 240°; ein negativer Strom darin wirkt wie ein positiver bei 240° − 180° = 60°. Also: 0,87 B₀ in Richtung 0° plus 0,87 B₀ in Richtung 60°. Das ergibt B_x = 1,30 B₀ und B_y = 0,75 B₀, der Betrag ist **1,5 B₀**, die Richtung **30°** – genau wie die Anzeige.

Die Drehzahl: Bei 50 Hz dreht sich das Feld der drei Spulen (ein Polpaar) 50-mal pro Sekunde, also 50 · 60 = **3000** Umdrehungen pro Minute.

Spannung zwischen zwei Außenleitern: 230 V · √3 ≈ **398 V**, gerundet 400 V.`,
      zh: `φ = 30° 时：I₁ = cos 30° = 0.87，I₂ = cos(−90°) = 0，I₃ = cos(−210°) = −0.87。线圈 3 位于 240°；其中的负电流相当于在 240° − 180° = 60° 方向上的正电流。于是：沿 0° 方向 0.87 B₀，加上沿 60° 方向 0.87 B₀。得到 B_x = 1.30 B₀，B_y = 0.75 B₀，大小为 **1.5 B₀**，方向 **30°**——和显示一致。

转速：50 Hz 时，三个线圈（一对磁极）的磁场每秒转 50 圈，即 50 · 60 = **3000** 转每分钟。

两根相线之间的电压：230 V · √3 ≈ **398 V**，取整为 400 V。`,
      en: `At φ = 30°: I₁ = cos 30° = 0.87, I₂ = cos(−90°) = 0, I₃ = cos(−210°) = −0.87. Coil 3 stands at 240°; a negative current in it acts like a positive one at 240° − 180° = 60°. So: 0.87 B₀ in direction 0° plus 0.87 B₀ in direction 60°. This gives B_x = 1.30 B₀ and B_y = 0.75 B₀, the magnitude is **1.5 B₀**, the direction **30°** – exactly as the display shows.

The speed: at 50 Hz the field of the three coils (one pole pair) turns 50 times a second, i.e. 50 · 60 = **3000** turns per minute.

Voltage between two phase conductors: 230 V · √3 ≈ **398 V**, rounded 400 V.`
    },
    deeper: {
      de: 'Warum √3? Zwei Spannungen gleicher Höhe U, um 120° verschoben, haben die Differenz mit Betrag 2 · U · sin(60°) = √3 · U. Das gilt für die Effektivwerte genauso wie für die Scheitelwerte. Im Zeigerbild bilden die drei Außenleiterspannungen ein gleichseitiges Dreieck der Seitenlänge √3 · U.',
      zh: '为什么是 √3？两个大小同为 U、相差 120° 的电压，其差的大小为 2 · U · sin(60°) = √3 · U。这对有效值和峰值同样成立。在相量图中，三个线电压构成边长为 √3 · U 的等边三角形。',
      en: 'Why √3? Two voltages of equal size U, shifted by 120°, have a difference of magnitude 2 · U · sin(60°) = √3 · U. This holds for rms values just as for peak values. In a phasor diagram the three line-to-line voltages form an equilateral triangle of side √3 · U.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die drei Ströme geben zusammen null, also muss auch das Feld null sein.“', zh: '“三个电流之和为零，所以磁场也必须为零。”', en: '"The three currents add up to zero, so the field must be zero too."' },
      fix: {
        de: 'Ströme sind vorzeichenbehaftete Zahlen, Felder sind Vektoren. Jede Spule zeigt in eine andere Richtung, deshalb addieren sich die Felder nicht wie die Ströme. Das Ergebnis ist 1,5 B₀.',
        zh: '电流是带符号的数，磁场是矢量。每个线圈指向不同方向，所以磁场的相加方式与电流不同。结果是 1.5 B₀。',
        en: 'Currents are signed numbers, fields are vectors. Each coil points in a different direction, so the fields do not add like the currents. The result is 1.5 B₀.'
      }
    },
    {
      claim: { de: '„Das Drehfeld dreht sich, weil sich mechanisch etwas dreht.“', zh: '“旋转磁场转动，是因为有东西在机械转动。”', en: '"The rotating field turns because something is mechanically turning."' },
      fix: {
        de: 'Nichts bewegt sich: Die Spulen stehen fest. Nur die Stärken der drei Teilfelder ändern sich im Takt der Ströme, und ihre Vektorsumme zeigt nacheinander in alle Richtungen.',
        zh: '没有任何东西在动：线圈是固定的。只是三个分磁场的强弱随电流变化，它们的矢量和依次指向各个方向。',
        en: 'Nothing moves: the coils stand still. Only the strengths of the three partial fields change with the currents, and their vector sum points in all directions in turn.'
      }
    },
    {
      claim: { de: '„Eine einzige Spule mit Wechselstrom macht auch ein Drehfeld, nur schwächer.“', zh: '“单个线圈通交流电也产生旋转磁场，只是弱一些。”', en: '"A single coil with alternating current also makes a rotating field, only weaker."' },
      fix: {
        de: 'Das Feld zeigt immer längs der Achse, wird bei 90° null und kehrt dann um. Es ist ein Wechselfeld ohne Drehsinn. Daher laufen einphasige Motoren nicht von selbst an und brauchen eine Hilfsphase.',
        zh: '磁场始终沿轴线方向，在 90° 时为零，然后反向。它是没有转向的交变磁场。所以单相电动机不能自行启动，需要辅助相。',
        en: 'The field always points along the axis, becomes zero at 90° and then reverses. It is an alternating field with no sense of rotation. That is why single-phase motors do not start by themselves and need an auxiliary phase.'
      }
    },
    {
      claim: { de: '„Beim Asynchronmotor dreht sich der Läufer genauso schnell wie das Feld.“', zh: '“异步电动机的转子和磁场转得一样快。”', en: '"In an induction motor the rotor turns exactly as fast as the field."' },
      fix: {
        de: 'Dann wäre der Läufer relativ zum Feld in Ruhe, es würde nichts induziert, und es gäbe kein Drehmoment. Er läuft etwas langsamer. Nur der Synchronmotor läuft im Gleichtakt.',
        zh: '那样转子相对于磁场就是静止的，不会产生感应，也就没有转矩。它转得稍慢一些。只有同步电动机与磁场同步。',
        en: 'Then the rotor would be at rest relative to the field, nothing would be induced and there would be no torque. It runs slightly slower. Only the synchronous motor runs in step.'
      }
    }
  ],
  life: {
    de: `**Das Netz:** Ein Haushalt hängt meist an drei Außenleitern und dem Neutralleiter. Steckdosen nutzen davon einen Außenleiter und den Neutralleiter (230 V). Ein Drehstromherd oder die Wallbox für ein Elektroauto nutzt oft alle drei Außenleiter (400 V zwischen je zwei von ihnen). Sind die drei Lasten gleich, ist der Strom im Neutralleiter null.

**Motoren:** Aufzüge, Pumpen, Werkzeugmaschinen und Bahnantriebe laufen häufig mit Drehstrom-Asynchronmotoren. Sie sind robust, brauchen keine Bürsten und laufen von selbst an. Zum Umkehren der Drehrichtung vertauscht der Elektriker zwei Außenleiter, genau wie im Experiment.

**Kraftwerke:** Der Generator im Kraftwerk ist die Umkehrung: Ein rotierender Magnet induziert in drei um 120° versetzten Wicklungen die drei Spannungen.

**Einphasig:** Ein Kondensatormotor am Haushaltsnetz besitzt eine zweite Wicklung, deren Strom über einen Kondensator zeitlich versetzt wird. Das erzeugt ein Feld, das zumindest ein Stück weit dreht.

Als Nächstes folgt die Lektion „Der Hall-Effekt“: Auch dort wirkt ein Magnetfeld auf bewegte Ladungen, doch in einem Leiterstreifen.`,
    zh: `**电网：** 一户人家通常接到三根相线和一根零线。普通插座用其中一根相线和零线（230 V）。三相电炉灶或电动汽车的充电盒常常用全部三根相线（任意两根之间 400 V）。三个负载相同时，零线中的电流为零。

**电动机：** 电梯、水泵、机床和轨道交通常用三相异步电动机。它们结实，不需要电刷，能自行启动。电工要使其反转，就交换两根相线，和实验里一样。

**发电厂：** 发电厂里的发电机正好相反：旋转的磁铁在三个相隔 120° 的绕组里感应出三个电压。

**单相：** 接在家用电网上的电容运转电动机有第二个绕组，其电流经电容器在时间上错开。这样产生的磁场至少能在一定程度上旋转。

下一课是“霍尔效应”：那里同样是磁场作用于运动的电荷，不过是在一条导体薄片中。`,
    en: `**The grid:** A household is usually connected to three phase conductors and the neutral. Sockets use one phase conductor and the neutral (230 V). A three-phase cooker or the wallbox of an electric car often uses all three phase conductors (400 V between any two of them). If the three loads are equal, the current in the neutral is zero.

**Motors:** Lifts, pumps, machine tools and railway drives often run on three-phase induction motors. They are rugged, need no brushes and start by themselves. To reverse the direction of rotation, the electrician swaps two phase conductors, just as in the experiment.

**Power stations:** The generator in a power station is the reverse: a rotating magnet induces the three voltages in three windings 120° apart.

**Single-phase:** A capacitor motor on household mains has a second winding whose current is shifted in time by a capacitor. This produces a field that at least turns to some extent.

The next lesson is "The Hall effect": there too a magnetic field acts on moving charges, but in a strip of conductor.`
  },
  quiz: [
    {
      q: { de: 'Drei Spulen im Winkel von 120° führen die drei Ströme eines Drehstromnetzes. Wie stark ist das Gesamtfeld in der Mitte, wenn jede Spule bei dem Strom 1 das Feld B₀ erzeugt?', zh: '三个以 120° 夹角排列的线圈通入三相电流。若每个线圈在电流为 1 时产生磁场 B₀，中心的合磁场有多强？', en: 'Three coils at 120° carry the three currents of a three-phase supply. How strong is the total field at the centre if each coil produces the field B₀ at the current 1?' },
      options: [
        { de: '1,5 B₀ zu jedem Zeitpunkt', zh: '任何时刻都是 1.5 B₀', en: '1.5 B₀ at every moment' },
        { de: '3 B₀ zu jedem Zeitpunkt', zh: '任何时刻都是 3 B₀', en: '3 B₀ at every moment' },
        { de: '0, weil die Ströme null ergeben', zh: '0，因为电流之和为零', en: '0, because the currents add up to zero' },
        { de: 'Sie schwankt zwischen 0 und 1,5 B₀', zh: '在 0 与 1.5 B₀ 之间变化', en: 'It varies between 0 and 1.5 B₀' }
      ],
      answer: 0,
      explain: { de: 'Die Vektorsumme hat konstant den Betrag 1,5 B₀. Nur die Richtung ändert sich: Sie folgt der Phase φ.', zh: '矢量和的大小恒为 1.5 B₀，只有方向在变：它跟随相位 φ。', en: 'The vector sum has the constant magnitude 1.5 B₀. Only the direction changes: it follows the phase φ.' }
    },
    {
      q: { de: 'Bei einem Drehstrommotor mit einem Polpaar am 50-Hz-Netz werden zwei der drei Zuleitungen vertauscht. Was ändert sich am Drehfeld?', zh: '在 50 Hz 电网上，一台只有一对磁极的三相电动机，其三根接线中的两根被互换。旋转磁场有什么变化？', en: 'On a 50 Hz supply, two of the three leads of a three-phase motor with one pole pair are swapped. What changes about the rotating field?' },
      options: [
        { de: 'Die Drehrichtung des Feldes kehrt sich um, seine Drehzahl bleibt 3000 pro Minute.', zh: '磁场转向反过来，转速仍为每分钟 3000 圈。', en: 'The direction of rotation of the field reverses, its speed stays 3000 per minute.' },
        { de: 'Das Feld bleibt stehen.', zh: '磁场停止不动。', en: 'The field stands still.' },
        { de: 'Die Drehzahl halbiert sich.', zh: '转速减半。', en: 'The speed is halved.' },
        { de: 'Es ändert sich nichts.', zh: '什么都不变。', en: 'Nothing changes.' }
      ],
      answer: 0,
      explain: { de: 'Die Reihenfolge der Strommaxima kehrt sich um, also dreht das Feld andersherum. Frequenz und Betrag bleiben gleich.', zh: '电流最大值出现的顺序反过来，所以磁场反向转动。频率和大小不变。', en: 'The order of the current maxima reverses, so the field turns the other way. Frequency and magnitude stay the same.' }
    },
    {
      q: { de: 'Warum läuft ein Asynchronmotor im Betrieb etwas langsamer als das Drehfeld?', zh: '异步电动机运行时为什么比旋转磁场转得稍慢？', en: 'Why does an induction motor in operation run slightly slower than the rotating field?' },
      options: [
        { de: 'Nur bei einem Geschwindigkeitsunterschied wird im Läufer Spannung induziert, die das Drehmoment erzeugt.', zh: '只有存在转速差，转子中才会感应出电压，产生转矩。', en: 'Only with a speed difference is a voltage induced in the rotor, which creates the torque.' },
        { de: 'Weil die Reibung das Drehfeld bremst.', zh: '因为摩擦使旋转磁场减慢。', en: 'Because friction slows the rotating field.' },
        { de: 'Weil das Drehfeld nach einer Weile schwächer wird.', zh: '因为旋转磁场过一会儿会变弱。', en: 'Because the rotating field gets weaker after a while.' }
      ],
      answer: 0,
      explain: { de: 'Das Feld läuft mit konstanter Drehzahl um. Bei gleicher Drehzahl sähe der Läufer ein ruhendes Feld, es gäbe keine Induktion und kein Drehmoment.', zh: '磁场以恒定转速转动。若转速相同，转子看到的是静止的磁场，没有感应，也没有转矩。', en: 'The field turns at constant speed. At the same speed the rotor would see a field at rest, with no induction and no torque.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 1000 / 50, note: 'period at 50 Hz in ms' },
    { v: 18, calc: () => 360 / 20, note: 'phase advance per ms in degrees' },
    { v: 1.5, calc: () => 1.5, note: 'field magnitude in B0 (sim bSum)' },
    { v: 0.87, calc: () => Math.cos(30 * Math.PI / 180), approx: true, note: 'cos 30°' },
    { v: 0.5, calc: () => -Math.cos(120 * Math.PI / 180), note: 'cos 120° magnitude' },
    { v: 0, calc: () => Math.cos(-90 * Math.PI / 180), approx: true, note: 'I2 at 30°' },
    { v: 60, calc: () => 240 - 180, note: 'direction of reversed coil 3' },
    { v: 1.3, calc: () => 0.866 + 0.866 * 0.5, approx: true, note: 'Bx at 30°' },
    { v: 0.75, calc: () => 0.866 * Math.sin(60 * Math.PI / 180), approx: true, note: 'By at 30°' },
    { v: 3000, calc: () => 50 * 60, note: 'turns per minute at 50 Hz' },
    { v: 398, calc: () => 230 * Math.sqrt(3), approx: true, note: '230 V times sqrt 3' },
    { v: 400, calc: () => 230 * Math.sqrt(3), approx: true, note: 'rounded line voltage' },
    { v: 2, calc: () => 2, note: 'sin 60° factor' }
  ]
});
