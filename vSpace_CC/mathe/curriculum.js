/* Mathematik – Lehrplan / 数学课程表 / maths curriculum.

   Only topics that gain from a hands-on 3D bench: solids (fold, fill, cut), chance experiments with real dice,
   urns and a Galton board, vectors in space, and "seeing why" – formulas and limits built from blocks.
   Whether another family project covers a topic does not matter; what counts is whether 3D helps.
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   Lesson-id prefixes G / P / V / I / F / A / N must not clash with other subjects (physics uses E O M W S K Q). */
(window.CURRICULA = window.CURRICULA || {}).mathe = {
  fields: [
    {
      id: 'idee', prefix: 'I', dir: 'idee', color: '#2e8a6e', icon: 'idea',
      name: { de: 'Mathematische Intuition', zh: '数学直觉', en: 'Mathematical intuition' },
      desc: { de: 'Formeln, die man sehen kann: Bauklötze, Ringe und Würfel zeigen, warum etwas stimmt.',
              zh: '看得见的公式：用积木、圆环和方块看懂"为什么"。',
              en: 'Formulas you can see: blocks, rings and cubes show why something is true.' },
      lessons: [
        ['B02', 'Gleichungen lösen mit der Waage', '用天平解方程', 'Solving equations with a balance', { status: 'ready' }],
        ['B01', 'Binomische Formeln zum Anfassen', '摸得着的完全平方公式', 'Binomial formulas you can touch', { status: 'ready' }],
        ['C01', 'Summen aus Bauklötzen', '积木搭出来的求和公式', 'Sums built from blocks', { status: 'ready' }],
        ['C02', 'Warum die Kreisfläche πr² ist', '圆面积为什么是 πr²', 'Why the area of a circle is πr²', { status: 'ready' }],
        ['C03', 'Unendlich viele Teile, endliche Summe', '无穷多块，有限的和', 'Infinitely many pieces, a finite sum', { status: 'ready', pre: ['I-C01'] }],
        ['C04', 'Möbiusband und Torus', '莫比乌斯带与环面', 'Möbius strip and torus', { status: 'ready' }],
        ['C05', 'Die vierte Dimension', '第四维', 'The fourth dimension', { status: 'ready' }],
        ['C06', 'Der Menger-Schwamm', '门格海绵', 'The Menger sponge', { status: 'ready', pre: ['I-C03'] }],
        ['C07', 'Geometrie auf der Kugel', '球面上的几何', 'Geometry on the sphere', { status: 'ready' }],
        ['C08', 'Gabriels Horn', '加百利号角', 'Gabriel’s horn', { status: 'ready', pre: ['I-C03'] }],
        ['C09', 'Seifenhäute rechnen mit', '肥皂膜会算数', 'Soap films do the maths', { status: 'ready' }],
        ['D01', 'Löcher zählen: V − E + F = 2 − 2g', '数洞：V − E + F = 2 − 2g', 'Counting holes: V − E + F = 2 − 2g', { status: 'ready', pre: ['I-C04'] }],
        ['D02', 'Die Kleinsche Flasche', '克莱因瓶', 'The Klein bottle', { status: 'ready', pre: ['I-C04'] }],
        ['D03', 'Die Pseudosphäre: Dreiecke unter 180°', '伪球面：内角和小于 180° 的三角形', 'The pseudosphere: triangles under 180°', { status: 'ready', pre: ['I-C07'] }],
        ['D04', 'Gauß-Bonnet: Krümmung zählt Löcher', '高斯-博内：曲率数出洞的个数', 'Gauss–Bonnet: curvature counts holes', { status: 'ready', pre: ['I-D01', 'A-D19'] }]
      ]
    },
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
        ['B03', 'Symmetrieebenen von Körpern', '立体的对称面', 'Planes of symmetry of solids', { status: 'ready', pre: ['G-A01'] }],
        ['B02', 'Prismen: Netz, Oberfläche, Volumen', '棱柱：展开图、表面积、体积', 'Prisms: net, surface, volume', { status: 'ready', pre: ['G-A03'] }],
        ['C01', 'Zylinder: Oberfläche und Volumen', '圆柱：表面积和体积', 'Cylinders: surface and volume', { status: 'ready', pre: ['G-B02'] }],
        ['C02', 'Pyramide und Kegel: das Drittel', '棱锥和圆锥：三分之一', 'Pyramid and cone: the one third', { status: 'ready', pre: ['G-B02'] }],
        ['C11', 'Pyramidenstumpf und Kegelstumpf', '棱台与圆台', 'Frustums of pyramids and cones', { status: 'ready', pre: ['G-C02'] }],
        ['C03', 'Die Kugel', '球', 'The sphere', { status: 'ready', pre: ['G-C02'] }],
        ['C04', 'Pythagoras im Raum', '空间中的勾股定理', 'Pythagoras in space', { status: 'ready', pre: ['G-A03'] }],
        ['C05', 'Würfelschnitte', '正方体的截面', 'Cross-sections of a cube', { status: 'ready', pre: ['G-A01'] }],
        ['C12', 'Strahlensätze: Schatten unter der Laterne', '截线定理：路灯下的影子', 'Intercept theorems: shadows under a street lamp', { status: 'ready', pre: ['G-B01'] }],
        ['C06', 'Ähnliche Körper: k, k², k³', '相似立体：k、k²、k³', 'Similar solids: k, k², k³', { status: 'ready', pre: ['G-A03'] }],
        ['C07', 'Das Prinzip von Cavalieri', '祖暅原理', 'Cavalieri’s principle', { status: 'ready', pre: ['G-C02'] }],
        ['C08', 'Die fünf platonischen Körper', '五种正多面体', 'The five Platonic solids', { status: 'ready', pre: ['G-A01'] }],
        ['C09', 'Kürzeste Wege auf Oberflächen', '表面上的最短路径', 'Shortest paths on surfaces', { status: 'ready', pre: ['G-C04'] }],
        ['C10', 'Die Oberfläche der Kugel', '球的表面积', 'The surface of a sphere', { status: 'ready', pre: ['G-C03'] }],
        ['D01', 'Kegelschnitte und Dandelin-Kugeln', '圆锥曲线与丹德林球', 'Conic sections and Dandelin spheres', { status: 'ready', pre: ['G-C02'] }],
        ['D02', 'Archimedische Körper: Ecken abschneiden', '阿基米德立体：截去顶点', 'Archimedean solids: cutting off corners', { status: 'ready', pre: ['G-C08'] }],
        ['D03', 'Duale Polyeder', '对偶多面体', 'Dual polyhedra', { status: 'ready', pre: ['G-D02'] }],
        ['D04', 'Sternkörper: die Kepler-Poinsot-Körper', '星形立体：开普勒-潘索立体', 'Star solids: the Kepler–Poinsot solids', { status: 'ready', pre: ['G-D03'] }],
        ['D05', 'Raumfüllende Körper', '填满空间的立体', 'Space-filling solids', { status: 'ready', pre: ['G-D02'] }],
        ['D06', 'Kartenprojektionen: die Erde auf Papier', '地图投影：把地球画到纸上', 'Map projections: the Earth on paper', { status: 'ready', pre: ['G-C03', 'I-C07'] }],
        ['D07', 'Kreise im Torus: Villarceau', '环面中的圆：维拉尔索', 'Circles in the torus: Villarceau', { status: 'ready', pre: ['I-C04'] }],
        ['D08', 'Die 24 Drehungen des Würfels', '正方体的 24 种旋转', 'The 24 rotations of the cube', { status: 'ready', pre: ['G-C08'] }],
        ['D09', 'Der Schwerpunkt von Kegel und Pyramide', '圆锥和棱锥的重心', 'The centre of mass of cone and pyramid', { status: 'ready', pre: ['G-C02', 'G-C07'] }]
      ]
    },
    {
      id: 'funktion', prefix: 'F', dir: 'funktion', color: '#b8862b', icon: 'graph',
      name: { de: 'Funktionen', zh: '函数', en: 'Functions' },
      desc: { de: 'Graphen, die aus Bewegung entstehen: Gefäße füllen sich, Räder drehen sich, Federn schwingen.',
              zh: '从运动中长出来的图像：容器注水、轮子转动、弹簧振动。',
              en: 'Graphs that grow out of motion: vessels fill, wheels turn, springs swing.' },
      lessons: [
        ['B01', 'Füllgraphen', '注水图像', 'Filling graphs', { status: 'ready' }],
        ['C01', 'Riesenrad und Sinusfunktion', '摩天轮与正弦函数', 'Ferris wheel and the sine function', { status: 'ready', pre: ['F-B01'] }],
        ['C02', 'Wasserstrahl und Parabel', '水柱与抛物线', 'Water jet and parabola', { status: 'ready', pre: ['F-B01'] }],
        ['C03', 'Federschwingung als Funktion', '弹簧振动的函数', 'A spring oscillation as a function', { status: 'ready', pre: ['F-C01'] }],
        ['C04', 'Würfelzerfall und Exponentialfunktion', '掷骰子“衰变”与指数函数', 'Dice decay and the exponential function', { status: 'ready', pre: ['F-B01'] }],
        ['D01', 'Funktionenscharen als Fläche', '函数族构成的曲面', 'Families of functions as a surface', { status: 'ready', pre: ['F-C02'] }],
        ['D02', 'Die Umkehrfunktion: Spiegeln an y = x', '反函数：关于 y = x 的反射', 'The inverse function: reflecting in y = x', { status: 'ready', pre: ['F-C04'] }],
        ['D03', 'Die logarithmische Spirale', '对数螺线', 'The logarithmic spiral', { status: 'ready', pre: ['F-C04'] }],
        ['D04', 'Polarkurven: Herz, Spirale und Rosen', '极坐标曲线：心形线、螺线和玫瑰线', 'Polar curves: heart, spiral and roses', { status: 'ready', pre: ['F-C01'] }]
      ]
    },
    {
      id: 'analysis', prefix: 'A', dir: 'analysis', color: '#a0436e', icon: 'graph',
      name: { de: 'Analysis', zh: '微积分', en: 'Calculus' },
      desc: { de: 'Steigung und Fläche zum Anfassen: Sekanten werden Tangenten, Klötze füllen Flächen, Flächen drehen sich zu Körpern.',
              zh: '摸得着的斜率与面积：割线变成切线，方块填满面积，面积转成立体。',
              en: 'Slope and area you can touch: secants turn into tangents, blocks fill areas, areas spin into solids.' },
      lessons: [
        ['D01', 'Von der Sekante zur Tangente', '从割线到切线', 'From secant to tangent', { status: 'ready', pre: ['F-B01'] }],
        ['D02', 'Die größte Schachtel', '容积最大的纸盒', 'The biggest box', { status: 'ready', pre: ['A-D01'] }],
        ['D03', 'Flächen aus Streifen: Ober- und Untersumme', '用长条拼面积：上和与下和', 'Areas from strips: upper and lower sums', { status: 'ready', pre: ['I-C01'] }],
        ['D04', 'Rotationskörper', '旋转体', 'Solids of revolution', { status: 'ready', pre: ['A-D03'] }],
        ['D05', 'Flächen im Raum: z = f(x, y)', '空间曲面：z = f(x, y)', 'Surfaces in space: z = f(x, y)', { status: 'ready', pre: ['V-D01'] }],
        ['D06', 'Höhenlinien', '等高线', 'Contour lines', { status: 'ready', pre: ['A-D05'] }],
        ['D07', 'Partielle Ableitungen und Tangentialebene', '偏导数与切平面', 'Partial derivatives and the tangent plane', { status: 'ready', pre: ['A-D05', 'A-D01', 'V-D03'] }],
        ['D08', 'Extrem- und Sattelpunkte', '极值点与鞍点', 'Extrema and saddle points', { status: 'ready', pre: ['A-D07'] }],
        ['D09', 'Raumkurven: die Schraubenlinie', '空间曲线：螺旋线', 'Space curves: the helix', { status: 'ready', pre: ['V-D02', 'A-D01'] }],
        ['D10', 'Gradient und Richtungsableitung', '梯度与方向导数', 'Gradient and directional derivative', { status: 'ready', pre: ['A-D07', 'V-D04'] }],
        ['D11', 'Das Doppelintegral als Volumen', '二重积分与体积', 'The double integral as volume', { status: 'ready', pre: ['A-D05', 'A-D03'] }],
        ['D12', 'Vektorfelder und Feldlinien', '向量场与场线', 'Vector fields and field lines', { status: 'ready', pre: ['A-D10', 'A-D09'] }],
        ['D13', 'Richtungsfelder und das Euler-Verfahren', '方向场与欧拉法', 'Slope fields and Euler\'s method', { status: 'ready', pre: ['A-D01'] }],
        ['D14', 'Räuber und Beute: das Lotka-Volterra-Modell', '捕食者与猎物：洛特卡–沃尔泰拉模型', 'Predators and prey: the Lotka–Volterra model', { status: 'ready', pre: ['A-D13'] }],
        ['D15', 'Gekoppelte Pendel: Eigenschwingungen und Schwebung', '耦合摆：本征振动与拍', 'Coupled pendulums: normal modes and beats', { status: 'ready', pre: ['A-D13', 'V-D16'] }],
        ['D16', 'Chaos: der Lorenz-Attraktor', '混沌：洛伦兹吸引子', 'Chaos: the Lorenz attractor', { status: 'ready', pre: ['A-D14'] }],
        ['D17', 'Quadriken: Flächen zweiten Grades', '二次曲面', 'Quadrics: surfaces of degree two', { status: 'ready', pre: ['A-D05', 'V-D11'] }],
        ['D18', 'Regelflächen: gekrümmt aus geraden Linien', '直纹面：由直线构成的曲面', 'Ruled surfaces: curved from straight lines', { status: 'ready', pre: ['A-D17'] }],
        ['D19', 'Die Krümmung von Flächen', '曲面的曲率', 'The curvature of surfaces', { status: 'ready', pre: ['A-D08', 'A-D09'] }],
        ['D20', 'Geodäten: kürzeste Wege auf Flächen', '测地线：曲面上的最短路径', 'Geodesics: shortest paths on surfaces', { status: 'ready', pre: ['A-D19', 'I-C07'] }],
        ['D21', 'Krümmung und Torsion: das begleitende Dreibein', '曲率与挠率：弗勒内标架', 'Curvature and torsion: the moving frame', { status: 'ready', pre: ['A-D09'] }],
        ['D22', 'Die Zykloide: schneller als die Gerade', '摆线：比直线更快', 'The cycloid: faster than the straight line', { status: 'ready', pre: ['A-D09'] }],
        ['D23', 'Kettenlinie und Katenoid', '悬链线与悬链面', 'Catenary and catenoid', { status: 'ready', pre: ['A-D21'] }],
        ['D24', 'Lissajous-Figuren und Torusknoten', '李萨如图形与环面纽结', 'Lissajous figures and torus knots', { status: 'ready', pre: ['A-D09'] }]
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
        ['C03', 'Das Ziegenproblem', '三门问题', 'The Monty Hall problem', { status: 'ready', pre: ['P-C02'] }],
        ['C04', 'Buffons Nadel: π durch Zufall', '蒲丰投针：用随机求 π', "Buffon's needle: π by chance", { status: 'ready', pre: ['P-B02'] }],
        ['D01', 'Das Galtonbrett: Binomialverteilung', '高尔顿板：二项分布', 'The Galton board: binomial distribution', { status: 'ready', pre: ['P-B04'] }],
        ['D02', 'Erwartungswert und Streuung', '期望与离散程度', 'Expected value and spread', { status: 'ready', pre: ['P-D01'] }],
        ['D03', 'Die Normalverteilung', '正态分布', 'The normal distribution', { status: 'ready', pre: ['P-D02'] }],
        ['D04', 'Die Irrfahrt', '随机游走', 'The random walk', { status: 'ready', pre: ['P-D01'] }],
        ['D05', 'Der Hypothesentest', '假设检验', 'The hypothesis test', { status: 'ready', pre: ['P-D01'] }],
        ['D06', 'Zwei Merkmale: Korrelation', '两个特征：相关', 'Two variables: correlation', { status: 'ready', pre: ['P-D03'] }],
        ['D07', 'Monte-Carlo: Volumen durch Zufall', '蒙特卡罗：用随机求体积', 'Monte Carlo: volume by chance', { status: 'ready', pre: ['P-C04'] }],
        ['D08', 'Irrfahrt im Raum: Findet sie heim?', '空间中的随机游走：能回家吗？', 'Random walk in space: does it find home?', { status: 'ready', pre: ['P-D04'] }],
        ['D09', 'Markow-Ketten: das Wetter von morgen', '马尔可夫链：明天的天气', 'Markov chains: tomorrow\'s weather', { status: 'ready', pre: ['P-B04'] }]
      ]
    },
    {
      id: 'vektoren', prefix: 'V', dir: 'vektoren', color: '#6b4fb3', icon: 'axes',
      name: { de: 'Vektoren im Raum', zh: '空间向量', en: 'Vectors in space' },
      desc: { de: 'Punkte, Pfeile, Geraden, Ebenen, Schatten und Matrizen im räumlichen Koordinatensystem.',
              zh: '空间直角坐标系中的点、箭头、直线、平面、影子和矩阵。',
              en: 'Points, arrows, lines, planes, shadows and matrices in a 3D coordinate system.' },
      lessons: [
        ['C01', 'Punkte im räumlichen Koordinatensystem', '空间直角坐标系中的点', 'Points in a 3D coordinate system', { status: 'ready' }],
        ['D01', 'Vektoren als Verschiebungen', '向量：平移', 'Vectors as translations', { status: 'ready', pre: ['V-C01'] }],
        ['D02', 'Geraden im Raum', '空间中的直线', 'Lines in space', { status: 'ready', pre: ['V-D01'] }],
        ['D03', 'Ebenen im Raum', '空间中的平面', 'Planes in space', { status: 'ready', pre: ['V-D02'] }],
        ['D04', 'Skalarprodukt und Winkel', '数量积与夹角', 'Dot product and angles', { status: 'ready', pre: ['V-D01'] }],
        ['D05', 'Lagebeziehungen und Abstände', '位置关系与距离', 'Relative positions and distances', { status: 'ready', pre: ['V-D03', 'V-D04'] }],
        ['D06', 'Schatten und Parallelprojektion', '影子与平行投影', 'Shadows and parallel projection', { status: 'ready', pre: ['V-D02'] }],
        ['D07', 'Ein Lichtstrahl trifft eine Ebene', '光线射向平面', 'A light ray hits a plane', { status: 'ready', pre: ['V-D03'] }],
        ['D08', 'Matrizen als Abbildungen', '矩阵：空间中的变换', 'Matrices as maps', { status: 'ready', pre: ['V-D06'] }],
        ['D09', 'Kreuzprodukt und Spatprodukt', '向量积与混合积', 'Cross product and triple product', { status: 'ready', pre: ['V-D04'] }],
        ['D10', 'Spiegelungen im Raum', '空间中的对称变换', 'Reflections in space', { status: 'ready', pre: ['V-D05'] }],
        ['D11', 'Kugelgleichung und Tangentialebene', '球面方程与切平面', 'Sphere equation and tangent plane', { status: 'ready', pre: ['V-D05'] }],
        ['D12', 'Zentralprojektion: Schatten einer Lampe', '中心投影：灯光下的影子', 'Central projection: shadows of a lamp', { status: 'ready', pre: ['V-D06'] }],
        ['D13', 'Gleichungssysteme: drei Ebenen', '三元方程组：三个平面', 'Linear systems: three planes', { status: 'ready', pre: ['V-D03'] }],
        ['D14', 'Das Gauß-Verfahren', '高斯消元法', 'Gaussian elimination', { status: 'ready', pre: ['V-D13'] }],
        ['D15', 'Die Determinante als Volumen', '行列式与体积', 'The determinant as volume', { status: 'ready', pre: ['V-D08', 'V-D09'] }],
        ['D16', 'Eigenvektoren', '特征向量', 'Eigenvectors', { status: 'ready', pre: ['V-D08'] }],
        ['D17', 'Drehungen hintereinander', '先后两次旋转', 'Rotations one after the other', { status: 'ready', pre: ['V-D08'] }],
        ['D18', 'Euler-Winkel und Gimbal Lock', '欧拉角与万向节锁', 'Euler angles and gimbal lock', { status: 'ready', pre: ['V-D17'] }],
        ['D19', 'Kleinste Quadrate als Projektion', '最小二乘法与投影', 'Least squares as a projection', { status: 'ready', pre: ['V-D04'] }],
        ['D20', 'Hauptachsen: das schiefe Ellipsoid gerade rücken', '主轴：把斜椭球摆正', 'Principal axes: straightening a tilted ellipsoid', { status: 'ready', pre: ['V-D16', 'A-D17'] }]
      ]
    },
    {
      id: 'komplex', prefix: 'N', dir: 'komplex', color: '#1f7f8a', icon: 'axes',
      name: { de: 'Komplexe Zahlen', zh: '复数', en: 'Complex numbers' },
      desc: { de: 'Zahlen als Punkte einer Ebene: Drehstreckungen, die Euler-Schraube und das Betragsgebirge.',
              zh: '数作为平面上的点：旋转伸缩、欧拉螺旋线和模的山地图。',
              en: 'Numbers as points of a plane: rotations with stretching, the Euler helix and the modulus landscape.' },
      lessons: [
        ['D01', 'Die Gaußsche Zahlenebene', '复平面', 'The Gauss plane', { status: 'ready', pre: ['V-D01'] }],
        ['D02', 'Multiplikation als Drehstreckung', '乘法：旋转加伸缩', 'Multiplication as rotation and stretching', { status: 'ready', pre: ['N-D01'] }],
        ['D03', 'Eulers Formel: e hoch it als Schraube', '欧拉公式：e 的 it 次方是一条螺旋线', 'Euler\'s formula: e to the it as a helix', { status: 'ready', pre: ['N-D02'] }],
        ['D04', 'Das Betragsgebirge und der Fundamentalsatz der Algebra', '模的山地图与代数基本定理', 'The modulus landscape and the fundamental theorem of algebra', { status: 'ready', pre: ['N-D01'] }],
        ['D05', 'Wurzeln und die Riemannsche Fläche', '方根与黎曼面', 'Roots and the Riemann surface', { status: 'ready', pre: ['N-D02'] }],
        ['D06', 'Die Riemannsche Zahlenkugel', '黎曼球面', 'The Riemann sphere', { status: 'ready', pre: ['N-D01'] }],
        ['D07', 'Komplexe Funktionen als Flächen: Höhenlinien und Winkeltreue', '复变函数的曲面：等高线与保角性', 'Complex functions as surfaces: level lines and conformality', { status: 'ready', pre: ['N-D04'] }],
        ['D08', 'Mandelbrot- und Julia-Mengen', '曼德博集合与朱利亚集合', 'Mandelbrot and Julia sets', { status: 'ready', pre: ['N-D02'] }]
      ]
    }
  ]
};
