/* A-D27 · Wissen: Die Produktregel: das wachsende Rechteck */
Lab.deep({
  id: 'A-D27',
  lead: {
    de: 'Wachsen Breite und Höhe eines Rechtecks gleichzeitig, kommen zwei Streifen dazu. Daraus folgt die [[produktregel]]: (u · v)′ = u′ · v + u · v′.',
    zh: '长方形的宽和高同时增长时，会多出两条长条。由此得到[[produktregel]]：(u · v)′ = u′ · v + u · v′。',
    en: 'If the width and height of a rectangle grow at the same time, two strips are added. This gives the [[produktregel]]: (u · v)′ = u′ · v + u · v′.'
  },
  seen: {
    de: 'Die Leuchttafel hatte die Breite u(t) = 1 + t und die Höhe v(t) = 1 + t²/4. Mit dem Regler **Zeit t** wurde sie größer, die **Zeitspanne h** bestimmte, wie weit du vorausschaust.\n\nBei t = 2 war sie 3 m breit und 2 m hoch. Du solltest vorhersagen, wie schnell die Fläche wächst, und hast dann h verkleinert:\n\n<table><tr><th>h</th><th>Δu · v</th><th>u · Δv</th><th>Δu · Δv</th><th>ΔA / h</th></tr><tr><td>1</td><td>2</td><td>3,75</td><td>1,25</td><td>7</td></tr><tr><td>0,1</td><td>0,2</td><td>0,3075</td><td>0,01025</td><td>5,178</td></tr><tr><td>0,01</td><td>0,02</td><td>0,03008</td><td>0,0001</td><td>5,018</td></tr></table>\n\nDie Werte in der letzten Spalte gehen gegen 5. Davon stammen 2 vom rechten und 3 vom oberen Streifen.\n\nDanach hast du zwei andere Zeitpunkte verglichen. Beim Start wächst die Höhe noch gar nicht, fast alles kommt vom rechten Streifen. Bei t = 3 ist es umgekehrt: 3,25 von rechts, 6 von oben, zusammen 9,25.',
    zh: '发光屏的宽是 u(t) = 1 + t，高是 v(t) = 1 + t²/4。用**时间 t** 滑块让它变大，**时间间隔 h** 决定你往前看多远。\n\nt = 2 时它宽 3 m，高 2 m。你先预测面积增长多快，然后把 h 变小：\n\n<table><tr><th>h</th><th>Δu · v</th><th>u · Δv</th><th>Δu · Δv</th><th>ΔA / h</th></tr><tr><td>1</td><td>2</td><td>3.75</td><td>1.25</td><td>7</td></tr><tr><td>0.1</td><td>0.2</td><td>0.3075</td><td>0.01025</td><td>5.178</td></tr><tr><td>0.01</td><td>0.02</td><td>0.03008</td><td>0.0001</td><td>5.018</td></tr></table>\n\n最后一列趋近于 5，其中 2 来自右边的长条，3 来自上边的长条。\n\n接着你比较了另外两个时刻。开始时高度还没有增长，几乎全部来自右边。t = 3 时正好相反：右边 3.25，上边 6，合起来 9.25。',
    en: 'The panel had the width u(t) = 1 + t and the height v(t) = 1 + t²/4. With the slider **Time t** it grew, and the **Time span h** decided how far you looked ahead.\n\nAt t = 2 it was 3 m wide and 2 m high. You were asked to predict how fast the area grows, and then you made h smaller:\n\n<table><tr><th>h</th><th>Δu · v</th><th>u · Δv</th><th>Δu · Δv</th><th>ΔA / h</th></tr><tr><td>1</td><td>2</td><td>3.75</td><td>1.25</td><td>7</td></tr><tr><td>0.1</td><td>0.2</td><td>0.3075</td><td>0.01025</td><td>5.178</td></tr><tr><td>0.01</td><td>0.02</td><td>0.03008</td><td>0.0001</td><td>5.018</td></tr></table>\n\nThe values in the last column tend to 5. Of this, 2 comes from the strip on the right and 3 from the upper strip.\n\nAfter that you compared two other moments. At the start the height does not grow yet, almost everything comes from the right. At t = 3 it is the other way round: 3.25 from the right, 6 from the top, together 9.25.'
  },
  why: {
    de: '**Der Zuwachs besteht aus drei Teilen.** Aus u wird u + Δu, aus v wird v + Δv. Das neue Rechteck hat den Inhalt (u + Δu) · (v + Δv). Ausmultipliziert sind das vier Stücke: das alte Rechteck u · v, der rechte Streifen Δu · v, der obere Streifen u · Δv und die Ecke Δu · Δv.\n\n**Jetzt wird durch h geteilt.** Beim rechten Streifen steht dann (Δu / h) · v. Für h → 0 wird daraus u′ · v. Beim oberen Streifen entsteht genauso u · v′. Bei der Ecke steht (Δu / h) · Δv. Der erste Faktor geht gegen u′, der zweite aber gegen 0, denn in immer kürzerer Zeit ändert sich v immer weniger. Also bleibt von der Ecke nichts übrig.\n\n**Warum ist u′ · v′ falsch?** Bei t = 2 wäre das 1 · 1 = 1. Die Rechnung vergisst, wie groß das Rechteck schon ist. An einem breiten Rechteck ist auch ein dünner Streifen lang. Deshalb müssen u und v selbst in der Formel vorkommen. Auch die Einheit zeigt es: u′ · v′ hätte m²/s², gesucht sind aber m²/s.\n\n**Ein Vergleich:** Ein Laden verkauft täglich u Brötchen zum Preis v. Steigt die Zahl der Brötchen, bringt jedes zusätzliche den alten Preis. Steigt der Preis, bringt jedes alte Brötchen etwas mehr. Die Einnahme ändert sich aus beiden Gründen, und die beiden Beträge werden addiert.\n\nIst ein Faktor konstant, zum Beispiel v = 5, dann ist v′ = 0. Der zweite Teil fällt weg, und übrig bleibt (5u)′ = 5u′. Die Faktorregel ist also ein Sonderfall.\n\n**Wer trägt mehr bei?** Das hängt nicht nur davon ab, welche Seite schneller wächst, sondern auch davon, wie lang die andere ist. Bei t = 2 wachsen beide Seiten gleich schnell, mit 1 m/s. Trotzdem bringt das Wachsen nach oben mehr, 3 statt 2. Denn der obere Streifen liegt auf der ganzen Breite von 3 m, der rechte ist nur 2 m hoch.\n\n**Und wenn eine Seite schrumpft?** Dann ist ihre Ableitung negativ, und ein Streifen wird weggenommen. Die Regel gilt unverändert. Ob das Rechteck insgesamt größer oder kleiner wird, entscheidet die Summe der beiden Teile.\n\n**Einheiten als Kontrolle:** u · v ist eine Fläche in m². Die Ableitung nach der Zeit muss m² pro Sekunde haben. u′ · v ist (m/s) · m, das passt. u · v′ ist m · (m/s), das passt auch. Solche Kontrollen kosten wenig Zeit und fangen viele Fehler ab.\n\nZum Üben lohnt sich ein kleines Schema: Schreibe u, u′, v und v′ in ein Vierfeld und multipliziere über Kreuz.',
    zh: '**增加量由三部分组成。** u 变成 u + Δu，v 变成 v + Δv。新长方形的面积是 (u + Δu) · (v + Δv)。展开后有四块：原来的长方形 u · v，右边的长条 Δu · v，上边的长条 u · Δv，还有小角 Δu · Δv。\n\n**现在除以 h。** 右边的长条变成 (Δu / h) · v，当 h → 0 时就是 u′ · v。上边的长条同样得到 u · v′。小角变成 (Δu / h) · Δv。第一个因子趋于 u′，第二个却趋于 0，因为时间越短，v 的变化越小。所以小角什么也没留下。\n\n**为什么 u′ · v′ 是错的？** t = 2 时它是 1 · 1 = 1。这样算忘了长方形本身已经有多大。长方形很宽时，很薄的一条也很长。所以公式里必须出现 u 和 v 本身。单位也能说明问题：u′ · v′ 的单位是 m²/s²，而我们要的是 m²/s。\n\n**打个比方：** 一家店每天以价格 v 卖出 u 个面包。如果数量增加，每多卖一个就多收入一份原价。如果价格上涨，原来的每个面包都多赚一点。收入因为两个原因而变化，两部分要相加。\n\n如果一个因子是常数，比如 v = 5，那么 v′ = 0，第二部分消失，剩下 (5u)′ = 5u′。所以常数因子法则是它的特例。\n\n**哪一部分贡献更大？** 这不仅取决于哪条边增长得快，还取决于另一条边有多长。t = 2 时两条边增长得一样快，都是 1 m/s。可是向上增长带来的面积更多，是 3 而不是 2。因为上边的长条铺在整个 3 m 的宽度上，右边的长条只有 2 m 高。\n\n**如果有一条边在缩短呢？** 那么它的导数是负的，相当于去掉一条。法则照样成立。长方形总的来说变大还是变小，由两部分之和决定。\n\n**用单位检查：** u · v 是面积，单位 m²。对时间求导后，单位必须是 m² 每秒。u′ · v 的单位是 (m/s) · m，对了；u · v′ 的单位是 m · (m/s)，也对。这样检查花不了多少时间，却能发现很多错误。\n\n练习时可以用一个小格式：把 u、u′、v、v′ 写成两行两列，然后交叉相乘。',
    en: '**The growth consists of three parts.** u becomes u + Δu, v becomes v + Δv. The new rectangle has the area (u + Δu) · (v + Δv). Multiplied out these are four pieces: the old rectangle u · v, the strip on the right Δu · v, the upper strip u · Δv and the corner Δu · Δv.\n\n**Now divide by h.** The strip on the right gives (Δu / h) · v. As h → 0 this becomes u′ · v. In the same way the upper strip gives u · v′. The corner gives (Δu / h) · Δv. The first factor tends to u′, but the second tends to 0, because in a shorter and shorter time v changes less and less. So nothing is left of the corner.\n\n**Why is u′ · v′ wrong?** At t = 2 this would be 1 · 1 = 1. The calculation forgets how large the rectangle already is. On a wide rectangle even a thin strip is long. That is why u and v themselves must appear in the formula. The unit shows it too: u′ · v′ would have m²/s², but we are looking for m²/s.\n\n**A comparison:** a shop sells u rolls a day at the price v. If the number of rolls goes up, each extra one brings in the old price. If the price goes up, each old roll brings in a little more. The income changes for both reasons, and the two amounts are added.\n\nIf one factor is constant, for example v = 5, then v′ = 0. The second part drops out and (5u)′ = 5u′ remains. So the constant factor rule is a special case.\n\n**Which part contributes more?** That depends not only on which side grows faster but also on how long the other one is. At t = 2 both sides grow equally fast, at 1 m/s. Still, growing upwards adds more, 3 instead of 2. The upper strip lies along the whole width of 3 m, while the strip on the right is only 2 m high.\n\n**And if one side shrinks?** Then its derivative is negative and a strip is taken away. The rule holds unchanged. Whether the rectangle gets larger or smaller overall is decided by the sum of the two parts.\n\n**Units as a check:** u · v is an area in m². The derivative with respect to time must have m² per second. u′ · v is (m/s) · m, which fits. u · v′ is m · (m/s), which fits too. Such checks take little time and catch many mistakes.\n\nA small scheme is useful for practice: write u, u′, v and v′ in a two-by-two box and multiply crosswise.'
  },
  formula: {
    intro: {
      de: 'Zuerst den Zuwachs aufschreiben, dann durch h teilen und h gegen 0 gehen lassen.',
      zh: '先写出增加量，再除以 h，并让 h 趋于 0。',
      en: 'First write down the growth, then divide by h and let h tend to 0.'
    },
    eq: 'ΔA / h = (Δu / h) · v + u · (Δv / h) + (Δu / h) · Δv    (u · v)′ = u′ · v + u · v′',
    read: {
      de: 'Die Ableitung von u mal v ist u Strich mal v plus u mal v Strich.',
      zh: 'u 乘 v 的导数，等于 u′ 乘 v 加上 u 乘 v′。',
      en: 'The derivative of u times v is u prime times v plus u times v prime.'
    },
    symbols: [
      ['u, v', { de: 'die beiden Faktoren, hier Breite und Höhe', zh: '两个因子，这里是宽和高', en: 'the two factors, here width and height' }],
      ['Δu, Δv', { de: 'ihre Zuwächse in der Zeitspanne h', zh: '它们在时间间隔 h 内的增量', en: 'their increases during the time span h' }],
      ['u′, v′', { de: 'ihre Ableitungen, hier in m/s', zh: '它们的导数，这里的单位是 m/s', en: 'their derivatives, here in m/s' }]
    ],
    example: {
      de: 'Leuchttafel bei t = 3:\n\n1. Faktoren: u = 1 + 3 = 4 und v = 1 + 9/4 = 3,25.\n\n2. Ableitungen: u′ = 1 und v′ = t/2 = 1,5.\n\n3. Einsetzen: A′ = u′ · v + u · v′ = 1 · 3,25 + 4 · 1,5.\n\n4. Ergebnis: 3,25 + 6 = **9,25** m² pro Sekunde.\n\n5. Probe ohne Produktregel: A′(t) = 1 + t/2 + 3t²/4, also 1 + 1,5 + 6,75 = 9,25. ✓',
      zh: '发光屏在 t = 3 时：\n\n1. 两个因子：u = 1 + 3 = 4，v = 1 + 9/4 = 3.25。\n\n2. 导数：u′ = 1，v′ = t/2 = 1.5。\n\n3. 代入：A′ = u′ · v + u · v′ = 1 · 3.25 + 4 · 1.5。\n\n4. 结果：3.25 + 6 = **9.25** m² 每秒。\n\n5. 不用乘积法则验证：A′(t) = 1 + t/2 + 3t²/4，即 1 + 1.5 + 6.75 = 9.25。✓',
      en: 'The panel at t = 3:\n\n1. Factors: u = 1 + 3 = 4 and v = 1 + 9/4 = 3.25.\n\n2. Derivatives: u′ = 1 and v′ = t/2 = 1.5.\n\n3. Substitute: A′ = u′ · v + u · v′ = 1 · 3.25 + 4 · 1.5.\n\n4. Result: 3.25 + 6 = **9.25** m² per second.\n\n5. Check without the product rule: A′(t) = 1 + t/2 + 3t²/4, so 1 + 1.5 + 6.75 = 9.25. ✓'
    },
    deeper: {
      de: 'Auch für drei Faktoren gibt es ein Bild: einen Quader mit den Kanten u, v und w, der an drei Flächen wächst. Jede Platte gehört zu einem Faktor: (u · v · w)′ = u′ · v · w + u · v′ · w + u · v · w′. Sind alle drei Kanten gleich x, steht da dreimal 1 · x · x, also 3x². So steckt die Potenzregel in der Produktregel.\n\nAus der Produktregel folgt außerdem die Regel für Brüche: (u / v)′ = (u′ · v − u · v′) / v², solange v nicht null ist. Man bekommt sie, wenn man u = (u / v) · v ableitet und nach (u / v)′ auflöst.',
      zh: '三个因子也有图像：一个棱长为 u、v、w 的长方体，在三个面上长大。每块薄板对应一个因子：(u · v · w)′ = u′ · v · w + u · v′ · w + u · v · w′。如果三条棱都等于 x，就得到三个 1 · x · x，也就是 3x²。所以幂函数求导法则就藏在乘积法则里。\n\n由乘积法则还能得到分式的法则：(u / v)′ = (u′ · v − u · v′) / v²，只要 v 不为零。对 u = (u / v) · v 求导，再解出 (u / v)′ 就能得到它。',
      en: 'There is a picture for three factors too: a cuboid with the edges u, v and w that grows on three faces. Each plate belongs to one factor: (u · v · w)′ = u′ · v · w + u · v′ · w + u · v · w′. If all three edges equal x, you get 1 · x · x three times, so 3x². The power rule is hidden in the product rule.\n\nThe product rule also gives the rule for fractions: (u / v)′ = (u′ · v − u · v′) / v², as long as v is not zero. You get it by differentiating u = (u / v) · v and solving for (u / v)′.'
    }
  },
  mistakes: [
    {
      claim: { de: '„(u · v)′ = u′ · v′.“', zh: '“(u · v)′ = u′ · v′。”', en: '"(u · v)′ = u′ · v′."' },
      fix: {
        de: 'Teste es mit x · x. Richtig ist (x²)′ = 2x, die falsche Regel gäbe 1 · 1 = 1.',
        zh: '用 x · x 检验。正确的是 (x²)′ = 2x，错误的法则会给出 1 · 1 = 1。',
        en: 'Test it with x · x. Correct is (x²)′ = 2x, the wrong rule would give 1 · 1 = 1.'
      }
    },
    {
      claim: {
        de: '„Man leitet nur den ersten Faktor ab und lässt den zweiten stehen.“',
        zh: '“只对第一个因子求导，第二个不动。”',
        en: '"You differentiate only the first factor and leave the second."'
      },
      fix: {
        de: 'Das ist nur der rechte Streifen. Der obere fehlt dann. Jeder Faktor kommt einmal beim Ableiten dran.',
        zh: '那只是右边的长条，上边的长条就漏掉了。每个因子都要轮到一次求导。',
        en: 'That is only the strip on the right. The upper one is then missing. Each factor takes its turn at being differentiated.'
      }
    },
    {
      claim: { de: '„Bei einem Produkt braucht man immer die Produktregel.“', zh: '“只要是乘积就必须用乘积法则。”', en: '"For a product you always need the product rule."' },
      fix: {
        de: 'Bei 5 · x² genügt der feste Faktor: 10x. Auch x · x² schreibt man besser gleich als x³.',
        zh: '对 5 · x²，用常数因子就够了：10x。x · x² 也最好直接写成 x³。',
        en: 'For 5 · x² the constant factor is enough: 10x. And x · x² is better written as x³ straight away.'
      }
    },
    {
      claim: {
        de: '„Die Ecke lässt man weg, weil sie klein ist. Also ist die Regel nur ungefähr richtig.“',
        zh: '“因为小角很小就把它去掉，所以这个法则只是近似的。”',
        en: '"The corner is left out because it is small. So the rule is only roughly right."'
      },
      fix: {
        de: 'Die Regel ist genau. Für ein festes h ist die Ecke da, im Grenzwert ist ihr Beitrag aber exakt 0.',
        zh: '法则是精确的。对固定的 h，小角存在；但取极限后，它的贡献恰好是 0。',
        en: 'The rule is exact. For a fixed h the corner is there, but in the limit its contribution is exactly 0.'
      }
    }
  ],
  life: {
    de: 'Produkte, bei denen sich beide Faktoren ändern, gibt es überall: Umsatz gleich Preis mal Menge und elektrische Leistung gleich Spannung mal Strom.\n\nFür kleine Änderungen liefert die Regel eine praktische Faustformel: Prozente addieren sich ungefähr. Wird ein Foto 2 % breiter und 3 % höher, wächst seine Fläche um etwa 5 %. Genau sind es 5,06 %. Die fehlenden 0,06 % sind die kleine Ecke.\n\nIn der nächsten Lektion, **Die Kettenregel: Zahnräder**, geht es nicht um Produkte, sondern um Funktionen, die nacheinander wirken.',
    zh: '两个因子都在变化的乘积随处可见：营业额等于价格乘以数量，电功率等于电压乘以电流。\n\n对于很小的变化，这个法则给出一条实用的经验：百分数大约可以相加。一张照片宽增加 2 %，高增加 3 %，面积大约增加 5 %。精确值是 5.06 %，多出的 0.06 % 就是那个小角。\n\n下一课**链式法则：齿轮**研究的不是乘积，而是先后作用的函数。',
    en: 'Products in which both factors change are everywhere: revenue equals price times quantity, electric power equals voltage times current.\n\nFor small changes the rule gives a handy rule of thumb: percentages roughly add up. If a photo gets 2 % wider and 3 % higher, its area grows by about 5 %. The exact value is 5.06 %. The missing 0.06 % are the little corner.\n\nThe next lesson, **The chain rule: gears**, is not about products but about functions that act one after the other.'
  },
  quiz: [
    {
      q: { de: 'f(x) = x · eˣ, dabei ist (eˣ)′ = eˣ. Was ist f′(x)?', zh: 'f(x) = x · eˣ，其中 (eˣ)′ = eˣ。f′(x) 是什么？', en: 'f(x) = x · eˣ, where (eˣ)′ = eˣ. What is f′(x)?' },
      options: [{ de: 'eˣ + x · eˣ', zh: 'eˣ + x · eˣ', en: 'eˣ + x · eˣ' }, { de: 'eˣ', zh: 'eˣ', en: 'eˣ' }, { de: 'x · eˣ', zh: 'x · eˣ', en: 'x · eˣ' }],
      answer: 0,
      explain: {
        de: 'u = x, u′ = 1, v = v′ = eˣ. Also 1 · eˣ + x · eˣ.',
        zh: 'u = x，u′ = 1，v = v′ = eˣ。所以是 1 · eˣ + x · eˣ。',
        en: 'u = x, u′ = 1, v = v′ = eˣ. So 1 · eˣ + x · eˣ.'
      }
    },
    {
      q: {
        de: 'Zu einem Zeitpunkt ist u = 6, v = 5, u′ = 2 und v′ = −3. Was macht das Produkt u · v?',
        zh: '某一时刻 u = 6，v = 5，u′ = 2，v′ = −3。乘积 u · v 怎样变化？',
        en: 'At one moment u = 6, v = 5, u′ = 2 and v′ = −3. What does the product u · v do?'
      },
      options: [
        { de: 'Es nimmt ab.', zh: '在减小。', en: 'It decreases.' },
        { de: 'Es nimmt zu.', zh: '在增大。', en: 'It increases.' },
        { de: 'Es bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: {
        de: '2 · 5 + 6 · (−3) = 10 − 18 = −8. Der Verlust oben ist größer als der Gewinn rechts.',
        zh: '2 · 5 + 6 · (−3) = 10 − 18 = −8。上边减少的比右边增加的多。',
        en: '2 · 5 + 6 · (−3) = 10 − 18 = −8. The loss at the top is larger than the gain on the right.'
      }
    },
    {
      q: {
        de: 'Die Länge einer Wiese nimmt um 1 % zu, die Breite auch um 1 %. Um wie viel Prozent wächst die Fläche ungefähr?',
        zh: '一块草地的长增加 1 %，宽也增加 1 %。面积大约增加百分之几？',
        en: 'The length of a meadow grows by 1 %, and so does its width. By roughly how many percent does the area grow?'
      },
      options: [{ de: '2 %', zh: '2 %', en: '2 %' }, { de: '1 %', zh: '1 %', en: '1 %' }, { de: '0,01 %', zh: '0.01 %', en: '0.01 %' }],
      answer: 0,
      explain: { de: 'Zwei Streifen mit je 1 %, die Ecke macht nur 0,01 % aus.', zh: '两条长条各 1 %，小角只占 0.01 %。', en: 'Two strips of 1 % each; the corner makes only 0.01 %.' }
    }
  ],
  ledger: [
    { v: 3.75, calc: () => 3 * (3.25 - 2), note: 'u dv h=1' },
    { v: 1.25, calc: () => 1 * 1.25, note: 'corner' },
    { v: 7, calc: () => 4 * 3.25 - 6, note: 'dA' },
    { v: 0.2, calc: () => 0.1 * 2, note: 'du v' },
    { v: 0.3075, calc: () => 3 * (2.1 ** 2 / 4 - 1), note: 'u dv' },
    { v: 0.01025, calc: () => 0.1 * (2.1 ** 2 / 4 - 1), note: 'corner' },
    { v: 5.178, calc: () => (3.1 * (1 + 2.1 ** 2 / 4) - 6) / 0.1, note: 'dA/h' },
    { v: 0.02, calc: () => 0.02, note: 'du v' },
    { v: 0.03008, calc: () => 3 * (2.01 ** 2 / 4 - 1), note: 'u dv' },
    { v: 0.0001, calc: () => 0.01 * (2.01 ** 2 / 4 - 1), note: 'corner' },
    { v: 5.018, calc: () => (3.01 * (1 + 2.01 ** 2 / 4) - 6) / 0.01, note: 'dA/h' },
    { v: 3.25, calc: () => 1 + 9 / 4, note: 'v(3)' },
    { v: 9.25, calc: () => 3.25 + 6, note: 'A\'(3)' },
    { v: 1.5, calc: () => 3 / 2, note: 'v\'(3)' },
    { v: 6.75, calc: () => 27 / 4, note: 'check' },
    { v: 5.06, calc: () => (1.02 * 1.03 - 1) * 100, note: 'photo' },
    { v: 0.06, calc: () => 0.02 * 0.03 * 100, note: 'corner' },
    { v: -8, calc: () => 10 - 18, note: 'quiz' },
    { v: -18, calc: () => 6 * -3, note: 'quiz' },
    { v: 0.01, calc: () => 0.01 * 0.01 * 100, note: 'quiz' },
    { v: 0.1, calc: () => 0.1, note: 'h' },
    { v: 18, calc: () => 18, note: 'quiz' }
  ]
});
