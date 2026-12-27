/* M-C05 · Arbeit, Energie, Leistung / 功、能量与功率 / Work, energy and power */
Lab.lesson({
  id: 'M-C05',
  requires: ['sims/lift.js', { src: 'sims/lift3d.js', module: true }],
  sim: () => Sims.lift3d({ m: 200, way: 'direct', h: 50, level: 2 }),
  steps: [
    {
      type: 'explain',
      sim: { m: 200, way: 'direct', h: 50, level: 2, records: [], locked: ['m', 'way', 'h', 'level', 'start', 'record'] },
      text: {
        de: 'Im Alltag „arbeitet“ man auch am Schreibtisch. In der Physik verrichtet man nur dann [[arbeit]], wenn eine **Kraft** einen Körper **ein Stück weit bewegt**.\n\nEine Motorwinde zieht einen Faden über eine Rolle und hebt damit eine Last. Ein Kraftsensor an der Winde misst die Zugkraft F im Faden, eine Stoppuhr die Zeit. Wenn die Last den roten Endschalter erreicht, bleibt der Motor stehen und hält sie fest.\n\nDie Last besteht aus Massestücken zu je 100 g; ihre Gewichtskraft ist G = m · g.',
        zh: '在日常生活中，坐在书桌前也叫“工作”。但在物理学中，只有当一个**力**使物体**沿力的方向移动了一段距离**时，才做了[[arbeit]]。\n\n电动绞车通过滑轮拉动细线，把重物提起来。绞车上的力传感器测量细线中的拉力 F，秒表测量时间。重物到达红色限位开关时，电机停止并把重物停住。\n\n重物由若干个 100 g 的槽码组成；它的重力 G = m · g。',
        en: 'In everyday life you also “work” at your desk. In physics, [[arbeit]] is only done when a **force moves a body some distance**.\n\nA motor winch pulls a thread over a pulley and lifts a load with it. A force sensor at the winch measures the pulling force F in the thread, a stopwatch the time. When the load reaches the red stop switch, the motor stops and holds it.\n\nThe load is made of 100 g slotted weights; its weight is G = m · g.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['m', 'way', 'h', 'level'] },
      text: {
        de: 'Hebe die Last (200 g) um h = 50 cm an (Motor an) und trage die Messwerte ein.',
        zh: '把重物（200 g）提升 h = 50 cm（启动电机），并记录数据。',
        en: 'Lift the load (200 g) by h = 50 cm (Motor on) and record the values.'
      },
      goal: s => s.records.some(r => r.m === 200 && r.way === 'direct' && r.h === 50),
      done: {
        de: 'Die Zugkraft ist so groß wie die Gewichtskraft: **F = G = 1,96 N**. Die Winde hat den Faden um **s = 0,50 m** aufgewickelt. Das Produkt F · s = 0,98 N · m ist im Diagramm die Fläche des Rechtecks.',
        zh: '拉力等于重力：**F = G = 1.96 N**。绞车收进了 **s = 0.50 m** 的细线。乘积 F · s = 0.98 N · m，就是图中长方形的面积。',
        en: 'The pulling force is as large as the weight: **F = G = 1.96 N**. The winch has wound in **s = 0.50 m** of thread. The product F · s = 0.98 N · m is the area of the rectangle in the graph.'
      }
    },
    {
      type: 'predict',
      sim: { way: 'loose', locked: ['m', 'way', 'h', 'level', 'start', 'record'] },
      text: {
        de: 'Jetzt hängt die Last an einer [[lose_rolle|losen Rolle]]. Die Kraft halbiert sich, dafür muss die Winde doppelt so viel Faden aufwickeln. Was gilt für das Produkt F · s?',
        zh: '现在重物挂在[[lose_rolle]]上。拉力减半，但绞车要收进两倍长的细线。乘积 F · s 会怎样？',
        en: 'Now the load hangs on a [[lose_rolle]]. The force is halved, but the winch has to wind in twice as much thread. What about the product F · s?'
      },
      options: [
        { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Es wird halb so groß.', zh: '变成一半。', en: 'It becomes half as large.' },
        { de: 'Es wird doppelt so groß.', zh: '变成两倍。', en: 'It becomes twice as large.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['m', 'way', 'h', 'level'] },
      text: {
        de: 'Hebe dieselbe Last mit der losen Rolle wieder um 50 cm an und trage die Werte ein.',
        zh: '用动滑轮再把同一重物提升 50 cm，并记录数据。',
        en: 'Lift the same load by 50 cm again with the movable pulley and record the values.'
      },
      goal: s => s.records.some(r => r.m === 200 && r.way === 'loose' && r.h === 50),
      done: {
        de: 'F = 0,98 N, aber s = 1,00 m. Das Produkt ist wieder **F · s = 0,98 N · m** – im Diagramm ein flaches, breites Rechteck mit derselben Fläche. Das ist die [[goldene_regel]]: Was man an Kraft spart, muss man an Weg zusetzen.',
        zh: 'F = 0.98 N，但 s = 1.00 m。乘积仍然是 **F · s = 0.98 N · m**——图中是一个又扁又宽、面积相同的长方形。这就是[[goldene_regel]]：省了力，就要多走距离。',
        en: 'F = 0.98 N, but s = 1.00 m. The product is again **F · s = 0.98 N · m** – in the graph a flat, wide rectangle with the same area. That is the [[goldene_regel]]: what you save in force you have to add in distance.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['start', 'record'] },
      text: {
        de: 'Dieses Produkt, das gleich bleibt, ist die physikalische [[arbeit]]:\n\n<span class="formula">W = F · s</span>\n\n(Kraft und Weg in dieselbe Richtung.) Die Einheit ist **1 N · m = 1 J** ([[joule]]).\n\nBeim Heben ist die Kraft gleich der Gewichtskraft, der Weg gleich der Höhe. Die [[hubarbeit]] ist deshalb\n\n<span class="formula">W = G · h = m · g · h</span>\n\nBeispiel: Hebst du eine Schultasche mit 5 kg um 1 m an, verrichtest du W = 5 kg · 9,81 N/kg · 1 m ≈ 49 J. Trägst du sie danach waagerecht über den Flur, verrichtest du dabei keine Hubarbeit – die Kraft wirkt nach oben, der Weg geht zur Seite.',
        zh: '这个保持不变的乘积就是物理学中的[[arbeit]]：\n\n<span class="formula">W = F · s</span>\n\n（力和距离在同一方向上。）单位是 **1 N · m = 1 J**（[[joule]]）。\n\n提升物体时，拉力等于重力，距离等于高度。所以[[hubarbeit]]是\n\n<span class="formula">W = G · h = m · g · h</span>\n\n例子：把 5 kg 的书包提高 1 m，做的功 W = 5 kg × 9.81 N/kg × 1 m ≈ 49 J。之后提着它在走廊里水平走，你并没有对它做提升的功——力向上，而移动的方向是水平的。',
        en: 'This product that stays the same is the physical [[arbeit]]:\n\n<span class="formula">W = F · s</span>\n\n(force and distance in the same direction). The unit is **1 N · m = 1 J** ([[joule]]).\n\nWhen lifting, the force equals the weight and the distance equals the height. So the [[hubarbeit]] is\n\n<span class="formula">W = G · h = m · g · h</span>\n\nExample: if you lift a 5 kg school bag by 1 m, you do W = 5 kg · 9.81 N/kg · 1 m ≈ 49 J. If you then carry it horizontally along the corridor, you do no lifting work – the force points up, the motion goes sideways.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['level'] },
      text: {
        de: 'Hebe noch **zwei** andere Lasten oder auf andere Höhen (Masse und Hubhöhe frei wählbar) und trage die Werte ein. Vergleiche in der Tabelle W = F · s mit G · h.',
        zh: '再提升**两次**，换别的重物或别的高度（质量和高度可以自由选择），并记录数据。比较表格中的 W = F · s 和 G · h。',
        en: 'Lift **two** more loads or to other heights (choose mass and height freely) and record the values. Compare W = F · s with G · h in the table.'
      },
      goal: s => new Set(s.records.map(r => r.m + '/' + r.h)).size >= 3,
      done: {
        de: 'Jedes Mal ist W = F · s gleich G · h (bis auf die Rundung). Doppelte Masse oder doppelte Höhe – doppelte Arbeit.',
        zh: '每次 W = F · s 都等于 G · h（只有四舍五入的差别）。质量加倍或高度加倍——功也加倍。',
        en: 'Each time W = F · s equals G · h (apart from rounding). Twice the mass or twice the height – twice the work.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Die hochgehobene Last hat etwas gespeichert: Lässt man sie wieder sinken, kann sie selbst Arbeit verrichten – zum Beispiel eine Pendeluhr antreiben. Diese Fähigkeit, Arbeit zu verrichten, heißt [[energie]] (Einheit ebenfalls J).\n\nDie Last oben hat [[lageenergie]]:\n\n<span class="formula">E<sub>pot</sub> = m · g · h</span>\n\nDie Hubarbeit des Motors steckt jetzt als Lageenergie in der Last. Der Motor selbst hat dafür elektrische Energie umgewandelt.\n\nWeitere Energieformen: [[bewegungsenergie]] (ein fahrender Wagen), Spannenergie (eine gespannte Feder), [[innere_energie]], elektrische und chemische Energie (Batterie, Nahrung).',
        zh: '被提起的重物储存了一些东西：让它再降下来时，它自己就能做功——例如带动摆钟。这种做功的本领叫做[[energie]]（单位也是 J）。\n\n位于高处的重物具有[[lageenergie]]：\n\n<span class="formula">E<sub>pot</sub> = m · g · h</span>\n\n电机做的提升功现在以重力势能的形式储存在重物里。电机为此转化了电能。\n\n其他形式的能量：[[bewegungsenergie]]（运动的小车）、弹性势能（被拉伸的弹簧）、[[innere_energie]]、电能和化学能（电池、食物）。',
        en: 'The lifted load has stored something: if you let it sink again, it can do work itself – for example drive a pendulum clock. This ability to do work is called [[energie]] (also measured in J).\n\nThe load at the top has [[lageenergie]]:\n\n<span class="formula">E<sub>pot</sub> = m · g · h</span>\n\nThe motor\'s lifting work is now stored in the load as potential energy. To do this, the motor itself converted electrical energy.\n\nOther forms of energy: [[bewegungsenergie]] (a moving cart), elastic energy (a stretched spring), [[innere_energie]], electrical and chemical energy (battery, food).'
      }
    },
    {
      type: 'predict',
      sim: { m: 200, way: 'direct', h: 50, level: 3, locked: ['m', 'way', 'h', 'level', 'start', 'record'] },
      text: {
        de: 'Die Winde läuft auf Stufe 3 doppelt so schnell wie auf Stufe 2. Sie hebt wieder 200 g um 50 cm. Was ändert sich?',
        zh: '绞车在第 3 挡时的速度是第 2 挡的两倍。它再次把 200 g 提升 50 cm。有什么变化？',
        en: 'On setting 3 the winch runs twice as fast as on setting 2. It again lifts 200 g by 50 cm. What changes?'
      },
      options: [
        { de: 'Die Arbeit bleibt gleich, sie ist aber in der halben Zeit verrichtet.', zh: '功不变，但只用了一半的时间。', en: 'The work stays the same, but it is done in half the time.' },
        { de: 'Die Arbeit verdoppelt sich.', zh: '功变成两倍。', en: 'The work doubles.' },
        { de: 'Die Arbeit halbiert sich.', zh: '功变成一半。', en: 'The work halves.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { m: 200, way: 'direct', h: 50, locked: ['m', 'way', 'h'] },
      text: {
        de: 'Hebe 200 g um 50 cm auf **Stufe 1** und auf **Stufe 3** und trage beide Messungen ein. Sieh dir die letzte Zeile der Tabelle an.',
        zh: '分别用**第 1 挡**和**第 3 挡**把 200 g 提升 50 cm，记录两次的数据。看看表格的最后一行。',
        en: 'Lift 200 g by 50 cm on **setting 1** and on **setting 3** and record both. Look at the last row of the table.'
      },
      goal: s => [1, 3].every(l => s.records.some(r => r.m === 200 && r.way === 'direct' && r.h === 50 && r.level === l)),
      done: {
        de: 'Beide Male W = 0,98 J. Auf Stufe 1 dauert es 5,00 s, auf Stufe 3 nur 1,25 s. Der schnellere Motor hat die **größere Leistung**: 0,784 W statt 0,196 W – das Vierfache.',
        zh: '两次都是 W = 0.98 J。第 1 挡用了 5.00 s，第 3 挡只用了 1.25 s。更快的电机**功率更大**：0.784 W，而不是 0.196 W——是四倍。',
        en: 'Both times W = 0.98 J. On setting 1 it takes 5.00 s, on setting 3 only 1.25 s. The faster motor has the **greater power**: 0.784 W instead of 0.196 W – four times as much.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Die [[leistung]] gibt an, wie schnell Arbeit verrichtet wird:\n\n<span class="formula">P = W / t</span>\n\nEinheit: **1 J/s = 1 W** ([[watt]]).\n\nBeispiel: Du (50 kg) läufst in 6 s eine Treppe 3 m hoch. W = 50 kg · 9,81 N/kg · 3 m ≈ 1470 J, P ≈ 1470 J / 6 s ≈ 245 W. Ein Mensch schafft auf Dauer etwa 100 W, ein Auto leistet rund 100 kW. Die alte Einheit „PS“ ist etwa 735 W.\n\nUmgekehrt: Wer die Leistung kennt, kann die Energie berechnen: W = P · t. Darum misst der Stromzähler in Kilowattstunden (1 kWh = 3 600 000 J).',
        zh: '[[leistung]]表示做功的快慢：\n\n<span class="formula">P = W / t</span>\n\n单位：**1 J/s = 1 W**（[[watt]]）。\n\n例子：你（50 kg）用 6 s 跑上 3 m 高的楼梯。W = 50 kg × 9.81 N/kg × 3 m ≈ 1470 J，P ≈ 1470 J ÷ 6 s ≈ 245 W。人长时间能保持的功率约为 100 W，一辆汽车约 100 kW。旧单位“马力”约为 735 W。\n\n反过来，知道功率就能算出能量：W = P · t。所以电能表用千瓦时计量（1 kWh = 3 600 000 J）。',
        en: 'The [[leistung]] tells how quickly work is done:\n\n<span class="formula">P = W / t</span>\n\nUnit: **1 J/s = 1 W** ([[watt]]).\n\nExample: you (50 kg) run up a 3 m high staircase in 6 s. W = 50 kg · 9.81 N/kg · 3 m ≈ 1470 J, P ≈ 1470 J / 6 s ≈ 245 W. A person can keep up about 100 W for a long time, a car delivers around 100 kW. The old unit “horsepower” is about 735 W.\n\nThe other way round: if you know the power you can work out the energy: W = P · t. That is why the electricity meter counts kilowatt hours (1 kWh = 3,600,000 J).'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[arbeit]]: **W = F · s** (Kraft längs des Weges), Einheit 1 J = 1 N · m.</li><li>[[hubarbeit]]: **W = G · h = m · g · h**. Mit einer losen Rolle braucht man die halbe Kraft, aber den doppelten Weg – die Arbeit bleibt gleich.</li><li>[[energie]] ist die Fähigkeit, Arbeit zu verrichten. Eine angehobene Last hat [[lageenergie]] E<sub>pot</sub> = m · g · h.</li><li>[[leistung]]: **P = W / t**, Einheit 1 W = 1 J/s.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[arbeit]]：**W = F · s**（沿力的方向移动的距离），单位 1 J = 1 N · m。</li><li>[[hubarbeit]]：**W = G · h = m · g · h**。用动滑轮只需一半的力，但要拉两倍的距离——功不变。</li><li>[[energie]]是做功的本领。被提起的重物具有[[lageenergie]] E<sub>pot</sub> = m · g · h。</li><li>[[leistung]]：**P = W / t**，单位 1 W = 1 J/s。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[arbeit]]: **W = F · s** (force along the path), unit 1 J = 1 N · m.</li><li>[[hubarbeit]]: **W = G · h = m · g · h**. With a movable pulley you need half the force but twice the distance – the work stays the same.</li><li>[[energie]] is the ability to do work. A lifted load has [[lageenergie]] E<sub>pot</sub> = m · g · h.</li><li>[[leistung]]: **P = W / t**, unit 1 W = 1 J/s.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Du schiebst eine Kiste mit 50 N über 4 m. Welche Arbeit verrichtest du?', zh: '你用 50 N 的力把箱子推动 4 m。你做了多少功？', en: 'You push a box with 50 N over 4 m. How much work do you do?' },
          options: [{ de: '200 J', zh: '200 J', en: '200 J' }, { de: '12,5 J', zh: '12.5 J', en: '12.5 J' }, { de: '54 J', zh: '54 J', en: '54 J' }],
          answer: 0,
          explain: { de: 'W = F · s = 50 N · 4 m = 200 J (Kraft in Wegrichtung).', zh: 'W = F · s = 50 N × 4 m = 200 J（力沿运动方向）。', en: 'W = F · s = 50 N × 4 m = 200 J (force along the direction of motion).' }
        },
        {
          q: { de: 'Ein Körper mit 2 kg wird 1,5 m hoch gehoben. Wie groß ist die Hubarbeit (g = 9,81 N/kg)?', zh: '把 2 kg 的物体提高 1.5 m。提升做的功是多少（g = 9.81 N/kg）？', en: 'A 2 kg body is lifted by 1.5 m. How much lifting work is done (g = 9.81 N/kg)?' },
          options: [{ de: 'etwa 29 J', zh: '约 29 J', en: 'about 29 J' }, { de: '3 J', zh: '3 J', en: '3 J' }, { de: 'etwa 300 J', zh: '约 300 J', en: 'about 300 J' }],
          answer: 0,
          explain: { de: 'W = m · g · h = 2 kg · 9,81 N/kg · 1,5 m ≈ 29 J.', zh: 'W = m · g · h = 2 kg × 9.81 N/kg × 1.5 m ≈ 29 J。', en: 'W = m · g · h = 2 kg × 9.81 N/kg × 1.5 m ≈ 29 J.' }
        },
        {
          q: { de: 'Zwei gleich schwere Kinder laufen dieselbe Treppe hoch, eines doppelt so schnell. Was stimmt?', zh: '两个体重相同的孩子跑上同一段楼梯，其中一个快一倍。哪种说法正确？', en: 'Two children of the same weight run up the same stairs, one twice as fast. What is true?' },
          options: [{ de: 'Beide verrichten dieselbe Arbeit, das schnellere hat die doppelte Leistung.', zh: '两人做的功相同，快的那个功率是两倍。', en: 'Both do the same work; the faster one has twice the power.' }, { de: 'Das schnellere verrichtet die doppelte Arbeit.', zh: '快的那个做的功是两倍。', en: 'The faster one does twice the work.' }, { de: 'Beide haben dieselbe Leistung.', zh: '两人的功率相同。', en: 'Both have the same power.' }],
          answer: 0,
          explain: { de: 'Die Hubarbeit G · h ist für beide gleich. Leistung ist Arbeit pro Zeit, P = W / t: Wer in der halben Zeit oben ist, hat die doppelte Leistung.', zh: '两人所做的功 G · h 相同。功率是单位时间内做的功，P = W / t：用一半时间到达楼上的人，功率是另一个人的两倍。', en: 'The lifting work G · h is the same for both. Power is work per time, P = W / t: whoever gets to the top in half the time has double the power.' }
        },
        {
          q: { de: 'Ein Motor hat die Leistung 500 W. Welche Arbeit verrichtet er in 1 Minute?', zh: '一台电机的功率是 500 W。它 1 分钟做多少功？', en: 'A motor has a power of 500 W. How much work does it do in 1 minute?' },
          options: [{ de: '30 000 J', zh: '30 000 J', en: '30,000 J' }, { de: '500 J', zh: '500 J', en: '500 J' }, { de: '8,3 J', zh: '8.3 J', en: '8.3 J' }],
          answer: 0,
          explain: { de: 'W = P · t = 500 W · 60 s = 30 000 J.', zh: 'W = P · t = 500 W × 60 s = 30 000 J。', en: 'W = P · t = 500 W × 60 s = 30 000 J.' }
        }
      ]
    }
  ]
});
