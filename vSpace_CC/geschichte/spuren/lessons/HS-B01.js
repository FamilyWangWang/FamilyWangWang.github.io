/* HS-B01 · Die Ausgrabung: den Boden lesen wie ein Buch / 考古发掘：像读书一样读土层 / The excavation: reading the ground like a book */
Lab.lesson({
  id: 'HS-B01',
  requires: [{ src: 'sims/grabung3d.js', module: true }],
  sim: () => Sims.grabung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'graben', n: 0, reset: true, locked: ['n'] },
      text: {
        de: 'Auf diesem Acker soll ein Haus gebaut werden. Vorher dürfen Archäologinnen und Archäologen graben.\n\nSie heben nicht einfach ein Loch aus. Sie nehmen eine **Schicht** nach der anderen ab und schreiben bei jedem Fund auf, wo er lag.',
        zh: '这块地要盖房子。动工之前，考古人员先来发掘。\n\n他们不是随便挖个坑，而是一**层**一层地揭开，每件遗物都记下是在哪里找到的。',
        en: 'A house is to be built on this field. Before that, archaeologists may dig.\n\nThey do not simply make a hole. They take away one **layer** after the other and write down for every find where it lay.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'graben', n: 0, hide: true, locked: ['n'] },
      text: {
        de: 'Niemand hat hier je gegraben oder etwas umgewühlt. Welche Schicht ist am **ältesten**?',
        zh: '假设这里从来没有人挖过、翻动过。哪一层**最古老**？',
        en: 'Nobody has ever dug here or turned anything over. Which layer is the **oldest**?'
      },
      options: [
        { de: 'die oberste', zh: '最上面一层', en: 'the top one' },
        { de: 'die unterste', zh: '最下面一层', en: 'the lowest one' },
        { de: 'Das kann man nie wissen.', zh: '永远不可能知道。', en: 'One can never know.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'graben', n: 0, reset: true },
      text: {
        de: 'Trage Schicht um Schicht ab, bis du **alle fünf** entfernt hast. Was kommt jeweils heraus?',
        zh: '一层一层地挖，直到**五层**全部揭开。每层都出土了什么？',
        en: 'Take away layer after layer until **all five** are gone. What comes out each time?'
      },
      goal: s => [1, 2, 3, 4, 5].every(n => s.seen.includes('n:' + n)),
      done: {
        de: 'Vom Kronkorken bis zur Scherbe der Eisenzeit sind es nur 1,7 m, aber mehr als 2000 Jahre. Die Sandschicht ohne Funde erzählt auch etwas: Ein **Hochwasser** hat den Ort überdeckt.',
        zh: '从啤酒瓶盖到铁器时代的陶片，只有 1.7 m，时间却隔了两千多年。那层没有遗物的沙子也有话说：一场**洪水**淹没过这里。',
        en: 'From the bottle cap to the sherd of the Iron Age it is only 1.7 m but more than 2000 years. The layer of sand without finds has a story too: a **flood** covered the place.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'muenze', m: 1, hide: true, locked: ['m'] },
      text: {
        de: 'In der römischen Schicht liegt eine Münze, geprägt im Jahr **98**. Dann findest du in derselben ungestörten Schicht eine zweite von **141**. Wann kann die Schicht frühestens entstanden sein?',
        zh: '罗马层里有一枚 **98** 年铸造的钱币。接着，你在同一层、没有被扰动的土里又找到一枚 **141** 年的。这一层最早可能是哪一年形成的？',
        en: 'In the Roman layer lies a coin minted in the year **98**. Then you find a second one from **141** in the same undisturbed layer. When can the layer have been formed at the earliest?'
      },
      options: [{ de: '98', zh: '98 年', en: '98' }, { de: 'etwa 120, in der Mitte', zh: '约 120 年，取中间', en: 'about 120, in the middle' }, { de: '141', zh: '141 年', en: '141' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'muenze', m: 1, reset: true },
      text: {
        de: 'Hole **alle drei** Münzen heraus. Ändert die dritte noch etwas?',
        zh: '把**三枚**钱币都找出来。第三枚还会改变结论吗？',
        en: 'Get out **all three** coins. Does the third one change anything?'
      },
      goal: s => s.seen.includes('m:3'),
      done: {
        de: 'Nein. Es zählt immer die **jüngste** Münze: Eine Münze von 141 kann nicht vor 141 in den Boden kommen. Alte Münzen dagegen waren oft noch jahrzehntelang in Umlauf. Nach oben ist das Datum offen: Die Schicht kann auch viel später entstanden sein.',
        zh: '不会。只看**最晚**的那枚：141 年的钱币不可能在 141 年之前就埋进土里。而旧钱币常常还会流通几十年。不过，这只是最早的可能，土层也可能晚得多才形成。',
        en: 'No. What counts is always the **youngest** coin: a coin from 141 cannot get into the ground before 141. Old coins, however, often stayed in use for decades. The date is open at the other end: the layer may also have been formed much later.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'grube', hide: true, locked: ['sauber'] },
      text: {
        de: 'Neben den römischen Ziegeln liegt eine Münze von **1340**. Sie steckt genauso tief. Was ist die beste Erklärung?',
        zh: '罗马屋瓦旁边躺着一枚 **1340** 年的钱币，埋得一样深。哪种解释最合理？',
        en: 'Next to the Roman tiles lies a coin from **1340**, just as deep. What is the best explanation?'
      },
      options: [
        { de: 'Die Römer lebten noch im Jahr 1340 hier.', zh: '罗马人到 1340 年还住在这里。', en: 'The Romans still lived here in 1340.' },
        { de: 'Jemand hat später ein Loch gegraben.', zh: '后来有人在这里挖过坑。', en: 'Somebody dug a hole later.' },
        { de: 'Die Münze ist durch ihr Gewicht einen Meter tief gesunken.', zh: '钱币因为重，自己下沉了一米。', en: 'The coin sank a metre deep because of its weight.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'grube', reset: true },
      text: { de: 'Stich die Wand der Grabung **glatt** ab und schau genau hin.', zh: '把发掘坑的壁面切**平整**，仔细看。', en: 'Cut the wall of the dig **clean** and look closely.' },
      goal: s => s.seen.includes('g:1'),
      done: {
        de: 'Jetzt sieht man den dunklen Umriss einer **Grube**. Sie beginnt in der Schicht des Mittelalters und reicht bis zu den Ziegeln. Ihre Füllung ist jünger als alles, was sie durchschneidet. Oft verrät nur die Farbe der Erde, was hier geschah.',
        zh: '现在能看见一个**坑**的深色轮廓。它从中世纪那层开始，一直挖到屋瓦的深度。坑里的填土比它切断的所有土层都晚。这里发生过什么，常常只有泥土的颜色会告诉你。',
        en: 'Now the dark outline of a **pit** can be seen. It starts in the layer of the Middle Ages and reaches down to the tiles. Its filling is younger than everything it cuts through. Often only the colour of the earth shows what happened here.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'grube', sauber: true },
      text: {
        de: 'Eine Schicht kann man nur **einmal** abtragen. Wer gräbt, zerstört zugleich, was er untersucht. Darum wird alles gezeichnet, vermessen und fotografiert.\n\nWer mit einem Metallsucher eine Münze herausholt, nimmt ihr das Wichtigste: ihren Platz. In Deutschland braucht man für die Suche nach solchen Funden eine Erlaubnis.',
        zh: '一层土只能揭开**一次**。发掘的人，同时也在破坏他研究的东西。所以一切都要画图、测量、拍照。\n\n用金属探测器把钱币挖走的人，拿走了它最宝贵的东西：它的位置。在德国，寻找这类文物需要许可。',
        en: 'A layer can be taken away only **once**. Whoever digs also destroys what is being studied. That is why everything is drawn, measured and photographed.\n\nWhoever takes out a coin with a metal detector robs it of the most important thing: its place. In Germany you need a permit to search for such finds.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einer ungestörten Schicht liegen Münzen von 210, 253 und 238. Was folgt sicher?',
            zh: '一层没有扰动的土里有 210、253 和 238 年的钱币。可以肯定什么？',
            en: 'In an undisturbed layer lie coins from 210, 253 and 238. What is certain?'
          },
          options: [
            { de: 'Die Schicht entstand 253 oder später.', zh: '土层形成于 253 年或更晚。', en: 'The layer was formed in 253 or later.' },
            { de: 'Die Schicht entstand genau 210.', zh: '土层正好形成于 210 年。', en: 'The layer was formed exactly in 210.' },
            { de: 'Die Schicht entstand vor 238.', zh: '土层形成于 238 年以前。', en: 'The layer was formed before 238.' }
          ],
          answer: 0,
          explain: { de: 'Die jüngste Münze setzt die Grenze.', zh: '界限由最晚的钱币决定。', en: 'The youngest coin sets the limit.' }
        },
        {
          q: { de: 'Eine Grube schneidet durch drei Schichten. Was ist am jüngsten?', zh: '一个坑切穿了三层土。什么最晚？', en: 'A pit cuts through three layers. What is youngest?' },
          options: [
            { de: 'die unterste der drei Schichten', zh: '三层中最下面那层', en: 'the lowest of the three layers' },
            { de: 'die oberste der drei Schichten', zh: '三层中最上面那层', en: 'the top one of the three layers' },
            { de: 'die Füllung der Grube', zh: '坑里的填土', en: 'the filling of the pit' }
          ],
          answer: 2,
          explain: { de: 'Erst waren die Schichten da, dann das Loch.', zh: '先有土层，后有坑。', en: 'First there were the layers, then the hole.' }
        },
        {
          q: {
            de: 'Warum zeichnen Archäologen jede Schicht, bevor sie weitergraben?',
            zh: '考古人员为什么每挖一层都先画图？',
            en: 'Why do archaeologists draw every layer before they dig on?'
          },
          options: [
            { de: 'Weil Fotos verboten sind.', zh: '因为禁止拍照。', en: 'Because photos are forbidden.' },
            { de: 'Weil die Schicht danach für immer weg ist.', zh: '因为挖掉以后，这层就永远没有了。', en: 'Because afterwards the layer is gone for ever.' },
            { de: 'Weil die Erde sonst einstürzt.', zh: '因为不画土就会塌。', en: 'Because otherwise the earth collapses.' }
          ],
          answer: 1,
          explain: { de: 'Graben kann man nur einmal.', zh: '发掘只有一次机会。', en: 'One can dig only once.' }
        }
      ]
    }
  ]
});
