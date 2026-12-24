/* A-D01 · Wissen: Von der Sekante zur Tangente / 从割线到切线 / From secant to tangent */
Lab.deep({
  id: 'A-D01',
  lead: {
    de: 'Eine krumme Kurve ändert ihre Steilheit von Stelle zu Stelle. Um die Steilheit **genau an einem Punkt** zu bestimmen, legst du eine [[sekante]] durch zwei Kurvenpunkte und schiebst den zweiten immer näher heran. Die Steigungen nähern sich einer festen Zahl: der [[ableitung]].',
    zh: '弯曲的曲线，陡缓随位置而变化。要确定**某一个点**上到底有多陡，就过曲线上两点作一条[[sekante]]，再让第二个点越来越靠近。这些斜率会趋近一个确定的数：[[ableitung]]。',
    en: 'The steepness of a curved line changes from place to place. To find the steepness **exactly at one point**, you draw a [[sekante]] through two points of the curve and move the second one closer and closer. The slopes approach a fixed number: the [[ableitung]].'
  },
  seen: {
    de: `Die Oberkante des Holzbretts ist der Graph von f(x) = x² · (6 − x) / 8. Der Wagen stand bei P an der Stelle x₀ = 1, also in der Höhe f(1) = 0,625 (die Anzeige rundet auf 0,63). Ein zweiter Stift Q lag um h weiter rechts. Dann hast du h verkleinert, und unter dem Graphen stand jedes Mal die [[steigung]] m = Δy / Δx der Sekante:

<table><tr><th>h</th><th>Q bei x</th><th>m</th></tr><tr><td>2</td><td>3</td><td>1,375</td></tr><tr><td>1</td><td>2</td><td>1,375</td></tr><tr><td>0,5</td><td>1,5</td><td>1,281</td></tr><tr><td>0,2</td><td>1,2</td><td>1,195</td></tr><tr><td>0,1</td><td>1,1</td><td>1,161</td></tr><tr><td>0,05</td><td>1,05</td><td>1,143</td></tr><tr><td>0,01</td><td>1,01</td><td>1,129</td></tr></table>

Für h = 2 und h = 1 ist die Steigung zufällig gleich. Danach sinkt sie und kommt der Zahl **1,125** immer näher. Das Dreieck aus Δx und Δy wurde dabei winzig, doch ihr Verhältnis blieb eine ganz normale Zahl.

Im Tangentenmodus bist du dann mit P über den Hügel gefahren. Jede besuchte Stelle hat einen grünen Punkt (x₀ | f′(x₀)) hinterlassen, zum Beispiel:

<table><tr><th>x₀</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>f′(x₀)</th><td>0</td><td>1,125</td><td>1,5</td><td>1,125</td><td>0</td><td>−1,875</td></tr></table>`,
    zh: `木板的上沿是 f(x) = x² · (6 − x) / 8 的图像。小车停在 P 点，位置是 x₀ = 1，高度为 f(1) = 0.625（显示时四舍五入为 0.63）。第二根针 Q 在右边相距 h 处。然后你把 h 调小，图像下方每次都显示割线的[[steigung]] m = Δy / Δx：

<table><tr><th>h</th><th>Q 的 x</th><th>m</th></tr><tr><td>2</td><td>3</td><td>1.375</td></tr><tr><td>1</td><td>2</td><td>1.375</td></tr><tr><td>0.5</td><td>1.5</td><td>1.281</td></tr><tr><td>0.2</td><td>1.2</td><td>1.195</td></tr><tr><td>0.1</td><td>1.1</td><td>1.161</td></tr><tr><td>0.05</td><td>1.05</td><td>1.143</td></tr><tr><td>0.01</td><td>1.01</td><td>1.129</td></tr></table>

h = 2 和 h = 1 时的斜率碰巧相同。之后斜率不断减小，越来越接近 **1.125**。由 Δx 和 Δy 组成的三角形变得极小，但它们的比值仍是一个很普通的数。

接着你在切线模式下让 P 走过整座山。每到一个位置，就留下一个绿点 (x₀ | f′(x₀))，例如：

<table><tr><th>x₀</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>f′(x₀)</th><td>0</td><td>1.125</td><td>1.5</td><td>1.125</td><td>0</td><td>−1.875</td></tr></table>`,
    en: `The top edge of the wooden board is the graph of f(x) = x² · (6 − x) / 8. The cart stood at P, at the position x₀ = 1, so at the height f(1) = 0.625 (the display rounds it to 0.63). A second pin Q lay a distance h further right. Then you made h smaller, and below the graph you saw each time the [[steigung]] m = Δy / Δx of the secant:

<table><tr><th>h</th><th>Q at x</th><th>m</th></tr><tr><td>2</td><td>3</td><td>1.375</td></tr><tr><td>1</td><td>2</td><td>1.375</td></tr><tr><td>0.5</td><td>1.5</td><td>1.281</td></tr><tr><td>0.2</td><td>1.2</td><td>1.195</td></tr><tr><td>0.1</td><td>1.1</td><td>1.161</td></tr><tr><td>0.05</td><td>1.05</td><td>1.143</td></tr><tr><td>0.01</td><td>1.01</td><td>1.129</td></tr></table>

For h = 2 and h = 1 the slope happens to be the same. After that it falls and gets closer and closer to **1.125**. The triangle made of Δx and Δy became tiny, yet their ratio stayed a perfectly ordinary number.

In tangent mode you then drove P over the hill. Every place you visited left a green dot (x₀ | f′(x₀)), for example:

<table><tr><th>x₀</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>f′(x₀)</th><td>0</td><td>1.125</td><td>1.5</td><td>1.125</td><td>0</td><td>−1.875</td></tr></table>`
  },
  why: {
    de: `Für eine Steigung braucht man **zwei** Punkte, denn man teilt einen Höhenunterschied durch eine waagerechte Strecke. An einem einzigen Punkt wäre Δy = 0 und Δx = 0, und 0 : 0 ist nicht erklärt. Deshalb darf h nie 0 sein.

Der Ausweg: Man rechnet mit einem beliebigen h ≠ 0 und fragt, wohin die Ergebnisse für immer kleineres h streben. Das geht beim Hügel sogar exakt. An der Stelle x₀ = 1 ist

f(1 + h) − f(1) = (9h + 3h² − h³) / 8.

Weil h nicht 0 ist, darf man durch h kürzen:

**m = (9 + 3h − h²) / 8**

Jetzt sieht man alles auf einen Blick. Der Abstand zu 9/8 = 1,125 ist (3h − h²) / 8. Macht man h klein genug, wird dieser Abstand kleiner als jede vorgegebene Zahl. Bei h = 0,01 beträgt er nur noch rund 0,004. Genau das meint das Wort [[grenzwert]]: Die Werte kommen der Zahl beliebig nahe, auch wenn sie sie für kleine h ≠ 0 hier nicht erreichen. Für negatives h, also Q links von P, ergibt sich derselbe Grenzwert.

Die Gerade durch P mit genau dieser Steigung ist die [[tangente]]. Ein Vergleich: Zoomst du sehr stark auf P, sieht das Kurvenstück fast gerade aus, so wie dir die gekrümmte Erdoberfläche flach vorkommt. Diese „fast Gerade“ ist die Tangente.

Auch das Vorzeichen erklärt sich so. Ist f′(x₀) positiv, so sind die Sekantensteigungen für kleine h positiv: Rechts von P liegt die Kurve höher, es geht bergauf. Ist f′(x₀) negativ, geht es bergab. An einem runden Gipfel im Inneren kann die Tangente weder steigen noch fallen, denn sonst läge auf einer Seite ein noch höherer Punkt. Also ist dort f′ = 0.`,
    zh: `求斜率需要**两个**点，因为要用高度差除以水平距离。如果只有一个点，就有 Δy = 0、Δx = 0，而 0 ÷ 0 是没有定义的。所以 h 永远不能等于 0。

办法是：先取任意的 h ≠ 0 来计算，再问 h 越来越小时结果趋向哪里。对这座山甚至可以精确算出。在 x₀ = 1 处有

f(1 + h) − f(1) = (9h + 3h² − h³) / 8。

因为 h 不等于 0，可以约去 h：

**m = (9 + 3h − h²) / 8**

现在一目了然。它与 9/8 = 1.125 的差是 (3h − h²) / 8。只要 h 取得足够小，这个差就能小于任意给定的数。h = 0.01 时，差只有大约 0.004。这正是[[grenzwert]]的意思：数值可以任意接近那个数，尽管在这里，很小的非零 h 并不会让它达到这个数。取负的 h（即 Q 在 P 的左边），得到的极限相同。

过 P 且斜率恰好等于这个值的直线就是[[tangente]]。打个比方：把 P 附近放得很大，这一小段曲线看起来几乎是直的，就像弯曲的地球表面让你觉得是平的。这条“几乎直线”就是切线。

符号也能这样解释。如果 f′(x₀) 是正数，h 很小时割线斜率也是正数：P 右边的曲线更高，是上坡。如果 f′(x₀) 是负数，就是下坡。在区间内部的圆滑山顶处，切线既不能上升也不能下降，否则某一侧就会有更高的点。所以那里 f′ = 0。`,
    en: `A slope needs **two** points, because you divide a height difference by a horizontal distance. At a single point you would have Δy = 0 and Δx = 0, and 0 ÷ 0 is not defined. So h must never be 0.

The way out: calculate with any h ≠ 0 and ask where the results head as h gets smaller and smaller. For the hill this can even be done exactly. At x₀ = 1

f(1 + h) − f(1) = (9h + 3h² − h³) / 8.

Since h is not 0, you may cancel h:

**m = (9 + 3h − h²) / 8**

Now you can see everything at a glance. The distance to 9/8 = 1.125 is (3h − h²) / 8. If you make h small enough, this distance becomes smaller than any number you choose. At h = 0.01 it is only about 0.004. That is what the word [[grenzwert]] means: the values get as close to the number as you like, even though here, for small h ≠ 0, they do not reach it. For negative h, with Q left of P, you get the same limit.

The straight line through P with exactly this slope is the [[tangente]]. A comparison: if you zoom in very strongly on P, the piece of curve looks almost straight, just as the curved surface of the Earth seems flat to you. This "almost straight line" is the tangent.

The sign is explained in the same way. If f′(x₀) is positive, the secant slopes for small h are positive: to the right of P the curve is higher, the road goes uphill. If f′(x₀) is negative, it goes downhill. At a rounded top inside the interval the tangent can neither rise nor fall, otherwise there would be an even higher point on one side. So f′ = 0 there.`
  },
  formula: {
    intro: {
      de: 'Die Sekante durch P(x₀ | f(x₀)) und Q(x₀ + h | f(x₀ + h)) hat Δx = h und Δy = f(x₀ + h) − f(x₀). Der Bruch Δy / Δx heißt **Differenzenquotient**. Sein Grenzwert für h → 0 ist, falls er existiert, die Ableitung.',
      zh: '过 P(x₀ | f(x₀)) 和 Q(x₀ + h | f(x₀ + h)) 的割线满足 Δx = h，Δy = f(x₀ + h) − f(x₀)。分式 Δy / Δx 叫作**差商**。如果它在 h → 0 时有极限，这个极限就是导数。',
      en: 'The secant through P(x₀ | f(x₀)) and Q(x₀ + h | f(x₀ + h)) has Δx = h and Δy = f(x₀ + h) − f(x₀). The fraction Δy / Δx is called the **difference quotient**. Its limit as h → 0, if it exists, is the derivative.'
    },
    eq: 'f′(x₀) = lim (f(x₀ + h) − f(x₀)) / h    (h → 0)',
    read: {
      de: 'f Strich von x null ist der Limes für h gegen null von f von x null plus h minus f von x null, geteilt durch h.',
      zh: 'f 撇 x 零等于：当 h 趋于零时，f(x 零加 h) 减 f(x 零) 再除以 h 的极限。',
      en: 'f prime of x nought is the limit as h tends to zero of f of x nought plus h minus f of x nought, divided by h.'
    },
    symbols: [
      ['x₀', { de: 'Stelle, an der die Steilheit gesucht ist', zh: '要求陡缓程度的位置', en: 'position where the steepness is wanted' }],
      ['h', { de: 'waagerechter Schritt von P zu Q (negativ: Q liegt links), nie 0', zh: '从 P 到 Q 的水平步长（负值表示 Q 在左边），永远不为 0', en: 'horizontal step from P to Q (negative: Q is on the left), never 0' }],
      ['f′(x₀)', { de: 'Ableitung an der Stelle x₀: Steigung der Tangente', zh: 'x₀ 处的导数：切线的斜率', en: 'derivative at x₀: slope of the tangent' }]
    ],
    example: {
      de: `Für x₀ = 2 ist f(2) = 2. Mit h = 0,1 ist f(2,1) ≈ 2,1499, also m = (f(2,1) − 2) / 0,1 ≈ 1,499.

Allgemein gilt dort m = (12 − h²) / 8. Für h → 0 bleibt **f′(2) = 12 / 8 = 1,5**, genau der Wert deines grünen Punktes.`,
      zh: `x₀ = 2 时 f(2) = 2。取 h = 0.1，f(2.1) ≈ 2.1499，于是 m = (f(2.1) − 2) / 0.1 ≈ 1.499。

在这里一般地有 m = (12 − h²) / 8。当 h → 0 时剩下 **f′(2) = 12 / 8 = 1.5**，正是你那个绿点的值。`,
      en: `For x₀ = 2 we have f(2) = 2. With h = 0.1, f(2.1) ≈ 2.1499, so m = (f(2.1) − 2) / 0.1 ≈ 1.499.

In general here m = (12 − h²) / 8. As h → 0 what remains is **f′(2) = 12 / 8 = 1.5**, exactly the value of your green dot.`
    },
    deeper: {
      de: 'Man kann x₀ auch offen lassen. Ausmultiplizieren und durch h kürzen ergibt m = (12x₀ − 3x₀² + 6h − 3x₀h − h²) / 8. Alle Glieder mit h verschwinden im Grenzwert: **f′(x₀) = (12x₀ − 3x₀²) / 8**. Das ist eine neue Funktion, die Ableitungsfunktion. Deine grünen Punkte liegen auf ihrem Graphen, einer nach unten geöffneten Parabel mit dem Scheitel bei x₀ = 2.',
      zh: 'x₀ 也可以保留为字母。展开后约去 h，得到 m = (12x₀ − 3x₀² + 6h − 3x₀h − h²) / 8。取极限时所有含 h 的项都消失：**f′(x₀) = (12x₀ − 3x₀²) / 8**。这是一个新的函数，叫作导函数。你的绿点就落在它的图像上：一条开口向下、顶点在 x₀ = 2 处的抛物线。',
      en: 'You can also leave x₀ open. Expanding and cancelling h gives m = (12x₀ − 3x₀² + 6h − 3x₀h − h²) / 8. All terms with h vanish in the limit: **f′(x₀) = (12x₀ − 3x₀²) / 8**. This is a new function, the derivative function. Your green dots lie on its graph, a parabola opening downwards with its vertex at x₀ = 2.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ich setze einfach h = 0 in den Differenzenquotienten ein.“', zh: '“我直接把 h = 0 代入差商就行了。”', en: '"I simply put h = 0 into the difference quotient."' },
      fix: {
        de: 'Dann steht dort 0 : 0, und das hat keinen Wert. Erst wird mit h ≠ 0 umgeformt und h gekürzt, danach wird der Grenzwert gebildet.',
        zh: '那样得到的是 0 ÷ 0，它没有值。应当先在 h ≠ 0 的条件下变形、约去 h，然后再取极限。',
        en: 'Then you get 0 ÷ 0, which has no value. First you transform and cancel h while h ≠ 0, and only then take the limit.'
      }
    },
    {
      claim: { de: '„Eine Tangente berührt die Kurve nur in einem Punkt und schneidet sie nie.“', zh: '“切线和曲线只有一个公共点，从不穿过曲线。”', en: '"A tangent meets the curve at only one point and never cuts it."' },
      fix: {
        de: 'Das gilt beim Kreis, nicht allgemein. Die Tangente an P bei x = 1 trifft den Hügel noch einmal am Gipfel bei x = 4. Und bei x = 2 durchsetzt die Tangente die Kurve sogar genau im Berührpunkt: Links davon liegt die Kurve darüber, rechts darunter. Entscheidend ist nur, dass die Steigung dort übereinstimmt.',
        zh: '这对圆成立，但并非处处成立。x = 1 处 P 点的切线在 x = 4 的山顶处又与山坡相交。而在 x = 2 处，切线甚至就在切点处穿过曲线：左边曲线在它上方，右边在它下方。关键只在于那一点的斜率一致。',
        en: 'That is true for a circle, not in general. The tangent at P with x = 1 meets the hill again at the top, at x = 4. And at x = 2 the tangent even crosses the curve right at the point of contact: to the left the curve is above it, to the right below. All that matters is that the slopes agree there.'
      }
    },
    {
      claim: { de: '„Wo f′ = 0 ist, ist immer ein Gipfel.“', zh: '“f′ = 0 的地方一定是山顶。”', en: '"Wherever f′ = 0 there is always a top."' },
      fix: {
        de: 'Am Brett ist f′ = 0 auch bei x = 0, und dort liegt ein Tiefpunkt. Bei g(x) = x³ ist g′(0) = 0, obwohl die Kurve davor und danach steigt: weder Gipfel noch Tal.',
        zh: '木板上 x = 0 处也有 f′ = 0，那里却是最低点。对 g(x) = x³ 有 g′(0) = 0，可是曲线在它前后都在上升：既不是山顶也不是谷底。',
        en: 'On the board f′ = 0 at x = 0 too, and there is a lowest point there. For g(x) = x³ we have g′(0) = 0, although the curve rises both before and after: neither top nor valley.'
      }
    },
    {
      claim: { de: '„Wo der Hügel hoch ist, ist die Ableitung groß.“', zh: '“山坡高的地方导数就大。”', en: '"Where the hill is high, the derivative is large."' },
      fix: {
        de: 'f gibt die Höhe an, f′ die Steilheit. Am Gipfel ist f(4) = 4 am größten, aber f′(4) = 0. Bei x = 2 ist die Höhe erst 2, die Steigung mit 1,5 jedoch auf dem Anstieg am größten.',
        zh: 'f 表示高度，f′ 表示陡缓。山顶处 f(4) = 4 最大，但 f′(4) = 0。x = 2 处高度只有 2，斜率 1.5 却是上坡路段中最大的。',
        en: 'f gives the height, f′ the steepness. At the top f(4) = 4 is greatest, but f′(4) = 0. At x = 2 the height is only 2, yet the slope of 1.5 is the greatest on the way up.'
      }
    }
  ],
  life: {
    de: `**Tempo:** Im Weg-Zeit-Diagramm ist die Sekantensteigung die Durchschnittsgeschwindigkeit, die Tangentensteigung die Momentangeschwindigkeit. Eine Abschnittskontrolle auf der Straße bestimmt den Durchschnitt über eine längere Strecke. Der Tacho zeigt dagegen ungefähr das Tempo im jetzigen Augenblick.

**Straßen:** Das Schild „12 % Steigung“ bedeutet: auf 100 m waagerecht geht es 12 m hinauf, also m = 0,12. Unser Hügel wäre bei x = 1 mit 1,125 viel steiler als jede normale Straße.

**Optimieren:** Wo etwas im Inneren eines Bereichs am größten ist und die Kurve glatt verläuft, ist die Tangente waagerecht. Damit suchst du in der nächsten Lektion „Die größte Schachtel“ den Schnitt, bei dem aus einem Stück Karton das größte Volumen entsteht.`,
    zh: `**速度：** 在路程—时间图像中，割线斜率是平均速度，切线斜率是瞬时速度。道路上的区间测速测定的是一段较长路程上的平均值。车速表显示的则大致是此刻的速度。

**道路：** 路牌上的“坡度 12 %”表示水平前进 100 m 升高 12 m，即 m = 0.12。我们的小山在 x = 1 处斜率是 1.125，比任何普通公路都陡得多。

**最优化：** 如果某个量在范围内部达到最大，并且曲线是光滑的，那里的切线就是水平的。下一课“容积最大的纸盒”里，你就用这个办法找出怎样裁一张纸板能做出容积最大的盒子。`,
    en: `**Speed:** in a distance-time graph the slope of a secant is the average speed, the slope of a tangent the instantaneous speed. Average speed checks on roads determine the average over a longer stretch. A speedometer, by contrast, shows roughly the speed at this moment.

**Roads:** a "12 % gradient" sign means: for 100 m horizontally you climb 12 m, so m = 0.12. Our hill at x = 1, with 1.125, would be far steeper than any normal road.

**Optimising:** where something is greatest inside a range and the curve is smooth, the tangent is horizontal. That is how, in the next lesson "The biggest box", you will find the cut that turns a piece of cardboard into the largest volume.`
  },
  quiz: [
    {
      q: { de: 'f(x) = x². Welche Steigung hat die Sekante durch die Graphenpunkte bei x = 2 und x = 5?', zh: 'f(x) = x²。过图像上 x = 2 和 x = 5 两点的割线斜率是多少？', en: 'f(x) = x². What is the slope of the secant through the graph points at x = 2 and x = 5?' },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '21', zh: '21', en: '21' }, { de: '3', zh: '3', en: '3' }, { de: '10', zh: '10', en: '10' }],
      answer: 0,
      explain: { de: 'Δy = 25 − 4 = 21, Δx = 5 − 2 = 3, also m = 21 / 3 = 7. Die 21 ist nur der Höhenunterschied.', zh: 'Δy = 25 − 4 = 21，Δx = 5 − 2 = 3，所以 m = 21 / 3 = 7。21 只是高度差。', en: 'Δy = 25 − 4 = 21, Δx = 5 − 2 = 3, so m = 21 / 3 = 7. The 21 is only the height difference.' }
    },
    {
      q: { de: 'Für eine Funktion lautet der Differenzenquotient an der Stelle 3 nach dem Kürzen 6 + h (mit h ≠ 0). Wie groß ist die Ableitung an der Stelle 3?', zh: '某函数在 3 处的差商约分后为 6 + h（h ≠ 0）。它在 3 处的导数是多少？', en: 'For a function the difference quotient at 3, after cancelling, is 6 + h (with h ≠ 0). What is the derivative at 3?' },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '6 + h', zh: '6 + h', en: '6 + h' }, { de: '0', zh: '0', en: '0' }, { de: '3', zh: '3', en: '3' }],
      answer: 0,
      explain: { de: 'Für h → 0 nähert sich 6 + h der Zahl 6. In der Ableitung kommt h nicht mehr vor.', zh: '当 h → 0 时，6 + h 趋近于 6。导数里不再含有 h。', en: 'As h → 0, 6 + h approaches 6. The derivative no longer contains h.' }
    },
    {
      q: { de: 'An einer Stelle a gilt f′(a) = −2. Was folgt daraus?', zh: '在某处 a 有 f′(a) = −2。由此可以得出什么？', en: 'At a position a we have f′(a) = −2. What follows from this?' },
      options: [
        { de: 'Der Graph fällt dort; ein winziger Schritt nach rechts senkt den Wert um etwa das Doppelte der Schrittlänge.', zh: '图像在那里下降；向右走极小的一步，函数值大约降低步长的两倍。', en: 'The graph falls there; a tiny step to the right lowers the value by about twice the step length.' },
        { de: 'Der Funktionswert f(a) ist negativ.', zh: '函数值 f(a) 是负数。', en: 'The function value f(a) is negative.' },
        { de: 'Der Graph steigt dort.', zh: '图像在那里上升。', en: 'The graph rises there.' },
        { de: 'Es gilt f(a) = −2.', zh: '有 f(a) = −2。', en: 'f(a) = −2.' }
      ],
      answer: 0,
      explain: { de: 'Die Ableitung beschreibt die Steigung, nicht die Höhe: Sie ist negativ, also geht es bergab. Über das Vorzeichen von f(a) sagt sie nichts.', zh: '导数描述的是斜率而不是高度：它是负数，所以是下坡。它并不能说明 f(a) 的正负。', en: 'The derivative describes the slope, not the height: it is negative, so the road goes downhill. It says nothing about the sign of f(a).' }
    }
  ],
  ledger: [
    { v: 0.625, calc: () => 1 * 1 * (6 - 1) / 8, note: 'f(1)' },
    { v: 0.63, calc: () => Math.round(1 * 1 * (6 - 1) / 8 * 100) / 100, note: 'f(1) as displayed' },
    { v: 1.375, calc: () => (9 + 3 * 2 - 4) / 8, note: 'm at h = 2' },
    { v: 1.375, calc: () => (9 + 3 * 1 - 1) / 8, note: 'm at h = 1' },
    { v: 1.281, calc: () => (9 + 3 * 0.5 - 0.25) / 8, note: 'm at h = 0.5' },
    { v: 1.195, calc: () => (9 + 3 * 0.2 - 0.04) / 8, note: 'm at h = 0.2' },
    { v: 1.161, calc: () => (9 + 3 * 0.1 - 0.01) / 8, note: 'm at h = 0.1' },
    { v: 1.143, calc: () => (9 + 3 * 0.05 - 0.0025) / 8, note: 'm at h = 0.05' },
    { v: 1.129, calc: () => (9 + 3 * 0.01 - 0.0001) / 8, note: 'm at h = 0.01' },
    { v: 1.5, calc: () => 1 + 0.5, note: 'Q at x for h = 0.5' },
    { v: 1.2, calc: () => 1 + 0.2, note: 'Q at x for h = 0.2' },
    { v: 1.1, calc: () => 1 + 0.1, note: 'Q at x for h = 0.1' },
    { v: 1.05, calc: () => 1 + 0.05, note: 'Q at x for h = 0.05' },
    { v: 1.01, calc: () => 1 + 0.01, note: 'Q at x for h = 0.01' },
    { v: 1.125, calc: () => (12 - 3) / 8, note: "f'(1) = f'(3)" },
    { v: 1.5, calc: () => (24 - 12) / 8, note: "f'(2)" },
    { v: 1.875, calc: () => -(60 - 75) / 8, note: "|f'(5)|" },
    { v: 0.004, calc: () => Math.round((3 * 0.01 - 0.0001) / 8 * 1000) / 1000, note: 'distance to 1.125 at h = 0.01' },
    { v: 2, calc: () => 4 * 4 / 8, note: 'f(2)' },
    { v: 2.1499, calc: () => Math.round(2.1 * 2.1 * 3.9 / 8 * 10000) / 10000, note: 'f(2.1)' },
    { v: 1.499, calc: () => Math.round((12 - 0.01) / 8 * 1000) / 1000, note: 'secant at x0 = 2, h = 0.1' },
    { v: 12, calc: () => 6 * 2, note: 'numerator 12' },
    { v: 4, calc: () => 16 * 2 / 8, note: 'f(4)' },
    { v: 0.12, calc: () => 12 / 100, note: '12 % gradient' },
    { v: 21, calc: () => 25 - 4, note: 'quiz 1 height difference' },
    { v: 7, calc: () => 21 / 3, note: 'quiz 1 slope' }
  ]
});
