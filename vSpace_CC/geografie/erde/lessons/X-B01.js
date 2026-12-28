/* X-B01 · Platten in Bewegung / 移动的板块 / Plates on the move */
Lab.lesson({
  id: 'X-B01',
  requires: [{ src: 'sims/platten3d.js', module: true }],
  sim: () => Sims.platten3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'grenze', art: 'graben', zeit: 0, reset: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Die feste Schale der Erde ist zerbrochen, in sieben große und viele kleine Platten. Sie liegen auf dem [[erdmantel]]. Der ist aus festem Gestein, aber so heiß, dass er sich ganz langsam verformt und fließt.\n\nDarum wandern die Platten: nur einige Zentimeter pro Jahr, ungefähr so schnell, wie deine Fingernägel wachsen. Das Blockmodell zeigt einen Schnitt durch eine Plattengrenze. Die Höhen sind stark übertrieben.',
        zh: '地球坚硬的外壳是破碎的，分成七个大板块和许多小板块。它们躺在[[erdmantel]]上。地幔是固态的岩石，但温度很高，会极其缓慢地变形和流动。\n\n所以板块会移动：每年只有几厘米，跟你指甲生长的速度差不多。这个模型是板块边界的剖面，高度被大大夸张了。',
        en: 'The solid shell of the Earth is broken into seven large and many small plates. They lie on the [[erdmantel]]. This is solid rock, but so hot that it deforms and flows very slowly.\n\nThat is why the plates move: only a few centimetres per year, about as fast as your fingernails grow. The block model shows a cut through a plate boundary. The heights are strongly exaggerated.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'grenze', art: 'tauch', zeit: 0, hide: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Eine Ozeanplatte und eine Kontinentplatte schieben sich aufeinander zu. Das Gestein der Ozeanplatte ist dichter, also schwerer bei gleichem Volumen. Was geschieht?',
        zh: '海洋板块和大陆板块相向移动。海洋板块的岩石密度更大，也就是同样体积更重。会发生什么？',
        en: 'An ocean plate and a continental plate push towards each other. The rock of the ocean plate is denser, so it is heavier for the same volume. What happens?'
      },
      options: [
        { de: 'Die Kontinentplatte taucht unter die Ozeanplatte.', zh: '大陆板块插到海洋板块下面。', en: 'The continental plate dives under the ocean plate.' },
        { de: 'Beide Platten bleiben an der Grenze einfach stehen.', zh: '两个板块在边界处停住不动。', en: 'Both plates simply stop at the boundary.' },
        { de: 'Die Ozeanplatte taucht unter die Kontinentplatte.', zh: '海洋板块插到大陆板块下面。', en: 'The ocean plate dives under the continental plate.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'grenze', art: 'tauch', zeit: 0, reset: true, locked: ['art'] },
      text: {
        de: 'Lass 20 Millionen Jahre vergehen und beobachte, wohin die Ozeanplatte geht.',
        zh: '让时间过去 2000 万年，看看海洋板块去了哪里。',
        en: 'Let 20 million years pass and watch where the ocean plate goes.'
      },
      goal: s => s.seen.includes('p:tauch'),
      done: {
        de: 'Die dichtere Ozeanplatte taucht ab. Das heißt [[subduktion]]. An der Knickstelle liegt eine [[tiefseerinne]]. Über der abtauchenden Platte schmilzt Gestein, und auf dem Kontinent wachsen Vulkane. Die hellen Kugeln sind Erdbeben: Sie reichen hier immer tiefer hinab.',
        zh: '密度较大的海洋板块向下插入，这叫[[subduktion]]。弯折处是[[tiefseerinne]]。下插板块的上方有岩石熔化，大陆上长出火山。亮色小球是地震：在这里，它们越来越深。',
        en: 'The denser ocean plate dives down. This is called [[subduktion]]. At the bend there is a [[tiefseerinne]]. Above the diving plate rock melts, and volcanoes grow on the continent. The bright balls are earthquakes: here they reach deeper and deeper.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'grenze', art: 'falten', zeit: 0, hide: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Jetzt treffen zwei Kontinentplatten aufeinander. Beide sind dick und leichter als der Mantel darunter. Was entsteht im Lauf von Millionen Jahren?',
        zh: '现在是两个大陆板块相撞。它们都很厚，而且比下面的地幔轻。几百万年后会形成什么？',
        en: 'Now two continental plates meet. Both are thick and lighter than the mantle below. What forms in the course of millions of years?'
      },
      options: [
        { de: 'ein hohes Gebirge', zh: '一条高大的山脉', en: 'a high mountain range' },
        { de: 'ein neuer Ozean', zh: '一片新的海洋', en: 'a new ocean' },
        { de: 'eine flache Ebene', zh: '一片平坦的平原', en: 'a flat plain' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'grenze', art: 'tauch', zeit: 0, locked: [] },
      text: {
        de: 'Fülle die ganze Tabelle: Lass bei jeder der vier Plattengrenzen 20 Millionen Jahre vergehen.',
        zh: '填满整张表：让四种板块边界都经历 2000 万年。',
        en: 'Fill the whole table: let 20 million years pass at each of the four plate boundaries.'
      },
      goal: s => ['tauch', 'falten', 'graben', 'seit'].every(x => s.seen.includes('p:' + x)),
      done: {
        de: 'Erdbeben gibt es an allen vier Grenzen. Vulkane wachsen vor allem dort, wo eine Platte abtaucht oder wo Platten auseinandergehen. Schau auf den Fluss bei der [[verwerfung]]: Er ist zerschnitten und versetzt.',
        zh: '四种边界都有地震。火山主要长在板块俯冲或分离的地方。看看[[verwerfung]]处的河：它被切断并错开了。',
        en: 'There are earthquakes at all four boundaries. Volcanoes grow above all where a plate dives down or where plates move apart. Look at the river at the [[verwerfung]]: it has been cut and shifted.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'atlantik', mio: 0, hide: true, locked: ['mio'] },
      text: {
        de: 'Südamerika und Afrika passten früher wie Puzzleteile zusammen. Im Modell entfernen sie sich um 4 cm pro Jahr. Wie weit kommen sie in 1 Million Jahren auseinander?',
        zh: '南美洲和非洲以前像拼图一样拼在一起。在模型中，它们每年分开 4 cm。100 万年能分开多远？',
        en: 'South America and Africa once fitted together like puzzle pieces. In the model they move apart by 4 cm per year. How far do they move apart in 1 million years?'
      },
      options: [{ de: '400 m', zh: '400 m', en: '400 m' }, { de: '40 km', zh: '40 km', en: '40 km' }, { de: '4000 km', zh: '4000 km', en: '4000 km' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'atlantik', mio: 0, reset: true, locked: [] },
      text: {
        de: 'Heute liegen Nordostbrasilien und Kamerun rund 5100 km auseinander. Finde heraus, wie lange die Reise bei 4 cm pro Jahr gedauert hat.',
        zh: '今天，巴西东北部和喀麦隆相距约 5100 km。按每年 4 cm 计算，这段旅程用了多久？',
        en: 'Today north-east Brazil and Cameroon are about 5100 km apart. Find out how long the journey took at 4 cm per year.'
      },
      goal: s => s.mio === 128,
      done: {
        de: '128 Millionen Jahre. Das passt gut zum Alter der ältesten Gesteine am Rand des Südatlantiks. Damals lebten noch Dinosaurier.',
        zh: '1.28 亿年。这与南大西洋边缘最古老岩石的年龄很吻合。那时恐龙还活着。',
        en: '128 million years. This fits well with the age of the oldest rocks at the edge of the South Atlantic. Dinosaurs were still alive then.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wo entsteht neuer Meeresboden?', zh: '新的洋底在哪里形成？', en: 'Where does new sea floor form?' },
          options: [
            { de: 'wo Platten auseinandergehen', zh: '板块分离的地方', en: 'where plates move apart' },
            { de: 'wo eine Platte abtaucht', zh: '板块俯冲的地方', en: 'where a plate dives down' },
            { de: 'wo zwei Kontinente zusammenstoßen', zh: '两块大陆相撞的地方', en: 'where two continents collide' }
          ],
          answer: 0,
          explain: {
            de: 'In die Lücke steigt Magma auf und erstarrt. Wo eine Platte abtaucht, verschwindet Meeresboden.',
            zh: '岩浆涌入缝隙并凝固。板块俯冲的地方，洋底会消失。',
            en: 'Magma rises into the gap and solidifies. Where a plate dives down, sea floor disappears.'
          }
        },
        {
          q: {
            de: 'Ein Erdbeben entsteht in 500 km Tiefe. Zu welcher Plattengrenze passt das?',
            zh: '一次地震发生在 500 km 深处。它与哪种板块边界相符？',
            en: 'An earthquake starts at a depth of 500 km. Which plate boundary fits?'
          },
          options: [
            { de: 'Platten gleiten vorbei', zh: '板块错动', en: 'plates slide past' },
            { de: 'Ozean trifft Kontinent', zh: '海洋板块遇大陆板块', en: 'ocean meets continent' },
            { de: 'Platten gehen auseinander', zh: '板块分离', en: 'plates move apart' }
          ],
          answer: 1,
          explain: {
            de: 'Nur eine abtauchende Platte bringt kaltes Gestein so tief hinunter.',
            zh: '只有俯冲的板块才能把冷的岩石带到那么深。',
            en: 'Only a diving plate brings cold rock down that deep.'
          }
        },
        {
          q: {
            de: 'Zwei Platten bewegen sich mit 3 cm pro Jahr auseinander. Wie weit kommen sie in 10 Millionen Jahren?',
            zh: '两个板块每年分开 3 cm。1000 万年能分开多远？',
            en: 'Two plates move apart at 3 cm per year. How far do they get in 10 million years?'
          },
          options: [{ de: '3 km', zh: '3 km', en: '3 km' }, { de: '30 km', zh: '30 km', en: '30 km' }, { de: '300 km', zh: '300 km', en: '300 km' }],
          answer: 2,
          explain: {
            de: '3 cm pro Jahr sind 30 km in 1 Million Jahren, also 300 km in 10 Millionen Jahren.',
            zh: '每年 3 cm 就是 100 万年 30 km，所以 1000 万年是 300 km。',
            en: '3 cm per year is 30 km in 1 million years, so 300 km in 10 million years.'
          }
        }
      ]
    }
  ]
});
