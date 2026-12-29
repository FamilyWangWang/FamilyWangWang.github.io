/* Geschichte – Lehrplan / 历史课程表 / history curriculum.

   Topics where a model answers a question about the past: how something was built, how it worked, why it was made that way.
   Already elsewhere: arch TB-C01, dome TB-C05, pendulum clock TM-C02, steam engine TM-C03, pulleys M-B06, Caesar cipher (computing).
   What is not known for certain is named as such in the lesson. Row format as in physik/curriculum.js.
   Two-letter prefixes: HA (Bauen) / HT (Handwerk und Technik). */
(window.CURRICULA = window.CURRICULA || {}).geschichte = {
  fields: [
    {
      id: 'bauen', prefix: 'HA', dir: 'bauen', color: '#8a6a3a', icon: 'bridge',
      name: { de: 'Bauen und Verteidigen', zh: '建造与防御', en: 'Building and defending' },
      desc: { de: 'Tote Winkel an der Burg finden, Wasser 50 km weit bergab führen, eine Pyramide planen und mit Feuer Nachrichten senden.',
              zh: '找出城堡的死角，让水一路下坡流 50 千米，规划一座金字塔，用火光传递消息。',
              en: 'Find the dead ground at a castle, lead water downhill for 50 km, plan a pyramid and send messages by fire.' },
      lessons: [
        ['B01', 'Die Burg: Warum stehen Türme vor der Mauer?', '城堡：塔楼为什么凸出在墙外？', 'The castle: why do towers stand in front of the wall?', { status: 'ready', deep: true }],
        ['B02', 'Der Aquädukt: Wasser, das 50 km bergab läuft', '罗马水道：一路下坡 50 千米的水', 'The aqueduct: water running downhill for 50 km', { status: 'ready', deep: true }],
        ['B03', 'Die Pyramide: zwei Millionen Blöcke', '金字塔：两百多万块石头', 'The pyramid: two million blocks', { status: 'ready', deep: true }],
        ['B04', 'Der Limes: eine Nachricht aus Feuer', '罗马界墙：用火光传消息', 'The Limes: a message made of fire', { status: 'ready', deep: true }]
      ]
    },
    {
      id: 'handwerk', prefix: 'HT', dir: 'handwerk', color: '#5a4a78', icon: 'gear',
      name: { de: 'Handwerk und Technik', zh: '手艺与技术', en: 'Crafts and technology' },
      desc: { de: 'Lettern spiegelverkehrt setzen und ausprobieren, warum 170 Ruderer in drei Reihen übereinander saßen.',
              zh: '把铅字反着排，试一试 170 名桨手为什么要上下坐成三排。',
              en: 'Set type in mirror writing and try out why 170 rowers sat in three rows above each other.' },
      lessons: [
        ['B01', 'Der Buchdruck: Schreiben mit Bleibuchstaben', '活字印刷：用铅字写书', 'Printing: writing with letters of lead', { status: 'ready', deep: true }],
        ['B02', 'Die Triere: 170 Ruderer in drei Reihen', '三列桨战船：170 名桨手分三排', 'The trireme: 170 rowers in three rows', { status: 'ready', deep: true }]
      ]
    }
  ]
};
