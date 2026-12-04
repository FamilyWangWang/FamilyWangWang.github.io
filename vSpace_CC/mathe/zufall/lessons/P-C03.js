/* P-C03 · Das Ziegenproblem / 三门问题 / The Monty Hall problem */
Lab.lesson({
  id: 'P-C03',
  requires: [{ src: 'sims/monty3d.js', module: true }],
  sim: () => Sims.monty3d({ n: 3 }),
  steps: [
    {
      type: 'explain',
      sim: { n: 3, fresh: true, reset: true, locked: ['n', 'play', 'auto'] },
      text: {
        de: 'Eine Spielshow: Hinter einer von drei Türen steht ein Auto, hinter den beiden anderen je eine Ziege. Die Regeln stehen fest:\n\n<ul><li>Du wählst eine Tür.</li><li>Der Moderator **weiß**, wo das Auto steht. Er öffnet immer eine der **anderen** Türen, hinter der eine Ziege steht.</li><li>Dann darfst du bei deiner Tür bleiben oder zur letzten geschlossenen Tür wechseln.</li></ul>',
        zh: '一个电视游戏节目：三扇门中的一扇后面有一辆汽车，另外两扇后面各有一只山羊。规则是固定的：\n\n<ul><li>你先选一扇门。</li><li>主持人**知道**汽车在哪里。他总会打开**另外**两扇门中后面是山羊的一扇。</li><li>然后你可以坚持原来的门，也可以换到剩下那扇关着的门。</li></ul>',
        en: 'A game show: behind one of three doors there is a car, behind each of the other two a goat. The rules are fixed:\n\n<ul><li>You pick a door.</li><li>The host **knows** where the car is. He always opens one of the **other** doors that hides a goat.</li><li>Then you may stay with your door or switch to the last closed door.</li></ul>'
      }
    },
    {
      type: 'predict',
      sim: { n: 3, locked: ['n', 'play', 'auto'] },
      text: {
        de: 'Nach dem Öffnen sind noch zwei Türen zu. Was ist besser?',
        zh: '主持人开门后，还剩两扇门关着。怎样做更好？',
        en: 'After the host has opened a door, two doors are still closed. What is better?'
      },
      options: [
        { de: 'Bleiben – die erste Wahl gewinnt öfter.', zh: '不换——第一次的选择赢得更多。', en: 'Stay – the first pick wins more often.' },
        { de: 'Egal – jede der beiden Türen gewinnt mit 50 %.', zh: '无所谓——两扇门各有 50% 的机会。', en: 'It does not matter – each of the two doors wins with 50 %.' },
        { de: 'Wechseln – damit gewinnt man öfter.', zh: '换门——这样赢得更多。', en: 'Switch – that wins more often.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { n: 3, fresh: true, locked: ['n', 'auto'] },
      text: {
        de: 'Spiele selbst: Wähle eine Tür, sieh zu, wie der Moderator eine Ziege zeigt, und entscheide dich. Spiele mindestens einmal mit Bleiben und einmal mit Wechseln.',
        zh: '自己玩一玩：选一扇门，看主持人亮出一只山羊，然后做决定。至少用“不换”玩一局，再用“换门”玩一局。',
        en: 'Play yourself: pick a door, watch the host show a goat, and decide. Play at least once staying and once switching.'
      },
      goal: s => s.seen.includes('hand:stay') && s.seen.includes('hand:sw'),
      done: {
        de: 'Ein paar Spiele sagen noch wenig – Glück und Pech mischen sich. Für eine Antwort brauchen wir viele Spiele.',
        zh: '几局游戏还说明不了什么——运气好坏混在一起。要得出结论，需要玩很多局。',
        en: 'A few games tell us little – good and bad luck mix. For an answer we need many games.'
      }
    },
    {
      type: 'task',
      sim: { n: 3, locked: ['n', 'play'] },
      text: {
        de: 'Lass beide Strategien je mindestens 100 Spiele spielen: Strategie wählen, dann „+100 Spiele“.',
        zh: '让两种策略各玩至少 100 局：先选策略，再点“+100 局”。',
        en: 'Let both strategies play at least 100 games each: choose the strategy, then “+100 games”.'
      },
      goal: s => s.stats[3].stay[0] >= 100 && s.stats[3].sw[0] >= 100,
      done: {
        de: 'Bleiben gewinnt nur etwa **1 von 3** Spielen, Wechseln etwa **2 von 3**. Die Werte schwanken etwas, aber der Unterschied ist deutlich: Wechseln ist doppelt so gut.',
        zh: '不换只赢大约 **3 局中的 1 局**，换门大约赢 **3 局中的 2 局**。数值会有些波动，但差别很明显：换门的胜率是不换的两倍。',
        en: 'Staying wins only about **1 in 3** games, switching about **2 in 3**. The values vary a little, but the difference is clear: switching is twice as good.'
      }
    },
    {
      type: 'explain',
      sim: { n: 3, locked: ['n', 'play'] },
      text: {
        de: 'Warum? Deine erste Wahl trifft das Auto mit der Wahrscheinlichkeit **⅓** – und daran ändert der Moderator nichts, denn eine Ziegentür kann er **immer** öffnen.\n\nMit ⅔ hast du zuerst eine Ziege gewählt. Dann **muss** der Moderator die andere Ziege zeigen, und die letzte geschlossene Tür ist das Auto. Wer wechselt, gewinnt also genau dann, wenn die erste Wahl falsch war: **P(Gewinn beim Wechseln) = ⅔**.\n\nDer Moderator gibt dir Information, weil er nicht zufällig öffnet: Er umgeht das Auto.',
        zh: '为什么？你第一次选中汽车的概率是 **⅓**——主持人开门并不会改变这一点，因为他**总能**打开一扇有山羊的门。\n\n有 ⅔ 的可能你一开始选的是山羊。这时主持人**只能**亮出另一只山羊，剩下那扇关着的门后面就是汽车。所以换门的人，恰好在第一次选错时获胜：**P(换门获胜) = ⅔**。\n\n主持人给了你信息，因为他不是随便开门：他会避开汽车。',
        en: 'Why? Your first pick hits the car with the probability **⅓** – and the host changes nothing about that, because he can **always** open a goat door.\n\nWith ⅔ you first picked a goat. Then the host **must** show the other goat, and the last closed door is the car. So whoever switches wins exactly when the first pick was wrong: **P(win by switching) = ⅔**.\n\nThe host gives you information because he does not open at random: he avoids the car.'
      }
    },
    {
      type: 'predict',
      sim: { n: 3, locked: ['n', 'play', 'auto'] },
      text: {
        de: 'Jetzt mit 10 Türen: Du wählst eine, der Moderator öffnet 8 andere – alles Ziegen. Wie oft gewinnt man dann mit Wechseln?',
        zh: '现在有 10 扇门：你选一扇，主持人打开另外 8 扇——全是山羊。这时换门能赢的比例是多少？',
        en: 'Now with 10 doors: you pick one, the host opens 8 others – all goats. How often does switching win then?'
      },
      options: [
        { de: 'in etwa der Hälfte der Spiele', zh: '大约一半的局', en: 'in about half of the games' },
        { de: 'in etwa 9 von 10 Spielen', zh: '大约 10 局中的 9 局', en: 'in about 9 of 10 games' },
        { de: 'in etwa 1 von 10 Spielen', zh: '大约 10 局中的 1 局', en: 'in about 1 of 10 games' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { n: 10, strat: 'sw', fresh: true, locked: ['n'] },
      text: {
        de: 'Lass die Strategie „Wechseln“ mit 10 Türen mindestens 100 Spiele spielen. Du kannst auch selbst spielen.',
        zh: '用 10 扇门，让“换门”策略至少玩 100 局。你也可以自己玩几局。',
        en: 'Let the “switch” strategy play at least 100 games with 10 doors. You can also play yourself.'
      },
      goal: s => s.stats[10].sw[0] >= 100,
      done: {
        de: 'Wechseln gewinnt jetzt etwa **9 von 10** Spielen: Die erste Wahl stimmt nur mit 1/10, und in allen anderen Fällen hat der Moderator das Auto hinter der einen Tür stehen lassen, die er nicht öffnen durfte.',
        zh: '现在换门大约赢 **10 局中的 9 局**：第一次选对的概率只有 1/10，其余情况下，汽车就在主持人唯一不能打开的那扇门后面。',
        en: 'Switching now wins about **9 in 10** games: the first pick is right only with 1/10, and in all other cases the car is behind the one door the host was not allowed to open.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Bei 4 Türen öffnet der Moderator nach deiner Wahl 2 Ziegentüren. Wie groß ist die Gewinnwahrscheinlichkeit beim Wechseln zur letzten Tür?', zh: '有 4 扇门时，你选好后主持人打开 2 扇山羊门。换到剩下那扇门，获胜的概率是多少？', en: 'With 4 doors the host opens 2 goat doors after your pick. What is the probability of winning by switching to the last door?' },
          options: [{ de: '¾', zh: '¾', en: '¾' }, { de: '½', zh: '½', en: '½' }, { de: '¼', zh: '¼', en: '¼' }],
          answer: 0,
          explain: { de: 'Die erste Wahl stimmt mit ¼. Wechseln gewinnt genau dann, wenn sie falsch war: 1 − ¼ = ¾.', zh: '第一次选对的概率是 ¼。换门恰好在第一次选错时获胜：1 − ¼ = ¾。', en: 'The first pick is right with ¼. Switching wins exactly when it was wrong: 1 − ¼ = ¾.' }
        },
        {
          q: { de: 'Warum bleibt die Chance deiner ersten Tür bei ⅓, nachdem der Moderator eine Ziege gezeigt hat?', zh: '主持人亮出一只山羊后，为什么你最初那扇门的机会仍然是 ⅓？', en: 'Why does the chance of your first door stay at ⅓ after the host has shown a goat?' },
          options: [{ de: 'Weil der Moderator immer eine Ziegentür öffnen kann – egal, was hinter deiner Tür steht.', zh: '因为不管你那扇门后面是什么，主持人总能打开一扇山羊门。', en: 'Because the host can always open a goat door – whatever is behind your door.' }, { de: 'Weil eine geöffnete Tür nicht mehr mitzählt.', zh: '因为打开的门不再算数。', en: 'Because an opened door no longer counts.' }, { de: 'Weil die Ziegen sich bewegen können.', zh: '因为山羊会走动。', en: 'Because the goats can move.' }],
          answer: 0,
          explain: { de: 'Das Öffnen passiert in jedem Fall und verrät nichts über deine Tür. Die ganze übrige Chance ⅔ sammelt sich auf der anderen geschlossenen Tür.', zh: '开门这件事在任何情况下都会发生，所以不透露你那扇门的任何信息。剩下的 ⅔ 机会全部集中到另一扇关着的门上。', en: 'The opening happens in every case and reveals nothing about your door. The whole remaining chance ⅔ gathers on the other closed door.' }
        },
        {
          q: { de: 'Bleiben gewinnt bei 3 Türen mit ⅓. Wie viele Autos gewinnt man mit Bleiben in 300 Spielen ungefähr?', zh: '3 扇门时不换的获胜概率是 ⅓。300 局里不换大约能赢几辆车？', en: 'With 3 doors, staying wins with ⅓. About how many cars do you win in 300 games by staying?' },
          options: [{ de: 'etwa 100', zh: '大约 100 辆', en: 'about 100' }, { de: 'etwa 150', zh: '大约 150 辆', en: 'about 150' }, { de: 'etwa 200', zh: '大约 200 辆', en: 'about 200' }],
          answer: 0,
          explain: { de: '300 · ⅓ = 100. Mit Wechseln wären es etwa 300 · ⅔ = 200.', zh: '300 × ⅓ = 100。换门的话大约是 300 × ⅔ = 200 辆。', en: '300 · ⅓ = 100. By switching it would be about 300 · ⅔ = 200.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { n: 3, fresh: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die erste Wahl gewinnt mit 1/n – das Öffnen der Ziegentüren ändert daran nichts.</li><li>Wechseln gewinnt genau dann, wenn die erste Wahl falsch war: (n − 1)/n, bei 3 Türen ⅔.</li><li>Der Moderator öffnet nicht zufällig – sein Wissen steckt in der Tür, die er stehen lässt.</li><li>Viele Wiederholungen machen den Unterschied sichtbar, den einzelne Spiele verbergen.</li></ul>',
        zh: '**小结**\n\n<ul><li>第一次选择获胜的概率是 1/n——打开山羊门不会改变这一点。</li><li>换门恰好在第一次选错时获胜：(n − 1)/n，3 扇门时是 ⅔。</li><li>主持人不是随机开门——他的信息藏在他留下没开的那扇门里。</li><li>重复很多次，才能看出单局游戏看不出的差别。</li></ul>',
        en: '**Summary**\n\n<ul><li>The first pick wins with 1/n – opening the goat doors changes nothing about that.</li><li>Switching wins exactly when the first pick was wrong: (n − 1)/n, ⅔ with 3 doors.</li><li>The host does not open at random – his knowledge is in the door he leaves closed.</li><li>Many repetitions reveal the difference that single games hide.</li></ul>'
      }
    }
  ]
});
