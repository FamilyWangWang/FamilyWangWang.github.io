/* M-C04 · Wissen: Die newtonschen Gesetze / 牛顿运动定律 / Newton's laws */
Lab.deep({
  id: 'M-C04',
  lead: {
    de: 'Drei einfache Sätze erklären, wie sich fast jeder Körper bewegt: Ohne [[kraft]] ändert sich seine Bewegung nicht (erstes Gesetz). Mit einer Kraft wird er beschleunigt, und zwar nach **F = m · a** (zweites Gesetz). Und jede Kraft hat eine gleich große Gegenkraft auf einem anderen Körper (drittes Gesetz).',
    zh: '三条简单的定律几乎可以解释所有物体的运动：没有[[kraft]]，运动状态就不会改变（第一定律）；有力作用，物体就被加速，并且遵循 **F = m · a**（第二定律）；每个力都有一个大小相等的反作用力，作用在另一个物体上（第三定律）。',
    en: 'Three simple statements explain how almost any body moves: without a [[kraft]] its motion does not change (first law). With a force it is accelerated, following **F = m · a** (second law). And every force has an equally large counter-force on another body (third law).'
  },
  seen: {
    de: `Der Wagen stand auf einer waagerechten Bahn, die Reibung war so klein, dass wir sie vernachlässigen. Am Faden zog die Gewichtskraft der Massestücke, je Stück **0,098 N**. Bewegt wurde immer alles zusammen: der Wagen und alle Massestücke, in der Grundeinstellung **250 g**.

Mit einem Stück am Faden (Lichtschranke 2 bei s = 50 cm) brauchte der Wagen **1,596 s**. Daraus rechnest du a = 2s / t² ≈ **39,3 cm/s²**. Dann hast du die Kraft verändert, bei gleicher Masse:

<table><tr><th>Stücke am Faden</th><th>F</th><th>a</th></tr><tr><td>1</td><td>0,098 N</td><td>39,3 cm/s²</td></tr><tr><td>2</td><td>0,196 N</td><td>78,5 cm/s²</td></tr><tr><td>4</td><td>0,392 N</td><td>157 cm/s²</td></tr></table>

Doppelte Kraft – doppelte Beschleunigung, vierfache Kraft – vierfache Beschleunigung: Die Punkte im a-F-Diagramm liegen auf einer Geraden durch den Ursprung.

Danach hast du die Masse verändert. Mit 500 g Gesamtmasse und 2 Stücken am Faden war a ≈ 39,3 cm/s² – nur halb so groß wie mit 250 g und 2 Stücken (78,5 cm/s²). Die Gerade im Diagramm wird bei größerer Masse flacher.

Zum Schluss (ein Stück am Faden, 250 g) hat das Massestück nach 80 cm den Boden berührt, der Faden wurde locker. Auf den letzten 40 cm der 120 cm langen Bahn wirkte keine Kraft mehr, und der Wagen fuhr mit etwa **79 cm/s** gleichmäßig weiter, bis er auf den Puffer traf.`,
    zh: `小车放在水平轨道上，摩擦很小，可以忽略不计。细线上拉动小车的是钩码的重力，每个钩码 **0.098 N**。被拉动的始终是整体：小车和所有钩码，基本设置下一共 **250 g**。

细线上挂一个钩码（光电门 2 在 s = 50 cm 处）时，小车用了 **1.596 s**。由此算出 a = 2s / t² ≈ **39.3 cm/s²**。然后你在质量不变时改变了力：

<table><tr><th>细线上的钩码数</th><th>F</th><th>a</th></tr><tr><td>1</td><td>0.098 N</td><td>39.3 cm/s²</td></tr><tr><td>2</td><td>0.196 N</td><td>78.5 cm/s²</td></tr><tr><td>4</td><td>0.392 N</td><td>157 cm/s²</td></tr></table>

力加倍，加速度加倍；力变成四倍，加速度也变成四倍：a–F 图像中的点落在一条过原点的直线上。

接着你改变了质量。总质量 500 g、细线上 2 个钩码时，a ≈ 39.3 cm/s²——只有 250 g、2 个钩码时（78.5 cm/s²）的一半。质量越大，图像中的直线越平缓。

最后（细线上 1 个钩码，250 g），钩码在 80 cm 处落到地面，细线变松。在 120 cm 长的轨道的最后 40 cm 上不再有力作用，小车以约 **79 cm/s** 的速度匀速前进，直到撞上缓冲块。`,
    en: `The cart stood on a level track, and the friction was so small that we neglect it. On the thread pulled the weight of the pieces, **0.098 N** per piece. Everything that moved was accelerated together: the cart and all the pieces, **250 g** in the basic setting.

With one piece on the thread (gate 2 at s = 50 cm) the cart needed **1.596 s**. From this you calculate a = 2s / t² ≈ **39.3 cm/s²**. Then you changed the force, for the same mass:

<table><tr><th>Pieces on the thread</th><th>F</th><th>a</th></tr><tr><td>1</td><td>0.098 N</td><td>39.3 cm/s²</td></tr><tr><td>2</td><td>0.196 N</td><td>78.5 cm/s²</td></tr><tr><td>4</td><td>0.392 N</td><td>157 cm/s²</td></tr></table>

Twice the force – twice the acceleration, four times the force – four times the acceleration: the points in the a–F graph lie on a straight line through the origin.

Then you changed the mass. With a total mass of 500 g and 2 pieces on the thread, a ≈ 39.3 cm/s² – only half as large as with 250 g and 2 pieces (78.5 cm/s²). With a larger mass the line in the graph becomes flatter.

Finally (one piece on the thread, 250 g) the piece touched the floor after 80 cm and the thread went slack. Over the last 40 cm of the 120 cm track no force acted any more, and the cart carried on uniformly at about **79 cm/s** until it hit the bumper.`
  },
  why: {
    de: `Jeder Körper „wehrt“ sich gegen eine Änderung seiner Bewegung. Diese Eigenschaft heißt [[traegheit]], und ihr Maß ist die [[masse]]. Ein schwerer Körper ist träger: Dieselbe Kraft ändert seine Geschwindigkeit langsamer. Darum wurde bei doppelter Masse die Beschleunigung halbiert.

Das **erste Gesetz** ([[traegheitsgesetz]]) sagt: Wirkt keine Kraft, bleibt ein Körper in Ruhe oder fährt gleichförmig geradeaus. Das zeigte der Wagen auf den letzten 40 cm. Es gilt auch für „Kräfte, die sich aufheben“: Wirken mehrere Kräfte, zählt nur ihre Summe.

Das **zweite Gesetz** ([[grundgesetz]]) beschreibt, was eine Kraft bewirkt: Sie ändert die Geschwindigkeit, also erzeugt sie eine Beschleunigung. Je größer die Kraft, desto größer a; je größer die Masse, desto kleiner a. Zusammen: a = F / m, oder F = m · a.

Das **dritte Gesetz** ([[wechselwirkung]]) sagt, dass Kräfte immer zu zweit auftreten. Der Faden zieht den Wagen nach vorn, und der Wagen zieht den Faden mit gleicher Kraft nach hinten. Wichtig: Die beiden Kräfte greifen an **verschiedenen** Körpern an. Deshalb heben sie sich nicht gegenseitig auf. Der Wagen wird nur von der Kraft beschleunigt, die auf ihn wirkt.

Ein Vergleich: Beim Einkaufswagen kannst du den leeren Wagen mit einem kleinen Schubs schnell machen. Ist er voll, brauchst du bei gleichem Schub deutlich länger, bis er dieselbe Geschwindigkeit hat. Genau das hast du mit den Massestücken gemessen.`,
    zh: `每个物体都会“抵抗”运动状态的改变。这种性质叫做[[traegheit]]，它的量度是[[masse]]。质量大的物体惯性大：同样的力改变它的速度更慢。所以质量加倍时，加速度减半。

**第一定律**（[[traegheitsgesetz]]）说：没有力作用时，物体保持静止或匀速直线运动。小车在最后 40 cm 上就是这样。它也适用于“相互抵消的力”：几个力同时作用时，起作用的只是它们的合力。

**第二定律**（[[grundgesetz]]）描述力的效果：力改变速度，也就是产生加速度。力越大，a 越大；质量越大，a 越小。合起来就是 a = F / m，即 F = m · a。

**第三定律**（[[wechselwirkung]]）说，力总是成对出现。细线向前拉小车，小车以同样大小的力向后拉细线。重要的是：这两个力作用在**不同的**物体上，所以它们不会互相抵消。小车只被作用在它自己身上的力加速。

打个比方：空的购物车只要轻轻一推就能很快动起来；装满了，同样的一推要过更长时间才能达到同样的速度。你用钩码测出来的正是这一点。`,
    en: `Every body "resists" a change of its motion. This property is called [[traegheit]], and its measure is the [[masse]]. A heavy body is more inert: the same force changes its speed more slowly. That is why doubling the mass halved the acceleration.

The **first law** ([[traegheitsgesetz]]) says: if no force acts, a body stays at rest or moves uniformly in a straight line. The cart showed this over the last 40 cm. It also holds for "forces that cancel": when several forces act, only their sum counts.

The **second law** ([[grundgesetz]]) describes what a force does: it changes the speed, so it causes an acceleration. The bigger the force, the bigger a; the bigger the mass, the smaller a. Together: a = F / m, or F = m · a.

The **third law** ([[wechselwirkung]]) says that forces always come in pairs. The thread pulls the cart forwards, and the cart pulls the thread backwards with the same force. Important: the two forces act on **different** bodies. That is why they do not cancel each other. The cart is accelerated only by the force that acts on it.

A comparison: an empty shopping trolley gets fast with a small push. When it is full, the same push takes much longer to give the same speed. That is exactly what you measured with the pieces.`
  },
  formula: {
    intro: {
      de: 'Aus den beiden Messreihen (a ~ F und a ~ 1 / m) folgt das Grundgesetz. Wer die Masse mit der Beschleunigung malnimmt, erhält jedes Mal die Zugkraft.',
      zh: '把两组测量（a ∝ F 与 a ∝ 1 / m）合起来，就得到基本定律。把质量乘以加速度，每次得到的都是拉力。',
      en: 'The two series of measurements (a ~ F and a ~ 1 / m) lead to the fundamental law. Multiply the mass by the acceleration and you get the pulling force every time.'
    },
    eq: 'F = m · a',
    read: {
      de: 'Kraft gleich Masse mal Beschleunigung. Umgestellt: a = F / m und m = F / a.',
      zh: '力等于质量乘以加速度。变形：a = F / m，m = F / a。',
      en: 'force equals mass times acceleration. Rearranged: a = F / m and m = F / a.'
    },
    symbols: [
      ['F', { de: 'Kraft in Newton (N); gemeint ist die gesamte Kraft, die auf den Körper wirkt', zh: '力，单位牛顿（N）；指作用在物体上的合力', en: 'force in newtons (N); meant is the total force acting on the body' }],
      ['m', { de: 'Masse des beschleunigten Körpers in Kilogramm (kg)', zh: '被加速物体的质量，单位千克（kg）', en: 'mass of the accelerated body in kilograms (kg)' }],
      ['a', { de: 'Beschleunigung in m/s²', zh: '加速度，单位 m/s²', en: 'acceleration in m/s²' }]
    ],
    example: {
      de: `Erster Versuch: m = 250 g = 0,25 kg und a = 39,3 cm/s² = 0,393 m/s². Dann ist F = 0,25 kg · 0,393 m/s² ≈ **0,098 N** – genau die Gewichtskraft eines 10-g-Stücks.

Aus der Formel folgt auch die Einheit: 1 N = 1 kg · m/s². Ein Newton beschleunigt 1 kg um 1 m/s².

Umgekehrt: Mit 2 Stücken, also F = 0,196 N, und m = 0,25 kg ergibt sich a = F / m = 0,196 N / 0,25 kg ≈ **0,78 m/s²** – das sind die 78,5 cm/s² aus der Tabelle.

Wichtig: Rechne die Masse in kg und die Beschleunigung in m/s² um, bevor du einsetzt.`,
      zh: `第一次实验：m = 250 g = 0.25 kg，a = 39.3 cm/s² = 0.393 m/s²。于是 F = 0.25 kg × 0.393 m/s² ≈ **0.098 N**——正好是一个 10 g 钩码的重力。

单位也由公式得出：1 N = 1 kg · m/s²。1 牛顿的力使 1 kg 的物体获得 1 m/s² 的加速度。

反过来：2 个钩码，即 F = 0.196 N，m = 0.25 kg，得 a = F / m = 0.196 N / 0.25 kg ≈ **0.78 m/s²**——这就是表格里的 78.5 cm/s²。

注意：代入之前，先把质量换算成 kg，加速度换算成 m/s²。`,
      en: `First experiment: m = 250 g = 0.25 kg and a = 39.3 cm/s² = 0.393 m/s². Then F = 0.25 kg · 0.393 m/s² ≈ **0.098 N** – exactly the weight of a 10 g piece.

The unit follows from the formula too: 1 N = 1 kg · m/s². One newton accelerates 1 kg by 1 m/s².

The other way round: with 2 pieces, so F = 0.196 N, and m = 0.25 kg you get a = F / m = 0.196 N / 0.25 kg ≈ **0.78 m/s²** – that is the 78.5 cm/s² in the table.

Important: convert the mass to kg and the acceleration to m/s² before you put them in.`
    },
    deeper: {
      de: 'Die Gewichtskraft ist ein Sonderfall: Beim freien Fall wirkt nur sie, also G = m · a mit a = g. Darum ist g = 9,81 N/kg zugleich die Fallbeschleunigung 9,81 m/s². Eine schwere Kugel fällt deshalb nicht schneller als eine leichte: Die doppelte Masse bekommt zwar die doppelte Gewichtskraft, ist aber auch doppelt so träge.',
      zh: '重力是一个特例：自由落体时只有重力作用，所以 G = m · a，其中 a = g。因此 g = 9.81 N/kg 同时也是重力加速度 9.81 m/s²。重球并不比轻球落得快：质量加倍，重力也加倍，但惯性同样加倍。',
      en: 'Weight is a special case: in free fall only it acts, so G = m · a with a = g. That is why g = 9.81 N/kg is also the acceleration due to gravity, 9.81 m/s². A heavy ball does not fall faster than a light one: twice the mass gets twice the weight, but is also twice as inert.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ohne Kraft bleibt jeder Körper stehen.“', zh: '“没有力，物体就会停下来。”', en: '"Without a force every body comes to a stop."' },
      fix: {
        de: 'Nein: Ohne Kraft bleibt die Bewegung unverändert. Der Wagen fuhr auf den letzten 40 cm mit gleicher Geschwindigkeit weiter. Dass im Alltag fast alles anhält, liegt an Kräften wie Reibung und Luftwiderstand.',
        zh: '不对：没有力，运动就保持不变。小车在最后 40 cm 上速度不变地继续前进。日常生活中几乎一切都会停下来，是因为摩擦和空气阻力这样的力在起作用。',
        en: 'No: without a force the motion stays unchanged. The cart carried on at the same speed over the last 40 cm. In everyday life almost everything stops because of forces like friction and air resistance.'
      }
    },
    {
      claim: { de: '„Kraft und Gegenkraft heben sich auf, also kann sich nie etwas bewegen.“', zh: '“作用力和反作用力相互抵消，所以什么都动不起来。”', en: '"Force and counter-force cancel, so nothing could ever move."' },
      fix: {
        de: 'Die beiden Kräfte wirken auf zwei verschiedene Körper. Aufheben können sich nur Kräfte, die am selben Körper angreifen. Der Faden zieht den Wagen (Wagen wird schneller); der Wagen zieht den Faden (Kraft am Faden).',
        zh: '这两个力作用在两个不同的物体上。只有作用在同一个物体上的力才可能相互抵消。细线拉小车（小车变快）；小车拉细线（这个力作用在细线上）。',
        en: 'The two forces act on two different bodies. Only forces on the same body can cancel. The thread pulls the cart (the cart speeds up); the cart pulls the thread (a force on the thread).'
      }
    },
    {
      claim: { de: '„Doppelte Masse braucht die doppelte Kraft, also wird sie auch doppelt so schnell.“', zh: '“质量加倍，力也要加倍，所以会快一倍。”', en: '"Twice the mass takes twice the force, so it also gets twice as fast."' },
      fix: {
        de: 'Bei gleicher Kraft halbiert doppelte Masse die Beschleunigung (a = F / m). Erst wenn auch die Kraft verdoppelt wird, bleibt a gleich. Auch dann wird die Beschleunigung nicht größer.',
        zh: '力不变时，质量加倍会使加速度减半（a = F / m）。只有力也同时加倍，a 才保持不变。即使这样，加速度也不会变大。',
        en: 'For the same force, twice the mass halves the acceleration (a = F / m). Only if the force is doubled as well does a stay the same. Even then the acceleration does not get larger.'
      }
    },
    {
      claim: { de: '„Masse und Gewichtskraft sind dasselbe.“', zh: '“质量和重力是一回事。”', en: '"Mass and weight are the same thing."' },
      fix: {
        de: 'Die Masse m (in kg) misst die Trägheit, die Gewichtskraft G (in N) die Anziehung durch die Erde. Beim Wagen zählt für die Beschleunigung die Masse; die Gewichtskraft der Stücke am Faden war nur die Zugkraft.',
        zh: '质量 m（单位 kg）量度惯性，重力 G（单位 N）是地球的吸引力。对小车的加速度起作用的是质量；细线上钩码的重力只是拉力。',
        en: 'The mass m (in kg) measures inertia, the weight G (in N) the pull of the Earth. For the cart\'s acceleration the mass counts; the weight of the pieces on the thread was just the pulling force.'
      }
    }
  ],
  life: {
    de: `**Sicherheitsgurt:** Bremst ein Auto abrupt, wirkt die Bremskraft auf das Auto, nicht auf dich. Wegen deiner Trägheit bewegst du dich mit der alten Geschwindigkeit weiter, bis dich etwas stoppt. Der Gurt übernimmt das.

**Rakete:** Sie stößt heiße Gase nach hinten aus. Nach dem dritten Gesetz drücken die Gase die Rakete nach vorn.

**Anfahren:** Ein leeres Auto beschleunigt bei gleicher Motorkraft stärker als ein beladenes – das ist F = m · a. Ein Lkw mit Anhänger braucht deshalb viel länger, um auf Tempo zu kommen.

**Skateboard:** Wenn du dich von einer Wand abstößt, drückt die Wand mit gleicher Kraft zurück – und du rollst weg.

Im nächsten Experiment, **Die Waage im Fahrstuhl**, wendest du F = m · a an: Warum zeigt eine Waage in einem anfahrenden Fahrstuhl plötzlich mehr oder weniger an?`,
    zh: `**安全带：** 汽车突然刹车时，制动力作用在汽车上，而不是你身上。由于惯性，你以原来的速度继续向前，直到有东西把你拦住。安全带就承担了这个任务。

**火箭：** 它把高温气体向后喷出。根据第三定律，气体把火箭向前推。

**起步：** 发动机的力相同时，空车比载重的车加速得更快——这就是 F = m · a。所以带挂车的卡车要花长得多的时间才能提速。

**滑板：** 你推墙时，墙以同样大小的力推回来——于是你滑走了。

下一个实验是**电梯里的体重秤**，你要用 F = m · a 来解释：为什么电梯起步时，体重秤的示数会突然变大或变小？`,
    en: `**Seat belt:** when a car brakes abruptly, the braking force acts on the car, not on you. Because of your inertia you keep moving at the old speed until something stops you. The belt takes over that job.

**Rocket:** it pushes hot gases out backwards. By the third law the gases push the rocket forwards.

**Pulling away:** with the same engine force, an empty car accelerates more than a loaded one – that is F = m · a. A lorry with a trailer therefore needs much longer to get up to speed.

**Skateboard:** if you push yourself off a wall, the wall pushes back with the same force – and you roll away.

In the next experiment, **Scales in a lift**, you apply F = m · a: why does a set of scales in a lift that starts moving suddenly show more or less?`
  },
  quiz: [
    {
      q: { de: 'Ein Wagen (Gesamtmasse 2 kg) wird von einer Kraft von 6 N beschleunigt, Reibung vernachlässigt. Wie groß ist seine Beschleunigung?', zh: '一辆小车（总质量 2 kg）受到 6 N 的力而加速，忽略摩擦。它的加速度是多少？', en: 'A cart (total mass 2 kg) is accelerated by a force of 6 N, friction neglected. How large is its acceleration?' },
      options: [
        { de: '3 m/s²', zh: '3 m/s²', en: '3 m/s²' },
        { de: '12 m/s²', zh: '12 m/s²', en: '12 m/s²' },
        { de: '0,33 m/s²', zh: '0.33 m/s²', en: '0.33 m/s²' }
      ],
      answer: 0,
      explain: { de: 'a = F / m = 6 N / 2 kg = 3 m/s². 12 m/s² käme von F · m, 0,33 m/s² von m / F.', zh: 'a = F / m = 6 N / 2 kg = 3 m/s²。12 m/s² 是误用了 F · m，0.33 m/s² 是误用了 m / F。', en: 'a = F / m = 6 N / 2 kg = 3 m/s². 12 m/s² would come from F · m, 0.33 m/s² from m / F.' }
    },
    {
      q: { de: 'Ein Wagen fährt auf einer reibungsfreien, waagerechten Bahn mit 2 m/s. Es wirkt keine Kraft auf ihn. Wie schnell ist er nach 5 s?', zh: '一辆小车在无摩擦的水平轨道上以 2 m/s 前进，没有力作用在它上面。5 s 后它的速度是多少？', en: 'A cart moves on a frictionless, level track at 2 m/s. No force acts on it. How fast is it after 5 s?' },
      options: [
        { de: '2 m/s', zh: '2 m/s', en: '2 m/s' },
        { de: '0 m/s', zh: '0 m/s', en: '0 m/s' },
        { de: '10 m/s', zh: '10 m/s', en: '10 m/s' }
      ],
      answer: 0,
      explain: { de: 'Erstes Gesetz: Ohne Kraft ändert sich die Geschwindigkeit nicht. Der Wagen fährt gleichförmig mit 2 m/s weiter.', zh: '第一定律：没有力，速度就不变。小车继续以 2 m/s 匀速前进。', en: 'First law: without a force the speed does not change. The cart carries on uniformly at 2 m/s.' }
    },
    {
      q: { de: 'Ein Stein wird von der Erde mit 10 N angezogen. Mit welcher Kraft zieht der Stein die Erde an?', zh: '地球以 10 N 的力吸引一块石头。石头以多大的力吸引地球？', en: 'The Earth attracts a stone with 10 N. With what force does the stone attract the Earth?' },
      options: [
        { de: '10 N', zh: '10 N', en: '10 N' },
        { de: '0 N, denn die Erde ist viel schwerer', zh: '0 N，因为地球重得多', en: '0 N, because the Earth is much heavier' },
        { de: '20 N', zh: '20 N', en: '20 N' }
      ],
      answer: 0,
      explain: { de: 'Drittes Gesetz: Kraft und Gegenkraft sind gleich groß. Die Erde spürt davon nur wegen ihrer riesigen Masse fast nichts: a = F / m ist winzig.', zh: '第三定律：作用力与反作用力大小相等。地球几乎感觉不到，只是因为它的质量巨大：a = F / m 小得微不足道。', en: 'Third law: force and counter-force are equally large. The Earth hardly notices only because of its huge mass: a = F / m is tiny.' }
    }
  ],
  ledger: [
    { v: 0.098, calc: () => 0.01 * 9.81, note: 'weight of a 10 g piece in N' },
    { v: 250, calc: () => 250, note: 'total mass in g' },
    { v: 0.25, calc: () => 250 / 1000, note: 'mass in kg' },
    { v: 1.596, calc: () => Math.sqrt(2 * 0.5 / (0.098 / 0.25)), approx: true, note: 'time over 50 cm for a = 0.098 N / 0.25 kg (sim shows 1.596 s)' },
    { v: 39.3, calc: () => 100 * 0.098 / 0.25, approx: true, note: 'a in cm/s² with 1 piece (≈)' },
    { v: 0.393, calc: () => 0.098 / 0.25, approx: true, note: 'a in m/s² (≈)' },
    { v: 0.196, calc: () => 2 * 0.098, note: 'F with 2 pieces' },
    { v: 0.392, calc: () => 4 * 0.098, note: 'F with 4 pieces' },
    { v: 78.5, calc: () => 2 * 39.25, approx: true, note: 'a with 2 pieces in cm/s²' },
    { v: 157, calc: () => 4 * 39.25, approx: true, note: 'a with 4 pieces in cm/s²' },
    { v: 0.78, calc: () => 0.196 / 0.25, approx: true, note: 'a = F/m in m/s² with 2 pieces (≈)' },
    { v: 79, calc: () => 100 * Math.sqrt(2 * (0.0981 / 0.25) * 0.8), approx: true, note: 'v = sqrt(2·a·s) after 80 cm with 1 piece, 250 g, in cm/s (≈)' },
    { v: 120, calc: () => 120, note: 'track length in cm' },    { v: 50, calc: () => 100 * 0.5, note: 'gate 2 at s = 50 cm' },
    { v: 80, calc: () => 80, note: 'piece touches floor after 80 cm' },
    { v: 500, calc: () => 2 * 250, note: 'doubled total mass in g' },
    { v: 40, calc: () => 120 - 80, note: 'last 40 cm of the 120 cm track' },
    { v: 3, calc: () => 6 / 2, note: 'quiz 1' },
    { v: 12, calc: () => 6 * 2, note: 'quiz 1 wrong' },
    { v: 0.33, calc: () => 2 / 6, approx: true, note: 'quiz 1 wrong (≈)' }
  ]
});
