/* L-C03 · Mitose / 有丝分裂 / Mitosis */
Lab.lesson({
  id: 'L-C03',
  requires: [{ src: 'sims/teilung3d.js', module: true }],
  sim: () => Sims.teilung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { art: 'mitose', p: 25, o: 0, reset: true, locked: ['p'] },
      text: {
        de: 'Du wächst, weil sich deine Zellen teilen. Dabei darf vom Bauplan nichts verloren gehen: Jede neue Zelle braucht die ganze [[dna]].\n\nDie DNA einer Zelle ist auf mehrere Fäden verteilt. Vor der Teilung wickelt sich jeder Faden zu einem kompakten Paket auf, dem [[chromosom]]. Der Mensch hat 46 davon. Unsere Modellzelle hat nur **4**: ein langes und ein kurzes Paar. Rot stammt von der Mutter, blau vom Vater.',
        zh: '你会长大，是因为细胞在分裂。这时蓝图一点也不能丢：每个新细胞都需要全部的[[dna]]。\n\n一个细胞的 DNA 分在好几条细丝上。分裂之前，每条细丝都缠绕成紧密的一团，叫做[[chromosom]]。人有 46 条。我们的模型细胞只有 **4** 条：长的一对，短的一对。红色来自母亲，蓝色来自父亲。',
        en: 'You grow because your cells divide. Nothing of the blueprint may be lost: each new cell needs all of the [[dna]].\n\nThe DNA of a cell is spread over several threads. Before the division each thread coils up into a compact package, the [[chromosom]]. Humans have 46 of them. Our model cell has only **4**: a long pair and a short pair. Red comes from the mother, blue from the father.'
      }
    },
    {
      type: 'explain',
      sim: { art: 'mitose', p: 30, o: 0, locked: [] },
      text: {
        de: 'Warum sehen die Chromosomen wie ein **X** aus? Die Zelle hat ihre DNA vorher verdoppelt. Jedes Chromosom besteht jetzt aus zwei völlig gleichen Hälften, den [[chromatid|Chromatiden]]. In der Mitte hängen sie noch zusammen.\n\nSchiebe den Regler ganz nach links. Dort ist die DNA ein loses Knäuel im Zellkern, und du kannst die Verdopplung sehen.',
        zh: '染色体为什么看起来像 **X**？因为细胞事先复制了 DNA。现在每条染色体由完全相同的两半组成，叫[[chromatid]]，中间还连在一起。\n\n把滑块推到最左边。那时 DNA 是细胞核里松散的一团，你可以看到它的复制。',
        en: 'Why do the chromosomes look like an **X**? The cell doubled its DNA beforehand. Each chromosome now consists of two completely equal halves, the [[chromatid]]s. They are still joined in the middle.\n\nMove the slider all the way to the left. There the DNA is a loose tangle in the nucleus, and you can see it being doubled.'
      }
    },
    {
      type: 'predict',
      sim: { art: 'mitose', p: 45, o: 0, hide: true, locked: ['p'] },
      text: {
        de: 'Die 4 Chromosomen mit je 2 gleichen Chromatiden stehen in der Mitte in einer Reihe. Von beiden Seiten setzen Fasern an. Was wandert gleich nach links und was nach rechts?',
        zh: '4 条染色体排在细胞中央，每条由 2 条相同的染色单体组成。纤维从两侧连上来。接下来什么移向左边，什么移向右边？',
        en: 'The 4 chromosomes, each with 2 equal chromatids, stand in a row in the middle. Fibres attach from both sides. What will move to the left and what to the right?'
      },
      options: [
        { de: '2 ganze Chromosomen nach links, 2 nach rechts', zh: '2 条完整的染色体向左，2 条向右', en: '2 whole chromosomes to the left, 2 to the right' },
        { de: 'die roten nach links, die blauen nach rechts', zh: '红色的向左，蓝色的向右', en: 'the red ones to the left, the blue ones to the right' },
        { de: 'von jedem Chromosom eine Hälfte nach links, eine nach rechts', zh: '每条染色体的一半向左，另一半向右', en: 'one half of each chromosome to the left, one to the right' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { art: 'mitose', p: 0, o: 0, reset: true, locked: [] },
      text: {
        de: 'Schiebe den Regler von 0 % bis 100 % und beobachte alle Abschnitte der [[mitose]].',
        zh: '把滑块从 0 % 移到 100 %，观察[[mitose]]的所有阶段。',
        en: 'Move the slider from 0 % to 100 % and watch all stages of [[mitose]].'
      },
      goal: s => ['inter', 'pro', 'meta', 'ana', 'telo'].every(x => s.seen.includes('m:' + x)) && s.p === 100,
      done: {
        de: 'Die Fasern ziehen die Chromatiden auseinander. Jede Seite bekommt von jedem Chromosom genau eine Kopie. Am Ende haben beide Zellen wieder 4 Chromosomen und denselben Bauplan.',
        zh: '纤维把染色单体拉开，每一侧正好得到每条染色体的一份拷贝。最后两个细胞都又有 4 条染色体，蓝图也相同。',
        en: 'The fibres pull the chromatids apart. Each side gets exactly one copy of every chromosome. In the end both cells have 4 chromosomes again and the same blueprint.'
      }
    },
    {
      type: 'predict',
      sim: { art: 'mitose', p: 100, o: 0, locked: ['p'] },
      text: {
        de: 'Eine menschliche Hautzelle hat 46 Chromosomen. Sie teilt sich durch Mitose. Wie viele Chromosomen hat jede der beiden neuen Zellen?',
        zh: '人的一个皮肤细胞有 46 条染色体。它进行有丝分裂。两个新细胞各有多少条染色体？',
        en: 'A human skin cell has 46 chromosomes. It divides by mitosis. How many chromosomes does each of the two new cells have?'
      },
      options: [{ de: '46', zh: '46', en: '46' }, { de: '23', zh: '23', en: '23' }, { de: '92', zh: '92', en: '92' }],
      answer: 0
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann wird die DNA verdoppelt?', zh: 'DNA 在什么时候复制？', en: 'When is the DNA doubled?' },
          options: [
            { de: 'während die Chromatiden auseinandergezogen werden', zh: '在染色单体被拉开的时候', en: 'while the chromatids are pulled apart' },
            { de: 'vor der Mitose, solange die DNA noch ein loses Knäuel ist', zh: '在有丝分裂之前，DNA 还是松散的一团时', en: 'before mitosis, while the DNA is still a loose tangle' },
            { de: 'in den beiden neuen Zellen nach der Teilung', zh: '分裂之后，在两个新细胞里', en: 'in the two new cells after the division' }
          ],
          answer: 1,
          explain: {
            de: 'Nur die lose DNA kann sich öffnen und abgelesen werden. Aufgewickelt wird sie erst danach.',
            zh: '只有松散的 DNA 才能打开、作为模板。之后它才缠绕起来。',
            en: 'Only the loose DNA can open and be copied. It is coiled up afterwards.'
          }
        },
        {
          q: {
            de: 'Eine Zelle teilt sich, danach teilen sich alle neuen Zellen wieder, insgesamt fünfmal nacheinander. Wie viele Zellen sind es dann?',
            zh: '一个细胞分裂，之后所有新细胞再分裂，一共连续分裂五次。这时有多少个细胞？',
            en: 'A cell divides, then all new cells divide again, five times in a row altogether. How many cells are there then?'
          },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '25', zh: '25', en: '25' }, { de: '32', zh: '32', en: '32' }],
          answer: 2,
          explain: { de: 'Jedes Mal verdoppelt sich die Zahl: 2, 4, 8, 16, 32.', zh: '每次数目加倍：2、4、8、16、32。', en: 'The number doubles each time: 2, 4, 8, 16, 32.' }
        },
        {
          q: {
            de: 'Warum ist es sinnvoll, dass sich die langen DNA-Fäden vor der Teilung aufwickeln?',
            zh: '分裂前，长长的 DNA 细丝缠绕起来有什么好处？',
            en: 'Why is it useful that the long DNA threads coil up before the division?'
          },
          options: [
            {
              de: 'Kurze, dicke Pakete lassen sich verteilen, ohne sich zu verheddern oder zu reißen.',
              zh: '又短又粗的小包容易分配，不会缠在一起或断开。',
              en: 'Short, thick packages can be shared out without tangling or tearing.'
            },
            { de: 'Aufgewickelt lässt sich die DNA schneller ablesen.', zh: '缠绕起来的 DNA 读得更快。', en: 'Coiled DNA can be read faster.' },
            { de: 'Dadurch werden es mehr Chromosomen.', zh: '这样染色体会变多。', en: 'This makes more chromosomes.' }
          ],
          answer: 0,
          explain: {
            de: 'Wie beim Umzug: Verpackt man alles in Kisten, geht nichts verloren. Ablesen kann man die verpackte DNA kaum.',
            zh: '就像搬家：东西装进箱子就不会丢。但打包好的 DNA 几乎无法读取。',
            en: 'As when moving house: if everything is packed in boxes, nothing gets lost. Packed DNA can hardly be read.'
          }
        }
      ]
    }
  ]
});
