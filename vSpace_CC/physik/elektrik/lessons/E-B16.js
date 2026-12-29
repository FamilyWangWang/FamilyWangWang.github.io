/* E-B16 · Reiben und ordnen: Wer gibt Elektronen ab? / 摩擦再排队：谁会失去电子？ / Rubbing and ranking: who gives electrons away? */
Lab.lesson({
  id: 'E-B16',
  requires: [{ src: 'sims/reihe3d.js', module: true }],
  sim: () => Sims.reihe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { a: 'glas', b: 'ballon', r: false, an: '', feucht: false, reset: true, locked: ['a', 'b', 'feucht'] },
      text: {
        de: 'Reibt man zwei Stoffe aneinander, wandern **Elektronen** vom einen zum anderen. Der eine wird positiv, der andere negativ.\n\nUnser Prüfgerät ist eine leichte Kugel am Faden. Sie ist **negativ** geladen. Reibe Glas und Ballon und halte dann beide nacheinander an die Kugel.',
        zh: '两种材料互相摩擦时，**电子**会从一种跑到另一种上。一种带正电，另一种带负电。\n\n我们的检验工具是挂在线上的轻小球，它带**负电**。把玻璃和气球互相摩擦，再先后靠近小球。',
        en: 'If two materials are rubbed together, **electrons** move from one to the other. One becomes positive, the other negative.\n\nOur tester is a light ball on a thread. It is **negatively** charged. Rub glass and balloon and then hold both near the ball in turn.'
      }
    },
    {
      type: 'task',
      sim: { a: 'glas', b: 'ballon', r: false, an: '', feucht: false, reset: true, locked: ['a', 'b', 'feucht'] },
      text: { de: 'Prüfe nach dem Reiben **beide** Stoffe: Glas und Ballon.', zh: '摩擦后检验**两种**材料：玻璃和气球。', en: 'After rubbing, test **both** materials: glass and balloon.' },
      goal: s => s.seen.includes('glas:ballon') && s.seen.includes('ballon:glas'),
      done: {
        de: 'Der Ballon stößt die Kugel ab: Er ist negativ. Das Glas zieht sie stark an: Es ist positiv. Die Elektronen sind vom Glas zum Ballon gewandert.',
        zh: '气球把小球推开：它带负电。玻璃强烈地吸引小球：它带正电。电子从玻璃跑到了气球上。',
        en: 'The balloon repels the ball: it is negative. The glass attracts it strongly: it is positive. The electrons have moved from the glass to the balloon.'
      }
    },
    {
      type: 'predict',
      sim: { a: 'papier', b: 'wolle', r: false, an: '', feucht: false, hide: true, reset: true, locked: ['a', 'b', 'r', 'an', 'feucht'] },
      text: {
        de: 'Du hältst ein **ungeriebenes** Blatt Papier an die negative Kugel. Was macht sie?',
        zh: '把一张**没有摩擦过**的纸靠近带负电的小球。小球会怎样？',
        en: 'You hold an **unrubbed** sheet of paper near the negative ball. What does the ball do?'
      },
      options: [
        { de: 'Sie wird ein wenig angezogen.', zh: '被稍稍吸引。', en: 'It is attracted a little.' },
        { de: 'Sie wird abgestoßen.', zh: '被推开。', en: 'It is repelled.' },
        { de: 'Sie bewegt sich nie.', zh: '绝不会动。', en: 'It never moves.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { a: 'papier', b: 'wolle', r: false, an: '', feucht: false, reset: true, locked: ['a', 'b', 'r', 'feucht'] },
      text: { de: 'Probiere es aus, **ohne** zu reiben.', zh: '试一试，**不要**摩擦。', en: 'Try it **without** rubbing.' },
      goal: s => s.seen.includes('neutral'),
      done: {
        de: 'Ein wenig Anziehung! Die Kugel verschiebt im Papier die Ladungen, und die nahe Seite wird leicht positiv. Merke: Anziehung beweist nichts. **Nur Abstoßung** zeigt sicher, dass ein Körper gleich geladen ist.',
        zh: '有一点吸引！小球使纸里的电荷移动，靠近的一面略带正电。记住：吸引说明不了什么。**只有排斥**才能确定物体带同种电荷。',
        en: 'A little attraction! The ball shifts the charges in the paper, and the near side becomes slightly positive. Remember: attraction proves nothing. **Only repulsion** shows for certain that a body has the same charge.'
      }
    },
    {
      type: 'task',
      sim: { a: 'wolle', b: 'papier', r: false, an: '', feucht: false, reset: true, locked: ['feucht'] },
      text: {
        de: 'Untersuche drei Paare: **Wolle und Papier**, **Papier und Ballon**, **Ballon und Teflon**. Prüfe jeweils mindestens einen der beiden Stoffe.',
        zh: '研究三对：**羊毛和纸**、**纸和气球**、**气球和特氟龙**。每对至少检验其中一种。',
        en: 'Examine three pairs: **wool and paper**, **paper and balloon**, **balloon and Teflon**. Test at least one of the two materials each time.'
      },
      goal: s => [['wolle', 'papier'], ['papier', 'ballon'], ['ballon', 'teflon']].every(p => s.seen.includes(p[0] + ':' + p[1]) || s.seen.includes(p[1] + ':' + p[0])),
      done: {
        de: 'Wolle gibt an Papier ab, Papier an den Ballon, der Ballon an Teflon. Der Ballon ist also **mal negativ, mal positiv**. Es kommt auf den Partner an.',
        zh: '羊毛把电子给纸，纸给气球，气球给特氟龙。所以气球**有时带负电，有时带正电**，要看和谁摩擦。',
        en: 'Wool gives to paper, paper to the balloon, the balloon to Teflon. So the balloon is **sometimes negative, sometimes positive**. It depends on the partner.'
      }
    },
    {
      type: 'predict',
      sim: { a: 'wolle', b: 'teflon', r: false, an: '', feucht: false, hide: true, reset: true, locked: ['a', 'b', 'r', 'an', 'feucht'] },
      text: {
        de: 'Wolle gibt an Papier ab, Papier an den Ballon, der Ballon an Teflon. Du reibst nun **Wolle mit Teflon**. Was sagst du voraus?',
        zh: '羊毛给纸，纸给气球，气球给特氟龙。现在让**羊毛和特氟龙**摩擦。你预测怎样？',
        en: 'Wool gives to paper, paper to the balloon, the balloon to Teflon. Now you rub **wool with Teflon**. What do you predict?'
      },
      options: [
        { de: 'Wolle wird negativ, Teflon positiv.', zh: '羊毛带负电，特氟龙带正电。', en: 'Wool becomes negative, Teflon positive.' },
        { de: 'Beide bleiben ungeladen.', zh: '两者都不带电。', en: 'Both stay uncharged.' },
        { de: 'Wolle wird positiv, Teflon negativ.', zh: '羊毛带正电，特氟龙带负电。', en: 'Wool becomes positive, Teflon negative.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: {
        a: 'wolle',
        b: 'teflon',
        r: false,
        an: '',
        feucht: false,
        reset: true,
        seen: ['glas:ballon', 'wolle:papier', 'papier:ballon', 'ballon:teflon'],
        locked: ['feucht']
      },
      text: {
        de: 'Prüfe die Vorhersage. Stelle außerdem fest, wo **Glas** steht: Reibe es mit **Wolle**.',
        zh: '检验你的预测。再确定**玻璃**的位置：让它和**羊毛**摩擦。',
        en: 'Check the prediction. Also find out where **glass** stands: rub it with **wool**.'
      },
      goal: s => (s.seen.includes('wolle:teflon') || s.seen.includes('teflon:wolle')) && (s.seen.includes('glas:wolle') || s.seen.includes('wolle:glas')),
      done: {
        de: 'Die Reihe lautet: **Glas – Wolle – Papier – Ballon – Teflon**. Wer weiter vorn steht, wird positiv. Mit nur vier geschickten Versuchen kennst du alle zehn Paare!',
        zh: '顺序是：**玻璃—羊毛—纸—气球—特氟龙**。排在前面的带正电。只做四次巧妙的实验，就知道了全部十对！',
        en: 'The series is: **glass – wool – paper – balloon – Teflon**. Whoever stands further forward becomes positive. With only four clever experiments you know all ten pairs!'
      }
    },
    {
      type: 'task',
      sim: { a: 'glas', b: 'ballon', r: false, an: '', feucht: true, reset: true, locked: ['a', 'b', 'feucht'] },
      text: {
        de: 'Heute ist die Luft **feucht**. Reibe Glas und Ballon und halte den Ballon an die Kugel.',
        zh: '今天空气**潮湿**。摩擦玻璃和气球，再把气球靠近小球。',
        en: 'Today the air is **damp**. Rub glass and balloon and hold the balloon near the ball.'
      },
      goal: s => s.r && s.an === 'b' && s.seen.includes('feucht'),
      done: {
        de: 'Keine Abstoßung mehr. Auf den Oberflächen liegt ein dünner Wasserfilm, über den die Ladung abfließt. Bei einem fehlgeschlagenen Versuch also zuerst trocknen, nicht die Theorie verwerfen.',
        zh: '不再排斥了。表面有一层薄薄的水膜，电荷从那里流走。所以实验失败时，先弄干材料，别急着否定理论。',
        en: 'No more repulsion. A thin film of water lies on the surfaces, and the charge drains away over it. So if an experiment fails, dry things first before you throw out the theory.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Stoff X wird beim Reiben mit Papier negativ und beim Reiben mit dem Ballon positiv. Wo steht X?',
            zh: '材料 X 与纸摩擦带负电，与气球摩擦带正电。X 排在哪里？',
            en: 'Material X becomes negative when rubbed with paper and positive when rubbed with the balloon. Where does X stand?'
          },
          options: [
            { de: 'vor Glas', zh: '在玻璃之前', en: 'before glass' },
            { de: 'zwischen Papier und Ballon', zh: '在纸和气球之间', en: 'between paper and balloon' },
            { de: 'hinter Teflon', zh: '在特氟龙之后', en: 'after Teflon' }
          ],
          answer: 1,
          explain: { de: 'Papier gibt an X ab, X gibt an den Ballon ab.', zh: '纸给 X，X 给气球。', en: 'Paper gives to X, X gives to the balloon.' }
        },
        {
          q: {
            de: 'Ein unbekannter Stab zieht die negative Kugel an. Was kannst du sicher sagen?',
            zh: '一根未知的棒吸引带负电的小球。你能肯定什么？',
            en: 'An unknown rod attracts the negative ball. What can you say for certain?'
          },
          options: [
            { de: 'Er ist positiv geladen.', zh: '它带正电。', en: 'It is positively charged.' },
            { de: 'Er ist ungeladen.', zh: '它不带电。', en: 'It is uncharged.' },
            { de: 'Er ist nicht stark negativ geladen.', zh: '它没有带很多负电。', en: 'It is not strongly negative.' }
          ],
          answer: 2,
          explain: { de: 'Er kann positiv oder ungeladen sein. Beides zieht an.', zh: '可能带正电，也可能不带电，两者都会吸引。', en: 'It may be positive or uncharged. Both attract.' }
        },
        {
          q: {
            de: 'Beim Reiben wird der Ballon negativ. Was geschieht mit der gesamten Ladung von Ballon und Haaren zusammen?',
            zh: '摩擦后气球带负电。气球和头发合起来的总电荷怎样？',
            en: 'Rubbing makes the balloon negative. What happens to the total charge of balloon and hair together?'
          },
          options: [
            {
              de: 'Sie bleibt gleich, die Elektronen haben nur den Platz gewechselt.',
              zh: '不变，电子只是换了地方。',
              en: 'It stays the same, the electrons have only changed places.'
            },
            { de: 'Sie wird negativ.', zh: '变成负的。', en: 'It becomes negative.' },
            { de: 'Sie verschwindet.', zh: '消失了。', en: 'It disappears.' }
          ],
          answer: 0,
          explain: { de: 'Ladung entsteht nicht und verschwindet nicht.', zh: '电荷不会产生，也不会消失。', en: 'Charge is neither created nor destroyed.' }
        }
      ]
    }
  ]
});
