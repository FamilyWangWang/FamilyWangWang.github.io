/* J-B12 · Die Bohne keimt / 豆子发芽 / The bean germinates */
Lab.lesson({
  id: 'J-B12',
  requires: [{ src: 'sims/keim3d.js', module: true }],
  sim: () => Sims.keim3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wachs', tag: 0, reset: true, locked: ['tag'] },
      text: {
        de: 'Eine getrocknete Bohne sieht aus wie ein Kieselstein. Doch in ihr schläft eine winzige Pflanze, der **Keimling**, mit Wurzel, Stängel und zwei Blättchen.\n\nDen größten Teil füllen zwei dicke **Keimblätter** voller Stärke und Eiweiß: Proviant für die ersten Tage.',
        zh: '干豆子看上去像一颗小石子。里面却睡着一株极小的植物：**胚**，有根、有茎，还有两片小叶子。\n\n占大部分的是两片厚厚的**子叶**，装满淀粉和蛋白质，是最初几天的口粮。',
        en: 'A dried bean looks like a pebble. But in it sleeps a tiny plant, the **embryo**, with a root, a stem and two little leaves.\n\nMost of it is filled by two thick **seed leaves** full of starch and protein: provisions for the first days.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bed', wasser: false, waerme: true, luft: true, licht: true, erde: true, reset: true },
      text: {
        de: 'Bring die Bohne zum Keimen. Nimm ihr danach **einzeln** erst das Wasser, dann die Wärme, dann die Luft weg.',
        zh: '让豆子发芽。然后**逐一**去掉水、温暖和空气，每次只去掉一样。',
        en: 'Make the bean germinate. Then take away **one at a time** first the water, then the warmth, then the air.'
      },
      goal: s => [/^b:111/, /^b:011/, /^b:101/, /^b:110/].every(r => s.seen.some(x => r.test(x))),
      done: {
        de: 'Fehlt auch nur eines der drei, passiert nichts. **Wasser** lässt den Samen quellen, **Wärme** bringt die Vorgänge in den Zellen in Gang, und aus der **Luft** braucht er Sauerstoff zum Atmen.',
        zh: '三样里缺了任何一样都不行。**水**让种子膨胀，**温暖**让细胞里的过程启动，从**空气**里它要得到呼吸用的氧气。',
        en: 'If even one of the three is missing, nothing happens. **Water** makes the seed swell, **warmth** sets the processes in the cells going, and from the **air** it needs oxygen to breathe.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bed', wasser: true, waerme: true, luft: true, licht: false, erde: false, hide: true, locked: ['wasser', 'waerme', 'luft', 'licht', 'erde'] },
      text: {
        de: 'Die Bohne liegt auf feuchter **Watte** in einem **dunklen**, warmen Schrank. Keimt sie?',
        zh: '豆子放在湿**棉花**上，柜子里又**暗**又暖。它会发芽吗？',
        en: 'The bean lies on moist **cotton wool** in a **dark**, warm cupboard. Does it germinate?'
      },
      options: [
        { de: 'Nein, ihr fehlt das Licht.', zh: '不会，缺少光。', en: 'No, it lacks light.' },
        { de: 'Ja, sie hat alles Nötige.', zh: '会，需要的都有了。', en: 'Yes, it has everything it needs.' },
        { de: 'Nein, ihr fehlen die Nährstoffe der Erde.', zh: '不会，缺少土里的养分。', en: 'No, it lacks the nutrients of the soil.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bed', wasser: true, waerme: true, luft: true, licht: true, erde: true, reset: true },
      text: { de: 'Prüfe es: Schalte **Licht und Erde** aus.', zh: '验证一下：把**光和土**都去掉。', en: 'Check it: switch off **light and soil**.' },
      goal: s => s.seen.includes('b:11100'),
      done: {
        de: 'Sie keimt. In der Erde ist es ja auch dunkel, und Proviant hat sie dabei. Im Dunkeln wird sie aber **blass und sehr lang**: Sie sucht das Licht. Ist der Vorrat aufgebraucht, bevor sie es findet, geht sie ein.',
        zh: '它发芽了。土里本来也是黑的，而且它自带口粮。不过在黑暗中它会**又黄又长**：它在找光。如果储备用完还没找到，就会死掉。',
        en: 'It germinates. After all, it is dark in the soil too, and it has its provisions with it. In the dark, however, it becomes **pale and very long**: it is looking for light. If the supplies are used up before it finds any, it dies.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lage', dreh: 180, tag: 0, hide: true, locked: ['dreh', 'tag'] },
      text: {
        de: 'Die Bohne liegt **falsch herum** in der Erde: Die Stelle, an der die Wurzel herauskommt, zeigt nach **oben**. Wohin wächst die Wurzel?',
        zh: '豆子在土里放**反**了：长根的地方朝**上**。根会往哪里长？',
        en: 'The bean lies in the soil **the wrong way round**: the place where the root comes out points **upwards**. Which way does the root grow?'
      },
      options: [
        { de: 'nach oben aus der Erde heraus', zh: '往上长出土面', en: 'upwards out of the soil' },
        { de: 'gar nicht', zh: '根本不长', en: 'not at all' },
        { de: 'sie macht einen Bogen nach unten', zh: '拐个弯往下长', en: 'it makes a bend downwards' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'lage', dreh: 180, tag: 0, reset: true },
      text: {
        de: 'Lass die Bohne in der Lage **„nach oben“** und in der Lage **„zur Seite“** jeweils mindestens **8 Tage** wachsen.',
        zh: '让豆子分别在**“朝上”**和**“朝旁边”**的位置各长至少 **8 天**。',
        en: 'Let the bean grow for at least **8 days** each in the position **"up"** and in the position **"sideways"**.'
      },
      goal: s => s.seen.some(x => /^l:180:(8|9|1\d)$/.test(x)) && s.seen.some(x => /^l:90:(8|9|1\d)$/.test(x)),
      done: {
        de: 'Die Wurzel findet immer nach **unten**, der Stängel nach **oben**. In der Wurzelspitze liegen schwere Stärkekörnchen, die in den Zellen nach unten sinken. So spürt die Pflanze die **Schwerkraft**, ganz ohne Licht.',
        zh: '根总能找到**下**方，茎总能找到**上**方。根尖的细胞里有沉重的淀粉粒，会往下沉。植物就这样感觉到**重力**，完全不需要光。',
        en: 'The root always finds its way **down**, the stem its way **up**. In the root tip lie heavy grains of starch that sink down in the cells. In this way the plant feels **gravity**, quite without light.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wachs', tag: 9 },
      text: {
        de: 'Schiebe die Tage: Der Stängel kommt als **Haken** aus der Erde. So zieht er die zarte Spitze hinter sich her, statt sie durch die Steinchen zu stoßen.\n\nErst im Licht streckt er sich, und die ersten Blätter werden grün. Von da an stellt die Pflanze ihren Zucker selbst her, und die leeren Keimblätter fallen ab.',
        zh: '拖动天数看看：茎像**弯钩**一样从土里钻出来。这样，娇嫩的顶端被拖在后面，不用去撞小石子。\n\n见到光以后，它才伸直，第一对叶子变绿。从此植物自己制造糖，空了的子叶便脱落。',
        en: 'Move the days: the stem comes out of the soil as a **hook**. In this way it pulls the tender tip behind it instead of pushing it through the little stones.\n\nOnly in the light does it straighten, and the first leaves turn green. From then on the plant makes its own sugar, and the empty seed leaves fall off.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum lagert man Saatgut kühl und trocken?', zh: '种子为什么要存放在阴凉干燥的地方？', en: 'Why is seed stored in a cool, dry place?' },
          options: [
            { de: 'Damit es größer wird.', zh: '让它长大。', en: 'So that it gets bigger.' },
            { de: 'Damit es grün bleibt.', zh: '让它保持绿色。', en: 'So that it stays green.' },
            { de: 'Damit es nicht vorzeitig keimt.', zh: '以免提前发芽。', en: 'So that it does not germinate too early.' }
          ],
          answer: 2,
          explain: { de: 'Ohne Wasser und Wärme schläft der Keimling weiter.', zh: '没有水和温暖，胚就继续睡。', en: 'Without water and warmth the embryo goes on sleeping.' }
        },
        {
          q: {
            de: 'Ein Topf steht nach starkem Regen tagelang unter Wasser. Die Samen darin keimen nicht. Woran liegt es?',
            zh: '大雨过后，花盆泡在水里好几天，种子没有发芽。原因是什么？',
            en: 'After heavy rain a pot stands under water for days. The seeds in it do not germinate. Why?'
          },
          options: [
            { de: 'Sie bekommen zu wenig Sauerstoff.', zh: '得到的氧气太少。', en: 'They get too little oxygen.' },
            { de: 'Sie bekommen zu viel Licht.', zh: '得到的光太多。', en: 'They get too much light.' },
            { de: 'Wasser löst die Schale auf.', zh: '水把种皮溶解了。', en: 'Water dissolves the seed coat.' }
          ],
          answer: 0,
          explain: { de: 'Samen müssen atmen.', zh: '种子也要呼吸。', en: 'Seeds have to breathe.' }
        },
        {
          q: {
            de: 'Woher nimmt der Keimling Energie, solange er unter der Erde ist?',
            zh: '幼苗在土下时，能量从哪来？',
            en: 'Where does the seedling get its energy as long as it is underground?'
          },
          options: [
            { de: 'aus dem Sonnenlicht', zh: '来自阳光', en: 'from sunlight' },
            { de: 'aus den Keimblättern', zh: '来自子叶', en: 'from the seed leaves' },
            { de: 'aus Steinchen', zh: '来自小石子', en: 'from little stones' }
          ],
          answer: 1,
          explain: { de: 'Dort sind Stärke und Eiweiß gespeichert.', zh: '那里储存着淀粉和蛋白质。', en: 'Starch and protein are stored there.' }
        }
      ]
    }
  ]
});
