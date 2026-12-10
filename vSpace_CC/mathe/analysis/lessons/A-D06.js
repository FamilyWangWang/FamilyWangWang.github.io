/* A-D06 · Höhenlinien / 等高线 / Contour lines */
Lab.lesson({
  id: 'A-D06',
  requires: [{ src: 'sims/surf3d.js', module: true }],
  sim: () => Sims.surf3d({ fn: 'hill', x0: 0, y0: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { fn: 'hill', x0: 0, y0: 0, cuts: false, cont: false, tplane: false, sk: 'map', locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Auf einer Wanderkarte kann man kein Gebirge in 3D zeichnen. Stattdessen verbindet man alle Punkte gleicher Höhe zu einer Linie: einer [[hoehenlinie]]. Für eine Funktion z = f(x, y) ist die Höhenlinie zur Höhe c die Menge aller Punkte (x | y) mit\n\n<span class="formula">f(x, y) = c</span>\n\nMan schneidet die Fläche waagerecht in der Höhe c und projiziert die Schnittkurve senkrecht nach unten auf die Grundfläche.\n\nUnser Beispiel ist der Hügel z = 2 · e^(−(x² + y²)/2).',
        zh: '在登山地图上没法画出立体的山。人们把所有高度相同的点连成一条线：[[hoehenlinie]]。对于函数 z = f(x, y)，高度 c 的等高线是满足\n\n<span class="formula">f(x, y) = c</span>\n\n的所有点 (x | y) 组成的集合。也就是在高度 c 处水平地截曲面，再把截线竖直向下投影到底面上。\n\n我们的例子是山丘 z = 2 · e^(−(x² + y²)/2)。',
        en: 'A hiking map cannot show mountains in 3D. Instead, all points of the same height are joined into a line: a [[hoehenlinie]]. For a function z = f(x, y), the contour line at height c is the set of all points (x | y) with\n\n<span class="formula">f(x, y) = c</span>\n\nThe surface is cut horizontally at height c, and the cut curve is projected straight down onto the ground.\n\nOur example is the hill z = 2 · e^(−(x² + y²)/2).'
      }
    },
    {
      type: 'task',
      sim: { fn: 'hill', x0: 0, y0: 0, cont: false, reset: true, locked: ['fn', 'x0', 'y0', 'cuts', 'tplane'] },
      text: {
        de: 'Schalte die Höhenlinien ein. Sie sind auf der Fläche (schwarz) und darunter auf dem Boden (violett) gezeichnet, in Höhenschritten von 0,25. Dreh die Ansicht und sieh dir auch die Karte in der Skizze an.',
        zh: '打开等高线。等高线画在曲面上（黑色），也画在下面的底面上（紫色），高度间隔为 0.25。旋转视角，也看看示意图中的地图。',
        en: 'Switch on the contour lines. They are drawn on the surface (black) and below on the floor (violet), in height steps of 0.25. Turn the view and also look at the map in the sketch.'
      },
      goal: s => s.seen.includes('c:hill'),
      done: {
        de: 'Die Höhenlinien des Hügels sind Kreise um den Gipfel. Der Gipfel (z = 2) liegt in der Mitte des innersten Kreises.',
        zh: '这座山的等高线是围绕山顶的同心圆。山顶（z = 2）位于最里面那个圆的中心。',
        en: 'The contour lines of the hill are circles around the summit. The summit (z = 2) lies in the middle of the innermost circle.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'hill', x0: 0, y0: 0, cont: true, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Die Höhenlinien sind in **gleichen Höhenabständen** gezeichnet. Wo ist der Hang am steilsten?',
        zh: '等高线是按**相同的高度间隔**画的。山坡在哪里最陡？',
        en: 'The contour lines are drawn at **equal height intervals**. Where is the slope steepest?'
      },
      options: [
        { de: 'Wo die Höhenlinien dicht beieinander liegen', zh: '等高线挨得很密的地方', en: 'Where the contour lines lie close together' },
        { de: 'Wo die Höhenlinien weit auseinander liegen', zh: '等高线相隔很远的地方', en: 'Where the contour lines lie far apart' },
        { de: 'Das kann man an den Höhenlinien nicht erkennen', zh: '从等高线上看不出来', en: 'This cannot be seen from the contour lines' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { fn: 'hill', x0: 0, y0: 0, cont: true, reset: true, locked: ['fn', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Schiebe P vom Gipfel (0 | 0) entlang der x-Achse bis (2 | 0). Achte darauf, wo die Höhenlinien am dichtesten liegen und wo die Fläche am steilsten ist.',
        zh: '把 P 从山顶 (0 | 0) 沿 x 轴移到 (2 | 0)。注意等高线在哪里最密，曲面在哪里最陡。',
        en: 'Move P from the summit (0 | 0) along the x-axis to (2 | 0). Notice where the contour lines are densest and where the surface is steepest.'
      },
      goal: s => s.seen.includes('P:hill:2:0'),
      done: {
        de: 'Die Kreise haben die Radien 0,52; 0,76; 0,97; 1,18; 1,40; 1,67 (für die Höhen 1,75 bis 0,5). Am dichtesten liegen sie etwa im Abstand 1 vom Gipfel, und genau dort ist der Hang am steilsten. Oben am Gipfel und weit draußen ist er flach: Dort liegen die Linien weit auseinander.',
        zh: '这些圆的半径是 0.52、0.76、0.97、1.18、1.40、1.67（对应高度 1.75 到 0.5）。它们在离山顶约 1 的地方最密，那里的山坡也正好最陡。在山顶和很远的地方坡很平：那里的线相隔很远。',
        en: 'The circles have radii 0.52, 0.76, 0.97, 1.18, 1.40, 1.67 (for the heights 1.75 down to 0.5). They are densest at a distance of about 1 from the summit, and exactly there the slope is steepest. At the top and far out it is flat: there the lines lie far apart.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'hill', x0: 0, y0: 0, cont: false, locked: ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Jetzt die Schüssel z = (x² + y²) / 2 mit den Höhenlinien zu den Höhen 0,5; 1; 1,5; 2. Wie sehen sie aus?',
        zh: '现在看碗形曲面 z = (x² + y²) / 2 在高度 0.5、1、1.5、2 处的等高线。它们是什么样子？',
        en: 'Now the bowl z = (x² + y²) / 2 with the contour lines at the heights 0.5, 1, 1.5, 2. What do they look like?'
      },
      options: [
        { de: 'Kreise, deren Abstand nach außen kleiner wird', zh: '圆，越往外相邻两圆的间距越小', en: 'Circles whose spacing gets smaller outwards' },
        { de: 'Kreise mit überall gleichem Abstand', zh: '间距处处相等的圆', en: 'Circles with the same spacing everywhere' },
        { de: 'Parallele Geraden', zh: '平行直线', en: 'Parallel straight lines' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { fn: 'hill', x0: 0, y0: 0, cont: true, reset: true, locked: ['x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Wähle die Schüssel z = (x² + y²) / 2 und sieh dir ihre Höhenlinien an.',
        zh: '选择碗形曲面 z = (x² + y²) / 2，观察它的等高线。',
        en: 'Choose the bowl z = (x² + y²) / 2 and look at its contour lines.'
      },
      goal: s => s.seen.includes('c:bowl'),
      done: {
        de: 'Aus (x² + y²) / 2 = c folgt x² + y² = 2c: Kreise mit Radius √(2c), also 1; 1,41; 1,73; 2. Die Abstände werden nach außen kleiner, weil die Schüssel nach außen immer steiler wird.',
        zh: '由 (x² + y²) / 2 = c 得 x² + y² = 2c：半径为 √(2c) 的圆，即 1、1.41、1.73、2。越往外间距越小，因为碗壁越往外越陡。',
        en: 'From (x² + y²) / 2 = c follows x² + y² = 2c: circles with radius √(2c), i.e. 1, 1.41, 1.73, 2. The spacing gets smaller outwards because the bowl gets steeper and steeper outwards.'
      }
    },
    {
      type: 'task',
      sim: { fn: 'bowl', x0: 0, y0: 0, cont: true, reset: true, locked: ['x0', 'y0', 'cuts', 'cont', 'tplane'] },
      text: {
        de: 'Und die Sattelfläche z = (x² − y²) / 2? Wähle sie und betrachte die Karte.',
        zh: '那马鞍面 z = (x² − y²) / 2 呢？选择它，看看地图。',
        en: 'And the saddle surface z = (x² − y²) / 2? Choose it and look at the map.'
      },
      goal: s => s.seen.includes('c:saddle'),
      done: {
        de: 'Die Höhenlinien sind **Hyperbeln** (x² − y² = 2c). Die Linie zur Höhe 0 besteht aus den zwei Geraden y = x und y = −x, die sich im Ursprung kreuzen. Solche sich kreuzenden Höhenlinien sind typisch für einen Sattel, z. B. einen Gebirgspass: Links und rechts geht es bergauf, vorne und hinten bergab.',
        zh: '等高线是**双曲线**（x² − y² = 2c）。高度为 0 的等高线由两条直线 y = x 和 y = −x 组成，它们在原点相交。这种相交的等高线是鞍部的典型特征，比如山口：左右两边是上坡，前后两边是下坡。',
        en: 'The contour lines are **hyperbolas** (x² − y² = 2c). The line at height 0 consists of the two lines y = x and y = −x, which cross at the origin. Crossing contour lines like these are typical of a saddle, e.g. a mountain pass: to the left and right it goes uphill, to the front and back downhill.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine [[hoehenlinie]] verbindet alle Punkte mit f(x, y) = c. Die Karte aller Höhenlinien beschreibt die Fläche vollständig in 2D.</li><li>Bei gleichen Höhenabständen gilt: dichte Linien → steil, weite Linien → flach.</li><li>Der steilste Weg bergauf verläuft immer **senkrecht** zu den Höhenlinien. Entlang einer Höhenlinie geht es weder bergauf noch bergab.</li><li>Höhenlinien zu verschiedenen Höhen können sich nicht schneiden, weil jeder Punkt nur eine Höhe hat. Eine Höhenlinie kann sich aber selbst kreuzen, wie am Sattel.</li></ul>\n\nAuch Wetterkarten (Linien gleichen Luftdrucks, die Isobaren) und Temperaturkarten (Isothermen) sind solche Höhenlinienbilder.',
        zh: '**小结**\n\n<ul><li>[[hoehenlinie]]把所有满足 f(x, y) = c 的点连起来。所有等高线组成的地图在二维中完整地描述了曲面。</li><li>高度间隔相等时：线密 → 陡，线疏 → 平。</li><li>上坡最陡的路总是与等高线**垂直**。沿着等高线走既不上坡也不下坡。</li><li>不同高度的等高线不会相交，因为每个点只有一个高度。但一条等高线可以自己相交，比如在鞍部。</li></ul>\n\n天气图（等压线）和温度图（等温线）也是这样的等高线图。',
        en: '**Summary**\n\n<ul><li>A [[hoehenlinie]] joins all points with f(x, y) = c. The map of all contour lines describes the surface completely in 2D.</li><li>With equal height intervals: dense lines → steep, wide lines → flat.</li><li>The steepest way uphill always runs **perpendicular** to the contour lines. Along a contour line it goes neither up nor down.</li><li>Contour lines for different heights cannot cross, because each point has only one height. A single contour line can cross itself, though, as at the saddle.</li></ul>\n\nWeather maps (lines of equal air pressure, isobars) and temperature maps (isotherms) are such contour pictures too.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Form haben die Höhenlinien von f(x, y) = x + y?', zh: 'f(x, y) = x + y 的等高线是什么形状？', en: 'What shape are the contour lines of f(x, y) = x + y?' },
          options: [{ de: 'Parallele Geraden', zh: '平行直线', en: 'Parallel straight lines' }, { de: 'Kreise', zh: '圆', en: 'Circles' }, { de: 'Hyperbeln', zh: '双曲线', en: 'Hyperbolas' }],
          answer: 0,
          explain: { de: 'x + y = c heißt y = c − x: Geraden mit der Steigung −1, für jedes c eine andere, alle parallel. Der Graph ist eine schräge Ebene.', zh: 'x + y = c 即 y = c − x：斜率为 −1 的直线，每个 c 对应一条，全都平行。图像是一个倾斜的平面。', en: 'x + y = c means y = c − x: lines with slope −1, a different one for each c, all parallel. The graph is a tilted plane.' }
        },
        {
          q: { de: 'Welchen Radius hat die Höhenlinie zur Höhe 2 von f(x, y) = (x² + y²) / 2?', zh: 'f(x, y) = (x² + y²) / 2 在高度 2 处的等高线半径是多少？', en: 'What is the radius of the contour line at height 2 of f(x, y) = (x² + y²) / 2?' },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }, { de: '√2', zh: '√2', en: '√2' }],
          answer: 0,
          explain: { de: '(x² + y²) / 2 = 2 ergibt x² + y² = 4, also einen Kreis mit Radius 2.', zh: '(x² + y²) / 2 = 2 得 x² + y² = 4，即半径为 2 的圆。', en: '(x² + y²) / 2 = 2 gives x² + y² = 4, a circle with radius 2.' }
        },
        {
          q: { de: 'Auf einer Wanderkarte (Höhenlinien alle 20 m) liegen die Linien an einer Stelle sehr dicht. Was bedeutet das?', zh: '一张登山地图（每隔 20 m 一条等高线）上某处的线非常密。这说明什么？', en: 'On a hiking map (contour lines every 20 m) the lines are very dense at one place. What does that mean?' },
          options: [{ de: 'Das Gelände ist dort sehr steil.', zh: '那里地形很陡。', en: 'The terrain is very steep there.' }, { de: 'Das Gelände ist dort besonders hoch.', zh: '那里地势特别高。', en: 'The terrain is especially high there.' }, { de: 'Das Gelände ist dort flach.', zh: '那里地形平坦。', en: 'The terrain is flat there.' }],
          answer: 0,
          explain: { de: 'Auf kurzer waagerechter Strecke werden viele 20-m-Stufen überwunden: Der Hang ist steil. Über die absolute Höhe sagt die Dichte nichts.', zh: '在很短的水平距离内跨越了很多个 20 m 的台阶：山坡很陡。线的疏密与绝对高度无关。', en: 'Many 20 m steps are climbed over a short horizontal distance: the slope is steep. The density says nothing about the absolute height.' }
        },
        {
          q: { de: 'Können sich zwei Höhenlinien zu verschiedenen Höhen schneiden?', zh: '两条不同高度的等高线能相交吗？', en: 'Can two contour lines for different heights intersect?' },
          options: [{ de: 'Nein, jeder Punkt hat nur eine Höhe.', zh: '不能，每个点只有一个高度。', en: 'No, each point has only one height.' }, { de: 'Ja, an jedem Sattelpunkt.', zh: '能，在每个鞍点处。', en: 'Yes, at every saddle point.' }, { de: 'Ja, an steilen Stellen.', zh: '能，在陡的地方。', en: 'Yes, at steep places.' }],
          answer: 0,
          explain: { de: 'Ein Schnittpunkt müsste gleichzeitig zwei verschiedene Höhen haben, aber f(x, y) ist eindeutig. Am Sattel kreuzt sich nur eine einzige Höhenlinie mit sich selbst.', zh: '交点必须同时有两个不同的高度，但 f(x, y) 的值是唯一的。在鞍点处只是同一条等高线自己相交。', en: 'An intersection point would have to have two different heights at once, but f(x, y) is unique. At the saddle only one single contour line crosses itself.' }
        }
      ]
    }
  ]
});
