/* A-D07 · Partielle Ableitungen und Tangentialebene / 偏导数与切平面 / Partial derivatives and the tangent plane */
Lab.lesson({
  id: 'A-D07',
  requires: [{ src: 'sims/surf3d.js', module: true }],
  sim: () => Sims.surf3d({ fn: 'bowl', x0: 1, y0: 0.5, cuts: true, sk: 'cuts' }),
  steps: [
    {
      type: 'explain',
      sim: { fn: 'bowl', x0: 1, y0: 0.5, cuts: true, cont: false, tplane: false, sk: 'cuts', parts: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Wie steil ist die Fläche z = (x² + y²) / 2 im Punkt P? Das hängt von der **Richtung** ab. Wir betrachten zwei Richtungen:\n\n<ul><li>**In x-Richtung** (rote Ebene, y bleibt fest): Die Schnittkurve ist z = f(x, y₀). Ihre Steigung bei x₀ heißt [[partielle_ableitung]] nach x, geschrieben ∂f/∂x.</li><li>**In y-Richtung** (blaue Ebene, x bleibt fest): Die Steigung der Kurve z = f(x₀, y) bei y₀ ist ∂f/∂y.</li></ul>\n\nDie Skizze zeigt beide Schnittkurven mit ihrer Tangente in P.',
        zh: '曲面 z = (x² + y²) / 2 在 P 点有多陡？这取决于**方向**。我们看两个方向：\n\n<ul><li>**沿 x 方向**（红色平面，y 固定）：截线是 z = f(x, y₀)。它在 x₀ 处的斜率叫做对 x 的[[partielle_ableitung]]，记作 ∂f/∂x。</li><li>**沿 y 方向**（蓝色平面，x 固定）：曲线 z = f(x₀, y) 在 y₀ 处的斜率是 ∂f/∂y。</li></ul>\n\n示意图画出了两条截线以及它们在 P 点的切线。',
        en: 'How steep is the surface z = (x² + y²) / 2 at the point P? That depends on the **direction**. We look at two directions:\n\n<ul><li>**In the x-direction** (red plane, y stays fixed): the cut curve is z = f(x, y₀). Its slope at x₀ is called the [[partielle_ableitung]] with respect to x, written ∂f/∂x.</li><li>**In the y-direction** (blue plane, x stays fixed): the slope of the curve z = f(x₀, y) at y₀ is ∂f/∂y.</li></ul>\n\nThe sketch shows both cut curves with their tangent at P.'
      }
    },
    {
      type: 'task',
      sim: { fn: 'bowl', x0: 1, y0: 0.5, cuts: true, sk: 'cuts', parts: true, reset: true, locked: ['fn', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Verschiebe P und beobachte ∂f/∂x und ∂f/∂y. Finde den Punkt, an dem ∂f/∂x = 2 und ∂f/∂y = −1 ist.',
        zh: '移动 P，观察 ∂f/∂x 和 ∂f/∂y。找出 ∂f/∂x = 2 且 ∂f/∂y = −1 的点。',
        en: 'Move P and watch ∂f/∂x and ∂f/∂y. Find the point where ∂f/∂x = 2 and ∂f/∂y = −1.'
      },
      goal: s => s.seen.includes('P:bowl:2:-1'),
      done: {
        de: 'Es ist der Punkt (2 | −1). Für diese Fläche gilt nämlich ∂f/∂x = x und ∂f/∂y = y. Das sieht man so: f(x, y) = x²/2 + y²/2. Hält man y fest, ist y²/2 eine Konstante, und die Ableitung nach x ist x. Ebenso ist die Ableitung nach y gleich y.',
        zh: '是点 (2 | −1)。对这个曲面来说 ∂f/∂x = x，∂f/∂y = y。原因是：f(x, y) = x²/2 + y²/2。把 y 固定，y²/2 就是常数，对 x 求导得 x。同样，对 y 求导得 y。',
        en: 'It is the point (2 | −1). For this surface, ∂f/∂x = x and ∂f/∂y = y. Here is why: f(x, y) = x²/2 + y²/2. If y is held fixed, y²/2 is a constant, and the derivative with respect to x is x. Likewise the derivative with respect to y is y.'
      }
    },
    {
      type: 'explain',
      sim: { fn: 'bowl', x0: 2, y0: -1, cuts: true, sk: 'cuts', parts: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: '**Rechenregel:** Bei der partiellen Ableitung nach x behandelt man y wie eine Zahl und leitet ganz normal nach x ab (und umgekehrt). Beispiel:\n\n<span class="formula">f(x, y) = x² · y + 3y</span>\n\n<span class="formula">∂f/∂x = 2x · y      ∂f/∂y = x² + 3</span>\n\nBei ∂f/∂x fällt 3y als Konstante weg, und y ist ein konstanter Faktor von x². Bei ∂f/∂y ist x² ein konstanter Faktor von y.',
        zh: '**计算规则：**对 x 求偏导时，把 y 当作一个数，照常对 x 求导（反之亦然）。例子：\n\n<span class="formula">f(x, y) = x² · y + 3y</span>\n\n<span class="formula">∂f/∂x = 2x · y      ∂f/∂y = x² + 3</span>\n\n求 ∂f/∂x 时，3y 是常数，求导后消失；y 是 x² 的常数因子。求 ∂f/∂y 时，x² 是 y 的常数因子。',
        en: '**Rule:** for the partial derivative with respect to x, treat y like a number and differentiate with respect to x as usual (and vice versa). Example:\n\n<span class="formula">f(x, y) = x² · y + 3y</span>\n\n<span class="formula">∂f/∂x = 2x · y      ∂f/∂y = x² + 3</span>\n\nFor ∂f/∂x, 3y drops out as a constant, and y is a constant factor of x². For ∂f/∂y, x² is a constant factor of y.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'saddle', x0: 1, y0: 1, cuts: true, sk: 'cuts', parts: true, hide: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Für die Sattelfläche f(x, y) = (x² − y²) / 2: Wie groß ist ∂f/∂y im Punkt (1 | 1)?',
        zh: '对于马鞍面 f(x, y) = (x² − y²) / 2：在点 (1 | 1) 处 ∂f/∂y 等于多少？',
        en: 'For the saddle surface f(x, y) = (x² − y²) / 2: what is ∂f/∂y at the point (1 | 1)?'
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
      sim: { fn: 'saddle', x0: 0, y0: 0, cuts: true, sk: 'cuts', parts: true, reset: true, locked: ['fn', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Überprüfe: Schiebe P auf der Sattelfläche zum Punkt (1 | 1).',
        zh: '检验一下：在马鞍面上把 P 移到点 (1 | 1)。',
        en: 'Check: move P on the saddle surface to the point (1 | 1).'
      },
      goal: s => s.seen.includes('P:saddle:1:1'),
      done: {
        de: 'Mit y als Konstante ist ∂f/∂x = x = 1; mit x als Konstante ist ∂f/∂y = −y = −1. In x-Richtung geht es bergauf, in y-Richtung genauso steil bergab.',
        zh: '把 y 当常数，∂f/∂x = x = 1；把 x 当常数，∂f/∂y = −y = −1。沿 x 方向是上坡，沿 y 方向是同样陡的下坡。',
        en: 'With y as a constant, ∂f/∂x = x = 1; with x as a constant, ∂f/∂y = −y = −1. In the x-direction it goes uphill, in the y-direction downhill just as steeply.'
      }
    },
    {
      type: 'explain',
      sim: { fn: 'bowl', x0: 1, y0: 0.5, cuts: true, tplane: false, sk: 'cuts', parts: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Die beiden Tangenten in P (dunkelrot und dunkelblau) spannen eine Ebene auf: die [[tangentialebene]]. Sie schmiegt sich in P an die Fläche an, so wie eine Tangente an eine Kurve. Ihre Gleichung:\n\n<span class="formula">z = f(x₀, y₀) + ∂f/∂x · (x − x₀) + ∂f/∂y · (y − y₀)</span>\n\nDie Ableitungen werden im Punkt (x₀ | y₀) ausgewertet. Geht man von P um Δx in x-Richtung, steigt die Ebene um ∂f/∂x · Δx, in y-Richtung um ∂f/∂y · Δy.',
        zh: 'P 点的两条切线（深红和深蓝）张成一个平面：[[tangentialebene]]。它在 P 点贴着曲面，就像切线贴着曲线一样。它的方程：\n\n<span class="formula">z = f(x₀, y₀) + ∂f/∂x · (x − x₀) + ∂f/∂y · (y − y₀)</span>\n\n偏导数在点 (x₀ | y₀) 处取值。从 P 沿 x 方向走 Δx，平面升高 ∂f/∂x · Δx；沿 y 方向走 Δy，升高 ∂f/∂y · Δy。',
        en: 'The two tangents at P (dark red and dark blue) span a plane: the [[tangentialebene]]. It touches the surface at P, just as a tangent touches a curve. Its equation:\n\n<span class="formula">z = f(x₀, y₀) + ∂f/∂x · (x − x₀) + ∂f/∂y · (y − y₀)</span>\n\nThe derivatives are evaluated at the point (x₀ | y₀). Going Δx from P in the x-direction, the plane rises by ∂f/∂x · Δx; in the y-direction by ∂f/∂y · Δy.'
      }
    },
    {
      type: 'task',
      sim: { fn: 'bowl', x0: 1, y0: 0.5, cuts: true, tplane: false, sk: 'cuts', parts: true, reset: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont'] },
      text: {
        de: 'Schalte die Tangentialebene in P(1 | 0,5) ein und lies ihre Gleichung ab.',
        zh: '打开 P(1 | 0.5) 处的切平面，读出它的方程。',
        en: 'Switch on the tangent plane at P(1 | 0.5) and read off its equation.'
      },
      goal: s => s.seen.includes('tp:bowl:1:0.5'),
      done: {
        de: 'f(1, 0,5) = 0,625, ∂f/∂x = 1, ∂f/∂y = 0,5. Also z = 0,625 + 1 · (x − 1) + 0,5 · (y − 0,5). Die Ebene berührt die Schüssel in P und liegt sonst ganz darunter.',
        zh: 'f(1, 0.5) = 0.625，∂f/∂x = 1，∂f/∂y = 0.5。所以 z = 0.625 + 1 · (x − 1) + 0.5 · (y − 0.5)。这个平面在 P 点与碗面相切，其余部分都在碗面下方。',
        en: 'f(1, 0.5) = 0.625, ∂f/∂x = 1, ∂f/∂y = 0.5. So z = 0.625 + 1 · (x − 1) + 0.5 · (y − 0.5). The plane touches the bowl at P and otherwise lies completely below it.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'bowl', x0: 1, y0: 0.5, tplane: true, hide: true, sk: 'cuts', parts: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Wie liegt die Tangentialebene im tiefsten Punkt (0 | 0) der Schüssel?',
        zh: '在碗面的最低点 (0 | 0)，切平面是什么样的？',
        en: 'How does the tangent plane lie at the lowest point (0 | 0) of the bowl?'
      },
      options: [
        { de: 'Waagerecht', zh: '水平的', en: 'Horizontal' },
        { de: 'Schräg, in x-Richtung ansteigend', zh: '倾斜的，沿 x 方向上升', en: 'Tilted, rising in the x-direction' },
        { de: 'Dort gibt es keine Tangentialebene', zh: '那里没有切平面', en: 'There is no tangent plane there' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { fn: 'bowl', x0: 1, y0: 0.5, tplane: true, sk: 'cuts', parts: true, reset: true, locked: ['fn', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Schiebe P mit eingeschalteter Tangentialebene in den tiefsten Punkt (0 | 0).',
        zh: '在切平面打开的状态下，把 P 移到最低点 (0 | 0)。',
        en: 'With the tangent plane switched on, move P to the lowest point (0 | 0).'
      },
      goal: s => s.seen.includes('crit:bowl:0:0'),
      done: {
        de: 'Dort ist ∂f/∂x = 0 und ∂f/∂y = 0, die Tangentialebene ist waagerecht: z = 0. In einem tiefsten oder höchsten Punkt einer glatten Fläche geht es in keiner Richtung bergauf oder bergab. Das nutzt die nächste Lektion, um Extrempunkte zu finden.',
        zh: '那里 ∂f/∂x = 0，∂f/∂y = 0，切平面是水平的：z = 0。在光滑曲面的最低点或最高点，沿任何方向都既不上坡也不下坡。下一课就用这一点来寻找极值点。',
        en: 'There ∂f/∂x = 0 and ∂f/∂y = 0, the tangent plane is horizontal: z = 0. At a lowest or highest point of a smooth surface it goes neither up nor down in any direction. The next lesson uses this to find extrema.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'f(x, y) = x² · y. Wie lautet ∂f/∂x?', zh: 'f(x, y) = x² · y。∂f/∂x 是什么？', en: 'f(x, y) = x² · y. What is ∂f/∂x?' },
          options: [{ de: '2x · y', zh: '2x · y', en: '2x · y' }, { de: 'x²', zh: 'x²', en: 'x²' }, { de: '2x', zh: '2x', en: '2x' }],
          answer: 0,
          explain: { de: 'y ist ein konstanter Faktor: (x²)′ · y = 2x · y. x² wäre ∂f/∂y.', zh: 'y 是常数因子：(x²)′ · y = 2x · y。x² 是 ∂f/∂y。', en: 'y is a constant factor: (x²)′ · y = 2x · y. x² would be ∂f/∂y.' }
        },
        {
          q: { de: 'f(x, y) = 3x + 5y². Wie groß ist ∂f/∂y im Punkt (1 | 2)?', zh: 'f(x, y) = 3x + 5y²。在点 (1 | 2) 处 ∂f/∂y 等于多少？', en: 'f(x, y) = 3x + 5y². What is ∂f/∂y at the point (1 | 2)?' },
          options: [{ de: '20', zh: '20', en: '20' }, { de: '10', zh: '10', en: '10' }, { de: '3', zh: '3', en: '3' }],
          answer: 0,
          explain: { de: '∂f/∂y = 10y (3x fällt als Konstante weg). Bei y = 2: 20.', zh: '∂f/∂y = 10y（3x 是常数，求导后消失）。y = 2 时为 20。', en: '∂f/∂y = 10y (3x drops out as a constant). At y = 2: 20.' }
        },
        {
          q: { de: 'Wie lautet die Tangentialebene an f(x, y) = (x² + y²) / 2 im Punkt (2 | 0)?', zh: 'f(x, y) = (x² + y²) / 2 在点 (2 | 0) 处的切平面方程是什么？', en: 'What is the tangent plane of f(x, y) = (x² + y²) / 2 at the point (2 | 0)?' },
          options: [{ de: 'z = 2x − 2', zh: 'z = 2x − 2', en: 'z = 2x − 2' }, { de: 'z = 2x', zh: 'z = 2x', en: 'z = 2x' }, { de: 'z = 2 + 2y', zh: 'z = 2 + 2y', en: 'z = 2 + 2y' }],
          answer: 0,
          explain: { de: 'f(2, 0) = 2, ∂f/∂x = x = 2, ∂f/∂y = y = 0. z = 2 + 2 · (x − 2) + 0 = 2x − 2.', zh: 'f(2, 0) = 2，∂f/∂x = x = 2，∂f/∂y = y = 0。z = 2 + 2 · (x − 2) + 0 = 2x − 2。', en: 'f(2, 0) = 2, ∂f/∂x = x = 2, ∂f/∂y = y = 0. z = 2 + 2 · (x − 2) + 0 = 2x − 2.' }
        },
        {
          q: { de: 'Was gibt ∂f/∂x im Punkt P an?', zh: '∂f/∂x 在 P 点表示什么？', en: 'What does ∂f/∂x at the point P tell you?' },
          options: [{ de: 'Die Steigung der Fläche in x-Richtung, wenn y fest bleibt', zh: '固定 y 时，曲面沿 x 方向的斜率', en: 'The slope of the surface in the x-direction with y held fixed' }, { de: 'Die Höhe der Fläche über P', zh: '曲面在 P 点上方的高度', en: 'The height of the surface above P' }, { de: 'Die größte Steigung in irgendeiner Richtung', zh: '任意方向上的最大斜率', en: 'The greatest slope in any direction' }],
          answer: 0,
          explain: { de: 'Die partielle Ableitung misst die Steigung nur in Richtung der x-Achse. Die größte Steigung kann in einer ganz anderen Richtung liegen (senkrecht zu den Höhenlinien).', zh: '偏导数只测量沿 x 轴方向的斜率。最大斜率可能在完全不同的方向上（与等高线垂直的方向）。', en: 'The partial derivative only measures the slope in the direction of the x-axis. The greatest slope can lie in a quite different direction (perpendicular to the contour lines).' }
        }
      ]
    }
  ]
});
