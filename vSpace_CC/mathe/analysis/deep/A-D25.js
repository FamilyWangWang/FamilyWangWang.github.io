/* A-D25 · Wissen: Achterbahn: Steigung, Krümmung und Wendepunkt */
Lab.deep({
  id: 'A-D25',
  lead: {
    de: 'Die erste [[ableitung]] sagt, wie steil ein Graph ist. Die zweite sagt, wie er sich krümmt. Zusammen verraten sie Hochpunkte, Tiefpunkte und [[wendepunkt|Wendepunkte]], ganz ohne Zeichnung.',
    zh: '一阶[[ableitung]]说明图像有多陡，二阶导数说明它怎样弯。两者合起来，不画图也能找出极大值点、极小值点和[[wendepunkt]]。',
    en: 'The first [[ableitung]] tells how steep a graph is. The second tells how it bends. Together they reveal high points, low points and [[wendepunkt|inflection points]] without any drawing.'
  },
  seen: {
    de: 'Der Wagen fuhr auf dem Graphen von f(x) = x³/16 − 3x²/4 + 9x/4 + 1 von x = 0 bis x = 8. Der grüne Stab zeigte die [[tangente]], die Zeile darunter Höhe und Steigung.\n\nDu hast getippt, wo die Abfahrt am steilsten ist, und dann mit dem Regler **Stelle x** nachgesehen:\n\n<table><tr><th>x</th><th>f(x)</th><th>f′(x)</th><th>f″(x)</th></tr><tr><td>2</td><td>3,00</td><td>0,00</td><td>−0,75</td></tr><tr><td>3</td><td>2,69</td><td>−0,56</td><td>−0,38</td></tr><tr><td>4</td><td>2,00</td><td>−0,75</td><td>0,00</td></tr><tr><td>5</td><td>1,31</td><td>−0,56</td><td>0,38</td></tr><tr><td>6</td><td>1,00</td><td>0,00</td><td>0,75</td></tr></table>\n\nAm steilsten bergab geht es bei x = 4. Dort hat der Graph von f′ seinen tiefsten Punkt.\n\nDann wurde die Bahn gefärbt: rot bis x = 4 (Rechtskurve), blau danach (Linkskurve). Zuletzt hast du f″ abgelesen: negativ am Hochpunkt, null am Wendepunkt, positiv am Tiefpunkt.',
    zh: '小车沿着 f(x) = x³/16 − 3x²/4 + 9x/4 + 1 的图像从 x = 0 走到 x = 8。绿色的杆表示[[tangente]]，下面一行显示高度和斜率。\n\n你先猜下坡哪里最陡，再用**位置 x** 滑块查看：\n\n<table><tr><th>x</th><th>f(x)</th><th>f′(x)</th><th>f″(x)</th></tr><tr><td>2</td><td>3.00</td><td>0.00</td><td>−0.75</td></tr><tr><td>3</td><td>2.69</td><td>−0.56</td><td>−0.38</td></tr><tr><td>4</td><td>2.00</td><td>−0.75</td><td>0.00</td></tr><tr><td>5</td><td>1.31</td><td>−0.56</td><td>0.38</td></tr><tr><td>6</td><td>1.00</td><td>0.00</td><td>0.75</td></tr></table>\n\n下坡最陡的地方是 x = 4，f′ 的图像在那里达到最低点。\n\n接着轨道上了色：x = 4 之前是红色（右弯），之后是蓝色（左弯）。最后你读出了 f″：极大值点处为负，拐点处为零，极小值点处为正。',
    en: 'The car ran on the graph of f(x) = x³/16 − 3x²/4 + 9x/4 + 1 from x = 0 to x = 8. The green rod showed the [[tangente]], the line below it height and slope.\n\nYou guessed where the descent is steepest and then checked with the slider **Position x**:\n\n<table><tr><th>x</th><th>f(x)</th><th>f′(x)</th><th>f″(x)</th></tr><tr><td>2</td><td>3.00</td><td>0.00</td><td>−0.75</td></tr><tr><td>3</td><td>2.69</td><td>−0.56</td><td>−0.38</td></tr><tr><td>4</td><td>2.00</td><td>−0.75</td><td>0.00</td></tr><tr><td>5</td><td>1.31</td><td>−0.56</td><td>0.38</td></tr><tr><td>6</td><td>1.00</td><td>0.00</td><td>0.75</td></tr></table>\n\nThe steepest descent is at x = 4. There the graph of f′ has its lowest point.\n\nThen the track was coloured: red up to x = 4 (right bend), blue after it (left bend). Finally you read off f″: negative at the high point, zero at the inflection point, positive at the low point.'
  },
  why: {
    de: '**f″ ist die Steigung der Steigung.** Zu jeder Stelle x gehört eine Zahl f′(x). Diese Zahlen bilden selbst eine Funktion, und die kannst du noch einmal ableiten. Ist f″ negativ, wird f′ kleiner, je weiter du nach rechts gehst. Der Stab an der Bahn kippt dann im Uhrzeigersinn: Rechtskurve. Ist f″ positiv, kippt er gegen den Uhrzeigersinn: Linkskurve.\n\n**Warum entscheidet f″ zwischen Hoch- und Tiefpunkt?** An beiden Punkten ist die Tangente waagerecht, f′ = 0. In einer Rechtskurve nimmt f′ ab: vorher war es positiv (bergauf), nachher ist es negativ (bergab). Das ist ein Gipfel. In einer Linkskurve ist es umgekehrt, und du stehst in einem Tal.\n\n**Und der Wendepunkt?** Beim Übergang von Rechts- zu Linkskurve hört f′ auf zu fallen und beginnt zu steigen. Dort hat f′ einen Extremwert. Deshalb ist die Bahn am Wendepunkt steiler bergab als an den Nachbarstellen.\n\nDer Vergleich mit dem Auto hilft beim Merken: Wer die Kurve auf der Karte abfährt, hält das Lenkrad erst nach rechts, dann nach links. Im Wendepunkt geht es durch die Mitte.\n\n**Vorsicht bei f″ = 0:** Das allein genügt nicht. Bei g(x) = x⁴ ist g″(0) = 0, aber links und rechts davon ist g″ positiv. Es gibt keinen Wechsel, also keinen Wendepunkt.\n\n**Eine Reihenfolge, die immer passt:** Willst du einen Graphen untersuchen, arbeite dich von oben nach unten vor. f selbst sagt dir die Höhen und die Nullstellen. f′ sagt dir, wo es bergauf und bergab geht und wo waagerechte Tangenten liegen. f″ sagt dir, um welche Art von Punkt es sich handelt und wo die Krümmung wechselt. So eine Untersuchung heißt in der Schule Kurvendiskussion. Verwechsle dabei die drei Ebenen nicht: Setzt du x = 4 in f ein, bekommst du die Höhe 2, in f′ die Steigung −0,75 und in f″ die Krümmung 0. Drei verschiedene Fragen, drei verschiedene Antworten zur selben Stelle.\n\nAuch auf der echten Bahn spürt man den Unterschied. In der Rechtskurve über den Gipfel wird man leichter und hebt fast aus dem Sitz ab. In der Linkskurve durch das Tal drückt es einen in den Sitz.',
    zh: '**f″ 是“斜率的斜率”。** 每个位置 x 对应一个数 f′(x)。这些数本身构成一个函数，可以再求一次导。如果 f″ 为负，越往右 f′ 越小，轨道上的杆就顺时针倾转：右弯。如果 f″ 为正，杆就逆时针倾转：左弯。\n\n**为什么 f″ 能区分极大值点和极小值点？** 两处的切线都是水平的，f′ = 0。在右弯里 f′ 减小：之前为正（上坡），之后为负（下坡），这就是山顶。在左弯里正好相反，你在谷底。\n\n**拐点又是怎么回事？** 从右弯过渡到左弯时，f′ 停止减小，开始增大。f′ 在那里取到极值，所以轨道在拐点处比旁边的位置下降得更陡。\n\n用开车来比喻容易记住：沿着地图上的曲线开，方向盘先向右，再向左，在拐点处经过正中。\n\n**注意 f″ = 0：** 单凭这一点还不够。对 g(x) = x⁴，g″(0) = 0，可是它的左右两边 g″ 都是正的。没有变号，所以没有拐点。\n\n**一个总是适用的顺序：** 研究图像时，从上到下一层层来。f 本身告诉你高度和零点；f′ 告诉你哪里上坡、哪里下坡、哪里切线水平；f″ 告诉你那是哪一类点，以及弯曲在哪里改变方向。学校里把这叫作函数图像的讨论。不要把三层混在一起：把 x = 4 代入 f，得到高度 2；代入 f′，得到斜率 −0.75；代入 f″，得到 0。同一个位置，三个不同的问题，三个不同的答案。\n\n在真正的过山车上也能感觉到区别。在经过山顶的右弯里，人会变轻，几乎要离开座位；在经过谷底的左弯里，人会被压向座位。',
    en: '**f″ is the slope of the slope.** Every place x has a number f′(x). These numbers form a function themselves, and you can differentiate it again. If f″ is negative, f′ gets smaller the further right you go. The rod on the track then tilts clockwise: right bend. If f″ is positive, it tilts anticlockwise: left bend.\n\n**Why does f″ decide between high and low point?** At both points the tangent is horizontal, f′ = 0. In a right bend f′ decreases: before, it was positive (uphill), afterwards it is negative (downhill). That is a top. In a left bend it is the other way round, and you are in a valley.\n\n**And the inflection point?** At the change from right to left bend, f′ stops falling and starts to rise. There f′ has an extreme value. That is why the track goes down more steeply at the inflection point than at the neighbouring places.\n\nThe comparison with a car helps you remember: driving the curve on the map, you first hold the wheel to the right, then to the left. At the inflection point it passes the middle.\n\n**Careful with f″ = 0:** that alone is not enough. For g(x) = x⁴, g″(0) = 0, but on both sides g″ is positive. There is no change of sign, so no inflection point.\n\n**An order that always works:** if you want to examine a graph, work your way down. f itself tells you the heights and the zeros. f′ tells you where it goes uphill and downhill and where the tangents are horizontal. f″ tells you what kind of point it is and where the bending changes. At school this is called curve sketching. Do not mix up the three levels: put x = 4 into f and you get the height 2, into f′ the slope −0.75, and into f″ the value 0. Three different questions, three different answers about the same place.\n\nOn a real track you can feel the difference too. In the right bend over the top you become lighter and almost lift off the seat. In the left bend through the valley you are pressed into the seat.'
  },
  formula: {
    intro: {
      de: 'Zuerst zweimal ableiten, dann die Nullstellen von f′ und f″ suchen und die Vorzeichen prüfen.',
      zh: '先求两次导，再找 f′ 和 f″ 的零点，并检查符号。',
      en: 'First differentiate twice, then find the zeros of f′ and f″ and check the signs.'
    },
    eq: 'f′(x₀) = 0 , f″(x₀) < 0 ⇒ H    f′(x₀) = 0 , f″(x₀) > 0 ⇒ T    f″(x₀) = 0 (± → ∓) ⇒ W',
    read: {
      de: 'f Strich gleich null und f zwei Strich negativ: Hochpunkt. Mit f zwei Strich positiv: Tiefpunkt. f zwei Strich gleich null mit Vorzeichenwechsel: Wendepunkt.',
      zh: 'f′ 等于零且 f″ 为负：极大值点；f″ 为正：极小值点；f″ 等于零并且变号：拐点。',
      en: 'f prime equals zero and f double prime negative: high point. With f double prime positive: low point. f double prime equals zero with a change of sign: inflection point.'
    },
    symbols: [
      ['f′', { de: 'erste Ableitung, Steigung des Graphen', zh: '一阶导数，图像的斜率', en: 'first derivative, slope of the graph' }],
      ['f″', { de: 'zweite Ableitung, Änderung der Steigung', zh: '二阶导数，斜率的变化率', en: 'second derivative, rate of change of the slope' }],
      ['H, T, W', { de: 'Hochpunkt, Tiefpunkt, Wendepunkt', zh: '极大值点、极小值点、拐点', en: 'high point, low point, inflection point' }]
    ],
    example: {
      de: 'Für die Achterbahn:\n\n1. Ableiten: f′(x) = 3x²/16 − 3x/2 + 9/4 und f″(x) = 3x/8 − 3/2.\n\n2. f′(x) = 0 mit 16/3 malnehmen: x² − 8x + 12 = 0, also x = 2 oder x = 6.\n\n3. Prüfen: f″(2) = −0,75 < 0, Hochpunkt H(2 | 3). f″(6) = 0,75 > 0, Tiefpunkt T(6 | 1).\n\n4. f″(x) = 0: 3x/8 = 3/2, also x = 4. Davor ist f″ negativ, danach positiv: Wendepunkt W(4 | 2).\n\n5. Steigung dort: f′(4) = 3 − 6 + 2,25 = **−0,75**.',
      zh: '以过山车为例：\n\n1. 求导：f′(x) = 3x²/16 − 3x/2 + 9/4，f″(x) = 3x/8 − 3/2。\n\n2. f′(x) = 0 两边乘以 16/3：x² − 8x + 12 = 0，所以 x = 2 或 x = 6。\n\n3. 检验：f″(2) = −0.75 < 0，极大值点 H(2 | 3)。f″(6) = 0.75 > 0，极小值点 T(6 | 1)。\n\n4. f″(x) = 0：3x/8 = 3/2，所以 x = 4。之前 f″ 为负，之后为正：拐点 W(4 | 2)。\n\n5. 那里的斜率：f′(4) = 3 − 6 + 2.25 = **−0.75**。',
      en: 'For the roller coaster:\n\n1. Differentiate: f′(x) = 3x²/16 − 3x/2 + 9/4 and f″(x) = 3x/8 − 3/2.\n\n2. Multiply f′(x) = 0 by 16/3: x² − 8x + 12 = 0, so x = 2 or x = 6.\n\n3. Check: f″(2) = −0.75 < 0, high point H(2 | 3). f″(6) = 0.75 > 0, low point T(6 | 1).\n\n4. f″(x) = 0: 3x/8 = 3/2, so x = 4. Before it f″ is negative, after it positive: inflection point W(4 | 2).\n\n5. Slope there: f′(4) = 3 − 6 + 2.25 = **−0.75**.'
    },
    deeper: {
      de: 'Man kann noch eine Stufe weitergehen. Statt den Vorzeichenwechsel zu prüfen, setzt man die Stelle in die dritte Ableitung ein. Ist f″(x₀) = 0 und f‴(x₀) nicht null, liegt sicher ein Wendepunkt vor. Bei der Achterbahn ist f‴(x) = 3/8, also überall positiv: Bei x = 4 geht es von der Rechts- in die Linkskurve. Ist auch f‴(x₀) = 0, hilft nur der Vorzeichenwechsel.',
      zh: '还可以再往前走一步。不检查变号，而是把该位置代入三阶导数。如果 f″(x₀) = 0 而 f‴(x₀) 不为零，那里一定是拐点。过山车的 f‴(x) = 3/8，处处为正：在 x = 4 处由右弯变成左弯。如果 f‴(x₀) 也等于 0，就只能检查变号。',
      en: 'You can go one step further. Instead of checking the change of sign, you put the place into the third derivative. If f″(x₀) = 0 and f‴(x₀) is not zero, there is certainly an inflection point. For the roller coaster f‴(x) = 3/8, positive everywhere: at x = 4 the right bend turns into a left bend. If f‴(x₀) = 0 too, only the change of sign helps.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Am Hochpunkt ist f″ am größten.“', zh: '“在极大值点处 f″ 最大。”', en: '"At a high point f″ is largest."' },
      fix: {
        de: 'f″ beschreibt nicht die Höhe, sondern die Krümmung. Am Hochpunkt der Bahn ist f″(2) = −0,75, also negativ.',
        zh: 'f″ 描述的不是高度，而是弯曲。轨道的极大值点处 f″(2) = −0.75，是负的。',
        en: 'f″ does not describe the height but the bending. At the high point of the track f″(2) = −0.75, so it is negative.'
      }
    },
    {
      claim: { de: '„f″ = 0 bedeutet immer Wendepunkt.“', zh: '“f″ = 0 就一定是拐点。”', en: '"f″ = 0 always means an inflection point."' },
      fix: {
        de: 'f″ muss dort auch das Vorzeichen wechseln. Bei x⁴ ist f″(0) = 0, der Graph hat bei 0 aber einen Tiefpunkt.',
        zh: 'f″ 在那里还必须变号。x⁴ 满足 f″(0) = 0，但图像在 0 处是极小值点。',
        en: 'f″ must also change sign there. For x⁴, f″(0) = 0, but the graph has a low point at 0.'
      }
    },
    {
      claim: { de: '„Wo f″ negativ ist, geht es bergab.“', zh: '“f″ 为负的地方就是下坡。”', en: '"Where f″ is negative, the graph goes downhill."' },
      fix: {
        de: 'Bergab heißt f′ < 0. Zwischen x = 0 und x = 2 steigt die Bahn, obwohl f″ negativ ist: Sie steigt immer langsamer.',
        zh: '下坡是 f′ < 0。在 x = 0 和 x = 2 之间轨道在上升，虽然 f″ 为负：只是升得越来越慢。',
        en: 'Downhill means f′ < 0. Between x = 0 and x = 2 the track rises although f″ is negative: it rises more and more slowly.'
      }
    },
    {
      claim: { de: '„Am Wendepunkt ist die Tangente waagerecht.“', zh: '“拐点处切线是水平的。”', en: '"At the inflection point the tangent is horizontal."' },
      fix: {
        de: 'Das kann vorkommen, dann heißt er Sattelpunkt. Auf der Achterbahn ist die Steigung in W aber −0,75, so steil bergab wie sonst nirgends.',
        zh: '有这种可能，那时叫鞍点。但在过山车上，W 处的斜率是 −0.75，比任何地方都陡。',
        en: 'That can happen, and then it is called a saddle point. But on the roller coaster the slope at W is −0.75, a steeper descent than anywhere else.'
      }
    }
  ],
  life: {
    de: 'Beim Bau von Straßen und Schienen achtet man genau auf die Krümmung. Ändert sie sich plötzlich, ruckt es, weil der Fahrer das Lenkrad sprunghaft drehen müsste. Deshalb verbindet man Geraden und Kreisbögen mit Übergangsbögen.\n\nAuch in Nachrichten steckt oft eine zweite Ableitung. „Die Preise steigen langsamer“ heißt: f′ ist noch positiv, f″ aber negativ. Die Preise fallen also nicht. Bei einer Grippewelle ist der Wendepunkt der Moment, in dem die Zahl der bisher Erkrankten am schnellsten wächst. Danach kommen täglich weniger neue Fälle dazu.\n\nAuch beim Lernen kann man das beobachten: Am Anfang bringt jede Übungsstunde viel, später immer weniger. Das Können wächst weiter, aber der Zuwachs wird kleiner. Die Lernkurve steigt und ist dabei eine Rechtskurve.\n\nIn der nächsten Lektion, **Die Potenzregel: der wachsende Würfel**, siehst du, warum die Ableitung von x³ gerade 3x² ist.',
    zh: '修建道路和铁路时，人们非常注意弯曲程度。如果弯曲突然改变，车就会晃一下，因为司机得猛打方向盘。所以在直线和圆弧之间要用过渡曲线连接。\n\n新闻里也常常藏着二阶导数。“物价上涨放缓”的意思是：f′ 仍为正，但 f″ 为负，所以物价并没有下降。流感流行时，拐点就是累计病例增长最快的时刻，之后每天新增的病例越来越少。\n\n学习也是这样：开始时每练习一小时进步很大，后来进步越来越小。能力仍在提高，但增长量变小了。学习曲线在上升，同时是右弯。\n\n下一课**幂函数求导法则：长大的正方体**会让你看到，为什么 x³ 的导数恰好是 3x²。',
    en: 'When roads and railways are built, engineers watch the curvature closely. If it changes suddenly, there is a jerk, because the driver would have to turn the wheel abruptly. That is why straight lines and circular arcs are joined by transition curves.\n\nNews reports often hide a second derivative too. "Prices are rising more slowly" means: f′ is still positive but f″ is negative. So prices are not falling. In a flu wave the inflection point is the moment when the total number of cases grows fastest. After that, fewer new cases are added each day.\n\nYou can observe this in learning too: at the start every hour of practice brings a lot, later less and less. Your skill keeps growing, but the gain gets smaller. The learning curve rises and is a right bend at the same time.\n\nIn the next lesson, **The power rule: the growing cube**, you will see why the derivative of x³ is exactly 3x².'
  },
  quiz: [
    {
      q: { de: 'Der Graph von f ist eine Linkskurve. Was folgt sicher?', zh: 'f 的图像是左弯。能确定什么？', en: 'The graph of f is a left bend. What follows for certain?' },
      options: [
        { de: 'f′ nimmt zu.', zh: 'f′ 在增大。', en: 'f′ increases.' },
        { de: 'f nimmt zu.', zh: 'f 在增大。', en: 'f increases.' },
        { de: 'f ist positiv.', zh: 'f 是正的。', en: 'f is positive.' }
      ],
      answer: 0,
      explain: {
        de: 'Linkskurve heißt, dass die Steigung wächst. Sie kann dabei noch negativ sein, wie auf der Bahn zwischen x = 4 und x = 6.',
        zh: '左弯表示斜率在增大。斜率这时仍可以是负的，就像轨道上 x = 4 到 x = 6 之间。',
        en: 'A left bend means the slope grows. It may still be negative, as on the track between x = 4 and x = 6.'
      }
    },
    {
      q: { de: 'f(x) = x³ − 3x. Was hat der Graph bei x = −1?', zh: 'f(x) = x³ − 3x。图像在 x = −1 处有什么？', en: 'f(x) = x³ − 3x. What does the graph have at x = −1?' },
      options: [
        { de: 'einen Hochpunkt', zh: '极大值点', en: 'a high point' },
        { de: 'einen Tiefpunkt', zh: '极小值点', en: 'a low point' },
        { de: 'einen Wendepunkt', zh: '拐点', en: 'an inflection point' }
      ],
      answer: 0,
      explain: {
        de: 'f′(−1) = 3 − 3 = 0 und f″(−1) = −6 < 0: Hochpunkt.',
        zh: 'f′(−1) = 3 − 3 = 0，f″(−1) = −6 < 0：极大值点。',
        en: 'f′(−1) = 3 − 3 = 0 and f″(−1) = −6 < 0: high point.'
      }
    },
    {
      q: {
        de: '„Der Umsatz wächst noch, aber immer langsamer.“ Welche Vorzeichen passen?',
        zh: '“营业额还在增长，但越来越慢。”符号是哪一种？',
        en: '"Sales are still growing, but more and more slowly." Which signs fit?'
      },
      options: [
        { de: 'f′ > 0 und f″ < 0', zh: 'f′ > 0 且 f″ < 0', en: 'f′ > 0 and f″ < 0' },
        { de: 'f′ < 0 und f″ < 0', zh: 'f′ < 0 且 f″ < 0', en: 'f′ < 0 and f″ < 0' },
        { de: 'f′ > 0 und f″ > 0', zh: 'f′ > 0 且 f″ > 0', en: 'f′ > 0 and f″ > 0' }
      ],
      answer: 0,
      explain: {
        de: 'Wachsen: f′ > 0. Immer langsamer: Die Steigung nimmt ab, f″ < 0.',
        zh: '增长：f′ > 0。越来越慢：斜率在减小，f″ < 0。',
        en: 'Growing: f′ > 0. More and more slowly: the slope decreases, f″ < 0.'
      }
    }
  ],
  ledger: [
    { v: 2.69, calc: () => 27 / 16 - 27 / 4 + 27 / 4 + 1, note: 'f(3)' },
    { v: 1.31, calc: () => 125 / 16 - 75 / 4 + 45 / 4 + 1, note: 'f(5)' },
    { v: -0.56, calc: () => 3 / 16 * 1 * -3, note: 'f\'(3), f\'(5)' },
    { v: -0.75, calc: () => 3 / 16 * 2 * -2, note: 'f\'(4)' },
    { v: -0.75, calc: () => 3 / 8 * -2, note: 'f\'\'(2)' },
    { v: 0.75, calc: () => 3 / 8 * 2, note: 'f\'\'(6)' },
    { v: 0.38, calc: () => 3 / 8, note: 'f\'\'(5)' },
    { v: -0.38, calc: () => -3 / 8, note: 'f\'\'(3)' },
    { v: 2.25, calc: () => 9 / 4, note: 'constant term' },
    { v: 3, calc: () => 8 / 16 - 3 + 4.5 + 1, note: 'f(2)' },
    { v: 1, calc: () => 216 / 16 - 27 + 13.5 + 1, note: 'f(6)' },
    { v: 2, calc: () => 4 - 12 + 9 + 1, note: 'f(4)' }
  ]
});
