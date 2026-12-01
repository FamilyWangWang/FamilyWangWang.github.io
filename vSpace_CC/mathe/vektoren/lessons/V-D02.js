/* V-D02 · Geraden im Raum / 空间中的直线 / Lines in space */
Lab.lesson({
  id: 'V-D02',
  requires: ['sims/space.js', { src: 'sims/space3d.js', module: true }],
  sim: () => Sims.space3d({ mode: 'line', a: [1, 0, 1], u: [1, 1, 0] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'line', a: [1, 0, 1], u: [1, 1, 0], t: 0, B: null, C: null, reset: true, locked: ['t', 'u'] },
      text: {
        de: 'Eine [[gerade_v]] im Raum beschreibt man mit einem Punkt A und einer Richtung u⃗:\n\n<span class="formula">g: x⃗ = OA⃗ + t · u⃗</span>\n\nOA⃗ = (1 | 0 | 1) ist der [[stuetzvektor]] (er führt zum Punkt A), u⃗ = (1 | 1 | 0) der [[richtungsvektor]] (orange). Für jede Zahl t erhält man einen Punkt X der Geraden: Man geht zu A und dann t-mal den Pfeil u⃗ entlang.',
        zh: '空间中的一条[[gerade_v]]可以用一个点 A 和一个方向 u⃗ 来描述：\n\n<span class="formula">g: x⃗ = OA⃗ + t · u⃗</span>\n\nOA⃗ = (1 | 0 | 1) 是[[stuetzvektor]]（它通向点 A），u⃗ = (1 | 1 | 0) 是[[richtungsvektor]]（橙色）。每取一个数 t，就得到直线上的一个点 X：先走到 A，再沿着箭头 u⃗ 走 t 次。',
        en: 'A [[gerade_v]] in space is described by a point A and a direction u⃗:\n\n<span class="formula">g: x⃗ = OA⃗ + t · u⃗</span>\n\nOA⃗ = (1 | 0 | 1) is the [[stuetzvektor]] (it leads to the point A), u⃗ = (1 | 1 | 0) the [[richtungsvektor]] (orange). Every number t gives a point X of the line: go to A and then t times along the arrow u⃗.'
      }
    },
    {
      type: 'task',
      sim: { B: [3, 2, 1], locked: ['u'] },
      text: {
        de: 'Verschiebe X mit dem Regler t auf den blauen Punkt B(3 | 2 | 1). Probiere auch negative t aus.',
        zh: '用滑块 t 把 X 移到蓝色的点 B(3 | 2 | 1)。也试试负的 t。',
        en: 'Use the slider t to move X onto the blue point B(3 | 2 | 1). Try negative t, too.'
      },
      goal: s => s.seen.includes('X|3,2,1'),
      done: {
        de: 'Bei t = 2: (1 | 0 | 1) + 2 · (1 | 1 | 0) = (3 | 2 | 1). Negative t führen in die Gegenrichtung, t = 0 liefert A selbst. Weil t jede reelle Zahl sein darf, ist die Gerade nach beiden Seiten unendlich lang.',
        zh: 't = 2 时：(1 | 0 | 1) + 2 · (1 | 1 | 0) = (3 | 2 | 1)。负的 t 朝反方向走，t = 0 就是 A 本身。因为 t 可以取任何实数，直线向两边无限延伸。',
        en: 'At t = 2: (1 | 0 | 1) + 2 · (1 | 1 | 0) = (3 | 2 | 1). Negative t lead the other way, t = 0 gives A itself. Because t can be any real number, the line goes on for ever in both directions.'
      }
    },
    {
      type: 'predict',
      sim: { B: null, C: [4, 3, 2], locked: ['t', 'u'] },
      text: {
        de: 'Liegt der grüne Punkt C(4 | 3 | 2) auf der Geraden g?',
        zh: '绿色的点 C(4 | 3 | 2) 在直线 g 上吗？',
        en: 'Does the green point C(4 | 3 | 2) lie on the line g?'
      },
      options: [
        { de: 'Ja, für t = 3.', zh: '在，t = 3 时。', en: 'Yes, for t = 3.' },
        { de: 'Nein: Auf g ist die dritte Koordinate immer 1.', zh: '不在：g 上的点第三个坐标总是 1。', en: 'No: on g the third coordinate is always 1.' },
        { de: 'Das kann man nicht ausrechnen, nur ausprobieren.', zh: '这算不出来，只能试。', en: 'You cannot work it out, only try it.' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      text: {
        de: 'Punktprobe: Man setzt C mit der Geradengleichung gleich und prüft jede Koordinate:\n\n<span class="formula">1 + t = 4, 0 + t = 3, 1 + 0 · t = 2</span>\n\nDie ersten beiden ergeben t = 3, die dritte aber 1 = 2 – ein Widerspruch. Also liegt C nicht auf g. (Bei t = 3 erhält man (4 | 3 | 1), direkt unter C.)',
        zh: '点的检验：把 C 和直线方程画等号，逐个坐标检验：\n\n<span class="formula">1 + t = 4，0 + t = 3，1 + 0 · t = 2</span>\n\n前两个得到 t = 3，第三个却是 1 = 2——矛盾。所以 C 不在 g 上。（t = 3 时得到 (4 | 3 | 1)，正好在 C 的正下方。）',
        en: 'Point test: set C equal to the line equation and check each coordinate:\n\n<span class="formula">1 + t = 4, 0 + t = 3, 1 + 0 · t = 2</span>\n\nThe first two give t = 3, but the third gives 1 = 2 – a contradiction. So C does not lie on g. (At t = 3 you get (4 | 3 | 1), right below C.)'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Ändere den Richtungsvektor u⃗ (die drei Regler u₁, u₂, u₃) so, dass die Gerade durch A **und** durch C geht.',
        zh: '改变方向向量 u⃗（三个调节器 u₁、u₂、u₃），使直线既经过 A **又**经过 C。',
        en: 'Change the direction vector u⃗ (the three controls u₁, u₂, u₃) so that the line passes through A **and** through C.'
      },
      goal: s => s.seen.includes('onC'),
      done: {
        de: 'Der Vektor von A nach C ist AC⃗ = (4 − 1 | 3 − 0 | 2 − 1) = (3 | 3 | 1). Jedes Vielfache davon ist ein passender Richtungsvektor. Allgemein: Die Gerade durch zwei Punkte A und B ist x⃗ = OA⃗ + t · AB⃗.',
        zh: '从 A 到 C 的向量是 AC⃗ = (4 − 1 | 3 − 0 | 2 − 1) = (3 | 3 | 1)。它的任何倍数都可以作方向向量。一般地：过 A、B 两点的直线是 x⃗ = OA⃗ + t · AB⃗。',
        en: 'The vector from A to C is AC⃗ = (4 − 1 | 3 − 0 | 2 − 1) = (3 | 3 | 1). Any multiple of it is a suitable direction vector. In general: the line through two points A and B is x⃗ = OA⃗ + t · AB⃗.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'g: x⃗ = (1 | 0 | 1) + t · (1 | 1 | 0). Welcher Punkt gehört zu t = −1?', zh: 'g: x⃗ = (1 | 0 | 1) + t · (1 | 1 | 0)。t = −1 对应哪个点？', en: 'g: x⃗ = (1 | 0 | 1) + t · (1 | 1 | 0). Which point belongs to t = −1?' },
          options: [{ de: '(2 | 1 | 1)', zh: '(2 | 1 | 1)', en: '(2 | 1 | 1)' }, { de: '(0 | −1 | 1)', zh: '(0 | −1 | 1)', en: '(0 | −1 | 1)' }, { de: '(0 | −1 | 0)', zh: '(0 | −1 | 0)', en: '(0 | −1 | 0)' }],
          answer: 1,
          explain: { de: '(1 − 1 | 0 − 1 | 1 − 0) = (0 | −1 | 1).', zh: '(1 − 1 | 0 − 1 | 1 − 0) = (0 | −1 | 1)。', en: '(1 − 1 | 0 − 1 | 1 − 0) = (0 | −1 | 1).' }
        },
        {
          q: { de: 'Welche Gleichung beschreibt die Gerade durch P(1 | 2 | 3) und Q(2 | 4 | 7)?', zh: '哪个方程描述过 P(1 | 2 | 3) 和 Q(2 | 4 | 7) 的直线？', en: 'Which equation describes the line through P(1 | 2 | 3) and Q(2 | 4 | 7)?' },
          options: [{ de: 'x⃗ = (1 | 2 | 3) + t · (2 | 4 | 7)', zh: 'x⃗ = (1 | 2 | 3) + t · (2 | 4 | 7)', en: 'x⃗ = (1 | 2 | 3) + t · (2 | 4 | 7)' }, { de: 'x⃗ = (1 | 2 | 3) + t · (3 | 6 | 10)', zh: 'x⃗ = (1 | 2 | 3) + t · (3 | 6 | 10)', en: 'x⃗ = (1 | 2 | 3) + t · (3 | 6 | 10)' }, { de: 'x⃗ = (1 | 2 | 3) + t · (1 | 2 | 4)', zh: 'x⃗ = (1 | 2 | 3) + t · (1 | 2 | 4)', en: 'x⃗ = (1 | 2 | 3) + t · (1 | 2 | 4)' }],
          answer: 2,
          explain: { de: 'Richtungsvektor PQ⃗ = Q − P = (1 | 2 | 4). (Den Ortsvektor von Q als Richtung zu nehmen, ist ein häufiger Fehler.)', zh: '方向向量 PQ⃗ = Q − P = (1 | 2 | 4)。（把 Q 的位置向量当作方向，是常见的错误。）', en: 'Direction vector PQ⃗ = Q − P = (1 | 2 | 4). (Taking the position vector of Q as the direction is a common mistake.)' }
        },
        {
          q: { de: 'Beschreibt x⃗ = (1 | 0 | 1) + t · (2 | 2 | 0) dieselbe Gerade wie g?', zh: 'x⃗ = (1 | 0 | 1) + t · (2 | 2 | 0) 和 g 是同一条直线吗？', en: 'Does x⃗ = (1 | 0 | 1) + t · (2 | 2 | 0) describe the same line as g?' },
          options: [{ de: 'Ja – gleicher Punkt, Richtung ist ein Vielfaches.', zh: '是——同一个点，方向是倍数。', en: 'Yes – same point, the direction is a multiple.' }, { de: 'Nein – sie ist doppelt so lang.', zh: '不是——它长了一倍。', en: 'No – it is twice as long.' }, { de: 'Nein – sie ist parallel verschoben.', zh: '不是——它被平移了。', en: 'No – it is shifted parallel.' }],
          answer: 0,
          explain: { de: 'Geraden sind unendlich lang; ein doppelt so langer Richtungsvektor durchläuft dieselben Punkte, nur mit anderen t-Werten.', zh: '直线是无限长的；方向向量长一倍，经过的点完全一样，只是 t 的值不同。', en: 'Lines are infinitely long; a direction vector twice as long runs through the same points, just with other values of t.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { u: [1, 1, 0], C: null, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Parameterform: g: x⃗ = OA⃗ + t · u⃗ mit [[stuetzvektor]] OA⃗ und [[richtungsvektor]] u⃗ ≠ 0⃗.</li><li>Gerade durch A und B: Richtungsvektor AB⃗.</li><li>Punktprobe: Punkt gleichsetzen; passt dasselbe t für alle drei Koordinaten, liegt er auf der Geraden.</li><li>Vielfache des Richtungsvektors beschreiben dieselbe Gerade.</li></ul>',
        zh: '**小结**\n\n<ul><li>参数式：g: x⃗ = OA⃗ + t · u⃗，其中 OA⃗ 是[[stuetzvektor]]，u⃗ ≠ 0⃗ 是[[richtungsvektor]]。</li><li>过 A、B 的直线：方向向量取 AB⃗。</li><li>点的检验：把点代入；如果三个坐标得出同一个 t，点就在直线上。</li><li>方向向量的倍数描述的是同一条直线。</li></ul>',
        en: '**Summary**\n\n<ul><li>Parametric form: g: x⃗ = OA⃗ + t · u⃗ with [[stuetzvektor]] OA⃗ and [[richtungsvektor]] u⃗ ≠ 0⃗.</li><li>Line through A and B: direction vector AB⃗.</li><li>Point test: set the point equal; if the same t works for all three coordinates, it lies on the line.</li><li>Multiples of the direction vector describe the same line.</li></ul>'
      }
    }
  ]
});
