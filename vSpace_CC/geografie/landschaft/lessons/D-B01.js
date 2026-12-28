/* D-B01 · Die Landkarte und ihre Höhenlinien / 地形图和等高线 / The map and its contour lines */
Lab.lesson({
  id: 'D-B01',
  requires: [{ src: 'sims/karte3d.js', module: true }],
  sim: () => Sims.karte3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'flut', pegel: 0, alle: false, reset: true, locked: ['pegel'] },
      text: {
        de: 'Eine Karte ist flach, ein Berg nicht. Wie zeichnet man seine Höhe auf Papier?\n\nHier steht eine Berginsel in einem Glasbecken. Der Gipfel ist 300 m hoch. Die Zeichnung zeigt die Insel von oben, wie auf einer Karte. Bis jetzt ist nur die Küste eingezeichnet, also alle Punkte in 0 m Höhe. Norden ist auf der Karte oben.',
        zh: '地图是平的，山却不是。怎样把山的高度画到纸上？\n\n玻璃水箱里有一座山岛，山顶高 300 m。图中画的是从上面看到的岛，就像地图。现在只画了海岸线，也就是所有高度为 0 m 的点。地图上方是北。',
        en: 'A map is flat, a mountain is not. How do you draw its height on paper?\n\nHere a mountain island stands in a glass tank. The summit is 300 m high. The drawing shows the island from above, as on a map. So far only the coast has been drawn, that is all points at a height of 0 m. North is at the top of the map.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'flut', pegel: 0, alle: false, hide: true, locked: ['pegel'] },
      text: {
        de: 'Das Wasser steigt auf 100 m und bildet eine neue Uferlinie rund um den Berg. Was haben alle Punkte dieser Linie gemeinsam?',
        zh: '水涨到 100 m，在山的四周形成新的岸线。这条线上所有的点有什么共同之处？',
        en: 'The water rises to 100 m and forms a new shoreline all around the mountain. What do all points on this line have in common?'
      },
      options: [
        { de: 'Sie sind gleich weit vom Gipfel entfernt.', zh: '它们离山顶一样远。', en: 'They are equally far from the summit.' },
        { de: 'Sie liegen gleich hoch.', zh: '它们一样高。', en: 'They are at the same height.' },
        { de: 'Dort ist der Hang gleich steil.', zh: '那里的山坡一样陡。', en: 'The slope is equally steep there.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'flut', pegel: 0, alle: false, reset: true, locked: [] },
      text: {
        de: 'Lass das Wasser in Schritten von 50 m bis 250 m steigen. Jede Uferlinie wird auf der Karte festgehalten.',
        zh: '让水每次上涨 50 m，直到 250 m。每条岸线都会留在地图上。',
        en: 'Let the water rise in steps of 50 m up to 250 m. Every shoreline is kept on the map.'
      },
      goal: s => [0, 50, 100, 150, 200, 250].every(x => s.seen.includes('h:' + x)),
      done: {
        de: 'Fertig ist die Karte. Jede Linie verbindet Punkte gleicher Höhe und heißt [[hoehenlinie]]. Von einer Linie zur nächsten geht es hier immer 50 m hinauf. Dicke Linien tragen eine Zahl.',
        zh: '地图完成了。每条线连接高度相同的点，叫[[hoehenlinie]]。这里从一条线到下一条总是升高 50 m。粗线上标有数字。',
        en: 'The map is finished. Every line joins points of equal height and is called a [[hoehenlinie]]. Here you always climb 50 m from one line to the next. Thick lines carry a number.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'flut', pegel: 0, alle: true, hide: true, locked: ['pegel'] },
      text: {
        de: 'Auf einer Wanderkarte liegen die Höhenlinien an einem Hang sehr dicht beieinander, an einem anderen weit auseinander. Beide Hänge haben Linien im Abstand von 50 m Höhe. Was bedeutet „dicht“?',
        zh: '在一张徒步地图上，一面山坡的等高线挨得很密，另一面则隔得很开。两面山坡相邻两线的高差都是 50 m。“密”说明什么？',
        en: 'On a hiking map the contour lines on one slope lie very close together, on another far apart. On both slopes the lines are 50 m of height apart. What does "close together" mean?'
      },
      options: [
        { de: 'Der Hang ist besonders hoch.', zh: '山坡特别高。', en: 'The slope is especially high.' },
        { de: 'Der Hang ist flach.', zh: '山坡平缓。', en: 'The slope is gentle.' },
        { de: 'Der Hang ist steil.', zh: '山坡很陡。', en: 'The slope is steep.' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'weg', richt: 180, alle: true, reset: true, locked: ['richt'] },
      text: {
        de: 'Dicht heißt steil: Auf kurzer Strecke geht es viel hinauf. Das kann man messen. Das [[gefaelle]] sagt, wie viele Meter es auf 100 m waagerechter Strecke hinab- oder hinaufgeht. Die waagerechte Strecke liest man direkt aus der Karte ab.\n\nDer rote Weg führt vom Gipfel nach Süden: 300 m Höhe auf 1250 m Strecke. 300 : 1250 = 0,24, also 24 %.',
        zh: '密就是陡：短短一段路就上升很多。这可以测量。[[gefaelle]]表示水平方向每走 100 m 下降或上升多少米。水平距离可以直接从地图上量出来。\n\n红色的路从山顶通向南方：水平 1250 m，高差 300 m。300 : 1250 = 0.24，也就是 24 %。',
        en: 'Close together means steep: you climb a lot over a short distance. This can be measured. The [[gefaelle]] says how many metres you go down or up over 100 m of horizontal distance. The horizontal distance is read directly from the map.\n\nThe red path leads from the summit to the south: 300 m of height over a distance of 1250 m. 300 : 1250 = 0.24, that is 24 %.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weg', richt: 90, alle: true, hideP: true, locked: ['richt'] },
      text: {
        de: 'Nach Osten ist das Meer nur 600 m entfernt, waagerecht gemessen. Der Gipfel ist 300 m hoch. Wie groß ist das Gefälle im Durchschnitt?',
        zh: '向东，海边只有 600 m 远（水平距离）。山顶高 300 m。平均坡度是多少？',
        en: 'To the east the sea is only 600 m away, measured horizontally. The summit is 300 m high. How large is the gradient on average?'
      },
      options: [{ de: '50 %', zh: '50 %', en: '50 %' }, { de: '30 %', zh: '30 %', en: '30 %' }, { de: '200 %', zh: '200 %', en: '200 %' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'weg', richt: 0, alle: true, reset: true, locked: [] },
      text: {
        de: 'Deine Großeltern wollen den bequemsten Abstieg. Suche ihn zuerst auf der Karte und stelle dann die Richtung ein.',
        zh: '爷爷奶奶想走最轻松的下山路。先在地图上找，再调好方向。',
        en: 'Your grandparents want the easiest way down. Find it on the map first, then set the direction.'
      },
      goal: s => s.richt >= 255 && s.richt <= 285,
      done: {
        de: 'Nach Westen liegen die Linien am weitesten auseinander. Der Weg ist 1500 m lang, das Gefälle beträgt nur 20 %. Nach Osten sind es 50 %.',
        zh: '向西，等高线隔得最开。这条路水平长 1500 m，坡度只有 20 %；向东是 50 %。',
        en: 'To the west the lines are furthest apart. The path is 1500 m long, and the gradient is only 20 %. To the east it is 50 %.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du wanderst genau auf einer Höhenlinie entlang. Was merkst du?',
            zh: '你正好沿着一条等高线走，会有什么感觉？',
            en: 'You walk exactly along a contour line. What do you notice?'
          },
          options: [
            { de: 'Es geht weder hinauf noch hinunter.', zh: '既不上坡，也不下坡。', en: 'It goes neither up nor down.' },
            { de: 'Es geht gleichmäßig hinauf.', zh: '一直均匀地上坡。', en: 'It goes up steadily.' },
            { de: 'Du kommst direkt zum Gipfel.', zh: '直接走到山顶。', en: 'You get straight to the summit.' }
          ],
          answer: 0,
          explain: { de: 'Alle Punkte der Linie liegen gleich hoch.', zh: '这条线上的点都一样高。', en: 'All points of the line are at the same height.' }
        },
        {
          q: {
            de: 'Auf einer Karte beträgt der Höhenunterschied zwischen zwei Linien 20 m. Dein Weg steigt immer nur an und führt vom Punkt genau auf einer Linie bis zur fünften Linie danach. Wie viele Höhenmeter sind das?',
            zh: '一张地图相邻两条等高线的高差是 20 m。你的路一直上坡，从一条线上出发，走到它后面的第五条线。一共上升多少米？',
            en: 'On a map the height difference between two lines is 20 m. Your path only goes up and leads from a point exactly on one line to the fifth line after it. How many metres of height is that?'
          },
          options: [{ de: '20 m', zh: '20 m', en: '20 m' }, { de: '25 m', zh: '25 m', en: '25 m' }, { de: '100 m', zh: '100 m', en: '100 m' }],
          answer: 2,
          explain: { de: 'Fünfmal 20 m ergibt 100 m.', zh: '5 个 20 m 就是 100 m。', en: 'Five times 20 m makes 100 m.' }
        },
        {
          q: {
            de: 'Eine Straße steigt auf 400 m waagerechter Strecke um 32 m. Was steht auf dem Schild?',
            zh: '一条公路在水平 400 m 内上升 32 m。路牌上写的是多少？',
            en: 'A road climbs 32 m over a horizontal distance of 400 m. What does the sign say?'
          },
          options: [{ de: '32 %', zh: '32 %', en: '32 %' }, { de: '8 %', zh: '8 %', en: '8 %' }, { de: '12,5 %', zh: '12.5 %', en: '12.5 %' }],
          answer: 1,
          explain: { de: '32 : 400 = 0,08 = 8 %.', zh: '32 : 400 = 0.08 = 8 %。', en: '32 : 400 = 0.08 = 8 %.' }
        }
      ]
    }
  ]
});
