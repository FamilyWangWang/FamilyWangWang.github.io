/* EX-B03 · Genau oder nur gleichmäßig? Fehler finden und korrigieren / 准确还是只是稳定？找出误差并修正 / Accurate or only steady? Finding and correcting errors */
Lab.lesson({
  id: 'EX-B03',
  requires: [{ src: 'sims/ziel3d.js', module: true }],
  sim: () => Sims.ziel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'scheibe', streu: 'gross', vers: false, n: 5, reset: true, locked: ['streu', 'vers', 'n'] },
      text: {
        de: 'Ein Rohr schießt kleine Kugeln auf eine Scheibe. Jeder Treffer steht für eine **Messung**, die Mitte der Scheibe für den **wahren Wert**.\n\nDas goldene Kreuz zeigt die Mitte aller Treffer, also den Mittelwert.',
        zh: '一根管子把小球射向靶子。每个命中点代表一次**测量**，靶心代表**真实值**。\n\n金色十字标出所有命中点的中心，也就是平均值。',
        en: 'A tube shoots small balls at a target. Every hit stands for one **measurement**, the centre of the target for the **true value**.\n\nThe golden cross shows the centre of all hits, that is, the mean.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'scheibe', streu: 'gross', vers: false, n: 5, reset: true, locked: ['streu', 'vers'] },
      text: {
        de: 'Schieße **40 Kugeln** statt 5. Was macht das goldene Kreuz?',
        zh: '不射 5 个，射 **40 个球**。金色十字怎么变？',
        en: 'Shoot **40 balls** instead of 5. What does the golden cross do?'
      },
      goal: s => s.seen.includes('s:gross:0:40'),
      done: {
        de: 'Es rückt von 1,9 cm auf 0,3 cm an die Mitte heran. Die Treffer streuen zufällig in alle Richtungen. Bei vielen Schüssen heben sich diese **zufälligen Abweichungen** fast auf.',
        zh: '它离靶心从 1.9 cm 缩到 0.3 cm。命中点向各个方向随机散开。射得多了，这些**随机误差**几乎互相抵消。',
        en: 'It moves from 1.9 cm to 0.3 cm from the centre. The hits scatter at random in all directions. With many shots these **random deviations** almost cancel out.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'scheibe', streu: 'klein', vers: true, n: 5, hide: true, locked: ['streu', 'vers', 'n'] },
      text: {
        de: 'Jetzt streut das Rohr nur wenig, aber es ist **verstellt**: Es zielt daneben. Du schießt erst 5, dann 40 Kugeln. Kommt das goldene Kreuz dadurch in die Mitte?',
        zh: '现在管子散得很少，但它**装偏了**，瞄的不是靶心。先射 5 个，再射 40 个。金色十字会因此移到靶心吗？',
        en: 'Now the tube scatters only a little, but it is **out of line**: it aims beside the centre. You shoot first 5, then 40 balls. Does this bring the golden cross to the centre?'
      },
      options: [
        { de: 'Ja, viele Schüsse helfen immer.', zh: '会，射得多总有用。', en: 'Yes, many shots always help.' },
        { de: 'Nein, es bleibt etwa gleich weit weg.', zh: '不会，还是差不多那么远。', en: 'No, it stays about as far away.' },
        { de: 'Nein, es wandert immer weiter weg.', zh: '不会，还会越走越远。', en: 'No, it moves further and further away.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'scheibe', streu: 'klein', vers: true, n: 5, reset: true, locked: ['streu', 'vers'] },
      text: { de: 'Schieße **40 Kugeln** mit dem verstellten Rohr.', zh: '用装偏的管子射 **40 个球**。', en: 'Shoot **40 balls** with the tube out of line.' },
      goal: s => s.seen.includes('s:klein:1:40'),
      done: {
        de: 'Etwa 7 cm daneben, bei 5 Schüssen wie bei 40. Das ist eine **systematische Abweichung**: Alle Treffer sind in dieselbe Richtung verschoben. Sie sehen schön gleichmäßig aus und sind doch falsch.',
        zh: '偏了大约 7 cm，射 5 个和 40 个都一样。这是**系统误差**：所有命中点都往同一方向偏。看上去很整齐，却都是错的。',
        en: 'About 7 cm off, with 5 shots just as with 40. This is a **systematic deviation**: all hits are shifted in the same direction. They look nice and steady and yet they are wrong.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'waage', art: 'null', m: 0, korr: 'ohne', reset: true, locked: ['art', 'm', 'korr'] },
      text: {
        de: 'Im echten Leben ist keine Zielscheibe aufgemalt, denn den wahren Wert kennt man nicht. Wie findet man dann eine systematische Abweichung?\n\nMan misst etwas, dessen Wert man **schon kennt**. Hier sind es genaue Gewichtsstücke zu je 100 g. Diese Waage ist leer und zeigt trotzdem 12 g an.',
        zh: '现实中没有画好的靶子，因为真实值并不知道。那怎样发现系统误差呢？\n\n去测一个**已经知道**数值的东西。这里用的是每个 100 g 的准确砝码。这台秤上什么都没有，却显示 12 g。',
        en: 'In real life there is no target painted on, because the true value is not known. How then does one find a systematic deviation?\n\nOne measures something whose value is **already known**. Here these are accurate weights of 100 g each. This scale is empty and still shows 12 g.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'waage', art: 'null', m: 0, korr: 'ohne', reset: true, locked: ['art'] },
      text: {
        de: 'Lege auf Waage **A** nacheinander **200 g** und **500 g**. Wähle dann die Korrektur, mit der **500 g** richtig angezeigt werden.',
        zh: '在秤 **A** 上先后放 **200 g** 和 **500 g**。然后选出能让 **500 g** 显示正确的修正。',
        en: 'Put **200 g** and then **500 g** on scale **A**. Then choose the correction with which **500 g** is shown correctly.'
      },
      goal: s => s.seen.includes('w:null:200') && s.seen.includes('k:null:ab:500'),
      done: {
        de: '212 g und 512 g: Waage A zeigt immer 12 g zu viel. Das ist ein **Nullpunktfehler**. Man zieht 12 g ab oder stellt die leere Waage vor dem Messen auf null.',
        zh: '212 g 和 512 g：秤 A 总是多 12 g。这叫**零点误差**。可以减去 12 g，或者测量前先把空秤调零。',
        en: '212 g and 512 g: scale A always shows 12 g too much. This is a **zero error**. One subtracts 12 g or sets the empty scale to zero before measuring.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'waage', art: 'faktor', m: 0, korr: 'ohne', reset: true, locked: ['art'] },
      text: {
        de: 'Waage **B** zeigt leer 0 g an. Ist sie also in Ordnung? Prüfe sie mit **200 g** und **500 g** und finde die passende Korrektur bei 500 g.',
        zh: '秤 **B** 空着时显示 0 g。那它就没问题吗？用 **200 g** 和 **500 g** 检验，并在 500 g 时找出合适的修正。',
        en: 'Scale **B** shows 0 g when empty. So is it all right? Test it with **200 g** and **500 g** and find the fitting correction at 500 g.'
      },
      goal: s => s.seen.includes('w:faktor:200') && s.seen.includes('k:faktor:mal:500'),
      done: {
        de: '210 g und 525 g: Hier wächst der Fehler mit, es sind immer 5 % zu viel. Man teilt durch 1,05. Ein Blick auf die Null genügt also nicht. Prüfe ein Messgerät immer an **zwei** bekannten Werten.',
        zh: '210 g 和 525 g：这里误差跟着变大，总是多 5 %。要除以 1.05。所以只看零点是不够的。检验测量仪器，总要用**两个**已知的值。',
        en: '210 g and 525 g: here the error grows along, it is always 5 % too much. One divides by 1.05. So a look at the zero is not enough. Always test an instrument with **two** known values.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'waage', art: 'null', m: 0, apfel: true, korr: 'ohne', reset: true, hide: true, locked: ['art', 'm', 'korr'] },
      text: {
        de: 'Auf Waage **A** liegt ein Apfel. Sie zeigt 162 g an. Wie schwer ist er wirklich?',
        zh: '秤 **A** 上放着一个苹果，显示 162 g。它实际多重？',
        en: 'An apple lies on scale **A**. It shows 162 g. How heavy is it really?'
      },
      options: [{ de: '150 g', zh: '150 g', en: '150 g' }, { de: '154 g', zh: '154 g', en: '154 g' }, { de: '174 g', zh: '174 g', en: '174 g' }],
      answer: 0
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zehn Messungen liegen dicht beieinander. Was weiß man sicher?',
            zh: '十次测量的结果非常接近。能确定什么？',
            en: 'Ten measurements lie close together. What is known for certain?'
          },
          options: [
            { de: 'Sie liegen nahe am wahren Wert.', zh: '它们接近真实值。', en: 'They lie near the true value.' },
            { de: 'Die zufälligen Abweichungen sind klein.', zh: '随机误差很小。', en: 'The random deviations are small.' },
            { de: 'Das Messgerät ist richtig eingestellt.', zh: '测量仪器调得很准。', en: 'The instrument is set correctly.' }
          ],
          answer: 1,
          explain: { de: 'Eine systematische Abweichung sieht man daran nicht.', zh: '从这里看不出系统误差。', en: 'A systematic deviation cannot be seen from this.' }
        },
        {
          q: {
            de: 'Ein Maßband ist ausgeleiert und 2 % zu lang geworden. Was für eine Abweichung ist das?',
            zh: '一把软尺被拉松了，长了 2 %。这是哪种误差？',
            en: 'A measuring tape is worn and has become 2 % too long. What kind of deviation is this?'
          },
          options: [
            { de: 'eine zufällige', zh: '随机误差', en: 'a random one' },
            { de: 'eine systematische', zh: '系统误差', en: 'a systematic one' },
            { de: 'gar keine', zh: '没有误差', en: 'none at all' }
          ],
          answer: 1,
          explain: { de: 'Jede Messung wird davon in dieselbe Richtung verfälscht.', zh: '每次测量都被它往同一方向带偏。', en: 'It falsifies every measurement in the same direction.' }
        },
        {
          q: {
            de: 'Eine Waage zeigt leer 0 g an und bei einem 100-g-Stück 98 g. Was zeigt sie wohl bei 500 g, wenn der Fehler mitwächst?',
            zh: '一台秤空着时显示 0 g，放 100 g 砝码时显示 98 g。如果误差按比例增大，放 500 g 时显示多少？',
            en: 'A scale shows 0 g when empty and 98 g for a 100 g weight. What will it show for 500 g if the error grows in proportion?'
          },
          options: [{ de: '498 g', zh: '498 g', en: '498 g' }, { de: '502 g', zh: '502 g', en: '502 g' }, { de: '490 g', zh: '490 g', en: '490 g' }],
          answer: 2,
          explain: { de: '5 · 98 = 490', zh: '5 × 98 = 490', en: '5 · 98 = 490' }
        }
      ]
    }
  ]
});
