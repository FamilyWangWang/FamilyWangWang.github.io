/* L-C10 · Ananas gegen Gelatine: Enzyme bei der Arbeit / 菠萝对明胶：看酶怎样工作 / Pineapple against gelatine: enzymes at work */
Lab.lesson({
  id: 'L-C10',
  requires: [{ src: 'sims/gelatine3d.js', module: true }],
  sim: () => Sims.gelatine3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { saft: 'ananas', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'warm', reset: true, locked: ['saft', 'vor', 'ph', 'bad'] },
      text: {
        de: 'Götterspeise mit frischer Ananas wird nicht fest. In der Ananas steckt **Bromelain**, ein Enzym, das Eiweiß zerschneidet. Und Gelatine ist Eiweiß.\n\nDas lässt sich messen: feste Gelatine unten im Röhrchen, Saft darauf. Wo das Enzym gearbeitet hat, ist die Gelatine flüssig. Man liest die **Tiefe in Millimetern** ab.',
        zh: '加了鲜菠萝的果冻凝不起来。菠萝里有**菠萝蛋白酶**，它能剪断蛋白质，而明胶就是蛋白质。\n\n这可以测量：管底是凝固的明胶，上面倒果汁。酶作用过的地方，明胶变成液体。读出**深度（毫米）**即可。',
        en: 'Jelly with fresh pineapple does not set. Pineapple contains **bromelain**, an enzyme that cuts protein. And gelatine is protein.\n\nThis can be measured: solid gelatine at the bottom of the tube, juice on top. Where the enzyme has worked, the gelatine is liquid. One reads the **depth in millimetres**.'
      }
    },
    {
      type: 'predict',
      sim: { saft: 'ananas', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'warm', hide: true, reset: true, locked: ['saft', 'vor', 'ph', 'bad', 't'] },
      text: {
        de: 'Dosenananas wurde beim Haltbarmachen stark erhitzt. Kann man mit ihr Götterspeise machen?',
        zh: '罐头菠萝在加工时经过高温加热。能用它做果冻吗？',
        en: 'Tinned pineapple was strongly heated to preserve it. Can one make jelly with it?'
      },
      options: [
        { de: 'Nein, Ananas verhindert es immer.', zh: '不能，菠萝总会使果冻凝不起来。', en: 'No, pineapple always prevents it.' },
        { de: 'Ja, die Hitze hat das Enzym zerstört.', zh: '能，高温破坏了酶。', en: 'Yes, the heat has destroyed the enzyme.' },
        { de: 'Nein, Hitze macht das Enzym noch stärker.', zh: '不能，高温使酶更强。', en: 'No, heat makes the enzyme even stronger.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { saft: 'ananas', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'warm', reset: true, locked: ['vor', 'ph', 'bad'] },
      text: {
        de: 'Lies nach **12 Stunden** ab: einmal mit Ananassaft, einmal mit Wasser statt Saft.',
        zh: '**12 小时**后读数：一次用菠萝汁，一次用水代替。',
        en: 'Read after **12 hours**: once with pineapple juice, once with water instead of juice.'
      },
      goal: s => s.seen.includes('ananas:20:6:20') && s.seen.includes('wasser:20:6:20'),
      done: {
        de: '12 mm gegen 0 mm. Ohne die Wasserprobe wüsstest du nicht, ob sich Gelatine vielleicht von selbst auflöst.',
        zh: '12 mm 对 0 mm。没有水这一管，你就不知道明胶是不是自己会化开。',
        en: '12 mm against 0 mm. Without the water sample you would not know whether gelatine perhaps dissolves by itself.'
      }
    },
    {
      type: 'task',
      sim: { saft: 'ananas', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'warm', reset: true, locked: ['saft', 'ph', 'bad'] },
      text: {
        de: 'Der Saft wird vorher 10 Minuten erwärmt und wieder abgekühlt. Miss nach 12 Stunden für **20, 40, 60, 70 und 80 °C**.',
        zh: '果汁事先加热 10 分钟再冷却。测出 **20、40、60、70、80 °C** 时 12 小时后的深度。',
        en: 'The juice is heated for 10 minutes beforehand and cooled again. Measure after 12 hours for **20, 40, 60, 70 and 80 °C**.'
      },
      goal: s => [20, 40, 60, 70, 80].every(v => s.seen.includes('ananas:' + v + ':6:20')),
      done: {
        de: '12, 12, 8, 2 und 0 mm. Bis 40 °C passiert dem Enzym nichts. Darüber verliert es seine Form und bleibt auch nach dem Abkühlen kaputt: Es ist **denaturiert**.',
        zh: '12、12、8、2、0 mm。40 °C 以下，酶没事。再高它就失去形状，冷却后也恢复不了：它**变性**了。',
        en: '12, 12, 8, 2 and 0 mm. Up to 40 °C nothing happens to the enzyme. Above that it loses its shape and stays broken even after cooling: it is **denatured**.'
      }
    },
    {
      type: 'predict',
      sim: { saft: 'ananas', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'warm', hide: true, reset: true, locked: ['saft', 'vor', 'ph', 'bad', 't'] },
      text: {
        de: 'Jemand schlägt vor: „Stell das Gestell bei 40 °C auf, dann geht es schneller.“ Was ist daran das Problem?',
        zh: '有人建议：“把试管架放在 40 °C，会快一些。”问题在哪里？',
        en: 'Someone suggests: “Put the rack at 40 °C, then it goes faster.” What is the problem?'
      },
      options: [
        { de: 'Bei 40 °C ist das Enzym zerstört.', zh: '40 °C 时酶被破坏了。', en: 'At 40 °C the enzyme is destroyed.' },
        { de: 'Bei 40 °C verdunstet der Saft vollständig.', zh: '40 °C 时果汁会全部蒸发。', en: 'At 40 °C the juice evaporates completely.' },
        { de: 'Bei 40 °C schmilzt die Gelatine von selbst.', zh: '40 °C 时明胶自己就会熔化。', en: 'At 40 °C the gelatine melts by itself.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { saft: 'wasser', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'warm', reset: true, locked: ['saft', 'vor', 'ph'] },
      text: {
        de: 'Überprüfe das mit der **Kontrolle**: Wasser statt Saft, 12 Stunden bei 40 °C.',
        zh: '用**对照**检验：以水代替果汁，在 40 °C 放 12 小时。',
        en: 'Check this with the **control**: water instead of juice, 12 hours at 40 °C.'
      },
      goal: s => s.seen.includes('wasser:20:6:40'),
      done: {
        de: 'Alles flüssig, ganz ohne Enzym! Das Messverfahren selbst versagt bei 40 °C. Darum haben wir den Saft **vorher** erwärmt und alles bei 20 °C gemessen.',
        zh: '全变成液体了，根本不需要酶！在 40 °C，测量方法本身失效。所以我们是**事先**加热果汁，再统一在 20 °C 下测量。',
        en: 'All liquid, with no enzyme at all! At 40 °C the method of measuring itself fails. That is why we heated the juice **beforehand** and measured everything at 20 °C.'
      }
    },
    {
      type: 'task',
      sim: { saft: 'ananas', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'ph', reset: true, locked: ['saft', 'vor', 'bad'] },
      text: {
        de: 'Nun der **pH-Wert**. Miss nach 12 Stunden bei pH 2, 4, 6, 8 und 10.',
        zh: '现在看 **pH**。测出 pH 2、4、6、8、10 时 12 小时后的深度。',
        en: 'Now the **pH**. Measure after 12 hours at pH 2, 4, 6, 8 and 10.'
      },
      goal: s => [2, 4, 6, 8, 10].every(p => s.seen.includes('ananas:20:' + p + ':20')),
      done: {
        de: 'Am meisten bei pH 6, stark sauer und stark basisch fast nichts. Diesen besten Wert nennt man **Optimum**. Jedes Enzym hat sein eigenes: Pepsin im Magen arbeitet bei pH 2 am besten.',
        zh: 'pH 6 时最多，强酸性和强碱性时几乎没有。这个最佳值叫**最适 pH**。每种酶各不相同：胃里的胃蛋白酶在 pH 2 时工作得最好。',
        en: 'Most at pH 6, almost nothing when strongly acidic or strongly basic. This best value is called the **optimum**. Every enzyme has its own: pepsin in the stomach works best at pH 2.'
      }
    },
    {
      type: 'predict',
      sim: { saft: 'ananas', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'ph', hide: true, reset: true, locked: ['saft', 'vor', 'ph', 'bad', 't'] },
      text: {
        de: 'Nach 12 Stunden sind 12 mm flüssig. Das Enzym wird dabei nicht verbraucht. Was erwartest du nach **weiteren 12 Stunden** unter gleichen Bedingungen?',
        zh: '12 小时后有 12 mm 变成液体。酶在这过程中没有消耗掉。条件不变，**再过 12 小时**会怎样？',
        en: 'After 12 hours 12 mm are liquid. The enzyme is not used up in the process. What do you expect after **another 12 hours** under the same conditions?'
      },
      options: [
        { de: 'Es wird noch mehr Gelatine flüssig.', zh: '还有更多明胶变成液体。', en: 'Even more gelatine becomes liquid.' },
        { de: 'Es bleibt genau bei 12 mm, das Enzym ist aufgebraucht.', zh: '正好停在 12 mm，酶用完了。', en: 'It stays exactly at 12 mm, the enzyme is used up.' },
        { de: 'Die Gelatine wird wieder fest.', zh: '明胶又重新凝固。', en: 'The gelatine becomes solid again.' }
      ],
      answer: 0
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Kiwi enthält ein Enzym, das Eiweiß spaltet. Was tust du, damit deine Kiwi-Götterspeise fest wird?',
            zh: '猕猴桃含有能分解蛋白质的酶。怎样让猕猴桃果冻凝固？',
            en: 'Kiwi contains an enzyme that splits protein. What do you do so that your kiwi jelly sets?'
          },
          options: [
            { de: 'die Kiwi vorher kurz kochen', zh: '先把猕猴桃煮一下', en: 'boil the kiwi briefly first' },
            { de: 'mehr Kiwi nehmen', zh: '多放猕猴桃', en: 'use more kiwi' },
            { de: 'die Kiwi vorher einfrieren und auftauen', zh: '先冷冻再解冻', en: 'freeze and thaw the kiwi first' }
          ],
          answer: 0,
          explain: { de: 'Kochen denaturiert das Enzym, Einfrieren nicht.', zh: '煮会使酶变性，冷冻不会。', en: 'Boiling denatures the enzyme, freezing does not.' }
        },
        {
          q: {
            de: 'Warum arbeitet ein Enzym bei 5 °C langsam, aber nach dem Erwärmen auf 20 °C wieder normal?',
            zh: '为什么酶在 5 °C 时很慢，回到 20 °C 又正常了？',
            en: 'Why does an enzyme work slowly at 5 °C but normally again after warming to 20 °C?'
          },
          options: [
            { de: 'Kälte denaturiert es für immer.', zh: '低温使它永久变性。', en: 'Cold denatures it for ever.' },
            {
              de: 'Kälte macht nur die Teilchen langsam, die Form bleibt heil.',
              zh: '低温只是让粒子变慢，形状完好。',
              en: 'Cold only makes the particles slow, the shape stays intact.'
            },
            { de: 'Bei 5 °C gibt es kein Enzym.', zh: '5 °C 时没有酶。', en: 'At 5 °C there is no enzyme.' }
          ],
          answer: 1,
          explain: { de: 'Hitze zerstört, Kälte bremst nur.', zh: '热会破坏，冷只会减慢。', en: 'Heat destroys, cold only slows down.' }
        },
        {
          q: { de: 'Welche Größe zeigt hier die Aktivität des Enzyms?', zh: '这里用哪个量表示酶的活性？', en: 'Which quantity shows the activity of the enzyme here?' },
          options: [
            { de: 'die Farbe des Safts', zh: '果汁的颜色', en: 'the colour of the juice' },
            { de: 'die Höhe des Röhrchens', zh: '试管的高度', en: 'the height of the tube' },
            { de: 'die Tiefe der verflüssigten Gelatine in gleicher Zeit', zh: '相同时间内液化的明胶深度', en: 'the depth of liquefied gelatine in equal time' }
          ],
          answer: 2,
          explain: { de: 'Mehr Millimeter in 12 Stunden heißt aktiver.', zh: '12 小时里毫米数越大，活性越强。', en: 'More millimetres in 12 hours means more active.' }
        }
      ]
    }
  ]
});
