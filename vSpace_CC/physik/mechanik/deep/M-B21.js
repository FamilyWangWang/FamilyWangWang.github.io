/* M-B21 · Wissen: Rollen: Was oben liegt, läuft doppelt so weit */
Lab.deep({
  id: 'M-B21',
  lead: {
    de: 'Ein Rad, das rollt, tut zwei Dinge zugleich: Es fährt, und es dreht sich. Oben zeigen beide Bewegungen in dieselbe Richtung, unten heben sie sich auf. Daraus folgt alles in dieser Lektion.',
    zh: '滚动的轮子同时做两件事：前进和转动。在顶端，两种运动方向相同；在底端，互相抵消。这一课的全部内容都由此而来。',
    en: 'A wheel that rolls does two things at once: it travels and it turns. At the top both motions point in the same direction, at the bottom they cancel. Everything in this lesson follows from this.'
  },
  seen: {
    de: '<table><tr><th>Rolle</th><th>Achse</th><th>was oben liegt</th><th>Faktor</th></tr><tr><td>einfache Dose</td><td>10 cm</td><td>20 cm</td><td>2</td></tr><tr><td>einfache Dose</td><td>30 cm</td><td>60 cm</td><td>2</td></tr><tr><td>Scheibe 2-mal so groß wie die Achse</td><td>15 cm</td><td>45 cm</td><td>3</td></tr><tr><td>Scheibe halb so groß</td><td>15 cm</td><td>22,5 cm</td><td>1,5</td></tr></table>',
    zh: '<table><tr><th>滚筒</th><th>轴心</th><th>上面的东西</th><th>倍数</th></tr><tr><td>普通罐子</td><td>10 cm</td><td>20 cm</td><td>2</td></tr><tr><td>普通罐子</td><td>30 cm</td><td>60 cm</td><td>2</td></tr><tr><td>圆盘是轴的 2 倍</td><td>15 cm</td><td>45 cm</td><td>3</td></tr><tr><td>圆盘是轴的一半</td><td>15 cm</td><td>22.5 cm</td><td>1.5</td></tr></table>',
    en: '<table><tr><th>roller</th><th>axis</th><th>what lies on top</th><th>factor</th></tr><tr><td>simple can</td><td>10 cm</td><td>20 cm</td><td>2</td></tr><tr><td>simple can</td><td>30 cm</td><td>60 cm</td><td>2</td></tr><tr><td>disc 2 times the axle</td><td>15 cm</td><td>45 cm</td><td>3</td></tr><tr><td>disc half as large</td><td>15 cm</td><td>22.5 cm</td><td>1.5</td></tr></table>'
  },
  why: {
    de: '**Warum ist der unterste Punkt in Ruhe?** „Ohne Rutschen“ bedeutet genau das: Der Rand der Dose gleitet nicht auf dem Tisch. Der Punkt, der gerade den Tisch berührt, hat also für einen Augenblick dasselbe Tempo wie der Tisch, nämlich null. Im nächsten Moment ist schon ein anderer Punkt unten.\n\n**Warum ist oben das Doppelte?** Die Dose kippt in jedem Augenblick um ihren untersten Punkt, wie ein Hebel um seinen Drehpunkt. Die Achse ist einen Radius davon entfernt, der oberste Punkt zwei Radien. Doppelter Abstand bedeutet doppelten Weg.\n\n**Geht es auch ohne Hebel?** Ja, mit zwei Schritten. Erst stellst du dir vor, die Dose gleitet 10 cm vorwärts, ohne sich zu drehen. Das Lineal kommt 10 cm mit. Dann dreht sie sich auf der Stelle so weit, wie sie beim Rollen gedreht hätte. Ihr Rand läuft dabei 10 cm und nimmt das Lineal noch einmal 10 cm mit. Zusammen sind es 20 cm.\n\n**Warum ist die Dicke egal?** Eine dicke Dose dreht sich für 10 cm Weg seltener, aber ihr Rand läuft trotzdem genau 10 cm ab. Nur dieser abgerollte Rand zählt.\n\n**Warum ändert die Stufenrolle den Faktor?** Hier rollt die kleine Achse auf den Schienen, das Brett liegt aber auf der großen Scheibe. Dreht sich beides zusammen einmal, läuft am Rand der Scheibe mehr ab als an der Achse. Bei doppeltem Radius ist es doppelt so viel: einmal das Fahren, zweimal das Drehen, zusammen das Dreifache.\n\n**Kann das Brett auch stehen bleiben?** Ja, wenn es **unter** einer Scheibe hängt. Dort zeigt die Drehung nach hinten. Ist die Scheibe so groß wie die Achse, heben sich Fahren und Drehen auf. Ist sie größer, bewegt sich der tiefste Punkt sogar rückwärts. Bei Eisenbahnrädern ragt der Spurkranz unter die Schiene. Sein unterster Rand läuft wirklich einen Moment nach hinten, auch wenn der Zug nach vorn fährt.\n\n**Musterlösung: Wie lange reicht die Rolle?** „Ein 1,2 m langes Brett liegt auf einer Rolle, die genau unter seinem vorderen Ende steht. Das Brett wird geschoben, nichts rutscht, eine zweite Person hält es waagerecht. Wie weit ist das Brett gekommen, wenn die Rolle sein hinteres Ende erreicht? Kommt das Brett um den Weg x voran, rollt die Achse nur x : 2 weit. Gegenüber dem Brett bleibt sie also um x : 2 zurück. Sie erreicht das hintere Ende, wenn x : 2 = 1,2 m ist. Das Brett ist dann 2,4 m weit gekommen, doppelt so weit wie seine eigene Länge.“\n\nWichtig ist, was mit wem verglichen wird: Achse gegen Tisch oder Achse gegen Brett.',
    zh: '**为什么最低点静止？** “不打滑”的意思正是：罐子的边缘不在桌面上滑动。所以此刻接触桌面的点，瞬间与桌面速度相同，也就是零。下一刻，接触桌面的已经是另一个点了。\n\n**为什么顶端是两倍？** 每一瞬间，罐子都像杠杆绕支点那样，绕最低点转动。轴心离它一个半径，最高点离它两个半径。距离两倍，路程也两倍。\n\n**不用杠杆行吗？** 行，分两步。先设想罐子不转，只向前平移 10 cm，尺子也跟着走 10 cm。然后罐子在原地转动，转的量与滚动时一样，边缘走过 10 cm，又带着尺子走 10 cm。一共 20 cm。\n\n**为什么粗细没关系？** 走 10 cm，粗罐子转得少一些，但边缘滚过的长度仍是 10 cm。起作用的只是滚过的这段边缘。\n\n**为什么阶梯滚筒的倍数不同？** 这里是小轴在轨道上滚，木板却放在大圆盘上。两者一起转一圈时，圆盘边缘走过的比轴边缘多。半径是两倍，就多一倍：前进算一份，转动算两份，一共三倍。\n\n**木板也可能停着不动吗？** 可以，如果它贴在圆盘的**下面**。那里转动的方向向后。圆盘与轴一样大时，前进和转动抵消。圆盘更大时，最低点甚至向后运动。火车轮的轮缘伸到轨面以下，它的最低处真的会有一瞬间向后走，尽管火车在前进。\n\n**标准解答：滚木能用多久？** “一块长 1.2 m 的木板压在一根滚木上，滚木正好在木板前端下面。推动木板，不打滑，另一个人扶着使它保持水平。滚木到达木板后端时，木板走了多远？木板前进 x 时，轴心只前进 x ÷ 2，所以相对木板落后 x ÷ 2。当 x ÷ 2 = 1.2 m 时，它到达后端。这时木板前进了 2.4 m，是自身长度的两倍。”\n\n关键是弄清谁和谁比较：轴心相对桌面，还是轴心相对木板。',
    en: '**Why is the lowest point at rest?** “Without slipping” means exactly this: the rim of the can does not slide on the table. So the point that is just touching the table has for a moment the same speed as the table, namely zero. In the next moment another point is already at the bottom.\n\n**Why is it twice as much at the top?** In every moment the can tips about its lowest point, like a lever about its pivot. The axis is one radius away from it, the topmost point two radii. Twice the distance means twice the way.\n\n**Does it work without a lever?** Yes, in two steps. First imagine that the can slides 10 cm forward without turning. The ruler comes along by 10 cm. Then it turns on the spot as far as it would have turned while rolling. Its rim runs 10 cm and takes the ruler along by another 10 cm. Together it is 20 cm.\n\n**Why does the thickness not matter?** A thick can turns less often for a way of 10 cm, but its rim still runs off exactly 10 cm. Only this rolled-off rim counts.\n\n**Why does the stepped roller change the factor?** Here the small axle rolls on the rails, but the board lies on the large disc. When both turn once together, more runs off at the rim of the disc than at the axle. With twice the radius it is twice as much: once for travelling, twice for turning, together three times.\n\n**Can the board stay still too?** Yes, if it touches the **bottom** of a disc. There the turning points backwards. If the disc is as large as the axle, travelling and turning cancel. If it is larger, the lowest point even moves backwards. With railway wheels the flange reaches below the top of the rail. Its lowest edge really moves backwards for a moment, even when the train goes forwards.\n\n**Model solution: how long does the roller last?** “A board 1.2 m long lies on a roller that is exactly under its front end. The board is pushed, nothing slips, a second person keeps it level. How far has the board come when the roller reaches its rear end? If the board moves forward by the way x, the axis rolls only x : 2. So compared with the board it falls back by x : 2. It reaches the rear end when x : 2 = 1.2 m. The board has then come 2.4 m, twice its own length.”\n\nWhat matters is what is compared with what: axis against table or axis against board.'
  },
  formula: {
    intro: {
      de: 'Die Achse mit dem Radius r rollt ohne Rutschen, das Brett liegt auf einer Scheibe mit dem Radius R:',
      zh: '半径为 r 的轴无滑动地滚动，木板放在半径为 R 的圆盘上：',
      en: 'The axle with the radius r rolls without slipping, the board lies on a disc with the radius R:'
    },
    eq: { de: 'Weg des Brettes = s · (1 + R / r)', zh: '木板的路程 = s × (1 + R / r)', en: 'distance of the board = s · (1 + R / r)' },
    read: {
      de: 'Einmal s durch das Fahren, dazu R / r mal s durch das Drehen.',
      zh: '前进带来一个 s，转动再带来 R / r 个 s。',
      en: 'Once s from travelling, plus R / r times s from turning.'
    },
    symbols: [
      ['s', { de: 'Weg der Achse in cm', zh: '轴心的路程，cm', en: 'distance of the axis in cm' }],
      ['R, r', { de: 'Radius der Scheibe und der Achse in cm', zh: '圆盘和轴的半径，cm', en: 'radius of the disc and of the axle in cm' }]
    ],
    example: { de: 'Einfache Dose, R = r: 20 cm · 2 = 40 cm.', zh: '普通罐子，R = r：20 cm × 2 = 40 cm。', en: 'Simple can, R = r: 20 cm · 2 = 40 cm.' }
  },
  mistakes: [
    {
      claim: { de: '„Das Lineal liegt auf der Dose, also kommen beide gleich weit.“', zh: '“尺子在罐子上，所以两者走得一样远。”', en: '“The ruler lies on the can, so both come equally far.”' },
      fix: {
        de: 'So wäre es auf einem Wagen. Auf einer Rolle schiebt die Drehung zusätzlich.',
        zh: '放在小车上才是这样。在滚筒上，转动还会额外推它。',
        en: 'That would be so on a cart. On a roller the turning pushes in addition.'
      }
    },
    {
      claim: { de: '„Alle Punkte eines rollenden Rades sind gleich schnell.“', zh: '“滚动的轮子上所有点一样快。”', en: '“All points of a rolling wheel are equally fast.”' },
      fix: {
        de: 'Über dem Boden gemessen reicht es von null unten bis zum Doppelten oben.',
        zh: '相对地面来说，从底端的零到顶端的两倍都有。',
        en: 'Measured over the ground it ranges from zero at the bottom to double at the top.'
      }
    },
    {
      claim: { de: '„Mit einer dickeren Dose kommt das Lineal weiter.“', zh: '“罐子越粗，尺子走得越远。”', en: '“With a thicker can the ruler comes further.”' },
      fix: { de: 'Nicht für denselben Weg der Achse. Es bleibt beim Doppelten.', zh: '轴心的路程相同时不会，总是两倍。', en: 'Not for the same way of the axis. It stays at twice as far.' }
    }
  ],
  life: {
    de: '**Raupenketten:** Bei einem Bagger liegt das untere Kettenstück still auf dem Boden. Das obere läuft doppelt so schnell nach vorn wie der Bagger.\n\n**Fahrradfotos:** Auf Bildern mit langer Belichtung sind die unteren Speichen scharf und die oberen verwischt, denn oben bewegt sich das Rad am schnellsten.\n\n**Große Steine:** Ob man in der Vorzeit Steinblöcke auf Rollen, Schlitten oder Schienen aus Holz zog, ist oft nicht geklärt. Die Rechnung mit den Rollen zeigt, wie viel Arbeit das Umlegen gewesen wäre.\n\n**Aufgabe zum Weiterdenken:** Zwei gleiche Münzen liegen nebeneinander. Eine rollt ohne Rutschen einmal ganz um die ruhende andere herum. Wie oft dreht sie sich dabei um sich selbst? Probiere es aus und suche eine Begründung.',
    zh: '**履带：** 挖掘机履带贴地的一段静止不动，上面那段以两倍于车身的速度向前跑。\n\n**自行车照片：** 长时间曝光的照片里，下面的辐条清晰，上面的模糊，因为轮子顶端运动得最快。\n\n**巨石：** 史前的人到底是用滚木、雪橇还是木轨搬运石块，许多情况下还没有弄清。滚木的计算表明，不断搬动滚木要费多少力气。\n\n**思考题：** 两枚相同的硬币并排放着。一枚绕着静止的另一枚无滑动地滚一整圈。它自己转了几圈？动手试试，并找出理由。',
    en: '**Caterpillar tracks:** on a digger the lower part of the track lies still on the ground. The upper part runs forward twice as fast as the digger.\n\n**Bicycle photos:** in pictures with a long exposure the lower spokes are sharp and the upper ones blurred, because the wheel moves fastest at the top.\n\n**Large stones:** whether stone blocks were moved on rollers, sledges or wooden rails in prehistoric times is often not settled. The calculation with the rollers shows how much work moving them would have been.\n\n**A problem to think about:** two equal coins lie side by side. One rolls once all the way round the other, which is at rest, without slipping. How often does it turn about itself? Try it out and look for a reason.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Fahrrad fährt 18 km/h. Wie schnell ist der oberste Punkt des Reifens über der Straße?',
        zh: '自行车以 18 km/h 行驶。轮胎最高点相对路面多快？',
        en: 'A bicycle travels at 18 km/h. How fast is the topmost point of the tyre over the road?'
      },
      options: [{ de: '36 km/h', zh: '36 km/h', en: '36 km/h' }, { de: '18 km/h', zh: '18 km/h', en: '18 km/h' }, { de: '9 km/h', zh: '9 km/h', en: '9 km/h' }],
      answer: 0,
      explain: { de: 'Oben addieren sich Fahren und Drehen: 18 + 18.', zh: '顶端前进和转动相加：18 + 18。', en: 'At the top travelling and turning add up: 18 + 18.' }
    },
    {
      q: {
        de: 'Die Scheibe ist dreimal so groß wie die Achse. Die Achse rollt 10 cm. Wie weit kommt das Brett oben?',
        zh: '圆盘是轴的三倍大。轴心滚 10 cm，上面的木板走多远？',
        en: 'The disc is three times as large as the axle. The axle rolls 10 cm. How far does the board on top come?'
      },
      options: [{ de: '30 cm', zh: '30 cm', en: '30 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '40 cm', zh: '40 cm', en: '40 cm' }],
      answer: 2,
      explain: { de: '10 · (1 + 3) = 40.', zh: '10 × (1 + 3) = 40。', en: '10 · (1 + 3) = 40.' }
    },
    {
      q: {
        de: 'Eine Kiste auf losen Rollen soll 8 m weit. Wie weit kommt eine Rolle, solange sie unter der Kiste ist?',
        zh: '散放滚木上的箱子要移动 8 m。一根一直在箱子下面的滚木走多远？',
        en: 'A crate on loose rollers is to move 8 m. How far does a roller come that stays under the crate all the time?'
      },
      options: [{ de: '8 m', zh: '8 m', en: '8 m' }, { de: '4 m', zh: '4 m', en: '4 m' }, { de: '16 m', zh: '16 m', en: '16 m' }],
      answer: 1,
      explain: { de: 'Immer halb so weit wie die Last.', zh: '总是重物路程的一半。', en: 'Always half as far as the load.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 2 * 10, note: '' },
    { v: 60, calc: () => 2 * 30, note: '' },
    { v: 45, calc: () => 15 * 3, note: '' },
    { v: 22.5, calc: () => 15 * 1.5, note: '' },
    { v: 2.4, calc: () => 2 * 1.2, note: '' },
    { v: 40, calc: () => 20 * 2, note: '' },
    { v: 36, calc: () => 18 + 18, note: '' },
    { v: 4, calc: () => 8 / 2, note: '' }
  ]
});
