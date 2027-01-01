/* Informatik – Lehrplan / 信息学课程表 / computing curriculum.

   Topics that gain from a model you can touch: place values, sorting, ciphers, networks, gates, a learning network.
   Already elsewhere: AND and OR circuits with switches E-B02, powers of two on the chessboard (maths C14), transistor as a switch E-D09.
   Row format as in physik/curriculum.js: [code, German, Chinese, English, { status, pre }].
   All single-letter prefixes are used, so this subject has two letters: IN (Daten und Algorithmen) / IR (Rechner, Netze, KI). */
(window.CURRICULA = window.CURRICULA || {}).informatik = {
  fields: [
    {
      id: 'daten', prefix: 'IN', dir: 'daten', color: '#2f5f9e', icon: 'bits',
      name: { de: 'Daten und Algorithmen', zh: '数据与算法', en: 'Data and algorithms' },
      desc: { de: 'Mit Nullen und Einsen zählen, geschickt suchen und sortieren, Bilder und Texte in Zahlen verwandeln, Wege finden und Nachrichten verschlüsseln.',
              zh: '用 0 和 1 数数，巧妙地查找和排序，把图像和文字变成数字，寻找道路，给消息加密。',
              en: 'Count with zeros and ones, search and sort cleverly, turn pictures and texts into numbers, find ways and encrypt messages.' },
      lessons: [
        ['B01', 'Binärzahlen: zählen mit Nullen und Einsen', '二进制：用 0 和 1 数数', 'Binary numbers: counting with zeros and ones', { status: 'ready', deep: true }],
        ['B02', 'Sortieren: Wer braucht weniger Vergleiche?', '排序：谁比较的次数更少？', 'Sorting: who needs fewer comparisons?', { status: 'ready', deep: true }],
        ['B03', 'Suchen: immer die Hälfte weg', '查找：每次去掉一半', 'Searching: half gone every time', { status: 'ready', deep: true, pre: ['IN-B02'] }],
        ['B04', 'Pixel und Farben: Bilder aus Zahlen', '像素与颜色：用数字组成的图像', 'Pixels and colours: pictures made of numbers', { status: 'ready', deep: true, pre: ['IN-B01'] }],
        ['B05', 'Fehler finden: der Trick mit der Prüfkarte', '找出错误：校验牌的把戏', 'Finding errors: the check card trick', { status: 'ready', deep: true, pre: ['IN-B01'] }],
        ['B06', 'Musik aus Zahlen: Töne messen', '数字组成的音乐：测量声音', 'Music made of numbers: measuring sounds', { status: 'ready', deep: true, pre: ['IN-B01'] }],
        ['B07', 'Minuszahlen aus Nullen und Einsen', '用 0 和 1 表示负数', 'Negative numbers from zeros and ones', { status: 'ready', deep: true, pre: ['IN-B01'] }],
        ['B08', 'Landkarten färben: Wie viele Farben reichen?', '给地图上色：几种颜色够用？', 'Colouring maps: how many colours are enough?', { status: 'ready', deep: true }],
        ['B09', 'Starke Passwörter: Länge schlägt Sonderzeichen', '强密码：长度胜过特殊符号', 'Strong passwords: length beats symbols', { status: 'ready', deep: true }],
        ['B10', 'Stapel und Schlange: Wer kommt zuerst wieder heraus?', '栈和队列：谁先出来？', 'Stack and queue: who comes out first?', { status: 'ready', deep: true }],
        ['B11', 'Wer gewinnt die Wahl? Drei Regeln, drei Sieger', '谁赢得投票？三种规则，三个赢家', 'Who wins the vote? Three rules, three winners', { status: 'ready', deep: true }],
        ['B12', 'Datenbanken: Tabellen, die zusammenarbeiten', '数据库：互相配合的表格', 'Databases: tables that work together', { status: 'ready', deep: true }],
        ['C01', 'Verschlüsseln: von Caesar bis heute', '加密：从恺撒到今天', 'Encryption: from Caesar to today', { status: 'ready', deep: true }],
        ['C02', 'Die Türme von Hanoi: Rekursion', '汉诺塔：递归', 'The Towers of Hanoi: recursion', { status: 'ready', deep: true }],
        ['C03', 'Der schnellste Weg: wie ein Navi rechnet', '最快的路：导航怎样计算', 'The fastest way: how a satnav calculates', { status: 'ready', deep: true, pre: ['IR-B01'] }],
        ['C04', 'Kompression: Buchstaben mit kurzen Namen', '压缩：给字母起短名字', 'Compression: letters with short names', { status: 'ready', deep: true, pre: ['IN-B01'] }],
        ['C05', 'Raus aus dem Labyrinth: zwei Suchen', '走出迷宫：两种搜索', 'Out of the maze: two searches', { status: 'ready', deep: true }],
        ['C06', 'Das Spiel des Lebens: zwei Regeln, eine Welt', '生命游戏：两条规则，一个世界', 'The Game of Life: two rules, one world', { status: 'ready', deep: true }],
        ['C07', 'Digitale Fingerabdrücke und Blockketten', '数字指纹与区块链', 'Digital fingerprints and block chains', { status: 'ready', deep: true, pre: ['IN-C01'] }],
        ['C08', 'Suchbäume: Ordnung, die mitwächst', '搜索树：会生长的秩序', 'Search trees: order that grows', { status: 'ready', deep: true, pre: ['IN-B03', 'IN-C02'] }],
        ['C09', 'Der volle Rucksack: gierig oder schlau?', '装满背包：贪心还是聪明？', 'The full rucksack: greedy or clever?', { status: 'ready', deep: true }],
        ['C10', 'Die kürzeste Rundreise: zu viele Möglichkeiten', '最短环游：可能性太多', 'The shortest round trip: too many possibilities', { status: 'ready', deep: true, pre: ['IN-C03'] }],
        ['C11', 'Das billigste Netz: Kabel für sieben Dörfer', '最便宜的网络：给七个村庄铺电缆', 'The cheapest network: cables for seven villages', { status: 'ready', deep: true, pre: ['IN-C09'] }],
        ['C12', 'QR-Code mit Fleck: Eine Gerade repariert ihn', '有污渍的二维码：用一条直线修复', 'A QR code with a stain: a line repairs it', { status: 'ready', deep: true, pre: ['IN-B05'] }],
        ['C13', 'Zufall aus dem Rechner: Würfel mit Geheimplan', '计算机里的随机数：暗藏计划的骰子', 'Chance from a computer: dice with a secret plan', { status: 'ready', deep: true }],
        ['C14', 'Schloss für alle, Schlüssel für einen: RSA', '锁人人可用，钥匙只有一把：RSA', 'A lock for everyone, a key for one: RSA', { status: 'ready', deep: true, pre: ['IN-C01'] }],
        ['D01', 'Die Turingmaschine: der einfachste Computer', '图灵机：最简单的计算机', 'The Turing machine: the simplest computer', { status: 'ready', deep: true, pre: ['IR-B03'] }],
        ['D02', 'Ein Geheimnis vor aller Ohren vereinbaren', '当着所有人约定一个秘密', 'Agreeing on a secret in front of everybody', { status: 'ready', deep: true, pre: ['IN-C01'] }],
        ['D03', 'Der Würfel, der Fehler repariert', '会修复错误的立方体', 'The cube that repairs errors', { status: 'ready', deep: true, pre: ['IN-B05'] }],
        ['D04', 'Der Octree: Kästen in Kästen', '八叉树：盒子里的盒子', 'The octree: boxes in boxes', { status: 'ready', deep: true, pre: ['IN-C08'] }],
        ['D05', 'Ein Bild aus Schatten: der Computertomograf', '用影子拼出图像：计算机断层扫描', 'A picture from shadows: the CT scanner', { status: 'ready', deep: true, pre: ['IR-C10'] }]
      ]
    },
    {
      id: 'rechner', prefix: 'IR', dir: 'rechner', color: '#1f7a68', icon: 'chip',
      name: { de: 'Rechner, Netze und KI', zh: '计算机、网络与人工智能', en: 'Computers, networks and AI' },
      desc: { de: 'Pakete durchs Internet schicken, einen Roboter programmieren, in einen Prozessor schauen und Maschinen beim Lernen zusehen.',
              zh: '让数据包穿过互联网，给机器人编程，看看处理器内部，观察机器怎样学习。',
              en: 'Send packets through the internet, program a robot, look inside a processor and watch machines learn.' },
      lessons: [
        ['B01', 'Das Internet: Pakete suchen ihren Weg', '互联网：数据包自己找路', 'The internet: packets find their way', { status: 'ready', deep: true }],
        ['B02', 'Einen Roboter programmieren', '给机器人编程', 'Programming a robot', { status: 'ready', deep: true }],
        ['B03', 'Automaten: Was sich eine Maschine merkt', '自动机：机器记住了什么', 'Machines with states: what a machine remembers', { status: 'ready', deep: true }],
        ['B04', 'Der Roboter auf der Linie: messen und nachsteuern', '沿线行驶的机器人：测量与修正', 'The robot on the line: measuring and correcting', { status: 'ready', deep: true, pre: ['IR-B02'] }],
        ['C01', 'Logikgatter: wie ein Computer addiert', '逻辑门：计算机怎样做加法', 'Logic gates: how a computer adds', { status: 'ready', deep: true, pre: ['IN-B01', 'E-B02'] }],
        ['C02', 'Künstliche Intelligenz: ein Netz lernt', '人工智能：一个网络在学习', 'Artificial intelligence: a network learns', { status: 'ready', deep: true }],
        ['C03', 'Speicher: wie sich ein Computer ein Bit merkt', '存储器：计算机怎样记住一个比特', 'Memory: how a computer remembers a bit', { status: 'ready', deep: true, pre: ['IR-C01'] }],
        ['C04', 'Der Prozessor: holen, entschlüsseln, ausführen', '处理器：取指令、译码、执行', 'The processor: fetch, decode, execute', { status: 'ready', deep: true, pre: ['IR-C01', 'IR-C03'] }],
        ['C05', 'Lernen durch Belohnung: ein Roboter übt', '靠奖励学习：机器人在练习', 'Learning by reward: a robot practises', { status: 'ready', deep: true }],
        ['C06', '3D-Grafik: Welten aus Dreiecken', '三维图形：三角形组成的世界', '3D graphics: worlds made of triangles', { status: 'ready', deep: true, pre: ['IN-B04'] }],
        ['C07', 'Ein Kern, viele Programme: teilen und sich blockieren', '一个核心，许多程序：分享与卡死', 'One core, many programs: sharing and blocking', { status: 'ready', deep: true }],
        ['C08', 'Der Cache: Warum die Reihenfolge zählt', '缓存：为什么顺序很重要', 'The cache: why the order matters', { status: 'ready', deep: true, pre: ['IR-C03'] }],
        ['C09', 'Gruppen finden ohne Lehrer', '没有老师，自己找出分组', 'Finding groups without a teacher', { status: 'ready', deep: true, pre: ['IR-C02'] }],
        ['C10', 'Bildfilter: neun Zahlen werden eine', '图像滤镜：九个数变成一个', 'Picture filters: nine numbers become one', { status: 'ready', deep: true, pre: ['IN-B04'] }],
        ['C11', 'Wie ein Computer Wörter versteht und Sätze schreibt', '计算机怎样理解词语、写出句子', 'How a computer understands words and writes sentences', { status: 'ready', deep: true, pre: ['IR-C02'] }],
        ['C12', 'Wenn die Bilderkennung irrt', '当图像识别出错时', 'When image recognition is wrong', { status: 'ready', deep: true, pre: ['IR-C02'] }],
        ['D01', 'Bergab lernen: der Gradientenabstieg', '下山式学习：梯度下降', 'Learning downhill: gradient descent', { status: 'ready', deep: true, pre: ['IR-C02'] }],
        ['D02', 'Qubits: Rechnen mit Pfeilen', '量子比特：用箭头计算', 'Qubits: calculating with arrows', { status: 'ready', deep: true, pre: ['IR-C01'] }],
        ['D03', 'Aufmerksamkeit: worauf achtet eine Sprach-KI?', '注意力：语言人工智能在注意什么？', 'Attention: what does a language AI look at?', { status: 'ready', deep: true, pre: ['IR-C11'] }],
        ['D04', 'Raytracing: Bilder aus Lichtstrahlen', '光线追踪：用光线画图', 'Ray tracing: pictures made of light rays', { status: 'ready', deep: true, pre: ['IR-C06'] }],
        ['D05', 'Eine Dimension mehr: trennen durch Anheben', '多一个维度：抬高就能分开', 'One more dimension: separating by lifting', { status: 'ready', deep: true, pre: ['IR-C02'] }]
      ]
    }
  ]
};
