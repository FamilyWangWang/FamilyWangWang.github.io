/* IR-B01 · Das Internet: Pakete suchen ihren Weg / 互联网：数据包自己找路 / The internet: packets find their way */
Lab.lesson({
  id: 'IR-B01',
  requires: [{ src: 'sims/netz3d.js', module: true }],
  sim: () => Sims.netz3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'weg', aus: 'n', reset: true, locked: ['aus'] },
      text: {
        de: 'Du schickst deiner Freundin ein Foto. Zwischen euch liegt kein direktes Kabel, sondern ein Netz aus **Routern**. Jeder Router kennt nur seine Nachbarn und gibt die Daten weiter.\n\nDie Zahlen zeigen, wie viele Millisekunden jede Leitung braucht. Gelb ist der schnellste Weg.',
        zh: '你给朋友发一张照片。你们之间没有直接的电缆，而是一张由**路由器**组成的网。每个路由器只认识邻居，把数据传下去。\n\n数字表示每条线路需要多少毫秒。黄色是最快的路线。',
        en: 'You send your friend a photo. There is no direct cable between you but a network of **routers**. Each router knows only its neighbours and passes the data on.\n\nThe numbers show how many milliseconds each line takes. Yellow is the fastest route.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weg', aus: 'n', hide: true, locked: ['aus'] },
      text: {
        de: '**Router C** in der Mitte fällt aus. Was geschieht mit deinem Foto?',
        zh: '中间的**路由器 C** 坏了。你的照片会怎样？',
        en: '**Router C** in the middle fails. What happens to your photo?'
      },
      options: [
        { de: 'Es kommt nicht an, bis C repariert ist.', zh: '修好 C 之前到不了。', en: 'It does not arrive until C is repaired.' },
        { de: 'Es kommt über einen Umweg an.', zh: '绕路到达。', en: 'It arrives by a detour.' },
        { de: 'Es kommt halb an.', zh: '到达一半。', en: 'Half of it arrives.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'weg', aus: 'n', reset: true },
      text: {
        de: 'Schalte nacheinander **alle** Ausfälle durch. Bei welchem ist wirklich Schluss?',
        zh: '依次试试**所有**故障情况。哪一种真的无路可走？',
        en: 'Go through **all** the failures one after another. With which one is it really over?'
      },
      goal: s => ['c', 'cd', 'bc'].every(x => s.seen.includes('w:' + x)),
      done: {
        de: 'Meist findet das Netz einen neuen Weg, er dauert nur etwas länger: 34 oder 43 statt 29 Millisekunden. Erst wenn B **und** C fehlen, ist Router A von allem abgeschnitten. Je mehr Verbindungen, desto schwerer ist ein Netz zu stören.',
        zh: '网络大多能找到新路，只是慢一点：34 或 43 毫秒，而不是 29 毫秒。只有 B **和** C 都坏了，路由器 A 才与一切隔绝。连接越多，网络就越难被破坏。',
        en: 'Usually the network finds a new way, it only takes a little longer: 34 or 43 instead of 29 milliseconds. Only when B **and** C are missing is router A cut off from everything. The more connections, the harder a network is to disrupt.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pakete', stufe: 0, reset: true },
      text: {
        de: 'Das Foto reist nicht am Stück. Verfolge die **Pakete** bis zum fertigen Bild.',
        zh: '照片不是整张发送的。跟着**数据包**，直到照片拼好。',
        en: 'The photo does not travel in one piece. Follow the **packets** until the picture is complete.'
      },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('p:' + i)),
      done: {
        de: 'Paket 2 ging verloren, und die anderen kamen durcheinander an. Trotzdem ist das Bild perfekt: Dank der Nummern merkt das Handy, was fehlt, fordert nur dieses eine Paket nach und sortiert dann.',
        zh: '2 号包丢了，其他的到达顺序也乱了，照片却完好无缺：有了编号，手机就知道缺了什么，只重新要这一个包，然后排好顺序。',
        en: 'Packet 2 got lost, and the others arrived in a jumble. Even so the picture is perfect: thanks to the numbers the phone notices what is missing, asks for just this one packet again and then sorts.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pakete', stufe: 2, hide: true, locked: ['stufe'] },
      text: {
        de: 'Warum schickt man das Foto nicht einfach als **ein** großes Paket?',
        zh: '为什么不把照片当成**一个**大包发送？',
        en: 'Why not simply send the photo as **one** big packet?'
      },
      options: [
        {
          de: 'Bei einem kleinen Fehler müsste alles noch einmal gesendet werden.',
          zh: '出一点小错就得全部重发。',
          en: 'After a small error everything would have to be sent again.'
        },
        { de: 'Große Pakete sind zu schwer für die Kabel.', zh: '大包对电缆来说太重。', en: 'Big packets are too heavy for the cables.' },
        { de: 'Damit niemand das Foto ansehen kann.', zh: '为了不让别人看到照片。', en: 'So that nobody can look at the photo.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'weg', aus: 'cd', reset: true },
      text: {
        de: 'Repariere das Netz so, dass die Pakete wieder in **29 Millisekunden** ankommen.',
        zh: '修好网络，让数据包重新在 **29 毫秒**内到达。',
        en: 'Repair the network so that the packets arrive in **29 milliseconds** again.'
      },
      goal: s => s.seen.includes('w:n'),
      done: {
        de: 'Kein Mensch musste den Weg umstellen: Die Router erzählen sich ständig, welche Leitungen gerade funktionieren und wie schnell sie sind. Es gibt keine Zentrale, die alles steuert.',
        zh: '没有人需要手动改路线：路由器不断互相通报哪些线路正常、速度如何。没有一个控制一切的总部。',
        en: 'No human had to change the route: the routers constantly tell each other which lines are working and how fast they are. There is no headquarters that controls everything.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'pakete', stufe: 1, locked: ['stufe'] },
      text: {
        de: 'Jedes Paket trägt eine Zieladresse, die **IP-Adresse**, so wie ein Brief. Weil sich niemand solche Zahlen merkt, gibt es ein Telefonbuch dafür: Es übersetzt Namen wie wikipedia.org in Nummern.\n\nZwischen den Kontinenten laufen die Pakete als Lichtblitze durch **Glasfaserkabel** am Meeresboden. Über Satelliten geht nur ein kleiner Teil.',
        zh: '每个数据包都带有目的地址——**IP 地址**，就像一封信。没人记得住这样的数字，所以有一本“电话簿”，把 wikipedia.org 这样的名字翻译成号码。\n\n在各大洲之间，数据包以光脉冲的形式穿过海底的**光缆**。走卫星的只有一小部分。',
        en: 'Every packet carries a destination address, the **IP address**, just like a letter. Because nobody remembers such numbers, there is a phone book for them: it translates names such as wikipedia.org into numbers.\n\nBetween the continents the packets run as flashes of light through **fibre-optic cables** on the sea floor. Only a small part goes via satellites.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu haben die Pakete Nummern?', zh: '数据包为什么要编号？', en: 'What are the numbers on the packets for?' },
          options: [
            { de: 'Damit sie schneller fliegen.', zh: '为了飞得更快。', en: 'So that they fly faster.' },
            { de: 'Damit man sie ordnen kann und merkt, wenn eins fehlt.', zh: '为了能排序，并发现缺了哪个。', en: 'So that they can be put in order and a missing one is noticed.' },
            { de: 'Damit der Router sie bezahlen kann.', zh: '为了让路由器付款。', en: 'So that the router can pay for them.' }
          ],
          answer: 1,
          explain: {
            de: 'Sie kommen oft in anderer Reihenfolge an, als sie abgeschickt wurden.',
            zh: '它们到达的顺序常常和发出的顺序不同。',
            en: 'They often arrive in a different order from that in which they were sent.'
          }
        },
        {
          q: {
            de: 'Die Wege: A–B 5 ms, B–D 5 ms, A–C 2 ms, C–D 9 ms. Welcher Weg von A nach D ist der schnellste?',
            zh: '线路：A–B 5 ms，B–D 5 ms，A–C 2 ms，C–D 9 ms。从 A 到 D 哪条最快？',
            en: 'The lines: A–B 5 ms, B–D 5 ms, A–C 2 ms, C–D 9 ms. Which route from A to D is the fastest?'
          },
          options: [
            { de: 'über C', zh: '经过 C', en: 'via C' },
            { de: 'Beide sind gleich schnell.', zh: '一样快。', en: 'Both are equally fast.' },
            { de: 'über B', zh: '经过 B', en: 'via B' }
          ],
          answer: 2,
          explain: { de: '5 + 5 = 10 ms gegen 2 + 9 = 11 ms.', zh: '5 + 5 = 10 ms，对比 2 + 9 = 11 ms。', en: '5 + 5 = 10 ms against 2 + 9 = 11 ms.' }
        },
        {
          q: { de: 'Wer steuert, welchen Weg ein Paket nimmt?', zh: '数据包走哪条路由谁决定？', en: 'Who controls which way a packet takes?' },
          options: [
            { de: 'jeder Router für das nächste Stück', zh: '每个路由器决定下一段', en: 'each router for the next stretch' },
            { de: 'ein großer Computer in Amerika', zh: '美国的一台大型计算机', en: 'one big computer in America' },
            { de: 'der Absender für den ganzen Weg', zh: '发送者决定全程', en: 'the sender for the whole way' }
          ],
          answer: 0,
          explain: { de: 'Darum kann das Netz Ausfälle sofort umgehen.', zh: '所以网络能立刻绕开故障。', en: 'That is why the network can get around failures at once.' }
        }
      ]
    }
  ]
});
