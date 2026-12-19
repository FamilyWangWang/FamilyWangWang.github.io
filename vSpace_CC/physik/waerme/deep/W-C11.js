/* W-C11 · Wissen: Der Viertaktmotor / 四冲程发动机 / The four-stroke engine */
Lab.deep({
  id: 'W-C11',
  lead: {
    de: 'Im Zylinder eines Benzinmotors läuft immer derselbe Kreislauf aus vier Takten ab: Ansaugen, Verdichten, Arbeiten, Ausstoßen. Dafür dreht sich die Kurbelwelle zweimal (720°). Nur im dritten Takt, nach der Zündung, wird [[innere_energie|innere Energie]] der heißen Gase in [[bewegungsenergie|Bewegungsenergie]] umgewandelt.',
    zh: '汽油发动机的气缸里，总是重复同一个由四个冲程组成的循环：吸气、压缩、做功、排气。完成一个循环，曲轴要转两圈（720°）。只有第三个冲程，也就是点火之后，高温气体的[[innere_energie]]才转化为[[bewegungsenergie]]。',
    en: 'In the cylinder of a petrol engine the same cycle of four strokes runs again and again: intake, compression, power, exhaust. For this the crankshaft turns twice (720°). Only in the third stroke, after ignition, is the [[innere_energie|internal energy]] of the hot gases turned into [[bewegungsenergie|kinetic energy]].'
  },
  seen: {
    de: `Am Anfang stand die Kurbelwelle auf 0°. Mit dem Regler „Kurbelwinkel“ hast du sie in 30°-Schritten bis 720° gedreht. Im Diagramm wandert ein Punkt auf einer Kurve: Sie zeigt das **Volumen im Zylinder** – es schwankt zwischen 50 cm³ (Kolben ganz oben) und 550 cm³ (Kolben ganz unten). Die Anzeige nennt dir dazu den Takt und sagt, welche Ventile offen sind.

Deine Vorhersage: Vier Takte dauern **zwei** Umdrehungen. Jeder Takt ist ein halber Umlauf, also 180°, und 4 · 180° = 720°.

<table><tr><th>Kurbelwinkel</th><th>Takt</th><th>Ventile</th><th>Volumen</th></tr><tr><td>0°</td><td>1. Ansaugen</td><td>Einlass offen</td><td>50 cm³</td></tr><tr><td>90°</td><td>1. Ansaugen</td><td>Einlass offen</td><td>300 cm³</td></tr><tr><td>180°</td><td>2. Verdichten</td><td>beide zu</td><td>550 cm³</td></tr><tr><td>270°</td><td>2. Verdichten</td><td>beide zu</td><td>300 cm³</td></tr><tr><td>360°</td><td>3. Arbeiten</td><td>beide zu</td><td>50 cm³ (Zündung!)</td></tr><tr><td>450°</td><td>3. Arbeiten</td><td>beide zu</td><td>300 cm³</td></tr><tr><td>540°</td><td>4. Ausstoßen</td><td>Auslass offen</td><td>550 cm³</td></tr><tr><td>630°</td><td>4. Ausstoßen</td><td>Auslass offen</td><td>300 cm³</td></tr></table>

Bei **360°** zündet die Zündkerze: Der Kolben steht ganz oben (oberer Totpunkt), das Gemisch ist auf 50 cm³ zusammengedrückt – ein Elftel des größten Volumens von 550 cm³. Danach, zwischen 360° und 540°, sind beide Ventile zu, aber der Kolben geht nach unten: Das Volumen wächst. Im Takt davor (180° bis 360°) sind die Ventile auch zu, doch der Kolben geht nach oben.`,
    zh: `一开始曲轴在 0°。你用“曲轴转角”滑块，以 30° 为一步把它转到 720°。图中有一个点沿曲线移动：曲线表示**气缸容积**——它在 50 cm³（活塞在最高处）和 550 cm³（活塞在最低处）之间变化。读数栏还会告诉你当前是哪个冲程，以及哪些气门是开的。

你的预测：四个冲程用去**两**圈。每个冲程是半圈，即 180°，4 · 180° = 720°。

<table><tr><th>曲轴转角</th><th>冲程</th><th>气门</th><th>容积</th></tr><tr><td>0°</td><td>1. 吸气</td><td>进气门开</td><td>50 cm³</td></tr><tr><td>90°</td><td>1. 吸气</td><td>进气门开</td><td>300 cm³</td></tr><tr><td>180°</td><td>2. 压缩</td><td>都关</td><td>550 cm³</td></tr><tr><td>270°</td><td>2. 压缩</td><td>都关</td><td>300 cm³</td></tr><tr><td>360°</td><td>3. 做功</td><td>都关</td><td>50 cm³（点火！）</td></tr><tr><td>450°</td><td>3. 做功</td><td>都关</td><td>300 cm³</td></tr><tr><td>540°</td><td>4. 排气</td><td>排气门开</td><td>550 cm³</td></tr><tr><td>630°</td><td>4. 排气</td><td>排气门开</td><td>300 cm³</td></tr></table>

在 **360°** 火花塞点火：活塞在最高处（上止点），混合气被压缩到 50 cm³——是最大容积 550 cm³ 的十一分之一。之后在 360° 到 540° 之间，两个气门都关着，但活塞向下运动：容积变大。再往前一个冲程（180° 到 360°）气门也是关的，可是活塞向上运动。`,
    en: `At the start the crankshaft stood at 0°. With the "Crank angle" slider you turned it in steps of 30° up to 720°. In the diagram a dot moves along a curve: it shows the **volume in the cylinder** – it swings between 50 cm³ (piston right at the top) and 550 cm³ (piston right at the bottom). The readout also tells you the stroke and which valves are open.

Your prediction: four strokes take **two** turns. Each stroke is half a turn, 180°, and 4 · 180° = 720°.

<table><tr><th>Crank angle</th><th>Stroke</th><th>Valves</th><th>Volume</th></tr><tr><td>0°</td><td>1. Intake</td><td>inlet open</td><td>50 cm³</td></tr><tr><td>90°</td><td>1. Intake</td><td>inlet open</td><td>300 cm³</td></tr><tr><td>180°</td><td>2. Compression</td><td>both closed</td><td>550 cm³</td></tr><tr><td>270°</td><td>2. Compression</td><td>both closed</td><td>300 cm³</td></tr><tr><td>360°</td><td>3. Power</td><td>both closed</td><td>50 cm³ (ignition!)</td></tr><tr><td>450°</td><td>3. Power</td><td>both closed</td><td>300 cm³</td></tr><tr><td>540°</td><td>4. Exhaust</td><td>outlet open</td><td>550 cm³</td></tr><tr><td>630°</td><td>4. Exhaust</td><td>outlet open</td><td>300 cm³</td></tr></table>

At **360°** the spark plug ignites: the piston is right at the top (top dead centre), the mixture is squeezed to 50 cm³ – one eleventh of the largest volume of 550 cm³. After that, between 360° and 540°, both valves are closed but the piston goes down: the volume grows. In the stroke before (180° to 360°) the valves are closed too, but the piston goes up.`
  },
  why: {
    de: `Warum vier Takte? Der Motor muss das Gemisch erst hereinholen, dann verdichten, verbrennen lassen und zuletzt die Abgase wieder loswerden. Jeder dieser Schritte braucht einen Kolbenhub, also einen Weg nach oben oder nach unten.

**Ansaugen:** Der Kolben geht nach unten, das Einlassventil ist offen, ein Benzin-Luft-Gemisch strömt in den wachsenden Raum. **Verdichten:** Beide Ventile sind zu, der Kolben drückt das Gemisch auf ein Elftel seines Volumens zusammen. Dabei wird Arbeit am Gas verrichtet: Das Gemisch wird dichter, sein [[druck|Druck]] steigt und es erwärmt sich – wie die Luft in einer Fahrradpumpe, wenn du den Ausgang zuhältst.

**Arbeiten:** Die Zündkerze entzündet das Gemisch. Es verbrennt in Sekundenbruchteilen, die Gase werden sehr heiß und wollen sich ausdehnen. Weil beide Ventile zu sind, bleibt nur ein Weg: Sie schieben den Kolben nach unten. Jetzt verrichtet das **Gas** Arbeit am Kolben. Die Energiekette heißt: chemische Energie des Benzins → innere Energie der heißen Gase → Bewegungsenergie der Kurbelwelle. **Ausstoßen:** Das Auslassventil geht auf, der Kolben schiebt die Abgase hinaus.

In drei von vier Takten bekommt die Kurbelwelle also nichts vom Gas, im Gegenteil: Beim Verdichten muss sie sogar Arbeit hineinstecken. Darüber hilft die Bewegung des **Schwungrads** hinweg, einer schweren Scheibe an der Kurbelwelle: Sie dreht sich weiter und hält den Motor in Gang, bis der nächste Arbeitstakt kommt. Die Wärme, die mit dem Abgas und über die Kühlung verloren geht, ist übrigens groß: Der [[wirkungsgrad|Wirkungsgrad]] eines Benzinmotors liegt deutlich unter 50 %.

**Das Experiment vereinfacht:** Die Ventile wechseln genau bei 0°, 180°, 360° und 540°, und gezündet wird genau bei 360°. In echten Motoren öffnen und schließen die Ventile etwas früher oder später, sodass sich ihre Öffnungszeiten kurz überlappen, und die Zündung erfolgt schon kurz vor dem oberen Totpunkt.`,
    zh: `为什么要四个冲程？发动机要先把混合气吸进来，再压缩，让它燃烧，最后把废气排掉。每一步都需要活塞走一个行程，也就是向上或向下走一趟。

**吸气：**活塞向下，进气门打开，汽油和空气的混合气流进不断变大的空间。**压缩：**两个气门都关着，活塞把混合气压缩到原来体积的十一分之一。这时是对气体做功：混合气变得更密，[[druck]]升高，温度也升高——就像你堵住出气口时自行车打气筒里的空气。

**做功：**火花塞点燃混合气。它在极短的时间内燃烧，气体变得非常热，想要膨胀。因为两个气门都关着，只剩一条路：推动活塞向下。这时是**气体**对活塞做功。能量链是：汽油的化学能 → 高温气体的内能 → 曲轴的动能。**排气：**排气门打开，活塞把废气推出去。

所以四个冲程里有三个，曲轴得不到气体的任何推力，压缩时反而还要向里面输入功。这时靠**飞轮**来渡过难关，飞轮是曲轴上一个沉重的圆盘：它继续转动，让发动机保持运转，直到下一个做功冲程到来。顺便说一下，随废气和冷却系统损失的热量很大：汽油机的[[wirkungsgrad]]明显低于 50 %。

**实验做了简化：**气门恰好在 0°、180°、360°、540° 切换，点火恰好在 360°。真实发动机的气门开关要稍早或稍晚，两个气门的开启时间会有短暂重叠，点火也在上止点稍前就发生了。`,
    en: `Why four strokes? The engine first has to bring the mixture in, then compress it, let it burn, and finally get rid of the exhaust. Each of these steps needs one piston stroke, i.e. one trip up or down.

**Intake:** the piston goes down, the inlet valve is open, a petrol-air mixture flows into the growing space. **Compression:** both valves are closed, the piston squeezes the mixture to one eleventh of its volume. This does work on the gas: the mixture becomes denser, its [[druck|pressure]] rises and it warms up – like the air in a bicycle pump when you hold the outlet shut.

**Power:** the spark plug ignites the mixture. It burns within a fraction of a second, the gases become very hot and want to expand. Since both valves are closed, only one way is left: they push the piston down. Now the **gas** does work on the piston. The energy chain is: chemical energy of the petrol → internal energy of the hot gases → kinetic energy of the crankshaft. **Exhaust:** the outlet valve opens, the piston pushes the exhaust gases out.

So in three of four strokes the crankshaft gets nothing from the gas – in compression it even has to put work in. The **flywheel**, a heavy disc on the crankshaft, carries it through: it keeps turning and keeps the engine going until the next power stroke. The heat lost with the exhaust and through the cooling is large, by the way: the [[wirkungsgrad|efficiency]] of a petrol engine is clearly below 50 %.

**The experiment simplifies:** the valves switch exactly at 0°, 180°, 360° and 540°, and ignition happens exactly at 360°. In real engines the valves open and close a little earlier or later, so their open times overlap briefly, and the spark comes shortly before top dead centre.`
  },
  formula: {
    intro: {
      de: 'Zwei Zahlen aus dem Diagramm beschreiben jeden Zylinder: das größte Volumen (Kolben unten) und das kleinste (Kolben oben). Ihr Unterschied ist der Raum, den der Kolben bei einem Hub durchläuft, ihr Verhältnis sagt, wie stark das Gemisch verdichtet wird.',
      zh: '图中的两个数就能描述每个气缸：最大容积（活塞在下）和最小容积（活塞在上）。它们的差是活塞走一个行程扫过的空间，它们的比则表示混合气被压缩得有多厉害。',
      en: 'Two numbers from the diagram describe every cylinder: the largest volume (piston down) and the smallest (piston up). Their difference is the space the piston sweeps in one stroke, their ratio tells how strongly the mixture is compressed.'
    },
    eq: 'V_Hub = V_max − V_min        ε = V_max / V_min',
    read: {
      de: 'Hubvolumen gleich größtes Volumen minus kleinstes Volumen. Verdichtungsverhältnis ε (Epsilon) gleich größtes Volumen durch kleinstes Volumen.',
      zh: '行程容积等于最大容积减最小容积。压缩比 ε（希腊字母 epsilon）等于最大容积除以最小容积。',
      en: 'Stroke volume equals largest volume minus smallest volume. Compression ratio ε (epsilon) equals largest volume divided by smallest volume.'
    },
    symbols: [
      ['V_max', { de: 'größtes Volumen im Zylinder in cm³ (Kolben unten): hier 550 cm³', zh: '气缸内的最大容积，单位 cm³（活塞在下）：这里是 550 cm³', en: 'largest volume in the cylinder in cm³ (piston down): here 550 cm³' }],
      ['V_min', { de: 'kleinstes Volumen in cm³ (Kolben oben): hier 50 cm³', zh: '最小容积，单位 cm³（活塞在上）：这里是 50 cm³', en: 'smallest volume in cm³ (piston up): here 50 cm³' }],
      ['V_Hub', { de: 'Hubvolumen in cm³: das Volumen, das der Kolben bei einem Hub durchläuft', zh: '行程容积，单位 cm³：活塞走一个行程扫过的容积', en: 'stroke volume in cm³: the volume the piston sweeps in one stroke' }],
      ['ε', { de: 'Verdichtungsverhältnis, eine Zahl ohne Einheit', zh: '压缩比，一个没有单位的数', en: 'compression ratio, a number without a unit' }]
    ],
    example: {
      de: `Für den Zylinder im Experiment: V_Hub = 550 cm³ − 50 cm³ = **500 cm³**. Das Verdichtungsverhältnis ist ε = 550 cm³ / 50 cm³ = **11**: Das Gemisch wird auf ein Elftel zusammengedrückt, wie du bei 360° gesehen hast.

Ein Motor mit vier solchen Zylindern hat 4 · 500 cm³ = 2000 cm³, also 2 Liter. Diese Summe der Hubvolumina heißt Hubraum und steht in den Fahrzeugpapieren.

Auch die Kurve selbst lässt sich schreiben: V = 50 + 250 · (1 − cos w) in cm³, mit dem Kurbelwinkel w. Bei w = 90° ist cos w = 0, also V = 50 + 250 = **300 cm³** – so steht es in der Tabelle. Bei w = 180° ist cos w = −1 und V = 50 + 500 = 550 cm³.`,
      zh: `对实验中的气缸：V_行程 = 550 cm³ − 50 cm³ = **500 cm³**。压缩比 ε = 550 cm³ / 50 cm³ = **11**：混合气被压缩到十一分之一，你在 360° 时已经看到了。

有四个这样气缸的发动机，总共是 4 · 500 cm³ = 2000 cm³，即 2 升。这个行程容积之和叫排量，写在车辆证件上。

曲线本身也可以写成公式：V = 50 + 250 · (1 − cos w)，单位 cm³，w 是曲轴转角。w = 90° 时 cos w = 0，所以 V = 50 + 250 = **300 cm³**——表格里就是这个数。w = 180° 时 cos w = −1，V = 50 + 500 = 550 cm³。`,
      en: `For the cylinder in the experiment: V_stroke = 550 cm³ − 50 cm³ = **500 cm³**. The compression ratio is ε = 550 cm³ / 50 cm³ = **11**: the mixture is squeezed to one eleventh, as you saw at 360°.

An engine with four such cylinders has 4 · 500 cm³ = 2000 cm³, i.e. 2 litres. This sum of the stroke volumes is called displacement and is listed in the vehicle papers.

The curve itself can be written too: V = 50 + 250 · (1 − cos w) in cm³, with the crank angle w. At w = 90° cos w = 0, so V = 50 + 250 = **300 cm³** – as in the table. At w = 180° cos w = −1 and V = 50 + 500 = 550 cm³.`
    },
    deeper: {
      de: 'Wie oft arbeitet ein Zylinder? Ein Arbeitsspiel braucht zwei Umdrehungen, also gibt es pro Umdrehung nur ein halbes Arbeitsspiel. Dreht sich die Kurbelwelle mit 3000 Umdrehungen pro Minute, sind das 50 Umdrehungen pro Sekunde – und damit nur 25 Arbeitstakte pro Sekunde in einem Zylinder. Das gilt nur für einen einzelnen Zylinder. Darum baut man Motoren mit mehreren Zylindern, deren Arbeitstakte gegeneinander versetzt sind: So gibt es fast immer irgendwo einen Zylinder, der gerade antreibt.',
      zh: '一个气缸多久做功一次？一个循环需要两圈，所以每转一圈只有半个循环。曲轴每分钟转 3000 圈，就是每秒 50 圈——于是一个气缸每秒只有 25 个做功冲程。这只是单个气缸的情况。所以人们把发动机做成多个气缸，它们的做功冲程错开：这样几乎总有某个气缸正在提供动力。',
      en: 'How often does one cylinder work? One cycle needs two turns, so there is only half a cycle per turn. If the crankshaft turns at 3000 revolutions per minute, that is 50 turns per second – and so only 25 power strokes per second in one cylinder. That holds for a single cylinder only. That is why engines are built with several cylinders whose power strokes are offset against each other: so almost always some cylinder is driving at that moment.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Kurbelwelle dreht sich bei jedem Arbeitsspiel einmal.“', zh: '“每个工作循环曲轴转一圈。”', en: '"The crankshaft turns once per working cycle."' },
      fix: {
        de: 'Es sind zwei Umdrehungen, 720°. Jeder der vier Takte ist ein einzelner Kolbenhub (nach oben oder nach unten), und der entspricht einem halben Umlauf von 180°. Nur ein Hub, nämlich der Arbeitstakt, wird vom Gas angetrieben.',
        zh: '是两圈，720°。四个冲程里每一个都只是活塞的一个行程（向上或向下），对应半圈 180°。其中只有一个行程，即做功冲程，是由气体推动的。',
        en: 'It is two turns, 720°. Each of the four strokes is a single piston stroke (up or down), which corresponds to half a turn, 180°. Only one stroke, the power stroke, is driven by the gas.'
      }
    },
    {
      claim: { de: '„Der Motor liefert in jedem Takt Antrieb.“', zh: '“发动机每个冲程都提供动力。”', en: '"The engine delivers drive in every stroke."' },
      fix: {
        de: 'Nur im 3. Takt drücken die heißen Gase den Kolben. In den anderen drei Takten treibt der Schwung der Kurbelwelle und des Schwungrads den Kolben, und beim Verdichten muss sogar Arbeit am Gas verrichtet werden.',
        zh: '只有第 3 冲程里高温气体推动活塞。在其他三个冲程里，是曲轴和飞轮的惯性带着活塞运动，压缩时还必须对气体做功。',
        en: 'Only in the 3rd stroke do the hot gases push the piston. In the other three strokes the momentum of the crankshaft and flywheel moves the piston, and in compression work even has to be done on the gas.'
      }
    },
    {
      claim: { de: '„Beim Ansaugen und beim Ausstoßen sind immer beide Ventile offen.“', zh: '“吸气和排气时，两个气门总是都开着。”', en: '"In intake and exhaust both valves are always open."' },
      fix: {
        de: 'Im Experiment ist es nur je ein Ventil: beim Ansaugen das Einlassventil, beim Ausstoßen das Auslassventil. Sonst würden Abgase zurück in die Ansaugleitung strömen. In den beiden mittleren Takten sind beide zu.',
        zh: '在实验的读数里，每次都只开一个气门：吸气时是进气门，排气时是排气门。否则废气会倒流回进气管。中间两个冲程里两个气门都关着。',
        en: 'In the experiment\'s readout it is only one valve each time: the inlet valve in intake, the outlet valve in exhaust. Otherwise exhaust gases would flow back into the intake pipe. In the two middle strokes both are closed.'
      }
    },
    {
      claim: { de: '„Die Energie des Benzins wird fast vollständig in Bewegung umgewandelt.“', zh: '“汽油的能量几乎全部转化为运动。”', en: '"The energy of the petrol is turned almost completely into motion."' },
      fix: {
        de: 'Ein großer Teil geht als Wärme verloren, mit dem heißen Abgas und über die Kühlung. Die Energie bleibt erhalten, aber nur ein Teil davon ist nützliche Bewegungsenergie – der Wirkungsgrad liegt deutlich unter 50 %.',
        zh: '很大一部分以热的形式散失，随热废气和冷却系统带走。能量是守恒的，但只有一部分成为有用的动能——效率明显低于 50 %。',
        en: 'A large part is lost as heat, with the hot exhaust and through the cooling. Energy is conserved, but only a part of it becomes useful kinetic energy – the efficiency is clearly below 50 %.'
      }
    }
  ],
  life: {
    de: `**Auto:** Das Brummen eines Benzinmotors besteht aus unzähligen Arbeitstakten. Ein Vierzylindermotor mit 2 Litern Hubraum hat vier Zylinder, die zeitlich versetzt arbeiten; so läuft er ruhiger als einer mit einem einzigen großen Zylinder.

**Diesel:** Auch der Dieselmotor arbeitet im Viertakt. Er hat keine Zündkerze: Er verdichtet nur Luft, so stark, dass sie dabei sehr heiß wird, und spritzt dann den Kraftstoff ein, der sich von selbst entzündet. Beim Dieselmotor ist das Verdichtungsverhältnis darum deutlich größer als die 11 in unserem Experiment.

**Warum es auf die Verdichtung ankommt:** Wie Druck, Volumen und Temperatur eines Gases zusammenhängen, ist die Frage der nächsten Lektion „Die Gasgesetze“. Damit kannst du berechnen, was im Zylinder beim Verdichten passiert.`,
    zh: `**汽车：**汽油发动机的嗡嗡声由无数个做功冲程组成。排量 2 升的四缸发动机有四个气缸，它们错开节拍工作，所以比只有一个大气缸的发动机运转平稳。

**柴油机：**柴油机也按四冲程工作。它没有火花塞：只压缩空气，压得很厉害，空气因此变得很热，然后喷入燃料，燃料自行点燃。所以柴油机的压缩比比我们实验里的 11 大得多。

**为什么压缩很重要：**气体的压强、体积和温度如何相互关联，是下一课“气体定律”要回答的问题。有了它，你就能计算压缩时气缸里发生了什么。`,
    en: `**Car:** the hum of a petrol engine is made of countless power strokes. A four-cylinder engine with 2 litres of displacement has four cylinders working offset in time, so it runs more smoothly than one with a single big cylinder.

**Diesel:** the diesel engine works in four strokes too. It has no spark plug: it only compresses air, so strongly that the air becomes very hot, and then injects the fuel, which ignites by itself. So in a diesel engine the compression ratio is clearly larger than the 11 in our experiment.

**Why compression matters:** how pressure, volume and temperature of a gas are linked is the question of the next lesson, "The gas laws". With it you can calculate what happens in the cylinder during compression.`
  },
  quiz: [
    {
      q: { de: 'Im Experiment sind beide Ventile geschlossen, das Volumen im Zylinder nimmt von 550 cm³ auf 50 cm³ ab. Welcher Takt läuft gerade?', zh: '在实验中，两个气门都关着，气缸容积从 550 cm³ 减小到 50 cm³。现在是哪个冲程？', en: 'In the experiment both valves are closed, the volume in the cylinder decreases from 550 cm³ to 50 cm³. Which stroke is running?' },
      options: [
        { de: 'der 2. Takt (Verdichten)', zh: '第 2 冲程（压缩）', en: 'the 2nd stroke (compression)' },
        { de: 'der 3. Takt (Arbeiten)', zh: '第 3 冲程（做功）', en: 'the 3rd stroke (power)' },
        { de: 'der 1. Takt (Ansaugen)', zh: '第 1 冲程（吸气）', en: 'the 1st stroke (intake)' },
        { de: 'der 4. Takt (Ausstoßen)', zh: '第 4 冲程（排气）', en: 'the 4th stroke (exhaust)' }
      ],
      answer: 0,
      explain: { de: 'Das Volumen sinkt, also geht der Kolben nach oben; beide Ventile zu gibt es nur beim Verdichten und beim Arbeiten. Beim Arbeiten wächst das Volumen, beim Ausstoßen ist das Auslassventil offen.', zh: '容积减小，说明活塞向上；两个气门都关只出现在压缩和做功冲程。做功时容积增大，排气时排气门是开的。', en: 'The volume decreases, so the piston goes up; both valves closed happens only in compression and power. In power the volume grows, in exhaust the outlet valve is open.' }
    },
    {
      q: { de: 'Ein Zylinder hat das größte Volumen 600 cm³ und das kleinste 60 cm³. Wie groß ist sein Verdichtungsverhältnis ε?', zh: '一个气缸的最大容积是 600 cm³，最小容积是 60 cm³。它的压缩比 ε 是多少？', en: 'A cylinder has a largest volume of 600 cm³ and a smallest of 60 cm³. What is its compression ratio ε?' },
      options: [
        { de: '10', zh: '10', en: '10' },
        { de: '540', zh: '540', en: '540' },
        { de: '0,1', zh: '0.1', en: '0.1' },
        { de: '660', zh: '660', en: '660' }
      ],
      answer: 0,
      explain: { de: 'ε = V_max / V_min = 600 cm³ / 60 cm³ = 10. Die 540 cm³ wären das Hubvolumen (Differenz), keine Verhältniszahl.', zh: 'ε = V_max / V_min = 600 cm³ / 60 cm³ = 10。540 cm³ 是行程容积（差），不是比值。', en: 'ε = V_max / V_min = 600 cm³ / 60 cm³ = 10. The 540 cm³ would be the stroke volume (difference), not a ratio.' }
    },
    {
      q: { de: 'Die Kurbelwelle eines Viertaktmotors dreht sich mit 3000 Umdrehungen pro Minute. Wie viele Arbeitstakte hat dabei ein einzelner Zylinder pro Sekunde?', zh: '一台四冲程发动机的曲轴每分钟转 3000 圈。其中一个气缸每秒有多少个做功冲程？', en: 'The crankshaft of a four-stroke engine turns at 3000 revolutions per minute. How many power strokes does a single cylinder have per second?' },
      options: [
        { de: '25', zh: '25', en: '25' },
        { de: '50', zh: '50', en: '50' },
        { de: '12,5', zh: '12.5', en: '12.5' },
        { de: '100', zh: '100', en: '100' }
      ],
      answer: 0,
      explain: { de: '3000 pro Minute sind 50 Umdrehungen pro Sekunde. Ein Arbeitsspiel (mit einem Arbeitstakt) braucht zwei Umdrehungen, also 50 / 2 = 25 Arbeitstakte pro Sekunde.', zh: '每分钟 3000 圈就是每秒 50 圈。一个循环（含一个做功冲程）需要两圈，所以是 50 / 2 = 25 个做功冲程每秒。', en: '3000 per minute is 50 turns per second. One cycle (with one power stroke) needs two turns, so 50 / 2 = 25 power strokes per second.' }
    }
  ],
  ledger: [
    { v: 50, calc: () => 50 + 250 * (1 - Math.cos(0)), note: 'min volume cm3 at 0 deg' },
    { v: 550, calc: () => 50 + 250 * (1 - Math.cos(Math.PI)), note: 'max volume cm3 at 180 deg' },
    { v: 300, calc: () => Math.round(50 + 250 * (1 - Math.cos(90 * Math.PI / 180))), note: 'volume at 90 deg' },
    { v: 720, calc: () => 4 * 180, note: 'one cycle in degrees' },
    { v: 11, calc: () => 550 / 50, note: 'epsilon' },
    { v: 500, calc: () => 550 - 50, note: 'stroke volume cm3' },
    { v: 2000, calc: () => 4 * 500, note: 'four cylinders cm3' },
    { v: 2, calc: () => 2000 / 1000, note: 'litres' },
    { v: 250, calc: () => 250, note: 'amplitude in curve formula' },
    { v: 500, calc: () => 250 * 2, note: 'V at 180 deg: 250*2' },
    { v: 10, calc: () => 600 / 60, note: 'quiz 2 epsilon' },
    { v: 540, calc: () => 600 - 60, note: 'quiz 2 stroke volume' },
    { v: 50, calc: () => 3000 / 60, note: 'turns per second at 3000/min' },
    { v: 25, calc: () => 3000 / 60 / 2, note: 'power strokes per second per cylinder' },
    { v: 180, calc: () => 720 / 4, note: 'degrees per stroke' },
    { v: 270, calc: () => 180 + 90, note: 'angle' },
    { v: 360, calc: () => 2 * 180, note: 'ignition angle' },
    { v: 450, calc: () => 360 + 90, note: 'angle' },
    { v: 630, calc: () => 540 + 90, note: 'angle' },
    { v: 90, calc: () => 180 / 2, note: 'angle' },
    { v: 30, calc: () => 30, note: 'slider step' },
    { v: 600, calc: () => 600, note: 'quiz given' },
    { v: 60, calc: () => 600 / 10, note: 'quiz given' },
    { v: 12.5, calc: () => 3000 / 60 / 4, note: 'quiz wrong option' }
  ]
});
