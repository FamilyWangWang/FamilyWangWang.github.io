/* A-D26 · Wissen: Die Potenzregel: der wachsende Würfel */
Lab.deep({
  id: 'A-D26',
  lead: {
    de: 'Ein Würfel wächst an drei Flächen. Darum ist die [[ableitung]] von x³ gerade 3x². Dieselbe Idee führt zur [[potenzregel]] für alle Exponenten n = 1, 2, 3, …',
    zh: '正方体在三个面上长大，所以 x³ 的[[ableitung]]正好是 3x²。同样的想法可以得到对所有指数 n = 1, 2, 3, … 都成立的[[potenzregel]]。',
    en: 'A cube grows on three faces. That is why the [[ableitung]] of x³ is exactly 3x². The same idea leads to the [[potenzregel]] for all exponents n = 1, 2, 3, …'
  },
  seen: {
    de: 'Du hast zuerst ein Quadrat mit x = 3 um h wachsen lassen. Dazu kamen zwei blaue Streifen und eine rote Ecke. Dann war der Würfel mit x = 3 an der Reihe: drei blaue Platten, drei grüne Stäbe und eine rote Ecke. Mit **Teile auseinanderziehen** konntest du sie einzeln sehen.\n\nUnter dem Bild stand der Zuwachs geteilt durch h:\n\n<table><tr><th>h</th><th>Quadrat</th><th>Würfel</th></tr><tr><td>1</td><td>7</td><td>37</td></tr><tr><td>0,5</td><td>6,5</td><td>31,75</td></tr><tr><td>0,1</td><td>6,1</td><td>27,91</td></tr><tr><td>0,01</td><td>6,01</td><td>27,0901</td></tr></table>\n\nLinks nähern sich die Zahlen der 6, rechts der 27. Das sind 2 · 3 und 3 · 3².\n\nDas Diagramm zeigte, woher der Zuwachs kommt. Bei h = 1 lieferten die drei Platten 73 % davon, bei h = 0,1 schon 96,7 % und bei h = 0,01 sogar 99,7 %.',
    zh: '你先让一个 x = 3 的正方形边长增加 h，多出两条蓝色长条和一个红色小角。然后轮到 x = 3 的正方体：三块蓝色薄板、三根绿色的棒和一个红色小角。用**把各部分拉开**可以逐个看清楚。\n\n图下面写着增加量除以 h：\n\n<table><tr><th>h</th><th>正方形</th><th>正方体</th></tr><tr><td>1</td><td>7</td><td>37</td></tr><tr><td>0.5</td><td>6.5</td><td>31.75</td></tr><tr><td>0.1</td><td>6.1</td><td>27.91</td></tr><tr><td>0.01</td><td>6.01</td><td>27.0901</td></tr></table>\n\n左边的数接近 6，右边的数接近 27，也就是 2 · 3 和 3 · 3²。\n\n图表还显示了增加量来自哪里。h = 1 时三块薄板占 73 %，h = 0.1 时已占 96.7 %，h = 0.01 时达到 99.7 %。',
    en: 'First you let a square with x = 3 grow by h. Two blue strips and a red corner were added. Then it was the turn of the cube with x = 3: three blue plates, three green bars and a red corner. With **Pull the pieces apart** you could see each of them.\n\nBelow the picture stood the growth divided by h:\n\n<table><tr><th>h</th><th>square</th><th>cube</th></tr><tr><td>1</td><td>7</td><td>37</td></tr><tr><td>0.5</td><td>6.5</td><td>31.75</td></tr><tr><td>0.1</td><td>6.1</td><td>27.91</td></tr><tr><td>0.01</td><td>6.01</td><td>27.0901</td></tr></table>\n\nOn the left the numbers approach 6, on the right 27. These are 2 · 3 and 3 · 3².\n\nThe chart showed where the growth comes from. At h = 1 the three plates supplied 73 % of it, at h = 0.1 already 96.7 %, and at h = 0.01 even 99.7 %.'
  },
  why: {
    de: '**Warum drei Platten und nicht sechs?** Der Würfel soll die Kante x + h bekommen. Dafür reicht es, ihn an einer Seite, oben und vorn um h zu verlängern. Die drei gegenüberliegenden Flächen bleiben, wo sie sind. Würde man an allen sechs Flächen eine Schicht der Dicke h ankleben, wüchse die Kante um 2h.\n\n**Warum fallen die anderen Teile weg?** Eine Platte hat das Volumen x² · h. Teilst du durch h, bleibt x² übrig, egal wie klein h ist. Ein Stab hat das Volumen x · h². Geteilt durch h bleibt x · h, und das geht gegen 0. Die Ecke h³ wird noch schneller klein. Es kommt also darauf an, wie viele Faktoren h ein Teil enthält. Genau einer: Der Teil bleibt. Zwei oder mehr: Er verschwindet im [[grenzwert|Grenzwert]].\n\n**Und bei höheren Potenzen?** Einen vierdimensionalen Würfel kann man nicht bauen, aber rechnen kann man mit ihm. Beim Ausmultiplizieren von (x + h)⁴ wählt man aus jeder der vier Klammern entweder x oder h. Genau einmal h zu wählen geht auf vier Arten. Also entsteht 4 · x³ · h, alle anderen neuen Teile enthalten mindestens h². So erhält man für jedes n den Summanden n · xⁿ⁻¹ · h. Das ist die [[potenzregel]].\n\n**Ein Vergleich:** Streichst du eine große Holzkiste, zählt für den Farbverbrauch fast nur die Fläche. Was an den Kanten passiert, ist bei einer dünnen Farbschicht unwichtig. Bei einer dicken Schicht Styropor sähe das anders aus.\n\n**Warum teilt man überhaupt durch h?** Der Zuwachs selbst sagt wenig: Wächst die Kante nur um 0,01, ist er natürlich winzig. Interessant ist, wie viel Volumen **pro** Längeneinheit dazukommt. Diese Rate bleibt auch für kleines h eine vernünftige Zahl, hier fast 27. Das ist auch die [[steigung]] des Graphen von x³ an der Stelle 3: Er geht dort sehr steil nach oben.\n\n**Die Rate hängt von der Größe ab.** Bei x = 1 sind die Platten klein, die Rate ist 3 · 1² = 3. Bei x = 5 beträgt sie 3 · 5² = 75. Dieselbe Schichtdicke bringt bei einem großen Würfel viel mehr. Verdoppelt sich die Kante, wird die Plattenfläche viermal so groß, und damit auch die Ableitung.\n\n**Und die einfachsten Fälle?** Für n = 1 ist f(x) = x. Eine Strecke der Länge x wächst um h und wird genau um h länger, also ist die Ableitung 1. Die Regel sagt 1 · x⁰ = 1, das passt. Eine Konstante wächst gar nicht, ihre Ableitung ist 0.\n\n**Summen und Faktoren:** Stehen zwei Körper nebeneinander, addieren sich ihre Volumen und auch ihre Zuwächse. Darum darf man Summen gliedweise ableiten. Fünf gleiche Würfel bekommen zusammen fünfmal so viel dazu wie einer: (5x³)′ = 15x².',
    zh: '**为什么是三块薄板，而不是六块？** 正方体的棱长要变成 x + h，只需在一个侧面、上面和前面各加长 h。对面的三个面留在原处。如果在六个面上都贴一层厚 h 的板，棱长就会增加 2h。\n\n**其他部分为什么会消失？** 一块薄板的体积是 x² · h，除以 h 后剩下 x²，不管 h 多小都一样。一根棒的体积是 x · h²，除以 h 后剩下 x · h，它趋于 0。小角 h³ 变小得更快。所以关键是一个部分含有几个因子 h。恰好一个：这部分留下。两个或更多：在[[grenzwert]]中消失。\n\n**更高的幂呢？** 四维立方体搭不出来，但可以计算。展开 (x + h)⁴ 时，从四个括号里各选 x 或 h。恰好选一次 h 有四种方法，所以得到 4 · x³ · h，其他新增的项至少含有 h²。这样对每个 n 都得到 n · xⁿ⁻¹ · h 这一项。这就是[[potenzregel]]。\n\n**打个比方：** 给一个大木箱刷漆，用多少漆几乎只看面积。漆层很薄，棱边上的情况无关紧要。如果贴的是厚厚的泡沫板，就不一样了。\n\n**为什么要除以 h？** 增加量本身说明不了多少：棱长只增加 0.01，增加量当然很小。有意义的是**每**单位长度增加多少体积。即使 h 很小，这个变化率仍是一个合理的数，这里几乎是 27。它也是 x³ 的图像在 3 处的[[steigung]]：图像在那里非常陡。\n\n**变化率取决于大小。** x = 1 时薄板很小，变化率是 3 · 1² = 3。x = 5 时是 3 · 5² = 75。同样厚的一层，加在大正方体上体积多得多。棱长加倍，薄板面积变成四倍，导数也变成四倍。\n\n**最简单的情形呢？** n = 1 时 f(x) = x。长 x 的线段增加 h，就正好长了 h，所以导数是 1。法则给出 1 · x⁰ = 1，吻合。常数根本不增长，导数是 0。\n\n**求和与系数：** 两个物体并排放着，体积相加，增加量也相加。所以求和可以逐项求导。五个相同的正方体一共增加的体积是一个的五倍：(5x³)′ = 15x²。',
    en: '**Why three plates and not six?** The cube is to get the edge x + h. For this it is enough to extend it by h on one side, on top and at the front. The three opposite faces stay where they are. If you glued a layer of thickness h on all six faces, the edge would grow by 2h.\n\n**Why do the other pieces drop out?** A plate has the volume x² · h. Divide by h and x² remains, however small h is. A bar has the volume x · h². Divided by h, x · h remains, and that tends to 0. The corner h³ shrinks even faster. So what matters is how many factors h a piece contains. Exactly one: the piece stays. Two or more: it vanishes in the [[grenzwert|limit]].\n\n**And higher powers?** You cannot build a four-dimensional cube, but you can calculate with it. When you multiply out (x + h)⁴, you choose either x or h from each of the four brackets. There are four ways to choose h exactly once. So 4 · x³ · h appears, and all other new pieces contain at least h². In this way you get the term n · xⁿ⁻¹ · h for every n. That is the [[potenzregel]].\n\n**A comparison:** if you paint a large wooden crate, almost only the area counts for the amount of paint. What happens at the edges does not matter for a thin coat. With a thick layer of foam it would be different.\n\n**Why divide by h at all?** The growth itself says little: if the edge grows by only 0.01, it is tiny of course. What matters is how much volume is added **per** unit of length. This rate remains a sensible number even for small h, here almost 27. It is also the [[steigung]] of the graph of x³ at the place 3: it goes up very steeply there.\n\n**The rate depends on the size.** At x = 1 the plates are small, the rate is 3 · 1² = 3. At x = 5 it is 3 · 5² = 75. The same thickness adds far more to a large cube. If the edge doubles, the area of the plates becomes four times as large, and so does the derivative.\n\n**And the simplest cases?** For n = 1, f(x) = x. A line segment of length x grows by h and gets longer by exactly h, so the derivative is 1. The rule says 1 · x⁰ = 1, which fits. A constant does not grow at all, its derivative is 0.\n\n**Sums and factors:** if two solids stand side by side, their volumes add up, and so do their growths. That is why sums may be differentiated term by term. Five equal cubes together gain five times as much as one: (5x³)′ = 15x².'
  },
  formula: {
    intro: { de: 'Der Zuwachs wird durch h geteilt, dann geht h gegen 0.', zh: '把增加量除以 h，再让 h 趋于 0。', en: 'The growth is divided by h, then h tends to 0.' },
    eq: '((x + h)³ − x³) / h = 3x² + 3xh + h²    (xⁿ)′ = n · xⁿ⁻¹',
    read: {
      de: 'Die Ableitung von x hoch n ist n mal x hoch n minus 1.',
      zh: 'x 的 n 次方的导数等于 n 乘以 x 的 n − 1 次方。',
      en: 'The derivative of x to the power n is n times x to the power n minus 1.'
    },
    symbols: [
      ['x', { de: 'Kantenlänge vorher', zh: '原来的棱长', en: 'edge length before' }],
      ['h', { de: 'Zuwachs der Kante', zh: '棱长的增量', en: 'increase of the edge' }],
      ['n', { de: 'Exponent, hier eine natürliche Zahl', zh: '指数，这里是自然数', en: 'exponent, here a natural number' }]
    ],
    example: {
      de: 'Der Würfel mit x = 3 und h = 0,1:\n\n1. Drei Platten: 3 · 3² · 0,1 = 2,7.\n\n2. Drei Stäbe: 3 · 3 · 0,1² = 0,09.\n\n3. Ecke: 0,1³ = 0,001.\n\n4. Zuwachs: 2,7 + 0,09 + 0,001 = 2,791. Geteilt durch 0,1 ergibt das 27,91.\n\n5. Für h → 0 bleibt nur 3 · 3² = **27**. Die Potenzregel liefert dasselbe: f′(3) = 3 · 3² = 27.',
      zh: 'x = 3、h = 0.1 的正方体：\n\n1. 三块薄板：3 · 3² · 0.1 = 2.7。\n\n2. 三根棒：3 · 3 · 0.1² = 0.09。\n\n3. 小角：0.1³ = 0.001。\n\n4. 增加量：2.7 + 0.09 + 0.001 = 2.791。除以 0.1 得 27.91。\n\n5. 当 h → 0 时只剩 3 · 3² = **27**。用幂函数求导法则结果相同：f′(3) = 3 · 3² = 27。',
      en: 'The cube with x = 3 and h = 0.1:\n\n1. Three plates: 3 · 3² · 0.1 = 2.7.\n\n2. Three bars: 3 · 3 · 0.1² = 0.09.\n\n3. Corner: 0.1³ = 0.001.\n\n4. Growth: 2.7 + 0.09 + 0.001 = 2.791. Divided by 0.1 this gives 27.91.\n\n5. As h → 0 only 3 · 3² = **27** remains. The power rule gives the same: f′(3) = 3 · 3² = 27.'
    },
    deeper: {
      de: 'Die Regel gilt auch für negative und gebrochene Exponenten. Aus 1/x = x⁻¹ wird −1 · x⁻² = −1/x². Aus √x = x^(1/2) wird 1/2 · x^(−1/2) = 1/(2√x), für x > 0. Der Beweis mit den Platten passt dann aber nicht mehr, man braucht dafür andere Überlegungen.',
      zh: '这个法则对负指数和分数指数也成立。1/x = x⁻¹ 的导数是 −1 · x⁻² = −1/x²。√x = x^(1/2) 的导数是 1/2 · x^(−1/2) = 1/(2√x)，其中 x > 0。不过这时用薄板的证明就不适用了，需要别的推导。',
      en: 'The rule also holds for negative and fractional exponents. From 1/x = x⁻¹ you get −1 · x⁻² = −1/x². From √x = x^(1/2) you get 1/2 · x^(−1/2) = 1/(2√x), for x > 0. The proof with plates no longer fits, though; other arguments are needed.'
    }
  },
  mistakes: [
    {
      claim: { de: '„(x³)′ = 3x³.“', zh: '“(x³)′ = 3x³。”', en: '"(x³)′ = 3x³."' },
      fix: {
        de: 'Der Exponent wird auch kleiner. Eine Platte ist eine Fläche x² mal Dicke, darum steht x² da und nicht x³.',
        zh: '指数也要减小。薄板是面积 x² 乘以厚度，所以是 x²，不是 x³。',
        en: 'The exponent gets smaller too. A plate is an area x² times a thickness, so it is x² and not x³.'
      }
    },
    {
      claim: { de: '„Die Ableitung von 7 ist 7.“', zh: '“7 的导数是 7。”', en: '"The derivative of 7 is 7."' },
      fix: {
        de: 'Eine Konstante ändert sich nicht, ihr Graph ist waagerecht. Ihre Ableitung ist 0.',
        zh: '常数不变，它的图像是水平的，导数是 0。',
        en: 'A constant does not change, its graph is horizontal. Its derivative is 0.'
      }
    },
    {
      claim: { de: '„Man darf für h einfach 0 einsetzen.“', zh: '“直接把 h 换成 0 就行。”', en: '"You can simply put h = 0."' },
      fix: {
        de: 'Im Differenzenquotienten stünde dann 0 / 0. Erst teilt man durch h, solange h nicht null ist, dann lässt man h gegen 0 gehen.',
        zh: '那样差商就成了 0 / 0。要先在 h 不为零时除以 h，再让 h 趋于 0。',
        en: 'Then the difference quotient would be 0 / 0. First you divide by h while h is not zero, then you let h tend to 0.'
      }
    },
    {
      claim: { de: '„Bei x³ genügt ein Blick auf die sechs Flächen: 6x².“', zh: '“对 x³，看看六个面就行：6x²。”', en: '"For x³ it is enough to look at the six faces: 6x²."' },
      fix: {
        de: '6x² ist die ganze Oberfläche. Sie passt, wenn man auf allen Seiten um h aufträgt. Dann wächst die Kante aber um 2h, und pro Kantenlänge bleibt wieder 3x².',
        zh: '6x² 是整个表面积。在所有面上都加厚 h 时它才适用。可是那样棱长增加 2h，按棱长的增量算，仍是 3x²。',
        en: '6x² is the whole surface area. It fits if you add h on all sides. But then the edge grows by 2h, and per length of edge you get 3x² again.'
      }
    }
  ],
  life: {
    de: 'Die Regel hilft immer, wenn etwas mit einer Länge wächst. Eine Pizza mit größerem Radius gewinnt einen dünnen Ring: Aus A = πr² wird A′ = 2πr, das ist gerade der Umfang. Bei einer Kugel ist die Ableitung des Volumens 4/3 · πr³ gleich 4πr², also ihre Oberfläche. Ein Schneeball wächst eben an seiner Oberfläche.\n\nAuch für Fehler beim Messen ist sie nützlich. Misst du die Kante eines Würfels 1 % zu groß, wird das berechnete Volumen etwa 3 % zu groß. Das liegt am Faktor 3 in 3x².\n\nIn der Physik beschreibt s(t) = 5t² ungefähr, wie weit ein Stein in t Sekunden fällt (in Metern). Abgeleitet erhält man die Geschwindigkeit: 10t. Nach 2 Sekunden sind das 20 m/s, also 72 km/h.\n\nIn der nächsten Lektion, **Die Produktregel: das wachsende Rechteck**, wachsen beide Seiten verschieden schnell.',
    zh: '只要某个量随长度增长，这个法则就有用。半径变大的披萨会多出一圈薄薄的圆环：由 A = πr² 得 A′ = 2πr，正好是周长。对于球，体积 4/3 · πr³ 的导数是 4πr²，也就是球的表面积。雪球正是在表面上长大的。\n\n对测量误差它也有用。如果把正方体的棱长多量了 1 %，算出的体积大约会偏大 3 %。原因就是 3x² 里的系数 3。\n\n在物理中，s(t) = 5t² 大致描述一块石头在 t 秒内下落多远（单位米）。求导就得到速度：10t。2 秒后是 20 m/s，也就是 72 km/h。\n\n下一课**乘积法则：长大的长方形**中，两条边的增长速度不同。',
    en: 'The rule helps whenever something grows with a length. A pizza with a larger radius gains a thin ring: from A = πr² you get A′ = 2πr, which is exactly the circumference. For a sphere the derivative of the volume 4/3 · πr³ is 4πr², its surface area. A snowball grows on its surface, after all.\n\nIt is also useful for measuring errors. If you measure the edge of a cube 1 % too long, the calculated volume comes out about 3 % too large. That is due to the factor 3 in 3x².\n\nIn physics s(t) = 5t² describes roughly how far a stone falls in t seconds (in metres). Differentiating gives the speed: 10t. After 2 seconds this is 20 m/s, or 72 km/h.\n\nIn the next lesson, **The product rule: the growing rectangle**, the two sides grow at different rates.'
  },
  quiz: [
    {
      q: { de: 'f(x) = 2x⁴. Wie groß ist f′(1)?', zh: 'f(x) = 2x⁴。f′(1) 等于多少？', en: 'f(x) = 2x⁴. What is f′(1)?' },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
      answer: 0,
      explain: { de: 'f′(x) = 2 · 4x³ = 8x³, also f′(1) = 8.', zh: 'f′(x) = 2 · 4x³ = 8x³，所以 f′(1) = 8。', en: 'f′(x) = 2 · 4x³ = 8x³, so f′(1) = 8.' }
    },
    {
      q: {
        de: 'Ein Würfel wächst von der Kante 10 cm auf 10,1 cm. Wie groß ist der Zuwachs ungefähr, wenn man nur die drei Platten zählt?',
        zh: '正方体的棱长从 10 cm 长到 10.1 cm。只算三块薄板，体积大约增加多少？',
        en: 'A cube grows from an edge of 10 cm to 10.1 cm. Roughly how large is the growth if you count only the three plates?'
      },
      options: [{ de: '30 cm³', zh: '30 cm³', en: '30 cm³' }, { de: '10 cm³', zh: '10 cm³', en: '10 cm³' }, { de: '60 cm³', zh: '60 cm³', en: '60 cm³' }],
      answer: 0,
      explain: { de: '3 · 10² · 0,1 = 30. Genau sind es 30,301 cm³.', zh: '3 · 10² · 0.1 = 30。精确值是 30.301 cm³。', en: '3 · 10² · 0.1 = 30. The exact value is 30.301 cm³.' }
    },
    {
      q: { de: 'Welche Funktion hat die Ableitung 3x²?', zh: '哪个函数的导数是 3x²？', en: 'Which function has the derivative 3x²?' },
      options: [{ de: 'x³ + 5', zh: 'x³ + 5', en: 'x³ + 5' }, { de: '3x³', zh: '3x³', en: '3x³' }, { de: '6x', zh: '6x', en: '6x' }],
      answer: 0,
      explain: {
        de: '(x³)′ = 3x², und die Konstante 5 fällt weg. 3x³ hätte die Ableitung 9x².',
        zh: '(x³)′ = 3x²，常数 5 消失。3x³ 的导数是 9x²。',
        en: '(x³)′ = 3x², and the constant 5 drops out. 3x³ would have the derivative 9x².'
      }
    }
  ],
  ledger: [
    { v: 7, calc: () => (16 - 9) / 1, note: 'square h=1' },
    { v: 6.5, calc: () => (3.5 ** 2 - 9) / 0.5, note: 'square h=0.5' },
    { v: 6.1, calc: () => (3.1 ** 2 - 9) / 0.1, note: 'square' },
    { v: 6.01, calc: () => (3.01 ** 2 - 9) / 0.01, note: 'square' },
    { v: 37, calc: () => 64 - 27, note: 'cube h=1' },
    { v: 31.75, calc: () => (3.5 ** 3 - 27) / 0.5, note: 'cube' },
    { v: 27.91, calc: () => (3.1 ** 3 - 27) / 0.1, note: 'cube' },
    { v: 27.0901, calc: () => (3.01 ** 3 - 27) / 0.01, note: 'cube' },
    { v: 73, calc: () => 2700 / 37, note: 'plates %' },
    { v: 96.7, calc: () => 2700 / 27.91, note: 'plates %' },
    { v: 99.7, calc: () => 2700 / 27.0901, note: 'plates %' },
    { v: 27, calc: () => 27, note: 'limit' },
    { v: 2.7, calc: () => 27 * 0.1, note: 'plates' },
    { v: 0.09, calc: () => 9 * 0.01, note: 'bars' },
    { v: 0.001, calc: () => 0.1 ** 3, note: 'corner' },
    { v: 2.791, calc: () => 3.1 ** 3 - 27, note: 'growth' },
    { v: 30, calc: () => 3 * 100 * 0.1, note: 'quiz' },
    { v: 30.301, calc: () => 10.1 ** 3 - 1000, note: 'quiz' },
    { v: 0.1, calc: () => 0.1, note: 'h' },
    { v: 0.5, calc: () => 0.5, note: 'h' },
    { v: 0.01, calc: () => 0.01, note: 'h' },
    { v: 10.1, calc: () => 10.1, note: 'given' }
  ]
});
