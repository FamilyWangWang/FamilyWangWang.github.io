/* Biologie – Lehrplan / 生物课程表 / biology curriculum.

   Topics that gain from a 3D bench: cut-open models (cell, heart, chest) and the particle world (osmosis, DNA, blood groups).
   The arm as a lever is already in physics (M-B15).
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   Lesson-id prefixes L (Leben) / Y (Körper) must not clash with other subjects; still free: D J X. */
(window.CURRICULA = window.CURRICULA || {}).biologie = {
  fields: [
    {
      id: 'zelle', prefix: 'L', dir: 'zelle', color: '#4f8a3c', icon: 'cell',
      name: { de: 'Zelle und Vererbung', zh: '细胞与遗传', en: 'Cells and heredity' },
      desc: { de: 'In Zellen hineinschauen, Wasser durch Membranen wandern lassen und die DNA nachbauen.',
              zh: '看进细胞内部，让水穿过细胞膜，再亲手搭出 DNA。',
              en: 'Look inside cells, let water pass through membranes and build DNA.' },
      lessons: [
        ['B01', 'Die Zelle: Tier und Pflanze', '细胞：动物与植物', 'The cell: animal and plant', { status: 'ready', deep: true }],
        ['C01', 'Osmose: Zwiebelzellen im Salzwasser', '渗透作用：盐水中的洋葱细胞', 'Osmosis: onion cells in salt water', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['C02', 'DNA: der Bauplan in der Doppelhelix', 'DNA：双螺旋里的蓝图', 'DNA: the blueprint in the double helix', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['C03', 'Mitose: Aus einer Zelle werden zwei', '有丝分裂：一个细胞变成两个', 'Mitosis: one cell becomes two', { status: 'ready', deep: true, pre: ['L-C02'] }],
        ['C04', 'Meiose: Warum Geschwister verschieden sind', '减数分裂：兄弟姐妹为什么不一样', 'Meiosis: why brothers and sisters differ', { status: 'ready', deep: true, pre: ['L-C03'] }],
        ['C05', 'Vom Gen zum Protein', '从基因到蛋白质', 'From gene to protein', { status: 'ready', deep: true, pre: ['L-C02'] }]
      ]
    },
    {
      id: 'koerper', prefix: 'Y', dir: 'koerper', color: '#b5483f', icon: 'heart',
      name: { de: 'Der Körper des Menschen', zh: '人体', en: 'The human body' },
      desc: { de: 'Atmung, Herz und Blut: Was im Körper passiert, an beweglichen Modellen ausprobiert.',
              zh: '呼吸、心脏和血液：用会动的模型试一试身体里发生的事。',
              en: 'Breathing, heart and blood: try out on moving models what happens inside the body.' },
      lessons: [
        ['B01', 'Atmen: Wie kommt die Luft in die Lunge?', '呼吸：空气怎样进入肺？', 'Breathing: how does air get into the lungs?', { status: 'ready', deep: true }],
        ['B02', 'Das Herz: zwei Pumpen in einer', '心脏：合二为一的两个泵', 'The heart: two pumps in one', { status: 'ready', deep: true }],
        ['B03', 'Gelenke: Scharnier, Sattel und Kugel', '关节：铰链、鞍形和球窝', 'Joints: hinge, saddle and ball', { status: 'ready', deep: true }],
        ['B04', 'Der Dünndarm: riesige Fläche auf kleinem Raum', '小肠：小空间里的大面积', 'The small intestine: a huge surface in a small space', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['C01', 'Blutgruppen: Wer darf wem spenden?', '血型：谁能给谁输血？', 'Blood groups: who can donate to whom?', { status: 'ready', deep: true, pre: ['Y-B02'] }],
        ['C02', 'Reflexe: schneller als das Denken', '反射：比思考还快', 'Reflexes: faster than thinking', { status: 'ready', deep: true }]
      ]
    }
  ]
};
