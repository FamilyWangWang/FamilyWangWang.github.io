/* M-D10 · Wissen: Lichtuhr und Zeitdilatation / 光钟与时间膨胀 / Light clock and time dilation */
Lab.deep({
  id: 'M-D10',
  lead: {
    de: 'Licht hat in jedem [[inertialsystem]] dieselbe Geschwindigkeit c. Aus dieser einen Erfahrungstatsache folgt, dass eine bewegte Uhr langsamer geht, als wenn sie ruht: die [[zeitdilatation]]. Der Faktor heißt [[lorentzfaktor]] γ, und es gilt **Δt = γ · Δt₀** mit γ = 1 / √(1 − v²/c²).',
    zh: '在任何[[inertialsystem]]中，光速都是同一个值 c。从这一个实验事实出发，可以得出：运动的钟比静止的钟走得慢，这就是[[zeitdilatation]]。倍数叫做[[lorentzfaktor]] γ，公式为 **Δt = γ · Δt₀**，其中 γ = 1 / √(1 − v²/c²)。',
    en: 'Light has the same speed c in every [[inertialsystem]]. From this one experimental fact it follows that a moving clock runs slower than one at rest: [[zeitdilatation]]. The factor is called the [[lorentzfaktor]] γ, and **Δt = γ · Δt₀** with γ = 1 / √(1 − v²/c²).'
  },
  seen: {
    de: `Du hast eine **Lichtuhr** benutzt: zwei Spiegel im Abstand von 1,5 m, dazwischen läuft ein Lichtblitz hin und her. Ein Tick ist erreicht, wenn der Blitz unten ankommt. Er legt 2 · 1,5 m = 3 m zurück, das dauert Δt₀ = 3 m / (3 · 10⁸ m/s) = 10 ns. Die Animation läuft in extremer Zeitlupe.

Zuerst stand die Rakete still (v = 0). Beide Uhren haben dann 10 Ticks gemacht, sie gehen gleich.

Dann flog die Rakete mit v = 0,6 · c vorbei, und die Stationsuhr hat gezählt. Von der Station aus läuft das Licht in der Raketenuhr schräg im Zickzack, denn die Spiegel wandern während des Lichtwegs weiter. Der schräge Weg ist länger als 3 m, das Licht ist darauf aber ebenfalls nur mit c unterwegs. Also braucht es länger: Während die Stationsuhr 10 Ticks macht, schafft die Raketenuhr nur **8 Ticks**. Ein Tick der Raketenuhr dauert von der Station aus gemessen 12,5 ns, also das 1,25-Fache.

Zuletzt hast du weitere Geschwindigkeiten gemessen (Ticks der Raketenuhr pro 10 Ticks der Stationsuhr):

<table><tr><th>v</th><th>γ</th><th>Ticks der Raketenuhr</th></tr><tr><td>0</td><td>1</td><td>10</td></tr><tr><td>0,6 · c</td><td>1,25</td><td>8</td></tr><tr><td>0,8 · c</td><td>1,67</td><td>6</td></tr><tr><td>0,866 · c</td><td>2</td><td>5</td></tr></table>

Danach hast du das Bezugssystem der Rakete gewählt (Rakete ruht, Station fliegt vorbei). Das Ergebnis spiegelt sich: Jetzt zickzackt das Licht in der Stationsuhr, und die Stationsuhr macht nur 8 Ticks, während die Raketenuhr 10 macht.`,
    zh: `你用了一台**光钟**：两面镜子相距 1.5 m，一个光脉冲在中间来回跑。脉冲回到下面的镜子时就是一“滴答”。它走过 2 × 1.5 m = 3 m，用时 Δt₀ = 3 m / (3 × 10⁸ m/s) = 10 ns。动画是极慢的慢动作。

先是火箭静止（v = 0）。这时两台钟都走了 10 下，走得一样快。

接着火箭以 v = 0.6 · c 飞过，由站台的钟计数。从站台上看，火箭钟里的光斜着走之字形，因为光在传播时镜子在向前移动。斜路径比 3 m 长，而光在上面也只以 c 传播，所以需要更多的时间：站台钟走 10 下时，火箭钟只走了 **8 下**。从站台上测，火箭钟走一下是 12.5 ns，是原来的 1.25 倍。

最后你又测了别的速度（站台钟每走 10 下，火箭钟走的下数）：

<table><tr><th>v</th><th>γ</th><th>火箭钟的下数</th></tr><tr><td>0</td><td>1</td><td>10</td></tr><tr><td>0.6 · c</td><td>1.25</td><td>8</td></tr><tr><td>0.8 · c</td><td>1.67</td><td>6</td></tr><tr><td>0.866 · c</td><td>2</td><td>5</td></tr></table>

之后你选了火箭的参考系（火箭静止，站台飞过）。结果正好对调：现在走之字形的是站台钟里的光，火箭钟走 10 下时，站台钟只走 8 下。`,
    en: `You used a **light clock**: two mirrors 1.5 m apart, with a flash of light running back and forth between them. A tick happens when the flash arrives at the bottom. It covers 2 × 1.5 m = 3 m, which takes Δt₀ = 3 m / (3 × 10⁸ m/s) = 10 ns. The animation runs in extreme slow motion.

First the rocket stood still (v = 0). Both clocks then made 10 ticks; they run at the same rate.

Then the rocket flew past at v = 0.6 · c, and the station clock did the counting. Seen from the station, the light in the rocket clock runs diagonally in a zigzag, because the mirrors move on while the light is on its way. The diagonal path is longer than 3 m, yet the light travels on it at only c. So it needs more time: while the station clock makes 10 ticks, the rocket clock manages only **8 ticks**. One tick of the rocket clock, measured from the station, takes 12.5 ns, which is 1.25 times as long.

Finally you measured more speeds (ticks of the rocket clock per 10 ticks of the station clock):

<table><tr><th>v</th><th>γ</th><th>ticks of the rocket clock</th></tr><tr><td>0</td><td>1</td><td>10</td></tr><tr><td>0.6 · c</td><td>1.25</td><td>8</td></tr><tr><td>0.8 · c</td><td>1.67</td><td>6</td></tr><tr><td>0.866 · c</td><td>2</td><td>5</td></tr></table>

After that you chose the frame of the rocket (rocket at rest, station flying past). The result is mirrored: now the light in the station clock zigzags, and the station clock makes only 8 ticks while the rocket clock makes 10.`
  },
  why: {
    de: `Der Kern ist ein Widerspruch zum Alltag. Wirfst du aus einem fahrenden Zug einen Ball nach vorn, addieren sich die Geschwindigkeiten. Bei Licht passiert das nicht: Die Messung ergibt in **jedem** Inertialsystem denselben Wert c, egal wie schnell Lichtquelle oder Beobachter sich bewegen. Wenn aber die Geschwindigkeit festliegt und der Weg länger ist, kann nur die **Zeit** nachgeben.

Genau das zeigt die Lichtuhr. In der Rakete geht der Blitz senkrecht hoch und runter, der Weg ist 3 m. Von der Station aus kommt zur Höhe noch die Strecke dazu, die die Rakete in der Zwischenzeit weiterfliegt. Der Lichtweg ist die Hypotenuse eines rechtwinkligen Dreiecks, also länger als die Kathete 3 m. Weil das Licht dort nicht schneller werden darf, dauert ein Tick länger.

Wichtig sind drei Punkte:

**1. Die Uhr ist nicht kaputt.** Die bewegte Uhr geht nicht „ein bisschen falsch“. Im System der Station vergeht die Zeit in der Rakete selbst langsamer. Jeder Vorgang dort läuft gedehnt ab: Herzschlag, Atomuhr, Zerfall eines Teilchens. Wäre das nicht so, könnte man mit einer solchen Uhr feststellen, wer sich „wirklich“ bewegt – und das gelingt nicht.

**2. Es ist symmetrisch.** Jede Seite misst die Uhr der anderen als langsamer. Das ist kein Widerspruch, denn die beiden Messungen vergleichen unterschiedliche Ereignispaare, und „gleichzeitig“ bedeutet in den beiden Systemen nicht dasselbe.

**3. Der Querabstand bleibt.** Der Spiegelabstand quer zur Bewegungsrichtung ist für beide gleich. Das folgt daraus, dass beide Systeme gleichberechtigt sind. Nur deshalb passt die Rechnung mit dem Dreieck.`,
    zh: `核心是与日常经验相矛盾的一点。你在行驶的火车里向前扔一个球，速度会叠加。光不是这样：测量表明，在**任何**惯性系中数值都是 c，与光源或观察者运动得多快无关。既然速度固定而路径变长，就只剩**时间**可以让步。

光钟正是这样显示的。在火箭里，光脉冲竖直地上下，路程是 3 m。从站台上看，除了高度，还要加上火箭在这段时间里向前飞过的距离。光路是直角三角形的斜边，比直角边 3 m 长。光在那里不允许变快，所以走一下需要更长时间。

有三点很重要：

**1. 钟没有坏。** 运动的钟不是“走得有点不准”。在站台系看来，火箭里的时间本身就流得更慢。那里的一切过程都被拉长：心跳、原子钟、粒子的衰变。如果不是这样，人们就可以用这样的钟判断谁“真的”在运动——而这是做不到的。

**2. 这是对称的。** 每一方都测得对方的钟更慢。这并不矛盾，因为两次测量比较的是不同的事件对，而“同时”在两个参考系中含义不同。

**3. 横向距离不变。** 垂直于运动方向的镜子间距对双方相同。这是两个参考系地位相同的结果。只有这样，用三角形计算才成立。`,
    en: `The core is a clash with everyday experience. If you throw a ball forward from a moving train, the speeds add up. With light this does not happen: measurement gives the same value c in **every** inertial frame, no matter how fast the light source or the observer moves. But if the speed is fixed and the path gets longer, only the **time** can give way.

This is exactly what the light clock shows. In the rocket the flash goes straight up and down, a path of 3 m. Seen from the station, the distance the rocket flies on in the meantime is added to the height. The light path is the hypotenuse of a right-angled triangle, so longer than the leg of 3 m. Since light must not get faster there, one tick takes longer.

Three points matter:

**1. The clock is not broken.** The moving clock is not "a bit wrong". In the station frame, time itself passes more slowly for the rocket. Every process there is stretched: a heartbeat, an atomic clock, the decay of a particle. If it were not so, such a clock could tell you who is "really" moving – and that does not work.

**2. It is symmetric.** Each side measures the other one's clock as slower. This is no contradiction, because the two measurements compare different pairs of events, and "at the same time" does not mean the same thing in the two frames.

**3. The transverse distance stays.** The mirror distance across the direction of motion is the same for both. This follows from both frames being equally valid. Only then does the calculation with the triangle work.`
  },
  formula: {
    intro: {
      de: 'Die Formel entsteht aus dem rechtwinkligen Dreieck eines halben Ticks der bewegten Uhr, im Bezugssystem, in dem die Uhr mit v fliegt. In der Zeit Δt/2 läuft das Licht die Hypotenuse c · Δt/2, die Rakete fliegt v · Δt/2 weiter, und der Spiegelabstand ist c · Δt₀/2.',
      zh: '公式来自运动的钟走半下时形成的直角三角形，取的是钟以速度 v 飞行的那个参考系。在 Δt/2 时间内，光走过斜边 c · Δt/2，火箭前进 v · Δt/2，镜子间距是 c · Δt₀/2。',
      en: 'The formula comes from the right-angled triangle of half a tick of the moving clock, in the frame in which the clock flies at v. In the time Δt/2 the light covers the hypotenuse c · Δt/2, the rocket moves on by v · Δt/2, and the mirror distance is c · Δt₀/2.'
    },
    eq: 'Δt = γ · Δt₀ mit γ = 1 / √(1 − v²/c²)',
    read: {
      de: 'Δt gleich Gamma mal Δt null; Gamma ist eins durch Wurzel aus eins minus v Quadrat durch c Quadrat. Herleitung: (c · Δt)² = (c · Δt₀)² + (v · Δt)², nach Δt aufgelöst.',
      zh: 'Δt 等于 γ 乘以 Δt₀；γ 等于一除以根号下（一减 v 的平方除以 c 的平方）。推导：(c · Δt)² = (c · Δt₀)² + (v · Δt)²，解出 Δt。',
      en: 'delta t equals gamma times delta t zero; gamma is one over the square root of one minus v squared over c squared. Derivation: (c · Δt)² = (c · Δt₀)² + (v · Δt)², solved for Δt.'
    },
    symbols: [
      ['Δt', { de: 'Zeit zwischen zwei Ticks, gemessen im System, in dem die Uhr mit v fliegt, in ns', zh: '两次滴答之间的时间，在钟以速度 v 飞行的参考系中测得，单位 ns', en: 'time between two ticks, measured in the frame in which the clock flies at v, in ns' }],
      ['Δt₀', { de: 'Eigenzeit: Zeit zwischen zwei Ticks, gemessen von einer Uhr, die mitfliegt, in ns', zh: '固有时：随钟一起运动的钟测得的两次滴答之间的时间，单位 ns', en: 'proper time: time between two ticks, measured by a clock that moves along, in ns' }],
      ['v', { de: 'Geschwindigkeit der Uhr im gewählten Bezugssystem in m/s (nur bei v < c)', zh: '钟在所选参考系中的速度，单位 m/s（只在 v < c 时成立）', en: 'speed of the clock in the chosen frame in m/s (only for v < c)' }],
      ['c', { de: 'Lichtgeschwindigkeit, c ≈ 3 · 10⁸ m/s', zh: '光速，c ≈ 3 × 10⁸ m/s', en: 'speed of light, c ≈ 3 × 10⁸ m/s' }],
      ['γ', { de: 'Lorentzfaktor, eine Zahl ohne Einheit, immer ≥ 1', zh: '洛伦兹因子，无单位的数，总是 ≥ 1', en: 'Lorentz factor, a number without unit, always ≥ 1' }]
    ],
    example: {
      de: `Raketenuhr bei v = 0,6 · c: v²/c² = 0,36. Also γ = 1 / √(1 − 0,36) = 1 / √0,64 = 1 / 0,8 = **1,25**.

Ein Tick dauert Δt = 1,25 · 10 ns = **12,5 ns**. Die Stationsuhr braucht für 10 Ticks 100 ns. In dieser Zeit macht die Raketenuhr 100 ns / 12,5 ns = **8 Ticks** – genau das, was du gezählt hast.

Bei v = 0,8 · c: γ = 1 / √(1 − 0,64) = 1 / 0,6 ≈ **1,67**, also 10 / 1,67 = **6 Ticks**. Bei v = 0,866 · c: γ = 1 / √(1 − 0,75) = 1 / 0,5 = **2**, also **5 Ticks**.`,
      zh: `v = 0.6 · c 时的火箭钟：v²/c² = 0.36。所以 γ = 1 / √(1 − 0.36) = 1 / √0.64 = 1 / 0.8 = **1.25**。

一下的时间为 Δt = 1.25 × 10 ns = **12.5 ns**。站台钟走 10 下需要 100 ns。这段时间里火箭钟走 100 ns / 12.5 ns = **8 下**——正是你数到的结果。

v = 0.8 · c 时：γ = 1 / √(1 − 0.64) = 1 / 0.6 ≈ **1.67**，所以 10 / 1.67 = **6 下**。v = 0.866 · c 时：γ = 1 / √(1 − 0.75) = 1 / 0.5 = **2**，所以是 **5 下**。`,
      en: `Rocket clock at v = 0.6 · c: v²/c² = 0.36. So γ = 1 / √(1 − 0.36) = 1 / √0.64 = 1 / 0.8 = **1.25**.

One tick takes Δt = 1.25 × 10 ns = **12.5 ns**. The station clock needs 100 ns for 10 ticks. In this time the rocket clock makes 100 ns / 12.5 ns = **8 ticks** – exactly what you counted.

At v = 0.8 · c: γ = 1 / √(1 − 0.64) = 1 / 0.6 ≈ **1.67**, so 10 / 1.67 = **6 ticks**. At v = 0.866 · c: γ = 1 / √(1 − 0.75) = 1 / 0.5 = **2**, so **5 ticks**.`
    },
    deeper: {
      de: 'Bei kleinen Geschwindigkeiten hilft die Näherung γ ≈ 1 + v²/(2c²). Für ein Flugzeug mit 250 m/s ist v²/(2c²) = 62 500 / (2 · 9 · 10¹⁶) ≈ 3,5 · 10⁻¹³ – der Unterschied zu 1 ist viel zu klein, um ihn im Alltag zu bemerken. Erst mit Atomuhren lässt er sich messen.',
      zh: '速度很小时可以用近似 γ ≈ 1 + v²/(2c²)。对于速度 250 m/s 的飞机，v²/(2c²) = 62 500 / (2 × 9 × 10¹⁶) ≈ 3.5 × 10⁻¹³——与 1 的差别小得在日常中完全察觉不到。只有用原子钟才能测出来。',
      en: 'For small speeds the approximation γ ≈ 1 + v²/(2c²) helps. For a plane at 250 m/s, v²/(2c²) = 62,500 / (2 × 9 × 10¹⁶) ≈ 3.5 × 10⁻¹³ – the difference from 1 is far too small to notice in everyday life. Only atomic clocks can measure it.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Raketenuhr ist durch die Bewegung kaputtgegangen und zeigt falsch an.“', zh: '“火箭钟因为运动而坏了，走时不准。”', en: '"The rocket clock was damaged by the motion and shows the wrong time."' },
      fix: {
        de: 'Die Uhr geht in ihrem eigenen System völlig normal. Im System der Station vergeht für sie die Zeit langsamer – für jeden Vorgang dort gleichermaßen, nicht nur für diese Bauart.',
        zh: '这台钟在它自己的参考系中走得完全正常。在站台系看来，它那里的时间流得更慢——对那里的每一台钟、每一个过程都一样，而不只是这种构造的钟。',
        en: 'The clock runs perfectly normally in its own frame. In the station frame, time passes more slowly for it – for every clock and every process there alike, not just for this type of clock.'
      }
    },
    {
      claim: { de: '„Wenn die Rakete schneller fliegt, wird auch das Licht in ihr schneller.“', zh: '“火箭飞得更快，里面的光也会更快。”', en: '"If the rocket flies faster, the light in it gets faster, too."' },
      fix: {
        de: 'Nein: Das Licht hat in jedem Inertialsystem die Geschwindigkeit c. Weil sich c nicht ändert und der schräge Weg länger ist, muss der Tick länger dauern.',
        zh: '不对：光在任何惯性系中速度都是 c。因为 c 不变而斜路径更长，所以一下必须更久。',
        en: 'No: light has the speed c in every inertial frame. Since c does not change and the diagonal path is longer, a tick has to take longer.'
      }
    },
    {
      claim: { de: '„Es kann nur eine der beiden Uhren wirklich langsamer gehen – die der Rakete, weil sie sich bewegt.“', zh: '“只有一台钟真的走得慢——火箭的，因为它在运动。”', en: '"Only one of the two clocks can really run slower – the rocket\'s, because it moves."' },
      fix: {
        de: 'Bei konstanter Geschwindigkeit ist kein System ausgezeichnet. Im Raketensystem ruht die Rakete, und die Stationsuhr macht nur 8 Ticks, während die Raketenuhr 10 macht. Beide Aussagen sind richtig, weil jede ein anderes Bezugssystem meint.',
        zh: '在恒定速度下，没有哪个参考系是特殊的。在火箭系中火箭静止，火箭钟走 10 下时站台钟只走 8 下。两种说法都对，因为各自指的是不同的参考系。',
        en: 'At constant speed no frame is special. In the rocket frame the rocket is at rest, and the station clock makes only 8 ticks while the rocket clock makes 10. Both statements are right, because each refers to a different frame.'
      }
    },
    {
      claim: { de: '„Zeitdilatation heißt: Die Zeit wird nur gedehnt, nie gestaucht, also lebt man in der Rakete länger.“', zh: '“时间膨胀就是时间只会被拉长，所以在火箭里活得更久。”', en: '"Time dilation means time is only stretched, so you live longer in the rocket."' },
      fix: {
        de: 'Die Astronautin merkt nichts: Für sie vergeht die Zeit normal. „Gedehnt“ ist die Zeit nur im Urteil des anderen Systems. Und Δt = γ · Δt₀ sagt: Die Eigenzeit Δt₀ ist immer die kürzere.',
        zh: '宇航员自己什么也感觉不到：对她来说时间正常流逝。时间只是在另一个参考系的判断中被“拉长”。而且 Δt = γ · Δt₀ 说明：固有时 Δt₀ 总是较短的那个。',
        en: 'The astronaut notices nothing: for her time passes normally. Time is "stretched" only in the judgement of the other frame. And Δt = γ · Δt₀ says: the proper time Δt₀ is always the shorter one.'
      }
    }
  ],
  life: {
    de: `**Atomuhren im Flugzeug:** 1971 flogen Hafele und Keating Atomuhren in Linienflugzeugen um die Erde. Nach der Landung wichen sie von gleichen Uhren am Boden um einige zehn bis einige hundert Nanosekunden ab, wie berechnet. Dabei wirkt neben der Geschwindigkeit auch die Gravitation, die Messung bestätigt beide Effekte zusammen.

**GPS:** Die Uhren der Satelliten fliegen mit etwa 3,9 km/s. Allein durch diese Geschwindigkeit gehen sie pro Tag um etwa 7 μs nach. Dazu kommt ein Effekt der Gravitation, der in die andere Richtung wirkt und größer ist. Ohne Korrektur wären GPS-Positionen schon nach kurzer Zeit um Kilometer falsch, denn 1 μs entspricht bei Licht 300 m.

**Teilchenphysik:** Instabile Teilchen leben länger, wenn sie sich schnell bewegen.

Wie ein schnelles Myon in der Atmosphäre bis zum Boden kommt und was das für die Länge von Strecken bedeutet, zeigt die nächste Lektion „Längenkontraktion und Myonen“.`,
    zh: `**飞机上的原子钟：** 1971 年，哈费勒和基廷把原子钟放在民航飞机上绕地球飞行。落地后，它们与留在地面的同样的钟相差几十到几百纳秒，与计算一致。其中除了速度，引力也起作用，测量证实了两个效应的共同结果。

**GPS：** 卫星上的钟以约 3.9 km/s 的速度飞行。仅这一速度就使它们每天慢约 7 μs。此外还有引力的效应，方向相反而且更大。如果不修正，GPS 定位很快就会偏差好几千米，因为光在 1 μs 内走 300 m。

**粒子物理：** 不稳定的粒子在高速运动时寿命更长。

快速的 μ 子如何穿过大气到达地面，以及这对长度意味着什么，下一课“长度收缩与 μ 子”会讲。`,
    en: `**Atomic clocks on planes:** in 1971 Hafele and Keating flew atomic clocks around the Earth in airliners. After landing they differed from identical clocks on the ground by some tens to a few hundred nanoseconds, as calculated. Besides speed, gravity also acts here; the measurement confirms both effects together.

**GPS:** the satellite clocks fly at about 3.9 km/s. This speed alone makes them lose about 7 μs per day. On top of that comes an effect of gravity that works in the opposite direction and is larger. Without correction, GPS positions would be wrong by kilometres after a short time, because light covers 300 m in 1 μs.

**Particle physics:** unstable particles live longer when they move fast.

How a fast muon makes it through the atmosphere to the ground, and what this means for the length of distances, is shown in the next lesson "Length contraction and muons".`
  },
  quiz: [
    {
      q: { de: 'Ein Raumschiff fliegt mit konstant 0,6 · c. An Bord vergehen 4 Jahre (Eigenzeit). Wie viele Jahre vergehen im Bezugssystem der Erde?', zh: '一艘飞船以恒定的 0.6 · c 飞行。船上过了 4 年（固有时）。在地球参考系中过了多少年？', en: 'A spaceship flies at a constant 0.6 · c. On board 4 years pass (proper time). How many years pass in the frame of the Earth?' },
      options: [
        { de: '5 Jahre', zh: '5 年', en: '5 years' },
        { de: '3,2 Jahre', zh: '3.2 年', en: '3.2 years' },
        { de: '4 Jahre', zh: '4 年', en: '4 years' },
        { de: '6,7 Jahre', zh: '6.7 年', en: '6.7 years' }
      ],
      answer: 0,
      explain: { de: 'γ = 1,25 bei 0,6 · c, und die Bordzeit ist die Eigenzeit: Δt = 1,25 · 4 Jahre = 5 Jahre. 3,2 Jahre käme heraus, wenn man durch γ teilt statt zu multiplizieren.', zh: '0.6 · c 时 γ = 1.25，船上的时间是固有时：Δt = 1.25 × 4 年 = 5 年。如果除以 γ 而不是乘以 γ，就会得到 3.2 年。', en: 'γ = 1.25 at 0.6 · c, and the time on board is the proper time: Δt = 1.25 × 4 years = 5 years. 3.2 years results from dividing by γ instead of multiplying.' }
    },
    {
      q: { de: 'Die Lichtuhr der Rakete macht bei v = 0,866 · c von der Station aus gemessen 5 Ticks, während die Stationsuhr 10 Ticks macht. Wie viele Ticks macht die Stationsuhr im Bezugssystem der Rakete, während die Raketenuhr 10 macht?', zh: '在 v = 0.866 · c 时，从站台上测，站台钟走 10 下时火箭钟走 5 下。在火箭参考系中，火箭钟走 10 下时站台钟走几下？', en: 'At v = 0.866 · c, measured from the station, the rocket light clock makes 5 ticks while the station clock makes 10 ticks. In the frame of the rocket, how many ticks does the station clock make while the rocket clock makes 10?' },
      options: [
        { de: '5 Ticks', zh: '5 下', en: '5 ticks' },
        { de: '10 Ticks', zh: '10 下', en: '10 ticks' },
        { de: '20 Ticks', zh: '20 下', en: '20 ticks' }
      ],
      answer: 0,
      explain: { de: 'Beide Systeme sind gleichberechtigt Inertialsysteme, die Lage ist symmetrisch. Also gilt dieselbe Rechnung mit vertauschten Rollen: Die Stationsuhr (jetzt die bewegte) macht 5 Ticks, während die Raketenuhr 10 macht.', zh: '两个参考系都是地位相同的惯性系，情况是对称的。所以角色互换后同样的计算成立：站台钟（现在是运动的那台）走 5 下，而火箭钟走 10 下。', en: 'Both frames are equally valid inertial frames, so the situation is symmetric. The same calculation holds with the roles swapped: the station clock (now the moving one) makes 5 ticks while the rocket clock makes 10.' }
    },
    {
      q: { de: 'Warum dauert ein Tick der Lichtuhr, von der Station aus gemessen, länger, wenn die Uhr fliegt?', zh: '为什么当光钟飞行时，从站台上测量一下要更久？', en: 'Why does one tick of the light clock take longer, measured from the station, when the clock is flying?' },
      options: [
        { de: 'Der Lichtweg ist schräg und länger, und das Licht läuft darauf nur mit c.', zh: '光路是斜的、更长，而光在上面只以 c 传播。', en: 'The light path is diagonal and longer, and the light travels on it at only c.' },
        { de: 'Das Licht wird in der fliegenden Rakete langsamer als c.', zh: '光在飞行的火箭里比 c 慢。', en: 'The light gets slower than c in the flying rocket.' },
        { de: 'Die Spiegel rücken zusammen, daher wird der Lichtweg länger.', zh: '镜子靠近，所以光路变长。', en: 'The mirrors move closer together, so the light path gets longer.' }
      ],
      answer: 0,
      explain: { de: 'Die Geschwindigkeit des Lichts ist in jedem Inertialsystem c, und der Spiegelabstand quer zur Bewegung ändert sich nicht. Nur der Weg wird länger, daher auch die Zeit.', zh: '光速在任何惯性系中都是 c，垂直于运动方向的镜子间距也不变。只有路径变长，所以时间也变长。', en: 'The speed of light is c in every inertial frame, and the mirror distance across the motion does not change. Only the path gets longer, and so does the time.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 2 * 1.5 / 3e8 * 1e9, note: 'tick of the light clock in ns' },
    { v: 3, calc: () => 2 * 1.5, note: 'light path per tick in m' },
    { v: 12.5, calc: () => 10 / 0.8, note: 'tick of rocket clock at 0.6 c in ns' },
    { v: 1.25, calc: () => 1 / Math.sqrt(1 - 0.36), note: 'gamma at 0.6 c' },
    { v: 0.36, calc: () => 0.6 * 0.6, note: 'v^2/c^2 at 0.6 c' },
    { v: 0.64, calc: () => 1 - 0.36, note: '1 - v^2/c^2 at 0.6 c' },
    { v: 0.8, calc: () => Math.sqrt(0.64), note: 'sqrt(0.64)' },
    { v: 8, calc: () => 10 / 1.25, note: 'ticks of rocket clock at 0.6 c' },
    { v: 100, calc: () => 10 * 10, note: '10 ticks of station clock in ns' },
    { v: 8, calc: () => 100 / 12.5, note: 'ticks via 100 ns / 12.5 ns' },
    { v: 1.67, calc: () => 1 / 0.6, note: 'gamma at 0.8 c (2 decimals)' },
    { v: 0.6, calc: () => Math.sqrt(1 - 0.64), note: 'sqrt(1 - 0.64)' },
    { v: 6, calc: () => 10 / (1 / 0.6), note: 'ticks at 0.8 c' },
    { v: 0.75, calc: () => 0.866 * 0.866, approx: true, note: 'v^2/c^2 at 0.866 c' },
    { v: 0.5, calc: () => Math.sqrt(1 - 0.75), note: 'sqrt(1 - 0.75)' },
    { v: 2, calc: () => 1 / 0.5, note: 'gamma at 0.866 c' },
    { v: 5, calc: () => 10 / 2, note: 'ticks at 0.866 c' },
    { v: 62500, calc: () => 250 * 250, note: 'v^2 for 250 m/s' },
    { v: 3.5e-13, calc: () => 250 * 250 / (2 * 9e16), approx: true, note: 'gamma - 1 for 250 m/s' },
    { v: 7, calc: () => 3900 * 3900 / (2 * 9e16) * 86400 * 1e6, approx: true, note: 'GPS speed effect in us per day' },
    { v: 300, calc: () => 3e8 * 1e-6, note: 'light path in 1 us in m' },
    { v: 3.2, calc: () => 4 / 1.25, note: 'quiz 1 wrong option' },
    { v: 5, calc: () => 1.25 * 4, note: 'quiz 1 right: years' },
    { v: 6.7, calc: () => 4 / 0.6, approx: true, note: 'quiz 1 wrong option 1/0.6' }
  ]
});
