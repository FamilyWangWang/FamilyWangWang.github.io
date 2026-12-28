/* L-D11 · Zellzyklus und Krebs: wenn Bremsen versagen / 细胞周期与癌症：当刹车失灵 / Cell cycle and cancer: when brakes fail */
Lab.lesson({
  id: 'L-D11',
  requires: [{ src: 'sims/zyklus3d.js', module: true }],
  sim: () => Sims.zyklus3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'uhr', h: 0, schaden: false, reset: true, locked: ['h', 'schaden'] },
      text: {
        de: 'Eine Zelle, die sich teilt, durchläuft immer dieselbe Runde, den **Zellzyklus**. Hier dauert er 24 Stunden.\n\n**G1**: Die Zelle wächst. **S**: Sie kopiert ihre [[dna|DNA]]. **G2**: Sie prüft die Kopie. **M**: Sie teilt sich, das ist die [[mitose|Mitose]].\n\nDie meisten Körperzellen machen allerdings Pause. Nervenzellen teilen sich gar nicht mehr, Darmzellen fast täglich.',
        zh: '分裂的细胞总是走同样的一圈，叫**细胞周期**。这里一圈是 24 小时。\n\n**G1**：细胞生长。**S**：复制 [[dna|DNA]]。**G2**：检查拷贝。**M**：分裂，也就是[[mitose|有丝分裂]]。\n\n不过大多数体细胞都在休息。神经细胞不再分裂，肠道细胞几乎每天都分裂。',
        en: 'A cell that divides always goes through the same round, the **cell cycle**. Here it takes 24 hours.\n\n**G1**: the cell grows. **S**: it copies its [[dna|DNA]]. **G2**: it checks the copy. **M**: it divides, that is [[mitose|mitosis]].\n\nMost body cells take a break, however. Nerve cells no longer divide at all, gut cells almost daily.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'uhr', h: 0, schaden: false, reset: true, locked: ['schaden'] },
      text: {
        de: 'Lass die Zelle einmal ganz herumlaufen. Beobachte die DNA-Menge.',
        zh: '让细胞走完一整圈，观察 DNA 的量。',
        en: 'Let the cell go round once completely. Watch the amount of DNA.'
      },
      goal: s => ['p:G1', 'p:S', 'p:G2', 'p:M'].every(x => s.seen.includes(x)),
      done: {
        de: 'In der S-Phase verdoppelt sich die DNA von 1 auf 2. Bei der Teilung bekommt jede Tochterzelle wieder 1. Die sichtbare Mitose ist mit einer Stunde nur ein kleiner Teil des Zyklus.',
        zh: '在 S 期，DNA 从 1 加倍到 2。分裂后每个子细胞又得到 1。看得见的有丝分裂只有一小时，是周期的一小部分。',
        en: 'In the S phase the DNA doubles from 1 to 2. In the division each daughter cell gets 1 again. The visible mitosis, one hour, is only a small part of the cycle.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'uhr', h: 6, schaden: true, reset: true, locked: ['schaden'] },
      text: {
        de: 'Jetzt hat UV-Licht die DNA beschädigt (gelber Punkt). Versuche, die Zelle bis zur Teilung zu bringen.',
        zh: '现在紫外线损伤了 DNA（黄点）。试着让细胞走到分裂。',
        en: 'Now UV light has damaged the DNA (yellow dot). Try to bring the cell to division.'
      },
      goal: s => s.seen.includes('halt'),
      done: {
        de: 'Es geht nicht. Ein Wächterprotein namens **p53** hält den Zyklus an, bevor der Schaden kopiert wird. Gelingt die Reparatur, geht es weiter. Misslingt sie, tötet sich die Zelle selbst. In etwa der Hälfte aller Krebserkrankungen ist gerade dieser Wächter defekt.',
        zh: '过不去。一种名叫 **p53** 的守卫蛋白在损伤被复制之前就让周期停下。修复成功，就继续走；修复失败，细胞会自我了断。大约一半的癌症中，坏掉的正是这个守卫。',
        en: 'It does not work. A guardian protein called **p53** stops the cycle before the damage is copied. If the repair succeeds, it goes on. If it fails, the cell kills itself. In about half of all cancers it is precisely this guardian that is defective.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schale', d: 0, krank: false, hide: true, reset: true, locked: ['d', 'krank'] },
      text: {
        de: '10 gesunde Hautzellen liegen in einer Schale mit genug Nahrung. Sie teilen sich einmal am Tag. In eine Schicht passen 640 Zellen. Was geschieht nach 6 Tagen, wenn die Schale voll ist?',
        zh: '培养皿里有 10 个正常的皮肤细胞，营养充足，每天分裂一次。单层可以容纳 640 个。6 天后长满时会怎样？',
        en: '10 healthy skin cells lie in a dish with enough food. They divide once a day. 640 cells fit into one layer. What happens after 6 days when the dish is full?'
      },
      options: [
        { de: 'Sie wachsen in Schichten übereinander weiter.', zh: '一层叠一层继续生长。', en: 'They go on growing in layers on top of each other.' },
        { de: 'Sie hören auf, sich zu teilen.', zh: '停止分裂。', en: 'They stop dividing.' },
        { de: 'Sie sterben alle ab.', zh: '全部死亡。', en: 'They all die.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schale', d: 0, krank: false, reset: true },
      text: {
        de: 'Lass 9 Tage vergehen, erst mit gesunden Zellen, dann mit ausgefallenen Bremsen.',
        zh: '让 9 天过去：先用正常细胞，再用刹车失灵的细胞。',
        en: 'Let 9 days pass, first with healthy cells, then with failed brakes.'
      },
      goal: s => s.seen.includes('d:90') && s.seen.includes('d:91'),
      done: {
        de: 'Gesunde Zellen spüren ihre Nachbarn und halten bei 640 an. Krebszellen achten nicht darauf: 5120 Zellen türmen sich übereinander. Sie teilen sich nicht unbedingt schneller. Sie hören nur **nicht mehr auf**.',
        zh: '正常细胞能感觉到邻居，停在 640 个。癌细胞不理会这些：5120 个细胞堆叠起来。它们未必分裂得更快，只是**停不下来**。',
        en: 'Healthy cells feel their neighbours and stop at 640. Cancer cells pay no attention: 5120 cells pile up. They do not necessarily divide faster. They just **no longer stop**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'treffer', k: 1, reset: true },
      text: {
        de: 'Krebs braucht mehrere Schäden in **derselben** Zelle. Die roten Punkte zeigen, wie häufig Darmkrebs in jedem Alter ist (gerundet). Stelle die Zahl der nötigen Treffer so ein, dass die Kurve dazu passt.',
        zh: '癌症需要**同一个**细胞里发生多次损伤。红点表示各年龄段肠癌的发病率（取整）。调节所需的突变次数，让曲线与之吻合。',
        en: 'Cancer needs several kinds of damage in the **same** cell. The red dots show how frequent bowel cancer is at each age (rounded). Set the number of hits needed so that the curve fits.'
      },
      goal: s => s.seen.includes('k:6'),
      done: {
        de: 'Mit einem Treffer wäre Krebs in jedem Alter gleich häufig. Die Daten passen zu etwa **sechs**: Doppeltes Alter bedeutet 2⁵ = 32-mal so viele Fälle. So viele Zufälle brauchen Zeit. Darum ist Krebs vor allem eine Krankheit des Alters. Rauchen und Sonnenbrand bringen zusätzliche Treffer.',
        zh: '如果一次突变就够，各年龄的发病率应该相同。数据符合大约**六次**：年龄加倍，病例变成 2⁵ = 32 倍。这么多巧合需要时间，所以癌症主要是老年病。吸烟和晒伤会带来额外的突变。',
        en: 'With one hit cancer would be equally frequent at every age. The data fit about **six**: twice the age means 2⁵ = 32 times as many cases. So many chance events take time. That is why cancer is mainly a disease of old age. Smoking and sunburn bring additional hits.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Zelle hat 1,5-mal so viel DNA wie direkt nach der Teilung. In welcher Phase ist sie?',
            zh: '一个细胞的 DNA 是刚分裂后的 1.5 倍。它处于哪个时期？',
            en: 'A cell has 1.5 times as much DNA as directly after division. In which phase is it?'
          },
          options: [
            { de: 'in der G1-Phase', zh: 'G1 期', en: 'in the G1 phase' },
            { de: 'in der G2-Phase', zh: 'G2 期', en: 'in the G2 phase' },
            { de: 'in der S-Phase', zh: 'S 期', en: 'in the S phase' }
          ],
          answer: 2,
          explain: { de: 'Nur beim Kopieren liegt die Menge zwischen 1 und 2.', zh: '只有在复制时，含量才介于 1 和 2 之间。', en: 'Only during copying does the amount lie between 1 and 2.' }
        },
        {
          q: {
            de: 'Viele Chemotherapien treffen Zellen, die gerade DNA kopieren. Warum fallen dabei oft die Haare aus?',
            zh: '许多化疗药物打击正在复制 DNA 的细胞。为什么常常会掉头发？',
            en: 'Many chemotherapies hit cells that are just copying DNA. Why does hair often fall out?'
          },
          options: [
            { de: 'Haarwurzelzellen teilen sich besonders oft.', zh: '发根细胞分裂得特别频繁。', en: 'Hair root cells divide especially often.' },
            { de: 'Haare bestehen aus Krebszellen.', zh: '头发由癌细胞组成。', en: 'Hair consists of cancer cells.' },
            { de: 'Das Mittel wirkt nur auf der Haut.', zh: '药物只作用于皮肤。', en: 'The drug works only on the skin.' }
          ],
          answer: 0,
          explain: {
            de: 'Das Mittel unterscheidet nicht zwischen kranken und gesunden Zellen, die sich teilen.',
            zh: '药物分不清正在分裂的是病变细胞还是正常细胞。',
            en: 'The drug does not distinguish between ill and healthy cells that divide.'
          }
        },
        {
          q: {
            de: 'Eine Krebsart braucht 4 Treffer, ihre Häufigkeit wächst mit Alter³. Wie viel häufiger ist sie mit 60 als mit 30 Jahren?',
            zh: '某种癌症需要 4 次突变，发病率与年龄的三次方成正比。60 岁时是 30 岁时的多少倍？',
            en: 'One type of cancer needs 4 hits, its frequency grows with age³. How many times more frequent is it at 60 than at 30?'
          },
          options: [{ de: '2-mal', zh: '2 倍', en: '2 times' }, { de: '8-mal', zh: '8 倍', en: '8 times' }, { de: '16-mal', zh: '16 倍', en: '16 times' }],
          answer: 1,
          explain: { de: '(60 / 30)³ = 2³ = 8', zh: '(60 / 30)³ = 2³ = 8', en: '(60 / 30)³ = 2³ = 8' }
        }
      ]
    }
  ]
});
