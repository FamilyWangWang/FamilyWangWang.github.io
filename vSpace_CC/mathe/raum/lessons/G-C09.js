/* G-C09 · Kürzeste Wege auf Oberflächen / 表面上的最短路径 / Shortest paths on surfaces */
Lab.lesson({
  id: 'G-C09',
  requires: [{ src: 'sims/path3d.js', module: true }],
  sim: () => Sims.path3d({ mode: 'cube' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'cube', route: 'edges', hide: true, reset: true, locked: ['mode', 'route'] },
      text: {
        de: 'Eine Ameise sitzt an einer Ecke eines Würfels (schwarzer Punkt). An der gegenüberliegenden Ecke liegt ein Zuckerstück. Die Ameise kann nur auf der Oberfläche laufen – nicht durch den Würfel hindurch.\n\nWelcher Weg ist der kürzeste?',
        zh: '一只蚂蚁停在正方体的一个顶点上（黑点）。在相对的顶点上有一块方糖。蚂蚁只能在表面上爬——不能穿过正方体。\n\n哪条路最短？',
        en: 'An ant sits at one corner of a cube (black dot). At the opposite corner there is a sugar cube. The ant can only walk on the surface – not through the cube.\n\nWhich route is the shortest?'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'cube', route: 'edges', hide: true, locked: ['mode', 'route'] },
      text: {
        de: 'Drei Wege stehen zur Wahl: an drei Kanten entlang; über die Diagonale einer Fläche und dann eine Kante; oder schräg über zwei Flächen. Welcher ist am kürzesten?',
        zh: '有三条路可选：沿着三条棱走；先走一个面的对角线再走一条棱；或者斜着穿过两个面。哪条最短？',
        en: 'There are three routes to choose from: along three edges; over the diagonal of a face and then one edge; or slanting over two faces. Which one is the shortest?'
      },
      options: [
        { de: 'Diagonale + Kante', zh: '对角线 + 棱', en: 'Diagonal + edge' },
        { de: 'Schräg über zwei Flächen, durch die Mitte der gemeinsamen Kante', zh: '斜着穿过两个面，经过公共棱的中点', en: 'Slanting over two faces, through the middle of the shared edge' },
        { de: 'Alle drei sind gleich lang.', zh: '三条一样长。', en: 'All three are equally long.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'cube', route: 'edges', hide: false, locked: ['mode'] },
      text: {
        de: 'Vergleiche alle drei Wege. Unten siehst du die zwei Flächen aufgeklappt – als [[netz]].',
        zh: '比较这三条路。下面是把两个面展开后的样子——[[netz]]。',
        en: 'Compare all three routes. Below you see the two faces unfolded – as a [[netz]].'
      },
      goal: s => ['edges', 'diag', 'net'].every(r => s.seen.includes('cube:' + r)),
      done: {
        de: 'Im aufgeklappten Netz ist der kürzeste Weg eine **gerade Strecke**: 1 nach rechts, 2 nach oben, also √(1² + 2²) = √5 ≈ 2,24. Die Diagonale + Kante (≈ 2,41) hat einen Knick, und auch der Weg an den Kanten (3) ist nicht gerade.',
        zh: '在展开图里，最短的路是一条**线段**：向右 1，向上 2，所以长 √(1² + 2²) = √5 ≈ 2.24。对角线 + 棱（≈ 2.41）有一个拐弯，沿棱走（3）也不是直的。',
        en: 'In the unfolded net the shortest route is a **straight segment**: 1 to the right, 2 up, so √(1² + 2²) = √5 ≈ 2.24. Diagonal + edge (≈ 2.41) has one bend, and the route along the edges (3) is not straight either.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'room', route: 0, hide: false, locked: ['mode', 'route'] },
      text: {
        de: 'Ein langer Karton: 30 cm lang, 12 cm breit, 12 cm hoch. Eine Spinne sitzt mitten auf einer Stirnwand, 1 cm unter dem Deckel; eine Fliege mitten auf der anderen Stirnwand, 1 cm über dem Boden. Der Weg über den Deckel ist 1 + 30 + 11 = 42 cm lang. Gibt es einen kürzeren Weg über die Oberfläche?',
        zh: '一个长纸箱：长 30 cm，宽 12 cm，高 12 cm。一只蜘蛛在一个端面的正中，离顶盖 1 cm；一只苍蝇在另一个端面的正中，离底面 1 cm。经过顶盖的路长 1 + 30 + 11 = 42 cm。沿表面还有更短的路吗？',
        en: 'A long box: 30 cm long, 12 cm wide, 12 cm high. A spider sits in the middle of one end wall, 1 cm below the lid; a fly in the middle of the other end wall, 1 cm above the bottom. The route over the lid is 1 + 30 + 11 = 42 cm long. Is there a shorter route over the surface?'
      },
      options: [
        { de: 'Nein, 42 cm ist das Kürzeste.', zh: '没有，42 cm 最短。', en: 'No, 42 cm is the shortest.' },
        { de: 'Ja, es gibt einen kürzeren Weg.', zh: '有，存在更短的路。', en: 'Yes, there is a shorter route.' },
        { de: 'Alle Wege von der Spinne zur Fliege sind gleich lang.', zh: '从蜘蛛到苍蝇的所有路都一样长。', en: 'All routes from the spider to the fly are equally long.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'room', route: 0, hide: false, locked: ['mode'] },
      text: {
        de: 'Probiere alle vier Wege aus. Jeder ist eine gerade Strecke in einem anderen Netz. Welcher ist der kürzeste?',
        zh: '把四条路都试一试。每条都是另一种展开图里的一条线段。哪条最短？',
        en: 'Try all four routes. Each one is a straight segment in a different net. Which one is the shortest?'
      },
      goal: s => [0, 1, 2, 3].every(i => s.seen.includes('room:' + i)),
      done: {
        de: 'Überraschung: Der kürzeste Weg (40 cm) läuft über **fünf** Flächen – Deckel, Seitenwand und Boden –, obwohl er komplizierter aussieht. Im passenden Netz ist er einfach die gerade Strecke. Dieses Rätsel stellte Henry Dudeney 1903.',
        zh: '意外吧：最短的路（40 cm）经过了**五个**面——顶盖、侧面和底面——虽然它看起来更绕。在对应的展开图里，它就是一条线段。这道题是亨利·杜德尼在 1903 年提出的。',
        en: 'Surprise: the shortest route (40 cm) runs over **five** faces – lid, side and bottom – although it looks more complicated. In the matching net it is simply the straight segment. Henry Dudeney posed this puzzle in 1903.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'can', w: 1, hide: false, locked: ['mode'] },
      text: {
        de: 'Auch eine Dose lässt sich abwickeln: Ihr Mantel wird ein Rechteck. Ein Band wird gleichmäßig um die Dose gewickelt, vom Boden bis zum Rand. Probiere ½, 1, 2 und 3 Umdrehungen.',
        zh: '罐子也能展开：它的侧面变成一个长方形。一条带子从底部到上沿均匀地缠在罐子上。试试 ½、1、2、3 圈。',
        en: 'A can can be unrolled too: its curved surface becomes a rectangle. A band is wound evenly around the can, from the bottom to the rim. Try ½, 1, 2 and 3 turns.'
      },
      goal: s => ['0.5', '1', '2', '3'].every(w => s.seen.includes('can:' + w)),
      done: {
        de: 'Abgerollt ist das Band die Diagonale von w Rechtecken der Breite u (Umfang) und Höhe h: Länge = √(h² + (w · u)²). Auf der Dose ist es eine Schraubenlinie – der kürzeste Weg, der w-mal herumführt.',
        zh: '展开后，带子是 w 个宽为 u（周长）、高为 h 的长方形拼起来的对角线：长度 = √(h² + (w · u)²)。在罐子上它是一条螺旋线——绕 w 圈的最短路线。',
        en: 'Unrolled, the band is the diagonal of w rectangles of width u (circumference) and height h: length = √(h² + (w · u)²). On the can it is a helix – the shortest route that winds around w times.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Würfel hat die Kantenlänge 2 cm. Wie lang ist der kürzeste Weg auf der Oberfläche von einer Ecke zur gegenüberliegenden?', zh: '正方体棱长 2 cm。沿表面从一个顶点到相对顶点的最短路有多长？', en: 'A cube has edge 2 cm. How long is the shortest route on the surface from one corner to the opposite one?' },
          options: [{ de: 'etwa 4,47 cm', zh: '约 4.47 cm', en: 'about 4.47 cm' }, { de: 'etwa 4,83 cm', zh: '约 4.83 cm', en: 'about 4.83 cm' }, { de: '6 cm', zh: '6 cm', en: '6 cm' }],
          answer: 0,
          explain: { de: 'Im Netz: 2 nach rechts, 4 nach oben → √(2² + 4²) = √20 ≈ 4,47 cm. (4,83 = 2 + 2√2 ist Diagonale + Kante, 6 sind drei Kanten.)', zh: '在展开图里：向右 2，向上 4 → √(2² + 4²) = √20 ≈ 4.47 cm。（4.83 = 2 + 2√2 是对角线 + 棱，6 是三条棱。）', en: 'In the net: 2 to the right, 4 up → √(2² + 4²) = √20 ≈ 4.47 cm. (4.83 = 2 + 2√2 is diagonal + edge, 6 is three edges.)' }
        },
        {
          q: { de: 'Warum wickelt man die Oberfläche ab, um den kürzesten Weg zu finden?', zh: '为什么要把表面展开来找最短路？', en: 'Why do you unfold the surface to find the shortest route?' },
          options: [{ de: 'Weil die Oberfläche dabei größer wird.', zh: '因为展开后表面积变大了。', en: 'Because the surface gets bigger.' }, { de: 'Weil Längen beim Abwickeln gleich bleiben und in der Ebene die gerade Strecke am kürzesten ist.', zh: '因为展开时长度不变，而在平面上线段最短。', en: 'Because lengths stay the same when unfolding, and in the plane the straight segment is the shortest.' }, { de: 'Weil die Ameise dann durch den Würfel laufen kann.', zh: '因为这样蚂蚁就能穿过正方体了。', en: 'Because then the ant can walk through the cube.' }],
          answer: 1,
          explain: { de: 'Abwickeln verzerrt nichts – jeder Weg auf der Oberfläche wird ein gleich langer Weg im Netz. Dort ist die Gerade der kürzeste. Man muss nur das richtige Netz wählen.', zh: '展开不会改变长度——表面上的每条路都变成展开图里一条一样长的路。而在平面上直线最短。只需要选对展开图。', en: 'Unfolding distorts nothing – every route on the surface becomes an equally long route in the net. There the straight line is the shortest. You just have to pick the right net.' }
        },
        {
          q: { de: 'Eine Dose ist 12 cm hoch, ihr Umfang ist 25 cm. Ein Band geht einmal herum, vom Boden bis zum Rand. Wie lang ist es?', zh: '一个罐子高 12 cm，周长 25 cm。一条带子从底部到上沿绕一圈。它有多长？', en: 'A can is 12 cm high, its circumference is 25 cm. A band goes around once, from the bottom to the rim. How long is it?' },
          options: [{ de: '25 cm', zh: '25 cm', en: '25 cm' }, { de: 'etwa 27,7 cm', zh: '约 27.7 cm', en: 'about 27.7 cm' }, { de: '37 cm', zh: '37 cm', en: '37 cm' }],
          answer: 1,
          explain: { de: 'Abgerollt ist es die Diagonale eines 25 × 12-Rechtecks: √(25² + 12²) = √769 ≈ 27,7 cm.', zh: '展开后它是 25 × 12 长方形的对角线：√(25² + 12²) = √769 ≈ 27.7 cm。', en: 'Unrolled it is the diagonal of a 25 × 12 rectangle: √(25² + 12²) = √769 ≈ 27.7 cm.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'room', route: 3, hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Den kürzesten Weg auf einer Oberfläche findet man im [[netz]]: Dort ist er eine gerade Strecke.</li><li>Verschiedene Netze liefern verschiedene Kandidaten – man muss sie vergleichen.</li><li>Länge mit Pythagoras: Würfel √5 · a, Dose √(h² + (w · u)²).</li><li>Der kürzeste Weg kann über überraschend viele Flächen führen.</li></ul>',
        zh: '**小结**\n\n<ul><li>表面上的最短路要在[[netz]]里找：在那里它是一条线段。</li><li>不同的展开图给出不同的候选路线——要比较。</li><li>用勾股定理算长度：正方体 √5 · a，罐子 √(h² + (w · u)²)。</li><li>最短的路可能经过出人意料多的面。</li></ul>',
        en: '**Summary**\n\n<ul><li>You find the shortest route on a surface in the [[netz]]: there it is a straight segment.</li><li>Different nets give different candidates – you have to compare them.</li><li>Length by Pythagoras: cube √5 · a, can √(h² + (w · u)²).</li><li>The shortest route can cross surprisingly many faces.</li></ul>'
      }
    }
  ]
});
