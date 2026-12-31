/* E-C21 · Wissen: Der Arbeitspunkt */
Lab.deep({
  id: 'E-C21',
  lead: {
    de: 'Liegt ein Bauteil mit gekrümmter Kennlinie in Reihe mit einem Widerstand, findet man Strom und Spannung als Schnittpunkt zweier Linien.',
    zh: '特性曲线弯曲的元件与电阻串联时，两条线的交点就给出电流和电压。',
    en: 'If a component with a curved characteristic is in series with a resistor, you find current and voltage as the intersection of two lines.'
  },
  seen: {
    de: 'Quelle 12 V, Modelllampe 6 V / 0,5 A.\n\n<table><tr><th>Vorwiderstand</th><th>Lampe</th><th>Strom</th><th>mit festen 12 Ω gerechnet</th></tr><tr><td>6 Ω</td><td>8,4 V</td><td>0,6 A</td><td>8 V</td></tr><tr><td>12 Ω</td><td>6 V</td><td>0,5 A</td><td>6 V</td></tr><tr><td>24 Ω</td><td>3,3 V</td><td>0,36 A</td><td>4 V</td></tr><tr><td>48 Ω</td><td>1,4 V</td><td>0,22 A</td><td>2,4 V</td></tr></table>\n\nMit 12 Ω davor: Lampe durchgebrannt 12 V und 0 A, Lampe überbrückt 0 V und 1 A.',
    zh: '电源 12 V，模型灯泡 6 V / 0.5 A。\n\n<table><tr><th>串联电阻</th><th>灯泡</th><th>电流</th><th>按固定 12 Ω 计算</th></tr><tr><td>6 Ω</td><td>8.4 V</td><td>0.6 A</td><td>8 V</td></tr><tr><td>12 Ω</td><td>6 V</td><td>0.5 A</td><td>6 V</td></tr><tr><td>24 Ω</td><td>3.3 V</td><td>0.36 A</td><td>4 V</td></tr><tr><td>48 Ω</td><td>1.4 V</td><td>0.22 A</td><td>2.4 V</td></tr></table>\n\n串联 12 Ω 时：灯泡烧断是 12 V、0 A，灯泡被短接是 0 V、1 A。',
    en: 'Source 12 V, model lamp 6 V / 0.5 A.\n\n<table><tr><th>series resistor</th><th>lamp</th><th>current</th><th>calculated with a fixed 12 Ω</th></tr><tr><td>6 Ω</td><td>8.4 V</td><td>0.6 A</td><td>8 V</td></tr><tr><td>12 Ω</td><td>6 V</td><td>0.5 A</td><td>6 V</td></tr><tr><td>24 Ω</td><td>3.3 V</td><td>0.36 A</td><td>4 V</td></tr><tr><td>48 Ω</td><td>1.4 V</td><td>0.22 A</td><td>2.4 V</td></tr></table>\n\nWith 12 Ω in front: lamp burnt out 12 V and 0 A, lamp bridged 0 V and 1 A.'
  },
  why: {
    de: '**Warum ist die Lampenkurve krumm?** Im heißen Draht schwingen die Metallatome stärker und stören die wandernden Elektronen mehr. Der Widerstand wächst mit der Temperatur. Verdoppelst du die Spannung, steigt der Strom deshalb um weniger als das Doppelte. Die Kurve wird immer flacher.\n\n**Woher kommt die Gerade?** Sie beschreibt alles außer der Lampe, also Quelle und Widerstand. Fließt kein Strom, bleibt am Widerstand nichts hängen, und die Lampe bekäme volle 12 V. Mit jedem Ampere mehr nimmt der Widerstand mehr Spannung für sich, und für die Lampe bleibt weniger. Bei 12 Ω sind es 12 V je Ampere. Bei 1 A ist nichts mehr übrig.\n\n**Warum gilt gerade der Schnittpunkt?** Die Lampe erlaubt nur Punkte auf ihrer Kurve. Quelle und Widerstand erlauben nur Punkte auf der Geraden. Beide sind vom selben Strom durchflossen und müssen sich über die Spannung an der Lampe einig sein. Das gelingt nur dort, wo sich die Linien treffen.\n\n**Stellt sich dieser Punkt von selbst ein?** Ja, sehr schnell. Beim Einschalten ist der Draht kalt, sein Widerstand klein und der Strom groß. Er heizt sich auf, der Widerstand steigt, der Strom sinkt. Nach wenigen Zehntelsekunden halten sich Heizung und Abstrahlung die Waage. Wäre der Draht kurz zu heiß, würde sein Widerstand größer. Der Strom sänke dann etwas, und der Draht kühlte wieder auf seinen Punkt ab. Der Arbeitspunkt ist also stabil.\n\n**Warum versagt die Rechnung mit festen 12 Ω?** 12 Ω hat die Lampe nur bei 6 V. Bei 3,3 V sind es etwa 9,2 Ω, bei 1,4 V rund 6,2 Ω. Wer mit 12 Ω weiterrechnet, gibt der Lampe zu viel Spannung. Beim zu kleinen Vorwiderstand ist es umgekehrt: Der Draht ist heißer als normal, hat mehr als 12 Ω und bekommt mehr als gerechnet. Die Lampe verstärkt den Fehler also in beide Richtungen.\n\n**Was verrät ein Voltmeter über einen Fehler?** Misst man an einem Bauteil die volle Spannung der Quelle, ist genau dort der Stromkreis unterbrochen. Alle anderen Teile sind heil, denn sonst käme die Spannung gar nicht bis zur Messstelle. Misst man an einem Bauteil 0 V, obwohl Strom fließt, ist es überbrückt. So findet man in einer Lichterkette die kaputte Lampe, ohne eine einzige herauszudrehen.\n\n**Warum steigt die Gerade nach links?** Viele erwarten, dass mehr Spannung mehr Strom bedeutet. Das gilt für jedes Bauteil allein. Auf der Achse steht hier aber die Spannung an der Lampe. Hat sie viel, bleibt für den Widerstand wenig, und durch ihn fließt dann nur wenig Strom. Die Gerade ist die Kennlinie des Widerstands, von rechts nach links gelesen.\n\n**Wie genau muss man zeichnen?** Auf Millimeterpapier reicht es für zwei Stellen. Nimm einen großen Maßstab und einen spitzen Stift. Beschrifte beide Achsen mit Größe und Einheit, damit jeder deine Zeichnung lesen kann. Prüfe danach mit Zahlen: Spannung am Widerstand ist Strom mal Widerstand, dazu die Lampenspannung, zusammen 12 V. Weicht die Summe um mehr als ein paar Zehntel ab, hast du falsch abgelesen.\n\n**Gibt es Bauteile mit mehreren Schnittpunkten?** Ja. Manche Kennlinien steigen, fallen und steigen wieder. Dann kann die Schaltung mehrere Zustände haben, und es kommt auf die Vorgeschichte an. Eine Glühlampe hat aber immer genau einen Punkt, weil ihre Kurve nur steigt und die Gerade nur fällt.',
    zh: '**灯泡的曲线为什么是弯的？** 在热的灯丝里，金属原子振动得更厉害，更妨碍电子移动。电阻随温度升高。所以电压加倍时，电流的增加不到一倍。曲线越来越平。\n\n**直线从哪里来？** 它描述灯泡以外的一切，也就是电源和电阻。没有电流时，电阻上没有电压，灯泡会得到全部 12 V。电流每增加一点，电阻就多占一些电压，留给灯泡的就更少。12 Ω 时，每安培占 12 V。到 1 A 时就什么也不剩了。\n\n**为什么偏偏是交点？** 灯泡只允许自己曲线上的点，电源和电阻只允许直线上的点。通过两者的是同一电流，对灯泡上的电压也必须一致。只有两线相交处才做得到。\n\n**这个点会自动出现吗？** 会，而且很快。刚接通时灯丝是冷的，电阻小，电流大。它变热，电阻上升，电流下降。零点几秒以后，发热和散热达到平衡。如果灯丝一时过热，电阻就变大，电流略降，灯丝又冷却回到这一点。所以工作点是稳定的。\n\n**按固定 12 Ω 计算为什么不对？** 灯泡只有在 6 V 时才是 12 Ω。3.3 V 时约 9.2 Ω，1.4 V 时约 6.2 Ω。继续用 12 Ω 计算，就会给灯泡过多的电压。串联电阻太小时正相反：灯丝比平时热，电阻大于 12 Ω，得到的电压比算出的多。也就是说，灯泡在两个方向上都使偏差变大。\n\n**电压表怎样透露故障？** 如果在某个元件上测到电源的全部电压，电路就正是在那里断开的。其它部分都完好，否则电压根本到不了测量处。如果有电流而某元件上是 0 V，它就被短接了。这样，不用拧下任何灯泡，就能找到灯串里坏的那一盏。\n\n**直线为什么向左上升？** 许多人以为电压越大电流越大。这对单个元件成立。但这里横轴是灯泡上的电压。灯泡得到的多，留给电阻的就少，通过它的电流也就小。这条直线其实是电阻的特性线，只是从右往左读。\n\n**要画得多准？** 用毫米方格纸，足够得到两位数字。比例要大，铅笔要尖。两条轴都要标上物理量和单位，让别人也能看懂。然后用数字检验：电阻上的电压等于电流乘电阻，加上灯泡的电压，一共 12 V。如果相差超过零点几伏，就是读错了。\n\n**有没有多个交点的元件？** 有。有些特性曲线先升、再降、又升。这时电路可以有几种状态，取决于之前发生过什么。但白炽灯总是正好只有一个点，因为它的曲线只升，直线只降。',
    en: '**Why is the lamp curve bent?** In the hot wire the metal atoms vibrate more strongly and disturb the moving electrons more. The resistance grows with temperature. So if you double the voltage, the current rises by less than double. The curve gets flatter and flatter.\n\n**Where does the straight line come from?** It describes everything except the lamp, that is source and resistor. If no current flows, there is no voltage at the resistor, and the lamp would get the full 12 V. With every further ampere the resistor takes more voltage for itself and less is left for the lamp. At 12 Ω it is 12 V per ampere. At 1 A nothing is left.\n\n**Why is it the intersection that counts?** The lamp allows only points on its curve. Source and resistor allow only points on the line. The same current flows through both, and they must agree on the voltage across the lamp. That works only where the lines meet.\n\n**Does this point come about by itself?** Yes, very quickly. When switched on the wire is cold, its resistance small and the current large. It heats up, the resistance rises, the current falls. After a few tenths of a second heating and radiation balance. If the wire were too hot for a moment, its resistance would be larger. The current would then fall a little, and the wire would cool back to its point. So the operating point is stable.\n\n**Why does the calculation with a fixed 12 Ω fail?** The lamp has 12 Ω only at 6 V. At 3.3 V it is about 9.2 Ω, at 1.4 V about 6.2 Ω. If you go on calculating with 12 Ω, you give the lamp too much voltage. With too small a series resistor it is the other way round: the wire is hotter than normal, has more than 12 Ω and gets more than calculated. So the lamp increases the error in both directions.\n\n**What does a voltmeter reveal about a fault?** If you measure the full voltage of the source across a component, the circuit is broken exactly there. All the other parts are intact, otherwise the voltage would not reach the measuring point at all. If you measure 0 V across a component although current flows, it is bridged. That is how you find the broken lamp in a string of lights without unscrewing a single one.\n\n**Why does the line rise to the left?** Many expect more voltage to mean more current. That is true for each component on its own. But here the axis shows the voltage across the lamp. If the lamp has a lot, little is left for the resistor, and then only little current flows through it. The line is the characteristic of the resistor, read from right to left.\n\n**How exactly do you have to draw?** On graph paper it is good enough for two digits. Take a large scale and a sharp pencil. Label both axes with quantity and unit so that everyone can read your drawing. Then check with numbers: the voltage at the resistor is current times resistance, plus the voltage of the lamp, together 12 V. If the sum is off by more than a few tenths, you have misread.\n\n**Are there components with several intersections?** Yes. Some characteristics rise, fall and rise again. Then the circuit can have several states, and it depends on what happened before. A filament lamp, however, always has exactly one point, because its curve only rises and the line only falls.'
  },
  formula: {
    intro: { de: 'Die Gerade von Quelle und Vorwiderstand:', zh: '电源和串联电阻的直线：', en: 'The line of source and series resistor:' },
    eq: 'I = (U_Quelle − U_Lampe) / R',
    read: {
      de: 'Der Strom ist die Spannung, die für den Widerstand übrig bleibt, geteilt durch den Widerstand.',
      zh: '电流等于留给电阻的电压除以电阻。',
      en: 'The current is the voltage left for the resistor, divided by the resistance.'
    },
    symbols: [
      ['U_Quelle', { de: 'Spannung der Quelle, hier 12 V', zh: '电源电压，这里 12 V', en: 'voltage of the source, here 12 V' }],
      ['U_Lampe', { de: 'Spannung an der Lampe', zh: '灯泡上的电压', en: 'voltage across the lamp' }],
      ['R', { de: 'Vorwiderstand in Ω', zh: '串联电阻，单位 Ω', en: 'series resistance in Ω' }]
    ],
    example: {
      de: 'R = 24 Ω, abgelesen U_Lampe = 3,3 V: I = (12 − 3,3) V : 24 Ω ≈ 0,36 A. Das passt zur Kurve.',
      zh: 'R = 24 Ω，读出 U_Lampe = 3.3 V：I = (12 − 3.3) V ÷ 24 Ω ≈ 0.36 A。与曲线相符。',
      en: 'R = 24 Ω, reading U_Lampe = 3.3 V: I = (12 − 3.3) V : 24 Ω ≈ 0.36 A. That fits the curve.'
    },
    deeper: {
      de: 'Auch ohne Zeichnung geht es, durch Probieren mit System. Rate eine Lampenspannung, berechne den Strom aus der Kurve und aus der Geraden. Ist der Strom der Lampe größer, war die Spannung zu hoch geraten. Halbiere jedes Mal den Bereich, in dem die Lösung liegt. Nach zehn Schritten ist er auf ein Tausendstel geschrumpft, denn 2 · 2 · … zehnmal ergibt 1024. Genau so rechnet auch die Simulation. Das Modell der Kurve lautet: Strom = 0,5 A mal (U : 6 V) hoch 0,55.',
      zh: '不画图也行，用有条理的试探法。猜一个灯泡电压，分别由曲线和直线算出电流。如果灯泡的电流更大，说明电压猜高了。每次把解所在的范围减半。十步以后，范围缩小到约千分之一，因为 2 连乘十次是 1024。模拟程序正是这样算的。曲线的模型是：电流 = 0.5 A ×（U ÷ 6 V）的 0.55 次方。',
      en: 'It also works without a drawing, by systematic trial. Guess a lamp voltage, calculate the current from the curve and from the line. If the current of the lamp is larger, the guess was too high. Halve the range in which the solution lies each time. After ten steps it has shrunk to about a thousandth, because 2 · 2 · … ten times gives 1024. That is exactly how the simulation calculates. The model of the curve is: current = 0.5 A times (U : 6 V) to the power of 0.55.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelter Vorwiderstand, halber Strom.“', zh: '“串联电阻加倍，电流就减半。”', en: '“Twice the series resistor, half the current.”' },
      fix: {
        de: 'Die Lampe liegt auch noch im Kreis und ändert sich mit. Von 12 Ω auf 24 Ω sinkt der Strom nur von 0,5 A auf 0,36 A.',
        zh: '电路里还有灯泡，它也跟着变。从 12 Ω 到 24 Ω，电流只从 0.5 A 降到 0.36 A。',
        en: 'The lamp is also in the circuit and changes too. From 12 Ω to 24 Ω the current falls only from 0.5 A to 0.36 A.'
      }
    },
    {
      claim: { de: '„An einer kaputten Lampe misst man 0 V.“', zh: '“坏灯泡两端测到 0 V。”', en: '“Across a broken lamp you measure 0 V.”' },
      fix: {
        de: 'In einer Reihe liegt an der Lücke die volle Spannung der Quelle. Null ist nur der Strom.',
        zh: '在串联电路中，断口处是电源的全部电压。为零的只是电流。',
        en: 'In a series circuit the full voltage of the source lies across the gap. Only the current is zero.'
      }
    },
    {
      claim: { de: '„Auf der Lampe steht 6 V, also hat sie immer 6 V.“', zh: '“灯泡上标着 6 V，所以它总是 6 V。”', en: '“The lamp says 6 V, so it always has 6 V.”' },
      fix: {
        de: 'Das ist die Spannung, für die sie gebaut ist. Wie viel sie wirklich bekommt, entscheidet die Schaltung.',
        zh: '那是它设计使用的电压。实际得到多少，由电路决定。',
        en: 'That is the voltage it is built for. How much it really gets is decided by the circuit.'
      }
    }
  ],
  life: {
    de: '**Leuchtdioden:** Sie brauchen fast immer einen Vorwiderstand, denn ihre Kurve ist sehr steil. Schon 0,2 V zu viel können sie zerstören.\n\n**Alte Lichterketten:** Brennt eine Lampe durch, wird alles dunkel. Manche Lämpchen überbrücken sich dann selbst, und die übrigen leuchten etwas heller weiter.\n\n**Solarzelle:** Auch sie hat eine krumme Kennlinie. Der Laderegler sucht ständig den Punkt mit der größten Leistung.\n\n**Zum Ausprobieren:** Nimm eine 4,5-V-Batterie und zwei gleiche Lämpchen in Reihe. Drehe eines heraus und miss die Spannung an der leeren Fassung.',
    zh: '**发光二极管：** 几乎总要串联一个电阻，因为它的曲线非常陡。电压只高 0.2 V 就可能把它烧坏。\n\n**老式灯串：** 一盏烧断，全部熄灭。有些小灯泡这时会自动短接，其余的继续发光，而且稍亮一些。\n\n**太阳能电池：** 它的特性曲线也是弯的。充电控制器不断寻找功率最大的那个点。\n\n**动手试试：** 用 4.5 V 电池，把两个相同的小灯泡串联。拧下一个，测量空灯座两端的电压。',
    en: '**Light-emitting diodes:** they almost always need a series resistor, because their curve is very steep. As little as 0.2 V too much can destroy them.\n\n**Old strings of lights:** if one lamp burns out, everything goes dark. Some small lamps then bridge themselves, and the others go on shining a little more brightly.\n\n**Solar cell:** it has a bent characteristic too. The charge controller constantly looks for the point with the greatest power.\n\n**Try it out:** take a 4.5 V battery and two identical small lamps in series. Unscrew one and measure the voltage across the empty socket.'
  },
  quiz: [
    {
      q: {
        de: 'Eine rote Leuchtdiode soll bei 2 V und 0,02 A an 5 V betrieben werden. Welcher Vorwiderstand passt?',
        zh: '一只红色发光二极管要在 2 V、0.02 A 下工作，电源 5 V。串联多大的电阻？',
        en: 'A red light-emitting diode is to run at 2 V and 0.02 A on 5 V. Which series resistor fits?'
      },
      options: [{ de: '150 Ω', zh: '150 Ω', en: '150 Ω' }, { de: '100 Ω', zh: '100 Ω', en: '100 Ω' }, { de: '250 Ω', zh: '250 Ω', en: '250 Ω' }],
      answer: 0,
      explain: { de: '(5 V − 2 V) : 0,02 A = 150 Ω.', zh: '(5 V − 2 V) ÷ 0.02 A = 150 Ω。', en: '(5 V − 2 V) : 0.02 A = 150 Ω.' }
    },
    {
      q: {
        de: 'Eine Lampe, ein Widerstand und ein **offener** Schalter liegen in Reihe an 12 V. Was zeigt ein ideales Voltmeter am Schalter?',
        zh: '灯泡、电阻和一个**断开的**开关串联在 12 V 上。理想电压表在开关两端显示多少？',
        en: 'A lamp, a resistor and an **open** switch are in series on 12 V. What does an ideal voltmeter across the switch show?'
      },
      options: [{ de: '0 V', zh: '0 V', en: '0 V' }, { de: '4 V', zh: '4 V', en: '4 V' }, { de: '12 V', zh: '12 V', en: '12 V' }],
      answer: 2,
      explain: { de: 'Der offene Schalter ist die Lücke im Kreis.', zh: '断开的开关就是电路的断口。', en: 'The open switch is the gap in the circuit.' }
    },
    {
      q: {
        de: 'Die Modelllampe liegt mit 18 Ω in Reihe an 12 V. Mit festen 12 Ω gerechnet bekäme sie 4,8 V. Was stimmt?',
        zh: '模型灯泡与 18 Ω 串联在 12 V 上。按固定 12 Ω 计算会得到 4.8 V。哪个正确？',
        en: 'The model lamp is in series with 18 Ω on 12 V. Calculated with a fixed 12 Ω it would get 4.8 V. What is true?'
      },
      options: [
        { de: 'Sie bekommt genau 4,8 V.', zh: '它正好得到 4.8 V。', en: 'It gets exactly 4.8 V.' },
        { de: 'Sie bekommt weniger als 4,8 V.', zh: '它得到的少于 4.8 V。', en: 'It gets less than 4.8 V.' },
        { de: 'Sie bekommt mehr als 6 V.', zh: '它得到的多于 6 V。', en: 'It gets more than 6 V.' }
      ],
      answer: 1,
      explain: { de: 'Unter 6 V ist der Draht kühler und hat weniger als 12 Ω.', zh: '低于 6 V 时灯丝较冷，电阻小于 12 Ω。', en: 'Below 6 V the wire is cooler and has less than 12 Ω.' }
    }
  ],
  ledger: [
    {
      v: 8.4,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return p(6)
},
      note: 'V'
    },
    {
      v: 3.3,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return p(24)
},
      note: 'V'
    },
    {
      v: 1.4,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return p(48)
},
      note: 'V'
    },
    {
      v: 0.6,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return (12 - p(6)) / 6
},
      note: 'A'
    },
    {
      v: 0.36,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return (12 - p(24)) / 24
},
      note: 'A'
    },
    {
      v: 0.22,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return (12 - p(48)) / 48
},
      note: 'A'
    },
    {
      v: 8,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return 12 * 12 / 18
},
      note: 'V'
    },
    {
      v: 4,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return 12 * 12 / 36
},
      note: 'V'
    },
    {
      v: 2.4,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return 12 * 12 / 60
},
      note: 'V'
    },
    {
      v: 9.2,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return p(24) / ((12 - p(24)) / 24)
},
      note: 'Ω'
    },
    {
      v: 6.2,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return p(48) / ((12 - p(48)) / 48)
},
      note: 'Ω'
    },
    {
      v: 150,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return 3 / 0.02
},
      note: 'Ω'
    },
    {
      v: 4.8,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return 12 * 12 / 30
},
      note: 'V'
    },
    {
      v: 1024,
      calc: function anonymous(
) {
const p = R => { let a = 0, b = 12; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (0.5 * (m / 6) ** 0.55 < (12 - m) / R) a = m; else b = m; } return a; }; return 2 ** 10
},
      note: ''
    }
  ]
});
