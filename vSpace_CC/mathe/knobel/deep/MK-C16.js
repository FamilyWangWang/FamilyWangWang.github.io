/* MK-C16 · Wissen: Die Mittelungleichung: warum Gleichheit gewinnt */
Lab.deep({
  id: 'MK-C16',
  lead: {
    de: 'Das größte Rechteck bei gegebenem Umfang, der kürzeste Zaun, der beste Karton: Hinter all dem steckt eine einzige Ungleichung. Sie folgt daraus, dass kein Quadrat negativ ist.',
    zh: '周长一定时最大的长方形，最短的篱笆，最好的纸箱：背后都是同一个不等式。它来自一个事实：平方不会是负数。',
    en: 'The largest rectangle with a given perimeter, the shortest fence, the best carton: a single inequality is behind it all. It follows from the fact that no square is negative.'
  },
  seen: {
    de: '<table><tr><th>a und b</th><th>(a + b) : 2</th><th>√(a · b)</th><th>Unterschied</th></tr><tr><td>5 und 5</td><td>5</td><td>5</td><td>0</td></tr><tr><td>4 und 6</td><td>5</td><td>4,90</td><td>0,10</td></tr><tr><td>2 und 8</td><td>5</td><td>4</td><td>1</td></tr><tr><td>1 und 9</td><td>5</td><td>3</td><td>2</td></tr></table>',
    zh: '<table><tr><th>a 和 b</th><th>(a + b) ÷ 2</th><th>√(a × b)</th><th>相差</th></tr><tr><td>5 和 5</td><td>5</td><td>5</td><td>0</td></tr><tr><td>4 和 6</td><td>5</td><td>4.90</td><td>0.10</td></tr><tr><td>2 和 8</td><td>5</td><td>4</td><td>1</td></tr><tr><td>1 和 9</td><td>5</td><td>3</td><td>2</td></tr></table>',
    en: '<table><tr><th>a and b</th><th>(a + b) : 2</th><th>√(a · b)</th><th>difference</th></tr><tr><td>5 and 5</td><td>5</td><td>5</td><td>0</td></tr><tr><td>4 and 6</td><td>5</td><td>4.90</td><td>0.10</td></tr><tr><td>2 and 8</td><td>5</td><td>4</td><td>1</td></tr><tr><td>1 and 9</td><td>5</td><td>3</td><td>2</td></tr></table>'
  },
  why: {
    de: '**Warum ist der grüne Pfosten √(a · b) hoch?** Verbinde seine Spitze mit beiden Enden des Durchmessers. Nach dem Satz des Thales entsteht oben ein rechter Winkel. Der Pfosten ist die Höhe dieses rechtwinkligen Dreiecks. Er teilt es in zwei ähnliche Dreiecke, und daraus folgt h : a = b : h, also h² = a · b.\n\n**Warum ist er nie höher als der rote?** Der rote Pfosten ist der Radius, und der ist die Hälfte von a + b. Kein Punkt auf dem Halbkreis liegt höher. Gleich hoch ist nur der Punkt genau in der Mitte, und dort ist a = b.\n\n**Wie schreibt man den Beweis ohne Bild?** Man beginnt mit etwas, das sicher stimmt: (a − b)² ≥ 0. Ausmultipliziert ist das a² − 2ab + b² ≥ 0. Addiert man 4ab, so steht links a² + 2ab + b², also (a + b)² ≥ 4ab. Beide Seiten sind nicht negativ, darum darf man die Wurzel ziehen: a + b ≥ 2 · √(a · b). Gleichheit gilt genau dann, wenn (a − b)² = 0 ist, also a = b.\n\n**Warum darf man nicht mit der Behauptung anfangen?** Aus etwas Falschem kann man Wahres folgern, zum Beispiel aus −1 = 1 durch Quadrieren 1 = 1. Wer bei der Behauptung startet und bei 0 ≤ (a − b)² landet, hat den Gedanken gefunden. Aufschreiben muss man ihn in der anderen Richtung.\n\n**Warum müssen a und b positiv sein?** Für a = −1 und b = −9 ist das arithmetische Mittel −5, aber √9 = 3. Die Ungleichung wäre falsch. Bei einem negativen Produkt gibt es die Wurzel gar nicht.\n\n**Zwei Werkzeuge in einem:** Ist das **Produkt** fest, so ist die Summe am kleinsten, wenn beide gleich sind. Das war der Zaun. Ist die **Summe** fest, so ist das Produkt am größten, wenn beide gleich sind. Das ist das Rechteck mit festem Umfang.\n\n**Worauf wendet man sie an?** Das ist die eigentliche Kunst. Suche zwei Teile, deren Produkt oder deren Summe sich **nicht** ändert. Bei x + 9/x ist das Produkt der Teile immer 9, also ist die Summe mindestens 2 · √9 = 6. Bei x · (10 − x) ist die Summe der Teile immer 10, also ist das Produkt höchstens 5 · 5 = 25. Bei x · (10 − 2x) stimmt die Summe noch nicht. Man verdoppelt einen Faktor: 2x · (10 − 2x) hat die feste Summe 10, ist also höchstens 25. Das gesuchte Produkt ist die Hälfte, höchstens 12,5, und zwar bei 2x = 5.\n\nIst keine der beiden Größen fest, hilft die Ungleichung nicht direkt. Dann formt man zuerst um, bis eine der beiden fest ist. Und am Ende prüft man immer, ob der Wert für Gleichheit in der Aufgabe überhaupt erlaubt ist, etwa als ganze Zahl.\n\n**Warum gilt es auch für drei Zahlen?** Am Quader mit x + y + z = 18 sieht man die Idee. Sind zwei Kanten verschieden, ersetze beide durch ihren Mittelwert. Die Summe bleibt, und das Produkt der beiden wird größer. Also kann ein Quader mit verschiedenen Kanten nie der größte sein. Dass es überhaupt einen größten gibt, muss man eigens begründen. Bei ganzzahligen Kanten ist es klar, denn es gibt nur endlich viele. Der größte ist der Würfel mit 6 · 6 · 6 = 216.\n\n**Musterlösung: ein Produkt von drei Summen.** „a, b und c sind positiv. Zeige: (a + b) · (b + c) · (c + a) ≥ 8abc. Nach der Mittelungleichung ist a + b ≥ 2√(ab), b + c ≥ 2√(bc) und c + a ≥ 2√(ca). Alle Seiten sind positiv, also darf ich die drei Ungleichungen multiplizieren. Rechts entsteht 8 · √(ab · bc · ca) = 8 · √(a²b²c²) = 8abc. Gleichheit gilt genau für a = b = c.“\n\nIn dieser Lösung stehen alle Dinge, die Punkte bringen: der Name des Satzes, warum man multiplizieren darf, und der Fall der Gleichheit.',
    zh: '**为什么绿柱高 √(a × b)？** 把它的顶端与直径两端相连。根据泰勒斯定理，上面是直角。柱子是这个直角三角形的高。它把三角形分成两个相似的三角形，由此得 h ÷ a = b ÷ h，即 h² = a × b。\n\n**为什么它从不高过红柱？** 红柱是半径，等于 a + b 的一半。半圆上没有更高的点。只有正中间的点一样高，那里 a = b。\n\n**不画图怎样写证明？** 从肯定正确的事开始：(a − b)² ≥ 0。展开是 a² − 2ab + b² ≥ 0。加上 4ab，左边成为 a² + 2ab + b²，即 (a + b)² ≥ 4ab。两边都不是负数，所以可以开平方：a + b ≥ 2 × √(a × b)。当且仅当 (a − b)² = 0，即 a = b 时相等。\n\n**为什么不能从要证的结论开始？** 从错误的东西也能推出正确的，例如由 −1 = 1 两边平方得 1 = 1。从结论出发，走到 0 ≤ (a − b)²，说明找到了思路。但写下来时必须按相反的方向。\n\n**为什么 a 和 b 必须是正数？** a = −1、b = −9 时，算术平均数是 −5，而 √9 = 3，不等式就错了。如果乘积是负数，平方根根本不存在。\n\n**一个不等式，两种工具：** 如果**乘积**固定，两数相等时和最小，这就是篱笆。如果**和**固定，两数相等时乘积最大，这就是周长固定的长方形。\n\n**把它用在什么上面？** 这才是真正的本领。找出两部分，使它们的乘积或者和**不变**。对 x + 9/x，两部分的乘积总是 9，所以和至少是 2 × √9 = 6。对 x × (10 − x)，两部分的和总是 10，所以乘积至多是 5 × 5 = 25。对 x × (10 − 2x)，和还不固定。把一个因数加倍：2x × (10 − 2x) 的和固定为 10，所以至多是 25。所求的乘积是它的一半，至多 12.5，在 2x = 5 时取到。\n\n如果两个量都不固定，不等式就不能直接用，要先变形，直到其中一个固定。最后总要检查，取等号的那个值在题目中是否允许，例如是否必须是整数。\n\n**为什么对三个数也成立？** 从 x + y + z = 18 的长方体可以看出思路。如果两条棱不同，就把它们都换成两者的平均值。和不变，而这两条棱的乘积变大。所以棱不全相等的长方体不可能是最大的。至于确实存在最大的，需要另外说明。棱是整数时很清楚，因为只有有限多种。最大的是正方体，6 × 6 × 6 = 216。\n\n**标准解答：三个和的乘积。** “a、b、c 是正数。证明：(a + b) × (b + c) × (c + a) ≥ 8abc。由均值不等式，a + b ≥ 2√(ab)，b + c ≥ 2√(bc)，c + a ≥ 2√(ca)。各边都是正数，所以可以把三个不等式相乘。右边是 8 × √(ab × bc × ca) = 8 × √(a²b²c²) = 8abc。当且仅当 a = b = c 时相等。”\n\n这个解答写出了所有得分点：定理的名称，为什么可以相乘，以及什么时候相等。',
    en: '**Why is the green post √(a · b) high?** Join its top to both ends of the diameter. By Thales’ theorem there is a right angle at the top. The post is the altitude of this right-angled triangle. It divides it into two similar triangles, and from this follows h : a = b : h, so h² = a · b.\n\n**Why is it never higher than the red one?** The red post is the radius, and that is half of a + b. No point of the half circle lies higher. Only the point exactly in the middle is equally high, and there a = b.\n\n**How do you write the proof without a picture?** You start with something that is certainly true: (a − b)² ≥ 0. Multiplied out this is a² − 2ab + b² ≥ 0. If you add 4ab, the left side is a² + 2ab + b², so (a + b)² ≥ 4ab. Neither side is negative, so you may take the root: a + b ≥ 2 · √(a · b). Equality holds exactly if (a − b)² = 0, so a = b.\n\n**Why may you not begin with the claim?** From something false you can deduce something true, for example from −1 = 1 by squaring 1 = 1. Whoever starts from the claim and ends at 0 ≤ (a − b)² has found the idea. But it must be written down in the other direction.\n\n**Why must a and b be positive?** For a = −1 and b = −9 the arithmetic mean is −5, but √9 = 3. The inequality would be false. With a negative product the root does not exist at all.\n\n**Two tools in one:** if the **product** is fixed, the sum is smallest when both are equal. That was the fence. If the **sum** is fixed, the product is largest when both are equal. That is the rectangle with a fixed perimeter.\n\n**What do you apply it to?** That is the real art. Look for two parts whose product or whose sum does **not** change. With x + 9/x the product of the parts is always 9, so the sum is at least 2 · √9 = 6. With x · (10 − x) the sum of the parts is always 10, so the product is at most 5 · 5 = 25. With x · (10 − 2x) the sum is not right yet. You double one factor: 2x · (10 − 2x) has the fixed sum 10, so it is at most 25. The product we want is half of that, at most 12.5, namely at 2x = 5.\n\nIf neither of the two quantities is fixed, the inequality does not help directly. Then you first rearrange until one of them is fixed. And in the end you always check whether the value for equality is allowed in the problem at all, for example as a whole number.\n\n**Why does it hold for three numbers too?** The cuboid with x + y + z = 18 shows the idea. If two edges are different, replace both by their mean. The sum stays, and the product of the two gets larger. So a cuboid with different edges can never be the largest. That there is a largest at all has to be justified separately. With whole-number edges it is clear, because there are only finitely many. The largest is the cube with 6 · 6 · 6 = 216.\n\n**Model solution: a product of three sums.** “a, b and c are positive. Show: (a + b) · (b + c) · (c + a) ≥ 8abc. By the mean inequality a + b ≥ 2√(ab), b + c ≥ 2√(bc) and c + a ≥ 2√(ca). All sides are positive, so I may multiply the three inequalities. On the right we get 8 · √(ab · bc · ca) = 8 · √(a²b²c²) = 8abc. Equality holds exactly for a = b = c.”\n\nThis solution contains all the things that earn points: the name of the theorem, why you may multiply, and the case of equality.'
  },
  formula: {
    intro: { de: 'Für alle Zahlen a und b, die nicht negativ sind:', zh: '对所有非负数 a 和 b：', en: 'For all numbers a and b that are not negative:' },
    eq: { de: '(a + b) : 2 ≥ √(a · b)', zh: '(a + b) ÷ 2 ≥ √(a × b)', en: '(a + b) : 2 ≥ √(a · b)' },
    read: {
      de: 'Das arithmetische Mittel ist mindestens so groß wie das geometrische. Gleichheit gilt nur für a = b.',
      zh: '算术平均数不小于几何平均数。只有 a = b 时相等。',
      en: 'The arithmetic mean is at least as large as the geometric one. Equality holds only for a = b.'
    },
    symbols: [
      ['(a + b) : 2', { de: 'arithmetisches Mittel', zh: '算术平均数，即 (a + b) ÷ 2', en: 'arithmetic mean' }],
      ['√(a · b)', { de: 'geometrisches Mittel', zh: '几何平均数，即 √(a × b)', en: 'geometric mean' }]
    ],
    example: { de: 'a = 3, b = 12: 7,5 ≥ 6.', zh: 'a = 3，b = 12：7.5 ≥ 6。', en: 'a = 3, b = 12: 7.5 ≥ 6.' },
    deeper: {
      de: 'Es gibt noch mehr Mittel. Fährst du einen Weg mit 10 km/h hin und mit 15 km/h zurück, ist die mittlere Geschwindigkeit 12 km/h und nicht 12,5. Das ist das **harmonische** Mittel, 2ab : (a + b). Es ist nie größer als das geometrische: harmonisch ≤ geometrisch ≤ arithmetisch.',
      zh: '还有别的平均数。一段路去时 10 km/h，回来 15 km/h，平均速度是 12 km/h，而不是 12.5。这是**调和**平均数，2ab ÷ (a + b)。它从不大于几何平均数：调和 ≤ 几何 ≤ 算术。',
      en: 'There are more means. If you cycle a way there at 10 km/h and back at 15 km/h, the mean speed is 12 km/h and not 12.5. This is the **harmonic** mean, 2ab : (a + b). It is never larger than the geometric one: harmonic ≤ geometric ≤ arithmetic.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Schranke 2√(ab) ist gefunden, also ist sie das Minimum.“', zh: '“找到了下界 2√(ab)，所以它就是最小值。”', en: '“The bound 2√(ab) is found, so it is the minimum.”' },
      fix: {
        de: 'Nur wenn sie erreicht wird. Gib immer an, für welche Zahlen Gleichheit gilt.',
        zh: '只有能取到时才是。一定要写明在什么数时相等。',
        en: 'Only if it is reached. Always state for which numbers equality holds.'
      }
    },
    {
      claim: { de: '„Je verschiedener, desto größer das Produkt.“', zh: '“相差越大，乘积越大。”', en: '“The more different, the larger the product.”' },
      fix: {
        de: 'Bei fester Summe ist es umgekehrt: 5 · 5 = 25, aber 1 · 9 = 9.',
        zh: '和固定时正好相反：5 × 5 = 25，而 1 × 9 = 9。',
        en: 'With a fixed sum it is the other way round: 5 · 5 = 25, but 1 · 9 = 9.'
      }
    },
    {
      claim: { de: '„Ungleichungen darf man immer multiplizieren.“', zh: '“不等式总是可以相乘。”', en: '“Inequalities may always be multiplied.”' },
      fix: {
        de: 'Nur wenn alle Seiten nicht negativ sind. Aus −3 < 1 und −2 < 1 folgt nicht 6 < 1.',
        zh: '只有各边都不是负数时才行。由 −3 < 1 和 −2 < 1 不能得出 6 < 1。',
        en: 'Only if no side is negative. From −3 < 1 and −2 < 1 it does not follow that 6 < 1.'
      }
    }
  ],
  life: {
    de: '**Wachstum:** Ein Baum wächst in einem Jahr auf das 4-Fache, im nächsten gar nicht, also auf das 1-Fache. Im Mittel ist das pro Jahr der Faktor √(4 · 1) = 2 und nicht 2,5. Beim Malnehmen ist das geometrische Mittel das richtige.\n\n**Verpackung:** Unter allen Quadern mit gleichem Volumen hat der Würfel die kleinste Oberfläche. Echte Kartons weichen davon ab, weil sie ins Regal und auf die Palette passen müssen.\n\n**Zum Ausprobieren:** Nimm eine 40 cm lange Schnur, knote sie zum Ring und spanne verschiedene Rechtecke. Notiere Länge, Breite und Fläche.\n\n**Aufgabe zum Weiterdenken:** Ein Beet an einer Hauswand braucht nur an drei Seiten einen Zaun. Du hast 20 m. Welche Maße geben die größte Fläche? Wende die Ungleichung auf 2x und y an, nicht auf x und y.',
    zh: '**增长：** 一棵树一年长到 4 倍，第二年完全没长，即 1 倍。平均每年的倍数是 √(4 × 1) = 2，而不是 2.5。涉及相乘时，几何平均数才是对的。\n\n**包装：** 体积相同的长方体中，正方体的表面积最小。真正的纸箱与此不同，因为它们要放得进货架、码得上托盘。\n\n**动手试试：** 取一根 40 cm 长的绳子打结成圈，拉出不同的长方形。记下长、宽和面积。\n\n**思考题：** 靠墙的花坛只需围三面篱笆。你有 20 m。怎样的尺寸面积最大？把不等式用在 2x 和 y 上，而不是 x 和 y 上。',
    en: '**Growth:** a tree grows to 4 times its height in one year and not at all in the next, so to 1 time. On average the factor per year is √(4 · 1) = 2 and not 2.5. When things are multiplied, the geometric mean is the right one.\n\n**Packaging:** among all cuboids with equal volume the cube has the smallest surface. Real cartons differ from this, because they have to fit on shelves and pallets.\n\n**Try it yourself:** take a string 40 cm long, knot it into a ring and stretch different rectangles. Note length, width and area.\n\n**A problem to think about:** a bed at a house wall needs a fence on three sides only. You have 20 m. Which measurements give the largest area? Apply the inequality to 2x and y, not to x and y.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei positive Zahlen haben das Produkt 49. Wie klein kann ihre Summe höchstens werden?',
        zh: '两个正数的乘积是 49。它们的和最小是多少？',
        en: 'Two positive numbers have the product 49. What is the smallest possible value of their sum?'
      },
      options: [{ de: '50', zh: '50', en: '50' }, { de: '14', zh: '14', en: '14' }, { de: '7', zh: '7', en: '7' }],
      answer: 1,
      explain: { de: 'a + b ≥ 2 · √49 = 14, erreicht bei 7 und 7.', zh: 'a + b ≥ 2 × √49 = 14，在 7 和 7 时取到。', en: 'a + b ≥ 2 · √49 = 14, reached at 7 and 7.' }
    },
    {
      q: {
        de: 'Die Summe zweier positiver Zahlen ist 30. Wie groß ist ihr Produkt höchstens?',
        zh: '两个正数的和是 30。乘积最大是多少？',
        en: 'The sum of two positive numbers is 30. How large is their product at most?'
      },
      options: [{ de: '225', zh: '225', en: '225' }, { de: '900', zh: '900', en: '900' }, { de: '60', zh: '60', en: '60' }],
      answer: 0,
      explain: { de: '15 · 15 = 225.', zh: '15 × 15 = 225。', en: '15 · 15 = 225.' }
    },
    {
      q: {
        de: 'In einem Beweis steht: „x + 9/x ≥ 6 für alle positiven x.“ Wann gilt Gleichheit?',
        zh: '证明中写着：“对所有正数 x，x + 9/x ≥ 6。”什么时候相等？',
        en: 'A proof says: “x + 9/x ≥ 6 for all positive x.” When does equality hold?'
      },
      options: [{ de: 'bei x = 9', zh: 'x = 9 时', en: 'at x = 9' }, { de: 'nie', zh: '从不', en: 'never' }, { de: 'bei x = 3', zh: 'x = 3 时', en: 'at x = 3' }],
      answer: 2,
      explain: { de: 'Beide Summanden müssen gleich sein: x = 9/x, also x = 3.', zh: '两个加数必须相等：x = 9/x，所以 x = 3。', en: 'Both summands must be equal: x = 9/x, so x = 3.' }
    }
  ],
  ledger: [
    { v: 4.9, calc: () => Math.sqrt(24), note: '' },
    { v: 4, calc: () => Math.sqrt(16), note: '' },
    { v: 3, calc: () => Math.sqrt(9), note: '' },
    { v: 216, calc: () => 6 ** 3, note: '' },
    { v: 7.5, calc: () => (3 + 12) / 2, note: '' },
    { v: 6, calc: () => Math.sqrt(36), note: '' },
    { v: 12, calc: () => 2 * 10 * 15 / 25, note: '' },
    { v: 12.5, calc: () => 25 / 2, note: '' },
    { v: 2.5, calc: () => (4 + 1) / 2, note: '' },
    { v: 14, calc: () => 2 * 7, note: '' },
    { v: 225, calc: () => 15 * 15, note: '' }
  ]
});
