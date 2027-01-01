/* Geografie – Lehrplan / 地理课程表 / geography curriculum.

   Topics that gain from a 3D block model: plate boundaries, volcanoes, contour maps, groundwater, valleys, weather fronts, ocean currents.
   Already elsewhere: earthquake waves S-D11/S-D12, Coriolis force in the weather W-D11, foehn W-D10, humidity and clouds W-D09,
   greenhouse effect W-C15, seasons U-C01, tides U-D05, contour lines of functions A-D06, ocean acidification R-D16.
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   Lesson-id prefixes X (Erde) / D (Landschaft) must not clash with other subjects; all 26 letters are used, so the third field has two: GM (Mensch). */
(window.CURRICULA = window.CURRICULA || {}).geografie = {
  fields: [
    {
      id: 'erde', prefix: 'X', dir: 'erde', color: '#a8492c', icon: 'flame',
      name: { de: 'Die unruhige Erde', zh: '不安静的地球', en: 'The restless Earth' },
      desc: { de: 'Platten verschieben, Vulkane aufbauen, Gesteine verwandeln und in Felsschichten die Geschichte der Erde lesen.',
              zh: '推动板块、堆出火山、让岩石变身，并从岩层里读出地球的历史。',
              en: 'Move plates, build volcanoes, transform rocks and read the history of the Earth in its layers.' },
      lessons: [
        ['B01', 'Platten in Bewegung: Gebirge, Gräben, Erdbeben', '移动的板块：山脉、裂谷与地震', 'Plates on the move: mountains, rifts, earthquakes', { status: 'ready', deep: true }],
        ['B02', 'Vulkane: sanft oder explosiv?', '火山：温和还是爆炸？', 'Volcanoes: gentle or explosive?', { status: 'ready', deep: true, pre: ['X-B01'] }],
        ['B03', 'Gesteine: der Kreislauf der Steine', '岩石：石头的循环', 'Rocks: the cycle of stones', { status: 'ready', deep: true, pre: ['X-B02'] }],
        ['B04', 'Einschlagkrater: das Nördlinger Ries', '陨石坑：诺德林格里斯', 'Impact craters: the Nördlinger Ries', { status: 'ready', deep: true }],
        ['B05', 'Geysir: Warum spuckt er immer wieder?', '间歇泉：为什么一次又一次地喷发？', 'Geyser: why does it keep erupting?', { status: 'ready', deep: true, pre: ['X-B02'] }],
        ['C01', 'Hotspot: wie Hawaii entsteht und versinkt', '热点：夏威夷怎样诞生又下沉', 'Hotspot: how Hawaii rises and sinks', { status: 'ready', deep: true, pre: ['X-B01', 'X-B02'] }],
        ['C02', 'Gesteinsschichten lesen: Was war zuerst da?', '读懂岩层：谁先谁后？', 'Reading rock layers: what came first?', { status: 'ready', deep: true, pre: ['X-B03'] }],
        ['C03', 'Falten, Brüche und die Wurzeln der Berge', '褶皱、断层与山根', 'Folds, faults and the roots of mountains', { status: 'ready', deep: true, pre: ['X-B01'] }],
        ['C04', 'Erdwärme: Heizung aus der Tiefe', '地热：来自深处的暖气', 'Geothermal energy: heating from the deep', { status: 'ready', deep: true, pre: ['X-B01'] }],
        ['D01', 'Der Takt der Eiszeiten: Milanković', '冰期的节拍：米兰科维奇', 'The rhythm of the ice ages: Milanković', { status: 'ready', deep: true, pre: ['D-B10'] }]
      ]
    },
    {
      id: 'landschaft', prefix: 'D', dir: 'landschaft', color: '#2b7a8c', icon: 'drop',
      name: { de: 'Wasser, Wetter, Landschaft', zh: '水、天气与地貌', en: 'Water, weather, landscape' },
      desc: { de: 'Karten lesen, Regen bis ins Grundwasser verfolgen, sehen, wie Flüsse, Meer, Wind und Eis das Land formen, und dem Wetter folgen.',
              zh: '读地图，跟着雨水进入地下水，看河流、大海、风和冰怎样塑造大地，并追踪天气。',
              en: 'Read maps, follow rain into the groundwater, see how rivers, sea, wind and ice shape the land, and track the weather.' },
      lessons: [
        ['B01', 'Die Landkarte und ihre Höhenlinien', '地形图和它的等高线', 'The map and its contour lines', { status: 'ready', deep: true }],
        ['B02', 'Der Weg des Wassers: Regen, Boden, Grundwasser', '水的旅程：雨水、土壤与地下水', 'The path of water: rain, soil, groundwater', { status: 'ready', deep: true }],
        ['B03', 'Fluss oder Gletscher: Wer hat das Tal geformt?', '河流还是冰川：山谷是谁塑造的？', 'River or glacier: who shaped the valley?', { status: 'ready', deep: true, pre: ['D-B01'] }],
        ['B04', 'Tropfsteinhöhlen: wie Wasser Berge aushöhlt', '溶洞：水怎样掏空大山', 'Dripstone caves: how water hollows out mountains', { status: 'ready', deep: true, pre: ['D-B02'] }],
        ['B05', 'Mäander: wie ein Fluss Schleifen zieht', '曲流：河流怎样画出弯道', 'Meanders: how a river draws loops', { status: 'ready', deep: true, pre: ['D-B03'] }],
        ['B06', 'Hochwasser: Was schützt die Stadt?', '洪水：什么能保护城市？', 'Floods: what protects the town?', { status: 'ready', deep: true, pre: ['D-B05'] }],
        ['B07', 'Kliff und Strand: wie das Meer die Küste umbaut', '海崖与沙滩：大海怎样改造海岸', 'Cliff and beach: how the sea reshapes the coast', { status: 'ready', deep: true, pre: ['D-B03'] }],
        ['B08', 'Wanderdünen: wie der Wind Sand bewegt', '流动沙丘：风怎样搬运沙子', 'Wandering dunes: how the wind moves sand', { status: 'ready', deep: true, pre: ['D-B03'] }],
        ['B09', 'Höhenstufen: vom Wald bis zum ewigen Eis', '垂直带：从森林到永久冰雪', 'Altitude zones: from forest to permanent ice', { status: 'ready', deep: true, pre: ['D-B01'] }],
        ['B10', 'Gletscher: Warum sie wachsen und schrumpfen', '冰川：为什么会前进和后退', 'Glaciers: why they advance and retreat', { status: 'ready', deep: true, pre: ['D-B09'] }],
        ['B11', 'Hangrutschung: Wann rutscht ein Berg?', '滑坡：山坡什么时候会滑下来？', 'Landslide: when does a hillside slide?', { status: 'ready', deep: true, pre: ['D-B02'] }],
        ['B12', 'Lawinen: wenn der Schnee abreißt', '雪崩：当积雪断裂', 'Avalanches: when the snow breaks away', { status: 'ready', deep: true, pre: ['D-B11'] }],
        ['B13', 'Der Wasserfall, der rückwärts wandert', '向后走的瀑布', 'The waterfall that walks backwards', { status: 'ready', deep: true, pre: ['D-B03'] }],
        ['B14', 'Regenwald, Steppe, Tundra: Was lässt Bäume wachsen?', '雨林、草原、苔原：树木靠什么生长？', 'Rainforest, steppe, tundra: what lets trees grow?', { status: 'ready', deep: true }],
        ['C01', 'Warmfront und Kaltfront: Warum es regnet', '暖锋与冷锋：为什么下雨', 'Warm front and cold front: why it rains', { status: 'ready', deep: true, pre: ['D-B02'] }],
        ['C02', 'Meeresströmungen: Wind, Wärme und Salz', '洋流：风、热量与盐', 'Ocean currents: wind, heat and salt', { status: 'ready', deep: true }],
        ['C03', 'Passat und Regengürtel der Tropen', '信风与热带雨带', 'Trade winds and the tropical rain belt', { status: 'ready', deep: true }],
        ['C04', 'Monsun: der Wind, der den Regen bringt', '季风：带来雨水的风', 'Monsoon: the wind that brings the rain', { status: 'ready', deep: true, pre: ['D-C03'] }],
        ['C05', 'Hurrikan: Sturm aus warmem Wasser', '飓风：来自温暖海水的风暴', 'Hurricane: a storm made by warm water', { status: 'ready', deep: true }],
        ['C06', 'El Niño: wenn der Pazifik kippt', '厄尔尼诺：当太平洋失去平衡', 'El Niño: when the Pacific tips over', { status: 'ready', deep: true, pre: ['D-C02', 'D-C03'] }],
        ['C07', 'Eisschmelze: Wann steigt das Meer?', '冰融化：海面什么时候会上升？', 'Melting ice: when does the sea rise?', { status: 'ready', deep: true, pre: ['D-B10'] }],
        ['C08', 'Klimadiagramme lesen: Wo bin ich?', '读气候图：我在哪里？', 'Reading climate diagrams: where am I?', { status: 'ready', deep: true, pre: ['D-C03'] }],
        ['C09', 'Permafrost: Boden aus Eis', '永久冻土：冰做的大地', 'Permafrost: ground made of ice', { status: 'ready', deep: true, pre: ['D-B10'] }],
        ['C10', 'Gewitter und Hagel: ein Turm aus Luft', '雷雨与冰雹：空气堆成的高塔', 'Thunderstorms and hail: a tower of air', { status: 'ready', deep: true, pre: ['D-C01'] }],
        ['C11', 'Die glaziale Serie: Was das Eis hinterließ', '冰川沉积系列：冰留下了什么', 'The glacial series: what the ice left behind', { status: 'ready', deep: true, pre: ['D-B10'] }],
        ['C12', 'Böden: Was unter dem Gras geschieht', '土壤：草地下面发生了什么', 'Soils: what happens under the grass', { status: 'ready', deep: true }],
        ['C13', 'Das Delta: neues Land, das wieder versinkt', '三角洲：新生又下沉的土地', 'The delta: new land that sinks again', { status: 'ready', deep: true, pre: ['D-B05'] }],
        ['C14', 'Grundwasser: Trichter, Springbrunnen, Salz', '地下水：漏斗、自流井与咸水', 'Groundwater: cones, fountains, salt', { status: 'ready', deep: true, pre: ['D-B02'] }],
        ['C15', 'Sturmflut: Wenn der Wind das Meer hebt', '风暴潮：当风把海水推高', 'Storm surge: when the wind lifts the sea', { status: 'ready', deep: true, pre: ['D-B07'] }],
        ['C16', 'Atoll: Der Ring, unter dem ein Vulkan liegt', '环礁：圆环下面藏着一座火山', 'Atoll: the ring with a volcano below it', { status: 'ready', deep: true, pre: ['X-C01'] }],
        ['D01', 'Der Jetstream: Warum Wetter hängen bleibt', '急流：天气为什么会“卡住”', 'The jet stream: why weather gets stuck', { status: 'ready', deep: true, pre: ['D-C01'] }]
      ]
    },
    {
      id: 'mensch', prefix: 'GM', dir: 'mensch', color: '#6f7d2f', icon: 'leaf',
      name: { de: 'Mensch und Raum', zh: '人与空间', en: 'People and places' },
      desc: { de: 'Land aus dem Meer gewinnen, Täler stauen, Städte kühlen und sehen, was Menschen mit Boden, Wasser und Klima machen.',
              zh: '向大海要土地、在山谷里蓄水、给城市降温，看人类怎样改变土壤、水和气候。',
              en: 'Win land from the sea, dam valleys, cool cities and see what people do to soil, water and climate.' },
      lessons: [
        ['B01', 'Polder: Land unter dem Meeresspiegel', '圩田：海平面以下的土地', 'Polder: land below sea level', { status: 'ready', deep: true }],
        ['B02', 'Bodenerosion: Was hält die Erde am Hang?', '水土流失：什么能把土留在坡上？', 'Soil erosion: what keeps the soil on the slope?', { status: 'ready', deep: true }],
        ['B03', 'Schleuse: ein Aufzug für Schiffe', '船闸：船的电梯', 'Canal lock: a lift for ships', { status: 'ready', deep: true }],
        ['B04', 'Wie eine Stadt wächst', '城市怎样长大', 'How a city grows', { status: 'ready', deep: true }],
        ['B05', 'Warum immer Wasser aus dem Hahn kommt', '水龙头里为什么总有水', 'Why there is always water in the tap', { status: 'ready', deep: true }],
        ['C01', 'Stausee: Strom aus dem Tal', '水库：来自山谷的电', 'Reservoir: electricity from the valley', { status: 'ready', deep: true, pre: ['D-B06'] }],
        ['C02', 'Wärmeinsel Stadt: heiße Nächte', '城市热岛：炎热的夜晚', 'The city as a heat island: hot nights', { status: 'ready', deep: true }],
        ['C03', 'Bevölkerungspyramiden: junge und alte Länder', '人口金字塔：年轻与年老的国家', 'Population pyramids: young and old countries', { status: 'ready', deep: true }],
        ['C04', 'Aralsee: Wie ein See verschwindet', '咸海：一个湖怎样消失', 'The Aral Sea: how a lake disappears', { status: 'ready', deep: true }],
        ['C05', 'Tagebau: eine Grube wandert durchs Land', '露天矿：会移动的大坑', 'Open-cast mining: a pit moves across the land', { status: 'ready', deep: true, pre: ['D-B02'] }],
        ['C06', 'Wasser in der Wüste: Kanat, Tropfen und Salz', '沙漠里的水：坎儿井、滴灌与盐', 'Water in the desert: qanat, drops and salt', { status: 'ready', deep: true, pre: ['D-B02'] }],
        ['C07', 'Die Erde von oben: Was Satelliten sehen', '从天上看地球：卫星能看到什么', 'The Earth from above: what satellites see', { status: 'ready', deep: true }]
      ]
    }
  ]
};
