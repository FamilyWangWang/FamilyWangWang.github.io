/* J-B07 · Fossilien: Leben aus Stein / 化石：石头里的生命 / Fossils: life in stone */
Lab.lesson({
  id: 'J-B07',
  requires: [{ src: 'sims/fossil3d.js', module: true }],
  sim: () => Sims.fossil3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'entstehen', stufe: 0, decke: 's', reset: true, locked: ['stufe', 'decke'] },
      text: {
        de: 'Das ist ein **Ammonit**, ein Verwandter der Tintenfische mit einer gedrehten Schale. Er lebte vor 180 Millionen Jahren im Meer, dort, wo heute Süddeutschland liegt.\n\nWie kommt er in einen Steinbruch auf der Schwäbischen Alb?',
        zh: '这是一只**菊石**，章鱼的亲戚，有卷曲的壳。1.8 亿年前，它生活在海里，那片海就在今天的德国南部。\n\n它是怎么跑到施瓦本山的采石场里去的？',
        en: 'This is an **ammonite**, a relative of the squids with a coiled shell. It lived in the sea 180 million years ago, where southern Germany lies today.\n\nHow did it get into a quarry in the hills of the Swabian Jura?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'entstehen', stufe: 0, decke: 's', reset: true, locked: ['decke'] },
      text: { de: 'Verfolge den Ammoniten vom Meer bis **heute**.', zh: '跟踪这只菊石，从大海直到**今天**。', en: 'Follow the ammonite from the sea to **today**.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('e:' + i + ':s')),
      done: {
        de: 'Schlamm deckt ihn zu, immer neue Schichten drücken darauf und werden zu Stein. Wasser bringt Minerale in die Schale. Später hebt sich das Land, und Regen trägt den Stein wieder ab.',
        zh: '泥盖住了它，一层层新的沉积压上来，变成岩石。水把矿物带进壳里。后来陆地抬升，雨水又把岩石磨去。',
        en: 'Mud covers it, ever new layers press on it and turn to stone. Water brings minerals into the shell. Later the land rises, and rain wears the rock away again.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'entstehen', stufe: 1, decke: 'l', hide: true, locked: ['stufe', 'decke'] },
      text: {
        de: 'Ein zweiter Ammonit stirbt, aber es fällt **kein Schlamm** auf ihn. Er bleibt jahrelang offen am Meeresboden liegen. Was findet man heute von ihm?',
        zh: '另一只菊石死了，但**没有泥**盖住它，好多年一直露在海底。今天能找到它的什么？',
        en: 'A second ammonite dies, but **no mud** falls on it. It lies open on the sea floor for years. What can be found of it today?'
      },
      options: [
        { de: 'das gleiche Fossil', zh: '同样的化石', en: 'the same fossil' },
        { de: 'ein besonders schönes Fossil', zh: '特别漂亮的化石', en: 'an especially beautiful fossil' },
        { de: 'nichts', zh: '什么也没有', en: 'nothing' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'entstehen', stufe: 0, decke: 'l', reset: true },
      text: {
        de: 'Prüfe, was **nach einigen Monaten** und was **heute** von ihm übrig ist.',
        zh: '看看**几个月后**和**今天**它还剩下什么。',
        en: 'Check what is left of it **after some months** and what is left **today**.'
      },
      goal: s => s.seen.includes('e:2:l') && s.seen.includes('e:4:l'),
      done: {
        de: 'Tiere und Bakterien fressen ihn, die Schale zerbricht und löst sich auf. So geht es fast allen Lebewesen. Fossilien sind deshalb seltene Glücksfälle, und die meisten stammen aus dem Meer, wo Schlamm auf den Boden sinkt.',
        zh: '动物和细菌把它吃掉，壳破碎、溶解。几乎所有生物都是这个下场。所以化石是罕见的幸运，而且大多来自海洋，因为那里不断有泥沉到海底。',
        en: 'Animals and bacteria eat it, the shell breaks and dissolves. This is what happens to almost all living things. Fossils are therefore rare strokes of luck, and most come from the sea, where mud sinks to the bottom.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schichten', schicht: 0, hide: true, locked: ['schicht'] },
      text: {
        de: 'In einer Felswand liegen fünf Schichten übereinander, ungestört seit ihrer Entstehung. In welcher steckt das **älteste** Fossil?',
        zh: '一面岩壁上有五层岩石，形成后从未被扰动。**最古老**的化石在哪一层？',
        en: 'Five layers lie on top of each other in a rock face, undisturbed since they formed. Which holds the **oldest** fossil?'
      },
      options: [
        { de: 'ganz oben', zh: '最上面', en: 'at the very top' },
        { de: 'ganz unten', zh: '最下面', en: 'at the very bottom' },
        { de: 'Das kann man nicht wissen.', zh: '没法知道。', en: 'You cannot know.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schichten', schicht: 0, reset: true },
      text: { de: 'Grabe dich von oben nach unten durch alle fünf Schichten.', zh: '从上到下挖过全部五层。', en: 'Dig down through all five layers from top to bottom.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('s:' + i)),
      done: {
        de: 'Je tiefer, desto älter, denn jede Schicht musste sich auf die vorige legen. Trilobiten starben vor 252 Millionen Jahren aus. Findest du einen, weißt du sofort: Dieser Stein ist mindestens so alt. Solche Tiere heißen **Leitfossilien**.',
        zh: '越深越古老，因为每一层都得落在前一层上面。三叶虫在 2.52 亿年前灭绝。如果你找到一只，马上就知道：这块石头至少有这么老。这样的动物叫**标准化石**。',
        en: 'The deeper, the older, because each layer had to settle on the one before. Trilobites died out 252 million years ago. If you find one, you know at once: this rock is at least that old. Such animals are called **index fossils**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'schichten', schicht: 2, locked: ['schicht'] },
      text: {
        de: 'Es gibt noch andere Fossilien als Schalen und Knochen: **Abdrücke** von Blättern, versteinerte **Fußspuren**, sogar versteinerten Kot. In **Bernstein**, dem Harz alter Bäume, stecken ganze Insekten, manchmal mit jedem Haar.\n\nUnd im Dauerfrostboden Sibiriens liegen Mammuts, die noch Fell haben.',
        zh: '除了壳和骨头，还有别的化石：树叶的**印痕**、变成石头的**脚印**，甚至粪便化石。在**琥珀**（古树的树脂）里能看到完整的昆虫，有时连每根毛都在。\n\n西伯利亚的永久冻土里还埋着带毛的猛犸象。',
        en: 'There are other fossils besides shells and bones: **imprints** of leaves, petrified **footprints**, even petrified dung. In **amber**, the resin of ancient trees, whole insects are trapped, sometimes with every hair.\n\nAnd in the permafrost of Siberia lie mammoths that still have their fur.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was muss geschehen, damit aus einem toten Tier ein Fossil werden kann?',
            zh: '死去的动物要成为化石，必须发生什么？',
            en: 'What must happen so that a dead animal can become a fossil?'
          },
          options: [
            { de: 'Es muss bald zugedeckt werden.', zh: '必须很快被盖住。', en: 'It must soon be covered.' },
            { de: 'Es muss lange in der Sonne liegen.', zh: '必须长时间晒太阳。', en: 'It must lie in the sun for a long time.' },
            { de: 'Es muss von anderen gefressen werden.', zh: '必须被别的动物吃掉。', en: 'It must be eaten by others.' }
          ],
          answer: 0,
          explain: {
            de: 'Unter Schlamm kommen kaum Fresser und kaum Sauerstoff hin.',
            zh: '在泥下面，几乎没有动物来吃，也几乎没有氧气。',
            en: 'Hardly any scavengers and hardly any oxygen get under the mud.'
          }
        },
        {
          q: {
            de: 'Auf einem Berg findet man versteinerte Muscheln. Was folgt daraus?',
            zh: '在一座山上找到了贝壳化石，说明什么？',
            en: 'Fossil mussels are found on a mountain. What follows from this?'
          },
          options: [
            { de: 'Muscheln konnten früher klettern.', zh: '贝类以前会爬山。', en: 'Mussels used to be able to climb.' },
            { de: 'Jemand hat sie dorthin getragen.', zh: '有人把它们搬上去的。', en: 'Someone carried them there.' },
            { de: 'Das Gestein entstand einmal am Meeresboden.', zh: '这些岩石曾在海底形成。', en: 'The rock once formed on the sea floor.' }
          ],
          answer: 2,
          explain: { de: 'Später wurde es durch Bewegungen der Erdplatten gehoben.', zh: '后来由于板块运动而抬升。', en: 'Later it was lifted by movements of the Earth’s plates.' }
        },
        {
          q: {
            de: 'Eine Schicht enthält Ammoniten. Sie liegt ungestört unter einer Schicht mit Mammutzähnen. Welche ist älter?',
            zh: '含有菊石的岩层位于含有猛犸象牙齿的岩层下面，未受扰动。哪一层更老？',
            en: 'A layer contains ammonites. It lies undisturbed below a layer with mammoth teeth. Which is older?'
          },
          options: [
            { de: 'die Schicht mit dem Mammut', zh: '有猛犸象的那层', en: 'the layer with the mammoth' },
            { de: 'die Schicht mit den Ammoniten', zh: '有菊石的那层', en: 'the layer with the ammonites' },
            { de: 'Beide sind gleich alt.', zh: '一样老。', en: 'Both are the same age.' }
          ],
          answer: 1,
          explain: { de: 'Unten liegt, was zuerst da war.', zh: '先形成的在下面。', en: 'What was there first lies at the bottom.' }
        }
      ]
    }
  ]
});
