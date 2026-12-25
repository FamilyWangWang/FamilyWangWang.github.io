/* V-D08 · Matrizen als Abbildungen / 矩阵：空间中的变换 / Matrices as maps */
Lab.lesson({
  id: 'V-D08',
  requires: [{ src: 'sims/matrix3d.js', module: true }],
  sim: () => Sims.matrix3d({ p: 'id' }),
  steps: [
    {
      type: 'explain',
      sim: { p: 'id', k: 2, phi: 0, q: 0, reset: true, locked: ['p', 'k', 'phi', 'q'] },
      text: {
        de: 'Eine [[matrix]] M ist ein Zahlenschema mit 3 Zeilen und 3 Spalten. Sie bildet jeden Punkt P(x₁ | x₂ | x₃) auf einen Bildpunkt P′ = M · P ab: Jede Zeile wird mit dem Vektor „malgenommen“:\n\n<span class="formula">x₁′ = m₁₁x₁ + m₁₂x₂ + m₁₃x₃</span>\n\nund ebenso für x₂′ und x₃′ mit der zweiten und dritten Zeile.\n\nIm Bild steht ein Würfel mit der Kantenlänge 2 an der Ecke O. Die Einheitsmatrix (Einsen auf der Diagonalen) lässt jeden Punkt, wo er ist.',
        zh: '[[matrix]] M 是一个 3 行 3 列的数表。它把每个点 P(x₁ | x₂ | x₃) 映射成像点 P′ = M · P：用每一行去“乘”这个向量：\n\n<span class="formula">x₁′ = m₁₁x₁ + m₁₂x₂ + m₁₃x₃</span>\n\nx₂′ 和 x₃′ 也一样，分别用第二行和第三行。\n\n图中有一个棱长为 2 的正方体，一个顶点在 O。单位矩阵（对角线上是 1）让每个点都留在原地。',
        en: 'A [[matrix]] M is a table of numbers with 3 rows and 3 columns. It maps every point P(x₁ | x₂ | x₃) to an image point P′ = M · P: each row is “multiplied” with the vector:\n\n<span class="formula">x₁′ = m₁₁x₁ + m₁₂x₂ + m₁₃x₃</span>\n\nand the same for x₂′ and x₃′ with the second and third row.\n\nThe picture shows a cube with edge length 2 at the corner O. The identity matrix (ones on the diagonal) leaves every point where it is.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Probiere alle Abbildungen aus: Streckung, Drehung, Scherung, Spiegelung und Projektion. Bewege auch den Regler, wo es einen gibt, und sieh dir an, wie sich die Matrix ändert.',
        zh: '把所有变换都试一试：伸缩、旋转、错切、镜像和投影。有滑块时也拖动一下，看看矩阵怎样变化。',
        en: 'Try all the maps: stretch, rotation, shear, reflection and projection. Also move the slider where there is one and watch how the matrix changes.'
      },
      goal: s => ['stretch', 'rot', 'shear', 'mirror', 'proj'].every(p => s.seen.includes('p:' + p)),
      done: {
        de: 'Fünf verschiedene Wirkungen – und alle durch neun Zahlen beschrieben. Gemeinsam ist ihnen: Geraden bleiben Geraden, parallele Kanten bleiben parallel, und der Ursprung bleibt liegen. (Nur die Projektion kann Kanten sogar zu Punkten zusammendrücken.) Solche Abbildungen heißen **linear**.',
        zh: '五种不同的效果——全都用九个数来描述。它们的共同点是：直线仍是直线，平行的棱仍然平行，原点保持不动。（只有投影还可能把棱压成点。）这样的映射叫作**线性映射**。',
        en: 'Five different effects – all described by nine numbers. What they have in common: lines stay lines, parallel edges stay parallel, and the origin stays put. (Only the projection can even squash edges to points.) Such maps are called **linear**.'
      }
    },
    {
      type: 'explain',
      sim: { p: 'stretch', k: 2, locked: ['p', 'phi', 'q'] },
      text: {
        de: 'Der wichtigste Trick zum Lesen einer Matrix: Setze die Einheitsvektoren e⃗₁ = (1 | 0 | 0), e⃗₂ = (0 | 1 | 0), e⃗₃ = (0 | 0 | 1) ein. M · e⃗₁ ist genau die **erste Spalte** von M, M · e⃗₂ die zweite, M · e⃗₃ die dritte.\n\nDie drei dicken Pfeile im Bild sind diese Spalten (rot, grün, blau). Bei der Streckung mit k = 2 ist die dritte Spalte (0 | 0 | 2): e⃗₃ wird doppelt so lang, der Würfel doppelt so hoch.\n\nUmgekehrt: Wenn du weißt, wohin e⃗₁, e⃗₂, e⃗₃ gehen sollen, kannst du die Matrix sofort hinschreiben.',
        zh: '读懂矩阵最重要的窍门：代入单位向量 e⃗₁ = (1 | 0 | 0)、e⃗₂ = (0 | 1 | 0)、e⃗₃ = (0 | 0 | 1)。M · e⃗₁ 正好是 M 的**第一列**，M · e⃗₂ 是第二列，M · e⃗₃ 是第三列。\n\n图中三支粗箭头就是这三列（红、绿、蓝）。k = 2 的伸缩中，第三列是 (0 | 0 | 2)：e⃗₃ 变成两倍长，正方体变成两倍高。\n\n反过来：只要知道 e⃗₁、e⃗₂、e⃗₃ 要变到哪里，就能立刻写出矩阵。',
        en: 'The most important trick for reading a matrix: insert the unit vectors e⃗₁ = (1 | 0 | 0), e⃗₂ = (0 | 1 | 0), e⃗₃ = (0 | 0 | 1). M · e⃗₁ is exactly the **first column** of M, M · e⃗₂ the second, M · e⃗₃ the third.\n\nThe three thick arrows in the picture are these columns (red, green, blue). For the stretch with k = 2 the third column is (0 | 0 | 2): e⃗₃ becomes twice as long, the cube twice as high.\n\nConversely: if you know where e⃗₁, e⃗₂, e⃗₃ should go, you can write down the matrix at once.'
      }
    },
    {
      type: 'predict',
      sim: { p: 'id', phi: 0, locked: ['p', 'k', 'phi', 'q'] },
      text: {
        de: 'Eine Drehung um die x₃-Achse um 90° dreht die x₁-Achse genau auf die x₂-Achse. Was steht dann in der **ersten Spalte** der Drehmatrix?',
        zh: '绕 x₃ 轴旋转 90°，正好把 x₁ 轴转到 x₂ 轴上。这时旋转矩阵的**第一列**是什么？',
        en: 'A rotation about the x₃-axis by 90° turns the x₁-axis exactly onto the x₂-axis. What is then in the **first column** of the rotation matrix?'
      },
      options: [
        { de: '(0 | 1 | 0)', zh: '(0 | 1 | 0)', en: '(0 | 1 | 0)' },
        { de: '(1 | 0 | 0)', zh: '(1 | 0 | 0)', en: '(1 | 0 | 0)' },
        { de: '(0 | −1 | 0)', zh: '(0 | −1 | 0)', en: '(0 | −1 | 0)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { p: 'rot', phi: 0, locked: ['p', 'k', 'q'] },
      text: {
        de: 'Drehe den Würfel um 90° und lies die Matrix ab.',
        zh: '把正方体旋转 90°，读出矩阵。',
        en: 'Rotate the cube by 90° and read off the matrix.'
      },
      goal: s => s.p === 'rot' && s.phi === 90,
      done: {
        de: 'e⃗₁ geht auf e⃗₂: erste Spalte (0 | 1 | 0). e⃗₂ geht auf −e⃗₁: zweite Spalte (−1 | 0 | 0). e⃗₃ bleibt: dritte Spalte (0 | 0 | 1). Bei anderen Winkeln stehen cos φ und sin φ in der Matrix – probiere 45°.',
        zh: 'e⃗₁ 变成 e⃗₂：第一列 (0 | 1 | 0)。e⃗₂ 变成 −e⃗₁：第二列 (−1 | 0 | 0)。e⃗₃ 不变：第三列 (0 | 0 | 1)。别的角度下，矩阵里出现 cos φ 和 sin φ——试试 45°。',
        en: 'e⃗₁ goes to e⃗₂: first column (0 | 1 | 0). e⃗₂ goes to −e⃗₁: second column (−1 | 0 | 0). e⃗₃ stays: third column (0 | 0 | 1). For other angles the matrix contains cos φ and sin φ – try 45°.'
      }
    },
    {
      type: 'predict',
      sim: { p: 'shear', q: 0, locked: ['p', 'k', 'phi', 'q'] },
      text: {
        de: 'Bei einer Scherung wird jede Schicht des Würfels zur Seite geschoben – je höher, desto weiter, wie bei einem schief geschobenen Kartenstapel. Was passiert mit dem Volumen des Würfels?',
        zh: '错切时，正方体的每一层都被推向一侧——越高的层推得越远，就像一摞被推斜的扑克牌。正方体的体积会怎样？',
        en: 'In a shear every layer of the cube is pushed sideways – the higher, the further, like a pushed-over stack of cards. What happens to the volume of the cube?'
      },
      options: [
        { de: 'Es wird größer.', zh: '变大。', en: 'It gets larger.' },
        { de: 'Es bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Es wird kleiner.', zh: '变小。', en: 'It gets smaller.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { p: 'shear', q: 0, locked: ['p', 'k', 'phi'] },
      text: {
        de: 'Schiebe die Scherung ganz nach rechts oder ganz nach links (q = 1 oder q = −1) und beobachte die Anzeige unter dem Regler.',
        zh: '把错切量推到最右或最左（q = 1 或 q = −1），观察滑块下面的读数。',
        en: 'Push the shear all the way right or left (q = 1 or q = −1) and watch the readout below the slider.'
      },
      goal: s => s.p === 'shear' && Math.abs(s.q) === 1,
      done: {
        de: 'Das Volumen bleibt 8 – die Schichten werden nur verschoben, nicht dicker oder dünner (Prinzip von Cavalieri). Die Zahl, die das Volumen verrät, ist die [[determinante]] det M: Das Bild hat das |det M|-fache Volumen. Für die Scherung ist det M = 1.',
        zh: '体积保持 8——每一层只是被移动了，没有变厚或变薄（祖暅原理）。透露体积的数是[[determinante]] det M：像的体积是原来的 |det M| 倍。错切的 det M = 1。',
        en: 'The volume stays 8 – the layers are only shifted, not made thicker or thinner (Cavalieri’s principle). The number that tells the volume is the [[determinante]] det M: the image has |det M| times the volume. For the shear det M = 1.'
      }
    },
    {
      type: 'task',
      sim: { p: 'proj', q: 0, locked: ['p', 'k', 'phi'] },
      text: {
        de: 'Die Projektion ist ein alter Bekannter: der Schatten! Für die Sonnenrichtung s⃗ = (0 | q | −1) wird jeder Punkt um q · x₃ zur Seite und auf den Boden geschoben. Stelle q = 1 ein.',
        zh: '投影是我们的老朋友：影子！太阳光方向为 s⃗ = (0 | q | −1) 时，每个点被向旁边推 q · x₃，并落到地面上。把 q 调成 1。',
        en: 'The projection is an old friend: the shadow! For the sun direction s⃗ = (0 | q | −1) every point is pushed sideways by q · x₃ and down to the ground. Set q = 1.'
      },
      goal: s => s.p === 'proj' && s.q === 1,
      done: {
        de: 'Die dritte Zeile ist (0 | 0 | 0): Jeder Bildpunkt hat x₃′ = 0. Der Würfel wird plattgedrückt, das Volumen ist 0, det M = 0. Allgemein gehört zur Sonne s⃗ = (s₁ | s₂ | −1) die Schattenmatrix mit den Spalten (1 | 0 | 0), (0 | 1 | 0) und (s₁ | s₂ | 0).',
        zh: '第三行是 (0 | 0 | 0)：每个像点都有 x₃′ = 0。正方体被压扁，体积为 0，det M = 0。一般地，太阳光方向 s⃗ = (s₁ | s₂ | −1) 对应的影子矩阵，各列是 (1 | 0 | 0)、(0 | 1 | 0) 和 (s₁ | s₂ | 0)。',
        en: 'The third row is (0 | 0 | 0): every image point has x₃′ = 0. The cube is squashed flat, the volume is 0, det M = 0. In general the sun s⃗ = (s₁ | s₂ | −1) belongs to the shadow matrix with the columns (1 | 0 | 0), (0 | 1 | 0) and (s₁ | s₂ | 0).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'M hat die Diagonale 2, 1, 3, sonst nur Nullen. Welches Volumen hat das Bild des Würfels mit der Kantenlänge 2?', zh: 'M 的对角线是 2、1、3，其余都是 0。棱长为 2 的正方体的像，体积是多少？', en: 'M has the diagonal 2, 1, 3 and zeros elsewhere. What is the volume of the image of the cube with edge length 2?' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '14', zh: '14', en: '14' }, { de: '48', zh: '48', en: '48' }],
          answer: 2,
          explain: { de: 'det M = 2 · 1 · 3 = 6, der Würfel hat das Volumen 8: 6 · 8 = 48. Er wird ein Quader 4 × 2 × 6.', zh: 'det M = 2 × 1 × 3 = 6，正方体的体积是 8：6 × 8 = 48。它变成一个 4 × 2 × 6 的长方体。', en: 'det M = 2 · 1 · 3 = 6, the cube has the volume 8: 6 · 8 = 48. It becomes a 4 × 2 × 6 box.' }
        },
        {
          q: { de: 'M hat die Zeilen (0 | −1 | 0), (1 | 0 | 0), (0 | 0 | 1) – die 90°-Drehung. Wohin bildet M den Punkt P(1 | 2 | 0) ab?', zh: 'M 的各行是 (0 | −1 | 0)、(1 | 0 | 0)、(0 | 0 | 1)——即 90° 旋转。M 把点 P(1 | 2 | 0) 映射到哪里？', en: 'M has the rows (0 | −1 | 0), (1 | 0 | 0), (0 | 0 | 1) – the 90° rotation. Where does M map the point P(1 | 2 | 0)?' },
          options: [{ de: '(−2 | 1 | 0)', zh: '(−2 | 1 | 0)', en: '(−2 | 1 | 0)' }, { de: '(2 | −1 | 0)', zh: '(2 | −1 | 0)', en: '(2 | −1 | 0)' }, { de: '(1 | 2 | 0)', zh: '(1 | 2 | 0)', en: '(1 | 2 | 0)' }],
          answer: 0,
          explain: { de: 'Zeile mal Vektor: 0 · 1 + (−1) · 2 + 0 · 0 = −2, dann 1 · 1 + 0 · 2 + 0 · 0 = 1, dann 0. Also P′(−2 | 1 | 0).', zh: '行乘向量：0 · 1 + (−1) · 2 + 0 · 0 = −2，然后 1 · 1 + 0 · 2 + 0 · 0 = 1，然后 0。所以 P′(−2 | 1 | 0)。', en: 'Row times vector: 0 · 1 + (−1) · 2 + 0 · 0 = −2, then 1 · 1 + 0 · 2 + 0 · 0 = 1, then 0. So P′(−2 | 1 | 0).' }
        },
        {
          q: { de: 'Welche dieser Abbildungen kann man **nicht** rückgängig machen?', zh: '下面哪个变换**不能**被还原？', en: 'Which of these maps can **not** be undone?' },
          options: [{ de: 'die Drehung um 90°', zh: '旋转 90°', en: 'the rotation by 90°' }, { de: 'die Spiegelung', zh: '镜像', en: 'the reflection' }, { de: 'die Projektion auf den Boden', zh: '投影到地面', en: 'the projection onto the ground' }],
          answer: 2,
          explain: { de: 'Beim Schatten fallen verschiedene Punkte auf denselben Bildpunkt – aus dem Schatten weiß man nicht mehr, wie hoch ein Punkt war. det M = 0 zeigt genau das. Drehung und Spiegelung haben det = 1 bzw. −1 und lassen sich umkehren.', zh: '投影时，不同的点会落到同一个像点上——从影子已经无法知道一个点原来有多高。det M = 0 正说明了这一点。旋转和镜像的 det 分别是 1 和 −1，都可以还原。', en: 'In a shadow different points land on the same image point – from the shadow you can no longer tell how high a point was. det M = 0 shows exactly that. Rotation and reflection have det = 1 and −1 and can be reversed.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine 3×3-[[matrix]] bildet Punkte ab: P′ = M · P, jede Zeile mal dem Vektor.</li><li>Die Spalten von M sind die Bilder von e⃗₁, e⃗₂, e⃗₃.</li><li>|det M| ist der Volumenfaktor. det < 0: gespiegelt. det = 0: plattgedrückt, nicht umkehrbar.</li><li>Streckung, Drehung, Scherung, Spiegelung und Schattenprojektion sind alle Matrizen.</li></ul>',
        zh: '**小结**\n\n<ul><li>3×3 [[matrix]] 映射点：P′ = M · P，用每一行乘向量。</li><li>M 的各列是 e⃗₁、e⃗₂、e⃗₃ 的像。</li><li>|det M| 是体积的倍数。det < 0：被镜像。det = 0：被压扁，不可还原。</li><li>伸缩、旋转、错切、镜像和影子投影都是矩阵。</li></ul>',
        en: '**Summary**\n\n<ul><li>A 3×3 [[matrix]] maps points: P′ = M · P, each row times the vector.</li><li>The columns of M are the images of e⃗₁, e⃗₂, e⃗₃.</li><li>|det M| is the volume factor. det < 0: mirrored. det = 0: squashed flat, cannot be undone.</li><li>Stretch, rotation, shear, reflection and shadow projection are all matrices.</li></ul>'
      }
    }
  ]
});
