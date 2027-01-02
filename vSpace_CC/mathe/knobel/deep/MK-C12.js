/* MK-C12 · Wissen: Das Tetraeder im Würfel: schwierige Körper in einfache Kästen stellen */
Lab.deep({
  id: 'MK-C12',
  lead: {
    de: 'Höhe, Volumen, Schnitte: Am Tetraeder ist alles mühsam, solange es allein dasteht. Im passenden Würfel werden daraus Aufgaben für das Kopfrechnen.',
    zh: '高、体积、截面：四面体单独放着时，一切都很费劲。放进合适的正方体里，就变成了口算题。',
    en: 'Height, volume, sections: with the tetrahedron everything is laborious as long as it stands alone. In the right cube it all becomes mental arithmetic.'
  },
  seen: {
    de: '<table><tr><th>Schnitthöhe im Würfel (Kante 6 cm)</th><th>Seiten des Rechtecks</th><th>Umfang</th><th>Fläche</th></tr><tr><td>1 cm</td><td>7,07 und 1,41 cm</td><td>16,97 cm</td><td>10 cm²</td></tr><tr><td>2 cm</td><td>5,66 und 2,83 cm</td><td>16,97 cm</td><td>16 cm²</td></tr><tr><td>3 cm</td><td>4,24 und 4,24 cm</td><td>16,97 cm</td><td>18 cm²</td></tr><tr><td>4 cm</td><td>2,83 und 5,66 cm</td><td>16,97 cm</td><td>16 cm²</td></tr></table>',
    zh: '<table><tr><th>截面高度（正方体棱长 6 cm）</th><th>长方形的边</th><th>周长</th><th>面积</th></tr><tr><td>1 cm</td><td>7.07 和 1.41 cm</td><td>16.97 cm</td><td>10 cm²</td></tr><tr><td>2 cm</td><td>5.66 和 2.83 cm</td><td>16.97 cm</td><td>16 cm²</td></tr><tr><td>3 cm</td><td>4.24 和 4.24 cm</td><td>16.97 cm</td><td>18 cm²</td></tr><tr><td>4 cm</td><td>2.83 和 5.66 cm</td><td>16.97 cm</td><td>16 cm²</td></tr></table>',
    en: '<table><tr><th>height of the cut in the cube (edge 6 cm)</th><th>sides of the rectangle</th><th>perimeter</th><th>area</th></tr><tr><td>1 cm</td><td>7.07 and 1.41 cm</td><td>16.97 cm</td><td>10 cm²</td></tr><tr><td>2 cm</td><td>5.66 and 2.83 cm</td><td>16.97 cm</td><td>16 cm²</td></tr><tr><td>3 cm</td><td>4.24 and 4.24 cm</td><td>16.97 cm</td><td>18 cm²</td></tr><tr><td>4 cm</td><td>2.83 and 5.66 cm</td><td>16.97 cm</td><td>16 cm²</td></tr></table>'
  },
  why: {
    de: '**Warum passt das Tetraeder genau hinein?** Ein Würfel hat acht Ecken. Nimmt man nur jede zweite, also vier, die paarweise nicht durch eine Würfelkante verbunden sind, so liegen je zwei davon auf einer gemeinsamen Seitenfläche, und zwar schräg gegenüber. Alle sechs Verbindungen sind Flächendiagonalen, und die sind gleich lang. Ein Körper mit vier Ecken und sechs gleichen Kanten ist das regelmäßige Tetraeder.\n\n**Warum ist das Volumen genau ein Drittel?** Abgeschnitten werden vier gleiche Ecken. Jede ist eine Pyramide, deren Boden ein halbes Quadrat ist und deren Höhe eine Würfelkante ist. Ihr Volumen ist ein Drittel von einem halben Würfel, also ein Sechstel. Vier Sechstel weg, zwei Sechstel bleiben: ein Drittel.\n\n**Gilt das auch im Quader?** Ja. Mit den Kanten a, b und c hat jede Ecke das Volumen (a · b : 2) · c : 3, also wieder ein Sechstel des Kastens. Der Würfel ist nur der Sonderfall, in dem alle Tetraederkanten gleich lang werden.\n\n**Wie bekommt man jetzt die Höhe?** Rückwärts! Das Volumen 72 cm³ ist auch Grundfläche mal Höhe durch drei. Die Kante ist 8,49 cm lang, und ein gleichseitiges Dreieck mit dieser Seite hat rund 31,18 cm² Fläche. Also ist die Höhe 3 · 72 : 31,18 ≈ 6,93 cm. Der Abstand zweier gegenüberliegender **Kanten** ist viel einfacher: Sie liegen in zwei gegenüberliegenden Würfelflächen, der Abstand ist 6 cm.\n\n**Warum ist der waagerechte Schnitt ein Rechteck?** Unten liegt eine Tetraederkante, oben eine andere. Der Schnitt trifft die vier übrigen Kanten. In jeder Seitenfläche des Tetraeders ist die Schnittlinie parallel zu der Kante, die unten oder oben waagerecht liegt. Also hat das Viereck zwei Seiten parallel zur unteren und zwei parallel zur oberen Kante. Diese beiden Kanten sind Diagonalen von Quadraten in verschiedener Richtung, sie stehen senkrecht zueinander. Darum sind alle Winkel 90°.\n\n**Warum bleibt der Umfang gleich?** In halber Höhe ist jede Seite halb so lang wie eine Kante. Auf ein Drittel der Höhe ist die eine Seite zwei Drittel und die andere ein Drittel der Kante lang. Allgemein wächst die eine genau so schnell, wie die andere schrumpft. Zwei benachbarte Seiten ergeben immer **eine ganze Kante**, und der Umfang ist immer zwei Kanten: 2 · 8,49 ≈ 16,97 cm.\n\n**Und die Fläche?** Bei festem Umfang hat unter allen Rechtecken das Quadrat die größte Fläche. Der größte Schnitt liegt also genau in der Mitte: 18 cm².\n\n**Musterlösung: der Körper aus den Kantenmitten.** „Im Würfel mit der Kante 6 cm steckt ein regelmäßiges Tetraeder. Verbinde die Mitten seiner sechs Kanten. Welches Volumen hat der entstehende Körper? Jede Tetraederkante ist eine Flächendiagonale des Würfels. Ihre Mitte ist die Mitte einer Würfelfläche, und jede der sechs Flächen kommt genau einmal vor. Die vier Mitten der Seitenflächen bilden auf halber Höhe ein Quadrat, dessen Diagonalen 6 cm lang sind. Seine Fläche ist 6 · 6 : 2 = 18 cm². Die Mitten von Boden und Deckel liegen 3 cm darunter und 3 cm darüber. Der Körper besteht aus zwei Pyramiden, zusammen 2 · 18 · 3 : 3 = 36 cm³.“\n\n**Die Kontrolle auf einem zweiten Weg:** Vom Tetraeder bleiben außen vier kleine Tetraeder übrig, jedes mit halber Kantenlänge, also einem Achtel des Volumens. 72 − 4 · 9 = 36 cm³. Zwei Wege, ein Ergebnis: Das gibt Sicherheit.',
    zh: '**为什么四面体正好放得进去？** 正方体有八个顶点。隔一个取一个，即取四个两两不被棱连接的顶点，那么其中每两个都在同一个面上，并且斜对着。六条连线都是面对角线，长度相等。有四个顶点和六条等长棱的立体就是正四面体。\n\n**为什么体积正好是三分之一？** 切掉四个一样的角。每个角是一个棱锥，底面是半个正方形，高是正方体的棱。它的体积是半个正方体的三分之一，即六分之一。去掉六分之四，剩六分之二：三分之一。\n\n**长方体中也成立吗？** 成立。棱长为 a、b、c 时，每个角的体积是 (a × b ÷ 2) × c ÷ 3，仍是盒子的六分之一。正方体只是四面体所有棱等长的特殊情形。\n\n**现在怎样得到高？** 倒过来！体积 72 cm³ 也等于底面积乘高除以三。棱长 8.49 cm，以它为边的等边三角形面积约 31.18 cm²。所以高是 3 × 72 ÷ 31.18 ≈ 6.93 cm。相对两条**棱**之间的距离就简单多了：它们在正方体相对的两个面上，距离是 6 cm。\n\n**为什么水平截面是长方形？** 下面有一条四面体的棱，上面有另一条。截面与其余四条棱相交。在四面体的每个面上，截线都平行于位于底部或顶部的那条水平棱。所以四边形有两边平行于下棱，两边平行于上棱。这两条棱是正方形中方向不同的对角线，互相垂直。因此所有的角都是 90°。\n\n**为什么周长不变？** 在一半高度处，每条边都是棱的一半。在三分之一高度处，一边是棱的三分之二，另一边是三分之一。一般地，一边增加多少，另一边就减少多少。相邻两边之和总是**一整条棱**，周长总是两条棱：2 × 8.49 ≈ 16.97 cm。\n\n**面积呢？** 周长固定时，所有长方形中正方形面积最大。所以最大的截面正好在中间：18 cm²。\n\n**标准解答：棱中点组成的立体。** “棱长 6 cm 的正方体中有一个正四面体。连接它六条棱的中点，得到的立体体积是多少？四面体的每条棱是正方体的面对角线，它的中点就是正方体一个面的中心，六个面各出现一次。四个侧面的中心在一半高度处组成正方形，对角线长 6 cm，面积是 6 × 6 ÷ 2 = 18 cm²。底面和顶面的中心在它下方 3 cm 和上方 3 cm。立体由两个棱锥组成，共 2 × 18 × 3 ÷ 3 = 36 cm³。”\n\n**用第二种方法检验：** 四面体外围剩下四个小四面体，棱长都是一半，体积各是八分之一。72 − 4 × 9 = 36 cm³。两条路，一个结果，这样就放心了。',
    en: '**Why does the tetrahedron fit in exactly?** A cube has eight corners. If you take only every second one, so four that are not joined to each other by an edge of the cube, then any two of them lie on a common face, diagonally opposite. All six connections are face diagonals, and these are equally long. A solid with four corners and six equal edges is the regular tetrahedron.\n\n**Why is the volume exactly one third?** Four equal corners are cut off. Each is a pyramid whose base is half a square and whose height is an edge of the cube. Its volume is a third of half a cube, so a sixth. Four sixths gone, two sixths left: one third.\n\n**Does this hold in a box too?** Yes. With the edges a, b and c every corner has the volume (a · b : 2) · c : 3, so again a sixth of the box. The cube is only the special case in which all edges of the tetrahedron become equally long.\n\n**How do you get the height now?** Backwards! The volume 72 cm³ is also base area times height divided by three. The edge is 8.49 cm long, and an equilateral triangle with this side has an area of about 31.18 cm². So the height is 3 · 72 : 31.18 ≈ 6.93 cm. The distance between two opposite **edges** is much simpler: they lie in two opposite faces of the cube, the distance is 6 cm.\n\n**Why is the horizontal section a rectangle?** At the bottom lies one edge of the tetrahedron, at the top another. The cut meets the four remaining edges. In every face of the tetrahedron the cutting line is parallel to the edge that lies horizontally at the bottom or at the top. So the quadrilateral has two sides parallel to the lower and two parallel to the upper edge. These two edges are diagonals of squares in different directions, they are at right angles to each other. Therefore all angles are 90°.\n\n**Why does the perimeter stay the same?** At half the height every side is half as long as an edge. At a third of the height one side is two thirds and the other one third of the edge. In general the one grows exactly as fast as the other shrinks. Two neighbouring sides always make **one whole edge**, and the perimeter is always two edges: 2 · 8.49 ≈ 16.97 cm.\n\n**And the area?** With a fixed perimeter the square has the largest area of all rectangles. So the largest section lies exactly in the middle: 18 cm².\n\n**Model solution: the solid from the midpoints of the edges.** “In the cube with the edge 6 cm there is a regular tetrahedron. Join the midpoints of its six edges. What is the volume of the solid that arises? Every edge of the tetrahedron is a face diagonal of the cube. Its midpoint is the centre of a face of the cube, and each of the six faces occurs exactly once. The four centres of the side faces form a square at half the height whose diagonals are 6 cm long. Its area is 6 · 6 : 2 = 18 cm². The centres of the bottom and the top lie 3 cm below and 3 cm above. The solid consists of two pyramids, together 2 · 18 · 3 : 3 = 36 cm³.”\n\n**The check in a second way:** of the tetrahedron four small tetrahedra are left over on the outside, each with half the edge length, so with an eighth of the volume. 72 − 4 · 9 = 36 cm³. Two ways, one result: that gives certainty.'
  },
  formula: {
    intro: {
      de: 'Ein Quader mit den Kanten a, b, c, in den genauso ein Tetraeder gestellt wird:',
      zh: '棱长为 a、b、c 的长方体，以同样方式放入四面体：',
      en: 'A box with the edges a, b, c, into which a tetrahedron is placed in the same way:'
    },
    eq: { de: 'V = a · b · c : 3', zh: 'V = a × b × c ÷ 3', en: 'V = a · b · c : 3' },
    read: { de: 'Das Tetraeder füllt ein Drittel des Kastens.', zh: '四面体占盒子的三分之一。', en: 'The tetrahedron fills one third of the box.' },
    symbols: [
      ['V', { de: 'Volumen des Tetraeders', zh: '四面体的体积', en: 'volume of the tetrahedron' }],
      ['a, b, c', { de: 'Kanten des Kastens', zh: '盒子的棱长', en: 'edges of the box' }]
    ],
    example: { de: 'a = b = c = 6 cm: V = 216 : 3 = 72 cm³.', zh: 'a = b = c = 6 cm：V = 216 ÷ 3 = 72 cm³。', en: 'a = b = c = 6 cm: V = 216 : 3 = 72 cm³.' },
    deeper: {
      de: 'Die übrigen vier Würfelecken bilden ein zweites Tetraeder. Beide durchdringen sich zu einem achtzackigen Stern, den Johannes Kepler „Stella octangula“ nannte. Ihr gemeinsamer Kern ist genau das Oktaeder der Musterlösung. Zusammen füllen sie 72 + 72 − 36 = 108 cm³, das ist die **Hälfte** des Würfels.',
      zh: '正方体剩下的四个顶点组成第二个四面体。两者互相穿插，成为一个八角星，约翰内斯·开普勒称它为“Stella octangula”。它们的公共部分正是标准解答中的八面体。合起来占 72 + 72 − 36 = 108 cm³，是正方体的**一半**。',
      en: 'The other four corners of the cube form a second tetrahedron. Both pass through each other and make a star with eight points, which Johannes Kepler called “Stella octangula”. Their common core is exactly the octahedron of the model solution. Together they fill 72 + 72 − 36 = 108 cm³, that is **half** of the cube.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Das Tetraeder ist halb so groß wie der Würfel, man sieht es ja.“',
        zh: '“四面体是正方体的一半，一看就知道。”',
        en: '“The tetrahedron is half as large as the cube, you can see it.”'
      },
      fix: {
        de: 'Das Auge täuscht sich bei Körpern leicht. Die Rechnung ergibt ein Drittel.',
        zh: '眼睛判断立体很容易出错。计算结果是三分之一。',
        en: 'The eye is easily deceived with solids. The calculation gives one third.'
      }
    },
    {
      claim: { de: '„Die Höhe des Tetraeders ist die Würfelkante.“', zh: '“四面体的高就是正方体的棱。”', en: '“The height of the tetrahedron is the edge of the cube.”' },
      fix: {
        de: '6 cm ist der Abstand gegenüberliegender **Kanten**. Die Höhe von einer Ecke zur Fläche gegenüber ist rund 6,93 cm.',
        zh: '6 cm 是相对两**棱**的距离。从顶点到对面的高约 6.93 cm。',
        en: '6 cm is the distance between opposite **edges**. The height from a corner to the face opposite is about 6.93 cm.'
      }
    },
    {
      claim: { de: '„Gleicher Umfang, also gleiche Fläche.“', zh: '“周长相同，所以面积相同。”', en: '“Same perimeter, so same area.”' },
      fix: {
        de: 'Die Tabelle widerlegt das: 10, 16 und 18 cm² bei gleichem Umfang.',
        zh: '表格就否定了这一点：周长相同，面积有 10、16 和 18 cm²。',
        en: 'The table disproves this: 10, 16 and 18 cm² with the same perimeter.'
      }
    }
  ],
  life: {
    de: '**Moleküle:** Im Methan sitzt ein Kohlenstoffatom in der Mitte, vier Wasserstoffatome zeigen zu den Ecken eines Tetraeders. Im Würfel lässt sich der Winkel zwischen zwei Bindungen leicht berechnen, er ist rund 109,5°.\n\n**Verpackung:** Getränke gab es früher oft in Packungen in Form eines Tetraeders. Man bekam sie aus einem einfachen Schlauch, den man zweimal quer zueinander zuschweißte.\n\n**Zum Ausprobieren:** Schneide einen Würfel aus einem festen Stück Käse oder Knetmasse und trenne mit einem Erwachsenen die vier Ecken ab. Wiege das Mittelstück und den ganzen Würfel.\n\n**Aufgabe zum Weiterdenken:** Ein Tetraeder hat drei Paare gleich langer gegenüberliegender Kanten. Die Quadrate dieser Längen sind 25, 34 und 41 cm². Wie groß ist sein Volumen? Tipp: Suche den Kasten, in den es passt, und benutze dreimal Pythagoras.',
    zh: '**分子：** 甲烷中，碳原子在中心，四个氢原子指向四面体的四个顶点。借助正方体很容易算出两个键之间的角，约 109.5°。\n\n**包装：** 从前饮料常装在四面体形的包装里。做法很简单：把一根管子的两端沿互相垂直的方向封口。\n\n**动手试试：** 用一块硬奶酪或橡皮泥切一个正方体，和大人一起切掉四个角。称一称中间部分和整个正方体。\n\n**思考题：** 一个四面体的三对相对的棱分别等长，这些长度的平方是 25、34 和 41 cm²。它的体积是多少？提示：找出它所在的盒子，用三次勾股定理。',
    en: '**Molecules:** in methane a carbon atom sits in the middle, four hydrogen atoms point to the corners of a tetrahedron. In the cube the angle between two bonds is easy to calculate, it is about 109.5°.\n\n**Packaging:** drinks used to come often in packages shaped like a tetrahedron. They were made from a simple tube that was sealed twice at right angles to each other.\n\n**Try it out:** cut a cube from a firm piece of cheese or modelling clay and, with an adult, cut off the four corners. Weigh the middle piece and the whole cube.\n\n**A problem to think about:** a tetrahedron has three pairs of equally long opposite edges. The squares of these lengths are 25, 34 and 41 cm². How large is its volume? Hint: look for the box into which it fits, and use Pythagoras three times.'
  },
  quiz: [
    {
      q: {
        de: 'Ein regelmäßiges Tetraeder steckt mit allen vier Ecken in den Ecken eines Würfels mit 10 cm Kante. Wie weit sind zwei gegenüberliegende Tetraederkanten voneinander entfernt?',
        zh: '正四面体的四个顶点都在棱长 10 cm 的正方体的顶点上。它相对的两条棱相距多远？',
        en: 'A regular tetrahedron has all four corners in the corners of a cube with an edge of 10 cm. How far apart are two opposite edges of the tetrahedron?'
      },
      options: [{ de: '5 cm', zh: '5 cm', en: '5 cm' }, { de: 'rund 14,1 cm', zh: '约 14.1 cm', en: 'about 14.1 cm' }, { de: '10 cm', zh: '10 cm', en: '10 cm' }],
      answer: 2,
      explain: { de: 'Sie liegen in gegenüberliegenden Würfelflächen.', zh: '它们在正方体相对的两个面上。', en: 'They lie in opposite faces of the cube.' }
    },
    {
      q: {
        de: 'Ein regelmäßiges Tetraeder hat die Kante 8 cm. Man schneidet es parallel zu zwei gegenüberliegenden Kanten, der Schnitt geht durch das Innere. Welchen Umfang hat die Schnittfläche?',
        zh: '正四面体棱长 8 cm。用平行于两条相对棱的平面切开它，平面经过内部。截面的周长是多少？',
        en: 'A regular tetrahedron has the edge 8 cm. It is cut parallel to two opposite edges, and the cut passes through the interior. What is the perimeter of the section?'
      },
      options: [
        { de: '16 cm', zh: '16 cm', en: '16 cm' },
        { de: 'Das hängt von der Höhe ab.', zh: '取决于高度。', en: 'That depends on the height.' },
        { de: '32 cm', zh: '32 cm', en: '32 cm' }
      ],
      answer: 0,
      explain: { de: 'Immer zwei Kanten: 2 · 8 = 16 cm.', zh: '总是两条棱：2 × 8 = 16 cm。', en: 'Always two edges: 2 · 8 = 16 cm.' }
    },
    {
      q: {
        de: 'Warum berechnet man das Tetraeder über die abgeschnittenen Ecken?',
        zh: '为什么通过切掉的角来计算四面体？',
        en: 'Why is the tetrahedron calculated via the corners that were cut off?'
      },
      options: [
        { de: 'weil die Ecken größer sind als das Mittelstück', zh: '因为每个角比中间部分大', en: 'because the corners are larger than the middle piece' },
        { de: 'weil ihre Maße direkt aus dem Würfel folgen', zh: '因为它们的尺寸直接来自正方体', en: 'because their measurements follow directly from the cube' },
        { de: 'weil ein Tetraeder keine Volumenformel hat', zh: '因为四面体没有体积公式', en: 'because a tetrahedron has no volume formula' }
      ],
      answer: 1,
      explain: {
        de: 'Boden und Höhe jeder Ecke sind Würfelkanten und rechte Winkel.',
        zh: '每个角的底和高都是正方体的棱，并且成直角。',
        en: 'Base and height of every corner are cube edges with right angles.'
      }
    }
  ],
  ledger: [
    { v: 8.49, calc: () => 6 * Math.SQRT2, note: '' },
    { v: 16.97, calc: () => 12 * Math.SQRT2, note: '' },
    { v: 7.07, calc: () => 5 * Math.SQRT2, note: '' },
    { v: 1.41, calc: () => Math.SQRT2, note: '' },
    { v: 5.66, calc: () => 4 * Math.SQRT2, note: '' },
    { v: 2.83, calc: () => 2 * Math.SQRT2, note: '' },
    { v: 4.24, calc: () => 3 * Math.SQRT2, note: '' },
    { v: 31.18, calc: () => 72 * Math.sqrt(3) / 4, note: '' },
    { v: 6.93, calc: () => 216 / (18 * Math.sqrt(3)), note: '' },
    { v: 18, calc: () => 36 / 2, note: '' },
    { v: 72, calc: () => 216 / 3, note: '' },
    { v: 36, calc: () => 2 * 18 * 3 / 3, note: '' },
    { v: 108, calc: () => 72 + 72 - 36, note: '' },
    { v: 9, calc: () => 72 / 8, note: '' },
    { v: 109.5, calc: () => Math.acos(-1 / 3) * 180 / Math.PI, note: '' }
  ]
});
