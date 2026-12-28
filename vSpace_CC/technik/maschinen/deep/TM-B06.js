/* TM-B06 · Wissen: Aufzüge */
Lab.deep({
  id: 'TM-B06',
  lead: {
    de: 'Der Aufzug gehört zu den sichersten Verkehrsmitteln überhaupt. Das liegt an ein paar einfachen Ideen, die alle ohne Strom funktionieren.',
    zh: '电梯是最安全的交通工具之一。这要归功于几个简单的点子，而且它们都不需要电。',
    en: 'The lift is one of the safest means of transport of all. This is due to a few simple ideas, all of which work without electricity.'
  },
  seen: {
    de: 'Kabine 1000 kg, Personen je 80 kg, Fahrt nach oben:\n\n<table><tr><th>Personen</th><th>ohne Gegengewicht</th><th>mit 1400 kg</th></tr><tr><td>0</td><td>10 000 N</td><td>4000 N bremsen</td></tr><tr><td>5</td><td>14 000 N</td><td>0 N</td></tr><tr><td>10</td><td>18 000 N</td><td>4000 N ziehen</td></tr></table>\n\nAlle Seile durchschnitten: ohne Fangvorrichtung 20 m Sturz mit 71 km/h, mit ihr Stillstand nach 25 cm.',
    zh: '轿厢 1000 kg，每人 80 kg，上行：\n\n<table><tr><th>人数</th><th>没有对重</th><th>对重 1400 kg</th></tr><tr><td>0</td><td>10 000 N</td><td>刹车 4000 N</td></tr><tr><td>5</td><td>14 000 N</td><td>0 N</td></tr><tr><td>10</td><td>18 000 N</td><td>拉 4000 N</td></tr></table>\n\n剪断所有钢缆：没有安全钳，坠落 20 m，速度 71 km/h；有安全钳，25 cm 后停住。',
    en: 'Cabin 1000 kg, persons 80 kg each, going up:\n\n<table><tr><th>persons</th><th>without counterweight</th><th>with 1400 kg</th></tr><tr><td>0</td><td>10,000 N</td><td>braking 4000 N</td></tr><tr><td>5</td><td>14,000 N</td><td>0 N</td></tr><tr><td>10</td><td>18,000 N</td><td>pulling 4000 N</td></tr></table>\n\nAll ropes cut: without safety gear a fall of 20 m at 71 km/h, with it a standstill after 25 cm.'
  },
  why: {
    de: '**Warum hilft das [[gegengewicht|Gegengewicht]]?** Kabine und Gegengewicht hängen an denselben Seilen, wie zwei Kinder an einer Wippe. Steigt das eine, sinkt das andere. Der Motor muss nur den Unterschied ausgleichen, nicht das ganze Gewicht heben.\n\n**Warum ist es schwerer als die leere Kabine?** Wäre es gleich schwer, hätte der Motor leer nichts zu tun, voll aber 8000 N zu ziehen. Rechnet man die halbe Nutzlast dazu, verteilt sich die Mühe: höchstens 4000 N in jede Richtung. Ein halb so starker Motor genügt.\n\n**Wann entsteht dabei Strom?** Immer dann, wenn die schwerere Seite sinkt. Eine leere Kabine nach oben, eine volle nach unten: Der Motor wird gedreht, statt zu drehen, und arbeitet als Generator.\n\n**Was hält die Seile am Rad?** Nur [[haftreibung|Haftreibung]]. Die Seile sind an der [[treibscheibe|Treibscheibe]] nicht befestigt, sie liegen in keilförmigen Rillen und klemmen sich darin ein. Das ist Absicht. Sitzt das Gegengewicht unten auf, wird das Seil schlaff, die Reibung verschwindet, und das Rad dreht leer durch.\n\n**Wie viele Seile gibt es?** Meist vier bis acht. Jedes einzelne könnte die volle Kabine allein tragen. Dass alle zugleich reißen, ist so gut wie nie vorgekommen.\n\n**Und wenn doch?** Dann greift die [[fangvorrichtung|Fangvorrichtung]]. Ein dünnes Seil läuft mit der Kabine mit und dreht oben ein kleines Rad. Dreht es sich zu schnell, fliegen Gewichte darin nach außen und blockieren es. Das dünne Seil bleibt stehen, die Kabine fällt weiter, und dadurch werden die Keile nach oben gezogen.\n\n**Warum halten die Keile so gut?** Sie sitzen zwischen Schiene und schrägem Gehäuse. Rutscht die Kabine tiefer, werden sie fester hineingedrückt. Die Kabine klemmt sich also mit ihrem eigenen Gewicht fest.\n\n**Wie merkst du das als Fahrgast?** Als kräftigen Ruck. Die Bremsung ist etwas über halb so stark wie die Erdanziehung.',
    zh: '**[[gegengewicht|对重]]为什么有用？** 轿厢和对重挂在同样的钢缆上，像跷跷板上的两个孩子：一边上升，另一边下降。电机只需补上两边的差，不用提起全部重量。\n\n**对重为什么比空轿厢重？** 如果一样重，空载时电机什么也不用做，满载时却要拉 8000 N。加上一半载重，负担就平均了：两个方向最多都是 4000 N。电机的力量只需一半。\n\n**什么时候会发电？** 只要较重的一边在下降就会。空轿厢上行、满轿厢下行时，不是电机在转动别人，而是别人在转动电机，它就成了发电机。\n\n**钢缆靠什么留在轮子上？** 只靠[[haftreibung|静摩擦]]。钢缆并没有固定在[[treibscheibe|曳引轮]]上，而是嵌在楔形槽里，自己夹紧。这是有意的：对重落到底时，钢缆松了，摩擦消失，轮子就空转。\n\n**有几根钢缆？** 通常四到八根，每一根都能单独承受满载的轿厢。所有钢缆同时断裂，几乎从未发生过。\n\n**万一断了呢？** 那就由[[fangvorrichtung|安全钳]]接手。一根细绳跟着轿厢一起跑，带动上面的一个小轮。小轮转得太快，里面的重块就甩出去，把它卡住。细绳停下了，轿厢还在下落，楔块就被往上拉。\n\n**楔块为什么夹得这么牢？** 它们位于导轨和斜面外壳之间。轿厢越往下滑，它们就被压得越紧。也就是说，轿厢用自己的重量把自己卡住。\n\n**乘客会有什么感觉？** 猛地一顿。制动的强度比重力的一半稍大一点。',
    en: '**Why does the [[gegengewicht|counterweight]] help?** Cabin and counterweight hang on the same ropes, like two children on a seesaw. If one rises, the other sinks. The motor only has to make up the difference, not lift the whole weight.\n\n**Why is it heavier than the empty cabin?** If it were equally heavy, the motor would have nothing to do when empty but 8000 N to pull when full. If half the payload is added, the effort is spread: at most 4000 N in either direction. A motor half as strong is enough.\n\n**When is electricity generated?** Whenever the heavier side sinks. An empty cabin going up, a full one going down: the motor is turned instead of turning and works as a generator.\n\n**What holds the ropes on the wheel?** Only [[haftreibung|static friction]]. The ropes are not fastened to the [[treibscheibe|traction sheave]], they lie in wedge-shaped grooves and jam themselves in. This is intended. If the counterweight touches down at the bottom, the rope goes slack, the friction disappears, and the wheel turns without effect.\n\n**How many ropes are there?** Usually four to eight. Each single one could carry the full cabin alone. That all of them tear at the same time has practically never happened.\n\n**And if they do?** Then the [[fangvorrichtung|safety gear]] steps in. A thin rope runs along with the cabin and turns a small wheel at the top. If it turns too fast, weights inside fly outwards and block it. The thin rope stops, the cabin goes on falling, and this pulls the wedges upwards.\n\n**Why do the wedges hold so well?** They sit between the rail and a slanting housing. If the cabin slides lower, they are pressed in more tightly. So the cabin jams itself with its own weight.\n\n**How do you notice this as a passenger?** As a strong jerk. The braking is a little over half as strong as the Earth’s gravity.'
  },
  formula: {
    intro: { de: 'Wie viel Kraft braucht der Motor bei gleichmäßiger Fahrt?', zh: '匀速运行时，电机需要多大的力？', en: 'How much force does the motor need at a steady speed?' },
    eq: { de: 'F = (m(Kabine) + m(Personen) − m(Gegengewicht)) · 10', zh: 'F = (m(轿厢) + m(人) − m(对重)) · 10', en: 'F = (m(cabin) + m(persons) − m(counterweight)) · 10' },
    read: {
      de: 'Ziehe das Gegengewicht von der beladenen Kabine ab. Jedes Kilogramm Unterschied kostet 10 N. Ein Minus heißt: Beim Hochfahren muss gebremst werden.',
      zh: '用载人的轿厢减去对重，每差一千克就是 10 N。结果是负数，说明上行时要刹车。',
      en: 'Subtract the counterweight from the loaded cabin. Every kilogram of difference costs 10 N. A minus means: when going up it has to brake.'
    },
    symbols: [['F', { de: 'Kraft des Motors, in N', zh: '电机的力，单位 N', en: 'force of the motor, in N' }], ['m', { de: 'Masse, in kg', zh: '质量，单位 kg', en: 'mass, in kg' }]],
    example: {
      de: 'Ein Krankenhausaufzug: Kabine 1500 kg, erlaubte Last 2000 kg.\n\n1. Bestes Gegengewicht: 1500 + 2000 : 2 = 2500 kg\n\n2. Leer nach oben: (1500 − 2500) · 10 = −10 000 N, der Motor bremst\n\n3. Mit einem Bett und drei Personen, zusammen 500 kg: (1500 + 500 − 2500) · 10 = −5000 N\n\n4. Voll: (1500 + 2000 − 2500) · 10 = 10 000 N',
      zh: '一部医院电梯：轿厢 1500 kg，允许载重 2000 kg。\n\n1. 最佳对重：1500 + 2000 : 2 = 2500 kg\n\n2. 空载上行：(1500 − 2500) · 10 = −10 000 N，电机刹车\n\n3. 一张病床加三个人，共 500 kg：(1500 + 500 − 2500) · 10 = −5000 N\n\n4. 满载：(1500 + 2000 − 2500) · 10 = 10 000 N',
      en: 'A hospital lift: cabin 1500 kg, permitted load 2000 kg.\n\n1. Best counterweight: 1500 + 2000 : 2 = 2500 kg\n\n2. Empty going up: (1500 − 2500) · 10 = −10,000 N, the motor brakes\n\n3. With a bed and three persons, together 500 kg: (1500 + 500 − 2500) · 10 = −5000 N\n\n4. Full: (1500 + 2000 − 2500) · 10 = 10,000 N'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Motor wickelt die Seile auf.“', zh: '“电机把钢缆卷起来。”', en: '"The motor winds up the ropes."' },
      fix: {
        de: 'Sie laufen nur über das Rad und auf der anderen Seite wieder hinunter. Aufgewickelt wird bei Baukränen.',
        zh: '钢缆只是绕过轮子，再从另一边垂下去。卷起来的是工地吊车。',
        en: 'They only run over the wheel and down again on the other side. Winding up is what cranes do.'
      }
    },
    {
      claim: { de: '„Bei Stromausfall stürzt der Aufzug ab.“', zh: '“停电时电梯会掉下去。”', en: '"In a power cut the lift crashes."' },
      fix: {
        de: 'Die Bremse wird durch Federn geschlossen und nur mit Strom offen gehalten. Fällt der Strom aus, bleibt die Kabine stehen.',
        zh: '制动器靠弹簧合上，有电时才保持松开。一停电，轿厢就停住。',
        en: 'The brake is closed by springs and held open only with electricity. If the power fails, the cabin stops.'
      }
    },
    {
      claim: { de: '„Wer im letzten Moment hochspringt, überlebt den Absturz.“', zh: '“坠落时最后一刻跳起来就没事。”', en: '"Whoever jumps at the last moment survives the crash."' },
      fix: {
        de: 'Man springt mit etwa 10 km/h. Von 71 km/h bleiben dann immer noch 61.',
        zh: '人跳起的速度大约 10 km/h。71 km/h 减去它，还剩 61。',
        en: 'You jump at about 10 km/h. Of 71 km/h, 61 are still left then.'
      }
    }
  ],
  life: {
    de: '**Schild lesen.** In jeder Kabine steht, wie viele Personen und Kilogramm erlaubt sind. Rechne aus, wie schwer eine Person dort angenommen wird.\n\n**Glasaufzug.** In manchen Kaufhäusern sieht man das Gegengewicht vorbeifahren. Es kommt dir immer genau in der Mitte der Strecke entgegen.\n\n**Klopapierrolle.** Lege eine Schnur über eine Rolle und hänge an beide Enden gleich schwere Beutel. Schon ein kleiner Schubs genügt, um sie zu bewegen.\n\n**Steckengeblieben?** Notrufknopf drücken und warten. Die Kabine ist nicht luftdicht. Selbst hinauszuklettern ist das einzig wirklich Gefährliche.',
    zh: '**看牌子。** 每部电梯里都写着允许的人数和千克数。算一算，它把一个人按多重计算。\n\n**玻璃电梯。** 在一些商场能看到对重从旁边经过。它总是正好在行程的中点和你相遇。\n\n**纸筒实验。** 把一根绳子搭在圆筒上，两端挂上一样重的袋子。轻轻一推，它们就动起来。\n\n**被困住了？** 按呼叫按钮，然后等待。轿厢不是密封的，不会缺氧。自己往外爬才是真正危险的事。',
    en: '**Read the sign.** Every cabin says how many persons and kilograms are allowed. Work out how heavy one person is assumed to be there.\n\n**Glass lift.** In some department stores you can see the counterweight going past. It always meets you exactly in the middle of the way.\n\n**Cardboard roll.** Lay a string over a roll and hang equally heavy bags on both ends. Even a small push is enough to move them.\n\n**Stuck?** Press the emergency button and wait. The cabin is not airtight. Climbing out yourself is the only really dangerous thing.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Kabine (900 kg) mit 300 kg Fahrgästen fährt hoch, das Gegengewicht wiegt 1200 kg. Was leistet der Motor, von Reibung abgesehen?',
        zh: '轿厢（900 kg）载着 300 kg 乘客上行，对重 1200 kg。不计摩擦，电机要用多大的力？',
        en: 'A cabin (900 kg) with 300 kg of passengers goes up, the counterweight weighs 1200 kg. What force does the motor supply, apart from friction?'
      },
      options: [{ de: '0 N', zh: '0 N', en: '0 N' }, { de: '3000 N', zh: '3000 N', en: '3000 N' }, { de: '12 000 N', zh: '12 000 N', en: '12,000 N' }],
      answer: 0,
      explain: { de: '900 + 300 − 1200 = 0', zh: '900 + 300 − 1200 = 0', en: '900 + 300 − 1200 = 0' }
    },
    {
      q: { de: 'Welche Fahrt liefert Strom zurück?', zh: '哪种运行能把电送回去？', en: 'Which ride returns electricity?' },
      options: [
        { de: 'volle Kabine nach oben', zh: '满载上行', en: 'full cabin going up' },
        { de: 'leere Kabine nach unten', zh: '空载下行', en: 'empty cabin going down' },
        { de: 'leere Kabine nach oben', zh: '空载上行', en: 'empty cabin going up' }
      ],
      answer: 2,
      explain: { de: 'Dabei sinkt das schwerere Gegengewicht.', zh: '这时较重的对重在下降。', en: 'In this case the heavier counterweight sinks.' }
    },
    {
      q: { de: 'Was löst die Keile unter der Kabine aus?', zh: '什么会触发轿厢下的楔块？', en: 'What triggers the wedges under the cabin?' },
      options: [
        { de: 'ein Computer im Keller', zh: '地下室里的计算机', en: 'a computer in the basement' },
        { de: 'eine zu hohe Geschwindigkeit', zh: '速度太快', en: 'too high a speed' },
        { de: 'der Notrufknopf', zh: '紧急呼叫按钮', en: 'the emergency button' }
      ],
      answer: 1,
      explain: {
        de: 'Der Begrenzer arbeitet rein mechanisch, also auch ohne Strom.',
        zh: '限速器完全靠机械工作，没有电也行。',
        en: 'The governor works purely mechanically, so even without electricity.'
      }
    }
  ],
  ledger: [
    { v: 4000, calc: () => (1000 + 800 - 1400) * 10, note: '' },
    { v: 18000, calc: () => 1800 * 10, note: '' },
    { v: 14000, calc: () => 1400 * 10, note: '' },
    { v: 10000, calc: () => 1000 * 10, note: '' },
    { v: 71, calc: () => Math.sqrt(1 + 2 * 9.81 * 20) * 3.6, note: 'rounded' },
    { v: 25, calc: () => ((1.25) / 19.62 + 2.25 / 12) * 100, note: 'cm, rounded' },
    { v: 2500, calc: () => 1500 + 1000, note: '' },
    { v: 5000, calc: () => (2500 - 2000) * 10, note: '' },
    { v: 61, calc: () => 71 - 10, note: '' },
    { v: 8000, calc: () => 800 * 10, note: '' }
  ]
});
