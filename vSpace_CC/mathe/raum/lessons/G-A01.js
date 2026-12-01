/* G-A01 · Körper: Ecken, Kanten, Flächen / 立体：顶点、棱和面 / Solids: vertices, edges, faces */
const POLYS = ['wuerfel', 'quader', 'prisma', 'pyramide'];
Lab.lesson({
  id: 'G-A01',
  requires: ['sims/solids.js', { src: 'sims/solids3d.js', module: true }],
  sim: () => Sims.solids3d({ body: 'wuerfel', bodies: ['wuerfel'] }),
  steps: [
    {
      type: 'explain',
      sim: { body: 'wuerfel', bodies: ['wuerfel'], count: 'v', reveal: false, reset: true, locked: ['body', 'count', 'mark'] },
      text: {
        de: 'Ein [[koerper]] ist ein räumliches Gebilde – wie ein Würfel, eine Dose oder ein Ball. Viele Körper werden von ebenen Flächen begrenzt:\n\n<ul><li>Die **[[seitenflaeche]]n** sind die ebenen Stücke der Oberfläche.</li><li>Wo zwei Flächen zusammenstoßen, ist eine **[[kante]]**.</li><li>Wo mehrere Kanten zusammentreffen, ist eine **[[ecke]]**.</li></ul>Auf dem Tisch steht ein durchsichtiger Würfel. Drehe ihn – du kannst auch die hinteren Kanten sehen.',
        zh: '[[koerper]]是占据空间的形体——比如正方体、罐头盒或者球。很多立体由平面围成：\n\n<ul><li>**[[seitenflaeche]]**是表面上平的部分。</li><li>两个面相交的地方是一条**[[kante]]**。</li><li>几条棱相交的地方是一个**[[ecke]]**。</li></ul>桌上放着一个透明的正方体。转一转它——后面的棱也能看到。',
        en: 'A [[koerper]] is a shape in space – like a cube, a tin or a ball. Many solids are bounded by flat surfaces:\n\n<ul><li>The **[[seitenflaeche]]s** are the flat pieces of the surface.</li><li>Where two faces meet there is an **[[kante]]**.</li><li>Where several edges meet there is a **[[ecke]]**.</li></ul>A see-through cube stands on the table. Turn it – you can see the edges at the back, too.'
      }
    },
    {
      type: 'task',
      sim: { count: 'v', locked: ['body', 'count'] },
      text: {
        de: 'Markiere alle **Ecken** des Würfels: Klicke auf jede Ecke (die kleinen Kugeln). Drehe den Würfel, damit du keine vergisst.',
        zh: '标出正方体的所有**顶点**：逐个点击每个顶点（小球）。转动正方体，别漏掉任何一个。',
        en: 'Mark all the **vertices** of the cube: click every vertex (the small balls). Turn the cube so you do not miss any.'
      },
      goal: s => s.seen.includes('all|wuerfel|v'),
      done: {
        de: 'Ein Würfel hat **8 Ecken**: 4 unten und 4 oben.',
        zh: '正方体有 **8 个顶点**：下面 4 个，上面 4 个。',
        en: 'A cube has **8 vertices**: 4 at the bottom and 4 at the top.'
      }
    },
    {
      type: 'task',
      sim: { count: 'e', locked: ['body', 'count'] },
      text: {
        de: 'Jetzt die **Kanten**: Klicke auf jede Kante des Würfels.',
        zh: '现在是**棱**：逐条点击正方体的棱。',
        en: 'Now the **edges**: click every edge of the cube.'
      },
      goal: s => s.seen.includes('all|wuerfel|e'),
      done: {
        de: '**12 Kanten**: 4 unten, 4 oben und 4 senkrechte. Dazu kommen die 6 Flächen. Ein Würfel hat also 8 Ecken, 12 Kanten und 6 Flächen.',
        zh: '**12 条棱**：下面 4 条，上面 4 条，竖着的 4 条。再加上 6 个面。所以正方体有 8 个顶点、12 条棱、6 个面。',
        en: '**12 edges**: 4 at the bottom, 4 at the top and 4 upright ones. Add the 6 faces. So a cube has 8 vertices, 12 edges and 6 faces.'
      }
    },
    {
      type: 'predict',
      sim: { body: 'pyramide', bodies: ['pyramide'], count: 'e', locked: ['body', 'count', 'mark'] },
      text: {
        de: 'Jetzt steht eine Pyramide mit quadratischer Grundfläche auf dem Tisch. Wie viele Kanten hat sie?',
        zh: '现在桌上是一个底面为正方形的棱锥。它有几条棱？',
        en: 'Now a pyramid with a square base stands on the table. How many edges does it have?'
      },
      options: [
        { de: '5', zh: '5', en: '5' },
        { de: '8', zh: '8', en: '8' },
        { de: '6', zh: '6', en: '6' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { count: 'e', locked: ['body', 'count'] },
      text: {
        de: 'Markiere alle Kanten der Pyramide und prüfe deine Vermutung.',
        zh: '标出棱锥的所有棱，检验你的猜想。',
        en: 'Mark all the edges of the pyramid and check your prediction.'
      },
      goal: s => s.seen.includes('all|pyramide|e'),
      done: {
        de: '8 Kanten: 4 um die quadratische Grundfläche und 4, die schräg zur Spitze laufen. Dazu hat die Pyramide 5 Ecken (4 unten, 1 Spitze) und 5 Flächen (das Quadrat und 4 Dreiecke).',
        zh: '8 条棱：正方形底面周围 4 条，斜着通向顶点的 4 条。另外，这个棱锥有 5 个顶点（下面 4 个，顶上 1 个）和 5 个面（一个正方形和 4 个三角形）。',
        en: '8 edges: 4 round the square base and 4 running up to the apex. The pyramid also has 5 vertices (4 at the bottom, 1 apex) and 5 faces (the square and 4 triangles).'
      }
    },
    {
      type: 'task',
      sim: { body: 'prisma', bodies: ['prisma'], count: 'v', locked: ['body'] },
      text: {
        de: 'Ein Dreiecksprisma: Zähle alles selbst. Wähle unten nacheinander **Ecken**, **Kanten** und **Flächen** und markiere jeweils alle.',
        zh: '一个三棱柱：全部自己数。在下面依次选择**顶点**、**棱**和**面**，每次都把它们全部标出来。',
        en: 'A triangular prism: count everything yourself. Below, choose **vertices**, **edges** and **faces** in turn and mark all of each.'
      },
      goal: s => ['v', 'e', 'f'].every(k => s.seen.includes('all|prisma|' + k)),
      done: {
        de: 'Das Dreiecksprisma hat 6 Ecken, 9 Kanten und 5 Flächen (2 Dreiecke und 3 Rechtecke).',
        zh: '三棱柱有 6 个顶点、9 条棱和 5 个面（2 个三角形和 3 个长方形）。',
        en: 'The triangular prism has 6 vertices, 9 edges and 5 faces (2 triangles and 3 rectangles).'
      }
    },
    {
      type: 'explain',
      sim: { body: 'quader', bodies: POLYS, reveal: true, locked: [] },
      text: {
        de: 'Die Tabelle zeigt jetzt alle vier Körper, auch den Quader. Rechne bei jedem: **Ecken − Kanten + Flächen**. Es kommt immer 2 heraus!\n\n<span class="formula">E − K + F = 2</span>\n\nDas gilt für jeden Körper, der nur von ebenen Vielecken begrenzt wird und keine Löcher hat. Entdeckt hat diesen Zusammenhang der Mathematiker Leonhard Euler (1750).',
        zh: '表格里现在列出了全部四个立体，包括长方体。对每个立体算一算：**顶点数 − 棱数 + 面数**。结果总是 2！\n\n<span class="formula">顶点数 − 棱数 + 面数 = 2</span>\n\n只要一个立体全部由平面多边形围成、并且没有洞，这个关系就成立。发现它的是数学家莱昂哈德·欧拉（1750 年）。',
        en: 'The table now shows all four solids, the cuboid too. For each, work out **vertices − edges + faces**. The answer is always 2!\n\n<span class="formula">V − E + F = 2</span>\n\nThis holds for every solid bounded only by flat polygons and without holes. The mathematician Leonhard Euler discovered it (1750).'
      }
    },
    {
      type: 'task',
      sim: { body: 'zylinder', bodies: ['zylinder', 'kegel', 'kugel'], reveal: false, locked: [] },
      text: {
        de: 'Nicht alle Körper haben nur ebene Flächen. Schau dir **Zylinder**, **Kegel** und **Kugel** an – wähle jeden einmal aus und drehe ihn.',
        zh: '并不是所有立体都只有平面。看一看**圆柱**、**圆锥**和**球**——每个都选一次，转一转。',
        en: 'Not all solids have only flat faces. Look at the **cylinder**, the **cone** and the **sphere** – pick each once and turn it.'
      },
      goal: s => ['zylinder', 'kegel', 'kugel'].every(k => s.seen.includes('body|' + k)),
      done: {
        de: 'Diese Körper haben gekrümmte Flächen:\n\n<ul><li>[[zylinder]]: 2 Kreisflächen und eine gekrümmte Mantelfläche; die beiden Kreislinien sind seine 2 Kanten; keine Ecken.</li><li>[[kegel]]: eine Kreisfläche und eine gekrümmte Mantelfläche, 1 Kante; ihr oberster Punkt heißt **Spitze**, nicht Ecke.</li><li>Kugel: nur eine einzige gekrümmte Fläche, keine Kanten, keine Ecken.</li></ul>Für sie gilt die Eulersche Formel nicht – sie ist nur für Körper aus ebenen Vielecken gemacht.',
        zh: '这些立体有曲面：\n\n<ul><li>[[zylinder]]：两个圆形的面和一个弯曲的侧面；两条圆周就是它的 2 条棱；没有顶点。</li><li>[[kegel]]：一个圆形的面和一个弯曲的侧面，1 条棱；最上面的那个点叫**锥顶**，不叫顶点。</li><li>球：只有一个弯曲的面，没有棱，也没有顶点。</li></ul>欧拉公式对它们不适用——它只适用于由平面多边形围成的立体。',
        en: 'These solids have curved surfaces:\n\n<ul><li>[[zylinder]]: 2 circular faces and one curved lateral surface; its 2 edges are the two circles; no vertices.</li><li>[[kegel]]: one circular face and one curved lateral surface, 1 edge; its top point is called the **apex**, not a vertex.</li><li>Sphere: just one curved surface, no edges, no vertices.</li></ul>Euler’s formula does not apply to them – it is only made for solids built from flat polygons.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Ecken, Kanten und Flächen hat ein Quader?', zh: '长方体有几个顶点、几条棱、几个面？', en: 'How many vertices, edges and faces does a cuboid have?' },
          options: [
            { de: '6 Ecken, 12 Kanten, 8 Flächen', zh: '6 个顶点、12 条棱、8 个面', en: '6 vertices, 12 edges, 8 faces' },
            { de: '8 Ecken, 8 Kanten, 6 Flächen', zh: '8 个顶点、8 条棱、6 个面', en: '8 vertices, 8 edges, 6 faces' },
            { de: '8 Ecken, 12 Kanten, 6 Flächen', zh: '8 个顶点、12 条棱、6 个面', en: '8 vertices, 12 edges, 6 faces' }
          ],
          answer: 2,
          explain: { de: 'Wie beim Würfel – ein Quader ist ein „gestreckter“ Würfel: 8 − 12 + 6 = 2.', zh: '和正方体一样——长方体就是“拉长了的”正方体：8 − 12 + 6 = 2。', en: 'Same as the cube – a cuboid is a “stretched” cube: 8 − 12 + 6 = 2.' }
        },
        {
          q: { de: 'Ein Körper aus ebenen Vielecken (ohne Löcher) hat 6 Ecken und 5 Flächen. Wie viele Kanten hat er?', zh: '一个由平面多边形围成的立体（没有洞）有 6 个顶点和 5 个面。它有几条棱？', en: 'A solid made of flat polygons (without holes) has 6 vertices and 5 faces. How many edges does it have?' },
          options: [{ de: '11', zh: '11', en: '11' }, { de: '9', zh: '9', en: '9' }, { de: '7', zh: '7', en: '7' }],
          answer: 1,
          explain: { de: 'E − K + F = 2 → 6 − K + 5 = 2 → K = 9. (Das Dreiecksprisma ist so ein Körper.)', zh: '顶点数 − 棱数 + 面数 = 2 → 6 − 棱数 + 5 = 2 → 棱数 = 9。（三棱柱就是这样的立体。）', en: 'V − E + F = 2 → 6 − E + 5 = 2 → E = 9. (The triangular prism is such a solid.)' }
        },
        {
          q: { de: 'Welcher Körper hat weder Ecken noch Kanten?', zh: '哪个立体既没有顶点也没有棱？', en: 'Which solid has neither vertices nor edges?' },
          options: [{ de: 'die Kugel', zh: '球', en: 'the sphere' }, { de: 'der Zylinder', zh: '圆柱', en: 'the cylinder' }, { de: 'der Kegel', zh: '圆锥', en: 'the cone' }],
          answer: 0,
          explain: { de: 'Zylinder und Kegel haben Kreislinien als Kanten. Nur die Kugel hat eine einzige, überall gekrümmte Fläche.', zh: '圆柱和圆锥都以圆周作为棱。只有球只有一个处处弯曲的面。', en: 'Cylinder and cone have circles as edges. Only the sphere has a single surface that is curved everywhere.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { body: 'wuerfel', bodies: POLYS.concat(['zylinder', 'kegel', 'kugel']), reveal: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Körper werden von [[seitenflaeche]]n begrenzt; zwei Flächen stoßen in einer [[kante]] zusammen, Kanten treffen sich in [[ecke]]n.</li><li>Würfel und Quader: 8 Ecken, 12 Kanten, 6 Flächen. Quadratische Pyramide: 5, 8, 5. Dreiecksprisma: 6, 9, 5.</li><li>Für Körper aus ebenen Vielecken ohne Löcher gilt: Ecken − Kanten + Flächen = 2 (Euler).</li><li>Zylinder, Kegel und Kugel haben gekrümmte Flächen.</li></ul>',
        zh: '**小结**\n\n<ul><li>立体由[[seitenflaeche]]围成；两个面相交成一条[[kante]]，几条棱相交于一个[[ecke]]。</li><li>正方体和长方体：8 个顶点、12 条棱、6 个面。正四棱锥：5、8、5。三棱柱：6、9、5。</li><li>由平面多边形围成、没有洞的立体：顶点数 − 棱数 + 面数 = 2（欧拉）。</li><li>圆柱、圆锥和球有曲面。</li></ul>',
        en: '**Summary**\n\n<ul><li>Solids are bounded by [[seitenflaeche]]s; two faces meet in an [[kante]], edges meet at a [[ecke]].</li><li>Cube and cuboid: 8 vertices, 12 edges, 6 faces. Square pyramid: 5, 8, 5. Triangular prism: 6, 9, 5.</li><li>For solids made of flat polygons without holes: vertices − edges + faces = 2 (Euler).</li><li>Cylinder, cone and sphere have curved surfaces.</li></ul>'
      }
    }
  ]
});
