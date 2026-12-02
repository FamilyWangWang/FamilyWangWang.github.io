/* W-A01 · Warm und kalt / 冷与热 / Hot and cold */
Lab.lesson({
  id: 'W-A01',
  requires: ['sims/thermo.js', { src: 'sims/thermo3d.js', module: true }],
  sim: () => Sims.thermo3d({ mode: 'hands' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'hands', left: 'out', right: 'out', skin: [27, 27], waited: 0, locked: ['mode', 'hands', 'wait'] },
      text: {
        de: 'Ob etwas warm oder kalt ist, spüren wir mit der Haut. Aber kann man sich auf dieses Gefühl verlassen?\n\nAuf dem Tisch stehen drei Schüsseln mit Wasser: links **kaltes** (10 °C), in der Mitte **lauwarmes** (25 °C), rechts **heißes** (40 °C – warm, aber ungefährlich).',
        zh: '东西是热还是冷，我们用皮肤来感觉。但这种感觉可靠吗？\n\n桌上放着三盆水：左边是**冷水**（10 °C），中间是**温水**（25 °C），右边是**热水**（40 °C——热，但不会烫伤）。',
        en: 'Whether something is warm or cold, we feel with our skin. But can we rely on this feeling?\n\nThree bowls of water stand on the table: on the left **cold** water (10 °C), in the middle **lukewarm** (25 °C), on the right **hot** (40 °C – warm, but safe).'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'wait'] },
      text: {
        de: 'Lege **beide Hände** in die **mittlere** Schüssel (unten wählen oder im 3D-Bild auf die linke bzw. rechte Hälfte der Schüssel klicken). Was spürst du?',
        zh: '把**双手**都放进**中间**的水盆（在下面选择，或者在 3D 画面中点击水盆的左半边或右半边）。你感觉到什么？',
        en: 'Put **both hands** into the **middle** bowl (choose below, or click the left or right half of the bowl in the 3D view). What do you feel?'
      },
      goal: s => s.left === 'mid' && s.right === 'mid',
      done: {
        de: 'Beide Hände fühlen das Gleiche: **weder warm noch kalt**. So weit, so gut.',
        zh: '两只手感觉一样：**不冷也不热**。到目前为止还没什么特别的。',
        en: 'Both hands feel the same: **neither warm nor cold**. So far, so good.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode'] },
      text: {
        de: 'Lege jetzt die **linke Hand ins kalte** und die **rechte Hand ins heiße** Wasser. Warte eine Minute (Knopf „Eine Minute warten“).',
        zh: '现在把**左手放进冷水**，**右手放进热水**。等一分钟（点击“等一分钟”按钮）。',
        en: 'Now put the **left hand into the cold** and the **right hand into the hot** water. Wait one minute (button "Wait one minute").'
      },
      goal: s => s.left === 'cold' && s.right === 'hot' && s.skin[0] < 15 && s.skin[1] > 35,
      done: {
        de: 'Nach einer Minute hat sich die linke Hand an das kalte, die rechte an das heiße Wasser gewöhnt.',
        zh: '一分钟后，左手已经适应了冷水，右手也适应了热水。',
        en: 'After a minute the left hand has got used to the cold water and the right hand to the hot water.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['mode', 'hands', 'wait'] },
      text: {
        de: 'Jetzt kommen **beide Hände gleichzeitig** in die **mittlere** Schüssel mit 25 °C. Was spüren sie?',
        zh: '现在**双手同时**放进 25 °C 的**中间**水盆。它们会有什么感觉？',
        en: 'Now **both hands at once** go into the **middle** bowl at 25 °C. What do they feel?'
      },
      options: [
        { de: 'Links fühlt es sich warm an, rechts kalt.', zh: '左手觉得热，右手觉得冷。', en: 'Warm on the left, cold on the right.' },
        { de: 'Beide fühlen dasselbe.', zh: '两只手感觉一样。', en: 'Both feel the same.' },
        { de: 'Links kalt, rechts warm.', zh: '左手觉得冷，右手觉得热。', en: 'Cold on the left, warm on the right.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'wait'] },
      text: {
        de: 'Probiere es aus: Lege beide Hände in die mittlere Schüssel.',
        zh: '试一试：把双手都放进中间的水盆。',
        en: 'Try it: put both hands into the middle bowl.'
      },
      goal: s => s.left === 'mid' && s.right === 'mid' && s.res.feel[0] === 'warm' && s.res.feel[1] === 'coldF',
      done: {
        de: 'Dasselbe Wasser fühlt sich mit der linken Hand **warm**, mit der rechten **kalt** an! Die Haut spürt nicht die Temperatur selbst, sondern ob etwas **wärmer oder kälter als sie selbst** ist.',
        zh: '同一盆水，左手觉得**热**，右手却觉得**冷**！皮肤感觉的不是温度本身，而是东西**比皮肤热还是冷**。',
        en: 'The same water feels **warm** to the left hand and **cold** to the right! The skin does not feel the temperature itself, but whether something is **warmer or colder than the skin**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: 'Unser Wärmegefühl kann uns also täuschen. Noch ein Beispiel: Ein Metallgeländer fühlt sich im Winter viel kälter an als ein Holzgeländer daneben – obwohl beide gleich kalt sind. Metall leitet die Wärme schneller aus der Hand ab.\n\nUm die [[temperatur]] zuverlässig zu bestimmen, braucht man ein Messgerät: das **Thermometer**. Die Temperatur wird in **Grad Celsius (°C)** angegeben.',
        zh: '所以我们对冷热的感觉是会骗人的。再举个例子：冬天，金属栏杆摸起来比旁边的木栏杆冷得多——虽然它们一样冷。这是因为金属能更快地把手上的热量导走。\n\n要可靠地测出[[temperatur]]，就需要测量仪器：**温度计**。温度的单位是**摄氏度（°C）**。',
        en: 'So our sense of warmth can fool us. Another example: in winter a metal railing feels much colder than a wooden one next to it – although both are equally cold. Metal draws heat out of the hand faster.\n\nTo find the [[temperatur]] reliably you need a measuring instrument: the **thermometer**. Temperature is given in **degrees Celsius (°C)**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die Haut spürt, ob etwas wärmer oder kälter ist als sie selbst – nicht die genaue Temperatur.</li><li>Darum kann das Wärmegefühl täuschen.</li><li>Die [[temperatur]] misst man mit dem Thermometer in Grad Celsius (°C).</li></ul>',
        zh: '**小结**\n\n<ul><li>皮肤感觉的是东西比自己热还是冷——而不是准确的温度。</li><li>所以冷热的感觉会骗人。</li><li>[[temperatur]]要用温度计来测量，单位是摄氏度（°C）。</li></ul>',
        en: '**Summary**\n\n<ul><li>The skin senses whether something is warmer or colder than itself – not the exact temperature.</li><li>That is why our sense of warmth can fool us.</li><li>The [[temperatur]] is measured with a thermometer in degrees Celsius (°C).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Nach dem Baden im kalten See fühlt sich die Dusche mit 25 °C …', zh: '在冷湖里游完泳后，25 °C 的淋浴水感觉……', en: 'After swimming in a cold lake, a 25 °C shower feels …' },
          options: [{ de: 'warm an.', zh: '很暖和。', en: 'warm.' }, { de: 'kalt an.', zh: '很冷。', en: 'cold.' }, { de: 'genau wie 25 °C an.', zh: '正好是 25 °C 的感觉。', en: 'exactly like 25 °C.' }],
          answer: 0,
          explain: { de: 'Die Haut vergleicht mit dem, was sie gerade gewohnt ist. Nach dem kalten See ist sie abgekühlt, und 25 °C fühlen sich dagegen warm an. Ein Thermometer würde trotzdem 25 °C anzeigen.', zh: '皮肤会和它刚刚适应的温度作比较。从冷湖里出来后皮肤变凉了，相比之下 25 °C 就感觉是温暖的。温度计仍然显示 25 °C。', en: 'The skin compares with what it has just got used to. After the cold lake it has cooled down, and 25 °C feels warm by comparison. A thermometer would still show 25 °C.' }
        },
        {
          q: { de: 'Womit misst man die Temperatur zuverlässig?', zh: '用什么能可靠地测量温度？', en: 'What measures temperature reliably?' },
          options: [{ de: 'Mit einem Thermometer', zh: '温度计', en: 'A thermometer' }, { de: 'Mit der Hand', zh: '用手', en: 'Your hand' }, { de: 'Mit der Waage', zh: '天平', en: 'A balance' }],
          answer: 0,
          explain: { de: 'Das Temperaturgefühl der Hand täuscht – es hängt davon ab, was sie vorher berührt hat und wie gut ein Stoff Wärme leitet. Ein Thermometer zeigt immer denselben Wert für dieselbe Temperatur. Eine Waage misst die Masse.', zh: '手对冷热的感觉会骗人——它取决于手之前摸过什么，以及物体导热的好坏。温度计对同样的温度总是显示同样的数值。天平测量的是质量。', en: 'The hand\'s sense of temperature is deceptive – it depends on what it touched before and how well a material conducts heat. A thermometer always shows the same value for the same temperature. A balance measures mass.' }
        },
        {
          q: { de: 'Warum fühlt sich ein Metalllöffel kälter an als ein Holzlöffel, obwohl beide im selben Raum liegen?', zh: '为什么同一个房间里的金属勺摸起来比木勺冷？', en: 'Why does a metal spoon feel colder than a wooden one, although both lie in the same room?' },
          options: [{ de: 'Metall leitet die Wärme schneller aus der Hand ab.', zh: '金属能更快地把手上的热量导走。', en: 'Metal draws heat out of the hand faster.' }, { de: 'Der Metalllöffel ist wirklich kälter.', zh: '金属勺的温度确实更低。', en: 'The metal spoon really is colder.' }, { de: 'Holz ist immer warm.', zh: '木头总是热的。', en: 'Wood is always warm.' }],
          answer: 0,
          explain: { de: 'Beide Löffel haben Zimmertemperatur. Metall leitet aber die Wärme schnell aus der wärmeren Hand ab; die Haut kühlt an der Stelle ab, und wir spüren „kalt“. Holz leitet schlecht, die Haut bleibt warm.', zh: '两把勺子都是室温。但金属能很快把较暖的手上的热量导走；接触处的皮肤变凉，我们就觉得“冷”。木头导热差，皮肤保持温暖。', en: 'Both spoons are at room temperature. But metal quickly conducts heat away from the warmer hand; the skin there cools and we feel “cold”. Wood conducts poorly, so the skin stays warm.' }
        }
      ]
    }
  ]
});
