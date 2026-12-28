/* GM-B02 · Bodenerosion und Terrassen / 水土流失与梯田 / Soil erosion and terraces */
Lab.lesson({
  id: 'GM-B02',
  requires: [{ src: 'sims/erosion3d.js', module: true }],
  sim: () => Sims.erosion3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'hang', decke: 'wald', neigung: 10, reset: true, hide: true, locked: ['decke', 'neigung'] },
      text: {
        de: 'Fast alles, was du isst, wächst auf einer dünnen Schicht: Der fruchtbare Boden ist oft nur etwa 30 cm dick. Darunter liegt Gestein.\n\nRegen kann diesen Boden wegspülen. Das nennt man **[[bodenerosion|Bodenerosion]]**. Am Fuß des Hangs siehst du einen Bach: Seine Farbe verrät, wie viel Erde er mitnimmt.',
        zh: '你吃的几乎所有东西都长在薄薄的一层上：肥沃的土壤常常只有约 30 cm 厚，下面就是岩石。\n\n雨水会把土冲走，这叫**[[bodenerosion]]**。坡脚有一条小溪，看它的颜色就知道带走了多少泥土。',
        en: 'Almost everything you eat grows on a thin layer: fertile soil is often only about 30 cm thick. Below it lies rock.\n\nRain can wash this soil away. This is called **[[bodenerosion]]**. At the foot of the slope you see a stream: its colour shows how much soil it carries off.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hang', decke: 'acker', neigung: 10, hide: true, locked: ['decke', 'neigung'] },
      text: {
        de: 'Derselbe Hang, derselbe Regen: einmal Wald, einmal nackter Acker. Wie viel mehr Boden verliert der Acker?',
        zh: '同一个坡，同样的雨：一次是森林，一次是裸露的耕地。耕地流失的土壤多多少？',
        en: 'The same slope, the same rain: once forest, once a bare field. How much more soil does the field lose?'
      },
      options: [
        { de: 'etwa doppelt so viel', zh: '约两倍', en: 'about twice as much' },
        { de: 'etwa zehnmal so viel', zh: '约十倍', en: 'about ten times as much' },
        { de: 'mehr als hundertmal so viel', zh: '一百多倍', en: 'more than a hundred times as much' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'hang', decke: 'wald', neigung: 10, reset: true },
      text: {
        de: 'Vergleiche bei **10 %** Gefälle Wald, Wiese und Acker. Mache den Acker dann doppelt so steil: **20 %**.',
        zh: '坡度 **10 %** 时，比较森林、草地和耕地。然后把耕地变陡一倍：**20 %**。',
        en: 'At a gradient of **10 %** compare forest, meadow and field. Then make the field twice as steep: **20 %**.'
      },
      goal: s => ['wald:10', 'wiese:10', 'acker:10', 'acker:20'].every(x => s.seen.includes('h:' + x)),
      done: {
        de: 'Wald 0,1 t, Wiese 0,5 t, nackter Acker 20 t pro Hektar und Jahr. Doppelt so steil heißt sogar dreimal so viel: 60 t. Blätter bremsen die Tropfen, Wurzeln halten die Erde fest, und im lockeren Waldboden versickert das Wasser.',
        zh: '森林 0.1 t，草地 0.5 t，裸露的耕地 20 t（每公顷每年）。坡陡一倍，流失竟是三倍：60 t。树叶减慢雨滴，根抓住泥土，水渗进松软的森林土壤。',
        en: 'Forest 0.1 t, meadow 0.5 t, bare field 20 t per hectare and year. Twice as steep even means three times as much: 60 t. Leaves slow down the drops, roots hold the soil, and in the loose forest floor the water soaks in.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'hang', decke: 'acker', neigung: 20, locked: ['decke', 'neigung'] },
      text: {
        de: '60 t klingen viel, sind aber nur eine Schicht von **4 mm** im Jahr. Man bemerkt sie kaum. Nach 75 Jahren ist trotzdem der ganze Boden weg.\n\nUnd wie schnell entsteht neuer? Verwitterung und Regenwürmer schaffen ungefähr 1 mm in zehn Jahren. Boden ist deshalb fast so wie Kohle: Wer ihn verbraucht, bekommt ihn in seinem Leben nicht zurück.',
        zh: '60 t 听起来很多，其实只是每年 **4 mm** 的一层，几乎看不出来。可是 75 年后，土就全没了。\n\n新的土壤形成得多快？岩石风化和蚯蚓大约十年才能造出 1 mm。所以土壤有点像煤：用掉了，一辈子也等不回来。',
        en: '60 t sounds a lot, but it is only a layer of **4 mm** a year. You hardly notice it. Yet after 75 years all the soil is gone.\n\nAnd how quickly does new soil form? Weathering and earthworms manage roughly 1 mm in ten years. So soil is almost like coal: whoever uses it up will not get it back in their lifetime.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schutz', art: 'ab', hide: true, locked: ['art'] },
      text: { de: 'Ein Bauer muss den steilen Hang nutzen. Was hilft am meisten?', zh: '农民必须使用这个陡坡。哪种办法最有效？', en: 'A farmer has to use the steep slope. What helps most?' },
      options: [
        { de: 'Terrassen wie Treppenstufen bauen', zh: '修成台阶一样的梯田', en: 'building terraces like steps' },
        { de: 'Furchen den Hang hinunter pflügen', zh: '顺着坡往下犁沟', en: 'ploughing furrows down the slope' },
        { de: 'quer zum Hang pflügen', zh: '横着坡犁沟', en: 'ploughing across the slope' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'schutz', art: 'ab', reset: true },
      text: {
        de: 'Probiere **alle vier** Arten aus und lies ab, wie lange der Boden reicht.',
        zh: '试试**四种**方法，看看土壤能维持多久。',
        en: 'Try **all four** ways and read off how long the soil will last.'
      },
      goal: s => ['ab', 'quer', 'hecken', 'terrassen'].every(a => s.seen.includes('m:' + a)),
      done: {
        de: 'Hangabwärts: 75 Jahre. Quer: 150. Mit Hecken: 300. Mit **[[terrasse|Terrassen]]**: 900 Jahre. Auf jeder ebenen Stufe bleibt das Wasser stehen und versickert, statt schneller zu werden. Terrassen machen aber viel Arbeit: Jede Mauer muss gebaut und gepflegt werden.',
        zh: '顺坡：75 年。横坡：150 年。加树篱：300 年。**[[terrasse]]**：900 年。每一级平台上，水会停下来渗进土里，而不是越流越快。不过梯田很费力：每道石墙都要修建和维护。',
        en: 'Downhill: 75 years. Across: 150. With hedges: 300. With **[[terrasse]]s**: 900 years. On each level step the water stands and soaks in instead of getting faster. But terraces are a lot of work: every wall has to be built and looked after.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'schutz', art: 'terrassen', locked: ['art'] },
      text: {
        de: 'Schon die Inka in den Anden, Bauern in China und auf den Philippinen haben ganze Berge in Treppen verwandelt. Manche Reisterrassen werden seit vielen Jahrhunderten bestellt.\n\nIn Deutschland findest du Terrassen an steilen Weinbergen. Auf flacheren Feldern hilft etwas anderes: den Boden **nie nackt** lassen. Im Winter sät man Senf oder Klee, die ihn bedecken.',
        zh: '安第斯山的印加人、中国和菲律宾的农民，早就把整座山变成了阶梯。有些水稻梯田已经耕种了许多个世纪。\n\n在德国，陡峭的葡萄园里能看到梯田。较平的田里用另一种办法：**永远不让土地裸露**。冬天种上芥菜或三叶草，把地面盖住。',
        en: 'The Inca in the Andes and farmers in China and the Philippines turned whole mountains into staircases long ago. Some rice terraces have been farmed for many centuries.\n\nIn Germany you find terraces in steep vineyards. On flatter fields something else helps: **never leave the soil bare**. In winter mustard or clover is sown to cover it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Nach einem Gewitter ist ein Bach hellbraun, ein anderer klar. Wo wird im Einzugsgebiet wahrscheinlich geackert?',
            zh: '雷雨后，一条小溪变成浅棕色，另一条很清。哪条溪的上游可能有耕地？',
            en: 'After a thunderstorm one stream is light brown, another is clear. Which one probably has ploughed fields upstream?'
          },
          options: [
            { de: 'beim klaren', zh: '清的那条', en: 'the clear one' },
            { de: 'beim braunen', zh: '棕色的那条', en: 'the brown one' },
            { de: 'bei keinem', zh: '都没有', en: 'neither' }
          ],
          answer: 1,
          explain: { de: 'Die braune Farbe ist Ackerboden.', zh: '棕色就是耕地的泥土。', en: 'The brown colour is soil from fields.' }
        },
        {
          q: {
            de: 'Ein Feld verliert 30 t pro Hektar und Jahr, das sind 2 mm. Wie lange reichen 30 cm Boden?',
            zh: '一块地每公顷每年流失 30 t，也就是 2 mm。30 cm 的土能维持多久？',
            en: 'A field loses 30 t per hectare and year, which is 2 mm. How long will 30 cm of soil last?'
          },
          options: [{ de: '15 Jahre', zh: '15 年', en: '15 years' }, { de: '60 Jahre', zh: '60 年', en: '60 years' }, { de: '150 Jahre', zh: '150 年', en: '150 years' }],
          answer: 2,
          explain: { de: '300 mm : 2 mm = 150.', zh: '300 mm : 2 mm = 150。', en: '300 mm : 2 mm = 150.' }
        },
        {
          q: { de: 'Warum bremst eine Terrasse die Erosion?', zh: '梯田为什么能减少水土流失？', en: 'Why does a terrace slow down erosion?' },
          options: [
            { de: 'Auf der ebenen Stufe fließt das Wasser kaum.', zh: '平台上的水几乎不流动。', en: 'On the level step the water hardly flows.' },
            { de: 'Dort regnet es weniger.', zh: '那里下雨少。', en: 'It rains less there.' },
            { de: 'Der Boden wird dort zu Stein.', zh: '那里的土变成了石头。', en: 'The soil turns to stone there.' }
          ],
          answer: 0,
          explain: { de: 'Langsames Wasser trägt kaum Erde fort.', zh: '流得慢的水带不走多少泥土。', en: 'Slow water carries away hardly any soil.' }
        }
      ]
    }
  ]
});
