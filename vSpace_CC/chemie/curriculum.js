/* Chemie – Lehrplan / 化学课程表 / chemistry curriculum.

   Topics that gain from a 3D bench: glassware experiments (titration, separation, mass balance) and models of the
   particle world (ball-and-stick molecules, electron-pair geometry, ionic lattices).
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   Lesson-id prefixes T / R / B / C / H / Z must not clash with other subjects (physics E O M W S K Q, maths G P V).
   Molecule data shared by several fields lives in chemie/shared/molecules.js. */
(window.CURRICULA = window.CURRICULA || {}).chemie = {
  fields: [
    {
      id: 'stoffe', prefix: 'T', dir: 'stoffe', color: '#2a8a7a', icon: 'flask',
      name: { de: 'Stoffe und Teilchen', zh: '物质与粒子', en: 'Substances and particles' },
      desc: { de: 'Stoffe erkennen, trennen und lösen – und sich vorstellen, was die Teilchen dabei tun.',
              zh: '辨认、分离和溶解物质——想一想粒子在其中做了什么。',
              en: 'Identify, separate and dissolve substances – and picture what the particles do.' },
      lessons: [
        ['A01', 'Stoffeigenschaften: die Dichte', '物质的性质：密度', 'Properties of substances: density', { status: 'ready' }],
        ['A02', 'Trennverfahren', '分离方法', 'Separation methods', { status: 'ready', pre: ['T-A01'] }],
        ['B01', 'Reinstoffe, Gemische und das Teilchenmodell', '纯净物、混合物和粒子模型', 'Pure substances, mixtures and the particle model', { status: 'ready', pre: ['T-A02'] }],
        ['B02', 'Lösen und Löslichkeit', '溶解与溶解度', 'Dissolving and solubility', { status: 'ready', pre: ['T-B01'] }],
        ['C01', 'Chromatographie', '色谱法', 'Chromatography', { status: 'ready', pre: ['T-A02'] }],
        ['C02', 'Flammenfärbung und Linienspektren', '焰色反应与线状光谱', 'Flame tests and line spectra', { status: 'ready', pre: ['B-B01'] }],
        ['C03', 'Photometrie: das Lambert-Beer-Gesetz', '分光光度法：朗伯–比尔定律', 'Photometry: the Beer–Lambert law', { status: 'ready', pre: ['R-C01'] }],
        ['D01', 'Massenspektrometrie und Isotope', '质谱法与同位素', 'Mass spectrometry and isotopes', { status: 'ready', pre: ['B-B01'] }],
        ['D02', 'Phasendiagramme von Wasser und Kohlenstoffdioxid', '水和二氧化碳的相图', 'Phase diagrams of water and carbon dioxide', { status: 'ready', pre: ['T-B01'] }],
        ['D03', 'Siedediagramm und fraktionierte Destillation', '沸点图与分馏', 'Boiling diagram and fractional distillation', { status: 'ready', pre: ['T-A02'] }],
        ['D04', 'Osmose und osmotischer Druck', '渗透与渗透压', 'Osmosis and osmotic pressure', { status: 'ready', pre: ['T-B02'] }],
        ['D05', 'Kolloide und der Tyndall-Effekt', '胶体与丁达尔效应', 'Colloids and the Tyndall effect', { status: 'ready', pre: ['T-B02'] }],
        ['D06', 'Extraktion mit dem Scheidetrichter', '用分液漏斗萃取', 'Extraction with a separating funnel', { status: 'ready', pre: ['T-A02'] }],
        ['D07', 'Gefrierpunktserniedrigung: Salz auf Eis', '凝固点降低：冰上撒盐', 'Freezing-point depression: salt on ice', { status: 'ready', pre: ['T-B02'] }],
        ['D08', 'Gase in Wasser: das Henry-Gesetz', '水中的气体：亨利定律', 'Gases in water: Henry’s law', { status: 'ready', pre: ['T-B02'] }],
        ['D09', 'Gaschromatographie', '气相色谱法', 'Gas chromatography', { status: 'ready', pre: ['T-C01'] }]
      ]
    },
    {
      id: 'reaktion', prefix: 'R', dir: 'reaktion', color: '#d0632c', icon: 'flame',
      name: { de: 'Chemische Reaktionen', zh: '化学反应', en: 'Chemical reactions' },
      desc: { de: 'Was sich bei einer Reaktion ändert und was bleibt – von der Verbrennung bis zum Gleichgewicht.',
              zh: '反应中什么变了、什么不变——从燃烧到化学平衡。',
              en: 'What changes in a reaction and what stays – from burning to equilibrium.' },
      lessons: [
        ['B01', 'Kennzeichen einer chemischen Reaktion', '化学反应的特征', 'Signs of a chemical reaction', { status: 'ready' }],
        ['B02', 'Gesetz von der Erhaltung der Masse', '质量守恒定律', 'Conservation of mass', { status: 'ready', pre: ['R-B01'] }],
        ['B03', 'Reaktionsgleichungen ausgleichen', '配平化学方程式', 'Balancing chemical equations', { status: 'ready', pre: ['R-B02'] }],
        ['C01', 'Stoffmenge und Mol', '物质的量和摩尔', 'Amount of substance and the mole', { status: 'ready', pre: ['R-B03'] }],
        ['C02', 'Reaktionsgeschwindigkeit', '反应速率', 'Rate of reaction', { status: 'ready', pre: ['R-B01'] }],
        ['C03', 'Aktivierungsenergie und Katalyse', '活化能与催化', 'Activation energy and catalysis', { status: 'ready', pre: ['R-C02'] }],
        ['D01', 'Das chemische Gleichgewicht', '化学平衡', 'Chemical equilibrium', { status: 'ready', pre: ['R-C02'] }],
        ['D02', 'Das Massenwirkungsgesetz', '质量作用定律', 'The law of mass action', { status: 'ready', pre: ['R-D01'] }],
        ['D03', 'Ammoniaksynthese: das Haber-Bosch-Verfahren', '合成氨：哈伯-博施法', 'Ammonia synthesis: the Haber–Bosch process', { status: 'ready', pre: ['R-D02', 'R-C03'] }],
        ['D04', 'Das Löslichkeitsprodukt', '溶度积', 'The solubility product', { status: 'ready', pre: ['R-D02'] }],
        ['D05', 'Reaktionsenthalpie und der Satz von Hess', '反应焓与盖斯定律', 'Enthalpy of reaction and Hess’s law', { status: 'ready', pre: ['R-C03'] }],
        ['D06', 'Reaktionsenthalpie aus Bindungsenthalpien', '由键焓计算反应焓', 'Enthalpy of reaction from bond enthalpies', { status: 'ready', pre: ['R-D05', 'B-C02'] }],
        ['D07', 'Entropie', '熵', 'Entropy', { status: 'ready', pre: ['R-D05'] }],
        ['D08', 'Gibbs-Energie: Wann läuft eine Reaktion freiwillig ab?', '吉布斯自由能：反应何时自发进行？', 'Gibbs energy: when does a reaction run by itself?', { status: 'ready', pre: ['R-D07'] }],
        ['D09', 'Geschwindigkeitsgesetz und Reaktionsordnung', '速率方程与反应级数', 'Rate law and reaction order', { status: 'ready', pre: ['R-C02'] }],
        ['D10', 'Halbwertszeit: Reaktionen 0. und 1. Ordnung', '半衰期：零级与一级反应', 'Half-life: zero- and first-order reactions', { status: 'ready', pre: ['R-D09'] }],
        ['D11', 'Temperatur und Geschwindigkeit: die Arrhenius-Gleichung', '温度与速率：阿伦尼乌斯方程', 'Temperature and rate: the Arrhenius equation', { status: 'ready', pre: ['R-C03', 'R-D09'] }],
        ['D12', 'Reaktionsmechanismus und geschwindigkeits­bestimmender Schritt', '反应机理与决速步', 'Reaction mechanism and the rate-determining step', { status: 'ready', pre: ['R-D09', 'C-D10'] }],
        ['D13', 'Die Ozonschicht und das FCKW-Problem', '臭氧层与氟氯烃问题', 'The ozone layer and the CFC problem', { status: 'ready', pre: ['R-C03'] }],
        ['D14', 'Treibhausgase: Moleküle, die Wärmestrahlung schlucken', '温室气体：吸收热辐射的分子', 'Greenhouse gases: molecules that swallow thermal radiation', { status: 'ready', pre: ['B-C04'] }],
        ['D15', 'Kalk, Kohlenstoffdioxid und Tropfsteine', '石灰、二氧化碳与钟乳石', 'Lime, carbon dioxide and dripstones', { status: 'ready', pre: ['R-D01'] }],
        ['D16', 'Ozeanversauerung', '海洋酸化', 'Ocean acidification', { status: 'ready', pre: ['R-D15', 'H-C01'] }]
      ]
    },
    {
      id: 'bindung', prefix: 'B', dir: 'bindung', color: '#5a4fb3', icon: 'atom',
      name: { de: 'Atombau und Bindung', zh: '原子结构与化学键', en: 'Atoms and bonding' },
      desc: { de: 'Wie Atome gebaut sind, wie sie sich verbinden und welche Form Moleküle dadurch bekommen.',
              zh: '原子是怎样构成的，它们怎样结合，分子因此得到什么形状。',
              en: 'How atoms are built, how they bond and what shape molecules get from it.' },
      lessons: [
        ['B01', 'Atombau: Kern und Schalen', '原子结构：原子核和电子层', 'Atomic structure: nucleus and shells', { status: 'ready' }],
        ['B02', 'Das Periodensystem', '元素周期表', 'The periodic table', { status: 'ready', pre: ['B-B01'] }],
        ['C01', 'Ionenbindung und Salzkristalle', '离子键和盐晶体', 'Ionic bonding and salt crystals', { status: 'ready', pre: ['B-B01'] }],
        ['C02', 'Elektronenpaarbindung', '共价键', 'Covalent bonding', { status: 'ready', pre: ['B-B01'] }],
        ['C03', 'Die räumliche Gestalt von Molekülen', '分子的空间构型', 'The shape of molecules', { status: 'ready', pre: ['B-C02'] }],
        ['C04', 'Polare Bindungen und Wasserstoffbrücken', '极性键和氢键', 'Polar bonds and hydrogen bonds', { status: 'ready', pre: ['B-C03', 'B-B02'] }],
        ['C05', 'Kohlenwasserstoffe: die Alkane', '烃：烷烃', 'Hydrocarbons: the alkanes', { status: 'ready', pre: ['B-C03'] }],
        ['D01', 'Metallbindung und dichteste Kugelpackungen', '金属键与最密堆积', 'Metallic bonding and close packing', { status: 'ready', pre: ['B-C01'] }],
        ['D02', 'Elementarzellen: Metall- und Salzkristalle', '晶胞：金属晶体与盐晶体', 'Unit cells: metal and salt crystals', { status: 'ready', pre: ['B-D01'] }],
        ['D03', 'Orbitalmodell und Hybridisierung', '轨道模型与杂化', 'Orbital model and hybridisation', { status: 'ready', pre: ['B-C03'] }],
        ['D04', 'Komplexverbindungen: Aufbau und Gestalt', '配位化合物：组成与构型', 'Coordination compounds: structure and shape', { status: 'ready', pre: ['B-C03', 'H-C03'] }],
        ['D05', 'Chelatkomplexe und der Chelateffekt', '螯合物与螯合效应', 'Chelate complexes and the chelate effect', { status: 'ready', pre: ['B-D04', 'R-D07'] }],
        ['D06', 'Warum Komplexe farbig sind', '配合物为什么有颜色', 'Why complexes are coloured', { status: 'ready', pre: ['B-D04', 'B-D03'] }],
        ['D07', 'Ligandenaustausch und Komplexstabilität', '配体交换与配合物稳定性', 'Ligand exchange and complex stability', { status: 'ready', pre: ['B-D05', 'R-D02'] }],
        ['D08', 'Orbitale: Formen und Knotenflächen', '原子轨道：形状与节面', 'Orbitals: shapes and nodes', { status: 'ready', pre: ['B-D03'] }],
        ['D09', 'Elektronenkonfiguration und Ionisierungsenergien', '电子排布与逐级电离能', 'Electron configuration and ionisation energies', { status: 'ready', pre: ['B-D08', 'B-B02'] }],
        ['D10', 'Kohlenstoff: Diamant, Graphit, Fulleren', '碳：金刚石、石墨、富勒烯', 'Carbon: diamond, graphite, fullerene', { status: 'ready', pre: ['B-D03'] }],
        ['D11', 'Silicate: vom Tetraeder zum Quarz', '硅酸盐：从四面体到石英', 'Silicates: from tetrahedron to quartz', { status: 'ready', pre: ['B-C03'] }],
        ['D12', 'Eis: warum es schwimmt', '冰为什么会浮起来', 'Ice: why it floats', { status: 'ready', pre: ['B-C04'] }],
        ['D13', 'Radienverhältnis und Koordinationszahl', '半径比与配位数', 'Radius ratio and coordination number', { status: 'ready', pre: ['B-D02'] }],
        ['D14', 'Molekülorbitale: warum es H₂ gibt, aber kein He₂', '分子轨道：为什么有 H₂ 却没有 He₂', 'Molecular orbitals: why H₂ exists but He₂ does not', { status: 'ready', pre: ['B-D08'] }],
        ['D15', 'Sauerstoff ist magnetisch: das MO-Schema von O₂', '氧有磁性：O₂ 的分子轨道能级图', 'Oxygen is magnetic: the MO diagram of O₂', { status: 'ready', pre: ['B-D14', 'B-D09'] }],
        ['D16', 'Benzol im MO-Bild: aromatisch nach Hückel', '分子轨道中的苯：休克尔芳香性', 'Benzene in the MO picture: Hückel aromaticity', { status: 'ready', pre: ['B-D15', 'C-D02'] }],
        ['D17', 'Woodward-Hoffmann: die Diels-Alder-Reaktion', '伍德沃德–霍夫曼规则：狄尔斯–阿尔德反应', 'Woodward–Hoffmann: the Diels–Alder reaction', { status: 'ready', pre: ['B-D16', 'C-D20'] }]
      ]
    },
    {
      id: 'organik', prefix: 'C', dir: 'organik', color: '#3f7d3a', icon: 'atom',
      name: { de: 'Organische Chemie', zh: '有机化学', en: 'Organic chemistry' },
      desc: { de: 'Die Chemie des Kohlenstoffs: Moleküle drehen, Isomere vergleichen und sehen, warum die Form zählt.',
              zh: '碳的化学：转动分子、比较异构体，看看为什么形状很重要。',
              en: 'The chemistry of carbon: turn molecules, compare isomers and see why shape matters.' },
      lessons: [
        ['C01', 'Drehen um die Einfachbindung: Konformationen', '绕单键旋转：构象', 'Turning about a single bond: conformations', { status: 'ready', pre: ['B-C05'] }],
        ['C02', 'Alkene: die starre Doppelbindung', '烯烃：不能转动的双键', 'Alkenes: the rigid double bond', { status: 'ready', pre: ['C-C01'] }],
        ['C03', 'Alkohole', '醇', 'Alcohols', { status: 'ready', pre: ['B-C04', 'B-C05'] }],
        ['C04', 'Oxidation der Alkohole', '醇的氧化', 'Oxidation of alcohols', { status: 'ready', pre: ['C-C03'] }],
        ['C05', 'Ester', '酯', 'Esters', { status: 'ready', pre: ['C-C04', 'R-D01'] }],
        ['C06', 'Carbonsäuren', '羧酸', 'Carboxylic acids', { status: 'ready', pre: ['C-C04'] }],
        ['D01', 'Chiralität: Moleküle und ihr Spiegelbild', '手性：分子和它的镜像', 'Chirality: molecules and their mirror images', { status: 'ready', pre: ['C-C03', 'B-C03'] }],
        ['D02', 'Benzol und die Aromaten', '苯与芳香族化合物', 'Benzene and aromatic compounds', { status: 'ready', pre: ['C-C02'] }],
        ['D03', 'Kunststoffe: vom Monomer zum Polymer', '塑料：从单体到聚合物', 'Plastics: from monomer to polymer', { status: 'ready', pre: ['C-C02'] }],
        ['D04', 'Seifen und Tenside', '肥皂与表面活性剂', 'Soaps and surfactants', { status: 'ready', pre: ['C-C05'] }],
        ['D05', 'Aminosäuren und Proteine', '氨基酸与蛋白质', 'Amino acids and proteins', { status: 'ready', pre: ['C-C06', 'C-D01'] }],
        ['D06', 'Kohlenhydrate: Glucose', '碳水化合物：葡萄糖', 'Carbohydrates: glucose', { status: 'ready', pre: ['C-C04', 'C-D01'] }],
        ['D07', 'Fette und Öle', '油脂', 'Fats and oils', { status: 'ready', pre: ['C-C05', 'C-C02'] }],
        ['D08', 'Radikalische Substitution', '自由基取代反应', 'Radical substitution', { status: 'ready', pre: ['B-C05', 'R-C03'] }],
        ['D09', 'Elektrophile Addition', '亲电加成反应', 'Electrophilic addition', { status: 'ready', pre: ['C-C02'] }],
        ['D10', 'Nukleophile Substitution: SN1 und SN2', '亲核取代：SN1 与 SN2', 'Nucleophilic substitution: SN1 and SN2', { status: 'ready', pre: ['C-C03', 'C-D01'] }],
        ['D11', 'Elektrophile Substitution am Aromaten', '芳香族亲电取代', 'Electrophilic aromatic substitution', { status: 'ready', pre: ['C-D02', 'C-D09'] }],
        ['D12', 'Eliminierung: E1 und E2', '消除反应：E1 与 E2', 'Elimination: E1 and E2', { status: 'ready', pre: ['C-D10'] }],
        ['D13', 'Substitution oder Eliminierung?', '取代还是消除？', 'Substitution or elimination?', { status: 'ready', pre: ['C-D12'] }],
        ['D14', 'Enzyme: Biokatalysatoren', '酶：生物催化剂', 'Enzymes: biological catalysts', { status: 'ready', pre: ['C-D05', 'R-C03'] }],
        ['D15', 'Die DNA-Doppelhelix', 'DNA 双螺旋', 'The DNA double helix', { status: 'ready', pre: ['B-C04', 'C-D06'] }],
        ['D16', 'Die Sekundärstruktur der Proteine', '蛋白质的二级结构', 'The secondary structure of proteins', { status: 'ready', pre: ['C-D05', 'B-C04'] }],
        ['D17', 'Stärke und Cellulose: die glykosidische Bindung', '淀粉与纤维素：糖苷键', 'Starch and cellulose: the glycosidic bond', { status: 'ready', pre: ['C-D06'] }],
        ['D18', 'Nukleophile Addition an die Carbonylgruppe', '羰基的亲核加成', 'Nucleophilic addition to the carbonyl group', { status: 'ready', pre: ['C-C04', 'C-D09'] }],
        ['D19', 'Isomerie im Überblick', '同分异构现象概览', 'Isomerism: an overview', { status: 'ready', pre: ['C-C02', 'C-D01'] }],
        ['D20', 'Konjugierte Doppelbindungen und Farbe', '共轭双键与颜色', 'Conjugated double bonds and colour', { status: 'ready', pre: ['C-D02', 'B-D03'] }],
        ['D21', 'Polymerisation: der Mechanismus', '聚合反应的机理', 'Polymerisation: the mechanism', { status: 'ready', pre: ['C-D03', 'C-D08'] }],
        ['D22', 'IR-Spektroskopie', '红外光谱', 'IR spectroscopy', { status: 'ready', pre: ['C-C06', 'B-C04'] }],
        ['D23', '¹H-NMR-Spektroskopie', '核磁共振氢谱', '¹H NMR spectroscopy', { status: 'ready', pre: ['C-D22'] }],
        ['D24', 'Cyclohexan: Sessel- und Wannenform', '环己烷：椅式与船式', 'Cyclohexane: chair and boat', { status: 'ready', pre: ['C-C01'] }],
        ['D25', 'Die CIP-Regeln: R oder S?', 'CIP 规则：R 还是 S？', 'The CIP rules: R or S?', { status: 'ready', pre: ['C-D01'] }],
        ['D26', 'Zwei Stereozentren: Diastereomere und die meso-Form', '两个手性中心：非对映体与内消旋体', 'Two stereocentres: diastereomers and the meso form', { status: 'ready', pre: ['C-D25'] }],
        ['D27', 'Optische Aktivität: das Polarimeter', '旋光性：旋光仪', 'Optical activity: the polarimeter', { status: 'ready', pre: ['C-D01'] }]
      ]
    },
    {
      id: 'saeure', prefix: 'H', dir: 'saeure', color: '#2f6fae', icon: 'drop',
      name: { de: 'Säuren und Basen', zh: '酸和碱', en: 'Acids and bases' },
      desc: { de: 'Indikatoren, pH-Wert und Titration – mit Bürette, Kolben und Messgerät.',
              zh: '指示剂、pH 值和滴定——用滴定管、锥形瓶和测量仪器。',
              en: 'Indicators, pH and titration – with burette, flask and meter.' },
      lessons: [
        ['C01', 'Indikatoren und der pH-Wert', '指示剂和 pH 值', 'Indicators and pH', { status: 'ready' }],
        ['C02', 'Neutralisation und Titration', '中和与滴定', 'Neutralisation and titration', { status: 'ready', pre: ['H-C01'] }],
        ['C03', 'Säuren und Basen nach Brønsted', '布朗斯特酸碱理论', 'Brønsted acids and bases', { status: 'ready', pre: ['H-C02', 'B-C04'] }],
        ['D01', 'Titrationskurven schwacher Säuren', '弱酸的滴定曲线', 'Titration curves of weak acids', { status: 'ready', pre: ['H-C02'] }],
        ['D02', 'Puffer', '缓冲溶液', 'Buffers', { status: 'ready', pre: ['H-D01'] }],
        ['D03', 'Säurestärke und Molekülbau', '酸性强弱与分子结构', 'Acid strength and molecular structure', { status: 'ready', pre: ['H-D01', 'B-C04'] }],
        ['D04', 'Autoprotolyse und Ionenprodukt des Wassers', '水的自耦电离与离子积', 'Autoprotolysis and the ion product of water', { status: 'ready', pre: ['H-C03'] }],
        ['D05', 'Mehrprotonige Säuren', '多元酸', 'Polyprotic acids', { status: 'ready', pre: ['H-D01'] }],
        ['D06', 'Aminosäuren und isoelektrischer Punkt', '氨基酸与等电点', 'Amino acids and the isoelectric point', { status: 'ready', pre: ['H-D05'] }],
        ['D07', 'Leitfähigkeitstitration', '电导滴定', 'Conductometric titration', { status: 'ready', pre: ['H-C02'] }]
      ]
    },
    {
      id: 'elektro', prefix: 'Z', dir: 'elektro', color: '#a8731f', icon: 'bolt',
      name: { de: 'Elektrochemie', zh: '电化学', en: 'Electrochemistry' },
      desc: { de: 'Elektronen wandern von Teilchen zu Teilchen – vom Kupferüberzug auf dem Eisennagel bis zur Batterie.',
              zh: '电子从一个粒子转移到另一个粒子——从铁钉上的铜层到电池。',
              en: 'Electrons move from particle to particle – from the copper coat on an iron nail to the battery.' },
      lessons: [
        ['C01', 'Redoxreaktionen: Elektronen wandern', '氧化还原反应：电子的转移', 'Redox reactions: electrons on the move', { status: 'ready', pre: ['B-C01'] }],
        ['C02', 'Die Redoxreihe der Metalle', '金属的氧化还原顺序', 'The redox series of metals', { status: 'ready', pre: ['Z-C01'] }],
        ['C03', 'Die galvanische Zelle: das Daniell-Element', '原电池：丹尼尔电池', 'The galvanic cell: the Daniell cell', { status: 'ready', pre: ['Z-C02'] }],
        ['C04', 'Elektrolyse', '电解', 'Electrolysis', { status: 'ready', pre: ['Z-C03'] }],
        ['D01', 'Korrosion und Korrosionsschutz', '腐蚀与防腐', 'Corrosion and corrosion protection', { status: 'ready', pre: ['Z-C03'] }],
        ['D02', 'Die Brennstoffzelle', '燃料电池', 'The fuel cell', { status: 'ready', pre: ['Z-C04'] }],
        ['D03', 'Standardpotentiale und die Wasserstoffelektrode', '标准电极电势与氢电极', 'Standard potentials and the hydrogen electrode', { status: 'ready', pre: ['Z-C03'] }],
        ['D04', 'Die Nernst-Gleichung und Konzentrationszellen', '能斯特方程与浓差电池', 'The Nernst equation and concentration cells', { status: 'ready', pre: ['Z-D03'] }],
        ['D05', 'Der Lithium-Ionen-Akku', '锂离子电池', 'The lithium-ion battery', { status: 'ready', pre: ['Z-D03'] }],
        ['D06', 'Elektrolyse quantitativ: die Faraday-Gesetze', '定量电解：法拉第定律', 'Quantitative electrolysis: Faraday’s laws', { status: 'ready', pre: ['Z-C04', 'R-C01'] }],
        ['D07', 'Der Bleiakku', '铅酸蓄电池', 'The lead–acid battery', { status: 'ready', pre: ['Z-D03'] }],
        ['D08', 'Die Chlor-Alkali-Elektrolyse', '氯碱电解', 'Chlor-alkali electrolysis', { status: 'ready', pre: ['Z-C04'] }],
        ['D09', 'Aluminium aus der Schmelze', '从熔体中制铝', 'Aluminium from the melt', { status: 'ready', pre: ['Z-C04', 'Z-D06'] }],
        ['D10', 'Überspannung: Zink statt Wasserstoff', '超电势：析出锌而不是氢气', 'Overpotential: zinc instead of hydrogen', { status: 'ready', pre: ['Z-D08'] }]
      ]
    }
  ]
};
