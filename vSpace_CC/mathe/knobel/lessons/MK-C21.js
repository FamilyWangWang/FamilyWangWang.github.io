/* MK-C21 · Eine Vierteldrehung löst die Aufgabe / 转 90 度就解出来 / A quarter turn solves the problem */
Lab.lesson({
  id: 'MK-C21',
  requires: [{ src: 'sims/dreh3d.js', module: true }],
  sim: () => Sims.dreh3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'quadrate', ab: 5, ac: 4, w: 70, d: 0 },
      text: {
        de: 'An zwei Seiten eines Dreiecks sitzen **Quadrate**. Die rote Strecke verbindet E mit C, die blaue verbindet B mit G.\n\nDas rote Dreieck AEC lässt sich um die Ecke **A** drehen.',
        zh: '三角形的两条边上各有一个**正方形**。红线连接 E 和 C，蓝线连接 B 和 G。\n\n红色三角形 AEC 可以绕顶点 **A** 转动。',
        en: '**Squares** sit on two sides of a triangle. The red segment connects E with C, the blue one connects B with G.\n\nThe red triangle AEC can be turned about the corner **A**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'quadrate', ab: 5, ac: 4, w: 70, d: 0, hide: true, locked: ['ab', 'ac', 'w', 'd'] },
      text: { de: 'Was gilt für die Strecken EC und BG?', zh: '线段 EC 和 BG 有什么关系？', en: 'What holds for the segments EC and BG?' },
      options: [
        { de: 'Sie sind gleich lang und stehen senkrecht aufeinander.', zh: '一样长，而且互相垂直。', en: 'They are equally long and perpendicular to each other.' },
        { de: 'Sie sind gleich lang, aber der Winkel hängt vom Dreieck ab.', zh: '一样长，但夹角取决于三角形。', en: 'They are equally long, but the angle depends on the triangle.' },
        { de: 'Die längere gehört zum größeren Quadrat.', zh: '较长的属于较大的正方形。', en: 'The longer one belongs to the larger square.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'quadrate', ab: 5, ac: 4, w: 70, d: 0, reset: true },
      text: {
        de: 'Drehe das rote Dreieck um **90°**. Ändere danach Seiten oder Winkel und prüfe ein zweites Dreieck.',
        zh: '把红色三角形转 **90°**。然后改变边长或角度，再检查一个三角形。',
        en: 'Turn the red triangle by **90°**. Then change sides or the angle and check a second triangle.'
      },
      goal: s => s.seen.includes('d:90') && s.seen.filter(x => x.startsWith('q:')).length >= 2,
      done: {
        de: 'E landet auf **B**, denn AE und AB sind Quadratseiten. C landet aus demselben Grund auf **G**.\n\nDie Strecke EC wird also zu BG. Eine Drehung ändert keine Länge, und sie dreht **jede** Strecke um 90°. Beides ist damit bewiesen.',
        zh: 'E 落到 **B**，因为 AE、AB 都是正方形的边。同理，C 落到 **G**。\n\n所以线段 EC 变成 BG。转动不改变长度，而且把**每条**线段都转了 90°。两件事就都证明了。',
        en: 'E lands on **B**, because AE and AB are sides of a square. C lands on **G** for the same reason.\n\nSo the segment EC becomes BG. A turn changes no length, and it turns **every** segment by 90°. Both are proved by this.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'such', d: 0 },
      text: {
        de: 'Ein Punkt P liegt in einem Quadrat. Man kennt nur **PA = 7, PB = 6, PC = 11**. Gesucht ist der Winkel **APB**.\n\nDie drei Strecken gehen auseinander, kein Dreieck enthält sie alle. Drehe das gelbe Dreieck ABP um **B**.',
        zh: '点 P 在正方形内。只知道 **PA = 7，PB = 6，PC = 11**。求角 **APB**。\n\n三条线段各朝一方，没有一个三角形同时含有它们。把黄色三角形 ABP 绕 **B** 转动。',
        en: 'A point P lies in a square. You only know **PA = 7, PB = 6, PC = 11**. Wanted is the angle **APB**.\n\nThe three segments go apart, no triangle contains them all. Turn the yellow triangle ABP about **B**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'such', d: 0, reset: true },
      text: { de: 'Drehe, bis A auf **C** liegt.', zh: '转到 A 与 **C** 重合。', en: 'Turn until A lies on **C**.' },
      goal: s => s.seen.includes('s:90'),
      done: {
        de: 'Jetzt ist alles in einem Dreieck: **QC = 7**, PC = 11, und PQ ist die Diagonale eines Quadrats mit Seite 6, also PQ² = 36 + 36 = **72**.\n\n72 + 49 = 121 = 11². Das Dreieck PQC hat einen **rechten Winkel bei Q**.',
        zh: '现在全在一个三角形里：**QC = 7**，PC = 11，PQ 是边长 6 的正方形的对角线，PQ² = 36 + 36 = **72**。\n\n72 + 49 = 121 = 11²。所以三角形 PQC 在 **Q 处是直角**。',
        en: 'Now everything is in one triangle: **QC = 7**, PC = 11, and PQ is the diagonal of a square with side 6, so PQ² = 36 + 36 = **72**.\n\n72 + 49 = 121 = 11². The triangle PQC has a **right angle at Q**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'such', d: 90, locked: ['d'] },
      text: {
        de: 'BPQ ist ein halbes Quadrat, also Winkel BQP = 45°. Dazu kommt Winkel PQC = 90°. Wie groß ist der gesuchte Winkel APB?',
        zh: 'BPQ 是半个正方形，所以角 BQP = 45°。再加上角 PQC = 90°。要求的角 APB 是多少？',
        en: 'BPQ is half a square, so angle BQP = 45°. Angle PQC = 90° is added. How large is the wanted angle APB?'
      },
      options: [{ de: '90°', zh: '90°', en: '90°' }, { de: '120°', zh: '120°', en: '120°' }, { de: '135°', zh: '135°', en: '135°' }],
      answer: 2
    },
    {
      type: 'predict',
      sim: { teil: 'vier', px: 1, py: 5, hide: true, locked: ['px', 'py'] },
      text: {
        de: 'Noch ein Satz über einen Punkt und vier Ecken. Die **gegenüberliegenden** Ecken gehören zusammen.\n\nEs ist PA² = 50, PC² = 146 und PB² = 26. Wie groß ist PD²?',
        zh: '再看一条关于一个点和四个顶点的定理。**相对**的顶点配成一对。\n\nPA² = 50，PC² = 146，PB² = 26。PD² 是多少？',
        en: 'One more theorem about a point and four corners. **Opposite** corners belong together.\n\nPA² = 50, PC² = 146 and PB² = 26. What is PD²?'
      },
      options: [{ de: '122', zh: '122', en: '122' }, { de: '170', zh: '170', en: '170' }, { de: '222', zh: '222', en: '222' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'vier', px: 1, py: 5, reset: true },
      text: {
        de: 'Die Balken sind immer gleich lang: **PA² + PC² = PB² + PD²**. Finde den Punkt, bei dem diese Summe am **kleinsten** ist.',
        zh: '两根条总是一样长：**PA² + PC² = PB² + PD²**。找出使这个和**最小**的点。',
        en: 'The bars are always equally long: **PA² + PC² = PB² + PD²**. Find the point for which this sum is **smallest**.'
      },
      goal: s => s.seen.includes('v:6:6'),
      done: {
        de: 'In der **Mitte**: 72 + 72 = 144.\n\nDer Satz folgt aus Pythagoras: In beiden Summen kommen dieselben vier Quadrate vor, die Abstände zu den vier Seiten. Er gilt sogar in jedem Rechteck.',
        zh: '在**中心**：72 + 72 = 144。\n\n这条定理来自勾股定理：两个和里都是同样的四个平方，即到四条边距离的平方。它在任何长方形里都成立。',
        en: 'In the **centre**: 72 + 72 = 144.\n\nThe theorem follows from Pythagoras: both sums contain the same four squares, the distances to the four sides. It even holds in every rectangle.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Woran erkennt man, dass eine Vierteldrehung helfen könnte?', zh: '看到什么，就想到可以试试转 90°？', en: 'How do you recognise that a quarter turn might help?' },
          options: [
            {
              de: 'Es gibt zwei gleich lange Strecken im rechten Winkel mit gemeinsamem Endpunkt.',
              zh: '有两条等长、互相垂直、共端点的线段。',
              en: 'There are two equally long segments at a right angle with a common end point.'
            },
            { de: 'Es kommen nur ganze Zahlen vor.', zh: '题里只有整数。', en: 'Only whole numbers occur.' },
            { de: 'Die Figur enthält einen Kreis.', zh: '图中有一个圆。', en: 'The figure contains a circle.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Drehung um den gemeinsamen Punkt führt die eine in die andere über.',
            zh: '绕公共端点转动，就把一条变成另一条。',
            en: 'The turn about the common point takes one to the other.'
          }
        },
        {
          q: {
            de: 'Eine Strecke wird um 90° um einen Punkt gedreht, der nicht auf ihr liegt. Welchen Winkel bilden Bild und Original (als Geraden)?',
            zh: '线段绕线外一点转 90°。像与原线段所在直线成多大的角？',
            en: 'A segment is turned by 90° about a point that is not on it. Which angle do image and original (as lines) form?'
          },
          options: [
            { de: 'Das hängt vom Drehpunkt ab.', zh: '取决于转动中心。', en: 'That depends on the centre of the turn.' },
            { de: '45°', zh: '45°', en: '45°' },
            { de: '90°', zh: '90°', en: '90°' }
          ],
          answer: 2,
          explain: {
            de: 'Jede Gerade wird um den Drehwinkel gedreht, gleich wo der Drehpunkt liegt.',
            zh: '不论中心在哪里，每条直线都转过同样的角。',
            en: 'Every line is turned by the angle of the turn, wherever the centre is.'
          }
        },
        {
          q: {
            de: 'Im Rechteck ABCD ist PA = 1, PB = 4 und PC = 8. Wie lang ist PD?',
            zh: '长方形 ABCD 中，PA = 1，PB = 4，PC = 8。PD 多长？',
            en: 'In the rectangle ABCD, PA = 1, PB = 4 and PC = 8. How long is PD?'
          },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '7', zh: '7', en: '7' }, { de: '9', zh: '9', en: '9' }],
          answer: 1,
          explain: { de: '1 + 64 − 16 = 49 = 7².', zh: '1 + 64 − 16 = 49 = 7²。', en: '1 + 64 − 16 = 49 = 7².' }
        },
        {
          q: {
            de: 'P wird um B um 90° zu Q gedreht, BP = 5. Wie groß ist PQ²?',
            zh: 'P 绕 B 转 90° 到 Q，BP = 5。PQ² 是多少？',
            en: 'P is turned about B by 90° to Q, BP = 5. What is PQ²?'
          },
          options: [{ de: '25', zh: '25', en: '25' }, { de: '50', zh: '50', en: '50' }, { de: '100', zh: '100', en: '100' }],
          answer: 1,
          explain: { de: 'Rechtwinklig-gleichschenkliges Dreieck: 25 + 25.', zh: '等腰直角三角形：25 + 25。', en: 'Right-angled isosceles triangle: 25 + 25.' }
        }
      ]
    }
  ]
});
