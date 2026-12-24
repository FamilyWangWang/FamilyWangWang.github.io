/* F-B01 · Wissen: Füllgraphen / 注水图像 / Filling graphs */
Lab.deep({
  id: 'F-B01',
  lead: {
    de: 'Ein **Füllgraph** zeigt, wie hoch das Wasser zu jedem Zeitpunkt steht. Fließt gleichmäßig Wasser zu, verrät seine Form, wie das Gefäß gebaut ist: **weit heißt flach, eng heißt steil**.',
    zh: '**注水图像**表示每个时刻水位有多高。如果水流入得很均匀，从图像的形状就能看出容器的样子：**宽则平缓，窄则陡**。',
    en: 'A **filling graph** shows how high the water stands at every moment. If water flows in evenly, its shape tells you how the vessel is built: **wide means flat, narrow means steep**.'
  },
  seen: {
    de: `In jedes Gefäß floss in jeder Sekunde gleich viel Wasser. Alle Gefäße sind 20 cm hoch. Mit **▶ Füllen** hast du unten den Graphen gezeichnet: waagrecht die Zeit t in s, senkrecht die Höhe h in cm.

Zuerst kam der Zylinder: Sein Graph ist eine gerade Linie, nach 20,0 s ist er voll. Dann hast du Spitzglas und Erlenmeyerkolben gefüllt, danach Rundkolben und Stufengefäß. Ist ein Gefäß voll, zeigt das Labor die Zeit an („voll nach … s“). Die Zeiten für 10 cm, also die halbe Höhe, sind aus der Form der Gefäße **berechnet**. Das Labor zeigt sie nicht an.

<table><tr><th>Gefäß</th><th>10 cm nach (berechnet)</th><th>voll nach</th></tr><tr><td>Zylinder</td><td>10,0 s</td><td>20,0 s</td></tr><tr><td>Spitzglas</td><td>2,1 s</td><td>12,7 s</td></tr><tr><td>Erlenmeyerkolben</td><td>8,4 s</td><td>9,3 s</td></tr><tr><td>Rundkolben</td><td>9,4 s</td><td>12,6 s</td></tr><tr><td>Stufengefäß</td><td>15,6 s</td><td>18,8 s</td></tr></table>

Beim Spitzglas wird der Graph immer flacher, beim Erlenmeyerkolben immer steiler, bis er im Hals gerade verläuft. Beim Rundkolben ist er S-förmig, beim Stufengefäß hat er einen **Knick**. Frühere Graphen bleiben gestrichelt stehen, so kannst du vergleichen.`,
    zh: `每个容器里每秒流进的水一样多。所有容器都是 20 cm 高。你按 **▶ 注水**，下面就画出图像：横轴是时间 t（s），纵轴是水位 h（cm）。

先是圆柱：它的图像是一条直线，20.0 s 后装满。然后你给尖底杯和锥形瓶注水，再给圆底烧瓶和阶梯容器注水。容器装满后，实验室会显示所用时间（“… s 后装满”）。到 10 cm（一半高度）的时间是根据容器形状**计算**出来的，实验室并不显示。

<table><tr><th>容器</th><th>到 10 cm（计算值）</th><th>装满</th></tr><tr><td>圆柱</td><td>10.0 s</td><td>20.0 s</td></tr><tr><td>尖底杯</td><td>2.1 s</td><td>12.7 s</td></tr><tr><td>锥形瓶</td><td>8.4 s</td><td>9.3 s</td></tr><tr><td>圆底烧瓶</td><td>9.4 s</td><td>12.6 s</td></tr><tr><td>阶梯容器</td><td>15.6 s</td><td>18.8 s</td></tr></table>

尖底杯的图像越来越平缓，锥形瓶的越来越陡，到瓶颈处变成直线。圆底烧瓶的图像是 S 形，阶梯容器的图像有一个**折点**。以前的图像以虚线保留，方便比较。`,
    en: `The same amount of water flowed into each vessel every second. All vessels are 20 cm high. With **▶ Fill** you drew the graph below: time t in s across, height h in cm up.

First came the cylinder: its graph is a straight line, and it is full after 20.0 s. Then you filled the cone glass and the Erlenmeyer flask, then the round flask and the step vessel. When a vessel is full, the lab shows the time ("full after … s"). The times for 10 cm, half the height, are **calculated** from the shape of the vessels. The lab does not show them.

<table><tr><th>Vessel</th><th>10 cm after (calculated)</th><th>full after</th></tr><tr><td>cylinder</td><td>10.0 s</td><td>20.0 s</td></tr><tr><td>cone glass</td><td>2.1 s</td><td>12.7 s</td></tr><tr><td>Erlenmeyer flask</td><td>8.4 s</td><td>9.3 s</td></tr><tr><td>round flask</td><td>9.4 s</td><td>12.6 s</td></tr><tr><td>step vessel</td><td>15.6 s</td><td>18.8 s</td></tr></table>

For the cone glass the graph gets flatter and flatter, for the Erlenmeyer flask steeper and steeper, until it runs straight in the neck. For the round flask it is S-shaped, for the step vessel it has a **kink**. Earlier graphs stay as dashed lines, so you can compare.`
  },
  why: {
    de: `Zu jedem Zeitpunkt t gehört genau eine Höhe h. Darum ist h eine [[funktion]] von t.

Warum bestimmt die Breite die Form? Denk dir das Wasser in dünne Schichten geschnitten, jede 1 cm hoch. Eine Schicht fasst umso mehr Wasser, je größer die Wasserfläche ist. Weil jede Sekunde gleich viel zufließt, braucht eine große Schicht **mehr Zeit**. Der Spiegel steigt langsam, der Graph ist flach. Eine kleine Schicht ist schnell voll: Der Graph ist steil.

So erklärt sich alles:
<ul><li>Zylinder: alle Schichten gleich → gerade Linie.</li><li>Spitzglas: Schichten werden größer → immer flacher.</li><li>Rundkolben: Die Kugel ist in ihrer Mitte am weitesten, dort ist der Graph am flachsten. Im Hals sind alle Schichten gleich klein → steile Gerade.</li><li>Stufengefäß: Die Breite springt plötzlich, also springt auch die Steilheit → Knick.</li></ul>

Vergleich aus dem Alltag: Streichst du in jeder Sekunde gleich viel Fläche, kommst du an einer breiten Wand langsamer nach oben als an einem schmalen Pfosten.`,
    zh: `每个时刻 t 对应唯一一个高度 h。所以 h 是 t 的[[funktion]]。

为什么宽度决定图像的形状？想象把水切成一层层薄片，每层高 1 cm。水面越大，一层装的水就越多。因为每秒流进的水一样多，大的一层需要**更多时间**。水位升得慢，图像就平缓。小的一层很快就满：图像就陡。

这样一切都解释得通了：
<ul><li>圆柱：每层一样大 → 直线。</li><li>尖底杯：层越来越大 → 越来越平缓。</li><li>圆底烧瓶：球在中部最宽，那里图像最平。瓶颈里每层一样小 → 陡的直线。</li><li>阶梯容器：宽度突然变化，陡度也突然变化 → 折点。</li></ul>

生活中的比方：如果每秒刷的面积总是一样，刷一面宽墙时向上推进得比刷一根细柱子慢。`,
    en: `Every moment t has exactly one height h. That is why h is a [[funktion]] of t.

Why does the width decide the shape? Imagine the water cut into thin layers, each 1 cm high. The larger the water surface, the more water a layer holds. Since the same amount flows in every second, a large layer needs **more time**. The level rises slowly and the graph is flat. A small layer is full quickly: the graph is steep.

This explains everything:
<ul><li>Cylinder: all layers equal → straight line.</li><li>Cone glass: layers get larger → flatter and flatter.</li><li>Round flask: the sphere is widest in its middle, where the graph is flattest. In the neck all layers are equally small → steep straight line.</li><li>Step vessel: the width jumps suddenly, so the steepness jumps too → kink.</li></ul>

Everyday comparison: if you paint the same area every second, you move up a wide wall more slowly than a narrow post.`
  },
  formula: {
    intro: {
      de: 'Wie schnell der Spiegel steigt, kannst du berechnen: Verteile das Wasser einer Sekunde auf die Wasserfläche.',
      zh: '水位升得多快可以算出来：把一秒钟流进的水铺在水面上。',
      en: 'You can calculate how fast the level rises: spread the water of one second over the water surface.'
    },
    eq: 'v = q : A',
    read: {
      de: 'Anstieg pro Sekunde gleich Zufluss pro Sekunde durch Wasserfläche.',
      zh: '每秒上升的高度等于每秒流入量除以水面面积。',
      en: 'Rise per second equals inflow per second divided by the water surface area.'
    },
    symbols: [
      ['v', { de: 'Anstieg der Höhe in cm pro Sekunde', zh: '水位每秒上升的高度（cm/s）', en: 'rise of the height in cm per second' }],
      ['q', { de: 'Zufluss in cm³ pro Sekunde', zh: '每秒流入的水量（cm³/s）', en: 'inflow in cm³ per second' }],
      ['A', { de: 'Wasserfläche in cm², bei rundem Querschnitt A = π · r²', zh: '水面面积（cm²），圆形截面 A = π · r²', en: 'water surface in cm², for a round cross-section A = π · r²' }]
    ],
    example: {
      de: `Im Zylinder steigt das Wasser 1 cm pro Sekunde. Sein Radius im Modell ist 6,4 cm, also A = π · 6,4² ≈ 128,7 cm². Damit fließen q ≈ 128,7 cm³ pro Sekunde zu.

Der Hals des Rundkolbens hat den Radius 1,8 cm, also A ≈ 10,2 cm². Dort gilt v = 128,7 : 10,2 ≈ **12,6 cm pro Sekunde**. Darum ist der Graph im Hals so steil.`,
      zh: `圆柱的水位每秒升高 1 cm。模型中它的半径是 6.4 cm，所以 A = π · 6.4² ≈ 128.7 cm²。因此每秒流入 q ≈ 128.7 cm³。

圆底烧瓶瓶颈的半径是 1.8 cm，所以 A ≈ 10.2 cm²。那里 v = 128.7 ÷ 10.2 ≈ **每秒 12.6 cm**。所以瓶颈处的图像那么陡。`,
      en: `The cylinder rises 1 cm per second. Its radius in the model is 6.4 cm, so A = π · 6.4² ≈ 128.7 cm². So q ≈ 128.7 cm³ flow in per second.

The neck of the round flask has radius 1.8 cm, so A ≈ 10.2 cm². There v = 128.7 : 10.2 ≈ **12.6 cm per second**. That is why the graph is so steep in the neck.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Füllgraph sieht aus wie der Umriss des Gefäßes.“', zh: '“注水图像看起来就像容器的轮廓。”', en: '"The filling graph looks like the outline of the vessel."' },
      fix: {
        de: 'Der Graph ist kein Bild. Waagrecht steht die Zeit, nicht die Breite. Er zeigt, wie **schnell** die Höhe wächst.',
        zh: '图像不是图画。横轴是时间，不是宽度。它表示高度增长得**多快**。',
        en: 'The graph is not a picture. Across is time, not width. It shows how **fast** the height grows.'
      }
    },
    {
      claim: { de: '„Wo der Graph steil ist, fließt mehr Wasser aus dem Hahn.“', zh: '“图像陡的地方，水龙头流出的水更多。”', en: '"Where the graph is steep, more water comes out of the tap."' },
      fix: {
        de: 'Der Hahn liefert immer gleich viel. Steil heißt nur: Das Gefäß ist dort eng, dieselbe Menge ergibt viel Höhe.',
        zh: '水龙头的出水量始终一样。陡只说明：那里容器窄，同样多的水能升得很高。',
        en: 'The tap always delivers the same. Steep only means: the vessel is narrow there, so the same amount gives a lot of height.'
      }
    },
    {
      claim: { de: '„Das Wasser fließt gleichmäßig, also ist h immer proportional zu t.“', zh: '“水均匀流入，所以 h 总与 t 成正比。”', en: '"The water flows evenly, so h is always proportional to t."' },
      fix: {
        de: 'Gleichmäßig wächst die **Wassermenge**. Die Höhe wächst nur dann gleichmäßig, wenn das Gefäß überall gleich weit ist, wie beim Zylinder.',
        zh: '均匀增加的是**水量**。只有容器处处一样宽（如圆柱）时，高度才均匀增加。',
        en: 'What grows evenly is the **amount of water**. The height grows evenly only if the vessel is equally wide everywhere, like the cylinder.'
      }
    },
    {
      claim: { de: '„Wird das Gefäß nach oben weiter, fällt der Graph.“', zh: '“容器越往上越宽，图像就下降。”', en: '"If the vessel gets wider towards the top, the graph falls."' },
      fix: {
        de: 'Solange Wasser zufließt, steigt die Höhe. Der Graph steigt also weiter, nur immer **flacher**.',
        zh: '只要还在进水，水位就在上升。所以图像仍在上升，只是越来越**平缓**。',
        en: 'As long as water flows in, the height rises. So the graph still goes up, only **flatter** and flatter.'
      }
    }
  ],
  life: {
    de: `**Flasche füllen:** Fließt das Wasser gleichmäßig, steigt es im engen Flaschenhals viel schneller als vorher und läuft leicht über.

**Messbecher:** Wird ein Becher nach oben weiter, rücken die Striche für gleiche Mengen oben enger zusammen. Ein zylindrischer Messzylinder hat dagegen gleich weit entfernte Striche.

In der nächsten Lektion **„Riesenrad und Sinusfunktion“** entsteht ein neuer Graph: die Höhe einer Gondel im Lauf der Zeit.`,
    zh: `**灌瓶子：** 如果水流均匀，水到了细细的瓶颈会比之前升得快得多，很容易溢出来。

**量杯：** 如果量杯越往上越宽，表示相同水量的刻度线在上面就挤得更近。而圆柱形量筒的刻度是等距的。

下一课 **“摩天轮与正弦函数”** 会出现一种新的图像：座舱的高度随时间的变化。`,
    en: `**Filling a bottle:** if the water flows evenly, it rises much faster in the narrow neck than before and easily overflows.

**Measuring jug:** if a jug gets wider towards the top, the marks for equal amounts move closer together at the top. A cylindrical measuring cylinder has equally spaced marks.

In the next lesson **"Ferris wheel and the sine function"** a new graph appears: the height of a cabin over time.`
  },
  quiz: [
    {
      q: { de: 'Zwei zylindrische Gefäße bekommen gleich viel Wasser pro Sekunde. Gefäß A hat den doppelten Radius von B. Wie schnell steigt der Spiegel in A?', zh: '两个圆柱形容器每秒进水量相同。容器 A 的半径是 B 的两倍。A 的水位升得多快？', en: 'Two cylindrical vessels get the same amount of water per second. Vessel A has twice the radius of B. How fast does the level rise in A?' },
      options: [
        { de: 'Ein Viertel so schnell wie in B', zh: '是 B 的四分之一', en: 'One quarter as fast as in B' },
        { de: 'Halb so schnell wie in B', zh: '是 B 的一半', en: 'Half as fast as in B' },
        { de: 'Doppelt so schnell wie in B', zh: '是 B 的两倍', en: 'Twice as fast as in B' }
      ],
      answer: 0,
      explain: { de: 'Doppelter Radius heißt vierfache Fläche A = π · r². Dasselbe Wasser ergibt nur ein Viertel der Höhe.', zh: '半径加倍，面积 A = π · r² 变为四倍。同样的水只能升高四分之一。', en: 'Twice the radius means four times the area A = π · r². The same water gives only a quarter of the height.' }
    },
    {
      q: { de: 'Bei gleichmäßigem Zufluss ist ein Füllgraph zuerst eine steile Gerade, nach einem Knick eine flachere Gerade. Welches Gefäß passt?', zh: '进水均匀时，一个注水图像先是一条陡的直线，经过一个折点后是一条较平的直线。哪个容器符合？', en: 'With even inflow, a filling graph is first a steep straight line, then after a kink a flatter straight line. Which vessel fits?' },
      options: [
        { de: 'Unten ein enger Zylinder, darauf ein weiter Zylinder', zh: '下面是细圆柱，上面是粗圆柱', en: 'A narrow cylinder below, a wide cylinder on top' },
        { de: 'Unten ein weiter Zylinder, darauf ein enger Zylinder', zh: '下面是粗圆柱，上面是细圆柱', en: 'A wide cylinder below, a narrow cylinder on top' },
        { de: 'Ein Kegelglas, das nach oben weiter wird', zh: '越往上越宽的圆锥形杯子', en: 'A cone glass that gets wider towards the top' }
      ],
      answer: 0,
      explain: { de: 'Steil heißt eng, flach heißt weit, gerade heißt gleich breit. Also zuerst eng, dann weit.', zh: '陡表示窄，平缓表示宽，直线表示宽度不变。所以先窄后宽。', en: 'Steep means narrow, flat means wide, straight means constant width. So narrow first, then wide.' }
    },
    {
      q: { de: 'Ein leerer Zylinder ist bei gleichmäßigem Zufluss nach 40 s bis 20 cm gefüllt. Wie hoch steht das Wasser nach 10 s?', zh: '一个空圆柱在均匀进水下 40 s 后水位达到 20 cm。10 s 时水位多高？', en: 'An empty cylinder with even inflow is filled to 20 cm after 40 s. How high is the water after 10 s?' },
      options: [
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '2 cm', zh: '2 cm', en: '2 cm' }
      ],
      answer: 0,
      explain: { de: '10 s sind ein Viertel von 40 s. Beim Zylinder ist h proportional zu t, also 20 cm : 4 = 5 cm.', zh: '10 s 是 40 s 的四分之一。圆柱中 h 与 t 成正比，所以 20 cm ÷ 4 = 5 cm。', en: '10 s is a quarter of 40 s. In a cylinder h is proportional to t, so 20 cm : 4 = 5 cm.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 20, note: 'cylinder full after 20 s, vessel height 20 cm' },
    { v: 10, calc: () => 20 * 0.5, note: 'cylinder 10 cm after 10 s' },
    { v: 2.1, calc: () => 20 * (0.23 ** 3 - 0.04 ** 3) / (3 * 0.38) / 0.1024, note: 'glass 10 cm' },
    { v: 12.7, calc: () => 20 * (0.42 ** 3 - 0.04 ** 3) / (3 * 0.38) / 0.1024, note: 'glass full' },
    { v: 8.4, calc: () => 20 * (0.42 ** 3 - 0.145 ** 3) / (3 * 0.55) / 0.1024, note: 'erl 10 cm' },
    { v: 9.3, calc: () => 20 * ((0.42 ** 3 - 0.09 ** 3) / (3 * 0.55) + 0.4 * 0.09 ** 2) / 0.1024, note: 'erl full' },
    { v: 9.4, calc: () => { let s = 0; for (let i = 0; i < 200; i++) { const h = (i + 0.5) / 400; s += Math.max(0.0036, 0.1296 - (h - 0.36) ** 2) / 400; } return 20 * s / 0.1024; }, note: 'bulb 10 cm' },
    { v: 12.6, calc: () => { let s = 0; for (let i = 0; i < 400; i++) { const h = (i + 0.5) / 400; s += (h < 0.7086 ? Math.max(0.0036, 0.1296 - (h - 0.36) ** 2) : 0.0081) / 400; } return 20 * s / 0.1024; }, note: 'bulb full' },
    { v: 15.6, calc: () => 20 * 0.5 * 0.4 ** 2 / 0.1024, note: 'step 10 cm' },
    { v: 18.8, calc: () => 20 * 0.5 * (0.4 ** 2 + 0.18 ** 2) / 0.1024, note: 'step full' },
    { v: 6.4, calc: () => 0.32 * 20, note: 'cylinder radius in cm' },
    { v: 128.7, calc: () => Math.PI * 6.4 ** 2, note: 'cylinder area; inflow per second' },
    { v: 1.8, calc: () => 0.09 * 20, note: 'bulb neck radius' },
    { v: 10.2, calc: () => Math.PI * 1.8 ** 2, note: 'neck area' },
    { v: 12.6, calc: () => (6.4 / 1.8) ** 2, note: 'rise per second in neck' },
    { v: 5, calc: () => 20 / 4, note: 'quiz 3' }
  ]
});
