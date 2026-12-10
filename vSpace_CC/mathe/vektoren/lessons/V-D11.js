/* V-D11 · Kugelgleichung und Tangentialebene / 球面方程与切平面 / Sphere equation and tangent plane */
Lab.lesson({
  id: 'V-D11',
  requires: [{ src: 'sims/geo3d.js', module: true }],
  sim: () => Sims.geo3d({ mode: 'sphere', Q: [0, 0, 2] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'sphere', Q: [3, 0, 2], tp: false, cut: false, locked: ['Q', 'tp', 'cut', 'k'] },
      text: {
        de: 'Eine [[kugel]] mit Mittelpunkt M und Radius r besteht aus allen Punkten X, die von M den Abstand r haben: |x⃗ − m⃗| = r. Quadriert:\n\n<span class="formula">(x⃗ − m⃗)² = r²   ⇔   (x₁ − m₁)² + (x₂ − m₂)² + (x₃ − m₃)² = r²</span>\n\nUnsere Kugel K hat M(0 | 0 | 2) und r = 3:\n\n<span class="formula">x₁² + x₂² + (x₃ − 2)² = 9</span>\n\nDer Punkt Q(3 | 0 | 2) liegt darauf: 9 + 0 + 0 = 9.',
        zh: '以 M 为球心、r 为半径的[[kugel]]由所有到 M 的距离为 r 的点 X 组成：|x⃗ − m⃗| = r。两边平方：\n\n<span class="formula">(x⃗ − m⃗)² = r²   ⇔   (x₁ − m₁)² + (x₂ − m₂)² + (x₃ − m₃)² = r²</span>\n\n我们的球 K 球心为 M(0 | 0 | 2)，半径 r = 3：\n\n<span class="formula">x₁² + x₂² + (x₃ − 2)² = 9</span>\n\n点 Q(3 | 0 | 2) 在球面上：9 + 0 + 0 = 9。',
        en: 'A [[kugel]] with centre M and radius r consists of all points X at distance r from M: |x⃗ − m⃗| = r. Squared:\n\n<span class="formula">(x⃗ − m⃗)² = r²   ⇔   (x₁ − m₁)² + (x₂ − m₂)² + (x₃ − m₃)² = r²</span>\n\nOur sphere K has M(0 | 0 | 2) and r = 3:\n\n<span class="formula">x₁² + x₂² + (x₃ − 2)² = 9</span>\n\nThe point Q(3 | 0 | 2) lies on it: 9 + 0 + 0 = 9.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'sphere', Q: [0, 0, 2], tp: false, cut: false, reset: true, locked: ['tp', 'cut', 'k'] },
      text: {
        de: 'Finde einen Punkt Q auf der Kugel, bei dem **keine** Koordinate 0 ist. Tipp: 9 = 1 + 4 + 4.',
        zh: '在球面上找一个**没有**任何坐标为 0 的点 Q。提示：9 = 1 + 4 + 4。',
        en: 'Find a point Q on the sphere with **no** coordinate equal to 0. Hint: 9 = 1 + 4 + 4.'
      },
      goal: s => s.seen.some(x => /^q:-?[1-9],-?[1-9],-?[1-9]:on$/.test(x)),
      done: {
        de: 'Zum Beispiel Q = M + (1 | 2 | 2) = (1 | 2 | 4) oder M + (2 | 2 | −1) = (2 | 2 | 1). Probe mit der Gleichung: Die Summe der drei Quadrate muss genau 9 ergeben.',
        zh: '例如 Q = M + (1 | 2 | 2) = (1 | 2 | 4) 或 M + (2 | 2 | −1) = (2 | 2 | 1)。用方程验证：三个平方之和必须正好是 9。',
        en: 'For example Q = M + (1 | 2 | 2) = (1 | 2 | 4) or M + (2 | 2 | −1) = (2 | 2 | 1). Check with the equation: the sum of the three squares must be exactly 9.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'sphere', Q: [0, 0, 2], hide: true, locked: ['Q', 'tp', 'cut', 'k'] },
      text: {
        de: 'Liegt Q(2 | 2 | 4) innerhalb, auf oder außerhalb der Kugel?',
        zh: 'Q(2 | 2 | 4) 在球内、球面上还是球外？',
        en: 'Does Q(2 | 2 | 4) lie inside, on or outside the sphere?'
      },
      options: [
        { de: 'Außerhalb', zh: '球外', en: 'Outside' },
        { de: 'Auf der Kugel', zh: '球面上', en: 'On the sphere' },
        { de: 'Innerhalb', zh: '球内', en: 'Inside' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'sphere', Q: [0, 0, 2], reset: true, locked: ['tp', 'cut', 'k'] },
      text: {
        de: 'Überprüfe: Stelle Q(2 | 2 | 4) ein.',
        zh: '检验一下：调到 Q(2 | 2 | 4)。',
        en: 'Check: set Q(2 | 2 | 4).'
      },
      goal: s => s.seen.includes('q:2,2,4:out'),
      done: {
        de: '(q⃗ − m⃗)² = 4 + 4 + 4 = 12 > 9: Der Abstand √12 ≈ 3,46 ist größer als der Radius. Allgemein: (q⃗ − m⃗)² < r² innen, = r² auf der Kugel, > r² außen.',
        zh: '(q⃗ − m⃗)² = 4 + 4 + 4 = 12 > 9：距离 √12 ≈ 3.46 大于半径。一般地：(q⃗ − m⃗)² < r² 在球内，= r² 在球面上，> r² 在球外。',
        en: '(q⃗ − m⃗)² = 4 + 4 + 4 = 12 > 9: the distance √12 ≈ 3.46 is larger than the radius. In general: (q⃗ − m⃗)² < r² inside, = r² on the sphere, > r² outside.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'sphere', Q: [-1, 2, 4], tp: true, cut: false, locked: ['Q', 'tp', 'cut', 'k'] },
      text: {
        de: 'Die [[tangentialebene]] an die Kugel im Punkt B berührt die Kugel nur in B. Der Radius MB steht senkrecht auf ihr, also ist b⃗ − m⃗ ein Normalenvektor:\n\n<span class="formula">(b⃗ − m⃗) · (x⃗ − m⃗) = r²</span>\n\nBeispiel B(−1 | 2 | 4): b⃗ − m⃗ = (−1 | 2 | 2), also −x₁ + 2x₂ + 2 · (x₃ − 2) = 9, d. h. −x₁ + 2x₂ + 2x₃ = 13. Probe: B einsetzen ergibt 1 + 4 + 8 = 13.',
        zh: '球在点 B 处的[[tangentialebene]]只在 B 点与球接触。半径 MB 与它垂直，所以 b⃗ − m⃗ 是法向量：\n\n<span class="formula">(b⃗ − m⃗) · (x⃗ − m⃗) = r²</span>\n\n例子 B(−1 | 2 | 4)：b⃗ − m⃗ = (−1 | 2 | 2)，所以 −x₁ + 2x₂ + 2 · (x₃ − 2) = 9，即 −x₁ + 2x₂ + 2x₃ = 13。验证：代入 B 得 1 + 4 + 8 = 13。',
        en: 'The [[tangentialebene]] to the sphere at the point B touches the sphere only at B. The radius MB is perpendicular to it, so b⃗ − m⃗ is a normal vector:\n\n<span class="formula">(b⃗ − m⃗) · (x⃗ − m⃗) = r²</span>\n\nExample B(−1 | 2 | 4): b⃗ − m⃗ = (−1 | 2 | 2), so −x₁ + 2x₂ + 2 · (x₃ − 2) = 9, i.e. −x₁ + 2x₂ + 2x₃ = 13. Check: inserting B gives 1 + 4 + 8 = 13.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'sphere', Q: [-1, 2, 4], tp: false, cut: false, reset: true, locked: ['cut', 'k'] },
      text: {
        de: 'Schiebe Q zum Kugelpunkt (2 | 1 | 0) und schalte dort die Tangentialebene ein.',
        zh: '把 Q 移到球面上的点 (2 | 1 | 0)，并在那里打开切平面。',
        en: 'Move Q to the sphere point (2 | 1 | 0) and switch on the tangent plane there.'
      },
      goal: s => s.seen.includes('tp:2,1,0'),
      done: {
        de: 'b⃗ − m⃗ = (2 | 1 | −2): 2x₁ + x₂ − 2(x₃ − 2) = 9 ⇔ 2x₁ + x₂ − 2x₃ = 5. Die Ebene ist schräg nach unten geneigt, weil B unterhalb des Mittelpunkts liegt.',
        zh: 'b⃗ − m⃗ = (2 | 1 | −2)：2x₁ + x₂ − 2(x₃ − 2) = 9 ⇔ 2x₁ + x₂ − 2x₃ = 5。因为 B 在球心下方，所以平面向下倾斜。',
        en: 'b⃗ − m⃗ = (2 | 1 | −2): 2x₁ + x₂ − 2(x₃ − 2) = 9 ⇔ 2x₁ + x₂ − 2x₃ = 5. The plane is tilted downwards because B lies below the centre.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'sphere', Q: [0, 0, 2], cut: false, k: 2, hide: true, locked: ['Q', 'tp', 'cut', 'k'] },
      text: {
        de: 'Die waagerechte Ebene x₃ = 4 schneidet die Kugel. Was ist die Schnittfigur?',
        zh: '水平平面 x₃ = 4 与球相交。截面是什么图形？',
        en: 'The horizontal plane x₃ = 4 cuts the sphere. What is the cross-section?'
      },
      options: [
        { de: 'Ein Kreis mit Radius √5 ≈ 2,24', zh: '半径为 √5 ≈ 2.24 的圆', en: 'A circle with radius √5 ≈ 2.24' },
        { de: 'Ein Kreis mit Radius 3', zh: '半径为 3 的圆', en: 'A circle with radius 3' },
        { de: 'Ein Kreis mit Radius 1', zh: '半径为 1 的圆', en: 'A circle with radius 1' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'sphere', Q: [0, 0, 2], cut: false, k: 2, reset: true, locked: ['Q', 'tp'] },
      text: {
        de: 'Schalte die Schnittebene ein und stelle k = 4 ein.',
        zh: '打开截平面，并调到 k = 4。',
        en: 'Switch on the cutting plane and set k = 4.'
      },
      goal: s => s.seen.includes('k:4:cut'),
      done: {
        de: 'Die Ebene hat vom Mittelpunkt den Abstand d = 2. Nach Pythagoras ist der Radius des Schnittkreises ρ = √(r² − d²) = √(9 − 4) = √5 ≈ 2,24. Sein Mittelpunkt ist (0 | 0 | 4), der Lotfußpunkt von M auf der Ebene.',
        zh: '平面到球心的距离 d = 2。由勾股定理，截面圆的半径 ρ = √(r² − d²) = √(9 − 4) = √5 ≈ 2.24。圆心是 (0 | 0 | 4)，即 M 在平面上的垂足。',
        en: 'The plane is at distance d = 2 from the centre. By Pythagoras the radius of the cut circle is ρ = √(r² − d²) = √(9 − 4) = √5 ≈ 2.24. Its centre is (0 | 0 | 4), the foot of the perpendicular from M on the plane.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'sphere', Q: [0, 0, 2], cut: true, k: 4, reset: true, locked: ['Q', 'tp', 'cut'] },
      text: {
        de: 'Finde ein k, bei dem die Ebene x₃ = k die Kugel nur noch **berührt**.',
        zh: '找出一个 k，使平面 x₃ = k 与球恰好**相切**。',
        en: 'Find a k for which the plane x₃ = k only **touches** the sphere.'
      },
      goal: s => s.seen.includes('k:5:touch') || s.seen.includes('k:-1:touch'),
      done: {
        de: 'Bei k = 5 oder k = −1 ist der Abstand zum Mittelpunkt genau r = 3: Die Ebene berührt die Kugel im Nordpol (0 | 0 | 5) oder Südpol (0 | 0 | −1), sie ist dort Tangentialebene. Zusammengefasst: d < r Schnittkreis, d = r Berührpunkt, d > r kein gemeinsamer Punkt.',
        zh: 'k = 5 或 k = −1 时，平面到球心的距离正好是 r = 3：平面在北极 (0 | 0 | 5) 或南极 (0 | 0 | −1) 与球相切，在那里它就是切平面。总结：d < r 相交成圆，d = r 相切于一点，d > r 没有公共点。',
        en: 'At k = 5 or k = −1 the distance to the centre is exactly r = 3: the plane touches the sphere at the north pole (0 | 0 | 5) or south pole (0 | 0 | −1) and is a tangent plane there. In summary: d < r cut circle, d = r point of contact, d > r no common point.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie lautet die Gleichung der Kugel mit M(1 | −2 | 0) und r = 4?', zh: '球心 M(1 | −2 | 0)、半径 r = 4 的球面方程是什么？', en: 'What is the equation of the sphere with M(1 | −2 | 0) and r = 4?' },
          options: [{ de: '(x₁ − 1)² + (x₂ + 2)² + x₃² = 16', zh: '(x₁ − 1)² + (x₂ + 2)² + x₃² = 16', en: '(x₁ − 1)² + (x₂ + 2)² + x₃² = 16' }, { de: '(x₁ + 1)² + (x₂ − 2)² + x₃² = 16', zh: '(x₁ + 1)² + (x₂ − 2)² + x₃² = 16', en: '(x₁ + 1)² + (x₂ − 2)² + x₃² = 16' }, { de: '(x₁ − 1)² + (x₂ + 2)² + x₃² = 4', zh: '(x₁ − 1)² + (x₂ + 2)² + x₃² = 4', en: '(x₁ − 1)² + (x₂ + 2)² + x₃² = 4' }],
          answer: 0,
          explain: { de: 'Man subtrahiert die Koordinaten des Mittelpunkts: x₂ − (−2) = x₂ + 2. Rechts steht r² = 16.', zh: '减去球心的坐标：x₂ − (−2) = x₂ + 2。右边是 r² = 16。', en: 'Subtract the coordinates of the centre: x₂ − (−2) = x₂ + 2. The right side is r² = 16.' }
        },
        {
          q: { de: 'Liegt A(1 | 1 | 1) auf der Kugel x₁² + x₂² + x₃² = 3?', zh: 'A(1 | 1 | 1) 在球面 x₁² + x₂² + x₃² = 3 上吗？', en: 'Does A(1 | 1 | 1) lie on the sphere x₁² + x₂² + x₃² = 3?' },
          options: [{ de: 'Ja', zh: '在', en: 'Yes' }, { de: 'Nein, innerhalb', zh: '不在，在球内', en: 'No, inside' }, { de: 'Nein, außerhalb', zh: '不在，在球外', en: 'No, outside' }],
          answer: 0,
          explain: { de: '1 + 1 + 1 = 3. A liegt genau auf der Kugel mit Radius √3 um den Ursprung.', zh: '1 + 1 + 1 = 3。A 正好在以原点为球心、半径为 √3 的球面上。', en: '1 + 1 + 1 = 3. A lies exactly on the sphere of radius √3 around the origin.' }
        },
        {
          q: { de: 'Wie lautet die Tangentialebene an K (M(0 | 0 | 2), r = 3) im Punkt B(0 | 0 | 5)?', zh: '球 K（M(0 | 0 | 2)，r = 3）在点 B(0 | 0 | 5) 处的切平面方程是什么？', en: 'What is the tangent plane to K (M(0 | 0 | 2), r = 3) at the point B(0 | 0 | 5)?' },
          options: [{ de: 'x₃ = 5', zh: 'x₃ = 5', en: 'x₃ = 5' }, { de: 'x₃ = 3', zh: 'x₃ = 3', en: 'x₃ = 3' }, { de: 'x₁ + x₂ = 5', zh: 'x₁ + x₂ = 5', en: 'x₁ + x₂ = 5' }],
          answer: 0,
          explain: { de: 'b⃗ − m⃗ = (0 | 0 | 3): 3 · (x₃ − 2) = 9 ⇔ x₃ = 5. Eine waagerechte Ebene durch den Nordpol.', zh: 'b⃗ − m⃗ = (0 | 0 | 3)：3 · (x₃ − 2) = 9 ⇔ x₃ = 5。这是过北极的水平平面。', en: 'b⃗ − m⃗ = (0 | 0 | 3): 3 · (x₃ − 2) = 9 ⇔ x₃ = 5. A horizontal plane through the north pole.' }
        },
        {
          q: { de: 'Eine Ebene hat vom Mittelpunkt einer Kugel mit r = 3 den Abstand 5. Was gilt?', zh: '某平面到半径 r = 3 的球的球心的距离为 5。下面哪个正确？', en: 'A plane is at distance 5 from the centre of a sphere with r = 3. What holds?' },
          options: [{ de: 'Ebene und Kugel haben keinen gemeinsamen Punkt.', zh: '平面与球没有公共点。', en: 'Plane and sphere have no common point.' }, { de: 'Sie schneiden sich in einem Kreis mit Radius 4.', zh: '它们相交成半径为 4 的圆。', en: 'They intersect in a circle of radius 4.' }, { de: 'Die Ebene berührt die Kugel.', zh: '平面与球相切。', en: 'The plane touches the sphere.' }],
          answer: 0,
          explain: { de: 'd = 5 > r = 3: Die Ebene verfehlt die Kugel. √(r² − d²) wäre die Wurzel aus einer negativen Zahl.', zh: 'd = 5 > r = 3：平面与球不相交。√(r² − d²) 会是负数的平方根。', en: 'd = 5 > r = 3: the plane misses the sphere. √(r² − d²) would be the root of a negative number.' }
        }
      ]
    }
  ]
});
