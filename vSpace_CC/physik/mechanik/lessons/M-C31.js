/* M-C31 · Wann treffen sie sich? Zwei Läufer auf der Rundbahn / 何时相遇？环形跑道上的两个人 / When do they meet? Two runners on a circular track */
Lab.lesson({
  id: 'M-C31',
  requires: [{ src: 'sims/rundbahn3d.js', module: true }],
  sim: () => Sims.rundbahn3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gegen', v: 3, t: 0, locked: ['teil', 'v'] },
      text: {
        de: 'Eine Runde ist **400 m** lang. A läuft mit **5 m/s**, B mit **3 m/s**. Beide starten gleichzeitig an derselben Linie und laufen gleichmäßig weiter.\n\nBewege den Zeitregler. Oben siehst du die Bahn, unten den Ort jedes Läufers. Am Ende der Runde springt die Linie zurück, denn 400 m und 0 m sind derselbe Ort.',
        zh: '一圈长 **400 m**。A 的速度是 **5 m/s**，B 是 **3 m/s**。两人同时从同一条线出发，一直匀速跑。\n\n拖动时间滑块。上面是跑道，下面是每个人的位置。跑完一圈，图线会跳回去，因为 400 m 和 0 m 是同一个地方。',
        en: 'One lap is **400 m** long. A runs at **5 m/s**, B at **3 m/s**. Both start at the same time at the same line and keep running steadily.\n\nMove the time slider. At the top you see the track, below it the place of each runner. At the end of a lap the line jumps back, because 400 m and 0 m are the same place.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gegen', v: 3, t: 0, hide: true, locked: ['teil', 'v', 't'] },
      text: {
        de: 'Sie laufen in **entgegengesetzte** Richtungen los. Nach wie vielen Sekunden begegnen sie sich zum ersten Mal?',
        zh: '他们向**相反**的方向出发。多少秒后第一次相遇？',
        en: 'They start in **opposite** directions. After how many seconds do they meet for the first time?'
      },
      options: [{ de: '50 s', zh: '50 s', en: '50 s' }, { de: '80 s', zh: '80 s', en: '80 s' }, { de: '200 s', zh: '200 s', en: '200 s' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'gegen', v: 3, t: 0, reset: true, locked: ['teil', 'v'] },
      text: { de: 'Stelle die Zeit so ein, dass sie sich zum ersten Mal begegnen.', zh: '调整时间，找到他们第一次相遇的时刻。', en: 'Set the time so that they meet for the first time.' },
      goal: s => s.seen.includes('gegen:3:50'),
      done: {
        de: 'Zusammen legen sie in jeder Sekunde 5 m + 3 m = 8 m zurück. Beim Treffen haben sie **zusammen eine Runde** geschafft: 400 : 8 = 50 s.\n\nA ist dann 250 m gelaufen, B 150 m. Danach begegnen sie sich alle 50 s wieder.',
        zh: '两人每秒一共跑 5 m + 3 m = 8 m。相遇时，他们**合起来跑了一圈**：400 ÷ 8 = 50 s。\n\n这时 A 跑了 250 m，B 跑了 150 m。以后每隔 50 s 又相遇一次。',
        en: 'Together they cover 5 m + 3 m = 8 m every second. When they meet they have completed **one lap together**: 400 : 8 = 50 s.\n\nA has then run 250 m, B 150 m. After that they meet again every 50 s.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gleich', v: 3, t: 0, hide: true, locked: ['teil', 'v', 't'] },
      text: {
        de: 'Neuer Start, diesmal laufen beide in **dieselbe** Richtung. Nach wie vielen Sekunden überholt A den langsameren B zum ersten Mal?',
        zh: '重新出发，这次两人朝**同一个**方向跑。多少秒后 A 第一次追上较慢的 B？',
        en: 'A new start, this time both run in the **same** direction. After how many seconds does A overtake the slower B for the first time?'
      },
      options: [{ de: '80 s', zh: '80 s', en: '80 s' }, { de: '133 s', zh: '133 s', en: '133 s' }, { de: '200 s', zh: '200 s', en: '200 s' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gleich', v: 3, t: 0, reset: true, locked: ['teil', 'v'] },
      text: { de: 'Finde den Augenblick, in dem A den B zum ersten Mal einholt.', zh: '找出 A 第一次追上 B 的时刻。', en: 'Find the moment at which A catches B for the first time.' },
      goal: s => s.seen.includes('gleich:3:200'),
      done: {
        de: 'Jetzt zählt der **Unterschied**: A gewinnt in jeder Sekunde nur 2 m. Um B einzuholen, muss A genau eine ganze Runde mehr laufen: 400 : 2 = 200 s.\n\nA hat dann 1000 m geschafft, B 600 m. Das sind 2,5 und 1,5 Runden. Sie treffen sich also bei 200 m, der Startlinie gegenüber.',
        zh: '现在要看**速度差**：A 每秒只多跑 2 m。要追上 B，A 必须正好多跑一整圈：400 ÷ 2 = 200 s。\n\n这时 A 跑了 1000 m，B 跑了 600 m，也就是 2.5 圈和 1.5 圈。所以他们在 200 m 处相遇，正对着起跑线。',
        en: 'Now the **difference** counts: A gains only 2 m every second. To catch B, A must run exactly one whole lap more: 400 : 2 = 200 s.\n\nA has then covered 1000 m, B 600 m. That is 2.5 and 1.5 laps. So they meet at 200 m, opposite the starting line.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gleich', v: 3, t: 200, hide: true, locked: ['teil', 'v', 't'] },
      text: {
        de: 'Beide laufen weiter in dieselbe Richtung. Wann sind sie nach dem Start zum ersten Mal **gleichzeitig an der Startlinie**?',
        zh: '两人继续朝同一方向跑。出发后，他们第一次**同时在起跑线上**是什么时候？',
        en: 'Both keep running in the same direction. When are they **at the starting line at the same time** for the first time after the start?'
      },
      options: [{ de: 'nach 200 s', zh: '200 s 后', en: 'after 200 s' }, { de: 'nach 400 s', zh: '400 s 后', en: 'after 400 s' }, { de: 'nie', zh: '永远不会', en: 'never' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'gleich', v: 3, t: 200, reset: true, locked: ['teil', 'v'] },
      text: { de: 'Finde diesen Augenblick mit dem Zeitregler.', zh: '用时间滑块找出这个时刻。', en: 'Find this moment with the time slider.' },
      goal: s => s.seen.includes('gleich:3:400'),
      done: {
        de: 'A kommt alle 80 s an die Linie, B alle 133 ⅓ s. Nach **400 s** hat A genau 5 Runden und B genau 3 Runden geschafft.\n\nDas zweite Treffen findet also an der Linie statt, das erste nicht. „Wann treffen sie sich?“ und „Wann treffen sie sich **am Start**?“ sind zwei verschiedene Fragen!',
        zh: 'A 每 80 s 经过一次起跑线，B 每 133 ⅓ s 一次。**400 s** 后，A 正好跑了 5 圈，B 正好 3 圈。\n\n所以第二次相遇在起跑线上，第一次不是。“什么时候相遇？”和“什么时候**在起点**相遇？”是两个不同的问题！',
        en: 'A reaches the line every 80 s, B every 133 ⅓ s. After **400 s** A has done exactly 5 laps and B exactly 3 laps.\n\nSo the second meeting takes place at the line, the first does not. “When do they meet?” and “When do they meet **at the start**?” are two different questions!'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gegen', v: 2.5, t: 160 },
      text: {
        de: '**So gehst du im Wettbewerb vor:** 1. Mache eine Skizze mit Richtungspfeilen. 2. Setze dich in Gedanken auf Läufer B. Wie schnell nähert sich A? 3. Überlege, welcher Weg zwischen zwei Treffen liegt: immer **eine Runde**. 4. Teile Weg durch Tempo. 5. Mache die Probe, indem du beide Wege einzeln berechnest.\n\nStarten die beiden an verschiedenen Stellen, ist nur der erste Weg anders. Danach geht es wieder Runde für Runde.\n\n**Zum Weiterforschen:** Verändere das Tempo von B. Bei welchen Werten treffen sie sich genau an der Startlinie?',
        zh: '**竞赛中可以这样做：** 1. 画草图，标出方向箭头。2. 想象自己是 B：A 以多快的速度靠近？3. 想一想，两次相遇之间要走多少路：总是**一圈**。4. 用路程除以速度。5. 分别算出两人的路程来检验。\n\n如果两人从不同的地方出发，只有第一段路不同，之后又是一圈一圈地算。\n\n**继续探究：** 改变 B 的速度。哪些速度会让他们正好在起跑线相遇？',
        en: '**How to proceed in a competition:** 1. Make a sketch with arrows for the directions. 2. Imagine you are runner B. How fast does A approach? 3. Think about which distance lies between two meetings: always **one lap**. 4. Divide distance by speed. 5. Check by calculating both distances separately.\n\nIf the two start at different places, only the first distance is different. After that it goes lap by lap again.\n\n**To explore further:** change the speed of B. For which values do they meet exactly at the starting line?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Radfahrerinnen starten gemeinsam auf einer 600-m-Bahn in entgegengesetzte Richtungen, mit 7 m/s und 5 m/s. Wann treffen sie sich zum ersten Mal?',
            zh: '两位骑车人在 600 m 的环形赛道上同时同地出发，方向相反，速度 7 m/s 和 5 m/s。什么时候第一次相遇？',
            en: 'Two cyclists start together on a 600 m track in opposite directions, at 7 m/s and 5 m/s. When do they meet for the first time?'
          },
          options: [
            { de: 'nach 100 s', zh: '100 s 后', en: 'after 100 s' },
            { de: 'nach 50 s', zh: '50 s 后', en: 'after 50 s' },
            { de: 'nach 300 s', zh: '300 s 后', en: 'after 300 s' }
          ],
          answer: 1,
          explain: { de: '600 : (7 + 5) = 50.', zh: '600 ÷ (7 + 5) = 50。', en: '600 : (7 + 5) = 50.' }
        },
        {
          q: {
            de: 'Dieselben beiden fahren gemeinsam los, diesmal in dieselbe Richtung. Wann wird die langsamere zum ersten Mal überholt?',
            zh: '还是这两人，同时同地出发，这次方向相同。较慢的那位什么时候第一次被追上？',
            en: 'The same two start together, this time in the same direction. When is the slower one overtaken for the first time?'
          },
          options: [
            { de: 'nach 300 s', zh: '300 s 后', en: 'after 300 s' },
            { de: 'nach 50 s', zh: '50 s 后', en: 'after 50 s' },
            { de: 'nach 120 s', zh: '120 s 后', en: 'after 120 s' }
          ],
          answer: 0,
          explain: { de: '600 : (7 − 5) = 300.', zh: '600 ÷ (7 − 5) = 300。', en: '600 : (7 − 5) = 300.' }
        },
        {
          q: {
            de: 'Zwei Läufer starten gemeinsam in dieselbe Richtung und laufen gleich schnell. Was passiert?',
            zh: '两人同时同地出发，方向相同，速度也相同。会怎样？',
            en: 'Two runners start together in the same direction and run at the same speed. What happens?'
          },
          options: [
            { de: 'Sie treffen sich nach einer Runde.', zh: '一圈后相遇。', en: 'They meet after one lap.' },
            { de: 'Sie treffen sich nur am Start.', zh: '只在起点相遇。', en: 'They meet only at the start.' },
            { de: 'Sie bleiben die ganze Zeit nebeneinander.', zh: '一直并排跑。', en: 'They stay side by side the whole time.' }
          ],
          answer: 2,
          explain: { de: 'Der Tempounterschied ist null, der Abstand ändert sich nie.', zh: '速度差是零，距离永远不变。', en: 'The difference in speed is zero, the distance never changes.' }
        },
        {
          q: {
            de: 'A braucht 60 s für eine Runde, B 90 s. Beide starten zugleich an der Linie. Wann sind sie erstmals wieder gleichzeitig dort?',
            zh: 'A 跑一圈要 60 s，B 要 90 s。两人同时从起跑线出发。什么时候第一次又同时回到那里？',
            en: 'A needs 60 s for a lap, B 90 s. Both start at the line at the same time. When are they both there again for the first time?'
          },
          options: [
            { de: 'nach 150 s', zh: '150 s 后', en: 'after 150 s' },
            { de: 'nach 90 s', zh: '90 s 后', en: 'after 90 s' },
            { de: 'nach 180 s', zh: '180 s 后', en: 'after 180 s' }
          ],
          answer: 2,
          explain: {
            de: '180 ist das kleinste gemeinsame Vielfache: 3 Runden und 2 Runden.',
            zh: '180 是最小公倍数：一个 3 圈，一个 2 圈。',
            en: '180 is the least common multiple: 3 laps and 2 laps.'
          }
        }
      ]
    }
  ]
});
