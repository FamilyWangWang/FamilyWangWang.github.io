/* MK-C25 · Neun Punkte auf einem Kreis / 九点圆：九个点在同一个圆上 / Nine points on one circle */
Lab.lesson({
  id: 'MK-C25',
  requires: [{ src: 'sims/neunkreis3d.js', module: true }],
  sim: () => Sims.neunkreis3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kreis', cx: 3, cy: 7, stufe: 1 },
      text: {
        de: 'Ein Dreieck mit AB = 10. Blau sind die **Mitten** der drei Seiten.\n\nDurch drei Punkte, die nicht auf einer Geraden liegen, geht immer genau ein Kreis. Das ist noch nichts Besonderes. Gleich kommen sechs weitere Punkte dazu.',
        zh: '三角形中 AB = 10。蓝色是三条边的**中点**。\n\n过不在一条直线上的三点，总有且只有一个圆，这没什么特别。接下来还要加六个点。',
        en: 'A triangle with AB = 10. Blue are the **midpoints** of the three sides.\n\nThrough three points that are not on one line there is always exactly one circle. That is nothing special yet. Six more points will follow in a moment.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kreis', cx: 3, cy: 7, stufe: 1, reset: true },
      text: {
        de: 'Schalte die Punkte nacheinander ein: erst 6, dann 9, dann den **Kreis**.\n\nGelb: Fußpunkte der drei **Höhen**. Sie schneiden sich in H. Grün: Mitten der Strecken von H zu den Ecken.',
        zh: '依次显示这些点：先 6 个，再 9 个，最后显示**圆**。\n\n黄色：三条**高**的垂足，三条高交于 H。绿色：H 到各顶点的线段的中点。',
        en: 'Switch on the points one after the other: first 6, then 9, then the **circle**.\n\nYellow: feet of the three **altitudes**. They meet in H. Green: midpoints of the segments from H to the corners.'
      },
      goal: s => s.seen.some(x => x.startsWith('k:')),
      done: {
        de: 'Alle neun Punkte liegen auf **einem** Kreis!\n\nVier Punkte auf einem Kreis wären schon ein Zufall, den man erklären muss. Neun sind ein richtiger Satz. Der Grund sind drei Rechtecke, das kommt gleich.',
        zh: '九个点全在**同一个**圆上！\n\n四点共圆已经需要解释，九点共圆就是一条真正的定理。原因在于三个长方形，马上就讲。',
        en: 'All nine points lie on **one** circle!\n\nFour points on a circle would already be a coincidence that needs explaining. Nine are a real theorem. The reason is three rectangles, more on that in a moment.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreis', cx: 5, cy: 7, stufe: 1, hide: true, locked: ['cx', 'cy', 'stufe'] },
      text: {
        de: 'Im **gleichschenkligen** Dreieck (CA = CB) fallen zwei der neun Punkte zusammen. Welche?',
        zh: '在**等腰**三角形（CA = CB）中，九个点里有两个重合。是哪两个？',
        en: 'In an **isosceles** triangle (CA = CB) two of the nine points coincide. Which ones?'
      },
      options: [
        { de: 'zwei Höhenfüße', zh: '两个垂足', en: 'two feet of altitudes' },
        { de: 'die Mitte von AB und der Höhenfuß auf AB', zh: 'AB 的中点和 AB 上的垂足', en: 'the midpoint of AB and the foot on AB' },
        { de: 'H und die Mitte von AB', zh: 'H 和 AB 的中点', en: 'H and the midpoint of AB' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kreis', cx: 3, cy: 7, stufe: 3, reset: true },
      text: {
        de: 'Verschiebe C. Finde ein Dreieck mit genau **8** verschiedenen Punkten und eines mit genau **5**.',
        zh: '移动 C。找出一个恰好有 **8** 个不同点的三角形，再找一个恰好有 **5** 个的。',
        en: 'Move C. Find a triangle with exactly **8** different points and one with exactly **5**.'
      },
      goal: s => s.seen.includes('z:8') && s.seen.includes('z:5'),
      done: {
        de: '**8** bei gleichschenkligen Dreiecken (C über der Mitte). **5** bei rechtwinkligen, zum Beispiel C = (2 | 4) oder C genau über A.\n\nIm rechtwinkligen Dreieck ist H selbst die Ecke mit dem rechten Winkel. Zwei Höhenfüße und ein grüner Punkt fallen dort zusammen, und die anderen beiden grünen Punkte sind Seitenmitten.',
        zh: '**8** 个：等腰三角形（C 在中点上方）。**5** 个：直角三角形，例如 C = (2, 4)，或 C 在 A 的正上方。\n\n在直角三角形中，H 就是直角顶点。两个垂足和一个绿点都在那里重合，另外两个绿点就是边的中点。',
        en: '**8** for isosceles triangles (C above the middle). **5** for right-angled ones, for example C = (2, 4) or C exactly above A.\n\nIn a right-angled triangle H itself is the corner with the right angle. Two feet and one green point coincide there, and the other two green points are midpoints of sides.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kreis', cx: 3, cy: 7, stufe: 4 },
      text: {
        de: '**Warum ein Kreis?** Nimm die Mitten von AC und BC und die grünen Punkte auf HA und HB. Zwei Seiten dieses Vierecks sind parallel zu AB, zwei sind parallel zu CH (Mittellinien).\n\nCH steht senkrecht auf AB. Also ist es ein **Rechteck**, und seine Ecken liegen auf einem Kreis. Es gibt drei solche Rechtecke, je zwei haben eine Diagonale gemeinsam.',
        zh: '**为什么在一个圆上？** 取 AC、BC 的中点，以及 HA、HB 上的绿点。这个四边形有两边平行于 AB，两边平行于 CH（都是中位线）。\n\nCH 垂直于 AB，所以它是**长方形**，四个顶点共圆。这样的长方形有三个，每两个有一条公共对角线。',
        en: '**Why one circle?** Take the midpoints of AC and BC and the green points on HA and HB. Two sides of this quadrilateral are parallel to AB, two are parallel to CH (midlines).\n\nCH is perpendicular to AB. So it is a **rectangle**, and its corners lie on a circle. There are three such rectangles, and any two share a diagonal.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreis', cx: 3, cy: 7, stufe: 4, locked: ['cx', 'cy', 'stufe'] },
      text: {
        de: 'Die Diagonale des Rechtecks von der Mitte von AB zum grünen Punkt auf HC ist ein **Durchmesser**. Warum liegt dann auch der Höhenfuß auf AB auf dem Kreis?',
        zh: '长方形的一条对角线从 AB 的中点到 HC 上的绿点，它是**直径**。为什么 AB 上的垂足也在圆上？',
        en: 'The diagonal of the rectangle from the midpoint of AB to the green point on HC is a **diameter**. Why does the foot on AB lie on the circle too?'
      },
      options: [
        { de: 'Weil er die Mitte von AB ist.', zh: '因为它是 AB 的中点。', en: 'Because it is the midpoint of AB.' },
        { de: 'Weil er gleich weit von A und C entfernt ist.', zh: '因为它到 A 和 C 一样远。', en: 'Because it is equally far from A and C.' },
        {
          de: 'Weil man von ihm aus den Durchmesser unter 90° sieht (Thales).',
          zh: '因为从它看这条直径的张角是 90°（泰勒斯）。',
          en: 'Because from it the diameter is seen at 90° (Thales).'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gerade', cx: 3, cy: 7, reset: true },
      text: {
        de: 'Noch eine Überraschung: **U** ist der Mittelpunkt des Umkreises, **S** der Schwerpunkt, **H** der Höhenschnittpunkt, **N** der Mittelpunkt des kleinen Kreises.\n\nVerschiebe C und vergleiche US mit SH bei **zwei** Dreiecken.',
        zh: '还有一个惊喜：**U** 是外接圆圆心，**S** 是重心，**H** 是垂心，**N** 是小圆的圆心。\n\n移动 C，在**两个**三角形里比较 US 和 SH。',
        en: 'One more surprise: **U** is the centre of the circumcircle, **S** the centroid, **H** the intersection of the altitudes, **N** the centre of the small circle.\n\nMove C and compare US with SH for **two** triangles.'
      },
      goal: s => s.seen.filter(x => x.startsWith('e:')).length >= 3,
      done: {
        de: 'U, S, N und H liegen immer auf **einer Geraden** (Euler-Gerade), und SH ist **doppelt** so lang wie US.\n\nN ist die Mitte von UH. Der kleine Kreis hat den **halben** Umkreisradius.',
        zh: 'U、S、N、H 总在**一条直线**上（欧拉线），而且 SH 是 US 的**两倍**。\n\nN 是 UH 的中点。小圆的半径是外接圆半径的**一半**。',
        en: 'U, S, N and H always lie on **one line** (Euler line), and SH is **twice** as long as US.\n\nN is the midpoint of UH. The small circle has **half** the circumradius.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Dreieck hat den Umkreisradius 12. Wie groß ist der Radius des Neunpunktekreises?',
            zh: '三角形的外接圆半径是 12。九点圆的半径是多少？',
            en: 'A triangle has the circumradius 12. What is the radius of the nine-point circle?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }, { de: '9', zh: '9', en: '9' }],
          answer: 1,
          explain: { de: 'Immer die Hälfte.', zh: '总是一半。', en: 'Always half.' }
        },
        {
          q: {
            de: 'Wo liegt der Schnittpunkt H der Höhen in einem rechtwinkligen Dreieck?',
            zh: '直角三角形三条高的交点 H 在哪里？',
            en: 'Where is the intersection H of the altitudes in a right-angled triangle?'
          },
          options: [
            { de: 'in der Ecke mit dem rechten Winkel', zh: '在直角顶点', en: 'at the corner with the right angle' },
            { de: 'in der Mitte der Hypotenuse', zh: '在斜边中点', en: 'at the midpoint of the hypotenuse' },
            { de: 'außerhalb des Dreiecks', zh: '在三角形外', en: 'outside the triangle' }
          ],
          answer: 0,
          explain: { de: 'Die beiden Katheten sind selbst zwei der Höhen.', zh: '两条直角边本身就是两条高。', en: 'The two legs are themselves two of the altitudes.' }
        },
        {
          q: {
            de: 'Ein Viereck hat zwei Seiten parallel zu AB und zwei parallel zu CH, wobei CH senkrecht auf AB steht. Was ist es?',
            zh: '一个四边形有两边平行于 AB，两边平行于 CH，而 CH 垂直于 AB。它是什么？',
            en: 'A quadrilateral has two sides parallel to AB and two parallel to CH, where CH is perpendicular to AB. What is it?'
          },
          options: [
            { de: 'ein Rechteck', zh: '长方形', en: 'a rectangle' },
            { de: 'immer ein Quadrat', zh: '一定是正方形', en: 'always a square' },
            { de: 'irgendein Trapez', zh: '普通梯形', en: 'just some trapezium' }
          ],
          answer: 0,
          explain: { de: 'Benachbarte Seiten stehen senkrecht aufeinander.', zh: '相邻的边互相垂直。', en: 'Neighbouring sides are perpendicular.' }
        },
        {
          q: { de: 'Auf der Euler-Geraden ist US = 3. Wie lang ist UH?', zh: '在欧拉线上 US = 3。UH 多长？', en: 'On the Euler line US = 3. How long is UH?' },
          options: [{ de: '4,5', zh: '4.5', en: '4.5' }, { de: '6', zh: '6', en: '6' }, { de: '9', zh: '9', en: '9' }],
          answer: 2,
          explain: { de: 'SH = 6, zusammen 9.', zh: 'SH = 6，合起来是 9。', en: 'SH = 6, together 9.' }
        }
      ]
    }
  ]
});
