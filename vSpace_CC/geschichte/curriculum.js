/* Geschichte – Lehrplan / 历史课程表 / history curriculum.

   Topics where a model answers a question about the past: how something was built, how it worked, why it was made that way.
   Already elsewhere: arch TB-C01, dome TB-C05, pendulum clock TM-C02, steam engine TM-C03, pulleys M-B06, Caesar cipher (computing).
   What is not known for certain is named as such in the lesson. Row format as in physik/curriculum.js.
   Two-letter prefixes: HA (Bauen) / HT (Handwerk und Technik) / HS (Spuren lesen). */
(window.CURRICULA = window.CURRICULA || {}).geschichte = {
  fields: [
    {
      id: 'bauen', prefix: 'HA', dir: 'bauen', color: '#8a6a3a', icon: 'bridge',
      name: { de: 'Bauen und Verteidigen', zh: '建造与防御', en: 'Building and defending' },
      desc: { de: 'Tote Winkel an der Burg finden, Wasser 50 km weit bergab führen, eine Pyramide planen, mit Feuer Nachrichten senden, im Laufrad Steine heben, Kirchenwände aus Glas abstützen, ein Fachwerkhaus gegen den Wind sichern, 25-Tonnen-Steine aufrichten, einen Fluss teilen und einen Tunnel von zwei Seiten graben.',
              zh: '找出城堡的死角，让水一路下坡流 50 千米，规划一座金字塔，用火光传递消息，走踏轮吊起石头，撑住玻璃做的教堂墙，让木构架房屋顶住大风，竖起 25 吨的巨石，把江水分开，从两头挖通一条隧道。',
              en: 'Find the dead ground at a castle, lead water downhill for 50 km, plan a pyramid, send messages by fire, lift stones in a treadwheel, prop up church walls of glass, secure a timber-frame house against the wind, raise stones of 25 tonnes, divide a river and dig a tunnel from two sides.' },
      lessons: [
        ['B01', 'Die Burg: Warum stehen Türme vor der Mauer?', '城堡：塔楼为什么凸出在墙外？', 'The castle: why do towers stand in front of the wall?', { status: 'ready', deep: true }],
        ['B02', 'Der Aquädukt: Wasser, das 50 km bergab läuft', '罗马水道：一路下坡 50 千米的水', 'The aqueduct: water running downhill for 50 km', { status: 'ready', deep: true }],
        ['B03', 'Die Pyramide: zwei Millionen Blöcke', '金字塔：两百多万块石头', 'The pyramid: two million blocks', { status: 'ready', deep: true }],
        ['B04', 'Der Limes: eine Nachricht aus Feuer', '罗马界墙：用火光传消息', 'The Limes: a message made of fire', { status: 'ready', deep: true }],
        ['B05', 'Die Fußbodenheizung der Römer', '罗马人的地暖', 'The underfloor heating of the Romans', { status: 'ready', deep: true }],
        ['B06', 'Der Tretradkran: Ein Mensch hebt 400 kg', '踏轮起重机：一个人吊起 400 kg', 'The treadwheel crane: one person lifts 400 kg', { status: 'ready', deep: true, pre: ['M-B05'] }],
        ['B07', 'Der Strebebogen: Wände aus Glas', '飞扶壁：玻璃做的墙', 'The flying buttress: walls of glass', { status: 'ready', deep: true }],
        ['B08', 'Das Fachwerkhaus: Halt durch Dreiecke', '木构架房屋：靠三角形站稳', 'The timber-frame house: held up by triangles', { status: 'ready', deep: true }],
        ['B09', 'Stonehenge: 25 Tonnen ohne Rad und Kran', '巨石阵：没有车轮和起重机，怎样搬 25 吨', 'Stonehenge: 25 tonnes without wheel or crane', { status: 'ready', deep: true }],
        ['B10', 'Dujiangyan: einen Fluss teilen ohne Staudamm', '都江堰：不筑大坝，把江水分开', 'Dujiangyan: dividing a river without a dam', { status: 'ready', deep: true }],
        ['B11', 'Die Moai: Statuen, die gehen?', '摩艾石像：会走路的雕像？', 'The moai: statues that walk?', { status: 'ready', deep: true }],
        ['B12', 'Mohenjo-Daro: eine Stadt mit Abwasser', '摩亨佐达罗：有下水道的古城', 'Mohenjo-Daro: a city with drains', { status: 'ready', deep: true }],
        ['C01', 'Eupalinos: ein Tunnel von zwei Seiten', '欧帕利诺斯：从两头挖通的隧道', 'Eupalinos: a tunnel from two sides', { status: 'ready', deep: true }]
      ]
    },
    {
      id: 'handwerk', prefix: 'HT', dir: 'handwerk', color: '#5a4a78', icon: 'gear',
      name: { de: 'Handwerk und Technik', zh: '手艺与技术', en: 'Crafts and technology' },
      desc: { de: 'Lettern spiegelverkehrt setzen und ausprobieren, warum 170 Ruderer in drei Reihen übereinander saßen, eine Kogge beladen, Eisen aus roter Erde holen, mit Lochkarten weben, den Mond mit Zahnrädern berechnen, Erdbeben melden, Seladon am Hang brennen, eine Windmühle in den Wind drehen, mit Perlen rechnen, Planken für ein Langschiff spalten, Papier schöpfen, telegrafieren, die Enigma knacken und eine Wasseruhr takten.',
              zh: '把铅字反着排，试一试 170 名桨手为什么要上下坐成三排，给柯克船装货，从红土里炼铁，用打孔卡织布，用齿轮推算月亮，报告地震，在山坡上烧青瓷，让风车迎风，打算盘，为维京长船劈木板，抄纸，发电报，破解恩尼格玛机，让水钟走出节拍。',
              en: 'Set type in mirror writing and try out why 170 rowers sat in three rows above each other, load a cog, get iron from red earth, weave with punched cards, compute the Moon with gears, report earthquakes, fire celadon on a hillside, turn a windmill into the wind, calculate with beads, split planks for a longship, scoop paper, send telegrams, break the Enigma and make a water clock tick.' },
      lessons: [
        ['B01', 'Der Buchdruck: Schreiben mit Bleibuchstaben', '活字印刷：用铅字写书', 'Printing: writing with letters of lead', { status: 'ready', deep: true }],
        ['B02', 'Die Triere: 170 Ruderer in drei Reihen', '三列桨战船：170 名桨手分三排', 'The trireme: 170 rowers in three rows', { status: 'ready', deep: true }],
        ['B03', 'Die Kogge: das Lastschiff der Hanse', '柯克船：汉萨同盟的货船', 'The cog: the cargo ship of the Hanseatic League', { status: 'ready', deep: true }],
        ['B04', 'Der Wagen, der immer nach Süden zeigt', '指南车：永远指向南方的车', 'The chariot that always points south', { status: 'ready', deep: true }],
        ['B05', 'Der Rennofen: Eisen aus roter Erde', '块炼炉：从红土里炼铁', 'The bloomery: iron from red earth', { status: 'ready', deep: true }],
        ['B06', 'Der Jacquard-Webstuhl: ein Programm aus Pappe', '雅卡尔提花织机：硬纸板写的程序', 'The Jacquard loom: a program of cardboard', { status: 'ready', deep: true }],
        ['B07', 'Zhang Heng: Drachen, die Erdbeben melden', '张衡地动仪：会报告地震的龙', 'Zhang Heng: dragons that report earthquakes', { status: 'ready', deep: true }],
        ['B08', 'Der Drachenofen: 1280 Grad am Berghang', '龙窑：山坡上的 1280 度', 'The dragon kiln: 1280 degrees on a hillside', { status: 'ready', deep: true }],
        ['B09', 'Die Bockwindmühle: ein Haus, das sich dreht', '木架风车：会转身的房子', 'The post mill: a house that turns', { status: 'ready', deep: true, pre: ['M-B05'] }],
        ['B10', 'Der Suanpan: Rechnen mit Perlen', '算盘：用珠子计算', 'The suanpan: calculating with beads', { status: 'ready', deep: true }],
        ['B11', 'Das Langschiff: gespaltenes Holz, zwei Antriebe', '维京长船：劈出来的木板，两种动力', 'The longship: split wood, two drives', { status: 'ready', deep: true }],
        ['B12', 'Papier: aus Lumpen und Wasser', '造纸：破布和水变成纸', 'Paper: from rags and water', { status: 'ready', deep: true }],
        ['C01', 'Antikythera: ein Computer aus Zahnrädern', '安提基特拉：齿轮做的计算机', 'Antikythera: a computer made of gears', { status: 'ready', deep: true }],
        ['C02', 'Der Telegraf: Nachrichten so schnell wie Strom', '电报：和电一样快的消息', 'The telegraph: messages as fast as electricity', { status: 'ready', deep: true }],
        ['C03', 'Die Enigma: eine Maschine mit einer Schwäche', '恩尼格玛机：有一个弱点的密码机', 'The Enigma: a machine with one weakness', { status: 'ready', deep: true }],
        ['C04', 'Su Songs Uhrturm: Wasser, das ein Rad anhält', '苏颂的水运仪象台：能让轮子停下的水', 'Su Song’s clock tower: water that stops a wheel', { status: 'ready', deep: true }],
        ['C05', 'Newcomens Maschine: Die Luft macht die Arbeit', '纽科门蒸汽机：干活的是空气', 'Newcomen’s engine: the air does the work', { status: 'ready', deep: true }],
      ]
    },
    {
      id: 'spuren', prefix: 'HS', dir: 'spuren', color: '#4a6e52', icon: 'rock',
      name: { de: 'Spuren lesen', zh: '读懂遗迹', en: 'Reading traces' },
      desc: { de: 'Schicht für Schicht in die Vergangenheit graben, mit Jahresringen auf das Jahr genau datieren, die Sonnenwende beobachten, die Himmelsscheibe von Nebra deuten, Hieroglyphen entziffern, Ötzi datieren, mit einem Schatten Norden finden, mit einem Schatten die Erde messen und mit einer Uhr den Weg über das Meer finden.',
              zh: '一层一层向过去发掘，用年轮把年代准确定到某一年，观察冬至的太阳，解读内布拉星象盘，破译圣书体，测定冰人奥茨的年代，用影子找北，用影子量地球，用一只钟在海上找到方位。',
              en: 'Dig into the past layer by layer, date wood to the exact year with tree rings, watch the solstice, read the sky disc of Nebra, decipher hieroglyphs, date Ötzi, find north with a shadow, measure the Earth with a shadow and find the way across the sea with a clock.' },
      lessons: [
        ['B01', 'Die Ausgrabung: den Boden lesen wie ein Buch', '考古发掘：像读书一样读土层', 'The excavation: reading the ground like a book', { status: 'ready', deep: true }],
        ['B02', 'Jahresringe: Holz mit eingebautem Kalender', '树轮：自带日历的木头', 'Tree rings: wood with a built-in calendar', { status: 'ready', deep: true }],
        ['B03', 'Goseck: ein Kalender aus Holzpfählen', '戈塞克：木桩围成的历法', 'Goseck: a calendar of wooden posts', { status: 'ready', deep: true }],
        ['B04', 'Der Sonnenkompass: Norden finden wie die Wikinger?', '太阳罗盘：维京人这样找北？', 'The sun compass: finding north like the Vikings?', { status: 'ready', deep: true }],
        ['B05', 'Die Himmelsscheibe von Nebra: ein Bild mit Rechenregel?', '内布拉星象盘：藏着历法规则的图画？', 'The sky disc of Nebra: a picture with a rule for the calendar?', { status: 'ready', deep: true }],
        ['B06', 'Der Stein von Rosette: drei Schriften, ein Text', '罗塞塔石碑：三种文字，一篇文章', 'The Rosetta stone: three scripts, one text', { status: 'ready', deep: true }],
        ['B07', 'Quipu: Zahlen aus Knoten', '结绳记数：用绳结写数字', 'Quipu: numbers made of knots', { status: 'ready', deep: true }],
        ['B08', 'Die Karte der Cholera: London 1854', '霍乱地图：伦敦 1854 年', 'The cholera map: London 1854', { status: 'ready', deep: true }],
        ['C01', 'Eratosthenes misst die Erde mit einem Schatten', '埃拉托色尼：用影子测量地球', 'Eratosthenes measures the Earth with a shadow', { status: 'ready', deep: true }],
        ['C02', 'Wo sind wir? Die Uhr, die Schiffe rettete', '我们在哪里？拯救船只的钟', 'Where are we? The clock that saved ships', { status: 'ready', deep: true }],
        ['C03', 'Ötzi: eine Uhr aus Kohlenstoff', '冰人奥茨：用碳做的时钟', 'Ötzi: a clock made of carbon', { status: 'ready', deep: true, pre: ['HS-B02'] }],
        ['C04', 'Der Kalender der Maya: zwei Räder, 52 Jahre', '玛雅历法：两个轮子，52 年', 'The Maya calendar: two wheels, 52 years', { status: 'ready', deep: true }],
      ]
    }
  ]
};
