/* I-C05 · Die vierte Dimension / 第四维 / The fourth dimension */
Lab.lesson({
  id: 'I-C05',
  requires: [{ src: 'sims/hyper3d.js', module: true }],
  sim: () => Sims.hyper3d({ mode: 'build' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'build', d: 0, s: 1, reset: true, locked: ['mode', 'd', 's'] },
      text: {
        de: 'Wir können uns keinen vierdimensionalen Raum vorstellen – aber wir können ihn **ausrechnen**, indem wir ein Muster fortsetzen.\n\nEin Punkt hat 0 Dimensionen. Verschiebt man ihn in eine Richtung, überstreicht er eine Strecke (1D). Verschiebt man die Strecke quer dazu, entsteht ein Quadrat (2D), aus dem Quadrat ein Würfel (3D). Jedes Mal wird die Figur kopiert, verschoben, und jede Ecke wird mit ihrer Kopie verbunden.',
        zh: '我们无法想象四维空间——但我们可以把它**算出来**，方法是把一个规律延续下去。\n\n点是 0 维的。把它朝一个方向移动，就扫出一条线段（1 维）。把线段朝垂直方向移动，得到正方形（2 维）；正方形再移动，得到正方体（3 维）。每一次都是把图形复制一份、移动，再把每个顶点和它的副本连起来。',
        en: 'We cannot picture a four-dimensional space – but we can **work it out** by continuing a pattern.\n\nA point has 0 dimensions. Move it in one direction and it sweeps out a segment (1D). Move the segment sideways and you get a square (2D), from the square a cube (3D). Each time the figure is copied, moved, and every corner is joined to its copy.'
      }
    },
    {
      type: 'task',
      sim: { dmax: 3, locked: ['mode'] },
      text: {
        de: 'Baue Schritt für Schritt auf: Erhöhe die Dimension und verschiebe jeweils, bis ein Würfel (3D) fertig ist. Achte in der Tabelle darauf, wie sich die Anzahlen ändern.',
        zh: '一步一步搭起来：每次提高维数再平移，直到搭好正方体（3 维）。注意表格里的数是怎样变化的。',
        en: 'Build up step by step: raise the dimension and move each time until a cube (3D) is finished. Watch in the table how the numbers change.'
      },
      goal: s => s.mode === 'build' && s.seen.includes('built-3'),
      done: {
        de: 'Die Ecken verdoppeln sich jedes Mal: 1, 2, 4, 8. Die Kanten: zweimal die alten Kanten (Original und Kopie) plus eine neue Kante pro alter Ecke – beim Würfel 2 · 4 + 4 = 12.',
        zh: '顶点数每次翻一倍：1、2、4、8。棱数：旧棱的两倍（原图和副本）再加上每个旧顶点一条新棱——正方体是 2 × 4 + 4 = 12。',
        en: 'The vertices double each time: 1, 2, 4, 8. The edges: twice the old edges (original and copy) plus one new edge per old vertex – for the cube 2 · 4 + 4 = 12.'
      }
    },
    {
      type: 'predict',
      sim: { d: 3, s: 1, locked: ['mode', 'd', 's'] },
      text: {
        de: 'Setze das Muster fort: Wie viele Kanten hat der vierdimensionale [[hyperwuerfel]]?',
        zh: '把规律延续下去：四维[[hyperwuerfel]]有多少条棱？',
        en: 'Continue the pattern: how many edges does the four-dimensional [[hyperwuerfel]] have?'
      },
      options: [
        { de: '24', zh: '24', en: '24' },
        { de: '32', zh: '32', en: '32' },
        { de: '16', zh: '16', en: '16' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { dmax: 4, locked: ['mode'] },
      text: {
        de: 'Baue den Hyperwürfel: Dimension 4, verschieben. Die vierte Richtung lässt sich nicht zeichnen – deshalb wird die Kopie, wie in einer perspektivischen Zeichnung, kleiner nach innen gesetzt.',
        zh: '搭出超立方体：维数 4，平移。第四个方向画不出来——所以像透视画法那样，把副本画得小一些，放在里面。',
        en: 'Build the hypercube: dimension 4, move. The fourth direction cannot be drawn – so, as in a perspective drawing, the copy is drawn smaller, inside.'
      },
      goal: s => s.mode === 'build' && s.seen.includes('built-4'),
      done: {
        de: '16 Ecken und 2 · 12 + 8 = **32 Kanten**. Was du siehst, ist ein „Schatten“ des Hyperwürfels im Raum – so wie eine Würfelzeichnung auf Papier der Schatten eines Würfels in der Ebene ist. Die Tabelle zeigt noch mehr: 24 Quadrate und 8 Würfel bilden seine Oberfläche.',
        zh: '16 个顶点，2 × 12 + 8 = **32 条棱**。你看到的是超立方体在空间里的"影子"——就像纸上画的正方体是正方体在平面上的影子。表格还告诉我们更多：它的表面由 24 个正方形和 8 个正方体组成。',
        en: '16 vertices and 2 · 12 + 8 = **32 edges**. What you see is a “shadow” of the hypercube in space – just as a drawing of a cube on paper is the shadow of a cube in the plane. The table shows even more: 24 squares and 8 cubes make up its surface.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'turn', alpha: 0, locked: ['mode'] },
      text: {
        de: 'Ein echter Würfel lässt sich drehen. Drehe den Hyperwürfel in der Ebene aus x-Richtung und vierter Richtung w – um etwa 180°.',
        zh: '真的正方体可以旋转。把超立方体在 x 方向和第四个方向 w 构成的平面里旋转约 180°。',
        en: 'A real cube can be turned. Turn the hypercube in the plane of the x direction and the fourth direction w – by about 180°.'
      },
      goal: s => s.mode === 'turn' && s.seen.includes('turned'),
      done: {
        de: 'Der innere (orange) Würfel wächst nach außen, der äußere (blaue) schrumpft nach innen – nach 180° haben sie die Plätze getauscht. Im Hyperwürfel sind alle 8 Würfel gleich groß; nur im Schatten sehen sie verschieden und verzerrt aus – so wie bei einer Würfelzeichnung die hintere Fläche kleiner wirkt.',
        zh: '里面的（橙色）正方体向外长大，外面的（蓝色）向里缩小——转过 180° 后，它们互换了位置。在超立方体里 8 个正方体一样大；只是在影子里看起来大小不同、被扭曲了——就像画正方体时后面的面显得更小。',
        en: 'The inner (orange) cube grows outwards, the outer (blue) one shrinks inwards – after 180° they have swapped places. In the hypercube all 8 cubes are the same size; only in the shadow do they look different and distorted – just as the back face looks smaller in a drawing of a cube.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'net', t: 0, locked: ['mode'] },
      text: {
        de: 'Ein Würfel lässt sich zu einem Netz aus 6 Quadraten aufklappen. Breite das Netz des Hyperwürfels aus.',
        zh: '正方体可以展开成由 6 个正方形组成的展开图。把超立方体的展开图摊开。',
        en: 'A cube can be unfolded into a net of 6 squares. Spread out the net of the hypercube.'
      },
      goal: s => s.mode === 'net' && s.seen.includes('net'),
      done: {
        de: 'Das Netz besteht aus **8 Würfeln**. Um es wieder zum Hyperwürfel zusammenzufalten, müsste man die Würfel in die vierte Richtung klappen – so wie man ein Würfelnetz nur falten kann, wenn man die Ebene verlässt. Wesen, die in einer flachen Ebene leben, könnten ein Würfelnetz genauso wenig falten wie wir dieses.',
        zh: '这个展开图由 **8 个正方体**组成。要把它折回超立方体，得把这些正方体朝第四个方向折——就像只有离开平面才能把正方体的展开图折起来。生活在平面里的生物没法折正方体的展开图，就像我们没法折这个一样。',
        en: 'The net consists of **8 cubes**. To fold it back into the hypercube you would have to fold the cubes into the fourth direction – just as a cube net can only be folded by leaving the plane. Beings living in a flat plane could no more fold a cube net than we can fold this one.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Ecken hat ein fünfdimensionaler Würfel?', zh: '五维立方体有多少个顶点？', en: 'How many vertices does a five-dimensional cube have?' },
          options: [{ de: '20', zh: '20', en: '20' }, { de: '25', zh: '25', en: '25' }, { de: '32', zh: '32', en: '32' }],
          answer: 2,
          explain: { de: 'Mit jeder Dimension verdoppeln sich die Ecken: 1, 2, 4, 8, 16, 32.', zh: '每增加一维，顶点数翻一倍：1、2、4、8、16、32。', en: 'With each dimension the vertices double: 1, 2, 4, 8, 16, 32.' }
        },
        {
          q: { de: 'Von wie vielen Würfeln wird der Hyperwürfel begrenzt?', zh: '超立方体由几个正方体围成？', en: 'How many cubes bound the hypercube?' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }, { de: '16', zh: '16', en: '16' }],
          answer: 1,
          explain: { de: 'Ein Quadrat hat 2 · 2 = 4 Randstrecken, ein Würfel 2 · 3 = 6 Randquadrate, der Hyperwürfel 2 · 4 = 8 Randwürfel – je zwei pro Richtung.', zh: '正方形有 2 × 2 = 4 条边，正方体有 2 × 3 = 6 个面，超立方体有 2 × 4 = 8 个正方体——每个方向两个。', en: 'A square has 2 · 2 = 4 boundary segments, a cube 2 · 3 = 6 boundary squares, the hypercube 2 · 4 = 8 boundary cubes – two per direction.' }
        },
        {
          q: { de: 'Warum sehen die Würfel im Bild des Hyperwürfels verschieden groß aus?', zh: '为什么超立方体的图里，各个正方体看起来大小不同？', en: 'Why do the cubes in the picture of the hypercube look different in size?' },
          options: [{ de: 'Weil sie wirklich verschieden groß sind.', zh: '因为它们真的大小不同。', en: 'Because they really are different sizes.' }, { de: 'Weil das Bild nur ein Schatten (eine Projektion) im Raum ist.', zh: '因为这张图只是空间里的影子（投影）。', en: 'Because the picture is only a shadow (a projection) in space.' }, { de: 'Weil der Hyperwürfel sich dauernd verformt.', zh: '因为超立方体一直在变形。', en: 'Because the hypercube keeps changing shape.' }],
          answer: 1,
          explain: { de: 'Alle 8 Würfel sind gleich groß. Die Projektion in drei Dimensionen verzerrt sie – wie die Zeichnung eines Würfels die hintere Fläche kleiner zeigt.', zh: '8 个正方体一样大。投影到三维时被扭曲了——就像正方体的画把后面的面画得更小。', en: 'All 8 cubes are the same size. Projecting into three dimensions distorts them – like a drawing of a cube that shows the back face smaller.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'turn', alpha: 30, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine Dimension mehr: Figur kopieren, in eine neue Richtung verschieben, Ecken verbinden.</li><li>Ecken verdoppeln sich (1, 2, 4, 8, 16); Kanten: 2 · alte Kanten + alte Ecken (0, 1, 4, 12, 32).</li><li>Der [[hyperwuerfel]] hat 16 Ecken, 32 Kanten, 24 Quadrate und 8 Würfel als Oberfläche.</li><li>Wir sehen nur Schatten davon – so wie eine Würfelzeichnung ein Schatten des Würfels ist. Rechnen kann man trotzdem genau.</li></ul>',
        zh: '**小结**\n\n<ul><li>多一维：把图形复制，朝新方向移动，连接顶点。</li><li>顶点数翻倍（1、2、4、8、16）；棱数 = 2 × 旧棱数 + 旧顶点数（0、1、4、12、32）。</li><li>[[hyperwuerfel]]有 16 个顶点、32 条棱、24 个正方形，表面由 8 个正方体组成。</li><li>我们只能看到它的影子——就像正方体的画是正方体的影子。但照样可以精确计算。</li></ul>',
        en: '**Summary**\n\n<ul><li>One more dimension: copy the figure, move it in a new direction, join the corners.</li><li>Vertices double (1, 2, 4, 8, 16); edges: 2 · old edges + old vertices (0, 1, 4, 12, 32).</li><li>The [[hyperwuerfel]] has 16 vertices, 32 edges, 24 squares and 8 cubes as its surface.</li><li>We only see shadows of it – just as a drawing of a cube is a shadow of the cube. Yet we can calculate exactly.</li></ul>'
      }
    }
  ]
});
