/* F-C03 · Wissen: Federschwingung als Funktion / 弹簧振动的函数 / A spring oscillation as a function */
Lab.deep({
  id: 'F-C03',
  lead: {
    de: 'Ein Gewicht an einer Feder schwingt auf und ab. Seine Auslenkung y hängt von der Zeit t ab, und der Graph dieser Funktion ist eine Welle: **y(t) = −A · cos(360° · t / T)**. Die [[amplitude]] A bestimmt die Höhe der Welle, die [[periode]] T ihre Länge – und T hängt von der Masse und der Feder ab, aber nicht von A.',
    zh: '挂在弹簧上的重物上下振动。它的位移 y 随时间 t 变化，这个函数的图像是一条波浪线：**y(t) = −A · cos(360° · t / T)**。[[amplitude]] A 决定波的高度，[[periode]] T 决定波的长度——T 与质量和弹簧有关，但与 A 无关。',
    en: 'A weight on a spring swings up and down. Its displacement y depends on the time t, and the graph of this function is a wave: **y(t) = −A · cos(360° · t / T)**. The [[amplitude]] A sets the height of the wave, the [[periode]] T its length – and T depends on the mass and the spring, but not on A.'
  },
  seen: {
    de: `Du hast das Gewicht (100 g) um **A = 2 cm** nach unten gezogen und mit „▶ Loslassen“ losgelassen. Am Gewicht sitzt ein Stift, und dahinter läuft ein Papierstreifen gleichmäßig nach links. Weil das Papier gleichmäßig läuft, wird aus „weiter rechts im Bild“ einfach „später in der Zeit“. So entsteht ein Graph: waagerecht die Zeit t in Sekunden, senkrecht die Auslenkung y in Zentimetern. y = 0 ist die Ruhelage, also die Stelle, an der das Gewicht still hängen würde.

Die Kurve beginnt ganz unten bei y = −2 cm. Nach 6 s war der Lauf zu Ende, die Anzeige nannte die Periodendauer **T = 1,00 s**, und eine rote Strecke markierte sie von einem tiefsten Punkt zum nächsten. In 6 s gab es also sechs ganze Schwingungen.

Dann hast du eine andere Auslenkung A ausprobiert. Die alte Kurve blieb gestrichelt stehen: Die neue war höher oder flacher, aber gleich breit. Zum Schluss hast du die Masse geändert. Für die drei Massen gilt:

<table><tr><th>Masse m</th><th>Periodendauer T</th><th>Schwingungen in 6 s</th></tr><tr><td>100 g</td><td>1,00 s</td><td>6</td></tr><tr><td>200 g</td><td>1,41 s</td><td>etwa 4,2</td></tr><tr><td>400 g</td><td>2,00 s</td><td>3</td></tr></table>`,
    zh: `你把重物（100 g）向下拉了 **A = 2 cm**，然后按“▶ 松手”放开。重物上装着一支笔，后面的纸带匀速向左移动。因为纸带走得均匀，图上“更靠右”就表示“时间更晚”。这样就得到一张图像：横轴是时间 t（秒），纵轴是位移 y（厘米）。y = 0 是平衡位置，也就是重物静止悬挂时所在的地方。

曲线从最低点 y = −2 cm 开始。6 s 后这次运动结束，读数给出周期 **T = 1.00 s**，一条红色线段从一个最低点到下一个最低点把它标了出来。所以 6 s 内有六次完整的振动。

接着你换了另一个振幅 A。旧曲线以虚线保留下来：新曲线更高或更矮，但宽度一样。最后你改变了质量。三种质量的结果是：

<table><tr><th>质量 m</th><th>周期 T</th><th>6 s 内的振动次数</th></tr><tr><td>100 g</td><td>1.00 s</td><td>6</td></tr><tr><td>200 g</td><td>1.41 s</td><td>约 4.2</td></tr><tr><td>400 g</td><td>2.00 s</td><td>3</td></tr></table>`,
    en: `You pulled the weight (100 g) down by **A = 2 cm** and released it with "▶ Let go". A pen sits on the weight, and behind it a paper strip runs steadily to the left. Because the paper runs steadily, "further right in the picture" simply means "later in time". This gives a graph: across, the time t in seconds; up, the displacement y in centimetres. y = 0 is the rest position, the place where the weight would hang still.

The curve starts at the very bottom, at y = −2 cm. After 6 s the run was over, the readout gave the period **T = 1.00 s**, and a red line marked it from one lowest point to the next. So there were six complete swings in 6 s.

Then you tried another amplitude A. The old curve stayed as a dashed line: the new one was taller or flatter, but just as wide. Finally you changed the mass. For the three masses:

<table><tr><th>mass m</th><th>period T</th><th>swings in 6 s</th></tr><tr><td>100 g</td><td>1.00 s</td><td>6</td></tr><tr><td>200 g</td><td>1.41 s</td><td>about 4.2</td></tr><tr><td>400 g</td><td>2.00 s</td><td>3</td></tr></table>`
  },
  why: {
    de: `**Warum ein Kosinus mit Minus?** Gehe eine Periode in vier gleichen Schritten durch. Am Anfang ist das Gewicht ganz unten (−A). Nach T/4 geht es durch die Ruhelage (0), nach T/2 ist es ganz oben (A), nach 3T/4 wieder in der Mitte (0) und nach T wieder unten (−A). Der [[kosinus]] bei 0°, 90°, 180°, 270°, 360° ist 1, 0, −1, 0, 1. Mit dem Faktor −A wird daraus genau −A, 0, A, 0, −A. Der Bruch t / T sagt, welcher Teil der Periode vorbei ist, und mal 360° wird daraus der Winkel. Wie beim Riesenrad entspricht eine volle Periode einer vollen Umdrehung.

Dass die Werte auch **dazwischen** genau auf der Kosinuskurve liegen, zeigt das Modell im Versuch. Den Beweis dafür liefert erst die Mathematik der Oberstufe.

**Warum ändert A die Periode nicht?** Bei dieser Feder ist die rückziehende Kraft proportional zur Auslenkung: doppelt so weit weg, doppelt so starke Kraft. Stell dir zwei gleiche Federn mit gleichen Gewichten vor, eine um 2 cm gezogen, eine um 4 cm. Die zweite spürt am Anfang die doppelte Kraft und wird doppelt so stark beschleunigt. Darum ist sie kurz danach doppelt so schnell und doppelt so weit gelaufen wie die erste. Ihre Auslenkung ist dann immer noch doppelt so groß, also auch die Kraft. So geht es immer weiter: Die zweite Bewegung ist die erste, **in y-Richtung mit 2 gestreckt**. Beide sind zur selben Zeit unten, in der Mitte und oben.

**Warum ergibt die vierfache Masse die doppelte Periode?** Bei gleicher Auslenkung zieht die Feder gleich stark. Dieselbe Kraft beschleunigt die vierfache Masse nur ein Viertel so stark. Lass nun die Bewegung der kleinen Masse in **halbem Tempo** ablaufen, wie in Zeitlupe. Die Geschwindigkeiten halbieren sich, und jede Änderung der Geschwindigkeit dauert außerdem doppelt so lange: Die Beschleunigung ist also nur noch ein Viertel. Genau das braucht die große Masse. Sie durchläuft dieselben Stellen in der doppelten Zeit. Der Graph wird **in t-Richtung mit 2 gestreckt**.`,
    zh: `**为什么是带负号的余弦？** 把一个周期分成四个相等的步骤来看。开始时重物在最低点（−A）。经过 T/4 它通过平衡位置（0），经过 T/2 到达最高点（A），经过 3T/4 又回到中间（0），经过 T 又回到最低点（−A）。[[kosinus]]在 0°、90°、180°、270°、360° 处的值是 1、0、−1、0、1。乘上因子 −A，就正好得到 −A、0、A、0、−A。分数 t / T 表示一个周期已经过去了几分之几，再乘 360° 就变成角度。和摩天轮一样，一个完整的周期对应转一整圈。

这些值在**中间时刻**也正好落在余弦曲线上，这是实验中的模型展示给你的。它的证明要到高中阶段的数学才能完成。

**为什么 A 不改变周期？** 这种弹簧把重物拉回的力与位移成正比：离得远一倍，力就大一倍。设想两根相同的弹簧挂着相同的重物，一个拉开 2 cm，另一个拉开 4 cm。第二个一开始受到两倍的力，加速度也是两倍。所以稍后它的速度是第一个的两倍，走过的路程也是两倍。这时它的位移仍是两倍，力也仍是两倍。这样一直继续下去：第二个运动就是第一个运动**在 y 方向放大 2 倍**。两者同时到达最低点、中间和最高点。

**为什么质量变成四倍，周期变成两倍？** 位移相同时，弹簧的拉力也相同。同样的力作用在四倍的质量上，加速度只有四分之一。现在让小质量的运动以**一半的速度**播放，像慢镜头一样。速度减半了，而且速度的每一次变化还要花两倍的时间：所以加速度只剩四分之一。这正是大质量需要的。它用两倍的时间经过同样的位置。图像**在 t 方向拉伸 2 倍**。`,
    en: `**Why a cosine with a minus sign?** Go through one period in four equal steps. At the start the weight is at the very bottom (−A). After T/4 it passes the rest position (0), after T/2 it is at the top (A), after 3T/4 in the middle again (0), and after T at the bottom again (−A). The [[kosinus]] at 0°, 90°, 180°, 270°, 360° is 1, 0, −1, 0, 1. With the factor −A this becomes exactly −A, 0, A, 0, −A. The fraction t / T says what part of the period has passed, and times 360° it becomes the angle. As with the Ferris wheel, one full period matches one full turn.

That the values **in between** also lie exactly on the cosine curve is what the model in the experiment shows you. The proof needs the maths of the upper school.

**Why does A not change the period?** For this spring the force pulling back is proportional to the displacement: twice as far away, twice the force. Picture two identical springs with identical weights, one pulled by 2 cm, one by 4 cm. The second one feels twice the force at the start and is accelerated twice as strongly. So a moment later it is twice as fast and has travelled twice as far as the first. Its displacement is then still twice as large, and so is the force. This goes on and on: the second motion is the first one **stretched by 2 in the y direction**. Both are at the bottom, in the middle and at the top at the same times.

**Why does four times the mass give twice the period?** At the same displacement the spring pulls equally hard. The same force accelerates four times the mass only a quarter as much. Now play the motion of the small mass at **half speed**, as in slow motion. The speeds are halved, and every change of speed also takes twice as long: so the acceleration is only a quarter. That is exactly what the large mass needs. It passes through the same places in twice the time. The graph is **stretched by 2 in the t direction**.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln beschreiben die Schwingung: eine für den Ort zu jeder Zeit und eine für die Periodendauer an der Feder aus diesem Versuch.',
      zh: '两个公式描述这个振动：一个给出任意时刻的位置，另一个给出本实验中这根弹簧的周期。',
      en: 'Two formulas describe the oscillation: one for the position at any time and one for the period with the spring of this experiment.'
    },
    eq: {
      de: 'y(t) = −A · cos(360° · t / T)    T = 1 s · √(m / 100 g)',
      zh: 'y(t) = −A · cos(360° · t / T)    T = 1 s · √(m / 100 g)',
      en: 'y(t) = −A · cos(360° · t / T)    T = 1 s · √(m / 100 g)'
    },
    read: {
      de: 'y von t gleich minus A mal Kosinus von 360 Grad mal t durch T. T gleich 1 Sekunde mal Wurzel aus m durch 100 Gramm.',
      zh: 'y(t) 等于负 A 乘以余弦（360 度乘以 t 除以 T）。T 等于 1 秒乘以根号下（m 除以 100 克）。',
      en: 'y of t equals minus A times the cosine of 360 degrees times t over T. T equals 1 second times the square root of m over 100 grams.'
    },
    symbols: [
      ['y', { de: 'Auslenkung aus der Ruhelage in cm (nach oben positiv)', zh: '偏离平衡位置的位移，单位 cm（向上为正）', en: 'displacement from the rest position in cm (upwards positive)' }],
      ['t', { de: 'Zeit seit dem Loslassen in s', zh: '松手后经过的时间，单位 s', en: 'time since letting go in s' }],
      ['A', { de: 'Amplitude in cm: größter Abstand von der Ruhelage', zh: '振幅，单位 cm：离平衡位置的最大距离', en: 'amplitude in cm: largest distance from the rest position' }],
      ['T', { de: 'Periodendauer in s: Zeit für eine ganze Schwingung', zh: '周期，单位 s：完成一次全振动的时间', en: 'period in s: time for one complete swing' }],
      ['m', { de: 'angehängte Masse in g', zh: '所挂的质量，单位 g', en: 'mass hung on the spring in g' }]
    ],
    example: {
      de: `400 g und A = 3 cm: T = 1 s · √4 = **2 s**. Wo ist das Gewicht nach 2/3 s? Der Winkel ist 360° · (2/3) / 2 = 120°. Mit cos 120° = −0,5 folgt y = −3 cm · (−0,5) = **1,5 cm**. Es ist also schon über der Ruhelage.

200 g: T = 1 s · √2 ≈ **1,41 s**. In 6 s sind das 6 s : (√2 s) ≈ 4,2 Schwingungen.`,
      zh: `400 g、A = 3 cm：T = 1 s · √4 = **2 s**。2/3 s 后重物在哪里？角度是 360° · (2/3) / 2 = 120°。由 cos 120° = −0.5 得 y = −3 cm · (−0.5) = **1.5 cm**。也就是说它已经在平衡位置上方了。

200 g：T = 1 s · √2 ≈ **1.41 s**。6 s 内就是 6 s ÷ (√2 s) ≈ 4.2 次振动。`,
      en: `400 g and A = 3 cm: T = 1 s · √4 = **2 s**. Where is the weight after 2/3 s? The angle is 360° · (2/3) / 2 = 120°. With cos 120° = −0.5 we get y = −3 cm · (−0.5) = **1.5 cm**. So it is already above the rest position.

200 g: T = 1 s · √2 ≈ **1.41 s**. In 6 s that is 6 s / (√2 s) ≈ 4.2 swings.`
    },
    deeper: {
      de: 'Man kann dieselbe Kurve auch mit dem [[sinus]] schreiben: y(t) = A · sin(360° · t / T − 90°). Der Sinus wird dabei um eine Viertelperiode nach rechts verschoben. Allgemein gilt für eine Feder T = 2π · √(m / D). D ist die [[federkonstante]]: Je härter die Feder, desto größer D und desto kürzer T. Weil D in einer Wurzel im Nenner steht, halbiert eine viermal so harte Feder die Periodendauer.',
      zh: '同一条曲线也可以用[[sinus]]来写：y(t) = A · sin(360° · t / T − 90°)，也就是把正弦向右平移四分之一周期。对弹簧一般有 T = 2π · √(m / D)。D 是[[federkonstante]]：弹簧越硬，D 越大，T 越短。由于 D 在根号内的分母上，硬四倍的弹簧会使周期减半。',
      en: 'The same curve can also be written with the [[sinus]]: y(t) = A · sin(360° · t / T − 90°). This shifts the sine a quarter period to the right. In general, for a spring T = 2π · √(m / D). D is the [[federkonstante]]: the stiffer the spring, the larger D and the shorter T. Because D is in the denominator under a root, a spring four times as stiff halves the period.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wer weiter zieht, verlängert die Periode, weil der Weg länger ist.“', zh: '“拉得越远，路程越长，所以周期越长。”', en: '"Pulling further makes the period longer, because the way is longer."' },
      fix: {
        de: 'Der Weg wird länger, aber das Gewicht ist auch im gleichen Verhältnis schneller, weil die Feder stärker zieht. A streckt den Graphen nur in y-Richtung; T bleibt gleich.',
        zh: '路程确实变长了，但由于弹簧拉得更用力，重物也按同样的比例变快。A 只在 y 方向拉伸图像；T 不变。',
        en: 'The way gets longer, but the weight is also faster in the same ratio, because the spring pulls harder. A only stretches the graph in the y direction; T stays the same.'
      }
    },
    {
      claim: { de: '„Vierfache Masse, also vierfache Periode.“', zh: '“质量变成四倍，周期就变成四倍。”', en: '"Four times the mass, so four times the period."' },
      fix: {
        de: 'T ist nicht proportional zu m, sondern zu √m. Vierfache Masse gibt √4 = 2-fache Periode: 100 g → 1 s, 400 g → 2 s. Für die vierfache Periode braucht man die 16-fache Masse.',
        zh: 'T 不是与 m 成正比，而是与 √m 成正比。质量四倍，周期是 √4 = 2 倍：100 g → 1 s，400 g → 2 s。要得到四倍的周期，需要 16 倍的质量。',
        en: 'T is not proportional to m but to √m. Four times the mass gives √4 = 2 times the period: 100 g → 1 s, 400 g → 2 s. For four times the period you need 16 times the mass.'
      }
    },
    {
      claim: { de: '„Die Wellenlinie ist der Weg, den das Gewicht durch den Raum nimmt.“', zh: '“波浪线就是重物在空间中走过的路线。”', en: '"The wavy line is the path the weight takes through space."' },
      fix: {
        de: 'Das Gewicht bewegt sich nur auf und ab. Die Welle entsteht, weil das Papier darunter wegläuft. Die waagerechte Richtung im Graphen ist die Zeit, nicht ein Ort.',
        zh: '重物只是上下运动。波浪是因为后面的纸带在移动才形成的。图像的水平方向代表时间，而不是位置。',
        en: 'The weight only moves up and down. The wave appears because the paper moves along behind it. The horizontal direction of the graph is time, not a place.'
      }
    },
    {
      claim: { de: '„Die Amplitude ist der Abstand vom tiefsten bis zum höchsten Punkt.“', zh: '“振幅就是从最低点到最高点的距离。”', en: '"The amplitude is the distance from the lowest to the highest point."' },
      fix: {
        de: 'Die Amplitude misst man von der Ruhelage aus. Bei A = 2 cm liegen tiefster und höchster Punkt 4 cm auseinander, also 2 · A.',
        zh: '振幅是从平衡位置量起的。A = 2 cm 时，最低点和最高点相距 4 cm，即 2 · A。',
        en: 'The amplitude is measured from the rest position. With A = 2 cm the lowest and highest points are 4 cm apart, that is 2 · A.'
      }
    }
  ],
  life: {
    de: `**Stimmgabel:** Ob man sie sanft oder kräftig anschlägt, sie klingt praktisch gleich hoch. Nur die Lautstärke ändert sich: Die Periodendauer hängt kaum von der Amplitude ab.

**Wiegen ohne Waage:** In der Schwerelosigkeit hilft keine Personenwaage. In der Raumstation Skylab setzten sich Astronauten auf einen Stuhl, der an Federn schwang. Aus der gemessenen Periodendauer wurde ihre Masse berechnet, denn mehr Masse heißt langsamere Schwingung.

**Grenzen des Modells:** Eine echte Feder schwingt nicht ewig. Reibung und Luftwiderstand lassen die Amplitude allmählich kleiner werden. Unsere Funktion lässt das weg. Wie etwas Schritt für Schritt weniger werden kann, siehst du an einem anderen Beispiel in der nächsten Lektion „Würfelzerfall und Exponentialfunktion“.`,
    zh: `**音叉：** 轻敲还是重敲，它发出的音调几乎一样。改变的只是响度：周期几乎与振幅无关。

**不用秤称体重：** 在失重状态下，普通的体重秤没有用。在“天空实验室”空间站里，宇航员坐在一把由弹簧支撑、来回振动的椅子上。根据测得的周期算出他们的质量，因为质量越大，振动越慢。

**模型的局限：** 真实的弹簧不会永远振动下去。摩擦和空气阻力使振幅逐渐变小。我们的函数忽略了这一点。一个量怎样一步一步减少，在下一课“掷骰子‘衰变’与指数函数”里你会看到另一个例子。`,
    en: `**Tuning fork:** whether you strike it gently or hard, it sounds at practically the same pitch. Only the loudness changes: the period hardly depends on the amplitude.

**Weighing without scales:** in weightlessness bathroom scales are no use. In the Skylab space station astronauts sat on a chair that swung on springs. Their mass was calculated from the measured period, because more mass means a slower oscillation.

**Limits of the model:** a real spring does not swing for ever. Friction and air resistance make the amplitude gradually smaller. Our function leaves this out. How something can get less step by step, you will see with another example in the next lesson, "Dice decay and the exponential function".`
  },
  quiz: [
    {
      q: { de: 'y(t) = −2 · cos(360° · t / 1) (y in cm, t in s). Wo ist das Gewicht nach 0,25 s?', zh: 'y(t) = −2 · cos(360° · t / 1)（y 单位 cm，t 单位 s）。0.25 s 后重物在哪里？', en: 'y(t) = −2 · cos(360° · t / 1) (y in cm, t in s). Where is the weight after 0.25 s?' },
      options: [
        { de: 'in der Ruhelage, y = 0 cm', zh: '在平衡位置，y = 0 cm', en: 'at the rest position, y = 0 cm' },
        { de: 'ganz oben, y = 2 cm', zh: '最高点，y = 2 cm', en: 'at the top, y = 2 cm' },
        { de: 'ganz unten, y = −2 cm', zh: '最低点，y = −2 cm', en: 'at the bottom, y = −2 cm' }
      ],
      answer: 0,
      explain: { de: '360° · 0,25 / 1 = 90°, und cos 90° = 0. Nach einer Viertelperiode geht das Gewicht durch die Mitte.', zh: '360° × 0.25 / 1 = 90°，而 cos 90° = 0。经过四分之一周期，重物通过中间位置。', en: '360° · 0.25 / 1 = 90°, and cos 90° = 0. After a quarter period the weight passes the middle.' }
    },
    {
      q: { de: 'Ein Gewicht wird 4 cm unter der Ruhelage losgelassen und braucht 2 s für eine Schwingung. Welche Funktion passt (y in cm nach oben positiv, t in s ab dem Loslassen, ohne Reibung)?', zh: '一个重物在平衡位置下方 4 cm 处松手，振动一次需要 2 s。哪个函数符合（y 单位 cm，向上为正；t 单位 s，从松手时算起；无摩擦）？', en: 'A weight is let go 4 cm below the rest position and needs 2 s for one swing. Which function fits (y in cm, upwards positive; t in s from the release; no friction)?' },
      options: [
        { de: 'y = −4 · cos(360° · t / 2)', zh: 'y = −4 · cos(360° · t / 2)', en: 'y = −4 · cos(360° · t / 2)' },
        { de: 'y = 4 · cos(360° · t / 2)', zh: 'y = 4 · cos(360° · t / 2)', en: 'y = 4 · cos(360° · t / 2)' },
        { de: 'y = −2 · cos(360° · t / 4)', zh: 'y = −2 · cos(360° · t / 4)', en: 'y = −2 · cos(360° · t / 4)' },
        { de: 'y = −4 · cos(360° · t · 2)', zh: 'y = −4 · cos(360° · t · 2)', en: 'y = −4 · cos(360° · t · 2)' }
      ],
      answer: 0,
      explain: { de: 'A = 4 und T = 2. Bei t = 0 muss y = −4 sein, darum das Minus. Mit t · 2 wäre die Periode nur 0,5 s.', zh: 'A = 4，T = 2。t = 0 时必须有 y = −4，所以要带负号。如果写成 t · 2，周期就只有 0.5 s。', en: 'A = 4 and T = 2. At t = 0 we need y = −4, hence the minus. With t · 2 the period would be only 0.5 s.' }
    },
    {
      q: { de: 'An der Feder aus dem Versuch (100 g: T = 1 s): Welche Masse gibt T = 0,5 s?', zh: '用实验中的弹簧（100 g：T = 1 s）：多大的质量能使 T = 0.5 s？', en: 'With the spring from the experiment (100 g: T = 1 s): which mass gives T = 0.5 s?' },
      options: [
        { de: '25 g', zh: '25 g', en: '25 g' },
        { de: '50 g', zh: '50 g', en: '50 g' },
        { de: '200 g', zh: '200 g', en: '200 g' }
      ],
      answer: 0,
      explain: { de: 'Halbe Periode braucht √(m / 100 g) = 0,5, also m / 100 g = 0,25 und m = 25 g. Mit 50 g wäre T ≈ 0,71 s.', zh: '周期减半需要 √(m / 100 g) = 0.5，即 m / 100 g = 0.25，m = 25 g。用 50 g 时 T ≈ 0.71 s。', en: 'Half the period needs √(m / 100 g) = 0.5, so m / 100 g = 0.25 and m = 25 g. With 50 g, T would be about 0.71 s.' }
    }
  ],
  ledger: [
    { v: 1.00, calc: () => Math.sqrt(100 / 100), note: 'T at 100 g in s' },
    { v: 1.41, calc: () => Math.sqrt(200 / 100), note: 'T at 200 g in s' },
    { v: 2.00, calc: () => Math.sqrt(400 / 100), note: 'T at 400 g in s' },
    { v: 6, calc: () => 6 / 1, note: 'swings in 6 s at 100 g' },
    { v: 4.2, calc: () => 6 / Math.sqrt(2), note: 'swings in 6 s at 200 g' },
    { v: 3, calc: () => 6 / 2, note: 'swings in 6 s at 400 g' },
    { v: 120, calc: () => 360 * (2 / 3) / 2, note: 'angle in example' },
    { v: -0.5, calc: () => Math.cos(120 * Math.PI / 180), note: 'cos 120°' },
    { v: 1.5, calc: () => -3 * Math.cos(2 * Math.PI * (2 / 3) / 2), note: 'y at t = 2/3 s, A = 3, T = 2' },
    { v: 16, calc: () => 4 ** 2, note: 'mass factor for 4T' },
    { v: 4, calc: () => 2 * 2, note: 'bottom to top for A = 2' },
    { v: 90, calc: () => 360 * 0.25, note: 'quiz 1 angle' },
    { v: 25, calc: () => 100 * 0.5 ** 2, note: 'quiz 3 mass' },
    { v: 0.25, calc: () => 0.5 ** 2, note: 'quiz 3' },
    { v: 0.71, calc: () => Math.sqrt(50 / 100), note: 'quiz 3: T at 50 g' }
  ]
});
