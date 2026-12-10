/* V-D09 · Kreuzprodukt und Spatprodukt / 向量积与混合积 / Cross product and triple product */
Lab.lesson({
  id: 'V-D09',
  requires: [{ src: 'sims/geo3d.js', module: true }],
  sim: () => Sims.geo3d({ mode: 'cross', a: [2, 0, 0], b: [0, 2, 0] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'cross', a: [2, 0, 0], b: [0, 2, 0], spat: false, locked: ['a', 'b', 'spat', 'c'] },
      text: {
        de: 'Das [[kreuzprodukt]] zweier Vektoren ist wieder ein Vektor:\n\n<span class="formula">a⃗ × b⃗ = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)</span>\n\nEr hat drei besondere Eigenschaften:\n<ul><li>Er steht **senkrecht** auf a⃗ und auf b⃗.</li><li>Seine Länge ist der **Flächeninhalt** des Parallelogramms, das a⃗ und b⃗ aufspannen (gelb).</li><li>a⃗, b⃗ und a⃗ × b⃗ bilden ein **Rechtssystem** (Rechte-Hand-Regel: Daumen a⃗, Zeigefinger b⃗, Mittelfinger a⃗ × b⃗).</li></ul>\n\nBeispiel: (2 | 0 | 0) × (0 | 2 | 0) = (0 | 0 | 4). Das Quadrat hat die Fläche 4.',
        zh: '两个向量的[[kreuzprodukt]]仍是一个向量：\n\n<span class="formula">a⃗ × b⃗ = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)</span>\n\n它有三个特别的性质：\n<ul><li>它与 a⃗ 和 b⃗ 都**垂直**。</li><li>它的长度等于 a⃗ 和 b⃗ 所张成的平行四边形（黄色）的**面积**。</li><li>a⃗、b⃗ 和 a⃗ × b⃗ 构成**右手系**（右手定则：拇指 a⃗，食指 b⃗，中指 a⃗ × b⃗）。</li></ul>\n\n例子：(2 | 0 | 0) × (0 | 2 | 0) = (0 | 0 | 4)。这个正方形的面积是 4。',
        en: 'The [[kreuzprodukt]] of two vectors is again a vector:\n\n<span class="formula">a⃗ × b⃗ = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)</span>\n\nIt has three special properties:\n<ul><li>It is **perpendicular** to a⃗ and to b⃗.</li><li>Its length is the **area** of the parallelogram spanned by a⃗ and b⃗ (yellow).</li><li>a⃗, b⃗ and a⃗ × b⃗ form a **right-handed system** (right-hand rule: thumb a⃗, index finger b⃗, middle finger a⃗ × b⃗).</li></ul>\n\nExample: (2 | 0 | 0) × (0 | 2 | 0) = (0 | 0 | 4). The square has area 4.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'cross', a: [2, 0, 0], b: [0, 2, 0], spat: false, locked: ['a', 'b', 'spat', 'c'] },
      text: {
        de: 'Was ergibt b⃗ × a⃗, also das Kreuzprodukt in umgekehrter Reihenfolge?',
        zh: 'b⃗ × a⃗，即顺序反过来的向量积，等于什么？',
        en: 'What is b⃗ × a⃗, i.e. the cross product in reversed order?'
      },
      options: [
        { de: '(0 | 0 | −4)', zh: '(0 | 0 | −4)', en: '(0 | 0 | −4)' },
        { de: '(0 | 0 | 4)', zh: '(0 | 0 | 4)', en: '(0 | 0 | 4)' },
        { de: '(0 | 0 | 0)', zh: '(0 | 0 | 0)', en: '(0 | 0 | 0)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'cross', a: [2, 0, 0], b: [0, 2, 0], spat: false, reset: true, locked: ['spat', 'c'] },
      text: {
        de: 'Vertausche die Vektoren: Stelle a⃗ = (0 | 2 | 0) und b⃗ = (2 | 0 | 0) ein.',
        zh: '交换两个向量：调成 a⃗ = (0 | 2 | 0)，b⃗ = (2 | 0 | 0)。',
        en: 'Swap the vectors: set a⃗ = (0 | 2 | 0) and b⃗ = (2 | 0 | 0).'
      },
      goal: s => s.seen.includes('x:0,2,0|2,0,0'),
      done: {
        de: 'Jetzt zeigt das Kreuzprodukt nach unten: b⃗ × a⃗ = −(a⃗ × b⃗). Das Kreuzprodukt ist **nicht kommutativ**, die Reihenfolge legt die Richtung fest (Rechte-Hand-Regel).',
        zh: '现在向量积指向下方：b⃗ × a⃗ = −(a⃗ × b⃗)。向量积**不满足交换律**，顺序决定了方向（右手定则）。',
        en: 'Now the cross product points downwards: b⃗ × a⃗ = −(a⃗ × b⃗). The cross product is **not commutative**; the order fixes the direction (right-hand rule).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'cross', a: [3, 0, 0], b: [1, 2, 0], spat: false, hide: true, locked: ['a', 'b', 'spat', 'c'] },
      text: {
        de: 'Jetzt ist a⃗ = (3 | 0 | 0) und b⃗ = (1 | 2 | 0). Man verändert nur b₁, sodass die Spitze von b⃗ parallel zu a⃗ wandert. Was passiert mit der Fläche des Parallelogramms?',
        zh: '现在 a⃗ = (3 | 0 | 0)，b⃗ = (1 | 2 | 0)。只改变 b₁，使 b⃗ 的箭头尖平行于 a⃗ 移动。平行四边形的面积会怎样？',
        en: 'Now a⃗ = (3 | 0 | 0) and b⃗ = (1 | 2 | 0). Only b₁ is changed, so that the tip of b⃗ moves parallel to a⃗. What happens to the area of the parallelogram?'
      },
      options: [
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie wird größer, je größer b₁ ist.', zh: 'b₁ 越大，面积越大。', en: 'It gets larger the larger b₁ is.' },
        { de: 'Sie wird kleiner, je größer b₁ ist.', zh: 'b₁ 越大，面积越小。', en: 'It gets smaller the larger b₁ is.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'cross', a: [3, 0, 0], b: [1, 2, 0], spat: false, reset: true, locked: ['a', 'spat', 'c'] },
      text: {
        de: 'Probiere mindestens zwei weitere Werte für b₁ aus (b₂ = 2 und b₃ = 0 bleiben).',
        zh: '至少再试两个 b₁ 的值（保持 b₂ = 2，b₃ = 0）。',
        en: 'Try at least two more values for b₁ (keep b₂ = 2 and b₃ = 0).'
      },
      goal: s => s.seen.filter(x => /^x:3,0,0\|-?\d+,2,0$/.test(x)).length >= 3,
      done: {
        de: 'a⃗ × b⃗ = (0 | 0 | 6) für jedes b₁: Die Fläche bleibt 6 = Grundseite 3 · Höhe 2. Das Parallelogramm wird nur **geschert**. Die Formel liefert also genau „Grundseite mal Höhe“, auch wenn die Vektoren schief im Raum liegen.',
        zh: '对任何 b₁ 都有 a⃗ × b⃗ = (0 | 0 | 6)：面积始终是 6 = 底 3 × 高 2。平行四边形只是被**错切**了。所以公式算出的正是“底乘高”，即使向量在空间中斜着放也一样。',
        en: 'a⃗ × b⃗ = (0 | 0 | 6) for every b₁: the area stays 6 = base 3 · height 2. The parallelogram is only **sheared**. So the formula gives exactly "base times height", even when the vectors lie at a slant in space.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'cross', a: [3, 0, 0], b: [0, 2, 0], c: [1, 1, 2], spat: true, locked: ['a', 'b', 'c', 'spat'] },
      text: {
        de: 'Drei Vektoren a⃗, b⃗, c⃗ spannen einen [[spat]] auf (ein schiefes Prisma mit Parallelogrammen als Seitenflächen). Sein Volumen ist Grundfläche mal Höhe. Die Grundfläche ist |a⃗ × b⃗|, und die Höhe ist der Anteil von c⃗ in Richtung von a⃗ × b⃗. Zusammen ergibt das das **Spatprodukt**:\n\n<span class="formula">V = |(a⃗ × b⃗) · c⃗|</span>\n\nHier: (3 | 0 | 0) × (0 | 2 | 0) = (0 | 0 | 6), und (0 | 0 | 6) · (1 | 1 | 2) = 12.',
        zh: '三个向量 a⃗、b⃗、c⃗ 张成一个[[spat]]（侧面都是平行四边形的斜棱柱）。它的体积等于底面积乘高。底面积是 |a⃗ × b⃗|，高是 c⃗ 在 a⃗ × b⃗ 方向上的分量。合起来就是**混合积**：\n\n<span class="formula">V = |(a⃗ × b⃗) · c⃗|</span>\n\n这里：(3 | 0 | 0) × (0 | 2 | 0) = (0 | 0 | 6)，(0 | 0 | 6) · (1 | 1 | 2) = 12。',
        en: 'Three vectors a⃗, b⃗, c⃗ span a [[spat]] (a slanted prism whose faces are parallelograms). Its volume is base area times height. The base area is |a⃗ × b⃗|, and the height is the part of c⃗ in the direction of a⃗ × b⃗. Together this gives the **scalar triple product**:\n\n<span class="formula">V = |(a⃗ × b⃗) · c⃗|</span>\n\nHere: (3 | 0 | 0) × (0 | 2 | 0) = (0 | 0 | 6), and (0 | 0 | 6) · (1 | 1 | 2) = 12.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'cross', a: [3, 0, 0], b: [0, 2, 0], c: [1, 1, 1], spat: true, reset: true, locked: ['a', 'b', 'spat'] },
      text: {
        de: 'Verändere c⃗ so, dass der Spat das Volumen 18 hat.',
        zh: '改变 c⃗，使平行六面体的体积为 18。',
        en: 'Change c⃗ so that the parallelepiped has volume 18.'
      },
      goal: s => s.seen.includes('V:18'),
      done: {
        de: 'Nur c₃ zählt: V = |6 · c₃|, also c₃ = 3 (oder −3). c₁ und c₂ verschieben den Deckel nur seitlich, die Höhe bleibt gleich. Das ist das Prinzip von Cavalieri im Raum.',
        zh: '只有 c₃ 起作用：V = |6 · c₃|，所以 c₃ = 3（或 −3）。c₁ 和 c₂ 只是把顶面侧向平移，高不变。这就是空间中的祖暅原理（卡瓦列里原理）。',
        en: 'Only c₃ counts: V = |6 · c₃|, so c₃ = 3 (or −3). c₁ and c₂ only shift the lid sideways; the height stays the same. This is Cavalieri\'s principle in space.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'cross', a: [3, 0, 0], b: [0, 2, 0], c: [1, 1, 1], spat: true, hide: true, locked: ['a', 'b', 'c', 'spat'] },
      text: {
        de: 'Welches Volumen hat der Spat für c⃗ = (2 | 3 | 0)?',
        zh: 'c⃗ = (2 | 3 | 0) 时，平行六面体的体积是多少？',
        en: 'What volume does the parallelepiped have for c⃗ = (2 | 3 | 0)?'
      },
      options: [
        { de: '0', zh: '0', en: '0' },
        { de: '30', zh: '30', en: '30' },
        { de: '12', zh: '12', en: '12' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'cross', a: [3, 0, 0], b: [0, 2, 0], c: [2, 3, 1], spat: true, reset: true, locked: ['a', 'b', 'spat'] },
      text: {
        de: 'Überprüfe es: Mache den Spat ganz flach (Volumen 0).',
        zh: '检验一下：把平行六面体压扁（体积为 0）。',
        en: 'Check it: make the parallelepiped completely flat (volume 0).'
      },
      goal: s => s.seen.includes('V:0'),
      done: {
        de: 'Liegt c⃗ in der Ebene von a⃗ und b⃗, ist der Spat flach und (a⃗ × b⃗) · c⃗ = 0. Umgekehrt zeigt ein Spatprodukt 0, dass drei Vektoren in einer Ebene liegen (**komplanar**, linear abhängig) sind.',
        zh: '如果 c⃗ 在 a⃗ 和 b⃗ 所在的平面内，平行六面体就是扁的，(a⃗ × b⃗) · c⃗ = 0。反过来，混合积为 0 说明三个向量在同一平面内（**共面**，线性相关）。',
        en: 'If c⃗ lies in the plane of a⃗ and b⃗, the parallelepiped is flat and (a⃗ × b⃗) · c⃗ = 0. Conversely, a triple product of 0 shows that three vectors lie in one plane (**coplanar**, linearly dependent).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Berechne (1 | 2 | 0) × (0 | 1 | 3).', zh: '计算 (1 | 2 | 0) × (0 | 1 | 3)。', en: 'Compute (1 | 2 | 0) × (0 | 1 | 3).' },
          options: [{ de: '(6 | −3 | 1)', zh: '(6 | −3 | 1)', en: '(6 | −3 | 1)' }, { de: '(6 | 3 | 1)', zh: '(6 | 3 | 1)', en: '(6 | 3 | 1)' }, { de: '(0 | 2 | 0)', zh: '(0 | 2 | 0)', en: '(0 | 2 | 0)' }],
          answer: 0,
          explain: { de: '(2 · 3 − 0 · 1 | 0 · 0 − 1 · 3 | 1 · 1 − 2 · 0) = (6 | −3 | 1). Probe: (6 | −3 | 1) · (1 | 2 | 0) = 0 und (6 | −3 | 1) · (0 | 1 | 3) = 0.', zh: '(2 × 3 − 0 × 1 | 0 × 0 − 1 × 3 | 1 × 1 − 2 × 0) = (6 | −3 | 1)。验证：(6 | −3 | 1) · (1 | 2 | 0) = 0，(6 | −3 | 1) · (0 | 1 | 3) = 0。', en: '(2 · 3 − 0 · 1 | 0 · 0 − 1 · 3 | 1 · 1 − 2 · 0) = (6 | −3 | 1). Check: (6 | −3 | 1) · (1 | 2 | 0) = 0 and (6 | −3 | 1) · (0 | 1 | 3) = 0.' }
        },
        {
          q: { de: 'Welchen Flächeninhalt hat das Dreieck ABC mit AB⃗ = (2 | 0 | 0) und AC⃗ = (0 | 3 | 0)?', zh: '三角形 ABC 中 AB⃗ = (2 | 0 | 0)，AC⃗ = (0 | 3 | 0)。它的面积是多少？', en: 'What is the area of triangle ABC with AB⃗ = (2 | 0 | 0) and AC⃗ = (0 | 3 | 0)?' },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }, { de: '5', zh: '5', en: '5' }],
          answer: 0,
          explain: { de: '|AB⃗ × AC⃗| = |(0 | 0 | 6)| = 6 ist die Parallelogrammfläche. Das Dreieck ist die Hälfte: 3.', zh: '|AB⃗ × AC⃗| = |(0 | 0 | 6)| = 6 是平行四边形的面积。三角形是它的一半：3。', en: '|AB⃗ × AC⃗| = |(0 | 0 | 6)| = 6 is the parallelogram area. The triangle is half of it: 3.' }
        },
        {
          q: { de: 'Was ergibt (1 | 2 | 3) × (2 | 4 | 6)?', zh: '(1 | 2 | 3) × (2 | 4 | 6) 等于什么？', en: 'What is (1 | 2 | 3) × (2 | 4 | 6)?' },
          options: [{ de: 'Den Nullvektor, weil die Vektoren parallel sind', zh: '零向量，因为两个向量平行', en: 'The zero vector, because the vectors are parallel' }, { de: '(2 | 8 | 18)', zh: '(2 | 8 | 18)', en: '(2 | 8 | 18)' }, { de: '28', zh: '28', en: '28' }],
          answer: 0,
          explain: { de: '(2 | 4 | 6) = 2 · (1 | 2 | 3). Parallele Vektoren spannen kein Parallelogramm auf, die Fläche ist 0. Rechnung: (12 − 12 | 6 − 6 | 4 − 4) = (0 | 0 | 0).', zh: '(2 | 4 | 6) = 2 × (1 | 2 | 3)。平行的向量张不成平行四边形，面积为 0。计算：(12 − 12 | 6 − 6 | 4 − 4) = (0 | 0 | 0)。', en: '(2 | 4 | 6) = 2 · (1 | 2 | 3). Parallel vectors span no parallelogram, the area is 0. Calculation: (12 − 12 | 6 − 6 | 4 − 4) = (0 | 0 | 0).' }
        },
        {
          q: { de: 'Ein Spat wird von (1 | 0 | 0), (0 | 1 | 0) und (2 | 3 | 5) aufgespannt. Wie groß ist sein Volumen?', zh: '一个平行六面体由 (1 | 0 | 0)、(0 | 1 | 0) 和 (2 | 3 | 5) 张成。它的体积是多少？', en: 'A parallelepiped is spanned by (1 | 0 | 0), (0 | 1 | 0) and (2 | 3 | 5). What is its volume?' },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '30', zh: '30', en: '30' }, { de: '10', zh: '10', en: '10' }],
          answer: 0,
          explain: { de: '(1 | 0 | 0) × (0 | 1 | 0) = (0 | 0 | 1); (0 | 0 | 1) · (2 | 3 | 5) = 5. Grundfläche 1, Höhe 5.', zh: '(1 | 0 | 0) × (0 | 1 | 0) = (0 | 0 | 1)；(0 | 0 | 1) · (2 | 3 | 5) = 5。底面积 1，高 5。', en: '(1 | 0 | 0) × (0 | 1 | 0) = (0 | 0 | 1); (0 | 0 | 1) · (2 | 3 | 5) = 5. Base area 1, height 5.' }
        }
      ]
    }
  ]
});
