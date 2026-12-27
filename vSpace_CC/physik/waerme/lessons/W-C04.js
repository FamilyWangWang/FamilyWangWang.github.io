/* W-C04 · Wärmestrahlung / 热辐射 / Thermal radiation */
Lab.lesson({
  id: 'W-C04',
  requires: ['sims/transfer.js', { src: 'sims/transfer3d.js', module: true }],
  sim: () => Sims.transfer3d({ mode: 'rad', d: 0.2, start: 'cold' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'rad', d: 0.2, start: 'cold', reset: true, records: [], locked: ['mode', 'run', 'reset', 'd', 'start', 'record'] },
      text: {
        de: 'Die Sonne erwärmt die Erde, obwohl dazwischen 150 Millionen km fast leerer Raum liegen – ohne Stoff gibt es weder Leitung noch Strömung. Die Energie kommt als Strahlung – sichtbares Licht und unsichtbare Infrarotstrahlung –, die auch durch das Vakuum geht. Strahlung, die einen Körper beim Auftreffen erwärmt, nennt man [[waermestrahlung]]; die Infrarotlampe im Versuch sendet vor allem Infrarot.\n\nEine Infrarotlampe bestrahlt drei gleiche Dosen mit je 200 ml Wasser: eine **schwarze**, eine **weiße** und eine **blanke, glänzende**. In jeder steckt ein Thermometer.',
        zh: '太阳隔着 1.5 亿千米几乎空无一物的空间给地球加热——没有物质，既不能传导也不能对流。能量以辐射的形式传来——包括可见光和看不见的红外线——它在真空中也能传播。照到物体上使物体变热的辐射叫做[[waermestrahlung]]；实验中的红外灯主要发出红外线。\n\n一盏红外灯照射三个相同的罐子，每个装 200 ml 水：一个**黑色**，一个**白色**，一个**光亮的银色**。每个罐子里都插着温度计。',
        en: 'The Sun warms the Earth although 150 million km of almost empty space lie in between – without matter there is neither conduction nor convection. The energy arrives as radiation – visible light and invisible infrared – which also passes through a vacuum. Radiation that warms a body when it is absorbed is called [[waermestrahlung]]; the infrared lamp in the experiment gives off mainly infrared.\n\nAn infrared lamp shines on three identical cans with 200 ml of water each: a **black** one, a **white** one and a **shiny, silver** one. A thermometer sits in each.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Welche Dose wird am schnellsten warm?',
        zh: '哪个罐子升温最快？',
        en: 'Which can warms up fastest?'
      },
      options: [
        { de: 'Die schwarze', zh: '黑色的', en: 'The black one' },
        { de: 'Die blanke', zh: '光亮的', en: 'The shiny one' },
        { de: 'Alle gleich schnell', zh: '一样快', en: 'All equally fast' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'd', 'start'] },
      text: {
        de: 'Schalte die Lampe ein und lass sie **15 Minuten** leuchten (Zeitraffer). Trage dann die Temperaturen ein.',
        zh: '打开灯，照射 **15 分钟**（快进）。然后记录温度。',
        en: 'Switch on the lamp and let it shine for **15 minutes** (time-lapse). Then record the temperatures.'
      },
      goal: s => s.records.some(r => r.mode === 'rad' && r.start === 'cold' && r.d === 0.2 && r.t >= 900),
      done: {
        de: 'Nach 15 Minuten: schwarz **34,6 °C**, weiß **25,4 °C**, blank **21,5 °C**. Die schwarze Dose **absorbiert** (verschluckt) fast die ganze Strahlung, die blanke **reflektiert** fast alles.',
        zh: '15 分钟后：黑色 **34.6 °C**，白色 **25.4 °C**，光亮 **21.5 °C**。黑色罐子几乎**吸收**了全部辐射，光亮的罐子几乎把辐射全部**反射**了。',
        en: 'After 15 minutes: black **34.6 °C**, white **25.4 °C**, shiny **21.5 °C**. The black can **absorbs** almost all the radiation, the shiny one **reflects** almost all of it.'
      }
    },
    {
      type: 'predict',
      sim: { d: 0.4, locked: ['mode', 'run', 'reset', 'd', 'start', 'record'] },
      text: {
        de: 'Die Lampe steht jetzt **doppelt so weit** weg (40 cm). Um wie viel erwärmt sich die schwarze Dose in 15 Minuten?',
        zh: '现在灯离得**两倍远**（40 cm）。黑色罐子 15 分钟内会升温多少？',
        en: 'The lamp is now **twice as far** away (40 cm). By how much does the black can warm up in 15 minutes?'
      },
      options: [
        { de: 'Etwa ein Viertel so viel', zh: '大约四分之一', en: 'About a quarter as much' },
        { de: 'Etwa halb so viel', zh: '大约一半', en: 'About half as much' },
        { de: 'Gleich viel', zh: '一样多', en: 'The same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'd', 'start'] },
      text: {
        de: 'Miss wieder 15 Minuten lang und trage die Werte ein.',
        zh: '再测量 15 分钟并记录。',
        en: 'Measure again for 15 minutes and record the values.'
      },
      goal: s => s.records.some(r => r.mode === 'rad' && r.start === 'cold' && r.d === 0.4 && r.t >= 900),
      done: {
        de: 'Schwarz nur noch **23,7 °C** (+3,7 K statt +14,6 K): Bei doppeltem Abstand verteilt sich die Strahlung auf die vierfache Fläche – nur ein Viertel kommt an.',
        zh: '黑色罐子只有 **23.7 °C**（升高 3.7 K，而不是 14.6 K）：距离加倍时，辐射分散到四倍大的面积上——只有四分之一照到罐子上。',
        en: 'Black only **23.7 °C** (+3.7 K instead of +14.6 K): at twice the distance the radiation spreads over four times the area – only a quarter arrives.'
      }
    },
    {
      type: 'predict',
      sim: { start: 'hot', locked: ['mode', 'run', 'reset', 'd', 'start', 'record'] },
      text: {
        de: 'Nun sind alle drei Dosen mit **70 °C heißem Wasser** gefüllt, die Lampe ist aus. Welche kühlt am schnellsten ab?',
        zh: '现在三个罐子都装着 **70 °C 的热水**，灯关了。哪个冷得最快？',
        en: 'Now all three cans are filled with **water at 70 °C**, and the lamp is off. Which one cools fastest?'
      },
      options: [
        { de: 'Die schwarze', zh: '黑色的', en: 'The black one' },
        { de: 'Die blanke', zh: '光亮的', en: 'The shiny one' },
        { de: 'Alle gleich schnell', zh: '一样快', en: 'All equally fast' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'd', 'start'] },
      text: {
        de: 'Starte und lass die Dosen **15 Minuten** abkühlen. Trage die Temperaturen ein.',
        zh: '开始，让罐子冷却 **15 分钟**。记录温度。',
        en: 'Start and let the cans cool for **15 minutes**. Record the temperatures.'
      },
      goal: s => s.records.some(r => r.mode === 'rad' && r.start === 'hot' && r.t >= 900),
      done: {
        de: 'Schwarz **26,0 °C**, weiß **26,5 °C**, blank **43,4 °C**. Ein guter Absorber ist auch ein guter **Strahler**: Die schwarze Dose gibt ihre Wärme am schnellsten ab, die blanke hält sie am längsten. Überraschend: Die weiße Dose kühlt fast so schnell ab wie die schwarze. Eine 70 °C warme Dose sendet nur unsichtbare, langwellige Infrarotstrahlung aus – und die absorbiert und sendet weiße Farbe fast so gut wie schwarze. Weiß ist sie nur für Licht.',
        zh: '黑色 **26.0 °C**，白色 **26.5 °C**，光亮 **43.4 °C**。善于吸收辐射的物体也善于**向外辐射**：黑色罐子散热最快，光亮的罐子保温最久。出人意料的是：白色罐子几乎和黑色罐子冷却得一样快。70 °C 的罐子只发出看不见的长波红外线——白色涂料吸收和发出这种红外线的本领几乎和黑色涂料一样强。它只是对可见光来说是白色的。',
        en: 'Black **26.0 °C**, white **26.5 °C**, shiny **43.4 °C**. A good absorber is also a good **emitter**: the black can loses its heat fastest, the shiny one keeps it longest. Surprisingly, the white can cools almost as fast as the black one. A can at 70 °C gives off only invisible long-wave infrared – and white paint absorbs and emits that almost as well as black paint. It is white only for light.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**Anwendungen**\n\n<ul><li>**Thermoskanne**: Vakuum zwischen zwei Glaswänden unterbindet Leitung und Strömung fast ganz; die verspiegelten Wände werfen die Wärmestrahlung zurück.</li><li>**Rettungsdecke**: glänzende Folie wirft die Körperwärme zurück.</li><li>**Sonnenkollektoren** sind schwarz, **Häuser im Süden** oft weiß gestrichen.</li><li>Im Sommer ist ein schwarzes Auto viel heißer als ein weißes.</li></ul>',
        zh: '**应用**\n\n<ul><li>**保温瓶**：两层玻璃之间是真空，几乎完全阻断了传导和对流；镀银的瓶壁把热辐射反射回去。</li><li>**急救毯**：光亮的薄膜把人体的热量反射回去。</li><li>**太阳能集热器**是黑色的，**南方的房子**常常刷成白色。</li><li>夏天，黑色的汽车比白色的热得多。</li></ul>',
        en: '**Applications**\n\n<ul><li>**Vacuum flask**: a vacuum between two glass walls almost completely stops conduction and convection; the mirrored walls reflect the thermal radiation back.</li><li>**Rescue blanket**: shiny foil reflects body heat back.</li><li>**Solar collectors** are black, **houses in the south** are often painted white.</li><li>In summer a black car gets much hotter than a white one.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[waermestrahlung]] braucht keinen Stoff, sie geht auch durch das Vakuum.</li><li>Dunkle, matte Flächen absorbieren Strahlung gut, blanke reflektieren sie. Weiße Flächen reflektieren Licht, die Wärmestrahlung warmer Körper aber kaum.</li><li>Gute Absorber sind auch gute Strahler.</li><li>Doppelter Abstand – nur ein Viertel der Strahlung.</li><li>Drei Arten des Wärmetransports: [[waermeleitung]], [[waermestroemung]], [[waermestrahlung]].</li></ul>',
        zh: '**小结**\n\n<ul><li>[[waermestrahlung]]不需要物质，在真空中也能传播。</li><li>深色、粗糙的表面善于吸收辐射，光亮的表面会反射辐射。白色表面能反射光，却几乎不反射温热物体发出的热辐射。</li><li>善于吸收的物体也善于辐射。</li><li>距离加倍，辐射只剩四分之一。</li><li>热传递的三种方式：[[waermeleitung]]、[[waermestroemung]]、[[waermestrahlung]]。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[waermestrahlung]] needs no material; it even passes through a vacuum.</li><li>Dark, matt surfaces absorb radiation well; shiny ones reflect it. White surfaces reflect light but hardly reflect the thermal radiation of warm bodies.</li><li>Good absorbers are also good emitters.</li><li>Twice the distance – only a quarter of the radiation.</li><li>Three ways heat travels: [[waermeleitung]], [[waermestroemung]], [[waermestrahlung]].</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie gelangt die Wärme der Sonne zur Erde?', zh: '太阳的热量是怎样传到地球的？', en: 'How does the Sun\'s heat reach the Earth?' },
          options: [{ de: 'Durch Strahlung', zh: '通过辐射', en: 'By radiation' }, { de: 'Durch Leitung', zh: '通过传导', en: 'By conduction' }, { de: 'Durch Strömung', zh: '通过对流', en: 'By convection' }],
          answer: 0,
          explain: { de: 'Zwischen Sonne und Erde ist fast leerer Raum. Leitung und Strömung brauchen einen Stoff; nur Strahlung kommt auch durch das Vakuum.', zh: '太阳和地球之间几乎是真空。传导和对流都需要物质；只有辐射能穿过真空。', en: 'Between the Sun and the Earth there is almost empty space. Conduction and convection need a material; only radiation gets through a vacuum.' }
        },
        {
          q: { de: 'Warum sind die Innenwände einer Thermoskanne verspiegelt?', zh: '为什么保温瓶的内壁镀成镜面？', en: 'Why are the inner walls of a vacuum flask mirrored?' },
          options: [{ de: 'Damit die Wärmestrahlung zurückgeworfen wird', zh: '为了把热辐射反射回去', en: 'So that thermal radiation is reflected back' }, { de: 'Damit man den Füllstand sieht', zh: '为了看到里面装了多少', en: 'So you can see the level' }, { de: 'Damit sie leichter ist', zh: '为了更轻', en: 'To make it lighter' }],
          answer: 0,
          explain: { de: 'Das Vakuum zwischen den Wänden unterbindet Leitung und Strömung fast ganz. Wärmestrahlung käme aber auch durch das Vakuum. Die verspiegelten Flächen werfen sie zurück – so geht kaum Wärme verloren.', zh: '两层瓶壁之间的真空几乎完全阻断了传导和对流。但热辐射也能穿过真空。镀银的表面把它反射回去——这样几乎不散失热量。', en: 'The vacuum between the walls almost completely stops conduction and convection. Thermal radiation, though, would get through the vacuum too. The mirrored surfaces reflect it back – so hardly any heat is lost.' }
        },
        {
          q: { de: 'Welches T-Shirt ist in der Sommersonne angenehmer?', zh: '夏天在太阳下，穿哪件 T 恤更舒服？', en: 'Which T-shirt is more comfortable in the summer sun?' },
          options: [{ de: 'Ein weißes', zh: '白色的', en: 'A white one' }, { de: 'Ein schwarzes', zh: '黑色的', en: 'A black one' }, { de: 'Das ist egal.', zh: '都一样。', en: 'It makes no difference.' }],
          answer: 0,
          explain: { de: 'Ein großer Teil der Sonnenstrahlung ist sichtbares Licht. Weißer Stoff wirft dieses zum großen Teil zurück, schwarzer absorbiert es fast ganz. Im Versuch erreichte die schwarze Dose 34,6 °C, die weiße nur 25,4 °C.', zh: '太阳辐射中很大一部分是可见光。白色布料把大部分可见光反射回去，黑色布料几乎全部吸收。实验中黑色罐子达到 34.6 °C，白色罐子只有 25.4 °C。', en: 'A large part of the Sun’s radiation is visible light. White fabric reflects most of that light, black fabric absorbs almost all of it. In the experiment the black can reached 34.6 °C, the white one only 25.4 °C.' }
        }
      ]
    }
  ]
});
