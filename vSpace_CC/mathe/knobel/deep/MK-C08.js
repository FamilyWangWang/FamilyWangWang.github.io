/* MK-C08 · Wissen: Der Fermat-Punkt: drei Straßen, ein gerader Weg */
Lab.deep({
  id: 'MK-C08',
  lead: {
    de: 'Drei Strecken, die in einem Punkt zusammenlaufen, möglichst kurz machen: Das klingt nach endlosem Probieren. Eine Drehung um 60° verwandelt die Frage in eine, die jeder beantworten kann.',
    zh: '让汇于一点的三条线段总长最短，听起来要没完没了地试。一次 60° 的旋转，就把它变成人人都会回答的问题。',
    en: 'To make three lines that meet at one point as short as possible sounds like endless trying. A rotation by 60° turns the question into one that anybody can answer.'
  },
  seen: {
    de: '<table><tr><th>Dreieck</th><th>bester Punkt P</th><th>Winkel bei P</th><th>kleinste Summe</th></tr><tr><td>A (1|1), B (9|2), C (4|7)</td><td>rund (4,48|3,78)</td><td>120°, 120°, 120°</td><td>12,57 km</td></tr><tr><td>gleichseitig, Seite 8 km</td><td>Mittelpunkt</td><td>120°, 120°, 120°</td><td>13,86 km</td></tr><tr><td>Winkel 136° bei C</td><td>Ecke C</td><td>–</td><td>8,62 km</td></tr></table>',
    zh: '<table><tr><th>三角形</th><th>最佳点 P</th><th>P 处的角</th><th>最小总长</th></tr><tr><td>A (1|1)、B (9|2)、C (4|7)</td><td>约 (4.48|3.78)</td><td>120°、120°、120°</td><td>12.57 km</td></tr><tr><td>等边，边长 8 km</td><td>中心</td><td>120°、120°、120°</td><td>13.86 km</td></tr><tr><td>C 处的角 136°</td><td>顶点 C</td><td>–</td><td>8.62 km</td></tr></table>',
    en: '<table><tr><th>triangle</th><th>best point P</th><th>angles at P</th><th>smallest sum</th></tr><tr><td>A (1|1), B (9|2), C (4|7)</td><td>about (4.48|3.78)</td><td>120°, 120°, 120°</td><td>12.57 km</td></tr><tr><td>equilateral, side 8 km</td><td>centre</td><td>120°, 120°, 120°</td><td>13.86 km</td></tr><tr><td>angle 136° at C</td><td>corner C</td><td>–</td><td>8.62 km</td></tr></table>'
  },
  why: {
    de: '**Was macht die Aufgabe schwer?** Verschiebt man P auf A zu, wird eine Strecke kürzer, doch die anderen beiden werden meist länger. Die drei Strecken hängen alle an demselben Punkt. Aneinandergereiht wären sie ein Weg, und für Wege kennt man den besten: den geraden.\n\n**Warum gerade eine Drehung um 60°?** Wir drehen das Dreieck ABP um B. Jede Länge bleibt dabei erhalten, also ist A′P′ = AP. Außerdem ist BP′ = BP. Im Dreieck BPP′ sind damit zwei Seiten gleich lang, und der Winkel dazwischen ist 60°. Die beiden anderen Winkel sind gleich und ergeben zusammen 120°, also sind auch sie 60°. Das Dreieck ist gleichseitig, und PP′ ist so lang wie BP. Bei einem anderen Winkel würde das nicht klappen.\n\n**Warum ist damit alles bewiesen?** Die Summe AP + BP + CP ist genauso lang wie der Streckenzug C – P – P′ – A′. Der Punkt A′ entsteht aus A durch Drehung um B und hängt **nicht** von P ab. Die beiden Enden C und A′ liegen also fest. Jeder Streckenzug zwischen ihnen ist mindestens so lang wie die Strecke CA′. Diese Länge ist die Schranke.\n\n**Wird die Schranke auch erreicht?** Ja, wenn P und P′ auf der Strecke CA′ liegen, in der richtigen Reihenfolge. Dann ist der Winkel BPP′ = 60°, und weil C, P, P′ auf einer Geraden liegen, ist der Winkel BPC = 180° − 60° = 120°. Genauso ist der Winkel BP′A′ = 120°. Er ist der gedrehte Winkel BPA. Für den dritten bleiben 360° − 240° = 120°.\n\n**Warum braucht man die Bedingung mit 120°?** Im Inneren eines Dreiecks sieht man die Seite AB immer unter einem größeren Winkel, als es der Winkel bei C ist. Ist der Winkel bei C schon 120° oder mehr, kann es innen keinen Punkt mit 120° über AB geben. Der Streckenzug lässt sich dann nicht geradeziehen. Das Minimum liegt in diesem Fall an der Ecke C.\n\n**Was sagen die Gewichte dazu?** Im Modell hängt an jedem Faden das gleiche Gewicht. Das System kommt zur Ruhe, wenn die Gewichte zusammen so tief wie möglich hängen, also wenn über dem Tisch möglichst wenig Faden liegt. Drei gleich große Kräfte heben sich genau dann auf, wenn zwischen ihnen je 120° liegen. Die Physik findet denselben Punkt. Ein Beweis für die Mathematik ist das nicht, aber eine gute Kontrolle.\n\n**Wie konstruiert man den Punkt?** Errichte über der Seite AB nach außen ein gleichseitiges Dreieck. Seine neue Ecke ist genau A′. Verbinde sie mit C. Mache dasselbe über einer zweiten Seite. Der Schnittpunkt beider Strecken ist P.\n\n**Musterlösung: das gleichseitige Dreieck.** „Ein gleichseitiges Dreieck hat die Höhe h. Zeige, dass für jeden Punkt P im Inneren die Summe der Abstände zu den drei **Seiten** gleich h ist. Die Strecken von P zu den Ecken zerlegen das Dreieck in drei Teile. Jeder Teil hat eine Dreiecksseite a als Grundseite und einen der Abstände x, y, z als Höhe. Die Flächen zusammen ergeben das Ganze: a · x : 2 + a · y : 2 + a · z : 2 = a · h : 2. Also x + y + z = h.“\n\nHier geht es um die Abstände zu den Seiten, nicht zu den Ecken! Mit diesem Satz bekommt man sogar einen zweiten Beweis: Im Fermat-Punkt stellt man auf jede der drei Straßen in den Dörfern eine Senkrechte. Die drei Senkrechten bilden ein gleichseitiges Dreieck, und die Straßen sind die Abstände von P zu seinen Seiten.',
    zh: '**难在哪里？** 把 P 移向 A，一条变短，另外两条通常变长。三条线段都连在同一点上。如果它们首尾相接，就成为一条路，而路的最佳形状大家都知道：直的。\n\n**为什么偏偏旋转 60°？** 我们把三角形 ABP 绕 B 旋转。长度都不变，所以 A′P′ = AP，并且 BP′ = BP。三角形 BPP′ 有两边相等，夹角是 60°。另外两个角相等，和为 120°，所以也都是 60°。这个三角形是等边的，PP′ 与 BP 一样长。换成别的角度就不行。\n\n**为什么这样就全部证明了？** AP + BP + CP 正好等于折线 C – P – P′ – A′ 的长度。点 A′ 由 A 绕 B 旋转得到，**不**依赖于 P。所以两端 C 和 A′ 是固定的。它们之间的任何折线都不短于线段 CA′。这个长度就是界。\n\n**能达到这个界吗？** 能，只要 P 和 P′ 按正确的次序都在线段 CA′ 上。这时角 BPP′ = 60°，又因为 C、P、P′ 在一条直线上，所以角 BPC = 180° − 60° = 120°。同样角 BP′A′ = 120°，它就是旋转后的角 BPA。第三个角剩下 360° − 240° = 120°。\n\n**为什么需要 120° 这个条件？** 从三角形内部的点看边 AB，视角总比 C 处的角大。如果 C 处的角已经是 120° 或更大，内部就没有看 AB 正好是 120° 的点，折线也就拉不直。这时最小值在顶点 C 处。\n\n**砝码说明了什么？** 在模型里，每根线上挂着同样重的砝码。当砝码总体上尽可能低，也就是桌面上的线尽可能短时，系统静止。三个同样大的力，恰好在两两成 120° 时互相抵消。物理找到了同一个点。这不是数学证明，但是很好的检验。\n\n**怎样作出这个点？** 以 AB 为边向外作等边三角形，它的新顶点正是 A′。把它与 C 相连。对另一条边也这样做。两条线段的交点就是 P。\n\n**标准解答：等边三角形。** “等边三角形的高是 h。证明：对内部任意一点 P，它到三条**边**的距离之和等于 h。从 P 到各顶点的线段把三角形分成三块。每块以三角形的一条边 a 为底，以距离 x、y、z 中的一个为高。面积加起来等于整体：a × x ÷ 2 + a × y ÷ 2 + a × z ÷ 2 = a × h ÷ 2。所以 x + y + z = h。”\n\n注意，这里说的是到边的距离，不是到顶点的距离！用这个定理甚至能得到第二个证明：对费马点，在每个村庄处作该条路的垂线。三条垂线组成一个等边三角形，而三条路正是 P 到它各边的距离。',
    en: '**What makes the problem hard?** If you move P towards A, one line gets shorter, but the other two usually get longer. The three lines all hang on the same point. Joined one after the other they would be a path, and for paths you know the best one: the straight one.\n\n**Why a rotation by exactly 60°?** We turn the triangle ABP around B. Every length is kept, so A′P′ = AP. Moreover BP′ = BP. So in the triangle BPP′ two sides are equally long, and the angle in between is 60°. The two other angles are equal and make 120° together, so they are 60° as well. The triangle is equilateral, and PP′ is as long as BP. With another angle that would not work.\n\n**Why is everything proved with this?** The sum AP + BP + CP is as long as the chain of lines C – P – P′ – A′. The point A′ arises from A by a rotation around B and does **not** depend on P. So the two ends C and A′ are fixed. Every chain of lines between them is at least as long as the line CA′. This length is the bound.\n\n**Is the bound reached too?** Yes, if P and P′ lie on the line CA′, in the right order. Then the angle BPP′ = 60°, and because C, P, P′ lie on a straight line, the angle BPC = 180° − 60° = 120°. In the same way the angle BP′A′ = 120°. It is the turned angle BPA. For the third 360° − 240° = 120° are left.\n\n**Why do you need the condition with 120°?** From inside a triangle you always see the side AB at a larger angle than the angle at C. If the angle at C is already 120° or more, there can be no point inside with 120° over AB. The chain of lines then cannot be pulled straight. In this case the minimum is at the corner C.\n\n**What do the weights say?** In the model the same weight hangs on every string. The system comes to rest when the weights together hang as low as possible, so when as little string as possible lies above the table. Three equal forces cancel out exactly if there are 120° between each two of them. Physics finds the same point. This is not a proof for mathematics, but a good check.\n\n**How do you construct the point?** Build an equilateral triangle outwards on the side AB. Its new corner is exactly A′. Join it to C. Do the same on a second side. The point where both lines cross is P.\n\n**Model solution: the equilateral triangle.** “An equilateral triangle has the height h. Show that for every point P inside the sum of the distances from the three **sides** is equal to h. The lines from P to the corners divide the triangle into three parts. Every part has a side a of the triangle as its base and one of the distances x, y, z as its height. The areas together give the whole: a · x : 2 + a · y : 2 + a · z : 2 = a · h : 2. So x + y + z = h.”\n\nThis is about the distances from the sides, not from the corners! With this theorem you even get a second proof: at the Fermat point you put a perpendicular on each of the three roads in the villages. The three perpendiculars form an equilateral triangle, and the roads are the distances of P from its sides.'
  },
  formula: {
    intro: {
      de: 'A′ ist der um 60° um B gedrehte Punkt A, vom Dreieck weg gedreht:',
      zh: 'A′ 是 A 绕 B 向三角形外侧旋转 60° 得到的点：',
      en: 'A′ is the point A turned by 60° around B, away from the triangle:'
    },
    eq: 'AP + BP + CP ≥ CA′',
    read: {
      de: 'Die Summe der drei Straßen ist nie kürzer als die gerade Strecke von C nach A′.',
      zh: '三条路的总长不小于从 C 到 A′ 的直线距离。',
      en: 'The sum of the three roads is never shorter than the straight line from C to A′.'
    },
    symbols: [
      ['P', { de: 'Treffpunkt', zh: '集合点', en: 'meeting point' }],
      ['A, B, C', { de: 'die drei Dörfer', zh: '三个村庄', en: 'the three villages' }],
      ['A′', { de: 'gedrehter Punkt, unabhängig von P', zh: '旋转后的点，与 P 无关', en: 'turned point, independent of P' }]
    ],
    example: {
      de: 'Gleichseitig mit Seite 8 km: CA′ ist doppelt so lang wie die Höhe, 2 · 6,93 = 13,86 km.',
      zh: '边长 8 km 的等边三角形：CA′ 是高的两倍，2 × 6.93 = 13.86 km。',
      en: 'Equilateral with side 8 km: CA′ is twice as long as the height, 2 · 6.93 = 13.86 km.'
    },
    deeper: {
      de: 'Bei **vier** Dörfern an den Ecken eines Quadrats ist ein gemeinsamer Treffpunkt nicht das beste Straßennetz. Kürzer wird es mit **zwei** Kreuzungen, an denen sich je drei Straßen unter 120° treffen: Bei der Seite 1 sind das rund 2,73 statt 2,83 mit den Diagonalen. Seifenhäute zwischen zwei Platten mit vier Stiften bilden genau solche Netze.',
      zh: '**四个**村庄位于正方形的顶点时，共用一个集合点并不是最短的路网。用**两个**路口更短，每个路口处三条路两两成 120°：边长为 1 时约 2.73，而用对角线是 2.83。两块板之间、四根钉子之间的肥皂膜正好形成这样的网。',
      en: 'With **four** villages at the corners of a square a common meeting point is not the best road network. It gets shorter with **two** junctions at which three roads each meet at 120°: for the side 1 that is about 2.73 instead of 2.83 with the diagonals. Soap films between two plates with four pins form exactly such networks.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der beste Punkt ist der Schwerpunkt.“', zh: '“最佳点是重心。”', en: '“The best point is the centroid.”' },
      fix: {
        de: 'Der Schwerpunkt macht die Summe der **Quadrate** der Abstände klein. Das ist meist ein anderer Punkt.',
        zh: '重心使距离**平方**之和最小，一般是另一个点。',
        en: 'The centroid makes the sum of the **squares** of the distances small. That is usually another point.'
      }
    },
    {
      claim: { de: '„Der beste Punkt ist von allen Dörfern gleich weit entfernt.“', zh: '“最佳点到各村庄一样远。”', en: '“The best point is equally far from all villages.”' },
      fix: {
        de: 'Das ist der Umkreismittelpunkt. Er kann sogar weit außerhalb des Dreiecks liegen.',
        zh: '那是外心，它甚至可能远在三角形之外。',
        en: 'That is the circumcentre. It can even lie far outside the triangle.'
      }
    },
    {
      claim: { de: '„Die Winkel sind immer 120°.“', zh: '“角总是 120°。”', en: '“The angles are always 120°.”' },
      fix: {
        de: 'Nur wenn alle Winkel des Dreiecks kleiner als 120° sind. Sonst ist eine Ecke der beste Ort.',
        zh: '只有三角形的角都小于 120° 时才是。否则最佳位置是一个顶点。',
        en: 'Only if all angles of the triangle are smaller than 120°. Otherwise a corner is the best place.'
      }
    }
  ],
  life: {
    de: '**Leitungen und Netze:** Wer drei Orte mit möglichst wenig Kabel verbinden will, sucht genau diesen Punkt. In der Praxis verschieben Berge, Flüsse und Preise die Lösung.\n\n**Lagerhäuser:** Braucht ein Dorf doppelt so viele Lieferungen, hängt man im Modell ein doppelt so schweres Gewicht an seinen Faden. Der beste Ort rückt dann näher an dieses Dorf.\n\n**Geschichte:** Pierre de Fermat stellte die Aufgabe im 17. Jahrhundert, Evangelista Torricelli löste sie. Der Punkt heißt deshalb auch Torricelli-Punkt.\n\n**Zum Ausprobieren:** Bohre drei Löcher in einen festen Karton, führe drei Fäden hindurch und verknote sie oben. Hänge unten gleich schwere Muttern an und lass los. Reibung stört ein wenig, also rüttle vorsichtig.\n\n**Aufgabe zum Weiterdenken:** Ein Lagerfeuer F soll so zwischen vier Zelten stehen, dass die Summe der vier Wege möglichst klein ist. Die Zelte bilden ein Viereck mit einer **Delle**. Wo liegt F jetzt? Der Trick mit den Diagonalen aus dem Quiz klappt nicht mehr. Warum?',
    zh: '**管线与网络：** 想用最少的电缆连接三个地方，就要找这个点。实际中，山、河和价格会改变答案。\n\n**仓库：** 如果某个村庄需要两倍的货物，就在模型中给它的线挂两倍重的砝码。最佳位置就会向这个村庄靠近。\n\n**历史：** 皮埃尔·德·费马在 17 世纪提出这个问题，埃万杰利斯塔·托里拆利解决了它。所以这个点也叫托里拆利点。\n\n**动手试试：** 在硬纸板上钻三个孔，穿三根线，在上面打一个结。下面挂上一样重的螺母，然后放手。摩擦会有点妨碍，轻轻晃一晃。\n\n**思考题：** 在四顶帐篷之间生一堆篝火 F，使四条路的总长最短。四顶帐篷组成一个**有凹角**的四边形。这时 F 在哪里？测验里用对角线的窍门不再管用，为什么？',
    en: '**Cables and networks:** whoever wants to connect three places with as little cable as possible looks for exactly this point. In practice mountains, rivers and prices shift the solution.\n\n**Warehouses:** if one village needs twice as many deliveries, you hang a weight twice as heavy on its string in the model. The best place then moves closer to this village.\n\n**History:** Pierre de Fermat posed the problem in the 17th century, Evangelista Torricelli solved it. So the point is also called the Torricelli point.\n\n**Try it out:** drill three holes into firm cardboard, pass three strings through and knot them together on top. Hang equally heavy nuts underneath and let go. Friction disturbs a little, so shake gently.\n\n**A problem to think about:** a campfire F is to stand between four tents so that the sum of the four ways is as small as possible. The tents form a quadrilateral with a **dent**. Where is F now? The trick with the diagonals from the quiz no longer works. Why?'
  },
  quiz: [
    {
      q: {
        de: 'Ein gleichseitiges Dreieck hat die Höhe 9 cm. P liegt innen und hat von zwei Seiten die Abstände 2 cm und 4 cm. Wie weit ist P von der dritten Seite entfernt?',
        zh: '等边三角形的高是 9 cm。内部一点 P 到两条边的距离是 2 cm 和 4 cm。它到第三条边多远？',
        en: 'An equilateral triangle has the height 9 cm. P lies inside and is 2 cm and 4 cm away from two sides. How far is P from the third side?'
      },
      options: [
        { de: '6 cm', zh: '6 cm', en: '6 cm' },
        { de: 'Das hängt von der Lage ab.', zh: '取决于位置。', en: 'That depends on the position.' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' }
      ],
      answer: 2,
      explain: {
        de: 'Die drei Abstände ergeben zusammen die Höhe: 9 − 2 − 4 = 3.',
        zh: '三个距离之和等于高：9 − 2 − 4 = 3。',
        en: 'The three distances together give the height: 9 − 2 − 4 = 3.'
      }
    },
    {
      q: { de: 'Warum kann man den Punkt A′ einzeichnen, bevor man P kennt?', zh: '为什么还不知道 P 时就能画出 A′？', en: 'Why can the point A′ be drawn before P is known?' },
      options: [
        { de: 'A′ liegt immer auf BC.', zh: 'A′ 总在 BC 上。', en: 'A′ always lies on BC.' },
        { de: 'A′ hängt nur von A und B ab.', zh: 'A′ 只取决于 A 和 B。', en: 'A′ depends only on A and B.' },
        { de: 'A′ ist der Spiegelpunkt von P.', zh: 'A′ 是 P 的对称点。', en: 'A′ is the mirror point of P.' }
      ],
      answer: 1,
      explain: { de: 'Man dreht A um 60° um B. P kommt dabei nicht vor.', zh: '把 A 绕 B 旋转 60°，与 P 无关。', en: 'You turn A by 60° around B. P does not occur in this.' }
    },
    {
      q: {
        de: 'Ein Dreieck hat drei gleich lange Straßen im besten Punkt, jede 5 km. Was für ein Dreieck ist es?',
        zh: '某三角形在最佳点处三条路一样长，各 5 km，这是什么三角形？',
        en: 'A triangle has three equally long roads at the best point, 5 km each. What kind of triangle is it?'
      },
      options: [
        { de: 'ein gleichseitiges', zh: '等边三角形', en: 'an equilateral one' },
        { de: 'ein rechtwinkliges', zh: '直角三角形', en: 'a right-angled one' },
        { de: 'irgendeines', zh: '任意的', en: 'any' }
      ],
      answer: 0,
      explain: {
        de: 'Drei gleich lange Strecken im Abstand von je 120°: Die Ecken liegen gleichmäßig auf einem Kreis.',
        zh: '三条一样长的线段两两成 120°，顶点均匀分布在一个圆上。',
        en: 'Three equally long lines with 120° between them: the corners lie evenly on a circle.'
      }
    }
  ],
  ledger: [
    { v: 120, calc: () => 180 - 60, note: '' },
    { v: 13.86, calc: () => 8 * Math.sqrt(3), note: '' },
    { v: 6.93, calc: () => 4 * Math.sqrt(3), note: '' },
    { v: 2.73, calc: () => 1 + Math.sqrt(3), note: '' },
    { v: 2.83, calc: () => 2 * Math.SQRT2, note: '' },
    { v: 8.62, calc: () => 2 * Math.hypot(4, 1.6), note: '' },
    { v: 136, calc: () => 2 * Math.atan(4 / 1.6) * 180 / Math.PI, note: '' },
    { v: 3, calc: () => 9 - 2 - 4, note: '' }
  ]
});
