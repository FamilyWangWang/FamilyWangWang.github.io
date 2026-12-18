/* M-B13 · Wissen: Das Wellrad / 轮轴 / The wheel and axle */
Lab.deep({
  id: 'M-B13',
  lead: {
    de: 'Ein [[wellrad|Wellrad]] besteht aus einer dünnen Welle (Radius r) und einer Kurbel oder einem Rad (Radius R), die fest miteinander verbunden sind. Es ist ein [[hebel|Hebel]], der sich immer weiter drehen lässt. Je länger die Kurbel im Vergleich zur Welle ist, desto weniger Kraft brauchst du – es gilt **F · R = F_L · r**.',
    zh: '[[wellrad|轮轴]]由一根细轴（半径 r）和一个曲柄或轮（半径 R）固定连在一起组成。它是一种可以一直转下去的[[hebel|杠杆]]。曲柄比轴越长，你需要的力就越小——关系是 **F · R = F_L · r**。',
    en: 'A [[wellrad|wheel and axle]] consists of a thin axle (radius r) and a crank or wheel (radius R) that are firmly joined. It is a [[hebel|lever]] that can keep turning. The longer the crank compared with the axle, the less force you need – **F · R = F_L · r**.'
  },
  seen: {
    de: `Im Labor hing eine Last von 400 N am Seil, das auf die Welle gewickelt war. Zuerst waren r = 5 cm und R = 20 cm eingestellt, und die Anzeige sagte: **F = 400 N · 5 cm : 20 cm = 100 N**. Du brauchst also nur ein Viertel der Last als Kraft an der Kurbel.

Dann wurde die Kurbel doppelt so lang (R = 40 cm), und du solltest vorhersagen, was passiert. Die Kraft halbiert sich auf **50 N**.

Danach hast du selbst eingestellt: Mit einer dickeren Welle (r = 10 cm) und R = 20 cm brauchst du 200 N – das ist zu viel. Erst mit r = 5 cm und R = 40 cm (50 N) oder R = 50 cm (40 N) schaffst du es mit höchstens 50 N. Das Verhältnis r : R muss höchstens 1 : 8 sein.

Schließlich hast du auf den Weg geachtet. Die Anzeige nennt, wie weit sich Hand und Last bei **einer** Kurbelumdrehung bewegen:

<table><tr><th>R</th><th>Kraft</th><th>Weg der Hand</th><th>Last steigt</th></tr><tr><td>20 cm</td><td>100 N</td><td>126 cm</td><td>31 cm</td></tr><tr><td>40 cm</td><td>50 N</td><td>251 cm</td><td>31 cm</td></tr></table>

Die halbe Kraft musst du also mit dem doppelten Handweg bezahlen. Die Last steigt pro Umdrehung immer um dieselben 31 cm, denn die Welle hat sich nicht verändert.`,
    zh: `实验中，绳子缠在轴上，下面挂着 400 N 的负载。一开始 r = 5 cm、R = 20 cm，显示：**F = 400 N · 5 cm ÷ 20 cm = 100 N**。也就是说，曲柄上只需要负载的四分之一的力。

然后曲柄加长一倍（R = 40 cm），你要先预测结果。力减半，变成 **50 N**。

接着你自己调节：轴粗一点（r = 10 cm）、R = 20 cm 时需要 200 N——太大了。只有 r = 5 cm 配 R = 40 cm（50 N），或 R = 50 cm（40 N），才能用不超过 50 N 的力。r : R 最多为 1 : 8。

最后你关注了距离。显示屏给出曲柄转**一**圈时手和负载各移动多远：

<table><tr><th>R</th><th>力</th><th>手的路程</th><th>负载升高</th></tr><tr><td>20 cm</td><td>100 N</td><td>126 cm</td><td>31 cm</td></tr><tr><td>40 cm</td><td>50 N</td><td>251 cm</td><td>31 cm</td></tr></table>

力减半，就要用手多走一倍的路来换。每转一圈负载总是升高同样的 31 cm，因为轴没有变。`,
    en: `In the lab a load of 400 N hung on the rope that was wound onto the axle. At first r = 5 cm and R = 20 cm were set, and the display said: **F = 400 N · 5 cm ÷ 20 cm = 100 N**. So you only need a quarter of the load as force at the crank.

Then the crank was made twice as long (R = 40 cm) and you had to predict the result. The force halves to **50 N**.

After that you set it up yourself: with a thicker axle (r = 10 cm) and R = 20 cm you need 200 N – too much. Only with r = 5 cm and R = 40 cm (50 N) or R = 50 cm (40 N) do you manage with at most 50 N. The ratio r : R must be at most 1 : 8.

Finally you looked at the distance. The display tells how far hand and load move in **one** turn of the crank:

<table><tr><th>R</th><th>force</th><th>path of the hand</th><th>load rises</th></tr><tr><td>20 cm</td><td>100 N</td><td>126 cm</td><td>31 cm</td></tr><tr><td>40 cm</td><td>50 N</td><td>251 cm</td><td>31 cm</td></tr></table>

You pay for half the force with twice the hand path. The load rises the same 31 cm per turn every time, because the axle did not change.`
  },
  why: {
    de: `Ein Wellrad ist ein Hebel im Kreis. Der Drehpunkt ist die Achse. Die Last zieht am Hebelarm r (Welle), deine Hand am Hebelarm R (Kurbel). Wie bei jedem Hebel im Gleichgewicht gilt: Kraft mal Hebelarm links = Kraft mal Hebelarm rechts. Der Unterschied zum Hebel auf der Wippe: Du kannst das Wellrad immer weiter drehen, das Seil wickelt sich Umdrehung für Umdrehung auf.

Warum kostet die kleinere Kraft einen längeren Weg? Bei einer Umdrehung läuft die Hand einmal um den großen Kreis (Umfang 2π · R), die Last wird aber nur um den kleinen Umfang 2π · r hochgezogen. Der große Kreis ist im gleichen Verhältnis länger, wie die Kraft kleiner ist. Darum bleibt **Kraft mal Weg** gleich, das ist die Arbeit. Man nennt das die „goldene Regel der Mechanik“. Ein Wellrad macht dir die Arbeit also leichter, aber nicht kleiner: Du verteilst sie auf mehr Weg.

Wichtig ist die Bedingung: Das gilt ohne [[reibung|Reibung]]. Im Labor wird sie nicht berücksichtigt. Bei einem echten Brunnen hast du ein bisschen mehr Kraft nötig.`,
    zh: `轮轴是绕圆转的杠杆。支点是轴心。负载拉在力臂 r（轴）上，你的手作用在力臂 R（曲柄）上。和平衡的杠杆一样：一边的力 × 力臂 = 另一边的力 × 力臂。与跷跷板上的杠杆不同的是：轮轴可以一直转下去，绳子一圈一圈地缠上去。

为什么力小了就要走更长的路？转一圈时，手绕着大圆走一圈（周长 2π · R），负载却只被提起小圆的周长 2π · r。大圆比小圆长多少倍，力就小多少倍。所以**力 × 距离**保持不变，这就是功。这叫“力学的黄金定律”。轮轴让功变得更轻松，但没有变少：你只是把它分摊在更长的路上。

要注意前提：这只在没有[[reibung|摩擦]]时成立。实验中没有考虑摩擦。真正的水井上，你需要的力会稍大一些。`,
    en: `A wheel and axle is a lever going round in a circle. The pivot is the axis. The load pulls at the lever arm r (axle), your hand at the lever arm R (crank). As with any lever in balance: force times lever arm on one side = force times lever arm on the other. Unlike a lever on a seesaw, you can keep turning the wheel and axle, and the rope winds up turn after turn.

Why does the smaller force cost a longer distance? In one turn the hand goes once around the big circle (circumference 2π · R), but the load is only pulled up by the small circumference 2π · r. The big circle is longer by the same factor by which the force is smaller. So **force times distance** stays the same – that is the work. This is called the "golden rule of mechanics". A wheel and axle makes the work easier, but not smaller: you spread it over more distance.

The condition matters: this holds without [[reibung|friction]]. The lab does not include it. At a real well you need a little more force.`
  },
  formula: {
    intro: {
      de: 'Die Formel ist das Hebelgesetz für die Drehung um die Achse: Das Produkt „Kraft mal Radius“ ist auf beiden Seiten gleich.',
      zh: '这个公式就是绕轴转动的杠杆原理：两边“力 × 半径”的乘积相等。',
      en: 'The formula is the law of the lever for turning about the axis: the product "force times radius" is the same on both sides.'
    },
    eq: 'F · R = F_L · r   also   F = F_L · r / R',
    read: {
      de: 'Kraft mal Kurbelradius gleich Last mal Wellenradius; umgestellt: Kraft gleich Last mal r durch R.',
      zh: '力乘曲柄半径等于负载乘轴半径；变形后：力等于负载乘 r 除以 R。',
      en: 'force times crank radius equals load times axle radius; rearranged: force equals load times r divided by R.'
    },
    symbols: [
      ['F', { de: 'Kraft an der Kurbel in Newton (N)', zh: '曲柄上的力，单位牛（N）', en: 'force at the crank in newtons (N)' }],
      ['F_L', { de: 'Last (Gewichtskraft am Seil) in Newton (N)', zh: '负载（绳上的重力），单位牛（N）', en: 'load (weight force on the rope) in newtons (N)' }],
      ['R', { de: 'Kurbelradius in Zentimetern (cm)', zh: '曲柄半径，单位厘米（cm）', en: 'crank radius in centimetres (cm)' }],
      ['r', { de: 'Wellenradius in Zentimetern (cm), gleiche Einheit wie R', zh: '轴半径，单位厘米（cm），与 R 单位相同', en: 'axle radius in centimetres (cm), same unit as R' }]
    ],
    example: {
      de: `Last 400 N, r = 5 cm, R = 50 cm: F = 400 N · 5 cm : 50 cm = **40 N**.

Mit r = 10 cm und R = 20 cm wären es F = 400 N · 10 cm : 20 cm = **200 N**.

Du brauchst nur das Verhältnis r : R, nicht die Einheit selbst – cm oder m ist egal, solange beide gleich sind.`,
      zh: `负载 400 N，r = 5 cm，R = 50 cm：F = 400 N · 5 cm ÷ 50 cm = **40 N**。

若 r = 10 cm、R = 20 cm，则 F = 400 N · 10 cm ÷ 20 cm = **200 N**。

只需要 r : R 这个比值，单位用 cm 还是 m 都可以，只要两个半径的单位相同。`,
      en: `Load 400 N, r = 5 cm, R = 50 cm: F = 400 N · 5 cm ÷ 50 cm = **40 N**.

With r = 10 cm and R = 20 cm it would be F = 400 N · 10 cm ÷ 20 cm = **200 N**.

You only need the ratio r : R, not the unit itself – cm or m does not matter as long as both are the same.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit dem Wellrad spart man Arbeit.“', zh: '“用轮轴可以省功。”', en: '"A wheel and axle saves work."' },
      fix: {
        de: 'Man spart Kraft, nicht Arbeit. Die Hand muss entsprechend weiter laufen: Bei R = 40 cm sind es 251 cm statt 126 cm pro Umdrehung. Kraft mal Weg bleibt gleich (ohne Reibung).',
        zh: '省的是力，不是功。手要相应多走路：R = 40 cm 时每转一圈走 251 cm，而不是 126 cm。力 × 距离不变（无摩擦时）。',
        en: 'You save force, not work. The hand has to travel correspondingly further: at R = 40 cm it is 251 cm instead of 126 cm per turn. Force times distance stays the same (without friction).'
      }
    },
    {
      claim: { de: '„Eine dickere Welle macht das Heben leichter.“', zh: '“轴越粗，提起来越省力。”', en: '"A thicker axle makes lifting easier."' },
      fix: {
        de: 'Es ist umgekehrt: F = F_L · r : R wird mit größerem r größer. Mit r = 10 cm statt 5 cm brauchst du bei R = 20 cm 200 N statt 100 N.',
        zh: '恰恰相反：F = F_L · r ÷ R，r 越大，F 越大。R = 20 cm 时，r = 10 cm 需要 200 N，而 r = 5 cm 只需 100 N。',
        en: 'It is the other way round: F = F_L · r ÷ R gets bigger with a larger r. At R = 20 cm, r = 10 cm needs 200 N instead of 100 N for r = 5 cm.'
      }
    },
    {
      claim: { de: '„Die Last steigt pro Umdrehung um so viel, wie sich die Hand bewegt.“', zh: '“每转一圈，负载升高的距离等于手移动的距离。”', en: '"Per turn the load rises as far as the hand moves."' },
      fix: {
        de: 'Die Hand läuft den Umfang 2π · R ab, die Last steigt nur um 2π · r. Bei R = 20 cm und r = 5 cm sind das 126 cm gegen 31 cm.',
        zh: '手走的是周长 2π · R，负载只升高 2π · r。R = 20 cm、r = 5 cm 时，是 126 cm 对 31 cm。',
        en: 'The hand covers the circumference 2π · R, the load rises only by 2π · r. At R = 20 cm and r = 5 cm that is 126 cm against 31 cm.'
      }
    }
  ],
  life: {
    de: `**Brunnen und Seilwinden:** Die alte Brunnenkurbel ist das klassische Wellrad. Auch Seilwinden an Booten und Anhängern haben oft eine Kurbel, deren Arm viel länger ist als der Radius der Seiltrommel.

**Werkzeug:** Beim Schraubendreher ist der dicke Griff das „Rad“, der schmale Schaft die „Welle“. Mit dem dicken Griff drehst du eine Schraube leichter als mit einem dünnen Stift.

Im nächsten Experiment geht es um den **Schwerpunkt und die Standfestigkeit** – und darum, wann etwas umkippt.`,
    zh: `**水井与绞盘：**老式井上的辘轳是最典型的轮轴。船和拖车上的绞盘常常也有一根曲柄，其长度远大于卷筒的半径。

**工具：**螺丝刀的粗手柄是大“轮”，细杆是小“轴”。握着粗手柄拧螺丝，比捏着细杆省力。

下一个实验讲的是**重心与稳度**——什么时候东西会翻倒。`,
    en: `**Wells and winches:** the old well crank is the classic wheel and axle. Winches on boats and trailers often also have a crank whose arm is much longer than the radius of the rope drum.

**Tools:** on a screwdriver the thick handle is the "wheel", the narrow shaft the "axle". You turn a screw more easily with the thick handle than with a thin pin.

The next experiment is about **centre of gravity and stability** – and when something tips over.`
  },
  quiz: [
    {
      q: { de: 'Last 600 N, Wellenradius 5 cm, Kurbelradius 30 cm, ohne Reibung. Welche Kraft braucht man an der Kurbel?', zh: '负载 600 N，轴半径 5 cm，曲柄半径 30 cm，无摩擦。曲柄上需要多大的力？', en: 'Load 600 N, axle radius 5 cm, crank radius 30 cm, no friction. What force is needed at the crank?' },
      options: [
        { de: '100 N', zh: '100 N', en: '100 N' },
        { de: '3600 N', zh: '3600 N', en: '3600 N' },
        { de: '20 N', zh: '20 N', en: '20 N' },
        { de: '600 N', zh: '600 N', en: '600 N' }
      ],
      answer: 0,
      explain: { de: 'F = 600 N · 5 cm : 30 cm = 100 N. Wer R und r vertauscht, kommt auf 3600 N.', zh: 'F = 600 N · 5 cm ÷ 30 cm = 100 N。把 R 和 r 弄反会得到 3600 N。', en: 'F = 600 N · 5 cm ÷ 30 cm = 100 N. Swapping R and r gives 3600 N.' }
    },
    {
      q: { de: 'Last und Wellenradius bleiben gleich, die Kurbel wird doppelt so lang. Was gilt ohne Reibung für eine Umdrehung?', zh: '负载和轴半径不变，曲柄加长一倍。无摩擦时，转一圈的情况是？', en: 'Load and axle radius stay the same, the crank is made twice as long. What holds for one turn without friction?' },
      options: [
        { de: 'Die Kraft halbiert sich, der Weg der Hand verdoppelt sich.', zh: '力减半，手的路程加倍。', en: 'The force halves, the hand path doubles.' },
        { de: 'Die Kraft halbiert sich, der Weg der Hand bleibt gleich.', zh: '力减半，手的路程不变。', en: 'The force halves, the hand path stays the same.' },
        { de: 'Die Kraft verdoppelt sich, der Weg der Hand halbiert sich.', zh: '力加倍，手的路程减半。', en: 'The force doubles, the hand path halves.' },
        { de: 'Beides bleibt gleich.', zh: '两者都不变。', en: 'Both stay the same.' }
      ],
      answer: 0,
      explain: { de: 'F = F_L · r : R halbiert sich, der Umfang 2π · R verdoppelt sich. Kraft mal Weg bleibt gleich.', zh: 'F = F_L · r ÷ R 减半，周长 2π · R 加倍。力 × 距离不变。', en: 'F = F_L · r ÷ R halves, the circumference 2π · R doubles. Force times distance stays the same.' }
    },
    {
      q: { de: 'Eine Last von 400 N soll mit höchstens 40 N gehoben werden, die Kurbel hat R = 50 cm. Welchen Wellenradius darf die Welle höchstens haben?', zh: '要用不超过 40 N 的力提起 400 N 的负载，曲柄 R = 50 cm。轴半径最大可以是多少？', en: 'A load of 400 N is to be lifted with at most 40 N, the crank has R = 50 cm. What is the largest axle radius allowed?' },
      options: [
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '20 cm', zh: '20 cm', en: '20 cm' },
        { de: '50 cm', zh: '50 cm', en: '50 cm' }
      ],
      answer: 0,
      explain: { de: 'r = F · R : F_L = 40 N · 50 cm : 400 N = 5 cm. Bei 10 cm wären es schon 80 N.', zh: 'r = F · R ÷ F_L = 40 N · 50 cm ÷ 400 N = 5 cm。r = 10 cm 时就已经要 80 N。', en: 'r = F · R ÷ F_L = 40 N · 50 cm ÷ 400 N = 5 cm. With 10 cm it would already be 80 N.' }
    }
  ],
  ledger: [
    { v: 100, calc: () => 400 * 5 / 20, note: 'F at FL 400, r 5, R 20' },
    { v: 50, calc: () => 400 * 5 / 40, note: 'F at R 40' },
    { v: 200, calc: () => 400 * 10 / 20, note: 'F at r 10, R 20' },
    { v: 40, calc: () => 400 * 5 / 50, note: 'F at R 50' },
    { v: 126, calc: () => Math.round(2 * Math.PI * 20), note: 'hand path per turn R 20 (cm, sim rounds)' },
    { v: 251, calc: () => Math.round(2 * Math.PI * 40), note: 'hand path per turn R 40 (cm)' },
    { v: 31, calc: () => Math.round(2 * Math.PI * 5), note: 'load rise per turn r 5 (cm)' },
    { v: 3600, calc: () => 600 * 30 / 5, note: 'quiz 1 swapped' },
    { v: 80, calc: () => 400 * 10 / 50, note: 'quiz 3: F at r 10, R 50' }
  ]
});
