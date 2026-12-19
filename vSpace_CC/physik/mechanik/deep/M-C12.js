/* M-C12 · Wissen: Rückstoß / 反冲 / Recoil */
Lab.deep({
  id: 'M-C12',
  lead: {
    de: 'Wer etwas nach vorn wegstößt, wird selbst nach hinten gestoßen: der [[rueckstoss|Rückstoß]]. Aus der Ruhe heraus ist das Produkt aus Masse und Geschwindigkeit für beide gleich groß: **m · v = M · v′**. Ein schwerer Ball oder ein leichter Werfer ergeben deshalb einen großen Rückstoß.',
    zh: '谁把东西向前推出去，自己就会被向后推：这就是[[rueckstoss|反冲]]。从静止开始，两者的质量与速度之积一样大：**m · v = M · v′**。所以球重或抛球者轻，反冲就大。',
    en: 'Whoever pushes something forwards is pushed backwards themselves: the [[rueckstoss|recoil]]. Starting from rest, the product of mass and speed is equally large for both: **m · v = M · v′**. A heavy ball or a light thrower therefore gives a large recoil.'
  },
  seen: {
    de: `Ein Skater mit der Masse M = 50 kg stand still auf einem leicht rollenden Brett. Reibung haben wir vernachlässigt. Er warf einen Medizinball nach vorn, und der Ball flog in dieser Simulation immer mit 10 m/s weg. Der Skater rollte dabei nach hinten; im Bild zeigt ein blauer Pfeil, wie schnell.

Dann hast du die Ballmasse m verändert und die Rückstoßgeschwindigkeit v′ abgelesen. So sah deine Tabelle aus (M = 50 kg):

<table><tr><th>Ball m</th><th>m · v</th><th>Skater v′</th></tr><tr><td>1 kg</td><td>10 kg·m/s</td><td>0,2 m/s</td></tr><tr><td>2 kg</td><td>20 kg·m/s</td><td>0,4 m/s</td></tr><tr><td>4 kg</td><td>40 kg·m/s</td><td>0,8 m/s</td></tr></table>

Doppelte Ballmasse – doppelte Rückstoßgeschwindigkeit. Das war auch die richtige Antwort bei deiner Vorhersage.

Danach hast du den Ball gleich gelassen (2 kg) und den Skater schwerer gemacht. Bei 80 kg rollte er nur noch mit 0,25 m/s zurück, bei 50 kg waren es 0,4 m/s. Der Ball bekam jedes Mal dieselben 10 m/s, aber die gleiche Menge „Wucht“ verteilte sich auf mehr Masse.`,
    zh: `一个质量 M = 50 kg 的滑板者静止地站在容易滚动的滑板上。我们忽略了摩擦。他把一个实心球向前抛出，在这个模拟中球总是以 10 m/s 飞出。滑板者因此向后滑；画面里一根蓝色箭头显示他有多快。

然后你改变球的质量 m，读出反冲速度 v′。你的表格是这样的（M = 50 kg）：

<table><tr><th>球 m</th><th>m · v</th><th>滑板者 v′</th></tr><tr><td>1 kg</td><td>10 kg·m/s</td><td>0.2 m/s</td></tr><tr><td>2 kg</td><td>20 kg·m/s</td><td>0.4 m/s</td></tr><tr><td>4 kg</td><td>40 kg·m/s</td><td>0.8 m/s</td></tr></table>

球的质量加倍，反冲速度也加倍。这也是你预测题的正确答案。

之后你保持球不变（2 kg），把滑板者换成更重的。80 kg 时他只以 0.25 m/s 向后滑，50 kg 时是 0.4 m/s。球每次都得到同样的 10 m/s，但同样多的“冲劲”被分给了更大的质量。`,
    en: `A skater of mass M = 50 kg stood still on an easily rolling board. We ignored friction. The skater threw a medicine ball forwards, and in this simulation the ball always flew off at 10 m/s. The skater rolled backwards; in the picture a blue arrow shows how fast.

Then you changed the ball mass m and read off the recoil speed v′. Your table looked like this (M = 50 kg):

<table><tr><th>Ball m</th><th>m · v</th><th>Skater v′</th></tr><tr><td>1 kg</td><td>10 kg·m/s</td><td>0.2 m/s</td></tr><tr><td>2 kg</td><td>20 kg·m/s</td><td>0.4 m/s</td></tr><tr><td>4 kg</td><td>40 kg·m/s</td><td>0.8 m/s</td></tr></table>

Double the ball mass – double the recoil speed. That was also the right answer to your prediction.

After that you kept the ball the same (2 kg) and made the skater heavier. At 80 kg the skater rolled back at only 0.25 m/s, at 50 kg it was 0.4 m/s. The ball got the same 10 m/s each time, but the same amount of "oomph" was shared by more mass.`
  },
  why: {
    de: `Beim Wurf drückt der Skater auf den Ball. Nach dem Wechselwirkungsprinzip (drittes newtonsches Gesetz) drückt der Ball **genauso stark** zurück, nur in die Gegenrichtung. Die beiden Kräfte greifen an verschiedenen Körpern an: eine am Ball, eine am Skater. Deshalb heben sie sich nicht auf. Sie wirken auch genau gleich lang, nämlich solange die Hand den Ball berührt.

Gleiche Kraft über gleiche Zeit bedeutet gleichen „Kraftstoß“. Er macht aus der Ruhe beim Ball die Bewegung mit m · v und beim Skater die Bewegung mit M · v′ in die Gegenrichtung. Beide Produkte sind gleich groß. Das Produkt aus Masse und Geschwindigkeit heißt [[impuls|Impuls]]. Zählt man die Richtungen mit (nach vorn plus, nach hinten minus), dann ist der Gesamtimpuls vor dem Wurf null und nach dem Wurf wieder null. Das ist der [[impulserhaltung|Impulserhaltungssatz]], hier in seiner einfachsten Form. Er gilt nur, wenn von außen keine Kraft in Wurfrichtung wirkt. Darum haben wir die Reibung vernachlässigt.

Aus m · v = M · v′ folgt: Die Geschwindigkeit ist umgekehrt proportional zur Masse. Der leichtere Körper wird schneller. Beim Ball ist das Verhältnis von Ball zu Skater 2 kg zu 50 kg, also 1 zu 25. Der Skater ist 25-mal so schwer, also rollt er 25-mal langsamer als der Ball fliegt: 10 m/s : 25 = 0,4 m/s.

Dieser Vorgang braucht keine Luft. Ball und Skater drücken sich gegenseitig auseinander, an nichts anderem stoßen sie sich ab. Deshalb funktioniert der Rückstoß auch im luftleeren Weltraum.`,
    zh: `抛球时，滑板者推球。根据相互作用原理（牛顿第三定律），球以**同样大的力**反推他，只是方向相反。这两个力作用在不同的物体上：一个在球上，一个在滑板者上，所以它们不会互相抵消。它们的作用时间也完全相同，就是手接触球的那段时间。

相同的力作用相同的时间，就是相同的“冲量”。它使球从静止变为 m · v 的运动，使滑板者变为反方向的 M · v′ 的运动。两个乘积一样大。质量与速度的乘积叫[[impuls|动量]]。如果把方向也算进去（向前为正，向后为负），抛球前总动量为零，抛球后总动量仍为零。这就是[[impulserhaltung|动量守恒定律]]最简单的形式。它只在外界没有沿抛出方向的力时成立，所以我们忽略了摩擦。

由 m · v = M · v′ 可知：速度与质量成反比，较轻的物体更快。球与滑板者的质量比是 2 kg 比 50 kg，即 1 比 25。滑板者重 25 倍，所以他滑得比球飞得慢 25 倍：10 m/s ÷ 25 = 0.4 m/s。

这个过程不需要空气。球和滑板者只是互相把对方推开，并不靠别的东西借力。所以反冲在没有空气的太空里也有效。`,
    en: `When throwing, the skater pushes on the ball. By the interaction principle (Newton's third law) the ball pushes back **just as hard**, only in the opposite direction. The two forces act on different bodies: one on the ball, one on the skater. That is why they do not cancel. They also act for exactly the same time, namely as long as the hand touches the ball.

The same force for the same time means the same "impulse of force". It turns rest into the motion m · v for the ball and into the motion M · v′ in the opposite direction for the skater. Both products are equally large. The product of mass and speed is called [[impuls|momentum]]. If you count directions (forwards plus, backwards minus), the total momentum is zero before the throw and zero again after it. This is the [[impulserhaltung|law of conservation of momentum]] in its simplest form. It holds only if no outside force acts along the direction of the throw. That is why we ignored friction.

From m · v = M · v′ it follows: speed is inversely proportional to mass. The lighter body becomes faster. The ratio of ball to skater is 2 kg to 50 kg, that is 1 to 25. The skater is 25 times as heavy, so the skater rolls 25 times more slowly than the ball flies: 10 m/s ÷ 25 = 0.4 m/s.

This process needs no air. Ball and skater simply push each other apart; they push off against nothing else. That is why recoil also works in airless space.`
  },
  formula: {
    intro: {
      de: 'Aus der Ruhe heraus sind die Beträge der Impulse von Ball und Skater gleich. Daraus ergibt sich die Rückstoßgeschwindigkeit.',
      zh: '从静止开始，球和滑板者的动量大小相等。由此得出反冲速度。',
      en: 'Starting from rest, the magnitudes of the momenta of ball and skater are equal. From this follows the recoil speed.'
    },
    eq: 'm · v = M · v′   →   v′ = m · v / M',
    read: {
      de: 'Ballmasse mal Ballgeschwindigkeit gleich Skatermasse mal Rückstoßgeschwindigkeit; also v′ gleich m mal v durch M.',
      zh: '球的质量乘球的速度，等于滑板者的质量乘反冲速度；所以 v′ 等于 m 乘 v 除以 M。',
      en: 'ball mass times ball speed equals skater mass times recoil speed; so v′ equals m times v divided by M.'
    },
    symbols: [
      ['m', { de: 'Masse des Balls in kg', zh: '球的质量，单位 kg', en: 'mass of the ball in kg' }],
      ['v', { de: 'Geschwindigkeit des Balls in m/s (im Labor 10 m/s)', zh: '球的速度，单位 m/s（实验中为 10 m/s）', en: 'speed of the ball in m/s (10 m/s in the lab)' }],
      ['M', { de: 'Masse des Skaters in kg', zh: '滑板者的质量，单位 kg', en: 'mass of the skater in kg' }],
      ['v′', { de: 'Rückstoßgeschwindigkeit des Skaters in m/s, entgegengesetzt zum Ball', zh: '滑板者的反冲速度，单位 m/s，方向与球相反', en: 'recoil speed of the skater in m/s, opposite to the ball' }]
    ],
    example: {
      de: `Skater M = 70 kg, Ball m = 5 kg, v = 10 m/s: v′ = 5 kg · 10 m/s / 70 kg = 50 / 70 m/s ≈ **0,71 m/s**. Das zeigt auch das Labor, auf zwei Stellen gerundet.

Kontrolle mit den Impulsen: Ball 5 kg · 10 m/s = 50 kg·m/s. Skater 70 kg · 0,714 m/s = 50 kg·m/s. Beide sind gleich groß.

Wichtig: m und M müssen in derselben Einheit stehen, hier kg. Nur dann steht rechts eine Geschwindigkeit in m/s.`,
      zh: `滑板者 M = 70 kg，球 m = 5 kg，v = 10 m/s：v′ = 5 kg · 10 m/s ÷ 70 kg = 50 ÷ 70 m/s ≈ **0.71 m/s**。实验里显示的也是这个值，保留两位小数。

用动量检验：球 5 kg · 10 m/s = 50 kg·m/s。滑板者 70 kg · 0.714 m/s = 50 kg·m/s。两者一样大。

注意：m 和 M 必须用同一个单位，这里是 kg。这样右边得到的才是以 m/s 为单位的速度。`,
      en: `Skater M = 70 kg, ball m = 5 kg, v = 10 m/s: v′ = 5 kg · 10 m/s / 70 kg = 50 / 70 m/s ≈ **0.71 m/s**. The lab shows this too, rounded to two decimals.

Check with the momenta: ball 5 kg · 10 m/s = 50 kg·m/s. Skater 70 kg · 0.714 m/s = 50 kg·m/s. Both are equally large.

Important: m and M must be in the same unit, here kg. Only then does a speed in m/s come out on the right.`
    },
    deeper: {
      de: 'Der Ball hat die Bewegungsenergie ½ · 2 kg · (10 m/s)² = 100 J, der Skater nur ½ · 50 kg · (0,4 m/s)² = 4 J. Impuls und Energie verhalten sich also verschieden: Die Impulse sind gleich groß, die Energien nicht. Die Energie stammt aus den Muskeln des Werfers, nicht aus dem Impulserhaltungssatz.',
      zh: '球的动能是 ½ · 2 kg · (10 m/s)² = 100 J，滑板者只有 ½ · 50 kg · (0.4 m/s)² = 4 J。动量和能量的表现不同：动量一样大，能量却不一样。这些能量来自抛球者的肌肉，而不是来自动量守恒定律。',
      en: 'The ball has the kinetic energy ½ · 2 kg · (10 m/s)² = 100 J, the skater only ½ · 50 kg · (0.4 m/s)² = 4 J. Momentum and energy behave differently: the momenta are equal, the energies are not. The energy comes from the thrower\'s muscles, not from the law of conservation of momentum.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Skater wird nur zurückgestoßen, wenn der Ball gegen etwas prallt.“', zh: '“只有球撞到什么东西时，滑板者才会被推回去。”', en: '"The skater is only pushed back if the ball hits something."' },
      fix: {
        de: 'Der Rückstoß entsteht schon beim Abwurf. Solange die Hand den Ball beschleunigt, drückt der Ball auf die Hand zurück. Was später mit dem Ball geschieht, ändert nichts mehr am Skater.',
        zh: '反冲在抛出的时候就产生了。只要手还在加速球，球就在反推手。球之后会怎样，对滑板者不再有影响。',
        en: 'The recoil arises at the throw itself. As long as the hand accelerates the ball, the ball pushes back on the hand. What happens to the ball later no longer affects the skater.'
      }
    },
    {
      claim: { de: '„Kraft und Gegenkraft heben sich auf, also dürfte sich nichts bewegen.“', zh: '“力和反作用力相互抵消，所以什么都不该动。”', en: '"Force and counter-force cancel, so nothing should move."' },
      fix: {
        de: 'Sie greifen an verschiedenen Körpern an. Aufheben können sich nur Kräfte, die am selben Körper wirken. Der Ball wird nach vorn beschleunigt, der Skater nach hinten – beide bewegen sich.',
        zh: '它们作用在不同的物体上。只有作用在同一物体上的力才能互相抵消。球被向前加速，滑板者被向后加速——两者都动了。',
        en: 'They act on different bodies. Only forces on the same body can cancel. The ball is accelerated forwards, the skater backwards – both move.'
      }
    },
    {
      claim: { de: '„Beide bewegen sich gleich schnell, weil die Kräfte gleich groß sind.“', zh: '“力一样大，所以两者速度一样。”', en: '"Both move equally fast, because the forces are equally large."' },
      fix: {
        de: 'Gleiche Kraft heißt nicht gleiche Geschwindigkeit. Gleich groß sind die Impulse m · v und M · v′. Der Skater (50 kg) ist viel schwerer als der Ball (2 kg), darum ist er viel langsamer: 0,4 m/s gegen 10 m/s.',
        zh: '力一样大，不等于速度一样。相等的是动量 m · v 和 M · v′。滑板者（50 kg）比球（2 kg）重得多，所以慢得多：0.4 m/s 对 10 m/s。',
        en: 'Equal force does not mean equal speed. What is equal are the momenta m · v and M · v′. The skater (50 kg) is much heavier than the ball (2 kg), so the skater is much slower: 0.4 m/s against 10 m/s.'
      }
    },
    {
      claim: { de: '„Eine Rakete braucht Luft, an der sie sich abstoßen kann.“', zh: '“火箭需要空气来借力。”', en: '"A rocket needs air to push off against."' },
      fix: {
        de: 'Die Rakete stößt sich am eigenen Abgas ab, das sie nach hinten ausstößt. Das funktioniert im Vakuum sogar besser, weil keine Luft bremst.',
        zh: '火箭靠自己向后喷出的燃气借力。在真空中这反而更好，因为没有空气阻碍。',
        en: 'The rocket pushes off against its own exhaust, which it ejects backwards. In a vacuum this even works better, because no air slows it down.'
      }
    }
  ],
  life: {
    de: `**Rakete:** Sie stößt heißes Gas mit sehr hoher Geschwindigkeit nach hinten aus, und das Gas drückt die Rakete nach vorn. Das Gas stößt sie nicht an der Luft ab, sondern sie und das Gas drücken sich gegenseitig auseinander. Weil das ausgestoßene Gas eine riesige Geschwindigkeit hat, bekommt die Rakete schon von wenig Gas viel Impuls nach vorn.

**Luftballon und Wasserrakete:** Ein losgelassener Luftballon fliegt entgegengesetzt zur ausströmenden Luft. Bei der Wasserrakete aus der Plastikflasche presst der Druck das Wasser nach unten hinaus, die Flasche steigt nach oben.

**Gewehr:** Beim Schuss fliegt die Kugel nach vorn und das Gewehr stößt nach hinten gegen die Schulter. Es ist viel schwerer als die Kugel, darum ist sein Rückstoß viel langsamer, aber trotzdem deutlich spürbar.

**Sprung aus einem Boot:** Wer vom Boot ans Ufer springt, stößt das Boot nach hinten weg. Ein kleines, leichtes Boot weicht dabei weit zurück.

Im nächsten Thema, „Arbeit, Energie, Leistung“, geht es um die Frage, woher die Energie kommt. Beim Wurf hat der Ball viel mehr Bewegungsenergie als der Skater, obwohl beide denselben Impuls haben.`,
    zh: `**火箭：** 它把炽热的气体以极高的速度向后喷出，气体把火箭向前推。火箭不是靠空气借力，而是和气体互相推开。喷出的气体速度极大，所以少量气体就能给火箭很大的向前动量。

**气球和水火箭：** 放开的气球朝与喷出空气相反的方向飞。塑料瓶做的水火箭里，压强把水向下挤出，瓶子向上升。

**枪：** 开枪时子弹向前飞，枪向后撞向肩膀。枪比子弹重得多，所以它的反冲速度小得多，但仍然明显感觉得到。

**从船上跳到岸上：** 从船上跳上岸的人会把船向后推开。又小又轻的船会退得很远。

下一个主题“功、能量与功率”要问的是：能量从哪里来。抛球时球的动能比滑板者的大得多，尽管两者的动量一样大。`,
    en: `**Rocket:** It ejects hot gas backwards at very high speed, and the gas pushes the rocket forwards. It does not push off against the air; rocket and gas push each other apart. Because the ejected gas moves at a huge speed, even a little gas gives the rocket a lot of forward momentum.

**Balloon and water rocket:** A balloon that is let go flies opposite to the escaping air. In a water rocket made from a plastic bottle, the pressure forces the water out downwards and the bottle rises.

**Rifle:** When a shot is fired, the bullet flies forwards and the rifle kicks backwards against the shoulder. It is much heavier than the bullet, so its recoil is much slower, but still clearly noticeable.

**Jumping from a boat:** Someone who jumps from a boat onto the shore pushes the boat backwards. A small, light boat moves back a long way.

The next topic, "Work, energy and power", asks where the energy comes from. In the throw the ball has much more kinetic energy than the skater, although both have the same momentum.`
  },
  quiz: [
    {
      q: { de: 'Ein Skater (60 kg) auf reibungsfrei rollendem Brett wirft aus der Ruhe einen 3-kg-Ball mit 10 m/s nach vorn. Wie schnell rollt er zurück?', zh: '一个滑板者（60 kg）站在无摩擦滚动的滑板上，从静止开始把 3 kg 的球以 10 m/s 向前抛出。他向后滑得多快？', en: 'A skater (60 kg) on a frictionless rolling board throws a 3 kg ball forwards at 10 m/s, starting from rest. How fast does he roll back?' },
      options: [
        { de: '0,5 m/s', zh: '0.5 m/s', en: '0.5 m/s' },
        { de: '2 m/s', zh: '2 m/s', en: '2 m/s' },
        { de: '10 m/s', zh: '10 m/s', en: '10 m/s' },
        { de: '0,05 m/s', zh: '0.05 m/s', en: '0.05 m/s' }
      ],
      answer: 0,
      explain: { de: 'v′ = m · v / M = 3 kg · 10 m/s / 60 kg = 0,5 m/s. 2 m/s ergibt sich, wenn man falsch herum teilt (M durch m · v).', zh: 'v′ = m · v ÷ M = 3 kg · 10 m/s ÷ 60 kg = 0.5 m/s。得到 2 m/s 是把除法弄反了（用 M 除以 m · v）。', en: 'v′ = m · v / M = 3 kg · 10 m/s / 60 kg = 0.5 m/s. 2 m/s comes from dividing the wrong way round (M by m · v).' }
    },
    {
      q: { de: 'Derselbe Skater (50 kg) wirft, ebenfalls aus der Ruhe und ohne Reibung, einen 1-kg-Ball mit 10 m/s statt eines 2-kg-Balls. Der Rückstoß …', zh: '同一个滑板者（50 kg）同样从静止开始、无摩擦，以 10 m/s 抛出 1 kg 的球而不是 2 kg 的球。反冲速度……', en: 'The same skater (50 kg), also from rest and without friction, throws a 1 kg ball at 10 m/s instead of a 2 kg ball. The recoil speed …' },
      options: [
        { de: 'halbiert sich, von 0,4 auf 0,2 m/s.', zh: '减半，从 0.4 m/s 变为 0.2 m/s。', en: 'halves, from 0.4 to 0.2 m/s.' },
        { de: 'bleibt bei 0,4 m/s.', zh: '仍是 0.4 m/s。', en: 'stays at 0.4 m/s.' },
        { de: 'verdoppelt sich auf 0,8 m/s.', zh: '加倍，变为 0.8 m/s。', en: 'doubles to 0.8 m/s.' }
      ],
      answer: 0,
      explain: { de: 'Bei gleichem v ist v′ proportional zu m. Halbe Ballmasse gibt halbes v′: 1 kg · 10 / 50 = 0,2 m/s.', zh: 'v 相同时，v′ 与 m 成正比。球的质量减半，v′ 也减半：1 kg · 10 ÷ 50 = 0.2 m/s。', en: 'At the same v, v′ is proportional to m. Half the ball mass gives half v′: 1 kg · 10 / 50 = 0.2 m/s.' }
    },
    {
      q: { de: 'Ein Raumfahrer schwebt im luftleeren Raum und wirft ein Werkzeug von sich weg. Was passiert mit ihm?', zh: '一名航天员漂浮在真空中，把一件工具从身边抛出去。他会怎样？', en: 'An astronaut floats in airless space and throws a tool away. What happens to the astronaut?' },
      options: [
        { de: 'Er bewegt sich in die Gegenrichtung des Werkzeugs.', zh: '他向工具运动的相反方向运动。', en: 'The astronaut moves in the direction opposite to the tool.' },
        { de: 'Er bleibt in Ruhe, weil es keine Luft zum Abstoßen gibt.', zh: '他保持静止，因为没有空气可以借力。', en: 'The astronaut stays at rest, because there is no air to push off against.' },
        { de: 'Er bewegt sich in dieselbe Richtung wie das Werkzeug.', zh: '他朝工具运动的同一方向运动。', en: 'The astronaut moves in the same direction as the tool.' }
      ],
      answer: 0,
      explain: { de: 'Der Raumfahrer und das Werkzeug drücken sich gegenseitig auseinander. Dazu braucht man keine Luft; der Raumfahrer bekommt einen Rückstoß entgegen der Wurfrichtung.', zh: '航天员和工具互相推开，不需要空气；航天员得到与抛出方向相反的反冲。', en: 'The astronaut and the tool push each other apart. No air is needed; the astronaut gets a recoil opposite to the direction of the throw.' }
    }
  ],
  ledger: [
    { v: 0.2, calc: () => 1 * 10 / 50, note: 'recoil, M 50, m 1' },
    { v: 0.4, calc: () => 2 * 10 / 50, note: 'recoil, M 50, m 2' },
    { v: 0.8, calc: () => 4 * 10 / 50, note: 'recoil, M 50, m 4' },
    { v: 10, calc: () => 1 * 10, note: 'momentum m 1 kg (kg·m/s)' },
    { v: 20, calc: () => 2 * 10, note: 'momentum m 2 kg' },
    { v: 40, calc: () => 4 * 10, note: 'momentum m 4 kg' },
    { v: 0.25, calc: () => 2 * 10 / 80, note: 'recoil, M 80, m 2' },
    { v: 25, calc: () => 50 / 2, note: 'mass ratio skater : ball' },
    { v: 0.71, calc: () => Math.round(5 * 10 / 70 * 100) / 100, note: 'recoil, M 70, m 5 (2 decimals as in lab)' },
    { v: 0.714, calc: () => 5 * 10 / 70, note: 'recoil M 70 m 5, 3 decimals' },
    { v: 50, calc: () => 5 * 10, note: 'momentum of 5 kg ball; also 5·10 / 70·0.714' },
    { v: 100, calc: () => 0.5 * 2 * 10 ** 2, note: 'ball kinetic energy in J' },
    { v: 4, calc: () => 0.5 * 50 * 0.4 ** 2, note: 'skater kinetic energy in J' },
    { v: 0.5, calc: () => 3 * 10 / 60, note: 'quiz 1' },
    { v: 0.05, calc: () => 3 * 10 / 600, note: 'quiz 1 wrong option' },
    { v: 2, calc: () => 60 / 3 / 10, note: 'quiz 1 wrong option (divided wrongly)' }
  ]
});
