/* V-D16 · Eigenvektoren / 特征向量 / Eigenvectors */
Lab.lesson({
  id: 'V-D16',
  requires: [{ src: 'sims/lin3d.js', module: true }],
  sim: () => Sims.lin3d({ mode: 'eig', A: 'diag', v: [1, 1, 0] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'eig', A: 'diag', v: [1, 1, 0], locked: ['A', 'v'] },
      text: {
        de: 'Eine Matrix A dreht und streckt die meisten Vektoren: Hier zeigt A · v⃗ (orange) in eine andere Richtung als v⃗ (blau).\n\nEin Vektor v⃗ ≠ o⃗, dessen Bild **auf derselben Geraden** durch O bleibt, heißt [[eigenvektor|Eigenvektor]] von A:\n\nA · v⃗ = λ · v⃗\n\nDie Zahl λ ist der **Eigenwert**: Um diesen Faktor wird v⃗ gestreckt (bei negativem λ zusätzlich umgedreht).',
        zh: '矩阵 A 会把大多数向量既转动又伸缩：这里 A · v⃗（橙色）与 v⃗（蓝色）方向不同。\n\n若一个向量 v⃗ ≠ o⃗ 的像仍**在过 O 的同一条直线上**，就称它为 A 的[[eigenvektor|特征向量]]：\n\nA · v⃗ = λ · v⃗\n\n数 λ 叫做**特征值**：v⃗ 被伸缩 λ 倍（λ 为负时还要反向）。',
        en: 'A matrix A turns and stretches most vectors: here A · v⃗ (orange) points in a different direction from v⃗ (blue).\n\nA vector v⃗ ≠ o⃗ whose image stays **on the same line** through O is called an [[eigenvektor|eigenvector]] of A:\n\nA · v⃗ = λ · v⃗\n\nThe number λ is the **eigenvalue**: v⃗ is stretched by this factor (and also reversed if λ is negative).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'eig', A: 'diag', v: [1, 1, 0], reset: true, locked: ['A'] },
      text: {
        de: 'Diese Diagonalmatrix streckt die Achsenrichtungen um 2, 1 und 3. Finde einen Eigenvektor zum Eigenwert λ = 3.',
        zh: '这个对角矩阵把三个坐标轴方向分别伸长 2、1、3 倍。找出一个属于特征值 λ = 3 的特征向量。',
        en: 'This diagonal matrix stretches the axis directions by 2, 1 and 3. Find an eigenvector with eigenvalue λ = 3.'
      },
      goal: s => s.seen.some(x => /^e:diag:.*:3$/.test(x)),
      done: {
        de: 'Jeder Vektor (0 | 0 | c) mit c ≠ 0 ist ein Eigenvektor zu λ = 3. Eigenvektoren kommen nie allein: Mit v⃗ ist auch jedes Vielfache r · v⃗ (r ≠ 0) ein Eigenvektor zum selben λ.',
        zh: '每个 c ≠ 0 的向量 (0 | 0 | c) 都是属于 λ = 3 的特征向量。特征向量从不单独出现：若 v⃗ 是特征向量，那么它的每个倍数 r · v⃗（r ≠ 0）也都是属于同一 λ 的特征向量。',
        en: 'Every vector (0 | 0 | c) with c ≠ 0 is an eigenvector for λ = 3. Eigenvectors never come alone: with v⃗, every multiple r · v⃗ (r ≠ 0) is an eigenvector for the same λ.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'eig', A: 'sym', v: [1, 0, 0], reset: true, locked: ['A'] },
      text: {
        de: 'Bei dieser symmetrischen Matrix sind die Achsen in der x₁x₂-Ebene keine Eigenvektoren mehr: A · (1 | 0 | 0) = (2 | 1 | 0). Finde einen Eigenvektor zum Eigenwert λ = 3.',
        zh: '对这个对称矩阵来说，x₁x₂ 平面内的坐标轴不再是特征向量：A · (1 | 0 | 0) = (2 | 1 | 0)。找出一个属于特征值 λ = 3 的特征向量。',
        en: 'For this symmetric matrix the axes in the x₁x₂-plane are no longer eigenvectors: A · (1 | 0 | 0) = (2 | 1 | 0). Find an eigenvector with eigenvalue λ = 3.'
      },
      goal: s => s.seen.some(x => /^e:sym:.*:3$/.test(x)),
      done: {
        de: 'v⃗ = (1 | 1 | 0): A · v⃗ = (2 + 1 | 1 + 2 | 0) = (3 | 3 | 0) = 3 · v⃗. Die Eigenrichtung liegt hier diagonal zwischen den Achsen.',
        zh: 'v⃗ = (1 | 1 | 0)：A · v⃗ = (2 + 1 | 1 + 2 | 0) = (3 | 3 | 0) = 3 · v⃗。这里的特征方向位于两轴之间的对角线上。',
        en: 'v⃗ = (1 | 1 | 0): A · v⃗ = (2 + 1 | 1 + 2 | 0) = (3 | 3 | 0) = 3 · v⃗. Here the eigendirection lies diagonally between the axes.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'eig', A: 'sym', v: [1, 0, 0], hide: true, locked: ['A', 'v'] },
      text: {
        de: 'Ist v⃗ = (1 | −1 | 0) ein Eigenvektor dieser Matrix? Wenn ja, zu welchem Eigenwert?',
        zh: 'v⃗ = (1 | −1 | 0) 是这个矩阵的特征向量吗？如果是，特征值是多少？',
        en: 'Is v⃗ = (1 | −1 | 0) an eigenvector of this matrix? If so, for which eigenvalue?'
      },
      options: [
        { de: 'Ja, λ = 1', zh: '是，λ = 1', en: 'Yes, λ = 1' },
        { de: 'Ja, λ = 3', zh: '是，λ = 3', en: 'Yes, λ = 3' },
        { de: 'Nein', zh: '不是', en: 'No' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'eig', A: 'sym', v: [1, 0, 0], reset: true, locked: ['A'] },
      text: {
        de: 'Überprüfe: Stelle v⃗ = (1 | −1 | 0) ein.',
        zh: '检验一下：调到 v⃗ = (1 | −1 | 0)。',
        en: 'Check: set v⃗ = (1 | −1 | 0).'
      },
      goal: s => s.seen.includes('e:sym:1,-1,0:1'),
      done: {
        de: 'A · (1 | −1 | 0) = (2 − 1 | 1 − 2 | 0) = (1 | −1 | 0): v⃗ bleibt sogar unverändert, λ = 1. Die beiden Eigenrichtungen (1 | 1 | 0) und (1 | −1 | 0) stehen senkrecht aufeinander, das gilt für symmetrische Matrizen immer, wenn die Eigenwerte verschieden sind.',
        zh: 'A · (1 | −1 | 0) = (2 − 1 | 1 − 2 | 0) = (1 | −1 | 0)：v⃗ 甚至完全不变，λ = 1。两个特征方向 (1 | 1 | 0) 和 (1 | −1 | 0) 互相垂直；对于对称矩阵，只要特征值不同，这总是成立的。',
        en: 'A · (1 | −1 | 0) = (2 − 1 | 1 − 2 | 0) = (1 | −1 | 0): v⃗ even stays unchanged, λ = 1. The two eigendirections (1 | 1 | 0) and (1 | −1 | 0) are perpendicular; for symmetric matrices this always holds when the eigenvalues are different.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'eig', A: 'rot', v: [1, 0, 0], hide: true, locked: ['A', 'v'] },
      text: {
        de: 'Diese Matrix dreht den Raum um 90° um die x₃-Achse. Welche Vektoren sind Eigenvektoren?',
        zh: '这个矩阵把空间绕 x₃ 轴旋转 90°。哪些向量是特征向量？',
        en: 'This matrix rotates space by 90° about the x₃-axis. Which vectors are eigenvectors?'
      },
      options: [
        { de: 'Nur die Vektoren auf der x₃-Achse', zh: '只有 x₃ 轴上的向量', en: 'Only the vectors on the x₃-axis' },
        { de: 'Keine', zh: '没有', en: 'None' },
        { de: 'Alle Vektoren in der x₁x₂-Ebene', zh: 'x₁x₂ 平面内的所有向量', en: 'All vectors in the x₁x₂-plane' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'eig', A: 'rot', v: [1, 0, 0], reset: true, locked: ['A'] },
      text: {
        de: 'Überprüfe: Finde einen Eigenvektor der Drehung.',
        zh: '检验一下：找出这个旋转的一个特征向量。',
        en: 'Check: find an eigenvector of the rotation.'
      },
      goal: s => s.seen.some(x => /^e:rot:.*:1$/.test(x)),
      done: {
        de: 'Die Drehachse bleibt fest: A · (0 | 0 | c) = (0 | 0 | c), λ = 1. Jeder andere Vektor wird aus seiner Geraden herausgedreht. Bei einer Drehung im Raum um einen Winkel zwischen 0° und 180° ist die einzige Eigenrichtung die **Drehachse**.',
        zh: '旋转轴保持不动：A · (0 | 0 | c) = (0 | 0 | c)，λ = 1。其他所有向量都会被转离原来的直线。空间中旋转角在 0° 与 180° 之间时，唯一的特征方向就是**旋转轴**。',
        en: 'The axis of rotation stays fixed: A · (0 | 0 | c) = (0 | 0 | c), λ = 1. Every other vector is turned off its line. For a rotation in space by an angle between 0° and 180°, the only eigendirection is the **axis of rotation**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'v⃗ ist Eigenvektor von A zum Eigenwert 2. Was ist A · (3v⃗)?', zh: 'v⃗ 是 A 属于特征值 2 的特征向量。A · (3v⃗) 等于什么？', en: 'v⃗ is an eigenvector of A with eigenvalue 2. What is A · (3v⃗)?' },
          options: [{ de: '6v⃗', zh: '6v⃗', en: '6v⃗' }, { de: '2v⃗', zh: '2v⃗', en: '2v⃗' }, { de: '5v⃗', zh: '5v⃗', en: '5v⃗' }],
          answer: 0,
          explain: { de: 'A · (3v⃗) = 3 · A · v⃗ = 3 · 2v⃗ = 6v⃗.', zh: 'A · (3v⃗) = 3 · A · v⃗ = 3 · 2v⃗ = 6v⃗。', en: 'A · (3v⃗) = 3 · A · v⃗ = 3 · 2v⃗ = 6v⃗.' }
        },
        {
          q: { de: 'Warum ist der Nullvektor kein Eigenvektor?', zh: '为什么零向量不算特征向量？', en: 'Why is the zero vector not an eigenvector?' },
          options: [{ de: 'A · o⃗ = λ · o⃗ gilt für jedes λ; es legt keinen Eigenwert fest.', zh: 'A · o⃗ = λ · o⃗ 对任何 λ 都成立；它确定不了特征值。', en: 'A · o⃗ = λ · o⃗ holds for every λ; it fixes no eigenvalue.' }, { de: 'A · o⃗ ist nie definiert.', zh: 'A · o⃗ 没有定义。', en: 'A · o⃗ is never defined.' }, { de: 'Weil o⃗ keine Länge 1 hat.', zh: '因为 o⃗ 的长度不是 1。', en: 'Because o⃗ does not have length 1.' }],
          answer: 0,
          explain: { de: 'Deshalb verlangt die Definition v⃗ ≠ o⃗.', zh: '所以定义中要求 v⃗ ≠ o⃗。', en: 'That is why the definition requires v⃗ ≠ o⃗.' }
        },
        {
          q: { de: 'A spiegelt an der x₁x₂-Ebene. Welchen Eigenwert hat (0 | 0 | 1)?', zh: 'A 是关于 x₁x₂ 平面的镜像。(0 | 0 | 1) 的特征值是多少？', en: 'A reflects in the x₁x₂-plane. What eigenvalue does (0 | 0 | 1) have?' },
          options: [{ de: '−1', zh: '−1', en: '−1' }, { de: '1', zh: '1', en: '1' }, { de: '0', zh: '0', en: '0' }],
          answer: 0,
          explain: { de: 'Der Vektor wird umgedreht: A · v⃗ = −v⃗. Vektoren in der Spiegelebene haben dagegen λ = 1.', zh: '这个向量被反向：A · v⃗ = −v⃗。而镜面内的向量 λ = 1。', en: 'The vector is reversed: A · v⃗ = −v⃗. Vectors in the mirror plane, by contrast, have λ = 1.' }
        },
        {
          q: { de: 'A = Diagonalmatrix mit 2, 1, 3. Ist (1 | 1 | 0) ein Eigenvektor?', zh: 'A 是对角元为 2、1、3 的对角矩阵。(1 | 1 | 0) 是特征向量吗？', en: 'A = diagonal matrix with 2, 1, 3. Is (1 | 1 | 0) an eigenvector?' },
          options: [{ de: 'Nein, A · v⃗ = (2 | 1 | 0) ist nicht parallel zu v⃗.', zh: '不是，A · v⃗ = (2 | 1 | 0) 与 v⃗ 不平行。', en: 'No, A · v⃗ = (2 | 1 | 0) is not parallel to v⃗.' }, { de: 'Ja, mit λ = 1,5', zh: '是，λ = 1.5', en: 'Yes, with λ = 1.5' }, { de: 'Ja, mit λ = 3', zh: '是，λ = 3', en: 'Yes, with λ = 3' }],
          answer: 0,
          explain: { de: 'Verschiedene Streckfaktoren in x₁ und x₂ kippen die Richtung.', zh: 'x₁ 和 x₂ 方向的伸缩倍数不同，方向就被改变了。', en: 'Different stretch factors in x₁ and x₂ tilt the direction.' }
        }
      ]
    }
  ]
});
