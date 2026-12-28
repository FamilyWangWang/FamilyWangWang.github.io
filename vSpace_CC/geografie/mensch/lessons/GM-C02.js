/* GM-C02 · Wärmeinsel Stadt / 城市热岛 / The city as a heat island */
Lab.lesson({
  id: 'GM-C02',
  requires: [{ src: 'sims/stadt3d.js', module: true }],
  sim: () => Sims.stadt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'profil', zeit: 'tag', ort: 'zentrum', hide: true, reset: true, locked: ['zeit', 'ort'] },
      text: {
        de: 'Ein Schnitt durch eine Großstadt: links Felder, dann Vorstadt, Park und Zentrum. Es ist ein klarer, windstiller Sommertag.\n\nDu hast ein Thermometer dabei. Es misst die Lufttemperatur, zwei Meter über dem Boden und im Schatten.',
        zh: '这是一座大城市的剖面：左边是田野，然后是城郊、公园和市中心。这是一个晴朗无风的夏日。\n\n你带着一支温度计，测量离地面两米高、阴凉处的气温。',
        en: 'A section through a big city: fields on the left, then suburb, park and centre. It is a clear, calm summer day.\n\nYou have a thermometer with you. It measures the air temperature, two metres above the ground and in the shade.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'profil', zeit: 'nacht', ort: 'zentrum', hide: true, locked: ['zeit', 'ort'] },
      text: {
        de: 'Wann ist der Unterschied zwischen Stadt und Umland am größten?',
        zh: '城市和郊外的温差什么时候最大？',
        en: 'When is the difference between the city and the countryside greatest?'
      },
      options: [{ de: 'nachts', zh: '夜里', en: 'at night' }, { de: 'mittags', zh: '中午', en: 'at midday' }, { de: 'immer gleich', zh: '总是一样', en: 'always the same' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'profil', zeit: 'tag', ort: 'land', reset: true },
      text: {
        de: 'Miss im **Umland** und im **Zentrum**, jeweils um **15 Uhr** und um **23 Uhr**.',
        zh: '在**郊外**和**市中心**分别测量 **15 点**和 **23 点**的气温。',
        en: 'Measure in the **countryside** and in the **centre**, at **3 p.m.** and at **11 p.m.** each.'
      },
      goal: s => ['tag:land', 'tag:zentrum', 'nacht:land', 'nacht:zentrum'].every(x => s.seen.includes('z:' + x)),
      done: {
        de: 'Am Nachmittag sind es 30 gegen 32 °C. Um 23 Uhr aber 17 gegen 24 °C: 7 °C Unterschied! Asphalt, Beton und Ziegel haben den ganzen Tag Wärme gespeichert und geben sie nachts ab. Das ist die **[[waermeinsel|städtische Wärmeinsel]]**.',
        zh: '下午是 30 对 32 °C。但 23 点时是 17 对 24 °C：相差 7 °C！沥青、混凝土和砖头白天储存了热量，夜里再放出来。这就是**[[waermeinsel]]**。',
        en: 'In the afternoon it is 30 against 32 °C. But at 11 p.m. it is 17 against 24 °C: a difference of 7 °C! Asphalt, concrete and bricks have stored heat all day and give it off at night. This is the **[[waermeinsel]]**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'profil', zeit: 'nacht', ort: 'park', locked: ['zeit'] },
      text: {
        de: 'Vier Dinge heizen die Stadt auf:\n\n**Stein speichert Wärme** viel besser als lockerer Boden mit Pflanzen. **Wenig Wasser verdunstet**, denn Regen läuft in den Gully statt in den Boden. **Enge Straßen** halten die Wärme fest, sie kann nachts nicht frei zum Himmel strahlen. Und **Autos, Klimaanlagen und Maschinen** geben zusätzlich Wärme ab.\n\nIm Park sind es nachts nur 20 °C.',
        zh: '有四个原因使城市变热：\n\n**石头储热**的能力比长着植物的松软土壤强得多。**蒸发的水很少**，因为雨水流进下水道，而不是渗进土里。**狭窄的街道**留住热量，夜里热量无法自由地向天空散去。**汽车、空调和机器**还会放出额外的热。\n\n公园里夜间只有 20 °C。',
        en: 'Four things heat up the city:\n\n**Stone stores heat** much better than loose soil with plants. **Little water evaporates**, because rain runs into the drain instead of into the ground. **Narrow streets** hold the heat, which cannot radiate freely to the sky at night. And **cars, air conditioners and machines** give off heat as well.\n\nIn the park it is only 20 °C at night.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mass', baeume: false, daecher: false, hell: false, hide: true, locked: ['baeume', 'daecher', 'hell'] },
      text: {
        de: 'Ein Stadtviertel soll kühler werden. Welche Maßnahme wirkt auf der Straße wahrscheinlich am stärksten?',
        zh: '要让一个街区凉快一些。哪种办法对街道最有效？',
        en: 'A quarter of the city is to become cooler. Which measure probably has the greatest effect in the street?'
      },
      options: [
        { de: 'grüne Dächer', zh: '绿色屋顶', en: 'green roofs' },
        { de: 'höhere Häuser', zh: '更高的楼房', en: 'taller buildings' },
        { de: 'Bäume an der Straße', zh: '街边的树', en: 'trees along the street' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'mass', baeume: false, daecher: false, hell: false, reset: true },
      text: {
        de: 'Probiere jede Maßnahme **einzeln** aus. Schalte dann **alle drei** zusammen ein.',
        zh: '把每种办法**单独**试一遍，然后**三种**一起打开。',
        en: 'Try each measure **on its own**. Then switch on **all three** together.'
      },
      goal: s => ['100', '010', '001', '111'].every(x => s.seen.includes('m:' + x)),
      done: {
        de: 'Bäume bringen im Modell 1,5 °C, helle Flächen 1 °C, Dachgärten 0,5 °C. Alle zusammen: 21 statt 24 °C. Bäume wirken doppelt: Sie werfen Schatten, sodass sich der Asphalt gar nicht erst aufheizt, und sie verdunsten Wasser. Grüne Dächer kühlen vor allem die Wohnung darunter.',
        zh: '在模型里，树降低 1.5 °C，浅色表面 1 °C，屋顶绿化 0.5 °C。三种一起：从 24 °C 降到 21 °C。树有双重作用：遮阴使沥青根本晒不热，同时还蒸发水分。绿色屋顶主要使下面的房间凉快。',
        en: 'In the model trees bring 1.5 °C, light surfaces 1 °C, roof gardens 0.5 °C. All together: 21 instead of 24 °C. Trees work in two ways: they give shade, so the asphalt does not heat up in the first place, and they evaporate water. Green roofs mainly cool the flat below.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'mass', baeume: true, daecher: true, hell: true, locked: ['baeume', 'daecher', 'hell'] },
      text: {
        de: 'Warum ist das wichtig? Sinkt die Temperatur nachts nicht unter **20 °C**, spricht man von einer **Tropennacht**. Der Körper erholt sich dann schlecht. Für alte Menschen, Kranke und Babys ist das gefährlich.\n\nStädte planen darum um: Schneisen für kühle Luft aus dem Umland, Parks, Brunnen, weniger Asphalt. Man spricht von der **Schwammstadt**: Sie saugt Regen auf und lässt ihn an heißen Tagen verdunsten.',
        zh: '这为什么重要？如果夜间气温不低于 **20 °C**，就叫**热带夜**。身体很难恢复，对老人、病人和婴儿来说有危险。\n\n所以城市在重新规划：留出让郊外凉风进来的通道，建公园和喷泉，减少沥青。还有一个概念叫**海绵城市**：它吸收雨水，在炎热的日子里再蒸发出去。',
        en: 'Why does this matter? If the temperature does not fall below **20 °C** at night, it is called a **tropical night**. The body then recovers badly. For old people, the sick and babies this is dangerous.\n\nThat is why cities are being replanned: corridors for cool air from the countryside, parks, fountains, less asphalt. One idea is the **sponge city**: it soaks up rain and lets it evaporate on hot days.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Es ist 23 Uhr, die Sonne ist längst weg. Woher kommt die Wärme in der Innenstadt hauptsächlich?',
            zh: '23 点，太阳早就下山了。市中心的热主要来自哪里？',
            en: 'It is 11 p.m. and the Sun has long gone. Where does the heat in the city centre mainly come from?'
          },
          options: [
            { de: 'vom Mond', zh: '月亮', en: 'from the Moon' },
            { de: 'aus Mauern und Straßen', zh: '墙壁和街道', en: 'from walls and streets' },
            { de: 'aus dem Umland', zh: '郊外', en: 'from the countryside' }
          ],
          answer: 1,
          explain: { de: 'Sie geben ab, was sie am Tag gespeichert haben.', zh: '它们放出白天储存的热量。', en: 'They give off what they stored during the day.' }
        },
        {
          q: { de: 'Bei welchem Wetter ist die Wärmeinsel am schwächsten?', zh: '什么天气时热岛效应最弱？', en: 'In which weather is the heat island weakest?' },
          options: [
            { de: 'klar und windstill', zh: '晴朗无风', en: 'clear and calm' },
            { de: 'bei Hitze', zh: '高温时', en: 'in hot weather' },
            { de: 'stürmisch und bewölkt', zh: '多云大风', en: 'stormy and cloudy' }
          ],
          answer: 2,
          explain: {
            de: 'Wind mischt die Luft, und unter Wolken heizen sich die Steine tagsüber kaum auf.',
            zh: '风把空气混合起来，而且有云时石头白天晒不热。',
            en: 'Wind mixes the air, and under clouds the stones hardly heat up during the day.'
          }
        },
        {
          q: { de: 'Warum kühlt ein Baum mehr als ein Sonnenschirm?', zh: '为什么树比太阳伞更凉快？', en: 'Why does a tree cool more than a sunshade?' },
          options: [
            { de: 'Er verdunstet zusätzlich Wasser.', zh: '它还会蒸发水分。', en: 'It evaporates water as well.' },
            { de: 'Er ist grün.', zh: '它是绿色的。', en: 'It is green.' },
            { de: 'Er macht Wind.', zh: '它会制造风。', en: 'It makes wind.' }
          ],
          answer: 0,
          explain: { de: 'Verdunsten braucht Wärme, und die nimmt es der Luft.', zh: '蒸发需要热量，这些热量来自空气。', en: 'Evaporation needs heat and takes it from the air.' }
        }
      ]
    }
  ]
});
