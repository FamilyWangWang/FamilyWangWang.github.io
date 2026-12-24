/* G-C19 · Wissen: Die sparsamste Dose / 最省材料的罐子 / The most economical can */
Lab.deep({
  id: 'G-C19',
  lead: {
    de: 'Eine Dose mit festem [[volumen|Volumen]] kann lang und dünn oder flach und breit sein. Das Blech, das du dafür brauchst, ist aber nicht immer gleich viel. Am wenigsten brauchst du, wenn die Dose **so hoch wie breit** ist: h = d = 2 · r.',
    zh: '[[volumen|容积]]固定的罐子，可以做得又细又长，也可以做得又扁又宽。但所需的铁皮并不一样多。当罐子**高度和宽度相等**时用料最少：h = d = 2 · r。',
    en: 'A can with a fixed [[volumen]] can be long and thin or flat and wide. But it does not always need the same amount of tin. You need the least when the can is **as tall as it is wide**: h = d = 2 · r.'
  },
  seen: {
    de: `Im Labor stand zuerst eine Dose für 500 cm³ mit dem Radius r = 3 cm. Unter dem Bild konntest du ablesen: h ≈ 17,7 cm und O ≈ 389,9 cm². Das Diagramm trägt die [[oberflaeche|Oberfläche]] über dem Radius auf, der orange Punkt ist deine Dose.

Dann hast du geschätzt, welche Form am wenigsten Blech braucht. Danach durftest du mit dem Regler **Radius** selbst suchen, in Schritten von 0,5 cm. Für 500 cm³ sieht die Tabelle so aus:

<table><tr><th>r</th><th>h</th><th>O</th></tr><tr><td>2 cm</td><td>39,8 cm</td><td>525,1 cm²</td></tr><tr><td>4 cm</td><td>9,9 cm</td><td>350,5 cm²</td></tr><tr><td>4,5 cm</td><td>7,9 cm</td><td>349,5 cm²</td></tr><tr><td>5 cm</td><td>6,4 cm</td><td>357,1 cm²</td></tr><tr><td>8 cm</td><td>2,5 cm</td><td>527,1 cm²</td></tr></table>

Von 2 cm aus wird die Oberfläche erst kleiner und dann wieder größer. Die Kurve im Diagramm hat also ein Tal. Unter den Werten des Reglers liegt der tiefste Punkt bei r = 4,5 cm. Dort ist die Dose 9 cm breit und 7,9 cm hoch.

Danach sollte die Dose 1000 cm³ fassen. Jetzt gewann r = 5,5 cm mit O ≈ 553,7 cm². Die Nachbarn brauchen mehr: r = 5 cm ergibt 557,1 cm², r = 6 cm ergibt 559,5 cm². Die Höhe ist dabei 10,5 cm, der Durchmesser 11 cm.

Beide Male sind Höhe und Durchmesser beim Sieger fast gleich. Dass sie nicht genau gleich sind, liegt nur an den Schritten des Reglers.`,
    zh: `实验一开始是一个容积 500 cm³、半径 r = 3 cm 的罐子。图下方可以读出：h ≈ 17.7 cm，O ≈ 389.9 cm²。图表画的是[[oberflaeche]]随半径的变化，橙色的点就是你的罐子。

接着你猜了哪种形状用铁皮最少。然后用**半径**滑块自己找，每档 0.5 cm。对 500 cm³，表格是这样的：

<table><tr><th>r</th><th>h</th><th>O</th></tr><tr><td>2 cm</td><td>39.8 cm</td><td>525.1 cm²</td></tr><tr><td>4 cm</td><td>9.9 cm</td><td>350.5 cm²</td></tr><tr><td>4.5 cm</td><td>7.9 cm</td><td>349.5 cm²</td></tr><tr><td>5 cm</td><td>6.4 cm</td><td>357.1 cm²</td></tr><tr><td>8 cm</td><td>2.5 cm</td><td>527.1 cm²</td></tr></table>

从 2 cm 开始，表面积先变小，后来又变大。所以图表中的曲线有一个“谷底”。在滑块能取的值中，最低点在 r = 4.5 cm。这时罐子宽 9 cm，高 7.9 cm。

然后罐子要装 1000 cm³。这次胜出的是 r = 5.5 cm，O ≈ 553.7 cm²。相邻的值用料更多：r = 5 cm 时是 557.1 cm²，r = 6 cm 时是 559.5 cm²。这时高 10.5 cm，直径 11 cm。

两次胜出的罐子，高度和直径都几乎相等。没有完全相等，只是因为滑块是分档的。`,
    en: `The lab first showed a can for 500 cm³ with radius r = 3 cm. Below the picture you could read: h ≈ 17.7 cm and O ≈ 389.9 cm². The diagram plots the [[oberflaeche]] against the radius; the orange dot is your can.

Then you guessed which shape needs the least tin. After that you searched yourself with the **Radius** slider, in steps of 0.5 cm. For 500 cm³ the table looks like this:

<table><tr><th>r</th><th>h</th><th>O</th></tr><tr><td>2 cm</td><td>39.8 cm</td><td>525.1 cm²</td></tr><tr><td>4 cm</td><td>9.9 cm</td><td>350.5 cm²</td></tr><tr><td>4.5 cm</td><td>7.9 cm</td><td>349.5 cm²</td></tr><tr><td>5 cm</td><td>6.4 cm</td><td>357.1 cm²</td></tr><tr><td>8 cm</td><td>2.5 cm</td><td>527.1 cm²</td></tr></table>

Starting at 2 cm, the surface first gets smaller and then bigger again. So the curve in the diagram has a valley. Among the slider values the lowest point is at r = 4.5 cm. There the can is 9 cm wide and 7.9 cm tall.

Next the can had to hold 1000 cm³. Now r = 5.5 cm won with O ≈ 553.7 cm². The neighbours need more: r = 5 cm gives 557.1 cm², r = 6 cm gives 559.5 cm². The height is then 10.5 cm and the diameter 11 cm.

Both times the height and diameter of the winner are almost equal. They are not exactly equal only because of the slider steps.`
  },
  why: {
    de: `**Woraus die Oberfläche besteht.** Boden und Deckel sind zwei Kreise, zusammen 2 · π · r². Die [[mantelflaeche]] ist wie das Etikett einer Dose: Schneidest du es auf und rollst es ab, entsteht ein Rechteck. Seine eine Seite ist der Kreisumfang 2 · π · r, die andere die Höhe h.

**Die Höhe hängt am Radius.** Weil das Volumen fest ist, gilt h = V : (π · r²). Setzt du das beim Mantel ein, kürzt sich viel weg: 2 · π · r · h = 2 · V : r. Damit ist O = 2 · π · r² + 2 · V : r.

**Zwei Gegenspieler.** Machst du den Radius größer, wachsen Boden und Deckel, der Mantel aber schrumpft. Bei sehr kleinem r ist der Mantel riesig, bei sehr großem r sind es die Kreise. Dazwischen liegt das Tal.

**Warum genau bei h = d?** Teile die Oberfläche in **drei** Teile: die beiden Kreise zusammen (2 · π · r²) und zweimal den halben Mantel (V : r und V : r). Multiplizierst du die drei Teile, fällt r heraus: 2 · π · r² · (V : r) · (V : r) = 2 · π · V². Das Produkt ist also für jeden Radius gleich. Gesucht ist die kleinste **Summe** von drei Zahlen mit festem Produkt.

Für zwei Zahlen kennst du das: Von allen Rechtecken mit gleicher Fläche hat das Quadrat den kleinsten Umfang. Der Grund: a + b − 2 · √(a · b) = (√a − √b)², und das Quadrat einer Zahl ist nie negativ. Nimm nun drei positive Zahlen mit unserem Produkt. Sind zwei davon verschieden, ersetzt du beide durch √(a · b). Das Produkt bleibt, die Summe wird kleiner. Die kleinste Summe kann also nur dann vorliegen, wenn alle drei Zahlen **gleich** sind (dass es eine kleinste gibt, nehmen wir hier an).

Bei der Dose geht das wirklich. Gleich heißt: 2 · π · r² = V : r, also V = 2 · π · r³. Andererseits ist V = π · r² · h. Vergleichst du beides, folgt **h = 2 · r = d**. Die Zahl für V spielt dabei keine Rolle.`,
    zh: `**表面积由什么组成。** 底和盖是两个圆，合起来是 2 · π · r²。[[mantelflaeche]]就像罐头的标签纸：剪开、摊平，就是一个长方形。它的一条边是圆的周长 2 · π · r，另一条边是高 h。

**高度由半径决定。** 因为容积固定，h = V ÷ (π · r²)。代入侧面积，很多东西可以约掉：2 · π · r · h = 2 · V ÷ r。于是 O = 2 · π · r² + 2 · V ÷ r。

**两个对手。** 半径变大时，底和盖变大，侧面却变小。r 很小时侧面特别大，r 很大时两个圆特别大。中间就是“谷底”。

**为什么恰好是 h = d？** 把表面积分成**三**份：两个圆合起来（2 · π · r²），再加两个“半个侧面”（V ÷ r 和 V ÷ r）。把三份相乘，r 就消掉了：2 · π · r² · (V ÷ r) · (V ÷ r) = 2 · π · V²。所以不管半径多大，乘积都一样。问题变成：三个数乘积固定，**和**什么时候最小？

两个数的情形你见过：面积相同的长方形中，正方形周长最短。原因是：a + b − 2 · √(a · b) = (√a − √b)²，而一个数的平方不会是负数。现在任取三个正数，让它们的乘积和上面一样。如果其中两个不相等，就把这两个都换成 √(a · b)。乘积不变，和却变小了。所以只有当三个数**全都相等**时，和才可能最小（这里我们默认最小值存在）。

罐子确实能做到这一点。相等就是：2 · π · r² = V ÷ r，即 V = 2 · π · r³。另一方面 V = π · r² · h。两式一比，得到 **h = 2 · r = d**。V 具体是多少，在这里完全无关。`,
    en: `**What the surface is made of.** Bottom and lid are two circles, together 2 · π · r². The [[mantelflaeche]] is like the label of a can: cut it open and unroll it, and you get a rectangle. One side is the circumference 2 · π · r, the other the height h.

**The height depends on the radius.** Because the volume is fixed, h = V : (π · r²). Put this into the side area and a lot cancels: 2 · π · r · h = 2 · V : r. So O = 2 · π · r² + 2 · V : r.

**Two opponents.** If you make the radius bigger, bottom and lid grow, but the side shrinks. For very small r the side is huge, for very large r the circles are. In between lies the valley.

**Why exactly at h = d?** Split the surface into **three** parts: the two circles together (2 · π · r²) and twice half the side (V : r and V : r). If you multiply the three parts, r drops out: 2 · π · r² · (V : r) · (V : r) = 2 · π · V². So the product is the same for every radius. We want the smallest **sum** of three numbers with a fixed product.

You know this for two numbers: of all rectangles with the same area the square has the smallest perimeter. The reason: a + b − 2 · √(a · b) = (√a − √b)², and the square of a number is never negative. Now take any three positive numbers with our product. If two of them differ, replace both by √(a · b). The product stays, the sum gets smaller. So the smallest sum can only occur when all three numbers are **equal** (we assume here that a smallest sum exists).

The can really can do this. Equal means: 2 · π · r² = V : r, so V = 2 · π · r³. On the other hand V = π · r² · h. Comparing the two gives **h = 2 · r = d**. The value of V plays no part.`
  },
  formula: {
    intro: {
      de: 'Für den geschlossenen Zylinder brauchst du zwei Formeln: eine für den Inhalt und eine für das Blech.',
      zh: '对一个有底有盖的圆柱，需要两个公式：一个算容积，一个算铁皮。',
      en: 'For a closed cylinder you need two formulas: one for the content and one for the tin.'
    },
    eq: 'V = π · r² · h    O = 2 · π · r² + 2 · π · r · h',
    read: {
      de: 'V gleich Pi mal r Quadrat mal h. O gleich zwei Pi r Quadrat plus zwei Pi r mal h.',
      zh: 'V 等于 π 乘 r 的平方乘 h。O 等于两个 π 乘 r 的平方，加上两个 π 乘 r 再乘 h。',
      en: 'V equals pi times r squared times h. O equals two pi r squared plus two pi r times h.'
    },
    symbols: [
      ['V', { de: 'Volumen in cm³ (1000 cm³ = 1 Liter)', zh: '容积，单位 cm³（1000 cm³ = 1 升）', en: 'volume in cm³ (1000 cm³ = 1 litre)' }],
      ['O', { de: 'Oberfläche in cm²: Boden, Deckel und Mantel', zh: '表面积，单位 cm²：底、盖和侧面', en: 'surface area in cm²: bottom, lid and side' }],
      ['r', { de: 'Radius in cm; der Durchmesser ist d = 2 · r', zh: '半径，单位 cm；直径 d = 2 · r', en: 'radius in cm; the diameter is d = 2 · r' }],
      ['h', { de: 'Höhe in cm', zh: '高，单位 cm', en: 'height in cm' }]
    ],
    example: {
      de: `Für V = 500 cm³ und r = 4,5 cm: h = 500 : (π · 4,5²) ≈ 7,9 cm. Die Kreise haben zusammen 2 · π · 4,5² ≈ 127,2 cm², der Mantel 2 · 500 : 4,5 ≈ 222,2 cm². Zusammen (mit ungerundeten Werten): **O ≈ 349,5 cm²**.

Und das genaue Minimum? Aus V = 2 · π · r³ folgt r³ = 500 : (2 · π) ≈ 79,6, also r ≈ 4,30 cm und h = d ≈ 8,6 cm. Dann ist jeder der drei Teile etwa 116,2 cm² groß und O ≈ 348,7 cm².`,
      zh: `V = 500 cm³、r = 4.5 cm 时：h = 500 ÷ (π · 4.5²) ≈ 7.9 cm。两个圆合起来是 2 · π · 4.5² ≈ 127.2 cm²，侧面是 2 · 500 ÷ 4.5 ≈ 222.2 cm²。合计（用未舍入的值计算）**O ≈ 349.5 cm²**。

那么精确的最小值呢？由 V = 2 · π · r³ 得 r³ = 500 ÷ (2 · π) ≈ 79.6，所以 r ≈ 4.30 cm，h = d ≈ 8.6 cm。这时三份中每一份约 116.2 cm²，O ≈ 348.7 cm²。`,
      en: `For V = 500 cm³ and r = 4.5 cm: h = 500 : (π · 4.5²) ≈ 7.9 cm. The circles together have 2 · π · 4.5² ≈ 127.2 cm², the side 2 · 500 : 4.5 ≈ 222.2 cm². In total (using unrounded values): **O ≈ 349.5 cm²**.

And the exact minimum? From V = 2 · π · r³ we get r³ = 500 : (2 · π) ≈ 79.6, so r ≈ 4.30 cm and h = d ≈ 8.6 cm. Then each of the three parts is about 116.2 cm² and O ≈ 348.7 cm².`
    },
    deeper: {
      de: 'Werden Boden und Deckel aus Quadraten mit der Seite 2 · r gestanzt und zählt der Abfall mit, braucht man 8 · r² statt 2 · π · r². Dieselbe Drei-Teile-Idee mit 8 · r², V : r und V : r liefert 8 · r² = V : r. Daraus folgt h : d = 4 : π ≈ 1,27: Die sparsamste Dose ist dann höher als breit.',
      zh: '如果底和盖是从边长 2 · r 的正方形里冲压出来的，并且边角废料也要算钱，那么需要的是 8 · r²，而不是 2 · π · r²。对 8 · r²、V ÷ r、V ÷ r 用同样的“三份法”，得到 8 · r² = V ÷ r。由此 h : d = 4 : π ≈ 1.27：这时最省料的罐子是高大于宽的。',
      en: 'If bottom and lid are punched out of squares with side 2 · r and the waste counts too, you need 8 · r² instead of 2 · π · r². The same three-part idea with 8 · r², V : r and V : r gives 8 · r² = V : r. It follows that h : d = 4 : π ≈ 1.27: the most economical can is then taller than it is wide.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Gleiches Volumen bedeutet auch gleiche Oberfläche.“', zh: '“容积相同，表面积也就相同。”', en: '"The same volume means the same surface area."' },
      fix: {
        de: 'Nein. Für 500 cm³ braucht die Dose mit r = 2 cm etwa 525,1 cm² Blech, die mit r = 4,5 cm nur etwa 349,5 cm². Der Inhalt ist derselbe, die Form entscheidet über das Material.',
        zh: '不对。同样装 500 cm³，r = 2 cm 的罐子约需 525.1 cm² 铁皮，r = 4.5 cm 的只需约 349.5 cm²。装的一样多，用料多少由形状决定。',
        en: 'No. For 500 cm³ the can with r = 2 cm needs about 525.1 cm² of tin, the one with r = 4.5 cm only about 349.5 cm². The content is the same; the shape decides the material.'
      }
    },
    {
      claim: { de: '„Eine flache Dose spart Blech, weil ihr Mantel so niedrig ist.“', zh: '“扁罐子省铁皮，因为它的侧面很矮。”', en: '"A flat can saves tin because its side is so low."' },
      fix: {
        de: 'Der Mantel ist dann zwar klein, aber Boden und Deckel sind riesig. Bei r = 8 cm und 500 cm³ braucht die Dose etwa 527,1 cm². Du musst immer alle drei Flächen zusammenzählen.',
        zh: '这时侧面确实小，但底和盖非常大。500 cm³、r = 8 cm 的罐子约需 527.1 cm²。一定要把三块面积全部加起来。',
        en: 'The side is small then, but bottom and lid are huge. With r = 8 cm and 500 cm³ the can needs about 527.1 cm². You always have to add up all three areas.'
      }
    },
    {
      claim: { de: '„Das Minimum für 500 cm³ liegt genau bei r = 4,5 cm.“', zh: '“500 cm³ 的最小值恰好在 r = 4.5 cm。”', en: '"The minimum for 500 cm³ is exactly at r = 4.5 cm."' },
      fix: {
        de: 'r = 4,5 cm ist nur der beste Wert, den der Regler anbietet. Das genaue Minimum liegt bei r ≈ 4,30 cm mit O ≈ 348,7 cm². In der Nähe des Tals ändert sich die Oberfläche kaum.',
        zh: 'r = 4.5 cm 只是滑块能取的值里最好的。精确的最小值在 r ≈ 4.30 cm，O ≈ 348.7 cm²。在谷底附近，表面积几乎不变。',
        en: 'r = 4.5 cm is only the best value the slider offers. The exact minimum is at r ≈ 4.30 cm with O ≈ 348.7 cm². Near the bottom of the valley the surface hardly changes.'
      }
    },
    {
      claim: { de: '„Sparsam ist die Dose, wenn die Höhe gleich dem Radius ist.“', zh: '“高度等于半径时罐子最省料。”', en: '"The can is economical when the height equals the radius."' },
      fix: {
        de: 'Für die geschlossene Dose muss die Höhe gleich dem **Durchmesser** sein, also doppelt so groß wie der Radius. Von der Seite sieht sie dann aus wie ein Quadrat.',
        zh: '对有底有盖的罐子，高度应等于**直径**，也就是半径的两倍。这时从侧面看它是一个正方形。',
        en: 'For a closed can the height must equal the **diameter**, twice the radius. Seen from the side it then looks like a square.'
      }
    }
  ],
  life: {
    de: `**Im Supermarkt:** Vergleiche die Dosen im Regal. Eine Thunfischdose ist deutlich flacher als breit, eine Getränkedose viel höher als breit. Beide haben also nicht die Form mit dem wenigsten Material. Beim Herstellen und Benutzen zählt eben mehr: Die Getränkedose soll gut in der Hand liegen, und gestanzte Kreise hinterlassen Abfall.

**Noch sparsamer:** Eine [[kugel]] bräuchte für 500 cm³ nur etwa 304,6 cm², weniger als jede Dose. Aber Kugeln rollen weg und lassen sich schlecht stapeln.

**Wie es weitergeht:** Auch bei der nächsten Frage, „Wie lang ist die Papierrolle?“, helfen dir Kreise: Aus der Ringfläche am Ende der Rolle und der Papierdicke kannst du die Länge des Papiers berechnen.`,
    zh: `**在超市里：** 比较一下货架上的罐头。金枪鱼罐头明显扁，高小于宽；饮料罐则高远大于宽。它们都不是用料最少的形状。生产和使用时还要考虑别的：饮料罐要好握，冲压圆片还会留下废料。

**还能更省：** 装 500 cm³ 的[[kugel]]只需约 304.6 cm²，比任何罐子都少。可是球会滚走，也不好堆放。

**接下来：** 下一个问题“一卷纸有多长？”里，圆同样帮得上忙：由纸卷端面的圆环面积和纸的厚度，就能算出纸的长度。`,
    en: `**In the supermarket:** compare the cans on the shelf. A tuna can is clearly flatter than it is wide, a drink can much taller than wide. So neither has the shape with the least material. Making and using them involves more: a drink can should sit well in your hand, and punched-out circles leave waste.

**Even more economical:** a [[kugel]] would need only about 304.6 cm² for 500 cm³, less than any can. But balls roll away and are hard to stack.

**What comes next:** circles help with the next question too, "How long is the paper roll?": from the ring-shaped end of the roll and the paper thickness you can calculate the length of the paper.`
  },
  quiz: [
    {
      q: { de: 'Drei geschlossene Dosen haben dasselbe Volumen und überall gleich dickes Blech. Welche braucht am wenigsten Blech?', zh: '三个有底有盖的罐子容积相同，铁皮各处一样厚。哪个用铁皮最少？', en: 'Three closed cans have the same volume and tin of the same thickness everywhere. Which needs the least tin?' },
      options: [
        { de: 'die mit h = 2 · r', zh: 'h = 2 · r 的那个', en: 'the one with h = 2 · r' },
        { de: 'die mit h = r', zh: 'h = r 的那个', en: 'the one with h = r' },
        { de: 'die mit h = 10 · r', zh: 'h = 10 · r 的那个', en: 'the one with h = 10 · r' }
      ],
      answer: 0,
      explain: { de: 'Das Minimum liegt bei h = d = 2 · r. Jede andere Form mit demselben Volumen braucht mehr.', zh: '最小值在 h = d = 2 · r。容积相同的其他形状都用料更多。', en: 'The minimum is at h = d = 2 · r. Every other shape with the same volume needs more.' }
    },
    {
      q: { de: 'Der Radius wird verdoppelt, das Volumen bleibt gleich. Was passiert mit der Höhe?', zh: '半径加倍，容积不变。高度怎样变化？', en: 'The radius is doubled, the volume stays the same. What happens to the height?' },
      options: [
        { de: 'Sie wird ein Viertel so groß.', zh: '变为原来的四分之一。', en: 'It becomes a quarter as large.' },
        { de: 'Sie wird halb so groß.', zh: '变为原来的一半。', en: 'It becomes half as large.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'h = V : (π · r²). Der Radius steht im Quadrat: Doppelter Radius gibt vierfache Grundfläche, also reicht ein Viertel der Höhe.', zh: 'h = V ÷ (π · r²)。半径是平方：半径加倍，底面积变为四倍，高度只需四分之一。', en: 'h = V : (π · r²). The radius is squared: double the radius gives four times the base area, so a quarter of the height is enough.' }
    },
    {
      q: { de: 'Eine geschlossene Dose hat r = 3 cm und h = 10 cm. Wie groß ist ihre Oberfläche?', zh: '一个有底有盖的罐子 r = 3 cm，h = 10 cm。它的表面积是多少？', en: 'A closed can has r = 3 cm and h = 10 cm. What is its surface area?' },
      options: [
        { de: 'etwa 245,0 cm²', zh: '约 245.0 cm²', en: 'about 245.0 cm²' },
        { de: 'etwa 188,5 cm²', zh: '约 188.5 cm²', en: 'about 188.5 cm²' },
        { de: 'etwa 216,8 cm²', zh: '约 216.8 cm²', en: 'about 216.8 cm²' }
      ],
      answer: 0,
      explain: { de: 'O = 2 · π · 9 cm² + 2 · π · 3 · 10 cm² ≈ 56,5 cm² + 188,5 cm² ≈ 245,0 cm². 188,5 cm² ist nur der Mantel, bei 216,8 cm² fehlt ein Kreis.', zh: 'O = 2 · π · 9 cm² + 2 · π · 3 · 10 cm² ≈ 56.5 cm² + 188.5 cm² ≈ 245.0 cm²。188.5 cm² 只是侧面积，216.8 cm² 少算了一个圆。', en: 'O = 2 · π · 9 cm² + 2 · π · 3 · 10 cm² ≈ 56.5 cm² + 188.5 cm² ≈ 245.0 cm². 188.5 cm² is only the side, 216.8 cm² is missing one circle.' }
    }
  ],
  ledger: [
    { v: 17.7, calc: () => 500 / (Math.PI * 9), note: 'h, V=500 r=3' },
    { v: 389.9, calc: () => 2 * Math.PI * 9 + 1000 / 3, note: 'O, V=500 r=3' },
    { v: 39.8, calc: () => 500 / (Math.PI * 4), note: 'h r=2' },
    { v: 525.1, calc: () => 2 * Math.PI * 4 + 500, note: 'O r=2' },
    { v: 9.9, calc: () => 500 / (Math.PI * 16), note: 'h r=4' },
    { v: 350.5, calc: () => 2 * Math.PI * 16 + 250, note: 'O r=4' },
    { v: 7.9, calc: () => 500 / (Math.PI * 20.25), note: 'h r=4.5' },
    { v: 349.5, calc: () => 2 * Math.PI * 20.25 + 1000 / 4.5, note: 'O r=4.5' },
    { v: 6.4, calc: () => 500 / (Math.PI * 25), note: 'h r=5' },
    { v: 357.1, calc: () => 2 * Math.PI * 25 + 200, note: 'O r=5' },
    { v: 2.5, calc: () => 500 / (Math.PI * 64), note: 'h r=8' },
    { v: 527.1, calc: () => 2 * Math.PI * 64 + 125, note: 'O r=8' },
    { v: 553.7, calc: () => 2 * Math.PI * 30.25 + 2000 / 5.5, note: 'O V=1000 r=5.5' },
    { v: 557.1, calc: () => 2 * Math.PI * 25 + 400, note: 'O V=1000 r=5' },
    { v: 559.5, calc: () => 2 * Math.PI * 36 + 2000 / 6, note: 'O V=1000 r=6' },
    { v: 10.5, calc: () => 1000 / (Math.PI * 30.25), note: 'h V=1000 r=5.5' },
    { v: 127.2, calc: () => 2 * Math.PI * 20.25, note: 'two circles r=4.5' },
    { v: 222.2, calc: () => 1000 / 4.5, note: 'side r=4.5' },
    { v: 79.6, calc: () => 500 / (2 * Math.PI), note: 'r cubed at optimum' },
    { v: 4.3, calc: () => Math.cbrt(500 / (2 * Math.PI)), note: 'optimal r' },
    { v: 8.6, calc: () => 2 * Math.cbrt(500 / (2 * Math.PI)), note: 'optimal h = d' },
    { v: 116.2, calc: () => 500 / Math.cbrt(500 / (2 * Math.PI)), note: 'each of three parts' },
    { v: 348.7, calc: () => 3 * 500 / Math.cbrt(500 / (2 * Math.PI)), note: 'minimal O' },
    { v: 304.6, calc: () => 4 * Math.PI * Math.cbrt(1500 / (4 * Math.PI)) ** 2, note: 'sphere surface for 500 cm³' },
    { v: 1.27, calc: () => 4 / Math.PI, note: 'h/d with square waste' },
    { v: 245.0, calc: () => 78 * Math.PI, note: 'quiz O r=3 h=10' },
    { v: 188.5, calc: () => 60 * Math.PI, note: 'quiz side' },
    { v: 216.8, calc: () => 69 * Math.PI, note: 'quiz one circle missing' },
    { v: 56.5, calc: () => 18 * Math.PI, note: 'quiz two circles' }
  ]
});
