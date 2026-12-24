/* F-B03 · Wissen: Steigung in Prozent / 用百分数表示坡度 / Gradient in percent */
Lab.deep({
  id: 'F-B03',
  lead: {
    de: 'Die Steigung sagt, wie steil es bergauf geht: **Höhenunterschied : waagrechte Strecke**. Oft schreibt man sie in Prozent. 10 % bedeutet: 10 m höher auf 100 m waagrechter Strecke.',
    zh: '坡度表示上坡有多陡：**高度差 ÷ 水平距离**，常用百分数表示。10 % 的意思是：水平前进 100 m，升高 10 m。',
    en: 'The gradient tells you how steeply something goes up: **difference in height : horizontal distance**. It is often written in percent. 10 % means: 10 m higher over 100 m of horizontal distance.'
  },
  seen: {
    de: `Im Labor hast du eine Rampe gesehen. Ihre waagrechte Strecke, ihr Höhenunterschied und die gerade Rampe selbst bilden ein [[steigungsdreieck]] mit einem rechten Winkel.

Am Anfang waren es 5 m Höhe auf 50 m, also 10 %. Dann solltest du 12 % einstellen, zum Beispiel mit 6 m auf 50 m. Danach kam eine Frage: Was passiert, wenn man 10 m Höhe nicht auf 50 m, sondern auf 100 m verteilt? Die Steigung sinkt von 20 % auf 10 %.

Bei der Rollstuhlrampe waren höchstens 6 % erlaubt und 3 m Höhe zu schaffen. Mit 50 m waagrechter Strecke klappt es genau, 40 m wären zu kurz. Solche Werte zeigt das Labor:

<table><tr><th>waagrecht</th><th>Höhe</th><th>Steigung</th><th>Winkel</th></tr><tr><td>50 m</td><td>5 m</td><td>10 %</td><td>5,7°</td></tr><tr><td>100 m</td><td>10 m</td><td>10 %</td><td>5,7°</td></tr><tr><td>50 m</td><td>6 m</td><td>12 %</td><td>6,8°</td></tr><tr><td>50 m</td><td>3 m</td><td>6 %</td><td>3,4°</td></tr><tr><td>40 m</td><td>3 m</td><td>7,5 %</td><td>4,3°</td></tr></table>`,
    zh: `在实验室里你看到了一条坡道。它的水平距离、高度差和笔直的坡面组成一个带直角的[[steigungsdreieck]]。

一开始是 50 m 升高 5 m，也就是 10 %。接着要调出 12 %，例如 50 m 升高 6 m。然后有一个问题：如果 10 m 的高度不是分布在 50 m 上，而是分布在 100 m 上，会怎样？坡度从 20 % 降到 10 %。

轮椅坡道最多允许 6 %，要升高 3 m。水平距离取 50 m 正好合格，40 m 就太短了。实验室显示的数值如下：

<table><tr><th>水平距离</th><th>高度</th><th>坡度</th><th>坡角</th></tr><tr><td>50 m</td><td>5 m</td><td>10 %</td><td>5.7°</td></tr><tr><td>100 m</td><td>10 m</td><td>10 %</td><td>5.7°</td></tr><tr><td>50 m</td><td>6 m</td><td>12 %</td><td>6.8°</td></tr><tr><td>50 m</td><td>3 m</td><td>6 %</td><td>3.4°</td></tr><tr><td>40 m</td><td>3 m</td><td>7.5 %</td><td>4.3°</td></tr></table>`,
    en: `In the lab you saw a ramp. Its horizontal distance, its difference in height and the straight ramp itself form a [[steigungsdreieck]] with a right angle.

At the start it rose 5 m over 50 m, that is 10 %. Then you had to set 12 %, for example with 6 m over 50 m. Next came a question: what happens if 10 m of height is spread not over 50 m but over 100 m? The gradient drops from 20 % to 10 %.

For the wheelchair ramp at most 6 % was allowed, with 3 m of height to climb. A horizontal distance of 50 m works exactly, 40 m would be too short. The lab shows values like these:

<table><tr><th>horizontal</th><th>height</th><th>gradient</th><th>angle</th></tr><tr><td>50 m</td><td>5 m</td><td>10 %</td><td>5.7°</td></tr><tr><td>100 m</td><td>10 m</td><td>10 %</td><td>5.7°</td></tr><tr><td>50 m</td><td>6 m</td><td>12 %</td><td>6.8°</td></tr><tr><td>50 m</td><td>3 m</td><td>6 %</td><td>3.4°</td></tr><tr><td>40 m</td><td>3 m</td><td>7.5 %</td><td>4.3°</td></tr></table>`
  },
  why: {
    de: `**Warum teilt man?** Die Höhe allein sagt nicht, wie steil es ist. 10 m Höhe auf 50 m sind viel steiler als 10 m auf 100 m. Erst die Division zeigt, wie viel Höhe auf **jeden Meter** waagrecht kommt: bei 10 % sind es 0,1 m, also 10 cm.

**Warum ist es egal, wie groß das Dreieck ist?** Zerlege eine gleichmäßig ansteigende Rampe in Stücke von je 10 m waagrechter Länge. Alle Stücke sehen genau gleich aus, bei 10 % steigt jedes um 1 m. Nimmst du doppelt so viele Stücke, verdoppeln sich Strecke **und** Höhe. Ihr Verhältnis bleibt gleich. Die großen und kleinen Dreiecke haben dieselbe Form, nur eine andere Größe: Sie sind **ähnlich**. Höhe und waagrechte Strecke sind hier also [[proportional]].

**Gerade und Funktion:** Genau so ist es bei y = m · x. Wächst x um 1, wird aus m · x nämlich m · (x + 1) = m · x + m. y wächst also immer um m, egal wo du startest. Deshalb hat eine Gerade überall dieselbe Steigung.

**Warum sind 100 % gleich 45°?** Bei 100 % ist die Höhe so lang wie die waagrechte Strecke. Das Dreieck ist dann ein halbes Quadrat, an der Diagonale durchgeschnitten. Die Diagonale halbiert den rechten Winkel: 90° : 2 = 45°.`,
    zh: `**为什么要相除？** 只看高度并不知道有多陡。50 m 升高 10 m 比 100 m 升高 10 m 陡得多。做了除法才知道水平方向的**每一米**对应多少高度：10 % 时是 0.1 m，也就是 10 cm。

**为什么三角形大小无关紧要？** 把一条均匀上升的坡道分成若干段，每段水平长度 10 m。所有的段一模一样，坡度 10 % 时每段升高 1 m。段数加倍，距离**和**高度都变成两倍，它们的比值不变。大三角形和小三角形形状相同，只是大小不同：它们是**相似**的。所以这里高度和水平距离[[proportional]]。

**直线与函数：** y = m · x 也是这样。x 每增加 1，m · x 就变成 m · (x + 1) = m · x + m。所以 y 总是增加 m，从哪里开始都一样。所以直线处处坡度相同。

**为什么 100 % 等于 45°？** 100 % 时高度和水平距离一样长。这个三角形就是沿对角线剪开的半个正方形。对角线把直角平分：90° ÷ 2 = 45°。`,
    en: `**Why divide?** The height alone does not tell you how steep it is. 10 m of height over 50 m is much steeper than 10 m over 100 m. Only the division shows how much height belongs to **every metre** horizontally: at 10 % it is 0.1 m, that is 10 cm.

**Why does the size of the triangle not matter?** Cut an evenly rising ramp into pieces, each 10 m long horizontally. All pieces look exactly the same; at 10 % each rises 1 m. Take twice as many pieces and the distance **and** the height both double. Their ratio stays the same. The big and small triangles have the same shape, only a different size: they are **similar**. So here height and horizontal distance are [[proportional]].

**Line and function:** it is just the same for y = m · x. When x grows by 1, m · x becomes m · (x + 1) = m · x + m. So y always grows by m, wherever you start. That is why a straight line has the same slope everywhere.

**Why is 100 % equal to 45°?** At 100 % the height is as long as the horizontal distance. The triangle is then half a square, cut along the diagonal. The diagonal halves the right angle: 90° : 2 = 45°.`
  },
  formula: {
    intro: {
      de: 'Die Steigung m ist ein Verhältnis zweier Längen. Beide müssen dieselbe Einheit haben, dann fällt die Einheit beim Teilen weg.',
      zh: '坡度 m 是两个长度的比。两个长度必须用同一单位，相除后单位就消掉了。',
      en: 'The gradient m is a ratio of two lengths. Both must have the same unit; then the unit cancels when you divide.'
    },
    eq: { de: 'm = h : x', zh: 'm = h ÷ x', en: 'm = h : x' },
    read: {
      de: 'Steigung gleich Höhenunterschied geteilt durch waagrechte Strecke.',
      zh: '坡度等于高度差除以水平距离。',
      en: 'Gradient equals difference in height divided by horizontal distance.'
    },
    symbols: [
      ['m', { de: 'Steigung, eine Zahl ohne Einheit; 0,12 = 12 %', zh: '坡度，没有单位的数；0.12 = 12 %', en: 'gradient, a number without a unit; 0.12 = 12 %' }],
      ['h', { de: 'Höhenunterschied in Metern (m)', zh: '高度差，单位米（m）', en: 'difference in height in metres (m)' }],
      ['x', { de: 'waagrechte Strecke in Metern (m)', zh: '水平距离，单位米（m）', en: 'horizontal distance in metres (m)' }]
    ],
    example: {
      de: `Rampe: m = 3 m : 50 m = 0,06 = **6 %**.

Du kannst auch umgekehrt rechnen. Höhe gesucht: h = m · x. Waagrechte Strecke gesucht: x = h : m, bei der Rampe 3 m : 0,06 = **50 m**.`,
      zh: `坡道：m = 3 m ÷ 50 m = 0.06 = **6 %**。

也可以反过来算。求高度：h = m · x。求水平距离：x = h ÷ m，对这条坡道就是 3 m ÷ 0.06 = **50 m**。`,
      en: `Ramp: m = 3 m : 50 m = 0.06 = **6 %**.

You can also work backwards. To find the height: h = m · x. To find the horizontal distance: x = h : m, for the ramp 3 m : 0.06 = **50 m**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„10 % Steigung sind 10°.“', zh: '“10 % 的坡度就是 10°。”', en: '"A 10 % gradient is 10°."' },
      fix: {
        de: 'Prozent vergleicht zwei Längen, Grad misst einen Winkel. Das Labor zeigt für 10 % nur 5,7°, und 100 % sind 45°.',
        zh: '百分数比较的是两个长度，度数量的是角。实验室显示 10 % 只有 5.7°，而 100 % 是 45°。',
        en: 'Percent compares two lengths, degrees measure an angle. The lab shows only 5.7° for 10 %, and 100 % is 45°.'
      }
    },
    {
      claim: { de: '„100 % Steigung heißt senkrecht nach oben.“', zh: '“100 % 的坡度就是竖直向上。”', en: '"A 100 % gradient means straight up."' },
      fix: {
        de: '100 % heißt nur: Höhe gleich waagrechte Strecke, also 45°. Steiler geht auch, zum Beispiel 200 %. Bei einer senkrechten Wand gibt es keine waagrechte Strecke, und durch 0 kann man nicht teilen.',
        zh: '100 % 只表示高度等于水平距离，即 45°。还可以更陡，例如 200 %。竖直时没有水平距离，而 0 不能作除数。',
        en: '100 % only means: height equals horizontal distance, so 45°. It can be steeper, for example 200 %. Straight up there is no horizontal distance, and you cannot divide by 0.'
      }
    },
    {
      claim: { de: '„Man teilt die Höhe durch die Länge der schrägen Straße.“', zh: '“高度要除以斜坡路面的长度。”', en: '"You divide the height by the length of the sloping road."' },
      fix: {
        de: 'Geteilt wird durch die **waagrechte** Strecke, wie auf einer Karte von oben gesehen. Die schräge Straße liegt im Steigungsdreieck dem rechten Winkel gegenüber. Sie ist die längste Seite, also länger als diese Strecke.',
        zh: '除数是**水平**距离，就像从正上方在地图上看到的那样。在坡度三角形里，斜的路面正对着直角，是最长的边，所以比这段距离长。',
        en: 'You divide by the **horizontal** distance, as seen from above on a map. In the gradient triangle the sloping road is opposite the right angle. It is the longest side, so it is longer than that distance.'
      }
    },
    {
      claim: { de: '„Wer höher hinaufführt, ist auch steiler.“', zh: '“升得越高，就越陡。”', en: '"Whatever climbs higher is also steeper."' },
      fix: {
        de: 'Es kommt auf das Verhältnis an. 12 m auf 100 m sind 12 %, aber schon 10 m auf 50 m sind 20 %, also steiler.',
        zh: '关键是比值。100 m 升高 12 m 是 12 %，而 50 m 升高 10 m 虽然升得少，却是 20 %，更陡。',
        en: 'What counts is the ratio. 12 m over 100 m is 12 %, but 10 m over 50 m is already 20 %, so steeper.'
      }
    }
  ],
  life: {
    de: `**Verkehrsschilder** warnen mit einer Prozentzahl vor steilen Straßen, damit man sich rechtzeitig darauf einstellt, zum Beispiel bergab in einen niedrigen Gang schaltet.

**Bergstraßen** führen oft in Kehren hinauf. So wird der Weg länger, und dieselbe Höhe verteilt sich auf mehr Strecke: Die Steigung wird kleiner. Genauso helfen Zickzackwege bei Rollstuhlrampen.

Wie steil ein Graph ist, spielt auch in der nächsten Lektion eine Rolle: Bei den **Füllgraphen** zeigt die Steilheit, wie schnell der Wasserspiegel in einem Gefäß steigt.`,
    zh: `**交通标志**用百分数提醒前方是陡坡，让人提早做好准备，例如下坡时换低速挡。

**盘山公路**常常拐来拐去地向上。路程变长了，同样的高度分摊到更长的距离上，坡度就变小。轮椅坡道的之字形也是同样的道理。

图像有多陡，在下一课里也很重要：在**注水图像**中，图像的陡峭程度表示容器里水面上升得有多快。`,
    en: `**Road signs** warn of steep roads with a percentage, so that you can prepare in good time, for example by changing to a low gear downhill.

**Mountain roads** often climb in hairpin bends. This makes the way longer, and the same height is spread over more distance: the gradient gets smaller. Zigzag wheelchair ramps work the same way.

How steep a graph is matters in the next lesson too: in **Filling graphs** the steepness shows how fast the water level in a container rises.`
  },
  quiz: [
    {
      q: { de: 'Ein Weg steigt auf 200 m waagrechter Strecke um 14 m. Wie groß ist die Steigung?', zh: '一条路水平前进 200 m 升高 14 m。坡度是多少？', en: 'A path rises 14 m over 200 m of horizontal distance. What is the gradient?' },
      options: [
        { de: '7 %', zh: '7 %', en: '7 %' },
        { de: '14 %', zh: '14 %', en: '14 %' },
        { de: '28 %', zh: '28 %', en: '28 %' }
      ],
      answer: 0,
      explain: { de: '14 m : 200 m = 0,07 = 7 %.', zh: '14 m ÷ 200 m = 0.07 = 7 %。', en: '14 m : 200 m = 0.07 = 7 %.' }
    },
    {
      q: { de: 'Welche Rampe ist am steilsten?', zh: '哪条坡道最陡？', en: 'Which ramp is the steepest?' },
      options: [
        { de: '2 m Höhe auf 10 m waagrecht', zh: '水平 10 m，升高 2 m', en: '2 m up over 10 m horizontally' },
        { de: '5 m Höhe auf 50 m waagrecht', zh: '水平 50 m，升高 5 m', en: '5 m up over 50 m horizontally' },
        { de: '9 m Höhe auf 60 m waagrecht', zh: '水平 60 m，升高 9 m', en: '9 m up over 60 m horizontally' }
      ],
      answer: 0,
      explain: { de: 'Die Steigungen sind 20 %, 10 % und 15 %. Die größte Höhe macht noch nicht die steilste Rampe.', zh: '坡度分别是 20 %、10 % 和 15 %。升得最高的坡道不一定最陡。', en: 'The gradients are 20 %, 10 % and 15 %. The greatest height does not make the steepest ramp.' }
    },
    {
      q: { de: 'Eine Rampe hat 6 % Steigung und ist waagrecht 20 m lang. Wie groß ist der Höhenunterschied?', zh: '一条坡道坡度 6 %，水平长 20 m。高度差是多少？', en: 'A ramp has a gradient of 6 % and is 20 m long horizontally. What is the difference in height?' },
      options: [
        { de: '1,2 m', zh: '1.2 m', en: '1.2 m' },
        { de: '6 m', zh: '6 m', en: '6 m' },
        { de: '12 m', zh: '12 m', en: '12 m' }
      ],
      answer: 0,
      explain: { de: 'h = 0,06 · 20 m = 1,2 m.', zh: 'h = 0.06 · 20 m = 1.2 m。', en: 'h = 0.06 · 20 m = 1.2 m.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 5 / 50 * 100, note: 'gradient 5 m on 50 m in %' },
    { v: 12, calc: () => 6 / 50 * 100, note: '6 m on 50 m in %' },
    { v: 20, calc: () => 10 / 50 * 100, note: '10 m on 50 m in %' },
    { v: 10, calc: () => 10 / 100 * 100, note: '10 m on 100 m in %' },
    { v: 6, calc: () => 3 / 50 * 100, note: 'wheelchair ramp' },
    { v: 7.5, calc: () => 3 / 40 * 100, note: '3 m on 40 m' },
    { v: 5.7, calc: () => Math.atan(0.1) * 180 / Math.PI, approx: true, note: 'angle at 10 % (sim 1 decimal)' },
    { v: 6.8, calc: () => Math.atan(0.12) * 180 / Math.PI, approx: true, note: 'angle at 12 %' },
    { v: 3.4, calc: () => Math.atan(0.06) * 180 / Math.PI, approx: true, note: 'angle at 6 %' },
    { v: 4.3, calc: () => Math.atan(0.075) * 180 / Math.PI, approx: true, note: 'angle at 7.5 %' },
    { v: 0.1, calc: () => 10 / 100, note: 'm per metre' },
    { v: 45, calc: () => 90 / 2, note: 'half right angle' },
    { v: 0.06, calc: () => 3 / 50, note: 'ramp ratio' },
    { v: 50, calc: () => 3 / 0.06, note: 'x from h and m' },
    { v: 12, calc: () => 12 / 100 * 100, note: '12 m on 100 m' },
    { v: 7, calc: () => 14 / 200 * 100, note: 'quiz 1' },
    { v: 15, calc: () => 9 / 60 * 100, note: 'quiz 2' },
    { v: 1.2, calc: () => 0.06 * 20, note: 'quiz 3' },
    { v: 0.12, calc: () => 12 / 100, note: '12 % as number' },
    { v: 0.07, calc: () => 14 / 200, note: 'quiz 1 ratio' },
    { v: 28, calc: () => 2 * 14, note: 'quiz 1 wrong option' }
  ]
});
