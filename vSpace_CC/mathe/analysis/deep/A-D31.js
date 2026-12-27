/* A-D31 · Wissen: Newton-Verfahren: Nullstellen mit Tangenten */
Lab.deep({
  id: 'A-D31',
  lead: {
    de: 'Viele Gleichungen lassen sich nicht nach x auflösen. Das [[newton_verfahren]] findet trotzdem Lösungen: Es rutscht auf Tangenten zur Achse, immer wieder, und ist nach wenigen Schritten erstaunlich genau.',
    zh: '很多方程无法直接解出 x。[[newton_verfahren]]仍能找到解：它沿着切线滑到横轴，反复进行，几步之后就精确得惊人。',
    en: 'Many equations cannot be solved for x. The [[newton_verfahren]] still finds solutions: it slides along tangents to the axis, again and again, and is surprisingly accurate after a few steps.'
  },
  seen: {
    de: 'Gesucht war die positive [[nullstelle]] von f(x) = x² − 2. Du hast bei x₀ = 3 angefangen und mit dem Regler **Schritte** vier Tangenten angelegt:\n\n<table><tr><th>Schritt</th><th>Näherung</th><th>Abstand zu √2</th></tr><tr><td>0</td><td>3</td><td>1,58579</td></tr><tr><td>1</td><td>1,83333</td><td>0,41912</td></tr><tr><td>2</td><td>1,46212</td><td>0,04791</td></tr><tr><td>3</td><td>1,41500</td><td>0,00078</td></tr><tr><td>4</td><td>1,41421</td><td>0,0000002</td></tr></table>\n\nZuerst schrumpft der Abstand gemächlich, dann rasend schnell.\n\nDanach ging es ums Scheitern. Bei x₀ = 0 liegt der tiefste Punkt der Parabel, dort ist die Tangente waagerecht. Bei der zweiten Funktion f(x) = x³ − 2x + 2 führte der Start bei 0 zu 1, von dort zurück zu 0 und immer so weiter. Mit dem Startwert −3 fand das Verfahren dagegen nach vier Schritten −1,76933, nahe an der einzigen Nullstelle −1,76929.',
    zh: '要找的是 f(x) = x² − 2 的正[[nullstelle]]。你从 x₀ = 3 开始，用**步数**滑块作了四条切线：\n\n<table><tr><th>步</th><th>近似值</th><th>与 √2 的距离</th></tr><tr><td>0</td><td>3</td><td>1.58579</td></tr><tr><td>1</td><td>1.83333</td><td>0.41912</td></tr><tr><td>2</td><td>1.46212</td><td>0.04791</td></tr><tr><td>3</td><td>1.41500</td><td>0.00078</td></tr><tr><td>4</td><td>1.41421</td><td>0.0000002</td></tr></table>\n\n距离起初缩小得不紧不慢，后来快得惊人。\n\n接着看失败的情形。x₀ = 0 处是抛物线的最低点，那里切线是水平的。对第二个函数 f(x) = x³ − 2x + 2，从 0 出发到 1，再从 1 回到 0，一直重复。而从初始值 −3 出发，四步后得到 −1.76933，已经很接近唯一的零点 −1.76929。',
    en: 'We were looking for the positive [[nullstelle]] of f(x) = x² − 2. You started at x₀ = 3 and drew four tangents with the slider **Steps**:\n\n<table><tr><th>step</th><th>approximation</th><th>distance to √2</th></tr><tr><td>0</td><td>3</td><td>1.58579</td></tr><tr><td>1</td><td>1.83333</td><td>0.41912</td></tr><tr><td>2</td><td>1.46212</td><td>0.04791</td></tr><tr><td>3</td><td>1.41500</td><td>0.00078</td></tr><tr><td>4</td><td>1.41421</td><td>0.0000002</td></tr></table>\n\nAt first the distance shrinks at a leisurely pace, then at breakneck speed.\n\nAfter that it was about failure. At x₀ = 0 the parabola has its lowest point, and the tangent is horizontal there. With the second function f(x) = x³ − 2x + 2, starting at 0 led to 1, from there back to 0 and so on for ever. With the starting value −3, however, the method found −1.76933 after four steps, close to the only zero −1.76929.'
  },
  why: {
    de: '**Die Idee:** Ganz nah an einer Stelle sieht jeder glatte Graph wie eine Gerade aus. Diese Gerade ist die [[tangente]]. Für eine Gerade ist es leicht, die Nullstelle zu berechnen. Also ersetzt man den schwierigen Graphen durch die einfache Tangente und nimmt deren Nullstelle als neue, bessere Näherung.\n\n**Woher kommt die Formel?** Vom Punkt auf dem Graphen bis zur Achse muss man um f(xₙ) hinunter. Die Tangente fällt nach links pro Längeneinheit um f′(xₙ). Man muss also f(xₙ) / f′(xₙ) Einheiten nach links gehen. Bei x₀ = 3 sind das 7/6 ≈ 1,17, und man landet bei 1,83. Ist der Quotient negativ, geht man nach rechts. Um die Richtung kümmert sich das Vorzeichen von selbst.\n\n**Warum wird es so schnell genau?** Der Fehler entsteht nur, weil sich der Graph von der Tangente wegkrümmt. Je kürzer der Schritt, desto weniger macht das aus, und zwar quadratisch: Halber Abstand bedeutet ein Viertel des Fehlers. Für x² − 2 ist der neue Fehler gleich dem alten Fehler zum Quadrat, geteilt durch 2xₙ. Aus 0,04791 wird so 0,0023 / 2,924 ≈ 0,00078, genau wie in der Tabelle.\n\n**Warum kann es schiefgehen?** Weit weg von der Nullstelle hat die Tangente mit dem Graphen dort nichts zu tun. Ist sie sehr flach, schießt der nächste Wert weit hinaus. Bei x³ − 2x + 2 passen die Tangenten bei 0 und 1 zufällig so zusammen, dass sie sich gegenseitig den Ball zuspielen.\n\n**Ein Vergleich:** Du suchst im Nebel den Fluss im Tal. Du spürst nur, wie steil der Hang unter deinen Füßen ist, und schätzt, wie weit es noch ist, wenn es so weitergeht. Dort angekommen, schätzt du neu. An einem gleichmäßigen Hang klappt das prima, auf einer flachen Stufe führt es dich in die Irre.\n\n**Praktischer Rat:** Verschaffe dir zuerst mit ein paar Funktionswerten einen Überblick. Wechselt f zwischen zwei Stellen das Vorzeichen, liegt bei einer Funktion ohne Sprünge dazwischen eine Nullstelle. Beginne dort in der Nähe.\n\n**Wann hört man auf?** Den genauen Wert kennt man ja nicht. Man vergleicht deshalb zwei Näherungen, die aufeinander folgen. Ändern sich die ersten fünf Nachkommastellen nicht mehr, reicht das für fünf Stellen fast immer aus. Zur Sicherheit setzt man das Ergebnis in f ein: Es muss fast null herauskommen.\n\n**Was kostet ein Schritt?** Man braucht eine Funktion, eine Ableitung und eine Division. Vergleiche das mit dem Halbieren: Man kennt ein Intervall mit Vorzeichenwechsel und teilt es immer wieder in der Mitte. Das klappt sicher, aber pro Schritt gewinnt man nur den Faktor 2. Für sechs Nachkommastellen braucht man etwa 20 Schritte, mit Newton oft nur vier oder fünf. Gute Programme verbinden beides: Sie halbieren, bis sie nah dran sind, und wechseln dann zu Tangenten.',
    zh: '**想法：** 凑得足够近，任何光滑的图像看起来都像一条直线。这条直线就是[[tangente]]。直线的零点很容易算。所以用简单的切线代替复杂的图像，把切线的零点当作新的、更好的近似值。\n\n**公式从哪里来？** 从图像上的点到横轴要下降 f(xₙ)。沿切线向左，每单位长度下降 f′(xₙ)。所以要向左走 f(xₙ) / f′(xₙ) 个单位。x₀ = 3 时是 7/6 ≈ 1.17，于是到达 1.83。如果这个商是负的，就向右走。方向由符号自动决定。\n\n**为什么这么快就精确了？** 误差只来自图像弯离切线。步子越短，影响越小，而且是按平方缩小：距离减半，误差变成四分之一。对 x² − 2，新误差等于旧误差的平方除以 2xₙ。0.04791 就变成 0.0023 / 2.924 ≈ 0.00078，正如表中所示。\n\n**为什么会失败？** 离零点很远时，切线和零点附近的图像没有什么关系。如果切线很平，下一个值会飞得很远。对 x³ − 2x + 2，0 和 1 处的两条切线碰巧配成一对，互相把球踢来踢去。\n\n**打个比方：** 你在大雾里找山谷里的河。你只能感觉脚下的坡有多陡，并估计照这样下去还有多远。走到那里再重新估计。在均匀的山坡上这很管用，在平台上就会把你引错方向。\n\n**实用建议：** 先算几个函数值，大致了解情况。如果 f 在两个位置之间变号，而且函数没有跳跃，中间就有零点。从那附近开始。\n\n**什么时候停？** 准确值我们并不知道。所以比较前后两个近似值：如果小数点后前五位不再变化，要精确到五位几乎总是够了。为保险起见，把结果代入 f：应该几乎为零。\n\n**每一步要花多少工夫？** 要算一次函数值、一次导数和一次除法。和二分法比较一下：已知一个两端变号的区间，不断从中间分开。这个方法一定成功，但每步只提高 2 倍精度。要六位小数大约需要 20 步，用牛顿法往往只要四五步。好的程序把两者结合起来：先二分，靠近后再改用切线。',
    en: '**The idea:** very close to a place, every smooth graph looks like a straight line. This line is the [[tangente]]. For a straight line it is easy to calculate the zero. So you replace the difficult graph by the simple tangent and take its zero as a new, better approximation.\n\n**Where does the formula come from?** From the point on the graph down to the axis you must descend by f(xₙ). Going left, the tangent falls by f′(xₙ) per unit of length. So you have to go f(xₙ) / f′(xₙ) units to the left. At x₀ = 3 this is 7/6 ≈ 1.17, and you land at 1.83. If the quotient is negative, you go to the right. The sign takes care of the direction by itself.\n\n**Why does it become accurate so quickly?** The error arises only because the graph bends away from the tangent. The shorter the step, the less this matters, and it does so quadratically: half the distance means a quarter of the error. For x² − 2 the new error equals the old error squared, divided by 2xₙ. So 0.04791 becomes 0.0023 / 2.924 ≈ 0.00078, exactly as in the table.\n\n**Why can it go wrong?** Far away from the zero, the tangent has nothing to do with the graph near the zero. If it is very flat, the next value shoots far out. For x³ − 2x + 2 the tangents at 0 and 1 happen to fit together so that they pass the ball back and forth.\n\n**A comparison:** in the fog you are looking for the river in the valley. You only feel how steep the slope is under your feet and estimate how far it is if it goes on like this. Once there, you estimate again. On an even slope this works very well, on a flat terrace it leads you astray.\n\n**Practical advice:** first get an overview with a few values of the function. If f changes sign between two places, a function without jumps has a zero in between. Start near there.\n\n**When do you stop?** You do not know the exact value, after all. So you compare two successive approximations. If the first five decimal places no longer change, that is almost always enough for five places. To be safe you put the result into f: it must come out almost zero.\n\n**What does one step cost?** You need one value of the function, one derivative and one division. Compare this with halving: you know an interval with a change of sign and keep dividing it in the middle. That is certain to work, but each step only gains a factor of 2. For six decimal places you need about 20 steps, with Newton often only four or five. Good programs combine both: they halve until they are close and then switch to tangents.'
  },
  formula: {
    intro: { de: 'Wähle einen Startwert x₀ in der Nähe der Nullstelle und wiederhole:', zh: '在零点附近选一个初始值 x₀，然后重复：', en: 'Choose a starting value x₀ near the zero and repeat:' },
    eq: 'xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ) ,  f′(xₙ) ≠ 0',
    read: {
      de: 'Die nächste Näherung ist die alte minus Funktionswert geteilt durch Ableitung.',
      zh: '下一个近似值等于旧值减去函数值除以导数。',
      en: 'The next approximation is the old one minus the value of the function divided by the derivative.'
    },
    symbols: [
      ['xₙ', { de: 'Näherung nach n Schritten', zh: 'n 步后的近似值', en: 'approximation after n steps' }],
      ['f(xₙ)', { de: 'Höhe des Graphen dort', zh: '图像在那里的高度', en: 'height of the graph there' }],
      ['f′(xₙ)', { de: 'Steigung der Tangente dort', zh: '那里切线的斜率', en: 'slope of the tangent there' }]
    ],
    example: {
      de: 'Gesucht ist √10, also die positive Nullstelle von f(x) = x² − 10. Startwert x₀ = 3, denn 3² = 9 ist nah an 10.\n\n1. f(3) = −1 und f′(3) = 6. x₁ = 3 + 1/6 ≈ 3,16667.\n\n2. f(3,16667) ≈ 0,02778 und f′ ≈ 6,33333. x₂ ≈ 3,16667 − 0,00439 = **3,16228**.\n\n3. Probe: 3,16228² ≈ 10,00001. Zwei Schritte genügen für fünf Nachkommastellen.',
      zh: '求 √10，即 f(x) = x² − 10 的正零点。初始值取 x₀ = 3，因为 3² = 9 接近 10。\n\n1. f(3) = −1，f′(3) = 6。x₁ = 3 + 1/6 ≈ 3.16667。\n\n2. f(3.16667) ≈ 0.02778，f′ ≈ 6.33333。x₂ ≈ 3.16667 − 0.00439 = **3.16228**。\n\n3. 检验：3.16228² ≈ 10.00001。两步就得到小数点后五位。',
      en: 'We want √10, the positive zero of f(x) = x² − 10. Starting value x₀ = 3, because 3² = 9 is close to 10.\n\n1. f(3) = −1 and f′(3) = 6. x₁ = 3 + 1/6 ≈ 3.16667.\n\n2. f(3.16667) ≈ 0.02778 and f′ ≈ 6.33333. x₂ ≈ 3.16667 − 0.00439 = **3.16228**.\n\n3. Check: 3.16228² ≈ 10.00001. Two steps are enough for five decimal places.'
    },
    deeper: {
      de: 'Für Quadratwurzeln wird die Formel besonders schön. Mit f(x) = x² − a ist x − (x² − a)/(2x) = (x + a/x)/2. Man nimmt also den Mittelwert von x und a/x. Ist x zu groß, dann ist a/x zu klein, und die Wurzel liegt dazwischen. Anschaulich ist das ein Rechteck mit der Fläche a und den Seiten x und a/x, das Schritt für Schritt zum Quadrat wird.',
      zh: '求平方根时，公式特别漂亮。取 f(x) = x² − a，则 x − (x² − a)/(2x) = (x + a/x)/2，也就是取 x 和 a/x 的平均值。如果 x 太大，a/x 就太小，而平方根在两者之间。形象地说：一个面积为 a、边长为 x 和 a/x 的长方形，一步一步变成正方形。',
      en: 'For square roots the formula becomes especially neat. With f(x) = x² − a, x − (x² − a)/(2x) = (x + a/x)/2. So you take the mean of x and a/x. If x is too large, a/x is too small, and the root lies in between. You can picture a rectangle with the area a and the sides x and a/x that turns into a square step by step.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man rechnet xₙ − f′(xₙ) / f(xₙ).“', zh: '“应该算 xₙ − f′(xₙ) / f(xₙ)。”', en: '"You calculate xₙ − f′(xₙ) / f(xₙ)."' },
      fix: {
        de: 'Der Bruch ist umgedreht. Merkhilfe: Nahe an der Nullstelle ist f fast 0, dann muss auch der Schritt fast 0 sein. Also gehört f nach oben.',
        zh: '分式颠倒了。记忆方法：靠近零点时 f 几乎为 0，步长也应该几乎为 0，所以 f 在分子上。',
        en: 'The fraction is upside down. A hint: close to the zero f is almost 0, so the step must be almost 0 too. So f belongs on top.'
      }
    },
    {
      claim: { de: '„Das Verfahren findet immer eine Lösung.“', zh: '“这个方法总能找到解。”', en: '"The method always finds a solution."' },
      fix: {
        de: 'Nicht mit jedem Startwert. x³ − 2x + 2 pendelt von 0 aus ewig zwischen 0 und 1.',
        zh: '不是每个初始值都行。x³ − 2x + 2 从 0 出发，会永远在 0 和 1 之间来回。',
        en: 'Not with every starting value. From 0, x³ − 2x + 2 swings between 0 and 1 for ever.'
      }
    },
    {
      claim: { de: '„Es findet immer die nächstgelegene Nullstelle.“', zh: '“它总是找到最近的零点。”', en: '"It always finds the nearest zero."' },
      fix: {
        de: 'Meist schon, aber nicht sicher. Eine flache Tangente kann weit an der nächsten Nullstelle vorbei zu einer anderen führen.',
        zh: '多数时候是，但不一定。一条平缓的切线可能越过最近的零点，跑到另一个零点去。',
        en: 'Often, but not for certain. A flat tangent can lead far past the nearest zero to another one.'
      }
    },
    {
      claim: { de: '„Man muss sehr nah an der Nullstelle starten.“', zh: '“必须从离零点很近的地方开始。”', en: '"You must start very close to the zero."' },
      fix: {
        de: 'Für x² − 2 klappt jeder positive Startwert. Von weit weg braucht das Verfahren nur ein paar Schritte mehr, weil es den Abstand anfangs etwa halbiert.',
        zh: '对 x² − 2，任何正的初始值都行。离得远只是多走几步，因为开始时每步大约把距离减半。',
        en: 'For x² − 2 every positive starting value works. From far away the method only needs a few more steps, because at first it roughly halves the distance.'
      }
    }
  ],
  life: {
    de: 'Schon vor fast 4000 Jahren rechnete man in Babylon Wurzeln nach einem ähnlichen Muster aus: Man nimmt den Mittelwert von x und 2/x. Das ist genau das Newton-Verfahren für x² − 2. Isaac Newton beschrieb die Idee im 17. Jahrhundert für allgemeinere Gleichungen, Joseph Raphson machte daraus die Formel, die wir heute benutzen.\n\nViele Taschenrechner und Computerprogramme lösen Gleichungen mit solchen Näherungen. Ein Beispiel ist der Ort eines Planeten auf seiner Bahn: Die Kepler-Gleichung dafür lässt sich nicht nach dem gesuchten Winkel auflösen. Ein paar Newton-Schritte genügen aber für hohe Genauigkeit.\n\nIn der nächsten Lektion, **Flächen aus Streifen: Ober- und Untersumme**, beginnt die Integralrechnung.',
    zh: '大约 4000 年前，巴比伦人就用类似的办法算平方根：取 x 和 2/x 的平均值。对 x² − 2 来说，这正是牛顿法。17 世纪，艾萨克·牛顿把这个想法用到更一般的方程上，约瑟夫·拉弗森则把它写成了我们今天用的公式。\n\n许多计算器和电脑程序都用这种逐步逼近的办法解方程。比如行星在轨道上的位置：相应的开普勒方程无法直接解出要求的角，但走几步牛顿法就能得到很高的精度。\n\n下一课**用长条拼面积：上和与下和**将开始积分学。',
    en: 'Almost 4000 years ago people in Babylon worked out roots by a similar pattern: you take the mean of x and 2/x. That is exactly Newton’s method for x² − 2. Isaac Newton described the idea for more general equations in the 17th century, and Joseph Raphson turned it into the formula we use today.\n\nMany calculators and computer programs solve equations with such approximations. One example is the position of a planet on its orbit: the Kepler equation for it cannot be solved for the angle you want. But a few Newton steps are enough for high accuracy.\n\nIn the next lesson, **Areas from strips: upper and lower sums**, integral calculus begins.'
  },
  quiz: [
    {
      q: { de: 'f(x) = x³ − 10, Startwert x₀ = 2. Wie groß ist x₁?', zh: 'f(x) = x³ − 10，初始值 x₀ = 2。x₁ 等于多少？', en: 'f(x) = x³ − 10, starting value x₀ = 2. What is x₁?' },
      options: [{ de: 'etwa 2,17', zh: '约 2.17', en: 'about 2.17' }, { de: 'etwa 1,83', zh: '约 1.83', en: 'about 1.83' }, { de: '8', zh: '8', en: '8' }],
      answer: 0,
      explain: { de: 'f(2) = −2, f′(2) = 12. x₁ = 2 + 2/12 ≈ 2,17.', zh: 'f(2) = −2，f′(2) = 12。x₁ = 2 + 2/12 ≈ 2.17。', en: 'f(2) = −2, f′(2) = 12. x₁ = 2 + 2/12 ≈ 2.17.' }
    },
    {
      q: { de: 'Warum startet man bei x² − 2 nicht mit x₀ = 0?', zh: '对 x² − 2，为什么不从 x₀ = 0 开始？', en: 'Why do you not start with x₀ = 0 for x² − 2?' },
      options: [
        {
          de: 'Weil dort f′ = 0 ist und die Tangente die Achse nicht trifft.',
          zh: '因为那里 f′ = 0，切线与横轴不相交。',
          en: 'Because f′ = 0 there and the tangent does not meet the axis.'
        },
        { de: 'Weil 0 zu weit von √2 entfernt ist.', zh: '因为 0 离 √2 太远。', en: 'Because 0 is too far from √2.' },
        { de: 'Weil f(0) negativ ist.', zh: '因为 f(0) 是负的。', en: 'Because f(0) is negative.' }
      ],
      answer: 0,
      explain: {
        de: 'Der Abstand ist kein Hindernis: x₀ = 3 liegt weiter weg und klappt. Bei 0 müsste man aber durch null teilen.',
        zh: '距离不是障碍：x₀ = 3 离得更远，却能成功。但在 0 处就要除以零。',
        en: 'The distance is no obstacle: x₀ = 3 is further away and works. But at 0 you would have to divide by zero.'
      }
    },
    {
      q: {
        de: 'Eine Näherung hat den Fehler 0,01. Der nächste Fehler ist bei x² − 2 ungefähr Fehler² / (2 · 1,41). Wie groß ist er etwa?',
        zh: '某个近似值的误差是 0.01。对 x² − 2，下一个误差大约是 误差² / (2 · 1.41)。它大约有多大？',
        en: 'An approximation has the error 0.01. For x² − 2 the next error is about error² / (2 · 1.41). Roughly how large is it?'
      },
      options: [{ de: '0,000035', zh: '0.000035', en: '0.000035' }, { de: '0,005', zh: '0.005', en: '0.005' }, { de: '0,0035', zh: '0.0035', en: '0.0035' }],
      answer: 0,
      explain: {
        de: '0,0001 / 2,82 ≈ 0,000035. Aus zwei richtigen Stellen werden etwa vier.',
        zh: '0.0001 / 2.82 ≈ 0.000035。正确的位数从大约两位变成大约四位。',
        en: '0.0001 / 2.82 ≈ 0.000035. About two correct digits become about four.'
      }
    }
  ],
  ledger: [
    { v: 1.83333, calc: () => [0].reduce(x => x - (x * x - 2) / (2 * x), 3), note: 'x1' },
    { v: 1.46212, calc: () => [0,0].reduce(x => x - (x * x - 2) / (2 * x), 3), note: 'x2' },
    { v: 1.415, calc: () => [0,0,0].reduce(x => x - (x * x - 2) / (2 * x), 3), note: 'x3' },
    { v: 1.41421, calc: () => [0,0,0,0].reduce(x => x - (x * x - 2) / (2 * x), 3), note: 'x4' },
    { v: 1.58579, calc: () => 3 - Math.SQRT2, note: 'd0' },
    { v: 0.41912, calc: () => [0].reduce(x => x - (x * x - 2) / (2 * x), 3) - Math.SQRT2, note: 'd1' },
    { v: 0.04791, calc: () => [0,0].reduce(x => x - (x * x - 2) / (2 * x), 3) - Math.SQRT2, note: 'd2' },
    { v: 0.00078, calc: () => [0,0,0].reduce(x => x - (x * x - 2) / (2 * x), 3) - Math.SQRT2, note: 'd3' },
    { v: 2e-7, calc: () => [0,0,0,0].reduce(x => x - (x * x - 2) / (2 * x), 3) - Math.SQRT2, note: 'd4' },
    { v: -1.76933, calc: () => [0,0,0,0].reduce(x => x - (x ** 3 - 2 * x + 2) / (3 * x * x - 2), -3), note: 'k4' },
    { v: -1.76929, calc: () => [0,0,0,0,0,0].reduce(x => x - (x ** 3 - 2 * x + 2) / (3 * x * x - 2), -3), note: 'zero' },
    { v: 1.17, calc: () => 7 / 6, note: 'step' },
    { v: 0.0023, calc: () => ([0,0].reduce(x => x - (x * x - 2) / (2 * x), 3) - Math.SQRT2) ** 2, note: 'error²' },
    { v: 2.924, calc: () => 2 * [0,0].reduce(x => x - (x * x - 2) / (2 * x), 3), note: '2x2' },
    { v: 3.16667, calc: () => 19 / 6, note: 'x1' },
    { v: 0.02778, calc: () => (19 / 6) ** 2 - 10, note: 'f(x1)' },
    { v: 6.33333, calc: () => 19 / 3, note: 'f\'' },
    { v: 0.00439, calc: () => ((19 / 6) ** 2 - 10) / (19 / 3), note: 'step' },
    { v: 3.16228, calc: () => Math.sqrt(10), note: 'root' },
    { v: 10.00001, calc: () => 3.16228 ** 2, note: 'check' },
    { v: 2.17, calc: () => 2 + 2 / 12, note: 'quiz' },
    { v: 2.82, calc: () => 2 * 1.41, note: 'quiz' },
    { v: 0.000035, calc: () => 0.0001 / 2.82, note: 'quiz' },
    { v: 1.83, calc: () => 3 - 7 / 6, note: 'x1' },
    { v: 0.0001, calc: () => 0.01 ** 2, note: 'quiz' },
    { v: 0.01, calc: () => 0.01, note: 'quiz' },
    { v: 1.41, calc: () => Math.SQRT2, note: 'root 2' },
    { v: 12, calc: () => 3 * 4, note: 'f\'(2)' }
  ]
});
