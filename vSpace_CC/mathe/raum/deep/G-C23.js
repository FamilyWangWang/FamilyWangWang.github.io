/* G-C23 · Wissen: Die Knotenschnur – rechte Winkel mit Pythagoras / 绳结定直角 / The knotted rope */
Lab.deep({
  id: 'G-C23',
  lead: {
    de: 'Erfüllen die Seiten eines Dreiecks die Gleichung **a² + b² = c²**, dann liegt der Seite c ein rechter Winkel gegenüber. So kann man nur durch Längen, ganz ohne Geodreieck, einen rechten Winkel herstellen. Das ist die **Umkehrung** des [[satz_des_pythagoras|Satzes des Pythagoras]].',
    zh: '如果一个三角形的三边满足 **a² + b² = c²**，那么边 c 所对的角就是直角。这样只靠长度、完全不用三角尺，就能作出直角。这就是[[satz_des_pythagoras]]的**逆定理**。',
    en: 'If the sides of a triangle satisfy **a² + b² = c²**, then the angle opposite side c is a right angle. So you can make a right angle using lengths only, with no set square at all. This is the **converse** of [[satz_des_pythagoras]].'
  },
  seen: {
    de: `Deine Schnur hat gleich lange Abschnitte. Mit den Reglern „Seite a (Teile)“ und „Seite b (Teile)“ legst du zwei Seiten fest, der Rest bleibt für die dritte: **c = n − a − b**. Unter dem Bild steht die Probe: a² + b², daneben c² und der Winkel zwischen a und b. Entsteht ein Dreieck, zeigt das Diagramm darunter drei Quadrate nebeneinander, deren Seiten so lang wie a, b und c sind; dazwischen steht „=“ oder „≠“.

Zuerst war eine 12er-Schnur mit a = 2, b = 5 und c = 5 gespannt: 29 gegen 25, der Winkel ist 78,5°, also kein rechter. Dann hast du vorhergesagt, was bei 3, 4 und 5 passiert. In der ersten Aufgabe lag die Schnur anfangs mit 2, 4 und 6 flach: Weil 2 + 4 = 6 ist, entsteht kein Dreieck. Mit a = 3 und b = 4 (oder umgekehrt) klappt es: 25 = 25, Winkel 90°.

In der zweiten Aufgabe hast du auf **30 Abschnitte** umgeschaltet und 5, 12 und 13 gefunden. Im Quiz lag eine 24er-Schnur mit 6, 8 und 10 bereit.

<table><tr><th>n</th><th>a, b, c</th><th>a² + b²</th><th>c²</th><th>Winkel</th></tr><tr><td>12</td><td>2, 5, 5</td><td>29</td><td>25</td><td>78,5°</td></tr><tr><td>12</td><td>3, 4, 5</td><td>25</td><td>25</td><td>90°</td></tr><tr><td>24</td><td>6, 8, 10</td><td>100</td><td>100</td><td>90°</td></tr><tr><td>30</td><td>5, 12, 13</td><td>169</td><td>169</td><td>90°</td></tr></table>`,
    zh: `你的绳子分成若干等长的段。用滑块“边 a（段）”和“边 b（段）”确定两条边，剩下的就是第三条边：**c = n − a − b**。画面下方给出检验结果：a² + b²、c² 以及 a 与 b 的夹角。如果能围成三角形，下面的图表还会并排画出三个边长分别对应 a、b、c 的正方形，并标出“=”或“≠”。

一开始拉的是 12 段的绳子，a = 2、b = 5、c = 5：29 对 25，夹角 78.5°，不是直角。接着你预测了 3、4、5 的情况。第一个任务开始时，绳子按 2、4、6 摊成一条线：因为 2 + 4 = 6，围不成三角形。取 a = 3、b = 4（或反过来）就成功了：25 = 25，夹角 90°。

第二个任务里，你换成 **30 段**，找到了 5、12、13。小测验时画面上是一根 24 段的绳子，三边为 6、8、10。

<table><tr><th>n</th><th>a、b、c</th><th>a² + b²</th><th>c²</th><th>夹角</th></tr><tr><td>12</td><td>2、5、5</td><td>29</td><td>25</td><td>78.5°</td></tr><tr><td>12</td><td>3、4、5</td><td>25</td><td>25</td><td>90°</td></tr><tr><td>24</td><td>6、8、10</td><td>100</td><td>100</td><td>90°</td></tr><tr><td>30</td><td>5、12、13</td><td>169</td><td>169</td><td>90°</td></tr></table>`,
    en: `Your rope has sections of equal length. With the sliders "Side a (parts)" and "Side b (parts)" you fix two sides, and the rest is left for the third: **c = n − a − b**. Below the picture you see the check: a² + b², next to it c², and the angle between a and b. If a triangle is formed, the diagram below also shows three squares next to each other, with sides as long as a, b and c, and "=" or "≠" between them.

At first a 12-section rope was stretched with a = 2, b = 5 and c = 5: 29 against 25, the angle is 78.5°, so not a right angle. Then you predicted what happens with 3, 4 and 5. In the first task the rope started lying flat with 2, 4 and 6: because 2 + 4 = 6, no triangle is formed. With a = 3 and b = 4 (or the other way round) it works: 25 = 25, angle 90°.

In the second task you switched to **30 sections** and found 5, 12 and 13. In the quiz a 24-section rope with 6, 8 and 10 was shown.

<table><tr><th>n</th><th>a, b, c</th><th>a² + b²</th><th>c²</th><th>angle</th></tr><tr><td>12</td><td>2, 5, 5</td><td>29</td><td>25</td><td>78.5°</td></tr><tr><td>12</td><td>3, 4, 5</td><td>25</td><td>25</td><td>90°</td></tr><tr><td>24</td><td>6, 8, 10</td><td>100</td><td>100</td><td>90°</td></tr><tr><td>30</td><td>5, 12, 13</td><td>169</td><td>169</td><td>90°</td></tr></table>`
  },
  why: {
    de: `**Satz und Umkehrung sind zweierlei.** Der Satz des Pythagoras sagt: **Wenn** ein Dreieck rechtwinklig ist, **dann** gilt a² + b² = c². Bei der Schnur brauchst du die andere Richtung: **Wenn** die Gleichung gilt, **dann** ist das Dreieck rechtwinklig. Eine Umkehrung ist nicht von selbst wahr: Jedes Quadrat ist ein Rechteck, aber nicht jedes Rechteck ist ein Quadrat. Sie braucht also einen eigenen Beweis.

**Der Beweis** kommt mit einem Vergleichsdreieck aus:

<ul><li>Gegeben ist ein Dreieck mit den Seiten a, b, c und a² + b² = c². Über seine Winkel wissen wir noch nichts.</li><li>Zeichne daneben ein zweites Dreieck: zuerst einen rechten Winkel, dann auf seinen Schenkeln die Längen a und b. Die dritte Seite heißt d.</li><li>Dieses Dreieck ist rechtwinklig, also darf man den Satz des Pythagoras anwenden: d² = a² + b².</li><li>Damit ist d² = c². Längen sind positiv, deshalb ist d = c.</li><li>Beide Dreiecke haben nun die gleichen drei Seiten. Nach dem Kongruenzsatz SSS sind sie deckungsgleich, haben also auch gleiche Winkel.</li></ul>

Also hat schon das erste Dreieck zwischen a und b einen rechten Winkel.

**Spitz oder stumpf?** Stell dir a und b als zwei Latten mit einem Gelenk vor. Öffnest du das Gelenk weiter, rücken die freien Enden auseinander: c wird länger. Bei genau 90° ist c² = a² + b². Ist c kürzer (a² + b² > c²), muss der Winkel zwischen a und b kleiner als 90° sein. Ist c länger (a² + b² < c²), ist er stumpf.

**Rechnen statt schätzen.** Spanne einmal die 24er-Schnur mit a = 7, b = 7 und c = 10. Die Ecke sieht fast wie ein rechter Winkel aus, aber die Probe ergibt 98 gegen 100: Der Winkel ist 91,2°, also ein wenig stumpf. Mit dem Auge merkst du das kaum, die Rechnung zeigt es sofort. An einer echten Schnur kommt es außerdem darauf an, dass alle Abschnitte gleich lang sind und die Seiten straff gespannt werden. Welche Längeneinheit ein Abschnitt hat, ist dagegen egal: Wird das ganze Dreieck vergrößert, bleiben seine Winkel gleich.`,
    zh: `**定理和逆定理是两回事。** 勾股定理说：**如果**三角形是直角三角形，**那么** a² + b² = c²。用绳子时你需要反过来的方向：**如果**这个等式成立，**那么**三角形是直角三角形。逆命题并不会自动成立：正方形都是长方形，但长方形并不都是正方形。所以逆定理需要单独证明。

**证明**只需要一个用来比较的三角形：

<ul><li>已知一个三角形，三边 a、b、c 满足 a² + b² = c²。它的角我们还一无所知。</li><li>在旁边另画一个三角形：先画一个直角，再在两条边上分别截取长度 a 和 b。第三边记作 d。</li><li>这个三角形是直角三角形，所以可以用勾股定理：d² = a² + b²。</li><li>于是 d² = c²。长度是正数，因此 d = c。</li><li>现在两个三角形的三条边对应相等。根据全等判定 SSS，它们全等，对应角也相等。</li></ul>

所以原来那个三角形中，a 与 b 之间就是直角。

**锐角还是钝角？** 把 a 和 b 想象成用合页连起来的两根木条。合页张得越开，两个自由端离得越远：c 变长。恰好 90° 时 c² = a² + b²。若 c 较短（a² + b² > c²），a 与 b 的夹角一定小于 90°；若 c 较长（a² + b² < c²），夹角是钝角。

**要计算，不要估计。** 试着把 24 段的绳子拉成 a = 7、b = 7、c = 10。这个角看上去几乎是直角，但检验结果是 98 对 100：夹角为 91.2°，略微是钝角。用眼睛很难看出，一算就清楚了。用真绳子时，还要保证各段一样长、各边拉直绷紧。至于每段的长度是多少则无关紧要：整个三角形放大后，角度不变。`,
    en: `**A theorem and its converse are two different things.** Pythagoras’ theorem says: **if** a triangle is right-angled, **then** a² + b² = c². With the rope you need the other direction: **if** the equation holds, **then** the triangle is right-angled. A converse is not automatically true: every square is a rectangle, but not every rectangle is a square. So it needs a proof of its own.

**The proof** needs only one triangle for comparison:

<ul><li>Given is a triangle with sides a, b, c and a² + b² = c². We know nothing about its angles yet.</li><li>Draw a second triangle beside it: first a right angle, then mark the lengths a and b on its arms. Call the third side d.</li><li>This triangle is right-angled, so Pythagoras’ theorem may be used: d² = a² + b².</li><li>Hence d² = c². Lengths are positive, so d = c.</li><li>Now both triangles have the same three sides. By the SSS congruence rule they are congruent, so they have equal angles too.</li></ul>

So the first triangle already has a right angle between a and b.

**Acute or obtuse?** Think of a and b as two slats joined by a hinge. Open the hinge further and the free ends move apart: c gets longer. At exactly 90°, c² = a² + b². If c is shorter (a² + b² > c²), the angle between a and b must be less than 90°. If c is longer (a² + b² < c²), it is obtuse.

**Calculate, don’t guess.** Stretch the 24-section rope with a = 7, b = 7 and c = 10. The corner looks almost like a right angle, but the check gives 98 against 100: the angle is 91.2°, so slightly obtuse. By eye you hardly notice, the calculation shows it at once. With a real rope it also matters that all sections are equally long and the sides are pulled tight. How long one section is does not matter, though: if the whole triangle is enlarged, its angles stay the same.`
  },
  formula: {
    intro: {
      de: 'Für die Schnur brauchst du zwei Zeilen: die Länge der dritten Seite und die Probe mit den Quadraten.',
      zh: '用绳子只需要两个式子：第三边的长度和平方检验。',
      en: 'For the rope you need two lines: the length of the third side and the check with the squares.'
    },
    eq: 'c = n − a − b    a² + b² = c²',
    read: {
      de: 'c gleich n minus a minus b. Gilt a Quadrat plus b Quadrat gleich c Quadrat, ist der Winkel zwischen a und b ein rechter.',
      zh: 'c 等于 n 减 a 减 b。若 a 的平方加 b 的平方等于 c 的平方，则 a 与 b 的夹角是直角。',
      en: 'c equals n minus a minus b. If a squared plus b squared equals c squared, the angle between a and b is a right angle.'
    },
    symbols: [
      ['n', { de: 'Zahl der gleich langen Abschnitte der Schnur (hier 12, 24 oder 30)', zh: '绳子的等分段数（这里是 12、24 或 30）', en: 'number of equal sections of the rope (here 12, 24 or 30)' }],
      ['a, b', { de: 'die Seiten am gesuchten rechten Winkel ([[kathete|Katheten]]), in Abschnitten', zh: '要作直角的两条边（[[kathete]]），以段为单位', en: 'the sides at the wanted right angle (the [[kathete|legs]]), in sections' }],
      ['c', { de: 'die gegenüberliegende Seite; bei rechtem Winkel die [[hypotenuse]], also die längste', zh: '对面的那条边；直角时它是[[hypotenuse]]，即最长边', en: 'the opposite side; with a right angle it is the [[hypotenuse]], the longest one' }]
    ],
    example: {
      de: `12er-Schnur, a = 3, b = 4: c = 12 − 3 − 4 = 5. Probe: 9 + 16 = 25 und 5² = 25. **Rechter Winkel.**

30er-Schnur, a = 5, b = 12: c = 13. Probe: 25 + 144 = 169 = 13². **Rechter Winkel.**

12er-Schnur, a = 2, b = 5: c = 5. Probe: 4 + 25 = 29, aber c² = 25. Weil 29 > 25 ist, ist der Winkel spitz.`,
      zh: `12 段的绳子，a = 3、b = 4：c = 12 − 3 − 4 = 5。检验：9 + 16 = 25，5² = 25。**是直角。**

30 段的绳子，a = 5、b = 12：c = 13。检验：25 + 144 = 169 = 13²。**是直角。**

12 段的绳子，a = 2、b = 5：c = 5。检验：4 + 25 = 29，而 c² = 25。因为 29 > 25，所以是锐角。`,
      en: `12-section rope, a = 3, b = 4: c = 12 − 3 − 4 = 5. Check: 9 + 16 = 25 and 5² = 25. **Right angle.**

30-section rope, a = 5, b = 12: c = 13. Check: 25 + 144 = 169 = 13². **Right angle.**

12-section rope, a = 2, b = 5: c = 5. Check: 4 + 25 = 29, but c² = 25. Since 29 > 25, the angle is acute.`
    },
    deeper: {
      de: `**Warum gibt es bei 12 Abschnitten nur eine Lösung?** Setze c = n − a − b in a² + b² = c² ein, multipliziere aus und vereinfache. Es bleibt (n − a) · (n − b) = n² / 2. Für n = 12 ist das Produkt 72. Beide Klammern sind kleiner als 12, also passt nur 8 · 9: a = 4, b = 3 oder umgekehrt. Für n = 30 ist das Produkt 450 = 18 · 25, das gibt 12 und 5.`,
      zh: `**为什么 12 段时只有一个解？** 把 c = n − a − b 代入 a² + b² = c²，展开并化简，得到 (n − a) · (n − b) = n² / 2。n = 12 时乘积是 72。两个括号都小于 12，所以只能是 8 · 9：a = 4、b = 3 或反过来。n = 30 时乘积是 450 = 18 · 25，得到 12 和 5。`,
      en: `**Why is there only one solution with 12 sections?** Put c = n − a − b into a² + b² = c², expand and simplify. What remains is (n − a) · (n − b) = n² / 2. For n = 12 the product is 72. Both brackets are less than 12, so only 8 · 9 fits: a = 4, b = 3 or the other way round. For n = 30 the product is 450 = 18 · 25, which gives 12 and 5.`
    }
  },
  mistakes: [
    {
      claim: { de: '„a = 3, b = 5, c = 4: a² + b² ist nicht c², also hat das Dreieck keinen rechten Winkel.“', zh: '“a = 3、b = 5、c = 4：a² + b² 不等于 c²，所以这个三角形没有直角。”', en: '"a = 3, b = 5, c = 4: a² + b² is not c², so the triangle has no right angle."' },
      fix: {
        de: 'Die Probe 34 ≠ 16 zeigt nur, dass zwischen a und b kein rechter Winkel liegt (dort sind es 53,1°). Quadriere immer die **längste** Seite allein: 3² + 4² = 5². Der rechte Winkel liegt ihr gegenüber.',
        zh: '34 ≠ 16 只说明 a 与 b 之间不是直角（那里是 53.1°）。总是要让**最长边**单独在等式一边：3² + 4² = 5²。直角就在最长边的对面。',
        en: 'The check 34 ≠ 16 only shows that there is no right angle between a and b (there it is 53.1°). Always keep the square of the **longest** side on its own: 3² + 4² = 5². The right angle is opposite it.'
      }
    },
    {
      claim: { de: '„Zählt man zu 3, 4, 5 überall 1 dazu, bleibt der rechte Winkel.“', zh: '“把 3、4、5 每个数都加 1，直角还在。”', en: '"Add 1 to each of 3, 4, 5 and the right angle stays."' },
      fix: {
        de: 'Bei 4, 5, 6 ist 16 + 25 = 41, aber 36 ist kleiner: Der Winkel ist spitz. **Malnehmen** darfst du dagegen: 6, 8, 10 ist das doppelte Dreieck mit denselben Winkeln, denn alle Quadrate werden mit 4 multipliziert.',
        zh: '对 4、5、6 来说，16 + 25 = 41，而 36 更小：是锐角。但是可以**同乘**一个数：6、8、10 是放大一倍的三角形，角度不变，因为每个平方都乘了 4。',
        en: 'For 4, 5, 6 we get 16 + 25 = 41, but 36 is smaller: the angle is acute. **Multiplying** is allowed: 6, 8, 10 is the doubled triangle with the same angles, because every square is multiplied by 4.'
      }
    },
    {
      claim: { de: '„Mit jeder Knotenschnur kann ich irgendwie drei Seiten für einen rechten Winkel finden.“', zh: '“随便哪根绳结，总能分出构成直角的三条边。”', en: '"With any knotted rope I can find three sides that give a right angle."' },
      fix: {
        de: 'Nicht, wenn alle Seiten ganze Abschnitte sein sollen. Bei 20 Abschnitten müsste (20 − a) · (20 − b) = 200 sein, und keine ganzen Zahlen a und b, die ein Dreieck ergeben, erfüllen das.',
        zh: '如果要求每条边都是整数段，就不行。20 段时需要 (20 − a) · (20 − b) = 200，找不到任何能围成三角形的整数 a、b。',
        en: 'Not if every side has to be a whole number of sections. With 20 sections you would need (20 − a) · (20 − b) = 200, and no whole numbers a and b that form a triangle do that.'
      }
    }
  ],
  life: {
    de: `**Auf der Baustelle** prüft man eine Ecke mit dem Maßband: auf einer Wandlinie 60 cm, auf der anderen 80 cm markieren. Liegen die Marken genau 100 cm auseinander, ist die Ecke rechtwinklig. Das ist das Dreieck 3, 4, 5 in Schritten von 20 cm. Ebenso kann man ein Beet oder ein Spielfeld abstecken.

Über das alte Ägypten liest man oft, Landvermesser hätten so gearbeitet. Sichere Belege für die Knotenschnur gibt es allerdings nicht.

Als Nächstes lernst du in „Kathetensatz und Höhensatz“, welche weiteren Beziehungen in einem rechtwinkligen Dreieck stecken, wenn man die Höhe einzeichnet.`,
    zh: `**在建筑工地上**，可以用卷尺检查墙角：沿一面墙量 60 cm 做记号，沿另一面量 80 cm 做记号。如果两个记号相距正好 100 cm，墙角就是直角。这就是以 20 cm 为一段的 3、4、5 三角形。用同样的办法还能放样花坛或球场。

人们常说古埃及的土地测量员就是这样做的。不过，关于绳结的这种用法并没有可靠的证据。

接下来在“射影定理”中，你会看到：在直角三角形里画出高以后，还藏着哪些关系。`,
    en: `**On a building site** a corner is checked with a tape measure: mark 60 cm along one wall line and 80 cm along the other. If the marks are exactly 100 cm apart, the corner is a right angle. This is the triangle 3, 4, 5 in steps of 20 cm. A flower bed or a playing field can be marked out in the same way.

You often read that surveyors in ancient Egypt worked like this. However, there is no reliable evidence for the knotted rope.

Next, in "The leg and altitude theorems", you learn which further relations are hidden in a right-angled triangle once you draw its altitude.`
  },
  quiz: [
    {
      q: { de: 'Die Seiten eines Dreiecks sind 8 cm, 15 cm und 17 cm. Was gilt?', zh: '一个三角形的三边是 8 cm、15 cm 和 17 cm。哪个说法正确？', en: 'The sides of a triangle are 8 cm, 15 cm and 17 cm. What is true?' },
      options: [
        { de: 'Der Winkel gegenüber der 17-cm-Seite ist ein rechter.', zh: '17 cm 边所对的角是直角。', en: 'The angle opposite the 17 cm side is a right angle.' },
        { de: 'Der Winkel gegenüber der 15-cm-Seite ist ein rechter.', zh: '15 cm 边所对的角是直角。', en: 'The angle opposite the 15 cm side is a right angle.' },
        { de: 'Das Dreieck hat einen stumpfen Winkel.', zh: '这个三角形有一个钝角。', en: 'The triangle has an obtuse angle.' }
      ],
      answer: 0,
      explain: { de: '64 + 225 = 289 = 17². Der rechte Winkel liegt der längsten Seite gegenüber.', zh: '64 + 225 = 289 = 17²。直角在最长边的对面。', en: '64 + 225 = 289 = 17². The right angle is opposite the longest side.' }
    },
    {
      q: { de: 'An einer Ecke markierst du 60 cm und 80 cm. Die Marken liegen 98 cm auseinander. Wie ist der Winkel der Ecke?', zh: '在墙角沿两边分别量出 60 cm 和 80 cm，两个记号相距 98 cm。这个角是怎样的？', en: 'At a corner you mark 60 cm and 80 cm. The marks are 98 cm apart. What is the angle of the corner like?' },
      options: [
        { de: 'kleiner als 90°', zh: '小于 90°', en: 'less than 90°' },
        { de: 'genau 90°', zh: '正好 90°', en: 'exactly 90°' },
        { de: 'größer als 90°', zh: '大于 90°', en: 'greater than 90°' }
      ],
      answer: 0,
      explain: { de: 'Bei 90° wären es 100 cm, denn 60² + 80² = 100². 98 cm ist kürzer, also ist der Winkel spitz.', zh: '若是 90°，应为 100 cm，因为 60² + 80² = 100²。98 cm 更短，所以是锐角。', en: 'At 90° it would be 100 cm, since 60² + 80² = 100². 98 cm is shorter, so the angle is acute.' }
    },
    {
      q: { de: 'Welcher Satz ist die Umkehrung des Satzes des Pythagoras?', zh: '哪句话是勾股定理的逆定理？', en: 'Which sentence is the converse of Pythagoras’ theorem?' },
      options: [
        { de: 'Gilt a² + b² = c², so ist das Dreieck rechtwinklig mit dem rechten Winkel gegenüber c.', zh: '如果 a² + b² = c²，那么三角形是直角三角形，直角在 c 的对面。', en: 'If a² + b² = c², the triangle is right-angled, with the right angle opposite c.' },
        { de: 'Ist das Dreieck rechtwinklig mit Hypotenuse c, so gilt a² + b² = c².', zh: '如果三角形是直角三角形且斜边为 c，那么 a² + b² = c²。', en: 'If the triangle is right-angled with hypotenuse c, then a² + b² = c².' },
        { de: 'In jedem Dreieck gilt a² + b² = c².', zh: '任何三角形都满足 a² + b² = c²。', en: 'In every triangle a² + b² = c².' }
      ],
      answer: 0,
      explain: { de: 'Die Umkehrung vertauscht Voraussetzung und Behauptung: Aus der Gleichung folgt der rechte Winkel. Die zweite Antwort ist der Satz selbst, die dritte ist falsch.', zh: '逆定理把条件和结论对调：由等式推出直角。第二项是原定理本身，第三项是错的。', en: 'The converse swaps assumption and conclusion: the equation gives the right angle. The second answer is the theorem itself, the third is false.' }
    }
  ],
  ledger: [
    { v: 29, calc: () => 2 * 2 + 5 * 5, note: 'a²+b² for 2,5' },
    { v: 25, calc: () => (12 - 2 - 5) ** 2, note: 'c² for 2,5' },
    { v: 78.5, calc: () => Math.acos((4 + 25 - 25) / 20) * 180 / Math.PI, note: 'angle 2,5,5 (1 decimal)' },
    { v: 25, calc: () => 3 * 3 + 4 * 4, note: '3,4,5' },
    { v: 100, calc: () => 6 * 6 + 8 * 8, note: '6,8,10' },
    { v: 169, calc: () => 5 * 5 + 12 * 12, note: '5,12,13' },
    { v: 144, calc: () => 12 * 12, note: '12²' },
    { v: 13, calc: () => 30 - 5 - 12, note: 'c on 30-rope' },
    { v: 72, calc: () => 12 * 12 / 2, note: 'n²/2 for 12' },
    { v: 450, calc: () => 30 * 30 / 2, note: 'n²/2 for 30' },
    { v: 200, calc: () => 20 * 20 / 2, note: 'n²/2 for 20' },
    { v: 34, calc: () => 3 * 3 + 5 * 5, note: 'wrong assignment 3,5' },
    { v: 16, calc: () => 4 * 4, note: 'c² for c = 4' },
    { v: 53.1, calc: () => Math.acos((9 + 25 - 16) / 30) * 180 / Math.PI, note: 'angle between 3 and 5' },
    { v: 41, calc: () => 16 + 25, note: '4,5' },
    { v: 36, calc: () => 6 * 6, note: '6²' },
    { v: 100, calc: () => Math.hypot(60, 80), note: 'diagonal in cm' },
    { v: 20, calc: () => 60 / 3, note: 'step length in cm' },
    { v: 98, calc: () => 7 * 7 + 7 * 7, note: '7,7 on 24-rope; also quiz 2 distance' },
    { v: 91.2, calc: () => Math.acos((49 + 49 - 100) / 98) * 180 / Math.PI, note: 'angle 7,7,10' },
    { v: 24, calc: () => 7 + 7 + 10, note: 'rope length' },
    { v: 60, calc: () => 3 * 20, note: '3 steps of 20 cm' },
    { v: 80, calc: () => 4 * 20, note: '4 steps of 20 cm' },
    { v: 90, calc: () => Math.acos((9 + 16 - 25) / 24) * 180 / Math.PI, note: 'angle 3,4,5' },
    { v: 64, calc: () => 8 * 8, note: 'quiz 1: 8²' },
    { v: 225, calc: () => 15 * 15, note: 'quiz 1: 15²' },
    { v: 289, calc: () => 64 + 225, note: 'quiz 1' }
  ]
});
