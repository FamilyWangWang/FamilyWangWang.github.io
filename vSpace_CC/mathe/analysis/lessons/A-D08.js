/* A-D08 · Extrem- und Sattelpunkte / 极值点与鞍点 / Extrema and saddle points */
Lab.lesson({
  id: 'A-D08',
  requires: [{ src: 'sims/surf3d.js', module: true }],
  sim: () => Sims.surf3d({ fn: 'hill', x0: 1, y0: 1, tplane: true }),
  steps: [
    {
      type: 'explain',
      sim: { fn: 'hill', x0: 1, y0: 1, cuts: false, cont: false, tplane: true, sk: 'map', parts: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Bei einer Funktion mit einer Variablen findet man Hoch- und Tiefpunkte über f′(x) = 0. Bei einer Fläche z = f(x, y) gilt dasselbe in beiden Richtungen: In einem [[extrempunkt]] im Inneren ist die [[tangentialebene]] waagerecht. Das heißt:\n\n<span class="formula">∂f/∂x = 0   und   ∂f/∂y = 0</span>\n\nPunkte, die beide Gleichungen erfüllen, heißen **kritische Punkte**. Sie sind die einzigen Kandidaten für Extrempunkte (wenn die Fläche glatt ist und der Punkt nicht am Rand liegt).',
        zh: '对一元函数，我们用 f′(x) = 0 来找极大值点和极小值点。对曲面 z = f(x, y)，两个方向都要满足同样的条件：在内部的[[extrempunkt]]处，[[tangentialebene]]是水平的。也就是：\n\n<span class="formula">∂f/∂x = 0   且   ∂f/∂y = 0</span>\n\n同时满足这两个方程的点叫做**临界点**。它们是极值点仅有的候选（前提是曲面光滑，且点不在边界上）。',
        en: 'For a function of one variable, maxima and minima are found from f′(x) = 0. For a surface z = f(x, y) the same holds in both directions: at an [[extrempunkt]] in the interior the [[tangentialebene]] is horizontal. That means:\n\n<span class="formula">∂f/∂x = 0   and   ∂f/∂y = 0</span>\n\nPoints satisfying both equations are called **critical points**. They are the only candidates for extrema (if the surface is smooth and the point is not on the boundary).'
      }
    },
    {
      type: 'task',
      sim: { fn: 'hill', x0: 1, y0: 1, tplane: true, sk: 'map', parts: true, reset: true, locked: ['fn', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Finde mit der Tangentialebene den Punkt, in dem der Hügel z = 2 · e^(−(x² + y²)/2) eine waagerechte Tangentialebene hat.',
        zh: '借助切平面，找出山丘 z = 2 · e^(−(x² + y²)/2) 上切平面水平的点。',
        en: 'Using the tangent plane, find the point where the hill z = 2 · e^(−(x² + y²)/2) has a horizontal tangent plane.'
      },
      goal: s => s.seen.includes('crit:hill:0:0'),
      done: {
        de: 'Im Gipfel (0 | 0 | 2): ∂f/∂x = −x · f = 0 und ∂f/∂y = −y · f = 0 nur für x = y = 0, denn f ist nie null. Der Gipfel ist ein Maximum.',
        zh: '在山顶 (0 | 0 | 2)：∂f/∂x = −x · f = 0 且 ∂f/∂y = −y · f = 0，只有 x = y = 0 时成立，因为 f 永远不为零。山顶是极大值点。',
        en: 'At the summit (0 | 0 | 2): ∂f/∂x = −x · f = 0 and ∂f/∂y = −y · f = 0 only for x = y = 0, because f is never zero. The summit is a maximum.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'saddle', x0: 0, y0: 0, tplane: true, cuts: true, sk: 'cuts', parts: true, hide: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Auch die Sattelfläche z = (x² − y²) / 2 hat im Ursprung ∂f/∂x = 0 und ∂f/∂y = 0. Ist der Ursprung ein Extrempunkt?',
        zh: '马鞍面 z = (x² − y²) / 2 在原点处也有 ∂f/∂x = 0 和 ∂f/∂y = 0。原点是极值点吗？',
        en: 'The saddle surface z = (x² − y²) / 2 also has ∂f/∂x = 0 and ∂f/∂y = 0 at the origin. Is the origin an extremum?'
      },
      options: [
        { de: 'Nein: In x-Richtung steigt die Fläche an, in y-Richtung fällt sie ab.', zh: '不是：曲面沿 x 方向上升，沿 y 方向下降。', en: 'No: the surface rises in the x-direction and falls in the y-direction.' },
        { de: 'Ja, ein Minimum', zh: '是，极小值点', en: 'Yes, a minimum' },
        { de: 'Ja, ein Maximum', zh: '是，极大值点', en: 'Yes, a maximum' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { fn: 'saddle', x0: 0, y0: 0, tplane: true, cuts: false, sk: 'cuts', parts: true, reset: true, locked: ['fn', 'x0', 'y0', 'cont', 'tplane'] },
      text: {
        de: 'Schalte die Schnitte ein und betrachte die beiden Schnittkurven im Ursprung.',
        zh: '打开截面，观察原点处的两条截线。',
        en: 'Switch on the cuts and look at the two cut curves at the origin.'
      },
      goal: s => s.seen.includes('cut'),
      done: {
        de: 'Die Tangentialebene ist waagerecht (z = 0), aber in x-Richtung ist der Ursprung ein Tiefpunkt der roten Parabel und in y-Richtung ein Hochpunkt der blauen. In jeder Umgebung gibt es höhere und tiefere Punkte: ein [[sattelpunkt]]. Ein kritischer Punkt muss also kein Extrempunkt sein.',
        zh: '切平面是水平的（z = 0），但在 x 方向原点是红色抛物线的最低点，在 y 方向却是蓝色抛物线的最高点。在它的任何邻域里都既有更高的点也有更低的点：这是[[sattelpunkt]]。所以临界点不一定是极值点。',
        en: 'The tangent plane is horizontal (z = 0), but in the x-direction the origin is the lowest point of the red parabola and in the y-direction the highest point of the blue one. Every neighbourhood contains higher and lower points: a [[sattelpunkt]]. So a critical point need not be an extremum.'
      }
    },
    {
      type: 'explain',
      sim: { fn: 'saddle', x0: 0, y0: 0, tplane: true, sk: 'map', parts: true, hess: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: '**Hinreichende Bedingung.** Wie bei f″ entscheiden die zweiten Ableitungen. Man berechnet im kritischen Punkt\n\n<span class="formula">D = ∂²f/∂x² · ∂²f/∂y² − (∂²f/∂x∂y)²</span>\n\n<ul><li>D > 0 und ∂²f/∂x² > 0: **Minimum**</li><li>D > 0 und ∂²f/∂x² < 0: **Maximum**</li><li>D < 0: **Sattelpunkt**</li><li>D = 0: Der Test liefert keine Aussage.</li></ul>\n\n∂²f/∂x∂y heißt **gemischte** Ableitung: erst nach x, dann nach y ableiten. Für die Sattelfläche ist ∂²f/∂x² = 1, ∂²f/∂y² = −1, ∂²f/∂x∂y = 0, also D = −1 < 0: Sattelpunkt.',
        zh: '**充分条件。**和 f″ 一样，由二阶导数来判断。在临界点处计算\n\n<span class="formula">D = ∂²f/∂x² · ∂²f/∂y² − (∂²f/∂x∂y)²</span>\n\n<ul><li>D > 0 且 ∂²f/∂x² > 0：**极小值点**</li><li>D > 0 且 ∂²f/∂x² < 0：**极大值点**</li><li>D < 0：**鞍点**</li><li>D = 0：此检验无法判断。</li></ul>\n\n∂²f/∂x∂y 叫做**混合**偏导数：先对 x 求导，再对 y 求导。对马鞍面，∂²f/∂x² = 1，∂²f/∂y² = −1，∂²f/∂x∂y = 0，所以 D = −1 < 0：鞍点。',
        en: '**Sufficient condition.** As with f″, the second derivatives decide. At the critical point compute\n\n<span class="formula">D = ∂²f/∂x² · ∂²f/∂y² − (∂²f/∂x∂y)²</span>\n\n<ul><li>D > 0 and ∂²f/∂x² > 0: **minimum**</li><li>D > 0 and ∂²f/∂x² < 0: **maximum**</li><li>D < 0: **saddle point**</li><li>D = 0: the test gives no conclusion.</li></ul>\n\n∂²f/∂x∂y is called the **mixed** derivative: differentiate first with respect to x, then y. For the saddle surface ∂²f/∂x² = 1, ∂²f/∂y² = −1, ∂²f/∂x∂y = 0, so D = −1 < 0: saddle point.'
      }
    },
    {
      type: 'explain',
      sim: { fn: 'mix', x0: 0, y0: 0, tplane: true, cont: true, sk: 'map', parts: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Jetzt eine Fläche mit zwei kritischen Punkten:\n\n<span class="formula">f(x, y) = x³/3 − x + y²/2</span>\n\n<span class="formula">∂f/∂x = x² − 1 = 0  ⇒  x = 1 oder x = −1</span>\n\n<span class="formula">∂f/∂y = y = 0  ⇒  y = 0</span>\n\nKritische Punkte: (1 | 0) und (−1 | 0). Die zweiten Ableitungen: ∂²f/∂x² = 2x, ∂²f/∂y² = 1, ∂²f/∂x∂y = 0, also D = 2x.',
        zh: '现在看一个有两个临界点的曲面：\n\n<span class="formula">f(x, y) = x³/3 − x + y²/2</span>\n\n<span class="formula">∂f/∂x = x² − 1 = 0  ⇒  x = 1 或 x = −1</span>\n\n<span class="formula">∂f/∂y = y = 0  ⇒  y = 0</span>\n\n临界点：(1 | 0) 和 (−1 | 0)。二阶导数：∂²f/∂x² = 2x，∂²f/∂y² = 1，∂²f/∂x∂y = 0，所以 D = 2x。',
        en: 'Now a surface with two critical points:\n\n<span class="formula">f(x, y) = x³/3 − x + y²/2</span>\n\n<span class="formula">∂f/∂x = x² − 1 = 0  ⇒  x = 1 or x = −1</span>\n\n<span class="formula">∂f/∂y = y = 0  ⇒  y = 0</span>\n\nCritical points: (1 | 0) and (−1 | 0). Second derivatives: ∂²f/∂x² = 2x, ∂²f/∂y² = 1, ∂²f/∂x∂y = 0, so D = 2x.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'mix', x0: 0, y0: 0, tplane: true, cont: true, sk: 'map', parts: true, hide: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Was für ein Punkt ist (−1 | 0) für f(x, y) = x³/3 − x + y²/2?',
        zh: '对 f(x, y) = x³/3 − x + y²/2，点 (−1 | 0) 是什么点？',
        en: 'What kind of point is (−1 | 0) for f(x, y) = x³/3 − x + y²/2?'
      },
      options: [
        { de: 'Sattelpunkt', zh: '鞍点', en: 'Saddle point' },
        { de: 'Maximum', zh: '极大值点', en: 'Maximum' },
        { de: 'Minimum', zh: '极小值点', en: 'Minimum' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { fn: 'mix', x0: 0, y0: 0, tplane: true, cont: true, sk: 'map', parts: true, hess: true, reset: true, locked: ['fn', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Untersuche beide kritischen Punkte: Schiebe P nacheinander nach (1 | 0) und nach (−1 | 0) und lies D und die Einordnung ab.',
        zh: '检查两个临界点：依次把 P 移到 (1 | 0) 和 (−1 | 0)，读出 D 和判断结果。',
        en: 'Examine both critical points: move P to (1 | 0) and then to (−1 | 0) and read off D and the classification.'
      },
      goal: s => s.seen.includes('crit:mix:1:0') && s.seen.includes('crit:mix:-1:0'),
      done: {
        de: 'Bei (1 | 0) ist D = 2 > 0 und ∂²f/∂x² = 2 > 0: Minimum mit f = −2/3. Bei (−1 | 0) ist D = −2 < 0: Sattelpunkt mit f = 2/3. Die Höhenlinie zur Höhe 2/3 kreuzt sich genau im Sattelpunkt. Ein Maximum hat diese Fläche nicht.',
        zh: '在 (1 | 0) 处 D = 2 > 0 且 ∂²f/∂x² = 2 > 0：极小值点，f = −2/3。在 (−1 | 0) 处 D = −2 < 0：鞍点，f = 2/3。高度为 2/3 的等高线正好在鞍点处自身相交。这个曲面没有极大值点。',
        en: 'At (1 | 0), D = 2 > 0 and ∂²f/∂x² = 2 > 0: minimum with f = −2/3. At (−1 | 0), D = −2 < 0: saddle point with f = 2/3. The contour line at height 2/3 crosses itself exactly at the saddle point. This surface has no maximum.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Notwendige Bedingung: ∂f/∂x = 0 und ∂f/∂y = 0 (waagerechte Tangentialebene). Diese Punkte heißen kritische Punkte.</li><li>Hinreichend: D = f_xx · f_yy − f_xy² im kritischen Punkt. D > 0: Extremum (f_xx > 0 Minimum, f_xx < 0 Maximum); D < 0: [[sattelpunkt]]; D = 0: keine Aussage.</li><li>An Höhenlinien erkennt man Extrema als Mittelpunkt geschlossener Ringe und Sattelpunkte als Kreuzungen.</li></ul>\n\nAnwendungen: kürzeste Wege, kleinster Materialverbrauch, größter Gewinn bei zwei Einflussgrößen.',
        zh: '**小结**\n\n<ul><li>必要条件：∂f/∂x = 0 且 ∂f/∂y = 0（切平面水平）。这些点叫临界点。</li><li>充分条件：在临界点计算 D = f_xx · f_yy − f_xy²。D > 0：极值点（f_xx > 0 极小，f_xx < 0 极大）；D < 0：[[sattelpunkt]]；D = 0：无法判断。</li><li>在等高线图上，极值点是一圈圈闭合环的中心，鞍点是等高线的交叉处。</li></ul>\n\n应用：最短路径、最省材料、两个因素影响下的最大利润。',
        en: '**Summary**\n\n<ul><li>Necessary condition: ∂f/∂x = 0 and ∂f/∂y = 0 (horizontal tangent plane). These points are called critical points.</li><li>Sufficient: D = f_xx · f_yy − f_xy² at the critical point. D > 0: extremum (f_xx > 0 minimum, f_xx < 0 maximum); D < 0: [[sattelpunkt]]; D = 0: no conclusion.</li><li>On a contour map, extrema appear as centres of closed rings and saddle points as crossings.</li></ul>\n\nApplications: shortest paths, least material, greatest profit depending on two quantities.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches ist der einzige kritische Punkt von f(x, y) = x² + y² − 2x + 4y?', zh: 'f(x, y) = x² + y² − 2x + 4y 唯一的临界点是哪个？', en: 'What is the only critical point of f(x, y) = x² + y² − 2x + 4y?' },
          options: [{ de: '(1 | −2)', zh: '(1 | −2)', en: '(1 | −2)' }, { de: '(−1 | 2)', zh: '(−1 | 2)', en: '(−1 | 2)' }, { de: '(2 | −4)', zh: '(2 | −4)', en: '(2 | −4)' }],
          answer: 0,
          explain: { de: '∂f/∂x = 2x − 2 = 0 ⇒ x = 1; ∂f/∂y = 2y + 4 = 0 ⇒ y = −2.', zh: '∂f/∂x = 2x − 2 = 0 ⇒ x = 1；∂f/∂y = 2y + 4 = 0 ⇒ y = −2。', en: '∂f/∂x = 2x − 2 = 0 ⇒ x = 1; ∂f/∂y = 2y + 4 = 0 ⇒ y = −2.' }
        },
        {
          q: { de: 'Im kritischen Punkt gilt ∂²f/∂x² = −3, ∂²f/∂y² = −2, ∂²f/∂x∂y = 1. Was liegt vor?', zh: '在临界点处 ∂²f/∂x² = −3，∂²f/∂y² = −2，∂²f/∂x∂y = 1。这是什么点？', en: 'At a critical point ∂²f/∂x² = −3, ∂²f/∂y² = −2, ∂²f/∂x∂y = 1. What is it?' },
          options: [{ de: 'Maximum', zh: '极大值点', en: 'Maximum' }, { de: 'Minimum', zh: '极小值点', en: 'Minimum' }, { de: 'Sattelpunkt', zh: '鞍点', en: 'Saddle point' }],
          answer: 0,
          explain: { de: 'D = (−3) · (−2) − 1² = 5 > 0, und ∂²f/∂x² = −3 < 0: Maximum.', zh: 'D = (−3) × (−2) − 1² = 5 > 0，且 ∂²f/∂x² = −3 < 0：极大值点。', en: 'D = (−3) × (−2) − 1² = 5 > 0, and ∂²f/∂x² = −3 < 0: maximum.' }
        },
        {
          q: { de: 'f(x, y) = x · y. Was ist der Ursprung?', zh: 'f(x, y) = x · y。原点是什么点？', en: 'f(x, y) = x · y. What is the origin?' },
          options: [{ de: 'Sattelpunkt', zh: '鞍点', en: 'Saddle point' }, { de: 'Minimum', zh: '极小值点', en: 'Minimum' }, { de: 'Kein kritischer Punkt', zh: '不是临界点', en: 'Not a critical point' }],
          answer: 0,
          explain: { de: '∂f/∂x = y, ∂f/∂y = x: beide 0 im Ursprung. ∂²f/∂x² = 0, ∂²f/∂y² = 0, ∂²f/∂x∂y = 1, also D = −1 < 0: Sattelpunkt.', zh: '∂f/∂x = y，∂f/∂y = x：在原点都为 0。∂²f/∂x² = 0，∂²f/∂y² = 0，∂²f/∂x∂y = 1，所以 D = −1 < 0：鞍点。', en: '∂f/∂x = y, ∂f/∂y = x: both 0 at the origin. ∂²f/∂x² = 0, ∂²f/∂y² = 0, ∂²f/∂x∂y = 1, so D = −1 < 0: saddle point.' }
        },
        {
          q: { de: 'Eine waagerechte Tangentialebene in P bedeutet …', zh: 'P 点的切平面水平意味着……', en: 'A horizontal tangent plane at P means …' },
          options: [{ de: '… P ist ein kritischer Punkt; ob Extremum oder Sattel, muss man noch prüfen.', zh: '……P 是临界点；是极值点还是鞍点，还需要进一步检验。', en: '… P is a critical point; whether extremum or saddle still has to be checked.' }, { de: '… P ist immer ein Maximum oder Minimum.', zh: '……P 一定是极大值点或极小值点。', en: '… P is always a maximum or minimum.' }, { de: '… P ist immer ein Sattelpunkt.', zh: '……P 一定是鞍点。', en: '… P is always a saddle point.' }],
          answer: 0,
          explain: { de: 'Die Bedingung ist nur notwendig. Die Sattelfläche im Ursprung zeigt: Auch bei waagerechter Tangentialebene muss kein Extremum vorliegen.', zh: '这个条件只是必要条件。马鞍面在原点的情况说明：即使切平面水平，也不一定是极值点。', en: 'The condition is only necessary. The saddle surface at the origin shows that a horizontal tangent plane need not mean an extremum.' }
        }
      ]
    }
  ]
});
