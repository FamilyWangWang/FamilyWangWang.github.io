/* D-C10 · Gewitter und Hagel: ein Turm aus Luft / 雷雨与冰雹：空气堆成的高塔 / Thunderstorms and hail: a tower of air */
Lab.lesson({
  id: 'D-C10',
  requires: [{ src: 'sims/gewitter3d.js', module: true }],
  sim: () => Sims.gewitter3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wolke', phase: 0, reset: true, locked: ['phase'] },
      text: {
        de: 'Ein heißer Sommertag, mittags. Am Himmel steht eine kleine weiße Wolke, ganz harmlos.\n\nEin paar Stunden später kann daraus ein Turm werden, höher als der höchste Berg der Erde. Woher nimmt die Wolke die Kraft?',
        zh: '炎热的夏日中午，天上飘着一朵小白云，看起来毫无危险。\n\n几小时后，它可能变成一座比世界最高峰还高的塔。云哪来这么大的力量？',
        en: 'A hot summer day at noon. There is a small white cloud in the sky, quite harmless.\n\nA few hours later it can turn into a tower higher than the highest mountain on Earth. Where does the cloud get its power?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wolke', phase: 0, reset: true },
      text: {
        de: 'Verfolge die Wolke bis zum Ende. Achte auf ihre Höhe und auf die Pfeile.',
        zh: '跟着这朵云直到最后。注意它的高度和箭头。',
        en: 'Follow the cloud to the end. Watch its height and the arrows.'
      },
      goal: s => [1, 2, 3, 4].every(p => s.seen.includes('w:' + p)),
      done: {
        de: 'Beim Kondensieren gibt Wasserdampf Wärme ab. Diese Wärme hält die Luft leichter als ihre Umgebung, also steigt sie weiter, bis 12 km hoch. Dort liegt eine Sperrschicht, und die Wolke breitet sich zum **Amboss** aus. Fällt der Regen, reißt er kalte Luft mit. Sie schneidet den Nachschub ab, und das Gewitter erstickt sich selbst.',
        zh: '水蒸气凝结时放出热量。这些热量使空气比周围更轻，于是继续上升，直到 12 km 高。那里有一层“天花板”，云只能向四周铺开，形成**云砧**。雨落下时带下冷空气，切断了暖空气的补给，雷雨就这样自己熄灭了。',
        en: 'When water vapour condenses it gives off heat. This heat keeps the air lighter than its surroundings, so it goes on rising, up to 12 km. There is a barrier layer there, and the cloud spreads out into an **anvil**. When the rain falls it drags cold air down. That cuts off the supply, and the thunderstorm smothers itself.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hagel', auf: 10, hide: true, locked: ['auf'] },
      text: {
        de: 'In der Wolke wachsen Eiskugeln. Warum werden manche so groß wie Tennisbälle, statt gleich herunterzufallen?',
        zh: '云里长着冰球。有些能长到网球那么大，为什么没有早早掉下来？',
        en: 'Balls of ice grow in the cloud. Why do some become as large as tennis balls instead of falling down at once?'
      },
      options: [
        { de: 'Starker Aufwind trägt sie, während sie wachsen.', zh: '强烈的上升气流托着它们，让它们继续长大。', en: 'A strong updraught carries them while they grow.' },
        { de: 'Eis ist leichter als Luft.', zh: '冰比空气轻。', en: 'Ice is lighter than air.' },
        { de: 'In der Wolke gibt es keine Schwerkraft.', zh: '云里没有重力。', en: 'There is no gravity inside the cloud.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'hagel', auf: 10, reset: true },
      text: {
        de: 'Verstärke den Aufwind Schritt für Schritt. Bei welchem Aufwind wird der Hagel **größer als ein Tennisball**?',
        zh: '一步步加强上升气流。多强的气流能让冰雹**比网球还大**？',
        en: 'Strengthen the updraught step by step. At which updraught does the hail become **larger than a tennis ball**?'
      },
      goal: s => [10, 20, 30, 40].every(v => s.seen.includes('g:' + v)),
      done: {
        de: 'Bei 40 m/s, das sind 144 km/h senkrecht nach oben! Doppelter Aufwind trägt **viermal** so dicke Körner: 20 m/s tragen 2 cm, 40 m/s gut 8 cm. Aufgeschnitten zeigt ein Hagelkorn Ringe. Milchige Schichten froren schnell und schlossen Luft ein, klare froren langsam.',
        zh: '是 40 m/s，也就是垂直向上每小时 144 公里！上升气流加倍，能托住的冰雹直径变成**四倍**：20 m/s 托住 2 cm，40 m/s 托住 8 cm 多。把冰雹切开能看到一圈圈的环：乳白色的层冻得快，包住了空气；透明的层冻得慢。',
        en: 'At 40 m/s, which is 144 km/h straight up! Double the updraught carries stones **four times** as thick: 20 m/s carry 2 cm, 40 m/s a good 8 cm. Cut open, a hailstone shows rings. Milky layers froze quickly and trapped air, clear ones froze slowly.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wolke', phase: 3, hide: true, locked: ['phase'] },
      text: {
        de: 'Du siehst einen Blitz und zählst **9 Sekunden**, bis es donnert. Wie weit ist das Gewitter ungefähr weg?',
        zh: '你看到闪电，数了 **9 秒**才听到雷声。雷雨大约离你多远？',
        en: 'You see a flash of lightning and count **9 seconds** until the thunder. Roughly how far away is the thunderstorm?'
      },
      options: [{ de: '9 km', zh: '9 km', en: '9 km' }, { de: '3 km', zh: '3 km', en: '3 km' }, { de: '300 m', zh: '300 m', en: '300 m' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wolke', phase: 0, reset: true },
      text: {
        de: 'Stell die Wolke so ein, dass **Aufwind und Abwind** zugleich da sind. Dann blitzt es.',
        zh: '把云调到**上升气流和下沉气流**同时存在的时候。这时就会打闪。',
        en: 'Set the cloud so that there is an **updraught and a downdraught** at the same time. Then there is lightning.'
      },
      goal: s => s.phase === 3 && s.seen.includes('w:3'),
      done: {
        de: 'In der Wolke stoßen Eiskristalle und Graupelkörner zusammen und laden sich auf, wie ein Luftballon am Pullover. Wird die Spannung zu groß, schlägt der Blitz durch. Er erhitzt die Luft auf etwa 30 000 °C, sie dehnt sich schlagartig aus: Das ist der **Donner**. Der Schall braucht für 1 km rund 3 Sekunden, also waren 9 Sekunden 3 km.',
        zh: '云里的冰晶和霰粒互相碰撞而带电，就像气球在毛衣上摩擦。电压太大时，闪电就会击穿空气，把它加热到约 30 000 °C。空气猛地膨胀，这就是**雷声**。声音走 1 km 约需 3 秒，所以 9 秒就是 3 km。',
        en: 'In the cloud ice crystals and soft hail collide and become charged, like a balloon rubbed on a jumper. When the voltage gets too large, lightning strikes through. It heats the air to about 30,000 °C, and the air expands abruptly: that is **thunder**. Sound takes about 3 seconds for 1 km, so 9 seconds meant 3 km.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wolke', phase: 3, locked: ['phase'] },
      text: {
        de: 'Hörst du Donner, bist du schon in Reichweite. Geh in ein Haus oder in ein Auto mit geschlossenem Dach aus Metall. Das Blech leitet den Strom außen herum.\n\nIm Freien: weg von einzelnen Bäumen, Masten und Wasser. Hocke dich mit geschlossenen Füßen in eine Mulde. Warte nach dem letzten Donner 30 Minuten.',
        zh: '听到雷声，就说明你已经在闪电能打到的范围内。快进屋，或者躲进有封闭金属车顶的汽车，铁皮会把电流从外面导走。\n\n在野外：远离孤立的树、杆子和水。双脚并拢，蹲在低洼处。最后一声雷过后再等 30 分钟。',
        en: 'If you hear thunder, you are already within reach. Go into a house or into a car with a closed metal roof. The metal leads the current around the outside.\n\nOut in the open: keep away from single trees, masts and water. Crouch in a hollow with your feet together. Wait 30 minutes after the last thunder.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Woher kommt die Energie, die eine Gewitterwolke immer weiter wachsen lässt?',
            zh: '雷雨云不断长高的能量从哪里来？',
            en: 'Where does the energy come from that makes a thundercloud grow and grow?'
          },
          options: [
            { de: 'aus den Blitzen', zh: '来自闪电', en: 'from the lightning' },
            { de: 'vom Wind am Boden', zh: '来自地面的风', en: 'from the wind at the ground' },
            { de: 'aus der Wärme, die beim Kondensieren frei wird', zh: '来自水汽凝结时放出的热量', en: 'from the heat released by condensation' }
          ],
          answer: 2,
          explain: { de: 'Blitze sind eine Folge, nicht der Antrieb.', zh: '闪电是结果，不是动力。', en: 'Lightning is a result, not the engine.' }
        },
        {
          q: {
            de: 'Zwischen Blitz und Donner liegen erst 12, dann 6 Sekunden. Was bedeutet das?',
            zh: '闪电和雷声先隔 12 秒，后来隔 6 秒。说明什么？',
            en: 'Between lightning and thunder there are first 12, then 6 seconds. What does that mean?'
          },
          options: [
            { de: 'Das Gewitter kommt näher.', zh: '雷雨在靠近。', en: 'The thunderstorm is coming closer.' },
            { de: 'Das Gewitter zieht ab.', zh: '雷雨在离开。', en: 'The thunderstorm is moving away.' },
            { de: 'Die Blitze werden schwächer.', zh: '闪电变弱了。', en: 'The lightning is getting weaker.' }
          ],
          answer: 0,
          explain: { de: 'Aus etwa 4 km sind etwa 2 km geworden.', zh: '距离从约 4 km 变成约 2 km。', en: 'About 4 km have become about 2 km.' }
        },
        {
          q: {
            de: 'Warum löst sich ein einzelnes Gewitter oft nach etwa einer Stunde auf?',
            zh: '单个雷雨为什么常常一小时左右就消散？',
            en: 'Why does a single thunderstorm often dissolve after about an hour?'
          },
          options: [
            { de: 'Die Blitze sind aufgebraucht.', zh: '闪电用完了。', en: 'The lightning is used up.' },
            { de: 'Kalte Abwinde schneiden den warmen Aufwind ab.', zh: '冷的下沉气流切断了暖的上升气流。', en: 'Cold downdraughts cut off the warm updraught.' },
            { de: 'Die Sonne trocknet die Wolke.', zh: '太阳把云晒干了。', en: 'The Sun dries the cloud.' }
          ],
          answer: 1,
          explain: { de: 'Ohne feuchte warme Luft fehlt der Nachschub.', zh: '没有湿暖的空气，就没有补给。', en: 'Without moist warm air the supply is missing.' }
        }
      ]
    }
  ]
});
