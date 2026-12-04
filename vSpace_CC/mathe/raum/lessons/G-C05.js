/* G-C05 · Würfelschnitte / 正方体的截面 / Cross-sections of a cube */
Lab.lesson({
  id: 'G-C05',
  requires: [{ src: 'sims/cut3d.js', module: true }],
  sim: () => Sims.cut3d({ dir: 'flat' }),
  steps: [
    {
      type: 'explain',
      sim: { dir: 'flat', s: 0.3, hide: false, reset: true, locked: ['dir', 'theta', 'phi'] },
      text: {
        de: 'Schneidet man einen Würfel – etwa ein Stück Käse – mit einem geraden Messer durch, entsteht eine ebene Schnittfläche. Sie ist ein Vieleck: Jede ihrer Seiten liegt in einer der Würfelflächen.\n\nSchneidet man parallel zu einer Fläche, ist die Schnittfläche immer ein Quadrat. Verschiebe die Schnittebene ruhig einmal.',
        zh: '用一把直刀把一个正方体——比如一块奶酪——切开，就得到一个平的截面。它是一个多边形：它的每条边都落在正方体的某个面上。\n\n平行于一个面切，截面总是正方形。可以先移动一下截面看看。',
        en: 'Cut a cube – say a piece of cheese – with a straight knife and you get a flat cross-section. It is a polygon: each of its sides lies in one of the faces of the cube.\n\nCutting parallel to a face, the cross-section is always a square. Go ahead and move the cutting plane.'
      }
    },
    {
      type: 'predict',
      sim: { dir: 'corner', s: 0, hide: true, locked: ['dir', 'theta', 'phi', 's'] },
      text: {
        de: 'Jetzt steht die Schnittebene senkrecht zur Raumdiagonale (der Strecke von einer Ecke zur gegenüberliegenden) und geht genau durch die Mitte des Würfels. Welche Form hat die Schnittfläche?',
        zh: '现在截面垂直于体对角线（从一个顶点到相对顶点的线段），并且正好经过正方体的中心。截面是什么形状？',
        en: 'Now the cutting plane is perpendicular to the space diagonal (the segment from one corner to the opposite one) and passes exactly through the centre of the cube. What shape is the cross-section?'
      },
      options: [
        { de: 'Ein gleichseitiges Dreieck', zh: '等边三角形', en: 'An equilateral triangle' },
        { de: 'Ein Quadrat', zh: '正方形', en: 'A square' },
        { de: 'Ein regelmäßiges Sechseck', zh: '正六边形', en: 'A regular hexagon' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { dir: 'corner', s: -0.9, hide: false, locked: ['dir', 'theta', 'phi'] },
      text: {
        de: 'Schiebe die Ebene langsam von einer Ecke zur gegenüberliegenden. Finde das gleichseitige Dreieck und das regelmäßige Sechseck.',
        zh: '把截面从一个顶点慢慢推到相对的顶点。找出等边三角形和正六边形。',
        en: 'Slide the plane slowly from one corner to the opposite one. Find the equilateral triangle and the regular hexagon.'
      },
      goal: s => s.seen.includes('corner:tri-eq') && s.seen.includes('corner:hex-reg'),
      done: {
        de: 'Nahe den Ecken ist der Schnitt ein gleichseitiges Dreieck, das wächst. Sobald die Ebene die drei nächsten Ecken überschreitet, werden die Dreiecksecken abgeschnitten: ein Sechseck. Genau in der Mitte sind alle sechs Seiten gleich lang – ein **regelmäßiges Sechseck**.',
        zh: '靠近顶点时，截面是一个不断变大的等边三角形。截面一越过最近的三个顶点，三角形的角就被切掉：变成六边形。正好在中心时，六条边一样长——**正六边形**。',
        en: 'Near the corners the section is an equilateral triangle that grows. As soon as the plane passes the three nearest corners, the triangle’s corners are cut off: a hexagon. Exactly in the middle all six sides are equally long – a **regular hexagon**.'
      }
    },
    {
      type: 'predict',
      sim: { dir: 'corner', s: 0, hide: true, locked: ['dir', 'theta', 'phi', 's'] },
      text: {
        de: 'Wie viele Ecken kann eine Schnittfläche eines Würfels höchstens haben?',
        zh: '正方体的截面最多能有几个顶点？',
        en: 'At most how many corners can a cross-section of a cube have?'
      },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '7', zh: '7', en: '7' },
        { de: '8', zh: '8', en: '8' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { dir: 'free', theta: 40, phi: 25, s: 0, hide: false, locked: ['dir'] },
      text: {
        de: 'Kippe und verschiebe die Ebene frei. Finde ein **Fünfeck** und ein **Trapez**.',
        zh: '自由地倾斜、移动截面。找出一个**五边形**和一个**梯形**。',
        en: 'Tilt and move the plane freely. Find a **pentagon** and a **trapezium**.'
      },
      goal: s => s.seen.includes('free:pent') && s.seen.includes('free:trap'),
      done: {
        de: 'Ein Würfel hat 6 Flächen, und jede Seite der Schnittfläche liegt in einer anderen Fläche. Darum hat die Schnittfläche höchstens **6 Ecken**. Liegen zwei Seiten in gegenüberliegenden (parallelen) Würfelflächen, sind sie parallel – deshalb hat ein Viereck als Schnitt immer mindestens ein Paar paralleler Seiten.',
        zh: '正方体有 6 个面，截面的每条边落在不同的面上。所以截面最多有 **6 个顶点**。如果两条边落在相对的（平行的）两个面上，它们就互相平行——所以截出来的四边形总至少有一组对边平行。',
        en: 'A cube has 6 faces, and each side of the cross-section lies in a different face. That is why the section has at most **6 corners**. If two sides lie in opposite (parallel) faces of the cube, they are parallel – so a quadrilateral section always has at least one pair of parallel sides.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Würfel hat die Kantenlänge 10 cm. Man schneidet durch die drei Ecken, die einer Ecke benachbart sind. Wie lang ist eine Seite des Schnitt-Dreiecks?', zh: '正方体棱长 10 cm。沿着与某个顶点相邻的三个顶点切开。截出的三角形边长是多少？', en: 'A cube has edge 10 cm. It is cut through the three corners next to one corner. How long is a side of the triangle?' },
          options: [{ de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: 'etwa 14,1 cm', zh: '约 14.1 cm', en: 'about 14.1 cm' }, { de: 'etwa 17,3 cm', zh: '约 17.3 cm', en: 'about 17.3 cm' }],
          answer: 1,
          explain: { de: 'Jede Seite ist eine Flächendiagonale: √(10² + 10²) = 10 · √2 ≈ 14,1 cm.', zh: '每条边都是面对角线：√(10² + 10²) = 10 × √2 ≈ 14.1 cm。', en: 'Each side is a face diagonal: √(10² + 10²) = 10 · √2 ≈ 14.1 cm.' }
        },
        {
          q: { de: 'Warum kann eine Schnittfläche des Würfels kein Siebeneck sein?', zh: '为什么正方体的截面不可能是七边形？', en: 'Why can a cross-section of a cube not be a heptagon?' },
          options: [{ de: 'Weil der Würfel nur 6 Flächen hat und jede Seite in einer anderen Fläche liegt.', zh: '因为正方体只有 6 个面，而截面的每条边落在不同的面上。', en: 'Because the cube has only 6 faces and each side lies in a different face.' }, { de: 'Weil der Würfel 8 Ecken hat.', zh: '因为正方体有 8 个顶点。', en: 'Because the cube has 8 corners.' }, { de: 'Weil ein Messer nicht so schräg schneiden kann.', zh: '因为刀不能斜着切那么厉害。', en: 'Because a knife cannot cut at such a slant.' }],
          answer: 0,
          explain: { de: 'Eine Ebene schneidet jede Würfelfläche höchstens in einer Strecke. 6 Flächen → höchstens 6 Seiten.', zh: '一个平面与正方体的每个面最多交成一条线段。6 个面 → 最多 6 条边。', en: 'A plane meets each face of the cube in at most one segment. 6 faces → at most 6 sides.' }
        },
        {
          q: { de: 'Kann eine Schnittfläche ein Viereck ohne parallele Seiten sein?', zh: '截面能不能是一组平行边都没有的四边形？', en: 'Can a cross-section be a quadrilateral with no parallel sides?' },
          options: [{ de: 'Ja, wenn man schräg genug schneidet.', zh: '能，只要切得够斜。', en: 'Yes, if you cut at enough of a slant.' }, { de: 'Nein, zwei der vier Seiten liegen immer in gegenüberliegenden Flächen.', zh: '不能，四条边中总有两条落在相对的面上。', en: 'No, two of the four sides always lie in opposite faces.' }, { de: 'Nur bei einem Quader, nicht beim Würfel.', zh: '长方体可以，正方体不行。', en: 'Only for a cuboid, not for a cube.' }],
          answer: 1,
          explain: { de: 'Der Würfel hat nur drei Paare gegenüberliegender Flächen. Trifft die Ebene vier Flächen, sind zwei davon gegenüberliegend – die Seiten darin sind parallel.', zh: '正方体只有三对相对的面。平面截到四个面时，其中必有两个是相对的——落在它们上面的两条边平行。', en: 'The cube has only three pairs of opposite faces. If the plane meets four faces, two of them are opposite – the sides lying in them are parallel.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { dir: 'corner', s: 0, hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Jede Seite einer Schnittfläche liegt in einer Würfelfläche → höchstens 6 Ecken.</li><li>Möglich sind Dreiecke, Vierecke (Quadrat, Rechteck, Raute, Parallelogramm, Trapez), Fünfecke und Sechsecke.</li><li>Senkrecht zur Raumdiagonale: gleichseitiges Dreieck → Sechseck → in der Mitte regelmäßiges Sechseck.</li><li>Seiten in gegenüberliegenden Flächen sind parallel.</li></ul>',
        zh: '**小结**\n\n<ul><li>截面的每条边都落在正方体的一个面上 → 最多 6 个顶点。</li><li>可能是三角形、四边形（正方形、长方形、菱形、平行四边形、梯形）、五边形和六边形。</li><li>垂直于体对角线：等边三角形 → 六边形 → 中心处为正六边形。</li><li>落在相对两面上的边互相平行。</li></ul>',
        en: '**Summary**\n\n<ul><li>Each side of a cross-section lies in a face of the cube → at most 6 corners.</li><li>Possible: triangles, quadrilaterals (square, rectangle, rhombus, parallelogram, trapezium), pentagons and hexagons.</li><li>Perpendicular to the space diagonal: equilateral triangle → hexagon → regular hexagon in the middle.</li><li>Sides in opposite faces are parallel.</li></ul>'
      }
    }
  ]
});
