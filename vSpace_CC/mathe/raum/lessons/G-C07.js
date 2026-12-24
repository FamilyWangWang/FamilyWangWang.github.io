/* G-C07 · Das Prinzip von Cavalieri / 祖暅原理 / Cavalieri's principle */
Lab.lesson({
  id: 'G-C07',
  requires: [{ src: 'sims/cav3d.js', module: true }],
  sim: () => Sims.cav3d({ mode: 'coins' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'coins', form: 'straight', y: 0.3, hide: false, reset: true, locked: ['mode', 'form', 'y'] },
      text: {
        de: 'Ein Stapel aus 20 gleichen Münzen ist ein Zylinder. Man kann den Stapel aber auch zur Seite schieben – die Münzen bleiben dieselben, nur ihre Lage ändert sich.',
        zh: '20 枚相同硬币摞成一摞，就是一个圆柱。不过也可以把这摞硬币往旁边推——硬币还是那些硬币，只是位置变了。',
        en: 'A stack of 20 equal coins is a cylinder. But you can also push the stack sideways – the coins stay the same, only their positions change.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'coins', form: 'lean', locked: ['mode', 'form', 'y'] },
      text: {
        de: 'Der Stapel ist jetzt schief. Wie verhält sich sein Volumen zum geraden Stapel?',
        zh: '现在这摞硬币是斜的。它的体积和直的那摞相比怎样？',
        en: 'The stack is now leaning. How does its volume compare with the straight stack?'
      },
      options: [
        { de: 'größer, weil der Stapel breiter ist', zh: '更大，因为它更宽', en: 'larger, because the stack is wider' },
        { de: 'gleich groß', zh: '一样大', en: 'the same' },
        { de: 'kleiner, weil der Stapel schief ist', zh: '更小，因为它是斜的', en: 'smaller, because the stack is leaning' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'coins', form: 'straight', locked: ['mode', 'y'] },
      text: {
        de: 'Mache den Stapel schief und gewellt.',
        zh: '把这摞硬币变成斜的，再变成弯弯曲曲的。',
        en: 'Make the stack lean and make it wavy.'
      },
      goal: s => s.seen.includes('lean') && s.seen.includes('wave'),
      done: {
        de: 'Egal wie man schiebt: Es sind dieselben 20 Münzen, das Volumen bleibt gleich. Auf jeder Höhe liegt eine gleich große Münze.',
        zh: '不管怎么推，都是那 20 枚硬币，体积不变。在每一个高度上都有一枚同样大的硬币。',
        en: 'However you push: it is the same 20 coins, the volume stays the same. At every height there is a coin of the same size.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'pyr', y: 0.3, hide: false, locked: ['mode', 'y'] },
      text: {
        de: 'Daraus wird ein allgemeines Werkzeug, das **Prinzip von Cavalieri**:\n\n<span class="formula">Zwei Körper mit gleicher Höhe, die auf <b>jeder</b> Höhe gleich große Schnittflächen haben, haben dasselbe Volumen.</span>\n\nDie Körper dürfen dabei ganz verschieden aussehen – wie hier ein Kegel (Radius r, Höhe 2r) und eine Pyramide mit quadratischer Grundfläche π r² und derselben Höhe.',
        zh: '由此得到一个普遍的工具——**祖暅原理**（卡瓦列里原理）：\n\n<span class="formula">两个等高的立体，如果在<b>每一个</b>高度上的截面积都相等，那么它们的体积相等。</span>\n\n两个立体可以长得完全不一样——比如这里的圆锥（半径 r，高 2r）和一个底面为正方形、底面积为 π r²、同样高的棱锥。',
        en: 'This becomes a general tool, **Cavalieri’s principle**:\n\n<span class="formula">Two solids of the same height that have cross-sections of equal area at <b>every</b> height have the same volume.</span>\n\nThe solids may look quite different – like a cone here (radius r, height 2r) and a pyramid with a square base of area π r² and the same height.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'pyr', y: 0.3, hide: false, locked: ['mode'] },
      text: {
        de: 'Bewege die Schnittebene auf mindestens vier verschiedene Höhen und vergleiche die beiden Schnittflächen.',
        zh: '把截面移动到至少四个不同的高度，比较两个截面的面积。',
        en: 'Move the cutting plane to at least four different heights and compare the two cross-sections.'
      },
      goal: s => s.seen.includes('pyr-sweep'),
      done: {
        de: 'Auf jeder Höhe sind beide Flächen gleich: Der Kreis und das Quadrat schrumpfen im gleichen Verhältnis. Also haben Kegel und Pyramide dasselbe Volumen.',
        zh: '在每个高度上两个面积都相等：圆和正方形按同样的比例缩小。所以圆锥和棱锥的体积相同。',
        en: 'At every height both areas are equal: the circle and the square shrink in the same ratio. So the cone and the pyramid have the same volume.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'sph', y: 0.5, hide: true, locked: ['mode', 'y'] },
      text: {
        de: 'Links eine Halbkugel (Radius r). Rechts ein Zylinder (Radius r, Höhe r), aus dem ein Kegel herausgenommen ist, dessen Spitze unten in der Mitte liegt. Was gilt für die beiden Schnittflächen auf halber Höhe?',
        zh: '左边是半球（半径 r）。右边是一个圆柱（半径 r，高 r），从中挖去一个圆锥，圆锥的尖端在底面中心。在一半高度处，两个截面积有什么关系？',
        en: 'On the left a hemisphere (radius r). On the right a cylinder (radius r, height r) from which a cone has been taken out, its tip at the bottom centre. What is true of the two cross-sections at half the height?'
      },
      options: [
        { de: 'Der Kreis der Halbkugel ist größer.', zh: '半球的圆更大。', en: 'The hemisphere’s disc is larger.' },
        { de: 'Beide sind gleich groß.', zh: '两个一样大。', en: 'Both are the same size.' },
        { de: 'Der Ring ist größer.', zh: '圆环更大。', en: 'The ring is larger.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'sph', y: 0.5, hide: false, locked: ['mode'] },
      text: {
        de: 'Vergleiche die Schnittflächen auf mindestens vier verschiedenen Höhen.',
        zh: '在至少四个不同的高度比较两个截面积。',
        en: 'Compare the cross-sections at at least four different heights.'
      },
      goal: s => s.seen.includes('sph-sweep'),
      done: {
        de: 'Auf der Höhe y hat der Kreis der Halbkugel den Radius √(r² − y²), also die Fläche π(r² − y²). Der Ring ist π r² minus der Kegelkreis π y² – genau dasselbe. Nach Cavalieri gilt also:\n\n<span class="formula">V<sub>Halbkugel</sub> = V<sub>Zylinder</sub> − V<sub>Kegel</sub> = π r³ − ⅓ π r³ = ⅔ π r³</span>\n\nund für die ganze [[kugel]] V = 4/3 · π · r³ – dasselbe Ergebnis wie beim Umfüllen in der Lektion „Die Kugel“.',
        zh: '在高度 y 处，半球截面圆的半径是 √(r² − y²)，面积为 π(r² − y²)。圆环是 π r² 减去圆锥截面 π y²——完全一样。由祖暅原理得：\n\n<span class="formula">V<sub>半球</sub> = V<sub>圆柱</sub> − V<sub>圆锥</sub> = π r³ − ⅓ π r³ = ⅔ π r³</span>\n\n整个[[kugel]]的体积 V = 4/3 · π · r³——和“球”那一课中倒水得到的结果一样。',
        en: 'At height y the hemisphere’s disc has radius √(r² − y²), so area π(r² − y²). The ring is π r² minus the cone’s disc π y² – exactly the same. So by Cavalieri:\n\n<span class="formula">V<sub>hemisphere</sub> = V<sub>cylinder</sub> − V<sub>cone</sub> = π r³ − ⅓ π r³ = ⅔ π r³</span>\n\nand for the whole [[kugel]] V = 4/3 · π · r³ – the same result as pouring in the lesson “The sphere”.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Stapel Papier (ein Quader) wird schief geschoben, sodass ein schiefes Prisma entsteht. Was gilt für das Volumen?', zh: '一叠纸（长方体）被推斜，变成一个斜棱柱。体积怎样？', en: 'A pile of paper (a cuboid) is pushed so that it becomes an oblique prism. What about the volume?' },
          options: [{ de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' }, { de: 'Es wird größer.', zh: '变大。', en: 'It becomes larger.' }, { de: 'Es wird kleiner.', zh: '变小。', en: 'It becomes smaller.' }],
          answer: 0,
          explain: { de: 'Gleiche Höhe, und auf jeder Höhe liegt ein gleich großes Blatt – nach Cavalieri dasselbe Volumen.', zh: '高度相同，每个高度上都是一张同样大的纸——由祖暅原理体积相同。', en: 'Same height, and at every height there is a sheet of the same size – by Cavalieri the same volume.' }
        },
        {
          q: { de: 'Was braucht man, um mit Cavalieri zu zeigen, dass zwei Körper gleich viel Volumen haben?', zh: '用祖暅原理证明两个立体体积相等，需要什么条件？', en: 'What do you need to show with Cavalieri that two solids have the same volume?' },
          options: [{ de: 'gleiche Grundfläche', zh: '底面积相等', en: 'equal base area' }, { de: 'gleiche Höhe und auf jeder Höhe gleich große Schnittflächen', zh: '高相等，并且每个高度上截面积相等', en: 'equal height and equal cross-sections at every height' }, { de: 'gleiche Oberfläche', zh: '表面积相等', en: 'equal surface area' }],
          answer: 1,
          explain: { de: 'Gleiche Grundfläche allein reicht nicht (Kegel und Zylinder haben sie, aber verschiedenes Volumen). Es müssen alle Schnitte übereinstimmen.', zh: '只有底面积相等不够（圆锥和圆柱底面积相等，体积却不同）。必须每个截面都相等。', en: 'Equal base area alone is not enough (cone and cylinder share it but differ in volume). All cross-sections must match.' }
        },
        {
          q: { de: 'Eine Pyramide und ein Kegel haben gleiche Höhe und gleich große Grundflächen. Was folgt?', zh: '一个棱锥和一个圆锥等高，底面积相等。能得出什么？', en: 'A pyramid and a cone have the same height and base areas of the same size. What follows?' },
          options: [{ de: 'Der Kegel hat mehr Volumen.', zh: '圆锥体积更大。', en: 'The cone has more volume.' }, { de: 'Sie haben dasselbe Volumen.', zh: '体积相同。', en: 'They have the same volume.' }, { de: 'Die Pyramide hat mehr Volumen.', zh: '棱锥体积更大。', en: 'The pyramid has more volume.' }],
          answer: 1,
          explain: { de: 'Bei beiden schrumpft die Schnittfläche auf der Höhe y gleich: Grundfläche · (1 − y/h)². Also sind alle Schnitte gleich groß.', zh: '两者在高度 y 处的截面积都按同样方式缩小：底面积 × (1 − y/h)²。所以所有截面都相等。', en: 'For both, the cross-section at height y shrinks the same way: base area · (1 − y/h)². So all cross-sections are equal.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'sph', y: 0.6, hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Prinzip von Cavalieri: gleiche Höhe + auf jeder Höhe gleich große Schnittflächen → gleiches Volumen.</li><li>Schiefe Stapel, schiefe Prismen und Zylinder haben dasselbe Volumen wie gerade.</li><li>Kegel und Pyramide mit gleicher Grundfläche und Höhe: gleiches Volumen.</li><li>Halbkugel = Zylinder − Kegel → V<sub>Kugel</sub> = 4/3 · π · r³.</li></ul>',
        zh: '**小结**\n\n<ul><li>祖暅原理：等高 + 每个高度上截面积相等 → 体积相等。</li><li>斜的硬币堆、斜棱柱和斜圆柱的体积与直的相同。</li><li>底面积和高都相等的圆锥与棱锥：体积相等。</li><li>半球 = 圆柱 − 圆锥 → V<sub>球</sub> = 4/3 · π · r³。</li></ul>',
        en: '**Summary**\n\n<ul><li>Cavalieri’s principle: same height + equal cross-sections at every height → same volume.</li><li>Leaning stacks, oblique prisms and cylinders have the same volume as straight ones.</li><li>Cone and pyramid with the same base area and height: same volume.</li><li>Hemisphere = cylinder − cone → V<sub>sphere</sub> = 4/3 · π · r³.</li></ul>'
      }
    }
  ]
});
