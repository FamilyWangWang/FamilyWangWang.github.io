/* G-B05 · Wissen: Der Kreisumfang: ein Rad abrollen / 圆的周长：滚动车轮 / The circumference: rolling a wheel */
Lab.deep({
  id: 'G-B05',
  lead: {
    de: 'Rollt ein Rad einmal ganz herum, ohne zu rutschen, kommt es genau um seinen [[kreisumfang|Umfang]] weiter. Und dieser Umfang ist bei **jedem** Kreis dasselbe Vielfache des Durchmessers: π-mal, also etwas mehr als dreimal.',
    zh: '车轮不打滑地滚一整圈，前进的距离正好是它的[[kreisumfang|周长]]。而且对**每一个**圆，周长都是直径的同一个倍数：π 倍，也就是比三倍多一点。',
    en: 'If a wheel rolls round exactly once without slipping, it moves on by exactly its [[kreisumfang|circumference]]. And for **every** circle this circumference is the same multiple of the diameter: π times, so a little more than three times.'
  },
  seen: {
    de: `Im Labor rollt ein Rad neben Meter-Marken. Eine orange Speiche zeigt, wie weit es sich gedreht hat, und ein oranger Streifen am Boden zeigt den abgerollten Weg.

Zuerst hat ein Rad mit 60 cm Durchmesser eine halbe Umdrehung gemacht und ist 0,94 m weit gekommen. Dann hast du es mit dem Regler **Umdrehungen** genau einmal abgerollt: 1,88 m.

Danach hast du geschätzt, wie weit ein Rad mit 80 cm Durchmesser bei einer Umdrehung kommt: etwa 2,51 m. Das ist doppelt so weit wie beim 40-cm-Rad mit etwa 1,26 m.

Zuletzt sollte ein Fahrradrad mit 70 cm Durchmesser mindestens 5 m weit kommen. Die Werte aus dem Labor:

<table><tr><th>Durchmesser</th><th>Umdrehungen</th><th>Weg</th></tr><tr><td>60 cm</td><td>0,5</td><td>0,94 m</td></tr><tr><td>60 cm</td><td>1</td><td>1,88 m</td></tr><tr><td>70 cm</td><td>2,25</td><td>4,95 m</td></tr><tr><td>70 cm</td><td>2,5</td><td>5,50 m</td></tr></table>

Mit 2,25 Umdrehungen fehlen noch 5 cm. In Viertelschritten sind also mindestens 2,5 Umdrehungen nötig.`,
    zh: `实验室里，一个车轮沿着标有米数的地面滚动。橙色的辐条显示车轮转了多少，地上的橙色长条显示滚过的距离。

先是直径 60 cm 的车轮转了半圈，前进了 0.94 m。接着你用**转数**滑块让它正好滚一圈：1.88 m。

然后你猜了直径 80 cm 的车轮转一圈能走多远：约 2.51 m。这正好是 40 cm 车轮（约 1.26 m）的两倍。

最后，要让直径 70 cm 的自行车轮至少前进 5 m。实验室里的数值如下：

<table><tr><th>直径</th><th>转数</th><th>距离</th></tr><tr><td>60 cm</td><td>0.5</td><td>0.94 m</td></tr><tr><td>60 cm</td><td>1</td><td>1.88 m</td></tr><tr><td>70 cm</td><td>2.25</td><td>4.95 m</td></tr><tr><td>70 cm</td><td>2.5</td><td>5.50 m</td></tr></table>

转 2.25 圈还差 5 cm。所以按四分之一圈来数，至少要转 2.5 圈。`,
    en: `In the lab a wheel rolls along a floor with metre marks. An orange spoke shows how far it has turned, and an orange strip on the ground shows the distance rolled.

First a wheel with a diameter of 60 cm made half a turn and got 0.94 m far. Then you used the **Turns** slider to roll it exactly once: 1.88 m.

Next you guessed how far a wheel with a diameter of 80 cm gets in one turn: about 2.51 m. That is twice as far as the 40 cm wheel with about 1.26 m.

Finally a bicycle wheel with a diameter of 70 cm had to get at least 5 m. The values from the lab:

<table><tr><th>Diameter</th><th>Turns</th><th>Distance</th></tr><tr><td>60 cm</td><td>0.5</td><td>0.94 m</td></tr><tr><td>60 cm</td><td>1</td><td>1.88 m</td></tr><tr><td>70 cm</td><td>2.25</td><td>4.95 m</td></tr><tr><td>70 cm</td><td>2.5</td><td>5.50 m</td></tr></table>

With 2.25 turns 5 cm are still missing. So counting in quarters, at least 2.5 turns are needed.`
  },
  why: {
    de: `**Warum ist der Weg so lang wie der Umfang?** Stell dir einen Farbpunkt am Rand vor. Während einer Umdrehung berührt jede Stelle des Randes genau einmal den Boden, eine nach der anderen. Weil nichts rutscht, wird der Rand Stück für Stück auf den Boden „abgedruckt“.

**Warum ist das Verhältnis immer gleich?** Alle Kreise haben dieselbe Form, sie sind [[aehnlich|ähnlich]]. Ein großer Kreis ist wie ein vergrößertes Foto eines kleinen: Wird der Durchmesser doppelt so lang, wird auch jede andere Länge doppelt so lang, also auch der Umfang. Deshalb ergibt U : d immer dieselbe Zahl. Sie heißt **π** (sprich: Pi).

**Warum etwas mehr als 3?** Zeichne in den Kreis ein regelmäßiges Sechseck, dessen Ecken auf dem Kreis liegen. Es besteht aus sechs gleichseitigen Dreiecken, also ist jede Seite so lang wie der Radius r. Sein Umfang ist 6 · r = 3 · d. Zwischen zwei Ecken ist der Kreisbogen ein Umweg gegenüber der geraden Seite. Darum ist der Kreis **länger als 3 · d**.

Zeichnest du außen ein Quadrat um den Kreis, hat jede Seite die Länge d. Der Kreis verläuft innerhalb, schneidet die Ecken ab und ist **kürzer als 4 · d**. π liegt also zwischen 3 und 4. Genauere Rechnungen ergeben π ≈ 3,14.`,
    zh: `**为什么滚过的距离和周长一样长？** 想象轮子边缘上有一个色点。转一圈的过程中，边缘上的每一处都正好接触地面一次，一处接着一处。因为没有打滑，轮缘就像一段一段地“印”在地上。

**为什么这个比值总是相同？** 所有的圆形状都一样，它们是[[aehnlich|相似]]的。大圆就像小圆照片的放大版：直径变成两倍，其他长度也都变成两倍，周长也是。所以周长 ÷ 直径总是同一个数，它叫做 **π**（读作“派”）。

**为什么比 3 多一点？** 在圆里面画一个正六边形，让它的顶点都在圆上。它由六个等边三角形组成，所以每条边都和半径 r 一样长。它的周长是 6 · r = 3 · d。在两个顶点之间，圆弧比直的边绕了远路。所以圆周**比 3 · d 长**。

再在圆外面画一个正方形把圆围住，每条边长都是 d。圆在它里面，把四个角切掉了，所以**比 4 · d 短**。因此 π 在 3 和 4 之间。更精确的计算得出 π ≈ 3.14。`,
    en: `**Why is the distance as long as the circumference?** Imagine a dot of paint on the rim. During one turn every spot of the rim touches the ground exactly once, one after the other. Because nothing slips, the rim is "printed" onto the ground piece by piece.

**Why is the ratio always the same?** All circles have the same shape; they are [[aehnlich|similar]]. A big circle is like an enlarged photo of a small one: if the diameter becomes twice as long, every other length becomes twice as long too, including the circumference. So U : d always gives the same number. It is called **π** (say: pi).

**Why a little more than 3?** Draw a regular hexagon inside the circle with its corners on the circle. It is made of six equilateral triangles, so each side is as long as the radius r. Its perimeter is 6 · r = 3 · d. Between two corners the arc of the circle is a detour compared with the straight side. So the circle is **longer than 3 · d**.

Now draw a square around the circle: each side has the length d. The circle runs inside it, cuts off the corners and is **shorter than 4 · d**. So π lies between 3 and 4. More exact calculations give π ≈ 3.14.`
  },
  formula: {
    intro: {
      de: 'Aus dem Durchmesser bekommst du den Umfang, und mit der Zahl der Umdrehungen den Weg.',
      zh: '由直径可以算出周长，再乘上转数就得到距离。',
      en: 'From the diameter you get the circumference, and with the number of turns the distance.'
    },
    eq: 'U = π · d = 2 · π · r    s = n · U',
    read: {
      de: 'U gleich Pi mal d, gleich zwei mal Pi mal r. s gleich n mal U.',
      zh: 'U 等于派乘 d，也等于二乘派乘 r。s 等于 n 乘 U。',
      en: 'U equals pi times d, equals two times pi times r. s equals n times U.'
    },
    symbols: [
      ['U', { de: 'Umfang des Kreises (cm, m)', zh: '圆的周长（cm、m）', en: 'circumference of the circle (cm, m)' }],
      ['d', { de: 'Durchmesser (cm, m)', zh: '直径（cm、m）', en: 'diameter (cm, m)' }],
      ['r', { de: 'Radius, die Hälfte von d (cm, m)', zh: '半径，即 d 的一半（cm、m）', en: 'radius, half of d (cm, m)' }],
      ['n', { de: 'Anzahl der Umdrehungen', zh: '转数', en: 'number of turns' }],
      ['s', { de: 'abgerollter Weg (cm, m)', zh: '滚过的距离（cm、m）', en: 'distance rolled (cm, m)' }]
    ],
    example: {
      de: `**Fahrradrad mit d = 70 cm, 2,5 Umdrehungen:**

U = π · 70 cm ≈ 219,9 cm

s = 2,5 · 219,9 cm ≈ 550 cm = **5,50 m**`,
      zh: `**直径 d = 70 cm 的自行车轮，转 2.5 圈：**

U = π · 70 cm ≈ 219.9 cm

s = 2.5 · 219.9 cm ≈ 550 cm = **5.50 m**`,
      en: `**Bicycle wheel with d = 70 cm, 2.5 turns:**

U = π · 70 cm ≈ 219.9 cm

s = 2.5 · 219.9 cm ≈ 550 cm = **5.50 m**`
    },
    deeper: {
      de: 'Du kannst auch rückwärts rechnen: d = U : π. Misst du um einen runden Baumstamm 157 cm, ist er etwa 157 cm : 3,14 = 50 cm dick. Die Zahl π hat unendlich viele Nachkommastellen, die sich nie regelmäßig wiederholen: 3,14159…',
      zh: '也可以倒过来算：d = U ÷ π。如果绕一根圆树干量出 157 cm，它的直径就大约是 157 cm ÷ 3.14 = 50 cm。π 的小数位有无穷多个，而且从不循环：3.14159…',
      en: 'You can also work backwards: d = U : π. If you measure 157 cm around a round tree trunk, it is about 157 cm : 3.14 = 50 cm thick. The number π has infinitely many decimal places that never settle into a repeating pattern: 3.14159…'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Umfang ist π mal Radius.“', zh: '“周长是 π 乘半径。”', en: '"The circumference is π times the radius."' },
      fix: {
        de: 'π gehört zum Durchmesser: U = π · d. Mit dem Radius brauchst du die 2: U = 2 · π · r.',
        zh: 'π 要乘直径：U = π · d。用半径时要有 2：U = 2 · π · r。',
        en: 'π goes with the diameter: U = π · d. With the radius you need the 2: U = 2 · π · r.'
      }
    },
    {
      claim: { de: '„π ist genau 3,14.“', zh: '“π 正好等于 3.14。”', en: '"π is exactly 3.14."' },
      fix: {
        de: '3,14 ist nur ein gerundeter Wert. Schreibe deshalb „≈“, wenn du damit rechnest.',
        zh: '3.14 只是四舍五入后的近似值。所以用它计算时要写“≈”。',
        en: '3.14 is only a rounded value. So write "≈" when you calculate with it.'
      }
    },
    {
      claim: { de: '„Bei großen Kreisen ist U : d größer als bei kleinen.“', zh: '“大圆的周长 ÷ 直径比小圆大。”', en: '"For big circles U : d is larger than for small ones."' },
      fix: {
        de: 'Umfang und Durchmesser wachsen im selben Maß. Sie sind [[proportional]], ihr Verhältnis bleibt π.',
        zh: '周长和直径按同样的倍数增大。它们[[proportional|成正比]]，比值始终是 π。',
        en: 'Circumference and diameter grow by the same factor. They are [[proportional]], and their ratio stays π.'
      }
    },
    {
      claim: { de: '„Ein Rad kommt pro Umdrehung so weit, wie es hoch ist.“', zh: '“车轮转一圈前进的距离等于它的高度。”', en: '"In one turn a wheel gets as far as it is high."' },
      fix: {
        de: 'Die Höhe des Rades ist sein Durchmesser. Der Weg ist aber der ganze Rand, also gut dreimal so lang.',
        zh: '车轮的高度是它的直径。而前进的距离是整圈轮缘的长度，是直径的三倍还多。',
        en: 'The height of the wheel is its diameter. But the distance is the whole rim, so more than three times as long.'
      }
    }
  ],
  life: {
    de: `**Fahrradtacho:** Viele einfache Tachos zählen mit einem Magneten an der Speiche die Umdrehungen und multiplizieren sie mit dem eingestellten Radumfang.

**Messrad:** Auf Baustellen schiebt man ein Rad am Stiel vor sich her. Ein Zählwerk macht aus den Umdrehungen eine Strecke.

**Laufbahn:** Auch die Kurven einer Laufbahn sind Teile von Kreisen. Warum dort nicht alle an derselben Linie starten, erfährst du in der nächsten Lektion: **Die Vorgabe auf der Laufbahn**.`,
    zh: `**自行车码表：** 很多简单的码表靠辐条上的磁铁数圈数，再乘以事先设定的车轮周长。

**测距轮：** 在工地上，人们推着一个带长柄的轮子走。计数器把转数换算成距离。

**跑道：** 跑道的弯道也是圆的一部分。为什么大家不在同一条线上起跑，下一课会告诉你：**跑道上的前伸距离**。`,
    en: `**Bike computer:** many simple ones count the turns with a magnet on a spoke and multiply them by the wheel circumference that has been set.

**Measuring wheel:** on building sites people push a wheel on a stick in front of them. A counter turns the revolutions into a distance.

**Running track:** the bends of a running track are parts of circles too. Why the runners there do not all start on the same line is the topic of the next lesson: **The stagger on the running track**.`
  },
  quiz: [
    {
      q: { de: 'Ein Rad mit 50 cm Durchmesser rollt 4 Umdrehungen, ohne zu rutschen. Wie weit kommt es?', zh: '直径 50 cm 的车轮不打滑地滚 4 圈。它前进多远？', en: 'A wheel with a diameter of 50 cm rolls 4 turns without slipping. How far does it get?' },
      options: [
        { de: 'etwa 6,28 m', zh: '约 6.28 m', en: 'about 6.28 m' },
        { de: 'etwa 3,14 m', zh: '约 3.14 m', en: 'about 3.14 m' },
        { de: '2 m', zh: '2 m', en: '2 m' }
      ],
      answer: 0,
      explain: { de: '4 · π · 0,5 m ≈ 6,28 m. Bei 2 m wurde π vergessen.', zh: '4 · π · 0.5 m ≈ 6.28 m。答 2 m 是漏了 π。', en: '4 · π · 0.5 m ≈ 6.28 m. Getting 2 m means π was forgotten.' }
    },
    {
      q: { de: 'Der Durchmesser eines Kreises wird dreimal so lang. Was passiert mit dem Umfang?', zh: '一个圆的直径变成原来的三倍。周长会怎样？', en: 'The diameter of a circle becomes three times as long. What happens to the circumference?' },
      options: [
        { de: 'Er wird dreimal so lang.', zh: '变成原来的三倍。', en: 'It becomes three times as long.' },
        { de: 'Er wird neunmal so lang.', zh: '变成原来的九倍。', en: 'It becomes nine times as long.' },
        { de: 'Er bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'U = π · d: Umfang und Durchmesser sind proportional.', zh: 'U = π · d：周长与直径成正比。', en: 'U = π · d: circumference and diameter are proportional.' }
    },
    {
      q: { de: 'Ein Teller hat 66 cm Umfang. Wie groß ist sein Durchmesser ungefähr?', zh: '一个盘子的周长是 66 cm。它的直径大约是多少？', en: 'A plate has a circumference of 66 cm. About how large is its diameter?' },
      options: [
        { de: '21 cm', zh: '21 cm', en: '21 cm' },
        { de: '11 cm', zh: '11 cm', en: '11 cm' },
        { de: '207 cm', zh: '207 cm', en: '207 cm' }
      ],
      answer: 0,
      explain: { de: 'd = U : π = 66 cm : 3,14 ≈ 21 cm. 11 cm wäre etwa der Radius.', zh: 'd = U ÷ π = 66 cm ÷ 3.14 ≈ 21 cm。11 cm 大约是半径。', en: 'd = U : π = 66 cm : 3.14 ≈ 21 cm. 11 cm would be about the radius.' }
    }
  ],
  ledger: [
    { v: 0.94, calc: () => 0.5 * Math.PI * 60 / 100, note: 'd 60, half turn, m' },
    { v: 1.88, calc: () => Math.PI * 60 / 100, note: 'd 60, one turn, m' },
    { v: 2.51, calc: () => Math.PI * 80 / 100, note: 'd 80, one turn, m' },
    { v: 1.26, calc: () => Math.PI * 40 / 100, note: 'd 40, one turn, m' },
    { v: 4.95, calc: () => 2.25 * Math.PI * 70 / 100, note: 'd 70, 2.25 turns, m' },
    { v: 5.5, calc: () => 2.5 * Math.PI * 70 / 100, note: 'd 70, 2.5 turns, m' },
    { v: 5, calc: () => Math.round(500 - 2.25 * Math.PI * 70), note: 'cm missing to 5 m' },
    { v: 219.9, calc: () => Math.PI * 70, note: 'circumference d 70, cm' },
    { v: 550, calc: () => 2.5 * Math.PI * 70, note: 'distance in cm' },
    { v: 50, calc: () => 157 / 3.14, note: 'trunk diameter, cm' },
    { v: 6.28, calc: () => 4 * Math.PI * 0.5, note: 'quiz 1' },
    { v: 3.14, calc: () => 4 * Math.PI * 0.25, note: 'quiz 1 wrong option (radius)' },
    { v: 21, calc: () => 66 / Math.PI, note: 'quiz 3' },
    { v: 11, calc: () => 66 / Math.PI / 2, note: 'quiz 3 radius' },
    { v: 207, calc: () => 66 * Math.PI, note: 'quiz 3 wrong option' }
  ]
});
