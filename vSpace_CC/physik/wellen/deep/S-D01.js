/* S-D01 · Wissen: Harmonische Schwingungen / 简谐振动 / Harmonic oscillations */
Lab.deep({
  id: 'S-D01',
  lead: {
    de: 'Ein Körper an einer Feder pendelt immer wieder um seine [[ruhelage]]. Ist die [[rueckstellkraft]] proportional zur [[auslenkung|Auslenkung]], so ist die Bewegung eine [[harmonische_schwingung|harmonische Schwingung]]: Ihr x-t-Diagramm ist eine Sinus- bzw. Kosinuskurve, und die [[periodendauer|Periodendauer]] hängt nicht davon ab, wie weit du auslenkst.',
    zh: '挂在弹簧上的物体会在[[ruhelage]]附近来回运动。如果[[rueckstellkraft]]与[[auslenkung]]成正比，这种运动就是[[harmonische_schwingung]]：它的 x-t 图像是正弦（余弦）曲线，[[periodendauer]]与拉开多远无关。',
    en: 'A body on a spring moves to and fro about its [[ruhelage|rest position]] again and again. If the [[rueckstellkraft]] is proportional to the [[auslenkung]], the motion is a [[harmonische_schwingung]]: its x–t graph is a sine or cosine curve, and the [[periodendauer]] does not depend on how far you pull.'
  },
  seen: {
    de: `Im Labor hing ein Körper an einer Feder, also ein [[federpendel]]. Du hast „▶ 5 cm herunterziehen und loslassen“ angeklickt. Danach lief der Körper auf und ab, und die Stoppuhr maß 10 volle Schwingungen. Sie startet beim ersten Durchgang durch die Ruhelage. Im Diagramm begann die blaue Kurve bei x = −5 cm, denn nach oben zählt positiv.

Zuerst hast du bei D = 10 N/m die Masse verändert, dann bei m = 100 g die [[federkonstante|Federkonstante]]:

<table><tr><th>D</th><th>m</th><th>10 T</th><th>T</th></tr><tr><td>10 N/m</td><td>100 g</td><td>6,28 s</td><td>0,628 s</td></tr><tr><td>10 N/m</td><td>200 g</td><td>8,89 s</td><td>0,889 s</td></tr><tr><td>10 N/m</td><td>400 g</td><td>12,57 s</td><td>1,257 s</td></tr><tr><td>20 N/m</td><td>100 g</td><td>4,44 s</td><td>0,444 s</td></tr><tr><td>40 N/m</td><td>100 g</td><td>3,14 s</td><td>0,314 s</td></tr></table>

Vierfache Masse ergab die doppelte Periodendauer, vierfache Federkonstante die halbe.

Zum Schluss wurden auch v(t) (grün) und a(t) (rot) gezeichnet. Die grüne Kurve war am höchsten oder tiefsten, wenn die blaue die Nulllinie kreuzte. Die rote Kurve sah aus wie die an der Nulllinie gespiegelte blaue, nur etwas höher. v und a sind dabei auf die volle Höhe des Diagramms gestreckt: Du kannst Form und Zeitpunkte vergleichen, aber ihre Werte nicht an der cm-Achse ablesen.`,
    zh: `实验中，一个物体挂在弹簧上，这就是[[federpendel]]。你点击了“▶ 向下拉 5 cm 后松手”。之后物体上下运动，秒表测量 10 次全振动，从物体第一次经过平衡位置时开始计时。图像中蓝色曲线从 x = −5 cm 开始，因为向上为正。

你先在 D = 10 N/m 时改变质量，然后在 m = 100 g 时改变[[federkonstante]]：

<table><tr><th>D</th><th>m</th><th>10 T</th><th>T</th></tr><tr><td>10 N/m</td><td>100 g</td><td>6.28 s</td><td>0.628 s</td></tr><tr><td>10 N/m</td><td>200 g</td><td>8.89 s</td><td>0.889 s</td></tr><tr><td>10 N/m</td><td>400 g</td><td>12.57 s</td><td>1.257 s</td></tr><tr><td>20 N/m</td><td>100 g</td><td>4.44 s</td><td>0.444 s</td></tr><tr><td>40 N/m</td><td>100 g</td><td>3.14 s</td><td>0.314 s</td></tr></table>

质量变为四倍，周期变为两倍；劲度系数变为四倍，周期减半。

最后图中还画出了 v(t)（绿色）和 a(t)（红色）。蓝色曲线穿过零线时，绿色曲线处在最高点或最低点。红色曲线看起来就像把蓝色曲线沿零线翻转过来，只是略高一些。v 和 a 被拉伸到图的整个高度：可以比较形状和时刻，但不能用 cm 坐标轴读出它们的数值。`,
    en: `In the lab a body hung on a spring, a [[federpendel]]. You chose "▶ Pull down 5 cm and let go". The body then moved up and down, and the stopwatch timed 10 full oscillations, starting at the first pass through the rest position. On the graph the blue curve began at x = −5 cm, because upwards counts as positive.

First you changed the mass at D = 10 N/m, then the [[federkonstante]] at m = 100 g:

<table><tr><th>D</th><th>m</th><th>10 T</th><th>T</th></tr><tr><td>10 N/m</td><td>100 g</td><td>6.28 s</td><td>0.628 s</td></tr><tr><td>10 N/m</td><td>200 g</td><td>8.89 s</td><td>0.889 s</td></tr><tr><td>10 N/m</td><td>400 g</td><td>12.57 s</td><td>1.257 s</td></tr><tr><td>20 N/m</td><td>100 g</td><td>4.44 s</td><td>0.444 s</td></tr><tr><td>40 N/m</td><td>100 g</td><td>3.14 s</td><td>0.314 s</td></tr></table>

Four times the mass gave twice the period, four times the spring constant gave half.

Finally v(t) (green) and a(t) (red) were drawn too. The green curve was at its highest or lowest when the blue one crossed the zero line. The red curve looked like the blue one mirrored in the zero line, only a little taller. v and a are stretched to the full height of the graph: you can compare shapes and instants, but you cannot read their values off the cm axis.`
  },
  why: {
    de: `**Woher kommt die Rückstellkraft?** In der Ruhelage ist die Feder schon um ein Stück s gedehnt, und die Federkraft D·s ist so groß wie die Gewichtskraft m·g. Ziehst du den Körper um 5 cm tiefer, wächst die Federkraft, die Gewichtskraft aber nicht. Übrig bleibt eine Kraft nach oben. Schiebst du ihn über die Ruhelage, überwiegt die Gewichtskraft. Zählt x von der Ruhelage nach oben, so ist die Gesamtkraft immer F = −D·x.

**Warum hört die Bewegung nicht in der Mitte auf?** Auf dem Weg nach oben zieht die Kraft den Körper zur Mitte und macht ihn schneller. In der Ruhelage ist die Kraft null, der Körper hat aber seine größte Geschwindigkeit. Wegen seiner [[traegheit|Trägheit]] läuft er weiter, wird jetzt gebremst und kehrt oben um. Ohne Reibung wiederholt sich das immer gleich.

**Warum spielt die Amplitude keine Rolle?** Ziehst du doppelt so weit, ist der Weg doppelt so lang. Die Kraft ist aber an jeder entsprechenden Stelle auch doppelt so groß, also sind alle Geschwindigkeiten doppelt so groß. Doppelter Weg mit doppeltem Tempo dauert genauso lange.

**Ein Bild dazu:** Stell dir einen Stift auf einem gleichmäßig rotierenden Drehteller vor, der von der Seite mit einer Lampe angeleuchtet wird. Sein Schatten an der Wand läuft hin und her: in der Mitte schnell, an den Rändern langsam. Genau so bewegt sich ein harmonischer Schwinger. Eine Umdrehung entspricht einer Schwingung, und der pro Sekunde überstrichene Winkel (im Bogenmaß) ist die [[kreisfrequenz|Kreisfrequenz]] ω.`,
    zh: `**回复力从哪里来？** 在平衡位置，弹簧已经伸长了一段 s，弹力 D·s 与重力 m·g 一样大。把物体再向下拉 5 cm，弹力增大，重力却不变，结果剩下一个向上的力。如果物体被推到平衡位置上方，则重力占上风。若 x 从平衡位置向上计，合力总是 F = −D·x。

**为什么运动不会停在中间？** 物体向上运动时，这个力把它拉向中间，使它越来越快。到平衡位置时力为零，但物体的速度最大。由于[[traegheit]]，它继续向前，这时开始减速，到上方折返。没有摩擦时，这个过程会一直同样地重复。

**为什么振幅不起作用？** 拉开的距离加倍，路程就加倍。但在每个对应位置上力也加倍，所以各处速度都加倍。两倍的路程、两倍的快慢，所用时间一样。

**打个比方：** 想象匀速转动的转盘上插着一支笔，从侧面用灯照它。墙上的影子来回移动：中间快，两端慢。简谐振子正是这样运动的。转一圈对应一次全振动，每秒转过的角度（用弧度表示）就是[[kreisfrequenz]] ω。`,
    en: `**Where does the restoring force come from?** At the rest position the spring is already stretched by some length s, and the spring force D·s equals the weight m·g. Pull the body 5 cm lower and the spring force grows, but the weight does not. A net force upwards is left. Push it above the rest position and the weight wins. With x measured upwards from the rest position, the total force is always F = −D·x.

**Why does the motion not stop in the middle?** On the way up the force pulls the body towards the middle and speeds it up. At the rest position the force is zero, but the body has its greatest speed. Because of its [[traegheit]] it carries on, is now slowed down, and turns round at the top. Without friction this repeats in the same way for ever.

**Why does the amplitude not matter?** Pull twice as far and the path is twice as long. But the force is also twice as large at every corresponding point, so all speeds are twice as large. Twice the distance at twice the pace takes the same time.

**A picture:** imagine a pencil standing on a turntable that rotates steadily, lit from the side by a lamp. Its shadow on the wall moves to and fro: fast in the middle, slow at the ends. A harmonic oscillator moves in exactly this way. One revolution corresponds to one oscillation, and the angle turned per second (in radians) is the [[kreisfrequenz]] ω.`
  },
  formula: {
    intro: {
      de: 'Für das reibungsfreie Federpendel mit linearer, sehr leichter Feder (ihre Masse wird vernachlässigt) gilt:',
      zh: '对于无摩擦、弹簧为线性且很轻（质量忽略不计）的弹簧振子：',
      en: 'For a frictionless spring pendulum with a linear, very light spring (its mass is neglected):'
    },
    eq: 'T = 2π · √(m / D)    ω = 2π / T = √(D / m)',
    read: {
      de: 'T ist gleich zwei Pi mal Wurzel aus m durch D; Omega ist gleich zwei Pi durch T, also Wurzel aus D durch m.',
      zh: 'T 等于两倍圆周率乘以根号下 m 除以 D；ω 等于两倍圆周率除以 T，也就是根号下 D 除以 m。',
      en: 'T equals two pi times the square root of m over D; omega equals two pi over T, that is the square root of D over m.'
    },
    symbols: [
      ['T', { de: 'Periodendauer, Zeit für eine volle Schwingung, in s', zh: '周期，一次全振动的时间，单位 s', en: 'period, time for one full oscillation, in s' }],
      ['m', { de: 'Masse des Körpers, in kg', zh: '物体的质量，单位 kg', en: 'mass of the body, in kg' }],
      ['D', { de: 'Federkonstante, in N/m', zh: '劲度系数，单位 N/m', en: 'spring constant, in N/m' }],
      ['ω', { de: 'Kreisfrequenz, in 1/s', zh: '角频率，单位 1/s', en: 'angular frequency, in 1/s' }]
    ],
    example: {
      de: 'Mit m = 100 g = 0,1 kg und D = 10 N/m ist m / D = 0,01 s². Die Wurzel ist 0,1 s, also T = 2π · 0,1 s ≈ 0,628 s und ω = 10 1/s. Bei der Amplitude x̂ = 5 cm = 0,05 m folgt für die größte Geschwindigkeit x̂ω = 0,5 m/s und für die größte Beschleunigung x̂ω² = 5 m/s².',
      zh: 'm = 100 g = 0.1 kg，D = 10 N/m，则 m / D = 0.01 s²。开平方得 0.1 s，所以 T = 2π × 0.1 s ≈ 0.628 s，ω = 10 1/s。当振幅 x̂ = 5 cm = 0.05 m 时，最大速度为 x̂ω = 0.5 m/s，最大加速度为 x̂ω² = 5 m/s²。',
      en: 'With m = 100 g = 0.1 kg and D = 10 N/m, m / D = 0.01 s². The square root is 0.1 s, so T = 2π · 0.1 s ≈ 0.628 s and ω = 10 1/s. With the amplitude x̂ = 5 cm = 0.05 m the greatest speed is x̂ω = 0.5 m/s and the greatest acceleration x̂ω² = 5 m/s².'
    },
    deeper: {
      de: `Newton liefert m·a = −D·x, also a = −(D/m)·x. Die Beschleunigung ist die zweite Ableitung von x nach der Zeit. Gesucht ist also eine Funktion, deren zweite Ableitung ein negatives Vielfaches der Funktion selbst ist. Probiere x(t) = x̂ cos(ωt). Ableiten ergibt v(t) = −x̂ω sin(ωt), nochmals ableiten a(t) = −x̂ω² cos(ωt) = −ω² x(t). Das passt genau, wenn ω² = D/m ist. Weil nach T eine volle Periode vorbei ist, gilt ω·T = 2π.

Im Labor startet der Körper unten, bei x = −5 cm. Dort ist also x(t) = −5 cm · cos(ωt).`,
      zh: `由牛顿第二定律 m·a = −D·x，得 a = −(D/m)·x。加速度是 x 对时间的二阶导数。所以要找一个函数，它的二阶导数是它本身的负倍数。试取 x(t) = x̂ cos(ωt)。求一次导得 v(t) = −x̂ω sin(ωt)，再求导得 a(t) = −x̂ω² cos(ωt) = −ω² x(t)。当 ω² = D/m 时正好成立。经过时间 T 恰好完成一个周期，所以 ω·T = 2π。

实验中物体从下方 x = −5 cm 处出发，因此 x(t) = −5 cm · cos(ωt)。`,
      en: `Newton gives m·a = −D·x, so a = −(D/m)·x. The acceleration is the second derivative of x with respect to time. So we want a function whose second derivative is a negative multiple of the function itself. Try x(t) = x̂ cos(ωt). Differentiating gives v(t) = −x̂ω sin(ωt), differentiating again a(t) = −x̂ω² cos(ωt) = −ω² x(t). This fits exactly if ω² = D/m. After the time T one full period is over, so ω·T = 2π.

In the lab the body starts at the bottom, at x = −5 cm. There x(t) = −5 cm · cos(ωt).`
    }
  },
  mistakes: [
    {
      claim: { de: '„Wenn ich weiter ziehe, dauert eine Schwingung länger.“', zh: '“拉得越远，振动一次的时间越长。”', en: '"If I pull further, one oscillation takes longer."' },
      fix: { de: 'Der Weg wird zwar länger, aber die Kraft und damit das Tempo wachsen im selben Maß. Bei einer linearen Feder ohne Reibung bleibt T unverändert, solange die Feder nicht überdehnt wird.', zh: '路程确实变长了，但力以及速度按同样的比例增大。对于无摩擦的线性弹簧，只要弹簧不被拉过限度，T 就保持不变。', en: 'The path does get longer, but the force and hence the pace grow in the same proportion. For a linear spring without friction, T stays the same as long as the spring is not overstretched.' }
    },
    {
      claim: { de: '„An den Umkehrpunkten steht der Körper, also wirkt dort keine Kraft.“', zh: '“物体在端点停住，所以那里不受力。”', en: '"At the turning points the body is at rest, so no force acts there."' },
      fix: { de: 'Nur die Geschwindigkeit ist dort null, und das nur für einen Augenblick. Die Auslenkung ist am größten, also auch Kraft und Beschleunigung. Deshalb kehrt der Körper um.', zh: '那里只是速度为零，而且只在一瞬间。此时位移最大，所以力和加速度也最大，物体因此折返。', en: 'Only the velocity is zero there, and only for an instant. The displacement is greatest, so force and acceleration are greatest too. That is why the body turns round.' }
    },
    {
      claim: { de: '„Doppelte Masse bedeutet doppelte Periodendauer.“', zh: '“质量加倍，周期就加倍。”', en: '"Twice the mass means twice the period."' },
      fix: { de: 'T wächst nur mit der Wurzel aus m. Von 100 g auf 200 g stieg T von 0,628 s auf 0,889 s, also auf etwa das √2-Fache (rund 1,4). Erst 400 g gaben die doppelte Zeit.', zh: 'T 只随 m 的平方根增大。从 100 g 到 200 g，T 从 0.628 s 增到 0.889 s，约为原来的 √2 倍（约 1.4 倍）。到 400 g 时时间才加倍。', en: 'T grows only with the square root of m. From 100 g to 200 g, T rose from 0.628 s to 0.889 s, about √2 times (roughly 1.4). Only 400 g gave twice the time.' }
    },
    {
      claim: { de: '„Die Gewichtskraft macht die Abwärtsbewegung schneller als die Aufwärtsbewegung.“', zh: '“由于重力，向下的运动比向上的快。”', en: '"Gravity makes the downward motion faster than the upward one."' },
      fix: { de: 'Die Gewichtskraft verschiebt nur die Ruhelage nach unten. Um diese neue Mitte schwingt der Körper symmetrisch, auf und ab gleich schnell.', zh: '重力只是把平衡位置向下移了。物体绕这个新的中心对称地振动，上下两个方向一样快。', en: 'Gravity only shifts the rest position downwards. About this new centre the body oscillates symmetrically, equally fast up and down.' }
    }
  ],
  life: {
    de: `Schwingungen mit fast linearer Rückstellkraft begegnen dir oft. Eine Stimmgabel schwingt bei kleinen Ausschlägen nahezu harmonisch: Beim Ausklingen wird sie leiser, aber der Ton bleibt gleich hoch. Ein [[fadenpendel|Fadenpendel]] schwingt bei kleinen Winkeln fast harmonisch, mit T = 2π √(l/g). Darum eignet es sich als Taktgeber einer Pendeluhr. Ein Auto auf seinen Federn ist ebenfalls ein Schwinger; die Stoßdämpfer sorgen dafür, dass er schnell zur Ruhe kommt. In der Raumstation Skylab bestimmte man die Masse der Astronauten, indem man sie auf einem gefederten Stuhl schwingen ließ und die Periodendauer maß. Wiegen geht in der Schwerelosigkeit ja nicht.

Koppelt man viele solche Schwinger, läuft die Schwingung von einem zum nächsten. Davon handelt die nächste Lektion, „Mechanische Wellen“.`,
    zh: `回复力近似线性的振动很常见。音叉在振幅小时几乎做简谐振动：声音逐渐变弱，音调却不变。[[fadenpendel]]在摆角很小时近似做简谐振动，T = 2π √(l/g)，因此适合为摆钟计时。汽车架在弹簧上也是一个振子，减震器使它很快停下来。在天空实验室空间站里，人们让宇航员坐在带弹簧的椅子上振动，测出周期，从而得到他们的质量。毕竟在失重状态下无法用秤称量。

把许多这样的振子耦合起来，振动就会从一个传到下一个。这就是下一课“机械波”的内容。`,
    en: `Oscillations with an almost linear restoring force are common. A tuning fork moves almost harmonically for small swings: as it dies away it gets quieter, but its pitch stays the same. A [[fadenpendel]] is nearly harmonic for small angles, with T = 2π √(l/g). That is why it can keep time in a pendulum clock. A car on its springs is an oscillator too; the shock absorbers bring it to rest quickly. In the Skylab space station, astronauts' masses were found by letting them oscillate on a sprung chair and measuring the period. After all, you cannot weigh anything on scales when weightless.

Couple many such oscillators and the motion passes from one to the next. That is the subject of the next lesson, "Mechanical waves".`
  },
  quiz: [
    {
      q: { de: 'Jetzt hängt ein Körper mit m = 400 g an einer leichten Feder mit D = 40 N/m. Wie groß ist T (ohne Reibung)?', zh: '现在把 m = 400 g 的物体挂在 D = 40 N/m 的轻弹簧上。T 是多少（无摩擦）？', en: 'Now a body with m = 400 g hangs on a light spring with D = 40 N/m. What is T (no friction)?' },
      options: [
        { de: '0,628 s', zh: '0.628 s', en: '0.628 s' },
        { de: '1,257 s', zh: '1.257 s', en: '1.257 s' },
        { de: '0,314 s', zh: '0.314 s', en: '0.314 s' }
      ],
      answer: 0,
      explain: { de: 'T hängt nur vom Verhältnis m / D ab. 0,4 kg / 40 N/m ist dasselbe wie 0,1 kg / 10 N/m, also wieder T = 0,628 s.', zh: 'T 只取决于 m / D。0.4 kg / 40 N/m 与 0.1 kg / 10 N/m 相同，所以仍是 T = 0.628 s。', en: 'T depends only on the ratio m / D. 0.4 kg / 40 N/m is the same as 0.1 kg / 10 N/m, so T = 0.628 s again.' }
    },
    {
      q: { de: 'Du ziehst den Körper 10 cm statt 5 cm herunter (ideale Feder, ohne Reibung, Feder bleibt im linearen Bereich). Was gilt?', zh: '把物体向下拉 10 cm 而不是 5 cm（理想弹簧、无摩擦、弹簧仍在线性范围内）。下列哪项正确？', en: 'You pull the body down 10 cm instead of 5 cm (ideal spring, no friction, spring stays linear). Which is true?' },
      options: [
        { de: 'T bleibt gleich, die größte Geschwindigkeit verdoppelt sich.', zh: 'T 不变，最大速度加倍。', en: 'T stays the same, the greatest speed doubles.' },
        { de: 'T verdoppelt sich, die größte Geschwindigkeit bleibt gleich.', zh: 'T 加倍，最大速度不变。', en: 'T doubles, the greatest speed stays the same.' },
        { de: 'T und die größte Geschwindigkeit bleiben gleich.', zh: 'T 和最大速度都不变。', en: 'T and the greatest speed stay the same.' }
      ],
      answer: 0,
      explain: { de: 'T = 2π √(m/D) enthält die Amplitude nicht. Die größte Geschwindigkeit ist x̂ω, und ω bleibt gleich, also wächst sie mit x̂.', zh: 'T = 2π √(m/D) 中不含振幅。最大速度为 x̂ω，ω 不变，所以它随 x̂ 增大。', en: 'T = 2π √(m/D) does not contain the amplitude. The greatest speed is x̂ω, and ω is unchanged, so it grows with x̂.' }
    },
    {
      q: { de: 'Der Körper ist gerade im unteren Umkehrpunkt. Was gilt für seine Beschleunigung?', zh: '物体此刻位于下方端点。它的加速度如何？', en: 'The body is at its lower turning point. What is its acceleration?' },
      options: [
        { de: 'Sie zeigt nach oben und ist betragsmäßig am größten.', zh: '方向向上，大小最大。', en: 'It points upwards and has its greatest magnitude.' },
        { de: 'Sie ist null, weil der Körper dort stillsteht.', zh: '为零，因为物体在那里静止。', en: 'It is zero, because the body is at rest there.' },
        { de: 'Sie zeigt nach unten und ist betragsmäßig am größten.', zh: '方向向下，大小最大。', en: 'It points downwards and has its greatest magnitude.' }
      ],
      answer: 0,
      explain: { de: 'a = −ω² x: Unten ist x negativ und am weitesten von null entfernt, also ist a positiv (nach oben) und am größten.', zh: 'a = −ω² x：在下方 x 为负且离零最远，所以 a 为正（向上）且最大。', en: 'a = −ω² x: at the bottom x is negative and farthest from zero, so a is positive (upwards) and greatest.' }
    }
  ],
  ledger: [
    { v: 0.628, calc: () => 2 * Math.PI * Math.sqrt(0.1 / 10), note: 'T, 100 g, 10 N/m, s' },
    { v: 0.889, calc: () => 2 * Math.PI * Math.sqrt(0.2 / 10), note: 'T, 200 g, 10 N/m, s' },
    { v: 1.257, calc: () => 2 * Math.PI * Math.sqrt(0.4 / 10), note: 'T, 400 g, 10 N/m, s' },
    { v: 0.444, calc: () => 2 * Math.PI * Math.sqrt(0.1 / 20), note: 'T, 100 g, 20 N/m, s' },
    { v: 0.314, calc: () => 2 * Math.PI * Math.sqrt(0.1 / 40), note: 'T, 100 g, 40 N/m, s' },
    { v: 6.28, calc: () => 20 * Math.PI * Math.sqrt(0.1 / 10), note: '10 T, 100 g, 10 N/m' },
    { v: 8.89, calc: () => 20 * Math.PI * Math.sqrt(0.2 / 10), note: '10 T, 200 g' },
    { v: 12.57, calc: () => 20 * Math.PI * Math.sqrt(0.4 / 10), note: '10 T, 400 g' },
    { v: 4.44, calc: () => 20 * Math.PI * Math.sqrt(0.1 / 20), note: '10 T, 20 N/m' },
    { v: 3.14, calc: () => 20 * Math.PI * Math.sqrt(0.1 / 40), note: '10 T, 40 N/m' },
    { v: 1.4, calc: () => Math.sqrt(2), note: 'ratio of T for doubled mass' },
    { v: 0.01, calc: () => 0.1 / 10, note: 'm / D in s²' },
    { v: 10, calc: () => Math.sqrt(10 / 0.1), note: 'ω, 1/s' },
    { v: 0.5, calc: () => 0.05 * 10, note: 'v max, m/s' },
    { v: 5, calc: () => 0.05 * 100, note: 'a max, m/s²' }
  ]
});
