/* M-C41 · Wissen: Geschwindigkeiten addieren: schnellster Weg, kürzester Weg, kleinste Abdrift */
Lab.deep({
  id: 'M-C41',
  lead: {
    de: 'Ein Boot fährt durch Wasser, das selbst fließt. Beide Bewegungen finden gleichzeitig statt und stören einander nicht. Wer das verstanden hat, kann Flüsse, Flugzeuge im Wind und Rolltreppen mit demselben Bild behandeln.',
    zh: '船在流动的水里行驶。两种运动同时发生，互不干扰。理解了这一点，河流、风中的飞机和自动扶梯就都能用同一幅图来处理。',
    en: 'A boat moves through water that flows itself. Both motions happen at the same time and do not disturb each other. Once you have understood this, you can treat rivers, aeroplanes in the wind and escalators with the same picture.'
  },
  seen: {
    de: '<table><tr><th>Boot / Strömung</th><th>Bug stromaufwärts</th><th>Zeit für 60 m</th><th>Abdrift</th></tr><tr><td>5 / 2,5 m/s</td><td>0°</td><td>12 s</td><td>30 m</td></tr><tr><td>5 / 2,5 m/s</td><td>30°</td><td>13,9 s</td><td>0 m</td></tr><tr><td>2,5 / 5 m/s</td><td>0°</td><td>24 s</td><td>120 m</td></tr><tr><td>2,5 / 5 m/s</td><td>30°</td><td>27,7 s</td><td>103,9 m</td></tr></table>',
    zh: '<table><tr><th>船速 / 水流</th><th>船头上偏</th><th>过 60 m 的时间</th><th>漂移</th></tr><tr><td>5 / 2.5 m/s</td><td>0°</td><td>12 s</td><td>30 m</td></tr><tr><td>5 / 2.5 m/s</td><td>30°</td><td>13.9 s</td><td>0 m</td></tr><tr><td>2.5 / 5 m/s</td><td>0°</td><td>24 s</td><td>120 m</td></tr><tr><td>2.5 / 5 m/s</td><td>30°</td><td>27.7 s</td><td>103.9 m</td></tr></table>',
    en: '<table><tr><th>boat / current</th><th>bow upstream</th><th>time for 60 m</th><th>drift</th></tr><tr><td>5 / 2.5 m/s</td><td>0°</td><td>12 s</td><td>30 m</td></tr><tr><td>5 / 2.5 m/s</td><td>30°</td><td>13.9 s</td><td>0 m</td></tr><tr><td>2.5 / 5 m/s</td><td>0°</td><td>24 s</td><td>120 m</td></tr><tr><td>2.5 / 5 m/s</td><td>30°</td><td>27.7 s</td><td>103.9 m</td></tr></table>'
  },
  why: {
    de: '**Warum ändert die Strömung die Zeit nicht, wenn der Bug quer zeigt?** Zum anderen Ufer bringt nur die Bewegung quer zum Fluss. Die Strömung zeigt längs, ihr Anteil quer ist null. Der rote Pfeil ist zwar länger, aber auch der Weg über Grund ist im selben Verhältnis länger. Beides hebt sich auf.\n\n**Warum ist das die kürzeste Zeit überhaupt?** Dreht man den Bug nach der einen oder anderen Seite, zeigt nur noch ein Teil der 5 m/s zum anderen Ufer. Nie wird es mehr als die vollen 5 m/s. Wer so schnell wie möglich hinüber will, hält den Bug also genau quer und nimmt die Abdrift in Kauf.\n\n**Warum sind es gerade 30°?** Der Anteil stromaufwärts muss 2,5 m/s betragen. Das ist die Hälfte von 5 m/s, und im rechtwinkligen Dreieck gehört zu „Gegenseite halb so lang wie die längste Seite“ der Winkel 30°. Übrig bleiben quer √(5² − 2,5²) = 4,3 m/s.\n\n**Warum gibt es für langsame Boote keinen Winkel?** Ist die Strömung stärker als das Boot, kann der Anteil stromaufwärts sie nie aufheben. Selbst mit dem Bug direkt gegen den Strom bleibt ein Rest flussabwärts. Alle roten Pfeile zeigen dann schräg nach unten.\n\n**Warum liegt die kleinste Abdrift beim rechten Winkel?** Zeichne die Strömung als festen Pfeil. Von seiner Spitze aus kann der Bootspfeil in jede Richtung zeigen, sein Ende liegt also auf einem Kreis mit Radius 2,5 m/s. Der rote Pfeil reicht vom Anfang der Strömung bis zu diesem Kreis. Am steilsten ist er, wenn er den Kreis gerade **berührt**. Eine Tangente steht senkrecht auf dem Radius, und der Radius ist der Bootspfeil.\n\n**Warum gleicht sich Hin und Zurück nicht aus?** Mit der Strömung spart man Zeit, gegen sie verliert man mehr. Flussabwärts dauern 60 m bei 7,5 m/s nur 8 s, flussaufwärts bei 2,5 m/s aber 24 s. Die mittlere Geschwindigkeit ist nicht das Mittel von 7,5 und 2,5, denn für das langsame Stück braucht man dreimal so lange.\n\n**Warum rechnet man manchmal besser im Wasser mit?** Wer auf einem Floß mittreibt, sieht das Wasser ruhen. Für ihn fährt das Boot einfach 5 m/s, gleich in welche Richtung. Viele Aufgaben werden so kurz: Man wechselt auf das Floß, rechnet dort und kehrt am Ende zum Ufer zurück.\n\n**Was vereinfacht unser Modell?** In einem echten Fluss ist das Wasser in der Mitte schneller als am Rand. Außerdem braucht ein Boot Zeit, um sein Tempo zu erreichen. In Aufgaben steht deshalb oft „überall gleich schnell“.\n\n**Musterlösung: die verlorene Mütze.** „Ein Ruderboot fährt flussaufwärts an einer Brücke vorbei. Genau dort fällt eine Mütze ins Wasser und treibt mit der Strömung. Nach 10 Minuten bemerkt es die Mannschaft, wendet sofort und rudert mit gleicher Kraft zurück. 1,2 km unterhalb der Brücke holt sie die Mütze ein. Wie schnell ist die Strömung? Wir rechnen im Bezugssystem des Wassers. Dort ruht die Mütze, und das Boot fährt hin und zurück gleich schnell. Es entfernt sich 10 Minuten lang, also dauert auch der Rückweg 10 Minuten. Insgesamt treibt die Mütze 20 Minuten und legt dabei 1,2 km zurück. Die Strömung ist 1,2 km : 20 min = 3,6 km/h = 1 m/s.“\n\nDie Geschwindigkeit des Bootes wird nicht gebraucht. Wer vom Ufer aus rechnet, findet dasselbe, braucht aber zwei Unbekannte.',
    zh: '**为什么船头正对岸时，水流不改变时间？** 只有横向运动才能把船带到对岸。水流沿着河，横向分量为零。红箭头虽然更长，但相对河岸的路程也按同样的比例变长，两者抵消。\n\n**为什么这是最短的时间？** 船头向任何一边偏转，5 m/s 中就只有一部分指向对岸，永远不会超过整个 5 m/s。所以想最快过河，就让船头正对岸，并接受漂移。\n\n**为什么恰好是 30°？** 逆流的分量要等于 2.5 m/s，是 5 m/s 的一半。在直角三角形中，对边是斜边的一半，角就是 30°。横向剩下 √(5² − 2.5²) = 4.3 m/s。\n\n**为什么慢船找不到合适的角度？** 如果水流比船快，逆流分量永远抵消不了水流。即使船头正对上游，仍会向下游漂。这时所有的红箭头都斜向下游。\n\n**为什么漂移最小时是直角？** 把水流画成固定的箭头。从它的尖端出发，船的箭头可以指向任何方向，所以它的末端在半径为 2.5 m/s 的圆上。红箭头从水流的起点到这个圆。它恰好与圆**相切**时最陡。切线垂直于半径，而半径就是船的箭头。\n\n**为什么一去一回不能抵消？** 顺流省时间，逆流损失得更多。顺流 7.5 m/s，60 m 只要 8 s；逆流 2.5 m/s，却要 24 s。平均速度不是 7.5 和 2.5 的平均数，因为慢的那段要花三倍的时间。\n\n**为什么有时跟着水一起看更好算？** 坐在随水漂流的木筏上的人，看到水是静止的。对他来说，船无论朝哪个方向都是 5 m/s。许多题因此变得很短：换到木筏上算，最后再回到岸上。\n\n**我们的模型简化了什么？** 真实的河流中间比岸边流得快，船也需要时间加速。所以题目里常写“各处流速相同”。\n\n**标准解答：掉落的帽子。** “一艘划艇逆流经过一座桥，一顶帽子正好在这里掉进水里，随水漂流。10 分钟后船员发现了，立刻掉头，用同样的力气划回去，在桥下游 1.2 km 处追上帽子。水流多快？在随水运动的参考系中计算。帽子在那里静止，船往返速度相同。船离开了 10 分钟，所以返回也要 10 分钟。帽子一共漂了 20 分钟，走了 1.2 km。水流是 1.2 km ÷ 20 min = 3.6 km/h = 1 m/s。”\n\n不需要知道船速。从岸上计算也能得到同样的结果，但要用两个未知数。',
    en: '**Why does the current not change the time when the bow points straight across?** Only motion across the river brings you to the other bank. The current points along, its part across is zero. The red arrow is longer, but the way over ground is longer in the same ratio. Both cancel.\n\n**Why is this the shortest time of all?** If you turn the bow to one side or the other, only a part of the 5 m/s points to the other bank. It never becomes more than the full 5 m/s. So if you want to get across as fast as possible, you keep the bow straight across and accept the drift.\n\n**Why is it just 30°?** The part upstream must be 2.5 m/s. That is half of 5 m/s, and in a right-angled triangle “opposite side half as long as the longest side” belongs to the angle 30°. Across √(5² − 2.5²) = 4.3 m/s remain.\n\n**Why is there no angle for slow boats?** If the current is stronger than the boat, the part upstream can never cancel it. Even with the bow straight against the current some motion downstream remains. All red arrows then point downstream at a slant.\n\n**Why is the smallest drift at the right angle?** Draw the current as a fixed arrow. From its tip the boat arrow can point in any direction, so its end lies on a circle with the radius 2.5 m/s. The red arrow reaches from the start of the current to this circle. It is steepest when it just **touches** the circle. A tangent is perpendicular to the radius, and the radius is the boat arrow.\n\n**Why do there and back not cancel out?** With the current you save time, against it you lose more. Downstream 60 m at 7.5 m/s take only 8 s, but upstream at 2.5 m/s they take 24 s. The average speed is not the mean of 7.5 and 2.5, because you need three times as long for the slow part.\n\n**Why is it sometimes better to move with the water?** Anyone drifting along on a raft sees the water at rest. For them the boat simply moves at 5 m/s, whatever its direction. Many problems become short in this way: you change to the raft, calculate there and return to the bank at the end.\n\n**What does our model simplify?** In a real river the water in the middle is faster than at the edge. Besides, a boat needs time to reach its speed. That is why problems often say “equally fast everywhere”.\n\n**Model solution: the lost cap.** “A rowing boat passes a bridge going upstream. Exactly there a cap falls into the water and drifts with the current. After 10 minutes the crew notices, turns at once and rows back with the same effort. 1.2 km below the bridge it catches up with the cap. How fast is the current? We calculate in the reference frame of the water. There the cap is at rest, and the boat is equally fast there and back. It moves away for 10 minutes, so the way back takes 10 minutes too. Altogether the cap drifts for 20 minutes and covers 1.2 km. The current is 1.2 km : 20 min = 3.6 km/h = 1 m/s.”\n\nThe speed of the boat is not needed. If you calculate from the bank, you find the same but need two unknowns.'
  },
  formula: {
    intro: {
      de: 'Der Fluss hat die Breite b, der Bug ist um den Winkel α stromaufwärts gedreht:',
      zh: '河宽为 b，船头向上游偏转角 α：',
      en: 'The river has the width b, the bow is turned upstream by the angle α:'
    },
    eq: 't = b / (v · cos α),   d = (c − v · sin α) · t',
    read: {
      de: 'Quer zählt nur der Anteil des Bootes, längs die Strömung minus Gegenanteil.',
      zh: '横向只看船速的横向分量，沿河是水流减去逆流分量。',
      en: 'Across only the boat’s part counts, along the river the current minus the counter part.'
    },
    symbols: [
      ['v', { de: 'Tempo des Bootes im Wasser in m/s', zh: '船相对水的速度，m/s', en: 'speed of the boat through the water in m/s' }],
      ['c', { de: 'Tempo der Strömung in m/s', zh: '水流速度，m/s', en: 'speed of the current in m/s' }],
      ['t', { de: 'Dauer der Überfahrt in s', zh: '过河时间，s', en: 'duration of the crossing in s' }],
      ['d', { de: 'Abdrift flussabwärts in m', zh: '向下游的漂移，m', en: 'drift downstream in m' }]
    ],
    example: {
      de: 'v = 5 m/s, c = 2,5 m/s, b = 60 m, α = 0: t = 12 s und d = 30 m.',
      zh: 'v = 5 m/s，c = 2.5 m/s，b = 60 m，α = 0：t = 12 s，d = 30 m。',
      en: 'v = 5 m/s, c = 2.5 m/s, b = 60 m, α = 0: t = 12 s and d = 30 m.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit Strömung ist das Boot schneller, also früher drüben.“', zh: '“有水流时船更快，所以更早到对岸。”', en: '“With a current the boat is faster, so it is across sooner.”' },
      fix: {
        de: 'Es ist über Grund schneller, aber der zusätzliche Anteil zeigt am Ufer entlang.',
        zh: '它相对河岸更快，但多出来的部分是沿着河岸的。',
        en: 'It is faster over ground, but the extra part points along the bank.'
      }
    },
    {
      claim: { de: '„Die Geschwindigkeiten addieren sich: 5 + 2,5 = 7,5 m/s.“', zh: '“速度相加：5 + 2.5 = 7.5 m/s。”', en: '“The speeds add up: 5 + 2.5 = 7.5 m/s.”' },
      fix: {
        de: 'Nur wenn beide in dieselbe Richtung zeigen. Im rechten Winkel sind es √(5² + 2,5²) = 5,6 m/s.',
        zh: '只有方向相同时才行。互相垂直时是 √(5² + 2.5²) = 5.6 m/s。',
        en: 'Only if both point in the same direction. At a right angle it is √(5² + 2.5²) = 5.6 m/s.'
      }
    },
    {
      claim: { de: '„Bei 30° fährt das Boot schräg über den Fluss.“', zh: '“30° 时船斜着过河。”', en: '“At 30° the boat crosses the river at a slant.”' },
      fix: {
        de: 'Es **zeigt** schräg, bewegt sich aber genau quer. Blickrichtung und Bewegungsrichtung sind verschieden.',
        zh: '它**朝向**是斜的，运动方向却正对岸。朝向和运动方向是两回事。',
        en: 'It **points** at a slant but moves straight across. Heading and direction of motion are different.'
      }
    }
  ],
  life: {
    de: '**Landen bei Seitenwind:** Flugzeuge fliegen mit schräg gestellter Nase auf die Bahn zu. Der Pilot wählt den Vorhaltewinkel genau wie du beim Boot.\n\n**Fähren am Seil:** Manche Flussfähren haben keinen Motor. Sie hängen an einem langen Seil und stellen sich schräg, die Strömung drückt sie hinüber.\n\n**Flugzeiten:** Ein Rundflug bei gleichmäßigem Wind dauert immer länger als bei Windstille, gleich woher der Wind kommt.\n\n**Aufgabe zum Weiterdenken:** Auf einer Rolltreppe nach oben braucht jemand im Stehen 40 s. Auf der stehenden Treppe dauert das Hinaufgehen 60 s. Wie lange dauert es, auf der laufenden Treppe zu gehen? Überlege, welcher Teil der Strecke in einer Sekunde geschafft wird.',
    zh: '**侧风着陆：** 飞机斜着机头飞向跑道。飞行员选择偏航角，就像你调船头一样。\n\n**缆绳渡船：** 有些渡船没有发动机，它们系在一条长缆绳上，把船身摆斜，由水流推到对岸。\n\n**飞行时间：** 在稳定的风中往返一圈，总比无风时更久，不论风从哪里来。\n\n**思考题：** 站在上行的自动扶梯上要 40 s。扶梯停着时，走上去要 60 s。在运行的扶梯上走，要多久？想一想每秒完成了全程的几分之几。',
    en: '**Landing in a crosswind:** aeroplanes approach the runway with the nose at an angle. The pilot chooses the correction angle just as you do with the boat.\n\n**Ferries on a rope:** some river ferries have no engine. They hang on a long rope and turn at an angle, and the current pushes them across.\n\n**Flight times:** a round trip in a steady wind always takes longer than in still air, wherever the wind comes from.\n\n**A problem to think about:** standing on an escalator going up, someone needs 40 s. Walking up the escalator while it is stopped takes 60 s. How long does it take to walk on the moving escalator? Think about which part of the distance is covered in one second.'
  },
  quiz: [
    {
      q: {
        de: 'Boot 13 m/s, Strömung 5 m/s, das Boot fährt genau quer über Grund. Wie schnell kommt es dem anderen Ufer näher?',
        zh: '船速 13 m/s，水流 5 m/s，船相对河岸正对岸行驶。它以多快的速度接近对岸？',
        en: 'Boat 13 m/s, current 5 m/s, the boat moves straight across over ground. How fast does it approach the other bank?'
      },
      options: [{ de: '12 m/s', zh: '12 m/s', en: '12 m/s' }, { de: '13 m/s', zh: '13 m/s', en: '13 m/s' }, { de: '8 m/s', zh: '8 m/s', en: '8 m/s' }],
      answer: 0,
      explain: { de: '√(13² − 5²) = √144 = 12.', zh: '√(13² − 5²) = √144 = 12。', en: '√(13² − 5²) = √144 = 12.' }
    },
    {
      q: {
        de: 'Du willst so **schnell** wie möglich ans andere Ufer. Wohin zeigt der Bug?',
        zh: '你想**尽快**到对岸。船头朝哪里？',
        en: 'You want to reach the other bank as **fast** as possible. Where does the bow point?'
      },
      options: [
        { de: 'schräg stromaufwärts', zh: '斜向上游', en: 'at an angle upstream' },
        { de: 'genau quer', zh: '正对岸', en: 'straight across' },
        { de: 'schräg flussabwärts', zh: '斜向下游', en: 'at an angle downstream' }
      ],
      answer: 1,
      explain: { de: 'Nur dann zeigt das volle Bootstempo zum anderen Ufer.', zh: '只有这样，全部船速才指向对岸。', en: 'Only then does the full speed of the boat point to the other bank.' }
    },
    {
      q: {
        de: 'Zwei Schwimmende starten gleichzeitig am selben Ufer, gleich schnell im Wasser, beide mit Blick genau quer. Eine Person schwimmt im See, eine im gleich breiten Fluss. Wer ist zuerst drüben?',
        zh: '两个人同时从岸边出发，相对水的速度相同，都正对岸游。一个在湖里，一个在同样宽的河里。谁先到对岸？',
        en: 'Two swimmers start at the same time from the bank, equally fast through the water, both facing straight across. One swims in a lake, one in a river of the same width. Who is across first?'
      },
      options: [
        { de: 'die Person im See', zh: '湖里的人', en: 'the person in the lake' },
        { de: 'die Person im Fluss', zh: '河里的人', en: 'the person in the river' },
        { de: 'beide gleichzeitig', zh: '同时', en: 'both at the same time' }
      ],
      answer: 2,
      explain: {
        de: 'Die Strömung wirkt nur längs und ändert die Zeit nicht.',
        zh: '水流只在沿河方向起作用，不改变时间。',
        en: 'The current only acts along the river and does not change the time.'
      }
    }
  ],
  ledger: [
    { v: 12, calc: () => 60 / 5, note: '' },
    { v: 30, calc: () => 2.5 * 12, note: '' },
    { v: 13.9, calc: () => 60 / (5 * Math.cos(Math.PI / 6)), note: '' },
    { v: 4.3, calc: () => Math.sqrt(25 - 6.25), note: '' },
    { v: 24, calc: () => 60 / 2.5, note: '' },
    { v: 120, calc: () => 5 * 24, note: '' },
    { v: 27.7, calc: () => 60 / (2.5 * Math.cos(Math.PI / 6)), note: '' },
    { v: 103.9, calc: () => 60 * Math.sqrt(3), note: '' },
    { v: 7.5, calc: () => 5 + 2.5, note: '' },
    { v: 8, calc: () => 60 / 7.5, note: '' },
    { v: 5.6, calc: () => Math.sqrt(25 + 6.25), note: '' },
    { v: 3.6, calc: () => 1.2 / (20 / 60), note: '' },
    { v: 1, calc: () => 1200 / 1200, note: '' },
    { v: 144, calc: () => 169 - 25, note: '' }
  ]
});
