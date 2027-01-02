/* MK-C22 · Zwei Tangenten, gleich lang: Vierecke um einen Kreis / 两条切线一样长：圆的外切四边形 / Two tangents, equally long: quadrilaterals around a circle */
Lab.lesson({
  id: 'MK-C22',
  requires: [{ src: 'sims/tangente3d.js', module: true }],
  sim: () => Sims.tangente3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'punkt', r: 5, d: 13 },
      text: {
        de: 'Vom Punkt P aus kann man zwei **Tangenten** an einen Kreis legen. Sie berühren ihn in genau einem Punkt.\n\nDer grüne Radius zum Berührpunkt steht **senkrecht** auf der Tangente. So entstehen zwei rechtwinklige Dreiecke.',
        zh: '从点 P 可以向圆作两条**切线**，每条只碰到圆的一个点。\n\n通到切点的绿色半径与切线**垂直**，于是得到两个直角三角形。',
        en: 'From the point P you can draw two **tangents** to a circle. Each touches it in exactly one point.\n\nThe green radius to the contact point is **perpendicular** to the tangent. So two right-angled triangles arise.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'punkt', r: 5, d: 13, reset: true },
      text: {
        de: 'Beide Dreiecke haben dieselbe Hypotenuse PM und eine Seite r. Also sind sie gleich, und die roten Stücke sind **gleich lang**.\n\nFinde einen anderen Kreis, bei dem diese Stücke genau **8** lang sind.',
        zh: '两个三角形有同一条斜边 PM，又各有一边是 r，所以全等，红色的两段**一样长**。\n\n再找一个圆，使这两段正好长 **8**。',
        en: 'Both triangles have the same hypotenuse PM and a side r. So they are congruent, and the red pieces are **equally long**.\n\nFind another circle for which these pieces are exactly **8** long.'
      },
      goal: s => s.seen.includes('e:6:10'),
      done: {
        de: 'Radius 6 und Abstand 10: √(100 − 36) = **8**.\n\nMan braucht gar keine Zahlen, um den Satz zu benutzen. Es genügt: **Von einem Punkt aus sind beide Tangentenstücke gleich lang.**',
        zh: '半径 6，距离 10：√(100 − 36) = **8**。\n\n用这条定理时其实不需要数。只要记住：**从同一点出发的两段切线一样长。**',
        en: 'Radius 6 and distance 10: √(100 − 36) = **8**.\n\nYou need no numbers at all to use the theorem. It is enough to know: **from one point both tangent segments are equally long.**'
      }
    },
    {
      type: 'task',
      sim: { teil: 'drei', t1: 2, t2: 3, t3: 4, reset: true },
      text: {
        de: 'Ein Dreieck um einen Kreis. Gleiche Farbe heißt gleiche Länge.\n\nStelle die drei Abschnitte so ein, dass das Dreieck die Seiten **7, 8 und 9** hat.',
        zh: '圆外面围着一个三角形。颜色相同就是长度相同。\n\n调整三段长度，使三角形的边长为 **7、8、9**。',
        en: 'A triangle around a circle. The same colour means the same length.\n\nSet the three lengths so that the triangle has the sides **7, 8 and 9**.'
      },
      goal: s => s.seen.includes('d:7:8:9'),
      done: {
        de: 'Die Abschnitte sind **3, 4 und 5**.\n\nRechenweg: Der Umfang 24 enthält jeden Abschnitt zweimal, alle drei zusammen sind also 12. Zieht man eine Seite ab, bleibt der Abschnitt an der Ecke gegenüber: 12 − 7 = 5, 12 − 8 = 4, 12 − 9 = 3.',
        zh: '三段是 **3、4、5**。\n\n算法：周长 24 中每段出现两次，所以三段之和是 12。减去一条边，就剩下对面顶点处的那段：12 − 7 = 5，12 − 8 = 4，12 − 9 = 3。',
        en: 'The lengths are **3, 4 and 5**.\n\nCalculation: the perimeter 24 contains every length twice, so all three together are 12. If you subtract one side, the length at the opposite corner remains: 12 − 7 = 5, 12 − 8 = 4, 12 − 9 = 3.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'vier', t1: 2, t2: 3, t3: 4, t4: 3 },
      text: {
        de: 'Jetzt ein **Viereck**, dessen vier Seiten alle den Kreis berühren. Es heißt **Tangentenviereck**.\n\nAn jeder Ecke liegen wieder zwei gleich lange Stücke. Zähle nach: Welche Farben stecken in AB und CD zusammen, welche in BC und DA?',
        zh: '现在是一个**四边形**，四条边都与圆相切，叫做**圆外切四边形**。\n\n每个顶点处又有两段等长。数一数：AB 和 CD 加起来有哪些颜色？BC 和 DA 呢？',
        en: 'Now a **quadrilateral** whose four sides all touch the circle. It is called a **tangential quadrilateral**.\n\nAt every corner there are again two equal pieces. Count: which colours are in AB and CD together, which in BC and DA?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vier', t1: 2, t2: 4, t3: 5, t4: 6, hide: true, locked: ['t1', 't2', 't3', 't4'] },
      text: {
        de: 'Ein Tangentenviereck hat AB = 6, BC = 9 und CD = 11. Wie lang ist DA?',
        zh: '圆外切四边形中，AB = 6，BC = 9，CD = 11。DA 多长？',
        en: 'A tangential quadrilateral has AB = 6, BC = 9 and CD = 11. How long is DA?'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '14', zh: '14', en: '14' }, { de: 'Das kann man nicht wissen.', zh: '无法知道。', en: 'You cannot know.' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'vier', t1: 1, t2: 1, t3: 1, t4: 1, reset: true },
      text: {
        de: 'Baue dieses Viereck: **AB = 6, BC = 9, CD = 11, DA = 8**.',
        zh: '搭出这个四边形：**AB = 6，BC = 9，CD = 11，DA = 8**。',
        en: 'Build this quadrilateral: **AB = 6, BC = 9, CD = 11, DA = 8**.'
      },
      goal: s => s.seen.includes('v:6:9:11:8'),
      done: {
        de: 'In beiden Paaren kommt jede Farbe genau **einmal** vor. Darum gilt immer **AB + CD = BC + DA**, hier 17 = 17.\n\nEs gibt mehrere Lösungen, zum Beispiel 2, 4, 5, 6 oder 3, 3, 6, 5. Die Seiten allein legen ein Viereck eben nicht fest.',
        zh: '在两对边里，每种颜色都恰好出现**一次**。所以总有 **AB + CD = BC + DA**，这里是 17 = 17。\n\n答案不止一个，例如 2、4、5、6 或 3、3、6、5。只知道边长，四边形还没有确定。',
        en: 'In both pairs every colour occurs exactly **once**. So **AB + CD = BC + DA** always holds, here 17 = 17.\n\nThere are several solutions, for example 2, 4, 5, 6 or 3, 3, 6, 5. The sides alone do not fix a quadrilateral.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vier', t1: 3, t2: 3, t3: 3, t4: 3, locked: ['t1', 't2', 't3', 't4'] },
      text: {
        de: 'Welche **Rechtecke** haben einen Kreis im Inneren, der alle vier Seiten berührt?',
        zh: '哪些**长方形**的内部有一个圆与四条边都相切？',
        en: 'Which **rectangles** have a circle inside that touches all four sides?'
      },
      options: [
        { de: 'alle', zh: '所有的', en: 'all of them' },
        { de: 'nur solche mit ganzen Seiten', zh: '只有边长为整数的', en: 'only those with whole sides' },
        { de: 'nur Quadrate', zh: '只有正方形', en: 'only squares' }
      ],
      answer: 2
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Tangentenviereck hat die Seiten 5, 7, 10 und x in dieser Reihenfolge. Wie groß ist x?',
            zh: '圆外切四边形的边依次是 5、7、10 和 x。x 是多少？',
            en: 'A tangential quadrilateral has the sides 5, 7, 10 and x in this order. What is x?'
          },
          options: [{ de: '12', zh: '12', en: '12' }, { de: '8', zh: '8', en: '8' }, { de: '2', zh: '2', en: '2' }],
          answer: 1,
          explain: { de: '5 + 10 = 7 + x.', zh: '5 + 10 = 7 + x。', en: '5 + 10 = 7 + x.' }
        },
        {
          q: {
            de: 'Ein rechtwinkliges Dreieck hat die Seiten 6, 8 und 10. Wie groß ist der Radius des Inkreises?',
            zh: '直角三角形的边长为 6、8、10。内切圆半径是多少？',
            en: 'A right-angled triangle has the sides 6, 8 and 10. What is the radius of the inscribed circle?'
          },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '2,5', zh: '2.5', en: '2.5' }, { de: '3', zh: '3', en: '3' }],
          answer: 0,
          explain: {
            de: 'Halber Umfang 12, minus Hypotenuse 10: Der Abschnitt am rechten Winkel ist 2. Dort bilden Radien und Abschnitte ein Quadrat.',
            zh: '半周长 12 减斜边 10：直角处的一段是 2。那里半径和切线段围成正方形。',
            en: 'Half the perimeter 12 minus the hypotenuse 10: the length at the right angle is 2. There radii and tangent lengths form a square.'
          }
        },
        {
          q: { de: 'Warum sind die beiden Tangentenstücke von P aus gleich lang?', zh: '为什么从 P 出发的两段切线一样长？', en: 'Why are the two tangent segments from P equally long?' },
          options: [
            { de: 'Weil beide durch den Mittelpunkt gehen.', zh: '因为它们都经过圆心。', en: 'Because both pass through the centre.' },
            { de: 'Weil der Winkel bei P immer 60° ist.', zh: '因为 P 处的角总是 60°。', en: 'Because the angle at P is always 60°.' },
            {
              de: 'Weil zwei rechtwinklige Dreiecke in Hypotenuse und einer Kathete übereinstimmen.',
              zh: '因为两个直角三角形的斜边和一条直角边分别相等。',
              en: 'Because two right-angled triangles agree in the hypotenuse and one leg.'
            }
          ],
          answer: 2,
          explain: { de: 'Gemeinsame Hypotenuse PM, gleiche Kathete r.', zh: '公共斜边 PM，相等的直角边 r。', en: 'Common hypotenuse PM, equal leg r.' }
        },
        {
          q: {
            de: 'Ein Dreieck hat die Seiten 9, 10 und 13. Wie lang ist das Tangentenstück an der Ecke, die der Seite 13 gegenüberliegt?',
            zh: '三角形边长为 9、10、13。边 13 所对顶点处的切线段有多长？',
            en: 'A triangle has the sides 9, 10 and 13. How long is the tangent segment at the corner opposite the side 13?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: { de: 'Halber Umfang 16, und 16 − 13 = 3.', zh: '半周长 16，16 − 13 = 3。', en: 'Half the perimeter is 16, and 16 − 13 = 3.' }
        }
      ]
    }
  ]
});
