/* Werkstatt – texts and medal limits of the open challenges (classic script → window.WERKSTATT).
   levels[i]: { name, auftrag, silber, gold } – bronze = the design works; limits checked against a computer search (best values in the comment).
   grund: messages for the reasons that the rules in regeln.js return; einheit(w) formats the score. */
(function () {
  'use strict';
  const t = (de, zh, en) => ({ de, zh, en }), num = (x, d) => CC.I18N.num(x, d);
  window.WERKSTATT = [
    {
      id: 'bruecke', farbe: '#a8572c', name: t('Die billigste Brücke', '最省钱的桥', 'The cheapest bridge'),
      kurz: t('Baue aus Stahlrohren eine Brücke, die einen Lastwagen trägt. Je billiger, desto besser.', '用钢管造一座能让卡车通过的桥，越便宜越好。', 'Build a bridge from steel tubes that carries a truck. The cheaper the better.'),
      regeln: [t('Ein Lastwagen mit 20 t fährt über die 12 m lange Brücke. Jede der beiden Seitenwände trägt 100 kN; du planst eine Wand, die andere wird genauso gebaut.', '一辆 20 吨的卡车开过 12 米长的桥。两侧的桁架各承受 100 kN；你设计其中一侧，另一侧照样建造。', 'A 20 t truck drives over the 12 m bridge. Each of the two side walls carries 100 kN; you plan one wall, the other one is built the same.'),
        t('Bezahlt werden Stahl (3 € pro kg) und jedes zusätzliche Gelenk (60 €). Der Preis gilt für eine Wand.', '花费包括钢材（每千克 3 欧元）和每个新增的节点（60 欧元）。造价按一侧计算。', 'You pay for steel (€3 per kg) and for every extra joint (€60). The price is for one wall.'),
        t('Eckige Punkte sitzen fest im Fels. Ein Rohr ist höchstens 7 m lang.', '方形的点固定在岩石里。一根管子最长 7 米。', 'Square dots are fixed in the rock. A tube is 7 m long at most.')],
      levels: [
        { name: t('Über die Schlucht', '跨过峡谷', 'Across the gorge'), auftrag: t('Du darfst über und unter der Straße bauen.', '路面上方和下方都可以建造。', 'You may build above and below the road.'), silber: 1000, gold: 700 },   // 665
        { name: t('Platz für das Schiff', '给船让路', 'Room for the ship'), auftrag: t('Unter der Straße muss alles frei bleiben, damit ein Schiff durchpasst.', '路面下方必须全部空着，船才能通过。', 'Everything below the road must stay clear so that a ship can pass.'), silber: 1500, gold: 1150 }                            // 1119
      ],
      einheit: w => num(w, 0) + ' €', wertname: t('Preis', '造价', 'Price'),
      grund: {
        wackelt: t('Die Brücke klappt zusammen, bevor irgendein Rohr überlastet ist: Teile können sich noch gegeneinander drehen. Welche Formen lassen sich nicht verschieben?', '还没有哪根管子过载，桥就垮了：有些部分还能相互转动。什么形状推不歪？', 'The bridge folds before any tube is overloaded: parts can still turn against each other. Which shapes cannot be pushed out of shape?'),
        druck: t('Das gestrichelte Rohr ist geknickt: Es wird mit {p} % der erlaubten Kraft zusammengedrückt.', '虚线画出的钢管被压弯了：它受到的压力是允许值的 {p}%。', 'The dashed tube has buckled: it is being pushed together with {p}% of the permitted force.'),
        zug: t('Das gestrichelte Rohr ist gerissen: Es wird mit {p} % der erlaubten Kraft gezogen.', '虚线画出的钢管被拉断了：它受到的拉力是允许值的 {p}%。', 'The dashed tube has torn: it is being pulled with {p}% of the permitted force.')
      },
      gut: t('Der Lastwagen ist drüben. Die Zahlen im Plan zeigen, wie stark jedes Rohr höchstens ausgelastet war: Rot wird gezogen, Blau gedrückt.', '卡车过去了。图纸上的数字是每根管子最大的受力比例：红色受拉，蓝色受压。', 'The truck is across. The numbers in the plan show the highest load of every tube: red is pulled, blue is pushed.'),
      tipps: [t('Fang mit Dreiecken an. Ein Dreieck aus drei Rohren behält seine Form, ein Viereck klappt weg.', '从三角形开始。三根管子组成的三角形不会变形，四边形会歪倒。', 'Start with triangles. A triangle of three tubes keeps its shape, a quadrilateral folds.'),
        t('Teste und lies die Prozente ab. Ein Rohr mit 20 % kann dünner werden, eines mit 0 % ist vielleicht überflüssig.', '先测试，再看百分比。只有 20% 的管子可以换细的，0% 的也许根本不需要。', 'Test and read the percentages. A tube at 20% can be thinner, one at 0% may not be needed at all.'),
        t('Gezogene Rohre dürfen dünn sein. Gedrückte Rohre knicken, vor allem lange: Mach sie kurz oder dick.', '受拉的管子可以细。受压的管子会弯折，越长越容易：要么短，要么粗。', 'Tubes that are pulled may be thin. Tubes that are pushed buckle, long ones above all: make them short or thick.')],
      warum: t('Ein dünner Stab hält viel Zug aus, aber wenig Druck, denn er knickt zur Seite weg. Deshalb bestehen gute Brücken aus wenigen dicken Druckstäben und dünnen Zugstäben. Wenn der Boden fest genug ist, sind schräge Stützen in den Fels besonders sparsam: Der Fels hält dann einen Teil der Kräfte und spart Stahl. In echten Brücken rechnet man außerdem mit dem Eigengewicht, mit Wind und mit viel mehr Reserve.', '细杆能承受很大的拉力，却只能承受较小的压力，因为它会向一侧弯折。所以好的桥由少数粗的受压杆和细的受拉杆组成。如果地基足够牢固，斜撑到岩石上特别省料：一部分力由岩石承担，钢材就省下来了。真正的桥还要考虑自重和风，并留出更多的安全余量。', 'A thin bar takes a lot of pull but little push, because it bends away sideways. That is why good bridges consist of a few thick bars that are pushed and thin bars that are pulled. If the ground is firm enough, slanting struts into the rock are especially economical: the rock then takes part of the forces and saves steel. For real bridges, engineers also allow for the weight of the bridge itself, for wind and for much more reserve.'),
      mehr: ['TB-B01', 'TB-B02', 'TB-C02']
    },
    {
      id: 'kugel', farbe: '#c44832', name: t('Die schnellste Kugelbahn', '最快的滚球轨道', 'The fastest marble run'),
      kurz: t('Forme eine Bahn, auf der die Kugel so früh wie möglich ankommt. Die gerade Bahn ist nicht die schnellste!', '把轨道弯成合适的形状，让球尽早到达。直线并不是最快的！', 'Shape a track on which the ball arrives as early as possible. The straight track is not the fastest!'),
      regeln: [t('Der Start liegt 1 m höher als das Ziel, dazwischen sind es 3 m in der Waagerechten.', '起点比终点高 1 米，水平方向相距 3 米。', 'The start is 1 m higher than the finish, 3 m apart horizontally.'),
        t('Die Kugel startet aus der Ruhe und rollt ohne Reibungsverluste. Eine Führung hält sie auf der Bahn.', '球从静止开始滚动，不计摩擦损失。导轨使球不会离开轨道。', 'The ball starts from rest and rolls without friction losses. A guide keeps it on the track.'),
        t('Die graue Kugel rollt auf der geraden Bahn mit. Der Film läuft in Zeitlupe.', '灰球在直线轨道上同时滚动。动画是慢放的。', 'The grey ball rolls along on the straight track. The film runs in slow motion.')],
      levels: [
        { name: t('Freie Bahn', '自由轨道', 'Free track'), auftrag: t('Die Bahn darf überall verlaufen, auch tiefer als das Ziel.', '轨道可以任意弯曲，也可以低于终点。', 'The track may run anywhere, even lower than the finish.'), silber: 1.27, gold: 1.22 },   // 1.212
        { name: t('Der Felsen im Weg', '路上的岩石', 'The rock in the way'), auftrag: t('In der Mitte steht ein Felsen. Die Bahn muss über ihn hinweg.', '中间有一块岩石，轨道必须从它上面越过。', 'There is a rock in the middle. The track has to pass over it.'), silber: 1.55, gold: 1.485 }                    // 1.476
      ],
      einheit: w => num(w, 3) + ' s', wertname: t('Zeit', '时间', 'Time'),
      grund: {
        steckt: t('Die Kugel kommt nicht an: Kein Punkt der Bahn darf so hoch liegen wie der Start.', '球到不了终点：轨道的任何一点都不能和起点一样高。', 'The ball does not arrive: no point of the track may be as high as the start.'),
        berg: t('Die Bahn stößt gegen den Felsen. Heb die Punkte in der Mitte an.', '轨道撞上了岩石。把中间的点抬高一些。', 'The track runs into the rock. Raise the dots in the middle.'),
        boden: t('Die Bahn verläuft unter dem Boden. Zieh den tiefsten Punkt etwas höher.', '轨道钻到地面以下了。把最低的点抬高一点。', 'The track runs below the ground. Pull the lowest dot up a little.')
      },
      gut: t('Angekommen! Die gerade Bahn braucht {ref}.', '到达终点！直线轨道需要 {ref}。', 'Arrived! The straight track takes {ref}.'),
      tipps: [t('Der kürzeste Weg ist nicht der schnellste. Auf welchem Stück der geraden Bahn ist die Kugel besonders langsam?', '最短的路不是最快的路。在直线轨道的哪一段，球特别慢？', 'The shortest way is not the fastest. On which part of the straight track is the ball especially slow?'),
        t('Lass die Kugel am Anfang steil fallen. Dann ist sie auf dem ganzen restlichen Weg schnell.', '让球一开始就陡直下落，这样后面整段路它都很快。', 'Let the ball drop steeply at the start. Then it is fast on all the rest of the way.'),
        t('Die Bahn darf am Ende wieder ansteigen. Verändere immer nur einen Punkt und vergleiche die Zeiten.', '轨道最后可以再升上去。每次只改一个点，然后比较时间。', 'The track may rise again at the end. Change only one dot at a time and compare the times.')],
      warum: t('Die Geschwindigkeit hängt nur davon ab, wie tief die Kugel schon gefallen ist. Wer am Anfang steil fällt, ist früh schnell und holt den Umweg mehr als auf. Fällt die Bahn zu tief, wird der Weg zu lang. Die beste Form ohne Hindernis heißt Zykloide: Es ist die Kurve, die ein Punkt am Rand eines rollenden Rades zeichnet. Johann Bernoulli stellte diese Aufgabe 1696 den besten Mathematikern Europas.', '球的速度只取决于它已经下降了多少。一开始就陡降，球很早就快了，绕远路的损失能赚回来还有余。但降得太深，路又太长。没有障碍时，最好的形状叫摆线：滚动的轮子边缘上一点画出的曲线。1696 年，约翰·伯努利向欧洲最优秀的数学家提出了这个问题。', 'The speed depends only on how far the ball has already dropped. If it falls steeply at the start, it is fast early and more than makes up for the detour. If the track drops too far, the way becomes too long. The best shape without an obstacle is called a cycloid: the curve drawn by a point on the rim of a rolling wheel. Johann Bernoulli set this problem to the best mathematicians in Europe in 1696.'),
      mehr: ['M-C06', 'M-B07', 'A-D22']
    },
    {
      id: 'rad', farbe: '#2f6fae', name: t('Das kleinste Getriebe', '最小的齿轮箱', 'The smallest gearbox'),
      kurz: t('Wähle Zahnräder so, dass eine Uhr genau richtig geht, und brauche dabei möglichst wenige Zähne.', '选择齿轮，让钟表走得分毫不差，并且总齿数尽量少。', 'Choose gears so that a clock runs exactly right, with as few teeth as possible.'),
      regeln: [t('In jedem Paar treibt ein Rad das andere an. Beide Räder auf derselben Welle drehen sich gleich schnell.', '每一对齿轮中，一个带动另一个。同一根轴上的两个齿轮转得一样快。', 'In every pair, one gear drives the other. Two gears on the same shaft turn at the same speed.'),
        t('Jedes Rad hat 8 bis 80 Zähne.', '每个齿轮有 8 到 80 个齿。', 'Every gear has 8 to 80 teeth.'),
        t('Die letzte Welle soll sich in dieselbe Richtung drehen wie die erste.', '末轴要和首轴朝同一个方向转。', 'The last shaft should turn in the same direction as the first.')],
      levels: [
        { name: t('Minuten- und Stundenzeiger', '分针和时针', 'Minute hand and hour hand'), auftrag: t('Der Stundenzeiger dreht sich 12-mal langsamer als der Minutenzeiger. Beide Zeiger sitzen auf derselben Achse: Die letzte Welle muss also genau dort liegen, wo die erste liegt.', '时针转得比分针慢 12 倍。两根指针在同一个轴心上：末轴必须正好在首轴的位置。', 'The hour hand turns 12 times slower than the minute hand. Both hands sit on the same axis, so the last shaft has to be exactly where the first one is.'), silber: 110, gold: 80 },   // 80
        { name: t('Sekunden- und Minutenzeiger', '秒针和分针', 'Second hand and minute hand'), auftrag: t('Jetzt soll sich die letzte Welle 60-mal langsamer drehen. Du darfst zwei, drei oder vier Räderpaare benutzen, und sie muss nicht mehr am Ort der ersten liegen.', '现在末轴要慢 60 倍。可以用两对、三对或四对齿轮，末轴也不必在首轴的位置。', 'Now the last shaft should turn 60 times slower. You may use two, three or four pairs of gears, and it no longer has to be where the first one is.'), silber: 140, gold: 124 }                              // 124
      ],
      einheit: w => CC.I18N.t({ de: `${w} Zähne`, zh: `${w} 个齿`, en: `${w} teeth` }), wertname: '',
      grund: {
        verhaeltnis: t('Die Uhr geht falsch: Die letzte Welle dreht sich {i}-mal langsamer, gefragt ist {z}.', '钟走得不准：末轴慢了 {i} 倍，要求是 {z} 倍。', 'The clock is wrong: the last shaft turns {i} times slower, {z} is wanted.'),
        richtung: t('Das Tempo stimmt, aber die letzte Welle dreht sich rückwärts. Jedes Räderpaar kehrt die Richtung um.', '快慢对了，但末轴反着转。每一对齿轮都会让方向反过来。', 'The speed is right, but the last shaft turns backwards. Every pair of gears reverses the direction.'),
        achse: t('Das Tempo stimmt, aber die letzte Welle liegt neben der ersten. In beiden Paaren müssen die Zähne zusammen gleich viele sein.', '快慢对了，但末轴不在首轴的位置。两对齿轮各自的齿数之和必须相等。', 'The speed is right, but the last shaft lies beside the first. The teeth of both pairs must add up to the same number.')
      },
      gut: t('Die Uhr geht genau richtig.', '钟走得分毫不差。', 'The clock runs exactly right.'),
      tipps: [t('Ein Paar mit 10 und 30 Zähnen macht 3-mal langsamer. Mehrere Paare hintereinander werden multipliziert, nicht addiert.', '10 齿带动 30 齿，慢 3 倍。几对齿轮串起来是相乘，不是相加。', 'A pair with 10 and 30 teeth makes it 3 times slower. Several pairs in a row are multiplied, not added.'),
        t('Zerlege die gesuchte Zahl in Faktoren. Kleine treibende Räder sparen auch beim getriebenen Rad Zähne.', '把要求的倍数分解成因数。主动轮小，从动轮的齿数也能省。', 'Split the wanted number into factors. Small driving gears save teeth on the driven gear too.'),
        t('Die Faktoren müssen keine ganzen Zahlen sein: 8 und 20 Zähne ergeben 2,5.', '因数不必是整数：8 齿和 20 齿就是 2.5。', 'The factors need not be whole numbers: 8 and 20 teeth give 2.5.')],
      warum: t('Eine große Übersetzung in einem einzigen Paar braucht ein riesiges Rad. Verteilt man sie auf mehrere ähnlich große Schritte, werden alle Räder klein: 4 · 3 statt 12 · 1. Mehr Paare sparen Zähne, aber jedes Paar kehrt die Drehrichtung um, deshalb muss ihre Anzahl hier gerade sein. In mechanischen Uhren findest du genau solche Räderpaare.', '只用一对齿轮实现很大的传动比，就需要一个巨大的齿轮。把它分成几步差不多大的传动，所有齿轮都会变小：用 4 × 3，而不是 12 × 1。齿轮对越多越省齿，但每一对都会使方向反转，所以这里的对数必须是偶数。机械钟表里就有这样的齿轮对。', 'A large ratio in a single pair needs a huge gear. If it is spread over several steps of similar size, all gears become small: 4 · 3 instead of 12 · 1. More pairs save teeth, but every pair reverses the direction, so their number has to be even here. You find exactly such pairs of gears in mechanical clocks.'),
      mehr: ['M-B12', 'TM-C02', 'TM-C04']
    },
    {
      id: 'rakete', farbe: '#7a4fa3', name: t('Die leichteste Rakete', '最轻的火箭', 'The lightest rocket'),
      kurz: t('Entwirf eine Rakete, die ihre Nutzlast ans Ziel bringt, und mach sie beim Start so leicht wie möglich.', '设计一枚能把有效载荷送到目的地的火箭，起飞时越轻越好。', 'Design a rocket that delivers its payload, and make it as light as possible at launch.'),
      regeln: [t('Leere Stufen werden abgeworfen. Jede Stufe hat einen Tank und ein Triebwerk, die beide auch etwas wiegen.', '烧空的级会被抛掉。每一级都有燃料箱和发动机，它们本身也有质量。', 'Empty stages are dropped. Every stage has a tank and an engine, and both weigh something too.'),
        t('Wasserstoff bringt mehr Tempo pro Tonne als Kerosin, braucht aber größere, schwerere Tanks und liefert weniger Schub.', '每吨液氢比煤油带来更高的速度，但燃料箱更大更重，推力也更小。', 'Hydrogen gives more speed per tonne than kerosene, but it needs bigger, heavier tanks and delivers less thrust.'),
        t('Beim Start muss der Schub mindestens 1,2-mal so groß sein wie das Gewicht, bei den oberen Stufen 0,6-mal.', '起飞时推力至少是重力的 1.2 倍，上面各级点火时至少 0.6 倍。', 'At launch the thrust must be at least 1.2 times the weight, for the upper stages 0.6 times.')],
      levels: [
        { name: t('In die Umlaufbahn', '进入轨道', 'Into orbit'), auftrag: t('Bring 1 t in eine Umlaufbahn um die Erde. Mit allen Verlusten durch Luft und Schwerkraft braucht man dafür etwa 9,4 km/s.', '把 1 吨送入绕地球的轨道。算上空气和重力造成的损失，大约需要 9.4 km/s。', 'Take 1 t into an orbit around the Earth. With all losses through air and gravity this takes about 9.4 km/s.'), silber: 26, gold: 20 },   // 19.23
        { name: t('Zum Mond', '飞向月球', 'To the Moon'), auftrag: t('Schick 1 t auf den Weg zum Mond. Dafür sind etwa 12,5 km/s nötig.', '把 1 吨送上飞往月球的路。大约需要 12.5 km/s。', 'Send 1 t on its way to the Moon. This takes about 12.5 km/s.'), silber: 62, gold: 57 }                                                         // 55.38
      ],
      einheit: w => num(w, 2) + ' t', wertname: t('Startmasse', '起飞质量', 'Launch mass'),
      grund: {
        schub: t('Das Triebwerk von Stufe {k} ist zu schwach: Der Schub ist nur {a}-mal so groß wie das Gewicht.', '第 {k} 级的发动机太弱：推力只有重力的 {a} 倍。', 'The engine of stage {k} is too weak: the thrust is only {a} times the weight.'),
        tempo: t('Zu langsam: {v} km/s statt {z} km/s. Die Nutzlast fällt zurück.', '太慢：只有 {v} km/s，需要 {z} km/s。有效载荷掉了回来。', 'Too slow: {v} km/s instead of {z} km/s. The payload falls back.')
      },
      gut: t('Die Nutzlast ist unterwegs: {v} km/s.', '有效载荷已经上路：{v} km/s。', 'The payload is on its way: {v} km/s.'),
      tipps: [t('Drei Stufen sind besser als zwei: Leere Tanks und schwere Triebwerke fallen früher weg.', '三级比两级好：空燃料箱和沉重的发动机能更早抛掉。', 'Three stages are better than two: empty tanks and heavy engines drop off earlier.'),
        t('Spar zuerst ganz oben. Jede Tonne an der Spitze muss von allen Stufen darunter mitgeschleppt werden.', '先从最上面省起。顶端每多一吨，下面所有的级都要带着它飞。', 'Save at the top first. Every tonne at the tip has to be carried by all the stages below.'),
        t('Ein Triebwerk mit viel Reserve ist zu schwer. Nimm das kleinste, das den verlangten Schub gerade noch schafft.', '推力绰绰有余的发动机太重。选刚好够用的最小的那种。', 'An engine with a lot of reserve is too heavy. Take the smallest one that just manages the required thrust.')],
      warum: t('Für jedes zusätzliche Stück Tempo muss die Rakete ihren restlichen Treibstoff mitbeschleunigen. Deshalb wächst die Startmasse viel schneller als das Tempo. Stufen helfen, weil leere Tanks nicht weiter mitfliegen. In diesem Modell hat jede Stufe nur ein Triebwerk, und es gibt nur drei Größen. Echte Raketen sind schwerer, weil sie mehr Reserve, Steuerung und eine Verkleidung brauchen.', '每多一点速度，火箭都得带着剩下的燃料一起加速，所以起飞质量比速度增长得快得多。分级有用，因为空燃料箱不必再带着飞。在这个模型里，每级只有一台发动机，而且只有三种大小。真正的火箭更重，因为还需要更多余量、控制系统和整流罩。', 'For every extra bit of speed the rocket also has to accelerate the fuel it still has on board. That is why the launch mass grows much faster than the speed. Stages help because empty tanks do not fly along any more. In this model every stage has only one engine, and there are only three sizes. Real rockets are heavier because they need more reserve, a control system and a fairing.'),
      mehr: ['TM-C07', 'M-C12', 'M-D16']
    },
    {
      id: 'robot', farbe: '#2e8a6e', name: t('Das kürzeste Programm', '最短的程序', 'The shortest program'),
      kurz: t('Schick den Roboter zur Fahne und brauche dafür so wenige Blöcke wie möglich.', '让机器人走到旗子那里，用的积木越少越好。', 'Send the robot to the flag using as few blocks as possible.'),
      regeln: [t('Der Roboter führt das Programm Block für Block aus. An der Wand ist Schluss.', '机器人一块一块地执行程序。撞墙就结束。', 'The robot carries out the program block by block. If it hits a wall, it is over.'),
        t('Der Baustein B ist ein kleines Programm, das du selbst schreibst. Ein einziger Block B führt alles aus, was darin steht.', '积木 B 是你自己写的一小段程序。一块 B 就会执行里面的全部内容。', 'Block B is a small program that you write yourself. A single block B carries out everything in it.'),
        t('Gezählt werden die Blöcke im Programm und, wenn du ihn benutzt, die Blöcke im Baustein B.', '计数包括主程序里的积木；如果用到 B，再加上 B 里的积木。', 'The blocks in the program are counted and, if you use it, the blocks inside block B.')],
      levels: [
        { name: t('Um die Ecke', '转个弯', 'Round the corner'), auftrag: t('Zwei gleich lange Wege und eine Kurve.', '两段一样长的路，中间一个弯。', 'Two straight ways of equal length and one corner.'), silber: 10, gold: 8 },   // 8
        { name: t('Die Treppe', '楼梯', 'The stairs'), auftrag: t('Fünf gleiche Stufen bis zur Fahne.', '五级一样的台阶，走到旗子。', 'Five equal steps up to the flag.'), silber: 9, gold: 6 },                     // 6
        { name: t('Der Schlangenweg', '蛇形路', 'The winding way'), auftrag: t('Drei lange Reihen, dazwischen zwei verschiedene Wendungen.', '三条长路，中间是两次不同方向的转弯。', 'Three long rows with two different turns between them.'), silber: 18, gold: 15 },   // 15
        { name: t('Die Zinnen', '城墙垛口', 'The battlements'), auftrag: t('Rauf, rüber, runter, rüber, und das dreimal.', '上去、过去、下来、过去，一共三遍。', 'Up, across, down, across, three times over.'), silber: 18, gold: 14 }          // 14
      ],
      einheit: w => CC.I18N.t({ de: `${w} Blöcke`, zh: `${w} 块积木`, en: `${w} blocks` }), wertname: '',
      grund: {
        rums: t('Rums! Der Roboter ist nach {n} Bewegungen gegen die Wand gefahren.', '砰！机器人动了 {n} 次后撞到了墙。', 'Bump! The robot hit the wall after {n} moves.'),
        ziel: t('Das Programm ist zu Ende, aber der Roboter steht noch nicht an der Fahne.', '程序执行完了，机器人还没有走到旗子。', 'The program is over, but the robot is not at the flag yet.'),
        lang: t('Der Roboter dreht sich endlos im Kreis. Prüfe den Baustein B.', '机器人没完没了地转圈。检查一下积木 B。', 'The robot keeps going round for ever. Check block B.')
      },
      gut: t('Der Roboter steht an der Fahne.', '机器人到达了旗子。', 'The robot is at the flag.'),
      tipps: [t('Such im Weg ein Stück, das sich wiederholt, und pack es in den Baustein B.', '在路线里找出重复的一段，把它放进积木 B。', 'Look for a part of the way that repeats and put it into block B.'),
        t('Am Anfang schaut der Roboter nach rechts. Eine Wiederholung passt nur, wenn er danach wieder in dieselbe Richtung schaut wie davor.', '开始时机器人面朝右边。要能重复，做完一遍后它的朝向必须和开始时一样。', 'At the start the robot looks to the right. A repeat only fits if afterwards it looks in the same direction as before.'),
        t('Der Baustein B darf sich am Ende selbst aufrufen. Dann läuft er immer weiter, bis der Roboter an der Fahne ist.', '积木 B 可以在最后调用它自己。这样它会一直重复，直到机器人走到旗子。', 'Block B may call itself at the end. Then it keeps running until the robot reaches the flag.')],
      warum: t('Was sich wiederholt, schreibt man nur einmal auf. In richtigen Programmen heißt so ein Baustein Funktion. Ruft eine Funktion sich selbst auf, nennt man das Rekursion. Ein solches Programm braucht immer einen Grund aufzuhören: Hier ist es die Fahne.', '重复的内容只写一次。在真正的程序里，这样的积木叫函数。函数调用自己，叫作递归。这样的程序总要有停下来的条件：在这里就是旗子。', 'What repeats is written down only once. In real programs such a block is called a function. If a function calls itself, this is called recursion. Such a program always needs a reason to stop: here it is the flag.'),
      mehr: ['IR-B02', 'IN-C02', 'IR-B04']
    }
  ];
})();
