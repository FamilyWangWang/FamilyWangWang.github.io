/* M-C09 · Wissen: Kräfte addieren: das Kräfteparallelogramm / 力的合成 / Adding forces */
Lab.deep({
  id: 'M-C09',
  lead: {
    de: 'Eine Kraft hat einen Betrag **und** eine Richtung – sie ist ein [[vektor|Vektor]]. Greifen zwei Kräfte am selben Punkt an, kann man sie durch eine einzige Kraft ersetzen, die [[resultierende_kraft|resultierende Kraft]] R. Man findet sie als Diagonale im [[kraefteparallelogramm|Kräfteparallelogramm]]. Darum darf man Kräfte nicht einfach zusammenzählen: Es kommt auf den Winkel an.',
    zh: '力有大小**和**方向——它是[[vektor|矢量]]。两个力作用在同一点时，可以用一个力来代替，这就是[[resultierende_kraft|合力]] R。合力是[[kraefteparallelogramm|力的平行四边形]]的对角线。所以不能把力的大小简单相加：夹角很重要。',
    en: 'A force has a size **and** a direction – it is a [[vektor|vector]]. If two forces act at the same point, you can replace them by one single force, the [[resultierende_kraft|resultant force]] R. You find it as the diagonal of the [[kraefteparallelogramm|parallelogram of forces]]. That is why forces may not simply be added up: the angle matters.'
  },
  seen: {
    de: `Am Anfang zogen zwei [[federkraftmesser|Federkraftmesser]] mit je 6 N an einem Ring. Zogen beide in dieselbe Richtung (Winkel 0°), wirkten sie zusammen wie 12 N.

Dann hast du den Winkel zwischen den beiden Kräften vergrößert, und die Anzeige „resultierende Kraft R“ wurde kleiner. Mit F₁ = F₂ = 6 N zeigte der Versuch:

<table><tr><th>Winkel</th><th>R</th></tr><tr><td>0°</td><td>12 N</td></tr><tr><td>60°</td><td>10,4 N</td></tr><tr><td>90°</td><td>8,5 N</td></tr><tr><td>120°</td><td>6,0 N</td></tr><tr><td>180°</td><td>0 N</td></tr></table>

Bei **120°** war R genau so groß wie jede einzelne Kraft, nämlich 6 N. Bei 180° ziehen die Kräfte genau gegeneinander und heben sich auf.

Danach hast du vorhergesagt, was 3 N und 4 N im rechten Winkel ergeben, und dann nachgemessen: **R = 5 N**, nicht 7 N. Zum Schluss stand im Versuch 8 N und 5 N im Winkel von 60°; das ergibt 11,4 N – weniger als die 13 N, die man beim bloßen Zusammenzählen erwarten würde.`,
    zh: `一开始，两个[[federkraftmesser|弹簧测力计]]各用 6 N 拉一个环。两者朝同一方向拉（夹角 0°）时，共同作用相当于 12 N。

然后你增大了两个力之间的夹角，显示的“合力 R”随之变小。F₁ = F₂ = 6 N 时，实验显示：

<table><tr><th>夹角</th><th>R</th></tr><tr><td>0°</td><td>12 N</td></tr><tr><td>60°</td><td>10.4 N</td></tr><tr><td>90°</td><td>8.5 N</td></tr><tr><td>120°</td><td>6.0 N</td></tr><tr><td>180°</td><td>0 N</td></tr></table>

在 **120°** 时，R 恰好和每个单独的力一样大，都是 6 N。180° 时两个力正好相反，相互抵消。

接着你预测了 3 N 和 4 N 互相垂直时的结果，再去测量：**R = 5 N**，而不是 7 N。最后实验里还出现了 8 N 和 5 N 夹角 60° 的情形，结果是 11.4 N——比简单相加得到的 13 N 要小。`,
    en: `At the start two [[federkraftmesser|spring balances]] pulled on a ring with 6 N each. If both pulled in the same direction (angle 0°), together they acted like 12 N.

Then you increased the angle between the two forces, and the display "resultant force R" got smaller. With F₁ = F₂ = 6 N the experiment showed:

<table><tr><th>Angle</th><th>R</th></tr><tr><td>0°</td><td>12 N</td></tr><tr><td>60°</td><td>10.4 N</td></tr><tr><td>90°</td><td>8.5 N</td></tr><tr><td>120°</td><td>6.0 N</td></tr><tr><td>180°</td><td>0 N</td></tr></table>

At **120°** R was exactly as large as each single force, namely 6 N. At 180° the forces pull exactly against each other and cancel.

Then you predicted what 3 N and 4 N at a right angle give, and measured it: **R = 5 N**, not 7 N. Finally the experiment showed 8 N and 5 N at an angle of 60°; that gives 11.4 N – less than the 13 N you would expect from simply adding.`
  },
  why: {
    de: `Jede Kraft zieht in eine bestimmte Richtung. Zwei Kräfte, die schräg zueinander ziehen, ziehen zum Teil gegeneinander: Ein Teil jeder Kraft wirkt quer zur gemeinsamen Zugrichtung, und die beiden Querteile zeigen in entgegengesetzte Richtungen. Dieser Teil „verpufft“ für das gemeinsame Ziehen. Je größer der Winkel, desto größer ist dieser Verlust, und desto kleiner wird R.

So konstruierst du R: Zeichne beide Kraftpfeile vom selben Punkt aus, jeden mit seiner Länge (z. B. 1 cm für 1 N) und seiner Richtung. Ergänze die Pfeile zu einem Parallelogramm: Durch die Spitze jedes Pfeils zeichnest du eine Parallele zum anderen Pfeil. Die Diagonale vom gemeinsamen Anfangspunkt zur gegenüberliegenden Ecke ist die resultierende Kraft. Ihre Länge liefert den Betrag, ihre Richtung die Richtung.

Drei Fälle lassen sich leicht überblicken:

<ul><li>**Gleiche Richtung (0°):** Die Beträge addieren sich, R = F₁ + F₂.</li><li>**Entgegengesetzte Richtung (180°):** Die Beträge werden subtrahiert, R = F₁ − F₂ (die größere minus die kleinere), bei gleich großen Kräften also 0 N.</li><li>**Rechter Winkel (90°):** Das Parallelogramm ist ein Rechteck, R ist die Diagonale. Hier hilft Pythagoras.</li></ul>

Alles dazwischen liegt zwischen den beiden Extremen. Deshalb kann R bei 5 N und 8 N jeden Wert von 3 N bis 13 N annehmen, je nach Winkel.

R ist keine dritte, zusätzliche Kraft, die zu den beiden anderen noch hinzukommt, sondern nur eine gedachte **Ersatzkraft**: Sie bewirkt am Ring dasselbe wie die beiden echten Kräfte zusammen. Würdest du R zu F₁ und F₂ dazuzählen, hättest du alles doppelt gerechnet. Das Verfahren lässt sich auch umkehren: Man kann eine einzelne Kraft durch zwei Kräfte in anderen Richtungen ersetzen, die zusammen dasselbe bewirken. Das Parallelogramm funktioniert in beide Richtungen.`,
    zh: `每个力都沿一定的方向拉。两个斜着拉的力，有一部分是互相对抗的：每个力都有一部分垂直于共同的拉动方向，而这两个侧向分量方向相反。这一部分对共同的拉动来说就“浪费”了。夹角越大，浪费越多，R 就越小。

作出 R 的方法：把两个力的箭头从同一点画出，每个箭头按各自的长度（例如 1 N 对应 1 cm）和方向画。再补成平行四边形：过每个箭头的尖端，作另一个箭头的平行线。从公共起点到对角顶点的对角线就是合力。它的长度给出大小，方向给出方向。

三种情形很容易看清：

<ul><li>**方向相同（0°）：** 大小相加，R = F₁ + F₂。</li><li>**方向相反（180°）：** 大小相减，R = F₁ − F₂（大的减小的），两力相等时为 0 N。</li><li>**互相垂直（90°）：** 平行四边形是长方形，R 是对角线。这时可以用勾股定理。</li></ul>

其余情形介于这两个极端之间。所以 5 N 和 8 N 的两个力，根据夹角不同，R 可以取 3 N 到 13 N 之间的任何值。

R 不是在两个力之外再多出来的第三个力，而只是一个设想出来的**等效力**：它对环产生的效果与两个真实的力合起来相同。如果把 R 再加到 F₁ 和 F₂ 上，就重复计算了。这个方法也可以反过来用：可以把一个力换成另外两个方向不同的力，它们合起来效果相同。平行四边形在两个方向上都管用。`,
    en: `Every force pulls in a certain direction. Two forces that pull at an angle to each other partly pull against each other: part of each force acts across the common direction of pull, and the two sideways parts point in opposite directions. This part is "lost" for the common pull. The larger the angle, the larger this loss, and the smaller R becomes.

This is how you construct R: draw both force arrows from the same point, each with its length (e.g. 1 cm for 1 N) and its direction. Complete the arrows to a parallelogram: through the tip of each arrow draw a parallel to the other arrow. The diagonal from the common starting point to the opposite corner is the resultant force. Its length gives the size, its direction the direction.

Three cases are easy to survey:

<ul><li>**Same direction (0°):** the sizes add, R = F₁ + F₂.</li><li>**Opposite direction (180°):** the sizes are subtracted, R = F₁ − F₂ (larger minus smaller), so 0 N for forces of equal size.</li><li>**Right angle (90°):** the parallelogram is a rectangle, R is its diagonal. Pythagoras helps here.</li></ul>

Everything in between lies between the two extremes. That is why R can take any value from 3 N to 13 N for 5 N and 8 N, depending on the angle.

R is not a third, additional force on top of the other two, but only an imagined **substitute force**: at the ring it does the same as the two real forces together. If you added R to F₁ and F₂, you would count everything twice. The method can also be turned around: a single force can be replaced by two forces in other directions that together do the same. The parallelogram works both ways.`
  },
  formula: {
    intro: {
      de: 'Für den **rechten Winkel** ist das Parallelogramm ein Rechteck. Die beiden Kräfte sind die Seiten, R ist die Diagonale – das ist der Satz des Pythagoras.',
      zh: '**互相垂直**时，平行四边形是长方形。两个力是它的边，R 是对角线——这正是勾股定理。',
      en: 'For a **right angle** the parallelogram is a rectangle. The two forces are its sides, R is the diagonal – that is the theorem of Pythagoras.'
    },
    eq: 'R² = F₁² + F₂²  (nur bei 90°)',
    read: {
      de: 'R Quadrat gleich F eins Quadrat plus F zwei Quadrat; R ist die Wurzel daraus. Gilt nur, wenn die Kräfte im rechten Winkel zueinander stehen.',
      zh: 'R 的平方等于 F₁ 的平方加 F₂ 的平方；R 是它的平方根。只在两个力互相垂直时成立。',
      en: 'R squared equals F one squared plus F two squared; R is the square root of that. Only valid if the forces are at a right angle to each other.'
    },
    symbols: [
      ['R', { de: 'resultierende Kraft in Newton (N)', zh: '合力，单位牛顿（N）', en: 'resultant force in newtons (N)' }],
      ['F₁, F₂', { de: 'die beiden Einzelkräfte in Newton (N)', zh: '两个分力，单位牛顿（N）', en: 'the two single forces in newtons (N)' }]
    ],
    example: {
      de: `3 N und 4 N im rechten Winkel: R² = 3² + 4² = 9 + 16 = 25, also R = √25 = **5 N** – so wie der Versuch es zeigte.

Zum Vergleich: Dieselben Kräfte in gleicher Richtung ergäben 7 N, in Gegenrichtung 1 N. Der rechte Winkel liegt dazwischen.

Mit F₁ = F₂ = 6 N im rechten Winkel: R² = 36 + 36 = 72, also R = √72 ≈ **8,5 N** – der Wert aus deiner Tabelle.`,
      zh: `3 N 和 4 N 互相垂直：R² = 3² + 4² = 9 + 16 = 25，所以 R = √25 = **5 N**——和实验结果一致。

对比：同样的两个力方向相同时是 7 N，方向相反时是 1 N。垂直的情形介于两者之间。

F₁ = F₂ = 6 N 互相垂直时：R² = 36 + 36 = 72，所以 R = √72 ≈ **8.5 N**——就是你表格里的数值。`,
      en: `3 N and 4 N at a right angle: R² = 3² + 4² = 9 + 16 = 25, so R = √25 = **5 N** – just as the experiment showed.

For comparison: the same forces in the same direction would give 7 N, in opposite directions 1 N. The right angle lies in between.

With F₁ = F₂ = 6 N at a right angle: R² = 36 + 36 = 72, so R = √72 ≈ **8.5 N** – the value from your table.`
    },
    deeper: {
      de: 'Für jeden Winkel γ zwischen den Kräften (beide von demselben Punkt aus gezeichnet) gilt: R² = F₁² + F₂² + 2·F₁·F₂·cos γ. Bei 90° ist cos γ = 0 – dann bleibt Pythagoras. Bei 0° ist cos γ = 1, bei 180° ist cos γ = −1. Bei F₁ = F₂ = 6 N und γ = 120°: R² = 36 + 36 + 72 · (−0,5) = 36, also R = 6 N. Bei 8 N, 5 N und 60°: R² = 64 + 25 + 80 · 0,5 = 129, also R ≈ 11,4 N.',
      zh: '对两个力之间的任意夹角 γ（两个力从同一点画出）都有：R² = F₁² + F₂² + 2·F₁·F₂·cos γ。90° 时 cos γ = 0——就剩下勾股定理。0° 时 cos γ = 1，180° 时 cos γ = −1。F₁ = F₂ = 6 N、γ = 120° 时：R² = 36 + 36 + 72 · (−0.5) = 36，所以 R = 6 N。8 N、5 N、60° 时：R² = 64 + 25 + 80 · 0.5 = 129，所以 R ≈ 11.4 N。',
      en: 'For any angle γ between the forces (both drawn from the same point): R² = F₁² + F₂² + 2·F₁·F₂·cos γ. At 90° cos γ = 0 – then only Pythagoras remains. At 0° cos γ = 1, at 180° cos γ = −1. With F₁ = F₂ = 6 N and γ = 120°: R² = 36 + 36 + 72 · (−0.5) = 36, so R = 6 N. With 8 N, 5 N and 60°: R² = 64 + 25 + 80 · 0.5 = 129, so R ≈ 11.4 N.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zwei Kräfte von 3 N und 4 N ergeben immer 7 N.“', zh: '“3 N 和 4 N 的两个力总是得到 7 N。”', en: '"Two forces of 3 N and 4 N always give 7 N."' },
      fix: {
        de: '7 N gibt es nur, wenn beide in dieselbe Richtung ziehen. Im rechten Winkel sind es 5 N, in Gegenrichtung nur 1 N. Kräfte sind Vektoren: Der Winkel gehört zur Rechnung.',
        zh: '只有两个力朝同一方向拉时才是 7 N。互相垂直时是 5 N，方向相反时只有 1 N。力是矢量：夹角也要算进去。',
        en: 'You only get 7 N if both pull in the same direction. At a right angle it is 5 N, in opposite directions only 1 N. Forces are vectors: the angle is part of the calculation.'
      }
    },
    {
      claim: { de: '„Die resultierende Kraft ist immer größer als jede der beiden Einzelkräfte.“', zh: '“合力总是比两个分力中的每一个都大。”', en: '"The resultant force is always larger than each of the two single forces."' },
      fix: {
        de: 'Nein: Bei 120° mit zwei gleich großen Kräften ist R genauso groß wie jede einzelne (6 N). Bei noch größerem Winkel ist R sogar kleiner, bei 180° gleich 0 N.',
        zh: '不对：两个相等的力夹角 120° 时，R 和每个分力一样大（6 N）。夹角更大时 R 甚至更小，180° 时为 0 N。',
        en: 'No: at 120° with two forces of equal size, R is just as large as each single one (6 N). At an even larger angle R is smaller still, and 0 N at 180°.'
      }
    },
    {
      claim: { de: '„Bei R = 0 N tut keine der beiden Kräfte etwas.“', zh: '“R = 0 N 时，两个力都没有起作用。”', en: '"If R = 0 N, neither of the two forces does anything."' },
      fix: {
        de: 'Beide Kräfte sind da und zerren am Ring (die Federkraftmesser zeigen 6 N an). Sie heben sich nur in ihrer Wirkung auf den Ring auf – wie beim Tauziehen, wenn keine Mannschaft die andere bewegt.',
        zh: '两个力都存在，都在拉环（弹簧测力计仍显示 6 N）。只是它们对环的作用相互抵消——就像拔河时双方势均力敌、谁也拉不动对方。',
        en: 'Both forces are there and tug at the ring (the spring balances still show 6 N). Only their effect on the ring cancels – like in a tug of war when neither team moves the other.'
      }
    },
    {
      claim: { de: '„Pythagoras gilt für jeden Winkel.“', zh: '“勾股定理对任何夹角都适用。”', en: '"Pythagoras works for every angle."' },
      fix: {
        de: 'Nur im rechten Winkel, denn nur dann ist das Parallelogramm ein Rechteck. Bei 60° ergeben 8 N und 5 N nicht √(8² + 5²) ≈ 9,4 N, sondern 11,4 N.',
        zh: '只在互相垂直时成立，因为只有这时平行四边形才是长方形。8 N 和 5 N 夹角 60° 时，结果不是 √(8² + 5²) ≈ 9.4 N，而是 11.4 N。',
        en: 'Only at a right angle, because only then is the parallelogram a rectangle. At 60°, 8 N and 5 N do not give √(8² + 5²) ≈ 9.4 N but 11.4 N.'
      }
    }
  ],
  life: {
    de: `**Hängematte und Wäscheleine:** Eine Hängematte hängt an zwei schräg verlaufenden Seilen. Beide müssen zusammen die Gewichtskraft der liegenden Person tragen. Je flacher die Seile gespannt sind, desto größer müssen ihre Kräfte sein – ein Teil davon zieht nur zur Seite. Eine Wäscheleine mit nasser Wäsche lässt sich darum nie ganz waagerecht spannen.

**Schlepper:** Zwei Schlepper ziehen ein Schiff schräg nach vorn. Ihre beiden Zugkräfte wirken zusammen wie eine einzige resultierende Kraft. Sind beide gleich stark und gleich schräg, heben sich die Querteile auf, und R zeigt geradeaus nach vorn.

**Tragetasche:** Zwei Personen tragen eine Tasche an zwei Henkeln. Je weiter die Henkel auseinander stehen, desto stärker müssen beide ziehen, um dieselbe Last zu tragen – ein Teil der Kraft zieht nur zur Seite.

Auch Federn lassen sich zusammenschalten und teilen sich dann die Kraft. Wie das bei zwei Federn hintereinander und nebeneinander funktioniert, zeigt die nächste Lektion: „Federn kombinieren: hintereinander und nebeneinander“.`,
    zh: `**吊床和晾衣绳：** 吊床挂在两根斜着的绳子上。两根绳子要一起承担躺着的人的重力。绳子拉得越平，每根绳子的拉力就必须越大——因为其中一部分只是向侧面拉。所以挂着湿衣服的晾衣绳永远不可能拉成完全水平。

**拖船：** 两艘拖船斜向前拉一条大船。它们的两个拉力合起来相当于一个合力。两艘拖船力量相等、倾斜程度也相同时，侧向分量相互抵消，R 指向正前方。

**提包：** 两个人用两个提手抬一个包。提手分得越开，两人为了承担同样的重量就必须拉得越用力——因为每个力有一部分只是向侧面拉。

弹簧也可以组合起来，然后分担力。两根弹簧串联和并联时是怎么回事，下一课会讲：“弹簧的串联与并联”。`,
    en: `**Hammock and washing line:** A hammock hangs on two ropes running at an angle. Both together must carry the weight of the person lying in it. The flatter the ropes are stretched, the larger their forces must be – part of them only pulls sideways. That is why a washing line with wet laundry can never be stretched perfectly horizontally.

**Tugs:** Two tugs pull a ship forwards at an angle. Their two pulls act together like a single resultant force. If both are equally strong and equally slanted, the sideways parts cancel and R points straight ahead.

**Carrying bag:** Two people carry a bag by two handles. The further apart the handles are, the harder both must pull to carry the same load – part of each force only pulls sideways.

Springs, too, can be combined and then share the force. How that works for two springs in a row and side by side is shown in the next lesson: "Combining springs: in a row and side by side".`
  },
  quiz: [
    {
      q: { de: 'Zwei Kräfte, 6 N und 8 N, ziehen im rechten Winkel an einem Ring. Wie groß ist die resultierende Kraft?', zh: '6 N 和 8 N 的两个力互相垂直地拉一个环。合力有多大？', en: 'Two forces, 6 N and 8 N, pull on a ring at a right angle. How large is the resultant force?' },
      options: [
        { de: '10 N', zh: '10 N', en: '10 N' },
        { de: '14 N', zh: '14 N', en: '14 N' },
        { de: '2 N', zh: '2 N', en: '2 N' },
        { de: '7 N', zh: '7 N', en: '7 N' }
      ],
      answer: 0,
      explain: { de: 'R² = 6² + 8² = 36 + 64 = 100, also R = 10 N. 14 N gäbe es bei gleicher Richtung, 2 N bei Gegenrichtung.', zh: 'R² = 6² + 8² = 36 + 64 = 100，所以 R = 10 N。方向相同时是 14 N，方向相反时是 2 N。', en: 'R² = 6² + 8² = 36 + 64 = 100, so R = 10 N. 14 N would be for the same direction, 2 N for opposite directions.' }
    },
    {
      q: { de: 'Zwei gleich große Kräfte von je 10 N ziehen im Winkel von 120° zueinander an einem Punkt. Wie groß ist R?', zh: '两个大小相等、各 10 N 的力，夹角 120°，作用在同一点。R 有多大？', en: 'Two forces of equal size, 10 N each, pull at an angle of 120° to each other at one point. How large is R?' },
      options: [
        { de: '10 N', zh: '10 N', en: '10 N' },
        { de: '20 N', zh: '20 N', en: '20 N' },
        { de: '0 N', zh: '0 N', en: '0 N' },
        { de: '5 N', zh: '5 N', en: '5 N' }
      ],
      answer: 0,
      explain: { de: 'Bei zwei gleich großen Kräften und 120° ist R genauso groß wie jede einzelne – das hast du im Versuch mit 6 N gesehen. 20 N gäbe es bei 0°, 0 N bei 180°.', zh: '两个相等的力夹角 120° 时，R 和每个分力一样大——你在 6 N 的实验里看到过。0° 时是 20 N，180° 时是 0 N。', en: 'For two forces of equal size at 120°, R is just as large as each single one – you saw this in the experiment with 6 N. 20 N would be at 0°, 0 N at 180°.' }
    },
    {
      q: { de: 'Zwei Kräfte von je 6 N bleiben gleich. Der Winkel zwischen ihnen wird von 60° auf 120° vergrößert. Was geschieht mit R?', zh: '两个各 6 N 的力保持不变，它们之间的夹角从 60° 增大到 120°。R 会怎样？', en: 'Two forces of 6 N each stay the same. The angle between them is increased from 60° to 120°. What happens to R?' },
      options: [
        { de: 'R wird kleiner (von 10,4 N auf 6,0 N).', zh: 'R 变小（从 10.4 N 变为 6.0 N）。', en: 'R gets smaller (from 10.4 N to 6.0 N).' },
        { de: 'R wird größer.', zh: 'R 变大。', en: 'R gets larger.' },
        { de: 'R bleibt gleich, weil die Einzelkräfte gleich bleiben.', zh: 'R 不变，因为两个分力不变。', en: 'R stays the same, because the single forces stay the same.' }
      ],
      answer: 0,
      explain: { de: 'Je größer der Winkel (zwischen 0° und 180°), desto kleiner R. Die Tabelle zeigt 10,4 N bei 60° und 6,0 N bei 120°.', zh: '夹角（在 0° 到 180° 之间）越大，R 越小。表格里 60° 时是 10.4 N，120° 时是 6.0 N。', en: 'The larger the angle (between 0° and 180°), the smaller R. The table shows 10.4 N at 60° and 6.0 N at 120°.' }
    }
  ],
  ledger: [
    { v: 12, calc: () => 6 + 6, note: 'R at 0°, 6 N + 6 N' },
    { v: 10.4, calc: () => Math.round(Math.sqrt(36 + 36 + 72 * Math.cos(Math.PI / 3)) * 10) / 10, note: 'R at 60°, 6 N + 6 N (1 decimal)' },
    { v: 8.5, calc: () => Math.round(Math.sqrt(36 + 36) * 10) / 10, note: 'R at 90°, 6 N + 6 N (1 decimal)' },
    { v: 6.0, calc: () => Math.round(Math.sqrt(36 + 36 + 72 * Math.cos(2 * Math.PI / 3)) * 10) / 10, note: 'R at 120°, 6 N + 6 N' },
    { v: 0, calc: () => 6 - 6, note: 'R at 180°, 6 N + 6 N' },
    { v: 5, calc: () => Math.sqrt(9 + 16), note: 'R for 3 N and 4 N at 90°' },
    { v: 7, calc: () => 3 + 4, note: '3 N + 4 N same direction' },
    { v: 1, calc: () => 4 - 3, note: '4 N - 3 N opposite' },
    { v: 25, calc: () => 9 + 16, note: '3² + 4²' },
    { v: 9, calc: () => 3 * 3, note: '3²' },
    { v: 16, calc: () => 4 * 4, note: '4²' },
    { v: 11.4, calc: () => Math.round(Math.sqrt(64 + 25 + 80 * Math.cos(Math.PI / 3)) * 10) / 10, note: 'R for 8 N, 5 N at 60° (1 decimal)' },
    { v: 13, calc: () => 8 + 5, note: '8 N + 5 N' },
    { v: 3, calc: () => 8 - 5, note: '8 N - 5 N' },
    { v: 72, calc: () => 36 + 36, note: '6² + 6²' },
    { v: 129, calc: () => 64 + 25 + 80 * 0.5, note: 'R² for 8 N, 5 N at 60°' },
    { v: 9.4, calc: () => Math.round(Math.sqrt(64 + 25) * 10) / 10, note: 'wrong Pythagoras for 8 N, 5 N (1 decimal)' },
    { v: 36, calc: () => 6 * 6, note: '6²' },
    { v: 64, calc: () => 8 * 8, note: '8²' },
    { v: 100, calc: () => 36 + 64, note: 'quiz 1: R² = 6² + 8²' },
    { v: 10, calc: () => Math.sqrt(36 + 64), note: 'quiz 1: R' },
    { v: 80, calc: () => 2 * 8 * 5, note: '2·F1·F2 for 8 N, 5 N' },
    { v: 20, calc: () => 10 + 10, note: 'quiz 2 wrong option: 0° with 10 N + 10 N' },
    { v: 14, calc: () => 6 + 8, note: 'quiz 1 wrong option' },
    { v: 2, calc: () => 8 - 6, note: 'quiz 1 wrong option' }
  ]
});
