/* J-B01 · Von der Blüte zur Kirsche / 从花到樱桃 / From flower to cherry */
Lab.lesson({
  id: 'J-B01',
  requires: [{ src: 'sims/bluete3d.js', module: true }],
  sim: () => Sims.bluete3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', was: 'krone', reset: true, locked: ['was'] },
      text: {
        de: 'Im April steht der Kirschbaum voller [[bluete|Blüten]], im Sommer hängen Kirschen daran. Wie wird aus dem einen das andere?\n\nHier ist eine Kirschblüte aufgeschnitten und stark vergrößert. Zuerst fallen die weißen **Kronblätter** auf. Sie locken Bienen an.',
        zh: '四月，樱桃树开满了[[bluete]]；到了夏天，树上挂着樱桃。花是怎样变成樱桃的？\n\n这里是一朵切开并放大的樱桃花。最先看到的是白色的**花瓣**，它们吸引蜜蜂。',
        en: 'In April the cherry tree is full of [[bluete|flowers]], and in summer cherries hang on it. How does one become the other?\n\nHere a cherry blossom has been cut open and strongly enlarged. The first thing you notice is the white **petals**. They attract bees.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', was: 'krone', reset: true, locked: [] },
      text: { de: 'Sieh dir alle vier Teile der Blüte an.', zh: '看一看花的全部四个部分。', en: 'Look at all four parts of the flower.' },
      goal: s => ['kelch', 'krone', 'staub', 'stempel'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Von außen nach innen: Kelchblätter, Kronblätter, Staubblätter und in der Mitte der [[stempel]]. Unten im Stempel liegt der [[fruchtknoten]].',
        zh: '从外到里：萼片、花瓣、雄蕊，正中间是[[stempel]]。雌蕊的下部是[[fruchtknoten]]。',
        en: 'From outside to inside: sepals, petals, stamens and in the middle the [[stempel]]. At the bottom of the pistil lies the [[fruchtknoten]].'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', was: 'stempel', hide: true, locked: ['was'] },
      text: {
        de: 'Aus welchem Teil der Blüte entsteht die Kirsche, die du isst?',
        zh: '你吃的樱桃是由花的哪一部分长成的？',
        en: 'From which part of the flower does the cherry you eat develop?'
      },
      options: [
        { de: 'aus den Kronblättern', zh: '花瓣', en: 'from the petals' },
        { de: 'aus dem Pollen', zh: '花粉', en: 'from the pollen' },
        { de: 'aus dem Fruchtknoten', zh: '子房', en: 'from the ovary' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'weg', pollen: 'kirsche', p: 0, reset: true, locked: ['pollen'] },
      text: {
        de: 'Eine Biene hat [[pollen]] von einem anderen Kirschbaum auf die Narbe gebracht. Schiebe die Zeit bis 100 % und beobachte.',
        zh: '一只蜜蜂把另一棵樱桃树的[[pollen]]带到了柱头上。把时间推到 100 %，观察变化。',
        en: 'A bee has brought [[pollen]] from another cherry tree to the stigma. Move the time to 100 % and watch.'
      },
      goal: s => s.seen.includes('w:kirsche'),
      done: {
        de: 'Das Pollenkorn lässt einen Schlauch bis zur Samenanlage wachsen. Dort verschmelzen Spermienzelle und Eizelle: die [[befruchtung]]. Dann wächst der Fruchtknoten zur Kirsche heran, und im Kern liegt der Samen.',
        zh: '花粉粒长出一根管子，一直伸到胚珠。精细胞和卵细胞在那里融合，这就是[[befruchtung]]。然后子房长成樱桃，种子在果核里。',
        en: 'The pollen grain grows a tube down to the ovule. There the sperm cell and the egg cell fuse: this is [[befruchtung]]. Then the ovary grows into the cherry, and the seed lies in the stone.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weg', pollen: 'apfel', p: 0, hide: true, reset: true, locked: ['pollen', 'p'] },
      text: {
        de: 'Dieselbe Biene war vorher auf einem Apfelbaum. Auf der Narbe landet nur Pollen vom Apfel. Was wird aus der Kirschblüte?',
        zh: '同一只蜜蜂之前去过苹果树，柱头上只落了苹果的花粉。这朵樱桃花会怎样？',
        en: 'The same bee was on an apple tree before. Only apple pollen lands on the stigma. What becomes of the cherry blossom?'
      },
      options: [
        { de: 'Sie verwelkt, und es entsteht keine Frucht.', zh: '它枯萎，不结果。', en: 'It withers, and no fruit is formed.' },
        { de: 'Es entsteht ein kleiner Apfel.', zh: '长出一个小苹果。', en: 'A small apple is formed.' },
        { de: 'Es entsteht eine Kirsche mit Apfelgeschmack.', zh: '长出苹果味的樱桃。', en: 'A cherry with an apple taste is formed.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'weg', pollen: 'apfel', p: 0, reset: true, locked: [] },
      text: {
        de: 'Prüfe zwei Fälle bis zum Ende: Pollen vom Apfelbaum und gar kein Pollen.',
        zh: '把两种情况都看到最后：苹果树的花粉，以及完全没有花粉。',
        en: 'Check two cases to the end: pollen from an apple tree and no pollen at all.'
      },
      goal: s => s.seen.includes('w:apfel') && s.seen.includes('w:kein'),
      done: {
        de: 'In beiden Fällen gibt es keine Kirsche. Die [[bestaeubung]] allein reicht nicht: Der Pollen muss auch zur Pflanze passen.',
        zh: '两种情况都没有樱桃。光有[[bestaeubung]]还不够，花粉必须与植物匹配。',
        en: 'In both cases there is no cherry. [[bestaeubung|Pollination]] alone is not enough: the pollen must also match the plant.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist der Unterschied zwischen Bestäubung und Befruchtung?', zh: '传粉和受精有什么区别？', en: 'What is the difference between pollination and fertilisation?' },
          options: [
            { de: 'Es gibt keinen, beide Wörter bedeuten dasselbe.', zh: '没有区别，两个词意思一样。', en: 'There is none, both words mean the same.' },
            {
              de: 'Bestäubung: Pollen kommt auf die Narbe. Befruchtung: Spermienzelle und Eizelle verschmelzen.',
              zh: '传粉：花粉落到柱头上。受精：精细胞和卵细胞融合。',
              en: 'Pollination: pollen gets onto the stigma. Fertilisation: sperm cell and egg cell fuse.'
            },
            { de: 'Bestäubung machen Bienen, Befruchtung macht der Wind.', zh: '传粉靠蜜蜂，受精靠风。', en: 'Bees do the pollination, the wind does the fertilisation.' }
          ],
          answer: 1,
          explain: {
            de: 'Zwischen beidem liegt das Wachsen des Pollenschlauchs, bei der Kirsche einige Tage.',
            zh: '两者之间是花粉管的生长，樱桃需要几天。',
            en: 'Between the two the pollen tube has to grow, which takes a few days in the cherry.'
          }
        },
        {
          q: {
            de: 'Woran erkennst du an einer reifen Kirsche, dass sie aus einer Blüte entstanden ist?',
            zh: '从成熟的樱桃上，怎样看出它是由花长成的？',
            en: 'How can you tell from a ripe cherry that it came from a flower?'
          },
          options: [
            { de: 'Sie hängt am Stiel der Blüte und enthält einen Samen.', zh: '它挂在花的柄上，里面有种子。', en: 'It hangs on the stalk of the flower and contains a seed.' },
            { de: 'Sie ist rot wie eine Blüte.', zh: '它像花一样是红色的。', en: 'It is red like a flower.' },
            { de: 'Sie riecht nach Honig.', zh: '它闻起来有蜂蜜味。', en: 'It smells of honey.' }
          ],
          answer: 0,
          explain: {
            de: 'Der Blütenstiel wird zum Kirschenstiel, die Samenanlage zum Samen im Kern.',
            zh: '花柄变成樱桃柄，胚珠变成核里的种子。',
            en: 'The flower stalk becomes the cherry stalk, the ovule becomes the seed in the stone.'
          }
        },
        {
          q: {
            de: 'Während der Kirschblüte regnet es zwei Wochen, und es ist kalt. Die Bienen bleiben im Stock. Welche Folge ist am wahrscheinlichsten?',
            zh: '樱桃开花时，连下两周雨，天气又冷，蜜蜂都待在蜂巢里。最可能的结果是什么？',
            en: 'During the cherry blossom it rains for two weeks and it is cold. The bees stay in the hive. Which result is most likely?'
          },
          options: [
            { de: 'Es gibt mehr Kirschen, weil der Regen den Baum gießt.', zh: '樱桃更多，因为雨水浇灌了树。', en: 'There are more cherries because the rain waters the tree.' },
            { de: 'Es ändert sich nichts.', zh: '没有任何变化。', en: 'Nothing changes.' },
            { de: 'Es gibt nur wenige Kirschen.', zh: '樱桃很少。', en: 'There are only few cherries.' }
          ],
          answer: 2,
          explain: {
            de: 'Der klebrige Kirschpollen fliegt kaum mit dem Wind. Ohne Insekten bleiben die meisten Narben leer.',
            zh: '樱桃的花粉有黏性，几乎不能随风飘。没有昆虫，大多数柱头上就没有花粉。',
            en: 'The sticky cherry pollen hardly flies with the wind. Without insects most stigmas stay empty.'
          }
        }
      ]
    }
  ]
});
