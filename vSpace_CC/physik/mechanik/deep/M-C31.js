/* M-C31 · Wissen: Treffen auf der Rundbahn */
Lab.deep({
  id: 'M-C31',
  lead: {
    de: 'Wer Treffpunkte sucht, muss nicht zwei Bewegungen verfolgen, sondern nur eine: die des einen Läufers aus der Sicht des anderen.',
    zh: '找相遇点，不必同时跟踪两个运动，只要看一个：从一个人的角度看另一个人怎样动。',
    en: 'If you look for meeting points, you do not have to follow two motions but only one: that of one runner as seen by the other.'
  },
  seen: {
    de: 'Runde 400 m, A mit 5 m/s, B mit 3 m/s, gemeinsamer Start.\n\n<table><tr><th>Richtung</th><th>erstes Treffen</th><th>Ort</th></tr><tr><td>entgegengesetzt</td><td>50 s</td><td>250 m</td></tr><tr><td>gleich</td><td>200 s</td><td>200 m</td></tr></table>\n\nLaufen beide in dieselbe Richtung, sind sie nach 400 s zum ersten Mal wieder zusammen an der Startlinie: A nach 5 Runden, B nach 3 Runden.',
    zh: '一圈 400 m，A 的速度 5 m/s，B 的速度 3 m/s，同时同地出发。\n\n<table><tr><th>方向</th><th>第一次相遇</th><th>地点</th></tr><tr><td>相反</td><td>50 s</td><td>250 m</td></tr><tr><td>相同</td><td>200 s</td><td>200 m</td></tr></table>\n\n同向时，400 s 后两人第一次重新同时回到起跑线：A 跑了 5 圈，B 跑了 3 圈。',
    en: 'Lap 400 m, A at 5 m/s, B at 3 m/s, common start.\n\n<table><tr><th>direction</th><th>first meeting</th><th>place</th></tr><tr><td>opposite</td><td>50 s</td><td>250 m</td></tr><tr><td>same</td><td>200 s</td><td>200 m</td></tr></table>\n\nIf both run in the same direction, they are together at the starting line again for the first time after 400 s: A after 5 laps, B after 3 laps.'
  },
  why: {
    de: '**Was sieht Läufer B?** Setz dich in Gedanken auf seine Schulter. Für dich steht B still, und die Bahn zieht unter dir vorbei. Läuft A dir entgegen, kommt A mit 5 + 3 = 8 m/s auf dich zu. Läuft A in dieselbe Richtung, entfernt sich A nur mit 5 − 3 = 2 m/s. Diese Größe heißt **Relativgeschwindigkeit**. Aus zwei Bewegungen ist eine geworden.\n\n**Warum ist der Weg zwischen zwei Treffen immer eine Runde?** Direkt nach einem Treffen sind beide am selben Ort. Der Abstand entlang der Bahn beträgt null, in der anderen Richtung gemessen aber eine ganze Runde. Laufen sie auseinander, schließt sich diese Runde langsam. Beim nächsten Treffen ist sie aufgebraucht. Genauso beim Überholen: Der Schnellere sieht den Langsameren von hinten wieder vor sich, eine ganze Runde voraus.\n\n**Warum dauert das Überholen so viel länger?** Der Weg ist derselbe, 400 m. Aber die Relativgeschwindigkeit ist nur 2 statt 8 m/s, ein Viertel. Also dauert es viermal so lange: 200 s statt 50 s. Werden beide fast gleich schnell, wird der Unterschied winzig und die Zeit riesig. Deshalb dauert ein Überholvorgang auf der Autobahn manchmal ewig.\n\n**Wo treffen sie sich?** Rechne den Weg eines Läufers aus und ziehe volle Runden ab. A hat nach 200 s genau 1000 m geschafft. Zwei Runden sind 800 m, es bleiben 200 m. Zur Probe dasselbe mit B: 600 m minus eine Runde sind ebenfalls 200 m. Stimmen beide Orte überein, ist die Rechnung richtig.\n\n**Wann treffen sie sich an der Startlinie?** Das ist eine strengere Frage. Jetzt müssen **beide** eine ganze Zahl von Runden geschafft haben. A braucht 80 s pro Runde. B braucht 133 ⅓ s. Gesucht ist die erste Zeit, in der beides aufgeht. Fünf Runden von A und drei Runden von B dauern gleich lang, nämlich 400 s. Die Zahlen 5 und 3 sind genau das Verhältnis der Geschwindigkeiten. Lässt sich dieses Verhältnis kürzen, treffen sie sich früher am Start: Bei 5 m/s und 2,5 m/s ist es 2 : 1, und es dauert nur zwei Runden von A.\n\n**Und wenn sie nicht am selben Ort starten?** Dann ist nur der erste Weg anders. Steht B beim Start 100 m vor A und laufen beide in dieselbe Richtung, muss A zuerst 100 m aufholen. Das dauert 100 : 2 = 50 s. Ab dann gilt wieder: alle 200 s ein Treffen.\n\n**Was zeigt das Diagramm?** Jeder Läufer ist eine Gerade. Ihre Steigung ist die Geschwindigkeit, bei B in Gegenrichtung fällt sie. Am oberen Rand springt sie nach unten, weil 400 m und 0 m derselbe Ort sind. Jeder **Schnittpunkt** ist ein Treffen. Eine schnelle Skizze zeigt dir also schon, wie viele Treffen es gibt, bevor du rechnest.\n\n**Wie gut ist das Modell?** Echte Läufer starten langsam und werden müde. Auf einer echten Bahn ist die Außenbahn außerdem länger: Bei Bahnen von 1,22 m Breite kommen pro Bahn gut 7 m dazu. Deshalb sind die Startplätze beim 400-m-Lauf versetzt. In der Aufgabe rechnen wir mit gleichmäßigem Tempo auf derselben Linie. Schreibe diese Annahme dazu.',
    zh: '**B 看到了什么？** 想象自己坐在 B 的肩上。对你来说 B 不动，跑道从脚下掠过。如果 A 迎面跑来，A 就以 5 + 3 = 8 m/s 靠近你。如果 A 同向跑，A 只以 5 − 3 = 2 m/s 远离你。这个量叫做**相对速度**。两个运动变成了一个。\n\n**为什么两次相遇之间的路程总是一圈？** 刚相遇时，两人在同一个地方。沿跑道的距离是零，但朝另一个方向量，就是整整一圈。他们背向跑开，这一圈就慢慢缩短，下次相遇时正好用完。超越也一样：快的人超过以后，慢的人又在他前方一整圈的地方。\n\n**为什么追上要花这么多时间？** 路程相同，都是 400 m。但相对速度只有 2 m/s，而不是 8 m/s，是四分之一。所以时间是四倍：200 s，而不是 50 s。两人速度越接近，差就越小，时间就越长。所以高速公路上有时超一辆车要很久。\n\n**在哪里相遇？** 算出一个人的路程，再减去整圈。200 s 后，A 正好跑了 1000 m。两圈是 800 m，剩下 200 m。再用 B 检验：600 m 减去一圈，也是 200 m。两个位置一致，计算就对了。\n\n**什么时候在起跑线相遇？** 这个问题更严格。现在**两个人**都必须跑了整数圈。A 每圈 80 s，B 每圈 133 ⅓ s。要找第一个两边都是整数圈的时间。A 的五圈和 B 的三圈用时相同，都是 400 s。5 和 3 正是速度之比。如果这个比能约分，就会更早在起点相遇：5 m/s 和 2.5 m/s 的比是 2 : 1，A 只要跑两圈。\n\n**如果不在同一个地方出发呢？** 那么只有第一段路不同。如果出发时 B 在 A 前面 100 m，两人同向跑，A 先要追上 100 m，用时 100 ÷ 2 = 50 s。之后又是每 200 s 相遇一次。\n\n**图像说明了什么？** 每个人是一条直线，斜率就是速度。B 反向跑时，直线下降。到了上边缘就跳到下面，因为 400 m 和 0 m 是同一个地方。每个**交点**就是一次相遇。所以在计算之前，一张草图就能告诉你有几次相遇。\n\n**模型有多准？** 真实的跑步者起跑时慢，后来会累。真正的跑道，外道还更长：道宽 1.22 m 时，每往外一道多 7 m 多。所以 400 m 赛跑的起点是错开的。题目里，我们假设两人匀速，并且沿同一条线跑。把这个假设写进解答里。',
    en: '**What does runner B see?** Imagine sitting on B’s shoulder. For you B stands still, and the track moves past below you. If A runs towards you, A approaches at 5 + 3 = 8 m/s. If A runs in the same direction, A moves away at only 5 − 3 = 2 m/s. This quantity is called **relative velocity**. Two motions have become one.\n\n**Why is the distance between two meetings always one lap?** Right after a meeting both are at the same place. The distance along the track is zero, but measured in the other direction it is a whole lap. If they run apart, this lap slowly closes. At the next meeting it is used up. It is the same with overtaking: the faster one sees the slower one ahead again, a whole lap in front.\n\n**Why does overtaking take so much longer?** The distance is the same, 400 m. But the relative velocity is only 2 instead of 8 m/s, a quarter. So it takes four times as long: 200 s instead of 50 s. If both become almost equally fast, the difference gets tiny and the time huge. That is why overtaking on the motorway sometimes takes forever.\n\n**Where do they meet?** Work out the distance of one runner and take away full laps. After 200 s A has covered exactly 1000 m. Two laps are 800 m, 200 m are left. As a check do the same with B: 600 m minus one lap is also 200 m. If both places agree, the calculation is right.\n\n**When do they meet at the starting line?** That is a stricter question. Now **both** must have done a whole number of laps. A needs 80 s per lap. B needs 133 ⅓ s. We look for the first time that fits both. Five laps of A and three laps of B take equally long, namely 400 s. The numbers 5 and 3 are exactly the ratio of the speeds. If this ratio can be reduced, they meet at the start sooner: with 5 m/s and 2.5 m/s it is 2 : 1, and it takes only two laps of A.\n\n**And if they do not start at the same place?** Then only the first distance is different. If B stands 100 m in front of A at the start and both run in the same direction, A must first catch up 100 m. That takes 100 : 2 = 50 s. From then on it is again one meeting every 200 s.\n\n**What does the diagram show?** Each runner is a straight line. Its slope is the speed; for B in the opposite direction it falls. At the upper edge it jumps down, because 400 m and 0 m are the same place. Every **intersection** is a meeting. So a quick sketch already shows you how many meetings there are before you calculate.\n\n**How good is the model?** Real runners start slowly and get tired. On a real track the outer lane is also longer: with lanes 1.22 m wide, each lane adds a good 7 m. That is why the starting places in the 400 m race are staggered. In the task we calculate with a steady pace on the same line. Write this assumption down.'
  },
  formula: {
    intro: { de: 'Zeit zwischen zwei Treffen:', zh: '两次相遇之间的时间：', en: 'Time between two meetings:' },
    eq: 'T = U / (v₁ + v₂)     T = U / (v₁ − v₂)',
    read: {
      de: 'Rundenlänge geteilt durch die Summe der Geschwindigkeiten bei Gegenrichtung, durch ihre Differenz bei gleicher Richtung.',
      zh: '反向时，一圈的长度除以速度之和；同向时，除以速度之差。',
      en: 'Lap length divided by the sum of the speeds for opposite directions, by their difference for the same direction.'
    },
    symbols: [
      ['U', { de: 'Länge einer Runde in m', zh: '一圈的长度，单位 m', en: 'length of a lap in m' }],
      ['v₁, v₂', { de: 'Geschwindigkeiten in m/s, v₁ ist die größere', zh: '速度，单位 m/s，v₁ 较大', en: 'speeds in m/s, v₁ is the larger' }],
      ['T', { de: 'Zeit in s', zh: '时间，单位 s', en: 'time in s' }]
    ],
    example: { de: '400 : (5 + 3) = 50 s und 400 : (5 − 3) = 200 s.', zh: '400 ÷ (5 + 3) = 50 s，400 ÷ (5 − 3) = 200 s。', en: '400 : (5 + 3) = 50 s and 400 : (5 − 3) = 200 s.' },
    deeper: {
      de: 'Kennst du nur die Rundenzeiten T₁ und T₂, brauchst du die Länge gar nicht. In einer Sekunde schafft A den Bruchteil 1/T₁ einer Runde, B den Bruchteil 1/T₂. Bei gleicher Richtung gilt 1/T = 1/T₁ − 1/T₂. Beispiel: 60 s und 90 s geben 1/60 − 1/90 = 1/180, also alle 180 s ein Treffen. Mit derselben Formel berechnet man, wann sich zwei Planeten von der Sonne aus gesehen wieder in derselben Richtung befinden.',
      zh: '如果只知道每圈用时 T₁ 和 T₂，根本不需要圈长。一秒内，A 跑一圈的 1/T₁，B 跑 1/T₂。同向时，1/T = 1/T₁ − 1/T₂。例：60 s 和 90 s，得 1/60 − 1/90 = 1/180，也就是每 180 s 相遇一次。用同一个公式，可以算出从太阳上看，两颗行星什么时候又在同一方向。',
      en: 'If you only know the lap times T₁ and T₂, you do not need the length at all. In one second A does the fraction 1/T₁ of a lap, B the fraction 1/T₂. For the same direction 1/T = 1/T₁ − 1/T₂. Example: 60 s and 90 s give 1/60 − 1/90 = 1/180, so one meeting every 180 s. The same formula tells you when two planets are again in the same direction as seen from the Sun.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim ersten Treffen hat A eine Runde geschafft.“', zh: '“第一次相遇时，A 跑完了一圈。”', en: '“At the first meeting A has done one lap.”' },
      fix: {
        de: 'In Gegenrichtung ergeben beide Wege **zusammen** eine Runde. In gleicher Richtung hat A eine Runde **mehr** als B.',
        zh: '反向时，两人的路程**合起来**是一圈。同向时，A 比 B **多**跑一圈。',
        en: 'In opposite directions both distances **together** make one lap. In the same direction A has one lap **more** than B.'
      }
    },
    {
      claim: {
        de: '„Sie treffen sich immer an der Startlinie, weil sie dort gestartet sind.“',
        zh: '“他们总在起跑线相遇，因为是从那里出发的。”',
        en: '“They always meet at the starting line because they started there.”'
      },
      fix: {
        de: 'Der Treffpunkt wandert meist. An der Linie treffen sie sich nur, wenn beide volle Runden geschafft haben.',
        zh: '相遇点通常会移动。只有两人都跑了整数圈，才会在起跑线相遇。',
        en: 'The meeting place usually moves. They only meet at the line when both have done full laps.'
      }
    },
    {
      claim: { de: '„Man muss die Geschwindigkeiten immer addieren.“', zh: '“速度总是要相加。”', en: '“You always have to add the speeds.”' },
      fix: {
        de: 'Nur wenn sie sich aufeinander zu bewegen. Beim Einholen zählt der Unterschied.',
        zh: '只有相向运动时才相加。追赶时要看速度差。',
        en: 'Only when they move towards each other. When catching up, the difference counts.'
      }
    }
  ],
  life: {
    de: '**Uhrzeiger:** Der große Zeiger schafft eine Runde in 60 Minuten, der kleine in 720 Minuten. Der große überholt den kleinen alle 65 5/11 Minuten, in 12 Stunden also 11-mal.\n\n**Formel 1:** Schnelle Wagen überrunden langsame. Aus den Rundenzeiten sagt das Team voraus, in welcher Runde das geschieht.\n\n**Satelliten:** Eine Raumstation umrundet die Erde in rund 90 Minuten in Drehrichtung der Erde. Weil sich die Erde mitdreht, dauert es etwas länger, bis die Station wieder über demselben Längengrad steht.\n\n**Zum Ausprobieren:** Geht zu zweit um einen runden Tisch oder ein Rondell. Zählt eure Schritte pro Minute und pro Runde. Sagt voraus, wann ihr euch trefft, und stoppt nach. Woher kommt der Unterschied zwischen Rechnung und Messung?',
    zh: '**钟表指针：** 分针 60 分钟走一圈，时针 720 分钟走一圈。分针每 65 5/11 分钟追上时针一次，所以 12 小时内追上 11 次。\n\n**一级方程式：** 快车会套圈慢车。车队根据每圈用时，能预测在第几圈发生。\n\n**卫星：** 空间站约 90 分钟绕地球一圈，方向与地球自转相同。因为地球也在转，空间站要稍久一点才能回到同一条经线上空。\n\n**动手试试：** 两个人绕圆桌或圆形花坛走。数一数每分钟走几步，每圈走几步。预测什么时候相遇，再用秒表检验。计算和测量的差别是从哪里来的？',
    en: '**Clock hands:** the big hand does a lap in 60 minutes, the small one in 720 minutes. The big one overtakes the small one every 65 5/11 minutes, so 11 times in 12 hours.\n\n**Formula 1:** fast cars lap slow ones. From the lap times the team predicts in which lap this happens.\n\n**Satellites:** a space station orbits the Earth in about 90 minutes in the direction of the Earth’s rotation. Because the Earth turns as well, it takes a little longer until the station is above the same meridian again.\n\n**Try it out:** walk in pairs around a round table or a flower bed. Count your steps per minute and per lap. Predict when you will meet and check with a stopwatch. Where does the difference between calculation and measurement come from?'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Spielzeugautos fahren auf einem Ring von 12 m in dieselbe Richtung, mit 0,9 m/s und 0,6 m/s. Sie starten gemeinsam. Wann überholt das schnelle das langsame zum ersten Mal?',
        zh: '两辆玩具车在 12 m 的环形轨道上同向行驶，速度 0.9 m/s 和 0.6 m/s，同时同地出发。快车什么时候第一次追上慢车？',
        en: 'Two toy cars drive in the same direction on a ring of 12 m, at 0.9 m/s and 0.6 m/s. They start together. When does the fast one overtake the slow one for the first time?'
      },
      options: [{ de: 'nach 8 s', zh: '8 s 后', en: 'after 8 s' }, { de: 'nach 20 s', zh: '20 s 后', en: 'after 20 s' }, { de: 'nach 40 s', zh: '40 s 后', en: 'after 40 s' }],
      answer: 2,
      explain: { de: '12 : 0,3 = 40. Bei Gegenverkehr wären es 8 s.', zh: '12 ÷ 0.3 = 40。如果是反向，就是 8 s。', en: '12 : 0.3 = 40. In opposite directions it would be 8 s.' }
    },
    {
      q: {
        de: 'Die Geschwindigkeiten verhalten sich wie 7 : 4. Beide starten gemeinsam. Wie viele Runden hat der Schnellere, wenn beide zum ersten Mal wieder zugleich an der Startlinie sind?',
        zh: '两人的速度之比是 7 : 4，同时同地出发。当两人第一次重新同时回到起跑线时，快的那位跑了几圈？',
        en: 'The speeds are in the ratio 7 : 4. Both start together. How many laps has the faster one done when both are at the starting line together again for the first time?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '7', zh: '7', en: '7' }, { de: '28', zh: '28', en: '28' }],
      answer: 1,
      explain: {
        de: 'Der Langsamere hat dann genau 4 Runden. Weniger geht nicht, denn 7 : 4 lässt sich nicht kürzen.',
        zh: '这时慢的那位正好跑了 4 圈。不能更少，因为 7 : 4 不能约分。',
        en: 'The slower one has then done exactly 4 laps. Fewer is not possible, because 7 : 4 cannot be reduced.'
      }
    },
    {
      q: {
        de: 'A und B laufen aufeinander zu und treffen sich alle 40 s. Nun laufen beide doppelt so schnell. Wie oft treffen sie sich dann?',
        zh: 'A 和 B 反向跑，每 40 s 相遇一次。现在两人的速度都加倍。多久相遇一次？',
        en: 'A and B run in opposite directions and meet every 40 s. Now both run twice as fast. How often do they meet then?'
      },
      options: [{ de: 'alle 20 s', zh: '每 20 s', en: 'every 20 s' }, { de: 'alle 40 s', zh: '每 40 s', en: 'every 40 s' }, { de: 'alle 80 s', zh: '每 80 s', en: 'every 80 s' }],
      answer: 0,
      explain: { de: 'Auch die Summe der Geschwindigkeiten verdoppelt sich.', zh: '速度之和也加倍。', en: 'The sum of the speeds doubles too.' }
    }
  ],
  ledger: [
    { v: 50, calc: () => 400 / 8, note: 's' },
    { v: 200, calc: () => 400 / 2, note: 's' },
    { v: 250, calc: () => 5 * 50, note: 'm' },
    { v: 1000, calc: () => 5 * 200, note: 'm' },
    { v: 600, calc: () => 3 * 200, note: 'm' },
    { v: 80, calc: () => 400 / 5, note: 's' },
    { v: 800, calc: () => 2 * 400, note: 'm' },
    { v: 180, calc: () => 1 / (1 / 60 - 1 / 90), note: 's' },
    { v: 11, calc: () => 720 / (720 / 11), note: 'times' },
    { v: 7, calc: () => Math.floor(2 * Math.PI * 1.22), note: 'm per lane' },
    { v: 40, calc: () => 12 / 0.3, note: 's' },
    { v: 8, calc: () => 12 / 1.5, note: 's' },
    { v: 720, calc: () => 12 * 60, note: 'min' },
    { v: 2.5, calc: () => 5 / 2, note: 'm/s' }
  ]
});
