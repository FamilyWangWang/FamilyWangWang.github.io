/* F-C10 · Wissen: Potenzfunktionen: Symmetrie durch Drehen */
Lab.deep({
  id: 'F-C10',
  lead: {
    de: 'y = x, y = x², y = x³ und so weiter: Die [[potenzfunktion|Potenzfunktionen]] bilden zwei Familien. Ob der Exponent gerade oder ungerade ist, entscheidet über die Symmetrie.',
    zh: 'y = x、y = x²、y = x³ 等等：[[potenzfunktion]]分成两族。指数是偶数还是奇数，决定了图像的对称性。',
    en: 'y = x, y = x², y = x³ and so on: the [[potenzfunktion|power functions]] form two families. Whether the exponent is even or odd decides the symmetry.'
  },
  seen: {
    de: 'Du hast Drähte in der Form von y = xⁿ gedreht und mit einem grauen Draht verglichen, der stehen blieb.\n\n<table><tr><th>n</th><th>halbe Drehung um die y-Achse</th><th>halbe Drehung um den Ursprung</th></tr><tr><td>1, 3, 5</td><td>passt nicht</td><td>passt</td></tr><tr><td>2, 4</td><td>passt</td><td>passt nicht</td></tr></table>\n\nDann hast du alle fünf Graphen zugleich gesehen und Werte verglichen:\n\n<table><tr><th>n</th><th>f(0,5)</th><th>f(1)</th><th>f(2)</th></tr><tr><td>1</td><td>0,5</td><td>1</td><td>2</td></tr><tr><td>2</td><td>0,25</td><td>1</td><td>4</td></tr><tr><td>3</td><td>0,125</td><td>1</td><td>8</td></tr><tr><td>4</td><td>0,0625</td><td>1</td><td>16</td></tr><tr><td>5</td><td>0,03125</td><td>1</td><td>32</td></tr></table>\n\nZwischen 0 und x = 1 liegt der Graph mit dem kleinsten Exponenten am höchsten, rechts davon der mit dem größten. In (1 | 1) treffen sich alle.',
    zh: '你转动了形状为 y = xⁿ 的铁丝，并与不动的灰色铁丝比较。\n\n<table><tr><th>n</th><th>绕 y 轴转半圈</th><th>绕原点转半圈</th></tr><tr><td>1、3、5</td><td>不重合</td><td>重合</td></tr><tr><td>2、4</td><td>重合</td><td>不重合</td></tr></table>\n\n然后你同时看到五条图像，并比较了数值：\n\n<table><tr><th>n</th><th>f(0.5)</th><th>f(1)</th><th>f(2)</th></tr><tr><td>1</td><td>0.5</td><td>1</td><td>2</td></tr><tr><td>2</td><td>0.25</td><td>1</td><td>4</td></tr><tr><td>3</td><td>0.125</td><td>1</td><td>8</td></tr><tr><td>4</td><td>0.0625</td><td>1</td><td>16</td></tr><tr><td>5</td><td>0.03125</td><td>1</td><td>32</td></tr></table>\n\n在 0 到 x = 1 之间，指数最小的图像最高；在 x = 1 右边，指数最大的最高。所有图像都在 (1 | 1) 相遇。',
    en: 'You turned wires in the shape of y = xⁿ and compared them with a grey wire that stayed in place.\n\n<table><tr><th>n</th><th>half turn about the y-axis</th><th>half turn about the origin</th></tr><tr><td>1, 3, 5</td><td>does not fit</td><td>fits</td></tr><tr><td>2, 4</td><td>fits</td><td>does not fit</td></tr></table>\n\nThen you saw all five graphs at once and compared values:\n\n<table><tr><th>n</th><th>f(0.5)</th><th>f(1)</th><th>f(2)</th></tr><tr><td>1</td><td>0.5</td><td>1</td><td>2</td></tr><tr><td>2</td><td>0.25</td><td>1</td><td>4</td></tr><tr><td>3</td><td>0.125</td><td>1</td><td>8</td></tr><tr><td>4</td><td>0.0625</td><td>1</td><td>16</td></tr><tr><td>5</td><td>0.03125</td><td>1</td><td>32</td></tr></table>\n\nBetween 0 and x = 1 the graph with the smallest exponent is highest, to the right of it the one with the largest. All of them meet in (1 | 1).'
  },
  why: {
    de: '**Warum entscheidet gerade oder ungerade?** Setze eine negative Zahl ein, zum Beispiel −2. Jedes Paar von Minuszeichen ergibt plus. (−2)² = 4 hat ein Paar, (−2)⁴ = 16 hat zwei Paare. Bei geraden Exponenten bleibt kein Minus übrig, also ist der Wert links genauso groß wie rechts. Bei (−2)³ = −8 bleibt eines übrig. Der Wert ist gleich groß, aber negativ.\n\n**Was hat das mit dem Drehen zu tun?** Eine halbe Drehung um die y-Achse bringt den Punkt (2 | 4) nach (−2 | 4). Liegt dieser Punkt auch auf dem Graphen, passt es. Das ist die Bedingung f(−x) = f(x). Eine halbe Drehung um den Ursprung bringt (2 | 8) nach (−2 | −8). Das ist die Bedingung f(−x) = −f(x).\n\n**Warum kreuzen sich alle bei 1?** 1 mal 1 bleibt 1, egal wie oft man es macht. Unter 1 ist jeder weitere Faktor eine Verkleinerung: Die Hälfte der Hälfte ist ein Viertel. Über 1 ist jeder weitere Faktor eine Vergrößerung. Deshalb schmiegt sich ein Graph mit hohem Exponenten erst lange an die Achse und schießt dann nach oben.\n\n**Ein Vergleich:** Die Kantenlänge eines Würfels wird verdoppelt. Die Länge ist dann 2-mal, die Oberfläche 4-mal, das Volumen 8-mal so groß. Länge, Fläche und Volumen verhalten sich wie x, x² und x³. Darum braucht ein Modellauto im Maßstab 1 : 10 nur ein Hundertstel des Lacks und ein Tausendstel des Materials.\n\n**Nicht verwechseln:** Bei der Potenzfunktion x² steht die Variable unten, bei der Exponentialfunktion 2ˣ oben. Verdoppelt man x, wird x² immer 4-mal so groß. Bei 2ˣ hängt der Faktor davon ab, wo man gerade ist.\n\n**Was heißt „flach bei null“?** Bei x = 0,1 ist x² nur noch 0,01 und x⁴ sogar 0,0001. Um den Ursprung herum ist der Graph von x⁴ deshalb kaum von der Achse zu unterscheiden. Trotzdem berührt er sie nur in einem einzigen Punkt. Je größer der Exponent, desto breiter wirkt dieser flache Boden und desto steiler werden die Wände. Bei sehr großem n sieht der Graph einer geraden Potenz fast aus wie ein Kasten mit Wänden bei −1 und 1.\n\n**Wie erkennt man eine Potenzfunktion in einer Tabelle?** Suche zwei Zeilen, in denen x sich verdoppelt, und teile die y-Werte. Kommt überall 8 heraus, ist n = 3, denn 2³ = 8. Kommt überall 4 heraus, ist n = 2. Ändert sich der Faktor von Zeile zu Zeile, ist es keine reine Potenzfunktion. Ein Faktor vor der Potenz stört dabei nicht: Bei y = 5x³ kürzt sich die 5 beim Teilen heraus.\n\n**Und warum gehen alle durch (0 | 0)?** Null mal null bleibt null. Das gilt für jeden Exponenten ab 1. Auch der Vorfaktor ändert daran nichts. Nur der Punkt (1 | 1) wandert mit ihm: y = 5x³ geht durch (1 | 5).',
    zh: '**为什么由奇偶决定？** 代入一个负数，比如 −2。每一对负号相乘得正。(−2)² = 4 有一对，(−2)⁴ = 16 有两对。指数为偶数时，没有剩下的负号，所以左边的值和右边一样大。(−2)³ = −8 还剩一个负号，大小相同，但是负的。\n\n**这和转动有什么关系？** 绕 y 轴转半圈，点 (2 | 4) 转到 (−2 | 4)。如果这个点也在图像上，就重合。条件是 f(−x) = f(x)。绕原点转半圈，点 (2 | 8) 转到 (−2 | −8)。条件是 f(−x) = −f(x)。\n\n**为什么都在 1 处相交？** 1 乘 1 还是 1，乘多少次都一样。小于 1 时，每多乘一次就更小：一半的一半是四分之一。大于 1 时，每多乘一次就更大。所以指数大的图像先长时间贴着轴，然后猛地向上冲。\n\n**打个比方：** 正方体的棱长加倍，长度是 2 倍，表面积是 4 倍，体积是 8 倍。长度、面积和体积就像 x、x² 和 x³。所以 1 : 10 的汽车模型只需要百分之一的漆和千分之一的材料。\n\n**不要混淆：** 幂函数 x² 的变量在下面，指数函数 2ˣ 的变量在上面。x 加倍时，x² 总是变成 4 倍；而 2ˣ 变成多少倍，要看当时在哪里。\n\n**“在零附近很平”是什么意思？** x = 0.1 时，x² 只有 0.01，x⁴ 甚至只有 0.0001。所以在原点附近，x⁴ 的图像几乎和坐标轴分不开，但它只在一个点上碰到轴。指数越大，这个平坦的底看起来越宽，两边的壁越陡。n 很大时，偶数次幂的图像看起来几乎像一个箱子，壁在 −1 和 1 处。\n\n**怎样从表格里认出幂函数？** 找两行，其中 x 加倍，再把 y 值相除。如果到处都得 8，那么 n = 3，因为 2³ = 8。如果到处都得 4，那么 n = 2。如果每行的倍数都不同，就不是单纯的幂函数。前面的系数没有影响：对 y = 5x³，相除时 5 会约掉。\n\n**为什么都经过 (0 | 0)？** 零乘零还是零。对 1 以上的每个指数都成立，前面的系数也不改变这一点。只有点 (1 | 1) 会随系数移动：y = 5x³ 经过 (1 | 5)。',
    en: '**Why does even or odd decide?** Put in a negative number, for example −2. Every pair of minus signs gives plus. (−2)² = 4 has one pair, (−2)⁴ = 16 has two pairs. For even exponents no minus is left over, so the value on the left is just as large as on the right. For (−2)³ = −8 one is left over. The value has the same size but is negative.\n\n**What does this have to do with turning?** Half a turn about the y-axis takes the point (2 | 4) to (−2 | 4). If this point lies on the graph too, it fits. That is the condition f(−x) = f(x). Half a turn about the origin takes (2 | 8) to (−2 | −8). That is the condition f(−x) = −f(x).\n\n**Why do they all cross at 1?** 1 times 1 stays 1, however often you do it. Below 1 every further factor makes the number smaller: half of a half is a quarter. Above 1 every further factor makes it larger. That is why a graph with a high exponent first hugs the axis for a long time and then shoots up.\n\n**A comparison:** the edge of a cube is doubled. The length is then 2 times, the surface 4 times, the volume 8 times as large. Length, area and volume behave like x, x² and x³. That is why a model car on a scale of 1 : 10 needs only a hundredth of the paint and a thousandth of the material.\n\n**Do not mix them up:** in the power function x² the variable is below, in the exponential function 2ˣ it is above. If you double x, x² always becomes 4 times as large. For 2ˣ the factor depends on where you are.\n\n**What does "flat near zero" mean?** At x = 0.1, x² is only 0.01 and x⁴ even 0.0001. Around the origin the graph of x⁴ can therefore hardly be told apart from the axis. Even so, it touches the axis in one single point only. The larger the exponent, the wider this flat floor looks and the steeper the walls become. For very large n the graph of an even power looks almost like a box with walls at −1 and 1.\n\n**How do you recognise a power function in a table?** Look for two rows in which x doubles, and divide the y-values. If you get 8 everywhere, n = 3, because 2³ = 8. If you get 4 everywhere, n = 2. If the factor changes from row to row, it is not a pure power function. A factor in front of the power does no harm: for y = 5x³ the 5 cancels when you divide.\n\n**And why do they all pass through (0 | 0)?** Zero times zero stays zero. That holds for every exponent from 1 on. The factor in front does not change this either. Only the point (1 | 1) moves with it: y = 5x³ passes through (1 | 5).'
  },
  formula: {
    intro: { de: 'Für die Potenzfunktion f(x) = xⁿ mit n = 1, 2, 3, … gilt:', zh: '对幂函数 f(x) = xⁿ，n = 1、2、3……：', en: 'For the power function f(x) = xⁿ with n = 1, 2, 3, …:' },
    eq: 'f(k · x) = kⁿ · f(x)    f(−x) = f(x) (n = 2, 4, …)    f(−x) = −f(x) (n = 1, 3, …)',
    read: { de: 'Wird x mit k malgenommen, wird y mit k hoch n malgenommen.', zh: 'x 乘以 k，y 就乘以 k 的 n 次方。', en: 'If x is multiplied by k, y is multiplied by k to the n.' },
    symbols: [
      ['n', { de: 'Exponent', zh: '指数', en: 'exponent' }],
      ['k', { de: 'Faktor, mit dem x malgenommen wird', zh: 'x 所乘的倍数', en: 'factor by which x is multiplied' }],
      ['f(−x)', { de: 'Wert an der gespiegelten Stelle', zh: '对称位置的函数值', en: 'value at the mirrored place' }]
    ],
    example: {
      de: 'Der Luftwiderstand ist proportional zum Quadrat der Geschwindigkeit (n = 2). Die Leistung, die ein Radler gegen den Luftwiderstand braucht, ist proportional zur dritten Potenz (n = 3).\n\n1. Er fährt statt 20 km/h jetzt 30 km/h. Der Faktor ist k = 30 / 20 = 1,5.\n\n2. Luftwiderstand: 1,5² = 2,25-mal so groß.\n\n3. Leistung: 1,5³ = **3,375-mal** so groß.\n\n4. Bei 40 km/h ist k = 2, und er bräuchte 2³ = 8-mal so viel Leistung.',
      zh: '空气阻力与速度的平方成正比（n = 2）。骑车人克服空气阻力所需的功率与速度的三次方成正比（n = 3）。\n\n1. 速度从 20 km/h 提高到 30 km/h，倍数 k = 30 / 20 = 1.5。\n\n2. 空气阻力：1.5² = 2.25 倍。\n\n3. 功率：1.5³ = **3.375 倍**。\n\n4. 40 km/h 时 k = 2，需要 2³ = 8 倍的功率。',
      en: 'Air resistance is proportional to the square of the speed (n = 2). The power a cyclist needs against air resistance is proportional to the third power (n = 3).\n\n1. Instead of 20 km/h the cyclist now rides at 30 km/h. The factor is k = 30 / 20 = 1.5.\n\n2. Air resistance: 1.5² = 2.25 times as large.\n\n3. Power: 1.5³ = **3.375 times** as large.\n\n4. At 40 km/h, k = 2, and 2³ = 8 times as much power would be needed.'
    },
    deeper: {
      de: 'Die Symmetrie entscheidet auch, wie viele Lösungen eine Gleichung hat. x⁴ = 16 hat zwei Lösungen, 2 und −2, denn der Graph erreicht die Höhe 16 links und rechts. x⁴ = −16 hat keine, weil der Graph nie unter die Achse geht. x³ = 8 und x³ = −8 haben je genau eine Lösung, nämlich 2 und −2.\n\nAuch zusammengesetzte Funktionen kann man so beurteilen. Kommen nur gerade Exponenten vor, wie in x⁴ − 3x² + 1, ist der Graph achsensymmetrisch. Eine Zahl ohne x zählt dabei als gerade, denn x⁰ = 1. Kommen nur ungerade vor, wie in x³ − 4x, ist er punktsymmetrisch. Ist beides gemischt, wie in x³ + x², passt keine der beiden Symmetrien.',
      zh: '对称性还决定方程有几个解。x⁴ = 16 有两个解：2 和 −2，因为图像在左右两边都达到高度 16。x⁴ = −16 没有解，因为图像从不低于坐标轴。x³ = 8 和 x³ = −8 各恰好有一个解，分别是 2 和 −2。\n\n由几项组成的函数也可以这样判断。如果只有偶数指数，例如 x⁴ − 3x² + 1，图像关于 y 轴对称。不带 x 的数算作偶数次，因为 x⁰ = 1。如果只有奇数指数，例如 x³ − 4x，图像关于原点对称。如果两种混在一起，例如 x³ + x²，两种对称都不成立。',
      en: 'The symmetry also decides how many solutions an equation has. x⁴ = 16 has two solutions, 2 and −2, because the graph reaches the height 16 on the left and on the right. x⁴ = −16 has none, because the graph never goes below the axis. x³ = 8 and x³ = −8 have exactly one solution each, namely 2 and −2.\n\nYou can judge functions made of several terms in the same way. If only even exponents appear, as in x⁴ − 3x² + 1, the graph is symmetric about the y-axis. A number without x counts as even, because x⁰ = 1. If only odd ones appear, as in x³ − 4x, it has point symmetry. If both are mixed, as in x³ + x², neither symmetry fits.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je größer der Exponent, desto größer der Wert.“', zh: '“指数越大，值越大。”', en: '"The larger the exponent, the larger the value."' },
      fix: {
        de: 'Das stimmt nur für x > 1. Bei x = 0,5 ist x⁵ = 0,03125 viel kleiner als x = 0,5.',
        zh: '只有 x > 1 时才对。x = 0.5 时，x⁵ = 0.03125，比 x = 0.5 小得多。',
        en: 'That is true only for x > 1. At x = 0.5, x⁵ = 0.03125 is much smaller than x = 0.5.'
      }
    },
    {
      claim: { de: '„−2⁴ und (−2)⁴ sind dasselbe.“', zh: '“−2⁴ 和 (−2)⁴ 一样。”', en: '"−2⁴ and (−2)⁴ are the same."' },
      fix: {
        de: 'Ohne Klammer wird nur die 2 potenziert: −2⁴ = −16. Mit Klammer ist es (−2)⁴ = 16.',
        zh: '没有括号时，只对 2 乘方：−2⁴ = −16。有括号时 (−2)⁴ = 16。',
        en: 'Without brackets only the 2 is raised to the power: −2⁴ = −16. With brackets it is (−2)⁴ = 16.'
      }
    },
    {
      claim: {
        de: '„Doppeltes x gibt bei x³ das Sechsfache, weil 2 · 3 = 6.“',
        zh: '“x 加倍，x³ 变成 6 倍，因为 2 · 3 = 6。”',
        en: '"Doubling x makes x³ six times as large, because 2 · 3 = 6."'
      },
      fix: { de: 'Der Faktor 2 kommt dreimal vor: 2 · 2 · 2 = 8.', zh: '因子 2 出现三次：2 · 2 · 2 = 8。', en: 'The factor 2 appears three times: 2 · 2 · 2 = 8.' }
    },
    {
      claim: { de: '„x⁴ = 81 hat nur die Lösung 3.“', zh: '“x⁴ = 81 只有解 3。”', en: '"x⁴ = 81 has only the solution 3."' },
      fix: {
        de: 'Auch (−3)⁴ = 81. Bei geraden Exponenten gehört zu jeder positiven Lösung die negative.',
        zh: '(−3)⁴ 也等于 81。指数为偶数时，每个正解都有一个对应的负解。',
        en: '(−3)⁴ = 81 too. For even exponents every positive solution has its negative partner.'
      }
    }
  ],
  life: {
    de: 'Potenzfunktionen stecken in vielen Naturgesetzen. Der Bremsweg wächst mit dem Quadrat der Geschwindigkeit: doppeltes Tempo, vierfacher Bremsweg. Die Leistung eines Windrads wächst mit der dritten Potenz der Windgeschwindigkeit. Ein etwas windigerer Standort lohnt sich deshalb sehr: 10 % mehr Wind bringen etwa 33 % mehr Leistung, denn 1,1³ ≈ 1,33.\n\nAuch Tiere müssen sich daran halten. Wäre eine Ameise 100-mal so lang, hätte sie das Millionenfache an Gewicht, aber nur 10 000-mal so dicke Beinquerschnitte. Sie bräche zusammen. Darum haben Elefanten so dicke Beine.\n\nBeim Kochen stößt man ebenfalls darauf. Eine Pizza mit 40 cm Durchmesser ist doppelt so breit wie eine mit 20 cm, hat aber die vierfache Fläche. Kostet sie nur das Doppelte, ist sie der bessere Kauf. Bei einer Kugel Eis zählt das Volumen: Ein 10 % größerer Durchmesser ergibt rund ein Drittel mehr Eis.\n\nIn der nächsten Lektion **Licht unter Wasser: der Logarithmus** steht die Variable wieder oben, und du suchst den Exponenten.',
    zh: '许多自然规律里都有幂函数。刹车距离随速度的平方增长：速度加倍，刹车距离变成四倍。风车的功率随风速的三次方增长，所以风稍大一点的地方就很划算：风速增加 10 %，功率大约增加 33 %，因为 1.1³ ≈ 1.33。\n\n动物也受它约束。如果蚂蚁的身长变成 100 倍，体重就是一百万倍，而腿的横截面积只有 10 000 倍，它会被自己压垮。所以大象的腿那么粗。\n\n做饭时也会碰到。直径 40 cm 的披萨是直径 20 cm 的两倍宽，面积却是四倍。如果价格只是两倍，买大的更划算。冰淇淋球要看体积：直径大 10 %，冰淇淋大约多三分之一。\n\n在下一课**水下的光：对数**中，变量又回到上面，你要找的是指数。',
    en: 'Power functions are found in many laws of nature. The braking distance grows with the square of the speed: twice the speed, four times the braking distance. The power of a wind turbine grows with the third power of the wind speed. So a slightly windier site is well worth it: 10 % more wind brings about 33 % more power, because 1.1³ ≈ 1.33.\n\nAnimals have to obey this too. If an ant were 100 times as long, it would have a million times the weight, but the cross-section of its legs would be only 10,000 times as large. It would collapse. That is why elephants have such thick legs.\n\nYou come across this in the kitchen as well. A pizza 40 cm across is twice as wide as one of 20 cm, but has four times the area. If it costs only twice as much, it is the better buy. For a scoop of ice cream the volume counts: a diameter 10 % larger gives about a third more ice cream.\n\nIn the next lesson, **Light under water: the logarithm**, the variable is above again, and you look for the exponent.'
  },
  quiz: [
    {
      q: {
        de: 'f(x) = xⁿ, und f(−3) = f(3). Was weißt du über n?',
        zh: 'f(x) = xⁿ，且 f(−3) = f(3)。关于 n 你知道什么？',
        en: 'f(x) = xⁿ, and f(−3) = f(3). What do you know about n?'
      },
      options: [
        { de: 'n ist gerade.', zh: 'n 是偶数。', en: 'n is even.' },
        { de: 'n ist ungerade.', zh: 'n 是奇数。', en: 'n is odd.' },
        { de: 'n ist 3.', zh: 'n 是 3。', en: 'n is 3.' }
      ],
      answer: 0,
      explain: { de: 'Bei ungeradem n wäre f(−3) = −f(3).', zh: 'n 为奇数时 f(−3) = −f(3)。', en: 'For odd n, f(−3) = −f(3).' }
    },
    {
      q: {
        de: 'Verdoppelt man x, wird y 32-mal so groß. Welche Potenzfunktion ist das?',
        zh: 'x 加倍时 y 变成 32 倍。这是哪个幂函数？',
        en: 'If x doubles, y becomes 32 times as large. Which power function is it?'
      },
      options: [{ de: 'y = x⁵', zh: 'y = x⁵', en: 'y = x⁵' }, { de: 'y = x¹⁶', zh: 'y = x¹⁶', en: 'y = x¹⁶' }, { de: 'y = x⁴', zh: 'y = x⁴', en: 'y = x⁴' }],
      answer: 0,
      explain: { de: '2⁵ = 32.', zh: '2⁵ = 32。', en: '2⁵ = 32.' }
    },
    {
      q: { de: 'Ordne für x = 0,1 der Größe nach, vom kleinsten zum größten.', zh: '对 x = 0.1，从小到大排列。', en: 'Put in order for x = 0.1, from smallest to largest.' },
      options: [
        { de: 'x³, x², x', zh: 'x³, x², x', en: 'x³, x², x' },
        { de: 'x, x², x³', zh: 'x, x², x³', en: 'x, x², x³' },
        { de: 'x², x³, x', zh: 'x², x³, x', en: 'x², x³, x' }
      ],
      answer: 0,
      explain: { de: '0,001 < 0,01 < 0,1.', zh: '0.001 < 0.01 < 0.1。', en: '0.001 < 0.01 < 0.1.' }
    }
  ],
  ledger: [
    { v: 0.25, calc: () => 0.5 ** 2, note: '' },
    { v: 0.125, calc: () => 0.5 ** 3, note: '' },
    { v: 0.0625, calc: () => 0.5 ** 4, note: '' },
    { v: 0.03125, calc: () => 0.5 ** 5, note: '' },
    { v: 32, calc: () => 2 ** 5, note: '' },
    { v: 16, calc: () => 2 ** 4, note: '' },
    { v: 2.25, calc: () => 1.5 ** 2, note: '' },
    { v: 3.375, calc: () => 1.5 ** 3, note: '' },
    { v: 1.5, calc: () => 30 / 20, note: 'k' },
    { v: 33, calc: () => (1.1 ** 3 - 1) * 100, note: 'wind' },
    { v: 1.33, calc: () => 1.1 ** 3, note: 'wind' },
    { v: 10000, calc: () => 100 ** 2, note: 'ant' },
    { v: 0.001, calc: () => 0.1 ** 3, note: '' },
    { v: 0.01, calc: () => 0.1 ** 2, note: '' },
    { v: 0.5, calc: () => 0.5, note: '' },
    { v: 1.1, calc: () => 1.1, note: '' },
    { v: 27, calc: () => 27, note: '' },
    { v: 20, calc: () => 20, note: 'given' },
    { v: 30, calc: () => 30, note: 'given' },
    { v: 40, calc: () => 40, note: 'given' },
    { v: 100, calc: () => 100, note: 'given' },
    { v: -16, calc: () => -(2 ** 4), note: '' },
    { v: -8, calc: () => (-2) ** 3, note: '' },
    { v: 0.1, calc: () => 0.1, note: '' }
  ]
});
