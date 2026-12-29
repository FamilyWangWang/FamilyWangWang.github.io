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
      desc: { de: 'Tote Winkel an der Burg finden, Wasser 50 km weit bergab führen, eine Pyramide planen, mit Feuer Nachrichten senden, im Laufrad Steine heben und Kirchenwände aus Glas abstützen.',
              zh: '找出城堡的死角，让水一路下坡流 50 千米，规划一座金字塔，用火光传递消息，走踏轮吊起石头，撑住玻璃做的教堂墙。',
              en: 'Find the dead ground at a castle, lead water downhill for 50 km, plan a pyramid, send messages by fire, lift stones in a treadwheel and prop up church walls of glass.' },
      lessons: [
        ['B01', 'Die Burg: Warum stehen Türme vor der Mauer?', '城堡：塔楼为什么凸出在墙外？', 'The castle: why do towers stand in front of the wall?', { status: 'ready', deep: true }],
        ['B02', 'Der Aquädukt: Wasser, das 50 km bergab läuft', '罗马水道：一路下坡 50 千米的水', 'The aqueduct: water running downhill for 50 km', { status: 'ready', deep: true }],
        ['B03', 'Die Pyramide: zwei Millionen Blöcke', '金字塔：两百多万块石头', 'The pyramid: two million blocks', { status: 'ready', deep: true }],
        ['B04', 'Der Limes: eine Nachricht aus Feuer', '罗马界墙：用火光传消息', 'The Limes: a message made of fire', { status: 'ready', deep: true }],
        ['B05', 'Die Fußbodenheizung der Römer', '罗马人的地暖', 'The underfloor heating of the Romans', { status: 'ready', deep: true }],
        ['B06', 'Der Tretradkran: Ein Mensch hebt 400 kg', '踏轮起重机：一个人吊起 400 kg', 'The treadwheel crane: one person lifts 400 kg', { status: 'ready', deep: true, pre: ['M-B05'] }],
        ['B07', 'Der Strebebogen: Wände aus Glas', '飞扶壁：玻璃做的墙', 'The flying buttress: walls of glass', { status: 'ready', deep: true }]
      ]
    },
    {
      id: 'handwerk', prefix: 'HT', dir: 'handwerk', color: '#5a4a78', icon: 'gear',
      name: { de: 'Handwerk und Technik', zh: '手艺与技术', en: 'Crafts and technology' },
      desc: { de: 'Lettern spiegelverkehrt setzen und ausprobieren, warum 170 Ruderer in drei Reihen übereinander saßen, eine Kogge beladen, Eisen aus roter Erde holen, mit Lochkarten weben und den Mond mit Zahnrädern berechnen.',
              zh: '把铅字反着排，试一试 170 名桨手为什么要上下坐成三排，给柯克船装货，从红土里炼铁，用打孔卡织布，用齿轮推算月亮。',
              en: 'Set type in mirror writing and try out why 170 rowers sat in three rows above each other, load a cog, get iron from red earth, weave with punched cards and compute the Moon with gears.' },
      lessons: [
        ['B01', 'Der Buchdruck: Schreiben mit Bleibuchstaben', '活字印刷：用铅字写书', 'Printing: writing with letters of lead', { status: 'ready', deep: true }],
        ['B02', 'Die Triere: 170 Ruderer in drei Reihen', '三列桨战船：170 名桨手分三排', 'The trireme: 170 rowers in three rows', { status: 'ready', deep: true }],
        ['B03', 'Die Kogge: das Lastschiff der Hanse', '柯克船：汉萨同盟的货船', 'The cog: the cargo ship of the Hanseatic League', { status: 'ready', deep: true }],
        ['B04', 'Der Wagen, der immer nach Süden zeigt', '指南车：永远指向南方的车', 'The chariot that always points south', { status: 'ready', deep: true }],
        ['B05', 'Der Rennofen: Eisen aus roter Erde', '块炼炉：从红土里炼铁', 'The bloomery: iron from red earth', { status: 'ready', deep: true }],
        ['B06', 'Der Jacquard-Webstuhl: ein Programm aus Pappe', '雅卡尔提花织机：硬纸板写的程序', 'The Jacquard loom: a program of cardboard', { status: 'ready', deep: true }],
        ['C01', 'Antikythera: ein Computer aus Zahnrädern', '安提基特拉：齿轮做的计算机', 'Antikythera: a computer made of gears', { status: 'ready', deep: true }]
      ]
    },
    {
      id: 'spuren', prefix: 'HS', dir: 'spuren', color: '#4a6e52', icon: 'rock',
      name: { de: 'Spuren lesen', zh: '读懂遗迹', en: 'Reading traces' },
      desc: { de: 'Schicht für Schicht in die Vergangenheit graben, mit Jahresringen auf das Jahr genau datieren, die Sonnenwende beobachten und mit einem Schatten die Erde messen.',
              zh: '一层一层向过去发掘，用年轮把年代准确定到某一年，观察冬至的太阳，用影子量地球。',
              en: 'Dig into the past layer by layer, date wood to the exact year with tree rings, watch the solstice and measure the Earth with a shadow.' },
      lessons: [
        ['B01', 'Die Ausgrabung: den Boden lesen wie ein Buch', '考古发掘：像读书一样读土层', 'The excavation: reading the ground like a book', { status: 'ready', deep: true }],
        ['B02', 'Jahresringe: Holz mit eingebautem Kalender', '树轮：自带日历的木头', 'Tree rings: wood with a built-in calendar', { status: 'ready', deep: true }],
        ['B03', 'Goseck: ein Kalender aus Holzpfählen', '戈塞克：木桩围成的历法', 'Goseck: a calendar of wooden posts', { status: 'ready', deep: true }],
        ['C01', 'Eratosthenes misst die Erde mit einem Schatten', '埃拉托色尼：用影子测量地球', 'Eratosthenes measures the Earth with a shadow', { status: 'ready', deep: true }]
      ]
    }
  ]
};
