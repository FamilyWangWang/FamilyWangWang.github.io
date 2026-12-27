/* A-D33 · Wissen: Stammfunktionen: eine Familie gleicher Drähte */
Lab.deep({
  id: 'A-D33',
  lead: {
    de: 'Eine [[stammfunktion]] entsteht, wenn man das Ableiten umkehrt. Es gibt nie nur eine, sondern gleich eine ganze Familie: gleiche Form, verschiedene Höhe.',
    zh: '把求导倒过来，就得到[[stammfunktion]]。原函数从来不止一个，而是整整一族：形状相同，高低不同。',
    en: 'An [[stammfunktion]] is what you get when you reverse differentiation. There is never just one, but a whole family: same shape, different heights.'
  },
  seen: {
    de: 'Der goldene Draht zeigte F(x) = x³/12 − x²/2 + C, das grüne Diagramm darunter f(x) = x²/4 − x. Mit dem Regler **Stelle x** hast du den roten Punkt verschoben. Die Steigung des Drahtes war überall gleich dem Wert von f.\n\nDann hingen vier gleiche Drähte hintereinander. An der Stelle x = 5 hatten alle dieselbe Steigung:\n\n<table><tr><th>C</th><th>F(5)</th><th>F′(5)</th><th>F(2)</th><th>F(6)</th><th>F(6) − F(2)</th></tr><tr><td>3</td><td>0,92</td><td>1,25</td><td>1,67</td><td>3</td><td>1,33</td></tr><tr><td>4</td><td>1,92</td><td>1,25</td><td>2,67</td><td>4</td><td>1,33</td></tr><tr><td>5</td><td>2,92</td><td>1,25</td><td>3,67</td><td>5</td><td>1,33</td></tr><tr><td>6</td><td>3,92</td><td>1,25</td><td>4,67</td><td>6</td><td>1,33</td></tr></table>\n\nMit **Konstante C** wandert der ganze Draht nach oben oder unten. Alle Höhen ändern sich, aber weder die Steigungen noch die Höhenunterschiede zwischen zwei Stellen. Darum ist es für das Integral egal, welchen Draht du benutzt.',
    zh: '金色的线表示 F(x) = x³/12 − x²/2 + C，下面的绿色图像表示 f(x) = x²/4 − x。你用**位置 x** 滑块移动红点，线的斜率处处等于 f 的值。\n\n然后四条相同的线前后排开。在 x = 5 处，它们的斜率都一样：\n\n<table><tr><th>C</th><th>F(5)</th><th>F′(5)</th><th>F(2)</th><th>F(6)</th><th>F(6) − F(2)</th></tr><tr><td>3</td><td>0.92</td><td>1.25</td><td>1.67</td><td>3</td><td>1.33</td></tr><tr><td>4</td><td>1.92</td><td>1.25</td><td>2.67</td><td>4</td><td>1.33</td></tr><tr><td>5</td><td>2.92</td><td>1.25</td><td>3.67</td><td>5</td><td>1.33</td></tr><tr><td>6</td><td>3.92</td><td>1.25</td><td>4.67</td><td>6</td><td>1.33</td></tr></table>\n\n改变**常数 C**，整条线就上下移动。所有高度都变了，但斜率不变，两个位置之间的高度差也不变。所以求积分时用哪条线都可以。',
    en: 'The golden wire showed F(x) = x³/12 − x²/2 + C, the green chart below it f(x) = x²/4 − x. With the slider **Position x** you moved the red point. The slope of the wire equalled the value of f everywhere.\n\nThen four equal wires hung one behind the other. At x = 5 they all had the same slope:\n\n<table><tr><th>C</th><th>F(5)</th><th>F′(5)</th><th>F(2)</th><th>F(6)</th><th>F(6) − F(2)</th></tr><tr><td>3</td><td>0.92</td><td>1.25</td><td>1.67</td><td>3</td><td>1.33</td></tr><tr><td>4</td><td>1.92</td><td>1.25</td><td>2.67</td><td>4</td><td>1.33</td></tr><tr><td>5</td><td>2.92</td><td>1.25</td><td>3.67</td><td>5</td><td>1.33</td></tr><tr><td>6</td><td>3.92</td><td>1.25</td><td>4.67</td><td>6</td><td>1.33</td></tr></table>\n\nWith **Constant C** the whole wire moves up or down. All heights change, but neither the slopes nor the differences in height between two places. That is why it does not matter for the integral which wire you use.'
  },
  why: {
    de: '**Warum fällt C beim Ableiten weg?** Die [[ableitung]] fragt nur nach Änderungen. Hebt man den Draht um 2 an, liegt jeder Punkt um 2 höher, auch der Nachbarpunkt. Der Unterschied zwischen beiden bleibt gleich, also auch die Steigung. Rückwärts heißt das: Aus der Steigung allein kann man die Höhe nicht erfahren.\n\n**Gibt es noch andere Stammfunktionen?** Nein, solange die Funktion auf einem zusammenhängenden Intervall definiert ist. Haben F und G dieselbe Ableitung, dann hat G − F überall die Steigung null. Der Graph von G − F ist also waagerecht, G − F ist eine feste Zahl. Alle Stammfunktionen gehören zur selben Familie.\n\n**Ein Vergleich:** Ein Freund beschreibt dir eine Wanderung nur mit „100 m bergauf, dann 50 m bergab, dann eben“. Du kannst das Höhenprofil genau nachzeichnen, weißt aber nicht, ob der Weg an der Nordsee oder in den Alpen liegt. Erst wenn er dir die Höhe an einem einzigen Punkt nennt, steht alles fest. Diese eine Angabe legt C fest.\n\n**So findest du Stammfunktionen:** Raten und Prüfen ist erlaubt! Probieren, ableiten, korrigieren. Für x² vermutet man x³. Abgeleitet ergibt das 3x², also um den Faktor 3 zu viel. Deshalb teilt man durch 3: F(x) = x³/3. Genau das sagt die umgekehrte Potenzregel. Summen und feste Faktoren behandelt man wie beim Ableiten: jeden Teil für sich.\n\n**Aber Vorsicht bei Produkten und Verkettungen.** Beim Ableiten gibt es dafür feste Regeln, beim Integrieren nicht. Für manche einfach aussehende Funktionen, zum Beispiel e^(−x²), lässt sich gar keine Stammfunktion mit den üblichen Funktionen aufschreiben. Ableiten ist Handwerk, Integrieren manchmal eine Kunst.\n\nDie Probe ist dafür immer leicht: Leite dein Ergebnis ab und schau, ob f herauskommt.\n\n**Warum steht beim unbestimmten Integral ein „+ C“?** Schreibt man das Integralzeichen ohne Grenzen, meint man die ganze Familie. Das C erinnert daran, dass noch eine Angabe fehlt. In Aufgaben mit Grenzen verschwindet es wieder, in Aufgaben mit einem Anfangswert berechnet man es.\n\n**Was sieht man am Graphen?** Wo f negativ ist, hier zwischen x = 0 und x = 4, fallen alle Drähte. Bei x = 4 ist f null, dort haben alle ihren tiefsten Punkt, genau übereinander. Danach ist f positiv, und die Drähte steigen. So kann man eine Stammfunktion skizzieren, ohne zu rechnen: Man folgt einfach den Steigungen, die f vorgibt. Den Startpunkt darf man frei wählen.',
    zh: '**为什么求导时 C 会消失？** [[ableitung]]只关心变化。把线抬高 2，每个点都高了 2，旁边的点也一样。两者之差不变，斜率也就不变。反过来说：只知道斜率，就无法知道高度。\n\n**还有别的原函数吗？** 没有，只要函数定义在一个连通的区间上。如果 F 和 G 的导数相同，那么 G − F 处处斜率为零，它的图像是水平的，G − F 是一个固定的数。所有原函数都属于同一族。\n\n**打个比方：** 朋友只告诉你一段徒步路线是“上升 100 m，再下降 50 m，然后是平路”。你能准确画出高度变化图，却不知道这条路是在海边还是在阿尔卑斯山。只要他说出其中一个点的高度，一切就都确定了。这一个信息确定了 C。\n\n**怎样找原函数：** 可以猜，然后检验！试一试，求导，再修正。对 x²，先猜 x³。求导得 3x²，多了一个因子 3，所以要除以 3：F(x) = x³/3。倒过来的幂函数求导法则说的正是这个。和与常数因子的处理与求导时一样：每一部分单独来。\n\n**但要小心乘积和复合函数。** 求导时它们有固定的法则，积分时却没有。有些看起来很简单的函数，比如 e^(−x²)，根本无法用常见函数写出原函数。求导是手艺，积分有时是艺术。\n\n好在检验总是很容易：对结果求导，看是否得到 f。\n\n**为什么不定积分要写“+ C”？** 积分号不带上下限时，指的是整整一族函数。C 提醒我们还缺一个信息。在有上下限的题目里它又会消失；在给出初始值的题目里，就把它算出来。\n\n**从图像上能看到什么？** f 为负的地方，这里是 x = 0 到 x = 4，所有的线都在下降。x = 4 时 f 为零，所有的线都在那里达到最低点，上下正对着。之后 f 为正，线开始上升。这样不用计算就能画出原函数的草图：只要沿着 f 给出的斜率走。起点可以任意选。',
    en: '**Why does C drop out when you differentiate?** The [[ableitung]] only asks about changes. If you lift the wire by 2, every point is 2 higher, the neighbouring point too. The difference between them stays the same, and so does the slope. Backwards this means: from the slope alone you cannot find out the height.\n\n**Are there any other antiderivatives?** No, as long as the function is defined on one connected interval. If F and G have the same derivative, then G − F has the slope zero everywhere. So the graph of G − F is horizontal and G − F is a fixed number. All antiderivatives belong to the same family.\n\n**A comparison:** a friend describes a hike to you only as "100 m up, then 50 m down, then level". You can draw the height profile exactly, but you do not know whether the path is at the North Sea or in the Alps. Only when your friend tells you the height at one single point is everything settled. This one piece of information fixes C.\n\n**How to find antiderivatives:** guessing and checking is allowed! Try, differentiate, correct. For x² you would guess x³. Differentiated this gives 3x², too much by the factor 3. So you divide by 3: F(x) = x³/3. That is exactly what the reversed power rule says. Sums and constant factors are treated as in differentiation: each part on its own.\n\n**But be careful with products and compositions.** For differentiation there are fixed rules, for integration there are not. For some functions that look simple, for example e^(−x²), no antiderivative can be written down with the usual functions at all. Differentiation is a craft, integration is sometimes an art.\n\nThe check, however, is always easy: differentiate your result and see whether f comes out.\n\n**Why does the indefinite integral have a "+ C"?** If you write the integral sign without limits, you mean the whole family. The C is a reminder that one piece of information is still missing. In problems with limits it disappears again, in problems with an initial value you work it out.\n\n**What can you see on the graph?** Where f is negative, here between x = 0 and x = 4, all wires go down. At x = 4 f is zero, and there they all have their lowest point, exactly one above the other. After that f is positive and the wires rise. This is how you can sketch an antiderivative without calculating: you simply follow the slopes that f prescribes. You may choose the starting point freely.'
  },
  formula: {
    intro: { de: 'Für n ≠ −1 und eine beliebige Zahl C:', zh: '当 n ≠ −1，C 为任意数时：', en: 'For n ≠ −1 and any number C:' },
    eq: 'f(x) = xⁿ  ⇒  F(x) = xⁿ⁺¹ / (n + 1) + C',
    read: {
      de: 'Eine Stammfunktion von x hoch n ist x hoch n plus 1, geteilt durch n plus 1, plus eine Konstante.',
      zh: 'x 的 n 次方的原函数是 x 的 n + 1 次方除以 n + 1，再加一个常数。',
      en: 'An antiderivative of x to the n is x to the n plus 1, divided by n plus 1, plus a constant.'
    },
    symbols: [
      ['f', { de: 'gegebene Funktion', zh: '给定的函数', en: 'given function' }],
      ['F', { de: 'Stammfunktion: F′ = f', zh: '原函数：F′ = f', en: 'antiderivative: F′ = f' }],
      ['C', { de: 'Konstante, hebt oder senkt den Graphen', zh: '常数，使图像上移或下移', en: 'constant, lifts or lowers the graph' }]
    ],
    example: {
      de: 'Gesucht ist die Stammfunktion von f(x) = x²/4 − x, deren Graph durch den Punkt (6 | 5) geht.\n\n1. Aus x²/4 wird 1/4 · x³/3 = x³/12.\n\n2. Aus x wird x²/2.\n\n3. Also F(x) = x³/12 − x²/2 + C.\n\n4. Punkt einsetzen: F(6) = 216/12 − 36/2 + C = 18 − 18 + C = C. Es soll 5 sein, also **C = 5**.\n\n5. Probe: F′(x) = 3x²/12 − 2x/2 = x²/4 − x. ✓',
      zh: '求 f(x) = x²/4 − x 的原函数，使其图像经过点 (6 | 5)。\n\n1. x²/4 变成 1/4 · x³/3 = x³/12。\n\n2. x 变成 x²/2。\n\n3. 所以 F(x) = x³/12 − x²/2 + C。\n\n4. 代入该点：F(6) = 216/12 − 36/2 + C = 18 − 18 + C = C。它应等于 5，所以 **C = 5**。\n\n5. 检验：F′(x) = 3x²/12 − 2x/2 = x²/4 − x。✓',
      en: 'Find the antiderivative of f(x) = x²/4 − x whose graph passes through the point (6 | 5).\n\n1. x²/4 becomes 1/4 · x³/3 = x³/12.\n\n2. x becomes x²/2.\n\n3. So F(x) = x³/12 − x²/2 + C.\n\n4. Put in the point: F(6) = 216/12 − 36/2 + C = 18 − 18 + C = C. It is to be 5, so **C = 5**.\n\n5. Check: F′(x) = 3x²/12 − 2x/2 = x²/4 − x. ✓'
    },
    deeper: {
      de: 'Die Ausnahme n = −1 ist interessant. Für f(x) = 1/x würde man durch null teilen. Eine Stammfunktion gibt es trotzdem, für x > 0 ist es der natürliche Logarithmus ln x. Weitere wichtige Paare: Zu cos x gehört sin x, zu sin x gehört −cos x, und eˣ ist seine eigene Stammfunktion.',
      zh: '例外 n = −1 很有意思。对 f(x) = 1/x，按公式就要除以零。但原函数仍然存在：x > 0 时，它是自然对数 ln x。其他重要的配对：cos x 的原函数是 sin x，sin x 的原函数是 −cos x，而 eˣ 是它自己的原函数。',
      en: 'The exception n = −1 is interesting. For f(x) = 1/x you would have to divide by zero. There is an antiderivative all the same: for x > 0 it is the natural logarithm ln x. Other important pairs: cos x goes with sin x, sin x goes with −cos x, and eˣ is its own antiderivative.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Stammfunktion von x² ist 2x.“', zh: '“x² 的原函数是 2x。”', en: '"The antiderivative of x² is 2x."' },
      fix: {
        de: 'Das ist die Ableitung, also die falsche Richtung. Richtig ist x³/3 + C, denn (x³/3)′ = x².',
        zh: '那是导数，方向反了。正确的是 x³/3 + C，因为 (x³/3)′ = x²。',
        en: 'That is the derivative, so the wrong direction. Correct is x³/3 + C, because (x³/3)′ = x².'
      }
    },
    {
      claim: { de: '„Es gibt genau eine Stammfunktion.“', zh: '“原函数只有一个。”', en: '"There is exactly one antiderivative."' },
      fix: {
        de: 'Es gibt unendlich viele, für jedes C eine. Erst eine Zusatzangabe wählt eine davon aus.',
        zh: '有无穷多个，每个 C 对应一个。要有附加条件才能选出其中一个。',
        en: 'There are infinitely many, one for each C. Only an extra piece of information picks one of them.'
      }
    },
    {
      claim: { de: '„Eine Stammfunktion von x · x² ist x²/2 · x³/3.“', zh: '“x · x² 的原函数是 x²/2 · x³/3。”', en: '"An antiderivative of x · x² is x²/2 · x³/3."' },
      fix: {
        de: 'Faktoren darf man nicht einzeln integrieren. Erst ausmultiplizieren: x · x² = x³, also x⁴/4.',
        zh: '不能对各个因子分别积分。先乘开：x · x² = x³，所以是 x⁴/4。',
        en: 'You must not integrate factors separately. Multiply out first: x · x² = x³, so x⁴/4.'
      }
    },
    {
      claim: { de: '„Der höhere Draht gehört zu einer größeren Funktion f.“', zh: '“更高的那条线对应更大的函数 f。”', en: '"The higher wire belongs to a larger function f."' },
      fix: {
        de: 'Alle vier Drähte gehören zu genau demselben f. Die Höhe des Drahtes sagt nichts über f, nur seine Steigung.',
        zh: '四条线对应的是同一个 f。线的高低与 f 无关，只有斜率才说明 f。',
        en: 'All four wires belong to exactly the same f. The height of the wire says nothing about f, only its slope does.'
      }
    }
  ],
  life: {
    de: 'Ein Navi, das kein Signal von Satelliten empfängt, misst nur Änderungen: Beschleunigungen und Drehungen. Aus der Beschleunigung gewinnt es durch Integrieren die Geschwindigkeit, daraus den Weg. Beide Male fehlt eine Konstante, nämlich die Geschwindigkeit und der Ort am Anfang. Darum müssen solche Geräte zuerst wissen, wo sie sind.\n\nAuch Kriminaltechniker rechnen so. Aus der Länge einer Bremsspur und der bekannten Verzögerung schließen sie rückwärts auf die Geschwindigkeit. Die Zusatzangabe lautet: Am Ende der Spur stand das Auto still.\n\nUnd beim Hausbau legt man fest, auf welcher Höhe „null“ liegt. Alle Maße im Plan beziehen sich darauf.\n\nIn der nächsten Lektion, **Die Fläche zwischen zwei Kurven**, benutzt du Stammfunktionen, um krumm begrenzte Flächen zu berechnen.',
    zh: '导航仪收不到卫星信号时，只能测量变化：加速度和转动。它对加速度积分得到速度，再积分得到路程。每次都缺一个常数，也就是开始时的速度和位置。所以这类设备必须先知道自己在哪里。\n\n事故鉴定人员也这样计算。他们根据刹车痕迹的长度和已知的减速度，倒推出车速。附加条件是：在痕迹的末端，车停下来了。\n\n盖房子时，也要先规定哪个高度算“零”，图纸上所有的尺寸都以它为准。\n\n下一课**两条曲线之间的面积**中，你将用原函数计算弯曲边界围成的面积。',
    en: 'A navigation device that receives no satellite signal only measures changes: accelerations and rotations. By integrating the acceleration it gets the velocity, and from that the distance. Each time a constant is missing, namely the velocity and the place at the start. That is why such devices must first know where they are.\n\nAccident investigators calculate in this way too. From the length of a skid mark and the known deceleration they work backwards to the speed. The extra piece of information is: at the end of the mark the car stood still.\n\nAnd when a house is built, you fix which height counts as "zero". All measurements in the plan refer to it.\n\nIn the next lesson, **The area between two curves**, you use antiderivatives to work out areas with curved boundaries.'
  },
  quiz: [
    {
      q: { de: 'Welche Funktion ist KEINE Stammfunktion von f(x) = 4x?', zh: '哪个函数不是 f(x) = 4x 的原函数？', en: 'Which function is NOT an antiderivative of f(x) = 4x?' },
      options: [{ de: '4x² + 1', zh: '4x² + 1', en: '4x² + 1' }, { de: '2x²', zh: '2x²', en: '2x²' }, { de: '2x² − 9', zh: '2x² − 9', en: '2x² − 9' }],
      answer: 0,
      explain: { de: '(4x² + 1)′ = 8x. Die beiden anderen ergeben 4x.', zh: '(4x² + 1)′ = 8x。另外两个求导都得 4x。', en: '(4x² + 1)′ = 8x. The other two give 4x.' }
    },
    {
      q: {
        de: 'Ein Auto beschleunigt so, dass v′(t) = 3 gilt (in m/s²). Bei t = 0 fährt es 5 m/s. Wie schnell ist es bei t = 4 s?',
        zh: '汽车加速，满足 v′(t) = 3（单位 m/s²）。t = 0 时速度是 5 m/s。t = 4 s 时速度是多少？',
        en: 'A car accelerates so that v′(t) = 3 (in m/s²). At t = 0 it moves at 5 m/s. How fast is it at t = 4 s?'
      },
      options: [{ de: '17 m/s', zh: '17 m/s', en: '17 m/s' }, { de: '12 m/s', zh: '12 m/s', en: '12 m/s' }, { de: '20 m/s', zh: '20 m/s', en: '20 m/s' }],
      answer: 0,
      explain: { de: 'v(t) = 3t + C mit C = 5. v(4) = 12 + 5 = 17.', zh: 'v(t) = 3t + C，C = 5。v(4) = 12 + 5 = 17。', en: 'v(t) = 3t + C with C = 5. v(4) = 12 + 5 = 17.' }
    },
    {
      q: {
        de: 'Eine Stammfunktion F von f steigt auf dem ganzen Intervall. Was weiß man über f?',
        zh: 'f 的一个原函数 F 在整个区间上递增。关于 f 能知道什么？',
        en: 'An antiderivative F of f rises on the whole interval. What do you know about f?'
      },
      options: [
        { de: 'f ist dort nirgends negativ.', zh: 'f 在那里处处不为负。', en: 'f is nowhere negative there.' },
        { de: 'f steigt dort auch.', zh: 'f 在那里也递增。', en: 'f rises there too.' },
        { de: 'F ist dort positiv.', zh: 'F 在那里是正的。', en: 'F is positive there.' }
      ],
      answer: 0,
      explain: {
        de: 'f ist die Steigung von F. Ob f selbst steigt und wie hoch F liegt, folgt daraus nicht.',
        zh: 'f 是 F 的斜率。由此推不出 f 自己是否递增，也推不出 F 有多高。',
        en: 'f is the slope of F. Whether f itself rises, and how high F lies, does not follow from this.'
      }
    }
  ],
  ledger: [
    { v: 0.92, calc: () => 125 / 12 - 12.5 + 3, note: 'F(5)' },
    { v: 1.92, calc: () => 125 / 12 - 12.5 + 4, note: '' },
    { v: 2.92, calc: () => 125 / 12 - 12.5 + 5, note: '' },
    { v: 3.92, calc: () => 125 / 12 - 12.5 + 6, note: '' },
    { v: 1.25, calc: () => 25 / 4 - 5, note: 'f(5)' },
    { v: 1.67, calc: () => 8 / 12 - 2 + 3, note: 'F(2)' },
    { v: 2.67, calc: () => 8 / 12 - 2 + 4, note: '' },
    { v: 3.67, calc: () => 8 / 12 - 2 + 5, note: '' },
    { v: 4.67, calc: () => 8 / 12 - 2 + 6, note: '' },
    { v: 1.33, calc: () => 0 - (8 / 12 - 2), note: 'difference' },
    { v: 18, calc: () => 216 / 12, note: '' },
    { v: 216, calc: () => 6 ** 3, note: '' },
    { v: 17, calc: () => 12 + 5, note: 'quiz' },
    { v: 36, calc: () => 36, note: '' },
    { v: 100, calc: () => 100, note: 'given' },
    { v: 50, calc: () => 50, note: 'given' },
    { v: 12, calc: () => 12, note: '' },
    { v: 20, calc: () => 20, note: 'distractor' }
  ]
});
