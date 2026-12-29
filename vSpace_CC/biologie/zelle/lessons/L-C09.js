/* L-C09 · Das nackte Ei: Osmose zum Wiegen / 无壳蛋：称得出来的渗透 / The naked egg: osmosis you can weigh */
Lab.lesson({
  id: 'L-C09',
  requires: [{ src: 'sims/ei3d.js', module: true }],
  sim: () => Sims.ei3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'essig', te: 0, x: false, reset: true, locked: [] },
      text: {
        de: 'Ein rohes Hühnerei liegt in Haushaltsessig. Die **Schale** besteht aus Kalk, also Calciumcarbonat. Essigsäure löst ihn auf, dabei entweicht Kohlendioxid.\n\nUnter der Schale liegt eine dünne Haut. Sie lässt Wasser durch, Zucker und Eiweiß aber nicht: Sie ist **halbdurchlässig** (semipermeabel). Damit ist das Ei ein Riesenmodell einer Zelle.',
        zh: '一枚生鸡蛋放在食醋里。**蛋壳**是石灰质，即碳酸钙。醋酸把它溶解，同时放出二氧化碳。\n\n壳下面有一层薄膜。水能通过，糖和蛋白质却不能：它是**半透膜**。这样，鸡蛋就成了一个巨大的细胞模型。',
        en: 'A raw hen’s egg lies in household vinegar. The **shell** consists of lime, that is calcium carbonate. Acetic acid dissolves it and carbon dioxide escapes.\n\nUnder the shell lies a thin skin. It lets water through, but not sugar or protein: it is **semipermeable**. This makes the egg a giant model of a cell.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'essig', te: 0, x: false, reset: true, locked: [] },
      text: {
        de: 'Lass das Ei im Essig, bis von der **Schale** nichts mehr übrig ist.',
        zh: '让鸡蛋泡在醋里，直到**蛋壳**完全消失。',
        en: 'Leave the egg in vinegar until nothing of the **shell** is left.'
      },
      goal: s => s.te >= 20 && s.seen.includes('essig:' + s.te),
      done: {
        de: 'Nach etwa 20 Stunden ist die Schale weg. Das nackte Ei wird abgespült, abgetupft und gewogen: **70,0 g**. Jetzt beginnt der eigentliche Versuch.',
        zh: '大约 20 小时后，蛋壳没了。把无壳蛋冲洗、吸干、称重：**70.0 g**。真正的实验现在才开始。',
        en: 'After about 20 hours the shell is gone. The naked egg is rinsed, dabbed dry and weighed: **70.0 g**. Now the real experiment begins.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bad', c: 0, x: false, t: 0, hide: true, reset: true, locked: ['te', 'c', 't', 'tipp'] },
      text: {
        de: 'Das nackte Ei (70,0 g) kommt für 24 Stunden in **reines Wasser**. Was zeigt die Waage danach?',
        zh: '无壳蛋（70.0 g）在**纯水**里放 24 小时。之后天平显示多少？',
        en: 'The naked egg (70.0 g) goes into **pure water** for 24 hours. What does the balance show afterwards?'
      },
      options: [
        { de: 'weniger als 70,0 g', zh: '少于 70.0 g', en: 'less than 70.0 g' },
        { de: 'mehr als 70,0 g', zh: '多于 70.0 g', en: 'more than 70.0 g' },
        { de: 'weiterhin 70,0 g', zh: '仍是 70.0 g', en: 'still 70.0 g' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bad', c: 0, x: false, t: 0, reset: true, locked: ['te', 'tipp'] },
      text: {
        de: 'Wiege nach 24 Stunden: einmal in reinem Wasser, einmal in Wasser mit **40 %** Zucker.',
        zh: '分别在纯水和含糖 **40 %** 的水中放 24 小时，再称重。',
        en: 'Weigh after 24 hours: once in pure water, once in water with **40 %** sugar.'
      },
      goal: s => s.seen.includes('b:0') && s.seen.includes('b:40'),
      done: {
        de: '83,3 g und 46,9 g. Wasser wandert immer dorthin, wo mehr gelöste Stoffe sind. Im reinen Wasser strömt es ins Ei, im Zuckerwasser hinaus. Das ist **Osmose**.',
        zh: '83.3 g 和 46.9 g。水总是流向溶质更多的一边。在纯水里，水流进蛋里；在糖水里，水流出来。这就是**渗透**。',
        en: '83.3 g and 46.9 g. Water always moves to where there are more dissolved substances. In pure water it flows into the egg, in sugar water out of it. That is **osmosis**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bad', c: 0, x: false, t: 0, hide: true, reset: true, locked: ['te', 'c', 't', 'tipp'] },
      text: {
        de: 'In welchem Bad würde sich die Masse des Eis **gar nicht** ändern?',
        zh: '在哪种水里，鸡蛋的质量**完全不变**？',
        en: 'In which bath would the mass of the egg **not change at all**?'
      },
      options: [
        {
          de: 'Gleich viel Wasser strömt hinein wie hinaus: Die Lösung zieht Wasser so stark an wie das Eiinnere.',
          zh: '流进和流出的水一样多：溶液对水的吸引和蛋的内部一样强。',
          en: 'As much water flows in as out: the solution attracts water as strongly as the inside of the egg.'
        },
        { de: 'In reinem Wasser, denn dort ist kein Zucker, der stört.', zh: '在纯水里，因为没有糖来干扰。', en: 'In pure water, because there is no sugar to disturb.' },
        { de: 'In keinem, die Masse ändert sich immer.', zh: '没有这样的水，质量总会变。', en: 'In none, the mass always changes.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bad', c: 0, x: false, t: 0, reset: true, locked: ['te', 'tipp'] },
      text: {
        de: 'Nimm die ganze Messreihe auf: **alle sechs** Zuckerlösungen, jeweils 24 Stunden.',
        zh: '完成整组测量：**六种**糖溶液，各 24 小时。',
        en: 'Record the whole series: **all six** sugar solutions, 24 hours each.'
      },
      goal: s => [0, 5, 10, 20, 40, 60].every(c => s.seen.includes('b:' + c)),
      done: {
        de: 'Die Linie schneidet die Null bei 10 %. Diese Lösung heißt **isotonisch**. Schwächere sind hypotonisch, das Ei quillt. Stärkere sind hypertonisch, es schrumpft.',
        zh: '连线在 10 % 处过零。这种溶液叫**等渗**溶液。更稀的是低渗，蛋会胀大；更浓的是高渗，蛋会缩小。',
        en: 'The line crosses zero at 10 %. This solution is called **isotonic**. Weaker ones are hypotonic, the egg swells. Stronger ones are hypertonic, it shrinks.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bad', c: 20, x: false, t: 0, hide: true, reset: true, locked: ['te', 'c', 't', 'tipp'] },
      text: {
        de: 'Warum gibt man die Änderung in **Prozent** an und nicht in Gramm?',
        zh: '为什么用**百分比**而不是克来表示变化？',
        en: 'Why does one state the change in **per cent** and not in grams?'
      },
      options: [
        { de: 'weil Prozent genauer messen als Gramm', zh: '因为百分比比克测得更准', en: 'because per cent measure more precisely than grams' },
        { de: 'weil die Waage nur Prozent anzeigt', zh: '因为天平只显示百分比', en: 'because the balance shows only per cent' },
        { de: 'weil nicht jedes Ei am Anfang gleich schwer ist', zh: '因为每枚蛋起始质量不一样', en: 'because not every egg has the same mass at the start' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bad', c: 20, x: true, t: 0, tipp: 0, reset: true, seen: ['b:0', 'b:5', 'b:10', 'b:20', 'b:40', 'b:60'], locked: ['te', 'c'] },
      text: {
        de: 'Ein **unbekannter Sirup**. Lege das Ei 24 Stunden hinein und bestimme mit deiner Kurve, wie viel Zucker er enthält.',
        zh: '一种**未知糖浆**。把蛋放进去 24 小时，再用你的曲线确定它含多少糖。',
        en: 'An **unknown syrup**. Put the egg in for 24 hours and use your curve to find how much sugar it contains.'
      },
      goal: s => s.x === true && s.t === 24 && s.tipp === 20,
      done: {
        de: '−15 % gehört zu 20 % Zucker. Deine Messreihe ist zur **Kalibrierkurve** geworden: Das Ei misst jetzt Konzentrationen.',
        zh: '−15 % 对应含糖 20 %。你的测量数据成了**校准曲线**：现在鸡蛋可以用来测浓度了。',
        en: '−15 % belongs to 20 % sugar. Your series has become a **calibration curve**: the egg now measures concentrations.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein nacktes Ei wiegt vorher 60 g und nachher 69 g. Wie groß ist die Änderung?',
            zh: '一枚无壳蛋，之前 60 g，之后 69 g。变化是多少？',
            en: 'A naked egg weighs 60 g before and 69 g afterwards. How big is the change?'
          },
          options: [{ de: '+9 %', zh: '+9 %', en: '+9 %' }, { de: '+15 %', zh: '+15 %', en: '+15 %' }, { de: '+13 %', zh: '+13 %', en: '+13 %' }],
          answer: 1,
          explain: { de: '9 g von 60 g sind 15 %.', zh: '60 g 中的 9 g 是 15 %。', en: '9 g out of 60 g is 15 %.' }
        },
        {
          q: { de: 'Rote Blutkörperchen kommen in reines Wasser. Was geschieht?', zh: '把红细胞放进纯水，会怎样？', en: 'Red blood cells are put into pure water. What happens?' },
          options: [
            { de: 'Sie nehmen Wasser auf und platzen.', zh: '吸水，最后破裂。', en: 'They take up water and burst.' },
            { de: 'Sie schrumpfen.', zh: '缩小。', en: 'They shrink.' },
            { de: 'Nichts.', zh: '没有变化。', en: 'Nothing.' }
          ],
          answer: 0,
          explain: { de: 'Darum sind Infusionen isotonisch.', zh: '所以输液用的是等渗溶液。', en: 'That is why infusions are isotonic.' }
        },
        {
          q: { de: 'Warum tupft man das Ei vor jedem Wiegen trocken?', zh: '为什么每次称量前要把蛋吸干？', en: 'Why does one dab the egg dry before each weighing?' },
          options: [
            { de: 'damit die Haut nicht reißt', zh: '免得膜破掉', en: 'so that the skin does not tear' },
            { de: 'damit das Ei schneller schrumpft', zh: '让蛋缩得更快', en: 'so that the egg shrinks faster' },
            { de: 'weil anhaftendes Wasser mitgewogen würde', zh: '否则附着的水也会被称进去', en: 'because water sticking to it would be weighed as well' }
          ],
          answer: 2,
          explain: { de: 'Ein Fehler, der sich leicht vermeiden lässt.', zh: '这是一个很容易避免的误差。', en: 'An error that is easy to avoid.' }
        }
      ]
    }
  ]
});
