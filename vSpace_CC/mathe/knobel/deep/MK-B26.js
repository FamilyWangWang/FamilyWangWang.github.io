/* MK-B26 · Wissen: Mittenvierecke: eine Hilfslinie erklärt alles */
Lab.deep({
  id: 'MK-B26',
  lead: {
    de: 'Egal wie schief das Viereck ist: Seine Seitenmitten bilden immer ein Parallelogramm, sogar im Raum. Der Beweis braucht nur eine Linie, die in der Aufgabe gar nicht steht.',
    zh: '不管四边形多么歪斜，各边中点总是组成平行四边形，在空间中也一样。证明只需要一条题目里没有提到的线。',
    en: 'No matter how crooked the quadrilateral is: the midpoints of its sides always form a parallelogram, even in space. The proof needs only one line that is not in the problem at all.'
  },
  seen: {
    de: '<table><tr><th>Diagonalen außen</th><th>Figur innen</th><th>Beispiel außen</th></tr><tr><td>beliebig</td><td>Parallelogramm</td><td>schiefes Viereck</td></tr><tr><td>gleich lang</td><td>Raute</td><td>Rechteck</td></tr><tr><td>senkrecht</td><td>Rechteck</td><td>Raute, Drachen</td></tr><tr><td>gleich lang und senkrecht</td><td>Quadrat</td><td>Quadrat und viele andere</td></tr></table>',
    zh: '<table><tr><th>外部对角线</th><th>内部图形</th><th>外部例子</th></tr><tr><td>任意</td><td>平行四边形</td><td>歪斜的四边形</td></tr><tr><td>相等</td><td>菱形</td><td>长方形</td></tr><tr><td>垂直</td><td>长方形</td><td>菱形、筝形</td></tr><tr><td>相等且垂直</td><td>正方形</td><td>正方形及许多其他图形</td></tr></table>',
    en: '<table><tr><th>diagonals outside</th><th>figure inside</th><th>example outside</th></tr><tr><td>any</td><td>parallelogram</td><td>crooked quadrilateral</td></tr><tr><td>equally long</td><td>rhombus</td><td>rectangle</td></tr><tr><td>at right angles</td><td>rectangle</td><td>rhombus, kite</td></tr><tr><td>equally long and at right angles</td><td>square</td><td>square and many others</td></tr></table>'
  },
  why: {
    de: '**Warum ist die Mittellinie im Dreieck parallel?** Nimm ein Dreieck ABC und die Mitten von AB und BC. Streckt man von B aus alles auf das Doppelte, wandern beide Mitten genau auf A und C. Eine Streckung macht aus jeder Strecke eine parallele, hier doppelt so lange. Also ist die Verbindung der Mitten parallel zu AC und halb so lang.\n\n**Warum zeichnet man die Diagonale?** In einem allgemeinen Viereck weiß man fast nichts. Die Diagonale AC zerlegt es in zwei Dreiecke, und beide haben sie als gemeinsame Seite. Damit redet man auf beiden Seiten über dieselbe Strecke.\n\n**Der Beweis:** Die Mitten von AB und BC heißen P und Q, die von CD und DA heißen R und S. Im Dreieck ABC ist PQ parallel zu AC und halb so lang. Im Dreieck ACD gilt dasselbe für RS. Also sind PQ und RS parallel **und** gleich lang. Ein Viereck mit einem Paar paralleler, gleich langer Gegenseiten ist ein Parallelogramm.\n\n**Warum bestimmen die Diagonalen die Form?** Die anderen beiden Seiten sind parallel zu BD und halb so lang wie BD. Stehen AC und BD senkrecht, so auch die inneren Seiten: Rechteck. Sind AC und BD gleich lang, so auch alle inneren Seiten: Raute. Gilt beides, entsteht ein Quadrat.\n\n**Warum ist die Fläche genau die Hälfte?** Im Viereck ohne Delle schneiden die inneren Seiten vier Ecken ab. Das Eckdreieck bei B ist dem Dreieck ABC ähnlich, mit halb so langen Seiten, also einem **Viertel** der Fläche. Das bei D ist ein Viertel von ACD. Beide zusammen sind ein Viertel des Vierecks. Für A und C gilt dasselbe mit der Diagonalen BD. Abgeschnitten wird also ein Viertel und noch ein Viertel, zusammen die Hälfte. Mit Delle kommt auch die Hälfte heraus, doch dort muss man ein Dreieck abziehen.\n\n**Warum klappt es im Raum?** Der Beweis benutzt nur die Dreiecke ABC und ACD. Jedes ist für sich eben. Es schadet nicht, wenn sie an AC abgeknickt sind.\n\n**Musterlösung: drei gleich lange Strecken.** „In einem Viereck ABCD sind die Diagonalen gleich lang, je 12 cm. P ist die Mitte von AB, Q die von BC und S die von DA. Zeige: PQ und PS sind gleich lang. In ABC ist PQ die Strecke zwischen zwei Seitenmitten, also PQ = AC : 2 = 6 cm. In ABD ist PS die Strecke zwischen zwei Seitenmitten, also PS = BD : 2 = 6 cm. Beide sind gleich lang.“\n\nBenannt ist der Satz nach dem Franzosen Pierre Varignon. Er erschien 1731, neun Jahre nach dessen Tod.',
    zh: '**为什么三角形的中位线是平行的？** 取三角形 ABC 以及 AB、BC 的中点。从 B 出发把一切放大到两倍，两个中点就正好移到 A 和 C。放大把每条线段变成与它平行的线段，这里长度是两倍。所以两中点的连线平行于 AC，长度是一半。\n\n**为什么要画对角线？** 对一般的四边形，我们几乎什么都不知道。对角线 AC 把它分成两个三角形，并且是两者的公共边。这样两边谈论的是同一条线段。\n\n**证明：** AB、BC 的中点叫 P、Q，CD、DA 的中点叫 R、S。在三角形 ABC 中，PQ 平行于 AC，长度为一半。在三角形 ACD 中，RS 也一样。所以 PQ 与 RS 平行**且**相等。一组对边平行且相等的四边形是平行四边形。\n\n**为什么形状由对角线决定？** 另外两条边平行于 BD，长度是 BD 的一半。如果 AC 与 BD 垂直，内部的边也垂直：长方形。如果 AC 与 BD 相等，内部各边都相等：菱形。两者都成立，就得到正方形。\n\n**为什么面积正好是一半？** 在没有凹角的四边形中，内部各边切掉四个角。B 处的角三角形与三角形 ABC 相似，边长是一半，所以面积是**四分之一**。D 处的是 ACD 的四分之一。两者合起来是四边形的四分之一。对 A 和 C，用对角线 BD 得到同样的结果。所以切掉四分之一再加四分之一，正好一半。有凹角时结果也是一半，不过那里要减去一个三角形。\n\n**为什么在空间中也成立？** 证明只用到三角形 ABC 和 ACD，它们各自都是平的。沿 AC 折起来也没有关系。\n\n**标准解答：相等的线段。** “四边形 ABCD 的两条对角线一样长，都是 12 cm。P 是 AB 的中点，Q 是 BC 的中点，S 是 DA 的中点。证明 PQ 与 PS 相等。在 ABC 中，PQ 连接两边中点，所以 PQ = AC ÷ 2 = 6 cm。在 ABD 中，PS 连接两边中点，所以 PS = BD ÷ 2 = 6 cm。两者相等。”\n\n这个定理以法国人皮埃尔·伐里农命名，发表于 1731 年，那时他已去世九年。',
    en: '**Why is the midline in a triangle parallel?** Take a triangle ABC and the midpoints of AB and BC. If you stretch everything from B to twice the size, both midpoints move exactly to A and C. A stretch turns every line into a parallel one, here twice as long. So the line joining the midpoints is parallel to AC and half as long.\n\n**Why is the diagonal drawn?** In a general quadrilateral you know almost nothing. The diagonal AC divides it into two triangles, and both have it as a common side. So on both sides you talk about the same line.\n\n**The proof:** the midpoints of AB and BC are called P and Q, those of CD and DA are called R and S. In the triangle ABC, PQ is parallel to AC and half as long. In the triangle ACD the same holds for RS. So PQ and RS are parallel **and** equally long. A quadrilateral with one pair of parallel, equally long opposite sides is a parallelogram.\n\n**Why do the diagonals determine the shape?** The other two sides are parallel to BD and half as long as BD. If AC and BD are at right angles, so are the inner sides: rectangle. If AC and BD are equally long, so are all inner sides: rhombus. If both hold, a square arises.\n\n**Why is the area exactly half?** In a quadrilateral without a dent the inner sides cut off four corners. The corner triangle at B is similar to the triangle ABC, with sides half as long, so with a **quarter** of the area. The one at D is a quarter of ACD. Both together are a quarter of the quadrilateral. For A and C the same holds with the diagonal BD. So a quarter and another quarter are cut off, together half. With a dent the result is also half, but there you have to subtract a triangle.\n\n**Why does it work in space?** The proof uses only the triangles ABC and ACD. Each is flat by itself. It does no harm if they are bent along AC.\n\n**Model solution: equally long lines.** “In a quadrilateral ABCD the diagonals are equally long, 12 cm each. P is the midpoint of AB, Q that of BC and S that of DA. Show: PQ and PS are equally long. In ABC, PQ is the line between two midpoints of sides, so PQ = AC : 2 = 6 cm. In ABD, PS is the line between two midpoints of sides, so PS = BD : 2 = 6 cm. Both are equally long.”\n\nThe theorem is named after the Frenchman Pierre Varignon. It appeared in 1731, nine years after his death.'
  },
  formula: {
    intro: {
      de: 'Für den Umfang u der inneren Figur mit den Diagonalen e und f außen:',
      zh: '设外部对角线为 e 和 f，内部图形的周长 u：',
      en: 'For the perimeter u of the inner figure with the diagonals e and f outside:'
    },
    eq: 'u = e + f',
    read: {
      de: 'Der Umfang des Mittenvierecks ist so groß wie beide Diagonalen zusammen.',
      zh: '中点四边形的周长等于两条对角线之和。',
      en: 'The perimeter of the midpoint quadrilateral is as large as both diagonals together.'
    },
    symbols: [
      ['e, f', { de: 'Diagonalen des äußeren Vierecks', zh: '外部四边形的对角线', en: 'diagonals of the outer quadrilateral' }],
      ['u', { de: 'Umfang der inneren Figur', zh: '内部图形的周长', en: 'perimeter of the inner figure' }]
    ],
    example: {
      de: 'e = 10 cm, f = 6 cm: Seiten 5, 3, 5 und 3 cm, also u = 16 cm.',
      zh: 'e = 10 cm，f = 6 cm：边长 5、3、5、3 cm，u = 16 cm。',
      en: 'e = 10 cm, f = 6 cm: sides 5, 3, 5 and 3 cm, so u = 16 cm.'
    },
    deeper: {
      de: 'Wiederholt man das Verfahren mit dem inneren Parallelogramm, entsteht noch ein kleineres. Die Flächen sind 1, 1/2, 1/4, 1/8 … Alle diese Figuren haben denselben **Mittelpunkt**: Es ist der Schwerpunkt von vier gleich schweren Kugeln an den Ecken A, B, C und D.',
      zh: '对内部的平行四边形再做一次，就得到更小的一个。面积依次是 1、1/2、1/4、1/8 …… 所有这些图形有同一个**中心**：它是放在 A、B、C、D 四个顶点的四个一样重的小球的重心。',
      en: 'If you repeat the procedure with the inner parallelogram, an even smaller one arises. The areas are 1, 1/2, 1/4, 1/8 … All these figures have the same **centre**: it is the centre of gravity of four equally heavy balls at the corners A, B, C and D.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Innen ist ein Quadrat, also ist außen auch eines.“', zh: '“里面是正方形，所以外面也是。”', en: '“Inside there is a square, so outside there is one too.”' },
      fix: {
        de: 'Es folgt nur, dass die Diagonalen gleich lang und senkrecht sind.',
        zh: '只能推出对角线相等且垂直。',
        en: 'It only follows that the diagonals are equally long and at right angles.'
      }
    },
    {
      claim: { de: '„Ein Rechteck außen ergibt ein Rechteck innen.“', zh: '“外面是长方形，里面也是长方形。”', en: '“A rectangle outside gives a rectangle inside.”' },
      fix: {
        de: 'Es ergibt eine Raute, denn die Diagonalen sind gleich lang, aber meist nicht senkrecht.',
        zh: '得到的是菱形，因为对角线相等，但一般不垂直。',
        en: 'It gives a rhombus, because the diagonals are equally long but usually not at right angles.'
      }
    },
    {
      claim: { de: '„PQ und RS sind parallel, also ist es ein Parallelogramm.“', zh: '“PQ 与 RS 平行，所以是平行四边形。”', en: '“PQ and RS are parallel, so it is a parallelogram.”' },
      fix: {
        de: 'Das reicht nicht, es könnte ein Trapez sein. Man braucht auch die gleiche Länge.',
        zh: '这还不够，可能是梯形。还需要长度相等。',
        en: 'That is not enough, it could be a trapezium. You also need the equal length.'
      }
    }
  ],
  life: {
    de: '**Vermessung:** Liegt ein See zwischen A und C, misst man an Land die Strecke zwischen den Mitten von AB und BC und verdoppelt sie.\n\n**Computergrafik:** Gekrümmte Flächen entstehen am Bildschirm oft dadurch, dass man immer wieder Mitten von Strecken verbindet. So werden Kanten schrittweise glatter.\n\n**Zum Ausprobieren:** Zeichne ein wildes Viereck auf Karton, schneide es aus und trenne die vier Ecken an den Mittellinien ab. Die vier Ecken passen genau auf das Parallelogramm.\n\n**Aufgabe zum Weiterdenken:** In einem Viereck verbindet man nur die Mitten **gegenüberliegender** Seiten. Zeige, dass sich diese beiden Strecken gegenseitig halbieren. Tipp: Welche Rolle spielen sie im Parallelogramm?',
    zh: '**测量：** A 与 C 之间隔着一个湖，就在岸上量 AB 和 BC 中点之间的距离，再乘以二。\n\n**计算机图形：** 屏幕上的曲面常常是反复连接线段中点得到的，这样棱角一步步变得光滑。\n\n**动手试试：** 在硬纸上画一个随意的四边形，剪下来，再沿中点连线剪掉四个角。四个角正好能盖住中间的平行四边形。\n\n**思考题：** 在四边形中只连接**相对**两边的中点。证明这两条线段互相平分。提示：它们在平行四边形里扮演什么角色？',
    en: '**Surveying:** if a lake lies between A and C, you measure on land the line between the midpoints of AB and BC and double it.\n\n**Computer graphics:** curved surfaces on the screen often arise by joining midpoints of lines again and again. In this way edges become smoother step by step.\n\n**Try it out:** draw a wild quadrilateral on cardboard, cut it out and cut off the four corners along the midlines. The four corners fit exactly onto the parallelogram.\n\n**A problem to think about:** in a quadrilateral only the midpoints of **opposite** sides are joined. Show that these two lines bisect each other. Hint: what role do they play in the parallelogram?'
  },
  quiz: [
    {
      q: {
        de: 'Zwischen A und C liegt ein See. Die Mitten von AB und BC sind 35 m voneinander entfernt. Wie weit ist es von A nach C?',
        zh: 'A 与 C 之间有一个湖。AB 与 BC 的中点相距 35 m。A 到 C 多远？',
        en: 'There is a lake between A and C. The midpoints of AB and BC are 35 m apart. How far is it from A to C?'
      },
      options: [{ de: '70 m', zh: '70 m', en: '70 m' }, { de: '35 m', zh: '35 m', en: '35 m' }, { de: '105 m', zh: '105 m', en: '105 m' }],
      answer: 0,
      explain: { de: 'AC ist doppelt so lang wie die Verbindung der Mitten.', zh: 'AC 是中点连线的两倍。', en: 'AC is twice as long as the line joining the midpoints.' }
    },
    {
      q: {
        de: 'Ein Viereck hat 80 cm² Fläche. Man bildet das Mittenviereck und davon noch einmal das Mittenviereck. Wie groß ist das letzte?',
        zh: '四边形面积 80 cm²。取中点四边形，再对它取一次中点四边形。最后一个有多大？',
        en: 'A quadrilateral has an area of 80 cm². You form the midpoint quadrilateral and from it the midpoint quadrilateral once more. How large is the last one?'
      },
      options: [{ de: '40 cm²', zh: '40 cm²', en: '40 cm²' }, { de: '10 cm²', zh: '10 cm²', en: '10 cm²' }, { de: '20 cm²', zh: '20 cm²', en: '20 cm²' }],
      answer: 2,
      explain: { de: 'Jedes Mal halbiert sich die Fläche: 80, 40, 20.', zh: '面积每次减半：80、40、20。', en: 'The area halves every time: 80, 40, 20.' }
    },
    {
      q: { de: 'Welches Viereck hat innen **sicher** ein Rechteck?', zh: '哪种四边形的中点图形**一定**是长方形？', en: 'Which quadrilateral **certainly** has a rectangle inside?' },
      options: [
        { de: 'das Parallelogramm', zh: '平行四边形', en: 'the parallelogram' },
        { de: 'der Drachen', zh: '筝形', en: 'the kite' },
        { de: 'das gleichschenklige Trapez', zh: '等腰梯形', en: 'the isosceles trapezium' }
      ],
      answer: 1,
      explain: { de: 'Im Drachen stehen die Diagonalen senkrecht aufeinander.', zh: '筝形的两条对角线互相垂直。', en: 'In a kite the diagonals are at right angles.' }
    }
  ],
  ledger: [{ v: 6, calc: () => 12 / 2, note: '' }, { v: 16, calc: () => 10 + 6, note: '' }, { v: 70, calc: () => 35 * 2, note: '' }, { v: 20, calc: () => 80 / 4, note: '' }]
});
