/* D-B07 · Kliff und Strand / 海崖与沙滩 / Cliff and beach */
Lab.lesson({
  id: 'D-B07',
  requires: [{ src: 'sims/kueste3d.js', module: true }],
  sim: () => Sims.kueste3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kliff', zeit: 0, hide: true, reset: true, locked: ['zeit'] },
      text: {
        de: 'Wo das Meer auf hohes Land trifft, steht oft eine steile Wand: ein **[[kliff|Kliff]]**. Wellen schlagen Tag und Nacht gegen seinen Fuß. Sie pressen Luft in Risse und schleudern Steine gegen den Fels.\n\nOben steht ein Haus, etwa 160 m vom Rand entfernt.',
        zh: '海浪遇到高地的地方，常常有一面陡壁：**[[kliff]]**。海浪日夜拍打它的底部，把空气压进裂缝，把石块砸向岩壁。\n\n崖顶有一座房子，离边缘约 160 m。',
        en: 'Where the sea meets high land there is often a steep wall: a **[[kliff]]**. Waves beat against its foot day and night. They press air into cracks and hurl stones against the rock.\n\nAt the top there is a house, about 160 m from the edge.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kliff', zeit: 0, hide: true, locked: ['zeit'] },
      text: {
        de: 'Die Wellen treffen das Kliff nur ganz **unten**. Was passiert mit der Wand darüber?',
        zh: '海浪只打在海崖的**最下面**。上面的岩壁会怎样？',
        en: 'The waves hit the cliff only at the very **bottom**. What happens to the wall above?'
      },
      options: [
        { de: 'Sie verliert den Halt und stürzt nach.', zh: '失去支撑，塌下来。', en: 'It loses its support and falls down.' },
        { de: 'Sie bleibt für immer als Überhang stehen.', zh: '永远悬在那里。', en: 'It stays as an overhang for ever.' },
        { de: 'Sie wächst nach vorn ins Meer.', zh: '向海里长出去。', en: 'It grows forwards into the sea.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kliff', zeit: 0, reset: true },
      text: {
        de: 'Lass Zeit vergehen, bis das Haus **verschwunden** ist. Was bleibt vor dem Kliff zurück?',
        zh: '让时间过去，直到房子**消失**。海崖前面留下了什么？',
        en: 'Let time pass until the house has **disappeared**. What remains in front of the cliff?'
      },
      goal: s => s.seen.some(x => x === 'k:700' || x === 'k:800'),
      done: {
        de: 'Unten entsteht eine Kerbe, die Wand darüber bricht ab, und das Meer räumt die Trümmer weg. Dann beginnt alles von vorn. So weicht das Kliff im Modell um 25 cm im Jahr zurück. Vor ihm bleibt eine flache Felsplattform liegen.',
        zh: '底部先被掏出一道凹槽，上面的岩壁塌落，海水把碎石带走，然后重新开始。模型里的海崖每年后退 25 cm，前面留下一片平坦的岩石平台。',
        en: 'A notch forms at the bottom, the wall above breaks off, and the sea clears the debris away. Then it all starts again. In the model the cliff retreats by 25 cm a year in this way. A flat rock platform remains in front of it.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'strand', welle: 'gerade', buhnen: false, hide: true, locked: ['welle', 'buhnen'] },
      text: {
        de: 'Aus den Trümmern der Küste und aus dem Sand der Flüsse entstehen Strände. Jetzt schaust du vom Meer aus auf einen Sandstrand.\n\nEine Welle spült Sandkörner den Strand hinauf. Dann läuft das Wasser wieder zurück, immer auf dem kürzesten Weg bergab, also **gerade** ins Meer. Die Welle selbst kann aber schräg ankommen.',
        zh: '海岸的碎石和河流带来的沙形成了沙滩。现在你从海上望向一片沙滩。\n\n海浪把沙粒推上沙滩，然后水沿最短的下坡路流回去，也就是**直直**流回海里。但是海浪本身可能是斜着来的。',
        en: 'Beaches form from the debris of the coast and from the sand of rivers. Now you are looking at a sandy beach from the sea.\n\nA wave washes grains of sand up the beach. Then the water runs back, always by the shortest way downhill, that is **straight** into the sea. But the wave itself may arrive at a slant.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strand', welle: 'links', buhnen: false, hide: true, locked: ['welle', 'buhnen'] },
      text: {
        de: 'Die Wellen kommen schräg **von links**. Wohin gelangt ein Sandkorn mit der Zeit?',
        zh: '海浪从**左边**斜着过来。时间久了，一粒沙会到哪里去？',
        en: 'The waves come at a slant **from the left**. Where does a grain of sand get to over time?'
      },
      options: [
        { de: 'nach links', zh: '向左', en: 'to the left' },
        { de: 'nach rechts, den Strand entlang', zh: '沿着沙滩向右', en: 'to the right, along the beach' },
        { de: 'es bleibt am selben Ort', zh: '留在原地', en: 'it stays in the same place' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'strand', welle: 'gerade', buhnen: false, reset: true, locked: ['buhnen'] },
      text: {
        de: 'Probiere alle **drei Wellenrichtungen** aus und verfolge die roten Sandkörner.',
        zh: '试一试**三种海浪方向**，跟踪红色的沙粒。',
        en: 'Try all **three wave directions** and follow the red grains of sand.'
      },
      goal: s => ['links', 'gerade', 'rechts'].every(x => s.seen.includes(`s:${x}:0`)),
      done: {
        de: 'Schräg hinauf, gerade zurück: Das ergibt einen Zickzackweg. So wandern ganze Strände die Küste entlang. Am Ende lagert sich der Sand oft als lange, schmale Landzunge ab.',
        zh: '斜着上去，直着回来，走出来的就是之字形。整片沙滩就这样沿着海岸移动。到了尽头，沙子常常堆成细长的沙嘴。',
        en: 'Up at a slant, straight back: that makes a zigzag path. In this way whole beaches move along the coast. In the end the sand is often deposited as a long, narrow spit.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'strand', welle: 'links', buhnen: false, reset: true },
      text: {
        de: 'Ein Badeort will seinen Sand behalten und baut **Buhnen**. Schalte sie ein und lass die Wellen einmal von links und einmal von rechts kommen.',
        zh: '一个海滨小镇想留住沙子，修了**丁坝**。打开丁坝，让海浪从左边和右边各来一次。',
        en: 'A seaside town wants to keep its sand and builds **groynes**. Switch them on and let the waves come once from the left and once from the right.'
      },
      goal: s => s.seen.includes('s:links:1') && s.seen.includes('s:rechts:1'),
      done: {
        de: 'Eine **[[buhne|Buhne]]** hält den Sand auf der Seite fest, von der er kommt. Auf der anderen Seite fehlt der Nachschub, und das Meer nagt weiter. Der Strand hat jetzt Zacken wie eine Säge. Hinter der letzten Buhne leidet der Nachbarort.',
        zh: '**[[buhne]]**把沙子留在来沙的一侧。另一侧得不到补充，继续被海水侵蚀。沙滩变成锯齿形。最后一道丁坝后面的邻镇就遭殃了。',
        en: 'A **[[buhne]]** holds the sand on the side it comes from. On the other side the supply is missing, and the sea keeps gnawing. The beach now has teeth like a saw. Beyond the last groyne the neighbouring town suffers.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Kliff weicht 25 cm im Jahr zurück. Ein Leuchtturm steht 50 m vom Rand. Wie lange dauert es, bis der Rand ihn erreicht?',
            zh: '海崖每年后退 25 cm。灯塔离边缘 50 m。多久以后边缘会到达灯塔？',
            en: 'A cliff retreats 25 cm a year. A lighthouse stands 50 m from the edge. How long until the edge reaches it?'
          },
          options: [{ de: '2 Jahre', zh: '2 年', en: '2 years' }, { de: '20 Jahre', zh: '20 年', en: '20 years' }, { de: '200 Jahre', zh: '200 年', en: '200 years' }],
          answer: 2,
          explain: { de: '50 m : 0,25 m = 200.', zh: '50 m : 0.25 m = 200。', en: '50 m : 0.25 m = 200.' }
        },
        {
          q: {
            de: 'An einer Buhne liegt links viel Sand, rechts wenig. Woher kommen die Wellen meistens?',
            zh: '一道丁坝左边沙多，右边沙少。海浪大多从哪边来？',
            en: 'At a groyne there is a lot of sand on the left and little on the right. Where do the waves mostly come from?'
          },
          options: [
            { de: 'von links', zh: '从左边', en: 'from the left' },
            { de: 'von rechts', zh: '从右边', en: 'from the right' },
            { de: 'gerade von vorn', zh: '从正前方', en: 'straight from the front' }
          ],
          answer: 0,
          explain: {
            de: 'Der Sand wandert nach rechts und wird links von der Buhne aufgehalten.',
            zh: '沙子向右移动，在丁坝左侧被挡住。',
            en: 'The sand moves to the right and is stopped on the left of the groyne.'
          }
        },
        {
          q: { de: 'Warum ist es gefährlich, direkt unter einem Kliff zu lagern?', zh: '为什么紧挨着海崖下面休息很危险？', en: 'Why is it dangerous to camp directly below a cliff?' },
          options: [
            { de: 'Dort ist das Wasser salziger.', zh: '那里的水更咸。', en: 'The water is saltier there.' },
            { de: 'Unterhöhlte Wände können jederzeit abbrechen.', zh: '底部被掏空的岩壁随时可能塌落。', en: 'Undercut walls can break off at any time.' },
            { de: 'Dort weht nie Wind.', zh: '那里从来没有风。', en: 'There is never any wind there.' }
          ],
          answer: 1,
          explain: { de: 'Halte Abstand, unten und auch oben am Rand.', zh: '无论在下面还是在崖顶边缘，都要保持距离。', en: 'Keep your distance, both below and at the edge on top.' }
        }
      ]
    }
  ]
});
