/* Mathematik – Lehrplan / 数学课程表 / maths curriculum.

   Only topics that gain from a hands-on 3D bench: solids (fold, fill, cut), chance experiments with real dice,
   urns and a Galton board, vectors in space. Plane geometry, algebra and functions are left to the family's
   other maths projects (mathSystem, mathOlymp, virtuellesLabor).
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   Lesson-id prefixes G / P / V must not clash with other subjects (physics uses E O M W S K Q). */
(window.CURRICULA = window.CURRICULA || {}).mathe = {
  fields: [
    {
      id: 'raum', prefix: 'G', dir: 'raum', color: '#2f6fae', icon: 'cube',
      name: { de: 'Raumgeometrie', zh: '立体几何', en: 'Solid geometry' },
      desc: { de: 'Körper falten, füllen und zerschneiden – von Würfelnetzen bis zur Kugel.',
              zh: '把立体折起来、灌满、切开——从正方体展开图到球。',
              en: 'Fold, fill and cut solids – from cube nets to the sphere.' },
      lessons: [
        ['A01', 'Körper: Ecken, Kanten, Flächen', '立体：顶点、棱和面', 'Solids: vertices, edges, faces', { status: 'ready' }],
        ['A02', 'Würfelnetze', '正方体的展开图', 'Nets of a cube', { status: 'ready' }],
        ['A03', 'Quader: Volumen und Oberfläche', '长方体：体积和表面积', 'Cuboids: volume and surface area', { status: 'ready', pre: ['G-A02'] }],
        ['B01', 'Schrägbilder und Ansichten', '斜二测画法和三视图', 'Oblique drawings and views', { status: 'ready', pre: ['G-A01'] }],
        ['B02', 'Prismen: Netz, Oberfläche, Volumen', '棱柱：展开图、表面积、体积', 'Prisms: net, surface, volume', { status: 'ready', pre: ['G-A03'] }],
        ['C01', 'Zylinder: Oberfläche und Volumen', '圆柱：表面积和体积', 'Cylinders: surface and volume', { status: 'ready', pre: ['G-B02'] }],
        ['C02', 'Pyramide und Kegel: das Drittel', '棱锥和圆锥：三分之一', 'Pyramid and cone: the one third', { status: 'ready', pre: ['G-B02'] }],
        ['C03', 'Die Kugel', '球', 'The sphere', { status: 'ready', pre: ['G-C02'] }],
        ['C04', 'Pythagoras im Raum', '空间中的勾股定理', 'Pythagoras in space', { status: 'ready', pre: ['G-A03'] }]
      ]
    },
    {
      id: 'zufall', prefix: 'P', dir: 'zufall', color: '#c4502f', icon: 'dice',
      name: { de: 'Wahrscheinlichkeit', zh: '概率', en: 'Probability' },
      desc: { de: 'Würfeln, Ziehen, Zählen – vom ersten Zufallsversuch bis zur Normalverteilung.',
              zh: '掷骰子、摸球、计数——从第一次随机试验到正态分布。',
              en: 'Rolling, drawing, counting – from the first chance experiment to the normal distribution.' },
      lessons: [
        ['A01', 'Zufallsexperimente und Häufigkeiten', '随机试验与频数', 'Chance experiments and frequencies', { status: 'ready' }],
        ['B01', 'Laplace-Wahrscheinlichkeit', '古典概型', 'Equally likely outcomes', { status: 'ready', pre: ['P-A01'] }],
        ['B02', 'Das Gesetz der großen Zahlen', '大数定律', 'The law of large numbers', { status: 'ready', pre: ['P-B01'] }],
        ['B03', 'Zwei Würfel: die Augensumme', '两个骰子：点数之和', 'Two dice: the sum', { status: 'ready' }],
        ['B04', 'Urne und Baumdiagramm', '摸球与树状图', 'Urns and tree diagrams', { status: 'ready', pre: ['P-B03'] }],
        ['C01', 'Ziehen ohne Zurücklegen', '不放回地摸球', 'Drawing without replacement', { status: 'ready', pre: ['P-B04'] }],
        ['C02', 'Vierfeldertafel und bedingte Wahrscheinlichkeit', '四格表与条件概率', 'Two-way tables and conditional probability', { status: 'ready', pre: ['P-C01'] }],
        ['D01', 'Das Galtonbrett: Binomialverteilung', '高尔顿板：二项分布', 'The Galton board: binomial distribution', { status: 'ready', pre: ['P-B04'] }],
        ['D02', 'Erwartungswert und Streuung', '期望与离散程度', 'Expected value and spread', { status: 'ready', pre: ['P-D01'] }],
        ['D03', 'Die Normalverteilung', '正态分布', 'The normal distribution', { status: 'ready', pre: ['P-D02'] }]
      ]
    },
    {
      id: 'vektoren', prefix: 'V', dir: 'vektoren', color: '#6b4fb3', icon: 'axes',
      name: { de: 'Vektoren im Raum', zh: '空间向量', en: 'Vectors in space' },
      desc: { de: 'Punkte, Pfeile, Geraden und Ebenen im räumlichen Koordinatensystem.',
              zh: '空间直角坐标系中的点、箭头、直线和平面。',
              en: 'Points, arrows, lines and planes in a 3D coordinate system.' },
      lessons: [
        ['C01', 'Punkte im räumlichen Koordinatensystem', '空间直角坐标系中的点', 'Points in a 3D coordinate system', { status: 'ready' }],
        ['D01', 'Vektoren als Verschiebungen', '向量：平移', 'Vectors as translations', { status: 'ready', pre: ['V-C01'] }],
        ['D02', 'Geraden im Raum', '空间中的直线', 'Lines in space', { status: 'ready', pre: ['V-D01'] }],
        ['D03', 'Ebenen im Raum', '空间中的平面', 'Planes in space', { status: 'ready', pre: ['V-D02'] }],
        ['D04', 'Skalarprodukt und Winkel', '数量积与夹角', 'Dot product and angles', { status: 'ready', pre: ['V-D01'] }],
        ['D05', 'Lagebeziehungen und Abstände', '位置关系与距离', 'Relative positions and distances', { status: 'ready', pre: ['V-D03', 'V-D04'] }]
      ]
    }
  ]
};
