/* V-D15 · Die Determinante als Volumen / 行列式与体积 / The determinant as volume */
Lab.lesson({
  id: 'V-D15',
  requires: [{ src: 'sims/lin3d.js', module: true }],
  sim: () => Sims.lin3d({ mode: 'det', pre: 'stretch', k: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'det', pre: 'stretch', k: 1, locked: ['pre', 'k'] },
      text: {
        de: 'Eine 3×3-[[matrix|Matrix]] M bildet jeden Vektor x⃗ auf M · x⃗ ab. Die drei **Spalten** m⃗₁, m⃗₂, m⃗₃ von M sind genau die Bilder der Einheitsvektoren e⃗₁, e⃗₂, e⃗₃.\n\nDer graue Einheitswürfel (Volumen 1) wird deshalb auf den lila Spat abgebildet, den die Spalten aufspannen. Hier streckt M um 2 in x₁-Richtung und um 1,5 in x₃-Richtung: Das Volumen wird 2 · 1 · 1,5 = 3.',
        zh: '3×3 [[matrix|矩阵]] M 把每个向量 x⃗ 映射为 M · x⃗。M 的三个**列** m⃗₁、m⃗₂、m⃗₃ 正好是单位向量 e⃗₁、e⃗₂、e⃗₃ 的像。\n\n因此灰色的单位立方体（体积 1）被映射成由这三列张成的紫色平行六面体。这里 M 在 x₁ 方向伸长 2 倍，在 x₃ 方向伸长 1.5 倍：体积变为 2 × 1 × 1.5 = 3。',
        en: 'A 3×3 [[matrix|matrix]] M maps every vector x⃗ to M · x⃗. The three **columns** m⃗₁, m⃗₂, m⃗₃ of M are exactly the images of the unit vectors e⃗₁, e⃗₂, e⃗₃.\n\nThe grey unit cube (volume 1) is therefore mapped to the purple parallelepiped spanned by the columns. Here M stretches by 2 in the x₁-direction and by 1.5 in the x₃-direction: the volume becomes 2 · 1 · 1.5 = 3.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'det', pre: 'shear', k: 1, locked: ['pre', 'k'] },
      text: {
        de: 'Die [[determinante|Determinante]] det M gibt an, mit welchem Faktor M Volumina verändert. Man kann sie als Spatprodukt der Spalten berechnen:\n\ndet M = (m⃗₁ × m⃗₂) · m⃗₃\n\nDiese **Scherung** schiebt den Würfel schief, ohne seine Grundfläche oder Höhe zu ändern: det M = 1, das Volumen bleibt 1.',
        zh: '[[determinante|行列式]] det M 表示 M 把体积放大或缩小的倍数。它可以用各列的混合积来计算：\n\ndet M = (m⃗₁ × m⃗₂) · m⃗₃\n\n这个**剪切变换**把立方体推斜，但底面积和高都不变：det M = 1，体积仍为 1。',
        en: 'The [[determinante|determinant]] det M tells by what factor M changes volumes. It can be computed as the scalar triple product of the columns:\n\ndet M = (m⃗₁ × m⃗₂) · m⃗₃\n\nThis **shear** pushes the cube askew without changing its base area or height: det M = 1, the volume stays 1.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'det', pre: 'gen', k: 1, reset: true, locked: ['pre'] },
      text: {
        de: 'Verändere den Faktor k, mit dem die dritte Spalte multipliziert wird. Probiere mindestens drei Werte von k aus.',
        zh: '改变第三列所乘的系数 k。至少试三个不同的 k 值。',
        en: 'Change the factor k by which the third column is multiplied. Try at least three values of k.'
      },
      goal: s => s.seen.filter(x => x.startsWith('D:gen:')).length >= 3,
      done: {
        de: 'Bei k = 1 ist det M = 5. Verdoppelt man eine Spalte, verdoppelt sich auch die Determinante (k = 2: det M = 10). Die Determinante ist in jeder Spalte **linear**.',
        zh: 'k = 1 时 det M = 5。把某一列加倍，行列式也加倍（k = 2：det M = 10）。行列式对每一列都是**线性**的。',
        en: 'At k = 1, det M = 5. Doubling a column also doubles the determinant (k = 2: det M = 10). The determinant is **linear** in each column.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'det', pre: 'gen', k: 1, hide: true, locked: ['pre', 'k'] },
      text: {
        de: 'Was passiert mit dem Bild des Würfels, wenn k = 0 ist, die dritte Spalte also der Nullvektor?',
        zh: '当 k = 0，即第三列为零向量时，立方体的像会怎样？',
        en: 'What happens to the image of the cube if k = 0, i.e. the third column is the zero vector?'
      },
      options: [
        { de: 'Es wird flach, Volumen 0: det M = 0.', zh: '它变扁平，体积为 0：det M = 0。', en: 'It becomes flat, volume 0: det M = 0.' },
        { de: 'Es bleibt ein Spat mit Volumen 5.', zh: '仍是体积为 5 的平行六面体。', en: 'It stays a parallelepiped with volume 5.' },
        { de: 'Es wird zum Einheitswürfel.', zh: '变回单位立方体。', en: 'It turns into the unit cube.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'det', pre: 'gen', k: 1, reset: true, locked: ['pre'] },
      text: {
        de: 'Überprüfe: Stelle k = 0 ein.',
        zh: '检验一下：调到 k = 0。',
        en: 'Check: set k = 0.'
      },
      goal: s => s.seen.includes('D:gen:0:0'),
      done: {
        de: 'Der ganze Raum wird in eine Ebene gequetscht. Dann ist M **nicht umkehrbar**: Verschiedene Punkte landen auf demselben Bildpunkt, und M · x⃗ = b⃗ hat nicht für jedes b⃗ genau eine Lösung. Allgemein gilt: det M ≠ 0 ⇔ das System M · x⃗ = b⃗ hat für jedes b⃗ genau eine Lösung.',
        zh: '整个空间被压进一个平面。这时 M **不可逆**：不同的点落到同一个像点上，M · x⃗ = b⃗ 并非对每个 b⃗ 都恰有一个解。一般地：det M ≠ 0 ⇔ 方程组 M · x⃗ = b⃗ 对每个 b⃗ 都恰有一个解。',
        en: 'All of space is squeezed into a plane. Then M is **not invertible**: different points land on the same image point, and M · x⃗ = b⃗ does not have exactly one solution for every b⃗. In general: det M ≠ 0 ⇔ the system M · x⃗ = b⃗ has exactly one solution for every b⃗.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'det', pre: 'mirror', k: 1, hide: true, locked: ['pre', 'k'] },
      text: {
        de: 'Diese Matrix spiegelt an der x₁x₂-Ebene: x₃ wird zu −x₃. Welchen Wert hat det M?',
        zh: '这个矩阵关于 x₁x₂ 平面作镜像：x₃ 变为 −x₃。det M 等于多少？',
        en: 'This matrix reflects in the x₁x₂-plane: x₃ becomes −x₃. What is det M?'
      },
      options: [
        { de: '−1', zh: '−1', en: '−1' },
        { de: '1', zh: '1', en: '1' },
        { de: '0', zh: '0', en: '0' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'det', pre: 'stretch', k: 1, reset: true },
      text: {
        de: 'Überprüfe: Wähle die Spiegelung (mit k = 1).',
        zh: '检验一下：选择镜像矩阵（k = 1）。',
        en: 'Check: choose the reflection (with k = 1).'
      },
      goal: s => s.seen.includes('D:mirror:1:-1'),
      done: {
        de: 'Das Volumen bleibt 1, aber das Vorzeichen ist negativ: Aus einem Rechtssystem e⃗₁, e⃗₂, e⃗₃ wird ein Linkssystem. Der Betrag |det M| ist der Volumenfaktor, das Vorzeichen zeigt die **Orientierung**.',
        zh: '体积仍为 1，但符号为负：右手系 e⃗₁、e⃗₂、e⃗₃ 变成了左手系。绝对值 |det M| 是体积的缩放倍数，符号表示**方向（手性）**。',
        en: 'The volume stays 1, but the sign is negative: a right-handed system e⃗₁, e⃗₂, e⃗₃ becomes a left-handed one. The absolute value |det M| is the volume factor, the sign shows the **orientation**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was sind die Spalten einer Matrix M?', zh: '矩阵 M 的列是什么？', en: 'What are the columns of a matrix M?' },
          options: [{ de: 'Die Bilder der Einheitsvektoren', zh: '单位向量的像', en: 'The images of the unit vectors' }, { de: 'Die Eigenvektoren von M', zh: 'M 的特征向量', en: 'The eigenvectors of M' }, { de: 'Die Normalenvektoren der Koordinatenebenen', zh: '坐标平面的法向量', en: 'The normal vectors of the coordinate planes' }],
          answer: 0,
          explain: { de: 'M · e⃗₁ ist die erste Spalte usw.', zh: 'M · e⃗₁ 就是第一列，依此类推。', en: 'M · e⃗₁ is the first column, and so on.' }
        },
        {
          q: { de: 'det M = 4. Ein Körper hat das Volumen 2,5. Welches Volumen hat sein Bild unter M?', zh: 'det M = 4。一个物体的体积是 2.5。它在 M 下的像体积是多少？', en: 'det M = 4. A solid has volume 2.5. What is the volume of its image under M?' },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '6,5', zh: '6.5', en: '6.5' }, { de: '2,5', zh: '2.5', en: '2.5' }],
          answer: 0,
          explain: { de: 'Volumina werden mit |det M| = 4 multipliziert.', zh: '体积乘以 |det M| = 4。', en: 'Volumes are multiplied by |det M| = 4.' }
        },
        {
          q: { de: 'Die drei Spalten von M liegen in einer gemeinsamen Ebene. Was gilt?', zh: 'M 的三列在同一个平面内。可得出什么？', en: 'The three columns of M lie in a common plane. What holds?' },
          options: [{ de: 'det M = 0', zh: 'det M = 0', en: 'det M = 0' }, { de: 'det M = 1', zh: 'det M = 1', en: 'det M = 1' }, { de: 'det M < 0', zh: 'det M < 0', en: 'det M < 0' }],
          answer: 0,
          explain: { de: 'Der Spat ist flach und hat kein Volumen.', zh: '平行六面体是扁平的，没有体积。', en: 'The parallelepiped is flat and has no volume.' }
        },
        {
          q: { de: 'Man multipliziert eine Spalte von M mit −2. Wie ändert sich det M?', zh: '把 M 的某一列乘以 −2。det M 怎样变化？', en: 'One column of M is multiplied by −2. How does det M change?' },
          options: [{ de: 'Sie wird mit −2 multipliziert.', zh: '乘以 −2。', en: 'It is multiplied by −2.' }, { de: 'Sie wird mit −8 multipliziert.', zh: '乘以 −8。', en: 'It is multiplied by −8.' }, { de: 'Sie ändert sich nicht.', zh: '不变。', en: 'It does not change.' }],
          answer: 0,
          explain: { de: 'Die Determinante ist in jeder einzelnen Spalte linear. Nur wenn man alle drei Spalten mit −2 multipliziert, entsteht der Faktor (−2)³ = −8.', zh: '行列式对每一单独的列都是线性的。只有三列都乘以 −2 时，才得到系数 (−2)³ = −8。', en: 'The determinant is linear in each single column. Only multiplying all three columns by −2 gives the factor (−2)³ = −8.' }
        }
      ]
    }
  ]
});
