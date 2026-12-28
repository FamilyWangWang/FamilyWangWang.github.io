/* D-C01 · Warmfront und Kaltfront / 暖锋与冷锋 / Warm front and cold front */
Lab.lesson({
  id: 'D-C01',
  requires: [{ src: 'sims/front3d.js', module: true }],
  sim: () => Sims.front3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { art: 'warm', zeit: -14, hide: true, reset: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Über Europa treffen ständig warme Luft aus dem Süden und kalte Luft aus dem Norden aufeinander. Solche riesigen [[luftmasse]]n mischen sich kaum. Zwischen ihnen liegt eine schmale Grenze: die **Front**.\n\nRückt die warme Luft vor, heißt sie [[warmfront]]. Rückt die kalte vor, heißt sie [[kaltfront]]. In der Mitte des Modells steht eine Wetterstation. Die Höhen sind stark übertrieben: In Wirklichkeit ist die Luftschicht im Bild viel flacher als breit.',
        zh: '在欧洲上空，南方来的暖空气和北方来的冷空气不断相遇。这样巨大的[[luftmasse]]几乎不会混合，它们之间有一条窄窄的边界：**锋**。\n\n暖空气推进时叫[[warmfront]]，冷空气推进时叫[[kaltfront]]。模型中间有一个气象站。高度被大大夸张了：实际上，图中的空气层比它的宽度薄得多。',
        en: 'Over Europe warm air from the south and cold air from the north keep meeting. Such huge [[luftmasse]]es hardly mix. Between them there is a narrow boundary: the **front**.\n\nWhen the warm air advances, it is called a [[warmfront]]. When the cold air advances, it is a [[kaltfront]]. In the middle of the model there is a weather station. The heights are strongly exaggerated: in reality the layer of air in the picture is much flatter than it is wide.'
      }
    },
    {
      type: 'predict',
      sim: { art: 'warm', zeit: -4, hide: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Warme Luft rückt gegen kalte Luft vor. Beide stehen unter gleichem Druck, und warme Luft ist dann leichter. Was macht sie an der Grenze?',
        zh: '暖空气向冷空气推进。两者气压相同，这时暖空气更轻。它在边界处会怎样？',
        en: 'Warm air advances against cold air. Both are under the same pressure, and then warm air is lighter. What does it do at the boundary?'
      },
      options: [
        { de: 'Sie schiebt sich unter die kalte Luft.', zh: '它钻到冷空气下面。', en: 'It pushes under the cold air.' },
        { de: 'Sie gleitet langsam auf die kalte Luft hinauf.', zh: '它慢慢滑到冷空气上面。', en: 'It glides slowly up over the cold air.' },
        { de: 'Sie vermischt sich sofort mit der kalten Luft.', zh: '它马上和冷空气混合。', en: 'It mixes with the cold air at once.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { art: 'warm', zeit: -14, reset: true, locked: ['art'] },
      text: {
        de: 'Lass die Warmfront über die Station ziehen, von 14 Stunden davor bis 6 Stunden danach. Beobachte Wolken, Regen und Temperatur.',
        zh: '让暖锋从气象站上空经过，从到达前 14 小时到经过后 6 小时。观察云、雨和气温。',
        en: 'Let the warm front pass over the station, from 14 hours before to 6 hours after. Watch clouds, rain and temperature.'
      },
      goal: s => s.seen.includes('f:warm'),
      done: {
        de: 'Zuerst ziehen hohe Wolken auf, dann regnet es 12 Stunden lang gleichmäßig: Landregen, zusammen 18 mm. Der Regen fällt **vor** der Front. Ist sie durch, wird es wärmer, von 6 °C auf 13 °C.',
        zh: '先是高云移来，然后连续 12 小时均匀地下雨：连绵细雨，共 18 mm。雨下在锋面**前方**。锋面过后，天气变暖，从 6 °C 升到 13 °C。',
        en: 'First high clouds move in, then it rains steadily for 12 hours, 18 mm altogether. The rain falls **ahead of** the front. Once it has passed, it gets warmer, from 6 °C to 13 °C.'
      }
    },
    {
      type: 'predict',
      sim: { art: 'kalt', zeit: -3, hide: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Jetzt rückt kalte Luft schnell vor. Sie schiebt sich wie ein Keil unter die feuchte warme Luft und hebt sie steil in die Höhe. Welcher Regen ist dafür typisch?',
        zh: '现在冷空气快速推进。它像楔子一样插到潮湿的暖空气下面，把暖空气陡直地抬高。这种情况典型的降雨是怎样的？',
        en: 'Now cold air advances quickly. It pushes like a wedge under the moist warm air and lifts it steeply. Which rain is typical of this?'
      },
      options: [
        { de: 'kurz und kräftig, oft mit Gewitter', zh: '时间短而猛烈，常伴有雷雨', en: 'short and heavy, often with thunder' },
        { de: 'schwach und den ganzen Tag lang', zh: '微弱，持续一整天', en: 'weak and lasting all day' },
        { de: 'gar keiner, weil kalte Luft trocken macht', zh: '不下雨，因为冷空气让天气干燥', en: 'none at all, because cold air makes it dry' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { art: 'kalt', zeit: -14, reset: true, locked: ['art'] },
      text: {
        de: 'Lass die Kaltfront über die Station ziehen. Vergleiche Dauer und Stärke des Regens mit der Warmfront.',
        zh: '让冷锋从气象站上空经过。把降雨的时长和强度与暖锋作比较。',
        en: 'Let the cold front pass over the station. Compare the duration and strength of the rain with the warm front.'
      },
      goal: s => s.seen.includes('f:kalt'),
      done: {
        de: 'Hohe Gewitterwolken, nur 2 Stunden Regen, aber 10 mm pro Stunde: zusammen 20 mm, also fast so viel wie bei der Warmfront in 12 Stunden. Danach ist es viel kälter: 5 °C statt 13 °C.',
        zh: '高高的雷雨云，只下 2 小时雨，但每小时 10 mm：共 20 mm，与暖锋 12 小时的雨量差不多。之后冷得多：从 13 °C 降到 5 °C。',
        en: 'Tall thunderclouds, only 2 hours of rain, but 10 mm per hour: 20 mm altogether, about as much as the warm front brings in 12 hours. Afterwards it is much colder: 5 °C instead of 13 °C.'
      }
    },
    {
      type: 'predict',
      sim: { art: 'warm', zeit: -8, hide: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Eine andere Warmfront zieht mit 30 km/h heran. Ihr Regengebiet beginnt 240 km vor der Front. Gerade fallen die ersten Tropfen. In wie vielen Stunden ist die Front da?',
        zh: '另一条暖锋以 30 km/h 的速度靠近。它的雨区从锋面前方 240 km 处开始。现在刚落下第一滴雨。锋面还有几小时到达？',
        en: 'Another warm front approaches at 30 km/h. Its rain area begins 240 km ahead of the front. The first drops are just falling. In how many hours will the front be here?'
      },
      options: [
        { de: 'in 3 Stunden', zh: '3 小时', en: 'in 3 hours' },
        { de: 'in 24 Stunden', zh: '24 小时', en: 'in 24 hours' },
        { de: 'in 8 Stunden', zh: '8 小时', en: 'in 8 hours' }
      ],
      answer: 2
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum entstehen an beiden Fronten Wolken?', zh: '为什么两种锋面都会形成云？', en: 'Why do clouds form at both fronts?' },
          options: [
            {
              de: 'Warme Luft wird gehoben, kühlt ab, und ihr Wasserdampf kondensiert.',
              zh: '暖空气被抬升、冷却，其中的水蒸气凝结。',
              en: 'Warm air is lifted, cools down, and its water vapour condenses.'
            },
            { de: 'Kalte Luft sinkt ab und erwärmt sich.', zh: '冷空气下沉并变热。', en: 'Cold air sinks and warms up.' },
            { de: 'Die beiden Luftmassen reiben aneinander und werden heiß.', zh: '两个气团互相摩擦而变热。', en: 'The two air masses rub against each other and get hot.' }
          ],
          answer: 0,
          explain: {
            de: 'Immer steigt die warme, feuchte Luft auf. In der Höhe ist der Druck kleiner, sie dehnt sich aus und wird kälter.',
            zh: '上升的总是暖湿空气。高处气压低，它膨胀并变冷。',
            en: 'It is always the warm, moist air that rises. Higher up the pressure is lower; the air expands and gets colder.'
          }
        },
        {
          q: {
            de: 'Am Himmel ziehen feine Federwolken auf und werden über Stunden immer dichter und tiefer. Was kündigt das am ehesten an?',
            zh: '天空中出现羽毛状的薄云，几个小时内越来越厚、越来越低。这最可能预示什么？',
            en: 'Fine feathery clouds appear in the sky and over some hours become ever thicker and lower. What does this most likely announce?'
          },
          options: [
            { de: 'eine Kaltfront in wenigen Minuten', zh: '几分钟后有冷锋', en: 'a cold front within minutes' },
            { de: 'eine Warmfront', zh: '暖锋', en: 'a warm front' },
            { de: 'einen Tornado', zh: '龙卷风', en: 'a tornado' }
          ],
          answer: 1,
          explain: {
            de: 'Die Warmluft gleitet weit vor der Front schon in großer Höhe voraus.',
            zh: '暖空气早在锋面到来之前，就已在高空滑到前面去了。',
            en: 'Far ahead of the front the warm air is already gliding along at great height.'
          }
        },
        {
          q: {
            de: 'Regen A: 3 Stunden lang 8 mm pro Stunde. Regen B: 10 Stunden lang 2 mm pro Stunde. Welcher bringt insgesamt mehr?',
            zh: '雨 A：每小时 8 mm，下 3 小时。雨 B：每小时 2 mm，下 10 小时。哪场雨的总量更多？',
            en: 'Rain A: 8 mm per hour for 3 hours. Rain B: 2 mm per hour for 10 hours. Which brings more in total?'
          },
          options: [
            { de: 'Regen B, denn er dauert länger', zh: '雨 B，因为下得更久', en: 'rain B, because it lasts longer' },
            { de: 'beide gleich viel', zh: '一样多', en: 'both the same' },
            { de: 'Regen A, nämlich 24 mm', zh: '雨 A，共 24 mm', en: 'rain A, namely 24 mm' }
          ],
          answer: 2,
          explain: { de: 'A: 3 · 8 = 24 mm. B: 10 · 2 = 20 mm.', zh: 'A：3 · 8 = 24 mm。B：10 · 2 = 20 mm。', en: 'A: 3 · 8 = 24 mm. B: 10 · 2 = 20 mm.' }
        }
      ]
    }
  ]
});
