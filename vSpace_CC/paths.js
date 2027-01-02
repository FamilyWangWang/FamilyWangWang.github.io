/* vSpace – Lernwege nach Klasse / 按年级的学习路线 / learning paths by school year.

   window.VSPACE_PATHS[<grade>][<subject id>] = list of units, in teaching order:
     [German title, Chinese title, English title, 'core lesson ids', 'extra lesson ids']
   Core lessons are the recommended route, extra lessons go deeper. Every ready lesson appears exactly once in the
   whole file, never in a year below its level (A 5–6, B 7–8, C 9–10, D 11–13), and after its prerequisites
   (other subjects of the same year may run in parallel).  Check after every change:  node tools/check-paths.js
   The order is a suggestion for a German Gymnasium; the real curricula differ between the Länder and schools. */
window.VSPACE_PATHS = {
  5: {
    physik: [
      ['Strom und Magnete', '电与磁铁', 'Electricity and magnets', 'E-A01 E-A02 E-A03 E-A04'],
      ['Wiegen und messen', '称量与测量', 'Weighing and measuring', 'M-A02 M-A03']
    ],
    mathe: [
      ['Körper und Quader', '立体与长方体', 'Solids and cuboids', 'G-A01 G-A02 G-A03']
    ]
  },
  6: {
    physik: [
      ['Licht und Sehen', '光与视觉', 'Light and seeing', 'O-A01 O-A02 O-A03'],
      ['Schall und Hören', '声音与听觉', 'Sound and hearing', 'S-A01 S-A02'],
      ['Kräfte und Wärme', '力与冷热', 'Forces and warmth', 'M-A01 W-A01 W-A02']
    ],
    mathe: [
      ['Zufall und Häufigkeit', '随机与频率', 'Chance and frequency', 'P-A01']
    ],
    chemie: [
      ['Stoffe untersuchen und trennen', '研究和分离物质', 'Examining and separating substances', 'T-A01 T-A02']
    ]
  },
  7: {
    physik: [
      ['Schatten, Spiegel, Brechung', '影子、镜子与折射', 'Shadows, mirrors, refraction', 'O-B01 O-B02 O-B03 O-B04 O-B05', 'O-B09 O-B13 O-B11 O-B12 O-B10'],
      ['Linsen, Auge und Farben', '透镜、眼睛与颜色', 'Lenses, the eye and colours', 'O-B06 O-B07 O-B08', 'O-B14'],
      ['Töne und Lautstärke', '音调与响度', 'Pitch and loudness', 'S-B01 S-B02 S-B03', 'S-B04 S-B05'],
      ['Ladung und Schaltungen', '电荷与电路', 'Charge and circuits', 'E-B08 E-B01 E-B02 E-B03 E-B07 E-B16', 'E-B11 E-B17'],
      ['Erde, Mond und Sonne', '地球、月亮与太阳', 'Earth, Moon and Sun', 'U-B01 U-B02', 'U-B05 U-B04 U-B03'],
      ['Raumfahrt, Kometen, Sonne', '航天、彗星与太阳', 'Space flight, comets, Sun', 'U-B06 U-B07 U-B08 U-B09'],
      ['Richtig experimentieren', '正确地做实验', 'Doing experiments properly', 'EX-B01 EX-B02 EX-B05']
    ],
    mathe: [
      ['Zahlen, Prozente, Terme', '数、百分数与代数式', 'Numbers, percentages, terms', 'I-B05 I-B06 I-B04 I-B02'],
      ['Zuordnungen', '对应关系', 'Proportions', 'F-B02 F-B01'],
      ['Winkel und Dreiecke', '角与三角形', 'Angles and triangles', 'G-B09 G-B12 G-B07 G-B11', 'G-B18'],
      ['Besondere Linien und Thales', '特殊线与泰勒斯定理', 'Special lines and Thales', 'G-B10 G-B16 G-B08', 'G-B17 G-B15'],
      ['Daten und Wahrscheinlichkeit', '数据与概率', 'Data and probability', 'P-B07 P-B01 P-B02', 'P-B08'],
      ['Knobeln: Wege, Spiele, Logik', '解谜：路线、游戏与逻辑', 'Puzzles: walks, games, logic', 'MK-B07 MK-B05', 'MK-B06 MK-B08'],
      ['Knobeln: Teiler, Primzahlen, Fibonacci', '解谜：因数、质数与斐波那契', 'Puzzles: divisors, primes, Fibonacci', 'MK-B09 MK-B10', 'MK-B11 MK-B13'],
      ['Knobeln: geschickt zählen', '解谜：巧妙计数', 'Puzzles: counting cleverly', 'MK-B24 MK-B25', 'MK-B23'],
      ['Knobeln: Ziffern und Stellen', '解谜：数字与数位', 'Puzzles: digits and places', 'MK-B36 MK-B35', '']
    ],
    chemie: [
      ['Stoffe und Teilchen', '物质与粒子', 'Substances and particles', 'T-B01 T-B06 T-B02 T-B10', 'T-B04 T-B09 T-B07 T-B05 T-B08 T-B11'],
      ['Luft und Verbrennung', '空气与燃烧', 'Air and combustion', 'T-B03 R-B01 R-B12 R-B04 R-B13', 'R-B14']
    ],
    biologie: [
      ['Zellen', '细胞', 'Cells', 'L-B01 L-B02 L-B03'],
      ['Knochen, Gelenke, Zähne', '骨骼、关节与牙齿', 'Bones, joints, teeth', 'Y-B03 Y-B05 Y-B06'],
      ['Pflanzen', '植物', 'Plants', 'J-B12 J-B01 J-B18 J-B19'],
      ['Insekten, Spinnen, Fische, Vögel', '昆虫、蜘蛛、鱼、鸟', 'Insects, spiders, fish, birds', 'J-B03 J-B13 J-B04 J-B05 J-B09 J-B17'],
      ['Leben im Watt und im Winter', '滩涂与冬天里的生命', 'Life in the tidal flats and in winter', 'J-B11 J-B14'],
      ['Dinosaurier und Fossilien', '恐龙与化石', 'Dinosaurs and fossils', 'J-B06 J-B07']
    ],
    geografie: [
      ['Karten und Höhen', '地图与海拔', 'Maps and altitude', 'D-B01 D-B09'],
      ['Platten und Vulkane', '板块与火山', 'Plates and volcanoes', 'X-B01 X-B02', 'X-B05'],
      ['Gesteine und Krater', '岩石与陨石坑', 'Rocks and craters', 'X-B03', 'X-B04']
    ],
    informatik: [
      ['Nullen und Einsen', '0 和 1', 'Zeros and ones', 'IN-B01 IN-B08 IR-B02']
    ],
    technik: [
      ['Schloss und Schlüssel', '锁与钥匙', 'Lock and key', 'TM-B01']
    ],
    geschichte: [
      ['Pyramide, Burg und Buchdruck', '金字塔、城堡与印刷', 'Pyramid, castle and printing', 'HA-B03 HA-B01 HT-B01 HA-B11'],
      ['Spuren lesen', '读懂遗迹', 'Reading traces', 'HS-B01 HS-B02 HS-B03'],
      ['Stonehenge und Nebra', '巨石阵与内布拉', 'Stonehenge and Nebra', 'HA-B09 HS-B05']
    ]
  },
  8: {
    physik: [
      ['Strom, Spannung, Widerstand', '电流、电压与电阻', 'Current, voltage, resistance', 'E-B04 E-B05 E-B06 E-B10', 'E-B14 E-B13 E-B15 E-B12 E-B09'],
      ['Kraft, Masse, Dichte', '力、质量与密度', 'Force, mass, density', 'M-B16 M-B01 M-B02 M-B03 M-B04 M-B08', 'M-B20'],
      ['Einfache Maschinen', '简单机械', 'Simple machines', 'M-B05 M-B06 M-B07 M-B12', 'M-B19 M-B15 M-B13 M-B21 M-B11'],
      ['Druck', '压强', 'Pressure', 'M-B09 M-B10', 'M-B14'],
      ['Teilchen und Wärme', '粒子与热', 'Particles and heat', 'W-B01 W-B02 W-B03 W-B04 W-B06', 'W-B05 M-B17 W-B07'],
      ['Messfehler und Diagramme', '测量误差与图表', 'Errors and diagrams', 'EX-B03 EX-B04']
    ],
    mathe: [
      ['Lineare Funktionen', '一次函数', 'Linear functions', 'F-B04 F-B03 F-B05'],
      ['Binomische Formeln und Wurzeln', '乘法公式与根号', 'Binomial formulas and roots', 'I-B01 I-B03'],
      ['Flächen und Kreis', '面积与圆', 'Areas and the circle', 'G-B13 G-B14 G-B05', 'G-B19'],
      ['Prismen und Ansichten', '棱柱与视图', 'Prisms and views', 'G-B01 G-B02 G-B04', 'G-B03 G-B06'],
      ['Mehrstufiger Zufall', '多步随机试验', 'Multi-stage chance', 'P-B03 P-B04', 'P-B05 P-B06'],
      ['Beweisen: möglich oder unmöglich?', '证明：可能还是不可能？', 'Proving: possible or impossible?', 'MK-B01 MK-B02', 'MK-B03 MK-B04 MK-B20'],
      ['Rechnen mit Resten', '用余数计算', 'Calculating with remainders', 'MK-B12', 'MK-B14'],
      ['Geometrie beweisen: Winkel, Flächen, Falten', '几何证明：角、面积与折纸', 'Proving geometry: angles, areas, folding', 'MK-B15 MK-B17', 'MK-B16 MK-B19'],
      ['Netze beweisen: Party und Leitungen', '网络中的证明：聚会与管线', 'Proving with networks: party and pipes', 'MK-B21 MK-B22', ''],
      ['Geometrie beweisen: Hilfslinien und Verhältnisse', '几何证明：辅助线与比例', 'Proving geometry: extra lines and ratios', 'MK-B26 MK-B27', 'MK-B28 MK-B38 MK-B39'],
      ['Beweisideen: unendlich viele, das Extreme, das Feste', '证明思想：无穷、极端与不变', 'Proof ideas: infinitely many, the extreme, the fixed', 'MK-B29 MK-B30', 'MK-B31 MK-B32'],
      ['Gleichungen mit ganzen Zahlen', '整数方程', 'Equations with whole numbers', 'MK-B33 MK-B34', 'MK-B37']
    ],
    chemie: [
      ['Massen und Reaktionsgleichungen', '质量与化学方程式', 'Masses and equations', 'R-B02 R-B05 R-B06 R-B03', 'R-B07 R-B08'],
      ['Metalle, Oxide, Säuren', '金属、氧化物与酸', 'Metals, oxides, acids', 'R-B09 R-B11 R-B10'],
      ['Atombau und Periodensystem', '原子结构与元素周期表', 'Atoms and the periodic table', 'B-B01 B-B02', 'B-B03']
    ],
    biologie: [
      ['Atmung und Herz', '呼吸与心脏', 'Breathing and the heart', 'Y-B01 Y-B02'],
      ['Verdauung', '消化', 'Digestion', 'Y-B09 Y-B04 Y-B10'],
      ['Haut und Auge', '皮肤与眼睛', 'Skin and eye', 'Y-B07 Y-B08'],
      ['Blatt, Wald und Pilze', '叶子、森林与蘑菇', 'Leaf, forest and mushrooms', 'J-B02 J-B08 J-B10'],
      ['Frösche und Ameisen', '青蛙与蚂蚁', 'Frogs and ants', 'J-B15 J-B16']
    ],
    geografie: [
      ['Wasser formt die Landschaft', '水塑造地貌', 'Water shapes the landscape', 'D-B02 D-B03 D-B13', 'D-B04'],
      ['Flüsse und Hochwasser', '河流与洪水', 'Rivers and floods', 'D-B05 D-B06'],
      ['Küste, Wind und Eis', '海岸、风与冰', 'Coast, wind and ice', 'D-B07 D-B10', 'D-B08'],
      ['Mensch und Land', '人与土地', 'People and land', 'GM-B01 GM-B02'],
      ['Hänge in Bewegung', '会滑动的山坡', 'Slopes on the move', 'D-B11 D-B12'],
      ['Schiffe und Städte', '船与城市', 'Ships and cities', 'GM-B03 GM-B04 GM-B05']
    ],
    informatik: [
      ['Algorithmen und Netze', '算法与网络', 'Algorithms and networks', 'IN-B02 IN-B03 IN-B04 IN-B06 IN-B07 IN-B09 IN-B10 IN-B11 IN-B12 IR-B01 IR-B03 IR-B04']
    ],
    technik: [
      ['Brücken, Kräne, Maschinen', '桥、塔吊与机器', 'Bridges, cranes, machines', 'TB-B01 TB-B02 TB-B03 TM-B02 TM-B03 TM-B04 TM-B05 TM-B06 TB-B05'],
      ['Bagger, Segel, Tunnel', '挖掘机、帆船与隧道', 'Excavator, sail, tunnel', 'TM-B07 TM-B08 TB-B04'],
      ['Fahrrad, Reißverschluss, Rolltreppe', '自行车、拉链与扶梯', 'Bicycle, zip, escalator', 'TM-B09 TM-B10 TM-B11'],
      ['Geräte im Haus', '家里的设备', 'Devices at home', 'TG-B01 TG-B02 TG-B03'],
      ['Stift, Strichcode, Melder', '圆珠笔、条码与报警器', 'Pen, bar code, alarm', 'TG-B04 TG-B05 TG-B06']
    ],
    geschichte: [
      ['Rom und Griechenland', '罗马与希腊', 'Rome and Greece', 'HA-B02 HA-B04 HT-B02 HA-B05'],
      ['Stadt und Krankheit', '城市与疾病', 'City and disease', 'HA-B12 HS-B08'],
      ['Kran, Mühle und Schiffe', '起重机、风车与船', 'Crane, mill and ships', 'HA-B06 HT-B03 HT-B09 HT-B11'],
      ['Kathedrale, Fachwerk und Eisen', '大教堂、木构架与铁', 'Cathedral, timber frame and iron', 'HA-B07 HA-B08 HT-B05'],
      ['Weben mit Programm', '用程序织布', 'Weaving with a program', 'HT-B06'],
      ['Technik im alten China', '中国古代技术', 'Technology in ancient China', 'HT-B04 HT-B07 HA-B10 HT-B08 HT-B10 HT-B12'],
      ['Norden finden', '找到北方', 'Finding north', 'HS-B04'],
      ['Schrift und Knoten entziffern', '破译文字与绳结', 'Deciphering scripts and knots', 'HS-B06 HS-B07']
    ]
  },
  9: {
    physik: [
      ['Leistung und Schaltungen', '电功率与电路', 'Power and circuits', 'E-C01 E-C02', 'E-C18 E-C19 E-C20 E-C21 E-C22 E-C23 E-C14 E-C15 E-C11 E-C12 E-C13 E-C09'],
      ['Bewegungen', '运动', 'Motion', 'M-C01 M-C02 M-C03 M-C11', 'M-C22 M-C41 M-C42 M-C31 M-C39 M-C38 M-C24 M-B18'],
      ['Kraft und Bewegung', '力与运动', 'Force and motion', 'M-C09 M-C28 M-C04', 'M-C19 M-C32 M-C17 M-C12 M-C43 M-C46 M-C21 M-C40 M-C14'],
      ['Arbeit und Energie', '功与能量', 'Work and energy', 'M-C05 M-C06', 'M-C20 M-C44 M-C45 M-C23 M-C25 M-C37 M-C13 M-C15'],
      ['Druck und Auftrieb', '压强与浮力', 'Pressure and buoyancy', 'M-C08 M-C07 M-C10', 'M-C26 M-C16 M-C27 M-C33 M-C34 M-C35 M-C36 M-C47'],
      ['Linsen und Geräte', '透镜与光学仪器', 'Lenses and instruments', 'O-C01 O-C02', 'O-C03 O-C04 O-C09 O-C10 O-C05 O-C06 O-C07 O-C08'],
      ['Jahreszeiten und Sternhimmel', '四季与星空', 'Seasons and the night sky', 'U-C01 U-C02', 'U-C03 U-C05 U-C04'],
      ['Sterne und Milchstraße', '恒星与银河', 'Stars and the Milky Way', 'U-C08 U-C07', 'U-C06 U-C09'],
      ['Messungen auswerten', '分析测量结果', 'Evaluating measurements', 'EX-C01 EX-C02', 'M-C29']
    ],
    mathe: [
      ['Potenzen und Wurzeln', '幂与根号', 'Powers and roots', 'I-C10 I-C01', 'I-C12 I-C11'],
      ['Satz des Pythagoras', '勾股定理', 'Pythagoras’ theorem', 'G-C13 G-C04', 'G-C23 G-C24 G-C09'],
      ['Ähnlichkeit', '相似', 'Similarity', 'G-C12 G-C06', 'G-C27'],
      ['Quadratische Funktionen', '二次函数', 'Quadratic functions', 'F-C02 F-C09 F-C05', 'F-C08 F-C06'],
      ['Kreis und Zylinder', '圆与圆柱', 'Circle and cylinder', 'I-C02 G-C01', 'G-C26 G-C19 G-C20 G-C18'],
      ['Bedingte Wahrscheinlichkeit', '条件概率', 'Conditional probability', 'P-C01 P-C02', 'P-C03 P-C05 P-C07 P-C04'],
      ['Daten auswerten', '分析数据', 'Analysing data', 'P-C06 P-C08', 'P-C09'],
      ['Zahlen im Wettbewerb: Euklid und die Krüge', '竞赛中的数：辗转相除与倒水', 'Numbers in competitions: Euclid and the jugs', 'MK-C01', 'MK-C02'],
      ['Kürzeste Wege, Ansichten, falsche Muster', '最短路线、视图与骗人的规律', 'Shortest ways, views, false patterns', 'MK-B18 MK-C04', 'MK-C03'],
      ['Doppelt zählen und wiegen', '算两次与称量', 'Counting twice and weighing', 'MK-C05 MK-C06', 'MK-C07'],
      ['Geometrie im Wettbewerb: Wege, Winkel, Kreise', '竞赛几何：路线、角与圆', 'Competition geometry: ways, angles, circles', 'MK-C08 MK-C10', 'MK-C09 MK-C11 MK-C22 MK-C23 MK-C21 MK-C24 MK-C25'],
      ['Zahlen im Wettbewerb: Tripel, Reste, Mittelwerte', '竞赛中的数：勾股数、余数与平均数', 'Numbers in competitions: triples, remainders, means', 'MK-C14 MK-C15', 'MK-C13 MK-C16'],
      ['Zahlen im Wettbewerb: zerlegen und eingrenzen', '竞赛中的数：分解与缩小范围', 'Numbers in competitions: factors and bounds', 'MK-C17 MK-C19', 'MK-C18 MK-C20']
    ],
    chemie: [
      ['Salze und Elementfamilien', '盐与元素家族', 'Salts and element families', 'B-C06 B-C07 B-C01 B-C08', 'B-C09 T-C02'],
      ['Moleküle', '分子', 'Molecules', 'B-C02 B-C03 B-C04'],
      ['Stoffmenge und Mol', '物质的量与摩尔', 'Amount of substance and mole', 'R-C01 R-C04 R-C05', 'R-C06 R-C07 R-C12 R-C08 R-C09 R-C10 R-C11 R-C13 T-C11'],
      ['Redoxreaktionen', '氧化还原反应', 'Redox reactions', 'Z-C05 Z-C01 Z-C09 Z-C02', 'Z-C08 Z-C07'],
      ['Stoffe nachweisen', '检验物质', 'Identifying substances', 'T-C04 T-C01', 'T-C05 T-C06 T-C07 T-C08 T-C03 T-C10 T-C12']
    ],
    biologie: [
      ['Stofftransport und Enzyme', '细胞的物质运输与酶', 'Transport in cells and enzymes', 'L-C01 L-C09 L-C10', 'L-C12 L-C11'],
      ['Blut', '血液', 'Blood', 'Y-C01 Y-C12 Y-C10'],
      ['Immunsystem und Epidemien', '免疫系统与流行病', 'Immune system and epidemics', 'Y-C16 Y-C03 J-C03 Y-C14 Y-C13 J-C10'],
      ['Bakterien und Viren', '细菌与病毒', 'Bacteria and viruses', 'L-C07 L-C08'],
      ['Niere und Hormone', '肾脏与激素', 'Kidney and hormones', 'Y-C04 Y-C05 Y-C08'],
      ['Nerven und Sinne', '神经与感官', 'Nerves and senses', 'Y-C02 Y-C11 Y-C06'],
      ['Muskeln und Knochen', '肌肉与骨骼', 'Muscles and bone', 'Y-C07 Y-C15'],
      ['Schwangerschaft', '怀孕', 'Pregnancy', 'Y-C09'],
      ['Pflanzen: Licht und Wasser', '植物：光与水', 'Plants: light and water', 'J-C04 J-C08 J-C11'],
      ['Ökosysteme', '生态系统', 'Ecosystems', 'J-C14 J-C01 J-C06 J-C07', 'J-C09'],
      ['Verhalten und Forschen', '行为与研究方法', 'Behaviour and research', 'J-C12 J-C13 J-C16']
    ],
    geografie: [
      ['Wetter: Fronten und Regen', '天气：锋面与降雨', 'Weather: fronts and rain', 'D-C01 D-C10'],
      ['Winde der Tropen', '热带的风', 'Winds of the tropics', 'D-C03 D-C04', 'D-C05'],
      ['Klimadiagramme und Pflanzenzonen', '气候图与植被带', 'Climate diagrams and plant zones', 'D-B14 D-C08'],
      ['Meer, Eis und Klima', '海洋、冰与气候', 'Sea, ice and climate', 'D-C02 D-C07 D-C09 D-C15', 'D-C06'],
      ['Wasser, Stadt und Bevölkerung', '水、城市与人口', 'Water, cities and population', 'GM-C01 GM-C02 GM-C03', 'GM-C04'],
      ['Energie aus dem Boden', '来自地下的能源', 'Energy from the ground', 'X-C04 GM-C05'],
      ['Gebirge, Inselketten und Atolle', '山脉、岛链与环礁', 'Mountains, island chains and atolls', 'X-C03 X-C01 D-C16'],
      ['Erdgeschichte', '地球历史', 'History of the Earth', 'X-C02']
    ],
    informatik: [
      ['Codes und Geheimschriften', '编码与密码', 'Codes and secret writing', 'IN-B05 IN-C01 IN-C04 IN-C07 IN-C12 IN-C14'],
      ['Wie Computer rechnen', '计算机怎样计算', 'How computers calculate', 'IR-C01 IR-C03 IR-C04 IR-C07 IR-C08']
    ],
    technik: [
      ['Bögen und Getriebe', '拱与传动', 'Arches and gears', 'TB-C01 TB-C02 TB-C04 TM-C01 TM-C04'],
      ['Kuppel und Schaltung', '穹顶与变速箱', 'Dome and gearbox', 'TB-C05 TM-C10'],
      ['Bremse und Mikrowelle', '碟刹与微波炉', 'Brake and microwave', 'TM-C11 TG-C05'],
      ['Herd und Kopfhörer', '电磁炉与耳机', 'Hob and headphones', 'TG-C03 TG-C04']
    ],
    geschichte: [
      ['Himmel und Erde messen', '测量天与地', 'Measuring sky and Earth', 'HS-C01 HT-C01 HA-C01 HS-C04'],
      ['Die erste Dampfmaschine', '最早的蒸汽机', 'The first steam engine', 'HT-C05'],
      ['Die Kohlenstoff-Uhr', '碳时钟', 'The carbon clock', 'HS-C03'],
      ['Uhren auf See und an Land', '海上与陆上的钟', 'Clocks at sea and on land', 'HS-C02 HT-C04'],
      ['Nachrichten senden und verschlüsseln', '发送与加密消息', 'Sending and coding messages', 'HT-C02 HT-C03']
    ]
  },
  10: {
    physik: [
      ['Elektromagnetismus', '电磁学', 'Electromagnetism', 'E-C08 E-C03 E-C04 E-C05 E-C06 E-C07', 'E-C16 E-C17 E-C10'],
      ['Wärme und Energie', '热与能量', 'Heat and energy', 'W-C01 W-C06 W-C05 W-C08', 'W-C12 W-C13 W-C14 W-C10 W-C07 W-C17 W-C11'],
      ['Wärmetransport', '热的传递', 'Heat transfer', 'W-C02 W-C03 W-C04', 'W-C16 W-C18 W-C15 W-C09'],
      ['Schwingungen und Lärm', '振动与噪声', 'Oscillations and noise', 'S-C01 S-C02 S-C03', 'S-C08 S-C04 S-C05 S-C06 S-C07 S-C09 M-C30'],
      ['Atome und Radioaktivität', '原子与放射性', 'Atoms and radioactivity', 'K-C01 K-C02 K-C03 K-C04', 'K-C05'],
      ['Versuche planen', '设计实验', 'Planning experiments', 'EX-C03']
    ],
    mathe: [
      ['Trigonometrie', '三角学', 'Trigonometry', 'G-C14 G-C17 G-C25 G-C22 F-C01', 'F-C03'],
      ['Exponentielles Wachstum', '指数增长', 'Exponential growth', 'F-C04 F-C07 F-C11 I-C13', 'I-C14'],
      ['Potenzfunktionen und Hyperbeln', '幂函数与双曲线', 'Power functions and hyperbolas', 'F-C10 F-C12'],
      ['Pyramide, Kegel, Kugel', '棱锥、圆锥与球', 'Pyramid, cone, sphere', 'G-C02 G-C21 G-C15 G-C03', 'G-C11 G-C16 G-C07 G-C10 G-C08 G-C05 MK-C12'],
      ['Unendlich und vierdimensional', '无穷与四维', 'Infinite and four-dimensional', 'I-C03', 'I-C06 I-C08 I-C04 I-C05 I-C07 I-C09'],
      ['Koordinaten im Raum', '空间坐标', 'Coordinates in space', 'V-C01']
    ],
    chemie: [
      ['Säuren und Laugen', '酸与碱', 'Acids and bases', 'H-C01 H-C02 H-C03 H-C07', 'H-C05 H-C04 H-C06 T-B12 T-C13'],
      ['Batterien und Elektrolyse', '电池与电解', 'Batteries and electrolysis', 'Z-C03 Z-C04', 'Z-C06'],
      ['Schnelle und langsame Reaktionen', '快反应与慢反应', 'Fast and slow reactions', 'R-C02 R-C03 R-C14', 'T-C09'],
      ['Organische Chemie: der Einstieg', '有机化学入门', 'Organic chemistry: first steps', 'B-C05 C-C01 C-C02 C-C03 C-C04 C-C06 C-C09', 'C-C08 C-C07 C-C10']
    ],
    biologie: [
      ['Erbinformation', '遗传信息', 'Genetic information', 'L-C02 L-C05'],
      ['Zellteilung', '细胞分裂', 'Cell division', 'L-C03 L-C04 L-C13'],
      ['Vererbung und Evolution', '遗传与进化', 'Heredity and evolution', 'L-C06 J-C02 J-C05 J-C15 L-C14']
    ],
    geografie: [
      ['Eiszeit und Böden', '冰期与土壤', 'Ice age and soils', 'D-C11 D-C12']
    ],
    informatik: [
      ['Algorithmen, KI und 3D-Grafik', '算法、人工智能与三维图形', 'Algorithms, AI and 3D graphics', 'IN-C02 IN-C03 IN-C05 IN-C06 IN-C08 IN-C09 IN-C10 IN-C11 IN-C13 IR-C02 IR-C05 IR-C06 IR-C09 IR-C10 IR-C11 IR-C12']
    ],
    technik: [
      ['Uhren, Triebwerke, Raketen', '钟表、发动机与火箭', 'Clocks, engines, rockets', 'TM-C02 TM-C03 TB-C03 TM-C05 TM-C06 TM-C07'],
      ['Hubschrauber und Roboter', '直升机与机器人', 'Helicopter and robot', 'TM-C08 TM-C09'],
      ['Bildschirm und Navigation', '屏幕与导航', 'Screen and navigation', 'TG-C01 TG-C02']
    ]
  },
  11: {
    physik: [
      ['Würfe, Kreise, Stöße', '抛体、圆周运动与碰撞', 'Throws, circles, collisions', 'M-D01 M-D02 M-D03', 'M-D14 M-D15'],
      ['Gravitation und Planeten', '引力与行星', 'Gravitation and planets', 'M-D04 M-D05', 'M-D16 M-D17 M-D18 M-D19 U-D01 U-D05 U-D12 U-D11'],
      ['Drehbewegungen', '转动', 'Rotation', 'M-D06 M-D07 M-D08', 'M-D09 U-D10'],
      ['Strömungen', '流体', 'Flow', 'M-D12', 'M-D13'],
      ['Schwingungen und Wellen', '振动与波', 'Oscillations and waves', 'S-D01 S-D05 S-D02 S-D03 S-D04', 'S-D06 S-D07 S-D08 S-D10 S-D09 S-D14 S-D16 S-D17 S-D13 S-D15 S-D11 S-D12'],
      ['Gase und Wärmekraftmaschinen', '气体与热机', 'Gases and heat engines', 'W-D01 W-D02 W-D03 W-D04', 'W-D05 W-D06 W-D07 W-D08 W-D14 W-D15'],
      ['Wetter und Klima', '天气与气候', 'Weather and climate', 'W-D13 W-D16', 'W-D09 W-D10 W-D11 W-D12']
    ],
    mathe: [
      ['Ableitung', '导数', 'Derivatives', 'A-D01 A-D26 A-D02 A-D25', 'A-D31 F-D02 F-D01'],
      ['Ableitungsregeln', '求导法则', 'Rules of differentiation', 'A-D27 A-D28 A-D29 A-D30'],
      ['Funktionen untersuchen und finden', '研究函数和求函数', 'Studying and finding functions', 'F-D05 F-D06', 'F-D07'],
      ['Vektoren und Geraden', '向量与直线', 'Vectors and lines', 'V-D01 V-D02 V-D04'],
      ['Binomialverteilung', '二项分布', 'Binomial distribution', 'P-D01 P-D02', 'P-D04']
    ],
    chemie: [
      ['Chemisches Gleichgewicht', '化学平衡', 'Chemical equilibrium', 'R-D01 R-D02 R-D03 C-C05', 'R-D04 R-D15 R-D16'],
      ['Energie und Entropie', '能量与熵', 'Energy and entropy', 'R-D05 R-D07 R-D08', 'R-D06'],
      ['Kinetik', '反应动力学', 'Kinetics', 'R-D09 R-D11', 'R-D10 R-D17 R-D18 R-D19 R-D20 R-D13 R-D14'],
      ['Trennen und Analysieren', '分离与分析', 'Separating and analysing', 'T-D01', 'T-D02 T-D03 T-D04 T-D05 T-D06 T-D07 T-D08 T-D09']
    ],
    biologie: [
      ['Energie in der Zelle', '细胞中的能量', 'Energy in the cell', 'L-D02 L-D06 L-D05 L-D10']
    ],
    geografie: [
      ['Wasser unter der Erde und im Delta', '地下水与三角洲', 'Water below the ground and in the delta', 'D-C14 D-C13 GM-C06'],
      ['Die Erde von oben', '从天上看地球', 'The Earth from above', 'GM-C07']
    ],
    informatik: [
      ['Grenzen und Codes', '极限与编码', 'Limits and codes', 'IN-D01 IN-D03 IN-D04'],
      ['Computergrafik', '计算机图形学', 'Computer graphics', 'IR-D04']
    ]
  },
  12: {
    physik: [
      ['Elektrisches Feld', '电场', 'Electric field', 'E-D01 E-D13 E-D02 E-D03 E-D24', 'E-D20 E-D21 E-D22 E-D23'],
      ['Magnetfeld', '磁场', 'Magnetic field', 'E-D12 E-D04 E-D05', 'E-D16 E-D17 E-D18 E-D15'],
      ['Induktion und Schwingkreis', '电磁感应与振荡电路', 'Induction and resonant circuits', 'E-D06 E-D10 E-D07 E-D11', 'E-D19 E-D14'],
      ['Wellenoptik', '波动光学', 'Wave optics', 'O-D01 O-D02 O-D03 O-D04 O-D05', 'O-D07 O-D08 O-D09 O-D10 O-D13'],
      ['Optik in Natur und Technik', '自然与技术中的光学', 'Optics in nature and technology', 'O-D11 O-D12', 'O-D14 O-D15 O-D16 O-D17 O-D18'],
      ['Halbleiter', '半导体', 'Semiconductors', 'E-D08 E-D09']
    ],
    mathe: [
      ['Integral', '积分', 'Integrals', 'A-D03 A-D32 A-D33 A-D34 A-D04', 'A-D35'],
      ['Ebenen und Abstände', '平面与距离', 'Planes and distances', 'V-D03 V-D05 V-D09', 'V-D07 V-D10 V-D11'],
      ['Gleichungssysteme und Matrizen', '方程组与矩阵', 'Systems of equations and matrices', 'V-D13 V-D14 V-D06 V-D08', 'V-D12 V-D15 V-D16 V-D17 V-D18 V-D19'],
      ['Normalverteilung und Tests', '正态分布与检验', 'Normal distribution and tests', 'P-D03 P-D05 P-D10 P-D11', 'P-D06 P-D07 P-D08 P-D09']
    ],
    chemie: [
      ['Säure-Base-Gleichgewichte', '酸碱平衡', 'Acid–base equilibria', 'H-D04 H-D01 H-D02', 'H-D03 H-D09 H-D05 H-D06 H-D07 H-D08 H-D10 H-D11'],
      ['Elektrochemie', '电化学', 'Electrochemistry', 'Z-D03 Z-D04 Z-D06 Z-D01 Z-D02', 'Z-D11 Z-D05 Z-D07 Z-D08 Z-D09 Z-D10'],
      ['Reaktionsmechanismen', '反应机理', 'Reaction mechanisms', 'C-D08 C-D09 C-D01 C-D10', 'C-D12 C-D13 C-D18 R-D12'],
      ['Isomerie und Stereochemie', '同分异构与立体化学', 'Isomerism and stereochemistry', 'C-D19', 'C-D24 C-D25 C-D26 C-D27']
    ],
    biologie: [
      ['Gene kopieren und steuern', '复制与调控基因', 'Copying and controlling genes', 'L-D07 L-D11 L-D08'],
      ['Gentechnik', '基因技术', 'Genetic engineering', 'L-D01 L-D09 L-D03'],
      ['Immunabwehr', '免疫防御', 'Immune defence', 'Y-D03'],
      ['Nervenzellen und Synapsen', '神经细胞与突触', 'Nerve cells and synapses', 'Y-D01 Y-D04 Y-D02 Y-D05']
    ],
    geografie: [
      ['Klima der Erde', '地球气候', 'Climate of the Earth', 'D-D01 X-D01']
    ],
    informatik: [
      ['Schlüssel und lernende Maschinen', '密钥与会学习的机器', 'Keys and learning machines', 'IN-D02 IR-D01 IR-D05 IR-D03'],
      ['Bilder aus Messwerten', '从测量值到图像', 'Pictures from measurements', 'IN-D05']
    ]
  },
  13: {
    physik: [
      ['Photonen und Quanten', '光子与量子', 'Photons and quanta', 'O-D06 Q-D01 Q-D12 Q-D02 Q-D03 Q-D04', 'Q-D07'],
      ['Atomhülle', '原子的电子层', 'The electron shell', 'Q-D05 Q-D06 Q-D08 Q-D10', 'Q-D13 Q-D09 Q-D11'],
      ['Kernphysik', '原子核物理', 'Nuclear physics', 'K-D07 K-D03 K-D01 K-D02', 'K-D04 K-D05 K-D06 K-D08 K-D09 K-D10'],
      ['Teilchenphysik', '粒子物理', 'Particle physics', 'K-D11 K-D12'],
      ['Relativitätstheorie', '相对论', 'Relativity', 'M-D10 M-D11'],
      ['Sterne und Weltall', '恒星与宇宙', 'Stars and the universe', 'U-D02 U-D04 U-D07', 'U-D03 U-D06 U-D08 U-D09']
    ],
    mathe: [
      ['Differentialgleichungen', '微分方程', 'Differential equations', 'A-D13', 'A-D14 A-D15 A-D16'],
      ['Funktionen von zwei Variablen', '二元函数', 'Functions of two variables', 'A-D05 A-D06', 'A-D07 A-D08 A-D10 A-D11'],
      ['Kurven und Flächen im Raum', '空间中的曲线与曲面', 'Curves and surfaces in space', 'A-D09', 'A-D12 A-D17 A-D18 A-D19 A-D20 A-D21 A-D22 A-D23 A-D24 V-D20 F-D03 F-D04'],
      ['Komplexe Zahlen', '复数', 'Complex numbers', 'N-D01 N-D02 N-D03', 'N-D04 N-D05 N-D06 N-D07 N-D08'],
      ['Besondere Körper und Formen', '特殊立体与形状', 'Special solids and shapes', 'G-D01', 'G-D09 G-D02 G-D03 G-D04 G-D05 G-D08 G-D06 G-D07 I-D01 I-D02 I-D03 I-D04']
    ],
    chemie: [
      ['Orbitale und Bindung', '轨道与化学键', 'Orbitals and bonding', 'B-D03 B-D08', 'B-D09 B-D14 B-D15'],
      ['Aromaten und Farbstoffe', '芳香化合物与染料', 'Aromatics and dyes', 'C-D02 C-D11 C-D20 C-D29', 'B-D16 B-D17'],
      ['Naturstoffe', '天然物质', 'Natural compounds', 'C-D05 C-D06 C-D07 C-D04', 'C-D14 C-D15 C-D16 C-D17'],
      ['Kunststoffe', '塑料', 'Plastics', 'C-D03 C-D28', 'C-D21'],
      ['Strukturaufklärung', '结构测定', 'Finding structures', 'C-D22 C-D23'],
      ['Kristalle und Festkörper', '晶体与固体', 'Crystals and solids', 'B-D10', 'B-D01 B-D02 B-D13 B-D11 B-D12'],
      ['Komplexverbindungen', '配位化合物', 'Coordination compounds', 'B-D04', 'B-D05 B-D07 B-D06']
    ],
    biologie: [
      ['Evolution', '进化', 'Evolution', 'L-D04 J-D03 J-D02 J-D01'],
      ['Stoffkreisläufe', '物质循环', 'Cycles of matter', 'J-D04']
    ],
    informatik: [
      ['Quantencomputer', '量子计算机', 'Quantum computers', 'IR-D02']
    ]
  }
};
