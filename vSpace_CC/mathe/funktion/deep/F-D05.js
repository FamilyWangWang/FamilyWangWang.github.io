/* F-D05 · Wissen: Nullstellen und Vielfachheit: Land und Wasser */
Lab.deep({
  id: 'F-D05',
  lead: {
    de: 'Steht eine Funktion als Produkt da, verrät jeder Faktor eine Nullstelle. Wie oft er vorkommt, sagt dir, ob der Graph die x-Achse durchquert oder nur berührt.',
    zh: '函数写成乘积时，每个因式都告诉你一个零点。它出现几次，决定图像是穿过 x 轴还是只碰一下。',
    en: 'If a function is written as a product, every factor reveals a zero. How often it occurs tells you whether the graph crosses the x-axis or only touches it.'
  },
  seen: {
    de: 'Du hast drei Landschaften betreten. Ihr Querschnitt war der Graph einer Funktion, der Meeresspiegel die x-Achse.\n\n<table><tr><th>Funktion</th><th>bei x = −2</th><th>bei x = 2</th></tr><tr><td>0,2 · (x + 2)(x − 2)</td><td>schneidet</td><td>schneidet schräg</td></tr><tr><td>0,1 · (x + 2)(x − 2)²</td><td>schneidet</td><td>berührt</td></tr><tr><td>0,05 · (x + 2)(x − 2)³</td><td>schneidet</td><td>schneidet flach</td></tr></table>\n\nBei der zweiten Funktion hast du die Werte rund um x = 2 abgelesen: 0,09 bei x = 1,5, dann 0, dann 0,11 bei x = 2,5. Es gab also keinen Wechsel zum Minus.\n\nDanach hast du den Wasserstand verändert. Bei der zweiten Funktion gab es für h = 0 zwei Uferstellen, für h = 0,2 drei (bei −1,87, 1,21 und 2,66) und für h = −0,2 nur noch eine (bei −2,12).',
    zh: '你走过三片地形。它们的剖面是函数的图像，海平面就是 x 轴。\n\n<table><tr><th>函数</th><th>x = −2 处</th><th>x = 2 处</th></tr><tr><td>0.2 · (x + 2)(x − 2)</td><td>穿过</td><td>斜着穿过</td></tr><tr><td>0.1 · (x + 2)(x − 2)²</td><td>穿过</td><td>碰到</td></tr><tr><td>0.05 · (x + 2)(x − 2)³</td><td>穿过</td><td>平缓地穿过</td></tr></table>\n\n对第二个函数，你读出了 x = 2 附近的值：x = 1.5 时 0.09，然后是 0，再到 x = 2.5 时 0.11。没有变成负数。\n\n然后你改变了水位。第二个函数在 h = 0 时有两处岸边，h = 0.2 时有三处（−1.87、1.21 和 2.66），h = −0.2 时只剩一处（−2.12）。',
    en: 'You walked through three landscapes. Their cross-section was the graph of a function, the sea level was the x-axis.\n\n<table><tr><th>function</th><th>at x = −2</th><th>at x = 2</th></tr><tr><td>0.2 · (x + 2)(x − 2)</td><td>crosses</td><td>crosses at a slant</td></tr><tr><td>0.1 · (x + 2)(x − 2)²</td><td>crosses</td><td>touches</td></tr><tr><td>0.05 · (x + 2)(x − 2)³</td><td>crosses</td><td>crosses flat</td></tr></table>\n\nFor the second function you read off the values around x = 2: 0.09 at x = 1.5, then 0, then 0.11 at x = 2.5. So there was no change to minus.\n\nAfter that you changed the water level. The second function had two shores for h = 0, three for h = 0.2 (at −1.87, 1.21 and 2.66) and only one for h = −0.2 (at −2.12).'
  },
  why: {
    de: '**Warum liest man Nullstellen am Produkt ab?** Multiplizierst du Zahlen und eine davon ist 0, dann ist das Ergebnis 0. Umgekehrt gilt auch: Ist keine null, kommt nie 0 heraus. Bei (x + 2)(x − 2)² musst du also nur fragen, wann eine Klammer null wird. Aus der ausmultiplizierten Form x³ − 2x² − 4x + 8 sieht man das nicht.\n\n**Warum entscheidet gerade oder ungerade?** Geh von links nach rechts über die Stelle 2. Der Faktor (x − 2) ist vorher negativ und danach positiv. Kommt er einmal vor, dreht er das Vorzeichen des ganzen Produkts um. Kommt er zweimal vor, dreht er es zweimal um, also gar nicht. Bei drei Malen bleibt wieder eine Umkehrung übrig. Der andere Faktor (x + 2) ist in der Nähe von 2 ungefähr 4, er mischt sich nicht ein.\n\n**Warum wird es flach?** Dicht neben 2 ist (x − 2) sehr klein, zum Beispiel 0,1. Das Quadrat davon ist 0,01, die dritte Potenz 0,001. Je öfter der kleine Faktor vorkommt, desto näher bleibt der Graph an der Achse. Ab der Vielfachheit 2 ist die Tangente dort waagerecht.\n\n**Ein Vergleich:** Stell dir einen Lichtschalter vor, der bei jedem Drücken umschaltet. Einmal drücken: Das Licht ist anders als vorher. Zweimal drücken: wie vorher. Dreimal: wieder anders. Jeder Faktor (x − 2) ist ein Drücken.\n\n**Warum zerfällt die doppelte Nullstelle?** Beim Berühren liegt der tiefste Punkt des Tals genau auf der Wasserlinie. Steigt das Wasser nur ein wenig, läuft das Tal voll und hat zwei Ufer. Sinkt es ein wenig, bleibt das Tal trocken. Eine einfache Nullstelle ist dagegen robust: Bei einem schrägen Hang verschiebt sich das Ufer nur ein Stück.\n\n**Wie viele Nullstellen sind möglich?** Jede Nullstelle liefert einen Faktor mit x. Eine [[ganzrational|ganzrationale Funktion]] dritten Grades hat höchstens drei solche Faktoren, denn vier würden schon x⁴ ergeben. Weniger sind möglich, auch gar keine, wenn der Grad gerade ist: x² + 1 wird nie null.\n\n**Wie skizziert man damit einen Graphen?** Trage zuerst die Nullstellen auf der x-Achse ein. Überlege dann, von wo der Graph ganz links kommt: Bei 0,1 · (x + 2)(x − 2)² ist er für sehr kleine x negativ, er kommt also von unten. Bei −2 schneidet er die Achse und ist danach positiv. Bei 2 berührt er sie, bleibt positiv und läuft nach oben weg. Dazwischen muss es einen Hochpunkt geben, denn er steigt von 0 an und kommt auf 0 zurück. Für diese Skizze brauchst du keine einzige weitere Rechnung.\n\n**Und der Faktor davor?** Die Zahlen 0,2, 0,1 und 0,05 strecken die Landschaft nur in die Höhe. Kein Ufer verschiebt sich dadurch, denn ein Vielfaches von null bleibt null.',
    zh: '**为什么从乘积能读出零点？** 几个数相乘，只要有一个是 0，结果就是 0。反过来也对：没有一个是零，结果就不会是 0。所以对 (x + 2)(x − 2)²，只需问哪个括号什么时候为零。从展开式 x³ − 2x² − 4x + 8 是看不出来的。\n\n**为什么由奇偶决定？** 从左到右经过 2。因式 (x − 2) 之前为负，之后为正。它出现一次，就使整个乘积变号。出现两次，就变号两次，等于没变。出现三次，又剩下一次变号。另一个因式 (x + 2) 在 2 附近大约是 4，不起干扰。\n\n**为什么会变平？** 紧挨着 2 的地方，(x − 2) 非常小，例如 0.1。它的平方是 0.01，立方是 0.001。小因式出现得越多，图像就越贴近坐标轴。重数从 2 开始，那里的切线是水平的。\n\n**打个比方：** 想象一个电灯开关，每按一次就切换。按一次：灯的状态变了。按两次：和原来一样。按三次：又变了。每个因式 (x − 2) 就是按一次。\n\n**二重零点为什么会分开？** 刚好碰到时，谷底正好在水面线上。水位稍微上升，谷里就进水，有了两岸。稍微下降，谷就干了。单零点则很稳定：在斜坡上，岸边只是移动一点。\n\n**最多可能有几个零点？** 每个零点提供一个含 x 的因式。三次的[[ganzrational]]最多有三个这样的因式，因为四个就会出现 x⁴。可以更少；次数为偶数时甚至可以没有：x² + 1 永远不为零。\n\n**怎样由此画出草图？** 先在 x 轴上标出零点。再想想图像在最左边从哪里来：0.1 · (x + 2)(x − 2)² 在 x 很小时为负，所以从下方来。在 −2 处穿过坐标轴，之后为正。在 2 处碰一下，仍为正，然后向上离去。中间一定有一个极大值点，因为它从 0 升起，又回到 0。画这个草图不需要再算任何东西。\n\n**前面的系数呢？** 0.2、0.1 和 0.05 只是在高度方向伸缩地形。岸边不会因此移动，因为零的任何倍数还是零。',
    en: '**Why can you read off zeros from the product?** If you multiply numbers and one of them is 0, the result is 0. The reverse is true as well: if none is zero, you never get 0. So for (x + 2)(x − 2)² you only have to ask when a bracket is zero. From the multiplied-out form x³ − 2x² − 4x + 8 you cannot see that.\n\n**Why does even or odd decide?** Go from left to right across the place 2. The factor (x − 2) is negative before and positive after. If it occurs once, it reverses the sign of the whole product. If it occurs twice, it reverses it twice, so not at all. With three times one reversal is left over again. The other factor (x + 2) is about 4 near 2, it does not interfere.\n\n**Why does it get flat?** Close beside 2, (x − 2) is very small, for example 0.1. Its square is 0.01, its third power 0.001. The more often the small factor occurs, the closer the graph stays to the axis. From multiplicity 2 on, the tangent is horizontal there.\n\n**A comparison:** imagine a light switch that toggles each time you press it. Press once: the light is different from before. Press twice: as before. Three times: different again. Each factor (x − 2) is one press.\n\n**Why does the double zero split up?** When the graph touches, the lowest point of the valley lies exactly on the water line. If the water rises just a little, the valley fills up and has two shores. If it falls a little, the valley stays dry. A simple zero, on the other hand, is robust: on a slanting slope the shore only moves a bit.\n\n**How many zeros are possible?** Every zero supplies a factor with x. A [[ganzrational|polynomial function]] of degree three has at most three such factors, because four would already give x⁴. Fewer are possible, even none at all if the degree is even: x² + 1 is never zero.\n\n**How do you sketch a graph with this?** First mark the zeros on the x-axis. Then think about where the graph comes from on the far left: 0.1 · (x + 2)(x − 2)² is negative for very small x, so it comes from below. At −2 it crosses the axis and is positive afterwards. At 2 it touches the axis, stays positive and runs off upwards. Between them there must be a maximum, because the graph rises from 0 and comes back to 0. For this sketch you do not need a single further calculation.\n\n**And the factor in front?** The numbers 0.2, 0.1 and 0.05 only stretch the landscape in height. No shore moves because of them, since any multiple of zero is still zero.'
  },
  formula: {
    intro: {
      de: 'Hat eine ganzrationale Funktion die Nullstelle p mit der Vielfachheit m, dann gilt:',
      zh: '如果多项式函数有 m 重零点 p，那么：',
      en: 'If a polynomial function has the zero p with multiplicity m, then:'
    },
    eq: 'f(x) = (x − p)ᵐ · g(x)    g(p) ≠ 0',
    read: {
      de: 'f ist das Produkt aus (x minus p) hoch m und einem Rest g, der bei p nicht null ist.',
      zh: 'f 等于 (x − p) 的 m 次方乘以剩余部分 g，而 g 在 p 处不为零。',
      en: 'f is the product of x minus p to the m and a remainder g that is not zero at p.'
    },
    symbols: [
      ['p', { de: 'Nullstelle', zh: '零点', en: 'zero' }],
      ['m', { de: 'Vielfachheit', zh: '重数', en: 'multiplicity' }],
      ['g(x)', { de: 'restlicher Faktor', zh: '其余的因式', en: 'remaining factor' }]
    ],
    example: {
      de: 'Gesucht sind die Nullstellen von f(x) = x³ − 3x + 2.\n\n1. Probieren mit kleinen ganzen Zahlen: f(1) = 1 − 3 + 2 = 0. Also ist (x − 1) ein Faktor.\n\n2. Polynomdivision: (x³ − 3x + 2) : (x − 1) = x² + x − 2.\n\n3. x² + x − 2 = 0 hat die Lösungen 1 und −2.\n\n4. Zusammen: f(x) = **(x − 1)² (x + 2)**. Bei 1 berührt der Graph die Achse, bei −2 schneidet er sie.',
      zh: '求 f(x) = x³ − 3x + 2 的零点。\n\n1. 用小整数试：f(1) = 1 − 3 + 2 = 0。所以 (x − 1) 是一个因式。\n\n2. 多项式除法：(x³ − 3x + 2) ÷ (x − 1) = x² + x − 2。\n\n3. x² + x − 2 = 0 的解是 1 和 −2。\n\n4. 合起来：f(x) = **(x − 1)² (x + 2)**。图像在 1 处碰到坐标轴，在 −2 处穿过。',
      en: 'Find the zeros of f(x) = x³ − 3x + 2.\n\n1. Try small whole numbers: f(1) = 1 − 3 + 2 = 0. So (x − 1) is a factor.\n\n2. Polynomial division: (x³ − 3x + 2) ÷ (x − 1) = x² + x − 2.\n\n3. x² + x − 2 = 0 has the solutions 1 and −2.\n\n4. Together: f(x) = **(x − 1)² (x + 2)**. At 1 the graph touches the axis, at −2 it crosses it.'
    },
    deeper: {
      de: 'Die Vielfachheit lässt sich auch mit Ableitungen erkennen. Bei einer einfachen Nullstelle ist f(p) = 0, aber f′(p) ≠ 0. Bei einer doppelten ist zusätzlich f′(p) = 0, bei einer dreifachen auch f″(p) = 0. Der Grund: Nach der Produktregel enthält f′ den Faktor (x − p) noch genau einmal weniger. Deshalb sind doppelte Nullstellen zugleich Extrempunkte und dreifache zugleich Sattelpunkte.\n\nAuch die Form ganz außen kannst du vorhersagen. Weit weg von null bestimmt allein die höchste Potenz das Verhalten. Ist ihr Grad ungerade, laufen die Enden in verschiedene Richtungen, und es gibt mindestens eine Nullstelle. Ist er gerade, laufen beide Enden in dieselbe Richtung.',
      zh: '用导数也能看出重数。单零点处 f(p) = 0，但 f′(p) ≠ 0。二重零点还有 f′(p) = 0，三重零点还有 f″(p) = 0。原因是：由乘积法则，f′ 中的因式 (x − p) 恰好少一个。所以二重零点同时是极值点，三重零点同时是鞍点。\n\n图像在很远处的形状也能预测。离零很远时，只由最高次幂决定。次数为奇数时，两端走向不同，至少有一个零点。次数为偶数时，两端走向相同。',
      en: 'The multiplicity can also be recognised with derivatives. At a simple zero f(p) = 0, but f′(p) ≠ 0. At a double one f′(p) = 0 as well, at a triple one f″(p) = 0 too. The reason: by the product rule, f′ contains the factor (x − p) exactly one time fewer. That is why double zeros are also extreme points and triple ones also saddle points.\n\nYou can also predict the shape far out. Far away from zero only the highest power decides the behaviour. If its degree is odd, the ends run in different directions, and there is at least one zero. If it is even, both ends run in the same direction.'
    }
  },
  mistakes: [
    {
      claim: { de: '„(x + 4) gehört zur Nullstelle 4.“', zh: '“(x + 4) 对应零点 4。”', en: '"(x + 4) belongs to the zero 4."' },
      fix: { de: 'Löse x + 4 = 0. Das ergibt x = −4.', zh: '解 x + 4 = 0，得 x = −4。', en: 'Solve x + 4 = 0. That gives x = −4.' }
    },
    {
      claim: { de: '„An jeder Nullstelle wechselt das Vorzeichen.“', zh: '“在每个零点处都变号。”', en: '"The sign changes at every zero."' },
      fix: {
        de: 'Nur bei ungerader Vielfachheit. x² ist bei 0 null und sonst überall positiv.',
        zh: '只有重数为奇数时才变号。x² 在 0 处为零，其他地方都为正。',
        en: 'Only for odd multiplicity. x² is zero at 0 and positive everywhere else.'
      }
    },
    {
      claim: {
        de: '„Aus x · (x − 3) = 5 folgt x = 5 oder x − 3 = 5.“',
        zh: '“由 x · (x − 3) = 5 得 x = 5 或 x − 3 = 5。”',
        en: '"From x · (x − 3) = 5 it follows that x = 5 or x − 3 = 5."'
      },
      fix: {
        de: 'Der Trick klappt nur mit 0 auf der anderen Seite. Bringe erst alles nach links: x² − 3x − 5 = 0.',
        zh: '这个办法只有在另一边是 0 时才行。先全部移到左边：x² − 3x − 5 = 0。',
        en: 'The trick works only with 0 on the other side. First bring everything to the left: x² − 3x − 5 = 0.'
      }
    },
    {
      claim: { de: '„x² = 5x kann man durch x teilen, also x = 5.“', zh: '“x² = 5x 可以除以 x，所以 x = 5。”', en: '"x² = 5x can be divided by x, so x = 5."' },
      fix: {
        de: 'Dabei geht die Lösung x = 0 verloren. Besser ausklammern: x · (x − 5) = 0.',
        zh: '这样会丢掉解 x = 0。最好提取公因式：x · (x − 5) = 0。',
        en: 'The solution x = 0 gets lost. It is better to factor out: x · (x − 5) = 0.'
      }
    }
  ],
  life: {
    de: 'Doppelte Nullstellen beschreiben immer einen Grenzfall. Ein Zug streift eine Höhenbegrenzung gerade so, ein Ball berührt die Latte, ein Lichtstrahl geht als Tangente an einer Kugel vorbei. In Computerspielen wird genau so geprüft, ob ein Schuss trifft: Der Strahl ergibt mit der Kugel eine quadratische Gleichung. Zwei Lösungen heißen getroffen, eine doppelte gestreift, keine daneben.\n\nIngenieure mögen solche Grenzfälle nicht, denn kleinste Messfehler entscheiden dann zwischen null und zwei Lösungen. Beim Rechnen mit Computern sind mehrfache Nullstellen deshalb gefürchtet: Auch das Newton-Verfahren wird dort deutlich langsamer.\n\nIn der nächsten Lektion **Steckbriefaufgabe: die Rutsche** gehst du den umgekehrten Weg. Du kennst Eigenschaften des Graphen und suchst die Funktion dazu.',
    zh: '二重零点描述的总是临界情况：火车刚好擦过限高杆，球正好碰到横梁，光线作为切线从球边掠过。电脑游戏里正是这样判断子弹是否命中的：射线和球给出一个二次方程。两个解是命中，二重解是擦过，没有解是没打中。\n\n工程师不喜欢这种临界情况，因为极小的测量误差就会决定有零个解还是两个解。所以用计算机求解时，多重零点让人头疼：牛顿法在那里也会明显变慢。\n\n在下一课**待定系数法：设计滑梯**中，你要反过来做：已知图像的性质，去找函数。',
    en: 'Double zeros always describe a borderline case. A train just grazes a height limit, a ball touches the crossbar, a ray of light passes a sphere as a tangent. Computer games check in exactly this way whether a shot hits: the ray and the sphere give a quadratic equation. Two solutions mean a hit, a double one a graze, none a miss.\n\nEngineers do not like such borderline cases, because the smallest measuring errors then decide between no solution and two. In computer calculations multiple zeros are therefore feared: Newton\'s method, too, becomes much slower there.\n\nIn the next lesson, **Finding a function from its properties: the slide**, you go the other way. You know properties of the graph and look for the function.'
  },
  quiz: [
    {
      q: {
        de: 'Welche Funktion berührt die x-Achse bei x = 3 und schneidet sie bei x = −1?',
        zh: '哪个函数在 x = 3 处碰到 x 轴，在 x = −1 处穿过？',
        en: 'Which function touches the x-axis at x = 3 and crosses it at x = −1?'
      },
      options: [
        { de: '(x − 3)² (x + 1)', zh: '(x − 3)² (x + 1)', en: '(x − 3)² (x + 1)' },
        { de: '(x + 3)² (x − 1)', zh: '(x + 3)² (x − 1)', en: '(x + 3)² (x − 1)' },
        { de: '(x − 3)(x + 1)²', zh: '(x − 3)(x + 1)²', en: '(x − 3)(x + 1)²' }
      ],
      answer: 0,
      explain: {
        de: 'Berühren heißt doppelter Faktor (x − 3), schneiden heißt einfacher Faktor (x + 1).',
        zh: '碰到表示因式 (x − 3) 出现两次，穿过表示 (x + 1) 出现一次。',
        en: 'Touching means the double factor (x − 3), crossing the single factor (x + 1).'
      }
    },
    {
      q: { de: 'Welche Nullstellen hat f(x) = x³ − 4x?', zh: 'f(x) = x³ − 4x 的零点是什么？', en: 'Which zeros does f(x) = x³ − 4x have?' },
      options: [{ de: 'nur 2 und −2', zh: '只有 2 和 −2', en: 'only 2 and −2' }, { de: 'nur 4', zh: '只有 4', en: 'only 4' }, { de: '0, 2 und −2', zh: '0、2 和 −2', en: '0, 2 and −2' }],
      answer: 2,
      explain: { de: 'x³ − 4x = x · (x² − 4) = x · (x − 2)(x + 2).', zh: 'x³ − 4x = x · (x² − 4) = x · (x − 2)(x + 2)。', en: 'x³ − 4x = x · (x² − 4) = x · (x − 2)(x + 2).' }
    },
    {
      q: {
        de: 'Eine ganzrationale Funktion hat den Grad 4. Wie viele verschiedene Nullstellen kann sie höchstens haben?',
        zh: '一个四次多项式函数最多有几个不同的零点？',
        en: 'A polynomial function has degree 4. What is the largest number of different zeros it can have?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '2', zh: '2', en: '2' }],
      answer: 0,
      explain: {
        de: 'Jede Nullstelle liefert einen Faktor, und mehr als vier passen nicht hinein.',
        zh: '每个零点提供一个因式，最多只能有四个。',
        en: 'Every zero supplies a factor, and no more than four fit in.'
      }
    }
  ],
  ledger: [
    { v: 0.09, calc: () => 0.1 * 3.5 * 0.25, note: '' },
    { v: 0.11, calc: () => 0.1 * 4.5 * 0.25, note: '' },
    { v: 0.95, calc: () => 0.1 * (-2 / 3 + 2) * (-2 / 3 - 2) ** 2, note: 'max' },
    { v: -1.87, calc: () => -1.866, note: 'root h=0.2' },
    { v: 1.21, calc: () => 1.211, note: 'root' },
    { v: 2.66, calc: () => 2.655, note: 'root' },
    { v: -2.12, calc: () => -2.118, note: 'root h=-0.2' },
    { v: 0.2, calc: () => 0.2, note: '' },
    { v: 0.05, calc: () => 0.05, note: '' },
    { v: 0.1, calc: () => 0.1, note: '' },
    { v: 0.01, calc: () => 0.01, note: '' },
    { v: 0.001, calc: () => 0.001, note: '' },
    { v: 8, calc: () => 2 * 4, note: 'x³−2x²−4x+8' },
    { v: 1.5, calc: () => 1.5, note: '' },
    { v: 2.5, calc: () => 2.5, note: '' }
  ]
});
