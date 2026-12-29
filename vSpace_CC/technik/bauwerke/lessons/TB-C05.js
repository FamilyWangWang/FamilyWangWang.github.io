/* TB-C05 · Die Kuppel: Warum das Pantheon ein Loch haben darf / 穹顶：万神殿为什么可以开个洞 / The dome: why the Pantheon may have a hole */
Lab.lesson({
  id: 'TB-C05',
  requires: [{ src: 'sims/kuppel3d.js', module: true }],
  sim: () => Sims.kuppel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'spannung', ph: 0, reset: true, locked: ['ph'] },
      text: {
        de: 'Eine Kuppel ist wie ein Bogen, den man im Kreis gedreht hat. Aber sie kann etwas, das ein Bogen nicht kann: Ihre Steine liegen auch in **waagerechten Ringen** nebeneinander und stützen sich dort.\n\nWir untersuchen eine dünne Halbkugel aus Stein mit 43 m Durchmesser, so weit wie das Pantheon in Rom.',
        zh: '穹顶就像把一个拱绕着中心转了一圈。但它能做到拱做不到的事：石头还排成一圈圈**水平的环**，在环里互相支撑。\n\n我们研究一个直径 43 m 的薄石半球，和罗马万神殿一样宽。',
        en: 'A dome is like an arch turned round in a circle. But it can do something an arch cannot: its stones also lie side by side in **horizontal rings** and support each other there.\n\nWe examine a thin half sphere of stone with a diameter of 43 m, as wide as the Pantheon in Rome.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'spannung', ph: 0, reset: true },
      text: {
        de: 'Schiebe den Ring vom Scheitel (0°) bis zum Fuß (**90°**). Suche die Stelle, an der er **fast gar nicht** belastet wird.',
        zh: '把环从顶点（0°）移到底部（**90°**）。找出它**几乎不受力**的位置。',
        en: 'Move the ring from the top (0°) to the foot (**90°**). Find the place where it is **hardly loaded at all**.'
      },
      goal: s => s.seen.includes('p:50') && s.seen.includes('p:90'),
      done: {
        de: 'Oben werden die Ringe **zusammengedrückt**, unten **auseinandergezogen**. Die Grenze liegt bei etwa 52°. Oben wollen die Steine nach innen fallen und verkeilen sich, unten will die Kuppel sich spreizen.',
        zh: '上部的环**受压**，下部的环**受拉**，分界在大约 52° 处。上面的石头想往里掉，互相卡住；下面的穹顶想向外张开。',
        en: 'At the top the rings are **pressed together**, at the bottom **pulled apart**. The border lies at about 52°. At the top the stones want to fall inwards and wedge together, at the bottom the dome wants to spread.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ring', kette: false, hide: true, locked: ['kette'] },
      text: {
        de: 'Stein hält Druck gut aus, Zug sehr schlecht. Wo bekommt eine halbkugelförmige Steinkuppel zuerst Risse?',
        zh: '石头耐压，却很怕拉。半球形石穹顶最先在哪里开裂？',
        en: 'Stone stands pushing well, pulling very badly. Where does a half-sphere dome of stone crack first?'
      },
      options: [
        { de: 'oben am Scheitel', zh: '顶部', en: 'at the top' },
        { de: 'auf halber Höhe, ringsherum', zh: '半高处，绕一圈', en: 'halfway up, all the way round' },
        { de: 'unten, von oben nach unten verlaufend', zh: '底部，沿上下方向', en: 'at the bottom, running up and down' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'ring', kette: false, reset: true },
      text: { de: 'Baue einen **Eisenring** um den Fuß und vergleiche.', zh: '在底部箍一个**铁环**，比较一下。', en: 'Fit an **iron ring** round the foot and compare.' },
      goal: s => s.seen.includes('k:0') && s.seen.includes('k:1'),
      done: {
        de: 'Eisen hält Zug aus. Es umschließt die Kuppel wie der Reifen ein Fass. Der Petersdom in Rom bekam im 18. Jahrhundert mehrere solche Eisenringe, als seine Kuppel Risse zeigte. Die Römer nahmen stattdessen sehr dicke, schwere Mauern am Fuß.',
        zh: '铁耐拉，像桶箍一样把穹顶箍住。18 世纪，罗马圣彼得大教堂的穹顶出现裂缝，就加了好几道这样的铁环。古罗马人则是在底部用又厚又重的墙。',
        en: 'Iron stands pulling. It holds the dome like the hoop on a barrel. St Peter\'s in Rome was given several such iron rings in the 18th century when its dome showed cracks. The Romans instead used very thick, heavy walls at the foot.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', ringe: 5, hide: true, locked: ['ringe'] },
      text: {
        de: 'Einem gemauerten **Bogen** darf der oberste Stein nicht fehlen, sonst stürzt er ein. Was geschieht, wenn man bei einer **Kuppel** ganz oben ein rundes Loch lässt?',
        zh: '砖石**拱**的顶石不能缺，否则就塌。如果**穹顶**的最顶上留一个圆洞，会怎样？',
        en: 'In a masonry **arch** the topmost stone must not be missing, or it collapses. What happens if you leave a round hole at the very top of a **dome**?'
      },
      options: [
        { de: 'Sie stürzt ebenfalls ein.', zh: '同样会塌。', en: 'It collapses too.' },
        { de: 'Sie bleibt stehen.', zh: '不会塌。', en: 'It stays standing.' },
        { de: 'Sie hält nur, bis es regnet.', zh: '只能撑到下雨。', en: 'It holds only until it rains.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bau', ringe: 0, reset: true },
      text: {
        de: 'Mauere die Kuppel Ring für Ring hoch. Lass am Ende oben ein **Loch**.',
        zh: '把穹顶一环一环砌上去，最后在顶上**留一个洞**。',
        en: 'Build the dome up ring by ring. At the end leave a **hole** at the top.'
      },
      goal: s => s.seen.includes('n:3') && s.seen.includes('a'),
      done: {
        de: 'Jeder **geschlossene** Ring ist wie ein liegender Bogen ohne Ende: Seine Steine drücken gegeneinander und können nicht hineinfallen. Darum darf das Pantheon oben 9 m weit offen sein, und darum kann man eine Kuppel sogar ohne großes Holzgerüst bauen.',
        zh: '每个**闭合的**环都像一个躺着的、没有尽头的拱：石头互相顶住，掉不进去。所以万神殿顶上可以开一个 9 m 宽的洞，也所以造穹顶可以不用大型木支架。',
        en: 'Every **closed** ring is like an arch lying down without an end: its stones press against each other and cannot fall in. That is why the Pantheon may be open 9 m wide at the top, and why a dome can even be built without a large wooden scaffold.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bau', ringe: 6, auge: true },
      text: {
        de: 'Das Loch heißt **Opaion** oder Auge. Es bringt Licht und spart Gewicht. Außerdem mischten die Römer nach oben hin immer leichteren Beton, zuletzt mit Bimsstein.\n\nIn Florenz mauerte Brunelleschi ab 1420 eine riesige Kuppel ohne Lehrgerüst vom Boden. Nur der Ring, an dem gerade gearbeitet wurde, war in Gefahr.',
        zh: '这个洞叫**圆眼窗**。它带来光线，也减轻重量。而且古罗马人越往上用的混凝土越轻，最后掺了浮石。\n\n在佛罗伦萨，布鲁内莱斯基从 1420 年起建造巨大的穹顶，没有从地面搭支架。只有正在砌的那一环有危险。',
        en: 'The hole is called the **oculus** or eye. It brings light and saves weight. Besides, the Romans mixed lighter and lighter concrete towards the top, at the end with pumice.\n\nIn Florence Brunelleschi built a huge dome from 1420 without a scaffold from the ground. Only the ring being worked on was in danger.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine flache Kuppel reicht nur bis 40° vom Scheitel. Wie werden ihre Ringe durch das Eigengewicht belastet?',
            zh: '一个扁平穹顶只到离顶点 40° 处。它的环在自重下怎样受力？',
            en: 'A flat dome reaches only to 40° from the top. How are its rings loaded by their own weight?'
          },
          options: [
            { de: 'alle auf Druck', zh: '全部受压', en: 'all by pushing' },
            { de: 'alle auf Zug', zh: '全部受拉', en: 'all by pulling' },
            { de: 'oben Zug, unten Druck', zh: '上面受拉，下面受压', en: 'pull at the top, push at the bottom' }
          ],
          answer: 0,
          explain: {
            de: 'Der Zug beginnt erst ab etwa 52°. Am Rand braucht sie trotzdem ein festes Auflager.',
            zh: '大约 52° 以后才受拉。不过边缘仍要有牢固的支座。',
            en: 'Pulling begins only from about 52°. At the edge it still needs a firm support.'
          }
        },
        {
          q: { de: 'Warum liegt der Eisenring unten und nicht oben?', zh: '铁环为什么在底部，而不在顶部？', en: 'Why is the iron ring at the bottom and not at the top?' },
          options: [
            { de: 'Damit man ihn nicht sieht.', zh: '为了不让人看见。', en: 'So that it cannot be seen.' },
            { de: 'Weil er oben rosten würde.', zh: '因为在上面会生锈。', en: 'Because it would rust at the top.' },
            { de: 'Weil nur unten gezogen wird.', zh: '因为只有下部受拉。', en: 'Because only the bottom is pulled.' }
          ],
          answer: 2,
          explain: { de: 'Oben hält der Stein den Druck allein aus.', zh: '上部受压，石头自己就能承受。', en: 'At the top the stone stands the pushing alone.' }
        },
        {
          q: {
            de: 'Ein Iglu wird aus Schneeblöcken gebaut. Wann hält ein Ring von selbst?',
            zh: '冰屋用雪砖砌成。一个环什么时候能自己撑住？',
            en: 'An igloo is built of blocks of snow. When does a ring hold by itself?'
          },
          options: [
            { de: 'sobald der erste Block liegt', zh: '第一块放好时', en: 'as soon as the first block is in place' },
            { de: 'sobald er geschlossen ist', zh: '闭合起来时', en: 'as soon as it is closed' },
            { de: 'erst wenn das ganze Iglu fertig ist', zh: '整个冰屋完工时', en: 'only when the whole igloo is finished' }
          ],
          answer: 1,
          explain: { de: 'Dann hat jeder Block auf beiden Seiten einen Nachbarn.', zh: '这时每块两边都有邻居。', en: 'Then every block has a neighbour on both sides.' }
        }
      ]
    }
  ]
});
