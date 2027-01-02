/* MK-C21 · Wissen: Die Vierteldrehung als Beweismittel */
Lab.deep({
  id: 'MK-C21',
  lead: {
    de: 'Manche Figuren enthalten alles, was man braucht, nur an der falschen Stelle. Eine Drehung um 90° bringt die Teile zusammen und verändert dabei weder Längen noch Winkel.',
    zh: '有些图形里什么都有，只是位置不对。转 90° 就把它们凑到一起，而长度和角度都不变。',
    en: 'Some figures contain everything you need, only in the wrong place. A turn by 90° brings the parts together and changes neither lengths nor angles.'
  },
  seen: {
    de: '<table><tr><th>Figur</th><th>gedreht</th><th>Ergebnis</th></tr><tr><td>zwei Quadrate am Dreieck</td><td>AEC um A</td><td>EC = BG, senkrecht</td></tr><tr><td>Punkt mit 7, 6, 11</td><td>ABP um B</td><td>Winkel APB = 135°</td></tr><tr><td>Punkt (3 | 4), Seite 12</td><td>–</td><td>73 + 97 = 25 + 145 = 170</td></tr></table>',
    zh: '<table><tr><th>图形</th><th>转动</th><th>结果</th></tr><tr><td>三角形上的两个正方形</td><td>AEC 绕 A</td><td>EC = BG，互相垂直</td></tr><tr><td>距离为 7、6、11 的点</td><td>ABP 绕 B</td><td>角 APB = 135°</td></tr><tr><td>点 (3, 4)，边长 12</td><td>–</td><td>73 + 97 = 25 + 145 = 170</td></tr></table>',
    en: '<table><tr><th>figure</th><th>turned</th><th>result</th></tr><tr><td>two squares on a triangle</td><td>AEC about A</td><td>EC = BG, perpendicular</td></tr><tr><td>point with 7, 6, 11</td><td>ABP about B</td><td>angle APB = 135°</td></tr><tr><td>point (3, 4), side 12</td><td>–</td><td>73 + 97 = 25 + 145 = 170</td></tr></table>'
  },
  why: {
    de: '**Was leistet eine Drehung?** Sie ist eine Bewegung: Jede Strecke behält ihre Länge, jeder Winkel seine Größe. Außerdem dreht sie **jede** Gerade um denselben Winkel, gleich wo sie liegt. Deshalb beweist eine einzige Vierteldrehung zwei Dinge auf einmal, nämlich „gleich lang“ und „senkrecht“.\n\n**Warum landet E auf B und C auf G?** An der Ecke A gehen von jedem Quadrat zwei Seiten aus, gleich lang und im rechten Winkel. Die Vierteldrehung um A macht also aus AE die Seite AB und aus AC die Seite AG. Wer das sagt, hat den ganzen Beweis. Über das Dreieck ABC muss nichts bekannt sein, auch nicht sein Winkel bei A.\n\n**Woran erkennt man das richtige Zentrum?** Suche einen Punkt, von dem zwei gleich lange Strecken im rechten Winkel ausgehen. In einem Quadrat ist das jede Ecke. Im zweiten Beispiel nehmen wir B, weil dort BA und BC ausgehen und weil die bekannte Strecke PB mitgedreht wird. Dadurch entsteht das Dreieck BPQ, ein halbes Quadrat.\n\n**Warum hilft die 72?** Aus PB = 6 wird PQ² = 36 + 36 = 72. Nun haben wir ein Dreieck, in dem alle drei Seiten bekannt sind: √72, 7 und 11. Wegen 72 + 49 = 121 ist es rechtwinklig, und zwar gegenüber der längsten Seite, also bei Q. Die Zahlen 7, 6, 11 sind nicht zufällig gewählt: 2 · 6² = 11² − 7².\n\n**Warum gilt der Satz mit den vier Ecken?** Fälle von P Lote auf die vier Seiten. Die Abstände seien l, r, o und u (links, rechts, oben, unten). Dann ist PA² = l² + o² und PC² = r² + u², die Summe also l² + r² + o² + u². Bei B und D kommen dieselben vier Quadrate vor, nur anders gepaart. Weil nur rechte Winkel gebraucht wurden, gilt der Satz in jedem Rechteck.\n\n**Gibt es das auch mit anderen Winkeln?** Ja. Bei gleichseitigen Dreiecken dreht man um **60°**. Die Strecke PQ ist dann genauso lang wie PB, denn das Dreieck BPQ ist gleichseitig. Der Gedanke bleibt derselbe: Die Figur sagt, um welchen Winkel zu drehen ist.\n\n**Kann man damit auch Flächen bestimmen?** Ja, und oft verblüffend kurz. Ein Viereck ABCD hat rechte Winkel bei A und bei C, und es ist AB = AD. Der Abstand von A zur Geraden BC beträgt 5. Mehr ist nicht bekannt, gesucht ist die Fläche. Fälle das Lot von A auf BC, der Fußpunkt heißt H. Drehe das Dreieck ABH um 90° um A, sodass B auf D fällt. Die Winkel des Vierecks bei B und D ergeben zusammen 180°, darum passt das gedrehte Stück lückenlos an CD. Aus dem Viereck ist ein Quadrat mit der Seite 5 geworden. Die Fläche ist 25, gleich welche Form das Viereck hatte.\n\n**Worauf muss man beim Aufschreiben achten?** Nenne drei Dinge: das Zentrum, den Winkel mit seiner Richtung und wohin jeder wichtige Punkt fällt. Begründe jede Landung mit gleich langen Strecken und passenden Winkeln. Sätze wie „man sieht, dass“ kosten Punkte, auch wenn das Ergebnis stimmt.\n\n**Musterlösung: der 45°-Winkel im Quadrat.** „Im Quadrat ABCD liegt E auf BC und F auf CD, und der Winkel EAF ist 45°. Zeige: EF = BE + DF. Wir drehen das Dreieck ADF um 90° um A, sodass D auf B fällt. F landet auf F′. Weil bei B zwei rechte Winkel zusammenstoßen, liegen F′, B und E auf einer Geraden, und F′E = DF + BE. Der Winkel F′AE besteht aus den Winkeln DAF und BAE. Diese ergeben zusammen 90° − 45° = 45°. Die Dreiecke F′AE und FAE stimmen also in AF′ = AF, in der gemeinsamen Seite AE und im Winkel 45° dazwischen überein. Sie sind kongruent, und daher ist EF = F′E = BE + DF.“\n\nZwei Stellen werden gern vergessen: dass F′, B und E wirklich auf einer Geraden liegen, und welcher Kongruenzsatz benutzt wird.',
    zh: '**转动有什么用？** 它是一种刚体运动：每条线段的长度、每个角的大小都不变。而且不论在哪里，**每条**直线都转过同样的角。所以转一次 90° 就同时证明两件事：“等长”和“垂直”。\n\n**为什么 E 落到 B，C 落到 G？** 在顶点 A 处，每个正方形都引出两条等长且垂直的边。绕 A 转 90°，AE 变成 AB，AC 变成 AG。说出这一点，证明就完成了。对三角形 ABC 不需要知道什么，连 A 处的角也不用。\n\n**怎样找对中心？** 找一个点，从它引出两条等长且垂直的线段。在正方形里，每个顶点都是。第二个例子取 B，因为 BA 和 BC 从那里引出，而且已知的 PB 也跟着转，于是出现三角形 BPQ，它是半个正方形。\n\n**72 有什么用？** 由 PB = 6 得 PQ² = 36 + 36 = 72。现在有一个三角形三边都已知：√72、7、11。因为 72 + 49 = 121，它是直角三角形，直角对着最长边，即在 Q 处。7、6、11 不是随便选的：2 × 6² = 11² − 7²。\n\n**为什么四个顶点的定理成立？** 从 P 向四条边作垂线，距离设为 l、r、o、u（左、右、上、下）。那么 PA² = l² + o²，PC² = r² + u²，和是 l² + r² + o² + u²。B 和 D 那边也是这四个平方，只是配对不同。因为只用到直角，所以在任何长方形里都成立。\n\n**别的角度也行吗？** 行。对等边三角形就转 **60°**。这时 PQ 与 PB 一样长，因为三角形 BPQ 是等边的。想法不变：图形会告诉你该转多少度。\n\n**也能用来求面积吗？** 能，而且往往短得惊人。四边形 ABCD 在 A 和 C 处是直角，AB = AD，A 到直线 BC 的距离是 5。别的都不知道，求面积。从 A 向 BC 作垂线，垂足为 H。把三角形 ABH 绕 A 转 90°，使 B 落到 D。四边形在 B 和 D 处的角合起来是 180°，所以转过去的那块正好无缝地接在 CD 上。四边形变成了边长 5 的正方形，面积是 25，与四边形原来的形状无关。\n\n**写解答时要注意什么？** 写清三件事：转动中心、转的角度和方向、每个重要的点落到哪里。每次“落到”都要用等长线段和合适的角来说明。“可以看出”之类的话会扣分，即使结果是对的。\n\n**标准解答：正方形里的 45° 角。** “正方形 ABCD 中，E 在 BC 上，F 在 CD 上，角 EAF 是 45°。证明 EF = BE + DF。把三角形 ADF 绕 A 转 90°，使 D 落到 B，F 落到 F′。因为 B 处两个直角拼在一起，F′、B、E 在一条直线上，F′E = DF + BE。角 F′AE 由角 DAF 和角 BAE 组成，两者之和是 90° − 45° = 45°。所以三角形 F′AE 和 FAE 中，AF′ = AF，AE 是公共边，夹角都是 45°，因此全等，得 EF = F′E = BE + DF。”\n\n有两处常被忘记：要说明 F′、B、E 确实共线；要说明用的是哪条全等判定。',
    en: '**What does a turn achieve?** It is a motion: every segment keeps its length, every angle its size. Besides, it turns **every** line by the same angle, wherever it lies. That is why a single quarter turn proves two things at once, namely “equally long” and “perpendicular”.\n\n**Why does E land on B and C on G?** At the corner A two sides start from every square, equally long and at a right angle. So the quarter turn about A makes AE into the side AB and AC into the side AG. Anyone who says this has the whole proof. Nothing needs to be known about the triangle ABC, not even its angle at A.\n\n**How do you recognise the right centre?** Look for a point from which two equally long segments start at a right angle. In a square that is every corner. In the second example we take B, because BA and BC start there and because the known segment PB turns along. This creates the triangle BPQ, half a square.\n\n**Why does the 72 help?** From PB = 6 we get PQ² = 36 + 36 = 72. Now we have a triangle in which all three sides are known: √72, 7 and 11. Because of 72 + 49 = 121 it is right-angled, opposite the longest side, so at Q. The numbers 7, 6, 11 are not chosen by chance: 2 · 6² = 11² − 7².\n\n**Why does the theorem about the four corners hold?** Drop perpendiculars from P to the four sides. Let the distances be l, r, o and u (left, right, top, bottom). Then PA² = l² + o² and PC² = r² + u², so the sum is l² + r² + o² + u². For B and D the same four squares occur, only paired differently. Because only right angles were needed, the theorem holds in every rectangle.\n\n**Does this exist with other angles too?** Yes. For equilateral triangles you turn by **60°**. The segment PQ is then just as long as PB, because the triangle BPQ is equilateral. The idea stays the same: the figure tells you by which angle to turn.\n\n**Can you also find areas with it?** Yes, and often in a surprisingly short way. A quadrilateral ABCD has right angles at A and at C, and AB = AD. The distance from A to the line BC is 5. Nothing more is known, and the area is wanted. Drop the perpendicular from A to BC, its foot is called H. Turn the triangle ABH by 90° about A so that B falls on D. The angles of the quadrilateral at B and D make 180° together, so the turned piece fits onto CD without a gap. The quadrilateral has become a square with the side 5. The area is 25, whatever the shape of the quadrilateral was.\n\n**What must you watch when writing it down?** Name three things: the centre, the angle with its direction and where every important point lands. Justify every landing with equally long segments and matching angles. Sentences like “you can see that” cost points, even if the result is right.\n\n**Model solution: the 45° angle in the square.** “In the square ABCD, E lies on BC and F on CD, and the angle EAF is 45°. Show: EF = BE + DF. We turn the triangle ADF by 90° about A so that D falls on B. F lands on F′. Because two right angles meet at B, the points F′, B and E lie on one line, and F′E = DF + BE. The angle F′AE consists of the angles DAF and BAE. Together these make 90° − 45° = 45°. So the triangles F′AE and FAE agree in AF′ = AF, in the common side AE and in the angle of 45° between them. They are congruent, and hence EF = F′E = BE + DF.”\n\nTwo places are often forgotten: that F′, B and E really lie on one line, and which congruence theorem is used.'
  },
  formula: {
    intro: { de: 'Für einen Punkt P im Rechteck ABCD gilt:', zh: '对长方形 ABCD 中的点 P：', en: 'For a point P in the rectangle ABCD:' },
    eq: 'PA² + PC² = PB² + PD²',
    read: { de: 'Die Summen für gegenüberliegende Ecken sind gleich.', zh: '相对顶点的平方和相等。', en: 'The sums for opposite corners are equal.' },
    symbols: [['PA … PD', { de: 'Abstände zu den vier Ecken', zh: '到四个顶点的距离', en: 'distances to the four corners' }]],
    example: {
      de: 'PA = 7, PB = 6, PC = 11: PD² = 49 + 121 − 36 = 134.',
      zh: 'PA = 7，PB = 6，PC = 11：PD² = 49 + 121 − 36 = 134。',
      en: 'PA = 7, PB = 6, PC = 11: PD² = 49 + 121 − 36 = 134.'
    }
  },
  mistakes: [
    {
      claim: { de: '„PA + PC = PB + PD.“', zh: '“PA + PC = PB + PD。”', en: '“PA + PC = PB + PD.”' },
      fix: {
        de: 'Der Satz gilt für die **Quadrate** der Abstände, nicht für die Abstände selbst.',
        zh: '定理说的是距离的**平方**，不是距离本身。',
        en: 'The theorem holds for the **squares** of the distances, not for the distances themselves.'
      }
    },
    {
      claim: { de: '„Ich drehe einfach das ganze Bild.“', zh: '“把整个图转一下就行。”', en: '“I simply turn the whole picture.”' },
      fix: {
        de: 'Dann sieht alles aus wie vorher. Gedreht wird nur ein Teil, der Rest bleibt liegen.',
        zh: '那样什么都没变。只转一部分，其余的留在原处。',
        en: 'Then everything looks as before. Only one part is turned, the rest stays.'
      }
    },
    {
      claim: {
        de: '„Die Ecken heißen A, B, C, D, die Reihenfolge ist egal.“',
        zh: '“四个顶点叫 A、B、C、D，顺序无所谓。”',
        en: '“The corners are called A, B, C, D, the order does not matter.”'
      },
      fix: {
        de: 'Gegenüber liegen A und C sowie B und D. Wer sie vertauscht, erhält falsche Summen.',
        zh: '相对的是 A 和 C、B 和 D。弄混了，和就错了。',
        en: 'Opposite are A and C as well as B and D. If you mix them up, you get wrong sums.'
      }
    }
  ],
  life: {
    de: '**Muster:** Viele Fliesen- und Parkettmuster gehen bei einer Vierteldrehung in sich über. Dasselbe Werkzeug beschreibt sie.\n\n**Computergrafik:** Um 90° dreht ein Programm ohne jede Rechnung mit Winkeln: Aus (x | y) wird (−y | x).\n\n**Orten:** Kennt man die Abstände zu drei Ecken eines rechteckigen Platzes, liefert der Satz den vierten und damit eine Kontrolle der Messung.\n\n**Aufgabe zum Weiterdenken:** Setze auf alle vier Seiten eines beliebigen Vierecks Quadrate nach außen. Verbinde die Mittelpunkte gegenüberliegender Quadrate. Was fällt dir an den beiden Strecken auf?',
    zh: '**图案：** 许多瓷砖和地板图案转 90° 后与原来重合，用同样的工具就能描述。\n\n**计算机图形：** 程序转 90° 时不必计算角度：(x, y) 变成 (−y, x)。\n\n**定位：** 知道到长方形场地三个角的距离，就能由定理得到第四个，可以用来检验测量。\n\n**思考题：** 在任意四边形的四条边上向外作正方形，把相对的正方形的中心连起来。这两条线段有什么特点？',
    en: '**Patterns:** many tile and parquet patterns look the same after a quarter turn. The same tool describes them.\n\n**Computer graphics:** a program turns by 90° without any calculation with angles: (x, y) becomes (−y, x).\n\n**Locating:** if you know the distances to three corners of a rectangular court, the theorem supplies the fourth and so a check of the measurement.\n\n**A problem to think about:** put squares outwards on all four sides of any quadrilateral. Connect the centres of opposite squares. What do you notice about the two segments?'
  },
  quiz: [
    {
      q: {
        de: 'Im Quadrat mit 45°-Winkel aus der Musterlösung ist BE = 3 und DF = 2. Wie lang ist EF?',
        zh: '在标准解答那个含 45° 角的正方形中，BE = 3，DF = 2。EF 多长？',
        en: 'In the square with the 45° angle from the model solution BE = 3 and DF = 2. How long is EF?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '√13', zh: '√13', en: '√13' }, { de: '6', zh: '6', en: '6' }],
      answer: 0,
      explain: {
        de: 'EF = BE + DF. Das Quadrat hat dann die Seite 6: 3² + 4² = 5².',
        zh: 'EF = BE + DF。这时正方形边长为 6：3² + 4² = 5²。',
        en: 'EF = BE + DF. The square then has the side 6: 3² + 4² = 5².'
      }
    },
    {
      q: {
        de: 'Ein Punkt hat im Rechteck PA² = 10, PB² = 20, PD² = 30. Wie groß ist PC²?',
        zh: '长方形中 PA² = 10，PB² = 20，PD² = 30。PC² 是多少？',
        en: 'In a rectangle a point has PA² = 10, PB² = 20, PD² = 30. What is PC²?'
      },
      options: [{ de: '60', zh: '60', en: '60' }, { de: '40', zh: '40', en: '40' }, { de: '20', zh: '20', en: '20' }],
      answer: 1,
      explain: { de: '20 + 30 − 10 = 40.', zh: '20 + 30 − 10 = 40。', en: '20 + 30 − 10 = 40.' }
    },
    {
      q: {
        de: 'Um welchen Winkel dreht man, wenn die Figur aus gleichseitigen Dreiecken besteht?',
        zh: '图形由等边三角形组成时，应该转多少度？',
        en: 'By which angle do you turn if the figure consists of equilateral triangles?'
      },
      options: [{ de: '45°', zh: '45°', en: '45°' }, { de: '90°', zh: '90°', en: '90°' }, { de: '60°', zh: '60°', en: '60°' }],
      answer: 2,
      explain: { de: 'Dann geht eine Seite in die nächste über.', zh: '这样一条边正好转到下一条边。', en: 'Then one side goes over into the next.' }
    }
  ],
  ledger: [
    { v: 72, calc: () => 36 + 36, note: '' },
    { v: 121, calc: () => 72 + 49, note: '' },
    { v: 135, calc: () => 45 + 90, note: '' },
    { v: 73, calc: () => 9 + 64, note: '' },
    { v: 97, calc: () => 81 + 16, note: '' },
    { v: 25, calc: () => 9 + 16, note: '' },
    { v: 145, calc: () => 81 + 64, note: '' },
    { v: 170, calc: () => 73 + 97, note: '' },
    { v: 134, calc: () => 49 + 121 - 36, note: '' },
    { v: 45, calc: () => 90 - 45, note: '' },
    { v: 5, calc: () => 3 + 2, note: '' },
    { v: 40, calc: () => 20 + 30 - 10, note: '' }
  ]
});
