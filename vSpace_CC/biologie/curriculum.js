/* Biologie – Lehrplan / 生物课程表 / biology curriculum.

   Topics that gain from a 3D bench: cut-open models (cell, heart, chest) and the particle world (osmosis, DNA, blood groups).
   The arm as a lever is already in physics (M-B15).
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   Lesson-id prefixes L (Leben) / Y (Körper) must not clash with other subjects; J (Natur); still free: D X. */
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
        ['B02', 'Einzeller: ein ganzes Leben in einer Zelle', '单细胞生物：一个细胞就是一条生命', 'Single-celled organisms: a whole life in one cell', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['C01', 'Osmose: Zwiebelzellen im Salzwasser', '渗透作用：盐水中的洋葱细胞', 'Osmosis: onion cells in salt water', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['C02', 'DNA: der Bauplan in der Doppelhelix', 'DNA：双螺旋里的蓝图', 'DNA: the blueprint in the double helix', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['C03', 'Mitose: Aus einer Zelle werden zwei', '有丝分裂：一个细胞变成两个', 'Mitosis: one cell becomes two', { status: 'ready', deep: true, pre: ['L-C02'] }],
        ['C04', 'Meiose: Warum Geschwister verschieden sind', '减数分裂：兄弟姐妹为什么不一样', 'Meiosis: why brothers and sisters differ', { status: 'ready', deep: true, pre: ['L-C03'] }],
        ['C05', 'Vom Gen zum Protein', '从基因到蛋白质', 'From gene to protein', { status: 'ready', deep: true, pre: ['L-C02'] }],
        ['C06', 'Mendels Erbsen: Regeln der Vererbung', '孟德尔的豌豆：遗传的规律', 'Mendel’s peas: rules of heredity', { status: 'ready', deep: true, pre: ['L-C04'] }],
        ['C07', 'Bakterien und Antibiotika-Resistenz', '细菌与抗生素耐药性', 'Bacteria and antibiotic resistance', { status: 'ready', deep: true, pre: ['L-B02'] }],
        ['C08', 'Viren: Piraten in der Zelle', '病毒：细胞里的海盗', 'Viruses: pirates in the cell', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['D01', 'PCR: Aus einem DNA-Stück werden Milliarden', 'PCR：一段 DNA 变成几十亿段', 'PCR: one piece of DNA becomes billions', { status: 'ready', deep: true, pre: ['L-C02'] }],
        ['D02', 'ATP-Synthase: der Motor in jeder Zelle', 'ATP 合酶：每个细胞里的马达', 'ATP synthase: the motor in every cell', { status: 'ready', deep: true, pre: ['L-C01'] }],
        ['D03', 'CRISPR: die Genschere', 'CRISPR：基因剪刀', 'CRISPR: the gene scissors', { status: 'ready', deep: true, pre: ['L-C05'] }],
        ['D04', 'Gendrift: Evolution durch Zufall', '遗传漂变：偶然造成的进化', 'Genetic drift: evolution by chance', { status: 'ready', deep: true, pre: ['L-C06', 'J-C02'] }],
        ['D05', 'Lichtreaktion: Strom aus dem Blatt', '光反应：叶子里的电流', 'Light reactions: a current in the leaf', { status: 'ready', deep: true, pre: ['J-B02', 'L-D02'] }],
        ['D06', 'Die Atmungskette: Wozu wir atmen', '呼吸链：我们为什么呼吸', 'The respiratory chain: why we breathe', { status: 'ready', deep: true, pre: ['L-D02'] }],
        ['D07', 'DNA kopieren: die Replikation', '复制 DNA：半保留复制', 'Copying DNA: replication', { status: 'ready', deep: true, pre: ['L-C02'] }],
        ['D08', 'Gene an- und abschalten', '基因的开与关', 'Switching genes on and off', { status: 'ready', deep: true, pre: ['L-C05'] }],
        ['D09', 'Der genetische Fingerabdruck', '基因指纹', 'The genetic fingerprint', { status: 'ready', deep: true, pre: ['L-D01'] }],
        ['D10', 'Der Calvin-Zyklus: Zucker aus Luft', '卡尔文循环：用空气造糖', 'The Calvin cycle: sugar from air', { status: 'ready', deep: true, pre: ['L-D05'] }],
        ['D11', 'Zellzyklus und Krebs: wenn Bremsen versagen', '细胞周期与癌症：当刹车失灵', 'Cell cycle and cancer: when brakes fail', { status: 'ready', deep: true, pre: ['L-C03', 'L-D07'] }]
      ]
    },
    {
      id: 'koerper', prefix: 'Y', dir: 'koerper', color: '#b5483f', icon: 'heart',
      name: { de: 'Der Körper des Menschen', zh: '人体', en: 'The human body' },
      desc: { de: 'Von der Atmung bis zum Gleichgewicht: Was im Körper passiert, an beweglichen Modellen ausprobiert.',
              zh: '从呼吸到平衡感：用会动的模型试一试身体里发生的事。',
              en: 'From breathing to balance: try out on moving models what happens inside the body.' },
      lessons: [
        ['B01', 'Atmen: Wie kommt die Luft in die Lunge?', '呼吸：空气怎样进入肺？', 'Breathing: how does air get into the lungs?', { status: 'ready', deep: true }],
        ['B02', 'Das Herz: zwei Pumpen in einer', '心脏：合二为一的两个泵', 'The heart: two pumps in one', { status: 'ready', deep: true }],
        ['B03', 'Gelenke: Scharnier, Sattel und Kugel', '关节：铰链、鞍形和球窝', 'Joints: hinge, saddle and ball', { status: 'ready', deep: true }],
        ['B04', 'Der Dünndarm: riesige Fläche auf kleinem Raum', '小肠：小空间里的大面积', 'The small intestine: a huge surface in a small space', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['B05', 'Die Wirbelsäule: richtig heben', '脊柱：正确地搬东西', 'The spine: lifting the right way', { status: 'ready', deep: true, pre: ['Y-B03'] }],
        ['B06', 'Zähne: Wie oft ist wichtiger als wie viel', '牙齿：吃糖的次数比数量更重要', 'Teeth: how often matters more than how much', { status: 'ready', deep: true }],
        ['B07', 'Die Haut: Schutz, Fühler und Klimaanlage', '皮肤：保护层、感受器和空调', 'The skin: shield, sensor and air conditioning', { status: 'ready', deep: true }],
        ['B08', 'Das Auge: Pupille und blinder Fleck', '眼睛：瞳孔与盲点', 'The eye: pupil and blind spot', { status: 'ready', deep: true }],
        ['B09', 'Schlucken und Magen: eine Kreuzung mit Klappe', '吞咽与胃：带盖子的路口', 'Swallowing and stomach: a crossing with a lid', { status: 'ready', deep: true }],
        ['C01', 'Blutgruppen: Wer darf wem spenden?', '血型：谁能给谁输血？', 'Blood groups: who can donate to whom?', { status: 'ready', deep: true, pre: ['Y-B02'] }],
        ['C02', 'Reflexe: schneller als das Denken', '反射：比思考还快', 'Reflexes: faster than thinking', { status: 'ready', deep: true }],
        ['C03', 'Impfen: Wie der Körper sich erinnert', '接种疫苗：身体怎样记住病毒', 'Vaccination: how the body remembers', { status: 'ready', deep: true, pre: ['Y-C01'] }],
        ['C04', 'Die Niere: filtern und zurückholen', '肾脏：过滤再收回', 'The kidney: filtering and taking back', { status: 'ready', deep: true, pre: ['Y-B02'] }],
        ['C05', 'Blutzucker und Insulin', '血糖与胰岛素', 'Blood sugar and insulin', { status: 'ready', deep: true, pre: ['Y-B04'] }],
        ['C06', 'Gleichgewicht: Drehsinn im Innenohr', '平衡：内耳里的转动感觉', 'Balance: the sense of turning in the inner ear', { status: 'ready', deep: true }],
        ['C07', 'Der Muskel: Fäden, die gleiten', '肌肉：会滑动的细丝', 'The muscle: filaments that slide', { status: 'ready', deep: true, pre: ['Y-B03'] }],
        ['C08', 'Hormone: Botschaften im Blut', '激素：血液里的信使', 'Hormones: messages in the blood', { status: 'ready', deep: true, pre: ['Y-C05'] }],
        ['C09', 'Schwangerschaft: neun Monate in der Gebärmutter', '怀孕：在子宫里的九个月', 'Pregnancy: nine months in the womb', { status: 'ready', deep: true, pre: ['Y-B02'] }],
        ['C10', 'Blutgerinnung: Wie eine Wunde sich schließt', '血液凝固：伤口怎样封上', 'Blood clotting: how a wound closes', { status: 'ready', deep: true, pre: ['Y-B02'] }],
        ['C11', 'Das Gehirn: Wer macht was?', '大脑：谁负责什么？', 'The brain: who does what?', { status: 'ready', deep: true, pre: ['Y-C02'] }],
        ['C12', 'Blutgefäße: Arterien, Kapillaren, Venen', '血管：动脉、毛细血管、静脉', 'Blood vessels: arteries, capillaries, veins', { status: 'ready', deep: true, pre: ['Y-B02'] }],
        ['C13', 'Allergie: Fehlalarm der Abwehr', '过敏：免疫系统的误报', 'Allergy: a false alarm of the defences', { status: 'ready', deep: true }],
        ['C14', 'Das Lymphsystem: Abfluss und Wachposten', '淋巴系统：排水管与哨所', 'The lymph system: drain and guard post', { status: 'ready', deep: true }],
        ['C15', 'Knochen: leicht, stark und immer im Umbau', '骨头：又轻又强，不断重建', 'Bone: light, strong and always being rebuilt', { status: 'ready', deep: true }],
        ['D01', 'Das Aktionspotenzial: Strom in Nerven', '动作电位：神经里的电信号', 'The action potential: electricity in nerves', { status: 'ready', deep: true, pre: ['Y-C02'] }],
        ['D02', 'Die Synapse: Curare, Botox und Nervengift', '突触：箭毒、肉毒毒素与神经毒剂', 'The synapse: curare, botox and nerve agents', { status: 'ready', deep: true, pre: ['Y-D01'] }],
        ['D03', 'Antikörper: Millionen Schlüssel aus wenigen Teilen', '抗体：少数零件拼出百万把钥匙', 'Antibodies: millions of keys from a few parts', { status: 'ready', deep: true, pre: ['Y-C03', 'L-C05'] }],
        ['D04', 'Myelin: Wie Nerven schnell werden', '髓鞘：神经怎样变快', 'Myelin: how nerves become fast', { status: 'ready', deep: true, pre: ['Y-D01'] }],
        ['D05', 'Die Sehzelle: ein Lichtteilchen genügt', '视细胞：一个光子就够了', 'The vision cell: one particle of light is enough', { status: 'ready', deep: true, pre: ['Y-B08', 'Y-D01'] }]
      ]
    },
    {
      id: 'natur', prefix: 'J', dir: 'natur', color: '#2f7d78', icon: 'leaf',
      name: { de: 'Natur und Umwelt', zh: '自然与环境', en: 'Nature and environment' },
      desc: { de: 'Blüten und Blätter aufschneiden, Insekten, Fische und Vögel untersuchen, Energie durch Nahrungsketten verfolgen und der Evolution zusehen.',
              zh: '切开花和叶子，研究昆虫、鱼和鸟，追踪食物链中的能量，再看看进化怎样发生。',
              en: 'Cut open flowers and leaves, examine insects, fish and birds, follow energy through food chains and watch evolution at work.' },
      lessons: [
        ['B01', 'Von der Blüte zur Kirsche', '从花到樱桃', 'From flower to cherry', { status: 'ready', deep: true }],
        ['B02', 'Das Blatt und seine Spaltöffnungen', '叶子和它的气孔', 'The leaf and its stomata', { status: 'ready', deep: true, pre: ['L-B01'] }],
        ['B03', 'Insekten: Raupe, Puppe, Schmetterling', '昆虫：毛虫、蛹、蝴蝶', 'Insects: caterpillar, pupa, butterfly', { status: 'ready', deep: true }],
        ['B04', 'Fische: atmen und schweben im Wasser', '鱼：在水中呼吸和悬浮', 'Fish: breathing and floating in water', { status: 'ready', deep: true }],
        ['B05', 'Vögel: die Feder und das Ei', '鸟：羽毛和蛋', 'Birds: the feather and the egg', { status: 'ready', deep: true }],
        ['B06', 'Dinosaurier: Größe und Spuren', '恐龙：体形与足迹', 'Dinosaurs: size and tracks', { status: 'ready', deep: true }],
        ['B07', 'Fossilien: Leben aus Stein', '化石：石头里的生命', 'Fossils: life in stone', { status: 'ready', deep: true }],
        ['B08', 'Der Wald: ein Haus mit vier Stockwerken', '森林：一座四层的房子', 'The forest: a house with four storeys', { status: 'ready', deep: true }],
        ['B09', 'Der Tanz der Honigbiene', '蜜蜂的舞蹈', 'The dance of the honeybee', { status: 'ready', deep: true, pre: ['J-B03'] }],
        ['B10', 'Pilze: Das Wichtigste ist unter der Erde', '蘑菇：最重要的部分在地下', 'Mushrooms: the main part is underground', { status: 'ready', deep: true, pre: ['J-B08'] }],
        ['B11', 'Das Watt: Leben im Schlick', '滩涂：泥里的生命', 'Tidal flats: life in the mud', { status: 'ready', deep: true }],
        ['B12', 'Die Bohne keimt', '豆子发芽', 'The bean germinates', { status: 'ready', deep: true }],
        ['B13', 'Das Spinnennetz: stärker als Stahl?', '蛛网：比钢还强？', 'The spider web: stronger than steel?', { status: 'ready', deep: true }],
        ['B14', 'Winterschlaf: Der Igel spart Energie', '冬眠：刺猬怎样节省能量', 'Hibernation: the hedgehog saves energy', { status: 'ready', deep: true }],
        ['B15', 'Vom Ei zum Frosch', '从卵到青蛙', 'From egg to frog', { status: 'ready', deep: true }],
        ['B16', 'Die Ameisenstraße: ein Weg ohne Chef', '蚂蚁之路：没有指挥的路线', 'The ant trail: a route without a boss', { status: 'ready', deep: true }],
        ['C01', 'Energiepyramide: Warum gibt es so wenige Störche?', '能量金字塔：鹳为什么这么少？', 'The energy pyramid: why are there so few storks?', { status: 'ready', deep: true, pre: ['J-B02'] }],
        ['C02', 'Natürliche Auslese: der Birkenspanner', '自然选择：桦尺蛾', 'Natural selection: the peppered moth', { status: 'ready', deep: true }],
        ['C03', 'Epidemie: Wie eine Krankheit sich ausbreitet', '流行病：疾病怎样传播', 'Epidemic: how a disease spreads', { status: 'ready', deep: true, pre: ['Y-C03'] }],
        ['C04', 'Warum Pflanzen zum Licht wachsen', '植物为什么向光生长', 'Why plants grow towards light', { status: 'ready', deep: true, pre: ['J-B02'] }],
        ['C05', 'Arm, Huf, Flosse, Flügel: ein Bauplan', '手臂、马蹄、鳍与翅膀：同一张蓝图', 'Arm, hoof, flipper, wing: one building plan', { status: 'ready', deep: true, pre: ['J-C02'] }],
        ['C06', 'Der See im Jahreslauf: Atmen und Umkippen', '湖泊的一年：呼吸与“翻塘”', 'A lake through the year: breathing and dying', { status: 'ready', deep: true, pre: ['J-C01'] }],
        ['C07', 'Korallenriff: eine Wohngemeinschaft in Gefahr', '珊瑚礁：陷入危险的共同体', 'Coral reef: a partnership in danger', { status: 'ready', deep: true, pre: ['J-C01'] }],
        ['C08', 'Wie kommt das Wasser in den Wipfel?', '水怎样到达树梢？', 'How does water get to the treetop?', { status: 'ready', deep: true, pre: ['J-B02'] }],
        ['C09', 'Der Pottwal: 50 Minuten ohne Luft', '抹香鲸：50 分钟不呼吸', 'The sperm whale: 50 minutes without air', { status: 'ready', deep: true, pre: ['Y-B01'] }],
        ['C10', 'Malaria: ein Parasit mit zwei Wirten', '疟疾：有两个宿主的寄生虫', 'Malaria: a parasite with two hosts', { status: 'ready', deep: true }],
        ['D01', 'Der Weg zum Menschen: erst die Füße, dann der Kopf', '走向人类：先有脚，后有脑', 'The way to humans: first the feet, then the head', { status: 'ready', deep: true, pre: ['J-C05'] }],
        ['D02', 'Verwandt? Die DNA verrät es', '是亲戚吗？DNA 告诉你', 'Related? The DNA tells', { status: 'ready', deep: true, pre: ['L-C02', 'J-C05'] }],
        ['D03', 'Aus eins mach zwei: Wie Arten entstehen', '一分为二：物种怎样形成', 'One becomes two: how species arise', { status: 'ready', deep: true, pre: ['J-C02'] }],
        ['D04', 'Der Stickstoffkreislauf', '氮循环', 'The nitrogen cycle', { status: 'ready', deep: true, pre: ['J-C01'] }]
      ]
    }
  ]
};
