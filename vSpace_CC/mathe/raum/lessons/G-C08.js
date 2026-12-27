/* G-C08 · Die fünf platonischen Körper / 五种正多面体 / The five Platonic solids */
Lab.lesson({
  id: 'G-C08',
  requires: [{ src: 'sims/plat3d.js', module: true }],
  sim: () => Sims.plat3d({ p: 4, n: 3, fold: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { p: 4, n: 3, fold: 1, reset: true, locked: ['p', 'n', 'fold'] },
      text: {
        de: 'Ein Würfel ist besonders regelmäßig: Alle Flächen sind gleiche regelmäßige Vielecke (Quadrate), an jeder Ecke treffen gleich viele Flächen zusammen (3), und nichts ist nach innen eingedellt (er ist **konvex**). Einen solchen Körper nennt man einen [[platonisch|platonischen Körper]].\n\nWie viele solche Körper gibt es? Wir bauen sie Ecke für Ecke.',
        zh: '正方体特别规整：所有的面都是相同的正多边形（正方形），每个顶点处汇聚的面数也相同（3 个），而且没有往里凹的地方（它是**凸**的）。这样的立体叫做[[platonisch]]。\n\n这样的立体一共有多少种？我们一个顶点一个顶点地来搭。',
        en: 'A cube is especially regular: all its faces are equal regular polygons (squares), the same number of faces meets at every corner (3), and nothing is dented inwards (it is **convex**). Such a solid is called a [[platonisch]].\n\nHow many such solids are there? We build them corner by corner.'
      }
    },
    {
      type: 'task',
      sim: { p: 3, n: 3, nmax: 5, fold: 0, locked: ['p'] },
      text: {
        de: 'Drei gleichseitige Dreiecke liegen flach um eine Ecke – es bleibt eine Lücke. Klappe sie zusammen, bis die Lücke zu ist. Probiere dasselbe mit 4 und mit 5 Dreiecken an einer Ecke.',
        zh: '三个等边三角形平放在一个顶点周围——留下一个缺口。把它们往上折，直到缺口合上。再用一个顶点处 4 个、5 个三角形试一试。',
        en: 'Three equilateral triangles lie flat around a corner – a gap is left. Fold them up until the gap closes. Try the same with 4 and with 5 triangles at a corner.'
      },
      goal: s => ['tetra', 'okta', 'ikosa'].every(x => s.seen.includes(x)),
      done: {
        de: 'Mit 3, 4 und 5 Dreiecken pro Ecke entstehen das **Tetraeder** (4 Flächen), das **Oktaeder** (8) und das **Ikosaeder** (20). Die Lücke ist nötig: Nur wenn die Winkel an der Ecke zusammen weniger als 360° ergeben, kann man die Flächen hochklappen.',
        zh: '每个顶点 3 个、4 个、5 个三角形，分别得到**正四面体**（4 个面）、**正八面体**（8 个）和**正二十面体**（20 个）。缺口是必须的：只有顶点处的角加起来小于 360°，才能把面折起来。',
        en: 'With 3, 4 and 5 triangles per corner you get the **tetrahedron** (4 faces), the **octahedron** (8) and the **icosahedron** (20). The gap is essential: only if the angles at the corner add up to less than 360° can the faces be folded up.'
      }
    },
    {
      type: 'predict',
      sim: { p: 3, n: 5, fold: 0, locked: ['p', 'n', 'fold'] },
      text: {
        de: 'Fünf Dreiecke an einer Ecke ergeben 5 · 60° = 300°. Was passiert, wenn man **sechs** gleichseitige Dreiecke um eine Ecke legt?',
        zh: '一个顶点处 5 个三角形，角度和是 5 × 60° = 300°。如果在一个顶点周围放**六个**等边三角形，会怎样？',
        en: 'Five triangles at a corner give 5 · 60° = 300°. What happens if you put **six** equilateral triangles around a corner?'
      },
      options: [
        { de: 'Man kann sie zu einer noch spitzeren Ecke hochklappen.', zh: '能折成一个更尖的顶点。', en: 'They can be folded up into an even sharper corner.' },
        { de: 'Sie füllen die Ebene genau aus und lassen sich nicht hochklappen.', zh: '它们正好铺满平面，折不起来。', en: 'They fill the plane exactly and cannot be folded up.' },
        { de: 'Sie überlappen sich.', zh: '它们会互相重叠。', en: 'They overlap.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { p: 3, n: 6, fold: 0, locked: [] },
      text: {
        de: 'Prüfe es nach. Probiere danach Quadrate, Fünfecke und Sechsecke mit verschiedenen Anzahlen an einer Ecke. Finde die zwei platonischen Körper, die nicht aus Dreiecken bestehen.',
        zh: '验证一下。然后试试正方形、五边形和六边形，每个顶点放不同的个数。找出不是由三角形组成的那两种正多面体。',
        en: 'Check it. Then try squares, pentagons and hexagons with different numbers at a corner. Find the two Platonic solids that are not made of triangles.'
      },
      goal: s => s.seen.includes('wuerfel') && s.seen.includes('dodeka') && s.seen.includes('6-3'),
      done: {
        de: '3 Quadrate (270°) ergeben den **Würfel**, 3 Fünfecke (324°) das **Dodekaeder** mit 12 Flächen. 4 Quadrate oder 3 Sechsecke ergeben genau 360° – sie liegen flach wie Fliesen. Mehr Flächen an einer Ecke überlappen sich sogar.',
        zh: '3 个正方形（270°）得到**正方体**，3 个正五边形（324°）得到有 12 个面的**正十二面体**。4 个正方形或 3 个正六边形正好是 360°——像地砖一样平铺。一个顶点处面再多就会重叠。',
        en: '3 squares (270°) give the **cube**, 3 pentagons (324°) the **dodecahedron** with 12 faces. 4 squares or 3 hexagons make exactly 360° – they lie flat like tiles. More faces at a corner even overlap.'
      }
    },
    {
      type: 'explain',
      sim: { p: 5, n: 3, fold: 1, all: true, locked: [] },
      text: {
        de: 'Damit ist alles gezählt. An einer Ecke müssen **mindestens 3** Flächen zusammenkommen, und ihre Winkel müssen zusammen **weniger als 360°** ergeben:\n\n<ul><li>Dreiecke (60°): 3, 4 oder 5 → Tetraeder, Oktaeder, Ikosaeder</li><li>Quadrate (90°): nur 3 → Würfel</li><li>Fünfecke (108°): nur 3 → Dodekaeder</li><li>Sechsecke (120°): schon 3 · 120° = 360° – nichts mehr möglich, Vielecke mit noch mehr Ecken erst recht nicht.</li></ul>Es gibt also **genau fünf** platonische Körper – das wusste man schon im antiken Griechenland.',
        zh: '这样就数完了。一个顶点处**至少要有 3 个**面，而且它们的角加起来必须**小于 360°**：\n\n<ul><li>三角形（60°）：3、4 或 5 个 → 正四面体、正八面体、正二十面体</li><li>正方形（90°）：只能 3 个 → 正方体</li><li>正五边形（108°）：只能 3 个 → 正十二面体</li><li>正六边形（120°）：3 × 120° 已经是 360°——不行了，边数更多的多边形就更不行了。</li></ul>所以正多面体**正好有五种**——古希腊人就已经知道了。',
        en: 'That completes the count. At least **3** faces must meet at a corner, and their angles must add up to **less than 360°**:\n\n<ul><li>Triangles (60°): 3, 4 or 5 → tetrahedron, octahedron, icosahedron</li><li>Squares (90°): only 3 → cube</li><li>Pentagons (108°): only 3 → dodecahedron</li><li>Hexagons (120°): 3 · 120° is already 360° – nothing works, and polygons with even more corners are worse.</li></ul>So there are **exactly five** Platonic solids – this was already known in ancient Greece.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum gibt es keinen platonischen Körper, bei dem 4 Quadrate an jeder Ecke zusammentreffen?', zh: '为什么没有每个顶点处汇聚 4 个正方形的正多面体？', en: 'Why is there no Platonic solid with 4 squares meeting at each corner?' },
          options: [{ de: 'Weil 4 · 90° = 360° ist – die Quadrate liegen flach.', zh: '因为 4 × 90° = 360°——正方形平铺在一起。', en: 'Because 4 · 90° = 360° – the squares lie flat.' }, { de: 'Weil ein Körper höchstens 6 Flächen haben kann.', zh: '因为一个立体最多只能有 6 个面。', en: 'Because a solid can have at most 6 faces.' }, { de: 'Weil Quadrate keine gleichen Winkel haben.', zh: '因为正方形的角不相等。', en: 'Because squares do not have equal angles.' }],
          answer: 0,
          explain: { de: 'Eine Ecke braucht eine Winkelsumme unter 360°. Mit genau 360° bleibt keine Lücke zum Hochklappen.', zh: '构成顶点需要角度和小于 360°。正好 360° 就没有缺口可以往上折了。', en: 'A corner needs an angle sum below 360°. With exactly 360° there is no gap left to fold up.' }
        },
        {
          q: { de: 'Ein Fußball besteht aus Fünfecken und Sechsecken. Ist er (als Vielflächner) ein platonischer Körper?', zh: '足球由五边形和六边形组成。（作为多面体）它是正多面体吗？', en: 'A football is made of pentagons and hexagons. Is it (as a polyhedron) a Platonic solid?' },
          options: [{ de: 'Ja, weil alle Flächen regelmäßig sind.', zh: '是，因为所有的面都是正多边形。', en: 'Yes, because all faces are regular.' }, { de: 'Nein, weil seine Flächen nicht alle gleich sind.', zh: '不是，因为它的面不全相同。', en: 'No, because its faces are not all the same.' }, { de: 'Ja, weil an jeder Ecke 3 Flächen zusammentreffen.', zh: '是，因为每个顶点处都汇聚 3 个面。', en: 'Yes, because 3 faces meet at every corner.' }],
          answer: 1,
          explain: { de: 'Bei einem platonischen Körper sind alle Flächen gleich. Der Fußball mischt zwei Sorten – er ist ein archimedischer Körper.', zh: '正多面体的所有面都相同。足球混用了两种面——它是阿基米德多面体。', en: 'In a Platonic solid all faces are the same. The football mixes two kinds – it is an Archimedean solid.' }
        },
        {
          q: { de: 'Das Ikosaeder hat 20 Dreiecke als Flächen. Wie viele Kanten hat es?', zh: '正二十面体有 20 个三角形面。它有多少条棱？', en: 'The icosahedron has 20 triangles as faces. How many edges does it have?' },
          options: [{ de: '30', zh: '30', en: '30' }, { de: '40', zh: '40', en: '40' }, { de: '60', zh: '60', en: '60' }],
          answer: 0,
          explain: { de: '20 Dreiecke haben zusammen 60 Seiten, aber jede Kante gehört zu zwei Dreiecken: 60 : 2 = 30.', zh: '20 个三角形一共有 60 条边，但每条棱属于两个三角形：60 ÷ 2 = 30。', en: '20 triangles have 60 sides together, but every edge belongs to two triangles: 60 : 2 = 30.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { p: 3, n: 5, fold: 1, all: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[platonisch]]: konvex, alle Flächen gleiche regelmäßige Vielecke, an jeder Ecke gleich viele.</li><li>An einer Ecke: mindestens 3 Flächen, Winkelsumme unter 360°.</li><li>Deshalb gibt es genau fünf: Tetraeder, Oktaeder, Ikosaeder, Würfel, Dodekaeder.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[platonisch]]：凸的，所有的面都是相同的正多边形，每个顶点处的面数相同。</li><li>一个顶点处：至少 3 个面，角度和小于 360°。</li><li>所以正好有五种：正四面体、正八面体、正二十面体、正方体、正十二面体。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[platonisch]]: convex, all faces equal regular polygons, the same number at every corner.</li><li>At a corner: at least 3 faces, angle sum below 360°.</li><li>So there are exactly five: tetrahedron, octahedron, icosahedron, cube, dodecahedron.</li></ul>'
      }
    }
  ]
});
