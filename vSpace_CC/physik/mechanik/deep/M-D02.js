/* M-D02 · Wissen: Die Kreisbewegung / 圆周运动 / Circular motion */
Lab.deep({
  id: 'M-D02',
  lead: {
    de: 'Wer sich auf einer Kreisbahn bewegt, ändert ständig seine Bewegungsrichtung – auch wenn der Betrag der Geschwindigkeit gleich bleibt. Dafür braucht es eine Kraft, die immer zum Mittelpunkt zeigt: die [[zentripetalkraft]]. Für eine Masse m im Abstand r von der Achse gilt **F = m · ω² · r = m · v² / r**.',
    zh: '沿圆周运动的物体，即使速度的大小不变，运动方向也在不断改变。这需要一个始终指向圆心的力：[[zentripetalkraft]]。质量为 m、离转轴距离为 r 的物体，所需的力为 **F = m · ω² · r = m · v² / r**。',
    en: 'Anything moving on a circle changes its direction of motion all the time – even if the magnitude of its velocity stays the same. That takes a force that always points to the centre: the [[zentripetalkraft]]. For a mass m at distance r from the axis, **F = m · ω² · r = m · v² / r**.'
  },
  seen: {
    de: `Auf dem Drehteller saß der Läufer (m = 100 g) bei r = 20 cm. Ein Faden führte vom Läufer durch die Achse zum Kraftsensor. Zuerst hast du den Faden bei laufendem Motor durchgeschnitten: Der Läufer flog **geradeaus** weiter, tangential zur Bahn – nicht nach außen. Ohne Kraft gibt es keine Kurve.

Dann hast du die Kraft bei drei Umlaufdauern gemessen (m = 100 g, r = 20 cm). Die Winkelgeschwindigkeit ω = 2π / T liefert das Programm gleich mit:

<table><tr><th>T</th><th>ω</th><th>F</th></tr><tr><td>2 s</td><td>3,14 1/s</td><td>0,20 N</td></tr><tr><td>1 s</td><td>6,28 1/s</td><td>0,79 N</td></tr><tr><td>0,5 s</td><td>12,57 1/s</td><td>3,16 N</td></tr></table>

Von T = 2 s auf T = 1 s verdoppelt sich ω, die Kraft wird aber **vierfach** so groß; von 1 s auf 0,5 s noch einmal. Im Diagramm F über ω² liegen die Punkte auf einer Geraden: **F ~ ω²**.

Danach: bei T = 1 s und halbem Radius r = 10 cm ergab sich F = 0,39 N, also halb so viel wie bei 20 cm. Mit m = 200 g (r = 20 cm) waren es F = 1,58 N, doppelt so viel wie bei 100 g. Die Bahngeschwindigkeit betrug bei r = 20 cm und T = 1 s genau v = ω · r = 1,26 m/s.`,
    zh: `转盘上的滑块（m = 100 g）距转轴 r = 20 cm。一根细线从滑块穿过转轴连到力传感器。你先在电机转动时把细线剪断：滑块沿切线方向**直线**飞出，而不是向外飞。没有力就不会拐弯。

然后你在三个周期下测量了力（m = 100 g，r = 20 cm）。角速度 ω = 2π / T 由程序直接给出：

<table><tr><th>T</th><th>ω</th><th>F</th></tr><tr><td>2 s</td><td>3.14 1/s</td><td>0.20 N</td></tr><tr><td>1 s</td><td>6.28 1/s</td><td>0.79 N</td></tr><tr><td>0.5 s</td><td>12.57 1/s</td><td>3.16 N</td></tr></table>

从 T = 2 s 到 T = 1 s，ω 加倍，而力变成**四倍**；从 1 s 到 0.5 s 又是如此。在 F 与 ω² 的图像中，各点落在一条直线上：**F ∝ ω²**。

之后：T = 1 s、半径减半为 r = 10 cm 时，F = 0.39 N，是 20 cm 时的一半。m = 200 g（r = 20 cm）时 F = 1.58 N，是 100 g 时的两倍。r = 20 cm、T = 1 s 时的线速度恰为 v = ω · r = 1.26 m/s。`,
    en: `On the turntable the slider (m = 100 g) sat at r = 20 cm. A thread ran from the slider through the axis to the force sensor. First you cut the thread with the motor running: the slider flew on **in a straight line**, tangentially – not outwards. Without a force there is no curve.

Then you measured the force at three periods (m = 100 g, r = 20 cm). The program gives the angular velocity ω = 2π / T directly:

<table><tr><th>T</th><th>ω</th><th>F</th></tr><tr><td>2 s</td><td>3.14 1/s</td><td>0.20 N</td></tr><tr><td>1 s</td><td>6.28 1/s</td><td>0.79 N</td></tr><tr><td>0.5 s</td><td>12.57 1/s</td><td>3.16 N</td></tr></table>

From T = 2 s to T = 1 s, ω doubles, but the force becomes **four times** as large; from 1 s to 0.5 s again. In the graph of F against ω² the points lie on a straight line: **F ∝ ω²**.

After that: at T = 1 s and half the radius, r = 10 cm, you got F = 0.39 N, half as much as at 20 cm. With m = 200 g (r = 20 cm) it was F = 1.58 N, twice as much as with 100 g. At r = 20 cm and T = 1 s the speed along the path was exactly v = ω · r = 1.26 m/s.`
  },
  why: {
    de: `Das [[traegheitsgesetz|Trägheitsgesetz]] sagt: Ohne Kraft bleibt die Geschwindigkeit **als Vektor** konstant – nach Betrag *und* Richtung. Beim Kreis ändert sich die Richtung ständig, also ändert sich der Geschwindigkeitsvektor, also gibt es eine Beschleunigung. Obwohl der Läufer nicht schneller wird, wird er beschleunigt.

Wohin zeigt sie? Der Geschwindigkeitsvektor zeigt immer tangential. Er dreht sich mit, und seine Spitze wandert dabei selbst auf einem Kreis. Die Änderung steht deshalb senkrecht zur Geschwindigkeit und zeigt zur Kreismitte. Nach dem zweiten newtonschen Gesetz F = m · a muss die Kraft in dieselbe Richtung zeigen: **radial nach innen**. Das war der Faden.

Wie groß ist sie? In der kurzen Zeit Δt dreht sich die Richtung um den Winkel Δφ = ω · Δt. Der Geschwindigkeitsvektor (Betrag v) ändert sich dabei um Δv ≈ v · Δφ. Also gilt a = Δv / Δt = v · ω. Mit v = ω · r folgt **a = ω² · r = v² / r**, und die Kraft ist m mal diese Beschleunigung.

Das erklärt, was du gemessen hast: Halbe Umlaufdauer bedeutet doppeltes ω, und weil ω quadratisch eingeht, vierfache Kraft. Die Masse geht linear ein. Der Radius geht bei **gleichem T (gleichem ω)** linear ein: doppelter Radius, doppelte Kraft. Bei **gleicher Bahngeschwindigkeit v** ist es umgekehrt, F = m · v² / r: doppelter Radius, halbe Kraft.

Wichtig ist die Bedingung: Das gilt für die **gleichförmige** Kreisbewegung, also bei konstantem Betrag der Bahngeschwindigkeit. Und die Zentripetalkraft ist keine zusätzliche Kraft neben dem Faden. Sie ist einfach die **Summe aller Kräfte in Richtung Mittelpunkt** – hier allein die Fadenkraft. Der Sensor zeigt sie direkt an.`,
    zh: `[[traegheitsgesetz]]说：没有力时，速度**作为矢量**保持不变——大小和方向都不变。做圆周运动时方向不断改变，所以速度矢量在变化，也就有加速度。滑块虽然没有变快，却是在加速。

加速度指向哪里？速度矢量总是沿切线方向。它跟着转动，矢量的箭头自己也在画圆。所以变化量垂直于速度，指向圆心。根据牛顿第二定律 F = m · a，力必须指向同一方向：**沿半径向内**。这就是那根细线的拉力。

有多大？在很短的时间 Δt 内，方向转过的角度是 Δφ = ω · Δt。速度矢量（大小为 v）因此改变 Δv ≈ v · Δφ。于是 a = Δv / Δt = v · ω。再用 v = ω · r，得到 **a = ω² · r = v² / r**，力就是 m 乘以这个加速度。

这就解释了你的测量结果：周期减半，ω 加倍；因为 ω 是平方关系，力变成四倍。质量是一次方关系。半径在 **T（即 ω）相同**时也是一次方关系：半径加倍，力加倍。在**线速度 v 相同**时则相反，F = m · v² / r：半径加倍，力减半。

要注意条件：这适用于**匀速**圆周运动，也就是线速度大小不变。另外，向心力不是细线之外的额外一个力。它只是指向圆心方向上**所有力的合力**——这里就只有细线的拉力。传感器直接显示的就是它。`,
    en: `The [[traegheitsgesetz|law of inertia]] says: without a force the velocity **as a vector** stays constant – in magnitude *and* direction. On a circle the direction changes all the time, so the velocity vector changes, so there is an acceleration. Although the slider does not get faster, it is accelerated.

Where does it point? The velocity vector always points along the tangent. It turns along, and its tip itself moves on a circle. So the change is perpendicular to the velocity and points to the centre of the circle. By Newton's second law F = m · a the force must point the same way: **radially inwards**. That was the thread.

How large is it? In a short time Δt the direction turns through the angle Δφ = ω · Δt. The velocity vector (magnitude v) changes by Δv ≈ v · Δφ. So a = Δv / Δt = v · ω. With v = ω · r this gives **a = ω² · r = v² / r**, and the force is m times this acceleration.

That explains what you measured: half the period means double ω, and since ω enters squared, four times the force. The mass enters linearly. At the **same T (same ω)** the radius enters linearly too: double the radius, double the force. At the **same speed v** it is the other way round, F = m · v² / r: double the radius, half the force.

The condition matters: this holds for **uniform** circular motion, i.e. constant magnitude of the speed along the path. And the centripetal force is not an extra force besides the thread. It is simply the **sum of all forces towards the centre** – here only the thread force. The sensor shows it directly.`
  },
  formula: {
    intro: {
      de: 'Aus der Beschleunigung a = ω² · r (siehe oben) und F = m · a folgt die Zentripetalkraft. Die zweite Form entsteht mit v = ω · r.',
      zh: '由加速度 a = ω² · r（见上文）和 F = m · a 得到向心力。用 v = ω · r 可写成第二种形式。',
      en: 'From the acceleration a = ω² · r (see above) and F = m · a follows the centripetal force. The second form comes from v = ω · r.'
    },
    eq: 'F = m · ω² · r = m · v² / r',
    read: {
      de: 'F gleich m mal ω Quadrat mal r, gleich m mal v Quadrat durch r. Dabei ist ω = 2π / T und v = ω · r = 2π · r / T.',
      zh: 'F 等于 m 乘 ω 的平方乘 r，等于 m 乘 v 的平方除以 r。其中 ω = 2π / T，v = ω · r = 2π · r / T。',
      en: 'F equals m times omega squared times r, equals m times v squared over r. Here ω = 2π / T and v = ω · r = 2π · r / T.'
    },
    symbols: [
      ['F', { de: 'Zentripetalkraft in Newton (N), zeigt zum Mittelpunkt', zh: '向心力，单位牛顿（N），指向圆心', en: 'centripetal force in newtons (N), points to the centre' }],
      ['m', { de: 'Masse in Kilogramm (kg)', zh: '质量，单位千克（kg）', en: 'mass in kilograms (kg)' }],
      ['ω', { de: 'Winkelgeschwindigkeit in 1/s (Bogenmaß: eine Umdrehung = 2π)', zh: '角速度，单位 1/s（弧度制：一圈 = 2π）', en: 'angular velocity in 1/s (radians: one turn = 2π)' }],
      ['v', { de: 'Bahngeschwindigkeit in m/s', zh: '线速度，单位 m/s', en: 'speed along the path in m/s' }],
      ['r', { de: 'Radius der Kreisbahn in Metern (m)', zh: '圆周半径，单位米（m）', en: 'radius of the circle in metres (m)' }]
    ],
    example: {
      de: `Läufer mit m = 100 g = 0,1 kg, r = 20 cm = 0,2 m, T = 1 s.

Über ω: ω = 2π / 1 s = 6,28 1/s, also F = 0,1 kg · (6,28 1/s)² · 0,2 m = **0,79 N** – der Sensorwert.

Über v: v = ω · r = 6,28 1/s · 0,2 m = 1,26 m/s, also F = 0,1 kg · (1,26 m/s)² / 0,2 m = **0,79 N**. Beide Wege stimmen überein.

Wichtig: m in kg und r in m einsetzen, sonst stimmt die Einheit Newton nicht.`,
      zh: `滑块 m = 100 g = 0.1 kg，r = 20 cm = 0.2 m，T = 1 s。

用 ω：ω = 2π / 1 s = 6.28 1/s，所以 F = 0.1 kg · (6.28 1/s)² · 0.2 m = **0.79 N**——就是传感器的读数。

用 v：v = ω · r = 6.28 1/s · 0.2 m = 1.26 m/s，所以 F = 0.1 kg · (1.26 m/s)² / 0.2 m = **0.79 N**。两种算法结果一致。

注意：要代入以 kg 为单位的 m 和以 m 为单位的 r，否则单位就不是牛顿。`,
      en: `Slider with m = 100 g = 0.1 kg, r = 20 cm = 0.2 m, T = 1 s.

Via ω: ω = 2π / 1 s = 6.28 1/s, so F = 0.1 kg · (6.28 1/s)² · 0.2 m = **0.79 N** – the sensor value.

Via v: v = ω · r = 6.28 1/s · 0.2 m = 1.26 m/s, so F = 0.1 kg · (1.26 m/s)² / 0.2 m = **0.79 N**. Both ways agree.

Important: put in m in kg and r in m, or the unit is not newtons.`
    },
    deeper: {
      de: 'Warum Bogenmaß? Der Winkel im Bogenmaß ist Bogenlänge geteilt durch Radius, φ = s / r. Eine volle Runde hat den Bogen 2π · r, also φ = 2π. Nur so wird die Bahngeschwindigkeit zu v = ω · r, ohne Umrechnungsfaktor. Auch die Näherung Δv ≈ v · Δφ stimmt nur im Bogenmaß: Ein Kreisbogen mit kleinem Winkel Δφ und Radius v ist fast eine Gerade der Länge v · Δφ.',
      zh: '为什么用弧度制？弧度制下的角度等于弧长除以半径，φ = s / r。整圈的弧长是 2π · r，所以 φ = 2π。只有这样，线速度才是 v = ω · r，不需要换算因子。近似 Δv ≈ v · Δφ 也只在弧度制下成立：半径为 v、角度为 Δφ（很小）的圆弧几乎就是长度为 v · Δφ 的线段。',
      en: 'Why radians? An angle in radians is arc length divided by radius, φ = s / r. A full turn has the arc 2π · r, so φ = 2π. Only then is the speed along the path v = ω · r, with no conversion factor. The approximation Δv ≈ v · Δφ also holds only in radians: a circular arc of radius v and small angle Δφ is almost a straight line of length v · Δφ.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Schleudern wirkt eine Kraft nach außen, die den Läufer wegzieht.“', zh: '“旋转时有一个向外的力把滑块拉走。”', en: '"When spinning, a force outwards pulls the slider away."' },
      fix: {
        de: 'Der Versuch zeigt das Gegenteil: Nach dem Schnitt fliegt der Läufer tangential geradeaus, nicht nach außen. Im ruhenden Bezugssystem (von oben gesehen) wirkt nur die Fadenkraft nach innen. Das „Wegdrücken“, das du spürst, ist die Trägheit des eigenen Körpers, der geradeaus weiter will. Nur wer sich mitdreht (mitdrehendes Bezugssystem), beschreibt das mit einer **Scheinkraft**, der „Fliehkraft“; sie ist keine Wechselwirkung mit einem anderen Körper und kommt im ruhenden System nicht vor.',
        zh: '实验显示的正相反：剪断后滑块沿切线直线飞出，不是向外。在静止参考系中（从上方看），只有细线向内的拉力在起作用。你感到的“被甩出去”，其实是自己身体的惯性——它想沿直线继续前进。只有随转盘一起转动的人（旋转参考系）才会用一个**惯性力**——“离心力”——来描述这种感觉；它不是与其他物体的相互作用，在静止参考系中并不存在。',
        en: 'The experiment shows the opposite: after the cut the slider flies on tangentially, not outwards. In the resting frame (seen from above) only the thread force acts, inwards. The "push outwards" you feel is the inertia of your own body, which wants to go straight on. Only someone who turns along (the rotating frame) describes this with a **pseudo-force**, the "centrifugal force"; it is not an interaction with another body and does not appear in the resting frame.'
      }
    },
    {
      claim: { de: '„Die Geschwindigkeit ist konstant, also wirkt keine Kraft.“', zh: '“速度不变，所以没有力在作用。”', en: '"The speed is constant, so no force acts."' },
      fix: {
        de: 'Konstant ist nur der **Betrag** der Geschwindigkeit. Die Richtung ändert sich, also ändert sich der Geschwindigkeitsvektor, und das heißt Beschleunigung a = v² / r. Dafür ist eine Kraft nötig.',
        zh: '不变的只是速度的**大小**。方向在变，所以速度矢量在变，也就有加速度 a = v² / r。这就需要力。',
        en: 'Only the **magnitude** of the velocity is constant. The direction changes, so the velocity vector changes, and that means acceleration a = v² / r. That needs a force.'
      }
    },
    {
      claim: { de: '„Doppelte Geschwindigkeit heißt doppelte Kraft.“', zh: '“速度加倍，力也加倍。”', en: '"Double the speed means double the force."' },
      fix: {
        de: 'Bei gleichem Radius geht v (oder ω) im **Quadrat** ein: F = m · v² / r. Doppeltes v gibt vierfache Kraft – du hast es mit T = 2 s, 1 s, 0,5 s gesehen. Linear sind dagegen m und (bei festem ω) r.',
        zh: '半径相同时，v（或 ω）是**平方**关系：F = m · v² / r。v 加倍，力变成四倍——你在 T = 2 s、1 s、0.5 s 的测量中已经看到。质量 m 和（ω 不变时的）半径 r 才是一次方关系。',
        en: 'At the same radius v (or ω) enters **squared**: F = m · v² / r. Double v gives four times the force – you saw it with T = 2 s, 1 s, 0.5 s. Linear are m and (at fixed ω) r.'
      }
    },
    {
      claim: { de: '„Die Zentripetalkraft ist eine eigene Kraftart, die zusätzlich zur Fadenkraft eingezeichnet wird.“', zh: '“向心力是一种独立的力，要在细线拉力之外另外画出来。”', en: '"The centripetal force is a kind of force of its own, drawn in addition to the thread force."' },
      fix: {
        de: 'Der Name beschreibt nur die **Aufgabe** der Kraft: zum Mittelpunkt zu zeigen. Sie wird von einer echten Kraft geliefert – Fadenkraft, Haftreibung, Gravitation. Zeichnest du beide, zählst du dieselbe Kraft doppelt.',
        zh: '这个名称只说明这个力的**作用**：指向圆心。它由真实的力提供——细线拉力、静摩擦力、引力。如果两个都画，就把同一个力算了两次。',
        en: 'The name only describes the **job** of the force: pointing to the centre. It is supplied by a real force – thread force, static friction, gravity. Draw both and you count the same force twice.'
      }
    }
  ],
  life: {
    de: `**Auto in der Kurve:** Auf ebener Straße liefert die Haftreibung der Reifen die Zentripetalkraft. Wegen F ~ v² braucht ein doppelt so schnelles Auto in derselben Kurve die vierfache Kraft; reicht die Haftreibung nicht (Glatteis, Nässe), fährt es tangential geradeaus.

**Wäscheschleuder:** Die Trommel drückt die Wäsche nach innen auf die Kreisbahn. Die Wassertropfen werden nicht gehalten und fliegen durch die Löcher tangential davon.

**Zentrifuge:** In einem Labor drehen Röhrchen mit sehr hoher Drehzahl. Teilchen, die dichter sind als die Flüssigkeit, folgen der Kreisbahn nicht mit und wandern nach außen zum Röhrchenboden. Weil die nötige Kraft so groß ist, geschieht das viel schneller als im ruhenden Röhrchen – etwa bei Blutzellen im Blutplasma.

**Himmelskörper:** Beim Mond liefert die Gravitation der Erde die Zentripetalkraft.

Wenn zwei Körper zusammenstoßen, geht es nicht um Kreise, sondern darum, was bei der Bewegung insgesamt erhalten bleibt – das ist das Thema der nächsten Lektion „Impuls und Stöße“.`,
    zh: `**转弯的汽车：** 在平坦的路面上，轮胎的静摩擦力提供向心力。因为 F ∝ v²，速度加倍的汽车在同一弯道上需要四倍的力；如果静摩擦力不够（结冰、路湿），汽车就沿切线直线冲出去。

**甩干机：** 滚筒把衣物向内压在圆周上。水滴没有被拉住，就从小孔中沿切线飞出。

**离心机：** 在实验室里，试管以很高的转速旋转。密度比液体大的颗粒无法随液体一起沿圆周运动，会向外移向试管底部。由于所需的力很大，这比在静止试管中快得多——例如血浆中的血细胞。

**天体：** 对月球来说，地球的引力提供向心力。

两个物体碰撞时，问题不再是圆周，而是整个运动中什么量保持不变——这就是下一课“动量与碰撞”的主题。`,
    en: `**Car in a bend:** on a level road the static friction of the tyres provides the centripetal force. Because F ∝ v², a car twice as fast in the same bend needs four times the force; if the friction is not enough (black ice, wet road) it goes straight on, tangentially.

**Spin dryer:** the drum pushes the laundry inwards onto the circle. The water drops are not held and fly off tangentially through the holes.

**Centrifuge:** in a laboratory, tubes spin at very high rates. Particles denser than the liquid cannot follow the circle with it and move outwards to the bottom of the tube. Because the force needed is so large, this happens much faster than in a tube at rest – blood cells in blood plasma, for example.

**Celestial bodies:** for the Moon, the Earth's gravity provides the centripetal force.

When two bodies collide, circles are not the point; what matters is what stays conserved in the motion overall – that is the topic of the next lesson, "Momentum and collisions".`
  },
  quiz: [
    {
      q: { de: 'Ein Auto (m = 800 kg) fährt mit gleichbleibendem Tempo v = 15 m/s auf einer Kreisbahn mit r = 45 m. Wie groß ist die Zentripetalkraft?', zh: '一辆汽车（m = 800 kg）以不变的速度 v = 15 m/s 沿半径 r = 45 m 的圆周行驶。向心力多大？', en: 'A car (m = 800 kg) drives at constant speed v = 15 m/s on a circle of radius r = 45 m. How large is the centripetal force?' },
      options: [
        { de: '4000 N', zh: '4000 N', en: '4000 N' },
        { de: '12 000 N', zh: '12 000 N', en: '12,000 N' },
        { de: '8000 N', zh: '8000 N', en: '8000 N' }
      ],
      answer: 0,
      explain: { de: 'F = m · v² / r = 800 kg · (15 m/s)² / 45 m = 800 · 225 / 45 N = 4000 N. 12 000 N ergäbe sich, wenn man m · v rechnet, ohne das Quadrat und ohne durch r zu teilen.', zh: 'F = m · v² / r = 800 kg · (15 m/s)² / 45 m = 800 · 225 / 45 N = 4000 N。若只算 m · v，既不平方也不除以 r，就会得到 12 000 N。', en: 'F = m · v² / r = 800 kg · (15 m/s)² / 45 m = 800 · 225 / 45 N = 4000 N. 12,000 N comes from computing m · v with no square and no division by r.' }
    },
    {
      q: { de: 'Ein Rotor braucht für eine Umdrehung T = 0,25 s. Welche Winkelgeschwindigkeit hat er (in 1/s, gerundet)?', zh: '一个转子转一圈需要 T = 0.25 s。它的角速度是多少（单位 1/s，取近似值）？', en: 'A rotor takes T = 0.25 s for one turn. What is its angular velocity (in 1/s, rounded)?' },
      options: [
        { de: '25,1 1/s', zh: '25.1 1/s', en: '25.1 1/s' },
        { de: '4,0 1/s', zh: '4.0 1/s', en: '4.0 1/s' },
        { de: '1,57 1/s', zh: '1.57 1/s', en: '1.57 1/s' }
      ],
      answer: 0,
      explain: { de: 'ω = 2π / T = 6,283 / 0,25 s = 25,1 1/s. Die 4,0 1/s sind nur die Umdrehungen pro Sekunde (1 / T), ohne den Faktor 2π; 1,57 entsteht, wenn man 2π · T statt 2π / T rechnet.', zh: 'ω = 2π / T = 6.283 / 0.25 s = 25.1 1/s。4.0 1/s 只是每秒转数（1 / T），缺少因子 2π；1.57 是把 2π / T 误算成了 2π · T。', en: 'ω = 2π / T = 6.283 / 0.25 s = 25.1 1/s. The 4.0 1/s is only the turns per second (1 / T) without the factor 2π; 1.57 comes from computing 2π · T instead of 2π / T.' }
    },
    {
      q: { de: 'Ein Körper bewegt sich gleichförmig auf einer Kreisbahn (konstanter Betrag der Geschwindigkeit). Welche Aussage über seine Beschleunigung stimmt?', zh: '一个物体沿圆周做匀速圆周运动（速度大小不变）。关于它的加速度，哪个说法正确？', en: 'A body moves uniformly on a circle (constant magnitude of the velocity). Which statement about its acceleration is right?' },
      options: [
        { de: 'Sie zeigt zum Mittelpunkt und hat den Betrag v² / r.', zh: '它指向圆心，大小为 v² / r。', en: 'It points to the centre and has magnitude v² / r.' },
        { de: 'Sie ist null, weil der Betrag der Geschwindigkeit konstant ist.', zh: '它为零，因为速度大小不变。', en: 'It is zero, because the magnitude of the velocity is constant.' },
        { de: 'Sie zeigt in Bewegungsrichtung (tangential).', zh: '它沿运动方向（切线方向）。', en: 'It points along the direction of motion (tangentially).' }
      ],
      answer: 0,
      explain: { de: 'Der Geschwindigkeitsvektor ändert seine Richtung, also gibt es eine Beschleunigung. Sie steht senkrecht zur Bahn, zeigt zum Mittelpunkt und ist a = v² / r. Eine tangentiale Komponente würde den Betrag der Geschwindigkeit ändern – das tut sie hier nicht.', zh: '速度矢量的方向在变，所以有加速度。它垂直于轨道、指向圆心，大小为 a = v² / r。切线方向的分量会改变速度的大小——而这里没有。', en: 'The velocity vector changes direction, so there is an acceleration. It is perpendicular to the path, points to the centre and equals a = v² / r. A tangential component would change the magnitude of the velocity – and here it does not.' }
    }
  ],
  ledger: [
    { v: 3.14, calc: () => 2 * Math.PI / 2, note: 'ω at T = 2 s' },
    { v: 6.28, calc: () => 2 * Math.PI / 1, note: 'ω at T = 1 s' },
    { v: 12.57, calc: () => 2 * Math.PI / 0.5, note: 'ω at T = 0.5 s' },
    { v: 0.2, calc: () => 0.1 * Math.pow(2 * Math.PI / 2, 2) * 0.2, note: 'F at T = 2 s (2 decimals)' },
    { v: 0.79, calc: () => 0.1 * Math.pow(2 * Math.PI, 2) * 0.2, note: 'F at T = 1 s' },
    { v: 3.16, calc: () => 0.1 * Math.pow(2 * Math.PI / 0.5, 2) * 0.2, note: 'F at T = 0.5 s' },
    { v: 0.39, calc: () => 0.1 * Math.pow(2 * Math.PI, 2) * 0.1, note: 'F at r = 10 cm' },
    { v: 1.58, calc: () => 0.2 * Math.pow(2 * Math.PI, 2) * 0.2, note: 'F at m = 200 g' },
    { v: 1.26, calc: () => 2 * Math.PI * 0.2, note: 'v at r = 20 cm, T = 1 s' },
    { v: 0.79, calc: () => 0.1 * Math.pow(1.26, 2) / 0.2, note: 'F via v' },
    { v: 0.1, calc: () => 100 / 1000, note: '100 g in kg' },
    { v: 0.2, calc: () => 20 / 100, note: '20 cm in m' },
    { v: 4000, calc: () => 800 * 15 * 15 / 45, note: 'quiz 1' },
    { v: 12000, calc: () => 800 * 15, note: 'quiz 1 wrong (m·v)' },
    { v: 225, calc: () => 15 * 15, note: 'quiz 1 v squared' },
    { v: 25.1, calc: () => 2 * Math.PI / 0.25, note: 'quiz 2' },
    { v: 6.283, calc: () => 2 * Math.PI, note: '2π' },
    { v: 4, calc: () => 1 / 0.25, note: 'quiz 2 wrong (1/T)' },
    { v: 1.57, calc: () => 2 * Math.PI * 0.25, note: 'quiz 2 wrong (2π·T)' }
  ]
});
