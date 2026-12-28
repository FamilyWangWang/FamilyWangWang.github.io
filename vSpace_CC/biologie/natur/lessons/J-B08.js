/* J-B08 · Der Wald: ein Haus mit vier Stockwerken / 森林：一座四层的房子 / The forest: a house with four storeys */
Lab.lesson({
  id: 'J-B08',
  requires: [{ src: 'sims/wald3d.js', module: true }],
  sim: () => Sims.wald3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stock', stock: 'b', reset: true, locked: ['stock'] },
      text: {
        de: 'Ein Wald ist gebaut wie ein Haus. Ganz oben ist die **Baumschicht**, darunter kommen **Strauchschicht**, **Krautschicht** und am Boden die **Moosschicht**. In jedem Stockwerk wohnen andere Pflanzen und Tiere.\n\nWas die Bewohner am meisten unterscheidet, ist das **Licht**.',
        zh: '森林的结构像一座房子。最上面是**乔木层**，下面依次是**灌木层**、**草本层**，贴着地面的是**苔藓层**。每一层住着不同的植物和动物。\n\n各层住户最大的区别在于**光**。',
        en: 'A forest is built like a house. At the very top is the **tree layer**, below come the **shrub layer**, the **herb layer** and, on the ground, the **moss layer**. Different plants and animals live on each storey.\n\nWhat distinguishes the residents most is the **light**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'stock', stock: 'b', reset: true },
      text: {
        de: 'Steig vom Dach bis zum Boden hinab. Wie viel Licht kommt in jedem Stockwerk an?',
        zh: '从屋顶一直下到地面。每一层得到多少光？',
        en: 'Climb down from the roof to the ground. How much light reaches each storey?'
      },
      goal: s => ['b', 's', 'k', 'm'].every(x => s.seen.includes('k:' + x)),
      done: {
        de: 'Das Blätterdach fängt fast alles ab. Am Boden kommt im Sommer nur ein Fünfzigstel des Lichts an. Moose und Farne kommen mit so wenig aus. Eine Sonnenblume würde dort verhungern.',
        zh: '树冠几乎把光全截住了。夏天照到地面的光只有五十分之一。苔藓和蕨类靠这么一点光也能活，向日葵在那里却会“饿死”。',
        en: 'The canopy catches almost everything. In summer only one fiftieth of the light reaches the ground. Mosses and ferns manage with so little. A sunflower would starve there.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'jahr', baum: 'b', monat: 2, hide: true, locked: ['baum', 'monat'] },
      text: {
        de: '**Buschwindröschen** sind kleine Blumen am Boden des Buchenwaldes. Sie brauchen viel Licht und etwas Wärme. Wann blühen sie?',
        zh: '**银莲花**是山毛榉林地上的小花，需要较多的光和一点温暖。它们什么时候开花？',
        en: '**Wood anemones** are small flowers on the floor of the beech forest. They need a lot of light and a little warmth. When do they flower?'
      },
      options: [
        { de: 'im Hochsommer, wenn die Sonne am höchsten steht', zh: '盛夏，太阳最高的时候', en: 'in high summer, when the sun is highest' },
        { de: 'im Frühling, bevor die Bäume Blätter haben', zh: '春天，树还没长叶子之前', en: 'in spring, before the trees have leaves' },
        { de: 'im Dezember, wenn die Bäume kahl sind', zh: '十二月，树叶落光的时候', en: 'in December, when the trees are bare' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'jahr', baum: 'b', monat: 2, reset: true, locked: ['baum'] },
      text: {
        de: 'Geh durch das ganze Jahr im Buchenwald. Wann ist der Boden **weiß von Blüten**?',
        zh: '在山毛榉林里走过一整年。什么时候地面**开满白花**？',
        en: 'Go through the whole year in the beech forest. When is the ground **white with flowers**?'
      },
      goal: s => [0, 1, 2, 3, 4, 5].every(m => s.seen.includes('j:b:' + m)),
      done: {
        de: 'Im April ist es schon mild, und die Bäume sind noch fast kahl: Die Hälfte des Lichts kommt unten an. In wenigen Wochen müssen die Blumen wachsen, blühen und Vorräte in die Wurzeln packen. Im Juni ist das Dach zu, und sie ziehen sich in die Erde zurück.',
        zh: '四月天气已经暖和，树还几乎光秃秃的：一半的光能照到地面。花儿必须在几周内长大、开花，并把养分存进根里。到六月，“屋顶”合上了，它们就缩回土里。',
        en: 'In April it is already mild, and the trees are still almost bare: half the light reaches the ground. Within a few weeks the flowers must grow, bloom and pack supplies into their roots. In June the roof is closed, and they withdraw into the soil.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'jahr', baum: 'f', monat: 1, hide: true, locked: ['baum', 'monat'] },
      text: {
        de: '**Fichten** behalten ihre Nadeln das ganze Jahr. Wie sieht der Boden eines dichten Fichtenwaldes im April aus?',
        zh: '**云杉**的针叶全年都不落。四月，茂密云杉林的地面是什么样子？',
        en: '**Spruces** keep their needles all year round. What does the ground of a dense spruce forest look like in April?'
      },
      options: [
        { de: 'dunkel, fast ohne Blumen', zh: '昏暗，几乎没有花', en: 'dark, almost without flowers' },
        { de: 'genauso weiß von Blüten wie im Buchenwald', zh: '和山毛榉林一样开满白花', en: 'just as white with flowers as in the beech forest' },
        { de: 'mit noch mehr Blumen, weil es dort wärmer ist', zh: '花更多，因为那里更暖和', en: 'with even more flowers, because it is warmer there' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'jahr', baum: 'b', monat: 0, reset: true },
      text: {
        de: 'Vergleiche **April** im Buchenwald und im Fichtenwald. Prüfe die Fichten auch im **Dezember**.',
        zh: '比较**四月**的山毛榉林和云杉林。再看看**十二月**的云杉林。',
        en: 'Compare **April** in the beech forest and in the spruce forest. Check the spruces in **December** as well.'
      },
      goal: s => ['j:b:1', 'j:f:1', 'j:f:5'].every(x => s.seen.includes(x)),
      done: {
        de: 'Unter den Fichten sind es das ganze Jahr nur etwa 5 %. Dazu kommen saure Nadeln, die langsam verrotten. Darum leben in einem Wald mit vielen Baumarten und Lichtungen viel mehr Pflanzen und Tiere als in einer dichten Fichtenpflanzung.',
        zh: '云杉下面全年只有大约 5 % 的光，再加上腐烂很慢的酸性针叶。所以树种多、有空地的森林，动植物比茂密的云杉人工林多得多。',
        en: 'Under the spruces it is only about 5 % all year. In addition there are acidic needles that rot slowly. That is why far more plants and animals live in a forest with many tree species and clearings than in a dense spruce plantation.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stock', stock: 'm', locked: ['stock'] },
      text: {
        de: 'Das wichtigste Stockwerk ist der **Keller**: der Boden. In einer Handvoll Walderde leben mehr Lebewesen, als es Menschen gibt, die meisten davon Bakterien.\n\nAsseln, Würmer und Pilze zerlegen das Laub vom letzten Herbst. So werden aus alten Blättern neue Nährstoffe für die Bäume.',
        zh: '最重要的一层是**地下室**：土壤。一把森林泥土里的生物比全世界的人还多，其中大多数是细菌。\n\n鼠妇、蚯蚓和真菌分解去年秋天的落叶。旧叶子就这样变成了树木的新养分。',
        en: 'The most important storey is the **cellar**: the soil. More living things live in a handful of forest soil than there are people, most of them bacteria.\n\nWoodlice, worms and fungi take apart the leaves of last autumn. So old leaves become new nutrients for the trees.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum wachsen unter dichten Buchen im Sommer kaum Kräuter?',
            zh: '夏天，茂密的山毛榉下为什么几乎不长草？',
            en: 'Why do hardly any herbs grow under dense beeches in summer?'
          },
          options: [
            { de: 'Es ist ihnen zu warm.', zh: '对它们来说太热。', en: 'It is too warm for them.' },
            { de: 'Die Rehe fressen alles.', zh: '全被狍子吃光了。', en: 'The deer eat everything.' },
            { de: 'Es kommt zu wenig Licht an.', zh: '照到的光太少。', en: 'Too little light arrives.' }
          ],
          answer: 2,
          explain: { de: 'Ohne Licht können Pflanzen keinen Zucker herstellen.', zh: '没有光，植物就不能制造糖。', en: 'Without light plants cannot make sugar.' }
        },
        {
          q: { de: 'Ein alter Baum stürzt um. Was geschieht in der Lücke?', zh: '一棵老树倒下了。空出来的地方会怎样？', en: 'An old tree falls. What happens in the gap?' },
          options: [
            { de: 'Junge Bäume und Kräuter wachsen schnell.', zh: '小树和草很快长起来。', en: 'Young trees and herbs grow quickly.' },
            { de: 'Dort wächst nie wieder etwas.', zh: '那里再也不会长东西。', en: 'Nothing will ever grow there again.' },
            { de: 'Die Moose übernehmen alles, weil es dunkler wird.', zh: '变暗了，全被苔藓占领。', en: 'The mosses take over everything because it gets darker.' }
          ],
          answer: 0,
          explain: { de: 'Plötzlich kommt viel Licht an den Boden.', zh: '突然有很多光照到地面。', en: 'Suddenly a lot of light reaches the ground.' }
        },
        {
          q: { de: 'Was wird aus dem Laub, das im Herbst fällt?', zh: '秋天落下的叶子后来怎样了？', en: 'What becomes of the leaves that fall in autumn?' },
          options: [
            { de: 'Es bleibt für immer liegen.', zh: '永远躺在那里。', en: 'They lie there for ever.' },
            {
              de: 'Bodentiere, Pilze und Bakterien machen daraus Nährstoffe.',
              zh: '土壤动物、真菌和细菌把它变成养分。',
              en: 'Soil animals, fungi and bacteria turn them into nutrients.'
            },
            { de: 'Der Regen löst es in einer Woche auf.', zh: '雨水一周内把它溶解。', en: 'Rain dissolves them in a week.' }
          ],
          answer: 1,
          explain: { de: 'Das dauert bei Buchenlaub etwa zwei bis drei Jahre.', zh: '山毛榉的叶子大约需要两到三年。', en: 'With beech leaves this takes about two to three years.' }
        }
      ]
    }
  ]
});
