/* E-C20 · Wissen: Der Trick mit den Dioden */
Lab.deep({
  id: 'E-C20',
  lead: {
    de: 'Wechselstrom fließt abwechselnd hin und zurück. Dioden sortieren beide Richtungen, so trägt eine Leitung zwei Schaltbefehle.',
    zh: '交流电轮流向前和向回流。二极管把两个方向分开，一条线路就能传送两个开关指令。',
    en: 'Alternating current flows forwards and back in turn. Diodes sort the two directions, so one line carries two switching commands.'
  },
  seen: {
    de: 'Wechselspannung 12 V, 50 Hz, ideale Dioden, Leistung im Vergleich zu normal:\n\n<table><tr><th>geschlossen</th><th>Lampe 1</th><th>Lampe 2</th></tr><tr><td>nur Schalter 1</td><td>50 %</td><td>0 %</td></tr><tr><td>nur Schalter 2</td><td>0 %</td><td>50 %</td></tr><tr><td>beide</td><td>50 %</td><td>50 %</td></tr><tr><td>beide, ohne Dioden an den Lampen</td><td>100 %</td><td>100 %</td></tr><tr><td>beide, mit Batterie</td><td>100 %</td><td>0 %</td></tr></table>',
    zh: '交流电压 12 V、50 Hz，理想二极管，功率与正常值相比：\n\n<table><tr><th>合上</th><th>灯 1</th><th>灯 2</th></tr><tr><td>只有开关 1</td><td>50%</td><td>0%</td></tr><tr><td>只有开关 2</td><td>0%</td><td>50%</td></tr><tr><td>两个</td><td>50%</td><td>50%</td></tr><tr><td>两个，灯旁没有二极管</td><td>100%</td><td>100%</td></tr><tr><td>两个，用电池</td><td>100%</td><td>0%</td></tr></table>',
    en: 'Alternating voltage 12 V, 50 Hz, ideal diodes, power compared with normal:\n\n<table><tr><th>closed</th><th>lamp 1</th><th>lamp 2</th></tr><tr><td>only switch 1</td><td>50%</td><td>0%</td></tr><tr><td>only switch 2</td><td>0%</td><td>50%</td></tr><tr><td>both</td><td>50%</td><td>50%</td></tr><tr><td>both, no diodes at the lamps</td><td>100%</td><td>100%</td></tr><tr><td>both, with a battery</td><td>100%</td><td>0%</td></tr></table>'
  },
  why: {
    de: '**Was macht eine Diode?** Sie ist ein Ventil für Strom, ähnlich wie das Ventil am Fahrradschlauch für Luft. In Richtung des Dreiecks fließt Strom, in Gegenrichtung sperrt sie. Der Strich am Ende des Dreiecks ist die Sperre. Auf dem echten Bauteil ist diese Seite mit einem Ring markiert.\n\n**Was ist an Wechselspannung besonders?** Plus und Minus tauschen ständig die Plätze. Bei 50 Hz dauert ein ganzes Hin und Her 0,02 s, jede Halbwelle also 0,01 s. In der ersten Hälfte will der Strom im Kreis rechts herum, in der zweiten links herum. Das sind zwei getrennte Zeitfenster in derselben Leitung.\n\n**Wie nutzt die Schaltung das?** Am Anfang der Leitung stehen zwei Tore. Tor 1 lässt nur Strom nach rechts durch, Tor 2 nur nach links. Jedes hat seinen eigenen Schalter. Am Ende der Leitung stehen wieder zwei Tore, jedes führt zu einer Lampe. Was durch Tor 1 hineinkommt, passt am Ende nur durch das Tor von Lampe 1.\n\n**Warum stören sich die beiden nicht?** Weil sie nie gleichzeitig dran sind. In den ersten 0,01 s gehört die Leitung Lampe 1, in den nächsten Lampe 2. Das Auge merkt den schnellen Wechsel kaum, zumal ein Glühdraht zwischendurch weiterglüht. Dieses Teilen der Zeit benutzen auch Computer und Telefonnetze, nur viel schneller.\n\n**Warum haben die Lampen nur halbe Leistung?** Jede bekommt nur jede zweite Halbwelle. In ihrem Zeitfenster ist alles wie gewohnt, im anderen ist die Leistung null. Im Mittel bleibt die Hälfte. Bei einer echten Glühlampe ist es etwas mehr: Ihr Draht ist kühler, hat weniger Widerstand und lässt mehr Strom durch. Sie leuchtet trotzdem viel schwächer als die Hälfte, denn ein kühlerer Draht gibt vor allem Wärme und wenig Licht ab.\n\n**Warum geht es mit einer Batterie nicht?** Bei ihr bleibt Plus immer Plus. Das zweite Zeitfenster gibt es nicht. Tor 2 bekommt nie Strom in seiner Richtung, egal wie der Schalter steht. Zwei Lampen getrennt schalten könnte man dann nur nacheinander, indem man die Batterie umpolt.\n\n**Was passiert, wenn man Dioden falsch einbaut?** Zwei Dioden im selben Weg, die gegeneinander zeigen, sperren immer. Dann bleibt die Lampe dunkel. Dreht man beide an den Lampen um, sind nur die Rollen vertauscht. Solche Überlegungen sind der Kern der Aufgabe: Gehe immer den ganzen Weg von einem Pol zum anderen und frage bei jeder Diode, ob sie diese Richtung erlaubt.\n\n**Wie prüft man die Schaltung am Tisch?** Beginne mit einer Lampe und einer Diode an 12 V Wechselspannung. Sie leuchtet schwächer als ohne Diode. Dann kommt die zweite Diode in denselben Weg: gleich gerichtet ändert sich fast nichts, entgegengesetzt wird es dunkel. Erst wenn diese beiden Versuche klar sind, baust du die ganze Schaltung auf. So findest du eine falsch eingesetzte Diode sofort. Ein Messgerät im Gleichspannungsbereich zeigt zusätzlich, in welche Richtung der Strom im Mittel fließt.\n\n**Wo ist das Modell zu einfach?** Eine echte Siliziumdiode braucht etwa 0,7 V, bevor sie gut leitet. In jedem Weg liegen zwei Dioden, also fehlen den Lampen rund 1,4 V. Bei 12 V merkt man das wenig, bei 3 V sehr. Außerdem verträgt jede Diode nur einen bestimmten Strom, sonst wird sie zu heiß.\n\n**Kann man statt der Lampen Leuchtdioden nehmen?** Ja, und das spart Bauteile: Eine Leuchtdiode ist selbst eine Diode. Man braucht nur noch einen Vorwiderstand. Zwei Leuchtdioden, entgegengesetzt parallel geschaltet, zeigen dann auch die Stromrichtung an. Zu hohe Spannung in Sperrrichtung vertragen sie allerdings schlecht.',
    zh: '**二极管有什么作用？** 它是电流的阀门，就像自行车内胎的气门对空气一样。沿三角形的方向，电流可以通过，反方向则截止。三角形尖端的短线就是挡板。真正的元件上，这一侧标有一个环。\n\n**交流电有什么特别？** 正负极不断交换位置。50 Hz 时，一次完整的来回是 0.02 s，每个半波 0.01 s。前一半时间电流想朝一个方向绕圈，后一半想朝另一个方向。这是同一条线路里两段分开的时间。\n\n**电路怎样利用这一点？** 线路开头有两道门。门 1 只让电流向右通过，门 2 只让电流向左通过，各有自己的开关。线路末端又有两道门，各通向一盏灯。从门 1 进来的，到末端只能通过灯 1 的门。\n\n**两者为什么互不干扰？** 因为它们从不同时工作。前 0.01 s 线路属于灯 1，接下来的 0.01 s 属于灯 2。眼睛几乎察觉不到这种快速交替，何况灯丝在间隙中还会继续发光。计算机和电话网也这样分配时间，只是快得多。\n\n**为什么灯泡只有一半功率？** 每盏灯只得到每隔一个的半波。在自己的时间段里一切照常，另一段功率为零，平均就是一半。真正的白炽灯会稍多一点：灯丝较冷，电阻较小，通过的电流更大。但它的亮度远远不到一半，因为较冷的灯丝发出的主要是热，光很少。\n\n**为什么用电池不行？** 电池的正极永远是正极，没有第二段时间。不管开关怎样，门 2 都得不到自己方向上的电流。这时要分别点亮两盏灯，只能先后进行，把电池反接。\n\n**二极管装错了会怎样？** 同一条路上两只二极管相对而指，就总是截止，灯不亮。把灯旁的两只都反过来，只是交换了角色。这种思考正是题目的核心：总是从一极走完整条路到另一极，对每只二极管都问一问，它允许这个方向吗？\n\n**怎样在桌上检验这个电路？** 先把一盏灯和一只二极管接到 12 V 交流电上，它比没有二极管时暗。再在同一条路上加第二只二极管：方向相同，几乎没有变化；方向相反，灯就灭了。弄清这两个实验以后，再搭整个电路。这样能马上发现装反的二极管。把测量仪表调到直流电压挡，还能看出电流平均朝哪个方向流。\n\n**模型在哪里太简单？** 真正的硅二极管要有约 0.7 V 才能很好地导通。每条路上有两只，所以灯泡少了约 1.4 V。12 V 时影响不大，3 V 时影响就很大。另外，每只二极管只能承受一定的电流，否则会过热。\n\n**可以用发光二极管代替灯泡吗？** 可以，而且省元件：发光二极管本身就是二极管，只需要再加一个限流电阻。两只发光二极管反向并联，还能显示电流方向。不过，它们不太能承受过高的反向电压。',
    en: '**What does a diode do?** It is a valve for current, similar to the valve of a bicycle tube for air. Current flows in the direction of the triangle, in the opposite direction it blocks. The line at the tip of the triangle is the barrier. On the real component this side is marked with a ring.\n\n**What is special about alternating voltage?** Plus and minus keep changing places. At 50 Hz one complete back and forth takes 0.02 s, so each half-wave 0.01 s. In the first half the current wants to go round the circuit one way, in the second the other way. These are two separate time windows in the same line.\n\n**How does the circuit use this?** At the start of the line there are two gates. Gate 1 lets current through only to the right, gate 2 only to the left. Each has its own switch. At the end of the line there are two gates again, each leading to one lamp. What comes in through gate 1 fits only through the gate of lamp 1 at the end.\n\n**Why do the two not disturb each other?** Because they never have their turn at the same time. In the first 0.01 s the line belongs to lamp 1, in the next to lamp 2. The eye hardly notices the fast change, especially as a filament goes on glowing in between. Computers and telephone networks share time like this too, only much faster.\n\n**Why do the lamps have only half the power?** Each gets only every second half-wave. In its time window everything is as usual, in the other the power is zero. On average half remains. With a real filament bulb it is a little more: its wire is cooler, has less resistance and lets more current through. Still it shines much more weakly than half, because a cooler wire gives off mainly heat and little light.\n\n**Why does it not work with a battery?** With a battery plus always stays plus. The second time window does not exist. Gate 2 never gets current in its direction, no matter how the switch is set. You could then switch two lamps separately only one after the other, by reversing the battery.\n\n**What happens if diodes are put in the wrong way round?** Two diodes in the same path pointing against each other always block. Then the lamp stays dark. If you turn round both at the lamps, only the roles are swapped. Such reasoning is the core of the task: always follow the whole path from one pole to the other and ask at every diode whether it allows this direction.\n\n**How do you test the circuit on the table?** Start with one lamp and one diode on 12 V alternating voltage. It shines more weakly than without the diode. Then the second diode goes into the same path: pointing the same way almost nothing changes, pointing the opposite way it gets dark. Only when these two experiments are clear do you build the whole circuit. That way you find a diode put in wrongly at once. A meter set to direct voltage also shows in which direction the current flows on average.\n\n**Where is the model too simple?** A real silicon diode needs about 0.7 V before it conducts well. There are two diodes in each path, so the lamps are short of about 1.4 V. At 12 V you hardly notice, at 3 V very much. Besides, each diode withstands only a certain current, otherwise it gets too hot.\n\n**Can you use light-emitting diodes instead of the lamps?** Yes, and that saves parts: a light-emitting diode is itself a diode. You only need a series resistor in addition. Two light-emitting diodes connected in parallel in opposite directions then also show the direction of the current. However, they do not stand too high a reverse voltage.'
  },
  formula: {
    intro: { de: 'Mittlere Leistung bei festem Widerstand:', zh: '电阻不变时的平均功率：', en: 'Mean power with a fixed resistance:' },
    eq: 'P_mittel = P_normal · t_an / T',
    read: {
      de: 'Die mittlere Leistung ist die normale Leistung mal dem Anteil der Zeit, in der Strom fließt.',
      zh: '平均功率等于正常功率乘以有电流的时间所占的比例。',
      en: 'The mean power is the normal power times the share of the time in which current flows.'
    },
    symbols: [
      ['t_an', { de: 'Dauer mit Strom, hier 0,01 s', zh: '有电流的时间，这里 0.01 s', en: 'time with current, here 0.01 s' }],
      ['T', { de: 'Dauer eines ganzen Wechsels, hier 0,02 s', zh: '一个完整周期，这里 0.02 s', en: 'duration of one complete cycle, here 0.02 s' }],
      ['P_normal', { de: 'Leistung ohne Dioden', zh: '没有二极管时的功率', en: 'power without diodes' }]
    ],
    example: {
      de: 'Eine 6-W-Lampe bekommt nur eine Halbwelle: 6 W · 0,01 : 0,02 = 3 W.',
      zh: '6 W 的灯只得到一个半波：6 W × 0.01 ÷ 0.02 = 3 W。',
      en: 'A 6 W lamp gets only one half-wave: 6 W · 0.01 : 0.02 = 3 W.'
    },
    deeper: {
      de: 'Wie viele Lampen kann man mit zwei Drähten getrennt schalten? Mit reinem Wechselstrom gibt es nur zwei Richtungen, also zwei. Will man mehr, muss man die Zeit feiner teilen oder Befehle als Folge von Impulsen schicken. Mit drei Drähten geht schon mehr: Zwischen drei Drähten gibt es drei Paare, jedes mit zwei Richtungen. Das ergibt 3 · 2 = 6 Leuchtdioden. Dieser Trick heißt Charlieplexing und steckt in manchen kleinen Anzeigen.',
      zh: '两根线最多能分别控制几盏灯？单纯的交流电只有两个方向，所以是两盏。想要更多，就得把时间分得更细，或者用一串脉冲来发送指令。三根线就能做得更多：三根线之间有三对，每对有两个方向，一共 3 × 2 = 6 只发光二极管。这个办法叫查理复用，用在一些小型显示器里。',
      en: 'How many lamps can you switch separately with two wires? With plain alternating current there are only two directions, so two. If you want more, you have to divide the time more finely or send commands as a series of pulses. Three wires can already do more: between three wires there are three pairs, each with two directions. That gives 3 · 2 = 6 light-emitting diodes. This trick is called charlieplexing and is found in some small displays.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Für zwei Lampen braucht man mindestens drei Drähte.“', zh: '“两盏灯至少要三根线。”', en: '“For two lamps you need at least three wires.”' },
      fix: {
        de: 'Mit Gleichstrom stimmt das. Bei Wechselstrom trägt jede Richtung einen eigenen Befehl.',
        zh: '用直流电时是这样。用交流电时，每个方向都能传送一个指令。',
        en: 'With direct current that is true. With alternating current each direction carries a command of its own.'
      }
    },
    {
      claim: { de: '„Die Diode halbiert die Spannung.“', zh: '“二极管使电压减半。”', en: '“The diode halves the voltage.”' },
      fix: {
        de: 'Sie lässt die Hälfte der Zeit alles durch und die andere Hälfte nichts.',
        zh: '它一半时间全部通过，另一半时间完全不通。',
        en: 'It lets everything through half of the time and nothing in the other half.'
      }
    },
    {
      claim: { de: '„Der Strom wird in der ersten Lampe verbraucht.“', zh: '“电流在第一盏灯里被用掉了。”', en: '“The current is used up in the first lamp.”' },
      fix: {
        de: 'Die Lampen liegen in getrennten Wegen. Strom wird nicht verbraucht, er kehrt zur Quelle zurück.',
        zh: '两盏灯在不同的支路上。电流不会被用掉，它会流回电源。',
        en: 'The lamps are in separate paths. Current is not used up, it returns to the source.'
      }
    }
  ],
  life: {
    de: '**Ladegeräte:** Vier Dioden machen aus Wechselstrom Gleichstrom. Sie klappen die zweite Halbwelle einfach um.\n\n**Zwei Heizstufen:** Manche alten Föhne hatten für die kleine Stufe nur eine Diode vor dem Heizdraht.\n\n**Modellbahn:** Mit Dioden im Gleis hält ein Zug vor dem Prellbock von selbst und kann trotzdem rückwärts wieder abfahren.\n\n**Zum Knobeln:** Zeichne einen Kreis mit Wechselspannung, einer Lampe, einem Schalter und einer Diode, sodass der Schalter zwischen heller und schwacher Lampe umschaltet, sie aber nie ganz ausgeht.',
    zh: '**充电器：** 四只二极管把交流电变成直流电，它们只是把第二个半波翻过来。\n\n**两档发热：** 有些老式吹风机的低档，只是在电热丝前加了一只二极管。\n\n**铁路模型：** 轨道里装上二极管，火车会在挡车器前自动停下，却仍然能倒着开走。\n\n**动动脑：** 画一个电路，用交流电源、一盏灯、一个开关和一只二极管，使开关能在亮和暗之间切换，但灯永远不会完全熄灭。',
    en: '**Chargers:** four diodes turn alternating current into direct current. They simply flip the second half-wave over.\n\n**Two heat settings:** some old hair dryers had just a diode in front of the heating wire for the low setting.\n\n**Model railway:** with diodes in the track a train stops in front of the buffer by itself and can still leave again backwards.\n\n**A puzzle:** draw a circuit with alternating voltage, one lamp, one switch and one diode so that the switch changes between a bright and a dim lamp but never turns it off completely.'
  },
  quiz: [
    {
      q: { de: 'Lösung zum Knobeln: Wie liegen Schalter und Diode?', zh: '上面那道题的答案：开关和二极管怎样连接？', en: 'Solution to the puzzle: how are switch and diode connected?' },
      options: [
        { de: 'beide in Reihe', zh: '两者串联', en: 'both in series' },
        { de: 'parallel zueinander, zusammen in Reihe mit der Lampe', zh: '两者并联，再与灯串联', en: 'in parallel with each other, together in series with the lamp' },
        { de: 'beide parallel zur Lampe', zh: '都与灯并联', en: 'both in parallel with the lamp' }
      ],
      answer: 1,
      explain: {
        de: 'Offen fließt nur eine Halbwelle durch die Diode, geschlossen umgeht der Schalter sie.',
        zh: '断开时只有一个半波通过二极管，合上时开关把它旁路。',
        en: 'When open only one half-wave flows through the diode, when closed the switch bypasses it.'
      }
    },
    {
      q: {
        de: 'Eine 40-W-Heizung mit festem Widerstand bekommt über eine ideale Diode Wechselspannung. Wie groß ist die mittlere Leistung?',
        zh: '一个 40 W、电阻固定的加热器，通过一只理想二极管接交流电。平均功率是多少？',
        en: 'A 40 W heater with a fixed resistance gets alternating voltage through an ideal diode. How great is the mean power?'
      },
      options: [{ de: '20 W', zh: '20 W', en: '20 W' }, { de: '10 W', zh: '10 W', en: '10 W' }, { de: '40 W', zh: '40 W', en: '40 W' }],
      answer: 0,
      explain: { de: 'Sie heizt nur in der Hälfte der Zeit.', zh: '它只在一半的时间里发热。', en: 'It heats only half of the time.' }
    },
    {
      q: {
        de: 'Im Kreis mit vier Dioden sind beide Schalter zu. Wann fließt in Lampe 1 und Lampe 2 gleichzeitig Strom?',
        zh: '四只二极管的电路中，两个开关都合上。灯 1 和灯 2 什么时候同时有电流？',
        en: 'In the circuit with four diodes both switches are closed. When does current flow in lamp 1 and lamp 2 at the same time?'
      },
      options: [
        { de: 'immer', zh: '总是', en: 'always' },
        { de: 'in jeder positiven Halbwelle', zh: '每个正半波', en: 'in every positive half-wave' },
        { de: 'nie', zh: '从不', en: 'never' }
      ],
      answer: 2,
      explain: { de: 'Sie wechseln sich alle 0,01 s ab.', zh: '它们每 0.01 s 交替一次。', en: 'They take turns every 0.01 s.' }
    }
  ],
  ledger: [
    { v: 0.02, calc: () => 1 / 50, note: 's' },
    { v: 0.01, calc: () => 1 / 100, note: 's' },
    { v: 50, calc: () => 0.01 / 0.02 * 100, note: '%' },
    { v: 100, calc: () => 2 * 50, note: '%' },
    { v: 1.4, calc: () => 2 * 0.7, note: 'V' },
    { v: 3, calc: () => 6 * 0.01 / 0.02, note: 'W' },
    { v: 6, calc: () => 3 * 2, note: 'LEDs' },
    { v: 20, calc: () => 40 / 2, note: 'W' }
  ]
});
