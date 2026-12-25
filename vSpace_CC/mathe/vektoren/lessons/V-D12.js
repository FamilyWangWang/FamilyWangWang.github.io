/* V-D12 · Zentralprojektion: Schatten einer Lampe / 中心投影：灯光下的影子 / Central projection: shadows of a lamp */
Lab.lesson({
  id: 'V-D12',
  requires: [{ src: 'sims/geo3d.js', module: true }],
  sim: () => Sims.geo3d({ mode: 'central', L: [0, 0, 4], fig: 'mast' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'mast', Z: null, locked: ['L', 'fig'] },
      text: {
        de: 'Die Sonne ist so weit weg, dass ihre Strahlen parallel sind (Parallelprojektion). Eine Lampe dagegen ist ein Punkt L in der Nähe: Alle Strahlen gehen **von L aus**. Das ist eine [[zentralprojektion]].\n\nDer Strahl von L durch einen Punkt P trifft den Boden (x₃ = 0) im Schattenpunkt\n\n<span class="formula">P\' = L + t · (P − L)   mit   t = l₃ / (l₃ − p₃)</span>\n\n(aus der Bedingung: x₃-Koordinate = 0). Beispiel: L(0 | 0 | 4), Mastspitze T(1 | 1 | 2): t = 4 / 2 = 2, T\' = (0 | 0 | 4) + 2 · (1 | 1 | −2) = (2 | 2 | 0).',
        zh: '太阳离我们很远，它的光线是平行的（平行投影）。而一盏灯是附近的一个点 L：所有光线都**从 L 出发**。这就是[[zentralprojektion]]。\n\n从 L 经过点 P 的光线与地面（x₃ = 0）相交于影子点\n\n<span class="formula">P\' = L + t · (P − L)，其中 t = l₃ / (l₃ − p₃)</span>\n\n（由 x₃ 坐标 = 0 这个条件得出）。例子：L(0 | 0 | 4)，旗杆顶端 T(1 | 1 | 2)：t = 4 / 2 = 2，T\' = (0 | 0 | 4) + 2 · (1 | 1 | −2) = (2 | 2 | 0)。',
        en: 'The sun is so far away that its rays are parallel (parallel projection). A lamp, by contrast, is a nearby point L: all rays go **out from L**. This is a [[zentralprojektion]].\n\nThe ray from L through a point P hits the ground (x₃ = 0) at the shadow point\n\n<span class="formula">P\' = L + t · (P − L)   with   t = l₃ / (l₃ − p₃)</span>\n\n(from the condition x₃-coordinate = 0). Example: L(0 | 0 | 4), pole tip T(1 | 1 | 2): t = 4 / 2 = 2, T\' = (0 | 0 | 4) + 2 · (1 | 1 | −2) = (2 | 2 | 0).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'mast', Z: null, hide: true, locked: ['L', 'fig'] },
      text: {
        de: 'Die Lampe wird senkrecht nach oben auf L(0 | 0 | 6) geschoben. Was passiert mit dem Schatten des Mastes?',
        zh: '把灯竖直向上移到 L(0 | 0 | 6)。旗杆的影子会怎样？',
        en: 'The lamp is moved straight up to L(0 | 0 | 6). What happens to the shadow of the pole?'
      },
      options: [
        { de: 'Er wird kürzer.', zh: '变短。', en: 'It gets shorter.' },
        { de: 'Er wird länger.', zh: '变长。', en: 'It gets longer.' },
        { de: 'Er bleibt gleich lang.', zh: '长度不变。', en: 'It stays the same length.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'mast', Z: null, reset: true, locked: ['fig'] },
      text: {
        de: 'Überprüfe: Stelle l₃ = 6 ein.',
        zh: '检验一下：调到 l₃ = 6。',
        en: 'Check: set l₃ = 6.'
      },
      goal: s => s.seen.includes('L:mast:0,0,6'),
      done: {
        de: 't = 6 / (6 − 2) = 1,5, also T\'(1,5 | 1,5 | 0). Der Schatten reicht von F(1 | 1 | 0) nur noch bis T\', er ist halb so lang wie bei l₃ = 4. Je höher die Lampe, desto näher liegt t an 1 und desto kürzer der Schatten.',
        zh: 't = 6 / (6 − 2) = 1.5，所以 T\'(1.5 | 1.5 | 0)。影子从 F(1 | 1 | 0) 只延伸到 T\'，长度是 l₃ = 4 时的一半。灯越高，t 越接近 1，影子越短。',
        en: 't = 6 / (6 − 2) = 1.5, so T\'(1.5 | 1.5 | 0). The shadow now reaches only from F(1 | 1 | 0) to T\', half as long as for l₃ = 4. The higher the lamp, the closer t is to 1 and the shorter the shadow.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'mast', Z: [3, 1], reset: true, locked: ['fig'] },
      text: {
        de: 'Verschiebe die Lampe so, dass die Schattenspitze T\' genau auf den blauen Punkt Z(3 | 1 | 0) fällt.',
        zh: '移动灯，使影子顶端 T\' 正好落在蓝色点 Z(3 | 1 | 0) 上。',
        en: 'Move the lamp so that the shadow tip T\' falls exactly on the blue point Z(3 | 1 | 0).'
      },
      goal: s => s.seen.includes('Z'),
      done: {
        de: 'Mögliche Lösungen: L(0 | 1 | 3), L(−1 | 1 | 4) oder L(−2 | 1 | 5). Sie liegen alle auf der Geraden durch Z und T, denn der Lichtstrahl muss durch beide Punkte gehen: x⃗ = (3 | 1 | 0) + s · (−2 | 0 | 2).',
        zh: '可能的解：L(0 | 1 | 3)、L(−1 | 1 | 4) 或 L(−2 | 1 | 5)。它们都在过 Z 和 T 的直线上，因为光线必须经过这两点：x⃗ = (3 | 1 | 0) + s · (−2 | 0 | 2)。',
        en: 'Possible solutions: L(0 | 1 | 3), L(−1 | 1 | 4) or L(−2 | 1 | 5). They all lie on the line through Z and T, because the light ray must pass through both points: x⃗ = (3 | 1 | 0) + s · (−2 | 0 | 2).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'masts', Z: null, hide: true, locked: ['L', 'fig'] },
      text: {
        de: 'Zwei gleich hohe, parallele Masten stehen bei (1 | −1) und (1 | 1), die Lampe bei L(0 | 0 | 4). Wie liegen ihre Schatten zueinander?',
        zh: '两根等高、平行的旗杆分别立在 (1 | −1) 和 (1 | 1)，灯在 L(0 | 0 | 4)。它们的影子相互之间是什么关系？',
        en: 'Two equally tall, parallel poles stand at (1 | −1) and (1 | 1), the lamp at L(0 | 0 | 4). How do their shadows lie relative to each other?'
      },
      options: [
        { de: 'Sie laufen auseinander, weg vom Punkt unter der Lampe.', zh: '它们向外张开，背离灯正下方的点。', en: 'They spread apart, away from the point below the lamp.' },
        { de: 'Sie sind parallel.', zh: '它们互相平行。', en: 'They are parallel.' },
        { de: 'Sie laufen aufeinander zu.', zh: '它们互相靠拢。', en: 'They run towards each other.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'mast', Z: null, reset: true, locked: ['L'] },
      text: {
        de: 'Wähle die Figur „Zwei Masten“ und betrachte die Schatten von oben.',
        zh: '选择“两根旗杆”，从上方观察影子。',
        en: 'Choose the figure "Two poles" and look at the shadows from above.'
      },
      goal: s => s.seen.some(x => x.startsWith('L:masts:')),
      done: {
        de: 'T₁\'(2 | −2 | 0) und T₂\'(2 | 2 | 0): Die Schatten liegen auf Strahlen, die vom Fußpunkt der Lampe (0 | 0 | 0) ausgehen. Bei Sonnenlicht wären sie auf dem Boden parallel. Von oben gesehen erkennt man daran, ob Schatten von einer Lampe oder von der Sonne stammen.',
        zh: 'T₁\'(2 | −2 | 0) 和 T₂\'(2 | 2 | 0)：影子落在从灯的垂足 (0 | 0 | 0) 发出的射线上。如果是阳光，它们在地面上会互相平行。从正上方看，可以据此判断影子是灯光还是阳光造成的。',
        en: 'T₁\'(2 | −2 | 0) and T₂\'(2 | 2 | 0): the shadows lie on rays starting at the point below the lamp (0 | 0 | 0). In sunlight they would be parallel on the ground. Seen from above, this shows whether shadows come from a lamp or from the sun.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'plate', Z: null, locked: ['L', 'fig'] },
      text: {
        de: 'Eine waagerechte quadratische Platte (Seitenlänge 2) schwebt in der Höhe 2. Alle ihre Punkte haben p₃ = 2, also denselben Faktor t = l₃ / (l₃ − 2). Der Schatten entsteht durch eine **zentrische Streckung** mit Zentrum L und Faktor t: wieder ein Quadrat, mit Seitenlänge 2t.\n\nBei L(0 | 0 | 4) ist t = 2: Das Schattenquadrat hat die Seite 4 und die vierfache Fläche.',
        zh: '一块水平的正方形平板（边长 2）悬在高度 2 处。它的所有点都有 p₃ = 2，所以系数相同：t = l₃ / (l₃ − 2)。影子是以 L 为中心、系数为 t 的**位似变换（中心放大）**得到的：仍是正方形，边长为 2t。\n\nL(0 | 0 | 4) 时 t = 2：影子正方形边长为 4，面积是原来的四倍。',
        en: 'A horizontal square plate (side 2) floats at height 2. All its points have p₃ = 2, hence the same factor t = l₃ / (l₃ − 2). The shadow is produced by a **central dilation** with centre L and factor t: again a square, with side 2t.\n\nFor L(0 | 0 | 4), t = 2: the shadow square has side 4 and four times the area.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'plate', Z: null, hide: true, locked: ['L', 'fig'] },
      text: {
        de: 'Die Lampe wird auf L(0 | 0 | 3) abgesenkt. Welche Seitenlänge hat dann der Schatten der Platte?',
        zh: '把灯降到 L(0 | 0 | 3)。这时平板影子的边长是多少？',
        en: 'The lamp is lowered to L(0 | 0 | 3). What side length does the shadow of the plate have then?'
      },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '3', zh: '3', en: '3' },
        { de: '4', zh: '4', en: '4' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'central', L: [0, 0, 4], fig: 'plate', Z: null, reset: true, locked: ['fig'] },
      text: {
        de: 'Überprüfe: Stelle l₃ = 3 ein.',
        zh: '检验一下：调到 l₃ = 3。',
        en: 'Check: set l₃ = 3.'
      },
      goal: s => s.seen.includes('sq:3'),
      done: {
        de: 't = 3 / (3 − 2) = 3: Seitenlänge 6, Fläche 36 statt 4. Kommt die Lampe der Platte immer näher (l₃ → 2), wächst der Schatten über alle Grenzen. Rückt die Lampe sehr weit weg (l₃ → ∞), geht t → 1: Der Schatten wird so groß wie die Platte, wie bei Sonnenlicht.',
        zh: 't = 3 / (3 − 2) = 3：边长 6，面积 36 而不是 4。灯越来越接近平板（l₃ → 2）时，影子会无限增大。灯移到非常远的地方（l₃ → ∞）时，t → 1：影子和平板一样大，就像在阳光下一样。',
        en: 't = 3 / (3 − 2) = 3: side 6, area 36 instead of 4. As the lamp comes closer and closer to the plate (l₃ → 2), the shadow grows without bound. If the lamp moves very far away (l₃ → ∞), t → 1: the shadow becomes as large as the plate, as in sunlight.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'L(0 | 0 | 5), P(2 | 1 | 3). Wo liegt der Schattenpunkt P\' auf dem Boden?', zh: 'L(0 | 0 | 5)，P(2 | 1 | 3)。影子点 P\' 在地面上的什么位置？', en: 'L(0 | 0 | 5), P(2 | 1 | 3). Where is the shadow point P\' on the ground?' },
          options: [{ de: '(5 | 2,5 | 0)', zh: '(5 | 2.5 | 0)', en: '(5 | 2.5 | 0)' }, { de: '(2 | 1 | 0)', zh: '(2 | 1 | 0)', en: '(2 | 1 | 0)' }, { de: '(4 | 2 | 0)', zh: '(4 | 2 | 0)', en: '(4 | 2 | 0)' }],
          answer: 0,
          explain: { de: 't = 5 / (5 − 3) = 2,5; P\' = (0 | 0 | 5) + 2,5 · (2 | 1 | −2) = (5 | 2,5 | 0).', zh: 't = 5 / (5 − 3) = 2.5；P\' = (0 | 0 | 5) + 2.5 · (2 | 1 | −2) = (5 | 2.5 | 0)。', en: 't = 5 / (5 − 3) = 2.5; P\' = (0 | 0 | 5) + 2.5 · (2 | 1 | −2) = (5 | 2.5 | 0).' }
        },
        {
          q: { de: 'Was ist der wesentliche Unterschied zwischen Zentral- und Parallelprojektion?', zh: '中心投影和平行投影的本质区别是什么？', en: 'What is the essential difference between central and parallel projection?' },
          options: [{ de: 'Bei der Zentralprojektion gehen alle Strahlen von einem Punkt aus, bei der Parallelprojektion haben alle dieselbe Richtung.', zh: '中心投影的所有光线从一个点出发，平行投影的所有光线方向相同。', en: 'In central projection all rays start from one point; in parallel projection they all have the same direction.' }, { de: 'Bei der Zentralprojektion gibt es keine Schatten.', zh: '中心投影没有影子。', en: 'Central projection has no shadows.' }, { de: 'Es gibt keinen Unterschied.', zh: '没有区别。', en: 'There is no difference.' }],
          answer: 0,
          explain: { de: 'Darum sind bei einer Lampe die Schatten paralleler Masten nicht parallel, bei der Sonne schon.', zh: '所以在灯光下，平行旗杆的影子并不平行，而在阳光下是平行的。', en: 'That is why with a lamp the shadows of parallel poles are not parallel, but with the sun they are.' }
        },
        {
          q: { de: 'Eine waagerechte Platte in der Höhe 1 wird von einer Lampe in der Höhe 3 beleuchtet. Um welchen Faktor ist ihr Schatten in jeder Richtung größer?', zh: '高度为 1 的水平平板被高度为 3 的灯照射。它的影子在每个方向上放大了多少倍？', en: 'A horizontal plate at height 1 is lit by a lamp at height 3. By what factor is its shadow larger in every direction?' },
          options: [{ de: '1,5', zh: '1.5', en: '1.5' }, { de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }],
          answer: 0,
          explain: { de: 't = 3 / (3 − 1) = 1,5.', zh: 't = 3 / (3 − 1) = 1.5。', en: 't = 3 / (3 − 1) = 1.5.' }
        },
        {
          q: { de: 'Warum braucht man für die Formel l₃ > p₃?', zh: '为什么公式要求 l₃ > p₃？', en: 'Why does the formula need l₃ > p₃?' },
          options: [{ de: 'Sonst geht der Strahl von L durch P nicht nach unten zum Boden.', zh: '否则从 L 经过 P 的光线不会向下射到地面上。', en: 'Otherwise the ray from L through P does not go down to the ground.' }, { de: 'Weil t sonst 1 wäre.', zh: '否则 t 会等于 1。', en: 'Because otherwise t would be 1.' }, { de: 'Weil die Lampe sonst nicht leuchtet.', zh: '否则灯不亮。', en: 'Because otherwise the lamp does not shine.' }],
          answer: 0,
          explain: { de: 'Liegt P auf gleicher Höhe wie L oder höher, verläuft der Strahl waagerecht oder nach oben: Es gibt keinen Schattenpunkt auf dem Boden (Nenner 0 oder t < 0).', zh: '如果 P 与 L 一样高或更高，光线就是水平的或向上的：地面上没有影子点（分母为 0 或 t < 0）。', en: 'If P is as high as L or higher, the ray runs horizontally or upwards: there is no shadow point on the ground (denominator 0 or t < 0).' }
        }
      ]
    }
  ]
});
