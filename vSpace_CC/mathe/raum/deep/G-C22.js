/* G-C22 · Wissen: Der Kosinussatz: Entfernung über einen See / 余弦定理：隔湖测距 / The law of cosines: distance across a lake */
Lab.deep({
  id: 'G-C22',
  lead: {
    de: 'Aus zwei Seiten eines Dreiecks und dem Winkel dazwischen lässt sich die dritte Seite berechnen: c² = a² + b² − 2ab · cos γ. So bestimmt man eine Entfernung über einen See, ohne sie zu messen. Der [[satz_des_pythagoras|Satz des Pythagoras]] ist darin der Sonderfall γ = 90°.',
    zh: '已知三角形的两边和它们的夹角，就能算出第三边：c² = a² + b² − 2ab · cos γ。这样不用直接测量，就能确定湖两岸之间的距离。[[satz_des_pythagoras|勾股定理]]是它在 γ = 90° 时的特殊情形。',
    en: 'From two sides of a triangle and the angle between them you can calculate the third side: c² = a² + b² − 2ab · cos γ. This gives a distance across a lake without measuring it directly. [[satz_des_pythagoras|Pythagoras’ theorem]] is the special case γ = 90°.'
  },
  seen: {
    de: `Im Labor lag ein See zwischen den Punkten **A** und **B**. Von einem dritten Punkt **C** führten zwei Strecken zu ihnen: b = CA = 400 m und a = CB = 300 m. Beide blieben immer gleich lang. Verändert hat sich nur der **Winkel γ bei C**.

Am Anfang stand γ = 70°, die Entfernung AB war etwa 410 m. Dann solltest du schätzen, was passiert, wenn γ von 90° auf 120° wächst: AB wird länger.

In der ersten Aufgabe hast du γ = 90° eingestellt. Die Anzeige nannte AB ≈ 500 m, so wie es der Satz des Pythagoras vorhersagt. In der zweiten Aufgabe hast du den Winkel gesucht, bei dem der See etwa 361 m breit ist: γ = 60°.

Einige Werte im Vergleich (AB auf ganze Meter gerundet):

<table><tr><th>γ</th><th>cos γ</th><th>AB</th></tr><tr><td>30°</td><td>0,866</td><td>205 m</td></tr><tr><td>60°</td><td>0,5</td><td>361 m</td></tr><tr><td>90°</td><td>0</td><td>500 m</td></tr><tr><td>120°</td><td>−0,5</td><td>608 m</td></tr><tr><td>150°</td><td>−0,866</td><td>677 m</td></tr></table>

Im **Diagramm** unter der 3D-Ansicht liegen diese Werte auf einer Kurve, die von links nach rechts ständig steigt: Je weiter C die beiden Strecken aufspreizt, desto weiter sind A und B voneinander entfernt.

Danach ging es im Quiz um γ = 120°: Warum ist AB dort länger als 500 m? Weil cos 120° negativ ist und aus dem Abziehen ein Dazuzählen wird. Die Zusammenfassung zeigte zum Schluss wieder γ = 60°.`,
    zh: `实验室里，**A**、**B** 两点之间隔着一个湖。从第三点 **C** 有两条线段通向它们：b = CA = 400 m，a = CB = 300 m。两条线段的长度始终不变，变化的只有 **C 处的角 γ**。

开始时 γ = 70°，距离 AB 约为 410 m。接着你要猜：γ 从 90° 增大到 120° 时会怎样——AB 变长。

第一个任务里，你把 γ 调到 90°。读数显示 AB ≈ 500 m，和勾股定理的预测一致。第二个任务里，你找出使湖宽约为 361 m 的角：γ = 60°。

几组数值的比较（AB 四舍五入到整米）：

<table><tr><th>γ</th><th>cos γ</th><th>AB</th></tr><tr><td>30°</td><td>0.866</td><td>205 m</td></tr><tr><td>60°</td><td>0.5</td><td>361 m</td></tr><tr><td>90°</td><td>0</td><td>500 m</td></tr><tr><td>120°</td><td>−0.5</td><td>608 m</td></tr><tr><td>150°</td><td>−0.866</td><td>677 m</td></tr></table>

在 3D 视图下方的**图表**里，这些值落在一条从左到右一直上升的曲线上：在 C 处两条线段张得越开，A 和 B 就离得越远。

之后的测验讨论 γ = 120°：为什么那里 AB 大于 500 m？因为 cos 120° 是负的，减法变成了加法。最后的小结又回到 γ = 60°。`,
    en: `In the lab a lake lay between the points **A** and **B**. Two segments led to them from a third point **C**: b = CA = 400 m and a = CB = 300 m. Both always kept their length. Only the **angle γ at C** changed.

At the start γ was 70°, and the distance AB was about 410 m. Then you had to guess what happens when γ grows from 90° to 120°: AB gets longer.

In the first task you set γ = 90°. The readout gave AB ≈ 500 m, just as Pythagoras’ theorem predicts. In the second task you looked for the angle at which the lake is about 361 m wide: γ = 60°.

Some values side by side (AB rounded to whole metres):

<table><tr><th>γ</th><th>cos γ</th><th>AB</th></tr><tr><td>30°</td><td>0.866</td><td>205 m</td></tr><tr><td>60°</td><td>0.5</td><td>361 m</td></tr><tr><td>90°</td><td>0</td><td>500 m</td></tr><tr><td>120°</td><td>−0.5</td><td>608 m</td></tr><tr><td>150°</td><td>−0.866</td><td>677 m</td></tr></table>

In the **Diagram** below the 3D view these values lie on a curve that rises all the way from left to right: the wider the two segments open at C, the farther apart A and B are.

The quiz then looked at γ = 120°: why is AB longer than 500 m there? Because cos 120° is negative, so subtracting turns into adding. The summary finally showed γ = 60° again.`
  },
  why: {
    de: `**Die Idee: Mach aus dem schiefen Dreieck zwei rechtwinklige.** Fälle von B aus die Senkrechte auf die Gerade CA. Ihr Fußpunkt heiße D. Jetzt gibt es zwei Dreiecke mit rechtem Winkel bei D.

**Erstes Dreieck CDB** (γ spitz): Seine [[hypotenuse|Hypotenuse]] ist a. Deshalb sind die [[kathete|Katheten]] CD = a · [[kosinus|cos]] γ und BD = a · [[sinus|sin]] γ.

**Zweites Dreieck ADB:** Die Kathete AD ist der Rest der Strecke CA, also AD = b − a · cos γ. (Liegt D jenseits von A, so ist AD = a · cos γ − b; das Quadrat ist dasselbe.) Die andere Kathete ist wieder BD. Nach Pythagoras gilt:

c² = (b − a · cos γ)² + (a · sin γ)²

Ausmultipliziert: c² = b² − 2ab · cos γ + a² · (cos² γ + sin² γ). Im rechtwinkligen Dreieck ist cos² γ + sin² γ = 1 (das ist wieder Pythagoras). Übrig bleibt c² = a² + b² − 2ab · cos γ.

**Und beim stumpfen Winkel?** Ist γ größer als 90°, liegt D auf der anderen Seite von C, außerhalb der Strecke CA. Dann ist CD = a · cos(180° − γ) und AD = b + CD. Für stumpfe Winkel ist cos γ = −cos(180° − γ), also negativ. Damit ist AD wieder b − a · cos γ, und auch die Höhe BD = a · sin γ passt, denn sin γ = sin(180° − γ). Die Formel gilt also unverändert. Für γ = 90° fällt D auf C, und es bleibt c² = a² + b².

**Anschaulich:** Denk an eine Schere. Die Schenkel bleiben gleich lang, aber je weiter du sie öffnest, desto weiter sind die Spitzen auseinander. Der Term −2ab · cos γ sagt genau, um wie viel sich c² vom Wert beim rechten Winkel unterscheidet.

**Passt das Ergebnis?** Eine Probe: AB kann nie kürzer als 400 m − 300 m = 100 m und nie länger als 400 m + 300 m = 700 m sein. Geht γ gegen 0°, liegen beide Strecken fast aufeinander und AB nähert sich 100 m. Geht γ gegen 180°, bilden sie fast eine Gerade und AB nähert sich 700 m.`,
    zh: `**思路：把斜三角形变成两个直角三角形。** 从 B 向直线 CA 作垂线，垂足记为 D。这样就有两个在 D 处是直角的三角形。

**第一个三角形 CDB**（γ 是锐角）：它的[[hypotenuse|斜边]]是 a。所以两条[[kathete|直角边]]是 CD = a · [[kosinus|cos]] γ，BD = a · [[sinus|sin]] γ。

**第二个三角形 ADB：** 直角边 AD 是线段 CA 剩下的部分，即 AD = b − a · cos γ。（如果 D 落在 A 的外侧，则 AD = a · cos γ − b，平方后结果相同。）另一条直角边还是 BD。由勾股定理：

c² = (b − a · cos γ)² + (a · sin γ)²

展开得：c² = b² − 2ab · cos γ + a² · (cos² γ + sin² γ)。在直角三角形里 cos² γ + sin² γ = 1（这又是勾股定理）。最后得到 c² = a² + b² − 2ab · cos γ。

**钝角时呢？** 如果 γ 大于 90°，D 落在 C 的另一侧，在线段 CA 之外。这时 CD = a · cos(180° − γ)，AD = b + CD。对钝角有 cos γ = −cos(180° − γ)，是负数。因此 AD 仍然等于 b − a · cos γ，高 BD = a · sin γ 也同样成立，因为 sin γ = sin(180° − γ)。公式原样适用。γ = 90° 时 D 与 C 重合，只剩 c² = a² + b²。

**直观理解：** 想想一把剪刀。两条刀臂长度不变，张得越开，两个尖端离得越远。−2ab · cos γ 这一项正好说明 c² 比直角时多了或少了多少。

**结果合理吗？** 可以检查一下：AB 不可能短于 400 m − 300 m = 100 m，也不可能长于 400 m + 300 m = 700 m。γ 趋近 0° 时，两条线段几乎重合，AB 接近 100 m。γ 趋近 180° 时，它们几乎成一条直线，AB 接近 700 m。`,
    en: `**The idea: turn the slanted triangle into two right-angled ones.** Drop a perpendicular from B onto the line CA. Call its foot D. Now there are two triangles with a right angle at D.

**First triangle CDB** (γ acute): its [[hypotenuse|hypotenuse]] is a. So the [[kathete|legs]] are CD = a · [[kosinus|cos]] γ and BD = a · [[sinus|sin]] γ.

**Second triangle ADB:** the leg AD is the rest of the segment CA, so AD = b − a · cos γ. (If D lies beyond A, then AD = a · cos γ − b; its square is the same.) The other leg is BD again. By Pythagoras:

c² = (b − a · cos γ)² + (a · sin γ)²

Multiplied out: c² = b² − 2ab · cos γ + a² · (cos² γ + sin² γ). In a right-angled triangle cos² γ + sin² γ = 1 (Pythagoras again). What remains is c² = a² + b² − 2ab · cos γ.

**And for an obtuse angle?** If γ is greater than 90°, D lies on the other side of C, outside the segment CA. Then CD = a · cos(180° − γ) and AD = b + CD. For obtuse angles cos γ = −cos(180° − γ), so it is negative. Therefore AD is again b − a · cos γ, and the height BD = a · sin γ fits too, because sin γ = sin(180° − γ). So the formula holds unchanged. For γ = 90°, D falls on C and c² = a² + b² remains.

**Picture it:** think of a pair of scissors. The arms keep their length, but the wider you open them, the farther apart the tips are. The term −2ab · cos γ tells you exactly how much c² differs from the right-angle case.

**Is the result plausible?** A check: AB can never be shorter than 400 m − 300 m = 100 m and never longer than 400 m + 300 m = 700 m. As γ approaches 0°, the two segments almost lie on each other and AB approaches 100 m. As γ approaches 180°, they almost form a straight line and AB approaches 700 m.`
  },
  formula: {
    intro: {
      de: 'In jedem Dreieck gilt, wenn γ der Winkel zwischen den Seiten a und b ist (also gegenüber von c):',
      zh: '在任意三角形中，若 γ 是边 a 与 b 的夹角（即 c 的对角），则：',
      en: 'In every triangle, if γ is the angle between the sides a and b (so opposite c):'
    },
    eq: 'c² = a² + b² − 2ab · cos γ    c = √(a² + b² − 2ab · cos γ)',
    read: {
      de: 'c Quadrat ist a Quadrat plus b Quadrat minus zwei a b mal Kosinus gamma. c ist die Wurzel daraus.',
      zh: 'c 的平方等于 a 的平方加 b 的平方减去二 a b 乘以伽马的余弦。c 是它的平方根。',
      en: 'c squared equals a squared plus b squared minus two a b times cosine gamma. c is its square root.'
    },
    symbols: [
      ['a, b', { de: 'die beiden bekannten Seiten (hier a = CB, b = CA, in m)', zh: '两条已知边（这里 a = CB，b = CA，单位 m）', en: 'the two known sides (here a = CB, b = CA, in m)' }],
      ['γ', { de: 'Winkel zwischen a und b, bei C (in Grad)', zh: 'a 与 b 在 C 处的夹角（单位：度）', en: 'angle between a and b, at C (in degrees)' }],
      ['c', { de: 'gesuchte Seite gegenüber von γ (hier AB, in m)', zh: 'γ 所对的未知边（这里是 AB，单位 m）', en: 'unknown side opposite γ (here AB, in m)' }],
      ['cos γ', { de: '[[kosinus|Kosinus]] von γ, eine Zahl ohne Einheit zwischen −1 und 1', zh: 'γ 的[[kosinus|余弦]]，一个介于 −1 和 1 之间、没有单位的数', en: '[[kosinus|cosine]] of γ, a number without unit between −1 and 1' }]
    ],
    example: {
      de: `**a = 300 m, b = 400 m, γ = 120°**

1. a² + b² = 90 000 m² + 160 000 m² = 250 000 m².
2. 2ab = 240 000 m², cos 120° = −0,5.
3. −2ab · cos γ = +120 000 m².
4. c² = 250 000 m² + 120 000 m² = 370 000 m².
5. Wurzel ziehen: c ≈ 608 m.`,
      zh: `**a = 300 m，b = 400 m，γ = 120°**

1. a² + b² = 90 000 m² + 160 000 m² = 250 000 m²。
2. 2ab = 240 000 m²，cos 120° = −0.5。
3. −2ab · cos γ = +120 000 m²。
4. c² = 250 000 m² + 120 000 m² = 370 000 m²。
5. 开平方：c ≈ 608 m。`,
      en: `**a = 300 m, b = 400 m, γ = 120°**

1. a² + b² = 90,000 m² + 160,000 m² = 250,000 m².
2. 2ab = 240,000 m², cos 120° = −0.5.
3. −2ab · cos γ = +120,000 m².
4. c² = 250,000 m² + 120,000 m² = 370,000 m².
5. Take the square root: c ≈ 608 m.`
    },
    deeper: {
      de: 'Nach dem Winkel aufgelöst: cos γ = (a² + b² − c²) : (2ab). Sind alle drei Seiten bekannt, findest du so jeden Winkel. Beispiel: a = 300 m, b = 400 m, c² = 130 000 m². Dann ist cos γ = (250 000 − 130 000) : 240 000 = 0,5, also γ = 60°.',
      zh: '解出角：cos γ = (a² + b² − c²) ÷ (2ab)。三边都已知时，用它可以求任何一个角。例如 a = 300 m，b = 400 m，c² = 130 000 m²，则 cos γ = (250 000 − 130 000) ÷ 240 000 = 0.5，所以 γ = 60°。',
      en: 'Solved for the angle: cos γ = (a² + b² − c²) ÷ (2ab). If all three sides are known, this gives every angle. Example: a = 300 m, b = 400 m, c² = 130,000 m². Then cos γ = (250,000 − 130,000) ÷ 240,000 = 0.5, so γ = 60°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„c² = a² + b² gilt in jedem Dreieck.“', zh: '“任何三角形都有 c² = a² + b²。”', en: '"c² = a² + b² holds in every triangle."' },
      fix: {
        de: 'Nur beim rechten Winkel zwischen a und b. Bei γ = 60° ist AB nur etwa 361 m und nicht 500 m.',
        zh: '只有当 a 与 b 夹直角时才成立。γ = 60° 时 AB 只有约 361 m，不是 500 m。',
        en: 'Only when there is a right angle between a and b. At γ = 60°, AB is only about 361 m, not 500 m.'
      }
    },
    {
      claim: { de: '„Zuerst a² + b² − 2ab rechnen, dann mit cos γ malnehmen.“', zh: '“先算 a² + b² − 2ab，再乘以 cos γ。”', en: '"First work out a² + b² − 2ab, then multiply by cos γ."' },
      fix: {
        de: 'Punkt vor Strich: Nur 2ab wird mit cos γ multipliziert. Bei γ = 60° käme falsch c² = 5000 m² und c ≈ 71 m heraus. Das ist unmöglich, denn AB ist mindestens 400 m − 300 m = 100 m lang.',
        zh: '先乘除后加减：只有 2ab 与 cos γ 相乘。γ = 60° 时会错误地得到 c² = 5000 m²、c ≈ 71 m。这是不可能的，因为 AB 至少有 400 m − 300 m = 100 m。',
        en: 'Multiplication comes before subtraction: only 2ab is multiplied by cos γ. At γ = 60° you would wrongly get c² = 5,000 m² and c ≈ 71 m. That is impossible, because AB is at least 400 m − 300 m = 100 m long.'
      }
    },
    {
      claim: { de: '„Bei stumpfem Winkel wird trotzdem etwas abgezogen.“', zh: '“钝角时也还是要减去一些。”', en: '"With an obtuse angle something is still subtracted."' },
      fix: {
        de: 'Dann ist cos γ negativ, und Minus mal Minus ergibt Plus. Bei γ = 120° wird 120 000 m² addiert: c ≈ 608 m und nicht 361 m.',
        zh: '这时 cos γ 是负的，负负得正。γ = 120° 时要加上 120 000 m²：c ≈ 608 m，而不是 361 m。',
        en: 'Then cos γ is negative, and minus times minus gives plus. At γ = 120°, 120,000 m² is added: c ≈ 608 m, not 361 m.'
      }
    },
    {
      claim: { de: '„Doppelter Winkel bedeutet doppelte Entfernung.“', zh: '“角加倍，距离也加倍。”', en: '"Twice the angle means twice the distance."' },
      fix: {
        de: 'Von 60° auf 120° wächst AB nur von etwa 361 m auf etwa 608 m, nicht auf 722 m. AB hängt über Kosinus und Wurzel von γ ab und ist nicht proportional zum Winkel.',
        zh: '从 60° 到 120°，AB 只从约 361 m 增大到约 608 m，而不是 722 m。AB 是通过余弦和开平方由 γ 决定的，和角并不成正比。',
        en: 'From 60° to 120°, AB grows only from about 361 m to about 608 m, not to 722 m. AB depends on γ through the cosine and a square root; it is not proportional to the angle.'
      }
    }
  ],
  life: {
    de: `**Vermessung:** Liegt ein Teich, ein Gebäude oder ein Fluss zwischen zwei Punkten, stellt man sich an einen Ort C, von dem man beide gut erreicht. Man misst die zwei Entfernungen und den Winkel dazwischen. Die dritte Seite wird dann gerechnet. Am einfachsten ist das, wenn alle drei Punkte etwa gleich hoch liegen: Dann kann man Strecken und Winkel waagerecht messen.

**Auf dem Schulhof:** Ihr könnt das selbst ausprobieren. Messt von C aus zwei Strecken mit dem Maßband und den Winkel mit einem großen Winkelmesser. Berechnet AB und messt anschließend nach. Weil Ablesefehler vorkommen, stimmen beide Werte nur ungefähr überein.

**Spaziergang mit Knick:** Gehst du 3 km geradeaus, drehst dann um 60° ab und gehst 5 km weiter, so ist der Innenwinkel am Knick 120°. Vom Start bist du dann 7 km Luftlinie entfernt, nicht 8 km.

Als Nächstes geht es darum, wie sich Längen, Flächen und Volumen beim Vergrößern verändern: in der Lektion **Ähnliche Körper: k, k², k³**.`,
    zh: `**测量工作：** 如果两点之间隔着池塘、建筑物或河流，可以站到一个能方便到达这两点的地方 C，测出两段距离和它们的夹角，第三边就能算出来。三个点的高度大致相同时最简单：这样距离和角都可以在水平方向上测量。

**在操场上：** 你们可以亲自试一试。从 C 出发用卷尺量两段距离，用大号量角器量出夹角。先算出 AB，再实地量一量。由于读数会有误差，两个结果只会大致相同。

**拐弯的散步：** 你向前走 3 km，然后转过 60°，再走 5 km，那么拐角处的内角是 120°。这时你离起点的直线距离是 7 km，而不是 8 km。

下一课研究放大时长度、面积和体积如何变化：**相似立体：k、k²、k³**。`,
    en: `**Surveying:** if a pond, a building or a river lies between two points, you stand at a place C from which both are easy to reach. You measure the two distances and the angle between them. The third side is then calculated. This is easiest if all three points are at roughly the same height: then distances and angle can be measured horizontally.

**In the schoolyard:** you can try this yourselves. From C measure two distances with a tape measure and the angle with a large protractor. Calculate AB and then measure it. Because reading errors occur, the two values agree only roughly.

**A walk with a bend:** you walk 3 km straight ahead, then turn by 60° and walk another 5 km, so the inside angle at the bend is 120°. You are then 7 km from the start as the crow flies, not 8 km.

Next you look at how lengths, areas and volumes change when something is enlarged: in the lesson **Similar solids: k, k², k³**.`
  },
  quiz: [
    {
      q: { de: 'In einem Dreieck ist a = 5 cm, b = 8 cm, und der Winkel dazwischen ist γ = 60°. Wie lang ist c?', zh: '三角形中 a = 5 cm，b = 8 cm，夹角 γ = 60°。c 有多长？', en: 'In a triangle a = 5 cm, b = 8 cm and the angle between them is γ = 60°. How long is c?' },
      options: [
        { de: '7 cm', zh: '7 cm', en: '7 cm' },
        { de: 'etwa 9,4 cm', zh: '约 9.4 cm', en: 'about 9.4 cm' },
        { de: 'etwa 11,4 cm', zh: '约 11.4 cm', en: 'about 11.4 cm' }
      ],
      answer: 0,
      explain: { de: 'c² = 25 + 64 − 2 · 5 · 8 · 0,5 = 49 (in cm²), also c = 7 cm. 9,4 cm wäre der Wert für 90°, 11,4 cm entsteht mit falschem Vorzeichen.', zh: 'c² = 25 + 64 − 2 · 5 · 8 · 0.5 = 49（单位 cm²），所以 c = 7 cm。9.4 cm 是 90° 时的值，11.4 cm 是符号弄错的结果。', en: 'c² = 25 + 64 − 2 · 5 · 8 · 0.5 = 49 (in cm²), so c = 7 cm. 9.4 cm would be the value for 90°, 11.4 cm comes from a wrong sign.' }
    },
    {
      q: { de: 'Ein Dreieck hat a = 3 cm, b = 4 cm und c = 6 cm. Wie ist der Winkel γ gegenüber von c?', zh: '一个三角形 a = 3 cm，b = 4 cm，c = 6 cm。c 所对的角 γ 是什么角？', en: 'A triangle has a = 3 cm, b = 4 cm and c = 6 cm. What kind of angle is γ, opposite c?' },
      options: [
        { de: 'stumpf', zh: '钝角', en: 'obtuse' },
        { de: 'ein rechter Winkel', zh: '直角', en: 'a right angle' },
        { de: 'spitz', zh: '锐角', en: 'acute' }
      ],
      answer: 0,
      explain: { de: 'cos γ = (9 + 16 − 36) : (2 · 3 · 4) = −11 : 24. Der Kosinus ist negativ, also ist γ größer als 90°.', zh: 'cos γ = (9 + 16 − 36) ÷ (2 · 3 · 4) = −11 ÷ 24。余弦是负的，所以 γ 大于 90°。', en: 'cos γ = (9 + 16 − 36) ÷ (2 · 3 · 4) = −11 ÷ 24. The cosine is negative, so γ is greater than 90°.' }
    },
    {
      q: { de: 'CA = 400 m und CB = 300 m bleiben gleich. Der Winkel γ wächst von 30° auf 150°. Was passiert mit AB?', zh: 'CA = 400 m、CB = 300 m 保持不变，角 γ 从 30° 增大到 150°。AB 会怎样？', en: 'CA = 400 m and CB = 300 m stay the same. The angle γ grows from 30° to 150°. What happens to AB?' },
      options: [
        { de: 'AB wird die ganze Zeit länger.', zh: 'AB 一直变长。', en: 'AB gets longer all the time.' },
        { de: 'AB wird erst länger, ab 90° wieder kürzer.', zh: 'AB 先变长，过了 90° 又变短。', en: 'AB gets longer at first and shorter again beyond 90°.' },
        { de: 'AB bleibt 500 m.', zh: 'AB 一直是 500 m。', en: 'AB stays 500 m.' }
      ],
      answer: 0,
      explain: { de: 'cos γ nimmt von 30° bis 150° ständig ab. Deshalb wird von a² + b² immer weniger abgezogen und später immer mehr dazugezählt.', zh: '从 30° 到 150°，cos γ 一直减小。所以从 a² + b² 里减去的越来越少，之后加上的越来越多。', en: 'From 30° to 150°, cos γ keeps decreasing. So less and less is subtracted from a² + b², and later more and more is added.' }
    }
  ],
  ledger: [
    { v: 410, calc: () => Math.round(Math.sqrt(250000 - 240000 * Math.cos(70 * Math.PI / 180))), note: 'AB at 70°' },
    { v: 205, calc: () => Math.round(Math.sqrt(250000 - 240000 * Math.cos(30 * Math.PI / 180))), note: 'AB at 30°' },
    { v: 0.866, calc: () => Math.round(Math.cos(30 * Math.PI / 180) * 1000) / 1000, note: 'cos 30°' },
    { v: 361, calc: () => Math.round(Math.sqrt(130000)), note: 'AB at 60°' },
    { v: 500, calc: () => Math.sqrt(250000), note: 'AB at 90°' },
    { v: 608, calc: () => Math.round(Math.sqrt(370000)), note: 'AB at 120°' },
    { v: 677, calc: () => Math.round(Math.sqrt(250000 - 240000 * Math.cos(150 * Math.PI / 180))), note: 'AB at 150°' },
    { v: 90000, calc: () => 300 ** 2, note: 'a²' },
    { v: 160000, calc: () => 400 ** 2, note: 'b²' },
    { v: 250000, calc: () => 300 ** 2 + 400 ** 2, note: 'a² + b²' },
    { v: 240000, calc: () => 2 * 300 * 400, note: '2ab' },
    { v: 120000, calc: () => 2 * 300 * 400 * 0.5, note: '2ab · 0.5' },
    { v: 370000, calc: () => 250000 + 120000, note: 'c² at 120°' },
    { v: 130000, calc: () => 250000 - 120000, note: 'c² at 60°' },
    { v: 5000, calc: () => (250000 - 240000) * 0.5, note: 'wrong order c²' },
    { v: 71, calc: () => Math.round(Math.sqrt(5000)), note: 'wrong order c' },
    { v: 100, calc: () => 400 - 300, note: 'minimum AB' },
    { v: 700, calc: () => 400 + 300, note: 'maximum AB' },
    { v: 722, calc: () => 2 * 361, note: 'wrong doubled' },
    { v: 7, calc: () => Math.sqrt(3 * 3 + 5 * 5 - 2 * 3 * 5 * Math.cos(2 * Math.PI / 3)), note: 'walk distance (km)' },
    { v: 8, calc: () => 3 + 5, note: 'walk path length' },
    { v: 7, calc: () => Math.sqrt(25 + 64 - 40), note: 'quiz 1' },
    { v: 25, calc: () => 5 ** 2, note: 'quiz 1 a²' },
    { v: 64, calc: () => 8 ** 2, note: 'quiz 1 b²' },
    { v: 49, calc: () => 25 + 64 - 40, note: 'quiz 1 c²' },
    { v: 9.4, calc: () => Math.round(Math.sqrt(89) * 10) / 10, note: 'quiz 1 wrong 90°' },
    { v: 11.4, calc: () => Math.round(Math.sqrt(129) * 10) / 10, note: 'quiz 1 wrong sign' },
    { v: 9, calc: () => 3 ** 2, note: 'quiz 2' },
    { v: 16, calc: () => 4 ** 2, note: 'quiz 2' },
    { v: 36, calc: () => 6 ** 2, note: 'quiz 2' },
    { v: 11, calc: () => 36 - 9 - 16, note: 'quiz 2 numerator' },
    { v: 24, calc: () => 2 * 3 * 4, note: 'quiz 2 denominator' }
  ]
});
