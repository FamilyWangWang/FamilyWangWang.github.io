/* Geografie – Lehrplan / 地理课程表 / geography curriculum.

   Topics that gain from a 3D block model: plate boundaries, volcanoes, contour maps, groundwater, valleys, weather fronts.
   Already elsewhere: earthquake waves S-D11/S-D12, Coriolis force in the weather W-D11, foehn W-D10, humidity and clouds W-D09,
   greenhouse effect W-C15, seasons U-C01, tides U-D05, contour lines of functions A-D06, ocean acidification R-D16.
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   Lesson-id prefixes X (Erde) / D (Landschaft) must not clash with other subjects; all 26 letters are used now. */
(window.CURRICULA = window.CURRICULA || {}).geografie = {
  fields: [
    {
      id: 'erde', prefix: 'X', dir: 'erde', color: '#a8492c', icon: 'flame',
      name: { de: 'Die unruhige Erde', zh: '不安静的地球', en: 'The restless Earth' },
      desc: { de: 'Platten verschieben, bis Gebirge entstehen, und Vulkane Schicht für Schicht aufbauen.',
              zh: '推动板块，直到山脉隆起；再一层一层堆出火山。',
              en: 'Move plates until mountains form and build volcanoes layer by layer.' },
      lessons: [
        ['B01', 'Platten in Bewegung: Gebirge, Gräben, Erdbeben', '移动的板块：山脉、裂谷与地震', 'Plates on the move: mountains, rifts, earthquakes', { status: 'ready', deep: true }],
        ['B02', 'Vulkane: sanft oder explosiv?', '火山：温和还是爆炸？', 'Volcanoes: gentle or explosive?', { status: 'ready', deep: true, pre: ['X-B01'] }]
      ]
    },
    {
      id: 'landschaft', prefix: 'D', dir: 'landschaft', color: '#2b7a8c', icon: 'drop',
      name: { de: 'Wasser, Wetter, Landschaft', zh: '水、天气与地貌', en: 'Water, weather, landscape' },
      desc: { de: 'Berge auf Karten lesen, Regen bis ins Grundwasser verfolgen, Täler formen und Wetterfronten vorüberziehen lassen.',
              zh: '在地图上读懂山形，跟着雨水进入地下水，塑造山谷，让冷暖锋从头顶经过。',
              en: 'Read mountains on maps, follow rain into the groundwater, shape valleys and let weather fronts pass by.' },
      lessons: [
        ['B01', 'Die Landkarte und ihre Höhenlinien', '地形图和它的等高线', 'The map and its contour lines', { status: 'ready', deep: true }],
        ['B02', 'Der Weg des Wassers: Regen, Boden, Grundwasser', '水的旅程：雨水、土壤与地下水', 'The path of water: rain, soil, groundwater', { status: 'ready', deep: true }],
        ['B03', 'Fluss oder Gletscher: Wer hat das Tal geformt?', '河流还是冰川：山谷是谁塑造的？', 'River or glacier: who shaped the valley?', { status: 'ready', deep: true, pre: ['D-B01'] }],
        ['C01', 'Warmfront und Kaltfront: Warum es regnet', '暖锋与冷锋：为什么下雨', 'Warm front and cold front: why it rains', { status: 'ready', deep: true, pre: ['D-B02'] }]
      ]
    }
  ]
};
