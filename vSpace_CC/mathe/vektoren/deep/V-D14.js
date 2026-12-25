/* V-D14 · Wissen: Das Gauß-Verfahren / 高斯消元法 / Gaussian elimination */
Lab.deep({
  id: 'V-D14',
  lead: {
    de: 'Das [[gauss_verfahren|Gauß-Verfahren]] formt ein [[lgs|lineares Gleichungssystem]] Schritt für Schritt in eine Stufenform um: Gibt es genau eine Lösung, enthält dann jede der drei Zeilen eine Unbekannte weniger als die vorige. Dabei ändern sich die Gleichungen und ihre Ebenen, die **Lösungsmenge** aber nicht.',
    zh: '[[gauss_verfahren|高斯消元法]]一步步地把[[lgs]]化成阶梯形：如果恰有一个解，那么这时三行中每一行都比上一行少一个未知数。在这个过程中，方程和对应的平面在改变，**解集**却不变。',
    en: '[[gauss_verfahren|Gaussian elimination]] transforms a [[lgs|system of linear equations]] step by step into echelon form: if there is exactly one solution, each of the three rows then has one unknown fewer than the one before. The equations and their planes change, but the **solution set** does not.'
  },
  seen: {
    de: `Am Anfang (Schritt 0) standen im Labor drei Ebenen, eine rote, eine blaue und eine grüne:

E1: x₁ + x₂ + x₃ = 4
E2: x₁ − x₂ + 2x₃ = 4
E3: 2x₁ + x₂ − x₃ = 1

Sie schneiden sich in genau einem Punkt S (1 | 1 | 2), der schwarzen Kugel.

Im ersten Schritt hast du E2 − E1 gerechnet. Aus E2 wurde E2': −2x₂ + x₃ = 0. Die blaue Ebene hat sich gedreht und liegt nun parallel zur x₁-Achse. Im zweiten Schritt wurde mit E3 − 2 · E1 aus E3 die Gleichung E3': −x₂ − 3x₃ = −7. Im dritten Schritt ergab 2 · E3' − E2' die Zeile E3'': −7x₃ = −14, also eine waagerechte grüne Ebene in der Höhe 2. Im vierten Schritt hast du rückwärts eingesetzt.

<table><tr><th>Schritt</th><th>zweite Zeile</th><th>dritte Zeile</th></tr><tr><td>0</td><td>x₁ − x₂ + 2x₃ = 4</td><td>2x₁ + x₂ − x₃ = 1</td></tr><tr><td>1</td><td>−2x₂ + x₃ = 0</td><td>2x₁ + x₂ − x₃ = 1</td></tr><tr><td>2</td><td>−2x₂ + x₃ = 0</td><td>−x₂ − 3x₃ = −7</td></tr><tr><td>3</td><td>−2x₂ + x₃ = 0</td><td>−7x₃ = −14</td></tr><tr><td>4</td><td>x₂ = 1</td><td>x₃ = 2</td></tr></table>

Die erste Zeile blieb bis Schritt 3 unverändert und hieß am Ende x₁ = 1. In jedem Schritt blieb die schwarze Kugel an derselben Stelle.`,
    zh: `一开始（第 0 步），实验室里有三个平面，分别是红色、蓝色和绿色：

E1: x₁ + x₂ + x₃ = 4
E2: x₁ − x₂ + 2x₃ = 4
E3: 2x₁ + x₂ − x₃ = 1

它们恰好交于一点 S (1 | 1 | 2)，也就是那个黑色小球。

第一步你做了 E2 − E1。E2 变成了 E2'：−2x₂ + x₃ = 0。蓝色平面转动了，现在平行于 x₁ 轴。第二步用 E3 − 2 · E1，把 E3 变成了 E3'：−x₂ − 3x₃ = −7。第三步 2 · E3' − E2' 给出 E3''：−7x₃ = −14，也就是高度为 2 的水平绿色平面。第四步你做了回代。

<table><tr><th>步骤</th><th>第二行</th><th>第三行</th></tr><tr><td>0</td><td>x₁ − x₂ + 2x₃ = 4</td><td>2x₁ + x₂ − x₃ = 1</td></tr><tr><td>1</td><td>−2x₂ + x₃ = 0</td><td>2x₁ + x₂ − x₃ = 1</td></tr><tr><td>2</td><td>−2x₂ + x₃ = 0</td><td>−x₂ − 3x₃ = −7</td></tr><tr><td>3</td><td>−2x₂ + x₃ = 0</td><td>−7x₃ = −14</td></tr><tr><td>4</td><td>x₂ = 1</td><td>x₃ = 2</td></tr></table>

第一行直到第 3 步都没有变，最后变成 x₁ = 1。在每一步中，黑色小球都停在原处。`,
    en: `At the start (step 0) the lab showed three planes, a red one, a blue one and a green one:

E1: x₁ + x₂ + x₃ = 4
E2: x₁ − x₂ + 2x₃ = 4
E3: 2x₁ + x₂ − x₃ = 1

They meet in exactly one point S (1 | 1 | 2), the black ball.

In the first step you worked out E2 − E1. E2 became E2': −2x₂ + x₃ = 0. The blue plane turned and now lies parallel to the x₁-axis. In the second step E3 − 2 · E1 turned E3 into E3': −x₂ − 3x₃ = −7. In the third step 2 · E3' − E2' gave the row E3'': −7x₃ = −14, a horizontal green plane at height 2. In the fourth step you substituted backwards.

<table><tr><th>step</th><th>second row</th><th>third row</th></tr><tr><td>0</td><td>x₁ − x₂ + 2x₃ = 4</td><td>2x₁ + x₂ − x₃ = 1</td></tr><tr><td>1</td><td>−2x₂ + x₃ = 0</td><td>2x₁ + x₂ − x₃ = 1</td></tr><tr><td>2</td><td>−2x₂ + x₃ = 0</td><td>−x₂ − 3x₃ = −7</td></tr><tr><td>3</td><td>−2x₂ + x₃ = 0</td><td>−7x₃ = −14</td></tr><tr><td>4</td><td>x₂ = 1</td><td>x₃ = 2</td></tr></table>

The first row stayed unchanged up to step 3 and at the end read x₁ = 1. In every step the black ball stayed in the same place.`
  },
  why: {
    de: `**Warum bleibt die Lösungsmenge gleich?** Nimm den ersten Schritt. Erfüllt ein Punkt (x₁ | x₂ | x₃) sowohl E1 als auch E2, dann stimmen in beiden Gleichungen linke und rechte Seite überein. Du darfst also die Seiten voneinander abziehen, und der Punkt erfüllt auch E2'. Das genügt aber noch nicht: Es könnten ja neue Lösungen dazugekommen sein. Darum prüft man die Rückrichtung. Aus E1 und E2' bekommst du mit E2' + E1 wieder genau E2. Jede Lösung des neuen Systems löst also auch das alte. Beide Systeme haben dieselben Lösungen. Solche Umformungen heißen [[aequivalenzumformung|Äquivalenzumformungen]].

**Warum geht das beim Malnehmen mit 0 schief?** Den Schritt „mal 3“ macht man durch „geteilt durch 3“ rückgängig. Den Schritt „mal 0“ kann man nicht rückgängig machen: Aus 0 = 0 lässt sich die alte Gleichung nicht zurückgewinnen.

Stell dir eine Balkenwaage im Gleichgewicht vor: Nimmst du links und rechts gleich viel weg, bleibt sie im Gleichgewicht, und du kannst alles wieder dazulegen.

**Was passiert im Bild?** Alle Punkte, die E1 und E2 gemeinsam haben (eine Gerade), erfüllen auch E2'. Die neue Ebene geht also durch die alte Schnittgerade. Sie ist gleichsam um diese Gerade gedreht worden. Der Punkt S liegt auf der Geraden und bleibt darum liegen.

**Warum ist E2' parallel zur x₁-Achse?** In −2x₂ + x₃ = 0 kommt x₁ nicht vor. Liegt ein Punkt auf der Ebene, so darfst du x₁ beliebig ändern, und er bleibt auf ihr. Die Ebene enthält hier sogar die ganze x₁-Achse, weil die rechte Seite 0 ist. Aus demselben Grund ist −7x₃ = −14 waagerecht: Nur die Höhe x₃ ist festgelegt.

**Warum die Stufenform?** Die letzte Zeile enthält nur x₃, man löst sie sofort. Die vorletzte enthält x₂ und x₃, aber x₃ ist jetzt bekannt. So geht es Zeile für Zeile nach oben. Sind die führenden Zahlen (hier 1, −2 und −7) alle ungleich 0, gibt jede Zeile genau einen Wert, und das System hat genau eine Lösung.`,
    zh: `**为什么解集不变？** 看第一步。如果一个点 (x₁ | x₂ | x₃) 同时满足 E1 和 E2，那么两个方程的两边各自相等，所以可以两边分别相减，这个点也满足 E2'。但这还不够：说不定多出了新的解。因此还要检查反方向。由 E1 和 E2'，计算 E2' + E1 又恰好得到 E2。所以新方程组的每个解也是原方程组的解。两个方程组的解完全相同。这样的变形叫做[[aequivalenzumformung]]。

**为什么乘以 0 就不行？** “乘以 3”这一步可以用“除以 3”撤销。“乘以 0”却无法撤销：从 0 = 0 再也得不回原来的方程。

想象一架平衡的天平：两边拿走同样多的东西，它仍然平衡，而且你可以把拿走的东西再放回去。

**图上发生了什么？** E1 和 E2 的公共点（一条直线）也都满足 E2'。所以新平面经过原来的交线，就像绕着这条直线转了一下。点 S 在这条直线上，所以停在原处。

**为什么 E2' 平行于 x₁ 轴？** −2x₂ + x₃ = 0 里没有 x₁。如果一个点在这个平面上，任意改变它的 x₁，它仍在平面上。这里右边是 0，所以平面甚至包含整个 x₁ 轴。同样的道理，−7x₃ = −14 是水平的：只有高度 x₃ 是确定的。

**为什么要化成阶梯形？** 最后一行只含 x₃，可以直接解出。倒数第二行含 x₂ 和 x₃，而 x₃ 已经知道了。这样一行一行往上算。如果各行的首项系数（这里是 1、−2 和 −7）都不为 0，每一行恰好给出一个值，方程组就恰有一个解。`,
    en: `**Why does the solution set stay the same?** Take the first step. If a point (x₁ | x₂ | x₃) satisfies both E1 and E2, the two sides of each equation are equal. So you may subtract side from side, and the point also satisfies E2'. But that is not enough yet: new solutions might have appeared. So we check the reverse direction. From E1 and E2', working out E2' + E1 gives exactly E2 again. Every solution of the new system therefore also solves the old one. Both systems have the same solutions. Such a step is called an [[aequivalenzumformung|equivalence transformation]].

**Why does multiplying by 0 fail?** The step "times 3" is undone by "divided by 3". The step "times 0" cannot be undone: you cannot get the old equation back from 0 = 0.

Picture a balanced beam scale: if you take the same amount off both sides it stays balanced, and you can put everything back.

**What happens in the picture?** All points that E1 and E2 have in common (a line) also satisfy E2'. So the new plane passes through the old line of intersection. It has in effect been turned about this line. The point S lies on the line, so it stays put.

**Why is E2' parallel to the x₁-axis?** x₁ does not occur in −2x₂ + x₃ = 0. If a point lies on this plane, you may change its x₁ as you like and it stays on it. Here the plane even contains the whole x₁-axis, because the right-hand side is 0. For the same reason −7x₃ = −14 is horizontal: only the height x₃ is fixed.

**Why echelon form?** The last row contains only x₃, so you solve it at once. The row above contains x₂ and x₃, but x₃ is now known. So you work upwards row by row. If the leading numbers (here 1, −2 and −7) are all non-zero, each row gives exactly one value, and the system has exactly one solution.`
  },
  formula: {
    intro: {
      de: 'Der wichtigste Schritt ersetzt eine Zeile durch eine **Kombination** aus ihr selbst und einer anderen. Die Zahlen a und k wählst du so, dass eine Unbekannte wegfällt. Die andere Zeile bleibt stehen.',
      zh: '最重要的一步是：用某一行和另一行的**组合**来代替这一行。选取数 a 和 k，使一个未知数消失。另一行保持原样。',
      en: 'The key step replaces a row by a **combination** of itself and another row. You choose the numbers a and k so that one unknown drops out. The other row stays.'
    },
    eq: { de: 'Eᵢ (neu) = a · Eᵢ + k · Eⱼ    mit a ≠ 0 und j ≠ i', zh: 'Eᵢ（新） = a · Eᵢ + k · Eⱼ    其中 a ≠ 0 且 j ≠ i', en: 'Eᵢ (new) = a · Eᵢ + k · Eⱼ    with a ≠ 0 and j ≠ i' },
    read: {
      de: 'Die neue Zeile i ist a mal die alte Zeile i plus k mal die Zeile j.',
      zh: '新的第 i 行等于 a 乘原来的第 i 行，再加 k 乘第 j 行。',
      en: 'The new row i is a times the old row i plus k times row j.'
    },
    symbols: [
      ['Eᵢ, Eⱼ', { de: 'zwei verschiedene Gleichungen des Systems', zh: '方程组中两个不同的方程', en: 'two different equations of the system' }],
      ['a', { de: 'Faktor der ersetzten Zeile, nicht 0', zh: '被替换行的系数，不能为 0', en: 'factor of the replaced row, not 0' }],
      ['k', { de: 'beliebige Zahl als Faktor der anderen Zeile', zh: '另一行的系数，可以是任意数', en: 'any number as factor of the other row' }]
    ],
    example: {
      de: `E3 − 2 · E1 (also a = 1, k = −2):

linke Seite: (2 − 2)x₁ + (1 − 2)x₂ + (−1 − 2)x₃ = −x₂ − 3x₃
rechte Seite: 1 − 2 · 4 = −7

Dann 2 · E3' − E2' (a = 2, k = −1): (−2 + 2)x₂ + (−6 − 1)x₃ = −14 − 0, also −7x₃ = −14 und **x₃ = 2**.

Rückwärts: −2x₂ + 2 = 0, also **x₂ = 1**. Dann x₁ + 1 + 2 = 4, also **x₁ = 1**.

Probe in der ursprünglichen dritten Gleichung: 2 · 1 + 1 − 2 = 1.`,
      zh: `E3 − 2 · E1（即 a = 1，k = −2）：

左边：(2 − 2)x₁ + (1 − 2)x₂ + (−1 − 2)x₃ = −x₂ − 3x₃
右边：1 − 2 · 4 = −7

然后 2 · E3' − E2'（a = 2，k = −1）：(−2 + 2)x₂ + (−6 − 1)x₃ = −14 − 0，即 −7x₃ = −14，**x₃ = 2**。

回代：−2x₂ + 2 = 0，所以 **x₂ = 1**。再由 x₁ + 1 + 2 = 4，得 **x₁ = 1**。

代入原来的第三个方程检验：2 · 1 + 1 − 2 = 1。`,
      en: `E3 − 2 · E1 (so a = 1, k = −2):

left side: (2 − 2)x₁ + (1 − 2)x₂ + (−1 − 2)x₃ = −x₂ − 3x₃
right side: 1 − 2 · 4 = −7

Then 2 · E3' − E2' (a = 2, k = −1): (−2 + 2)x₂ + (−6 − 1)x₃ = −14 − 0, so −7x₃ = −14 and **x₃ = 2**.

Backwards: −2x₂ + 2 = 0, so **x₂ = 1**. Then x₁ + 1 + 2 = 4, so **x₁ = 1**.

Check in the original third equation: 2 · 1 + 1 − 2 = 1.`
    },
    deeper: {
      de: 'Kurzschreibweise: Man schreibt nur die Zahlen auf, als [[matrix|Matrix]] mit den rechten Seiten hinter einem Strich. Am Anfang sind die Zeilen (1 1 1 | 4), (1 −1 2 | 4), (2 1 −1 | 1), in Stufenform (1 1 1 | 4), (0 −2 1 | 0), (0 0 −7 | −14). Fehlt eine Unbekannte in einer Gleichung, muss an ihrer Stelle eine 0 stehen.',
      zh: '简写：只写数字，排成[[matrix]]，右边的常数写在竖线后面。开始时各行是 (1 1 1 | 4)、(1 −1 2 | 4)、(2 1 −1 | 1)，阶梯形是 (1 1 1 | 4)、(0 −2 1 | 0)、(0 0 −7 | −14)。如果某个方程缺少一个未知数，该位置必须写 0。',
      en: 'Short notation: write only the numbers, as a [[matrix]] with the right-hand sides behind a bar. At the start the rows are (1 1 1 | 4), (1 −1 2 | 4), (2 1 −1 | 1), in echelon form (1 1 1 | 4), (0 −2 1 | 0), (0 0 −7 | −14). If an unknown is missing from an equation, a 0 must stand in its place.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Subtrahieren reicht es, die linke Seite zu verrechnen.“', zh: '“相减时只要处理左边就行了。”', en: '"When subtracting, it is enough to combine the left sides."' },
      fix: {
        de: 'Jede Umformung gilt für die ganze Gleichung. Bei E3 − 2 · E1 muss auch die rechte Seite gerechnet werden: 1 − 2 · 4 = −7. Lässt du die 1 stehen, bekommst du eine andere Ebene, und S liegt nicht mehr darauf.',
        zh: '每一步变形都针对整个方程。做 E3 − 2 · E1 时，右边也要计算：1 − 2 · 4 = −7。如果保留 1 不变，就得到另一个平面，S 不再在它上面。',
        en: 'Every step applies to the whole equation. For E3 − 2 · E1 the right side must be worked out too: 1 − 2 · 4 = −7. If you leave the 1, you get a different plane, and S no longer lies on it.'
      }
    },
    {
      claim: { de: '„Äquivalente Systeme haben dieselben Ebenen.“', zh: '“等价的方程组对应相同的平面。”', en: '"Equivalent systems have the same planes."' },
      fix: {
        de: 'Nur die Lösungsmenge ist gleich. Die einzelnen Ebenen dürfen sich ändern: Am Ende standen x₁ = 1, x₂ = 1 und x₃ = 2 im Bild, drei Ebenen parallel zu den [[koordinatenebene|Koordinatenebenen]], die sich aber wieder in S schneiden.',
        zh: '相同的只是解集。单个平面可以改变：最后图上是 x₁ = 1、x₂ = 1 和 x₃ = 2 这三个平行于[[koordinatenebene]]的平面，它们仍然交于 S。',
        en: 'Only the solution set is the same. The individual planes may change: at the end the picture showed x₁ = 1, x₂ = 1 and x₃ = 2, three planes parallel to the [[koordinatenebene|coordinate planes]] that still meet in S.'
      }
    },
    {
      claim: { de: '„Eine Zeile 0 = 0 heißt, dass es keine Lösung gibt.“', zh: '“出现 0 = 0 就说明无解。”', en: '"A row 0 = 0 means there is no solution."' },
      fix: {
        de: '0 = 0 ist immer wahr und schränkt nichts ein. Keine Lösung zeigt erst ein Widerspruch wie 0 = 3. Bei drei Gleichungen mit drei Unbekannten gibt es mit einer Zeile 0 = 0 und ohne jeden Widerspruch unendlich viele Lösungen. Sofern nicht alle Zeilen 0 = 0 lauten, bilden sie eine Gerade oder eine Ebene.',
        zh: '0 = 0 永远成立，不施加任何限制。像 0 = 3 这样的矛盾才说明无解。对于三元三个方程，如果出现一行 0 = 0 而且没有任何矛盾，就有无穷多个解。只要不是每一行都是 0 = 0，这些解就构成一条直线或一个平面。',
        en: '0 = 0 is always true and restricts nothing. It takes a contradiction such as 0 = 3 to show there is no solution. With three equations in three unknowns, a row 0 = 0 and no contradiction anywhere means infinitely many solutions. Unless every row reads 0 = 0, they form a line or a plane.'
      }
    },
    {
      claim: { de: '„Man darf zwei Zeilen gleichzeitig durch ihre Differenz ersetzen.“', zh: '“可以同时用两行的差来代替这两行。”', en: '"You may replace two rows by their difference at the same time."' },
      fix: {
        de: 'Ersetzt du E2 durch E2 − E1 und gleichzeitig E1 durch E1 − E2, so stehen dort zweimal dieselbe Gleichung mit anderem Vorzeichen. Information ist verloren. Verändere eine Zeile nach der anderen und behalte die Zeile, mit der du rechnest.',
        zh: '如果用 E2 − E1 代替 E2，同时用 E1 − E2 代替 E1，得到的是两个只差符号的相同方程，信息就丢失了。要一行一行地改，用来计算的那一行保持不变。',
        en: 'If you replace E2 by E2 − E1 and at the same time E1 by E1 − E2, you get the same equation twice with opposite signs. Information is lost. Change one row after another and keep the row you are using.'
      }
    }
  ],
  life: {
    de: `Lineare Gleichungssysteme mit vielen Unbekannten tauchen oft auf.

**Bauwesen:** Die Kräfte in den Stäben eines einfachen, statisch bestimmten Fachwerks, etwa eines Dachbinders, lassen sich aus Gleichgewichtsbedingungen berechnen. Das ist ein solches System.

**Elektrotechnik:** Die Kirchhoffschen Regeln liefern für ein Netz aus Widerständen und Spannungsquellen lineare Gleichungen für die unbekannten Stromstärken.

**Computer:** Viele Programme lösen solche Systeme mit Varianten des Gauß-Verfahrens. Dabei vertauschen sie Zeilen geschickt, damit sich Rundungsfehler wenig auswirken.

In der nächsten Lektion **„Die Determinante als Volumen“** lernst du eine Zahl kennen, die unter anderem verrät, ob ein System mit drei Gleichungen und drei Unbekannten genau eine Lösung hat.`,
    zh: `含有许多未知数的线性方程组经常出现。

**建筑工程：** 简单的静定桁架（例如屋架）各杆件中的力，可以由平衡条件算出，这就是一个线性方程组。

**电工学：** 对由电阻和电压源组成的电路网络，基尔霍夫定律给出关于未知电流的线性方程。

**计算机：** 许多程序用高斯消元法的各种变体来解这类方程组，并巧妙地交换行，使舍入误差的影响很小。

下一课**“行列式与体积”**中，你会认识一个数，它除了别的用处以外，还能告诉你三元三个方程的方程组是否恰有一个解。`,
    en: `Systems of linear equations with many unknowns turn up often.

**Construction:** the forces in the bars of a simple, statically determinate truss, such as a roof truss, can be calculated from equilibrium conditions. That is such a system.

**Electrical engineering:** for a network of resistors and voltage sources, Kirchhoff's rules give linear equations for the unknown currents.

**Computers:** many programs solve such systems with variants of Gaussian elimination. They swap rows cleverly so that rounding errors have little effect.

In the next lesson, **"The determinant as volume"**, you will meet a number that tells you, among other things, whether a system of three equations in three unknowns has exactly one solution.`
  },
  quiz: [
    {
      q: { de: 'E1: x₁ + 2x₂ = 4, E2: 3x₁ − x₂ = 5. Welche Umformung beseitigt x₁ aus E2?', zh: 'E1: x₁ + 2x₂ = 4，E2: 3x₁ − x₂ = 5。哪种变形能消去 E2 中的 x₁？', en: 'E1: x₁ + 2x₂ = 4, E2: 3x₁ − x₂ = 5. Which transformation removes x₁ from E2?' },
      options: [
        { de: 'E2 − 3 · E1', zh: 'E2 − 3 · E1', en: 'E2 − 3 · E1' },
        { de: 'E2 − E1', zh: 'E2 − E1', en: 'E2 − E1' },
        { de: 'E2 + 3 · E1', zh: 'E2 + 3 · E1', en: 'E2 + 3 · E1' }
      ],
      answer: 0,
      explain: { de: '3x₁ − 3 · x₁ = 0. Es bleibt −7x₂ = −7, also x₂ = 1. Bei den anderen Umformungen bleibt 2x₁ oder 6x₁ stehen.', zh: '3x₁ − 3 · x₁ = 0，剩下 −7x₂ = −7，即 x₂ = 1。另外两种变形分别留下 2x₁ 或 6x₁。', en: '3x₁ − 3 · x₁ = 0. What remains is −7x₂ = −7, so x₂ = 1. The other steps leave 2x₁ or 6x₁.' }
    },
    {
      q: { de: 'Stufenform: x₁ + 2x₂ − x₃ = 3, 3x₂ + x₃ = 5, 2x₃ = 4. Was ist die Lösung?', zh: '阶梯形：x₁ + 2x₂ − x₃ = 3，3x₂ + x₃ = 5，2x₃ = 4。解是什么？', en: 'Echelon form: x₁ + 2x₂ − x₃ = 3, 3x₂ + x₃ = 5, 2x₃ = 4. What is the solution?' },
      options: [
        { de: '(3 | 1 | 2)', zh: '(3 | 1 | 2)', en: '(3 | 1 | 2)' },
        { de: '(−1 | 1 | 2)', zh: '(−1 | 1 | 2)', en: '(−1 | 1 | 2)' },
        { de: '(5 | 1 | 4)', zh: '(5 | 1 | 4)', en: '(5 | 1 | 4)' }
      ],
      answer: 0,
      explain: { de: 'x₃ = 2, dann 3x₂ = 5 − 2, also x₂ = 1, dann x₁ = 3 − 2 + 2 = 3.', zh: 'x₃ = 2；3x₂ = 5 − 2，所以 x₂ = 1；x₁ = 3 − 2 + 2 = 3。', en: 'x₃ = 2, then 3x₂ = 5 − 2, so x₂ = 1, then x₁ = 3 − 2 + 2 = 3.' }
    },
    {
      q: { de: 'Ein Verfahren endet mit den Zeilen x₁ + x₂ + x₃ = 4, −2x₂ + x₃ = 0 und 0 = 0. Wie viele Lösungen hat das System?', zh: '消元后得到三行：x₁ + x₂ + x₃ = 4，−2x₂ + x₃ = 0，0 = 0。方程组有几个解？', en: 'Elimination ends with the rows x₁ + x₂ + x₃ = 4, −2x₂ + x₃ = 0 and 0 = 0. How many solutions does the system have?' },
      options: [
        { de: 'Unendlich viele, sie bilden eine Gerade', zh: '无穷多个，构成一条直线', en: 'Infinitely many, forming a line' },
        { de: 'Keine', zh: '没有解', en: 'None' },
        { de: 'Genau eine', zh: '恰好一个', en: 'Exactly one' },
        { de: 'Unendlich viele, sie bilden eine Ebene', zh: '无穷多个，构成一个平面', en: 'Infinitely many, forming a plane' }
      ],
      answer: 0,
      explain: { de: 'Es bleiben zwei Ebenen, die nicht parallel sind. Sie schneiden sich in einer Geraden. x₂ darfst du frei wählen, dann sind x₃ = 2x₂ und x₁ festgelegt.', zh: '剩下两个不平行的平面，它们交于一条直线。x₂ 可以任意取，于是 x₃ = 2x₂ 和 x₁ 就确定了。', en: 'Two planes remain that are not parallel. They intersect in a line. You may choose x₂ freely; then x₃ = 2x₂ and x₁ are fixed.' }
    }
  ],
  ledger: [
    { v: -7, calc: () => 1 - 2 * 4, note: 'right side of E3\'' },
    { v: -14, calc: () => 2 * -7 - 0, note: 'right side of E3\'\'' },
    { v: -7, calc: () => 2 * -3 - 1, note: 'x3 coefficient of E3\'\'' },
    { v: 2, calc: () => -14 / -7, note: 'x3 and height of the plane' },
    { v: 1, calc: () => -2 / -2, note: 'x2' },
    { v: 1, calc: () => 4 - 1 - 2, note: 'x1' },
    { v: 1, calc: () => 2 * 1 + 1 - 2, note: 'check in E3' },
    { v: -7, calc: () => -1 - 3 * 2, note: 'quiz 1: x2 coefficient' },
    { v: 14, calc: () => Math.abs(2 * -7), note: 'right side without sign' },
    { v: 3, calc: () => 3 - 2 * 1 + 2, note: 'quiz 2: x1' }
  ]
});
