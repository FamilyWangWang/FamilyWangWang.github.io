/* F-D06 · Wissen: Steckbriefaufgabe: die Rutsche */
Lab.deep({
  id: 'F-D06',
  lead: {
    de: 'Sonst bekommst du eine Funktion und untersuchst ihren Graphen. Hier ist es umgekehrt: Du kennst Eigenschaften wie bei einem Steckbrief und suchst die passende Funktion.',
    zh: '平时是给你一个函数，让你研究图像。这里反过来：像“通缉令”那样只知道一些特征，要找出符合的函数。',
    en: 'Usually you are given a function and study its graph. Here it is the other way round: you know some properties, as on a wanted poster, and look for the function that fits.'
  },
  seen: {
    de: 'Eine Rutsche sollte von 3 m Höhe auf 1 m Höhe führen und oben wie unten waagerecht sein. Für jede Länge L gab es genau eine Funktion dritten Grades, die passte. Die rote Kugel zeigte die steilste Stelle.\n\n<table><tr><th>Länge L</th><th>steilste Steigung</th><th>Winkel</th></tr><tr><td>2,5 m</td><td>−1,2</td><td>50°</td></tr><tr><td>3 m</td><td>−1</td><td>45°</td></tr><tr><td>4 m</td><td>−0,75</td><td>37°</td></tr><tr><td>5 m</td><td>−0,6</td><td>31°</td></tr><tr><td>6 m</td><td>−0,5</td><td>27°</td></tr></table>\n\nDanach durfte die Rutsche oben schräg beginnen. Bei L = 4 m wurde sie mit f′(0) = −0,5 insgesamt flacher: Die steilste Steigung war −0,67. Mit f′(0) = −1 war sie gleich am Anfang mit −1 am steilsten.',
    zh: '滑梯要从 3 m 高降到 1 m 高，上下两端都水平。对每个长度 L，恰好有一个三次函数符合。红球标出最陡的位置。\n\n<table><tr><th>长度 L</th><th>最陡处斜率</th><th>角度</th></tr><tr><td>2.5 m</td><td>−1.2</td><td>50°</td></tr><tr><td>3 m</td><td>−1</td><td>45°</td></tr><tr><td>4 m</td><td>−0.75</td><td>37°</td></tr><tr><td>5 m</td><td>−0.6</td><td>31°</td></tr><tr><td>6 m</td><td>−0.5</td><td>27°</td></tr></table>\n\n然后上端可以倾斜。L = 4 m、f′(0) = −0.5 时整体更平缓：最陡处斜率为 −0.67。f′(0) = −1 时，一开始就最陡，斜率为 −1。',
    en: 'A slide was to lead from a height of 3 m to a height of 1 m and be horizontal at the top and at the bottom. For every length L there was exactly one function of degree three that fitted. The red ball showed the steepest place.\n\n<table><tr><th>length L</th><th>steepest slope</th><th>angle</th></tr><tr><td>2.5 m</td><td>−1.2</td><td>50°</td></tr><tr><td>3 m</td><td>−1</td><td>45°</td></tr><tr><td>4 m</td><td>−0.75</td><td>37°</td></tr><tr><td>5 m</td><td>−0.6</td><td>31°</td></tr><tr><td>6 m</td><td>−0.5</td><td>27°</td></tr></table>\n\nAfter that the slide was allowed to begin at a slant. At L = 4 m it became flatter overall with f′(0) = −0.5: the steepest slope was −0.67. With f′(0) = −1 it was steepest right at the beginning, with −1.'
  },
  why: {
    de: '**Warum braucht man genau so viele Bedingungen wie Koeffizienten?** Jede Bedingung nimmt der Kurve eine Freiheit weg. Weißt du nur, dass sie durch (0 | 3) geht, bleiben unendlich viele Möglichkeiten. Mit jeder weiteren Forderung werden es weniger. Bei vier Unbekannten bleibt nach vier unabhängigen Bedingungen genau eine Kurve übrig. Eine fünfte Forderung ginge meistens schief: Dann bräuchte man eine Funktion vom Grad 4.\n\n**Warum reicht hier keine Parabel?** Eine Parabel hat nur eine Stelle mit waagerechter Tangente, den Scheitel. Die Rutsche braucht zwei. Ihre Ableitung muss also zwei Nullstellen haben, das schafft erst eine quadratische Ableitung. Darum ist Grad 3 der kleinste mögliche.\n\n**Wie übersetzt man Wörter in Gleichungen?** Frage bei jeder Angabe: Geht es um eine Höhe, um eine Steigung oder um die Krümmung? Höhe heißt f, Steigung heißt f′, Krümmung heißt f″. „Oben waagerecht“ ist eine Aussage über die Steigung, also f′(0) = 0. „Endet auf 1 m“ ist eine Aussage über die Höhe, also f(L) = 1.\n\n**Warum liegt die steilste Stelle in der Mitte?** Die Steigung beginnt bei 0, wird negativ und kehrt zu 0 zurück. f′ ist eine Parabel mit den Nullstellen 0 und L. Ihr Scheitel liegt genau dazwischen, bei L/2. Dort ist f″ = 0, also ist es zugleich der Wendepunkt: Die Kurve wechselt von einer Rechtskurve in eine Linkskurve.\n\n**Warum −3/L?** Im Durchschnitt fällt die Rutsche 2 m auf L Metern, das ist die Steigung −2/L. Weil sie an den Enden flach ist, muss sie das in der Mitte aufholen. Bei dieser Form ist die Mitte genau anderthalbmal so steil wie der Durchschnitt: 1,5 · 2/L = 3/L.\n\n**Ein Vergleich:** Ein Schneider nimmt Maß an einigen Stellen, an Schulter, Taille und Ärmel. Aus wenigen Zahlen entsteht ein ganzer Anzug, weil der Schnitt vorher feststeht. Der Schnitt ist hier der Ansatz ax³ + bx² + cx + d.\n\n**Muss man wirklich alle vier Gleichungen auf einmal lösen?** Meistens nicht. Bedingungen an der Stelle x = 0 geben sofort zwei Zahlen: d ist die Höhe und c die Steigung bei 0. Deshalb legt man den Ursprung des Koordinatensystems klug, hier unter den Start der Rutsche. Es bleiben zwei Gleichungen für a und b.\n\n**Was tun, wenn es zu viele Lösungen gibt?** Dann fehlt eine Bedingung, oder zwei sagen dasselbe. „Hochpunkt bei x = 2“ und „waagerechte Tangente bei x = 2“ ergeben zum Beispiel dieselbe Gleichung. Suche in der Aufgabe nach weiteren Angaben, etwa nach einer Symmetrie. Eine Punktsymmetrie zum Ursprung streicht gleich alle geraden Exponenten.',
    zh: '**为什么条件的个数正好等于系数的个数？** 每个条件都从曲线那里拿走一份自由。如果只知道它经过 (0 | 3)，就有无穷多种可能。每多一个要求，可能性就少一些。四个未知数，在四个独立的条件之后恰好剩下一条曲线。第五个要求多半会失败：那就需要四次函数了。\n\n**为什么用抛物线不行？** 抛物线只有一处切线是水平的，就是顶点。滑梯需要两处。所以导数必须有两个零点，这至少要二次的导数才能做到。因此三次是最低的次数。\n\n**怎样把文字翻译成方程？** 对每条信息都问：说的是高度、斜率还是弯曲？高度是 f，斜率是 f′，弯曲是 f″。“上端水平”说的是斜率，所以 f′(0) = 0。“在 1 m 结束”说的是高度，所以 f(L) = 1。\n\n**为什么最陡处在中间？** 斜率从 0 开始，变成负数，又回到 0。f′ 是一条零点为 0 和 L 的抛物线，它的顶点正好在中间 L/2。那里 f″ = 0，所以也是拐点：曲线从向右弯变成向左弯。\n\n**为什么是 −3/L？** 平均来说，滑梯在 L 米内下降 2 m，斜率是 −2/L。因为两端很平，中间必须补回来。这种形状的中间恰好是平均的一倍半那么陡：1.5 · 2/L = 3/L。\n\n**打个比方：** 裁缝在肩、腰、袖几处量尺寸。用不多的几个数就能做出整套西装，因为裁剪的样式事先已经定好。这里的样式就是 ax³ + bx² + cx + d。\n\n**真的要同时解四个方程吗？** 多半不用。x = 0 处的条件立刻给出两个数：d 是 0 处的高度，c 是 0 处的斜率。所以要巧妙地选择坐标系的原点，这里放在滑梯起点的正下方。剩下的只是关于 a 和 b 的两个方程。\n\n**解太多怎么办？** 那就是缺一个条件，或者有两个条件说的是同一件事。例如“在 x = 2 处有极大值点”和“在 x = 2 处切线水平”给出同一个方程。再从题目里找别的信息，例如对称性。关于原点对称，就能一下子去掉所有偶数指数。',
    en: '**Why do you need exactly as many conditions as coefficients?** Every condition takes away one freedom from the curve. If you only know that it passes through (0 | 3), infinitely many possibilities remain. With every further demand there are fewer. With four unknowns, exactly one curve is left after four independent conditions. A fifth demand would usually fail: then you would need a function of degree 4.\n\n**Why is a parabola not enough here?** A parabola has only one place with a horizontal tangent, the vertex. The slide needs two. So its derivative must have two zeros, and only a quadratic derivative can do that. That is why degree 3 is the lowest possible.\n\n**How do you translate words into equations?** For every piece of information ask: is it about a height, a slope or the bending? Height means f, slope means f′, bending means f″. "Horizontal at the top" is a statement about the slope, so f′(0) = 0. "Ends at 1 m" is a statement about the height, so f(L) = 1.\n\n**Why is the steepest place in the middle?** The slope begins at 0, becomes negative and returns to 0. f′ is a parabola with the zeros 0 and L. Its vertex lies exactly between them, at L/2. There f″ = 0, so it is also the point of inflection: the curve changes from a right-hand bend to a left-hand bend.\n\n**Why −3/L?** On average the slide falls 2 m over L metres, that is the slope −2/L. Because it is flat at the ends, it must catch up in the middle. For this shape the middle is exactly one and a half times as steep as the average: 1.5 · 2/L = 3/L.\n\n**A comparison:** a tailor takes measurements at a few places, at the shoulder, waist and sleeve. A whole suit is made from a few numbers, because the pattern is fixed beforehand. Here the pattern is the form ax³ + bx² + cx + d.\n\n**Must you really solve all four equations at once?** Usually not. Conditions at the place x = 0 give two numbers at once: d is the height and c the slope at 0. That is why you choose the origin of the coordinate system cleverly, here below the start of the slide. Two equations for a and b are left.\n\n**What if there are too many solutions?** Then a condition is missing, or two of them say the same thing. "Maximum at x = 2" and "horizontal tangent at x = 2", for example, give the same equation. Look for more information in the problem, for instance a symmetry. Point symmetry about the origin removes all even exponents at once.'
  },
  formula: {
    intro: {
      de: 'Für eine Rutsche, die oben und unten waagerecht ist, liefert das Gleichungssystem:',
      zh: '对上下两端都水平的滑梯，方程组给出：',
      en: 'For a slide that is horizontal at the top and at the bottom the system of equations gives:'
    },
    eq: 'f(x) = 4/L³ · x³ − 6/L² · x² + 3    f′(L/2) = −3/L',
    read: {
      de: 'f von x ist vier durch L hoch drei mal x hoch drei minus sechs durch L Quadrat mal x Quadrat plus drei.',
      zh: 'f(x) 等于 4 除以 L 的三次方乘 x 的三次方，减去 6 除以 L 的平方乘 x 的平方，再加 3。',
      en: 'f of x is four over L cubed times x cubed minus six over L squared times x squared plus three.'
    },
    symbols: [
      ['L', { de: 'Länge am Boden in m', zh: '水平长度，单位 m', en: 'length on the ground in m' }],
      ['f(x)', { de: 'Höhe in m', zh: '高度，单位 m', en: 'height in m' }],
      ['f′(L/2)', { de: 'Steigung in der Mitte', zh: '中点的斜率', en: 'slope in the middle' }]
    ],
    example: {
      de: 'Gesucht ist eine Funktion dritten Grades mit dem Tiefpunkt (0 | 0) und dem Hochpunkt (2 | 4).\n\n1. Ansatz: f(x) = ax³ + bx² + cx + d. Aus f(0) = 0 und f′(0) = 0 folgen d = 0 und c = 0.\n\n2. f(2) = 4 ergibt 8a + 4b = 4. f′(2) = 0 ergibt 12a + 4b = 0.\n\n3. Abziehen: 4a = −4, also a = −1 und b = 3. Damit ist **f(x) = −x³ + 3x²**.\n\n4. Probe: f(2) = −8 + 12 = 4. f″(x) = −6x + 6 ist bei 0 positiv (Tiefpunkt) und bei 2 negativ (Hochpunkt). Es passt.',
      zh: '求一个三次函数，极小值点为 (0 | 0)，极大值点为 (2 | 4)。\n\n1. 设 f(x) = ax³ + bx² + cx + d。由 f(0) = 0 和 f′(0) = 0 得 d = 0，c = 0。\n\n2. f(2) = 4 得 8a + 4b = 4。f′(2) = 0 得 12a + 4b = 0。\n\n3. 相减：4a = −4，所以 a = −1，b = 3。于是 **f(x) = −x³ + 3x²**。\n\n4. 检验：f(2) = −8 + 12 = 4。f″(x) = −6x + 6 在 0 处为正（极小值点），在 2 处为负（极大值点）。符合。',
      en: 'Find a function of degree three with the minimum (0 | 0) and the maximum (2 | 4).\n\n1. Set f(x) = ax³ + bx² + cx + d. From f(0) = 0 and f′(0) = 0 it follows that d = 0 and c = 0.\n\n2. f(2) = 4 gives 8a + 4b = 4. f′(2) = 0 gives 12a + 4b = 0.\n\n3. Subtract: 4a = −4, so a = −1 and b = 3. So **f(x) = −x³ + 3x²**.\n\n4. Check: f(2) = −8 + 12 = 4. f″(x) = −6x + 6 is positive at 0 (minimum) and negative at 2 (maximum). It fits.'
    },
    deeper: {
      de: 'Eine waagerechte Tangente ist nur eine notwendige Bedingung. Aus f′(2) = 0 folgt noch nicht, dass dort wirklich ein Hochpunkt liegt. Es könnte auch ein Tiefpunkt oder ein Sattelpunkt sein. Darum gehört die Probe am Ende dazu. Manchmal zeigt sie, dass es die gesuchte Funktion gar nicht gibt.\n\nSoll eine Verbindung ganz ruckfrei sein, verlangt man auch, dass die Krümmung passt: f″ muss an den Enden 0 sein. Das sind zwei Bedingungen mehr, also braucht man den Grad 5. Bei Eisenbahnen ist das wichtig, denn ein Sprung in der Krümmung bedeutet einen Sprung in der Seitenkraft.',
      zh: '切线水平只是必要条件。由 f′(2) = 0 还不能断定那里真是极大值点，也可能是极小值点或鞍点。所以最后一定要检验。有时会发现，要找的函数根本不存在。\n\n如果连接处要完全平顺，还要求弯曲程度也接得上：两端的 f″ 必须为 0。这又多了两个条件，所以需要五次函数。对铁路来说这很重要，因为弯曲程度突变，就意味着侧向力突变。',
      en: 'A horizontal tangent is only a necessary condition. From f′(2) = 0 it does not yet follow that there really is a maximum there. It could also be a minimum or a saddle point. That is why the check at the end is part of the job. Sometimes it shows that the function you want does not exist at all.\n\nIf a connection is to be completely free of jerks, you also demand that the bending fits: f″ must be 0 at the ends. That is two more conditions, so you need degree 5. For railways this is important, because a jump in the bending means a jump in the sideways force.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Grad 3, also drei Bedingungen.“', zh: '“三次，所以三个条件。”', en: '"Degree 3, so three conditions."' },
      fix: {
        de: 'Auch die Zahl ohne x ist unbekannt. ax³ + bx² + cx + d hat vier Koeffizienten.',
        zh: '不带 x 的那个数也是未知的。ax³ + bx² + cx + d 有四个系数。',
        en: 'The number without x is unknown too. ax³ + bx² + cx + d has four coefficients.'
      }
    },
    {
      claim: { de: '„Ein Hochpunkt (2 | 5) liefert nur eine Gleichung.“', zh: '“极大值点 (2 | 5) 只给出一个方程。”', en: '"A maximum (2 | 5) supplies only one equation."' },
      fix: {
        de: 'Er liefert zwei: f(2) = 5 für den Punkt und f′(2) = 0 für die waagerechte Tangente.',
        zh: '它给出两个：f(2) = 5 表示点，f′(2) = 0 表示水平切线。',
        en: 'It supplies two: f(2) = 5 for the point and f′(2) = 0 for the horizontal tangent.'
      }
    },
    {
      claim: { de: '„f′(4) = 0 bedeutet 64a + 16b + 4c + d = 0.“', zh: '“f′(4) = 0 就是 64a + 16b + 4c + d = 0。”', en: '"f′(4) = 0 means 64a + 16b + 4c + d = 0."' },
      fix: {
        de: 'Das wäre f(4) = 0. Leite zuerst ab: f′(x) = 3ax² + 2bx + c, also 48a + 8b + c = 0.',
        zh: '那是 f(4) = 0。先求导：f′(x) = 3ax² + 2bx + c，所以 48a + 8b + c = 0。',
        en: 'That would be f(4) = 0. Differentiate first: f′(x) = 3ax² + 2bx + c, so 48a + 8b + c = 0.'
      }
    },
    {
      claim: { de: '„Das Gleichungssystem ist gelöst, also bin ich fertig.“', zh: '“方程组解出来了，所以做完了。”', en: '"The system of equations is solved, so I am finished."' },
      fix: {
        de: 'Prüfe noch, ob ein verlangter Hochpunkt nicht in Wahrheit ein Tiefpunkt ist. Beide erfüllen f′ = 0.',
        zh: '还要检验要求的极大值点会不会其实是极小值点。两者都满足 f′ = 0。',
        en: 'Check whether a required maximum is not really a minimum. Both satisfy f′ = 0.'
      }
    }
  ],
  life: {
    de: 'Straßenplaner lösen solche Aufgaben ständig. Eine Autobahnausfahrt muss ohne Knick aus der Fahrbahn herausführen, deshalb müssen Lage und Richtung stimmen. Auch Achterbahnen, Skischanzen und Halfpipes entstehen aus Bedingungen für Höhe, Steigung und Krümmung.\n\nBeim Zeichnen am Computer steckt dieselbe Idee in jeder Schrift. Die Umrisse der Buchstaben bestehen aus kurzen Kurvenstücken dritten oder zweiten Grades. Für jedes Stück sind Anfang, Ende und die Richtungen dort festgelegt. In Trickfilmen legt man wichtige Stellungen einer Figur fest, und das Programm berechnet dazwischen weiche Übergänge.\n\nIn der nächsten Lektion **Seerosen: logistisches Wachstum** geht es um eine Funktion, deren Form nicht aus einzelnen Punkten folgt, sondern aus einem Gesetz für ihr Wachstum.',
    zh: '道路设计师经常解这样的题。高速公路的出口必须没有折角地离开主路，所以位置和方向都要对上。过山车、滑雪跳台和 U 形池也是根据高度、斜率和弯曲的条件设计出来的。\n\n电脑绘图里，每一种字体都用到同样的想法。字母的轮廓由许多小段的三次或二次曲线组成，每一段都规定了起点、终点和那里的方向。在动画片里，人们定下人物的几个关键姿势，程序就算出中间平滑的过渡。\n\n在下一课**睡莲：逻辑斯蒂增长**中，函数的形状不是由几个点决定的，而是由增长的规律决定的。',
    en: 'Road planners solve such problems all the time. A motorway exit must leave the road without a kink, so position and direction have to match. Roller coasters, ski jumps and half-pipes, too, are made from conditions for height, slope and bending.\n\nIn computer drawing the same idea is found in every font. The outlines of the letters consist of short pieces of curve of degree three or two. For each piece the beginning, the end and the directions there are fixed. In animated films the important poses of a character are fixed, and the program works out smooth transitions between them.\n\nIn the next lesson, **Water lilies: logistic growth**, you meet a function whose shape does not follow from single points but from a law for its growth.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Parabel y = ax² + bx + c soll durch drei gegebene Punkte gehen, die nicht auf einer Geraden liegen und verschiedene x-Werte haben. Wie viele solche Parabeln gibt es?',
        zh: '抛物线 y = ax² + bx + c 要经过三个给定的点，它们不在一条直线上，x 值各不相同。这样的抛物线有几条？',
        en: 'A parabola y = ax² + bx + c is to pass through three given points that do not lie on a straight line and have different x-values. How many such parabolas are there?'
      },
      options: [{ de: 'genau eine', zh: '恰好一条', en: 'exactly one' }, { de: 'drei', zh: '三条', en: 'three' }, { de: 'unendlich viele', zh: '无穷多条', en: 'infinitely many' }],
      answer: 0,
      explain: { de: 'Drei Unbekannte und drei unabhängige Gleichungen.', zh: '三个未知数，三个独立的方程。', en: 'Three unknowns and three independent equations.' }
    },
    {
      q: {
        de: 'Eine Rutsche wie im Labor (oben und unten waagerecht, von 3 m auf 1 m) ist 10 m lang. Wie groß ist die steilste Steigung?',
        zh: '一架和实验里一样的滑梯（两端水平，从 3 m 到 1 m）长 10 m。最陡处的斜率是多少？',
        en: 'A slide like the one in the lab (horizontal at both ends, from 3 m to 1 m) is 10 m long. What is the steepest slope?'
      },
      options: [{ de: '−0,2', zh: '−0.2', en: '−0.2' }, { de: '−0,3', zh: '−0.3', en: '−0.3' }, { de: '−3', zh: '−3', en: '−3' }],
      answer: 1,
      explain: { de: '−3/L = −3/10. Die mittlere Steigung wäre −0,2.', zh: '−3/L = −3/10。平均斜率才是 −0.2。', en: '−3/L = −3/10. The average slope would be −0.2.' }
    },
    {
      q: {
        de: 'Der Graph einer Funktion dritten Grades ist punktsymmetrisch zum Ursprung. Welcher Ansatz passt?',
        zh: '一个三次函数的图像关于原点对称。怎样设？',
        en: 'The graph of a function of degree three has point symmetry about the origin. Which form fits?'
      },
      options: [{ de: 'ax³ + bx²', zh: 'ax³ + bx²', en: 'ax³ + bx²' }, { de: 'ax³ + d', zh: 'ax³ + d', en: 'ax³ + d' }, { de: 'ax³ + cx', zh: 'ax³ + cx', en: 'ax³ + cx' }],
      answer: 2,
      explain: { de: 'Es kommen nur ungerade Exponenten vor.', zh: '只出现奇数指数。', en: 'Only odd exponents occur.' }
    }
  ],
  ledger: [
    { v: -1.2, calc: () => -3 / 2.5, note: '' },
    { v: -0.75, calc: () => -3 / 4, note: '' },
    { v: -0.6, calc: () => -3 / 5, note: '' },
    { v: -0.5, calc: () => -3 / 6, note: '' },
    { v: 50, calc: () => Math.atan(1.2) * 180 / Math.PI, note: '' },
    { v: 37, calc: () => Math.atan(0.75) * 180 / Math.PI, note: '' },
    { v: 31, calc: () => Math.atan(0.6) * 180 / Math.PI, note: '' },
    { v: 27, calc: () => Math.atan(0.5) * 180 / Math.PI, note: '' },
    { v: 45, calc: () => Math.atan(1) * 180 / Math.PI, note: '' },
    { v: -0.67, calc: () => 3 * 0.03125 * (4 / 3) ** 2 - 0.25 * (4 / 3) - 0.5, note: 'm0=-0.5' },
    { v: 1.5, calc: () => 1.5, note: '' },
    { v: 64, calc: () => 4 ** 3, note: '' },
    { v: 48, calc: () => 3 * 16, note: '' },
    { v: 16, calc: () => 16, note: '' },
    { v: 12, calc: () => 3 * 4, note: '' },
    { v: 2.5, calc: () => 2.5, note: '' },
    { v: -0.3, calc: () => -3 / 10, note: '' },
    { v: -0.2, calc: () => -2 / 10, note: '' },
    { v: 10, calc: () => 10, note: 'given' },
    { v: 8, calc: () => 8, note: '' }
  ]
});
