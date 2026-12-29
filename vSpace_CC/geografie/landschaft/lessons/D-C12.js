/* D-C12 · Böden: Was unter dem Gras geschieht / 土壤：草地下面发生了什么 / Soils: what happens under the grass */
Lab.lesson({
  id: 'D-C12',
  requires: [{ src: 'sims/boden3d.js', module: true }],
  sim: () => Sims.boden3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'alter', j: 0, reset: true, locked: ['j'] },
      text: {
        de: 'Fast alles, was du isst, wächst auf ein paar Dezimetern Boden. Doch Boden ist nicht einfach Erde. Er entsteht aus **Gestein, Wasser, Luft und Lebewesen**.\n\nWir beginnen mit nacktem Fels.',
        zh: '你吃的东西几乎都长在几十厘米厚的土壤上。但土壤不只是“泥巴”，它由**岩石、水、空气和生物**共同形成。\n\n我们从裸露的岩石开始。',
        en: 'Almost everything you eat grows on a few decimetres of soil. But soil is not simply dirt. It forms from **rock, water, air and living things**.\n\nWe begin with bare rock.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'alter', j: 0, hide: true, locked: ['j'] },
      text: {
        de: 'Wie lange dauert es bei uns ungefähr, bis aus nacktem Fels 80 cm Boden geworden sind?',
        zh: '在德国的气候里，裸岩变成 80 cm 厚的土壤大约要多久？',
        en: 'In our climate, about how long does it take until bare rock has become 80 cm of soil?'
      },
      options: [
        { de: '100 Jahre', zh: '100 年', en: '100 years' },
        { de: '1000 Jahre', zh: '1000 年', en: '1000 years' },
        { de: '10 000 Jahre', zh: '10 000 年', en: '10,000 years' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'alter', j: 0, reset: true },
      text: { de: 'Lass **10 000 Jahre** vergehen, Schritt für Schritt.', zh: '一步一步，让 **10 000 年**过去。', en: 'Let **10,000 years** pass, step by step.' },
      goal: s => ['j:100', 'j:1000', 'j:10000'].every(x => s.seen.includes(x)),
      done: {
        de: 'Frost sprengt den Fels, Wasser und Säuren von Pflanzen lösen ihn an, abgestorbene Pflanzen werden zu **Humus**. In einem Menschenleben kommen höchstens ein bis zwei Zentimeter dazu. Ein einziger Starkregen kann sie wegspülen.',
        zh: '霜冻劈开岩石，水和植物的酸把它溶蚀，枯死的植物变成**腐殖质**。人的一生里最多增加一两厘米，一场暴雨就能把它冲走。',
        en: 'Frost splits the rock, water and acids from plants dissolve it, dead plants become **humus**. In a human lifetime one or two centimetres are added at most. A single heavy rain can wash them away.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'profil', art: 'latosol', hide: true, locked: ['art'] },
      text: {
        de: 'Im tropischen Regenwald wachsen riesige Bäume. Wie fruchtbar ist der Boden darunter meist?',
        zh: '热带雨林里长着参天大树。下面的土壤通常有多肥沃？',
        en: 'Giant trees grow in the tropical rainforest. How fertile is the soil below them mostly?'
      },
      options: [
        { de: 'arm an Nährstoffen', zh: '养分贫乏', en: 'poor in nutrients' },
        { de: 'der fruchtbarste der Welt', zh: '世界上最肥沃', en: 'the most fertile in the world' },
        { de: 'genauso wie bei uns', zh: '和德国的一样', en: 'the same as here' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'profil', art: 'latosol', reset: true },
      text: {
        de: 'Vergleiche die **drei Böden**: Steppe, Nadelwald, Regenwald.',
        zh: '比较**三种土壤**：草原、针叶林、雨林。',
        en: 'Compare the **three soils**: steppe, conifer forest, rainforest.'
      },
      goal: s => ['p:schwarz', 'p:podsol', 'p:latosol'].every(x => s.seen.includes(x)),
      done: {
        de: 'In der Steppe häuft sich Humus an, weil Kälte und Trockenheit das Zersetzen bremsen. In den Tropen wird alles in Wochen zersetzt, und der Regen wäscht den Rest aus. Die Nährstoffe stecken dort im Wald selbst, nicht im Boden. Nach dem Abholzen ist er schnell erschöpft.',
        zh: '草原上寒冷和干旱减慢分解，腐殖质越积越多。热带的枯叶几周就分解完，雨水又把剩下的冲走。那里的养分在森林本身，而不在土壤里。砍掉森林，土地很快就贫瘠了。',
        en: 'In the steppe humus piles up because cold and drought slow down decay. In the tropics everything decays in weeks, and the rain washes out the rest. There the nutrients are in the forest itself, not in the soil. After clearing it is soon exhausted.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'regen', korn: 'sand', hide: true, locked: ['korn'] },
      text: {
        de: 'Auf Sand, Lehm und Ton fallen 30 mm Regen in einer Stunde. Wo fließt am meisten oberflächlich ab?',
        zh: '沙土、壤土和黏土上一小时下 30 mm 雨。哪里的地表径流最多？',
        en: '30 mm of rain falls on sand, loam and clay in one hour. Where does most of it run off at the surface?'
      },
      options: [{ de: 'auf Sand', zh: '沙土', en: 'on sand' }, { de: 'auf Ton', zh: '黏土', en: 'on clay' }, { de: 'auf Lehm', zh: '壤土', en: 'on loam' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'regen', korn: 'sand', reset: true },
      text: {
        de: 'Teste alle **drei Bodenarten**. Welche speichert am meisten Wasser für Pflanzen?',
        zh: '测试**三种土质**。哪种给植物储存的水最多？',
        en: 'Test all **three textures**. Which stores most water for plants?'
      },
      goal: s => ['r:sand', 'r:lehm', 'r:ton'].every(x => s.seen.includes(x)),
      done: {
        de: 'Der Lehm gewinnt. Durch Sand läuft das Wasser einfach hindurch. Ton hat so feine Poren, dass er es kaum aufnimmt und vieles davon festhält. Im Lehm sind große, mittlere und feine Poren gemischt.',
        zh: '壤土获胜。水直接穿过沙土。黏土的孔隙太细，水很难进去，进去的又大多被紧紧抓住。壤土里大、中、小孔隙都有。',
        en: 'Loam wins. Water simply runs through sand. Clay has such fine pores that it hardly takes water in and holds much of it fast. In loam large, medium and fine pores are mixed.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Unter der Nadelstreu liegt eine aschgraue Schicht, darunter eine rostrote. Wie ist das entstanden?',
            zh: '针叶层下面是灰白层，再下面是锈红层。怎么形成的？',
            en: 'Below the needle litter lies an ash-grey layer, below that a rust-red one. How did this come about?'
          },
          options: [
            { de: 'Ein Waldbrand hat Asche hinterlassen.', zh: '森林火灾留下了灰烬。', en: 'A forest fire left ash.' },
            { de: 'Saures Sickerwasser hat Eisen von oben nach unten gespült.', zh: '酸性下渗水把铁从上面带到了下面。', en: 'Acid seeping water washed iron from the top downwards.' },
            { de: 'Der Wind hat Sand darübergeweht.', zh: '风把沙吹到了上面。', en: 'The wind blew sand over it.' }
          ],
          answer: 1,
          explain: { de: 'Oben fehlt der Rost, unten sammelt er sich: ein Podsol.', zh: '上层缺铁锈，下层积聚：这就是灰化土。', en: 'At the top the rust is missing, below it collects: a podzol.' }
        },
        {
          q: { de: 'Warum ist der Boden der Steppe so dunkel?', zh: '草原土壤为什么这么黑？', en: 'Why is the soil of the steppe so dark?' },
          options: [
            { de: 'Er enthält bis tief hinunter viel Humus.', zh: '腐殖质含量高，而且一直延伸到深处。', en: 'It contains much humus down to a great depth.' },
            { de: 'Er enthält viel Kohle.', zh: '它含有很多煤。', en: 'It contains much coal.' },
            { de: 'Er ist immer nass.', zh: '它总是湿的。', en: 'It is always wet.' }
          ],
          answer: 0,
          explain: { de: 'Graswurzeln sterben jedes Jahr ab und werden zu Humus.', zh: '草根每年枯死，变成腐殖质。', en: 'Grass roots die every year and become humus.' }
        },
        {
          q: {
            de: 'Ein Gärtner hat sehr sandigen Boden, der sofort austrocknet. Was hilft?',
            zh: '园丁的土沙性很重，马上就干。什么有用？',
            en: 'A gardener has very sandy soil that dries out at once. What helps?'
          },
          options: [
            { de: 'noch mehr Sand', zh: '再加沙', en: 'still more sand' },
            { de: 'Kieselsteine', zh: '加鹅卵石', en: 'pebbles' },
            { de: 'Kompost einarbeiten', zh: '拌入堆肥', en: 'working in compost' }
          ],
          answer: 2,
          explain: { de: 'Humus hält Wasser und Nährstoffe wie ein Schwamm.', zh: '腐殖质像海绵一样保存水分和养分。', en: 'Humus holds water and nutrients like a sponge.' }
        }
      ]
    }
  ]
});
