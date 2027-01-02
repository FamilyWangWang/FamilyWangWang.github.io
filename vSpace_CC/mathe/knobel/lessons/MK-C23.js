/* MK-C23 · Zwei Kreise berühren sich: das Geheimnis des Berührpunkts / 两个圆碰在一起：切点的秘密 / Two circles touch: the secret of the contact point */
Lab.lesson({
  id: 'MK-C23',
  requires: [{ src: 'sims/beruehr3d.js', module: true }],
  sim: () => Sims.beruehr3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zwei', r1: 9, r2: 4 },
      text: {
        de: 'Zwei Rollen mit den Radien 9 und 4 stehen auf dem Boden und **berühren** sich in T. Ihre Füße sind A und B.\n\nWichtig: Die Strecke zwischen den Mittelpunkten geht genau **durch T** und ist 9 + 4 = 13 lang.',
        zh: '半径为 9 和 4 的两个圆筒立在地面上，在 T 处**相切**。它们与地面的接触点是 A 和 B。\n\n重要的是：两个圆心的连线正好**经过 T**，长 9 + 4 = 13。',
        en: 'Two rollers with the radii 9 and 4 stand on the floor and **touch** in T. Their feet are A and B.\n\nImportant: the segment between the centres passes exactly **through T** and is 9 + 4 = 13 long.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', r1: 9, r2: 4, hide: true, locked: ['r1', 'r2', 'kreis'] },
      text: {
        de: 'Die Mittelpunkte sind 13 voneinander entfernt, und einer liegt 9 − 4 = 5 höher. Wie weit sind die Füße A und B voneinander entfernt?',
        zh: '两圆心相距 13，其中一个高出 9 − 4 = 5。A 和 B 相距多远？',
        en: 'The centres are 13 apart, and one is 9 − 4 = 5 higher. How far apart are the feet A and B?'
      },
      options: [{ de: '13', zh: '13', en: '13' }, { de: '12', zh: '12', en: '12' }, { de: '14', zh: '14', en: '14' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zwei', r1: 9, r2: 4, reset: true },
      text: {
        de: 'Pythagoras: 13² − 5² = 144 = 12². Allgemein ist AB = **2 · √(r₁ · r₂)**.\n\nFinde zwei **verschieden große** Rollen mit AB = **8**.',
        zh: '勾股定理：13² − 5² = 144 = 12²。一般地，AB = **2 × √(r₁ × r₂)**。\n\n找出两个**大小不同**、AB = **8** 的圆筒。',
        en: 'Pythagoras: 13² − 5² = 144 = 12². In general AB = **2 · √(r₁ · r₂)**.\n\nFind two rollers of **different size** with AB = **8**.'
      },
      goal: s => s.seen.includes('t:8:2') || s.seen.includes('t:2:8'),
      done: {
        de: 'Radien **8 und 2**: 2 · √16 = 8.\n\nDas Produkt der Radien muss 16 sein. Zwei gleiche Rollen mit Radius 4 gäben auch 8.',
        zh: '半径 **8 和 2**：2 × √16 = 8。\n\n两个半径的乘积必须是 16。两个半径为 4 的相同圆筒也得到 8。',
        en: 'Radii **8 and 2**: 2 · √16 = 8.\n\nThe product of the radii must be 16. Two equal rollers with radius 4 would also give 8.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zwei', r1: 9, r2: 4, kreis: false, reset: true },
      text: {
        de: 'Jetzt zum Berührpunkt. Schalte den **Kreis um M** ein und ändere die Radien. Was fällt dir am Winkel bei T auf?',
        zh: '现在看切点。打开**以 M 为圆心的圆**，改变半径。T 处的角有什么特点？',
        en: 'Now to the contact point. Switch on the **circle about M** and change the radii. What do you notice about the angle at T?'
      },
      goal: s => s.seen.filter(x => x.startsWith('m:')).length >= 2,
      done: {
        de: 'Er ist immer **90°**.\n\nDie Tangente in T trifft den Boden in M. Von M aus sind Tangentenstücke gleich lang: MA = MT und MT = MB. Also liegen A, T und B auf einem Kreis um M, und **Thales** liefert den rechten Winkel.',
        zh: '它总是 **90°**。\n\nT 处的公切线与地面交于 M。从 M 出发的切线段等长：MA = MT，MT = MB。所以 A、T、B 在以 M 为圆心的圆上，由**泰勒斯定理**得到直角。',
        en: 'It is always **90°**.\n\nThe tangent in T meets the floor in M. From M tangent segments are equally long: MA = MT and MT = MB. So A, T and B lie on a circle about M, and **Thales** gives the right angle.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gerade', r1: 6, r2: 3, w: 20, hide: true, locked: ['r1', 'r2', 'w'] },
      text: {
        de: 'Eine Gerade durch T schneidet aus beiden Kreisen eine Sehne heraus. Die Radien sind 6 und 3. Wie verhalten sich die Sehnen?',
        zh: '过 T 的一条直线在两个圆中各截出一条弦。半径为 6 和 3。两条弦的比是多少？',
        en: 'A line through T cuts a chord out of each circle. The radii are 6 and 3. What is the ratio of the chords?'
      },
      options: [
        { de: 'Das hängt von der Richtung der Geraden ab.', zh: '取决于直线的方向。', en: 'That depends on the direction of the line.' },
        { de: '4 : 1', zh: '4 : 1', en: '4 : 1' },
        { de: '2 : 1', zh: '2 : 1', en: '2 : 1' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gerade', r1: 6, r2: 3, w: 20, reset: true, locked: ['r1', 'r2'] },
      text: {
        de: 'Prüfe **drei** verschiedene Richtungen. Achte auf die dünnen Radien.',
        zh: '检验**三个**不同的方向，注意那些细的半径。',
        en: 'Check **three** different directions. Watch the thin radii.'
      },
      goal: s => s.seen.filter(x => x.startsWith('g:6:3:')).length >= 3,
      done: {
        de: 'Immer **2 : 1**. Die beiden gleichschenkligen Dreiecke haben bei T gleiche Winkel (Scheitelwinkel), sind also **ähnlich**.\n\nDarum sind auch die beiden Radien zu den Schnittpunkten **parallel**. T ist das Zentrum einer Streckung, die den einen Kreis auf den anderen abbildet.',
        zh: '总是 **2 : 1**。两个等腰三角形在 T 处的角相等（对顶角），所以**相似**。\n\n因此通到交点的两条半径也互相**平行**。T 是位似中心，把一个圆变成另一个圆。',
        en: 'Always **2 : 1**. The two isosceles triangles have equal angles at T (vertical angles), so they are **similar**.\n\nThat is why the two radii to the intersection points are **parallel** too. T is the centre of an enlargement that takes one circle to the other.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'drei', g1: 4, r2: 4, r3: 0.25, reset: true },
      text: {
        de: 'Eine kleine dritte Rolle soll genau in die Lücke am Boden passen. Finde sie für zwei Rollen mit Radius **4** und danach für die Radien **36 und 9**.',
        zh: '第三个小圆筒要正好填进地面上的空隙。先对两个半径为 **4** 的圆筒找出它，再对半径 **36 和 9** 找。',
        en: 'A small third roller is to fit exactly into the gap at the floor. Find it for two rollers with radius **4** and then for the radii **36 and 9**.'
      },
      goal: s => s.seen.includes('k:4:4:1') && s.seen.includes('k:36:9:4'),
      done: {
        de: 'Radius **1** und Radius **4**.\n\nAm Boden gilt: großer Abstand = zwei kleine Abstände. Aus 2√(r₁r₂) = 2√(r₁r₃) + 2√(r₂r₃) wird nach Teilen **1/√r₃ = 1/√r₁ + 1/√r₂**. Probe: 1/6 + 1/3 = 1/2.',
        zh: '半径 **1** 和半径 **4**。\n\n在地面上：大距离 = 两个小距离之和。2√(r₁r₂) = 2√(r₁r₃) + 2√(r₂r₃)，两边相除后得到 **1/√r₃ = 1/√r₁ + 1/√r₂**。验算：1/6 + 1/3 = 1/2。',
        en: 'Radius **1** and radius **4**.\n\nOn the floor: large distance = two small distances. From 2√(r₁r₂) = 2√(r₁r₃) + 2√(r₂r₃) you get by dividing **1/√r₃ = 1/√r₁ + 1/√r₂**. Check: 1/6 + 1/3 = 1/2.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Kreise berühren sich von außen, Radien 7 und 3. Wie weit sind die Mittelpunkte voneinander entfernt?',
            zh: '两圆外切，半径 7 和 3。圆心相距多远？',
            en: 'Two circles touch from outside, radii 7 and 3. How far apart are the centres?'
          },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '4', zh: '4', en: '4' }, { de: '√21', zh: '√21', en: '√21' }],
          answer: 0,
          explain: { de: 'Die Mittelpunktstrecke geht durch T: 7 + 3.', zh: '圆心连线经过 T：7 + 3。', en: 'The segment between the centres passes through T: 7 + 3.' }
        },
        {
          q: {
            de: 'Rollen mit den Radien 1 und 9 berühren sich und stehen auf dem Boden. Abstand der Füße?',
            zh: '半径 1 和 9 的圆筒相切并立在地面上。两个接触点相距多远？',
            en: 'Rollers with the radii 1 and 9 touch and stand on the floor. Distance of the feet?'
          },
          options: [{ de: '8', zh: '8', en: '8' }, { de: '10', zh: '10', en: '10' }, { de: '6', zh: '6', en: '6' }],
          answer: 2,
          explain: { de: '2 · √9 = 6.', zh: '2 × √9 = 6。', en: '2 · √9 = 6.' }
        },
        {
          q: {
            de: 'Welche Hilfslinie hilft bei zwei sich berührenden Kreisen fast immer?',
            zh: '两圆相切时，哪条辅助线几乎总有用？',
            en: 'Which extra line almost always helps with two touching circles?'
          },
          options: [
            { de: 'eine beliebige Sehne', zh: '随便一条弦', en: 'any chord' },
            { de: 'die gemeinsame Tangente im Berührpunkt', zh: '切点处的公切线', en: 'the common tangent at the contact point' },
            { de: 'ein dritter Kreis', zh: '第三个圆', en: 'a third circle' }
          ],
          answer: 1,
          explain: {
            de: 'Auch die Strecke zwischen den Mittelpunkten hilft oft. Sie steht senkrecht auf der Tangente.',
            zh: '圆心连线也常有用，它与公切线垂直。',
            en: 'The segment between the centres often helps too. It is perpendicular to the tangent.'
          }
        },
        {
          q: {
            de: 'Eine Gerade durch den Berührpunkt schneidet aus dem Kreis mit Radius 8 eine Sehne der Länge 12. Wie lang ist die Sehne im Kreis mit Radius 2?',
            zh: '过切点的直线在半径 8 的圆中截出长 12 的弦。在半径 2 的圆中截出的弦多长？',
            en: 'A line through the contact point cuts a chord of length 12 out of the circle with radius 8. How long is the chord in the circle with radius 2?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: { de: '8 : 2 = 4 : 1, also 12 : 4 = 3.', zh: '8 : 2 = 4 : 1，所以 12 ÷ 4 = 3。', en: '8 : 2 = 4 : 1, so 12 : 4 = 3.' }
        }
      ]
    }
  ]
});
