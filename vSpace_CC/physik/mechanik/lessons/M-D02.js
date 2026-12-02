/* M-D02 · Die Kreisbewegung / 圆周运动 / Circular motion */
Lab.lesson({
  id: 'M-D02',
  requires: ['sims/circle.js', { src: 'sims/circle3d.js', module: true }],
  sim: () => Sims.circle3d({ m: 100, r: 20, T: 1.0 }),
  steps: [
    {
      type: 'explain',
      sim: { m: 100, r: 20, T: 1.0, records: [], locked: ['m', 'r', 'T', 'start', 'record', 'cut'] },
      text: {
        de: 'Ein Karussell, ein Auto in der Kurve, der Mond um die Erde: Alle bewegen sich auf einer Kreisbahn. Ihre Richtung ändert sich ständig – also muss nach dem Trägheitsgesetz eine Kraft wirken.\n\nAuf einem Drehteller sitzt ein Läufer (m = 100 g) im Abstand **r = 20 cm** von der Achse. Ein Faden hält ihn fest: Er läuft vom Läufer zur Achse und durch sie hindurch zu einem **Kraftsensor**. Der Motor dreht den Teller mit der Umlaufdauer **T** (Zeit für eine Umdrehung).',
        zh: '旋转木马、转弯的汽车、绕地球运行的月球：它们都在沿圆周运动。它们的运动方向不断改变——根据惯性定律，必定有力在作用。\n\n转盘上的滑块（m = 100 g）距转轴 **r = 20 cm**。一根细线拉住它：细线从滑块通到转轴，再穿过转轴连到一个**力传感器**上。电机带动转盘以周期 **T**（转一圈所用的时间）转动。',
        en: 'A merry-go-round, a car in a bend, the Moon around the Earth: they all move on a circle. Their direction changes all the time – so by the law of inertia a force must act.\n\nOn a turntable a slider (m = 100 g) sits at a distance **r = 20 cm** from the axis. A thread holds it: it runs from the slider to the axis and through it to a **force sensor**. The motor turns the table with the period **T** (time for one turn).'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['m', 'r', 'T', 'start', 'record', 'cut'] },
      text: {
        de: 'Der Teller dreht sich, und der Faden wird durchgeschnitten. Wohin fliegt der Läufer?',
        zh: '转盘在转动时，把细线剪断。滑块会往哪里飞？',
        en: 'The table is turning and the thread is cut. Where does the slider fly?'
      },
      options: [
        { de: 'Geradeaus, in Richtung der Bahn (tangential)', zh: '沿圆周的切线方向直线飞出', en: 'Straight on, along the direction of the path (tangentially)' },
        { de: 'Gerade nach außen, weg von der Achse', zh: '沿半径方向向外，远离转轴', en: 'Straight outwards, away from the axis' },
        { de: 'Er fliegt weiter auf dem Kreis.', zh: '继续沿圆周运动', en: 'It keeps flying on the circle.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['m', 'r', 'T', 'record'] },
      text: {
        de: 'Schalte den Motor ein (Klick auf den Sockel oder „Motor an“) und schneide dann den Faden durch. Beobachte die Bahn des Läufers von oben.',
        zh: '启动电机（点击底座或“启动电机”），然后剪断细线。从上方观察滑块的运动轨迹。',
        en: 'Switch the motor on (click the base or “Motor on”) and then cut the thread. Watch the slider\'s path from above.'
      },
      goal: s => s.res.phase === 'cut',
      done: {
        de: 'Der Läufer fliegt **geradeaus** weiter, in der Richtung, die er im Moment des Schnitts hatte (gestrichelte Linie) – nicht nach außen. Ohne Kraft gibt es keine Kurve. Der Faden zieht den Läufer also ständig **zur Mitte hin**. Diese Kraft heißt [[zentripetalkraft]].',
        zh: '滑块沿剪断瞬间的运动方向**直线**飞出（虚线）——而不是向外飞。没有力就不会拐弯。所以细线一直在把滑块**拉向圆心**。这个力叫做[[zentripetalkraft]]。',
        en: 'The slider flies on **in a straight line**, in the direction it had at the moment of the cut (dashed line) – not outwards. Without a force there is no curve. So the thread constantly pulls the slider **towards the centre**. This force is called the [[zentripetalkraft]].'
      }
    },
    {
      type: 'task',
      sim: { locked: ['m', 'r', 'cut'] },
      text: {
        de: 'Hänge den Läufer wieder ein (falls nötig). Miss die Kraft bei laufendem Motor für **T = 2 s, 1 s und 0,5 s** und trage die Werte ein.',
        zh: '（如果需要）把滑块重新挂好。在电机转动时，分别测量 **T = 2 s、1 s 和 0.5 s** 时的力，并记录数据。',
        en: 'Hook the slider on again (if needed). With the motor running, measure the force for **T = 2 s, 1 s and 0.5 s** and record the values.'
      },
      goal: s => [2.0, 1.0, 0.5].every(t => s.records.some(r => r.m === 100 && r.r === 20 && r.T === t)),
      done: {
        de: 'F = 0,20 N, 0,79 N und 3,16 N. Halbe Umlaufdauer – **vierfache** Kraft! Doppelt so schnell drehen heißt: Die [[winkelgeschwindigkeit]] ω = 2π / T verdoppelt sich, und die Kraft wächst mit ω². Im Diagramm liegen die Punkte auf einer Geraden: **F ~ ω²**.',
        zh: 'F = 0.20 N、0.79 N 和 3.16 N。周期减半——力变成**四倍**！转得快一倍，意味着[[winkelgeschwindigkeit]] ω = 2π / T 加倍，而力与 ω² 成正比。图像中的点落在一条直线上：**F ∝ ω²**。',
        en: 'F = 0.20 N, 0.79 N and 3.16 N. Half the period – **four times** the force! Turning twice as fast means the [[winkelgeschwindigkeit]] ω = 2π / T doubles, and the force grows with ω². In the graph the points lie on a straight line: **F ∝ ω²**.'
      }
    },
    {
      type: 'predict',
      sim: { T: 1.0, r: 10, locked: ['m', 'r', 'T', 'start', 'record', 'cut'] },
      text: {
        de: 'Der Läufer sitzt jetzt nur **halb so weit** von der Achse (r = 10 cm), T = 1 s wie vorher. Wie groß ist die Kraft im Vergleich zu r = 20 cm?',
        zh: '现在滑块离转轴只有原来的**一半**（r = 10 cm），T 仍为 1 s。和 r = 20 cm 时相比，力有多大？',
        en: 'The slider now sits only **half as far** from the axis (r = 10 cm), T = 1 s as before. How large is the force compared with r = 20 cm?'
      },
      options: [
        { de: 'Halb so groß', zh: '是原来的一半', en: 'Half as large' },
        { de: 'Doppelt so groß', zh: '是原来的两倍', en: 'Twice as large' },
        { de: 'Gleich groß', zh: '一样大', en: 'Just as large' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { T: 1.0, locked: ['T', 'cut'] },
      text: {
        de: 'Miss mit T = 1 s: einmal mit **r = 10 cm** (100 g) und einmal mit **m = 200 g** (r = 20 cm). Trage beide Werte ein.',
        zh: '在 T = 1 s 时测量：一次 **r = 10 cm**（100 g），一次 **m = 200 g**（r = 20 cm）。记录这两次的数据。',
        en: 'Measure with T = 1 s: once with **r = 10 cm** (100 g) and once with **m = 200 g** (r = 20 cm). Record both values.'
      },
      goal: s => s.records.some(r => r.m === 100 && r.r === 10 && r.T === 1.0) && s.records.some(r => r.m === 200 && r.r === 20 && r.T === 1.0),
      done: {
        de: 'r = 10 cm: F = 0,39 N (halb so groß wie bei 20 cm). m = 200 g: F = 1,58 N (doppelt so groß wie bei 100 g). Die Kraft ist also proportional zur Masse und zum Radius. Die letzte Zeile der Tabelle zeigt: Jedes Mal ist **F = m · ω² · r**.',
        zh: 'r = 10 cm 时：F = 0.39 N（是 20 cm 时的一半）。m = 200 g 时：F = 1.58 N（是 100 g 时的两倍）。所以力与质量和半径成正比。表格最后一行表明：每次都有 **F = m · ω² · r**。',
        en: 'r = 10 cm: F = 0.39 N (half as large as at 20 cm). m = 200 g: F = 1.58 N (twice as large as with 100 g). So the force is proportional to the mass and to the radius. The last row of the table shows: each time **F = m · ω² · r**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Die [[zentripetalkraft]] zeigt immer zum Kreismittelpunkt:\n\n<span class="formula">F<sub>Z</sub> = m · ω² · r = m · v² / r</span>\n\nmit ω = 2π / T und der Bahngeschwindigkeit v = ω · r (hier v = 1,26 m/s bei r = 20 cm, T = 1 s).\n\nWer liefert diese Kraft?\n<ul><li>Auto in der Kurve: die Haftreibung der Reifen. Auf Glatteis fehlt sie – das Auto fährt geradeaus weiter.</li><li>Kettenkarussell: die Ketten.</li><li>Mond und Satelliten: die Gravitation der Erde.</li></ul>\n\nIn der Wäscheschleuder hält die Trommel die Wäsche auf der Kreisbahn, das Wasser aber fliegt durch die Löcher **tangential** davon.',
        zh: '[[zentripetalkraft]]总是指向圆心：\n\n<span class="formula">F<sub>Z</sub> = m · ω² · r = m · v² / r</span>\n\n其中 ω = 2π / T，线速度 v = ω · r（r = 20 cm、T = 1 s 时 v = 1.26 m/s）。\n\n这个力是由谁提供的？\n<ul><li>转弯的汽车：轮胎受到的静摩擦力。在冰面上没有足够的摩擦，汽车就会直线冲出去。</li><li>旋转秋千：链条的拉力。</li><li>月球和人造卫星：地球的引力。</li></ul>\n\n在甩干机里，滚筒使衣物做圆周运动，而水则从小孔中沿**切线方向**飞出。',
        en: 'The [[zentripetalkraft]] always points to the centre of the circle:\n\n<span class="formula">F<sub>Z</sub> = m · ω² · r = m · v² / r</span>\n\nwith ω = 2π / T and the speed along the path v = ω · r (here v = 1.26 m/s at r = 20 cm, T = 1 s).\n\nWhat provides this force?\n<ul><li>Car in a bend: the static friction of the tyres. On black ice it is missing – the car goes straight on.</li><li>Chair-o-plane: the chains.</li><li>Moon and satellites: the Earth\'s gravity.</li></ul>\n\nIn a spin dryer the drum keeps the laundry on the circle, but the water flies off **tangentially** through the holes.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Für eine Kreisbewegung braucht man eine Kraft zum Mittelpunkt, die [[zentripetalkraft]]. Fehlt sie, bewegt sich der Körper tangential geradeaus weiter.</li><li>**F<sub>Z</sub> = m · ω² · r = m · v² / r**, mit ω = 2π / T und v = ω · r.</li><li>Doppelte Drehzahl → vierfache Kraft; doppelte Masse oder doppelter Radius (bei gleichem T) → doppelte Kraft.</li></ul>',
        zh: '**小结**\n\n<ul><li>物体做圆周运动需要一个指向圆心的力，即[[zentripetalkraft]]。没有这个力，物体就沿切线方向做直线运动。</li><li>**F<sub>Z</sub> = m · ω² · r = m · v² / r**，其中 ω = 2π / T，v = ω · r。</li><li>转速加倍 → 力变成四倍；质量加倍或半径加倍（T 不变）→ 力加倍。</li></ul>',
        en: '**Summary**\n\n<ul><li>Circular motion needs a force towards the centre, the [[zentripetalkraft]]. Without it the body moves on tangentially in a straight line.</li><li>**F<sub>Z</sub> = m · ω² · r = m · v² / r**, with ω = 2π / T and v = ω · r.</li><li>Twice the rotation rate → four times the force; twice the mass or twice the radius (same T) → twice the force.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Auto (1000 kg) fährt mit 10 m/s durch eine Kurve mit r = 50 m. Wie groß muss die Zentripetalkraft sein?', zh: '一辆汽车（1000 kg）以 10 m/s 的速度通过半径 r = 50 m 的弯道。需要多大的向心力？', en: 'A car (1000 kg) drives through a bend with r = 50 m at 10 m/s. How large must the centripetal force be?' },
          options: [{ de: '2000 N', zh: '2000 N', en: '2000 N' }, { de: '200 N', zh: '200 N', en: '200 N' }, { de: '500 N', zh: '500 N', en: '500 N' }],
          answer: 0,
          explain: { de: 'F = m · v² / r = 1000 kg · (10 m/s)² / 50 m = 2000 N. Diese Kraft liefert die Haftreibung zwischen Reifen und Straße.', zh: 'F = m · v² / r = 1000 kg × (10 m/s)² ÷ 50 m = 2000 N。这个力由轮胎与路面之间的静摩擦力提供。', en: 'F = m · v² / r = 1000 kg × (10 m/s)² ÷ 50 m = 2000 N. This force is supplied by the static friction between tyres and road.' }
        },
        {
          q: { de: 'Das Auto fährt doppelt so schnell durch dieselbe Kurve. Die nötige Kraft wird …', zh: '汽车以两倍的速度通过同一弯道。所需的力会……', en: 'The car drives through the same bend twice as fast. The force needed becomes …' },
          options: [{ de: '… viermal so groß.', zh: '……变成四倍。', en: '… four times as large.' }, { de: '… doppelt so groß.', zh: '……变成两倍。', en: '… twice as large.' }, { de: '… gleich groß.', zh: '……不变。', en: '… the same.' }],
          answer: 0,
          explain: { de: 'F = m · v² / r: v geht im Quadrat ein. Doppelte Geschwindigkeit → 4-fache Zentripetalkraft. Darum ist zu schnelles Fahren in Kurven so gefährlich.', zh: 'F = m · v² / r：v 是平方关系。速度加倍 → 向心力变为 4 倍。所以转弯时开得太快非常危险。', en: 'F = m · v² / r: v enters squared. Double the speed → 4 times the centripetal force. That is why driving too fast round bends is so dangerous.' }
        },
        {
          q: { de: 'Ein Stein wird an einer Schnur im Kreis geschleudert, die Schnur reißt. Wie fliegt er weiter (von oben gesehen)?', zh: '用绳子拴着石块做圆周运动，绳子断了。（从上往下看）石块怎样飞出？', en: 'A stone is whirled round on a string, and the string breaks. How does it fly on (seen from above)?' },
          options: [{ de: 'Geradeaus, tangential zur Kreisbahn', zh: '沿圆周的切线方向直线飞出', en: 'Straight on, along the tangent to the circle' }, { de: 'Radial nach außen', zh: '沿半径向外', en: 'Radially outwards' }, { de: 'In einer Kurve weiter', zh: '继续沿曲线飞行', en: 'On in a curve' }],
          answer: 0,
          explain: { de: 'Die Schnur hat den Stein ständig zur Mitte gezogen. Reißt sie, wirkt (von oben gesehen) keine Kraft mehr: Der Stein fliegt nach dem Trägheitsgesetz geradeaus weiter, in Richtung der Tangente an dem Punkt, an dem er gerade war. Nach außen zieht ihn nichts.', zh: '绳子一直把石头拉向圆心。绳子断后（从上方看）就没有力了：根据惯性定律，石头沿断开那一刻所在点的切线方向直线飞出。没有什么把它向外拉。', en: 'The string was constantly pulling the stone towards the centre. When it breaks, no force acts any more (seen from above): by the law of inertia the stone flies straight on, along the tangent at the point where it was. Nothing pulls it outwards.' }
        },
        {
          q: { de: 'Was liefert die Zentripetalkraft für den Mond auf seiner Bahn um die Erde?', zh: '月球绕地球运行所需的向心力由什么提供？', en: 'What provides the centripetal force for the Moon on its orbit around the Earth?' },
          options: [{ de: 'Die Gravitation der Erde', zh: '地球的引力', en: 'The Earth\'s gravity' }, { de: 'Der Luftwiderstand', zh: '空气阻力', en: 'Air resistance' }, { de: 'Gar nichts – der Mond braucht keine Kraft.', zh: '什么都没有——月球不需要力。', en: 'Nothing – the Moon needs no force.' }],
          answer: 0,
          explain: { de: 'Ohne Kraft würde der Mond geradeaus fliegen. Die Gravitation der Erde zieht ihn ständig zur Erde hin und zwingt ihn so auf seine Bahn. Im Weltraum gibt es keine Luft, also auch keinen Luftwiderstand.', zh: '没有力的话，月球会沿直线飞走。地球的引力一直把它拉向地球，迫使它沿轨道运行。太空中没有空气，也就没有空气阻力。', en: 'Without a force the Moon would fly off in a straight line. The Earth\'s gravity constantly pulls it towards the Earth and so forces it onto its orbit. Space has no air, so there is no air resistance either.' }
        }
      ]
    }
  ]
});
