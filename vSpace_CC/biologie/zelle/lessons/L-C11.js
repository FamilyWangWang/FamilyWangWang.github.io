/* L-C11 · Was mag Hefe? Gärröhrchen im Vergleich / 酵母爱吃什么？比较发酵管 / What does yeast like? Comparing fermentation tubes */
Lab.lesson({
  id: 'L-C11',
  requires: [{ src: 'sims/gaerrohr3d.js', module: true }],
  sim: () => Sims.gaerrohr3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { z: 'trauben', T: 35, t: 0, reihe: 'z', reset: true, locked: ['z', 'T'] },
      text: {
        de: 'Ein **Gärröhrchen** ist auf einer Seite geschlossen. Du füllst es ganz mit Hefe, Wasser und Zucker. Das Gas, das die Hefe macht, sammelt sich oben im geschlossenen Arm und drückt die Flüssigkeit in den offenen.\n\nSo kannst du genau ablesen, wie viel **Kohlendioxid** entstanden ist. Schiebe die Zeit bis 60 Minuten.',
        zh: '**发酵管**的一端是封闭的。把酵母、水和糖灌满。酵母产生的气体聚在封闭的管顶，把液体压到开口的一侧。\n\n这样就能准确读出生成了多少**二氧化碳**。把时间拖到 60 分钟看看。',
        en: 'A **fermentation tube** is closed on one side. You fill it completely with yeast, water and sugar. The gas the yeast makes gathers at the top of the closed arm and pushes the liquid into the open one.\n\nSo you can read exactly how much **carbon dioxide** has formed. Move the time to 60 minutes.'
      }
    },
    {
      type: 'predict',
      sim: { z: 'milch', T: 35, t: 0, reihe: 'z', hide: true, reset: true, locked: ['z', 'T', 't'] },
      text: {
        de: 'Drei Zucker stehen bereit: Traubenzucker, Haushaltszucker und **Milchzucker**. Bäckerhefe soll sie vergären. Was erwartest du?',
        zh: '有三种糖：葡萄糖、白糖和**乳糖**。让面包酵母来发酵。你预计怎样？',
        en: 'Three sugars are ready: glucose, household sugar and **lactose**. Baker’s yeast is to ferment them. What do you expect?'
      },
      options: [
        { de: 'Mit einem der drei Zucker entsteht gar kein Gas.', zh: '其中一种糖完全不产生气体。', en: 'With one of the three sugars no gas forms at all.' },
        { de: 'Alle drei geben gleich viel Gas, Zucker ist Zucker.', zh: '三种产生的气体一样多，糖都是糖。', en: 'All three give the same amount of gas, sugar is sugar.' },
        { de: 'Milchzucker gibt am meisten Gas.', zh: '乳糖产生的气体最多。', en: 'Lactose gives the most gas.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { z: 'ohne', T: 35, t: 0, reihe: 'z', reset: true, locked: ['T'] },
      text: {
        de: 'Miss bei 35 °C nach mindestens **40 Minuten**: ohne Zucker, Traubenzucker, Haushaltszucker und Milchzucker.',
        zh: '在 35 °C 下至少测 **40 分钟**：不加糖、葡萄糖、白糖和乳糖。',
        en: 'Measure at 35 °C after at least **40 minutes**: no sugar, glucose, household sugar and lactose.'
      },
      goal: s => ['ohne', 'trauben', 'haushalt', 'milch'].every(z => s.seen.includes(z + ':35')),
      done: {
        de: '0 mL, 6 mL, 5,4 mL und 0 mL. Hefe kann Milchzucker nicht spalten, ihr fehlt das Enzym dafür. Haushaltszucker zerlegt sie zuerst, deshalb ist er etwas langsamer.',
        zh: '0、6、5.4、0 mL。酵母不能分解乳糖，因为它没有相应的酶。白糖要先拆开，所以稍慢一点。',
        en: '0 mL, 6 mL, 5.4 mL and 0 mL. Yeast cannot split lactose, it lacks the enzyme for it. It has to take household sugar apart first, so that is a little slower.'
      }
    },
    {
      type: 'predict',
      sim: { z: 'laktase', T: 35, t: 0, reihe: 'z', hide: true, reset: true, locked: ['z', 'T', 't'] },
      text: {
        de: '**Laktase** ist ein Enzym, das Milchzucker in zwei einfache Zucker spaltet, einer davon ist Traubenzucker. Man gibt es in das Röhrchen mit Milchzucker und Hefe. Was geschieht?',
        zh: '**乳糖酶**能把乳糖拆成两种简单的糖，其中一种是葡萄糖。把它加进装有乳糖和酵母的管子里，会怎样？',
        en: '**Lactase** is an enzyme that splits lactose into two simple sugars, one of them glucose. It is added to the tube with lactose and yeast. What happens?'
      },
      options: [
        { de: 'Weiterhin kein Gas, Hefe mag keine Milch.', zh: '仍然没有气体，酵母不喜欢牛奶。', en: 'Still no gas, yeast does not like milk.' },
        { de: 'Jetzt entsteht Gas.', zh: '现在产生气体了。', en: 'Now gas forms.' },
        { de: 'Die Laktase frisst die Hefe auf.', zh: '乳糖酶把酵母吃掉了。', en: 'The lactase eats the yeast.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { z: 'milch', T: 35, t: 0, reihe: 'z', reset: true, locked: ['T'] },
      text: {
        de: 'Prüfe **Milchzucker + Laktase** und zum Vergleich **Stärke**, jeweils mindestens 40 Minuten.',
        zh: '检验**乳糖 + 乳糖酶**，并用**淀粉**作比较，各至少 40 分钟。',
        en: 'Test **lactose + lactase** and, for comparison, **starch**, each for at least 40 minutes.'
      },
      goal: s => s.seen.includes('laktase:35') && s.seen.includes('staerke:35'),
      done: {
        de: '4,5 mL und 0,3 mL. Laktase macht den Zucker für die Hefe brauchbar. Genau das steckt auch in **laktosefreier Milch**. Stärke ist eine lange Zuckerkette, Hefe allein bekommt sie kaum auf.',
        zh: '4.5 mL 和 0.3 mL。乳糖酶让酵母用得上这种糖。**无乳糖牛奶**就是这样做的。淀粉是长长的糖链，酵母自己几乎拆不开。',
        en: '4.5 mL and 0.3 mL. Lactase makes the sugar usable for the yeast. The same is done in **lactose-free milk**. Starch is a long chain of sugars, yeast alone can hardly open it.'
      }
    },
    {
      type: 'predict',
      sim: { z: 'trauben', T: 50, t: 0, reihe: 'T', hide: true, reset: true, locked: ['z', 'T', 't'] },
      text: {
        de: 'Bei 35 °C arbeitet Hefe schneller als bei 20 °C. Und wie viel Gas gibt es nach 40 Minuten bei **50 °C**?',
        zh: '酵母在 35 °C 比 20 °C 时快。那么 **50 °C** 时，40 分钟后气体有多少？',
        en: 'At 35 °C yeast works faster than at 20 °C. And how much gas is there after 40 minutes at **50 °C**?'
      },
      options: [
        { de: 'mehr als bei 35 °C', zh: '比 35 °C 时多', en: 'more than at 35 °C' },
        { de: 'genauso viel wie bei 35 °C', zh: '和 35 °C 时一样多', en: 'just as much as at 35 °C' },
        { de: 'weniger als bei 35 °C', zh: '比 35 °C 时少', en: 'less than at 35 °C' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { z: 'trauben', T: 5, t: 0, reihe: 'T', reset: true, locked: ['z'] },
      text: {
        de: 'Nimm die **Temperaturkurve** auf: Traubenzucker bei allen fünf Temperaturen, mindestens 40 Minuten.',
        zh: '测出**温度曲线**：葡萄糖，五个温度，各至少 40 分钟。',
        en: 'Record the **temperature curve**: glucose at all five temperatures, at least 40 minutes each.'
      },
      goal: s => [5, 20, 35, 50, 65].every(T => s.seen.includes('trauben:' + T)),
      done: {
        de: '0,3 – 2,1 – 6 – 1,8 – 0 mL. Bis 35 °C wird alles schneller, danach gehen Enzyme und Zellen kaputt. Deshalb darf Hefeteig nicht zu heiß stehen.',
        zh: '0.3、2.1、6、1.8、0 mL。35 °C 以前越来越快，再高，酶和细胞就坏了。所以发面不能放在太热的地方。',
        en: '0.3 – 2.1 – 6 – 1.8 – 0 mL. Up to 35 °C everything gets faster, after that enzymes and cells break down. That is why yeast dough must not stand too hot.'
      }
    },
    {
      type: 'predict',
      sim: { z: 'trauben', T: 5, t: 0, reihe: 'T', hide: true, reset: true, locked: ['z', 'T', 't'] },
      text: {
        de: 'Bei 5 °C und bei 65 °C entsteht fast kein Gas. Beide Röhrchen kommen nun für eine Stunde in das Bad mit **35 °C**. Was erwartest du?',
        zh: '5 °C 和 65 °C 时几乎不产气。现在把这两支管都放进 **35 °C** 的水浴一小时。你预计怎样？',
        en: 'At 5 °C and at 65 °C almost no gas forms. Both tubes now go into the **35 °C** bath for an hour. What do you expect?'
      },
      options: [
        { de: 'Beide gären jetzt gut.', zh: '两支都发酵得很好。', en: 'Both ferment well now.' },
        { de: 'Nur das Röhrchen aus dem kalten Bad gärt.', zh: '只有从冷水浴拿出来的那支发酵。', en: 'Only the tube from the cold bath ferments.' },
        { de: 'Nur das Röhrchen aus dem heißen Bad gärt.', zh: '只有从热水浴拿出来的那支发酵。', en: 'Only the tube from the hot bath ferments.' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu dient das Röhrchen ohne Zucker?', zh: '不加糖的那支管有什么用？', en: 'What is the tube without sugar for?' },
          options: [
            {
              de: 'Es zeigt, wie viel Gas die Hefe ohne zugegebenen Zucker macht.',
              zh: '显示酵母在不加糖时能产生多少气体。',
              en: 'It shows how much gas the yeast makes without added sugar.'
            },
            { de: 'Es soll die Hefe schonen.', zh: '为了保护酵母。', en: 'It is meant to spare the yeast.' },
            { de: 'Es misst die Temperatur.', zh: '用来测温度。', en: 'It measures the temperature.' }
          ],
          answer: 0,
          explain: { de: 'Das ist die Kontrolle.', zh: '这就是对照。', en: 'That is the control.' }
        },
        {
          q: {
            de: 'Nach 40 min sind es 6 mL, nach 60 min 10 mL. Wie viel Gas entsteht in dieser Zeit pro Minute?',
            zh: '40 min 时 6 mL，60 min 时 10 mL。这段时间每分钟产生多少气体？',
            en: 'After 40 min there are 6 mL, after 60 min 10 mL. How much gas forms per minute in this time?'
          },
          options: [{ de: '0,15 mL', zh: '0.15 mL', en: '0.15 mL' }, { de: '0,17 mL', zh: '0.17 mL', en: '0.17 mL' }, { de: '0,2 mL', zh: '0.2 mL', en: '0.2 mL' }],
          answer: 2,
          explain: { de: '4 mL in 20 Minuten.', zh: '20 分钟 4 mL。', en: '4 mL in 20 minutes.' }
        },
        {
          q: {
            de: 'Mit der Hefe willst du prüfen, ob eine Milch laktosefrei ist. Welche Milch gärt?',
            zh: '你想用酵母检验牛奶是否不含乳糖。哪种牛奶会发酵？',
            en: 'With yeast you want to test whether a milk is lactose-free. Which milk ferments?'
          },
          options: [
            { de: 'die gewöhnliche', zh: '普通牛奶', en: 'the ordinary one' },
            { de: 'die laktosefreie, denn ihr Zucker ist schon gespalten', zh: '无乳糖牛奶，因为糖已经拆开了', en: 'the lactose-free one, because its sugar is already split' },
            { de: 'beide gleich', zh: '两种一样', en: 'both the same' }
          ],
          answer: 1,
          explain: { de: 'Dort liegt schon Traubenzucker vor.', zh: '里面已经有葡萄糖了。', en: 'There is already glucose in it.' }
        }
      ]
    }
  ]
});
