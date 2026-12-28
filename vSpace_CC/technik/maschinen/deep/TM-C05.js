/* TM-C05 · Wissen: Quadrokopter */
Lab.deep({
  id: 'TM-C05',
  lead: {
    de: 'Vier Motoren, vier starre Rotoren und ein Chip, der schneller reagiert als jeder Pilot: mehr bewegliche Teile hat eine Drohne nicht.',
    zh: '四个电机，四个固定桨距的旋翼，还有一块反应比任何飞行员都快的芯片：无人机的活动部件就只有这些。',
    en: 'Four motors, four rigid rotors and a chip that reacts faster than any pilot: a drone has no more moving parts than that.'
  },
  seen: {
    de: 'Eine Drohne von 1 kg, Gewicht 9,8 N:\n\n<table><tr><th>Umdrehungen pro Minute</th><th>Auftrieb</th><th>Ergebnis</th></tr><tr><td>3000</td><td>2,5 N</td><td>bleibt am Boden</td></tr><tr><td>6000</td><td>9,8 N</td><td>schwebt</td></tr><tr><td>9000</td><td>22,1 N</td><td>steigt schnell</td></tr></table>\n\nDrehten sich alle Rotoren gleich herum, drehte sich der Körper dagegen. Liefen die hinteren schneller, flog sie vorwärts. Liefen die roten schneller, drehte sie sich im Uhrzeigersinn.',
    zh: '一架 1 kg 的无人机，重力 9.8 N：\n\n<table><tr><th>每分钟转数</th><th>升力</th><th>结果</th></tr><tr><td>3000</td><td>2.5 N</td><td>停在地上</td></tr><tr><td>6000</td><td>9.8 N</td><td>悬停</td></tr><tr><td>9000</td><td>22.1 N</td><td>快速上升</td></tr></table>\n\n所有旋翼同向时，机身就朝反方向转。后面的转得快，它就向前飞。红色的转得快，它就顺时针转。',
    en: 'A drone of 1 kg, weight 9.8 N:\n\n<table><tr><th>turns per minute</th><th>lift</th><th>result</th></tr><tr><td>3000</td><td>2.5 N</td><td>stays on the ground</td></tr><tr><td>6000</td><td>9.8 N</td><td>hovers</td></tr><tr><td>9000</td><td>22.1 N</td><td>climbs fast</td></tr></table>\n\nWhen all the rotors turned the same way, the body turned the other way. When the rear ones ran faster, it flew forwards. When the red ones ran faster, it turned clockwise.'
  },
  why: {
    de: '**Woher kommt der Auftrieb?** Der Rotor wirft Luft nach unten. Dafür muss er sie nach unten drücken, und die Luft drückt ebenso stark zurück nach oben. Ohne Luft geht nichts: Auf dem Mond bliebe jede Drohne liegen.\n\n**Warum wächst er mit dem Quadrat der Drehzahl?** Doppelt so schnelle Rotoren erfassen in jeder Sekunde doppelt so viel Luft. Und sie geben jedem Kilogramm davon die doppelte Geschwindigkeit. Zusammen macht das 2 · 2 = 4.\n\n**Warum dreht sich der Körper gegen den Rotor?** Der Motor sitzt zwischen beiden und kann sich nur abstoßen. Er dreht den Rotor in die eine Richtung und wird selbst in die andere gedrückt. Man nennt das [[gegendrehmoment|Gegendrehmoment]]. Beim Schweben hält es genau dem Luftwiderstand der Rotorblätter das Gleichgewicht.\n\n**Warum sitzen gleich drehende Rotoren schräg gegenüber?** Damit man die Bewegungen getrennt steuern kann. Will man nach vorn kippen, werden hinten ein roter und ein blauer Rotor schneller. Ihre Gegendrehmomente heben sich weiterhin auf, und der Körper dreht sich dabei nicht.\n\n**Warum bewegt sie sich, wenn sie sich neigt?** Der Auftrieb steht immer senkrecht auf den Rotoren. Neigt sich die Drohne, zeigt er schräg: Ein Teil trägt sie noch, ein Teil schiebt sie zur Seite. Ein [[kraefteparallelogramm|Kräfteparallelogramm]] zeigt, wie viel.\n\n**Warum sinkt sie dabei ein wenig?** Der tragende Teil ist jetzt kleiner. Bei 30 Grad Neigung braucht sie rund 15 Prozent mehr Auftrieb, um die Höhe zu halten. Der Computer gibt deshalb automatisch mehr Drehzahl dazu.\n\n**Wie bremst sie?** Es gibt keine Bremse. Sie neigt sich in die Gegenrichtung und schiebt, bis sie steht.\n\n**Warum fliegt sie nicht ohne Computer?** Stelle einen Besen auf die Handfläche: Kippt er ein wenig, kippt er immer weiter. So ist es auch hier. Ein Windstoß neigt die Drohne, und nichts richtet sie von allein wieder auf. Der Computer muss ständig eingreifen.\n\n**Wie merkt er die Neigung?** Auf dem Chip schwingen winzige Plättchen. Dreht sich die Drohne, werden sie seitlich abgelenkt, und daraus berechnet der Sensor die Drehung. Ein zweiter Sensor misst, wo unten ist. In deinem Handy sitzt beides auch.\n\n**Wie rechnet er die Korrektur aus?** Er schaut auf drei Dinge: Wie schief ist es jetzt? Wie schnell wird es schiefer? Und wie lange war es schon schief? Aus allen drei mischt er die neue Drehzahl. Dieser Regler heißt PID und steckt auch in Heizungen und Tempomaten.\n\n**Warum sind Drohnen so klein?** Ein kleiner Rotor ist leicht und ändert seine Drehzahl in Bruchteilen einer Sekunde. Ein großer ist zu träge dafür. Hubschrauber verstellen deshalb den Winkel der Blätter statt der Drehzahl.\n\n**Warum ist nach 20 bis 30 Minuten Schluss?** Schweben kostet ständig Leistung, auch wenn sich nichts bewegt. Ein größerer Akku bringt mehr Energie, aber auch mehr Gewicht, das wieder mehr Leistung verlangt.',
    zh: '**升力从哪来？** 旋翼把空气往下推。空气也以同样大的力把它往上顶。没有空气就什么都不行：在月球上，任何无人机都飞不起来。\n\n**为什么与转速的平方成正比？** 旋翼快一倍，每秒抓到的空气多一倍，每千克空气得到的速度也快一倍。合起来就是 2 · 2 = 4。\n\n**机身为什么朝旋翼的反方向转？** 电机夹在两者中间，只能靠互相推。它把旋翼往一边转，自己就被推向另一边。这叫[[gegendrehmoment|反扭矩]]。悬停时，它正好和桨叶受到的空气阻力平衡。\n\n**同向的旋翼为什么放在斜对角？** 这样各种动作才能分开控制。要向前倾，后面一个红的和一个蓝的同时加快，它们的反扭矩仍然互相抵消，机身就不会跟着转。\n\n**倾斜时为什么会移动？** 升力总是垂直于旋翼平面。机身一斜，升力也斜了：一部分继续托住它，一部分把它往旁边推。各有多少，用[[kraefteparallelogramm|力的平行四边形]]就能看出来。\n\n**这时为什么会往下掉一点？** 因为托住它的那部分变小了。倾斜 30 度时，要保持高度，升力得增加大约 15 %。所以计算机会自动提高转速。\n\n**它怎样刹车？** 没有刹车。它朝反方向倾斜，一直推到停下来。\n\n**没有计算机为什么飞不了？** 把扫帚竖在手掌上：稍微一歪，就越歪越厉害。这里也一样。一阵风让无人机倾斜，没有什么能让它自己恢复，计算机必须不停地修正。\n\n**它怎么知道自己歪了？** 芯片上有微小的薄片在振动。无人机一转动，薄片就被推向一侧，传感器由此算出转动。另一个传感器测出哪边是下。你的手机里也有这两样东西。\n\n**它怎样算出修正量？** 它看三件事：现在歪了多少？歪得有多快？已经歪了多久？把三者混合，得出新的转速。这种调节器叫 PID，暖气和汽车定速巡航里也有。\n\n**无人机为什么都这么小？** 小旋翼很轻，几分之一秒就能改变转速，大旋翼惯性太大，做不到。所以直升机改变的是桨叶的角度，而不是转速。\n\n**为什么只能飞 20 到 30 分钟？** 就算停着不动，悬停也一直在消耗功率。电池大一些，能量多了，但重量也多了，又需要更大的功率。',
    en: '**Where does the lift come from?** The rotor throws air downwards. For this it has to push it down, and the air pushes back up just as strongly. Without air nothing works: on the Moon every drone would stay on the ground.\n\n**Why does it grow with the square of the speed?** Rotors twice as fast catch twice as much air every second. And they give every kilogram of it twice the speed. Together this makes 2 · 2 = 4.\n\n**Why does the body turn against the rotor?** The motor sits between the two and can only push off. It turns the rotor in one direction and is itself pushed in the other. This is called [[gegendrehmoment|reaction torque]]. In hovering it exactly balances the air resistance of the rotor blades.\n\n**Why do rotors with the same direction sit diagonally opposite each other?** So that the movements can be controlled separately. To tilt forwards, one red and one blue rotor at the rear become faster. Their reaction torques still cancel, and the body does not turn in the process.\n\n**Why does it move when it tilts?** The lift is always perpendicular to the rotors. If the drone tilts, the lift points at an angle: one part still carries it, one part pushes it sideways. A [[kraefteparallelogramm|parallelogram of forces]] shows how much.\n\n**Why does it sink a little in doing so?** The part that carries it is now smaller. When tilted by 30 degrees it needs about 15 per cent more lift to keep its height. So the computer automatically adds more speed.\n\n**How does it brake?** There is no brake. It tilts in the opposite direction and pushes until it stands still.\n\n**Why does it not fly without a computer?** Put a broom upright on the palm of your hand: if it tips a little, it goes on tipping. It is the same here. A gust of wind tilts the drone, and nothing sets it upright again by itself. The computer has to step in constantly.\n\n**How does it notice the tilt?** Tiny plates vibrate on the chip. If the drone turns, they are deflected sideways, and from this the sensor works out the rotation. A second sensor measures where down is. Your phone has both of these too.\n\n**How does it work out the correction?** It looks at three things: how tilted is it now? How fast is it getting more tilted? And how long has it been tilted already? From all three it mixes the new speed. This controller is called PID and is also found in heating systems and cruise controls.\n\n**Why are drones so small?** A small rotor is light and changes its speed in fractions of a second. A large one is too inert for that. That is why helicopters change the angle of the blades instead of the speed.\n\n**Why is it over after 20 to 30 minutes?** Hovering constantly costs power, even if nothing moves. A larger battery brings more energy but also more weight, which again demands more power.'
  },
  formula: {
    intro: { de: 'Wie viel Auftrieb liefert ein Rotor bei einer anderen Drehzahl?', zh: '转速改变后，旋翼的升力是多少？', en: 'How much lift does a rotor supply at a different speed?' },
    eq: { de: 'F₂ = F₁ · (n₂ : n₁)²', zh: 'F₂ = F₁ · (n₂ : n₁)²', en: 'F₂ = F₁ · (n₂ : n₁)²' },
    read: {
      de: 'Teile die neue Drehzahl durch die alte, quadriere das Ergebnis und multipliziere es mit dem alten Auftrieb.',
      zh: '新转速除以旧转速，平方，再乘以原来的升力。',
      en: 'Divide the new speed by the old one, square the result and multiply it by the old lift.'
    },
    symbols: [
      ['F₁, F₂', { de: 'Auftrieb vorher und nachher, in N', zh: '之前和之后的升力，单位 N', en: 'lift before and after, in N' }],
      ['n₁, n₂', { de: 'Drehzahl vorher und nachher', zh: '之前和之后的转速', en: 'speed before and after' }]
    ],
    example: {
      de: 'Unsere Drohne schwebt bei 6000 Umdrehungen mit 9,8 N. Nun trägt sie zusätzlich eine Kamera von 0,44 kg.\n\n1. Neues Gewicht: 1,44-mal so viel wie vorher\n\n2. Nötige Drehzahl: √1,44 = 1,2-mal so hoch, also 1,2 · 6000 = 7200\n\n3. Die Leistung wächst mit der dritten Potenz: 1,2 · 1,2 · 1,2 = 1,73-mal so viel\n\n4. Reichte der Akku vorher 26 Minuten, sind es jetzt nur 26 : 1,73 = 15 Minuten',
      zh: '我们的无人机在 6000 转时悬停，升力 9.8 N。现在再装上一台 0.44 kg 的相机。\n\n1. 新的重量：原来的 1.44 倍\n\n2. 需要的转速：√1.44 = 1.2 倍，即 1.2 · 6000 = 7200\n\n3. 功率按三次方增长：1.2 · 1.2 · 1.2 = 1.73 倍\n\n4. 电池原来能用 26 分钟，现在只有 26 : 1.73 = 15 分钟',
      en: 'Our drone hovers at 6000 turns with 9.8 N. Now it carries a camera of 0.44 kg in addition.\n\n1. New weight: 1.44 times as much as before\n\n2. Speed needed: √1.44 = 1.2 times as high, so 1.2 · 6000 = 7200\n\n3. The power grows with the third power: 1.2 · 1.2 · 1.2 = 1.73 times as much\n\n4. If the battery lasted 26 minutes before, it is now only 26 : 1.73 = 15 minutes'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Zum Vorwärtsfliegen drehen die vorderen Rotoren schneller, sie ziehen ja.“',
        zh: '“向前飞时前面的旋翼更快，因为它们在拉。”',
        en: '"For flying forwards the front rotors turn faster, for they pull."'
      },
      fix: {
        de: 'Die hinteren drehen schneller. Dadurch neigt sich die Drohne nach vorn, und der ganze Auftrieb zieht schräg nach vorn.',
        zh: '是后面的更快。这样机身前倾，全部升力斜着往前拉。',
        en: 'The rear ones turn faster. This tilts the drone forwards, and the whole lift pulls slantwise ahead.'
      }
    },
    {
      claim: { de: '„Beim Schweben arbeiten die Motoren nicht.“', zh: '“悬停时电机不做功。”', en: '"In hovering the motors do no work."' },
      fix: {
        de: 'Sie beschleunigen ständig neue Luft nach unten. Genau das leert den Akku.',
        zh: '它们不停地把新的空气往下加速，电池就是这样耗光的。',
        en: 'They constantly accelerate new air downwards. This is exactly what drains the battery.'
      }
    },
    {
      claim: {
        de: '„Vier Rotoren sind sicherer als einer, denn einer darf ausfallen.“',
        zh: '“四个旋翼比一个安全，坏一个也没关系。”',
        en: '"Four rotors are safer than one because one may fail."'
      },
      fix: {
        de: 'Fällt einer aus, kippt eine normale Drohne sofort. Erst mit sechs oder acht Rotoren gibt es Reserve.',
        zh: '坏一个，普通无人机马上就翻。要有六个或八个旋翼才有备份。',
        en: 'If one fails, a normal drone tips over at once. Only with six or eight rotors is there a reserve.'
      }
    },
    {
      claim: { de: '„Doppelte Drehzahl, doppelter Auftrieb.“', zh: '“转速加倍，升力加倍。”', en: '"Twice the speed, twice the lift."' },
      fix: { de: 'Es ist das Vierfache.', zh: '是四倍。', en: 'It is four times as much.' }
    }
  ],
  life: {
    de: '**Bürostuhl.** Setz dich auf einen Drehstuhl, nimm ein laufendes Fahrradrad an der Achse in die Hände und bremse es ab. Du drehst dich mit. Drehmomente treten immer paarweise auf.\n\n**Besen balancieren.** Dein Auge misst, dein Gehirn rechnet, deine Hand korrigiert. Das ist genau der Regelkreis einer Drohne.\n\n**Handy als Wasserwaage.** Öffne eine Wasserwaagen-App: Der Neigungssensor darin arbeitet wie der in einer Drohne.\n\n**Regeln.** In Deutschland brauchst du für die meisten Drohnen mit Kamera eine Registrierung. Über Menschenmengen, Unfallstellen und in der Nähe von Flughäfen darfst du nicht fliegen.',
    zh: '**转椅。** 坐在转椅上，双手握住一只正在旋转的自行车轮的轴，然后把它刹住。你会跟着转起来。力矩总是成对出现。\n\n**竖扫帚。** 眼睛测量，大脑计算，手来修正。这正是无人机的控制回路。\n\n**手机水平仪。** 打开水平仪应用：里面的倾斜传感器和无人机里的一样工作。\n\n**规定。** 在德国，大多数带相机的无人机都需要登记。不能在人群上空、事故现场和机场附近飞行。',
    en: '**Office chair.** Sit on a swivel chair, take a spinning bicycle wheel by its axle in your hands and brake it. You turn along with it. Torques always come in pairs.\n\n**Balancing a broom.** Your eye measures, your brain calculates, your hand corrects. This is exactly the control loop of a drone.\n\n**Phone as a spirit level.** Open a spirit level app: the tilt sensor in it works like the one in a drone.\n\n**Rules.** In Germany most drones with a camera require registration. You may not fly over crowds, accident sites and near airports.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Drohne mit doppeltem Gewicht soll mit denselben Rotoren schweben. Die Drehzahl muss etwa … sein.',
        zh: '重量加倍的无人机要用同样的旋翼悬停。转速大约要是原来的……',
        en: 'A drone with twice the weight is to hover with the same rotors. The speed has to be about …'
      },
      options: [
        { de: '2-mal so hoch', zh: '2 倍', en: '2 times as high' },
        { de: '1,4-mal so hoch', zh: '1.4 倍', en: '1.4 times as high' },
        { de: '4-mal so hoch', zh: '4 倍', en: '4 times as high' }
      ],
      answer: 1,
      explain: { de: '1,4 · 1,4 ist ungefähr 2.', zh: '1.4 · 1.4 大约是 2。', en: '1.4 · 1.4 is roughly 2.' }
    },
    {
      q: {
        de: 'Die blauen Rotoren drehen sich im Uhrzeigersinn. Laufen sie schneller und die roten langsamer, dreht sich der Körper …',
        zh: '蓝色旋翼顺时针转。它们加快、红色的减慢时，机身……',
        en: 'The blue rotors turn clockwise. If they run faster and the red ones slower, the body turns …'
      },
      options: [
        { de: 'im Uhrzeigersinn', zh: '顺时针转', en: 'clockwise' },
        { de: 'gar nicht', zh: '不转', en: 'not at all' },
        { de: 'gegen den Uhrzeigersinn', zh: '逆时针转', en: 'anticlockwise' }
      ],
      answer: 2,
      explain: { de: 'Immer entgegen den Rotoren, die stärker angetrieben werden.', zh: '总是和驱动更强的旋翼方向相反。', en: 'Always against the rotors that are driven more strongly.' }
    },
    {
      q: { de: 'Warum kann eine Drohne nicht auf dem Mond fliegen?', zh: '无人机为什么不能在月球上飞？', en: 'Why can a drone not fly on the Moon?' },
      options: [
        { de: 'Weil es dort keine Luft gibt.', zh: '因为那里没有空气。', en: 'Because there is no air there.' },
        { de: 'Weil dort die Schwerkraft fehlt.', zh: '因为那里没有重力。', en: 'Because there is no gravity there.' },
        { de: 'Weil es dort zu kalt ist.', zh: '因为那里太冷。', en: 'Because it is too cold there.' }
      ],
      answer: 0,
      explain: {
        de: 'Auf dem Mars gibt es eine sehr dünne Luft, dort flog schon ein kleiner Hubschrauber.',
        zh: '火星上有很稀薄的空气，那里已经飞过一架小直升机。',
        en: 'Mars has very thin air, and a small helicopter has already flown there.'
      }
    }
  ],
  ledger: [
    { v: 2.5, calc: () => 9.81 / 4, note: 'rounded' },
    { v: 22.1, calc: () => 9.81 * 2.25, note: 'rounded' },
    { v: 1.44, calc: () => 1 + 0.44, note: '' },
    { v: 1.2, calc: () => Math.sqrt(1.44), note: '' },
    { v: 7200, calc: () => 1.2 * 6000, note: '' },
    { v: 1.73, calc: () => 1.2 ** 3, note: 'rounded' },
    { v: 15, calc: () => 26 / 1.73, note: 'rounded' },
    { v: 1.4, calc: () => Math.SQRT2, note: 'rounded' },
    { v: 15.5, calc: () => (1 / Math.cos(Math.PI / 6) - 1) * 100, note: 'per cent, text: about 15' }
  ]
});
