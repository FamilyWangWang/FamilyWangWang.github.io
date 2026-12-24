/* F-B04 · Wissen: Die Kerze brennt ab: lineare Funktionen / 蜡烛燃烧：一次函数 / The burning candle: linear functions */
Lab.deep({
  id: 'F-B04',
  lead: {
    de: 'Eine [[lineare_funktion]] ändert sich in gleichen Schritten immer um gleich viel. Sie hat die Form **y = m · x + b**: b ist der Startwert, m die [[steigung]]. Ihr Graph ist eine Gerade.',
    zh: '[[lineare_funktion]]在相等的步长里变化量总是相同的。它的形式是 **y = m · x + b**：b 是起始值，m 是[[steigung]]。它的图像是一条直线。',
    en: 'A [[lineare_funktion]] always changes by the same amount over equal steps. It has the form **y = m · x + b**: b is the starting value, m the [[steigung|gradient]]. Its graph is a straight line.'
  },
  seen: {
    de: `Die erste Kerze war am Anfang 20 cm hoch und verlor jede Stunde 2 cm. Nach 3 Stunden war sie noch 14 cm hoch. Im Diagramm lag der orange Punkt auf einer fallenden blauen Geraden.

<table><tr><th>t in h</th><th>0</th><th>3</th><th>5</th><th>10</th></tr><tr><td>h(t) in cm</td><td>20</td><td>14</td><td>10</td><td>0</td></tr></table>

Bei der Vorhersage ging es um eine 24 cm hohe Kerze: Nach 5 Stunden ist sie 24 − 2 · 5 = 14 cm hoch.

Dann hast du die **Brenndauer** auf 10 h geschoben: Die 20-cm-Kerze war gerade ganz abgebrannt.

Bei der nächsten Aufgabe kanntest du nur zwei Messungen: nach 4 Stunden 14 cm, nach 6 Stunden 11 cm. Passend sind die **Anfangshöhe** 20 cm und der **Abbrand pro Stunde** 1,5 cm. Mit der Brenndauer 4 h und 6 h hast du beides geprüft.`,
    zh: `第一支蜡烛开始时高 20 cm，每小时少 2 cm。3 小时后它还有 14 cm 高。在图表里，橙色的点落在一条下降的蓝色直线上。

<table><tr><th>t（h）</th><th>0</th><th>3</th><th>5</th><th>10</th></tr><tr><td>h(t)（cm）</td><td>20</td><td>14</td><td>10</td><td>0</td></tr></table>

预测题问的是一支 24 cm 高的蜡烛：5 小时后它高 24 − 2 · 5 = 14 cm。

接着你把**燃烧时间**调到 10 h：20 cm 的蜡烛刚好燃尽。

下一个任务里你只知道两次测量：4 小时后高 14 cm，6 小时后高 11 cm。符合的是**初始高度** 20 cm、**每小时燃烧** 1.5 cm。你把燃烧时间调到 4 h 和 6 h，检查了这两个时刻。`,
    en: `The first candle was 20 cm tall at the start and lost 2 cm every hour. After 3 hours it was still 14 cm tall. In the diagram the orange dot lay on a falling blue straight line.

<table><tr><th>t in h</th><th>0</th><th>3</th><th>5</th><th>10</th></tr><tr><td>h(t) in cm</td><td>20</td><td>14</td><td>10</td><td>0</td></tr></table>

The prediction was about a 24 cm candle: after 5 hours it is 24 − 2 · 5 = 14 cm tall.

Then you moved the **burning time** to 10 h: the 20 cm candle had just burnt down completely.

In the next task you knew only two measurements: 14 cm after 4 hours, 11 cm after 6 hours. What fits is an **initial height** of 20 cm and an amount **burnt per hour** of 1.5 cm. You checked both with burning times of 4 h and 6 h.`
  },
  why: {
    de: `**Warum ist der Graph eine Gerade?** Gehe im Diagramm immer 1 Stunde nach rechts. Solange die Kerze brennt, geht es jedes Mal genau 2 cm nach unten, egal wo du startest. Das zeigt auch die Formel: 20 − 2 · (t + 1) = 20 − 2 · t − 2. Alle [[steigungsdreieck|Steigungsdreiecke]] sehen also gleich aus und setzen sich ohne Knick aneinander. Auch halbe Schritte passen: In einer halben Stunde brennt 1 cm ab.

Das ist wie eine Treppe mit lauter gleichen Stufen: Ihre Kanten liegen auf einer Linie.

**Warum reichen zwei Punkte?** Durch zwei verschiedene Punkte geht genau eine Gerade. Aus ihnen bekommst du zuerst die Steigung: Änderung der Höhe geteilt durch Änderung der Zeit. Von 4 h bis 6 h sind 2 Stunden vergangen, die Höhe hat sich um −3 cm geändert, also m = −3 cm : 2 h = −1,5 cm pro Stunde. Dann rechnest du 4 Stunden zurück: Am Anfang war die Kerze 14 + 4 · 1,5 = 20 cm hoch. Das ist der Startwert.

**Wie weit gilt das?** Eine Kerze kann nicht kürzer als 0 cm werden. h(t) = 20 − 2 · t beschreibt sie nur von t = 0 h bis t = 10 h. Danach bleibt die Höhe im Labor bei 0 cm.`,
    zh: `**为什么图像是直线？** 在图表里每次向右走 1 小时，只要蜡烛还在燃烧，不管从哪里出发，都正好向下走 2 cm。公式也说明了这一点：20 − 2 · (t + 1) = 20 − 2 · t − 2。所以所有的[[steigungsdreieck]]都一模一样，一个接一个拼起来不会拐弯。半步也一样：半小时燃烧 1 cm。

这就像一段每级台阶都相同的楼梯：台阶的边缘都在一条线上。

**为什么两个点就够了？** 过两个不同的点恰好有一条直线。先由这两点求斜率：高度的变化量除以时间的变化量。从 4 h 到 6 h 过了 2 小时，高度变化了 −3 cm，所以 m = −3 cm ÷ 2 h = 每小时 −1.5 cm。然后倒推 4 小时：开始时蜡烛高 14 + 4 · 1.5 = 20 cm，这就是起始值。

**它适用到哪里？** 蜡烛不可能比 0 cm 更短。h(t) = 20 − 2 · t 只在 t = 0 h 到 t = 10 h 之间描述它。之后实验室里的高度一直是 0 cm。`,
    en: `**Why is the graph a straight line?** In the diagram, keep going 1 hour to the right. As long as the candle is burning, each time you go down exactly 2 cm, wherever you start. The formula shows this too: 20 − 2 · (t + 1) = 20 − 2 · t − 2. So all [[steigungsdreieck|gradient triangles]] look the same and join up without a bend. Half steps fit too: in half an hour 1 cm burns away.

It is like a staircase with identical steps: their edges lie on one line.

**Why are two points enough?** Exactly one straight line goes through two different points. From them you first get the gradient: change in height divided by change in time. From 4 h to 6 h, 2 hours pass and the height changes by −3 cm, so m = −3 cm : 2 h = −1.5 cm per hour. Then you work back 4 hours: at the start the candle was 14 + 4 · 1.5 = 20 cm tall. That is the starting value.

**How far does it hold?** A candle cannot get shorter than 0 cm. h(t) = 20 − 2 · t describes it only from t = 0 h to t = 10 h. After that the height in the lab stays at 0 cm.`
  },
  formula: {
    intro: {
      de: 'Allgemein schreibt man eine lineare Funktion so. Bei der Kerze heißt x die Zeit t und y die Höhe h(t).',
      zh: '一次函数一般写成下面的形式。在蜡烛问题里，x 是时间 t，y 是高度 h(t)。',
      en: 'A linear function is usually written like this. For the candle, x is the time t and y is the height h(t).'
    },
    eq: 'y = m · x + b    h(t) = 20 − 2 · t',
    read: {
      de: 'y gleich m mal x plus b. Höhe nach t Stunden gleich 20 minus 2 mal t.',
      zh: 'y 等于 m 乘 x 加 b。t 小时后的高度等于 20 减 2 乘 t。',
      en: 'y equals m times x plus b. Height after t hours equals 20 minus 2 times t.'
    },
    symbols: [
      ['m', { de: 'Steigung: Änderung von y, wenn x um 1 wächst; bei der Kerze −2 cm pro Stunde', zh: '斜率：x 增加 1 时 y 的变化量；蜡烛是每小时 −2 cm', en: 'gradient: change of y when x grows by 1; for the candle −2 cm per hour' }],
      ['b', { de: 'y-Achsenabschnitt: Wert für x = 0; bei der Kerze die Anfangshöhe 20 cm', zh: 'y 轴截距：x = 0 时的值；蜡烛的初始高度 20 cm', en: 'y-intercept: value at x = 0; for the candle the initial height 20 cm' }],
      ['t', { de: 'Brenndauer in Stunden (h)', zh: '燃烧时间，单位小时（h）', en: 'burning time in hours (h)' }],
      ['h(t)', { de: 'Höhe der Kerze in cm nach t Stunden', zh: 't 小时后蜡烛的高度（cm）', en: 'height of the candle in cm after t hours' }]
    ],
    example: {
      de: `**[[nullstelle]]:** Die Kerze ist abgebrannt, wenn h(t) = 0 ist. Aus 20 − 2 · t = 0 folgt 2 · t = 20, also t = **10** Stunden.

**Aus zwei Messungen:** m = (11 − 14) : (6 − 4) = −1,5. In h(t) = b − 1,5 · t setzt du t = 4 ein: 14 = b − 6, also b = **20**. Probe: h(6) = 20 − 1,5 · 6 = **11**.`,
      zh: `**[[nullstelle]]：** 当 h(t) = 0 时蜡烛燃尽。由 20 − 2 · t = 0 得 2 · t = 20，所以 t = **10** 小时。

**由两次测量求函数：** m = (11 − 14) ÷ (6 − 4) = −1.5。在 h(t) = b − 1.5 · t 里代入 t = 4：14 = b − 6，所以 b = **20**。检验：h(6) = 20 − 1.5 · 6 = **11**。`,
      en: `**[[nullstelle|Zero]]:** the candle has burnt down when h(t) = 0. From 20 − 2 · t = 0 follows 2 · t = 20, so t = **10** hours.

**From two measurements:** m = (11 − 14) : (6 − 4) = −1.5. In h(t) = b − 1.5 · t put t = 4: 14 = b − 6, so b = **20**. Check: h(6) = 20 − 1.5 · 6 = **11**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Nach 5 Stunden ist die 24-cm-Kerze 10 cm hoch.“', zh: '“5 小时后，24 cm 的蜡烛高 10 cm。”', en: '"After 5 hours the 24 cm candle is 10 cm tall."' },
      fix: {
        de: '2 · 5 = 10 cm sind **abgebrannt**. Übrig sind 24 − 10 = 14 cm.',
        zh: '2 · 5 = 10 cm 是**烧掉**的部分。剩下的是 24 − 10 = 14 cm。',
        en: '2 · 5 = 10 cm is what has **burnt away**. What is left is 24 − 10 = 14 cm.'
      }
    },
    {
      claim: { de: '„Die Steigung ist einfach der Unterschied der beiden Höhen, also −3.“', zh: '“斜率就是两个高度之差，也就是 −3。”', en: '"The gradient is just the difference of the two heights, so −3."' },
      fix: {
        de: '−3 cm ist die Änderung in **2** Stunden. Die Steigung ist die Änderung pro 1 Stunde: −3 : 2 = −1,5.',
        zh: '−3 cm 是 **2** 小时里的变化量。斜率是每 1 小时的变化量：−3 ÷ 2 = −1.5。',
        en: '−3 cm is the change in **2** hours. The gradient is the change per 1 hour: −3 : 2 = −1.5.'
      }
    },
    {
      claim: { de: '„Die fallende Gerade zeigt, dass die Kerze schräg nach unten wandert.“', zh: '“下降的直线说明蜡烛在斜着向下移动。”', en: '"The falling line shows that the candle is moving downhill."' },
      fix: {
        de: 'Ein Graph ist kein Bild des Gegenstands. Nach rechts wird die **Zeit** abgetragen, nach oben die **Höhe**. Fallend heißt: Die Höhe wird mit der Zeit kleiner.',
        zh: '图像不是物体的照片。向右表示**时间**，向上表示**高度**。下降的意思是：高度随时间变小。',
        en: 'A graph is not a picture of the object. **Time** goes to the right, **height** goes up. Falling means: the height gets smaller as time passes.'
      }
    }
  ],
  life: {
    de: `Lineare Funktionen passen überall, wo etwas einen Startwert hat und gleichmäßig zu- oder abnimmt. Kostet eine Fahrt 4 € Grundgebühr und dazu 2 € je Kilometer, dann ist der Preis y = 2 · x + 4. Läuft in eine Tonne jede Minute gleich viel Wasser, steigt die Wassermenge linear, bis die Tonne voll ist. Eine echte Kerze brennt nur ungefähr gleichmäßig: Luftzug oder eine wechselnde Dicke ändern das Tempo.

In der nächsten Lektion „Zwei Kerzen: ein lineares Gleichungssystem“ geht es um zwei Kerzen zugleich.`,
    zh: `凡是有起始值、又均匀增加或减少的量，都可以用一次函数描述。如果乘车要付 4 欧元起步费，每千米再加 2 欧元，那么车费是 y = 2 · x + 4。如果每分钟流进桶里的水一样多，在桶装满之前，水量线性增加。真正的蜡烛只是大致均匀地燃烧：有风或粗细不一都会改变速度。

下一课“两支蜡烛：线性方程组”要同时研究两支蜡烛。`,
    en: `Linear functions fit wherever something has a starting value and increases or decreases evenly. If a ride costs a 4 € basic fee plus 2 € per kilometre, the price is y = 2 · x + 4. If the same amount of water runs into a barrel every minute, the amount of water rises linearly until the barrel is full. A real candle burns only roughly evenly: a draught or a changing thickness alters the speed.

The next lesson, "Two candles: a system of linear equations", looks at two candles at once.`
  },
  quiz: [
    {
      q: { de: 'Für eine Kerze gilt h(t) = 16 − 0,5 · t (h in cm, t in Stunden). Wie hoch ist sie nach 6 Stunden?', zh: '一支蜡烛满足 h(t) = 16 − 0.5 · t（h 以 cm 计，t 以小时计）。6 小时后它有多高？', en: 'For a candle h(t) = 16 − 0.5 · t (h in cm, t in hours). How tall is it after 6 hours?' },
      options: [
        { de: '13 cm', zh: '13 cm', en: '13 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '19 cm', zh: '19 cm', en: '19 cm' }
      ],
      answer: 0,
      explain: { de: 'h(6) = 16 − 0,5 · 6 = 13. Die 3 cm sind nur der abgebrannte Teil.', zh: 'h(6) = 16 − 0.5 · 6 = 13。3 cm 只是烧掉的部分。', en: 'h(6) = 16 − 0.5 · 6 = 13. The 3 cm is only the part that has burnt away.' }
    },
    {
      q: { de: 'Eine gleichmäßig brennende Kerze ist nach 2 Stunden 17 cm und nach 5 Stunden 11 cm hoch. Wie viel brennt pro Stunde ab?', zh: '一支均匀燃烧的蜡烛 2 小时后高 17 cm，5 小时后高 11 cm。每小时燃烧多少？', en: 'An evenly burning candle is 17 cm tall after 2 hours and 11 cm after 5 hours. How much burns per hour?' },
      options: [
        { de: '2 cm', zh: '2 cm', en: '2 cm' },
        { de: '6 cm', zh: '6 cm', en: '6 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' }
      ],
      answer: 0,
      explain: { de: 'In 5 − 2 = 3 Stunden brennen 17 − 11 = 6 cm ab, also 6 : 3 = 2 cm pro Stunde.', zh: '5 − 2 = 3 小时里燃烧了 17 − 11 = 6 cm，所以每小时 6 ÷ 3 = 2 cm。', en: 'In 5 − 2 = 3 hours, 17 − 11 = 6 cm burn away, so 6 : 3 = 2 cm per hour.' }
    },
    {
      q: { de: 'Zwei Kerzen werden gleichzeitig angezündet: f(t) = 24 − 3 · t und g(t) = 20 − 1 · t. Welche ist zuerst abgebrannt?', zh: '两支蜡烛同时点燃：f(t) = 24 − 3 · t，g(t) = 20 − 1 · t。哪一支先燃尽？', en: 'Two candles are lit at the same time: f(t) = 24 − 3 · t and g(t) = 20 − 1 · t. Which burns down first?' },
      options: [
        { de: 'die Kerze f', zh: '蜡烛 f', en: 'candle f' },
        { de: 'die Kerze g', zh: '蜡烛 g', en: 'candle g' },
        { de: 'beide gleichzeitig', zh: '两支同时', en: 'both at the same time' }
      ],
      answer: 0,
      explain: { de: 'Die Nullstellen: f bei 24 : 3 = 8 Stunden, g bei 20 : 1 = 20 Stunden. f ist früher fertig, obwohl sie höher war.', zh: '零点：f 在 24 ÷ 3 = 8 小时，g 在 20 ÷ 1 = 20 小时。f 虽然原来更高，却先燃尽。', en: 'The zeros: f at 24 : 3 = 8 hours, g at 20 : 1 = 20 hours. f finishes earlier although it was taller.' }
    }
  ],
  ledger: [
    { v: 14, calc: () => 20 - 2 * 3, note: 'h after 3 h, first candle' },
    { v: 10, calc: () => 20 - 2 * 5, note: 'h after 5 h (table)' },
    { v: 0, calc: () => 20 - 2 * 10, note: 'h after 10 h' },
    { v: 14, calc: () => 24 - 2 * 5, note: 'prediction' },
    { v: 10, calc: () => 20 / 2, note: 'zero of 20 − 2t' },
    { v: 10, calc: () => 2 * 5, note: 'burnt amount (wrong option)' },
    { v: 14, calc: () => 20 - 1.5 * 4, note: 'task 2, t = 4' },
    { v: 11, calc: () => 20 - 1.5 * 6, note: 'task 2, t = 6' },
    { v: 1, calc: () => 2 * 0.5, note: 'burnt in half an hour' },
    { v: -3, calc: () => 11 - 14, note: 'height change 4 h to 6 h' },
    { v: 1.5, calc: () => (14 - 11) / (6 - 4), note: 'burnt per hour, task 2' },
    { v: -1.5, calc: () => (11 - 14) / (6 - 4), note: 'gradient' },
    { v: 20, calc: () => 14 + 4 * 1.5, note: 'starting value' },
    { v: 13, calc: () => 16 - 0.5 * 6, note: 'quiz 1' },
    { v: 3, calc: () => 0.5 * 6, note: 'quiz 1 burnt' },
    { v: 19, calc: () => 16 + 0.5 * 6, note: 'quiz 1 wrong option' },
    { v: 6, calc: () => 17 - 11, note: 'quiz 2' },
    { v: 2, calc: () => (17 - 11) / (5 - 2), note: 'quiz 2' },
    { v: 8, calc: () => 24 / 3, note: 'quiz 3 f' },
    { v: 20, calc: () => 20 / 1, note: 'quiz 3 g' }
  ]
});
