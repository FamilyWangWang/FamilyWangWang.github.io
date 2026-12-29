/* Werkstatt, second round – texts and medal limits of five more challenges (classic script, after liste.js).
   Same format as liste.js; werte(r) gives the numbers for {…} in grund and gut. Best values of a computer search are in the comments. */
(function () {
  'use strict';
  const t = (de, zh, en) => ({ de, zh, en }), num = (x, d) => CC.I18N.num(x, d);
  window.WERKSTATT.push(
    {
      id: 'achterbahn', farbe: '#7a4fa3', name: t('Der Looping', '过山车回环', 'The loop'),
      kurz: t('Baue eine Achterbahn mit Looping, bei der niemand herausfällt und niemand zerquetscht wird, mit wenig Stahl.', '造一座带回环的过山车：没人掉下来，也没人被压坏，还要省钢材。', 'Build a roller coaster with a loop where nobody falls out and nobody gets crushed, with little steel.'),
      regeln: [t('Der Looping muss mindestens 15 m hoch sein. Er besteht aus einem unteren und einem oberen Bogen; die Höhe ist die Summe der beiden Radien.', '回环至少 15 m 高。它由下部和上部两段圆弧组成，高度等于两个半径之和。', 'The loop must be at least 15 m high. It consists of a lower and an upper arc; its height is the sum of the two radii.'),
        t('Nirgends darf mehr als das 5-Fache des Gewichts drücken (5 g). Kopfüber muss der Wagen noch mit mindestens 0,5 g auf die Schiene drücken.', '任何地方受力都不能超过体重的 5 倍（5 g）。头朝下时，车对轨道的压力至少要有 0.5 g。', 'Nowhere may more than 5 times the weight press (5 g). Upside down the car must still press on the rail with at least 0.5 g.'),
        t('Der Wagen startet oben fast aus der Ruhe. Auf 100 m Bahn verliert er durch Reibung 2 m Höhe. Hohe Bahnen brauchen viel mehr Stahl für die Stützen.', '车从最高点几乎静止出发。每走 100 m，摩擦会损失相当于 2 m 的高度。轨道越高，支架用的钢材就多得多。', 'The car starts at the top almost from rest. On 100 m of track it loses 2 m of height through friction. High tracks need much more steel for the supports.')],
      levels: [
        { name: t('Kopfüber', '头朝下', 'Upside down'), auftrag: t('Eine Abfahrt, ein Tal, ein Looping.', '一段下坡，一个谷底，一个回环。', 'One drop, one valley, one loop.'), silber: 75, gold: 62 },   // 59.6
        { name: t('Schweben', '失重', 'Floating'), auftrag: t('Nach dem Looping kommt ein Hügel. Auf ihm sollen alle mindestens 1,5 Sekunden lang schweben, ohne aus dem Sitz gerissen zu werden (nie unter −0,5 g).', '回环之后有一个小丘。在上面所有人要至少失重 1.5 秒，但不能被甩出座位（不低于 −0.5 g）。', 'After the loop comes a hill. On it everyone should float for at least 1.5 seconds without being torn from the seat (never below −0.5 g).'), silber: 90, gold: 73.5 }   // 70.2
      ],
      einheit: w => num(w, 1) + ' t', wertname: t('Stahl', '钢材', 'Steel'), werte: r => ({ m: num(r.nMax, 1), h: num(r.hoch, 1), f: num(r.schweb, 1) }),
      grund: {
        loop: t('Der Looping ist nur {h} m hoch. Es müssen 15 m sein.', '回环只有 {h} m 高，要求 15 m。', 'The loop is only {h} m high. It must be 15 m.'),
        steckt: t('Der Wagen bleibt stehen: Er ist am Ring angekommen, wo ihm die Höhe fehlt.', '车停住了：在圈出的地方，它的高度不够了。', 'The car stops: at the circle it runs out of height.'),
        faellt: t('Oben im Looping ist der Wagen zu langsam. Die Schiene müsste ihn festhalten, sonst fiele er herunter.', '车在回环顶部太慢。轨道得拽住它，不然就掉下来了。', 'At the top of the loop the car is too slow. The rail would have to hold it, otherwise it would fall.'),
        schwer: t('Am Ring drücken mehr als 5 g. Dort ist die Bahn für dieses Tempo zu eng gebogen.', '在圈出的地方受力超过 5 g。对这个速度来说，那里弯得太急。', 'At the circle more than 5 g press. There the track is bent too tightly for this speed.'),
        wirft: t('Auf dem Hügel reißt es alle aus dem Sitz. Er ist für dieses Tempo zu spitz.', '在小丘上所有人都被甩出座位。对这个速度来说，它太尖了。', 'On the hill everyone is torn from the seat. It is too pointed for this speed.'),
        schwebt: t('Das Schweben dauert nur {f} s. Mach den Hügel höher oder passe ihn an das wirkliche Tempo an.', '失重只有 {f} 秒。把小丘加高，或者让它符合实际速度。', 'The floating lasts only {f} s. Make the hill higher or fit it to the real speed.')
      },
      gut: t('Alle sind heil unten. Die größte Belastung war {m} g.', '大家平安到达。最大受力是 {m} g。', 'Everyone is down safely. The greatest load was {m} g.'),
      tipps: [t('Probiere zuerst einen kreisrunden Looping, also beide Radien gleich. Was geht dabei immer schief?', '先试一个正圆的回环，也就是两个半径相等。总是哪里出问题？', 'First try a circular loop, so both radii equal. What always goes wrong?'),
        t('Unten ist der Wagen schnell und braucht einen weiten Bogen. Oben ist er langsam und braucht einen engen.', '车在下面快，需要大弯；在上面慢，需要小弯。', 'At the bottom the car is fast and needs a wide bend. At the top it is slow and needs a tight one.'),
        t('Senke erst dann den Start ab, wenn der Looping funktioniert. Auf dem Hügel schwebt man, wenn er genau die Form einer Wurfbahn hat.', '回环能用了，再降低起点。小丘的形状和抛体轨迹完全一致时，人就会失重。', 'Lower the start only once the loop works. On the hill people float if it has exactly the shape of a thrown ball’s path.')],
      warum: t('Ein kreisrunder Looping belastet unten immer mit mindestens 6 g, wenn der Wagen oben gerade noch hält. Echte Loopings sind deshalb Tropfen: unten weit, oben eng. Auf einem Hügel in der Form einer Wurfbahn fallen Wagen und Fahrgäste gleich schnell, also drückt nichts mehr auf den Sitz. Echte Bahnen ändern den Radius ganz allmählich, damit es nicht ruckt.', '圆形回环如果顶部刚好能撑住，底部受力就一定至少有 6 g。所以真正的回环是水滴形：下面宽，上面窄。小丘做成抛物线时，车和乘客以同样的方式下落，座位上就没有压力了。真实的过山车半径是慢慢变化的，这样不会猛地一震。', 'A circular loop always loads people with at least 6 g at the bottom if the car just holds at the top. That is why real loops are teardrops: wide at the bottom, tight at the top. On a hill shaped like the path of a thrown ball, car and passengers fall equally fast, so nothing presses on the seat any more. Real coasters change the radius quite gradually so that there is no jerk.'),
      mehr: ['M-C06', 'M-D02']
    },
    {
      id: 'licht', farbe: '#b8862b', name: t('Die Lichterkette', 'LED 灯串', 'The fairy lights'),
      kurz: t('Schalte LEDs so zusammen, dass alle leuchten, keine durchbrennt und die Batterie lange hält.', '把 LED 接好：全部亮起，一个也不烧坏，电池还要用得久。', 'Connect LEDs so that all light up, none burns out and the battery lasts long.'),
      regeln: [t('In einem Strang sitzen LEDs und ein Widerstand hintereinander. Alle Stränge hängen nebeneinander an 12 V.', '一串里，LED 和一个电阻依次相连。所有灯串并排接在 12 V 上。', 'In a string LEDs and one resistor sit one behind the other. All strings hang side by side on 12 V.'),
        t('Eine rote LED braucht 2 V, eine blaue 3 V. Was übrig bleibt, liegt am Widerstand: Strom = restliche Spannung : Widerstand.', '红色 LED 要 2 V，蓝色要 3 V。剩下的电压落在电阻上：电流 = 剩余电压 ÷ 电阻。', 'A red LED needs 2 V, a blue one 3 V. What is left lies across the resistor: current = remaining voltage : resistance.'),
        t('Durch jede LED sollen 10 bis 20 mA fließen, und zwar auch dann, wenn die Batterie 11,5 V oder 12,5 V hat.', '每个 LED 的电流要在 10 到 20 mA 之间，电池是 11.5 V 或 12.5 V 时也一样。', '10 to 20 mA should flow through each LED, even when the battery has 11.5 V or 12.5 V.')],
      levels: [
        { name: t('Zwölf rote', '十二个红灯', 'Twelve red ones'), auftrag: t('Bringe genau 12 rote LEDs unter.', '正好用上 12 个红色 LED。', 'Use exactly 12 red LEDs.'), silber: 42, gold: 37 },   // 36.4
        { name: t('Rot und Blau', '红与蓝', 'Red and blue'), auftrag: t('Bringe genau 8 rote und 6 blaue LEDs unter.', '正好用上 8 个红色和 6 个蓝色 LED。', 'Use exactly 8 red and 6 blue LEDs.'), silber: 58, gold: 51 }   // 49.7
      ],
      einheit: w => num(w, 1) + ' mA', wertname: t('Strom', '电流', 'Current'), werte: r => ({ s: r.strang + 1, r: r.rot, a: r.zr, b: r.blau, c: r.zb }),
      grund: {
        zahl: t('Die Zahl stimmt nicht: Es sind {r} rote (nötig {a}) und {b} blaue (nötig {c}).', '数量不对：红色 {r} 个（需要 {a}），蓝色 {b} 个（需要 {c}）。', 'The number is wrong: there are {r} red ones (needed {a}) and {b} blue ones (needed {c}).'),
        hell: t('Strang {s} brennt durch: Bei voller Batterie fließen mehr als 20 mA.', '第 {s} 串烧坏了：电池充满时电流超过 20 mA。', 'String {s} burns out: with a full battery more than 20 mA flow.'),
        dunkel: t('Strang {s} ist zu dunkel: Bei schwacher Batterie fließen weniger als 10 mA.', '第 {s} 串太暗：电池变弱时电流不到 10 mA。', 'String {s} is too dark: with a weak battery less than 10 mA flow.')
      },
      gut: t('Alle LEDs leuchten, auch bei schwacher und bei voller Batterie.', '所有 LED 都亮了，电池弱或满都没问题。', 'All LEDs light up, with a weak and with a full battery.'),
      tipps: [t('Derselbe Strom fließt durch alle LEDs eines Strangs. Lange Stränge nutzen ihn mehrmals.', '同一股电流流过一串里的所有 LED。串得越长，它被利用的次数越多。', 'The same current flows through all LEDs of a string. Long strings use it several times.'),
        t('Zu lang ist auch schlecht: Bleibt wenig Spannung für den Widerstand, schwankt der Strom stark. Achte auf die Breite des Balkens.', '太长也不好：留给电阻的电压太少，电流就波动得厉害。注意横条的宽度。', 'Too long is bad as well: if little voltage is left for the resistor, the current varies strongly. Watch the width of the bar.'),
        t('Wähle in jedem Strang den größten Widerstand, bei dem er noch grün ist.', '每一串都选仍然是绿色的最大电阻。', 'In every string choose the largest resistor with which it is still green.')],
      warum: t('Hintereinander teilen sich LEDs die Spannung und benutzen denselben Strom. Deshalb sparen lange Stränge. Der Widerstand hält den Strom ruhig, und dafür braucht er selbst ein paar Volt. Gute Lampen ersetzen ihn durch eine kleine Schaltung, die den Strom regelt und kaum Wärme erzeugt.', '串联时，LED 分担电压，共用同一股电流，所以长灯串省电。电阻让电流保持平稳，为此它自己也要占几伏。好的灯具用一个小电路代替电阻，它能调节电流，而且几乎不发热。', 'In series, LEDs share the voltage and use the same current. That is why long strings save power. The resistor keeps the current steady, and for that it needs a few volts itself. Good lamps replace it with a small circuit that controls the current and hardly produces any heat.'),
      mehr: ['E-B12', 'E-B03']
    },
    {
      id: 'gleiter', farbe: '#2e8a6e', name: t('Der Gleiter', '滑翔机', 'The glider'),
      kurz: t('Entwirf ein Flugzeug aus Balsaholz, das aus geringer Höhe 100 m weit gleitet.', '用轻木设计一架滑翔机，从不高的地方滑出 100 m。', 'Design a plane of balsa wood that glides 100 m from a small height.'),
      regeln: [t('Gezählt wird die Höhe, die der Gleiter für 100 m Strecke verliert, bei ruhiger Luft.', '成绩是在静止空气中滑行 100 m 所损失的高度。', 'What counts is the height the glider loses over 100 m, in calm air.'),
        t('Über 9° Anstellwinkel reißt die Strömung ab. Ein langer, dünner Flügel kann brechen.', '迎角超过 9° 会失速。又长又薄的机翼可能折断。', 'Above an angle of attack of 9° the wing stalls. A long, thin wing can break.'),
        t('Der Punkt im unteren Bild muss im grünen Feld liegen. Leitwerk und Gewicht in der Nase verschieben ihn.', '下方图里的点必须落在绿色区域内。尾翼和机头配重能移动它。', 'The dot in the lower picture must lie in the green field. The tail and the weight in the nose shift it.')],
      levels: [
        { name: t('Freie Wahl', '自由设计', 'Free choice'), auftrag: t('Die Spannweite darf bis zu 150 cm betragen.', '翼展最大 150 cm。', 'The wingspan may be up to 150 cm.'), silber: 10, gold: 8.7 },   // 8.3
        { name: t('Für den Rucksack', '能装进背包', 'For the rucksack'), auftrag: t('Die Spannweite darf höchstens 60 cm betragen.', '翼展最多 60 cm。', 'The wingspan may be 60 cm at most.'), silber: 14, gold: 12.6 }   // 12.2
      ],
      einheit: w => num(w, 1) + ' m', wertname: t('Höhe', '高度', 'Height'), werte: r => ({ z: num(r.zahl, 1) }),
      grund: {
        kiste: t('Der Flügel ist zu lang für diese Aufgabe: höchstens 60 cm.', '机翼对这一关来说太长：最多 60 cm。', 'The wing is too long for this level: 60 cm at most.'),
        abriss: t('Die Strömung reißt ab: Der Flügel steht zu steil und trägt plötzlich nicht mehr.', '失速了：机翼太陡，突然失去升力。', 'The wing stalls: it stands too steep and suddenly no longer carries.'),
        fluegel: t('Der Flügel bricht. Mach ihn kürzer oder tiefer.', '机翼断了。把它做短些，或者加大翼弦。', 'The wing breaks. Make it shorter or deeper.'),
        schwanz: t('Schwanzlastig: Der Gleiter bäumt sich auf und stürzt ab. Er braucht mehr Gewicht vorn oder ein größeres Leitwerk.', '尾重：滑翔机抬头，然后坠落。需要更多机头配重或更大的尾翼。', 'Tail-heavy: the glider rears up and crashes. It needs more weight at the front or a larger tail.'),
        nase: t('Kopflastig: Der Gleiter taucht nach unten weg. Nimm Gewicht aus der Nase oder verkleinere das Leitwerk.', '头重：滑翔机一头扎下去。减少机头配重，或缩小尾翼。', 'Nose-heavy: the glider dives. Take weight out of the nose or make the tail smaller.')
      },
      gut: t('Er fliegt! Aus 1 m Höhe kommt er {z} m weit.', '飞起来了！每下降 1 m，能前进 {z} m。', 'It flies! From a height of 1 m it gets {z} m far.'),
      tipps: [t('Bring den Gleiter zuerst ins Gleichgewicht. Vorher fliegt kein noch so schöner Flügel.', '先让滑翔机平衡。不平衡，再漂亮的机翼也飞不了。', 'First bring the glider into balance. Before that not even the finest wing will fly.'),
        t('Vergleiche die beiden Balken. Ist der violette lang, hilft ein längerer Flügel oder ein kleinerer Winkel.', '比较两条横条。紫色的长，就加长机翼或减小迎角。', 'Compare the two bars. If the violet one is long, a longer wing or a smaller angle helps.'),
        t('Am besten gleitet er, wenn sich beide Bremsen die Waage halten. Ein großes Leitwerk bremst mit.', '两种阻力大致相当时滑得最好。大尾翼也会增加阻力。', 'It glides best when the two brakes balance. A large tail brakes as well.')],
      warum: t('Ein Flügel erzeugt Auftrieb, indem er Luft nach unten lenkt. An den Flügelspitzen entstehen dabei Wirbel, die bremsen. Lange, schmale Flügel haben schwache Wirbel, aber sie brechen leichter, und sehr schmale Flügel sind bei kleinen Modellen schlechter, weil die Luft für sie zäher wirkt. Segelflugzeuge mit 25 m Spannweite kommen aus 1 km Höhe rund 60 km weit.', '机翼把空气往下推，从而产生升力。翼尖会形成涡流，带来阻力。又长又窄的机翼涡流弱，但容易折断；而且在小模型上，太窄的机翼效果更差，因为空气对它来说显得更黏。翼展 25 m 的滑翔机从 1 km 高度能飞约 60 km。', 'A wing creates lift by turning air downwards. At the wing tips vortices arise that brake. Long, narrow wings have weak vortices, but they break more easily, and on small models very narrow wings are worse because the air seems thicker to them. Gliders with a span of 25 m get about 60 km far from a height of 1 km.'),
      mehr: ['M-D13', 'TM-B08']
    },
    {
      id: 'damm', farbe: '#4a5f7a', name: t('Die Staumauer', '混凝土大坝', 'The dam'),
      kurz: t('Halte einen 40 m tiefen See zurück, mit so wenig Beton wie möglich.', '用尽量少的混凝土，挡住 40 m 深的湖水。', 'Hold back a lake 40 m deep with as little concrete as possible.'),
      regeln: [t('Die Mauer ist 42 m hoch und hält nur durch ihr Gewicht. Gerechnet wird ein Stück von 1 m Länge.', '坝高 42 m，只靠自身重量挡水。按 1 m 长的一段来计算。', 'The wall is 42 m high and holds only through its weight. A piece 1 m long is calculated.'),
        t('Sie darf nicht rutschen: Die Reibung am Fels muss 1,4-mal so stark sein wie der Druck des Wassers.', '它不能滑动：与岩石的摩擦力必须是水推力的 1.4 倍。', 'It must not slide: the friction on the rock must be 1.4 times as strong as the push of the water.'),
        t('Sie darf nicht reißen: Die Gesamtkraft muss das mittlere Drittel des Bodens treffen, wenn der See voll ist.', '它不能开裂：湖满时，合力必须落在坝底中间的三分之一。', 'It must not crack: the total force must meet the middle third of the base when the lake is full.')],
      levels: [
        { name: t('Dichter Fels', '不透水的岩石', 'Tight rock'), auftrag: t('Unter der Mauer dringt kein Wasser ein.', '坝底没有水渗入。', 'No water gets under the wall.'), silber: 700, gold: 615 },   // 609
        { name: t('Wasser von unten', '来自下面的水', 'Water from below'), auftrag: t('Wasser sickert unter die Mauer und drückt sie nach oben. Eine Drainage nimmt zwei Drittel dieses Drucks weg.', '水渗到坝底，把坝往上托。排水设施能去掉三分之二的托力。', 'Water seeps under the wall and pushes it up. Drains take away two thirds of this push.'), silber: 850, gold: 735 }   // 717
      ],
      einheit: w => num(w, 0) + ' m³', wertname: t('Beton', '混凝土', 'Concrete'), werte: r => ({ h: num(r.halt, 2), b: num(r.B, 1) }),
      grund: {
        rutscht: t('Die Mauer rutscht weg. Die Reibung ist nur {h}-mal so stark wie der Wasserdruck, nötig ist 1,4.', '大坝滑走了。摩擦力只有水推力的 {h} 倍，需要 1.4 倍。', 'The wall slides away. The friction is only {h} times as strong as the push of the water, 1.4 is needed.'),
        kippt: t('Die Mauer kippt um: Die Gesamtkraft trifft gar nicht mehr auf ihren Boden.', '大坝翻倒了：合力已经落在坝底之外。', 'The wall tips over: the total force no longer meets its base at all.'),
        riss: t('Auf der Wasserseite hebt sich die Mauer an und reißt. Die Gesamtkraft liegt zu weit zur Talseite.', '上游一侧被抬起、开裂。合力太偏向下游。', 'On the water side the wall lifts and cracks. The total force lies too far towards the valley.')
      },
      gut: t('Der See ist voll, die Mauer steht. Am Boden ist sie {b} m breit.', '湖满了，大坝稳稳站着。坝底宽 {b} m。', 'The lake is full, the wall stands. At the base it is {b} m wide.'),
      tipps: [t('Unten drückt das Wasser am stärksten. Wo sollte die Mauer also breit sein?', '越深，水压越大。那么坝的哪里应该宽？', 'The water pushes hardest at the bottom. So where should the wall be wide?'),
        t('Ist die Wasserseite etwas schräg, steht Wasser auf der Mauer und drückt sie fest auf den Fels.', '上游面稍微倾斜，水就压在坝上，帮它压紧岩石。', 'If the water side slopes a little, water stands on the wall and presses it firmly onto the rock.'),
        t('Schau, welche Regel gerade knapp ist, Rutschen oder Reißen. Die beste Mauer schöpft beide aus.', '看看现在哪条规则最紧，是滑动还是开裂。最好的坝两条都刚好满足。', 'See which rule is tight at the moment, sliding or cracking. The best wall makes full use of both.')],
      warum: t('Der Druck wächst mit der Tiefe, nicht mit der Größe des Sees. Darum ist die Mauer fast ein Dreieck. Wasser, das unten eindringt, ist gefährlich, denn es nimmt der Mauer Gewicht weg. Echte Mauern haben deshalb Kontrollgänge und Bohrungen, durch die es abfließt. In engen Felstälern baut man lieber dünne Bogenmauern, die den Druck wie ein liegender Torbogen an die Berge weitergeben.', '水压随深度增加，和湖的大小无关，所以坝体近似三角形。渗到坝底的水很危险，因为它抵消了坝的重量。真正的大坝因此有检查廊道和排水孔，让水流走。在狭窄的岩石山谷里，人们更喜欢造薄薄的拱坝，它像一个平躺的拱门，把压力传给两边的山。', 'The pressure grows with the depth, not with the size of the lake. That is why the wall is almost a triangle. Water that gets in below is dangerous because it takes weight away from the wall. Real walls therefore have inspection tunnels and boreholes through which it drains. In narrow rocky valleys people prefer thin arch dams, which pass the pressure on to the mountains like an archway lying down.'),
      mehr: ['M-C08', 'M-C26']
    },
    {
      id: 'haus', farbe: '#a8572c', name: t('Das sparsame Haus', '省能源的房子', 'The thrifty house'),
      kurz: t('Du hast ein altes Haus und ein festes Budget. Wohin mit dem Geld, damit es im Winter am wenigsten Wärme braucht?', '一栋老房子，一笔固定的预算。钱花在哪里，冬天需要的热量最少？', 'You have an old house and a fixed budget. Where should the money go so that it needs the least heat in winter?'),
      regeln: [t('Dämmung kostet pro cm Dicke und m² Fläche: Wand 5 €, Dach 2,50 €, Boden 4 €. Fenster kosten 220 € pro m² mit zwei Scheiben und 300 € mit drei.', '保温材料按每 cm 厚、每 m² 面积收费：墙 5 欧元，屋顶 2.5 欧元，地面 4 欧元。双层玻璃窗每 m² 220 欧元，三层 300 欧元。', 'Insulation costs per cm of thickness and m² of area: wall €5, roof €2.50, floor €4. Windows cost €220 per m² with two panes and €300 with three.'),
        t('Nach Norden, Osten und Westen gibt es immer 8 m² Fenster. Auch sie bekommen neue Scheiben.', '朝北、东、西的窗户固定为 8 m²，也要换新玻璃。', 'Facing north, east and west there are always 8 m² of windows. They get new panes as well.'),
        t('Gezählt wird die Heizwärme für einen Winter bei 20 °C im Haus.', '成绩是室内 20 °C 时一个冬天所需的供暖热量。', 'What counts is the heat for one winter at 20 °C in the house.')],
      levels: [
        { name: t('Sonniger Hügel', '阳光山坡', 'Sunny hill'), auftrag: t('Budget 28 000 €. Das Haus darf höchstens 9000 kWh brauchen.', '预算 28 000 欧元。热量最多 9000 kWh。', 'Budget €28,000. The house may need 9000 kWh at most.'), silber: 7700, gold: 6600 },   // 6340
        { name: t('Schattiges Tal', '背阴山谷', 'Shady valley'), auftrag: t('Nur 16 000 €, kältere Winter und kaum Sonne. Das Haus darf höchstens 17 000 kWh brauchen.', '只有 16 000 欧元，冬天更冷，几乎没有阳光。热量最多 17 000 kWh。', 'Only €16,000, colder winters and hardly any sun. The house may need 17,000 kWh at most.'), silber: 14500, gold: 12700 }   // 12210
      ],
      einheit: w => num(w, 0) + ' kWh', wertname: t('Wärme', '热量', 'Heat'), werte: r => ({ p: num(r.preis, 0), q: num(r.wert, 0) }),
      grund: {
        geld: t('Das kostet {p} €. So viel Geld ist nicht da.', '这要花 {p} 欧元，没有这么多钱。', 'That costs €{p}. There is not that much money.'),
        kalt: t('Das Haus braucht noch {q} kWh. Schau, welcher Balken am längsten ist.', '房子还需要 {q} kWh。看看哪一条最长。', 'The house still needs {q} kWh. See which bar is the longest.')
      },
      gut: t('Warm und bezahlt: Es kostete {p} €.', '又暖和又没超支：花了 {p} 欧元。', 'Warm and paid for: it cost €{p}.'),
      tipps: [t('Der erste Zentimeter Dämmung bringt viel, der zwanzigste fast nichts. Verteile das Geld.', '第一厘米保温层效果很大，第二十厘米几乎没用。把钱分散开。', 'The first centimetre of insulation brings a lot, the twentieth almost nothing. Spread the money.'),
        t('Miss, was 1000 € an jeder Stelle bringen. Nimm dort Geld weg, wo es am wenigsten hilft.', '量一量 1000 欧元花在每个地方能省多少。从效果最小的地方抽走钱。', 'Measure what €1000 bring in each place. Take money away where it helps least.'),
        t('Ein Südfenster heizt mit, wenn die Sonne scheint. Im Schatten ist es nur ein Loch in der Dämmung.', '有太阳时，南窗能帮着供暖；在阴影里，它只是保温层上的一个洞。', 'A south window helps to heat when the sun shines. In the shade it is only a hole in the insulation.')],
      warum: t('Doppelt so dicke Dämmung lässt etwa halb so viel Wärme durch. Beim ersten Mal spart man damit viel, beim nächsten Mal nur noch die Hälfte davon. Am besten ist das Geld verteilt, wenn der nächste Euro überall gleich viel spart. Diese Regel gilt für viele Entscheidungen, auch für deine Zeit beim Lernen. Bei echten Häusern zählen außerdem dichte Fugen, die Heizung selbst und Schatten im Sommer.', '保温层加厚一倍，透过的热量大约减半。第一次加厚省得多，下一次就只省其中的一半。当下一欧元花在哪里都省得一样多时，钱就分配得最好。这条规律适用于许多决定，也适用于你的学习时间。真正的房子还要考虑缝隙是否密封、供暖设备本身，以及夏天的遮阳。', 'Insulation twice as thick lets about half as much heat through. The first time this saves a lot, the next time only half of that. The money is best shared out when the next euro saves equally much everywhere. This rule holds for many decisions, also for your time when learning. In real houses tight joints, the heating itself and shade in summer count as well.'),
      mehr: ['W-C02']
    });
})();
