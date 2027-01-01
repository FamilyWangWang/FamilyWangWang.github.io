/* E-C22 · Wissen: Ströme teilen sich auf */
Lab.deep({
  id: 'E-C22',
  lead: {
    de: 'In einem Seil aus parallelen Drähten hat jeder Draht dieselbe Spannung. Daraus folgt, wie sich der Strom aufteilt und warum ein Vogel auf der Leitung sicher sitzt.',
    zh: '在由并联导线组成的电缆中，每根导线两端的电压相同。由此可知电流怎样分配，以及鸟为什么能安全地站在电线上。',
    en: 'In a cable of parallel strands each strand has the same voltage. From this follows how the current divides and why a bird sits safely on the line.'
  },
  seen: {
    de: 'Modellseil: Aluminiumdraht 0,7 Ω/km, Gesamtstrom 700 A.\n\n<table><tr><th>Seil</th><th>Widerstand</th><th>Strom je Aluminiumdraht</th><th>Wärme je Kilometer</th></tr><tr><td>7 Drähte</td><td>0,1 Ω/km</td><td>100 A</td><td>49 kW</td></tr><tr><td>6 Drähte</td><td>0,117 Ω/km</td><td>117 A</td><td>57 kW</td></tr><tr><td>1 Draht</td><td>0,7 Ω/km</td><td>700 A</td><td>343 kW</td></tr></table>\n\nMit einem Stahldraht in der Mitte, sechsfacher Widerstand, sind es 0,114 Ω/km, und durch den Stahl gehen 2,7 % des Stroms. Zwischen Vogelfüßen mit 5 cm Abstand liegen 3,5 mV.',
    zh: '模型电缆：铝线 0.7 Ω/km，总电流 700 A。\n\n<table><tr><th>电缆</th><th>电阻</th><th>每根铝线的电流</th><th>每千米发热</th></tr><tr><td>7 根</td><td>0.1 Ω/km</td><td>100 A</td><td>49 kW</td></tr><tr><td>6 根</td><td>0.117 Ω/km</td><td>117 A</td><td>57 kW</td></tr><tr><td>1 根</td><td>0.7 Ω/km</td><td>700 A</td><td>343 kW</td></tr></table>\n\n中间换成电阻为六倍的钢线，电阻为 0.114 Ω/km，钢线通过 2.7% 的电流。鸟的两脚相距 5 cm 时，之间的电压是 3.5 mV。',
    en: 'Model cable: aluminium strand 0.7 Ω/km, total current 700 A.\n\n<table><tr><th>cable</th><th>resistance</th><th>current per aluminium strand</th><th>heat per kilometre</th></tr><tr><td>7 strands</td><td>0.1 Ω/km</td><td>100 A</td><td>49 kW</td></tr><tr><td>6 strands</td><td>0.117 Ω/km</td><td>117 A</td><td>57 kW</td></tr><tr><td>1 strand</td><td>0.7 Ω/km</td><td>700 A</td><td>343 kW</td></tr></table>\n\nWith a steel strand in the middle, six times the resistance, it is 0.114 Ω/km, and 2.7% of the current go through the steel. Between bird\'s feet 5 cm apart there are 3.5 mV.'
  },
  why: {
    de: '**Warum haben alle Drähte dieselbe Spannung?** Ihre Enden sind miteinander verbunden. Am Anfang des Seils haben alle dasselbe Potenzial, am Ende auch. Der Unterschied zwischen Anfang und Ende ist deshalb für jeden Draht gleich, egal aus welchem Material er besteht.\n\n**Warum sinkt der Widerstand mit jedem Draht?** Ein zusätzlicher Draht ist ein zusätzlicher Weg. Bei gleicher Spannung fließt durch die alten Wege so viel wie vorher, und durch den neuen kommt noch etwas dazu. Mehr Gesamtstrom bei gleicher Spannung heißt: kleinerer Widerstand. Das gilt auch, wenn der neue Draht schlecht leitet.\n\n**Warum ist ein Riss gefährlicher, als er aussieht?** Von sieben Drähten fehlt nur einer, der Strom je Draht steigt nur um ein Sechstel. Die Wärme wächst aber mit dem Quadrat, also um gut ein Drittel. Heißes Aluminium wird weicher und dehnt sich, das Seil hängt tiefer durch. Reißt noch ein Draht, wird es für die übrigen noch schlimmer. Darum fliegen Drohnen und Hubschrauber die Leitungen ab und suchen nach solchen Stellen.\n\n**Wieso fließt durch den Stahl überhaupt Strom?** Strom nimmt nicht nur den besten Weg, sondern jeden. Er teilt sich so auf, dass an allen Wegen dieselbe Spannung liegt. Der schlechte Weg bekommt wenig, aber nicht nichts. Der Spruch vom „Weg des geringsten Widerstands“ führt hier in die Irre.\n\n**Warum nimmt man nicht einfach einen dicken Draht?** Bei gleicher Menge Aluminium wäre der Widerstand derselbe. Aber ein dicker Stab ist steif und bricht, wenn der Wind ihn Millionen Male hin und her biegt. Viele dünne Drähte geben nach und lassen sich auf eine Trommel wickeln. Außerdem warnt ein gerissener Einzeldraht, bevor das ganze Seil versagt.\n\n**Warum gerade sieben?** Legt man um einen runden Draht gleich dicke Drähte, passen genau sechs rundherum. Eins und sechs macht sieben. Die nächste Lage hat zwölf, dann sind es 19, danach 37. Große Seile bestehen aus mehreren solchen Lagen.\n\n**Warum spürt der Vogel nichts?** Er ist selbst ein paralleler Zweig. Neben ihm liegen 5 cm Seil mit nur fünf Millionstel Ohm. An diesem Stück fallen 3,5 mV ab, und dieselbe Spannung liegt am Vogel. Sein Körper hat viele hundert Ohm oder mehr, also fließt durch ihn so gut wie nichts. Das Seil hat zwar gegen die Erde ein hohes Potenzial. Aber beide Füße haben fast dasselbe, und nur der Unterschied treibt einen Strom.\n\n**Was lassen wir weg?** In echten Leitungen fließt Wechselstrom, und der drängt etwas nach außen. Das hilft sogar, denn in der Mitte liegt der Stahl. Die Drähte berühren sich außerdem überall, und nahe einem Riss kann der Strom auf die Nachbarn ausweichen. Eine echte Leitung wird dort nur auf einem kurzen Stück heißer. Unser Modell ist der ungünstigste Fall.\n\n**Wie prüft man ein Ergebnis im Kopf?** Der Gesamtwiderstand muss immer kleiner sein als der kleinste Einzelwiderstand. Bei lauter gleichen Drähten teilt man einfach durch ihre Anzahl. Und alle Teilströme zusammen müssen den Gesamtstrom ergeben: sechsmal 113,5 A im Aluminium und 18,9 A im Stahl sind wieder 700 A. Passt das nicht, hast du irgendwo einen Anteil vergessen.',
    zh: '**为什么所有导线的电压相同？** 它们的两端连在一起。在电缆的起点，所有导线电位相同，在终点也相同。所以起点与终点之差对每根导线都一样，不管它是什么材料。\n\n**为什么每加一根导线，电阻就变小？** 多一根导线就是多一条路。电压相同时，原来的路上电流不变，新的路上又多出一些。同样的电压、更大的总电流，就是电阻更小。即使新导线导电很差，也是如此。\n\n**为什么断一根比看上去危险？** 七根里只少了一根，每根的电流只增加六分之一。但发热按平方增长，增加了三分之一多。热的铝会变软、伸长，电缆垂得更低。再断一根，其余的就更糟。所以人们用无人机和直升机沿线检查，寻找这样的地方。\n\n**为什么钢线里也有电流？** 电流不是只走最好的路，而是每条路都走。它的分配使每条路上的电压相同。差的路分得少，但不是没有。“电流走电阻最小的路”这句话在这里会误导人。\n\n**为什么不干脆用一根粗线？** 铝的用量相同，电阻也相同。但粗棒很硬，被风来回弯折几百万次就会断。许多细线能弯曲，还能卷在大线盘上。此外，单根断裂可以在整根电缆失效之前发出警告。\n\n**为什么偏偏是七根？** 在一根圆线周围放同样粗的线，正好能放六根。一加六等于七。下一层是十二根，共 19 根，再下一层共 37 根。大电缆由好几层组成。\n\n**鸟为什么没有感觉？** 它自己也是一条并联支路。在它旁边是 5 cm 长的电缆，电阻只有百万分之五欧姆。这段电缆上的电压是 3.5 mV，鸟身上也是同样的电压。它的身体有几百欧姆甚至更多，所以几乎没有电流通过。电缆对地的电位确实很高，但两只脚的电位几乎一样，只有差别才能推动电流。\n\n**我们忽略了什么？** 真实线路中是交流电，它会略微挤向外层。这反而有利，因为中间是钢。此外，各导线到处互相接触，在断口附近，电流可以转到相邻的导线。真实线路只在那一小段更热。我们的模型是最不利的情形。\n\n**怎样心算检验结果？** 总电阻一定小于最小的那个电阻。如果导线都相同，只要除以根数。而且各支路电流加起来必须等于总电流：铝线六根各 113.5 A，加上钢线 18.9 A，又是 700 A。如果不符，就是漏算了某一份。',
    en: '**Why do all strands have the same voltage?** Their ends are connected to each other. At the beginning of the cable all have the same potential, at the end too. So the difference between beginning and end is the same for each strand, whatever material it is made of.\n\n**Why does the resistance fall with every strand?** An additional strand is an additional path. At the same voltage as much flows through the old paths as before, and something is added through the new one. More total current at the same voltage means: smaller resistance. That is true even if the new strand conducts poorly.\n\n**Why is a break more dangerous than it looks?** Only one of seven strands is missing, the current per strand rises by only a sixth. But the heat grows with the square, so by a good third. Hot aluminium gets softer and stretches, the cable sags lower. If another strand breaks, it gets even worse for the rest. That is why drones and helicopters fly along the lines and look for such places.\n\n**Why does any current flow through the steel at all?** Current does not take only the best path, it takes every path. It divides so that the same voltage lies across all paths. The poor path gets little, but not nothing. The saying about the “path of least resistance” is misleading here.\n\n**Why not simply take one thick wire?** With the same amount of aluminium the resistance would be the same. But a thick rod is stiff and breaks when the wind bends it back and forth millions of times. Many thin strands give way and can be wound onto a drum. Besides, a single broken strand gives a warning before the whole cable fails.\n\n**Why seven of all numbers?** If you place equally thick wires around a round wire, exactly six fit around it. One and six make seven. The next layer has twelve, then it is 19, after that 37. Large cables consist of several such layers.\n\n**Why does the bird feel nothing?** It is itself a parallel branch. Next to it there are 5 cm of cable with only five millionths of an ohm. Across this piece there are 3.5 mV, and the same voltage lies across the bird. Its body has many hundreds of ohms or more, so practically nothing flows through it. The cable does have a high potential compared with the ground. But both feet have almost the same one, and only the difference drives a current.\n\n**What do we leave out?** In real lines alternating current flows, and it crowds outwards a little. That even helps, because the steel is in the middle. The strands also touch each other everywhere, and near a break the current can move over to the neighbours. A real line gets hotter there only over a short piece. Our model is the worst case.\n\n**How do you check a result in your head?** The total resistance must always be smaller than the smallest single resistance. If all strands are equal, you simply divide by their number. And all partial currents together must give the total current: six times 113.5 A in the aluminium and 18.9 A in the steel are 700 A again. If that does not fit, you have forgotten a share somewhere.'
  },
  formula: {
    intro: { de: 'Für parallele Widerstände addieren sich die Kehrwerte:', zh: '并联电阻的倒数相加：', en: 'For parallel resistances the reciprocals add up:' },
    eq: '1 / R = 1 / R₁ + 1 / R₂ + 1 / R₃ + …',
    read: {
      de: 'Eins durch den Gesamtwiderstand ist die Summe aus eins durch jeden Einzelwiderstand.',
      zh: '总电阻的倒数等于各个电阻倒数之和。',
      en: 'One over the total resistance is the sum of one over each single resistance.'
    },
    symbols: [
      ['R', { de: 'Widerstand des ganzen Seils in Ω', zh: '整根电缆的电阻，单位 Ω', en: 'resistance of the whole cable in Ω' }],
      ['R₁, R₂, …', { de: 'Widerstände der einzelnen Drähte in Ω', zh: '各根导线的电阻，单位 Ω', en: 'resistances of the single strands in Ω' }]
    ],
    example: {
      de: 'Ein Kilometer Seil mit Stahlkern: 6 : 0,7 + 1 : 4,2 ≈ 8,81. Der Kehrwert ist 0,114 Ω.',
      zh: '一千米有钢芯的电缆：6 ÷ 0.7 + 1 ÷ 4.2 ≈ 8.81。倒数是 0.114 Ω。',
      en: 'One kilometre of cable with a steel core: 6 : 0.7 + 1 : 4.2 ≈ 8.81. The reciprocal is 0.114 Ω.'
    },
    deeper: {
      de: 'Was kostet die Wärme? 49 kW je Kilometer klingen nach viel. Bei 110 000 V und 700 A überträgt eine Leitung mit drei Seilen aber rund 133 000 kW. Auf 100 km gehen in drei Seilen 3 · 4900 kW = 14 700 kW verloren, das sind etwa 11 %. Mit 380 000 V bräuchte man für dieselbe Leistung nur rund 203 A, und der Verlust sänke auf unter 1 %.',
      zh: '发热损失有多大？每千米 49 kW 听起来很多。但在 110 000 V、700 A 时，三根电缆的线路输送约 133 000 kW。100 km 上三根电缆损失 3 × 4900 kW = 14 700 kW，约 11%。用 380 000 V 输送同样功率只需约 203 A，损失降到 1% 以下。',
      en: 'What does the heat cost? 49 kW per kilometre sounds like a lot. But at 110,000 V and 700 A a line with three cables transmits about 133,000 kW. Over 100 km the three cables lose 3 · 4900 kW = 14,700 kW, that is about 11%. With 380,000 V only about 203 A would be needed for the same power, and the loss would fall below 1%.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Strom nimmt nur den Weg des geringsten Widerstands.“', zh: '“电流只走电阻最小的路。”', en: '“Current takes only the path of least resistance.”' },
      fix: {
        de: 'Er nimmt alle Wege gleichzeitig. Durch den kleineren Widerstand fließt nur mehr.',
        zh: '它同时走所有的路，只是电阻小的那条路上更多。',
        en: 'It takes all paths at once. It is just that more flows through the smaller resistance.'
      }
    },
    {
      claim: { de: '„Ein zusätzlicher schlechter Draht erhöht den Widerstand.“', zh: '“再并上一根差的导线，电阻就变大。”', en: '“An additional poor wire increases the resistance.”' },
      fix: {
        de: 'Parallel dazu senkt ihn jeder Draht. Erhöhen würde er ihn nur hintereinander, in Reihe.',
        zh: '并联时，任何导线都会使电阻变小。只有首尾相接，也就是串联时才会变大。',
        en: 'In parallel every wire lowers it. It would raise it only one after the other, in series.'
      }
    },
    {
      claim: {
        de: '„Der Vogel überlebt, weil er so leicht ist oder trockene Füße hat.“',
        zh: '“鸟没事是因为它轻，或者脚是干的。”',
        en: '“The bird survives because it is so light or has dry feet.”'
      },
      fix: {
        de: 'Entscheidend ist, dass zwischen seinen Füßen fast keine Spannung liegt. Zwischen zwei Seilen hilft auch ein trockener Fuß nicht.',
        zh: '关键是两脚之间几乎没有电压。如果跨在两根电缆之间，脚再干也没用。',
        en: 'What matters is that there is almost no voltage between its feet. Between two cables a dry foot does not help either.'
      }
    }
  ],
  life: {
    de: '**Große Vögel:** Störche können mit ihren Flügeln zwei Seile oder Seil und Mast zugleich berühren. Darum muss man gefährliche Masten in Deutschland entschärfen, etwa mit Abdeckungen.\n\n**Arbeiten unter Spannung:** Fachleute mit leitenden Anzügen arbeiten an eingeschalteten Leitungen. Wie der Vogel haben sie dann dasselbe Potenzial wie das Seil.\n\n**Kopfhörerkabel:** Auch darin stecken viele feine Litzen. Brechen einige, steigt der Widerstand, und der Ton knistert.\n\n**Zum Ausprobieren:** Miss mit einem Ohmmeter drei gleiche Widerstände einzeln und dann parallel. Steige niemals auf Masten und lass Drachen nie in der Nähe von Leitungen steigen.',
    zh: '**大型鸟类：** 鹳鸟张开翅膀可能同时碰到两根电缆，或者碰到电缆和电杆。所以在德国，危险的电杆必须加以改造，例如装上护罩。\n\n**带电作业：** 专业人员穿着导电服在通电的线路上工作。这时他们和鸟一样，电位与电缆相同。\n\n**耳机线：** 里面也有许多细铜丝。断了几根，电阻就变大，声音会噼啪作响。\n\n**动手试试：** 用欧姆表先分别测三个相同的电阻，再测它们并联。千万不要爬电杆，也不要在电线附近放风筝。',
    en: '**Large birds:** storks can touch two cables, or a cable and the pylon, at the same time with their wings. That is why dangerous pylons in Germany have to be made safe, for example with covers.\n\n**Working on live lines:** experts in conducting suits work on lines that are switched on. Like the bird they then have the same potential as the cable.\n\n**Headphone cable:** it contains many fine strands too. If some break, the resistance rises and the sound crackles.\n\n**Try it out:** with an ohmmeter measure three identical resistors one by one and then in parallel. Never climb pylons and never fly kites near power lines.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei gleiche Drähte liegen parallel und haben zusammen 4 Ω. Einer reißt ganz durch. Welcher Widerstand bleibt?',
        zh: '两根相同的导线并联，总电阻 4 Ω。其中一根完全断开。剩下的电阻是多少？',
        en: 'Two identical wires are in parallel and have 4 Ω together. One breaks completely. Which resistance remains?'
      },
      options: [{ de: '2 Ω', zh: '2 Ω', en: '2 Ω' }, { de: '8 Ω', zh: '8 Ω', en: '8 Ω' }, { de: '4 Ω', zh: '4 Ω', en: '4 Ω' }],
      answer: 1,
      explain: { de: 'Jeder einzelne Draht hat 8 Ω.', zh: '每根单独的导线是 8 Ω。', en: 'Each single wire has 8 Ω.' }
    },
    {
      q: {
        de: 'Ein Kupferdraht und ein gleich langer, gleich dicker Draht mit zehnfachem Widerstand liegen parallel. Welcher Anteil des Stroms fließt durch den Kupferdraht?',
        zh: '一根铜线和一根同样长、同样粗但电阻为十倍的导线并联。铜线通过电流的几分之几？',
        en: 'A copper wire and an equally long, equally thick wire with ten times the resistance are in parallel. What share of the current flows through the copper wire?'
      },
      options: [
        { de: '9 von 10 Teilen', zh: '10 份中的 9 份', en: '9 parts out of 10' },
        { de: 'alles', zh: '全部', en: 'all of it' },
        { de: '10 von 11 Teilen', zh: '11 份中的 10 份', en: '10 parts out of 11' }
      ],
      answer: 2,
      explain: {
        de: 'Auf 10 Teile im Kupfer kommt 1 Teil im anderen Draht, zusammen 11.',
        zh: '铜线 10 份，另一根 1 份，共 11 份。',
        en: 'For 10 parts in the copper there is 1 part in the other wire, 11 together.'
      }
    },
    {
      q: {
        de: 'Der Strom in jedem heilen Draht steigt auf das 1,5-Fache. Wie stark steigt die Wärme darin, wenn sein Widerstand gleich bleibt?',
        zh: '每根完好导线中的电流增加到 1.5 倍。如果电阻不变，发热变为多少倍？',
        en: 'The current in each intact strand rises to 1.5 times. By how much does the heat in it rise if its resistance stays the same?'
      },
      options: [
        { de: 'auf das 2,25-Fache', zh: '2.25 倍', en: 'to 2.25 times' },
        { de: 'auf das 1,5-Fache', zh: '1.5 倍', en: 'to 1.5 times' },
        { de: 'auf das 3-Fache', zh: '3 倍', en: 'to 3 times' }
      ],
      answer: 0,
      explain: { de: 'Die Wärme geht mit dem Quadrat: 1,5 · 1,5 = 2,25.', zh: '发热与平方成正比：1.5 × 1.5 = 2.25。', en: 'The heat goes with the square: 1.5 · 1.5 = 2.25.' }
    }
  ],
  ledger: [
    { v: 0.1, calc: () => 0.7 / 7, note: 'Ω/km' },
    { v: 0.117, calc: () => 0.7 / 6, note: 'Ω/km' },
    { v: 117, calc: () => 700 / 6, note: 'A' },
    { v: 49, calc: () => 700 ** 2 * 0.1 / 1000, note: 'kW' },
    { v: 57, calc: () => 700 ** 2 * 0.7 / 6 / 1000, note: 'kW' },
    { v: 343, calc: () => 700 ** 2 * 0.7 / 1000, note: 'kW' },
    { v: 0.114, calc: () => 1 / (6 / 0.7 + 1 / 4.2), note: 'Ω/km' },
    { v: 113.5, calc: () => 700 * 6 / 37, note: 'A' },
    { v: 18.9, calc: () => 700 / 37, note: 'A' },
    { v: 2.7, calc: () => 100 / 37, note: '%' },
    { v: 3.5, calc: () => 700 * 0.1 / 1000 * 0.05 * 1000, note: 'mV' },
    { v: 8.81, calc: () => 6 / 0.7 + 1 / 4.2, note: '' },
    { v: 4.2, calc: () => 6 * 0.7, note: 'Ω' },
    { v: 133000, calc: () => Math.round(Math.sqrt(3) * 110 * 700 / 1000) * 1000, note: 'kW' },
    { v: 14700, calc: () => 3 * 4900, note: 'kW' },
    { v: 11, calc: () => 14700 / 133000 * 100, note: '%' },
    { v: 203, calc: () => 700 * 110 / 380, note: 'A' },
    { v: 2.25, calc: () => 1.5 ** 2, note: '' },
    { v: 19, calc: () => 1 + 6 + 12, note: '' },
    { v: 37, calc: () => 19 + 18, note: '' }
  ]
});
