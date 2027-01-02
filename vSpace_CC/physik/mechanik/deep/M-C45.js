/* M-C45 · Wissen: Der Schwerpunkt: ein Punkt für den ganzen Körper */
Lab.deep({
  id: 'M-C45',
  lead: {
    de: 'Ein wirbelnder Schläger sieht kompliziert aus. Wer auf den richtigen Punkt achtet, sieht nur noch einen geworfenen Ball. Derselbe Punkt verrät auch, wohin Bruchstücke fliegen.',
    zh: '旋转的球拍看起来很复杂。只要盯住正确的那个点，看到的就只是一个抛出的球。同一个点还能告诉你碎块飞向哪里。',
    en: 'A whirling racket looks complicated. If you watch the right point, you only see a thrown ball. The same point also tells you where fragments fly.'
  },
  seen: {
    de: '<table><tr><th>hinten : vorn</th><th>hinteres Stück</th><th>vorderes Stück</th><th>Schwerpunkt</th></tr><tr><td>1 : 1</td><td>20 m</td><td>60 m</td><td>40 m</td></tr><tr><td>2 : 1</td><td>20 m</td><td>80 m</td><td>40 m</td></tr><tr><td>3 : 1</td><td>20 m</td><td>100 m</td><td>40 m</td></tr></table>',
    zh: '<table><tr><th>后 : 前</th><th>后块</th><th>前块</th><th>重心</th></tr><tr><td>1 : 1</td><td>20 m</td><td>60 m</td><td>40 m</td></tr><tr><td>2 : 1</td><td>20 m</td><td>80 m</td><td>40 m</td></tr><tr><td>3 : 1</td><td>20 m</td><td>100 m</td><td>40 m</td></tr></table>',
    en: '<table><tr><th>rear : front</th><th>rear piece</th><th>front piece</th><th>centre of mass</th></tr><tr><td>1 : 1</td><td>20 m</td><td>60 m</td><td>40 m</td></tr><tr><td>2 : 1</td><td>20 m</td><td>80 m</td><td>40 m</td></tr><tr><td>3 : 1</td><td>20 m</td><td>100 m</td><td>40 m</td></tr></table>'
  },
  why: {
    de: '**Warum liegt der Schwerpunkt bei 15 cm?** Am Schwerpunkt gleichen sich die beiden Seiten aus wie an einer Wippe: 300 g · 15 cm = 100 g · 45 cm. Die Abstände verhalten sich umgekehrt wie die Massen, hier 1 : 3. Der Kopf ist dreimal so schwer, also liegt der Punkt dreimal so nah bei ihm.\n\n**Warum fliegt gerade dieser Punkt glatt?** Auf jedes Stück des Schlägers wirken sein Gewicht und die Kräfte der Nachbarstücke. Zu jeder Kraft eines Nachbarn gehört eine gleich große Gegenkraft auf ihn. Addiert man über den ganzen Schläger, fallen diese **inneren** Kräfte paarweise weg. Übrig bleibt das Gesamtgewicht. Der Schwerpunkt bewegt sich deshalb so, als säße dort die gesamte Masse.\n\n**Warum schlingert der Rest?** Auf den Schwerpunkt bezogen kann sich der starre Schläger nur drehen. Weil das Gewicht am Schwerpunkt kein Drehmoment hat, ändert sich der Drehschwung im Flug nicht. Ein Punkt am Griff beschreibt also einen Kreis um einen Punkt, der selbst eine Parabel fliegt. Zusammen ergibt das die wilde Spur.\n\n**Warum ändert die Drehung die Bahn nicht?** Für die Bahn zählen nur Abwurftempo und Abwurfrichtung **des Schwerpunkts**. Ohne Luft ist es egal, wie viel Drehung man dazugibt. Mit Luft stimmt das nicht mehr: Ein rotierender Fußball fliegt eine Kurve, weil die Luft eine **äußere** Kraft ausübt.\n\n**Warum gilt das auch beim Zerbrechen?** Auch die Kräfte beim Platzen sind innere Kräfte. Der gemeinsame Schwerpunkt merkt nichts davon und landet, wo der ganze Körper gelandet wäre. Wichtig ist, dass beide Stücke noch fliegen. Sobald eines den Boden berührt, kommt eine äußere Kraft dazu.\n\n**Warum landet das vordere Stück so weit?** Im höchsten Punkt fliegt der Körper waagerecht mit dem Tempo v. Das hintere Stück hat danach das Tempo null und fällt senkrecht. Sein ganzer Impuls geht auf das vordere über. Sind beide gleich schwer, fliegt dieses mit 2 · v. Es fällt genauso lange wie vorher und kommt in dieser Zeit doppelt so weit, 40 m statt 20 m. Zusammen mit den ersten 20 m sind das 60 m. Bei 2 : 1 ist es 3 · v, also 20 m + 60 m = 80 m.\n\n**Woher kommt die zusätzliche Energie?** Ein Körper mit der Masse 2m und dem Tempo v hat die Bewegungsenergie m · v². Danach hat ein Stück der Masse m das Tempo 2v, das sind 2 · m · v². Die Energie hat sich verdoppelt. Der Unterschied stammt aus dem, was den Körper geteilt hat, etwa aus einer gespannten Feder. Impuls bleibt erhalten, Bewegungsenergie muss es nicht.\n\n**Wie findet man den Schwerpunkt ohne Rechnung?** Lege den Schläger quer auf zwei ausgestreckte Finger und schiebe sie langsam zusammen. Sie treffen sich genau unter dem Schwerpunkt. Der Finger, der näher am Schwerpunkt ist, trägt mehr Gewicht, hat mehr Reibung und bleibt stehen, bis der andere aufgeholt hat.\n\n**Musterlösung: im Boot nach vorn gehen.** „Eine Person mit 50 kg geht in einem 100 kg schweren Boot 3 m vom Heck zum Bug. Anfangs ruht alles, den Widerstand des Wassers vernachlässigen wir. Wie weit verschiebt sich das Boot? Es wirken waagerecht nur innere Kräfte, also bleibt der gemeinsame Schwerpunkt am Ort. Verschiebt sich das Boot um x nach hinten, kommt die Person gegenüber dem Ufer nur 3 m − x nach vorn. Es gilt 50 · (3 − x) = 100 · x. Daraus folgt 150 = 150 · x, also x = 1 m.“\n\nDer häufigste Fehler ist, für die Person 3 m einzusetzen. Diese 3 m sind aber gegenüber dem Boot gemessen, und das Boot bewegt sich selbst.',
    zh: '**为什么重心在 15 cm 处？** 在重心处，两边像跷跷板一样平衡：300 g × 15 cm = 100 g × 45 cm。距离与质量成反比，这里是 1 : 3。拍头重三倍，所以重心离它近三倍。\n\n**为什么偏偏是这一点走得平滑？** 球拍的每一小块都受到自己的重力和相邻部分的力。邻块施加的每个力，都对应一个同样大的反作用力。把整支球拍加起来，这些**内力**成对抵消，只剩总重力。所以重心的运动，就像全部质量都集中在那里一样。\n\n**为什么其余部分摇摆？** 相对于重心，刚硬的球拍只能转动。重力对重心没有力矩，所以飞行中转动的“劲头”（角动量）不变。手柄上的一点绕着一个自己正沿抛物线飞行的点画圆，合起来就是那条乱糟糟的轨迹。\n\n**为什么转动不改变轨迹？** 决定轨迹的只有**重心**被抛出的速度和方向。没有空气时，加多少旋转都无所谓。有空气就不同了：旋转的足球会拐弯，因为空气施加了**外力**。\n\n**为什么碎裂时也成立？** 碎裂时的力也是内力。共同的重心毫不受影响，落在整个物体本来会落的地方。前提是两块都还在飞。只要有一块碰到地面，就有了外力。\n\n**为什么前块落得那么远？** 在最高点，物体以速度 v 水平飞行。之后后块的速度为零，竖直落下，它的动量全部给了前块。两块同样重时，前块以 2 × v 飞行。它下落的时间不变，所以走了两倍远，40 m 而不是 20 m。加上开头的 20 m，就是 60 m。2 : 1 时是 3 × v，即 20 m + 60 m = 80 m。\n\n**多出来的能量从哪里来？** 质量 2m、速度 v 的物体，动能是 m × v²。之后，质量 m 的一块速度为 2v，动能是 2 × m × v²，翻了一倍。差额来自使物体分开的东西，例如压紧的弹簧。动量守恒，动能却不一定。\n\n**不计算怎么找重心？** 把球拍横放在两根伸出的手指上，慢慢并拢手指，它们正好在重心下面相遇。离重心近的那根手指承受的重量大，摩擦也大，就停住不动，直到另一根赶上来。\n\n**标准解答：在船上向前走。** “一个 50 kg 的人在 100 kg 的船上从船尾走到船头，走了 3 m。开始时都静止，不计水的阻力。船移动了多远？水平方向只有内力，所以共同的重心不动。设船向后移动 x，人相对河岸只前进 3 m − x。于是 50 × (3 − x) = 100 × x，得 150 = 150 × x，所以 x = 1 m。”\n\n最常见的错误是给人代入 3 m。可那 3 m 是相对于船量的，而船自己也在动。',
    en: '**Why is the centre of mass at 15 cm?** At the centre of mass the two sides balance as on a seesaw: 300 g · 15 cm = 100 g · 45 cm. The distances are in the inverse ratio of the masses, here 1 : 3. The head is three times as heavy, so the point is three times as close to it.\n\n**Why does just this point fly smoothly?** On every piece of the racket act its weight and the forces of the neighbouring pieces. To every force of a neighbour belongs an equally large counterforce on that neighbour. If you add up over the whole racket, these **internal** forces cancel in pairs. The total weight remains. So the centre of mass moves as if the whole mass sat there.\n\n**Why does the rest wobble?** Relative to the centre of mass the rigid racket can only turn. Because the weight has no torque about the centre of mass, the angular momentum does not change in flight. So a point on the handle describes a circle around a point that itself flies along a parabola. Together this gives the wild track.\n\n**Why does the turning not change the path?** Only the launch speed and direction **of the centre of mass** count for the path. Without air it does not matter how much spin you add. With air this is no longer true: a spinning football flies along a curve, because the air exerts an **external** force.\n\n**Why does this also hold when something breaks?** The forces during the bursting are internal forces too. The common centre of mass notices nothing and lands where the whole body would have landed. It is important that both pieces are still flying. As soon as one touches the ground, an external force is added.\n\n**Why does the front piece land so far away?** At the highest point the body flies horizontally at the speed v. Afterwards the rear piece has the speed zero and falls straight down. Its whole momentum passes to the front one. If both are equally heavy, this one flies at 2 · v. It falls for just as long as before and gets twice as far in this time, 40 m instead of 20 m. Together with the first 20 m this is 60 m. For 2 : 1 it is 3 · v, so 20 m + 60 m = 80 m.\n\n**Where does the additional energy come from?** A body with the mass 2m and the speed v has the kinetic energy m · v². Afterwards a piece of mass m has the speed 2v, which is 2 · m · v². The energy has doubled. The difference comes from what split the body, for example a compressed spring. Momentum is conserved, kinetic energy need not be.\n\n**How do you find the centre of mass without calculating?** Lay the racket across two outstretched fingers and slowly move them together. They meet exactly below the centre of mass. The finger closer to the centre of mass carries more weight, has more friction and stays put until the other one has caught up.\n\n**Model solution: walking forward in a boat.** “A person of 50 kg walks 3 m from the stern to the bow in a boat of 100 kg. At first everything is at rest, and we neglect the resistance of the water. How far does the boat move? Horizontally only internal forces act, so the common centre of mass stays in place. If the boat moves back by x, the person comes forward only 3 m − x relative to the bank. We have 50 · (3 − x) = 100 · x. This gives 150 = 150 · x, so x = 1 m.”\n\nThe most common mistake is to put in 3 m for the person. But these 3 m are measured relative to the boat, and the boat moves itself.'
  },
  formula: {
    intro: { de: 'Zwei Punktmassen m₁ und m₂ haben den Abstand L:', zh: '两个质点 m₁ 和 m₂ 相距 L：', en: 'Two point masses m₁ and m₂ are the distance L apart:' },
    eq: 'a₁ = L · m₂ / (m₁ + m₂)',
    read: { de: 'Der Schwerpunkt liegt näher an der größeren Masse.', zh: '重心离质量大的那个更近。', en: 'The centre of mass is closer to the larger mass.' },
    symbols: [
      ['a₁', { de: 'Abstand des Schwerpunkts von m₁', zh: '重心到 m₁ 的距离', en: 'distance of the centre of mass from m₁' }],
      ['L', { de: 'Abstand der beiden Massen', zh: '两质点之间的距离', en: 'distance between the two masses' }],
      ['m₁, m₂', { de: 'die beiden Massen', zh: '两个质量', en: 'the two masses' }]
    ],
    example: {
      de: 'Kopf 300 g, Griff 100 g, L = 60 cm: a₁ = 60 cm · 100 : 400 = 15 cm.',
      zh: '拍头 300 g，手柄 100 g，L = 60 cm：a₁ = 60 cm × 100 ÷ 400 = 15 cm。',
      en: 'Head 300 g, handle 100 g, L = 60 cm: a₁ = 60 cm · 100 : 400 = 15 cm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Schwerpunkt ist immer die Mitte.“', zh: '“重心总在正中间。”', en: '“The centre of mass is always the middle.”' },
      fix: {
        de: 'Nur wenn die Masse gleichmäßig verteilt ist. Beim Schläger liegt er nahe am Kopf.',
        zh: '只有质量均匀分布时才是。球拍的重心靠近拍头。',
        en: 'Only if the mass is spread evenly. For the racket it lies near the head.'
      }
    },
    {
      claim: { de: '„Der Schwerpunkt liegt immer im Körper.“', zh: '“重心一定在物体内部。”', en: '“The centre of mass always lies inside the body.”' },
      fix: {
        de: 'Bei einem Ring liegt er im leeren Loch. Auch beim Hochsprung kann er knapp unter der Latte durchgehen, während der Körper darüber rollt.',
        zh: '圆环的重心就在中间的空洞里。跳高时，身体翻过横杆，重心也可能从横杆下方一点通过。',
        en: 'For a ring it lies in the empty hole. In the high jump too it can pass just below the bar while the body rolls over it.'
      }
    },
    {
      claim: { de: '„Das schwere Stück fliegt beim Zerplatzen weiter.“', zh: '“裂开时重的那块飞得更远。”', en: '“The heavy piece flies further when something bursts.”' },
      fix: {
        de: 'Gemessen vom Schwerpunkt ist es umgekehrt: Das leichte Stück ist weiter weg.',
        zh: '从重心量起正好相反：轻的那块离得更远。',
        en: 'Measured from the centre of mass it is the other way round: the light piece is further away.'
      }
    }
  ],
  life: {
    de: '**Hochsprung:** Beim Fosbury-Flop biegt sich der Körper um die Latte. Der Schwerpunkt muss dabei weniger hoch gehoben werden als bei aufrechtem Körper.\n\n**Erde und Mond:** Beide kreisen um ihren gemeinsamen Schwerpunkt. Er liegt etwa 4700 km vom Erdmittelpunkt entfernt, also noch im Inneren der Erde.\n\n**Katzen:** Eine fallende Katze kann sich in der Luft drehen, ihre Fallbahn aber nicht ändern.\n\n**Aufgabe zum Weiterdenken:** Ein Körper zerfällt im höchsten Punkt in zwei gleich schwere Stücke. Eines fliegt genau auf derselben Bahn **zurück** zum Abwurfpunkt. Der Abwurfpunkt liegt 20 m vor dem höchsten Punkt. Wo landet das andere Stück?',
    zh: '**跳高：** 背越式跳高时，身体绕着横杆弯过去，重心需要提升的高度比身体直立时小。\n\n**地球和月球：** 两者绕共同的重心转动。它离地心约 4700 km，仍在地球内部。\n\n**猫：** 下落的猫能在空中翻身，却改变不了下落的轨迹。\n\n**思考题：** 物体在最高点裂成同样重的两块。其中一块恰好沿原来的轨迹**返回**抛出点。抛出点与最高点水平相距 20 m。另一块落在哪里？',
    en: '**High jump:** in the Fosbury flop the body bends around the bar. The centre of mass has to be lifted less high than with an upright body.\n\n**Earth and Moon:** both orbit their common centre of mass. It lies about 4700 km from the centre of the Earth, so still inside the Earth.\n\n**Cats:** a falling cat can turn in the air, but it cannot change the path of its fall.\n\n**A problem to think about:** a body splits at the highest point into two equally heavy pieces. One flies exactly along the same path **back** to the launch point. The launch point lies 20 m before the highest point. Where does the other piece land?'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Kugeln, 2 kg und 6 kg, sitzen an den Enden einer leichten 80 cm langen Stange. Wie weit ist der Schwerpunkt von der 2-kg-Kugel entfernt?',
        zh: '一根 80 cm 长的轻杆两端有 2 kg 和 6 kg 的球。重心离 2 kg 的球多远？',
        en: 'Two balls of 2 kg and 6 kg sit at the ends of a light rod 80 cm long. How far is the centre of mass from the 2 kg ball?'
      },
      options: [{ de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '60 cm', zh: '60 cm', en: '60 cm' }],
      answer: 2,
      explain: { de: '80 · 6 : 8 = 60. Probe: 2 · 60 = 6 · 20.', zh: '80 × 6 ÷ 8 = 60。验算：2 × 60 = 6 × 20。', en: '80 · 6 : 8 = 60. Check: 2 · 60 = 6 · 20.' }
    },
    {
      q: {
        de: 'Eine Person mit 60 kg geht in einem ruhenden 180-kg-Boot 4 m nach vorn, ohne Wasserwiderstand. Wie weit rückt das Boot zurück?',
        zh: '60 kg 的人在静止的 180 kg 的船上向前走 4 m，不计水阻。船后退多远？',
        en: 'A person of 60 kg walks 4 m forward in a boat of 180 kg at rest, without water resistance. How far does the boat move back?'
      },
      options: [{ de: '1 m', zh: '1 m', en: '1 m' }, { de: '4/3 m', zh: '4/3 m', en: '4/3 m' }, { de: '3 m', zh: '3 m', en: '3 m' }],
      answer: 0,
      explain: { de: '60 · (4 − x) = 180 · x ergibt 240 = 240 · x.', zh: '60 × (4 − x) = 180 × x，得 240 = 240 × x。', en: '60 · (4 − x) = 180 · x gives 240 = 240 · x.' }
    },
    {
      q: { de: 'Was kann die Flugbahn des Schwerpunkts ändern?', zh: '什么能改变重心的飞行轨迹？', en: 'What can change the flight path of the centre of mass?' },
      options: [
        { de: 'eine Feder im Inneren, die sich entspannt', zh: '内部一根弹簧松开', en: 'a spring inside that is released' },
        { de: 'ein seitlicher Windstoß', zh: '一阵侧风', en: 'a gust of wind from the side' },
        { de: 'eine schnellere Drehung ohne Luft', zh: '没有空气时转得更快', en: 'faster turning without air' }
      ],
      answer: 1,
      explain: { de: 'Nur der Wind übt eine äußere Kraft aus.', zh: '只有风是外力。', en: 'Only the wind exerts an external force.' }
    }
  ],
  ledger: [
    { v: 15, calc: () => 60 * 100 / 400, note: '' },
    { v: 45, calc: () => 60 - 15, note: '' },
    { v: 60, calc: () => 20 + 2 * 20, note: '' },
    { v: 80, calc: () => 20 + 3 * 20, note: '' },
    { v: 100, calc: () => 20 + 4 * 20, note: '' },
    { v: 40, calc: () => (20 + 60) / 2, note: '' },
    { v: 150, calc: () => 50 * 3, note: '' },
    { v: 1, calc: () => 150 / 150, note: '' },
    { v: 4700, calc: () => Math.round(384400 * 0.0123 / 1.0123 / 100) * 100, note: '' },
    { v: 240, calc: () => 60 * 4, note: '' }
  ]
});
