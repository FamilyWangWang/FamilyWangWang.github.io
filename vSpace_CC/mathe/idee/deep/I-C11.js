/* I-C11 · Wissen: Das DIN-A-Format und die Wurzel aus 2 / DIN A 纸张与根号 2 / The DIN A format and the square root of 2 */
Lab.deep({
  id: 'I-C11',
  lead: {
    de: 'Halbierst du ein DIN-A-Blatt, hat die Hälfte wieder **dieselbe Form**. Das klappt nur, wenn die lange Seite **√2**-mal so lang ist wie die kurze. Und √2 ist eine Zahl, die sich nicht als Bruch schreiben lässt.',
    zh: '把一张 DIN A 纸对半裁开，半张纸的**形状和原来一样**。只有当长边是短边的 **√2** 倍时才能做到。而 √2 是一个不能写成分数的数。',
    en: 'If you halve a DIN A sheet, the half has **the same shape** again. This only works if the long side is **√2** times as long as the short one. And √2 is a number that cannot be written as a fraction.'
  },
  seen: {
    de: `Im Labor liegen die Blätter A0 bis A6 übereinander, alle an derselben Ecke. Jedes Blatt ist halb so groß wie das vorige. Unter der 3D-Ansicht zeigt ein Diagramm dieselbe Schachtelung flach.

Am Anfang hast du gelesen: A0 hat 1 m² Fläche. Danach kam eine Vermutung: Hat A5 dieselbe Form wie A4? Die Anzeige war dabei verdeckt. Die Antwort lautet: genau gleich, jedenfalls beim idealen Format.

In der ersten Aufgabe war das große Blatt A0 fest. Du hast das **kleine Blatt** auf A4 gestellt. Die Anzeige meldete: A4 passt 16-mal in A0. In der zweiten Aufgabe war A4 als kleines Blatt fest. Gesucht war das **große Blatt**, in das A4 genau 8-mal passt: A1.

<table><tr><th>Blatt</th><th>Maße in der Anzeige</th><th>A4 passt hinein</th></tr><tr><td>A0</td><td>841 mm × 1 189 mm</td><td>16-mal</td></tr><tr><td>A1</td><td>594 mm × 841 mm</td><td>8-mal</td></tr><tr><td>A3</td><td>297 mm × 420 mm</td><td>2-mal</td></tr></table>

Die Anzeige nennt auch das Seitenverhältnis des **kleinen** Blattes. Bei A4 steht dort 1,414. Ist A1 das kleine Blatt, wie zu Beginn der ersten Aufgabe, liest du 1,416. Bei A5 wären es 1,419. Der Grund: Die Maße sind auf ganze Millimeter gerundet.`,
    zh: `实验室里，A0 到 A6 的纸叠在一起，都对齐同一个角。每一张的大小是前一张的一半。3D 画面下方的图表把这种嵌套平面地画了出来。

一开始你读到：A0 的面积是 1 m²。接着是一个猜想题：A5 和 A4 的形状一样吗？这时读数被遮住了。答案是：完全一样，至少对理想的规格是这样。

第一个任务中，大纸固定为 A0。你把**小纸**设为 A4。读数显示：A4 可放入 A0 16 次。第二个任务中，小纸固定为 A4。要找的是正好能放下 8 张 A4 的**大纸**：A1。

<table><tr><th>纸张</th><th>读数中的尺寸</th><th>可放下 A4</th></tr><tr><td>A0</td><td>841 mm × 1 189 mm</td><td>16 次</td></tr><tr><td>A1</td><td>594 mm × 841 mm</td><td>8 次</td></tr><tr><td>A3</td><td>297 mm × 420 mm</td><td>2 次</td></tr></table>

读数还给出**小纸**的长宽比。A4 时是 1.414。当 A1 是小纸时（第一个任务开始时就是这样），你读到 1.416；A5 则是 1.419。原因是：尺寸都舍入到了整毫米。`,
    en: `In the lab the sheets A0 to A6 lie on top of each other, all at the same corner. Each sheet is half as big as the one before. Below the 3D view, a diagram shows the same nesting flat.

At first you read: A0 has an area of 1 m². Then came a guess: does A5 have the same shape as A4? The readout was hidden. The answer is: exactly the same, at least for the ideal format.

In the first task the big sheet A0 was fixed. You set the **Small sheet** to A4. The readout said: A4 fits 16 times into A0. In the second task A4 was fixed as the small sheet. You had to find the **Big sheet** into which A4 fits exactly 8 times: A1.

<table><tr><th>Sheet</th><th>Size in the readout</th><th>A4 fits into it</th></tr><tr><td>A0</td><td>841 mm × 1,189 mm</td><td>16 times</td></tr><tr><td>A1</td><td>594 mm × 841 mm</td><td>8 times</td></tr><tr><td>A3</td><td>297 mm × 420 mm</td><td>2 times</td></tr></table>

The readout also gives the aspect ratio of the **small** sheet. For A4 it says 1.414. If A1 is the small sheet, as at the start of the first task, you read 1.416. For A5 it would be 1.419. The reason: the sizes are rounded to whole millimetres.`
  },
  why: {
    de: `**Warum gerade √2?** Nenne die lange Seite eines Blattes a und die kurze b. Du halbierst die lange Seite. Das neue Blatt hat die Seiten b und a : 2. Bei einem DIN-Blatt ist a kleiner als 2 · b, also ist jetzt b die lange Seite.

„Gleiche Form“ heißt: Die beiden Rechtecke sind [[aehnlich|ähnlich]], also lange Seite : kurze Seite ist bei beiden gleich:

a : b = b : (a : 2)

Rechts steht 2 · b : a. Multipliziere beide Seiten mit a · b. Dann folgt **a² = 2 · b²**, also (a : b)² = 2. Weil Längen positiv sind, gilt a : b = √2. Umgekehrt rechnet man: Ist a : b = √2, so hat die Hälfte wieder dieses Verhältnis. Kein anderes Rechteck hat diese Eigenschaft beim Halbieren der langen Seite. Auch ein sehr langes mit a ≥ 2 · b nicht: Dort bleibt a : 2 die lange Seite, und das Verhältnis wird halb so groß.

**Ein Zahlenbeispiel zum Vergleich.** Nimm ein Blatt mit 30 cm und 20 cm, also 1,5 : 1. Nach dem Halbieren hat es 20 cm und 15 cm, das ist etwa 1,33 : 1. Die Form hat sich geändert. Halbierst du noch einmal, erhältst du 15 cm und 10 cm, wieder 1,5 : 1. Die Form springt also hin und her. Beim DIN-Format gibt es kein Hin und Her. Das ist praktisch: Ein Bild, das eine A4-Seite füllt, füllt verkleinert auch eine A5-Seite, ohne dass etwas abgeschnitten wird.

**Flächen und Längen.** Jedes Halbieren halbiert die Fläche. Nach vier Schritten von A0 zu A4 bleibt 1/2⁴ = 1/16. Die Längen schrumpfen dabei nicht auf die Hälfte, sondern pro Schritt durch √2. Zwei Schritte ergeben √2 · √2 = 2: Die Seiten von A2 sind halb so lang wie die von A0.

**Warum ist √2 kein Bruch?** Nimm an, es wäre √2 = p : q, mit einem vollständig gekürzten Bruch aus natürlichen Zahlen.

<ul><li>Quadrieren gibt p² = 2 · q². Also ist p² gerade.</li><li>Dann ist auch p gerade, denn das Quadrat einer ungeraden Zahl ist ungerade. Schreibe p = 2 · r.</li><li>Einsetzen: 4 · r² = 2 · q², also q² = 2 · r². Damit ist auch q gerade.</li><li>p und q sind beide gerade. Man könnte durch 2 kürzen. Das widerspricht der Annahme.</li></ul>

Die Annahme ist also falsch: √2 ist **irrational**. Deshalb endet seine Dezimalschreibweise nie und wird nie periodisch, denn sonst wäre es ein Bruch.

**Und die Millimeter?** Echtes Papier wird in ganzen Millimetern angegeben. Beim Halbieren lässt man halbe Millimeter weg: Aus 297 mm wird nicht 148,5 mm, sondern 148 mm. Außerdem ist ein Verhältnis zweier ganzer Zahlen ein Bruch. Es kann also nie genau √2 sein, sondern nur **nahe** daran liegen. Bei kleinen Blättern fällt 1 mm stärker ins Gewicht.`,
    zh: `**为什么偏偏是 √2？** 设一张纸的长边为 a，短边为 b。把长边对半分开，新纸的两边是 b 和 a ÷ 2。DIN 纸的 a 小于 2 · b，所以现在 b 是长边。

“形状相同”的意思是：两个长方形[[aehnlich|相似]]，即两者的长边 ÷ 短边相等：

a ÷ b = b ÷ (a ÷ 2)

右边等于 2 · b ÷ a。两边同乘 a · b，得到 **a² = 2 · b²**，即 (a ÷ b)² = 2。长度是正数，所以 a ÷ b = √2。反过来也可以验证：如果 a ÷ b = √2，那么半张纸又是这个比。在对半分长边时，没有别的长方形具有这个性质。a ≥ 2 · b 的细长长方形也不行：这时 a ÷ 2 仍是长边，长宽比变为原来的一半。

**用数字比一比。** 取一张 30 cm × 20 cm 的纸，长宽比 1.5 : 1。对半分开后是 20 cm × 15 cm，约 1.33 : 1，形状变了。再分一次得到 15 cm × 10 cm，又是 1.5 : 1。形状就这样来回跳。DIN 规格则不会来回变。这很实用：铺满一页 A4 的图，缩小后也正好铺满一页 A5，什么都不会被裁掉。

**面积和长度。** 每对半分一次，面积减半。从 A0 到 A4 分了四步，剩下 1/2⁴ = 1/16。长度却不是每步减半，而是每步除以 √2。两步合起来是 √2 · √2 = 2：A2 的边长是 A0 的一半。

**为什么 √2 不是分数？** 假设 √2 = p ÷ q，其中 p、q 是自然数，分数已经约到最简。

<ul><li>两边平方得 p² = 2 · q²，所以 p² 是偶数。</li><li>于是 p 也是偶数，因为奇数的平方是奇数。写成 p = 2 · r。</li><li>代入：4 · r² = 2 · q²，即 q² = 2 · r²。所以 q 也是偶数。</li><li>p 和 q 都是偶数，还能用 2 约分。这与假设矛盾。</li></ul>

所以假设是错的：√2 是**无理数**。因此它的小数永远写不完，也不会循环，否则它就是一个分数了。

**毫米又是怎么回事？** 实际的纸张尺寸用整毫米表示。对半分时把半毫米舍去：297 mm 分开后不取 148.5 mm，而取 148 mm。而且两个整数之比是一个分数，因此永远不会正好等于 √2，只能**接近**它。纸越小，1 mm 的影响越明显。`,
    en: `**Why exactly √2?** Call the long side of a sheet a and the short side b. You halve the long side. The new sheet has the sides b and a ÷ 2. On a DIN sheet a is less than 2 · b, so now b is the long side.

“Same shape” means: the two rectangles are [[aehnlich|similar]], so long side ÷ short side is equal for both:

a ÷ b = b ÷ (a ÷ 2)

The right side is 2 · b ÷ a. Multiply both sides by a · b. Then **a² = 2 · b²**, so (a ÷ b)² = 2. Lengths are positive, so a ÷ b = √2. You can also check it the other way round: if a ÷ b = √2, the half has this ratio again. No other rectangle has this property when its long side is halved. A very long one with a ≥ 2 · b does not either: there a ÷ 2 stays the long side, and the ratio becomes half as big.

**A number example for comparison.** Take a sheet of 30 cm by 20 cm, so 1.5 : 1. After halving it has 20 cm and 15 cm, which is about 1.33 : 1. The shape has changed. Halve once more and you get 15 cm and 10 cm, again 1.5 : 1. So the shape jumps back and forth. With the DIN format there is no back and forth. That is handy: a picture that fills an A4 page also fills an A5 page when reduced, with nothing cut off.

**Areas and lengths.** Each halving halves the area. After four steps from A0 to A4, 1/2⁴ = 1/16 remains. The lengths, however, do not halve at each step: they are divided by √2. Two steps give √2 · √2 = 2: the sides of A2 are half as long as those of A0.

**Why is √2 not a fraction?** Suppose √2 = p ÷ q, a fraction of natural numbers that is fully reduced.

<ul><li>Squaring gives p² = 2 · q². So p² is even.</li><li>Then p is even too, because the square of an odd number is odd. Write p = 2 · r.</li><li>Substitute: 4 · r² = 2 · q², so q² = 2 · r². So q is even as well.</li><li>p and q are both even. You could cancel by 2. This contradicts the assumption.</li></ul>

So the assumption is false: √2 is **irrational**. That is why its decimal form never ends and never repeats, because otherwise it would be a fraction.

**And the millimetres?** Real paper is measured in whole millimetres. When halving, half millimetres are dropped: 297 mm does not become 148.5 mm but 148 mm. Besides, a ratio of two whole numbers is a fraction. So it can never be exactly √2, only **close** to it. On small sheets 1 mm matters more.`
  },
  formula: {
    intro: {
      de: 'Zwei Regeln beschreiben die ganze Familie der DIN-A-Blätter: eine für die Form, eine für die Fläche.',
      zh: '两条规则就能描述整个 DIN A 纸张家族：一条说形状，一条说面积。',
      en: 'Two rules describe the whole family of DIN A sheets: one for the shape, one for the area.'
    },
    eq: { de: 'a : b = √2    A = 1 m² : 2ⁿ', zh: 'a ÷ b = √2    A = 1 m² ÷ 2ⁿ', en: 'a ÷ b = √2    A = 1 m² ÷ 2ⁿ' },
    read: {
      de: '„a durch b gleich Wurzel aus zwei“ und „A gleich ein Quadratmeter durch zwei hoch n“.',
      zh: '“a 除以 b 等于根号二”，以及“A 等于一平方米除以二的 n 次方”。',
      en: '“a over b equals the square root of two” and “A equals one square metre divided by two to the power n”.'
    },
    symbols: [
      ['a', { de: 'lange Seite (mm oder cm)', zh: '长边（mm 或 cm）', en: 'long side (mm or cm)' }],
      ['b', { de: 'kurze Seite (mm oder cm)', zh: '短边（mm 或 cm）', en: 'short side (mm or cm)' }],
      ['A', { de: 'Fläche des Blattes An', zh: 'An 纸的面积', en: 'area of the sheet An' }],
      ['n', { de: 'Nummer des Formats: 0, 1, 2 …', zh: '规格的编号：0、1、2……', en: 'number of the format: 0, 1, 2 …' }]
    ],
    example: {
      de: 'A4: A = 1 m² : 2⁴ = 625 cm². Mit a = √2 · b ist A = √2 · b², also b = [[quadratwurzel|√]](625 cm² : √2) ≈ 21,0 cm und a = √2 · b ≈ 29,7 cm.',
      zh: 'A4：A = 1 m² ÷ 2⁴ = 625 cm²。由 a = √2 · b 得 A = √2 · b²，所以 b = [[quadratwurzel|√]](625 cm² ÷ √2) ≈ 21.0 cm，a = √2 · b ≈ 29.7 cm。',
      en: 'A4: A = 1 m² ÷ 2⁴ = 625 cm². With a = √2 · b we get A = √2 · b², so b = [[quadratwurzel|√]](625 cm² ÷ √2) ≈ 21.0 cm and a = √2 · b ≈ 29.7 cm.'
    },
    deeper: {
      de: 'Für A0 gilt √2 · b² = 1 m². Daraus folgt b ≈ 0,841 m und a ≈ 1,189 m. Das sind die 841 mm und 1 189 mm aus der Anzeige. Von An zu An+k wird die Fläche durch 2ᵏ geteilt, jede Seite durch (√2)ᵏ.',
      zh: '对 A0 有 √2 · b² = 1 m²，由此得 b ≈ 0.841 m，a ≈ 1.189 m。这就是读数中的 841 mm 和 1 189 mm。从 An 到 An+k，面积除以 2ᵏ，每条边除以 (√2)ᵏ。',
      en: 'For A0 we have √2 · b² = 1 m². This gives b ≈ 0.841 m and a ≈ 1.189 m. These are the 841 mm and 1,189 mm of the readout. From An to An+k the area is divided by 2ᵏ and each side by (√2)ᵏ.'
    }
  },
  mistakes: [
    {
      claim: { de: '„A5 ist halb so groß wie A4, also sind beide Seiten halb so lang.“', zh: '“A5 是 A4 的一半，所以两条边都是一半长。”', en: '“A5 is half as big as A4, so both sides are half as long.”' },
      fix: { de: 'Halbierst du beide Seiten, bleibt nur ein Viertel der Fläche. Beim Falten wird nur die lange Seite halbiert. Im Vergleich lange Seite mit langer Seite schrumpfen die Längen um den Faktor √2.', zh: '两条边都减半，面积就只剩四分之一。对折时只有长边减半。长边对长边、短边对短边地比较，长度是原来的长度除以 √2。', en: 'If you halve both sides, only a quarter of the area remains. Folding halves only the long side. Comparing long side with long side, the lengths shrink by the factor √2.' }
    },
    {
      claim: { de: '„Von A4 auf A3 muss der Kopierer auf 200 % stellen.“', zh: '“把 A4 放大到 A3，复印机要调到 200%。”', en: '“To go from A4 to A3, the copier must be set to 200 %.”' },
      fix: { de: 'Die Prozentzahl am Kopierer gilt für die Längen. 200 % macht die Fläche viermal so groß. Für die doppelte Fläche reichen √2 ≈ 141 %.', zh: '复印机上的百分数指的是长度。200% 会使面积变成四倍。要面积加倍，只需 √2 ≈ 141%。', en: 'The percentage on the copier refers to lengths. 200 % makes the area four times as big. For double the area, √2 ≈ 141 % is enough.' }
    },
    {
      claim: { de: '„√2 ist genau 1,414.“', zh: '“√2 就等于 1.414。”', en: '“√2 is exactly 1.414.”' },
      fix: { de: '1,414² = 1,999396, also knapp unter 2. Jeder abbrechende Dezimalbruch ist nur eine Näherung für √2.', zh: '1.414² = 1.999396，略小于 2。任何有限小数都只是 √2 的近似值。', en: '1.414² = 1.999396, just under 2. Every terminating decimal is only an approximation of √2.' }
    },
    {
      claim: { de: '„Jedes Rechteck behält beim Halbieren seine Form.“', zh: '“任何长方形对半分开后形状都不变。”', en: '“Every rectangle keeps its shape when halved.”' },
      fix: { de: 'Ein Rechteck mit 2 : 1 zerfällt beim Halbieren der langen Seite in zwei Quadrate. Die Form bleibt nur beim Verhältnis √2 erhalten.', zh: '长宽比 2 : 1 的长方形，把长边对半分开就变成两个正方形。只有长宽比为 √2 时形状才保持不变。', en: 'A 2 : 1 rectangle splits into two squares when its long side is halved. The shape is only kept for the ratio √2.' }
    }
  ],
  life: {
    de: `Die DIN-A-Reihe begegnet dir bei Heften, Briefpapier und Plakaten. Am Kopierer passt eine A4-Seite mit 141 % auf A3 und mit 71 % auf A5, ohne dass an einer Seite ein breiterer Rand übrig bleibt. Bei Papier mit 80 g/m² wiegt ein A4-Blatt 80 g : 16 = 5 g. In den USA ist dagegen das Format Letter üblich, das diese Halbierungsregel nicht erfüllt.

In der nächsten Lektion „Papier falten bis zum Mond: der Logarithmus“ geht es auch ums Falten: Dort fragst du, wie oft man verdoppeln muss, um eine bestimmte Größe zu erreichen.`,
    zh: `练习本、信纸和海报常用 DIN A 系列。在复印机上，A4 页面按 141% 正好放到 A3，按 71% 正好缩到 A5，不会留下宽窄不一的白边。每平方米 80 g 的纸，一张 A4 重 80 g ÷ 16 = 5 g。美国则常用 Letter 规格，它不满足这条对半分的规则。

下一课“把纸折到月球：对数”同样从折纸出发：那里要问的是，需要翻倍多少次才能达到某个大小。`,
    en: `You meet the DIN A series in exercise books, writing paper and posters. On a copier an A4 page fits A3 at 141 % and A5 at 71 %, without leaving an uneven margin. With paper of 80 g/m², one A4 sheet weighs 80 g ÷ 16 = 5 g. In the USA, by contrast, the Letter format is common, which does not follow this halving rule.

The next lesson, “Folding paper to the Moon: the logarithm”, is about folding too: there you ask how often you have to double to reach a certain size.`
  },
  quiz: [
    {
      q: { de: 'Wie viele A6-Blätter ergeben zusammen die Fläche eines A3-Blattes (ideales Format)?', zh: '多少张 A6 纸的总面积等于一张 A3 纸（理想规格）？', en: 'How many A6 sheets together have the area of one A3 sheet (ideal format)?' },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }],
      answer: 0,
      explain: { de: 'Von A3 zu A6 sind es drei Halbierungen: 2³ = 8.', zh: '从 A3 到 A6 对半分三次：2³ = 8。', en: 'From A3 to A6 there are three halvings: 2³ = 8.' }
    },
    {
      q: { de: 'Welche Fläche hat ein A2-Blatt (ideales Format)?', zh: 'A2 纸（理想规格）的面积是多少？', en: 'What is the area of an A2 sheet (ideal format)?' },
      options: [{ de: '2 500 cm²', zh: '2 500 cm²', en: '2,500 cm²' }, { de: '5 000 cm²', zh: '5 000 cm²', en: '5,000 cm²' }, { de: '1 250 cm²', zh: '1 250 cm²', en: '1,250 cm²' }],
      answer: 0,
      explain: { de: '1 m² = 10 000 cm². A2 ist 1/4 davon, also 2 500 cm².', zh: '1 m² = 10 000 cm²。A2 是它的 1/4，即 2 500 cm²。', en: '1 m² = 10,000 cm². A2 is 1/4 of that, so 2,500 cm².' }
    },
    {
      q: { de: 'Im Beweis wird angenommen: √2 = p : q, vollständig gekürzt. Wo liegt am Ende der Widerspruch?', zh: '证明中假设 √2 = p ÷ q 且分数已约到最简。最后的矛盾在哪里？', en: 'The proof assumes √2 = p ÷ q, fully reduced. What is the contradiction in the end?' },
      options: [{ de: 'p und q sind beide gerade, also doch kürzbar.', zh: 'p 和 q 都是偶数，还能约分。', en: 'p and q are both even, so the fraction can still be reduced.' }, { de: 'p und q sind beide ungerade.', zh: 'p 和 q 都是奇数。', en: 'p and q are both odd.' }, { de: 'q ist gleich null.', zh: 'q 等于零。', en: 'q is equal to zero.' }],
      answer: 0,
      explain: { de: 'Aus p² = 2 · q² folgt, dass p gerade ist, und danach, dass auch q gerade ist.', zh: '由 p² = 2 · q² 可知 p 是偶数，进而 q 也是偶数。', en: 'From p² = 2 · q² it follows that p is even, and then that q is even too.' }
    }
  ],
  ledger: [
    { v: 841, calc: () => Math.floor(1000 * Math.pow(2, -0.25) + 0.2), note: 'A0 short side (mm)' },
    { v: 1189, calc: () => Math.floor(1000 * Math.pow(2, 0.25) + 0.2), note: 'A0 long side (mm)' },
    { v: 594, calc: () => Math.floor(1000 * Math.pow(2, -0.75) + 0.2), note: 'A1 short side (mm)' },
    { v: 210, calc: () => Math.floor(1000 * Math.pow(2, -2.25) + 0.2), note: 'A4 short side (mm)' },
    { v: 297, calc: () => Math.floor(1000 * Math.pow(2, -1.75) + 0.2), note: 'A4 long side (mm)' },
    { v: 16, calc: () => 2 ** 4, note: 'A4 in A0' },
    { v: 8, calc: () => 2 ** 3, note: 'A4 in A1; A6 in A3' },
    { v: 2, calc: () => 2 ** 1, note: 'A4 in A3' },
    { v: 420, calc: () => Math.floor(1000 * Math.pow(2, -1.25) + 0.2), note: 'A3 long side (mm)' },
    { v: 1.414, calc: () => Math.round(297 / 210 * 1000) / 1000, note: 'ratio A4' },
    { v: 1.416, calc: () => Math.round(841 / 594 * 1000) / 1000, note: 'ratio A1' },
    { v: 1.419, calc: () => Math.round(210 / 148 * 1000) / 1000, note: 'ratio A5' },
    { v: 148.5, calc: () => 297 / 2, note: 'half of 297' },
    { v: 148, calc: () => Math.floor(297 / 2), note: 'A5 short side' },
    { v: 625, calc: () => 10000 / 16, note: 'ideal A4 area (cm²)' },
    { v: 21.0, calc: () => Math.round(Math.sqrt(625 / Math.SQRT2) * 10) / 10, note: 'A4 short side (cm)' },
    { v: 29.7, calc: () => Math.round(Math.sqrt(625 * Math.SQRT2) * 10) / 10, note: 'A4 long side (cm)' },
    { v: 0.841, calc: () => Math.round(Math.pow(2, -0.25) * 1000) / 1000, note: 'A0 short side (m)' },
    { v: 1.189, calc: () => Math.round(Math.pow(2, 0.25) * 1000) / 1000, note: 'A0 long side (m)' },
    { v: 141, calc: () => Math.round(Math.SQRT2 * 100), note: 'copier A4 to A3 (%)' },
    { v: 71, calc: () => Math.round(100 / Math.SQRT2), note: 'copier A4 to A5 (%)' },
    { v: 1.999396, calc: () => Math.round(1.414 * 1.414 * 1e6) / 1e6, note: '1.414 squared' },
    { v: 5, calc: () => 80 / 16, note: 'mass of an A4 sheet (g)' },
    { v: 1.33, calc: () => Math.round(20 / 15 * 100) / 100, note: 'ratio of halved 30 x 20 sheet' },
    { v: 1.5, calc: () => 30 / 20, note: 'ratio of 30 x 20 sheet' },
    { v: 15, calc: () => 30 / 2, note: 'half of 30 cm' },
    { v: 10000, calc: () => 100 * 100, note: '1 m² in cm²' },
    { v: 5000, calc: () => 10000 / 2, note: 'A1 area (cm², quiz option)' },
    { v: 1250, calc: () => 10000 / 8, note: 'A3 area (cm², quiz option)' },
    { v: 2500, calc: () => 10000 / 4, note: 'A2 area (cm²)' }
  ]
});
