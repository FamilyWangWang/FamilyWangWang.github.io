/* D-C13 · Das Delta: neues Land, das wieder versinkt / 三角洲：新生又下沉的土地 / The delta: new land that sinks again */
Lab.lesson({
  id: 'D-C13',
  requires: [{ src: 'sims/delta3d.js', module: true }],
  sim: () => Sims.delta3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', j: 0, reset: true, locked: ['j'] },
      text: {
        de: 'Ein großer Fluss trägt jedes Jahr Millionen Tonnen Schlamm und Sand. Im Meer wird das Wasser plötzlich langsam.\n\nIn Flussdeltas leben rund 500 Millionen Menschen, von Kairo bis Shanghai.',
        zh: '一条大河每年带来几百万吨泥沙。到了海里，水流突然变慢。\n\n从开罗到上海，大约有 5 亿人住在三角洲上。',
        en: 'A large river carries millions of tonnes of mud and sand every year. In the sea the water suddenly slows down.\n\nAbout 500 million people live in river deltas, from Cairo to Shanghai.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', j: 0, hide: true, locked: ['j'] },
      text: {
        de: 'Der Fluss bringt mehr Schlamm, als das Meer wegträgt. Was geschieht über Jahrhunderte an der Mündung?',
        zh: '河流带来的泥沙比海水带走的多。几百年里河口会怎样？',
        en: 'The river brings more mud than the sea carries away. What happens at the mouth over centuries?'
      },
      options: [
        { de: 'Die Mündung wird immer tiefer.', zh: '河口越来越深。', en: 'The mouth gets deeper and deeper.' },
        { de: 'Neues Land wächst ins Meer.', zh: '新的陆地向海里生长。', en: 'New land grows into the sea.' },
        { de: 'Die Küste bleibt, wie sie ist.', zh: '海岸保持不变。', en: 'The coast stays as it is.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bau', j: 0, reset: true },
      text: { de: 'Lass **1000 Jahre** vergehen.', zh: '让 **1000 年**过去。', en: 'Let **1000 years** pass.' },
      goal: s => s.seen.includes('b:1000'),
      done: {
        de: 'In unserem Modell wächst das Land 60 m im Jahr. Der Fluss verstopft dabei seinen eigenen Weg, bricht aus und sucht einen neuen. So entstehen viele **Mündungsarme**. Von oben sieht das Ganze oft aus wie der griechische Buchstabe Δ.',
        zh: '在我们的模型里，陆地每年向前 60 m。河流会堵住自己的路，于是决口另找新路，形成许多**分流河道**。从上面看，常常像希腊字母 Δ。',
        en: 'In our model the land grows 60 m a year. In doing so the river blocks its own way, breaks out and looks for a new one. This makes many **branches**. From above it often looks like the Greek letter Δ.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'form', kraft: 'wellen', hide: true, locked: ['kraft'] },
      text: {
        de: 'An einer Küste schlagen das ganze Jahr kräftige Wellen auf das Delta. Welche Form bekommt es?',
        zh: '某处海岸全年都有强浪拍打三角洲。它会成什么形状？',
        en: 'On one coast strong waves beat on the delta all year. Which shape does it get?'
      },
      options: [
        { de: 'einen glatten Bogen', zh: '平滑的弧形', en: 'a smooth arc' },
        { de: 'lange, dünne Finger', zh: '细长的手指形', en: 'long, thin fingers' },
        { de: 'viele Inseln mit breiten Rinnen', zh: '许多小岛和宽水道', en: 'many islands with broad channels' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'form', kraft: 'fluss', reset: true },
      text: { de: 'Vergleiche alle **drei Kräfte**.', zh: '比较全部**三种力量**。', en: 'Compare all **three forces**.' },
      goal: s => ['f:fluss', 'f:wellen', 'f:gezeiten'].every(x => s.seen.includes(x)),
      done: {
        de: 'Aus der Form auf dem Satellitenbild kannst du also ablesen, wer dort gewinnt: Fluss, Wellen oder Gezeiten.',
        zh: '所以从卫星照片上的形状，你就能看出那里谁占上风：河流、海浪还是潮汐。',
        en: 'So from the shape in the satellite picture you can read who wins there: river, waves or tides.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bilanz', damm: false, pumpen: false, j2: 0, hide: true, locked: ['damm', 'pumpen', 'j2'] },
      text: {
        de: 'Weit oben am Fluss wird ein Staudamm gebaut. Was bedeutet das für das Delta?',
        zh: '在河流上游很远处建了一座水坝。这对三角洲意味着什么？',
        en: 'A dam is built far up the river. What does this mean for the delta?'
      },
      options: [
        { de: 'Es wächst schneller.', zh: '长得更快。', en: 'It grows faster.' },
        { de: 'Nichts, der Damm ist ja weit weg.', zh: '没影响，水坝很远。', en: 'Nothing, the dam is far away.' },
        { de: 'Ihm fehlt der Schlamm, es sinkt.', zh: '缺少泥沙，三角洲下沉。', en: 'It lacks the mud and sinks.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bilanz', damm: false, pumpen: false, j2: 0, reset: true },
      text: {
        de: 'Schau **100 Jahre** voraus: erst **ohne Eingriffe**, dann mit **Staudamm und Pumpen**.',
        zh: '看看 **100 年**后：先**没有干预**，再加上**水坝和抽水**。',
        en: 'Look **100 years** ahead: first **without interference**, then with **dam and pumping**.'
      },
      goal: s => s.seen.includes('l:00:100') && s.seen.includes('l:11:100'),
      done: {
        de: 'Ohne Eingriffe hält der Schlamm mit, das Land steigt sogar um 0,1 m. Mit beiden Eingriffen liegt es am Ende 1 m **unter** dem Meer. Das Pumpen wirkt am stärksten, denn der weiche Boden sackt zusammen wie ein ausgedrückter Schwamm.',
        zh: '没有干预时，泥沙跟得上，陆地还升高 0.1 m。两种干预都有时，最后比海面**低** 1 m。抽水影响最大，因为松软的地层像挤干的海绵一样塌下去。',
        en: 'Without interference the mud keeps up, the land even rises by 0.1 m. With both it lies 1 m **below** the sea in the end. Pumping has the strongest effect, because the soft ground collapses like a squeezed sponge.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Seit dem Bau des Assuan-Staudamms weicht die Küste des Nildeltas an vielen Stellen zurück. Warum?',
            zh: '自从阿斯旺大坝建成，尼罗河三角洲的海岸多处后退。为什么？',
            en: 'Since the Aswan dam was built, the coast of the Nile delta has been retreating in many places. Why?'
          },
          options: [
            { de: 'Der Schlamm bleibt im Stausee liegen.', zh: '泥沙留在了水库里。', en: 'The mud stays in the reservoir.' },
            { de: 'Der Nil fließt jetzt schneller.', zh: '尼罗河现在流得更快。', en: 'The Nile now flows faster.' },
            { de: 'Das Meer ist dort salziger.', zh: '那里的海更咸了。', en: 'The sea is saltier there.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Wellen tragen weiter ab, aber es kommt kaum Nachschub.',
            zh: '海浪继续侵蚀，却几乎没有补充。',
            en: 'The waves go on wearing it away, but hardly any supply arrives.'
          }
        },
        {
          q: {
            de: 'Auf einem Satellitenbild hat ein Delta lange, schmale Landzungen. Welche Kraft ist dort am stärksten?',
            zh: '卫星照片上，一个三角洲有细长的陆地伸出。哪种力量最强？',
            en: 'On a satellite picture a delta has long, narrow tongues of land. Which force is strongest there?'
          },
          options: [{ de: 'die Wellen', zh: '海浪', en: 'the waves' }, { de: 'die Gezeiten', zh: '潮汐', en: 'the tides' }, { de: 'der Fluss', zh: '河流', en: 'the river' }],
          answer: 2,
          explain: { de: 'Wellen und Gezeiten hätten die Finger abgetragen.', zh: '海浪和潮汐会把“手指”磨掉。', en: 'Waves and tides would have worn away the fingers.' }
        },
        {
          q: {
            de: 'Ein Delta bekommt 5 mm Schlamm im Jahr. Der Boden sinkt um 3 mm, das Meer steigt um 4 mm. Was passiert?',
            zh: '三角洲每年得到 5 mm 泥沙，地面下沉 3 mm，海面上升 4 mm。结果如何？',
            en: 'A delta gets 5 mm of mud a year. The ground sinks by 3 mm, the sea rises by 4 mm. What happens?'
          },
          options: [
            { de: 'Das Land gewinnt 2 mm im Jahr.', zh: '陆地每年增高 2 mm。', en: 'The land gains 2 mm a year.' },
            { de: 'Das Land verliert 2 mm im Jahr.', zh: '陆地每年降低 2 mm。', en: 'The land loses 2 mm a year.' },
            { de: 'Alles bleibt gleich.', zh: '一切不变。', en: 'Everything stays the same.' }
          ],
          answer: 1,
          explain: { de: '5 − 3 − 4 = −2', zh: '5 − 3 − 4 = −2', en: '5 − 3 − 4 = −2' }
        }
      ]
    }
  ]
});
