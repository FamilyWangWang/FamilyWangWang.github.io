/* IN-C09 · Der volle Rucksack: gierig oder schlau? / 装满背包：贪心还是聪明？ / The full rucksack: greedy or clever? */
Lab.lesson({
  id: 'IN-C09',
  requires: [{ src: 'sims/ruck3d.js', module: true }],
  sim: () => Sims.ruck3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'pack', reset: true, locked: ['d0', 'd1', 'd2', 'd3', 'gier'] },
      text: {
        de: 'Du darfst auf dem Flohmarkt so viel mitnehmen, wie in deinen Rucksack passt. Er trägt höchstens **10 kg**. Jedes Ding hat ein Gewicht und einen Wert.\n\nWas packst du ein, damit der Wert möglichst groß wird? Halbe Sachen gibt es nicht: ganz oder gar nicht.',
        zh: '在跳蚤市场上，背包能装多少你就可以拿多少。背包最多承重 **10 kg**。每件物品都有重量和价值。\n\n装什么才能让总价值最大？不能只拿半件：要么整件拿，要么不拿。',
        en: 'At the flea market you may take as much as fits into your rucksack. It carries at most **10 kg**. Every thing has a weight and a value.\n\nWhat do you pack to make the value as large as possible? There are no half things: all or nothing.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pack', reset: true, locked: ['gier'] },
      text: {
        de: 'Probiere aus, bis du mindestens **45 €** im Rucksack hast, ohne ihn zu überladen.',
        zh: '多试几次，直到背包里至少有 **45 欧元**的东西，而且不超重。',
        en: 'Try things out until you have at least **€45** in the rucksack without overloading it.'
      },
      goal: s => s.seen.includes('w:47'),
      done: {
        de: 'Laptop und Werkzeug: 5 + 5 = 10 kg und 24 + 23 = **47 €**. Mehr geht nicht. Die wertvolle Kamera bleibt zu Hause!',
        zh: '笔记本电脑加工具：5 + 5 = 10 kg，24 + 23 = **47 欧元**。不可能更多了。最值钱的相机反而留下！',
        en: 'Laptop and tools: 5 + 5 = 10 kg and 24 + 23 = **€47**. More is impossible. The valuable camera stays behind!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pack', hide: true, reset: true, locked: ['d0', 'd1', 'd2', 'd3', 'gier'] },
      text: {
        de: 'Der Computer packt **gierig**: Er nimmt immer das Ding mit dem höchsten Wert **pro Kilogramm**, das noch hineinpasst. Kamera 5,0 €, Laptop 4,8 €, Werkzeug 4,6 €, Buch 3,0 €. Welchen Wert schafft er?',
        zh: '计算机**贪心地**装：每次都拿还装得下的、**每千克**价值最高的物品。相机 5.0 欧元，笔记本 4.8，工具 4.6，书 3.0。它能装到多少价值？',
        en: 'The computer packs **greedily**: it always takes the thing with the highest value **per kilogram** that still fits. Camera €5.0, laptop €4.8, tools €4.6, book €3.0. Which value does it reach?'
      },
      options: [
        { de: '54 €: Kamera und Laptop', zh: '54 欧元：相机和笔记本', en: '€54: camera and laptop' },
        { de: '47 €: Laptop und Werkzeug', zh: '47 欧元：笔记本和工具', en: '€47: laptop and tools' },
        { de: '39 €: Kamera und Buch', zh: '39 欧元：相机和书', en: '€39: camera and book' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'pack', reset: true, locked: ['d0', 'd1', 'd2', 'd3'] },
      text: { de: 'Lass den Computer **gierig packen**.', zh: '让计算机**贪心装包**。', en: 'Let the computer **pack greedily**.' },
      goal: s => s.seen.includes('gier'),
      done: {
        de: 'Nach der Kamera sind noch 4 kg frei. Laptop und Werkzeug passen nicht mehr, nur das Buch. 1 kg bleibt leer, und es sind nur **39 €**. Der erste Griff sah gut aus und hat das Beste verbaut.',
        zh: '装了相机后只剩 4 kg。笔记本和工具都装不下，只能装书。还空着 1 kg，总共只有 **39 欧元**。第一步看起来很好，却堵死了最好的方案。',
        en: 'After the camera 4 kg are still free. Laptop and tools no longer fit, only the book. 1 kg stays empty, and it is only **€39**. The first choice looked good and blocked the best one.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'alle', m: 0, hide: true, locked: ['m'] },
      text: {
        de: 'Sicher geht man, wenn man **alle** Auswahlen prüft. Jedes Ding ist drin oder draußen. Bei 4 Dingen sind das 2 · 2 · 2 · 2 = 16 Auswahlen. Wie viele sind es bei **20** Dingen?',
        zh: '要万无一失，就得检查**所有**组合。每件物品要么装，要么不装。4 件物品有 2 · 2 · 2 · 2 = 16 种组合。**20** 件有多少种？',
        en: 'You are on the safe side if you check **all** selections. Every thing is in or out. With 4 things that makes 2 · 2 · 2 · 2 = 16 selections. How many are there with **20** things?'
      },
      options: [
        { de: '80, fünfmal so viele', zh: '80 种，五倍', en: '80, five times as many' },
        { de: 'über eine Million', zh: '一百多万种', en: 'over a million' },
        { de: '400', zh: '400 种', en: '400' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'alle', m: 0, reset: true },
      text: {
        de: 'Geh alle 16 Auswahlen durch, bis zur letzten. Welche ist die beste?',
        zh: '把 16 种组合全部走一遍，直到最后一种。哪种最好？',
        en: 'Go through all 16 selections to the last one. Which is the best?'
      },
      goal: s => s.seen.includes('m:6') && s.seen.includes('m:15'),
      done: {
        de: '16 sind schnell geprüft, und Nummer 7 mit 47 € gewinnt sicher. Aber jedes weitere Ding **verdoppelt** die Arbeit: 20 Dinge ergeben 1 048 576 Auswahlen, 60 Dinge schon über eine Trillion.',
        zh: '16 种很快就查完，第 7 种以 47 欧元稳赢。但每多一件物品，工作量就**翻倍**：20 件有 1 048 576 种，60 件就超过 100 亿亿种。',
        en: '16 are quickly checked, and number 7 with €47 wins for certain. But every further thing **doubles** the work: 20 things give 1,048,576 selections, 60 things already over a billion billion.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'pack', reset: true },
      text: {
        de: 'Zwischen „schnell, aber ungenau“ und „sicher, aber langsam“ gibt es einen Trick: Man löst zuerst **kleine Rucksäcke** mit 1 kg, 2 kg, 3 kg und schreibt die Ergebnisse in eine Tabelle. Jeder größere baut darauf auf. Das heißt **dynamische Programmierung**.\n\nSolche Aufgaben stellen sich beim Beladen von Lastwagen, bei Werbeplätzen und beim Zuschneiden von Blech.',
        zh: '在“快但不准”和“准但很慢”之间有个诀窍：先解决 1 kg、2 kg、3 kg 的**小背包**，把结果记在表里，更大的背包就在此基础上计算。这叫**动态规划**。\n\n给卡车装货、安排广告位、切割钢板时，都会遇到这类问题。',
        en: 'Between "fast but imprecise" and "certain but slow" there is a trick: you first solve **small rucksacks** with 1 kg, 2 kg, 3 kg and write the results into a table. Every larger one builds on these. This is called **dynamic programming**.\n\nSuch tasks arise when loading lorries, with advertising slots and when cutting sheet metal.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was macht ein **gieriges** Verfahren?', zh: '**贪心**算法怎样做？', en: 'What does a **greedy** method do?' },
          options: [
            { de: 'Es nimmt in jedem Schritt, was gerade am besten aussieht.', zh: '每一步都选当下看起来最好的。', en: 'At every step it takes what looks best at the moment.' },
            { de: 'Es prüft alle Möglichkeiten.', zh: '检查所有可能。', en: 'It checks all possibilities.' },
            { de: 'Es nimmt immer das Schwerste.', zh: '总是拿最重的。', en: 'It always takes the heaviest thing.' }
          ],
          answer: 0,
          explain: { de: 'Es überlegt nicht, was es sich damit verbaut.', zh: '它不考虑这样会堵死什么。', en: 'It does not consider what it blocks by doing so.' }
        },
        {
          q: { de: 'Wie viele Auswahlen gibt es bei 6 Dingen?', zh: '6 件物品有多少种组合？', en: 'How many selections are there with 6 things?' },
          options: [{ de: '12', zh: '12', en: '12' }, { de: '36', zh: '36', en: '36' }, { de: '64', zh: '64', en: '64' }],
          answer: 2,
          explain: {
            de: '2 · 2 · 2 · 2 · 2 · 2 = 64, die leere Auswahl mitgezählt.',
            zh: '2 · 2 · 2 · 2 · 2 · 2 = 64，什么都不装也算一种。',
            en: '2 · 2 · 2 · 2 · 2 · 2 = 64, counting the empty selection.'
          }
        },
        {
          q: {
            de: 'Ein Rucksack trägt 4 kg. Es gibt: 3 kg für 9 €, 2 kg für 5 €, 2 kg für 5 €. Was ist am besten?',
            zh: '背包承重 4 kg。有：3 kg 值 9 欧元，2 kg 值 5 欧元，2 kg 值 5 欧元。怎样最好？',
            en: 'A rucksack carries 4 kg. There are: 3 kg for €9, 2 kg for €5, 2 kg for €5. What is best?'
          },
          options: [
            { de: 'das Ding mit 3 kg', zh: '3 kg 的那件', en: 'the thing of 3 kg' },
            { de: 'die beiden Dinge mit 2 kg', zh: '两件 2 kg 的', en: 'the two things of 2 kg' },
            { de: 'alle drei', zh: '三件都拿', en: 'all three' }
          ],
          answer: 1,
          explain: {
            de: '5 + 5 = 10 € schlagen 9 €, obwohl das andere pro kg mehr wert ist.',
            zh: '5 + 5 = 10 欧元，超过 9 欧元，虽然另一件每 kg 更值钱。',
            en: '5 + 5 = €10 beat €9, although the other one is worth more per kg.'
          }
        }
      ]
    }
  ]
});
