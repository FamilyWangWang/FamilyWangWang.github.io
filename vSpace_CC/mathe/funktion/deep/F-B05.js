/* F-B05 · Wissen: Zwei Kerzen – ein lineares Gleichungssystem / 两支蜡烛：线性方程组 / Two candles: a system of linear equations */
Lab.deep({
  id: 'F-B05',
  lead: {
    de: 'Zwei Kerzen brennen verschieden schnell. Wann sind sie gleich hoch? Dafür brauchst du zwei Gleichungen, die **gleichzeitig** gelten: ein [[lgs|lineares Gleichungssystem]]. Seine Lösung ist der Schnittpunkt zweier Geraden.',
    zh: '两支蜡烛燃烧的快慢不同。它们什么时候一样高？这需要两个**同时**成立的方程，也就是一个[[lgs]]。它的解就是两条直线的交点。',
    en: 'Two candles burn down at different speeds. When are they the same height? For this you need two equations that hold **at the same time**: a [[lgs|system of linear equations]]. Its solution is the intersection of two lines.'
  },
  seen: {
    de: `Am Anfang (t = 0 h) war Kerze A 24 cm hoch und Kerze B 16 cm. A brennt 3 cm pro Stunde ab, B nur 1 cm pro Stunde. Das Diagramm zeigt dazu zwei Geraden: A in Orange, B in Blau.

Zuerst solltest du schätzen, welche Kerze nach 6 Stunden höher ist. Es ist **Kerze B**: Sie ist dann 10 cm hoch, Kerze A nur noch 6 cm.

Dann hast du mit dem Regler „Zeit seit dem Anzünden“ den Moment gesucht, in dem die Anzeige „Beide sind gleich hoch!“ meldet:

<table><tr><th>t</th><th>Kerze A</th><th>Kerze B</th><th>Höhe A minus Höhe B</th></tr><tr><td>0 h</td><td>24 cm</td><td>16 cm</td><td>8 cm</td></tr><tr><td>2 h</td><td>18 cm</td><td>14 cm</td><td>4 cm</td></tr><tr><td>4 h</td><td>12 cm</td><td>12 cm</td><td>0 cm</td></tr><tr><td>6 h</td><td>6 cm</td><td>10 cm</td><td>−4 cm</td></tr></table>

Danach hast du bei „Kerze B anfangs“ 20 cm gewählt. Nun waren beide schon nach **2 Stunden** gleich hoch, nämlich 18 cm.`,
    zh: `一开始（t = 0 h）蜡烛 A 高 24 cm，蜡烛 B 高 16 cm。A 每小时烧掉 3 cm，B 每小时只烧掉 1 cm。图中相应地有两条直线：A 是橙色，B 是蓝色。

你先要猜一猜 6 小时后哪支蜡烛更高。答案是**蜡烛 B**：这时它高 10 cm，而蜡烛 A 只剩 6 cm。

然后你拖动“点燃后的时间”滑块，寻找读数显示“两支一样高！”的时刻：

<table><tr><th>t</th><th>蜡烛 A</th><th>蜡烛 B</th><th>A 的高度减 B 的高度</th></tr><tr><td>0 h</td><td>24 cm</td><td>16 cm</td><td>8 cm</td></tr><tr><td>2 h</td><td>18 cm</td><td>14 cm</td><td>4 cm</td></tr><tr><td>4 h</td><td>12 cm</td><td>12 cm</td><td>0 cm</td></tr><tr><td>6 h</td><td>6 cm</td><td>10 cm</td><td>−4 cm</td></tr></table>

接着你在“蜡烛 B 起初高度”处选了 20 cm。这次只过了 **2 小时**两支就一样高了，都是 18 cm。`,
    en: `At the start (t = 0 h) candle A was 24 cm tall and candle B 16 cm. A burns down 3 cm per hour, B only 1 cm per hour. The diagram shows two lines for this: A in orange, B in blue.

First you had to guess which candle is taller after 6 hours. It is **candle B**: it is then 10 cm tall, candle A only 6 cm.

Then you used the slider "Time since lighting" to find the moment when the readout says "Both are the same height!":

<table><tr><th>t</th><th>candle A</th><th>candle B</th><th>height A minus height B</th></tr><tr><td>0 h</td><td>24 cm</td><td>16 cm</td><td>8 cm</td></tr><tr><td>2 h</td><td>18 cm</td><td>14 cm</td><td>4 cm</td></tr><tr><td>4 h</td><td>12 cm</td><td>12 cm</td><td>0 cm</td></tr><tr><td>6 h</td><td>6 cm</td><td>10 cm</td><td>−4 cm</td></tr></table>

After that you chose 20 cm for "Candle B at the start". Now both were the same height after only **2 hours**, namely 18 cm.`
  },
  why: {
    de: `**Warum ist der Schnittpunkt die Lösung?** Jeder Punkt (t | h) auf der orangen Geraden erfüllt die [[gleichung]] von Kerze A. Jeder Punkt auf der blauen Geraden erfüllt die Gleichung von Kerze B. Nur ein Punkt, der auf **beiden** Geraden liegt, erfüllt beide Gleichungen zugleich.

**Warum gibt es genau einen solchen Punkt?** Schau auf den Höhenunterschied. Am Anfang sind es 8 cm. In jeder Stunde verliert A 3 cm und B 1 cm, also schrumpft der Unterschied jedes Mal um 2 cm. Nach 4 Stunden ist er null. Danach ist A kleiner und bleibt es. Gleich hoch sind die Kerzen also nur einmal.

Das ist wie beim Aufholen: Läufst du jede Sekunde 2 m näher an jemanden heran, der 8 m vor dir ist, bist du nach 4 Sekunden gleichauf.

Die Gleichungen beschreiben die Kerzen nur, solange sie brennen und gleichmäßig kürzer werden. Kerze A ist nach 8 Stunden abgebrannt.`,
    zh: `**为什么交点就是解？** 橙色直线上的每个点 (t | h) 都满足蜡烛 A 的[[gleichung]]。蓝色直线上的每个点都满足蜡烛 B 的方程。只有**同时**在两条直线上的点，才能同时满足两个方程。

**为什么恰好有一个这样的点？** 看看高度差。开始时相差 8 cm。每过一小时，A 少 3 cm，B 少 1 cm，所以高度差每次缩小 2 cm。4 小时后高度差为零。之后 A 一直比 B 矮。因此两支蜡烛只有一次一样高。

这就像追赶别人：某人在你前面 8 m，你每秒拉近 2 m，4 秒后就和这个人并排了。

只有在蜡烛还在燃烧、并且均匀变短时，这两个方程才能描述它们。蜡烛 A 在 8 小时后就烧完了。`,
    en: `**Why is the intersection the solution?** Every point (t | h) on the orange line satisfies the [[gleichung]] of candle A. Every point on the blue line satisfies the equation of candle B. Only a point lying on **both** lines satisfies both equations at once.

**Why is there exactly one such point?** Look at the difference in height. At the start it is 8 cm. Each hour A loses 3 cm and B loses 1 cm, so the difference shrinks by 2 cm every time. After 4 hours it is zero. After that A is shorter and stays shorter. So the candles are the same height only once.

It is like catching up: if someone is 8 m ahead of you and you get 2 m closer every second, you are level after 4 seconds.

The equations describe the candles only while they burn and get shorter evenly. Candle A has burnt down after 8 hours.`
  },
  formula: {
    intro: {
      de: 'Beide Gleichungen haben links dieselbe Höhe h. Bei **gleicher Höhe** zur gleichen Zeit müssen deshalb auch die rechten Seiten gleich sein. Das nennt man **Gleichsetzungsverfahren**.',
      zh: '两个方程左边都是高度 h。当两支蜡烛在同一时刻**一样高**时，两个右边也必须相等。这种方法叫做**等值法**。',
      en: 'Both equations have the height h on the left. When the candles are **the same height** at the same time, the right-hand sides must be equal too. This is called **solving by equating**.'
    },
    eq: 'h = 24 − 3t    h = 16 − t',
    read: {
      de: 'h gleich 24 minus 3 t, und h gleich 16 minus t.',
      zh: 'h 等于 24 减 3t，并且 h 等于 16 减 t。',
      en: 'h equals 24 minus 3t, and h equals 16 minus t.'
    },
    symbols: [
      ['t', { de: 'Zeit seit dem Anzünden in Stunden (h)', zh: '点燃后的时间，单位小时（h）', en: 'time since lighting in hours (h)' }],
      ['h', { de: 'Höhe der Kerze in Zentimetern (cm)', zh: '蜡烛的高度，单位厘米（cm）', en: 'height of the candle in centimetres (cm)' }]
    ],
    example: {
      de: `Kerze B ist jetzt anfangs 18 cm hoch, also h = 18 − t.

Gleichsetzen: 24 − 3t = 18 − t
Auf beiden Seiten 3t addieren: 24 = 18 + 2t
18 subtrahieren: 6 = 2t, also **t = 3**.
Einsetzen: h = 18 − 3 = **15**.

Nach 3 Stunden sind beide 15 cm hoch. Probe mit A: 24 − 3 · 3 = 15. Die Lösung ist (t | h) = (3 | 15).`,
      zh: `现在蜡烛 B 起初高 18 cm，所以 h = 18 − t。

令右边相等：24 − 3t = 18 − t
两边加 3t：24 = 18 + 2t
两边减 18：6 = 2t，所以 **t = 3**。
代入：h = 18 − 3 = **15**。

3 小时后两支都高 15 cm。用 A 检验：24 − 3 · 3 = 15。解是 (t | h) = (3 | 15)。`,
      en: `Candle B is now 18 cm tall at the start, so h = 18 − t.

Equate: 24 − 3t = 18 − t
Add 3t on both sides: 24 = 18 + 2t
Subtract 18: 6 = 2t, so **t = 3**.
Substitute: h = 18 − 3 = **15**.

After 3 hours both are 15 cm tall. Check with A: 24 − 3 · 3 = 15. The solution is (t | h) = (3 | 15).`
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Schnittpunkt brennen beide Kerzen gleich schnell.“', zh: '“在交点处两支蜡烛烧得一样快。”', en: '"At the intersection both candles burn equally fast."' },
      fix: {
        de: 'Im Schnittpunkt ist nur die **Höhe** gleich. Wie schnell eine Kerze abbrennt, zeigt die [[steigung]] ihrer Geraden, und die ändert sich nicht: A verliert immer 3 cm pro Stunde, B immer 1 cm.',
        zh: '交点处只是**高度**相同。蜡烛烧得多快由它那条直线的[[steigung]]表示，而斜率是不变的：A 始终每小时少 3 cm，B 始终少 1 cm。',
        en: 'At the intersection only the **height** is equal. How fast a candle burns is shown by the [[steigung]] of its line, and that does not change: A always loses 3 cm per hour, B always 1 cm.'
      }
    },
    {
      claim: { de: '„Die Lösung ist einfach t = 4.“', zh: '“解就是 t = 4。”', en: '"The solution is simply t = 4."' },
      fix: {
        de: 'Das System hat zwei Unbekannte, t und h. Die Lösung ist ein **Zahlenpaar**: (4 | 12). Vergiss nicht, t in eine der Gleichungen einzusetzen.',
        zh: '方程组有两个未知数 t 和 h。解是**一对数**：(4 | 12)。别忘了把 t 代入其中一个方程。',
        en: 'The system has two unknowns, t and h. The solution is a **pair of numbers**: (4 | 12). Do not forget to substitute t into one of the equations.'
      }
    },
    {
      claim: { de: '„Aus 24 − 3t = 16 − t folgt 24 − 16 = 3t + t.“', zh: '“由 24 − 3t = 16 − t 得 24 − 16 = 3t + t。”', en: '"From 24 − 3t = 16 − t follows 24 − 16 = 3t + t."' },
      fix: {
        de: 'Hier stimmt ein Vorzeichen nicht. Addiere auf beiden Seiten 3t und subtrahiere 16: 24 − 16 = 3t − t, also 8 = 2t und t = 4.',
        zh: '这里有一个符号错了。两边加 3t，再减 16：24 − 16 = 3t − t，即 8 = 2t，t = 4。',
        en: 'One sign is wrong here. Add 3t on both sides and subtract 16: 24 − 16 = 3t − t, so 8 = 2t and t = 4.'
      }
    }
  ],
  life: {
    de: `Gleichungssysteme helfen beim Vergleichen. Ein Beispiel: Ein Fahrradverleih verlangt 8 € Grundgebühr und 1 € pro Stunde, ein zweiter 3 € pro Stunde ohne Grundgebühr. Beide rechnen genau nach der Fahrzeit ab, auch für Teile einer Stunde. Gleichsetzen von 8 + t und 3t ergibt t = 4: Nach 4 Stunden kosten beide 12 €. Wer kürzer fährt, zahlt beim zweiten weniger, wer länger fährt, beim ersten.

Auch die Frage, wann ein Radfahrer einen Fußgänger einholt, führt bei gleichmäßigem Tempo auf zwei Geraden und ihren Schnittpunkt.

In der nächsten Lektion „Steigung in Prozent“ geht es weiter um die Steigung: Wie steil ist eine Straße?`,
    zh: `方程组能帮助我们做比较。例如：一家自行车出租店收 8 € 基本费，外加每小时 1 €；另一家没有基本费，每小时 3 €。两家都按实际骑行时间计费，不足一小时按比例算。令 8 + t 和 3t 相等，得 t = 4：骑 4 小时，两家都收 12 €。骑的时间更短，第二家便宜；更长，第一家便宜。

骑车的人什么时候追上步行的人，在双方速度均匀时，同样归结为两条直线和它们的交点。

下一课“用百分数表示坡度”继续研究斜率：一条路有多陡？`,
    en: `Systems of equations help you compare. An example: one bike rental charges a basic fee of 8 € plus 1 € per hour, another 3 € per hour with no basic fee. Both charge for the exact riding time, including parts of an hour. Setting 8 + t equal to 3t gives t = 4: for 4 hours both cost 12 €. For a shorter ride the second is cheaper, for a longer one the first.

The question of when a cyclist catches up with a walker also leads, at steady speeds, to two lines and their intersection.

The next lesson, "Gradient in percent", carries on with slope: how steep is a road?`
  },
  quiz: [
    {
      q: { de: 'y = 12 − x und y = 2x. Welches Paar (x | y) löst das System?', zh: 'y = 12 − x 和 y = 2x。哪一组 (x | y) 是方程组的解？', en: 'y = 12 − x and y = 2x. Which pair (x | y) solves the system?' },
      options: [
        { de: '(4 | 8)', zh: '(4 | 8)', en: '(4 | 8)' },
        { de: '(8 | 4)', zh: '(8 | 4)', en: '(8 | 4)' },
        { de: '(3 | 9)', zh: '(3 | 9)', en: '(3 | 9)' },
        { de: '(6 | 6)', zh: '(6 | 6)', en: '(6 | 6)' }
      ],
      answer: 0,
      explain: { de: 'Gleichsetzen: 12 − x = 2x, also 12 = 3x und x = 4; y = 2 · 4 = 8.', zh: '令右边相等：12 − x = 2x，即 12 = 3x，x = 4；y = 2 · 4 = 8。', en: 'Equate: 12 − x = 2x, so 12 = 3x and x = 4; y = 2 · 4 = 8.' }
    },
    {
      q: { de: 'Löst (2 | 7) das System y = x + 5 und y = 3x + 2?', zh: '(2 | 7) 是方程组 y = x + 5 和 y = 3x + 2 的解吗？', en: 'Does (2 | 7) solve the system y = x + 5 and y = 3x + 2?' },
      options: [
        { de: 'Nein, es erfüllt nur die erste Gleichung.', zh: '不是，它只满足第一个方程。', en: 'No, it satisfies only the first equation.' },
        { de: 'Ja, es erfüllt beide Gleichungen.', zh: '是，它满足两个方程。', en: 'Yes, it satisfies both equations.' },
        { de: 'Nein, es erfüllt nur die zweite Gleichung.', zh: '不是，它只满足第二个方程。', en: 'No, it satisfies only the second equation.' }
      ],
      answer: 0,
      explain: { de: 'Erste Gleichung: 2 + 5 = 7, stimmt. Zweite: 3 · 2 + 2 = 8, nicht 7.', zh: '第一个方程：2 + 5 = 7，成立。第二个：3 · 2 + 2 = 8，不是 7。', en: 'First equation: 2 + 5 = 7, true. Second: 3 · 2 + 2 = 8, not 7.' }
    },
    {
      q: { de: 'Zwei Kerzen werden gleichzeitig angezündet. Anfangs ist Kerze A 6 cm höher als Kerze B, sie brennt aber in jeder Stunde 2 cm mehr ab. Wann sind beide gleich hoch, wenn beide dann noch brennen?', zh: '两支蜡烛同时点燃。起初蜡烛 A 比蜡烛 B 高 6 cm，但 A 每小时比 B 多烧掉 2 cm。如果到那时两支都还没烧完，什么时候两支一样高？', en: 'Two candles are lit at the same time. At the start candle A is 6 cm taller than candle B, but it burns down 2 cm more each hour. When are they the same height, if both are still burning then?' },
      options: [
        { de: 'nach 3 Stunden', zh: '3 小时后', en: 'after 3 hours' },
        { de: 'nach 6 Stunden', zh: '6 小时后', en: 'after 6 hours' },
        { de: 'nach 12 Stunden', zh: '12 小时后', en: 'after 12 hours' }
      ],
      answer: 0,
      explain: { de: 'Der Unterschied schrumpft jede Stunde um 2 cm. 6 : 2 = 3 Stunden.', zh: '高度差每小时缩小 2 cm。6 ÷ 2 = 3 小时。', en: 'The difference shrinks by 2 cm each hour. 6 divided by 2 is 3 hours.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 16 - 6, note: 'candle B at t = 6' },
    { v: 6, calc: () => 24 - 3 * 6, note: 'candle A at t = 6' },
    { v: 8, calc: () => 24 - 16, note: 'start difference' },
    { v: 8, calc: () => 24 / 3, note: 'hours until A has burnt down' },
    { v: 18, calc: () => 24 - 3 * 2, note: 'A at t = 2; common height for hB = 20' },
    { v: 14, calc: () => 16 - 2, note: 'B at t = 2' },
    { v: 4, calc: () => (24 - 16) / 2, note: 'intersection time, hB = 16' },
    { v: 12, calc: () => 16 - 4, note: 'common height, hB = 16' },
    { v: 2, calc: () => (24 - 20) / 2, note: 'intersection time, hB = 20' },
    { v: 3, calc: () => (24 - 18) / 2, note: 'intersection time, hB = 18' },
    { v: 15, calc: () => 18 - 3, note: 'common height, hB = 18' },
    { v: 12, calc: () => 3 * 4, note: 'bike rental cost at 4 h in euro' }
  ]
});
