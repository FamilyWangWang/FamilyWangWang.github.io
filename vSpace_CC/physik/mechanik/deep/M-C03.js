/* M-C03 · Wissen: Der freie Fall / 自由落体 / Free fall */
Lab.deep({
  id: 'M-C03',
  lead: {
    de: 'Ein Körper, auf den nur seine Gewichtskraft wirkt, führt einen [[freier_fall|freien Fall]] aus. Dabei fallen alle Körper gleich schnell – egal, wie schwer sie sind. Der Fall ist gleichmäßig beschleunigt mit der [[fallbeschleunigung|Fallbeschleunigung]] **g = 9,81 m/s²**: Die Geschwindigkeit wächst mit **v = g · t**, der Fallweg mit **h = ½ · g · t²**.',
    zh: '只受重力作用的物体做的是[[freier_fall|自由落体运动]]。这时所有物体下落得一样快，不管它们有多重。下落是匀加速运动，加速度为[[fallbeschleunigung|重力加速度]] **g = 9.81 m/s²**：速度按 **v = g · t** 增大，下落距离按 **h = ½ · g · t²** 增大。',
    en: 'A body on which only its weight acts is in [[freier_fall|free fall]]. All bodies then fall equally fast, however heavy they are. The fall is uniformly accelerated with the [[fallbeschleunigung|acceleration due to gravity]] **g = 9.81 m/s²**: the speed grows as **v = g · t**, the distance fallen as **h = ½ · g · t²**.'
  },
  seen: {
    de: `Im Fallgerät hielt ein Elektromagnet eine Kugel mit 4 cm Durchmesser. Beim Ausschalten fiel sie, der Zeitmesser startete, und eine Lichtschranke im Abstand h stoppte ihn.

Zuerst hast du eine Stahlkugel (260 g) und eine Holzkugel (20 g) aus h = 100 cm fallen lassen. Beide brauchten **0,4515 s**. Die 13-mal schwerere Kugel war also nicht schneller.

Dann hast du die Stahlkugel aus drei Höhen fallen lassen. So sah deine Tabelle aus:

<table><tr><th>h</th><th>t</th><th>2h / t²</th><th>v = d / Δt</th></tr><tr><td>20 cm</td><td>0,2019 s</td><td>9,81 m/s²</td><td>2,07 m/s</td></tr><tr><td>40 cm</td><td>0,2856 s</td><td>9,81 m/s²</td><td>2,88 m/s</td></tr><tr><td>80 cm</td><td>0,4039 s</td><td>9,81 m/s²</td><td>4,00 m/s</td></tr></table>

Vierfacher Weg (20 cm → 80 cm), aber nur doppelte Zeit (0,2019 s → 0,4039 s). Die Zeile 2h / t² ist in jeder Spalte gleich: 9,81 m/s². Genau das ist die Fallbeschleunigung.

Die Geschwindigkeit hat die Lichtschranke gemessen: Sie stoppt, wie lange die 4 cm große Kugel den Lichtstrahl verdeckt (Δt), und teilt d durch Δt. Die Zeitmessung stoppt, sobald die Kugel die Lichtschranke erreicht; danach fällt sie noch 4 cm durch den Strahl. Das ist die mittlere Geschwindigkeit auf diesen 4 cm (bei h = 80 cm also zwischen 80 cm und 84 cm).

Zuletzt kam das Glasrohr, 1 m lang, mit Münze und Feder. Mit **Luft** war die Münze nach 0,46 s unten, die Feder erst nach etwa 2 s. Im **Vakuum** kamen beide nach 0,45 s gleichzeitig an.`,
    zh: `在落体装置里，电磁铁吸住一个直径 4 cm 的小球。断电后小球下落，计时器开始计时，距离 h 处的光电门让计时器停止。

你先让钢球（260 g）和木球（20 g）从 h = 100 cm 处落下。两个球都用了 **0.4515 s**。重 13 倍的球并没有更快。

然后你让钢球从三个高度落下。你的表格是这样的：

<table><tr><th>h</th><th>t</th><th>2h / t²</th><th>v = d / Δt</th></tr><tr><td>20 cm</td><td>0.2019 s</td><td>9.81 m/s²</td><td>2.07 m/s</td></tr><tr><td>40 cm</td><td>0.2856 s</td><td>9.81 m/s²</td><td>2.88 m/s</td></tr><tr><td>80 cm</td><td>0.4039 s</td><td>9.81 m/s²</td><td>4.00 m/s</td></tr></table>

距离变成四倍（20 cm → 80 cm），时间却只变成两倍（0.2019 s → 0.4039 s）。每一列的 2h / t² 都一样：9.81 m/s²。这正是重力加速度。

速度是光电门测出来的：它测量 4 cm 大的小球挡住光线的时间（Δt），再用 d 除以 Δt。小球到达光电门时计时停止，之后它还要再下落 4 cm 穿过光束。所以这是小球通过这 4 cm 时的平均速度（h = 80 cm 时就是 80 cm 到 84 cm 之间）。

最后是 1 m 长的玻璃管，里面有硬币和羽毛。**有空气**时，硬币 0.46 s 后到达底部，羽毛要大约 2 s。在**真空**中，两者 0.45 s 后同时到达。`,
    en: `In the drop apparatus an electromagnet held a ball 4 cm in diameter. When switched off, the ball fell, the timer started, and a light gate at distance h stopped it.

First you dropped a steel ball (260 g) and a wooden ball (20 g) from h = 100 cm. Both needed **0.4515 s**. The ball that is 13 times heavier was not faster.

Then you dropped the steel ball from three heights. Your table looked like this:

<table><tr><th>h</th><th>t</th><th>2h / t²</th><th>v = d / Δt</th></tr><tr><td>20 cm</td><td>0.2019 s</td><td>9.81 m/s²</td><td>2.07 m/s</td></tr><tr><td>40 cm</td><td>0.2856 s</td><td>9.81 m/s²</td><td>2.88 m/s</td></tr><tr><td>80 cm</td><td>0.4039 s</td><td>9.81 m/s²</td><td>4.00 m/s</td></tr></table>

Four times the distance (20 cm → 80 cm), but only twice the time (0.2019 s → 0.4039 s). The row 2h / t² is the same in every column: 9.81 m/s². That is exactly the acceleration due to gravity.

The speed was measured by the light gate: it records how long the 4 cm ball blocks the beam (Δt) and divides d by Δt. The timing stops as soon as the ball reaches the light gate; after that it falls another 4 cm through the beam. So this is the average speed over those 4 cm (for h = 80 cm: between 80 cm and 84 cm).

Last came the 1 m glass tube with a coin and a feather. With **air**, the coin was at the bottom after 0.46 s, the feather only after about 2 s. In a **vacuum**, both arrived together after 0.45 s.`
  },
  why: {
    de: `Warum spielt die Masse keine Rolle? Eine schwere Kugel wird von der Erde stärker angezogen: Die Gewichtskraft ist **F = m · g**. Die Stahlkugel mit 0,26 kg hat 2,55 N, die Holzkugel mit 0,02 kg nur 0,20 N. Aber die schwere Kugel ist auch träger – sie lässt sich schwerer in Bewegung bringen. Die Beschleunigung ist Kraft durch Masse, und die Masse kürzt sich: a = m · g / m = g. Mehr Zug und mehr Trägheit heben sich genau auf.

Darum ist der [[ortsfaktor]] 9,81 N/kg dieselbe Zahl wie die Fallbeschleunigung 9,81 m/s². 1 N/kg ist dasselbe wie 1 m/s².

Beschleunigt heißt: Die Geschwindigkeit nimmt in jeder Sekunde um denselben Betrag zu, hier um 9,81 m/s. Weil die Kugel immer schneller wird, legt sie in jeder neuen Zeitspanne mehr Weg zurück. Deshalb wächst der Weg nicht mit t, sondern mit **t²**: doppelte Zeit gibt vierfachen Weg.

Warum fällt eine Feder in der Luft trotzdem langsam? Sobald sich ein Körper bewegt, wirkt der [[luftwiderstand]] nach oben. Bei der Feder ist er fast so groß wie ihre winzige Gewichtskraft, sie wird stark gebremst. Bei der Münze ist die Gewichtskraft viel größer als der Luftwiderstand, deshalb fällt sie fast frei (0,46 s statt 0,45 s). Pumpst du die Luft ab, fehlt diese bremsende Kraft, und beide fallen gleich.

Ein Vergleich: Zwei Schüler rennen los, einer trägt einen Rucksack voller Steine, aber ein Motor schiebt ihn genau im Verhältnis zu seiner Last an. Genau so „hilft“ die größere Gewichtskraft der schweren Kugel, ihre größere Trägheit zu überwinden.`,
    zh: `为什么质量没有影响？重的球被地球吸得更强：重力是 **F = m · g**。0.26 kg 的钢球受到 2.55 N，0.02 kg 的木球只受 0.20 N。但重球也更“懒”，更难被推动。加速度等于力除以质量，质量正好约掉：a = m · g / m = g。更大的拉力和更大的惯性刚好抵消。

所以[[ortsfaktor]] 9.81 N/kg 和重力加速度 9.81 m/s² 是同一个数。1 N/kg 就是 1 m/s²。

“加速”的意思是：速度每秒增加同样的量，这里是 9.81 m/s。因为小球越来越快，在每个新的时间段里走过的路程更长。所以路程不是随 t 增大，而是随 **t²** 增大：时间加倍，路程变成四倍。

那么，为什么羽毛在空气里还是落得很慢？物体一运动，向上的[[luftwiderstand]]就出现了。羽毛受到的空气阻力几乎和它微小的重力一样大，所以被强烈地阻碍。硬币的重力比空气阻力大得多，所以几乎是自由下落（0.46 s，而不是 0.45 s）。把空气抽走，这个阻碍的力就消失了，两者下落得一样快。

打个比方：两个同学起跑，一个背着装满石头的书包，但有一台电机按他的负重成比例地推着他。重球的重力就是这样“帮助”它克服更大的惯性的。`,
    en: `Why does the mass not matter? A heavy ball is attracted more strongly by the Earth: the weight is **F = m · g**. The steel ball of 0.26 kg has 2.55 N, the wooden ball of 0.02 kg only 0.20 N. But the heavy ball is also more sluggish – it is harder to set in motion. Acceleration is force divided by mass, and the mass cancels: a = m · g / m = g. More pull and more inertia cancel exactly.

That is why the [[ortsfaktor]] 9.81 N/kg is the same number as the acceleration due to gravity 9.81 m/s². 1 N/kg is the same as 1 m/s².

Accelerating means: the speed grows by the same amount every second, here by 9.81 m/s. Because the ball gets faster and faster, it covers more distance in every new time interval. So the distance does not grow with t but with **t²**: double the time gives four times the distance.

Why does a feather still fall slowly in air? As soon as a body moves, [[luftwiderstand|air resistance]] acts upwards. For the feather it is almost as large as its tiny weight, so it is slowed strongly. For the coin the weight is much larger than the air resistance, so it falls almost freely (0.46 s instead of 0.45 s). Pump out the air and this braking force is gone, and both fall alike.

A comparison: two pupils start running, one with a rucksack full of stones, but a motor pushes him in exact proportion to his load. In just this way the larger weight of the heavy ball "helps" it overcome its larger inertia.`
  },
  formula: {
    intro: {
      de: 'Aus der Ruhe, ohne Luftwiderstand, mit der Zeit t ab dem Loslassen gelten zwei Formeln. Die zweite ist die erste umgestellt nach der Fallzeit.',
      zh: '从静止开始、没有空气阻力、t 从松手时算起，有两个公式。第二个公式是把第一个公式解出下落时间。',
      en: 'From rest, without air resistance, with t counted from the moment of release, two formulas hold. The second is the first one solved for the fall time.'
    },
    eq: 'v = g · t     h = ½ · g · t²     t = √(2h / g)',
    read: {
      de: 'Die Geschwindigkeit ist g mal t. Der Fallweg ist ein halb g mal t Quadrat. Die Fallzeit ist die Wurzel aus 2 h durch g.',
      zh: '速度等于 g 乘 t。下落距离等于二分之一 g 乘 t 的平方。下落时间等于 2h 除以 g 的平方根。',
      en: 'The speed is g times t. The distance fallen is one half g times t squared. The fall time is the square root of 2 h over g.'
    },
    symbols: [
      ['g', { de: 'Fallbeschleunigung, g = 9,81 m/s² (= Ortsfaktor 9,81 N/kg)', zh: '重力加速度，g = 9.81 m/s²（= 重力场强 9.81 N/kg）', en: 'acceleration due to gravity, g = 9.81 m/s² (= gravitational field strength 9.81 N/kg)' }],
      ['t', { de: 'Fallzeit in Sekunden (s), gemessen ab dem Loslassen', zh: '下落时间，单位秒（s），从松手开始计', en: 'fall time in seconds (s), measured from the release' }],
      ['h', { de: 'Fallweg (Fallhöhe) in Metern (m)', zh: '下落距离（下落高度），单位米（m）', en: 'distance fallen (height) in metres (m)' }],
      ['v', { de: 'Geschwindigkeit nach der Zeit t in m/s', zh: '经过时间 t 后的速度，单位 m/s', en: 'speed after the time t in m/s' }]
    ],
    example: {
      de: `Die Kugel fällt h = 80 cm = 0,80 m. Dann ist t² = 2 · 0,80 m / 9,81 m/s² = 0,1631 s², also **t = 0,4039 s** – genau der Wert aus der Tabelle. Die Geschwindigkeit ist v = 9,81 m/s² · 0,4039 s = **3,96 m/s**. Der Zeitmesser zeigt 4,00 m/s, weil er etwas anderes misst: die mittlere Geschwindigkeit, während die Kugel nach dem Erreichen der Lichtschranke noch 4 cm weiterfällt (von 80 cm bis 84 cm). Das ist ungefähr die Geschwindigkeit bei 82 cm: √(2 · 9,81 m/s² · 0,82 m) ≈ 4,01 m/s. Die Zeit Δt = 0,0100 s ist auf 0,1 ms gerundet, daher 4,00 m/s.

Ein Stein fällt 10 m tief (ohne Luftwiderstand): t = √(2 · 10 m / 9,81 m/s²) = **1,43 s**. Die Geschwindigkeit ist dann 9,81 m/s² · 1,43 s ≈ **14 m/s**, das sind etwa 50 km/h.

Wichtig: Alle Längen vorher in Meter umrechnen, sonst stimmen die Einheiten nicht.`,
      zh: `小球下落 h = 80 cm = 0.80 m。于是 t² = 2 × 0.80 m / 9.81 m/s² = 0.1631 s²，**t = 0.4039 s**——正是表格里的值。速度 v = 9.81 m/s² × 0.4039 s = **3.96 m/s**。计时器显示 4.00 m/s，因为它测的是另一个量：小球到达光电门后再下落 4 cm（从 80 cm 到 84 cm）的平均速度。这大约就是 82 cm 处的速度：√(2 × 9.81 m/s² × 0.82 m) ≈ 4.01 m/s。时间 Δt = 0.0100 s 已取整到 0.1 ms，所以显示 4.00 m/s。

一块石头下落 10 m（不计空气阻力）：t = √(2 × 10 m / 9.81 m/s²) = **1.43 s**。速度约为 9.81 m/s² × 1.43 s ≈ **14 m/s**，也就是大约 50 km/h。

注意：长度要先换算成米，否则单位对不上。`,
      en: `The ball falls h = 80 cm = 0.80 m. Then t² = 2 · 0.80 m / 9.81 m/s² = 0.1631 s², so **t = 0.4039 s** – exactly the value in the table. The speed is v = 9.81 m/s² · 0.4039 s = **3.96 m/s**. The timer shows 4.00 m/s because it measures something different: the average speed while the ball falls another 4 cm after reaching the light gate (from 80 cm to 84 cm). That is roughly the speed at 82 cm: √(2 · 9.81 m/s² · 0.82 m) ≈ 4.01 m/s. The time Δt = 0.0100 s is rounded to 0.1 ms, hence 4.00 m/s.

A stone falls 10 m (without air resistance): t = √(2 · 10 m / 9.81 m/s²) = **1.43 s**. The speed is then 9.81 m/s² · 1.43 s ≈ **14 m/s**, which is about 50 km/h.

Important: convert all lengths to metres first, or the units do not fit.`
    },
    deeper: {
      de: 'Woher kommt der Faktor ½ in h = ½ · g · t²? Die Geschwindigkeit wächst gleichmäßig von 0 auf g · t. Im Mittel ist sie also nur ½ · g · t, und Weg = mittlere Geschwindigkeit mal Zeit = ½ · g · t · t. Dasselbe gilt für die Lichtschranke: Sie misst den Mittelwert über die 4 cm nach dem Erreichen von 80 cm. Die Kugel ist dort schon schneller als bei 80 cm, deshalb liegt der Wert über 3,96 m/s (4,00 m/s).',
      zh: 'h = ½ · g · t² 里的因子 ½ 从哪里来？速度从 0 均匀增大到 g · t，平均值只有 ½ · g · t，而路程 = 平均速度 × 时间 = ½ · g · t · t。光电门也是这样：它测的是到达 80 cm 之后那 4 cm 上的平均值。小球在那里已经比在 80 cm 处更快，所以数值比 3.96 m/s 大（4.00 m/s）。',
      en: 'Where does the factor ½ in h = ½ · g · t² come from? The speed grows evenly from 0 to g · t. On average it is only ½ · g · t, and distance = average speed times time = ½ · g · t · t. The same holds for the light gate: it measures the average over the 4 cm after 80 cm is reached. The ball is already faster there than at 80 cm, so the value is above 3.96 m/s (4.00 m/s).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine schwere Kugel fällt schneller als eine leichte.“', zh: '“重球比轻球下落得快。”', en: '"A heavy ball falls faster than a light one."' },
      fix: {
        de: 'Ohne störenden Luftwiderstand fallen beide gleich schnell. Die größere Gewichtskraft der schweren Kugel wird durch ihre größere Trägheit genau ausgeglichen. Deine Messung: Stahl- und Holzkugel brauchten beide 0,4515 s.',
        zh: '没有空气阻力的干扰时，两者下落得一样快。重球更大的重力正好被它更大的惯性抵消。你的测量：钢球和木球都用了 0.4515 s。',
        en: 'Without disturbing air resistance both fall equally fast. The larger weight of the heavy ball is exactly balanced by its larger inertia. Your measurement: steel and wooden ball both needed 0.4515 s.'
      }
    },
    {
      claim: { de: '„Eine Feder fällt langsam, weil sie leicht ist.“', zh: '“羽毛下落慢，是因为它轻。”', en: '"A feather falls slowly because it is light."' },
      fix: {
        de: 'Nicht die kleine Masse ist der Grund, sondern die Luft: Der Luftwiderstand ist bei der Feder fast so groß wie ihre Gewichtskraft. Im Vakuumrohr fällt sie genauso schnell wie die Münze.',
        zh: '原因不是质量小，而是空气：羽毛受到的空气阻力几乎和它的重力一样大。在真空管里，它和硬币下落得一样快。',
        en: 'The small mass is not the reason, the air is: for the feather the air resistance is almost as large as its weight. In the vacuum tube it falls just as fast as the coin.'
      }
    },
    {
      claim: { de: '„Doppelte Fallhöhe heißt doppelte Fallzeit.“', zh: '“下落高度加倍，下落时间也加倍。”', en: '"Double the height means double the fall time."' },
      fix: {
        de: 'Weil h = ½ · g · t² gilt, ist h proportional zu t². Vierfache Höhe gibt doppelte Zeit (20 cm → 80 cm: 0,2019 s → 0,4039 s). Doppelte Höhe gibt nur das 1,41-Fache der Zeit.',
        zh: '因为 h = ½ · g · t²，h 与 t² 成正比。高度变成四倍，时间才变成两倍（20 cm → 80 cm：0.2019 s → 0.4039 s）。高度加倍，时间只变成 1.41 倍。',
        en: 'Because h = ½ · g · t², h is proportional to t². Four times the height gives twice the time (20 cm → 80 cm: 0.2019 s → 0.4039 s). Double the height gives only 1.41 times the time.'
      }
    },
    {
      claim: { de: '„g = 9,81 m/s² heißt: Der Körper fällt 9,81 m in jeder Sekunde.“', zh: '“g = 9.81 m/s² 的意思是：物体每秒下落 9.81 m。”', en: '"g = 9.81 m/s² means: the body falls 9.81 m every second."' },
      fix: {
        de: 'Es ist die Zunahme der **Geschwindigkeit**: Pro Sekunde kommen 9,81 m/s dazu. Nach der ersten Sekunde ist der Körper 9,81 m/s schnell, hat aber erst 4,9 m zurückgelegt.',
        zh: '它表示**速度**的增加：每秒增加 9.81 m/s。第一秒末物体的速度是 9.81 m/s，但只下落了 4.9 m。',
        en: 'It is the increase of the **speed**: 9.81 m/s is added every second. After the first second the body moves at 9.81 m/s but has only fallen 4.9 m.'
      }
    }
  ],
  life: {
    de: `**Das Lineal-Experiment:** Eine Mitschülerin lässt ein Lineal los, du fängst es mit den Fingern. Der Fallweg verrät deine Reaktionszeit: Bei 20 cm waren es 0,20 s. Wer das Lineal erst nach 80 cm greift, hat über 0,4 s gebraucht.

**Brunnen und Steinwurf:** Mit t = √(2h / g) kannst du Tiefen schätzen. Lässt du einen Stein in einen Schacht fallen und hörst ihn nach 2 s aufschlagen (den Schall vernachlässigt), ist der Schacht etwa 20 m tief.

**Fallschirm:** Ein Fallschirmspringer fällt nicht mehr frei. Bei großer Geschwindigkeit wird der Luftwiderstand so groß wie die Gewichtskraft, dann fällt er mit gleichbleibender Geschwindigkeit weiter. Der geöffnete Schirm vergrößert die Fläche und damit den Luftwiderstand stark.

**Mond:** 1971 ließ der Astronaut David Scott einen Hammer und eine Feder fallen. Auf dem Mond gibt es keine Luft, beide kamen gleichzeitig unten an – wie bei deinem Vakuumrohr.

In der nächsten Lektion, „Kräfte addieren: das Kräfteparallelogramm“, lernst du, wie man mehrere Kräfte zu einer Gesamtkraft zusammensetzt. Bei der Gewichtskraft und dem Luftwiderstand beim Fallschirm wirken sie in entgegengesetzte Richtungen; dort geht es auch um Kräfte in verschiedenen Richtungen.`,
    zh: `**尺子实验：**同学松开一把尺子，你用手指夹住它。下落的距离能反映你的反应时间：下落 20 cm 对应 0.20 s。如果夹住尺子时已经落了 80 cm，就用了 0.4 s 以上。

**井和扔石头：**用 t = √(2h / g) 可以估计深度。把一块石头扔进竖井，2 s 后听到落地声（忽略声音传播的时间），井大约深 20 m。

**降落伞：**跳伞者不再是自由落体。速度大了以后，空气阻力会和重力一样大，这时他就以不变的速度继续下落。打开的伞大大增加了面积，因此大大增加了空气阻力。

**月球：**1971 年，宇航员大卫·斯科特在月球上松开一把锤子和一根羽毛。月球上没有空气，两者同时落地——和你的真空管里一样。

下一课“力的合成：力的平行四边形”会教你怎样把几个力合成一个总的力。跳伞时重力和空气阻力方向相反；到了那一课，你还会遇到方向各不相同的力。`,
    en: `**The ruler experiment:** a classmate lets go of a ruler and you catch it with your fingers. The distance it fell reveals your reaction time: 20 cm corresponds to 0.20 s. If you only catch it after 80 cm, you needed more than 0.4 s.

**Wells and thrown stones:** with t = √(2h / g) you can estimate depths. If you drop a stone down a shaft and hear it land after 2 s (neglecting the sound), the shaft is about 20 m deep.

**Parachute:** a skydiver is no longer in free fall. At high speed the air resistance becomes as large as the weight, and then they keep falling at constant speed. An open parachute greatly increases the area and so the air resistance.

**Moon:** in 1971 the astronaut David Scott dropped a hammer and a feather. There is no air on the Moon, and both landed together – as in your vacuum tube.

In the next lesson, "Adding forces: the parallelogram of forces", you learn how several forces are combined into one resulting force. For a parachute, weight and air resistance act in opposite directions; there you will also meet forces in different directions.`
  },
  quiz: [
    {
      q: { de: 'Ein Körper fällt aus der Ruhe 0,5 s lang frei (ohne Luftwiderstand, g = 9,81 m/s²). Welchen Weg hat er zurückgelegt?', zh: '一个物体从静止开始自由下落 0.5 s（不计空气阻力，g = 9.81 m/s²）。它下落了多远？', en: 'A body falls freely from rest for 0.5 s (no air resistance, g = 9.81 m/s²). How far has it fallen?' },
      options: [
        { de: 'etwa 1,23 m', zh: '约 1.23 m', en: 'about 1.23 m' },
        { de: 'etwa 4,91 m', zh: '约 4.91 m', en: 'about 4.91 m' },
        { de: 'etwa 2,45 m', zh: '约 2.45 m', en: 'about 2.45 m' }
      ],
      answer: 0,
      explain: { de: 'h = ½ · g · t² = ½ · 9,81 m/s² · (0,5 s)² ≈ 1,23 m. 4,91 m ist g · t (das wäre eine Geschwindigkeit in m/s), 2,45 m hat das Quadrat von t vergessen.', zh: 'h = ½ · g · t² = ½ × 9.81 m/s² × (0.5 s)² ≈ 1.23 m。4.91 是 g · t（那是以 m/s 为单位的速度）；2.45 m 是忘了对 t 取平方。', en: 'h = ½ · g · t² = ½ · 9.81 m/s² · (0.5 s)² ≈ 1.23 m. 4.91 is g · t (that would be a speed in m/s); 2.45 m forgot to square t.' }
    },
    {
      q: { de: 'Ein Körper fällt aus der Ruhe 1 m tief und braucht 0,45 s (ohne Luftwiderstand). Wie lange braucht er für 4 m?', zh: '一个物体从静止开始下落 1 m，用时 0.45 s（不计空气阻力）。下落 4 m 要多长时间？', en: 'A body falls 1 m from rest and needs 0.45 s (no air resistance). How long does it need for 4 m?' },
      options: [
        { de: 'etwa 0,9 s', zh: '约 0.9 s', en: 'about 0.9 s' },
        { de: 'etwa 1,8 s', zh: '约 1.8 s', en: 'about 1.8 s' },
        { de: 'etwa 0,45 s', zh: '约 0.45 s', en: 'about 0.45 s' },
        { de: 'etwa 0,2 s', zh: '约 0.2 s', en: 'about 0.2 s' }
      ],
      answer: 0,
      explain: { de: 'Vierfacher Weg heißt doppelte Zeit, weil h proportional zu t² ist: 2 · 0,45 s = 0,9 s. 1,8 s wäre die vierfache Zeit.', zh: '路程变成四倍，时间变成两倍，因为 h 与 t² 成正比：2 × 0.45 s = 0.9 s。1.8 s 是四倍的时间。', en: 'Four times the distance means twice the time, because h is proportional to t²: 2 · 0.45 s = 0.9 s. 1.8 s would be four times the time.' }
    },
    {
      q: { de: 'Ein Körper fällt aus der Ruhe frei (ohne Luftwiderstand, g = 9,81 m/s²). Wie schnell ist er nach 0,2 s?', zh: '一个物体从静止开始自由下落（不计空气阻力，g = 9.81 m/s²）。0.2 s 后它的速度是多少？', en: 'A body falls freely from rest (no air resistance, g = 9.81 m/s²). How fast is it after 0.2 s?' },
      options: [
        { de: 'etwa 1,96 m/s', zh: '约 1.96 m/s', en: 'about 1.96 m/s' },
        { de: 'etwa 0,2 m/s', zh: '约 0.2 m/s', en: 'about 0.2 m/s' },
        { de: 'etwa 9,81 m/s', zh: '约 9.81 m/s', en: 'about 9.81 m/s' }
      ],
      answer: 0,
      explain: { de: 'v = g · t = 9,81 m/s² · 0,2 s ≈ 1,96 m/s. 9,81 m/s wäre die Geschwindigkeit erst nach 1 s.', zh: 'v = g · t = 9.81 m/s² × 0.2 s ≈ 1.96 m/s。9.81 m/s 是 1 s 之后才有的速度。', en: 'v = g · t = 9.81 m/s² · 0.2 s ≈ 1.96 m/s. 9.81 m/s would be the speed only after 1 s.' }
    }
  ],
  ledger: [
    { v: 0.4515, calc: () => Math.round(Math.sqrt(2 * 1 / 9.81) * 1e4) / 1e4, note: 't for h = 100 cm' },
    { v: 0.2019, calc: () => Math.round(Math.sqrt(2 * 0.2 / 9.81) * 1e4) / 1e4, note: 't for h = 20 cm' },
    { v: 0.2856, calc: () => Math.round(Math.sqrt(2 * 0.4 / 9.81) * 1e4) / 1e4, note: 't for h = 40 cm' },
    { v: 0.4039, calc: () => Math.round(Math.sqrt(2 * 0.8 / 9.81) * 1e4) / 1e4, note: 't for h = 80 cm' },
    { v: 4.01, calc: () => Math.sqrt(2 * 9.81 * 0.82), approx: true, note: 'speed at 82 cm, mid of the gate stretch 80-84 cm (4.011)' },
    { v: 0.01, calc: () => Math.round((Math.sqrt(2 * 0.84 / 9.81) - Math.sqrt(2 * 0.8 / 9.81)) * 1e4) / 1e4, note: 'Δt at h = 80 cm, rounded to 0.1 ms' },
    { v: 0.82, calc: () => 0.8 + 0.02, note: 'mid of 80-84 cm in m' },
    { v: 9.81, calc: () => 2 * 0.8 / (0.4039 * 0.4039), note: '2h/t² (sim shows 2 decimals)' },
    { v: 2.07, calc: () => 0.04 / (Math.round((Math.sqrt(2 * 0.24 / 9.81) - Math.sqrt(2 * 0.2 / 9.81)) * 1e4) / 1e4), note: 'v = d/Δt at h = 20 cm' },
    { v: 2.88, calc: () => 0.04 / (Math.round((Math.sqrt(2 * 0.44 / 9.81) - Math.sqrt(2 * 0.4 / 9.81)) * 1e4) / 1e4), note: 'v = d/Δt at h = 40 cm' },
    { v: 4.0, calc: () => 0.04 / (Math.round((Math.sqrt(2 * 0.84 / 9.81) - Math.sqrt(2 * 0.8 / 9.81)) * 1e4) / 1e4), note: 'v = d/Δt at h = 80 cm' },
    { v: 13, calc: () => 260 / 20, note: 'mass ratio steel/wood' },
    { v: 2.55, calc: () => 0.26 * 9.81, note: 'weight of steel ball in N' },
    { v: 0.2, calc: () => 0.02 * 9.81, approx: true, note: 'weight of wooden ball in N (0.196)' },
    { v: 0.1631, calc: () => 2 * 0.8 / 9.81, note: 't² for 80 cm' },
    { v: 3.96, calc: () => 9.81 * 0.4039, note: 'v = g t at 80 cm' },
    { v: 1.43, calc: () => Math.sqrt(2 * 10 / 9.81), note: 't for 10 m' },
    { v: 14, calc: () => 9.81 * Math.sqrt(2 * 10 / 9.81), approx: true, note: 'v after 10 m (14.0 m/s)' },
    { v: 50, calc: () => 9.81 * Math.sqrt(2 * 10 / 9.81) * 3.6, approx: true, note: 'v after 10 m in km/h (50.4)' },
    { v: 4.9, calc: () => 0.5 * 9.81, approx: true, note: 'distance after 1 s (4.905)' },
    { v: 1.41, calc: () => Math.SQRT2, approx: true, note: 'time factor for double height' },
    { v: 20, calc: () => 0.5 * 9.81 * 4, approx: true, note: 'well depth after 2 s (19.6)' },
    { v: 1.23, calc: () => 0.5 * 9.81 * 0.25, approx: true, note: 'quiz 1 (1.226)' },
    { v: 4.91, calc: () => 9.81 * 0.5, approx: true, note: 'quiz 1 wrong (4.905)' },
    { v: 2.45, calc: () => 0.5 * 9.81 * 0.5, approx: true, note: 'quiz 1 wrong (2.4525)' },
    { v: 1.96, calc: () => 9.81 * 0.2, approx: true, note: 'quiz 3 (1.962)' }
  ]
});
