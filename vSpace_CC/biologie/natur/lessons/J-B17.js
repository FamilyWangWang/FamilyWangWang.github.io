/* J-B17 · Wer ist das? Tiere bestimmen mit einem Schlüssel / 这是谁？用检索表鉴定动物 / Who is this? Identifying animals with a key */
Lab.lesson({
  id: 'J-B17',
  requires: [{ src: 'sims/schluessel3d.js', module: true }],
  sim: () => Sims.schluessel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { tier: 'kaefer', pfad: '', reset: true, locked: ['ja', 'nein', 'zur'] },
      text: {
        de: 'Unter einem Stein hast du ein kleines Tier gefunden. Wie heißt es? Bilder durchblättern dauert lange. Forscherinnen und Forscher benutzen einen **Bestimmungsschlüssel**.\n\nEr stellt eine Frage nach der anderen, und jede hat genau **zwei** mögliche Antworten. Am Ende steht ein Name. Unser Schlüssel kennt acht Tiere.',
        zh: '你在石头下发现了一只小动物。它叫什么？一张张翻图片太慢了。研究人员用的是**检索表**。\n\n它一个接一个地提问，每个问题正好有**两种**回答，走到最后就是名字。我们的检索表里有八种动物。',
        en: 'Under a stone you have found a small animal. What is it called? Leafing through pictures takes long. Researchers use an **identification key**.\n\nIt asks one question after another, and each has exactly **two** possible answers. At the end there is a name. Our key knows eight animals.'
      }
    },
    {
      type: 'task',
      sim: { tier: 'kaefer', pfad: '', reset: true },
      text: {
        de: '**Fund 1.** Drehe das Modell, sieh genau hin und beantworte die Fragen.',
        zh: '**发现 1。** 转动模型，仔细观察，然后回答问题。',
        en: '**Find 1.** Turn the model, look closely and answer the questions.'
      },
      goal: s => s.seen.includes('ziel:kaefer:kaefer'),
      done: {
        de: 'Ein **Käfer**: sechs Beine und zwei harte Flügeldecken, die sich in der Mitte treffen. Darunter liegen die eigentlichen Flügel.',
        zh: '是**甲虫**：六条腿，两片硬鞘翅在中间合拢，真正用来飞的翅膀藏在下面。',
        en: 'A **beetle**: six legs and two hard wing covers that meet in the middle. The real wings lie underneath.'
      }
    },
    {
      type: 'task',
      sim: { tier: 'spinne', pfad: '', reset: true },
      text: { de: '**Fund 2.** Zähle die Beine sorgfältig.', zh: '**发现 2。** 仔细数一数腿。', en: '**Find 2.** Count the legs carefully.' },
      goal: s => s.seen.includes('ziel:spinne:spinne'),
      done: {
        de: 'Acht Beine: eine **Spinne**, also kein Insekt. Insekten haben immer sechs Beine. Dieses Merkmal ist zuverlässig, weil es bei jedem gesunden Tier der Gruppe gleich ist.',
        zh: '八条腿：是**蜘蛛**，不是昆虫。昆虫总是六条腿。这个特征很可靠，因为这一类中每只健康的动物都一样。',
        en: 'Eight legs: a **spider**, so not an insect. Insects always have six legs. This feature is reliable because it is the same for every healthy animal of the group.'
      }
    },
    {
      type: 'predict',
      sim: { tier: 'spinne', pfad: '', reset: true, locked: ['ja', 'nein', 'zur'] },
      text: { de: 'Welche Frage taugt am besten für einen Bestimmungsschlüssel?', zh: '下面哪个问题最适合放进检索表？', en: 'Which question is best for an identification key?' },
      options: [
        { de: 'Ist das Tier ziemlich groß?', zh: '这动物算大吗？', en: 'Is the animal rather large?' },
        { de: 'Hat das Tier genau 6 Beine?', zh: '这动物正好有 6 条腿吗？', en: 'Does the animal have exactly 6 legs?' },
        { de: 'Sieht das Tier gefährlich aus?', zh: '这动物看起来危险吗？', en: 'Does the animal look dangerous?' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { tier: 'assel', pfad: '', reset: true },
      text: {
        de: 'Genau: Beine kann jeder zählen, „groß“ versteht jeder anders.\n\n**Fund 3.** Es saß unter feuchtem Laub.',
        zh: '没错：腿谁都会数，“大”却人人理解不同。\n\n**发现 3。** 它待在潮湿的落叶下面。',
        en: 'Exactly: anyone can count legs, but everyone understands “large” differently.\n\n**Find 3.** It was sitting under damp leaves.'
      },
      goal: s => s.seen.includes('ziel:assel:assel'),
      done: {
        de: 'Sieben Beinpaare, also 14 Beine: eine **Assel**. Sie ist mit Krebsen verwandt und atmet zum Teil noch mit Kiemen. Darum braucht sie es feucht.',
        zh: '七对腿，共 14 条：是**鼠妇**。它是虾蟹的亲戚，有一部分还用鳃呼吸，所以喜欢潮湿。',
        en: 'Seven pairs of legs, so 14 legs: a **woodlouse**. It is related to crabs and still breathes partly with gills. That is why it needs dampness.'
      }
    },
    {
      type: 'predict',
      sim: { tier: 'ameise', pfad: '', reset: true, locked: ['ja', 'nein', 'zur'] },
      text: {
        de: 'Jemand bestimmt eine Ameise, verzählt sich und sagt bei „genau 6 Beine?“ **nein**. Alle späteren Fragen beantwortet er oder sie richtig. Was kommt heraus?',
        zh: '有人鉴定一只蚂蚁时数错了，在“正好 6 条腿吗？”这里答了**否**。后面的问题都答对了。结果会怎样？',
        en: 'Someone identifies an ant, miscounts and answers **no** to “exactly 6 legs?”. They answer all later questions correctly. What is the result?'
      },
      options: [
        { de: 'trotzdem Ameise', zh: '仍然是蚂蚁', en: 'still ant' },
        { de: 'gar kein Name', zh: '得不到任何名字', en: 'no name at all' },
        { de: 'ein falscher Name', zh: '一个错误的名字', en: 'a wrong name' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { tier: 'ameise', pfad: 'jnnn', reset: true },
      text: {
        de: 'Hier endete der falsche Weg: bei der Assel. Ein Schlüssel merkt keinen Fehler. Deshalb vergleicht man das Ergebnis am Schluss immer mit dem Tier.\n\nGeh zurück und bestimme die **Ameise** richtig.',
        zh: '错误的路走到了这里：鼠妇。检索表自己发现不了错误，所以最后总要把结果和动物对照一下。\n\n从头再来，把**蚂蚁**正确地鉴定出来。',
        en: 'This is where the wrong way ended: at the woodlouse. A key does not notice a mistake. That is why one always compares the result with the animal at the end.\n\nGo back and identify the **ant** correctly.'
      },
      goal: s => s.seen.includes('ziel:ameise:ameise'),
      done: {
        de: 'Drei Fragen haben gereicht. Die Arbeiterinnen der Ameisen haben keine Flügel, ihr Körper hat eine schmale Taille.',
        zh: '三个问题就够了。工蚁没有翅膀，身体中间有细细的“腰”。',
        en: 'Three questions were enough. Worker ants have no wings, and their body has a narrow waist.'
      }
    },
    {
      type: 'task',
      sim: { tier: 'skorpion', pfad: '', reset: true },
      text: {
        de: '**Fund 4**, von einer Reise ans Mittelmeer. Geh auch damit ehrlich durch den Schlüssel.',
        zh: '**发现 4**，来自地中海之旅。同样老老实实地走一遍检索表。',
        en: '**Find 4**, from a trip to the Mediterranean. Go honestly through the key with it too.'
      },
      goal: s => s.seen.includes('ziel:skorpion:spinne'),
      done: {
        de: '„Spinne“? Das Tier hat Scheren und einen Stachel: ein **Skorpion**. Er kommt in unserem Schlüssel nicht vor. Ein Schlüssel findet nur Arten, für die er gemacht wurde. Immerhin: Skorpione und Spinnen sind tatsächlich nahe verwandt.',
        zh: '“蜘蛛”？可它有钳子和毒刺：是**蝎子**。我们的检索表里没有它。检索表只能找出为它编写的那些种类。不过蝎子和蜘蛛确实是近亲。',
        en: '“Spider”? The animal has pincers and a sting: a **scorpion**. It does not occur in our key. A key only finds species it was made for. Still, scorpions and spiders really are close relatives.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Tier hat keine Beine und trägt ein Haus. Was sagt unser Schlüssel?',
            zh: '一种动物没有腿，背着壳。我们的检索表会说它是什么？',
            en: 'An animal has no legs and carries a shell. What does our key say?'
          },
          options: [{ de: 'Regenwurm', zh: '蚯蚓', en: 'earthworm' }, { de: 'Schnecke', zh: '蜗牛', en: 'snail' }, { de: 'Assel', zh: '鼠妇', en: 'woodlouse' }],
          answer: 1,
          explain: { de: 'Beine: nein. Haus: ja.', zh: '腿：否。壳：是。', en: 'Legs: no. Shell: yes.' }
        },
        {
          q: {
            de: 'Wie viele Ja-Nein-Fragen reichen im besten Fall, um 8 Tiere sicher zu unterscheiden?',
            zh: '要可靠地区分 8 种动物，安排得最好时每次问几个是非问题就够？',
            en: 'How many yes-no questions are enough in the best case to tell 8 animals apart with certainty?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }],
          answer: 0,
          explain: { de: 'Jede Frage halbiert die Auswahl: 8, 4, 2, 1.', zh: '每问一次，范围减半：8、4、2、1。', en: 'Each question halves the choice: 8, 4, 2, 1.' }
        },
        {
          q: { de: 'Du findest eine Spinne, der ein Bein fehlt. Was ist klug?', zh: '你发现一只少了一条腿的蜘蛛。怎样做才聪明？', en: 'You find a spider with one leg missing. What is wise?' },
          options: [
            { de: '7 Beine zählen und so weitergehen', zh: '数出 7 条腿就照这样继续', en: 'count 7 legs and go on like that' },
            { de: 'das Tier nicht bestimmen', zh: '不鉴定这只动物', en: 'not identify the animal' },
            { de: 'nach der Lücke sehen und mehrere Merkmale prüfen', zh: '看清缺口，再检查几个特征', en: 'look for the gap and check several features' }
          ],
          answer: 2,
          explain: { de: 'Auf ein einziges Merkmal sollte man sich nie verlassen.', zh: '永远不要只靠一个特征。', en: 'One should never rely on a single feature.' }
        }
      ]
    }
  ]
});
