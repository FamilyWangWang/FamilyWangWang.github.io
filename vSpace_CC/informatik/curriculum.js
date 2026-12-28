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
      desc: { de: 'Mit Nullen und Einsen zählen, Zahlen geschickt sortieren und Nachrichten so verschlüsseln, dass kein Fremder sie liest.',
              zh: '用 0 和 1 数数，巧妙地给数字排序，把消息加密得外人读不懂。',
              en: 'Count with zeros and ones, sort numbers cleverly and encrypt messages so that no stranger can read them.' },
      lessons: [
        ['B01', 'Binärzahlen: zählen mit Nullen und Einsen', '二进制：用 0 和 1 数数', 'Binary numbers: counting with zeros and ones', { status: 'ready', deep: true }],
        ['B02', 'Sortieren: Wer braucht weniger Vergleiche?', '排序：谁比较的次数更少？', 'Sorting: who needs fewer comparisons?', { status: 'ready', deep: true }],
        ['B03', 'Suchen: immer die Hälfte weg', '查找：每次去掉一半', 'Searching: half gone every time', { status: 'ready', deep: true, pre: ['IN-B02'] }],
        ['B04', 'Pixel und Farben: Bilder aus Zahlen', '像素与颜色：用数字组成的图像', 'Pixels and colours: pictures made of numbers', { status: 'ready', deep: true, pre: ['IN-B01'] }],
        ['B05', 'Fehler finden: der Trick mit der Prüfkarte', '找出错误：校验牌的把戏', 'Finding errors: the check card trick', { status: 'ready', deep: true, pre: ['IN-B01'] }],
        ['C01', 'Verschlüsseln: von Caesar bis heute', '加密：从恺撒到今天', 'Encryption: from Caesar to today', { status: 'ready', deep: true }],
        ['C02', 'Die Türme von Hanoi: Rekursion', '汉诺塔：递归', 'The Towers of Hanoi: recursion', { status: 'ready', deep: true }],
        ['C03', 'Der schnellste Weg: wie ein Navi rechnet', '最快的路：导航怎样计算', 'The fastest way: how a satnav calculates', { status: 'ready', deep: true, pre: ['IR-B01'] }]
      ]
    },
    {
      id: 'rechner', prefix: 'IR', dir: 'rechner', color: '#1f7a68', icon: 'chip',
      name: { de: 'Rechner, Netze und KI', zh: '计算机、网络与人工智能', en: 'Computers, networks and AI' },
      desc: { de: 'Pakete durchs Internet schicken, aus Gattern einen Rechner bauen und einem kleinen neuronalen Netz beim Lernen zusehen.',
              zh: '让数据包穿过互联网，用逻辑门搭出加法器，看一个小神经网络怎样学习。',
              en: 'Send packets through the internet, build an adder from gates and watch a small neural network learn.' },
      lessons: [
        ['B01', 'Das Internet: Pakete suchen ihren Weg', '互联网：数据包自己找路', 'The internet: packets find their way', { status: 'ready', deep: true }],
        ['B02', 'Einen Roboter programmieren', '给机器人编程', 'Programming a robot', { status: 'ready', deep: true }],
        ['C01', 'Logikgatter: wie ein Computer addiert', '逻辑门：计算机怎样做加法', 'Logic gates: how a computer adds', { status: 'ready', deep: true, pre: ['IN-B01', 'E-B02'] }],
        ['C02', 'Künstliche Intelligenz: ein Netz lernt', '人工智能：一个网络在学习', 'Artificial intelligence: a network learns', { status: 'ready', deep: true }],
        ['C03', 'Speicher: wie sich ein Computer ein Bit merkt', '存储器：计算机怎样记住一个比特', 'Memory: how a computer remembers a bit', { status: 'ready', deep: true, pre: ['IR-C01'] }]
      ]
    }
  ]
};
