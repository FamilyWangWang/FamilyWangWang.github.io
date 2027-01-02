/* MK-C16 · Die Mittelungleichung: Gleich ist am besten / 均值不等式：相等时最好 / The mean inequality: equal is best */
Lab.lesson({
  id: 'MK-C16',
  requires: [{ src: 'sims/mittel3d.js', module: true }],
  sim: () => Sims.mittel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bogen', a: 2, b: 8 },
      text: {
        de: 'Zwei Stäbe der Längen a und b liegen hintereinander. Darüber spannt sich ein Halbkreis.\n\nDer rote Pfosten steht in der **Mitte**, er ist (a + b) : 2 hoch. Der grüne steht an der **Nahtstelle**. Seine Höhe h erfüllt h · h = a · b, das ist der Höhensatz im rechtwinkligen Dreieck. Also h = √(a · b).',
        zh: '长 a 和 b 的两根杆首尾相接，上面架一个半圆。\n\n红柱立在**正中间**，高 (a + b) ÷ 2。绿柱立在**接缝处**，高 h 满足 h × h = a × b，这是直角三角形的射影定理。所以 h = √(a × b)。',
        en: 'Two rods of lengths a and b lie end to end. A half circle spans them.\n\nThe red post stands in the **middle**, it is (a + b) : 2 high. The green one stands at the **joint**. Its height h satisfies h · h = a · b, this is the altitude theorem in the right-angled triangle. So h = √(a · b).'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bogen', a: 2, b: 8, reset: true },
      text: {
        de: '(a + b) : 2 heißt **arithmetisches** Mittel, √(a · b) heißt **geometrisches** Mittel.\n\nStelle a und b so ein, dass beide Mittel gleich groß sind.',
        zh: '(a + b) ÷ 2 叫**算术**平均数，√(a × b) 叫**几何**平均数。\n\n调整 a 和 b，使两个平均数相等。',
        en: '(a + b) : 2 is called the **arithmetic** mean, √(a · b) the **geometric** mean.\n\nSet a and b so that both means are equal.'
      },
      goal: s => s.seen.includes('gleich'),
      done: {
        de: 'Das klappt, wenn **a = b** ist. Dann liegt die Nahtstelle genau in der Mitte, und beide Pfosten fallen zusammen.',
        zh: '当 **a = b** 时就行。这时接缝正好在中间，两根柱子重合。',
        en: 'It works when **a = b**. Then the joint lies exactly in the middle, and both posts coincide.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bogen', a: 1, b: 9, hide: true, locked: ['a', 'b'] },
      text: {
        de: 'a und b sind irgendwelche **positiven** Zahlen. Kann √(a · b) größer sein als (a + b) : 2?',
        zh: 'a 和 b 是任意**正数**。√(a × b) 可能大于 (a + b) ÷ 2 吗？',
        en: 'a and b are any **positive** numbers. Can √(a · b) be larger than (a + b) : 2?'
      },
      options: [
        { de: 'ja, wenn a und b sehr verschieden sind', zh: '可能，当 a、b 相差很大时', en: 'yes, if a and b are very different' },
        { de: 'ja, wenn beide größer als 1 sind', zh: '可能，当两个都大于 1 时', en: 'yes, if both are larger than 1' },
        { de: 'nein, nie', zh: '不可能', en: 'no, never' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'bogen', a: 1, b: 9 },
      text: {
        de: '**Beweis im Bild:** Der rote Pfosten ist der Radius. Kein Punkt des Halbkreises liegt höher. Also ist der grüne höchstens so hoch.\n\n**Beweis mit Rechnung:** Ein Quadrat ist nie negativ, also (a − b)² ≥ 0. Addiere auf beiden Seiten 4ab. Links wird daraus (a + b)², also (a + b)² ≥ 4ab. Beide Seiten sind positiv. Ziehe die Wurzel und teile durch 2:\n\n**(a + b) : 2 ≥ √(a · b)**, gleich nur für a = b.',
        zh: '**图上的证明：**红柱是半径。半圆上没有更高的点，所以绿柱至多这么高。\n\n**计算的证明：**平方不会是负数，所以 (a − b)² ≥ 0。两边加 4ab，左边变成 (a + b)²，于是 (a + b)² ≥ 4ab。两边都是正数，开平方再除以 2：\n\n**(a + b) ÷ 2 ≥ √(a × b)**，只有 a = b 时相等。',
        en: '**Proof in the picture:** the red post is the radius. No point of the half circle lies higher. So the green one is at most as high.\n\n**Proof by calculation:** a square is never negative, so (a − b)² ≥ 0. Add 4ab on both sides. The left becomes (a + b)², so (a + b)² ≥ 4ab. Both sides are positive. Take the root and divide by 2:\n\n**(a + b) : 2 ≥ √(a · b)**, equal only for a = b.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zaun', za: 4, hide: true, locked: ['za'] },
      text: {
        de: 'Ein rechteckiges Beet soll genau **36 m²** groß sein und einen Zaun ringsum bekommen. Bei welcher Breite braucht man am **wenigsten** Zaun?',
        zh: '一块长方形花坛的面积必须正好是 **36 m²**，四周围篱笆。宽多少时用的篱笆**最少**？',
        en: 'A rectangular bed is to have exactly **36 m²** and a fence all round. For which width do you need the **least** fence?'
      },
      options: [{ de: '2 m', zh: '2 m', en: '2 m' }, { de: '6 m', zh: '6 m', en: '6 m' }, { de: '18 m', zh: '18 m', en: '18 m' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zaun', za: 2, reset: true },
      text: {
        de: 'Prüfe es mit mindestens **vier** verschiedenen Breiten, auch mit 6 m.',
        zh: '至少用**四种**不同的宽度检验，其中包括 6 m。',
        en: 'Check it with at least **four** different widths, including 6 m.'
      },
      goal: s => s.seen.includes('z:6') && s.seen.filter(x => x.startsWith('z:')).length >= 4,
      done: {
        de: 'Beim Quadrat reichen 24 m. Die Ungleichung beweist es für **alle** Breiten, auch für krumme Zahlen:\n\na + b ≥ 2 · √(a · b) = 2 · √36 = 12, also ist der Zaun 2 · (a + b) mindestens 24 m lang.',
        zh: '正方形时 24 m 就够。不等式证明了**所有**宽度的情形，包括不是整数的：\n\na + b ≥ 2 × √(a × b) = 2 × √36 = 12，所以篱笆 2 × (a + b) 至少长 24 m。',
        en: 'With the square 24 m are enough. The inequality proves it for **all** widths, also for awkward numbers:\n\na + b ≥ 2 · √(a · b) = 2 · √36 = 12, so the fence 2 · (a + b) is at least 24 m long.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kasten', x: 3, y: 5, reset: true },
      text: {
        de: 'Drei Zahlen: Ein Quader hat die Kanten x, y und z mit x + y + z = 18. Suche den Quader mit dem **größten** Volumen. Der schwarze Strich zeigt, was möglich ist.',
        zh: '三个数：长方体的棱 x、y、z 满足 x + y + z = 18。找出体积**最大**的。黑线表示能达到多少。',
        en: 'Three numbers: a cuboid has the edges x, y and z with x + y + z = 18. Look for the cuboid with the **largest** volume. The black line shows what is possible.'
      },
      goal: s => s.seen.includes('max'),
      done: {
        de: 'Der Würfel gewinnt: 6 · 6 · 6 = 216.\n\nAuch für drei positive Zahlen gilt: Das arithmetische Mittel ist mindestens so groß wie das geometrische, hier die dritte Wurzel aus x · y · z. Gleich sind sie nur, wenn alle drei Zahlen gleich sind.',
        zh: '正方体获胜：6 × 6 × 6 = 216。\n\n对三个正数也成立：算术平均数不小于几何平均数，这里是 x × y × z 的立方根。只有三个数都相等时才相等。',
        en: 'The cube wins: 6 · 6 · 6 = 216.\n\nFor three positive numbers it holds too: the arithmetic mean is at least as large as the geometric one, here the cube root of x · y · z. They are equal only if all three numbers are equal.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie groß sind arithmetisches und geometrisches Mittel von 4 und 9?',
            zh: '4 和 9 的算术平均数与几何平均数各是多少？',
            en: 'How large are the arithmetic and the geometric mean of 4 and 9?'
          },
          options: [{ de: '6 und 6,5', zh: '6 和 6.5', en: '6 and 6.5' }, { de: '6,5 und 6', zh: '6.5 和 6', en: '6.5 and 6' }, { de: 'beide 6,5', zh: '都是 6.5', en: 'both 6.5' }],
          answer: 1,
          explain: { de: '13 : 2 = 6,5 und √36 = 6.', zh: '13 ÷ 2 = 6.5，√36 = 6。', en: '13 : 2 = 6.5 and √36 = 6.' }
        },
        {
          q: { de: 'x ist positiv. Was ist der kleinste Wert von x + 1/x?', zh: 'x 是正数。x + 1/x 的最小值是多少？', en: 'x is positive. What is the smallest value of x + 1/x?' },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '1', zh: '1', en: '1' }, { de: 'Es gibt keinen kleinsten.', zh: '没有最小值。', en: 'There is no smallest.' }],
          answer: 0,
          explain: {
            de: 'x + 1/x ≥ 2 · √(x · 1/x) = 2. Der Wert 2 wird bei x = 1 erreicht.',
            zh: 'x + 1/x ≥ 2 × √(x × 1/x) = 2，x = 1 时取到 2。',
            en: 'x + 1/x ≥ 2 · √(x · 1/x) = 2. The value 2 is reached at x = 1.'
          }
        },
        {
          q: {
            de: 'Ein Rechteck hat den Umfang 20 cm. Wie groß kann seine Fläche höchstens sein?',
            zh: '长方形的周长是 20 cm。面积最大是多少？',
            en: 'A rectangle has the perimeter 20 cm. How large can its area be at most?'
          },
          options: [{ de: '20 cm²', zh: '20 cm²', en: '20 cm²' }, { de: '100 cm²', zh: '100 cm²', en: '100 cm²' }, { de: '25 cm²', zh: '25 cm²', en: '25 cm²' }],
          answer: 2,
          explain: { de: 'a + b = 10, also √(a · b) ≤ 5 und a · b ≤ 25.', zh: 'a + b = 10，所以 √(a × b) ≤ 5，a × b ≤ 25。', en: 'a + b = 10, so √(a · b) ≤ 5 and a · b ≤ 25.' }
        },
        {
          q: { de: 'Womit beginnt der Beweis durch Rechnung?', zh: '计算证明从哪里开始？', en: 'What does the proof by calculation start with?' },
          options: [
            { de: 'mit einem Beispiel für a und b', zh: '从 a、b 的一个例子', en: 'with an example for a and b' },
            { de: 'mit (a − b)² ≥ 0', zh: '从 (a − b)² ≥ 0', en: 'with (a − b)² ≥ 0' },
            { de: 'mit der Ungleichung selbst', zh: '从要证的不等式本身', en: 'with the inequality itself' }
          ],
          answer: 1,
          explain: {
            de: 'Ein Beweis startet bei etwas, das sicher wahr ist, und endet bei der Behauptung.',
            zh: '证明从肯定正确的事实出发，到结论为止。',
            en: 'A proof starts from something that is certainly true and ends at the claim.'
          }
        }
      ]
    }
  ]
});
