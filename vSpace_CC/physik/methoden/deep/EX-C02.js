/* EX-C02 · Wissen: Aus Kurven Geraden machen */
Lab.deep({
  id: 'EX-C02',
  lead: {
    de: 'Ob eine Kurve zu t² oder zu t³ gehört, sieht man ihr kaum an. Mit der richtigen Achse wird daraus eine Gerade, und die Frage ist entschieden.',
    zh: '一条曲线属于 t² 还是 t³，单看很难分辨。选对坐标轴，它就变成直线，问题也就有了答案。',
    en: 'Whether a curve belongs to t² or to t³ can hardly be seen by looking at it. With the right axis it becomes a straight line, and the question is settled.'
  },
  seen: {
    de: 'So weit lagen die Punkte im Mittel neben der besten Geraden, in Prozent des größten Werts:\n\n<table><tr><th>Versuch</th><th>Achse</th><th>Abweichung</th></tr><tr><td>Fallweg</td><td>t</td><td>6,2 %</td></tr><tr><td></td><td>t²</td><td>0,1 %</td></tr><tr><td></td><td>t³</td><td>4,8 %</td></tr><tr><td>Schwingungsdauer</td><td>l</td><td>4,0 %</td></tr><tr><td></td><td>√l</td><td>0,2 %</td></tr><tr><td>Druck</td><td>V</td><td>12,3 %</td></tr><tr><td></td><td>1 : V</td><td>0,5 %</td></tr></table>\n\nBeim Fall war die Steigung 4,89 m/s², also g ≈ 9,8 m/s².',
    zh: '各点平均偏离最佳直线多远（占最大值的百分数）：\n\n<table><tr><th>实验</th><th>坐标轴</th><th>偏差</th></tr><tr><td>下落距离</td><td>t</td><td>6.2 %</td></tr><tr><td></td><td>t²</td><td>0.1 %</td></tr><tr><td></td><td>t³</td><td>4.8 %</td></tr><tr><td>摆的周期</td><td>l</td><td>4.0 %</td></tr><tr><td></td><td>√l</td><td>0.2 %</td></tr><tr><td>压强</td><td>V</td><td>12.3 %</td></tr><tr><td></td><td>1 ÷ V</td><td>0.5 %</td></tr></table>\n\n下落实验的斜率是 4.89 m/s²，所以 g ≈ 9.8 m/s²。',
    en: 'This is how far the points were from the best straight line on average, in per cent of the largest value:\n\n<table><tr><th>experiment</th><th>axis</th><th>deviation</th></tr><tr><td>distance fallen</td><td>t</td><td>6.2 %</td></tr><tr><td></td><td>t²</td><td>0.1 %</td></tr><tr><td></td><td>t³</td><td>4.8 %</td></tr><tr><td>period of swing</td><td>l</td><td>4.0 %</td></tr><tr><td></td><td>√l</td><td>0.2 %</td></tr><tr><td>pressure</td><td>V</td><td>12.3 %</td></tr><tr><td></td><td>1 : V</td><td>0.5 %</td></tr></table>\n\nFor the fall the slope was 4.89 m/s², so g ≈ 9.8 m/s².'
  },
  why: {
    de: '**Warum wird aus der Kurve eine Gerade?** Nenne die neue Größe auf der Achse X = t². Dann wird aus s = 4,9 · t² einfach s = 4,9 · X. Das ist die Gleichung einer Ursprungsgeraden. Die Messwerte haben sich nicht geändert, nur ihr Platz auf der waagerechten Achse: Der Wert bei 2 rückt auf 4, der bei 3 auf 9.\n\n**Wie kommt man auf die richtige Vermutung?** Mit der **Verdopplungsprobe**. Suche zwei Messungen, bei denen eine Größe doppelt so groß ist:\n\n- Die andere verdoppelt sich: proportional, Achse x.\n- Sie wird viermal so groß: Achse x².\n- Sie wird achtmal so groß: Achse x³.\n- Sie wächst auf das 1,4-Fache: Achse √x.\n- Sie halbiert sich: Achse 1 : x.\n\nBeim Fall waren es nach 0,2 s 0,193 m und nach 0,4 s 0,780 m. Das ist das 4,0-Fache.\n\n**Warum achtet man auf den Ursprung?** Oft weiß man, was bei null geschehen muss. Eine Kugel ist nach 0 s noch 0 m gefallen. Geht die Gerade deutlich am Ursprung vorbei, stimmt etwas nicht: Vielleicht ist die Achse falsch, vielleicht hat das Gerät einen Nullpunktfehler, vielleicht begann die Uhr zu spät.\n\n**Was verrät die Steigung?** Darin steckt meist eine Naturgröße. Beim Fall ist es ½ · g, bei einer Feder ihre Härte, bei einem Draht der Widerstand. Man liest sie an zwei weit entfernten Stellen **auf der Geraden** ab, nicht an zwei Messpunkten. So gehen alle Messungen ein, und einzelne Abweichungen gleichen sich aus.\n\n**Ist die Vermutung damit bewiesen?** Nein. Die Daten passen zu ihr, und zwar im gemessenen Bereich. Bei einem Fall aus großer Höhe würde die Luft bremsen, und die Punkte lägen unter der Geraden. Genau solche Abweichungen sind spannend, und an einer Geraden fallen sie sofort auf. Dort beginnt oft die nächste Frage.\n\n**Warum misst man nicht einfach die Krümmung mit bloßem Auge?** Unser Auge erkennt sehr genau, ob etwas gerade ist. Halte ein Lineal an, und schon ein Millimeter Abweichung fällt sofort auf. Ob ein Bogen dagegen zu x² oder zu x³ gehört, kann niemand sehen. Der Trick verwandelt also eine schwere Frage in eine leichte.\n\n**Wie genau muss es passen?** Vergleiche die Abweichungen mit der Messunsicherheit. Liegen die Punkte mal über, mal unter der Geraden und nicht weiter weg als die Unsicherheit, ist alles gut. Biegen sie sich **regelmäßig** nach einer Seite, stimmt die Achse nicht, auch wenn die Abweichung klein ist. Bei t³ lagen die ersten und die letzten Punkte auf der einen Seite der Geraden, die mittleren auf der anderen.',
    zh: '**曲线为什么会变成直线？** 把轴上的新量叫作 X = t²。这样 s = 4.9 · t² 就变成 s = 4.9 · X，正是过原点的直线方程。测量值没变，变的只是它们在横轴上的位置：2 处的点移到 4，3 处的点移到 9。\n\n**怎样猜得准？** 用**加倍检验**。找两次测量，其中一个量是另一次的两倍：\n\n- 另一个量也变成两倍：成正比，用 x 轴。\n- 变成四倍：用 x² 轴。\n- 变成八倍：用 x³ 轴。\n- 变成 1.4 倍：用 √x 轴。\n- 减半：用 1 ÷ x 轴。\n\n下落实验中，0.2 s 时是 0.193 m，0.4 s 时是 0.780 m，正好是 4.0 倍。\n\n**为什么要留意原点？** 我们常常知道零处必定怎样。0 s 时，小球下落了 0 m。如果直线明显不过原点，就有问题：也许坐标轴选错了，也许仪器有零点误差，也许计时开始晚了。\n\n**斜率说明什么？** 里面通常藏着一个物理量。下落时是 ½ · g，弹簧是它的硬度，导线是电阻。要在**直线上**相距很远的两处读数，而不是取两个测量点。这样所有测量都用上了，个别偏差会互相抵消。\n\n**这样猜想就被证明了吗？** 没有。只能说在测量范围内，数据与它相符。从很高的地方下落时，空气会产生阻力，点就会落在直线下方。这样的偏离最有意思，而在直线图上一眼就能看出来。\n\n**为什么不直接用肉眼看弯曲程度？** 眼睛能很准地看出一样东西直不直。把直尺一靠，哪怕差一毫米都很显眼。可是一条弧线属于 x² 还是 x³，谁也看不出来。这个办法就是把难题变成简单题。\n\n**要吻合到什么程度？** 把偏差和测量的不确定度作比较。如果点有时在直线上方，有时在下方，而且偏离不超过不确定度，那就没问题。如果它们**有规律地**朝一侧弯，即使偏差很小，坐标轴也选错了。用 t³ 时，最前和最后的点在直线的一侧，中间的点在另一侧。',
    en: '**Why does the curve become a straight line?** Call the new quantity on the axis X = t². Then s = 4.9 · t² simply becomes s = 4.9 · X. This is the equation of a straight line through the origin. The measured values have not changed, only their place on the horizontal axis: the value at 2 moves to 4, the one at 3 to 9.\n\n**How does one arrive at the right guess?** With the **doubling test**. Look for two measurements in which one quantity is twice as large:\n\n- The other doubles: proportional, axis x.\n- It becomes four times as large: axis x².\n- It becomes eight times as large: axis x³.\n- It grows to 1.4 times: axis √x.\n- It halves: axis 1 : x.\n\nFor the fall it was 0.193 m after 0.2 s and 0.780 m after 0.4 s. That is 4.0 times as much.\n\n**Why look at the origin?** Often one knows what must happen at zero. After 0 s a ball has fallen 0 m. If the line clearly misses the origin, something is wrong: perhaps the axis, perhaps the instrument has a zero error, perhaps the clock started too late.\n\n**What does the slope tell us?** Mostly it holds a physical quantity. For the fall it is ½ · g, for a spring its stiffness, for a wire the resistance. It is read at two distant places **on the line**, not at two measured points. This way all measurements are included, and single deviations balance out.\n\n**Is the guess proved by this?** No. The data fit it, within the range measured. In a fall from a great height the air would brake, and the points would lie below the line. Such deviations are exciting, and on a straight line they stand out at once.\n\n**Why not simply judge the bend by eye?** Our eye can tell very exactly whether something is straight. Hold a ruler against it, and even a millimetre of deviation stands out. But whether an arc belongs to x² or to x³ nobody can see. So the trick turns a hard question into an easy one.\n\n**How well must it fit?** Compare the deviations with the uncertainty of the measurement. If the points lie now above, now below the line and no further away than the uncertainty, all is well. If they bend **regularly** to one side, the axis is wrong, even if the deviation is small. With t³ the first and last points were on one side of the line, the middle ones on the other.'
  },
  formula: {
    intro: { de: 'Eine Vermutung als Gerade:', zh: '把猜想写成直线：', en: 'A guess as a straight line:' },
    eq: 'y = k · xᵖ   →   y = k · X ,  X = xᵖ ,  k = (y₂ − y₁) : (X₂ − X₁)',
    read: {
      de: 'Trägt man y gegen xᵖ auf, ist k die Steigung einer Geraden durch den Ursprung.',
      zh: '以 xᵖ 为横轴画 y，k 就是一条过原点直线的斜率。',
      en: 'If y is plotted against xᵖ, k is the slope of a straight line through the origin.'
    },
    symbols: [
      ['p', { de: 'vermutete Hochzahl, zum Beispiel 2, ½ oder −1', zh: '猜测的指数，例如 2、½ 或 −1', en: 'the guessed exponent, for example 2, ½ or −1' }],
      ['X', { de: 'neue Größe auf der waagerechten Achse', zh: '横轴上的新量', en: 'new quantity on the horizontal axis' }],
      ['k', { de: 'Steigung, mit Einheit', zh: '斜率，带单位', en: 'slope, with its unit' }]
    ],
    example: {
      de: 'Aus dem Pendel die Fallbeschleunigung bestimmen. Für kleine Ausschläge gilt T = 2π · √(l : g).\n\n1. T gegen √l aufgetragen, gibt die Messung die Steigung k = 2,00 s/√m.\n\n2. Nach der Formel ist k = 2π : √g, also g = (2π : k)².\n\n3. Einsetzen: 6,283 : 2,00 = 3,14 und 3,14² = 9,87\n\nErgebnis: **g ≈ 9,9 m/s²**. Der wahre Wert in Deutschland ist 9,81 m/s². Ein halbes Prozent daneben, ganz ohne Lichtschranke!',
      zh: '用摆求重力加速度。摆幅很小时，T = 2π · √(l ÷ g)。\n\n1. 以 √l 为横轴画 T，测得斜率 k = 2.00 s/√m。\n\n2. 按公式 k = 2π ÷ √g，所以 g = (2π ÷ k)²。\n\n3. 代入：6.283 ÷ 2.00 = 3.14，3.14² = 9.87\n\n结果：**g ≈ 9.9 m/s²**。德国的实际值是 9.81 m/s²。只差约百分之零点五，连光电门都没用！',
      en: 'Finding the acceleration of free fall from the pendulum. For small swings T = 2π · √(l : g) holds.\n\n1. With T plotted against √l, the measurement gives the slope k = 2.00 s/√m.\n\n2. According to the formula k = 2π : √g, so g = (2π : k)².\n\n3. Substituting: 6.283 : 2.00 = 3.14 and 3.14² = 9.87\n\nResult: **g ≈ 9.9 m/s²**. The true value in Germany is 9.81 m/s². Half a per cent off, without any light gate!'
    },
    deeper: {
      de: '**Und wenn ich gar keine Vermutung für p habe?** In der Oberstufe trägt man die **Logarithmen** beider Größen auf. Aus y = k · xᵖ wird lg y = lg k + p · lg x. Das ist wieder eine Gerade, und ihre Steigung ist die gesuchte Hochzahl p. Beim Fall ergibt sich aus der ersten und der letzten Messung p = lg(1,761 : 0,049) : lg 6 = 2,0.\n\n**Verzerrt der Trick die Messfehler?** Ja, etwas. Bei x² rücken große Werte weit auseinander, kleine drängen sich am Ursprung. Die großen Werte bestimmen die Gerade dann stärker. Deshalb misst man dort besonders sorgfältig.',
      zh: '**如果对 p 完全没有头绪呢？** 高年级会把两个量都取**对数**再画图。y = k · xᵖ 变成 lg y = lg k + p · lg x，又是一条直线，斜率就是要找的指数 p。下落实验中，由第一次和最后一次测量得 p = lg(1.761 ÷ 0.049) ÷ lg 6 = 2.0。\n\n**这个办法会让误差变形吗？** 会，有一点。用 x² 时，大的值彼此拉开，小的值挤在原点附近，所以大的值对直线影响更大。因此那里要测得格外仔细。',
      en: '**And if I have no guess for p at all?** In the upper years one plots the **logarithms** of both quantities. y = k · xᵖ becomes lg y = lg k + p · lg x. This is a straight line again, and its slope is the exponent p. For the fall, the first and last measurements give p = lg(1.761 : 0.049) : lg 6 = 2.0.\n\n**Does the trick distort the measurement errors?** Yes, a little. With x² large values move far apart, small ones crowd near the origin. The large values then determine the line more strongly. That is why one measures especially carefully there.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Punkte liegen fast gerade, also ist es proportional.“', zh: '“点差不多成直线，所以成正比。”', en: '"The points lie almost straight, so it is proportional."' },
      fix: {
        de: 'Beim Pendel sah T gegen l auch fast gerade aus. Die Gerade ging aber nicht durch den Ursprung, und die Punkte bogen sich regelmäßig zur selben Seite.',
        zh: 'T 对 l 的图看上去也几乎是直的。但直线不过原点，而且各点有规律地朝同一侧弯。',
        en: 'For the pendulum T against l looked almost straight too. But the line missed the origin, and the points bent regularly to the same side.'
      }
    },
    {
      claim: { de: '„Ich trage x² auf, also muss ich auch y quadrieren.“', zh: '“横轴用 x²，那 y 也得平方。”', en: '"I plot x², so I must square y too."' },
      fix: {
        de: 'Nur eine Achse wird geändert. Quadrierst du beide, bleibt es eine Kurve.',
        zh: '只改一条轴。两边都平方，仍然是曲线。',
        en: 'Only one axis is changed. If you square both, it stays a curve.'
      }
    },
    {
      claim: { de: '„Die Steigung ist eine reine Zahl.“', zh: '“斜率只是个数字。”', en: '"The slope is a pure number."' },
      fix: {
        de: 'Sie hat die Einheit von y geteilt durch die Einheit von X, hier m/s².',
        zh: '它的单位是 y 的单位除以 X 的单位，这里是 m/s²。',
        en: 'It has the unit of y divided by the unit of X, here m/s².'
      }
    }
  ],
  life: {
    de: '**Galilei.** Er hatte keine Stoppuhr, sondern ließ Wasser aus einem Gefäß laufen und wog es. Um den Fall zu verlangsamen, rollte er Kugeln eine schräge Rinne hinab. Er fand: vierfacher Weg in doppelter Zeit.\n\n**Bremsweg.** Bei doppelter Geschwindigkeit ist er viermal so lang. Trägt man ihn gegen v² auf, entsteht eine Gerade, und ihre Steigung verrät, wie griffig die Straße ist.\n\n**Planeten.** Johannes Kepler suchte jahrelang nach einem Zusammenhang zwischen Umlaufzeit und Abstand zur Sonne. Trägt man T² gegen a³ auf, liegen alle Planeten auf einer einzigen Geraden.\n\n**Selbst ausprobieren.** Forme Kugeln aus Knete mit 1, 2 und 3 cm Durchmesser und wiege sie. Welche Achse macht aus der Masse eine Gerade?',
    zh: '**伽利略。** 他没有秒表，而是让水从容器里流出，再称水的重量来计时。为了让下落变慢，他让球沿倾斜的槽滚下。他发现：时间加倍，路程变四倍。\n\n**刹车距离。** 速度加倍，刹车距离变成四倍。以 v² 为横轴画图就得到直线，斜率说明路面有多防滑。\n\n**行星。** 开普勒花了多年寻找公转周期与到太阳距离之间的关系。以 a³ 为横轴画 T²，所有行星都落在同一条直线上。\n\n**自己试试。** 用橡皮泥做直径 1、2 和 3 cm 的球，称一称。用哪种坐标轴，质量会变成直线？',
    en: '**Galileo.** He had no stopwatch, but let water run out of a vessel and weighed it. To slow the fall down, he rolled balls down a sloping groove. He found: four times the distance in twice the time.\n\n**Braking distance.** At twice the speed it is four times as long. Plotted against v² it gives a straight line, and the slope tells how much grip the road has.\n\n**Planets.** Johannes Kepler searched for years for a connection between orbital period and distance from the Sun. If T² is plotted against a³, all planets lie on one single straight line.\n\n**Try it yourself.** Make balls of modelling clay 1, 2 and 3 cm in diameter and weigh them. Which axis turns the mass into a straight line?'
  },
  quiz: [
    {
      q: {
        de: 'Die Beleuchtungsstärke E einer kleinen Lampe sinkt bei doppeltem Abstand r auf ein Viertel. Welche Achse gibt eine Gerade?',
        zh: '小灯的照度 E 在距离 r 加倍时降到四分之一。用哪种坐标轴得到直线？',
        en: 'The illuminance E of a small lamp falls to a quarter at twice the distance r. Which axis gives a straight line?'
      },
      options: [{ de: '1 : r²', zh: '1 ÷ r²', en: '1 : r²' }, { de: '1 : r', zh: '1 ÷ r', en: '1 : r' }, { de: 'r²', zh: 'r²', en: 'r²' }],
      answer: 0,
      explain: { de: '1 : 2² = ¼', zh: '1 ÷ 2² = ¼', en: '1 : 2² = ¼' }
    },
    {
      q: {
        de: 'Eine Größe y wächst von 3 auf 24, wenn x von 5 auf 10 steigt. Welcher Zusammenhang passt?',
        zh: 'x 从 5 增到 10 时，y 从 3 增到 24。哪种关系合适？',
        en: 'A quantity y grows from 3 to 24 when x rises from 5 to 10. Which relation fits?'
      },
      options: [{ de: 'y ~ x', zh: 'y ~ x', en: 'y ~ x' }, { de: 'y ~ x²', zh: 'y ~ x²', en: 'y ~ x²' }, { de: 'y ~ x³', zh: 'y ~ x³', en: 'y ~ x³' }],
      answer: 2,
      explain: { de: '24 : 3 = 8 = 2³', zh: '24 ÷ 3 = 8 = 2³', en: '24 : 3 = 8 = 2³' }
    },
    {
      q: {
        de: 'Auf der Geraden s gegen t² liest du ab: (0 s² | 0 m) und (4 s² | 6 m). Es gilt s = ½ · a · t². Wie groß ist a?',
        zh: '在 s 对 t² 的直线上读得：(0 s² | 0 m) 和 (4 s² | 6 m)。已知 s = ½ · a · t²，a 是多少？',
        en: 'On the line s against t² you read off: (0 s² | 0 m) and (4 s² | 6 m). s = ½ · a · t² holds. How large is a?'
      },
      options: [{ de: '1,5 m/s²', zh: '1.5 m/s²', en: '1.5 m/s²' }, { de: '3 m/s²', zh: '3 m/s²', en: '3 m/s²' }, { de: '0,75 m/s²', zh: '0.75 m/s²', en: '0.75 m/s²' }],
      answer: 1,
      explain: { de: 'Steigung 6 : 4 = 1,5, das ist die Hälfte von a.', zh: '斜率 6 ÷ 4 = 1.5，是 a 的一半。', en: 'Slope 6 : 4 = 1.5, which is half of a.' }
    },
    {
      q: {
        de: 'Die Gerade von Kraft gegen Dehnung trifft die senkrechte Achse bei 0,3 N statt bei 0. Was ist eine gute erste Vermutung?',
        zh: '力对伸长的直线与纵轴相交在 0.3 N，而不是 0。首先应该怀疑什么？',
        en: 'The line of force against extension meets the vertical axis at 0.3 N instead of 0. What is a good first guess?'
      },
      options: [
        { de: 'Die Feder ist zu lang.', zh: '弹簧太长。', en: 'The spring is too long.' },
        { de: 'Man hat zu selten gemessen.', zh: '测量次数太少。', en: 'Too few measurements were taken.' },
        { de: 'Der Kraftmesser war nicht auf null gestellt.', zh: '测力计没有调零。', en: 'The force meter was not set to zero.' }
      ],
      answer: 2,
      explain: { de: 'Ein Nullpunktfehler verschiebt alle Werte gleich weit.', zh: '零点误差使所有值平移同样的量。', en: 'A zero error shifts all values equally far.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => Math.round(10 * 0.78 / 0.193) / 10, note: '' },
    { v: 9.8, calc: () => Math.round(20 * 4.893) / 10, note: '' },
    { v: 3.14, calc: () => Math.round(100 * 6.283 / 2) / 100, note: '' },
    { v: 9.87, calc: () => Math.round(100 * (2 * Math.PI / 2) ** 2) / 100, note: '' },
    { v: 2, calc: () => Math.round(10 * Math.log(1.761 / 0.049) / Math.log(6)) / 10, note: '' },
    { v: 1.4, calc: () => Math.round(10 * Math.SQRT2) / 10, note: '' },
    { v: 3, calc: () => 2 * 6 / 4, note: '' },
    { v: 6.2, calc: () => 6.23, note: 'fit(), script' }
  ]
});
