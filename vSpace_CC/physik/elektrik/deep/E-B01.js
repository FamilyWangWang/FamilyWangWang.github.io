/* E-B01 · Wissen: Schaltzeichen und Schaltpläne / 电路符号与电路图 / Circuit symbols and diagrams */
Lab.deep({
  id: 'E-B01',
  lead: {
    de: 'Ein [[schaltplan]] ist eine Landkarte für Strom: Er zeigt nur, **wie** die Bauteile miteinander verbunden sind, nicht, wo sie wirklich liegen. Dafür benutzt man überall auf der Welt dieselben genormten [[schaltzeichen]] und gerade Leitungen.',
    zh: '[[schaltplan]]就像电流的地图：它只表示元件**怎样**相互连接，不表示它们实际放在哪里。为此，全世界都使用同样的统一[[schaltzeichen]]和笔直的导线。',
    en: 'A [[schaltplan]] is a map for electricity: it shows only **how** the parts are connected, not where they really lie. For this, everyone in the world uses the same standard symbols ([[schaltzeichen]]) and straight lines for wires.'
  },
  seen: {
    de: `Am Anfang sahst du im 3D-Bild eine Lampe, ein Amperemeter und ein Voltmeter an der Quelle (6 V). Unter dem Bild stand der Schaltplan dazu – dieselbe Schaltung, aber ganz einfach gezeichnet.

In der ersten Aufgabe solltest du **zwei Lampen in Reihe** aufbauen. Im Schaltplan sah man sofort: Die Leitung führt von der Quelle durch das Amperemeter, durch die eine Lampe, durch die andere und zurück. Es gibt nur **einen** Weg für den Strom.

In der zweiten Aufgabe waren **eine Lampe und ein Widerstand parallel** geschaltet. An zwei dicken Punkten, den [[knoten]], teilt sich die Leitung in zwei Wege und führt wieder zusammen. Das Voltmeter hing parallel zum Widerstand und zeigte 6 V – dieselbe Spannung wie an der Quelle.

Die Schaltzeichen, die du dabei gelernt hast:

<ul><li>Quelle: zwei Striche, ein langer dünner (Pluspol) und ein kurzer dicker (Minuspol)</li><li>Glühlampe: Kreis mit Kreuz</li><li>Schalter: Linie mit schräg abgehobenem Stück (im Plan: offen)</li><li>Widerstand: Rechteck</li><li>Amperemeter: Kreis mit „A“, Voltmeter: Kreis mit „V“</li></ul>`,
    zh: `一开始，3D 画面里是一个灯泡、一个电流表，以及接在电源两端（6 V）的电压表。画面下方是对应的电路图——同一个电路，但画得非常简单。

第一个任务是搭出**两个灯泡串联**。在电路图上一眼就能看出：导线从电源出发，经过电流表、一个灯泡、另一个灯泡，再回到电源。电流只有**一条**通路。

第二个任务里，**一个灯泡和一个电阻并联**。在两个粗圆点，也就是[[knoten]]处，导线分成两条路，随后又合在一起。电压表与电阻并联，示数是 6 V——和电源两端一样。

你在这里认识的电路符号：

<ul><li>电源：两条线，长而细的是正极，短而粗的是负极</li><li>灯泡：圆圈里画叉</li><li>开关：一段线上有一个斜着抬起的部分（图中为断开状态）</li><li>电阻：长方形</li><li>电流表：圆圈里写“A”；电压表：圆圈里写“V”</li></ul>`,
    en: `At the start the 3D view showed a bulb, an ammeter and a voltmeter across the source (6 V). Under the picture was the diagram of it – the same circuit, drawn very simply.

In the first task you built **two bulbs in series**. In the diagram you saw at once: the wire runs from the source through the ammeter, through one bulb, through the other and back. There is only **one** path for the current.

In the second task **a bulb and a resistor were in parallel**. At two thick dots, the [[knoten]], the wire splits into two paths and joins again. The voltmeter was in parallel with the resistor and showed 6 V – the same voltage as at the source.

The symbols you met:

<ul><li>source: two lines, a long thin one (positive) and a short thick one (negative)</li><li>bulb: circle with a cross</li><li>switch: a line with a slanted lifted piece (in the diagram: open)</li><li>resistor: rectangle</li><li>ammeter: circle with “A”, voltmeter: circle with “V”</li></ul>`
  },
  why: {
    de: `Ein echter Versuchsaufbau sieht wild aus: Kabel liegen kreuz und quer, Lampen stehen irgendwo. Entscheidend ist aber nur, **welches Bauteil an welches angeschlossen ist**. Genau das hält der Schaltplan fest. Darum darf man Leitungen gerade zeichnen, Bauteile umordnen und trotzdem dieselbe Schaltung meinen. Mit dem Plan kann jeder – auch jemand in einem anderen Land – die Schaltung nachbauen.

Damit das klappt, müssen alle dieselben Zeichen benutzen. Deshalb sind sie genormt.

Zwei Regeln helfen beim Lesen. **Erstens:** Ein dicker Punkt auf einer Leitung ist ein Knoten, dort sind die Leitungen verbunden. Kreuzen sich zwei Leitungen ohne Punkt, berühren sie sich nicht. **Zweitens:** Verfolge mit dem Finger den Weg des Stroms. Führt er an keiner Stelle auseinander, sind die Bauteile in Reihe. Teilt er sich an einem Knoten in zwei Wege, die sich an einem zweiten Knoten wieder treffen, sind die Bauteile in den beiden Wegen parallel.

Messgeräte folgen ebenfalls einer Regel: Das Amperemeter misst den Strom, der **hindurchfließt**, darum wird es **in Reihe** in die Leitung eingebaut. Das Voltmeter misst den Unterschied zwischen zwei Punkten, darum wird es **parallel** zu dem Bauteil angeschlossen, dessen Spannung du wissen willst.`,
    zh: `真实的实验装置看起来很乱：导线横七竖八，灯泡摆在随便什么地方。真正重要的只是**哪个元件和哪个元件相连**，电路图记录的正是这一点。所以导线可以画成直线，元件的位置也可以重新排列，表示的仍然是同一个电路。有了电路图，任何人——哪怕在另一个国家——都能把电路重新搭出来。

要做到这一点，大家必须使用同样的符号，所以符号是统一规定的。

读图时有两条规则。**第一：** 导线上的粗圆点是节点，导线在那里相连；两条导线交叉而没有圆点，则互不接触。**第二：** 用手指沿着电流的路线走一遍。如果在任何地方都不分叉，这些元件就是串联；如果在一个节点处分成两条路，而两条路在第二个节点又汇合，两条路上的元件就是并联。

测量仪表也有规则：电流表测量**流过**它的电流，所以要**串联**在导线中；电压表测量两点之间的差，所以要**并联**在你想知道电压的那个元件两端。`,
    en: `A real experiment looks messy: cables lie every which way, bulbs stand anywhere. What matters is only **which part is connected to which**. That is exactly what the diagram records. So you may draw wires straight and move parts around and still mean the same circuit. With the diagram anyone – even in another country – can build the circuit again.

For that, everybody must use the same signs. That is why they are standardised.

Two rules help with reading. **First:** a thick dot on a wire is a junction; the wires are connected there. If two wires cross without a dot, they do not touch. **Second:** follow the path of the current with your finger. If it never splits, the parts are in series. If it divides at a junction into two paths that meet again at a second junction, the parts in the two paths are in parallel.

Meters follow a rule too: the ammeter measures the current that **flows through** it, so it is placed **in series** in the wire. The voltmeter measures the difference between two points, so it is connected **in parallel** with the part whose voltage you want to know.`
  },
  mistakes: [
    {
      claim: { de: '„Zwei Leitungen, die sich im Schaltplan kreuzen, sind verbunden.“', zh: '“电路图里交叉的两条导线是相连的。”', en: '"Two wires that cross in a diagram are connected."' },
      fix: {
        de: 'Nur ein dicker Punkt (Knoten) bedeutet eine Verbindung. Kreuzen sich Leitungen ohne Punkt, gehen sie nur aneinander vorbei.',
        zh: '只有粗圆点（节点）才表示相连。导线交叉而没有圆点，只是互相越过，并不接触。',
        en: 'Only a thick dot (junction) means a connection. Wires that cross without a dot simply pass each other.'
      }
    },
    {
      claim: { de: '„Der Schaltplan zeigt, wo die Bauteile auf dem Tisch liegen.“', zh: '“电路图表示元件在桌子上放在哪里。”', en: '"The diagram shows where the parts lie on the table."' },
      fix: {
        de: 'Er zeigt nur die Verbindungen. Zwei Lampen können im Plan nebeneinander stehen und auf dem Tisch weit voneinander entfernt sein – es ist trotzdem dieselbe Schaltung.',
        zh: '电路图只表示连接关系。两个灯泡在图上可以并排，在桌上却可以相隔很远——仍然是同一个电路。',
        en: 'It shows only the connections. Two bulbs can stand side by side in the diagram and far apart on the table – it is still the same circuit.'
      }
    },
    {
      claim: { de: '„Der Kreis mit dem Buchstaben A ist eine Lampe, die Strom anzeigt.“', zh: '“圆圈里写‘A’的是一个会显示电流的灯泡。”', en: '"The circle with an ‘A’ is a bulb that shows the current."' },
      fix: {
        de: 'Eine Lampe ist ein Kreis mit **Kreuz**. Ein Kreis mit „A“ ist das Amperemeter und ein Kreis mit „V“ das Voltmeter; beide sind Messgeräte.',
        zh: '灯泡是圆圈里画**叉**。圆圈里写“A”的是电流表，写“V”的是电压表，它们都是测量仪表。',
        en: 'A bulb is a circle with a **cross**. A circle with “A” is the ammeter and a circle with “V” the voltmeter; both are meters.'
      }
    },
    {
      claim: { de: '„Das Voltmeter baut man wie das Amperemeter in die Leitung ein.“', zh: '“电压表和电流表一样，要接进导线里面。”', en: '"The voltmeter is placed into the wire like the ammeter."' },
      fix: {
        de: 'Das Amperemeter kommt in Reihe, das Voltmeter parallel zum Bauteil. Im Schaltplan erkennst du das: Das Voltmeter hängt an zwei Punkten auf den beiden Seiten des Bauteils, nicht mitten im Weg des Stroms.',
        zh: '电流表串联，电压表与元件并联。在电路图上很容易看出：电压表接在元件两侧的两个点之间，而不在电流的必经之路上。',
        en: 'The ammeter goes in series, the voltmeter in parallel with the part. In the diagram you can see it: the voltmeter hangs between two points on either side of the part, not in the middle of the current\'s path.'
      }
    }
  ],
  life: {
    de: `**Hausinstallation:** Elektriker bauen nach Plänen. In Bauplänen stehen Zeichen für Steckdosen, Schalter und Lampen, damit jeder Handwerker dieselbe Anlage versteht.

**Reparatur und Bau:** Zu vielen Geräten gehört ein Schaltplan. Ein Techniker liest ihn, findet die Stelle, an der etwas nicht verbunden ist, und kann den Fehler suchen, ohne alle Leitungen zu verfolgen.

**Messen:** Messgeräte tragen auf ihrer Skala oder dem Display oft dieselben Zeichen A und V – und die Regel „Strom in Reihe, Spannung parallel“ gilt überall.

Im nächsten Experiment (UND- und ODER-Schaltung) setzt du dein Wissen ein: Du liest und baust Schaltungen mit zwei Schaltern.`,
    zh: `**住宅电路：** 电工按图施工。建筑图纸上有插座、开关和灯的符号，每位工人看到的都是同一套线路。

**维修与制造：** 很多设备都附有电路图。技术人员读图，找出哪里没有连上，不必把每根导线都追一遍就能查找故障。

**测量：** 仪表的刻度或显示屏上常常同样标着 A 和 V——“电流串联，电压并联”的规则到处适用。

在下一个实验（与电路和或电路）中，你要运用这些知识：读出并搭建带两个开关的电路。`,
    en: `**House wiring:** electricians build from plans. Building plans have signs for sockets, switches and lamps, so every tradesperson understands the same installation.

**Repair and making:** many devices come with a circuit diagram. A technician reads it, finds the place where something is not connected, and can look for the fault without following every wire.

**Measuring:** meters often carry the same letters A and V on their scale or display – and the rule "current in series, voltage in parallel" applies everywhere.

In the next experiment (AND and OR circuits) you use what you know: you read and build circuits with two switches.`
  },
  quiz: [
    {
      q: { de: 'In einem Schaltplan kreuzen sich zwei Leitungen. An der Kreuzung ist **kein** dicker Punkt. Was gilt?', zh: '电路图中两条导线交叉，交叉处**没有**粗圆点。下列哪个说法正确？', en: 'In a diagram two wires cross. There is **no** thick dot at the crossing. What is true?' },
      options: [
        { de: 'Die Leitungen sind nicht miteinander verbunden.', zh: '这两条导线没有相连。', en: 'The wires are not connected to each other.' },
        { de: 'Die Leitungen sind verbunden, der Strom verzweigt sich.', zh: '两条导线相连，电流在此分支。', en: 'The wires are connected, the current branches.' },
        { de: 'Dort sitzt ein Widerstand.', zh: '那里有一个电阻。', en: 'There is a resistor there.' }
      ],
      answer: 0,
      explain: { de: 'Nur ein dicker Punkt kennzeichnet einen Knoten. Ohne Punkt gehen die Leitungen aneinander vorbei. Ein Widerstand wäre ein Rechteck.', zh: '只有粗圆点才表示节点。没有圆点，导线只是互相越过。电阻则应画成长方形。', en: 'Only a thick dot marks a junction. Without a dot the wires simply pass each other. A resistor would be drawn as a rectangle.' }
    },
    {
      q: { de: 'Du willst die Spannung an einem Widerstand messen. Wie wird das Voltmeter im Schaltplan angeschlossen?', zh: '你想测量某个电阻两端的电压。电压表在电路图中应怎样连接？', en: 'You want to measure the voltage across a resistor. How is the voltmeter connected in the diagram?' },
      options: [
        { de: 'Parallel zum Widerstand, an dessen beiden Seiten.', zh: '与电阻并联，接在电阻的两侧。', en: 'In parallel with the resistor, on both its sides.' },
        { de: 'In Reihe mit dem Widerstand, mitten in der Leitung.', zh: '与电阻串联，接在导线中间。', en: 'In series with the resistor, in the middle of the wire.' },
        { de: 'Direkt an den Pluspol, sonst nirgends.', zh: '只接到正极，别处都不接。', en: 'Only to the positive terminal, nowhere else.' }
      ],
      answer: 0,
      explain: { de: 'Das Voltmeter misst den Unterschied zwischen zwei Punkten. Darum muss es an beiden Seiten des Bauteils angeschlossen sein, parallel dazu.', zh: '电压表测量两点之间的差，所以必须接在元件两侧，与元件并联。', en: 'The voltmeter measures the difference between two points. So it must be connected to both sides of the part, in parallel with it.' }
    },
    {
      q: { de: 'Im Schaltplan teilt sich der Weg an einem Knoten in zwei Wege, auf jedem Weg liegt eine Lampe; die Wege treffen sich an einem zweiten Knoten wieder. Wie sind die beiden Lampen geschaltet?', zh: '电路图中，电流在一个节点分成两条路，每条路上各有一个灯泡；两条路在第二个节点又汇合。两个灯泡是怎样连接的？', en: 'In a diagram the path splits at a junction into two paths with one bulb on each; the paths meet again at a second junction. How are the two bulbs connected?' },
      options: [
        { de: 'Parallel.', zh: '并联。', en: 'In parallel.' },
        { de: 'In Reihe.', zh: '串联。', en: 'In series.' },
        { de: 'Gar nicht, sie sind nicht im Stromkreis.', zh: '都没有接入电路。', en: 'Not at all, they are not in the circuit.' }
      ],
      answer: 0,
      explain: { de: 'Lampen in zwei getrennten Wegen zwischen denselben zwei Knoten sind parallel. In Reihe wären sie nur, wenn der Strom durch beide nacheinander flösse.', zh: '位于同样两个节点之间、两条分开的路上的灯泡是并联的。只有电流相继流过两者时才是串联。', en: 'Bulbs in two separate paths between the same two junctions are in parallel. They would be in series only if the current flowed through both one after the other.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => 6, note: 'source voltage U in V (lesson sim default)' }
  ]
});
