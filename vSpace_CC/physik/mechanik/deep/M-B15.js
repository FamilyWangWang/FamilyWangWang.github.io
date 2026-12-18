/* M-B15 · Wissen: Hebel im Körper / 人体里的杠杆 / Levers in the body */
Lab.deep({
  id: 'M-B15',
  lead: {
    de: 'Dein Unterarm ist ein [[einseitiger_hebel|einseitiger Hebel]]: Der Drehpunkt ist der Ellenbogen, der Bizeps zieht dicht daneben, die Last hängt weit draußen in der Hand. Nach dem [[hebelgesetz]] muss der Muskel deshalb **viel mehr Kraft** aufbringen, als die Last wiegt – im Experiment das Achtfache.',
    zh: '你的前臂是一个[[einseitiger_hebel|单侧杠杆]]：支点是肘关节，肱二头肌紧贴着支点拉，负载却远远地握在手里。根据[[hebelgesetz]]，肌肉必须使出比负载重力**大得多**的力——在实验里是八倍。',
    en: 'Your forearm is a [[einseitiger_hebel|one-sided lever]]: the pivot is the elbow, the biceps pulls close beside it, and the load sits far out in the hand. By the [[hebelgesetz|law of the lever]] the muscle therefore has to exert **much more force** than the load weighs – eight times as much in the experiment.'
  },
  seen: {
    de: `Im Labor ist der Unterarm waagerecht (ein vereinfachtes Modell). Die Hand mit der Last ist **32 cm** vom Ellenbogen entfernt, der Bizeps setzt bei **d = 4 cm** an. Das Labor rechnet mit g = 9,81 N/kg und zeigt unten die Gewichtskraft der Last und die Muskelkraft an – dazu den Faktor, um den die Muskelkraft größer ist.

Bei 2 kg und d = 4 cm steht dort: Gewicht 19,6 N, Muskelkraft 157,0 N, also **8,0-fach**. Für verschiedene Lasten kam das heraus:

<table><tr><th>Last</th><th>Gewichtskraft</th><th>Muskelkraft (d = 4 cm)</th></tr><tr><td>1 kg</td><td>9,8 N</td><td>78,5 N</td></tr><tr><td>2 kg</td><td>19,6 N</td><td>157,0 N</td></tr><tr><td>5 kg</td><td>49,1 N</td><td>392,4 N</td></tr><tr><td>5,5 kg</td><td>54,0 N</td><td>431,6 N</td></tr></table>

Wenn der Muskel in der Aufgabe höchstens 400 N aufbringen kann, ging also 5 kg gerade noch (392 N), 5,5 kg nicht mehr (432 N). Dann hast du den Ansatzpunkt verschoben: Bei 5 kg und d = 5,5 cm braucht der Muskel nur noch 285,4 N (5,8-fach), bei d = 5 cm sind es 313,9 N. Im Diagramm ist die Muskelkraft eine ansteigende Gerade über der Last; die gestrichelte Linie ist nur die Gewichtskraft selbst.`,
    zh: `在实验室里，前臂是水平的（简化模型）。握着负载的手离肘关节 **32 cm**，肱二头肌附着在 **d = 4 cm** 处。实验室取 g = 9.81 N/kg，在下方显示负载的重力和肌肉力，还有肌肉力比重力大的倍数。

2 kg、d = 4 cm 时显示：重力 19.6 N，肌肉力 157.0 N，即 **8.0 倍**。不同负载得到的结果如下：

<table><tr><th>负载</th><th>重力</th><th>肌肉力（d = 4 cm）</th></tr><tr><td>1 kg</td><td>9.8 N</td><td>78.5 N</td></tr><tr><td>2 kg</td><td>19.6 N</td><td>157.0 N</td></tr><tr><td>5 kg</td><td>49.1 N</td><td>392.4 N</td></tr><tr><td>5.5 kg</td><td>54.0 N</td><td>431.6 N</td></tr></table>

若（按题设）肌肉最多能产生 400 N，5 kg 刚好还能托住（392 N），5.5 kg 就不行了（432 N）。然后你移动了附着点：5 kg、d = 5.5 cm 时，肌肉只需 285.4 N（5.8 倍）；d = 5 cm 时是 313.9 N。图中肌肉力是随负载上升的直线；虚线只是重力本身。`,
    en: `In the lab the forearm is horizontal (a simplified model). The hand with the load is **32 cm** from the elbow, the biceps attaches at **d = 4 cm**. The lab uses g = 9.81 N/kg and shows below the weight of the load and the muscle force – plus the factor by which the muscle force is larger.

At 2 kg and d = 4 cm it reads: weight 19.6 N, muscle force 157.0 N, so **8.0 times**. For different loads this came out:

<table><tr><th>Load</th><th>Weight</th><th>Muscle force (d = 4 cm)</th></tr><tr><td>1 kg</td><td>9.8 N</td><td>78.5 N</td></tr><tr><td>2 kg</td><td>19.6 N</td><td>157.0 N</td></tr><tr><td>5 kg</td><td>49.1 N</td><td>392.4 N</td></tr><tr><td>5.5 kg</td><td>54.0 N</td><td>431.6 N</td></tr></table>

If the muscle can produce at most 400 N (the assumption in the task), 5 kg was just possible (392 N), 5.5 kg was not (432 N). Then you moved the attachment point: at 5 kg and d = 5.5 cm the muscle needs only 285.4 N (5.8 times), at d = 5 cm it is 313.9 N. In the graph the muscle force is a rising straight line over the load; the dashed line is just the weight itself.`
  },
  why: {
    de: `Ein Hebel ist im Gleichgewicht, wenn beide Drehwirkungen gleich groß sind: **Kraft mal Kraftarm = Last mal Lastarm**. Der Hebelarm ist der Abstand zum Drehpunkt. Beim Unterarm ist der Kraftarm nur 4 cm, der Lastarm aber 32 cm lang – achtmal so viel. Damit sich die Drehwirkungen aufheben, muss die Kraft achtmal so groß sein.

Das klingt nach einer schlechten Konstruktion, ist aber ein guter Tausch. Dreht sich der Unterarm um ein kleines Stück, legt die Hand achtmal so viel Weg zurück wie der Muskelansatz – und das in derselben Zeit, also auch achtmal so schnell. Zieht sich der Bizeps um 2 cm zusammen, hebt sich die Hand (bei kleinem Winkel, vereinfacht) um etwa 16 cm. Der Körper zahlt mit Kraft und gewinnt Weg und Tempo.

Der Preis: Die Muskeln müssen kräftig sein und die Gelenke halten große Kräfte aus. Schon eine Einkaufstasche von 3 kg in der Hand verlangt im Modell vom Bizeps rund 235 N.

Rückt der Ansatz weiter nach vorn, wird der Kraftarm länger – der Muskel spart Kraft. Weil sich aber alles um denselben Faktor ändert, wird dann auch der Weg der Hand kleiner. Kraft und Weg lassen sich nie beide gewinnen.`,
    zh: `杠杆平衡时，两边的转动作用相等：**力 × 动力臂 = 负载 × 阻力臂**。力臂就是到支点的距离。前臂的动力臂只有 4 cm，阻力臂却有 32 cm——是八倍。要让转动作用相互抵消，力就得是八倍。

这听起来像个糟糕的设计，其实是一笔划算的交换。前臂转过一小段，手走过的路程是肌肉附着点的八倍——时间相同，所以速度也是八倍。肱二头肌收缩 2 cm，手（小角度、简化地看）大约升高 16 cm。身体付出的是力，换来的是距离和速度。

代价是：肌肉必须强壮，关节也要承受很大的力。仅仅手里一个 3 kg 的购物袋，在这个模型里就要肱二头肌出约 235 N 的力。

附着点向前移，动力臂变长——肌肉省力。但一切都按同一个倍数变化，所以手走过的路程也变小了。力和距离永远不可能两样都赚到。`,
    en: `A lever is in equilibrium when both turning effects are equal: **force times effort arm = load times load arm**. The lever arm is the distance to the pivot. In the forearm the effort arm is only 4 cm, the load arm 32 cm – eight times as long. For the turning effects to cancel, the force has to be eight times as large.

This sounds like bad design, but it is a good trade. When the forearm turns a little, the hand covers eight times the distance of the muscle attachment – in the same time, so eight times as fast. If the biceps shortens by 2 cm, the hand rises (small angle, simplified) by about 16 cm. The body pays with force and gains distance and speed.

The price: the muscles have to be strong and the joints must bear large forces. Even a 3 kg shopping bag in the hand requires about 235 N from the biceps in the model.

If the attachment moves further forward, the effort arm gets longer – the muscle saves force. But everything changes by the same factor, so the hand's distance gets smaller, too. You can never win both force and distance.`
  },
  formula: {
    intro: {
      de: 'Das Hebelgesetz für den Unterarm im Modell: Der Muskel zieht senkrecht nach oben, das Eigengewicht des Unterarms bleibt unberücksichtigt. Die Last ist die Gewichtskraft F_G = m · g, der Lastarm ist 32 cm, der Kraftarm ist d.',
      zh: '前臂的杠杆原理（模型：肌肉竖直向上拉，前臂自身重力不计）。负载是重力 F_G = m · g，阻力臂为 32 cm，动力臂为 d。',
      en: 'The law of the lever for the forearm in the model: the muscle pulls vertically upward, the forearm’s own weight is ignored. The load is the weight F_G = m · g, the load arm is 32 cm, the effort arm is d.'
    },
    eq: 'F_M · d = F_G · 32 cm   →   F_M = m · g · 32 cm / d',
    read: {
      de: 'Muskelkraft mal Kraftarm gleich Gewichtskraft mal Lastarm; umgestellt: Muskelkraft gleich Masse mal g mal 32 cm durch d.',
      zh: '肌肉力乘动力臂等于重力乘阻力臂；变形后：肌肉力等于质量乘 g 乘 32 cm 再除以 d。',
      en: 'muscle force times effort arm equals weight times load arm; rearranged: muscle force equals mass times g times 32 cm divided by d.'
    },
    symbols: [
      ['F_M', { de: 'Muskelkraft des Bizeps in Newton (N)', zh: '肱二头肌的肌肉力，单位牛顿（N）', en: 'muscle force of the biceps in newtons (N)' }],
      ['d', { de: 'Kraftarm: Abstand des Ansatzes vom Ellenbogen in cm', zh: '动力臂：附着点到肘关节的距离，单位 cm', en: 'effort arm: distance of the attachment from the elbow in cm' }],
      ['m', { de: 'Masse der Last in kg', zh: '负载的质量，单位 kg', en: 'mass of the load in kg' }],
      ['g', { de: 'Ortsfaktor, hier 9,81 N/kg', zh: '重力系数，这里取 9.81 N/kg', en: 'gravitational field strength, here 9.81 N/kg' }]
    ],
    example: {
      de: `5 kg bei d = 4 cm: F_G = 5 kg · 9,81 N/kg = 49,05 N. Dann F_M = 49,05 N · 32 cm / 4 cm = **392,4 N**.

Gleiche Last bei d = 5,5 cm: F_M = 49,05 N · 32 / 5,5 = **285,4 N**. Der Faktor ist 32 / 5,5 = 5,8.`,
      zh: `5 kg、d = 4 cm：F_G = 5 kg · 9.81 N/kg = 49.05 N。于是 F_M = 49.05 N · 32 cm / 4 cm = **392.4 N**。

同样的负载、d = 5.5 cm：F_M = 49.05 N · 32 / 5.5 = **285.4 N**。倍数是 32 / 5.5 = 5.8。`,
      en: `5 kg at d = 4 cm: F_G = 5 kg · 9.81 N/kg = 49.05 N. Then F_M = 49.05 N · 32 cm / 4 cm = **392.4 N**.

Same load at d = 5.5 cm: F_M = 49.05 N · 32 / 5.5 = **285.4 N**. The factor is 32 / 5.5 = 5.8.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Bizeps muss genau so viel Kraft aufbringen, wie die Last wiegt.“', zh: '“肱二头肌用的力正好等于负载的重力。”', en: '"The biceps has to exert exactly as much force as the load weighs."' },
      fix: {
        de: 'Nur wenn Kraftarm und Lastarm gleich lang wären. Hier ist der Lastarm 8-mal so lang, also zieht der Muskel mit dem 8-Fachen: 392 N für eine Last, die nur 49 N wiegt.',
        zh: '只有两个力臂一样长才成立。这里阻力臂是动力臂的 8 倍，所以肌肉要用 8 倍的力：负载只重 49 N，肌肉却要用 392 N。',
        en: 'Only if effort arm and load arm were equally long. Here the load arm is 8 times as long, so the muscle pulls with 8 times the force: 392 N for a load that weighs only 49 N.'
      }
    },
    {
      claim: { de: '„Ein Hebel spart immer Kraft.“', zh: '“杠杆总是省力的。”', en: '"A lever always saves force."' },
      fix: {
        de: 'Ein Hebel tauscht Kraft gegen Weg. Der Unterarm hat einen langen Lastarm: Er kostet Kraft und gewinnt dafür Weg und Geschwindigkeit der Hand.',
        zh: '杠杆是用力换距离。前臂的阻力臂很长：它费力，但换来手的距离和速度。',
        en: 'A lever trades force for distance. The forearm has a long load arm: it costs force and in return gains distance and speed of the hand.'
      }
    },
    {
      claim: { de: '„Ein weiter vorn ansetzender Bizeps ist in jeder Hinsicht besser.“', zh: '“附着点更靠前的肱二头肌在各方面都更好。”', en: '"A biceps attaching further forward is better in every respect."' },
      fix: {
        de: 'Er braucht weniger Kraft (285 N statt 392 N), aber die Hand bewegt sich bei gleicher Muskelverkürzung weniger weit. Man gewinnt das eine und verliert das andere.',
        zh: '它需要的力更小（285 N 而不是 392 N），但肌肉缩短同样长度时，手移动得更少。得到一样，就失去另一样。',
        en: 'It needs less force (285 N instead of 392 N), but for the same shortening of the muscle the hand moves less far. You win one thing and lose the other.'
      }
    },
    {
      claim: { de: '„Der Drehpunkt ist die Hand, weil dort die Last hängt.“', zh: '“支点是手，因为负载挂在那里。”', en: '"The pivot is the hand, because the load hangs there."' },
      fix: {
        de: 'Der Drehpunkt ist der Ellenbogen. Kraft (Muskel) und Last (Hand) greifen beide auf derselben Seite davon an – darum ein einseitiger Hebel.',
        zh: '支点是肘关节。力（肌肉）和负载（手）都作用在它的同一侧——所以是单侧杠杆。',
        en: 'The pivot is the elbow. Force (muscle) and load (hand) both act on the same side of it – hence a one-sided lever.'
      }
    }
  ],
  life: {
    de: `**Tragen:** Wer schwere Dinge nah am Körper trägt, hält die Hebelarme kurz und schont Muskeln und Rücken. Mit gestrecktem Arm vom Körper weg ist der Lastarm zur Schulter länger – es wird anstrengender.

**Technik:** Auch ein Bagger-Arm hat kurze Kraftarme am Zylinder und lange Lastarme an der Schaufel. Der Zylinder braucht großen Druck, die Schaufel schwingt weit.

Im nächsten Experiment geht es um das Wellrad, die Brunnenkurbel: Dort wirkt das Hebelgesetz am Kreis.`,
    zh: `**搬运：** 把重物贴近身体搬，力臂就短，肌肉和背部都能少受累。手臂伸直、远离身体时，到肩部的阻力臂变长——就更费力。

**技术：** 挖掘机的臂也是这样：油缸处动力臂短，铲斗处阻力臂长。油缸需要很大的压力，铲斗则摆动幅度大。

下一个实验是轮轴，也就是井上的辘轳：在那里，杠杆原理作用在圆周上。`,
    en: `**Carrying:** if you carry heavy things close to the body, you keep the lever arms short and spare muscles and back. With an outstretched arm away from the body the load arm to the shoulder is longer – it gets harder.

**Technology:** an excavator arm is similar: short effort arms at the cylinder, long load arms at the bucket. The cylinder needs great pressure, the bucket swings far.

The next experiment is about the wheel and axle, the well crank: there the law of the lever works on a circle.`
  },
  quiz: [
    {
      q: { de: 'Der Unterarm ist waagerecht, der Bizeps setzt bei d = 4 cm an, die Last (3 kg) ist 32 cm vom Ellenbogen entfernt (g = 9,81 N/kg). Wie groß ist die Muskelkraft?', zh: '前臂水平，肱二头肌附着在 d = 4 cm 处，负载（3 kg）离肘关节 32 cm（g = 9.81 N/kg）。肌肉力多大？', en: 'The forearm is horizontal, the biceps attaches at d = 4 cm, the load (3 kg) is 32 cm from the elbow (g = 9.81 N/kg). How large is the muscle force?' },
      options: [
        { de: 'etwa 235 N', zh: '约 235 N', en: 'about 235 N' },
        { de: 'etwa 29 N', zh: '约 29 N', en: 'about 29 N' },
        { de: 'etwa 94 N', zh: '约 94 N', en: 'about 94 N' },
        { de: 'etwa 470 N', zh: '约 470 N', en: 'about 470 N' }
      ],
      answer: 0,
      explain: { de: 'F_G = 3 kg · 9,81 N/kg = 29,43 N, mal 32 / 4 = 8 ergibt 235,4 N. 29 N wäre nur die Last selbst.', zh: 'F_G = 3 kg · 9.81 N/kg = 29.43 N，乘以 32 / 4 = 8 得 235.4 N。29 N 只是负载自己的重力。', en: 'F_G = 3 kg · 9.81 N/kg = 29.43 N, times 32 / 4 = 8 gives 235.4 N. 29 N would be just the load itself.' }
    },
    {
      q: { de: 'Dieselbe 5-kg-Hantel, Lastarm 32 cm. Der Ansatz liegt bei d = 8 cm statt 4 cm. Wie ändert sich die Muskelkraft?', zh: '同样的 5 kg 哑铃，阻力臂 32 cm。附着点在 d = 8 cm，而不是 4 cm。肌肉力怎么变？', en: 'The same 5 kg dumbbell, load arm 32 cm. The attachment is at d = 8 cm instead of 4 cm. How does the muscle force change?' },
      options: [
        { de: 'Sie halbiert sich auf etwa 196 N.', zh: '减半，约 196 N。', en: 'It halves to about 196 N.' },
        { de: 'Sie verdoppelt sich auf etwa 785 N.', zh: '加倍，约 785 N。', en: 'It doubles to about 785 N.' },
        { de: 'Sie bleibt bei etwa 392 N.', zh: '不变，仍约 392 N。', en: 'It stays at about 392 N.' },
        { de: 'Sie sinkt auf etwa 49 N.', zh: '降到约 49 N。', en: 'It drops to about 49 N.' }
      ],
      answer: 0,
      explain: { de: 'F_M ist umgekehrt proportional zu d: doppeltes d, halbe Kraft. 49,05 N · 32 / 8 = 196,2 N. 49 N gäbe es erst bei d = 32 cm.', zh: 'F_M 与 d 成反比：d 加倍，力减半。49.05 N · 32 / 8 = 196.2 N。只有 d = 32 cm 时才是 49 N。', en: 'F_M is inversely proportional to d: double d, half the force. 49.05 N · 32 / 8 = 196.2 N. 49 N would need d = 32 cm.' }
    },
    {
      q: { de: 'Der Bizeps (Ansatz bei 4 cm) verkürzt sich um 2 cm. Wie weit bewegt sich die Hand bei 32 cm Lastarm ungefähr (kleiner Winkel, vereinfacht)?', zh: '肱二头肌（附着点在 4 cm 处）缩短 2 cm。阻力臂 32 cm 时，手大约移动多远（小角度，简化）？', en: 'The biceps (attachment at 4 cm) shortens by 2 cm. About how far does the hand move with a 32 cm load arm (small angle, simplified)?' },
      options: [
        { de: 'etwa 16 cm', zh: '约 16 cm', en: 'about 16 cm' },
        { de: 'etwa 2 cm', zh: '约 2 cm', en: 'about 2 cm' },
        { de: 'etwa 4 cm', zh: '约 4 cm', en: 'about 4 cm' },
        { de: 'etwa 0,25 cm', zh: '约 0.25 cm', en: 'about 0.25 cm' }
      ],
      answer: 0,
      explain: { de: 'Die Wege verhalten sich wie die Hebelarme: 32 / 4 = 8, also 8 · 2 cm = 16 cm. Die Hand legt mehr Weg zurück als der Ansatz.', zh: '路程之比等于力臂之比：32 / 4 = 8，所以 8 · 2 cm = 16 cm。手走的路程比附着点多。', en: 'The distances are in the ratio of the lever arms: 32 / 4 = 8, so 8 · 2 cm = 16 cm. The hand covers more distance than the attachment.' }
    }
  ],
  ledger: [
    { v: 32, calc: () => 32, note: 'load arm in cm (sim constant)' },
    { v: 8, calc: () => 32 / 4, note: 'arm ratio d=4' },
    { v: 19.6, calc: () => 2 * 9.81, approx: true, note: 'weight 2 kg (1 decimal)' },
    { v: 157.0, calc: () => 2 * 9.81 * 32 / 4, approx: true, note: 'muscle force 2 kg, d 4' },
    { v: 9.8, calc: () => 1 * 9.81, approx: true, note: 'weight 1 kg' },
    { v: 78.5, calc: () => 1 * 9.81 * 32 / 4, approx: true, note: 'muscle force 1 kg' },
    { v: 49.1, calc: () => 5 * 9.81, approx: true, note: 'weight 5 kg (1 decimal)' },
    { v: 392.4, calc: () => 5 * 9.81 * 32 / 4, approx: true, note: 'muscle force 5 kg d 4' },
    { v: 392, calc: () => 5 * 9.81 * 32 / 4, approx: true, note: '3D label, 0 decimals' },
    { v: 54.0, calc: () => 5.5 * 9.81, approx: true, note: 'weight 5.5 kg' },
    { v: 431.6, calc: () => 5.5 * 9.81 * 32 / 4, approx: true, note: 'muscle force 5.5 kg' },
    { v: 432, calc: () => 5.5 * 9.81 * 32 / 4, approx: true, note: 'same, rounded' },
    { v: 285.4, calc: () => 5 * 9.81 * 32 / 5.5, approx: true, note: 'muscle force 5 kg d 5.5' },
    { v: 285, calc: () => 5 * 9.81 * 32 / 5.5, approx: true, note: 'same, rounded' },
    { v: 5.8, calc: () => 32 / 5.5, approx: true, note: 'factor d 5.5' },
    { v: 313.9, calc: () => 5 * 9.81 * 32 / 5, approx: true, note: 'muscle force 5 kg d 5' },
    { v: 16, calc: () => 2 * 32 / 4, note: 'hand path for 2 cm shortening' },
    { v: 49.05, calc: () => 5 * 9.81, note: 'weight 5 kg exact' },
    { v: 29.43, calc: () => 3 * 9.81, note: 'weight 3 kg' },
    { v: 235.4, calc: () => 3 * 9.81 * 32 / 4, approx: true, note: 'quiz 1' },
    { v: 235, calc: () => 3 * 9.81 * 32 / 4, approx: true, note: 'quiz 1 rounded' },
    { v: 196.2, calc: () => 5 * 9.81 * 32 / 8, approx: true, note: 'quiz 2' },
    { v: 196, calc: () => 5 * 9.81 * 32 / 8, approx: true, note: 'quiz 2 rounded' },
    { v: 785, calc: () => 5 * 9.81 * 32 / 2, approx: true, note: 'quiz 2 wrong option (d=2)' },
    { v: 470, calc: () => 2 * 3 * 9.81 * 32 / 4, approx: true, note: 'quiz 1 wrong option (double)' },
    { v: 0.25, calc: () => 2 / 8, note: 'quiz 3 wrong option' },
    { v: 49, calc: () => 5 * 9.81, approx: true, note: 'weight 5 kg rounded' },
    { v: 29, calc: () => 3 * 9.81, approx: true, note: 'weight 3 kg rounded' },
    { v: 94, calc: () => 3 * 9.81 * 32 / 10, approx: true, note: 'quiz 1 wrong option (arbitrary)' }
  ]
});
