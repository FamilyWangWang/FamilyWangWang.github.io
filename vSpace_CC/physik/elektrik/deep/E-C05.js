/* E-C05 · Wissen: Elektromagnetische Induktion / 电磁感应 / Electromagnetic induction */
Lab.deep({
  id: 'E-C05',
  lead: {
    de: 'Ein Magnet kann eine Spannung erzeugen – aber nur, solange sich sein Magnetfeld in der [[spule]] **ändert**. Das nennt man [[induktion]]. Die [[induktionsspannung]] wächst mit der Änderungsgeschwindigkeit des Feldes und mit der [[windungszahl]]; ihre Richtung ist so, dass sie der Ursache entgegenwirkt ([[lenzsche_regel]]).',
    zh: '磁铁可以产生电压——但只有在[[spule]]中的磁场**发生变化**的时候。这叫做[[induktion]]。[[induktionsspannung]]随磁场变化的快慢和[[windungszahl]]而增大；它的方向总是阻碍引起它的原因（[[lenzsche_regel]]）。',
    en: 'A magnet can produce a voltage – but only while its magnetic field in the [[spule]] is **changing**. This is called [[induktion]]. The [[induktionsspannung]] grows with how fast the field changes and with the [[windungszahl]]; its direction is such that it opposes its cause ([[lenzsche_regel]]).'
  },
  seen: {
    de: `Auf dem Tisch lag eine Spule mit 600 Windungen, **ohne Batterie**, nur mit einem Spannungsmesser verbunden. Trotzdem hat der Zeiger ausgeschlagen – nämlich genau dann, wenn du den Magneten bewegt hast:

<ul><li>Beim Hineinschieben schlug der Zeiger nach einer Seite aus.</li><li>Lag der Magnet mindestens 1 Sekunde still in der Spule, zeigte der Zeiger **0** – obwohl der Magnet direkt daneben lag.</li><li>Beim Herausziehen schlug der Zeiger nach der **anderen** Seite aus.</li></ul>

Dann hast du gemessen. Der größte Ausschlag beim Hineinschieben des Nordpols:

<table><tr><th>Windungen N</th><th>Geschwindigkeit</th><th>größter Ausschlag</th></tr><tr><td>600</td><td>langsam</td><td>−3,2 mV</td></tr><tr><td>600</td><td>schnell</td><td>−6,4 mV</td></tr><tr><td>300</td><td>schnell</td><td>−3,2 mV</td></tr><tr><td>1200</td><td>schnell</td><td>−12,9 mV</td></tr></table>

Gleiche Spule, gleicher Magnet, gleicher Weg: Doppelt so schnell (0,5 statt 0,25 m/s) – doppelte Spannung. Gleiche Geschwindigkeit: Doppelt so viele Windungen – doppelte Spannung (300 → 600 → 1200 Windungen: 3,2 → 6,4 → 12,9 mV). Das Minuszeichen sagt nur, nach welcher Seite der Zeiger ausschlägt.

Zuletzt hast du den Magneten umgedreht: Mit dem Südpol vorn schlug der Zeiger beim Hineinschieben auf die andere Seite aus, nämlich +6,4 mV statt −6,4 mV.`,
    zh: `桌上放着一个 600 匝的线圈，**没有电池**，只接了一个电压表。可是指针还是偏转了——恰恰是在你移动磁铁的时候：

<ul><li>插入磁铁时，指针向一侧偏转。</li><li>磁铁静止在线圈里至少 1 秒时，指针指 **0**——尽管磁铁就在线圈里。</li><li>拔出磁铁时，指针向**另一侧**偏转。</li></ul>

然后你做了测量。N 极插入时的最大偏转：

<table><tr><th>匝数 N</th><th>速度</th><th>最大偏转</th></tr><tr><td>600</td><td>慢</td><td>−3.2 mV</td></tr><tr><td>600</td><td>快</td><td>−6.4 mV</td></tr><tr><td>300</td><td>快</td><td>−3.2 mV</td></tr><tr><td>1200</td><td>快</td><td>−12.9 mV</td></tr></table>

线圈、磁铁和路程相同：速度加倍（0.5 m/s 而不是 0.25 m/s）——电压加倍。速度相同：匝数加倍——电压也加倍（300 → 600 → 1200 匝：3.2 → 6.4 → 12.9 mV）。负号只表示指针偏向哪一侧。

最后你把磁铁调了头：S 极在前时，插入线圈，指针偏向另一侧，即 +6.4 mV，而不是 −6.4 mV。`,
    en: `On the bench lay a coil with 600 turns, **with no battery**, connected only to a voltmeter. Even so the needle swung – exactly when you moved the magnet:

<ul><li>While pushing the magnet in, the needle swung to one side.</li><li>When the magnet lay still in the coil for at least 1 second, the needle showed **0** – although the magnet was right there.</li><li>When pulling it out, the needle swung to the **other** side.</li></ul>

Then you measured. The largest reading when pushing the north pole in:

<table><tr><th>turns N</th><th>speed</th><th>largest reading</th></tr><tr><td>600</td><td>slow</td><td>−3.2 mV</td></tr><tr><td>600</td><td>fast</td><td>−6.4 mV</td></tr><tr><td>300</td><td>fast</td><td>−3.2 mV</td></tr><tr><td>1200</td><td>fast</td><td>−12.9 mV</td></tr></table>

Same coil, same magnet, same distance: twice as fast (0.5 instead of 0.25 m/s) – twice the voltage. Same speed: twice as many turns – twice the voltage (300 → 600 → 1200 turns: 3.2 → 6.4 → 12.9 mV). The minus sign only tells you which way the needle swings.

Finally you turned the magnet round: with the south pole in front, pushing in made the needle swing to the other side, +6.4 mV instead of −6.4 mV.`
  },
  why: {
    de: `Um eine Spule herum gibt es ein Magnetfeld. Wie viel davon durch die Spule hindurchgeht, beschreibt der [[magnetischer_fluss|magnetische Fluss]] Φ. Nähert sich der Magnet, geht immer mehr Fluss durch die Windungen; zieht man ihn weg, immer weniger. Nur diese **Änderung** des Flusses setzt die Ladungen im Draht in Bewegung. Ein ruhender Magnet erzeugt einen gleichbleibenden Fluss – und der bewirkt nichts, egal wie stark der Magnet ist.

Wie groß die Spannung ist, hängt davon ab, wie **schnell** sich der Fluss ändert. Schiebst du den Magneten auf demselben Weg doppelt so schnell hinein, ändert sich derselbe Fluss in der halben Zeit: doppelt so viel Spannung, aber nur halb so lange. Das Produkt aus Spannung und Zeit bleibt gleich. Die Fläche unter der U-t-Kurve ist deshalb bei langsamem und schnellem Hineinschieben gleich; im Modell des Labors (angenommener Fluss Φ₀ = 1 µWb durch eine Windung, wenn der Magnet in der Spulenmitte liegt) beträgt sie bei 600 Windungen etwa 0,6 mV·s.

Auch die Windungen spielen mit: Jede Windung wird vom gleichen Fluss durchsetzt und liefert ihre eigene kleine Spannung. Die Windungen sind hintereinandergeschaltet, ihre Spannungen addieren sich – wie bei Batterien in Reihe. Bei gleichem Fluss und gleicher Zeit heißt 4-fache Windungszahl 4-fache Spannung.

Die **Richtung** bekommst du aus der lenzschen Regel. Der Induktionsstrom (bei geschlossenem Stromkreis) erzeugt selbst ein Magnetfeld, und dieses wirkt gegen die Änderung. Schiebst du einen Nordpol hinein, wächst der Fluss – also entsteht am nahen Spulenende ebenfalls ein Nordpol, der abstößt. Ziehst du ihn heraus, nimmt der Fluss ab – am nahen Ende entsteht ein Südpol, der festhalten will. Das hat einen tiefen Grund: Würde die Spule den Magneten stattdessen heranziehen, hätte man ohne Arbeit immer mehr Energie. So aber gilt: Du musst beim Bewegen Arbeit verrichten, und diese Arbeit steckt später in der elektrischen Energie.`,
    zh: `线圈周围有磁场。有多少磁场穿过线圈，由[[magnetischer_fluss|磁通量]] Φ 来描述。磁铁靠近时，穿过线圈的磁通量越来越大；拉远时越来越小。只有磁通量的这种**变化**才会推动导线中的电荷运动。静止的磁铁产生恒定的磁通量——无论磁铁多强，都不会起作用。

电压有多大，取决于磁通量变化得有多**快**。你把磁铁沿同样的路程以两倍的速度插进去，同样的磁通量变化在一半的时间内完成：电压是原来的两倍，但只持续一半的时间。电压与时间的乘积不变。因此慢速和快速插入时，U-t 曲线下的面积是相同的；在实验室的模型中（假设磁铁位于线圈中心时，穿过一匝的磁通量为 Φ₀ = 1 µWb），600 匝时它大约是 0.6 mV·s。

匝数也有影响：每一匝都被同样的磁通量穿过，各自产生一小份电压。这些匝是串联的，电压相加——就像串联的电池。在磁通量和时间相同的情况下，匝数变成 4 倍，电压就变成 4 倍。

**方向**由楞次定律给出。（电路闭合时）感应电流自己也会产生磁场，而这个磁场阻碍变化。把 N 极插进去，磁通量增大——所以线圈靠近的一端同样出现 N 极，排斥磁铁。拔出时，磁通量减小——靠近的一端出现 S 极，想把磁铁留住。这背后有深刻的原因：如果线圈反而把磁铁拉进去，不做功就能得到越来越多的能量。实际情况是：移动磁铁时你必须做功，这些功后来就变成了电能。`,
    en: `There is a magnetic field around a coil. How much of it passes through the coil is described by the [[magnetischer_fluss|magnetic flux]] Φ. As the magnet approaches, more and more flux passes through the turns; pulling it away, less and less. Only this **change** of the flux sets the charges in the wire moving. A magnet at rest gives a constant flux – and that does nothing, however strong the magnet.

How large the voltage is depends on how **fast** the flux changes. Push the magnet in along the same path twice as fast, and the same flux change happens in half the time: twice the voltage, but only half as long. The product of voltage and time stays the same. So the area under the U-t curve is the same for slow and fast pushing; in the lab's model (an assumed flux Φ₀ = 1 µWb through one turn when the magnet is at the coil centre) it is about 0.6 mV·s for 600 turns.

The turns matter too: each turn is threaded by the same flux and delivers its own small voltage. The turns are connected in series, so their voltages add – like batteries in series. With the same flux and the same time, 4 times the turns means 4 times the voltage.

You get the **direction** from Lenz's law. The induced current (if the circuit is closed) creates a magnetic field of its own, and this field opposes the change. Push a north pole in, and the flux grows – so a north pole appears at the near end of the coil as well, and repels. Pull it out, and the flux falls – a south pole appears at the near end and tries to hold on. There is a deep reason: if the coil pulled the magnet in instead, you would get more and more energy without doing work. As it is, you must do work when moving the magnet, and this work later shows up as electrical energy.`
  },
  formula: {
    intro: {
      de: 'Das Induktionsgesetz fasst alles zusammen: Die (mittlere) Spannung ist die Änderung des Flusses pro Zeit, mal die Windungszahl.',
      zh: '法拉第电磁感应定律把一切概括在一起：（平均）电压等于磁通量每单位时间的变化，再乘以匝数。',
      en: 'The law of induction sums it all up: the (average) voltage is the change of flux per time, times the number of turns.'
    },
    eq: 'U = −N · ΔΦ / Δt',
    read: {
      de: 'U gleich minus N mal Delta Phi durch Delta t. Das Minuszeichen steht für die lenzsche Regel.',
      zh: 'U 等于负 N 乘以 ΔΦ 除以 Δt。负号代表楞次定律。',
      en: 'U equals minus N times delta phi over delta t. The minus sign stands for Lenz\'s law.'
    },
    symbols: [
      ['U', { de: 'Induktionsspannung in Volt (V); im Experiment in Millivolt (mV)', zh: '感应电压，单位伏特（V）；实验中用毫伏（mV）', en: 'induced voltage in volts (V); in the experiment in millivolts (mV)' }],
      ['N', { de: 'Windungszahl der Spule (ohne Einheit)', zh: '线圈匝数（无单位）', en: 'number of turns of the coil (no unit)' }],
      ['ΔΦ', { de: 'Änderung des magnetischen Flusses durch eine Windung in Weber (Wb), 1 Wb = 1 V·s', zh: '穿过一匝线圈的磁通量的变化，单位韦伯（Wb），1 Wb = 1 V·s', en: 'change of the magnetic flux through one turn in weber (Wb), 1 Wb = 1 V·s' }],
      ['Δt', { de: 'Zeit, in der sich der Fluss ändert, in Sekunden (s)', zh: '磁通量发生变化所用的时间，单位秒（s）', en: 'time in which the flux changes, in seconds (s)' }]
    ],
    example: {
      de: `Eine Spule mit 600 Windungen: Der Fluss durch eine Windung ändert sich um 1 µWb = 0,000 001 Wb. Das geschieht in 0,1 s (Zahlenbeispiel, nicht aus dem Experiment). Dann ist der Betrag der Spannung

|U| = 600 · 0,000 001 Wb / 0,1 s = 0,006 V = **6 mV**.

Geschieht dieselbe Änderung in 0,2 s, ist es nur **3 mV** – halbe Zeit, doppelte Spannung, genau wie bei langsamem und schnellem Hineinschieben.

Und die Windungen: Im Experiment gehörten zu 300 Windungen 3,2 mV. Bei 1200 Windungen, also der vierfachen Zahl, erwartest du etwa 4 · 3,2 mV = 12,8 mV. Der Zeiger zeigte 12,9 mV: Die Anzeige rundet, und genauer ist der Wert für 300 Windungen 3,22 mV.`,
      zh: `600 匝线圈：穿过一匝的磁通量变化 1 µWb = 0.000 001 Wb，用时 0.1 s（数值例子，不是实验中的数据）。那么电压的大小为

|U| = 600 · 0.000 001 Wb / 0.1 s = 0.006 V = **6 mV**。

如果同样的变化用了 0.2 s，就只有 **3 mV**——时间减半，电压加倍，和慢速、快速插入时一样。

再看匝数：实验中 300 匝对应 3.2 mV。1200 匝是 4 倍，所以大约为 4 · 3.2 mV = 12.8 mV。指针显示 12.9 mV：显示值是四舍五入的，更精确地说，300 匝时的值是 3.22 mV。`,
      en: `A coil with 600 turns: the flux through one turn changes by 1 µWb = 0.000 001 Wb. This happens in 0.1 s (a number example, not from the experiment). Then the size of the voltage is

|U| = 600 · 0.000 001 Wb / 0.1 s = 0.006 V = **6 mV**.

If the same change takes 0.2 s, it is only **3 mV** – half the time, twice the voltage, just like slow and fast pushing.

And the turns: in the experiment, 300 turns gave 3.2 mV. With 1200 turns, four times as many, you expect about 4 · 3.2 mV = 12.8 mV. The needle showed 12.9 mV: the display is rounded, and more exactly the value for 300 turns is 3.22 mV.`
    },
    deeper: {
      de: 'Die Spannung ist im Experiment nicht konstant, sondern eine Spannungsspitze: Am größten ist sie im Modell des Labors, wenn der Magnet etwa 2 cm vor der Spulenmitte ist, denn dort ändert sich der Fluss am schnellsten; danach sinkt sie wieder auf 0, weil der Magnet in der Mitte anhält. Das Δ in der Formel gilt daher für ein kurzes Zeitstück – die Kurve zeigt die Momentanwerte. Das Produkt N · ΔΦ über die ganze Bewegung ist die Fläche unter der Kurve.',
      zh: '实验中的电压并不是恒定的，而是一个电压尖峰：在实验室的模型中，磁铁在线圈中心前约 2 cm 处时电压最大，因为那里磁通量变化得最快；之后电压又降为 0，因为磁铁在中心停下。公式中的 Δ 因此针对一小段时间——曲线显示的是瞬时值。整个运动中的 N · ΔΦ 就是曲线下的面积。',
      en: 'In the experiment the voltage is not constant but a voltage spike: in the lab\'s model it is largest when the magnet is about 2 cm before the coil centre, because there the flux changes fastest; afterwards it falls back to 0 because the magnet stops at the centre. So the Δ in the formula refers to a short piece of time – the curve shows the instantaneous values. The product N · ΔΦ over the whole motion is the area under the curve.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein starker Magnet in der Spule erzeugt eine Spannung.“', zh: '“线圈里放一块强磁铁，就会产生电压。”', en: '"A strong magnet in the coil produces a voltage."' },
      fix: {
        de: 'Nicht der Magnet, sondern die **Änderung** des Feldes zählt. Liegt der Magnet still in der Spule, zeigt der Zeiger 0 – bei jedem Magneten, egal wie stark.',
        zh: '起作用的不是磁铁本身，而是磁场的**变化**。磁铁静止在线圈里时，指针指 0——无论磁铁多强。',
        en: 'It is not the magnet but the **change** of the field that counts. When the magnet lies still in the coil, the needle shows 0 – for any magnet, however strong.'
      }
    },
    {
      claim: { de: '„Beim Herausziehen entsteht keine Spannung, nur beim Hineinschieben.“', zh: '“只有插入时才有电压，拔出时没有。”', en: '"No voltage appears when pulling out, only when pushing in."' },
      fix: {
        de: 'Auch beim Herausziehen ändert sich der Fluss – er nimmt ab. Die Spannung hat dann die **umgekehrte** Richtung, der Zeiger schlägt zur anderen Seite aus.',
        zh: '拔出时磁通量同样在变化——在减小。这时电压的方向**相反**，指针偏向另一侧。',
        en: 'Pulling out also changes the flux – it decreases. The voltage then has the **opposite** direction and the needle swings to the other side.'
      }
    },
    {
      claim: { de: '„−6,4 mV ist weniger als −3,2 mV, also war der Ausschlag bei der schnellen Bewegung kleiner.“', zh: '“−6.4 mV 比 −3.2 mV 小，所以快速运动时的偏转更小。”', en: '"−6.4 mV is less than −3.2 mV, so the reading was smaller for the fast motion."' },
      fix: {
        de: 'Das Minuszeichen zeigt nur die Seite des Ausschlags. Die Größe ist der Betrag: 6,4 mV ist doppelt so viel wie 3,2 mV.',
        zh: '负号只表示偏转的一侧。大小看绝对值：6.4 mV 是 3.2 mV 的两倍。',
        en: 'The minus sign only shows the side of the swing. The size is the absolute value: 6.4 mV is twice 3.2 mV.'
      }
    },
    {
      claim: { de: '„Die Spule liefert Energie, ohne dass man etwas tun muss.“', zh: '“线圈不需要任何付出就能提供能量。”', en: '"The coil delivers energy without anybody having to do anything."' },
      fix: {
        de: 'Bei geschlossenem Stromkreis bremst der Induktionsstrom den Magneten (lenzsche Regel). Die elektrische Energie stammt aus der Arbeit, die du beim Bewegen verrichtest.',
        zh: '电路闭合时，感应电流会阻碍磁铁运动（楞次定律）。电能来自你移动磁铁时所做的功。',
        en: 'With a closed circuit the induced current brakes the magnet (Lenz\'s law). The electrical energy comes from the work you do when moving it.'
      }
    }
  ],
  life: {
    de: `**Dynamo:** Beim Fahrraddynamo dreht sich ein Magnet in der Nähe einer Spule. Der Fluss durch die Spule ändert sich dauernd, und es entsteht eine Spannung für das Licht. Dass das Treten schwerer wird, wenn der Dynamo Strom liefert, ist die lenzsche Regel im Alltag.

**Mikrofon:** Ein dynamisches Mikrofon hat eine Membran, an der eine kleine Spule im Magnetfeld hängt. Schwingt die Membran im Schall, wird in der Spule eine winzige Spannung induziert.

**Kraftwerke:** Fast jedes Kraftwerk – ob Kohle, Wasser oder Wind – dreht einen Magneten (oder eine Spule) und nutzt genau diese Induktion. Das ist das Thema der Lektion zum Generator.

Die **nächste Lektion** dreht den Spieß um: „Lautsprecher und Mikrofon: zwei Seiten derselben Physik“.`,
    zh: `**自行车发电机：** 自行车发电机里，磁铁在线圈附近转动。穿过线圈的磁通量不断变化，产生给车灯供电的电压。发电机输出电流时，踩起来会变得更费力——这就是日常生活中的楞次定律。

**话筒：** 动圈式话筒有一块膜片，膜片上连着一个处于磁场中的小线圈。膜片随声音振动时，线圈中就会感应出微小的电压。

**发电厂：** 几乎每座发电厂——无论是火电、水电还是风电——都在转动磁铁（或线圈），利用的正是这种感应。这是发电机一课的主题。

**下一课**反过来讲：“扬声器与麦克风：同一原理的两面”。`,
    en: `**Dynamo:** In a bicycle dynamo a magnet turns close to a coil. The flux through the coil keeps changing, and a voltage appears for the lamp. That pedalling gets harder when the dynamo delivers current is Lenz's law in everyday life.

**Microphone:** A dynamic microphone has a diaphragm with a small coil in a magnetic field attached to it. When the diaphragm vibrates in sound, a tiny voltage is induced in the coil.

**Power stations:** Almost every power station – coal, water or wind – turns a magnet (or a coil) and uses exactly this induction. That is the topic of the lesson on the generator.

The **next lesson** turns it around: "Loudspeaker and microphone: two sides of the same physics".`
  },
  quiz: [
    {
      q: { de: 'Ein Magnet liegt ruhig in einer Spule, die an einen Spannungsmesser angeschlossen ist. Was zeigt der Messer?', zh: '磁铁静止在线圈中，线圈接着电压表。电压表显示什么？', en: 'A magnet lies still in a coil connected to a voltmeter. What does the meter show?' },
      options: [
        { de: '0 V, denn das Feld ändert sich nicht.', zh: '0 V，因为磁场没有变化。', en: '0 V, because the field is not changing.' },
        { de: 'Eine kleine konstante Spannung.', zh: '一个很小的恒定电压。', en: 'A small constant voltage.' },
        { de: 'Eine Spannung, die mit der Zeit größer wird.', zh: '一个随时间增大的电压。', en: 'A voltage that grows over time.' }
      ],
      answer: 0,
      explain: { de: 'Ohne Änderung des Flusses wird keine Spannung induziert – das zeigte der Zeiger im Experiment.', zh: '磁通量不变，就不会感应出电压——实验中的指针就是这样显示的。', en: 'Without a change of flux no voltage is induced – the needle in the experiment showed this.' }
    },
    {
      q: { de: 'Eine Spule mit 300 Windungen liefert beim schnellen Hineinschieben 3,2 mV. Wie groß ist der größte Ausschlag mit 1200 Windungen, bei sonst gleichem Magneten und gleicher Geschwindigkeit?', zh: '300 匝的线圈在快速插入时得到 3.2 mV。在磁铁和速度相同的条件下，1200 匝时的最大偏转大约是多少？', en: 'A coil with 300 turns gives 3.2 mV when the magnet is pushed in fast. How large is the largest reading with 1200 turns, with the same magnet and the same speed?' },
      options: [
        { de: 'Etwa 12,8 mV', zh: '大约 12.8 mV', en: 'About 12.8 mV' },
        { de: 'Etwa 6,4 mV', zh: '大约 6.4 mV', en: 'About 6.4 mV' },
        { de: 'Etwa 0,8 mV', zh: '大约 0.8 mV', en: 'About 0.8 mV' },
        { de: 'Etwa 3,2 mV', zh: '大约 3.2 mV', en: 'About 3.2 mV' }
      ],
      answer: 0,
      explain: { de: 'Die Spannung ist proportional zur Windungszahl. 1200 sind das 4-Fache von 300, also 4 · 3,2 mV ≈ 12,8 mV.', zh: '电压与匝数成正比。1200 是 300 的 4 倍，所以 4 · 3.2 mV ≈ 12.8 mV。', en: 'The voltage is proportional to the number of turns. 1200 is 4 times 300, so 4 · 3.2 mV ≈ 12.8 mV.' }
    },
    {
      q: { de: 'Ein Nordpol wird aus einer geschlossenen Spule herausgezogen. Welcher Pol entsteht am nahen Spulenende, und wie wirkt er?', zh: '把 N 极从闭合线圈中拔出来。线圈靠近的一端出现什么磁极？它起什么作用？', en: 'A north pole is pulled out of a closed coil. Which pole appears at the near end of the coil, and what does it do?' },
      options: [
        { de: 'Ein Südpol – er zieht den Magneten an und hält ihn zurück.', zh: 'S 极——它吸引磁铁，阻止它离开。', en: 'A south pole – it attracts the magnet and holds it back.' },
        { de: 'Ein Nordpol – er stößt den Magneten ab und beschleunigt ihn.', zh: 'N 极——它排斥磁铁，使它加速。', en: 'A north pole – it repels the magnet and speeds it up.' },
        { de: 'Gar keiner.', zh: '没有磁极。', en: 'None at all.' }
      ],
      answer: 0,
      explain: { de: 'Der Fluss nimmt ab; nach der lenzschen Regel wirkt der Induktionsstrom dem entgegen. Der Südpol hält den herausgezogenen Nordpol fest.', zh: '磁通量在减小；根据楞次定律，感应电流阻碍这种变化。S 极留住被拔出的 N 极。', en: 'The flux decreases; by Lenz\'s law the induced current opposes this. The south pole holds on to the north pole being pulled out.' }
    }
  ],
  ledger: [
    { v: 3.2, calc: () => 300 * 1e-6 * (0.8586 / 0.04) * 0.5 * 1000, note: 'peak at 300 turns, fast (mV, 1 decimal)' },
    { v: 6.4, calc: () => 600 * 1e-6 * (0.8586 / 0.04) * 0.5 * 1000, note: 'peak at 600 turns, fast (mV)' },
    { v: 3.2, calc: () => 600 * 1e-6 * (0.8586 / 0.04) * 0.25 * 1000, note: 'peak at 600 turns, slow (mV)' },
    { v: 12.9, calc: () => 1200 * 1e-6 * (0.8586 / 0.04) * 0.5 * 1000, note: 'peak at 1200 turns, fast (mV)' },
    { v: 0.6, calc: () => 600 * 1e-6 * 1000, note: 'area under U-t curve at 600 turns (mV·s)' },
    { v: 6, calc: () => 600 * 1e-6 / 0.1 * 1000, note: 'example: 600 turns, 1 µWb in 0.1 s (mV)' },
    { v: 3, calc: () => 600 * 1e-6 / 0.2 * 1000, note: 'example: same change in 0.2 s (mV)' },
    { v: 0.006, calc: () => 600 * 1e-6 / 0.1, note: 'example in V' },
    { v: 0.000001, calc: () => 1e-6, note: '1 µWb in Wb' },
    { v: 12.8, calc: () => 4 * 3.2, note: '4 times 3.2 mV' },
    { v: 2, calc: () => 4 / 2, note: 'model: peak slope at x = a/2 = 2 cm before centre (a = 4 cm)' },
    { v: 3.22, calc: () => 300 * 1e-6 * (0.8586 / 0.04) * 0.5 * 1000, note: 'unrounded peak at 300 turns fast, 2 decimals' }
  ]
});
