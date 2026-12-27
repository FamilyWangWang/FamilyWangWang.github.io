/* A-D29 · Wissen: Die Ableitung des Sinus am Rad */
Lab.deep({
  id: 'A-D29',
  lead: {
    de: 'Ein Punkt läuft auf dem Rand eines Rades. Seine Höhe ist der Sinus, seine Steiggeschwindigkeit der Kosinus. So sieht man ohne lange Rechnung: (sin t)′ = cos t.',
    zh: '一个点沿轮边运动。它的高度是正弦，上升速度是余弦。不用长篇计算就能看出：(sin t)′ = cos t。',
    en: 'A point runs along the rim of a wheel. Its height is the sine, its rate of climb the cosine. So you can see without a long calculation: (sin t)′ = cos t.'
  },
  seen: {
    de: 'Du hast ein Rad mit dem Radius 1 gedreht. Ein roter Punkt lief mit, der goldene Stab zeigte seine Höhe sin t. Der blaue Pfeil gab die Bewegungsrichtung an. Er stand immer senkrecht auf der Speiche und war immer gleich lang.\n\nDann hast du den **senkrechten Anteil des Pfeils** eingeschaltet:\n\n<table><tr><th>Winkel</th><th>t</th><th>Höhe</th><th>senkrechter Anteil</th></tr><tr><td>0°</td><td>0</td><td>0,000</td><td>1,000</td></tr><tr><td>60°</td><td>1,047</td><td>0,866</td><td>0,500</td></tr><tr><td>90°</td><td>1,571</td><td>1,000</td><td>0,000</td></tr><tr><td>150°</td><td>2,618</td><td>0,500</td><td>−0,866</td></tr><tr><td>180°</td><td>3,142</td><td>0,000</td><td>−1,000</td></tr></table>\n\nAm schnellsten steigt der Punkt ganz rechts, obwohl er dort noch gar nicht hoch ist. Ganz oben steigt er nicht mehr. Links sinkt er, und der Anteil ist negativ.\n\nIm Diagramm entstand aus den Höhen der goldene Sinusgraph und aus den senkrechten Anteilen der grüne Kosinusgraph.',
    zh: '你转动了一个半径为 1 的轮子。红点跟着转，金色的杆表示它的高度 sin t。蓝色箭头表示运动方向，它始终与辐条垂直，长度始终不变。\n\n然后你打开了**箭头的竖直分量**：\n\n<table><tr><th>角</th><th>t</th><th>高度</th><th>竖直分量</th></tr><tr><td>0°</td><td>0</td><td>0.000</td><td>1.000</td></tr><tr><td>60°</td><td>1.047</td><td>0.866</td><td>0.500</td></tr><tr><td>90°</td><td>1.571</td><td>1.000</td><td>0.000</td></tr><tr><td>150°</td><td>2.618</td><td>0.500</td><td>−0.866</td></tr><tr><td>180°</td><td>3.142</td><td>0.000</td><td>−1.000</td></tr></table>\n\n红点在最右边上升得最快，虽然那时它还一点儿也不高。到了最高处，它不再上升。到了左边它下降，分量为负。\n\n图表中，高度画出了金色的正弦图像，竖直分量画出了绿色的余弦图像。',
    en: 'You turned a wheel with radius 1. A red point ran along with it, and the golden rod showed its height sin t. The blue arrow gave the direction of motion. It was always perpendicular to the spoke and always the same length.\n\nThen you switched on the **vertical part of the arrow**:\n\n<table><tr><th>angle</th><th>t</th><th>height</th><th>vertical part</th></tr><tr><td>0°</td><td>0</td><td>0.000</td><td>1.000</td></tr><tr><td>60°</td><td>1.047</td><td>0.866</td><td>0.500</td></tr><tr><td>90°</td><td>1.571</td><td>1.000</td><td>0.000</td></tr><tr><td>150°</td><td>2.618</td><td>0.500</td><td>−0.866</td></tr><tr><td>180°</td><td>3.142</td><td>0.000</td><td>−1.000</td></tr></table>\n\nThe point rises fastest on the far right, although it is not high at all there. At the very top it no longer rises. On the left it sinks, and the part is negative.\n\nIn the chart the heights drew the golden sine graph and the vertical parts the green cosine graph.'
  },
  why: {
    de: '**Warum hat der Pfeil die Länge 1?** Im Bogenmaß ist der Winkel die Bogenlänge auf dem Einheitskreis. Wächst t um h, legt der Punkt auf dem Rand genau den Weg h zurück. Für sehr kleines h ist dieses Bogenstück fast gerade. Weg durch h ergibt 1.\n\n**Warum steht er senkrecht auf der Speiche?** Eine [[tangente]] an einen Kreis steht immer senkrecht auf dem Radius zum Berührpunkt.\n\n**Woher kommt der Kosinus?** Die Speiche bildet mit der Waagerechten den Winkel t. Dreht man alles um 90°, wird aus der Speiche der Pfeil und aus der Waagerechten die Senkrechte. Also bildet der Pfeil mit der Senkrechten ebenfalls den Winkel t. In dem rechtwinkligen Dreieck aus Pfeil (Hypotenuse 1), senkrechtem und waagerechtem Anteil ist die Ankathete von t gerade der senkrechte Anteil: cos t. Die Gegenkathete ist sin t. Sie zeigt nach links, deshalb steht bei der Ableitung des Kosinus das Minuszeichen.\n\n**Was hat das mit der Steigung zu tun?** Die [[ableitung]] fragt, um wie viel sich die Höhe ändert, wenn t ein wenig wächst. Genau das misst der senkrechte Anteil.\n\n**Ein Vergleich:** In einem Riesenrad merkst du es selbst. Auf halber Höhe geht es am schnellsten aufwärts oder abwärts. Ganz oben schwebt die Gondel für einen Augenblick nur zur Seite.\n\nLeitet man viermal ab, ist man wieder beim Sinus: Vier Vierteldrehungen sind eine ganze Drehung.\n\n**Stimmt das auch in Zahlen?** Nimm t = 0 und einen kleinen Winkel h = 0,1. Dann ist sin 0,1 ≈ 0,0998. Geteilt durch 0,1 ergibt das 0,998, also fast genau cos 0 = 1. Ganz nah an der Null sind Winkel im Bogenmaß und Sinus kaum zu unterscheiden: Der Bogen und die Höhe sind dort fast gleich lang.\n\n**Die Graphen lesen:** Lege den Sinusgraphen und den Kosinusgraphen übereinander. Wo der Sinus steigt, liegt der Kosinus über der Achse. Wo der Sinus einen Gipfel oder ein Tal hat, geht der Kosinus durch null. Wo der Sinus am steilsten fällt, bei 180°, hat der Kosinus sein Tal. Dieselbe Beziehung hast du bei der Achterbahn zwischen f und f′ gesehen.\n\nMit dieser Beziehung kannst du den Kosinus skizzieren, ohne einen einzigen Wert auszurechnen.',
    zh: '**为什么箭头长度是 1？** 在弧度制下，角就是单位圆上的弧长。t 增加 h，红点沿轮边走过的路程正好是 h。h 很小时，这段弧几乎是直的。路程除以 h 得 1。\n\n**为什么它垂直于辐条？** 圆的[[tangente]]总是垂直于过切点的半径。\n\n**余弦从哪里来？** 辐条与水平方向的夹角是 t。把整个图形转 90°，辐条就变成箭头，水平方向就变成竖直方向。所以箭头与竖直方向的夹角也是 t。箭头（斜边为 1）、竖直分量和水平分量构成一个直角三角形，角 t 的邻边正是竖直分量：cos t。对边是 sin t，它指向左边，所以余弦的导数带负号。\n\n**这和斜率有什么关系？** [[ableitung]]问的是：t 增加一点点时，高度变化多少。竖直分量量的正是这个。\n\n**打个比方：** 坐摩天轮时你自己就能感觉到。在一半高度处，上升或下降得最快。到了最高处，座舱有一瞬间只是横着移动。\n\n求四次导又回到正弦：四个四分之一圈就是一整圈。\n\n**用数字验证也对吗？** 取 t = 0 和一个小角 h = 0.1。sin 0.1 ≈ 0.0998，除以 0.1 得 0.998，几乎就是 cos 0 = 1。在零附近，弧度角和正弦几乎分不出来：弧长和高度在那里几乎一样长。\n\n**读图像：** 把正弦图像和余弦图像叠在一起。正弦上升的地方，余弦在轴的上方。正弦在山顶或谷底的地方，余弦穿过零。正弦下降最陡的地方，也就是 180° 处，余弦在谷底。在过山车那一课里，你在 f 和 f′ 之间见过同样的关系。\n\n利用这个关系，你不用算任何一个值就能画出余弦的草图。',
    en: '**Why does the arrow have length 1?** In radians the angle is the arc length on the unit circle. If t grows by h, the point covers exactly the distance h along the rim. For very small h this piece of arc is almost straight. Distance divided by h gives 1.\n\n**Why is it perpendicular to the spoke?** A [[tangente]] to a circle is always perpendicular to the radius at the point of contact.\n\n**Where does the cosine come from?** The spoke makes the angle t with the horizontal. Turn everything by 90°, and the spoke becomes the arrow and the horizontal becomes the vertical. So the arrow also makes the angle t with the vertical. In the right-angled triangle made of the arrow (hypotenuse 1), the vertical and the horizontal part, the side adjacent to t is the vertical part: cos t. The opposite side is sin t. It points to the left, and that is why the derivative of the cosine has a minus sign.\n\n**What does this have to do with slope?** The [[ableitung]] asks by how much the height changes when t grows a little. That is exactly what the vertical part measures.\n\n**A comparison:** on a Ferris wheel you can feel it yourself. At half height you go up or down fastest. At the very top the cabin only drifts sideways for a moment.\n\nDifferentiate four times and you are back at the sine: four quarter turns are one full turn.\n\n**Is this right in numbers too?** Take t = 0 and a small angle h = 0.1. Then sin 0.1 ≈ 0.0998. Divided by 0.1 this gives 0.998, almost exactly cos 0 = 1. Very close to zero, the angle in radians and the sine can hardly be told apart: arc and height are almost equally long there.\n\n**Reading the graphs:** lay the sine graph and the cosine graph on top of each other. Where the sine rises, the cosine is above the axis. Where the sine has a top or a valley, the cosine passes through zero. Where the sine falls most steeply, at 180°, the cosine has its valley. You saw the same relation between f and f′ on the roller coaster.\n\nWith this relation you can sketch the cosine without working out a single value.'
  },
  formula: {
    intro: { de: 'Für Winkel im Bogenmaß gilt:', zh: '角用弧度表示时：', en: 'For angles in radians:' },
    eq: '(sin t)′ = cos t    (cos t)′ = −sin t    (a · sin(b·t))′ = a · b · cos(b·t)',
    read: {
      de: 'Die Ableitung des Sinus ist der Kosinus, die des Kosinus ist minus Sinus.',
      zh: '正弦的导数是余弦，余弦的导数是负的正弦。',
      en: 'The derivative of the sine is the cosine, that of the cosine is minus the sine.'
    },
    symbols: [
      ['t', { de: 'Drehwinkel im Bogenmaß: 180° entsprechen π', zh: '转过的角，用弧度表示：180° 对应 π', en: 'angle turned in radians: 180° corresponds to π' }],
      ['a', { de: 'Amplitude, zum Beispiel der Radius', zh: '振幅，例如半径', en: 'amplitude, for example the radius' }],
      ['b', { de: 'Drehgeschwindigkeit, Winkel pro Zeit', zh: '转动快慢，单位时间转过的角', en: 'speed of rotation, angle per time' }]
    ],
    example: {
      de: 'Ein Riesenrad hat den Radius 20 m und braucht 5 Minuten für eine Umdrehung. Die Höhe über der Achse ist h(t) = 20 · sin(b · t).\n\n1. b = 2π / 300 s ≈ 0,02094 pro Sekunde.\n\n2. Ableiten: h′(t) = 20 · 0,02094 · cos(b · t).\n\n3. Am schnellsten geht es, wenn der Kosinus 1 ist, also auf Höhe der Achse: h′ = 20 · 0,02094 ≈ **0,42 m/s**.\n\n4. Ganz oben ist der Kosinus 0: Die Gondel steigt dort nicht.',
      zh: '一个摩天轮半径 20 m，转一圈要 5 分钟。相对于轴的高度是 h(t) = 20 · sin(b · t)。\n\n1. b = 2π / 300 s ≈ 0.02094 每秒。\n\n2. 求导：h′(t) = 20 · 0.02094 · cos(b · t)。\n\n3. 余弦等于 1 时，也就是与轴等高时，升得最快：h′ = 20 · 0.02094 ≈ **0.42 m/s**。\n\n4. 在最高处余弦是 0：座舱在那里不再上升。',
      en: 'A Ferris wheel has a radius of 20 m and takes 5 minutes for one turn. The height above the axle is h(t) = 20 · sin(b · t).\n\n1. b = 2π / 300 s ≈ 0.02094 per second.\n\n2. Differentiate: h′(t) = 20 · 0.02094 · cos(b · t).\n\n3. It is fastest when the cosine is 1, that is at the height of the axle: h′ = 20 · 0.02094 ≈ **0.42 m/s**.\n\n4. At the very top the cosine is 0: the cabin does not rise there.'
    },
    deeper: {
      de: 'Leitet man sin t zweimal ab, erhält man −sin t. Die zweite Ableitung ist also immer das Negative der Funktion selbst. In der Physik bedeutet das: Die Beschleunigung zeigt stets zur Mitte zurück, und zwar umso stärker, je weiter man weg ist. Genau das tut eine Feder. Deshalb beschreiben Sinus und Kosinus Schwingungen.\n\nMit der Kettenregel wird aus sin(b · t) zweimal abgeleitet −b² · sin(b · t). Je schneller die Schwingung, desto größer die Beschleunigung.',
      zh: 'sin t 求两次导得到 −sin t，所以二阶导数总是函数本身的相反数。在物理中这意味着：加速度总是指回中间，离得越远就越大。弹簧正是这样。所以正弦和余弦能描述振动。\n\n用链式法则，sin(b · t) 求两次导得到 −b² · sin(b · t)。振动越快，加速度越大。',
      en: 'Differentiate sin t twice and you get −sin t. So the second derivative is always the negative of the function itself. In physics this means: the acceleration always points back to the middle, and the further away you are, the stronger it is. That is exactly what a spring does. This is why sine and cosine describe oscillations.\n\nWith the chain rule, sin(b · t) differentiated twice becomes −b² · sin(b · t). The faster the oscillation, the greater the acceleration.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wo der Punkt am höchsten ist, steigt er am schnellsten.“', zh: '“红点最高的地方上升得最快。”', en: '"Where the point is highest, it rises fastest."' },
      fix: {
        de: 'Höhe und Steiggeschwindigkeit sind verschiedene Dinge. Ganz oben ist die Höhe 1, die Steiggeschwindigkeit aber 0.',
        zh: '高度和上升速度是两回事。在最高处高度是 1，上升速度却是 0。',
        en: 'Height and rate of climb are different things. At the very top the height is 1, but the rate of climb is 0.'
      }
    },
    {
      claim: { de: '„(cos t)′ = sin t.“', zh: '“(cos t)′ = sin t。”', en: '"(cos t)′ = sin t."' },
      fix: {
        de: 'Kurz nach t = 0 bewegt sich der Punkt nach links, cos t nimmt ab. Die Ableitung muss negativ sein: −sin t.',
        zh: '刚过 t = 0，红点向左运动，cos t 减小。所以导数必须是负的：−sin t。',
        en: 'Shortly after t = 0 the point moves to the left, cos t decreases. The derivative must be negative: −sin t.'
      }
    },
    {
      claim: { de: '„Das gilt auch, wenn der Taschenrechner auf Grad steht.“', zh: '“计算器用角度制时也成立。”', en: '"This also holds when the calculator is set to degrees."' },
      fix: {
        de: 'In Grad käme überall der Faktor π/180 dazu. Zum Ableiten stellt man auf Bogenmaß (RAD) um.',
        zh: '用度的话，处处都要乘 π/180。求导时要把计算器调到弧度（RAD）。',
        en: 'In degrees the factor π/180 would appear everywhere. For derivatives you switch to radians (RAD).'
      }
    },
    {
      claim: {
        de: '„Der Pfeil wird oben kürzer, weil der Punkt dort langsamer läuft.“',
        zh: '“箭头在上面变短，因为红点在那里走得慢。”',
        en: '"The arrow gets shorter at the top because the point runs more slowly there."'
      },
      fix: {
        de: 'Der blaue Pfeil ist überall gleich lang, das Rad dreht sich gleichmäßig. Nur sein senkrechter Anteil ändert sich.',
        zh: '蓝色箭头处处一样长，轮子是匀速转动的。变化的只是它的竖直分量。',
        en: 'The blue arrow has the same length everywhere, the wheel turns evenly. Only its vertical part changes.'
      }
    }
  ],
  life: {
    de: 'Alles, was gleichmäßig schwingt, folgt diesem Muster: eine Schaukel mit kleinem Ausschlag, eine Gitarrensaite, die Spannung in der Steckdose. In der Mitte ist die Bewegung am schnellsten, am Rand steht sie kurz still.\n\nAuch die Tageslänge schwankt im Lauf des Jahres etwa wie ein Sinus. Um den 20. März und den 23. September ändert sie sich am schnellsten, in Deutschland um ungefähr 4 Minuten pro Tag. Um die Sonnenwenden im Juni und Dezember merkt man tagelang fast nichts davon.\n\nBeim Pendel einer alten Uhr ist es ebenso. Fotografierst du es zu zufälligen Zeitpunkten, findest du es häufiger nahe am Rand als in der Mitte, denn durch die Mitte saust es schnell hindurch.\n\nIn der nächsten Lektion, **Die e-Funktion und ihre Rampe**, triffst du eine Funktion, die beim Ableiten sogar ganz gleich bleibt.',
    zh: '一切均匀的振动都遵循这个规律：摆幅很小的秋千、吉他弦、插座里的电压。在中间运动最快，在两端会停一瞬间。\n\n一年里白昼的长短也大致像正弦那样变化。三月 20 日和九月 23 日前后变化最快，在德国每天大约差 4 分钟。而在六月和十二月的至日前后，一连好几天几乎感觉不到变化。\n\n老式钟表的摆也一样。如果随机地给它拍照，你会发现它更多地出现在两端附近，而不是中间，因为它飞快地掠过中间。\n\n下一课**e 指数函数和它的坡道**中，你会遇到一个求导后完全不变的函数。',
    en: 'Everything that oscillates evenly follows this pattern: a swing with a small amplitude, a guitar string, the voltage in a wall socket. In the middle the motion is fastest, at the ends it stops for a moment.\n\nThe length of the day also varies over the year roughly like a sine. Around 20 March and 23 September it changes fastest, in Germany by about 4 minutes a day. Around the solstices in June and December you hardly notice any change for days.\n\nIt is the same with the pendulum of an old clock. If you photograph it at random moments, you find it near the ends more often than in the middle, because it rushes through the middle.\n\nIn the next lesson, **The exponential function and its ramp**, you will meet a function that does not change at all when you differentiate it.'
  },
  quiz: [
    {
      q: { de: 'Welche Funktion ergibt zweimal abgeleitet −sin x?', zh: '哪个函数求两次导得到 −sin x？', en: 'Which function gives −sin x when differentiated twice?' },
      options: [{ de: 'sin x', zh: 'sin x', en: 'sin x' }, { de: 'cos x', zh: 'cos x', en: 'cos x' }, { de: '−sin x', zh: '−sin x', en: '−sin x' }],
      answer: 0,
      explain: { de: 'sin → cos → −sin.', zh: 'sin → cos → −sin.', en: 'sin → cos → −sin.' }
    },
    {
      q: {
        de: 'An welcher Stelle zwischen 0 und 2π ist die Tangente an sin x waagerecht?',
        zh: '在 0 和 2π 之间，sin x 的切线在哪里是水平的？',
        en: 'Where between 0 and 2π is the tangent to sin x horizontal?'
      },
      options: [
        { de: 'bei π/2 und 3π/2', zh: '在 π/2 和 3π/2 处', en: 'at π/2 and 3π/2' },
        { de: 'nur bei π', zh: '只在 π 处', en: 'only at π' },
        { de: 'bei 0 und π', zh: '在 0 和 π 处', en: 'at 0 and π' }
      ],
      answer: 0,
      explain: {
        de: 'Dort ist cos x = 0. Der Punkt ist ganz oben oder ganz unten.',
        zh: '那里 cos x = 0，红点在最高处或最低处。',
        en: 'There cos x = 0. The point is at the very top or the very bottom.'
      }
    },
    {
      q: {
        de: 'Das Rad dreht sich doppelt so schnell. Wie ändert sich die größte Steiggeschwindigkeit des Punktes?',
        zh: '轮子转得快一倍。红点的最大上升速度怎样变化？',
        en: 'The wheel turns twice as fast. How does the greatest rate of climb of the point change?'
      },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '变成两倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie vervierfacht sich.', zh: '变成四倍。', en: 'It becomes four times as large.' }
      ],
      answer: 0,
      explain: {
        de: 'Aus sin(2t) wird 2 · cos(2t): Der größte Wert ist 2 statt 1.',
        zh: 'sin(2t) 的导数是 2 · cos(2t)：最大值是 2，而不是 1。',
        en: 'sin(2t) becomes 2 · cos(2t): the largest value is 2 instead of 1.'
      }
    }
  ],
  ledger: [
    { v: 1.047, calc: () => Math.PI / 3, note: 't' },
    { v: 0.866, calc: () => Math.sin(Math.PI / 3), note: 'sin 60' },
    { v: 1.571, calc: () => Math.PI / 2, note: 't' },
    { v: 2.618, calc: () => Math.PI * 5 / 6, note: 't' },
    { v: -0.866, calc: () => Math.cos(Math.PI * 5 / 6), note: 'cos 150' },
    { v: 3.142, calc: () => Math.PI, note: 't' },
    { v: 0.5, calc: () => Math.cos(Math.PI / 3), note: 'cos 60' },
    { v: 0.02094, calc: () => 2 * Math.PI / 300, note: 'b' },
    { v: 0.42, calc: () => 20 * 2 * Math.PI / 300, note: 'h\'' },
    { v: 300, calc: () => 5 * 60, note: 's' }
  ]
});
