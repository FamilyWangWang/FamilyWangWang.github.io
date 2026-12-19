/* M-C02 · Wissen: Beschleunigung / 加速度 / Acceleration */
Lab.deep({
  id: 'M-C02',
  lead: {
    de: 'Ein Körper ist beschleunigt, wenn sich seine Geschwindigkeit ändert. Die [[beschleunigung]] a sagt, **um wie viel die Geschwindigkeit in jeder Sekunde zunimmt**: a = Δv / Δt. Rollt ein Wagen aus der Ruhe mit gleichbleibendem a los, wächst seine Geschwindigkeit mit der Zeit, sein Weg aber mit dem **Quadrat** der Zeit.',
    zh: '物体的速度发生变化，就是在做加速运动。[[beschleunigung]] a 表示**速度每秒增加多少**：a = Δv / Δt。小车从静止出发、a 保持不变时，速度与时间成正比，而路程与时间的**平方**成正比。',
    en: 'A body is accelerating when its speed changes. The [[beschleunigung]] a tells you **by how much the speed increases every second**: a = Δv / Δt. If a cart rolls off from rest with constant a, its speed grows in proportion to the time, but its distance grows with the **square** of the time.'
  },
  seen: {
    de: `Die Fahrbahn war am Anfang um h = 2 cm angehoben (auf 100 cm Länge). Der Wagen hatte keinen Motor und rollte aus der Ruhe los. Lichtschranke 1 stand am Start, Lichtschranke 2 im Abstand s. Die Zeit t läuft ab dem Loslassen.

Bei s = 20 cm zeigte der Zeitmesser 1,428 s. Du solltest vorhersagen, wie lange der Wagen bis s = 80 cm braucht. Viermal so weit – aber nicht viermal so lange. So sieht eine typische Messreihe aus:

<table><tr><th>s</th><th>t</th><th>2s / t²</th><th>Δt</th><th>v = b / Δt</th></tr><tr><td>20 cm</td><td>1,428 s</td><td>19,6 cm/s²</td><td>0,169 s</td><td>29,6 cm/s</td></tr><tr><td>40 cm</td><td>2,019 s</td><td>19,6 cm/s²</td><td>0,122 s</td><td>41,0 cm/s</td></tr><tr><td>60 cm</td><td>2,473 s</td><td>19,6 cm/s²</td><td>0,101 s</td><td>49,5 cm/s</td></tr><tr><td>80 cm</td><td>2,856 s</td><td>19,6 cm/s²</td><td>0,088 s</td><td>56,8 cm/s</td></tr></table>

Für 80 cm braucht der Wagen genau doppelt so lange wie für 20 cm. Im Weg-Zeit-Diagramm liegen die Punkte auf einer nach oben gebogenen Kurve, einer halben Parabel. Die Geschwindigkeit v = b / Δt rechnet die Tabelle aus der Zeit Δt aus, in der die b = 5 cm breite Fahne die Lichtschranke 2 verdeckt. Im rechten Diagramm liegen diese Punkte auf einer Geraden durch den Ursprung. In der Spalte 2s / t² steht immer derselbe Wert.

Danach hast du die Bahn auf h = 4 cm angehoben. Der Wagen wurde schneller, und 2s / t² stieg auf etwa 39,2 cm/s², also auf das Doppelte. Bei s = 20 cm brauchte er nur noch 1,010 s.`,
    zh: `轨道起点一开始垫高了 h = 2 cm（轨道长 100 cm）。小车没有电机，从静止开始滚下。光电门 1 在起点，光电门 2 距起点 s。时间 t 从松开小车时开始计时。

s = 20 cm 时，计时器显示 1.428 s。接着要你预测小车到 s = 80 cm 要多久。路程是四倍——但时间并不是四倍。一组典型的测量结果如下：

<table><tr><th>s</th><th>t</th><th>2s / t²</th><th>Δt</th><th>v = b / Δt</th></tr><tr><td>20 cm</td><td>1.428 s</td><td>19.6 cm/s²</td><td>0.169 s</td><td>29.6 cm/s</td></tr><tr><td>40 cm</td><td>2.019 s</td><td>19.6 cm/s²</td><td>0.122 s</td><td>41.0 cm/s</td></tr><tr><td>60 cm</td><td>2.473 s</td><td>19.6 cm/s²</td><td>0.101 s</td><td>49.5 cm/s</td></tr><tr><td>80 cm</td><td>2.856 s</td><td>19.6 cm/s²</td><td>0.088 s</td><td>56.8 cm/s</td></tr></table>

到 80 cm 所用的时间正好是到 20 cm 的两倍。在路程–时间图像中，这些点落在一条向上弯曲的曲线上，即半条抛物线。速度 v = b / Δt 是表格用挡光片（宽 b = 5 cm）遮住光电门 2 的时间 Δt 算出来的。在右边的图像中，这些点落在一条过原点的直线上。2s / t² 那一列的数值始终相同。

之后你把轨道垫高到 h = 4 cm。小车变快了，2s / t² 增大到约 39.2 cm/s²，是原来的两倍。s = 20 cm 时，它只需要 1.010 s。`,
    en: `At the start the track was raised by h = 2 cm (over 100 cm of length). The cart had no motor and rolled off from rest. Gate 1 stood at the start, gate 2 at a distance s. The time t runs from the moment of release.

At s = 20 cm the timer showed 1.428 s. You were asked to predict how long the cart needs for s = 80 cm. Four times as far – but not four times as long. A typical series of measurements:

<table><tr><th>s</th><th>t</th><th>2s / t²</th><th>Δt</th><th>v = b / Δt</th></tr><tr><td>20 cm</td><td>1.428 s</td><td>19.6 cm/s²</td><td>0.169 s</td><td>29.6 cm/s</td></tr><tr><td>40 cm</td><td>2.019 s</td><td>19.6 cm/s²</td><td>0.122 s</td><td>41.0 cm/s</td></tr><tr><td>60 cm</td><td>2.473 s</td><td>19.6 cm/s²</td><td>0.101 s</td><td>49.5 cm/s</td></tr><tr><td>80 cm</td><td>2.856 s</td><td>19.6 cm/s²</td><td>0.088 s</td><td>56.8 cm/s</td></tr></table>

For 80 cm the cart needs exactly twice as long as for 20 cm. In the distance–time graph the points lie on a curve bending upwards, half a parabola. The table calculates the speed v = b / Δt from the time Δt for which the b = 5 cm wide flag covers gate 2. In the right-hand graph these points lie on a straight line through the origin. The column 2s / t² always shows the same value.

Then you raised the track to h = 4 cm. The cart got faster, and 2s / t² rose to about 39.2 cm/s², twice as much. At s = 20 cm it needed only 1.010 s.`
  },
  why: {
    de: `Auf der geneigten Bahn zieht ein Teil der Gewichtskraft den Wagen den Hang hinab, die Hangabtriebskraft. Sie ist an jeder Stelle der Bahn gleich groß. Eine gleichbleibende Kraft ergibt eine gleichbleibende Beschleunigung: In jeder Sekunde kommt dieselbe Portion Geschwindigkeit dazu. Das nennt man [[gleichmaessig_beschleunigt]]e Bewegung.

Warum wächst der Weg mit t²? Weil der Wagen immer schneller wird, legt er in jeder Sekunde mehr Weg zurück als in der vorigen. Beginnt er aus der Ruhe, ist seine Geschwindigkeit nach der Zeit t gleich a · t. Im Durchschnitt über die Zeit ist sie halb so groß, also ½ · a · t. Weg = Durchschnittsgeschwindigkeit mal Zeit, also s = ½ · a · t². Verdoppelst du t, wird der Weg 2 · 2 = 4-mal so lang. Genau das hast du gemessen: 20 cm in 1,428 s, 80 cm in 2,856 s.

Das Labor rechnet idealisiert: ohne Reibung und ohne die Drehung der Räder. Dann ist die Hangabtriebskraft F<sub>H</sub> = G · h / l und die Beschleunigung a = g · h / l. Dabei ist l die Länge der Bahn (100 cm, die schräge Strecke) und h die Höhe, um die ihr Anfang angehoben ist; h / l ist also der Sinus des Neigungswinkels. Mit g = 981 cm/s² gilt: Bei h = 2 cm ergibt das 19,62 cm/s², bei h = 4 cm das Doppelte, 39,24 cm/s². Die Tabelle zeigt gerundete Werte: 19,6 und 39,2.

Ein Vergleich: Du bekommst jede Sekunde dieselbe Portion Tempo geschenkt – bei a = 19,6 cm/s² nach 1 s 19,6 cm/s, nach 2 s 39,2 cm/s. Das Tempo wächst gleichmäßig, der Weg immer schneller.

Die Lichtschranke zeigt keine Geschwindigkeit an einem Punkt, sondern v = b / Δt: die **mittlere** Geschwindigkeit, während die Fahne die 5 cm vom Ort s bis s + 5 cm durchfährt. Bei gleichbleibendem a ist das genau die Geschwindigkeit in der Mitte der Zeit Δt, also a · (t + Δt / 2). Sie ist deshalb etwas größer als a · t am Ort s. Das Diagramm trägt die Punkte bei t + Δt / 2 ein, und dann liegen sie auf der Geraden.`,
    zh: `在倾斜的轨道上，重力的一部分把小车沿斜面往下拉，这就是下滑分力。它在轨道上每一处都一样大。恒定的力产生恒定的加速度：每一秒增加的速度都一样多。这叫做[[gleichmaessig_beschleunigt]]运动。

为什么路程与 t² 成正比？因为小车越来越快，每一秒走的路程都比前一秒多。从静止开始，经过时间 t 后速度为 a · t。在这段时间内的平均速度是它的一半，即 ½ · a · t。路程 = 平均速度 × 时间，所以 s = ½ · a · t²。t 加倍，路程就变成 2 · 2 = 4 倍。你测到的正是这样：1.428 s 走 20 cm，2.856 s 走 80 cm。

实验室的计算是理想化的：没有摩擦，车轮的转动也不考虑。这时下滑分力 F<sub>H</sub> = G · h / l，加速度 a = g · h / l。其中 l 是轨道的长度（100 cm，即斜面的长度），h 是轨道起点垫高的高度；h / l 就是倾角的正弦。取 g = 981 cm/s²：h = 2 cm 时得 19.62 cm/s²，h = 4 cm 时是它的两倍，即 39.24 cm/s²。表格显示的是取整后的值：19.6 和 39.2。

打个比方：每过一秒就送你同样一份速度——a = 19.6 cm/s² 时，1 s 后是 19.6 cm/s，2 s 后是 39.2 cm/s。速度均匀增加，路程却增加得越来越快。

光电门显示的并不是某一点的速度，而是 v = b / Δt：挡光片通过从 s 到 s + 5 cm 这 5 cm 期间的**平均**速度。加速度 a 不变时，它恰好等于时间 Δt 中间时刻的速度，即 a · (t + Δt / 2)，所以比位置 s 处的 a · t 略大。图像把这些点画在 t + Δt / 2 处，这样它们就落在那条直线上。`,
    en: `On the tilted track part of the weight pulls the cart down the slope: the downhill force. It is equally large everywhere on the track. A constant force gives a constant acceleration: the same portion of speed is added every second. That is called [[gleichmaessig_beschleunigt|uniformly accelerated]] motion.

Why does the distance grow with t²? Because the cart gets faster and faster, it covers more distance in each second than in the one before. Starting from rest, its speed after the time t is a · t. Averaged over that time it is half as large, ½ · a · t. Distance = average speed times time, so s = ½ · a · t². Double t and the distance becomes 2 · 2 = 4 times as long. That is exactly what you measured: 20 cm in 1.428 s, 80 cm in 2.856 s.

The lab calculates in an idealised way: no friction and no turning of the wheels. Then the downhill force is F<sub>H</sub> = G · h / l and the acceleration is a = g · h / l. Here l is the length of the track (100 cm, the sloping line) and h is the height by which its start is raised; so h / l is the sine of the angle of slope. With g = 981 cm/s²: for h = 2 cm that gives 19.62 cm/s², for h = 4 cm twice that, 39.24 cm/s². The table shows rounded values: 19.6 and 39.2.

A comparison: you are given the same portion of speed every second – with a = 19.6 cm/s², 19.6 cm/s after 1 s, 39.2 cm/s after 2 s. The speed grows evenly, the distance faster and faster.

The light gate does not show the speed at one point but v = b / Δt: the **mean** speed while the flag passes the 5 cm from position s to s + 5 cm. For constant a this is exactly the speed in the middle of the time Δt, a · (t + Δt / 2). So it is slightly larger than a · t at position s. The graph plots the points at t + Δt / 2, and then they lie on the straight line.`
  },
  formula: {
    intro: {
      de: 'Aus der Ruhe heraus mit gleichbleibender Beschleunigung a gelten zwei Gleichungen: eine für die Geschwindigkeit, eine für den Weg.',
      zh: '从静止出发、加速度 a 保持不变时，有两个公式：一个给出速度，一个给出路程。',
      en: 'Starting from rest with constant acceleration a, two equations hold: one for the speed, one for the distance.'
    },
    eq: 'a = Δv / Δt;  v = a · t;  s = ½ · a · t²',
    read: {
      de: 'Beschleunigung gleich Geschwindigkeitsänderung durch Zeit; Geschwindigkeit gleich a mal t; Weg gleich ein halb a mal t zum Quadrat. Aus Weg und Zeit folgt a = 2s / t².',
      zh: '加速度等于速度变化量除以时间；速度等于 a 乘 t；路程等于二分之一 a 乘 t 的平方。由路程和时间得 a = 2s / t²。',
      en: 'acceleration equals change of speed divided by time; speed equals a times t; distance equals one half a times t squared. From distance and time follows a = 2s / t².'
    },
    symbols: [
      ['a', { de: 'Beschleunigung in m/s² (Zunahme der Geschwindigkeit pro Sekunde)', zh: '加速度，单位 m/s²（每秒速度的增加量）', en: 'acceleration in m/s² (increase of speed per second)' }],
      ['v', { de: 'Geschwindigkeit in m/s', zh: '速度，单位 m/s', en: 'speed in m/s' }],
      ['t', { de: 'Zeit seit dem Start in s', zh: '从起动开始的时间，单位 s', en: 'time since the start in s' }],
      ['s', { de: 'zurückgelegter Weg in m', zh: '通过的路程，单位 m', en: 'distance covered in m' }]
    ],
    example: {
      de: `Aus der Tabelle: s = 80 cm in t = 2,856 s. Dann ist a = 2s / t² = 2 · 80 cm / (2,856 s)² ≈ 19,6 cm/s² = 0,196 m/s².

Probe mit s = ½ · a · t²: ½ · 0,196 m/s² · (2,856 s)² ≈ 0,80 m = 80 cm. Das passt.

Geschwindigkeit am Ende der 80 cm: v = a · t = 19,6 cm/s² · 2,856 s ≈ 56,0 cm/s. Die Tabelle zeigt mit der Fahne 5 cm / 0,088 s ≈ 56,8 cm/s – etwas mehr, weil die Fahne die mittlere Geschwindigkeit auf den 5 cm hinter der Lichtschranke misst (Zeitmitte bei t + Δt / 2) und nicht die Geschwindigkeit genau am Ort s.`,
      zh: `取表格中的 s = 80 cm、t = 2.856 s。则 a = 2s / t² = 2 · 80 cm / (2.856 s)² ≈ 19.6 cm/s² = 0.196 m/s²。

用 s = ½ · a · t² 验算：½ · 0.196 m/s² · (2.856 s)² ≈ 0.80 m = 80 cm。吻合。

走完 80 cm 时的速度：v = a · t = 19.6 cm/s² · 2.856 s ≈ 56.0 cm/s。表格用挡光片得到 5 cm ÷ 0.088 s ≈ 56.8 cm/s——略大一点，因为挡光片测的是光电门之后 5 cm 内的平均速度（对应的时刻是 t + Δt / 2），而不是恰好在位置 s 处的速度。`,
      en: `From the table: s = 80 cm in t = 2.856 s. Then a = 2s / t² = 2 · 80 cm / (2.856 s)² ≈ 19.6 cm/s² = 0.196 m/s².

Check with s = ½ · a · t²: ½ · 0.196 m/s² · (2.856 s)² ≈ 0.80 m = 80 cm. It fits.

Speed at the end of the 80 cm: v = a · t = 19.6 cm/s² · 2.856 s ≈ 56.0 cm/s. With the flag the table gives 5 cm / 0.088 s ≈ 56.8 cm/s – slightly more, because the flag measures the mean speed over the 5 cm beyond the gate (middle of the time at t + Δt / 2), not the speed exactly at position s.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Weg ist viermal so lang, also dauert es viermal so lange.“', zh: '“路程是四倍，所以时间也是四倍。”', en: '"The distance is four times as long, so it takes four times as long."' },
      fix: {
        de: 'Das gilt nur für gleichförmige Bewegung. Hier wird der Wagen schneller: 20 cm brauchen 1,428 s, 80 cm 2,856 s, also die doppelte Zeit. Es gilt s = ½ · a · t².',
        zh: '这只适用于匀速运动。这里小车越来越快：20 cm 用 1.428 s，80 cm 只用 2.856 s，即两倍的时间。路程和时间由 s = ½ · a · t² 联系起来。',
        en: 'That holds only for uniform motion. Here the cart gets faster: 20 cm take 1.428 s, 80 cm only 2.856 s, twice the time. Distance and time are linked by s = ½ · a · t².'
      }
    },
    {
      claim: { de: '„Wer schnell fährt, hat eine große Beschleunigung.“', zh: '“速度快，加速度就大。”', en: '"Whoever is fast has a large acceleration."' },
      fix: {
        de: 'Die Beschleunigung misst die **Änderung** der Geschwindigkeit. Ein Auto, das gleichmäßig mit 100 km/h fährt, hat a = 0. Umgekehrt ist ein Wagen beim Start schon beschleunigt, obwohl er noch steht (v = 0).',
        zh: '加速度衡量的是速度的**变化**。以 100 km/h 匀速行驶的汽车 a = 0。反过来，小车刚起动时虽然还没动（v = 0），却已经有加速度。',
        en: 'Acceleration measures the **change** of speed. A car driving steadily at 100 km/h has a = 0. Conversely, a cart at the start is already accelerating although it is still at rest (v = 0).'
      }
    },
    {
      claim: { de: '„Bei doppelter Höhe der Bahn ist der Wagen am Ziel doppelt so schnell.“', zh: '“轨道垫得高一倍，小车到终点时速度也快一倍。”', en: '"With the track raised twice as high, the cart is twice as fast at the gate."' },
      fix: {
        de: 'Verdoppelt wird die Beschleunigung (19,6 → 39,2 cm/s²), nicht die Geschwindigkeit an derselben Stelle. Bei s = 80 cm misst die Tabelle 56,8 cm/s bei h = 2 cm und 80,6 cm/s bei h = 4 cm, also nur das 1,4-Fache. Dafür kommt der Wagen in kürzerer Zeit an: 2,019 s statt 2,856 s.',
        zh: '加倍的是加速度（19.6 → 39.2 cm/s²），而不是同一位置上的速度。s = 80 cm 时，表格里 h = 2 cm 是 56.8 cm/s，h = 4 cm 是 80.6 cm/s，只有约 1.4 倍。不过小车用的时间更短：2.019 s，而不是 2.856 s。',
        en: 'What doubles is the acceleration (19.6 → 39.2 cm/s²), not the speed at the same place. At s = 80 cm the table shows 56.8 cm/s for h = 2 cm and 80.6 cm/s for h = 4 cm, only about 1.4 times as much. The cart does arrive sooner: 2.019 s instead of 2.856 s.'
      }
    },
    {
      claim: { de: '„Beim Bremsen gibt es keine Beschleunigung.“', zh: '“刹车时没有加速度。”', en: '"When braking there is no acceleration."' },
      fix: {
        de: 'Auch beim Bremsen ändert sich die Geschwindigkeit, also gibt es eine Beschleunigung. Sie ist **negativ** (Verzögerung): Δv ist negativ, also auch a = Δv / Δt.',
        zh: '刹车时速度同样在变化，所以也有加速度。它是**负的**（减速）：Δv 为负，所以 a = Δv / Δt 也为负。',
        en: 'When braking the speed changes too, so there is an acceleration. It is **negative** (deceleration): Δv is negative, so a = Δv / Δt is too.'
      }
    }
  ],
  life: {
    de: `**Anfahren:** Ein Auto, das in 10 s von 0 auf 100 km/h (28 m/s) beschleunigt, hat im Mittel a ≈ 2,8 m/s². Dein Wagen im Labor schafft nur 0,196 m/s² – dafür ist die Bahn auch nur 2 cm angehoben.

**Bremsen:** Wird das Auto langsamer, ist die Beschleunigung negativ. Wie lang ein Auto zum Anhalten braucht, ist die Frage der nächsten Lektion „Reaktionsweg, Bremsweg, Anhalteweg“ – dort rechnest du mit einer negativen Beschleunigung und mit den Weg-Formeln dieser Lektion.`,
    zh: `**起步：** 一辆汽车在 10 s 内从 0 加速到 100 km/h（28 m/s），平均加速度 a ≈ 2.8 m/s²。实验室里的小车只有 0.196 m/s²——因为轨道只垫高了 2 cm。

**刹车：** 汽车变慢时，加速度是负的。汽车需要多长距离才能停下来，是下一课“反应距离、制动距离、停车距离”的问题——在那里你要用到负的加速度和本课的路程公式。`,
    en: `**Pulling away:** a car that accelerates from 0 to 100 km/h (28 m/s) in 10 s has a mean a ≈ 2.8 m/s². Your cart in the lab manages only 0.196 m/s² – the track is raised by only 2 cm.

**Braking:** when a car slows down, the acceleration is negative. How far a car needs to stop is the question of the next lesson, "Reaction, braking and stopping distance" – there you work with a negative acceleration and the distance formulas of this lesson.`
  },
  quiz: [
    {
      q: { de: 'Ein Radfahrer steigert seine Geschwindigkeit gleichmäßig in 4 s von 2 m/s auf 14 m/s. Wie groß ist seine Beschleunigung?', zh: '一名骑车人在 4 s 内把速度从 2 m/s 均匀增大到 14 m/s。他的加速度是多少？', en: 'A cyclist increases speed uniformly from 2 m/s to 14 m/s in 4 s. What is the acceleration?' },
      options: [
        { de: '3 m/s²', zh: '3 m/s²', en: '3 m/s²' },
        { de: '3,5 m/s²', zh: '3.5 m/s²', en: '3.5 m/s²' },
        { de: '4 m/s²', zh: '4 m/s²', en: '4 m/s²' },
        { de: '12 m/s²', zh: '12 m/s²', en: '12 m/s²' }
      ],
      answer: 0,
      explain: { de: 'Δv = 14 m/s − 2 m/s = 12 m/s, a = 12 m/s : 4 s = 3 m/s². 12 m/s² wäre Δv ohne Division durch die Zeit.', zh: 'Δv = 14 m/s − 2 m/s = 12 m/s，a = 12 m/s ÷ 4 s = 3 m/s²。12 m/s² 是没有除以时间的结果。', en: 'Δv = 14 m/s − 2 m/s = 12 m/s, a = 12 m/s ÷ 4 s = 3 m/s². 12 m/s² forgets to divide by the time.' }
    },
    {
      q: { de: 'Ein Körper startet aus der Ruhe und beschleunigt gleichmäßig mit a = 0,5 m/s². Welchen Weg legt er in 6 s zurück?', zh: '一个物体从静止开始以 a = 0.5 m/s² 匀加速。6 s 内通过的路程是多少？', en: 'A body starts from rest and accelerates uniformly with a = 0.5 m/s². How far does it travel in 6 s?' },
      options: [
        { de: '9 m', zh: '9 m', en: '9 m' },
        { de: '3 m', zh: '3 m', en: '3 m' },
        { de: '18 m', zh: '18 m', en: '18 m' },
        { de: '1,5 m', zh: '1.5 m', en: '1.5 m' }
      ],
      answer: 0,
      explain: { de: 's = ½ · a · t² = ½ · 0,5 m/s² · (6 s)² = 9 m. 3 wäre a · t = 3 m/s, die Geschwindigkeit nach 6 s, und keine Strecke.', zh: 's = ½ · a · t² = ½ × 0.5 m/s² × (6 s)² = 9 m。3 是 a · t = 3 m/s，即 6 s 后的速度，不是路程。', en: 's = ½ · a · t² = ½ · 0.5 m/s² · (6 s)² = 9 m. 3 would be a · t = 3 m/s, the speed after 6 s, not a distance.' }
    },
    {
      q: { de: 'Im Labor (Reibung vernachlässigt) wird die Bahn von h = 2 cm auf h = 4 cm angehoben. Der Wagen startet aus der Ruhe und soll dieselbe Strecke s zurücklegen. Wie ändert sich die Zeit?', zh: '在实验中（忽略摩擦）把轨道从 h = 2 cm 抬高到 h = 4 cm。小车从静止出发，通过同样的距离 s。所需时间怎样变化？', en: 'In the lab (friction neglected) the track is raised from h = 2 cm to h = 4 cm. The cart starts from rest and covers the same distance s. How does the time change?' },
      options: [
        { de: 'Sie sinkt auf etwa das 0,71-Fache.', zh: '降为约 0.71 倍。', en: 'It falls to about 0.71 times.' },
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It is halved.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }
      ],
      answer: 0,
      explain: { de: 'a verdoppelt sich, und aus s = ½ · a · t² folgt t = √(2s / a). Die Zeit sinkt um den Faktor 1/√2 ≈ 0,71. Die Tabelle zeigt es: 1,428 s → 1,010 s.', zh: 'a 加倍，由 s = ½ · a · t² 得 t = √(2s / a)。时间减小为原来的 1/√2 ≈ 0.71。表格里正是如此：1.428 s → 1.010 s。', en: 'a doubles, and s = ½ · a · t² gives t = √(2s / a). The time falls by the factor 1/√2 ≈ 0.71. The table shows it: 1.428 s → 1.010 s.' }
    }
  ],
  ledger: [
    { v: 1.428, calc: () => Math.sqrt(2 * 20 / 19.62), approx: true, note: 't at s=20, h=2 (s)' },
    { v: 2.019, calc: () => Math.sqrt(2 * 40 / 19.62), approx: true, note: 't at 40' },
    { v: 2.473, calc: () => Math.sqrt(2 * 60 / 19.62), approx: true, note: 't at 60' },
    { v: 2.856, calc: () => Math.sqrt(2 * 80 / 19.62), approx: true, note: 't at 80' },
    { v: 19.6, calc: () => 981 * 2 / 100, approx: true, note: 'a at h=2 (cm/s²)' },
    { v: 19.62, calc: () => 981 * 2 / 100, note: 'a at h=2 exact' },
    { v: 39.2, calc: () => 981 * 4 / 100, approx: true, note: 'a at h=4' },
    { v: 39.24, calc: () => 981 * 4 / 100, note: 'a at h=4 exact' },
    { v: 0.196, calc: () => 981 * 2 / 100 / 100, approx: true, note: 'a in m/s²' },
    { v: 0.169, calc: () => Math.sqrt(2 * 25 / 19.62) - Math.sqrt(2 * 20 / 19.62), approx: true, note: 'Δt at 20' },
    { v: 0.122, calc: () => Math.sqrt(2 * 45 / 19.62) - Math.sqrt(2 * 40 / 19.62), approx: true, note: 'Δt at 40' },
    { v: 0.101, calc: () => Math.sqrt(2 * 65 / 19.62) - Math.sqrt(2 * 60 / 19.62), approx: true, note: 'Δt at 60' },
    { v: 0.088, calc: () => Math.sqrt(2 * 85 / 19.62) - Math.sqrt(2 * 80 / 19.62), approx: true, note: 'Δt at 80' },
    { v: 29.6, calc: () => 5 / (Math.round(1000 * (Math.sqrt(2 * 25 / 19.62) - Math.sqrt(2 * 20 / 19.62))) / 1000), approx: true, note: 'v flag (Δt rounded to ms) at 20' },
    { v: 41.0, calc: () => 5 / (Math.round(1000 * (Math.sqrt(2 * 45 / 19.62) - Math.sqrt(2 * 40 / 19.62))) / 1000), approx: true, note: 'v flag (Δt rounded to ms) at 40' },
    { v: 49.5, calc: () => 5 / (Math.round(1000 * (Math.sqrt(2 * 65 / 19.62) - Math.sqrt(2 * 60 / 19.62))) / 1000), approx: true, note: 'v flag (Δt rounded to ms) at 60' },
    { v: 56.8, calc: () => 5 / (Math.round(1000 * (Math.sqrt(2 * 85 / 19.62) - Math.sqrt(2 * 80 / 19.62))) / 1000), approx: true, note: 'v flag (Δt rounded to ms) at 80' },
    { v: 1.010, calc: () => Math.sqrt(2 * 20 / 39.24), approx: true, note: 't at 20, h=4' },
    { v: 2.019, calc: () => Math.sqrt(2 * 80 / 39.24), approx: true, note: 't at 80, h=4' },
    { v: 80.6, calc: () => 5 / (Math.round(1000 * (Math.sqrt(2 * 85 / 39.24) - Math.sqrt(2 * 80 / 39.24))) / 1000), approx: true, note: 'v flag (Δt rounded to ms) at 80, h=4' },
    { v: 56.0, calc: () => 19.62 * 2.856, approx: true, note: 'a·t at 80 cm' },
    { v: 0.80, calc: () => 0.5 * 0.196 * 2.856 * 2.856, approx: true, note: 's check in m' },
    { v: 1.4, calc: () => 80.6 / 56.8, approx: true, note: 'speed ratio (rounded)' },
    { v: 0.71, calc: () => 1 / Math.SQRT2, approx: true, note: 'time factor for double a' },
    { v: 2.8, calc: () => 28 / 10, note: 'car a' },
    { v: 3, calc: () => (14 - 2) / 4, note: 'quiz 1' },
    { v: 12, calc: () => 14 - 2, note: 'quiz 1 Δv' },
    { v: 9, calc: () => 0.5 * 0.5 * 36, note: 'quiz 2' },
    { v: 3, calc: () => 0.5 * 6, note: 'quiz 2 a·t' }
  ]
});
