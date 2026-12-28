/* TM-C03 · Wissen: Die Dampfmaschine */
Lab.deep({
  id: 'TM-C03',
  lead: {
    de: 'Feuer macht Dampf, Dampf schiebt einen Kolben, der Kolben dreht ein Rad. Mit dieser Kette begann vor 250 Jahren das Zeitalter der Maschinen.',
    zh: '火烧出蒸汽，蒸汽推动活塞，活塞转动飞轮。250 年前，机器时代就从这条链开始。',
    en: 'Fire makes steam, steam pushes a piston, the piston turns a wheel. With this chain the age of machines began 250 years ago.'
  },
  seen: {
    de: 'Die Drehwirkung bei vollem Dampf:\n\n<table><tr><th>Kurbel</th><th>Drehwirkung</th></tr><tr><td>0° und 180°</td><td>0 %: Totpunkt</td></tr><tr><td>75°</td><td>etwa 105 %, am stärksten</td></tr><tr><td>90°</td><td>100 %</td></tr></table>\n\nSperrt man den Dampf früher ab:\n\n<table><tr><th>Dampf auf</th><th>Arbeit pro Hub</th><th>Arbeit pro kg Dampf</th></tr><tr><td>dem ganzen Weg</td><td>100 %</td><td>1-fach</td></tr><tr><td>1/3 des Weges</td><td>70 %</td><td>2,1-fach</td></tr><tr><td>1/4 des Weges</td><td>60 %</td><td>2,4-fach</td></tr></table>',
    zh: '全程通汽时的转动效果：\n\n<table><tr><th>曲柄</th><th>转动效果</th></tr><tr><td>0° 和 180°</td><td>0 %：死点</td></tr><tr><td>75°</td><td>约 105 %，最大</td></tr><tr><td>90°</td><td>100 %</td></tr></table>\n\n提前切断蒸汽：\n\n<table><tr><th>通汽行程</th><th>每冲程的功</th><th>每千克蒸汽的功</th></tr><tr><td>全程</td><td>100 %</td><td>1 倍</td></tr><tr><td>1/3</td><td>70 %</td><td>2.1 倍</td></tr><tr><td>1/4</td><td>60 %</td><td>2.4 倍</td></tr></table>',
    en: 'The turning effect with full steam:\n\n<table><tr><th>crank</th><th>turning effect</th></tr><tr><td>0° and 180°</td><td>0 %: dead centre</td></tr><tr><td>75°</td><td>about 105 %, strongest</td></tr><tr><td>90°</td><td>100 %</td></tr></table>\n\nIf the steam is shut off earlier:\n\n<table><tr><th>steam during</th><th>work per stroke</th><th>work per kg of steam</th></tr><tr><td>the whole way</td><td>100 %</td><td>1 times</td></tr><tr><td>1/3 of the way</td><td>70 %</td><td>2.1 times</td></tr><tr><td>1/4 of the way</td><td>60 %</td><td>2.4 times</td></tr></table>'
  },
  why: {
    de: '**Warum drückt Dampf überhaupt?** Seine Teilchen fliegen schnell umher und prallen gegen die Wände. Jeder Stoß ist winzig, aber es sind unvorstellbar viele. Im Kessel wird aus immer mehr Wasser Dampf, der nicht hinauskann. Also steigt der [[druck|Druck]].\n\n**Wie stark ist das?** 8 bar heißt: Auf jeden Quadratzentimeter drückt so viel wie das Gewicht von 8 kg. Ein Kolben, so groß wie ein Essteller, hat rund 500 Quadratzentimeter. Das macht 40 000 N, das Gewicht von 4 Tonnen.\n\n**Wie wechselt der Dampf die Seite?** Der Schieber gleitet über drei Öffnungen. Er verbindet immer eine Zylinderseite mit dem Kessel und die andere mit dem Auspuff. Bewegt wird er von der Maschine selbst, über einen Exzenter auf der Achse. Früher musste ein Mensch dafür Hähne drehen.\n\n**Warum liefern manche Stellungen keine Drehung?** Eine Kraft dreht nur, wenn sie an einem [[hebel|Hebelarm]] angreift. In den [[totpunkt|Totpunkten]] zeigt die Stange genau auf die Achse, und der Hebelarm ist null. Das ist, als wolltest du eine Tür öffnen, indem du auf ihre Angeln drückst.\n\n**Warum ist 75° besser als 90°?** Stange und Kurbel ziehen am besten, wenn sie einen rechten Winkel bilden. Weil die Stange schräg steht, passiert das schon etwas vor 90°. Mit einer sehr langen Stange läge das Maximum fast genau bei 90°.\n\n**Wie hilft das Schwungrad?** Es ist schwer, und sein Gewicht sitzt weit außen. Wegen seiner [[traegheit|Trägheit]] lässt es sich nur langsam beschleunigen und nur langsam bremsen. In den starken Phasen nimmt es Energie auf, in den schwachen gibt es sie zurück. Das [[schwungrad|Schwungrad]] ist ein Zwischenspeicher.\n\n**Warum genügt weniger Dampf fast für dieselbe Arbeit?** Nach dem Absperren steht der Dampf noch unter vollem Druck. Während er sich ausdehnt, schiebt er den Kolben weiter, und sein Druck sinkt dabei nach und nach. Ohne Absperren entweicht er am Ende mit vollem Druck: Diese Arbeit wäre verloren.\n\n**Warum sperrt man nicht noch viel früher ab?** Weil der Druck am Ende zu klein wird. Irgendwann schiebt er kaum stärker als die Luft auf der anderen Seite. Außerdem bräuchte man für dieselbe Leistung einen riesigen Zylinder. Beim Anfahren gibt der Lokführer deshalb vollen Dampf, auf der Strecke stellt er die Füllung zurück.\n\n**Was hat James Watt verbessert?** Ältere Maschinen kühlten den Dampf direkt im Zylinder ab und mussten ihn danach jedes Mal neu aufheizen. Watt verlegte das Abkühlen in einen eigenen Behälter, den Kondensator. So blieb der Zylinder heiß, und der Kohleverbrauch sank auf etwa ein Viertel.\n\n**Wohin geht die übrige Energie?** Zum größten Teil in den Abdampf und durch den Schornstein. Eine Dampflokomotive nutzte nur etwa 8 Prozent der Energie der Kohle. Moderne Dampfkraftwerke erreichen gut 40 Prozent. Einen Teil muss jede [[waermekraftmaschine|Wärmekraftmaschine]] als Abwärme abgeben, das lässt sich nicht wegkonstruieren. Das Verhältnis heißt [[wirkungsgrad|Wirkungsgrad]].\n\n**Warum ist das so gefährlich?** Ein Kessel voll heißem Wasser unter Druck speichert viel Energie. Reißt er, verdampft das Wasser schlagartig. Jeder Kessel hat deshalb ein Sicherheitsventil. In Deutschland entstanden aus den Vereinen, die Dampfkessel prüften, die heutigen TÜVs.',
    zh: '**蒸汽为什么会推东西？** 它的微粒飞快地乱跑，撞在壁上。每次撞击都极其微小，但次数多得难以想象。锅炉里不断有水变成蒸汽，又跑不出去，所以[[druck|压强]]越来越大。\n\n**力量有多大？** 8 bar 的意思是：每平方厘米上压着相当于 8 kg 重物的重量。一个餐盘大小的活塞约有 500 平方厘米，那就是 40 000 N，相当于 4 吨重物的重量。\n\n**蒸汽怎样换边？** 滑阀在三个开口上滑动，总是把汽缸的一边接到锅炉，另一边接到排汽口。它由机器自己带动，靠的是轴上的偏心轮。早先得有人专门开关阀门。\n\n**为什么有些位置产生不了转动？** 力只有作用在[[hebel|力臂]]上才会引起转动。在[[totpunkt|死点]]，连杆正对着轴心，力臂为零。这就像想开门，却去推门上的合页。\n\n**为什么 75° 比 90° 好？** 连杆和曲柄成直角时效果最好。因为连杆是斜的，这个位置在 90° 之前一点就到了。连杆非常长的话，最大值几乎正好在 90°。\n\n**飞轮怎样帮忙？** 它很重，而且重量集中在外圈。由于[[traegheit|惯性]]，它加速慢，减速也慢。力量大的阶段它吸收能量，力量小的阶段再还回来。[[schwungrad|飞轮]]就是一个中间仓库。\n\n**为什么蒸汽少了，做的功却差不多？** 切断之后，蒸汽仍有全部压力。它一边膨胀一边继续推动活塞，压力慢慢下降。如果不切断，它最后带着全部压力跑掉，这部分功就白白丢了。\n\n**为什么不切断得再早些？** 因为最后压力太小。到了一定时候，它几乎不比另一边的空气推得更有力。而且要得到同样的功率，汽缸就得大得多。所以火车起步时司机全程通汽，跑起来后再减少进汽。\n\n**詹姆斯·瓦特改进了什么？** 更早的机器直接在汽缸里冷却蒸汽，之后每次都得重新加热汽缸。瓦特把冷却移到一个单独的容器里，也就是冷凝器。汽缸一直保持高温，耗煤降到大约四分之一。\n\n**其余的能量去哪儿了？** 大部分随排出的蒸汽和烟囱跑掉了。蒸汽机车只利用了煤的能量的大约 8 %，现代蒸汽发电厂能超过 40 %。每台[[waermekraftmaschine|热机]]都必须排出一部分废热，这是再好的设计也避免不了的。利用的比例叫做[[wirkungsgrad|效率]]。\n\n**为什么这么危险？** 装满高压热水的锅炉储存着大量能量。一旦破裂，水会瞬间汽化。所以每个锅炉都有安全阀。在德国，当年检查蒸汽锅炉的协会，就发展成了今天的 TÜV。',
    en: '**Why does steam push at all?** Its particles fly about fast and bounce against the walls. Every impact is tiny, but there are unimaginably many of them. In the boiler more and more water turns into steam that cannot get out. So the [[druck|pressure]] rises.\n\n**How strong is that?** 8 bar means: on every square centimetre there presses as much as the weight of 8 kg. A piston as large as a dinner plate has about 500 square centimetres. That makes 40,000 N, the weight of 4 tonnes.\n\n**How does the steam change sides?** The slide valve glides over three openings. It always connects one side of the cylinder to the boiler and the other to the exhaust. It is moved by the engine itself, through an eccentric on the axle. In earlier times a person had to turn taps for this.\n\n**Why do some positions give no rotation?** A force turns something only if it acts on a [[hebel|lever arm]]. At the [[totpunkt|dead centres]] the rod points exactly at the axle, and the lever arm is zero. It is as if you tried to open a door by pushing on its hinges.\n\n**Why is 75° better than 90°?** Rod and crank work best when they form a right angle. Because the rod slants, this happens a little before 90°. With a very long rod the maximum would lie almost exactly at 90°.\n\n**How does the flywheel help?** It is heavy, and its weight sits far out. Because of its [[traegheit|inertia]] it can only be sped up slowly and only be slowed down slowly. In the strong phases it takes up energy, in the weak ones it gives it back. The [[schwungrad|flywheel]] is an intermediate store.\n\n**Why is less steam enough for almost the same work?** After the steam is shut off it is still under full pressure. While it expands it goes on pushing the piston, and its pressure falls bit by bit. Without shutting off, it escapes at the end with full pressure: this work would be lost.\n\n**Why not shut off much earlier still?** Because the pressure becomes too small at the end. At some point it pushes hardly more strongly than the air on the other side. Besides, you would need a huge cylinder for the same power. So when setting off the engine driver gives full steam, and on the open line reduces the filling.\n\n**What did James Watt improve?** Older engines cooled the steam right in the cylinder and then had to heat the cylinder up again every time. Watt moved the cooling into a container of its own, the condenser. So the cylinder stayed hot, and coal consumption fell to about a quarter.\n\n**Where does the remaining energy go?** For the most part into the exhaust steam and up the chimney. A steam locomotive used only about 8 per cent of the energy of the coal. Modern steam power stations reach a good 40 per cent. Every [[waermekraftmaschine|heat engine]] has to give off a part as waste heat, no design can get rid of that. The ratio is called [[wirkungsgrad|efficiency]].\n\n**Why is it so dangerous?** A boiler full of hot water under pressure stores a lot of energy. If it bursts, the water turns to steam all at once. That is why every boiler has a safety valve. In Germany the associations that inspected steam boilers became today’s TÜV organisations.'
  },
  formula: {
    intro: {
      de: 'Welche Leistung hat eine Maschine, die in beide Richtungen arbeitet?',
      zh: '双向做功的蒸汽机功率有多大？',
      en: 'What power does an engine have that works in both directions?'
    },
    eq: { de: 'P = 2 · p · A · s · n', zh: 'P = 2 · p · A · s · n', en: 'P = 2 · p · A · s · n' },
    read: {
      de: 'Druck mal Kolbenfläche ist die Kraft. Mal Hub ist es die Arbeit. Zwei Hübe pro Umdrehung, mal Umdrehungen pro Sekunde, ergeben die Leistung.',
      zh: '压强乘活塞面积是力，再乘行程是功。每转两个冲程，再乘每秒转数，就是功率。',
      en: 'Pressure times piston area is the force. Times the stroke it is the work. Two strokes per turn, times the turns per second, give the power.'
    },
    symbols: [
      ['p', { de: 'mittlerer Dampfdruck, in Pa (1 bar = 100 000 Pa)', zh: '平均蒸汽压强，单位 Pa（1 bar = 100 000 Pa）', en: 'mean steam pressure, in Pa (1 bar = 100,000 Pa)' }],
      ['A', { de: 'Kolbenfläche, in m²', zh: '活塞面积，单位 m²', en: 'piston area, in m²' }],
      ['s', { de: 'Hub, der Weg des Kolbens, in m', zh: '行程，活塞走的距离，单位 m', en: 'stroke, the way of the piston, in m' }],
      ['n', { de: 'Umdrehungen pro Sekunde', zh: '每秒转数', en: 'turns per second' }]
    ],
    example: {
      de: 'Druck 8 bar, Kolbenfläche 0,05 m², Hub 0,5 m, 3 Umdrehungen pro Sekunde, voller Dampf.\n\n1. Kraft: 800 000 · 0,05 = 40 000 N\n\n2. Arbeit pro Hub: 40 000 · 0,5 = 20 000 J\n\n3. Leistung: 2 · 20 000 · 3 = 120 000 W = 120 kW\n\n4. Mit 1/3 Füllung bleiben 70 %: 0,7 · 120 = 84 kW, aber nur mit einem Drittel des Dampfes',
      zh: '压强 8 bar，活塞面积 0.05 m²，行程 0.5 m，每秒 3 转，全程通汽。\n\n1. 力：800 000 · 0.05 = 40 000 N\n\n2. 每冲程的功：40 000 · 0.5 = 20 000 J\n\n3. 功率：2 · 20 000 · 3 = 120 000 W = 120 kW\n\n4. 只通汽 1/3 时剩 70 %：0.7 · 120 = 84 kW，而蒸汽只用三分之一',
      en: 'Pressure 8 bar, piston area 0.05 m², stroke 0.5 m, 3 turns per second, full steam.\n\n1. Force: 800,000 · 0.05 = 40,000 N\n\n2. Work per stroke: 40,000 · 0.5 = 20,000 J\n\n3. Power: 2 · 20,000 · 3 = 120,000 W = 120 kW\n\n4. With 1/3 filling 70 % remain: 0.7 · 120 = 84 kW, but with only a third of the steam'
    }
  },
  mistakes: [
    {
      claim: { de: '„James Watt hat die Dampfmaschine erfunden.“', zh: '“蒸汽机是詹姆斯·瓦特发明的。”', en: '"James Watt invented the steam engine."' },
      fix: {
        de: 'Thomas Newcomens Maschinen pumpten schon ab 1712 Wasser aus Bergwerken. Watt machte sie viel sparsamer.',
        zh: '托马斯·纽科门的机器从 1712 年起就在矿井里抽水。瓦特让它省煤得多。',
        en: 'Thomas Newcomen’s engines pumped water out of mines from 1712. Watt made them much more economical.'
      }
    },
    {
      claim: { de: '„Der weiße Nebel ist der Dampf.“', zh: '“白雾就是水蒸气。”', en: '"The white mist is the steam."' },
      fix: {
        de: 'Wasserdampf ist unsichtbar. Der Nebel besteht aus feinen Tröpfchen, die beim Abkühlen entstehen.',
        zh: '水蒸气是看不见的。白雾是冷却后形成的小水滴。',
        en: 'Water vapour is invisible. The mist consists of fine droplets that form on cooling.'
      }
    },
    {
      claim: { de: '„Das Schwungrad liefert zusätzliche Energie.“', zh: '“飞轮提供额外的能量。”', en: '"The flywheel supplies additional energy."' },
      fix: { de: 'Es gibt nur zurück, was es vorher aufgenommen hat.', zh: '它只是把先前吸收的还回来。', en: 'It only gives back what it has taken up before.' }
    },
    {
      claim: { de: '„Am meisten Kraft heißt am besten genutzt.“', zh: '“力量最大就是利用得最好。”', en: '"Most force means best use."' },
      fix: {
        de: 'Voller Dampf bringt die meiste Arbeit pro Hub, aber die wenigste pro Kilogramm Dampf.',
        zh: '全程通汽每冲程做功最多，但每千克蒸汽做功最少。',
        en: 'Full steam gives the most work per stroke but the least per kilogram of steam.'
      }
    }
  ],
  life: {
    de: '**Totpunkt am Fahrrad.** Stelle die Pedale genau senkrecht und drücke von oben auf das untere oder das obere Pedal: Nichts bewegt sich. Darum stellst du ein Pedal zum Anfahren schräg nach vorn.\n\n**Schnellkochtopf.** Er ist ein kleiner Dampfkessel mit Sicherheitsventil. Bei fast 2 bar siedet das Wasser erst bei etwa 120 °C, und Kartoffeln sind schneller gar.\n\n**Museumsbahn.** Achte beim Anfahren auf die langen, lauten Schläge. Auf der Strecke werden sie kurz und leise: Der Lokführer lässt weniger Dampf ein.\n\n**Strom.** Kohle-, Gas-, Kern- und manche Solarkraftwerke erhitzen Wasser. Der Dampf treibt dort Turbinen an, die sich ohne Totpunkte drehen.',
    zh: '**自行车的死点。** 把脚踏板转到正好竖直，从上面往下踩：纹丝不动。所以起步时你会把一只踏板放到斜前方。\n\n**高压锅。** 它就是一个带安全阀的小锅炉。在将近 2 bar 时，水要到大约 120 °C 才沸腾，土豆熟得更快。\n\n**博物馆铁路。** 注意起步时又长又响的排汽声。跑起来以后声音变得短而轻：司机减少了进汽。\n\n**发电。** 燃煤、燃气、核电站和一些太阳能电站都把水烧热。蒸汽在那里推动汽轮机，转动时没有死点。',
    en: '**Dead centre on a bicycle.** Put the pedals exactly vertical and press down on the lower or the upper pedal: nothing moves. That is why you put one pedal slanting forwards for setting off.\n\n**Pressure cooker.** It is a small steam boiler with a safety valve. At almost 2 bar the water boils only at about 120 °C, and potatoes are done faster.\n\n**Heritage railway.** When it sets off, listen for the long, loud puffs. On the open line they become short and quiet: the driver lets in less steam.\n\n**Electricity.** Coal, gas, nuclear and some solar power stations heat water. There the steam drives turbines, which turn without dead centres.'
  },
  quiz: [
    {
      q: {
        de: 'Der Druck wird verdoppelt, Kolbenfläche, Hub und Drehzahl bleiben. Die Leistung wird …',
        zh: '压强加倍，活塞面积、行程和转速不变。功率变为……',
        en: 'The pressure is doubled, piston area, stroke and speed stay the same. The power becomes …'
      },
      options: [
        { de: 'viermal so groß', zh: '四倍', en: 'four times as large' },
        { de: 'doppelt so groß', zh: '两倍', en: 'twice as large' },
        { de: 'gleich', zh: '不变', en: 'the same' }
      ],
      answer: 1,
      explain: { de: 'Druck und Leistung sind proportional.', zh: '压强和功率成正比。', en: 'Pressure and power are proportional.' }
    },
    {
      q: {
        de: 'Wo entsteht in einer Maschine mit einem einzigen Zylinder kein Drehmoment?',
        zh: '单汽缸的蒸汽机在什么位置没有力矩？',
        en: 'Where does an engine with a single cylinder produce no torque?'
      },
      options: [
        { de: 'wenn Kurbel und Stange eine Gerade bilden', zh: '曲柄和连杆成一条直线时', en: 'when crank and rod form a straight line' },
        { de: 'wenn Kurbel und Stange einen rechten Winkel bilden', zh: '曲柄和连杆成直角时', en: 'when crank and rod form a right angle' },
        { de: 'wenn der Kolben in der Mitte ist', zh: '活塞在中间时', en: 'when the piston is in the middle' }
      ],
      answer: 0,
      explain: { de: 'Dann ist der Hebelarm null.', zh: '这时力臂为零。', en: 'Then the lever arm is zero.' }
    },
    {
      q: {
        de: 'Mit einem Viertel des Dampfes schafft ein Hub noch 60 % der Arbeit. Pro Kilogramm Dampf ist das …',
        zh: '只用四分之一的蒸汽，一个冲程仍能做 60 % 的功。按每千克蒸汽算，这是……',
        en: 'With a quarter of the steam a stroke still does 60 % of the work. Per kilogram of steam that is …'
      },
      options: [
        { de: '0,6-mal so viel', zh: '0.6 倍', en: '0.6 times as much' },
        { de: '4-mal so viel', zh: '4 倍', en: '4 times as much' },
        { de: '2,4-mal so viel', zh: '2.4 倍', en: '2.4 times as much' }
      ],
      answer: 2,
      explain: { de: '0,6 : 0,25 = 2,4', zh: '0.6 : 0.25 = 2.4', en: '0.6 : 0.25 = 2.4' }
    }
  ],
  ledger: [
    { v: 40000, calc: () => 800000 * 0.05, note: '' },
    { v: 20000, calc: () => 40000 * 0.5, note: '' },
    { v: 120000, calc: () => 2 * 20000 * 3, note: '' },
    { v: 84, calc: () => 0.7 * 120, note: '' },
    { v: 70, calc: () => (1 + Math.log(3)) / 3 * 100, note: 'per cent, rounded' },
    { v: 60, calc: () => (1 + Math.log(4)) / 4 * 100, note: 'per cent, rounded' },
    { v: 2.1, calc: () => 1 + Math.log(3), note: '' },
    { v: 2.4, calc: () => 0.6 / 0.25, note: '' },
    { v: 499, calc: () => Math.PI * 12.6 ** 2, note: 'text: about 500 cm2 for a plate of 25 cm' }
  ]
});
