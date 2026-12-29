/* vSpace – Themen-Touren / 主题路线 / theme tours: one everyday question, answered by lessons from several subjects.

   window.VSPACE_TOURS = [{ id, color, title, lead, stops: [[lesson id, text]], later: [[lesson id, text]], ask: [[question, answer]] }]
   stops: classes 7–10 in the order of the story; later: lessons for years 11–13. The text says what the lesson adds to the story.
   A lesson opened from a tour gets &t=<tour id>; shared/lesson.js then shows the way on.  Check:  node tools/check-touren.js */
(function () {
  const t = (de, zh, en) => ({ de, zh, en });
  window.VSPACE_TOURS = [
    {
      id: 'handy', color: '#2f6fae',
      title: t('Was steckt im Handy?', '手机里有什么？', 'What is inside a phone?'),
      lead: t('Du tippst auf das Glas, und auf der anderen Seite der Welt leuchtet ein Bild auf. Dazwischen liegen Physik, Informatik und ein paar geniale Tricks. Geh ihnen von außen nach innen nach.',
        '你点一下玻璃，世界另一头就亮起一幅画面。中间隔着物理、信息学和几个天才的窍门。让我们从外到里看一看。',
        'You tap on the glass, and on the other side of the world a picture lights up. In between lie physics, computing and a few brilliant tricks. Follow them from the outside in.'),
      stops: [
        ['TG-B01', t('Es beginnt am Glas. Woher weiß es, wo dein Finger ist?', '从玻璃开始：它怎么知道你的手指在哪里？', 'It begins at the glass. How does it know where your finger is?')],
        ['TG-C01', t('Unter dem Glas liegt bei vielen Geräten ein LCD: Millionen Lichtventile.', '许多设备的玻璃下面是液晶屏：几百万个光阀。', 'Under the glass many devices have an LCD: millions of light valves.')],
        ['IN-B01', t('Welche Ventile wie weit öffnen, sagen Zahlen. Im Gerät bestehen sie nur aus Nullen und Einsen.', '每个光阀开多大，由数字决定。在设备里，数字全都只由 0 和 1 组成。', 'Numbers say how far each valve opens. In the device they consist only of zeros and ones.')],
        ['IN-B04', t('Drei Zahlen für jeden Punkt: So wird aus einer Tabelle ein Bild.', '每个点三个数：一张表就这样变成了一幅画。', 'Three numbers for every pixel: this is how a table becomes a picture.')],
        ['IR-C01', t('Mit Nullen und Einsen kann man rechnen. Dafür genügen winzige Schalter.', '0 和 1 可以用来计算，只需要极小的开关。', 'You can calculate with zeros and ones. Tiny switches are enough for that.')],
        ['IR-C04', t('Milliarden solcher Schalter bilden den Prozessor. Schau ihm Schritt für Schritt zu.', '几十亿个这样的开关组成处理器。一步一步看它工作。', 'Billions of such switches form the processor. Watch it step by step.')],
        ['E-C11', t('Das alles braucht Strom. Was die Zahlen auf dem Akku wirklich bedeuten.', '这一切都要用电。电池上的数字到底是什么意思？', 'All this needs electricity. What the numbers on the battery really mean.')],
        ['E-C17', t('Beim Telefonieren wird deine Stimme zu Strom, und am anderen Ende wird aus Strom wieder Schall.', '打电话时，声音变成电流，到了另一头，电流又变回声音。', 'When you phone, your voice becomes current, and at the other end the current becomes sound again.')],
        ['IR-B01', t('Eine Nachricht reist in Paketen. Jedes sucht sich seinen Weg.', '一条消息是分成数据包上路的，每个包自己找路。', 'A message travels in packets. Each finds its own way.')],
        ['TG-C02', t('Und woher weiß das Handy, wo es gerade ist? Es hört nur zu und stoppt die Zeit.', '手机怎么知道自己在哪里？它只是听，并且计时。', 'And how does the phone know where it is? It only listens and measures time.')]
      ],
      later: [
        ['E-D09', t('Der Transistor: der Schalter ohne bewegliche Teile, aus dem alles gebaut ist.', '晶体管：没有活动部件的开关，一切都由它搭成。', 'The transistor: the switch without moving parts of which everything is built.')],
        ['Z-D05', t('Was im Lithium-Ionen-Akku hin- und herwandert.', '锂离子电池里来回移动的是什么？', 'What wanders back and forth in the lithium-ion battery.')],
        ['E-D14', t('Wie eine Funkwelle aussieht.', '无线电波是什么样子？', 'What a radio wave looks like.')]
      ],
      ask: [
        [t('Warum reagiert der Bildschirm nicht auf einen Plastikstift?', '为什么屏幕对塑料笔没有反应？', 'Why does the screen not react to a plastic pen?'), t('Plastik leitet nicht. Das Glas bemerkt nur Dinge, die Strom leiten, wie deine Haut.', '塑料不导电。屏幕只能察觉像皮肤这样能导电的东西。', 'Plastic does not conduct. The glass notices only things that conduct electricity, like your skin.')],
        [t('Das Handy ist im Flugmodus und sendet nichts. Kann es trotzdem Satelliten empfangen?', '手机开了飞行模式，什么都不发送。它还能接收卫星信号吗？', 'The phone is in flight mode and sends nothing. Can it still receive satellites?'), t('Ja, wenn der Empfänger eingeschaltet bleibt. Für die Ortung muss es nur zuhören, nicht senden.', '能，只要接收器还开着。定位只需要听，不需要发送。', 'Yes, if the receiver stays switched on. For finding its position it only has to listen, not to send.')]
      ]
    },
    {
      id: 'klima', color: '#c44832',
      title: t('Warum wird die Erde wärmer?', '地球为什么在变暖？', 'Why is the Earth getting warmer?'),
      lead: t('Alle reden vom Klima. Hier prüfst du selbst, was dahintersteckt: Woher kommt die Wärme, warum bleibt sie, und was ändert sich dadurch?',
        '人人都在谈气候。在这里你可以自己检验：热量从哪里来，为什么留得住，又会带来什么变化？',
        'Everybody talks about the climate. Here you check for yourself what is behind it: where does the heat come from, why does it stay, and what changes because of it?'),
      stops: [
        ['W-C04', t('Zwischen Sonne und Erde ist nichts, und doch kommt Wärme an: als Strahlung.', '太阳和地球之间什么也没有，热量却能到达：靠的是辐射。', 'Between Sun and Earth there is nothing, and yet heat arrives: as radiation.')],
        ['W-C15', t('Die Erde strahlt Wärme zurück ins All. Einen Teil hält die Luft fest. Ohne das wäre sie eine Eiskugel.', '地球把热量辐射回太空，一部分被空气留住。没有它，地球就是一个冰球。', 'The Earth radiates heat back into space. Part of it is held by the air. Without that it would be a ball of ice.')],
        ['R-C12', t('CO₂ gab es schon immer. Neu ist, dass mehr dazukommt, als Wälder und Meere aufnehmen.', 'CO₂ 一直都有。新的情况是，增加的量超过了森林和海洋能吸收的量。', 'There has always been CO₂. What is new is that more is added than forests and seas take up.')],
        ['R-C09', t('Woher es kommt, siehst du am Auto: Aus 1 kg Benzin werden rund 3 kg CO₂.', '看看汽车就知道它从哪里来：1 kg 汽油变成约 3 kg CO₂。', 'Where it comes from you see in a car: 1 kg of petrol becomes about 3 kg of CO₂.')],
        ['D-C08', t('Was ist überhaupt Klima? Der Durchschnitt aus 30 Jahren Wetter, nicht der heiße Tag gestern.', '气候到底是什么？是 30 年天气的平均，而不是昨天那个大热天。', 'What is climate anyway? The average of 30 years of weather, not the hot day yesterday.')],
        ['D-C07', t('Eis schmilzt. Aber welches Eis lässt das Meer steigen?', '冰在融化。但哪种冰会让海面上升？', 'Ice is melting. But which ice makes the sea rise?')],
        ['D-C09', t('Im Norden taut Boden auf, der seit der Eiszeit gefroren war, und gibt selbst Treibhausgase frei.', '在北方，从冰期起就冻着的土地正在融化，自己又放出温室气体。', 'In the north, ground that has been frozen since the ice age is thawing and releases greenhouse gases itself.')],
        ['J-C07', t('Ein Grad klingt wenig. Für ein Korallenriff ist es sehr viel.', '一度听起来很少，对珊瑚礁来说却非常多。', 'One degree sounds little. For a coral reef it is a great deal.')],
        ['GM-C02', t('In der Stadt wird es noch heißer. Bäume und helle Dächer helfen sofort.', '城市里更热。树木和浅色屋顶马上就能帮上忙。', 'In the city it gets even hotter. Trees and light roofs help at once.')]
      ],
      later: [
        ['R-D14', t('Warum CO₂ Wärmestrahlung schluckt, Stickstoff aber nicht.', '为什么 CO₂ 吸收热辐射，氮气却不吸收？', 'Why CO₂ swallows heat radiation but nitrogen does not.')],
        ['W-D16', t('Die Temperatur der Erde ausrechnen: Einnahmen gleich Ausgaben.', '算一算地球的温度：收入等于支出。', 'Calculating the temperature of the Earth: income equals spending.')],
        ['R-D16', t('Ein Teil des CO₂ landet im Meer und macht es saurer.', '一部分 CO₂ 进入海洋，让海水变酸。', 'Part of the CO₂ ends up in the sea and makes it more acidic.')]
      ],
      ask: [
        [t('Ist der Treibhauseffekt an sich schlecht?', '温室效应本身是坏事吗？', 'Is the greenhouse effect bad in itself?'), t('Nein. Ohne ihn wäre die Erde im Mittel rund 33 Grad kälter und fast überall gefroren. Das Problem ist, dass er stärker wird.', '不是。没有它，地球平均会冷约 33 度，几乎到处冰封。问题在于它正在增强。', 'No. Without it the Earth would be about 33 degrees colder on average and frozen almost everywhere. The problem is that it is getting stronger.')],
        [t('Ein schwimmender Eisberg schmilzt. Steigt das Meer dadurch merklich?', '一座漂浮的冰山融化了，海面会因此明显上升吗？', 'A floating iceberg melts. Does the sea rise noticeably because of it?'), t('Nein, er verdrängt schon vorher so viel Wasser, wie er wiegt. Merklich steigt das Meer durch Eis, das vom Land kommt.', '不会，它漂着时排开的水就和自己一样重。让海面明显上升的是来自陆地的冰。', 'No, it already pushes aside as much water as it weighs. The sea rises noticeably through ice that comes from the land.')]
      ]
    },
    {
      id: 'mars', color: '#b8602e',
      title: t('Flug zum Mars', '飞向火星', 'Flight to Mars'),
      lead: t('Du planst die erste Reise von Menschen zum Mars. Bei jeder Station musst du ein Problem lösen, sonst kommt niemand an.',
        '你来计划人类的第一次火星之旅。每一站都要解决一个问题，否则谁也到不了。',
        'You are planning the first journey of people to Mars. At every stop you must solve a problem, or nobody will arrive.'),
      stops: [
        ['U-B03', t('Wie weit ist es überhaupt? Baue das Sonnensystem in deiner Stadt nach.', '到底有多远？在你的城市里搭一个太阳系。', 'How far is it anyway? Rebuild the solar system in your town.')],
        ['M-C12', t('Im All gibt es nichts, woran man sich abstoßen kann. Man muss etwas wegwerfen.', '太空里没有东西可以蹬，只能往后扔东西。', 'In space there is nothing to push off from. You have to throw something away.')],
        ['TM-C07', t('Der größte Teil der Rakete ist Treibstoff. Leere Tanks müssen unterwegs weg.', '火箭的大部分是燃料，空罐子要在路上扔掉。', 'Most of the rocket is fuel. Empty tanks have to go on the way.')],
        ['U-B06', t('Motor aus! Ab jetzt schwebt alles an Bord. Aber warum eigentlich?', '发动机关了！从现在起，船上的一切都飘着。可这是为什么呢？', 'Engine off! From now on everything on board floats. But why, actually?')],
        ['R-C10', t('Monate in einer dichten Kapsel: Wohin mit dem ausgeatmeten CO₂?', '在密闭的舱里待几个月：呼出的 CO₂ 怎么办？', 'Months in a sealed capsule: what to do with the CO₂ breathed out?')],
        ['U-C04', t('„Houston, wir haben ein Problem“, und die Antwort kommt erst nach vielen Minuten.', '“休斯敦，我们遇到了麻烦”，可回答要过很多分钟才到。', '"Houston, we have a problem", and the answer comes only after many minutes.')],
        ['M-C21', t('Vor der Landung muss das Schiff bremsen. Die Marsluft ist sehr dünn, reicht ein Fallschirm?', '着陆前飞船必须减速。火星空气非常稀薄，降落伞够用吗？', 'Before landing the ship must brake. The air on Mars is very thin, is a parachute enough?')],
        ['U-B07', t('Den Rest bremst ein Triebwerk. Übe das vorher auf dem Mond, dort gibt es gar keine Luft.', '剩下的靠发动机减速。先在月球上练一练，那里完全没有空气。', 'An engine brakes the rest. Practise this on the Moon first, there is no air at all there.')],
        ['M-B03', t('Angekommen! Du wiegst nur noch gut ein Drittel und hast doch dieselbe Masse.', '到了！你的体重只剩三分之一多一点，质量却没变。', 'Arrived! You weigh only a good third and still have the same mass.')],
        ['IR-B02', t('Der Rover kann nicht auf Befehle warten. Schreib ihm ein Programm.', '火星车等不了指令，给它写个程序吧。', 'The rover cannot wait for commands. Write it a program.')]
      ],
      later: [
        ['M-D16', t('Erst einmal in die Umlaufbahn: Fallen, ohne unten anzukommen.', '先进入轨道：一直在落，却落不到地。', 'First into orbit: falling without ever arriving at the bottom.')],
        ['M-D17', t('Der sparsamste Weg zum Mars ist eine halbe Ellipse und dauert rund neun Monate.', '去火星最省燃料的路是半个椭圆，大约要九个月。', 'The most economical way to Mars is half an ellipse and takes about nine months.')],
        ['M-D18', t('Schwung holen bei einem Planeten, ganz ohne Treibstoff.', '不用燃料，向行星借一把力。', 'Gathering speed from a planet, entirely without fuel.')]
      ],
      ask: [
        [t('Warum lenkt niemand den Rover live von der Erde aus?', '为什么没有人从地球上实时遥控火星车？', 'Why does nobody steer the rover live from the Earth?'), t('Das Funksignal braucht je nach Abstand etwa 3 bis 22 Minuten für einen Weg. Bis der Befehl „Stopp“ ankommt, ist er längst im Graben.', '无线电信号单程就要约 3 到 22 分钟，看距离而定。等“停”的指令到了，车早就掉进沟里了。', 'Depending on the distance the radio signal needs about 3 to 22 minutes for one way. By the time the command "stop" arrives, it is long in the ditch.')],
        [t('Eine Astronautin hat auf der Erde 60 kg Masse. Wie groß ist ihre Masse auf dem Mars?', '一名宇航员在地球上质量为 60 kg。在火星上质量是多少？', 'An astronaut has a mass of 60 kg on the Earth. What is their mass on Mars?'), t('60 kg. Masse ist überall gleich, nur die Gewichtskraft ist kleiner.', '60 kg。质量到哪里都一样，变小的只是重力。', '60 kg. Mass is the same everywhere, only the weight force is smaller.')]
      ]
    },
    {
      id: 'fahrrad', color: '#2e8a6e',
      title: t('Rund ums Fahrrad', '自行车里的学问', 'All about the bicycle'),
      lead: t('Kein anderes Fahrzeug kommt mit so wenig Energie so weit. An jeder Ecke des Rades steckt ein Stück Physik oder Mathematik.',
        '没有别的交通工具能用这么少的能量走这么远。自行车的每个角落都藏着一点物理或数学。',
        'No other vehicle gets so far with so little energy. In every corner of the bicycle there is a piece of physics or maths.'),
      stops: [
        ['Y-C07', t('Der Motor bist du: Milliarden kleiner Köpfchen ziehen in deinen Muskeln.', '发动机就是你：肌肉里几十亿个小头在拉。', 'You are the engine: billions of little heads pull in your muscles.')],
        ['M-B12', t('Kette und Zahnräder machen aus langsamem Treten schnelles Rollen oder aus wenig Kraft viel.', '链条和齿轮把慢慢踩变成飞快转，或者把小力变成大力。', 'Chain and gear wheels turn slow pedalling into fast rolling, or little force into much.')],
        ['G-B05', t('Eine Umdrehung des Rades: Wie weit bist du dann?', '车轮转一圈，你走了多远？', 'One turn of the wheel: how far are you then?')],
        ['TM-B03', t('Damit sich das Rad fast von allein dreht, rollen in der Nabe kleine Kugeln.', '车轮几乎能自己转下去，因为轴里有小滚珠在滚动。', 'So that the wheel turns almost by itself, small balls roll in the hub.')],
        ['F-B03', t('Ein Schild sagt 10 %. Wie steil ist das wirklich?', '路牌写着 10 %，到底有多陡？', 'A sign says 10 %. How steep is that really?')],
        ['M-B08', t('Ohne Reibung könntest du weder anfahren noch bremsen noch lenken.', '没有摩擦，你既不能起步，也不能刹车和转弯。', 'Without friction you could neither start nor brake nor steer.')],
        ['M-C11', t('Ein Ball rollt auf die Straße. Wie viele Meter vergehen, bis du stehst?', '一个球滚到路上，你要骑出多少米才能停下？', 'A ball rolls onto the road. How many metres pass before you stand still?')],
        ['E-C06', t('Es wird dunkel: Der Dynamo macht aus Drehung Strom.', '天黑了：发电机把转动变成电。', 'It is getting dark: the dynamo makes electricity out of turning.')],
        ['O-C05', t('Und der Rückstrahler? Er besteht aus Spiegelecken, die Licht dorthin zurückschicken, wo es herkommt.', '尾部反光片呢？它由许多镜子角组成，把光送回来的地方。', 'And the reflector? It consists of mirror corners that send light back to where it came from.')]
      ],
      later: [
        ['W-D14', t('Warum die Luftpumpe heiß wird.', '打气筒为什么会发热？', 'Why the bicycle pump gets hot.')],
        ['M-D09', t('Ein drehendes Rad lässt sich nicht einfach kippen.', '转动的车轮可不容易扳倒。', 'A turning wheel cannot simply be tipped.')]
      ],
      ask: [
        [t('Du schaltest vorn auf das kleinere Kettenblatt. Wird das Treten leichter oder schwerer?', '你把前面换到小齿盘。踩起来更轻还是更重？', 'You change to the smaller chainring at the front. Does pedalling get easier or harder?'), t('Leichter. Dafür kommst du mit jeder Kurbelumdrehung weniger weit.', '更轻。但踏板每转一圈，走的路也更短。', 'Easier. In return you get less far with every turn of the pedals.')],
        [t('Du fährst doppelt so schnell. Wird auch der Bremsweg doppelt so lang?', '速度加倍，制动距离也加倍吗？', 'You go twice as fast. Does the braking distance double too?'), t('Nein, er wird viermal so lang. Nur der Reaktionsweg verdoppelt sich.', '不，变成四倍。只有反应距离是两倍。', 'No, it becomes four times as long. Only the reaction distance doubles.')]
      ]
    },
    {
      id: 'musik', color: '#7a4fa3',
      title: t('Vom Ton zum Ohr', '从声音到耳朵', 'From the note to the ear'),
      lead: t('Eine Saite zittert, und du bekommst Gänsehaut. Verfolge den Klang vom Instrument über das Mikrofon und den Computer bis in dein Ohr.',
        '一根弦颤动，你就起了鸡皮疙瘩。跟着声音走一趟：从乐器到麦克风和电脑，再到你的耳朵。',
        'A string trembles, and you get goose bumps. Follow the sound from the instrument through the microphone and the computer to your ear.'),
      stops: [
        ['S-B01', t('Hoch oder tief? Das entscheidet, wie oft etwas in der Sekunde schwingt.', '高还是低？取决于每秒振动多少次。', 'High or low? That is decided by how often something vibrates per second.')],
        ['S-B02', t('Laut oder leise? Das entscheidet, wie weit es ausschlägt.', '响还是轻？取决于振动的幅度。', 'Loud or soft? That is decided by how far it swings.')],
        ['S-C06', t('Die Bünde der Gitarre sind nicht zufällig verteilt. In ihnen stecken Brüche.', '吉他的品不是随便排的，里面藏着分数。', 'The frets of the guitar are not placed by chance. There are fractions in them.')],
        ['S-C07', t('Eine Saite allein hört man kaum. Erst der Kasten macht sie laut.', '单独一根弦几乎听不见，有了箱子才响亮。', 'A string alone can hardly be heard. Only the box makes it loud.')],
        ['E-C17', t('Im Studio wird aus der Schwingung Strom.', '在录音棚里，振动变成电流。', 'In the studio the vibration becomes current.')],
        ['IN-B06', t('Der Computer kennt keine Wellen, nur Zahlen. 44 100 davon in jeder Sekunde.', '电脑不认识波，只认识数字，每秒 44 100 个。', 'The computer knows no waves, only numbers. 44,100 of them every second.')],
        ['TG-C03', t('Unterwegs stört Lärm. Der Kopfhörer löscht ihn mit Schall.', '路上有噪声，耳机用声音把它抵消。', 'On the way noise disturbs you. The headphones wipe it out with sound.')],
        ['S-A02', t('Endlich im Ohr. Vom Trommelfell bis zum Nerv.', '终于到了耳朵：从鼓膜到神经。', 'At last in the ear. From the eardrum to the nerve.')],
        ['S-C03', t('Und wann wird es zu laut? Hörzellen wachsen nicht nach.', '什么时候算太响？听觉细胞坏了不会再长。', 'And when does it get too loud? Hearing cells do not grow back.')]
      ],
      later: [
        ['S-D06', t('In der Flöte schwingt nicht das Holz, sondern die Luft.', '长笛里振动的不是木头，而是空气。', 'In a flute it is not the wood that vibrates but the air.')],
        ['S-D08', t('Warum Geige und Trompete beim selben Ton verschieden klingen.', '同一个音，小提琴和小号为什么听起来不同？', 'Why violin and trumpet sound different on the same note.')],
        ['S-D10', t('Zwei fast gleiche Töne wummern. So stimmt man ein Klavier.', '两个几乎相同的音会嗡嗡起伏，钢琴就是这样调音的。', 'Two almost equal notes throb. This is how a piano is tuned.')]
      ],
      ask: [
        [t('Du zupfst dieselbe Saite einmal sanft und einmal kräftig. Was ändert sich: die Tonhöhe oder die Lautstärke?', '同一根弦，轻拨一次，重拨一次。变的是音调还是响度？', 'You pluck the same string once gently and once hard. What changes: the pitch or the loudness?'), t('Die Lautstärke. Die Zahl der Schwingungen pro Sekunde bleibt praktisch gleich.', '响度。每秒的振动次数几乎不变。', 'The loudness. The number of vibrations per second stays practically the same.')],
        [t('Eine halb so lange Saite, sonst alles gleich: Wie klingt sie?', '弦长减半，其他不变：听起来怎样？', 'A string half as long, all else equal: how does it sound?'), t('Eine Oktave höher, denn sie schwingt doppelt so schnell.', '高一个八度，因为它振动得快一倍。', 'An octave higher, for it vibrates twice as fast.')]
      ]
    },
    {
      id: 'virus', color: '#a33a62',
      title: t('Ein Virus geht um', '病毒来了', 'A virus is going round'),
      lead: t('Einer niest, und zwei Wochen später fehlt die halbe Klasse. Was passiert dabei in der Zelle, im Körper und in der ganzen Stadt?',
        '一个人打了个喷嚏，两周后半个班都没来。细胞里、身体里、整座城市里，都发生了什么？',
        'Someone sneezes, and two weeks later half the class is missing. What happens in the cell, in the body and in the whole town?'),
      stops: [
        ['L-C08', t('Ein Virus ist kein Lebewesen im üblichen Sinn. Es ist ein Bauplan, der eine Fabrik sucht.', '病毒不是通常意义上的生物，它是一份在找工厂的图纸。', 'A virus is not a living thing in the usual sense. It is a blueprint in search of a factory.')],
        ['Y-B07', t('Die erste Mauer ist deine Haut. Durch sie kommt es kaum, wohl aber durch Nase und Mund.', '第一道墙是皮肤。它很难从这里进来，却能从鼻子和嘴进来。', 'The first wall is your skin. It hardly gets through that, but it does through nose and mouth.')],
        ['Y-C03', t('Dein Körper lernt den Feind kennen und merkt ihn sich. Eine Impfung nutzt genau das.', '身体认识了敌人，并记住它。疫苗利用的正是这一点。', 'Your body gets to know the enemy and remembers it. A vaccination uses exactly this.')],
        ['J-C03', t('Steckt jeder mehr als einen an, wächst die Welle. Was drückt die Zahl unter eins?', '每人传染超过一个人，疫情就扩大。怎样把这个数压到一以下？', 'If everyone infects more than one other, the wave grows. What pushes the number below one?')],
        ['F-C04', t('Die Mathematik dahinter: In jedem Schritt derselbe Faktor. Hier schrumpft es, dort wächst es.', '背后的数学：每一步都乘同一个数。这里是减少，那里是增长。', 'The maths behind it: the same factor in every step. Here it shrinks, there it grows.')],
        ['P-C02', t('Der Test ist positiv. Bist du dann sicher krank? Rechne nach.', '检测呈阳性，就一定病了吗？算一算。', 'The test is positive. Are you certainly ill then? Work it out.')],
        ['L-C07', t('Antibiotika helfen gegen Bakterien, nicht gegen Viren. Und wer sie falsch nimmt, züchtet Gegner.', '抗生素对付细菌，对病毒无效。用错了，还会培养出更强的对手。', 'Antibiotics help against bacteria, not against viruses. And whoever takes them wrongly breeds opponents.')]
      ],
      later: [
        ['L-D01', t('So findet ein Labor wenige Stücke Erbgut: Es verdoppelt sie rund dreißigmal.', '实验室怎样找到极少量的遗传物质：把它翻倍大约三十次。', 'How a laboratory finds a few pieces of genetic material: it doubles them about thirty times.')],
        ['Y-D03', t('Woher der Körper Antikörper gegen etwas hat, das er nie gesehen hat.', '身体从没见过的东西，抗体是从哪里来的？', 'Where the body gets antibodies against something it has never seen.')],
        ['C-D04', t('Warum Seife viele Viren zerstört: Sie reißt deren Fetthülle auf.', '肥皂为什么能消灭许多病毒：它会撕开病毒的脂质外膜。', 'Why soap destroys many viruses: it tears open their coat of fat.')]
      ],
      ask: [
        [t('Du hast eine Erkältung durch Viren. Helfen Antibiotika gegen sie?', '你得了病毒引起的感冒。抗生素对这些病毒有用吗？', 'You have a cold caused by viruses. Do antibiotics help against them?'), t('Nein. Antibiotika greifen Bauteile von Bakterien an, die Viren gar nicht haben.', '没用。抗生素攻击的是细菌特有的结构，病毒根本没有。', 'No. Antibiotics attack parts of bacteria that viruses do not have at all.')],
        [t('Jeder Kranke steckt im Mittel 0,8 andere an. Wird die Epidemie größer oder kleiner?', '每个病人平均传染 0.8 个人。疫情会扩大还是缩小？', 'Every ill person infects 0.8 others on average. Does the epidemic grow or shrink?'), t('Kleiner, denn jede neue Runde hat weniger Kranke als die vorige.', '缩小，因为每一轮的新病人都比上一轮少。', 'It shrinks, for every new round has fewer ill people than the last.')]
      ]
    },
    {
      id: 'wasser', color: '#2a8fb0',
      title: t('Die Reise eines Wassertropfens', '一滴水的旅行', 'The journey of a drop of water'),
      lead: t('Das Wasser in deinem Glas war schon in Wolken, Flüssen und vielleicht in einem Dinosaurier. Begleite einen Tropfen vom Meer bis in den Wasserhahn und zurück.',
        '你杯子里的水，曾经在云里、河里，也许还在恐龙的身体里待过。陪一滴水从大海走到水龙头，再走回去。',
        'The water in your glass has already been in clouds, rivers and perhaps in a dinosaur. Accompany a drop from the sea to the tap and back.'),
      stops: [
        ['D-B02', t('Zuerst der Überblick. Wohin geht ein Regentropfen: schnell in den Bach oder für Jahre ins Grundwasser?', '先看全貌：雨滴去哪里，是很快流进小溪，还是进入地下水，一待好多年？', 'First the overview. Where does a raindrop go: quickly into the brook, or for years into the groundwater?')],
        ['W-B05', t('Nun los! Der Tropfen verlässt das Meer: Die schnellsten Teilchen gehen zuerst.', '出发！水滴离开大海：跑得最快的粒子先走。', 'Off we go! The drop leaves the sea: the fastest particles go first.')],
        ['D-C01', t('Als Dampf steigt er auf, wird zur Wolke und fällt als Regen.', '它变成水汽上升，成了云，又化作雨落下。', 'It rises as vapour, becomes a cloud and falls as rain.')],
        ['J-C08', t('Ein Umweg: Ein Baum zieht den Tropfen viele Meter hinauf, ohne Pumpe.', '绕个弯：一棵树不用泵，就把水滴拉高好多米。', 'A detour: a tree pulls the drop up many metres, without a pump.')],
        ['D-B05', t('Im Fluss hilft er mit, Schleifen in die Landschaft zu zeichnen.', '在河里，它帮着在大地上画出弯道。', 'In the river it helps to draw loops into the landscape.')],
        ['GM-C01', t('Am Staudamm fällt er durch eine Turbine und macht Strom.', '在大坝，它落下去推动水轮机，发出电来。', 'At the dam it falls through a turbine and makes electricity.')],
        ['M-C26', t('Der Wasserturm drückt ihn in den dritten Stock.', '水塔把它压上四楼。', 'The water tower presses it up to the third floor.')],
        ['TG-B03', t('Er wartet im Spülkasten, bis jemand drückt.', '它在马桶水箱里等着，直到有人按下去。', 'It waits in the cistern until someone presses the button.')],
        ['T-B05', t('Schmutzig geworden, geht er durch drei Reinigungsstufen.', '变脏了，要经过三级净化。', 'Now dirty, it goes through three stages of cleaning.')],
        ['T-B07', t('Zurück im Meer. Wer ihn dort trinken will, muss ihn vom Salz trennen.', '回到大海。想在那里喝到它，就得先去掉盐。', 'Back in the sea. Whoever wants to drink it there has to separate it from the salt.')]
      ],
      later: [
        ['W-D09', t('Wann genau aus Dampf eine Wolke wird: der Taupunkt.', '水汽到底什么时候变成云：露点。', 'When exactly vapour becomes a cloud: the dew point.')],
        ['B-D12', t('Warum Seen von oben zufrieren und Fische den Winter überleben.', '为什么湖从上面开始结冰，鱼能熬过冬天？', 'Why lakes freeze from the top and fish survive the winter.')],
        ['T-D02', t('Fest, flüssig, gasförmig: die Landkarte des Wassers.', '固、液、气：水的地图。', 'Solid, liquid, gas: the map of water.')]
      ],
      ask: [
        [t('Meerwasser ist salzig, Regen nicht. Warum?', '海水是咸的，雨水却不咸。为什么？', 'Sea water is salty, rain is not. Why?'), t('Beim Verdunsten geht nur das Wasser in die Luft, das Salz bleibt im Meer.', '蒸发时只有水进入空气，盐留在海里。', 'In evaporation only the water goes into the air, the salt stays in the sea.')],
        [t('Der Wasserturm wird doppelt so dick gebaut, aber gleich hoch gefüllt. Steigt der Druck am Hahn?', '水塔加粗一倍，水面高度不变。水龙头处的压力会增大吗？', 'The water tower is built twice as wide but filled to the same height. Does the pressure at the tap rise?'), t('Nein. Es zählt nur der Höhenunterschied zwischen Wasserspiegel und Hahn.', '不会。只看水面和水龙头之间的高度差。', 'No. Only the difference in height between water level and tap counts.')]
      ]
    },
    {
      id: 'strom', color: '#c98a12',
      title: t('Strom für die Stadt', '给城市供电', 'Electricity for the town'),
      lead: t('Du drückst auf den Schalter, und es wird hell. Woher kommt der Strom, wie kommt er zu dir, und was, wenn kein Wind weht?',
        '你按下开关，灯就亮了。电从哪里来，怎样送到你家？没有风的时候又怎么办？',
        'You press the switch, and there is light. Where does the electricity come from, how does it get to you, and what if there is no wind?'),
      stops: [
        ['E-C01', t('Was kauft man da eigentlich? Auf der Rechnung stehen Kilowattstunden. Was kostet einmal Haaretrocknen?', '我们买的到底是什么？账单上写的是千瓦时。吹一次头发要多少钱？', 'What do we actually buy? The bill lists kilowatt hours. What does drying your hair once cost?')],
        ['E-C06', t('Fast jeder Strom entsteht so: Eine Spule und ein Magnet drehen sich gegeneinander.', '几乎所有的电都是这样来的：线圈和磁铁相对转动。', 'Almost all electricity arises like this: a coil and a magnet turn against each other.')],
        ['E-C10', t('Den Antrieb kann der Wind liefern. Doppelter Wind bringt achtmal so viel.', '可以由风来推动。风速加倍，功率变成八倍。', 'The wind can provide the drive. Double the wind brings eight times as much.')],
        ['X-C04', t('Oder die Wärme aus der Tiefe der Erde.', '也可以用来自地球深处的热。', 'Or the heat from deep inside the Earth.')],
        ['E-C09', t('Nur die Solarzelle kommt ganz ohne Drehen aus.', '只有太阳能电池完全不用转动。', 'Only the solar cell does entirely without turning.')],
        ['M-C13', t('Mittags zu viel, abends zu wenig: Ein See auf dem Berg speichert den Rest.', '中午太多，晚上不够：山上的一个湖把多余的存起来。', 'Too much at noon, too little in the evening: a lake on the mountain stores the rest.')],
        ['E-C07', t('Für die weite Reise wird die Spannung hochgesetzt. Sonst ginge unterwegs viel verloren.', '长途输送要先升高电压，否则路上会损失很多。', 'For the long journey the voltage is raised. Otherwise much would be lost on the way.')],
        ['E-B07', t('Im Haus passt eine Sicherung auf.', '到了家里，有保险丝看着。', 'In the house a fuse keeps watch.')],
        ['E-C15', t('Neue Kundschaft: Autos. Wie lange dauert das Laden?', '新客户来了：汽车。充电要多久？', 'New customers: cars. How long does charging take?')]
      ],
      later: [
        ['E-D15', t('Warum Strommasten meist Leitungen in Dreiergruppen tragen.', '高压线塔上的电线为什么常常三根一组？', 'Why pylons usually carry lines in groups of three.')],
        ['K-D01', t('Energie aus Atomkernen: spalten oder verschmelzen.', '来自原子核的能量：裂变或聚变。', 'Energy from atomic nuclei: splitting or fusing.')],
        ['Z-D02', t('Strom aus Wasserstoff, übrig bleibt nur Wasser.', '用氢气发电，剩下的只有水。', 'Electricity from hydrogen, only water is left over.')]
      ],
      ask: [
        [t('Warum schickt man Strom mit sehr hoher Spannung über das Land?', '为什么用很高的电压远距离输电？', 'Why is electricity sent across the country at a very high voltage?'), t('Bei gleicher Leistung ist der Strom dann klein, und die Leitungen erwärmen sich viel weniger.', '功率相同时，电流就小，导线发热少得多。', 'For the same power the current is then small, and the lines warm up much less.')],
        [t('Der Wind weht nur noch halb so stark. Welcher Teil der Leistung bleibt einem Windrad etwa?', '风速减半，风力发电机的功率大约还剩多少？', 'The wind blows only half as strongly. About what part of its power is left to a wind turbine?'), t('Ein Achtel, denn die Leistung hängt von der dritten Potenz der Windgeschwindigkeit ab.', '八分之一，因为功率和风速的三次方成正比。', 'An eighth, for the power depends on the third power of the wind speed.')]
      ]
    },
    {
      id: 'ki', color: '#5a6fb8',
      title: t('Wie lernt eine KI?', '人工智能是怎么学习的？', 'How does an AI learn?'),
      lead: t('Sie erkennt Gesichter, gewinnt Spiele und schreibt Aufsätze. Aber was tut sie dabei wirklich? Baue dir die Antwort aus kleinen Stücken zusammen.',
        '它能认脸、下棋、写作文。可它到底在做什么？用小块拼出答案吧。',
        'It recognises faces, wins games and writes essays. But what does it really do? Put the answer together from small pieces.'),
      stops: [
        ['IN-B04', t('Für den Computer ist ein Bild eine Tabelle aus Zahlen. Hier fängt alles an.', '对电脑来说，图像就是一张数字表。一切从这里开始。', 'For the computer a picture is a table of numbers. Here everything begins.')],
        ['IR-C10', t('Ein kleines Fenster sucht in den Zahlen nach Kanten.', '一个小窗口在数字里寻找边缘。', 'A small window searches the numbers for edges.')],
        ['IR-C02', t('Ein Netz aus einfachen Rechnungen lernt aus Beispielen, was richtig ist.', '由简单计算组成的网络，从例子中学会什么是对的。', 'A network of simple calculations learns from examples what is right.')],
        ['IR-C09', t('Ohne Lehrer geht es auch: Ähnliches wandert in dieselbe Gruppe.', '没有老师也行：相似的归到同一组。', 'It also works without a teacher: similar things move into the same group.')],
        ['IR-C05', t('Oder mit Belohnung: Der Roboter probiert, scheitert und wird besser.', '或者靠奖励：机器人尝试、失败、越来越好。', 'Or with a reward: the robot tries, fails and gets better.')],
        ['IR-C11', t('Aus Wörtern werden Pfeile, und aus der Frage „Welches Wort kommt als Nächstes?“ wird ein Text.', '词语变成箭头，而“下一个词是什么？”这个问题，变成了文章。', 'Words become arrows, and the question "Which word comes next?" becomes a text.')]
      ],
      later: [
        ['IR-D01', t('Was „lernen“ für eine Maschine heißt: bergab gehen im Nebel.', '机器的“学习”是什么：在雾中下山。', 'What "learning" means for a machine: walking downhill in fog.')],
        ['V-D04', t('Wie man misst, ob zwei Pfeile in dieselbe Richtung zeigen.', '怎样测量两支箭头是不是指向同一方向？', 'How to measure whether two arrows point in the same direction.')],
        ['IR-D03', t('Aufmerksamkeit: Wie eine Sprach-KI merkt, worauf sich „es“ bezieht.', '注意力：语言人工智能怎样知道“它”指的是什么？', 'Attention: how a language AI notices what "it" refers to.')]
      ],
      ask: [
        [t('Ein Netz hat nur Fotos von schwarzen Katzen gesehen. Was kann bei einer weißen Katze schiefgehen?', '一个网络只见过黑猫的照片。遇到白猫会出什么问题？', 'A network has seen only photos of black cats. What can go wrong with a white cat?'), t('Es erkennt sie vielleicht nicht, denn es hat „schwarz“ als Merkmal für Katzen gelernt. Es weiß nur, was in seinen Beispielen steckt.', '它可能认不出来，因为它把“黑色”学成了猫的特征。它只知道例子里有的东西。', 'It may not recognise it, for it has learned "black" as a feature of cats. It knows only what is in its examples.')],
        [t('Eine Sprach-KI schreibt einen flüssigen Satz. Ist er deshalb wahr?', '语言人工智能写出了一个通顺的句子。它因此就是真的吗？', 'A language AI writes a fluent sentence. Is it therefore true?'), t('Nein. Sie wählt Wörter, die gut zusammenpassen. Ob der Inhalt stimmt, musst du prüfen.', '不是。它选的是搭配得好的词，内容对不对，要你自己核实。', 'No. It chooses words that go well together. Whether the content is right you have to check.')]
      ]
    }
  ];
})();
