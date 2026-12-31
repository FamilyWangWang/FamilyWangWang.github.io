/* S-C08 · Wissen: Schaukelndes Wasser im U-Rohr */
Lab.deep({
  id: 'S-C08',
  lead: {
    de: 'Ausschlag und Dichte sind egal, nur die Länge der Wassersäule zählt. Dahinter steckt dieselbe Mathematik wie beim Pendel.',
    zh: '偏离多少、密度多大都无所谓，只有水柱长度重要。背后的数学和单摆一样。',
    en: 'Displacement and density do not matter, only the length of the water column counts. Behind it is the same mathematics as for the pendulum.'
  },
  seen: {
    de: 'Modell ohne Reibung, g = 9,81 m/s².\n\n<table><tr><th>Länge der Säule</th><th>Periode</th></tr><tr><td>0,5 m</td><td>1,00 s</td></tr><tr><td>1 m</td><td>1,42 s</td></tr><tr><td>1,5 m</td><td>1,74 s</td></tr><tr><td>2 m</td><td>2,01 s</td></tr></table>\n\nOb 3 cm oder 9 cm Ausschlag, ob Öl, Wasser oder Salzwasser: Bei 0,5 m bleibt es immer bei 1,00 s.',
    zh: '模型不计摩擦，g = 9.81 m/s²。\n\n<table><tr><th>水柱长度</th><th>周期</th></tr><tr><td>0.5 m</td><td>1.00 s</td></tr><tr><td>1 m</td><td>1.42 s</td></tr><tr><td>1.5 m</td><td>1.74 s</td></tr><tr><td>2 m</td><td>2.01 s</td></tr></table>\n\n不管偏离 3 cm 还是 9 cm，不管是油、水还是盐水：长度 0.5 m 时，周期总是 1.00 s。',
    en: 'Model without friction, g = 9.81 m/s².\n\n<table><tr><th>length of the column</th><th>period</th></tr><tr><td>0.5 m</td><td>1.00 s</td></tr><tr><td>1 m</td><td>1.42 s</td></tr><tr><td>1.5 m</td><td>1.74 s</td></tr><tr><td>2 m</td><td>2.01 s</td></tr></table>\n\nWhether the displacement is 3 cm or 9 cm, whether oil, water or salt water: at 0.5 m it is always 1.00 s.'
  },
  why: {
    de: '**Welche Kraft treibt das Wasser zurück?** Steht es rechts um x höher als in Ruhe, dann steht es links um x tiefer. Der Unterschied beträgt also 2x. Alles Wasser unterhalb dieser Stufe hält sich gegenseitig im Gleichgewicht. Nur das überstehende Stück von der Höhe 2x drückt mit seinem Gewicht zurück.\n\n**Und was wird bewegt?** Die **ganze** Säule, auch das Wasser unten im Bogen. Alles hängt zusammen und bewegt sich gleich schnell. Ein kleines Stück zieht, ein langes Stück muss mit. Das erklärt, warum lange Säulen so träge schwingen.\n\n**Warum spielt der Ausschlag keine Rolle?** Bei dreifachem Ausschlag ist das überstehende Stück dreimal so hoch, die Kraft also dreimal so groß. Das Wasser wird dreimal so stark beschleunigt und schafft den dreifachen Weg in derselben Zeit. Immer wenn die Rückstellkraft im selben Maß wächst wie die Auslenkung, hängt die Periode nicht vom Ausschlag ab. Physiker nennen das eine **harmonische Schwingung**. Beim Fadenpendel gilt es nur für kleine Winkel, im U-Rohr gilt es, solange das Wasser in den senkrechten Rohrstücken bleibt.\n\n**Warum fällt die Dichte heraus?** Eine dichtere Flüssigkeit hat mehr Masse, das macht sie träge. Aber auch das überstehende Stück wiegt mehr und zieht stärker. Beides wächst im gleichen Verhältnis. Aus demselben Grund fallen im luftleeren Raum schwere und leichte Körper gleich schnell. Auch die Dicke des Rohrs kürzt sich weg: Doppelte Querschnittsfläche bedeutet doppelte Kraft und doppelte Masse.\n\n**Warum die Wurzel?** Viermal so lange Säule heißt viermal so viel Masse bei gleicher Kraft. Die Beschleunigung sinkt auf ein Viertel. In einer bestimmten Zeit t schafft man bei Beschleunigung a einen Weg, der mit a und mit t² wächst. Soll der Weg gleich bleiben und ist a ein Viertel, dann muss t² viermal so groß sein, t also doppelt so groß.\n\n**Wie misst man die Länge richtig?** Entlang der Mitte des Schlauchs, vom einen Wasserspiegel durch den Bogen bis zum anderen. Der leere Teil des Schlauchs zählt nicht. Ein häufiger Fehler ist, nur die Höhe eines Schenkels zu messen. Praktisch ist es, das Wasser vorher mit einem Messbecher abzumessen und dann erst in den Schlauch zu gießen: Aus Volumen und Innenquerschnitt folgt die Länge.\n\n**Was bremst die Schwingung?** An der Wand haftet das Wasser, in der Mitte bewegt es sich. Zwischen den Schichten entsteht Reibung, und Bewegungsenergie wird zu Wärme. Jeder Ausschlag ist darum kleiner als der vorige. Die Periode ändert sich dabei in einem weiten Rohr kaum. In einem sehr dünnen Rohr ist die Reibung so stark, dass das Wasser ohne Schwingung zurückkriecht.\n\n**Wie wertet man die Messung aus?** Trägt man die Periode gegen die Länge auf, entsteht eine gekrümmte Kurve, und eine Krümmung lässt sich schlecht prüfen. Der Trick: Trage T² gegen L auf. Stimmt die Theorie, liegen die Punkte auf einer **Geraden durch den Ursprung**. Aus ihrer Steigung kannst du sogar g bestimmen.',
    zh: '**什么力把水拉回来？** 如果右边比静止时高 x，左边就低 x，所以高度差是 2x。在这个台阶以下的水互相平衡。只有高出来的那一段（高 2x）用自己的重量往回压。\n\n**那么被推动的是什么？** 是**整段**水柱，包括下面弯管里的水。它们连在一起，速度相同。一小段在拉，一长段要跟着动。所以长水柱振荡得慢。\n\n**为什么偏离多少没有影响？** 偏离三倍，高出来的那段也是三倍高，力就是三倍。水的加速度也是三倍，在相同的时间里走完三倍的路程。只要回复力与偏离成正比，周期就与偏离无关。物理学家把它叫做**简谐振动**。单摆只在角度小时才符合，U 形管里，只要水面不离开竖直的管段，就一直符合。\n\n**为什么密度会约去？** 密度大的液体质量更大，惯性更大。但高出来的那段也更重，拉力更强。两者按相同比例增大。同样的道理，真空里重的和轻的物体下落一样快。管子的粗细也会约去：横截面积加倍，力加倍，质量也加倍。\n\n**为什么是平方根？** 水柱长四倍，就是力不变而质量四倍。加速度降到四分之一。以加速度 a 运动，在时间 t 内走的路程与 a 成正比，也与 t² 成正比。路程不变而 a 变成四分之一，t² 就必须是四倍，t 就是两倍。\n\n**怎样正确测量长度？** 沿着软管的中心线，从一边水面经过弯管量到另一边水面。软管空的部分不算。常见的错误是只量一边的高度。实用的办法是：先用量杯量好水再倒进去，由体积和内截面积算出长度。\n\n**什么使振荡减弱？** 贴着管壁的水不动，中间的水在动。各层之间有摩擦，动能变成热。所以每次偏离都比上一次小。在较粗的管子里，周期几乎不变。在很细的管子里，摩擦太强，水不振荡，只是慢慢爬回去。\n\n**怎样分析数据？** 如果画周期与长度的关系，得到的是弯曲的线，弯得对不对很难判断。窍门是：画 T² 与 L 的关系。如果理论正确，各点就在一条**过原点的直线**上。由斜率还能求出 g。',
    en: '**Which force drives the water back?** If it stands higher by x on the right than at rest, it stands lower by x on the left. So the difference is 2x. All the water below this step balances itself. Only the piece that sticks up, of height 2x, pushes back with its weight.\n\n**And what is being moved?** The **whole** column, including the water in the bend at the bottom. Everything is connected and moves equally fast. A small piece pulls, a long piece has to come along. This explains why long columns swing so sluggishly.\n\n**Why does the displacement not matter?** With three times the displacement the piece sticking up is three times as high, so the force is three times as large. The water is accelerated three times as strongly and covers three times the distance in the same time. Whenever the restoring force grows in the same proportion as the displacement, the period does not depend on the displacement. Physicists call this a **harmonic oscillation**. For the pendulum this holds only for small angles; in the U-tube it holds as long as the water surface stays in the vertical parts of the tube.\n\n**Why does the density cancel?** A denser liquid has more mass, which makes it sluggish. But the piece sticking up also weighs more and pulls harder. Both grow in the same ratio. For the same reason heavy and light bodies fall equally fast in a vacuum. The width of the tube cancels too: twice the cross-section means twice the force and twice the mass.\n\n**Why the square root?** A column four times as long means four times the mass at the same force. The acceleration drops to a quarter. In a certain time t, with acceleration a, you cover a distance that grows with a and with t². If the distance is to stay the same and a is a quarter, then t² must be four times as large, so t twice as large.\n\n**How do you measure the length correctly?** Along the middle of the hose, from one water surface through the bend to the other. The empty part of the hose does not count. A common mistake is to measure only the height of one arm. A practical way is to fill in the water from a measuring cup: the length follows from volume and inner cross-section.\n\n**What slows the oscillation?** Water sticks to the wall, in the middle it moves. Friction arises between the layers, and kinetic energy becomes heat. Each displacement is therefore smaller than the one before. The period hardly changes in a wide tube. In a very thin tube friction is so strong that the water creeps back without oscillating.\n\n**How do you evaluate the measurement?** If you plot the period against the length, you get a curved line, and a curve is hard to check. The trick: plot T² against L. If the theory is right, the points lie on a **straight line through the origin**. From its slope you can even determine g.'
  },
  formula: {
    intro: { de: 'Periode ohne Reibung:', zh: '不计摩擦时的周期：', en: 'Period without friction:' },
    eq: 'T = 2π · √(L / (2 · g))',
    read: {
      de: 'T ist zwei Pi mal die Wurzel aus der Länge der Wassersäule geteilt durch zwei g.',
      zh: 'T 等于 2π 乘以“水柱长度除以 2g”的平方根。',
      en: 'T is two pi times the square root of the length of the water column divided by two g.'
    },
    symbols: [
      ['L', { de: 'gesamte Länge der Wassersäule in m', zh: '水柱总长，单位 m', en: 'total length of the water column in m' }],
      ['g', { de: 'Fallbeschleunigung, 9,81 m/s²', zh: '重力加速度，9.81 m/s²', en: 'acceleration of free fall, 9.81 m/s²' }],
      ['T', { de: 'Periode in s', zh: '周期，单位 s', en: 'period in s' }]
    ],
    example: { de: 'L = 0,5 m: T = 6,28 · √(0,5 : 19,62) ≈ 1,00 s.', zh: 'L = 0.5 m：T = 6.28 × √(0.5 ÷ 19.62) ≈ 1.00 s。', en: 'L = 0.5 m: T = 6.28 · √(0.5 : 19.62) ≈ 1.00 s.' },
    deeper: {
      de: 'Woher kommt die 2 unter der Wurzel? Das überstehende Stück ist 2x hoch, seine Masse ist ϱ · A · 2x. Die bewegte Masse ist ϱ · A · L. Damit gilt für die Beschleunigung a = −(2g / L) · x. Vergleiche das Fadenpendel der Länge l: a ≈ −(g / l) · x. Eine Wassersäule der Länge L schwingt also genau wie ein Pendel mit l = L : 2. Unsere 0,5 m Wasser haben denselben Takt wie ein Pendel von 0,25 m.',
      zh: '根号里的 2 从哪里来？高出来的那段高 2x，质量是 ϱ · A · 2x。运动的总质量是 ϱ · A · L。所以加速度 a = −(2g / L) · x。与摆长 l 的单摆比较：a ≈ −(g / l) · x。因此长 L 的水柱，振荡起来就和摆长 l = L ÷ 2 的单摆一样。我们的 0.5 m 水柱，节奏与 0.25 m 的单摆相同。',
      en: 'Where does the 2 under the root come from? The piece sticking up is 2x high, its mass is ϱ · A · 2x. The moving mass is ϱ · A · L. So the acceleration is a = −(2g / L) · x. Compare the pendulum of length l: a ≈ −(g / l) · x. So a water column of length L swings exactly like a pendulum with l = L : 2. Our 0.5 m of water have the same rhythm as a pendulum of 0.25 m.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Schwung, schnellerer Takt.“', zh: '“晃得越大，节奏越快。”', en: '“More swing, faster rhythm.”' },
      fix: {
        de: 'Das Wasser wird schneller, hat aber auch mehr Weg. Die Periode bleibt gleich.',
        zh: '水跑得更快，但路程也更长，周期不变。',
        en: 'The water gets faster but also has further to go. The period stays the same.'
      }
    },
    {
      claim: { de: '„Doppelte Länge, doppelte Zeit.“', zh: '“长度加倍，时间也加倍。”', en: '“Twice the length, twice the time.”' },
      fix: {
        de: 'Doppelte Länge gibt nur das 1,41-Fache. Für die doppelte Zeit braucht man die vierfache Länge.',
        zh: '长度加倍，时间只变成 1.41 倍。时间要加倍，长度得是四倍。',
        en: 'Twice the length gives only 1.41 times. For twice the time you need four times the length.'
      }
    },
    {
      claim: { de: '„Das Wasser unten im Bogen bewegt sich nicht.“', zh: '“弯管底部的水是不动的。”', en: '“The water at the bottom of the bend does not move.”' },
      fix: {
        de: 'Es strömt genauso schnell wie das Wasser in den Schenkeln, nur waagerecht.',
        zh: '它和两边的水流得一样快，只是方向是水平的。',
        en: 'It flows just as fast as the water in the arms, only horizontally.'
      }
    }
  ],
  life: {
    de: '**Hochhäuser:** Manche Türme tragen oben einen großen Tank in U-Form. Das Wasser darin ist so abgestimmt, dass es im Takt des Gebäudes schwappt und Schwankungen im Wind dämpft.\n\n**Häfen und Seen:** Auch das Wasser eines ganzen Sees kann hin und her schwappen, wenn Wind es an ein Ufer gedrückt hat. Das heißt Seiche und dauert Minuten bis Stunden.\n\n**Schlauchwaage:** Auf Baustellen zeigt ein langer Schlauch mit Wasser gleiche Höhen an. Man muss warten, bis das Wasser ausgeschwungen hat. Bei 20 m Schlauch dauert eine einzige Periode schon über 6 s.\n\n**Zum Ausprobieren:** Biege einen durchsichtigen Schlauch zu einem U, fülle ihn mit gefärbtem Wasser und halte ein Ende zu, während du ihn schräg hältst. Stelle ihn wieder gerade und lass los. Filme mit dem Handy und zähle die Bilder für mehrere Perioden.',
    zh: '**高楼：** 有些高楼顶部装着 U 形的大水箱。里面的水经过调节，会跟着大楼的节奏晃动，减弱风引起的摇摆。\n\n**港口和湖泊：** 风把水推向一岸后，整个湖的水也会来回摆动。这叫做湖面波动（假潮），周期从几分钟到几小时。\n\n**水平管：** 工地上用装水的长软管来找相同的高度。要等水停止晃动才能读数。软管里的水长 20 m 时，一个周期就超过 6 s。\n\n**动手试试：** 把透明软管弯成 U 形，装上染色的水。把它斜着拿，用手堵住一端。再放正，松开手。用手机录像，数一数几个周期占多少帧。',
    en: '**High-rise buildings:** some towers carry a large U-shaped tank at the top. The water in it is tuned to slosh in the rhythm of the building and dampens swaying in the wind.\n\n**Harbours and lakes:** the water of a whole lake can also slosh back and forth when wind has pushed it to one shore. This is called a seiche and takes minutes to hours.\n\n**Water level:** on building sites a long hose of water shows equal heights. You have to wait until the water has stopped swinging. With 20 m of water a single period already takes over 6 s.\n\n**Try it out:** bend a transparent hose into a U, fill it with coloured water and close one end while you hold it at a slant. Hold it straight again and let go. Film it with a phone and count the frames for several periods.'
  },
  quiz: [
    {
      q: {
        de: 'Du stoppst zehn Perioden: 14,2 s. Dein Fehler beim Starten und Stoppen beträgt zusammen etwa 0,2 s. Wie genau kennst du eine Periode?',
        zh: '你测得十个周期共 14.2 s。启动和停止秒表的误差合起来约 0.2 s。一个周期的误差是多少？',
        en: 'You time ten periods: 14.2 s. Your error in starting and stopping is about 0.2 s altogether. How precisely do you know one period?'
      },
      options: [
        { de: 'auf etwa 0,02 s', zh: '约 0.02 s', en: 'to about 0.02 s' },
        { de: 'auf etwa 0,2 s', zh: '约 0.2 s', en: 'to about 0.2 s' },
        { de: 'auf etwa 2 s', zh: '约 2 s', en: 'to about 2 s' }
      ],
      answer: 0,
      explain: { de: 'Auch der Fehler wird durch 10 geteilt: 1,42 s ± 0,02 s.', zh: '误差也要除以 10：1.42 s ± 0.02 s。', en: 'The error is divided by 10 as well: 1.42 s ± 0.02 s.' }
    },
    {
      q: {
        de: 'Auf dem Mond ist g etwa ein Sechstel so groß wie auf der Erde. Wie schwingt das Wasser in einem geschlossenen U-Rohr dort, ohne Reibung?',
        zh: '月球上的 g 约是地球的六分之一。在那里，封闭 U 形管里的水（不计摩擦）怎样振荡？',
        en: 'On the Moon g is about a sixth of that on Earth. How does the water swing there in a closed U-tube, without friction?'
      },
      options: [{ de: 'schneller', zh: '更快', en: 'faster' }, { de: 'genauso', zh: '一样', en: 'just the same' }, { de: 'langsamer', zh: '更慢', en: 'more slowly' }],
      answer: 2,
      explain: {
        de: 'Die Rückstellkraft ist kleiner, die Masse gleich. Die Periode wächst auf das 2,4-Fache.',
        zh: '回复力变小，质量不变。周期变成约 2.4 倍。',
        en: 'The restoring force is smaller, the mass the same. The period grows to 2.4 times.'
      }
    },
    {
      q: {
        de: 'Du trägst T² gegen L auf und erhältst eine Gerade durch den Ursprung. Was bestätigt das?',
        zh: '你画出 T² 与 L 的关系，得到一条过原点的直线。这证实了什么？',
        en: 'You plot T² against L and get a straight line through the origin. What does this confirm?'
      },
      options: [
        { de: 'T wächst im gleichen Maß wie L.', zh: 'T 与 L 成正比。', en: 'T grows in proportion to L.' },
        { de: 'T wächst mit der Wurzel aus L.', zh: 'T 与 L 的平方根成正比。', en: 'T grows with the square root of L.' },
        { de: 'T hängt nicht von L ab.', zh: 'T 与 L 无关。', en: 'T does not depend on L.' }
      ],
      answer: 1,
      explain: {
        de: 'T² proportional zu L heißt T proportional zur Wurzel aus L.',
        zh: 'T² 与 L 成正比，就是 T 与 L 的平方根成正比。',
        en: 'T² proportional to L means T proportional to the square root of L.'
      }
    }
  ],
  ledger: [
    { v: 1, calc: () => 2 * Math.PI * Math.sqrt(0.5 / 19.62), note: 's' },
    { v: 1.42, calc: () => 2 * Math.PI * Math.sqrt(1 / 19.62), note: 's' },
    { v: 1.74, calc: () => 2 * Math.PI * Math.sqrt(1.5 / 19.62), note: 's' },
    { v: 2.01, calc: () => 2 * Math.PI * Math.sqrt(2 / 19.62), note: 's' },
    { v: 19.62, calc: () => 2 * 9.81, note: '' },
    { v: 0.25, calc: () => 0.5 / 2, note: 'm' },
    { v: 1.41, calc: () => Math.sqrt(2), note: '' },
    { v: 6.28, calc: () => 2 * Math.PI, note: '' },
    { v: 2.4, calc: () => Math.sqrt(6), note: '' },
    { v: 0.02, calc: () => 0.2 / 10, note: 's' }
  ]
});
