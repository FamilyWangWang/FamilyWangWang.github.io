/* MK-B27 · Flächen vergleichen ohne zu messen / 不用测量比较面积 / Comparing areas without measuring */
Lab.lesson({
  id: 'MK-B27',
  requires: [{ src: 'sims/flaechen3d.js', module: true }],
  sim: () => Sims.flaechen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'eins', d: 6, x: 4, leer: -1 },
      text: {
        de: 'Ein Dreieck ABC mit der Fläche **144**. Der Punkt D liegt auf der Seite BC und teilt das Dreieck in zwei Teile. Der Turm auf jedem Teil ist so hoch wie seine Fläche.\n\nBC ist 12 Einheiten lang. Verschiebe D und die Spitze A.',
        zh: '三角形 ABC 的面积是 **144**。点 D 在边 BC 上，把三角形分成两部分。每部分上的塔高表示它的面积。\n\nBC 长 12 个单位。移动 D 和顶点 A。',
        en: 'A triangle ABC with the area **144**. The point D lies on the side BC and divides the triangle into two parts. The tower on each part is as high as its area.\n\nBC is 12 units long. Move D and the tip A.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'eins', d: 6, x: 4, reset: true },
      text: {
        de: 'Teile das Dreieck im Verhältnis **1 : 3**, also 36 und 108. Verschiebe danach die Spitze A ganz nach rechts. Was ändert sich?',
        zh: '把三角形按 **1 : 3** 分开，即 36 和 108。然后把顶点 A 一直移到最右边。什么变了？',
        en: 'Divide the triangle in the ratio **1 : 3**, so 36 and 108. Then move the tip A all the way to the right. What changes?'
      },
      goal: s => (s.seen.includes('d:3') || s.seen.includes('d:9')) && s.seen.includes('x:12'),
      done: {
        de: 'Beide Teile haben **dieselbe Höhe**, nämlich den Abstand von A zur Geraden BC. Darum verhalten sich ihre Flächen wie ihre Grundseiten: 3 : 9 = 1 : 3.\n\nWandert A parallel zu BC, bleibt die Höhe gleich, und es ändert sich **nichts**.',
        zh: '两部分的**高相同**，就是 A 到直线 BC 的距离。所以面积之比等于底边之比：3 : 9 = 1 : 3。\n\nA 平行于 BC 移动时，高不变，面积也就**完全不变**。',
        en: 'Both parts have **the same height**, namely the distance of A from the line BC. So their areas are in the same ratio as their bases: 3 : 9 = 1 : 3.\n\nIf A moves parallel to BC, the height stays the same, and **nothing** changes.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', d: 4, e: 6, hide: true, locked: ['d', 'e'] },
      text: {
        de: 'Jetzt liegt noch ein Punkt E auf der Strecke AD, genau in ihrer **Mitte**. D teilt BC im Verhältnis 1 : 2. Welcher Anteil des ganzen Dreiecks ist das Dreieck **ABE**?',
        zh: '线段 AD 上再取一点 E，正好在**中点**。D 把 BC 分成 1 : 2。三角形 **ABE** 占整个三角形的几分之几？',
        en: 'Now there is another point E on the line AD, exactly in its **middle**. D divides BC in the ratio 1 : 2. What share of the whole triangle is the triangle **ABE**?'
      },
      options: [{ de: 'ein Sechstel', zh: '六分之一', en: 'one sixth' }, { de: 'ein Fünftel', zh: '五分之一', en: 'one fifth' }, { de: 'ein Viertel', zh: '四分之一', en: 'one quarter' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zwei', d: 4, e: 6, reset: true },
      text: {
        de: 'Stelle D und E so ein, dass **alle vier** Teile gleich groß sind.',
        zh: '调整 D 和 E，使**四个**部分一样大。',
        en: 'Set D and E so that **all four** parts are equally large.'
      },
      goal: s => s.seen.includes('e:6:6'),
      done: {
        de: 'Beide müssen Mittelpunkte sein: 144 : 4 = 36.\n\nMan rechnet immer in **zwei Schritten**: ABD ist d Zwölftel vom Ganzen, und ABE ist e Zwölftel von ABD. Im vorigen Beispiel war das ein Drittel von 144, davon die Hälfte: 24, also ein Sechstel.',
        zh: '两个都必须是中点：144 ÷ 4 = 36。\n\n总是分**两步**算：ABD 是整体的 d/12，ABE 是 ABD 的 e/12。前面的例子是 144 的三分之一，再取一半：24，即六分之一。',
        en: 'Both have to be midpoints: 144 : 4 = 36.\n\nYou always calculate in **two steps**: ABD is d twelfths of the whole, and ABE is e twelfths of ABD. In the previous example it was a third of 144 and then half of that: 24, so one sixth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vier', p: 3, q: 4, u: 2, v: 3, leer: 2, locked: ['p', 'q', 'u', 'v'] },
      text: {
        de: 'Ein Viereck mit beiden Diagonalen. Drei der vier Teile sind bekannt: **6**, **8** und **9**. Wie groß ist der vierte, der gegenüber der 6 liegt?',
        zh: '画出两条对角线的四边形。四个部分中已知三个：**6**、**8** 和 **9**。与 6 相对的第四个有多大？',
        en: 'A quadrilateral with both diagonals. Three of the four parts are known: **6**, **8** and **9**. How large is the fourth, opposite the 6?'
      },
      options: [{ de: '11', zh: '11', en: '11' }, { de: '12', zh: '12', en: '12' }, { de: '7', zh: '7', en: '7' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'vier', p: 3, q: 4, u: 2, v: 3, leer: -1, reset: true },
      text: {
        de: 'Prüfe die Regel selbst: Stelle mindestens **drei** verschiedene Vierecke ein und multipliziere jedes Mal die Flächen, die sich **gegenüberliegen**.',
        zh: '自己检验这条规则：至少调出**三个**不同的四边形，每次把**相对**的两块面积相乘。',
        en: 'Check the rule yourself: set at least **three** different quadrilaterals and each time multiply the areas that are **opposite** each other.'
      },
      goal: s => s.seen.filter(x => x.startsWith('v:')).length >= 4,
      done: {
        de: 'Die beiden Produkte sind immer gleich: 6 · 12 = 8 · 9 = 72.\n\nGrund: S teilt AC im selben Verhältnis, egal ob man von B oder von D aus schaut. Also gilt ABS : BCS = DAS : CDS, hier 6 : 8 = 9 : 12.',
        zh: '两个乘积总是相等：6 × 12 = 8 × 9 = 72。\n\n原因：不管从 B 还是从 D 看，S 分 AC 的比都相同。所以 ABS : BCS = DAS : CDS，这里是 6 : 8 = 9 : 12。',
        en: 'The two products are always equal: 6 · 12 = 8 · 9 = 72.\n\nReason: S divides AC in the same ratio, no matter whether you look from B or from D. So ABS : BCS = DAS : CDS, here 6 : 8 = 9 : 12.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zwei', d: 8, e: 9 },
      text: {
        de: '**Die Strategie:** Suche Dreiecke mit **gemeinsamer Höhe**. Dann kennst du das Verhältnis ihrer Flächen, sobald du das Verhältnis der Grundseiten kennst. Keine Länge und kein Winkel muss gemessen werden.\n\nDas geht auch rückwärts: Kennst du zwei Flächen, kennst du das **Teilverhältnis** der Strecke.',
        zh: '**策略：**寻找**同高**的三角形。只要知道底边之比，就知道面积之比。不必测量任何长度或角度。\n\n也可以反过来：知道两块面积，就知道线段的**分比**。',
        en: '**The strategy:** look for triangles with a **common height**. Then you know the ratio of their areas as soon as you know the ratio of their bases. No length and no angle needs to be measured.\n\nIt also works backwards: if you know two areas, you know the **ratio in which the line is divided**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'D teilt BC so, dass BD dreimal so lang ist wie DC. Wie verhalten sich die Flächen ABD und ADC?',
            zh: 'D 分 BC，使 BD 是 DC 的三倍长。面积 ABD 与 ADC 之比是多少？',
            en: 'D divides BC so that BD is three times as long as DC. What is the ratio of the areas ABD and ADC?'
          },
          options: [{ de: '9 : 1', zh: '9 : 1', en: '9 : 1' }, { de: '3 : 1', zh: '3 : 1', en: '3 : 1' }, { de: '3 : 2', zh: '3 : 2', en: '3 : 2' }],
          answer: 1,
          explain: { de: 'Gleiche Höhe, also Flächen wie Grundseiten.', zh: '高相同，面积之比等于底之比。', en: 'Equal height, so areas as bases.' }
        },
        {
          q: {
            de: 'In einem Dreieck der Fläche 60 ist D die Mitte von BC, und E liegt auf AD mit AE : ED = 2 : 1. Wie groß ist das Dreieck ABE?',
            zh: '面积 60 的三角形中，D 是 BC 的中点，E 在 AD 上，AE : ED = 2 : 1。三角形 ABE 的面积是多少？',
            en: 'In a triangle of area 60, D is the midpoint of BC, and E lies on AD with AE : ED = 2 : 1. How large is the triangle ABE?'
          },
          options: [{ de: '20', zh: '20', en: '20' }, { de: '15', zh: '15', en: '15' }, { de: '40', zh: '40', en: '40' }],
          answer: 0,
          explain: { de: 'ABD = 30, davon zwei Drittel sind 20.', zh: 'ABD = 30，它的三分之二是 20。', en: 'ABD = 30, and two thirds of it are 20.' }
        },
        {
          q: {
            de: 'Die Diagonalen teilen ein Viereck in vier Dreiecke. Reihum sind drei davon 4, 6 und 9 groß. Wie groß ist das vierte?',
            zh: '对角线把四边形分成四个三角形。依次有三个的面积是 4、6、9。第四个是多少？',
            en: 'The diagonals divide a quadrilateral into four triangles. Going round, three of them have the areas 4, 6 and 9. How large is the fourth?'
          },
          options: [{ de: '7', zh: '7', en: '7' }, { de: '13,5', zh: '13.5', en: '13.5' }, { de: '6', zh: '6', en: '6' }],
          answer: 2,
          explain: { de: '4 und 9 liegen sich gegenüber: 4 · 9 = 36 = 6 · 6.', zh: '4 与 9 相对：4 × 9 = 36 = 6 × 6。', en: '4 and 9 are opposite each other: 4 · 9 = 36 = 6 · 6.' }
        },
        {
          q: {
            de: 'Die Spitze A wird auf einer Parallelen zu BC verschoben. Was ändert sich am Dreieck **sicher nicht**?',
            zh: '顶点 A 沿平行于 BC 的直线移动。三角形的什么**一定不变**？',
            en: 'The tip A is moved along a parallel to BC. What about the triangle **certainly does not** change?'
          },
          options: [
            { de: 'der Umfang', zh: '周长', en: 'the perimeter' },
            { de: 'der Winkel bei A', zh: 'A 处的角', en: 'the angle at A' },
            { de: 'die Fläche', zh: '面积', en: 'the area' }
          ],
          answer: 2,
          explain: {
            de: 'Grundseite und Höhe bleiben gleich. Umfang und Winkel ändern sich im Allgemeinen.',
            zh: '底和高不变。周长和角一般会变。',
            en: 'Base and height stay the same. Perimeter and angle change in general.'
          }
        }
      ]
    }
  ]
});
