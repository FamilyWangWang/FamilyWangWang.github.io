/* G-D01 · Kegelschnitte und Dandelin-Kugeln / 圆锥曲线与丹德林球 / Conic sections and Dandelin spheres */
Lab.lesson({
  id: 'G-D01',
  requires: [{ src: 'sims/conic3d.js', module: true }],
  sim: () => Sims.conic3d({ mode: 'cut' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'cut', beta: 0, e: 0.2, hide: false, reset: true, locked: ['mode', 'beta'] },
      text: {
        de: 'Ein Doppelkegel: zwei [[kegel]] mit gemeinsamer Spitze, ihre Mantellinien bilden mit der Achse 30°. Wir schneiden ihn mit einer Ebene.\n\nSteht die Ebene waagrecht, ist der Schnitt ein **Kreis** – wie der Lichtkegel einer Taschenlampe, die senkrecht auf den Boden leuchtet. Du kannst den Abstand der Ebene von der Spitze verändern.',
        zh: '一个双圆锥：两个顶点相连的[[kegel]]，母线与轴成 30°。我们用一个平面去截它。\n\n平面水平时，截线是一个**圆**——就像手电筒垂直照在地面上的光斑。你可以改变平面到顶点的距离。',
        en: 'A double cone: two [[kegel]]s sharing their apex, the generators make 30° with the axis. We cut it with a plane.\n\nIf the plane is horizontal, the section is a **circle** – like the beam of a torch shining straight down on the floor. You can change the distance of the plane from the apex.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'cut', beta: 20, e: 0.2, hide: true, locked: ['mode', 'beta', 'e'] },
      text: {
        de: 'Jetzt ist die Ebene um 20° gekippt. Welche Form hat die Schnittkurve?',
        zh: '现在平面倾斜了 20°。截线是什么形状？',
        en: 'Now the plane is tilted by 20°. What shape is the curve of intersection?'
      },
      options: [
        { de: 'Ein Kreis, nur verschoben', zh: '还是圆，只是移了位置', en: 'A circle, just shifted' },
        { de: 'Eine Ellipse – ein in die Länge gezogenes Oval', zh: '椭圆——一个被拉长的卵形', en: 'An ellipse – a stretched oval' },
        { de: 'Eine Kurve mit zwei offenen Enden', zh: '一条两端敞开的曲线', en: 'A curve with two open ends' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'cut', beta: 20, e: 0.2, hide: false, locked: ['mode'] },
      text: {
        de: 'Kippe die Ebene immer weiter. Finde eine [[ellipse]], eine [[parabel]] und eine [[hyperbel]].',
        zh: '把平面越倾越斜。找出[[ellipse]]、[[parabel]]和[[hyperbel]]。',
        en: 'Tilt the plane further and further. Find an [[ellipse]], a [[parabel]] and a [[hyperbel]].'
      },
      goal: s => ['ellipse', 'parabola', 'hyperbola'].every(x => s.seen.includes(x)),
      done: {
        de: 'Es kommt nur darauf an, wie steil die Ebene im Vergleich zu den Mantellinien ist. Die Mantellinien sind um 60° gegen die Waagrechte geneigt:\n\n<ul><li>β < 60°: geschlossene Kurve, **Ellipse** (β = 0: Kreis)</li><li>β = 60°: Ebene parallel zu einer Mantellinie, **Parabel** – sie öffnet sich ohne Ende</li><li>β > 60°: die Ebene trifft beide Kegel, **Hyperbel** mit zwei Ästen</li></ul>',
        zh: '关键只在于平面和母线相比有多陡。母线与水平面成 60°：\n\n<ul><li>β < 60°：闭合曲线，**椭圆**（β = 0：圆）</li><li>β = 60°：平面平行于一条母线，**抛物线**——无限地张开</li><li>β > 60°：平面截到两个圆锥，**双曲线**，有两支</li></ul>',
        en: 'All that matters is how steep the plane is compared with the generators. The generators are tilted by 60° against the horizontal:\n\n<ul><li>β < 60°: closed curve, **ellipse** (β = 0: circle)</li><li>β = 60°: plane parallel to a generator, **parabola** – it opens up without end</li><li>β > 60°: the plane meets both cones, **hyperbola** with two branches</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'dand', beta: 30, e: 0.12, theta: 0, hide: false, locked: ['mode', 'theta'] },
      text: {
        de: 'Die Ellipse hat zwei besondere Punkte, die [[brennpunkt]]e F₁ und F₂. 1822 fand Germinal Dandelin einen schönen Weg, sie im Kegel zu sehen:\n\nZwei Kugeln passen genau in den Kegel und berühren die Ebene – eine oberhalb, eine unterhalb. Die Berührpunkte mit der Ebene sind die Brennpunkte. Jede Kugel berührt außerdem den Kegelmantel in einem Kreis (rot bzw. blau).',
        zh: '椭圆有两个特殊的点：[[brennpunkt]] F₁ 和 F₂。1822 年，丹德林找到了一个在圆锥里看到它们的漂亮方法：\n\n两个球正好嵌在圆锥里，并且与平面相切——一个在平面上方，一个在下方。它们与平面的切点就是焦点。每个球还与圆锥侧面相切于一个圆（红色和蓝色）。',
        en: 'The ellipse has two special points, the [[brennpunkt]]s F₁ and F₂. In 1822 Germinal Dandelin found a beautiful way to see them in the cone:\n\nTwo spheres fit exactly inside the cone and touch the plane – one above it, one below. Their points of contact with the plane are the foci. Each sphere also touches the cone in a circle (red and blue).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'dand', beta: 30, e: 0.12, theta: 0, hide: true, locked: ['mode', 'beta', 'e', 'theta'] },
      text: {
        de: 'Ein Punkt P wandert auf der Ellipse. Was passiert mit der Summe seiner Abstände zu den beiden Brennpunkten, PF₁ + PF₂?',
        zh: '点 P 在椭圆上移动。它到两个焦点的距离之和 PF₁ + PF₂ 会怎样？',
        en: 'A point P moves along the ellipse. What happens to the sum of its distances to the two foci, PF₁ + PF₂?'
      },
      options: [
        { de: 'Sie bleibt immer gleich.', zh: '始终不变。', en: 'It always stays the same.' },
        { de: 'Sie ist an den Enden der langen Achse am größten.', zh: '在长轴两端最大。', en: 'It is largest at the ends of the long axis.' },
        { de: 'Sie ist an den Enden der langen Achse am kleinsten.', zh: '在长轴两端最小。', en: 'It is smallest at the ends of the long axis.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'dand', beta: 30, e: 0.12, theta: 0, hide: false, locked: ['mode'] },
      text: {
        de: 'Bewege P an mindestens vier Stellen der Ellipse. Achte auf die Summe – und auf die Strecken von P entlang der Mantellinie bis zu den beiden Berührkreisen.',
        zh: '把 P 移到椭圆上至少四个位置。注意距离之和——以及从 P 沿母线到两个切圆的线段。',
        en: 'Move P to at least four places on the ellipse. Watch the sum – and the segments from P along the generator to the two touching circles.'
      },
      goal: s => s.seen.includes('p-sweep'),
      done: {
        de: 'Die Summe bleibt gleich. Der Grund: Von einem Punkt aus sind alle Tangentenabschnitte an eine Kugel gleich lang. Also ist PF₁ so lang wie das Stück der Mantellinie von P bis zum roten Kreis, PF₂ so lang wie das Stück bis zum blauen Kreis. Zusammen ist das genau der Abstand der beiden Kreise auf der Mantellinie – und der ist für jede Mantellinie gleich. **Eine Ellipse ist die Menge aller Punkte mit PF₁ + PF₂ = konstant.**',
        zh: '距离之和始终不变。原因：从一点到一个球的所有切线段一样长。所以 PF₁ 等于 P 沿母线到红色圆的那一段，PF₂ 等于到蓝色圆的那一段。两段加起来正好是两个圆之间沿母线的距离——而这对每一条母线都一样。**椭圆就是所有满足 PF₁ + PF₂ = 常数的点的集合。**',
        en: 'The sum stays the same. The reason: from one point, all tangent segments to a sphere are equally long. So PF₁ is as long as the piece of the generator from P to the red circle, PF₂ as long as the piece to the blue circle. Together that is exactly the distance between the two circles along the generator – the same for every generator. **An ellipse is the set of all points with PF₁ + PF₂ = constant.**'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann ist der Schnitt eines Kegels eine Parabel?', zh: '圆锥的截线什么时候是抛物线？', en: 'When is the section of a cone a parabola?' },
          options: [{ de: 'Wenn die Ebene parallel zur Grundfläche ist.', zh: '平面平行于底面时。', en: 'When the plane is parallel to the base.' }, { de: 'Wenn die Ebene parallel zu einer Mantellinie ist und nicht durch die Spitze geht.', zh: '平面平行于一条母线且不经过顶点时。', en: 'When the plane is parallel to a generator and does not pass through the apex.' }, { de: 'Wenn die Ebene durch die Spitze geht.', zh: '平面经过顶点时。', en: 'When the plane passes through the apex.' }],
          answer: 1,
          explain: { de: 'Parallel zur Grundfläche entsteht ein Kreis, durch die Spitze nur ein Punkt oder Geraden. Parallel zu einer Mantellinie schließt sich die Kurve nie – eine Parabel.', zh: '平行于底面得到圆，经过顶点只得到一个点或直线。平行于一条母线时曲线永远不闭合——是抛物线。', en: 'Parallel to the base gives a circle, through the apex only a point or lines. Parallel to a generator the curve never closes – a parabola.' }
        },
        {
          q: { de: 'Ein Gärtner schlägt zwei Pflöcke weniger als 10 m voneinander entfernt ein, bindet eine 10 m lange Schnur an beide und zieht mit einem Stab, der die Schnur straff hält, eine Linie. Welche Form hat das Beet?', zh: '园丁钉下两根相距不到 10 m 的木桩，把一根 10 m 长的绳子两端系在木桩上，用一根棍子把绳子绷紧并画线。花坛是什么形状？', en: 'A gardener drives in two pegs less than 10 m apart, ties a 10 m string to both and draws a line with a stick that keeps the string taut. What shape is the flower bed?' },
          options: [{ de: 'Ein Kreis', zh: '圆', en: 'A circle' }, { de: 'Eine Ellipse', zh: '椭圆', en: 'An ellipse' }, { de: 'Eine Hyperbel', zh: '双曲线', en: 'A hyperbola' }],
          answer: 1,
          explain: { de: 'Für jeden Punkt der Linie ist die Summe der Abstände zu den Pflöcken 10 m – das ist genau die Ellipse mit den Pflöcken als Brennpunkten.', zh: '线上每一点到两根木桩的距离之和都是 10 m——这正是以木桩为焦点的椭圆。', en: 'For every point of the line the sum of the distances to the pegs is 10 m – exactly the ellipse with the pegs as foci.' }
        },
        {
          q: { de: 'Ein Kreis ist eine besondere Ellipse. Was ist an ihm besonders?', zh: '圆是一种特殊的椭圆。它特殊在哪里？', en: 'A circle is a special ellipse. What is special about it?' },
          options: [{ de: 'Die beiden Brennpunkte fallen im Mittelpunkt zusammen.', zh: '两个焦点在圆心重合。', en: 'The two foci coincide at the centre.' }, { de: 'Die Summe PF₁ + PF₂ ist null.', zh: 'PF₁ + PF₂ 等于零。', en: 'The sum PF₁ + PF₂ is zero.' }, { de: 'Er hat keine Brennpunkte.', zh: '它没有焦点。', en: 'It has no foci.' }],
          answer: 0,
          explain: { de: 'Bei waagrechter Ebene berühren beide Dandelin-Kugeln die Ebene im selben Punkt, dem Mittelpunkt. Dann ist PF₁ = PF₂ = r und die Summe 2r.', zh: '平面水平时，两个丹德林球与平面切于同一点——圆心。这时 PF₁ = PF₂ = r，和为 2r。', en: 'With a horizontal plane both Dandelin spheres touch it at the same point, the centre. Then PF₁ = PF₂ = r and the sum is 2r.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'cut', beta: 80, e: 0.08, hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[kegelschnitt]]e: Kreis, [[ellipse]], [[parabel]], [[hyperbel]] – je nachdem, wie steil die Ebene im Vergleich zu den Mantellinien ist.</li><li>Dandelin-Kugeln berühren die Ebene in den [[brennpunkt]]en.</li><li>Ellipse: PF₁ + PF₂ ist für alle Punkte gleich.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[kegelschnitt]]：圆、[[ellipse]]、[[parabel]]、[[hyperbel]]——取决于平面和母线相比有多陡。</li><li>丹德林球与平面的切点就是[[brennpunkt]]。</li><li>椭圆：所有点的 PF₁ + PF₂ 都相等。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[kegelschnitt]]s: circle, [[ellipse]], [[parabel]], [[hyperbel]] – depending on how steep the plane is compared with the generators.</li><li>Dandelin spheres touch the plane at the [[brennpunkt]]s.</li><li>Ellipse: PF₁ + PF₂ is the same for all points.</li></ul>'
      }
    }
  ]
});
