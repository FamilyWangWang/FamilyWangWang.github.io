/* D-C11 · Die glaziale Serie: Was das Eis hinterließ / 冰川沉积系列：冰留下了什么 / The glacial series: what the ice left behind */
Lab.lesson({
  id: 'D-C11',
  requires: [{ src: 'sims/serie3d.js', module: true }],
  sim: () => Sims.serie3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'eis', ph: 0, reset: true, locked: ['ph'] },
      text: {
        de: 'Vor rund 20 000 Jahren reichte das Eis aus Skandinavien bis südlich von Berlin, einige hundert Meter dick. Als es schmolz, ließ es Landschaften zurück, die immer in **derselben Reihenfolge** liegen.\n\nDu siehst einen Streifen Norddeutschland, links ist Norden.',
        zh: '大约 2 万年前，来自斯堪的纳维亚的冰一直推进到柏林以南，厚达几百米。冰融化后留下的地貌总是按**同样的顺序**排列。\n\n这是德国北部的一条剖面，左边是北。',
        en: 'About 20,000 years ago the ice from Scandinavia reached to the south of Berlin, several hundred metres thick. When it melted, it left landscapes that always lie in **the same order**.\n\nYou see a strip of northern Germany, north is on the left.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eis', ph: 2, hide: true, locked: ['ph'] },
      text: {
        de: 'Der Eisrand steht lange an derselben Stelle, obwohl das Eis von Norden weiter nachfließt. Was entsteht dort?',
        zh: '冰从北方不断流来，冰缘却长期停在同一处。那里会形成什么？',
        en: 'The edge of the ice stands at the same place for a long time, although ice keeps flowing in from the north. What forms there?'
      },
      options: [
        { de: 'ein tiefer See, direkt unter dem Eisrand ausgeschürft', zh: '冰缘下挖出的深湖', en: 'a deep lake, dug out right under the edge of the ice' },
        { de: 'eine Hügelkette aus Schutt', zh: '一条碎石丘陵', en: 'a chain of hills of debris' },
        { de: 'nichts, das Eis steht ja still', zh: '什么也没有，因为冰不动', en: 'nothing, since the ice stands still' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'eis', ph: 0, reset: true },
      text: { de: 'Lass das Eis **kommen und wieder verschwinden**.', zh: '让冰**来了又走**。', en: 'Let the ice **come and disappear again**.' },
      goal: s => ['p:1', 'p:2', 'p:3'].every(x => s.seen.includes(x)),
      done: {
        de: 'Am Rand schmilzt so viel Eis, wie nachkommt. Es arbeitet wie ein Förderband: Jahrhundertelang lädt es Steine und Lehm an derselben Stelle ab. So wächst die **Endmoräne**.',
        zh: '冰缘处融化多少，就补来多少。冰像传送带一样，几百年里不断把石块和泥土卸在同一处，**终碛垄**就这样长高。',
        en: 'At the edge as much ice melts as arrives. It works like a conveyor belt: for centuries it unloads stones and loam at the same place. This is how the **end moraine** grows.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ort', ort: 0, reset: true },
      text: {
        de: 'Reise von Norden nach Süden durch **alle vier Landschaften**.',
        zh: '从北向南，走过**全部四种地貌**。',
        en: 'Travel from north to south through **all four landscapes**.'
      },
      goal: s => [0, 1, 2, 3].every(i => s.seen.includes('o:' + i)),
      done: {
        de: 'Grundmoräne, Endmoräne, Sander, Urstromtal: Diese Reihe heißt **glaziale Serie**. Wer sie kennt, kann eine Landkarte Brandenburgs lesen. Berlin wurde in einem Urstromtal gebaut.',
        zh: '底碛平原、终碛垄、冰水沉积平原、冰缘谷地：这个序列叫**冰川沉积系列**。懂了它，就能读懂勃兰登堡的地图。柏林就建在一条冰缘谷地里。',
        en: 'Ground moraine, end moraine, outwash plain, ice-marginal valley: this row is called the **glacial series**. Whoever knows it can read a map of Brandenburg. Berlin was built in an ice-marginal valley.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'korn', d: 0, hide: true, locked: ['d'] },
      text: {
        de: 'Schmelzwasser strömt vom Eisrand weg und wird langsamer. Was bleibt **zuerst** liegen?',
        zh: '融水从冰缘流出，越流越慢。什么**最先**沉积下来？',
        en: 'Meltwater streams away from the edge of the ice and slows down. What is dropped **first**?'
      },
      options: [
        { de: 'der feine Staub', zh: '细粉尘', en: 'the fine dust' },
        { de: 'alles gleichzeitig', zh: '所有东西同时', en: 'everything at once' },
        { de: 'die groben Steine', zh: '粗石块', en: 'the coarse stones' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'korn', d: 0, reset: true },
      text: { de: 'Nimm Proben bis **20 km** vom Eis entfernt.', zh: '取样一直到离冰 **20 km** 处。', en: 'Take samples up to **20 km** from the ice.' },
      goal: s => s.seen.includes('d:20') && s.seen.includes('d:10'),
      done: {
        de: 'Wasser sortiert: erst Schotter, dann Kies, Sand und Staub. Das Eis dagegen sortiert nicht, in der Moräne liegt alles durcheinander. Daran erkennen Forscher, ob Eis oder Wasser am Werk war.',
        zh: '水会分选：先粗砾，再细砾、沙和粉尘。冰却不分选，冰碛里大小混杂。研究者由此判断是冰还是水的作用。',
        en: 'Water sorts: first coarse gravel, then gravel, sand and dust. Ice does not sort, in the moraine everything lies mixed up. This is how researchers tell whether ice or water was at work.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einer Kiesgrube liegen saubere Schichten aus Sand und Kies, nach Größe getrennt. Wer hat sie abgelagert?',
            zh: '采砂坑里有干净的沙层和砾石层，按大小分开。是谁沉积的？',
            en: 'In a gravel pit there are clean layers of sand and gravel, separated by size. What laid them down?'
          },
          options: [
            { de: 'fließendes Wasser', zh: '流水', en: 'flowing water' },
            { de: 'der Gletscher selbst', zh: '冰川本身', en: 'the glacier itself' },
            { de: 'ein Bergsturz', zh: '山体崩塌', en: 'a rock fall' }
          ],
          answer: 0,
          explain: { de: 'Nur Wasser und Wind sortieren nach Korngröße.', zh: '只有水和风才按颗粒大小分选。', en: 'Only water and wind sort by grain size.' }
        },
        {
          q: {
            de: 'Du suchst in Norddeutschland guten Ackerboden. Wo ist die Chance am größten?',
            zh: '你在德国北部找好的耕地。哪里机会最大？',
            en: 'You are looking for good farmland in northern Germany. Where is the chance greatest?'
          },
          options: [
            { de: 'auf dem Sander', zh: '冰水沉积平原', en: 'on the outwash plain' },
            { de: 'auf der Grundmoräne', zh: '底碛平原', en: 'on the ground moraine' },
            { de: 'auf der Endmoräne', zh: '终碛垄', en: 'on the end moraine' }
          ],
          answer: 1,
          explain: { de: 'Der Lehm dort hält Wasser und Nährstoffe.', zh: '那里的黏土能保存水分和养分。', en: 'The loam there holds water and nutrients.' }
        },
        {
          q: {
            de: 'Auf einem Feld liegt ein Granitblock, der nur in Schweden vorkommt. Wie kam er dorthin?',
            zh: '田里有一块只在瑞典才有的花岗岩。它怎么来的？',
            en: 'In a field lies a granite block of a kind found only in Sweden. How did it get there?'
          },
          options: [
            { de: 'durch einen Fluss', zh: '河流带来的', en: 'by a river' },
            { de: 'durch einen Vulkan', zh: '火山喷来的', en: 'by a volcano' },
            { de: 'im Eis', zh: '随冰而来', en: 'in the ice' }
          ],
          answer: 2,
          explain: { de: 'Solche Blöcke heißen Findlinge.', zh: '这种石块叫漂砾。', en: 'Such blocks are called erratics.' }
        }
      ]
    }
  ]
});
