/* A-D28 · Wissen: Die Kettenregel: Zahnräder */
Lab.deep({
  id: 'A-D28',
  lead: {
    de: 'Treibt ein Rad das nächste an, werden die Übersetzungen multipliziert. Genauso ist es bei verketteten Funktionen. Das ist die [[kettenregel]]: äußere Ableitung mal innere Ableitung.',
    zh: '一个齿轮带动下一个，传动倍数就相乘。复合函数也是这样。这就是[[kettenregel]]：外层导数乘内层导数。',
    en: 'If one gear drives the next, the ratios are multiplied. It is the same with composed functions. This is the [[kettenregel]]: outer derivative times inner derivative.'
  },
  seen: {
    de: 'Am Getriebe hast du Welle A gedreht. B lief mit dem Faktor 2 mit, C drehte sich 3-mal so schnell wie B. Nach einer Umdrehung von A hatte sich C 6-mal gedreht. Mit dem Faktor 3 für A → B waren es 9 Umdrehungen.\n\nDann lagen drei Lineale auf dem Tisch, eines für x, eines für u = x² + 1 und eines für y = u²/4. Alle haben denselben Maßstab. Deshalb konntest du sehen, wie ein kleiner Schritt gestreckt wird. Bei x = 1 stand dort:\n\n<table><tr><th>Δx</th><th>Δu/Δx</th><th>Δy/Δu</th><th>Δy/Δx</th></tr><tr><td>0,5</td><td>2,5</td><td>1,313</td><td>3,281</td></tr><tr><td>0,1</td><td>2,1</td><td>1,053</td><td>2,21</td></tr><tr><td>0,01</td><td>2,01</td><td>1,005</td><td>2,02</td></tr></table>\n\nIn jeder Zeile ist die letzte Zahl das Produkt der beiden davor (bis auf die Rundung). Wird Δx kleiner, gehen die Faktoren gegen 2 und 1, das Produkt gegen 2.\n\nBei x = 1,5 sind die Faktoren andere: 3 und 1,625. Das Produkt ist 4,875.',
    zh: '在齿轮装置上，你转动了轴 A。B 以 2 倍的速度跟着转，C 的转速是 B 的 3 倍。A 转一圈后，C 转了 6 圈。把 A → B 的倍数改成 3 时，是 9 圈。\n\n然后桌上放着三把尺子，一把表示 x，一把表示 u = x² + 1，一把表示 y = u²/4。它们的刻度比例相同，所以能看出一小步怎样被拉长。在 x = 1 处显示：\n\n<table><tr><th>Δx</th><th>Δu/Δx</th><th>Δy/Δu</th><th>Δy/Δx</th></tr><tr><td>0.5</td><td>2.5</td><td>1.313</td><td>3.281</td></tr><tr><td>0.1</td><td>2.1</td><td>1.053</td><td>2.21</td></tr><tr><td>0.01</td><td>2.01</td><td>1.005</td><td>2.02</td></tr></table>\n\n每一行最后的数都是前两个数的乘积（除去四舍五入的误差）。Δx 变小时，两个倍数趋于 2 和 1，乘积趋于 2。\n\n在 x = 1.5 处，倍数不一样：3 和 1.625，乘积是 4.875。',
    en: 'At the gear train you turned shaft A. B followed with the factor 2, C turned 3 times as fast as B. After one turn of A, C had turned 6 times. With the factor 3 for A → B it was 9 turns.\n\nThen three rulers lay on the table, one for x, one for u = x² + 1 and one for y = u²/4. All have the same scale. So you could see how a small step is stretched. At x = 1 it said:\n\n<table><tr><th>Δx</th><th>Δu/Δx</th><th>Δy/Δu</th><th>Δy/Δx</th></tr><tr><td>0.5</td><td>2.5</td><td>1.313</td><td>3.281</td></tr><tr><td>0.1</td><td>2.1</td><td>1.053</td><td>2.21</td></tr><tr><td>0.01</td><td>2.01</td><td>1.005</td><td>2.02</td></tr></table>\n\nIn every row the last number is the product of the two before it (apart from rounding). As Δx gets smaller, the factors tend to 2 and 1, the product to 2.\n\nAt x = 1.5 the factors are different: 3 and 1.625. The product is 4.875.'
  },
  why: {
    de: '**Die Ableitung ist ein Streckfaktor.** f′(x) = 3 heißt: Ein winziger Schritt an der Stelle x wird ungefähr dreimal so lang. Bei zwei Funktionen hintereinander wird der Schritt zweimal gestreckt, erst durch f, dann durch g. Zwei Streckungen nacheinander multiplizieren sich, wie bei den Zahnrädern.\n\n**Als Rechnung:** Solange Δu nicht null ist, gilt Δy/Δx = Δy/Δu · Δu/Δx. Das Δu kürzt sich weg. Lässt man Δx gegen 0 gehen, wird aus dem ersten Bruch g′(u) und aus dem zweiten f′(x). (Für einen vollständigen Beweis muss man auch den Fall Δu = 0 behandeln.)\n\n**Warum g′ an der Stelle f(x)?** Die zweite Funktion bekommt nie x zu sehen. Bei ihr kommt u = f(x) an. Auf den Linealen liest du ihre Streckung deshalb beim Stift auf der u-Skala ab. Für x = 1,5 ist das u = 3,25, nicht 1,5.\n\n**So findest du außen und innen:** Überlege, was du beim Ausrechnen mit dem Taschenrechner zuletzt tust. Bei (3x + 1)⁵ rechnest du zuerst 3x + 1 und potenzierst am Ende. Außen ist also die fünfte Potenz, innen 3x + 1.\n\n**Ein Vergleich:** Ein Wanderer steigt 300 m pro Stunde. Die Luft wird je 100 m Höhe um 0,65 °C kälter. Dann wird es für ihn pro Stunde um 3 · 0,65 °C = 1,95 °C kälter. Auch hier werden zwei Raten multipliziert, und die Einheit „Meter“ kürzt sich weg.\n\n**Warum ist die Streckung an jeder Stelle anders?** Ein Zahnradpaar hat überall denselben Faktor, eine gekrümmte Funktion nicht. Das u-Lineal zeigt es: Der Schritt von x = 0,5 aus wird mit etwa 1 gestreckt, der von x = 1,5 aus mit etwa 3. Deshalb gehört zu jeder Ableitung die Angabe, wo man gerade steht.\n\n**Warum nicht einfach ausmultiplizieren?** Bei (x² + 1)² geht das noch. Bei (3x + 1)⁵ wäre es mühsam, bei sin(2x) oder √(x² + 1) geht es gar nicht. Die [[kettenregel]] braucht nur die Ableitungen der beiden einfachen Bausteine.\n\n**Eine gute Gewohnheit:** Schreibe dir die innere Funktion extra auf, u = …, und daneben u′. Dann leite die äußere Funktion so ab, als wäre u eine gewöhnliche Variable. Zum Schluss setzt du für u wieder den Ausdruck in x ein und hängst · u′ an. Wer diese drei Schritte trennt, vergisst die innere Ableitung fast nie.\n\n**Was ist, wenn ein Faktor null ist?** Bei x = 0 hat x² + 1 die Steigung 0. Dann ist auch h′(0) = 0, egal wie stark die äußere Funktion streckt. Steht im Getriebe ein Rad still, bewegt sich dahinter nichts mehr.',
    zh: '**导数是一个拉伸倍数。** f′(x) = 3 的意思是：在 x 处的一个微小步长大约变成原来的三倍。两个函数接连作用时，步长被拉伸两次，先由 f，再由 g。接连两次拉伸，倍数相乘，就像齿轮一样。\n\n**写成算式：** 只要 Δu 不为零，就有 Δy/Δx = Δy/Δu · Δu/Δx，Δu 约掉了。让 Δx 趋于 0，第一个分式变成 g′(u)，第二个变成 f′(x)。（完整的证明还要处理 Δu = 0 的情况。）\n\n**为什么 g′ 要取在 f(x) 处？** 第二个函数根本见不到 x，到它那里的是 u = f(x)。所以在尺子上，要在 u 尺的指针处读它的倍数。x = 1.5 时那里是 u = 3.25，而不是 1.5。\n\n**怎样分清外层和内层：** 想一想用计算器算时最后一步做什么。对 (3x + 1)⁵，先算 3x + 1，最后才乘方。所以外层是五次方，内层是 3x + 1。\n\n**打个比方：** 一个徒步者每小时上升 300 m。高度每增加 100 m，气温下降 0.65 °C。那么对他来说，每小时气温下降 3 · 0.65 °C = 1.95 °C。这里也是两个变化率相乘，单位“米”约掉了。\n\n**为什么每个位置的拉伸倍数不同？** 一对齿轮的倍数处处相同，弯曲的函数却不是。u 尺显示：从 x = 0.5 出发的一步大约拉长到 1 倍，从 x = 1.5 出发的一步大约拉长到 3 倍。所以说到导数，总要说明是在哪个位置。\n\n**为什么不直接展开？** (x² + 1)² 还可以展开。(3x + 1)⁵ 就很费事，sin(2x) 或 √(x² + 1) 根本无法展开。[[kettenregel]]只需要两个简单部分各自的导数。\n\n**一个好习惯：** 把内层函数单独写出来，u = …，旁边写上 u′。然后把 u 当成普通变量，对外层函数求导。最后把 u 换回含 x 的式子，再乘上 u′。把这三步分开写，就几乎不会忘记内层导数。\n\n**如果有一个因子是零呢？** 在 x = 0 处，x² + 1 的斜率是 0。那么 h′(0) 也等于 0，不管外层函数拉伸多少倍。齿轮组里有一个轮子不动，后面的就都不动。',
    en: '**The derivative is a stretching factor.** f′(x) = 3 means: a tiny step at the place x becomes about three times as long. With two functions one after the other, the step is stretched twice, first by f, then by g. Two stretches in a row multiply, as with the gears.\n\n**As a calculation:** as long as Δu is not zero, Δy/Δx = Δy/Δu · Δu/Δx. The Δu cancels. If Δx tends to 0, the first fraction becomes g′(u) and the second f′(x). (A complete proof must also deal with the case Δu = 0.)\n\n**Why g′ at the place f(x)?** The second function never gets to see x. What arrives there is u = f(x). So on the rulers you read off its stretch at the pin on the u-scale. For x = 1.5 that is u = 3.25, not 1.5.\n\n**How to find outside and inside:** think about what you do last when you use a calculator. For (3x + 1)⁵ you first work out 3x + 1 and take the power at the end. So the fifth power is outside, 3x + 1 is inside.\n\n**A comparison:** a hiker climbs 300 m per hour. The air gets 0.65 °C colder per 100 m of height. So for the hiker it gets 3 · 0.65 °C = 1.95 °C colder per hour. Here too two rates are multiplied, and the unit "metre" cancels.\n\n**Why is the stretch different at every place?** A pair of gears has the same factor everywhere, a curved function does not. The u-ruler shows it: the step starting at x = 0.5 is stretched by about 1, the one starting at x = 1.5 by about 3. That is why a derivative always needs the information where you are.\n\n**Why not simply multiply out?** For (x² + 1)² that still works. For (3x + 1)⁵ it would be tedious, for sin(2x) or √(x² + 1) it is impossible. The [[kettenregel]] only needs the derivatives of the two simple building blocks.\n\n**A good habit:** write down the inner function separately, u = …, and next to it u′. Then differentiate the outer function as if u were an ordinary variable. At the end put the expression in x back in for u and multiply by u′. If you keep these three steps apart, you will hardly ever forget the inner derivative.\n\n**What if one factor is zero?** At x = 0, x² + 1 has the slope 0. Then h′(0) = 0 too, however strongly the outer function stretches. If one wheel in the gear train stands still, nothing behind it moves.'
  },
  formula: {
    intro: {
      de: 'Schreibe die Verkettung als y = g(u) mit u = f(x). Leite beide einzeln ab und multipliziere.',
      zh: '把复合函数写成 y = g(u)，u = f(x)。分别求导，再相乘。',
      en: 'Write the composition as y = g(u) with u = f(x). Differentiate both separately and multiply.'
    },
    eq: 'dy/dx = dy/du · du/dx    (g(f(x)))′ = g′(f(x)) · f′(x)',
    read: {
      de: 'Die Ableitung ist g Strich an der Stelle f von x, mal f Strich von x.',
      zh: '导数等于 g′ 在 f(x) 处的值，乘以 f′(x)。',
      en: 'The derivative is g prime at f of x, times f prime of x.'
    },
    symbols: [
      ['f, u', { de: 'innere Funktion und ihr Wert u = f(x)', zh: '内层函数及其值 u = f(x)', en: 'inner function and its value u = f(x)' }],
      ['g, y', { de: 'äußere Funktion und ihr Wert y = g(u)', zh: '外层函数及其值 y = g(u)', en: 'outer function and its value y = g(u)' }],
      ['du/dx, dy/du', { de: 'innere und äußere Ableitung', zh: '内层导数和外层导数', en: 'inner and outer derivative' }]
    ],
    example: {
      de: 'h(x) = (x² + 1)²/4 an der Stelle x = 1,5:\n\n1. Innen: u = x² + 1 = 2,25 + 1 = 3,25. Ableitung 2x = 3.\n\n2. Außen: y = u²/4. Ableitung u/2 = 1,625.\n\n3. Multiplizieren: h′(1,5) = 1,625 · 3 = **4,875**.\n\n4. Probe mit der ausmultiplizierten Form: h(x) = x⁴/4 + x²/2 + 1/4, also h′(x) = x³ + x. Bei 1,5 sind das 3,375 + 1,5 = 4,875. ✓',
      zh: 'h(x) = (x² + 1)²/4 在 x = 1.5 处：\n\n1. 内层：u = x² + 1 = 2.25 + 1 = 3.25，导数 2x = 3。\n\n2. 外层：y = u²/4，导数 u/2 = 1.625。\n\n3. 相乘：h′(1.5) = 1.625 · 3 = **4.875**。\n\n4. 用展开式验证：h(x) = x⁴/4 + x²/2 + 1/4，所以 h′(x) = x³ + x。在 1.5 处是 3.375 + 1.5 = 4.875。✓',
      en: 'h(x) = (x² + 1)²/4 at x = 1.5:\n\n1. Inside: u = x² + 1 = 2.25 + 1 = 3.25. Derivative 2x = 3.\n\n2. Outside: y = u²/4. Derivative u/2 = 1.625.\n\n3. Multiply: h′(1.5) = 1.625 · 3 = **4.875**.\n\n4. Check with the expanded form: h(x) = x⁴/4 + x²/2 + 1/4, so h′(x) = x³ + x. At 1.5 this is 3.375 + 1.5 = 4.875. ✓'
    },
    deeper: {
      de: 'Drei Funktionen hintereinander brauchen drei Faktoren, wie drei Zahnradpaare. Für h(x) = sin²(3x) ist außen das Quadrat, in der Mitte der Sinus, innen 3x. Also h′(x) = 2 · sin(3x) · cos(3x) · 3 = 6 · sin(3x) · cos(3x).\n\nRückwärts gelesen hilft die Regel beim Integrieren: Steht irgendwo die innere Ableitung als Faktor dabei, kann man die Verkettung oft wieder zusammensetzen.',
      zh: '三个函数接连作用就需要三个倍数，像三对齿轮一样。对 h(x) = sin²(3x)，外层是平方，中间是正弦，内层是 3x。所以 h′(x) = 2 · sin(3x) · cos(3x) · 3 = 6 · sin(3x) · cos(3x)。\n\n把法则倒过来读，对积分也有帮助：如果式子里恰好有内层导数作因子，往往就能把复合函数重新拼起来。',
      en: 'Three functions one after the other need three factors, like three pairs of gears. For h(x) = sin²(3x) the square is outside, the sine in the middle and 3x inside. So h′(x) = 2 · sin(3x) · cos(3x) · 3 = 6 · sin(3x) · cos(3x).\n\nRead backwards, the rule helps with integration: if the inner derivative appears as a factor somewhere, you can often put the composition back together.'
    }
  },
  mistakes: [
    {
      claim: { de: '„((3x + 1)⁵)′ = 5 · (3x + 1)⁴.“', zh: '“((3x + 1)⁵)′ = 5 · (3x + 1)⁴。”', en: '"((3x + 1)⁵)′ = 5 · (3x + 1)⁴."' },
      fix: {
        de: 'Hier fehlt die innere Ableitung 3. Das ist, als würde man das erste Zahnradpaar vergessen.',
        zh: '漏掉了内层导数 3，就像忘了第一对齿轮。',
        en: 'The inner derivative 3 is missing. That is like forgetting the first pair of gears.'
      }
    },
    {
      claim: { de: '„Die beiden Ableitungen werden addiert.“', zh: '“把两个导数相加。”', en: '"The two derivatives are added."' },
      fix: {
        de: 'Dann würde sich C im Getriebe 5-mal drehen statt 6-mal. Streckungen nacheinander multiplizieren sich.',
        zh: '那样齿轮 C 就该转 5 圈，而不是 6 圈。接连的拉伸要相乘。',
        en: 'Then C in the gear train would turn 5 times instead of 6 times. Stretches in a row multiply.'
      }
    },
    {
      claim: { de: '„(sin(x²))′ = cos(2x).“', zh: '“(sin(x²))′ = cos(2x)。”', en: '"(sin(x²))′ = cos(2x)."' },
      fix: {
        de: 'Die innere Funktion bleibt in der äußeren Ableitung stehen, wie sie ist. Richtig: cos(x²) · 2x.',
        zh: '外层求导时，里面的函数保持原样。正确的是 cos(x²) · 2x。',
        en: 'The inner function stays as it is in the outer derivative. Correct: cos(x²) · 2x.'
      }
    },
    {
      claim: { de: '„Die äußere Ableitung nimmt man bei x.“', zh: '“外层导数取在 x 处。”', en: '"The outer derivative is taken at x."' },
      fix: {
        de: 'Bei x = 1,5 wäre das u/2 mit u = 1,5, also 0,75. Beim zweiten Lineal kommt aber u = 3,25 an, und der Faktor ist 1,625.',
        zh: '在 x = 1.5 处，那就是把 u = 1.5 代入 u/2，得 0.75。可是到达第二把尺子的是 u = 3.25，倍数是 1.625。',
        en: 'At x = 1.5 that would be u/2 with u = 1.5, so 0.75. But u = 3.25 arrives at the second ruler, and the factor is 1.625.'
      }
    }
  ],
  life: {
    de: 'Ein Fahrrad ist eine Kette im doppelten Sinn: Vom Pedal zum Hinterrad gibt es einen Faktor (die Gangschaltung), vom Hinterrad zur Strecke einen zweiten (den Radumfang). Beide zusammen sagen, wie viele Meter du pro Kurbelumdrehung fährst.\n\nAuch das Training künstlicher neuronaler Netze beruht auf der Kettenregel. Ein Netz besteht aus vielen Schichten hintereinander. Um zu wissen, wie stark ein Regler in einer frühen Schicht das Ergebnis beeinflusst, multipliziert man die Ableitungen entlang des Weges. Das Verfahren heißt Backpropagation.\n\nAuch Währungen verketten sich: Kostet 1 Pfund 1,20 € und 1 € wiederum 1,10 Dollar, dann bekommst du für 1 Pfund 1,20 · 1,10 = 1,32 Dollar. Niemand käme auf die Idee, die beiden Kurse zu addieren.\n\nIn der nächsten Lektion, **Die Ableitung des Sinus am Rad**, liest du die Ableitung an einem Pfeil ab.',
    zh: '自行车就有这样一串倍数：从踏板到后轮是一个倍数（变速器），从后轮到路程是另一个倍数（车轮周长）。两者合起来，就是踏板转一圈能前进多少米。\n\n训练人工神经网络也要靠链式法则。一个网络由许多层先后相接。想知道前面某一层的一个参数对结果影响多大，就把沿途的导数相乘。这个方法叫反向传播。\n\n换钱也是一环扣一环：如果 1 英镑值 1.20 欧元，1 欧元值 1.10 美元，那么 1 英镑能换 1.20 · 1.10 = 1.32 美元。谁也不会想到把两个汇率相加。\n\n下一课**轮子上的正弦导数**中，你将从一支箭头上读出导数。',
    en: 'A bicycle has such a chain of factors: from the pedal to the rear wheel there is one factor (the gears), from the rear wheel to the distance a second one (the circumference of the wheel). Together they tell how many metres you travel per turn of the pedals.\n\nTraining artificial neural networks relies on the chain rule too. A network consists of many layers one after the other. To know how strongly a parameter in an early layer affects the result, you multiply the derivatives along the way. The method is called backpropagation.\n\nCurrencies form a chain too: if 1 pound costs €1.20 and €1 costs 1.10 dollars, then 1 pound gets you 1.20 · 1.10 = 1.32 dollars. Nobody would think of adding the two rates.\n\nIn the next lesson, **The derivative of the sine on a wheel**, you will read off the derivative from an arrow.'
  },
  quiz: [
    {
      q: { de: 'h(x) = (x² − 3)⁴. Was ist h′(x)?', zh: 'h(x) = (x² − 3)⁴。h′(x) 是什么？', en: 'h(x) = (x² − 3)⁴. What is h′(x)?' },
      options: [
        { de: '8x · (x² − 3)³', zh: '8x · (x² − 3)³', en: '8x · (x² − 3)³' },
        { de: '4 · (x² − 3)³', zh: '4 · (x² − 3)³', en: '4 · (x² − 3)³' },
        { de: '4 · (2x)³', zh: '4 · (2x)³', en: '4 · (2x)³' }
      ],
      answer: 0,
      explain: { de: 'Außen 4u³, innen 2x: 4 · (x² − 3)³ · 2x.', zh: '外层 4u³，内层 2x：4 · (x² − 3)³ · 2x。', en: 'Outside 4u³, inside 2x: 4 · (x² − 3)³ · 2x.' }
    },
    {
      q: {
        de: 'Es ist f(2) = 5, f′(2) = 3, g′(5) = 4 und g′(2) = 7. Wie groß ist die Ableitung von g(f(x)) bei x = 2?',
        zh: '已知 f(2) = 5，f′(2) = 3，g′(5) = 4，g′(2) = 7。g(f(x)) 在 x = 2 处的导数是多少？',
        en: 'Given f(2) = 5, f′(2) = 3, g′(5) = 4 and g′(2) = 7. What is the derivative of g(f(x)) at x = 2?'
      },
      options: [{ de: '12', zh: '12', en: '12' }, { de: '21', zh: '21', en: '21' }, { de: '7', zh: '7', en: '7' }],
      answer: 0,
      explain: { de: 'g′ wird bei f(2) = 5 genommen: 4 · 3 = 12.', zh: 'g′ 要取在 f(2) = 5 处：4 · 3 = 12。', en: 'g′ is taken at f(2) = 5: 4 · 3 = 12.' }
    },
    {
      q: {
        de: 'Der Radius eines Ballons wächst mit 2 cm/s. Bei r = 10 cm ist dV/dr = 4πr² ≈ 1257 cm³ pro cm. Wie schnell wächst das Volumen dann?',
        zh: '气球的半径以 2 cm/s 增长。r = 10 cm 时 dV/dr = 4πr² ≈ 1257 cm³ 每 cm。这时体积增长多快？',
        en: 'The radius of a balloon grows at 2 cm/s. At r = 10 cm, dV/dr = 4πr² ≈ 1257 cm³ per cm. How fast does the volume grow then?'
      },
      options: [
        { de: 'etwa 2513 cm³/s', zh: '约 2513 cm³/s', en: 'about 2513 cm³/s' },
        { de: 'etwa 1259 cm³/s', zh: '约 1259 cm³/s', en: 'about 1259 cm³/s' },
        { de: 'etwa 628 cm³/s', zh: '约 628 cm³/s', en: 'about 628 cm³/s' }
      ],
      answer: 0,
      explain: { de: 'dV/dt = dV/dr · dr/dt = 4π · 100 · 2 ≈ 2513.', zh: 'dV/dt = dV/dr · dr/dt = 4π · 100 · 2 ≈ 2513。', en: 'dV/dt = dV/dr · dr/dt = 4π · 100 · 2 ≈ 2513.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => 6, note: 'gears' },
    { v: 9, calc: () => 9, note: 'gears' },
    { v: 2.5, calc: () => (3.25 - 2) / 0.5, note: 'du/dx' },
    { v: 1.313, calc: () => (3.25 ** 2 - 4) / 4 / 1.25, note: 'dy/du' },
    { v: 3.281, calc: () => (3.25 ** 2 - 4) / 4 / 0.5, note: 'dy/dx' },
    { v: 2.1, calc: () => (2.21 - 2) / 0.1, note: 'du/dx' },
    { v: 1.053, calc: () => (2.21 + 2) / 4 + 1e-9, note: 'dy/du' },
    { v: 2.21, calc: () => (2.21 ** 2 - 4) / 4 / 0.1, note: 'dy/dx' },
    { v: 2.01, calc: () => (2.0201 - 2) / 0.01, note: 'du/dx' },
    { v: 1.005, calc: () => 4.0201 / 4, note: 'dy/du' },
    { v: 2.02, calc: () => (2.0201 ** 2 - 4) / 4 / 0.01, note: 'dy/dx' },
    { v: 3.25, calc: () => 3.25, note: 'u' },
    { v: 1.625, calc: () => 3.25 / 2, note: 'dy/du' },
    { v: 4.875, calc: () => 3 * 1.625, note: 'dy/dx' },
    { v: 2.25, calc: () => 1.5 ** 2, note: 'x²' },
    { v: 3.375, calc: () => 1.5 ** 3, note: 'x³' },
    { v: 1.95, calc: () => 3 * 0.65, note: 'hiker' },
    { v: 0.65, calc: () => 0.65, note: 'given' },
    { v: 1257, calc: () => 400 * Math.PI, note: 'balloon' },
    { v: 2513, calc: () => 800 * Math.PI, note: 'balloon' },
    { v: 1.5, calc: () => 1.5, note: 'x' }
  ]
});
