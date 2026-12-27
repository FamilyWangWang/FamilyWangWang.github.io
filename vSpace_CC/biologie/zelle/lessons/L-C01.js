/* L-C01 · Osmose: Zwiebelzellen im Salzwasser / 渗透作用：盐水中的洋葱细胞 / Osmosis: onion cells in salt water */
Lab.lesson({
  id: 'L-C01',
  requires: [{ src: 'sims/osmose3d.js', module: true }],
  sim: () => Sims.osmose3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { zelle: 'zwiebel', c: 0.9, reset: true, locked: ['zelle', 'c'] },
      text: {
        de: 'Eine Zelle der roten Zwiebel liegt in Salzwasser. Der Zellinhalt ist violett, außen herum steht die feste [[zellwand]]. Die weißen Würfel sind gelöste Teilchen.\n\nWichtig ist die [[zellmembran]] um den Zellinhalt: Wasser kommt hindurch, die gelösten Teilchen praktisch nicht. Die Zellwand dagegen lässt beides durch.\n\nIm Modell ist innen so viel gelöst wie in Salzwasser mit 0,9 %. Außen sind es auch 0,9 %. Also ändert sich nichts.',
        zh: '一个红洋葱细胞泡在盐水里。细胞内容物是紫色的，外面是坚固的[[zellwand]]。白色小方块是溶解的粒子。\n\n关键是包着细胞内容物的[[zellmembran]]：水能通过，溶解的粒子几乎不能。细胞壁则两者都能通过。\n\n在模型中，细胞内溶解的粒子和 0.9 % 的盐水一样多。外面也是 0.9 %，所以没有变化。',
        en: 'A cell of a red onion lies in salt water. The cell content is violet, around it stands the firm [[zellwand]]. The white cubes are dissolved particles.\n\nWhat matters is the [[zellmembran]] around the cell content: water gets through, the dissolved particles practically do not. The cell wall lets both through.\n\nIn the model as much is dissolved inside as in salt water of 0.9 %. Outside it is also 0.9 %. So nothing changes.'
      }
    },
    {
      type: 'predict',
      sim: { zelle: 'zwiebel', c: 0.9, hide: true, locked: ['zelle', 'c'] },
      text: {
        de: 'Jetzt kommt die Zelle in Salzwasser mit 1,8 %. Nur Wasser kann durch die Membran. Was passiert mit dem violetten Zellinhalt?',
        zh: '现在把细胞放进 1.8 % 的盐水。只有水能穿过细胞膜。紫色的细胞内容物会怎样？',
        en: 'Now the cell is put into salt water of 1.8 %. Only water can pass through the membrane. What happens to the violet cell content?'
      },
      options: [
        { de: 'Er schwillt an.', zh: '胀大。', en: 'It swells.' },
        { de: 'Er schrumpft.', zh: '缩小。', en: 'It shrinks.' },
        { de: 'Er bleibt gleich groß.', zh: '大小不变。', en: 'It stays the same size.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { zelle: 'zwiebel', c: 0.9, reset: true, locked: ['zelle'] },
      text: {
        de: 'Probiere 1,8 % und 3,6 % Salz aus. Beobachte, wie viel vom Zellinhalt übrig bleibt.',
        zh: '试一试 1.8 % 和 3.6 % 的盐水，观察细胞内容物还剩多少。',
        en: 'Try 1.8 % and 3.6 % salt. Watch how much of the cell content is left.'
      },
      goal: s => s.seen.includes('zwiebel:1.8') && s.seen.includes('zwiebel:3.6'),
      done: {
        de: 'Doppelt so viel Salz: Der Inhalt schrumpft auf 50 %. Viermal so viel: auf 25 %. Es strömt so lange Wasser hinaus, bis innen und außen gleich viel gelöst ist. Der Zellinhalt löst sich dabei von der Wand, das heißt [[plasmolyse]].',
        zh: '盐多一倍，内容物缩到 50 %；盐是四倍，缩到 25 %。水不断流出，直到里外浓度相同。这时细胞内容物脱离细胞壁，叫做[[plasmolyse]]。',
        en: 'Twice as much salt: the content shrinks to 50 %. Four times as much: to 25 %. Water flows out until as much is dissolved inside as outside. The cell content comes away from the wall, which is called [[plasmolyse]].'
      }
    },
    {
      type: 'predict',
      sim: { zelle: 'zwiebel', c: 0.9, hide: true, locked: ['zelle', 'c'] },
      text: {
        de: 'Eine geschrumpfte, noch lebende Zwiebelzelle kommt in **reines Wasser**. Was passiert?',
        zh: '把一个已经缩小、但仍活着的洋葱细胞放进**纯水**。会发生什么？',
        en: 'A shrunken onion cell that is still alive is put into **pure water**. What happens?'
      },
      options: [
        { de: 'Sie bleibt geschrumpft.', zh: '它保持缩小的样子。', en: 'It stays shrunken.' },
        { de: 'Sie nimmt Wasser auf, bis sie platzt.', zh: '它吸水，直到破裂。', en: 'It takes up water until it bursts.' },
        { de: 'Sie nimmt Wasser auf, bis die Zellwand dagegenhält.', zh: '它吸水，直到细胞壁把它顶住。', en: 'It takes up water until the cell wall holds it back.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { zelle: 'zwiebel', c: 3.6, reset: true, locked: ['zelle'] },
      text: {
        de: 'Die Zelle liegt in 3,6 % Salz. Tausche die Flüssigkeit gegen reines Wasser.',
        zh: '细胞泡在 3.6 % 的盐水里。把液体换成纯水。',
        en: 'The cell lies in 3.6 % salt. Replace the liquid with pure water.'
      },
      goal: s => s.seen.includes('zurueck') && s.c === 0,
      done: {
        de: 'Der Inhalt füllt die Zelle wieder ganz aus. Es will zwar weiter Wasser hinein, aber die Wand gibt nicht nach. Die Zelle steht unter Druck. So werden welke Pflanzen nach dem Gießen wieder straff.',
        zh: '内容物又充满了整个细胞。水还想继续进来，但细胞壁不让步，细胞内有了压力。萎蔫的植物浇水后就是这样重新挺立的。',
        en: 'The content fills the whole cell again. More water would still enter, but the wall does not give way. The cell is under pressure. This is how wilted plants become firm again after watering.'
      }
    },
    {
      type: 'predict',
      sim: { zelle: 'blut', c: 0.9, hide: true, locked: ['zelle', 'c'] },
      text: {
        de: 'Ein rotes Blutkörperchen des Menschen hat keine Zellwand, nur eine Membran. Innen ist so viel gelöst wie in 0,9 % Salzwasser. Was passiert in reinem Wasser?',
        zh: '人的红细胞没有细胞壁，只有细胞膜。里面溶解的粒子与 0.9 % 的盐水一样多。放进纯水会怎样？',
        en: 'A human red blood cell has no cell wall, only a membrane. As much is dissolved inside as in 0.9 % salt water. What happens in pure water?'
      },
      options: [
        { de: 'Es schwillt an und platzt.', zh: '胀大并破裂。', en: 'It swells and bursts.' },
        { de: 'Es wird prall wie die Zwiebelzelle und bleibt so.', zh: '像洋葱细胞那样变饱满，并保持这样。', en: 'It becomes taut like the onion cell and stays that way.' },
        { de: 'Es schrumpft.', zh: '缩小。', en: 'It shrinks.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { zelle: 'blut', c: 0.9, reset: true, locked: ['zelle'] },
      text: {
        de: 'Lege das Blutkörperchen in reines Wasser und in 1,8 % Salz. Vergleiche mit 0,9 %.',
        zh: '把红细胞分别放进纯水和 1.8 % 的盐水，再与 0.9 % 比较。',
        en: 'Put the blood cell into pure water and into 1.8 % salt. Compare with 0.9 %.'
      },
      goal: s => s.seen.includes('blut:0') && s.seen.includes('blut:1.8'),
      done: {
        de: 'In reinem Wasser platzt es, in 1,8 % Salz schrumpft es und wird zackig. Nur bei 0,9 % behält es seine Form. Darum enthalten Infusionen im Krankenhaus oft genau 0,9 % Kochsalz.',
        zh: '在纯水中破裂，在 1.8 % 盐水中皱缩、带刺。只有在 0.9 % 时才保持原形。所以医院的输液常常正好含 0.9 % 的食盐。',
        en: 'In pure water it bursts, in 1.8 % salt it shrinks and becomes spiky. Only at 0.9 % does it keep its shape. That is why drips in hospital often contain exactly 0.9 % table salt.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was geschieht bei der [[osmose]]?', zh: '[[osmose]]是怎么回事？', en: 'What happens in [[osmose]]?' },
          options: [
            {
              de: 'Salz wandert durch die Membran, bis es überall gleich verteilt ist.',
              zh: '盐穿过膜，直到处处均匀。',
              en: 'Salt passes through the membrane until it is spread evenly.'
            },
            {
              de: 'Wasser strömt durch die Membran dorthin, wo mehr gelöst ist.',
              zh: '水穿过膜，流向溶解粒子更多的一侧。',
              en: 'Water flows through the membrane to where more is dissolved.'
            },
            {
              de: 'Wasser strömt durch die Membran dorthin, wo weniger gelöst ist.',
              zh: '水穿过膜，流向溶解粒子更少的一侧。',
              en: 'Water flows through the membrane to where less is dissolved.'
            }
          ],
          answer: 1,
          explain: {
            de: 'Die gelösten Teilchen kommen nicht durch die Membran, nur das Wasser kann ausgleichen.',
            zh: '溶解的粒子过不了膜，只有水能来平衡。',
            en: 'The dissolved particles cannot pass the membrane, only the water can even things out.'
          }
        },
        {
          q: {
            de: 'Du streust Salz auf frische Gurkenscheiben. Nach zehn Minuten schwimmen sie in Flüssigkeit. Woher kommt sie?',
            zh: '你在新鲜的黄瓜片上撒盐。十分钟后，它们泡在液体里。液体从哪里来？',
            en: 'You sprinkle salt on fresh cucumber slices. After ten minutes they are swimming in liquid. Where does it come from?'
          },
          options: [
            { de: 'Das Salz ist flüssig geworden.', zh: '盐熔化成了液体。', en: 'The salt has melted into a liquid.' },
            { de: 'Das Wasser stammt aus der Luft.', zh: '水来自空气。', en: 'The water comes from the air.' },
            { de: 'Das Wasser stammt aus den Gurkenzellen.', zh: '水来自黄瓜细胞。', en: 'The water comes from the cucumber cells.' }
          ],
          answer: 2,
          explain: {
            de: 'Außen ist nun viel mehr gelöst als innen, also strömt Wasser aus den Zellen.',
            zh: '外面溶解的粒子比里面多得多，所以水从细胞里流出。',
            en: 'Much more is dissolved outside than inside now, so water flows out of the cells.'
          }
        },
        {
          q: {
            de: 'Warum platzt eine Zwiebelzelle in reinem Wasser nicht, ein rotes Blutkörperchen aber schon?',
            zh: '为什么洋葱细胞在纯水中不破裂，而红细胞会破裂？',
            en: 'Why does an onion cell not burst in pure water while a red blood cell does?'
          },
          options: [
            { de: 'Weil die Zwiebelzelle eine feste Zellwand hat.', zh: '因为洋葱细胞有坚固的细胞壁。', en: 'Because the onion cell has a firm cell wall.' },
            { de: 'Weil in die Zwiebelzelle kein Wasser hineinkommt.', zh: '因为水进不了洋葱细胞。', en: 'Because no water gets into the onion cell.' },
            { de: 'Weil in der Zwiebelzelle nichts gelöst ist.', zh: '因为洋葱细胞里没有溶解的粒子。', en: 'Because nothing is dissolved in the onion cell.' }
          ],
          answer: 0,
          explain: {
            de: 'Wasser dringt in beide ein. Die Wand hält dem Druck stand, die dünne Membran allein nicht.',
            zh: '水会进入两种细胞。细胞壁能承受压力，单靠薄薄的膜不行。',
            en: 'Water enters both. The wall withstands the pressure, the thin membrane alone does not.'
          }
        }
      ]
    }
  ]
});
