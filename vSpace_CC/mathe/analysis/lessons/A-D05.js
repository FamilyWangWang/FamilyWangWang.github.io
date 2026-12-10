/* A-D05 · Flächen im Raum: z = f(x, y) / 空间曲面：z = f(x, y) / Surfaces in space: z = f(x, y) */
Lab.lesson({
  id: 'A-D05',
  requires: [{ src: 'sims/surf3d.js', module: true }],
  sim: () => Sims.surf3d({ fn: 'bowl', x0: 1, y0: 0.5 }),
  steps: [
    {
      type: 'explain',
      sim: { fn: 'bowl', x0: 1, y0: 0.5, cuts: false, cont: false, tplane: false, sk: 'map', locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Eine [[funktion_2var]] ordnet jedem Punkt (x | y) der Ebene genau eine Zahl z = f(x, y) zu. Man kann sich z als **Höhe** vorstellen: Über jedem Punkt der Grundfläche liegt ein Punkt (x | y | f(x, y)). Alle diese Punkte zusammen bilden eine **Fläche** im Raum, den Graphen von f.\n\nBeispiel:\n\n<span class="formula">f(x, y) = (x² + y²) / 2</span>\n\nÜber dem Punkt (1 | 0,5) liegt der Punkt P(1 | 0,5 | 0,625), denn (1 + 0,25) / 2 = 0,625. Die Fläche sieht aus wie eine Schüssel. Die Farben zeigen die Höhe, die Karte in der Skizze zeigt dieselben Farben von oben.',
        zh: '[[funktion_2var]]给平面上的每个点 (x | y) 对应唯一一个数 z = f(x, y)。可以把 z 想成**高度**：在底面每个点的上方都有一个点 (x | y | f(x, y))。所有这些点合在一起，在空间里形成一个**曲面**，就是 f 的图像。\n\n例子：\n\n<span class="formula">f(x, y) = (x² + y²) / 2</span>\n\n点 (1 | 0.5) 上方是点 P(1 | 0.5 | 0.625)，因为 (1 + 0.25) / 2 = 0.625。这个曲面看起来像一只碗。颜色表示高度，示意图中的地图从上方用同样的颜色显示。',
        en: 'A [[funktion_2var]] assigns exactly one number z = f(x, y) to each point (x | y) of the plane. Think of z as a **height**: above each point of the ground there is a point (x | y | f(x, y)). Together all these points form a **surface** in space, the graph of f.\n\nExample:\n\n<span class="formula">f(x, y) = (x² + y²) / 2</span>\n\nAbove the point (1 | 0.5) lies the point P(1 | 0.5 | 0.625), because (1 + 0.25) / 2 = 0.625. The surface looks like a bowl. The colours show the height; the map in the sketch shows the same colours from above.'
      }
    },
    {
      type: 'task',
      sim: { fn: 'bowl', x0: 1, y0: 0.5, locked: ['fn', 'x0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Schiebe P auf der Fläche bis über den Punkt (1 | 2). Wie hoch liegt P dort?',
        zh: '在曲面上移动 P，直到它位于点 (1 | 2) 的上方。P 在那里有多高？',
        en: 'Move P on the surface until it is above the point (1 | 2). How high is P there?'
      },
      goal: s => s.seen.includes('P:bowl:1:2'),
      done: {
        de: 'f(1, 2) = (1 + 4) / 2 = 2,5. Je weiter man sich vom Ursprung entfernt, desto höher liegt die Fläche, in jeder Richtung gleich schnell.',
        zh: 'f(1, 2) = (1 + 4) / 2 = 2.5。离原点越远，曲面越高，而且各个方向上升得一样快。',
        en: 'f(1, 2) = (1 + 4) / 2 = 2.5. The further you go from the origin, the higher the surface lies, equally fast in every direction.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'bowl', x0: 1, y0: 0, cuts: false, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Man schneidet die Schüssel z = (x² + y²) / 2 mit der senkrechten Ebene y = 0 (sie enthält die x-Achse und die z-Achse). Welche Form hat die Schnittkurve?',
        zh: '用竖直平面 y = 0（它包含 x 轴和 z 轴）去截碗形曲面 z = (x² + y²) / 2。截线是什么形状？',
        en: 'The bowl z = (x² + y²) / 2 is cut by the vertical plane y = 0 (it contains the x-axis and the z-axis). What shape is the cut curve?'
      },
      options: [
        { de: 'Eine nach oben geöffnete Parabel', zh: '开口向上的抛物线', en: 'An upward-opening parabola' },
        { de: 'Eine Gerade', zh: '一条直线', en: 'A straight line' },
        { de: 'Ein Kreis', zh: '一个圆', en: 'A circle' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { fn: 'bowl', x0: 1, y0: 0, cuts: false, reset: true, locked: ['fn', 'cont', 'tplane'] },
      text: {
        de: 'Schalte die Schnitte ein. Die rote Ebene ist y = y₀, die blaue Ebene x = x₀. Verschiebe P und beobachte die Schnittkurven.',
        zh: '打开截面。红色平面是 y = y₀，蓝色平面是 x = x₀。移动 P，观察截线。',
        en: 'Switch on the cuts. The red plane is y = y₀, the blue plane x = x₀. Move P and watch the cut curves.'
      },
      goal: s => s.seen.includes('cut'),
      done: {
        de: 'In der Ebene y = 0 ist z = x² / 2, eine Parabel. Auch in jeder anderen Ebene y = y₀ entsteht eine Parabel: z = x²/2 + y₀²/2, nur nach oben verschoben. Hält man eine Variable fest, wird aus f eine gewöhnliche Funktion mit einer Variablen. Die Skizze zeigt die Schnittkurven von oben als rote und blaue Linien.',
        zh: '在平面 y = 0 中 z = x² / 2，是一条抛物线。在任何别的平面 y = y₀ 中也得到抛物线：z = x²/2 + y₀²/2，只是向上平移了。把一个变量固定，f 就变成普通的一元函数。示意图从上方用红线和蓝线表示截线。',
        en: 'In the plane y = 0, z = x² / 2, a parabola. Every other plane y = y₀ also gives a parabola: z = x²/2 + y₀²/2, just shifted upwards. If one variable is held fixed, f becomes an ordinary function of one variable. The sketch shows the cut curves from above as red and blue lines.'
      }
    },
    {
      type: 'task',
      sim: { fn: 'bowl', x0: 1, y0: 0, cuts: true, locked: ['cont', 'tplane'] },
      text: {
        de: 'Wähle jetzt die Funktion z = (x² − y²) / 2 und sieh dir die Schnitte an.',
        zh: '现在选择函数 z = (x² − y²) / 2，观察截线。',
        en: 'Now choose the function z = (x² − y²) / 2 and look at the cuts.'
      },
      goal: s => s.fn === 'saddle' && s.cuts,
      done: {
        de: 'In x-Richtung (rot) ist die Schnittkurve eine nach **oben** geöffnete Parabel, in y-Richtung (blau) eine nach **unten** geöffnete. Die Fläche sieht aus wie ein Pferdesattel (oder ein Kartoffelchip): eine **Sattelfläche**.',
        zh: '在 x 方向（红色）截线是开口**向上**的抛物线，在 y 方向（蓝色）是开口**向下**的抛物线。曲面看起来像马鞍（或薯片）：一个**马鞍面**。',
        en: 'In the x-direction (red) the cut curve is a parabola opening **upwards**, in the y-direction (blue) one opening **downwards**. The surface looks like a horse saddle (or a potato crisp): a **saddle surface**.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'saddle', x0: 0, y0: 0, cuts: false, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Die dritte Fläche ist ein Hügel: z = 2 · e^(−(x² + y²)/2). Über dem Ursprung ist z = 2. Wie hoch liegt die Fläche über dem Punkt (2 | 2)?',
        zh: '第三个曲面是一座小山：z = 2 · e^(−(x² + y²)/2)。原点上方 z = 2。在点 (2 | 2) 上方曲面有多高？',
        en: 'The third surface is a hill: z = 2 · e^(−(x² + y²)/2). Above the origin z = 2. How high is the surface above the point (2 | 2)?'
      },
      options: [
        { de: 'Fast 0, aber noch positiv', zh: '几乎为 0，但仍为正', en: 'Almost 0, but still positive' },
        { de: 'Genau 0', zh: '正好是 0', en: 'Exactly 0' },
        { de: 'Negativ', zh: '负数', en: 'Negative' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { fn: 'saddle', x0: 0, y0: 0, cuts: false, reset: true, locked: ['cont', 'tplane'] },
      text: {
        de: 'Wähle den Hügel und schiebe P über den Punkt (2 | 2).',
        zh: '选择小山，把 P 移到点 (2 | 2) 的上方。',
        en: 'Choose the hill and move P above the point (2 | 2).'
      },
      goal: s => s.seen.includes('P:hill:2:2'),
      done: {
        de: 'f(2, 2) = 2 · e^(−4) ≈ 0,04. Eine e-Funktion wird nie null, aber sehr schnell sehr klein. Der Hügel ist um den Ursprung herum symmetrisch: Er hängt nur vom Abstand r = √(x² + y²) zum Ursprung ab.',
        zh: 'f(2, 2) = 2 · e^(−4) ≈ 0.04。指数函数永远不会等于零，但会很快变得非常小。这座山关于原点对称：它只与到原点的距离 r = √(x² + y²) 有关。',
        en: 'f(2, 2) = 2 · e^(−4) ≈ 0.04. An exponential never becomes zero, but very quickly becomes very small. The hill is symmetric about the origin: it depends only on the distance r = √(x² + y²) from the origin.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine [[funktion_2var]] z = f(x, y) ordnet jedem Punkt (x | y) eine Höhe zu. Ihr Graph ist eine Fläche im Raum.</li><li>Schneidet man die Fläche mit einer Ebene y = y₀ oder x = x₀, erhält man eine Kurve: eine Funktion mit nur einer Variablen.</li><li>Typische Flächen: Schüssel (Paraboloid), Sattelfläche, Hügel.</li></ul>\n\nSolche Funktionen beschreiben z. B. die Höhe eines Geländes, die Temperatur auf einer Platte oder den Gewinn in Abhängigkeit von Preis und Menge.',
        zh: '**小结**\n\n<ul><li>[[funktion_2var]] z = f(x, y) 给每个点 (x | y) 对应一个高度。它的图像是空间中的一个曲面。</li><li>用平面 y = y₀ 或 x = x₀ 截曲面，得到一条曲线：只有一个变量的函数。</li><li>典型的曲面：碗形（抛物面）、马鞍面、山丘。</li></ul>\n\n这样的函数可以描述地形的高度、平板上的温度，或者利润随价格和数量的变化。',
        en: '**Summary**\n\n<ul><li>A [[funktion_2var]] z = f(x, y) assigns a height to each point (x | y). Its graph is a surface in space.</li><li>Cutting the surface with a plane y = y₀ or x = x₀ gives a curve: a function of only one variable.</li><li>Typical surfaces: bowl (paraboloid), saddle surface, hill.</li></ul>\n\nSuch functions describe, for example, the height of terrain, the temperature on a plate or profit depending on price and quantity.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Gegeben ist f(x, y) = x · y + 1. Wie groß ist f(2, −3)?', zh: '已知 f(x, y) = x · y + 1。f(2, −3) 等于多少？', en: 'Given f(x, y) = x · y + 1. What is f(2, −3)?' },
          options: [{ de: '−5', zh: '−5', en: '−5' }, { de: '7', zh: '7', en: '7' }, { de: '−6', zh: '−6', en: '−6' }],
          answer: 0,
          explain: { de: 'f(2, −3) = 2 · (−3) + 1 = −6 + 1 = −5.', zh: 'f(2, −3) = 2 × (−3) + 1 = −6 + 1 = −5。', en: 'f(2, −3) = 2 × (−3) + 1 = −6 + 1 = −5.' }
        },
        {
          q: { de: 'Wie sieht der Graph von f(x, y) = 2x + 3y − 1 aus?', zh: 'f(x, y) = 2x + 3y − 1 的图像是什么样子？', en: 'What does the graph of f(x, y) = 2x + 3y − 1 look like?' },
          options: [{ de: 'Eine Ebene', zh: '一个平面', en: 'A plane' }, { de: 'Eine Schüssel', zh: '一只碗', en: 'A bowl' }, { de: 'Eine Gerade', zh: '一条直线', en: 'A straight line' }],
          answer: 0,
          explain: { de: 'z = 2x + 3y − 1 ist eine Ebenengleichung (2x + 3y − z = 1). Jeder Schnitt x = x₀ oder y = y₀ ist eine Gerade.', zh: 'z = 2x + 3y − 1 是平面方程（2x + 3y − z = 1）。每个截面 x = x₀ 或 y = y₀ 截出的都是直线。', en: 'z = 2x + 3y − 1 is the equation of a plane (2x + 3y − z = 1). Every cut x = x₀ or y = y₀ is a straight line.' }
        },
        {
          q: { de: 'f(x, y) = (x² + y²) / 2 wird mit der Ebene x = 1 geschnitten. Wie hoch liegt der tiefste Punkt der Schnittkurve?', zh: '用平面 x = 1 截 f(x, y) = (x² + y²) / 2。截线的最低点有多高？', en: 'f(x, y) = (x² + y²) / 2 is cut by the plane x = 1. How high is the lowest point of the cut curve?' },
          options: [{ de: '0,5', zh: '0.5', en: '0.5' }, { de: '0', zh: '0', en: '0' }, { de: '1', zh: '1', en: '1' }],
          answer: 0,
          explain: { de: 'Mit x = 1 ist z = 1/2 + y²/2. Das ist am kleinsten für y = 0: z = 0,5.', zh: 'x = 1 时 z = 1/2 + y²/2。当 y = 0 时最小：z = 0.5。', en: 'With x = 1, z = 1/2 + y²/2. This is smallest for y = 0: z = 0.5.' }
        },
        {
          q: { de: 'An welchen Punkten (x | y) hat die Sattelfläche z = (x² − y²) / 2 die Höhe 0?', zh: '马鞍面 z = (x² − y²) / 2 在哪些点 (x | y) 上高度为 0？', en: 'At which points (x | y) does the saddle surface z = (x² − y²) / 2 have height 0?' },
          options: [{ de: 'Auf den Geraden y = x und y = −x', zh: '在直线 y = x 和 y = −x 上', en: 'On the lines y = x and y = −x' }, { de: 'Nur im Ursprung', zh: '只在原点', en: 'Only at the origin' }, { de: 'Auf der x-Achse', zh: '在 x 轴上', en: 'On the x-axis' }],
          answer: 0,
          explain: { de: 'x² − y² = 0 bedeutet x² = y², also y = x oder y = −x. Entlang dieser beiden Geraden liegt die Sattelfläche genau auf Höhe 0.', zh: 'x² − y² = 0 即 x² = y²，所以 y = x 或 y = −x。沿这两条直线，马鞍面的高度正好是 0。', en: 'x² − y² = 0 means x² = y², so y = x or y = −x. Along these two lines the saddle surface lies exactly at height 0.' }
        }
      ]
    }
  ]
});
