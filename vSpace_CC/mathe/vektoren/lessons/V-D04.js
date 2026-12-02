/* V-D04 · Skalarprodukt und Winkel / 数量积与夹角 / Dot product and angles */
Lab.lesson({
  id: 'V-D04',
  requires: ['sims/space.js', { src: 'sims/space3d.js', module: true }],
  sim: () => Sims.space3d({ mode: 'dot', a: [2, 1, 2], b: [1, 0, 0] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'dot', a: [2, 1, 2], b: [1, 0, 0], reset: true, locked: ['b'] },
      text: {
        de: 'Zwei Vektoren a⃗ (rot) und b⃗ (blau) gehen vom Ursprung aus und schließen den Winkel φ ein. Das [[skalarprodukt]] multipliziert die Koordinaten paarweise und addiert:\n\n<span class="formula">a⃗ · b⃗ = a₁b₁ + a₂b₂ + a₃b₃</span>\n\nDas Ergebnis ist eine Zahl, kein Vektor. Und es hängt mit dem Winkel zusammen:\n\n<span class="formula">a⃗ · b⃗ = |a⃗| · |b⃗| · cos φ</span>',
        zh: '两个向量 a⃗（红）和 b⃗（蓝）从原点出发，夹角为 φ。[[skalarprodukt]]是把对应坐标两两相乘再相加：\n\n<span class="formula">a⃗ · b⃗ = a₁b₁ + a₂b₂ + a₃b₃</span>\n\n结果是一个数，而不是向量。它和夹角有关：\n\n<span class="formula">a⃗ · b⃗ = |a⃗| · |b⃗| · cos φ</span>',
        en: 'Two vectors a⃗ (red) and b⃗ (blue) start at the origin and enclose the angle φ. The [[skalarprodukt]] multiplies the coordinates in pairs and adds them:\n\n<span class="formula">a⃗ · b⃗ = a₁b₁ + a₂b₂ + a₃b₃</span>\n\nThe result is a number, not a vector. And it is linked to the angle:\n\n<span class="formula">a⃗ · b⃗ = |a⃗| · |b⃗| · cos φ</span>'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Hier ist a⃗ = (2 | 1 | 2). Stelle b⃗ mit den Reglern so ein, dass a⃗ · b⃗ = 0 ist (b⃗ darf nicht der Nullvektor sein). Was siehst du am Winkel?',
        zh: '这里 a⃗ = (2 | 1 | 2)。用调节器设定 b⃗，使 a⃗ · b⃗ = 0（b⃗ 不能是零向量）。夹角是多少？',
        en: 'Here a⃗ = (2 | 1 | 2). Use the controls to set b⃗ so that a⃗ · b⃗ = 0 (b⃗ must not be the zero vector). What do you see at the angle?'
      },
      goal: s => s.res.lb > 0 && Math.abs(s.res.p) < 1e-9,
      done: {
        de: 'Der Winkel ist 90°: cos 90° = 0. Zum Beispiel b⃗ = (1 | 0 | −1): 2 · 1 + 1 · 0 + 2 · (−1) = 0. Merke: **a⃗ · b⃗ = 0 genau dann, wenn a⃗ und b⃗ [[orthogonal]] (senkrecht) sind** – für Vektoren, die nicht 0⃗ sind.',
        zh: '夹角是 90°：cos 90° = 0。例如 b⃗ = (1 | 0 | −1)：2 × 1 + 1 × 0 + 2 × (−1) = 0。记住：**对于非零向量，a⃗ · b⃗ = 0 当且仅当 a⃗ 和 b⃗ [[orthogonal]]。**',
        en: 'The angle is 90°: cos 90° = 0. For example b⃗ = (1 | 0 | −1): 2 · 1 + 1 · 0 + 2 · (−1) = 0. Remember: **a⃗ · b⃗ = 0 exactly when a⃗ and b⃗ are [[orthogonal]] (perpendicular)** – for vectors that are not 0⃗.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['b'] },
      text: {
        de: 'Das Skalarprodukt zweier Vektoren ist **negativ**. Was gilt dann für den Winkel φ zwischen ihnen?',
        zh: '两个向量的数量积是**负数**。它们之间的夹角 φ 怎样？',
        en: 'The dot product of two vectors is **negative**. What is true for the angle φ between them?'
      },
      options: [
        { de: 'φ ist kleiner als 90°.', zh: 'φ 小于 90°。', en: 'φ is less than 90°.' },
        { de: 'φ ist genau 90°.', zh: 'φ 正好是 90°。', en: 'φ is exactly 90°.' },
        { de: 'φ ist größer als 90° (stumpf).', zh: 'φ 大于 90°（钝角）。', en: 'φ is greater than 90° (obtuse).' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Prüfe es: Stelle b⃗ so ein, dass das Skalarprodukt negativ wird, und lies den Winkel ab.',
        zh: '检验一下：调节 b⃗，使数量积变成负数，读出夹角。',
        en: 'Check it: set b⃗ so that the dot product becomes negative and read off the angle.'
      },
      goal: s => s.res.p < 0,
      done: {
        de: 'Für Winkel über 90° ist cos φ negativ, also auch a⃗ · b⃗. Das Vorzeichen des Skalarprodukts verrät sofort: positiv → spitzer Winkel, 0 → rechter Winkel, negativ → stumpfer Winkel.',
        zh: '角度大于 90° 时 cos φ 为负，所以 a⃗ · b⃗ 也为负。数量积的符号马上告诉你：正 → 锐角，0 → 直角，负 → 钝角。',
        en: 'For angles above 90°, cos φ is negative, and so is a⃗ · b⃗. The sign of the dot product tells you at once: positive → acute angle, 0 → right angle, negative → obtuse angle.'
      }
    },
    {
      type: 'explain',
      sim: { b: [2, 2, 1], locked: [] },
      text: {
        de: 'Winkel ausrechnen, Beispiel b⃗ = (2 | 2 | 1):\n\n<span class="formula">a⃗ · b⃗ = 4 + 2 + 2 = 8, |a⃗| = √9 = 3, |b⃗| = √9 = 3</span>\n<span class="formula">cos φ = 8 / (3 · 3) = 8/9 → φ ≈ 27,3°</span>\n\nEine wichtige Anwendung: Ein [[normalenvektor]] steht senkrecht auf einer Ebene. Für E aus V-D03 mit u⃗ = (2 | 0 | −1) und v⃗ = (0 | 2 | −1) ist n⃗ = (1 | 1 | 2) so ein Vektor: n⃗ · u⃗ = 2 + 0 − 2 = 0 und n⃗ · v⃗ = 0 + 2 − 2 = 0. Seine Koordinaten sind genau die Zahlen vor x₁, x₂, x₃ in der Koordinatenform x₁ + x₂ + 2x₃ = 4.',
        zh: '计算夹角，例如 b⃗ = (2 | 2 | 1)：\n\n<span class="formula">a⃗ · b⃗ = 4 + 2 + 2 = 8，|a⃗| = √9 = 3，|b⃗| = √9 = 3</span>\n<span class="formula">cos φ = 8 / (3 × 3) = 8/9 → φ ≈ 27.3°</span>\n\n一个重要的应用：[[normalenvektor]]垂直于平面。对于 V-D03 中的平面 E（u⃗ = (2 | 0 | −1)，v⃗ = (0 | 2 | −1)），n⃗ = (1 | 1 | 2) 就是这样的向量：n⃗ · u⃗ = 2 + 0 − 2 = 0，n⃗ · v⃗ = 0 + 2 − 2 = 0。它的坐标正好是坐标方程 x₁ + x₂ + 2x₃ = 4 中 x₁、x₂、x₃ 前面的系数。',
        en: 'Working out an angle, example b⃗ = (2 | 2 | 1):\n\n<span class="formula">a⃗ · b⃗ = 4 + 2 + 2 = 8, |a⃗| = √9 = 3, |b⃗| = √9 = 3</span>\n<span class="formula">cos φ = 8 / (3 · 3) = 8/9 → φ ≈ 27.3°</span>\n\nAn important use: a [[normalenvektor]] is perpendicular to a plane. For E from V-D03 with u⃗ = (2 | 0 | −1) and v⃗ = (0 | 2 | −1), n⃗ = (1 | 1 | 2) is such a vector: n⃗ · u⃗ = 2 + 0 − 2 = 0 and n⃗ · v⃗ = 0 + 2 − 2 = 0. Its coordinates are exactly the numbers in front of x₁, x₂, x₃ in the coordinate form x₁ + x₂ + 2x₃ = 4.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welchen Winkel schließen (1 | 0 | 0) und (1 | 1 | 0) ein?', zh: '(1 | 0 | 0) 和 (1 | 1 | 0) 的夹角是多少？', en: 'What angle do (1 | 0 | 0) and (1 | 1 | 0) enclose?' },
          options: [{ de: '30°', zh: '30°', en: '30°' }, { de: '45°', zh: '45°', en: '45°' }, { de: '60°', zh: '60°', en: '60°' }],
          answer: 1,
          explain: { de: 'cos φ = 1 / (1 · √2) ≈ 0,707 → φ = 45°.', zh: 'cos φ = 1 / (1 × √2) ≈ 0.707 → φ = 45°。', en: 'cos φ = 1 / (1 · √2) ≈ 0.707 → φ = 45°.' }
        },
        {
          q: { de: 'Wie liegen (1 | 2 | 3) und (3 | 0 | −1) zueinander?', zh: '(1 | 2 | 3) 和 (3 | 0 | −1) 的位置关系是怎样的？', en: 'How are (1 | 2 | 3) and (3 | 0 | −1) related?' },
          options: [{ de: 'parallel', zh: '平行', en: 'parallel' }, { de: 'Sie schließen einen spitzen Winkel ein.', zh: '夹角是锐角。', en: 'They enclose an acute angle.' }, { de: 'orthogonal', zh: '垂直', en: 'orthogonal' }],
          answer: 2,
          explain: { de: 'Skalarprodukt: 1 · 3 + 2 · 0 + 3 · (−1) = 3 + 0 − 3 = 0. Ist das Skalarprodukt 0, stehen die Vektoren senkrecht aufeinander.', zh: '数量积：1 × 3 + 2 × 0 + 3 × (−1) = 3 + 0 − 3 = 0。数量积为 0，两个向量互相垂直。', en: 'Dot product: 1 · 3 + 2 · 0 + 3 · (−1) = 3 + 0 − 3 = 0. A dot product of 0 means the vectors are perpendicular.' }
        },
        {
          q: { de: 'Welcher Vektor steht senkrecht auf a⃗ = (2 | 1 | 2)?', zh: '哪个向量垂直于 a⃗ = (2 | 1 | 2)？', en: 'Which vector is perpendicular to a⃗ = (2 | 1 | 2)?' },
          options: [{ de: '(1 | 2 | −2)', zh: '(1 | 2 | −2)', en: '(1 | 2 | −2)' }, { de: '(1 | 1 | 1)', zh: '(1 | 1 | 1)', en: '(1 | 1 | 1)' }, { de: '(2 | −1 | 0)', zh: '(2 | −1 | 0)', en: '(2 | −1 | 0)' }],
          answer: 0,
          explain: { de: 'a⃗ · (1 | 2 | −2) = 2 · 1 + 1 · 2 + 2 · (−2) = 0, also senkrecht. Mit den anderen beiden Vektoren ergibt das Skalarprodukt 5 bzw. 3.', zh: 'a⃗ · (1 | 2 | −2) = 2 × 1 + 1 × 2 + 2 × (−2) = 0，所以互相垂直。另外两个向量与 a⃗ 的数量积分别是 5 和 3。', en: 'a⃗ · (1 | 2 | −2) = 2 · 1 + 1 · 2 + 2 · (−2) = 0, so they are perpendicular. With the other two vectors the dot product is 5 and 3.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { b: [1, 0, -1], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[skalarprodukt]]: a⃗ · b⃗ = a₁b₁ + a₂b₂ + a₃b₃ = |a⃗| · |b⃗| · cos φ.</li><li>Winkel: cos φ = a⃗ · b⃗ / (|a⃗| · |b⃗|).</li><li>a⃗ · b⃗ = 0 ⇔ [[orthogonal]] (für a⃗, b⃗ ≠ 0⃗); positiv → spitz, negativ → stumpf.</li><li>Ein [[normalenvektor]] einer Ebene ist orthogonal zu beiden Richtungsvektoren; seine Koordinaten stehen in der Koordinatenform.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[skalarprodukt]]：a⃗ · b⃗ = a₁b₁ + a₂b₂ + a₃b₃ = |a⃗| · |b⃗| · cos φ。</li><li>夹角：cos φ = a⃗ · b⃗ / (|a⃗| · |b⃗|)。</li><li>a⃗ · b⃗ = 0 ⇔ [[orthogonal]]（a⃗、b⃗ ≠ 0⃗）；正 → 锐角，负 → 钝角。</li><li>平面的[[normalenvektor]]与两个方向向量都垂直；它的坐标就是坐标方程中的系数。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[skalarprodukt]]: a⃗ · b⃗ = a₁b₁ + a₂b₂ + a₃b₃ = |a⃗| · |b⃗| · cos φ.</li><li>Angle: cos φ = a⃗ · b⃗ / (|a⃗| · |b⃗|).</li><li>a⃗ · b⃗ = 0 ⇔ [[orthogonal]] (for a⃗, b⃗ ≠ 0⃗); positive → acute, negative → obtuse.</li><li>A [[normalenvektor]] of a plane is orthogonal to both direction vectors; its coordinates appear in the coordinate form.</li></ul>'
      }
    }
  ]
});
