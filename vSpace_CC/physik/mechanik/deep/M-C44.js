/* M-C44 · Wissen: Der Nagel im Weg: Energie reicht nicht immer */
Lab.deep({
  id: 'M-C44',
  lead: {
    de: 'Bei einem Pendel, dessen Faden an einen Nagel stößt, entscheidet zuerst die Energie. Oberhalb des Nagels kommt eine zweite Frage dazu: Ist die Kugel schnell genug, um auf dem Kreis zu bleiben?',
    zh: '摆线碰到钉子时，首先由能量决定。高过钉子以后，还有第二个问题：球够不够快，能不能留在圆上？',
    en: 'For a pendulum whose string meets a peg, the energy decides first. Above the peg a second question is added: is the ball fast enough to stay on the circle?'
  },
  seen: {
    de: '<table><tr><th>Nagel unter Aufhängung</th><th>kleiner Radius r</th><th>nötige Starthöhe 2,5 · r</th><th>Start bei 1 m</th></tr><tr><td>0,3 m</td><td>0,7 m</td><td>1,75 m</td><td>schlaff</td></tr><tr><td>0,5 m</td><td>0,5 m</td><td>1,25 m</td><td>schlaff</td></tr><tr><td>0,6 m</td><td>0,4 m</td><td>1 m</td><td>gerade herum</td></tr><tr><td>0,8 m</td><td>0,2 m</td><td>0,5 m</td><td>herum</td></tr></table>',
    zh: '<table><tr><th>钉子在悬点下方</th><th>小圆半径 r</th><th>所需高度 2.5 × r</th><th>从 1 m 出发</th></tr><tr><td>0.3 m</td><td>0.7 m</td><td>1.75 m</td><td>线松</td></tr><tr><td>0.5 m</td><td>0.5 m</td><td>1.25 m</td><td>线松</td></tr><tr><td>0.6 m</td><td>0.4 m</td><td>1 m</td><td>刚好绕圈</td></tr><tr><td>0.8 m</td><td>0.2 m</td><td>0.5 m</td><td>绕圈</td></tr></table>',
    en: '<table><tr><th>peg below the pivot</th><th>small radius r</th><th>height needed 2.5 · r</th><th>start at 1 m</th></tr><tr><td>0.3 m</td><td>0.7 m</td><td>1.75 m</td><td>slack</td></tr><tr><td>0.5 m</td><td>0.5 m</td><td>1.25 m</td><td>slack</td></tr><tr><td>0.6 m</td><td>0.4 m</td><td>1 m</td><td>just round</td></tr><tr><td>0.8 m</td><td>0.2 m</td><td>0.5 m</td><td>round</td></tr></table>'
  },
  why: {
    de: '**Warum nimmt der Nagel keine Energie weg?** Arbeit entsteht nur, wenn sich der Angriffspunkt einer Kraft in Kraftrichtung bewegt. Der Nagel steht still. Der Faden zieht immer senkrecht zur Bahn, auch er tut keine Arbeit. Beim Anstoßen ändert sich deshalb das Tempo der Kugel nicht, nur der Kreis wird enger.\n\n**Warum kommt sie dann auf dieselbe Höhe?** Ganz oben auf ihrer Schwingung steht die Kugel kurz still. Dann ist alle Energie Höhenenergie, genau wie am Start. Das gilt, solange die Umkehrstelle **nicht über dem Nagel** liegt. Galileo beschrieb dieses Experiment in seinen „Discorsi“ von 1638.\n\n**Warum gilt das oberhalb des Nagels nicht mehr?** Unterhalb zieht der Faden die Kugel schräg nach oben, dort darf sie stehen bleiben. Oberhalb müsste der Faden sie stützen, also **drücken**. Ein Faden kann aber nur ziehen. Eine stehende Kugel fiele dort sofort herunter. Mit einer starren Stange statt des Fadens wäre es anders: Dann genügte die Höhe des obersten Punkts.\n\n**Wie schnell muss sie oben sein?** Auf einem Kreis braucht die Kugel eine Kraft zur Mitte von m · v² : r. Am obersten Punkt zeigt das Gewicht m · g genau dorthin. Ist v² kleiner als g · r, ist das Gewicht zu groß, die Kugel verlässt den Kreis nach innen. Ist v² größer, steuert der Faden den Rest bei. Im Grenzfall v² = g · r ist der Faden kraftlos.\n\n**Woher kommt die Zahl 2,5?** Der oberste Punkt liegt 2 · r hoch. Dazu braucht die Kugel dort noch Bewegungsenergie ½ · m · v² = ½ · m · g · r. Das entspricht einer Höhe von 0,5 · r. Zusammen sind es 2,5 · r. Masse und g sind herausgefallen. Deshalb gilt das Ergebnis für jede Kugel und auch auf dem Mond.\n\n**Wo genau wird der Faden schlaff?** Nicht oben, sondern schon vorher. Die Rechnung liefert: um zwei Drittel von (H − r) über der Nagelhöhe. Für H = 1 m und r = 0,5 m sind das 0,33 m über dem Nagel, also 0,83 m über dem tiefsten Punkt. Von dort fliegt die Kugel auf einer Wurfparabel weiter, bis der Faden wieder straff wird.\n\n**Was muss der Faden aushalten?** Am tiefsten Punkt trägt er das Gewicht und zwingt die Kugel zusätzlich auf den Kreis. Direkt nach dem Nagel beträgt die Kraft m · g · (1 + 2 · H : r). Im Grenzfall H = 2,5 · r ist das das **Sechsfache** des Gewichts. Direkt vor dem Nagel ist es bei einem Start auf Höhe der Aufhängung das Dreifache. Dünne Fäden reißen also genau beim Anstoßen.\n\n**Was vereinfacht das Modell?** Luftwiderstand und die Dicke des Nagels fehlen. In Wirklichkeit braucht man etwas mehr Höhe als berechnet.\n\n**Musterlösung: das Pendel aus 60°.** „Ein 1,5 m langes Pendel wird um 60° ausgelenkt und losgelassen. Wie tief unter der Aufhängung muss ein Nagel mindestens sitzen, damit die Kugel ihn voll umrundet? Starthöhe: H = 1,5 m · (1 − cos 60°) = 0,75 m. Bedingung: H ≥ 2,5 · r, also r ≤ 0,75 m : 2,5 = 0,3 m. Der Nagel muss mindestens 1,5 m − 0,3 m = 1,2 m unter der Aufhängung sitzen.“\n\nZur vollen Punktzahl gehört die Begründung der 2,5 mit Kraft **und** Energie. Nur mit Energie käme man auf r ≤ 0,375 m, und das wäre falsch.',
    zh: '**为什么钉子不带走能量？** 只有力的作用点沿力的方向移动，才会做功。钉子不动。线的拉力始终垂直于轨迹，也不做功。所以碰到钉子时球的速度不变，只是圆变小了。\n\n**为什么它升到同样的高度？** 球摆到最高处时瞬间静止，全部能量都是重力势能，和出发时一样。只要折返点**不高于钉子**，这就成立。伽利略在 1638 年的《关于两门新科学的对话》中描述过这个实验。\n\n**为什么高过钉子就不行了？** 在钉子下方，线斜着向上拉球，球可以在那里瞬间停住。在上方，线必须托住球，也就是**推**它。可是线只能拉。球要是在那里停住，马上就会掉下来。如果不是线而是硬杆，情况就不同：只要能到最高点的高度就够了。\n\n**在顶端要多快？** 圆周运动需要指向圆心的力 m × v² ÷ r。在最高点，重力 m × g 正好指向圆心。v² 小于 g × r 时，重力太大，球向内离开圆。v² 更大时，不足的部分由线补上。临界时 v² = g × r，线不受力。\n\n**2.5 这个数从哪里来？** 最高点高 2 × r。球在那里还要有动能 ½ × m × v² = ½ × m × g × r，相当于 0.5 × r 的高度。合起来是 2.5 × r。质量和 g 都约掉了，所以对任何球都成立，在月球上也一样。\n\n**线到底在哪里松？** 不是在顶端，而是在那之前。计算得出：在钉子上方 (H − r) 的三分之二处。H = 1 m、r = 0.5 m 时，是钉子上方 0.33 m，也就是最低点上方 0.83 m。从那里起，球沿抛物线飞行，直到线重新绷紧。\n\n**线要承受多大的力？** 在最低点，线既要托住重量，又要迫使球走圆。刚碰到钉子之后，拉力是 m × g × (1 + 2 × H ÷ r)。临界时 H = 2.5 × r，就是重量的**六倍**。如果从悬点高度出发，刚碰钉子之前是三倍。所以细线恰好在碰到钉子时断。\n\n**模型简化了什么？** 没有考虑空气阻力和钉子的粗细。实际上需要的高度比算出来的大一点。\n\n**标准解答：偏转 60° 的摆。** “一个长 1.5 m 的摆偏转 60° 后放开。钉子至少要在悬点下方多远，球才能绕它一整圈？出发高度：H = 1.5 m × (1 − cos 60°) = 0.75 m。条件：H ≥ 2.5 × r，所以 r ≤ 0.75 m ÷ 2.5 = 0.3 m。钉子至少要在悬点下方 1.5 m − 0.3 m = 1.2 m 处。”\n\n要得满分，必须用力**和**能量说明 2.5 的来历。只用能量会得到 r ≤ 0.375 m，那是错的。',
    en: '**Why does the peg take no energy away?** Work is only done if the point where a force acts moves in the direction of the force. The peg stands still. The string always pulls at a right angle to the path, so it does no work either. That is why the speed of the ball does not change at the contact, only the circle becomes narrower.\n\n**Why does it then reach the same height?** At the very top of its swing the ball is at rest for a moment. Then all energy is potential energy, just as at the start. This holds as long as the turning point is **not above the peg**. Galileo described this experiment in his “Two New Sciences” of 1638.\n\n**Why does this no longer hold above the peg?** Below it the string pulls the ball up at a slant, so the ball may come to rest there. Above it the string would have to support the ball, that is, **push**. But a string can only pull. A ball at rest would drop at once. With a rigid rod instead of the string it would be different: then the height of the topmost point would be enough.\n\n**How fast must it be at the top?** On a circle the ball needs a force towards the centre of m · v² : r. At the topmost point the weight m · g points exactly there. If v² is less than g · r, the weight is too large and the ball leaves the circle inwards. If v² is greater, the string supplies the rest. In the limiting case v² = g · r the string carries no force.\n\n**Where does the number 2.5 come from?** The topmost point is 2 · r high. In addition the ball still needs the kinetic energy ½ · m · v² = ½ · m · g · r there. This corresponds to a height of 0.5 · r. Together it is 2.5 · r. Mass and g have dropped out. So the result holds for every ball and on the Moon too.\n\n**Where exactly does the string go slack?** Not at the top but before it. The calculation gives: two thirds of (H − r) above the level of the peg. For H = 1 m and r = 0.5 m this is 0.33 m above the peg, so 0.83 m above the lowest point. From there the ball flies on along a parabola until the string becomes tight again.\n\n**What must the string withstand?** At the lowest point it carries the weight and also forces the ball onto the circle. Directly after the peg the force is m · g · (1 + 2 · H : r). In the limiting case H = 2.5 · r this is **six times** the weight. Directly before the peg, with a start at the height of the pivot, it is three times. So thin strings break exactly at the contact.\n\n**What does the model simplify?** Air resistance and the thickness of the peg are missing. In reality you need a little more height than calculated.\n\n**Model solution: the pendulum from 60°.** “A pendulum 1.5 m long is pulled aside by 60° and released. How far below the pivot must a peg be at least so that the ball goes fully round it? Starting height: H = 1.5 m · (1 − cos 60°) = 0.75 m. Condition: H ≥ 2.5 · r, so r ≤ 0.75 m : 2.5 = 0.3 m. The peg must be at least 1.5 m − 0.3 m = 1.2 m below the pivot.”\n\nFor full marks you must justify the 2.5 with force **and** energy. With energy alone you would get r ≤ 0.375 m, and that would be wrong.'
  },
  formula: {
    intro: {
      de: 'Die Kugel startet in der Höhe H über dem tiefsten Punkt, der kleine Kreis hat den Radius r:',
      zh: '球从最低点上方 H 处出发，小圆半径为 r：',
      en: 'The ball starts at the height H above the lowest point, the small circle has the radius r:'
    },
    eq: { de: 'H ≥ 2r + r/2 = 2,5 · r', zh: 'H ≥ 2r + r/2 = 2.5 × r', en: 'H ≥ 2r + r/2 = 2.5 · r' },
    read: {
      de: 'Die Höhe des obersten Punkts und dazu ein halber Radius für das nötige Tempo.',
      zh: '最高点的高度，再加半个半径，用来保证所需的速度。',
      en: 'The height of the topmost point plus half a radius for the speed needed.'
    },
    symbols: [
      ['H', { de: 'Starthöhe über dem tiefsten Punkt in m', zh: '出发点比最低点高多少，m', en: 'starting height above the lowest point in m' }],
      ['r', { de: 'Abstand vom Nagel zur Kugel in m', zh: '钉子到球的距离，m', en: 'distance from the peg to the ball in m' }]
    ],
    example: { de: 'r = 0,2 m: 2,5 · 0,2 m = 0,5 m.', zh: 'r = 0.2 m：2.5 × 0.2 m = 0.5 m。', en: 'r = 0.2 m: 2.5 · 0.2 m = 0.5 m.' }
  },
  mistakes: [
    {
      claim: { de: '„Die Energie reicht bis 2r, also läuft sie herum.“', zh: '“能量够到 2r 高，所以能绕过去。”', en: '“The energy is enough for 2r, so it goes round.”' },
      fix: {
        de: 'Oben braucht sie noch Tempo. Ohne Tempo fällt sie schon vorher aus dem Kreis.',
        zh: '在顶端还需要速度。没有速度，早就从圆上掉下来了。',
        en: 'At the top it still needs speed. Without speed it drops out of the circle before that.'
      }
    },
    {
      claim: { de: '„Oben wirkt eine Fliehkraft nach außen, die sie hält.“', zh: '“顶端有向外的离心力把它托住。”', en: '“At the top a centrifugal force holds it outwards.”' },
      fix: {
        de: 'Von außen gesehen wirken nur Gewicht und Faden, beide nach innen. Die Kugel fällt tatsächlich, aber gerade so, dass sie auf dem Kreis bleibt.',
        zh: '从外面看，只有重力和线的拉力，都指向内侧。球确实在下落，只是刚好落在圆上。',
        en: 'Seen from outside only weight and string act, both inwards. The ball really falls, but just so that it stays on the circle.'
      }
    },
    {
      claim: { de: '„Eine schwerere Kugel braucht mehr Höhe.“', zh: '“更重的球需要更大的高度。”', en: '“A heavier ball needs more height.”' },
      fix: {
        de: 'Die Masse steht in Energie und Kraft gleich oft und kürzt sich. Nur der Faden muss stärker sein.',
        zh: '质量在能量和力里都出现，可以约掉。只是线要更结实。',
        en: 'The mass appears in energy and force alike and cancels. Only the string must be stronger.'
      }
    }
  ],
  life: {
    de: '**Loopingbahn:** Für eine Kugelbahn mit Looping gilt dieselbe Überlegung. Weil eine Kugel beim Rollen auch Drehenergie braucht, muss sie dort sogar etwas höher starten, bei 2,7 · r.\n\n**Achterbahn:** Echte Loopings sind oben enger als unten. So genügt oben ein kleineres Tempo, und unten werden die Fahrgäste nicht so stark in die Sitze gepresst.\n\n**Turnen am Reck:** Bei der Riesenfelge sind die Arme eher Stange als Faden, weil man sich auch abstützen kann. Trotzdem spürt man unten ein Mehrfaches des eigenen Gewichts.\n\n**Aufgabe zum Weiterdenken:** Ersetze den Faden durch eine leichte, starre Stange, die am Nagel einknicken kann. Welche Starthöhe genügt jetzt für den vollen Kreis, und wie schnell ist die Kugel dann oben?',
    zh: '**过山车轨道玩具：** 小球走带圆环的轨道，也是同样的道理。球滚动时还需要转动的能量，所以出发点要更高一些，是 2.7 × r。\n\n**真正的过山车：** 回环的顶部比底部弯得更急。这样顶端只需较小的速度，底部乘客也不会被压得太厉害。\n\n**单杠：** 做大回环时，手臂更像硬杆而不是线，因为还可以撑住。不过在最低点仍会感到几倍的体重。\n\n**思考题：** 把线换成一根轻的硬杆，它可以在钉子处弯折。现在要多大的出发高度才能绕一整圈？那时球在顶端有多快？',
    en: '**Marble run with a loop:** the same argument holds for a marble run with a loop. Because a rolling ball also needs energy for turning, it must start even a little higher there, at 2.7 · r.\n\n**Roller coaster:** real loops are narrower at the top than at the bottom. So a smaller speed is enough at the top, and at the bottom the riders are not pressed into their seats so strongly.\n\n**Horizontal bar:** in a giant circle the arms are more like a rod than a string, because you can also push. Still you feel several times your own weight at the bottom.\n\n**A problem to think about:** replace the string by a light rigid rod that can bend at the peg. Which starting height is now enough for the full circle, and how fast is the ball at the top then?'
  },
  quiz: [
    {
      q: {
        de: 'Start 1 m hoch, r = 0,2 m. Wie schnell ist die Kugel im obersten Punkt? (g = 10 m/s²)',
        zh: '从 1 m 高处出发，r = 0.2 m。球在最高点多快？（g = 10 m/s²）',
        en: 'Start 1 m high, r = 0.2 m. How fast is the ball at the topmost point? (g = 10 m/s²)'
      },
      options: [
        { de: 'etwa 4,5 m/s', zh: '约 4.5 m/s', en: 'about 4.5 m/s' },
        { de: 'etwa 3,5 m/s', zh: '约 3.5 m/s', en: 'about 3.5 m/s' },
        { de: 'etwa 1,4 m/s', zh: '约 1.4 m/s', en: 'about 1.4 m/s' }
      ],
      answer: 1,
      explain: {
        de: 'Sie liegt dort 1 − 0,4 = 0,6 m tiefer als der Start: v = √(2 · 10 · 0,6) = √12.',
        zh: '那里比出发点低 1 − 0.4 = 0.6 m：v = √(2 × 10 × 0.6) = √12。',
        en: 'It is 1 − 0.4 = 0.6 m lower there than at the start: v = √(2 · 10 · 0.6) = √12.'
      }
    },
    {
      q: {
        de: 'Für welche Starthöhen wird der Faden bei r = 0,4 m schlaff?',
        zh: 'r = 0.4 m 时，哪些出发高度会使线松掉？',
        en: 'For which starting heights does the string go slack with r = 0.4 m?'
      },
      options: [
        { de: 'zwischen 0,4 m und 1 m', zh: '0.4 m 到 1 m 之间', en: 'between 0.4 m and 1 m' },
        { de: 'unter 0,4 m', zh: '0.4 m 以下', en: 'below 0.4 m' },
        { de: 'zwischen 0,8 m und 1 m', zh: '0.8 m 到 1 m 之间', en: 'between 0.8 m and 1 m' }
      ],
      answer: 0,
      explain: { de: 'Der Bereich reicht von r bis 2,5 · r.', zh: '范围是从 r 到 2.5 × r。', en: 'The range goes from r to 2.5 · r.' }
    },
    {
      q: {
        de: 'Warum darf die Kugel unterhalb der Nagelhöhe zur Ruhe kommen, oberhalb aber nicht?',
        zh: '为什么球可以在低于钉子的地方停住，高于钉子却不行？',
        en: 'Why may the ball come to rest below the level of the peg but not above it?'
      },
      options: [
        { de: 'Weil oben mehr Luft bremst.', zh: '因为上面空气阻力大。', en: 'Because more air slows it above.' },
        { de: 'Weil die Energie oberhalb verschwindet.', zh: '因为在上面能量会消失。', en: 'Because the energy disappears above.' },
        { de: 'Weil ein Faden nur ziehen und nicht stützen kann.', zh: '因为线只能拉，不能托。', en: 'Because a string can only pull and not support.' }
      ],
      answer: 2,
      explain: { de: 'Oberhalb müsste der Faden drücken.', zh: '在上方，线就得去推。', en: 'Above, the string would have to push.' }
    }
  ],
  ledger: [
    { v: 1.75, calc: () => 2.5 * 0.7, note: '' },
    { v: 1.25, calc: () => 2.5 * 0.5, note: '' },
    { v: 1, calc: () => 2.5 * 0.4, note: '' },
    { v: 0.5, calc: () => 2.5 * 0.2, note: '' },
    { v: 0.33, calc: () => 2 / 3 * 0.5, note: '' },
    { v: 0.83, calc: () => 0.5 + 1 / 3, note: '' },
    { v: 6, calc: () => 1 + 2 * 2.5, note: '' },
    { v: 3, calc: () => 1 + 2, note: '' },
    { v: 0.75, calc: () => 1.5 * (1 - Math.cos(Math.PI / 3)), note: '' },
    { v: 0.3, calc: () => 0.75 / 2.5, note: '' },
    { v: 1.2, calc: () => 1.5 - 0.3, note: '' },
    { v: 0.375, calc: () => 0.75 / 2, note: '' },
    { v: 2.7, calc: () => 2 + 0.7, note: '' },
    { v: 3.5, calc: () => Math.sqrt(12), note: '' },
    { v: 0.6, calc: () => 1 - 0.4, note: '' }
  ]
});
