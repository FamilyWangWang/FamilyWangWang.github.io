/* TM-C11 · Wissen: Kraftwandler und Wärmefalle */
Lab.deep({
  id: 'TM-C11',
  lead: {
    de: 'Eine Scheibenbremse verstärkt die Kraft der Finger in mehreren Stufen, gibt sie über Reibung an die Scheibe weiter und verwandelt Bewegung in Wärme. Jede Stufe hat ihre eigene Schwachstelle.',
    zh: '碟刹把手指的力一级一级放大，再通过摩擦传给刹车盘，把运动变成热。每一级都有自己的弱点。',
    en: 'A disc brake amplifies the force of the fingers in several stages, passes it on to the disc through friction and turns motion into heat. Each stage has its own weak point.'
  },
  seen: {
    de: 'Bei 40 N am Hebel lagen an jedem Belag 1000 N an, an der Scheibe 800 N Reibung.\n\n<table><tr><th>Scheibe</th><th>Hebelarm</th><th>Bremskraft an der Straße</th></tr><tr><td>140 mm</td><td>60 mm</td><td>137 N</td></tr><tr><td>160 mm</td><td>70 mm</td><td>160 N</td></tr><tr><td>180 mm</td><td>80 mm</td><td>183 N</td></tr><tr><td>200 mm</td><td>90 mm</td><td>206 N</td></tr></table>\n\nMit Luft in der Leitung wurde der Hebelweg länger: 19 mm ohne Blase, 31 mm bei 0,2 cm³, 43 mm bei 0,4 cm³. Bei 0,6 cm³ schlug der Hebel an, und es blieben 200 N je Belag. Eine Vollbremsung aus 36 km/h erwärmte die Scheibe um 53 °C, aus 72 km/h um 213 °C.',
    zh: '手柄上施加 40 N 时，每个刹车片压力 1000 N，盘上摩擦力 800 N。\n\n<table><tr><th>刹车盘</th><th>力臂</th><th>路面制动力</th></tr><tr><td>140 mm</td><td>60 mm</td><td>137 N</td></tr><tr><td>160 mm</td><td>70 mm</td><td>160 N</td></tr><tr><td>180 mm</td><td>80 mm</td><td>183 N</td></tr><tr><td>200 mm</td><td>90 mm</td><td>206 N</td></tr></table>\n\n油管里有空气时，手柄行程变长：没有气泡时 19 mm，0.2 cm³ 时 31 mm，0.4 cm³ 时 43 mm。0.6 cm³ 时手柄碰到底，每片只剩 200 N。从 36 km/h 急刹使盘升温 53 °C，从 72 km/h 急刹升温 213 °C。',
    en: 'With 40 N at the lever there were 1000 N at each pad and 800 N of friction at the disc.\n\n<table><tr><th>disc</th><th>lever arm</th><th>braking force at the road</th></tr><tr><td>140 mm</td><td>60 mm</td><td>137 N</td></tr><tr><td>160 mm</td><td>70 mm</td><td>160 N</td></tr><tr><td>180 mm</td><td>80 mm</td><td>183 N</td></tr><tr><td>200 mm</td><td>90 mm</td><td>206 N</td></tr></table>\n\nWith air in the hose the lever travel got longer: 19 mm without a bubble, 31 mm at 0.2 cm³, 43 mm at 0.4 cm³. At 0.6 cm³ the lever hit the stop, and 200 N per pad were left. An emergency stop from 36 km/h warmed the disc by 53 °C, from 72 km/h by 213 °C.'
  },
  why: {
    de: '**Woher kommt die Verstärkung?** Der Hebel ist auf der Fingerseite fünfmal so lang wie auf der Kolbenseite. Aus 40 N werden 200 N, dafür bewegt sich der Kolben nur ein Fünftel so weit. In der Leitung entsteht der Druck 200 N : 0,8 cm² = 250 N/cm², also 25 bar. Er wirkt überall gleich. Am großen Kolben mit 4 cm² ergibt das 1000 N.\n\n**Warum bremsen zwei Beläge mit 800 N?** Jeder Belag wird mit 1000 N angepresst. Auf der Gegenseite drückt der andere gleich stark zurück, sodass die Scheibe nicht verbogen wird. Reibung entsteht aber auf **beiden** Seiten: zweimal 0,4 · 1000 N.\n\n**Warum zählt der Hebelarm?** Die Reibung greift nahe am Rand der Scheibe an, die Straße am Rand des Reifens. Beide wollen das Rad in entgegengesetzte Richtungen drehen. Gleich ist nicht die Kraft, sondern Kraft mal Hebelarm, das **Drehmoment**. Bei 160 mm Scheibe sind das 800 N · 0,07 m = 56 N·m. Geteilt durch 0,35 m Radradius ergibt das 160 N.\n\n**Warum baut man nicht einfach riesige Scheiben?** Sie sind schwerer, verbiegen leichter und stoßen an Steine. Außerdem kann der Reifen nur begrenzt Kraft auf die Straße bringen. Ist die Grenze erreicht, blockiert das Rad und rutscht. Dann bremst es oft sogar schlechter, und vorn droht ein Sturz. Ein guter Fahrer bremst dosiert, mit beiden Bremsen.\n\n**Warum ist Luft so schlimm?** Der kleine Kolben kann höchstens 0,8 cm³ verschieben. Davon brauchen die Beläge 0,3 cm³, um an die Scheibe zu kommen. Der Rest soll Druck aufbauen. Bei einer Flüssigkeit genügt dafür fast nichts. Luft verkleinert sich aber erst einmal: Bei 25 bar Überdruck hat sie nur noch ein Sechsundzwanzigstel ihres Volumens. Das verschluckt fast die ganze Blasengröße. Ist sie größer als der freie Weg, endet der Hebel am Lenker.\n\n**Wie kommt Luft hinein?** Durch undichte Stellen, beim Öffnen der Leitung oder wenn Wasser in der Flüssigkeit verdampft. Manche Bremsflüssigkeiten ziehen mit den Jahren Wasser aus der Luft an. Wird die Bremse dann sehr heiß, entstehen Dampfblasen, und der Hebel wird plötzlich weich. Darum wechselt man die Flüssigkeit regelmäßig.\n\n**Wohin geht die Bewegungsenergie?** Fast alles wird an den Belägen und der Scheibe zu Wärme. 80 kg bei 10 m/s haben 4000 J. Die Modellscheibe hat 0,15 kg Stahl und speichert 75 J je Grad. Also steigt ihre Temperatur um 53 °C. Bei doppeltem Tempo ist die Energie viermal so groß.\n\n**Was ändert sich bei einer langen Abfahrt?** Dort wird nicht einmal stark, sondern minutenlang gebremst. Jetzt kommt es darauf an, wie schnell die Scheibe Wärme an die Luft **abgibt**. 80 kg verlieren auf 100 m Höhe 80 000 J. Ohne Kühlung würde das die Scheibe um über 1000 °C erhitzen. In Wirklichkeit gibt sie den größten Teil sofort an den Fahrtwind ab. Wer kurz und kräftig bremst und dazwischen rollen lässt, gibt ihr Pausen zum Abkühlen.\n\n**Was passiert mit zu heißen Belägen?** Ihre Reibungszahl kann sinken. Dann bremst dieselbe Hand plötzlich schwächer. Diesen Effekt nennt man Fading.',
    zh: '**放大从哪里来？** 手柄靠手指的一侧是活塞一侧的五倍长，40 N 变成 200 N，代价是活塞只移动五分之一的距离。油管里的压强是 200 N ÷ 0.8 cm² = 250 N/cm²，也就是 25 bar，处处相同。在 4 cm² 的大活塞上，就是 1000 N。\n\n**两个刹车片为什么产生 800 N？** 每片以 1000 N 压上去。另一侧的刹车片以同样的力顶回来，所以盘不会被压弯。但**两**侧都有摩擦：两次 0.4 × 1000 N。\n\n**为什么力臂重要？** 摩擦力作用在盘的边缘附近，路面的力作用在轮胎边缘。两者要使车轮朝相反方向转。相等的不是力，而是力乘力臂，即**力矩**。160 mm 的盘是 800 N × 0.07 m = 56 N·m。除以车轮半径 0.35 m，得 160 N。\n\n**为什么不干脆用特别大的盘？** 它更重、更容易弯，还会碰到石头。而且轮胎能传给路面的力有限。到了极限，车轮就抱死打滑，这时制动往往更差，前轮还可能使人摔倒。好的骑手会两个刹车一起用，力度适中。\n\n**空气为什么这么糟糕？** 小活塞最多能推出 0.8 cm³。其中 0.3 cm³ 用来让刹车片贴上盘，其余的用来建立压强。对液体来说，几乎不需要再推。空气却先要缩小：在 25 bar 表压下，它只剩原体积的二十六分之一。这几乎吞掉了整个气泡的体积。如果气泡比剩余行程还大，手柄就会碰到车把。\n\n**空气怎样进去？** 从漏的地方、打开管路时，或者液体中的水汽化时。有些刹车油年深日久会从空气中吸收水分。刹车很热时就产生蒸汽泡，手柄突然变软。所以要定期更换刹车油。\n\n**动能到哪里去了？** 几乎全部在刹车片和盘上变成热。80 kg 以 10 m/s 运动有 4000 J。模型的盘有 0.15 kg 钢，每升高一度储存 75 J，所以升温 53 °C。速度加倍，能量就是四倍。\n\n**长下坡有什么不同？** 那不是猛刹一次，而是连续刹几分钟。这时关键是盘向空气**散热**有多快。80 kg 下降 100 m，失去 80 000 J。如果不冷却，盘会升温 1000 °C 以上。实际上，大部分热立刻被迎面的风带走。短促有力地刹车，中间松开滑行，就给了它冷却的时间。\n\n**刹车片过热会怎样？** 它的摩擦系数可能下降，同样的手力，制动突然变弱。这种现象叫热衰退。',
    en: '**Where does the amplification come from?** On the finger side the lever is five times as long as on the piston side. 40 N become 200 N, in return the piston moves only a fifth as far. In the hose a pressure of 200 N : 0.8 cm² = 250 N/cm² builds up, that is 25 bar. It acts equally everywhere. At the large piston of 4 cm² this gives 1000 N.\n\n**Why do two pads brake with 800 N?** Each pad is pressed on with 1000 N. On the opposite side the other presses back equally hard, so that the disc is not bent. But friction arises on **both** sides: twice 0.4 · 1000 N.\n\n**Why does the lever arm count?** The friction acts near the edge of the disc, the road at the edge of the tyre. They want to turn the wheel in opposite directions. What is equal is not the force but force times lever arm, the **torque**. For a 160 mm disc this is 800 N · 0.07 m = 56 N·m. Divided by the wheel radius of 0.35 m this gives 160 N.\n\n**Why not simply build huge discs?** They are heavier, bend more easily and hit stones. Besides, the tyre can only bring a limited force onto the road. When the limit is reached, the wheel locks and skids. Then it often brakes even less well, and at the front a fall threatens. A good rider brakes in measured doses, with both brakes.\n\n**Why is air so bad?** The small piston can displace at most 0.8 cm³. Of this the pads need 0.3 cm³ to get to the disc. The rest is meant to build up pressure. With a liquid, next to nothing is enough for this. But air first shrinks: at 25 bar of overpressure it has only one twenty-sixth of its volume left. This swallows almost the whole size of the bubble. If it is larger than the free travel, the lever ends up at the handlebar.\n\n**How does air get in?** Through leaks, when the hose is opened or when water in the fluid evaporates. Some brake fluids attract water from the air over the years. If the brake then gets very hot, vapour bubbles form, and the lever suddenly becomes soft. That is why the fluid is changed regularly.\n\n**Where does the kinetic energy go?** Almost all of it becomes heat at the pads and the disc. 80 kg at 10 m/s have 4000 J. The model disc has 0.15 kg of steel and stores 75 J per degree. So its temperature rises by 53 °C. At twice the speed the energy is four times as large.\n\n**What changes on a long descent?** There you do not brake hard once but for minutes. Now it matters how fast the disc **gives off** heat to the air. Over 100 m of height 80 kg lose 80,000 J. Without cooling this would heat the disc by more than 1000 °C. In reality it gives off most of it to the airstream at once. If you brake briefly and firmly and let the bike roll in between, you give it breaks to cool down.\n\n**What happens to pads that are too hot?** Their coefficient of friction can drop. Then the same hand suddenly brakes less. This effect is called fading.'
  },
  formula: {
    intro: { de: 'Gleiches Drehmoment an Scheibe und Straße:', zh: '刹车盘与路面处的力矩相等：', en: 'Equal torque at disc and road:' },
    eq: '2 · μ · N · r = F · R',
    read: {
      de: 'Zweimal Reibungszahl mal Anpresskraft mal Hebelarm an der Scheibe ist Bremskraft mal Radradius.',
      zh: '两倍的摩擦系数乘压力乘盘上力臂，等于制动力乘车轮半径。',
      en: 'Twice the coefficient of friction times pad force times lever arm at the disc is braking force times wheel radius.'
    },
    symbols: [
      ['μ', { de: 'Reibungszahl, hier 0,4', zh: '摩擦系数，这里 0.4', en: 'coefficient of friction, here 0.4' }],
      ['N', { de: 'Anpresskraft eines Belags in N', zh: '一个刹车片的压力，单位 N', en: 'force of one pad in N' }],
      ['r', { de: 'Hebelarm an der Scheibe in m', zh: '盘上的力臂，单位 m', en: 'lever arm at the disc in m' }],
      ['F', { de: 'Bremskraft an der Straße in N', zh: '路面制动力，单位 N', en: 'braking force at the road in N' }],
      ['R', { de: 'Radradius in m, hier 0,35 m', zh: '车轮半径，单位 m，这里 0.35 m', en: 'wheel radius in m, here 0.35 m' }]
    ],
    example: {
      de: 'r = 0,09 m: 2 · 0,4 · 1000 N · 0,09 m = 72 N·m. Geteilt durch 0,35 m sind das 206 N.',
      zh: 'r = 0.09 m：2 × 0.4 × 1000 N × 0.09 m = 72 N·m。除以 0.35 m，得 206 N。',
      en: 'r = 0.09 m: 2 · 0.4 · 1000 N · 0.09 m = 72 N·m. Divided by 0.35 m this is 206 N.'
    },
    deeper: {
      de: 'Für die Wärme gilt ½ · m · v² = c · M · ΔT. Mit m = 80 kg, v = 20 m/s, c = 500 J/(kg·K) und M = 0,15 kg folgt ΔT = 16 000 J : 75 J/K = 213 K. Die Blase gehorcht bei gleicher Temperatur dem Gesetz Druck mal Volumen = konstant. Mit 1 bar am Anfang und 26 bar am Ende (25 bar Überdruck) schrumpft sie auf 1/26.',
      zh: '热量满足 ½ × m × v² = c × M × ΔT。m = 80 kg，v = 20 m/s，c = 500 J/(kg·K)，M = 0.15 kg，得 ΔT = 16 000 J ÷ 75 J/K = 213 K。气泡在温度不变时遵守压强乘体积不变的定律。开始 1 bar，最后 26 bar（表压 25 bar），缩到 1/26。',
      en: 'For the heat ½ · m · v² = c · M · ΔT holds. With m = 80 kg, v = 20 m/s, c = 500 J/(kg·K) and M = 0.15 kg, ΔT = 16,000 J : 75 J/K = 213 K follows. At constant temperature the bubble obeys the law pressure times volume = constant. With 1 bar at the start and 26 bar at the end (25 bar of overpressure) it shrinks to 1/26.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Hydraulik erzeugt zusätzliche Energie.“', zh: '“液压能产生额外的能量。”', en: '“The hydraulics produce extra energy.”' },
      fix: {
        de: 'Sie tauscht nur Weg gegen Kraft. Der große Kolben bewegt sich fünfmal weniger weit.',
        zh: '它只是用路程换力。大活塞移动的距离只有五分之一。',
        en: 'It only exchanges distance for force. The large piston moves a fifth as far.'
      }
    },
    {
      claim: { de: '„Größere Beläge bremsen stärker, weil mehr Fläche reibt.“', zh: '“刹车片越大，摩擦面积越大，制动就越强。”', en: '“Larger pads brake harder because more area rubs.”' },
      fix: {
        de: 'Im einfachen Reibungsgesetz zählt nur die Anpresskraft. Größere Beläge werden aber weniger heiß und halten länger.',
        zh: '按简单的摩擦定律，只有压力起作用。不过大刹车片温度较低，也更耐用。',
        en: 'In the simple law of friction only the pressing force counts. But larger pads get less hot and last longer.'
      }
    },
    {
      claim: { de: '„Doppeltes Tempo, doppelte Wärme.“', zh: '“速度加倍，热量加倍。”', en: '“Twice the speed, twice the heat.”' },
      fix: { de: 'Viermal so viel, weil das Tempo im Quadrat eingeht.', zh: '是四倍，因为速度以平方出现。', en: 'Four times as much, because the speed enters as a square.' }
    }
  ],
  life: {
    de: '**Autos:** Ihre Scheiben arbeiten genauso, nur mit viel höherem Druck und einem Verstärker, der die Fußkraft vergrößert.\n\n**Lastwagen in den Alpen:** Sie bremsen mit dem Motor, damit die Radbremsen kühl bleiben. An steilen Strecken gibt es Notspuren aus lockerem Kies.\n\n**Wagenheber und Bagger:** Auch sie nutzen einen kleinen und einen großen Kolben.\n\n**Zum Ausprobieren:** Fülle eine Spritze ohne Nadel einmal mit Wasser und einmal mit Luft. Halte die Öffnung zu und drücke. Du spürst sofort, warum eine Blase die Bremse weich macht.',
    zh: '**汽车：** 刹车盘的原理一样，只是压强高得多，还有助力器放大脚踩的力。\n\n**阿尔卑斯山里的卡车：** 它们用发动机制动，使车轮刹车保持较低温度。陡坡旁设有铺着松散砾石的避险车道。\n\n**千斤顶和挖掘机：** 也都用一小一大两个活塞。\n\n**动手试试：** 取一支没有针头的注射器，一次装水，一次装空气。堵住出口往里推。你马上就能感觉到，气泡为什么会让刹车变软。',
    en: '**Cars:** their discs work the same way, only with much higher pressure and a booster that increases the force of the foot.\n\n**Lorries in the Alps:** they brake with the engine so that the wheel brakes stay cool. On steep roads there are escape lanes of loose gravel.\n\n**Car jacks and excavators:** they too use a small and a large piston.\n\n**Try it out:** fill a syringe without a needle once with water and once with air. Hold the opening shut and press. You feel at once why a bubble makes the brake soft.'
  },
  quiz: [
    {
      q: {
        de: 'In einer Bremsleitung herrschen 20 bar (200 N/cm²) Überdruck. Mit welcher Kraft drückt ein Kolben von 3 cm²?',
        zh: '油管内表压 20 bar（200 N/cm²）。面积 3 cm² 的活塞产生多大的力？',
        en: 'In a brake hose there is an overpressure of 20 bar (200 N/cm²). With what force does a piston of 3 cm² press?'
      },
      options: [{ de: '600 N', zh: '600 N', en: '600 N' }, { de: '60 N', zh: '60 N', en: '60 N' }, { de: '67 N', zh: '67 N', en: '67 N' }],
      answer: 0,
      explain: { de: '200 N/cm² · 3 cm² = 600 N.', zh: '200 N/cm² × 3 cm² = 600 N。', en: '200 N/cm² · 3 cm² = 600 N.' }
    },
    {
      q: {
        de: 'An der Scheibe wirken 500 N Reibung mit 80 mm Hebelarm. Der Radradius ist 320 mm, das Rad rutscht nicht und gilt als leicht. Wie groß ist die Bremskraft an der Straße?',
        zh: '盘上摩擦力 500 N，力臂 80 mm。车轮半径 320 mm，不打滑，车轮很轻。路面制动力多大？',
        en: 'At the disc there are 500 N of friction with a lever arm of 80 mm. The wheel radius is 320 mm, the wheel does not skid and counts as light. How large is the braking force at the road?'
      },
      options: [{ de: '2000 N', zh: '2000 N', en: '2000 N' }, { de: '125 N', zh: '125 N', en: '125 N' }, { de: '500 N', zh: '500 N', en: '500 N' }],
      answer: 1,
      explain: { de: '500 N · 80 : 320 = 125 N.', zh: '500 N × 80 ÷ 320 = 125 N。', en: '500 N · 80 : 320 = 125 N.' }
    },
    {
      q: {
        de: 'Zwei Scheiben aus demselben Stahl nehmen gleich viel Wärme auf und kühlen nicht ab. Scheibe A ist doppelt so schwer wie B. Was gilt für die Erwärmung?',
        zh: '两个同种钢的刹车盘吸收同样多的热，且不散热。A 的质量是 B 的两倍。升温情况如何？',
        en: 'Two discs of the same steel take up the same amount of heat and do not cool. Disc A is twice as heavy as B. What is true of the warming?'
      },
      options: [
        { de: 'beide gleich', zh: '两者一样', en: 'both the same' },
        { de: 'A doppelt so stark wie B', zh: 'A 是 B 的两倍', en: 'A twice as much as B' },
        { de: 'A halb so stark wie B', zh: 'A 是 B 的一半', en: 'A half as much as B' }
      ],
      answer: 2,
      explain: { de: 'Dieselbe Wärme verteilt sich auf doppelt so viel Stahl.', zh: '同样的热分给两倍的钢。', en: 'The same heat is spread over twice as much steel.' }
    }
  ],
  ledger: [
    { v: 1000, calc: () => 40 * 5 * 5, note: 'N' },
    { v: 800, calc: () => 2 * 0.4 * 1000, note: 'N' },
    { v: 137, calc: () => 800 * 60 / 350, note: 'N' },
    { v: 160, calc: () => 800 * 70 / 350, note: 'N' },
    { v: 183, calc: () => 800 * 80 / 350, note: 'N' },
    { v: 206, calc: () => 800 * 90 / 350, note: 'N' },
    { v: 19, calc: () => 0.3 / 0.8 * 50, note: 'mm' },
    { v: 31, calc: () => (0.3 + 0.2 * 25 / 26) / 0.8 * 50, note: 'mm' },
    { v: 43, calc: () => (0.3 + 0.4 * 25 / 26) / 0.8 * 50, note: 'mm' },
    { v: 200, calc: () => (0.6 / 0.1 - 1) * 10 * 4, note: 'N' },
    { v: 53, calc: () => 4000 / 75, note: 'K' },
    { v: 213, calc: () => 16000 / 75, note: 'K' },
    { v: 250, calc: () => 200 / 0.8, note: 'N/cm2' },
    { v: 25, calc: () => 250 / 10, note: 'bar' },
    { v: 56, calc: () => 800 * 0.07, note: 'N m' },
    { v: 72, calc: () => 800 * 0.09, note: 'N m' },
    { v: 4000, calc: () => 0.5 * 80 * 100, note: 'J' },
    { v: 75, calc: () => 0.15 * 500, note: 'J/K' },
    { v: 80000, calc: () => 80 * 10 * 100, note: 'J' },
    { v: 16000, calc: () => 0.5 * 80 * 400, note: 'J' },
    { v: 600, calc: () => 200 * 3, note: 'N' },
    { v: 125, calc: () => 500 * 80 / 320, note: 'N' }
  ]
});
