/* Y-C09 · Schwangerschaft: neun Monate in der Gebärmutter / 怀孕：在子宫里的九个月 / Pregnancy: nine months in the womb */
Lab.lesson({
  id: 'Y-C09',
  requires: [{ src: 'sims/schwanger3d.js', module: true }],
  sim: () => Sims.schwanger3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wachsen', stufe: 0, reset: true, locked: ['stufe'] },
      text: {
        de: 'Eine Eizelle und eine Samenzelle verschmelzen zu **einer** Zelle. Sie teilt sich immer wieder, wandert in die **Gebärmutter** und nistet sich dort ein.\n\nÄrzte zählen die Wochen ab der letzten Regelblutung, also etwa zwei Wochen vor der Befruchtung. In Woche 4 ist der Keim so klein wie ein Mohnkorn.',
        zh: '一个卵细胞和一个精子融合成**一个**细胞。它不断分裂，进入**子宫**，在那里着床。\n\n医生从最后一次月经算起，比受精早约两周。第 4 周时，胚胎只有一粒罂粟籽那么大。',
        en: 'An egg cell and a sperm cell fuse into **one** cell. It divides again and again, moves into the **womb** and settles there.\n\nDoctors count the weeks from the last period, about two weeks before fertilisation. In week 4 the embryo is as small as a poppy seed.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wachsen', stufe: 0, reset: true },
      text: {
        de: 'Lass das Kind wachsen: von Woche 4 bis zur Geburt in Woche 40. Vergleiche **Woche 12** und **Woche 40**.',
        zh: '让胎儿长大：从第 4 周到第 40 周出生。比较**第 12 周**和**第 40 周**。',
        en: 'Let the child grow: from week 4 to birth in week 40. Compare **week 12** and **week 40**.'
      },
      goal: s => s.seen.includes('w:2') && s.seen.includes('w:5'),
      done: {
        de: 'In Woche 12 ist das Kind erst 6 cm groß, aber alle Organe sind schon angelegt, und das Herz schlägt seit Wochen. Danach heißt es vor allem wachsen: von 14 g auf etwa 3400 g, also fast das 250-Fache.',
        zh: '第 12 周时胎儿只有 6 cm，但所有器官都已成形，心脏也跳了好几周。之后主要就是长大：从 14 g 到约 3400 g，将近 250 倍。',
        en: 'In week 12 the child is only 6 cm long, but all the organs are already laid out and the heart has been beating for weeks. After that it is mainly growing: from 14 g to about 3400 g, almost 250-fold.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'plazenta', stoff: 'z', hide: true, locked: ['stoff'] },
      text: {
        de: 'Das Kind atmet nicht selbst, es schwimmt im Fruchtwasser. Sauerstoff bekommt es über die Nabelschnur aus der **Plazenta**. Fließt dabei das Blut der Mutter durch das Kind?',
        zh: '胎儿漂在羊水里，自己不呼吸，氧气从**胎盘**经脐带送来。母亲的血液会流过胎儿的身体吗？',
        en: 'The child does not breathe by itself, it floats in amniotic fluid. It gets oxygen from the **placenta** through the umbilical cord. Does the mother’s blood flow through the child?'
      },
      options: [
        { de: 'Ja, beide haben denselben Kreislauf.', zh: '会，两人共用一套血液循环。', en: 'Yes, both share the same circulation.' },
        { de: 'Ja, aber nur nachts.', zh: '会，但只在夜里。', en: 'Yes, but only at night.' },
        { de: 'Nein, beide Kreisläufe sind durch eine dünne Wand getrennt.', zh: '不会，两套循环之间隔着一层薄壁。', en: 'No, the two circulations are separated by a thin wall.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'plazenta', stoff: 'n', reset: true },
      text: {
        de: 'Teste die Trennwand: Wohin gehen **Sauerstoff**, **Kohlenstoffdioxid** und **Blutzellen**?',
        zh: '测试这层隔壁：**氧气**、**二氧化碳**和**血细胞**分别往哪里走？',
        en: 'Test the wall: where do **oxygen**, **carbon dioxide** and **blood cells** go?'
      },
      goal: s => ['o', 'c', 'z'].every(x => s.seen.includes('p:' + x)),
      done: {
        de: 'Kleine Moleküle wandern durch die Wand, immer dorthin, wo weniger davon ist. Blutzellen sind zu groß. Darum darf das Kind sogar eine andere **Blutgruppe** haben als die Mutter. Die Plazenta ist Lunge, Darm und Niere in einem.',
        zh: '小分子能穿过隔壁，总是流向浓度较低的一边。血细胞太大，过不去，所以孩子的**血型**甚至可以和母亲不同。胎盘同时充当了肺、肠和肾。',
        en: 'Small molecules pass through the wall, always to the side where there is less of them. Blood cells are too large. That is why the child may even have a different **blood group** from its mother. The placenta is lung, intestine and kidney in one.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'plazenta', stoff: 'a', hide: true, locked: ['stoff'] },
      text: {
        de: 'Die Mutter trinkt ein Glas Wein. Alkohol ist ein **kleines** Molekül. Was bedeutet das für das Kind?',
        zh: '母亲喝了一杯葡萄酒。酒精是**小**分子。这对胎儿意味着什么？',
        en: 'The mother drinks a glass of wine. Alcohol is a **small** molecule. What does that mean for the child?'
      },
      options: [
        { de: 'Nichts, die Plazenta hält Gift auf.', zh: '没有影响，胎盘能挡住毒物。', en: 'Nothing, the placenta stops poisons.' },
        {
          de: 'Es hat bald etwa so viel Alkohol im Blut wie die Mutter.',
          zh: '很快，胎儿血液里的酒精浓度就和母亲差不多。',
          en: 'It soon has about as much alcohol in its blood as the mother.'
        },
        { de: 'Nur ein winziger Rest kommt an.', zh: '只有极少一点到达。', en: 'Only a tiny trace arrives.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'plazenta', stoff: 'o', reset: true },
      text: { de: 'Prüfe **Alkohol**, **Nährstoffe** und **Harnstoff**.', zh: '试试**酒精**、**养分**和**尿素**。', en: 'Test **alcohol**, **nutrients** and **urea**.' },
      goal: s => ['a', 'n', 'h'].every(x => s.seen.includes('p:' + x)),
      done: {
        de: 'Alkohol geht ungehindert durch. Die Leber des Kindes kann ihn aber kaum abbauen, und das Gehirn wächst gerade. Schon kleine Mengen können schaden, deshalb gilt: **kein Schluck** in der Schwangerschaft. Auch Nikotin und viele Medikamente kommen hindurch.',
        zh: '酒精畅通无阻。可是胎儿的肝脏几乎不能分解它，而大脑正在发育。少量也可能造成伤害，所以怀孕期间**一口都不能喝**。尼古丁和许多药物也能通过。',
        en: 'Alcohol passes unhindered. But the child’s liver can hardly break it down, and the brain is just growing. Even small amounts can do harm, so the rule is: **not a sip** during pregnancy. Nicotine and many medicines also get through.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wachsen', stufe: 5, locked: ['stufe'] },
      text: {
        de: 'Um Woche 40 beginnt die Geburt. Die Gebärmutter, ein kräftiger Muskel, zieht sich in Wellen zusammen: Das sind die **Wehen**. Der Muttermund öffnet sich bis auf etwa 10 cm, und das Kind wird hinausgeschoben, meist mit dem Kopf voran.\n\nMit dem ersten Schrei füllen sich die Lungen mit Luft. Ab jetzt atmet das Kind selbst.',
        zh: '大约第 40 周开始分娩。子宫是一块强壮的肌肉，一阵一阵地收缩，这就是**宫缩**。宫口张开到大约 10 cm，胎儿被推出来，通常是头先出来。\n\n第一声啼哭时，肺里充满空气。从此孩子自己呼吸。',
        en: 'Birth begins around week 40. The womb, a powerful muscle, contracts in waves: these are the **contractions**. The neck of the womb opens to about 10 cm, and the child is pushed out, usually head first.\n\nWith the first cry the lungs fill with air. From now on the child breathes by itself.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Aufgabe hat die Plazenta?', zh: '胎盘的任务是什么？', en: 'What is the job of the placenta?' },
          options: [
            { de: 'Stoffe zwischen Mutter und Kind austauschen', zh: '在母亲和胎儿之间交换物质', en: 'exchanging substances between mother and child' },
            { de: 'das Blut der Mutter ins Kind pumpen', zh: '把母亲的血泵进胎儿体内', en: 'pumping the mother’s blood into the child' },
            { de: 'das Kind vor jedem Gift schützen', zh: '保护胎儿不受任何毒物侵害', en: 'protecting the child from every poison' }
          ],
          answer: 0,
          explain: {
            de: 'Die Blutkreisläufe bleiben getrennt, kleine Moleküle gehen hinüber.',
            zh: '两套血液循环是分开的，小分子可以通过。',
            en: 'The circulations stay separate, small molecules cross over.'
          }
        },
        {
          q: { de: 'Wann sind alle Organe angelegt?', zh: '所有器官什么时候都已成形？', en: 'When are all the organs laid out?' },
          options: [
            { de: 'erst bei der Geburt', zh: '出生时才有', en: 'only at birth' },
            { de: 'etwa in Woche 30', zh: '大约第 30 周', en: 'around week 30' },
            { de: 'etwa in Woche 12', zh: '大约第 12 周', en: 'around week 12' }
          ],
          answer: 2,
          explain: { de: 'Darum sind die ersten drei Monate besonders empfindlich.', zh: '所以头三个月特别容易受影响。', en: 'That is why the first three months are especially sensitive.' }
        },
        {
          q: { de: 'Die Mutter hat Blutgruppe A, das Kind B. Geht das?', zh: '母亲是 A 型血，孩子是 B 型血。可能吗？', en: 'The mother has blood group A, the child B. Is that possible?' },
          options: [
            { de: 'Nein, das Kind würde sterben.', zh: '不可能，孩子会死。', en: 'No, the child would die.' },
            { de: 'Ja, denn die Blutzellen mischen sich normalerweise nicht.', zh: '可能，因为正常情况下血细胞不会混在一起。', en: 'Yes, because the blood cells normally do not mix.' },
            {
              de: 'Ja, das Kind bekommt das Blut der Mutter und wechselt später.',
              zh: '可能，孩子先用母亲的血，以后再换。',
              en: 'Yes, the child gets the mother’s blood and changes later.'
            }
          ],
          answer: 1,
          explain: {
            de: 'Das Kind macht sein eigenes Blut. Das B hat es vom Vater geerbt.',
            zh: '孩子自己造血，B 是从父亲那里遗传来的。',
            en: 'The child makes its own blood. It inherited the B from its father.'
          }
        }
      ]
    }
  ]
});
