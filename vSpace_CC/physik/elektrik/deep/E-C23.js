/* E-C23 · Wissen: Punkte gleicher Spannung */
Lab.deep({
  id: 'E-C23',
  lead: {
    de: 'Sieht eine Schaltung gespiegelt genauso aus, haben vertauschte Punkte dieselbe Spannung. Man darf sie verbinden oder trennen, und aus dem Gewirr wird eine einfache Schaltung.',
    zh: '如果电路翻转后看上去不变，互换位置的点电位就相同。可以把它们连起来，也可以断开，一团乱麻就变成了简单的电路。',
    en: 'If a circuit looks the same when mirrored, points that change places have the same voltage. You may join or separate them, and the tangle becomes a simple circuit.'
  },
  seen: {
    de: 'Quelle 12 V.\n\n<table><tr><th>Schaltung</th><th>Gesamtwiderstand</th><th>Strom in der Mitte</th></tr><tr><td>Brücke, alle 10 Ω</td><td>10 Ω</td><td>0 A</td></tr><tr><td>Brücke, Mitte nur Draht oder leer</td><td>10 Ω</td><td>0 A</td></tr><tr><td>oben 10 Ω und 20 Ω, unten 30 Ω und 60 Ω</td><td>22,5 Ω</td><td>0 A</td></tr></table>\n\nWürfel aus zwölf Widerständen von 12 Ω: quer durch 10 Ω, über eine Fläche 9 Ω, an einer Kante 7 Ω.',
    zh: '电源 12 V。\n\n<table><tr><th>电路</th><th>总电阻</th><th>中间的电流</th></tr><tr><td>电桥，全部 10 Ω</td><td>10 Ω</td><td>0 A</td></tr><tr><td>电桥，中间只有导线或为空</td><td>10 Ω</td><td>0 A</td></tr><tr><td>上面 10 Ω 和 20 Ω，下面 30 Ω 和 60 Ω</td><td>22.5 Ω</td><td>0 A</td></tr></table>\n\n由十二个 12 Ω 电阻组成的立方体：穿过体对角 10 Ω，面对角 9 Ω，一条棱两端 7 Ω。',
    en: 'Source 12 V.\n\n<table><tr><th>circuit</th><th>total resistance</th><th>current in the middle</th></tr><tr><td>bridge, all 10 Ω</td><td>10 Ω</td><td>0 A</td></tr><tr><td>bridge, middle just a wire or empty</td><td>10 Ω</td><td>0 A</td></tr><tr><td>top 10 Ω and 20 Ω, bottom 30 Ω and 60 Ω</td><td>22.5 Ω</td><td>0 A</td></tr></table>\n\nCube of twelve resistors of 12 Ω: through the cube 10 Ω, across a face 9 Ω, at one edge 7 Ω.'
  },
  why: {
    de: '**Warum folgt aus Symmetrie gleiche Spannung?** Stell dir vor, der obere Mittelpunkt hätte 7 V und der untere 5 V. Nun spiegelst du die Schaltung. Sie sieht genauso aus wie vorher, aber jetzt müsste der obere Punkt 5 V haben. Dieselbe Schaltung kann nicht zwei verschiedene Ergebnisse liefern. Also müssen beide Werte gleich sein.\n\n**Warum darf man gleiche Punkte verbinden?** Strom fließt nur, wenn es einen Spannungsunterschied gibt. Zwischen zwei Punkten mit 6 V gibt es keinen. Ein Draht dazwischen bleibt leer, und alle anderen Ströme merken nichts von ihm. Aus demselben Grund darf man einen Widerstand zwischen solchen Punkten einfach entfernen.\n\n**Was macht die Brücke ohne Symmetrie?** Jeder Zweig ist ein Spannungsteiler. Im oberen Zweig fällt am ersten Widerstand ein Drittel von 12 V ab, der Mittelpunkt hat also 8 V. Im unteren Zweig ist es mit 30 Ω und 60 Ω genauso. Es kommt nur auf das Verhältnis an, nicht auf die Größe. Ist x kleiner als 60 Ω, liegt der untere Punkt tiefer, und der Strom fließt in der Mitte nach unten. Ist x größer, kehrt er sich um.\n\n**Warum misst man mit null so genau?** Ein Messgerät zeigt Ströme immer mit einem kleinen Fehler an. Ob aber überhaupt etwas fließt, erkennt es sehr empfindlich. Außerdem ist es egal, ob die Batterie 12 V oder 11 V hat, denn im Verhältnis kürzt sich die Spannung heraus. Deshalb steckt die Brücke in Küchenwaagen und Dehnungssensoren.\n\n**Wie teilt sich der Strom im Würfel?** Dreht man den Würfel um die Achse zwischen Eingang und Ausgang, gehen die drei Kanten am Eingang ineinander über. Keine ist bevorzugt, also bekommt jede ein Drittel. Jede endet an einer Ecke, von der zwei gleichwertige Kanten weiterführen. Aus einem Drittel werden zwei Sechstel. Am Ausgang laufen je zwei Sechstel wieder zu einem Drittel zusammen.\n\n**Geht es auch ohne Ströme?** Ja, mit gleichen Spannungen. Die drei Ecken nach dem Eingang haben alle 7,2 V, die drei vor dem Ausgang 4,8 V. Verbinde jede Dreiergruppe in Gedanken zu einem Punkt. Dann liegen drei, sechs und wieder drei Widerstände parallel, und diese Gruppen folgen hintereinander: 4 Ω + 2 Ω + 4 Ω = 10 Ω.\n\n**Warum sind es über die Fläche nur 9 Ω?** Hier liegen vier Ecken auf genau 6 V, weil sie gleich weit von beiden Anschlüssen entfernt sind. Die zwei Kanten zwischen ihnen sind stromlos und dürfen weg. Der Rest ist eine einfache Schaltung: drei Wege nebeneinander mit 24 Ω, 24 Ω und 36 Ω. Zusammen sind das 9 Ω.\n\n**Woran scheitert der Trick?** An einem einzigen anderen Widerstand. Tauscht man eine Kante gegen 13 Ω, ist die Symmetrie weg, und die Spannungen sind nur noch ungefähr gleich. Dann muss man mit Gleichungen für jeden Knoten rechnen, so wie es auch diese Simulation tut.\n\n**Wie findet man die Symmetrie?** Zeichne die Schaltung ordentlich, mit dem Eingang links und dem Ausgang rechts. Suche dann eine Linie, an der du das Blatt falten könntest, sodass gleiche Widerstände aufeinanderliegen. Die Anschlüsse müssen dabei auf sich selbst fallen. Alle Punkte, die sich beim Falten treffen, haben gleiche Spannung. Manchmal muss man einen Widerstand erst in zwei gleiche Hälften zerlegen, damit es klappt.\n\n**Gibt es noch eine zweite Art von Symmetrie?** Ja. Tauscht man Eingang und Ausgang, ändert sich in einem Netz aus Widerständen nur die Stromrichtung. Liegt ein Punkt dabei an derselben Stelle wie vorher, muss er genau die halbe Spannung haben. So erkennt man die 6 V in der Mitte sofort.',
    zh: '**为什么对称就意味着电位相同？** 假设上面的中点是 7 V，下面的是 5 V。现在把电路翻转，它看上去和原来一样，可是上面的点却应该是 5 V 了。同一个电路不可能有两种不同的结果，所以两个数值必须相等。\n\n**为什么可以把相同的点连起来？** 只有存在电压差，才有电流。两个 6 V 的点之间没有差别。中间的导线里没有电流，其它电流也丝毫不受影响。同样的道理，这样两点之间的电阻可以直接拿掉。\n\n**不对称的电桥怎么办？** 每条支路都是分压器。上面支路中，第一个电阻分去 12 V 的三分之一，所以中点是 8 V。下面支路是 30 Ω 和 60 Ω，也一样。起作用的只是比例，不是大小。x 小于 60 Ω 时，下面的点电位较低，中间的电流往下流。x 更大时，方向相反。\n\n**为什么用“零”来测量这么准？** 仪表显示电流时总有一点误差，但是否有电流，它却能非常灵敏地分辨。而且电池是 12 V 还是 11 V 都无所谓，因为在比例中电压被约去了。所以厨房秤和应变传感器里都有电桥。\n\n**电流在立方体中怎样分配？** 绕着入口与出口之间的轴转动立方体，入口处的三条棱会互相重合。没有哪一条特殊，所以各得三分之一。每条棱通到一个顶点，从那里又有两条等价的棱。三分之一变成两个六分之一。在出口处，每两个六分之一又合成三分之一。\n\n**不用电流也行吗？** 行，用相同的电位。入口之后的三个顶点都是 7.2 V，出口之前的三个都是 4.8 V。想象把每组三个点并成一点，就得到三个、六个、又三个电阻的并联，这几组依次串联：4 Ω + 2 Ω + 4 Ω = 10 Ω。\n\n**为什么面对角只有 9 Ω？** 这里有四个顶点正好是 6 V，因为它们到两个接线端一样远。它们之间的两条棱没有电流，可以去掉。剩下的是简单电路：三条并排的路，分别为 24 Ω、24 Ω 和 36 Ω，合起来是 9 Ω。\n\n**这个诀窍什么时候失灵？** 只要有一个电阻不同就失灵。把一条棱换成 13 Ω，对称性就没有了，电位只是大致相同。这时必须对每个节点列方程计算，这个模拟程序也正是这样做的。\n\n**怎样找到对称性？** 把电路画整齐，入口在左，出口在右。然后找一条线，沿着它折纸时，相同的电阻正好重合，而接线端必须落在自己身上。折叠时碰到一起的点，电位都相同。有时要先把一个电阻拆成相等的两半，才能做到。\n\n**还有第二种对称吗？** 有。在只有电阻的网络中，交换入口和出口，只会使电流方向相反。如果某个点在交换后仍处于同样的位置，它的电位必定正好是一半。这样一眼就能看出中间是 6 V。',
    en: '**Why does equal voltage follow from symmetry?** Imagine the upper midpoint had 7 V and the lower one 5 V. Now you mirror the circuit. It looks just as before, but now the upper point would have to have 5 V. The same circuit cannot give two different results. So both values must be equal.\n\n**Why may equal points be joined?** Current flows only if there is a voltage difference. Between two points at 6 V there is none. A wire between them stays empty, and all other currents notice nothing of it. For the same reason you may simply remove a resistor between such points.\n\n**What does the bridge do without symmetry?** Each branch is a voltage divider. In the upper branch a third of 12 V drops across the first resistor, so the midpoint has 8 V. In the lower branch with 30 Ω and 60 Ω it is the same. Only the ratio matters, not the size. If x is smaller than 60 Ω, the lower point is lower, and the current in the middle flows downwards. If x is larger, it reverses.\n\n**Why is measuring with zero so accurate?** A meter always shows currents with a small error. But whether anything flows at all it detects very sensitively. Besides, it does not matter whether the battery has 12 V or 11 V, because the voltage cancels in the ratio. That is why the bridge is found in kitchen scales and strain sensors.\n\n**How does the current divide in the cube?** If you turn the cube about the axis between entrance and exit, the three edges at the entrance change into each other. None is preferred, so each gets a third. Each ends at a corner from which two equivalent edges lead on. One third becomes two sixths. At the exit two sixths each join again to make a third.\n\n**Does it also work without currents?** Yes, with equal voltages. The three corners after the entrance all have 7.2 V, the three before the exit 4.8 V. In your mind join each group of three to one point. Then three, six and again three resistors are in parallel, and these groups follow one after the other: 4 Ω + 2 Ω + 4 Ω = 10 Ω.\n\n**Why is it only 9 Ω across the face?** Here four corners are at exactly 6 V, because they are equally far from both connections. The two edges between them carry no current and may be removed. The rest is a simple circuit: three paths side by side with 24 Ω, 24 Ω and 36 Ω. Together that is 9 Ω.\n\n**What makes the trick fail?** A single different resistor. If you swap one edge for 13 Ω, the symmetry is gone, and the voltages are only roughly equal. Then you have to calculate with equations for every node, just as this simulation does.\n\n**How do you find the symmetry?** Draw the circuit neatly, with the entrance on the left and the exit on the right. Then look for a line along which you could fold the sheet so that equal resistors lie on top of each other. The connections must fall onto themselves. All points that meet when folding have equal voltage. Sometimes you first have to split a resistor into two equal halves to make it work.\n\n**Is there a second kind of symmetry?** Yes. In a network of resistors, swapping entrance and exit only changes the direction of the current. If a point is then in the same position as before, it must have exactly half the voltage. That is how you recognise the 6 V in the middle at once.'
  },
  formula: {
    intro: { de: 'Die Brücke ist stromlos, wenn gilt:', zh: '满足下式时，电桥中间没有电流：', en: 'The bridge carries no current if:' },
    eq: 'R₁ / R₂ = R₃ / R₄',
    read: { de: 'Beide Zweige teilen die Spannung im gleichen Verhältnis.', zh: '两条支路按相同的比例分配电压。', en: 'Both branches divide the voltage in the same ratio.' },
    symbols: [
      ['R₁, R₂', { de: 'erster und zweiter Widerstand im oberen Zweig', zh: '上面支路的第一个和第二个电阻', en: 'first and second resistor in the upper branch' }],
      ['R₃, R₄', { de: 'erster und zweiter Widerstand im unteren Zweig', zh: '下面支路的第一个和第二个电阻', en: 'first and second resistor in the lower branch' }]
    ],
    example: {
      de: 'R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 30 Ω: R₄ = 30 Ω · 20 : 10 = 60 Ω.',
      zh: 'R₁ = 10 Ω，R₂ = 20 Ω，R₃ = 30 Ω：R₄ = 30 Ω × 20 ÷ 10 = 60 Ω。',
      en: 'R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 30 Ω: R₄ = 30 Ω · 20 : 10 = 60 Ω.'
    },
    deeper: {
      de: 'Für benachbarte Ecken hilft ein schöner Überlagerungstrick. Schicke 8 A in eine Ecke und lass an jeder der acht Ecken 1 A hinaus. Netto gehen dort 7 A hinein, und jede der drei Kanten führt ein Drittel davon. Im zweiten Bild zieht man an der Nachbarecke 8 A heraus und gibt an jeder Ecke 1 A hinein. Überlagert gehen 8 A hinein und 8 A hinaus. In der Kante dazwischen fließen zweimal 7/3 A, also 14/3 A. Die Spannung ist 12 Ω · 14/3 A = 56 V, und 56 V : 8 A = 7 Ω.',
      zh: '对相邻的两顶点，有一个漂亮的叠加技巧。从一个顶点送入 8 A，让八个顶点各流出 1 A。该顶点净流入 7 A，三条棱各得其中三分之一。第二种情形：从相邻顶点抽出 8 A，同时每个顶点送入 1 A。叠加后，是 8 A 流入、8 A 流出。两顶点之间那条棱中的电流是两份 7/3 A，即 14/3 A。电压是 12 Ω × 14/3 A = 56 V，而 56 V ÷ 8 A = 7 Ω。',
      en: 'For neighbouring corners a nice superposition trick helps. Send 8 A into one corner and let 1 A out at each of the eight corners. On balance 7 A go in there, and each of the three edges carries a third of that. In the second picture you draw 8 A out of the neighbouring corner and feed 1 A in at every corner. Superposed, 8 A go in and 8 A go out. In the edge between them twice 7/3 A flow, that is 14/3 A. The voltage is 12 Ω · 14/3 A = 56 V, and 56 V : 8 A = 7 Ω.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„In der Mitte ist ein Widerstand, also fließt dort auch Strom.“',
        zh: '“中间有电阻，所以那里一定有电流。”',
        en: '“There is a resistor in the middle, so current flows there too.”'
      },
      fix: {
        de: 'Strom braucht einen Spannungsunterschied. Haben beide Enden dieselbe Spannung, bleibt der Widerstand stromlos.',
        zh: '电流需要电压差。如果两端电位相同，电阻中就没有电流。',
        en: 'Current needs a voltage difference. If both ends have the same voltage, the resistor carries no current.'
      }
    },
    {
      claim: {
        de: '„Der Würfel sieht überall gleich aus, also ist auch der Widerstand immer gleich.“',
        zh: '“立方体哪里看都一样，所以电阻也总是一样。”',
        en: '“The cube looks the same everywhere, so the resistance is always the same.”'
      },
      fix: {
        de: 'Es kommt auf die Lage der Anschlüsse an: 10 Ω, 9 Ω oder 7 Ω.',
        zh: '要看接在哪里：10 Ω、9 Ω 或 7 Ω。',
        en: 'It depends on the position of the connections: 10 Ω, 9 Ω or 7 Ω.'
      }
    },
    {
      claim: {
        de: '„In der Brücke muss die Differenz stimmen: 10 und 20, also 30 und 40.“',
        zh: '“电桥里差要相等：10 和 20，所以 30 和 40。”',
        en: '“In the bridge the difference has to match: 10 and 20, so 30 and 40.”'
      },
      fix: {
        de: 'Spannungen teilen sich nach dem Verhältnis. Zu 10 und 20 passt 30 und 60.',
        zh: '电压按比例分配。与 10 和 20 相配的是 30 和 60。',
        en: 'Voltages divide by ratio. 30 and 60 go with 10 and 20.'
      }
    }
  ],
  life: {
    de: '**Küchenwaage:** Unter der Platte verbiegt sich ein Metallbalken ganz leicht. Aufgeklebte Messstreifen ändern dabei ihren Widerstand, und eine Brücke macht daraus ein messbares Signal.\n\n**Gute Audiokabel:** Zwei Leitungen führen den Ton spiegelbildlich. Störungen treffen beide gleich und heben sich in der Differenz auf.\n\n**Physik allgemein:** Viele Rechnungen werden kurz, wenn man zuerst nach Symmetrie fragt, zum Beispiel beim Schwerpunkt oder bei Kräften an einem Mobile.\n\n**Zum Ausprobieren:** Baue die Brücke mit vier gleichen Widerständen und einer 9-V-Batterie. Halte statt des mittleren Widerstands eine Leuchtdiode hinein. Sie bleibt dunkel.',
    zh: '**厨房秤：** 秤盘下面有一根金属梁会微微弯曲。贴在上面的应变片因此改变电阻，电桥再把它变成可以测量的信号。\n\n**优质音频线：** 两根导线以互为镜像的方式传送声音。干扰对两根的影响相同，相减时就抵消了。\n\n**物理中的其它地方：** 先问问有没有对称性，许多计算就会变短，比如求重心，或分析挂饰上的力。\n\n**动手试试：** 用四个相同的电阻和一节 9 V 电池搭一个电桥。中间不接电阻，而接一只发光二极管。它不会亮。',
    en: '**Kitchen scale:** under the plate a metal beam bends very slightly. Strain gauges glued to it change their resistance, and a bridge turns this into a measurable signal.\n\n**Good audio cables:** two wires carry the sound as mirror images. Interference hits both equally and cancels in the difference.\n\n**Physics in general:** many calculations become short if you first ask about symmetry, for example for the centre of gravity or the forces on a mobile.\n\n**Try it out:** build the bridge with four equal resistors and a 9 V battery. Instead of the middle resistor put in a light-emitting diode. It stays dark.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Quadrat aus vier gleichen Widerständen von 8 Ω. Strom geht an einer Ecke hinein und an der gegenüberliegenden hinaus. Wie groß ist der Gesamtwiderstand?',
        zh: '四个 8 Ω 的相同电阻组成正方形。电流从一角流入，从对角流出。总电阻是多少？',
        en: 'A square of four equal resistors of 8 Ω. Current enters at one corner and leaves at the opposite one. What is the total resistance?'
      },
      options: [{ de: '32 Ω', zh: '32 Ω', en: '32 Ω' }, { de: '2 Ω', zh: '2 Ω', en: '2 Ω' }, { de: '8 Ω', zh: '8 Ω', en: '8 Ω' }],
      answer: 2,
      explain: { de: 'Zwei gleiche Wege von je 16 Ω parallel ergeben 8 Ω.', zh: '两条相同的路各 16 Ω，并联得 8 Ω。', en: 'Two equal paths of 16 Ω each in parallel give 8 Ω.' }
    },
    {
      q: {
        de: 'In das Quadrat aus der vorigen Frage wird zwischen die beiden anderen Ecken ein Widerstand von 100 Ω gesetzt. Wie ändert sich der Gesamtwiderstand?',
        zh: '在上一题的正方形中，另外两个角之间接上一个 100 Ω 的电阻。总电阻怎样变化？',
        en: 'In the square from the previous question a resistor of 100 Ω is placed between the two other corners. How does the total resistance change?'
      },
      options: [
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er steigt.', zh: '变大。', en: 'It rises.' },
        { de: 'Er sinkt.', zh: '变小。', en: 'It falls.' }
      ],
      answer: 0,
      explain: {
        de: 'Beide Ecken haben dieselbe Spannung, der neue Widerstand bleibt stromlos.',
        zh: '两个角电位相同，新电阻中没有电流。',
        en: 'Both corners have the same voltage, the new resistor carries no current.'
      }
    },
    {
      q: {
        de: 'Ein Würfel aus zwölf Widerständen von je 6 Ω, angeschlossen an gegenüberliegenden Ecken quer durch den Würfel. Wie groß ist der Gesamtwiderstand?',
        zh: '十二个 6 Ω 电阻组成的立方体，接在穿过中心相对的两顶点上。总电阻是多少？',
        en: 'A cube of twelve resistors of 6 Ω each, connected at opposite corners through the cube. What is the total resistance?'
      },
      options: [{ de: '6 Ω', zh: '6 Ω', en: '6 Ω' }, { de: '5 Ω', zh: '5 Ω', en: '5 Ω' }, { de: '18 Ω', zh: '18 Ω', en: '18 Ω' }],
      answer: 1,
      explain: { de: '6 Ω · (1/3 + 1/6 + 1/3) = 5 Ω.', zh: '6 Ω ×（1/3 + 1/6 + 1/3）= 5 Ω。', en: '6 Ω · (1/3 + 1/6 + 1/3) = 5 Ω.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 12 * (1 / 3 + 1 / 6 + 1 / 3), note: 'Ω' },
    { v: 22.5, calc: () => 30 * 90 / 120, note: 'Ω' },
    { v: 8, calc: () => 12 * 20 / 30, note: 'V' },
    { v: 60, calc: () => 30 * 20 / 10, note: 'Ω' },
    { v: 7.2, calc: () => 12 - 12 / 10 * 4, note: 'V' },
    { v: 4.8, calc: () => 12 / 10 * 4, note: 'V' },
    { v: 9, calc: () => 1 / (1 / 24 + 1 / 24 + 1 / 36), note: 'Ω' },
    { v: 36, calc: () => 3 * 12, note: 'Ω' },
    { v: 24, calc: () => 2 * 12, note: 'Ω' },
    { v: 56, calc: () => 12 * 14 / 3, note: 'V' },
    { v: 7, calc: () => 56 / 8, note: 'Ω' },
    { v: 5, calc: () => 6 * 5 / 6, note: 'Ω' },
    { v: 16, calc: () => 2 * 8, note: 'Ω' }
  ]
});
