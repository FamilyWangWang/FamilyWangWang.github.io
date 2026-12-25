/* V-D19 · Wissen: Kleinste Quadrate als Projektion / 最小二乘法就是投影 / Least squares as a projection */
Lab.deep({
  id: 'V-D19',
  lead: {
    de: 'Drei Messpunkte, keine Gerade passt genau. Die [[kleinste_quadrate|Methode der kleinsten Quadrate]] wählt die beste, und dahinter steckt Geometrie: Man **fällt das Lot** von einem Punkt im Raum auf eine Ebene.',
    zh: '三个测量点，没有一条直线能完全吻合。[[kleinste_quadrate]]选出最好的那一条，它背后是几何：从空间中的一点向一个平面**作垂线**。',
    en: 'Three data points, and no line fits exactly. The [[kleinste_quadrate|method of least squares]] picks the best one, and behind it lies geometry: you **drop a perpendicular** from a point in space onto a plane.'
  },
  seen: {
    de: `Die Messreihe A bestand aus den Punkten (1 | 1), (2 | 3) und (3 | 2). Mit den Reglern **Steigung m** und **y-Achsenabschnitt c** hast du die Gerade y = m · x + c verschoben. Die roten gestrichelten Strecken zeigten die senkrechten Abstände (in y-Richtung) zwischen Messpunkt und Gerade. Das Labor hat ihre Quadrate addiert und außerdem zwei Zahlen r⃗ · a⃗ und r⃗ · b⃗ angezeigt. Drei Einstellungen im Vergleich:

<table><tr><th>Gerade</th><th>Fehlerquadratsumme</th><th>r⃗ · a⃗</th><th>r⃗ · b⃗</th></tr><tr><td>y = 2</td><td>2,00</td><td>0</td><td>1,00</td></tr><tr><td>y = x</td><td>2,00</td><td>0</td><td>−1,00</td></tr><tr><td>y = 0,5 · x + 1</td><td>1,50</td><td>0</td><td>0</td></tr></table>

Dann wurden die drei y-Werte zu **einem** Pfeil y⃗ = (1 | 3 | 2) im Raum. Jede Gerade lieferte einen zweiten Pfeil ŷ (sprich „y Dach“) mit den drei Werten, die auf der Geraden liegen. Alle möglichen ŷ lagen in der blauen Ebene. Die rote Strecke von der Spitze von ŷ zur Spitze von y⃗ war der Fehlervektor r⃗ = y⃗ − ŷ.

Schließlich hast du Messreihe B mit y⃗ = (0 | 2 | 1) geprüft. Die beste Gerade war y = 0,5 · x. Dort standen wieder beide Skalarprodukte auf 0, und die Fehlerquadratsumme war 1,50.`,
    zh: `数据组 A 由点 (1 | 1)、(2 | 3)、(3 | 2) 组成。你用滑块**斜率 m** 和 **y 轴截距 c** 移动直线 y = m · x + c。红色虚线段表示测量点与直线之间的竖直距离（沿 y 方向）。实验室把它们的平方加起来，还显示了两个数 r⃗ · a⃗ 和 r⃗ · b⃗。比较三种设置：

<table><tr><th>直线</th><th>误差平方和</th><th>r⃗ · a⃗</th><th>r⃗ · b⃗</th></tr><tr><td>y = 2</td><td>2.00</td><td>0</td><td>1.00</td></tr><tr><td>y = x</td><td>2.00</td><td>0</td><td>−1.00</td></tr><tr><td>y = 0.5 · x + 1</td><td>1.50</td><td>0</td><td>0</td></tr></table>

接着，三个 y 值变成了空间中的**一个**箭头 y⃗ = (1 | 3 | 2)。每条直线给出第二个箭头 ŷ（读作“y 帽”），它由直线上的三个值组成。所有可能的 ŷ 都在蓝色平面内。从 ŷ 的箭头尖到 y⃗ 的箭头尖的红色线段就是误差向量 r⃗ = y⃗ − ŷ。

最后你用数据组 B 检验，这时 y⃗ = (0 | 2 | 1)。最佳直线是 y = 0.5 · x。此时两个数量积又都是 0，误差平方和是 1.50。`,
    en: `Data set A consisted of the points (1 | 1), (2 | 3) and (3 | 2). With the sliders **Slope m** and **Intercept c** you moved the line y = m · x + c. The red dashed segments showed the vertical distances (in the y direction) between data point and line. The lab added up their squares and also displayed two numbers, r⃗ · a⃗ and r⃗ · b⃗. Three settings compared:

<table><tr><th>line</th><th>sum of squared errors</th><th>r⃗ · a⃗</th><th>r⃗ · b⃗</th></tr><tr><td>y = 2</td><td>2.00</td><td>0</td><td>1.00</td></tr><tr><td>y = x</td><td>2.00</td><td>0</td><td>−1.00</td></tr><tr><td>y = 0.5 · x + 1</td><td>1.50</td><td>0</td><td>0</td></tr></table>

Then the three y values became **one** arrow y⃗ = (1 | 3 | 2) in space. Every line gave a second arrow ŷ (read "y hat") made of the three values lying on the line. All possible ŷ were in the blue plane. The red segment from the tip of ŷ to the tip of y⃗ was the error vector r⃗ = y⃗ − ŷ.

Finally you checked data set B with y⃗ = (0 | 2 | 1). The best line was y = 0.5 · x. There both dot products were 0 again, and the sum of squared errors was 1.50.`
  },
  why: {
    de: `**Warum Quadrate?** Würde man die Fehler einfach addieren, könnten sich große positive und große negative gegenseitig aufheben. Quadrate sind nie negativ, und große Abweichungen zählen besonders stark. Außerdem ist r₁² + r₂² + r₃² genau das Quadrat der Länge von r⃗. „Kleinste Fehlerquadratsumme“ heißt also: **kürzester Fehlervektor**.

**Warum eine Ebene?** An der Stelle x liefert die Gerade den Wert m · x + c. Für x = 1, 2, 3 ergibt das

ŷ = c · (1 | 1 | 1) + m · (1 | 2 | 3) = c · a⃗ + m · b⃗.

Die Vektoren a⃗ und b⃗ sind nicht parallel. Lässt man c und m alle Zahlen durchlaufen, erhält man deshalb eine ganze Ebene durch den Ursprung. Die Aufgabe lautet jetzt: Welcher Punkt dieser Ebene liegt am nächsten an der Spitze von y⃗?

**Warum senkrecht?** Stell dir eine Lampe im Zimmer vor. Der kürzeste Weg von ihr zum Fußboden führt senkrecht nach unten. So beweist man das: Sei ŷ ein Punkt der Ebene, für den r⃗ = y⃗ − ŷ [[orthogonal|senkrecht]] auf der Ebene steht. Nimm irgendeinen anderen Punkt ŷ + d⃗ der Ebene, d⃗ ist also ein Vektor in der Ebene. Der neue Fehlervektor ist r⃗ − d⃗, und

|r⃗ − d⃗|² = |r⃗|² − 2 · r⃗ · d⃗ + |d⃗|² = |r⃗|² + |d⃗|².

Das mittlere Glied fällt weg, weil r⃗ · d⃗ = 0 ist. Dies ist der [[satz_des_pythagoras|Satz des Pythagoras]]. Wegen |d⃗|² > 0 ist jeder andere Punkt schlechter. Die beste Lösung ist also die [[orthogonale_projektion]] von y⃗ auf die Ebene.

**Warum genügen zwei Bedingungen?** Jeder Vektor der Ebene ist eine Kombination von a⃗ und b⃗. Steht r⃗ auf diesen beiden senkrecht, so steht r⃗ auch auf jeder Kombination senkrecht.`,
    zh: `**为什么用平方？** 如果把误差直接相加，大的正误差和大的负误差可能互相抵消。平方不会是负数，而且大的偏差权重特别大。此外，r₁² + r₂² + r₃² 正好是 r⃗ 长度的平方。所以“误差平方和最小”就是：**误差向量最短**。

**为什么是一个平面？** 在 x 处，直线给出的值是 m · x + c。对 x = 1、2、3 得到

ŷ = c · (1 | 1 | 1) + m · (1 | 2 | 3) = c · a⃗ + m · b⃗。

向量 a⃗ 和 b⃗ 不平行。让 c 和 m 取遍所有的数，就得到一个过原点的整个平面。现在问题变成：这个平面上哪一点离 y⃗ 的箭头尖最近？

**为什么垂直？** 想象房间里的一盏灯。从灯到地板的最短路径是竖直向下的。证明如下：设 ŷ 是平面上的一点，使 r⃗ = y⃗ − ŷ 与平面[[orthogonal]]。再任取平面上另一点 ŷ + d⃗，其中 d⃗ 是平面内的向量。新的误差向量是 r⃗ − d⃗，并且

|r⃗ − d⃗|² = |r⃗|² − 2 · r⃗ · d⃗ + |d⃗|² = |r⃗|² + |d⃗|²。

中间一项消失，因为 r⃗ · d⃗ = 0。这就是[[satz_des_pythagoras]]。由于 |d⃗|² > 0，其他任何一点都更差。所以最好的解就是 y⃗ 在平面上的[[orthogonale_projektion]]。

**为什么两个条件就够了？** 平面内的每个向量都是 a⃗ 和 b⃗ 的组合。如果 r⃗ 与这两个向量垂直，它就与它们的任何组合都垂直。`,
    en: `**Why squares?** If you simply added the errors, large positive and large negative ones could cancel each other. Squares are never negative, and large deviations count especially strongly. Besides, r₁² + r₂² + r₃² is exactly the square of the length of r⃗. So "smallest sum of squared errors" means: **shortest error vector**.

**Why a plane?** At the position x the line gives the value m · x + c. For x = 1, 2, 3 this yields

ŷ = c · (1 | 1 | 1) + m · (1 | 2 | 3) = c · a⃗ + m · b⃗.

The vectors a⃗ and b⃗ are not parallel. So if c and m run through all numbers, you get a whole plane through the origin. The task is now: which point of this plane is closest to the tip of y⃗?

**Why perpendicular?** Picture a lamp in a room. The shortest way from it to the floor goes straight down. Here is the proof: let ŷ be a point of the plane for which r⃗ = y⃗ − ŷ is [[orthogonal|perpendicular]] to the plane. Take any other point ŷ + d⃗ of the plane, so d⃗ is a vector within the plane. The new error vector is r⃗ − d⃗, and

|r⃗ − d⃗|² = |r⃗|² − 2 · r⃗ · d⃗ + |d⃗|² = |r⃗|² + |d⃗|².

The middle term drops out because r⃗ · d⃗ = 0. This is [[satz_des_pythagoras|Pythagoras’ theorem]]. Since |d⃗|² > 0, every other point is worse. So the best solution is the [[orthogonale_projektion|orthogonal projection]] of y⃗ onto the plane.

**Why are two conditions enough?** Every vector in the plane is a combination of a⃗ and b⃗. If r⃗ is perpendicular to these two, it is also perpendicular to every combination of them.`
  },
  formula: {
    intro: {
      de: 'Setzt man r⃗ = y⃗ − c · a⃗ − m · b⃗ in r⃗ · a⃗ = 0 und r⃗ · b⃗ = 0 ein, entstehen die **Normalgleichungen**. Mit a⃗ · a⃗ = 3, a⃗ · b⃗ = 6 und b⃗ · b⃗ = 14 (für x = 1, 2, 3) sind es zwei lineare Gleichungen für c und m.',
      zh: '把 r⃗ = y⃗ − c · a⃗ − m · b⃗ 代入 r⃗ · a⃗ = 0 和 r⃗ · b⃗ = 0，就得到**法方程**。由于 a⃗ · a⃗ = 3、a⃗ · b⃗ = 6、b⃗ · b⃗ = 14（对 x = 1、2、3），这是关于 c 和 m 的两个线性方程。',
      en: 'Putting r⃗ = y⃗ − c · a⃗ − m · b⃗ into r⃗ · a⃗ = 0 and r⃗ · b⃗ = 0 gives the **normal equations**. With a⃗ · a⃗ = 3, a⃗ · b⃗ = 6 and b⃗ · b⃗ = 14 (for x = 1, 2, 3) these are two linear equations for c and m.'
    },
    eq: '3c + 6m = y₁ + y₂ + y₃    6c + 14m = y₁ + 2y₂ + 3y₃',
    read: {
      de: 'Drei c plus sechs m ist die Summe der y-Werte. Sechs c plus vierzehn m ist die Summe der Produkte aus x und y.',
      zh: '三个 c 加六个 m 等于各 y 值之和；六个 c 加十四个 m 等于各个 x 与 y 乘积之和。',
      en: 'Three c plus six m is the sum of the y values. Six c plus fourteen m is the sum of the products of x and y.'
    },
    symbols: [
      ['m', { de: 'Steigung der gesuchten Geraden', zh: '所求直线的斜率', en: 'slope of the wanted line' }],
      ['c', { de: 'y-Achsenabschnitt der Geraden', zh: '直线的 y 轴截距', en: 'y-intercept of the line' }],
      ['y₁, y₂, y₃', { de: 'Messwerte an den Stellen x = 1, 2, 3 (ohne Einheit)', zh: '在 x = 1、2、3 处的测量值（无单位）', en: 'measured values at x = 1, 2, 3 (no unit)' }]
    ],
    example: {
      de: `**Messreihe A**, y⃗ = (1 | 3 | 2): 3c + 6m = 6 und 6c + 14m = 13. Zieh das Doppelte der ersten Gleichung von der zweiten ab: 2m = 1, also **m = 0,5**. Dann ist 3c = 6 − 3 = 3, also **c = 1**.

Probe: ŷ = (1,5 | 2 | 2,5), r⃗ = (−0,5 | 1 | −0,5), |r⃗|² = 0,25 + 1 + 0,25 = 1,5.

**Messreihe B**, y⃗ = (0 | 2 | 1): 3c + 6m = 3 und 6c + 14m = 7. Ebenso folgt 2m = 1, also m = 0,5 und c = 0.`,
      zh: `**数据组 A**，y⃗ = (1 | 3 | 2)：3c + 6m = 6，6c + 14m = 13。用第二个方程减去第一个的两倍：2m = 1，所以 **m = 0.5**。于是 3c = 6 − 3 = 3，所以 **c = 1**。

验算：ŷ = (1.5 | 2 | 2.5)，r⃗ = (−0.5 | 1 | −0.5)，|r⃗|² = 0.25 + 1 + 0.25 = 1.5。

**数据组 B**，y⃗ = (0 | 2 | 1)：3c + 6m = 3，6c + 14m = 7。同样得 2m = 1，所以 m = 0.5，c = 0。`,
      en: `**Data set A**, y⃗ = (1 | 3 | 2): 3c + 6m = 6 and 6c + 14m = 13. Subtract twice the first equation from the second: 2m = 1, so **m = 0.5**. Then 3c = 6 − 3 = 3, so **c = 1**.

Check: ŷ = (1.5 | 2 | 2.5), r⃗ = (−0.5 | 1 | −0.5), |r⃗|² = 0.25 + 1 + 0.25 = 1.5.

**Data set B**, y⃗ = (0 | 2 | 1): 3c + 6m = 3 and 6c + 14m = 7. In the same way 2m = 1, so m = 0.5 and c = 0.`
    },
    deeper: {
      de: 'Ganz ohne Geometrie, für Messreihe A: Schreibe c = 1 + u und m = 0,5 + v. Die drei Fehler sind dann −0,5 − u − v, 1 − u − 2v und −0,5 − u − 3v. Quadriert und addiert ergibt das die Fehlerquadratsumme 1,5 + 3u² + 12uv + 14v² = 1,5 + 3 · (u + 2v)² + 2v². Die beiden letzten Glieder sind nie negativ und nur für u = v = 0 gleich 0. Das Minimum 1,5 wird also genau einmal angenommen.',
      zh: '不用几何也可以，以数据组 A 为例：令 c = 1 + u，m = 0.5 + v。三个误差就是 −0.5 − u − v、1 − u − 2v 和 −0.5 − u − 3v。平方后相加，得到误差平方和 1.5 + 3u² + 12uv + 14v² = 1.5 + 3 · (u + 2v)² + 2v²。后两项不会是负数，而且只有当 u = v = 0 时才同时为 0。所以最小值 1.5 恰好只在一处取到。',
      en: 'Without any geometry, for data set A: write c = 1 + u and m = 0.5 + v. The three errors are then −0.5 − u − v, 1 − u − 2v and −0.5 − u − 3v. Squaring and adding them gives the sum of squared errors 1.5 + 3u² + 12uv + 14v² = 1.5 + 3 · (u + 2v)² + 2v². The last two terms are never negative and both are 0 only for u = v = 0. So the minimum 1.5 is reached exactly once.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wenn die Summe der Fehler 0 ist, ist die Gerade die beste.“', zh: '“只要误差之和为 0，直线就是最好的。”', en: '"If the errors add up to 0, the line is the best one."' },
      fix: {
        de: 'Das ist nur eine der beiden Bedingungen. Bei Messreihe A haben auch y = 2 und y = x die Fehlersumme 0, aber die Fehlerquadratsumme 2 statt 1,5. Erst wenn zusätzlich r⃗ · b⃗ = 0 ist, steht r⃗ senkrecht auf der ganzen Ebene.',
        zh: '这只是两个条件中的一个。对数据组 A，y = 2 和 y = x 的误差之和也是 0，但误差平方和是 2 而不是 1.5。只有再加上 r⃗ · b⃗ = 0，r⃗ 才与整个平面垂直。',
        en: 'That is only one of the two conditions. For data set A, y = 2 and y = x also have error sum 0, but their sum of squared errors is 2 instead of 1.5. Only when r⃗ · b⃗ = 0 as well is r⃗ perpendicular to the whole plane.'
      }
    },
    {
      claim: { de: '„Man misst die Abstände senkrecht zur Geraden.“', zh: '“距离要垂直于直线来量。”', en: '"The distances are measured at right angles to the line."' },
      fix: {
        de: 'Hier werden die Abstände **in y-Richtung** gemessen, denn die x-Werte gelten als fest und nur die y-Werte als fehlerbehaftet. Der rechte Winkel steckt woanders: Bei der besten Geraden steht im Raum der Vektor r⃗ senkrecht auf der blauen Ebene, nicht die roten Strecken auf der Geraden.',
        zh: '这里的距离是**沿 y 方向**量的，因为把 x 值看作确定的，只有 y 值带误差。直角在别处：对最佳直线，在空间中向量 r⃗ 垂直于蓝色平面，而不是红色线段垂直于直线。',
        en: 'Here the distances are measured **in the y direction**, because the x values are taken as fixed and only the y values carry errors. The right angle is elsewhere: for the best line, in space the vector r⃗ is perpendicular to the blue plane, not the red segments to the line.'
      }
    },
    {
      claim: { de: '„Die beste Gerade muss durch möglichst viele Messpunkte gehen.“', zh: '“最好的直线应当经过尽可能多的测量点。”', en: '"The best line must pass through as many data points as possible."' },
      fix: {
        de: 'Bei Messreihe A geht y = 0,5 · x + 1 durch keinen einzigen Punkt. Die Gerade y = x geht durch (1 | 1) und ist trotzdem schlechter. Gezählt werden die Quadrate der Abstände, nicht die Treffer.',
        zh: '对数据组 A，y = 0.5 · x + 1 一个点也没经过。直线 y = x 经过 (1 | 1)，却更差。要看的是距离的平方，而不是“命中”了几个点。',
        en: 'For data set A, y = 0.5 · x + 1 passes through not a single point. The line y = x passes through (1 | 1) and is still worse. What counts is the squares of the distances, not the number of hits.'
      }
    }
  ],
  life: {
    de: `**Taschenrechner und Tabellenprogramme:** Die lineare Regression (Trendgerade) beruht auf genau dieser Methode, nur mit viel mehr Messpunkten. Aus der Ebene in ℝ³ wird dann eine Ebene in einem Raum mit so vielen Dimensionen, wie es Messwerte gibt.

**Astronomie:** Legendre veröffentlichte die Methode 1805, Gauß begründete sie 1809 in seinem Werk über die Bahnen der Himmelskörper. Dort geht es darum, aus vielen nicht ganz genauen Beobachtungen eine Bahn zu bestimmen.

**Satellitennavigation:** Empfängt ein Gerät mehr Satelliten als nötig, widersprechen sich die Messungen leicht. Ausgleichsrechnungen, die auf kleinsten Quadraten aufbauen, liefern eine passende Position.

In der nächsten Lektion **„Hauptachsen: das schiefe Ellipsoid gerade rücken“** spielen rechte Winkel wieder die Hauptrolle: Du suchst zueinander senkrechte Richtungen, in denen eine Gleichung besonders einfach wird.`,
    zh: `**计算器和电子表格：** 线性回归（趋势线）用的正是这个方法，只是测量点多得多。ℝ³ 里的平面这时变成一个空间里的平面，这个空间的维数等于测量值的个数。

**天文学：** 勒让德于 1805 年发表了这一方法，高斯于 1809 年在关于天体轨道的著作中为它给出了理论依据。那里的任务是从许多不完全精确的观测中确定一条轨道。

**卫星导航：** 当接收机收到的卫星多于所需时，各个测量值会略有矛盾。以最小二乘为基础的平差计算给出一个合适的位置。

下一课**“主轴：把斜椭球摆正”**里，直角又是主角：你要寻找彼此垂直的方向，让一个方程变得特别简单。`,
    en: `**Calculators and spreadsheets:** linear regression (the trend line) rests on exactly this method, only with many more data points. The plane in ℝ³ then becomes a plane in a space with as many dimensions as there are measured values.

**Astronomy:** Legendre published the method in 1805, and Gauss gave it a theoretical basis in 1809 in his work on the orbits of heavenly bodies. The task there is to determine an orbit from many observations that are not quite exact.

**Satellite navigation:** if a receiver picks up more satellites than it needs, the measurements contradict each other slightly. Adjustment calculations built on least squares give a suitable position.

In the next lesson, **"Principal axes: straightening a tilted ellipsoid"**, right angles play the leading part again: you look for mutually perpendicular directions in which an equation becomes especially simple.`
  },
  quiz: [
    {
      q: { de: 'Für die x-Werte 1, 2, 3: Welcher Vektor kann der Fehlervektor r⃗ einer Ausgleichsgeraden (kleinste Quadrate) sein?', zh: '对于 x 值 1、2、3：下列哪个向量可能是最小二乘直线的误差向量 r⃗？', en: 'For the x values 1, 2, 3: which vector can be the error vector r⃗ of a least-squares line?' },
      options: [
        { de: '(1 | −2 | 1)', zh: '(1 | −2 | 1)', en: '(1 | −2 | 1)' },
        { de: '(1 | 0 | −1)', zh: '(1 | 0 | −1)', en: '(1 | 0 | −1)' },
        { de: '(1 | 1 | 1)', zh: '(1 | 1 | 1)', en: '(1 | 1 | 1)' },
        { de: '(−1 | 1 | 0)', zh: '(−1 | 1 | 0)', en: '(−1 | 1 | 0)' }
      ],
      answer: 0,
      explain: { de: 'r⃗ muss auf (1 | 1 | 1) und auf (1 | 2 | 3) senkrecht stehen. Nur (1 | −2 | 1) erfüllt beides: 1 − 2 + 1 = 0 und 1 − 4 + 3 = 0.', zh: 'r⃗ 必须同时垂直于 (1 | 1 | 1) 和 (1 | 2 | 3)。只有 (1 | −2 | 1) 两者都满足：1 − 2 + 1 = 0，1 − 4 + 3 = 0。', en: 'r⃗ must be perpendicular to both (1 | 1 | 1) and (1 | 2 | 3). Only (1 | −2 | 1) satisfies both: 1 − 2 + 1 = 0 and 1 − 4 + 3 = 0.' }
    },
    {
      q: { de: 'Messpunkte (1 | 1), (2 | 2), (3 | 6). Welche Gerade hat die kleinste Fehlerquadratsumme?', zh: '测量点 (1 | 1)、(2 | 2)、(3 | 6)。哪条直线的误差平方和最小？', en: 'Data points (1 | 1), (2 | 2), (3 | 6). Which line has the smallest sum of squared errors?' },
      options: [
        { de: 'y = 2,5 · x − 2', zh: 'y = 2.5 · x − 2', en: 'y = 2.5 · x − 2' },
        { de: 'y = 3 · x − 3', zh: 'y = 3 · x − 3', en: 'y = 3 · x − 3' },
        { de: 'y = 2,5 · x − 1,5', zh: 'y = 2.5 · x − 1.5', en: 'y = 2.5 · x − 1.5' },
        { de: 'y = 2 · x − 1', zh: 'y = 2 · x − 1', en: 'y = 2 · x − 1' }
      ],
      answer: 0,
      explain: { de: 'Normalgleichungen: 3c + 6m = 9 und 6c + 14m = 23, also 2m = 5, m = 2,5 und c = −2. Bei y = 3 · x − 3 ist zwar die Fehlersumme 0, aber r⃗ · b⃗ nicht.', zh: '法方程：3c + 6m = 9，6c + 14m = 23，所以 2m = 5，m = 2.5，c = −2。y = 3 · x − 3 的误差之和虽然是 0，但 r⃗ · b⃗ 不是。', en: 'Normal equations: 3c + 6m = 9 and 6c + 14m = 23, so 2m = 5, m = 2.5 and c = −2. For y = 3 · x − 3 the error sum is 0, but r⃗ · b⃗ is not.' }
    },
    {
      q: { de: 'Alle drei Messwerte y werden um 2 vergrößert, die x-Werte bleiben 1, 2, 3. Wie ändert sich die Ausgleichsgerade?', zh: '三个测量值 y 都增加 2，x 值仍为 1、2、3。最小二乘直线怎样变化？', en: 'All three measured values y are increased by 2, the x values stay 1, 2, 3. How does the least-squares line change?' },
      options: [
        { de: 'c wächst um 2, m bleibt gleich.', zh: 'c 增加 2，m 不变。', en: 'c grows by 2, m stays the same.' },
        { de: 'm wächst um 2, c bleibt gleich.', zh: 'm 增加 2，c 不变。', en: 'm grows by 2, c stays the same.' },
        { de: 'm und c wachsen beide um 2.', zh: 'm 和 c 都增加 2。', en: 'm and c both grow by 2.' },
        { de: 'Die Gerade bleibt gleich.', zh: '直线不变。', en: 'The line stays the same.' }
      ],
      answer: 0,
      explain: { de: 'y⃗ wird zu y⃗ + 2 · a⃗. Der Zusatz liegt in der Ebene, also wird ŷ zu ŷ + 2 · a⃗ und r⃗ bleibt gleich. Nur c wächst um 2.', zh: 'y⃗ 变成 y⃗ + 2 · a⃗。增加的部分在平面内，所以 ŷ 变成 ŷ + 2 · a⃗，r⃗ 不变。只有 c 增加 2。', en: 'y⃗ becomes y⃗ + 2 · a⃗. The added part lies in the plane, so ŷ becomes ŷ + 2 · a⃗ and r⃗ stays the same. Only c grows by 2.' }
    }
  ],
  ledger: [
    { v: 2, calc: () => [1, 3, 2].reduce((q, y) => q + (y - 2) ** 2, 0), note: 'q for y = 2 (also y = x)' },
    { v: 1, calc: () => -1 * 1 + 1 * 2 + 0 * 3, note: 'r·b for y = 2' },
    { v: -1, calc: () => 0 * 1 + 1 * 2 - 1 * 3, note: 'r·b for y = x' },
    { v: 1.5, calc: () => [[1, 3, 2, 1], [0, 2, 1, 0]].map(([y1, y2, y3, c]) => [y1, y2, y3].reduce((q, y, i) => q + (y - 0.5 * (i + 1) - c) ** 2, 0)).reduce((a, b) => Math.max(a, b)), note: 'minimum q, sets A and B' },
    { v: 3, calc: () => 1 + 1 + 1, note: 'a·a' },
    { v: 6, calc: () => 1 + 2 + 3, note: 'a·b; also sum y of set A' },
    { v: 14, calc: () => 1 + 4 + 9, note: 'b·b' },
    { v: 13, calc: () => 1 + 6 + 6, note: 'sum x·y set A' },
    { v: 0.5, calc: () => (13 - 2 * 6) / 2, note: 'm set A' },
    { v: 1, calc: () => (6 - 6 * 0.5) / 3, note: 'c set A' },
    { v: 2.5, calc: () => 0.5 * 3 + 1, note: 'third component of y hat' },
    { v: 0.25, calc: () => 0.5 ** 2, note: 'squared residual' },
    { v: 7, calc: () => 0 + 4 + 3, note: 'sum x·y set B' },
    { v: 9, calc: () => 1 + 2 + 6, note: 'quiz 2: sum y' },
    { v: 23, calc: () => 1 + 4 + 18, note: 'quiz 2: sum x·y' },
    { v: -2, calc: () => (9 - 6 * 2.5) / 3, note: 'quiz 2: c' }
  ]
});
